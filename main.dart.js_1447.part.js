((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,AC,AD,AE,L,M,A9,A2,Aa,Ab,Ac,Ad,Ae,AF,AG,F,AH,AI,W,AJ,AK,Af,AL,AM,AN,AO,AP,AQ,Ag,Ah,A3,Ai,AR,AS,AT,AU,AV,R,Aj,N,Ak,AW,Al,S,T,AX,Am,AY,AZ,B_,B0,B1,D={
dAd(d){var w,v,u,t,s,r,q,p,o=new D.b4r(),n=d.h(0,"titulo")
n=C.b.u(B.n(n==null?"":n))
w=d.h(0,"ideia_central")
w=C.b.u(B.n(w==null?"":w))
v=d.h(0,"complemento")
v=C.b.u(B.n(v==null?"":v))
u=o.$1(d.h(0,"explicacao"))
t=o.$1(d.h(0,"exemplo"))
s=B.a([],x.s)
r=x.g.a(d.h(0,"pegadinhas"))
r=J.aj(r==null?C.dy:r)
while(r.q()){q=r.gC(r)
if(C.b.u(B.n(q)).length!==0)s.push(C.b.u(B.n(q)))}r=d.h(0,"imagem_url")
if(r==null)r=d.h(0,"imagem")
r=B.pE(B.n(r==null?"":r))
p=d.h(0,"audio_url")
if(p==null)p=d.h(0,"audio")
B.pE(B.n(p==null?"":p))
return new D.Gi(n,w,v,u,t,s,r)},
b4s(d){var w,v,u,t,s
if(!x.f.b(d))return null
w=J.R(d)
v=D.zh(w.h(d,"colunas"))
u=B.a([],x.E)
t=x.g.a(w.h(d,"linhas"))
t=J.aj(t==null?C.dy:t)
while(t.q())u.push(D.zh(t.gC(t)))
t=x.bL
s=B.G(new B.Y(u,new D.b4t(v),t),t.i("M.E"))
if(v.length===0||s.length===0)return null
w=w.h(d,"titulo")
return new D.bFE(C.b.u(B.n(w==null?"":w)),v,s)},
zh(d){var w,v,u=B.a([],x.s)
x.g.a(d)
w=J.aj(d==null?C.dy:d)
while(w.q()){v=w.gC(w)
if(C.b.u(B.n(v)).length!==0)u.push(C.b.u(B.n(v)))}return u},
dXQ(d){var w=C.b.cE(C.b.cE(C.b.u(d),B.W("^exemplo\\s+(inventado|ficticio|fict\xedcio)\\s*:?\\s*",!1,!1,!1,!1),""),B.W("^exemplo\\s*:\\s*",!1,!1,!1,!1),"")
return C.b.u(w.length!==0?w[0].toUpperCase()+C.b.aK(w,1):w)},
St(d,e){var w,v=C.b.u(d)
v=B.aa(v.toLowerCase(),"artigo","")
v=B.aa(v,"art.","")
v=B.aa(v,"\xba","")
w=C.b.u(B.aa(v,"\xb0",""))
v=B.W("\\s+",!0,!1,!1,!1)
w=B.aa(w,v,"")
if(w.length===0)return""
if(e&&!C.b.S(w,"adct-"))return"adct-"+w
return w},
eue(d,e){var w
if(C.b.u(d).toLowerCase()!=="cpc")return null
switch(D.St(e,!1)){case"1":w=A.cXx
break
case"2":w=A.cVJ
break
case"3":w=A.cXE
break
case"4":w=A.cXC
break
case"5":w=A.cXq
break
case"6":w=A.cXw
break
case"7":w=A.cXD
break
case"8":w=A.cXH
break
case"9":w=A.cXA
break
case"10":w=A.cXj
break
case"11":w=A.cXz
break
case"12":w=A.cXy
break
case"13":w=A.cXo
break
case"14":w=A.cXv
break
case"15":w=A.cXn
break
case"16":w=A.cXh
break
case"17":w=A.cXk
break
case"18":w=A.cXm
break
case"19":w=A.cXF
break
case"20":w=A.cXt
break
case"21":w=A.cXs
break
case"22":w=A.cXp
break
case"23":w=A.cXi
break
case"24":w=A.cXG
break
case"25":w=A.cXr
break
case"26":w=A.cXl
break
case"27":w=A.cXu
break
case"28":w=A.cXB
break
default:w=null
break}if(w==null)return null
return D.dAd(B.c5(w,x.N,x.z))},
dFJ(d,e,f){var w=0,v=B.l(x.T),u,t,s,r,q,p
var $async$dFJ=B.h(function(g,h){if(g===1)return B.i(h,v)
for(;;)switch(w){case 0:q=C.b.u(f).toLowerCase()
p=D.eue(q,d)
if(p!=null){u=p
w=1
break}t=D.St(d,e)
if(q.length===0||t.length===0){u=null
w=1
break}s=q+"|"+t
r=$.dEk.h(0,s)
if(r!=null){u=r
w=1
break}u=$.dTm.bm(0,s,new D.dqA(q,t,s))
w=1
break
case 1:return B.j(u,v)}})
return B.k($async$dFJ,v)},
anL(d,e){return D.emI(d,e)},
emI(d,e){var w=0,v=B.l(x.T),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$anL=B.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:t=4
m=$.bb().b
m===$&&B.f()
l=m.gaL().e.a
if((l==null?null:l.r)==null){u=null
w=1
break}w=7
return B.b(m.a1("artigo_estudo_conteudo").ig(0).ac("lei_slug",d).ac("artigo_numero",e).ac("ativo",!0).f9().aJ(0,C.ib),$async$anL)
case 7:r=g
if(r==null){u=null
w=1
break}q=B.c5(r,x.N,x.z)
p=D.dAd(q)
if(!p.gaTv()){u=null
w=1
break}$.dEk.m(0,d+"|"+e,p)
w=8
return B.b(Z.LP("artigo_estudo_conteudo/"+d+"/"+e,q),$async$anL)
case 8:u=p
w=1
break
t=2
w=6
break
case 4:t=3
j=s.pop()
o=B.a1(j)
n=B.an(j)
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return B.j(u,v)
case 2:return B.i(s.at(-1),v)}})
return B.k($async$anL,v)},
esE(d,e){var w=C.b.u(d).toLowerCase(),v=D.St(e,!1),u=w==="cp"
if(u&&v==="1")return B.pE(y.B)
if(u&&v==="2")return B.pE(y.f)
if(A.dGJ.k(0,w)){u=B.W("^[0-9]+(?:-[a-z]+)*$",!0,!1,!1,!1)
u=u.b.test(v)}else u=!1
if(u)return B.pE("mapas/"+w+"/personagem-"+w+"-art-"+v+".jpg")
return""},
Gi:function Gi(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
b4r:function b4r(){},
b4u:function b4u(){},
b4v:function b4v(){},
b4t:function b4t(d){this.a=d},
dqA:function dqA(d,e,f){this.a=d
this.b=e
this.c=f},
arK:function arK(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
a3h:function a3h(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aJm:function aJm(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aHv:function aHv(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
aHH:function aHH(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
aLR:function aLR(d,e,f){this.c=d
this.d=e
this.a=f},
clI:function clI(d){this.a=d},
ewC(d){var w
A:{if(1===d){w=y.B
break A}if(2===d){w=y.f
break A}if(d>=3&&d<=20){w="mapas/cp/personagem-cp-art-"+d+".jpg"
break A}w=""
break A}return w.length===0?"":B.pE(w)},
Ng:function Ng(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bfN:function bfN(d,e){this.a=d
this.b=e},
esF(d){var w
switch(d){case 1:w=y.B
break
case 2:w=y.f
break
default:w="mapas/cp/personagem-cp-art-"+d+".jpg"
break}return B.pE(w)},
MO(d,e,f,g,h,i,j,k,l,m,n,o,p,q){return new D.atT(k,f,q,m,l,e,n,h,j,i,o,p,d,g,null)},
hj:function hj(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.f=h
_.r=i
_.w=j
_.x=k},
bFE:function bFE(d,e,f){this.a=d
this.b=e
this.c=f},
acG:function acG(d,e){this.c=d
this.a=e},
bPp:function bPp(){},
atT:function atT(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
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
bbu:function bbu(){},
bbv:function bbv(d){this.a=d},
bbs:function bbs(){},
bbt:function bbt(d){this.a=d},
aHA:function aHA(d){this.a=d},
aPU:function aPU(d){this.a=d},
bNn(d){var w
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
ehG(d){var w="rosa"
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
abQ(d){var w
switch(d.a){case 0:w=C.bo
break
case 1:w=BR.q7
break
case 2:w=C.jm
break
case 3:w=C.tF
break
case 4:w=BQ.Br
break
case 5:w=C.tF
break
default:w=null}return w},
dBu(d){var w
switch(d.a){case 0:w="Essencial"
break
case 1:w="Alta"
break
default:w=null}return w},
dYe(d){var w=B.W("\\d+",!0,!1,!1,!1).bD(d),v=w==null?null:w.b[0]
v=B.bg(v==null?"":v,null)
return v==null?0:v},
dZp(d,e){var w=D.dYe(e),v=C.b.u(d).toUpperCase()
if(v==="CPC")return w>=1&&w<=1072&&w!==945
return A.dFw.k(0,v)&&w>=1},
erJ(d){var w
A:{if("termo-chave"===d){w=A.cp
break A}if("condi\xe7\xe3o"===d||"condicao"===d){w=A.ce
break A}if("exce\xe7\xe3o"===d||"excecao"===d){w=A.eB
break A}if("efeito"===d){w=A.lu
break A}if("alcance"===d){w=A.ei
break A}w=A.c1
break A}return w},
dTe(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=B.I(x.N,x.d0)
for(w=new B.bz(e,B.N(e).i("bz<1,2>")).gR(0),v=x.cx,u=v.i("M.E"),t=x.f,s=x.n,r=x.j;w.q();){q=w.d
p=q.b
if(!r.b(p))continue
o=q.a
n=B.a([],s)
for(m=J.aj(p);m.q();){l=m.gC(m)
if(t.b(l)){k=J.R(l)
j=k.h(l,"termo")
j=B.n(j==null?"":j)
i=k.h(l,"tipo")
i=D.erJ(B.n(i==null?"":i))
h=B.n(k.h(l,"importancia"))==="essencial"?A.as:A.bF
k=k.h(l,"anotacao")
n.push(new D.b9(j,i,h,B.n(k==null?"":k)))}}n=B.G(new B.Y(n,new D.djj(),v),u)
g.m(0,o,n)}if(g.a!==0)$.dF9.m(0,d,g)},
aon(a6){var w=0,v=B.l(x.H),u=1,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$aon=B.h(function(a7,a8){if(a7===1){t.push(a8)
w=u}for(;;)switch(w){case 0:a4=a6.length===0?A.cnJ:B.a([C.b.u(a6).toLowerCase()],x.s)
j=a4.length,i=x.cg,h=x.j,g=x.N,f=x.z,e=x.f,d=0
case 2:if(!(d<a4.length)){w=4
break}r=a4[d]
if(J.at(r)===0||$.dF9.U(0,r)){w=3
break}if(!$.dUk.E(0,r)){w=3
break}u=6
w=9
return B.b(Z.LQ("artigo_estudo_conteudo/grifo/"+B.n(r)),$async$aon)
case 9:q=a8
if(e.b(q))D.dTe(r,B.c5(q,g,f))
a0=$.bb().b
a0===$&&B.f()
a1=a0.gaL().e.a
if((a1==null?null:a1.r)==null){s=[3]
w=7
break}w=10
return B.b(a0.a1("artigo_estudo_conteudo").aI(0,"artigo_numero, grifo_pronto").ac("lei_slug",r).ac("ativo",!0).bR(5000).aJ(0,C.bk),$async$aon)
case 10:p=a8
o=B.I(g,f)
for(a0=J.dp(p,i),a1=B.N(a0),a0=new B.b_(a0,a0.gD(a0),a1.i("b_<aU.E>")),a1=a1.i("aU.E");a0.q();){a2=a0.d
n=a2==null?a1.a(a2):a2
m=J.x(n,"grifo_pronto")
if(h.b(m)&&J.ct(m))J.bq(o,B.n(J.x(n,"artigo_numero")),m)}w=o.a!==0?11:12
break
case 11:D.dTe(r,o)
w=13
return B.b(Z.LP("artigo_estudo_conteudo/grifo/"+B.n(r),o),$async$aon)
case 13:case 12:s.push(8)
w=7
break
case 6:u=5
a5=t.pop()
l=B.a1(a5)
k=B.an(a5)
s.push(8)
w=7
break
case 5:s=[1]
case 7:u=1
$.dUk.H(0,r)
w=s.pop()
break
case 8:case 3:a4.length===j||(0,B.J)(a4),++d
w=2
break
case 4:return B.j(null,v)
case 1:return B.i(t.at(-1),v)}})
return B.k($async$aon,v)},
exF(d,e){var w,v,u,t,s
if(!D.dZp(d,e))return A.EA
w=D.dYe(e)
v=C.b.u(d).toLowerCase()
u=$.dF9.h(0,v)
if(u==null)t=null
else{s=C.b.u(e)
s=B.aa(s.toLowerCase(),"art.","")
s=B.aa(s,"\xba","")
t=u.h(0,B.aa(s," ",""))}if(t!=null)return t
switch(v){case"cp":u=A.cUI.h(0,w)
if(u==null)u=A.EA
break
case"cpc":u=A.cQm.h(0,w)
if(u==null)u=A.EA
break
default:u=A.EA
break}return u},
ezC(d,e,a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=D.exF(a0,e),f=J.R(g)
if(f.gae(g))return A.aas
w=U.a1Y(a1,d)
v=x.s
u=B.a([],v)
for(t=w.length,s=0;s<w.length;w.length===t||(0,B.J)(w),++s)u.push(D.aoV(w[s].a))
r=B.a([],x.x)
for(f=f.gR(g);f.q();){t=f.gC(f)
q=t.a
p=q.length
o=t.b
n=t.d
m=t.c
l=0
k=!1
j=0
for(;;){if(!(j<u.length&&!k))break
for(i=0;;){h=C.b.iF(u[j],q,i)
if(h<0)break
if(l===0){r.push(new D.GJ(t,new D.kg(j,h,h+p,D.ehG(o),q,"pronto",n,B.a([D.bNn(o),D.dBu(m)],v))))
k=!0
break}++l
i=h+p}++j}}return r},
aVR(d,e){var w=null,v=e.j(0.16),u=B.p(999),t=B.ab(e.j(0.55),1)
return B.q(w,B.d(d,w,w,w,w,w,B.ad(w,w,e,w,w,w,w,w,w,w,w,11.5,w,w,C.I,w,1.1,!0,w,w,w,w,w,w,w,w),w,w,w),C.h,w,w,new B.u(v,w,t,u,w,w,C.k),w,w,w,w,A.LF,w,w,w)},
dVU(d,e){return B.d6(A.aUr,null,new D.doM(e.a),null,d,!0,!0,!0,A.dCx,null,!1,!1,x.H)},
Eu:function Eu(d,e){this.a=d
this.b=e},
av2:function av2(d,e){this.a=d
this.b=e},
b9:function b9(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
GJ:function GJ(d,e){this.a=d
this.b=e},
djj:function djj(){},
avb:function avb(d,e,f){this.c=d
this.d=e
this.a=f},
avJ:function avJ(d,e,f){this.c=d
this.d=e
this.a=f},
bhg:function bhg(d,e){this.a=d
this.b=e},
doM:function doM(d){this.a=d},
doL:function doL(d){this.a=d},
pP:function pP(d,e,f){this.c=d
this.d=e
this.a=f},
b91:function b91(){},
WW:function WW(d,e){this.c=d
this.a=e},
aMY:function aMY(d,e){var _=this
_.d=$
_.ce$=d
_.au$=e
_.c=_.a=null},
coo:function coo(d){this.a=d},
ang:function ang(){},
dRY(d,e,f,g,h,i,j,k){return new D.aKg(f,j,k,i,g,h,d,null)},
dRs(d,e,f){return new D.adt(d,f,e,null)},
arN:function arN(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aJl:function aJl(d,e,f){this.c=d
this.d=e
this.a=f},
aEX:function aEX(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.f=f
_.r=g
_.w=h
_.a=i},
aeS:function aeS(d,e,f){this.c=d
this.d=e
this.a=f},
aHG:function aHG(d,e,f){this.c=d
this.d=e
this.a=f},
aKg:function aKg(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.a=k},
aGP:function aGP(d,e,f){this.c=d
this.d=e
this.a=f},
aFv:function aFv(d,e,f){this.c=d
this.d=e
this.a=f},
ado:function ado(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
afH:function afH(d,e){this.c=d
this.a=e},
c9o:function c9o(d){this.a=d},
adt:function adt(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aHw:function aHw(d,e){this.c=d
this.a=e},
bZ5:function bZ5(){},
QC(d,e,f,g,h,i,j,k,l){return new D.aFw(g,h,l,j,f,k,i,e,d,null)},
kZ(d,e,f,g,h){return new D.aEY(e,f,d,h,g,null)},
arL:function arL(d,e,f){this.c=d
this.d=e
this.a=f},
arM:function arM(d,e,f){this.c=d
this.d=e
this.a=f},
l1:function l1(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
aJo:function aJo(d,e){this.c=d
this.a=e},
aeU:function aeU(d,e){this.c=d
this.a=e},
aHJ:function aHJ(d,e){this.c=d
this.a=e},
al9:function al9(d,e){this.c=d
this.a=e},
aGR:function aGR(d,e){this.c=d
this.a=e},
aLT:function aLT(d,e){this.c=d
this.a=e},
aJn:function aJn(d,e){this.c=d
this.a=e},
adu:function adu(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aeT:function aeT(d,e){this.c=d
this.a=e},
aHI:function aHI(d,e){this.c=d
this.a=e},
aLS:function aLS(d,e){this.c=d
this.a=e},
al8:function al8(d,e){this.c=d
this.a=e},
aGQ:function aGQ(d,e){this.c=d
this.a=e},
aFw:function aFw(d,e,f,g,h,i,j,k,l,m){var _=this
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
bUp:function bUp(d){this.a=d},
agd:function agd(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aTl:function aTl(d){this.a=d},
K_:function K_(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
Rh:function Rh(d,e){this.c=d
this.a=e},
c9v:function c9v(d){this.a=d},
aEY:function aEY(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aeK:function aeK(d,e){this.c=d
this.a=e},
bZ6:function bZ6(){},
YZ:function YZ(d,e){this.a=d
this.b=e},
PU:function PU(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aRQ:function aRQ(d){var _=this
_.d=d
_.e=$
_.c=_.a=null},
dbp:function dbp(d){this.a=d},
dbq:function dbq(){},
dbo:function dbo(d,e){this.a=d
this.b=e},
dbn:function dbn(d,e){this.a=d
this.b=e},
aOZ:function aOZ(d,e,f){this.c=d
this.d=e
this.a=f},
aP0:function aP0(d,e,f){this.c=d
this.d=e
this.a=f},
aP_:function aP_(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
crI:function crI(d){this.a=d},
aK8:function aK8(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
KC:function KC(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
acZ:function acZ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ZZ:function ZZ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
dW5(d){var w=new B.a8(B.a(d.split("\n"),x.s),new D.dpK(),x.cw).bC(0,new D.dpL())
return!w.gae(0)&&w.cF(0,new D.dpM())},
dMf(d){var w,v,u,t,s,r,q,p,o,n=d.h(0,"corNome"),m=B.n(n==null?"":n)
if(A.mq.U(0,m))w=m
else{n=A.Pg.gbP(A.Pg)
w=n.f1(n,new D.be8(d),new D.be9(d)).a}v=d.h(0,"tags")
u=B.a([],x.s)
t=new D.bea(u)
if(x.j.b(v))for(n=J.aj(v);n.q();)t.$1(n.gC(n))
else if(v!=null)t.$1(v)
n=B.cc(d.h(0,"lineIndex"))
n=n==null?null:C.l.a9(n)
if(n==null)n=0
s=B.cc(d.h(0,"startOffset"))
s=s==null?null:C.l.a9(s)
if(s==null)s=0
r=B.cc(d.h(0,"endOffset"))
r=r==null?null:C.l.a9(r)
if(r==null)r=0
q=d.h(0,"text")
q=B.n(q==null?"":q)
p=d.h(0,"origem")
p=B.n(p==null?"manual":p)
o=d.h(0,"anotacao")
if(o==null)o=d.h(0,"annotation")
if(o==null)o=d.h(0,"note")
return new D.kg(n,s,r,w,q,p,B.n(o==null?"":o),u)},
es9(d,e){return Bw.Fx(C.B.j(0.58),!0,"Fechar anota\xe7\xe3o do grifo",d,new D.doU(e),new D.doV(),Aq.lW,x.bm)},
dnb(d){var w,v,u,t,s,r,q,p=new B.er(""),o=B.a([],x.Y)
for(w=d.length,v=!0,u=0;u<w;++u){t=d[u].toLowerCase()
s=A.cQz.h(0,t)
t=s==null?t:s
if(t.length===0)continue
r=B.W("[a-z0-9]",!0,!1,!1,!1)
if(!r.b.test(t)){if(!v){p.a+=" "
o.push(u)
v=!0}continue}p.a+=t
o.push(u)
v=!1}w=p.a
q=w.charCodeAt(0)==0?w:w
if(C.b.cR(q," ")){q=C.b.Y(q,0,q.length-1)
o.pop()}return new B.aNA(o,q)},
eqn(d,e){var w,v,u,t,s,r,q,p=B.a([],x.cK)
for(w=B.W("[a-z0-9]+",!0,!1,!1,!1).iT(0,d),w=new B.ot(w.a,w.b,w.c),v=x.a0;w.q();){u=w.d
t=(u==null?v.a(u):u).b
s=t[0]
s.toString
r=t.index
q=e[r]
p.push(new B.aNY(e[r+t[0].length-1]+1,q,s))}return p},
exs(b0,b1,b2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8={},a9=U.a1Y(b0,b2)
if(a9.length===0||C.b.u(b1).length===0)return A.dBD
w=x.s
v=B.a([],w)
for(u=a9.length,t=0;t<a9.length;a9.length===u||(0,B.J)(a9),++t)v.push(D.aoV(a9[t].a))
s=D.dnb(b1).b
a8.a=null
for(u=J.aj(A.mq.gbT(A.mq));u.q();){r=u.gC(u)
q=B.W("\\b"+r+"\\b",!0,!1,!1,!1)
if(q.b.test(s)){a8.a=r
u=B.W("\\b(?:de|em|na cor|com a cor)?\\s*"+r+"\\b",!0,!1,!1,!1)
p=B.aa(s,u," ")
s=p
break}}u=C.b.cE(s,B.W("^(por favor )?(grifa|grifar|grife|marca|marcar|marque|destaca|destacar|destaque|sublinha|sublinhar) (o |a |esse |essa |este |esta )?(trecho |texto |parte )?(que diz |que fala )?",!0,!1,!1,!1),"")
r=B.W("\\s+",!0,!1,!1,!1)
s=C.b.u(B.aa(u,r," "))
if(s.length===0)return new D.Dh(A.l7,a8.a)
o=new D.dv5(a8,v)
n=new D.dv3(v)
m=B.W("^(?:do|desde o|desde a) (?:inicio|comeco) ate (.+)$",!0,!1,!1,!1).bD(s)
if(m!=null){u=m.b[1]
u.toString
l=n.$1(C.b.u(u))
if(l!=null){w=l.a
return new D.Dh(o.$4(0,0,w[3],w[0]),a8.a)}}k=B.W("^de (.+?) ate (.+)$",!0,!1,!1,!1).bD(s)
if(k!=null){u=k.b
r=u[1]
r.toString
j=n.$1(C.b.u(r))
u=u[2]
u.toString
l=n.$1(C.b.u(u))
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
return new D.Dh(o.$4(v,w,u[3],u[0]),a8.a)}}h=n.$1(s)
if(h!=null){w=h.a
return new D.Dh(o.$4(w[2],w[1],w[3],w[0]),a8.a)}u=x.bw
g=B.G(new B.Y(B.a(s.split(" "),w),new D.dv4(),u),u.i("M.E"))
for(f=-1,e=0,d=0,a0=0,a1=0;a1<v.length;++a1){a2=D.dnb(v[a1])
a3=D.eqn(a2.b,a2.a)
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
if(a0<3)if(!(a0>=2&&a7>=0.5))w=a0===1&&w===1&&C.c.gP(g).length>=5
else w=v
else w=v}else w=!1
if(w)return new D.Dh(o.$4(f,e,f,d),a8.a)
return new D.Dh(A.l7,a8.a)},
aoV(d){var w=A6.dHh(d,C.bU)
return new B.a8(w,new D.dyp(),B.a0(w).i("a8<1,c>")).hV(0)},
dHi(a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=A6.dHh(a0,a1),f=new B.a8(g,new D.dy9(),B.a0(g).i("a8<1,c>")).hV(0),e=B.a0(a2).i("Y<1>"),d=B.G(new B.Y(a2,new D.dya(f),e),e.i("M.E"))
if(d.length===0)return g
w=B.a([],x.Y)
for(e=g.length,v=0,u=0;u<g.length;g.length===e||(0,B.J)(g),++u){t=g[u].b
v+=(t==null?"":t).length
w.push(v)}s=new D.dyb(g)
r=new D.dyc()
e=f.length
t=B.e1([0,e],x.S)
t.v(0,w)
for(q=d.length,u=0;u<d.length;d.length===q||(0,B.J)(d),++u){p=d[u]
t.E(0,C.m.Z(p.b,0,e))
t.E(0,C.m.Z(p.c,0,e))}o=B.G(t,t.$ti.c)
C.c.eL(o)
n=B.a([],x.c0)
for(m=0;l=m+1,l<o.length;m=l){k=o[m]
j=o[l]
if(j<=k)continue
for(e=d.length,i=h,u=0;u<d.length;d.length===e||(0,B.J)(d),++u){p=d[u]
t=p.b
if(t>k||p.c<j)continue
q=!0
if(i!=null)if(!(r.$1(p)>r.$1(i)))t=J.z(r.$1(p),r.$1(i))&&p.c-t<i.c-i.b
else t=q
else t=q
if(t)i=p}e=C.b.Y(f,k,j)
if(i==null)t=h
else{t=A.mq.h(0,i.d)
if(t==null)t=A.Kk}t=s.$2(k,t)
n.push(new B.bl(e,h,h,C.a6,h,h,h,h,h,h,t))}return n},
exl(d,e,f,g,h){var w,v,u,t,s,r,q,p=U.a1Y(d,f),o=p.length
if(o===0)return-1
if(o===1)return 0
o=h.length
if(o!==0){w=o-1
for(v=0;v<o;++v)if(g<h[v].a){w=v
break}u=(w+0.5)/o}else u=C.l.Z(e,0,1)
o=B.a([],x.Y)
for(t=p.length,s=0;s<p.length;p.length===t||(0,B.J)(p),++s)o.push(C.b.u(D.aoV(p[s].a)).length+8)
r=C.c.cq(o,0,new D.duC())
for(t=p.length,q=0,v=0;v<t;++v){q+=o[v]
if(u<=q/r)return v}return t-1},
dpK:function dpK(){},
dpL:function dpL(){},
dpM:function dpM(){},
kg:function kg(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
be8:function be8(d){this.a=d},
be9:function be9(d){this.a=d},
bea:function bea(d){this.a=d},
apw:function apw(d,e){this.a=d
this.b=e},
a9N:function a9N(d,e){this.a=d
this.b=e},
doU:function doU(d){this.a=d},
doV:function doV(){},
N0:function N0(d,e){this.c=d
this.a=e},
afy:function afy(d){var _=this
_.d=$
_.e=d
_.r=_.f=$
_.c=_.a=null},
c9_:function c9_(d){this.a=d},
c90:function c90(d,e){this.a=d
this.b=e},
c94:function c94(d){this.a=d},
c95:function c95(d,e){this.a=d
this.b=e},
c93:function c93(d,e){this.a=d
this.b=e},
c96:function c96(d,e){this.a=d
this.b=e},
c92:function c92(d,e){this.a=d
this.b=e},
c91:function c91(d){this.a=d},
c97:function c97(d){this.a=d},
c98:function c98(d){this.a=d},
c99:function c99(d,e){this.a=d
this.b=e},
c9a:function c9a(d,e){this.a=d
this.b=e},
c9b:function c9b(d){this.a=d},
c9c:function c9c(d,e){this.a=d
this.b=e},
Dh:function Dh(d,e){this.a=d
this.b=e},
dv5:function dv5(d,e){this.a=d
this.b=e},
dv3:function dv3(d){this.a=d},
dv4:function dv4(){},
dyp:function dyp(){},
dy9:function dy9(){},
dya:function dya(d){this.a=d},
dyb:function dyb(d){this.a=d},
dyc:function dyc(){},
duC:function duC(){},
abH:function abH(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
_.a=o},
alj:function alj(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.y=_.x=_.w=_.r=null
_.z=!1
_.Q=null
_.at=_.as=-1
_.c=_.a=null},
dge:function dge(d){this.a=d},
dgf:function dgf(){},
dg4:function dg4(d,e,f){this.a=d
this.b=e
this.c=f},
dg5:function dg5(d,e,f){this.a=d
this.b=e
this.c=f},
dg7:function dg7(d,e,f){this.a=d
this.b=e
this.c=f},
dg8:function dg8(d){this.a=d},
dg6:function dg6(d){this.a=d},
dg3:function dg3(){},
dg2:function dg2(d,e,f){this.a=d
this.b=e
this.c=f},
dg1:function dg1(d,e,f){this.a=d
this.b=e
this.c=f},
dgj:function dgj(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dgi:function dgi(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dgg:function dgg(d){this.a=d},
dgh:function dgh(d){this.a=d},
dgd:function dgd(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dga:function dga(d){this.a=d},
dgb:function dgb(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dg9:function dg9(d){this.a=d},
dgc:function dgc(){},
a6q:function a6q(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aLZ:function aLZ(d,e,f){this.b=d
this.c=e
this.a=f},
clR:function clR(d,e){this.a=d
this.b=e},
GF:function GF(d,e,f){this.a=d
this.b=e
this.c=f},
Q_:function Q_(d,e,f){this.c=d
this.d=e
this.a=f},
aRZ:function aRZ(){this.c=this.a=null},
dfb:function dfb(d){this.a=d},
aXc(d,e,f){return D.eBB(d,e,f)},
eBB(d,e,f){var w=0,v=B.l(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h
var $async$aXc=B.h(function(g,a0){if(g===1){s.push(a0)
w=t}for(;;)switch(w){case 0:j=R.mx()
i=j
if(i==null)p=null
else{i=i.gaL().e.a
i=i==null?null:i.r
p=i==null?null:i.a}r=p
if(j==null||r==null){u=!1
w=1
break}q=C.b.u(B.aa(e.a,"Art.",""))
t=4
i=d.r
w=f?7:9
break
case 7:o=j.a1("artigos_favoritos")
n=N.dym(e.c)
m=n.length<=140?n:C.b.Y(n,0,140)
l=x.N
w=10
return B.b(o.hw(B.a4(["user_id",r,"tabela_codigo",i,"numero_artigo",q,"conteudo_preview",m,"artigo_id",i+"::"+B.n(q)],l,l),"user_id,tabela_codigo,numero_artigo"),$async$aXc)
case 10:w=8
break
case 9:w=11
return B.b(j.a1("artigos_favoritos").he(0).ac("user_id",r).ac("tabela_codigo",i).ac("numero_artigo",q),$async$aXc)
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
return B.k($async$aXc,v)},
dpI(d,e){return D.esy(d,e)},
esy(d,e){var w=0,v=B.l(x.u),u,t=2,s=[],r,q,p,o,n,m,l
var $async$dpI=B.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:n=R.mx()
m=n
if(m==null)p=null
else{m=m.gaL().e.a
m=m==null?null:m.r
p=m==null?null:m.a}r=p
if(n==null||r==null){u=null
w=1
break}t=4
m=n.a1("artigos_favoritos").aI(0,"id").ac("user_id",r).ac("tabela_codigo",d.r)
w=7
return B.b(m.ac("numero_artigo",C.b.u(B.aa(e.a,"Art.",""))).f9(),$async$dpI)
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
return B.k($async$dpI,v)},
dpJ(d,e){return D.esz(d,e)},
esz(d,e){var w=0,v=B.l(x.u),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$dpJ=B.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:m=R.mx()
l=m
if(l==null)o=null
else{l=l.gaL().e.a
l=l==null?null:l.r
o=l==null?null:l.a}r=o
if(m==null||r==null){u=null
w=1
break}t=4
l=m.a1("artigos_grifos").aI(0,"highlights").ac("user_id",r).ac("tabela_codigo",d.r)
w=7
return B.b(l.ac("numero_artigo",C.b.u(B.aa(e.a,"Art.",""))).f9(),$async$dpJ)
case 7:q=g
l=q
p=l==null?null:J.x(l,"highlights")
l=x.j.b(p)&&J.ct(p)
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
return B.k($async$dpJ,v)},
a28(d,e,f){return D.eBC(d,e,f)},
eBC(a4,a5,a6){var w=0,v=B.l(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$a28=B.h(function(a7,a8){if(a7===1){s.push(a8)
w=t}for(;;)switch(w){case 0:a1=R.mx()
a2=a1
if(a2==null)g=null
else{a2=a2.gaL().e.a
a2=a2==null?null:a2.r
g=a2==null?null:a2.a}r=g
if(a1==null||r==null){u=!1
w=1
break}q=C.b.u(B.aa(a5.a,"Art.",""))
t=4
a2=a4.r
w=7
return B.b(a1.a1("artigos_grifos").aI(0,"highlights").ac("user_id",r).ac("tabela_codigo",a2).ac("numero_artigo",q).f9(),$async$a28)
case 7:p=a8
f=p
o=f==null?null:J.x(f,"highlights")
n=[]
if(x.j.b(o))for(f=J.aj(o),e=x.f;f.q();){m=f.gC(f)
if(e.b(m)){d=J.x(m,"origem")
d=B.n(d==null?"":d)==="ia"}else d=!1
if(d)J.bc(n,m)}l=n
k=[]
for(j=0,n=J.R(a6),f=x.N,e=x.z,d="flutter-"+a2+"::";j<n.gD(a6);++j){i=B.I(f,e)
J.bq(i,"id",d+B.n(q)+"::"+B.n(j))
J.ev(i,n.h(a6,j).anu())
J.bc(k,i)}J.ev(k,l)
h=k
w=J.at(h)===0?8:10
break
case 8:w=11
return B.b(a1.a1("artigos_grifos").he(0).ac("user_id",r).ac("tabela_codigo",a2).ac("numero_artigo",q),$async$a28)
case 11:w=9
break
case 10:w=12
return B.b(a1.a1("artigos_grifos").hw(B.a4(["user_id",r,"tabela_codigo",a2,"numero_artigo",q,"artigo_id",a2+"::"+B.n(q),"highlights",h,"updated_at",new B.aQ(Date.now(),0,!1).dA().cc()],f,x.C),"user_id,tabela_codigo,numero_artigo"),$async$a28)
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
return B.k($async$a28,v)},
duy(d,e){return D.exk(d,e)},
exk(d,e){var w=0,v=B.l(x.bU),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$duy=B.h(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:h=R.mx()
g=h
if(g==null)m=null
else{g=g.gaL().e.a
g=g==null?null:g.r
m=g==null?null:g.a}r=m
if(h==null||r==null){u=null
w=1
break}t=4
g=h.a1("artigos_grifos").aI(0,"highlights").ac("user_id",r).ac("tabela_codigo",d.r)
w=7
return B.b(g.ac("numero_artigo",C.b.u(B.aa(e.a,"Art.",""))).f9(),$async$duy)
case 7:q=a1
g=q
p=g==null?null:J.x(g,"highlights")
if(!x.j.b(p)){u=A.l7
w=1
break}o=B.a([],x.Z)
for(g=J.aj(p),l=x.f,k=x.N,j=x.z;g.q();){n=g.gC(g)
if(l.b(n))J.bc(o,D.dMf(B.c5(n,k,j)))}o=o
g=B.a0(o).i("Y<1>")
o=B.G(new B.Y(o,new D.duz(),g),g.i("M.E"))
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
return B.k($async$duy,v)},
duz:function duz(){},
dV2(d,e,f){var w,v,u,t,s,r,q,p
if(f)for(w=[d.toLowerCase(),e.toLowerCase()],v=w.length,u=0;u<v;++u)if(A.ajH.U(0,w[u]))return"constituicao/cf88-adct"
for(w=[d.toLowerCase(),e.toLowerCase()],v=w.length,u=0;u<v;++u){t=w[u]
s=A.ajH.h(0,t)
if(s!=null)return"constituicao/"+s
r=A.cRt.h(0,t)
if(r!=null)return"codigos/"+r
q=A.cYp.h(0,t)
if(q!=null)return"estatutos/"+q
p=A.cQn.h(0,t)
if(p!=null)return"leis/"+p}return null},
dTy(d){var w,v,u,t=null,s=B.aa(d,"\xba",""),r=B.h1(B.aa(s,"\xb0",""),B.W("(\\d)\\.(\\d)",!0,!1,!1,!1),new D.dk3(),t),q=B.W("(?:art(?:igo)?\\.?\\s*)?(\\d+)(?:\\s*[-\u2013\u2014]\\s*([A-Za-z]))?",!1,!1,!1,!1).bD(r)
if(q==null)return t
s=q.b
w=s[1]
v=B.bg(w==null?"":w,t)
if(v==null||v<=0)return t
u=s[2]
s=u==null||u.length===0
w=B.n(v)
return s?w:w+"-"+u.toLowerCase()},
eng(d){var w,v,u,t,s,r=null,q=B.jY(d),p=q==null?r:q.gf5(q)
q=C.c.gal((p==null?d:p).split("/"))
w=B.W("\\.(mp3|wav|m4a|ogg)$",!0,!1,!1,!1)
v=B.aa(q.toLowerCase(),w,"")
q=B.W("_\\d{10,}$",!0,!1,!1,!1)
v=B.h1(B.aa(v,q,""),B.W("(\\d)\\.(\\d)",!0,!1,!1,!1),new D.dk2(),r)
u=B.W("(?:art(?:igo)?)?[\\s_.-]*(\\d+)(?:[\\s_.-]*([a-z]))?(?:\\b|_|$)",!0,!1,!1,!1).bD(v)
if(u==null)return r
q=u.b
w=q[1]
t=B.bg(w==null?"":w,r)
if(t==null||t<=0)return r
s=q[2]
q=s==null||s.length===0
w=B.n(t)
return q?w:w+"-"+s},
eCp(d,e,f,g){var w,v,u,t=D.dV2(e,g,d),s=D.dTy(f)
if(t==null||s==null)return null
w=s.split("-")
v=B.ff(C.c.gP(w),null,null)
u=w.length>1?"-"+w[1].toUpperCase():""
return"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/narracoes/"+t+"/"+("Art.%20"+C.b.aR(C.m.n(v),4,"0")+u+".mp3")},
ezD(d,e,f,g,h){var w,v=B.mz(f),u=D.dTy(g),t=D.dV2(e,h,d),s=B.jY(v),r=s==null?null:s.gf5(s)
if(r==null)r=""
w=t==null||C.b.k(r,"/narracoes/"+t+"/")
if((C.b.S(v,"https://")||C.b.S(v,"http://"))&&!C.b.k(v,"izspjvegxdfgkgibpyst.supabase.co")&&u!=null&&D.eng(v)===u&&w)return v
return D.eCp(d,e,g,h)},
dk3:function dk3(){},
dk2:function dk2(){},
els(){return B.dX("artigo_praticar_cp","")},
doZ(d,e,f){var w=0,v=B.l(x.y),u
var $async$doZ=B.h(function(g,h){if(g===1)return B.i(h,v)
for(;;)switch(w){case 0:w=3
return B.b(C.bW.iR(C.bW,B.dZ5(),x.r),$async$doZ)
case 3:if(d.e==null){u=!1
w=1
break}B.co("mapas_mentais")
u=Bk.aW2(d,e,f)
w=1
break
case 1:return B.j(u,v)}})
return B.k($async$doZ,v)},
Yt:function Yt(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
bI2:function bI2(d){this.a=d},
Yy:function Yy(d,e){this.c=d
this.a=e},
bJk:function bJk(d){this.a=d},
efJ(d,e,f){return new D.Pk(f,d,e,null)},
A9:function A9(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
Pk:function Pk(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ajY:function ajY(d,e,f,g,h,i,j,k){var _=this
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
_.go=-1
_.id=!1
_.k1=j
_.k2=k
_.c=_.a=null},
cAh:function cAh(d){this.a=d},
cAi:function cAi(){},
cA_:function cA_(d){this.a=d},
cA0:function cA0(d,e){this.a=d
this.b=e},
cA1:function cA1(d){this.a=d},
cA5:function cA5(){},
czN:function czN(d,e){this.a=d
this.b=e},
czO:function czO(d,e){this.a=d
this.b=e},
czP:function czP(d){this.a=d},
cAJ:function cAJ(d){this.a=d},
cAI:function cAI(d,e){this.a=d
this.b=e},
cA4:function cA4(d,e){this.a=d
this.b=e},
cA8:function cA8(d){this.a=d},
cA7:function cA7(){},
cA9:function cA9(d,e,f){this.a=d
this.b=e
this.c=f},
cA6:function cA6(){},
cAa:function cAa(d,e,f){this.a=d
this.b=e
this.c=f},
cAb:function cAb(d,e){this.a=d
this.b=e},
cAc:function cAc(d,e){this.a=d
this.b=e},
cAf:function cAf(d,e){this.a=d
this.b=e},
cAd:function cAd(d){this.a=d},
cAe:function cAe(d,e){this.a=d
this.b=e},
cAg:function cAg(d,e){this.a=d
this.b=e},
czm:function czm(d,e){this.a=d
this.b=e},
czd:function czd(d){this.a=d},
cze:function cze(d,e,f){this.a=d
this.b=e
this.c=f},
czf:function czf(d,e){this.a=d
this.b=e},
czc:function czc(d){this.a=d},
czg:function czg(d,e){this.a=d
this.b=e},
czh:function czh(d,e){this.a=d
this.b=e},
czb:function czb(d){this.a=d},
czi:function czi(d,e){this.a=d
this.b=e},
cza:function cza(d){this.a=d},
cz7:function cz7(){},
czj:function czj(d,e){this.a=d
this.b=e},
cz9:function cz9(d){this.a=d},
czk:function czk(d,e){this.a=d
this.b=e},
cz8:function cz8(d){this.a=d},
czl:function czl(d,e){this.a=d
this.b=e},
czL:function czL(d){this.a=d},
czM:function czM(d){this.a=d},
czH:function czH(d){this.a=d},
czI:function czI(d,e){this.a=d
this.b=e},
czG:function czG(){},
czJ:function czJ(d,e){this.a=d
this.b=e},
czF:function czF(){},
czK:function czK(d,e){this.a=d
this.b=e},
czE:function czE(d){this.a=d},
cAm:function cAm(d){this.a=d},
cAo:function cAo(d,e){this.a=d
this.b=e},
czn:function czn(d,e){this.a=d
this.b=e},
czo:function czo(d,e){this.a=d
this.b=e},
cAk:function cAk(d){this.a=d},
cAl:function cAl(){},
cA2:function cA2(d,e,f){this.a=d
this.b=e
this.c=f},
cA3:function cA3(d,e,f){this.a=d
this.b=e
this.c=f},
czT:function czT(d){this.a=d},
czU:function czU(d){this.a=d},
czX:function czX(d){this.a=d},
czQ:function czQ(d,e){this.a=d
this.b=e},
czW:function czW(d){this.a=d},
czR:function czR(d,e){this.a=d
this.b=e},
czV:function czV(d){this.a=d},
czS:function czS(d){this.a=d},
czY:function czY(d){this.a=d},
czZ:function czZ(d){this.a=d},
cAn:function cAn(d,e){this.a=d
this.b=e},
cAj:function cAj(d){this.a=d},
czD:function czD(d,e,f){this.a=d
this.b=e
this.c=f},
czu:function czu(d,e){this.a=d
this.b=e},
czt:function czt(d){this.a=d},
czv:function czv(d,e){this.a=d
this.b=e},
czw:function czw(d,e){this.a=d
this.b=e},
czs:function czs(d,e){this.a=d
this.b=e},
czx:function czx(){},
czy:function czy(d,e,f){this.a=d
this.b=e
this.c=f},
czr:function czr(d,e){this.a=d
this.b=e},
czz:function czz(d,e,f){this.a=d
this.b=e
this.c=f},
czq:function czq(d){this.a=d},
czA:function czA(){},
czB:function czB(d,e,f){this.a=d
this.b=e
this.c=f},
czp:function czp(d){this.a=d},
czC:function czC(d,e){this.a=d
this.b=e},
cAw:function cAw(d){this.a=d},
cAv:function cAv(d,e){this.a=d
this.b=e},
cAx:function cAx(d){this.a=d},
cAu:function cAu(d){this.a=d},
cAy:function cAy(d){this.a=d},
cAA:function cAA(d,e){this.a=d
this.b=e},
cAt:function cAt(d,e){this.a=d
this.b=e},
cAB:function cAB(d){this.a=d},
cAC:function cAC(d){this.a=d},
cAD:function cAD(d){this.a=d},
cAs:function cAs(d){this.a=d},
cAE:function cAE(d){this.a=d},
cAF:function cAF(d){this.a=d},
cAG:function cAG(d){this.a=d},
cAH:function cAH(d){this.a=d},
cAr:function cAr(d){this.a=d},
cAz:function cAz(d,e){this.a=d
this.b=e},
cAp:function cAp(d,e){this.a=d
this.b=e},
cAq:function cAq(d){this.a=d},
Po:function Po(d,e,f){this.c=d
this.d=e
this.a=f},
aR7:function aR7(){this.c=this.a=null},
cEE:function cEE(d,e,f){this.a=d
this.b=e
this.c=f},
atY:function atY(d,e){this.c=d
this.a=e},
dR3(d){var w,v,u,t,s,r,q,p,o,n=d.h(0,"videoId")
if(n==null)n=d.h(0,"video_id")
w=D.KR(n==null?d.h(0,"id"):n)
n=d.h(0,"thumb")
if(n==null)n=d.h(0,"thumbnail")
v=D.KR(n==null?d.h(0,"capa"):n)
u=d.h(0,"thumbnails")
if(v.length===0&&x.f.b(u))for(n=x.f,t=J.R(u),s=0;s<3;++s){r=t.h(u,A.cuq[s])
if(n.b(r)){q=J.x(r,"url")
q=q==null?null:C.b.u(J.a7(q))
q=(q==null?"":q).length!==0}else q=!1
if(q){n=J.x(r,"url")
v=n==null?null:C.b.u(J.a7(n))
if(v==null)v=""
break}}n=d.h(0,"titulo")
if(n==null)n=d.h(0,"title")
n=D.dEC(D.KR(n==null?d.h(0,"nome"):n))
t=d.h(0,"canal")
if(t==null)t=d.h(0,"channelTitle")
t=D.dEC(D.KR(t==null?d.h(0,"channel"):t))
q=d.h(0,"duracaoSegundos")
if(q==null)q=d.h(0,"duracao_segundos")
q=D.dUr(q==null?d.h(0,"duracao"):q)
p=d.h(0,"publicadoEm")
p=B.eX(D.KR(p==null?d.h(0,"publishedAt"):p))
o=d.h(0,"visualizacoes")
if(o==null)o=d.h(0,"viewCount")
return new D.mn(w,n,t,v,q,p,D.dUr(o==null?d.h(0,"views"):o))},
KR(d){var w=d==null?null:C.b.u(J.a7(d))
return w==null?"":w},
dUr(d){var w,v
if(typeof d=="number")return C.l.a9(d)
w=D.KR(d)
v=B.W("[^0-9-]",!0,!1,!1,!1)
w=B.bg(B.aa(w,v,""),null)
return w==null?0:w},
dEC(d){var w,v=B.aa(d,"&quot;",'"')
v=B.aa(v,"&#39;","'")
v=B.aa(v,"&apos;","'")
v=B.aa(v,"&lt;","<")
v=B.aa(v,"&gt;",">")
v=B.aa(v,"&amp;","&")
w=B.W("\\s+",!0,!1,!1,!1)
return C.b.u(B.aa(v,w," "))},
a22(d){var w,v={}
v.a=d.toLowerCase()
A.cS_.aW(0,new D.dw0(v))
v=v.a
w=B.W("[^a-z0-9]+",!0,!1,!1,!1)
v=B.aa(v,w," ")
w=B.W("\\s+",!0,!1,!1,!1)
return C.b.u(B.aa(v,w," "))},
aoT(d,e){var w,v,u,t,s=B.ay(x.N),r=B.a([],x.s)
for(w=D.a22(d).split(" "),v=w.length,u=0;u<v;++u){t=w[u]
if(t.length<3||A.dFW.k(0,t))continue
if(s.E(0,t))r.push(t)
if(r.length>=e)break}return r},
ao2(d){var w=D.dEC(d),v=B.W("\\s+",!0,!1,!1,!1)
w=B.aa(w,v," ")
v=B.W("^[.\\-\u2013\u2014:;,\\s]+|[.\\-\u2013\u2014:;,\\s]+$",!0,!1,!1,!1)
return C.b.u(B.aa(w,v,""))},
dGU(d,e,f,g,h,i){var w,v,u,t,s,r,q,p=D.a22(d.b),o=D.a22(d.c),n=D.a22(i),m=n.length>=5&&C.b.k(p,n)?45:0
for(w=D.aoT(e,8),v=w.length,u=0;u<w.length;w.length===v||(0,B.J)(w),++u){t=w[u]
if(B.fu(p,t,0))m+=9
if(B.fu(o,t,0))m+=2}w=B.W("\\d+",!0,!1,!1,!1).bD(g)
s=w==null?null:w.b[0]
if(s==null)s=""
if(s.length!==0){w=B.W("(^| )(art|artigo) ?"+s+"( |$)",!0,!1,!1,!1)
w=w.b.test(p)}else w=!1
if(w)m+=28
r=D.a22(f)
if(r.length>=5&&C.b.k(p,r))m+=16
q=D.a22(h)
if(q.length>=2){w=B.W("(^| )"+B.SE(q)+"( |$)",!0,!1,!1,!1)
w=w.b.test(p)}else w=!1
if(w)m+=8
if(C.b.k(p,"videoaula")||C.b.k(p,"aula"))m+=5
w=d.e
if(w>=180)m+=6
if(w>0&&w<60)m-=25
w=d.r
if(w>=1e5)m+=4
return w>=1e4?m+2:m},
dZi(d,e,f,g,h,i,j){var w,v,u,t,s,r=x.b,q=B.I(x.N,r)
for(w=J.aj(d);w.q();){v=w.gC(w)
u=v.a
if(u.length===0||v.b.length===0)continue
q.bm(0,u,new D.dxQ(v))}w=q.$ti.i("bo<2>")
w=B.G(new B.bo(q,w),w.i("M.E"))
w=new B.rk(w,B.a0(w).i("rk<1>"))
t=w.gbP(w).bu(0)
C.c.by(t,new D.dxR(e,g,f,i,j))
w=B.a([],x.R)
for(v=t.length,s=0;s<t.length;t.length===v||(0,B.J)(t),++s){u=t[s].b
if(D.dGU(u,e,f,g,i,j)>=h)w.push(u)}return B.ce(w,0,B.cS(3,"count",x.S),r).hF(0,!1)},
dTR(){var w,v
try{w=$.bb().b
w===$&&B.f()
return w}catch(v){return null}},
dTz(d){var w,v,u,t
for(w=new B.jx(D.a22(d)),v=x.G,w=new B.b_(w,w.gD(0),v.i("b_<aU.E>")),v=v.i("aU.E"),u=2166136261;w.q();){t=w.d
u=((u^(t==null?v.a(t):t))>>>0)*16777619>>>0}return"videoaula_artigo_"+C.m.mJ(u,16)},
dmc(d){return D.epN(d)},
epN(a0){var w=0,v=B.l(x.cC),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$dmc=B.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:t=4
w=7
return B.b(B.bk(),$async$dmc)
case 7:r=a2
i=D.dTz(a0)
q=B.bm(J.x(r.a,i))
if(q==null||q.length===0){u=null
w=1
break}p=C.X.bz(0,q,null)
i=x.f
if(!i.b(p)){u=null
w=1
break}o=B.eX(D.KR(J.x(p,"salvoEm")))
n=D.KR(J.x(p,"fonte"))
m=J.z(n,"youtube_api")?C.KW:C.YU
if(o==null||new B.aQ(Date.now(),0,!1).dd(o).a>m.a){u=null
w=1
break}l=B.a([],x.R)
k=J.x(p,"videos")
if(x.j.b(k))for(h=J.aj(k),g=x.N,f=x.z;h.q();){j=h.gC(h)
if(i.b(j))J.bc(l,D.dR3(B.c5(j,g,f)))}if(J.at(l)===0){u=null
w=1
break}i=l
i=B.ce(i,0,B.cS(3,"count",x.S),B.a0(i).c).hF(0,!1)
h=J.at(n)===0?"catalogo":n
g=D.KR(J.x(p,"aviso"))
u=new D.OG(i,a0,h,g)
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
return B.k($async$dmc,v)},
ao6(d){return D.er9(d)},
er9(d){var w=0,v=B.l(x.H),u=1,t=[],s,r,q,p,o,n,m,l,k,j
var $async$ao6=B.h(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:u=3
w=6
return B.b(B.bk(),$async$ao6)
case 6:s=f
p=D.dTz(d.b)
o=new B.aQ(Date.now(),0,!1).cc()
r=B.a([],x.X)
for(n=d.a,m=n.length,l=0;l<n.length;n.length===m||(0,B.J)(n),++l){q=n[l]
J.bc(r,q.aC())}w=7
return B.b(s.aQ("String",p,C.X.bp(B.a4(["salvoEm",o,"fonte",d.c,"aviso",d.d,"videos",r],x.N,x.C),null)),$async$ao6)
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
return B.k($async$ao6,v)},
es_(d){var w,v,u,t,s,r,q,p,o=d
if(typeof o=="string")try{o=C.X.bz(0,o,null)}catch(w){return A.p6}v=x.f
u=v.b(o)?J.x(o,"videos"):o
if(!x.j.b(u))return A.p6
t=B.a([],x.R)
for(s=J.aj(u),r=x.N,q=x.z;s.q();){p=s.gC(s)
if(v.b(p))t.push(D.dR3(B.c5(p,r,q)))}v=x.cF
v=B.G(new B.Y(t,new D.doq(),v),v.i("M.E"))
return v},
djC(d,e,f,g,h,i){var w=0,v=B.l(x.K),u,t,s,r,q,p,o
var $async$djC=B.h(function(j,k){if(j===1)return B.i(k,v)
for(;;)switch(w){case 0:r=D.dTR()
q=r==null
p=q?null:r.gaL().e.a
if(q||p==null){u=A.p6
w=1
break}q=r.ax
q===$&&B.f()
t=x.N
s=B.a4(["Authorization","Bearer "+p.c],t,t)
o=D
w=3
return B.b(q.jK("videoaula-artigo-youtube",B.a4(["leiNome",f,"siglaLei",h,"numeroArtigo",g,"tituloArtigo",i,"capitulo",d,"consulta",e,"limite",3],t,x.C),s).aJ(0,C.C2),$async$djC)
case 3:u=o.es_(k.a)
w=1
break
case 1:return B.j(u,v)}})
return B.k($async$djC,v)},
erG(d){var w,v=B.W("[^A-Za-z\xc0-\xd6\xd8-\xf6\xf8-\xff0-9 ]",!0,!1,!1,!1)
v=B.aa(d,v," ")
w=B.W("\\s+",!0,!1,!1,!1)
return C.b.u(B.aa(v,w," "))},
djx(d,e){var w=0,v=B.l(x.K),u,t,s,r,q,p,o,n,m,l
var $async$djx=B.h(function(f,g){if(f===1)return B.i(g,v)
for(;;)switch(w){case 0:l=D.dTR()
if(l==null){u=A.p6
w=1
break}t=x.N
s=B.cz(D.aoT(e,5),t)
s.v(0,D.aoT(d,5))
r=B.N(s).i("lC<1,c>")
q=r.i("Y<M.E>")
p=B.k8(new B.Y(new B.lC(s,D.eCB(),r),new D.djy(),q),5,q.i("M.E"))
if(!p.gR(0).q()){u=A.p6
w=1
break}o=new D.djA(l,B.f4(p,new D.djz(),B.N(p).i("M.E"),t).a3(0,","))
t=B.a([],x.D)
for(n=0;n<4;++n)t.push(o.$1(Ai.oZ[n]))
w=3
return B.b(B.ez(t,!1,x.K),$async$djx)
case 3:m=g
t=B.a([],x.R)
for(s=J.aj(m);s.q();)C.c.v(t,s.gC(s))
u=t
w=1
break
case 1:return B.j(u,v)}})
return B.k($async$djx,v)},
djB(){var w=0,v=B.l(x.K),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h
var $async$djB=B.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return B.b($.tf().Ka("assets/videoaulas/catalogo_reserva.json"),$async$djB)
case 7:r=e
q=C.X.bz(0,r,null)
if(!x.j.b(q)){u=A.p6
w=1
break}p=B.a([],x.R)
for(n=J.aj(q),m=x.f,l=x.N,k=x.z;n.q();){o=n.gC(n)
if(m.b(o)){j=A3.b01("",B.c5(o,l,k))
J.bc(p,new D.mn(j.c,j.d,j.r,j.f,j.z,null,0))}}u=p
w=1
break
t=2
w=6
break
case 4:t=3
h=s.pop()
u=A.p6
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return B.j(u,v)
case 2:return B.i(s.at(-1),v)}})
return B.k($async$djB,v)},
KS(d,e,f,g,h,i,j){return D.etm(d,e,f,g,h,i,j)},
etm(a5,a6,a7,a8,a9,b0,b1){var w=0,v=B.l(x.a_),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$KS=B.h(function(b2,b3){if(b2===1){s.push(b3)
w=t}for(;;)switch(w){case 0:a3=D.ao2(b1)
if(a3.length===0||D.aoT(a3,8).length===0)a3=D.ao2(a5)
if(a3.length===0||D.aoT(a3,8).length===0)a3=C.c.a3(D.aoT(b0,6)," ")
k=D.ao2(a8)
j=D.ao2(a7.length!==0?a7:a9)
i=B.a([],x.s)
if(k.length!==0)i.push(k)
if(j.length!==0)i.push(j)
if(a3.length!==0)i.push(a3)
i.push("videoaula")
i=C.c.a3(i," ")
h=B.W("\\s+",!0,!1,!1,!1)
r=C.b.u(B.aa(i,h," "))
w=!a6?3:4
break
case 3:w=5
return B.b(D.dmc(r),$async$KS)
case 5:g=b3
if(g!=null){u=g
w=1
break}case 4:q=null
t=7
w=10
return B.b(D.djC(a5,r,a7,a8,a9,b1),$async$KS)
case 10:p=b3
o=D.dZi(p,r,a7,a8,-1000,a9,b1)
w=J.at(o)!==0?11:12
break
case 11:n=new D.OG(o,r,"youtube_api","")
w=13
return B.b(D.ao6(n),$async$KS)
case 13:u=n
w=1
break
case 12:t=2
w=9
break
case 7:t=6
a4=s.pop()
m=B.a1(a4)
l=B.an(a4)
q=m
w=9
break
case 6:w=2
break
case 9:e=D.djx(r,b1)
d=D.djB()
w=14
return B.b(e,$async$KS)
case 14:a0=b3
w=15
return B.b(d,$async$KS)
case 15:a1=b3
i=B.G(a0,x.b)
C.c.v(i,a1)
a2=D.dZi(i,r,a7,a8,12,a9,b1)
w=a2.length!==0?16:17
break
case 16:i=q==null?"Op\xe7\xf5es do cat\xe1logo de Videoaulas para este tema.":"A busca ao vivo do YouTube ainda n\xe3o respondeu. Mostrando o cat\xe1logo de Videoaulas deste tema."
n=new D.OG(a2,r,"catalogo",i)
w=18
return B.b(D.ao6(n),$async$KS)
case 18:u=n
w=1
break
case 17:throw B.y(A.aLC)
case 1:return B.j(u,v)
case 2:return B.i(s.at(-1),v)}})
return B.k($async$KS,v)},
mn:function mn(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
OG:function OG(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ach:function ach(){},
dw0:function dw0(d){this.a=d},
dxQ:function dxQ(d){this.a=d},
dxR:function dxR(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
doq:function doq(){},
djy:function djy(){},
djz:function djz(){},
djA:function djA(d,e){this.a=d
this.b=e},
PZ:function PZ(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aRY:function aRY(){var _=this
_.e=_.d=null
_.f=!0
_.r=0
_.c=_.a=null},
dem:function dem(d){this.a=d},
den:function den(d,e){this.a=d
this.b=e},
deo:function deo(d,e){this.a=d
this.b=e},
dej:function dej(d){this.a=d},
del:function del(d,e){this.a=d
this.b=e},
dek:function dek(){},
dep:function dep(d){this.a=d},
deq:function deq(d){this.a=d},
der:function der(d){this.a=d},
caq:function caq(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4,a5){var _=this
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
car:function car(d){this.a=d},
av7:function av7(d,e,f){this.d=d
this.z=e
this.a=f},
aXb(d,e,f){return D.eBA(d,e,f)},
eBA(d,e,f){var w=0,v=B.l(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$aXb=B.h(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:l=$.bb().b
l===$&&B.f()
r=l
l=r.gaL().e.a
l=l==null?null:l.r
q=l==null?null:l.a
if(q==null){u=!1
w=1
break}p=C.b.u(B.aa(e.a,"Art.",""))
t=4
l=d.r
w=7
return B.b(r.a1("artigos_anotacoes").he(0).ac("user_id",q).ac("tabela_codigo",l).ac("numero_artigo",p),$async$aXb)
case 7:o=C.b.u(f)
w=o.length!==0?8:9
break
case 8:n=x.N
w=10
return B.b(r.a1("artigos_anotacoes").ez(0,B.a4(["tabela_codigo",l,"numero_artigo",p,"artigo_id",l+"::"+B.n(p),"anotacao",o,"user_id",q],n,n)),$async$aXb)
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
return B.k($async$aXb,v)},
duk(d,e){return D.exj(d,e)},
exj(d,e){var w=0,v=B.l(x.aD),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$duk=B.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=$.bb().b
l===$&&B.f()
r=l
l=r.gaL().e.a
l=l==null?null:l.r
q=l==null?null:l.a
if(q==null){u=null
w=1
break}p=C.b.u(B.aa(e.a,"Art.",""))
t=4
w=7
return B.b(r.a1("artigos_anotacoes").aI(0,"anotacao").ac("user_id",q).ac("tabela_codigo",d.r).ac("numero_artigo",p).cf(0,"updated_at",!1).bR(1),$async$duk)
case 7:o=g
n=o
if(J.bD(n)){u=null
w=1
break}l=J.x(x.f.a(J.f6(n)),"anotacao")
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
return B.k($async$duk,v)},
a5C(d){var w=0,v=B.l(x.at),u,t
var $async$a5C=B.h(function(e,f){if(e===1)return B.i(f,v)
for(;;)switch(w){case 0:w=3
return B.b(Aj.UQ(),$async$a5C)
case 3:t=f
if(t.k(0,d))t.H(0,d)
else t.E(0,d)
w=4
return B.b(C_.yE("favoritos",t.bu(0),null,null),$async$a5C)
case 4:w=5
return B.b(BZ.L7("favoritos_excluidos_v1",d,!t.k(0,d)),$async$a5C)
case 5:u=t
w=1
break
case 1:return B.j(u,v)}})
return B.k($async$a5C,v)}},A,An,K,B2,G,A4,B3,B4,B5,B6,B7,B8,B9,Ba,X,Bb,Bc,O,P,I,A5,Bd,A6,E,Be,Y,Bf,Bg,Ao,Bh,U,Ap,Bi,Aq,A7,Ar,Bj,Bk,Z,As,H,Bl,Bm,Bn,Bo,At,Bp,Bq,Br,Bs,A_,Bt,A0,Bu,A1,Au,Bv,Bw,Bx,V,By,Bz,BA,BB,Av,BC,BD,Aw,A8,BE,BF,BG,BH,BI,BJ,BK,Ax,Ay,BL,BM,Az,BN,BO,BP,BQ,Q,BR,BS,BT,BU,AA,AB,BV,BW,BX,BY,BZ,C_
J=c[1]
B=c[0]
C=c[2]
AC=c[151]
AD=c[110]
AE=c[431]
L=c[120]
M=c[619]
A9=c[220]
A2=c[240]
Aa=c[893]
Ab=c[633]
Ac=c[111]
Ad=c[83]
Ae=c[327]
AF=c[368]
AG=c[360]
F=c[227]
AH=c[369]
AI=c[910]
W=c[906]
AJ=c[413]
AK=c[481]
Af=c[909]
AL=c[318]
AM=c[639]
AN=c[905]
AO=c[892]
AP=c[898]
AQ=c[894]
Ag=c[341]
Ah=c[647]
A3=c[107]
Ai=c[902]
AR=c[155]
AS=c[899]
AT=c[904]
AU=c[421]
AV=c[896]
R=c[175]
Aj=c[132]
N=c[152]
Ak=c[320]
AW=c[901]
Al=c[908]
S=c[749]
T=c[761]
AX=c[128]
Am=c[585]
AY=c[325]
AZ=c[771]
B_=c[841]
B0=c[578]
B1=c[76]
D=a.updateHolder(c[79],D)
A=c[891]
An=c[386]
K=c[280]
B2=c[907]
G=c[272]
A4=c[741]
B3=c[801]
B4=c[415]
B5=c[78]
B6=c[348]
B7=c[548]
B8=c[411]
B9=c[366]
Ba=c[185]
X=c[395]
Bb=c[489]
Bc=c[241]
O=c[446]
P=c[540]
I=c[282]
A5=c[242]
Bd=c[124]
A6=c[104]
E=c[859]
Be=c[600]
Y=c[406]
Bf=c[433]
Bg=c[605]
Ao=c[744]
Bh=c[337]
U=c[147]
Ap=c[897]
Bi=c[787]
Aq=c[818]
A7=c[179]
Ar=c[439]
Bj=c[157]
Bk=c[7]
Z=c[208]
As=c[549]
H=c[790]
Bl=c[798]
Bm=c[281]
Bn=c[803]
Bo=c[668]
At=c[294]
Bp=c[800]
Bq=c[512]
Br=c[523]
Bs=c[321]
A_=c[806]
Bt=c[490]
A0=c[610]
Bu=c[659]
A1=c[336]
Au=c[169]
Bv=c[195]
Bw=c[218]
Bx=c[194]
V=c[450]
By=c[302]
Bz=c[502]
BA=c[535]
BB=c[538]
Av=c[539]
BC=c[712]
BD=c[343]
Aw=c[235]
A8=c[427]
BE=c[572]
BF=c[871]
BG=c[903]
BH=c[340]
BI=c[385]
BJ=c[475]
BK=c[895]
Ax=c[394]
Ay=c[265]
BL=c[661]
BM=c[239]
Az=c[822]
BN=c[477]
BO=c[565]
BP=c[443]
BQ=c[451]
Q=c[452]
BR=c[454]
BS=c[900]
BT=c[614]
BU=c[569]
AA=c[303]
AB=c[222]
BV=c[378]
BW=c[167]
BX=c[418]
BY=c[869]
BZ=c[210]
C_=c[215]
D.Gi.prototype={
gaTv(){var w,v=this,u=!0
if(v.b.length===0){w=v.d
if(!w.gbt(w)){u=v.e
u=u.gbt(u)||v.f.length!==0}}return u},
gaOy(){var w=this.d.h(0,"titulo")
return C.b.u(B.n(w==null?"":w))},
galx(){var w=this.d.h(0,"resumo")
return C.b.u(B.n(w==null?"":w))},
gaOx(){var w=this.d.h(0,"contexto")
return C.b.u(B.n(w==null?"":w))},
gc3F(){var w,v,u,t,s,r=B.a([],x.c6),q=x.g.a(this.d.h(0,"ramos"))
q=J.aj(q==null?C.dy:q)
w=x.f
while(q.q()){v=q.gC(q)
if(w.b(v)){u=J.R(v)
t=u.h(v,"titulo")
t=C.b.u(B.n(t==null?"":t))
s=D.zh(u.h(v,"itens"))
u=u.h(v,"nota")
r.push(new B.aO0(s,C.b.u(B.n(u==null?"":u)),t))}}q=x.aQ
r=B.G(new B.Y(r,new D.b4u(),q),q.i("M.E"))
return r},
gaTA(){var w,v,u,t,s,r=B.a([],x.bt),q=x.g.a(this.d.h(0,"termos"))
q=J.aj(q==null?C.dy:q)
w=x.f
while(q.q()){v=q.gC(q)
if(w.b(v)){u=J.R(v)
t=u.h(v,"titulo")
if(t==null)t=u.h(v,"termo")
t=C.b.u(B.n(t==null?"":t))
s=u.h(v,"texto")
u=s==null?u.h(v,"definicao"):s
r.push(new B.ai6(C.b.u(B.n(u==null?"":u)),t))}else if(C.b.u(B.n(v)).length!==0)r.push(new B.ai6(C.b.u(B.n(v)),""))}q=x.aq
r=B.G(new B.Y(r,new D.b4v(),q),q.i("M.E"))
return r},
gaOu(){var w=this.e.h(0,"titulo")
return D.dXQ(B.n(w==null?"":w))}}
D.arK.prototype={
gaGm(){var w=C.b.u(this.w)
if(this.x)return"ADCT, Art. "+w
return C.b.S(w.toLowerCase(),"art")?w:"Art. "+w},
gaH9(){if(this.x)return"ADCT"
var w=D.St(this.w,!1)
return w.length===0?"":w.toUpperCase()},
gaDt(){var w=B.W("^[0-9]+",!0,!1,!1,!1).bD(D.St(this.w,this.x))
w=w==null?null:w.b[0]
w=B.bg(w==null?"":w,null)
return w==null?0:w},
gau9(){var w=this.c.r
return w.length!==0?w:D.esE(this.f,this.w)},
A(d){var w,v=this,u=null,t=C.l.Z(v.e,15,20)
switch(v.d){case"Ideia":w=new D.aJm(v.c,t,C.b.u(v.f).toLowerCase()+"-art"+D.St(v.w,v.x),u)
break
case"Entenda":w=new D.aHv(v.c,t,v.r,v.gaGm(),v.gaH9(),v.gaDt(),v.gau9(),C.b.u(v.f).toLowerCase()+"-art"+D.St(v.w,v.x),u)
break
case"Exemplo":w=new D.aHH(v.c,t,v.r,v.gaGm(),v.gaH9(),v.gaDt(),v.gau9(),C.b.u(v.f).toLowerCase()+"-art"+D.St(v.w,v.x),u)
break
case"Pegadinhas":w=new D.aLR(v.c,t,u)
break
default:w=C.bg
break}return w}}
D.a3h.prototype={
A(d){var w=null,v=C.l.Z(this.e,15,20),u=this.c,t=x.p,s=B.a([B.d(u,w,w,w,w,w,A.e2d,w,w,w),C.L],t)
if(this.d)C.c.v(s,B.a([A.dJp,C.ag,B.d("Buscando o conte\xfado deste artigo.",w,w,w,w,w,B.ad(w,w,C.f,w,w,w,w,w,w,w,w,v,w,w,C.a9,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w)],t))
else s.push(B.d("Conte\xfado de estudo ainda n\xe3o cadastrado para este artigo. O texto completo est\xe1 na aba Artigo.",w,w,w,w,w,B.ad(w,w,C.f,w,w,w,w,w,w,w,w,v,w,w,C.a9,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w))
return B.w(s,C.n,new B.F("aviso-conteudo-estudo-"+u,x.O),C.d,C.e,0,C.i)}}
D.aJm.prototype={
A(d){var w,v,u,t,s,r,q,p=null,o=B.af(d,C.Z,x.w).w.a.a>=600,n=this.d,m=o?4:3,l=o?21:19,k=C.l.Z(n+m,18,l),j=C.l.Z(n,15,o?16:15.5)
n=B.a([C.o.j(0.24),E.kC],x.W)
m=B.p(22)
l=B.ab(C.o.j(0.42),1)
w=B.cW(0,B.LJ(90,p,new B.F("ideia-brilho-painel-"+this.e,x.O),!1),p)
v=o?A8.qu:A.Lr
u=o?42:38
t=o?42:38
s=C.o.j(0.18)
r=B.p(14)
q=x.p
u=B.K(B.a([B.q(p,B.al(C.kU,C.bU,p,p,p,o?23:21),C.h,p,p,new B.u(s,p,p,r,p,p,C.k),p,t,p,p,p,p,p,u),C.S,A.b4J],q),C.j,p,C.d,C.e,0,p,p)
t=o?16:14
s=this.c
t=B.a([u,new B.ac(p,t,p,p),F.jU(s.b,p,p,B.ad(p,p,C.f,p,p,p,p,p,p,p,p,k,p,p,C.a_,p,1.42,!0,p,p,p,p,p,p,p,p),p)],q)
u=s.c
if(u.length!==0)C.c.v(t,B.a([C.y,F.jU(u,p,p,B.ad(p,p,E.kI,p,p,p,p,p,p,p,p,j,p,p,C.a9,p,1.55,!0,p,p,p,p,p,p,p,p),p)],q))
return B.q(p,new B.aO(C.U,p,C.a1,C.r,B.a([w,new B.B(v,B.w(t,C.n,p,C.d,C.e,0,C.i),p)],q),p),C.V,p,p,new B.u(p,p,l,m,p,new B.b1(C.aX,C.ba,C.T,n,p,p),C.k),p,p,A.f0I,p,p,p,p,p)}}
D.aHv.prototype={
A(d){var w,v,u,t,s,r,q,p,o=this,n=null,m="tabela",l=o.c,k=l.gaOy().length!==0?l.gaOy():l.a,j=l.galx().length!==0&&l.galx()!==l.c?l.galx():"",i=k.length===0?o.f:k,h=l.d,g=B.a([new D.hj("Central",l.b,l.c,C.u,C.h2,D.zh(h.h(0,"destaques")),n,C.u)],x.U)
if(l.gaOx().length!==0)g.push(new D.hj("Contexto","Onde este artigo mora",l.gaOx(),C.u,C.b6,C.u,n,C.u))
if(D.zh(h.h(0,"passos")).length!==0)g.push(new D.hj("Passo a passo","A ordem de conferir o caso","Sem pular etapa, do fato ate a consequencia.",D.zh(h.h(0,"passos")),At.no,C.u,n,D.zh(h.h(0,"fluxo"))))
if(D.b4s(h.h(0,m))!=null)g.push(new D.hj("Tabela r\xe1pida",D.b4s(h.h(0,m)).a,"",C.u,C.a1i,C.u,D.b4s(h.h(0,m)),C.u))
for(w=l.gc3F(),v=w.length,u=0;u<w.length;w.length===v||(0,B.J)(w),++u){t=w[u]
s=t.a
r=J.R(s)
q=r.gae(s)?"":r.gP(s)
s=r.gD(s)<=1?C.u:r.fn(s,1)
g.push(new D.hj(t.c,q,t.b,s,n,C.u,n,C.u))}if(D.zh(h.h(0,"partes")).length!==0)g.push(new D.hj("Partes do artigo","Cada parte no seu papel","",D.zh(h.h(0,"partes")),C.hK,C.u,n,C.u))
if(l.gaTA().length!==0){h=B.a([],x.s)
for(l=l.gaTA(),w=l.length,u=0;u<l.length;l.length===w||(0,B.J)(l),++u){p=l[u]
v=p.b
s=p.a
h.push(v.length===0?s:v+": "+s)}g.push(new D.hj("Palavras do artigo","Sem juridiqu\xeas",y.j,h,Q.l0,C.u,n,C.u))}return D.MO(o.x,o.d,"Entenda",o.y,n,o.e,!0,o.w,g,j,n,o.f,o.r,i)}}
D.aHH.prototype={
A(d){var w,v,u,t,s,r=this,q=r.c,p=q.gaOu().length!==0?q.gaOu():"Exemplo do "+r.f,o=r.w,n=q.a
if(n.length===0)n=r.f
w=r.f
v=r.x
u=r.y
t=q.e
s=t.h(0,"texto")
return D.MO(v,r.d,"Exemplo",u,new D.Ng(o,p,v,w,u,null),r.e,!1,o,B.a([new D.hj("Cena",p,D.dXQ(B.n(s==null?"":s)),C.u,C.dv,D.zh(t.h(0,"destaques")),null,D.zh(t.h(0,"fluxo"))),new D.hj("Como o artigo decide",q.b,q.c,C.u,C.c7,C.u,D.b4s(t.h(0,"tabela")),C.u)],x.U),"",null,w,r.r,n)}}
D.aLR.prototype={
A(d){var w,v,u,t,s=null
if(this.c.f.length===0)return new D.a3h("Pegadinhas",!1,this.d,s)
w=B.a([C.o.j(0.24),E.kC],x.W)
v=B.p(22)
u=B.ab(C.o.j(0.42),1)
t=x.p
return B.w(B.a([B.q(s,B.w(B.a([B.K(B.a([B.q(s,A.boT,C.h,s,s,new B.u(C.o.j(0.18),s,s,B.p(14),s,s,C.k),s,42,s,s,s,s,s,42),C.S,A.b69],t),C.j,s,C.d,C.e,0,s,s),C.ag,A.egQ,C.N,A.ejI],t),C.n,s,C.d,C.e,0,C.i),C.h,s,s,new B.u(s,s,u,v,s,new B.b1(C.aX,C.ba,C.T,w,s,s),C.k),s,s,s,s,C.ea,s,s,s),C.L,B.dO(new D.clI(this))],t),C.aC,A.f5P,C.d,C.e,0,C.i)}}
D.Ng.prototype={
gP8(){var w=this.r
return w==null?"cp-art"+this.c:w},
gaGl(){var w=this.f
return w==null?"artigo "+this.c:w},
A(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.e
if(k==null)k=D.ewC(m.c)
w=m.gaGl()
v=m.d
u=m.gP8()
t=x.O
s=B.p(24)
r=B.ab(C.bU.j(0.48),1.2)
q=B.a([new B.bx(0,C.at,C.B.j(0.34),C.fQ,26),new B.bx(0,C.at,C.o.j(0.13),C.ho,30)],x.V)
p=m.gP8()
o=B.p(17)
n=x.p
return B.bB(l,l,l,B.q(l,B.q(l,B.w(B.a([B.dO(new D.bfN(m,k)),new D.pP(B.q(l,B.K(B.a([B.q(C.x,A.bnc,C.h,l,l,new B.u(C.o.j(0.16),l,l,B.p(12),l,l,C.k),l,38,l,l,l,l,l,38),C.S,B.Z(B.w(B.a([B.d(v,l,l,l,l,l,A.dQb,l,l,l),C.cd,A.eir],n),C.n,l,C.d,C.e,0,C.i),1)],n),C.n,l,C.d,C.e,0,l,l),C.h,l,l,A.aHO,l,l,l,l,A.b2q,l,l,l),1,l)],n),C.aC,l,C.d,C.e,0,C.i),C.V,l,l,new B.u(C.R,l,l,o,l,l,C.k),l,l,new B.F("moldura-cena-exemplo-"+p,t),l,l,l,l,l),C.h,l,l,new B.u(C.w,l,r,s,q,l,C.k),l,l,new B.F("exemplo-imagem-"+u,t),l,C.dG,l,l,l),!1,l,l,l,!1,l,!1,l,l,l,l,l,l,l,!0,l,l,l,"Imagem do exemplo pr\xe1tico do "+w+": "+v,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,C.aa,l)}}
D.hj.prototype={}
D.bFE.prototype={}
D.acG.prototype={
A(d){if(B.af(d,C.aV,x.w).w.ax)return B.oO(this.c,C.r,null)
return B.oO(B.n3(new D.bPp(),this.c,C.aN,BI.iJ,null,new B.b2(1.14,1,x.t),x.i),C.r,null)}}
D.atT.prototype={
goS(){var w=this.ay
return w==null?"cp-art"+this.c:w},
gau6(){var w=this.as
return w==null?"Art. "+this.c+"\xba":w},
gau8(){var w=this.ax
return w==null?D.esF(this.c):w},
gvc(){var w=B.aa(this.d.toLowerCase(),"\xe7","c")
w=B.aa(w,"\xe3","a")
return B.aa(w," ","-")},
gbLE(){var w=this.r
return w.length+C.c.cq(w,0,new D.bbu())},
A(d){return B.dO(new D.bbv(this))},
bG2(){var w=this,v=null,u=new D.bbs(),t=w.goS(),s=w.gvc(),r=B.p(999),q=B.ab(C.c4.j(0.45),1)
return new B.c_(C.ac,v,v,B.dF(C.ac,B.q(v,B.K(B.a([u.$2(C.hK,"Mapa"),C.S,u.$2(C.h2,""+w.r.length+" ramos"),C.S,u.$2(Bo.ya,""+w.gbLE()+" elementos")],x.p),C.j,v,C.d,C.J,0,v,v),C.h,v,v,new B.u(S.or,v,q,r,v,v,C.k),v,v,new B.F("resumo-folha-"+t+"-"+s,x.O),v,Bi.oA,v,v,v),C.h,C.b4),v)},
bE5(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.r[d],h=k.goS(),g=k.gvc(),f=B.p(8)
f=B.q(j,B.d(i.a,j,j,j,j,j,A.dTq,j,j,j),C.h,j,j,new B.u(C.q0,j,j,f,j,j,C.k),j,j,j,j,Br.ud,j,j,j)
w=i.f
v=x.p
w=B.a([B.K(B.a([new B.bQ(1,C.am,f,j),C.ai,new B.B(Bs.kN,B.al(w==null?H.aa2[C.m.a2(d,6)]:w,C.c4,j,j,j,22),j)],v),C.n,j,C.d,C.e,0,j,j)],v)
f=i.b
u=f.length
if(u!==0){t=k.w
C.c.v(w,B.a([Bf.fB,B.d(f,j,j,j,j,j,B.ad(j,j,C.c4,j,j,j,j,j,j,j,j,u>42?C.l.Z(t,14,17)+2:C.l.Z(t,14,17)+4,j,j,C.a_,j,1.12,!0,j,j,j,j,j,j,j,j),j,j,j)],v))}f=i.c
if(f.length!==0)C.c.v(w,B.a([C.al,F.jU(f,j,j,B.ad(j,j,C.a7,j,j,j,j,j,j,j,j,C.l.Z(k.w,14,17),j,j,C.a9,j,1.45,!0,j,j,j,j,j,j,j,j),j)],v))
f=i.r
if(f.length!==0)w.push(k.bob(f))
f=i.d
if(J.ct(f))w.push(C.N)
for(u=f.length,t=k.w,s=x.k,r=0;r<f.length;f.length===u||(0,B.J)(f),++r){q=f[r]
p=C.b.cD(q,":")
if(p>2&&p<=42){o=C.b.Y(q,0,p)
n=C.l.Z(t,14,17)
m=C.b.u(C.b.aK(q,p+1))
l=C.l.Z(t,14,17)
o=B.a([new B.bl(o+": ",j,j,C.a6,j,j,j,j,j,j,new B.o(!0,C.c4,j,j,j,j,n-1,C.a_,j,j,j,j,1.45,j,j,j,j,j,j,j,j,j,j,j,j,j)),new B.bl(m,j,j,C.a6,j,j,j,j,j,j,new B.o(!0,C.a7,j,j,j,j,l-1,C.a9,j,j,j,j,1.45,j,j,j,j,j,j,j,j,j,j,j,j,j))],s)
o=B.eK(new B.bl(j,o,j,C.a6,j,j,j,j,j,j,j),j,j,j,j,j)}else{o=C.l.Z(t,14,17)
o=F.jU(q,j,j,new B.o(!0,C.a7,j,j,j,j,o-1,C.a9,j,j,j,j,1.45,j,j,j,j,j,j,j,j,j,j,j,j,j),j)}w.push(new B.B(Bl.L1,new B.aV(C.G,C.d,C.e,C.n,j,C.i,j,0,B.a([A.daT,C.Q,new B.aN(1,C.P,o,j)],v),j),j))}f=i.x
if(f.length!==0)w.push(k.bmn(f))
f=i.w
if(f!=null)w.push(k.ba1(f))
return B.w(w,C.n,new B.F("ramo-folha-"+h+"-"+g+"-"+(d+1),x.O),C.d,C.e,0,C.i)},
bob(d){var w,v,u,t,s,r,q=null,p=this.goS(),o=this.gvc(),n=B.a([],x.p)
for(w=d.length,v=this.w,u=0;u<d.length;d.length===w||(0,B.J)(d),++u){t=d[u]
s=new B.ao(6,6)
r=C.l.Z(v,14,17)
n.push(B.q(q,B.d(t,q,q,q,q,q,new B.o(!0,C.q0,q,q,q,q,r-2,C.a_,q,q,q,q,1.3,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q),C.h,q,q,new B.u(H.jg,q,q,new B.az(s,s,s,s),q,q,C.k),q,q,q,q,A.LF,q,q,q))}return new B.B(AE.ua,B.cs(C.aA,n,C.aM,new B.F("grifos-folha-"+p+"-"+o,x.O),7,7),q)},
bmn(d){var w,v,u,t,s,r,q,p,o=null,n=this.goS(),m=this.gvc(),l=x.p,k=B.a([],l)
for(w=this.w,v=0;v<d.length;v=s){u=new B.ao(12,12)
t=new B.ar(C.c4.j(0.5),1,C.A,-1)
s=v+1
r=B.q(C.x,B.d(""+s,o,o,o,o,o,A.RY,o,o,o),C.h,o,o,H.tq,o,22,o,o,o,o,o,22)
q=d[v]
p=C.l.Z(w,14,17)
u=B.a([B.q(o,new B.aV(C.G,C.d,C.e,C.n,o,C.i,o,0,B.a([r,Y.j8,new B.aN(1,C.P,B.d(q,o,o,o,o,o,new B.o(!0,C.a7,o,o,o,o,p-1,C.a9,o,o,o,o,1.4,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o),o)],l),o),C.h,o,o,new B.u(S.or,o,new B.bi(t,t,t,t),new B.az(u,u,u,u),o,o,C.k),o,o,o,o,BY.Cq,o,o,o)],l)
if(v<d.length-1)u.push(A.dbR)
C.c.v(k,u)}return new B.B(Az.xR,B.w(k,C.aC,new B.F("fluxo-folha-"+n+"-"+m,x.O),C.d,C.e,0,C.i),o)},
ba1(d){var w,v,u,t,s,r,q=this,p=null,o=new D.bbt(q),n=q.goS(),m=q.gvc(),l=B.d(d.a,p,p,p,p,p,B.ad(p,p,C.c4,p,p,p,p,p,p,p,p,C.l.Z(q.w,14,17),p,p,C.a_,p,1.3,!0,p,p,p,p,p,p,p,p),p,p,p),k=B.p(12),j=Bj.bFF(C.c4.j(0.45)),i=x.p,h=B.a([],i)
for(w=d.b,v=w.length,u=0;u<w.length;w.length===v||(0,B.J)(w),++u)h.push(o.$2$cabecalho(w[u],!0))
h=B.a([new A7.jW(A.aHZ,h)],x.aY)
for(w=d.c,v=w.length,u=0;u<w.length;w.length===v||(0,B.J)(w),++u){t=w[u]
s=B.a([],i)
for(r=J.aj(t);r.q();)s.push(o.$1(r.gC(r)))
h.push(new A7.jW(A.aIh,s))}return new B.B(Az.xR,B.w(B.a([l,C.N,B.cF(k,A7.Yc(j,h,p,Ar.y1,Ar.ash),C.V,p)],i),C.aC,new B.F("tabela-folha-"+n+"-"+m,x.O),C.d,C.e,0,C.i),p)}}
D.aHA.prototype={
aH(d,e){var w,v,u
$.aG()
w=B.b0()
w.r=C.c4.gB(0)
w.c=2
w.d=C.bN
for(v=e.b,u=0;u<v;){d.bI(new B.v(1,u),new B.v(1,C.m.Z(u+5,0,v)),w)
u+=10}},
cT(d){return!1}}
D.aPU.prototype={
aH(d,e){var w,v,u
$.aG()
w=B.b0()
w.r=C.c4.gB(0)
w.c=2
w.d=C.bN
v=e.b
u=v/2
d.bI(new B.v(0,u),new B.v(4,u),w)
d.bI(new B.v(7,u),new B.v(11,u),w)
d.bI(new B.v(11,u),new B.v(15,1),w)
d.bI(new B.v(11,u),new B.v(15,v-1),w)},
cT(d){return!1}}
D.Eu.prototype={
N(){return"TipoGrifoPronto."+this.b}}
D.av2.prototype={
N(){return"ImportanciaGrifoPronto."+this.b}}
D.b9.prototype={}
D.GJ.prototype={}
D.avb.prototype={
A(d){var w,v,u,t,s,r,q=null,p=this.c,o=p?C.bo:C.f,n=B.af(d,C.aV,x.w).w.ax,m=p?"Grifo pronto ativado. Toque para desativar.":"Ativar grifo pronto deste artigo",l=p?C.bo.j(0.16):C.xo,k=B.p(999),j=B.p(999),i=B.p(999),h=B.ab(p?C.bo.j(0.75):C.f.j(0.12),1),g=p?A.a0x:C.oJ
g=B.al(g,o.j(p?1:0.72),q,q,q,17)
w=B.d("Grifo pronto",q,1,C.v,q,q,B.ad(q,q,o.j(p?1:0.82),q,q,q,q,q,q,q,q,13,q,q,C.a_,q,1.1,!0,q,q,q,q,q,q,q,q),q,q,q)
v=n?C.a5:X.e8
u=p?C.bo:C.f.j(0.18)
t=B.p(999)
s=n?C.a5:X.e8
r=p?C.aP:C.ac
return B.bB(q,!0,q,B.aR(!1,C.D,!0,k,B.au(!1,j,!0,B.q(q,B.K(B.a([g,C.j7,new B.bQ(1,C.am,w,q),Y.j8,B.j_(q,AX.dzC(r,B.q(q,q,C.h,q,q,new B.u(p?A.Xq:C.f,q,q,q,q,q,C.ad),q,18,q,q,q,q,q,18),C.aN,s),q,C.aN,new B.u(u,q,q,t,q,q,C.k),v,q,24,A.f2N,q,Be.Ly,q,42)],x.p),C.j,q,C.d,C.J,0,q,q),C.h,q,Bp.AT,new B.u(q,q,h,i,q,q,C.k),q,q,q,q,A.b1e,q,q,q),q,!0,q,q,q,q,A.f2V,q,q,q,q,q,q,this.d,q,q,q,q,q,q,q),C.h,l,0,q,q,q,q,q,C.O),!1,q,q,q,!1,q,!1,q,q,q,q,q,q,q,q,q,q,q,m,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,p,q,q,C.aa,q)}}
D.avJ.prototype={
A(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=this.c
if(i.length===0)return C.bg
w=B.a([],x.h)
for(v=i.length,u=0;t=i.length,u<t;i.length===v||(0,B.J)(i),++u){t=i[u].a.b
if(!C.c.k(w,t))w.push(t)}v=x.p
t=B.K(B.a([A.brz,Y.j8,B.Z(B.d("Grifo pronto ("+t+")",j,j,j,j,j,B4.jJ,j,j,j),1)],v),C.j,j,C.d,C.e,0,j,j)
s=B.d("Cada cor diz o papel do trecho na regra. Toque num termo grifado ou numa anota\xe7\xe3o para abrir o detalhe.",j,j,j,j,j,B.ad(j,j,C.f.j(0.68),j,j,j,j,j,j,j,j,13,j,j,j,j,1.45,!0,j,j,j,j,j,j,j,j),j,j,j)
r=B.a([],v)
for(q=w.length,u=0;u<w.length;w.length===q||(0,B.J)(w),++u){p=w[u]
r.push(D.aVR(D.bNn(p),D.abQ(p)))}t=B.a([t,C.dW,s,C.y,B.cs(C.aA,r,C.aM,j,7,7),C.N],v)
for(s=x.O,o=0;o<i.length;++o){r=new B.ao(16,16)
q=i[o].a.b
n=new B.ao(999,999)
n=B.q(j,j,C.h,j,j,new B.u(D.abQ(q),j,j,new B.az(n,n,n,n),j,j,C.k),j,48,j,j,j,j,j,5)
q=B.a([D.aVR(D.bNn(q),D.abQ(q)),D.aVR(D.dBu(i[o].a.c),C.f)],v)
m=i[o].a
l=B.d(m.a,j,j,j,j,j,A.e1n,j,j,j)
k=C.f.j(0.74)
t.push(B.au(!1,new B.az(r,r,r,r),!0,new B.B(C.kM,new B.aV(C.G,C.d,C.e,C.n,j,C.i,j,0,B.a([n,C.S,new B.aN(1,C.P,B.w(B.a([new B.pn(C.aA,6,6,C.aM,q,j),C.dW,l,C.af,B.d(m.d,j,j,j,j,j,new B.o(!0,k,j,j,j,j,13.5,j,j,j,j,j,1.5,j,j,j,j,j,j,j,j,j,j,j,j,j),j,j,j)],v),C.n,j,C.d,C.e,0,C.i),j)],v),j),j),j,!0,j,j,j,j,new B.F("grifo-pronto-item-"+o,s),j,j,j,j,j,j,new D.bhg(this,o),j,j,j,j,j,j,j))}return B.w(t,C.n,A.f6N,C.d,C.e,0,C.i)}}
D.pP.prototype={
A(d){var w,v
if(B.af(d,C.aV,x.w).w.ax)return this.c
w=Math.min(this.d,8)*70
v=520+w
return B.n3(new D.b91(),this.c,new B.fm(w/v,1,C.aN),B.cJ(0,0,v,0,0),null,new B.b2(0,1,x.t),x.i)}}
D.WW.prototype={
M(){return new D.aMY(null,null)}}
D.aMY.prototype={
gqa(){var w,v=this,u=v.d
if(u===$){w=B.cp(null,A.b_F,null,1,null,v)
v.d!==$&&B.ba()
v.d=w
u=w}return u},
b7(){var w,v,u=this
u.bK()
w=u.c
w.toString
if(B.af(w,C.aV,x.w).w.ax){w=u.gqa()
w.b0(0)
w.sB(0,0)}else{w=u.gqa()
v=w.r
if(!(v!=null&&v.a!=null))w.wu(0,!0)}},
p(){this.gqa().p()
this.b3y()},
A(d){return B.dq(this.gqa(),new D.coo(this),this.a.c,null)}}
D.ang.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.V(0,w.gcV())
w.au$=null
w.a7()},
bf(){this.bV()
this.bS()
this.cW()}}
D.arN.prototype={
A(d){var w,v,u,t,s=this,r=null,q=L.aX0(s.c),p=C.l.Z(s.e,15,20)
if(q===1)return new D.arL(s.d,p,r)
if(q===7)return new D.arM(s.d,p,r)
w=M.ajB.h(0,q)
if(w==null)return C.bg
v=""+q
u=s.d
switch(u){case"Ideia":t=new D.aJl(w,p,r)
break
case"Entenda":t=new D.aeS(w,p,r)
break
case"Explica\xe7\xe3o":t=new D.aeS(w,p,r)
break
case"Exemplo":t=new D.aHG(w,p,r)
break
case"Termos":t=D.dRY("termos-piloto-cp-art"+v,w,p,Q.l0,w.at,"Cada termo aparece no artigo ou \xe9 necess\xe1rio para entender a frase dele sem trocar o sentido.","TERMOS DO ARTIGO","As palavras, sem juridiqu\xeas")
break
case"Diferen\xe7as":t=new D.aGP(w,p,r)
break
case"Pegadinhas":t=D.dRY("pegadinhas-piloto-cp-art"+v,w,p,A.Do,w.ay,"As trocas mais comuns em prova, guardadas s\xf3 nesta aba, sem repetir a Explica\xe7\xe3o.","PEGADINHAS DO ARTIGO","Onde a banca tenta confundir")
break
default:t=C.bg
break}return new D.aHw(t,new B.F("piloto-cp-"+v+"-"+u,x.O))}}
D.aJl.prototype={
A(d){var w=this.c
return new D.aEX(this.d,w.a,"IDEIA CENTRAL",w.c,w.d,null)}}
D.aEX.prototype={
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=B.af(d,C.Z,x.w).w.a.a>=600,k=n.c,j=l?4:3,i=l?21:19,h=C.l.Z(k+j,18,i),g=C.l.Z(k,15,l?16:15.5)
k=""+n.d
j=x.O
i=B.a([C.o.j(0.24),E.kC],x.W)
w=B.p(22)
v=B.ab(C.o.j(0.42),1)
u=B.cW(0,B.LJ(90,m,new B.F("ideia-brilho-painel-inicio-art"+k,j),!1),m)
t=l?A8.qu:A.Lr
s=l?42:38
r=l?42:38
q=C.o.j(0.18)
p=B.p(14)
o=x.p
s=B.K(B.a([B.q(m,B.al(C.kU,C.bU,m,m,m,l?23:21),C.h,m,m,new B.u(q,m,m,p,m,m,C.k),m,r,m,m,m,m,m,s),C.S,B.Z(B.d(n.f,m,m,m,m,m,A.wf,m,m,m),1)],o),C.j,m,C.d,C.e,0,m,m)
r=l?16:14
return B.q(m,new B.aO(C.U,m,C.a1,C.r,B.a([u,new B.B(t,B.w(B.a([s,new B.ac(m,r,m,m),F.jU(n.r,m,m,B.ad(m,m,C.f,m,m,m,m,m,m,m,m,h,m,m,C.a_,m,1.42,!0,m,m,m,m,m,m,m,m),m),C.y,F.jU(n.w,m,m,B.ad(m,m,E.kI,m,m,m,m,m,m,m,m,g,m,m,C.a9,m,1.55,!0,m,m,m,m,m,m,m,m),m)],o),C.n,m,C.d,C.e,0,C.i),m)],o),m),C.V,m,m,new B.u(m,m,v,w,m,new B.b1(C.aX,C.ba,C.T,i,m,m),C.k),m,m,new B.F("ideia-card-unico-vermelho-art"+k,j),m,m,m,m,m)}}
D.aeS.prototype={
A(d){var w,v,u,t,s,r,q,p=null,o=this.c,n=x.s,m=B.a([],n)
for(w=o.w,v=w.length,u=0;u<v;++u){t=w[u]
m.push(t.a+": "+t.b)}w=B.a([],n)
for(v=o.z,u=0;u<4;++u){s=v[u]
w.push(s.a+": "+s.b)}m=B.a([new D.hj("Central",o.c,o.d,C.u,C.h2,C.u,p,C.u),new D.hj("Passo a passo",o.f,"A ordem de conferir o caso, sem pular etapa.",m,At.no,C.u,p,C.u),new D.hj("Desmontando o artigo",o.x,o.y,w,C.m6,C.u,p,C.u)],x.U)
for(w=o.e,v=w.length,u=0;u<v;++u){r=w[u]
m.push(new D.hj(r.a,r.b,r.c,C.u,p,C.u,p,C.u))}n=B.a([],n)
for(w=o.at,u=0;u<4;++u){q=w[u]
n.push(q.a+": "+q.b)}m.push(new D.hj("Palavras do artigo","Sem juridiqu\xeas",y.j,n,Q.l0,C.u,p,C.u))
return D.MO(p,this.d,"Entenda",p,p,"C\xf3digo Penal",!0,o.a,m,o.r,p,p,p,o.b)}}
D.aHG.prototype={
A(d){var w,v,u,t,s=null,r=this.c,q=r.a,p=r.Q,o=B.a([],x.s)
for(w=r.e,v=w.length,u=0;u<v;++u){t=w[u]
o.push(t.a+": "+t.b+" "+t.c)}return D.MO(s,this.d,"Exemplo",s,new D.Ng(q,p,s,s,s,s),"C\xf3digo Penal",!1,q,B.a([new D.hj("Cena",p,r.as,C.u,C.dv,C.u,s,C.u),new D.hj("Como o artigo decide",r.c,r.d,C.u,C.c7,C.u,s,C.u),new D.hj("Aplica\xe7\xe3o parte por parte","Onde a cena encosta no artigo","Cada parte abaixo mostra o papel dela quando a cena acontece.",o,C.hK,C.u,s,C.u)],x.U),"",s,s,s,r.b)}}
D.aKg.prototype={
A(d){var w,v,u,t,s,r=this,q=x.p,p=B.a([],q)
for(w=r.x,v=w.length,u=r.d,t=0;t<v;++t){s=w[t]
p.push(new D.adt(u,s.a,s.b,null))}return B.w(B.a([new D.ado(r.w,r.e,r.f,r.r,null),C.L,new D.afH(p,null)],q),C.aC,new B.F(r.y,x.O),C.d,C.e,0,C.i)}}
D.aGP.prototype={
A(d){var w,v,u,t=this.c,s=x.p,r=B.a([A.f9K,C.L],s)
for(w=t.ax,v=this.d,u=0;u<2;++u)C.c.v(r,B.a([new D.aFv(w[u],v,null),C.ag],s))
return B.w(r,C.aC,new B.F("diferencas-piloto-cp-art"+t.a,x.O),C.d,C.e,0,C.i)}}
D.aFv.prototype={
A(d){var w=null,v=B.p(22),u=B.ab(C.f.j(0.1),1),t=this.c,s=this.d,r=t.b,q=t.c,p=x.p
return B.q(w,B.w(B.a([B.d(t.a,w,w,w,w,w,A.auM,w,w,w),C.ag,new D.afH(B.a([D.dRs(s,r.b,r.a),D.dRs(s,q.b,q.a)],p),w),C.y,B.d(t.d,w,w,w,w,w,B.ad(w,w,E.kI,w,w,w,w,w,w,w,w,s,w,w,C.a9,w,1.45,!0,w,w,w,w,w,w,w,w),w,w,w)],p),C.aC,w,C.d,C.e,0,C.i),C.h,w,w,new B.u(C.w,w,u,v,w,w,C.k),w,w,w,w,C.ea,w,w,w)}}
D.ado.prototype={
A(d){var w=this,v=null,u=B.a([C.o.j(0.24),E.kC],x.W),t=B.p(22),s=B.ab(C.o.j(0.42),1),r=C.o.j(0.18),q=B.p(14),p=x.p
return B.q(v,B.w(B.a([B.K(B.a([B.q(v,B.al(w.c,C.bU,v,v,v,23),C.h,v,v,new B.u(r,v,v,q,v,v,C.k),v,42,v,v,v,v,v,42),C.S,B.Z(B.d(w.d,v,v,v,v,v,A.wf,v,v,v),1)],p),C.j,v,C.d,C.e,0,v,v),C.ag,B.d(w.e,v,v,v,v,v,A.SK,v,v,v),C.N,B.d(w.f,v,v,v,v,v,A.att,v,v,v)],p),C.n,v,C.d,C.e,0,C.i),C.h,v,v,new B.u(v,v,s,t,v,new B.b1(C.aX,C.ba,C.T,u,v,v),C.k),v,v,v,v,C.ea,v,v,v)}}
D.afH.prototype={
A(d){return B.dO(new D.c9o(this))}}
D.adt.prototype={
A(d){var w=null,v=B.p(20),u=C.f.j(0.09)
u=B.ab(u,1)
return B.q(w,B.w(B.a([B.d(this.d,w,w,w,w,w,A.auF,w,w,w),C.N,F.jU(this.e,w,w,B.ad(w,w,E.kI,w,w,w,w,w,w,w,w,this.c,w,w,C.a9,w,1.5,!0,w,w,w,w,w,w,w,w),w)],x.p),C.n,w,C.d,C.e,0,C.i),C.h,w,w,new B.u(E.kC,w,u,v,w,w,C.k),w,w,w,w,C.ea,w,w,w)}}
D.aHw.prototype={
A(d){if(B.af(d,C.aV,x.w).w.ax)return this.c
return B.n3(new D.bZ5(),this.c,C.aN,C.hE,null,new B.b2(0,1,x.t),x.i)}}
D.arL.prototype={
A(d){var w,v=null,u=C.l.Z(this.d,15,20),t=this.c
switch(t){case"Ideia":w=new D.aJn(u,v)
break
case"Entenda":w=new D.aeT(u,v)
break
case"Explica\xe7\xe3o":w=new D.aeT(u,v)
break
case"Exemplo":w=new D.aHI(u,v)
break
case"Termos":w=new D.al8(u,v)
break
case"Diferen\xe7as":w=new D.aGQ(u,v)
break
case"Pegadinhas":w=new D.aLS(u,v)
break
default:w=C.bg
break}return new D.aeK(w,new B.F("piloto-cp-art1-"+t,x.O))}}
D.arM.prototype={
A(d){var w,v=null,u=C.l.Z(this.d,15,20),t=this.c
switch(t){case"Ideia":w=new D.aJo(u,v)
break
case"Entenda":w=new D.aeU(u,v)
break
case"Explica\xe7\xe3o":w=new D.aeU(u,v)
break
case"Exemplo":w=new D.aHJ(u,v)
break
case"Termos":w=new D.al9(u,v)
break
case"Diferen\xe7as":w=new D.aGR(u,v)
break
case"Pegadinhas":w=new D.aLT(u,v)
break
default:w=C.bg
break}return new D.aeK(w,new B.F("piloto-cp-art7-"+t,x.O))}}
D.l1.prototype={}
D.aJo.prototype={
A(d){var w=C.c.gP(A.a49)
return new D.adu(this.c,A.f5o,A.f1l,w.c,w.d,"IDEIA CENTRAL",null)}}
D.aeU.prototype={
A(d){var w,v,u,t=null,s=this.c,r=B.a([],x.U)
for(w=x.s,v=0;v<20;++v){u=A.a49[v]
r.push(new D.hj(u.a,u.f,u.e,B.a(["Trecho: "+u.b,u.r],w),t,C.u,t,C.u))}r.push(A.dp5)
return D.MO(t,s,"Entenda",t,t,"C\xf3digo Penal",!0,7,r,"Parte por parte, na ordem do artigo, com o trecho original e a fun\xe7\xe3o de cada Inciso, Al\xednea e Par\xe1grafo. Comece pela central, o Caput, e des\xe7a.",new D.al9(s,t),t,t,"Extraterritorialidade")}}
D.aHJ.prototype={
A(d){var w=null
return D.MO(w,this.c,"Exemplo",w,A.bvH,"C\xf3digo Penal",!1,7,A.cgb,"Tr\xeas cenas, tr\xeas respostas. Mesmo cen\xe1rio, crime fora do Brasil. O que muda a resposta \xe9 em qual inciso a cena cai e se as condi\xe7\xf5es se juntam.",w,w,w,"Extraterritorialidade")}}
D.al9.prototype={
A(d){var w=this.c,v=x.p
return B.w(B.a([A.f9Q,C.L,new D.Rh(B.a([D.kZ(C.bU,w,C.qN,"Aplica\xe7\xe3o da lei brasileira a crime cometido fora do territ\xf3rio nacional, nas hip\xf3teses que o artigo lista.","Extraterritorialidade"),D.kZ(C.br,w,C.iP,"A pessoa que praticou o crime. \xc9 dela que o artigo fala ao exigir entrada no Brasil ou ao tratar de absolvi\xe7\xe3o l\xe1 fora.","Agente"),D.kZ(I.ds,w,AA.a1j,"A confian\xe7a que a sociedade deposita em documentos, moedas, selos e atos oficiais. Crime contra ela atinge essa confian\xe7a.","F\xe9 p\xfablica"),D.kZ(P.i8,w,C.yf,"Crime de destruir, no todo ou em parte, grupo nacional, \xe9tnico, racial ou religioso. No inciso I, s\xf3 entra quando o agente \xe9 brasileiro ou domiciliado no Brasil.","Genoc\xeddio"),D.kZ(O.bE,w,BP.qS,"Acordo internacional pelo qual o Brasil se obrigou a reprimir determinado crime, como prev\xea o inciso II, al\xednea a.","Tratado ou conven\xe7\xe3o"),D.kZ(V.i7,w,A.a1h,"Entrega de uma pessoa por um pa\xeds a outro para responder a processo ou cumprir pena. O artigo usa a ideia duas vezes: crime extradit\xe1vel em tese e extradi\xe7\xe3o n\xe3o pedida ou negada.","Extradi\xe7\xe3o"),D.kZ(C.bU,w,A.blF,"A possibilidade jur\xeddica de punir. Se ela j\xe1 se extinguiu, por perd\xe3o l\xe1 fora ou outro motivo, a condi\xe7\xe3o do par\xe1grafo 2\xba falha.","Punibilidade"),D.kZ(C.br,w,A.blQ,"Pedido formal do Ministro da Justi\xe7a exigido no par\xe1grafo 3\xba para a lei brasileira alcan\xe7ar o estrangeiro que atingiu brasileiro l\xe1 fora.","Requisi\xe7\xe3o do Ministro da Justi\xe7a")],v),null)],v),C.aC,A.f6d,C.d,C.e,0,C.i)}}
D.aGR.prototype={
A(d){var w=this.c
return B.w(B.a([A.axn,C.L,D.QC("Inciso I \xe9 extraterritorialidade incondicionada. Inciso II \xe9 condicionada.",C.br,C.bU,w,"Qual \xe9 a for\xe7a de cada grupo?","S\xf3 alcan\xe7a com as cinco condi\xe7\xf5es do par\xe1grafo 2\xba reunidas ao mesmo tempo.","Alcan\xe7a direto. Pelo par\xe1grafo 1\xba, mesmo com absolvi\xe7\xe3o ou condena\xe7\xe3o no estrangeiro.","Inciso II","Inciso I"),C.y,D.QC("Dentro do Brasil, a regra \xe9 a lei brasileira. Fora, ela \xe9 exce\xe7\xe3o listada.",O.bE,I.ds,w,"Onde o crime foi cometido?","Crime praticado no estrangeiro s\xf3 fica sob a lei brasileira nas hip\xf3teses listadas.","Crime praticado no territ\xf3rio nacional fica sob a lei brasileira, como regra geral.","Extraterritorialidade, art. 7\xba","Territorialidade, art. 5\xba"),C.y,D.QC("A mesma absolvi\xe7\xe3o tem efeito oposto conforme o inciso da cena.",P.i8,C.bU,w,"A pessoa j\xe1 foi absolvida l\xe1 fora. E agora?","A absolvi\xe7\xe3o l\xe1 fora quebra uma condi\xe7\xe3o do par\xe1grafo 2\xba e impede a aplica\xe7\xe3o.","A absolvi\xe7\xe3o no estrangeiro n\xe3o impede a puni\xe7\xe3o pela lei brasileira, par\xe1grafo 1\xba.","Caso do inciso II","Caso do inciso I"),C.y,D.QC("Num, o brasileiro \xe9 o agente. No outro, o brasileiro \xe9 a v\xedtima.",I.ds,V.i7,w,"Quem \xe9 a v\xedtima e quem praticou?","Crime de estrangeiro contra brasileiro fora do Brasil, com condi\xe7\xf5es, extradi\xe7\xe3o n\xe3o pedida ou negada e requisi\xe7\xe3o do Ministro da Justi\xe7a.","Crime praticado por brasileiro no estrangeiro, com as condi\xe7\xf5es do par\xe1grafo 2\xba.","Par\xe1grafo 3\xba","Inciso II, al\xednea b")],x.p),C.aC,A.f7g,C.d,C.e,0,C.i)}}
D.aLT.prototype={
A(d){var w=this.c,v=x.p
return B.w(B.a([A.f9S,C.L,new D.Rh(B.a([D.kZ(P.i8,w,A.bm6,"A lei brasileira n\xe3o alcan\xe7a qualquer crime no estrangeiro. S\xf3 as hip\xf3teses dos incisos I e II e o caso do par\xe1grafo 3\xba.","Nem todo crime l\xe1 fora entra"),D.kZ(C.bU,w,A.bly,"Crime praticado por brasileiro \xe9 inciso II, al\xednea b. Sem as cinco condi\xe7\xf5es do par\xe1grafo 2\xba, a lei brasileira n\xe3o se aplica.","Brasileiro l\xe1 fora n\xe3o \xe9 autom\xe1tico"),D.kZ(I.ds,w,C.ct,"No inciso I, a absolvi\xe7\xe3o estrangeira n\xe3o impede. No inciso II, impede. Trocar os dois \xe9 a pegadinha cl\xe1ssica.","Absolvido l\xe1 fora: depende do inciso"),D.kZ(O.bE,w,A.a0Z,"O inciso II, al\xednea c, fala de aeronaves e embarca\xe7\xf5es brasileiras mercantes ou privadas, em territ\xf3rio estrangeiro e sem julgamento l\xe1. N\xe3o \xe9 qualquer aeronave em qualquer lugar.","Navio e avi\xe3o t\xeam recorte"),D.kZ(V.i7,w,A.a1a,"No par\xe1grafo 3\xba, al\xe9m da v\xedtima brasileira, precisa das condi\xe7\xf5es do par\xe1grafo 2\xba, da extradi\xe7\xe3o n\xe3o pedida ou negada e da requisi\xe7\xe3o do Ministro da Justi\xe7a.","V\xedtima brasileira n\xe3o basta"),D.kZ(C.br,w,C.yf,"No inciso I, al\xednea d, genoc\xeddio s\xf3 entra quando o agente for brasileiro ou domiciliado no Brasil.","Genoc\xeddio tem agente certo")],v),null)],v),C.aC,A.f3m,C.d,C.e,0,C.i)}}
D.aJn.prototype={
A(d){return new D.adu(this.c,A.f1f,A.f14,"Ningu\xe9m pode ser punido por um crime que ainda n\xe3o existia.","E nenhuma pena vale se ela n\xe3o estava prevista antes.","IDEIA CENTRAL",null)}}
D.adu.prototype={
A(d){var w,v,u,t,s,r,q,p=this,o=null,n=B.af(d,C.Z,x.w).w.a.a>=600,m=p.c,l=n?4:3,k=n?21:19,j=C.l.Z(m+l,18,k),i=C.l.Z(m,15,n?16:15.5)
m=B.a([C.o.j(0.24),E.kC],x.W)
l=B.p(22)
k=B.ab(C.o.j(0.42),1)
w=B.cW(0,B.LJ(90,o,p.e,!1),o)
v=n?A8.qu:A.Lr
u=n?42:38
t=n?42:38
s=C.o.j(0.18)
r=B.p(14)
q=x.p
u=B.K(B.a([B.q(o,B.al(C.kU,C.bU,o,o,o,n?23:21),C.h,o,o,new B.u(s,o,o,r,o,o,C.k),o,t,o,o,o,o,o,u),C.S,B.Z(B.d(p.w,o,o,o,o,o,A.wf,o,o,o),1)],q),C.j,o,C.d,C.e,0,o,o)
t=n?16:14
return B.q(o,new B.aO(C.U,o,C.a1,C.r,B.a([w,new B.B(v,B.w(B.a([u,new B.ac(o,t,o,o),F.jU(p.f,o,o,B.ad(o,o,C.f,o,o,o,o,o,o,o,o,j,o,o,C.a_,o,1.42,!0,o,o,o,o,o,o,o,o),o),C.y,F.jU(p.r,o,o,B.ad(o,o,E.kI,o,o,o,o,o,o,o,o,i,o,o,C.a9,o,1.55,!0,o,o,o,o,o,o,o,o),o)],q),C.n,o,C.d,C.e,0,C.i),o)],q),o),C.V,o,o,new B.u(o,o,k,l,o,new B.b1(C.aX,C.ba,C.T,m,o,o),C.k),o,o,p.d,o,o,o,o,o)}}
D.aeT.prototype={
A(d){var w=null,v=this.c
return D.MO(w,v,"Entenda",w,w,"C\xf3digo Penal",!0,1,A.c6T,"O artigo tem duas travas. Uma protege contra crime criado depois do fato. A outra protege contra pena criada ou aumentada depois dele.",new D.al8(v,w),w,w,"Anterioridade da lei")}}
D.aHI.prototype={
A(d){var w=null
return D.MO(w,this.c,"Exemplo",w,A.bvG,"C\xf3digo Penal",!1,1,A.bX8,"A mesma conduta, em datas diferentes. Imagine vender o produto X. Em janeiro ela ainda n\xe3o era crime. Em fevereiro, uma lei nova passa a defini-la como crime.",w,w,w,"Anterioridade da lei")}}
D.aLS.prototype={
A(d){var w=this.c,v=x.p
return B.w(B.a([A.f9P,C.L,new D.Rh(B.a([D.kZ(P.i8,w,C.ct,"Se a lei j\xe1 existia antes do fato, a puni\xe7\xe3o pode ocorrer normalmente. O art. 1\xba s\xf3 barra crime ou pena criados depois da conduta.","Anterioridade n\xe3o \xe9 impunidade"),D.kZ(C.bU,w,Am.oP,"Conduta parecida com a proibida, mas fora do texto da lei, n\xe3o vira crime por semelhan\xe7a. Punir por analogia em preju\xedzo da pessoa \xe9 proibido.","Analogia prejudicial n\xe3o cria crime"),D.kZ(I.ds,w,C.yf,"Reprova\xe7\xe3o moral, costume, not\xedcia, vontade da autoridade ou semelhan\xe7a com outro crime n\xe3o substituem a lei anterior.","O que n\xe3o basta"),D.kZ(O.bE,w,A.a1h,"Lei posterior mais favor\xe1vel pode alcan\xe7ar fato antigo pelo art. 2\xba. Lei posterior mais grave, nunca, porque isso quebra a anterioridade.","Favor\xe1vel volta, grave n\xe3o volta")],v),null)],v),C.aC,A.f3n,C.d,C.e,0,C.i)}}
D.al8.prototype={
A(d){var w=this.c,v=x.p
return B.w(B.a([A.f9R,C.L,new D.Rh(B.a([D.kZ(C.bU,w,C.c7,"Crime e pena s\xf3 existem quando uma lei os prev\xea. Autoridade, costume e reprova\xe7\xe3o moral n\xe3o criam crime.","Legalidade"),D.kZ(C.br,w,BE.oM,"A lei precisa existir antes da conduta. Lei criada depois n\xe3o transforma o fato antigo em crime.","Anterioridade"),D.kZ(I.ds,w,C.bX,"\xc9 a pena prevista na lei para aquele crime, com a esp\xe9cie e os limites que podem ser aplicados.","Comina\xe7\xe3o legal"),D.kZ(O.bE,w,A.blv,"\xc9 a lei que j\xe1 definia a conduta como crime e previa a pena quando a pessoa agiu ou deixou de agir.","Lei anterior"),D.kZ(V.i7,w,C.iP,"\xc9 a a\xe7\xe3o ou a omiss\xe3o da pessoa. \xc9 a data do fato que decide qual lei pode ser usada contra ela.","Fato"),D.kZ(P.i8,w,C.ct,"\xc9 a consequ\xeancia prevista para o crime. Ela tamb\xe9m precisa estar na lei antes do fato, n\xe3o basta o crime existir.","Pena")],v),null)],v),C.aC,A.f6e,C.d,C.e,0,C.i)}}
D.aGQ.prototype={
A(d){var w="Anterioridade",v=this.c
return B.w(B.a([A.axn,C.L,D.QC("Sem lei, falha a legalidade. Com lei s\xf3 depois do fato, falha a anterioridade.",C.br,C.bU,v,"O que cada uma exige?","Essa lei precisa existir antes da a\xe7\xe3o ou da omiss\xe3o.","Precisa existir lei definindo o crime e prevendo a pena.",w,"Legalidade"),C.y,D.QC("Uma parte diz o que \xe9 proibido. A outra diz qual puni\xe7\xe3o j\xe1 estava prevista.",O.bE,I.ds,v,"O que a lei anterior precisa dizer?","Prever a consequ\xeancia e os limites da puni\xe7\xe3o que podem ser aplicados.","Descrever a conduta proibida com clareza suficiente para a pessoa saber o que n\xe3o pode fazer.","Cominar a pena","Definir o crime"),C.y,D.QC("A anterioridade impede a volta prejudicial. Lei posterior favor\xe1vel segue a regra pr\xf3pria do art. 2\xba.",C.bU,C.br,v,"Qual \xe9 a rela\xe7\xe3o entre elas?","\xc9 a consequ\xeancia: lei nova mais grave n\xe3o volta para alcan\xe7ar fato antigo.","\xc9 a exig\xeancia de entrada: a lei penal precisa vir antes do fato.","Irretroatividade prejudicial",w),C.y,D.QC("Interpretar fica dentro do texto. Analogia prejudicial sai dele para punir, e isso o art. 1\xba n\xe3o permite.",V.i7,P.i8,v,"Onde termina o texto da lei?","Procura o sentido poss\xedvel dentro das palavras que a lei realmente usou.","Cria proibi\xe7\xe3o por semelhan\xe7a com outro crime, mesmo quando a conduta ficou fora do texto.","Interpreta\xe7\xe3o do texto","Analogia prejudicial")],x.p),C.aC,A.f7h,C.d,C.e,0,C.i)}}
D.aFw.prototype={
A(d){var w=this,v=null,u=B.p(20),t=B.ab(C.f.j(0.09),1),s=B.d(w.d,v,v,v,v,v,A.auF,v,v,v),r=B.dO(new D.bUp(w)),q=C.o.j(0.12),p=B.p(14),o=B.ab(C.o.j(0.38),1),n=x.p
return B.q(v,B.w(B.a([s,C.y,r,C.y,B.q(v,B.K(B.a([A.bnN,Y.j8,B.Z(F.jU(w.z,v,v,B.ad(v,v,C.f,v,v,v,v,v,v,v,v,w.c,v,v,C.a9,v,1.45,!0,v,v,v,v,v,v,v,v),v),1)],n),C.n,v,C.d,C.e,0,v,v),C.h,v,v,new B.u(q,v,o,p,v,v,C.k),v,v,v,v,C.m2,v,v,v)],n),C.aC,v,C.d,C.e,0,C.i),C.h,v,v,new B.u(C.w,v,t,u,v,v,C.k),v,v,v,v,C.ae,v,v,v)}}
D.agd.prototype={
A(d){var w=this,v=null,u=w.f,t=u.j(0.1),s=B.p(16),r=B.ab(u.j(0.38),1)
return B.q(v,B.w(B.a([B.d(w.d,v,v,v,v,v,B.ad(v,v,u,v,v,v,v,v,v,v,v,16,v,v,C.a_,v,1.3,!0,v,v,v,v,v,v,v,v),v,v,v),C.dW,F.jU(w.e,v,v,B.ad(v,v,E.kI,v,v,v,v,v,v,v,v,w.c,v,v,C.a9,v,1.45,!0,v,v,v,v,v,v,v,v),v)],x.p),C.n,v,C.d,C.e,0,C.i),C.h,v,v,new B.u(t,v,r,s,v,v,C.k),v,v,v,v,C.bc,v,v,v)}}
D.aTl.prototype={
A(d){var w=null
return B.q(C.x,A.ej_,C.h,w,w,new B.u(C.w,w,B.ab(C.f.j(0.16),1),w,w,w,C.ad),w,38,w,w,w,w,w,38)}}
D.K_.prototype={
A(d){var w=this,v=null,u=B.a([C.o.j(0.24),E.kC],x.W),t=B.p(22),s=B.ab(C.o.j(0.42),1),r=C.o.j(0.18),q=B.p(14),p=x.p
return B.q(v,B.w(B.a([B.K(B.a([B.q(v,B.al(w.c,C.bU,v,v,v,23),C.h,v,v,new B.u(r,v,v,q,v,v,C.k),v,42,v,v,v,v,v,42),C.S,B.Z(B.d(w.d,v,v,v,v,v,A.wf,v,v,v),1)],p),C.j,v,C.d,C.e,0,v,v),C.ag,B.d(w.e,v,v,v,v,v,A.SK,v,v,v),C.N,B.d(w.f,v,v,v,v,v,A.att,v,v,v)],p),C.n,v,C.d,C.e,0,C.i),C.h,v,v,new B.u(v,v,s,t,v,new B.b1(C.aX,C.ba,C.T,u,v,v),C.k),v,v,v,v,C.ea,v,v,v)}}
D.Rh.prototype={
A(d){return B.dO(new D.c9v(this))}}
D.aEY.prototype={
A(d){var w,v,u,t,s=this,r=null,q=B.p(20),p=C.f.j(0.09)
p=B.ab(p,1)
w=s.e
v=w.j(0.16)
u=B.p(12)
t=x.p
return B.q(r,B.w(B.a([B.K(B.a([B.q(r,B.al(s.d,w,r,r,r,21),C.h,r,r,new B.u(v,r,r,u,r,r,C.k),r,38,r,r,r,r,r,38),Bg.po,B.Z(new B.B(M.nd,B.d(s.f,r,r,r,r,r,A.e34,r,r,r),r),1)],t),C.n,r,C.d,C.e,0,r,r),H.arN,F.jU(s.r,r,r,B.ad(r,r,E.kI,r,r,r,r,r,r,r,r,s.c,r,r,C.a9,r,1.5,!0,r,r,r,r,r,r,r,r),r)],t),C.n,r,C.d,C.e,0,C.i),C.h,r,r,new B.u(E.kC,r,p,q,r,r,C.k),r,r,r,r,C.ae,r,r,r)}}
D.aeK.prototype={
A(d){if(B.af(d,C.aV,x.w).w.ax)return this.c
return B.n3(new D.bZ6(),this.c,C.aN,C.hE,null,new B.b2(0,1,x.t),x.i)}}
D.YZ.prototype={
N(){return"TipoResumoArtigo."+this.b}}
D.PU.prototype={
M(){return new D.aRQ(A.aw2)}}
D.aRQ.prototype={
gXF(){var w=this.a.e,v=C.b.u(B.aa(w,"Art.",""))
return C.b.S(v.toLowerCase(),"art")?this.a.e:"Art. "+v},
A(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.e
if(n===$){w=p.a
v=w.c
u=w.d
t=w.e
s=w.f
r=L.dY_(w.r,v,t,u,w.w,s)
p.e!==$&&B.ba()
p.e=r
n=r}w=B.aW(o,o,o,o,AO.a2v,o,o,new D.dbp(d),o,o,o,"Voltar",o)
v=x.p
u=B.Z(B.w(B.a([A.e5M,C.cd,B.d(p.a.c+" \xb7 "+p.gXF(),o,1,C.v,o,o,C.lr,o,o,o)],v),C.n,o,C.d,C.e,0,C.i),2)
t=C.f.j(0.06)
s=B.p(999)
q=B.ab(C.f.j(0.12),1)
s=B.K(B.a([w,u,new B.bQ(1,C.am,B.q(o,B.d(n.z,o,1,C.v,o,o,B_.auG,o,o,o),C.h,o,o,new B.u(t,o,q,s,o,o,C.k),o,o,o,o,Ab.fM,o,o,o),o)],v),C.j,o,C.d,C.e,0,o,o)
q=B.dE(B.K(B.a([p.acj(A.aw2,C.hK,"Conceitual","Conceito e partes",C.cM),C.Q,p.acj(A.ekn,C.nm,"Feynman","Explique simples",C.an),C.Q,p.acj(A.eko,C.Di,"Cornell","Perguntas e notas",C.aE)],v),C.j,o,C.d,C.e,0,o,o),o,C.E,o,o,o,o,!1,C.G)
w=B.af(d,C.aV,x.w).w.ax?C.a5:Aq.lW
u=p.d
switch(u.a){case 0:t=new D.aOZ(n,p.gXF(),o)
break
case 1:t=new D.aP0(n,p.gXF(),o)
break
case 2:t=new D.aP_(n,p.a.c,p.gXF(),o)
break
default:t=o}return B.bP(o,C.R,B.cj(!0,B.w(B.a([new B.B(A.a_w,s,o),new B.B(A.b1A,q,o),B.Z(new B.hQ(new B.hI(t,new B.F(u,x.b8)),w,o,C.aN,BX.lU,new D.dbq(),B.k_(),o),1)],v),C.j,o,C.d,C.e,0,C.i),C.W,!0),o,o,o)},
acj(d,e,f,g,h){var w,v,u,t,s=null,r=this.d===d,q=B.p(18),p=this.c
p.toString
p=B.af(p,C.aV,x.w).w.ax?C.a5:X.e8
w=r?h:E.kC
v=B.p(18)
u=B.ab(r?h:C.f.j(0.1),1)
t=x.p
return B.bB(s,!0,s,B.au(!1,q,!0,B.j_(s,B.K(B.a([B.al(e,C.f,s,s,s,20),C.Q,B.w(B.a([B.d(f,s,s,s,s,s,A.dPk,s,s,s),C.aK,B.d(g,s,s,s,s,s,B.ad(s,s,C.f.j(0.78),s,s,s,s,s,s,s,s,11,s,s,s,s,1.05,!0,s,s,s,s,s,s,s,s),s,s,s)],t),C.n,s,C.d,C.e,0,C.i)],t),C.j,s,C.d,C.J,0,s,s),s,C.aN,new B.u(w,s,u,v,s,s,C.k),p,s,s,s,s,A.b16,s,s),s,!0,s,s,s,s,new B.F("resumo-artigo-tipo-"+d.b,x.O),s,s,s,s,s,s,new D.dbo(this,d),s,s,s,s,s,s,s),!1,s,s,s,!1,s,!1,s,s,s,s,s,s,s,s,s,s,s,"Resumo "+f+", "+g,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,r,s,s,s,s,s,s,C.aa,s)}}
D.aOZ.prototype={
A(d){var w,v,u,t,s,r,q,p=null,o=B.p(26),n=B.ab(C.cM.j(0.55),1),m=this.c,l=x.p
o=B.a([new D.pP(B.q(p,B.w(B.a([A.e7W,C.Y,B.d(m.a,p,p,p,p,p,A.dVS,p,p,p),C.al,B.d(this.d,p,p,p,p,p,A.dRB,p,p,p),G.bH,B.d(m.b,p,p,p,p,p,A.dRm,p,p,p),C.Y,B.d(m.c,p,p,p,p,p,B.ad(p,p,C.f.j(0.78),p,p,p,p,p,p,p,p,15,p,p,p,p,1.5,!0,p,p,p,p,p,p,p,p),p,p,p)],l),C.n,p,C.d,C.e,0,C.i),C.h,p,p,new B.u(p,p,n,o,p,A.bVi,C.k),p,p,p,p,C.aq,p,p,p),0,p),K.cT,A.ffp,C.y],l)
for(n=m.d,w=0;w<n.length;w=v){v=w+1
C.c.v(o,B.a([new D.pP(new D.acZ(v,n[w],C.cM,p),w,p),C.Y],l))}n=m.r
if(n.length!==0){u=B.a([C.y,A.ffq,C.y],l)
for(t=n.length,s=0;s<n.length;n.length===t||(0,B.J)(n),++s){r=n[s]
C.c.v(u,B.a([new D.ZZ(r.a,r.b,C.cM,p),C.Y],l))}C.c.v(o,u)}n=m.w
if(n.length!==0){m=B.a([C.y,A.ffs,C.y],l)
for(u=n.length,s=0;s<n.length;n.length===u||(0,B.J)(n),++s){q=n[s]
C.c.v(m,B.a([new D.ZZ(q.a,q.b,C.an,p),C.Y],l))}C.c.v(o,m)}return B.bv(!0,p,o,p,A.f2_,A.ZN,p,p,C.C,!1)}}
D.aP0.prototype={
A(d){var w,v,u,t,s=null,r=B.p(8),q=B.ab(M.Jz,1),p=x.p,o=B.K(B.a([B.q(s,A.ecg,C.h,s,s,new B.u(C.iG,s,s,B.p(999),s,s,C.k),s,s,s,s,A1.k7,s,s,s),C.bB,B.d(this.d,s,s,s,s,s,A.e_G,s,s,s)],p),C.j,s,C.d,C.e,0,s,s),n=this.c,m=B.d("Explique "+n.a.toLowerCase()+" como se fosse para uma crian\xe7a",s,s,s,s,s,A.dUi,s,s,s),l=B.p(18),k=B.ab(M.Jz,1)
r=B.a([new D.pP(B.q(s,B.w(B.a([o,G.bH,m,C.L,B.q(s,B.d("\u201c"+n.b+"\u201d",s,s,s,s,s,A.e38,s,s,s),C.h,s,s,new B.u(C.f,s,k,l,s,s,C.k),s,s,s,s,C.ae,s,s,1/0),C.ag,B.d(n.c,s,s,s,s,s,A.dYl,s,s,s)],p),C.n,s,C.d,C.e,0,C.i),C.h,s,s,new B.u(C.Xn,s,q,r,A.cKb,s,C.k),s,s,s,s,C.aq,s,s,s),0,s),K.cT,A.ffr,C.y],p)
for(q=n.e,w=0;w<q.length;w=v){v=w+1
C.c.v(r,B.a([new D.pP(new D.acZ(v,q[w],C.an,s),w,s),C.Y],p))}r.push(C.y)
q=B.p(22)
o=B.ab(C.an.j(0.45),1)
r.push(B.q(s,B.w(B.a([A.dDF,C.y,B.d(n.x,s,s,s,s,s,A.dTk,s,s,s),C.al,B.d(n.y,s,s,s,s,s,B.ad(s,s,C.f.j(0.82),s,s,s,s,s,s,s,s,15,s,s,s,s,1.52,!0,s,s,s,s,s,s,s,s),s,s,s)],p),C.n,s,C.d,C.e,0,C.i),C.h,s,s,new B.u(A.K7,s,o,q,s,s,C.k),s,s,s,s,C.ea,s,s,s))
q=n.w
if(q.length!==0){o=B.a([K.cT,A.ffo,C.y],p)
for(n=q.length,u=0;u<q.length;q.length===n||(0,B.J)(q),++u){t=q[u]
C.c.v(o,B.a([new D.ZZ(t.a,t.b,C.an,s),C.Y],p))}C.c.v(r,o)}r.push(C.N)
r.push(B.q(s,A.e8Y,C.h,s,s,new B.u(A.aQe,s,s,B.p(18),s,s,C.k),s,s,s,s,C.ae,s,s,s))
return B.bv(!0,s,r,s,A.f7i,A.ZN,s,s,C.C,!1)}}
D.aP_.prototype={
A(d){var w,v,u=this,t=null,s=B.bj(0,B.q(t,t,C.h,C.lN.j(0.65),t,t,t,t,t,t,t,t,t,1),t,t,34,t,0,t),r=B.q(t,A.ef4,C.h,t,t,new B.u(A.Bo,t,t,B.p(6),t,t,C.k),t,t,t,t,A1.k7,t,t,t),q=B.p(999),p=u.c,o=p.b,n=u.e,m=x.p
q=B.Z(B.w(B.a([B.q(t,B.d(p.a,t,t,t,t,t,A.dRq,t,t,t),C.h,t,t,new B.u(C.aE,t,t,q,t,t,C.k),t,t,t,t,A.b2m,t,t,t),C.y,B.d(o,t,t,t,t,t,A.dZT,t,t,t),C.N,B.d(u.d+" \xb7 "+n,t,t,t,t,t,A.e39,t,t,t)],m),C.n,t,C.d,C.e,0,C.i),1)
w=B.p(999)
v=B.ab(A.Bo,1)
q=B.K(B.a([q,C.S,B.q(C.x,B.d(C.b.u(B.aa(n,"Art.","")),t,1,t,t,t,A.dWw,t,t,t),C.h,t,t,new B.u(H.jg,t,v,w,t,t,C.k),t,36,t,t,t,t,t,44)],m),C.n,t,C.d,C.e,0,t,t)
n=B.dO(new D.crI(u))
w=B.p(14)
v=B.ab(Aa.mZ,1)
return B.bv(!0,t,B.a([new D.pP(B.q(t,new B.aO(C.U,t,C.a1,C.r,B.a([s,new B.B(A.b3T,B.w(B.a([new B.c_(C.ac,t,t,r,t),C.L,q,K.cT,A.YG,C.ag,n,A.YG,C.L,B.q(t,B.w(B.a([A.ebd,C.N,B.d(o+" "+p.c,t,t,t,t,t,A.dWe,t,t,t)],m),C.n,t,C.d,C.e,0,C.i),C.h,t,t,new B.u(C.Kl,t,v,w,t,t,C.k),t,t,t,t,C.ae,t,t,t)],m),C.aC,t,C.d,C.e,0,C.i),t)],m),t),C.h,t,t,A.aHK,t,t,A.f7w,t,t,t,t,1/0),0,t)],m),t,A.f12,A.b0K,t,t,C.C,!1)}}
D.aK8.prototype={
A(d){var w=null,v=this.d,u=x.p,t=B.K(B.a([B.q(C.x,B.d(""+this.c,w,w,w,w,w,A.dWI,w,w,w),C.h,w,w,H.tq,w,24,w,w,w,w,w,24),C.Q,B.Z(B.d(v.a,w,w,w,w,w,A.dXv,w,w,w),1)],u),C.n,w,C.d,C.e,0,w,w),s=B.d(v.b,w,w,w,w,w,A.dPY,w,w,w)
return B.q(w,this.e?B.K(B.a([B.Z(t,4),Ax.pp,B.Z(s,8)],u),C.n,w,C.d,C.e,0,w,w):B.w(B.a([t,C.dW,new B.B(A.b3Q,s,w)],u),C.n,w,C.d,C.e,0,C.i),C.h,w,w,A.aHs,w,w,w,w,C.cI,w,w,w)}}
D.KC.prototype={
A(d){var w=null
return B.K(B.a([B.al(this.c,this.e,w,w,w,21),C.Q,B.Z(B.d(this.d,w,w,w,w,w,A.e0C,w,w,w),1)],x.p),C.j,w,C.d,C.e,0,w,w)}}
D.acZ.prototype={
A(d){var w=null,v=B.p(20),u=B.ab(C.f.j(0.08),1),t=this.d,s=x.p
return B.q(w,B.K(B.a([B.q(C.x,B.d(""+this.c,w,w,w,w,w,C.w6,w,w,w),C.h,w,w,new B.u(this.e,w,w,w,w,w,C.ad),w,34,w,w,w,w,w,34),C.S,B.Z(B.w(B.a([B.d(t.a,w,w,w,w,w,A.dUB,w,w,w),C.al,B.d(t.b,w,w,w,w,w,B.ad(w,w,C.f.j(0.78),w,w,w,w,w,w,w,w,14.5,w,w,w,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w)],s),C.n,w,C.d,C.e,0,C.i),1)],s),C.n,w,C.d,C.e,0,w,w),C.h,w,w,new B.u(C.w,w,u,v,w,w,C.k),w,w,w,w,C.ae,w,w,w)}}
D.ZZ.prototype={
A(d){var w=null,v=this.e,u=v.j(0.1),t=B.p(18),s=B.ab(v.j(0.32),1)
return B.q(w,B.w(B.a([B.d(this.c,w,w,w,w,w,B.ad(w,w,v,w,w,w,w,w,w,w,w,15.5,w,w,C.a_,w,1.25,!0,w,w,w,w,w,w,w,w),w,w,w),C.al,B.d(this.d,w,w,w,w,w,B.ad(w,w,C.f.j(0.82),w,w,w,w,w,w,w,w,14.5,w,w,w,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),C.n,w,C.d,C.e,0,C.i),C.h,w,w,new B.u(u,w,s,t,w,w,C.k),w,w,w,w,C.ae,w,w,1/0)}}
D.kg.prototype={
aMU(d,e,f){var w=this,v=e==null?w.d:e
return new D.kg(w.a,w.b,w.c,v,w.e,w.f,d,f)},
bSc(d,e){return this.aMU(d,null,e)},
anu(){var w,v=this,u=v.d,t=A.Pg.h(0,u)
if(t==null)t="rgba(253, 230, 138, 0.30)"
w=v.r
return B.a4(["lineIndex",v.a,"startOffset",v.b,"endOffset",v.c,"text",v.e,"color",t,"corNome",u,"origem",v.f,"anotacao",w,"annotation",w,"tags",v.w],x.N,x.z)}}
D.apw.prototype={
N(){return"AcaoGavetaGrifoVacatio."+this.b}}
D.a9N.prototype={}
D.N0.prototype={
M(){return new D.afy(new B.cR(C.bj,$.aF()))}}
D.afy.prototype={
gabh(){var w,v=this.d
if(v===$){w=this.a.c
v=this.d=new B.cR(new B.en(w.r,C.dJ,C.cs),$.aF())}return v},
gaxh(){var w=this.f
return w===$?this.f=this.a.c.d:w},
gIh(){var w,v=this.r
if(v===$){w=B.G(this.a.c.w,x.N)
this.r=w
v=w}return v},
p(){var w=this.gabh(),v=$.aF()
w.a5$=v
w.a_$=0
w=this.e
w.a5$=v
w.a_$=0
this.a7()},
a_Q(d){var w,v,u,t,s=this,r=B.G(s.gIh(),x.N)
for(w=d.split(","),v=w.length,u=0;u<v;++u){t=C.b.u(w[u])
if(t.length!==0&&!C.c.aT(r,new D.c9_(t)))r.push(t)}s.l(new D.c90(s,r))
s.e.cA(0,C.ch)},
gayg(){var w=this,v=w.a.c,u=w.gaxh()
return v.aMU(C.b.u(w.gabh().a.a),u,w.gIh())},
A(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=x.w,d=B.af(a2,C.Z,e).w.a.a,a0=d<430?d*0.94:430,a1=A.mq.h(0,g.gaxh())
if(a1==null)a1=A.Kk
w=x.p
v=B.K(B.a([B.q(f,A.boN,C.h,f,f,new B.u(a1.j(0.9),f,f,B.p(13),f,f,C.k),f,42,f,f,f,f,f,42),C.S,A.b5e,B.aW(f,f,f,f,C.hm,f,f,new D.c94(a2),f,f,f,"Fechar",f)],w),C.j,f,C.d,C.e,0,f,f)
u=B.p(16)
t=B.ab(C.f.j(0.14),1)
s=C.b.u(g.a.c.e)
u=B.q(f,B.d(s.length===0?"Trecho grifado":s,f,f,f,f,f,A.dQo,f,f,f),C.h,f,f,new B.u(a1,f,t,u,f,f,C.k),f,f,f,f,C.bc,f,f,f)
t=B.a([],w)
for(s=A.mq.gbP(A.mq),s=s.gR(s),r=x.O;s.q();){q=s.gC(s)
p=q.a
o=q.b.j(0.95)
n=g.f
m=(n===$?g.f=g.a.c.d:n)===p?C.f:C.f.j(0.28)
n=g.f
if(n===$){n=g.f=g.a.c.d
l=n}else l=n
k=new B.ar(m,n===p?3:1,C.A,-1)
m=l===p?A.bqy:f
t.push(new B.B(AQ.Z0,B.au(!1,f,!0,B.q(f,m,C.h,f,f,new B.u(o,f,new B.bi(k,k,k,k),f,f,f,C.ad),f,40,f,f,f,f,f,40),C.au,!0,f,f,f,f,new B.F("gaveta-grifo-cor-"+p,r),f,f,f,f,f,f,new D.c95(g,q),f,f,f,f,f,f,f),f))}u=B.a([u,C.aG,A.e7O,C.Y,B.K(t,C.j,f,C.d,C.e,0,f,f),K.cT,A.avs,C.Y,B.cU(f,C.u,!0,f,!0,C.r,f,B.cX(),g.gabh(),f,f,f,f,f,2,B.ef(f,new B.cd(4,B.p(16),new B.ar(C.f.j(0.14),1,C.A,-1)),f,f,f,f,f,f,!0,new B.cd(4,B.p(16),new B.ar(C.f.j(0.14),1,C.A,-1)),f,f,f,f,f,C.w,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,"Escreva o que voc\xea quer lembrar...",f,f,f,f,f,f,f,f,f,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.E,!0,f,f,!0,f,!1,f,C.aL,f,f,f,A.f06,f,f,f,f,f,9,5,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.aq,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.ah,f,A.dNh,f,f,f,f),K.cT,A.ea8,C.Y],w)
if(g.gIh().length!==0){t=B.a([],w)
for(s=g.gIh(),r=s.length,j=0;j<s.length;s.length===r||(0,B.J)(s),++j){i=s[j]
t.push(new D.av7(B.d(i,f,f,f,f,f,f,f,f,f),new D.c96(g,i),f))}C.c.v(u,B.a([B.cs(C.aA,t,C.aM,f,8,8),C.y],w))}u.push(B.K(B.a([B.Z(B.cU(f,C.u,!1,f,!0,C.r,f,B.cX(),g.e,f,f,f,f,f,2,B.ef(f,new B.cd(4,B.p(16),new B.ar(C.f.j(0.14),1,C.A,-1)),f,f,f,f,f,f,!0,new B.cd(4,B.p(16),new B.ar(C.f.j(0.14),1,C.A,-1)),f,f,f,f,f,C.w,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,"Nova tag",f,f,f,f,f,f,f,f,f,f,!0,!0,!1,f,A.bt8,f,f,f,f,f,f,f,f,f,f,f,f,f),C.E,!0,f,f,!0,f,!1,f,C.aL,f,f,f,A.f4_,f,f,f,f,f,1,f,f,!1,"\u2022",f,f,f,g.gbvd(),f,!1,f,f,!1,f,!0,f,C.aq,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.ah,f,C.aU,f,C.zT,f,f),1),C.ai,BW.x1(AL.Du,A.f1z,new D.c97(g),"Adicionar tag",f)],w),C.j,f,C.d,C.e,0,f,f))
u.push(C.y)
t=B.a([],w)
for(j=0;j<4;++j){h=A.cma[j]
if(!C.c.aT(g.gIh(),new D.c98(h)))t.push(Bx.yQ(f,f,f,B.d(h,f,f,f,f,f,f,f,f,f),f,new D.c99(g,h),f,f,f))}u.push(B.cs(C.aA,t,C.aM,f,8,8))
u=B.Z(B.bv(!0,f,u,f,f,BK.a_9,f,f,C.C,!1),1)
e=B.af(a2,C.jM,e).w
t=C.f.j(0.1)
return new B.c_(C.aP,f,f,B.aR(!1,C.D,!0,A.aEF,new B.ac(a0,1/0,B.cj(!0,B.w(B.a([new B.B(A.b2S,v,f),u,B.q(f,B.K(B.a([new B.bQ(1,C.am,B.dF(C.ac,B.or(BU.yn,A.f03,A.e8E,new D.c9a(g,a2),B.iB(f,f,f,f,f,f,f,f,f,f,f,C.eG,f,f,f,f,f,C.eK,f,f,f,f,f,f,f,f)),C.h,C.b4),f),C.bB,new B.bQ(1,C.am,B.dF(C.x,B.dx(AV.T1,f,f,f,new D.c9b(a2),f,B.iB(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,C.eK,f,f,f,f,f,f,f,f)),C.h,C.b4),f),C.Q,new B.bQ(1,C.am,B.dF(C.aP,A5.d3(B3.oT,A.f2e,BN.Hu,new D.c9c(g,a2),f),C.h,C.b4),f)],w),C.j,f,C.d,C.e,0,f,f),C.h,f,f,new B.u(f,f,new B.bi(new B.ar(t,1,C.A,-1),C.z,C.z,C.z),f,f,f,C.k),f,f,f,f,new B.O(16,12,16,14+e.f.d),f,f,f)],w),C.j,f,C.d,C.e,0,C.i),C.W,!0),f),C.V,C.R,24,A.f6f,f,f,f,f,C.O),f)}}
D.Dh.prototype={}
D.abH.prototype={
M(){return new D.alj(B.a([],x.o),Ap.aan,A.cqM)}}
D.alj.prototype={
acd(d){var w,v
for(w=this.d,v=x.B;w.length<=d;)w.push(new B.c1(null,v))
return w[d]},
b1(d){var w=this
w.bd(d)
if(!w.a.w){w.x=w.w=w.r=null
w.z=!1}},
p(){var w=this.Q
if(w!=null)w.T(0)
this.a7()},
aEG(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h={}
if(j.e.length===0)return i
h.a=-1
for(w=d.b,v=x.aa,u=i,t=1/0,s=0;r=j.e,s<r.length;++s){r=j.acd(s)
r=$.aM.aM$.x.h(0,r)
q=v.a(r==null?i:r.gar())
if(q==null||q.fy==null)continue
r=B.dN(q.bM(0,i),C.M)
p=q.fy
if(p==null)p=B.aE(B.aT("RenderBox was not laid out: "+B.ax(q).n(0)+"#"+B.dm(q)))
r=r.b
p=r+p.b
if(w<r)o=r-w
else o=w>p?w-p:0
if(o<t){h.a=s
u=q
t=o}}w=h.a
if(w<0||u==null)return i
n=D.aoV(r[w].a)
w=h.a
m=w===0?j.a.d.length+3:0
w=j.f[w]
v=x.k
r=B.a([],v)
if(h.a===0)C.c.v(r,B.a([B.bu(i,i,i,i,i,i,i,i,i,A.SR,j.a.d),A.at2],v))
v=j.e[h.a]
p=j.a.r
l=B.a0(p).i("Y<1>")
p=B.G(new B.Y(p,new D.dge(h),l),l.i("M.E"))
C.c.v(r,D.dHi(v.a,C.bU,p))
w=B.bu(r,i,i,i,i,i,i,i,i,w,i)
v=j.c.X(x.I).w
r=j.c
r.toString
r=B.cC(r,C.bL)
r=r==null?i:r.gc0()
k=B.n1(i,C.cf,i,i,i,w,C.ah,v,i,r==null?C.b2:r,C.bO)
k.TZ(u.gL(0).a)
return new B.aNn(C.m.Z(k.ft(u.f6(d)).a-m,0,n.length),h.a)},
aJh(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=j.r,h=j.w
if(i==null||h==null)return A.cqN
w=h.b
v=i.b
if(w>=v)w=w===v&&h.a<i.a
else w=!0
if(w){u=i
t=h}else{u=h
t=i}s=new D.dgf()
r=B.a([],x._)
q=t.b
w=u.b
p=t.a
o=u.a
n=q
for(;;){if(!(n<=w&&n<j.e.length))break
m=D.aoV(j.e[n].a)
l=n===q?p:0
k=n===w?o:m.length
v=m.length
for(;;){if(!(l>0&&l<v&&s.$1(m[l-1])&&s.$1(m[l])))break;--l}for(;;){if(!(k>0&&k<v&&s.$1(m[k-1])&&s.$1(m[k])))break;++k}if(k>l&&C.b.u(C.b.Y(m,l,k)).length!==0)r.push(new B.aif([k,l,n,C.b.Y(m,l,k)]));++n}return r},
bDn(){var w,v,u,t,s=B.a([],x.Z)
for(w=this.aJh(),v=w.length,u=0;u<w.length;w.length===v||(0,B.J)(w),++u){t=w[u].a
s.push(new D.kg(t[2],t[1],t[0],this.a.y,t[3],"manual","",C.u))}return s},
bw5(){var w=this
w.y=w.x=w.w=w.r=null
w.z=!1},
bdl(d){var w,v=this,u=v.a.w
if(!u||v.x!=null)return
w=v.aEG(d.gbF(d))
if(w==null)return
v.l(new D.dg4(v,d,w))},
bdn(d){var w,v,u,t=this
if(d.gco()!==t.x)return
w=t.y
v=w!=null&&d.gbF(d).am(0,w).geh()>10
u=t.aEG(d.gbF(d))
if(u==null&&!v)return
t.l(new D.dg5(t,v,u))},
bdp(d){var w,v,u,t=this
if(d.gco()!==t.x)return
w=t.aJh()
v=t.z
t.l(t.gaCr())
if(w.length===0)return
if(v)t.a.z.$1(w)
else{t.a.toString
u=C.c.gP(w).a
t.a.x.$4(u[2],u[1],u[0],u[3])}},
bdj(d){if(d.gco()!==this.x)return
this.l(this.gaCr())},
a_G(d,e){return this.buC(d,e)},
buC(d,e){var w=0,v=B.l(x.H),u,t=this,s,r
var $async$a_G=B.h(function(f,g){if(f===1)return B.i(g,v)
for(;;)switch(w){case 0:s=t.acd(e)
r=$.aM.aM$.x.h(0,s)
if(r==null){w=1
break}t.l(new D.dg7(t,d,e))
s=t.Q
if(s!=null)s.T(0)
t.Q=B.cw(B0.YK,new D.dg8(t))
s=t.c.pU(x.w)
s=s==null?null:s.w.ax
w=3
return B.b(B.ub(r,0.18,C.jD,C.aN,s===!0?C.a5:C.dS),$async$a_G)
case 3:case 1:return B.j(u,v)}})
return B.k($async$a_G,v)},
ats(d){var w,v,u=null,t={}
t.a=this.at
w=this.a
if(w.Q>=0){v=t.a=0
for(;v<d.length;++v)if(w.Q>=d[v].a)t.a=v}return new B.ac(u,36,BM.hh(!0,u,u,new D.dg2(t,this,d),d.length,u,u,C.fV,u,C.G,new D.dg3(),!1),A.f1W)},
A(a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.a,a0=d.c,a1=d.d,a2=d.e,a3=d.f,a4=d.r,a5=d.Q,a6=d.as,a7=f.e=U.a1Y(a0,a3),a8=new D.dgj(a7,B.ad(e,e,C.f,e,e,e,e,e,"Barlow",e,e,a2,e,e,C.a9,e,1.8,!0,e,e,e,e,e,e,e,e),a2,a5)
d=B.a([],x.e)
for(w=0;w<a7.length;++w)d.push(a8.$1(w))
f.f=d
v=f.bDn()
d=x.p
u=B.a([],d)
if(D.dW5(a0)){t=C.bS.j(0.2)
s=B.p(999)
if(D.dW5(a0)){r=B.W("[([]\\s*Vetad[oa]",!1,!1,!1,!1)
r=r.b.test(a0)}else r=!1
C.c.v(u,B.a([B.q(e,B.d(r?"Dispositivo vetado":"Dispositivo revogado",e,e,e,e,e,A.dUN,e,e,e),C.h,e,e,new B.u(t,e,e,s,e,e,C.k),e,e,e,e,A1.k7,e,e,e),C.y],d))}for(w=0;w<a7.length;++w){t=w===0
if(t)s=0
else{s=10
switch(a7[w].b.a){case 1:break
case 2:s=6
break
case 3:s=14
break
default:break}}switch(a7[w].b.a){case 1:r=16
break
case 2:r=32
break
default:r=0
break}q=w===a5
p=q?a6:e
q=!q
o=!q||w===f.as?C.o.j(0.18):C.H
n=new B.ao(12,12)
if(!q||w===f.as)m=C.o
else m=a7[w].b===Ap.aw1?C.o.j(0.3):C.H
q=!q||w===f.as?3:2
l=f.acd(w)
k=a7[w]
t=t?a1:e
u.push(new B.B(new B.O(r,s,0,0),B.j_(e,new B.hI(f.bwk(a9,w,k.a,k.b,t,a8.$1(w),new B.e7(new D.dgi(a8,w,a1,a7,a4,v),e)),l),e,C.dF,new B.u(o,e,new B.bi(C.z,C.z,C.z,new B.ar(m,q,C.A,-1)),new B.az(n,n,n,n),e,e,C.k),C.jp,e,e,p,e,C.oE,e,e),e))}j=B.w(u,C.n,e,C.d,C.e,0,C.i)
i=L.dYm(a0,a3)
h=i.length===0?j:B.w(B.a([f.ats(i),G.bH,j],d),C.n,e,C.d,C.e,0,C.i)
u=f.a.w
if(!u)return h
g=B.bB(e,e,e,B.rm(C.iO,j,A.f1m,f.gbdi(),f.gbdk(),e,f.gbdm(),e,e,f.gbdo()),!1,e,e,e,!1,e,!1,e,e,e,e,e,e,e,e,e,e,e,"Canetinha de grifo ativa. Passe o dedo sobre o texto para grifar.",e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,C.aa,e)
if(i.length===0)return g
return B.w(B.a([f.ats(i),G.bH,g],d),C.n,e,C.d,C.e,0,C.i)},
bwk(d,e,f,g,h,i,j){var w={},v=this.a.w
if(v)return j
w.a=w.b=null
return B.dO(new D.dgd(w,this,f,h,i,e,j))}}
D.a6q.prototype={
A(d){var w=null,v=this.d
return new B.ac(v,v,B.eO(w,w,w,new D.aLZ(this.c,this.e,w),C.aZ),w)}}
D.aLZ.prototype={
aH(d,e){var w,v,u,t,s,r=null,q=e.a/24
d.m3(0,q,q)
w=$.aG()
v=B.b0()
v.r=this.c.gB(0)
v.b=C.bd
v.c=2
v.d=C.bN
v.e=C.cU
u=new D.clR(d,v)
switch(this.b){case"grade":u.$4(3,3,7,7)
u.$4(14,3,7,7)
u.$4(14,14,7,7)
u.$4(3,14,7,7)
break
case"alvo":for(w=[10,6,2],t=w.length,s=0;s<t;++s)d.aZ(AP.rn,w[s],v)
break
case"volume":w=new B.bR(w.r,C.ao,r,r,B.a([],x.v))
w.K(new B.cN(11,5))
w.K(new B.bf(6,9))
w.K(new B.bf(2,9))
w.K(new B.bf(2,15))
w.K(new B.bf(6,15))
w.K(new B.bf(11,19))
w.K(new B.dJ())
d.br(w,v)
d.e8(A.dAQ,-1.1,2.2,!1,v)
d.e8(A.dAP,-1.1,2.2,!1,v)
break
case"nota":w=new B.bR(w.r,C.ao,r,r,B.a([],x.v))
w.K(new B.cN(16,3))
w.K(new B.bf(5,3))
w.K(new B.dU(3,3,3,5))
w.K(new B.bf(3,19))
w.K(new B.dU(3,21,5,21))
w.K(new B.bf(19,21))
w.K(new B.bf(21,19))
w.K(new B.bf(21,8))
w.K(new B.dJ())
w.K(new B.cN(15,3))
w.K(new B.bf(15,8))
w.K(new B.bf(21,8))
d.br(w,v)
break
case"pena":w=new B.bR(w.r,C.ao,r,r,B.a([],x.v))
w.K(new B.cN(20.24,12.24))
w.aLC(A.d92,!1,BA.Ql)
w.K(new B.bf(5,10.5))
w.K(new B.bf(5,19))
w.K(new B.bf(13.5,19))
w.K(new B.dJ())
w.K(new B.cN(16,8))
w.K(new B.bf(2,22))
w.K(new B.cN(17.5,15))
w.K(new B.bf(9,15))
d.br(w,v)
break}},
cT(d){return d.b!==this.b||!d.c.t(0,this.c)}}
D.GF.prototype={}
D.Q_.prototype={
M(){return new D.aRZ()}}
D.aRZ.prototype={
A(d){var w,v=null,u=B.d(this.a.d,v,1,C.v,v,v,v,v,v,v),t=x.p
u=A2.fJ(B.a([B.aW(v,v,v,v,AS.Nj,v,v,new D.dfb(this),v,v,v,"Compartilhar aula",v)],t),C.R,v,v,v,C.f,v,v,v,v,u,v)
w=this.a
return B.bP(u,C.R,B.aZ(new B.bd(BS.UT,B.bv(!0,v,B.a([new A3.WC(w.c,v),new B.B(C.ae,B.d(w.d,v,v,v,v,v,AF.nI,v,v,v),v)],t),v,v,v,v,v,C.C,!1),v),v,v,v),v,v,v)}}
D.Yt.prototype={
A(d){return new B.cE("Jurisprudencia",Bd.dH6(),new D.bI2(this),null)}}
D.Yy.prototype={
A(d){return new B.cE("Praticar o artigo",D.eAn(),new D.bJk(this),null)}}
D.A9.prototype={}
D.Pk.prototype={
M(){var w=null,v=x.N,u=$.aXz()
return new D.ajY(B.ay(v),B.ay(v),A.l7,A.l7,new Au.Ur(u),new B.eF(0,!0,w,w,w,B.a([],x.F),$.aF()),new B.c1(w,x.B),A.cqK)}}
D.ajY.prototype={
gcB(){var w=this.d
return w===$?this.d=this.a.d:w},
gZq(){var w,v,u,t=this.a
if(t.c.d!=="cf88")return!1
w=t.e
t=J.cT(w)
v=t.mw(w,new D.cAh(this))
u=t.mw(w,new D.cAi())
return v>=0&&u>=0&&v>u},
gGT(){var w=this.a.c,v=this.gZq()?"adct:":""
return"narracao-artigo:"+w.r+":"+v+this.gcB().a},
gP9(){return"pilula-artigo:"+this.a.c.r+":"+this.gcB().a},
aHX(){var w,v=this,u=$.cB(),t=u.gf_(),s=!1
if(!v.gmi())if(t!=null){w=t.a
w=w===v.gGT()||w===v.gP9()
s=w}if(s===v.id)return
v.id=s
if(s)u.Uh()
else u.E4()},
atR(){var w,v,u,t,s,r,q,p,o=this
if(o.c==null)return
o.aHX()
w=$.cB()
v=w.gf_()
if(v==null||v.a!==o.gGT()){if(o.go!==-1)o.l(new D.cA_(o))
return}u=w.at
t=u==null?null:C.m.ai(u.a,1000)
if(t==null)t=0
s=t>0?C.m.ai(w.as.a,1000)/t:0
u=o.gcB()
r=C.m.ai(w.as.a,1000)
q=o.k2
p=D.exl(u.c,s,o.dx,r/1000,q)
if(p===o.go)return
o.l(new D.cA0(o,p))
if(w.r&&o.w==="Artigo")$.aM.p1$.push(new D.cA1(o))},
Yi(){var w=0,v=B.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$Yi=B.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)A:switch(w){case 0:d=r.k2.length
if(d!==0){w=1
break}t=4
d=r.a.c
j=d.r
i=B.W("_.*$",!0,!1,!1,!1)
h=B.e1([j.toLowerCase(),d.d.toLowerCase(),d.e.toLowerCase(),B.aa(j.toLowerCase(),i,"")],x.N)
h.H(0,"")
q=h
d=$.bb().b
d===$&&B.f()
d=d.a1("narracoes_artigos").aI(0,"word_timings, artigo_numero, tabela_nome")
j=q
j=B.G(j,B.N(j).c)
w=7
return B.b(d.jJ("tabela_nome",j).bR(60),$async$Yi)
case 7:p=a2
o=new D.cA5()
for(d=J.aj(p),j=x.f;d.q();){n=d.gC(d)
if(!j.b(n))continue
i=J.x(n,"artigo_numero")
i=o.$1(B.n(i==null?"":i))
g=r.d
if(g===$)g=r.d=r.a.d
if(!J.z(i,o.$1(g.a)))continue
m=J.x(n,"word_timings")
if(x.j.b(m)&&J.ct(m)){l=B.a([],x.a)
for(d=J.aj(m);d.q();){k=d.gC(d)
if(j.b(k)){i=B.cc(J.x(k,"start"))
if(i==null)i=null
if(i==null)i=0
f=B.cc(J.x(k,"end"))
if(f==null)f=null
if(f==null)f=0
J.bc(l,new B.aNr(f,i))}}r.k2=l
r.atR()}w=1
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
return B.k($async$Yi,v)},
p(){var w=this,v=$.cB()
v.V(0,w.gatQ())
if(w.id){w.id=!1
v.E4()}w.db.hE()
w.fy.p()
w.a7()},
FB(d){return this.b8c(d)},
b8c(d){var w=0,v=B.l(x.H),u=this,t
var $async$FB=B.h(function(e,f){if(e===1)return B.i(f,v)
for(;;)switch(w){case 0:t=C.l.Z(u.f+d,9,23)
u.l(new D.czN(u,t))
w=3
return B.b(B.bk(),$async$FB)
case 3:w=2
return B.b(f.aQ("Double","fonte_leitura",t),$async$FB)
case 2:return B.j(null,v)}})
return B.k($async$FB,v)},
gacc(){return"anotacao_"+this.a.c.r+"_"+this.gcB().a},
gmi(){var w=this.a.c
return AC.dsv(w.d,w.e,w.r)},
gazy(){return this.a.c.e.toUpperCase()==="CP"&&A.ajj.U(0,L.aX0(this.gcB().a))},
gaek(){var w,v,u,t=this
if(!t.gmi()&&t.dy){w=t.a.c
v=t.gcB()
u=t.gcB()
u=D.ezC(t.dx,v.a,w.e,u.c)
w=u}else w=A.aas
return w},
FF(){var w=0,v=B.l(x.H),u=this,t,s,r
var $async$FF=B.h(function(d,e){if(d===1)return B.i(e,v)
for(;;)switch(w){case 0:r=!u.dy
u.l(new D.czO(u,r))
w=r&&u.ay?2:3
break
case 2:w=4
return B.b(u.db.hE(),$async$FF)
case 4:if(u.c!=null)u.l(new D.czP(u))
case 3:w=6
return B.b(B.bk(),$async$FF)
case 6:w=5
return B.b(e.aQ("Bool","grifo_pronto_ativo",r),$async$FF)
case 5:t=u.c
if(t!=null){s=r?"Grifo pronto ativado. A quantidade fica no Grifar, embaixo.":"Grifo pronto desativado. Seus grifos continuam salvos."
t.X(x.q).f.ap(B.c6(null,null,null,null,null,C.r,null,B.d(s,null,null,null,null,null,null,null,null,null),null,C.a3,null,null,null,null,null,null,null,null,null,null))}return B.j(null,v)}})
return B.k($async$FF,v)},
ga0U(){var w,v,u,t,s=this
if(s.a.c.e!=="CP")return null
for(w=0;w<7;++w){v=A.acN[w]
u=B.eT(v.a)
t=s.d
if(u===B.eT((t===$?s.d=s.a.d:t).a))return v}return null},
a0(){var w=this
w.a6()
$.cB().af(0,w.gatQ())
w.aHX()
w.fy.af(0,new D.cAJ(w))
w.o4()},
Yf(){var w=0,v=B.l(x.H),u,t=this,s,r
var $async$Yf=B.h(function(d,e){if(d===1)return B.i(e,v)
for(;;)switch(w){case 0:if(t.gmi()){t.x=null
t.y=!1
w=1
break}s=t.a.c
w=3
return B.b(D.dFJ(t.gcB().a,t.gZq(),s.d),$async$Yf)
case 3:r=e
if(t.c==null){w=1
break}t.l(new D.cA4(t,r))
case 1:return B.j(u,v)}})
return B.k($async$Yf,v)},
o4(){var w=0,v=B.l(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i
var $async$o4=B.h(function(d,e){if(d===1)return B.i(e,v)
for(;;)switch(w){case 0:if(!t.gmi())D.aon(t.a.c.d).b5(new D.cA8(t),x.H)
t.Yf()
w=3
return B.b(Aj.UQ(),$async$o4)
case 3:s=e
w=4
return B.b(B.bk(),$async$o4)
case 4:r=e
if(t.c==null){w=1
break}t.l(new D.cA9(t,s,r))
w=5
return B.b(D.dpI(t.a.c,t.gcB()),$async$o4)
case 5:q=e
w=6
return B.b(D.dpJ(t.a.c,t.gcB()),$async$o4)
case 6:p=e
if(t.c!=null)o=q!=null||p!=null
else o=!1
if(o)t.l(new D.cAa(t,q,p))
w=7
return B.b(D.duy(t.a.c,t.gcB()),$async$o4)
case 7:n=e
w=t.c!=null&&n!=null?8:9
break
case 8:o=J.R(n)
w=o.gae(n)&&J.ct(t.Q)?10:12
break
case 10:w=13
return B.b(D.a28(t.a.c,t.gcB(),t.Q),$async$o4)
case 13:w=11
break
case 12:t.l(new D.cAb(t,n))
m=t.a.c
l=t.gcB()
k=B.a([],x.X)
for(j=o.gR(n);j.q();)k.push(j.gC(j).anu())
w=14
return B.b(r.aQ("String","grifos_trechos_"+m.r+"_"+l.a,C.X.bp(k,null)),$async$o4)
case 14:w=15
return B.b(r.aQ("Bool","grifo_"+t.a.c.r+"_"+t.gcB().a,o.gbt(n)),$async$o4)
case 15:case 11:case 9:w=16
return B.b(D.duk(t.a.c,t.gcB()),$async$o4)
case 16:i=e
w=t.c!=null&&i!=null&&i.length!==0?17:18
break
case 17:t.l(new D.cAc(t,i))
w=19
return B.b(r.aQ("String",t.gacc(),i),$async$o4)
case 19:case 18:case 1:return B.j(u,v)}})
return B.k($async$o4,v)},
NY(d,e){return this.bh7(d,e)},
bh7(d,e){var w=0,v=B.l(x.H),u=this,t
var $async$NY=B.h(function(f,g){if(f===1)return B.i(g,v)
for(;;)switch(w){case 0:w=2
return B.b(B.no(new B.m7(d)),$async$NY)
case 2:t=u.c
if(t!=null)t.X(x.q).f.ap(B.c6(null,null,null,null,null,C.r,null,B.d(e,null,null,null,null,null,null,null,null,null),null,C.a3,null,null,null,null,null,null,null,null,null,null))
return B.j(null,v)}})
return B.k($async$NY,v)},
Bf(){var w=0,v=B.l(x.H),u,t=this,s,r,q
var $async$Bf=B.h(function(d,e){if(d===1)return B.i(e,v)
for(;;)switch(w){case 0:r=t.r
q=new B.cR(new B.en(r,C.dJ,C.cs),$.aF())
r=t.c
r.toString
w=3
return B.b(B.d6(null,null,new D.cAf(t,q),null,r,!0,!0,!0,null,null,!1,!1,x.y),$async$Bf)
case 3:if(e!==!0){w=1
break}w=5
return B.b(B.bk(),$async$Bf)
case 5:w=4
return B.b(e.aQ("String",t.gacc(),C.b.u(q.a.a)),$async$Bf)
case 4:w=6
return B.b(D.aXb(t.a.c,t.gcB(),C.b.u(q.a.a)),$async$Bf)
case 6:s=e
if(t.c==null){w=1
break}t.l(new D.cAg(t,q))
if(C.b.u(q.a.a).length===0)r="Anota\xe7\xe3o apagada."
else r=s?"Anota\xe7\xe3o salva na sua conta.":"Anota\xe7\xe3o salva neste aparelho."
t.c.X(x.q).f.ap(B.c6(null,null,null,null,null,C.r,null,B.d(r,null,null,null,null,null,null,null,null,null),null,C.a3,null,null,null,null,null,null,null,null,null,null))
case 1:return B.j(u,v)}})
return B.k($async$Bf,v)},
nW(d,e,f,g,h){var w=null,v=B.p(16),u=B.p(16),t=B.p(16),s=B.ab(C.f.j(0.07),1),r=x.p
return B.aR(!1,C.D,!0,v,B.au(!1,u,!0,B.q(w,B.K(B.a([B.al(d,g,w,w,w,24),C.eg,B.Z(B.w(B.a([B.d(e,w,1,C.v,w,w,M.at8,w,w,w),C.aK,B.d(f,w,1,C.v,w,w,B.ad(w,w,C.f.j(0.6),w,w,w,w,w,w,w,w,12.5,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],r),C.n,w,C.ak,C.e,0,C.i),1),B.al(BJ.uJ,C.f.j(0.35),w,w,w,20)],r),C.j,w,C.d,C.e,0,w,w),C.h,w,w,new B.u(w,w,s,t,w,w,C.k),w,72,w,w,C.cn,w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,h,w,w,w,w,w,w,w),C.h,C.w,0,w,w,w,w,w,C.O)},
b6m(){var w,v,u=this,t=null
if(u.gmi())return
w=u.ga0U()
v=u.c
v.toString
B.d6(C.H,t,new D.czm(u,w),t,v,!0,!0,!0,t,t,!0,!1,x.H)},
b6Q(){var w,v,u,t=this,s=null
if(t.gmi())return
w=t.gcB()
v=B.W("Art\\.?",!1,!1,!1,!1)
w=B.aa(w.a,v,"")
u=B.bg(C.b.u(B.aa(w,"\xba","")),s)
w=t.a.c
if((w.e==="CP"||w.d==="cp"||w.r==="CP_CODIGO_PENAL")&&u!=null&&u>=1&&u<=5){w=t.c
w.toString
v=B.bs(new D.czL(u),s,x.z)
B.ai(w,!1).aq(v)
return}w=t.c
w.toString
B.d6(C.H,s,new D.czM(t),s,w,!0,!0,!0,s,s,!0,!1,x.H)},
bB2(){var w,v,u,t,s,r,q,p,o,n=this,m=null
if(n.gmi())return
w=$.cB()
v=w.gf_()
if(v!=null){u=v.a
u=u===n.gGT()||u===n.gP9()}else u=!1
if(u){w.l8()
return}u=n.gcB()
t=n.a.c
s=n.gcB()
r=D.ezD(n.gZq(),t.d,u.e,s.a,t.r)
if(r!=null){if(n.w!=="Artigo")n.l(new D.cAm(n))
n.Yi()
u=n.gGT()
t=n.gcB()
s=n.a.c
w.m1(B.a([AB.rb(m,m,m,C.o,BV.fh,m,m,!1,m,m,C.eq,u,m,m,N.oC(n.gcB().a),"Narra\xe7\xe3o do artigo \xb7 "+s.e,C.eN,t.a+" \xb7 "+s.a,C.f0,m,r)],x.A))
return}q=n.ga0U()
if(q==null)n.c.X(x.q).f.ap(B.c6(m,m,m,m,m,C.r,m,B.d("Narra\xe7\xe3o deste artigo ainda n\xe3o est\xe1 no acervo.",m,m,m,m,m,m,m,m,m),m,C.a3,m,m,m,m,m,m,m,m,m,m))
else{u=n.gP9()
t=q.a
s=q.b
p=n.a.c
o=q.c
w.m1(B.a([AB.rb(m,m,m,C.o,B.a([new AD.aq(q.d,q.e)],x.d),m,m,!1,m,m,BD.eZ,u,m,m,m,"P\xedlula do artigo \xb7 "+p.a,C.eN,t+" \xb7 "+s,C.f0,m,o)],x.A))}},
t0(d,e,f){return this.bH5(d,e,f)},
QS(d,e){return this.t0(d,e,!0)},
bH5(d,e,f){var w=0,v=B.l(x.y),u,t=this,s,r,q,p,o,n,m
var $async$t0=B.h(function(g,h){if(g===1)return B.i(h,v)
for(;;)switch(w){case 0:w=3
return B.b(B.bk(),$async$t0)
case 3:p=h
o=t.a.c
n=t.gcB()
m=B.a([],x.X)
for(s=d.length,r=0;r<d.length;d.length===s||(0,B.J)(d),++r)m.push(d[r].anu())
w=4
return B.b(p.aQ("String","grifos_trechos_"+o.r+"_"+n.a,C.X.bp(m,null)),$async$t0)
case 4:w=5
return B.b(p.aQ("Bool","grifo_"+t.a.c.r+"_"+t.gcB().a,d.length!==0),$async$t0)
case 5:if(t.c==null){u=!1
w=1
break}t.l(new D.cAo(t,d))
w=6
return B.b(D.a28(t.a.c,t.gcB(),d),$async$t0)
case 6:q=h
o=t.c
if(o==null){u=q
w=1
break}if(f){n=q?e+" na sua conta.":e+" neste aparelho."
o.X(x.q).f.ap(B.c6(null,null,null,null,null,C.r,null,B.d(n,null,null,null,null,null,null,null,null,null),null,C.a3,null,null,null,null,null,null,null,null,null,null))}u=q
w=1
break
case 1:return B.j(u,v)}})
return B.k($async$t0,v)},
bxB(d,e){return d.a===e.a&&d.b===e.b&&d.c===e.c},
agx(d){var w,v,u,t,s,r
for(w=J.aj(this.Q),v=d.a,u=d.c,t=d.b;w.q();){s=w.gC(w)
r=!1
if(s.a===v)if(s.b<u)if(t<s.c)r=s.r.length!==0||s.w.length!==0
if(r)return d.bSc(s.r,s.w)}return d},
ux(d){return this.b6o(d)},
b6o(d){var w=0,v=B.l(x.H),u,t=this,s,r,q,p,o,n,m
var $async$ux=B.h(function(e,f){if(e===1)return B.i(f,v)
for(;;)switch(w){case 0:m=t.c
m.toString
w=3
return B.b(D.es9(m,d),$async$ux)
case 3:s=f
if(t.c==null||s==null){w=1
break}w=s.a===A.U4?4:5
break
case 4:m=J.cm(t.Q,new D.czn(t,s))
m=B.G(m,m.$ti.i("M.E"))
w=6
return B.b(t.QS(m,"Grifo removido"),$async$ux)
case 6:w=1
break
case 5:t.l(new D.czo(t,s))
m=B.a([],x.Z)
for(r=J.aj(t.Q),q=s.b,p=q.b,o=q.c;r.q();){n=r.gC(r)
m.push(n.a===q.a&&n.b===p&&n.c===o?q:n)}w=7
return B.b(t.QS(m,q.r.length===0&&q.w.length===0?"Grifo salvo":"Anota\xe7\xe3o do grifo salva"),$async$ux)
case 7:case 1:return B.j(u,v)}})
return B.k($async$ux,v)},
afL(d){var w,v,u=B.a([],x.Z)
for(w=J.aj(this.Q);w.q();){v=w.gC(w)
if(!C.c.aT(d,new D.cAk(v)))u.push(v)}C.c.v(u,d)
C.c.by(u,new D.cAl())
return u},
FJ(d,e){return this.b9G(d,e)},
b9F(d){return this.FJ(d,!0)},
b9G(d,e){var w=0,v=B.l(x.H),u,t=this,s,r,q
var $async$FJ=B.h(function(f,g){if(f===1)return B.i(g,v)
for(;;)switch(w){case 0:q=t.as
if(q==null||C.b.u(q.a[3]).length===0){w=1
break}s=q.a
r=t.agx(new D.kg(s[2],s[1],s[0],d,s[3],"manual","",C.u))
w=3
return B.b(t.t0(t.afL(B.a([r],x.Z)),"Trecho grifado",!1),$async$FJ)
case 3:w=t.c!=null&&e?4:5
break
case 4:w=6
return B.b(t.ux(r),$async$FJ)
case 6:case 5:case 1:return B.j(u,v)}})
return B.k($async$FJ,v)},
XD(d){return this.b9I(d)},
b9I(d){var w=0,v=B.l(x.H),u,t=this,s,r,q,p,o
var $async$XD=B.h(function(e,f){if(e===1)return B.i(f,v)
for(;;)switch(w){case 0:o=B.a([],x.Z)
for(s=d.length,r=0;r<d.length;d.length===s||(0,B.J)(d),++r){q=d[r].a
p=q[3]
if(C.b.u(p).length!==0)o.push(t.agx(new D.kg(q[2],q[1],q[0],t.CW,p,"manual","",C.u)))}if(o.length===0){w=1
break}w=3
return B.b(t.t0(t.afL(o),"Trecho grifado",!1),$async$XD)
case 3:case 1:return B.j(u,v)}})
return B.k($async$XD,v)},
FK(d,e){return this.b9J(d,e)},
b9J(d,e){var w=0,v=B.l(x.H),u=this,t,s,r,q,p,o
var $async$FK=B.h(function(f,g){if(f===1)return B.i(g,v)
for(;;)switch(w){case 0:o=B.a([],x.Z)
for(t=d.length,s=0;s<d.length;d.length===t||(0,B.J)(d),++s){r=d[s]
o.push(u.agx(new D.kg(r.a,r.b,r.c,e,r.e,"voz","",C.u)))}t=u.afL(o)
q=o.length===1
p=q?"Trecho grifado por voz":"Trechos grifados por voz"
w=2
return B.b(u.t0(t,p,!q),$async$FK)
case 2:w=u.c!=null&&o.length===1?3:4
break
case 3:w=5
return B.b(u.ux(C.c.gd2(o)),$async$FK)
case 5:case 4:return B.j(null,v)}})
return B.k($async$FK,v)},
b9s(d,e,f,g){var w,v,u=this,t=J.cm(u.Q,new D.cA2(d,e,f))
if(!t.gae(0)){u.ux(t.gP(0))
return}if(u.dy&&!u.at){w=u.gaek()
v=new B.Y(w,new D.cA3(d,e,f),B.a0(w).i("Y<1>"))
if(!v.gae(0)){w=u.c
w.toString
D.dVU(w,v.gP(0))
return}}if(!u.at)return
u.as=new B.aif([f,e,d,g])
u.FJ(u.CW,!1)},
FH(){var w=0,v=B.l(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$FH=B.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=r.ay?3:4
break
case 3:w=5
return B.b(r.db.hE(),$async$FH)
case 5:if(r.c!=null)r.l(new D.czT(r))
w=1
break
case 4:r.l(new D.czU(r))
t=7
w=10
return B.b(r.db.vq(new D.czV(r),new D.czW(r),new D.czX(r)),$async$FH)
case 10:t=2
w=9
break
case 7:t=6
n=s.pop()
o=B.a1(n)
if(o instanceof Au.Qm){q=o
if(r.c==null){w=1
break}r.l(new D.czY(r))
q.toString
r.c.X(x.q).f.ap(B.c6(null,null,null,null,null,C.r,null,B.d("Permiss\xe3o de microfone negada ou indispon\xedvel. Confira a permissao do microfone.",null,null,null,null,null,null,null,null,null),null,C.a3,null,null,null,null,null,null,null,null,null,null))}else{if(r.c==null){w=1
break}r.l(new D.czZ(r))
r.c.X(x.q).f.ap(B.c6(null,null,null,null,null,C.r,null,B.d("Reconhecimento de voz indisponivel neste aparelho ou navegador.",null,null,null,null,null,null,null,null,null),null,C.a3,null,null,null,null,null,null,null,null,null,null))}w=9
break
case 6:w=2
break
case 9:case 1:return B.j(u,v)
case 2:return B.i(s.at(-1),v)}})
return B.k($async$FH,v)},
bDt(d){var w,v=this,u=null,t=D.exs(v.gcB().c,d,v.dx),s=t.a
if(s.length===0){v.c.X(x.q).f.ap(B.c6(u,u,u,u,u,C.r,u,B.d("Nao consegui identificar o trecho. Fale o trecho como esta no artigo.",u,u,u,u,u,u,u,u,u),u,C.a3,u,u,u,u,u,u,u,u,u,u))
return}w=t.b
if(w==null)w=v.ch?v.CW:u
if(w==null){v.l(new D.cAn(v,t))
v.c.X(x.q).f.ap(B.c6(u,u,u,u,u,C.r,u,B.d("Entendi o trecho. Escolha a cor na barra do grifo.",u,u,u,u,u,u,u,u,u),u,C.a3,u,u,u,u,u,u,u,u,u,u))
return}v.FK(s,w)},
ayQ(){var w=this
if(w.ay)w.db.hE()
w.l(new D.cAj(w))},
b6q(){var w=this.gaek(),v=this.c
v.toString
B.d6(C.w,null,new D.czD(this,w,v),null,v,!0,!0,!0,B6.dp,null,!1,!1,x.H)},
A(a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=null,a2=a0.e.k(0,a0.a.c.a+"-"+a0.gcB().a),a3=a0.gaek(),a4=x.w,a5=B.af(a7,C.Z,a4).w,a6=a0.gmi()?"Artigo":a0.w
if(!a0.gmi())w=(a0.x!=null||L.dGc(a0.a.c.e,a0.gcB().a))&&A.dGK.k(0,a6)
else w=!1
v=B.cW(0,new B.ej(!0,B.aZ(B.fp(B.dS("assets/images/brasao-republica.webp",C.x,a1,480,a1,a1,a1,!1,C.b_,C.cE,!1,240,A.f2u,a1,a1,240),a1,0.07),a1,a1,a1),a1),a1)
u=B.q(a1,a1,C.h,a1,a1,new B.u(C.f.j(0.28),a1,a1,B.p(999),a1,a1,C.k),a1,4,a1,a1,a1,a1,a1,40)
t=a0.at&&!a0.ax?C.cX:C.fV
s=a2?C.cW:C.ca
s=B.aW(a1,a1,a1,a1,B.al(s,a2?C.d7:C.a8,a1,a1,a1,26),a1,a1,new D.cAw(a0),a1,a1,a1,"Favoritar",a1)
r=a0.dx
q=r?C.yk:C.yj
q=B.al(q,r?C.o:C.a8,a1,a1,a1,26)
r=r?"Ocultar reda\xe7\xf5es":"Mostrar reda\xe7\xf5es"
p=x.p
r=B.K(B.a([s,B.aW(a1,a1,a1,a1,q,a1,a1,new D.cAx(a0),a1,a1,a1,r,a1),C.bB,A.dIZ],p),C.j,a1,C.d,C.e,0,a1,a1)
q=B.a([B.Z(B.d(N.oC(a0.gcB().a),a1,a1,a1,a1,a1,A.dRw,a1,a1,a1),1)],p)
if(!a0.gmi()&&D.dZp(a0.a.c.e,a0.gcB().a))q.push(new D.avb(a0.dy,a0.gb8L(),a1))
else if(a0.a.c.w.length!==0){s=B.p(999)
o=B.p(999)
q.push(B.au(!1,s,!0,B.q(a1,A.dDC,C.h,a1,a1,new B.u(C.w,a1,B.ab(C.f.j(0.12),1),o,a1,a1,C.k),a1,a1,a1,a1,A.b1u,a1,a1,a1),a1,!0,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,new D.cAy(a0),a1,a1,a1,a1,a1,a1,a1))}s=B.a([new B.B(A.a_w,r,a1),new B.B(A.b39,B.K(q,C.j,a1,C.d,C.e,0,a1,a1),a1)],p)
if(!a0.gmi()){r=B.a([],p)
q=B.a(["Artigo","Ideia","Entenda","Exemplo"],x.s)
if(a0.gazy())q.push("F\xf3rmula")
else q.push("Pegadinhas")
o=q.length
n=0
for(;n<q.length;q.length===o||(0,B.J)(q),++n){m=q[n]
l=new B.ao(12,12)
k=a0.w===m
j=k?C.o:C.H
i=new B.ao(12,12)
k=k?C.f:C.a8
r.push(new B.B(AZ.Z4,B.au(!1,new B.az(l,l,l,l),!0,B.q(C.x,B.d(m,a1,a1,a1,a1,a1,new B.o(!0,k,a1,a1,a1,a1,14,C.a_,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1),a1,a1,a1),C.h,a1,a1,new B.u(j,a1,a1,new B.az(i,i,i,i),a1,a1,C.k),a1,a1,a1,a1,C.cn,a1,a1,a1),a1,!0,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,new D.cAA(a0,m),a1,a1,a1,a1,a1,a1,a1),a1))}s.push(B.q(a1,B.bv(!0,a1,r,a1,a1,C.eX,a1,a1,C.G,!1),C.h,a1,a1,A.aGr,a1,44,a1,C.xU,a1,a1,a1,a1))}r=w?0:20
q=w?0:20
o=a6==="Artigo"
if(o)l=a0.gmi()?104:140
else l=84
if(o){k=B.a([],p)
if(a0.gcB().b.length!==0)C.c.v(k,B.a([B.d(a0.gcB().b.toUpperCase(),a1,a1,a1,a1,a1,A.dPR,a1,a1,a1),C.ag,B.q(a1,a1,C.h,a1,a1,new B.u(a1,a1,a1,a1,a1,new B.b1(C.ac,C.aP,C.T,B.a([C.o.j(0.35),C.o.j(0.08),C.H],x.W),a1,a1),C.k),a1,1,a1,a1,a1,a1,a1,a1),BH.ll],p))
j=a0.gcB()
i=N.oC(a0.gcB().a)
h=a0.f
g=a0.dx
f=B.a([],x.Z)
for(e=a3.length,n=0;n<a3.length;a3.length===e||(0,B.J)(a3),++n)f.push(a3[n].b)
C.c.v(f,a0.Q)
e=a0.go
k.push(new D.abH(j.c,i,h+1,g,f,a0.at,a0.gb9r(),a0.CW,a0.gb9H(),e,a0.k1,a1))
j=a0.r
if(j.length!==0)C.c.v(k,B.a([C.bm,B.qZ(B.hw(!1,a1,a1,a1,!0,a1,a1,a1,!0,a1,a1,A.buJ,a1,a1,a1,a1,a1,a0.gayh(),!1,a1,a1,a1,a1,a1,B.d(j,a1,a1,a1,a1,a1,a1,a1,a1,a1),a1,A.avs,a1,a1),a1,a1,a1,a1)],p))
k=B.w(k,C.n,a1,C.d,C.e,0,C.i)}else if(a6==="F\xf3rmula"&&a0.gazy()){k=A.ajj.h(0,L.aX0(a0.gcB().a))
k.toString
k=new D.atY(k,a1)}else{k=a0.x
if(k!=null){j=a0.f
i=a0.a.c
i=new D.arK(k,a6,j+1,i.d,i.a,a0.gcB().a,a0.gZq(),a1)
k=i}else k=L.dGc(a0.a.c.e,a0.gcB().a)&&A.dFy.k(0,a6)?new D.arN(a0.gcB().a,a6,a0.f+1,a1):new D.a3h(a6,a0.y,a0.f+1,a1)}s.push(new B.B(new B.O(r,24,q,l),k,a1))
t=B.Z(B.bv(!0,a1,s,a0.fy,a1,C.W,t,a1,C.C,!1),1)
a4=B.af(a7,C.aV,a4).w.ax?C.a5:C.jp
if(o){s=B.ab(C.f.j(0.15),1)
r=B.p(32)
q=B.a([],p)
if(!a0.gmi()){l=B.Z(a0.abI("grade","Fun\xe7\xf5es",a0.gb6l()),1)
k=B.Z(a0.abI("alvo","Praticar",a0.gb6P()),1)
j=B.p(999)
i=$.cB()
C.c.v(q,B.a([l,k,B.Z(B.au(!1,j,!0,new B.ac(76,58,new B.aO(C.x,a1,C.a1,C.h,B.a([B.bj(a1,new B.q1(new D.cAB(a0),B.q(a1,A.aOA,C.h,a1,a1,new B.u(a1,a1,B.ab(C.w,4),a1,B.a([new B.bx(0,C.at,C.o.j(0.45),C.hT,20)],x.V),A.bVL,C.ad),a1,72,a1,a1,a1,a1,a1,72),i,a1),a1,a1,a1,a1,-34,a1),A.do4],p),a1),a1),a1,!0,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a0.gbB1(),a1,a1,a1,a1,a1,a1,a1),1)],p))}q.push(B.Z(a0.abI("nota","Anota\xe7\xf5es",a0.gayh()),1))
l=a0.at||J.ct(a0.Q)||a3.length!==0||a0.z.k(0,a0.gcB().a)
q.push(B.Z(a0.auN("pena","Grifar",a0.gasC(),l,J.at(a0.Q)+a3.length),1))
r=new B.B(C.Cp,new B.c_(C.x,a1,1,new B.bd(C.AQ,B.q(a1,B.cj(!0,B.K(q,C.dQ,a1,C.d,C.e,0,a1,a1),C.W,!1),C.h,a1,a1,new B.u(C.n_,a1,s,r,C.OQ,a1,C.k),a1,a1,A.f1y,a1,C.dG,a1,a1,a1),a1),a1),a1)
s=r}else s=A.dJw
a4=B.w(B.a([C.y,u,t,B.yV(C.b8,s,C.r,C.aN,a4,a1)],p),C.j,a1,C.d,C.e,0,C.i)
s=C.o.j(0.45)
s=B.bj(a1,B.bB(a1,!0,a1,B.aR(!1,C.D,!0,a1,B.au(!1,a1,!0,A.dJR,C.au,!0,a1,a1,a1,a1,A.f3u,a1,a1,a1,a1,a1,a1,new D.cAC(a7),a1,a1,a1,a1,a1,a1,a1),C.h,C.o,8,a1,s,C.au,a1,a1,C.O),!1,a1,a1,a1,!1,a1,!1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,"Fechar artigo",a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,C.aa,a1),a1,a1,a1,16,24,a1)
u=o?104:20
u=B.bj(u,new B.q1(new D.cAD(a0),a1,$.cB(),a1),a1,a1,0,0,a1,a1)
if(o)t=!a0.gmi()&&a0.go>=0?188:108
else t=24
r=B.a([],p)
if(a0.fx){q=C.bU.j(0.55)
C.c.v(r,B.a([B.aR(!1,C.D,!0,a1,B.aW(a1,a1,a1,a1,A.bpP,a1,a1,new D.cAE(a0),a1,a1,a1,"Voltar ao topo",a1),C.h,C.w,6,a1,a1,new B.fE(0,new B.ar(q,1,C.A,-1)),a1,a1,C.O),C.Y],p))}if(a0.fr){q=B.p(18)
l=B.ab(C.f.j(0.12),1)
C.c.v(r,B.a([B.q(a1,B.w(B.a([B.aW(a1,a1,a1,a1,A.bsH,a1,A.f1q,new D.cAF(a0),a1,a1,a1,"Aumentar fonte",a1),B.d(""+C.l.ab(a0.f+1)+"px",a1,a1,a1,a1,a1,An.nJ,a1,a1,a1),B.aW(a1,a1,a1,a1,A.bn3,a1,A.f5B,new D.cAG(a0),a1,a1,a1,"Diminuir fonte",a1)],p),C.j,a1,C.d,C.J,0,C.i),C.h,a1,a1,new B.u(C.w,a1,l,q,AW.a7x,a1,C.k),a1,a1,a1,a1,Bn.LD,a1,a1,a1),C.Y],p))}q=C.o.j(0.5)
r.push(B.bB(a1,!0,a1,B.aR(!1,C.D,!0,a1,B.au(!1,a1,!0,A.dJt,C.au,!0,a1,a1,a1,a1,A.f5f,a1,a1,a1,a1,a1,a1,new D.cAH(a0),a1,a1,a1,a1,a1,a1,a1),C.h,C.o,8,a1,q,C.au,a1,a1,C.O),!1,a1,a1,a1,!1,a1,!1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,"Aumentar a fonte do texto",a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,C.aa,a1))
r=B.a([v,a4,s,u,B.bj(t,B.w(r,C.dQ,a1,C.d,C.J,0,C.i),a1,a1,a1,16,a1,a1)],p)
if(a0.at&&o){a4=B.p(22)
v=B.p(22)
u=B.ab(C.an.j(0.55),1)
t=a0.ax
s=B.al(t?Av.oH:C.oJ,C.an,a1,a1,a1,20)
if(a0.cy.length!==0)t="Entendi o trecho. Escolha a cor."
else if(t)t=a0.ay?"Ouvindo... fale o trecho e a cor.":"Toque no microfone e fale o trecho."
else t="Canetinha ativa: passe o dedo sobre o trecho. Toque num grifo para anotar. Feche para rolar."
t=B.a([B.K(B.a([s,C.Q,B.Z(B.d(t,a1,a1,a1,a1,a1,C.H4,a1,a1,a1),1),B.aW(a1,a1,a1,a1,AH.Nn,a1,a1,a0.gblt(),a1,a1,a1,"Fechar grifo",a1)],p),C.j,a1,C.d,C.e,0,a1,a1)],p)
if(a0.ay)t.push(A.daZ)
s=a0.cx
if(s.length!==0)t.push(new B.B(C.bY,B.d('"'+s+'"',a1,2,C.v,a1,a1,C.lr,a1,a1,a1),a1))
s=B.a([],p)
for(q=A.mq.gbP(A.mq),q=q.gR(q),p=x.O;q.q();){o=q.gC(q)
l=o.a
k=o.b.j(0.95)
j=a0.CW===l?C.f:C.f.j(0.35)
i=a0.CW===l
d=new B.ar(j,i?3:1,C.A,-1)
j=i?A.bsY:a1
s.push(new B.B(C.cJ,B.au(!1,a1,!0,B.q(a1,j,C.h,a1,a1,new B.u(k,a1,new B.bi(d,d,d,d),a1,a1,a1,C.ad),a1,36,a1,a1,a1,a1,a1,36),C.au,!0,a1,a1,a1,a1,new B.F("grifo-cor-"+l,p),a1,a1,a1,a1,a1,a1,new D.cAz(a0,o),a1,a1,a1,a1,a1,a1,a1),a1))}s.push(C.bB)
q=a0.ay
p=q?"Parar de ouvir":"Grifar por voz"
o=q?A.bl_:Av.oH
s.push(B.aW(a1,a1,a1,a1,B.al(o,q?C.cx:C.an,a1,a1,a1,a1),a1,a1,a0.gb8W(),a1,a1,a1,p,a1))
if(J.ct(a0.Q))s.push(B.aW(a1,a1,a1,a1,A.a2y,a1,a1,a0.gasC(),a1,a1,a1,"Apagar grifos",a1))
t.push(B.K(s,C.j,a1,C.d,C.e,0,a1,a1))
r.push(B.bj(104,B.aR(!1,C.D,!0,a4,B.q(a1,B.w(t,C.n,a1,C.d,C.J,0,C.i),C.h,a1,a1,new B.u(a1,a1,u,v,a1,a1,C.k),a1,a1,a1,a1,C.Zv,a1,a1,a1),C.h,C.w,12,a1,a1,a1,a1,a1,C.O),a1,a1,12,12,a1,a1))}return new B.c_(C.b8,a1,a1,B.aR(!1,C.D,!0,C.jf,new B.ac(a1,a5.a.b*0.9,new B.aO(C.U,a1,C.a1,C.h,r,a1),a1),C.V,C.w,0,a1,a1,a1,a1,a1,C.O),a1)},
auN(d,e,f,g,h){var w,v,u=null,t=B.p(16),s=g?C.o:C.f.j(0.92),r=x.p
s=B.a([new D.a6q(d,28,s,u)],r)
if(h>0){w=B.p(999)
v=B.ab(C.w,2)
s.push(B.bj(u,B.q(C.x,B.d(""+h,u,u,u,u,u,A.e3a,u,u,u),C.h,u,A.aG_,new B.u(C.bo,u,v,w,u,u,C.k),u,u,A.f1T,u,Ai.a_p,u,u,u),u,u,u,-11,-7,u))}return B.au(!1,t,!0,new B.B(Bq.k6,B.w(B.a([new B.aO(C.U,u,C.a1,C.h,s,u),C.al,B.d(e,u,1,u,u,u,B.ad(u,u,g?C.o:C.f.j(0.86),u,u,u,u,u,u,u,u,11,u,u,C.aI,u,1.1,!0,u,u,u,u,u,u,u,u),u,u,u)],r),C.j,u,C.d,C.J,0,C.i),u),u,!0,u,u,u,u,u,u,u,u,u,u,u,f,u,u,u,u,u,u,u)},
abI(d,e,f){return this.auN(d,e,f,!1,0)}}
D.Po.prototype={
M(){return new D.aR7()}}
D.aR7.prototype={
ga0U(){var w,v,u=this.a
if(u.c.e!=="CP")return null
for(w=0;w<7;++w){v=A.acN[w]
if(v.a===u.d.a)return v}return null},
Y0(d,e,f){var w=null,v=x.p
return B.qZ(new B.B(C.ae,B.w(B.a([B.K(B.a([B.al(f,C.o,w,w,w,22),C.Q,B.Z(B.d(d,w,w,w,w,w,BG.auQ,w,w,w),1)],v),C.j,w,C.d,C.e,0,w,w),C.Y,F.jU(e,w,w,A.dPl,w)],v),C.n,w,C.d,C.e,0,C.i),w),w,w,w,w)},
A(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.ga0U(),l=o.a
l=A2.fJ(n,n,n,n,n,n,n,n,n,n,B.d(l.c.a+" \xb7 "+l.d.a,n,n,n,n,n,n,n,n,n),n)
w=B.a([B.dY(o.a.c.y,-0.15),B.dY(o.a.c.y,-0.62)],x.W)
v=B.d(o.a.d.a,n,n,n,n,n,B.ad(n,n,C.f.j(0.85),n,n,n,n,n,n,n,n,n,n,n,C.I,n,n,!0,n,1,n,n,n,n,n,n),n,n,n)
u=o.a
t=u.d.b
s=x.p
t=B.a([v,C.N,B.d(t.length===0?u.c.a:t,n,n,n,n,n,AT.ata,n,n,n),C.N,B.d("Aula do artigo, um exemplo s\xf3 e artigo na \xedntegra.",n,n,n,n,n,B.ad(n,n,C.f.j(0.9),n,n,n,n,n,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)],s)
v=m==null
if(!v)C.c.v(t,B.a([G.bH,A5.d3(AG.m8,n,A.e84,new D.cEE(o,d,m),B.bW(C.f,n,n,n,n,C.o,n,n,n,n,n,n,n,n))],s))
w=B.q(n,B.w(t,C.n,n,C.d,C.e,0,C.i),C.h,n,n,new B.u(n,n,n,C.e4,n,new B.b1(C.aX,C.ba,C.T,w,n,n),C.k),n,n,n,n,A.b24,n,n,1/0)
u=v?n:m.d
u=o.Y0("O que este artigo quer dizer?",u==null?"Leia o texto da lei e veja, em linguagem simples, o que ele manda, pro\xedbe ou permite.":u,C.qF)
t=o.Y0("Artigo na \xedntegra",o.a.d.c,C.b6)
v=v?n:m.e
v=o.Y0("Explicando para leigo",v==null?"A regra est\xe1 no texto acima. Guarde quem \xe9 atingido, qual conduta importa e qual consequ\xeancia a lei prev\xea.":v,C.kU)
r=o.a
q=r.d
r=r.c
p=q.b
if(p.length===0)p=q.c
return B.bP(l,n,B.bv(!0,n,B.a([w,new B.B(By.h0,B.w(B.a([u,C.ag,t,C.ag,v,C.ag,o.Y0("Recapitulando",q.a+" do "+r.a+": "+p+". Volte ao texto sempre que bater a d\xfavida.",C.da)],s),C.j,n,C.d,C.e,0,C.i),n)],s),n,n,C.W,C.fV,n,C.C,!1),n,n,n)}}
D.atY.prototype={
A(d){var w=this.c
return new A6.a61(w.a,w.b,w.c,"","Equa\xe7\xe3o do Artigo",A.f73)}}
D.mn.prototype={
glM(){var w,v,u,t=this.e
if(t<=0)return""
w=C.m.ai(t,3600)
v=C.m.ai(C.m.a2(t,3600),60)
u=C.m.a2(t,60)
if(w>0)return""+w+":"+C.b.aR(C.m.n(v),2,"0")+":"+C.b.aR(C.m.n(u),2,"0")
return""+v+":"+C.b.aR(C.m.n(u),2,"0")},
aC(){var w=this,v=w.f
v=v==null?null:v.cc()
return B.a4(["videoId",w.a,"titulo",w.b,"canal",w.c,"thumb",w.d,"duracaoSegundos",w.e,"publicadoEm",v,"visualizacoes",w.r],x.N,x.z)}}
D.OG.prototype={}
D.ach.prototype={
n(d){return y.l},
$ibr:1}
D.PZ.prototype={
M(){return new D.aRY()}}
D.aRY.prototype={
gbKD(){var w,v=D.ao2(this.a.f)
if(v.length!==0)return v
w=D.ao2(this.a.r)
return w.length!==0?w:"Tema deste artigo"},
a0(){this.a6()
this.bNF()
var w=this.a
A9.yG("videoaula_artigo",w.d+":"+w.e,0)},
Cu(d){return this.bdT(d)},
bNF(){return this.Cu(!1)},
bdT(d){var w=0,v=B.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g
var $async$Cu=B.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:h=++r.r
r.l(new D.dem(r))
t=4
n=r.a
m=n.c
l=n.d
k=n.e
j=n.f
j=D.KS(n.r,d,m,k,l,n.w,j)
w=7
return B.b(j,$async$Cu)
case 7:q=f
if(r.c==null||!J.z(h,r.r)){w=1
break}r.l(new D.den(r,q))
t=2
w=6
break
case 4:t=3
g=s.pop()
p=B.a1(g)
o=B.an(g)
if(r.c==null||!J.z(h,r.r)){w=1
break}r.l(new D.deo(r,p))
w=6
break
case 3:w=2
break
case 6:case 1:return B.j(u,v)
case 2:return B.i(s.at(-1),v)}})
return B.k($async$Cu,v)},
baa(d){var w,v
A9.yG("videoaula_artigo_assistir",d.a,0)
w=this.c
w.toString
v=B.bs(new D.dej(d),null,x.H)
B.ai(w,!1).aq(v)},
aKG(d,e){var w=null,v=B.p(999),u=B.ab(Ah.en,1)
return B.q(w,B.K(B.a([B.al(d,C.bU,w,w,w,16),C.aQ,B.d(e,w,w,w,w,w,A.dQE,w,w,w)],x.p),C.j,w,C.d,C.J,0,w,w),C.h,w,w,new B.u(C.w,w,u,v,w,w,C.k),w,w,w,w,AJ.L9,w,w,w)},
bdD(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=B.a([],x.s),l=d.c
if(l.length!==0)m.push(l)
if(d.glM().length!==0)m.push(d.glM())
l=d.f
if(l!=null)m.push(""+B.dd(l))
w=C.c.a3(m," \xb7 ")
m=""+(e+1)
l=d.b
v=B.p(20)
u=d.a
t=B.p(20)
s=B.ab(Ah.en,1)
r=d.d
r=r.length!==0?r:"https://i.ytimg.com/vi/"+u+"/hqdefault.jpg"
r=B.hv(r,C.x,720,new D.dek(),C.b0,!1,n,n,n,n,n,C.cc,n)
q=B.aZ(B.q(n,A.brM,C.h,n,n,C.fp,n,58,n,n,n,n,n,58),n,n,n)
p=B.p(999)
o=x.p
p=B.a([r,A.aVH,q,B.bj(n,B.q(n,B.d("Op\xe7\xe3o "+m,n,n,n,n,n,An.nJ,n,n,n),C.h,n,n,new B.u(A.aQo,n,n,p,n,n,C.k),n,n,n,n,A.LF,n,n,n),n,n,12,n,12,n)],o)
q=B.a([B.d(l,n,3,C.v,n,n,A.auM,n,n,n)],o)
if(w.length!==0)C.c.v(q,B.a([C.dW,B.d(w,n,2,C.v,n,n,A.e0G,n,n,n)],o))
q.push(C.ag)
q.push(A.dDL)
return B.bB(n,!0,n,B.aR(!1,C.D,!0,v,B.au(!1,n,!0,B.q(n,B.w(B.a([new Aw.iL(1.7777777777777777,new B.aO(C.U,n,C.c6,C.r,p,n),n),new B.B(Bu.qr,B.w(q,C.n,n,C.d,C.e,0,C.i),n)],o),C.n,n,C.d,C.e,0,C.i),C.h,n,n,new B.u(n,n,s,t,n,n,C.k),n,n,n,n,n,n,n,n),n,!0,n,n,n,n,new B.F("videoaula-artigo-"+u,x.O),n,n,n,n,n,n,new D.del(this,d),n,n,n,n,n,n,n),C.V,C.w,0,n,n,n,n,n,C.O),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,n,n,"Assistir videoaula "+m+": "+l,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,C.aa,n)},
bky(){var w=null
return new B.B(A.b0H,B.w(B.a([A.boI,C.L,B.d(this.e instanceof D.ach?y.l:"N\xe3o consegui buscar as videoaulas agora. Confira a conex\xe3o e tente de novo.",w,w,w,w,w,A.dSM,C.K,w,w),G.bH,A5.d3(Ay.iR,A.f3T,C.cV,new D.dep(this),B.bW(C.o,w,w,w,w,C.f,w,w,A.b2O,w,w,w,w,w))],x.p),C.j,w,C.d,C.e,0,C.i),w)},
A(d){var w,v,u,t,s=this,r=null,q=s.d,p=x.p,o=A2.fJ(B.a([B.aW(r,r,r,r,Ay.iR,r,r,s.f?r:new D.deq(s),r,r,r,"Atualizar videoaulas",r)],p),C.R,r,r,0,C.f,r,r,r,r,A.eee,r),n=s.a
n=B.a([B.d(n.e+" \xb7 "+n.c,r,r,r,r,r,A.dVY,r,r,r),C.al,B.d(s.gbKD(),r,r,r,r,r,A.dT_,r,r,r),C.N,A.edP],p)
w=q!=null
if(w){v=q.c==="youtube_api"
u=v?A.N3:A.bmq
u=B.a([C.ag,B.cs(C.aA,B.a([s.aKG(u,v?"Busca no YouTube":"Cat\xe1logo de Videoaulas"),s.aKG(A.bkw,""+q.a.length+" op\xe7\xf5es")],p),C.aM,r,8,8)],p)
v=q.d
if(v.length!==0)C.c.v(u,B.a([C.Y,B.d(v,r,r,r,r,r,A.e1q,r,r,r)],p))
C.c.v(n,u)}n=B.a([B.w(n,C.n,r,C.d,C.e,0,C.i),K.cT],p)
if(s.f)n.push(A.daM)
else if(s.e!=null)n.push(s.bky())
else if(w)for(w=q.a,t=0;t<w.length;++t){v=B.a([s.bdD(w[t],t)],p)
if(t<w.length-1)v.push(C.L)
C.c.v(n,v)}return B.bP(o,C.R,B.cj(!0,B.aZ(new B.bd(C.o1,Ba.X4(B.bv(!0,r,n,r,r,A.b1I,C.fV,r,C.C,!1),C.o,new D.der(s)),r),r,r,r),C.W,!1),r,r,A.f1D)}}
D.caq.prototype={
gBD(){var w,v=this,u=v.go
if(u===$){w=B.aC(v.fr)
v.go!==$&&B.ba()
u=v.go=w.ax}return u},
ghD(){var w,v,u,t=this,s=t.id
if(s===$){w=B.aC(t.fr)
t.id!==$&&B.ba()
s=t.id=w.ok}w=s.as
if(w==null)w=null
else{v=t.gBD()
u=v.rx
v=u==null?v.k3:u
v=w.cd(v)
w=v}return w},
gdf(d){return new B.bZ(new D.car(this),x.bc)},
gc_(d){return C.H},
gc8(){return C.H},
gvF(){var w=this.gBD(),v=w.rx
w=v==null?w.k3:v
return w},
gvN(){var w=this.gBD(),v=w.rx
w=v==null?w.k3:v
return w},
geK(){var w=this.gBD(),v=w.to
if(v==null){v=w.I
w=v==null?w.k3:v}else w=v
w=new B.ar(w,1,C.A,-1)
return w},
gi4(){var w=null,v=this.gBD(),u=v.rx
v=u==null?v.k3:u
return new B.hH(18,w,w,w,w,v,w,w,w)},
gcz(d){return C.dG},
gw7(){var w=this.ghD(),v=w==null?null:w.r
if(v==null)v=14
w=B.cC(this.fr,C.bL)
w=w==null?null:w.gc0()
w=B.v_(C.eK,C.cJ,B.aA((w==null?C.b2:w).aV(0,v)/14-1,0,1))
w.toString
return w}}
D.av7.prototype={
A(d){var w=null
B.aC(d)
B.aC(d)
return Bc.ayt(!1,w,C.au,w,w,w,w,C.h,w,new D.caq(d,!0,!1,w,w,w,w,w,w,w,w,w,!0,w,w,w,w,C.fk,w,w,w,0,w,w,w,w),w,AN.a20,w,w,w,w,w,w,!0,this.d,w,w,w,w,this.z,w,w,w,w,!1,w,w,w,w,w,w,w,!0,w,w)}}
var z=a.updateTypes(["A(kg)","~()","a9<~>()","~(xv)","~(c)","L<kg>(t,t,t,t)","t(t,hj)","t(kg)","A(b9)","~(u0)","~(xu)","a9<Gi?>()","~(xt)","IY()","PJ()","N0(E,c8<S>,c8<S>)","a9<~>(L<+fim,inicio,linha,trecho(t,t,t,c)>)","~(t,t,t,c)","PZ(E)","PU(E)","Yt(E)","c(c)","Po(E)","t(kg,kg)","A(GJ)","~(GJ)","c(kg)","mn()","t(aX<t,mn>,aX<t,mn>)","A(mn)","a9<L<mn>>(nS)","Q_(E)","a9<@>()","Yy(E)"])
D.b4r.prototype={
$1(d){return x.f.b(d)?B.c5(d,x.N,x.z):C.c_},
$S:517}
D.b4u.prototype={
$1(d){return d.c.length!==0||J.ct(d.a)},
$S:1198}
D.b4v.prototype={
$1(d){return d.b.length!==0||d.a.length!==0},
$S:1199}
D.b4t.prototype={
$1(d){return J.at(d)===this.a.length},
$S:281}
D.dqA.prototype={
$0(){var w=0,v=B.l(x.T),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i
var $async$$0=B.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
l=q.a
k=q.b
w=7
return B.b(Z.LQ("artigo_estudo_conteudo/"+l+"/"+k),$async$$0)
case 7:p=e
if(x.f.b(p)){o=D.dAd(B.c5(p,x.N,x.z))
if(o.gaTv()){$.dEk.m(0,q.c,o)
D.anL(l,k)
u=o
r=[1]
w=5
break}}w=8
return B.b(D.anL(l,k),$async$$0)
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
n=B.a1(i)
m=B.an(i)
u=null
r=[1]
w=5
break
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
$.dTm.H(0,q.c)
w=r.pop()
break
case 6:case 1:return B.j(u,v)
case 2:return B.i(s.at(-1),v)}})
return B.k($async$$0,v)},
$S:z+11}
D.clI.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=B.cC(d,C.bL)
k=k==null?l:k.gc0()
w=(k==null?C.b2:k).aV(0,1)
k=e.b
v=k>=560&&w<=1.15
u=B.a([],x.m)
for(t=this.a,s=t.c.f,r=s.length,t=t.d,q=0;q<s.length;s.length===r||(0,B.J)(s),++q){p=s[q]
o=new B.ao(20,20)
n=new B.ar(C.f.j(0.09),1,C.A,-1)
u.push(B.q(l,F.jU(p,l,l,new B.o(!0,E.kI,l,l,l,l,t,C.a9,l,l,l,l,1.5,l,l,l,l,l,l,l,l,l,l,l,l,l),l),C.h,l,l,new B.u(C.w,l,new B.bi(n,n,n,n),new B.az(o,o,o,o),l,l,C.k),l,l,l,l,C.ea,l,l,l))}if(!v){k=x.p
t=B.a([],k)
for(m=0;m<u.length;++m){s=B.a([],k)
if(m>0)s.push(C.y)
s.push(u[m])
C.c.v(t,s)}return B.w(t,C.aC,l,C.d,C.e,0,C.i)}t=B.a([],x.p)
for(s=u.length,k=(k-12)/2,q=0;q<u.length;u.length===s||(0,B.J)(u),++q)t.push(new B.ac(k,l,u[q],l))
return B.cs(C.aA,t,C.aM,l,12,12)},
$S:518}
D.bfN.prototype={
$2(d,e){var w,v,u=null,t=e.b,s=C.l.Z(t*0.74,220,360),r=this.a,q=r.gP8(),p=x.O,o=this.b
if(o.length===0){r=r.gP8()
r=B.aZ(B.w(B.a([A.a1W,C.y,B.d("Imagem do exemplo ainda n\xe3o gerada para esta lei.",u,u,u,u,u,A.dWQ,C.K,u,u)],x.p),C.j,u,C.d,C.J,0,C.i),u,new B.F("exemplo-sem-imagem-"+r,p),u)}else{w=r.gP8()
w=new D.acG(new B.ns(o,C.cE,C.x,C.m.Z(C.l.ab(t*2),480,1080),C.js,"Cena que representa o exemplo do "+r.gaGl(),u,A.Wa,u),new B.F("zoom-cena-exemplo-"+w,p))
r=w}o=C.jY.j(0.88)
w=B.p(999)
v=x.p
return new B.ac(u,s,new B.aO(C.U,u,C.c6,C.r,B.a([new B.h3(C.f,!0,u,new B.F("exemplo-fundo-branco-"+q,p)),new B.B(A.b0Y,r,u),B.bj(u,new D.pP(B.q(u,B.K(B.a([new D.WW(B.al(A_.m5,C.f,u,u,u,15),u),new B.ac(6,u,u,u),B.d("CENA DO EXEMPLO",u,u,u,u,u,B.ad(u,u,C.f,u,u,u,u,u,u,u,u,11,u,u,C.a_,u,1,!0,u,0.7,u,u,u,u,u,u),u,u,u)],v),C.j,u,C.d,C.J,0,u,u),C.h,u,u,new B.u(o,u,u,w,u,u,C.k),u,u,u,u,Ab.fM,u,u,u),0,u),u,u,14,u,14,u)],v),u),u)},
$S:180}
D.bPp.prototype={
$3(d,e,f){return B.hM(C.x,f,null,e,null,null)},
$S:240}
D.bbu.prototype={
$2(d,e){return d+e.d.length},
$S:z+6}
D.bbv.prototype={
$2(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=a2.b>=720,i=this.a,h=i.goS(),g=i.gvc(),f=x.O,e=j?30:18,d=j?30:18,a0=B.p(6)
a0=B.dF(C.ac,B.q(k,B.d(i.d.toUpperCase(),k,1,k,k,!1,A.av3,k,k,k),C.h,k,k,new B.u(C.q0,k,k,a0,k,k,C.k),k,k,k,k,C.eV,k,k,k),C.h,C.b4)
w=i.goS()
v=i.gvc()
u=B.p(18)
t=x.V
s=B.a([new B.bx(0,C.at,C.o.j(0.22),C.rm,22)],t)
r=x.p
v=B.a([new B.c_(C.ac,k,k,a0,k),C.ag,new D.pP(B.q(k,B.d(i.e,k,k,k,k,k,B.ad(k,k,C.f,k,k,k,k,k,k,k,k,j?25:21,k,k,C.a_,k,1.28,!0,k,k,k,k,k,k,k,k),k,k,k),C.h,k,k,new B.u(C.o,k,k,u,s,k,C.k),k,k,new B.F("titulo-central-folha-"+w+"-"+v,f),k,A.b2s,k,k,1/0),0,k)],r)
a0=i.f
if(a0.length!==0)C.c.v(v,B.a([C.ag,B.d(a0,k,k,k,k,k,B.ad(k,k,A.BE,k,k,k,k,k,k,k,k,C.l.Z(i.w,14,17),k,k,C.a9,k,1.5,!0,k,k,k,k,k,k,k,k),k,k,k)],r))
v.push(C.y)
a0=i.Q
v.push(B.cs(C.aA,B.a([B.d(a0,k,k,k,k,k,B.ad(k,k,A.BE,k,k,k,k,k,k,k,k,12.5,k,k,C.aI,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),A.btg,B.d(i.gau6(),k,k,k,k,k,A.dSn,k,k,k)],r),C.ht,k,2,2))
if(i.z){w=i.goS()
u=i.gvc()
s=B.p(24)
q=B.ab(C.c4.j(0.48),1.2)
t=B.a([new B.bx(0,C.at,C.B.j(0.34),C.fQ,26),new B.bx(0,C.at,C.o.j(0.13),C.ho,30)],t)
p=B.p(17)
o=i.gau6()
if(i.gau8().length===0)n=B.q(C.x,A.aVV,C.h,k,k,k,k,k,new B.F("personagem-sem-imagem-"+i.goS(),f),k,k,k,k,k)
else{n=i.goS()
m=i.gvc()
m=new D.acG(new B.ns(i.gau8(),C.cE,C.x,960,C.js,k,k,A.Wa,new B.F("personagem-folha-"+i.goS(),f)),new B.F("zoom-foto-folha-"+n+"-"+m,f))
n=m}a0=B.cF(p,new Aw.iL(1.3333333333333333,new B.h3(C.f,!0,B.bB(k,k,k,n,!1,k,k,k,!1,k,!1,k,k,k,k,k,k,k,k,k,k,k,"Personagem do mapa: cena do "+o+" de "+a0,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,C.aa,k),k),k),C.V,k)
o=i.goS()
n=B.p(999)
p=B.ab(C.q0,1.6)
m=i.at
C.c.v(v,B.a([G.bH,new D.pP(B.q(k,B.w(B.a([a0,new B.B(H.a_t,B.K(B.a([A.btL,C.j7,A.b5p,C.ai,new D.WW(B.q(C.x,B.d(m==null?""+i.c+"\xba":m,k,k,k,k,k,A.RY,C.K,k,k),C.h,k,A.aFR,new B.u(H.jg,k,p,n,k,k,C.k),k,k,new B.F("selo-folha-"+o,f),k,A1.k7,k,k,k),k)],r),C.j,k,C.d,C.e,0,k,k),k)],r),C.aC,k,C.d,C.e,0,C.i),C.h,k,k,new B.u(S.or,k,q,s,t,k,C.k),k,k,new B.F("moldura-foto-folha-"+w+"-"+u,f),k,C.dG,k,k,k),1,k)],r))}a0=i.y
if(a0!=null)C.c.v(v,B.a([G.bH,a0],r))
v.push(C.aG)
v.push(new D.pP(i.bG2(),1,k))
v.push(G.bH)
a0=B.bj(14,B.eO(k,k,k,new D.aHA(k),C.aZ),k,k,10,k,14,2)
w=B.a([],r)
for(u=i.r,l=0;l<u.length;){t=B.a([],r)
if(l>0)t.push(C.aG)
s=i.bE5(l)
q=C.m.a2(l,6);++l
t.push(new B.aO(C.U,k,C.a1,C.h,B.a([new B.B(H.a_l,new D.pP(s,q,k),k),new B.dw(0,8,k,k,k,k,new B.aV(C.G,C.d,C.e,C.j,k,C.i,k,0,B.a([new D.pP(B.q(C.x,B.d(""+l,k,k,k,k,k,A.RY,k,k,k),C.h,k,k,H.tq,k,22,k,k,k,k,k,22),q,k),new B.zj(new D.aPU(k),k,H.ars,k,k)],r),k),k)],r),k))
C.c.v(w,t)}v.push(new B.aO(C.U,k,C.a1,C.r,B.a([a0,B.w(w,C.aC,k,C.d,C.e,0,C.i)],r),k))
i=i.x
if(i!=null)C.c.v(v,B.a([K.cT,i],r))
return B.q(k,B.w(v,C.aC,k,C.d,C.e,0,C.i),C.h,k,k,A.aHg,k,k,new B.F("folha-mapa-artigo-"+h+"-"+g,f),k,new B.O(e,20,d,24),k,k,1/0)},
$S:216}
D.bbs.prototype={
$2(d,e){var w=null
return B.K(B.a([B.al(d,C.c4,w,w,w,15),Bh.kj,B.d(e,w,1,w,w,!1,A.dTd,w,w,w)],x.p),C.j,w,C.d,C.J,0,w,w)},
$S:289}
D.bbt.prototype={
$2$cabecalho(d,e){var w=null,v=e?C.f:C.a7,u=C.l.Z(this.a.w,14,17),t=e?C.a_:C.a9
return new B.B(AU.Zl,B.d(d,w,w,w,w,w,B.ad(w,w,v,w,w,w,w,w,w,w,w,u-2,w,w,t,w,1.4,!0,w,w,w,w,w,w,w,w),w,w,w),w)},
$1(d){return this.$2$cabecalho(d,!1)},
$S:290}
D.djj.prototype={
$1(d){return d.a.length!==0},
$S:z+8}
D.bhg.prototype={
$0(){var w=this.a
return w.d.$1(w.c[this.b])},
$S:0}
D.doM.prototype={
$1(d){var w=null,v=x.p,u=B.K(B.a([A.b6a,B.aW(w,w,w,w,B9.eM,w,A.f3y,new D.doL(d),w,w,w,"Fechar",w)],v),C.j,w,C.d,C.e,0,w,w),t=this.a,s=t.b,r=B.cs(C.aA,B.a([D.aVR(D.bNn(s),D.abQ(s)),D.aVR("Import\xe2ncia "+D.dBu(t.c).toLowerCase(),C.f)],v),C.aM,w,7,7),q=D.abQ(s).j(0.18),p=B.p(16)
s=B.ab(D.abQ(s).j(0.55),1)
return B.cj(!0,B.dE(new B.B(A.b2P,B.w(B.a([u,r,C.ag,B.q(w,B.d(t.a,w,w,w,w,w,A.dZj,w,w,w),C.h,w,w,new B.u(q,w,s,p,w,w,C.k),w,w,w,w,C.ig,w,w,1/0),C.ag,B.d(t.d,w,w,w,w,w,B.ad(w,w,C.f.j(0.86),w,w,w,w,w,w,w,w,15.5,w,w,w,w,1.6,!0,w,w,w,w,w,w,w,w),w,w,w),C.ag,B.d("Este grifo j\xe1 vem pronto e n\xe3o altera os grifos que voc\xea fez com a canetinha.",w,w,w,w,w,B.ad(w,w,C.f.j(0.58),w,w,w,w,w,w,w,w,12.5,w,w,w,w,1.45,!0,w,w,w,w,w,w,w,w),w,w,w)],v),C.n,w,C.d,C.J,0,C.i),w),w,C.E,w,w,w,w,!1,C.C),C.W,!1)},
$S:39}
D.doL.prototype={
$0(){B.ai(this.a,!1).aG(null)
return null},
$S:0}
D.b91.prototype={
$3(d,e,f){var w=null
return B.fp(B.hN(B.hM(C.aX,f,w,0.985+0.015*e,w,w),new B.v(0,14*(1-e))),w,e)},
$S:99}
D.coo.prototype={
$2(d,e){var w=this.a.gqa().x
w===$&&B.f()
return B.hM(C.x,e,null,1+0.06*C.h_.az(0,w),null,null)},
$S:74}
D.c9o.prototype={
$2(d,e){var w,v,u,t,s,r,q=null,p=B.cC(d,C.bL)
p=p==null?q:p.gc0()
w=(p==null?C.b2:p).aV(0,1)
p=e.b
if(!(p>=560&&w<=1.15)){p=x.p
v=B.a([],p)
for(u=this.a.c,t=0;t<u.length;++t){s=B.a([],p)
if(t>0)s.push(C.y)
s.push(u[t])
C.c.v(v,s)}return B.w(v,C.aC,q,C.d,C.e,0,C.i)}v=B.a([],x.p)
for(u=this.a.c,s=u.length,p=(p-12)/2,r=0;r<u.length;u.length===s||(0,B.J)(u),++r)v.push(new B.ac(p,q,u[r],q))
return B.cs(C.aA,v,C.aM,q,12,12)},
$S:518}
D.bZ5.prototype={
$3(d,e,f){return B.fp(B.hN(f,new B.v(0,10*(1-e))),null,e)},
$S:99}
D.bUp.prototype={
$2(d,e){var w,v,u,t,s,r=null
if(!(e.b<560)){w=B.cC(d,C.bL)
w=w==null?r:w.gc0()
v=(w==null?C.b2:w).aV(0,1)>1.3}else v=!0
w=this.a
u=w.c
t=new D.agd(u,w.e,w.f,w.r,r)
s=new D.agd(u,w.w,w.x,w.y,r)
if(v)return B.w(B.a([t,A.dau,s],x.p),C.aC,r,C.d,C.e,0,C.i)
return B.K(B.a([B.Z(t,1),A.dbY,B.Z(s,1)],x.p),C.n,r,C.d,C.e,0,r,r)},
$S:124}
D.c9v.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=B.cC(d,C.bL)
o=o==null?p:o.gc0()
w=(o==null?C.b2:o).aV(0,1)>1.3
if(e.b<560||w){o=x.p
v=B.a([],o)
for(u=this.a.c,t=0;t<u.length;++t){s=B.a([],o)
if(t>0)s.push(C.y)
s.push(u[t])
C.c.v(v,s)}return B.w(v,C.aC,p,C.d,C.e,0,C.i)}o=x.p
v=B.a([],o)
for(u=this.a.c,t=0;t<u.length;t+=2){s=B.a([],o)
if(t>0)s.push(C.y)
r=u[t]
q=t+1
q=q<u.length?u[q]:C.bg
s.push(new B.aV(C.G,C.d,C.e,C.n,p,C.i,p,0,B.a([new B.aN(1,C.P,r,p),C.S,new B.aN(1,C.P,q,p)],o),p))
C.c.v(v,s)}return B.w(v,C.j,p,C.d,C.e,0,C.i)},
$S:131}
D.bZ6.prototype={
$3(d,e,f){return B.fp(B.hN(f,new B.v(0,10*(1-e))),null,e)},
$S:99}
D.dbp.prototype={
$0(){return B.ai(this.a,!1).e1()},
$S:0}
D.dbq.prototype={
$2(d,e){var w=x.L
return new B.ei(e,!1,B.ix(d,new B.b7(e,new B.b2(A.d9c,C.M,w),w.i("b7<bw.T>")),null,!0),null)},
$S:86}
D.dbo.prototype={
$0(){var w=this.a
return w.l(new D.dbn(w,this.b))},
$S:0}
D.dbn.prototype={
$0(){return this.a.d=this.b},
$S:0}
D.crI.prototype={
$2(d,e){var w,v,u,t=null,s=e.b>=560,r=x.p,q=B.a([B.Z(A.e5t,s?4:1)],r)
if(s)C.c.v(q,B.a([Ax.pp,A.b5Z],r))
q=B.a([B.K(q,C.j,t,C.d,C.e,0,t,t),C.Y],r)
for(w=this.a.c.f,v=0;v<w.length;v=u){u=v+1
C.c.v(q,B.a([new D.aK8(u,w[v],s,t),C.y],r))}return B.w(q,C.j,t,C.d,C.e,0,C.i)},
$S:131}
D.dpK.prototype={
$1(d){return C.b.u(d)},
$S:7}
D.dpL.prototype={
$1(d){return d.length!==0},
$S:1}
D.dpM.prototype={
$1(d){return!U.dVu(d)},
$S:1}
D.be8.prototype={
$1(d){var w=this.a,v=w.h(0,"color")
w=v==null?w.h(0,"cor"):v
return d.b===B.n(w==null?"":w)},
$S:294}
D.be9.prototype={
$0(){var w=this.a,v=w.h(0,"color")
w=v==null?w.h(0,"cor"):v
w=A.cQi.h(0,B.n(w==null?"":w))
if(w==null)w="amarelo"
return new B.aX(w,"",x.c_)},
$S:1208}
D.bea.prototype={
$1(d){var w,v,u,t,s
for(w=B.n(d).split(","),v=w.length,u=this.a,t=0;t<v;++t){s=C.b.u(w[t])
if(s.length!==0&&!C.c.k(u,s))u.push(s)}},
$S:18}
D.doU.prototype={
$3(d,e,f){return new D.N0(this.a,null)},
$C:"$3",
$R:3,
$S:z+15}
D.doV.prototype={
$4(d,e,f,g){var w=x.L
return B.ix(g,new B.b7(B.dr(C.aN,e,null),new B.b2(C.lf,C.M,w),w.i("b7<bw.T>")),null,!0)},
$S:97}
D.c9_.prototype={
$1(d){return d.toLowerCase()===this.a.toLowerCase()},
$S:1}
D.c90.prototype={
$0(){return this.a.r=this.b},
$S:0}
D.c94.prototype={
$0(){B.ai(this.a,!1).aG(null)
return null},
$S:0}
D.c95.prototype={
$0(){var w=this.a
return w.l(new D.c93(w,this.b))},
$S:0}
D.c93.prototype={
$0(){return this.a.f=this.b.a},
$S:0}
D.c96.prototype={
$0(){var w=this.a
return w.l(new D.c92(w,this.b))},
$S:0}
D.c92.prototype={
$0(){var w=this.a,v=w.gIh(),u=B.a0(v).i("Y<1>")
v=B.G(new B.Y(v,new D.c91(this.b),u),u.i("M.E"))
return w.r=v},
$S:0}
D.c91.prototype={
$1(d){return d!==this.a},
$S:1}
D.c97.prototype={
$0(){var w=this.a
return w.a_Q(w.e.a.a)},
$S:0}
D.c98.prototype={
$1(d){return d.toLowerCase()===this.a.toLowerCase()},
$S:1}
D.c99.prototype={
$0(){return this.a.a_Q(this.b)},
$S:0}
D.c9a.prototype={
$0(){var w=this.a.gayg()
B.ai(this.b,!1).aG(new D.a9N(A.U4,w))
return null},
$S:0}
D.c9b.prototype={
$0(){B.ai(this.a,!1).aG(null)
return null},
$S:0}
D.c9c.prototype={
$0(){var w=this.a,v=w.e.a.a
if(C.b.u(v).length!==0)w.a_Q(v)
w=w.gayg()
B.ai(this.b,!1).aG(new D.a9N(A.ayC,w))},
$S:0}
D.dv5.prototype={
$4(d,e,f,g){var w,v,u,t,s,r,q=B.a([],x.Z)
for(w=this.b,v=this.a,u=d;u<=f;++u){t=u===d?e:0
s=u===f?g:w[u].length
if(s>t){r=v.a
if(r==null)r="amarelo"
q.push(new D.kg(u,t,s,r,C.b.Y(w[u],t,s),"voz","",C.u))}}return q},
$S:z+5}
D.dv3.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=d.length
if(i===0)return j
for(w=this.a,v=0;v<w.length;++v){u=D.dnb(w[v])
t=C.b.cD(u.b,d)
if(t>=0){w=u.a
s=w[t]
return new B.aie([w[t+i-1]+1,s,v,v])}}r=D.dnb(C.c.a3(w," "))
q=C.b.cD(r.b,d)
if(q<0)return j
s=r.a
p=s[q]
o=s[q+i-1]+1
for(n=j,m=0,l=0,v=0;v<w.length;++v){i=w[v].length
k=m+i
if(n==null&&p<=k){l=C.m.Z(p-m,0,i)
n=v}if(o<=k){n.toString
return new B.aie([C.m.Z(o-m,0,w[v].length),l,n,v])}m=k+1}return j},
$S:1209}
D.dv4.prototype={
$1(d){return d.length!==0},
$S:1}
D.dyp.prototype={
$1(d){var w=d.b
return w==null?"":w},
$S:520}
D.dy9.prototype={
$1(d){var w=d.b
return w==null?"":w},
$S:520}
D.dya.prototype={
$1(d){var w=d.c,v=d.b
return w>v&&v<this.a.length&&w>0},
$S:z+0}
D.dyb.prototype={
$2(d,e){var w,v,u,t,s=null,r=this.a,q=r.length,p=0,o=0
for(;;){if(!(o<q)){w=s
break}v=r[o]
u=v.b
t=p+(u==null?"":u).length
if(d>=p&&d<t){w=v.a
break}++o
p=t}r=w==null
q=r?s:w.w
if(q==null)q=C.a9
if(e!=null)r=C.f
else r=r?s:w.b
return B.ad(s,e,r,s,s,s,s,s,s,s,s,s,s,s,q,s,s,!0,s,s,s,s,s,s,s,s)},
$S:1211}
D.dyc.prototype={
$1(d){var w=2
switch(d.f){case"manual":w=3
break
case"voz":break
case"pronto":w=1
break
default:break}return w},
$S:z+7}
D.duC.prototype={
$2(d,e){return d+e},
$S:46}
D.dge.prototype={
$1(d){return d.a===this.a.a},
$S:z+0}
D.dgf.prototype={
$1(d){var w=B.W("[A-Za-z\xc0-\xff0-9\xa7]",!0,!1,!1,!1)
return w.b.test(d)},
$S:1}
D.dg4.prototype={
$0(){var w=this.a,v=this.b
w.x=v.gco()
w.y=v.gbF(v)
w.z=!1
w.w=w.r=this.c},
$S:0}
D.dg5.prototype={
$0(){var w,v=this
if(v.b)v.a.z=!0
w=v.c
if(w!=null)v.a.w=w},
$S:0}
D.dg7.prototype={
$0(){var w=this.a
w.at=this.b
w.as=this.c},
$S:0}
D.dg8.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new D.dg6(w))},
$S:0}
D.dg6.prototype={
$0(){return this.a.as=-1},
$S:0}
D.dg3.prototype={
$2(d,e){return C.aQ},
$S:12}
D.dg2.prototype={
$2(d,e){var w,v=this,u=null,t=e===v.a.a,s=B.p(999),r=v.b,q=r.a.w?u:new D.dg1(r,e,v.c),p=t?C.o:C.f.j(0.07),o=B.p(999),n=B.ab(t?C.o:C.f.j(0.1),1),m=v.c[e]
if(t)r=C.f
else{w=C.f.j(r.a.w?0.35:0.68)
r=w}return B.au(!1,s,!0,B.j_(C.x,B.d(m.b,u,u,u,u,u,B.ad(u,u,r,u,u,u,u,u,u,u,u,12,u,u,C.a_,u,1,!0,u,u,u,u,u,u,u,u),u,u,u),u,C.dF,new B.u(p,u,n,o,u,u,C.k),X.e8,u,u,u,u,C.qp,u,u),u,!0,u,u,u,u,new B.F("parte-artigo-"+e,x.O),u,u,u,u,u,u,q,u,u,u,u,u,u,u)},
$S:280}
D.dg1.prototype={
$0(){var w=this.b
return this.a.a_G(w,this.c[w].a)},
$S:0}
D.dgj.prototype={
$1(d){var w,v=this
if(v.a[d].c)return v.b.bU6(C.bS.j(0.2),Ao.oa,v.c-1,C.bw)
w=v.d
if(w>=0&&d!==w)return v.b.cd(C.f.j(0.48))
return v.b},
$S:1212}
D.dgi.prototype={
$1(d){var w,v,u,t=this,s=null,r=t.a,q=t.b,p=r.$1(q),o=x.k,n=B.a([],o),m=q===0
if(m)C.c.v(n,B.a([B.bu(s,s,s,s,s,s,s,s,s,A.SR,t.c),B.bu(s,s,s,s,s,s,s,s,s,B.ad(s,s,C.f.j(0.6),s,s,s,s,s,s,s,s,s,s,s,C.a9,s,s,!0,s,s,s,s,s,s,s,s)," \u2014 ")],o))
o=t.d[q]
w=t.e
w=B.G(new B.Y(w,new D.dgg(q),B.a0(w).i("Y<1>")),x.c)
v=t.f
C.c.v(w,new B.Y(v,new D.dgh(q),B.a0(v).i("Y<1>")))
C.c.v(n,D.dHi(o.a,C.bU,w))
u=B.bu(n,s,s,s,s,s,s,s,s,p,s)
p=m?A.f7_:s
return B.eK(u,p,s,s,r.$1(q),s)},
$S:1213}
D.dgg.prototype={
$1(d){return d.a===this.a},
$S:z+0}
D.dgh.prototype={
$1(d){return d.a===this.a},
$S:z+0}
D.dgd.prototype={
$2(d,e){var w=this,v=null,u=w.a
return B.rm(C.iO,w.r,v,v,new D.dga(u),v,v,v,v,new D.dgb(u,w.b,w.c,w.d,w.e,w.f,d,e))},
$S:1214}
D.dga.prototype={
$1(d){var w=this.a
w.b=d.geD()
w.a=new B.aQ(Date.now(),0,!1)},
$S:78}
D.dgb.prototype={
$1(a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.a,d=e.b,a0=e.a
e.a=e.b=null
if(d==null||a0==null)return
if(a1.geD().am(0,d).geh()>14)return
if(C.m.ai(new B.aQ(Date.now(),0,!1).dd(a0).a,1000)>450)return
e=g.c
w=D.aoV(e)
v=g.d
u=v==null
t=u?0:v.length+3
s=x.k
r=B.a([],s)
if(!u)C.c.v(r,B.a([B.bu(f,f,f,f,f,f,f,f,f,A.SR,v),A.at2],s))
v=g.b
u=v.a.r
s=g.f
q=B.a0(u).i("Y<1>")
u=B.G(new B.Y(u,new D.dg9(s),q),q.i("M.E"))
C.c.v(r,D.dHi(e,C.bU,u))
e=B.bu(r,f,f,f,f,f,f,f,f,g.e,f)
u=g.r
r=u.X(x.I).w
u=B.cC(u,C.bL)
u=u==null?f:u.gc0()
p=B.n1(f,C.cf,f,f,f,e,C.ah,r,f,u==null?C.b2:u,C.bO)
p.TZ(g.w.b)
e=w.length
o=C.m.Z(p.ft(a1.geD()).a-t,0,e)
if(o===e&&o>0)--o
if(e===0)return
n=new D.dgc()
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
v.a.x.$4(s,h,i,C.b.Y(w,h,i))},
$S:153}
D.dg9.prototype={
$1(d){return d.a===this.a},
$S:z+0}
D.dgc.prototype={
$1(d){var w=B.W("[A-Za-z\xc0-\xff0-9\xa7]",!0,!1,!1,!1)
return w.b.test(d)},
$S:1}
D.clR.prototype={
$4(d,e,f,g){return this.a.b4(B.d_(new B.ae(d,e,d+f,e+g),C.Qi),this.b)},
$S:1215}
D.dfb.prototype={
$0(){var w=this.a.a
return AR.OV(w.d+"\nhttps://www.youtube.com/watch?v="+w.c,null)},
$S:0}
D.duz.prototype={
$1(d){return d.c>d.b&&d.f!=="ia"},
$S:z+0}
D.dk3.prototype={
$1(d){return B.n(d.dE(1))+B.n(d.dE(2))},
$S:14}
D.dk2.prototype={
$1(d){return B.n(d.dE(1))+B.n(d.dE(2))},
$S:14}
D.bI2.prototype={
$0(){B.co("jurisprudencia_profunda")
var w=this.a
return B5.egl(w.w,w.r,w.e,w.d,w.f,w.c)},
$S:z+13}
D.bJk.prototype={
$0(){B.co("artigo_praticar_cp")
return B1.egO(this.a.c)},
$S:z+14}
D.cAh.prototype={
$1(d){return d===this.a.gcB()},
$S:66}
D.cAi.prototype={
$1(d){return d.a==="Art. 250"},
$S:66}
D.cA_.prototype={
$0(){return this.a.go=-1},
$S:0}
D.cA0.prototype={
$0(){return this.a.go=this.b},
$S:0}
D.cA1.prototype={
$1(d){var w=this.a,v=$.aM.aM$.x.h(0,w.k1)
if(v!=null&&w.c!=null)B.ub(v,0.32,C.jD,C.dF,C.dS)},
$S:5}
D.cA5.prototype={
$1(d){var w=B.W("[^a-z0-9]",!0,!1,!1,!1)
return B.aa(d.toLowerCase(),w,"")},
$S:7}
D.czN.prototype={
$0(){return this.a.f=this.b},
$S:0}
D.czO.prototype={
$0(){var w=this.a,v=this.b
w.dy=v
if(v){w.w="Artigo"
w.ax=w.at=!1
w.as=null
w.cy=A.l7
w.cx=""}},
$S:0}
D.czP.prototype={
$0(){return this.a.ay=!1},
$S:0}
D.cAJ.prototype={
$0(){var w,v=this.a,u=v.fy
if(u.f.length!==0){u=u.gbF(0).at
u.toString
w=u>600}else w=!1
if(v.c!=null&&w!==v.fx)v.l(new D.cAI(v,w))},
$S:0}
D.cAI.prototype={
$0(){return this.a.fx=this.b},
$S:0}
D.cA4.prototype={
$0(){var w=this.a
w.x=this.b
w.y=!1},
$S:0}
D.cA8.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new D.cA7())},
$S:25}
D.cA7.prototype={
$0(){},
$S:0}
D.cA9.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m=this.a
m.e=this.b
r=this.c.a
q=J.R(r)
p=B.qM(q.h(r,"fonte_leitura"))
m.f=p==null?17:p
p=B.bm(q.h(r,m.gacc()))
m.r=p==null?"":p
p=B.jp(q.h(r,"grifo_pronto_ativo"))
m.dy=p===!0
p=B.jp(q.h(r,"grifo_"+m.a.c.r+"_"+m.gcB().a))
if(p===!0)m.z=B.e1([m.gcB().a],x.N)
w=B.bm(q.h(r,"grifos_trechos_"+m.a.c.r+"_"+m.gcB().a))
if(w!=null&&w.length!==0)try{v=B.a([],x.Z)
for(r=J.aj(x.j.a(C.X.bz(0,w,null))),q=x.f,p=x.N,o=x.z;r.q();){u=r.gC(r)
if(q.b(u))J.bc(v,D.dMf(B.c5(u,p,o)))}v=v
r=B.a0(v).i("Y<1>")
v=B.G(new B.Y(v,new D.cA6(),r),r.i("M.E"))
m.Q=v
if(C.c.gbt(v))m.z=B.e1([m.gcB().a],p)}catch(n){t=B.a1(n)
s=B.an(n)}},
$S:0}
D.cA6.prototype={
$1(d){return d.c>d.b},
$S:z+0}
D.cAa.prototype={
$0(){var w,v,u=this,t=u.b
if(t===!0){w=u.a
v=B.cz(w.e,x.N)
v.E(0,w.a.c.a+"-"+w.gcB().a)
w.e=v}if(t===!1){t=u.a
w=B.cz(t.e,x.N)
w.H(0,t.a.c.a+"-"+t.gcB().a)
t.e=w}t=u.c
if(t===!0){w=u.a
w.z=B.e1([w.gcB().a],x.N)}if(t===!1)u.a.z=B.ay(x.N)},
$S:0}
D.cAb.prototype={
$0(){var w,v=this.a,u=this.b
v.Q=u
w=x.N
v.z=J.bD(u)?B.ay(w):B.e1([v.gcB().a],w)},
$S:0}
D.cAc.prototype={
$0(){return this.a.r=this.b},
$S:0}
D.cAf.prototype={
$1(d){var w=null,v=B.af(d,w,x.w).w,u=this.b,t=B.a([A.edr,C.y,B.cU(w,C.u,!0,w,!0,C.r,w,B.cX(),u,w,w,w,w,w,2,A.bwb,C.E,!0,w,w,!0,w,!1,w,C.aL,w,w,w,w,w,w,w,w,w,8,4,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.aq,w,w,w,w,w,w,w,w,w,w,w,w,!0,C.ah,w,C.aU,w,w,w,w),C.y,B.cr(AY.avE,w,new D.cAd(d),w)],x.p)
if(this.a.r.length!==0)t.push(B.dx(A.e5Q,w,w,w,new D.cAe(u,d),w,w))
return new B.B(new B.O(16,16,16,v.f.d+16),B.w(t,C.j,w,C.d,C.J,0,C.i),w)},
$S:139}
D.cAd.prototype={
$0(){B.ai(this.a,!1).aG(!0)
return null},
$S:0}
D.cAe.prototype={
$0(){this.a.cA(0,C.ch)
B.ai(this.b,!1).aG(!0)},
$S:0}
D.cAg.prototype={
$0(){return this.a.r=C.b.u(this.b.a.a)},
$S:0}
D.czm.prototype={
$1(d){var w=null,v=this.a,u=x.p,t=B.a([B.aZ(B.q(w,w,C.h,w,w,new B.u(C.f.j(0.22),w,w,B.p(999),w,w,C.k),w,4,w,C.eT,w,w,w,40),w,w,w),B.K(B.a([B.Z(B.w(B.a([A.ejK,B.d(N.oC(v.gcB().a)+" \xb7 "+v.a.c.a,w,w,w,w,w,C.lr,w,w,w)],u),C.n,w,C.d,C.e,0,C.i),1),B.aW(w,w,w,w,A.a1P,w,w,new D.czd(d),w,w,w,"Fechar fun\xe7\xf5es",w)],u),C.j,w,C.d,C.e,0,w,w),C.L],u),s=this.b
if(s!=null)C.c.v(t,B.a([v.nW(C.dT,"Escutar p\xedlula do artigo","\xc1udio do artigo no player",C.o,new D.cze(v,d,s)),C.Y],u))
t.push(v.nW(A.N3,"Videoaula","3 v\xeddeos do tema para voc\xea escolher",C.o,new D.czf(v,d)))
t.push(C.Y)
t.push(v.nW(C.fN,"Mapa Mental","Mapa principal deste artigo, abre direto",C.bS,new D.czg(v,d)))
t.push(C.Y)
t.push(v.nW(C.uH,"Resumo","Conceitual, Feynman e Cornell",C.an,new D.czh(v,d)))
t.push(C.Y)
t.push(v.nW(C.fc,"Perguntar","Tire d\xfavidas com a IA",C.bS,new D.czi(v,d)))
t.push(C.Y)
t.push(v.nW(C.ct,"Jurisprud\xeancia","S\xfamulas, temas e ac\xf3rd\xe3os do STF/STJ",A.aQH,new D.czj(v,d)))
t.push(C.Y)
t.push(v.nW(C.h2,"Grafo de conex\xf5es","Ver rela\xe7\xf5es do artigo",C.ap,new D.czk(v,d)))
t.push(C.Y)
t.push(v.nW(B7.kZ,"Copiar artigo","Texto para a \xe1rea de transfer\xeancia",C.cM,new D.czl(v,d)))
return B.tD(C.x,B.q(w,B.cj(!0,B.bv(!0,w,t,w,w,Ag.Ct,w,w,C.C,!1),C.W,!1),C.h,w,w,A.Vb,w,w,A.f4j,w,w,w,w,w),0.9,w)},
$S:189}
D.czd.prototype={
$0(){B.ai(this.a,!1).aG(null)
return null},
$S:0}
D.cze.prototype={
$0(){var w,v,u
B.ai(this.b,!1).aG(null)
w=this.a
v=w.c
v.toString
u=this.c
Ac.aW3(v,Ad.dAT(null,C.o,C.uE,null,u.d,u.e,"P\xedlula do artigo \xb7 "+w.a.c.a,u.a+" \xb7 "+u.b,u.c))},
$S:0}
D.czf.prototype={
$0(){var w,v
B.ai(this.b,!1).aG(null)
w=this.a
v=w.c
v.toString
w=B.bs(new D.czc(w),null,x.z)
B.ai(v,!1).aq(w)},
$S:0}
D.czc.prototype={
$1(d){var w=this.a,v=w.a.c
return new D.PZ(v.a,v.e,w.gcB().a,w.gcB().b,w.gcB().d,w.gcB().c,null)},
$S:z+18}
D.czg.prototype={
$0(){var w=0,v=B.l(x.H),u=this,t,s
var $async$$0=B.h(function(d,e){if(d===1)return B.i(e,v)
for(;;)switch(w){case 0:B.ai(u.b,!1).aG(null)
t=u.a
s=t.c
s.toString
w=2
return B.b(D.doZ(s,t.a.c.d,t.gcB().a),$async$$0)
case 2:if(!e&&t.c!=null)t.c.X(x.q).f.ap(B.c6(null,null,null,null,null,C.r,null,B.d("Mapa mental deste artigo ainda n\xe3o est\xe1 pronto.",null,null,null,null,null,null,null,null,null),null,C.a3,null,null,null,null,null,null,null,null,null,null))
return B.j(null,v)}})
return B.k($async$$0,v)},
$S:4}
D.czh.prototype={
$0(){var w,v
B.ai(this.b,!1).aG(null)
w=this.a
v=w.c
v.toString
w=B.bs(new D.czb(w),null,x.z)
B.ai(v,!1).aq(w)},
$S:0}
D.czb.prototype={
$1(d){var w=this.a,v=w.a.c
return new D.PU(v.a,v.e,w.gcB().a,w.gcB().b,w.gcB().d,w.gcB().c,null)},
$S:z+19}
D.czi.prototype={
$0(){var w,v
B.ai(this.b,!1).aG(null)
w=this.a
v=w.c
v.toString
B.uB(v,new D.cza(w),"")},
$S:0}
D.cza.prototype={
$0(){var w=this.a.c
w.toString
return B.ai(w,!1).aq(B.bs(new D.cz7(),null,x.z))},
$S:0}
D.cz7.prototype={
$1(d){return C.fD},
$S:56}
D.czj.prototype={
$0(){var w,v
B.ai(this.b,!1).aG(null)
w=this.a
v=w.c
v.toString
w=B.bs(new D.cz9(w),null,x.z)
B.ai(v,!1).aq(w)},
$S:0}
D.cz9.prototype={
$1(d){var w=this.a,v=w.a.c,u=w.gcB()
w=w.a.c
return new D.Yt(v.r,u.a,w.a,w.e,w.d,B.Fr(w),null)},
$S:z+20}
D.czk.prototype={
$0(){var w,v
B.ai(this.b,!1).aG(null)
w=this.a
v=w.c
v.toString
w=B.bs(new D.cz8(w),null,x.z)
B.ai(v,!1).aq(w)},
$S:0}
D.cz8.prototype={
$1(d){var w,v,u,t=this.a,s=t.a.c,r=s.e
r=r.length!==0?r:s.d
w=t.gcB()
v=B.a([],x.aw)
t=t.a.e
t=J.aj(t)
while(t.q()){u=t.gC(t)
v.push(new B.aNC(u.a,u.c))}return new B.AE(r,s.r,s.a,w.a,v,null)},
$S:521}
D.czl.prototype={
$0(){B.ai(this.b,!1).aG(null)
var w=this.a
w.NY(w.gcB().a+" "+w.gcB().c,"Artigo copiado.")},
$S:0}
D.czL.prototype={
$1(d){return new D.Yy(this.a,null)},
$S:z+33}
D.czM.prototype={
$1(d){var w=null,v=this.a,u=x.p
return B.tD(C.x,B.q(w,B.cj(!0,B.bv(!0,w,B.a([B.aZ(B.q(w,w,C.h,w,w,new B.u(C.f.j(0.22),w,w,B.p(999),w,w,C.k),w,4,w,C.eT,w,w,w,40),w,w,w),B.K(B.a([B.Z(B.w(B.a([A.e7T,B.d(N.oC(v.gcB().a)+" \xb7 "+v.a.c.a,w,w,w,w,w,C.lr,w,w,w)],u),C.n,w,C.d,C.e,0,C.i),1),B.aW(w,w,w,w,A.a1P,w,w,new D.czH(d),w,w,w,"Fechar praticar",w)],u),C.j,w,C.d,C.e,0,w,w),C.L,v.nW(C.qO,"Quest\xf5es","Treine com quest\xf5es deste tema",C.o,new D.czI(v,d)),C.Y,v.nW(C.qP,"Flashcards","Memorize com revis\xe3o r\xe1pida",I.ds,new D.czJ(v,d)),C.Y,v.nW(C.cK,"Li\xe7\xf5es","Estude a aula guiada do artigo",C.ap,new D.czK(v,d))],u),w,w,Ag.Ct,w,w,C.C,!1),C.W,!1),C.h,w,w,A.Vb,w,w,w,w,w,w,w,w),0.9,w)},
$S:189}
D.czH.prototype={
$0(){B.ai(this.a,!1).aG(null)
return null},
$S:0}
D.czI.prototype={
$0(){var w,v
B.ai(this.b,!1).aG(null)
w=this.a.c
w.toString
v=B.bs(new D.czG(),null,x.z)
B.ai(w,!1).aq(v)},
$S:0}
D.czG.prototype={
$1(d){return C.asO},
$S:522}
D.czJ.prototype={
$0(){var w,v
B.ai(this.b,!1).aG(null)
w=this.a.c
w.toString
v=B.bs(new D.czF(),null,x.z)
B.ai(w,!1).aq(v)},
$S:0}
D.czF.prototype={
$1(d){return C.GP},
$S:523}
D.czK.prototype={
$0(){var w,v
B.ai(this.b,!1).aG(null)
w=this.a
v=w.c
v.toString
w=B.bs(new D.czE(w),null,x.z)
B.ai(v,!1).aq(w)},
$S:0}
D.czE.prototype={
$1(d){var w=this.a
return new D.Po(w.a.c,w.gcB(),null)},
$S:z+22}
D.cAm.prototype={
$0(){return this.a.w="Artigo"},
$S:0}
D.cAo.prototype={
$0(){var w,v=this.a,u=this.b
v.Q=u
w=x.N
v.z=u.length===0?B.ay(w):B.e1([v.gcB().a],w)
v.as=null},
$S:0}
D.czn.prototype={
$1(d){return!this.a.bxB(d,this.b.b)},
$S:z+0}
D.czo.prototype={
$0(){return this.a.CW=this.b.b.d},
$S:0}
D.cAk.prototype={
$1(d){var w=this.a
return d.a===w.a&&w.b<d.c&&d.b<w.c},
$S:z+0}
D.cAl.prototype={
$2(d,e){var w=d.a,v=e.a
return w!==v?C.m.ag(w,v):C.m.ag(d.b,e.b)},
$S:z+23}
D.cA2.prototype={
$1(d){return d.a===this.a&&this.b<d.c&&d.b<this.c},
$S:z+0}
D.cA3.prototype={
$1(d){var w=d.b
return w.a===this.a&&this.b<w.c&&w.b<this.c},
$S:z+24}
D.czT.prototype={
$0(){return this.a.ay=!1},
$S:0}
D.czU.prototype={
$0(){var w=this.a
w.ay=w.ax=w.at=!0
w.cx=""
w.cy=A.l7},
$S:0}
D.czX.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new D.czQ(w,d))},
$S:2}
D.czQ.prototype={
$0(){return this.a.cx=this.b},
$S:0}
D.czW.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.l(new D.czR(w,d))
w.bDt(d)},
$S:2}
D.czR.prototype={
$0(){var w=this.a
w.ay=!1
w.cx=this.b},
$S:0}
D.czV.prototype={
$1(d){var w=null,v=this.a
if(v.c==null)return
v.l(new D.czS(v))
v.c.X(x.q).f.ap(B.c6(w,w,w,w,w,C.r,w,B.d(d+". Confira a permissao do microfone.",w,w,w,w,w,w,w,w,w),w,C.a3,w,w,w,w,w,w,w,w,w,w))},
$S:2}
D.czS.prototype={
$0(){return this.a.ay=!1},
$S:0}
D.czY.prototype={
$0(){return this.a.ay=!1},
$S:0}
D.czZ.prototype={
$0(){return this.a.ay=!1},
$S:0}
D.cAn.prototype={
$0(){return this.a.cy=this.b.a},
$S:0}
D.cAj.prototype={
$0(){var w=this.a
w.ay=w.ax=w.at=!1
w.as=null
w.cy=A.l7
w.cx=""},
$S:0}
D.czD.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=null,n=B.af(d,C.Z,x.w).w,m=this.a,l=x.p,k=B.a([A.eel,C.ag,m.nW(C.oJ,"Grifo manual","Passe a canetinha sobre o trecho, sem menu de sele\xe7\xe3o",C.hB,new D.czu(m,d)),C.Y,m.nW(BF.uF,"Grifar por voz","Fale o trecho e a cor, por exemplo: grifa de amarelo...",C.an,new D.czv(m,d))],l),j=this.b
if(j.length!==0)C.c.v(k,B.a([G.bH,new D.avJ(j,new D.czw(d,this.c),o)],l))
if(J.ct(m.Q)){j=B.d("Grifos deste artigo ("+J.at(m.Q)+")",o,o,o,o,o,A0.dL,o,o,o)
w=B.a([],l)
for(v=J.aj(m.Q),u=x.s;v.q();){t=v.gC(v)
s=A.mq.h(0,t.d)
s=B.q(o,o,C.h,o,o,new B.u(s==null?o:s.j(0.95),o,o,o,o,o,C.ad),o,22,o,o,o,o,o,22)
r=t.e
r=B.d(r.length===0?"Trecho grifado":r,o,2,C.v,o,o,o,o,o,o)
q=B.a([t.f==="voz"?"Por voz":"Manual"],u)
p=t.r
if(p.length!==0)q.push(p)
p=t.w
if(p.length!==0)q.push(new B.a8(p,new D.czx(),B.a0(p).i("a8<1,c>")).a3(0," "))
w.push(B.hw(!1,o,!0,o,!0,o,o,o,!0,o,o,s,o,o,o,o,o,new D.czy(m,d,t),!1,o,o,o,o,o,B.d(C.c.a3(q," \xb7 "),o,2,C.v,o,o,o,o,o,o),o,r,B.aW(o,o,o,o,A.a2y,o,o,new D.czz(m,d,t),o,o,o,"Remover este grifo",o),o))}w=B.bv(!0,o,w,o,o,o,o,o,C.C,!0)
v=B.a([],l)
for(u=J.bC(m.Q,new D.czA(),x.N).dc(0),u=B.dc(u,u.r,B.N(u).c),t=u.$ti.c;u.q();){s=u.d
if(s==null)s=t.a(s)
v.push(B.dx(B.d("Apagar "+s,o,o,o,o,o,o,o,o,o),o,o,o,new D.czB(m,d,s),o,o))}v.push(B.dx(A.eeD,o,o,o,new D.czC(m,d),o,o))
C.c.v(k,B.a([C.L,new B.c_(C.ac,o,o,j,o),C.N,new B.bd(A.aFM,w,o),B.cs(C.aA,v,C.aM,o,0,8)],l))}return B.cj(!0,new B.bd(new B.aB(0,1/0,0,n.a.b*0.86),B.dE(new B.B(A.b1W,B.w(k,C.j,o,C.d,C.J,0,C.i),o),o,C.E,o,o,o,o,!1,C.C),o),C.W,!0)},
$S:39}
D.czu.prototype={
$0(){B.ai(this.b,!1).aG(null)
var w=this.a
w.l(new D.czt(w))},
$S:0}
D.czt.prototype={
$0(){var w=this.a
w.at=!0
w.ax=!1},
$S:0}
D.czv.prototype={
$0(){B.ai(this.b,!1).aG(null)
this.a.FH()},
$S:0}
D.czw.prototype={
$1(d){B.ai(this.a,!1).aG(null)
B.GG(new D.czs(this.b,d),x.as)},
$S:z+25}
D.czs.prototype={
$0(){var w=this.a
if(w.e!=null)D.dVU(w,this.b)},
$S:11}
D.czx.prototype={
$1(d){return"#"+d},
$S:7}
D.czy.prototype={
$0(){B.ai(this.b,!1).aG(null)
B.GG(new D.czr(this.a,this.c),x.H)},
$S:0}
D.czr.prototype={
$0(){return this.a.ux(this.b)},
$S:4}
D.czz.prototype={
$0(){var w,v
B.ai(this.b,!1).aG(null)
w=this.a
v=J.cm(w.Q,new D.czq(this.c))
v=B.G(v,v.$ti.i("M.E"))
w.QS(v,"Grifo removido")},
$S:0}
D.czq.prototype={
$1(d){return d!==this.a},
$S:z+0}
D.czA.prototype={
$1(d){return d.d},
$S:z+26}
D.czB.prototype={
$0(){var w,v,u
B.ai(this.b,!1).aG(null)
w=this.a
v=this.c
u=J.cm(w.Q,new D.czp(v))
u=B.G(u,u.$ti.i("M.E"))
w.QS(u,"Grifos "+v+" apagados")},
$S:0}
D.czp.prototype={
$1(d){return d.d!==this.a},
$S:z+0}
D.czC.prototype={
$0(){B.ai(this.b,!1).aG(null)
this.a.QS(A.l7,"Grifos apagados")},
$S:0}
D.cAw.prototype={
$0(){var w=0,v=B.l(x.H),u=this,t,s
var $async$$0=B.h(function(d,e){if(d===1)return B.i(e,v)
for(;;)switch(w){case 0:t=u.a
w=2
return B.b(D.a5C(t.a.c.a+"-"+t.gcB().a),$async$$0)
case 2:s=e
if(t.c!=null)t.l(new D.cAv(t,s))
w=3
return B.b(D.aXc(t.a.c,t.gcB(),s.k(0,t.a.c.a+"-"+t.gcB().a)),$async$$0)
case 3:return B.j(null,v)}})
return B.k($async$$0,v)},
$S:4}
D.cAv.prototype={
$0(){return this.a.e=this.b},
$S:0}
D.cAx.prototype={
$0(){var w=this.a
return w.l(new D.cAu(w))},
$S:0}
D.cAu.prototype={
$0(){var w=this.a
return w.dx=!w.dx},
$S:0}
D.cAy.prototype={
$0(){var w=this.a
return w.NY(w.a.c.w,"Endere\xe7o oficial copiado.")},
$S:0}
D.cAA.prototype={
$0(){var w,v=this,u=v.b
if(u!=="Artigo"&&v.a.at)v.a.ayQ()
w=v.a
w.l(new D.cAt(w,u))},
$S:0}
D.cAt.prototype={
$0(){return this.a.w=this.b},
$S:0}
D.cAB.prototype={
$2(d,e){var w,v,u=$.cB(),t=u.gf_(),s=!1
if(t!=null){w=t.a
v=this.a
if(w===v.gGT()||w===v.gP9()){w=u.r||u.w
s=w}}e.toString
return new B.CN(e,s,C.o,72,null)},
$S:1221}
D.cAC.prototype={
$0(){B.ai(this.a,!1).aG(null)
return null},
$S:0}
D.cAD.prototype={
$2(d,e){var w=$.cB().gf_(),v=this.a,u=!0
if(!v.gmi())if(w!=null){u=w.a
u=u!==v.gGT()&&u!==v.gP9()}if(u)return C.bg
return B.dBR(new D.cAs(v),null,null,!0,null)},
$S:76}
D.cAs.prototype={
$0(){var w=$.aM.aM$.x.h(0,this.a.k1)
if(w!=null)B.ub(w,0.32,C.jD,C.dF,C.dS)},
$S:0}
D.cAE.prototype={
$0(){return this.a.fy.f8(0,C.dF,C.dS)},
$S:0}
D.cAF.prototype={
$0(){return this.a.FB(1)},
$S:0}
D.cAG.prototype={
$0(){return this.a.FB(-1)},
$S:0}
D.cAH.prototype={
$0(){var w=this.a
return w.l(new D.cAr(w))},
$S:0}
D.cAr.prototype={
$0(){var w=this.a
return w.fr=!w.fr},
$S:0}
D.cAz.prototype={
$0(){var w,v=this.a,u=this.b
v.l(new D.cAp(v,u))
w=v.cy
if(w.length!==0){v.l(new D.cAq(v))
v.FK(w,u.a)}else if(v.as!=null&&!v.ax)v.b9F(u.a)},
$S:0}
D.cAp.prototype={
$0(){var w=this.a
w.CW=this.b.a
w.ch=!0},
$S:0}
D.cAq.prototype={
$0(){return this.a.cy=A.l7},
$S:0}
D.cEE.prototype={
$0(){var w=this.c
return Ac.aW3(this.b,Ad.dAT(null,C.o,C.uE,null,w.d,w.e,"P\xedlula do artigo \xb7 "+this.a.a.c.a,w.a+" \xb7 "+w.b,w.c))},
$S:0}
D.dw0.prototype={
$2(d,e){var w=this.a,v=w.a
return w.a=B.aa(v,d,e)},
$S:36}
D.dxQ.prototype={
$0(){return this.a},
$S:z+27}
D.dxR.prototype={
$2(d,e){var w=this,v=w.a,u=w.b,t=w.c,s=w.d,r=w.e,q=D.dGU(d.b,v,t,u,s,r),p=C.m.ag(D.dGU(e.b,v,t,u,s,r),q)
return p!==0?p:C.m.ag(d.a,e.a)},
$S:z+28}
D.doq.prototype={
$1(d){return d.a.length!==0},
$S:z+29}
D.djy.prototype={
$1(d){return d.length>=4},
$S:1}
D.djz.prototype={
$1(d){return"titulo.ilike.%"+d+"%"},
$S:7}
D.djA.prototype={
aV6(d){var w=0,v=B.l(x.K),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$$1=B.h(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:g=d.a
f=B.a(["id","video_id","titulo","sobre_aula","duracao_segundos","ordem",g==="areas"?"thumb":"thumbnail"],x.s)
if(d.r)f.push("area")
q=C.c.a3(f,",")
t=4
w=7
return B.b(r.a.a1(d.d).aI(0,q).jt(r.b).bR(120).aJ(0,C.bk),$async$$1)
case 7:p=a1
o=B.a([],x.R)
for(f=J.aj(p),k=x.N,j=x.z;f.q();){n=f.gC(f)
i=A3.b01(g,B.c5(n,k,j))
J.bc(o,new D.mn(i.c,i.d,i.r,i.f,i.z,null,0))}u=o
w=1
break
t=2
w=6
break
case 4:t=3
e=s.pop()
m=B.a1(e)
l=B.an(e)
u=A.p6
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return B.j(u,v)
case 2:return B.i(s.at(-1),v)}})
return B.k($async$$1,v)},
$1(d){return this.aV6(d)},
$S:z+30}
D.dem.prototype={
$0(){var w=this.a
w.f=!0
w.e=null},
$S:0}
D.den.prototype={
$0(){var w=this.a
w.d=this.b
w.f=!1},
$S:0}
D.deo.prototype={
$0(){var w=this.a
w.e=this.b
w.f=!1},
$S:0}
D.dej.prototype={
$1(d){var w=this.a
return new D.Q_(w.a,w.b,null)},
$S:z+31}
D.del.prototype={
$0(){return this.a.baa(this.b)},
$S:0}
D.dek.prototype={
$3(d,e,f){return A.aVN},
$S:62}
D.dep.prototype={
$0(){return this.a.Cu(!0)},
$S:0}
D.deq.prototype={
$0(){return this.a.Cu(!0)},
$S:0}
D.der.prototype={
$0(){return this.a.Cu(!0)},
$S:4}
D.car.prototype={
$1(d){var w,v
if(d.k(0,C.az)&&d.k(0,C.aB)){w=this.a.gBD().k3
return B.bM(31,w.J()>>>16&255,w.J()>>>8&255,w.J()&255)}if(d.k(0,C.aB))return null
if(d.k(0,C.az)){w=this.a.gBD()
v=w.Q
return v==null?w.y:v}return null},
$S:29};(function aliases(){var w=D.ang.prototype
w.b3y=w.p})();(function installTearOffs(){var w=a._instance_1u,v=a._instance_0u,u=a._static_0,t=a.installInstanceTearOff,s=a._static_1
w(D.afy.prototype,"gbvd","a_Q",4)
var r
v(r=D.alj.prototype,"gaCr","bw5",1)
w(r,"gbdk","bdl",9)
w(r,"gbdm","bdn",10)
w(r,"gbdo","bdp",3)
w(r,"gbdi","bdj",12)
u(D,"eAn","els",32)
v(r=D.ajY.prototype,"gatQ","atR",1)
v(r,"gb8L","FF",2)
v(r,"gayh","Bf",2)
v(r,"gb6l","b6m",1)
v(r,"gb6P","b6Q",1)
v(r,"gbB1","bB2",1)
w(r,"gb9H","XD",16)
t(r,"gb9r",0,4,null,["$4"],["b9s"],17,0,0)
v(r,"gb8W","FH",2)
v(r,"gblt","ayQ",1)
v(r,"gasC","b6q",1)
s(D,"eCB","erG",21)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(B.P,[D.Gi,D.hj,D.bFE,D.b9,D.GJ,D.l1,D.kg,D.a9N,D.Dh,D.GF,D.A9,D.mn,D.OG,D.ach])
v(B.bV,[D.b4r,D.b4u,D.b4v,D.b4t,D.bPp,D.bbt,D.djj,D.doM,D.b91,D.bZ5,D.bZ6,D.dpK,D.dpL,D.dpM,D.be8,D.bea,D.doU,D.doV,D.c9_,D.c91,D.c98,D.dv5,D.dv3,D.dv4,D.dyp,D.dy9,D.dya,D.dyc,D.dge,D.dgf,D.dgj,D.dgi,D.dgg,D.dgh,D.dga,D.dgb,D.dg9,D.dgc,D.clR,D.duz,D.dk3,D.dk2,D.cAh,D.cAi,D.cA1,D.cA5,D.cA8,D.cA6,D.cAf,D.czm,D.czc,D.czb,D.cz7,D.cz9,D.cz8,D.czL,D.czM,D.czG,D.czF,D.czE,D.czn,D.cAk,D.cA2,D.cA3,D.czX,D.czW,D.czV,D.czD,D.czw,D.czx,D.czq,D.czA,D.czp,D.doq,D.djy,D.djz,D.djA,D.dej,D.dek,D.car])
v(B.cg,[D.dqA,D.bhg,D.doL,D.dbp,D.dbo,D.dbn,D.be9,D.c90,D.c94,D.c95,D.c93,D.c96,D.c92,D.c97,D.c99,D.c9a,D.c9b,D.c9c,D.dg4,D.dg5,D.dg7,D.dg8,D.dg6,D.dg1,D.dfb,D.bI2,D.bJk,D.cA_,D.cA0,D.czN,D.czO,D.czP,D.cAJ,D.cAI,D.cA4,D.cA7,D.cA9,D.cAa,D.cAb,D.cAc,D.cAd,D.cAe,D.cAg,D.czd,D.cze,D.czf,D.czg,D.czh,D.czi,D.cza,D.czj,D.czk,D.czl,D.czH,D.czI,D.czJ,D.czK,D.cAm,D.cAo,D.czo,D.czT,D.czU,D.czQ,D.czR,D.czS,D.czY,D.czZ,D.cAn,D.cAj,D.czu,D.czt,D.czv,D.czs,D.czy,D.czr,D.czz,D.czB,D.czC,D.cAw,D.cAv,D.cAx,D.cAu,D.cAy,D.cAA,D.cAt,D.cAC,D.cAs,D.cAE,D.cAF,D.cAG,D.cAH,D.cAr,D.cAz,D.cAp,D.cAq,D.cEE,D.dxQ,D.dem,D.den,D.deo,D.del,D.dep,D.deq,D.der])
v(B.a2,[D.arK,D.a3h,D.aJm,D.aHv,D.aHH,D.aLR,D.Ng,D.acG,D.atT,D.avb,D.avJ,D.pP,D.arN,D.aJl,D.aEX,D.aeS,D.aHG,D.aKg,D.aGP,D.aFv,D.ado,D.afH,D.adt,D.aHw,D.arL,D.arM,D.aJo,D.aeU,D.aHJ,D.al9,D.aGR,D.aLT,D.aJn,D.adu,D.aeT,D.aHI,D.aLS,D.al8,D.aGQ,D.aFw,D.agd,D.aTl,D.K_,D.Rh,D.aEY,D.aeK,D.aOZ,D.aP0,D.aP_,D.aK8,D.KC,D.acZ,D.ZZ,D.a6q,D.Yt,D.Yy,D.atY,D.av7])
v(B.cG,[D.clI,D.bfN,D.bbu,D.bbv,D.bbs,D.coo,D.c9o,D.bUp,D.c9v,D.dbq,D.crI,D.dyb,D.duC,D.dg3,D.dg2,D.dgd,D.cAl,D.cAB,D.cAD,D.dw0,D.dxR])
v(B.kr,[D.aHA,D.aPU,D.aLZ])
v(B.eQ,[D.Eu,D.av2,D.YZ,D.apw])
v(B.X,[D.WW,D.PU,D.N0,D.abH,D.Q_,D.Pk,D.Po,D.PZ])
v(B.a6,[D.ang,D.aRQ,D.afy,D.alj,D.aRZ,D.ajY,D.aR7,D.aRY])
u(D.aMY,D.ang)
u(D.caq,B.za)
w(D.ang,B.em)})()
B.bH(b.typeUniverse,JSON.parse('{"arK":{"a2":[],"m":[]},"a3h":{"a2":[],"m":[]},"aJm":{"a2":[],"m":[]},"aHv":{"a2":[],"m":[]},"aHH":{"a2":[],"m":[]},"aLR":{"a2":[],"m":[]},"Ng":{"a2":[],"m":[]},"acG":{"a2":[],"m":[]},"atT":{"a2":[],"m":[]},"aHA":{"b3":[]},"aPU":{"b3":[]},"avb":{"a2":[],"m":[]},"avJ":{"a2":[],"m":[]},"WW":{"X":[],"m":[]},"pP":{"a2":[],"m":[]},"aMY":{"a6":["WW"]},"arN":{"a2":[],"m":[]},"aJl":{"a2":[],"m":[]},"aEX":{"a2":[],"m":[]},"aeS":{"a2":[],"m":[]},"aHG":{"a2":[],"m":[]},"aKg":{"a2":[],"m":[]},"aGP":{"a2":[],"m":[]},"aFv":{"a2":[],"m":[]},"ado":{"a2":[],"m":[]},"afH":{"a2":[],"m":[]},"adt":{"a2":[],"m":[]},"aHw":{"a2":[],"m":[]},"arL":{"a2":[],"m":[]},"arM":{"a2":[],"m":[]},"aJo":{"a2":[],"m":[]},"aeU":{"a2":[],"m":[]},"aHJ":{"a2":[],"m":[]},"al9":{"a2":[],"m":[]},"aGR":{"a2":[],"m":[]},"aLT":{"a2":[],"m":[]},"aJn":{"a2":[],"m":[]},"adu":{"a2":[],"m":[]},"aeT":{"a2":[],"m":[]},"aHI":{"a2":[],"m":[]},"aLS":{"a2":[],"m":[]},"al8":{"a2":[],"m":[]},"aGQ":{"a2":[],"m":[]},"aFw":{"a2":[],"m":[]},"agd":{"a2":[],"m":[]},"aTl":{"a2":[],"m":[]},"K_":{"a2":[],"m":[]},"Rh":{"a2":[],"m":[]},"aEY":{"a2":[],"m":[]},"aeK":{"a2":[],"m":[]},"PU":{"X":[],"m":[]},"aRQ":{"a6":["PU"]},"aOZ":{"a2":[],"m":[]},"aP0":{"a2":[],"m":[]},"aP_":{"a2":[],"m":[]},"aK8":{"a2":[],"m":[]},"KC":{"a2":[],"m":[]},"acZ":{"a2":[],"m":[]},"ZZ":{"a2":[],"m":[]},"N0":{"X":[],"m":[]},"abH":{"X":[],"m":[]},"afy":{"a6":["N0"]},"alj":{"a6":["abH"]},"a6q":{"a2":[],"m":[]},"aLZ":{"b3":[]},"Q_":{"X":[],"m":[]},"aRZ":{"a6":["Q_"]},"Yt":{"a2":[],"m":[]},"Yy":{"a2":[],"m":[]},"Po":{"X":[],"m":[]},"Pk":{"X":[],"m":[]},"ajY":{"a6":["Pk"]},"aR7":{"a6":["Po"]},"atY":{"a2":[],"m":[]},"PZ":{"X":[],"m":[]},"ach":{"br":[]},"aRY":{"a6":["PZ"]},"av7":{"a2":[],"m":[]}}'))
var y={d:"CAP\xcdTULO I \u203a DAS NORMAS FUNDAMENTAIS DO PROCESSO CIVIL",g:"CAP\xcdTULO II \u203a DA APLICA\xc7\xc3O DAS NORMAS PROCESSUAIS",p:"LIVRO II \u203a DA FUN\xc7\xc3O JURISDICIONAL \u203a T\xcdTULO I \u203a DA JURISDI\xc7\xc3O E DA A\xc7\xc3O",k:"LIVRO II \u203a DA FUN\xc7\xc3O JURISDICIONAL \u203a T\xcdTULO II \u203a CAP\xcdTULO II \u203a DA COOPERA\xc7\xc3O INTERNACIONAL \u203a SE\xc7\xc3O I \u203a DISPOSI\xc7\xd5ES GERAIS",o:"LIVRO II \u203a DA FUN\xc7\xc3O JURISDICIONAL \u203a T\xcdTULO II \u203a DOS LIMITES DA JURISDI\xc7\xc3O NACIONAL",l:"N\xe3o encontrei videoaula deste tema agora. Confira a conex\xe3o e toque em tentar de novo.",j:"Os termos que aparecem no artigo ou s\xe3o necess\xe1rios para entender a frase dele sem trocar o sentido.",B:"mapas/personagem-codigo-penal-art1-legalidade.jpg",f:"mapas/personagem-codigo-penal-art2-tempo.jpg"}
var x=(function rtii(){var w=B.H
return{G:w("jx"),M:w("a_<c,P>"),l:w("a_<c,c>"),P:w("c9<c>"),I:w("jO"),r:w("a9<~>"),Q:w("dv<t,L<b9>>"),c:w("kg"),V:w("r<bx>"),W:w("r<C>"),m:w("r<lb>"),A:w("r<iM>"),D:w("r<a9<L<mn>>>"),o:w("r<ir<a6<X>>>"),x:w("r<GJ>"),Z:w("r<kg>"),k:w("r<fH>"),E:w("r<L<c>>"),J:w("r<U<c,P>>"),X:w("r<U<c,@>>"),n:w("r<b9>"),d:w("r<aq>"),v:w("r<f0>"),U:w("r<hj>"),aw:w("r<+numero,texto(c,c)>"),bt:w("r<+texto,titulo(c,c)>"),a:w("r<+fim,inicio(S,S)>"),c6:w("r<+itens,nota,titulo(L<c>,c,c)>"),cK:w("r<+fim,inicio,palavra(t,t,c)>"),_:w("r<+fim,inicio,linha,trecho(t,t,t,c)>"),F:w("r<fY>"),s:w("r<c>"),aY:w("r<jW>"),c0:w("r<bl>"),e:w("r<o>"),h:w("r<Eu>"),R:w("r<mn>"),p:w("r<m>"),Y:w("r<t>"),B:w("c1<a6<X>>"),d0:w("L<b9>"),K:w("L<mn>"),j:w("L<@>"),c_:w("aX<c,c>"),cg:w("U<c,@>"),f:w("U<@,@>"),cw:w("a8<c,c>"),w:w("d7"),as:w("bL"),C:w("P"),a0:w("qi"),bm:w("a9N"),a_:w("OG"),at:w("cf<c>"),N:w("c"),L:w("b2<v>"),t:w("b2<S>"),O:w("F<c>"),b8:w("F<YZ>"),b:w("mn"),bL:w("Y<L<c>>"),cx:w("Y<b9>"),aq:w("Y<+texto,titulo(c,c)>"),aQ:w("Y<+itens,nota,titulo(L<c>,c,c)>"),bw:w("Y<c>"),cF:w("Y<mn>"),q:w("f5"),bc:w("bZ<C?>"),y:w("A"),i:w("S"),z:w("@"),S:w("t"),T:w("Gi?"),bU:w("L<kg>?"),g:w("L<@>?"),aa:w("av?"),cC:w("OG?"),aD:w("c?"),u:w("A?"),H:w("~")}})();(function constants(){var w=a.makeConstList
A.ayC=new D.apw(0,"salvar")
A.U4=new D.apw(1,"remover")
A.aEF=new B.az(W.vG,C.ay,W.vG,C.ay)
A.aFM=new B.aB(0,1/0,0,220)
A.aFR=new B.aB(36,1/0,29,1/0)
A.aG_=new B.aB(19,1/0,19,1/0)
A.aGr=new B.u(C.w,null,null,B8.tj,null,null,C.k)
A.II=new B.ar(C.R,1,C.A,-1)
A.aFt=new B.bi(A.II,C.z,A.II,C.z)
A.aHg=new B.u(C.R,null,A.aFt,null,null,null,C.k)
A.aF_=new B.ar(C.Jy,1,C.A,-1)
A.aFg=new B.bi(C.z,C.z,A.aF_,C.z)
A.aHs=new B.u(null,null,A.aFg,null,null,null,C.k)
A.aVA=new B.C(1,0.8627450980392157,0.9058823529411765,0.9607843137254902,C.p)
A.UB=new B.ar(A.aVA,1,C.A,-1)
A.aFy=new B.bi(A.UB,C.z,A.UB,C.z)
A.aHK=new B.u(C.f,null,A.aFy,null,null,null,C.k)
A.aFl=new B.bi(A.II,C.z,C.z,C.z)
A.aHO=new B.u(C.R,null,A.aFl,null,null,null,C.k)
A.aHZ=new B.u(C.q0,null,null,null,null,null,C.k)
A.aVh=new B.C(1,0.058823529411764705,0.058823529411764705,0.07450980392156863,C.p)
A.Vb=new B.u(A.aVh,null,null,C.jf,null,null,C.k)
A.aIh=new B.u(S.or,null,null,null,null,null,C.k)
A.aLC=new D.ach()
A.a1W=new B.a3(A_.m5,54,C.a8,null,null,null)
A.Wa=new B.cP(C.x,null,null,A.a1W,null)
A.bvh=new D.a6q("volume",32,C.f,null)
A.aOA=new B.cP(C.x,null,null,A.bvh,null)
A.aQe=new B.C(1,0.23137254901960785,0.1843137254901961,0.07450980392156863,C.p)
A.aQo=new B.C(0.8,0.06666666666666667,0.06666666666666667,0.0784313725490196,C.p)
A.aQH=new B.C(1,0.8313725490196079,0.6862745098039216,0.21568627450980393,C.p)
A.Bo=new B.C(1,0.09019607843137255,0.1450980392156863,0.32941176470588235,C.p)
A.Xq=new B.C(1,0.22745098039215686,0.1803921568627451,0.0196078431372549,C.p)
A.K7=new B.C(1,0.1607843137254902,0.1450980392156863,0.1411764705882353,C.p)
A.aUr=new B.C(1,0.10588235294117647,0.10588235294117647,0.12549019607843137,C.p)
A.BE=new B.C(1,0.8431372549019608,0.8627450980392157,0.9019607843137255,C.p)
A.Kk=new B.C(0.30196078431372547,0.9921568627450981,0.9019607843137255,0.5411764705882353,C.p)
A.aVH=new B.h3(C.ob,!0,null,null)
A.N3=new B.ag(62374,"MaterialIcons",!1)
A.btS=new B.a3(A.N3,44,C.lL,null,null,null)
A.aND=new B.cP(C.x,null,null,A.btS,null)
A.aVN=new B.h3(S.or,!0,A.aND,null)
A.bp3=new B.a3(A_.m5,44,C.a8,null,null,null)
A.dPn=new B.o(!0,C.a8,null,null,null,null,13.5,C.aI,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.ejw=new B.D("Imagem ainda n\xe3o gerada para este artigo.",null,A.dPn,C.K,null,null,null,null,null,null,null)
A.c46=w([A.bp3,C.Y,A.ejw],x.p)
A.aVV=new B.e8(C.C,C.d,C.J,C.j,null,C.i,null,0,A.c46,null)
A.YG=new B.hu(1,null,null,null,Aa.mZ,null)
A.b_F=new B.b6(19e5)
A.b0H=new B.O(0,42,0,42)
A.b0K=new B.O(0,4,0,36)
A.b0Y=new B.O(10,10,10,6)
A.b16=new B.O(12,10,14,10)
A.b1e=new B.O(12,7,8,7)
A.b1u=new B.O(14,9,16,9)
A.b1A=new B.O(16,10,16,12)
A.b1I=new B.O(16,12,16,36)
A.b1W=new B.O(16,16,16,20)
A.b24=new B.O(16,24,16,28)
A.ZN=new B.O(16,4,16,36)
A.b2m=new B.O(16,9,16,9)
A.b2q=new B.O(18,13,18,16)
A.b2s=new B.O(18,14,18,14)
A.Lr=new B.O(18,20,18,20)
A.b2O=new B.O(20,14,20,14)
A.b2P=new B.O(20,14,20,22)
A.b2S=new B.O(20,16,10,8)
A.b39=new B.O(20,8,16,12)
A.b3Q=new B.O(32,0,0,0)
A.b3T=new B.O(46,20,18,24)
A.a_w=new B.O(8,8,16,4)
A.LF=new B.O(9,5,9,5)
A.wf=new B.o(!0,C.bU,null,null,null,null,12,C.a_,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.eg4=new B.D("IDEIA CENTRAL",null,A.wf,null,null,null,null,null,null,null,null)
A.b4J=new B.aN(1,C.P,A.eg4,null)
A.egR=new B.D("Anota\xe7\xe3o do grifo",null,B2.SS,null,null,null,null,null,null,null,null)
A.aRG=new B.C(1,0.7215686274509804,0.7215686274509804,0.7529411764705882,C.p)
A.dQk=new B.o(!0,A.aRG,null,null,null,null,12.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.ebM=new B.D("Salva junto do trecho, na sua conta.",null,A.dQk,null,null,null,null,null,null,null,null)
A.cjT=w([A.egR,A.ebM],x.p)
A.aW0=new B.e8(C.C,C.d,C.e,C.n,null,C.i,null,0,A.cjT,null)
A.b5e=new B.aN(1,C.P,A.aW0,null)
A.dUU=new B.o(!0,A.BE,null,null,null,null,12.5,C.aI,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e7N=new B.D("Cena ilustrativa do artigo",null,A.dUU,null,null,null,null,null,null,null,null)
A.b5p=new B.aN(1,C.P,A.e7N,null)
A.auS=new B.o(!0,C.aE,null,null,null,null,11,C.a_,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e6x=new B.D("ANOTA\xc7\xd5ES",null,A.auS,null,null,null,null,null,null,null,null)
A.b5Z=new B.aN(8,C.P,A.e6x,null)
A.e9X=new B.D("PEGADINHAS DO ARTIGO",null,A.wf,null,null,null,null,null,null,null,null)
A.b69=new B.aN(1,C.P,A.e9X,null)
A.dWB=new B.o(!0,C.bo,null,null,null,null,13,C.I,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e4d=new B.D("Grifo pronto",null,A.dWB,null,null,null,null,null,null,null,null)
A.b6a=new B.aN(1,C.P,A.e4d,null)
A.bkw=new B.ag(58041,"MaterialIcons",!1)
A.a0x=new B.ag(58128,"MaterialIcons",!1)
A.bl_=new B.ag(58887,"MaterialIcons",!1)
A.a0Z=new B.ag(61378,"MaterialIcons",!1)
A.blv=new B.ag(61487,"MaterialIcons",!1)
A.bly=new B.ag(61572,"MaterialIcons",!0)
A.blF=new B.ag(61713,"MaterialIcons",!1)
A.blQ=new B.ag(61877,"MaterialIcons",!1)
A.a1a=new B.ag(62080,"MaterialIcons",!1)
A.bm6=new B.ag(62163,"MaterialIcons",!1)
A.a1h=new B.ag(62472,"MaterialIcons",!1)
A.bmq=new B.ag(62600,"MaterialIcons",!1)
A.Do=new B.ag(984862,"MaterialIcons",!1)
A.bn3=new B.a3(BL.MK,20,C.f,null,null,null)
A.bnc=new B.a3(C.dv,21,C.bU,null,null,null)
A.bnN=new B.a3(C.kU,20,C.bU,null,null,null)
A.boI=new B.a3(C.kY,46,C.bU,null,null,null)
A.boN=new B.a3(Ak.oN,null,A4.Bb,null,null,null)
A.boT=new B.a3(A.Do,23,C.bU,null,null,null)
A.a1P=new B.a3(C.cN,26,null,null,null,null)
A.bpP=new B.a3(Bb.uu,20,C.bU,null,null,null)
A.bqy=new B.a3(As.du,20,A4.Bb,null,null,null)
A.brz=new B.a3(A.a0x,20,C.bo,null,null,null)
A.brM=new B.a3(C.dT,34,C.f,null,null,null)
A.bsH=new B.a3(BB.nh,20,C.f,null,null,null)
A.bsY=new B.a3(As.du,18,A4.Bb,null,null,null)
A.bme=new B.ag(62291,"MaterialIcons",!1)
A.bt8=new B.a3(A.bme,null,null,null,null,null)
A.btg=new B.a3(C.c0,15,C.c4,null,null,null)
A.btL=new B.a3(A_.m5,17,C.c4,null,null,null)
A.a2y=new B.a3(BO.jt,null,C.eG,null,null,null)
A.buJ=new B.a3(Ak.oN,null,I.ds,null,null,null)
A.bvG=new D.Ng(1,"A lei precisa existir antes da conduta",null,null,null,null)
A.bvH=new D.Ng(7,"Crime fora do Brasil, lei brasileira alcan\xe7ando",null,null,null,null)
A.as=new D.av2(0,"essencial")
A.bF=new D.av2(1,"alta")
A.bwb=new B.fT(null,null,null,null,null,null,null,null,null,null,null,"Escreva sua anota\xe7\xe3o sobre este artigo...",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
A.c0d=w([C.tL,E.kC],x.W)
A.bVi=new B.b1(C.aX,C.ba,C.T,A.c0d,null,null)
A.aSm=new B.C(1,0.7019607843137254,0.058823529411764705,0.19215686274509805,C.p)
A.cfk=w([C.kE,C.o,A.aSm],x.W)
A.bVL=new B.b1(C.aX,C.ba,C.T,A.cfk,null,null)
A.chh=w(["Janeiro: a pessoa vende o produto X, ainda sem lei definindo isso como crime.","Fevereiro: a lei nova \xe9 publicada e entra em vigor, definindo a conduta como crime, com pena prevista.","Depois: tentam punir o fato de janeiro, mas n\xe3o pode, porque a lei de fevereiro n\xe3o \xe9 anterior ao fato."],x.s)
A.bml=new B.ag(62532,"MaterialIcons",!1)
A.doY=new D.hj("Linha do tempo","Janeiro, fevereiro e depois","A data do fato decide qual lei pode alcan\xe7ar a conduta.",A.chh,A.bml,C.u,null,C.u)
A.blu=new B.ag(61485,"MaterialIcons",!1)
A.doX=new D.hj("Fato em janeiro","N\xe3o pode ser punido pela lei de fevereiro","Quando a pessoa agiu, ainda n\xe3o havia lei anterior definindo a conduta como crime.",C.u,A.blu,C.u,null,C.u)
A.dp1=new D.hj("Fato depois da lei","A\xed sim pode responder","Se a pessoa pratica a conduta depois que a lei j\xe1 est\xe1 vigente, pode responder pelo crime e pela pena previstos nela.",C.u,BT.D7,C.u,null,C.u)
A.dp4=new D.hj("Pena que aumenta depois","E se s\xf3 a pena aumentar depois?","A pena maior nova n\xe3o alcan\xe7a o fato antigo para prejudicar a pessoa. Vale a previs\xe3o que j\xe1 existia quando a conduta foi praticada, salvo lei posterior mais favor\xe1vel, na regra do art. 2\xba.",C.u,M.N5,C.u,null,C.u)
A.bX8=w([A.doY,A.doX,A.dp1,A.dp4],x.U)
A.fe5=new D.l1("Caput","Ficam sujeitos \xe0 lei brasileira, embora cometidos no estrangeiro:","Crime cometido fora do Brasil ainda pode ser punido pela lei brasileira.","\xc9 a ideia central: o lugar \xe9 fora, mas a lei que alcan\xe7a pode ser a daqui.","O caput abre a porta da extraterritorialidade. Ele n\xe3o lista crime nenhum: s\xf3 avisa que os casos seguintes, mesmo praticados no estrangeiro, ficam sujeitos \xe0 lei brasileira. Quem entra nessa porta \xe9 definido pelos incisos I e II e pelo par\xe1grafo 3\xba.","Caput \xe9 a regra geral, os incisos dizem quais crimes entram.","Fun\xe7\xe3o: anunciar a exce\xe7\xe3o \xe0 territorialidade. Sem os incisos, o caput sozinho n\xe3o alcan\xe7a crime nenhum.")
A.fe2=new D.l1("Inciso I","I - os crimes:","Estes crimes l\xe1 fora respondem aqui de forma direta, sem condi\xe7\xe3o.","\xc9 o grupo forte do artigo: a lei brasileira alcan\xe7a e pronto.","O inciso I re\xfane os crimes que atingem o Brasil de forma mais grave. Para eles n\xe3o se pedem as cinco condi\xe7\xf5es do par\xe1grafo 2\xba, e o par\xe1grafo 1\xba ainda manda punir mesmo que a pessoa j\xe1 tenha sido absolvida ou condenada no estrangeiro.","Inciso I \xe9 direto, sem lista de condi\xe7\xf5es.","Fun\xe7\xe3o: separar o grupo incondicionado. As al\xedneas a a d dizem quais s\xe3o esses crimes.")
A.fdV=new D.l1("Inciso I, Al\xednea a","a) contra a vida ou a liberdade do Presidente da Rep\xfablica;","Atentar contra o Presidente l\xe1 fora \xe9 responder pela lei brasileira.","Vale para a vida e para a liberdade do Presidente, onde quer que o fato aconte\xe7a.","A prote\xe7\xe3o \xe9 \xe0 pessoa do Presidente da Rep\xfablica, contra crime contra a vida ou contra a liberdade. Como est\xe1 no inciso I, n\xe3o depende de condi\xe7\xe3o nenhuma e vale mesmo com absolvi\xe7\xe3o ou condena\xe7\xe3o no estrangeiro, pelo par\xe1grafo 1\xba.","Presidente atingido l\xe1 fora, lei brasileira direta.","Quem entra: quem pratica crime contra a vida ou a liberdade do Presidente. Efeito: puni\xe7\xe3o pela lei brasileira sem condi\xe7\xf5es.")
A.fdU=new D.l1("Inciso I, Al\xednea b","b) contra o patrim\xf4nio ou a f\xe9 p\xfablica da Uni\xe3o, do Distrito Federal, de Estado, de Territ\xf3rio, de Munic\xedpio, de empresa p\xfablica, sociedade de economia mista, autarquia ou funda\xe7\xe3o institu\xedda pelo Poder P\xfablico;","Mexeu com o dinheiro ou a f\xe9 p\xfablica do Poder P\xfablico l\xe1 fora, responde aqui.","Uni\xe3o, Estados, Munic\xedpios e as entidades p\xfablicas entram nessa prote\xe7\xe3o.","A al\xednea protege o patrim\xf4nio e a f\xe9 p\xfablica de todos os entes e entidades do Poder P\xfablico listados. Crime praticado no estrangeiro contra esse patrim\xf4nio ou essa f\xe9 p\xfablica fica sujeito \xe0 lei brasileira de forma direta, sem as condi\xe7\xf5es do par\xe1grafo 2\xba.","Patrim\xf4nio e f\xe9 p\xfablica protegidos em qualquer pa\xeds.","Quem entra: quem atinge patrim\xf4nio ou f\xe9 p\xfablica dos entes listados. Efeito: alcance direto da lei brasileira.")
A.fe3=new D.l1("Inciso I, Al\xednea c","c) contra a administra\xe7\xe3o p\xfablica, por quem est\xe1 a seu servi\xe7o;","Quem serve \xe0 administra\xe7\xe3o e delinque contra ela l\xe1 fora responde aqui.","O detalhe \xe9 o autor: precisa estar a servi\xe7o da administra\xe7\xe3o p\xfablica.","N\xe3o \xe9 qualquer crime contra a administra\xe7\xe3o p\xfablica no estrangeiro: a al\xednea exige que o autor esteja a servi\xe7o dela. Cumprido isso, o alcance \xe9 direto, como todo o inciso I.","Servidor a servi\xe7o da administra\xe7\xe3o, crime l\xe1 fora, lei daqui.","Quem entra: a pessoa a servi\xe7o da administra\xe7\xe3o p\xfablica. Sem esse v\xednculo, a al\xednea n\xe3o se aplica.")
A.fe1=new D.l1("Inciso I, Al\xednea d","d) de genoc\xeddio, quando o agente for brasileiro ou domiciliado no Brasil;","Genoc\xeddio por brasileiro ou domiciliado no Brasil responde pela lei brasileira.","O v\xednculo que importa aqui \xe9 o do agente com o Brasil.","O genoc\xeddio entra no grupo direto quando o agente \xe9 brasileiro ou domiciliado no Brasil, mesmo com o fato praticado no estrangeiro. N\xe3o se pedem as condi\xe7\xf5es do par\xe1grafo 2\xba.","Genoc\xeddio com agente ligado ao Brasil, alcance direto.","Quem entra: brasileiro ou domiciliado no Brasil que pratica genoc\xeddio. Efeito: lei brasileira sem condi\xe7\xf5es.")
A.feb=new D.l1("Inciso II","II - os crimes:","Estes crimes l\xe1 fora s\xf3 respondem aqui se as condi\xe7\xf5es se juntarem.","\xc9 o grupo condicionado: a porta existe, mas tem fechadura.","O inciso II tamb\xe9m alcan\xe7a crime praticado no estrangeiro, mas a aplica\xe7\xe3o da lei brasileira depende das cinco condi\xe7\xf5es cumulativas do par\xe1grafo 2\xba. Faltando uma, a lei brasileira n\xe3o se aplica por este caminho.","Inciso II s\xf3 com as cinco condi\xe7\xf5es do par\xe1grafo 2\xba.","Fun\xe7\xe3o: separar o grupo condicionado. As al\xedneas a a c dizem quais crimes, o par\xe1grafo 2\xba diz quando.")
A.fe_=new D.l1("Inciso II, Al\xednea a","a) que, por tratado ou conven\xe7\xe3o, o Brasil se obrigou a reprimir;","Crime que o Brasil prometeu reprimir por tratado pode responder aqui.","A promessa internacional abre a porta, as condi\xe7\xf5es decidem.","Se um tratado ou conven\xe7\xe3o obriga o Brasil a reprimir aquele crime, ele entra no inciso II. Mas continua sendo grupo condicionado: a lei brasileira s\xf3 se aplica com as cinco condi\xe7\xf5es do par\xe1grafo 2\xba.","Tratado obriga a reprimir, condi\xe7\xf5es do par\xe1grafo 2\xba decidem.","Quem entra: crime coberto por tratado ou conven\xe7\xe3o assumido pelo Brasil. Efeito: alcance condicionado.")
A.fe6=new D.l1("Inciso II, Al\xednea b","b) praticados por brasileiro;","Brasileiro que delinque l\xe1 fora pode responder aqui, com condi\xe7\xf5es.","Ser brasileiro abre a porta, mas n\xe3o dispensa as cinco condi\xe7\xf5es.","O crime praticado por brasileiro no estrangeiro entra no inciso II. Para a lei brasileira se aplicar, ainda precisam se juntar as condi\xe7\xf5es do par\xe1grafo 2\xba, como entrar no Brasil e o fato ser pun\xedvel tamb\xe9m l\xe1 fora.","Autor brasileiro, alcance condicionado ao par\xe1grafo 2\xba.","Quem entra: brasileiro que pratica crime no estrangeiro. Efeito: s\xf3 responde aqui com as cinco condi\xe7\xf5es.")
A.fea=new D.l1("Inciso II, Al\xednea c","c) praticados em aeronaves ou embarca\xe7\xf5es brasileiras, mercantes ou de propriedade privada, quando em territ\xf3rio estrangeiro e a\xed n\xe3o sejam julgados.","Crime em avi\xe3o ou navio brasileiro l\xe1 fora, sem julgamento l\xe1, pode vir para c\xe1.","Vale para aeronave e embarca\xe7\xe3o mercante ou privada, em territ\xf3rio estrangeiro.","A al\xednea cobre crime praticado em aeronave ou embarca\xe7\xe3o brasileira mercante ou de propriedade privada, quando estiver em territ\xf3rio estrangeiro e l\xe1 n\xe3o for julgado. Mesmo assim, \xe9 inciso II: valem as condi\xe7\xf5es do par\xe1grafo 2\xba.","Aeronave ou embarca\xe7\xe3o brasileira sem julgamento l\xe1, com condi\xe7\xf5es.","Quem entra: crime a bordo, em territ\xf3rio estrangeiro e sem julgamento l\xe1. Se j\xe1 houve julgamento l\xe1, a al\xednea n\xe3o abre.")
A.fe9=new D.l1("Par\xe1grafo 1\xba","\xa7 1\xba Nos casos do inciso I, o agente \xe9 punido segundo a lei brasileira, ainda que absolvido ou condenado no estrangeiro.","No inciso I, nem absolvi\xe7\xe3o l\xe1 fora impede a puni\xe7\xe3o aqui.","Condenado l\xe1 tamb\xe9m n\xe3o impede: a lei brasileira pune de qualquer forma.","O par\xe1grafo 1\xba d\xe1 for\xe7a total ao inciso I. Mesmo que o agente j\xe1 tenha sido absolvido ou condenado no estrangeiro pelo mesmo fato, ele \xe9 punido segundo a lei brasileira. \xc9 o contr\xe1rio do inciso II, onde a absolvi\xe7\xe3o l\xe1 fora bloqueia.","Inciso I pune mesmo com absolvi\xe7\xe3o ou condena\xe7\xe3o l\xe1 fora.","Fun\xe7\xe3o: refor\xe7ar o inciso I e afastar o efeito do julgamento estrangeiro nesses casos.")
A.fe0=new D.l1("Par\xe1grafo 2\xba","\xa7 2\xba Nos casos do inciso II, a aplica\xe7\xe3o da lei brasileira depende do concurso das seguintes condi\xe7\xf5es:","No inciso II, a lei brasileira s\xf3 entra com todas as condi\xe7\xf5es juntas.","S\xe3o cinco condi\xe7\xf5es cumulativas: faltou uma, n\xe3o se aplica.","O par\xe1grafo 2\xba \xe9 a fechadura do inciso II. As al\xedneas a a e listam cinco condi\xe7\xf5es que precisam concorrer ao mesmo tempo. \xc9 aqui que a maioria dos casos do inciso II trava.","Par\xe1grafo 2\xba: cinco condi\xe7\xf5es juntas ou nada.","Fun\xe7\xe3o: condicionar o inciso II. Cada al\xednea \xe9 uma condi\xe7\xe3o, todas obrigat\xf3rias.")
A.fdZ=new D.l1("Par\xe1grafo 2\xba, Al\xednea a","a) entrar o agente no territ\xf3rio nacional;","Primeira condi\xe7\xe3o: a pessoa precisa entrar no Brasil.","Sem entrar no territ\xf3rio nacional, a lei brasileira n\xe3o se aplica pelo inciso II.","A entrada do agente no territ\xf3rio nacional \xe9 a condi\xe7\xe3o de abertura do par\xe1grafo 2\xba. Enquanto ele estiver fora, o inciso II n\xe3o produz efeito por este caminho.","Condi\xe7\xe3o 1: entrar no Brasil.","O que pede: presen\xe7a do agente no territ\xf3rio nacional. Sem isso, as outras condi\xe7\xf5es nem s\xe3o examinadas.")
A.fe4=new D.l1("Par\xe1grafo 2\xba, Al\xednea b","b) ser o fato pun\xedvel tamb\xe9m no pa\xeds em que foi praticado;","Segunda condi\xe7\xe3o: o fato tamb\xe9m precisa ser crime l\xe1 fora.","Se no pa\xeds do fato aquilo \xe9 permitido, a lei brasileira n\xe3o alcan\xe7a pelo inciso II.","\xc9 a dupla punibilidade: o fato precisa ser pun\xedvel no Brasil e tamb\xe9m no pa\xeds onde foi praticado. Faltando a punibilidade l\xe1 fora, a condi\xe7\xe3o falha e o inciso II n\xe3o se aplica.","Condi\xe7\xe3o 2: pun\xedvel aqui e l\xe1 fora.","O que pede: crime nos dois pa\xedses. Efeito de faltar: fecha a porta do inciso II.")
A.fdX=new D.l1("Par\xe1grafo 2\xba, Al\xednea c","c) estar o crime inclu\xeddo entre aqueles pelos quais a lei brasileira autoriza a extradi\xe7\xe3o;","Terceira condi\xe7\xe3o: precisa ser crime que admite extradi\xe7\xe3o em tese.","Crime pequeno, que n\xe3o autoriza extradi\xe7\xe3o, fica fora do inciso II.","O crime precisa estar entre aqueles pelos quais a lei brasileira autoriza a extradi\xe7\xe3o. \xc9 um filtro de gravidade: fato leve demais n\xe3o justifica alcan\xe7ar o crime praticado no estrangeiro por este caminho.","Condi\xe7\xe3o 3: crime extradit\xe1vel em tese.","O que pede: crime no rol que autoriza extradi\xe7\xe3o. Sem isso, inciso II n\xe3o se aplica.")
A.fdW=new D.l1("Par\xe1grafo 2\xba, Al\xednea d","d) n\xe3o ter sido o agente absolvido no estrangeiro ou n\xe3o ter a\xed cumprido a pena;","Quarta condi\xe7\xe3o: nada de absolvi\xe7\xe3o ou pena j\xe1 cumprida l\xe1 fora.","Aqui \xe9 o contr\xe1rio do inciso I: julgamento l\xe1 fora bloqueia.","Se o agente j\xe1 foi absolvido no estrangeiro ou j\xe1 cumpriu a pena l\xe1, a condi\xe7\xe3o falha e a lei brasileira n\xe3o se aplica pelo inciso II. Compare com o par\xe1grafo 1\xba, onde isso n\xe3o impede nada.","Condi\xe7\xe3o 4: sem absolvi\xe7\xe3o nem pena cumprida l\xe1.","O que pede: fato ainda n\xe3o resolvido l\xe1 fora. Absolvido ou pena cumprida fecha a porta.")
A.fdT=new D.l1("Par\xe1grafo 2\xba, Al\xednea e","e) n\xe3o ter sido o agente perdoado no estrangeiro ou, por outro motivo, n\xe3o estar extinta a punibilidade, segundo a lei mais favor\xe1vel.","Quinta condi\xe7\xe3o: punibilidade ainda viva, sem perd\xe3o l\xe1 fora.","Perd\xe3o no estrangeiro ou punibilidade extinta encerram o caminho do inciso II.","A \xfaltima condi\xe7\xe3o olha se a punibilidade continua existindo: o agente n\xe3o pode ter sido perdoado no estrangeiro nem estar extinta a punibilidade por outro motivo, segundo a lei mais favor\xe1vel.","Condi\xe7\xe3o 5: punibilidade n\xe3o extinta.","O que pede: punibilidade viva pela lei mais favor\xe1vel. Extinta, o inciso II n\xe3o alcan\xe7a.")
A.fe7=new D.l1("Par\xe1grafo 3\xba","\xa7 3\xba A lei brasileira aplica-se tamb\xe9m ao crime cometido por estrangeiro contra brasileiro fora do Brasil, se, reunidas as condi\xe7\xf5es previstas no par\xe1grafo anterior:","Estrangeiro que atinge brasileiro l\xe1 fora tamb\xe9m pode responder aqui.","Aqui quem liga o caso ao Brasil \xe9 a v\xedtima brasileira.","O par\xe1grafo 3\xba protege a v\xedtima brasileira: crime de estrangeiro contra brasileiro fora do Brasil tamb\xe9m fica sujeito \xe0 lei brasileira, desde que reunidas as condi\xe7\xf5es do par\xe1grafo 2\xba e mais as duas exig\xeancias das al\xedneas a e b.","V\xedtima brasileira l\xe1 fora, com condi\xe7\xf5es e requisi\xe7\xe3o.","Fun\xe7\xe3o: alcan\xe7ar o autor estrangeiro pela v\xedtima brasileira. Sem as condi\xe7\xf5es, n\xe3o se aplica.")
A.fdY=new D.l1("Par\xe1grafo 3\xba, Al\xednea a","a) n\xe3o foi pedida ou foi negada a extradi\xe7\xe3o;","Primeira exig\xeancia: extradi\xe7\xe3o n\xe3o pedida ou negada.","Se a extradi\xe7\xe3o foi pedida e concedida, este caminho n\xe3o \xe9 o usado.","Para o par\xe1grafo 3\xba valer, a extradi\xe7\xe3o do estrangeiro n\xe3o pode ter sido pedida, ou, se pedida, precisa ter sido negada. \xc9 o que justifica julgar aqui em vez de trazer a pessoa para c\xe1 por extradi\xe7\xe3o.","Exig\xeancia 1: extradi\xe7\xe3o n\xe3o pedida ou negada.","O que pede: caminho da extradi\xe7\xe3o fechado ou nem tentado. Sem isso, par\xe1grafo 3\xba n\xe3o abre.")
A.fe8=new D.l1("Par\xe1grafo 3\xba, Al\xednea b","b) houve requisi\xe7\xe3o do Ministro da Justi\xe7a.","Segunda exig\xeancia: o Ministro da Justi\xe7a precisa requisitar.","Sem a requisi\xe7\xe3o, o par\xe1grafo 3\xba n\xe3o se aplica, mesmo com v\xedtima brasileira.","A requisi\xe7\xe3o do Ministro da Justi\xe7a \xe9 a chave final do par\xe1grafo 3\xba. Somada \xe0s condi\xe7\xf5es do par\xe1grafo 2\xba e \xe0 extradi\xe7\xe3o n\xe3o pedida ou negada, ela autoriza aplicar a lei brasileira ao estrangeiro que atingiu brasileiro fora do Brasil.","Exig\xeancia 2: requisi\xe7\xe3o do Ministro da Justi\xe7a.","O que pede: ato do Ministro da Justi\xe7a. \xc9 condi\xe7\xe3o obrigat\xf3ria, n\xe3o detalhe.")
A.a49=w([A.fe5,A.fe2,A.fdV,A.fdU,A.fe3,A.fe1,A.feb,A.fe_,A.fe6,A.fea,A.fe9,A.fe0,A.fdZ,A.fe4,A.fdX,A.fdW,A.fdT,A.fe7,A.fdY,A.fe8],B.H("r<l1>"))
A.cMv=w(["N\xe3o h\xe1 crime: resultado proibido sem a base legal exigida.","Sem lei anterior: a lei precisa existir antes do fato.","Que o defina: a lei precisa descrever a conduta como crime."],x.s)
A.dp8=new D.hj("Primeira trava","Sem lei anterior, sem crime","A conduta s\xf3 pode ser tratada como crime se uma lei anterior ao fato j\xe1 a definia como crime. Lei nova n\xe3o volta no tempo para prejudicar.",A.cMv,AA.a0U,C.u,null,C.u)
A.crL=w(["N\xe3o h\xe1 pena: sem base legal pr\xe9via, n\xe3o h\xe1 puni\xe7\xe3o penal.","Sem pr\xe9via comina\xe7\xe3o legal: a pena precisa estar prevista em lei antes do fato."],x.s)
A.dp_=new D.hj("Segunda trava","Sem previs\xe3o anterior, sem pena","N\xe3o basta a conduta ser crime. A pena aplic\xe1vel tamb\xe9m precisa estar prevista em lei antes do fato, com seus limites.",A.crL,C.c7,C.u,null,C.u)
A.cca=w(["Quando o fato aconteceu: marque a data da a\xe7\xe3o ou da omiss\xe3o.","A lei j\xe1 definia aquilo como crime: se a defini\xe7\xe3o veio depois, o fato anterior n\xe3o vira crime por essa lei nova.","A pena j\xe1 estava prevista: confira a pena e os limites que existiam na data do fato.","S\xf3 ent\xe3o o juiz aplica: o juiz interpreta e aplica a lei ao caso concreto, sem criar crime nem pena."],x.s)
A.dpb=new D.hj("Como conferir um caso","Data, defini\xe7\xe3o, pena e aplica\xe7\xe3o","A confer\xeancia segue a ordem do tempo, sem pular etapa.",A.cca,C.l_,C.u,null,C.u)
A.cpI=w(["O que precisa existir antes: lei definindo o crime e prevendo a pena.","Antes de qu\xea: antes da a\xe7\xe3o ou da omiss\xe3o da pessoa.","Lei nova mais grave alcan\xe7a fato antigo: n\xe3o, isso violaria a anterioridade do art. 1\xba.","Lei nova mais favor\xe1vel pode alcan\xe7ar: pode, pela regra do art. 2\xba do C\xf3digo Penal."],x.s)
A.dpa=new D.hj("Pergunta e resposta","Quem define crime e pena?","A lei. O juiz aplica, n\xe3o cria.",A.cpI,C.qF,C.u,null,C.u)
A.blE=new B.ag(61698,"MaterialIcons",!1)
A.dp3=new D.hj("Lei nova favor\xe1vel","E se a lei nova ajudar a pessoa?","A\xed entra o art. 2\xba do C\xf3digo Penal: lei posterior que descriminaliza a conduta ou favorece a pessoa pode alcan\xe7ar fatos anteriores. O art. 1\xba impede a volta prejudicial, n\xe3o o benef\xedcio legal.",C.u,A.blE,C.u,null,C.u)
A.dp2=new D.hj("Liga\xe7\xf5es diretas","Constitui\xe7\xe3o e artigos vizinhos","Constitui\xe7\xe3o, art. 5\xba, XXXIX, repete a legalidade penal. C\xf3digo Penal, art. 2\xba, trata da lei posterior favor\xe1vel. O art. 3\xba cuida da lei excepcional ou tempor\xe1ria.",C.u,Al.Db,C.u,null,C.u)
A.c6T=w([A.dp8,A.dp_,A.dpb,A.dpa,A.dp3,A.dp2],x.U)
A.blz=new B.ag(61574,"MaterialIcons",!0)
A.doZ=new D.hj("Cena 1","Brasileiro furta no exterior e volta","Cai no inciso II, al\xednea b. Se o furto tamb\xe9m \xe9 pun\xedvel l\xe1, o crime \xe9 extradit\xe1vel em tese, ele n\xe3o foi absolvido nem cumpriu pena l\xe1 e a punibilidade n\xe3o est\xe1 extinta, a lei brasileira alcan\xe7a o fato.",C.u,A.blz,C.u,null,C.u)
A.dp9=new D.hj("Cena 2","Atentado contra o Presidente, l\xe1 fora","Cai no inciso I, al\xednea a. A lei brasileira alcan\xe7a direto, e pelo par\xe1grafo 1\xba mesmo que haja absolvi\xe7\xe3o ou condena\xe7\xe3o no estrangeiro.",C.u,C.eb,C.u,null,C.u)
A.dp0=new D.hj("Cena 3","Estrangeiro atinge brasileiro, l\xe1 fora","Cai no par\xe1grafo 3\xba. Precisa das condi\xe7\xf5es do par\xe1grafo 2\xba, de a extradi\xe7\xe3o n\xe3o ter sido pedida ou ter sido negada e da requisi\xe7\xe3o do Ministro da Justi\xe7a.",C.u,A.a1a,C.u,null,C.u)
A.dp7=new D.hj("Cena 4","Crime em navio brasileiro privado","Embarca\xe7\xe3o brasileira mercante ou privada, em territ\xf3rio estrangeiro e sem julgamento l\xe1: inciso II, al\xednea c, ainda dependendo das condi\xe7\xf5es do par\xe1grafo 2\xba.",C.u,A.a0Z,C.u,null,C.u)
A.bl6=new B.ag(61041,"MaterialIcons",!1)
A.dp6=new D.hj("A pergunta que decide","Localize a cena antes de responder","\xc9 inciso I, inciso II ou par\xe1grafo 3\xba? S\xf3 depois confira se as condi\xe7\xf5es daquele grupo est\xe3o completas.",C.u,A.bl6,C.u,null,C.u)
A.cgb=w([A.doZ,A.dp9,A.dp0,A.dp7,A.dp6],x.U)
A.cma=w(["Importante","Revisar","Prova","D\xfavida"],x.s)
A.cnJ=w(["cpc","cp"],x.s)
A.aas=w([],x.x)
A.l7=w([],x.Z)
A.EA=w([],x.n)
A.cqM=w([],x.e)
A.p6=w([],x.R)
A.cqK=w([],x.a)
A.cqN=w([],x._)
A.cuq=w(["high","medium","default"],x.s)
A.dmT=new D.A9("Art. 1","Anterioridade da lei","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-1.mp3","Pode haver crime sem lei anterior?","Nao. Crime e pena exigem lei anterior.")
A.dmR=new D.A9("Art. 4","Tempo do crime","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-4.mp3","Qual momento conta como tempo do crime?","O momento da acao ou da omissao.")
A.dmP=new D.A9("Art. 5","Territorialidade","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-5.mp3","Qual lei vale para crime no Brasil?","A lei brasileira, respeitados tratados internacionais.")
A.dmO=new D.A9("Art. 6","Lugar do crime","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-6.mp3","Onde o crime e considerado praticado?","Onde ocorreu a acao ou omissao e onde se produziu o resultado.")
A.dmS=new D.A9("Art. 14","Crime consumado e tentado","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-14.mp3","Quando o crime e tentado?","Quando a execucao comeca e nao se consuma por circunstancias alheias a vontade do agente.")
A.dmQ=new D.A9("Art. 121","Homic\xeddio","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-121.mp3","Qual e a pena base do homicidio simples?","Reclusao de seis a vinte anos.")
A.dmU=new D.A9("Art. 155","Furto","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-155.mp3","O que e furto?","Subtrair coisa alheia movel, para si ou para outrem.")
A.acN=w([A.dmT,A.dmR,A.dmP,A.dmO,A.dmS,A.dmQ,A.dmU],B.H("r<A9>"))
A.aJ2=new B.bx(0,C.at,C.kD,C.fQ,24)
A.cKb=w([A.aJ2],x.V)
A.d2w={"rgba(234, 179, 8, 0.55)":0,"rgba(34, 197, 94, 0.55)":1,"rgba(59, 130, 246, 0.55)":2,"rgba(236, 72, 153, 0.55)":3,"rgba(249, 115, 22, 0.55)":4}
A.cQi=new B.a_(A.d2w,["amarelo","verde","azul","rosa","laranja"],x.l)
A.c1=new D.Eu(1,"regra")
A.d_o=new D.b9("processo civil ser\xe1 ordenado, disciplinado e interpretado",A.c1,A.as,"Os tr\xeas verbos mandam no artigo inteiro: o processo \xe9 organizado, disciplinado e interpretado seguindo a Constitui\xe7\xe3o, nunca solto dela.")
A.ce=new D.Eu(2,"condicao")
A.d05=new D.b9("conforme os valores e as normas fundamentais",A.ce,A.as,"Conforme \xe9 a condi\xe7\xe3o de leitura: regra do CPC que fere valor ou norma fundamental da Constitui\xe7\xe3o n\xe3o se aplica daquele jeito.")
A.cp=new D.Eu(0,"termoChave")
A.d01=new D.b9("normas fundamentais",A.cp,A.bF,"S\xe3o as normas da base da Constitui\xe7\xe3o que sustentam o processo, como ser ouvido, se defender e ser tratado com igualdade.")
A.d_e=new D.b9("Constitui\xe7\xe3o da Rep\xfablica Federativa do Brasil",A.cp,A.as,"A Constitui\xe7\xe3o \xe9 a r\xe9gua maior. O CPC n\xe3o manda sozinho, ele \xe9 lido debaixo dela.")
A.ei=new D.Eu(5,"alcance")
A.d0p=new D.b9("observando-se as disposi\xe7\xf5es deste C\xf3digo",A.ei,A.bF,"Constitui\xe7\xe3o primeiro, sem apagar o CPC: as regras do pr\xf3prio C\xf3digo continuam valendo dentro da r\xe9gua constitucional.")
A.c5C=w([A.d_o,A.d05,A.d01,A.d_e,A.d0p],x.n)
A.d_C=new D.b9("processo come\xe7a",A.c1,A.as,"A primeira metade da regra diz quem d\xe1 o primeiro passo para o processo nascer.")
A.cZx=new D.b9("iniciativa da parte",A.cp,A.as,"Quem quer o processo \xe9 que entra com a a\xe7\xe3o. O juiz n\xe3o inventa processo por conta pr\xf3pria.")
A.lu=new D.Eu(4,"efeito")
A.d0y=new D.b9("se desenvolve",A.lu,A.bF,"Depois de nascer, o processo anda etapa por etapa at\xe9 a decis\xe3o, sem ficar parado esperando pedido a cada movimento.")
A.cYY=new D.b9("impulso oficial",A.cp,A.as,"Impulso oficial \xe9 o juiz tocando o processo aberto: manda citar, marca audi\xeancia, organiza prazos e decide dentro do pedido.")
A.eB=new D.Eu(3,"excecao")
A.cYU=new D.b9("salvo as exce\xe7\xf5es previstas em lei",A.eB,A.as,"Salvo abre a exce\xe7\xe3o: s\xf3 nos casos que a pr\xf3pria lei autoriza \xe9 que o juiz pode come\xe7ar ou agir sem pedido da parte.")
A.cZ2=new D.b9("exce\xe7\xf5es previstas em lei",A.ce,A.bF,"A exce\xe7\xe3o precisa estar escrita em lei. Sem previs\xe3o legal, vale a regra: parte come\xe7a, juiz toca.")
A.cAP=w([A.d_C,A.cZx,A.d0y,A.cYY,A.cYU,A.cZ2],x.n)
A.cZk=new D.b9("N\xe3o se excluir\xe1",A.c1,A.as,"A regra fecha a porta da recusa: direito amea\xe7ado ou machucado n\xe3o fica sem juiz para olhar.")
A.d_h=new D.b9("aprecia\xe7\xe3o jurisdicional",A.cp,A.as,"Aprecia\xe7\xe3o jurisdicional \xe9 o juiz examinar o caso. \xc9 o nome t\xe9cnico da porta aberta do Judici\xe1rio.")
A.cZ4=new D.b9("amea\xe7a ou les\xe3o a direito",A.ce,A.as,"Amea\xe7a j\xe1 basta, n\xe3o precisa esperar o preju\xedzo acontecer. Les\xe3o \xe9 o direito j\xe1 atingido, amea\xe7a \xe9 o risco dele ser atingido.")
A.d_9=new D.b9("permitida a arbitragem",A.c1,A.bF,"Arbitragem \xe9 caminho oficial fora do juiz: as partes escolhem um \xe1rbitro para decidir, nos casos que a lei permite.")
A.d_Z=new D.b9("na forma da lei",A.ce,A.bF,"A arbitragem n\xe3o vale de qualquer jeito. Ela precisa seguir a forma e os limites da lei dela.")
A.cZl=new D.b9("Estado promover\xe1",A.c1,A.bF,"O Estado tem o dever de empurrar a solu\xe7\xe3o conversada, n\xe3o s\xf3 de julgar briga pronta.")
A.d_I=new D.b9("sempre que poss\xedvel",A.ce,A.bF,"Acordo \xe9 o caminho preferido quando cabe no caso. Quando n\xe3o \xe9 poss\xedvel, o processo segue para a decis\xe3o do juiz.")
A.d0c=new D.b9("solu\xe7\xe3o consensual dos conflitos",A.cp,A.as,"Consensual \xe9 resolvido em acordo entre as partes, com ajuda de conciliador ou mediador, e o acordo vale como decis\xe3o cobr\xe1vel.")
A.cYZ=new D.b9("concilia\xe7\xe3o, a media\xe7\xe3o e outros m\xe9todos de solu\xe7\xe3o consensual de conflitos",A.cp,A.bF,"Concilia\xe7\xe3o e media\xe7\xe3o s\xe3o os dois m\xe9todos nomeados, e a lei deixa a porta aberta para outros m\xe9todos de acordo.")
A.cYu=new D.b9("dever\xe3o ser estimulados",A.c1,A.bF,"N\xe3o \xe9 favor: ju\xedzes, advogados, defensores e Minist\xe9rio P\xfablico devem estimular o acordo de verdade.")
A.cZo=new D.b9("inclusive no curso do processo judicial",A.ei,A.as,"O alcance vai at\xe9 dentro do processo j\xe1 aberto: mesmo com a a\xe7\xe3o andando, o acordo continua sendo estimulado.")
A.cob=w([A.cZk,A.d_h,A.cZ4,A.d_9,A.d_Z,A.cZl,A.d_I,A.d0c,A.cYZ,A.cYu,A.cZo],x.n)
A.d0t=new D.b9("partes t\xeam o direito de obter",A.c1,A.as,"N\xe3o \xe9 favor do Judici\xe1rio: obter a solu\xe7\xe3o completa \xe9 direito das partes, dos dois lados.")
A.cZQ=new D.b9("prazo razo\xe1vel",A.cp,A.as,"Tempo justo, sem pressa que atropela a defesa e sem eternidade que faz o direito perder o sentido.")
A.cYM=new D.b9("solu\xe7\xe3o integral do m\xe9rito",A.cp,A.as,"Integral \xe9 o pedido inteiro decidido, sem deixar peda\xe7o do m\xe9rito para depois sem resposta.")
A.d_6=new D.b9("inclu\xedda a atividade satisfativa",A.lu,A.as,"Ganhar no papel n\xe3o basta: a solu\xe7\xe3o inclui receber de verdade, com a atividade que entrega o bem da vida.")
A.d02=new D.b9("atividade satisfativa",A.ce,A.bF,"Satisfativa \xe9 a etapa que satisfaz o direito na pr\xe1tica, como entregar a casa, pagar o valor ou cumprir a obriga\xe7\xe3o.")
A.cei=w([A.d0t,A.cZQ,A.cYM,A.d_6,A.d02],x.n)
A.d_x=new D.b9("Aquele que de qualquer forma participa do processo",A.ei,A.as,"O alcance \xe9 total: autor, r\xe9u, advogado, testemunha, perito e juiz. De qualquer forma participa, de qualquer forma deve boa-f\xe9.")
A.d_f=new D.b9("deve comportar-se",A.c1,A.as,"N\xe3o \xe9 conselho, \xe9 dever. O comportamento dentro do processo \xe9 obrigado a seguir a boa-f\xe9 do come\xe7o ao fim.")
A.cZ5=new D.b9("de acordo com a boa-f\xe9",A.cp,A.as,"Boa-f\xe9 aqui \xe9 honestidade e lealdade na conduta: sem mentira, sem documento escondido, sem atraso de prop\xf3sito e sem voltar atr\xe1s depois de criar confian\xe7a.")
A.d0l=new D.b9("boa-f\xe9",A.lu,A.bF,"Quem quebra a boa-f\xe9 pode ter o ato anulado, pagar multa por litig\xe2ncia de m\xe1-f\xe9 e indenizar o preju\xedzo causado.")
A.c1J=w([A.d_x,A.d_f,A.cZ5,A.d0l],x.n)
A.cYy=new D.b9("Todos os sujeitos do processo",A.ei,A.as,"Todos mesmo: juiz, autor, r\xe9u, advogados, Minist\xe9rio P\xfablico e auxiliares da Justi\xe7a. Ningu\xe9m assiste de camarote.")
A.cYR=new D.b9("devem cooperar entre si",A.c1,A.as,"Cooperar \xe9 dever, n\xe3o favor. Cada um faz a sua parte para o caso andar direito, sem abrir m\xe3o da pr\xf3pria defesa.")
A.cZw=new D.b9("tempo razo\xe1vel",A.ce,A.as,"A decis\xe3o precisa chegar em dura\xe7\xe3o justa: sem pressa que atropela a defesa e sem demora que faz o direito perder o sentido.")
A.d0f=new D.b9("decis\xe3o de m\xe9rito",A.cp,A.as,"M\xe9rito \xe9 o fundo do pedido, quem tem raz\xe3o na briga de verdade. A coopera\xe7\xe3o existe para o juiz decidir isso, e n\xe3o s\xf3 quest\xf5es de forma.")
A.d_H=new D.b9("justa e efetiva",A.lu,A.as,"Justa no caso concreto e efetiva na vida real: pagamento, entrega ou cumprimento acontecendo de verdade, n\xe3o s\xf3 no papel.")
A.cDV=w([A.cYy,A.cYR,A.cZw,A.d0f,A.d_H],x.n)
A.d0k=new D.b9("\xc9 assegurada \xe0s partes",A.c1,A.as,"Paridade \xe9 direito assegurado aos dois lados, n\xe3o favor do juiz. Autor e r\xe9u jogam com as mesmas chances.")
A.cZ7=new D.b9("paridade de tratamento",A.cp,A.as,"Igualdade de oportunidades ao longo de todo o processo, sem privil\xe9gio criado pelo juiz para um dos lados.")
A.cYK=new D.b9("exerc\xedcio de direitos e faculdades processuais",A.ei,A.bF,"Pedir prova, juntar documento, recorrer e ser ouvido s\xe3o oportunidades dos dois lados, nas mesmas condi\xe7\xf5es.")
A.d_c=new D.b9("meios de defesa",A.ei,A.as,"Cada parte conhece os argumentos e as provas do outro e tem prazo real para responder antes da decis\xe3o.")
A.d_M=new D.b9("\xf4nus, aos deveres e \xe0 aplica\xe7\xe3o de san\xe7\xf5es processuais",A.ei,A.bF,"A mesma r\xe9gua vale para quem deve provar, cumprir prazo ou pagar multa. Diferen\xe7a s\xf3 quando a pr\xf3pria lei prev\xea para equilibrar for\xe7as desiguais.")
A.d_v=new D.b9("competindo ao juiz zelar",A.c1,A.as,"Zelar \xe9 tarefa ativa do juiz: ele garante a paridade e impede a decis\xe3o de surpresa.")
A.d_j=new D.b9("efetivo contradit\xf3rio",A.cp,A.as,"Contradit\xf3rio de verdade: saber o que o outro lado apresentou e poder responder antes de o juiz decidir.")
A.cjJ=w([A.d0k,A.cZ7,A.cYK,A.d_c,A.d_M,A.d_v,A.d_j],x.n)
A.d0m=new D.b9("Ao aplicar o ordenamento jur\xeddico",A.ce,A.bF,"O juiz aplica o conjunto das leis ao caso concreto. O art. 8 orienta esse momento, n\xe3o cria regra fora da lei.")
A.cYN=new D.b9("o juiz atender\xe1",A.c1,A.as,"Atender\xe1 \xe9 dever: fins sociais, bem comum e dignidade entram obrigatoriamente na decis\xe3o.")
A.d_r=new D.b9("fins sociais",A.cp,A.as,"A decis\xe3o olha o efeito na sociedade, al\xe9m da briga dos dois lados, sem premiar abuso nem criar injusti\xe7a coletiva.")
A.cYS=new D.b9("exig\xeancias do bem comum",A.cp,A.bF,"O interesse de todos pesa na aplica\xe7\xe3o da lei, junto com o interesse das partes do processo.")
A.cZC=new D.b9("resguardando e promovendo a dignidade da pessoa humana",A.c1,A.as,"Nenhuma decis\xe3o esmaga a pessoa: o m\xednimo para viver com dignidade, como moradia, alimenta\xe7\xe3o e sal\xe1rio de subsist\xeancia, fica protegido.")
A.cZZ=new D.b9("proporcionalidade",A.ce,A.as,"A medida do juiz cabe no tamanho do problema: nem fraca a ponto de n\xe3o resolver, nem pesada a ponto de punir al\xe9m do necess\xe1rio.")
A.cYO=new D.b9("razoabilidade",A.ce,A.bF,"Bom senso no caso concreto, fugindo da decis\xe3o absurda que a letra fria produziria sem olhar as circunst\xe2ncias reais.")
A.d_J=new D.b9("legalidade",A.ce,A.as,"O juiz continua preso \xe0 lei. Fins sociais e dignidade orientam a aplica\xe7\xe3o, nunca substituem a lei pela vontade do juiz.")
A.d_Q=new D.b9("publicidade",A.ce,A.bF,"Decis\xe3o \xe0s claras, fundamentada e acess\xedvel \xe0s partes, ressalvados os casos de segredo de justi\xe7a previstos em lei.")
A.cZK=new D.b9("efici\xeancia",A.lu,A.bF,"Resolver sem desperd\xedcio de tempo, dinheiro e atos in\xfateis, mantendo defesa e contradit\xf3rio.")
A.chr=w([A.d0m,A.cYN,A.d_r,A.cYS,A.cZC,A.cZZ,A.cYO,A.d_J,A.d_Q,A.cZK],x.n)
A.cZA=new D.b9("N\xe3o se proferir\xe1 decis\xe3o contra uma das partes",A.c1,A.as,"A proibi\xe7\xe3o mira a decis\xe3o que prejudica uma das partes. \xc9 contra ela que a oitiva pr\xe9via protege.")
A.d_i=new D.b9("sem que ela seja previamente ouvida",A.ce,A.as,"Previamente \xe9 antes da decis\xe3o, com chance real de responder e provar. Ouvir depois n\xe3o cumpre a regra, fora das exce\xe7\xf5es.")
A.cYW=new D.b9("O disposto no caput n\xe3o se aplica",A.eB,A.as,"Aqui abre a lista fechada de tr\xeas situa\xe7\xf5es em que a decis\xe3o pode sair antes da oitiva.")
A.d_t=new D.b9("\xe0 tutela provis\xf3ria de urg\xeancia",A.eB,A.as,"Quando esperar a resposta pode causar dano grave, o juiz decide na hora e ouve a outra parte logo depois.")
A.cYI=new D.b9("\xe0s hip\xf3teses de tutela da evid\xeancia previstas no art. 311, incisos II e III",A.eB,A.as,"S\xf3 dois incisos do art. 311: abuso de defesa ou prop\xf3sito protelat\xf3rio, e devolu\xe7\xe3o de bem com prova documental de dep\xf3sito. As outras hip\xf3teses de evid\xeancia exigem oitiva pr\xe9via.")
A.cZn=new D.b9("\xe0 decis\xe3o prevista no art. 701",A.eB,A.as,"\xc9 o mandado inicial da a\xe7\xe3o monit\xf3ria, de pagamento, entrega ou cumprimento. O r\xe9u se defende depois, por embargos.")
A.bXx=w([A.cZA,A.d_i,A.cYW,A.d_t,A.cYI,A.cZn],x.n)
A.cZ_=new D.b9("O juiz n\xe3o pode decidir",A.c1,A.as,"Proibi\xe7\xe3o direta ao julgador: fundamento n\xe3o debatido n\xe3o sustenta decis\xe3o.")
A.cZO=new D.b9("em grau algum de jurisdi\xe7\xe3o",A.ei,A.as,"Vale no primeiro grau, na apela\xe7\xe3o e nos tribunais superiores. Nenhum julgador pode surpreender as partes.")
A.d_y=new D.b9("com base em fundamento",A.cp,A.as,"Fundamento \xe9 a raz\xe3o de decidir, fato, prova, lei ou interpreta\xe7\xe3o que sustenta o resultado.")
A.cZt=new D.b9("n\xe3o se tenha dado \xe0s partes oportunidade de se manifestar",A.ce,A.as,"A oportunidade precisa ser sobre aquele fundamento espec\xedfico, com prazo e meio reais para falar antes da decis\xe3o.")
A.cZb=new D.b9("ainda que se trate de mat\xe9ria sobre a qual deva decidir de of\xedcio",A.ei,A.as,"Mesmo a quest\xe3o que o juiz conhece sozinho, sem pedido, n\xe3o pode entrar de surpresa na decis\xe3o. Conhecer de of\xedcio pode, surpreender n\xe3o.")
A.c6m=w([A.cZ_,A.cZO,A.d_y,A.cZt,A.cZb],x.n)
A.cYV=new D.b9("Todos os julgamentos dos \xf3rg\xe3os do Poder Judici\xe1rio ser\xe3o p\xfablicos",A.c1,A.as,"Porta aberta \xe9 a regra: qualquer pessoa pode assistir ao julgamento e fiscalizar a Justi\xe7a trabalhando.")
A.d_E=new D.b9("fundamentadas todas as decis\xf5es",A.c1,A.as,"Toda decis\xe3o escreve os motivos de fato e de direito, enfrentando os argumentos capazes de mudar a conclus\xe3o.")
A.d0_=new D.b9("sob pena de nulidade",A.lu,A.as,"Decis\xe3o sem fundamento cai. N\xe3o \xe9 detalhe de estilo, \xe9 defeito grave que obriga a refazer.")
A.cZR=new D.b9("Nos casos de segredo de justi\xe7a",A.eB,A.as,"A exce\xe7\xe3o protege intimidade, como em muitos casos de fam\xedlia. Fecha a porta para o p\xfablico, sem dispensar o fundamento.")
A.cZB=new D.b9("pode ser autorizada a presen\xe7a somente das partes, de seus advogados, de defensores p\xfablicos ou do Minist\xe9rio P\xfablico",A.ei,A.bF,"A lista de quem pode estar na sala \xe9 fechada: partes, advogados, defensores p\xfablicos e Minist\xe9rio P\xfablico. P\xfablico em geral fica de fora.")
A.cyA=w([A.cYV,A.d_E,A.d0_,A.cZR,A.cZB],x.n)
A.cZc=new D.b9("atender\xe3o, preferencialmente, \xe0 ordem cronol\xf3gica de conclus\xe3o",A.c1,A.as,"A fila conta da conclus\xe3o, quando o processo ficou pronto para decis\xe3o. Preferencialmente mostra que existem exclus\xf5es escritas na pr\xf3pria regra.")
A.d_O=new D.b9("para proferir senten\xe7a ou ac\xf3rd\xe3o",A.ei,A.bF,"A ordem vale para a senten\xe7a do juiz e para o ac\xf3rd\xe3o do tribunal.")
A.d0h=new D.b9("A lista de processos aptos a julgamento dever\xe1 estar permanentemente \xe0 disposi\xe7\xe3o para consulta p\xfablica em cart\xf3rio e na rede mundial de computadores",A.c1,A.as,"A fila \xe9 p\xfablica e permanente: qualquer pessoa consulta em cart\xf3rio e na internet e confere o lugar do processo.")
A.d_R=new D.b9("Est\xe3o exclu\xeddos da regra do caput",A.eB,A.as,"Aqui abre a lista dos nove grupos que podem ser julgados fora da ordem cronol\xf3gica.")
A.cZz=new D.b9("as senten\xe7as proferidas em audi\xeancia, homologat\xf3rias de acordo ou de improced\xeancia liminar do pedido",A.eB,A.bF,"Decis\xf5es que nascem prontas: senten\xe7a na audi\xeancia, acordo homologado e pedido manifestamente improcedente julgado de in\xedcio.")
A.cYD=new D.b9("o julgamento de processos em bloco para aplica\xe7\xe3o de tese jur\xeddica firmada em julgamento de casos repetitivos",A.eB,A.bF,"Definida a tese dos repetitivos, muitos processos iguais s\xe3o decididos de uma vez, fora da fila individual.")
A.d0r=new D.b9("o julgamento de recursos repetitivos ou de incidente de resolu\xe7\xe3o de demandas repetitivas",A.eB,A.bF,"O julgamento que firma a tese para muitos casos iguais tamb\xe9m fica fora da ordem comum.")
A.cZJ=new D.b9("as decis\xf5es proferidas com base nos arts. 485 e 932",A.eB,A.bF,"Decis\xf5es de extin\xe7\xe3o sem m\xe9rito e decis\xf5es do relator nos tribunais n\xe3o esperam a fila da senten\xe7a ou do ac\xf3rd\xe3o.")
A.cZ9=new D.b9("o julgamento de embargos de declara\xe7\xe3o",A.eB,A.bF,"Embargos que pedem esclarecimento de obscuridade, contradi\xe7\xe3o ou omiss\xe3o s\xe3o julgados fora da ordem.")
A.cZy=new D.b9("o julgamento de agravo interno",A.eB,A.bF,"O recurso contra decis\xe3o do relator, julgado pelo colegiado, tamb\xe9m fica fora da fila.")
A.cZL=new D.b9("as prefer\xeancias legais e as metas estabelecidas pelo Conselho Nacional de Justi\xe7a",A.eB,A.as,"Prioridade que a lei d\xe1 a certas pessoas ou causas, e metas do CNJ, passam na frente da ordem comum.")
A.d_a=new D.b9("os processos criminais, nos \xf3rg\xe3os jurisdicionais que tenham compet\xeancia penal",A.eB,A.bF,"Na vara ou \xf3rg\xe3o que tamb\xe9m julga crime, o processo criminal n\xe3o segue a fila civil do caput.")
A.d_l=new D.b9("a causa que exija urg\xeancia no julgamento, assim reconhecida por decis\xe3o fundamentada",A.eB,A.as,"Urg\xeancia fura a fila, mas precisa ser reconhecida em decis\xe3o com motivos escritos. Pressa alegada sem fundamento n\xe3o basta.")
A.d_g=new D.b9("respeitar-se-\xe1 a ordem cronol\xf3gica das conclus\xf5es entre as prefer\xeancias legais",A.c1,A.bF,"Entre os preferenciais tamb\xe9m h\xe1 fila: lista pr\xf3pria, respeitando a cronologia das conclus\xf5es de cada um.")
A.d_q=new D.b9("o requerimento formulado pela parte n\xe3o altera a ordem cronol\xf3gica para a decis\xe3o",A.c1,A.as,"Pedido de pressa n\xe3o compra lugar. Depois de entrar na lista, a posi\xe7\xe3o fica protegida.")
A.d_s=new D.b9("exceto quando implicar a reabertura da instru\xe7\xe3o ou a convers\xe3o do julgamento em dilig\xeancia",A.eB,A.bF,"S\xf3 sai da fila o processo que precisa voltar a produzir prova ou cumprir dilig\xeancia antes de decidir.")
A.d_k=new D.b9("o processo retornar\xe1 \xe0 mesma posi\xe7\xe3o em que anteriormente se encontrava na lista",A.lu,A.as,"Depois da dilig\xeancia ou da instru\xe7\xe3o reaberta, o processo volta exatamente ao lugar que ocupava. N\xe3o vai para o fim.")
A.d0v=new D.b9("Ocupar\xe1 o primeiro lugar na lista",A.lu,A.as,"Primeiro lugar \xe9 o pr\xeamio de quem j\xe1 esperou e teve a decis\xe3o anulada, ou volta para reexame na hip\xf3tese do art. 1.040, inciso II.")
A.d0u=new D.b9("tiver sua senten\xe7a ou ac\xf3rd\xe3o anulado, salvo quando houver necessidade de realiza\xe7\xe3o de dilig\xeancia ou de complementa\xe7\xe3o da instru\xe7\xe3o",A.ce,A.bF,"Senten\xe7a ou ac\xf3rd\xe3o anulado volta ao primeiro lugar, a menos que precise de dilig\xeancia ou de completar a prova antes.")
A.cZu=new D.b9("se enquadrar na hip\xf3tese do art. 1.040, inciso II",A.ce,A.bF,"\xc9 o reexame pelo tribunal de origem depois da tese firmada em recurso repetitivo. Tamb\xe9m ocupa o primeiro lugar.")
A.bYb=w([A.cZc,A.d_O,A.d0h,A.d_R,A.cZz,A.cYD,A.d0r,A.cZJ,A.cZ9,A.cZy,A.cZL,A.d_a,A.d_l,A.d_g,A.d_q,A.d_s,A.d_k,A.d0v,A.d0u,A.cZu],x.n)
A.cYH=new D.b9("A jurisdi\xe7\xe3o civil ser\xe1 regida",A.c1,A.as,"A regra de condu\xe7\xe3o do processo civil julgado no Brasil \xe9 a brasileira.")
A.d0z=new D.b9("pelas normas processuais brasileiras",A.cp,A.as,"Cita\xe7\xe3o, prazos, provas e recursos seguem o CPC e as leis processuais do Brasil.")
A.d_z=new D.b9("ressalvadas as disposi\xe7\xf5es espec\xedficas",A.eB,A.as,"A exce\xe7\xe3o \xe9 estreita: s\xf3 a disposi\xe7\xe3o espec\xedfica, sobre aquele ponto do processo.")
A.cZd=new D.b9("previstas em tratados, conven\xe7\xf5es ou acordos internacionais",A.ce,A.bF,"A disposi\xe7\xe3o precisa estar em compromisso internacional, n\xe3o em contrato ou costume estrangeiro.")
A.d_8=new D.b9("de que o Brasil seja parte",A.ce,A.as,"Sem o Brasil ser parte do tratado, a exce\xe7\xe3o n\xe3o existe e vale a regra brasileira inteira.")
A.cke=w([A.cYH,A.d0z,A.d_z,A.cZd,A.d_8],x.n)
A.cYL=new D.b9("A norma processual n\xe3o retroagir\xe1",A.c1,A.as,"A regra nova n\xe3o volta no tempo para desfazer ato j\xe1 praticado e v\xe1lido.")
A.d_u=new D.b9("ser\xe1 aplic\xe1vel imediatamente aos processos em curso",A.c1,A.as,"Processo em curso n\xe3o congela: os atos seguintes j\xe1 seguem a norma nova.")
A.d_L=new D.b9("respeitados os atos processuais praticados",A.ce,A.as,"Cita\xe7\xe3o, audi\xeancia e prova feitos sob a lei antiga continuam valendo.")
A.cYB=new D.b9("as situa\xe7\xf5es jur\xeddicas consolidadas",A.cp,A.bF,"Posi\xe7\xe3o j\xe1 fechada, como prazo encerrado, fica protegida contra a mudan\xe7a.")
A.cYv=new D.b9("sob a vig\xeancia da norma revogada",A.ei,A.bF,"O respeito vale para o que se consolidou enquanto a norma antiga vigorava.")
A.bY5=w([A.cYL,A.d_u,A.d_L,A.cYB,A.cYv],x.n)
A.d_W=new D.b9("Na aus\xeancia de normas",A.ce,A.as,"A porta de entrada do CPC \xe9 o sil\xeancio da lei pr\xf3pria sobre aquele ponto.")
A.cYJ=new D.b9("que regulem processos eleitorais, trabalhistas ou administrativos",A.ei,A.as,"S\xe3o os tr\xeas territ\xf3rios que podem receber a ajuda do CPC.")
A.cZv=new D.b9("as disposi\xe7\xf5es deste C\xf3digo lhes ser\xe3o aplicadas",A.c1,A.bF,"\xc9 o CPC que empresta a regra que falta no processo especial.")
A.cZN=new D.b9("supletiva e subsidiariamente",A.cp,A.as,"Supletiva completa o que falta, subsidi\xe1ria ajuda a interpretar o que existe.")
A.chm=w([A.d_W,A.cYJ,A.cZv,A.cZN],x.n)
A.cYP=new D.b9("A jurisdi\xe7\xe3o civil \xe9 exercida",A.c1,A.as,"Jurisdi\xe7\xe3o \xe9 o poder de julgar a briga civil e mandar cumprir a decis\xe3o.")
A.d_P=new D.b9("pelos ju\xedzes e pelos tribunais",A.cp,A.as,"Ju\xedzes em primeiro grau e tribunais nos recursos e causas pr\xf3prias.")
A.d0j=new D.b9("em todo o territ\xf3rio nacional",A.ei,A.as,"O poder de julgar cobre o pa\xeds inteiro, sem buraco de jurisdi\xe7\xe3o.")
A.cZD=new D.b9("conforme as disposi\xe7\xf5es deste C\xf3digo",A.ce,A.bF,"O exerc\xedcio segue compet\xeancia, procedimento e limites do CPC, n\xe3o vontade solta.")
A.bY0=w([A.cYP,A.d_P,A.d0j,A.cZD],x.n)
A.d04=new D.b9("Para postular em ju\xedzo",A.c1,A.as,"Postular \xe9 pedir ao juiz. A porta do processo tem dois requisitos escritos no artigo.")
A.cZG=new D.b9("\xe9 necess\xe1rio ter interesse",A.cp,A.as,"Interesse \xe9 necessidade e utilidade da decis\xe3o para proteger o direito.")
A.cZ3=new D.b9("e legitimidade",A.cp,A.as,"Legitimidade \xe9 ser a pessoa certa para pedir, titular do direito ou autorizado pela lei.")
A.cE6=w([A.d04,A.cZG,A.cZ3],x.n)
A.d_n=new D.b9("Ningu\xe9m poder\xe1 pleitear direito alheio em nome pr\xf3prio",A.c1,A.as,"A regra protege o dono do direito: s\xf3 ele pleiteia, em nome pr\xf3prio.")
A.d_0=new D.b9("salvo quando autorizado pelo ordenamento jur\xeddico",A.eB,A.as,"A exce\xe7\xe3o \xe9 a substitui\xe7\xe3o processual, e a autoriza\xe7\xe3o vem da lei, n\xe3o da amizade.")
A.cZg=new D.b9("Havendo substitui\xe7\xe3o processual",A.ce,A.as,"Substituto defende em nome pr\xf3prio o direito do substitu\xeddo, com autoriza\xe7\xe3o legal.")
A.cZa=new D.b9("o substitu\xeddo poder\xe1 intervir como assistente litisconsorcial",A.ei,A.bF,"O dono do direito pode entrar ao lado do substituto e acompanhar a defesa.")
A.cJw=w([A.d_n,A.d_0,A.cZg,A.cZa],x.n)
A.d_b=new D.b9("O interesse do autor pode limitar-se \xe0 declara\xe7\xe3o",A.c1,A.as,"Pedir s\xf3 a declara\xe7\xe3o j\xe1 \xe9 interesse suficiente, sem dinheiro junto.")
A.d_7=new D.b9("da exist\xeancia, da inexist\xeancia ou do modo de ser de uma rela\xe7\xe3o jur\xeddica",A.cp,A.as,"O juiz declara se a rela\xe7\xe3o existe, n\xe3o existe ou como ela \xe9.")
A.cZP=new D.b9("da autenticidade ou da falsidade de documento",A.cp,A.as,"Documento verdadeiro ou falso tamb\xe9m \xe9 declarado pelo juiz.")
A.c77=w([A.d_b,A.d_7,A.cZP],x.n)
A.d0w=new D.b9("\xc9 admiss\xedvel a a\xe7\xe3o meramente declarat\xf3ria",A.c1,A.as,"A a\xe7\xe3o que pede s\xf3 a declara\xe7\xe3o est\xe1 aberta, sem condena\xe7\xe3o obrigat\xf3ria.")
A.d_B=new D.b9("ainda que tenha ocorrido a viola\xe7\xe3o do direito",A.ei,A.as,"O dano j\xe1 acontecido n\xe3o fecha a porta da declara\xe7\xe3o.")
A.cL1=w([A.d0w,A.d_B],x.n)
A.cZE=new D.b9("Compete \xe0 autoridade judici\xe1ria brasileira",A.c1,A.as,"\xc9 o juiz brasileiro quem processa e julga quando existe uma das liga\xe7\xf5es do artigo.")
A.cZX=new D.b9("o r\xe9u, qualquer que seja a sua nacionalidade, estiver domiciliado no Brasil",A.ce,A.as,"Nacionalidade n\xe3o importa: r\xe9u domiciliado no Brasil responde aqui.")
A.d_G=new D.b9("no Brasil tiver de ser cumprida a obriga\xe7\xe3o",A.ce,A.as,"Entrega, pagamento ou servi\xe7o a cumprir no Brasil traz a causa para c\xe1.")
A.d_F=new D.b9("o fundamento seja fato ocorrido ou ato praticado no Brasil",A.ce,A.as,"Fato ou ato acontecido no Brasil fundamenta a a\xe7\xe3o perante o juiz brasileiro.")
A.d_d=new D.b9("considera-se domiciliada no Brasil a pessoa jur\xeddica estrangeira",A.c1,A.bF,"Empresa estrangeira instalada aqui \xe9 tratada como domiciliada no Brasil.")
A.d0i=new D.b9("ag\xeancia, filial ou sucursal",A.cp,A.bF,"S\xe3o as formas de instala\xe7\xe3o da empresa estrangeira que contam como domic\xedlio aqui.")
A.c2t=w([A.cZE,A.cZX,A.d_G,A.d_F,A.d_d,A.d0i],x.n)
A.d0d=new D.b9("Compete, ainda, \xe0 autoridade judici\xe1ria brasileira",A.c1,A.as,"O ainda mostra que s\xe3o portas a mais, somadas \xe0s do art. 21.")
A.cYt=new D.b9("de alimentos",A.cp,A.as,"A\xe7\xf5es de alimentos t\xeam portas pr\xf3prias de compet\xeancia brasileira.")
A.cZj=new D.b9("o credor tiver domic\xedlio ou resid\xeancia no Brasil",A.ce,A.as,"Quem deve receber os alimentos morando aqui pode pedir aqui.")
A.cZ8=new D.b9("o r\xe9u mantiver v\xednculos no Brasil",A.ce,A.bF,"Bens, renda ou benef\xedcios econ\xf4micos do r\xe9u no Brasil abrem a porta.")
A.cYA=new D.b9("decorrentes de rela\xe7\xf5es de consumo",A.cp,A.as,"Compra e servi\xe7o de consumo entram na compet\xeancia brasileira pela condi\xe7\xe3o seguinte.")
A.d0a=new D.b9("o consumidor tiver domic\xedlio ou resid\xeancia no Brasil",A.ce,A.as,"Consumidor morando aqui processa aqui, mesmo contra fornecedor de fora.")
A.cZV=new D.b9("expressa ou tacitamente, se submeterem \xe0 jurisdi\xe7\xe3o nacional",A.ce,A.bF,"Partes que aceitam o juiz brasileiro, por escrito ou pelo comportamento, respondem aqui.")
A.cAH=w([A.d0d,A.cYt,A.cZj,A.cZ8,A.cYA,A.d0a,A.cZV],x.n)
A.cYz=new D.b9("Compete \xe0 autoridade judici\xe1ria brasileira, com exclus\xe3o de qualquer outra",A.c1,A.as,"Compet\xeancia exclusiva: nenhum juiz estrangeiro decide no lugar do brasileiro.")
A.cZi=new D.b9("a\xe7\xf5es relativas a im\xf3veis situados no Brasil",A.cp,A.as,"Im\xf3vel situado aqui \xe9 discutido perante a autoridade brasileira.")
A.cZp=new D.b9("em mat\xe9ria de sucess\xe3o heredit\xe1ria",A.cp,A.bF,"Heran\xe7a com bens no Brasil entra na compet\xeancia exclusiva.")
A.d0e=new D.b9("invent\xe1rio e \xe0 partilha de bens situados no Brasil",A.c1,A.as,"Levantar e dividir os bens daqui \xe9 tarefa do juiz brasileiro.")
A.d0g=new D.b9("em div\xf3rcio, separa\xe7\xe3o judicial ou dissolu\xe7\xe3o de uni\xe3o est\xe1vel",A.ce,A.bF,"O fim do casamento ou da uni\xe3o atrai a partilha dos bens daqui.")
A.d_X=new D.b9("ainda que o titular seja de nacionalidade estrangeira",A.ei,A.bF,"Titular estrangeiro ou morando fora n\xe3o tira a partilha daqui.")
A.cw3=w([A.cYz,A.cZi,A.cZp,A.d0e,A.d0g,A.d_X],x.n)
A.d08=new D.b9("A a\xe7\xe3o proposta perante tribunal estrangeiro n\xe3o induz litispend\xeancia",A.c1,A.as,"Processo l\xe1 fora n\xe3o trava a mesma causa no Brasil por litispend\xeancia.")
A.d_V=new D.b9("n\xe3o obsta a que a autoridade judici\xe1ria brasileira conhe\xe7a da mesma causa",A.c1,A.as,"O juiz brasileiro pode conhecer da mesma causa e das conexas.")
A.cYQ=new D.b9("ressalvadas as disposi\xe7\xf5es em contr\xe1rio de tratados internacionais e acordos bilaterais",A.eB,A.as,"Tratado ou acordo em vigor no Brasil pode trazer regra diferente.")
A.cYx=new D.b9("A pend\xeancia de causa perante a jurisdi\xe7\xe3o brasileira n\xe3o impede a homologa\xe7\xe3o de senten\xe7a judicial estrangeira",A.ei,A.bF,"Causa andando aqui n\xe3o impede homologar a senten\xe7a de fora exigida para efeitos no Brasil.")
A.ceo=w([A.d08,A.d_V,A.cYQ,A.cYx],x.n)
A.cZF=new D.b9("N\xe3o compete \xe0 autoridade judici\xe1ria brasileira",A.c1,A.as,"Com a cl\xe1usula v\xe1lida e arguida, o juiz brasileiro n\xe3o processa nem julga a a\xe7\xe3o.")
A.d_K=new D.b9("cl\xe1usula de elei\xe7\xe3o de foro exclusivo estrangeiro",A.cp,A.as,"As partes escolheram s\xf3 o foro de outro pa\xeds para as brigas do contrato.")
A.cZT=new D.b9("em contrato internacional",A.ce,A.as,"A regra \xe9 para contrato que atravessa fronteiras.")
A.cYs=new D.b9("arguida pelo r\xe9u na contesta\xe7\xe3o",A.ce,A.as,"O r\xe9u precisa levantar a cl\xe1usula na defesa, no momento pr\xf3prio.")
A.d0n=new D.b9("N\xe3o se aplica o disposto no caput \xe0s hip\xf3teses de compet\xeancia internacional exclusiva",A.eB,A.as,"Im\xf3vel, heran\xe7a e partilha de bens no Brasil continuam s\xf3 com juiz brasileiro.")
A.cg8=w([A.cZF,A.d_K,A.cZT,A.cYs,A.d0n],x.n)
A.d0q=new D.b9("coopera\xe7\xe3o jur\xeddica internacional ser\xe1 regida por tratado",A.c1,A.as,"O tratado de que o Brasil faz parte \xe9 a base que rege a coopera\xe7\xe3o.")
A.cZM=new D.b9("respeito \xe0s garantias do devido processo legal",A.cp,A.as,"Cooperar n\xe3o pode atropelar as garantias do processo.")
A.cYT=new D.b9("igualdade de tratamento entre nacionais e estrangeiros",A.cp,A.as,"Nacionais e estrangeiros, residentes ou n\xe3o, t\xeam o mesmo acesso \xe0 justi\xe7a.")
A.d0o=new D.b9("assist\xeancia judici\xe1ria aos necessitados",A.ei,A.bF,"Quem n\xe3o pode pagar n\xe3o fica sem assist\xeancia na coopera\xe7\xe3o.")
A.cZs=new D.b9("publicidade processual",A.c1,A.bF,"A regra \xe9 publicidade, com exce\xe7\xe3o do sigilo previsto em lei.")
A.cZh=new D.b9("exist\xeancia de autoridade central",A.cp,A.as,"Existe canal oficial para recep\xe7\xe3o e transmiss\xe3o dos pedidos.")
A.d_U=new D.b9("poder\xe1 realizar-se com base em reciprocidade",A.ce,A.bF,"Sem tratado, a coopera\xe7\xe3o pode se apoiar em reciprocidade diplom\xe1tica.")
A.cYC=new D.b9("Minist\xe9rio da Justi\xe7a exercer\xe1 as fun\xe7\xf5es de autoridade central",A.c1,A.bF,"Sem designa\xe7\xe3o espec\xedfica, o Minist\xe9rio da Justi\xe7a assume a autoridade central.")
A.csU=w([A.d0q,A.cZM,A.cYT,A.d0o,A.cZs,A.cZh,A.d_U,A.cYC],x.n)
A.d_2=new D.b9("cita\xe7\xe3o, intima\xe7\xe3o e notifica\xe7\xe3o judicial e extrajudicial",A.c1,A.as,"Comunicar oficialmente a pessoa \xe9 o primeiro objeto da coopera\xe7\xe3o.")
A.d_4=new D.b9("colheita de provas e obten\xe7\xe3o de informa\xe7\xf5es",A.c1,A.as,"Ouvir testemunha, juntar documento e buscar informa\xe7\xe3o entram na coopera\xe7\xe3o.")
A.cYw=new D.b9("homologa\xe7\xe3o e cumprimento de decis\xe3o",A.cp,A.as,"Decis\xe3o estrangeira pode ser homologada e cumprida com a coopera\xe7\xe3o.")
A.d_w=new D.b9("concess\xe3o de medida judicial de urg\xeancia",A.cp,A.as,"Prote\xe7\xe3o urgente tamb\xe9m \xe9 objeto da coopera\xe7\xe3o internacional.")
A.cZI=new D.b9("assist\xeancia jur\xeddica internacional",A.ei,A.bF,"Apoio jur\xeddico entre pa\xedses faz parte do objeto.")
A.d_3=new D.b9("qualquer outra medida judicial ou extrajudicial n\xe3o proibida pela lei brasileira",A.ei,A.as,"A lista fecha com outra medida cab\xedvel, nunca proibida pela lei brasileira.")
A.cdd=w([A.d_2,A.d_4,A.cYw,A.d_w,A.cZI,A.d_3],x.n)
A.cZ6=new D.b9("Cabe aux\xedlio direto",A.c1,A.as,"Sem decis\xe3o estrangeira a delibar, a via \xe9 o aux\xedlio direto.")
A.cZH=new D.b9("quando a medida n\xe3o decorrer diretamente de decis\xe3o de autoridade jurisdicional estrangeira",A.ce,A.as,"O pedido n\xe3o nasce de senten\xe7a ou decis\xe3o de juiz de fora.")
A.d0b=new D.b9("a ser submetida a ju\xedzo de deliba\xe7\xe3o no Brasil",A.cp,A.as,"Deliba\xe7\xe3o \xe9 o exame da decis\xe3o estrangeira para valer aqui.")
A.cYX=new D.b9("ju\xedzo de deliba\xe7\xe3o",A.cp,A.bF,"Se houvesse decis\xe3o a delibar, o caminho seria homologa\xe7\xe3o, n\xe3o aux\xedlio direto.")
A.c3m=w([A.cZ6,A.cZH,A.d0b,A.cYX],x.n)
A.cQm=new B.dv([1,A.c5C,2,A.cAP,3,A.cob,4,A.cei,5,A.c1J,6,A.cDV,7,A.cjJ,8,A.chr,9,A.bXx,10,A.c6m,11,A.cyA,12,A.bYb,13,A.cke,14,A.bY5,15,A.chm,16,A.bY0,17,A.cE6,18,A.cJw,19,A.c77,20,A.cL1,21,A.c2t,22,A.cAH,23,A.cw3,24,A.ceo,25,A.cg8,26,A.csU,27,A.cdd,28,A.c3m],x.Q)
A.d5t={cflor:0,cflor_codigo_florestal:1,cflorestal:2,emus:3,emus_estatuto_museus:4,emig:5,emig_estatuto_migracao:6,"estatuto-migracao":7,lmp:8,lmp_maria_penha:9,"lei-maria-penha":10,ld:11,ld_lei_drogas:12,"lei-drogas":13,loc:14,loc_organizacao_criminosa:15,"lei-organizacoes-criminosas":16,lia:17,lia_improbidade_administrativa:18,"lei-improbidade":19,nll:20,nll_licitacoes:21,"lei-licitacoes":22,lms:23,lms_mandado_seguranca:24,"lei-mandado-seguranca":25,lacp:26,lacp_acao_civil_publica:27,"lei-acao-civil-publica":28,lje:29,lje_juizados_especiais:30,"lei-juizados-especiais":31,lgpd:32,lgpd_protecao_dados:33,"lei-lgpd":34,mci:35,mci_marco_civil_internet:36,"lei-marco-civil":37,lf:38,lf_falencias:39,"lei-falencia":40,la:41,la_arbitragem:42,"lei-arbitragem":43,li:44,li_inquilinato:45,"lei-inquilinato":46,lrp:47,lrp_registros_publicos:48,"lei-registros-publicos":49,loman:50,loman_lei_organica_magistratura:51,"lc-loman":52,lat:53,lat_antiterrorismo:54,"lei-antiterrorismo":55,lindb:56,lindb_introducao_normas:57,"lei-lindb":58,ltort:59,ltort_tortura:60,"lei-tortura":61,lrac:62,lrac_racismo:63,llav:64,llav_lavagem_dinheiro:65,"lei-lavagem-dinheiro":66,lrf:67,lrf_responsabilidade_fiscal:68,"lei-lrf":69,lai:70,lai_acesso_informacao:71,"lei-acesso-informacao":72,lap:73,lap_acao_popular:74,"lei-acao-popular":75,lcp:76,lcp_contravencoes_penais:77,"lei-contravencoes":78,lomp:79,lomp_organica_mp:80,lsa:81,lsa_sociedades_acoes:82,"lei-sa":83,lcsf:84,lcsf_crimes_sistema_financeiro:85,"lei-crimes-financeiro":86,lppp:87,lppp_parcerias_publico_privadas:88,"lei-ppp":89,lhd:90,lhd_habeas_data:91,"lei-habeas-data":92,lalp:93,lalp_alienacao_parental:94,lalim:95,lalim_alimentos:96,lcade:97,lcade_antitruste:98,lci:99,lci_crimes_informaticos:100,lotcu:101,lotcu_organica_tcu:102,lbps:103,lbps_beneficios_previdencia:104,"lei-beneficios":105,lcss:106,lcss_custeio_seguridade:107,"lei-custeio":108,loas:109,loas_assistencia_social:110,"lei-mediacao":111,"lei-prisao-temporaria":112,"lei-pacote-anticrime":113,ca:114,cbt:115,cpi:116,cba:117,cba_codigo_brasileiro_aeronautica:118,lep:119,lep_execucao_penal:120,laa:121,laa_abuso_autoridade:122,lit:123,lit_interceptacao_telefonica:124,lch:125,lch_crimes_hediondos:126,lca:127,lca_crimes_ambientais:128,lpaf:129,lpaf_processo_administrativo:130,ldb:131,ldb_diretrizes_educacao:132,lda:133,lda_direitos_autorais:134,lace:135,lace_anticorrupcao:136,lcon:137,lcon_concessoes:138,lmi:139,lmi_mandado_injuncao:140,lpp:141,lpp_partidos_politicos:142,lele:143,lele_eleicoes:144,lfl:145,lfl_ficha_limpa:146,lsus:147,lsus_sistema_unico_saude:148,lle:149,lle_liberdade_economica:150,lmls:151,lmls_marco_legal_startups:152,"lei-crimes-tributario":153,"lei-execucao-fiscal":154}
A.cQn=new B.a_(A.d5t,["cflorestal","cflorestal","cflorestal","emus","emus","estatuto-migracao","estatuto-migracao","estatuto-migracao","lei-maria-penha","lei-maria-penha","lei-maria-penha","lei-drogas","lei-drogas","lei-drogas","lei-organizacoes-criminosas","lei-organizacoes-criminosas","lei-organizacoes-criminosas","lei-improbidade","lei-improbidade","lei-improbidade","lei-licitacoes","lei-licitacoes","lei-licitacoes","lei-mandado-seguranca","lei-mandado-seguranca","lei-mandado-seguranca","lei-acao-civil-publica","lei-acao-civil-publica","lei-acao-civil-publica","lei-juizados-especiais","lei-juizados-especiais","lei-juizados-especiais","lei-lgpd","lei-lgpd","lei-lgpd","lei-marco-civil","lei-marco-civil","lei-marco-civil","lei-falencia","lei-falencia","lei-falencia","lei-arbitragem","lei-arbitragem","lei-arbitragem","lei-inquilinato","lei-inquilinato","lei-inquilinato","lei-registros-publicos","lei-registros-publicos","lei-registros-publicos","lc-loman","lc-loman","lc-loman","lei-antiterrorismo","lei-antiterrorismo","lei-antiterrorismo","lei-lindb","lei-lindb","lei-lindb","lei-tortura","lei-tortura","lei-tortura","lrac","lrac","lei-lavagem-dinheiro","lei-lavagem-dinheiro","lei-lavagem-dinheiro","lei-lrf","lei-lrf","lei-lrf","lei-acesso-informacao","lei-acesso-informacao","lei-acesso-informacao","lei-acao-popular","lei-acao-popular","lei-acao-popular","lei-contravencoes","lei-contravencoes","lei-contravencoes","lomp","lomp","lei-sa","lei-sa","lei-sa","lei-crimes-financeiro","lei-crimes-financeiro","lei-crimes-financeiro","lei-ppp","lei-ppp","lei-ppp","lei-habeas-data","lei-habeas-data","lei-habeas-data","lalp","lalp","lalim","lalim","lcade","lcade","lci","lci","lotcu","lotcu","lei-beneficios","lei-beneficios","lei-beneficios","lei-custeio","lei-custeio","lei-custeio","loas","loas","lei-mediacao","lei-prisao-temporaria","lei-pacote-anticrime","ca","cbt","cpi","cba","cba","lei-lep","lei-lep","lei-abuso-autoridade","lei-abuso-autoridade","lei-interceptacao-telefonica","lei-interceptacao-telefonica","lei-crimes-hediondos","lei-crimes-hediondos","lei-crimes-ambientais","lei-crimes-ambientais","lei-processo-administrativo","lei-processo-administrativo","ldb","ldb","lda","lda","lei-anticorrupcao","lei-anticorrupcao","lei-concessoes","lei-concessoes","lmi","lmi","lei-partidos","lei-partidos","lei-eleicoes","lei-eleicoes","lei-ficha-limpa","lei-ficha-limpa","lsus","lsus","lle","lle","lmls","lmls","lei-crimes-tributario","lei-execucao-fiscal"],x.l)
A.d3Q={"\xe1":0,"\xe0":1,"\xe2":2,"\xe3":3,"\xe4":4,"\xe9":5,"\xe8":6,"\xea":7,"\xeb":8,"\xed":9,"\xec":10,"\xee":11,"\xef":12,"\xf3":13,"\xf2":14,"\xf4":15,"\xf5":16,"\xf6":17,"\xfa":18,"\xf9":19,"\xfb":20,"\xfc":21,"\xe7":22,"\xf1":23,"\xba":24,"\xb0":25}
A.cQz=new B.a_(A.d3Q,["a","a","a","a","a","e","e","e","e","i","i","i","i","o","o","o","o","o","u","u","u","u","c","n","",""],x.l)
A.d41={cp:0,cp_codigo_penal:1,"codigo-penal":2,cpp:3,cpp_codigo_processo_penal:4,"codigo-processo-penal":5,cc:6,cc_codigo_civil:7,"codigo-civil":8,cpc:9,cpc_codigo_processo_civil:10,"codigo-processo-civil":11,clt:12,clt_consolidacao_leis_trabalho:13,ctb:14,ctb_codigo_transito_brasileiro:15,cdc:16,cdc_codigo_defesa_consumidor:17,"codigo-defesa-consumidor":18,ce:19,ce_codigo_eleitoral:20,"codigo-eleitoral":21,cpm:22,cpm_codigo_penal_militar:23,"codigo-penal-militar":24,cppm:25,cppm_codigo_processo_penal_militar:26,"codigo-processo-penal-militar":27,ctn:28,ctn_codigo_tributario_nacional:29,"codigo-tributario-nacional":30}
A.cRt=new B.a_(A.d41,["cp","cp","cp","cpp","cpp","cpp","cc","cc","cc","cpc","cpc","cpc","clt","clt","ctb","ctb","cdc","cdc","cdc","ce","ce","ce","cpm","cpm","cpm","cppm","cppm","cppm","ctn","ctn","ctn"],x.l)
A.d29={"\xe1":0,"\xe0":1,"\xe2":2,"\xe3":3,"\xe4":4,"\xe9":5,"\xe8":6,"\xea":7,"\xeb":8,"\xed":9,"\xec":10,"\xee":11,"\xf3":12,"\xf2":13,"\xf4":14,"\xf5":15,"\xf6":16,"\xfa":17,"\xf9":18,"\xfb":19,"\xe7":20,"\xf1":21}
A.cS_=new B.a_(A.d29,["a","a","a","a","a","e","e","e","e","i","i","i","o","o","o","o","o","u","u","u","c","n"],x.l)
A.b7Q=new D.GF("Lei anterior + conduta definida = crime\nLei anterior + pena prevista = pena","Se falta uma das duas, a conta n\xe3o fecha e n\xe3o h\xe1 puni\xe7\xe3o. As duas travas precisam estar de p\xe9 ao mesmo tempo.",T.a47)
A.b7R=new D.GF("Crime apagado = puni\xe7\xe3o encerrada\nLei nova melhor + fato anterior = regra melhor","Se a lei nova ajuda, ela alcan\xe7a o fato anterior. Senten\xe7a final n\xe3o bloqueia quem \xe9 favorecido.",T.acQ)
A.b7P=new D.GF("Lei tempor\xe1ria ou excepcional + fato na vig\xeancia = lei se aplica\nFato depois do fim = lei n\xe3o alcan\xe7a","A lei tempor\xe1ria ou excepcional continua valendo para o fato praticado enquanto ela existia, mesmo com julgamento depois do fim.",T.ab0)
A.b7S=new D.GF("A\xe7\xe3o ou omiss\xe3o = tempo do crime\nResultado depois \u2260 tempo do crime","Quem decide o tempo do crime \xe9 a conduta. O efeito pode vir depois, sem trocar o dia que a lei considera.",T.ad9)
A.b7T=new D.GF("Territ\xf3rio nacional + crime = lei brasileira\nExtens\xe3o brasileira + crime = lei brasileira\nEstrangeiro privado aqui + crime = lei brasileira","S\xe3o tr\xeas portas de entrada para a lei brasileira. Basta uma delas estar aberta para este artigo chamar a lei brasileira.",T.a3G)
A.ajj=new B.dv([1,A.b7Q,2,A.b7R,3,A.b7P,4,A.b7S,5,A.b7T],B.H("dv<t,GF>"))
A.cZq=new D.b9("N\xe3o h\xe1 crime",A.c1,A.as,"Sem lei anterior definindo a conduta, ela n\xe3o vira crime. \xc9 a primeira trava do artigo.")
A.cZ0=new D.b9("lei anterior",A.cp,A.as,"A lei precisa existir antes do fato. Anterior \xe9 a palavra que d\xe1 nome ao princ\xedpio da anterioridade.")
A.cZY=new D.b9("que o defina",A.ce,A.bF,"N\xe3o basta existir uma lei qualquer. Ela precisa definir aquela conduta como crime.")
A.d_A=new D.b9("N\xe3o h\xe1 pena",A.c1,A.as,"A segunda trava protege a pena: ningu\xe9m recebe pena que n\xe3o estava prevista antes.")
A.d0s=new D.b9("pr\xe9via comina\xe7\xe3o legal",A.cp,A.as,"Comina\xe7\xe3o \xe9 a previs\xe3o da pena na lei. Pr\xe9via quer dizer antes do fato, nunca criada depois para punir.")
A.c2g=w([A.cZq,A.cZ0,A.cZY,A.d_A,A.d0s],x.n)
A.cZ1=new D.b9("Ningu\xe9m pode ser punido",A.c1,A.as,"A regra abre proibindo a puni\xe7\xe3o quando a lei nova descriminaliza o fato.")
A.d__=new D.b9("lei posterior",A.cp,A.as,"Posterior \xe9 a lei que vem depois do fato. Aqui ela s\xf3 entra para beneficiar, nunca para prejudicar.")
A.d_D=new D.b9("deixa de considerar crime",A.ce,A.as,"\xc9 a descriminaliza\xe7\xe3o: o fato continua tendo acontecido, mas a lei nova tira dele o car\xe1ter de crime.")
A.d_N=new D.b9("cessando",A.lu,A.bF,"Cessando quer dizer parando. A execu\xe7\xe3o da pena n\xe3o continua depois da descriminaliza\xe7\xe3o.")
A.d_5=new D.b9("execu\xe7\xe3o e os efeitos penais da senten\xe7a condenat\xf3ria",A.lu,A.as,"N\xe3o para s\xf3 a pena em curso. Os efeitos penais da condena\xe7\xe3o tamb\xe9m cessam.")
A.d_S=new D.b9("de qualquer modo favorecer o agente",A.ce,A.as,"\xc9 a lei penal mais ben\xe9fica. Se a lei posterior favorece a pessoa, ela volta para alcan\xe7ar o fato anterior.")
A.d0A=new D.b9("aplica-se aos fatos anteriores",A.c1,A.as,"Esta \xe9 a retroatividade ben\xe9fica: a lei nova anda para tr\xe1s no tempo porque ajuda o agente.")
A.d_1=new D.b9("ainda que decididos por senten\xe7a condenat\xf3ria transitada em julgado",A.ei,A.as,"Mesmo com o processo encerrado e a senten\xe7a definitiva, a lei mais ben\xe9fica ainda alcan\xe7a a pessoa.")
A.c_O=w([A.cZ1,A.d__,A.d_D,A.d_N,A.d_5,A.d_S,A.d0A,A.d_1],x.n)
A.cZe=new D.b9("lei excepcional ou tempor\xe1ria",A.cp,A.as,"Lei tempor\xe1ria tem prazo marcado. Lei excepcional nasce para uma situa\xe7\xe3o anormal e vale enquanto ela durar.")
A.d06=new D.b9("embora decorrido o per\xedodo de sua dura\xe7\xe3o",A.ce,A.bF,"O prazo acabou, mas isso n\xe3o apaga o crime praticado enquanto a lei tempor\xe1ria estava valendo.")
A.cZW=new D.b9("cessadas as circunst\xe2ncias que a determinaram",A.ce,A.bF,"A situa\xe7\xe3o excepcional terminou, mas a lei dela continua alcan\xe7ando o fato daquele per\xedodo.")
A.d_m=new D.b9("aplica-se ao fato praticado durante sua vig\xeancia",A.c1,A.as,"\xc9 a ultratividade: a lei continua produzindo efeito depois de sair de cena, s\xf3 para o fato do tempo dela.")
A.cZr=new D.b9("durante sua vig\xeancia",A.ei,A.as,"O limite da ultratividade est\xe1 aqui. Fato fora do per\xedodo de vig\xeancia n\xe3o entra nesta regra.")
A.c80=w([A.cZe,A.d06,A.cZW,A.d_m,A.cZr],x.n)
A.cZU=new D.b9("Considera-se praticado o crime",A.c1,A.as,"O artigo n\xe3o pergunta quando o dano apareceu. Ele manda considerar o crime praticado num momento certo.")
A.d0x=new D.b9("momento da a\xe7\xe3o ou omiss\xe3o",A.cp,A.as,"\xc9 a teoria da atividade: vale quando a pessoa agiu ou deixou de agir, e \xe9 essa data que escolhe a lei do tempo do crime.")
A.d09=new D.b9("ainda que outro seja o momento do resultado",A.eB,A.as,"Resultado depois n\xe3o muda o tempo do crime. A banca troca a\xe7\xe3o por resultado para confundir, e este trecho fecha essa troca.")
A.cyE=w([A.cZU,A.d0x,A.d09],x.n)
A.cZm=new D.b9("Aplica-se a lei brasileira",A.c1,A.as,"\xc9 a territorialidade: crime no Brasil, em regra, responde pela lei brasileira.")
A.cYF=new D.b9("sem preju\xedzo de conven\xe7\xf5es, tratados e regras de direito internacional",A.eB,A.bF,"A regra brasileira n\xe3o apaga compromisso internacional. Tratado e regra de direito internacional continuam valendo ao lado dela.")
A.d07=new D.b9("crime cometido no territ\xf3rio nacional",A.ce,A.as,"A condi\xe7\xe3o do caput \xe9 o lugar: o crime foi cometido dentro do territ\xf3rio nacional.")
A.d_p=new D.b9("extens\xe3o do territ\xf3rio nacional",A.cp,A.as,"O par\xe1grafo primeiro finge, para o Direito Penal, que certos navios e aeronaves s\xe3o peda\xe7o do Brasil.")
A.cZf=new D.b9("embarca\xe7\xf5es e aeronaves brasileiras, de natureza p\xfablica ou a servi\xe7o do governo brasileiro",A.ce,A.bF,"Navio ou aeronave brasileira p\xfablica, ou trabalhando para o governo brasileiro, entra na extens\xe3o sem depender do lugar.")
A.cZS=new D.b9("onde quer que se encontrem",A.ei,A.as,"Este \xe9 o alcance mais largo do artigo: estando a servi\xe7o p\xfablico brasileiro, o lugar do mundo n\xe3o tira a lei brasileira.")
A.d_T=new D.b9("mercantes ou de propriedade privada",A.ce,A.bF,"Sendo brasileira particular, a extens\xe3o fica mais curta e depende de onde a aeronave ou a embarca\xe7\xe3o est\xe1.")
A.d_Y=new D.b9("espa\xe7o a\xe9reo correspondente ou em alto-mar",A.ce,A.as,"A leitura \xe9 respectivamente: aeronave no espa\xe7o a\xe9reo correspondente e embarca\xe7\xe3o em alto-mar.")
A.d03=new D.b9("tamb\xe9m aplic\xe1vel a lei brasileira",A.c1,A.bF,"O par\xe1grafo segundo amplia de novo: at\xe9 navio e aeronave estrangeiros particulares podem cair na lei brasileira.")
A.cYG=new D.b9("aeronaves ou embarca\xe7\xf5es estrangeiras de propriedade privada",A.ce,A.as,"Aqui o bem \xe9 estrangeiro e particular. O que traz a lei brasileira \xe9 ele estar dentro do espa\xe7o do Brasil.")
A.cYE=new D.b9("pouso no territ\xf3rio nacional ou em v\xf4o no espa\xe7o a\xe9reo correspondente",A.ce,A.bF,"Para a aeronave estrangeira particular, vale pousada no Brasil ou voando no espa\xe7o a\xe9reo brasileiro.")
A.d00=new D.b9("porto ou mar territorial do Brasil",A.ce,A.bF,"Para a embarca\xe7\xe3o estrangeira particular, vale porto brasileiro ou mar territorial do Brasil.")
A.c2S=w([A.cZm,A.cYF,A.d07,A.d_p,A.cZf,A.cZS,A.d_T,A.d_Y,A.d03,A.cYG,A.cYE,A.d00],x.n)
A.cUI=new B.dv([1,A.c2g,2,A.c_O,3,A.c80,4,A.cyE,5,A.c2S],x.Q)
A.d3e={lei_slug:0,lei_nome:1,artigo_numero:2,titulo:3,ideia_central:4,complemento:5,explicacao:6,exemplo:7,pegadinhas:8,fonte:9}
A.FD={titulo:0,resumo:1,passos:2,partes:3,contexto:4,termos:5,destaques:6,fluxo:7,tabela:8,ramos:9}
A.bZS=w(["Primeiro passo \xe9 da parte: quem se sente prejudicado entra com a a\xe7\xe3o e diz o que quer. Sem esse pedido, n\xe3o existe processo.","O juiz n\xe3o come\xe7a por conta pr\xf3pria: ele n\xe3o pode abrir uma cobran\xe7a, um div\xf3rcio ou uma indeniza\xe7\xe3o s\xf3 porque soube do problema.","Processo aberto, o juiz toca: ele manda citar a outra parte, organiza os prazos, marca audi\xeancia e decide, sem esperar a parte pedir cada etapa.","Impulso oficial n\xe3o \xe9 o juiz advogar: ele faz o processo andar, mas n\xe3o inventa pedido novo nem decide al\xe9m do que foi pedido.","Exce\xe7\xe3o s\xf3 com lei autorizando: em casos previstos em lei, o juiz pode agir de of\xedcio, por exemplo determinar as provas que faltam para decidir e extinguir o processo abandonado pela parte.","Se a parte abandona: quem come\xe7ou e some por mais de 30 dias, sem dar andamento, pode ver o processo extinto, depois de intimado pessoalmente."],x.s)
A.c6i=w(["Art. 2\xba. O processo come\xe7a por iniciativa da parte e se desenvolve por impulso oficial, salvo as exce\xe7\xf5es previstas em lei."],x.s)
A.c2i=w(["iniciativa da parte: o primeiro passo de quem entra com a a\xe7\xe3o e diz ao juiz o que quer.","impulso oficial: o juiz fazendo o processo j\xe1 aberto andar etapa por etapa, sem esperar pedido a cada movimento.","de of\xedcio: o juiz agindo por iniciativa pr\xf3pria, sem pedido da parte, s\xf3 quando a lei permite.","cita\xe7\xe3o: o chamado oficial para a outra parte saber do processo e se defender."],x.s)
A.cox=w(["iniciativa da parte","impulso oficial","exce\xe7\xe3o s\xf3 com lei"],x.s)
A.cfE=w(["A parte entra com a a\xe7\xe3o e diz o que quer","O juiz manda citar a outra parte","Audi\xeancia, provas e prazos andam por impulso oficial","O juiz decide dentro do que foi pedido"],x.s)
A.bV={titulo:0,colunas:1,linhas:2}
A.cJl=w(["Momento","Quem age"],x.s)
A.cxW=w(["Come\xe7o do processo","A parte, com o pedido"],x.s)
A.crx=w(["Andamento das etapas","O juiz, por impulso oficial"],x.s)
A.ceT=w(["Agir sem pedido","S\xf3 com lei autorizando"],x.s)
A.ca3=w([A.cxW,A.crx,A.ceT],x.E)
A.cV_=new B.a_(A.bV,["Quem faz o qu\xea",A.cJl,A.ca3],x.M)
A.bJ={titulo:0,itens:1,nota:2}
A.ctp=w(["A parte prejudicada entra com a a\xe7\xe3o.","Ela diz quem deve, o que aconteceu e o que quer."],x.s)
A.cTG=new B.a_(A.bJ,["Quem come\xe7a",A.ctp,"Sem pedido, sem processo."],x.M)
A.cvL=w(["O juiz manda citar e organiza as etapas.","Audi\xeancia, provas e decis\xe3o andam por impulso oficial."],x.s)
A.cT7=new B.a_(A.bJ,["Quem toca",A.cvL,"A parte n\xe3o precisa pedir cada movimento."],x.M)
A.clH=w(["S\xf3 quando a lei autoriza o juiz age de of\xedcio.","Exemplo: determinar prova que falta e extinguir processo abandonado."],x.s)
A.cT5=new B.a_(A.bJ,["Exce\xe7\xe3o da lei",A.clH,"Exce\xe7\xe3o n\xe3o vira regra."],x.M)
A.cv4=w([A.cTG,A.cT7,A.cT5],x.J)
A.cX0=new B.a_(A.FD,["Entenda o art. 2: quem pede come\xe7a, o juiz toca o processo","O processo s\xf3 nasce quando a parte pede. Depois de nascer, quem faz ele andar \xe9 o juiz, por impulso oficial, salvo as exce\xe7\xf5es que a lei prev\xea.",A.bZS,A.c6i,y.d,A.c2i,A.cox,A.cfE,A.cV_,A.cv4],x.M)
A.FF={titulo:0,texto:1,destaques:2,fluxo:3,tabela:4}
A.cih=w(["Marina d\xe1 o primeiro passo","juiz toca as etapas","decis\xe3o dentro do pedido"],x.s)
A.cc4=w(["Marina entra com a a\xe7\xe3o pedindo R$ 8.400","O juiz manda citar Paulo","Audi\xeancia e provas andam sem ela pedir cada etapa","Decis\xe3o dentro do pedido, ou extin\xe7\xe3o se ela abandonar"],x.s)
A.cMS=w(["Parte","Papel no caso"],x.s)
A.ccH=w(["Marina","Come\xe7a o processo com o pedido"],x.s)
A.caQ=w(["Paulo","Se defende depois da cita\xe7\xe3o"],x.s)
A.cec=w(["Juiz","Toca as etapas e decide"],x.s)
A.crp=w([A.ccH,A.caQ,A.cec],x.E)
A.cUT=new B.a_(A.bV,["No caso da Marina",A.cMS,A.crp],x.M)
A.cW6=new B.a_(A.FF,["Marina cobra o conserto do carro","Marina pagou R$ 8.400 para a oficina de Paulo consertar o carro, o carro voltou com o mesmo defeito e Paulo se recusou a refazer o servi\xe7o ou devolver o dinheiro. Marina entra com a a\xe7\xe3o pedindo os R$ 8.400 de volta. \xc9 ela quem d\xe1 o primeiro passo: o juiz n\xe3o poderia abrir essa cobran\xe7a sozinho s\xf3 porque ouviu falar do caso. Com o processo aberto, o juiz manda citar Paulo, marca a audi\xeancia e organiza as provas sem Marina precisar pedir cada etapa. No fim, ele decide dentro do que Marina pediu. Se Marina sumisse por mais de 30 dias sem dar andamento, depois de intimada pessoalmente, o juiz poderia extinguir o processo por abandono, uma das exce\xe7\xf5es previstas em lei.",A.cih,A.cc4,A.cUT],x.M)
A.cG9=w(["Pergunta: o juiz pode abrir um processo sozinho porque soube de uma injusti\xe7a? Resposta: n\xe3o. Quem come\xe7a \xe9 a parte. Exce\xe7\xe3o s\xf3 quando a lei autoriza expressamente.","Pergunta: impulso oficial quer dizer que o juiz advoga para um lado? Resposta: n\xe3o. Ele faz o processo andar, mas continua imparcial e decide s\xf3 dentro do que foi pedido.","Pergunta: depois de entrar com a a\xe7\xe3o, a parte precisa pedir cada etapa? Resposta: n\xe3o. O processo se desenvolve por impulso oficial, o juiz toca as etapas.","Pergunta: se a parte abandonar o processo, ele fica parado para sempre? Resposta: n\xe3o. Abandono por mais de 30 dias, com intima\xe7\xe3o pessoal, pode levar \xe0 extin\xe7\xe3o do processo.","Pergunta: a exce\xe7\xe3o prevista em lei deixa o juiz fazer qualquer coisa de of\xedcio? Resposta: n\xe3o. S\xf3 o ato que a lei autoriza, como determinar prova necess\xe1ria e extinguir processo abandonado."],x.s)
A.cVJ=new B.a_(A.d3e,["cpc","C\xf3digo de Processo Civil","2","Quem pede come\xe7a, o juiz toca o processo","Quem quer o processo \xe9 que d\xe1 o primeiro passo. Depois que ele nasce, o juiz faz o processo andar sozinho, etapa por etapa.","O juiz n\xe3o inventa processo por conta pr\xf3pria para cobrar, separar ou punir algu\xe9m. Mas, com o processo j\xe1 aberto, ele n\xe3o fica esperando a parte pedir cada movimento: ele manda citar, marca audi\xeancia, decide os pedidos e empurra o caso at\xe9 o fim. S\xf3 nos casos em que a pr\xf3pria lei autoriza \xe9 que o juiz pode come\xe7ar ou agir sem pedido da parte.",A.cX0,A.cW6,A.cG9,"metodo_leigo_piloto_cpc_art2_mason_2026_12_20"],x.M)
A.ajV={amarelo:0,verde:1,azul:2,rosa:3,laranja:4}
A.aTl=new B.C(0.30196078431372547,0.5254901960784314,0.9372549019607843,0.6745098039215687,C.p)
A.aRz=new B.C(0.30196078431372547,0.5764705882352941,0.7725490196078432,0.9921568627450981,C.p)
A.aRl=new B.C(0.30196078431372547,0.9764705882352941,0.6588235294117647,0.8313725490196079,C.p)
A.aQK=new B.C(0.30196078431372547,0.9921568627450981,0.7294117647058823,0.4549019607843137,C.p)
A.mq=new B.a_(A.ajV,[A.Kk,A.aTl,A.aRz,A.aRl,A.aQK],B.H("a_<c,C>"))
A.Pg=new B.a_(A.ajV,["rgba(253, 230, 138, 0.30)","rgba(134, 239, 172, 0.30)","rgba(147, 197, 253, 0.30)","rgba(249, 168, 212, 0.30)","rgba(253, 186, 116, 0.30)"],x.l)
A.dV={titulo:0,ideia_central:1,complemento:2,explicacao:3,exemplo:4,pegadinhas:5,fonte:6}
A.fw={titulo:0,resumo:1,passos:2,partes:3,contexto:4,termos:5,ramos:6,destaques:7,fluxo:8,tabela:9}
A.cgT=w(["Jurisdi\xe7\xe3o \xe9 poder de julgar: dizer quem tem raz\xe3o na briga civil e mandar cumprir o que foi decidido.","Ju\xedzes exercem em primeiro grau: \xe9 o juiz da vara que recebe a a\xe7\xe3o, ouve as partes, colhe a prova e sentencia.","Tribunais tamb\xe9m exercem: julgam recursos contra as decis\xf5es dos ju\xedzes e as causas que a lei entrega direto a eles.","Em todo o territ\xf3rio nacional: o poder de julgar cobre o pa\xeds inteiro, sem buraco onde a jurisdi\xe7\xe3o civil n\xe3o chegue.","Conforme o CPC: o exerc\xedcio segue as disposi\xe7\xf5es do C\xf3digo, compet\xeancia de cada ju\xedzo, procedimento e limites da decis\xe3o.","N\xe3o \xe9 poder solto: juiz e tribunal julgam dentro das regras, e a decis\xe3o fora delas pode ser corrigida pelo recurso."],x.s)
A.ce7=w(["Art. 16. A jurisdi\xe7\xe3o civil \xe9 exercida pelos ju\xedzes e pelos tribunais em todo o territ\xf3rio nacional, conforme as disposi\xe7\xf5es deste C\xf3digo."],x.s)
A.c_e=w(["jurisdi\xe7\xe3o: o poder de julgar e mandar cumprir a decis\xe3o no caso concreto.","juiz: o julgador de primeiro grau, que recebe a a\xe7\xe3o e sentencia na vara.","tribunal: o \xf3rg\xe3o colegiado que julga recursos e causas pr\xf3prias, como o tribunal de justi\xe7a do estado.","territ\xf3rio nacional: todo o espa\xe7o do pa\xeds, onde a jurisdi\xe7\xe3o civil brasileira alcan\xe7a."],x.s)
A.cBc=w(["Ju\xedzes, em primeiro grau.","Tribunais, nos recursos e causas pr\xf3prias.","Sempre conforme o CPC."],x.s)
A.cTj=new B.a_(A.bJ,["Quem exerce",A.cBc,"Dois andares do mesmo poder de julgar."],x.M)
A.c4f=w(["Em todo o territ\xf3rio nacional.","Capital e cidade pequena do interior.","Sem buraco de jurisdi\xe7\xe3o."],x.s)
A.cT4=new B.a_(A.bJ,["Onde exerce",A.c4f,"O pa\xeds inteiro coberto."],x.M)
A.ccj=w(["Compet\xeancia de cada ju\xedzo respeitada.","Procedimento do C\xf3digo seguido.","Decis\xe3o fora da regra cabe recurso."],x.s)
A.cTm=new B.a_(A.bJ,["Como exerce",A.ccj,"Poder com regra, n\xe3o vontade solta."],x.M)
A.ceE=w([A.cTj,A.cT4,A.cTm],x.J)
A.cAh=w(["ju\xedzes e tribunais","todo o territ\xf3rio nacional","conforme o CPC"],x.s)
A.cEj=w(["Surge uma briga civil em qualquer cidade","O juiz local exerce a jurisdi\xe7\xe3o","Quem perde pode recorrer ao tribunal","A decis\xe3o \xe9 cumprida no territ\xf3rio nacional"],x.s)
A.cgH=w(["Quem","O que faz"],x.s)
A.cHC=w(["Juiz","Recebe a a\xe7\xe3o e sentencia"],x.s)
A.cHh=w(["Tribunal","Julga recursos e causas pr\xf3prias"],x.s)
A.csR=w(["Os dois","Exercem conforme o CPC"],x.s)
A.c7j=w([A.cHC,A.cHh,A.csR],x.E)
A.cVr=new B.a_(A.bV,["Juiz e tribunal",A.cgH,A.c7j],x.M)
A.cQQ=new B.a_(A.fw,["Entenda o art. 16: jurisdi\xe7\xe3o civil em todo o territ\xf3rio","A jurisdi\xe7\xe3o civil \xe9 exercida pelos ju\xedzes e pelos tribunais em todo o territ\xf3rio nacional, conforme as disposi\xe7\xf5es deste C\xf3digo.",A.cgT,A.ce7,y.p,A.c_e,A.ceE,A.cAh,A.cEj,A.cVr],x.M)
A.ew={texto:0,titulo:1,destaques:2,fluxo:3,tabela:4}
A.cwq=w(["fiado de R$ 26.000","juiz da comarca sentencia","tribunal mant\xe9m a condena\xe7\xe3o"],x.s)
A.ccL=w(["O fazendeiro para de pagar o fiado da mercearia","Seu Ant\xf4nio processa no f\xf3rum da comarca","O juiz condena e o tribunal mant\xe9m no recurso","A penhora alcan\xe7a os bens na fazenda"],x.s)
A.c54=w(["Etapa","Quem exerceu"],x.s)
A.cic=w(["A\xe7\xe3o e senten\xe7a","Juiz da comarca"],x.s)
A.bYx=w(["Recurso","Tribunal de justi\xe7a"],x.s)
A.cNN=w(["Penhora na fazenda","Jurisdi\xe7\xe3o cumprindo a decis\xe3o"],x.s)
A.coJ=w([A.cic,A.bYx,A.cNN],x.E)
A.cVq=new B.a_(A.bV,["No caso do seu Ant\xf4nio",A.c54,A.coJ],x.M)
A.cRT=new B.a_(A.ew,["Seu Ant\xf4nio tem uma mercearia numa cidade pequena do interior e vendeu fiado para um fazendeiro da regi\xe3o, que acumulou R$ 26.000 em compras e parou de pagar. Seu Ant\xf4nio entrou com a a\xe7\xe3o de cobran\xe7a no f\xf3rum da pr\xf3pria comarca, e o juiz local citou o fazendeiro, ouviu as testemunhas da mercearia e sentenciou condenando ao pagamento. O fazendeiro recorreu, e o tribunal de justi\xe7a do estado revisou o caso e manteve a condena\xe7\xe3o. Quando ele tentou dizer que, por morar em fazenda longe da capital, nenhuma decis\xe3o alcan\xe7aria os bens dele, o oficial de justi\xe7a penhorou gado e equipamentos na propriedade para garantir o pagamento. Da cidade pequena ao tribunal, a jurisdi\xe7\xe3o civil foi exercida em todo o territ\xf3rio, conforme o CPC, como o art. 16 estabelece.","Seu Ant\xf4nio cobra o fiado da mercearia",A.cwq,A.ccL,A.cVq],x.M)
A.c7X=w(["Pergunta: jurisdi\xe7\xe3o civil \xe9 exercida s\xf3 pelos tribunais? Resposta: n\xe3o. Pelos ju\xedzes e pelos tribunais, conforme o CPC.","Pergunta: cidade pequena do interior fica fora da jurisdi\xe7\xe3o civil? Resposta: n\xe3o. Ela \xe9 exercida em todo o territ\xf3rio nacional.","Pergunta: juiz exerce jurisdi\xe7\xe3o do jeito que quiser? Resposta: n\xe3o. Conforme as disposi\xe7\xf5es do CPC, compet\xeancia, procedimento e limites do C\xf3digo.","Pergunta: tribunal s\xf3 revisa decis\xe3o de juiz? Resposta: n\xe3o s\xf3. Ele julga recursos e tamb\xe9m as causas que a lei entrega direto a ele.","Pergunta: jurisdi\xe7\xe3o \xe9 s\xf3 declarar quem tem raz\xe3o? Resposta: n\xe3o. Inclui mandar cumprir a decis\xe3o, com penhora e execu\xe7\xe3o se precisar."],x.s)
A.cXh=new B.a_(A.dV,["Ju\xedzes e tribunais julgam em todo o Brasil","A jurisdi\xe7\xe3o civil \xe9 exercida pelos ju\xedzes e pelos tribunais em todo o territ\xf3rio nacional, conforme as disposi\xe7\xf5es do CPC.","Jurisdi\xe7\xe3o \xe9 o poder de dizer o direito no caso concreto, julgar a briga e mandar cumprir a decis\xe3o. No civil, esse poder mora nos ju\xedzes, que decidem em primeiro grau, e nos tribunais, que revisam e julgam os recursos e as causas pr\xf3prias. E ele cobre o pa\xeds inteiro: n\xe3o existe peda\xe7o do territ\xf3rio nacional sem jurisdi\xe7\xe3o civil, da capital \xe0 cidade pequena do interior. Conforme o CPC quer dizer que esse exerc\xedcio segue as regras do C\xf3digo, compet\xeancia, procedimento e limites desenhados nele, e n\xe3o a vontade solta de cada julgador.",A.cQQ,A.cRT,A.c7X,"metodo_leigo_cpc_lote_013_016_2026_12_20"],x.M)
A.cbl=w(["Com exclus\xe3o de qualquer outra: \xe9 compet\xeancia exclusiva, juiz estrangeiro n\xe3o substitui o brasileiro.","Im\xf3veis situados no Brasil: a\xe7\xf5es relativas a esses im\xf3veis s\xe3o conhecidas aqui.","Sucess\xe3o heredit\xe1ria: confirma\xe7\xe3o de testamento particular e invent\xe1rio e partilha de bens situados no Brasil.","Estrangeiro ou morando fora n\xe3o muda: autor da heran\xe7a estrangeiro ou domiciliado fora continua com invent\xe1rio aqui dos bens daqui.","Fim do casamento ou da uni\xe3o: div\xf3rcio, separa\xe7\xe3o judicial ou dissolu\xe7\xe3o de uni\xe3o est\xe1vel partilham os bens do Brasil aqui.","Titular estrangeiro tamb\xe9m n\xe3o muda: a partilha dos bens situados no Brasil \xe9 feita pela autoridade brasileira."],x.s)
A.cks=w(["Art. 23. Compete \xe0 autoridade judici\xe1ria brasileira, com exclus\xe3o de qualquer outra:","I - conhecer de a\xe7\xf5es relativas a im\xf3veis situados no Brasil;","II - em mat\xe9ria de sucess\xe3o heredit\xe1ria, proceder \xe0 confirma\xe7\xe3o de testamento particular e ao invent\xe1rio e \xe0 partilha de bens situados no Brasil, ainda que o autor da heran\xe7a seja de nacionalidade estrangeira ou tenha domic\xedlio fora do territ\xf3rio nacional;","III - em div\xf3rcio, separa\xe7\xe3o judicial ou dissolu\xe7\xe3o de uni\xe3o est\xe1vel, proceder \xe0 partilha de bens situados no Brasil, ainda que o titular seja de nacionalidade estrangeira ou tenha domic\xedlio fora do territ\xf3rio nacional."],x.s)
A.c8a=w(["compet\xeancia exclusiva: s\xf3 aquele juiz pode decidir, com exclus\xe3o de qualquer outro.","sucess\xe3o heredit\xe1ria: a transmiss\xe3o dos bens de quem morreu para os herdeiros.","invent\xe1rio e partilha: levantar os bens da heran\xe7a e dividir entre os herdeiros.","autor da heran\xe7a: a pessoa que morreu e deixou os bens."],x.s)
A.cIO=w(["A\xe7\xe3o sobre im\xf3vel no Brasil.","Conhecimento pelo juiz daqui.","Exclus\xe3o de qualquer outro."],x.s)
A.cTo=new B.a_(A.bJ,["Im\xf3vel aqui",A.cIO,"A terra manda no foro."],x.M)
A.cbI=w(["Testamento particular confirmado aqui.","Invent\xe1rio e partilha dos bens daqui.","Mesmo com autor estrangeiro."],x.s)
A.cTe=new B.a_(A.bJ,["Heran\xe7a aqui",A.cbI,"Bens no Brasil, invent\xe1rio no Brasil."],x.M)
A.bYB=w(["Div\xf3rcio, separa\xe7\xe3o ou dissolu\xe7\xe3o.","Bens situados no Brasil.","Mesmo com titular de fora."],x.s)
A.cT8=new B.a_(A.bJ,["Partilha aqui",A.bYB,"A divis\xe3o dos bens daqui \xe9 daqui."],x.M)
A.cEr=w([A.cTo,A.cTe,A.cT8],x.J)
A.cu5=w(["exclus\xe3o de qualquer outra","im\xf3veis situados no Brasil","invent\xe1rio e partilha aqui"],x.s)
A.cEl=w(["Existe im\xf3vel, heran\xe7a ou partilha no Brasil","A mat\xe9ria \xe9 das exclusivas do art. 23","Nenhum juiz estrangeiro decide no lugar","A autoridade brasileira julga e partilha"],x.s)
A.bXb=w(["Mat\xe9ria","Regra"],x.s)
A.cE3=w(["Im\xf3vel no Brasil","A\xe7\xe3o conhecida aqui"],x.s)
A.cMf=w(["Sucess\xe3o com bens aqui","Invent\xe1rio e partilha aqui"],x.s)
A.c2z=w(["Div\xf3rcio ou dissolu\xe7\xe3o","Partilha dos bens daqui aqui"],x.s)
A.bYz=w([A.cE3,A.cMf,A.c2z],x.E)
A.cV2=new B.a_(A.bV,["Compet\xeancia exclusiva do art. 23",A.bXb,A.bYz],x.M)
A.cQN=new B.a_(A.fw,["Entenda o art. 23: compet\xeancia exclusiva, sem juiz estrangeiro","Im\xf3vel no Brasil, invent\xe1rio e partilha de bens aqui e partilha no fim do casamento ou da uni\xe3o: s\xf3 a autoridade judici\xe1ria brasileira.",A.cbl,A.cks,y.o,A.c8a,A.cEr,A.cu5,A.cEl,A.cV2],x.M)
A.c3B=w(["pai morava no Canad\xe1","casa em Curitiba","invent\xe1rio s\xf3 no Brasil"],x.s)
A.cze=w(["O pai morre morando no Canad\xe1","Ele deixa casa e bens no Brasil","O invent\xe1rio dos bens daqui abre aqui","A partilha entrega a casa aos irm\xe3os"],x.s)
A.a9I=w(["Fato","Consequ\xeancia"],x.s)
A.cyw=w(["Pai domiciliado fora","N\xe3o tira a compet\xeancia brasileira"],x.s)
A.bY2=w(["Casa situada no Brasil","Invent\xe1rio e partilha aqui"],x.s)
A.cLN=w(["Juiz estrangeiro","Exclu\xeddo dessa partilha"],x.s)
A.c2o=w([A.cyw,A.bY2,A.cLN],x.E)
A.cVd=new B.a_(A.bV,["No caso da Beatriz",A.a9I,A.c2o],x.M)
A.cRN=new B.a_(A.ew,["Beatriz e o irm\xe3o Rafael perderam o pai, que morava no Canad\xe1 havia vinte anos, mas mantinha uma casa em Curitiba e uma conta com investimentos no Brasil. Um primo sugeriu fazer todo o invent\xe1rio no Canad\xe1, onde o pai morava. Beatriz procurou um advogado e soube que a casa e os bens situados no Brasil entram em invent\xe1rio e partilha perante a autoridade judici\xe1ria brasileira, com exclus\xe3o de qualquer outra, mesmo o pai tendo domic\xedlio fora do pa\xeds. O invent\xe1rio brasileiro levantou a casa de Curitiba, pagou as d\xedvidas e partilhou o restante entre Beatriz e Rafael, sem depender de decis\xe3o canadense sobre os bens daqui.","Beatriz faz o invent\xe1rio da casa de Curitiba",A.c3B,A.cze,A.cVd],x.M)
A.cpF=w(["Pergunta: juiz estrangeiro pode decidir sobre im\xf3vel situado no Brasil? Resposta: n\xe3o. \xc9 compet\xeancia exclusiva da autoridade judici\xe1ria brasileira.","Pergunta: autor da heran\xe7a morando fora leva o invent\xe1rio dos bens do Brasil para fora? Resposta: n\xe3o. Invent\xe1rio e partilha de bens situados aqui s\xe3o feitos aqui.","Pergunta: testamento particular de bens no Brasil \xe9 confirmado onde? Resposta: no Brasil, em mat\xe9ria de sucess\xe3o heredit\xe1ria do inciso II.","Pergunta: div\xf3rcio feito fora partilha os bens situados no Brasil? Resposta: a partilha dos bens daqui compete \xe0 autoridade brasileira, com exclus\xe3o de qualquer outra.","Pergunta: titular estrangeiro muda a partilha dos bens do Brasil? Resposta: n\xe3o. Ainda que estrangeiro ou domiciliado fora, a partilha dos bens daqui \xe9 brasileira."],x.s)
A.cXi=new B.a_(A.dV,["Im\xf3vel, heran\xe7a e partilha no Brasil: s\xf3 juiz brasileiro","Compete \xe0 autoridade judici\xe1ria brasileira, com exclus\xe3o de qualquer outra, julgar a\xe7\xf5es relativas a im\xf3veis no Brasil, invent\xe1rio e partilha de bens situados aqui e partilha de bens no Brasil em div\xf3rcio, separa\xe7\xe3o ou dissolu\xe7\xe3o de uni\xe3o est\xe1vel.","Exclus\xe3o de qualquer outra \xe9 a for\xe7a do art. 23: nessas mat\xe9rias, nenhum juiz estrangeiro decide no lugar do brasileiro. Im\xf3vel situado no Brasil \xe9 discutido aqui. Sucess\xe3o heredit\xe1ria com bens aqui tem confirma\xe7\xe3o de testamento particular, invent\xe1rio e partilha no Brasil, mesmo que o autor da heran\xe7a seja estrangeiro ou more fora. Div\xf3rcio, separa\xe7\xe3o judicial ou dissolu\xe7\xe3o de uni\xe3o est\xe1vel com bens no Brasil tamb\xe9m tem a partilha feita aqui, ainda que o titular seja estrangeiro ou domiciliado fora.",A.cQN,A.cRN,A.cpF,"metodo_leigo_cpc_lote_021_024_2026_12_20"],x.M)
A.FE={contexto:0,partes:1,passos:2,ramos:3,resumo:4,termos:5,titulo:6,destaques:7,fluxo:8,tabela:9}
A.cw4=w(["Art. 10. O juiz n\xe3o pode decidir, em grau algum de jurisdi\xe7\xe3o, com base em fundamento a respeito do qual n\xe3o se tenha dado \xe0s partes oportunidade de se manifestar, ainda que se trate de mat\xe9ria sobre a qual deva decidir de of\xedcio."],x.s)
A.cu2=w(["O problema que a regra evita: a pessoa prepara a defesa inteira sobre um assunto e perde por outro motivo, que nunca foi discutido no processo.","Fundamento \xe9 a raz\xe3o de decidir: pode ser um fato, uma prova, uma lei ou uma interpreta\xe7\xe3o que sustenta o resultado da decis\xe3o.","Se o fundamento \xe9 novo, abre a palavra: antes de decidir com base nele, o juiz intima as partes para se manifestarem sobre aquele ponto espec\xedfico.","Mesmo mat\xe9ria de of\xedcio entra na regra: ainda que o juiz possa conhecer da quest\xe3o sozinho, sem pedido, ele n\xe3o pode us\xe1-la de surpresa para decidir.","Vale em qualquer grau: primeiro grau, apela\xe7\xe3o, recurso especial e extraordin\xe1rio, nenhum julgador pode surpreender as partes com fundamento n\xe3o debatido.","Decis\xe3o de surpresa cai: quem perdeu por fundamento nunca discutido pode recorrer e pedir a anula\xe7\xe3o, para o debate acontecer antes da nova decis\xe3o."],x.s)
A.ex={itens:0,nota:1,titulo:2}
A.cLO=w(["Decidir por fundamento nunca debatido.","Surpreender quem preparou outra defesa."],x.s)
A.cU7=new B.a_(A.ex,[A.cLO,"Surpresa n\xe3o \xe9 fundamento v\xe1lido.","O que \xe9 proibido"],x.M)
A.cIt=w(["Mostra o ponto novo \xe0s partes.","Abre prazo para os dois lados falarem.","S\xf3 depois decide usando aquele fundamento."],x.s)
A.cUm=new B.a_(A.ex,[A.cIt,"Debate antes, decis\xe3o depois.","O que o juiz faz"],x.M)
A.cep=w(["Em qualquer grau de jurisdi\xe7\xe3o.","Tamb\xe9m em mat\xe9ria que ele conhece de of\xedcio."],x.s)
A.cU3=new B.a_(A.ex,[A.cep,"Nem tribunal, nem of\xedcio, escapam da regra.","Onde vale"],x.M)
A.c33=w([A.cU7,A.cUm,A.cU3],x.J)
A.cmA=w(["decis\xe3o de surpresa: decis\xe3o apoiada em fundamento que as partes nunca tiveram chance de discutir.","fundamento: a raz\xe3o que sustenta a decis\xe3o, seja fato, prova, lei ou interpreta\xe7\xe3o.","oportunidade de se manifestar: prazo e meio reais para falar sobre o ponto antes da decis\xe3o.","mat\xe9ria de of\xedcio: quest\xe3o que o juiz pode examinar por iniciativa pr\xf3pria, sem pedido das partes.","grau de jurisdi\xe7\xe3o: cada n\xedvel de julgamento, do juiz de primeiro grau aos tribunais superiores."],x.s)
A.cfW=w(["nada de surpresa","fundamento novo abre a palavra","vale em qualquer grau"],x.s)
A.c0H=w(["O juiz enxerga um fundamento novo","Intima os dois lados sobre esse ponto","As partes se manifestam e provam","S\xf3 depois ele decide com esse fundamento"],x.s)
A.a7F=w(["Ponto","Regra"],x.s)
A.c0y=w(["Fundamento nunca debatido","N\xe3o pode sustentar a decis\xe3o"],x.s)
A.cF9=w(["Mat\xe9ria de of\xedcio","Tamb\xe9m exige debate antes"],x.s)
A.c5_=w(["Tribunal em recurso","Preso \xe0 mesma proibi\xe7\xe3o"],x.s)
A.c8s=w([A.c0y,A.cF9,A.c5_],x.E)
A.cVB=new B.a_(A.bV,["Surpresa proibida",A.a7F,A.c8s],x.M)
A.cRx=new B.a_(A.FE,[y.d,A.cw4,A.cu2,A.c33,"Em grau algum de jurisdi\xe7\xe3o o juiz decide com base em fundamento sobre o qual as partes n\xe3o tiveram oportunidade de se manifestar, ainda que seja mat\xe9ria de of\xedcio.",A.cmA,"Entenda o art. 10: fundamento novo, palavra aberta antes",A.cfW,A.c0H,A.cVB],x.M)
A.c8d=w(["prescri\xe7\xe3o levantada pela ju\xedza","cobran\xe7as por escrito","parcela prescrita separada"],x.s)
A.c7q=w(["Roberto e S\xe9rgio discutem os R$ 54.000","A ju\xedza percebe poss\xedvel prescri\xe7\xe3o","Os dois se manifestam sobre o prazo","A senten\xe7a usa a prescri\xe7\xe3o s\xf3 na parcela velha"],x.s)
A.ckc=w(["Momento","O que aconteceu"],x.s)
A.c7A=w(["Discuss\xe3o inicial","Valores, contrato e recibos"],x.s)
A.cdv=w(["Ponto novo da ju\xedza","Prescri\xe7\xe3o aberta ao debate"],x.s)
A.c2D=w(["Senten\xe7a","Decis\xe3o sem surpresa para ningu\xe9m"],x.s)
A.cKx=w([A.c7A,A.cdv,A.c2D],x.E)
A.cV6=new B.a_(A.bV,["No sal\xe3o do Roberto",A.ckc,A.cKx],x.M)
A.cRS=new B.a_(A.ew,["Roberto alugou um sal\xe3o comercial para o inquilino S\xe9rgio e, depois de anos de alugu\xe9is atrasados, entrou com a a\xe7\xe3o cobrando R$ 54.000. Os dois lados discutiram o processo inteiro em torno dos valores: Roberto juntou o contrato e as planilhas, S\xe9rgio apresentou recibos e alegou que parte j\xe1 tinha sido paga em dinheiro. Ao estudar o caso para sentenciar, a ju\xedza percebeu um ponto que ningu\xe9m tinha levantado: parte da d\xedvida era muito antiga e podia estar prescrita, ou seja, velha demais para ser cobrada. Em vez de negar metade do pedido de surpresa na senten\xe7a, ela intimou Roberto e S\xe9rgio para se manifestarem sobre a prescri\xe7\xe3o. Roberto mostrou que tinha cobrado por escrito v\xe1rias vezes, interrompendo o prazo, e S\xe9rgio respondeu com os seus argumentos. S\xf3 depois desse debate a ju\xedza sentenciou, usando a prescri\xe7\xe3o apenas sobre a parcela que de fato estava prescrita. Se o caso subir em apela\xe7\xe3o e o tribunal enxergar outro fundamento novo, ter\xe1 de abrir a palavra aos dois do mesmo jeito, porque a proibi\xe7\xe3o da surpresa vale em qualquer grau.","Roberto responde sobre a prescri\xe7\xe3o antes da senten\xe7a",A.c8d,A.c7q,A.cV6],x.M)
A.c_s=w(["Pergunta: se a mat\xe9ria \xe9 de ordem p\xfablica e o juiz pode conhec\xea-la de of\xedcio, ele pode decidir com base nela sem ouvir as partes? Resposta: n\xe3o. A regra alcan\xe7a expressamente a mat\xe9ria sobre a qual o juiz deva decidir de of\xedcio. Conhecer sozinho pode, surpreender n\xe3o.","Pergunta: a proibi\xe7\xe3o vale s\xf3 para o juiz de primeiro grau? Resposta: n\xe3o. Vale em grau algum de jurisdi\xe7\xe3o, incluindo tribunal de apela\xe7\xe3o e tribunais superiores.","Pergunta: basta a parte ter falado genericamente no processo para qualquer fundamento estar liberado? Resposta: n\xe3o. A oportunidade precisa ser sobre aquele fundamento espec\xedfico que vai sustentar a decis\xe3o.","Pergunta: o juiz pode usar fundamento novo se ele beneficiar a parte que n\xe3o foi ouvida? Resposta: a regra manda dar oportunidade de manifesta\xe7\xe3o \xe0s partes sobre o fundamento antes da decis\xe3o, sem transformar a surpresa em caminho normal de julgamento.","Pergunta: decis\xe3o de surpresa \xe9 s\xf3 um defeito pequeno, sem consequ\xeancia? Resposta: n\xe3o. Ela fere o contradit\xf3rio e pode ser anulada, para as partes debaterem o fundamento antes de nova decis\xe3o."],x.s)
A.cXj=new B.a_(A.dV,["Nada de decis\xe3o de surpresa","O juiz n\xe3o pode decidir usando um fundamento que nenhuma das partes teve chance de discutir. Se ele enxerga um ponto novo no caso, precisa abrir a palavra aos dois lados antes de decidir com base nele.","Vale para qualquer fundamento, inclusive aqueles que o juiz poderia levantar sozinho, sem pedido de ningu\xe9m, como prescri\xe7\xe3o ou falta de uma condi\xe7\xe3o da a\xe7\xe3o. Vale tamb\xe9m em qualquer inst\xe2ncia: juiz de primeiro grau, tribunal e tribunais superiores est\xe3o presos \xe0 mesma proibi\xe7\xe3o. Quem foi pego de surpresa por um fundamento nunca debatido pode pedir a anula\xe7\xe3o da decis\xe3o.",A.cRx,A.cRS,A.c_s,"metodo_leigo_cpc_lote_009_012_2026_12_20"],x.M)
A.caZ=w(["Postular \xe9 pedir ao juiz: entrar com a a\xe7\xe3o, recorrer ou pedir uma provid\xeancia no processo.","Interesse \xe9 precisar do processo: a decis\xe3o tem de ser necess\xe1ria e \xfatil para proteger o direito.","Legitimidade \xe9 ser a pessoa certa: quem pede \xe9 o titular do direito ou quem a lei autoriza, e contra quem deve responder.","Os dois juntos: interesse sem legitimidade n\xe3o basta, e legitimidade sem interesse tamb\xe9m n\xe3o.","Curiosidade n\xe3o \xe9 interesse: querer saber da briga alheia ou fiscalizar por conta pr\xf3pria n\xe3o abre processo.","Sem um dos dois, o processo pode acabar sem m\xe9rito: o juiz reconhece a falta e extingue, sem dizer quem tinha raz\xe3o no fundo."],x.s)
A.ccE=w(["Art. 17. Para postular em ju\xedzo \xe9 necess\xe1rio ter interesse e legitimidade."],x.s)
A.cBI=w(["postular em ju\xedzo: pedir ao Poder Judici\xe1rio, como autor, r\xe9u que se defende ou recorrente.","interesse processual: a necessidade e a utilidade da decis\xe3o para proteger o direito.","legitimidade: ser a pessoa certa da rela\xe7\xe3o, titular do direito ou autorizado pela lei.","m\xe9rito: o fundo da briga, quem tem raz\xe3o sobre o direito discutido."],x.s)
A.cgp=w(["Necessidade da decis\xe3o.","Utilidade do pedido.","Direito travado ou amea\xe7ado."],x.s)
A.cTK=new B.a_(A.bJ,["Interesse",A.cgp,"Processo precisa servir para alguma coisa."],x.M)
A.cEu=w(["Pessoa certa para pedir.","Contra a pessoa certa.","Titular ou autorizado pela lei."],x.s)
A.cTW=new B.a_(A.bJ,["Legitimidade",A.cEu,"N\xe3o \xe9 qualquer um que entra."],x.M)
A.coo=w(["Curiosidade n\xe3o abre processo.","Briga alheia fica com o dono.","Extin\xe7\xe3o sem julgar o m\xe9rito."],x.s)
A.cTk=new B.a_(A.bJ,["Sem um dos dois",A.coo,"A porta fecha na entrada."],x.M)
A.cjt=w([A.cTK,A.cTW,A.cTk],x.J)
A.cAv=w(["interesse real","pessoa certa","os dois juntos"],x.s)
A.ceV=w(["Surge um direito travado ou amea\xe7ado","A pessoa certa percebe a necessidade","Ela postula em ju\xedzo com interesse","O juiz examina o m\xe9rito da briga"],x.s)
A.cHs=w(["Requisito","Pergunta que responde"],x.s)
A.c6f=w(["Interesse","Preciso mesmo do juiz para resolver?"],x.s)
A.bYZ=w(["Legitimidade","Sou a pessoa certa para pedir?"],x.s)
A.cwT=w(["Faltando um","Processo pode acabar sem m\xe9rito"],x.s)
A.cb8=w([A.c6f,A.bYZ,A.cwT],x.E)
A.cVh=new B.a_(A.bV,["Interesse e legitimidade",A.cHs,A.cb8],x.M)
A.cQJ=new B.a_(A.fw,["Entenda o art. 17: interesse e legitimidade, os dois juntos","Para postular em ju\xedzo \xe9 necess\xe1rio ter interesse e legitimidade.",A.caZ,A.ccE,y.p,A.cBI,A.cjt,A.cAv,A.ceV,A.cVh],x.M)
A.cfu=w(["carro amassado na feira","preju\xedzo de R$ 4.700","vizinho sem legitimidade"],x.s)
A.cj0=w(["O motorista bate no carro de Renata e foge","Ele se recusa a pagar o conserto","Renata, dona do carro, entra com a a\xe7\xe3o","O juiz condena o motorista a pagar"],x.s)
A.c1o=w(["Pessoa","Situa\xe7\xe3o"],x.s)
A.bXM=w(["Renata","Interesse e legitimidade, pode postular"],x.s)
A.cN4=w(["Vizinho indignado","Sem legitimidade, n\xe3o pode"],x.s)
A.cyf=w(["Motorista que bateu","R\xe9u certo da cobran\xe7a"],x.s)
A.cum=w([A.bXM,A.cN4,A.cyf],x.E)
A.cVm=new B.a_(A.bV,["No caso da Renata",A.c1o,A.cum],x.M)
A.cRO=new B.a_(A.ew,["Renata estacionou o carro na rua da feira e, ao voltar, encontrou a lateral amassada e um bilhete do motorista que bateu e fugiu, com a placa anotada por um feirante. O conserto ficou em R$ 4.700 e o motorista se recusou a pagar, dizendo que a culpa era do tr\xe2nsito. Renata entrou com a a\xe7\xe3o cobrando o conserto: ela tem interesse, porque sem a decis\xe3o do juiz o preju\xedzo fica no bolso dela, e tem legitimidade, porque o carro amassado \xe9 dela e quem bateu \xe9 o r\xe9u certo. O vizinho de Renata, que achou o caso um absurdo e queria processar o motorista por conta pr\xf3pria, n\xe3o poderia: o dano n\xe3o \xe9 dele, falta legitimidade, por maior que seja a indigna\xe7\xe3o. O juiz julgou o pedido de Renata e condenou o motorista a pagar o conserto, exatamente porque quem postulou tinha interesse e legitimidade, como o art. 17 exige.","Renata cobra o conserto do carro amassado",A.cfu,A.cj0,A.cVm],x.M)
A.car=w(["Pergunta: basta ter interesse para postular em ju\xedzo? Resposta: n\xe3o. O art. 17 exige interesse e legitimidade, os dois juntos.","Pergunta: posso processar quem prejudicou meu vizinho porque achei injusto? Resposta: n\xe3o. Sem ser o titular do direito ou autorizado pela lei, falta legitimidade.","Pergunta: interesse \xe9 s\xf3 vontade de entrar com processo? Resposta: n\xe3o. \xc9 necessidade e utilidade da decis\xe3o para proteger o direito.","Pergunta: faltando legitimidade, o juiz julga o m\xe9rito mesmo assim? Resposta: n\xe3o. O processo pode ser extinto sem resolu\xe7\xe3o do m\xe9rito.","Pergunta: legitimidade vale s\xf3 para o autor? Resposta: n\xe3o. O r\xe9u tamb\xe9m precisa ser a pessoa certa para responder pela rela\xe7\xe3o discutida."],x.s)
A.cXk=new B.a_(A.dV,["Para entrar no processo, precisa ser o seu caso","Para postular em ju\xedzo \xe9 necess\xe1rio ter interesse e legitimidade: a pessoa precisa de um motivo real para o processo e ser a pessoa certa para pedir aquele direito.","Interesse \xe9 a necessidade e a utilidade do processo: sem a decis\xe3o do juiz, o direito fica travado ou amea\xe7ado, e a decis\xe3o pedida precisa servir para resolver. Legitimidade \xe9 ser o dono da rela\xe7\xe3o discutida: quem sofreu o dano cobra, quem deve responde. Curiosidade, vontade de ajudar sem autoriza\xe7\xe3o ou briga dos outros n\xe3o abrem a porta do processo. Faltando interesse ou legitimidade, o juiz pode extinguir o processo sem julgar o m\xe9rito, porque a a\xe7\xe3o nasceu com a pessoa errada ou sem necessidade.",A.cQJ,A.cRO,A.car,"metodo_leigo_cpc_lote_017_020_2026_12_20"],x.M)
A.cug=w(["Tratado como base: a coopera\xe7\xe3o segue o tratado internacional de que o Brasil faz parte.","Devido processo no Estado requerente: o pedido precisa respeitar as garantias de quem pede e de quem \xe9 atingido.","Igualdade de tratamento: nacionais e estrangeiros, residentes ou n\xe3o, acessam a justi\xe7a em igualdade, com assist\xeancia aos necessitados.","Publicidade com sigilo protegido: o processo \xe9 p\xfablico, salvo sigilo previsto na lei brasileira ou na do Estado requerente.","Autoridade central e informa\xe7\xf5es: existe canal oficial para receber e transmitir pedidos, inclusive com transmiss\xe3o espont\xe2nea de informa\xe7\xf5es.","Sem tratado, reciprocidade diplom\xe1tica: a coopera\xe7\xe3o pode se apoiar em reciprocidade, sem exigi-la para homologar senten\xe7a estrangeira e sem ferir normas fundamentais brasileiras."],x.s)
A.ctj=w(["Art. 26. A coopera\xe7\xe3o jur\xeddica internacional ser\xe1 regida por tratado de que o Brasil faz parte e observar\xe1:","I - o respeito \xe0s garantias do devido processo legal no Estado requerente;","II - a igualdade de tratamento entre nacionais e estrangeiros, residentes ou n\xe3o no Brasil, em rela\xe7\xe3o ao acesso \xe0 justi\xe7a e \xe0 tramita\xe7\xe3o dos processos, assegurando-se assist\xeancia judici\xe1ria aos necessitados;","III - a publicidade processual, exceto nas hip\xf3teses de sigilo previstas na legisla\xe7\xe3o brasileira ou na do Estado requerente;","IV - a exist\xeancia de autoridade central para recep\xe7\xe3o e transmiss\xe3o dos pedidos de coopera\xe7\xe3o;","V - a espontaneidade na transmiss\xe3o de informa\xe7\xf5es a autoridades estrangeiras.","\xa7 1\xba Na aus\xeancia de tratado, a coopera\xe7\xe3o jur\xeddica internacional poder\xe1 realizar-se com base em reciprocidade, manifestada por via diplom\xe1tica.","\xa7 2\xba N\xe3o se exigir\xe1 a reciprocidade referida no \xa7 1\xba para homologa\xe7\xe3o de senten\xe7a estrangeira.","\xa7 3\xba Na coopera\xe7\xe3o jur\xeddica internacional n\xe3o ser\xe1 admitida a pr\xe1tica de atos que contrariem ou que produzam resultados incompat\xedveis com as normas fundamentais que regem o Estado brasileiro.","\xa7 4\xba O Minist\xe9rio da Justi\xe7a exercer\xe1 as fun\xe7\xf5es de autoridade central na aus\xeancia de designa\xe7\xe3o espec\xedfica."],x.s)
A.c6M=w(["Estado requerente: o pa\xeds que pede a coopera\xe7\xe3o.","autoridade central: o \xf3rg\xe3o oficial que recebe e transmite os pedidos entre pa\xedses.","reciprocidade: cooperar porque o outro pa\xeds tamb\xe9m coopera em situa\xe7\xe3o parecida.","homologa\xe7\xe3o: reconhecimento de senten\xe7a estrangeira para produzir efeitos no Brasil."],x.s)
A.c27=w(["Devido processo legal.","Igualdade de tratamento.","Assist\xeancia aos necessitados."],x.s)
A.cTi=new B.a_(A.bJ,["As garantias",A.c27,"Cooperar n\xe3o atropela direitos."],x.M)
A.cjX=w(["Autoridade central recebe.","Autoridade central transmite.","Informa\xe7\xf5es podem ir espontaneamente."],x.s)
A.cTz=new B.a_(A.bJ,["O canal",A.cjX,"Pedido tem caminho oficial."],x.M)
A.cMI=w(["Sem tratado, reciprocidade diplom\xe1tica.","Homologa\xe7\xe3o dispensa reciprocidade.","Normas fundamentais brasileiras travam o ato."],x.s)
A.cTv=new B.a_(A.bJ,["Os limites",A.cMI,"A ponte tem regras e fronteira."],x.M)
A.cDZ=w([A.cTi,A.cTz,A.cTv],x.J)
A.cGO=w(["tratado rege a coopera\xe7\xe3o","igualdade de tratamento","autoridade central"],x.s)
A.bYO=w(["Um pa\xeds precisa de ajuda jur\xeddica do Brasil","O tratado ou a reciprocidade abre o caminho","A autoridade central recebe e transmite o pedido","O ato acontece com garantias e limites"],x.s)
A.cLh=w(["Base","Como funciona"],x.s)
A.cff=w(["Com tratado","O tratado de que o Brasil faz parte rege"],x.s)
A.cGe=w(["Sem tratado","Reciprocidade por via diplom\xe1tica"],x.s)
A.cMs=w(["Sem autoridade designada","Minist\xe9rio da Justi\xe7a exerce a fun\xe7\xe3o"],x.s)
A.ch0=w([A.cff,A.cGe,A.cMs],x.E)
A.cUN=new B.a_(A.bV,["As bases do art. 26",A.cLh,A.ch0],x.M)
A.cQK=new B.a_(A.fw,["Entenda o art. 26: as regras da ponte jur\xeddica entre pa\xedses","Tratado manda na coopera\xe7\xe3o, com garantias do devido processo, igualdade, publicidade, autoridade central e limite nas normas fundamentais brasileiras.",A.cug,A.ctj,y.k,A.c6M,A.cDZ,A.cGO,A.bYO,A.cUN],x.M)
A.c5q=w(["testemunha mora no Brasil","pedido pela autoridade central","assist\xeancia judici\xe1ria garantida"],x.s)
A.cfX=w(["O processo estrangeiro precisa de testemunha aqui","O pedido chega pela autoridade central","Paulo recebe assist\xeancia e igualdade","A testemunha \xe9 ouvida com garantias"],x.s)
A.cuU=w(["Garantia","Onde aparece"],x.s)
A.c6h=w(["Autoridade central","Recebe e transmite o pedido"],x.s)
A.caK=w(["Igualdade","Brasileiro e estrangeiro no mesmo acesso"],x.s)
A.cJd=w(["Assist\xeancia judici\xe1ria","Paulo necessitado n\xe3o fica sem defesa"],x.s)
A.bYL=w([A.c6h,A.caK,A.cJd],x.E)
A.cV7=new B.a_(A.bV,["No caso do Paulo",A.cuU,A.bYL],x.M)
A.cRL=new B.a_(A.ew,["Paulo \xe9 brasileiro e responde a um processo no exterior em que uma testemunha importante mora no Brasil. A autoridade estrangeira enviou pedido de coopera\xe7\xe3o para ouvir essa testemunha, e o pedido chegou pela autoridade central brasileira. Paulo, que n\xe3o tinha dinheiro para advogado no Brasil, recebeu assist\xeancia judici\xe1ria e foi tratado em igualdade com um estrangeiro na mesma situa\xe7\xe3o. A audi\xeancia respeitou o devido processo e a publicidade cab\xedvel, sem expor dado protegido por sigilo. A coopera\xe7\xe3o andou pelo canal oficial, exatamente como o art. 26 organiza a ponte entre os pa\xedses.","Paulo recebe assist\xeancia na coopera\xe7\xe3o",A.c5q,A.cfX,A.cV7],x.M)
A.ci2=w(["Pergunta: coopera\xe7\xe3o internacional s\xf3 existe com tratado? Resposta: n\xe3o. Sem tratado, pode se basear em reciprocidade manifestada por via diplom\xe1tica.","Pergunta: homologa\xe7\xe3o de senten\xe7a estrangeira exige reciprocidade? Resposta: n\xe3o. O par\xe1grafo 2\xba dispensa essa exig\xeancia.","Pergunta: estrangeiro n\xe3o residente pode ser tratado pior no acesso \xe0 justi\xe7a? Resposta: n\xe3o. O artigo manda igualdade entre nacionais e estrangeiros, residentes ou n\xe3o.","Pergunta: publicidade da coopera\xe7\xe3o \xe9 absoluta? Resposta: n\xe3o. H\xe1 exce\xe7\xe3o para sigilo previsto na lei brasileira ou na do Estado requerente.","Pergunta: quem \xe9 a autoridade central se ningu\xe9m foi designado? Resposta: o Minist\xe9rio da Justi\xe7a exerce as fun\xe7\xf5es na aus\xeancia de designa\xe7\xe3o espec\xedfica."],x.s)
A.cXl=new B.a_(A.dV,["Coopera\xe7\xe3o entre pa\xedses com tratado, igualdade e autoridade central","A coopera\xe7\xe3o jur\xeddica internacional \xe9 regida por tratado de que o Brasil faz parte e observa devido processo legal, igualdade de tratamento, publicidade, autoridade central e transmiss\xe3o espont\xe2nea de informa\xe7\xf5es.","Sem tratado, a coopera\xe7\xe3o pode acontecer com base em reciprocidade manifestada por via diplom\xe1tica, mas reciprocidade n\xe3o \xe9 exigida para homologa\xe7\xe3o de senten\xe7a estrangeira. Nenhum ato pode contrariar ou produzir resultado incompat\xedvel com as normas fundamentais do Estado brasileiro. Se n\xe3o houver designa\xe7\xe3o espec\xedfica, o Minist\xe9rio da Justi\xe7a exerce as fun\xe7\xf5es de autoridade central, que recebe e transmite os pedidos.",A.cQK,A.cRL,A.ci2,"metodo_leigo_cpc_lote_025_028_2026_12_20"],x.M)
A.cNo=w(["Regra: direito alheio em nome pr\xf3prio, n\xe3o. Quem pleiteia \xe9 o dono do direito.","Exce\xe7\xe3o autorizada: quando o ordenamento jur\xeddico permite, outra pessoa defende o direito em nome pr\xf3prio.","Isso \xe9 substitui\xe7\xe3o processual: o substituto entra como parte, mas o direito defendido \xe9 do substitu\xeddo.","Exemplos cl\xe1ssicos: sindicato pela categoria e associa\xe7\xe3o pelos associados, nos casos que a lei prev\xea.","O substitu\xeddo pode entrar junto: como assistente litisconsorcial, acompanhando a defesa do direito dele.","Boa inten\xe7\xe3o n\xe3o autoriza: amizade, parentesco ou indigna\xe7\xe3o, sem previs\xe3o no ordenamento, n\xe3o bastam."],x.s)
A.cx_=w(["Art. 18. Ningu\xe9m poder\xe1 pleitear direito alheio em nome pr\xf3prio, salvo quando autorizado pelo ordenamento jur\xeddico.","Par\xe1grafo \xfanico. Havendo substitui\xe7\xe3o processual, o substitu\xeddo poder\xe1 intervir como assistente litisconsorcial."],x.s)
A.bX2=w(["direito alheio: o direito que pertence a outra pessoa.","substitui\xe7\xe3o processual: defender em nome pr\xf3prio, com autoriza\xe7\xe3o da lei, o direito de outra pessoa.","substitu\xeddo: o dono do direito defendido pelo substituto.","assistente litisconsorcial: o substitu\xeddo que entra no processo ao lado do substituto para ajudar na defesa."],x.s)
A.cg7=w(["Direito alheio, dono pleiteia.","Em nome pr\xf3prio, s\xf3 o titular.","Boa inten\xe7\xe3o n\xe3o autoriza."],x.s)
A.cTg=new B.a_(A.bJ,["Regra",A.cg7,"O dono decide pelo direito dele."],x.M)
A.cB4=w(["Autoriza\xe7\xe3o do ordenamento jur\xeddico.","Substitui\xe7\xe3o processual.","Sindicato e associa\xe7\xe3o nos casos da lei."],x.s)
A.cTI=new B.a_(A.bJ,["Exce\xe7\xe3o",A.cB4,"Exce\xe7\xe3o escrita na lei."],x.M)
A.bXD=w(["Direito continua sendo dele.","Pode intervir no processo.","Entra como assistente litisconsorcial."],x.s)
A.cTR=new B.a_(A.bJ,["Substitu\xeddo",A.bXD,"Ele acompanha a pr\xf3pria defesa."],x.M)
A.csB=w([A.cTg,A.cTI,A.cTR],x.J)
A.cMy=w(["direito alheio n\xe3o","exce\xe7\xe3o com autoriza\xe7\xe3o","substitu\xeddo pode entrar"],x.s)
A.cdD=w(["O direito pertence a outra pessoa","A lei autoriza algu\xe9m a defend\xea-lo","O substituto pleiteia em nome pr\xf3prio","O substitu\xeddo pode entrar como assistente"],x.s)
A.cai=w(["Situa\xe7\xe3o","Pode pleitear?"],x.s)
A.c1k=w(["Amigo indignado, sem lei","N\xe3o, direito alheio"],x.s)
A.cha=w(["Sindicato pela categoria","Sim, substitui\xe7\xe3o autorizada"],x.s)
A.c_I=w(["Trabalhador substitu\xeddo","Pode entrar como assistente"],x.s)
A.cjn=w([A.c1k,A.cha,A.c_I],x.E)
A.cVz=new B.a_(A.bV,["Regra e exce\xe7\xe3o",A.cai,A.cjn],x.M)
A.cQI=new B.a_(A.fw,["Entenda o art. 18: direito alheio s\xf3 com autoriza\xe7\xe3o","Ningu\xe9m poder\xe1 pleitear direito alheio em nome pr\xf3prio, salvo quando autorizado pelo ordenamento jur\xeddico. Havendo substitui\xe7\xe3o processual, o substitu\xeddo poder\xe1 intervir como assistente litisconsorcial.",A.cNo,A.cx_,y.p,A.bX2,A.csB,A.cMy,A.cdD,A.cVz],x.M)
A.cd4=w(["horas extras cortadas","sindicato autorizado pela lei","Jorge entra como assistente"],x.s)
A.c71=w(["A f\xe1brica corta as horas extras da categoria","Os trabalhadores t\xeam medo de processar sozinhos","O sindicato pleiteia em nome pr\xf3prio","Jorge interv\xe9m como assistente litisconsorcial"],x.s)
A.c5Y=w(["Quem","Papel no processo"],x.s)
A.c_D=w(["Sindicato","Substituto, pleiteia em nome pr\xf3prio"],x.s)
A.cKn=w(["Jorge e colegas","Substitu\xeddos, donos do direito"],x.s)
A.cnO=w(["Colega sem autoriza\xe7\xe3o","N\xe3o pode pleitear direito alheio"],x.s)
A.cEM=w([A.c_D,A.cKn,A.cnO],x.E)
A.cUX=new B.a_(A.bV,["No caso do Jorge",A.c5Y,A.cEM],x.M)
A.cRR=new B.a_(A.ew,["A f\xe1brica onde Jorge trabalha cortou as horas extras de toda a categoria sem pagar o que j\xe1 tinha sido trabalhado, e muitos colegas tinham medo de processar sozinhos e perder o emprego. O sindicato da categoria entrou com a a\xe7\xe3o em nome pr\xf3prio cobrando as horas extras de todos os trabalhadores, porque a Constitui\xe7\xe3o e a lei autorizam o sindicato a defender os direitos da categoria: \xe9 substitui\xe7\xe3o processual, o direito \xe9 dos trabalhadores, mas quem pleiteia \xe9 o sindicato. Jorge, um dos substitu\xeddos, pediu para intervir no processo como assistente litisconsorcial, juntando os cart\xf5es de ponto dele e acompanhando as audi\xeancias ao lado do sindicato. Quando um colega de outra f\xe1brica, sem autoriza\xe7\xe3o nenhuma, tentou cobrar em nome pr\xf3prio o direito dos vizinhos de bairro, o juiz n\xe3o aceitou: direito alheio em nome pr\xf3prio s\xf3 com autoriza\xe7\xe3o do ordenamento jur\xeddico, como o art. 18 estabelece.","O sindicato cobra as horas extras da categoria",A.cd4,A.c71,A.cUX],x.M)
A.cMY=w(["Pergunta: posso pleitear o direito do meu amigo em nome pr\xf3prio porque ele autorizou de boca? Resposta: n\xe3o. A autoriza\xe7\xe3o precisa vir do ordenamento jur\xeddico, n\xe3o da amizade.","Pergunta: na substitui\xe7\xe3o processual, o direito passa a ser do substituto? Resposta: n\xe3o. O direito continua do substitu\xeddo, o substituto s\xf3 defende em nome pr\xf3prio.","Pergunta: o substitu\xeddo fica de fora do processo? Resposta: n\xe3o precisa. Ele pode intervir como assistente litisconsorcial.","Pergunta: sindicato defendendo a categoria \xe9 exemplo de substitui\xe7\xe3o processual? Resposta: sim, \xe9 um dos exemplos cl\xe1ssicos autorizados pelo ordenamento.","Pergunta: assistente litisconsorcial \xe9 o mesmo que testemunha? Resposta: n\xe3o. Ele \xe9 parte ao lado do substituto, defendendo o pr\xf3prio direito, n\xe3o s\xf3 contando o que viu."],x.s)
A.cXm=new B.a_(A.dV,["Direito dos outros, s\xf3 com autoriza\xe7\xe3o da lei","Ningu\xe9m pode pleitear direito alheio em nome pr\xf3prio, salvo quando autorizado pelo ordenamento jur\xeddico. Havendo substitui\xe7\xe3o processual, o substitu\xeddo pode intervir como assistente litisconsorcial.","A regra protege o dono do direito: s\xf3 ele decide se processa, quando e como. A exce\xe7\xe3o \xe9 a substitui\xe7\xe3o processual, quando a lei autoriza algu\xe9m a defender em nome pr\xf3prio o direito de outra pessoa, como o sindicato defendendo a categoria e a associa\xe7\xe3o defendendo os associados nos casos previstos. Quem substitui \xe9 parte no processo, mas o direito continua sendo do substitu\xeddo, que pode entrar ao lado dele como assistente litisconsorcial para acompanhar e ajudar na defesa do pr\xf3prio direito. Autoriza\xe7\xe3o de boca, amizade ou boa inten\xe7\xe3o n\xe3o substituem a autoriza\xe7\xe3o do ordenamento jur\xeddico.",A.cQI,A.cRR,A.cMY,"metodo_leigo_cpc_lote_017_020_2026_12_20"],x.M)
A.c1i=w(["Tr\xeas territ\xf3rios: processos eleitorais, trabalhistas e administrativos podem receber a ajuda do CPC.","Na aus\xeancia de norma: o CPC s\xf3 entra onde a lei pr\xf3pria n\xe3o regulou aquele ponto. Sil\xeancio da lei especial \xe9 a porta de entrada.","Supletiva completa: falta a regra do ponto, o CPC empresta a dele para o processo andar.","Subsidi\xe1ria ajuda: a regra pr\xf3pria existe, mas n\xe3o resolve sozinha, e o CPC ajuda a interpretar e aplicar.","N\xe3o atropela a lei especial: onde a CLT, a lei eleitoral ou a lei administrativa t\xeam regra pr\xf3pria, \xe9 ela que manda.","Reserva, n\xe3o substituto: o CPC \xe9 o plano B do sistema, para nenhum processo ficar sem caminho por falta de regra."],x.s)
A.c7_=w(["Art. 15. Na aus\xeancia de normas que regulem processos eleitorais, trabalhistas ou administrativos, as disposi\xe7\xf5es deste C\xf3digo lhes ser\xe3o aplicadas supletiva e subsidiariamente."],x.s)
A.cwY=w(["aplica\xe7\xe3o supletiva: completar o que falta na lei pr\xf3pria com a regra do CPC.","aplica\xe7\xe3o subsidi\xe1ria: usar o CPC para ajudar a interpretar e aplicar a regra especial existente.","processo administrativo: o procedimento dentro da Administra\xe7\xe3o P\xfablica, como um recurso contra multa ou benef\xedcio negado.","lei especial: a norma pr\xf3pria daquele processo, como a CLT no trabalhista e o C\xf3digo Eleitoral no eleitoral."],x.s)
A.cbr=w(["Processo eleitoral sem regra do ponto.","Processo trabalhista com buraco na CLT.","Processo administrativo sem forma prevista."],x.s)
A.cTf=new B.a_(A.bJ,["Onde entra",A.cbr,"S\xf3 na aus\xeancia de norma pr\xf3pria."],x.M)
A.cgy=w(["Supletiva, completando o que falta.","Subsidi\xe1ria, ajudando a interpretar.","Sem atropelar a lei especial."],x.s)
A.cTa=new B.a_(A.bJ,["Como entra",A.cgy,"Reserva que completa, n\xe3o substitui."],x.M)
A.c0e=w(["Regra pr\xf3pria existente continua mandando.","CPC n\xe3o muda prazo da CLT por vontade.","Compatibilidade com o processo especial."],x.s)
A.cT9=new B.a_(A.bJ,["Limite",A.c0e,"Ajuda s\xf3 onde cabe."],x.M)
A.cgw=w([A.cTf,A.cTa,A.cT9],x.J)
A.cj_=w(["na aus\xeancia de regra","supletiva e subsidi\xe1ria","n\xe3o atropela a lei especial"],x.s)
A.ca2=w(["O processo especial silencia num ponto","N\xe3o h\xe1 norma pr\xf3pria para aquilo","O CPC empresta a regra dele","O processo anda sem atropelar a lei especial"],x.s)
A.c26=w(["Jeito","O que faz"],x.s)
A.c7F=w(["Supletiva","Completa a regra que falta"],x.s)
A.cut=w(["Subsidi\xe1ria","Ajuda a interpretar a que existe"],x.s)
A.cLe=w(["Lei especial com regra","\xc9 ela que vale, CPC n\xe3o entra"],x.s)
A.cip=w([A.c7F,A.cut,A.cLe],x.E)
A.cUS=new B.a_(A.bV,["Supletiva e subsidi\xe1ria",A.c26,A.cip],x.M)
A.cQO=new B.a_(A.fw,["Entenda o art. 15: o CPC como reserva dos outros processos","Na aus\xeancia de normas que regulem processos eleitorais, trabalhistas ou administrativos, o CPC se aplica supletiva e subsidiariamente.",A.c1i,A.c7_,y.g,A.cwY,A.cgw,A.cj_,A.ca2,A.cUS],x.M)
A.cto=w(["multa da prefeitura","lei municipal sem intima\xe7\xe3o","CPC completando o buraco"],x.s)
A.cch=w(["S\xf4nia recorre da multa no processo administrativo","A lei municipal n\xe3o regula a intima\xe7\xe3o","A servidora aplica a intima\xe7\xe3o do CPC supletivamente","S\xf4nia se defende a tempo e a multa cai"],x.s)
A.adi=w(["Ponto","Regra aplicada"],x.s)
A.cpf=w(["Prazo do recurso","Lei municipal, regra pr\xf3pria"],x.s)
A.c7O=w(["Forma da intima\xe7\xe3o","CPC, de forma supletiva"],x.s)
A.cBv=w(["Resultado","Defesa a tempo, multa anulada"],x.s)
A.ccz=w([A.cpf,A.c7O,A.cBv],x.E)
A.cVb=new B.a_(A.bV,["No caso da S\xf4nia",A.adi,A.ccz],x.M)
A.cRD=new B.a_(A.ew,["S\xf4nia recebeu uma multa da prefeitura por uma placa na fachada da sua papelaria e entrou com recurso no processo administrativo municipal. A lei do munic\xedpio regulava o recurso e o prazo, mas n\xe3o dizia nada sobre como ela seria intimada da decis\xe3o nem sobre o que acontecia se a intima\xe7\xe3o fosse feita para endere\xe7o errado. A servidora que cuidava do caso aplicou, nesse buraco, as regras de intima\xe7\xe3o do CPC, de forma supletiva: intima\xe7\xe3o no endere\xe7o certo, com prazo contado do jeito do C\xf3digo. S\xf4nia foi intimada corretamente, apresentou a defesa a tempo e a multa caiu porque a placa estava regular. O prazo do recurso continuou sendo o da lei municipal, porque ali havia regra pr\xf3pria. O CPC s\xf3 emprestou a regra onde a lei do processo administrativo silenciava, como o art. 15 permite.","S\xf4nia, a multa da placa e a regra emprestada",A.cto,A.cch,A.cVb],x.M)
A.cm4=w(["Pergunta: o CPC substitui a CLT no processo trabalhista? Resposta: n\xe3o. Ele s\xf3 entra na aus\xeancia de norma trabalhista, de forma supletiva e subsidi\xe1ria.","Pergunta: supletiva e subsidi\xe1ria s\xe3o a mesma coisa? Resposta: n\xe3o. Supletiva completa a regra que falta, subsidi\xe1ria ajuda a interpretar a que existe.","Pergunta: onde a lei eleitoral tem regra pr\xf3pria, o CPC pode trocar por outra? Resposta: n\xe3o. Havendo norma pr\xf3pria, \xe9 ela que vale e o CPC n\xe3o atropela.","Pergunta: processo administrativo tamb\xe9m pode receber regra do CPC? Resposta: sim. O art. 15 cita eleitorais, trabalhistas e administrativos.","Pergunta: o CPC entra mesmo havendo regra especial clara sobre o ponto? Resposta: n\xe3o. A porta de entrada \xe9 a aus\xeancia de norma que regule aquele ponto."],x.s)
A.cXn=new B.a_(A.dV,["Onde falta regra, o CPC empresta a dele","Na aus\xeancia de normas que regulem processos eleitorais, trabalhistas ou administrativos, as disposi\xe7\xf5es do CPC se aplicam de forma supletiva e subsidi\xe1ria.","Supletiva \xe9 completar o que falta: a lei pr\xf3pria existe, mas n\xe3o cuidou de um ponto, e o CPC preenche o buraco. Subsidi\xe1ria \xe9 ajudar a interpretar e aplicar a regra que existe, quando ela n\xe3o resolve sozinha. O CPC n\xe3o atropela a lei eleitoral, a CLT ou a lei do processo administrativo: onde elas t\xeam regra pr\xf3pria, \xe9 ela que vale. Ele entra como reserva, para o processo n\xe3o ficar sem caminho quando a norma especial silencia, como numa intima\xe7\xe3o, num prazo ou numa forma de prova n\xe3o previstos.",A.cQO,A.cRD,A.cm4,"metodo_leigo_cpc_lote_013_016_2026_12_20"],x.M)
A.bZd=w(["Regra da casa: processo civil julgado no Brasil anda pelas normas processuais brasileiras, do primeiro ato at\xe9 o recurso.","Vale com estrangeiro no meio: empresa de outro pa\xeds, contrato assinado fora ou bem no exterior n\xe3o mudam, sozinhos, a regra do processo daqui.","Exce\xe7\xe3o tem endere\xe7o certo: s\xf3 disposi\xe7\xe3o espec\xedfica de tratado, conven\xe7\xe3o ou acordo internacional de que o Brasil seja parte afasta a regra brasileira.","Espec\xedfica quer dizer sobre aquele ponto: o tratado pode cuidar da cita\xe7\xe3o no exterior ou da prova colhida fora, e o resto do processo continua pelo CPC.","Cl\xe1usula do contrato n\xe3o \xe9 tratado: as partes podem escolher muita coisa no neg\xf3cio, mas n\xe3o trocam a lei processual do juiz brasileiro por vontade pr\xf3pria.","Se n\xe3o h\xe1 tratado sobre o ponto, aplica o CPC inteiro, sem importar prazo, forma ou recurso de outro pa\xeds."],x.s)
A.c5x=w(["Art. 13. A jurisdi\xe7\xe3o civil ser\xe1 regida pelas normas processuais brasileiras, ressalvadas as disposi\xe7\xf5es espec\xedficas previstas em tratados, conven\xe7\xf5es ou acordos internacionais de que o Brasil seja parte."],x.s)
A.cyv=w(["jurisdi\xe7\xe3o civil: o poder de julgar as causas civis, exercido pelos ju\xedzes e tribunais brasileiros.","normas processuais brasileiras: as regras de como o processo anda aqui, CPC e leis processuais do Brasil.","tratado, conven\xe7\xe3o ou acordo internacional: compromisso firmado entre pa\xedses, que o Brasil assinou e incorporou.","disposi\xe7\xe3o espec\xedfica: a regra do tratado sobre aquele ponto exato do processo, n\xe3o uma autoriza\xe7\xe3o geral para usar lei estrangeira."],x.s)
A.cvQ=w(["Cita\xe7\xe3o, prazos e provas pelo CPC.","Audi\xeancia e recursos pela lei brasileira.","Vale com parte estrangeira no processo."],x.s)
A.cTN=new B.a_(A.bJ,["Regra geral",A.cvQ,"Quem julga aqui, conduz pela regra daqui."],x.M)
A.ciX=w(["Tratado, conven\xe7\xe3o ou acordo internacional.","Brasil precisa ser parte do compromisso.","S\xf3 no ponto espec\xedfico que ele regula."],x.s)
A.cTd=new B.a_(A.bJ,["Exce\xe7\xe3o",A.ciX,"Exce\xe7\xe3o assinada entre pa\xedses, n\xe3o inventada."],x.M)
A.ck6=w(["Costume ou prazo de outro pa\xeds.","Cl\xe1usula solta escolhendo lei processual estrangeira.","Vontade de uma das partes."],x.s)
A.cTM=new B.a_(A.bJ,["N\xe3o afasta",A.ck6,"Contrato n\xe3o vira tratado."],x.M)
A.ccG=w([A.cTN,A.cTd,A.cTM],x.J)
A.bY4=w(["regra brasileira","tratado espec\xedfico afasta","cl\xe1usula n\xe3o \xe9 tratado"],x.s)
A.c7x=w(["A causa \xe9 julgada no Brasil","O processo anda pelas normas brasileiras","H\xe1 tratado espec\xedfico sobre um ponto","S\xf3 esse ponto segue o tratado"],x.s)
A.cLp=w(["Situa\xe7\xe3o","O que vale"],x.s)
A.c5s=w(["Processo civil no Brasil","Normas processuais brasileiras"],x.s)
A.cbH=w(["Tratado espec\xedfico do Brasil","A disposi\xe7\xe3o do tratado naquele ponto"],x.s)
A.cgv=w(["Cl\xe1usula do contrato","N\xe3o troca a lei do processo"],x.s)
A.c8l=w([A.c5s,A.cbH,A.cgv],x.E)
A.cVj=new B.a_(A.bV,["Regra e exce\xe7\xe3o",A.cLp,A.c8l],x.M)
A.cQA=new B.a_(A.fw,["Entenda o art. 13: a regra do processo \xe9 a brasileira","A jurisdi\xe7\xe3o civil ser\xe1 regida pelas normas processuais brasileiras, ressalvadas as disposi\xe7\xf5es espec\xedficas de tratados, conven\xe7\xf5es ou acordos internacionais de que o Brasil seja parte.",A.bZd,A.c5x,y.g,A.cyv,A.ccG,A.bY4,A.c7x,A.cVj],x.M)
A.cK1=w(["m\xe1quinas que n\xe3o chegaram","prazo alem\xe3o recusado","cita\xe7\xe3o por conven\xe7\xe3o"],x.s)
A.c4K=w(["Beatriz paga metade e as m\xe1quinas n\xe3o chegam","Ela processa a fornecedora alem\xe3 no Brasil","A empresa pede a lei processual alem\xe3","O juiz aplica o CPC e cita pela conven\xe7\xe3o"],x.s)
A.clD=w(["Prazos e provas","Normas brasileiras"],x.s)
A.cok=w(["Cita\xe7\xe3o na Alemanha","Conven\xe7\xe3o internacional"],x.s)
A.cls=w(["Contrato assinado fora","N\xe3o muda a regra do processo"],x.s)
A.cBG=w([A.clD,A.cok,A.cls],x.E)
A.cUY=new B.a_(A.bV,["No caso da Beatriz",A.adi,A.cBG],x.M)
A.cRM=new B.a_(A.ew,["Beatriz tem uma importadora em S\xe3o Paulo e comprou m\xe1quinas de uma fornecedora alem\xe3, pagando metade adiantada. As m\xe1quinas nunca chegaram e Beatriz processou a empresa alem\xe3 no Brasil, pedindo o dinheiro de volta e o preju\xedzo dos pedidos parados. A fornecedora respondeu dizendo que, como o contrato foi assinado na Alemanha, o processo deveria seguir os prazos e as formas da lei alem\xe3. O juiz n\xe3o aceitou: a causa est\xe1 sendo julgada pela jurisdi\xe7\xe3o civil brasileira, ent\xe3o cita\xe7\xe3o, prazos, provas e recursos seguem as normas processuais brasileiras. Para citar a empresa l\xe1 na Alemanha, o juiz usou o caminho de coopera\xe7\xe3o previsto em conven\xe7\xe3o internacional de que o Brasil \xe9 parte, porque nesse ponto espec\xedfico existe disposi\xe7\xe3o de tratado. O resto do processo inteiro continuou andando pelo CPC, como manda o art. 13.","Beatriz cobra a fornecedora alem\xe3 no Brasil",A.cK1,A.c4K,A.cUY],x.M)
A.cJB=w(["Pergunta: contrato assinado em outro pa\xeds faz o processo brasileiro seguir a lei processual de l\xe1? Resposta: n\xe3o. A jurisdi\xe7\xe3o civil \xe9 regida pelas normas processuais brasileiras.","Pergunta: qualquer tratado afasta o CPC inteiro? Resposta: n\xe3o. S\xf3 a disposi\xe7\xe3o espec\xedfica do tratado sobre aquele ponto, e o Brasil precisa ser parte dele.","Pergunta: as partes podem escolher no contrato a lei processual estrangeira para o juiz brasileiro? Resposta: n\xe3o. Cl\xe1usula do contrato n\xe3o \xe9 tratado e n\xe3o troca a regra do processo daqui.","Pergunta: empresa estrangeira r\xe9 no Brasil recebe prazos diferentes dos da parte brasileira? Resposta: n\xe3o. O processo anda pelas mesmas normas brasileiras para os dois lados.","Pergunta: citar pessoa que mora fora pode seguir conven\xe7\xe3o internacional? Resposta: sim. \xc9 o exemplo cl\xe1ssico da exce\xe7\xe3o do art. 13, disposi\xe7\xe3o espec\xedfica de tratado de que o Brasil \xe9 parte."],x.s)
A.cXo=new B.a_(A.dV,["Processo no Brasil segue a regra brasileira","A jurisdi\xe7\xe3o civil brasileira \xe9 regida pelas normas processuais do Brasil. S\xf3 foge disso a disposi\xe7\xe3o espec\xedfica de tratado, conven\xe7\xe3o ou acordo internacional de que o Brasil seja parte.","Isso vale mesmo quando a briga envolve empresa ou pessoa de outro pa\xeds, contrato assinado fora ou dinheiro vindo do exterior. Quem julga aqui dentro conduz o processo pelo CPC e pelas leis processuais brasileiras: cita\xe7\xe3o, prazos, provas, audi\xeancia e recursos seguem a regra da casa. A exce\xe7\xe3o n\xe3o \xe9 qualquer costume estrangeiro nem cl\xe1usula solta do contrato. \xc9 preciso um tratado, conven\xe7\xe3o ou acordo internacional assinado pelo Brasil tratando daquele ponto espec\xedfico, como acontece com a cita\xe7\xe3o de pessoa que mora fora ou com a coopera\xe7\xe3o entre pa\xedses.",A.cQA,A.cRM,A.cJB,"metodo_leigo_cpc_lote_013_016_2026_12_20"],x.M)
A.cv2=w(["Alimentos, primeira porta: o credor, quem deve receber, tem domic\xedlio ou resid\xeancia no Brasil.","Alimentos, segunda porta: o r\xe9u mant\xe9m v\xednculos no Brasil, como bens, renda ou benef\xedcios econ\xf4micos.","Consumo: rela\xe7\xe3o de consumo com consumidor domiciliado ou residente no Brasil \xe9 julgada aqui.","Submiss\xe3o expressa: as partes escrevem no contrato que aceitam a jurisdi\xe7\xe3o brasileira.","Submiss\xe3o t\xe1cita: as partes aceitam pelo comportamento, sem escrever, como o r\xe9u que se defende sem contestar a jurisdi\xe7\xe3o.","O art. 22 soma ao art. 21: s\xe3o portas a mais, n\xe3o substituem as tr\xeas liga\xe7\xf5es anteriores."],x.s)
A.cfb=w(["Art. 22. Compete, ainda, \xe0 autoridade judici\xe1ria brasileira processar e julgar as a\xe7\xf5es:","I - de alimentos, quando:","a) o credor tiver domic\xedlio ou resid\xeancia no Brasil;","b) o r\xe9u mantiver v\xednculos no Brasil, tais como posse ou propriedade de bens, recebimento de renda ou obten\xe7\xe3o de benef\xedcios econ\xf4micos;","II - decorrentes de rela\xe7\xf5es de consumo, quando o consumidor tiver domic\xedlio ou resid\xeancia no Brasil;","III - em que as partes, expressa ou tacitamente, se submeterem \xe0 jurisdi\xe7\xe3o nacional."],x.s)
A.cjV=w(["credor de alimentos: quem tem direito de receber a pens\xe3o, como o filho ou o ex-c\xf4njuge necessitado.","v\xednculos no Brasil: bens, renda ou benef\xedcios econ\xf4micos que o r\xe9u mant\xe9m aqui.","rela\xe7\xe3o de consumo: compra ou servi\xe7o entre consumidor e fornecedor.","submiss\xe3o t\xe1cita: aceita\xe7\xe3o da jurisdi\xe7\xe3o pelo comportamento, sem declara\xe7\xe3o escrita."],x.s)
A.c2e=w(["Credor no Brasil.","Ou r\xe9u com v\xednculos aqui.","Bens, renda ou benef\xedcios."],x.s)
A.cTs=new B.a_(A.bJ,["Alimentos",A.c2e,"Quem precisa receber fica protegido."],x.M)
A.cB5=w(["Consumidor no Brasil.","Domic\xedlio ou resid\xeancia aqui.","Fornecedor pode ser de fora."],x.s)
A.cTE=new B.a_(A.bJ,["Consumo",A.cB5,"O consumidor n\xe3o precisa viajar para processar."],x.M)
A.cyO=w(["Expressa, escrita no contrato.","T\xe1cita, pelo comportamento.","Partes aceitam o juiz daqui."],x.s)
A.cTn=new B.a_(A.bJ,["Submiss\xe3o",A.cyO,"Quem aceita, responde aqui."],x.M)
A.cF8=w([A.cTs,A.cTE,A.cTn],x.J)
A.cdo=w(["credor de alimentos no Brasil","consumidor no Brasil","submiss\xe3o \xe0 jurisdi\xe7\xe3o nacional"],x.s)
A.crB=w(["Surge alimentos, consumo ou aceita\xe7\xe3o das partes","O credor ou o consumidor est\xe1 no Brasil","Ou o r\xe9u mant\xe9m v\xednculos e aceita a jurisdi\xe7\xe3o","O juiz brasileiro processa e julga"],x.s)
A.cBb=w(["Frente","Liga\xe7\xe3o com o Brasil"],x.s)
A.cx1=w(["Alimentos","Credor aqui ou r\xe9u com v\xednculos aqui"],x.s)
A.c_P=w(["Consumo","Consumidor domiciliado ou residente aqui"],x.s)
A.c4p=w(["Submiss\xe3o","Partes aceitam, expressa ou tacitamente"],x.s)
A.bXE=w([A.cx1,A.c_P,A.c4p],x.E)
A.cVc=new B.a_(A.bV,["As tr\xeas frentes do art. 22",A.cBb,A.bXE],x.M)
A.cQP=new B.a_(A.fw,["Entenda o art. 22: alimentos, consumo e aceita\xe7\xe3o das partes","Alimentos com credor no Brasil ou r\xe9u com v\xednculos aqui, consumo com consumidor no Brasil e submiss\xe3o das partes trazem o caso para c\xe1.",A.cv2,A.cfb,y.o,A.cjV,A.cF8,A.cdo,A.crB,A.cVc],x.M)
A.cej=w(["filho de sete anos","pai morando em Portugal","apartamento alugado aqui"],x.s)
A.cDp=w(["O pai para de pagar a pens\xe3o do filho","Juliana e o filho moram em Belo Horizonte","O pai mant\xe9m renda de aluguel no Brasil","O juiz brasileiro fixa e cobra a pens\xe3o"],x.s)
A.cmb=w(["Porta do art. 22","Como se abre"],x.s)
A.cj5=w(["Credor no Brasil","Juliana e o filho moram aqui"],x.s)
A.c8i=w(["V\xednculo do r\xe9u","Renda do apartamento alugado"],x.s)
A.cHm=w(["Resultado","Alimentos julgados no Brasil"],x.s)
A.ci1=w([A.cj5,A.c8i,A.cHm],x.E)
A.cVw=new B.a_(A.bV,["No caso da Juliana",A.cmb,A.ci1],x.M)
A.cRI=new B.a_(A.ew,["Juliana mora em Belo Horizonte com o filho de sete anos, e o pai da crian\xe7a foi morar em Portugal depois da separa\xe7\xe3o, parando de pagar a pens\xe3o combinada. Ele mant\xe9m um apartamento alugado em Belo Horizonte, de onde recebe renda todo m\xeas. Juliana entrou com a a\xe7\xe3o de alimentos no Brasil: ela e o filho, credores dos alimentos, t\xeam domic\xedlio aqui, e o pai ainda mant\xe9m v\xednculo econ\xf4mico no pa\xeds com o aluguel do apartamento. O juiz brasileiro fixou a pens\xe3o e determinou o desconto sobre a renda do im\xf3vel, exatamente pelas duas portas do inciso I do art. 22, sem Juliana precisar processar em Portugal.","Juliana pede alimentos do pai que mora fora",A.cej,A.cDp,A.cVw],x.M)
A.c0Q=w(["Pergunta: pai morando fora s\xf3 pode ser cobrado alimentos no pa\xeds dele? Resposta: n\xe3o. Credor com domic\xedlio ou resid\xeancia no Brasil pode pedir aqui.","Pergunta: r\xe9u sem morar aqui, mas com bens e renda no Brasil, responde por alimentos aqui? Resposta: sim. V\xednculos como posse de bens e recebimento de renda abrem a porta.","Pergunta: consumidor no Brasil precisa processar fornecedor estrangeiro fora do pa\xeds? Resposta: n\xe3o. Rela\xe7\xe3o de consumo com consumidor domiciliado ou residente aqui \xe9 julgada no Brasil.","Pergunta: submiss\xe3o \xe0 jurisdi\xe7\xe3o nacional precisa ser escrita? Resposta: n\xe3o. Pode ser expressa ou t\xe1cita, pelo comportamento das partes.","Pergunta: o art. 22 substitui as hip\xf3teses do art. 21? Resposta: n\xe3o. Ele acrescenta portas novas, como diz o compete, ainda."],x.s)
A.cXp=new B.a_(A.dV,["Alimentos, consumo e submiss\xe3o tamb\xe9m v\xeam para o Brasil","Compete ainda \xe0 autoridade judici\xe1ria brasileira julgar alimentos quando o credor tiver domic\xedlio ou resid\xeancia no Brasil ou o r\xe9u mantiver v\xednculos aqui, rela\xe7\xf5es de consumo com consumidor no Brasil e causas em que as partes se submeterem \xe0 jurisdi\xe7\xe3o nacional.","O art. 22 amplia o art. 21 em tr\xeas frentes. Nos alimentos, protege quem precisa receber: credor morando no Brasil pode pedir aqui, e r\xe9u com bens, renda ou benef\xedcios no Brasil tamb\xe9m responde aqui. No consumo, o consumidor domiciliado ou residente no Brasil processa aqui, mesmo contra fornecedor de fora. E se as partes se submeterem \xe0 jurisdi\xe7\xe3o nacional, expressa ou tacitamente, o juiz brasileiro julga porque elas aceitaram.",A.cQP,A.cRI,A.c0Q,"metodo_leigo_cpc_lote_021_024_2026_12_20"],x.M)
A.c5Q=w(["Vale para todo mundo: autor, r\xe9u, advogado, testemunha, perito, oficial de justi\xe7a e juiz. Ningu\xe9m fica de fora da regra.","Falar a verdade dos fatos: inventar hist\xf3ria, alterar documento ou afirmar o que sabe ser falso quebra a boa-f\xe9.","N\xe3o esconder o jogo: omitir documento decisivo, esconder endere\xe7o da outra parte ou segurar informa\xe7\xe3o para surpreender no fim \xe9 jogo sujo.","N\xe3o contradizer a pr\xf3pria conduta: quem aceitou um acordo, recebeu o dinheiro ou criou uma confian\xe7a n\xe3o pode voltar atr\xe1s s\xf3 para prejudicar o outro lado.","N\xe3o usar o processo como arma: entrar com a\xe7\xe3o ou recurso s\xf3 para atrasar, cansar ou chantagear a outra parte \xe9 abuso do direito de processar.","Quem quebra paga: o juiz pode anular o ato feito de m\xe1-f\xe9, aplicar multa, condenar a indenizar o preju\xedzo e at\xe9 desconsiderar a prova obtida com truque."],x.s)
A.crM=w(["Art. 5\xba. Aquele que de qualquer forma participa do processo deve comportar-se de acordo com a boa-f\xe9."],x.s)
A.cpb=w(["boa-f\xe9 processual: honestidade e lealdade na conduta dentro do processo, mesmo quando a pessoa est\xe1 defendendo o pr\xf3prio interesse.","litig\xe2ncia de m\xe1-f\xe9: o uso desonesto do processo, como mentir, esconder prova ou recorrer s\xf3 para atrasar, punido com multa e indeniza\xe7\xe3o.","comportamento contradit\xf3rio: dizer ou fazer uma coisa, criar confian\xe7a no outro lado e depois agir ao contr\xe1rio para tirar vantagem.","abuso processual: usar um direito que existe, como recorrer, com a finalidade escondida de prejudicar ou atrasar."],x.s)
A.cIf=w(["Autor e r\xe9u, com seus advogados.","Testemunha, perito e oficial de justi\xe7a.","O juiz tamb\xe9m age com lealdade."],x.s)
A.cUe=new B.a_(A.ex,[A.cIf,"De qualquer forma participa, de qualquer forma deve boa-f\xe9.","Quem deve"],x.M)
A.cHn=w(["Mentir, falsificar e esconder documento decisivo.","Criar tumulto, atrasar e chantagear com o processo.","Voltar atr\xe1s depois de criar confian\xe7a no outro lado."],x.s)
A.cUg=new B.a_(A.ex,[A.cHn,"Defender o pr\xf3prio lado pode, jogar sujo n\xe3o.","O que pro\xedbe"],x.M)
A.cjG=w(["O ato feito com truque pode ser anulado.","Multa e indeniza\xe7\xe3o pelo preju\xedzo causado.","A prova obtida de m\xe1-f\xe9 perde a for\xe7a."],x.s)
A.cU6=new B.a_(A.ex,[A.cjG,"A desonestidade sai mais cara que a derrota honesta.","Se quebrar"],x.M)
A.c1G=w([A.cUe,A.cUg,A.cU6],x.J)
A.c95=w(["boa-f\xe9 de todos","nada de mentir ou esconder","quem quebra paga"],x.s)
A.c1P=w(["A pessoa participa do processo","Age com honestidade e lealdade","Sem mentira, truque ou abuso","Ato desonesto pode ser punido"],x.s)
A.c4N=w(["Conduta","Resultado"],x.s)
A.c0m=w(["Defender o pr\xf3prio lado","Permitido, com firmeza"],x.s)
A.c4U=w(["Mentir e esconder documento","Quebra a boa-f\xe9"],x.s)
A.c6Z=w(["Litig\xe2ncia de m\xe1-f\xe9","Multa e indeniza\xe7\xe3o"],x.s)
A.c2Q=w([A.c0m,A.c4U,A.c6Z],x.E)
A.cUR=new B.a_(A.bV,["Jogo limpo e jogo sujo",A.c4N,A.c2Q],x.M)
A.cQE=new B.a_(A.fw,["Entenda o art. 5: honestidade de todos, o tempo todo","Toda pessoa que participa do processo, de qualquer forma, deve se comportar de acordo com a boa-f\xe9, sem truque, sem mentira e sem abuso.",A.c5Q,A.crM,y.d,A.cpb,A.c1G,A.c95,A.c1P,A.cUR],x.M)
A.cNy=w(["recibo escondido","cobran\xe7a em dobro","multa por m\xe1-f\xe9"],x.s)
A.c9e=w(["Renata recebe o notebook e assina o recibo","Ela cobra os mesmos R$ 1.900 escondendo o recibo","Felipe mostra o recibo e a conversa de agradecimento","O juiz nega o pedido e pune a m\xe1-f\xe9"],x.s)
A.cer=w(["Pe\xe7a","O que provou"],x.s)
A.cjg=w(["Recibo assinado","Notebook entregue funcionando"],x.s)
A.c1Q=w(["Ordem de servi\xe7o sozinha","Hist\xf3ria incompleta e enganosa"],x.s)
A.cyH=w(["Senten\xe7a","Pedido negado, multa e custas"],x.s)
A.ceG=w([A.cjg,A.c1Q,A.cyH],x.E)
A.cVn=new B.a_(A.bV,["No caso da Renata",A.cer,A.ceG],x.M)
A.cRU=new B.a_(A.ew,["Renata levou o notebook para a assist\xeancia de Felipe, pagou R$ 1.900 pelo conserto e recebeu o aparelho funcionando, com recibo assinado pelos dois. Meses depois, brigada com Felipe por outro motivo, Renata entrou com uma a\xe7\xe3o cobrando os mesmos R$ 1.900, dizendo que nunca tinha recebido o notebook de volta, e juntou s\xf3 a ordem de servi\xe7o, escondendo o recibo de entrega. Felipe apresentou o recibo assinado por ela e a conversa em que Renata agradece pelo conserto. O juiz negou o pedido, reconheceu que Renata alterou a verdade dos fatos e escondeu documento decisivo, e a condenou por litig\xe2ncia de m\xe1-f\xe9, com multa e pagamento das custas. Renata podia ter cobrado qualquer direito verdadeiro que tivesse contra Felipe. O que o art. 5 pro\xedbe \xe9 usar o processo com mentira e documento escondido para tentar receber duas vezes.","Renata cobra duas vezes o mesmo conserto",A.cNy,A.c9e,A.cVn],x.M)
A.cpk=w(["Pergunta: a boa-f\xe9 do art. 5 vale s\xf3 para autor e r\xe9u? Resposta: n\xe3o. Vale para aquele que de qualquer forma participa do processo, incluindo advogado, testemunha, perito e juiz.","Pergunta: defender o pr\xf3prio interesse com firmeza quebra a boa-f\xe9? Resposta: n\xe3o. Cada lado pode argumentar, provar e recorrer. O que quebra \xe9 mentir, esconder, atrasar de prop\xf3sito e abusar.","Pergunta: esconder um documento que prejudica o pr\xf3prio caso \xe9 permitido? Resposta: n\xe3o, quando o documento \xe9 decisivo e a omiss\xe3o serve para enganar o juiz e a outra parte, h\xe1 quebra da boa-f\xe9.","Pergunta: boa-f\xe9 processual \xe9 s\xf3 uma recomenda\xe7\xe3o moral, sem puni\xe7\xe3o? Resposta: n\xe3o. A quebra pode gerar anula\xe7\xe3o do ato, multa por litig\xe2ncia de m\xe1-f\xe9 e indeniza\xe7\xe3o do preju\xedzo.","Pergunta: quem aceitou um acordo e recebeu o dinheiro pode depois cobrar de novo alegando que mudou de ideia? Resposta: n\xe3o. Voltar atr\xe1s depois de criar confian\xe7a no outro lado \xe9 comportamento contradit\xf3rio e fere a boa-f\xe9."],x.s)
A.cXq=new B.a_(A.dV,["No processo, ningu\xe9m pode jogar sujo","Quem entra num processo tem que agir com honestidade e lealdade do come\xe7o ao fim. Vale para quem cobra, para quem se defende, para o advogado, para a testemunha e tamb\xe9m para o juiz.","Boa-f\xe9 aqui n\xe3o \xe9 s\xf3 n\xe3o mentir na cara dura. \xc9 tamb\xe9m n\xe3o esconder documento que muda o caso, n\xe3o inventar endere\xe7o para a outra parte n\xe3o se defender, n\xe3o pedir de novo o que j\xe1 recebeu e n\xe3o mudar de posi\xe7\xe3o s\xf3 para atrapalhar depois de ter criado uma confian\xe7a no outro lado. Quem quebra essa regra pode ter o ato anulado, pagar multa e indenizar o preju\xedzo que causou, como acontece na litig\xe2ncia de m\xe1-f\xe9.",A.cQE,A.cRU,A.cpk,"metodo_leigo_cpc_lote_005_008_2026_12_20"],x.M)
A.c2V=w(["Contrato internacional: a rela\xe7\xe3o atravessa fronteiras, como empresa brasileira comprando de fornecedor estrangeiro.","Cl\xe1usula de elei\xe7\xe3o de foro: as partes escrevem onde as brigas do contrato ser\xe3o julgadas.","Foro exclusivo estrangeiro: o contrato aponta s\xf3 o tribunal de outro pa\xeds, sem alternativa brasileira.","R\xe9u argui na contesta\xe7\xe3o: ele precisa levantar a cl\xe1usula na defesa, no momento pr\xf3prio.","Exce\xe7\xe3o da compet\xeancia exclusiva: im\xf3vel, heran\xe7a e partilha de bens no Brasil continuam s\xf3 com juiz brasileiro.","Regras do art. 63: a cl\xe1usula tamb\xe9m precisa respeitar os par\xe1grafos 1\xba a 4\xba daquele artigo."],x.s)
A.bX5=w(["Art. 25. N\xe3o compete \xe0 autoridade judici\xe1ria brasileira o processamento e o julgamento da a\xe7\xe3o quando houver cl\xe1usula de elei\xe7\xe3o de foro exclusivo estrangeiro em contrato internacional, arguida pelo r\xe9u na contesta\xe7\xe3o.","\xa7 1\xba N\xe3o se aplica o disposto no caput \xe0s hip\xf3teses de compet\xeancia internacional exclusiva previstas neste Cap\xedtulo.","\xa7 2\xba Aplica-se \xe0 hip\xf3tese do caput o art. 63, \xa7\xa7 1\xba a 4\xba."],x.s)
A.c67=w(["foro: o lugar e o tribunal onde a causa deve ser julgada.","cl\xe1usula de elei\xe7\xe3o de foro: a parte do contrato em que as partes escolhem onde processar.","contesta\xe7\xe3o: a defesa apresentada pelo r\xe9u no processo.","compet\xeancia internacional exclusiva: mat\xe9ria que s\xf3 o juiz brasileiro pode julgar."],x.s)
A.clF=w(["Contrato internacional.","Foro estrangeiro exclusivo.","Escolha escrita pelas partes."],x.s)
A.cTl=new B.a_(A.bJ,["A cl\xe1usula",A.clF,"O combinado aponta para fora."],x.M)
A.ci9=w(["R\xe9u argui a cl\xe1usula.","Argui\xe7\xe3o na contesta\xe7\xe3o.","Sem argui\xe7\xe3o, a trava n\xe3o opera igual."],x.s)
A.cTU=new B.a_(A.bJ,["O momento",A.ci9,"A defesa precisa levantar o ponto."],x.M)
A.cKN=w(["Compet\xeancia exclusiva fica no Brasil.","Im\xf3vel e partilha daqui n\xe3o saem.","Art. 63 tamb\xe9m se aplica."],x.s)
A.cT3=new B.a_(A.bJ,["O limite",A.cKN,"Nem toda causa pode ser exportada."],x.M)
A.cIU=w([A.cTl,A.cTU,A.cT3],x.J)
A.c94=w(["foro exclusivo estrangeiro","r\xe9u argui na contesta\xe7\xe3o","compet\xeancia exclusiva fica"],x.s)
A.c2_=w(["As partes assinam contrato internacional","O contrato elege foro estrangeiro exclusivo","O r\xe9u argui a cl\xe1usula na contesta\xe7\xe3o","O juiz brasileiro reconhece a incompet\xeancia"],x.s)
A.ceL=w(["Requisito","Efeito"],x.s)
A.bY1=w(["Cl\xe1usula exclusiva estrangeira","Foro combinado fica fora"],x.s)
A.cwn=w(["Argui\xe7\xe3o na contesta\xe7\xe3o","R\xe9u levanta a cl\xe1usula a tempo"],x.s)
A.cas=w(["Compet\xeancia exclusiva brasileira","Cl\xe1usula n\xe3o afasta o juiz daqui"],x.s)
A.cFy=w([A.bY1,A.cwn,A.cas],x.E)
A.cVv=new B.a_(A.bV,["Quando o Brasil sai da causa",A.ceL,A.cFy],x.M)
A.cQL=new B.a_(A.fw,["Entenda o art. 25: a escolha do foro estrangeiro afasta o juiz brasileiro","Cl\xe1usula exclusiva estrangeira em contrato internacional, arguida pelo r\xe9u na contesta\xe7\xe3o, retira a causa da autoridade judici\xe1ria brasileira.",A.c2V,A.bX5,y.o,A.c67,A.cIU,A.c94,A.c2_,A.cVv],x.M)
A.cdq=w(["contrato internacional","foro exclusivo estrangeiro","cl\xe1usula arguida na contesta\xe7\xe3o"],x.s)
A.c5S=w(["Helena compra m\xe1quinas de fornecedor europeu","O contrato escolhe Amsterd\xe3 como foro exclusivo","Ela processa no Brasil e o r\xe9u contesta","O juiz brasileiro afasta a causa daqui"],x.s)
A.c7l=w(["Cl\xe1usula em contrato internacional","Foro estrangeiro escolhido"],x.s)
A.c72=w(["R\xe9u argui na contesta\xe7\xe3o","Requisito do art. 25 cumprido"],x.s)
A.c3T=w(["Sem compet\xeancia exclusiva","A\xe7\xe3o segue no foro escolhido"],x.s)
A.cmG=w([A.c7l,A.c72,A.c3T],x.E)
A.cUK=new B.a_(A.bV,["No caso da Helena",A.a9I,A.cmG],x.M)
A.cRQ=new B.a_(A.ew,["Helena dirige uma importadora em S\xe3o Paulo e assinou contrato internacional com um fornecedor europeu para comprar m\xe1quinas, com cl\xe1usula expressa de elei\xe7\xe3o de foro exclusivo em Amsterd\xe3. As m\xe1quinas chegaram com defeito e Helena entrou com a a\xe7\xe3o no Brasil pedindo indeniza\xe7\xe3o. O fornecedor apresentou contesta\xe7\xe3o arguindo a cl\xe1usula e mostrando que as duas empresas tinham negociado aquela escolha. Como n\xe3o era mat\xe9ria de compet\xeancia internacional exclusiva brasileira, o juiz reconheceu que n\xe3o competia \xe0 autoridade judici\xe1ria brasileira processar e julgar a a\xe7\xe3o, e Helena precisou cobrar no foro estrangeiro escolhido no contrato.","Helena assina foro exclusivo em Amsterd\xe3",A.cdq,A.c5S,A.cUK],x.M)
A.cEf=w(["Pergunta: qualquer cl\xe1usula de foro estrangeiro afasta o juiz brasileiro? Resposta: n\xe3o. Precisa ser foro exclusivo estrangeiro em contrato internacional e o r\xe9u precisa arguir na contesta\xe7\xe3o.","Pergunta: o juiz pode afastar a causa mesmo se o r\xe9u n\xe3o arguir a cl\xe1usula? Resposta: o artigo exige a argui\xe7\xe3o pelo r\xe9u na contesta\xe7\xe3o para a regra operar.","Pergunta: cl\xe1usula estrangeira tira do Brasil a\xe7\xe3o sobre im\xf3vel situado aqui? Resposta: n\xe3o. Nas hip\xf3teses de compet\xeancia internacional exclusiva, o caput n\xe3o se aplica.","Pergunta: basta escrever foro estrangeiro de qualquer jeito? Resposta: n\xe3o. Aplica-se tamb\xe9m o art. 63, par\xe1grafos 1\xba a 4\xba.","Pergunta: contrato s\xf3 brasileiro entra no art. 25? Resposta: n\xe3o. O artigo fala de cl\xe1usula em contrato internacional."],x.s)
A.cXr=new B.a_(A.dV,["Contrato escolheu foro estrangeiro exclusivo: o Brasil sai da causa","N\xe3o compete ao juiz brasileiro processar e julgar a a\xe7\xe3o quando o contrato internacional tem cl\xe1usula de elei\xe7\xe3o de foro exclusivo estrangeiro e o r\xe9u argui essa cl\xe1usula na contesta\xe7\xe3o.","A cl\xe1usula precisa estar em contrato internacional, eleger foro estrangeiro exclusivo e ser arguida pelo r\xe9u na contesta\xe7\xe3o. Cumpridos esses requisitos, o juiz brasileiro reconhece que a causa foi combinada para outro pa\xeds. A regra n\xe3o vale nas hip\xf3teses de compet\xeancia internacional exclusiva do Cap\xedtulo, como im\xf3vel, invent\xe1rio e partilha de bens no Brasil. Tamb\xe9m se aplicam as exig\xeancias do art. 63, par\xe1grafos 1\xba a 4\xba, sobre a cl\xe1usula de elei\xe7\xe3o de foro.",A.cQL,A.cRQ,A.cEf,"metodo_leigo_cpc_lote_025_028_2026_12_20"],x.M)
A.c0s=w(["R\xe9u domiciliado no Brasil: qualquer que seja a nacionalidade dele, o processo pode correr aqui.","Empresa estrangeira com ag\xeancia, filial ou sucursal no Brasil \xe9 considerada domiciliada no Brasil.","Obriga\xe7\xe3o a cumprir no Brasil: entrega, pagamento ou servi\xe7o que devia acontecer aqui tamb\xe9m traz o caso.","Fato ocorrido no Brasil: acidente, dano ou acontecimento que fundamenta o pedido e aconteceu aqui.","Ato praticado no Brasil: contrato assinado ou executado aqui serve de liga\xe7\xe3o com a jurisdi\xe7\xe3o brasileira.","Basta uma liga\xe7\xe3o: preenchido um dos incisos, a autoridade judici\xe1ria brasileira \xe9 competente."],x.s)
A.cjS=w(["Art. 21. Compete \xe0 autoridade judici\xe1ria brasileira processar e julgar as a\xe7\xf5es em que:","I - o r\xe9u, qualquer que seja a sua nacionalidade, estiver domiciliado no Brasil;","II - no Brasil tiver de ser cumprida a obriga\xe7\xe3o;","III - o fundamento seja fato ocorrido ou ato praticado no Brasil.","Par\xe1grafo \xfanico. Para o fim do disposto no inciso I, considera-se domiciliada no Brasil a pessoa jur\xeddica estrangeira que nele tiver ag\xeancia, filial ou sucursal."],x.s)
A.bXT=w(["domiciliado: quem tem domic\xedlio, a sede jur\xeddica da vida ou da empresa, no lugar.","autoridade judici\xe1ria brasileira: o juiz brasileiro, com poder de processar e julgar a causa.","obriga\xe7\xe3o: o dever de entregar, pagar ou fazer alguma coisa assumido no contrato.","filial ou sucursal: a unidade da empresa estrangeira instalada e funcionando no Brasil."],x.s)
A.caJ=w(["Domiciliado no Brasil.","Nacionalidade n\xe3o importa.","Filial conta como domic\xedlio."],x.s)
A.cTL=new B.a_(A.bJ,["R\xe9u aqui",A.caJ,"A pessoa responde onde mora ou se instala."],x.M)
A.cjp=w(["Entrega no Brasil.","Pagamento no Brasil.","Servi\xe7o no Brasil."],x.s)
A.cTZ=new B.a_(A.bJ,["Obriga\xe7\xe3o aqui",A.cjp,"O cumprimento puxa o processo."],x.M)
A.cvE=w(["Fato ocorrido no Brasil.","Ato praticado no Brasil.","Fundamento ligado ao pa\xeds."],x.s)
A.cTr=new B.a_(A.bJ,["Fato ou ato aqui",A.cvE,"O acontecimento cria a liga\xe7\xe3o."],x.M)
A.cDR=w([A.cTL,A.cTZ,A.cTr],x.J)
A.cdK=w(["r\xe9u domiciliado no Brasil","obriga\xe7\xe3o cumprida aqui","fato ou ato no Brasil"],x.s)
A.cCJ=w(["Surge uma liga\xe7\xe3o do caso com o Brasil","O r\xe9u mora aqui, a obriga\xe7\xe3o \xe9 aqui ou o fato foi aqui","A a\xe7\xe3o \xe9 proposta perante juiz brasileiro","O juiz processa e julga a causa"],x.s)
A.cxm=w(["Liga\xe7\xe3o","Exemplo"],x.s)
A.cbf=w(["R\xe9u domiciliado","Estrangeiro que mora no Brasil"],x.s)
A.bYp=w(["Obriga\xe7\xe3o no Brasil","Entrega combinada em S\xe3o Paulo"],x.s)
A.cbu=w(["Fato ou ato no Brasil","Acidente ou contrato executado aqui"],x.s)
A.ck_=w([A.cbf,A.bYp,A.cbu],x.E)
A.cUJ=new B.a_(A.bV,["As tr\xeas liga\xe7\xf5es do art. 21",A.cxm,A.ck_],x.M)
A.cQD=new B.a_(A.fw,["Entenda o art. 21: tr\xeas liga\xe7\xf5es que trazem o caso para o Brasil","R\xe9u domiciliado no Brasil, obriga\xe7\xe3o a cumprir no Brasil ou fato e ato no Brasil: a autoridade judici\xe1ria brasileira processa e julga.",A.c0s,A.cjS,y.o,A.bXT,A.cDR,A.cdK,A.cCJ,A.cUJ],x.M)
A.c5T=w(["equipamentos de R$ 60.000","filial em S\xe3o Paulo","entrega na loja dela"],x.s)
A.bXF=w(["Camila compra equipamentos da empresa alem\xe3","A entrega defeituosa acontece em S\xe3o Paulo","A filial se recusa a trocar os equipamentos","O juiz brasileiro julga e condena a empresa"],x.s)
A.cDo=w(["Liga\xe7\xe3o","Onde aparece"],x.s)
A.cvc=w(["Filial no Brasil","Empresa considerada domiciliada aqui"],x.s)
A.crE=w(["Obriga\xe7\xe3o no Brasil","Entrega combinada na loja em S\xe3o Paulo"],x.s)
A.cIK=w(["Resultado","Juiz brasileiro processa e julga"],x.s)
A.c4n=w([A.cvc,A.crE,A.cIK],x.E)
A.cV1=new B.a_(A.bV,["No caso da Camila",A.cDo,A.c4n],x.M)
A.cRJ=new B.a_(A.ew,["Camila tem uma loja de cosm\xe9ticos em S\xe3o Paulo e comprou R$ 60.000 em equipamentos de uma empresa alem\xe3 que mant\xe9m filial na capital paulista, com entrega combinada na loja dela. Os equipamentos chegaram com defeito grave e a filial se recusou a trocar, dizendo que a matriz ficava na Alemanha e que Camila deveria processar l\xe1. Camila entrou com a a\xe7\xe3o no Brasil: a empresa estrangeira tem filial aqui, ent\xe3o \xe9 considerada domiciliada no Brasil, e a obriga\xe7\xe3o de entregar os equipamentos devia ser cumprida em S\xe3o Paulo. Duas liga\xe7\xf5es do art. 21 estavam presentes, e o juiz brasileiro processou, julgou e condenou a empresa a trocar os equipamentos e indenizar o preju\xedzo da loja.","Camila processa a empresa estrangeira com filial aqui",A.c5T,A.bXF,A.cV1],x.M)
A.c4B=w(["Pergunta: r\xe9u estrangeiro s\xf3 pode ser processado no pa\xeds dele? Resposta: n\xe3o. Domiciliado no Brasil, qualquer que seja a nacionalidade, ele responde perante a autoridade judici\xe1ria brasileira.","Pergunta: empresa estrangeira sem sede, mas com filial no Brasil, escapa do juiz brasileiro? Resposta: n\xe3o. Com ag\xeancia, filial ou sucursal aqui, ela \xe9 considerada domiciliada no Brasil.","Pergunta: obriga\xe7\xe3o que devia ser cumprida no Brasil pode ser cobrada aqui mesmo com r\xe9u fora? Resposta: sim. O inciso II abre essa porta.","Pergunta: fato ocorrido no Brasil fundamenta a\xe7\xe3o aqui? Resposta: sim. Fato ocorrido ou ato praticado no Brasil \xe9 a terceira liga\xe7\xe3o do artigo.","Pergunta: precisam existir as tr\xeas liga\xe7\xf5es juntas? Resposta: n\xe3o. Basta uma delas para a compet\xeancia brasileira."],x.s)
A.cXs=new B.a_(A.dV,["R\xe9u no Brasil, obriga\xe7\xe3o ou fato aqui: juiz brasileiro julga","Compete \xe0 autoridade judici\xe1ria brasileira processar e julgar quando o r\xe9u estiver domiciliado no Brasil, quando a obriga\xe7\xe3o tiver de ser cumprida no Brasil ou quando o fundamento for fato ocorrido ou ato praticado no Brasil.","A nacionalidade do r\xe9u n\xe3o importa: estrangeiro domiciliado no Brasil responde aqui. Empresa estrangeira com ag\xeancia, filial ou sucursal no Brasil \xe9 considerada domiciliada aqui para esse fim. Tamb\xe9m abre a porta brasileira a obriga\xe7\xe3o que devia ser cumprida no Brasil, como entregar mercadoria em S\xe3o Paulo, e o fato ou ato acontecido no Brasil, como um acidente ou um contrato executado aqui. Basta uma dessas liga\xe7\xf5es com o Brasil.",A.cQD,A.cRJ,A.c4B,"metodo_leigo_cpc_lote_021_024_2026_12_20"],x.M)
A.cwJ=w(["A\xe7\xe3o meramente declarat\xf3ria: pede s\xf3 a declara\xe7\xe3o, sem condena\xe7\xe3o junto.","Admiss\xedvel sempre: a porta continua aberta mesmo depois do problema acontecer.","Ainda que tenha ocorrido a viola\xe7\xe3o: o direito j\xe1 foi desrespeitado, e mesmo assim declarar cabe.","Viola\xe7\xe3o n\xe3o apaga o interesse: a incerteza continua travando e a declara\xe7\xe3o continua \xfatil.","Declarar pode resolver tudo: d\xedvida inexistente declarada encerra cobran\xe7a e negativa\xe7\xe3o.","Tamb\xe9m pode ser o primeiro passo: situa\xe7\xe3o certa primeiro, cobran\xe7a ou cumprimento depois, se precisar."],x.s)
A.caB=w(["Art. 20. \xc9 admiss\xedvel a a\xe7\xe3o meramente declarat\xf3ria, ainda que tenha ocorrido a viola\xe7\xe3o do direito."],x.s)
A.cgc=w(["a\xe7\xe3o meramente declarat\xf3ria: a a\xe7\xe3o que pede s\xf3 a declara\xe7\xe3o do juiz, sem condena\xe7\xe3o.","viola\xe7\xe3o do direito: o desrespeito j\xe1 acontecido, como cobran\xe7a indevida ou negativa\xe7\xe3o.","admiss\xedvel: aceita pelo juiz, o caminho processual est\xe1 aberto.","interesse declarat\xf3rio: a utilidade de tirar a incerteza com a senten\xe7a."],x.s)
A.cid=w(["Declarat\xf3ria \xe9 admiss\xedvel.","Mesmo ap\xf3s a viola\xe7\xe3o.","Sem precisar condenar junto."],x.s)
A.cTS=new B.a_(A.bJ,["Regra",A.cid,"A porta n\xe3o fecha com o dano."],x.M)
A.cH8=w(["Tira a incerteza que trava.","Encerra cobran\xe7a indevida.","Prepara acordo ou cobran\xe7a."],x.s)
A.cTp=new B.a_(A.bJ,["Utilidade",A.cH8,"Declarar continua servindo."],x.M)
A.cGj=w(["N\xe3o \xe9 pr\xeamio de consola\xe7\xe3o.","N\xe3o exige pedido de dinheiro.","N\xe3o perde for\xe7a por ser s\xf3 declara\xe7\xe3o."],x.s)
A.cTQ=new B.a_(A.bJ,["N\xe3o confunda",A.cGj,"Senten\xe7a declarat\xf3ria vale."],x.M)
A.ctV=w([A.cTS,A.cTp,A.cTQ],x.J)
A.cmE=w(["declarar continua cabendo","mesmo depois da viola\xe7\xe3o","incerteza tirada"],x.s)
A.cNm=w(["O direito \xe9 violado e a incerteza fica","A pessoa pede s\xf3 a declara\xe7\xe3o","O juiz declara a situa\xe7\xe3o real","A cobran\xe7a indevida perde o ch\xe3o"],x.s)
A.c4c=w(["Momento","Declarat\xf3ria cabe?"],x.s)
A.c3j=w(["Antes da viola\xe7\xe3o","Sim, para tirar a incerteza"],x.s)
A.cNL=w(["Depois da viola\xe7\xe3o","Sim, o art. 20 garante"],x.s)
A.clQ=w(["Com pedido de dinheiro","Pode, mas n\xe3o \xe9 obrigat\xf3rio"],x.s)
A.cMX=w([A.c3j,A.cNL,A.clQ],x.E)
A.cVx=new B.a_(A.bV,["Antes e depois da viola\xe7\xe3o",A.c4c,A.cMX],x.M)
A.cQC=new B.a_(A.fw,["Entenda o art. 20: viola\xe7\xe3o n\xe3o fecha a porta da declara\xe7\xe3o","\xc9 admiss\xedvel a a\xe7\xe3o meramente declarat\xf3ria, ainda que tenha ocorrido a viola\xe7\xe3o do direito.",A.cwJ,A.caB,y.p,A.cgc,A.ctV,A.cmE,A.cNm,A.cVx],x.M)
A.c99=w(["celular pago \xe0 vista","cobran\xe7a e nome negativado","declara\xe7\xe3o mesmo ap\xf3s a viola\xe7\xe3o"],x.s)
A.cfh=w(["Thiago paga o celular \xe0 vista e guarda o recibo","A financeira cobra d\xedvida que n\xe3o existe e negativa","Ele pede s\xf3 a declara\xe7\xe3o de inexist\xeancia","A senten\xe7a declara e a negativa\xe7\xe3o \xe9 retirada"],x.s)
A.c6B=w(["Fato","Efeito"],x.s)
A.cMR=w(["Viola\xe7\xe3o j\xe1 ocorrida","N\xe3o fecha a declarat\xf3ria"],x.s)
A.cGd=w(["Senten\xe7a declarat\xf3ria","D\xedvida inexistente declarada"],x.s)
A.cEp=w(["Depois da declara\xe7\xe3o","Indeniza\xe7\xe3o cobrada com seguran\xe7a"],x.s)
A.c3_=w([A.cMR,A.cGd,A.cEp],x.E)
A.cVp=new B.a_(A.bV,["No caso do Thiago",A.c6B,A.c3_],x.M)
A.cRF=new B.a_(A.ew,["Thiago pagou \xe0 vista um celular numa loja de bairro e guardou o recibo, mas dois meses depois come\xe7ou a receber liga\xe7\xf5es e cartas de cobran\xe7a de uma financeira, dizendo que ele devia as parcelas de um financiamento que nunca fez, e o nome dele foi negativado. O direito de Thiago j\xe1 tinha sido violado pela cobran\xe7a e pela negativa\xe7\xe3o, e mesmo assim ele entrou com a\xe7\xe3o meramente declarat\xf3ria pedindo a declara\xe7\xe3o de inexist\xeancia da d\xedvida. A financeira tentou dizer que, depois da viola\xe7\xe3o, ele deveria ter pedido indeniza\xe7\xe3o, mas o juiz aplicou o art. 20: a declarat\xf3ria \xe9 admiss\xedvel ainda que tenha ocorrido a viola\xe7\xe3o. A senten\xe7a declarou que a d\xedvida n\xe3o existia, a financeira retirou a negativa\xe7\xe3o e Thiago, com a situa\xe7\xe3o certa, cobrou depois a indeniza\xe7\xe3o pelo nome sujo.","Thiago declara que a d\xedvida n\xe3o existe",A.c99,A.cfh,A.cVp],x.M)
A.cpx=w(["Pergunta: depois da viola\xe7\xe3o do direito, a\xe7\xe3o s\xf3 declarat\xf3ria ainda cabe? Resposta: sim. O art. 20 diz que ela \xe9 admiss\xedvel ainda que tenha ocorrido a viola\xe7\xe3o.","Pergunta: quem sofreu negativa\xe7\xe3o indevida \xe9 obrigado a pedir indeniza\xe7\xe3o junto? Resposta: n\xe3o. Pode pedir s\xf3 a declara\xe7\xe3o de inexist\xeancia da d\xedvida.","Pergunta: a\xe7\xe3o meramente declarat\xf3ria pede condena\xe7\xe3o? Resposta: n\xe3o. Meramente declarat\xf3ria pede s\xf3 a declara\xe7\xe3o do juiz.","Pergunta: declarar d\xedvida inexistente depois da cobran\xe7a resolve alguma coisa? Resposta: sim. Tira o ch\xe3o da cobran\xe7a e da negativa\xe7\xe3o entre as partes.","Pergunta: a viola\xe7\xe3o apaga o interesse de declarar? Resposta: n\xe3o. A incerteza continua e a declara\xe7\xe3o continua \xfatil, por isso o art. 20 a mant\xe9m admiss\xedvel."],x.s)
A.cXt=new B.a_(A.dV,["Declarar continua cabendo, mesmo depois da viola\xe7\xe3o","\xc9 admiss\xedvel a a\xe7\xe3o meramente declarat\xf3ria, ainda que tenha ocorrido a viola\xe7\xe3o do direito. A pessoa n\xe3o perde o caminho da declara\xe7\xe3o s\xf3 porque o dano j\xe1 aconteceu.","Muita gente pensa que, depois da viola\xe7\xe3o, s\xf3 cabe cobrar indeniza\xe7\xe3o ou exigir cumprimento. O art. 20 diz o contr\xe1rio: mesmo com o direito j\xe1 violado, a a\xe7\xe3o s\xf3 de declara\xe7\xe3o continua admiss\xedvel. \xc0s vezes declarar que a d\xedvida n\xe3o existe, que o contrato acabou ou que o documento \xe9 falso resolve o problema inteiro, sem precisar de pedido condenat\xf3rio junto. A viola\xe7\xe3o n\xe3o apaga o interesse de tirar a incerteza, e a declara\xe7\xe3o pode ser o passo que destrava acordo, limpa o nome ou prepara a cobran\xe7a seguinte com a situa\xe7\xe3o j\xe1 certa.",A.cQC,A.cRF,A.cpx,"metodo_leigo_cpc_lote_017_020_2026_12_20"],x.M)
A.cIc=w(["Cita\xe7\xe3o, intima\xe7\xe3o e notifica\xe7\xe3o: avisar oficialmente a pessoa no outro pa\xeds, em ato judicial ou extrajudicial.","Colheita de provas: ouvir testemunha, juntar documento e obter informa\xe7\xf5es para o processo estrangeiro ou brasileiro.","Homologa\xe7\xe3o e cumprimento de decis\xe3o: fazer a decis\xe3o estrangeira valer e ser executada no Brasil.","Medida judicial de urg\xeancia: conceder prote\xe7\xe3o r\xe1pida quando esperar causaria dano dif\xedcil de reparar.","Assist\xeancia jur\xeddica internacional: apoiar juridicamente quem precisa dentro da coopera\xe7\xe3o entre pa\xedses.","Outra medida n\xe3o proibida: qualquer medida judicial ou extrajudicial que a lei brasileira n\xe3o pro\xedba tamb\xe9m pode ser objeto."],x.s)
A.cfv=w(["Art. 27. A coopera\xe7\xe3o jur\xeddica internacional ter\xe1 por objeto:","I - cita\xe7\xe3o, intima\xe7\xe3o e notifica\xe7\xe3o judicial e extrajudicial;","II - colheita de provas e obten\xe7\xe3o de informa\xe7\xf5es;","III - homologa\xe7\xe3o e cumprimento de decis\xe3o;","IV - concess\xe3o de medida judicial de urg\xeancia;","V - assist\xeancia jur\xeddica internacional;","VI - qualquer outra medida judicial ou extrajudicial n\xe3o proibida pela lei brasileira."],x.s)
A.cpG=w(["cita\xe7\xe3o: o chamado oficial para a pessoa entrar no processo e se defender.","colheita de provas: produzir e reunir prova, como ouvir testemunha e obter documento.","medida de urg\xeancia: prote\xe7\xe3o r\xe1pida do juiz antes da decis\xe3o final.","assist\xeancia jur\xeddica internacional: apoio jur\xeddico prestado na coopera\xe7\xe3o entre pa\xedses."],x.s)
A.c0r=w(["Cita\xe7\xe3o e intima\xe7\xe3o.","Notifica\xe7\xe3o judicial e extrajudicial.","Provas e informa\xe7\xf5es."],x.s)
A.cTV=new B.a_(A.bJ,["Comunicar e provar",A.c0r,"A pessoa \xe9 avisada e a prova anda."],x.M)
A.bXz=w(["Homologa\xe7\xe3o de decis\xe3o.","Cumprimento no Brasil.","Medida de urg\xeancia."],x.s)
A.cTJ=new B.a_(A.bJ,["Decidir e cumprir",A.bXz,"Decis\xe3o de fora ganha efeito aqui."],x.M)
A.cyz=w(["Assist\xeancia jur\xeddica internacional.","Outra medida cab\xedvel.","Nada proibido pela lei brasileira."],x.s)
A.cTq=new B.a_(A.bJ,["Apoiar e completar",A.cyz,"A lista fecha sem abrir para o proibido."],x.M)
A.cKk=w([A.cTV,A.cTJ,A.cTq],x.J)
A.cHd=w(["cita\xe7\xe3o e intima\xe7\xe3o","colheita de provas","medida de urg\xeancia"],x.s)
A.cuo=w(["Surge uma necessidade em outro pa\xeds","O pedido entra na coopera\xe7\xe3o internacional","A medida \xe9 citada, provada ou homologada","O processo estrangeiro ou brasileiro avan\xe7a"],x.s)
A.ccA=w(["Objeto","Exemplo"],x.s)
A.cCl=w(["Comunica\xe7\xe3o","Citar pessoa que mora no Brasil"],x.s)
A.c6J=w(["Prova","Ouvir testemunha e obter informa\xe7\xe3o"],x.s)
A.ck2=w(["Decis\xe3o e urg\xeancia","Homologar decis\xe3o e proteger bem"],x.s)
A.cbJ=w([A.cCl,A.c6J,A.ck2],x.E)
A.cV4=new B.a_(A.bV,["Os objetos do art. 27",A.ccA,A.cbJ],x.M)
A.cQR=new B.a_(A.fw,["Entenda o art. 27: para que serve a coopera\xe7\xe3o internacional","Cita\xe7\xe3o, prova, homologa\xe7\xe3o, urg\xeancia, assist\xeancia e outra medida n\xe3o proibida pela lei brasileira s\xe3o os objetos da coopera\xe7\xe3o.",A.cIc,A.cfv,y.k,A.cpG,A.cKk,A.cHd,A.cuo,A.cV4],x.M)
A.cfL=w(["cita\xe7\xe3o por coopera\xe7\xe3o","contador ouvido no Brasil","defesa desde o in\xedcio"],x.s)
A.c2W=w(["O processo corre no exterior","L\xedvia \xe9 citada em Recife pela coopera\xe7\xe3o","O contador presta prova no Brasil","A prova \xe9 transmitida ao juiz estrangeiro"],x.s)
A.cjW=w(["Objeto","Como aparece"],x.s)
A.cjx=w(["Cita\xe7\xe3o","Envelope oficial entregue em casa"],x.s)
A.cHf=w(["Colheita de provas","Contador ouvido no Brasil"],x.s)
A.c65=w(["Informa\xe7\xf5es","Extratos obtidos e transmitidos"],x.s)
A.ch4=w([A.cjx,A.cHf,A.c65],x.E)
A.cUW=new B.a_(A.bV,["No caso da L\xedvia",A.cjW,A.ch4],x.M)
A.cRE=new B.a_(A.ew,["L\xedvia mora em Recife e foi citada para responder a um processo que corre no exterior sobre uma sociedade que ela tinha com um s\xf3cio estrangeiro. A cita\xe7\xe3o chegou por coopera\xe7\xe3o jur\xeddica internacional, com o envelope oficial entregue na casa dela. Depois, o juiz estrangeiro pediu a colheita de prova de um contador que tamb\xe9m mora no Brasil e a obten\xe7\xe3o de extratos da sociedade. L\xedvia conseguiu se defender sabendo do processo desde o in\xedcio, e a prova produzida aqui foi transmitida pelo canal da coopera\xe7\xe3o, nos objetos dos incisos I e II do art. 27.","L\xedvia \xe9 citada em Recife para processo de fora",A.cfL,A.c2W,A.cUW],x.M)
A.cIk=w(["Pergunta: coopera\xe7\xe3o internacional serve s\xf3 para cita\xe7\xe3o? Resposta: n\xe3o. Ela tamb\xe9m alcan\xe7a prova, homologa\xe7\xe3o, urg\xeancia, assist\xeancia e outra medida n\xe3o proibida.","Pergunta: notifica\xe7\xe3o extrajudicial entra no objeto? Resposta: sim. O inciso I fala de cita\xe7\xe3o, intima\xe7\xe3o e notifica\xe7\xe3o judicial e extrajudicial.","Pergunta: decis\xe3o estrangeira pode ser homologada e cumprida pela coopera\xe7\xe3o? Resposta: sim. Homologa\xe7\xe3o e cumprimento de decis\xe3o est\xe3o no inciso III.","Pergunta: medida urgente precisa esperar o fim do processo estrangeiro? Resposta: n\xe3o. Concess\xe3o de medida judicial de urg\xeancia \xe9 objeto pr\xf3prio do inciso IV.","Pergunta: qualquer medida imagin\xe1vel entra no inciso VI? Resposta: n\xe3o. S\xf3 medida judicial ou extrajudicial n\xe3o proibida pela lei brasileira."],x.s)
A.cXu=new B.a_(A.dV,["Citar, provar, homologar e socorrer: o objeto da coopera\xe7\xe3o","A coopera\xe7\xe3o jur\xeddica internacional tem por objeto cita\xe7\xe3o, intima\xe7\xe3o e notifica\xe7\xe3o, colheita de provas e informa\xe7\xf5es, homologa\xe7\xe3o e cumprimento de decis\xe3o, medida de urg\xeancia, assist\xeancia jur\xeddica e outra medida n\xe3o proibida pela lei brasileira.","A lista mostra para que a ponte entre pa\xedses serve. Ela alcan\xe7a atos judiciais e extrajudiciais de comunica\xe7\xe3o, busca de prova e informa\xe7\xe3o, decis\xe3o estrangeira que precisa valer e ser cumprida, urg\xeancia que n\xe3o pode esperar, assist\xeancia jur\xeddica internacional e qualquer outra medida judicial ou extrajudicial que a lei brasileira n\xe3o pro\xedba.",A.cQR,A.cRE,A.cIk,"metodo_leigo_cpc_lote_025_028_2026_12_20"],x.M)
A.cAr=w(["N\xe3o retroage: a regra nova n\xe3o alcan\xe7a o passado para desfazer o que j\xe1 foi praticado e valeu.","Aplica imediatamente: processo em curso n\xe3o espera acabar. Os atos seguintes j\xe1 seguem a norma nova.","Ato praticado fica: cita\xe7\xe3o feita, audi\xeancia realizada e prova colhida sob a lei antiga continuam v\xe1lidos.","Situa\xe7\xe3o consolidada fica: prazo encerrado, preclus\xe3o consumada e posi\xe7\xe3o processual j\xe1 adquirida n\xe3o s\xe3o reabertos pela regra nova.","Cada ato no seu tempo: \xe9 o isolamento dos atos processuais, o passado pela lei antiga e o futuro pela lei nova.","Prazo correndo pede cuidado: a contagem segue a regra que protege o ato j\xe1 iniciado, sem encurtar de surpresa o tempo de quem j\xe1 estava contando."],x.s)
A.cdw=w(["Art. 14. A norma processual n\xe3o retroagir\xe1 e ser\xe1 aplic\xe1vel imediatamente aos processos em curso, respeitados os atos processuais praticados e as situa\xe7\xf5es jur\xeddicas consolidadas sob a vig\xeancia da norma revogada."],x.s)
A.c3M=w(["retroagir: voltar no tempo para atingir ato j\xe1 praticado, o que a norma processual nova n\xe3o faz.","aplica\xe7\xe3o imediata: a regra nova passa a valer j\xe1 nos processos em curso, para os atos seguintes.","ato processual praticado: o que j\xe1 foi feito no processo, como cita\xe7\xe3o, audi\xeancia e juntada de prova.","situa\xe7\xe3o jur\xeddica consolidada: posi\xe7\xe3o j\xe1 fechada sob a lei antiga, como prazo encerrado ou direito processual adquirido."],x.s)
A.c0I=w(["Atos praticados continuam v\xe1lidos.","Situa\xe7\xf5es consolidadas ficam protegidas.","Ningu\xe9m refaz o que j\xe1 valeu."],x.s)
A.cTB=new B.a_(A.bJ,["Passado",A.c0I,"A regra nova n\xe3o apaga a hist\xf3ria."],x.M)
A.c41=w(["Atos seguintes seguem a norma nova.","Vale j\xe1 nos processos em curso.","N\xe3o espera o processo acabar."],x.s)
A.cTc=new B.a_(A.bJ,["Futuro",A.c41,"Processo velho, regra nova daqui para frente."],x.M)
A.c7b=w(["Prazo em curso n\xe3o encurta de surpresa.","Preclus\xe3o consumada n\xe3o reabre.","Cada ato obedece \xe0 regra do seu tempo."],x.s)
A.cTX=new B.a_(A.bJ,["Cuidado",A.c7b,"Isolamento dos atos processuais."],x.M)
A.cl_=w([A.cTB,A.cTc,A.cTX],x.J)
A.cdl=w(["n\xe3o retroage","vale imediatamente","ato feito fica"],x.s)
A.cNU=w(["A norma processual nova entra em vigor","Atos j\xe1 praticados continuam valendo","Situa\xe7\xf5es consolidadas ficam protegidas","Atos seguintes seguem a regra nova"],x.s)
A.cdx=w(["Momento","Regra que vale"],x.s)
A.cKe=w(["Ato j\xe1 praticado","A lei antiga, ato respeitado"],x.s)
A.cxM=w(["Situa\xe7\xe3o consolidada","Protegida, n\xe3o reabre"],x.s)
A.cN5=w(["Ato seguinte no processo","A norma nova, imediatamente"],x.s)
A.c7f=w([A.cKe,A.cxM,A.cN5],x.E)
A.cVi=new B.a_(A.bV,["Antes e depois da regra nova",A.cdx,A.c7f],x.M)
A.cQM=new B.a_(A.fw,["Entenda o art. 14: vale j\xe1, sem voltar no tempo","A norma processual n\xe3o retroagir\xe1 e ser\xe1 aplic\xe1vel imediatamente aos processos em curso, respeitados os atos praticados e as situa\xe7\xf5es consolidadas sob a norma revogada.",A.cAr,A.cdw,y.g,A.c3M,A.cl_,A.cdl,A.cNU,A.cVi],x.M)
A.bYQ=w(["cita\xe7\xe3o j\xe1 feita","audi\xeancia respeitada","pr\xf3ximo ato na regra nova"],x.s)
A.c4x=w(["O processo de Andr\xe9 anda com cita\xe7\xe3o e audi\xeancia feitas","Entra em vigor uma norma processual nova","A construtora pede para anular os atos antigos","O juiz mant\xe9m o passado e aplica a regra nova daqui para frente"],x.s)
A.c3v=w(["Ato","Destino"],x.s)
A.cAe=w(["Cita\xe7\xe3o e audi\xeancia antigas","V\xe1lidas, sem refazer"],x.s)
A.cb9=w(["Pedido de anula\xe7\xe3o","Negado, regra n\xe3o retroage"],x.s)
A.cFq=w(["Intima\xe7\xf5es seguintes","J\xe1 na norma nova"],x.s)
A.ck9=w([A.cAe,A.cb9,A.cFq],x.E)
A.cUQ=new B.a_(A.bV,["No caso do Andr\xe9",A.c3v,A.ck9],x.M)
A.cRK=new B.a_(A.ew,["O escrit\xf3rio do advogado Andr\xe9 cuidava da cobran\xe7a de um cliente contra uma construtora, e o processo j\xe1 tinha cita\xe7\xe3o feita, contesta\xe7\xe3o apresentada e audi\xeancia de concilia\xe7\xe3o realizada quando entrou em vigor uma norma processual nova mudando a forma de intima\xe7\xe3o das partes e o jeito de apresentar certa prova. A construtora pediu para anular a cita\xe7\xe3o e a audi\xeancia, dizendo que elas n\xe3o seguiam a forma nova. O juiz negou: aqueles atos foram praticados e valeram sob a norma da \xe9poca, e a regra nova n\xe3o retroage para desfaz\xea-los. Ao mesmo tempo, o juiz avisou que as intima\xe7\xf5es seguintes e a prova ainda n\xe3o apresentada j\xe1 seguiriam a norma nova, porque ela se aplica imediatamente ao processo em curso. Andr\xe9 n\xe3o precisou refazer nada do passado, mas precisou se adaptar j\xe1 para o pr\xf3ximo ato, exatamente como o art. 14 desenha.","Andr\xe9 e a regra que mudou no meio do processo",A.bYQ,A.c4x,A.cUQ],x.M)
A.cfC=w(["Pergunta: norma processual nova s\xf3 vale para processo que come\xe7ar depois dela? Resposta: n\xe3o. Ela se aplica imediatamente aos processos em curso, para os atos seguintes.","Pergunta: ato praticado sob a lei antiga precisa ser refeito na forma nova? Resposta: n\xe3o. Os atos praticados s\xe3o respeitados, a regra nova n\xe3o retroage.","Pergunta: situa\xe7\xe3o consolidada, como prazo j\xe1 encerrado, pode ser reaberta pela lei nova? Resposta: n\xe3o. As situa\xe7\xf5es consolidadas sob a norma revogada ficam protegidas.","Pergunta: o processo em curso fica congelado na lei antiga at\xe9 terminar? Resposta: n\xe3o. S\xf3 o passado fica na lei antiga. O futuro do processo j\xe1 segue a norma nova.","Pergunta: cada ato obedece \xe0 regra do seu tempo tem nome? Resposta: sim, isolamento dos atos processuais, que \xe9 o sistema adotado pelo art. 14."],x.s)
A.cXv=new B.a_(A.dV,["Regra nova vale j\xe1, mas n\xe3o apaga o que j\xe1 foi feito","A norma processual nova n\xe3o retroage: ela se aplica imediatamente aos processos em curso, respeitados os atos j\xe1 praticados e as situa\xe7\xf5es consolidadas sob a lei revogada.","\xc9 o sistema de isolamento dos atos: cada ato do processo obedece \xe0 regra do seu tempo. O que j\xe1 foi feito e valeu continua valendo, ningu\xe9m refaz cita\xe7\xe3o, audi\xeancia ou prova s\xf3 porque a regra mudou depois. Mas o processo n\xe3o congela na lei antiga at\xe9 acabar: os atos seguintes, ainda n\xe3o praticados, j\xe1 nascem sob a norma nova, mesmo num processo que come\xe7ou anos antes. E situa\xe7\xe3o consolidada, como prazo j\xe1 encerrado ou direito processual j\xe1 adquirido, fica protegida contra a mudan\xe7a.",A.cQM,A.cRK,A.cfC,"metodo_leigo_cpc_lote_013_016_2026_12_20"],x.M)
A.c3l=w(["Todos os sujeitos: a coopera\xe7\xe3o \xe9 dever do juiz, das partes, dos advogados, do Minist\xe9rio P\xfablico e dos auxiliares da Justi\xe7a.","O juiz coopera ativamente: ele esclarece d\xfavidas, pede os documentos que faltam, organiza os pontos controvertidos e avisa as partes antes de decidir algo novo.","As partes cooperam com a verdade do caso: entregam os documentos que possuem, indicam onde est\xe1 a prova e cumprem os prazos sem manobra de atraso.","O alvo \xe9 a decis\xe3o de m\xe9rito: cooperar serve para o juiz julgar o pedido de verdade, quem tem raz\xe3o na cobran\xe7a, no contrato ou no dano, e n\xe3o s\xf3 quest\xf5es de forma.","Justa e efetiva: a decis\xe3o precisa acertar o caso concreto e produzir efeito pr\xe1tico, com o pagamento, a entrega ou o cumprimento acontecendo de verdade.","Em tempo razo\xe1vel: coopera\xe7\xe3o tamb\xe9m \xe9 ritmo. Processo que demora demais perde o sentido, e quem atrasa sem motivo trabalha contra a regra."],x.s)
A.cfM=w(["Art. 6\xba. Todos os sujeitos do processo devem cooperar entre si para que se obtenha, em tempo razo\xe1vel, decis\xe3o de m\xe9rito justa e efetiva."],x.s)
A.cDK=w(["coopera\xe7\xe3o processual: o dever de todos ajudarem o processo a andar direito, cada um fazendo a sua parte com lealdade.","decis\xe3o de m\xe9rito: a decis\xe3o sobre o pedido de verdade, quem tem raz\xe3o no fundo da briga, e n\xe3o s\xf3 sobre forma ou prazo.","tempo razo\xe1vel: dura\xe7\xe3o justa do processo, sem pressa que atropela a defesa e sem demora que esvazia o direito.","decis\xe3o efetiva: decis\xe3o que produz resultado na vida real, com cumprimento, pagamento ou entrega de verdade.","pontos controvertidos: os fatos e quest\xf5es em que os dois lados discordam e que precisam de prova e decis\xe3o."],x.s)
A.bZ5=w(["Juiz, autor, r\xe9u e advogados.","Minist\xe9rio P\xfablico e auxiliares da Justi\xe7a.","Ningu\xe9m assiste de camarote."],x.s)
A.cUc=new B.a_(A.ex,[A.bZ5,"Todos os sujeitos, sem exce\xe7\xe3o.","Quem coopera"],x.M)
A.c8b=w(["Juiz esclarece, organiza e avisa antes de decidir.","Partes entregam documentos e indicam as provas.","Prazos cumpridos, sem atraso de prop\xf3sito."],x.s)
A.cUk=new B.a_(A.ex,[A.c8b,"Cooperar n\xe3o \xe9 concordar com o outro lado.","Como coopera"],x.M)
A.cax=w(["Decis\xe3o de m\xe9rito, sobre o pedido de verdade.","Justa no caso concreto e efetiva na pr\xe1tica.","Em tempo razo\xe1vel, sem eternidade."],x.s)
A.cUl=new B.a_(A.ex,[A.cax,"O processo existe para resolver, n\xe3o para durar.","Para qu\xea"],x.M)
A.cuQ=w([A.cUc,A.cUk,A.cUl],x.J)
A.cLG=w(["todos cooperam","decis\xe3o de m\xe9rito","tempo razo\xe1vel"],x.s)
A.cGB=w(["Juiz organiza os pontos da briga","Partes entregam documentos e provas","Per\xedcia esclarece o fato decisivo","Decis\xe3o justa, efetiva e a tempo"],x.s)
A.chD=w(["Quem","Como coopera"],x.s)
A.bYV=w(["Juiz","Esclarece e organiza os pontos"],x.s)
A.cdc=w(["Partes","Entregam documentos e indicam provas"],x.s)
A.cpQ=w(["Advogados","Cumprem prazos sem atraso in\xfatil"],x.s)
A.c6z=w([A.bYV,A.cdc,A.cpQ],x.E)
A.cVa=new B.a_(A.bV,["Cada um faz a sua parte",A.chD,A.c6z],x.M)
A.cQG=new B.a_(A.fw,["Entenda o art. 6: coopera\xe7\xe3o para decidir o m\xe9rito, sem eternidade","Todos os sujeitos do processo cooperam entre si para obter, em tempo razo\xe1vel, decis\xe3o de m\xe9rito justa e efetiva.",A.c3l,A.cfM,y.d,A.cDK,A.cuQ,A.cLG,A.cGB,A.cVa],x.M)
A.cgS=w(["motor queimado","per\xedcia na m\xe1quina","defeito de fabrica\xe7\xe3o"],x.s)
A.c3Q=w(["A m\xe1quina de Paula para e a produ\xe7\xe3o atrasa","A ju\xedza organiza os dois pontos controvertidos","Paula e Jorge entregam documentos e a per\xedcia acontece","Jorge conserta a m\xe1quina e paga o preju\xedzo"],x.s)
A.csh=w(["Lado","O que entregou"],x.s)
A.ceY=w(["Paula","Notas dos pedidos e manuten\xe7\xe3o"],x.s)
A.c5V=w(["Jorge","Manual, laudo interno e t\xe9cnico"],x.s)
A.cfm=w(["Ju\xedza","Pontos claros e decis\xe3o de m\xe9rito"],x.s)
A.cE_=w([A.ceY,A.c5V,A.cfm],x.E)
A.cVA=new B.a_(A.bV,["No caso da Paula",A.csh,A.cE_],x.M)
A.cRX=new B.a_(A.ew,["Paula comprou uma m\xe1quina de costura industrial da f\xe1brica de Jorge para a sua confec\xe7\xe3o e, com tr\xeas meses de uso, o motor queimou e a produ\xe7\xe3o parou por duas semanas. Paula processou Jorge pedindo o conserto e o preju\xedzo dos pedidos atrasados, e Jorge respondeu que a m\xe1quina queimou por uso errado da equipe dela. Em vez de deixar a briga solta, a ju\xedza chamou os dois advogados, organizou os pontos controvertidos em duas perguntas claras, se o defeito era de fabrica\xe7\xe3o e qual foi o preju\xedzo real, e determinou uma per\xedcia na m\xe1quina. Paula entregou as notas dos pedidos cancelados e o registro de manuten\xe7\xe3o, Jorge entregou o manual, o laudo interno da f\xe1brica e liberou o t\xe9cnico para acompanhar a per\xedcia. Com o laudo mostrando defeito de fabrica\xe7\xe3o, a ju\xedza decidiu o m\xe9rito em poucos meses, condenando Jorge a consertar a m\xe1quina e pagar o preju\xedzo comprovado. Cada lado defendeu o seu interesse at\xe9 o fim, mas todos cooperaram para a decis\xe3o sair justa, efetiva e em tempo razo\xe1vel.","Paula, a f\xe1brica e a m\xe1quina que parou",A.cgS,A.c3Q,A.cVA],x.M)
A.cne=w(["Pergunta: cooperar significa abrir m\xe3o da pr\xf3pria defesa para ajudar o outro lado? Resposta: n\xe3o. Cada parte continua defendendo o seu interesse. Cooperar \xe9 n\xe3o atrapalhar, entregar o que tem e ajudar o caso a ser bem decidido.","Pergunta: a coopera\xe7\xe3o \xe9 dever s\xf3 das partes? Resposta: n\xe3o. Todos os sujeitos do processo devem cooperar, e o juiz tem papel ativo de esclarecer, organizar e avisar as partes.","Pergunta: decis\xe3o de m\xe9rito \xe9 qualquer decis\xe3o do juiz? Resposta: n\xe3o. M\xe9rito \xe9 o fundo do pedido, quem tem raz\xe3o na briga. Decis\xe3o s\xf3 sobre forma ou prazo n\xe3o resolve o m\xe9rito.","Pergunta: tempo razo\xe1vel quer dizer processo o mais r\xe1pido poss\xedvel, mesmo atropelando a defesa? Resposta: n\xe3o. Razo\xe1vel \xe9 o equil\xedbrio, sem pressa que cala um lado e sem demora que faz o direito perder o sentido.","Pergunta: se uma parte esconde documento e atrasa de prop\xf3sito, ela fere s\xf3 a boa-f\xe9? Resposta: fere a boa-f\xe9 do art. 5 e tamb\xe9m o dever de coopera\xe7\xe3o do art. 6, pois trabalha contra a decis\xe3o justa e a tempo."],x.s)
A.cXw=new B.a_(A.dV,["Todos remam juntos para a decis\xe3o sair justa e a tempo","Juiz, autor, r\xe9u, advogados e auxiliares devem cooperar entre si para o processo chegar, em tempo razo\xe1vel, a uma decis\xe3o de m\xe9rito justa e que funcione na vida real.","Cooperar n\xe3o \xe9 abrir m\xe3o da pr\xf3pria defesa nem concordar com o outro lado. \xc9 cada um fazer a sua parte para o caso andar direito: o juiz esclarece o que est\xe1 confuso e organiza os pontos da briga, as partes entregam os documentos que t\xeam, indicam as provas de verdade e n\xe3o criam atraso in\xfatil. Quando todos cooperam, o juiz decide sobre o m\xe9rito, que \xe9 o pedido de verdade, em vez de o processo morrer em discuss\xf5es de forma e prazo.",A.cQG,A.cRX,A.cne,"metodo_leigo_cpc_lote_005_008_2026_12_20"],x.M)
A.c25=w(["A Constitui\xe7\xe3o vem primeiro: ela \xe9 a lei maior e nenhuma regra do processo pode passar por cima dela.","O CPC organiza o caminho: prazos, audi\xeancias, provas e decis\xf5es seguem o C\xf3digo, sempre lidos com a Constitui\xe7\xe3o ao lado.","Ser ouvido \xe9 direito: ningu\xe9m perde uma causa sem ter chance de falar, apresentar prova e se defender.","Igualdade entre os lados: o juiz trata autor e r\xe9u com as mesmas oportunidades, sem favorecer um deles.","Decis\xe3o precisa de motivo: o juiz explica por que decidiu, para a parte entender e poder recorrer.","Se o processo fere a Constitui\xe7\xe3o: a decis\xe3o pode ser anulada e o ato refeito do jeito certo."],x.s)
A.c3u=w(["Art. 1\xba. O processo civil ser\xe1 ordenado, disciplinado e interpretado conforme os valores e as normas fundamentais estabelecidos na Constitui\xe7\xe3o da Rep\xfablica Federativa do Brasil, observando-se as disposi\xe7\xf5es deste C\xf3digo."],x.s)
A.caN=w(["valores e normas fundamentais: as garantias grandes da Constitui\xe7\xe3o, como igualdade, defesa e devido processo legal.","devido processo legal: ningu\xe9m perde direito sem um processo justo, com chance de se defender.","contradit\xf3rio: o direito de saber o que o outro lado disse e responder antes da decis\xe3o.","ampla defesa: poder usar os meios legais para se defender, com advogado, provas e recursos."],x.s)
A.cMT=w(["Constitui\xe7\xe3o primeiro","ser ouvido","se defender","igualdade"],x.s)
A.csS=w(["A Constitui\xe7\xe3o fixa as garantias","O CPC organiza o caminho do processo","Cada regra \xe9 lida conforme a Constitui\xe7\xe3o","Ato que fere a garantia pode ser anulado"],x.s)
A.cdm=w(["Pe\xe7a","Papel"],x.s)
A.cjl=w(["Constitui\xe7\xe3o","Fixa os direitos e mede o processo"],x.s)
A.cof=w(["CPC","Organiza prazos, audi\xeancia e provas"],x.s)
A.cgU=w(["Juiz","Aplica os dois juntos, ouvindo os lados"],x.s)
A.c12=w([A.cjl,A.cof,A.cgU],x.E)
A.cUL=new B.a_(A.bV,["A r\xe9gua e o caminho",A.cdm,A.c12],x.M)
A.cHI=w(["A Constitui\xe7\xe3o mede o processo inteiro.","Regra do CPC se l\xea conforme ela."],x.s)
A.cTt=new B.a_(A.bJ,["A r\xe9gua",A.cHI,"Constitui\xe7\xe3o primeiro, C\xf3digo depois."],x.M)
A.bYP=w(["Ser ouvido e se defender.","Igualdade de oportunidades entre os lados."],x.s)
A.cTC=new B.a_(A.bJ,["Direitos no caminho",A.bYP,"Ningu\xe9m \xe9 calado no processo."],x.M)
A.cab=w(["Ato contr\xe1rio \xe0 Constitui\xe7\xe3o pode cair.","A decis\xe3o pode ser anulada e refeita."],x.s)
A.cTT=new B.a_(A.bJ,["Se ferir",A.cab,"Processo injusto n\xe3o se sustenta."],x.M)
A.cLD=w([A.cTt,A.cTC,A.cTT],x.J)
A.cX1=new B.a_(A.FD,["Entenda o art. 1: a Constitui\xe7\xe3o manda no processo","Ordenar, disciplinar e interpretar o processo civil sempre passa pelos valores e pelas normas fundamentais da Constitui\xe7\xe3o.",A.c25,A.c3u,y.d,A.caN,A.cMT,A.csS,A.cUL,A.cLD],x.M)
A.c9c=w(["ser ouvida","mostrar os comprovantes","igualdade entre os lados"],x.s)
A.c_R=w(["O fornecedor cobra a d\xedvida na Justi\xe7a","Na audi\xeancia, L\xfacia \xe9 cortada toda vez que tenta falar","A garantia de ser ouvida \xe9 ferida","L\xfacia recorre e o ato pode ser anulado e refeito"],x.s)
A.cap=w(["Lado","Direito"],x.s)
A.c2k=w(["Fornecedor","Ser ouvido e apresentar a cobran\xe7a"],x.s)
A.cge=w(["L\xfacia","Ser ouvida e mostrar os comprovantes"],x.s)
A.c4H=w(["Juiz","Ouvir os dois com igualdade"],x.s)
A.cFQ=w([A.c2k,A.cge,A.c4H],x.E)
A.cVf=new B.a_(A.bV,["Na audi\xeancia da L\xfacia",A.cap,A.cFQ],x.M)
A.cW7=new B.a_(A.FF,["L\xfacia quer ser ouvida na sua causa","L\xfacia tem uma lojinha e foi processada por um fornecedor que cobra uma d\xedvida que ela diz j\xe1 ter pago. Na audi\xeancia, o juiz ouve o fornecedor com calma, mas corta L\xfacia toda vez que ela tenta mostrar os comprovantes de pagamento e encerra sem deixar ela falar. Isso fere o art. 1: o processo precisa respeitar a Constitui\xe7\xe3o, que garante a L\xfacia ser ouvida, se defender e ser tratada com igualdade. L\xfacia pode recorrer mostrando que foi calada, e a decis\xe3o tomada sem ouvir o lado dela pode ser anulada para o ato ser refeito ouvindo os dois lados.",A.c9c,A.c_R,A.cVf],x.M)
A.cnu=w(["Pergunta: o CPC manda sozinho, sem olhar a Constitui\xe7\xe3o? Resposta: n\xe3o. Ele \xe9 ordenado, disciplinado e interpretado conforme a Constitui\xe7\xe3o.","Pergunta: o juiz pode decidir sem ouvir um dos lados para andar mais r\xe1pido? Resposta: n\xe3o. Ser ouvido e se defender \xe9 garantia constitucional.","Pergunta: igualdade no processo \xe9 tratar os dois lados sempre id\xeantico? Resposta: \xe9 dar oportunidades iguais, corrigindo desigualdade real quando a lei manda.","Pergunta: decis\xe3o sem motivo vale se o juiz tiver certeza? Resposta: n\xe3o. A decis\xe3o precisa ser fundamentada para a parte entender e recorrer.","Pergunta: ato do processo que fere a Constitui\xe7\xe3o fica valendo? Resposta: pode ser anulado, porque a Constitui\xe7\xe3o \xe9 a lei maior."],x.s)
A.cXx=new B.a_(A.dV,["O processo segue a Constitui\xe7\xe3o, do come\xe7o ao fim","O C\xf3digo de Processo Civil n\xe3o manda sozinho. Ele \xe9 lido e aplicado conforme a Constitui\xe7\xe3o, respeitando direitos como ser ouvido, se defender e ser tratado com igualdade.","Se uma regra do processo for aplicada de um jeito que cala uma das partes, impede a defesa ou trata os dois lados de forma desigual sem motivo, esse jeito est\xe1 errado. A Constitui\xe7\xe3o \xe9 a r\xe9gua que mede o processo inteiro.",A.cX1,A.cW7,A.cnu,"metodo_leigo_piloto_cpc_art1_mason_2026_12_20"],x.M)
A.c2j=w(["Art. 12. Os ju\xedzes e os tribunais atender\xe3o, preferencialmente, \xe0 ordem cronol\xf3gica de conclus\xe3o para proferir senten\xe7a ou ac\xf3rd\xe3o.","\xa7 1\xba A lista de processos aptos a julgamento dever\xe1 estar permanentemente \xe0 disposi\xe7\xe3o para consulta p\xfablica em cart\xf3rio e na rede mundial de computadores.","\xa7 2\xba Est\xe3o exclu\xeddos da regra do caput :","I - as senten\xe7as proferidas em audi\xeancia, homologat\xf3rias de acordo ou de improced\xeancia liminar do pedido;","II - o julgamento de processos em bloco para aplica\xe7\xe3o de tese jur\xeddica firmada em julgamento de casos repetitivos;","III - o julgamento de recursos repetitivos ou de incidente de resolu\xe7\xe3o de demandas repetitivas;","IV - as decis\xf5es proferidas com base nos arts. 485 e 932;","V - o julgamento de embargos de declara\xe7\xe3o;","VI - o julgamento de agravo interno;","VII - as prefer\xeancias legais e as metas estabelecidas pelo Conselho Nacional de Justi\xe7a;","VIII - os processos criminais, nos \xf3rg\xe3os jurisdicionais que tenham compet\xeancia penal;","IX - a causa que exija urg\xeancia no julgamento, assim reconhecida por decis\xe3o fundamentada.","\xa7 3\xba Ap\xf3s elabora\xe7\xe3o de lista pr\xf3pria, respeitar-se-\xe1 a ordem cronol\xf3gica das conclus\xf5es entre as prefer\xeancias legais.","\xa7 4\xba Ap\xf3s a inclus\xe3o do processo na lista de que trata o \xa7 1\xba, o requerimento formulado pela parte n\xe3o altera a ordem cronol\xf3gica para a decis\xe3o, exceto quando implicar a reabertura da instru\xe7\xe3o ou a convers\xe3o do julgamento em dilig\xeancia.","\xa7 5\xba Decidido o requerimento previsto no \xa7 4\xba, o processo retornar\xe1 \xe0 mesma posi\xe7\xe3o em que anteriormente se encontrava na lista.","\xa7 6\xba Ocupar\xe1 o primeiro lugar na lista prevista no \xa7 1\xba ou, conforme o caso, no \xa7 3\xba, o processo que:","I - tiver sua senten\xe7a ou ac\xf3rd\xe3o anulado, salvo quando houver necessidade de realiza\xe7\xe3o de dilig\xeancia ou de complementa\xe7\xe3o da instru\xe7\xe3o;","II - se enquadrar na hip\xf3tese do art. 1.040, inciso II."],x.s)
A.cEg=w(["A fila \xe9 pela conclus\xe3o: ju\xedzes e tribunais atendem preferencialmente \xe0 ordem cronol\xf3gica em que os processos ficaram prontos para senten\xe7a ou ac\xf3rd\xe3o, e a lista dos aptos a julgamento fica permanentemente dispon\xedvel para consulta p\xfablica em cart\xf3rio e na rede mundial de computadores.","Nove exclus\xf5es podem passar na frente: senten\xe7as em audi\xeancia, homologat\xf3rias de acordo ou de improced\xeancia liminar do pedido; julgamento em bloco para aplicar tese de casos repetitivos; recursos repetitivos e incidente de resolu\xe7\xe3o de demandas repetitivas; decis\xf5es dos arts. 485 e 932; embargos de declara\xe7\xe3o; agravo interno; prefer\xeancias legais e metas do Conselho Nacional de Justi\xe7a; processos criminais nos \xf3rg\xe3os com compet\xeancia penal; e causa urgente assim reconhecida por decis\xe3o fundamentada.","Prefer\xeancia legal tem fila pr\xf3pria: depois de elaborada a lista pr\xf3pria das prefer\xeancias, respeita-se a ordem cronol\xf3gica das conclus\xf5es tamb\xe9m entre elas, para um preferencial n\xe3o furar o outro sem crit\xe9rio.","Pedido novo n\xe3o compra lugar: depois que o processo entra na lista, requerimento da parte n\xe3o altera a ordem cronol\xf3gica, exceto quando implicar reabertura da instru\xe7\xe3o ou convers\xe3o do julgamento em dilig\xeancia.","Quem sai para dilig\xeancia volta ao mesmo lugar: decidido o requerimento que reabriu a instru\xe7\xe3o ou converteu o julgamento em dilig\xeancia, o processo retorna \xe0 mesma posi\xe7\xe3o que ocupava antes na lista.","Primeiro lugar em dois casos: ocupa o primeiro lugar da lista o processo com senten\xe7a ou ac\xf3rd\xe3o anulado, salvo se precisar de dilig\xeancia ou complementa\xe7\xe3o da instru\xe7\xe3o, e tamb\xe9m o processo enquadrado no art. 1.040, inciso II, o reexame pelo tribunal de origem depois da tese firmada em recurso repetitivo."],x.s)
A.csA=w(["Ordem cronol\xf3gica de conclus\xe3o para senten\xe7a ou ac\xf3rd\xe3o.","Lista p\xfablica em cart\xf3rio e na internet."],x.s)
A.cU5=new B.a_(A.ex,[A.csA,"Quem ficou pronto primeiro, julga primeiro.","A fila"],x.M)
A.cuX=w(["Acordo homologado, improced\xeancia liminar e senten\xe7a em audi\xeancia.","Repetitivos, embargos de declara\xe7\xe3o e agravo interno.","Prefer\xeancias legais, metas do CNJ, criminais e urg\xeancia fundamentada."],x.s)
A.cUb=new B.a_(A.ex,[A.cuX,"S\xf3 as exclus\xf5es escritas furam a fila.","Quem passa na frente"],x.M)
A.cB1=w(["Pedido novo n\xe3o muda a posi\xe7\xe3o, salvo reabertura da instru\xe7\xe3o ou dilig\xeancia.","Depois da dilig\xeancia, volta \xe0 mesma posi\xe7\xe3o.","Senten\xe7a anulada e hip\xf3tese do art. 1.040, inciso II, v\xe3o ao primeiro lugar."],x.s)
A.cUp=new B.a_(A.ex,[A.cB1,"Ningu\xe9m perde o lugar por pedir.","Lugar protegido"],x.M)
A.ciw=w([A.cU5,A.cUb,A.cUp],x.J)
A.cDz=w(["conclus\xe3o: o momento em que o processo, j\xe1 pronto, chega ao juiz ou relator para senten\xe7a ou ac\xf3rd\xe3o. \xc9 dessa data que a fila conta.","ordem cronol\xf3gica: julgar na sequ\xeancia do tempo, quem ficou pronto primeiro \xe9 decidido primeiro, de prefer\xeancia.","lista de processos aptos a julgamento: a fila p\xfablica dos processos prontos para decis\xe3o, consult\xe1vel em cart\xf3rio e na internet.","prefer\xeancias legais: prioridades que a lei d\xe1 a certas pessoas ou causas, organizadas em lista pr\xf3pria com ordem cronol\xf3gica entre elas.","convers\xe3o do julgamento em dilig\xeancia: pausa no julgamento para colher uma prova ou esclarecer um ponto antes de decidir.","casos repetitivos: muitos processos iguais sobre a mesma quest\xe3o, julgados com uma tese \xfanica que depois \xe9 aplicada em bloco."],x.s)
A.ctF=w(["ordem cronol\xf3gica de conclus\xe3o","lista p\xfablica","exclus\xf5es escritas na lei"],x.s)
A.cvf=w(["O processo fica concluso para senten\xe7a","Entra na lista p\xfablica de julgamento","Exclus\xf5es da lei podem passar na frente","Senten\xe7a sai na ordem da fila"],x.s)
A.c7T=w(["Situa\xe7\xe3o","Lugar"],x.s)
A.bYD=w(["Processo concluso","Na ordem cronol\xf3gica da lista"],x.s)
A.cK0=w(["Acordo, urg\xeancia e prefer\xeancias","Exclu\xeddos da fila comum"],x.s)
A.c4w=w(["Senten\xe7a anulada","Primeiro lugar da lista"],x.s)
A.c44=w([A.bYD,A.cK0,A.c4w],x.E)
A.cUM=new B.a_(A.bV,["A fila da senten\xe7a",A.c7T,A.c44],x.M)
A.cRw=new B.a_(A.FE,[y.d,A.c2j,A.cEg,A.ciw,"Ordem cronol\xf3gica de conclus\xe3o para senten\xe7a ou ac\xf3rd\xe3o, com lista p\xfablica, exclus\xf5es expressas, prefer\xeancias em lista pr\xf3pria e retorno ao primeiro lugar nas hip\xf3teses previstas.",A.cDz,"Entenda o art. 12: fila p\xfablica para sentenciar",A.ctF,A.cvf,A.cUM],x.M)
A.c0B=w(["lista consultada pela internet","dilig\xeancia sem perder o lugar","senten\xe7a anulada volta ao topo"],x.s)
A.c0p=w(["O processo de Carlos fica concluso","Ele acompanha a lista p\xfablica","A dilig\xeancia pausa e ele volta \xe0 mesma posi\xe7\xe3o","Anulada a senten\xe7a, ele vai ao primeiro lugar"],x.s)
A.cAz=w(["Momento","Posi\xe7\xe3o"],x.s)
A.c38=w(["Conclus\xe3o para senten\xe7a","Entra na lista p\xfablica"],x.s)
A.c6l=w(["Pedido de pressa","N\xe3o muda o lugar"],x.s)
A.cx4=w(["Senten\xe7a anulada","Primeiro lugar para nova decis\xe3o"],x.s)
A.csD=w([A.c38,A.c6l,A.cx4],x.E)
A.cV5=new B.a_(A.bV,["Na fila do Carlos",A.cAz,A.csD],x.M)
A.cRH=new B.a_(A.ew,["Carlos processou a construtora que atrasou a entrega do apartamento dele e, depois da audi\xeancia e das provas, o processo ficou concluso para senten\xe7a, entrando na lista p\xfablica que ele passou a consultar pela internet. Carlos viu outros casos serem decididos antes do dele sem que isso fosse furo de fila: uma vizinha fechou acordo em audi\xeancia e teve a senten\xe7a homologat\xf3ria na hora, um pedido sem fundamento foi julgado improcedente liminarmente, dezenas de processos iguais sobre a mesma taxa foram decididos em bloco com a tese dos casos repetitivos, um recurso repetitivo e um incidente de resolu\xe7\xe3o de demandas repetitivas foram julgados pelo tribunal, decis\xf5es de extin\xe7\xe3o e decis\xf5es do relator sa\xedram pelos arts. 485 e 932, embargos de declara\xe7\xe3o e um agravo interno foram resolvidos fora da fila, uma idosa com prefer\xeancia legal e uma meta do Conselho Nacional de Justi\xe7a avan\xe7aram, um processo criminal da mesma vara com compet\xeancia penal foi julgado antes e um caso de urg\xeancia, reconhecida em decis\xe3o fundamentada, passou na frente. Entre os preferenciais, Carlos percebeu que tamb\xe9m havia ordem: a lista pr\xf3pria respeitava a cronologia das conclus\xf5es. Ele apresentou um requerimento pedindo pressa e o lugar dele n\xe3o mudou, porque pedido da parte n\xe3o altera a ordem. Quando o juiz converteu o julgamento em dilig\xeancia para ouvir uma testemunha que faltava, o processo saiu da fila por um tempo e, decidida a dilig\xeancia, voltou exatamente \xe0 mesma posi\xe7\xe3o. No fim, a senten\xe7a saiu, a construtora recorreu e o tribunal anulou a decis\xe3o por falta de fundamenta\xe7\xe3o: sem necessidade de nova prova, o processo de Carlos ocupou o primeiro lugar da lista para a nova senten\xe7a, do mesmo jeito que aconteceria com um caso enquadrado no art. 1.040, inciso II, voltando para reexame depois de tese firmada em recurso repetitivo.","Carlos acompanha o lugar dele na lista",A.c0B,A.c0p,A.cV5],x.M)
A.caL=w(["Pergunta: a ordem cronol\xf3gica \xe9 absoluta, sem nenhuma exce\xe7\xe3o? Resposta: n\xe3o. Ela \xe9 preferencial e o \xa7 2\xba exclui nove grupos, como acordo homologado, embargos de declara\xe7\xe3o, prefer\xeancias legais e urg\xeancia fundamentada.","Pergunta: a fila conta da data em que a a\xe7\xe3o foi protocolada? Resposta: n\xe3o. Conta da conclus\xe3o, quando o processo ficou pronto para senten\xe7a ou ac\xf3rd\xe3o nas m\xe3os do juiz ou do relator.","Pergunta: apresentar um requerimento pedindo pressa faz o processo andar na lista? Resposta: n\xe3o. Depois da inclus\xe3o na lista, o requerimento n\xe3o altera a ordem, exceto se implicar reabertura da instru\xe7\xe3o ou convers\xe3o do julgamento em dilig\xeancia, e nesse caso o processo depois retorna \xe0 mesma posi\xe7\xe3o.","Pergunta: quem tem prefer\xeancia legal fura at\xe9 os outros preferenciais mais antigos? Resposta: n\xe3o. Elaborada a lista pr\xf3pria, respeita-se a ordem cronol\xf3gica das conclus\xf5es entre as prefer\xeancias legais.","Pergunta: senten\xe7a anulada volta para o fim da fila? Resposta: n\xe3o. O processo ocupa o primeiro lugar da lista, salvo se houver necessidade de dilig\xeancia ou complementa\xe7\xe3o da instru\xe7\xe3o. O mesmo primeiro lugar vale para a hip\xf3tese do art. 1.040, inciso II."],x.s)
A.cXy=new B.a_(A.dV,["Senten\xe7a na ordem da fila, sem furar sem motivo","Ju\xedzes e tribunais devem sentenciar e julgar seguindo, de prefer\xeancia, a ordem cronol\xf3gica em que os processos ficaram prontos para decis\xe3o. A lista de espera \xe9 p\xfablica, e s\xf3 os casos que a pr\xf3pria regra exclui podem passar na frente.","A fila conta da conclus\xe3o, o momento em que o processo chega pronto \xe0s m\xe3os do juiz ou do relator para senten\xe7a ou ac\xf3rd\xe3o. Quem concluiu primeiro, em regra, \xe9 julgado primeiro, e qualquer pessoa pode consultar a lista no cart\xf3rio e na internet. As exclus\xf5es cobrem decis\xf5es que nascem prontas ou urgentes, como acordo homologado, embargos de declara\xe7\xe3o, prefer\xeancias legais, metas do Conselho Nacional de Justi\xe7a e urg\xeancia reconhecida em decis\xe3o fundamentada. Pedido novo da parte n\xe3o muda o lugar na fila, salvo se reabrir a instru\xe7\xe3o ou virar dilig\xeancia, e processo com senten\xe7a anulada ou na hip\xf3tese do art. 1.040, inciso II, volta para o primeiro lugar.",A.cRw,A.cRH,A.caL,"metodo_leigo_cpc_lote_009_012_2026_12_20"],x.M)
A.c2y=w(["Art. 11. Todos os julgamentos dos \xf3rg\xe3os do Poder Judici\xe1rio ser\xe3o p\xfablicos, e fundamentadas todas as decis\xf5es, sob pena de nulidade.","Par\xe1grafo \xfanico. Nos casos de segredo de justi\xe7a, pode ser autorizada a presen\xe7a somente das partes, de seus advogados, de defensores p\xfablicos ou do Minist\xe9rio P\xfablico."],x.s)
A.c_S=w(["Julgamento p\xfablico \xe9 a regra: qualquer pessoa pode entrar na sala, assistir \xe0 sess\xe3o e acompanhar o que os julgadores decidem.","Publicidade protege todo mundo: com a porta aberta, a sociedade fiscaliza a Justi\xe7a e as partes sabem que nada foi combinado escondido.","Toda decis\xe3o tem fundamento: o juiz escreve os motivos de fato e de direito que levaram \xe0quele resultado, enfrentando os argumentos capazes de mudar a conclus\xe3o.","Sem fundamento, a decis\xe3o \xe9 nula: a falta de explica\xe7\xe3o n\xe3o \xe9 detalhe de estilo, \xe9 defeito grave que derruba a decis\xe3o.","Segredo de justi\xe7a fecha a porta: nos casos que a lei protege, como muitos de fam\xedlia e de intimidade, pode ser autorizada s\xf3 a presen\xe7a das partes, dos advogados, dos defensores p\xfablicos e do Minist\xe9rio P\xfablico.","Segredo n\xe3o dispensa fundamento: mesmo com a sala fechada, a decis\xe3o continua precisando explicar os motivos para quem tem acesso ao processo."],x.s)
A.cu_=w(["Qualquer pessoa assiste ao julgamento.","A sociedade fiscaliza a Justi\xe7a trabalhando."],x.s)
A.cUf=new B.a_(A.ex,[A.cu_,"Justi\xe7a escondida n\xe3o \xe9 a regra.","Porta aberta"],x.M)
A.co5=w(["Toda decis\xe3o explica o porqu\xea.","Sem fundamento, a decis\xe3o \xe9 nula."],x.s)
A.cUj=new B.a_(A.ex,[A.co5,"Decidir sem explicar n\xe3o vale.","Motivo escrito"],x.M)
A.ca9=w(["S\xf3 partes, advogados, defensores p\xfablicos e Minist\xe9rio P\xfablico podem estar presentes.","O fundamento continua obrigat\xf3rio."],x.s)
A.cU9=new B.a_(A.ex,[A.ca9,"Fecha a porta, n\xe3o apaga o motivo.","Segredo de justi\xe7a"],x.M)
A.cpC=w([A.cUf,A.cUj,A.cU9],x.J)
A.c7k=w(["julgamento p\xfablico: sess\xe3o aberta, que qualquer pessoa pode assistir e acompanhar.","decis\xe3o fundamentada: decis\xe3o que escreve os motivos de fato e de direito do resultado.","nulidade: defeito grave que faz a decis\xe3o cair e precisar ser refeita.","segredo de justi\xe7a: prote\xe7\xe3o que restringe o acesso ao processo e \xe0 sala de julgamento nos casos previstos em lei.","\xf3rg\xe3os do Poder Judici\xe1rio: ju\xedzes, tribunais e demais \xf3rg\xe3os que julgam causas."],x.s)
A.bYE=w(["julgamento p\xfablico","decis\xe3o fundamentada","sem fundamento \xe9 nula"],x.s)
A.cw7=w(["A sess\xe3o acontece de porta aberta","Advogados e partes s\xe3o ouvidos","O juiz decide escrevendo os motivos","Quem perde entende e pode recorrer"],x.s)
A.ceK=w(["Regra","Efeito"],x.s)
A.cmd=w(["Publicidade","Qualquer pessoa assiste ao julgamento"],x.s)
A.cct=w(["Fundamenta\xe7\xe3o","Motivos de fato e de direito escritos"],x.s)
A.c56=w(["Segredo de justi\xe7a","Sala restrita, fundamento continua"],x.s)
A.c5r=w([A.cmd,A.cct,A.c56],x.E)
A.cVl=new B.a_(A.bV,["Porta e motivo",A.ceK,A.c5r],x.M)
A.cRy=new B.a_(A.FE,[y.d,A.c2y,A.c_S,A.cpC,"Julgamentos p\xfablicos e decis\xf5es fundamentadas, sob pena de nulidade, com presen\xe7a restrita apenas nos casos de segredo de justi\xe7a.",A.c7k,"Entenda o art. 11: porta aberta e motivo escrito",A.bYE,A.cw7,A.cVl],x.M)
A.cHO=w(["porta aberta no f\xf3rum","motivos escritos na senten\xe7a","guarda em segredo de justi\xe7a"],x.s)
A.bXt=w(["Fernanda entra e assiste ao julgamento","A ju\xedza explica provas, laudo e lei","Quem perdeu l\xea os motivos e recorre","Na guarda da prima, a sala fecha e o fundamento fica"],x.s)
A.cmp=w(["Caso","Como foi"],x.s)
A.cxO=w(["Indeniza\xe7\xe3o","P\xfablico, com Fernanda na plateia"],x.s)
A.c9D=w(["Guarda dos filhos","Segredo, s\xf3 pessoas autorizadas"],x.s)
A.ckf=w(["As duas decis\xf5es","Fundamentadas, sob pena de nulidade"],x.s)
A.cNP=w([A.cxO,A.c9D,A.ckf],x.E)
A.cUU=new B.a_(A.bV,["Nos dois julgamentos",A.cmp,A.cNP],x.M)
A.cRV=new B.a_(A.ew,["Fernanda \xe9 estudante de Direito e foi assistir, como qualquer pessoa do p\xfablico, ao julgamento de uma a\xe7\xe3o de indeniza\xe7\xe3o no f\xf3rum da cidade dela. A porta da sala estava aberta, ela sentou nos bancos do fundo e acompanhou os advogados falando e a ju\xedza decidindo. Na senten\xe7a, a ju\xedza n\xe3o escreveu s\xf3 o resultado: explicou quais provas convenceram, por que um laudo valeu mais que o outro e qual lei sustentava a condena\xe7\xe3o, de modo que quem perdeu entendeu os motivos e p\xf4de recorrer apontando onde discordava. Meses depois, Fernanda acompanhou a prima num processo de guarda dos filhos que tramitava em segredo de justi\xe7a. Dessa vez, a porta ficou fechada para o p\xfablico e s\xf3 entraram as partes, os advogados e o promotor de justi\xe7a, para proteger a intimidade das crian\xe7as. Mesmo assim, a decis\xe3o sobre a guarda veio escrita com todos os motivos, porque segredo fecha a sala, mas n\xe3o dispensa o fundamento. Se a ju\xedza tivesse decidido qualquer um dos dois casos sem explicar o porqu\xea, a decis\xe3o seria nula.","Fernanda assiste ao julgamento e l\xea os motivos",A.cHO,A.bXt,A.cUU],x.M)
A.cc3=w(["Pergunta: julgamento p\xfablico quer dizer que todo processo pode ser exposto sem limite? Resposta: n\xe3o. Nos casos de segredo de justi\xe7a, a presen\xe7a pode ficar restrita \xe0s partes, advogados, defensores p\xfablicos e Minist\xe9rio P\xfablico.","Pergunta: decis\xe3o sem fundamento vale se o resultado estiver certo? Resposta: n\xe3o. Todas as decis\xf5es devem ser fundamentadas, sob pena de nulidade, mesmo quando o julgador tem certeza do resultado.","Pergunta: no segredo de justi\xe7a, o juiz pode decidir sem explicar os motivos? Resposta: n\xe3o. O segredo restringe quem assiste e quem acessa, mas a fundamenta\xe7\xe3o continua obrigat\xf3ria.","Pergunta: quem pode estar presente num julgamento em segredo de justi\xe7a? Resposta: somente as partes, seus advogados, defensores p\xfablicos ou o Minist\xe9rio P\xfablico, quando autorizada essa presen\xe7a restrita.","Pergunta: fundamentar \xe9 repetir o texto da lei na decis\xe3o? Resposta: n\xe3o. \xc9 explicar os motivos do caso concreto, ligando os fatos e as provas \xe0 conclus\xe3o, enfrentando os argumentos importantes das partes."],x.s)
A.cXz=new B.a_(A.dV,["Julgamento \xe0s claras e decis\xe3o explicada","Todo julgamento do Poder Judici\xe1rio \xe9 p\xfablico e toda decis\xe3o precisa ser fundamentada, com os motivos escritos. Decis\xe3o sem fundamento \xe9 nula. S\xf3 nos casos de segredo de justi\xe7a a presen\xe7a na sala pode ficar restrita \xe0s pessoas autorizadas.","Publicidade quer dizer que qualquer pessoa pode assistir ao julgamento e saber o que foi decidido, para a Justi\xe7a n\xe3o trabalhar escondida. Fundamenta\xe7\xe3o quer dizer que o juiz explica por que decidiu daquele jeito, enfrentando os argumentos importantes das partes. No segredo de justi\xe7a, como em muitos casos de fam\xedlia, a porta fecha para o p\xfablico, mas a decis\xe3o continua precisando de fundamento do mesmo jeito.",A.cRy,A.cRV,A.cc3,"metodo_leigo_cpc_lote_009_012_2026_12_20"],x.M)
A.cDJ=w(["Art. 9\xba. N\xe3o se proferir\xe1 decis\xe3o contra uma das partes sem que ela seja previamente ouvida.","Par\xe1grafo \xfanico. O disposto no caput n\xe3o se aplica:","I - \xe0 tutela provis\xf3ria de urg\xeancia;","II - \xe0s hip\xf3teses de tutela da evid\xeancia previstas no art. 311, incisos II e III;","III - \xe0 decis\xe3o prevista no art. 701."],x.s)
A.c6Y=w(["A regra \xe9 ouvir antes: se a decis\xe3o vai prejudicar uma das partes, ela precisa ter sido chamada a falar antes de a decis\xe3o sair.","Oitiva de verdade, n\xe3o de faz de conta: a pessoa precisa saber do que est\xe1 sendo acusada ou cobrada e ter prazo e meio para responder e apresentar prova.","Primeira exce\xe7\xe3o, a urg\xeancia: na tutela provis\xf3ria de urg\xeancia, quando esperar pode causar dano grave ou fazer o direito desaparecer, o juiz pode decidir na hora e ouvir a outra parte logo depois.","Segunda exce\xe7\xe3o, a evid\xeancia dos incisos II e III do art. 311: cabe decidir antes quando fica caracterizado abuso do direito de defesa ou prop\xf3sito de enrolar, e tamb\xe9m no pedido de devolu\xe7\xe3o de bem fundado em prova documental de contrato de dep\xf3sito, com ordem de entrega do objeto guardado sob pena de multa.","Terceira exce\xe7\xe3o, a monit\xf3ria do art. 701: havendo prova escrita sem for\xe7a de t\xedtulo executivo, o juiz expede de in\xedcio o mandado de pagamento, de entrega de coisa ou de cumprimento de obriga\xe7\xe3o de fazer ou n\xe3o fazer, e o r\xe9u se defende depois, por embargos.","Fora dessas tr\xeas, n\xe3o tem atalho: decis\xe3o contra quem nunca foi ouvido fere o contradit\xf3rio e pode ser anulada, para o ato ser refeito com a oitiva que faltou."],x.s)
A.cxB=w(["Decis\xe3o contra uma parte s\xf3 depois de ouvi-la.","Ela conhece o pedido e pode responder e provar."],x.s)
A.cUa=new B.a_(A.ex,[A.cxB,"Primeiro ouve, depois decide.","A regra"],x.M)
A.ce5=w(["Urg\xeancia que n\xe3o pode esperar a resposta.","Evid\xeancia dos incisos II e III do art. 311.","Mandado inicial da monit\xf3ria, do art. 701."],x.s)
A.cUd=new B.a_(A.ex,[A.ce5,"Exce\xe7\xe3o fechada, n\xe3o \xe9 carta branca.","As tr\xeas exce\xe7\xf5es"],x.M)
A.ckB=w(["A parte atingida \xe9 ouvida logo em seguida.","Na monit\xf3ria, a defesa vem por embargos."],x.s)
A.cU8=new B.a_(A.ex,[A.ckB,"A oitiva atrasa na exce\xe7\xe3o, n\xe3o desaparece.","Depois da exce\xe7\xe3o"],x.M)
A.caY=w([A.cUa,A.cUd,A.cU8],x.J)
A.chu=w(["previamente ouvida: chamada a se manifestar antes da decis\xe3o, com chance real de responder e provar.","contradit\xf3rio pr\xe9vio: saber o que o outro lado pediu e poder responder antes de o juiz decidir contra voc\xea.","tutela provis\xf3ria de urg\xeancia: decis\xe3o r\xe1pida e tempor\xe1ria para evitar dano grave enquanto o processo n\xe3o termina.","tutela da evid\xeancia: decis\xe3o antecipada quando o direito de quem pede aparece muito claro nas provas, nas hip\xf3teses que a lei lista.","a\xe7\xe3o monit\xf3ria: cobran\xe7a ou pedido de entrega com prova escrita sem for\xe7a de t\xedtulo executivo, que come\xe7a com um mandado do juiz e admite defesa por embargos."],x.s)
A.c3d=w(["ouvir antes de decidir contra","tr\xeas exce\xe7\xf5es fechadas","oitiva depois, n\xe3o some"],x.s)
A.c2X=w(["Pedido contra uma das partes chega","A regra manda ouvir essa parte antes","Na exce\xe7\xe3o, decide e ouve logo depois","Fora das tr\xeas, decis\xe3o sem oitiva cai"],x.s)
A.cEo=w(["Situa\xe7\xe3o","Oitiva"],x.s)
A.cAm=w(["Caso comum","Antes da decis\xe3o contra"],x.s)
A.csl=w(["Urg\xeancia e evid\xeancia dos incisos II e III","Depois da decis\xe3o r\xe1pida"],x.s)
A.ckA=w(["Monit\xf3ria do art. 701","Defesa por embargos"],x.s)
A.c3C=w([A.cAm,A.csl,A.ckA],x.E)
A.cV3=new B.a_(A.bV,["Regra e exce\xe7\xf5es",A.cEo,A.c3C],x.M)
A.cRv=new B.a_(A.FE,[y.d,A.cDJ,A.c6Y,A.caY,"Decis\xe3o contra uma das partes exige oitiva pr\xe9via dela, salvo tutela provis\xf3ria de urg\xeancia, tutela da evid\xeancia dos incisos II e III do art. 311 e a decis\xe3o do art. 701.",A.chu,"Entenda o art. 9: primeiro ouve, depois decide contra",A.c3d,A.c2X,A.cV3],x.M)
A.cJV=w(["comprovantes de Pix","cirurgia urgente da m\xe3e","cheque prescrito de R$ 6.400"],x.s)
A.cH5=w(["O fornecedor cobra R$ 18.700 e pede bloqueio","Camila \xe9 citada e mostra os Pix pagos","S\xf3 faltam R$ 2.300 da entrega com defeito","Na urg\xeancia da m\xe3e, a decis\xe3o sai no mesmo dia"],x.s)
A.cC7=w(["Caso","Ordem da oitiva"],x.s)
A.cA7=w(["Cobran\xe7a da farinha","Camila ouvida antes do bloqueio"],x.s)
A.cvy=w(["Cirurgia negada pelo plano","Urg\xeancia decidida e plano ouvido depois"],x.s)
A.cxN=w(["Cheque na monit\xf3ria","Mandado inicial e defesa por embargos"],x.s)
A.c_J=w([A.cA7,A.cvy,A.cxN],x.E)
A.cVt=new B.a_(A.bV,["Na semana da Camila",A.cC7,A.c_J],x.M)
A.cRY=new B.a_(A.ew,["Camila tem uma padaria de bairro e foi processada pelo fornecedor de farinha, que cobrou R$ 18.700 e pediu o bloqueio imediato da conta da padaria, dizendo que ela nunca pagou nenhuma entrega. Camila tinha pago quase tudo por Pix e guardava os comprovantes. O juiz n\xe3o bloqueou nada de surpresa: mandou citar Camila, ela apresentou os comprovantes e mostrou que s\xf3 faltavam R$ 2.300 de uma entrega com defeito, e a decis\xe3o saiu depois de ouvir os dois lados. Na mesma semana, a m\xe3e de Camila precisou de uma cirurgia urgente negada pelo plano de sa\xfade, e a\xed o juiz concedeu a tutela de urg\xeancia no mesmo dia, antes de ouvir o plano, porque esperar a resposta colocaria a vida dela em risco, e o plano se manifestou logo depois. Camila tamb\xe9m viu o contr\xe1rio acontecer com o irm\xe3o, que guardava o carro de um amigo por contrato de dep\xf3sito e se recusava a devolver: com o contrato assinado nas m\xe3os do dono, o juiz ordenou a entrega do carro em tutela da evid\xeancia, sem ouvir o irm\xe3o antes, sob pena de multa. E quando Camila cobrou de um cliente um cheque prescrito de R$ 6.400 pela a\xe7\xe3o monit\xf3ria, o juiz expediu de in\xedcio o mandado de pagamento, e o cliente, citado, p\xf4de se defender por embargos. Fora dessas situa\xe7\xf5es, ningu\xe9m foi condenado sem antes falar.","Camila mostra os recibos antes de qualquer bloqueio",A.cJV,A.cH5,A.cVt],x.M)
A.c6C=w(["Pergunta: o juiz pode decidir contra uma parte sem ouvi-la para o processo andar mais r\xe1pido? Resposta: n\xe3o. Rapidez n\xe3o \xe9 exce\xe7\xe3o. S\xf3 urg\xeancia, evid\xeancia dos incisos II e III do art. 311 e a decis\xe3o monit\xf3ria do art. 701 permitem decidir antes da oitiva.","Pergunta: toda tutela da evid\xeancia dispensa ouvir a outra parte antes? Resposta: n\xe3o. S\xf3 as hip\xf3teses dos incisos II e III do art. 311, abuso de defesa ou prop\xf3sito protelat\xf3rio e pedido de devolu\xe7\xe3o de bem com prova documental de dep\xf3sito. As demais hip\xf3teses do art. 311 exigem a oitiva pr\xe9via.","Pergunta: na urg\xeancia, a parte atingida nunca \xe9 ouvida? Resposta: \xe9 ouvida depois. A exce\xe7\xe3o s\xf3 muda a ordem, porque esperar colocaria o direito em risco. A defesa continua existindo e pode derrubar a medida.","Pergunta: na monit\xf3ria, o mandado inicial j\xe1 \xe9 condena\xe7\xe3o definitiva sem defesa? Resposta: n\xe3o. O r\xe9u \xe9 citado e pode embargar. Se embargar, o caso segue como processo comum e o juiz decide depois de ouvir os dois lados.","Pergunta: ouvir a parte \xe9 s\xf3 mandar uma intima\xe7\xe3o qualquer, mesmo sem prazo real para responder? Resposta: n\xe3o. A oitiva precisa ser pr\xe9via e efetiva, com conhecimento do pedido e oportunidade concreta de se manifestar e provar."],x.s)
A.cXA=new B.a_(A.dV,["Ningu\xe9m perde sem antes poder falar","Antes de decidir contra uma pessoa, o juiz precisa dar a ela a chance de se manifestar. S\xf3 em tr\xeas situa\xe7\xf5es bem espec\xedficas a decis\xe3o pode sair antes dessa oitiva: urg\xeancia, certas hip\xf3teses de tutela da evid\xeancia e a ordem inicial da a\xe7\xe3o monit\xf3ria.","Ser ouvida antes n\xe3o \xe9 favor, \xe9 a regra que protege quem pode sair prejudicado da decis\xe3o. A pessoa precisa conhecer o pedido e ter oportunidade real de responder, juntar documento e mostrar a sua vers\xe3o. As exce\xe7\xf5es existem porque, em alguns casos, esperar a resposta faria o direito perder o sentido, ou porque a lei criou um caminho r\xe1pido em que a defesa vem logo depois, como nos embargos da monit\xf3ria.",A.cRv,A.cRY,A.c6C,"metodo_leigo_cpc_lote_009_012_2026_12_20"],x.M)
A.cuT=w(["Medida pedida por outro pa\xeds: localizar pessoa, obter informa\xe7\xe3o ou praticar ato de coopera\xe7\xe3o no Brasil.","Sem decis\xe3o judicial estrangeira direta: o pedido n\xe3o nasce de senten\xe7a ou decis\xe3o de juiz de fora.","Sem ju\xedzo de deliba\xe7\xe3o: n\xe3o h\xe1 decis\xe3o estrangeira para o Brasil examinar e homologar antes.","Aux\xedlio direto \xe9 o caminho: a autoridade brasileira coopera diretamente na medida pedida.","Com decis\xe3o estrangeira a homologar, muda a via: senten\xe7a de fora que precisa valer aqui segue homologa\xe7\xe3o, n\xe3o aux\xedlio direto.","A pergunta que decide a via: a medida decorre diretamente de decis\xe3o jurisdicional estrangeira submetida a deliba\xe7\xe3o? Se n\xe3o, aux\xedlio direto."],x.s)
A.cId=w(["Art. 28. Cabe aux\xedlio direto quando a medida n\xe3o decorrer diretamente de decis\xe3o de autoridade jurisdicional estrangeira a ser submetida a ju\xedzo de deliba\xe7\xe3o no Brasil."],x.s)
A.cwZ=w(["aux\xedlio direto: coopera\xe7\xe3o prestada diretamente, sem homologar decis\xe3o estrangeira.","deliba\xe7\xe3o: exame da decis\xe3o estrangeira para ela produzir efeitos no Brasil.","autoridade jurisdicional estrangeira: o juiz ou tribunal do outro pa\xeds.","medida: o ato concreto pedido na coopera\xe7\xe3o, como localizar pessoa ou obter informa\xe7\xe3o."],x.s)
A.cuj=w(["Medida de coopera\xe7\xe3o.","Ajuda pedida ao Brasil.","Ato concreto a praticar aqui."],x.s)
A.cTy=new B.a_(A.bJ,["O pedido",A.cuj,"O pedido \xe9 de ajuda, n\xe3o de senten\xe7a."],x.M)
A.clN=w(["Sem decis\xe3o judicial estrangeira direta.","Sem senten\xe7a para homologar.","Sem ju\xedzo de deliba\xe7\xe3o."],x.s)
A.cTw=new B.a_(A.bJ,["O que n\xe3o existe",A.clN,"Falta a pe\xe7a que exigiria homologa\xe7\xe3o."],x.M)
A.can=w(["Aux\xedlio direto cabe.","Autoridade brasileira ajuda.","Coopera\xe7\xe3o anda sem deliba\xe7\xe3o."],x.s)
A.cU_=new B.a_(A.bJ,["O caminho",A.can,"Direto porque n\xe3o h\xe1 decis\xe3o a examinar."],x.M)
A.cNQ=w([A.cTy,A.cTw,A.cU_],x.J)
A.c2b=w(["aux\xedlio direto","sem decis\xe3o estrangeira","sem ju\xedzo de deliba\xe7\xe3o"],x.s)
A.c0_=w(["Um pa\xeds pede ajuda ao Brasil","A medida n\xe3o nasce de decis\xe3o judicial estrangeira","N\xe3o h\xe1 senten\xe7a para passar por deliba\xe7\xe3o","O Brasil coopera por aux\xedlio direto"],x.s)
A.c0D=w(["Situa\xe7\xe3o","Via"],x.s)
A.cgF=w(["Localizar testemunha no Brasil","Aux\xedlio direto"],x.s)
A.cfA=w(["Obter informa\xe7\xe3o sem senten\xe7a de fora","Aux\xedlio direto"],x.s)
A.cwU=w(["Fazer senten\xe7a estrangeira valer aqui","Homologa\xe7\xe3o, com deliba\xe7\xe3o"],x.s)
A.cms=w([A.cgF,A.cfA,A.cwU],x.E)
A.cVo=new B.a_(A.bV,["Aux\xedlio direto ou homologa\xe7\xe3o",A.c0D,A.cms],x.M)
A.cQH=new B.a_(A.fw,["Entenda o art. 28: quando a ajuda \xe9 direta, sem deliba\xe7\xe3o","Sem decis\xe3o jurisdicional estrangeira para passar pelo ju\xedzo de deliba\xe7\xe3o no Brasil, a medida segue por aux\xedlio direto.",A.cuT,A.cId,"LIVRO II \u203a DA FUN\xc7\xc3O JURISDICIONAL \u203a T\xcdTULO II \u203a CAP\xcdTULO II \u203a DA COOPERA\xc7\xc3O INTERNACIONAL \u203a SE\xc7\xc3O II \u203a DO AUX\xcdLIO DIRETO",A.cwZ,A.cNQ,A.c2b,A.c0_,A.cVo],x.M)
A.cfJ=w(["testemunha mudou para o Brasil","endere\xe7o confirmado aqui","sem senten\xe7a para homologar"],x.s)
A.ciR=w(["A investiga\xe7\xe3o estrangeira perde a testemunha","O pedido de ajuda chega ao Brasil","A autoridade brasileira localiza a pessoa","As informa\xe7\xf5es voltam pelo canal oficial"],x.s)
A.c7t=w(["Elemento","Consequ\xeancia"],x.s)
A.csx=w(["Sem decis\xe3o judicial estrangeira","Nada para homologar"],x.s)
A.cbv=w(["Sem ju\xedzo de deliba\xe7\xe3o","Via direta aberta"],x.s)
A.cg4=w(["Medida de localiza\xe7\xe3o","Aux\xedlio direto do art. 28"],x.s)
A.cJ2=w([A.csx,A.cbv,A.cg4],x.E)
A.cVe=new B.a_(A.bV,["No caso da testemunha",A.c7t,A.cJ2],x.M)
A.cRW=new B.a_(A.ew,["Uma autoridade estrangeira investigava um desvio e precisava localizar uma testemunha que tinha se mudado para o Brasil, al\xe9m de confirmar o endere\xe7o atual dela. N\xe3o havia senten\xe7a nem decis\xe3o de juiz estrangeiro para produzir efeitos aqui, s\xf3 um pedido de ajuda para encontrar a pessoa e obter informa\xe7\xf5es. O pedido seguiu por aux\xedlio direto: a autoridade brasileira localizou a testemunha, confirmou o endere\xe7o e transmitiu as informa\xe7\xf5es pelo canal da coopera\xe7\xe3o, sem ju\xedzo de deliba\xe7\xe3o, porque nenhuma decis\xe3o jurisdicional estrangeira precisava ser homologada.","Testemunha localizada por aux\xedlio direto",A.cfJ,A.ciR,A.cVe],x.M)
A.csy=w(["Pergunta: aux\xedlio direto serve para fazer senten\xe7a estrangeira valer no Brasil? Resposta: n\xe3o. Senten\xe7a estrangeira que precisa produzir efeitos aqui segue homologa\xe7\xe3o, com deliba\xe7\xe3o.","Pergunta: o que \xe9 ju\xedzo de deliba\xe7\xe3o? Resposta: o exame da decis\xe3o estrangeira antes de ela produzir efeitos no Brasil.","Pergunta: localizar testemunha no Brasil sem decis\xe3o judicial estrangeira cabe em aux\xedlio direto? Resposta: sim. A medida n\xe3o decorre diretamente de decis\xe3o a ser submetida a deliba\xe7\xe3o.","Pergunta: basta o pedido vir de outro pa\xeds para ser aux\xedlio direto? Resposta: n\xe3o. O crit\xe9rio \xe9 a medida n\xe3o decorrer diretamente de decis\xe3o jurisdicional estrangeira a delibar.","Pergunta: aux\xedlio direto dispensa qualquer regra da coopera\xe7\xe3o? Resposta: n\xe3o. Ele \xe9 uma via da coopera\xe7\xe3o internacional e segue as regras dela."],x.s)
A.cXB=new B.a_(A.dV,["Aux\xedlio direto: ajuda sem decis\xe3o estrangeira para homologar","Cabe aux\xedlio direto quando a medida n\xe3o decorre diretamente de decis\xe3o de autoridade jurisdicional estrangeira a ser submetida a ju\xedzo de deliba\xe7\xe3o no Brasil.","Deliba\xe7\xe3o \xe9 o exame que o Brasil faz de uma decis\xe3o estrangeira antes de ela produzir efeitos aqui, como na homologa\xe7\xe3o. Se a medida pedida n\xe3o nasce diretamente de uma decis\xe3o judicial estrangeira desse tipo, o caminho \xe9 o aux\xedlio direto: a autoridade brasileira ajuda de forma direta, sem transformar o pedido em julgamento sobre uma senten\xe7a de fora. Localizar pessoa, obter informa\xe7\xe3o e praticar ato de coopera\xe7\xe3o sem decis\xe3o estrangeira a homologar s\xe3o o terreno t\xedpico do aux\xedlio direto.",A.cQH,A.cRW,A.csy,"metodo_leigo_cpc_lote_025_028_2026_12_20"],x.M)
A.cdE=w(["Solu\xe7\xe3o integral: o juiz resolve o caso inteiro, o m\xe9rito, e n\xe3o s\xf3 um peda\xe7o da briga.","Prazo razo\xe1vel: o processo precisa andar em tempo justo, sem ficar parado anos numa gaveta.","Razo\xe1vel n\xe3o \xe9 instant\xe2neo: prova, audi\xeancia e defesa levam tempo, mas demora sem motivo n\xe3o \xe9 aceita.","Atividade satisfativa: depois da decis\xe3o, vem a etapa de cumprir, pagar, entregar, desocupar, fazer acontecer.","Ganhar e n\xe3o receber n\xe3o resolve: senten\xe7a sem cumprimento deixa o direito s\xf3 no papel.","As partes tamb\xe9m ajudam: quem atrasa de prop\xf3sito, esconde bem ou some prejudica o prazo de todos."],x.s)
A.cMF=w(["Art. 4\xba. As partes t\xeam o direito de obter em prazo razo\xe1vel a solu\xe7\xe3o integral do m\xe9rito, inclu\xedda a atividade satisfativa."],x.s)
A.cuR=w(["m\xe9rito: o cora\xe7\xe3o da briga, quem tem raz\xe3o no pedido principal.","prazo razo\xe1vel: tempo justo para o processo andar, sem pressa que atropela e sem demora que eterniza.","atividade satisfativa: a etapa que entrega o resultado, pagamento, entrega do bem, cumprimento da ordem.","solu\xe7\xe3o integral: resolver o caso por completo, n\xe3o deixar peda\xe7o pendurado."],x.s)
A.cx6=w(["solu\xe7\xe3o integral","prazo razo\xe1vel","atividade satisfativa"],x.s)
A.cLk=w(["O caso \xe9 resolvido por completo","Em prazo razo\xe1vel, sem eternidade","Vem a atividade satisfativa","O direito \xe9 entregue na vida real"],x.s)
A.cgh=w(["Etapa","O que entrega"],x.s)
A.cMU=w(["Senten\xe7a","Quem tem raz\xe3o no papel"],x.s)
A.c6b=w(["Cumprimento","Pagamento, entrega ou desocupa\xe7\xe3o"],x.s)
A.cJC=w(["Prazo razo\xe1vel","Tempo justo em todas as etapas"],x.s)
A.c2F=w([A.cMU,A.c6b,A.cJC],x.E)
A.cUP=new B.a_(A.bV,["Ganhar de verdade",A.cgh,A.c2F],x.M)
A.c7K=w(["O m\xe9rito inteiro resolvido.","Nada de peda\xe7o pendurado."],x.s)
A.cTb=new B.a_(A.bJ,["Completa",A.c7K,"Solu\xe7\xe3o integral, n\xe3o meia solu\xe7\xe3o."],x.M)
A.c2a=w(["Prazo razo\xe1vel para andar.","Demora sem motivo fere o direito."],x.s)
A.cTA=new B.a_(A.bJ,["No tempo justo",A.c2a,"Nem atropelo, nem eternidade."],x.M)
A.cbj=w(["Atividade satisfativa entrega o resultado.","Papel sem cumprimento n\xe3o basta."],x.s)
A.cTD=new B.a_(A.bJ,["De verdade",A.cbj,"Ganhar \xe9 receber."],x.M)
A.coS=w([A.cTb,A.cTA,A.cTD],x.J)
A.cX2=new B.a_(A.FD,["Entenda o art. 4: solu\xe7\xe3o completa, sem eternidade","Solu\xe7\xe3o integral do m\xe9rito em prazo razo\xe1vel, incluindo a atividade que satisfaz o direito de verdade.",A.cdE,A.cMF,y.d,A.cuR,A.cx6,A.cLk,A.cUP,A.coS],x.M)
A.c8x=w(["senten\xe7a n\xe3o basta","chaves na m\xe3o","prazo razo\xe1vel"],x.s)
A.bXo=w(["Dona Cleusa entra com a a\xe7\xe3o","O juiz ouve os dois e decide a favor dela","Vem a atividade satisfativa, desocupar a casa","Ela recebe as chaves e volta para casa"],x.s)
A.c61=w(["Etapa","Resultado"],x.s)
A.chX=w(["Senten\xe7a","Direito reconhecido no papel"],x.s)
A.cmv=w(["Desocupa\xe7\xe3o","Casa vazia de verdade"],x.s)
A.cwO=w(["Chaves entregues","Solu\xe7\xe3o completa"],x.s)
A.cgQ=w([A.chX,A.cmv,A.cwO],x.E)
A.cUZ=new B.a_(A.bV,["No caso da dona Cleusa",A.c61,A.cgQ],x.M)
A.cW5=new B.a_(A.FF,["Dona Cleusa recebe a casa de volta","Dona Cleusa alugou a casinha dela para um inquilino que parou de pagar e se recusou a sair. Ela entrou com a a\xe7\xe3o, o juiz ouviu os dois lados e decidiu a favor dela, mandando desocupar o im\xf3vel. Pelo art. 4, o direito de dona Cleusa n\xe3o termina nessa senten\xe7a: ela tem direito \xe0 solu\xe7\xe3o completa em prazo razo\xe1vel, incluindo a atividade satisfativa, que \xe9 a entrega real das chaves e da casa vazia. Se o inquilino enrolasse por anos depois da decis\xe3o, o processo estaria ferindo esse direito, porque ganhar no papel sem voltar para a pr\xf3pria casa n\xe3o resolve a vida de ningu\xe9m.",A.c8x,A.bXo,A.cUZ],x.M)
A.c1_=w(["Pergunta: prazo razo\xe1vel quer dizer decis\xe3o imediata? Resposta: n\xe3o. \xc9 tempo justo, com prova e defesa, sem demora sem motivo.","Pergunta: solu\xe7\xe3o integral \xe9 s\xf3 a senten\xe7a? Resposta: n\xe3o. Inclui a atividade satisfativa, o cumprimento de verdade.","Pergunta: ganhou a causa e nunca recebeu, est\xe1 tudo certo? Resposta: n\xe3o. O direito \xe9 \xe0 solu\xe7\xe3o completa, incluindo receber.","Pergunta: o art. 4 protege s\xf3 quem entra com a a\xe7\xe3o? Resposta: as partes t\xeam esse direito, autor e r\xe9u.","Pergunta: processo parado anos numa gaveta \xe9 normal e aceito? Resposta: n\xe3o. Fere o direito ao prazo razo\xe1vel."],x.s)
A.cXC=new B.a_(A.dV,["Ganhar no papel n\xe3o basta, tem que receber de verdade","Voc\xea tem direito a uma solu\xe7\xe3o completa do seu caso, em prazo razo\xe1vel. E solu\xe7\xe3o completa inclui a parte que faz a decis\xe3o acontecer de verdade, n\xe3o s\xf3 a senten\xe7a bonita no papel.","Processo que demora anos sem andar fere esse direito. E ganhar a causa sem nunca receber o dinheiro, a casa ou o bem tamb\xe9m n\xe3o resolve: a atividade satisfativa \xe9 a etapa que entrega o resultado na vida real.",A.cX2,A.cW5,A.c1_,"metodo_leigo_piloto_cpc_art4_mason_2026_12_20"],x.M)
A.coe=w(["Paridade \xe9 igualdade de chances: o que um lado pode fazer no processo, o outro tamb\xe9m pode, nas mesmas condi\xe7\xf5es.","Vale para direitos e faculdades: pedir prova, juntar documento, recorrer e ser ouvido s\xe3o oportunidades dos dois lados.","Vale para a defesa: cada parte conhece os argumentos e as provas do outro e tem prazo real para responder antes da decis\xe3o.","Vale para \xf4nus, deveres e san\xe7\xf5es: quem tem o dever de provar, cumprir prazo ou pagar multa \xe9 tratado pela mesma r\xe9gua, sem privil\xe9gio inventado.","Diferen\xe7a prevista em lei n\xe3o \xe9 privil\xe9gio: prazo em dobro para a Fazenda e invers\xe3o do \xf4nus da prova do consumidor existem para equilibrar for\xe7as desiguais.","O juiz zela pelo contradit\xf3rio efetivo: ele n\xe3o decide de surpresa, com base em fato ou documento que uma das partes n\xe3o teve chance de enfrentar."],x.s)
A.c64=w(["Art. 7\xba. \xc9 assegurada \xe0s partes paridade de tratamento em rela\xe7\xe3o ao exerc\xedcio de direitos e faculdades processuais, aos meios de defesa, aos \xf4nus, aos deveres e \xe0 aplica\xe7\xe3o de san\xe7\xf5es processuais, competindo ao juiz zelar pelo efetivo contradit\xf3rio."],x.s)
A.cAB=w(["paridade de tratamento: igualdade de oportunidades entre autor e r\xe9u ao longo de todo o processo.","contradit\xf3rio efetivo: o direito real de saber o que o outro lado apresentou e responder antes de o juiz decidir, sem decis\xe3o de surpresa.","faculdades processuais: as possibilidades que a parte pode exercer se quiser, como recorrer, pedir prova ou desistir de um pedido.","\xf4nus processual: o encargo de fazer algo para n\xe3o sofrer a consequ\xeancia, como o \xf4nus de provar o que se alega.","san\xe7\xf5es processuais: puni\xe7\xf5es dentro do processo, como multa por m\xe1-f\xe9 ou por ato atentat\xf3rio \xe0 dignidade da Justi\xe7a."],x.s)
A.cgf=w(["Direitos, faculdades e meios de defesa para os dois lados.","\xd4nus, deveres e san\xe7\xf5es pela mesma r\xe9gua.","Sem privil\xe9gio criado pelo juiz."],x.s)
A.cU2=new B.a_(A.ex,[A.cgf,"Paridade \xe9 a regra do jogo limpo.","Mesmas chances"],x.M)
A.c7n=w(["Prazo maior da Fazenda P\xfablica, previsto em lei.","Invers\xe3o do \xf4nus da prova em favor do consumidor.","Diferen\xe7a que equilibra for\xe7a desigual."],x.s)
A.cU4=new B.a_(A.ex,[A.c7n,"Tratar desigual os desiguais tamb\xe9m \xe9 igualdade.","Diferen\xe7a da lei"],x.M)
A.cB2=w(["Nada de decis\xe3o de surpresa.","Documento novo, prazo para o outro lado responder.","Contradit\xf3rio de verdade, n\xe3o s\xf3 no papel."],x.s)
A.cUh=new B.a_(A.ex,[A.cB2,"Quem n\xe3o p\xf4de responder n\xe3o foi ouvido.","Juiz zelando"],x.M)
A.cB8=w([A.cU2,A.cU4,A.cUh],x.J)
A.caO=w(["paridade de tratamento","contradit\xf3rio efetivo","sem decis\xe3o de surpresa"],x.s)
A.cpT=w(["Um lado apresenta prova ou argumento","O outro lado conhece o material","Prazo real para responder","S\xf3 ent\xe3o o juiz decide"],x.s)
A.c__=w(["Direitos e defesa","Oportunidades iguais aos dois lados"],x.s)
A.ceB=w(["\xd4nus, deveres e san\xe7\xf5es","Mesma r\xe9gua, sem privil\xe9gio inventado"],x.s)
A.c2G=w(["Diferen\xe7a prevista em lei","Equilibra for\xe7as desiguais"],x.s)
A.cBH=w([A.c__,A.ceB,A.c2G],x.E)
A.cVs=new B.a_(A.bV,["Mesmas chances",A.a7F,A.cBH],x.M)
A.cQB=new B.a_(A.fw,["Entenda o art. 7: paridade de tratamento e contradit\xf3rio de verdade","\xc9 assegurada \xe0s partes paridade de tratamento nos direitos, na defesa, nos \xf4nus, nos deveres e nas san\xe7\xf5es, cabendo ao juiz zelar pelo efetivo contradit\xf3rio.",A.coe,A.c64,y.d,A.cAB,A.cB8,A.caO,A.cpT,A.cVs],x.M)
A.c7E=w(["planilha nova do banco","prazo para responder","encargo cobrado em dobro"],x.s)
A.cbE=w(["O banco junta planilha nova de R$ 14.600","A ju\xedza manda entregar c\xf3pia a S\xf4nia","S\xf4nia aponta o encargo repetido e o banco responde","A d\xedvida cai para o valor correto"],x.s)
A.cFx=w(["Momento","Direito garantido"],x.s)
A.ciy=w(["Planilha nova no processo","Conhecer o documento"],x.s)
A.cCZ=w(["Prazo aberto pela ju\xedza","Responder antes da decis\xe3o"],x.s)
A.cN2=w(["Senten\xe7a","Valor corrigido com os dois ouvidos"],x.s)
A.c5p=w([A.ciy,A.cCZ,A.cN2],x.E)
A.cVk=new B.a_(A.bV,["Na causa da S\xf4nia",A.cFx,A.c5p],x.M)
A.cRB=new B.a_(A.ew,["S\xf4nia foi processada pelo banco por uma d\xedvida de cart\xe3o de cr\xe9dito de R$ 14.600 e se defendeu dizendo que parte do valor era juros cobrados acima do contrato. Depois da defesa dela, o banco juntou uma planilha nova, com uma coluna de encargos que nunca tinha aparecido no processo, e pediu a condena\xe7\xe3o imediata de S\xf4nia. A ju\xedza n\xe3o decidiu na hora. Ela mandou entregar c\xf3pia da planilha a S\xf4nia e abriu prazo para ela se manifestar, do mesmo jeito que o banco teve prazo para responder \xe0 defesa dela. S\xf4nia apontou que a coluna nova repetia encargos j\xe1 cobrados em outra coluna, o banco foi ouvido de novo e s\xf3 ent\xe3o a ju\xedza decidiu, reduzindo a d\xedvida ao valor correto. Os dois lados tiveram as mesmas chances de apresentar prova, responder e ser ouvidos, e ningu\xe9m foi condenado com base em documento que n\xe3o p\xf4de enfrentar.","S\xf4nia responde \xe0 planilha nova do banco",A.c7E,A.cbE,A.cVk],x.M)
A.c3b=w(["Pergunta: paridade de tratamento obriga prazos e regras id\xeanticos para todo mundo, sempre? Resposta: n\xe3o. Diferen\xe7as previstas em lei para equilibrar for\xe7as desiguais, como o prazo da Fazenda P\xfablica, convivem com a paridade.","Pergunta: o juiz pode decidir com base em documento que s\xf3 um lado viu? Resposta: n\xe3o. Zelar pelo efetivo contradit\xf3rio impede a decis\xe3o de surpresa, sem chance de resposta da outra parte.","Pergunta: paridade vale s\xf3 para a defesa? Resposta: n\xe3o. Vale para direitos e faculdades, meios de defesa, \xf4nus, deveres e aplica\xe7\xe3o de san\xe7\xf5es processuais.","Pergunta: dar prazo para a parte responder a uma prova nova \xe9 favor do juiz? Resposta: n\xe3o. \xc9 dever dele, pois a paridade e o contradit\xf3rio efetivo s\xe3o assegurados \xe0s partes pelo art. 7.","Pergunta: a invers\xe3o do \xf4nus da prova em favor do consumidor quebra a paridade? Resposta: n\xe3o. Ela equilibra a desigualdade de for\xe7as entre consumidor e empresa, servindo \xe0 igualdade real entre os lados."],x.s)
A.cXD=new B.a_(A.dV,["Os dois lados jogam com as mesmas chances","Autor e r\xe9u t\xeam paridade de tratamento: as mesmas oportunidades para exercer direitos, se defender, cumprir \xf4nus e deveres e sofrer san\xe7\xf5es. E \xe9 o juiz quem zela para que o contradit\xf3rio seja de verdade, com cada lado sabendo o que o outro disse e podendo responder antes da decis\xe3o.","Paridade n\xe3o significa tratar todo mundo de forma id\xeantica em qualquer situa\xe7\xe3o. Quando a lei prev\xea uma diferen\xe7a para equilibrar for\xe7as desiguais, como prazo maior para a Fazenda P\xfablica ou a invers\xe3o do \xf4nus da prova em favor do consumidor, isso tamb\xe9m serve \xe0 igualdade real. O que a regra pro\xedbe \xe9 o juiz dar chance a um lado e negar ao outro sem motivo legal, ou decidir com base em documento e argumento que a parte contr\xe1ria nunca viu e n\xe3o p\xf4de responder.",A.cQB,A.cRB,A.c3b,"metodo_leigo_cpc_lote_005_008_2026_12_20"],x.M)
A.bXq=w(["Amea\xe7a j\xe1 conta: se algu\xe9m est\xe1 prestes a invadir seu terreno ou cortar seu servi\xe7o sem direito, voc\xea n\xe3o precisa esperar o estrago.","Les\xe3o tamb\xe9m: se o preju\xedzo j\xe1 aconteceu, a porta do Judici\xe1rio continua aberta para reparar.","Arbitragem \xe9 permitida: se as partes combinaram em contrato, um \xe1rbitro escolhido pode decidir no lugar do juiz.","Acordo \xe9 caminho oficial: o Estado promove a solu\xe7\xe3o consensual dos conflitos sempre que poss\xedvel.","Concilia\xe7\xe3o e media\xe7\xe3o estimuladas: ju\xedzes, advogados, defensores p\xfablicos e Minist\xe9rio P\xfablico devem incentivar, inclusive com o processo j\xe1 aberto.","Acordo feito vale: o que fica combinado na concilia\xe7\xe3o ou media\xe7\xe3o \xe9 levado a s\xe9rio e pode ser cobrado."],x.s)
A.ccq=w(["Art. 3\xba. N\xe3o se excluir\xe1 da aprecia\xe7\xe3o jurisdicional amea\xe7a ou les\xe3o a direito.","\xa7 1\xba. \xc9 permitida a arbitragem, na forma da lei.","\xa7 2\xba. O Estado promover\xe1, sempre que poss\xedvel, a solu\xe7\xe3o consensual dos conflitos.","\xa7 3\xba. A concilia\xe7\xe3o, a media\xe7\xe3o e outros m\xe9todos de solu\xe7\xe3o consensual de conflitos dever\xe3o ser estimulados por ju\xedzes, advogados, defensores p\xfablicos e membros do Minist\xe9rio P\xfablico, inclusive no curso do processo judicial."],x.s)
A.cNg=w(["aprecia\xe7\xe3o jurisdicional: o juiz olhar o caso e decidir, ningu\xe9m pode fechar essa porta.","amea\xe7a a direito: o preju\xedzo ainda n\xe3o aconteceu, mas est\xe1 a caminho.","arbitragem: as partes combinam que um \xe1rbitro, fora do Judici\xe1rio, vai decidir a disputa.","concilia\xe7\xe3o e media\xe7\xe3o: conversa guiada por um terceiro neutro para os lados chegarem a um acordo."],x.s)
A.cgC=w(["amea\xe7a j\xe1 basta","porta aberta","acordo estimulado"],x.s)
A.cxG=w(["Amea\xe7a ou les\xe3o a direito aparece","A pessoa pode procurar o Judici\xe1rio","Concilia\xe7\xe3o e media\xe7\xe3o s\xe3o estimuladas","Acordo ou decis\xe3o resolve o conflito"],x.s)
A.cgJ=w(["Caminho","Como funciona"],x.s)
A.cEC=w(["Judici\xe1rio","O juiz aprecia amea\xe7a ou les\xe3o"],x.s)
A.cF2=w(["Media\xe7\xe3o e concilia\xe7\xe3o","Conversa guiada at\xe9 o acordo"],x.s)
A.bXl=w(["Arbitragem","\xc1rbitro escolhido pelas partes decide"],x.s)
A.c2H=w([A.cEC,A.cF2,A.bXl],x.E)
A.cVu=new B.a_(A.bV,["Caminhos de solu\xe7\xe3o",A.cgJ,A.c2H],x.M)
A.clW=w(["Amea\xe7a ou les\xe3o, os dois podem ir ao juiz.","N\xe3o precisa esperar o preju\xedzo."],x.s)
A.cTF=new B.a_(A.bJ,["Porta aberta",A.clW,"Ningu\xe9m fica sem onde reclamar."],x.M)
A.cDy=w(["Concilia\xe7\xe3o e media\xe7\xe3o estimuladas pela lei.","Acordo pode nascer dentro do processo."],x.s)
A.cTx=new B.a_(A.bJ,["Sem briga",A.cDy,"Conversar tamb\xe9m \xe9 Justi\xe7a."],x.M)
A.ck7=w(["Vale quando as partes combinaram.","O \xe1rbitro decide na forma da lei."],x.s)
A.cT6=new B.a_(A.bJ,["Arbitragem",A.ck7,"Escolha das partes, n\xe3o imposi\xe7\xe3o."],x.M)
A.cLF=w([A.cTF,A.cTx,A.cT6],x.J)
A.cX3=new B.a_(A.FD,["Entenda o art. 3: ningu\xe9m fica sem porta para reclamar","Amea\xe7a ou les\xe3o a direito pode ir ao Judici\xe1rio, e os caminhos de acordo s\xe3o estimulados pela pr\xf3pria lei.",A.bXq,A.ccq,y.d,A.cNg,A.cgC,A.cxG,A.cVu,A.cLF],x.M)
A.cg3=w(["amea\xe7a j\xe1 abre a porta","media\xe7\xe3o","acordo cobr\xe1vel"],x.s)
A.c1l=w(["O muro avan\xe7a meio metro no quintal de Rafael","A amea\xe7a j\xe1 permite reclamar, sem esperar o muro pronto","Na media\xe7\xe3o, a medida do terreno \xe9 conferida","Carlos recua o muro no prazo do acordo"],x.s)
A.cKi=w(["Momento","O que vale"],x.s)
A.cLf=w(["Muro come\xe7ando","Amea\xe7a j\xe1 conta"],x.s)
A.cAR=w(["Media\xe7\xe3o","Conversa guiada resolve"],x.s)
A.cKL=w(["Acordo assinado","Pode ser cobrado se descumprir"],x.s)
A.c0Y=w([A.cLf,A.cAR,A.cKL],x.E)
A.cVy=new B.a_(A.bV,["No caso do muro",A.cKi,A.c0Y],x.M)
A.cW4=new B.a_(A.FF,["Rafael e o vizinho resolvem o muro conversando","Rafael percebeu que o vizinho Carlos come\xe7ou a construir um muro avan\xe7ando meio metro para dentro do quintal dele. Rafael n\xe3o precisava esperar o muro ficar pronto para reclamar, porque a amea\xe7a ao direito dele j\xe1 abre a porta da Justi\xe7a. Antes da briga crescer, os dois foram chamados para uma media\xe7\xe3o: com a ajuda da mediadora, conferiram a medida do terreno, Carlos reconheceu o avan\xe7o e combinou recuar o muro para a divisa certa, com prazo escrito no acordo. O conflito se resolveu conversando, do jeito que o art. 3 estimula, e se Carlos n\xe3o cumprisse o combinado, Rafael poderia cobrar o acordo na Justi\xe7a.",A.cg3,A.c1l,A.cVy],x.M)
A.c0t=w(["Pergunta: s\xf3 pode ir \xe0 Justi\xe7a depois que o preju\xedzo acontecer? Resposta: n\xe3o. Amea\xe7a a direito tamb\xe9m pode ser levada ao Judici\xe1rio.","Pergunta: alguma lei pode fechar a porta do Judici\xe1rio para um tipo de reclama\xe7\xe3o? Resposta: n\xe3o. Amea\xe7a ou les\xe3o a direito n\xe3o se exclui da aprecia\xe7\xe3o jurisdicional.","Pergunta: arbitragem \xe9 o juiz obrigando as partes? Resposta: n\xe3o. \xc9 permitida na forma da lei e nasce da escolha das partes.","Pergunta: depois que o processo abre, n\xe3o pode mais fazer acordo? Resposta: pode. Concilia\xe7\xe3o e media\xe7\xe3o devem ser estimuladas inclusive no curso do processo.","Pergunta: acordo em media\xe7\xe3o \xe9 s\xf3 conversa, sem valor? Resposta: tem valor e pode ser cobrado se n\xe3o for cumprido."],x.s)
A.cXE=new B.a_(A.dV,["Direito amea\xe7ado ou machucado tem porta aberta na Justi\xe7a","Se um direito seu est\xe1 sendo amea\xe7ado ou j\xe1 foi prejudicado, voc\xea pode pedir ajuda ao Poder Judici\xe1rio. E nem sempre precisa de briga: acordo, concilia\xe7\xe3o, media\xe7\xe3o e arbitragem tamb\xe9m resolvem.","N\xe3o \xe9 preciso esperar o preju\xedzo acontecer para procurar a Justi\xe7a, a amea\xe7a j\xe1 basta. Ao mesmo tempo, a lei incentiva resolver conversando: o Estado promove a solu\xe7\xe3o consensual e ju\xedzes, advogados, defensores e Minist\xe9rio P\xfablico devem estimular concilia\xe7\xe3o e media\xe7\xe3o, inclusive dentro do processo.",A.cX3,A.cW4,A.c0t,"metodo_leigo_piloto_cpc_art3_mason_2026_12_20"],x.M)
A.cg0=w(["Interesse pode ser s\xf3 declarar: o autor n\xe3o precisa pedir dinheiro nem obriga\xe7\xe3o junto.","Rela\xe7\xe3o jur\xeddica: o juiz declara se ela existe, se n\xe3o existe ou qual \xe9 o modo de ser dela.","Documento: o juiz declara se ele \xe9 aut\xeantico ou falso, como assinatura contestada.","Incerteza que trava: sem saber se deve, se \xe9 dono ou se assinou, a pessoa n\xe3o consegue seguir a vida.","A declara\xe7\xe3o resolve: com a senten\xe7a, a situa\xe7\xe3o fica certa entre as partes e a incerteza acaba.","N\xe3o \xe9 opini\xe3o do juiz: \xe9 senten\xe7a declarat\xf3ria, com for\xe7a de coisa julgada sobre aquele ponto."],x.s)
A.cJj=w(["Art. 19. O interesse do autor pode limitar-se \xe0 declara\xe7\xe3o:","I - da exist\xeancia, da inexist\xeancia ou do modo de ser de uma rela\xe7\xe3o jur\xeddica;","II - da autenticidade ou da falsidade de documento."],x.s)
A.coR=w(["rela\xe7\xe3o jur\xeddica: o v\xednculo de direitos e deveres entre pessoas, como contrato, d\xedvida ou sociedade.","modo de ser: como a rela\xe7\xe3o \xe9 de verdade, seus contornos, limites e conte\xfado.","autenticidade: o documento ser verdadeiro, de quem parece ter assinado.","falsidade: o documento n\xe3o ser verdadeiro, como assinatura forjada."],x.s)
A.cA6=w(["Exist\xeancia da rela\xe7\xe3o.","Inexist\xeancia da rela\xe7\xe3o.","Modo de ser da rela\xe7\xe3o."],x.s)
A.cTP=new B.a_(A.bJ,["Rela\xe7\xe3o jur\xeddica",A.cA6,"O juiz diz como as coisas s\xe3o."],x.M)
A.cyS=w(["Autenticidade do documento.","Falsidade do documento.","Assinatura contestada resolvida."],x.s)
A.cTH=new B.a_(A.bJ,["Documento",A.cyS,"Verdadeiro ou falso, declarado."],x.M)
A.bXR=w(["Incerteza que travava acaba.","Senten\xe7a com for\xe7a entre as partes.","Vida destravada com seguran\xe7a."],x.s)
A.cTY=new B.a_(A.bJ,["Efeito",A.bXR,"Declarar j\xe1 resolve."],x.M)
A.cCn=w([A.cTP,A.cTH,A.cTY],x.J)
A.clI=w(["s\xf3 a declara\xe7\xe3o basta","rela\xe7\xe3o ou documento","incerteza resolvida"],x.s)
A.cvo=w(["A incerteza trava a vida da pessoa","Ela pede s\xf3 a declara\xe7\xe3o ao juiz","O juiz examina rela\xe7\xe3o ou documento","A senten\xe7a declara como as coisas s\xe3o"],x.s)
A.cgV=w(["Objeto","Declara\xe7\xe3o poss\xedvel"],x.s)
A.cDI=w(["Rela\xe7\xe3o jur\xeddica","Existe, n\xe3o existe ou modo de ser"],x.s)
A.cAG=w(["Documento","Aut\xeantico ou falso"],x.s)
A.cnd=w(["Pedido","S\xf3 a declara\xe7\xe3o, sem dinheiro junto"],x.s)
A.c5f=w([A.cDI,A.cAG,A.cnd],x.E)
A.cV0=new B.a_(A.bV,["O que pode ser declarado",A.cgV,A.c5f],x.M)
A.cQT=new B.a_(A.fw,["Entenda o art. 19: pedir s\xf3 a declara\xe7\xe3o","O interesse do autor pode limitar-se \xe0 declara\xe7\xe3o da exist\xeancia, da inexist\xeancia ou do modo de ser de uma rela\xe7\xe3o jur\xeddica, ou da autenticidade ou da falsidade de documento.",A.cg0,A.cJj,y.p,A.coR,A.cCn,A.clI,A.cvo,A.cV0],x.M)
A.c66=w(["cobran\xe7a de R$ 18.000","assinatura que n\xe3o \xe9 dela","per\xedcia confirma a falsidade"],x.s)
A.cus=w(["A financeira cobra um empr\xe9stimo que Camila n\xe3o fez","A assinatura do contrato n\xe3o \xe9 dela","Camila pede s\xf3 a declara\xe7\xe3o de falsidade","A senten\xe7a declara o documento falso e a cobran\xe7a cai"],x.s)
A.cdi=w(["Pedido","Resultado"],x.s)
A.chb=w(["Falsidade do documento","Declarada ap\xf3s a per\xedcia"],x.s)
A.c11=w(["Inexist\xeancia do empr\xe9stimo","Declarada na senten\xe7a"],x.s)
A.cc9=w(["Dinheiro no processo","N\xe3o pediu, a declara\xe7\xe3o bastou"],x.s)
A.cmC=w([A.chb,A.c11,A.cc9],x.E)
A.cUV=new B.a_(A.bV,["No caso da Camila",A.cdi,A.cmC],x.M)
A.cRG=new B.a_(A.ew,["Camila recebeu uma cobran\xe7a de uma financeira dizendo que ela tinha assinado um empr\xe9stimo de R$ 18.000, mas Camila nunca assinou contrato nenhum com aquela empresa e a assinatura do documento apresentado n\xe3o era dela. Antes que a cobran\xe7a virasse negativa\xe7\xe3o, Camila entrou com a\xe7\xe3o pedindo s\xf3 a declara\xe7\xe3o de falsidade do documento e de inexist\xeancia da rela\xe7\xe3o de empr\xe9stimo entre ela e a financeira. O juiz mandou fazer per\xedcia grafot\xe9cnica, o perito confirmou que a assinatura era forjada e a senten\xe7a declarou o documento falso e inexistente o contrato. Camila n\xe3o pediu dinheiro nenhum naquele processo: a declara\xe7\xe3o bastou para a financeira retirar a cobran\xe7a e para ela limpar o nome com seguran\xe7a, exatamente o interesse que o art. 19 reconhece.","Camila pede a declara\xe7\xe3o da assinatura falsa",A.c66,A.cus,A.cUV],x.M)
A.cld=w(["Pergunta: a\xe7\xe3o declarat\xf3ria precisa pedir dinheiro junto? Resposta: n\xe3o. O interesse pode limitar-se \xe0 declara\xe7\xe3o, como diz o art. 19.","Pergunta: o juiz pode declarar que uma rela\xe7\xe3o jur\xeddica n\xe3o existe? Resposta: sim. Exist\xeancia, inexist\xeancia e modo de ser s\xe3o declarados pelo inciso I.","Pergunta: documento com assinatura falsa pode ser objeto de declara\xe7\xe3o? Resposta: sim. Autenticidade ou falsidade de documento \xe9 o inciso II.","Pergunta: senten\xe7a declarat\xf3ria \xe9 s\xf3 uma opini\xe3o sem for\xe7a? Resposta: n\xe3o. Ela faz coisa julgada entre as partes sobre o ponto declarado.","Pergunta: modo de ser da rela\xe7\xe3o tamb\xe9m pode ser declarado? Resposta: sim. N\xe3o \xe9 s\xf3 existe ou n\xe3o existe, o juiz declara como a rela\xe7\xe3o \xe9."],x.s)
A.cXF=new B.a_(A.dV,["\xc0s vezes, s\xf3 a declara\xe7\xe3o j\xe1 resolve","O interesse do autor pode limitar-se \xe0 declara\xe7\xe3o da exist\xeancia, da inexist\xeancia ou do modo de ser de uma rela\xe7\xe3o jur\xeddica, ou da autenticidade ou da falsidade de um documento.","Nem todo processo pede dinheiro ou obriga\xe7\xe3o de fazer. \xc0s vezes a pessoa s\xf3 precisa que o juiz declare como as coisas s\xe3o: que um contrato existe ou n\xe3o existe, que uma rela\xe7\xe3o terminou, qual \xe9 o modo de ser dela, ou que a assinatura de um documento \xe9 aut\xeantica ou falsa. Essa declara\xe7\xe3o tira a incerteza que trava a vida da pessoa, permite negociar, vender, contratar e se defender com seguran\xe7a. O pedido \xe9 s\xf3 declarat\xf3rio, mas a senten\xe7a tem for\xe7a: depois dela, ningu\xe9m rediscute aquela exist\xeancia, inexist\xeancia ou autenticidade entre as partes.",A.cQT,A.cRG,A.cld,"metodo_leigo_cpc_lote_017_020_2026_12_20"],x.M)
A.ckl=w(["Tribunal estrangeiro primeiro: a a\xe7\xe3o proposta l\xe1 fora n\xe3o induz litispend\xeancia no Brasil.","Mesma causa aqui: a autoridade brasileira pode conhecer da mesma causa, mesmo com processo l\xe1 fora.","Causas conexas tamb\xe9m: as causas ligadas \xe0 principal podem ser conhecidas pelo juiz brasileiro.","Ressalva dos tratados: tratados internacionais e acordos bilaterais em vigor no Brasil podem dizer o contr\xe1rio.","Homologa\xe7\xe3o continua poss\xedvel: causa pendente no Brasil n\xe3o impede homologar senten\xe7a estrangeira exigida para efeitos aqui.","Senten\xe7a estrangeira com efeitos no Brasil: quando a homologa\xe7\xe3o \xe9 exigida, ela segue o caminho pr\xf3prio dela."],x.s)
A.c9t=w(["Art. 24. A a\xe7\xe3o proposta perante tribunal estrangeiro n\xe3o induz litispend\xeancia e n\xe3o obsta a que a autoridade judici\xe1ria brasileira conhe\xe7a da mesma causa e das que lhe s\xe3o conexas, ressalvadas as disposi\xe7\xf5es em contr\xe1rio de tratados internacionais e acordos bilaterais em vigor no Brasil.","Par\xe1grafo \xfanico. A pend\xeancia de causa perante a jurisdi\xe7\xe3o brasileira n\xe3o impede a homologa\xe7\xe3o de senten\xe7a judicial estrangeira quando exigida para produzir efeitos no Brasil."],x.s)
A.cLI=w(["litispend\xeancia: a mesma causa j\xe1 pendente em outro ju\xedzo, que em regra trava a a\xe7\xe3o repetida.","causas conexas: causas ligadas entre si pelo pedido ou pela causa de pedir.","homologa\xe7\xe3o: o reconhecimento no Brasil de uma senten\xe7a estrangeira para ela produzir efeitos aqui.","tratado internacional: acordo entre pa\xedses, que pode trazer regra diferente para o caso."],x.s)
A.cDA=w(["N\xe3o induz litispend\xeancia.","N\xe3o obsta o juiz brasileiro.","Mesma causa pode andar aqui."],x.s)
A.cTO=new B.a_(A.bJ,["Processo l\xe1 fora",A.cDA,"L\xe1 fora n\xe3o trava aqui."],x.M)
A.cC9=w(["Tratados internacionais.","Acordos bilaterais em vigor.","Disposi\xe7\xe3o em contr\xe1rio vale."],x.s)
A.cTu=new B.a_(A.bJ,["Ressalva",A.cC9,"O tratado pode mudar a regra."],x.M)
A.cie=w(["Causa pendente no Brasil.","N\xe3o impede homologar senten\xe7a de fora.","Quando exigida para efeitos aqui."],x.s)
A.cTh=new B.a_(A.bJ,["Homologa\xe7\xe3o",A.cie,"Os dois caminhos coexistem."],x.M)
A.chz=w([A.cTO,A.cTu,A.cTh],x.J)
A.cf5=w(["n\xe3o induz litispend\xeancia","n\xe3o obsta o juiz brasileiro","ressalva dos tratados"],x.s)
A.cNF=w(["Uma a\xe7\xe3o \xe9 proposta em tribunal estrangeiro","A mesma causa \xe9 proposta no Brasil","Sem tratado em contr\xe1rio, o juiz daqui conhece","Os dois processos seguem seus caminhos"],x.s)
A.cNf=w(["Situa\xe7\xe3o","Efeito"],x.s)
A.cLi=w(["A\xe7\xe3o no tribunal estrangeiro","N\xe3o induz litispend\xeancia aqui"],x.s)
A.cvN=w(["Mesma causa no Brasil","Juiz brasileiro pode conhecer"],x.s)
A.cyG=w(["Tratado em contr\xe1rio","A ressalva pode travar"],x.s)
A.c3s=w([A.cLi,A.cvN,A.cyG],x.E)
A.cV8=new B.a_(A.bV,["Processo fora e processo aqui",A.cNf,A.c3s],x.M)
A.cQS=new B.a_(A.fw,["Entenda o art. 24: dois processos podem andar, um l\xe1 e um aqui","A\xe7\xe3o em tribunal estrangeiro n\xe3o induz litispend\xeancia nem obsta o juiz brasileiro, salvo tratado ou acordo em contr\xe1rio.",A.ckl,A.c9t,y.o,A.cLI,A.chz,A.cf5,A.cNF,A.cV8],x.M)
A.bYy=w(["pe\xe7as defeituosas na f\xe1brica","a\xe7\xe3o primeiro l\xe1 fora","litispend\xeancia afastada"],x.s)
A.c5n=w(["O fornecedor entrega pe\xe7as defeituosas","Ele processa Ricardo no pa\xeds dele","Ricardo entra com a a\xe7\xe3o no Brasil","O juiz brasileiro conhece da causa"],x.s)
A.c2s=w(["Alega\xe7\xe3o","Resposta do art. 24"],x.s)
A.ceh=w(["J\xe1 tem processo l\xe1 fora","N\xe3o induz litispend\xeancia aqui"],x.s)
A.c9H=w(["Mesma causa n\xe3o pode andar","N\xe3o obsta o juiz brasileiro"],x.s)
A.bZY=w(["Sem tratado em contr\xe1rio","Processo daqui segue"],x.s)
A.cMQ=w([A.ceh,A.c9H,A.bZY],x.E)
A.cVg=new B.a_(A.bV,["No caso do Ricardo",A.c2s,A.cMQ],x.M)
A.cRC=new B.a_(A.ew,["Ricardo importa pe\xe7as para a f\xe1brica dele em Campinas e assinou contrato com um fornecedor estrangeiro, que entregou pe\xe7as defeituosas e ainda cobrou o pre\xe7o cheio. O fornecedor entrou primeiro com a\xe7\xe3o no tribunal do pa\xeds dele cobrando a fatura. Ricardo, que teve a linha de produ\xe7\xe3o parada por causa das pe\xe7as, entrou com a\xe7\xe3o no Brasil pedindo indeniza\xe7\xe3o e a declara\xe7\xe3o de que n\xe3o devia o valor cobrado. O fornecedor alegou litispend\xeancia, dizendo que a causa j\xe1 estava l\xe1 fora. O juiz brasileiro afastou a alega\xe7\xe3o: a\xe7\xe3o perante tribunal estrangeiro n\xe3o induz litispend\xeancia nem obsta o conhecimento da mesma causa e das conexas aqui, sem tratado em contr\xe1rio entre os pa\xedses, e o processo de Ricardo seguiu no Brasil.","Ricardo processa aqui mesmo com a\xe7\xe3o l\xe1 fora",A.bYy,A.c5n,A.cVg],x.M)
A.ck4=w(["Pergunta: a\xe7\xe3o em tribunal estrangeiro induz litispend\xeancia no Brasil? Resposta: n\xe3o. O art. 24 diz expressamente que n\xe3o induz.","Pergunta: processo l\xe1 fora impede o juiz brasileiro de conhecer da mesma causa? Resposta: n\xe3o obsta, nem da mesma causa nem das conexas.","Pergunta: tratado internacional pode mudar essa regra? Resposta: sim. Ficam ressalvadas as disposi\xe7\xf5es em contr\xe1rio de tratados e acordos bilaterais em vigor.","Pergunta: causa pendente no Brasil impede homologar senten\xe7a estrangeira? Resposta: n\xe3o impede, quando a homologa\xe7\xe3o \xe9 exigida para produzir efeitos no Brasil.","Pergunta: litispend\xeancia entre dois processos brasileiros segue a mesma regra do art. 24? Resposta: n\xe3o. O artigo trata de tribunal estrangeiro, dentro do Brasil a litispend\xeancia tem regra pr\xf3pria."],x.s)
A.cXG=new B.a_(A.dV,["Processo l\xe1 fora n\xe3o trava o processo no Brasil","A a\xe7\xe3o proposta perante tribunal estrangeiro n\xe3o induz litispend\xeancia e n\xe3o obsta a que a autoridade judici\xe1ria brasileira conhe\xe7a da mesma causa e das conexas, ressalvados tratados internacionais e acordos bilaterais em vigor no Brasil.","Litispend\xeancia \xe9 a mesma causa j\xe1 pendente em outro ju\xedzo, que normalmente trava a segunda a\xe7\xe3o. Com tribunal estrangeiro, a regra muda: o processo l\xe1 fora n\xe3o induz litispend\xeancia aqui e n\xe3o impede o juiz brasileiro de conhecer da mesma causa e das que lhe s\xe3o conexas. A ressalva s\xe3o os tratados internacionais e acordos bilaterais em vigor no Brasil que digam o contr\xe1rio. E a pend\xeancia de causa no Brasil n\xe3o impede a homologa\xe7\xe3o de senten\xe7a estrangeira quando ela for exigida para produzir efeitos aqui.",A.cQS,A.cRC,A.ck4,"metodo_leigo_cpc_lote_021_024_2026_12_20"],x.M)
A.czd=w(["Fins sociais e bem comum: a decis\xe3o olha al\xe9m da briga dos dois lados e considera o efeito dela na sociedade, sem premiar abuso nem criar injusti\xe7a coletiva.","Dignidade da pessoa humana: nenhuma decis\xe3o pode esmagar a pessoa, tirando o m\xednimo para viver com dignidade, como moradia, alimenta\xe7\xe3o e sal\xe1rio de subsist\xeancia.","Proporcionalidade: a medida do juiz precisa caber no tamanho do problema, nem fraca a ponto de n\xe3o resolver, nem pesada a ponto de punir al\xe9m do necess\xe1rio.","Razoabilidade: bom senso no caso concreto, evitando decis\xe3o absurda que a letra fria produziria sem olhar as circunst\xe2ncias reais.","Legalidade: o juiz continua preso \xe0 lei. Fins sociais e dignidade orientam a aplica\xe7\xe3o da lei, n\xe3o substituem a lei pela vontade do juiz.","Publicidade e efici\xeancia: decis\xe3o \xe0s claras, fundamentada e acess\xedvel \xe0s partes, com o processo andando sem desperd\xedcio de tempo, dinheiro e atos in\xfateis."],x.s)
A.c5y=w(["Art. 8\xba. Ao aplicar o ordenamento jur\xeddico, o juiz atender\xe1 aos fins sociais e \xe0s exig\xeancias do bem comum, resguardando e promovendo a dignidade da pessoa humana e observando a proporcionalidade, a razoabilidade, a legalidade, a publicidade e a efici\xeancia."],x.s)
A.cyo=w(["ordenamento jur\xeddico: o conjunto das leis e normas do pa\xeds, que o juiz aplica ao caso concreto.","fins sociais e bem comum: o efeito da decis\xe3o na sociedade e no interesse de todos, al\xe9m do interesse dos dois lados da briga.","dignidade da pessoa humana: o valor que impede a pessoa de ser tratada como coisa e protege o m\xednimo para uma vida digna.","proporcionalidade: equil\xedbrio entre a medida adotada e o problema, sem excesso e sem falta.","razoabilidade: bom senso aplicado ao caso concreto, fugindo da decis\xe3o absurda.","legalidade, publicidade e efici\xeancia: decidir conforme a lei, \xe0s claras e sem desperd\xedcio de tempo e de recursos."],x.s)
A.c7o=w(["Fins sociais da lei aplicada.","Exig\xeancias do bem comum.","Efeito da decis\xe3o al\xe9m dos dois lados."],x.s)
A.cUo=new B.a_(A.ex,[A.c7o,"A briga \xe9 de dois, o efeito \xe9 de todos.","Olhar amplo"],x.M)
A.cuv=w(["Dignidade resguardada e promovida.","M\xednimo para viver protegido.","Medida proporcional e razo\xe1vel."],x.s)
A.cUi=new B.a_(A.ex,[A.cuv,"Ningu\xe9m vira n\xfamero no processo.","Pessoa no centro"],x.M)
A.chi=w(["Legalidade: preso \xe0 lei, sem inventar regra.","Publicidade: decis\xe3o \xe0s claras e fundamentada.","Efici\xeancia: sem desperd\xedcio de tempo e atos."],x.s)
A.cUn=new B.a_(A.ex,[A.chi,"Justi\xe7a humana, mas dentro da lei.","Jeito de decidir"],x.M)
A.cpV=w([A.cUo,A.cUi,A.cUn],x.J)
A.cpz=w(["fins sociais e bem comum","dignidade da pessoa","medida proporcional"],x.s)
A.cA9=w(["O juiz aplica a lei ao caso concreto","Olha o efeito na vida da pessoa","Escolhe medida proporcional e razo\xe1vel","Decide \xe0s claras, sem desperd\xedcio"],x.s)
A.c20=w(["Cuidado","O que manda"],x.s)
A.cda=w(["Dignidade","Proteger o m\xednimo para viver"],x.s)
A.cAn=w(["Proporcionalidade","Medida do tamanho do problema"],x.s)
A.ci_=w(["Legalidade","Decidir dentro da lei, sem inventar"],x.s)
A.cxk=w([A.cda,A.cAn,A.ci_],x.E)
A.cUO=new B.a_(A.bV,["Os cuidados do juiz",A.c20,A.cxk],x.M)
A.cQF=new B.a_(A.fw,["Entenda o art. 8: fins sociais, dignidade e os cinco cuidados do juiz","O juiz aplica o ordenamento jur\xeddico atendendo aos fins sociais e ao bem comum, promovendo a dignidade da pessoa humana, com proporcionalidade, razoabilidade, legalidade, publicidade e efici\xeancia.",A.czd,A.c5y,y.d,A.cyo,A.cpV,A.cpz,A.cA9,A.cUO],x.M)
A.ccZ=w(["d\xedvida de R$ 22.000","desconto limitado","aluguel e mercado preservados"],x.s)
A.c1f=w(["Andr\xe9 deve R$ 22.000 e fica sem o carro","A financeira pede bloqueio de toda a renda","O juiz limita o desconto mensal","A d\xedvida \xe9 paga sem tirar moradia e comida"],x.s)
A.cdg=w(["Parte","Resultado"],x.s)
A.c4F=w(["Financeira","Recebe m\xeas a m\xeas at\xe9 quitar"],x.s)
A.cgj=w(["Andr\xe9","Continua trabalhando e pagando"],x.s)
A.cMN=w(["Filha de seis anos","Moradia e alimenta\xe7\xe3o preservadas"],x.s)
A.cdu=w([A.c4F,A.cgj,A.cMN],x.E)
A.cV9=new B.a_(A.bV,["No caso do Andr\xe9",A.cdg,A.cdu],x.M)
A.cRP=new B.a_(A.ew,["Andr\xe9, motorista de aplicativo, devia R$ 22.000 a uma financeira e n\xe3o conseguiu pagar depois que o carro ficou dois meses na oficina. A financeira pediu o bloqueio de todo o dinheiro que ca\xeda na conta dele, inclusive o valor do trabalho do m\xeas, que pagava o aluguel da casa onde Andr\xe9 mora com a filha de seis anos e a compra do mercado. O juiz reconheceu a d\xedvida e manteve a cobran\xe7a, mas limitou o desconto mensal a uma parte da renda de Andr\xe9, preservando o valor necess\xe1rio para moradia e alimenta\xe7\xe3o da fam\xedlia, e explicou os motivos na decis\xe3o p\xfablica do processo. A financeira continuou recebendo, m\xeas a m\xeas, at\xe9 quitar o d\xe9bito, e Andr\xe9 continuou trabalhando e sustentando a filha. O juiz aplicou a lei da cobran\xe7a sem esmagar a dignidade de Andr\xe9, com medida proporcional ao problema e eficiente para os dois lados.","O sal\xe1rio de Andr\xe9 n\xe3o some inteiro na d\xedvida",A.ccZ,A.c1f,A.cV9],x.M)
A.bXA=w(["Pergunta: o art. 8 permite ao juiz decidir contra a lei em nome do bem comum? Resposta: n\xe3o. A legalidade est\xe1 na lista do pr\xf3prio artigo. Fins sociais e dignidade orientam a aplica\xe7\xe3o da lei, n\xe3o autorizam ignor\xe1-la.","Pergunta: proporcionalidade e razoabilidade s\xe3o a mesma coisa? Resposta: s\xe3o primas, n\xe3o g\xeameas. Proporcionalidade mede o tamanho da medida diante do problema, razoabilidade \xe9 o bom senso no caso concreto.","Pergunta: proteger a dignidade do devedor significa apagar a d\xedvida? Resposta: n\xe3o. A cobran\xe7a continua, mas sem tirar o m\xednimo para a pessoa viver, como moradia, alimenta\xe7\xe3o e sal\xe1rio de subsist\xeancia.","Pergunta: publicidade no art. 8 \xe9 o juiz divulgar o processo na imprensa? Resposta: n\xe3o. \xc9 decidir \xe0s claras, com fundamenta\xe7\xe3o acess\xedvel \xe0s partes, ressalvados os casos de segredo de justi\xe7a previstos em lei.","Pergunta: efici\xeancia \xe9 decidir r\xe1pido de qualquer jeito? Resposta: n\xe3o. \xc9 resolver sem desperd\xedcio de tempo e de atos, mantendo defesa, contradit\xf3rio e qualidade da decis\xe3o."],x.s)
A.cXH=new B.a_(A.dV,["O juiz decide olhando a vida real, sem sair da lei","Ao aplicar a lei, o juiz deve buscar os fins sociais e o bem comum, proteger e promover a dignidade da pessoa humana e observar proporcionalidade, razoabilidade, legalidade, publicidade e efici\xeancia.","Isso n\xe3o autoriza o juiz a decidir pelo cora\xe7\xe3o ou inventar regra pr\xf3pria. A legalidade continua mandando: a decis\xe3o nasce da lei. O art. 8 manda olhar o efeito da decis\xe3o na vida das pessoas e na sociedade, escolher a medida proporcional ao problema, agir com bom senso, decidir \xe0s claras e sem desperd\xedcio de tempo e de recursos. \xc9 o equil\xedbrio entre a letra da lei e a consequ\xeancia humana da decis\xe3o.",A.cQF,A.cRP,A.bXA,"metodo_leigo_cpc_lote_005_008_2026_12_20"],x.M)
A.d3O={cf88:0,cf:1,"cf88-adct":2}
A.ajH=new B.a_(A.d3O,["cf88","cf88","cf88-adct"],x.l)
A.d4D={eca:0,"estatuto-eca":1,eca_estatuto_crianca_adolescente:2,ei:3,"estatuto-idoso":4,ei_estatuto_idoso:5,eoab:6,"estatuto-oab":7,eoab_estatuto_oab:8,ec:9,"estatuto-cidade":10,ec_estatuto_cidade:11,ed:12,"estatuto-desarmamento":13,ed_estatuto_desarmamento:14,epd:15,"estatuto-pessoa-deficiencia":16,epd_estatuto_pessoa_deficiencia:17,eir:18,"estatuto-igualdade-racial":19,eir_estatuto_igualdade_racial:20,ej:21,"estatuto-juventude":22,ej_estatuto_juventude:23,emet:24,"estatuto-metropole":25,emet_estatuto_metropole:26,em:27,"estatuto-militares":28,em_estatuto_militares:29,eind:30,"estatuto-indio":31,eind_estatuto_indio:32,eref:33,"estatuto-refugiado":34,eref_estatuto_refugiado:35,eterra:36,"estatuto-terra":37,eterra_estatuto_terra:38,et:39,"estatuto-torcedor":40,et_estatuto_torcedor:41,epc:42,"estatuto-cancer":43,"estatuto-pessoa-cancer":44,epc_estatuto_pessoa_cancer:45,eme:46,"estatuto-mpe":47,"estatuto-microempresa":48,eme_estatuto_microempresa:49,"lc-simples-nacional":50,l8112:51,"lei-servidor":52}
A.cYp=new B.a_(A.d4D,["estatuto-eca","estatuto-eca","estatuto-eca","estatuto-idoso","estatuto-idoso","estatuto-idoso","estatuto-oab","estatuto-oab","estatuto-oab","estatuto-cidade","estatuto-cidade","estatuto-cidade","estatuto-desarmamento","estatuto-desarmamento","estatuto-desarmamento","estatuto-pessoa-deficiencia","estatuto-pessoa-deficiencia","estatuto-pessoa-deficiencia","estatuto-igualdade-racial","estatuto-igualdade-racial","estatuto-igualdade-racial","estatuto-juventude","estatuto-juventude","estatuto-juventude","estatuto-metropole","estatuto-metropole","estatuto-metropole","estatuto-militares","estatuto-militares","estatuto-militares","estatuto-indio","estatuto-indio","estatuto-indio","estatuto-refugiado","estatuto-refugiado","estatuto-refugiado","estatuto-terra","estatuto-terra","estatuto-terra","estatuto-torcedor","estatuto-torcedor","estatuto-torcedor","estatuto-cancer","estatuto-cancer","estatuto-cancer","estatuto-cancer","estatuto-mpe","estatuto-mpe","estatuto-mpe","estatuto-mpe","estatuto-mpe","lei-servidor","lei-servidor"],x.l)
A.d92=new B.v(11.75,3.75)
A.d9c=new B.v(0,0.025)
A.ayi=new D.aTl(null)
A.aNY=new B.cP(C.x,null,null,A.ayi,null)
A.dau=new B.B(C.iL,A.aNY,null)
A.ehY=new B.D("Buscando tr\xeas videoaulas deste tema...",null,C.SP,C.K,null,null,null,null,null,null,null)
A.dSy=new B.o(!0,C.c9,null,null,null,null,13.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.efv=new B.D("A primeira busca pode levar alguns segundos.",null,A.dSy,C.K,null,null,null,null,null,null,null)
A.cNO=w([C.tE,G.bH,A.ehY,C.al,A.efv],x.p)
A.aW2=new B.e8(C.C,C.d,C.e,C.j,null,C.i,null,0,A.cNO,null)
A.daM=new B.B(BC.Zd,A.aW2,null)
A.bre=new B.a3(Bm.uv,6,C.c4,null,null,null)
A.daT=new B.B(M.nd,A.bre,null)
A.d1v=new Bv.CF(C.an,"Ouvindo o grifo por voz",null)
A.daZ=new B.B(C.bY,A.d1v,null)
A.bpZ=new B.a3(Bt.qD,20,C.c4,null,null,null)
A.dbR=new B.B(Bz.L5,A.bpZ,null)
A.b0Z=new B.O(10,18,10,0)
A.dbY=new B.B(A.b0Z,A.ayi,null)
A.e1G=new B.o(!0,C.o,null,null,null,null,11,C.a_,null,null,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e89=new B.D("Ouvir",null,A.e1G,null,null,null,null,null,null,null,null)
A.do4=new B.dw(null,null,null,0,null,null,A.e89,null)
A.dp5=new D.hj("Liga\xe7\xf5es diretas","Territorialidade, lugar do crime e pena cumprida","O art. 5\xba \xe9 a regra geral da territorialidade, crime no Brasil sob lei brasileira. O art. 6\xba diz onde o crime se considera praticado. O art. 8\xba manda atenuar ou computar a pena j\xe1 cumprida no estrangeiro pelo mesmo crime.",C.u,Al.Db,C.u,null,C.u)
A.dAP=new B.ae(11,5,22,19)
A.dAQ=new B.ae(11,9,17,15)
A.dBD=new D.Dh(A.l7,null)
A.aEK=new B.az(W.vG,W.vG,C.ay,C.ay)
A.dCx=new B.bh(A.aEK,C.z)
A.btX=new B.a3(AM.hj,16,C.f,null,null,null)
A.e3r=new B.o(!0,C.f,null,null,null,null,13,C.aI,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.ej3=new B.D("Ver no Planalto",null,A.e3r,null,null,null,null,null,null,null,null)
A.cKl=w([A.btX,C.Q,A.ej3],x.p)
A.dDC=new B.aV(C.G,C.d,C.J,C.j,null,C.i,null,0,A.cKl,null)
A.bqT=new B.a3(C.kU,22,C.bs,null,null,null)
A.eeN=new B.D("Um exemplo para testar se entendeu",null,AK.SY,null,null,null,null,null,null,null,null)
A.b65=new B.aN(1,C.P,A.eeN,null)
A.c2M=w([A.bqT,C.Q,A.b65],x.p)
A.dDF=new B.aV(C.G,C.d,C.e,C.j,null,C.i,null,0,A.c2M,null)
A.bqK=new B.a3(C.dv,20,C.bU,null,null,null)
A.e1Y=new B.o(!0,C.bU,null,null,null,null,14.5,C.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.eje=new B.D("Assistir agora",null,A.e1Y,null,null,null,null,null,null,null,null)
A.cJT=w([A.bqK,C.j7,A.eje],x.p)
A.dDL=new B.aV(C.G,C.d,C.e,C.j,null,C.i,null,0,A.cJT,null)
A.d4L={CP:0,CC:1,CPP:2,CLT:3,CDC:4,CTN:5,CTB:6,CE:7,CPM:8,CPPM:9,CCOM:10,CFLOR:11,CMIN:12,CAGUA:13,CTEL:14,CF88:15}
A.dFw=new B.c9(A.d4L,16,x.P)
A.d2U={Ideia:0,Entenda:1,Exemplo:2,Pegadinhas:3}
A.dFy=new B.c9(A.d2U,4,x.P)
A.d32={a:0,ao:1,aos:2,as:3,com:4,da:5,das:6,de:7,do:8,dos:9,e:10,em:11,na:12,nas:13,no:14,nos:15,o:16,os:17,para:18,pela:19,pelas:20,pelo:21,pelos:22,por:23,que:24,se:25,um:26,uma:27,art:28,artigo:29,lei:30,codigo:31,direito:32,videoaula:33,aula:34}
A.dFW=new B.c9(A.d32,35,x.P)
A.d3x={cp:0,cc:1,cpc:2,eoab:3,ei:4}
A.dGJ=new B.c9(A.d3x,5,x.P)
A.d2L={Entenda:0,Exemplo:1}
A.dGK=new B.c9(A.d2L,2,x.P)
A.dIZ=new B.ac(44,44,null,null)
A.aOR=new B.ht(2.4,null,null,null,null,C.o,null,null,null,null)
A.dJp=new B.ac(22,22,A.aOR,null)
A.eet=new B.D("T",null,C.atr,null,null,null,null,null,null,null,null)
A.aOn=new B.cP(C.x,null,null,A.eet,null)
A.dJt=new B.ac(44,44,A.aOn,null)
A.f6I=new B.F("rodape-artigo-oculto",x.O)
A.dJw=new B.ac(0,0,null,A.f6I)
A.but=new B.a3(C.cN,22,C.f,null,null,null)
A.dJR=new B.ac(44,44,A.but,null)
A.dNh=new B.YL(1,"sentences")
A.at2=new B.bl(" \u2014 ",null,null,C.a6,null,null,null,null,null,null,null)
A.RY=new B.o(!0,C.q0,null,null,null,null,12,C.a_,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dPk=new B.o(!0,C.f,null,null,null,null,14,C.a_,null,null,null,null,1.05,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dPl=new B.o(!0,null,null,null,null,null,17,null,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dPR=new B.o(!0,C.o,null,null,null,null,20,C.a4,null,0.4,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dPY=new B.o(!0,C.jY,null,null,null,null,14.5,null,null,null,null,null,1.48,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dQb=new B.o(!0,C.f,null,null,null,null,16,C.a_,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dQo=new B.o(!0,C.f,null,null,null,null,15,C.a_,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dQE=new B.o(!0,C.f,null,null,null,null,12.5,C.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dRm=new B.o(!0,C.f,null,null,null,null,19,C.a_,null,null,null,null,1.38,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dRq=new B.o(!0,C.f,null,null,null,null,19,C.a_,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dRw=new B.o(!0,C.f,null,"PlusJakartaSans",null,null,30,C.I,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dRB=new B.o(!0,C.oj,null,null,null,null,13,C.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.att=new B.o(!0,E.kI,null,null,null,null,15.5,C.a9,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dSn=new B.o(!0,C.c4,null,null,null,null,12.5,C.aI,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dSM=new B.o(!0,C.f,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dT_=new B.o(!0,C.f,null,null,null,null,26,C.F,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dTd=new B.o(!0,A.BE,null,null,null,null,11.5,C.aI,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dTk=new B.o(!0,C.bo,null,null,null,null,16,C.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dTq=new B.o(!0,C.f,null,null,null,null,15,C.a_,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dUi=new B.o(!0,A.K7,null,null,null,null,27,C.a_,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dUB=new B.o(!0,C.f,null,null,null,null,16,C.a_,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dUN=new B.o(!0,Ao.oa,null,null,null,null,12,C.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dVS=new B.o(!0,C.f,null,null,null,null,28,C.a_,null,null,null,null,1.08,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dVY=new B.o(!0,C.bU,null,null,null,null,13,C.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dWe=new B.o(!0,C.jY,null,null,null,null,15.5,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dWw=new B.o(!0,A.Bo,null,null,null,null,13,C.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dWI=new B.o(!0,A.Bo,null,null,null,null,12,C.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dWQ=new B.o(!0,C.a8,null,null,null,null,14,C.aI,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dXv=new B.o(!0,C.i5,null,null,null,null,14.5,C.a_,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.aTy=new B.C(1,0.3411764705882353,0.3254901960784314,0.3058823529411765,C.p)
A.dYl=new B.o(!0,A.aTy,null,null,null,null,16,null,null,null,null,null,1.52,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.SK=new B.o(!0,C.f,null,null,null,null,23,C.a_,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dZj=new B.o(!0,C.f,null,null,null,null,18,C.I,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.auF=new B.o(!0,C.f,null,null,null,null,16.5,C.a_,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dZT=new B.o(!0,C.jY,null,null,null,null,16,C.a_,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.auM=new B.o(!0,C.f,null,null,null,null,17,C.a_,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e_G=new B.o(!0,C.iG,null,null,null,null,13,C.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e0C=new B.o(!0,C.f,null,null,null,null,18,C.a_,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e0G=new B.o(!0,C.c9,null,null,null,null,13.5,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.av3=new B.o(!0,C.f,null,null,null,null,11,C.a_,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.SR=new B.o(!0,C.bU,null,"Barlow",null,null,null,C.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e1n=new B.o(!0,C.f,null,null,null,null,15,C.I,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e1q=new B.o(!0,C.c9,null,null,null,null,13,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e2d=new B.o(!0,C.o,null,null,null,null,20,C.a4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e34=new B.o(!0,C.f,null,null,null,null,16.5,C.a_,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e38=new B.o(!0,A.K7,null,null,null,null,19,C.a_,null,null,null,null,1.42,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e39=new B.o(!0,C.aE,null,null,null,null,12.5,C.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e3a=new B.o(!0,A.Xq,null,null,null,null,10.5,C.I,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e5t=new B.D("PERGUNTAS E PISTAS",null,A.auS,null,null,null,null,null,null,null,null)
A.dRM=new B.o(!0,C.f,null,null,null,null,26,C.a_,null,null,null,null,1.05,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e5M=new B.D("Resumo",null,A.dRM,null,null,null,null,null,null,null,null)
A.au7=new B.o(!0,C.eG,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e5Q=new B.D("Apagar anota\xe7\xe3o",null,A.au7,null,null,null,null,null,null,null,null)
A.avs=new B.D("Sua anota\xe7\xe3o",null,A0.dL,null,null,null,null,null,null,null,null)
A.e7O=new B.D("Cor do grifo",null,A0.dL,null,null,null,null,null,null,null,null)
A.e7T=new B.D("Praticar",null,Af.rY,null,null,null,null,null,null,null,null)
A.e3z=new B.o(!0,C.oj,null,null,null,null,11,C.a_,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e7W=new B.D("RESUMO CONCEITUAL",null,A.e3z,null,null,null,null,null,null,null,null)
A.e84=new B.D("Escutar p\xedlula do artigo",null,null,null,null,null,null,null,null,null,null)
A.e8E=new B.D("Remover",null,null,null,null,null,null,null,null,null,null)
A.dTv=new B.o(!0,C.bo,null,null,null,null,15,C.a_,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e8Y=new B.D("Feche a tela e explique em voz alta, sem ler. Se travar numa parte, volte s\xf3 nela. \xc9 ali que o estudo precisa continuar.",null,A.dTv,null,null,null,null,null,null,null,null)
A.ea8=new B.D("Tags",null,A0.dL,null,null,null,null,null,null,null,null)
A.dXG=new B.o(!0,C.aE,null,null,null,null,11,C.a_,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.ebd=new B.D("RESUMO DO RODAP\xc9",null,A.dXG,null,null,null,null,null,null,null,null)
A.dZW=new B.o(!0,C.f,null,null,null,null,11,C.a_,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.ecg=new B.D("M\xc9TODO FEYNMAN",null,A.dZW,null,null,null,null,null,null,null,null)
A.edr=new B.D("Anota\xe7\xe3o do artigo",null,Ae.lo,null,null,null,null,null,null,null,null)
A.dQX=new B.o(!0,C.c9,null,null,null,null,15,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.edP=new B.D("Tr\xeas videoaulas sobre este tema. Escolha a que combina com o seu jeito de estudar.",null,A.dQX,null,null,null,null,null,null,null,null)
A.eee=new B.D("Videoaula",null,C.eA,null,null,null,null,null,null,null,null)
A.eel=new B.D("Grifar",null,Ae.lo,null,null,null,null,null,null,null,null)
A.eeD=new B.D("Apagar todos",null,A.au7,null,null,null,null,null,null,null,null)
A.ef4=new B.D("M\xc9TODO CORNELL",null,A.av3,null,null,null,null,null,null,null,null)
A.egQ=new B.D("Onde a banca tenta confundir",null,A.SK,null,null,null,null,null,null,null,null)
A.eir=new B.D("A cena do caso, antes da decis\xe3o.",null,AI.aus,null,null,null,null,null,null,null,null)
A.dUl=new B.o(!0,C.f,null,null,null,null,18,C.a_,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.ej_=new B.D("\xd7",null,A.dUl,null,null,null,null,null,null,null,null)
A.dZa=new B.o(!0,E.kI,null,null,null,null,15.5,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.ejI=new B.D("As trocas mais comuns em prova, guardadas s\xf3 nesta aba, sem repetir o Entenda.",null,A.dZa,null,null,null,null,null,null,null,null)
A.ejK=new B.D("Fun\xe7\xf5es",null,Af.rY,null,null,null,null,null,null,null,null)
A.aw2=new D.YZ(0,"conceitual")
A.ekn=new D.YZ(1,"feynman")
A.eko=new D.YZ(2,"cornell")
A.f03=new B.F("remover-grifo-gaveta",x.O)
A.f06=new B.F("campo-anotacao-grifo",x.O)
A.f0I=new B.F("ideia-conteudo-estudo-tabela",x.O)
A.f12=new B.F("resumo-artigo-cornell",x.O)
A.f14=new B.F("ideia-brilho-painel-inicio",x.O)
A.f1f=new B.F("ideia-card-unico-vermelho",x.O)
A.f1l=new B.F("ideia-brilho-painel-inicio-art7",x.O)
A.f1m=new B.F("caneta-grifo-artigo",x.O)
A.f1q=new B.F("fonte-mais",x.O)
A.f1y=new B.F("menu-rodape-artigo",x.O)
A.f1z=new B.F("adicionar-tag-grifo",x.O)
A.f1D=new B.F("videoaula-artigo-tela",x.O)
A.f1T=new B.F("selo-grifar-quantidade",x.O)
A.f1W=new B.F("alternancia-partes-artigo",x.O)
A.f2_=new B.F("resumo-artigo-conceitual",x.O)
A.f2e=new B.F("salvar-grifo-gaveta",x.O)
A.f2u=new B.F("brasao-fixo-artigo",x.O)
A.f2N=new B.F("chavinha-grifo-pronto",x.O)
A.f2V=new B.F("interruptor-grifo-pronto",x.O)
A.f3n=new B.F("pegadinhas-piloto-cp-art1",x.O)
A.f3m=new B.F("pegadinhas-piloto-cp-art7",x.O)
A.f3u=new B.F("botao-fechar-artigo-flutuante",x.O)
A.f3y=new B.F("fechar-detalhe-grifo-pronto",x.O)
A.f3T=new B.F("videoaula-artigo-tentar-de-novo",x.O)
A.f4_=new B.F("campo-tag-grifo",x.O)
A.f4j=new B.F("funcoes-artigo-tela-toda",x.O)
A.f5f=new B.F("botao-fonte-artigo",x.O)
A.f5o=new B.F("ideia-card-unico-vermelho-art7",x.O)
A.f5B=new B.F("fonte-menos",x.O)
A.f5P=new B.F("pegadinhas-conteudo-estudo-tabela",x.O)
A.f6e=new B.F("termos-piloto-cp-art1",x.O)
A.f6d=new B.F("termos-piloto-cp-art7",x.O)
A.f6f=new B.F("gaveta-anotacao-grifo",x.O)
A.f6N=new B.F("lista-grifo-pronto",x.O)
A.f7_=new B.F("texto-artigo",x.O)
A.f73=new B.F("formula-vade-mecum-cp1a5",x.O)
A.f7h=new B.F("diferencas-piloto-cp-art1",x.O)
A.f7g=new B.F("diferencas-piloto-cp-art7",x.O)
A.f7i=new B.F("resumo-artigo-feynman",x.O)
A.f7w=new B.F("resumo-artigo-cornell-folha-branca",x.O)
A.a0Y=new B.ag(61296,"MaterialIcons",!1)
A.f9K=new D.ado(A.a0Y,"DIFEREN\xc7AS DO ARTIGO","Conceitos parecidos, separados","Cada comparativo mostra o crit\xe9rio que separa os dois lados e fecha com a conclus\xe3o curta.",null)
A.axn=new D.K_(A.a0Y,"DIFEREN\xc7AS DO ARTIGO","Parecidos, mas n\xe3o iguais","Compare pelo crit\xe9rio que separa cada par. \xc9 essa fronteira que a quest\xe3o costuma trocar.",null)
A.f9P=new D.K_(A.Do,"PEGADINHAS DO ARTIGO","Onde a banca tenta confundir","As trocas mais comuns em prova: anterioridade n\xe3o \xe9 impunidade, semelhan\xe7a n\xe3o \xe9 lei e lei favor\xe1vel n\xe3o \xe9 lei grave voltando no tempo.",null)
A.f9Q=new D.K_(Q.l0,"TERMOS DO ARTIGO","As palavras, sem juridiqu\xeas","Cada termo abaixo aparece no art. 7\xba ou \xe9 necess\xe1rio para entender quando a lei brasileira alcan\xe7a o crime cometido l\xe1 fora.",null)
A.f9R=new D.K_(Q.l0,"TERMOS DO ARTIGO","As palavras, sem juridiqu\xeas","Cada termo abaixo aparece no art. 1\xba ou \xe9 necess\xe1rio para entender a frase dele sem trocar o sentido.",null)
A.f9S=new D.K_(A.Do,"PEGADINHAS DO ARTIGO","Onde a banca tenta confundir","As trocas mais comuns em prova: tratar o inciso II como direto, esquecer uma condi\xe7\xe3o e ampliar hip\xf3tese que o texto fechou.",null)
A.bn1=new B.ag(985265,"MaterialIcons",!1)
A.ffo=new D.KC(A.bn1,"Onde a explica\xe7\xe3o costuma travar",C.an,null)
A.ffp=new D.KC(C.hK,"O conceito, parte por parte",C.cM,null)
A.ffq=new D.KC(Q.l0,"Palavras que sustentam o conceito",C.cM,null)
A.ffr=new D.KC(C.nm,"Agora conte em passos simples",C.an,null)
A.ffs=new D.KC(Am.oP,"N\xe3o confunda",C.an,null)})();(function staticFields(){$.dEk=B.I(x.N,B.H("Gi"))
$.dTm=B.I(x.N,B.H("a9<Gi?>"))
$.dF9=B.I(x.N,B.H("U<c,L<b9>>"))
$.dUk=B.ay(x.N)})()};
(a=>{a["X7S9oApihCmtL1wr6sv/dG6TQac="]=a.current})($__dart_deferred_initializers__);