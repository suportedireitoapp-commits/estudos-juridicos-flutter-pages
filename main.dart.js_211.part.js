((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,AO,I,E,AP,K,Al,AQ,Am,A8,An,AR,AS,AT,AU,Ao,O,A0,AV,AW,AX,U,Ap,B={
eLz(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l=null
switch(h.a){case 1:w=!0
break
case 0:w=!1
break
case 2:w=A.aF(A.eW("RGB conversion from rgbaFloat32 data is not implemented"))
break
default:w=l}v=e*f
u=122+v*4
t=new DataView(new ArrayBuffer(u))
t.setUint16(0,16973,!1)
t.setUint32(2,u,!0)
t.setUint32(10,122,!0)
t.setUint32(14,108,!0)
t.setUint32(18,e,!0)
t.setUint32(22,f,!0)
t.setUint16(26,1,!0)
t.setUint16(28,32,!0)
t.setUint32(30,3,!0)
t.setUint32(34,v,!0)
t.setUint32(38,e,!0)
t.setUint32(42,f,!0)
t.setUint32(46,0,!0)
t.setUint32(50,0,!0)
t.setUint32(54,w?16711680:255,!0)
t.setUint32(58,65280,!0)
t.setUint32(62,w?255:16711680,!0)
t.setUint32(66,4278190080,!0)
s=d.BYTES_PER_ELEMENT
r=A.im(0,l,D.m.jY(d.byteLength,s),l,l)*s
if(D.m.a4(r,4)!==0)A.aF(A.d1("The number of bytes to view must be a multiple of 4",l))
q=J.ekK(D.bn.gd4(d),d.byteOffset+0*s,D.m.ah(r,4))
for(p=f-1,o=122;p>=0;--p){n=p*g
for(m=0;m<e;++m){t.setUint32(o,q[n],!0)
o+=4;++n}}return A.zo(J.nz(D.eq.gd4(t)),!0,l,l)},
buE:function buE(d,e){this.a=d
this.b=e},
bjB:function bjB(d,e,f){var _=this
_.a=null
_.b=d
_.c=e
_.e=f},
dPE(d){var w,v,u,t,s,r,q,p,o=new B.b81(),n=d.h(0,"titulo")
n=D.b.q(A.n(n==null?"":n))
w=d.h(0,"ideia_central")
w=D.b.q(A.n(w==null?"":w))
v=d.h(0,"complemento")
v=D.b.q(A.n(v==null?"":v))
u=o.$1(d.h(0,"explicacao"))
t=o.$1(d.h(0,"exemplo"))
s=A.a([],x.s)
r=x.g.a(d.h(0,"pegadinhas"))
r=J.aj(r==null?D.da:r)
while(r.t()){q=r.gC(r)
if(D.b.q(A.n(q)).length!==0)s.push(D.b.q(A.n(q)))}r=d.h(0,"imagem_url")
if(r==null)r=d.h(0,"imagem")
r=A.nx(A.n(r==null?"":r))
p=d.h(0,"audio_url")
if(p==null)p=d.h(0,"audio")
A.nx(A.n(p==null?"":p))
return new B.HF(n,w,v,u,t,s,r)},
b82(d){var w,v,u,t,s
if(!x.f.b(d))return null
w=J.P(d)
v=B.Ab(w.h(d,"colunas"))
u=A.a([],x.E)
t=x.g.a(w.h(d,"linhas"))
t=J.aj(t==null?D.da:t)
while(t.t())u.push(B.Ab(t.gC(t)))
t=x.bm
s=A.G(new A.S(u,new B.b83(v),t),t.i("J.E"))
if(v.length===0||s.length===0)return null
w=w.h(d,"titulo")
return new B.bKm(D.b.q(A.n(w==null?"":w)),v,s)},
Ab(d){var w,v,u=A.a([],x.s)
x.g.a(d)
w=J.aj(d==null?D.da:d)
while(w.t()){v=w.gC(w)
if(D.b.q(A.n(v)).length!==0)u.push(D.b.q(A.n(v)))}return u},
ed4(d){var w=D.b.cI(D.b.cI(D.b.q(d),A.R("^exemplo\\s+(inventado|ficticio|fict\xedcio)\\s*:?\\s*",!1,!1,!1,!1),""),A.R("^exemplo\\s*:\\s*",!1,!1,!1,!1),"")
return D.b.q(w.length!==0?w[0].toUpperCase()+D.b.az(w,1):w)},
GF(d,e){var w,v=D.b.q(d)
v=A.a6(v.toLowerCase(),"artigo","")
v=A.a6(v,"art.","")
v=A.a6(v,"\xba","")
w=D.b.q(A.a6(v,"\xb0",""))
v=A.R("\\s+",!0,!1,!1,!1)
w=A.a6(w,v,"")
if(w.length===0)return""
if(e&&!D.b.O(w,"adct-"))return"adct-"+w
return w},
eLl(d,e){var w
if(D.b.q(d).toLowerCase()!=="cpc")return null
switch(B.GF(e,!1)){case"1":w=C.d_X
break
case"2":w=C.cZ8
break
case"3":w=C.d03
break
case"4":w=C.d01
break
case"5":w=C.d_Q
break
case"6":w=C.d_W
break
case"7":w=C.d02
break
case"8":w=C.d06
break
case"9":w=C.d0_
break
case"10":w=C.d_J
break
case"11":w=C.d_Z
break
case"12":w=C.d_Y
break
case"13":w=C.d_O
break
case"14":w=C.d_V
break
case"15":w=C.d_N
break
case"16":w=C.d_H
break
case"17":w=C.d_K
break
case"18":w=C.d_M
break
case"19":w=C.d04
break
case"20":w=C.d_T
break
case"21":w=C.d_S
break
case"22":w=C.d_P
break
case"23":w=C.d_I
break
case"24":w=C.d05
break
case"25":w=C.d_R
break
case"26":w=C.d_L
break
case"27":w=C.d_U
break
case"28":w=C.d00
break
default:w=null
break}if(w==null)return null
return B.dPE(A.bQ(w,x.N,x.z))},
dVi(d,e,f){var w=0,v=A.l(x.o),u,t,s,r,q,p
var $async$dVi=A.h(function(g,h){if(g===1)return A.i(h,v)
for(;;)switch(w){case 0:q=D.b.q(f).toLowerCase()
p=B.eLl(q,d)
if(p!=null){u=p
w=1
break}t=B.GF(d,e)
if(q.length===0||t.length===0){u=null
w=1
break}s=q+"|"+t
r=$.dTK.h(0,s)
if(r!=null){u=r
w=1
break}u=$.e8s.bm(0,s,new B.dF7(q,t,s))
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dVi,v)},
apK(d,e){return B.eDp(d,e)},
eDp(d,e){var w=0,v=A.l(x.o),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$apK=A.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:t=4
m=$.b_().b
m===$&&A.f()
l=m.gaM().e.a
if((l==null?null:l.r)==null){u=null
w=1
break}w=7
return A.b(m.a0("artigo_estudo_conteudo").iJ(0).a9("lei_slug",d).a9("artigo_numero",e).a9("ativo",!0).eE().aF(0,D.fa),$async$apK)
case 7:r=g
if(r==null){u=null
w=1
break}q=A.bQ(r,x.N,x.z)
p=B.dPE(q)
if(!p.gnE()){u=null
w=1
break}$.dTK.m(0,d+"|"+e,p)
w=8
return A.b(A.D7("artigo_estudo_conteudo/"+d+"/"+e,q),$async$apK)
case 8:u=p
w=1
break
t=2
w=6
break
case 4:t=3
j=s.pop()
o=A.a0(j)
n=A.ak(j)
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$apK,v)},
eJw(d,e){var w=D.b.q(d).toLowerCase(),v=B.GF(e,!1),u=w==="cp"
if(u&&v==="1")return A.nx(y.B)
if(u&&v==="2")return A.nx(y.f)
if(C.dLT.k(0,w)){u=A.R("^[0-9]+(?:-[a-z]+)*$",!0,!1,!1,!1)
u=u.b.test(v)}else u=!1
if(u)return A.nx("mapas/"+w+"/personagem-"+w+"-art-"+v+".jpg")
return""},
HF:function HF(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
b81:function b81(){},
b84:function b84(){},
b85:function b85(){},
b83:function b83(d){this.a=d},
dF7:function dF7(d,e,f){this.a=d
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
a4X:function a4X(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aLZ:function aLZ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aK2:function aK2(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
aKf:function aKf(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
aOx:function aOx(d,e,f){this.c=d
this.d=e
this.a=f},
csP:function csP(d){this.a=d},
eNX(d){var w
A:{if(1===d){w=y.B
break A}if(2===d){w=y.f
break A}if(d>=3&&d<=20){w="mapas/cp/personagem-cp-art-"+d+".jpg"
break A}w=""
break A}return w.length===0?"":A.nx(w)},
OF:function OF(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bjO:function bjO(d,e){this.a=d
this.b=e},
eJx(d){var w
switch(d){case 1:w=y.B
break
case 2:w=y.f
break
default:w="mapas/cp/personagem-cp-art-"+d+".jpg"
break}return A.nx(w)},
Oc(d,e,f,g,h,i,j,k,l,m,n,o,p,q){return new B.aw0(k,f,q,m,l,e,n,h,j,i,o,p,d,g,null)},
hv:function hv(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.f=h
_.r=i
_.w=j
_.x=k},
bKm:function bKm(d,e,f){this.a=d
this.b=e
this.c=f},
aeD:function aeD(d,e){this.c=d
this.a=e},
bUs:function bUs(){},
aw0:function aw0(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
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
bfi:function bfi(){},
bfj:function bfj(d){this.a=d},
bfg:function bfg(){},
bfh:function bfh(d){this.a=d},
aK7:function aK7(d){this.a=d},
aSA:function aSA(d){this.a=d},
bSj(d){var w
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
eyk(d){var w="rosa"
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
adO(d){var w
switch(d.a){case 0:w=D.bs
break
case 1:w=AL.qn
break
case 2:w=D.hI
break
case 3:w=D.os
break
case 4:w=AL.Cm
break
case 5:w=D.os
break
default:w=null}return w},
dQQ(d){var w
switch(d.a){case 0:w="Essencial"
break
case 1:w="Alta"
break
default:w=null}return w},
eds(d){var w=A.R("\\d+",!0,!1,!1,!1).br(d),v=w==null?null:w.b[0]
v=A.b7(v==null?"":v,null)
return v==null?0:v},
eeO(d,e){var w=B.eds(e),v=D.b.q(d).toUpperCase()
if(v==="CPC")return w>=1&&w<=1072&&w!==945
return C.dKC.k(0,v)&&w>=1},
eIu(d){var w
A:{if("termo-chave"===d){w=C.ct
break A}if("condi\xe7\xe3o"===d||"condicao"===d){w=C.ci
break A}if("exce\xe7\xe3o"===d||"excecao"===d){w=C.eQ
break A}if("efeito"===d){w=C.lO
break A}if("alcance"===d){w=C.es
break A}w=C.c2
break A}return w},
e8j(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=A.H(x.N,x.oJ)
for(w=new A.bt(e,A.N(e).i("bt<1,2>")).gS(0),v=x.ad,u=v.i("J.E"),t=x.f,s=x.n,r=x.j;w.t();){q=w.d
p=q.b
if(!r.b(p))continue
o=q.a
n=A.a([],s)
for(m=J.aj(p);m.t();){l=m.gC(m)
if(t.b(l)){k=J.P(l)
j=k.h(l,"termo")
j=A.n(j==null?"":j)
i=k.h(l,"tipo")
i=B.eIu(A.n(i==null?"":i))
h=A.n(k.h(l,"importancia"))==="essencial"?C.ar:C.bD
k=k.h(l,"anotacao")
n.push(new B.bc(j,i,h,A.n(k==null?"":k)))}}n=A.G(new A.S(n,new B.dxA(),v),u)
g.m(0,o,n)}if(g.a!==0)$.dUB.m(0,d,g)},
aqq(a6){var w=0,v=A.l(x.H),u=1,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$aqq=A.h(function(a7,a8){if(a7===1){t.push(a8)
w=u}for(;;)switch(w){case 0:a4=a6.length===0?C.cqL:A.a([D.b.q(a6).toLowerCase()],x.s)
j=a4.length,i=x.ea,h=x.j,g=x.N,f=x.z,e=x.f,d=0
case 2:if(!(d<a4.length)){w=4
break}r=a4[d]
if(J.aq(r)===0||$.dUB.V(0,r)){w=3
break}if(!$.e9t.E(0,r)){w=3
break}u=6
w=9
return A.b(A.D8("artigo_estudo_conteudo/grifo/"+A.n(r)),$async$aqq)
case 9:q=a8
if(e.b(q))B.e8j(r,A.bQ(q,g,f))
a0=$.b_().b
a0===$&&A.f()
a1=a0.gaM().e.a
if((a1==null?null:a1.r)==null){s=[3]
w=7
break}w=10
return A.b(a0.a0("artigo_estudo_conteudo").aD(0,"artigo_numero, grifo_pronto").a9("lei_slug",r).a9("ativo",!0).bB(5000).aF(0,D.bf),$async$aqq)
case 10:p=a8
o=A.H(g,f)
for(a0=J.dx(p,i),a1=A.N(a0),a0=new A.bi(a0,a0.gD(a0),a1.i("bi<b0.E>")),a1=a1.i("b0.E");a0.t();){a2=a0.d
n=a2==null?a1.a(a2):a2
m=J.w(n,"grifo_pronto")
if(h.b(m)&&J.cf(m))J.bo(o,A.n(J.w(n,"artigo_numero")),m)}w=o.a!==0?11:12
break
case 11:B.e8j(r,o)
w=13
return A.b(A.D7("artigo_estudo_conteudo/grifo/"+A.n(r),o),$async$aqq)
case 13:case 12:s.push(8)
w=7
break
case 6:u=5
a5=t.pop()
l=A.a0(a5)
k=A.ak(a5)
s.push(8)
w=7
break
case 5:s=[1]
case 7:u=1
$.e9t.H(0,r)
w=s.pop()
break
case 8:case 3:a4.length===j||(0,A.I)(a4),++d
w=2
break
case 4:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$aqq,v)},
eP3(d,e){var w,v,u,t,s
if(!B.eeO(d,e))return C.FI
w=B.eds(e)
v=D.b.q(d).toLowerCase()
u=$.dUB.h(0,v)
if(u==null)t=null
else{s=D.b.q(e)
s=A.a6(s.toLowerCase(),"art.","")
s=A.a6(s,"\xba","")
t=u.h(0,A.a6(s," ",""))}if(t!=null)return t
switch(v){case"cp":u=C.cY7.h(0,w)
if(u==null)u=C.FI
break
case"cpc":u=C.cTK.h(0,w)
if(u==null)u=C.FI
break
default:u=C.FI
break}return u},
eR5(d,e,a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=B.eP3(a0,e),f=J.P(g)
if(f.gad(g))return C.abX
w=S.Ua(a1,d)
v=x.s
u=A.a([],v)
for(t=w.length,s=0;s<w.length;w.length===t||(0,A.I)(w),++s)u.push(B.a3K(w[s].a))
r=A.a([],x.gA)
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
for(i=0;;){h=D.b.iR(u[j],q,i)
if(h<0)break
if(l===0){r.push(new B.I9(t,new B.kg(j,h,h+p,B.eyk(o),q,"pronto",n,A.a([B.bSj(o),B.dQQ(m)],v))))
k=!0
break}++l
i=h+p}++j}}return r},
aYP(d,e){var w=null,v=e.j(0.16),u=A.p(999),t=A.ah(e.j(0.55),1)
return A.r(w,A.d(d,w,w,w,w,w,A.ae(w,w,e,w,w,w,w,w,w,w,w,11.5,w,w,D.q,w,1.1,!0,w,w,w,w,w,w,w,w),w,w,w),D.h,w,w,new A.u(v,w,t,u,w,w,D.k),w,w,w,w,C.N2,w,w,w)},
eb9(d,e){var w=null
return A.dl(C.aW3,w,new B.dDf(e.a),w,d,!0,!0,!0,C.dHk,w,w,!1,!1,x.H)},
FI:function FI(d,e){this.a=d
this.b=e},
axb:function axb(d,e){this.a=d
this.b=e},
bc:function bc(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
I9:function I9(d,e){this.a=d
this.b=e},
dxA:function dxA(){},
axk:function axk(d,e,f){this.c=d
this.d=e
this.a=f},
axV:function axV(d,e,f){this.c=d
this.d=e
this.a=f},
blj:function blj(d,e){this.a=d
this.b=e},
dDf:function dDf(d){this.a=d},
dDe:function dDe(d){this.a=d},
qn:function qn(d,e,f){this.c=d
this.d=e
this.a=f},
bcG:function bcG(){},
Yw:function Yw(d,e){this.c=d
this.a=e},
aPE:function aPE(d,e){var _=this
_.d=$
_.cl$=d
_.au$=e
_.c=_.a=null},
cvy:function cvy(d){this.a=d},
apd:function apd(){},
e73(d,e,f,g,h,i,j,k){return new B.aMX(f,j,k,i,g,h,d,null)},
e6x(d,e,f){return new B.afq(d,f,e,null)},
atN:function atN(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aLY:function aLY(d,e,f){this.c=d
this.d=e
this.a=f},
aHl:function aHl(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.f=f
_.r=g
_.w=h
_.a=i},
agO:function agO(d,e,f){this.c=d
this.d=e
this.a=f},
aKe:function aKe(d,e,f){this.c=d
this.d=e
this.a=f},
aMX:function aMX(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.a=k},
aJl:function aJl(d,e,f){this.c=d
this.d=e
this.a=f},
aHZ:function aHZ(d,e,f){this.c=d
this.d=e
this.a=f},
afk:function afk(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
ahG:function ahG(d,e){this.c=d
this.a=e},
cfp:function cfp(d){this.a=d},
afq:function afq(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aK3:function aK3(d,e){this.c=d
this.a=e},
c3q:function c3q(){},
S0(d,e,f,g,h,i,j,k,l){return new B.aI_(g,h,l,j,f,k,i,e,d,null)},
lm(d,e,f,g,h){return new B.aHm(e,f,d,h,g,null)},
atL:function atL(d,e,f){this.c=d
this.d=e
this.a=f},
atM:function atM(d,e,f){this.c=d
this.d=e
this.a=f},
lo:function lo(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
aM0:function aM0(d,e){this.c=d
this.a=e},
agQ:function agQ(d,e){this.c=d
this.a=e},
aKh:function aKh(d,e){this.c=d
this.a=e},
an7:function an7(d,e){this.c=d
this.a=e},
aJn:function aJn(d,e){this.c=d
this.a=e},
aOz:function aOz(d,e){this.c=d
this.a=e},
aM_:function aM_(d,e){this.c=d
this.a=e},
afr:function afr(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
agP:function agP(d,e){this.c=d
this.a=e},
aKg:function aKg(d,e){this.c=d
this.a=e},
aOy:function aOy(d,e){this.c=d
this.a=e},
an6:function an6(d,e){this.c=d
this.a=e},
aJm:function aJm(d,e){this.c=d
this.a=e},
aI_:function aI_(d,e,f,g,h,i,j,k,l,m){var _=this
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
bZG:function bZG(d){this.a=d},
aia:function aia(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aWc:function aWc(d){this.a=d},
Lr:function Lr(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
SH:function SH(d,e){this.c=d
this.a=e},
cfw:function cfw(d){this.a=d},
aHm:function aHm(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
agF:function agF(d,e){this.c=d
this.a=e},
c3r:function c3r(){},
a_q:function a_q(d,e){this.a=d
this.b=e},
Ri:function Ri(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aUF:function aUF(d){var _=this
_.d=d
_.e=$
_.c=_.a=null},
doi:function doi(d){this.a=d},
doj:function doj(){},
doh:function doh(d,e){this.a=d
this.b=e},
dog:function dog(d,e){this.a=d
this.b=e},
aRF:function aRF(d,e,f){this.c=d
this.d=e
this.a=f},
aRH:function aRH(d,e,f){this.c=d
this.d=e
this.a=f},
aRG:function aRG(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
cyW:function cyW(d){this.a=d},
aMO:function aMO(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
M9:function M9(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aeX:function aeX(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
a0p:function a0p(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ebl(d){var w=new A.aa(A.a(d.split("\n"),x.s),new B.dEc(),x.gQ).bE(0,new B.dEd())
return!w.gad(0)&&w.cG(0,new B.dEe())},
e12(d){var w,v,u,t,s,r,q,p,o,n=d.h(0,"corNome"),m=A.n(n==null?"":n)
if(C.my.V(0,m))w=m
else{n=C.QP.gbW(C.QP)
w=n.eC(n,new B.bi9(d),new B.bia(d)).a}v=d.h(0,"tags")
u=A.a([],x.s)
t=new B.bib(u)
if(x.j.b(v))for(n=J.aj(v);n.t();)t.$1(n.gC(n))
else if(v!=null)t.$1(v)
n=A.c7(d.h(0,"lineIndex"))
n=n==null?null:D.l.a8(n)
if(n==null)n=0
s=A.c7(d.h(0,"startOffset"))
s=s==null?null:D.l.a8(s)
if(s==null)s=0
r=A.c7(d.h(0,"endOffset"))
r=r==null?null:D.l.a8(r)
if(r==null)r=0
q=d.h(0,"text")
q=A.n(q==null?"":q)
p=d.h(0,"origem")
p=A.n(p==null?"manual":p)
o=d.h(0,"anotacao")
if(o==null)o=d.h(0,"annotation")
if(o==null)o=d.h(0,"note")
return new B.kg(n,s,r,w,q,p,A.n(o==null?"":o),u)},
eIY(d,e){return BE.GP(D.C.j(0.58),!0,"Fechar anota\xe7\xe3o do grifo",d,new B.dDk(e),new B.dDl(),D.kn,x.pe)},
dBz(d){var w,v,u,t,s,r,q,p=new A.es(""),o=A.a([],x.t)
for(w=d.length,v=!0,u=0;u<w;++u){t=d[u].toLowerCase()
s=C.cTX.h(0,t)
t=s==null?t:s
if(t.length===0)continue
r=A.R("[a-z0-9]",!0,!1,!1,!1)
if(!r.b.test(t)){if(!v){p.a+=" "
o.push(u)
v=!0}continue}p.a+=t
o.push(u)
v=!1}w=p.a
q=w.charCodeAt(0)==0?w:w
if(D.b.cK(q," ")){q=D.b.Z(q,0,q.length-1)
o.pop()}return new A.aQg(o,q)},
eH7(d,e){var w,v,u,t,s,r,q,p=A.a([],x.db)
for(w=A.R("[a-z0-9]+",!0,!1,!1,!1).i_(0,d),w=new A.o4(w.a,w.b,w.c),v=x.F;w.t();){u=w.d
t=(u==null?v.a(u):u).b
s=t[0]
s.toString
r=t.index
q=e[r]
p.push(new A.aQE(e[r+t[0].length-1]+1,q,s))}return p},
eOQ(b0,b1,b2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8={},a9=S.Ua(b0,b2)
if(a9.length===0||D.b.q(b1).length===0)return C.dGq
w=x.s
v=A.a([],w)
for(u=a9.length,t=0;t<a9.length;a9.length===u||(0,A.I)(a9),++t)v.push(B.a3K(a9[t].a))
s=B.dBz(b1).b
a8.a=null
for(u=J.aj(C.my.gbX(C.my));u.t();){r=u.gC(u)
q=A.R("\\b"+r+"\\b",!0,!1,!1,!1)
if(q.b.test(s)){a8.a=r
u=A.R("\\b(?:de|em|na cor|com a cor)?\\s*"+r+"\\b",!0,!1,!1,!1)
p=A.a6(s,u," ")
s=p
break}}u=D.b.cI(s,A.R("^(por favor )?(grifa|grifar|grife|marca|marcar|marque|destaca|destacar|destaque|sublinha|sublinhar) (o |a |esse |essa |este |esta )?(trecho |texto |parte )?(que diz |que fala )?",!0,!1,!1,!1),"")
r=A.R("\\s+",!0,!1,!1,!1)
s=D.b.q(A.a6(u,r," "))
if(s.length===0)return new B.Ep(C.lw,a8.a)
o=new B.dKb(a8,v)
n=new B.dK9(v)
m=A.R("^(?:do|desde o|desde a) (?:inicio|comeco) ate (.+)$",!0,!1,!1,!1).br(s)
if(m!=null){u=m.b[1]
u.toString
l=n.$1(D.b.q(u))
if(l!=null){w=l.a
return new B.Ep(o.$4(0,0,w[3],w[0]),a8.a)}}k=A.R("^de (.+?) ate (.+)$",!0,!1,!1,!1).br(s)
if(k!=null){u=k.b
r=u[1]
r.toString
j=n.$1(D.b.q(r))
u=u[2]
u.toString
l=n.$1(D.b.q(u))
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
return new B.Ep(o.$4(v,w,u[3],u[0]),a8.a)}}h=n.$1(s)
if(h!=null){w=h.a
return new B.Ep(o.$4(w[2],w[1],w[3],w[0]),a8.a)}u=x.nn
g=A.G(new A.S(A.a(s.split(" "),w),new B.dKa(),u),u.i("J.E"))
for(f=-1,e=0,d=0,a0=0,a1=0;a1<v.length;++a1){a2=B.dBz(v[a1])
a3=B.eH7(a2.b,a2.a)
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
if(a0<3)if(!(a0>=2&&a7>=0.5))w=a0===1&&w===1&&D.c.gN(g).length>=5
else w=v
else w=v}else w=!1
if(w)return new B.Ep(o.$4(f,e,f,d),a8.a)
return new B.Ep(C.lw,a8.a)},
a3K(d){var w=Ac.dWX(d,D.bV)
return new A.aa(w,new B.dNO(),A.a3(w).i("aa<1,c>")).hO(0)},
e97(d){var w,v,u,t,s=new A.es("")
for(w=new A.abQ(d.toLowerCase());w.t();){v=w.d
if(v>=768&&v<=879)continue
u=A.f5(v)
t=C.cXS.h(0,u)
if(t==null)t=u
s.a+=t}w=s.a
t=A.R("\\s+",!0,!1,!1,!1)
return D.b.q(A.a6(w.charCodeAt(0)==0?w:w,t," "))},
ePD(a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=B.e97(a2),a0=d.length
if(a0===0)return C.PY
w=A.a([],x.oG)
v=S.Ua(a1,a3)
for(u=x.t,t=0;t<v.length;++t){s=B.a3K(v[t].a)
r=new A.es("")
q=A.a([],u)
p=A.a([],u)
for(o=new A.abQ(s),n=0;o.t();n=l){m=A.f5(o.d)
l=n+m.length
k=D.b.q(m).length===0?" ":B.e97(m)
j=k.length
if(j!==0){if(k===" "){i=r.a
i=i.length!==0&&D.b.cK(i.charCodeAt(0)==0?i:i," ")}else i=!1
if(!i){r.a+=k
for(h=0;h<j;++h){q.push(n)
p.push(l)}}}}o=r.a
g=o.charCodeAt(0)==0?o:o
for(o=g.length-a0,f=0;f<=o;){e=D.b.iR(g,d,f)
if(e<0)break
f=e+a0
w.push(new B.ayS(t,q[e],p[f-1]))}}return w},
dWY(a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=Ac.dWX(a0,a1),f=new A.aa(g,new B.dNu(),A.a3(g).i("aa<1,c>")).hO(0),e=A.a3(a2).i("S<1>"),d=A.G(new A.S(a2,new B.dNv(f),e),e.i("J.E"))
if(d.length===0)return g
w=A.a([],x.t)
for(e=g.length,v=0,u=0;u<g.length;g.length===e||(0,A.I)(g),++u){t=g[u].b
v+=(t==null?"":t).length
w.push(v)}s=new B.dNw(g)
r=new B.dNx()
e=f.length
t=A.dU([0,e],x.S)
t.v(0,w)
for(q=d.length,u=0;u<d.length;d.length===q||(0,A.I)(d),++u){p=d[u]
t.E(0,D.m.U(p.b,0,e))
t.E(0,D.m.U(p.c,0,e))}o=A.G(t,t.$ti.c)
D.c.ex(o)
n=A.a([],x.mH)
for(m=0;l=m+1,l<o.length;m=l){k=o[m]
j=o[l]
if(j<=k)continue
for(e=d.length,i=h,u=0;u<d.length;d.length===e||(0,A.I)(d),++u){p=d[u]
t=p.b
if(t>k||p.c<j)continue
q=!0
if(i!=null)if(!(r.$1(p)>r.$1(i)))t=J.A(r.$1(p),r.$1(i))&&p.c-t<i.c-i.b
else t=q
else t=q
if(t)i=p}e=D.b.Z(f,k,j)
if(i==null)t=h
else{t=C.my.h(0,i.d)
if(t==null)t=C.LF}t=s.$2(k,t)
n.push(new A.bm(e,h,h,D.a3,h,h,h,h,h,h,t))}return n},
eOJ(d,e,f,g,h){var w,v,u,t,s,r,q,p=S.Ua(d,f),o=p.length
if(o===0)return-1
if(o===1)return 0
o=h.length
if(o!==0){w=o-1
for(v=0;v<o;++v)if(g<h[v].a){w=v
break}u=(w+0.5)/o}else u=D.l.U(e,0,1)
o=A.a([],x.t)
for(t=p.length,s=0;s<p.length;p.length===t||(0,A.I)(p),++s)o.push(D.b.q(B.a3K(p[s].a)).length+8)
r=D.c.cg(o,0,new B.dJI())
for(t=p.length,q=0,v=0;v<t;++v){q+=o[v]
if(u<=q/r)return v}return t-1},
dEc:function dEc(){},
dEd:function dEd(){},
dEe:function dEe(){},
kg:function kg(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bi9:function bi9(d){this.a=d},
bia:function bia(d){this.a=d},
bib:function bib(d){this.a=d},
arw:function arw(d,e){this.a=d
this.b=e},
abG:function abG(d,e){this.a=d
this.b=e},
dDk:function dDk(d){this.a=d},
dDl:function dDl(){},
Op:function Op(d,e){this.c=d
this.a=e},
ahx:function ahx(d){var _=this
_.d=$
_.e=d
_.r=_.f=$
_.c=_.a=null},
cf0:function cf0(d){this.a=d},
cf1:function cf1(d,e){this.a=d
this.b=e},
cf5:function cf5(d){this.a=d},
cf6:function cf6(d,e){this.a=d
this.b=e},
cf4:function cf4(d,e){this.a=d
this.b=e},
cf7:function cf7(d,e){this.a=d
this.b=e},
cf3:function cf3(d,e){this.a=d
this.b=e},
cf2:function cf2(d){this.a=d},
cf8:function cf8(d){this.a=d},
cf9:function cf9(d){this.a=d},
cfa:function cfa(d,e){this.a=d
this.b=e},
cfb:function cfb(d,e){this.a=d
this.b=e},
cfc:function cfc(d){this.a=d},
cfd:function cfd(d,e){this.a=d
this.b=e},
Ep:function Ep(d,e){this.a=d
this.b=e},
dKb:function dKb(d,e){this.a=d
this.b=e},
dK9:function dK9(d){this.a=d},
dKa:function dKa(){},
dNO:function dNO(){},
ayS:function ayS(d,e,f){this.a=d
this.b=e
this.c=f},
dNu:function dNu(){},
dNv:function dNv(d){this.a=d},
dNw:function dNw(d){this.a=d},
dNx:function dNx(){},
dJI:function dJI(){},
adE:function adE(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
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
anh:function anh(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.y=_.x=_.w=_.r=null
_.z=!1
_.Q=null
_.at=_.as=-1
_.c=_.a=null},
due:function due(d){this.a=d},
duf:function duf(){},
du4:function du4(d,e,f){this.a=d
this.b=e
this.c=f},
du5:function du5(d,e,f){this.a=d
this.b=e
this.c=f},
du7:function du7(d,e,f){this.a=d
this.b=e
this.c=f},
du8:function du8(d){this.a=d},
du6:function du6(d){this.a=d},
du3:function du3(){},
du2:function du2(d,e,f){this.a=d
this.b=e
this.c=f},
du1:function du1(d,e,f){this.a=d
this.b=e
this.c=f},
duk:function duk(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
duj:function duj(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dug:function dug(d){this.a=d},
duh:function duh(d){this.a=d},
dui:function dui(d){this.a=d},
dud:function dud(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dua:function dua(d){this.a=d},
dub:function dub(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
du9:function du9(d){this.a=d},
duc:function duc(){},
a8f:function a8f(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aOF:function aOF(d,e,f){this.b=d
this.c=e
this.a=f},
csX:function csX(d,e){this.a=d
this.b=e},
v9(d,e){var w,v,u,t,s
for(w=e.length,v=J.P(d),u=0;u<e.length;e.length===w||(0,A.I)(e),++u){t=v.h(d,e[u])
s=typeof t=="string"?D.b.q(t):""
if(s.length!==0)return s}return""},
dUG(d,e,f){var w,v=x.s,u=B.v9(d,A.a(["imagem_url","imagem","midia_url"],v))
if(u.length===0){u=e.h(0,B.v9(d,A.a(["id","cena"],v)))
if(u==null)u=""}if(u.length===0){w=B.v9(d,A.a(["imagem_arquivo","arquivo"],v))
if(w.length!==0&&f.length!==0)u="aulas-artigo/"+f+"/"+w}return new B.Po(B.v9(d,A.a(["titulo","nome"],v)),B.v9(d,A.a(["narracao","texto","corpo","conteudo"],v)),B.v9(d,A.a(["destaque","trecho_artigo","trecho"],v)),A.nx(u),A.nx(B.v9(d,A.a(["audio_url","audio"],v))))},
eFN(d){var w,v,u,t,s,r=x.N,q=A.H(r,r)
if(x.j.b(d))for(r=J.aj(d),w=x.f,v=x.s;r.t();){u=r.gC(r)
if(w.b(u)){t=B.v9(u,A.a(["cena","id"],v))
s=B.v9(u,A.a(["url","imagem_url"],v))
if(t.length!==0&&s.length!==0)q.m(0,t,s)}}return q},
aYw(a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=a1
if(typeof a0=="string"&&D.b.q(a0).length!==0)try{a0=D.R.bu(0,a0,null)}catch(w){return C.lT}v=x.j
if(v.b(a0)){v=A.a([],x.A)
for(u=J.aj(a0),t=x.f;u.t();){s=u.gC(u)
if(t.b(s))v.push(B.dUG(s,D.cx,""))}u=x.iE
r=A.G(new A.S(v,new B.dAo(),u),u.i("J.E"))
return new B.zP("",r,"")}u=x.f
if(!u.b(a0))return C.lT
t=a0
q=x.s
p=B.v9(t,A.a(["lei_slug","slug"],q))
o=p.length!==0?p:a4
n=x.N
n=A.c9(a3,n,n)
m=J.P(t)
n.v(0,B.eFN(m.h(t,"imagens")))
l=A.nx(B.v9(t,A.a(["audio_url","audio"],q)))
for(k=["conteudo","aula_json","aula","aula_paginas"],j=k.length,i=0;i<j;++i){h=m.h(t,k[i])
if(u.b(h)||v.b(h)||typeof h=="string"){g=B.aYw(h,a2,n,o)
if(g.gnE()){f=B.v9(t,A.a(["titulo","nome"],q))
v=f.length!==0?f:g.a
u=l.length!==0?l:g.c
return new B.zP(v,g.b,u)}}}k=["cenas","paginas","etapas"]
j=k.length
i=0
for(;;){if(!(i<j)){e=null
break}d=k[i]
if(v.b(m.h(t,d))){e=m.h(t,d)
break}++i}m=A.a([],x.A)
if(v.b(e))for(v=J.aj(e);v.t();){s=v.gC(v)
if(u.b(s))m.push(B.dUG(s,n,o))}v=x.iE
r=A.G(new A.S(m,new B.dAp(),v),v.i("J.E"))
if(r.length===0&&B.v9(t,A.a(["narracao","texto","corpo"],q)).length!==0)r.push(B.dUG(t,n,o))
return new B.zP(B.v9(t,A.a(["titulo","nome"],q)),r,l)},
eKn(d,e){var w
if(D.b.q(d).toLowerCase()!=="cp")return""
w=A.b7(B.GF(e,!1),null)
if(w==null||w<1||w>10)return""
return"assets/aulas-artigo/cp/cp-art-"+A.n(w)+".json"},
eK2(d,e,f){var w,v,u=D.b.q(f).toLowerCase(),t=B.GF(d,e)
if(u.length===0||t.length===0)return A.du(C.lT,x.T)
w=u+"|"+t
v=$.dxZ.h(0,w)
if(v!=null)return A.du(v,x.T)
return $.e8r.bm(0,w,new B.dF2(u,t,w,d))},
eIM(d){var w
switch(d){case"cp":w=C.cDm
break
case"codigo-penal":w=C.cuN
break
default:w=A.a([d],x.s)
break}return w},
eIL(d){var w=A.b7(d,null)
if(w!=null&&w>=1&&w<=9)return A.a([d,A.n(w)+"\xba"],x.s)
return A.a([d],x.s)},
TL(d,e){return B.eDo(d,e)},
eDo(d,e){var w=0,v=A.l(x.T),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$TL=A.h(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:t=4
j=$.b_().b
j===$&&A.f()
w=7
return A.b(j.a0("aulas_artigo").iJ(0).iB("lei_slug",B.eIM(d)).iB("artigo_numero",B.eIL(e)).a9("ativo",!0).bB(1).eE().aF(0,D.fa),$async$TL)
case 7:r=a1
w=r!=null?8:9
break
case 8:q=B.aYw(r,"supabase",D.cx,"")
w=q.gnE()?10:11
break
case 10:$.dxZ.m(0,d+"|"+e,q)
w=12
return A.b(A.D7("aulas_artigo/"+d+"/"+e,r),$async$TL)
case 12:u=q
w=1
break
case 11:case 9:t=2
w=6
break
case 4:t=3
g=s.pop()
p=A.a0(g)
o=A.ak(g)
w=6
break
case 3:w=2
break
case 6:t=14
j=$.b_().b
j===$&&A.f()
h=j.gaM().e.a
if((h==null?null:h.r)==null){u=C.lT
w=1
break}w=17
return A.b(j.a0("artigo_estudo_conteudo").iJ(0).a9("lei_slug",d).a9("artigo_numero",e).a9("ativo",!0).eE().aF(0,D.fa),$async$TL)
case 17:n=a1
if(n==null){u=C.lT
w=1
break}m=B.aYw(n,"supabase",D.cx,"")
if(!m.gnE()){u=C.lT
w=1
break}$.dxZ.m(0,d+"|"+e,m)
w=18
return A.b(A.D7("aulas_artigo/"+d+"/"+e,n),$async$TL)
case 18:u=m
w=1
break
t=2
w=16
break
case 14:t=13
f=s.pop()
l=A.a0(f)
k=A.ak(f)
u=C.lT
w=1
break
w=16
break
case 13:w=2
break
case 16:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$TL,v)},
aYb(d,e){var w=0,v=A.l(x.T),u,t=2,s=[],r,q,p,o,n
var $async$aYb=A.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:o=B.eKn(d,e)
if(J.aq(o)===0){u=C.lT
w=1
break}t=4
w=7
return A.b($.p9().wv(o),$async$aYb)
case 7:r=g
q=B.aYw(r,"local",D.cx,"")
u=q
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
u=C.lT
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$aYb,v)},
Po:function Po(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
zP:function zP(d,e,f){this.a=d
this.b=e
this.c=f},
b3p:function b3p(){},
dAo:function dAo(){},
dAp:function dAp(){},
dF2:function dF2(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
QO:function QO(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.r=g
_.a=h},
alW:function alW(d){var _=this
_.d=d
_.e=null
_.f=!0
_.r=0
_.c=_.a=null},
cNm:function cNm(d){this.a=d},
cNn:function cNn(d,e){this.a=d
this.b=e},
cNo:function cNo(){},
cNp:function cNp(d,e){this.a=d
this.b=e},
cNq:function cNq(d){this.a=d},
cNr:function cNr(d){this.a=d},
cNs:function cNs(d){this.a=d},
cNu:function cNu(d){this.a=d},
cNw:function cNw(d){this.a=d},
cNt:function cNt(d,e){this.a=d
this.b=e},
cNv:function cNv(d,e,f){this.a=d
this.b=e
this.c=f},
I5:function I5(d,e,f){this.a=d
this.b=e
this.c=f},
Rn:function Rn(d,e,f){this.c=d
this.d=e
this.a=f},
aUP:function aUP(){this.c=this.a=null},
dta:function dta(d){this.a=d},
dtb:function dtb(d){this.a=d},
b_v(d,e,f){return B.eT8(d,e,f)},
eT8(d,e,f){var w=0,v=A.l(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h
var $async$b_v=A.h(function(g,a0){if(g===1){s.push(a0)
w=t}for(;;)switch(w){case 0:j=Z.mP()
i=j
if(i==null)p=null
else{i=i.gaM().e.a
i=i==null?null:i.r
p=i==null?null:i.a}r=p
if(j==null||r==null){u=!1
w=1
break}q=D.b.q(A.a6(e.a,"Art.",""))
t=4
i=d.r
w=f?7:9
break
case 7:o=j.a0("artigos_favoritos")
n=F.b_A(e.c)
m=n.length<=140?n:D.b.Z(n,0,140)
l=x.N
w=10
return A.b(o.hc(A.a5(["user_id",r,"tabela_codigo",i,"numero_artigo",q,"conteudo_preview",m,"artigo_id",i+"::"+A.n(q)],l,l),"user_id,tabela_codigo,numero_artigo"),$async$b_v)
case 10:w=8
break
case 9:w=11
return A.b(j.a0("artigos_favoritos").hj(0).a9("user_id",r).a9("tabela_codigo",i).a9("numero_artigo",q),$async$b_v)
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
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$b_v,v)},
dEa(d,e){return B.eJq(d,e)},
eJq(d,e){var w=0,v=A.l(x.fU),u,t=2,s=[],r,q,p,o,n,m,l
var $async$dEa=A.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:n=Z.mP()
m=n
if(m==null)p=null
else{m=m.gaM().e.a
m=m==null?null:m.r
p=m==null?null:m.a}r=p
if(n==null||r==null){u=null
w=1
break}t=4
m=n.a0("artigos_favoritos").aD(0,"id").a9("user_id",r).a9("tabela_codigo",d.r)
w=7
return A.b(m.a9("numero_artigo",D.b.q(A.a6(e.a,"Art.",""))).eE(),$async$dEa)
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
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$dEa,v)},
dEb(d,e){return B.eJr(d,e)},
eJr(d,e){var w=0,v=A.l(x.fU),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$dEb=A.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:m=Z.mP()
l=m
if(l==null)o=null
else{l=l.gaM().e.a
l=l==null?null:l.r
o=l==null?null:l.a}r=o
if(m==null||r==null){u=null
w=1
break}t=4
l=m.a0("artigos_grifos").aD(0,"highlights").a9("user_id",r).a9("tabela_codigo",d.r)
w=7
return A.b(l.a9("numero_artigo",D.b.q(A.a6(e.a,"Art.",""))).eE(),$async$dEb)
case 7:q=g
l=q
p=l==null?null:J.w(l,"highlights")
l=x.j.b(p)&&J.cf(p)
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
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$dEb,v)},
a3H(d,e,f){return B.eT9(d,e,f)},
eT9(a4,a5,a6){var w=0,v=A.l(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$a3H=A.h(function(a7,a8){if(a7===1){s.push(a8)
w=t}for(;;)switch(w){case 0:a1=Z.mP()
a2=a1
if(a2==null)g=null
else{a2=a2.gaM().e.a
a2=a2==null?null:a2.r
g=a2==null?null:a2.a}r=g
if(a1==null||r==null){u=!1
w=1
break}q=D.b.q(A.a6(a5.a,"Art.",""))
t=4
a2=a4.r
w=7
return A.b(a1.a0("artigos_grifos").aD(0,"highlights").a9("user_id",r).a9("tabela_codigo",a2).a9("numero_artigo",q).eE(),$async$a3H)
case 7:p=a8
f=p
o=f==null?null:J.w(f,"highlights")
n=[]
if(x.j.b(o))for(f=J.aj(o),e=x.f;f.t();){m=f.gC(f)
if(e.b(m)){d=J.w(m,"origem")
d=A.n(d==null?"":d)==="ia"}else d=!1
if(d)J.be(n,m)}l=n
k=[]
for(j=0,n=J.P(a6),f=x.N,e=x.z,d="flutter-"+a2+"::";j<n.gD(a6);++j){i=A.H(f,e)
J.bo(i,"id",d+A.n(q)+"::"+A.n(j))
J.ei(i,n.h(a6,j).apu())
J.be(k,i)}J.ei(k,l)
h=k
w=J.aq(h)===0?8:10
break
case 8:w=11
return A.b(a1.a0("artigos_grifos").hj(0).a9("user_id",r).a9("tabela_codigo",a2).a9("numero_artigo",q),$async$a3H)
case 11:w=9
break
case 10:w=12
return A.b(a1.a0("artigos_grifos").hc(A.a5(["user_id",r,"tabela_codigo",a2,"numero_artigo",q,"artigo_id",a2+"::"+A.n(q),"highlights",h,"updated_at",new A.aK(Date.now(),0,!1).cS().c4()],f,x.K),"user_id,tabela_codigo,numero_artigo"),$async$a3H)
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
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$a3H,v)},
dJF(d,e){return B.eOI(d,e)},
eOI(d,e){var w=0,v=A.l(x.iq),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$dJF=A.h(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:h=Z.mP()
g=h
if(g==null)m=null
else{g=g.gaM().e.a
g=g==null?null:g.r
m=g==null?null:g.a}r=m
if(h==null||r==null){u=null
w=1
break}t=4
g=h.a0("artigos_grifos").aD(0,"highlights").a9("user_id",r).a9("tabela_codigo",d.r)
w=7
return A.b(g.a9("numero_artigo",D.b.q(A.a6(e.a,"Art.",""))).eE(),$async$dJF)
case 7:q=a1
g=q
p=g==null?null:J.w(g,"highlights")
if(!x.j.b(p)){u=C.lw
w=1
break}o=A.a([],x.Z)
for(g=J.aj(p),l=x.f,k=x.N,j=x.z;g.t();){n=g.gC(g)
if(l.b(n))J.be(o,B.e12(A.bQ(n,k,j)))}o=o
g=A.a3(o).i("S<1>")
o=A.G(new A.S(o,new B.dJG(),g),g.i("J.E"))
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
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$dJF,v)},
dJG:function dJG(){},
eaf(d,e,f){var w,v,u,t,s,r,q,p
if(f)for(w=[d.toLowerCase(),e.toLowerCase()],v=w.length,u=0;u<v;++u)if(C.ali.V(0,w[u]))return"constituicao/cf88-adct"
for(w=[d.toLowerCase(),e.toLowerCase()],v=w.length,u=0;u<v;++u){t=w[u]
s=C.ali.h(0,t)
if(s!=null)return"constituicao/"+s
r=C.cUR.h(0,t)
if(r!=null)return"codigos/"+r
q=C.d0Q.h(0,t)
if(q!=null)return"estatutos/"+q
p=C.cTL.h(0,t)
if(p!=null)return"leis/"+p}return null},
e8D(d){var w,v,u,t=null,s=A.a6(d,"\xba",""),r=A.fW(A.a6(s,"\xb0",""),A.R("(\\d)\\.(\\d)",!0,!1,!1,!1),new B.dyk(),t),q=A.R("(?:art(?:igo)?\\.?\\s*)?(\\d+)(?:\\s*[-\u2013\u2014]\\s*([A-Za-z]))?",!1,!1,!1,!1).br(r)
if(q==null)return t
s=q.b
w=s[1]
v=A.b7(w==null?"":w,t)
if(v==null||v<=0)return t
u=s[2]
s=u==null||u.length===0
w=A.n(v)
return s?w:w+"-"+u.toLowerCase()},
eDZ(d){var w,v,u,t,s,r=null,q=A.jA(d),p=q==null?r:q.geH(q)
q=D.c.gam((p==null?d:p).split("/"))
w=A.R("\\.(mp3|wav|m4a|ogg)$",!0,!1,!1,!1)
v=A.a6(q.toLowerCase(),w,"")
q=A.R("_\\d{10,}$",!0,!1,!1,!1)
v=A.fW(A.a6(v,q,""),A.R("(\\d)\\.(\\d)",!0,!1,!1,!1),new B.dyj(),r)
u=A.R("(?:art(?:igo)?)?[\\s_.-]*(\\d+)(?:[\\s_.-]*([a-z]))?(?:\\b|_|$)",!0,!1,!1,!1).br(v)
if(u==null)return r
q=u.b
w=q[1]
t=A.b7(w==null?"":w,r)
if(t==null||t<=0)return r
s=q[2]
q=s==null||s.length===0
w=A.n(t)
return q?w:w+"-"+s},
eU_(d,e,f,g){var w,v,u,t=B.eaf(e,g,d),s=B.e8D(f)
if(t==null||s==null)return null
w=s.split("-")
v=A.eY(D.c.gN(w),null,null)
u=w.length>1?"-"+w[1].toUpperCase():""
return"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/narracoes/"+t+"/"+("Art.%20"+D.b.aN(D.m.n(v),4,"0")+u+".mp3")},
eR6(d,e,f,g,h){var w,v=A.ls(f),u=B.e8D(g),t=B.eaf(e,h,d),s=A.jA(v),r=s==null?null:s.geH(s)
if(r==null)r=""
w=t==null||D.b.k(r,"/narracoes/"+t+"/")
if((D.b.O(v,"https://")||D.b.O(v,"http://"))&&!D.b.k(v,"izspjvegxdfgkgibpyst.supabase.co")&&u!=null&&B.eDZ(v)===u&&w)return v
return B.eU_(d,e,g,h)},
dyk:function dyk(){},
dyj:function dyj(){},
eC5(){return A.dY("artigo_praticar_cp","")},
ZW:function ZW(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
bMV:function bMV(d){this.a=d},
a__:function a__(d,e){this.c=d
this.a=e},
bOb:function bOb(d){this.a=d},
exn(d,e,f,g){return new B.KM(f,g,e,d,null)},
ewl(d,e,f){return new B.K0(f,d,e,null)},
B7:function B7(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
Lt:function Lt(d){this.a=d},
aHp:function aHp(d,e){var _=this
_.d=$
_.cl$=d
_.au$=e
_.c=_.a=null},
KM:function KM(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
amI:function amI(d,e,f,g,h){var _=this
_.d=d
_.e=!0
_.f=1
_.w=_.r=0
_.x=1
_.z=_.y=!1
_.as=_.Q=null
_.ax=_.at=!1
_.ay=$
_.ch=null
_.CW=0
_.cx=!0
_.cy=null
_.dx=_.db=!1
_.dy=e
_.fr=$
_.fx=f
_.fy=g
_.go=h
_.id=!1
_.c=_.a=null},
dfg:function dfg(d){this.a=d},
dff:function dff(d){this.a=d},
dew:function dew(){},
dex:function dex(){},
dek:function dek(d,e){this.a=d
this.b=e},
det:function det(d){this.a=d},
deu:function deu(d,e){this.a=d
this.b=e},
dev:function dev(d){this.a=d},
dem:function dem(){},
del:function del(d,e){this.a=d
this.b=e},
deN:function deN(d,e){this.a=d
this.b=e},
deV:function deV(d){this.a=d},
deK:function deK(){},
deJ:function deJ(d){this.a=d},
deE:function deE(d,e){this.a=d
this.b=e},
deF:function deF(d,e){this.a=d
this.b=e},
deH:function deH(d){this.a=d},
deG:function deG(d,e){this.a=d
this.b=e},
deI:function deI(d){this.a=d},
deL:function deL(){},
deM:function deM(d){this.a=d},
deD:function deD(d){this.a=d},
deC:function deC(d){this.a=d},
deB:function deB(d,e){this.a=d
this.b=e},
dey:function dey(d){this.a=d},
dez:function dez(d){this.a=d},
deA:function deA(d,e){this.a=d
this.b=e},
deS:function deS(d){this.a=d},
deR:function deR(d,e){this.a=d
this.b=e},
deT:function deT(d,e){this.a=d
this.b=e},
deQ:function deQ(d,e){this.a=d
this.b=e},
deU:function deU(d){this.a=d},
deP:function deP(d,e){this.a=d
this.b=e},
deO:function deO(){},
deo:function deo(d){this.a=d},
dep:function dep(d){this.a=d},
deq:function deq(d){this.a=d},
der:function der(d){this.a=d},
des:function des(d){this.a=d},
den:function den(d){this.a=d},
df_:function df_(d){this.a=d},
df0:function df0(d){this.a=d},
deZ:function deZ(d){this.a=d},
df1:function df1(d){this.a=d},
deY:function deY(d){this.a=d},
df7:function df7(d){this.a=d},
df8:function df8(d){this.a=d},
df9:function df9(d){this.a=d},
deX:function deX(d,e){this.a=d
this.b=e},
dfa:function dfa(d){this.a=d},
dfb:function dfb(d){this.a=d},
dfc:function dfc(d){this.a=d},
dfd:function dfd(d){this.a=d},
dfe:function dfe(d){this.a=d},
df2:function df2(d){this.a=d},
deW:function deW(d,e){this.a=d
this.b=e},
df3:function df3(d){this.a=d},
df4:function df4(d){this.a=d},
df5:function df5(d){this.a=d},
df6:function df6(d){this.a=d},
K0:function K0(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
alQ:function alQ(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
cHC:function cHC(d){this.a=d},
cHD:function cHD(){},
cHj:function cHj(d){this.a=d},
cHk:function cHk(d,e){this.a=d
this.b=e},
cHl:function cHl(d){this.a=d},
cHq:function cHq(){},
cH6:function cH6(d,e){this.a=d
this.b=e},
cGn:function cGn(d){this.a=d},
cGo:function cGo(d){this.a=d},
cHE:function cHE(d){this.a=d},
cHp:function cHp(d,e){this.a=d
this.b=e},
cHI:function cHI(d,e){this.a=d
this.b=e},
cHL:function cHL(d){this.a=d},
cH7:function cH7(d,e){this.a=d
this.b=e},
cH8:function cH8(d){this.a=d},
cI9:function cI9(d){this.a=d},
cHo:function cHo(d,e){this.a=d
this.b=e},
cHt:function cHt(d){this.a=d},
cHs:function cHs(){},
cHu:function cHu(d,e,f){this.a=d
this.b=e
this.c=f},
cHr:function cHr(){},
cHv:function cHv(d,e,f){this.a=d
this.b=e
this.c=f},
cHw:function cHw(d,e){this.a=d
this.b=e},
cHx:function cHx(d,e){this.a=d
this.b=e},
cHA:function cHA(d,e){this.a=d
this.b=e},
cHy:function cHy(d){this.a=d},
cHz:function cHz(d,e){this.a=d
this.b=e},
cHB:function cHB(d,e){this.a=d
this.b=e},
cGG:function cGG(d,e){this.a=d
this.b=e},
cGw:function cGw(d){this.a=d},
cGx:function cGx(d,e,f){this.a=d
this.b=e
this.c=f},
cGy:function cGy(d,e){this.a=d
this.b=e},
cGv:function cGv(d){this.a=d},
cGz:function cGz(d,e){this.a=d
this.b=e},
cGu:function cGu(d){this.a=d},
cGA:function cGA(d,e){this.a=d
this.b=e},
cGB:function cGB(d,e){this.a=d
this.b=e},
cGt:function cGt(d){this.a=d},
cGC:function cGC(d,e){this.a=d
this.b=e},
cGs:function cGs(d){this.a=d},
cGp:function cGp(){},
cGD:function cGD(d,e){this.a=d
this.b=e},
cGr:function cGr(d){this.a=d},
cGE:function cGE(d,e){this.a=d
this.b=e},
cGq:function cGq(d){this.a=d},
cGF:function cGF(d,e){this.a=d
this.b=e},
cH4:function cH4(d){this.a=d},
cH5:function cH5(d){this.a=d},
cH0:function cH0(d){this.a=d},
cH1:function cH1(d,e){this.a=d
this.b=e},
cH_:function cH_(){},
cH2:function cH2(d,e){this.a=d
this.b=e},
cGZ:function cGZ(){},
cH3:function cH3(d,e){this.a=d
this.b=e},
cGY:function cGY(d){this.a=d},
cHJ:function cHJ(d){this.a=d},
cHM:function cHM(d,e){this.a=d
this.b=e},
cGH:function cGH(d,e){this.a=d
this.b=e},
cGI:function cGI(d,e){this.a=d
this.b=e},
cHG:function cHG(d){this.a=d},
cHH:function cHH(){},
cHm:function cHm(d,e,f){this.a=d
this.b=e
this.c=f},
cHn:function cHn(d,e,f){this.a=d
this.b=e
this.c=f},
cHc:function cHc(d){this.a=d},
cHd:function cHd(d){this.a=d},
cHg:function cHg(d){this.a=d},
cH9:function cH9(d,e){this.a=d
this.b=e},
cHf:function cHf(d){this.a=d},
cHa:function cHa(d,e){this.a=d
this.b=e},
cHe:function cHe(d){this.a=d},
cHb:function cHb(d){this.a=d},
cHh:function cHh(d){this.a=d},
cHi:function cHi(d){this.a=d},
cHK:function cHK(d,e){this.a=d
this.b=e},
cHF:function cHF(d){this.a=d},
cGX:function cGX(d,e,f){this.a=d
this.b=e
this.c=f},
cGO:function cGO(d,e){this.a=d
this.b=e},
cGN:function cGN(d){this.a=d},
cGP:function cGP(d,e){this.a=d
this.b=e},
cGQ:function cGQ(d,e){this.a=d
this.b=e},
cGM:function cGM(d,e){this.a=d
this.b=e},
cGR:function cGR(){},
cGS:function cGS(d,e,f){this.a=d
this.b=e
this.c=f},
cGL:function cGL(d,e){this.a=d
this.b=e},
cGT:function cGT(d,e,f){this.a=d
this.b=e
this.c=f},
cGK:function cGK(d){this.a=d},
cGU:function cGU(){},
cGV:function cGV(d,e,f){this.a=d
this.b=e
this.c=f},
cGJ:function cGJ(d){this.a=d},
cGW:function cGW(d,e){this.a=d
this.b=e},
cHV:function cHV(d){this.a=d},
cHU:function cHU(d,e){this.a=d
this.b=e},
cHW:function cHW(d){this.a=d},
cHT:function cHT(d){this.a=d},
cHX:function cHX(d){this.a=d},
cI1:function cI1(d,e){this.a=d
this.b=e},
cHS:function cHS(d,e){this.a=d
this.b=e},
cI2:function cI2(d){this.a=d},
cI3:function cI3(d){this.a=d},
cI4:function cI4(d){this.a=d},
cHR:function cHR(d){this.a=d},
cI8:function cI8(d){this.a=d},
cHQ:function cHQ(d){this.a=d},
cI5:function cI5(d){this.a=d},
cI6:function cI6(d){this.a=d},
cI7:function cI7(d){this.a=d},
cHY:function cHY(d){this.a=d},
cHZ:function cHZ(d){this.a=d},
cI_:function cI_(d){this.a=d},
cHP:function cHP(d){this.a=d},
cI0:function cI0(d,e){this.a=d
this.b=e},
cHN:function cHN(d,e){this.a=d
this.b=e},
cHO:function cHO(d){this.a=d},
QN:function QN(d,e,f){this.c=d
this.d=e
this.a=f},
aTV:function aTV(){this.c=this.a=null},
cNx:function cNx(d){this.a=d},
cNy:function cNy(d,e,f){this.a=d
this.b=e
this.c=f},
aon:function aon(){},
aw5:function aw5(d,e){this.c=d
this.a=e},
e67(d){var w,v,u,t,s,r,q,p,o,n=d.h(0,"videoId")
if(n==null)n=d.h(0,"video_id")
w=B.Mm(n==null?d.h(0,"id"):n)
n=d.h(0,"thumb")
if(n==null)n=d.h(0,"thumbnail")
v=B.Mm(n==null?d.h(0,"capa"):n)
u=d.h(0,"thumbnails")
if(v.length===0&&x.f.b(u))for(n=x.f,t=J.P(u),s=0;s<3;++s){r=t.h(u,C.cxt[s])
if(n.b(r)){q=J.w(r,"url")
q=q==null?null:D.b.q(J.a2(q))
q=(q==null?"":q).length!==0}else q=!1
if(q){n=J.w(r,"url")
v=n==null?null:D.b.q(J.a2(n))
if(v==null)v=""
break}}n=d.h(0,"titulo")
if(n==null)n=d.h(0,"title")
n=B.dU3(B.Mm(n==null?d.h(0,"nome"):n))
t=d.h(0,"canal")
if(t==null)t=d.h(0,"channelTitle")
t=B.dU3(B.Mm(t==null?d.h(0,"channel"):t))
q=d.h(0,"duracaoSegundos")
if(q==null)q=d.h(0,"duracao_segundos")
q=B.e9A(q==null?d.h(0,"duracao"):q)
p=d.h(0,"publicadoEm")
p=A.en(B.Mm(p==null?d.h(0,"publishedAt"):p))
o=d.h(0,"visualizacoes")
if(o==null)o=d.h(0,"viewCount")
return new B.mI(w,n,t,v,q,p,B.e9A(o==null?d.h(0,"views"):o))},
Mm(d){var w=d==null?null:D.b.q(J.a2(d))
return w==null?"":w},
e9A(d){var w,v
if(typeof d=="number")return D.l.a8(d)
w=B.Mm(d)
v=A.R("[^0-9-]",!0,!1,!1,!1)
w=A.b7(A.a6(w,v,""),null)
return w==null?0:w},
dU3(d){var w,v=A.a6(d,"&quot;",'"')
v=A.a6(v,"&#39;","'")
v=A.a6(v,"&apos;","'")
v=A.a6(v,"&lt;","<")
v=A.a6(v,"&gt;",">")
v=A.a6(v,"&amp;","&")
w=A.R("\\s+",!0,!1,!1,!1)
return D.b.q(A.a6(v,w," "))},
a3z(d){var w,v={}
v.a=d.toLowerCase()
C.cVo.aU(0,new B.dLa(v))
v=v.a
w=A.R("[^a-z0-9]+",!0,!1,!1,!1)
v=A.a6(v,w," ")
w=A.R("\\s+",!0,!1,!1,!1)
return D.b.q(A.a6(v,w," "))},
aqV(d,e){var w,v,u,t,s=A.au(x.N),r=A.a([],x.s)
for(w=B.a3z(d).split(" "),v=w.length,u=0;u<v;++u){t=w[u]
if(t.length<3||C.dL3.k(0,t))continue
if(s.E(0,t))r.push(t)
if(r.length>=e)break}return r},
aq4(d){var w=B.dU3(d),v=A.R("\\s+",!0,!1,!1,!1)
w=A.a6(w,v," ")
v=A.R("^[.\\-\u2013\u2014:;,\\s]+|[.\\-\u2013\u2014:;,\\s]+$",!0,!1,!1,!1)
return D.b.q(A.a6(w,v,""))},
dWx(d,e,f,g,h,i){var w,v,u,t,s,r,q,p=B.a3z(d.b),o=B.a3z(d.c),n=B.a3z(i),m=n.length>=5&&D.b.k(p,n)?45:0
for(w=B.aqV(e,8),v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u]
if(A.dp(p,t,0))m+=9
if(A.dp(o,t,0))m+=2}w=A.R("\\d+",!0,!1,!1,!1).br(g)
s=w==null?null:w.b[0]
if(s==null)s=""
if(s.length!==0){w=A.R("(^| )(art|artigo) ?"+s+"( |$)",!0,!1,!1,!1)
w=w.b.test(p)}else w=!1
if(w)m+=28
r=B.a3z(f)
if(r.length>=5&&D.b.k(p,r))m+=16
q=B.a3z(h)
if(q.length>=2){w=A.R("(^| )"+A.GO(q)+"( |$)",!0,!1,!1,!1)
w=w.b.test(p)}else w=!1
if(w)m+=8
if(D.b.k(p,"videoaula")||D.b.k(p,"aula"))m+=5
w=d.e
if(w>=180)m+=6
if(w>0&&w<60)m-=25
w=d.r
if(w>=1e5)m+=4
return w>=1e4?m+2:m},
eeH(d,e,f,g,h,i,j){var w,v,u,t,s,r=x.eg,q=A.H(x.N,r)
for(w=J.aj(d);w.t();){v=w.gC(w)
u=v.a
if(u.length===0||v.b.length===0)continue
q.bm(0,u,new B.dN8(v))}w=q.$ti.i("bp<2>")
w=A.G(new A.bp(q,w),w.i("J.E"))
w=new A.rS(w,A.a3(w).i("rS<1>"))
t=w.gbW(w).bo(0)
D.c.b9(t,new B.dN9(e,g,f,i,j))
w=A.a([],x.R)
for(v=t.length,s=0;s<t.length;t.length===v||(0,A.I)(t),++s){u=t[s].b
if(B.dWx(u,e,f,g,i,j)>=h)w.push(u)}return A.c3(w,0,A.cx(3,"count",x.S),r).hR(0,!1)},
e8Y(){var w,v
try{w=$.b_().b
w===$&&A.f()
return w}catch(v){return null}},
e8E(d){var w,v,u,t
for(w=new A.jI(B.a3z(d)),v=x.gS,w=new A.bi(w,w.gD(0),v.i("bi<b0.E>")),v=v.i("b0.E"),u=2166136261;w.t();){t=w.d
u=((u^(t==null?v.a(t):t))>>>0)*16777619>>>0}return"videoaula_artigo_"+D.m.mM(u,16)},
dAz(d){return B.eGx(d)},
eGx(a0){var w=0,v=A.l(x.ju),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$dAz=A.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bj(),$async$dAz)
case 7:r=a2
i=B.e8E(a0)
q=A.bg(J.w(r.a,i))
if(q==null||q.length===0){u=null
w=1
break}p=D.R.bu(0,q,null)
i=x.f
if(!i.b(p)){u=null
w=1
break}o=A.en(B.Mm(J.w(p,"salvoEm")))
n=B.Mm(J.w(p,"fonte"))
m=J.A(n,"youtube_api")?D.Mg:D.a_5
if(o==null||new A.aK(Date.now(),0,!1).d0(o).a>m.a){u=null
w=1
break}l=A.a([],x.R)
k=J.w(p,"videos")
if(x.j.b(k))for(h=J.aj(k),g=x.N,f=x.z;h.t();){j=h.gC(h)
if(i.b(j))J.be(l,B.e67(A.bQ(j,g,f)))}if(J.aq(l)===0){u=null
w=1
break}i=l
i=A.c3(i,0,A.cx(3,"count",x.S),A.a3(i).c).hR(0,!1)
h=J.aq(n)===0?"catalogo":n
g=B.Mm(J.w(p,"aviso"))
u=new B.Q6(i,a0,h,g)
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
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$dAz,v)},
aq9(d){return B.eHV(d)},
eHV(d){var w=0,v=A.l(x.H),u=1,t=[],s,r,q,p,o,n,m,l,k,j
var $async$aq9=A.h(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.bj(),$async$aq9)
case 6:s=f
p=B.e8E(d.b)
o=new A.aK(Date.now(),0,!1).c4()
r=A.a([],x.c)
for(n=d.a,m=n.length,l=0;l<n.length;n.length===m||(0,A.I)(n),++l){q=n[l]
J.be(r,q.aE())}w=7
return A.b(s.aP("String",p,D.R.bh(A.a5(["salvoEm",o,"fonte",d.c,"aviso",d.d,"videos",r],x.N,x.K),null)),$async$aq9)
case 7:u=1
w=5
break
case 3:u=2
j=t.pop()
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$aq9,v)},
eIN(d){var w,v,u,t,s,r,q,p,o=d
if(typeof o=="string")try{o=D.R.bu(0,o,null)}catch(w){return C.pj}v=x.f
u=v.b(o)?J.w(o,"videos"):o
if(!x.j.b(u))return C.pj
t=A.a([],x.R)
for(s=J.aj(u),r=x.N,q=x.z;s.t();){p=s.gC(s)
if(v.b(p))t.push(B.e67(A.bQ(p,r,q)))}v=x.ci
v=A.G(new A.S(t,new B.dCR(),v),v.i("J.E"))
return v},
dxT(d,e,f,g,h,i){var w=0,v=A.l(x.L),u,t,s,r,q,p,o
var $async$dxT=A.h(function(j,k){if(j===1)return A.i(k,v)
for(;;)switch(w){case 0:r=B.e8Y()
q=r==null
p=q?null:r.gaM().e.a
if(q||p==null){u=C.pj
w=1
break}q=r.ax
q===$&&A.f()
t=x.N
s=A.a5(["Authorization","Bearer "+p.c],t,t)
o=B
w=3
return A.b(q.kc("videoaula-artigo-youtube",A.a5(["leiNome",f,"siglaLei",h,"numeroArtigo",g,"tituloArtigo",i,"capitulo",d,"consulta",e,"limite",3],t,x.K),s).aF(0,D.CY),$async$dxT)
case 3:u=o.eIN(k.a)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dxT,v)},
eIq(d){var w,v=A.R("[^A-Za-z\xc0-\xd6\xd8-\xf6\xf8-\xff0-9 ]",!0,!1,!1,!1)
v=A.a6(d,v," ")
w=A.R("\\s+",!0,!1,!1,!1)
return D.b.q(A.a6(v,w," "))},
dxO(d,e){var w=0,v=A.l(x.L),u,t,s,r,q,p,o,n,m,l
var $async$dxO=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:l=B.e8Y()
if(l==null){u=C.pj
w=1
break}t=x.N
s=A.cl(B.aqV(e,5),t)
s.v(0,B.aqV(d,5))
r=A.N(s).i("ks<1,c>")
q=r.i("S<J.E>")
p=A.kD(new A.S(new A.ks(s,B.eUa(),r),new B.dxP(),q),5,q.i("J.E"))
if(!p.gS(0).t()){u=C.pj
w=1
break}o=new B.dxR(l,A.eU(p,new B.dxQ(),A.N(p).i("J.E"),t).a3(0,","))
t=A.a([],x.lE)
for(n=0;n<4;++n)t.push(o.$1(W.pb[n]))
w=3
return A.b(A.eA(t,!1,x.L),$async$dxO)
case 3:m=g
t=A.a([],x.R)
for(s=J.aj(m);s.t();)D.c.v(t,s.gC(s))
u=t
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dxO,v)},
dxS(){var w=0,v=A.l(x.L),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h
var $async$dxS=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b($.p9().wv("assets/videoaulas/catalogo_reserva.json"),$async$dxS)
case 7:r=e
q=D.R.bu(0,r,null)
if(!x.j.b(q)){u=C.pj
w=1
break}p=A.a([],x.R)
for(n=J.aj(q),m=x.f,l=x.N,k=x.z;n.t();){o=n.gC(n)
if(m.b(o)){j=V.b3q("",A.bQ(o,l,k))
J.be(p,new B.mI(j.c,j.d,j.r,j.f,j.z,null,0))}}u=p
w=1
break
t=2
w=6
break
case 4:t=3
h=s.pop()
u=C.pj
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$dxS,v)},
Mp(d,e,f,g,h,i,j){return B.eKi(d,e,f,g,h,i,j)},
eKi(a5,a6,a7,a8,a9,b0,b1){var w=0,v=A.l(x.ip),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$Mp=A.h(function(b2,b3){if(b2===1){s.push(b3)
w=t}for(;;)switch(w){case 0:a3=B.aq4(b1)
if(a3.length===0||B.aqV(a3,8).length===0)a3=B.aq4(a5)
if(a3.length===0||B.aqV(a3,8).length===0)a3=D.c.a3(B.aqV(b0,6)," ")
k=B.aq4(a8)
j=B.aq4(a7.length!==0?a7:a9)
i=A.a([],x.s)
if(k.length!==0)i.push(k)
if(j.length!==0)i.push(j)
if(a3.length!==0)i.push(a3)
i.push("videoaula")
i=D.c.a3(i," ")
h=A.R("\\s+",!0,!1,!1,!1)
r=D.b.q(A.a6(i,h," "))
w=!a6?3:4
break
case 3:w=5
return A.b(B.dAz(r),$async$Mp)
case 5:g=b3
if(g!=null){u=g
w=1
break}case 4:q=null
t=7
w=10
return A.b(B.dxT(a5,r,a7,a8,a9,b1),$async$Mp)
case 10:p=b3
o=B.eeH(p,r,a7,a8,-1000,a9,b1)
w=J.aq(o)!==0?11:12
break
case 11:n=new B.Q6(o,r,"youtube_api","")
w=13
return A.b(B.aq9(n),$async$Mp)
case 13:u=n
w=1
break
case 12:t=2
w=9
break
case 7:t=6
a4=s.pop()
m=A.a0(a4)
l=A.ak(a4)
q=m
w=9
break
case 6:w=2
break
case 9:e=B.dxO(r,b1)
d=B.dxS()
w=14
return A.b(e,$async$Mp)
case 14:a0=b3
w=15
return A.b(d,$async$Mp)
case 15:a1=b3
i=A.G(a0,x.eg)
D.c.v(i,a1)
a2=B.eeH(i,r,a7,a8,12,a9,b1)
w=a2.length!==0?16:17
break
case 16:i=q==null?"Op\xe7\xf5es do cat\xe1logo de Videoaulas para este tema.":"A busca ao vivo do YouTube ainda n\xe3o respondeu. Mostrando o cat\xe1logo de Videoaulas deste tema."
n=new B.Q6(a2,r,"catalogo",i)
w=18
return A.b(B.aq9(n),$async$Mp)
case 18:u=n
w=1
break
case 17:throw A.y(C.aNh)
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Mp,v)},
mI:function mI(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
Q6:function Q6(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aee:function aee(){},
dLa:function dLa(d){this.a=d},
dN8:function dN8(d){this.a=d},
dN9:function dN9(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dCR:function dCR(){},
dxP:function dxP(){},
dxQ:function dxQ(){},
dxR:function dxR(d,e){this.a=d
this.b=e},
Rm:function Rm(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aUO:function aUO(){var _=this
_.e=_.d=null
_.f=!0
_.r=0
_.c=_.a=null},
dsk:function dsk(d){this.a=d},
dsl:function dsl(d,e){this.a=d
this.b=e},
dsm:function dsm(d,e){this.a=d
this.b=e},
dsh:function dsh(d){this.a=d},
dsj:function dsj(d,e){this.a=d
this.b=e},
dsi:function dsi(){},
dsn:function dsn(d){this.a=d},
dso:function dso(d){this.a=d},
dsp:function dsp(d){this.a=d},
dsq:function dsq(d){this.a=d},
Bu:function Bu(){},
alB:function alB(d){var _=this
_.d=null
_.e=$
_.c=_.a=null
_.$ti=d},
cDj:function cDj(d){this.a=d},
cDi:function cDi(d,e){this.a=d
this.b=e},
cDl:function cDl(d){this.a=d},
cDg:function cDg(d,e,f){this.a=d
this.b=e
this.c=f},
cDk:function cDk(d){this.a=d},
cDh:function cDh(d){this.a=d},
acX:function acX(d,e,f,g){var _=this
_.e=d
_.c=e
_.a=f
_.$ti=g},
cgu:function cgu(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4,a5){var _=this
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
cgv:function cgv(d){this.a=d},
axg:function axg(d,e,f){this.d=d
this.z=e
this.a=f},
eII(d,e,f){var w,v,u,t,s,r,q=x.N,p=A.H(q,q)
q=p.$ti.i("bs<1>")
w=A.G(new A.bs(p,q),q.i("J.E"))
D.c.ex(w)
q=A.a([],x.mN)
for(v=w.length,u=x.mf,t=0;t<w.length;w.length===v||(0,A.I)(w),++t){s=w[t]
q.push(A.a([s,p.h(0,s)],u))}r=D.xc.bF(D.d1.bF(D.R.bh(q,null)))
return new B.E2(d.n(0),A.fH(["uri",!1,A.apY(r.a)],x.X))},
E2:function E2(d,e){this.a=d
this.b=e},
qL:function qL(){},
btc:function btc(){},
btd:function btd(d){this.a=d},
azB:function azB(d,e,f,g,h,i,j,k,l,m){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l
_.b=m},
azA:function azA(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h
_.b=i},
IU:function IU(d,e){var _=this
_.a=d
_.b=e
_.e=_.d=_.c=null
_.r=_.f=0
_.w=null
_.x=0},
bta:function bta(d,e,f){this.a=d
this.b=e
this.c=f},
bt9:function bt9(d,e,f){this.a=d
this.b=e
this.c=f},
bt8:function bt8(d,e){this.a=d
this.b=e},
IV:function IV(d,e,f){this.a=d
this.b=e
this.c=f},
a3A(){var w=0,v=A.l(x.H),u,t
var $async$a3A=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:if($.e9G){w=1
break}if($.aJ==null)A.aFC()
$.aJ.toString
t=$.eiF()
A.Ue("Setting PdfrxEntryFunctions instance: "+t.n(0))
if($.b_S()!==t)$.eat=$.eat+1
$.etd=t
if($.e2P==null)$.e2P=new B.dLN()
w=3
return A.b(B.dLR(),$async$a3A)
case 3:$.e9G=!0
case 1:return A.j(u,v)}})
return A.k($async$a3A,v)},
XZ(d,e,f,g,h,i,j,k,l,m,n,o,p){var w=null
return B.et5(d,e,f,g,h,i,j,k,l,m,n,o,p)},
et5(d,e,f,g,h,i,a0,a1,a2,a3,a4,a5,a6){var w=0,v=A.l(x.cw),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j
var $async$XZ=A.h(function(a7,a8){if(a7===1){s.push(a8)
w=t}for(;;)switch(w){case 0:j={}
j.a=i
q=null
m=B.eTn(d,a0,a1,a2,q,a4)
j.a=i|0
j=new B.bto(j,d,a5,a6,a4,a2,a1,a0,f,null,e,m,g,a3).$0()
w=3
return A.b(j,$async$XZ)
case 3:p=a8
if(p==null){u=null
w=1
break}t=4
j=g==null
l=j?null:g.a
if(l===!0){u=null
r=[1]
w=5
break}if(q!=null)l=p.a<=q&&p.b<=q
else l=!0
o=l?B.eLD(p):null
k=o
w=7
return A.b(k==null?B.aac(p,q):k,$async$XZ)
case 7:n=a8
j=j?null:g.a
if(j===!0){n.p()
u=null
r=[1]
w=5
break}u=n
r=[1]
w=5
break
r.push(6)
w=5
break
case 4:r=[2]
case 5:t=2
j=p
l=j.d
if(l!=null)l.close()
j.d=null
w=r.pop()
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$XZ,v)},
aac(d,e){return B.et3(d,e)},
et3(d,e){var w=0,v=A.l(x.B),u,t=2,s=[],r=[],q,p,o,n,m,l,k
var $async$aac=A.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:o=null
n=null
m=d.c
w=3
return A.b(A.a8i(m==null?A.aF(A.aS("Display-only images have no raw pixel buffer.")):m),$async$aac)
case 3:l=g
k=null
t=4
p=new B.bjB(d.a,d.b,C.dr4)
p.a=l.a
k=p
w=7
return A.b(k.aoo(n,o),$async$aac)
case 7:q=g
t=8
w=11
return A.b(q.jc(),$async$aac)
case 11:m=g.b
u=m
r=[1,5]
w=9
break
r.push(10)
w=9
break
case 8:r=[4]
case 9:t=4
q.p()
w=r.pop()
break
case 10:r.push(6)
w=5
break
case 4:r=[2]
case 5:t=2
m=k
if(m!=null)m.a=null
l.a=null
w=r.pop()
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$aac,v)},
Y2(d,e,f){var w=e.gm3(),v=d.aqr(0,w.a,e),u=f.b/e.gbd(e)
return new A.af(v.a*u,(e.gbd(e)-v.b)*u,v.c*u,(e.gbd(e)-v.d)*u)},
btG(d,e,f){var w=f.a,v=f.b
return B.Y2(d,e,new A.ao(f.c-w,f.d-v)).nG(0,w,v)},
e2O(d,e,f){var w=d.aqr(0,e.gm3().a,e),v=f.b,u=(f.d-v)/e.gbd(e)
return new A.v(w.a*u+f.a,(e.gbd(e)-w.b)*u+v)},
brE(d,e,f){var w=e.gbd(e)/f.b,v=e.gbd(e),u=e.gm3()
return new B.y4(d.a*w,v-d.b*w).cax(u.a,e)},
dLN:function dLN(){},
bto:function bto(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
_.as=p
_.at=q},
dLR(){var w=0,v=A.l(x.H)
var $async$dLR=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:b.G.document.addEventListener("contextmenu",A.dM(new B.dLS()))
w=2
return A.b($.b_S().Eu(),$async$dLR)
case 2:return A.j(null,v)}})
return A.k($async$dLR,v)},
eLD(d){var w=d.d
d.d=null
if(w==null)return null
return B.dyJ(w)},
dyJ(d){return B.eEq(d)},
eEq(d){var w=0,v=A.l(x.B),u,t=2,s=[],r,q,p,o,n,m
var $async$dyJ=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
r=A.i5(d,"ImageBitmap")
if(!r)A.aF(A.d1("Image source "+A.n(d)+" is not an ImageBitmap.","imageSource"))
r=$.aH()
q=d.width
p=d.height
o=A.dQP(d)
r=A.db(A.a78(r.amL(o),q,p,o),x.B)
w=7
return A.b(r,$async$dyJ)
case 7:r=f
u=r
w=1
break
t=2
w=6
break
case 4:t=3
m=s.pop()
d.close()
throw m
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$dyJ,v)},
dLS:function dLS(){},
zi(d,e){var w=0,v=A.l(x.Y),u,t,s,r,q
var $async$zi=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:t=b.G.PdfiumWasmCommunicator
s=A.bI(e)
r=x.Y
q=A
w=3
return A.b(A.fA(t.sendCommand(d,s,null),x.X),$async$zi)
case 3:u=r.a(q.Ms(g))
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$zi,v)},
dC8(d,e,f,g){return B.eI3(d,e,f,g,g.i("+(U<Q?,@>,0?)"))},
eI3(d,e,f,g,h){var w=0,v=A.l(h),u,t,s,r
var $async$dC8=A.h(function(i,j){if(i===1)return A.i(j,v)
for(;;)switch(w){case 0:s=b.G.PdfiumWasmCommunicator
r=A.bI(f)
w=3
return A.b(A.fA(s.sendCommand(d,r,null),x.X),$async$dC8)
case 3:s=j
s.toString
A.ic(s)
t=s[e]
delete s[e]
u=new A.Y(x.Y.a(A.Ms(s)),t)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dC8,v)},
dRu(d){var w,v=$.dRw
if(v!=null)return B.dRv(d,B.dRv(v,null))
w=$.Gt
return B.dRv(w.x5("packages/pdfrx/assets/"+d),null)},
dRv(d,e){var w=b.G,v=w.document.baseURI
v=e==null?v:e
return A.d6(v==null?w.window.location.href:v,0,null).LG(A.d6(d,0,null)).n(0)},
e7b(d){var w=J.P(d),v=w.h(d,"title"),u=B.eHl(w.h(d,"dest"))
w=J.bB(x.j.a(w.h(d,"children")),new B.cq3(),x.eZ)
w=A.G(w,w.$ti.i("at.E"))
return new B.y2(v,u,w)},
eA9(d,e){var w,v,u=d.length,t=e==null?0:Math.min(Math.max(e-1,0),Math.max(u-1,0)),s=A.a([],x.t),r=new B.cq9(u,d,s)
r.$1(t)
w=1
for(;;){v=t+w
if(!(v<u||t-w>=0))break
r.$1(v)
r.$1(t-w);++w}return s},
eAa(d){var w=J.P(d),v=D.l.a8(A.hI(w.h(d,"permissions"))),u=D.l.a8(A.hI(w.h(d,"securityHandlerRevision")))
if(v>=0&&u>=0)return new B.azI(v,u)
else return null},
dT_(d,e){var w=J.bB(e,new B.cqg(d),x.oh)
w=A.G(w,w.$ti.i("at.E"))
return w},
eTn(d,e,f,g,h,i){var w=x.g0
for(;;){if(!(A.ax(d)===C.f30||A.ax(d)===C.f31))break
d=w.a(d).a}if(!(d instanceof B.LP))return!1
return!0},
eHl(d){var w,v,u,t
if(d==null)return null
w=J.P(d)
v=x.j.a(w.h(d,"params"))
u=D.l.a8(A.hI(w.h(d,"pageIndex")))
w=B.et2(A.bf(w.h(d,"command")))
t=J.bB(v,new B.dBH(),x.i)
t=A.G(t,t.$ti.i("at.E"))
return new B.azy(u+1,w,t)},
csO:function csO(d,e){this.a=d
this.b=e},
bu0:function bu0(){this.a=!1},
bu3:function bu3(d){this.a=d},
bu1:function bu1(d){this.a=d},
bu2:function bu2(d){this.a=d},
bu4:function bu4(d,e){this.a=d
this.b=e},
bu5:function bu5(d){this.a=d},
bu6:function bu6(d){this.a=d},
bu7:function bu7(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aOi:function aOi(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=!1
_.e=null
_.f=!1
_.y=f
_.z=g
_.Q=$},
cqa:function cqa(d){this.a=d},
cqb:function cqb(){},
cq3:function cq3(){},
cqf:function cqf(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cqc:function cqc(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cqd:function cqd(){},
cqe:function cqe(){},
cq9:function cq9(d,e,f){this.a=d
this.b=e
this.c=f},
cq7:function cq7(d,e,f){this.a=d
this.b=e
this.c=f},
cq4:function cq4(d,e){this.a=d
this.b=e},
cq5:function cq5(){},
cq6:function cq6(d,e){this.a=d
this.b=e},
cq8:function cq8(d){this.a=d},
cqg:function cqg(d){this.a=d},
aOk:function aOk(d){this.a=!1
this.b=d},
LP:function LP(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.x=k},
cqw:function cqw(d){this.a=d},
cqx:function cqx(d){this.a=d},
cqy:function cqy(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
_.z=n},
cqz:function cqz(){},
aad:function aad(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dBH:function dBH(){},
aX0:function aX0(){},
bkb(d,e,f){var w,v,u=f.a,t=e.a,s=Math.pow(u[0]-t[0],2)+Math.pow(u[1]-t[1],2)
if(s===0)return e
w=d.al(0,e)
v=f.al(0,e)
return e.ag(0,v.oG(A.aC(w.tO(v)/s,0,1)))},
eqR(d,e){var w,v,u,t,s,r,q,p=e.a,o=d.al(0,p),n=e.b,m=n.al(0,p),l=e.d,k=l.al(0,p),j=o.tO(m),i=m.tO(m),h=o.tO(k),g=k.tO(k)
if(0<=j&&j<=i&&0<=h&&h<=g)return d
w=e.c
v=[B.bkb(d,p,n),B.bkb(d,n,w),B.bkb(d,w,l),B.bkb(d,l,p)]
u=A.ed()
for(p=d.a,t=1/0,s=0;s<4;++s){r=v[s]
n=r.a
q=Math.sqrt(Math.pow(p[0]-n[0],2)+Math.pow(p[1]-n[1],2))
if(q<t){u.b=r
t=q}}return u.bj()},
eqP(d,e,f,g,h){return g},
e9q(d,e,f){var w=Math.log(f/d)/Math.log(e/100)
if(!isFinite(w)||w<0)return 0
return w},
e9s(d){var w=d.AH().a
return new A.v(w[0],w[1])},
eb2(d,e){var w,v,u,t,s,r,q=new A.cX(new Float64Array(16))
q.bR(d)
q.kA(q)
w=e.a
v=e.b
u=new A.dE(new Float64Array(3))
u.ef(w,v,0)
u=q.kQ(u)
t=e.c
s=new A.dE(new Float64Array(3))
s.ef(t,v,0)
s=q.kQ(s)
v=e.d
r=new A.dE(new Float64Array(3))
r.ef(t,v,0)
r=q.kQ(r)
t=new A.dE(new Float64Array(3))
t.ef(w,v,0)
t=q.kQ(t)
w=new A.dE(new Float64Array(3))
w.bR(u)
v=new A.dE(new Float64Array(3))
v.bR(s)
u=new A.dE(new Float64Array(3))
u.bR(r)
s=new A.dE(new Float64Array(3))
s.bR(t)
return new A9.PP(w,v,u,s)},
e9e(d,e){var w,v,u,t,s,r,q=[e.a,e.b,e.c,e.d]
for(w=D.N,v=0;v<4;++v){u=q[v]
t=B.eqR(u,d).a
s=u.a
r=t[0]-s[0]
s=t[1]-s[1]
if(Math.abs(r)>Math.abs(w.a))w=new A.v(r,w.b)
if(Math.abs(s)>Math.abs(w.b))w=new A.v(w.a,s)}return new A.v(B.Dm(w.a),B.Dm(w.b))},
dTF(d,e){var w
switch(e.a){case 0:w=new A.v(d.a,0)
break
case 1:w=new A.v(0,d.b)
break
default:w=null}return w},
eFw(d,e){if(d.u(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?D.F:D.B},
e7D(d){return new A.af(B.Dm(d.a),B.Dm(d.b),B.Dm(d.c),B.Dm(d.d))},
a8v:function a8v(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4,a5){var _=this
_.e=d
_.f=e
_.r=f
_.w=g
_.y=h
_.z=i
_.Q=j
_.as=k
_.at=l
_.ch=m
_.CW=n
_.cx=o
_.cy=p
_.db=q
_.dx=r
_.dy=s
_.fr=t
_.fx=u
_.fy=v
_.go=w
_.id=a0
_.k1=a1
_.k2=a2
_.k3=a3
_.k4=a4
_.a=a5},
WW:function WW(d,e,f,g){var _=this
_.e=_.d=$
_.f=d
_.r=e
_.x=_.w=null
_.Q=_.z=_.y=$
_.ay=_.ax=_.at=_.as=null
_.CW=_.ch=0
_.cx=null
_.db=_.cy=$
_.dx=null
_.dy=$
_.fr=1
_.go=_.fy=_.fx=null
_.el$=f
_.bQ$=g
_.c=_.a=null},
bk9:function bk9(){},
aMo:function aMo(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
ahC:function ahC(d,e){this.a=d
this.b=e},
ai3:function ai3(){},
ef8(d,e){if(A.eC(d,D.bQ,x.aD)!=null)return e
return B0.ers(e,d,C.c5O,null)},
aKp:function aKp(){},
brY:function brY(d,e){this.a=d
this.b=$
this.c=e},
bs2:function bs2(d,e){this.a=d
this.b=e},
bs3:function bs3(d,e,f){this.a=d
this.b=e
this.c=f},
bs0:function bs0(d,e){this.a=d
this.b=e},
bs1:function bs1(d,e,f){this.a=d
this.b=e
this.c=f},
bs_:function bs_(d,e,f){this.a=d
this.b=e
this.c=f},
bs4:function bs4(d){this.a=d},
bs5:function bs5(d,e,f){this.a=d
this.b=e
this.c=f},
brZ:function brZ(d,e){this.a=d
this.b=e},
a1D:function a1D(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bs6:function bs6(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=!1},
bs7:function bs7(){},
bs8:function bs8(d){this.a=d},
bs9:function bs9(d){this.a=d},
eSS(d,e){var w,v,u,t,s,r,q
if(!isFinite(e)||e<=0||!d.gKQ(0))return null
w=d.a
v=w*e
u=d.b
t=u*e
s=(d.c-w)*e
r=(d.d-u)*e
if(!isFinite(v)||!isFinite(t)||!isFinite(s)||!isFinite(r))return null
w=D.l.a8(v)
u=D.l.a8(t)
q=D.l.a8(s)
return new A.aQP([D.l.a8(r),q,w,u])},
edC(a6,a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=a6.a,a3=a6.b,a4=a7.nG(0,-a2,-a3),a5=B.eSS(a4,a8)
if(a5==null)return null
w=a5.a
v=w[2]
u=w[3]
t=w[1]
s=w[0]
r=new B.uw(a6,a7,a8,v,u,t,s)
if(t<1||s<1||a9<=t*s)return r
q=(a6.c-a2)*a8
p=(a6.d-a3)*a8
if(!isFinite(q)||!isFinite(p))return null
o=D.l.eL(a4.a*a8)
n=D.l.eL(a4.b*a8)
m=D.l.fA(a4.c*a8)
l=D.l.fA(a4.d*a8)
k=D.l.fA(q)
j=D.l.fA(p)
i=new B.dLz(k,m,o,j,l,n)
if(i.$1(0)>a9)return r
h=Math.min(64,D.l.ah(Math.min(w[1],w[0]),8))
for(g=0;g<h;){f=D.m.ah(g+h+1,2)
if(i.$1(f)<=a9)g=f
else h=f-1}e=Math.max(0,o-g)
d=Math.max(0,n-g)
a0=Math.min(k,m+g)-e
a1=Math.min(j,l+g)-d
a2+=e/a8
a3+=d/a8
return new B.uw(a6,new A.af(a2,a3,a2+a0/a8,a3+a1/a8),a8,e,d,a0,a1)},
uw:function uw(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dLz:function dLz(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
ePX(d,e,f){var w=null
return B.ef8(d,A.r(w,A.aR(A.x(A.a([new B.ahA(new B.dLC(e,f,!0),w)],x.p),D.j,w,D.d,D.E,0,D.i),w,w,w),D.h,D.zk,w,w,w,w,w,w,w,w,w,w))},
dLC:function dLC(d,e,f){this.a=d
this.b=e
this.c=f},
dLB:function dLB(){},
ahA:function ahA(d,e){this.c=d
this.a=e},
ahB:function ahB(d){this.d=d
this.c=this.a=null},
aai:function aai(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aOm:function aOm(d){this.d=d
this.c=this.a=null},
cqH:function cqH(d){this.a=d},
cqG:function cqG(d){this.a=d},
cqI:function cqI(d){this.a=d},
a_i:function a_i(d,e){var _=this
_.a=d
_.b=-1/0
_.c=1/0
_.e=_.d=0
_.f=e},
bRJ:function bRJ(d,e,f){this.a=d
this.b=e
this.c=f},
bRI:function bRI(d,e){this.a=d
this.b=e},
bRK:function bRK(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bRG:function bRG(d){this.c=d
this.d=0},
bRH:function bRH(d,e){this.a=d
this.b=e},
btP:function btP(d){this.c=d
this.d=0},
btQ:function btQ(d,e){this.a=d
this.b=e},
Ll:function Ll(d,e,f){this.c=d
this.d=e
this.a=f},
aWj:function aWj(){this.c=this.a=this.d=null},
dwB:function dwB(d,e){this.a=d
this.b=e},
dwA:function dwA(){},
a7V:function a7V(d){this.a=d},
aa9:function aa9(d,e){this.a=d
this.b=e},
btq:function btq(){},
btp:function btp(d,e,f){this.a=d
this.b=e
this.d=f},
Y0:function Y0(d,e){this.a=d
this.b=e},
btv:function btv(d){this.a=d},
bt3:function bt3(d,e){this.a=d
this.b=e},
aCJ:function aCJ(d,e,f){this.a=d
this.b=e
this.c=f},
bF9:function bF9(d){this.a=d},
bFa:function bFa(d){this.a=d},
e2K(d){var w=$.aD()
return new B.aaa(d,A.au(x.cl),w)},
aaa:function aaa(d,e,f){var _=this
_.a=d
_.r=_.f=_.e=_.d=_.c=_.b=0
_.w=e
_.y=_.x=!1
_.Y$=0
_.a1$=f
_.b_$=_.bb$=0},
bte:function bte(d){this.a=d},
btf:function btf(d,e,f){this.a=d
this.b=e
this.c=f},
aab:function aab(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
e74(d,e,f){var w,v=d==null?null:d.b
if(v==null)v=0
w=e==null?null:e.b
return new B.SR(null,v+(w==null?0:w),d,e,f.i("SR<0>"))},
eA8(d){return d.length===0},
eG7(d,e){return d===e},
eDg(d,e,f){var w=d.a5_(0,e,!0)
return w},
azJ:function azJ(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=null
_.f=0
_.r=h
_.w=i
_.z=_.y=_.x=null
_.Q=0
_.as=1
_.ax=!1
_.cx=_.ch=_.ay=null
_.dy=_.cy=!1
_.go=_.fy=_.fx=null
_.id=j
_.k1=k
_.k2=l},
z9:function z9(){},
cqF:function cqF(d,e){this.a=d
this.b=e},
cqA:function cqA(d,e){this.a=d
this.b=e},
cqC:function cqC(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cqB:function cqB(d){this.a=d},
cqE:function cqE(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cqD:function cqD(d,e){this.a=d
this.b=e},
wK:function wK(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=0
_.$ti=g},
SR:function SR(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.$ti=h},
aS7:function aS7(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
e7c(){var w=x.S
return new B.cqi(A.au(w),A.H(w,x.m),A.H(w,x.hU),A.H(w,x.cu),A.H(w,x.kV),A.H(w,x.lf),A.H(w,x.gd),A.H(w,x.n5),A.H(w,x.dd))},
e7e(d){var w
d.a.toString
w=d.cu
if(w!=null)w.T(0)
d.cX=!1
d.eA=null
return},
dT4(d,e,f){d.a.toString
return e},
eAm(d){var w=d.x
d.eA=null
if(w!=null)d.a.toString
return},
eAq(d){return new B.cqX(d)},
eAl(d,e){d.dc=d.en=null
d.a.toString
return!1},
e7d(d,e,f){d.a.toString
return!1},
eAt(d){return new B.cr_(d)},
eAo(d){return new B.cqV(d)},
eAp(d){return new B.cqW(d)},
eAi(d,e,f,g){var w,v,u,t=null
d.a.toString
A:{if(D.vB.u(0,f)){w=d.P
if(w==null){w=d.ax
w.toString}B.Ge(d,t,D.dn,w-1)
return!0}if(D.vA.u(0,f)){w=d.P
if(w==null){w=d.ax
w.toString}B.Ge(d,t,D.dn,w+1)
return!0}if(D.Qt.u(0,f)){w=$.h9.dc$
w===$&&A.f()
w=w.a
v=A.N(w).i("bp<2>")
u=new A.bp(w,v).k(0,D.lA)||new A.bp(w,v).k(0,D.mx)?-1:1
w=d.P
if(w==null){w=d.ax
w.toString}B.Ge(d,t,D.dn,w+u)
return!0}if(D.pn.u(0,f)){B.Ge(d,t,D.dn,1)
return!0}if(D.pm.u(0,f)){w=d.w.Q
w===$&&A.f()
w=w.length
d.a.toString
B.Ge(d,C.H0,D.dn,w)
return!0}if(D.akq.u(0,f)){w=$.h9.dc$
w===$&&A.f()
w=w.a
v=A.N(w).i("bp<2>")
if(!(new A.bp(w,v).k(0,D.nD)||new A.bp(w,v).k(0,D.po))){w=$.h9.dc$
w===$&&A.f()
w=w.a
v=A.N(w).i("bp<2>")
w=new A.bp(w,v).k(0,D.kM)||new A.bp(w,v).k(0,D.lz)}else w=!0
if(w){B.e7g(d,D.dn,!1,t)
return!0}break A}if(D.Qw.u(0,f)){w=$.h9.dc$
w===$&&A.f()
w=w.a
v=A.N(w).i("bp<2>")
if(!(new A.bp(w,v).k(0,D.nD)||new A.bp(w,v).k(0,D.po))){w=$.h9.dc$
w===$&&A.f()
w=w.a
v=A.N(w).i("bp<2>")
w=new A.bp(w,v).k(0,D.kM)||new A.bp(w,v).k(0,D.lz)}else w=!0
if(w){B.e7f(d,D.dn,!1,t)
return!0}break A}if(D.lx.u(0,f)){B.aOo(d,new B.cqP(d))
return!0}if(D.ly.u(0,f)){B.aOo(d,new B.cqQ(d))
return!0}if(D.kK.u(0,f)){B.aOo(d,new B.cqR(d))
return!0}if(D.kL.u(0,f)){B.aOo(d,new B.cqS(d))
return!0}if(D.Gq.u(0,f)){w=$.h9.dc$
w===$&&A.f()
w=w.a
v=A.N(w).i("bp<2>")
if(!(new A.bp(w,v).k(0,D.nD)||new A.bp(w,v).k(0,D.po))){w=$.h9.dc$
w===$&&A.f()
w=w.a
v=A.N(w).i("bp<2>")
w=new A.bp(w,v).k(0,D.kM)||new A.bp(w,v).k(0,D.lz)}else w=!0
if(w){d.FE()
return!0}break A}if(D.Gr.u(0,f)){w=$.h9.dc$
w===$&&A.f()
w=w.a
v=A.N(w).i("bp<2>")
if(!(new A.bp(w,v).k(0,D.nD)||new A.bp(w,v).k(0,D.po))){w=$.h9.dc$
w===$&&A.f()
w=w.a
v=A.N(w).i("bp<2>")
w=new A.bp(w,v).k(0,D.kM)||new A.bp(w,v).k(0,D.lz)}else w=!0
if(w){d.OU()
return!0}}}return!1},
eAr(d){return new B.cqY(d)},
aOo(d,e){var w=d.ge7(),v=w.a,u=new A.cX(new Float64Array(16))
u.bR(v)
e.$1(u)
w.cd(0,B.za(w.ax,B.za(d,u,null,!0),null,!1))},
eAn(d){return new B.cqU(d)},
eAk(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=$.h9.dc$
k===$&&A.f()
k=k.a
m=A.N(k).i("bp<2>")
if(new A.bp(k,m).k(0,D.kM)||new A.bp(k,m).k(0,D.lz))d.a.toString
d.aij()
try{k=$.h9.dc$
k===$&&A.f()
k=k.a
m=A.N(k).i("bp<2>")
if(new A.bp(k,m).k(0,D.kM)||new A.bp(k,m).k(0,D.lz)){w=-(e.giX().a+e.giX().b)/120
v=Math.pow(1.2,w)
d.a.toString
u=1
t=(v-1)*u+1
k=d.a1
if(k!=null){m=d.d
m.toString
l=e.gbk(e)
m=m.a
m.toString
l=B.dT3(m,l)
l.toString
m=d.at
m===$&&A.f()
k.aWM(0,t,l,m)}return}k=d.a.f
s=k.rx
r=-e.giX().a
q=-e.giX().b
k=$.h9.dc$
k===$&&A.f()
k=k.a
m=A.N(k).i("bp<2>")
if((new A.bp(k,m).k(0,D.lA)||new A.bp(k,m).k(0,D.mx))&&!J.A(q,0)&&J.A(r,0)){r=q
q=0}p=r*s
o=q*s
n=null
d.a.toString
n=new A.v(p,o)
if(B.e7d(d,J.A(s,0)?n:J.ekA(n,s),!1))return
k=d.a1
if(k!=null){m=n
l=d.at
l===$&&A.f()
k.c7e(0,m,l)}}finally{d.ak2()}},
eAu(d){return new B.cr0(d)},
eAj(d,e){var w,v,u,t,s
d.a.toString
d.aij()
try{d.a.toString
w=1
v=(e.gi4(e)-1)*w+1
u=d.a1
if(u!=null){t=e.geG()
s=d.at
s===$&&A.f()
u.aWM(0,v,t,s)}}finally{d.ak2()}},
eAs(d){return new B.cqZ(d)},
za(d,e,f,g){var w
if(d.x!=null){w=d.as==null
if(!w)if(!g)d.a.toString}else w=!0
if(w)return e
d.a.toString
w=d.as
w.toString
return d.adP(e,f,w)},
dT0(d,e,f,g){var w,v,u,t=new A.dE(new Float64Array(3))
t.ef(-e.a*g+f.a/2,-e.b*g+f.b/2,0)
w=A.bwu()
v=new Float64Array(3)
new A.dE(v).ef(g,g,g)
u=new A.cX(new Float64Array(16))
u.abG(t,w)
u.mU(v[0],v[1],v[2],1)
return u},
dT1(d,e,f,g){var w,v,u
if(f==null)f=0
w=d.as
v=f*2
u=Math.min((w.a-v)/(e.c-e.a),(w.b-v)/(e.d-e.b))
if(!isFinite(u))u=d.ge7().a.a[0]
if(g!=null&&u>g)u=g
w=e.gbl()
v=d.as
v.toString
return B.dT0(d,w,v,u)},
eAf(d,e,f,g){var w=d.as.fq(0,g),v=f.c,u=f.a,t=v-u,s=w.a,r=Math.min(t,s),q=f.d,p=f.b,o=q-p,n=w.b,m=Math.min(o,n)
switch(e.a){case 0:return new A.af(u,p,u+t,p+m)
case 1:return new A.af(u,p,u+r,p+o)
case 2:v-=r
return new A.af(v,p,v+r,p+o)
case 3:v=q-m
return new A.af(u,v,u+t,v+m)
case 4:return new A.af(u,p,u+s,p+n)
case 5:v=f.gaWd().a-r/2
return new A.af(v,p,v+s,p+n)
case 6:v-=r
return new A.af(v,p,v+s,p+n)
case 7:v=f.gbl().b-m/2
return new A.af(u,v,u+s,v+n)
case 8:return A.eq(f.gbl(),m,r)
case 9:v-=r
u=f.gbl().b-m/2
return new A.af(v,u,v+s,u+n)
case 10:v=q-m
return new A.af(u,v,u+s,v+n)
case 11:v=f.gbl().a-r/2
q-=m
return new A.af(v,q,v+s,q+n)
case 12:v-=r
q-=m
return new A.af(v,q,v+s,q+n)
case 13:return f}},
e7h(d){var w=d.x
w=w==null?null:w.c
return w==null?0:w},
eAd(d,e,f,g){var w,v,u,t,s,r=e==null
if(r){d.a.toString
w=C.Rz}else w=e
v=d.x.a[f-1].dZ(B.e7h(d))
if(w===C.don){r=v.gbl()
u=d.as
u.toString
return B.dT0(d,r,u,g)}if(r)t=d.Y
else{d.a.toString
t=D.W}s=B.eoJ(t,v)
return B.dT1(d,B.eAf(d,w,s,g),null,g)},
a1G(d,e,f){var w=0,v=A.l(x.H)
var $async$a1G=A.h(function(g,h){if(g===1)return A.i(h,v)
for(;;)switch(w){case 0:w=2
return A.b(B.aOn(d,e,null,f,null),$async$a1G)
case 2:return A.j(null,v)}})
return A.k($async$a1G,v)},
aOn(d,e,f,g,h){return B.eAc(d,e,f,g,h)},
eAc(a0,a1,a2,a3,a4){var w=0,v=A.l(x.y),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$aOn=A.h(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:e={}
e.a=null
q=null
p=new B.cqL(e,a0)
t=4
if(a1==null){u=!1
r=[1]
w=5
break}a0.eA=null
a0.ak3();++a0.r
k=a0.f
k===$&&A.f()
k.sB(0,k.a);--a0.r
a0.cH=null
o=B.za(a0,a1,a2,!0)
if(a3.a===0){a0.ge7().cd(0,o)
u=!0
r=[1]
w=5
break}n=new A.IF(a0.ge7().a,o)
j=n
e.a=new A.b1(k,j,A.N(j).i("b1<bu.T>"))
k.af(0,p)
m=a0.ax
i=null
if(a4==null){j=a0.y
if(!(j==null)){h=a0.as
h.toString
h=j.aTT(B.B2(o,h,0).gbl())
i=h}}l=i
g=new B.cqJ(e,a0,n,m,a4,l,a2)
q=g
a0.cH=g
k.z=D.dT
w=7
return A.b(k.jB(1,D.f9,a3).gaUm(),$async$aOn)
case 7:u=!0
r=[1]
w=5
break
r.push(6)
w=5
break
case 4:t=3
d=s.pop()
if(A.a0(d) instanceof A.a_m){u=!1
r=[1]
w=5
break}else throw d
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
e=e.a
if(e!=null)e.a.W(0,p)
if(q!=null){e=a0.cH
k=q
k=e==null?k==null:e===k
e=k}else e=!1
if(e)a0.cH=null
w=r.pop()
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$aOn,v)},
eAe(d,e,f){var w,v,u,t,s,r=d.ge7(),q=r.a,p=d.as
p.toString
w=B.B2(q,p,f)
q=e.a
p=e.b
if(w.k(0,new A.v(q,p))&&w.k(0,new A.v(e.c,e.d)))return r.a
v=e.c
u=w.c
t=w.a
s=u-t
if(v-q<=s&&e.d-p<w.d-w.b){if(!(q<t))q=v<u?t:t+v-u
v=w.b
if(!(p<v)){p=e.d
u=w.d
p=p<u?v:v+p-u}return B.dT1(d,new A.af(q,p,q+s,p+(w.d-v)).dZ(f/r.a.a[0]),null,null)}return B.dT1(d,e,f,null)},
eAg(d,e,f,g){var w=B.eAe(d,e,g)
if(w===d.ge7().a)return B.a1G(d,w,f)
return B.a1G(d,B.dT4(d,w,null),f)},
Ge(d,e,f,g){return B.eAh(d,e,f,g)},
eAh(d,e,f,g){var w=0,v=A.l(x.H),u,t,s
var $async$Ge=A.h(function(h,i){if(h===1)return A.i(i,v)
for(;;)switch(w){case 0:s={}
s.a=e
u=d.w.Q
u===$&&A.f()
t=u.length
s.b=null
if(g<1)s.b=1
else if(g!==1&&g>=t){s.b=t
if(e==null){d.a.toString
s.a=C.H0}g=t}else s.b=g
d.P=g
u=new B.cqM(s,d,d.ge7().a.a[0])
w=2
return A.b(B.aOn(d,u.$0(),s.a,f,u),$async$Ge)
case 2:if(i)d.ajC(s.b)
return A.j(null,v)}})
return A.k($async$Ge,v)},
cqN(d,e,f,g){var w=0,v=A.l(x.H),u,t,s,r
var $async$cqN=A.h(function(h,i){if(h===1)return A.i(i,v)
for(;;)switch(w){case 0:r=new A.dE(new Float64Array(3))
r.ef(-e.a*g,-e.b*g,0)
u=A.bwu()
t=new Float64Array(3)
new A.dE(t).ef(g,g,g)
s=new A.cX(new Float64Array(16))
s.abG(r,u)
s.mU(t[0],t[1],t[2],1)
r=d.as
r.toString
d.YC(r,g)
r=d.as
r.toString
w=2
return A.b(B.a1G(d,d.adO(s,r),f),$async$cqN)
case 2:return A.j(null,v)}})
return A.k($async$cqN,v)},
cqT(d,e,f,g){var w=d.as
w.toString
d.YC(w,f)
w=d.as
w.toString
return B.a1G(d,B.dT4(d,B.dT0(d,e,w,f),null),g)},
e7g(d,e,f,g){var w=d.ge7(),v=w.a,u=d.as
u.toString
u=B.dRr(v,u)
return B.cqT(d,u,d.aBl(w.a.a[0],!1,!0),e)},
e7f(d,e,f,g){var w=d.ge7(),v=w.a,u=d.as
u.toString
u=B.dRr(v,u)
return B.cqT(d,u,d.aBl(w.a.a[0],!1,!1),e)},
dT5(d){var w=d.c.gav()
if(!(w instanceof A.av))return null
return w},
dT3(d,e){var w,v,u
try{w=B.dT5(d)
if(w==null)return null
v=w.fe(e)
return v}catch(u){return null}},
cqO(d,e){var w,v,u
try{w=B.dT5(d)
if(w==null)return null
v=A.dR(w.bP(0,null),e)
return v}catch(u){return null}},
LQ(d,e){var w,v,u,t=B.dT3(d,e)
if(t==null)return null
w=d.ge7().a.a
v=1/w[0]
u=w[12]
w=w[13]
return new A.v((t.a+-u)*v,(t.b+-w)*v)},
dT2(d,e){var w=d.ge7().a.a,v=w[0]
return new A.v(e.a*v+w[12],e.b*v+w[13])},
eEz(d,e,f,g){return B.ePX(d,e,f)},
e7j(d){var w,v=d.ge7().a,u=d.as
u.toString
w=B.B2(v,u,0)
u=d.a.f
return B.euj(w,(w.c-w.a)*u.y2,(w.d-w.b)*u.bw)},
aOq(d,e,f){var w,v=B.cqO(d,B.dT2(d,new A.v(e.a,e.b)))
if(v==null)return null
w=B.cqO(d,B.dT2(d,new A.v(e.c,e.d)))
if(w==null)return null
return A.wk(f.fe(v),f.fe(w))},
eAA(d,e,f){var w,v,u,t,s,r=d.ch
if(r)d.a.toString
if(!r)return
B.dT9(d,!0,!0)
r=d.ge7()
w=r.a
v=d.as
v.toString
u=B.B2(w,v,0)
t=d.dn
if(t==null||d.fD!==r.a.a[0]){d.dn=u.gbl()
d.fD=r.a.a[0]}else if(u.gbl().al(0,t).gdX()*r.a.a[0]>=8){d.mv=u.gbl().al(0,t)
d.dn=u.gbl()}w=d.a.f
v=B.e7j(d)
r=r.a.a[0]
s=d.c
s.toString
s=A.ab(s,null,x.w).w
d.a.toString
B.e7k(d,e,d.id,v,!0,D.qR,w.xr,r*s.b,u)},
eAG(d){return new B.crt(d)},
crr(d){return new B.crs(d)},
dT9(d,e,f){var w,v,u,t,s,r,q,p,o,n=null
if(d.R8==null)return
if(f){d.a.toString
w=d.ch&&d.y!=null&&d.as!=null}else w=!1
if(w){w=d.y
w.toString
v=d.ge7().a
u=d.as
u.toString
t=w.KN(B.B2(v,u,0))}else t=D.di
w=d.x1
s=w==null?n:w.a.a
w=d.x2
r=w==null?n:w.a.a
q=s!=null&&r!=null?Math.min(s,r):n
p=s!=null&&r!=null?Math.max(s,r):n
o=d.RG
w=o==null
v=!1
if((w?n:o.a)==q)if((w?n:o.b)==p){v=A.fn(w?n:o.c,t)
w=v}else w=v
else w=v
if(w)return
d.RG=new A.aQF(q,p,t)
w=A.au(x.S)
for(v=J.aj(t);v.t();)w.E(0,v.gC(v)+1)
if(q!=null)w.E(0,q)
if(p!=null)w.E(0,p)
v=d.R8
if(v!=null)v.cbr(w)},
e7k(d7,d8,d9,e0,e1,e2,e3,e4,e5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6=null
if(!B.a1H(d7,d9))return
d9.a=!1
w=x.t
v=A.a([],w)
u=A.a([],x.jm)
t=A.a([],w)
s=A.a([],w)
d7.a.toString
r=C.tC.jS()
r.b=D.aX
d7.a.toString
if(e0==null)e0=e5
w=d9===d7.id
q=w?A.H(x.S,x.fL):d6
p=x.S
o=J.bB(d7.y.KN(e5),new B.cr9(),p).dd(0)
d9.b=o
n=o.cg(0,0,new B.cra(d7,e5))
for(o=d9.b,o=A.dc(o,o.r,A.N(o).c),m=d9.r,l=o.$ti.c;o.t();){k=o.d
j=m.h(0,k==null?l.a(k):k)
if((j==null?d6:j.a)===C.H1)j.b.T(0)}o=d9.w
m=A.N(o).i("bs<1>")
m=A.G(new A.bs(o,m),m.i("J.E"))
l=m.length
i=0
for(;i<m.length;m.length===l||(0,A.I)(m),++i){h=m[i]
if(!d9.b.k(0,h)){k=o.H(0,h)
if(k!=null){k.a.T(0)
k.b.T(0)}}}g=d7.y.KN(e0)
if(w){d7.a.toString
w=d7.gGK()
o=A.a([],x.G)
for(m=J.aj(g);m.t();){l=m.gC(m)
k=d7.w.Q
k===$&&A.f()
o.push(k[l])}o=w.gahj()
w.a.a.toString
o.cal(C.cuc)
f=w.e
if(f!=null)o=o.b.h(0,f.gc_())!==f
else o=!1
if(o){w.d=w.e=null
w.c=D.a3}}w=J.cU(g)
e=w.dK(g,new B.crb(),p).dd(0)
d=new B.cr8(e5,new B.crk(e5),new B.crj(e5,d7))
o=d9.c
m=A.N(o)
l=m.i("bt<1,2>")
a0=A.G(new A.bt(o,l),l.i("J.E"))
D.c.b9(a0,new B.crc(d,d7))
for(l=a0.length,i=0;i<a0.length;a0.length===l||(0,A.I)(a0),++i){a1=a0[i]
k=a1.b.c
if(k!=null){a2=a1.a
a3=d9.b.k(0,a2)
k.aaD(e.k(0,a2),a3)}}l=d9.e
k=A.N(l)
a2=k.i("bt<1,2>")
a2=A.G(new A.bt(l,a2),a2.i("J.E"))
a3=a2.length
i=0
for(;i<a2.length;a2.length===a3||(0,A.I)(a2),++i){a1=a2[i]
a4=d9.b.k(0,a1.a)
a5=a1.b.c
if(a5!=null)a5.aaD(a4,a4)}for(a2=A.cl(d9.gapy(),p),a3=d9.x,a2.v(0,new A.bs(a3,A.N(a3).i("bs<1>"))),a3=d9.y,a2.v(0,new A.bs(a3,A.N(a3).i("bs<1>"))),a2=A.dc(a2,a2.r,A.N(a2).c),a3=a2.$ti.c;a2.t();){a5=a2.d
if(a5==null)a5=a3.a(a5)
if(!e.k(0,a5)){d9.Tf(a5)
d9.a5F(a5)}}p=A.cl(new A.bs(o,m.i("bs<1>")),p)
p.v(0,new A.bs(l,k.i("bs<1>")))
D.c.v(v,new A.S(p,new B.crd(e),A.N(p).i("S<1>")))
d7.a.toString
for(w=w.gS(g),p=q!=null,m=r!==null,k=d8.c,a2=x.bE,a6=d6,a7=a6;w.t();){a3=w.gC(w)
a8=d7.x.a[a3]
a5=d7.w.Q
a5===$&&A.f()
a9=a5[a3]
if(a7==null)a7=a9.gc_()
a6=a9.gc_()
if(!a9.giS())t.push(a9.gc_())
b0=o.h(0,a9.gc_())
b1=l.h(0,a9.gc_())
b2=d7.a.f.RG
if(b2==null)b2=new B.cre(d7)
a3=d7.c
a3.toString
a5=d7.d
a5.toString
b3=b2.$4(a3,a9,a5,d7.bb.f)
b4=B.dT6(d7,b3,a9.gde(a9),a9.gbd(a9),a9.gde(a9)*a9.gbd(a9)*d9.b.a)
if(m){d7.a.toString
d8.di(new A.af(a8.a+2-2,a8.b+2-2,a8.c+2+2,a8.d+2+2),r)}d7.a.toString
a3=b0==null
if(a3)s.push(a9.gc_())
a5=!a3
if(a5){b5=b0.a
$.aH()
b6=new A.dd(D.b3,D.aX,D.b9,D.ba,D.b6)
b6.z=e2
d8.qR(b5,new A.af(0,0,b5.c,b5.d),a8,b6)}else{$.aH()
b5=new A.dd(D.b3,D.aX,D.b9,D.ba,D.b6)
b5.r=A.d8(d7.gai8()).gB(0)
d8.di(a8,b5)}b7=a9.gde(a9)>0&&a9.gbd(a9)>0?e4*Math.max((a8.c-a8.a)/a9.gde(a9),(a8.d-a8.b)/a9.gbd(a9)):0
b8=a3?d6:b0.b
if(b8==null)b8=0
b9=(b8>b4||b8>=b7)&&b8<=B.dT6(d7,b3,a9.gde(a9),a9.gbd(a9),a9.gde(a9)*a9.gbd(a9))?b8:b4
if(!a9.giS())d7.a.toString
c0=!1
a3=!a5||b0.e||b0.b!==b9
c0=a3
if(c0)u.push(new A.aQK(a9,a8,b4))
a3=b7>b9
c1=a3?B.eAC(d7,d9,a9,e4,e5,n):d6
if(b7>b9&&b1!=null){a3=b1.f
c2=a3.a
J.bJ(k.save())
k.clipRect(A.jp(a8),$.vj()[1],!0)
a5=b1.a
a3=a3.b
if(!a8.u(0,c2)){b5=a8.a
b6=c2.a
c3=a8.c-b5
c4=c2.c-b6
c5=a8.b
c6=c2.b
c7=a8.d-c5
c8=c2.d-c6
c8=new A.af(b5+(a3.a-b6)*c3/c4,c5+(a3.b-c6)*c7/c8,b5+(a3.c-b6)*c3/c4,c5+(a3.d-c6)*c7/c8)
a3=c8}b5=new A.dd(D.b3,D.aX,D.b9,D.ba,D.b6)
b5.z=e2
d8.qR(a5,new A.af(0,0,a5.c,a5.d),a3,b5)
k.restore()}if(p&&d9.b.k(0,a9.gc_())){a3=a9.gc_()
q.m(0,a3,B.eAx(d7,!0,c0,a9,b1,c1,b0,c0?b4:b9,a8))}h=a9.gc_()
d7.a.toString
c9=B.ajb(d7,h,!0,new B.crf(d9,h,d7))
if(c9!=null){d0=d7.bAS(a9.gc_())
if(d0!=null){a3=d7.c
a3.toString
a5=A.aB(a3).X.b
if(a5==null){a3=a3.a_(a2)
a3=(a3==null?D.nj:a3).x
d1=a3}else d1=a5
if(d1==null)d1=D.Cg
for(a3=new A.o8(d0.aQM().a()),a5=a8.a,b5=a8.c-a5,b6=a8.b,c3=a8.d-b6;a3.t();){c4=a3.b
c5=c4.a
c6=c5.b
c7=c4.b
c7=B.Y2(B.Y3(c5.a.c,c6+c4.c,c6+c7),a9,new A.ao(b5,c3))
c6=new A.dd(D.b3,D.aX,D.b9,D.ba,D.b6)
c6.r=d1.gB(0)
d8.di(new A.af(c7.a+a5,c7.b+b6,c7.c+a5,c7.d+b6),c6)}}}d7.gGK().a.a.toString
a3=d7.a.f.aC
if(a3!=null)for(i=0;i<1;++i)a3[i].$3(d8,a8,a9)}D.c.b9(u,new B.crg(d))
if(D.c.aO(u,new B.crh(d9))){w=d9.gapy()
w=A.G(w,A.N(w).c)
o=w.length
i=0
for(;i<w.length;w.length===o||(0,A.I)(w),++i){h=w[i]
if(!d9.b.k(0,h))d9.aOI(h,!1)}}for(w=u.length,d2=!1,i=0;i<u.length;u.length===w||(0,A.I)(u),++i){d3=u[i]
d2=B.eAB(d7,d9,d3.a,d3.c,d2)||d2}if(v.length!==0){d4=d7.ax
if(d4!=null&&d4>0){w=d7.w.Q
w===$&&A.f()
d5=w[d4-1]
d9.c9w(v,e3,d5,new B.cri(d7,d5))}}d7.a.toString
if(p){d7.eu=new B.cpU(d7.cy,e5,q)
w=d7.d
if(w!=null)w.gDi().eP(0)}},
eAx(d,e,f,g,h,i,j,k,l){var w,v=null
if(!g.giS())return new B.SW(l,C.fnP,v,0,D.cz)
if(i!=null){w=i.a?h:v
return new B.SW(l,C.fnR,w,i.c,i.b)}if(g.gde(g)*k<1||g.gbd(g)*k<1)return new B.SW(l,C.fnO,v,0,D.cz)
return new B.SW(l,C.fnQ,f?v:j,k,D.cz)},
eAy(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=a3.w
if(a3.c==null||a2==null)return C.RC
w=a3.a
if(!w.c.b.u(0,a3.ic))return C.rG
v=a3.x
u=a3.y
if(!a3.ch||v==null||u==null||a3.as==null)return C.rG
w=a3.ge7().a
t=a3.as
t.toString
s=B.B2(w,t,0)
r=u.KN(s)
w=J.P(r)
if(w.gad(r))return C.doB
q=a3.eu
if(q==null||q.a!==a3.cy||!q.b.u(0,s)||q.c.a!==w.gD(r))return C.rG
p=a3.id
A:for(w=w.gS(r),t=q.c,o=v.a,n=p.y,m=p.e,l=p.x,k=p.c,j=a3.CW.d,i=!1;w.t();){h=w.gC(w)
g=h+1
f=t.h(0,g)
if(f==null||!f.a.u(0,o[h]))return C.rG
e=!0
switch(f.b.a){case 0:continue A
case 1:d=a2.Q
d===$&&A.f()
if(!d[h].giS()&&j.V(0,g)){i=e
continue A}return C.rG
case 2:a0=f.c
if(a0!=null&&k.h(0,g)===a0&&!a0.e)continue A
h=l.h(0,g)
h=h==null?null:h.c
if(h===f.d){i=e
continue A}return C.rG
case 3:a0=f.c
if(a0!=null&&m.h(0,g)===a0&&!a0.e)continue A
a1=n.h(0,g)
if(a1!=null){h=a1.c
h=h.b.u(0,f.e)&&h.c===f.d}else h=!1
if(h){i=e
continue A}return C.rG}}return i?C.doC:C.doD},
eAI(d){d.a.toString
return!1},
eAD(d,e){var w=A.aB(e).X.b
if(w==null){w=e.a_(x.bE)
w=(w==null?D.nj:w).x}return w==null?D.Cg:w},
ajb(d,e,f,g){var w,v=null,u=d.w,t=!0
if(u!=null){d.a.toString
t=u.Q
t===$&&A.f()
t=e>t.length}if(t)return v
t=u.Q
t===$&&A.f()
if(!t[e-1].giS())return v
t=d.p4
w=t==null?v:t.fR(0,e)
if(w!=null)return w
B.aOr(d,e,!1,g==null&&f?B.eAF(d):g)
return v},
aOr(d,e,f,g){var w,v,u,t=d.w,s=d.p4,r=new B.cr7(d,t,f,d.db),q=!0
if(t!=null)if(s!=null)if(r.$0()){q=t.Q
q===$&&A.f()
q=e>q.length}if(q)return A.du(null,x.Q)
q=t.Q
q===$&&A.f()
if(!q[e-1].giS())return A.du(null,x.Q)
w=s.fR(0,e)
if(w!=null)return A.du(w,x.Q)
q=d.rx
v=q.h(0,e)
if(v!=null&&!f)return v
u=A.ed()
u.sf1(B.aE5(d,new B.cr5(r,e,t,s,g,d),x.Q).fi(new B.cr6(d,e,u)))
r=u.bj()
q.m(0,e,r)
return r},
eAz(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
if(d.ap!==C.JC&&B.aOu(d))return!1
if(d.w==null||d.x==null)return!1
for(w=d.y.amk(e),v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u]
s=d.x.a[t]
if(!s.k(0,e))continue
r=d.w.Q
r===$&&A.f()
q=r[t]
p=B.ajb(d,q.gc_(),!1,null)
if(p==null)continue
for(r=p.d,o=r.$ti,r=new A.bi(r,r.gD(0),o.i("bi<b0.E>")),n=s.a,m=s.c-n,l=s.b,k=s.d-l,o=o.i("b0.E");r.t();){j=r.d
j=B.Y2((j==null?o.a(j):j).d,q,new A.ao(m,k))
if(new A.af(j.a+n-3,j.b+l-3,j.c+n+3,j.d+l+3).k(0,e))return!0}}return!1},
eAE(d){return new B.crp(d)},
jT(d,e){var w
if(e)d.z=!0
d.p1.E(0,d.ge7().a)
w=d.d
if(w!=null)w.gDi().eP(0)},
eAF(d){return new B.crq(d)},
e7i(d,e){var w=Math.max(0,Math.max(e.a-d.c,d.a-e.c)),v=Math.max(0,Math.max(e.b-d.d,d.b-e.d))
return w*w+v*v},
dT6(d,e,f,g,h){var w
if(d.a.f.y1==null)return e
if(!isFinite(e)||e<=0||!isFinite(f)||!isFinite(g)||f<=0||g<=0)return 0
w=Math.max(1,D.m.ah(Math.min(d.gkr().a,d.a.f.xr),12))
return Math.max(1/Math.min(f,g),Math.min(e,Math.sqrt(w/Math.max(f*g,h))))},
e7l(d,e,f,g,h,i){var w,v
if(!B.a1H(d,e)){g.p()
return!1}w=g.a
v=h.bWt(0,!0,e.b.k(0,f),new B.cro(d,i,e,f,g),w.c*w.d*8)
if(v==null){e.a=!0
g.p()
return!1}g.c=v
return!0},
eAB(d,e,f,g,h){var w,v,u,t
if(!B.a1H(d,e))return!1
w=f.gde(f)*g
v=f.gbd(f)*g
if(w<1||v<1)return!1
if(!B.dT7(d,e.x,f.gc_(),g))return!1
if(!e.c.V(0,f.gc_()))u=!h||e.b.k(0,f.gc_())
else u=!1
if(u){B.aOp(d,e,f,w,v,g)
return!1}u=e.d
t=u.h(0,f.gc_())
if(t!=null)t.T(0)
t=d.c==null
if(!t)d.a.toString
if(t)return!1
u.m(0,f.gc_(),A.cA(d.a.f.cu.e,new B.crl(d,e,f,w,v,g)))
return!0},
aOp(d,e,f,g,h,i){return B.eAv(d,e,f,g,h,i)},
eAv(d,e,f,g,a0,a1){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j,i,h
var $async$aOp=A.h(function(a2,a3){if(a2===1){s.push(a3)
w=t}for(;;)switch(w){case 0:h={}
h.a=g
h.b=a0
h.c=a1
if(!B.a1H(d,e)){w=1
break}if(!B.dT7(d,e.x,f.gc_(),a1)){w=1
break}q=a1
l=e.c.h(0,f.gc_())
if(l!=null&&!l.e&&l.b===a1){w=1
break}p=f.a6a()
o=e.b.k(0,f.gc_())?C.RA:C.H1
if(!e.bVc(f.gc_(),p,o)){w=1
break}e.bTO(f.gc_(),p)
n=null
m=0
t=3
w=6
return A.b(A.dQE(new B.cr1(h,d,p,n,f,e,o,q,m),x.H),$async$aOp)
case 6:r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
h=f.gc_()
e.r.H(0,h)
k=e.f
j=k.h(0,h)
i=j==null
if(!i)J.l5(j,p)
i=i?null:J.bE(j)
if(i===!0)k.H(0,h)
if(d.c!=null&&p.a)B.jT(d,!1)
if(d.c!=null&&e===d.id){h=d.d
if(h!=null)h.gDi().eP(0)}w=r.pop()
break
case 5:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$aOp,v)},
eAC(d,a0,a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e={}
e.a=a2
if(!B.a1H(d,a0))return f
w=d.x.a[a1.gc_()-1]
v=w.fZ(a3)
u=v.c-v.a
t=v.d-v.b
a2=B.dT6(d,a2,u,t,a4)
e.a=a2
if(u<1||t<1)return f
s=B.edC(w,v,a2,0)
r=s==null
if(!r)q=s.f<1||s.r<1
else q=!1
if(q)return f
p=Math.min(d.gkr().a,d.a.f.xr)
o=a4>0?u*t/a4:0
u=r?f:s.f*s.r
if(u==null)u=0
n=Math.max(u,D.l.eL(p/12*o))
u=new B.crn(e,n,w,v)
m=a0.e.h(0,a1.gc_())
if(m!=null&&!m.e&&u.$1(m.f)){a0.aOH(a1.gc_())
return new A.a1V(!0,m.f.b,e.a)}t=a0.w
l=t.h(0,a1.gc_())
if(l!=null&&!l.b.a&&u.$1(l.c))return new A.a1V(!1,l.c.b,e.a)
r=a0.y
q=r.h(0,a1.gc_())
k=q==null?f:q.c
j=k!=null&&u.$1(k)?k:B.edC(w,v,e.a,Math.min(n,D.m.ah(d.gkr().ca3(),12)))
if(j==null)return f
i=new A.a1V(!1,j.b,e.a)
if(!B.dT7(d,r,a1.gc_(),j))return i
e=t.h(0,a1.gc_())
if(e!=null){e.a.T(0)
e.b.T(0)}h=a1.a6a()
g=A.ed()
g.sf1(new B.aOl(A.cA(d.a.f.cu.f,new B.crm(a0,a1,g,d,h,j)),h,j))
t.m(0,a1.gc_(),g.bj())
return i},
cr2(d,e,f,g,h){return B.eAw(d,e,f,g,h)},
eAw(a3,a4,a5,a6,a7){var w=0,v=A.l(x.eG),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$cr2=A.h(function(a8,a9){if(a8===1){s.push(a9)
w=t}for(;;)switch(w){case 0:a1=new B.cr3(a3,a4,a7,a5,a6)
if(!a1.$0()){u=null
w=1
break}q=new B.cr4(a3,a7,a4,a5,a6)
f=a6.a
e=a6.c
p=(f.c-f.a)*e
o=(f.d-f.b)*e
if(!isFinite(p)||!isFinite(o)){q.$0()
u=null
w=1
break}n=a6.d
m=a6.e
l=a6.f
k=a6.r
if(l<1||k<1){u=null
w=1
break}j=0
a3.a.toString
j=(j|512)>>>0
i=null
f=a3.gkr()
d=a4.b.k(0,a5.gc_())&&a3.gkr().e<=a3.gkr().f
h=f.cbj(l*k*12,d)
if(h==null){a4.a=!0
u=null
w=1
break}t=4
f=a3.gai8()
a3.a.toString
w=7
return A.b(B.XZ(a5,C.vO,f,a7,null,j,o,p,k,C.RA,l,n,m),$async$cr2)
case 7:i=a9
if(i==null||!a1.$0()){if(i==null&&!a7.a)q.$0()
u=null
r=[1]
w=5
break}g=new B.LO(a6,i,e,A.n(a5.gde(a5))+"x"+A.n(a5.gbd(a5))+"/"+a5.gm3().a)
i=null
if(!a1.$0()){g.p()
u=null
r=[1]
w=5
break}if(!B.e7l(a3,a4,a5.gc_(),g,h,!0)){u=null
r=[1]
w=5
break}u=g
r=[1]
w=5
break
r.push(6)
w=5
break
case 4:t=3
a2=s.pop()
if(!a7.a)q.$0()
u=null
r=[1]
w=5
break
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
f=i
if(f!=null)f.p()
h.p()
w=r.pop()
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$cr2,v)},
dT7(d,e,f,g){var w,v=e.h(0,f)
if(v==null)return!0
if(J.A(v.c,g))return v.a<3&&!v.gaob()
w=e.H(0,f)
if(w!=null)w.p()
return!0},
dT8(d,e,f,g,h){var w=e.h(0,f),v=w==null
if(v||!J.A(w.c,g)){if(!v)w.p()
w=new B.rf(g,h.i("rf<0>"))
e.m(0,f,w)}w.c92(B.eAH(d))},
eAH(d){return new B.cru(d)},
e7u(d,e,f){d.ba=e
d.aY=f
B.jT(d,!1)},
eAO(d,e){if(d.bJ&&d.bf!==D.fR)return
d.ap=C.JC
d.aC=!1
d.ba=null
d.x1=B.a1I(d,B.LQ(d,e.a))
d.x2=null
B.LR(d,!0)
d.a2i()},
eAW(d){return new B.csI(d)},
eAX(d){return new B.csJ(d)},
eAV(d){return new B.csH(d)},
e7s(d,e){var w
if(d.ap!==C.JC)return
w=B.a1I(d,e)
if(w!=null){d.x2=w
B.LR(d,!0)}},
LR(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null
d.gV4()
w=d.x1
v=d.x2
if(w==null||v==null)d.aa=d.ae=null
else{u=w.a
t=u.a
s=v.a.a
if(t===s){s=d.w.Q
s===$&&A.f();--t
r=s[t]
q=d.x.a[t]
t=w.b
s=v.b
p=u.Fv(t,s)
o=u.c
n=B.btG(o[p.b],r,q)
m=p.gaRj()
m=m==null?i:m.f
d.aa=new B.ne(n,m==null?C.mD:m,C.vP,u,t)
t=B.btG(o[p.c-1],r,q)
o=p.gaTl()
o=o==null?i:o.f
d.ae=new B.ne(t,o==null?C.mD:o,C.RB,u,s)}else{u=t<s
l=u?w:v
k=u?v:w
u=l.a
t=l.b
s=u.c
o=s.length
s=s[t]
n=d.w.Q
n===$&&A.f()
m=u.a-1
m=B.btG(s,n[m],d.x.a[m])
o=new B.pC(u,t,o).gaRj()
s=o==null?i:o.f
d.aa=new B.ne(m,s==null?C.mD:s,C.vP,u,t)
u=k.a
t=k.b
s=u.c[t]
o=d.w.Q
o===$&&A.f()
n=u.a-1
n=B.btG(s,o[n],d.x.a[n])
o=new B.pC(u,0,t+1).gaTl()
s=o==null?i:o.f
d.ae=new B.ne(n,s==null?C.mD:s,C.RB,u,t)}}j=d.xr
if(j!=null)u=!j.a.u(0,d.x1)||!j.b.u(0,d.x2)
else u=!1
if(u)d.xr=null
if(e){d.aG0()
B.jT(d,!1)}},
a1I(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
if(e==null)return null
for(w=d.y.amk(e),v=w.length,u=e.a,t=e.b,s=d.p2,r=0;r<w.length;w.length===v||(0,A.I)(w),++r){q=w[r]
p=d.x.a[q]
if(!p.k(0,e))continue
o=d.w.Q
o===$&&A.f()
n=o[q]
m=B.ajb(d,q+1,!0,new B.cse(d))
if(m==null)continue
o=p.a
l=p.b
k=B.brE(new A.v(u+-o,t+-l),n,new A.ao(p.c-o,p.d-l))
j=s.aRA(m).aTU(m.c,k,8)
if(j!=null)return new B.IX(m,j)}return null},
aOu(d){var w
d.a.toString
w=d.bf
return w===D.dl},
a1H(d,e){var w=!1
if(d.c!=null){d.a.toString
w=e===d.id||d.tV}return w},
ajd(d,e){var w,v,u,t
if(d.tV===e)return
d.tV=e
if(e)return
w=d.k1
w.Te()
w.am3()
w.b.a6(0)
d.lV=d.mw=null
v=w.c
v=A.G(new A.bp(v,A.N(v).i("bp<2>")),x.m)
w=w.e
D.c.v(v,new A.bp(w,A.N(w).i("bp<2>")))
w=v.length
u=0
for(;u<v.length;v.length===w||(0,A.I)(v),++u){t=v[u].c
if(t!=null)t.aaD(!1,!1)}},
eAP(c2,c3,c4,c5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8=null,b9=new B.csx(c2,c3),c0=new B.csw(b9,c2,c3),c1=B.dT5(c2)
c2.a.toString
c2.gV4()
w=c1==null||c2.aa==null||c2.ae==null
if(w){B.ajd(c2,!1)
return c0.$0()}v=B.aOq(c2,c2.aa.a,c1)
u=B.aOq(c2,c2.ae.a,c1)
if(v==null||u==null){B.ajd(c2,!1)
return c0.$0()}t=b8
s=b8
r=b8
q=b8
p=b8
o=b8
n=b8
m=b8
if((B.aOu(c2)||c2.aT===D.dl)&&c2.ap!==C.JC){c2.a.toString
l=B.eAS(c2)
w=c2.aa
if(w!=null){if(c2.ap===C.hC)k=C.amS
else k=c2.hA===C.hC?C.amR:C.amQ
switch(w.b.a){case 0:case 3:s=c4.a-v.a
r=c4.b-v.b
break
case 1:t=v.c+0
r=c4.b-v.b
break
case 2:t=v.c+0
r=c4.b-v.b
break}n=l.$3(c3,w,k)}w=c2.ae
if(w!=null){if(c2.ap===C.i_)k=C.amS
else k=c2.hA===C.i_?C.amR:C.amQ
c2.a.toString
switch(w.b.a){case 0:case 3:q=u.c+0
p=u.d+0
break
case 1:o=c4.a-u.a
p=u.d+0
break
case 2:o=c4.a-u.a
p=u.d+0
break}m=l.$3(c3,w,k)}}else c2.hL=c2.jr=null
w=c2.ap
switch(w.a){case 2:w=c2.x1
w.toString
j=c2.x2
j.toString
w=w.as3(0,j)?C.hC:C.i_
break
case 3:w=c2.x1
w.toString
j=c2.x2
j.toString
w=w.as3(0,j)?C.i_:C.hC
break
default:break}i=new B.csy()
h=new B.csz(c4)
g=new B.csf(c4,h)
c2.a.toString
j=w===C.hC
f=!j
e=!f||w===C.i_
d=b8
if(e){if(j){e=c2.aa
e.toString
a0=e}else if(w===C.i_){e=c2.ae
e.toString
a0=e}else{if(c2.ao===C.hC){e=c2.aa
e.toString}else{e=c2.ae
e.toString}a0=e}e=c2.aT
if(e===D.dl){e=B.eAZ(c2)
a1=c2.d
a1.toString
a2=e.$3(a0,a1,C.BG)}else a2=!1
if(a2){a3=j?v:u
if(j){j=c2.hL
j.toString
a4=j}else{j=c2.jr
j.toString
a4=j}j=c2.lV
j=j==null?b8:new A.ao(j.c-j.a,j.d-j.b)
a5=g.$8$margin$marginOnBottom$marginOnTop(j,a3,a4,a0,c2.bG,10,80,20)
if(a5==null)a5=D.N
a6=c2.bG
j=c2.lV
j=j==null?b8:new A.ao(j.c-j.a,j.d-j.b)
if(j!=null){e=a6.a
a6=new A.v(e+(a5.a-(e-j.a/2)),a6.b)}j=B.eAU(c2)
a7=j.$3(a0,C.BG,a6)
a8=B.eAL(c2,c3,a7,C.BG)
l=B.eAT(c2)
d=l.$7(c3,a0,C.BG,a8,new A.ao(a7.c-a7.a,a7.d-a7.b),c2.bG,a5)
if(d!=null&&!i.$1(d)){j=c2.mw!=null?D.dn:D.Z
d=A.arN(b8,new B.Ll(d,new B.csg(c2,c3),new A.z("magnifier",x.O)),D.aF,j,C.fcJ,a5.a,b8,a5.b,b8)
c2.mw=c2.lV}}else c2.lV=c2.mw=null}j=d!=null
B.ajd(c2,j)
c2.a.toString
e=c2.aT
a1=c2.ba
a9=a1==null
b0=!a9
if(b0)b1=!0
else{b1=e===D.dl&&c2.aa!=null&&c2.ae!=null&&c2.ap===C.l0
if(b1)c2.aY=C.amN}e=!1
if(b1)if(c2.ap===C.l0){if(a9){e=c2.ao
e=e===C.hC||e===C.i_||c2.aC}else e=!0
e=e&&c5}if(e){b2=b0?c2.aU3(c3,a1):b8
e=c2.aK
if(!e&&b2!=null)b3=b2
else{if(e){c2.aK=!1
e=c2.jr
b3=e==null?b8:new A.v(e.c,e.d)
if(b3==null){e=c2.hL
b3=e==null?b8:e.gbl()}}else b3=b8
if(b3==null)b3=c2.bG
e=c2.hL
if(e!=null&&c2.jr!=null){a1=c2.aa
switch(a1==null?b8:a1.b){case C.mD:if(e.dZ(16).k(0,b3))b3=new A.v(v.a+0,v.d+8)
b4=v.jN(u)
if(b4.d-b4.b<60&&b4.c-b4.a<250){e=c2.jr
b3=new A.v(e.c,e.d)}e=c2.jr
if(e.dZ(16).k(0,b3))b3=new A.v(e.c,e.d)
break
case C.H2:case C.zu:b5=b3.al(0,e.gbl()).gpx()
a1=c2.jr
b3=b5<b3.al(0,a1.gbl()).gpx()?new A.v(e.a+8,e.d+8):new A.v(a1.c+8,a1.b+8)
break}c2.ba=c2.c5A(c3,b3)}}b6=b9.$3(b3,b8,c2.aY)
if(b6!=null&&!i.$1(b6)){e=c2.ao
a1=e===C.hC
if(a1)a0=c2.aa
else a0=e===C.i_?c2.ae:b8
a3=a1?v:u
a4=a1?c2.hL:c2.jr
e=c2.zE
if(b2!=null)b7=h.$2(b2,e==null?b8:new A.ao(e.c-e.a,e.d-e.b))
else{e=e==null?b8:new A.ao(e.c-e.a,e.d-e.b)
e=g.$5(e,a3,a4,a0,c2.bG)
b7=e==null?D.N:e}b6=A.bd(b8,new B.Ll(b6,new B.csh(c2,c3),new A.z("contextMenu",x.O)),b8,C.fcI,b7.a,b8,b7.b,b8)}else c2.zE=null}else b6=b8
if(!f||w===C.i_)c2.ao=w
w=A.a([],x.p)
if(n!=null){f=c2.ap===C.hC?C.au2:C.au1
w.push(A.bd(r,A.kv(A.cL(b8,new B.Ll(n,new B.csi(c2,c3),new A.z("anchorA",x.O)),D.H,!1,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,B.e7t(c2),new B.cso(c2),new B.csp(c2),new B.csq(c2),b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,!1,D.aJ),f,b8,b8,new B.csr(c2),new B.css(c2),new B.cst(c2),!0),b8,C.fcG,t,s,b8,b8))}if(m!=null){f=c2.ap===C.i_?C.au2:C.au1
w.push(A.bd(b8,A.kv(A.cL(b8,new B.Ll(m,new B.csu(c2,c3),new A.z("anchorB",x.O)),D.H,!1,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,B.e7t(c2),new B.csv(c2),new B.csj(c2),new B.csk(c2),b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,!1,D.aJ),f,b8,b8,new B.csl(c2),new B.csm(c2),new B.csn(c2),!0),b8,C.fcH,q,o,p,b8))}if(j)w.push(d)
if(b6!=null)w.push(b6)
return w},
eAZ(d){return new B.csL(d)},
aOs(d,e,f,g){var w,v=null,u={},t=B.eAD(d,e)
u.a=u.b=null
switch(g.a){case 0:w=new A.Y(t.j(0.7),!0)
break
case 2:w=new A.Y(t.j(1),!1)
break
case 1:w=new A.Y(t.j(1),!0)
break
default:w=v}u.b=w.a
u.a=w.b
return A.eO(v,v,v,new B.a0C(new B.cs9(u,f),new B.csa(),v),new A.ao(30,30))},
eAK(d,e,f,g){var w,v=null
switch(f.b.a){case 0:w=x.v
if(f.c===C.vP){w=new A.bV($.aH().r,D.an,v,v,A.a([],w))
w.L(new A.cQ(30,0))
w.L(new A.bk(30,30))
w.L(new A.bk(0,30))
w.L(new A.dP())
return B.aOs(d,e,w,g)}else{w=new A.bV($.aH().r,D.an,v,v,A.a([],w))
w.L(new A.cQ(0,0))
w.L(new A.bk(30,0))
w.L(new A.bk(0,30))
w.L(new A.dP())
return B.aOs(d,e,w,g)}case 1:case 2:w=x.v
if(f.c===C.vP){w=new A.bV($.aH().r,D.an,v,v,A.a([],w))
w.L(new A.cQ(0,30))
w.L(new A.bk(30,30))
w.L(new A.bk(0,0))
w.L(new A.dP())
return B.aOs(d,e,w,g)}else{w=new A.bV($.aH().r,D.an,v,v,A.a([],w))
w.L(new A.cQ(0,0))
w.L(new A.bk(30,0))
w.L(new A.bk(30,30))
w.L(new A.dP())
return B.aOs(d,e,w,g)}case 3:w=new A.bV($.aH().r,D.an,v,v,A.a([],x.v))
w.L(new A.cQ(0,0))
w.L(new A.bk(30,0))
w.L(new A.bk(30,30))
w.L(new A.bk(0,30))
w.L(new A.dP())
return B.aOs(d,e,w,g)}},
eAS(d){return new B.csD(d)},
eAN(d,e,f,g){var w,v,u,t,s=e.d,r=s.c[e.e],q=d.w.Q
q===$&&A.f()
w=r.c-r.a
v=r.b-r.d
switch(q[s.a-1].gm3().a&1){case 0:s=new A.Y(w,v)
break
default:s=new A.Y(v,w)
break}u=e.b
A:{if(C.mD===u||C.H2===u||C.H3===u){s=new A.aG(s.b,2,0.2)
break A}if(C.zu===u){s=new A.aG(s.a,0.2,2)
break A}s=null}t=s.a
q=e.a
w=t*s.b
s=t*s.c
return new A.af(q.a-w,q.b-s,q.c+w,q.d+s)},
eAU(d){return new B.csG(d)},
eAL(d,e,f,g){return A.dk(new B.csc(f,d))},
eAT(d){return new B.csE(d)},
eAJ(d,e,f){var w,v,u,t,s=null,r=x.lu,q=A.a([],r),p=f.f,o=p.w.z
p=(o==null?s:(o.a&16)!==0)!==!1&&p.x1!=null&&p.x2!=null
if(p)q.push(new A.iG(new B.cs7(f),D.CK,s,s))
p=f.f.aC
if(!p)q.push(new A.iG(new B.cs8(f),D.CL,s,s))
d.a.toString
if(q.length===0)return s
w=A.eC(e,D.bQ,x.aD)
r=A.a([],r)
for(p=q.length,v=0;v<q.length;q.length===p||(0,A.I)(q),++v){u=q[v]
if(u.d==null){o=u.b
o=B.eAM(d,o==null?u.gdz(0).b:o,w)
t=u.gdz(0)
r.push(new A.iG(u.a,s,t,o))}else r.push(u)}return new A.bW(D.aO,s,s,B.ef8(e,new A.Ux(r,new A.Rs(f.b,f.c),s)),s)},
eAR(d){return new B.csC(d)},
eAM(d,e,f){var w,v=null,u="Select all",t="Search Web"
switch(e.a){case 0:w=f==null?v:"Cut"
if(w==null)w="Cut"
break
case 1:w=f==null?v:"Copy"
if(w==null)w="Copy"
break
case 2:w=f==null?v:"Paste"
if(w==null)w="Paste"
break
case 3:w=f==null?v:u
if(w==null)w=u
break
case 4:w=f==null?v:"Delete"
if(w==null)w="Delete"
break
case 5:w=f==null?v:"Look Up"
if(w==null)w="Look Up"
break
case 6:w=f==null?v:t
if(w==null)w=t
break
case 7:w=f==null?v:"Share"
if(w==null)w="Share"
break
case 8:w=f==null?v:"Scan text"
if(w==null)w="Scan Text"
break
case 9:w=""
break
default:w=v}return w},
aOt(d){var w=d.bN
if(w!=null)w.aX(0)
d.bw=null
d.ap=C.l0
d.a.toString
B.ajd(d,!1)},
e7t(d){return new B.csF(d)},
dTa(d){var w=d.bw
if(w!=null&&d.c!=null&&d.w!=null&&d.x!=null)B.e7r(d,B.LQ(d,w))},
eAQ(d,e){var w,v,u,t,s,r=D.l.U((e.a-d.I.a)/1e6,0,0.05)
d.I=e
w=d.bw
v=d.as
if(w==null||v==null)return
u=B.dT3(d,w)
if(u==null)return
t=new B.csB()
s=new A.v(t.$2(u.a,v.a),t.$2(u.b,v.b)).aW(0,r)
if(!s.u(0,D.N))B.aOo(d,new B.csA(s,d))
B.dTa(d)},
eAY(d){return new B.csK(d)},
e7n(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=B.a1I(d,e)
if(l!=null)return l
w=d.y.aTT(e)
v=d.x.a
if(w==null)return m
u=B.ajb(d,w+1,!0,m)
if(u==null||u.c.length===0)return m
t=v[w]
s=t.a
r=t.b
q=e.al(0,new A.v(s,r))
p=d.w.Q
p===$&&A.f()
o=B.brE(q,p[w],new A.ao(t.c-s,t.d-r))
n=d.p2.aRA(u).c5p(u.c,o)
return n==null?m:new B.IX(u,n)},
e7p(d,e,f){var w,v,u,t,s,r,q
if(d.bJ&&d.b1==null)return
w=f.a
v=B.LQ(d,w)
u=e===C.hC
t=u?d.aa:d.ae
if(v==null||t==null)return
s=t.a
r=B.a1I(d,s.gbl())
if(r==null)return
q=d.b1
if(q!=null)q.T(0)
d.b1=null
d.bJ=!1
B.aOt(d)
d.ap=e
d.aC=!1
d.ba=null
if(u){d.y2=new A.v(s.a,s.b).al(0,v)
d.x1=r}else{d.y2=new A.v(s.c,s.d).al(0,v)
d.x2=r}d.bw=w
d.I=D.Z
w=d.bN;(w==null?d.bN=d.K2(B.eAY(d)):w).jX(0)
B.LR(d,!0)
d.a2i()
d.a.toString},
e7r(d,e){var w,v,u,t=null
if(e==null)return!1
w=d.ap
if(w===C.hC){w=d.y2
w.toString
v=B.e7n(d,e.ag(0,w))
if(v==null)return!1
w=d.x1
w=w==null?t:w.a
if(J.A(w,v.a)){w=d.x1
w=w==null?t:w.b
w=w===v.b}else w=!1
if(w)return!0
d.x1=v}else if(w===C.i_){w=d.y2
w.toString
u=B.e7n(d,e.ag(0,w))
if(u==null)return!1
w=d.x2
w=w==null?t:w.a
if(J.A(w,u.a)){w=d.x2
w=w==null?t:w.b
w=w===u.b}else w=!1
if(w)return!0
d.x2=u}else return!1
B.LR(d,!0)
return!0},
e7q(d,e,f){if(d.bJ)return
if(d.bw==null)return
d.bw=f.a
d.ba=null
B.dTa(d)
if((e===C.hC?d.aa:d.ae)!=null)d.a.toString},
e7o(d,e,f){if(d.bw==null)return
B.e7r(d,B.LQ(d,f.a))
B.aOt(d)
if((e===C.hC?d.aa:d.ae)!=null)d.a.toString
d.ap=C.l0
d.aC=!1
B.LR(d,!0)},
csd(d,e){B.aOt(d)
B.ajd(d,!1)
d.ba=d.aa=d.ae=d.x1=d.x2=null
d.aC=!1
B.LR(d,e)},
dRr(d,e){var w=d.a
return new A.v(e.a/2-w[12],e.b/2-w[13]).fq(0,w[0])},
B2(d,e,f){var w=B.dRr(d,e),v=f*2,u=d.a[0]
return A.eq(w,(e.b-v)/u,(e.a-v)/u)},
euj(d,e,f){return new A.af(d.a-e,d.b-f,d.c+e,d.d+f)},
ecS(d){var w,v
if(d==null)return
w=A.ax(d)
v=d.a
if(w===C.f33){v.toString
B.jT(v,!1)}else{v.toString
B.jT(v,!0)}},
eMM(d,e){var w,v=d.a,u=v==null?null:v.cH
if(u!=null){w=v.x
w=w==null?null:w.a.length
w=w!==e.a.length}else w=!0
if(w)return!1
u.$1(e)
return!0},
E4:function E4(d,e){this.a=d
this.b=e},
aOw:function aOw(d,e,f){var _=this
_.a=d
_.b=e
_.c=!1
_.Y$=0
_.a1$=f
_.b_$=_.bb$=0},
csN:function csN(d){this.a=d},
B3:function B3(d){this.a=null
this.b=d
this.c=$},
btR:function btR(d){this.a=d},
cqi:function cqi(d,e,f,g,h,i,j,k,l){var _=this
_.a=!1
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.x=k
_.y=l},
cql:function cql(){},
cqm:function cqm(){},
cqn:function cqn(){},
cqo:function cqo(){},
cqj:function cqj(){},
cqp:function cqp(d){this.a=d},
cqv:function cqv(){},
cqu:function cqu(d,e,f){this.a=d
this.b=e
this.c=f},
cqk:function cqk(d){this.a=d},
cqq:function cqq(d){this.a=d},
cqt:function cqt(){},
cqr:function cqr(d){this.a=d},
cqs:function cqs(d){this.a=d},
rf:function rf(d,e){var _=this
_.c=d
_.a=0
_.b=null
_.$ti=e},
akE:function akE(){},
aOl:function aOl(d,e,f){this.a=d
this.b=e
this.c=f},
a2N:function a2N(d,e){this.a=d
this.b=e},
SW:function SW(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cpU:function cpU(d,e,f){this.a=d
this.b=e
this.c=f},
q4:function q4(d,e,f){var _=this
_.a=d
_.b=e
_.c=null
_.d=f
_.e=!1},
LO:function LO(d,e,f,g){var _=this
_.f=d
_.a=e
_.b=f
_.c=null
_.d=g
_.e=!1},
c2K:function c2K(d,e){var _=this
_.a=!1
_.b=null
_.c=d
_.d=e},
cqX:function cqX(d){this.a=d},
cr_:function cr_(d){this.a=d},
cqV:function cqV(d){this.a=d},
cqW:function cqW(d){this.a=d},
cqY:function cqY(d){this.a=d},
cqP:function cqP(d){this.a=d},
cqQ:function cqQ(d){this.a=d},
cqR:function cqR(d){this.a=d},
cqS:function cqS(d){this.a=d},
cqU:function cqU(d){this.a=d},
cr0:function cr0(d){this.a=d},
cqZ:function cqZ(d){this.a=d},
cqL:function cqL(d,e){this.a=d
this.b=e},
cqJ:function cqJ(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
cqK:function cqK(d,e){this.a=d
this.b=e},
cqM:function cqM(d,e,f){this.a=d
this.b=e
this.c=f},
btg:function btg(d,e){this.a=d
this.c=e},
cqh:function cqh(d){this.a=d},
aOj:function aOj(d,e,f){this.f=d
this.b=e
this.a=f},
a0C:function a0C(d,e,f){this.b=d
this.c=e
this.a=f},
bY2:function bY2(d,e){var _=this
_.a=d
_.b=$
_.c=e
_.e=_.d=null},
bY3:function bY3(d){this.a=d},
crt:function crt(d){this.a=d},
crs:function crs(d){this.a=d},
cr9:function cr9(){},
cra:function cra(d,e){this.a=d
this.b=e},
crb:function crb(){},
crj:function crj(d,e){this.a=d
this.b=e},
crk:function crk(d){this.a=d},
cr8:function cr8(d,e,f){this.a=d
this.b=e
this.c=f},
crc:function crc(d,e){this.a=d
this.b=e},
crd:function crd(d){this.a=d},
cre:function cre(d){this.a=d},
crf:function crf(d,e,f){this.a=d
this.b=e
this.c=f},
crg:function crg(d){this.a=d},
crh:function crh(d){this.a=d},
cri:function cri(d,e){this.a=d
this.b=e},
cr7:function cr7(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cr5:function cr5(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cr6:function cr6(d,e,f){this.a=d
this.b=e
this.c=f},
crp:function crp(d){this.a=d},
crq:function crq(d){this.a=d},
cro:function cro(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
crl:function crl(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cr1:function cr1(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
crn:function crn(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
crm:function crm(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cr3:function cr3(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cr4:function cr4(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cru:function cru(d){this.a=d},
csI:function csI(d){this.a=d},
csJ:function csJ(d){this.a=d},
csH:function csH(d){this.a=d},
cse:function cse(d){this.a=d},
csx:function csx(d,e){this.a=d
this.b=e},
csw:function csw(d,e,f){this.a=d
this.b=e
this.c=f},
csy:function csy(){},
csz:function csz(d){this.a=d},
csf:function csf(d,e){this.a=d
this.b=e},
csg:function csg(d,e){this.a=d
this.b=e},
csh:function csh(d,e){this.a=d
this.b=e},
csr:function csr(d){this.a=d},
css:function css(d){this.a=d},
cst:function cst(d){this.a=d},
csp:function csp(d){this.a=d},
csq:function csq(d){this.a=d},
cso:function cso(d){this.a=d},
csi:function csi(d,e){this.a=d
this.b=e},
csl:function csl(d){this.a=d},
csm:function csm(d){this.a=d},
csn:function csn(d){this.a=d},
csj:function csj(d){this.a=d},
csk:function csk(d){this.a=d},
csv:function csv(d){this.a=d},
csu:function csu(d,e){this.a=d
this.b=e},
csL:function csL(d){this.a=d},
cs9:function cs9(d,e){this.a=d
this.b=e},
csa:function csa(){},
csD:function csD(d){this.a=d},
csG:function csG(d){this.a=d},
csc:function csc(d,e){this.a=d
this.b=e},
csb:function csb(d,e,f){this.a=d
this.b=e
this.c=f},
csE:function csE(d){this.a=d},
csC:function csC(d){this.a=d},
cs7:function cs7(d){this.a=d},
cs8:function cs8(d){this.a=d},
csF:function csF(d){this.a=d},
csK:function csK(d){this.a=d},
csB:function csB(){},
csA:function csA(d,e){this.a=d
this.b=e},
aOv:function aOv(d,e,f){var _=this
_.ax=d
_.ch=_.ay=!1
_.a=e
_.Y$=0
_.a1$=f
_.b_$=_.bb$=0},
csM:function csM(d){this.a=d},
a2B:function a2B(d,e){this.a=d
this.b=e},
a2h:function a2h(d,e){this.a=d
this.b=e},
IX:function IX(d,e){this.a=d
this.b=e},
ne:function ne(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
azK:function azK(d,e){this.a=d
this.b=e},
Y_:function Y_(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.x=_.w=_.r=$},
btr:function btr(d){this.a=d},
bts:function bts(){},
azF:function azF(d,e){this.a=d
this.b=e},
Y4:function Y4(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.f=f
_.r=g
_.a=h},
ajc:function ajc(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0){var _=this
_.d=null
_.f=_.e=$
_.r=0
_.y=_.x=_.w=null
_.Q=_.z=!0
_.as=null
_.at=$
_.ay=_.ax=null
_.ch=!1
_.CW=d
_.db=_.cy=_.cx=0
_.dx=!1
_.fx=_.fr=_.dy=null
_.fy=e
_.go=f
_.id=g
_.k1=h
_.k3=_.k2=$
_.k4=!1
_.ok=$
_.p1=i
_.p2=j
_.p3=k
_.RG=_.R8=_.p4=null
_.rx=l
_.xr=_.x2=_.x1=_.ry=null
_.y1=m
_.bN=_.bw=_.y2=null
_.I=n
_.ae=_.aa=null
_.ap=o
_.ao=p
_.aK=_.aC=!1
_.ba=_.aT=null
_.aY=q
_.b1=null
_.bJ=!1
_.cu=null
_.cX=!1
_.cO=null
_.bG=r
_.bf=null
_.Y=s
_.b_=_.bb=_.a1=null
_.bn=t
_.eo=_.eA=_.dc=_.en=null
_.eB=!1
_.aw=_.X=_.fY=null
_.b8=0
_.aR=_.ic=_.eu=_.cH=_.P=null
_.mv=u
_.mw=_.lV=_.jr=_.hL=_.fD=_.dn=null
_.tV=!1
_.zE=null
_.hA=v
_.pC=$
_.a7e=null
_.el$=w
_.bQ$=a0
_.c=_.a=null},
crH:function crH(){},
crI:function crI(){},
crD:function crD(d,e,f){this.a=d
this.b=e
this.c=f},
crz:function crz(d){this.a=d},
crA:function crA(d){this.a=d},
crB:function crB(d,e){this.a=d
this.b=e},
crC:function crC(){},
crG:function crG(d){this.a=d},
crJ:function crJ(d,e){this.a=d
this.b=e},
crF:function crF(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cs3:function cs3(d){this.a=d},
cs4:function cs4(d){this.a=d},
cs2:function cs2(d){this.a=d},
crZ:function crZ(d){this.a=d},
cs0:function cs0(d){this.a=d},
cs1:function cs1(d){this.a=d},
cs_:function cs_(d){this.a=d},
crY:function crY(d){this.a=d},
crW:function crW(d){this.a=d},
crX:function crX(d){this.a=d},
crV:function crV(d){this.a=d},
crN:function crN(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
crO:function crO(d,e){this.a=d
this.b=e},
crP:function crP(d,e,f){this.a=d
this.b=e
this.c=f},
crQ:function crQ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
crR:function crR(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
crM:function crM(d){this.a=d},
crL:function crL(d){this.a=d},
crw:function crw(){},
crx:function crx(){},
cry:function cry(){},
crK:function crK(d){this.a=d},
crE:function crE(d){this.a=d},
crS:function crS(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
crT:function crT(d,e){this.a=d
this.b=e},
crU:function crU(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cs5:function cs5(d){this.a=d},
cs6:function cs6(d){this.a=d},
ap6:function ap6(){},
btS:function btS(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
btT:function btT(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1){var _=this
_.b=d
_.c=e
_.f=f
_.at=g
_.ch=h
_.CW=i
_.k1=j
_.k4=k
_.ok=l
_.R8=m
_.RG=n
_.rx=o
_.x2=p
_.xr=q
_.y1=r
_.y2=s
_.bw=t
_.ae=u
_.ap=v
_.aC=w
_.cu=a0
_.Y=a1},
aah:function aah(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.f=g},
Pu:function Pu(d,e){this.a=d
this.b=e},
Pv:function Pv(d,e){this.a=d
this.b=e},
B4:function B4(){},
qM:function qM(d,e){this.a=d
this.b=e},
aaj:function aaj(){},
Y5:function Y5(d,e){this.a=d
this.b=e},
azL:function azL(d,e,f){this.a=d
this.e=e
this.f=f},
btU:function btU(){},
azM:function azM(){},
crv:function crv(){this.a=null},
eT1(d,e){var w=d.b,v=e.b
if(w==null||v==null)return!1
return w.d!==v.d},
btW:function btW(){},
aak:function aak(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aal:function aal(d,e){this.a=d
this.d=e},
btV:function btV(d,e,f,g,h){var _=this
_.a=null
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h},
btY:function btY(){},
azN:function azN(){},
btX:function btX(){},
bu_:function bu_(){},
bI5:function bI5(){this.a=""},
et1(d){var w,v,u,t=new Uint16Array(511)
for(w=0;w<511;++w){v=w/510
u=d.$1(v)
if(!isFinite(u)||u<0||u>1)throw A.y(A.he(u,"transform("+A.n(v)+")","Expected a finite lightness from 0 to 1"))
t[w]=D.l.ac(u*510)}return new B.aa8(D.Ra.bUU(t))},
aa8:function aa8(d){this.a=d
this.b=$},
bt4:function bt4(){},
bt5:function bt5(d,e,f){this.a=d
this.b=e
this.c=f},
et2(d){return D.c.eC(C.ci7,new B.bt6(d.toLowerCase()),new B.bt7())},
azy:function azy(d,e,f){this.a=d
this.b=e
this.c=f},
pB:function pB(d,e,f){this.c=d
this.a=e
this.b=f},
bt6:function bt6(d){this.a=d},
bt7:function bt7(){},
btb(d,e){var w=0,v=A.l(x.H),u
var $async$btb=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:w=3
return A.b(d.a2V(e,!0),$async$btb)
case 3:w=1
break
case 1:return A.j(u,v)}})
return A.k($async$btb,v)},
rW:function rW(){},
Pq:function Pq(){},
wb:function wb(d,e){this.a=d
this.b=e},
azz:function azz(d){this.b=d},
azC:function azC(){},
azH:function azH(){},
azD:function azD(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
nV:function nV(d,e,f){this.c=d
this.a=e
this.b=f},
Pr:function Pr(){},
y2:function y2(d,e,f){this.a=d
this.b=e
this.c=f},
dRs(d,e){var w=0,v=A.l(x.a),u
var $async$dRs=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:u=B.btO(d,d.gc_())
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dRs,v)},
et4(d){var w=d.ga6B(d).y,v=w.$ti.i("dX<1>"),u=v.i("p5<c4.T>")
return new A.et(new B.bth(d),new A.p5(new B.bti(d),new A.dX(w,v),u),u.i("et<c4.T,y3>"))},
azE(d,e){var w=0,v=A.l(x.jK),u,t=2,s=[],r=[],q,p,o,n,m,l
var $async$azE=A.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=d.ga6B(d).Q
l===$&&A.f()
n=l[d.gc_()-1]
if(n.giS()){u=n
w=1
break}q=new A.bC(new A.aT($.b9,x.oj),x.ck)
l=new B.btm(q)
m=new B.btn(q)
p=B.et4(d).hb(new B.btj(l),new B.btk(l),m)
o=null
if(e!=null)e.cZ(new B.btl(l),m,x.H)
t=3
w=6
return A.b(q.a,$async$azE)
case 6:l=g
u=l
r=[1]
w=4
break
r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
l=o
if(l!=null)J.a3W(l)
w=7
return A.b(J.a3W(p),$async$azE)
case 7:w=r.pop()
break
case 5:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$azE,v)},
et8(d,e){if(e===d.gc_())return d
return B.et7(d,e)},
fO:function fO(){},
btt:function btt(){},
bti:function bti(d){this.a=d},
bth:function bth(d){this.a=d},
btm:function btm(d){this.a=d},
btn:function btn(d){this.a=d},
btj:function btj(d){this.a=d},
btk:function btk(d){this.a=d},
btl:function btl(d){this.a=d},
Pt:function Pt(d,e){this.a=d
this.b=e},
bt2:function bt2(d,e){this.a=d
this.b=e},
E3:function E3(){},
aae:function aae(d,e){this.a=d
this.b=e},
btu(d,e){if(e.b(d))return d
if(d instanceof B.IW)return B.btu(d.a,e)
return null},
et6(d,e){var w
for(w=d;;){if(e.$1(w))return w
if(w instanceof B.IW)w=w.a
else return null}},
et7(d,e){var w=B.et6(d,new B.btw())
w.toString
return new B.IW(w,e)},
IW:function IW(d,e){this.a=d
this.b=e},
btw:function btw(){},
y3:function y3(){},
aaf:function aaf(d,e){this.a=d
this.b=e},
Y1:function Y1(d,e){this.a=d
this.b=e},
e2N(d){var w,v=$.egS()
A.h4(d)
w=v.a.get(d)
if(w==null){w=x.S
w=new B.azG(A.H(w,x.a),A.H(w,x.gE),A.H(w,w),A.au(w),new A.Y(!1,!1))
w.bCV(0,d)
v.m(0,d,w)
v=w}else v=w
return v},
e2M(d){var w=d.d
return 256+d.b.length*2+d.c.length*64+w.cg(w,0,new B.btB())},
azG:function azG(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=0
_.w=h},
btC:function btC(d){this.a=d},
btD:function btD(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
btE:function btE(d,e,f){this.a=d
this.b=e
this.c=f},
btz:function btz(d){this.a=d},
btA:function btA(d){this.a=d},
btB:function btB(){},
bty:function bty(d,e){this.a=d
this.b=e},
btx:function btx(d,e){this.a=d
this.b=e},
azI:function azI(d,e){this.a=d
this.b=e},
y4:function y4(d,e){this.a=d
this.b=e},
Y3(d,e,f){var w,v,u,t,s,r,q,p,o,n,m
if(f==null)f=0
if(e==null)e=J.aq(d)
for(w=J.CM(d,f).jx(0,e-f),v=w.$ti,w=new A.bi(w,w.gD(0),v.i("bi<at.E>")),v=v.i("at.E"),u=1/0,t=-1/0,s=-1/0,r=1/0;w.t();){q=w.d
if(q==null)q=v.a(q)
p=q.a
if(p<u)u=p
o=q.b
if(o>t)t=o
n=q.c
if(n>s)s=n
m=q.d
if(m<r)r=m}if(u===1/0)throw A.y(A.aS("No rects"))
return new B.j3(u,t,s,r)},
j3:function j3(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Ps:function Ps(d,e){this.a=d
this.b=e},
k1:function k1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
btF:function btF(){},
lE:function lE(d,e){this.a=d
this.b=e},
qN:function qN(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
pC:function pC(d,e,f){this.a=d
this.b=e
this.c=f},
aag:function aag(d,e,f){this.a=d
this.b=e
this.c=f},
btO(d,e){var w=0,v=A.l(x.a),u,t,s
var $async$btO=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:w=3
return A.b(d.L1(),$async$btO)
case 3:t=g
s=t==null?new B.Ps("",C.ac5):t
u=B.etc(s,e)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$btO,v)},
etc(d,e){var w,v,u,t,s,r,q,p,o,n=B.etb(d,!0),m=A.a([],x.jf),l=n.a,k=new B.k1(e,n.c,l,new AY.lL(m,x.b4))
for(w=n.b,v=w.length,u=x.hO,t=0,s=0;s<w.length;w.length===v||(0,A.I)(w),++s,t=p){r=w[s]
q=r.b
p=t+q
o=new B.ae5(l,t,p-t,u)
m.push(new B.qN(k,t,q,B.Y3(o,null,null),o,r.a))}return k},
etb(d,e){var w,v,u,t,s,r,q,p,o=B.eta(d),n=o.b,m=o.a,l=A.a([],x.jn),k=new B.bI5(),j=A.a([],x.d),i=new B.btN(),h=new B.btH(k,n,!0,j,m,l),g=new B.btL(new B.btK(i,n),new B.btM(new B.btJ(n),i),n,new B.btI(l,m,h),h)
for(w=$.dXH().i_(0,m),w=new A.o4(w.a,w.b,w.c),v=x.F,u=0;w.t();){t=w.d
s=(t==null?v.a(t):t).b
r=s.index
if(u<r)g.$3$newLineEnd(u,r,r+s[0].length)
else if(k.a.length>0){q=D.c.gam(j)
p=q.a
j.push(new B.j3(p,q.b,p,q.d))
p=k.a
k.a=p+"\n"}u=r+s[0].length}w=m.length
if(u<w)g.$2(u,w)
return new A.aQv(j,l,k.a)},
eta(d){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.d),l=d.a,k=$.dXH().i_(0,l),j=A.G(k,A.N(k).i("J.E"))
for(k=d.b,w=0,v=0,u="";v<j.length;w=r){t=j[v].b
s=t.index
u+=D.b.Z(l,w,s)
D.c.v(m,D.c.dW(k,w,s))
r=s+t[0].length;++v
if(v<j.length){q=j[v]
if(s-w===1&&q.b.index-r===1){p=k[w]
o=k[r]
n=(o.a+o.c)/2
if(p.a<n&&n<p.c&&p.b>o.b)continue}}u+=D.b.Z(l,s,r)
D.c.v(m,D.c.dW(k,s,r))}if(w<l.length){l=u+D.b.az(l,w)
D.c.v(m,D.c.ff(k,w))}else l=u
return new B.Ps(l.charCodeAt(0)==0?l:l,m)},
btN:function btN(){},
btK:function btK(d,e){this.a=d
this.b=e},
btH:function btH(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
btI:function btI(d,e,f){this.a=d
this.b=e
this.c=f},
btJ:function btJ(d){this.a=d},
btM:function btM(d,e){this.a=d
this.b=e},
btL:function btL(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
btZ:function btZ(){},
ae5:function ae5(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.$ti=g},
dLf(d,e,f,g){return B.ePA(d,e,f,g,g)},
ePA(d,e,f,g,h){var w=0,v=A.l(h),u,t=2,s=[],r=[],q,p,o
var $async$dLf=A.h(function(i,j){if(i===1){s.push(j)
w=t}for(;;)switch(w){case 0:o=$.dVj.h(0,d)
if(o==null){o=new A.Hm()
$.dVj.m(0,d,o)}q=o
t=3
w=6
return A.b(q.xu(new B.dLg(e,g),f,g),$async$dLf)
case 6:p=j
u=p
r=[1]
w=4
break
r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
if(q.a==null)$.dVj.H(0,d)
w=r.pop()
break
case 5:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$dLf,v)},
dLg:function dLg(d,e){this.a=d
this.b=e},
eOV(d,e,f,g){var w,v,u,t=d.a,s=J.P(t),r=A.im(0,null,s.gD(t),null,null),q=e.$1(g)
for(w=r,v=0;v<w;){u=v+D.m.hX(w-v,1)
if(f.$2(e.$1(s.cM(t,u)),q)<0)v=u+1
else w=u}return v},
ecN(d){return d},
b_u(d,e,f){return B.eT7(d,e,f)},
eT7(d,e,f){var w=0,v=A.l(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$b_u=A.h(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:l=$.b_().b
l===$&&A.f()
r=l
l=r.gaM().e.a
l=l==null?null:l.r
q=l==null?null:l.a
if(q==null){u=!1
w=1
break}p=D.b.q(A.a6(e.a,"Art.",""))
t=4
l=d.r
w=7
return A.b(r.a0("artigos_anotacoes").hj(0).a9("user_id",q).a9("tabela_codigo",l).a9("numero_artigo",p),$async$b_u)
case 7:o=D.b.q(f)
w=o.length!==0?8:9
break
case 8:n=x.N
w=10
return A.b(r.a0("artigos_anotacoes").ev(0,A.a5(["tabela_codigo",l,"numero_artigo",p,"artigo_id",l+"::"+A.n(p),"anotacao",o,"user_id",q],n,n)),$async$b_u)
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
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$b_u,v)},
dJr(d,e){return B.eOH(d,e)},
eOH(d,e){var w=0,v=A.l(x.jv),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$dJr=A.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=$.b_().b
l===$&&A.f()
r=l
l=r.gaM().e.a
l=l==null?null:l.r
q=l==null?null:l.a
if(q==null){u=null
w=1
break}p=D.b.q(A.a6(e.a,"Art.",""))
t=4
w=7
return A.b(r.a0("artigos_anotacoes").aD(0,"anotacao").a9("user_id",q).a9("tabela_codigo",d.r).a9("numero_artigo",p).cc(0,"updated_at",!1).bB(1),$async$dJr)
case 7:o=g
n=o
if(J.bE(n)){u=null
w=1
break}l=J.w(x.f.a(J.eK(n)),"anotacao")
l=A.n(l==null?"":l)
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
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$dJr,v)},
a7r(d){var w=0,v=A.l(x.gi),u,t
var $async$a7r=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=3
return A.b(AF.Wn(),$async$a7r)
case 3:t=f
if(t.k(0,d))t.H(0,d)
else t.E(0,d)
w=4
return A.b(BT.zr("favoritos",t.bo(0),null,null),$async$a7r)
case 4:w=5
return A.b(BU.MA("favoritos_excluidos_v1",d,!t.k(0,d)),$async$a7r)
case 5:u=t
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$a7r,v)},
ec6(d,e){return e>0&&d>1&&d<=e},
eMe(d,e,f){if(!isFinite(f)||!isFinite(d)||f<=0||d<=0)return 5
return Math.min(Math.min(Math.max(e,5),4096/Math.max(f,d)),Math.sqrt(12582912/(f*d)))*0.999999999},
Dm(d){if(d==1/0||d==-1/0||isNaN(d))return d
return D.l.ac(d*1024)/1024},
dQ8(d){var w=d.a,v=!0
if(!(w==1/0||w==-1/0)){w=d.c
if(!(w==1/0||w==-1/0)){w=d.b
if(!(w==1/0||w==-1/0)){w=d.d
w=w==1/0||w==-1/0}else w=v}else w=v}else w=v
return w},
eoJ(d,e){if(B.dQ8(d))return e
return d.zM(e)},
aqH(d,e){var w,v=J.P(d),u=v.gD(d),t=J.P(e),s=t.gD(e)
if(u!==s)return!1
if(d===e)return!0
for(w=0;w<v.gD(d);++w)if(!J.A(v.h(d,w),t.h(e,w)))return!1
return!0},
aE5(d,e,f){return B.dLf(d,e,null,f)},
dW9(d){var w=0,v=A.l(x.y),u
var $async$dW9=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:u=$.dXS().EE(d,new A.X6(A.ebO(D.r9),new A.a8j(!0,!0,D.cx),null))
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dW9,v)}},C,AY,P,V,W,AZ,A9,Aa,B_,Ab,Ac,G,B0,B1,B2,B3,B4,Aq,M,N,B5,B6,Q,Ad,B7,B8,B9,Ba,Bb,Bc,Ar,Bd,Be,Bf,Bg,Bh,Bi,Bj,R,Bk,A1,Bl,As,L,Bm,A2,S,A3,At,Bn,Bo,Bp,Bq,Ae,Au,Br,H,Bs,Bt,Bu,Bv,Av,Bw,Bx,By,A4,Bz,BA,BB,Aw,BC,BD,BE,BF,X,A5,BG,BH,BI,BJ,BK,Af,Ax,BL,Ay,BM,Az,BN,AA,BO,AB,Ag,Ah,BP,BQ,BR,BS,AC,BT,BU,Ai,AD,BV,BW,AE,A6,BX,BY,BZ,C_,C0,C1,C2,C3,C4,Y,C5,C6,AF,Z,C7,C8,F,AG,AH,A7,Aj,C9,Ak,Ca,AI,Cb,Cc,Cd,A_,T,Ce,AJ,Cf,Cg,Ch,AK,Ci,AL,Cj,Ck,AM,AN,Cl,Cm,Cn,Co,Cp,Cq,Cr
J=c[1]
A=c[0]
D=c[2]
AO=c[368]
I=c[242]
E=c[232]
AP=c[568]
K=c[624]
Al=c[532]
AQ=c[366]
Am=c[387]
A8=c[761]
An=c[414]
AR=c[364]
AS=c[349]
AT=c[703]
AU=c[556]
Ao=c[392]
O=c[280]
A0=c[334]
AV=c[335]
AW=c[488]
AX=c[523]
U=c[246]
Ap=c[264]
B=a.updateHolder(c[61],B)
C=c[896]
AY=c[106]
P=c[875]
V=c[113]
W=c[904]
AZ=c[685]
A9=c[101]
Aa=c[701]
B_=c[490]
Ab=c[333]
Ac=c[110]
G=c[862]
B0=c[109]
B1=c[792]
B2=c[176]
B3=c[909]
B4=c[648]
Aq=c[463]
M=c[127]
N=c[645]
B5=c[238]
B6=c[681]
Q=c[160]
Ad=c[905]
B7=c[799]
B8=c[885]
B9=c[461]
Ba=c[767]
Bb=c[569]
Bc=c[632]
Ar=c[85]
Bd=c[343]
Be=c[436]
Bf=c[548]
Bg=c[764]
Bh=c[9]
Bi=c[579]
Bj=c[408]
R=c[279]
Bk=c[207]
A1=c[393]
Bl=c[245]
As=c[762]
L=c[277]
Bm=c[629]
A2=c[806]
S=c[146]
A3=c[863]
At=c[475]
Bn=c[431]
Bo=c[454]
Bp=c[633]
Bq=c[800]
Ae=c[186]
Au=c[438]
Br=c[155]
H=c[798]
Bs=c[477]
Bt=c[801]
Bu=c[276]
Bv=c[692]
Av=c[294]
Bw=c[496]
Bx=c[534]
By=c[321]
A4=c[821]
Bz=c[499]
BA=c[486]
BB=c[683]
Aw=c[170]
BC=c[203]
BD=c[536]
BE=c[221]
BF=c[193]
X=c[278]
A5=c[445]
BG=c[304]
BH=c[346]
BI=c[319]
BJ=c[512]
BK=c[560]
Af=c[237]
Ax=c[545]
BL=c[555]
Ay=c[519]
BM=c[564]
Az=c[565]
BN=c[731]
AA=c[383]
BO=c[244]
AB=c[646]
Ag=c[214]
Ah=c[425]
BP=c[874]
BQ=c[849]
BR=c[338]
BS=c[81]
AC=c[223]
BT=c[220]
BU=c[219]
Ai=c[361]
AD=c[912]
BV=c[872]
BW=c[908]
AE=c[339]
A6=c[910]
BX=c[411]
BY=c[316]
BZ=c[598]
C_=c[594]
C0=c[897]
C1=c[907]
C2=c[900]
C3=c[898]
C4=c[151]
Y=c[777]
C5=c[913]
C6=c[420]
AF=c[136]
Z=c[182]
C7=c[324]
C8=c[484]
F=c[162]
AG=c[118]
AH=c[84]
A7=c[222]
Aj=c[376]
C9=c[117]
Ak=c[901]
Ca=c[662]
AI=c[672]
Cb=c[153]
Cc=c[902]
Cd=c[903]
A_=c[766]
T=c[450]
Ce=c[911]
AJ=c[658]
Cf=c[669]
Cg=c[906]
Ch=c[154]
AK=c[318]
Ci=c[899]
AL=c[449]
Cj=c[133]
Ck=c[429]
AM=c[305]
AN=c[914]
Cl=c[640]
Cm=c[442]
Cn=c[784]
Co=c[521]
Cp=c[253]
Cq=c[819]
Cr=c[688]
B.buE.prototype={
R(){return"PixelFormat."+this.b}}
B.bjB.prototype={
gde(d){return this.b},
aoo(d,e){return this.c3a(d,e)},
c3a(d,e){var w=0,v=A.l(x.b6),u,t=this,s,r,q
var $async$aoo=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:q=t.a
if(q==null)throw A.y(A.aS("Object is disposed"))
s=t.gde(0)
r=t.gde(0)
u=B.eLz(q,s,t.c,r,t.e)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$aoo,v)}}
B.HF.prototype={
gnE(){var w,v=this,u=!0
if(v.b.length===0){w=v.d
if(!w.gbz(w)){u=v.e
u=u.gbz(u)||v.f.length!==0}}return u},
gaQW(){var w=this.d.h(0,"titulo")
return D.b.q(A.n(w==null?"":w))},
ganz(){var w=this.d.h(0,"resumo")
return D.b.q(A.n(w==null?"":w))},
gaQV(){var w=this.d.h(0,"contexto")
return D.b.q(A.n(w==null?"":w))},
gc8P(){var w,v,u,t,s,r=A.a([],x.if),q=x.g.a(this.d.h(0,"ramos"))
q=J.aj(q==null?D.da:q)
w=x.f
while(q.t()){v=q.gC(q)
if(w.b(v)){u=J.P(v)
t=u.h(v,"titulo")
t=D.b.q(A.n(t==null?"":t))
s=B.Ab(u.h(v,"itens"))
u=u.h(v,"nota")
r.push(new A.aQH(s,D.b.q(A.n(u==null?"":u)),t))}}q=x.m1
r=A.G(new A.S(r,new B.b84(),q),q.i("J.E"))
return r},
gaW1(){var w,v,u,t,s,r=A.a([],x.oP),q=x.g.a(this.d.h(0,"termos"))
q=J.aj(q==null?D.da:q)
w=x.f
while(q.t()){v=q.gC(q)
if(w.b(v)){u=J.P(v)
t=u.h(v,"titulo")
if(t==null)t=u.h(v,"termo")
t=D.b.q(A.n(t==null?"":t))
s=u.h(v,"texto")
u=s==null?u.h(v,"definicao"):s
r.push(new A.ajY(D.b.q(A.n(u==null?"":u)),t))}else if(D.b.q(A.n(v)).length!==0)r.push(new A.ajY(D.b.q(A.n(v)),""))}q=x.kq
r=A.G(new A.S(r,new B.b85(),q),q.i("J.E"))
return r},
gaQS(){var w=this.e.h(0,"titulo")
return B.ed4(A.n(w==null?"":w))},
gaq(){return this.a}}
B.atK.prototype={
gaIK(){var w=D.b.q(this.w)
if(this.x)return"ADCT, Art. "+w
return D.b.O(w.toLowerCase(),"art")?w:"Art. "+w},
gaJy(){if(this.x)return"ADCT"
var w=B.GF(this.w,!1)
return w.length===0?"":w.toUpperCase()},
gaFI(){var w=A.R("^[0-9]+",!0,!1,!1,!1).br(B.GF(this.w,this.x))
w=w==null?null:w.b[0]
w=A.b7(w==null?"":w,null)
return w==null?0:w},
gaw5(){var w=this.c.r
return w.length!==0?w:B.eJw(this.f,this.w)},
A(d){var w,v=this,u=null,t=D.l.U(v.e,15,20)
switch(v.d){case"Ideia":w=new B.aLZ(v.c,t,D.b.q(v.f).toLowerCase()+"-art"+B.GF(v.w,v.x),u)
break
case"Entenda":w=new B.aK2(v.c,t,v.r,v.gaIK(),v.gaJy(),v.gaFI(),v.gaw5(),D.b.q(v.f).toLowerCase()+"-art"+B.GF(v.w,v.x),u)
break
case"Exemplo":w=new B.aKf(v.c,t,v.r,v.gaIK(),v.gaJy(),v.gaFI(),v.gaw5(),D.b.q(v.f).toLowerCase()+"-art"+B.GF(v.w,v.x),u)
break
case"Pegadinhas":w=new B.aOx(v.c,t,u)
break
default:w=D.b7
break}return w}}
B.a4X.prototype={
A(d){var w=null,v=D.l.U(this.e,15,20),u=this.c,t=x.p,s=A.a([A.d(u,w,w,w,w,w,C.e3r,w,w,w),D.K],t)
if(this.d)D.c.v(s,A.a([C.dOA,D.a6,A.d("Buscando o conte\xfado deste artigo.",w,w,w,w,w,A.ae(w,w,D.f,w,w,w,w,w,w,w,w,v,w,w,D.q,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w)],t))
else s.push(A.d("Conte\xfado de estudo ainda n\xe3o cadastrado para este artigo. O texto completo est\xe1 na aba Artigo.",w,w,w,w,w,A.ae(w,w,D.f,w,w,w,w,w,w,w,w,v,w,w,D.q,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w))
return A.x(s,D.n,new A.z("aviso-conteudo-estudo-"+u,x.O),D.d,D.e,0,D.i)}}
B.aLZ.prototype={
A(d){var w,v,u,t,s,r,q,p=null,o=A.ab(d,D.T,x.w).w.a.a>=600,n=this.d,m=o?4:3,l=o?21:19,k=D.l.U(n+m,18,l),j=D.l.U(n,15,o?16:15.5)
n=A.a([D.o.j(0.24),G.l8],x.W)
m=A.p(22)
l=A.ah(D.o.j(0.42),1)
w=A.cZ(0,A.Nb(90,!0,p,new A.z("ideia-brilho-painel-"+this.e,x.O),!1,!1),p,0,0,0)
v=o?Ah.qL:C.ML
u=o?42:38
t=o?42:38
s=D.o.j(0.18)
r=A.p(14)
q=x.p
u=A.M(A.a([A.r(p,A.al(D.ky,D.bV,p,p,p,o?23:21),D.h,p,p,new A.u(s,p,p,r,p,p,D.k),p,t,p,p,p,p,p,u),D.U,C.b6X],q),D.j,p,D.d,D.e,0,p,p)
t=o?16:14
s=this.c
t=A.a([u,new A.ac(p,t,p,p),E.jo(s.b,p,p,A.ae(p,p,D.f,p,p,p,p,p,p,p,p,k,p,p,D.q,p,1.42,!0,p,p,p,p,p,p,p,p),p)],q)
u=s.c
if(u.length!==0)D.c.v(t,A.a([D.z,E.jo(u,p,p,A.ae(p,p,K.ki,p,p,p,p,p,p,p,p,j,p,p,D.q,p,1.55,!0,p,p,p,p,p,p,p,p),p)],q))
return A.r(p,new A.aN(D.V,p,D.a_,D.v,A.a([w,new A.B(v,A.x(t,D.n,p,D.d,D.e,0,D.i),p)],q),p),D.a1,p,p,new A.u(p,p,l,m,p,new A.aY(D.aO,D.b2,D.Q,n,p,p),D.k),p,p,C.f5F,p,p,p,p,p)}}
B.aK2.prototype={
A(d){var w,v,u,t,s,r,q,p,o=this,n=null,m="tabela",l=o.c,k=l.gaQW().length!==0?l.gaQW():l.a,j=l.ganz().length!==0&&l.ganz()!==l.c?l.ganz():"",i=k.length===0?o.f:k,h=l.d,g=A.a([new B.hv("Central",l.b,l.c,D.t,D.fP,B.Ab(h.h(0,"destaques")),n,D.t)],x.U)
if(l.gaQV().length!==0)g.push(new B.hv("Contexto","Onde este artigo mora",l.gaQV(),D.t,D.aK,D.t,n,D.t))
if(B.Ab(h.h(0,"passos")).length!==0)g.push(new B.hv("Passo a passo","A ordem de conferir o caso","Sem pular etapa, do fato ate a consequencia.",B.Ab(h.h(0,"passos")),Av.ls,D.t,n,B.Ab(h.h(0,"fluxo"))))
if(B.b82(h.h(0,m))!=null)g.push(new B.hv("Tabela r\xe1pida",B.b82(h.h(0,m)).a,"",D.t,D.Op,D.t,B.b82(h.h(0,m)),D.t))
for(w=l.gc8P(),v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u]
s=t.a
r=J.P(s)
q=r.gad(s)?"":r.gN(s)
s=r.gD(s)<=1?D.t:r.ff(s,1)
g.push(new B.hv(t.c,q,t.b,s,n,D.t,n,D.t))}if(B.Ab(h.h(0,"partes")).length!==0)g.push(new B.hv("Partes do artigo","Cada parte no seu papel","",B.Ab(h.h(0,"partes")),D.ic,D.t,n,D.t))
if(l.gaW1().length!==0){h=A.a([],x.s)
for(l=l.gaW1(),w=l.length,u=0;u<l.length;l.length===w||(0,A.I)(l),++u){p=l[u]
v=p.b
s=p.a
h.push(v.length===0?s:v+": "+s)}g.push(new B.hv("Palavras do artigo","Sem juridiqu\xeas",y.j,h,T.lr,D.t,n,D.t))}return B.Oc(o.x,o.d,"Entenda",o.y,n,o.e,!0,o.w,g,j,n,o.f,o.r,i)}}
B.aKf.prototype={
A(d){var w,v,u,t,s,r=this,q=r.c,p=q.gaQS().length!==0?q.gaQS():"Exemplo do "+r.f,o=r.w,n=q.a
if(n.length===0)n=r.f
w=r.f
v=r.x
u=r.y
t=q.e
s=t.h(0,"texto")
return B.Oc(v,r.d,"Exemplo",u,new B.OF(o,p,v,w,u,null),r.e,!1,o,A.a([new B.hv("Cena",p,B.ed4(A.n(s==null?"":s)),D.t,D.dx,B.Ab(t.h(0,"destaques")),null,B.Ab(t.h(0,"fluxo"))),new B.hv("Como o artigo decide",q.b,q.c,D.t,D.c_,D.t,B.b82(t.h(0,"tabela")),D.t)],x.U),"",null,w,r.r,n)}}
B.aOx.prototype={
A(d){var w,v,u,t,s=null
if(this.c.f.length===0)return new B.a4X("Pegadinhas",!1,this.d,s)
w=A.a([D.o.j(0.24),G.l8],x.W)
v=A.p(22)
u=A.ah(D.o.j(0.42),1)
t=x.p
return A.x(A.a([A.r(s,A.x(A.a([A.M(A.a([A.r(s,C.bra,D.h,s,s,new A.u(D.o.j(0.18),s,s,A.p(14),s,s,D.k),s,42,s,s,s,s,s,42),D.U,C.b8u],t),D.j,s,D.d,D.e,0,s,s),D.a6,C.ed1,D.M,C.eo_],t),D.n,s,D.d,D.e,0,D.i),D.h,s,s,new A.u(s,s,u,v,s,new A.aY(D.aO,D.b2,D.Q,w,s,s),D.k),s,s,s,s,D.el,s,s,s),D.K,A.dk(new B.csP(this))],t),D.av,C.fbZ,D.d,D.e,0,D.i)}}
B.OF.prototype={
gQ0(){var w=this.r
return w==null?"cp-art"+this.c:w},
gaIJ(){var w=this.f
return w==null?"artigo "+this.c:w},
A(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.e
if(k==null)k=B.eNX(m.c)
w=m.gaIJ()
v=m.d
u=m.gQ0()
t=x.O
s=A.p(24)
r=A.ah(D.bV.j(0.48),1.2)
q=A.a([new A.bw(0,D.ap,D.C.j(0.34),D.h9,26),new A.bw(0,D.ap,D.o.j(0.13),D.ha,30)],x.V)
p=m.gQ0()
o=A.p(17)
n=x.p
return A.bA(l,l,l,A.r(l,A.r(l,A.x(A.a([A.dk(new B.bjO(m,k)),new B.qn(A.r(l,A.M(A.a([A.r(D.w,C.bps,D.h,l,l,new A.u(D.o.j(0.16),l,l,A.p(12),l,l,D.k),l,38,l,l,l,l,l,38),D.U,A.Z(A.x(A.a([A.d(v,l,l,l,l,l,C.dYH,l,l,l),D.cB,C.emF],n),D.n,l,D.d,D.e,0,D.i),1)],n),D.n,l,D.d,D.e,0,l,l),D.h,l,l,C.aJu,l,l,l,l,C.b4u,l,l,l),1,l)],n),D.av,l,D.d,D.e,0,D.i),D.a1,l,l,new A.u(D.L,l,l,o,l,l,D.k),l,l,new A.z("moldura-cena-exemplo-"+p,t),l,l,l,l,l),D.h,l,l,new A.u(D.x,l,r,s,q,l,D.k),l,l,new A.z("exemplo-imagem-"+u,t),l,D.dP,l,l,l),!1,l,l,l,!1,l,!1,l,l,l,l,l,l,l,!0,l,l,l,"Imagem do exemplo pr\xe1tico do "+w+": "+v,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,D.a7,l)},
gaq(){return this.d}}
B.hv.prototype={
gaq(){return this.a}}
B.bKm.prototype={
gaq(){return this.a}}
B.aeD.prototype={
A(d){if(A.ab(d,D.aw,x.w).w.ax)return A.pl(this.c,D.v,null)
return A.pl(A.kE(new B.bUs(),this.c,D.aC,AA.iE,null,new A.aZ(1.14,1,x._),x.i),D.v,null)}}
B.aw0.prototype={
goR(){var w=this.ay
return w==null?"cp-art"+this.c:w},
gaw2(){var w=this.as
return w==null?"Art. "+this.c+"\xba":w},
gaw4(){var w=this.ax
return w==null?B.eJx(this.c):w},
gvw(){var w=A.a6(this.d.toLowerCase(),"\xe7","c")
w=A.a6(w,"\xe3","a")
return A.a6(w," ","-")},
gbQp(){var w=this.r
return w.length+D.c.cg(w,0,new B.bfi())},
A(d){return A.dk(new B.bfj(this))},
bKC(){var w=this,v=null,u=new B.bfg(),t=w.goR(),s=w.gvw(),r=A.p(999),q=A.ah(D.c6.j(0.45),1)
return new A.bW(D.a8,v,v,A.de(D.a8,A.r(v,A.M(A.a([u.$2(D.ic,"Mapa"),D.U,u.$2(D.fP,""+w.r.length+" ramos"),D.U,u.$2(Bv.yu,""+w.gbQp()+" elementos")],x.p),D.j,v,D.d,D.E,0,v,v),D.h,v,v,new A.u(A_.oH,v,q,r,v,v,D.k),v,v,new A.z("resumo-folha-"+t+"-"+s,x.O),v,Bq.oQ,v,v,v),D.h,D.aN),v)},
bIz(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.r[d],h=k.goR(),g=k.gvw(),f=A.p(8)
f=A.r(j,A.d(i.a,j,j,j,j,j,AW.Iq,j,j,j),D.h,j,j,new A.u(D.qg,j,j,f,j,j,D.k),j,j,j,j,AT.y4,j,j,j)
w=i.f
v=x.p
w=A.a([A.M(A.a([new A.bU(1,D.am,f,j),D.ad,new A.B(By.m7,A.al(w==null?H.abu[D.m.a4(d,6)]:w,D.c6,j,j,j,22),j)],v),D.n,j,D.d,D.e,0,j,j)],v)
f=i.b
u=f.length
if(u!==0){t=k.w
D.c.v(w,A.a([Bn.fj,A.d(f,j,j,j,j,j,A.ae(j,j,D.c6,j,j,j,j,j,j,j,j,u>42?D.l.U(t,14,17)+2:D.l.U(t,14,17)+4,j,j,D.q,j,1.12,!0,j,j,j,j,j,j,j,j),j,j,j)],v))}f=i.c
if(f.length!==0)D.c.v(w,A.a([D.ah,E.jo(f,j,j,A.ae(j,j,D.a4,j,j,j,j,j,j,j,j,D.l.U(k.w,14,17),j,j,D.q,j,1.45,!0,j,j,j,j,j,j,j,j),j)],v))
f=i.r
if(f.length!==0)w.push(k.bs5(f))
f=i.d
if(J.cf(f))w.push(D.M)
for(u=f.length,t=k.w,s=x.k,r=0;r<f.length;f.length===u||(0,A.I)(f),++r){q=f[r]
p=D.b.cb(q,":")
if(p>2&&p<=42){o=D.b.Z(q,0,p)
n=D.l.U(t,14,17)
m=D.b.q(D.b.az(q,p+1))
l=D.l.U(t,14,17)
o=A.a([new A.bm(o+": ",j,j,D.a3,j,j,j,j,j,j,new A.t(!0,D.c6,j,j,j,j,n-1,D.q,j,j,j,j,1.45,j,j,j,j,j,j,j,j,j,j,j,j,j)),new A.bm(m,j,j,D.a3,j,j,j,j,j,j,new A.t(!0,D.a4,j,j,j,j,l-1,D.q,j,j,j,j,1.45,j,j,j,j,j,j,j,j,j,j,j,j,j))],s)
o=A.eF(new A.bm(j,o,j,D.a3,j,j,j,j,j,j,j),j,j,j,j,j)}else{o=D.l.U(t,14,17)
o=E.jo(q,j,j,new A.t(!0,D.a4,j,j,j,j,o-1,D.q,j,j,j,j,1.45,j,j,j,j,j,j,j,j,j,j,j,j,j),j)}w.push(new A.B(Bt.Mm,new A.aU(D.F,D.d,D.e,D.n,j,D.i,j,0,A.a([C.df2,D.O,new A.aO(1,D.P,o,j)],v),j),j))}f=i.x
if(f.length!==0)w.push(k.bqo(f))
f=i.w
if(f!=null)w.push(k.bdb(f))
return A.x(w,D.n,new A.z("ramo-folha-"+h+"-"+g+"-"+(d+1),x.O),D.d,D.e,0,D.i)},
bs5(d){var w,v,u,t,s,r,q=null,p=this.goR(),o=this.gvw(),n=A.a([],x.p)
for(w=d.length,v=this.w,u=0;u<d.length;d.length===w||(0,A.I)(d),++u){t=d[u]
s=new A.ap(6,6)
r=D.l.U(v,14,17)
n.push(A.r(q,A.d(t,q,q,q,q,q,new A.t(!0,D.qg,q,q,q,q,r-2,D.q,q,q,q,q,1.3,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q),D.h,q,q,new A.u(H.jF,q,q,new A.ay(s,s,s,s),q,q,D.k),q,q,q,q,C.N2,q,q,q))}return new A.B(Ck.un,A.cs(D.az,n,D.aM,new A.z("grifos-folha-"+p+"-"+o,x.O),7,7),q)},
bqo(d){var w,v,u,t,s,r,q,p,o=null,n=this.goR(),m=this.gvw(),l=x.p,k=A.a([],l)
for(w=this.w,v=0;v<d.length;v=s){u=new A.ap(12,12)
t=new A.as(D.c6.j(0.5),1,D.D,-1)
s=v+1
r=A.r(D.w,A.d(""+s,o,o,o,o,o,C.TP,o,o,o),D.h,o,o,H.tB,o,22,o,o,o,o,o,22)
q=d[v]
p=D.l.U(w,14,17)
u=A.a([A.r(o,new A.aU(D.F,D.d,D.e,D.n,o,D.i,o,0,A.a([r,A2.jW,new A.aO(1,D.P,A.d(q,o,o,o,o,o,new A.t(!0,D.a4,o,o,o,o,p-1,D.q,o,o,o,o,1.4,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o),o)],l),o),D.h,o,o,new A.u(A_.oH,o,new A.bq(t,t,t,t),new A.ay(u,u,u,u),o,o,D.k),o,o,o,o,BV.Dn,o,o,o)],l)
if(v<d.length-1)u.push(C.dfZ)
D.c.v(k,u)}return new A.B(Ay.qF,A.x(k,D.av,new A.z("fluxo-folha-"+n+"-"+m,x.O),D.d,D.e,0,D.i),o)},
bdb(d){var w,v,u,t,s,r,q=this,p=null,o=new B.bfh(q),n=q.goR(),m=q.gvw(),l=A.d(d.a,p,p,p,p,p,A.ae(p,p,D.c6,p,p,p,p,p,p,p,p,D.l.U(q.w,14,17),p,p,D.q,p,1.3,!0,p,p,p,p,p,p,p,p),p,p,p),k=A.p(12),j=Br.bKn(D.c6.j(0.45)),i=x.p,h=A.a([],i)
for(w=d.b,v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u)h.push(o.$2$cabecalho(w[u],!0))
h=A.a([new Ae.k3(C.aJE,h)],x.cI)
for(w=d.c,v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u]
s=A.a([],i)
for(r=J.aj(t);r.t();)s.push(o.$1(r.gC(r)))
h.push(new Ae.k3(C.aJW,s))}return new A.B(Ay.qF,A.x(A.a([l,D.M,A.dD(k,Ae.ZK(j,h,p,Au.uI,Au.au8),D.a1,p)],i),D.av,new A.z("tabela-folha-"+n+"-"+m,x.O),D.d,D.e,0,D.i),p)}}
B.aK7.prototype={
aL(d,e){var w,v,u
$.aH()
w=A.b3()
w.r=D.c6.gB(0)
w.c=2
w.d=D.bK
for(v=e.b,u=0;u<v;){d.bM(new A.v(1,u),new A.v(1,D.m.U(u+5,0,v)),w)
u+=10}},
cJ(d){return!1}}
B.aSA.prototype={
aL(d,e){var w,v,u
$.aH()
w=A.b3()
w.r=D.c6.gB(0)
w.c=2
w.d=D.bK
v=e.b
u=v/2
d.bM(new A.v(0,u),new A.v(4,u),w)
d.bM(new A.v(7,u),new A.v(11,u),w)
d.bM(new A.v(11,u),new A.v(15,1),w)
d.bM(new A.v(11,u),new A.v(15,v-1),w)},
cJ(d){return!1}}
B.FI.prototype={
R(){return"TipoGrifoPronto."+this.b}}
B.axb.prototype={
R(){return"ImportanciaGrifoPronto."+this.b}}
B.bc.prototype={}
B.I9.prototype={}
B.axk.prototype={
A(d){var w,v,u,t,s,r,q=null,p=this.c,o=p?D.bs:D.f,n=A.ab(d,D.aw,x.w).w.ax,m=p?"Grifo pronto ativado. Toque para desativar.":"Ativar grifo pronto deste artigo",l=p?D.bs.j(0.16):D.xD,k=A.p(999),j=A.p(999),i=A.p(999),h=A.ah(p?D.bs.j(0.75):D.f.j(0.12),1),g=p?C.a1M:D.nv
g=A.al(g,o.j(p?1:0.72),q,q,q,17)
w=A.d("Grifo pronto",q,1,D.y,q,q,A.ae(q,q,o.j(p?1:0.82),q,q,q,q,q,q,q,q,13,q,q,D.q,q,1.1,!0,q,q,q,q,q,q,q,q),q,q,q)
v=n?D.Z:A1.e5
u=p?D.bs:D.f.j(0.18)
t=A.p(999)
s=n?D.Z:A1.e5
r=p?D.aB:D.a8
return A.bA(q,!0,q,A.aX(!1,D.G,!0,k,A.aA(!1,j,!0,A.r(q,A.M(A.a([g,D.iS,new A.bU(1,D.am,w,q),A2.jW,A.iF(q,Cj.dP0(r,A.r(q,q,D.h,q,q,new A.u(p?C.YH:D.f,q,q,q,q,q,D.ae),q,18,q,q,q,q,q,18),D.aC,s),q,D.aC,new A.u(u,q,q,t,q,q,D.k),v,q,24,C.f8i,q,Bm.MT,q,42)],x.p),D.j,q,D.d,D.E,0,q,q),D.h,q,Bw.q3,new A.u(q,q,h,i,q,q,D.k),q,q,q,q,C.b3b,q,q,q),q,!0,q,q,q,q,C.f8r,q,q,q,q,q,q,this.d,q,q,q,q,q,q,q),D.h,l,0,q,q,q,q,q,D.S),!1,q,q,q,!1,q,!1,q,q,q,q,q,q,q,q,q,q,q,m,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,p,q,q,D.a7,q)}}
B.axV.prototype={
A(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=this.c
if(i.length===0)return D.b7
w=A.a([],x.lg)
for(v=i.length,u=0;t=i.length,u<t;i.length===v||(0,A.I)(i),++u){t=i[u].a.b
if(!D.c.k(w,t))w.push(t)}v=x.p
t=A.M(A.a([C.btV,A2.jW,A.Z(A.d("Grifo pronto ("+t+")",j,j,j,j,j,An.e2,j,j,j),1)],v),D.j,j,D.d,D.e,0,j,j)
s=A.d("Cada cor diz o papel do trecho na regra. Toque num termo grifado ou numa anota\xe7\xe3o para abrir o detalhe.",j,j,j,j,j,A.ae(j,j,D.f.j(0.68),j,j,j,j,j,j,j,j,13,j,j,j,j,1.45,!0,j,j,j,j,j,j,j,j),j,j,j)
r=A.a([],v)
for(q=w.length,u=0;u<w.length;w.length===q||(0,A.I)(w),++u){p=w[u]
r.push(B.aYP(B.bSj(p),B.adO(p)))}t=A.a([t,D.e_,s,D.z,A.cs(D.az,r,D.aM,j,7,7),D.M],v)
for(s=x.O,o=0;o<i.length;++o){r=new A.ap(16,16)
q=i[o].a.b
n=new A.ap(999,999)
n=A.r(j,j,D.h,j,j,new A.u(B.adO(q),j,j,new A.ay(n,n,n,n),j,j,D.k),j,48,j,j,j,j,j,5)
q=A.a([B.aYP(B.bSj(q),B.adO(q)),B.aYP(B.dQQ(i[o].a.c),D.f)],v)
m=i[o].a
l=A.d(m.a,j,j,j,j,j,C0.avt,j,j,j)
k=D.f.j(0.74)
t.push(A.aA(!1,new A.ay(r,r,r,r),!0,new A.B(D.m6,new A.aU(D.F,D.d,D.e,D.n,j,D.i,j,0,A.a([n,D.U,new A.aO(1,D.P,A.x(A.a([new A.pW(D.az,6,6,D.aM,q,j),D.e_,l,D.aa,A.d(m.d,j,j,j,j,j,new A.t(!0,k,j,j,j,j,13.5,j,j,j,j,j,1.5,j,j,j,j,j,j,j,j,j,j,j,j,j),j,j,j)],v),D.n,j,D.d,D.e,0,D.i),j)],v),j),j),j,!0,j,j,j,j,new A.z("grifo-pronto-item-"+o,s),j,j,j,j,j,j,new B.blj(this,o),j,j,j,j,j,j,j))}return A.x(t,D.n,C.fdm,D.d,D.e,0,D.i)}}
B.qn.prototype={
A(d){var w,v
if(A.ab(d,D.aw,x.w).w.ax)return this.c
w=Math.min(this.d,8)*70
v=520+w
return A.kE(new B.bcG(),this.c,new A.fB(w/v,1,D.aC),A.cy(0,0,v,0,0),null,new A.aZ(0,1,x._),x.i)},
glX(){return this.d}}
B.Yw.prototype={
K(){return new B.aPE(null,null)}}
B.aPE.prototype={
gqd(){var w,v=this,u=v.d
if(u===$){w=A.cu(null,C.b1C,null,1,null,v)
v.d!==$&&A.ba()
v.d=w
u=w}return u},
b6(){var w,v,u=this
u.bL()
w=u.c
w.toString
if(A.ab(w,D.aw,x.w).w.ax){w=u.gqd()
w.aX(0)
w.sB(0,0)}else{w=u.gqd()
v=w.r
if(!(v!=null&&v.a!=null))w.wR(0,!0)}},
p(){this.gqd().p()
this.b66()},
A(d){return A.dm(this.gqd(),new B.cvy(this),this.a.c,null)}}
B.apd.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.W(0,w.gcU())
w.au$=null
w.a5()},
bg(){this.bU()
this.bT()
this.cV()}}
B.atN.prototype={
A(d){var w,v,u,t,s=this,r=null,q=M.b_h(s.c),p=D.l.U(s.e,15,20)
if(q===1)return new B.atL(s.d,p,r)
if(q===7)return new B.atM(s.d,p,r)
w=N.alc.h(0,q)
if(w==null)return D.b7
v=""+q
u=s.d
switch(u){case"Ideia":t=new B.aLY(w,p,r)
break
case"Entenda":t=new B.agO(w,p,r)
break
case"Explica\xe7\xe3o":t=new B.agO(w,p,r)
break
case"Exemplo":t=new B.aKe(w,p,r)
break
case"Termos":t=B.e73("termos-piloto-cp-art"+v,w,p,T.lr,w.at,"Cada termo aparece no artigo ou \xe9 necess\xe1rio para entender a frase dele sem trocar o sentido.","TERMOS DO ARTIGO","As palavras, sem juridiqu\xeas")
break
case"Diferen\xe7as":t=new B.aJl(w,p,r)
break
case"Pegadinhas":t=B.e73("pegadinhas-piloto-cp-art"+v,w,p,C.Er,w.ay,"As trocas mais comuns em prova, guardadas s\xf3 nesta aba, sem repetir a Explica\xe7\xe3o.","PEGADINHAS DO ARTIGO","Onde a banca tenta confundir")
break
default:t=D.b7
break}return new B.aK3(t,new A.z("piloto-cp-"+v+"-"+u,x.O))}}
B.aLY.prototype={
A(d){var w=this.c
return new B.aHl(this.d,w.a,"IDEIA CENTRAL",w.c,w.d,null)}}
B.aHl.prototype={
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=A.ab(d,D.T,x.w).w.a.a>=600,k=n.c,j=l?4:3,i=l?21:19,h=D.l.U(k+j,18,i),g=D.l.U(k,15,l?16:15.5)
k=""+n.d
j=x.O
i=A.a([D.o.j(0.24),G.l8],x.W)
w=A.p(22)
v=A.ah(D.o.j(0.42),1)
u=A.cZ(0,A.Nb(90,!0,m,new A.z("ideia-brilho-painel-inicio-art"+k,j),!1,!1),m,0,0,0)
t=l?Ah.qL:C.ML
s=l?42:38
r=l?42:38
q=D.o.j(0.18)
p=A.p(14)
o=x.p
s=A.M(A.a([A.r(m,A.al(D.ky,D.bV,m,m,m,l?23:21),D.h,m,m,new A.u(q,m,m,p,m,m,D.k),m,r,m,m,m,m,m,s),D.U,A.Z(A.d(n.f,m,m,m,m,m,C.wB,m,m,m),1)],o),D.j,m,D.d,D.e,0,m,m)
r=l?16:14
return A.r(m,new A.aN(D.V,m,D.a_,D.v,A.a([u,new A.B(t,A.x(A.a([s,new A.ac(m,r,m,m),E.jo(n.r,m,m,A.ae(m,m,D.f,m,m,m,m,m,m,m,m,h,m,m,D.q,m,1.42,!0,m,m,m,m,m,m,m,m),m),D.z,E.jo(n.w,m,m,A.ae(m,m,K.ki,m,m,m,m,m,m,m,m,g,m,m,D.q,m,1.55,!0,m,m,m,m,m,m,m,m),m)],o),D.n,m,D.d,D.e,0,D.i),m)],o),m),D.a1,m,m,new A.u(m,m,v,w,m,new A.aY(D.aO,D.b2,D.Q,i,m,m),D.k),m,m,new A.z("ideia-card-unico-vermelho-art"+k,j),m,m,m,m,m)}}
B.agO.prototype={
A(d){var w,v,u,t,s,r,q,p=null,o=this.c,n=x.s,m=A.a([],n)
for(w=o.w,v=w.length,u=0;u<v;++u){t=w[u]
m.push(t.a+": "+t.b)}w=A.a([],n)
for(v=o.z,u=0;u<4;++u){s=v[u]
w.push(s.a+": "+s.b)}m=A.a([new B.hv("Central",o.c,o.d,D.t,D.fP,D.t,p,D.t),new B.hv("Passo a passo",o.f,"A ordem de conferir o caso, sem pular etapa.",m,Av.ls,D.t,p,D.t),new B.hv("Desmontando o artigo",o.x,o.y,w,D.jj,D.t,p,D.t)],x.U)
for(w=o.e,v=w.length,u=0;u<v;++u){r=w[u]
m.push(new B.hv(r.a,r.b,r.c,D.t,p,D.t,p,D.t))}n=A.a([],n)
for(w=o.at,u=0;u<4;++u){q=w[u]
n.push(q.a+": "+q.b)}m.push(new B.hv("Palavras do artigo","Sem juridiqu\xeas",y.j,n,T.lr,D.t,p,D.t))
return B.Oc(p,this.d,"Entenda",p,p,"C\xf3digo Penal",!0,o.a,m,o.r,p,p,p,o.b)}}
B.aKe.prototype={
A(d){var w,v,u,t,s=null,r=this.c,q=r.a,p=r.Q,o=A.a([],x.s)
for(w=r.e,v=w.length,u=0;u<v;++u){t=w[u]
o.push(t.a+": "+t.b+" "+t.c)}return B.Oc(s,this.d,"Exemplo",s,new B.OF(q,p,s,s,s,s),"C\xf3digo Penal",!1,q,A.a([new B.hv("Cena",p,r.as,D.t,D.dx,D.t,s,D.t),new B.hv("Como o artigo decide",r.c,r.d,D.t,D.c_,D.t,s,D.t),new B.hv("Aplica\xe7\xe3o parte por parte","Onde a cena encosta no artigo","Cada parte abaixo mostra o papel dela quando a cena acontece.",o,D.ic,D.t,s,D.t)],x.U),"",s,s,s,r.b)}}
B.aMX.prototype={
A(d){var w,v,u,t,s,r=this,q=x.p,p=A.a([],q)
for(w=r.x,v=w.length,u=r.d,t=0;t<v;++t){s=w[t]
p.push(new B.afq(u,s.a,s.b,null))}return A.x(A.a([new B.afk(r.w,r.e,r.f,r.r,null),D.K,new B.ahG(p,null)],q),D.av,new A.z(r.y,x.O),D.d,D.e,0,D.i)},
gaq(){return this.f}}
B.aJl.prototype={
A(d){var w,v,u,t=this.c,s=x.p,r=A.a([C.fh0,D.K],s)
for(w=t.ax,v=this.d,u=0;u<2;++u)D.c.v(r,A.a([new B.aHZ(w[u],v,null),D.a6],s))
return A.x(r,D.av,new A.z("diferencas-piloto-cp-art"+t.a,x.O),D.d,D.e,0,D.i)}}
B.aHZ.prototype={
A(d){var w=null,v=A.p(22),u=A.ah(D.f.j(0.1),1),t=this.c,s=this.d,r=t.b,q=t.c,p=x.p
return A.r(w,A.x(A.a([A.d(t.a,w,w,w,w,w,C.aw_,w,w,w),D.a6,new B.ahG(A.a([B.e6x(s,r.b,r.a),B.e6x(s,q.b,q.a)],p),w),D.z,A.d(t.d,w,w,w,w,w,A.ae(w,w,K.ki,w,w,w,w,w,w,w,w,s,w,w,D.q,w,1.45,!0,w,w,w,w,w,w,w,w),w,w,w)],p),D.av,w,D.d,D.e,0,D.i),D.h,w,w,new A.u(D.x,w,u,v,w,w,D.k),w,w,w,w,D.el,w,w,w)}}
B.afk.prototype={
A(d){var w=this,v=null,u=A.a([D.o.j(0.24),G.l8],x.W),t=A.p(22),s=A.ah(D.o.j(0.42),1),r=D.o.j(0.18),q=A.p(14),p=x.p
return A.r(v,A.x(A.a([A.M(A.a([A.r(v,A.al(w.c,D.bV,v,v,v,23),D.h,v,v,new A.u(r,v,v,q,v,v,D.k),v,42,v,v,v,v,v,42),D.U,A.Z(A.d(w.d,v,v,v,v,v,C.wB,v,v,v),1)],p),D.j,v,D.d,D.e,0,v,v),D.a6,A.d(w.e,v,v,v,v,v,C.TA,v,v,v),D.M,A.d(w.f,v,v,v,v,v,C.ave,v,v,v)],p),D.n,v,D.d,D.e,0,D.i),D.h,v,v,new A.u(v,v,s,t,v,new A.aY(D.aO,D.b2,D.Q,u,v,v),D.k),v,v,v,v,D.el,v,v,v)},
gaq(){return this.e}}
B.ahG.prototype={
A(d){return A.dk(new B.cfp(this))}}
B.afq.prototype={
A(d){var w=null,v=A.p(20),u=D.f.j(0.09)
u=A.ah(u,1)
return A.r(w,A.x(A.a([A.d(this.d,w,w,w,w,w,C.avA,w,w,w),D.M,E.jo(this.e,w,w,A.ae(w,w,K.ki,w,w,w,w,w,w,w,w,this.c,w,w,D.q,w,1.5,!0,w,w,w,w,w,w,w,w),w)],x.p),D.n,w,D.d,D.e,0,D.i),D.h,w,w,new A.u(G.l8,w,u,v,w,w,D.k),w,w,w,w,D.el,w,w,w)},
gaq(){return this.d}}
B.aK3.prototype={
A(d){if(A.ab(d,D.aw,x.w).w.ax)return this.c
return A.kE(new B.c3q(),this.c,D.aC,D.h3,null,new A.aZ(0,1,x._),x.i)}}
B.atL.prototype={
A(d){var w,v=null,u=D.l.U(this.d,15,20),t=this.c
switch(t){case"Ideia":w=new B.aM_(u,v)
break
case"Entenda":w=new B.agP(u,v)
break
case"Explica\xe7\xe3o":w=new B.agP(u,v)
break
case"Exemplo":w=new B.aKg(u,v)
break
case"Termos":w=new B.an6(u,v)
break
case"Diferen\xe7as":w=new B.aJm(u,v)
break
case"Pegadinhas":w=new B.aOy(u,v)
break
default:w=D.b7
break}return new B.agF(w,new A.z("piloto-cp-art1-"+t,x.O))}}
B.atM.prototype={
A(d){var w,v=null,u=D.l.U(this.d,15,20),t=this.c
switch(t){case"Ideia":w=new B.aM0(u,v)
break
case"Entenda":w=new B.agQ(u,v)
break
case"Explica\xe7\xe3o":w=new B.agQ(u,v)
break
case"Exemplo":w=new B.aKh(u,v)
break
case"Termos":w=new B.an7(u,v)
break
case"Diferen\xe7as":w=new B.aJn(u,v)
break
case"Pegadinhas":w=new B.aOz(u,v)
break
default:w=D.b7
break}return new B.agF(w,new A.z("piloto-cp-art7-"+t,x.O))}}
B.lo.prototype={}
B.aM0.prototype={
A(d){var w=D.c.gN(C.a5v)
return new B.afr(this.c,C.fbr,C.f6w,w.c,w.d,"IDEIA CENTRAL",null)}}
B.agQ.prototype={
A(d){var w,v,u,t=null,s=this.c,r=A.a([],x.U)
for(w=x.s,v=0;v<20;++v){u=C.a5v[v]
r.push(new B.hv(u.a,u.f,u.e,A.a(["Trecho: "+u.b,u.r],w),t,D.t,t,D.t))}r.push(C.dt8)
return B.Oc(t,s,"Entenda",t,t,"C\xf3digo Penal",!0,7,r,"Parte por parte, na ordem do artigo, com o trecho original e a fun\xe7\xe3o de cada Inciso, Al\xednea e Par\xe1grafo. Comece pela central, o Caput, e des\xe7a.",new B.an7(s,t),t,t,"Extraterritorialidade")}}
B.aKh.prototype={
A(d){var w=null
return B.Oc(w,this.c,"Exemplo",w,C.byd,"C\xf3digo Penal",!1,7,C.cj6,"Tr\xeas cenas, tr\xeas respostas. Mesmo cen\xe1rio, crime fora do Brasil. O que muda a resposta \xe9 em qual inciso a cena cai e se as condi\xe7\xf5es se juntam.",w,w,w,"Extraterritorialidade")}}
B.an7.prototype={
A(d){var w=this.c,v=x.p
return A.x(A.a([C.fh6,D.K,new B.SH(A.a([B.lm(D.bV,w,D.p_,"Aplica\xe7\xe3o da lei brasileira a crime cometido fora do territ\xf3rio nacional, nas hip\xf3teses que o artigo lista.","Extraterritorialidade"),B.lm(D.bT,w,D.jO,"A pessoa que praticou o crime. \xc9 dela que o artigo fala ao exigir entrada no Brasil ou ao tratar de absolvi\xe7\xe3o l\xe1 fora.","Agente"),B.lm(L.cp,w,AM.a2v,"A confian\xe7a que a sociedade deposita em documentos, moedas, selos e atos oficiais. Crime contra ela atinge essa confian\xe7a.","F\xe9 p\xfablica"),B.lm(O.j9,w,D.uY,"Crime de destruir, no todo ou em parte, grupo nacional, \xe9tnico, racial ou religioso. No inciso I, s\xf3 entra quando o agente \xe9 brasileiro ou domiciliado no Brasil.","Genoc\xeddio"),B.lm(R.bC,w,Cm.r7,"Acordo internacional pelo qual o Brasil se obrigou a reprimir determinado crime, como prev\xea o inciso II, al\xednea a.","Tratado ou conven\xe7\xe3o"),B.lm(X.i4,w,C.a2u,"Entrega de uma pessoa por um pa\xeds a outro para responder a processo ou cumprir pena. O artigo usa a ideia duas vezes: crime extradit\xe1vel em tese e extradi\xe7\xe3o n\xe3o pedida ou negada.","Extradi\xe7\xe3o"),B.lm(D.bV,w,C.bnY,"A possibilidade jur\xeddica de punir. Se ela j\xe1 se extinguiu, por perd\xe3o l\xe1 fora ou outro motivo, a condi\xe7\xe3o do par\xe1grafo 2\xba falha.","Punibilidade"),B.lm(D.bT,w,C.bo8,"Pedido formal do Ministro da Justi\xe7a exigido no par\xe1grafo 3\xba para a lei brasileira alcan\xe7ar o estrangeiro que atingiu brasileiro l\xe1 fora.","Requisi\xe7\xe3o do Ministro da Justi\xe7a")],v),null)],v),D.av,C.fcC,D.d,D.e,0,D.i)}}
B.aJn.prototype={
A(d){var w=this.c
return A.x(A.a([C.az4,D.K,B.S0("Inciso I \xe9 extraterritorialidade incondicionada. Inciso II \xe9 condicionada.",D.bT,D.bV,w,"Qual \xe9 a for\xe7a de cada grupo?","S\xf3 alcan\xe7a com as cinco condi\xe7\xf5es do par\xe1grafo 2\xba reunidas ao mesmo tempo.","Alcan\xe7a direto. Pelo par\xe1grafo 1\xba, mesmo com absolvi\xe7\xe3o ou condena\xe7\xe3o no estrangeiro.","Inciso II","Inciso I"),D.z,B.S0("Dentro do Brasil, a regra \xe9 a lei brasileira. Fora, ela \xe9 exce\xe7\xe3o listada.",R.bC,L.cp,w,"Onde o crime foi cometido?","Crime praticado no estrangeiro s\xf3 fica sob a lei brasileira nas hip\xf3teses listadas.","Crime praticado no territ\xf3rio nacional fica sob a lei brasileira, como regra geral.","Extraterritorialidade, art. 7\xba","Territorialidade, art. 5\xba"),D.z,B.S0("A mesma absolvi\xe7\xe3o tem efeito oposto conforme o inciso da cena.",O.j9,D.bV,w,"A pessoa j\xe1 foi absolvida l\xe1 fora. E agora?","A absolvi\xe7\xe3o l\xe1 fora quebra uma condi\xe7\xe3o do par\xe1grafo 2\xba e impede a aplica\xe7\xe3o.","A absolvi\xe7\xe3o no estrangeiro n\xe3o impede a puni\xe7\xe3o pela lei brasileira, par\xe1grafo 1\xba.","Caso do inciso II","Caso do inciso I"),D.z,B.S0("Num, o brasileiro \xe9 o agente. No outro, o brasileiro \xe9 a v\xedtima.",L.cp,X.i4,w,"Quem \xe9 a v\xedtima e quem praticou?","Crime de estrangeiro contra brasileiro fora do Brasil, com condi\xe7\xf5es, extradi\xe7\xe3o n\xe3o pedida ou negada e requisi\xe7\xe3o do Ministro da Justi\xe7a.","Crime praticado por brasileiro no estrangeiro, com as condi\xe7\xf5es do par\xe1grafo 2\xba.","Par\xe1grafo 3\xba","Inciso II, al\xednea b")],x.p),D.av,C.fe3,D.d,D.e,0,D.i)}}
B.aOz.prototype={
A(d){var w=this.c,v=x.p
return A.x(A.a([C.fh8,D.K,new B.SH(A.a([B.lm(O.j9,w,C.bor,"A lei brasileira n\xe3o alcan\xe7a qualquer crime no estrangeiro. S\xf3 as hip\xf3teses dos incisos I e II e o caso do par\xe1grafo 3\xba.","Nem todo crime l\xe1 fora entra"),B.lm(D.bV,w,C.bnN,"Crime praticado por brasileiro \xe9 inciso II, al\xednea b. Sem as cinco condi\xe7\xf5es do par\xe1grafo 2\xba, a lei brasileira n\xe3o se aplica.","Brasileiro l\xe1 fora n\xe3o \xe9 autom\xe1tico"),B.lm(L.cp,w,D.c9,"No inciso I, a absolvi\xe7\xe3o estrangeira n\xe3o impede. No inciso II, impede. Trocar os dois \xe9 a pegadinha cl\xe1ssica.","Absolvido l\xe1 fora: depende do inciso"),B.lm(R.bC,w,C.a2c,"O inciso II, al\xednea c, fala de aeronaves e embarca\xe7\xf5es brasileiras mercantes ou privadas, em territ\xf3rio estrangeiro e sem julgamento l\xe1. N\xe3o \xe9 qualquer aeronave em qualquer lugar.","Navio e avi\xe3o t\xeam recorte"),B.lm(X.i4,w,C.a2o,"No par\xe1grafo 3\xba, al\xe9m da v\xedtima brasileira, precisa das condi\xe7\xf5es do par\xe1grafo 2\xba, da extradi\xe7\xe3o n\xe3o pedida ou negada e da requisi\xe7\xe3o do Ministro da Justi\xe7a.","V\xedtima brasileira n\xe3o basta"),B.lm(D.bT,w,D.uY,"No inciso I, al\xednea d, genoc\xeddio s\xf3 entra quando o agente for brasileiro ou domiciliado no Brasil.","Genoc\xeddio tem agente certo")],v),null)],v),D.av,C.f8Y,D.d,D.e,0,D.i)}}
B.aM_.prototype={
A(d){return new B.afr(this.c,C.f6n,C.f66,"Ningu\xe9m pode ser punido por um crime que ainda n\xe3o existia.","E nenhuma pena vale se ela n\xe3o estava prevista antes.","IDEIA CENTRAL",null)}}
B.afr.prototype={
A(d){var w,v,u,t,s,r,q,p=this,o=null,n=A.ab(d,D.T,x.w).w.a.a>=600,m=p.c,l=n?4:3,k=n?21:19,j=D.l.U(m+l,18,k),i=D.l.U(m,15,n?16:15.5)
m=A.a([D.o.j(0.24),G.l8],x.W)
l=A.p(22)
k=A.ah(D.o.j(0.42),1)
w=A.cZ(0,A.Nb(90,!0,o,p.e,!1,!1),o,0,0,0)
v=n?Ah.qL:C.ML
u=n?42:38
t=n?42:38
s=D.o.j(0.18)
r=A.p(14)
q=x.p
u=A.M(A.a([A.r(o,A.al(D.ky,D.bV,o,o,o,n?23:21),D.h,o,o,new A.u(s,o,o,r,o,o,D.k),o,t,o,o,o,o,o,u),D.U,A.Z(A.d(p.w,o,o,o,o,o,C.wB,o,o,o),1)],q),D.j,o,D.d,D.e,0,o,o)
t=n?16:14
return A.r(o,new A.aN(D.V,o,D.a_,D.v,A.a([w,new A.B(v,A.x(A.a([u,new A.ac(o,t,o,o),E.jo(p.f,o,o,A.ae(o,o,D.f,o,o,o,o,o,o,o,o,j,o,o,D.q,o,1.42,!0,o,o,o,o,o,o,o,o),o),D.z,E.jo(p.r,o,o,A.ae(o,o,K.ki,o,o,o,o,o,o,o,o,i,o,o,D.q,o,1.55,!0,o,o,o,o,o,o,o,o),o)],q),D.n,o,D.d,D.e,0,D.i),o)],q),o),D.a1,o,o,new A.u(o,o,k,l,o,new A.aY(D.aO,D.b2,D.Q,m,o,o),D.k),o,o,p.d,o,o,o,o,o)}}
B.agP.prototype={
A(d){var w=null,v=this.c
return B.Oc(w,v,"Entenda",w,w,"C\xf3digo Penal",!0,1,C.c9L,"O artigo tem duas travas. Uma protege contra crime criado depois do fato. A outra protege contra pena criada ou aumentada depois dele.",new B.an6(v,w),w,w,"Anterioridade da lei")}}
B.aKg.prototype={
A(d){var w=null
return B.Oc(w,this.c,"Exemplo",w,C.byc,"C\xf3digo Penal",!1,1,C.bZS,"A mesma conduta, em datas diferentes. Imagine vender o produto X. Em janeiro ela ainda n\xe3o era crime. Em fevereiro, uma lei nova passa a defini-la como crime.",w,w,w,"Anterioridade da lei")}}
B.aOy.prototype={
A(d){var w=this.c,v=x.p
return A.x(A.a([C.fh5,D.K,new B.SH(A.a([B.lm(O.j9,w,D.c9,"Se a lei j\xe1 existia antes do fato, a puni\xe7\xe3o pode ocorrer normalmente. O art. 1\xba s\xf3 barra crime ou pena criados depois da conduta.","Anterioridade n\xe3o \xe9 impunidade"),B.lm(D.bV,w,Al.nz,"Conduta parecida com a proibida, mas fora do texto da lei, n\xe3o vira crime por semelhan\xe7a. Punir por analogia em preju\xedzo da pessoa \xe9 proibido.","Analogia prejudicial n\xe3o cria crime"),B.lm(L.cp,w,D.uY,"Reprova\xe7\xe3o moral, costume, not\xedcia, vontade da autoridade ou semelhan\xe7a com outro crime n\xe3o substituem a lei anterior.","O que n\xe3o basta"),B.lm(R.bC,w,C.a2u,"Lei posterior mais favor\xe1vel pode alcan\xe7ar fato antigo pelo art. 2\xba. Lei posterior mais grave, nunca, porque isso quebra a anterioridade.","Favor\xe1vel volta, grave n\xe3o volta")],v),null)],v),D.av,C.f8Z,D.d,D.e,0,D.i)}}
B.an6.prototype={
A(d){var w=this.c,v=x.p
return A.x(A.a([C.fh7,D.K,new B.SH(A.a([B.lm(D.bV,w,D.c_,"Crime e pena s\xf3 existem quando uma lei os prev\xea. Autoridade, costume e reprova\xe7\xe3o moral n\xe3o criam crime.","Legalidade"),B.lm(D.bT,w,D.kB,"A lei precisa existir antes da conduta. Lei criada depois n\xe3o transforma o fato antigo em crime.","Anterioridade"),B.lm(L.cp,w,D.bW,"\xc9 a pena prevista na lei para aquele crime, com a esp\xe9cie e os limites que podem ser aplicados.","Comina\xe7\xe3o legal"),B.lm(R.bC,w,C.bnK,"\xc9 a lei que j\xe1 definia a conduta como crime e previa a pena quando a pessoa agiu ou deixou de agir.","Lei anterior"),B.lm(X.i4,w,D.jO,"\xc9 a a\xe7\xe3o ou a omiss\xe3o da pessoa. \xc9 a data do fato que decide qual lei pode ser usada contra ela.","Fato"),B.lm(O.j9,w,D.c9,"\xc9 a consequ\xeancia prevista para o crime. Ela tamb\xe9m precisa estar na lei antes do fato, n\xe3o basta o crime existir.","Pena")],v),null)],v),D.av,C.fcD,D.d,D.e,0,D.i)}}
B.aJm.prototype={
A(d){var w="Anterioridade",v=this.c
return A.x(A.a([C.az4,D.K,B.S0("Sem lei, falha a legalidade. Com lei s\xf3 depois do fato, falha a anterioridade.",D.bT,D.bV,v,"O que cada uma exige?","Essa lei precisa existir antes da a\xe7\xe3o ou da omiss\xe3o.","Precisa existir lei definindo o crime e prevendo a pena.",w,"Legalidade"),D.z,B.S0("Uma parte diz o que \xe9 proibido. A outra diz qual puni\xe7\xe3o j\xe1 estava prevista.",R.bC,L.cp,v,"O que a lei anterior precisa dizer?","Prever a consequ\xeancia e os limites da puni\xe7\xe3o que podem ser aplicados.","Descrever a conduta proibida com clareza suficiente para a pessoa saber o que n\xe3o pode fazer.","Cominar a pena","Definir o crime"),D.z,B.S0("A anterioridade impede a volta prejudicial. Lei posterior favor\xe1vel segue a regra pr\xf3pria do art. 2\xba.",D.bV,D.bT,v,"Qual \xe9 a rela\xe7\xe3o entre elas?","\xc9 a consequ\xeancia: lei nova mais grave n\xe3o volta para alcan\xe7ar fato antigo.","\xc9 a exig\xeancia de entrada: a lei penal precisa vir antes do fato.","Irretroatividade prejudicial",w),D.z,B.S0("Interpretar fica dentro do texto. Analogia prejudicial sai dele para punir, e isso o art. 1\xba n\xe3o permite.",X.i4,O.j9,v,"Onde termina o texto da lei?","Procura o sentido poss\xedvel dentro das palavras que a lei realmente usou.","Cria proibi\xe7\xe3o por semelhan\xe7a com outro crime, mesmo quando a conduta ficou fora do texto.","Interpreta\xe7\xe3o do texto","Analogia prejudicial")],x.p),D.av,C.fe4,D.d,D.e,0,D.i)}}
B.aI_.prototype={
A(d){var w=this,v=null,u=A.p(20),t=A.ah(D.f.j(0.09),1),s=A.d(w.d,v,v,v,v,v,C.avA,v,v,v),r=A.dk(new B.bZG(w)),q=D.o.j(0.12),p=A.p(14),o=A.ah(D.o.j(0.38),1),n=x.p
return A.r(v,A.x(A.a([s,D.z,r,D.z,A.r(v,A.M(A.a([C.bq0,A2.jW,A.Z(E.jo(w.z,v,v,A.ae(v,v,D.f,v,v,v,v,v,v,v,v,w.c,v,v,D.q,v,1.45,!0,v,v,v,v,v,v,v,v),v),1)],n),D.n,v,D.d,D.e,0,v,v),D.h,v,v,new A.u(q,v,o,p,v,v,D.k),v,v,v,v,D.ur,v,v,v)],n),D.av,v,D.d,D.e,0,D.i),D.h,v,v,new A.u(D.x,v,t,u,v,v,D.k),v,v,v,v,D.ac,v,v,v)}}
B.aia.prototype={
A(d){var w=this,v=null,u=w.f,t=u.j(0.1),s=A.p(16),r=A.ah(u.j(0.38),1)
return A.r(v,A.x(A.a([A.d(w.d,v,v,v,v,v,A.ae(v,v,u,v,v,v,v,v,v,v,v,16,v,v,D.q,v,1.3,!0,v,v,v,v,v,v,v,v),v,v,v),D.e_,E.jo(w.e,v,v,A.ae(v,v,K.ki,v,v,v,v,v,v,v,v,w.c,v,v,D.q,v,1.45,!0,v,v,v,v,v,v,v,v),v)],x.p),D.n,v,D.d,D.e,0,D.i),D.h,v,v,new A.u(t,v,r,s,v,v,D.k),v,v,v,v,D.bd,v,v,v)},
gaq(){return this.d}}
B.aWc.prototype={
A(d){var w=null
return A.r(D.w,C.el6,D.h,w,w,new A.u(D.x,w,A.ah(D.f.j(0.16),1),w,w,w,D.ae),w,38,w,w,w,w,w,38)}}
B.Lr.prototype={
A(d){var w=this,v=null,u=A.a([D.o.j(0.24),G.l8],x.W),t=A.p(22),s=A.ah(D.o.j(0.42),1),r=D.o.j(0.18),q=A.p(14),p=x.p
return A.r(v,A.x(A.a([A.M(A.a([A.r(v,A.al(w.c,D.bV,v,v,v,23),D.h,v,v,new A.u(r,v,v,q,v,v,D.k),v,42,v,v,v,v,v,42),D.U,A.Z(A.d(w.d,v,v,v,v,v,C.wB,v,v,v),1)],p),D.j,v,D.d,D.e,0,v,v),D.a6,A.d(w.e,v,v,v,v,v,C.TA,v,v,v),D.M,A.d(w.f,v,v,v,v,v,C.ave,v,v,v)],p),D.n,v,D.d,D.e,0,D.i),D.h,v,v,new A.u(v,v,s,t,v,new A.aY(D.aO,D.b2,D.Q,u,v,v),D.k),v,v,v,v,D.el,v,v,v)},
gaq(){return this.e}}
B.SH.prototype={
A(d){return A.dk(new B.cfw(this))}}
B.aHm.prototype={
A(d){var w,v,u,t,s=this,r=null,q=A.p(20),p=D.f.j(0.09)
p=A.ah(p,1)
w=s.e
v=w.j(0.16)
u=A.p(12)
t=x.p
return A.r(r,A.x(A.a([A.M(A.a([A.r(r,A.al(s.d,w,r,r,r,21),D.h,r,r,new A.u(v,r,r,u,r,r,D.k),r,38,r,r,r,r,r,38),Bp.pC,A.Z(new A.B(N.np,A.d(s.f,r,r,r,r,r,C.dX3,r,r,r),r),1)],t),D.n,r,D.d,D.e,0,r,r),H.atE,E.jo(s.r,r,r,A.ae(r,r,K.ki,r,r,r,r,r,r,r,r,s.c,r,r,D.q,r,1.5,!0,r,r,r,r,r,r,r,r),r)],t),D.n,r,D.d,D.e,0,D.i),D.h,r,r,new A.u(G.l8,r,p,q,r,r,D.k),r,r,r,r,D.ac,r,r,r)},
gaq(){return this.f}}
B.agF.prototype={
A(d){if(A.ab(d,D.aw,x.w).w.ax)return this.c
return A.kE(new B.c3r(),this.c,D.aC,D.h3,null,new A.aZ(0,1,x._),x.i)}}
B.a_q.prototype={
R(){return"TipoResumoArtigo."+this.b}}
B.Ri.prototype={
K(){return new B.aUF(C.axH)}}
B.aUF.prototype={
gYY(){var w=this.a.e,v=D.b.q(A.a6(w,"Art.",""))
return D.b.O(v.toLowerCase(),"art")?this.a.e:"Art. "+v},
A(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.e
if(n===$){w=p.a
v=w.c
u=w.d
t=w.e
s=w.f
r=M.ede(w.r,v,t,u,w.w,s)
p.e!==$&&A.ba()
p.e=r
n=r}w=x.p
v=A.Z(A.x(A.a([C.e9v,D.cB,A.d(p.a.c+" \xb7 "+p.gYY(),o,1,D.y,o,o,D.mL,o,o,o)],w),D.n,o,D.d,D.e,0,D.i),2)
u=D.f.j(0.06)
t=A.p(999)
s=A.ah(D.f.j(0.12),1)
t=A.M(A.a([new A.dL(new B.doi(d),"Voltar",o),v,new A.bU(1,D.am,A.r(o,A.d(n.z,o,1,D.y,o,o,Cf.At,o,o,o),D.h,o,o,new A.u(u,o,s,t,o,o,D.k),o,o,o,o,AJ.h4,o,o,o),o)],w),D.j,o,D.d,D.e,0,o,o)
s=A.dJ(A.M(A.a([p.aeb(C.axH,D.ic,"Conceitual","Conceito e partes",D.cG),D.O,p.aeb(C.eoK,D.mf,"Feynman","Explique simples",D.ai),D.O,p.aeb(C.eoL,D.Em,"Cornell","Perguntas e notas",D.bj)],w),D.j,o,D.d,D.e,0,o,o),o,D.H,o,o,o,o,!1,D.F)
v=A.ab(d,D.aw,x.w).w.ax?D.Z:D.kn
u=p.d
switch(u.a){case 0:q=new B.aRF(n,p.gYY(),o)
break
case 1:q=new B.aRH(n,p.gYY(),o)
break
case 2:q=new B.aRG(n,p.a.c,p.gYY(),o)
break
default:q=o}return A.by(o,D.L,A.ch(!0,A.x(A.a([new A.B(C.a0E,t,o),new A.B(C.b3C,s,o),A.Z(new A.hn(new A.h5(q,new A.z(u,x.hy)),v,o,D.aC,D.hJ,new B.doj(),A.jD(),o),1)],w),D.j,o,D.d,D.e,0,D.i),D.W,!0),o,o,o)},
aeb(d,e,f,g,h){var w,v,u,t,s=null,r=this.d===d,q=A.p(18),p=this.c
p.toString
p=A.ab(p,D.aw,x.w).w.ax?D.Z:A1.e5
w=r?h:G.l8
v=A.p(18)
u=A.ah(r?h:D.f.j(0.1),1)
t=x.p
return A.bA(s,!0,s,A.aA(!1,q,!0,A.iF(s,A.M(A.a([A.al(e,D.f,s,s,s,20),D.O,A.x(A.a([A.d(f,s,s,s,s,s,C.e5O,s,s,s),D.aD,A.d(g,s,s,s,s,s,A.ae(s,s,D.f.j(0.78),s,s,s,s,s,s,s,s,11,s,s,s,s,1.05,!0,s,s,s,s,s,s,s,s),s,s,s)],t),D.n,s,D.d,D.e,0,D.i)],t),D.j,s,D.d,D.E,0,s,s),s,D.aC,new A.u(w,s,u,v,s,s,D.k),p,s,s,s,s,C.b33,s,s),s,!0,s,s,s,s,new A.z("resumo-artigo-tipo-"+d.b,x.O),s,s,s,s,s,s,new B.doh(this,d),s,s,s,s,s,s,s),!1,s,s,s,!1,s,!1,s,s,s,s,s,s,s,s,s,s,s,"Resumo "+f+", "+g,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,r,s,s,s,s,s,s,D.a7,s)}}
B.aRF.prototype={
A(d){var w,v,u,t,s,r,q,p=null,o=A.p(26),n=A.ah(D.cG.j(0.55),1),m=this.c,l=x.p
o=A.a([new B.qn(A.r(p,A.x(A.a([C.ebQ,D.X,A.d(m.a,p,p,p,p,p,C.e_i,p,p,p),D.ah,A.d(this.d,p,p,p,p,p,C.e2Y,p,p,p),D.bJ,A.d(m.b,p,p,p,p,p,C.dWZ,p,p,p),D.X,A.d(m.c,p,p,p,p,p,A.ae(p,p,D.f.j(0.78),p,p,p,p,p,p,p,p,15,p,p,p,p,1.5,!0,p,p,p,p,p,p,p,p),p,p,p)],l),D.n,p,D.d,D.e,0,D.i),D.h,p,p,new A.u(p,p,n,o,p,C.bY1,D.k),p,p,p,p,D.ak,p,p,p),0,p),D.d0,C.fnp,D.z],l)
for(n=m.d,w=0;w<n.length;w=v){v=w+1
D.c.v(o,A.a([new B.qn(new B.aeX(v,n[w],D.cG,p),w,p),D.X],l))}n=m.r
if(n.length!==0){u=A.a([D.z,C.fnq,D.z],l)
for(t=n.length,s=0;s<n.length;n.length===t||(0,A.I)(n),++s){r=n[s]
D.c.v(u,A.a([new B.a0p(r.a,r.b,D.cG,p),D.X],l))}D.c.v(o,u)}n=m.w
if(n.length!==0){m=A.a([D.z,C.fns,D.z],l)
for(u=n.length,s=0;s<n.length;n.length===u||(0,A.I)(n),++s){q=n[s]
D.c.v(m,A.a([new B.a0p(q.a,q.b,D.ai,p),D.X],l))}D.c.v(o,m)}return A.bn(!0,p,o,p,C.f7l,C.a01,p,p,D.B,!1)}}
B.aRH.prototype={
A(d){var w,v,u,t,s=null,r=A.p(8),q=A.ah(D.a0,1),p=x.p,o=A.M(A.a([A.r(s,C.egD,D.h,s,s,new A.u(D.bb,s,s,A.p(999),s,s,D.k),s,s,s,s,A0.ks,s,s,s),D.bF,A.d(this.d,s,s,s,s,s,G.avy,s,s,s)],p),D.j,s,D.d,D.e,0,s,s),n=this.c,m=A.d("Explique "+n.a.toLowerCase()+" como se fosse para uma crian\xe7a",s,s,s,s,s,C.e0D,s,s,s),l=A.p(18),k=A.ah(D.a0,1)
r=A.a([new B.qn(A.r(s,A.x(A.a([o,D.bJ,m,D.K,A.r(s,A.d("\u201c"+n.b+"\u201d",s,s,s,s,s,C.dXK,s,s,s),D.h,s,s,new A.u(A3.kb,s,k,l,s,s,D.k),s,s,s,s,D.ac,s,s,1/0),D.a6,A.d(n.c,s,s,s,s,s,C.dV9,s,s,s)],p),D.n,s,D.d,D.e,0,D.i),D.h,s,s,new A.u(D.x,s,q,r,C.cNv,s,D.k),s,s,s,s,D.ak,s,s,s),0,s),D.d0,C.fnr,D.z],p)
for(q=n.e,w=0;w<q.length;w=v){v=w+1
D.c.v(r,A.a([new B.qn(new B.aeX(v,q[w],D.ai,s),w,s),D.X],p))}r.push(D.z)
q=A.p(22)
o=A.ah(D.ai.j(0.45),1)
r.push(A.r(s,A.x(A.a([C.dIf,D.z,A.d(n.x,s,s,s,s,s,C.dXk,s,s,s),D.ah,A.d(n.y,s,s,s,s,s,A.ae(s,s,D.f.j(0.82),s,s,s,s,s,s,s,s,15,s,s,s,s,1.52,!0,s,s,s,s,s,s,s,s),s,s,s)],p),D.n,s,D.d,D.e,0,D.i),D.h,s,s,new A.u(C.aVF,s,o,q,s,s,D.k),s,s,s,s,D.el,s,s,s))
q=n.w
if(q.length!==0){o=A.a([D.d0,C.fno,D.z],p)
for(n=q.length,u=0;u<q.length;q.length===n||(0,A.I)(q),++u){t=q[u]
D.c.v(o,A.a([new B.a0p(t.a,t.b,D.ai,s),D.X],p))}D.c.v(r,o)}r.push(D.M)
r.push(A.r(s,C.efx,D.h,s,s,new A.u(N.xo,s,s,A.p(18),s,s,D.k),s,s,s,s,D.ac,s,s,s))
return A.bn(!0,s,r,s,C.fe5,C.a01,s,s,D.B,!1)}}
B.aRG.prototype={
A(d){var w,v,u=this,t=null,s=A.bd(0,A.r(t,t,D.h,D.m2.j(0.65),t,t,t,t,t,t,t,t,t,1),t,t,34,t,0,t),r=A.r(t,C.ejn,D.h,t,t,new A.u(D.j4,t,t,A.p(6),t,t,D.k),t,t,t,t,A0.ks,t,t,t),q=A.p(999),p=u.c,o=p.b,n=u.e,m=x.p
q=A.Z(A.x(A.a([A.r(t,A.d(p.a,t,t,t,t,t,C.dVm,t,t,t),D.h,t,t,new A.u(A5.cU,t,t,q,t,t,D.k),t,t,t,t,C.b4q,t,t,t),D.z,A.d(o,t,t,t,t,t,C.e0f,t,t,t),D.M,A.d(u.d+" \xb7 "+n,t,t,t,t,t,C.dZH,t,t,t)],m),D.n,t,D.d,D.e,0,D.i),1)
w=A.p(999)
v=A.ah(D.j4,1)
q=A.M(A.a([q,D.U,A.r(D.w,A.d(D.b.q(A.a6(n,"Art.","")),t,1,t,t,t,C.e0m,t,t,t),D.h,t,t,new A.u(H.jF,t,v,w,t,t,D.k),t,36,t,t,t,t,t,44)],m),D.n,t,D.d,D.e,0,t,t)
n=A.dk(new B.cyW(u))
w=A.p(14)
v=A.ah(D.a0,1)
return A.bn(!0,t,A.a([new B.qn(A.r(t,new A.aN(D.V,t,D.a_,D.v,A.a([s,new A.B(C.b5Y,A.x(A.a([new A.bW(D.a8,t,t,r,t),D.K,q,D.d0,Ax.lf,D.a6,n,Ax.lf,D.K,A.r(t,A.x(A.a([C.eau,D.M,A.d(o+" "+p.c,t,t,t,t,t,C.dWQ,t,t,t)],m),D.n,t,D.d,D.e,0,D.i),D.h,t,t,new A.u(A3.kb,t,v,w,t,t,D.k),t,t,t,t,D.ac,t,t,t)],m),D.av,t,D.d,D.e,0,D.i),t)],m),t),D.h,t,t,C.aK8,t,t,C.fc2,t,t,t,t,1/0),0,t)],m),t,C.f63,C.b2H,t,t,D.B,!1)}}
B.aMO.prototype={
A(d){var w=null,v=this.d,u=x.p,t=A.M(A.a([A.r(D.w,A.d(""+this.c,w,w,w,w,w,C.dXI,w,w,w),D.h,w,w,H.tB,w,24,w,w,w,w,w,24),D.O,A.Z(A.d(v.a,w,w,w,w,w,C.e6M,w,w,w),1)],u),D.n,w,D.d,D.e,0,w,w),s=A.d(v.b,w,w,w,w,w,C.e0P,w,w,w)
return A.r(w,this.e?A.M(A.a([A.Z(t,4),Ao.rU,A.Z(s,8)],u),D.n,w,D.d,D.e,0,w,w):A.x(A.a([t,D.e_,new A.B(C.b5T,s,w)],u),D.n,w,D.d,D.e,0,D.i),D.h,w,w,BD.Bx,w,w,w,w,D.ce,w,w,w)}}
B.M9.prototype={
A(d){var w=null
return A.M(A.a([A.al(this.c,this.e,w,w,w,21),D.O,A.Z(A.d(this.d,w,w,w,w,w,C.dZU,w,w,w),1)],x.p),D.j,w,D.d,D.e,0,w,w)},
gaq(){return this.d}}
B.aeX.prototype={
A(d){var w=null,v=A.p(20),u=A.ah(D.f.j(0.08),1),t=this.d,s=x.p
return A.r(w,A.M(A.a([A.r(D.w,A.d(""+this.c,w,w,w,w,w,D.he,w,w,w),D.h,w,w,new A.u(this.e,w,w,w,w,w,D.ae),w,34,w,w,w,w,w,34),D.U,A.Z(A.x(A.a([A.d(t.a,w,w,w,w,w,BA.It,w,w,w),D.ah,A.d(t.b,w,w,w,w,w,A.ae(w,w,D.f.j(0.78),w,w,w,w,w,w,w,w,14.5,w,w,w,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w)],s),D.n,w,D.d,D.e,0,D.i),1)],s),D.n,w,D.d,D.e,0,w,w),D.h,w,w,new A.u(D.x,w,u,v,w,w,D.k),w,w,w,w,D.ac,w,w,w)}}
B.a0p.prototype={
A(d){var w=null,v=this.e,u=v.j(0.1),t=A.p(18),s=A.ah(v.j(0.32),1)
return A.r(w,A.x(A.a([A.d(this.c,w,w,w,w,w,A.ae(w,w,v,w,w,w,w,w,w,w,w,15.5,w,w,D.q,w,1.25,!0,w,w,w,w,w,w,w,w),w,w,w),D.ah,A.d(this.d,w,w,w,w,w,A.ae(w,w,D.f.j(0.82),w,w,w,w,w,w,w,w,14.5,w,w,w,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),D.n,w,D.d,D.e,0,D.i),D.h,w,w,new A.u(u,w,s,t,w,w,D.k),w,w,w,w,D.ac,w,w,1/0)},
gaq(){return this.c}}
B.kg.prototype={
aPi(d,e,f){var w=this,v=e==null?w.d:e
return new B.kg(w.a,w.b,w.c,v,w.e,w.f,d,f)},
bXg(d,e){return this.aPi(d,null,e)},
apu(){var w,v=this,u=v.d,t=C.QP.h(0,u)
if(t==null)t="rgba(253, 230, 138, 0.30)"
w=v.r
return A.a5(["lineIndex",v.a,"startOffset",v.b,"endOffset",v.c,"text",v.e,"color",t,"corNome",u,"origem",v.f,"anotacao",w,"annotation",w,"tags",v.w],x.N,x.z)}}
B.arw.prototype={
R(){return"AcaoGavetaGrifoVacatio."+this.b}}
B.abG.prototype={}
B.Op.prototype={
K(){return new B.ahx(new A.ci(D.aS,$.aD()))}}
B.ahx.prototype={
gad5(){var w,v=this.d
if(v===$){w=this.a.c
v=this.d=new A.ci(new A.el(w.r,D.dC,D.cs),$.aD())}return v},
gazi(){var w=this.f
return w===$?this.f=this.a.c.d:w},
gJe(){var w,v=this.r
if(v===$){w=A.G(this.a.c.w,x.N)
this.r=w
v=w}return v},
p(){var w=this.gad5(),v=$.aD()
w.a1$=v
w.Y$=0
w=this.e
w.a1$=v
w.Y$=0
this.a5()},
a1o(d){var w,v,u,t,s=this,r=A.G(s.gJe(),x.N)
for(w=d.split(","),v=w.length,u=0;u<v;++u){t=D.b.q(w[u])
if(t.length!==0&&!D.c.aO(r,new B.cf0(t)))r.push(t)}s.l(new B.cf1(s,r))
s.e.cd(0,D.bL)},
gaAn(){var w=this,v=w.a.c,u=w.gazi()
return v.aPi(D.b.q(w.gad5().a.a),u,w.gJe())},
A(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=x.w,d=A.ab(a2,D.T,e).w.a.a,a0=d<430?d*0.94:430,a1=C.my.h(0,g.gazi())
if(a1==null)a1=C.LF
w=x.p
v=A.M(A.a([A.r(f,C.br2,D.h,f,f,new A.u(a1.j(0.9),f,f,A.p(13),f,f,D.k),f,42,f,f,f,f,f,42),D.U,C.b7g,A.b5(f,f,f,f,D.hP,f,f,new B.cf5(a2),f,f,f,"Fechar",f)],w),D.j,f,D.d,D.e,0,f,f)
u=A.p(16)
t=A.ah(D.f.j(0.14),1)
s=D.b.q(g.a.c.e)
u=A.r(f,A.d(s.length===0?"Trecho grifado":s,f,f,f,f,f,C.dZb,f,f,f),D.h,f,f,new A.u(a1,f,t,u,f,f,D.k),f,f,f,f,D.bd,f,f,f)
t=A.a([],w)
for(s=C.my.gbW(C.my),s=s.gS(s),r=x.O;s.t();){q=s.gC(s)
p=q.a
o=q.b.j(0.95)
n=g.f
m=(n===$?g.f=g.a.c.d:n)===p?D.f:D.f.j(0.28)
n=g.f
if(n===$){n=g.f=g.a.c.d
l=n}else l=n
k=new A.as(m,n===p?3:1,D.D,-1)
m=l===p?C.bsU:f
t.push(new A.B(C3.a_c,A.aA(!1,f,!0,A.r(f,m,D.h,f,f,new A.u(o,f,new A.bq(k,k,k,k),f,f,f,D.ae),f,40,f,f,f,f,f,40),D.b1,!0,f,f,f,f,new A.z("gaveta-grifo-cor-"+p,r),f,f,f,f,f,f,new B.cf6(g,q),f,f,f,f,f,f,f),f))}u=A.a([u,D.aI,C.ehq,D.X,A.M(t,D.j,f,D.d,D.e,0,f,f),D.d0,C.axf,D.X,A.cT(f,D.t,!0,f,!0,D.v,f,A.cW(),g.gad5(),f,f,f,f,f,2,A.ea(f,new A.cb(4,A.p(16),new A.as(D.f.j(0.14),1,D.D,-1)),f,f,f,f,f,f,!0,new A.cb(4,A.p(16),new A.as(D.f.j(0.14),1,D.D,-1)),f,f,f,f,f,D.x,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,"Escreva o que voc\xea quer lembrar...",f,f,f,f,f,f,f,f,f,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),D.H,!0,f,f,!0,f,!1,f,D.aH,f,f,f,C.f4R,f,f,f,f,f,9,5,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,D.ak,f,f,f,f,f,f,f,f,f,f,f,f,!0,D.ag,f,C.dSC,f,f,f,f),D.d0,C.eaf,D.X],w)
if(g.gJe().length!==0){t=A.a([],w)
for(s=g.gJe(),r=s.length,j=0;j<s.length;s.length===r||(0,A.I)(s),++j){i=s[j]
t.push(new B.axg(A.d(i,f,f,f,f,f,f,f,f,f),new B.cf7(g,i),f))}D.c.v(u,A.a([A.cs(D.az,t,D.aM,f,8,8),D.z],w))}u.push(A.M(A.a([A.Z(A.cT(f,D.t,!1,f,!0,D.v,f,A.cW(),g.e,f,f,f,f,f,2,A.ea(f,new A.cb(4,A.p(16),new A.as(D.f.j(0.14),1,D.D,-1)),f,f,f,f,f,f,!0,new A.cb(4,A.p(16),new A.as(D.f.j(0.14),1,D.D,-1)),f,f,f,f,f,D.x,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,"Nova tag",f,f,f,f,f,f,f,f,f,f,!0,!0,!1,f,C.bvB,f,f,f,f,f,f,f,f,f,f,f,f,f),D.H,!0,f,f,!0,f,!1,f,D.aH,f,f,f,C.f9M,f,f,f,f,f,1,f,f,!1,"\u2022",f,f,f,g.gbzj(),f,!1,f,f,!1,f,!0,f,D.ak,f,f,f,f,f,f,f,f,f,f,f,f,!0,D.ag,f,D.aQ,f,D.Af,f,f),1),D.ad,Ch.AB(BY.Ew,C.f6P,new B.cf8(g),"Adicionar tag",f)],w),D.j,f,D.d,D.e,0,f,f))
u.push(D.z)
t=A.a([],w)
for(j=0;j<4;++j){h=C.cp9[j]
if(!D.c.aO(g.gJe(),new B.cf9(h)))t.push(BF.H4(f,f,f,A.d(h,f,f,f,f,f,f,f,f,f),f,new B.cfa(g,h),f,f,f))}u.push(A.cs(D.az,t,D.aM,f,8,8))
u=A.Z(A.bn(!0,f,u,f,f,AU.MQ,f,f,D.B,!1),1)
e=A.ab(a2,D.fo,e).w
t=D.f.j(0.1)
return new A.bW(D.aB,f,f,A.aX(!1,D.G,!0,C.aGs,new A.ac(a0,1/0,A.ch(!0,A.x(A.a([new A.B(C.b4X,v,f),u,A.r(f,A.M(A.a([new A.bU(1,D.am,A.de(D.a8,A.mF(BZ.yG,C.f4N,C.ecx,new B.cfb(g,a2),A.hF(f,f,f,f,f,f,f,f,f,f,f,D.dN,f,f,f,f,f,D.fM,f,f,f,f,f,f,f,f)),D.h,D.aN),f),D.bF,new A.bU(1,D.am,A.de(D.w,A.dr(Ci.Uq,f,f,f,new B.cfc(a2),f,A.hF(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,D.fM,f,f,f,f,f,f,f,f)),D.h,D.aN),f),D.O,new A.bU(1,D.am,A.de(D.aB,U.d_(B7.p5,C.f7D,BL.IS,new B.cfd(g,a2),f),D.h,D.aN),f)],w),D.j,f,D.d,D.e,0,f,f),D.h,f,f,new A.u(f,f,new A.bq(new A.as(t,1,D.D,-1),D.A,D.A,D.A),f,f,f,D.k),f,f,f,f,new A.O(16,12,16,14+e.f.d),f,f,f)],w),D.j,f,D.d,D.e,0,D.i),D.W,!0),f),D.a1,D.L,24,C.fcF,f,f,f,f,D.S),f)}}
B.Ep.prototype={}
B.ayS.prototype={}
B.adE.prototype={
K(){return new B.anh(A.a([],x.fR),A3.abP,C.ctR)}}
B.anh.prototype={
ae5(d){var w,v
for(w=this.d,v=x.C;w.length<=d;)w.push(new A.c8(null,v))
return w[d]},
b2(d){var w=this
w.be(d)
if(!w.a.w){w.x=w.w=w.r=null
w.z=!1}},
p(){var w=this.Q
if(w!=null)w.T(0)
this.a5()},
aH1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h={}
if(j.e.length===0)return i
h.a=-1
for(w=d.b,v=x.gx,u=i,t=1/0,s=0;r=j.e,s<r.length;++s){r=j.ae5(s)
r=$.aJ.aR$.x.h(0,r)
q=v.a(r==null?i:r.gav())
if(q==null||q.fy==null)continue
r=A.dR(q.bP(0,i),D.N)
p=q.fy
if(p==null)p=A.aF(A.aS("RenderBox was not laid out: "+A.ax(q).n(0)+"#"+A.dt(q)))
r=r.b
p=r+p.b
if(w<r)o=r-w
else o=w>p?w-p:0
if(o<t){h.a=s
u=q
t=o}}w=h.a
if(w<0||u==null)return i
n=B.a3K(r[w].a)
w=h.a
m=w===0?j.a.d.length+3:0
w=j.f[w]
v=x.k
r=A.a([],v)
if(h.a===0)D.c.v(r,A.a([A.bz(i,i,i,i,i,i,i,i,i,C.Ty,j.a.d),C.auV],v))
v=j.e[h.a]
p=j.a.r
l=A.a3(p).i("S<1>")
p=A.G(new A.S(p,new B.due(h),l),l.i("J.E"))
D.c.v(r,B.dWY(v.a,D.bV,p))
w=A.bz(r,i,i,i,i,i,i,i,i,w,i)
v=j.c.a_(x.in).w
r=j.c
r.toString
r=A.cw(r,D.bt)
r=r==null?i:r.gbZ()
k=A.o1(i,D.cl,i,i,i,w,D.ag,v,i,r==null?D.aR:r,D.bN)
k.Vc(u.gM(0).a)
return new A.aQ3(D.m.U(k.fI(u.fe(d)).a-m,0,n.length),h.a)},
aLI(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=j.r,h=j.w
if(i==null||h==null)return C.ctS
w=h.b
v=i.b
if(w>=v)w=w===v&&h.a<i.a
else w=!0
if(w){u=i
t=h}else{u=h
t=i}s=new B.duf()
r=A.a([],x.aF)
q=t.b
w=u.b
p=t.a
o=u.a
n=q
for(;;){if(!(n<=w&&n<j.e.length))break
m=B.a3K(j.e[n].a)
l=n===q?p:0
k=n===w?o:m.length
v=m.length
for(;;){if(!(l>0&&l<v&&s.$1(m[l-1])&&s.$1(m[l])))break;--l}for(;;){if(!(k>0&&k<v&&s.$1(m[k-1])&&s.$1(m[k])))break;++k}if(k>l&&D.b.q(D.b.Z(m,l,k)).length!==0)r.push(new A.ak7([k,l,n,D.b.Z(m,l,k)]));++n}return r},
bHH(){var w,v,u,t,s=A.a([],x.Z)
for(w=this.aLI(),v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u].a
s.push(new B.kg(t[2],t[1],t[0],this.a.y,t[3],"manual","",D.t))}return s},
bAc(){var w=this
w.y=w.x=w.w=w.r=null
w.z=!1},
bgJ(d){var w,v=this,u=v.a.w
if(!u||v.x!=null)return
w=v.aH1(d.gbk(d))
if(w==null)return
v.l(new B.du4(v,d,w))},
bgL(d){var w,v,u,t=this
if(d.gcn()!==t.x)return
w=t.y
v=w!=null&&d.gbk(d).al(0,w).gdX()>10
u=t.aH1(d.gbk(d))
if(u==null&&!v)return
t.l(new B.du5(t,v,u))},
bgN(d){var w,v,u,t=this
if(d.gcn()!==t.x)return
w=t.aLI()
v=t.z
t.l(t.gaEE())
if(w.length===0)return
if(v)t.a.z.$1(w)
else{t.a.toString
u=D.c.gN(w).a
t.a.x.$4(u[2],u[1],u[0],u[3])}},
bgH(d){if(d.gcn()!==this.x)return
this.l(this.gaEE())},
a1d(d,e){return this.byG(d,e)},
byG(d,e){var w=0,v=A.l(x.H),u,t=this,s,r
var $async$a1d=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:s=t.ae5(e)
r=$.aJ.aR$.x.h(0,s)
if(r==null){w=1
break}t.l(new B.du7(t,d,e))
s=t.Q
if(s!=null)s.T(0)
t.Q=A.cA(D.Me,new B.du8(t))
s=t.c.pY(x.w)
s=s==null?null:s.w.ax
w=3
return A.b(A.qX(r,0.18,D.iP,D.aC,s===!0?D.Z:D.dv),$async$a1d)
case 3:case 1:return A.j(u,v)}})
return A.k($async$a1d,v)},
avn(d){var w,v,u=null,t={}
t.a=this.at
w=this.a
if(w.Q>=0){v=t.a=0
for(;v<d.length;++v)if(w.Q>=d[v].a)t.a=v}return new A.ac(u,36,BO.fU(!0,u,u,new B.du2(t,this,d),d.length,u,u,D.fY,u,D.F,new B.du3(),!1),C.f7g)},
A(b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0=e.a,a1=a0.c,a2=a0.d,a3=a0.e,a4=a0.f,a5=a0.r,a6=a0.Q,a7=a0.as,a8=e.e=S.Ua(a1,a4),a9=new B.duk(a8,A.ae(d,d,D.f,d,d,d,d,d,"Barlow",d,d,a3,d,d,D.q,d,1.8,!0,d,d,d,d,d,d,d,d),a3,a6)
a0=A.a([],x.dg)
for(w=0;w<a8.length;++w)a0.push(a9.$1(w))
e.f=a0
v=e.bHH()
a0=x.p
u=A.a([],a0)
if(B.ebl(a1)){t=D.bU.j(0.2)
s=A.p(999)
if(B.ebl(a1)){r=A.R("[([]\\s*Vetad[oa]",!1,!1,!1,!1)
r=r.b.test(a1)}else r=!1
D.c.v(u,A.a([A.r(d,A.d(r?"Dispositivo vetado":"Dispositivo revogado",d,d,d,d,d,C.e5D,d,d,d),D.h,d,d,new A.u(t,d,d,s,d,d,D.k),d,d,d,d,A0.ks,d,d,d),D.z],a0))}for(w=0;w<a8.length;++w){t=e.a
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
n=!p||w===e.as?D.o.j(0.18):D.J
m=new A.ap(12,12)
if(!p||w===e.as)l=D.o
else l=a8[w].b===A3.axG?D.o.j(0.3):D.J
p=!p||w===e.as?3:2
k=e.ae5(w)
j=a8[w]
s=s?a2:d
u.push(new A.B(new A.O(q,r,0,0),A.iF(d,new A.h5(e.bAx(b0,w,j.a,j.b,s,a9.$1(w),new A.e5(new B.duj(e,a9,w,a2,a8,a5,v),d)),k),d,D.d9,new A.u(n,d,new A.bq(D.A,D.A,D.A,new A.as(l,p,D.D,-1)),new A.ay(m,m,m,m),d,d,D.k),D.hL,d,d,o,d,D.nr,d,d),t))}i=A.x(u,D.n,d,D.d,D.e,0,D.i)
h=M.edB(a1,a4)
g=h.length===0?i:A.x(A.a([e.avn(h),D.bJ,i],a0),D.n,d,D.d,D.e,0,D.i)
u=e.a.w
if(!u)return g
f=A.bA(d,d,d,A.w0(D.jf,i,C.f6x,e.gbgG(),e.gbgI(),d,e.gbgK(),d,d,e.gbgM()),!1,d,d,d,!1,d,!1,d,d,d,d,d,d,d,d,d,d,d,"Canetinha de grifo ativa. Passe o dedo sobre o texto para grifar.",d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,D.a7,d)
if(h.length===0)return f
return A.x(A.a([e.avn(h),D.bJ,f],a0),D.n,d,D.d,D.e,0,D.i)},
bAx(d,e,f,g,h,i,j){var w={},v=this.a.w
if(v)return j
w.a=w.b=null
return A.dk(new B.dud(w,this,f,h,i,e,j))}}
B.a8f.prototype={
A(d){var w=null,v=this.d
return new A.ac(v,v,A.eO(w,w,w,new B.aOF(this.c,this.e,w),D.b_),w)}}
B.aOF.prototype={
aL(d,e){var w,v,u,t,s,r=null,q=e.a/24
d.m7(0,q,q)
w=$.aH()
v=A.b3()
v.r=this.c.gB(0)
v.b=D.b8
v.c=2
v.d=D.bK
v.e=D.d6
u=new B.csX(d,v)
switch(this.b){case"grade":u.$4(3,3,7,7)
u.$4(14,3,7,7)
u.$4(14,14,7,7)
u.$4(3,14,7,7)
break
case"alvo":for(w=[10,6,2],t=w.length,s=0;s<t;++s)d.b0(C2.rE,w[s],v)
break
case"volume":w=new A.bV(w.r,D.an,r,r,A.a([],x.v))
w.L(new A.cQ(11,5))
w.L(new A.bk(6,9))
w.L(new A.bk(2,9))
w.L(new A.bk(2,15))
w.L(new A.bk(6,15))
w.L(new A.bk(11,19))
w.L(new A.dP())
d.bv(w,v)
d.dY(C.dFD,-1.1,2.2,!1,v)
d.dY(C.dFC,-1.1,2.2,!1,v)
break
case"nota":w=new A.bV(w.r,D.an,r,r,A.a([],x.v))
w.L(new A.cQ(16,3))
w.L(new A.bk(5,3))
w.L(new A.eb(3,3,3,5))
w.L(new A.bk(3,19))
w.L(new A.eb(3,21,5,21))
w.L(new A.bk(19,21))
w.L(new A.bk(21,19))
w.L(new A.bk(21,8))
w.L(new A.dP())
w.L(new A.cQ(15,3))
w.L(new A.bk(15,8))
w.L(new A.bk(21,8))
d.bv(w,v)
break
case"pena":w=new A.bV(w.r,D.an,r,r,A.a([],x.v))
w.L(new A.cQ(20.24,12.24))
w.aO2(C.dd1,!1,BK.RT)
w.L(new A.bk(5,10.5))
w.L(new A.bk(5,19))
w.L(new A.bk(13.5,19))
w.L(new A.dP())
w.L(new A.cQ(16,8))
w.L(new A.bk(2,22))
w.L(new A.cQ(17.5,15))
w.L(new A.bk(9,15))
d.bv(w,v)
break}},
cJ(d){return d.b!==this.b||!d.c.u(0,this.c)}}
B.Po.prototype={
gnE(){var w=this
return w.a.length!==0||w.b.length!==0||w.c.length!==0||w.d.length!==0},
gaq(){return this.a}}
B.zP.prototype={
gnE(){return D.c.aO(this.b,new B.b3p())},
gaq(){return this.a}}
B.QO.prototype={
K(){return new B.alW(A.DZ(0,1))}}
B.alW.prototype={
a2(){this.a7()
this.Z7()},
p(){this.d.p()
this.a5()},
Z7(){return this.bhb()},
bhb(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$Z7=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m={}
r.a.toString
q=new B.cNm(r)
m.a=null
t=4
k=m
w=7
return A.b(q.$0(),$async$Z7)
case 7:k.a=e
t=2
w=6
break
case 4:t=3
l=s.pop()
p=A.a0(l)
o=A.ak(l)
m.a=C.lT
w=6
break
case 3:w=2
break
case 6:if(r.c==null){w=1
break}r.l(new B.cNn(m,r))
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Z7,v)},
aE5(d){var w=this.e,v=w==null?null:w.b.length
if(v==null)v=0
if(d<0||d>=v)return
w=this.c
w.toString
w=A.ab(w,D.aw,x.w).w.ax?D.Z:D.h3
this.d.zf(d,D.aC,w)},
bFj(d){var w,v,u,t,s,r,q,p=null,o=d.e
if(o.length===0)return
w=$.cE()
v=this.a
u=v.d
v=v.e
t=this.r
s=d.a
if(s.length===0)s="Aula do "+F.kn(v)
r=this.a
q=r.c
w.kk(A.a([A7.op(p,p,p,D.o,Aj.f0,p,p,!1,p,p,D.ch,"aula-artigo:"+u+":"+v+":"+(t+1),!0,p,p,F.kn(r.e),"Aula do artigo, "+q,D.ep,s,D.eF,p,o)],x.I))},
boj(){var w=null,v=new B.cNo()
return A.bn(!0,w,A.a([v.$1(28),D.a6,v.$1(180),D.a6,v.$1(120)],x.p),w,C.fet,AB.qK,w,w,D.B,!1)},
bFi(){var w,v,u,t,s=null,r=this.e,q=r==null,p=q?s:r.c
if(p==null)p=""
if(p.length===0)return
w=$.cE()
v=this.a
u=v.d
v=v.e
q=q?s:r.a.length!==0
r=q===!0?r.a:"Aula do "+F.kn(v)
q=this.a
t=q.c
w.kk(A.a([A7.op(s,s,s,D.o,Aj.f0,s,s,!1,s,s,D.ch,"aula-artigo:"+u+":"+v,!0,s,s,F.kn(q.e),"Aula do artigo, "+t,D.ep,r,D.eF,s,p)],x.I))},
bdK(d,e,f){var w,v,u,t,s,r=this,q=null,p=""+e,o=x.O,n=x.p,m=A.a([A.d("P\xe1gina "+(e+1)+" de "+f,q,q,q,q,q,D.Au,q,q,q)],n),l=d.a,k=l.length===0
if(!k)D.c.v(m,A.a([D.M,A.d(l,q,q,q,q,q,C.e2L,q,q,q)],n))
if(e===0){w=r.e
w=w==null?q:w.c.length!==0
w=w===!0}else w=!1
if(w)D.c.v(m,A.a([D.K,new A.bW(D.a8,q,q,U.d_(Ai.jk,C.f54,C.ee4,r.gbFh(),A.bP(D.o,q,q,q,q,D.f,q,q,q,q,q,q,q,q)),q)],n))
w=d.d
if(w.length!==0){v=A.p(20)
u=r.c
u.toString
t=x.w
u=A.ab(u,D.T,t).w
s=r.c
s.toString
t=D.m.U(D.l.ac(u.a.a*A.ab(s,D.f3,t).w.b),720,1600)
D.c.v(m,A.a([D.K,A.dD(v,new Af.iZ(1.6,new A.nS(w,D.aV,D.w,t,D.aY,k?"Imagem da aula do "+F.kn(r.a.e):l,q,q,q),q),D.a1,q)],n))}l=d.c
if(l.length!==0){k=A.p(16)
w=A.ah(D.a0,1)
D.c.v(m,A.a([D.K,A.r(q,E.jo(l,q,q,C.dZR,q),D.h,q,q,new A.u(D.x,q,w,k,q,q,D.k),q,q,q,q,D.ac,q,q,q)],n))}l=d.b
if(l.length!==0)D.c.v(m,A.a([D.K,E.jo(l,q,q,C.e5W,q)],n))
if(d.e.length!==0)D.c.v(m,A.a([D.aI,new A.bW(D.a8,q,q,U.d_(Ai.jk,new A.z("aula-artigo-ouvir-"+p,o),C.e82,new B.cNp(r,d),A.bP(D.o,q,q,q,q,D.f,q,q,q,q,q,q,q,q)),q)],n))
return A.bn(!0,q,m,q,new A.z("aula-artigo-pagina-"+p,o),AB.qK,D.fY,q,D.B,!1)},
bKS(d){var w,v,u,t=this,s=null,r=t.r,q=r>=d-1,p=A.p(999)
p=A.dD(p,A.fm(D.x,s,s,s,6,s,s,d===0?0:(r+1)/d,Ca.VB),D.a1,s)
w=A.Z(A.fr(C.ecY,C.f9D,r===0?s:new B.cNq(t),s),1)
v=A.bP(D.o,s,s,s,s,D.f,s,s,s,s,s,s,s,s)
r=q?new B.cNr(t):new B.cNs(t)
u=x.p
return A.ch(!0,new A.B(Ak.MC,A.x(A.a([p,D.z,A.M(A.a([w,D.U,A.Z(A.cp(A.d(q?"Concluir aula":"Pr\xf3xima",s,s,s,s,s,s,s,s,s),C.f8p,r,v),1)],u),D.j,s,D.d,D.e,0,s,s)],u),D.j,s,D.d,D.E,0,D.i),s),D.W,!1)},
A(d){var w,v,u,t=this,s=null,r=t.e,q=r==null,p=q?s:r.b.length
if(p==null)p=0
q=!q
w=q&&r.a.length!==0?r.a:"Aula do "+F.kn(t.a.e)
v=I.dZ(d)?64:s
u=I.dZ(d)?A.fc(s,new B.cNu(d)):s
v=A.f_(s,D.L,s,s,s,s,s,u,v,s,A.d(w,s,1,D.y,s,s,C.dW7,s,s,s),s)
if(t.f)u=t.boj()
else u=!q||!r.gnE()?A.aR(new A.B(D.ma,A.x(A.a([C.btt,D.K,A.d("Aula do "+F.kn(t.a.e)+" em preparo",s,s,s,s,s,C.dYp,D.I,s,s),D.X,C.ehj],x.p),D.j,s,D.d,D.E,0,D.i),s),s,C.fb8,s):A.Pn(!1,D.v,t.d,new B.cNv(t,r,p),p,C.f4m,new B.cNw(t),!0,D.F)
return A.by(v,D.L,u,!t.f&&q&&r.gnE()?t.bKS(p):s,s,s)}}
B.I5.prototype={}
B.Rn.prototype={
K(){return new B.aUP()},
gaq(){return this.d}}
B.aUP.prototype={
A(d){var w=null,v=I.dZ(d)?64:w,u=I.dZ(d)?A.fc(w,new B.dta(d)):w,t=A.d(this.a.d,w,1,D.y,w,w,w,w,w,w),s=x.p
t=A.f_(A.a([A.b5(w,w,w,w,Cc.OJ,w,w,new B.dtb(this),w,w,w,"Compartilhar aula",w)],s),D.L,w,w,w,D.f,w,u,v,w,t,w)
v=this.a
u=v.c
v=v.d
return A.by(t,D.L,A.aR(new A.b4(Cd.Wn,A.bn(!0,w,A.a([new V.Yc(u,v,w),new A.B(D.ac,A.d(v,w,w,w,w,w,AQ.fk,w,w,w),w)],s),w,w,w,w,w,D.B,!1),w),w,w,w),w,w,w)}}
B.ZW.prototype={
A(d){return new A.cF("Jurisprudencia",A.dWK(),new B.bMV(this),null)}}
B.a__.prototype={
A(d){return new A.cF("Praticar o artigo",B.eRX(),new B.bOb(this),null)}}
B.B7.prototype={
gaq(){return this.b}}
B.Lt.prototype={
K(){return new B.aHp(null,null)}}
B.aHp.prototype={
ga3Y(){var w,v=this,u=v.d
if(u===$){w=A.cu(null,AA.iE,null,1,null,v)
v.d!==$&&A.ba()
v.d=w
u=w}return u},
b6(){var w,v,u=this
u.bL()
w=u.c
w.toString
if(A.ab(w,D.aw,x.w).w.ax){w=u.ga3Y()
w.aX(0)
w.sB(0,0.5)}else{w=u.ga3Y()
v=w.r
if(!(v!=null&&v.a!=null))w.wR(0,!0)}},
p(){this.ga3Y().p()
this.b5g()},
A(d){var w=null,v=x._,u=A.dn(D.f9,this.ga3Y(),w)
return A.aR(new A.B(Bo.iH,A.x(A.a([A.oO(D.w,A.r(w,C.bwo,D.h,w,w,new A.u(D.o.j(0.14),w,w,A.p(26),w,w,D.k),w,92,w,w,w,w,w,92),w,new A.b1(u,new A.aZ(0.92,1.08,v),v.i("b1<bu.T>"))),D.d0,C.elH,D.M,C.e8g,D.bJ,C.dOo],x.p),D.j,w,D.d,D.E,0,D.i),w),w,w,w)}}
B.KM.prototype={
K(){var w=A.a([],x.f7)
return new B.amI(new B.B3(w),C.ac4,new A.ci(D.aS,$.aD()),A.H(x.S,x.c4),B.e2K(268435456))},
gaq(){return this.c}}
B.amI.prototype={
grG(){var w,v=this,u=v.fr
if(u===$){w=new B.azJ(v.d,D.dn,!1,null,new B.wK(0,null,P.rk,x.jp),C.Q6,A.au(x.S),new A.bC(new A.aT($.b9,x.D),x.h),A.a([],x.f7))
w.aHK()
v.fr!==$&&A.ba()
v.fr=w
u=w}return u},
a2(){var w,v=this
v.a7()
v.grG().af(0,v.gavF())
w=v.Oc()
v.ay!==$&&A.c_()
v.ay=w
w.b3(new B.dfg(v),x.H)},
Oc(){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o,n,m,l
var $async$Oc=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:o=A.bj()
n=D.b.O(A.ls(t.a.d),"http")?$.zC().M_(A.ls(t.a.d)).lq(0,D.ug,new B.dew()).bV(new B.dex()):A.du(null,x.jv)
w=3
return A.b(o,$async$Oc)
case 3:m=e
w=4
return A.b(n,$async$Oc)
case 4:l=e
if(t.c==null){w=1
break}s=t.a.d
r=m.a
q=J.P(r)
p=A.ew(q.h(r,"pdf_pagina_"+s))
if(p==null)p=1
t.ch=l
s=A.ew(q.h(r,"pdf_marcador_"+t.a.d))
t.w=s==null?0:s
t.x=p
s=p>1
t.y=s
if(s)t.Q=new A.bC(new A.aT($.b9,x.g5),x.jV)
case 1:return A.j(u,v)}})
return A.k($async$Oc,v)},
p(){var w,v,u=this,t=u.grG(),s=t.k2
D.c.H(s,u.gavF())
t.ax=!0
w=t.fy
if(w!=null)w.T(0)
D.c.a6(s)
t.aI8(!1)
t=u.fx
t.a1$=$.aD()
t.Y$=0
t=u.go
t.y=!0
t.ey()
if(u.dx)V.ad8(W.au4)
v=u.Q
if(v!=null&&(v.a.a&30)===0)v.cL(0,!1)
u.a5()},
bsd(){return},
bb5(){var w=this,v=w.as
if(v==null||w.ax)return
w.ax=!0
A.fK(D.lj,new B.dek(w,v),x.H)},
ZH(d){return this.bhw(d)},
bhw(d){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n
var $async$ZH=A.h(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(d.a8p(),$async$ZH)
case 6:r=f
q=A.a([],x.bR)
p=new B.det(q)
p.$2(r,0)
if(s.c!=null&&d===s.as)s.l(new B.deu(s,q))
u=1
w=5
break
case 3:u=2
n=t.pop()
if(s.c!=null)s.l(new B.dev(s))
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$ZH,v)},
bcf(){if(this.c!=null)this.l(new B.dem())},
YR(){var w=0,v=A.l(x.H),u=this,t
var $async$YR=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:t=!u.dx
u.l(new B.del(u,t))
w=2
return A.b(V.ad8(t?W.dQZ:W.au4),$async$YR)
case 2:return A.j(null,v)}})
return A.k($async$YR,v)},
bPk(d){return this.fy.bm(0,d,new B.deN(this,d))},
CM(d){return this.bKp(d)},
bKp(d){var w=0,v=A.l(x.H),u,t=this,s
var $async$CM=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:if(t.z){w=1
break}t.l(new B.deV(t))
s=t.Q
if(s!=null&&(s.a.a&30)===0)s.cL(0,d)
w=d?3:5
break
case 3:w=6
return A.b(t.d.uE(t.x),$async$CM)
case 6:w=4
break
case 5:w=8
return A.b(A.bj(),$async$CM)
case 8:w=7
return A.b(f.aP("Int","pdf_pagina_"+t.a.d,t.f),$async$CM)
case 7:t.x=t.f
case 4:case 1:return A.j(u,v)}})
return A.k($async$CM,v)},
gaGh(){var w,v=this
if(v.y)return 1
w=v.r
if(w>0&&v.x>w)return 1
w=v.x
return w<1?1:w},
bzM(d){var w,v,u,t,s,r,q,p=this,o=null
if(!p.at)return C.fhe
w=d?D.F:D.B
v=A.a([p.grG().gc76()],x.i5)
u=d?Aa.dgB:Aa.dgC
t=new B.btT(D.L,new B.aCJ(w,12,12),u,4096,C.aU7,B4.Zp,0.000008,new B.deH(p),new B.deI(p),new B.deJ(p),new B.deK(),1,80,268435456,p.go,0.35,0.35,new B.deL(),new B.deM(p),v,C.dou,C.doz)
s=p.ch
if(s==null)s=A.ls(p.a.d)
if(D.b.O(s,"file://")){w=A.d6(s,0,o).Fd()
v=p.CW
u=p.gaGh()
r=A.fH(D.kI,x.X)
return new B.Y4(new B.azA(w,o,!0,!0,!0,new B.E2(w,r)),p.d,t,u,new A.z("pdf-local-"+v+"-"+s,x.O))}w=A.d6(s,0,o)
v=p.CW
u=p.gaGh()
r=v===0
q=B.eII(w,o,!1)
return new B.Y4(new B.azB(w,o,!0,r,o,!1,o,r,!0,q),p.d,t,u,new A.z("pdf-"+v+"-"+s,x.O))},
Se(){var w=0,v=A.l(x.H),u=this,t,s,r,q
var $async$Se=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=u.f
r=$.aD()
q=new A.ci(new A.el(""+s,D.dC,D.cs),r)
s=u.c
s.toString
w=2
return A.b(A.lU(null,null,!0,null,new B.deB(u,q),s,null,!0,x.S),$async$Se)
case 2:t=e
q.a1$=r
q.Y$=0
s=!1
if(t!=null)if(t>=1){s=u.r
s=s===0||t<=s}w=s?3:4
break
case 3:w=5
return A.b(u.d.uE(t),$async$Se)
case 5:case 4:return A.j(null,v)}})
return A.k($async$Se,v)},
gbgT(){var w,v,u,t,s
for(w=this.dy,v=w.length,u=this.f,t=-1,s=0;s<v;++s)if(w[s].b<=u)t=s
return t},
bFA(){var w,v=this,u=null,t=v.gbgT(),s=v.cy
if(s==null)s=0
w=x.S
w=Q.dRR(!1,new B.deS(v),C.c3Z,A.dU([s],w),!0,u,w)
s=v.cy
if((s==null?0:s)===0){s=v.dy.length
s=s===0?C.dfq:A.j1(!0,u,u,new B.deT(v,t),s,u,u,u,u,u,u,D.B)}else s=A.j1(!0,u,u,new B.deU(v),v.r,u,u,u,C.b4l,u,u,D.B)
return A.r(u,A.x(A.a([new A.B(B8.a_E,w,u),A.Z(s,1)],x.p),D.j,u,D.d,D.e,0,D.i),D.h,D.n4,u,u,u,u,C.f9V,u,u,u,u,300)},
bef(){var w,v,u=this,t=null,s=u.grG(),r=s.r.gD(0),q=s.ay
if(q==null)q=-1
w=A.Z(A.cT(t,D.t,!0,t,!0,D.v,t,A.cW(),u.fx,t,t,t,t,t,2,C.byU,D.H,!0,t,t,!0,t,!1,t,D.aH,t,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,new B.deo(u),t,new B.dep(u),t,!1,t,t,!1,t,!0,t,D.ak,t,t,t,t,t,t,t,t,t,t,t,t,!0,D.ag,t,D.aQ,t,t,t,t),1)
if(s.cy)s="Buscando\u2026"
else s=r===0?"0 resultados":""+(q+1)+" de "+r
s=A.d(s,t,t,t,t,t,t,t,t,t)
q=r===0
v=A.b5(t,t,t,t,Ab.a2V,t,t,q?t:new B.deq(u),t,t,t,"Resultado anterior",t)
return A.r(t,A.M(A.a([w,D.O,s,v,A.b5(t,t,t,t,C.bpy,t,t,q?t:new B.der(u),t,t,t,"Pr\xf3ximo resultado",t),A.b5(t,t,t,t,D.hP,t,t,new B.des(u),t,t,t,"Fechar busca",t)],x.p),D.j,t,D.d,D.e,0,t,t),D.h,D.n4,t,t,t,t,C.faU,t,C.b4p,t,t,t)},
A(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k="Diminuir zoom",j="Aumentar zoom",i="P\xe1gina anterior",h="Pr\xf3xima p\xe1gina",g=A.ab(d,D.T,x.w).w.a.a>=1024,f=g&&m.e,e=g&&m.cx&&!m.dx
if(m.dx)w=l
else{w=I.dZ(d)?64:l
v=I.dZ(d)?A.fc(l,new B.df_(d)):l
u=x.p
t=A.a([],u)
s=m.a
r=s.e
if(r!=null){s=s.f
D.c.v(t,A.a([new A.ac(28,40,new Ar.vw(r,s==null?Ar.zy("detalhe",r):s,4,l),l),D.ad],u))}t.push(A.Z(A.d(m.a.c,l,1,D.y,l,l,l,l,l,l),1))
t=A.M(t,D.j,l,D.d,D.e,0,l,l)
u=A.a([],u)
if(g){s=m.cx?"Fechar cap\xedtulos e miniaturas":"Cap\xedtulos e miniaturas"
u.push(A.b5(l,l,l,l,C.bvC,l,C.fb2,new B.df0(m),l,l,l,s,l))}u.push(A.b5(l,l,l,l,D.kC,l,C.f7U,new B.df1(m),l,l,l,"Buscar no livro",l))
u.push(A.b5(l,l,l,l,C.a3c,l,l,new B.df7(m),l,l,l,k,l))
u.push(A.b5(l,l,l,l,C.a3x,l,l,new B.df8(m),l,l,l,j,l))
if(g){s=x.y
u.push(Q.dRR(!1,new B.df9(m),C.cb5,A.dU([m.e],s),!0,l,s))}u.push(A.b5(l,l,l,l,C.bwU,l,C.fbE,m.gavp(),l,l,l,"Tela cheia",l))
u.push(D.U)
w=A.f_(u,l,l,l,l,l,l,v,w,l,t,l)}v=x.p
u=A.a([],v)
if(m.db&&!m.dx)u.push(m.bef())
t=A.a([],v)
if(e)t.push(m.bFA())
s=g&&!m.dx?860:1/0
t.push(A.Z(A.aR(new A.b4(new A.az(0,s,0,1/0),m.bzM(f),l),l,l,l),1))
u.push(A.Z(A.M(t,D.j,l,D.d,D.e,0,l,l),1))
u=A.a([A.x(u,D.j,l,D.d,D.e,0,D.i)],v)
if(m.dx)u.push(A.bd(l,Ag.vO(l,C.bpI,C.fd5,m.gavp(),l,"Sair da tela cheia"),l,l,l,12,12,l))
if(f){t=e?316:16
s=m.f
t=A.bd(0,A.aR(Ag.vO(l,C.a3z,l,s<=1?l:new B.dfa(m),l,i),l,l,l),l,l,t,l,0,l)
r=m.r
D.c.v(u,A.a([t,A.bd(0,A.aR(Ag.vO(l,D.kD,l,r>0&&s>=r?l:new B.dfb(m),l,h),l,l,l),l,l,l,16,0,l)],v))}if(m.y&&B.ec6(m.x,m.r)){t=A.ah(D.f.j(0.15),1)
s=A.p(24)
u.push(A.bd(104,A.aR(new A.b4(D.q2,A.r(l,A.x(A.a([A.d("Continuar da p\xe1gina "+m.x+"?",l,l,l,l,l,An.e2,l,l,l),D.aa,C.enf,D.z,A.M(A.a([A.Z(A.fr(C.eeR,l,new B.dfc(m),l),1),D.ad,A.Z(A.cp(Be.AQ,l,new B.dfd(m),l),1)],v),D.j,l,D.d,D.e,0,l,l)],v),D.n,l,D.d,D.E,0,D.i),D.h,l,l,new A.u(D.n4,l,t,s,C.aai,l,D.k),l,l,l,l,Ad.a_S,l,l,l),l),l,l,l),l,l,12,12,l,l))}t=A.ah(D.f.j(0.15),1)
s=A.p(28)
r=m.r
r=r>0?m.f/r:l
r=A.Z(A.fm(D.f.j(0.12),A.p(999),D.o,l,4,l,l,r,l),1)
q=m.r
p=m.f
o=""+p
r=A.M(A.a([r,D.ad,A.d(q>0?"P\xe1gina "+o+" de "+q+", "+D.l.ac(p*100/q)+"%":"P\xe1gina "+o,l,l,l,l,l,Bf.nW,l,l,l)],v),D.j,l,D.d,D.e,0,l,l)
q=m.f
p=A.b5(l,l,l,l,C.a3z,l,l,q<=1?l:new B.dfe(m),l,l,l,i,l)
q=m.w===q
o=q?"Remover marcador":"Marcar esta p\xe1gina"
n=q?Bg.kx:D.cX
p=A.a([p,A.b5(l,l,l,l,A.al(n,q?D.o:l,l,l,l,l),l,l,new B.df2(m),l,l,l,o,l)],v)
q=m.w
if(q>0&&q!==m.f)p.push(A.b5(l,l,l,l,C.bqh,l,l,new B.df3(m),l,l,l,"Ir para o marcador, p\xe1gina "+q,l))
p.push(A.b5(l,l,l,l,C.br4,l,l,m.gbPj(),l,l,l,"Ir para p\xe1gina",l))
p.push(A.b5(l,l,l,l,C.a3c,l,l,new B.df4(m),l,l,l,k,l))
p.push(A.b5(l,l,l,l,C.a3x,l,l,new B.df5(m),l,l,l,j,l))
q=m.r
p.push(A.b5(l,l,l,l,D.kD,l,l,q>0&&m.f>=q?l:new B.df6(m),l,l,l,h,l))
u.push(A.bd(12,A.aR(new A.b4(D.q2,A.r(l,A.x(A.a([new A.B(C.b6h,r,l),A.M(p,D.j,l,D.zg,D.e,0,l,l)],v),D.j,l,D.d,D.E,0,D.i),D.h,l,l,new A.u(D.n4,l,t,s,C.aai,l,D.k),l,l,l,l,Aa.a0C,l,l,l),l),l,l,l),l,l,12,12,l,l))
return A.by(w,l,new A.aN(D.V,l,D.a_,D.v,u,l),l,l,l)}}
B.K0.prototype={
K(){var w=null,v=x.N,u=$.b_V(),t=$.aD(),s=x.C
return new B.alQ(A.au(v),A.au(v),C.lw,C.lw,new Aw.W3(u),new A.ci(D.aS,t),A.kf(!0,w,!0,!0,w,w,!1),new A.c8(w,s),C.PY,new A.eg(!1,t),A.i9(0,!0,w,w),new A.c8(w,s),C.ctQ)}}
B.alQ.prototype={
gcC(){var w=this.d
return w===$?this.d=this.a.d:w},
gPa(){var w,v,u,t=this.a
if(t.c.d!=="cf88")return!1
w=t.e
t=J.cU(w)
v=t.kJ(w,new B.cHC(this))
u=t.kJ(w,new B.cHD())
return v>=0&&u>=0&&v>u},
gHM(){var w=this.a.c,v=this.gPa()?"adct:":""
return"narracao-artigo:"+w.r+":"+v+this.gcC().a},
gQ1(){return"pilula-artigo:"+this.a.c.r+":"+this.gcC().a},
aKl(){var w,v=this,u=$.cE(),t=u.gf0(),s=!1
if(!v.gml())if(t!=null){w=t.a
w=w===v.gHM()||w===v.gQ1()
s=w}if(s===v.p2)return
v.p2=s
if(s)v.p3=u.aU1()
else{u.ap3(v.p3)
v.p3=null}},
avK(){var w,v,u,t,s,r,q,p,o=this
if(o.c==null)return
o.aKl()
w=$.cE()
v=w.gf0()
if(v==null||v.a!==o.gHM()){if(o.p1!==-1)o.l(new B.cHj(o))
return}u=w.at
t=u==null?null:D.m.ah(u.a,1000)
if(t==null)t=0
s=t>0?D.m.ah(w.as.a,1000)/t:0
u=o.gcC()
r=D.m.ah(w.as.a,1000)
q=o.R8
p=B.eOJ(u.c,s,o.dx,r/1000,q)
if(p===o.p1)return
o.l(new B.cHk(o,p))
if(w.r&&o.w==="Artigo")$.aJ.p1$.push(new B.cHl(o))},
ZB(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$ZB=A.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)A:switch(w){case 0:d=r.R8.length
if(d!==0){w=1
break}t=4
d=r.a.c
j=d.r
i=A.R("_.*$",!0,!1,!1,!1)
h=A.dU([j.toLowerCase(),d.d.toLowerCase(),d.e.toLowerCase(),A.a6(j.toLowerCase(),i,"")],x.N)
h.H(0,"")
q=h
d=$.b_().b
d===$&&A.f()
d=d.a0("narracoes_artigos").aD(0,"word_timings, artigo_numero, tabela_nome")
j=q
j=A.G(j,A.N(j).c)
w=7
return A.b(d.iB("tabela_nome",j).bB(60),$async$ZB)
case 7:p=a2
o=new B.cHq()
for(d=J.aj(p),j=x.f;d.t();){n=d.gC(d)
if(!j.b(n))continue
i=J.w(n,"artigo_numero")
i=o.$1(A.n(i==null?"":i))
g=r.d
if(g===$)g=r.d=r.a.d
if(!J.A(i,o.$1(g.a)))continue
m=J.w(n,"word_timings")
if(x.j.b(m)&&J.cf(m)){l=A.a([],x.gC)
for(d=J.aj(m);d.t();){k=d.gC(d)
if(j.b(k)){i=A.c7(J.w(k,"start"))
if(i==null)i=null
if(i==null)i=0
f=A.c7(J.w(k,"end"))
if(f==null)f=null
if(f==null)f=0
J.be(l,new A.aQ7(f,i))}}r.R8=l
r.avK()}w=1
break A}t=2
w=6
break
case 4:t=3
a0=s.pop()
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$ZB,v)},
p(){var w,v=this,u=$.cE()
u.W(0,v.gavJ())
if(v.p2){v.p2=!1
u.ap3(v.p3)
v.p3=null}v.db.hQ()
u=v.k3
if(u!=null)u.T(0)
u=v.fy
w=$.aD()
u.a1$=w
u.Y$=0
v.go.p()
u=v.k4
u.a1$=w
u.Y$=0
v.ok.p()
v.a5()},
Gi(d){return this.bb7(d)},
bb7(d){var w=0,v=A.l(x.H),u=this,t
var $async$Gi=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:t=D.l.U(u.f+d,9,23)
u.l(new B.cH6(u,t))
w=3
return A.b(A.bj(),$async$Gi)
case 3:w=2
return A.b(f.aP("Double","fonte_leitura",t),$async$Gi)
case 2:return A.j(null,v)}})
return A.k($async$Gi,v)},
gbmr(){var w,v,u,t,s="busca-atual",r=A.a([],x.Z)
for(w=0;v=this.k1,w<v.length;++w){v=v[w]
u=w===this.k2
t=u?s:"busca"
u=u?s:"busca"
r.push(new B.kg(v.a,v.b,v.c,t,"",u,"",D.t))}return r},
b8A(){this.l(new B.cGn(this))
$.aJ.p1$.push(new B.cGo(this))},
bpl(){var w=this,v=w.k3
if(v!=null)v.T(0)
w.go.iq()
w.l(new B.cHE(w))},
bg2(d){var w,v=this,u=B.ePD(v.gcC().c,d,v.dx)
v.l(new B.cHp(v,u))
w=v.k3
if(w!=null)w.T(0)
if(u.length!==0)v.k3=A.cA(D.i8,v.gbL2())},
ahK(d){var w=this
if(w.k1.length===0)return
w.l(new B.cHI(w,d))
w.aIG()},
aIG(){$.aJ.p1$.push(new B.cHL(this))},
gae4(){return"anotacao_"+this.a.c.r+"_"+this.gcC().a},
gml(){var w=this.a.c
return C4.dHk(w.d,w.e,w.r)},
gaBE(){return this.a.c.e.toUpperCase()==="CP"&&C.akT.V(0,M.b_h(this.gcC().a))},
gaga(){var w,v,u,t=this
if(!t.gml()&&t.dy){w=t.a.c
v=t.gcC()
u=t.gcC()
u=B.eR5(t.dx,v.a,w.e,u.c)
w=u}else w=C.abX
return w},
Gl(){var w=0,v=A.l(x.H),u=this,t,s,r
var $async$Gl=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:r=!u.dy
u.l(new B.cH7(u,r))
w=r&&u.ay?2:3
break
case 2:w=4
return A.b(u.db.hQ(),$async$Gl)
case 4:if(u.c!=null)u.l(new B.cH8(u))
case 3:w=6
return A.b(A.bj(),$async$Gl)
case 6:w=5
return A.b(e.aP("Bool","grifo_pronto_ativo",r),$async$Gl)
case 5:t=u.c
if(t!=null){s=r?"Grifo pronto ativado. A quantidade fica no Grifar, embaixo.":"Grifo pronto desativado. Seus grifos continuam salvos."
t.a_(x.q).f.aJ(A.cI(null,null,null,null,null,D.v,null,A.d(s,null,null,null,null,null,null,null,null,null),null,D.a9,null,null,null,null,null,null,null,null,null,null))}return A.j(null,v)}})
return A.k($async$Gl,v)},
ga2s(){var w,v,u,t,s=this
if(s.a.c.e!=="CP")return null
for(w=0;w<7;++w){v=C.aei[w]
u=A.f3(v.a)
t=s.d
if(u===A.f3((t===$?s.d=s.a.d:t).a))return v}return null},
a2(){var w=this
w.a7()
$.cE().af(0,w.gavJ())
w.aKl()
w.ok.af(0,new B.cI9(w))
w.o3()},
Zy(){var w=0,v=A.l(x.H),u,t=this,s,r
var $async$Zy=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:if(t.gml()){t.x=null
t.y=!1
w=1
break}s=t.a.c
w=3
return A.b(B.dVi(t.gcC().a,t.gPa(),s.d),$async$Zy)
case 3:r=e
if(t.c==null){w=1
break}t.l(new B.cHo(t,r))
case 1:return A.j(u,v)}})
return A.k($async$Zy,v)},
o3(){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i
var $async$o3=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:if(!t.gml())B.aqq(t.a.c.d).b3(new B.cHt(t),x.H)
t.Zy()
w=3
return A.b(AF.Wn(),$async$o3)
case 3:s=e
w=4
return A.b(A.bj(),$async$o3)
case 4:r=e
if(t.c==null){w=1
break}t.l(new B.cHu(t,s,r))
w=5
return A.b(B.dEa(t.a.c,t.gcC()),$async$o3)
case 5:q=e
w=6
return A.b(B.dEb(t.a.c,t.gcC()),$async$o3)
case 6:p=e
if(t.c!=null)o=q!=null||p!=null
else o=!1
if(o)t.l(new B.cHv(t,q,p))
w=7
return A.b(B.dJF(t.a.c,t.gcC()),$async$o3)
case 7:n=e
w=t.c!=null&&n!=null?8:9
break
case 8:o=J.P(n)
w=o.gad(n)&&J.cf(t.Q)?10:12
break
case 10:w=13
return A.b(B.a3H(t.a.c,t.gcC(),t.Q),$async$o3)
case 13:w=11
break
case 12:t.l(new B.cHw(t,n))
m=t.a.c
l=t.gcC()
k=A.a([],x.c)
for(j=o.gS(n);j.t();)k.push(j.gC(j).apu())
w=14
return A.b(r.aP("String","grifos_trechos_"+m.r+"_"+l.a,D.R.bh(k,null)),$async$o3)
case 14:w=15
return A.b(r.aP("Bool","grifo_"+t.a.c.r+"_"+t.gcC().a,o.gbz(n)),$async$o3)
case 15:case 11:case 9:w=16
return A.b(B.dJr(t.a.c,t.gcC()),$async$o3)
case 16:i=e
w=t.c!=null&&i!=null&&i.length!==0?17:18
break
case 17:t.l(new B.cHx(t,i))
w=19
return A.b(r.aP("String",t.gae4(),i),$async$o3)
case 19:case 18:case 1:return A.j(u,v)}})
return A.k($async$o3,v)},
OP(d,e){return this.bkO(d,e)},
bkO(d,e){var w=0,v=A.l(x.H),u=this,t
var $async$OP=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:w=2
return A.b(A.nL(new A.mu(d)),$async$OP)
case 2:t=u.c
if(t!=null)t.a_(x.q).f.aJ(A.cI(null,null,null,null,null,D.v,null,A.d(e,null,null,null,null,null,null,null,null,null),null,D.a9,null,null,null,null,null,null,null,null,null,null))
return A.j(null,v)}})
return A.k($async$OP,v)},
BS(){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o,n
var $async$BS=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:p=t.r
o=$.aD()
n=new A.ci(new A.el(p,D.dC,D.cs),o)
p=t.c
p.toString
w=3
return A.b(A.dl(null,null,new B.cHA(t,n),null,p,!0,!0,!0,null,null,null,!1,!1,x.y),$async$BS)
case 3:s=e
r=D.b.q(n.a.a)
n.a1$=o
n.Y$=0
if(s!==!0){w=1
break}w=5
return A.b(A.bj(),$async$BS)
case 5:w=4
return A.b(e.aP("String",t.gae4(),r),$async$BS)
case 4:w=6
return A.b(B.b_u(t.a.c,t.gcC(),r),$async$BS)
case 6:q=e
if(t.c==null){w=1
break}t.l(new B.cHB(t,r))
if(r.length===0)p="Anota\xe7\xe3o apagada."
else p=q?"Anota\xe7\xe3o salva na sua conta.":"Anota\xe7\xe3o salva neste aparelho."
t.c.a_(x.q).f.aJ(A.cI(null,null,null,null,null,D.v,null,A.d(p,null,null,null,null,null,null,null,null,null),null,D.a9,null,null,null,null,null,null,null,null,null,null))
case 1:return A.j(u,v)}})
return A.k($async$BS,v)},
n8(d,e,f,g,h){var w=null,v=A.p(16),u=A.p(16),t=A.p(16),s=A.ah(D.f.j(0.07),1),r=x.p
return A.aX(!1,D.G,!0,v,A.aA(!1,u,!0,A.r(w,A.M(A.a([A.al(d,g,w,w,w,24),D.eN,A.Z(A.x(A.a([A.d(e,w,1,D.y,w,w,AX.Aq,w,w,w),D.aD,A.d(f,w,1,D.y,w,w,A.ae(w,w,D.f.j(0.6),w,w,w,w,w,w,w,w,12.5,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],r),D.n,w,D.al,D.e,0,D.i),1),A.al(C8.Ou,D.f.j(0.35),w,w,w,20)],r),D.j,w,D.d,D.e,0,w,w),D.h,w,w,new A.u(w,w,s,t,w,w,D.k),w,72,w,w,D.cg,w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,h,w,w,w,w,w,w,w),D.h,D.x,0,w,w,w,w,w,D.S)},
b9e(){var w,v,u=this,t=null
if(u.gml())return
w=u.ga2s()
v=u.c
v.toString
A.dl(D.J,t,new B.cGG(u,w),t,v,!0,!0,!0,t,t,t,!0,!1,x.H)},
b9M(){var w,v,u,t=this,s=null
if(t.gml())return
w=t.gcC()
v=A.R("Art\\.?",!1,!1,!1,!1)
w=A.a6(w.a,v,"")
u=A.b7(D.b.q(A.a6(w,"\xba","")),s)
w=t.a.c
if((w.e==="CP"||w.d==="cp"||w.r==="CP_CODIGO_PENAL")&&u!=null&&u>=1&&u<=5){w=t.c
w.toString
v=A.bl(new B.cH4(u),s,x.z)
A.ad(w,!1).ai(v)
return}w=t.c
w.toString
A.dl(D.J,s,new B.cH5(t),s,w,!0,!0,!0,s,s,s,!0,!1,x.H)},
bFe(){var w,v,u,t,s,r,q,p,o,n=this,m=null
if(n.gml())return
w=$.cE()
v=w.gf0()
if(v!=null){u=v.a
u=u===n.gHM()||u===n.gQ1()}else u=!1
if(u){w.k7()
return}n.gcC()
u=n.a.c
t=n.gcC()
s=B.eR6(n.gPa(),u.d,"",t.a,u.r)
if(s!=null){if(n.w!=="Artigo")n.l(new B.cHJ(n))
n.ZB()
u=n.gHM()
t=n.gcC()
r=n.a.c
w.kk(A.a([A7.op(m,m,m,D.o,Aj.f0,m,m,!1,m,m,D.eA,u,!0,m,m,F.kn(n.gcC().a),"Narra\xe7\xe3o do artigo \xb7 "+r.e,D.ep,t.a+" \xb7 "+r.a,D.eF,m,s)],x.I))
return}q=n.ga2s()
if(q==null)n.c.a_(x.q).f.aJ(A.cI(m,m,m,m,m,D.v,m,A.d("Narra\xe7\xe3o deste artigo ainda n\xe3o est\xe1 no acervo.",m,m,m,m,m,m,m,m,m),m,D.a9,m,m,m,m,m,m,m,m,m,m))
else{u=n.gQ1()
t=q.a
r=q.b
p=n.a.c
o=q.c
w.kk(A.a([A7.op(m,m,m,D.o,A.a([new C9.ar(q.d,q.e)],x.eV),m,m,!1,m,m,BH.eB,u,!0,m,m,m,"P\xedlula do artigo \xb7 "+p.a,D.ep,t+" \xb7 "+r,D.eF,m,o)],x.I))}},
te(d,e,f){return this.bLK(d,e,f)},
RY(d,e){return this.te(d,e,!0)},
bLK(d,e,f){var w=0,v=A.l(x.y),u,t=this,s,r,q,p,o,n,m
var $async$te=A.h(function(g,h){if(g===1)return A.i(h,v)
for(;;)switch(w){case 0:w=3
return A.b(A.bj(),$async$te)
case 3:p=h
o=t.a.c
n=t.gcC()
m=A.a([],x.c)
for(s=d.length,r=0;r<d.length;d.length===s||(0,A.I)(d),++r)m.push(d[r].apu())
w=4
return A.b(p.aP("String","grifos_trechos_"+o.r+"_"+n.a,D.R.bh(m,null)),$async$te)
case 4:w=5
return A.b(p.aP("Bool","grifo_"+t.a.c.r+"_"+t.gcC().a,d.length!==0),$async$te)
case 5:if(t.c==null){u=!1
w=1
break}t.l(new B.cHM(t,d))
w=6
return A.b(B.a3H(t.a.c,t.gcC(),d),$async$te)
case 6:q=h
o=t.c
if(o==null){u=q
w=1
break}if(f){n=q?e+" na sua conta.":e+" neste aparelho."
o.a_(x.q).f.aJ(A.cI(null,null,null,null,null,D.v,null,A.d(n,null,null,null,null,null,null,null,null,null),null,D.a9,null,null,null,null,null,null,null,null,null,null))}u=q
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$te,v)},
bBQ(d,e){return d.a===e.a&&d.b===e.b&&d.c===e.c},
aiu(d){var w,v,u,t,s,r
for(w=J.aj(this.Q),v=d.a,u=d.c,t=d.b;w.t();){s=w.gC(w)
r=!1
if(s.a===v)if(s.b<u)if(t<s.c)r=s.r.length!==0||s.w.length!==0
if(r)return d.bXg(s.r,s.w)}return d},
uP(d){return this.b9g(d)},
b9g(d){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o,n,m
var $async$uP=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:m=t.c
m.toString
w=3
return A.b(B.eIY(m,d),$async$uP)
case 3:s=f
if(t.c==null||s==null){w=1
break}w=s.a===C.Vr?4:5
break
case 4:m=J.bG(t.Q,new B.cGH(t,s))
m=A.G(m,m.$ti.i("J.E"))
w=6
return A.b(t.RY(m,"Grifo removido"),$async$uP)
case 6:w=1
break
case 5:t.l(new B.cGI(t,s))
m=A.a([],x.Z)
for(r=J.aj(t.Q),q=s.b,p=q.b,o=q.c;r.t();){n=r.gC(r)
m.push(n.a===q.a&&n.b===p&&n.c===o?q:n)}w=7
return A.b(t.RY(m,q.r.length===0&&q.w.length===0?"Grifo salvo":"Anota\xe7\xe3o do grifo salva"),$async$uP)
case 7:case 1:return A.j(u,v)}})
return A.k($async$uP,v)},
ahE(d){var w,v,u=A.a([],x.Z)
for(w=J.aj(this.Q);w.t();){v=w.gC(w)
if(!D.c.aO(d,new B.cHG(v)))u.push(v)}D.c.v(u,d)
D.c.b9(u,new B.cHH())
return u},
Gp(d,e){return this.bcL(d,e)},
bcK(d){return this.Gp(d,!0)},
bcL(d,e){var w=0,v=A.l(x.H),u,t=this,s,r,q
var $async$Gp=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:q=t.as
if(q==null||D.b.q(q.a[3]).length===0){w=1
break}s=q.a
r=t.aiu(new B.kg(s[2],s[1],s[0],d,s[3],"manual","",D.t))
w=3
return A.b(t.te(t.ahE(A.a([r],x.Z)),"Trecho grifado",!1),$async$Gp)
case 3:w=t.c!=null&&e?4:5
break
case 4:w=6
return A.b(t.uP(r),$async$Gp)
case 6:case 5:case 1:return A.j(u,v)}})
return A.k($async$Gp,v)},
YW(d){return this.bcN(d)},
bcN(d){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o
var $async$YW=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:o=A.a([],x.Z)
for(s=d.length,r=0;r<d.length;d.length===s||(0,A.I)(d),++r){q=d[r].a
p=q[3]
if(D.b.q(p).length!==0)o.push(t.aiu(new B.kg(q[2],q[1],q[0],t.CW,p,"manual","",D.t)))}if(o.length===0){w=1
break}w=3
return A.b(t.te(t.ahE(o),"Trecho grifado",!1),$async$YW)
case 3:case 1:return A.j(u,v)}})
return A.k($async$YW,v)},
Gq(d,e){return this.bcO(d,e)},
bcO(d,e){var w=0,v=A.l(x.H),u=this,t,s,r,q,p,o
var $async$Gq=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:o=A.a([],x.Z)
for(t=d.length,s=0;s<d.length;d.length===t||(0,A.I)(d),++s){r=d[s]
o.push(u.aiu(new B.kg(r.a,r.b,r.c,e,r.e,"voz","",D.t)))}t=u.ahE(o)
q=o.length===1
p=q?"Trecho grifado por voz":"Trechos grifados por voz"
w=2
return A.b(u.te(t,p,!q),$async$Gq)
case 2:w=u.c!=null&&o.length===1?3:4
break
case 3:w=5
return A.b(u.uP(D.c.gd3(o)),$async$Gq)
case 5:case 4:return A.j(null,v)}})
return A.k($async$Gq,v)},
bcx(d,e,f,g){var w,v,u=this,t=J.bG(u.Q,new B.cHm(d,e,f))
if(!t.gad(0)){u.uP(t.gN(0))
return}if(u.dy&&!u.at){w=u.gaga()
v=new A.S(w,new B.cHn(d,e,f),A.a3(w).i("S<1>"))
if(!v.gad(0)){w=u.c
w.toString
B.eb9(w,v.gN(0))
return}}if(!u.at)return
u.as=new A.ak7([f,e,d,g])
u.Gp(u.CW,!1)},
Gn(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$Gn=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=r.ay?3:4
break
case 3:w=5
return A.b(r.db.hQ(),$async$Gn)
case 5:if(r.c!=null)r.l(new B.cHc(r))
w=1
break
case 4:r.l(new B.cHd(r))
t=7
w=10
return A.b(r.db.vL(new B.cHe(r),new B.cHf(r),new B.cHg(r)),$async$Gn)
case 10:t=2
w=9
break
case 7:t=6
n=s.pop()
o=A.a0(n)
if(o instanceof Aw.RL){q=o
if(r.c==null){w=1
break}r.l(new B.cHh(r))
q.toString
r.c.a_(x.q).f.aJ(A.cI(null,null,null,null,null,D.v,null,A.d("Permiss\xe3o de microfone negada ou indispon\xedvel. Confira a permissao do microfone.",null,null,null,null,null,null,null,null,null),null,D.a9,null,null,null,null,null,null,null,null,null,null))}else{if(r.c==null){w=1
break}r.l(new B.cHi(r))
r.c.a_(x.q).f.aJ(A.cI(null,null,null,null,null,D.v,null,A.d("Reconhecimento de voz indisponivel neste aparelho ou navegador.",null,null,null,null,null,null,null,null,null),null,D.a9,null,null,null,null,null,null,null,null,null,null))}w=9
break
case 6:w=2
break
case 9:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Gn,v)},
bHO(d){var w,v=this,u=null,t=B.eOQ(v.gcC().c,d,v.dx),s=t.a
if(s.length===0){v.c.a_(x.q).f.aJ(A.cI(u,u,u,u,u,D.v,u,A.d("Nao consegui identificar o trecho. Fale o trecho como esta no artigo.",u,u,u,u,u,u,u,u,u),u,D.a9,u,u,u,u,u,u,u,u,u,u))
return}w=t.b
if(w==null)w=v.ch?v.CW:u
if(w==null){v.l(new B.cHK(v,t))
v.c.a_(x.q).f.aJ(A.cI(u,u,u,u,u,D.v,u,A.d("Entendi o trecho. Escolha a cor na barra do grifo.",u,u,u,u,u,u,u,u,u),u,D.a9,u,u,u,u,u,u,u,u,u,u))
return}v.Gq(s,w)},
aB1(){var w=this
if(w.ay)w.db.hQ()
w.l(new B.cHF(w))},
b9i(){var w=null,v=this.gaga(),u=this.c
u.toString
A.dl(D.x,w,new B.cGX(this,v,u),w,u,!0,!0,!0,AS.dI,w,w,!1,!1,x.H)},
A(a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null,a4=a2.e.k(0,a2.a.c.a+"-"+a2.gcC().a),a5=a2.gaga(),a6=x.w,a7=A.ab(a9,D.T,a6).w,a8=a2.gml()?"Artigo":a2.w
if(!a2.gml())w=(a2.x!=null||M.dVM(a2.a.c.e,a2.gcC().a))&&C.dLU.k(0,a8)
else w=!1
v=A.cZ(0,new A.e0(!0,A.aR(A.dQ("assets/images/brasao-republica.webp",D.w,a3,480,a3,a3,a3,!1,D.aY,D.cQ,!1,240,C.f7W,C.aB3,a3,240),a3,a3,a3),a3),a3,0,0,0)
u=A.r(a3,a3,D.h,a3,a3,new A.u(D.f.j(0.28),a3,a3,A.p(999),a3,a3,D.k),a3,4,a3,a3,a3,a3,a3,40)
t=a2.at&&!a2.ax?D.cY:D.fY
s=a4?D.df:D.c3
s=A.b5(a3,a3,a3,a3,A.al(s,a4?D.dm:D.a5,a3,a3,a3,26),a3,a3,new B.cHV(a2),a3,a3,a3,"Favoritar",a3)
r=a2.dx
q=r?D.r4:D.v3
q=A.al(q,r?D.o:D.a5,a3,a3,a3,26)
r=r?"Ocultar reda\xe7\xf5es":"Mostrar reda\xe7\xf5es"
p=x.p
r=A.M(A.a([s,A.b5(a3,a3,a3,a3,q,a3,a3,new B.cHW(a2),a3,a3,a3,r,a3),D.bF,C.dO9],p),D.j,a3,D.d,D.e,0,a3,a3)
q=A.a([A.Z(A.d(F.kn(a2.gcC().a),a3,a3,a3,a3,a3,C.dWn,a3,a3,a3),1)],p)
if(!a2.gml()&&B.eeO(a2.a.c.e,a2.gcC().a))q.push(new B.axk(a2.dy,a2.gbbI(),a3))
else if(a2.a.c.w.length!==0){s=A.p(999)
o=A.p(999)
q.push(A.aA(!1,s,!0,A.r(a3,C.dIu,D.h,a3,a3,new A.u(D.x,a3,A.ah(D.f.j(0.12),1),o,a3,a3,D.k),a3,a3,a3,a3,C.b3u,a3,a3,a3),a3,!0,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,new B.cHX(a2),a3,a3,a3,a3,a3,a3,a3))}s=A.a([new A.B(C.a0E,r,a3),new A.B(C.b5c,A.M(q,D.j,a3,D.d,D.e,0,a3,a3),a3)],p)
if(!a2.gml()){r=A.a([],p)
q=A.a(["Artigo","Ideia","Entenda","Exemplo"],x.s)
if(a2.gaBE())q.push("F\xf3rmula")
else q.push("Pegadinhas")
o=q.length
n=0
for(;n<q.length;q.length===o||(0,A.I)(q),++n){m=q[n]
l=new A.ap(12,12)
k=a2.w===m
j=k?D.o:D.J
i=new A.ap(12,12)
k=k?D.f:D.a5
r.push(new A.B(Cn.a_g,A.aA(!1,new A.ay(l,l,l,l),!0,A.r(D.w,A.d(m,a3,a3,a3,a3,a3,new A.t(!0,k,a3,a3,a3,a3,14,D.q,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3),a3,a3,a3),D.h,a3,a3,new A.u(j,a3,a3,new A.ay(i,i,i,i),a3,a3,D.k),a3,a3,a3,a3,D.cg,a3,a3,a3),a3,!0,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,new B.cI1(a2,m),a3,a3,a3,a3,a3,a3,a3),a3))}s.push(A.r(a3,A.bn(!0,a3,r,a3,a3,D.fc,a3,a3,D.F,!1),D.h,a3,a3,C.aId,a3,44,a3,D.Dx,a3,a3,a3,a3))}r=w?0:20
q=w?0:20
o=a8==="Artigo"
if(o)l=a2.gml()?104:140
else l=84
if(o){k=A.a([],p)
if(a2.gcC().b.length!==0)D.c.v(k,A.a([A.d(a2.gcC().b.toUpperCase(),a3,a3,a3,a3,a3,C.dV2,a3,a3,a3),D.a6,A.r(a3,a3,D.h,a3,a3,new A.u(a3,a3,a3,a3,a3,new A.aY(D.a8,D.aB,D.Q,A.a([D.o.j(0.35),D.o.j(0.08),D.J],x.W),a3,a3),D.k),a3,1,a3,a3,a3,a3,a3,a3),BR.lH],p))
j=a2.gcC()
i=F.kn(a2.gcC().a)
h=a2.f
g=a2.dx
f=A.a([],x.Z)
for(e=a5.length,n=0;n<a5.length;a5.length===e||(0,A.I)(a5),++n)f.push(a5[n].b)
D.c.v(f,a2.Q)
e=a2.p1
d=a2.gbmr()
a0=a2.k2
a0=a0>=0?a2.k1[a0].a:-1
k.push(new B.adE(j.c,i,h+1,g,f,a2.at,a2.gbcw(),a2.CW,a2.gbcM(),e,a2.p4,d,a0,a2.id,a3))
j=a2.r
if(j.length!==0)D.c.v(k,A.a([D.bq,A.qj(A.hZ(!1,a3,a3,a3,!0,a3,a3,a3,!0,a3,a3,C.bxc,a3,a3,a3,a3,a2.gaAo(),!1,a3,a3,a3,a3,a3,A.d(j,a3,a3,a3,a3,a3,a3,a3,a3,a3),a3,C.axf,a3,a3),a3,a3,a3,a3)],p))
k=A.x(k,D.n,a3,D.d,D.e,0,D.i)}else if(a8==="F\xf3rmula"&&a2.gaBE()){k=C.akT.h(0,M.b_h(a2.gcC().a))
k.toString
k=new B.aw5(k,a3)}else{k=a2.x
if(k!=null){j=a2.f
i=a2.a.c
i=new B.atK(k,a8,j+1,i.d,i.a,a2.gcC().a,a2.gPa(),a3)
k=i}else k=M.dVM(a2.a.c.e,a2.gcC().a)&&C.dKF.k(0,a8)?new B.atN(a2.gcC().a,a8,a2.f+1,a3):new B.a4X(a8,a2.y,a2.f+1,a3)}s.push(new A.B(new A.O(r,24,q,l),k,a3))
t=A.Z(A.bn(!0,a3,s,a2.ok,a3,D.W,t,a3,D.B,!1),1)
s=A.ab(a9,D.aw,a6).w.ax?D.Z:D.hL
if(o){r=A.ah(D.f.j(0.15),1)
q=A.p(32)
l=A.a([],p)
if(!a2.gml()){k=A.Z(a2.adz("grade","Fun\xe7\xf5es",a2.gb9d()),1)
j=A.Z(a2.adz("alvo","Praticar",a2.gb9L()),1)
i=A.p(999)
h=$.cE()
D.c.v(l,A.a([k,j,A.Z(A.aA(!1,i,!0,new A.ac(76,58,new A.aN(D.w,a3,D.a_,D.h,A.a([A.bd(a3,new A.pA(new B.cI2(a2),A.r(a3,C.aQl,D.h,a3,a3,new A.u(a3,a3,A.ah(D.x,4),a3,A.a([new A.bw(0,D.ap,D.o.j(0.45),D.hR,20)],x.V),C.bYu,D.ae),a3,72,a3,a3,a3,a3,a3,72),h,a3),a3,a3,a3,a3,-34,a3),C.dsb],p),a3),a3),a3,!0,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a2.gbFd(),a3,a3,a3,a3,a3,a3,a3),1)],p))}l.push(A.Z(a2.adz("nota","Anota\xe7\xf5es",a2.gaAo()),1))
k=a2.at||J.cf(a2.Q)||a5.length!==0||a2.z.k(0,a2.gcC().a)
l.push(A.Z(a2.awH("pena","Grifar",a2.gauy(),k,J.aq(a2.Q)+a5.length),1))
q=new A.B(D.Dm,new A.bW(D.w,a3,1,new A.b4(D.Bu,A.r(a3,A.ch(!0,A.M(l,D.d4,a3,D.d,D.e,0,a3,a3),D.W,!1),D.h,a3,a3,new A.u(D.n4,a3,r,q,D.Qk,a3,D.k),a3,a3,C.f6O,a3,D.dP,a3,a3,a3),a3),a3),a3)
r=q}else r=C.dOI
s=A.x(A.a([D.z,u,t,A.xe(D.b4,r,D.v,D.aC,s,a3)],p),D.j,a3,D.d,D.e,0,D.i)
r=D.o.j(0.45)
r=A.bd(a3,A.bA(a3,!0,a3,A.aX(!1,D.G,!0,a3,A.aA(!1,a3,!0,C.dP6,D.b1,!0,a3,a3,a3,a3,C.f9a,a3,a3,a3,a3,a3,a3,new B.cI3(a9),a3,a3,a3,a3,a3,a3,a3),D.h,D.o,8,a3,r,D.b1,a3,a3,D.S),!1,a3,a3,a3,!1,a3,!1,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,"Fechar artigo",a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,D.a7,a3),a3,a3,a3,16,24,a3)
u=o?104:20
u=A.bd(u,new A.pA(new B.cI4(a2),a3,$.cE(),a3),a3,a3,0,0,a3,a3)
if(o)t=!a2.gml()&&a2.p1>=0?188:108
else t=24
q=a2.fx?A.ab(a9,D.fo,a6).w.f.d:0
l=A.ab(a9,D.aw,a6).w.ax?D.Z:D.kn
if(a2.fx){a6=D.l.U(A.ab(a9,D.T,a6).w.a.a-32,280,420)
k=A.p(999)
j=A.ah(D.bV.j(0.55),1)
i=a2.fy
h=A.Z(A.cT(a3,D.t,!0,a3,!0,D.v,a3,A.cW(),i,a3,a3,a3,a3,a3,2,C.byu,D.H,!0,a3,a3,!0,a3,!1,a2.go,D.aH,a3,a3,a3,C.f5H,a3,a3,a3,a3,a3,1,a3,a3,!1,"\u2022",a3,a2.gbg1(),a3,new B.cI5(a2),a3,!1,a3,a3,!1,a3,!0,a3,D.ak,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,Co.Uc,!0,D.ag,a3,D.aQ,a3,D.jY,a3,a3),1)
if(D.b.q(i.a.a).length===0)i=""
else{i=a2.k1.length
i=i===0?"0":""+(a2.k2+1)+"/"+i}i=A.d(i,C.f4d,a3,a3,a3,a3,Cp.t6,a3,a3,a3)
g=a2.k1.length===0
f=A.b5(a3,a3,a3,a3,C.bsV,a3,C.fcR,g?a3:new B.cI6(a2),a3,a3,a3,"Ocorr\xeancia anterior",D.dJ)
a6=A.r(a3,A.M(A.a([C.btM,D.O,h,i,f,A.b5(a3,a3,a3,a3,N.a2Y,a3,C.f42,g?a3:new B.cI7(a2),a3,a3,a3,"Pr\xf3xima ocorr\xeancia",D.dJ),A.b5(a3,a3,a3,a3,D.OP,a3,C.f70,a2.gbpk(),a3,a3,a3,"Fechar busca",D.dJ)],p),D.j,a3,D.d,D.e,0,a3,a3),D.h,a3,a3,new A.u(D.x,a3,j,k,Ak.Pp,a3,D.k),a3,a3,C.fcS,a3,C.b3a,a3,a3,a6)}else{a6=D.bV.j(0.55)
a6=A.bA(a3,!0,a3,A.aX(!1,D.G,!0,a3,A.aA(!1,a3,!0,C.dOy,D.b1,!0,a3,a3,a3,a3,C.f7q,a3,a3,a3,a3,a3,a3,a2.gb8z(),a3,a3,a3,a3,a3,a3,a3),D.h,D.x,6,a3,a3,new A.hf(0,new A.as(a6,1,D.D,-1)),a3,a3,D.S),!1,a3,a3,a3,!1,a3,!1,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,"Buscar palavra neste artigo",a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,D.a7,a3)}l=A.a([new A.f6(a2.k4,new B.cI8(a2),a3,a3,x.eu),A.xe(D.aB,a6,D.v,D.aC,l,a3),D.X],p)
if(a2.fr){a6=A.p(18)
k=A.ah(D.f.j(0.12),1)
D.c.v(l,A.a([A.r(a3,A.x(A.a([A.b5(a3,a3,a3,a3,C.bv3,a3,C.f6E,new B.cHY(a2),a3,a3,a3,"Aumentar fonte",a3),A.d(""+D.l.ac(a2.f+1)+"px",a3,a3,a3,a3,a3,Am.fB,a3,a3,a3),A.b5(a3,a3,a3,a3,C.bpl,a3,C.fbJ,new B.cHZ(a2),a3,a3,a3,"Diminuir fonte",a3)],p),D.j,a3,D.d,D.E,0,D.i),D.h,a3,a3,new A.u(D.x,a3,k,a6,Ak.Pp,a3,D.k),a3,a3,a3,a3,Cq.MZ,a3,a3,a3),D.X],p))}a6=D.o.j(0.5)
l.push(A.bA(a3,!0,a3,A.aX(!1,D.G,!0,a3,A.aA(!1,a3,!0,C.dOE,D.b1,!0,a3,a3,a3,a3,C.fbi,a3,a3,a3,a3,a3,a3,new B.cI_(a2),a3,a3,a3,a3,a3,a3,a3),D.h,D.o,8,a3,a6,D.b1,a3,a3,D.S),!1,a3,a3,a3,!1,a3,!1,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,"Aumentar a fonte do texto",a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,D.a7,a3))
l=A.a([v,s,r,u,A.bd(t+q,A.x(l,D.d4,a3,D.d,D.E,0,D.i),a3,a3,a3,16,a3,a3)],p)
if(a2.at&&o){a6=A.p(22)
v=A.p(22)
u=A.ah(D.ai.j(0.55),1)
t=a2.ax
s=A.al(t?Az.oW:D.nv,D.ai,a3,a3,a3,20)
if(a2.cy.length!==0)t="Entendi o trecho. Escolha a cor."
else if(t)t=a2.ay?"Ouvindo... fale o trecho e a cor.":"Toque no microfone e fale o trecho."
else t="Canetinha ativa: passe o dedo sobre o trecho. Toque num grifo para anotar. Feche para rolar."
t=A.a([A.M(A.a([s,D.O,A.Z(A.d(t,a3,a3,a3,a3,a3,D.lM,a3,a3,a3),1),A.b5(a3,a3,a3,a3,AO.OL,a3,a3,a2.gbpn(),a3,a3,a3,"Fechar grifo",a3)],p),D.j,a3,D.d,D.e,0,a3,a3)],p)
if(a2.ay)t.push(C.dfd)
s=a2.cx
if(s.length!==0)t.push(new A.B(D.bP,A.d('"'+s+'"',a3,2,D.y,a3,a3,D.mL,a3,a3,a3),a3))
s=A.a([],p)
for(r=C.my.gbW(C.my),r=r.gS(r),q=x.O;r.t();){p=r.gC(r)
o=p.a
k=p.b.j(0.95)
j=a2.CW===o?D.f:D.f.j(0.35)
i=a2.CW===o
a1=new A.as(j,i?3:1,D.D,-1)
j=i?C.bvo:a3
s.push(new A.B(D.cw,A.aA(!1,a3,!0,A.r(a3,j,D.h,a3,a3,new A.u(k,a3,new A.bq(a1,a1,a1,a1),a3,a3,a3,D.ae),a3,36,a3,a3,a3,a3,a3,36),D.b1,!0,a3,a3,a3,a3,new A.z("grifo-cor-"+o,q),a3,a3,a3,a3,a3,a3,new B.cI0(a2,p),a3,a3,a3,a3,a3,a3,a3),a3))}s.push(D.bF)
r=a2.ay
q=r?"Parar de ouvir":"Grifar por voz"
p=r?C.bnd:Az.oW
s.push(A.b5(a3,a3,a3,a3,A.al(p,r?D.cu:D.ai,a3,a3,a3,a3),a3,a3,a2.gbbT(),a3,a3,a3,q,a3))
if(J.cf(a2.Q))s.push(A.b5(a3,a3,a3,a3,C.a3Q,a3,a3,a2.gauy(),a3,a3,a3,"Apagar grifos",a3))
t.push(A.M(s,D.j,a3,D.d,D.e,0,a3,a3))
l.push(A.bd(104,A.aX(!1,D.G,!0,a6,A.r(a3,A.x(t,D.n,a3,D.d,D.E,0,D.i),D.h,a3,a3,new A.u(a3,a3,u,v,a3,a3,D.k),a3,a3,a3,a3,D.a_K,a3,a3,a3),D.h,D.x,12,a3,a3,a3,a3,a3,D.S),a3,a3,12,12,a3,a3))}return new A.bW(D.b4,a3,a3,A.aX(!1,D.G,!0,D.jC,new A.ac(a3,a7.a.b*0.9,new A.aN(D.V,a3,D.a_,D.h,l,a3),a3),D.a1,D.x,0,a3,a3,a3,a3,a3,D.S),a3)},
awH(d,e,f,g,h){var w,v,u=null,t=A.p(16),s=g?D.o:D.f.j(0.92),r=x.p
s=A.a([new B.a8f(d,28,s,u)],r)
if(h>0){w=A.p(999)
v=A.ah(D.x,2)
s.push(A.bd(u,A.r(D.w,A.d(""+h,u,u,u,u,u,C.e1y,u,u,u),D.h,u,C.aHI,new A.u(D.bs,u,v,w,u,u,D.k),u,u,C.f7c,u,W.a0z,u,u,u),u,u,u,-11,-7,u))}return A.aA(!1,t,!0,new A.B(Bx.kr,A.x(A.a([new A.aN(D.V,u,D.a_,D.h,s,u),D.ah,A.d(e,u,1,u,u,u,A.ae(u,u,g?D.o:D.f.j(0.86),u,u,u,u,u,u,u,u,11,u,u,D.q,u,1.1,!0,u,u,u,u,u,u,u,u),u,u,u)],r),D.j,u,D.d,D.E,0,D.i),u),u,!0,u,u,u,u,u,u,u,u,u,u,u,f,u,u,u,u,u,u,u)},
adz(d,e,f){return this.awH(d,e,f,!1,0)}}
B.QN.prototype={
K(){return new B.aTV()}}
B.aTV.prototype={
ga2s(){var w,v,u=this.a
if(u.c.e!=="CP")return null
for(w=0;w<7;++w){v=C.aei[w]
if(v.a===u.d.a)return v}return null},
Zj(d,e,f){var w=null,v=x.p
return A.qj(new A.B(D.ac,A.x(A.a([A.M(A.a([A.al(f,D.o,w,w,w,22),D.O,A.Z(A.d(d,w,w,w,w,w,BQ.TL,w,w,w),1)],v),D.j,w,D.d,D.e,0,w,w),D.X,E.jo(e,w,w,C.dUC,w)],v),D.n,w,D.d,D.e,0,D.i),w),w,w,w,w)},
A(d){var w,v,u,t,s,r,q=this,p=null,o=q.ga2s(),n=I.dZ(d)?64:p,m=I.dZ(d)?A.fc(p,new B.cNx(d)):p,l=q.a
l=A.f_(p,p,p,p,p,p,p,m,n,p,A.d(l.c.a+" \xb7 "+l.d.a,p,p,p,p,p,p,p,p,p),p)
n=A.a([A.e_(q.a.c.y,-0.15),A.e_(q.a.c.y,-0.62)],x.W)
m=A.d(q.a.d.a,p,p,p,p,p,A.ae(p,p,D.f.j(0.85),p,p,p,p,p,p,p,p,p,p,p,D.Y,p,p,!0,p,1,p,p,p,p,p,p),p,p,p)
w=q.a
v=w.d.b
u=x.p
v=A.a([m,D.M,A.d(v.length===0?w.c.a:v,p,p,p,p,p,Cg.av0,p,p,p),D.M,A.d("Aula do artigo, um exemplo s\xf3 e artigo na \xedntegra.",p,p,p,p,p,A.ae(p,p,D.f.j(0.9),p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],u)
m=o==null
if(!m)D.c.v(v,A.a([D.bJ,U.d_(Ai.jk,p,C.ebY,new B.cNy(q,d,o),A.bP(D.f,p,p,p,p,D.o,p,p,p,p,p,p,p,p))],u))
n=A.r(p,A.x(v,D.n,p,D.d,D.e,0,D.i),D.h,p,p,new A.u(p,p,p,D.eS,p,new A.aY(D.aO,D.b2,D.Q,n,p,p),D.k),p,p,p,p,C.b46,p,p,1/0)
w=m?p:o.d
w=q.Zj("O que este artigo quer dizer?",w==null?"Leia o texto da lei e veja, em linguagem simples, o que ele manda, pro\xedbe ou permite.":w,D.uP)
v=q.Zj("Artigo na \xedntegra",q.a.d.c,D.aK)
m=m?p:o.e
m=q.Zj("Explicando para leigo",m==null?"A regra est\xe1 no texto acima. Guarde quem \xe9 atingido, qual conduta importa e qual consequ\xeancia a lei prev\xea.":m,D.ky)
t=q.a
s=t.d
t=t.c
r=s.b
if(r.length===0)r=s.c
return A.by(l,p,A.bn(!0,p,A.a([n,new A.B(BG.hp,A.x(A.a([w,D.a6,v,D.a6,m,D.a6,q.Zj("Recapitulando",s.a+" do "+t.a+": "+r+". Volte ao texto sempre que bater a d\xfavida.",D.d5)],u),D.j,p,D.d,D.e,0,D.i),p)],u),p,p,D.W,D.fY,p,D.B,!1),p,p,p)}}
B.aon.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.W(0,w.gcU())
w.au$=null
w.a5()},
bg(){this.bU()
this.bT()
this.cV()}}
B.aw5.prototype={
A(d){var w=this.c
return new Ac.a7P(w.a,w.b,w.c,"","Equa\xe7\xe3o do Artigo",C.fdO)}}
B.mI.prototype={
gfn(){var w,v,u,t=this.e
if(t<=0)return""
w=D.m.ah(t,3600)
v=D.m.ah(D.m.a4(t,3600),60)
u=D.m.a4(t,60)
if(w>0)return""+w+":"+D.b.aN(D.m.n(v),2,"0")+":"+D.b.aN(D.m.n(u),2,"0")
return""+v+":"+D.b.aN(D.m.n(u),2,"0")},
aE(){var w=this,v=w.f
v=v==null?null:v.c4()
return A.a5(["videoId",w.a,"titulo",w.b,"canal",w.c,"thumb",w.d,"duracaoSegundos",w.e,"publicadoEm",v,"visualizacoes",w.r],x.N,x.z)},
gaq(){return this.b}}
B.Q6.prototype={}
B.aee.prototype={
n(d){return y.l},
$ibv:1}
B.Rm.prototype={
K(){return new B.aUO()}}
B.aUO.prototype={
gbSy(){var w,v=B.aq4(this.a.f)
if(v.length!==0)return v
w=B.aq4(this.a.r)
return w.length!==0?w:"Tema deste artigo"},
a2(){this.a7()
this.bSx()
var w=this.a
AC.zu("videoaula_artigo",w.d+":"+w.e,0)},
Df(d){return this.bhn(d)},
bSx(){return this.Df(!1)},
bhn(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g
var $async$Df=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:h=++r.r
r.l(new B.dsk(r))
t=4
n=r.a
m=n.c
l=n.d
k=n.e
j=n.f
j=B.Mp(n.r,d,m,k,l,n.w,j)
w=7
return A.b(j,$async$Df)
case 7:q=f
if(r.c==null||!J.A(h,r.r)){w=1
break}r.l(new B.dsl(r,q))
t=2
w=6
break
case 4:t=3
g=s.pop()
p=A.a0(g)
o=A.ak(g)
if(r.c==null||!J.A(h,r.r)){w=1
break}r.l(new B.dsm(r,p))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Df,v)},
bdk(d){var w,v
AC.zu("videoaula_artigo_assistir",d.a,0)
w=this.c
w.toString
v=A.bl(new B.dsh(d),null,x.H)
A.ad(w,!1).ai(v)},
aN7(d,e){var w=null,v=A.p(999),u=A.ah(AI.ew,1)
return A.r(w,A.M(A.a([A.al(d,D.bV,w,w,w,16),D.aL,A.d(e,w,w,w,w,w,D.AM,w,w,w)],x.p),D.j,w,D.d,D.E,0,w,w),D.h,w,w,new A.u(D.x,w,u,v,w,w,D.k),w,w,w,w,BX.Mu,w,w,w)},
bh4(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=A.a([],x.s),l=d.c
if(l.length!==0)m.push(l)
if(d.gfn().length!==0)m.push(d.gfn())
l=d.f
if(l!=null)m.push(""+A.cH(l))
w=D.c.a3(m," \xb7 ")
m=""+(e+1)
l=d.b
v=A.p(20)
u=d.a
t=A.p(20)
s=A.ah(AI.ew,1)
r=d.d
r=r.length!==0?r:"https://i.ytimg.com/vi/"+u+"/hqdefault.jpg"
r=A.hE(r,D.w,720,new B.dsi(),D.aV,!1,n,n,n,n,n,D.cj,n)
q=A.aR(A.r(n,C.bu6,D.h,n,n,D.hG,n,58,n,n,n,n,n,58),n,n,n)
p=A.p(999)
o=x.p
p=A.a([r,C.aXp,q,A.bd(n,A.r(n,A.d("Op\xe7\xe3o "+m,n,n,n,n,n,Am.fB,n,n,n),D.h,n,n,new A.u(C.aS2,n,n,p,n,n,D.k),n,n,n,n,C.N2,n,n,n),n,n,12,n,12,n)],o)
q=A.a([A.d(l,n,3,D.y,n,n,C.aw_,n,n,n)],o)
if(w.length!==0)D.c.v(q,A.a([D.e_,A.d(w,n,2,D.y,n,n,C.e4S,n,n,n)],o))
q.push(D.a6)
q.push(C.dI9)
return A.bA(n,!0,n,A.aX(!1,D.G,!0,v,A.aA(!1,n,!0,A.r(n,A.x(A.a([new Af.iZ(1.7777777777777777,new A.aN(D.V,n,D.c0,D.v,p,n),n),new A.B(BB.qH,A.x(q,D.n,n,D.d,D.e,0,D.i),n)],o),D.n,n,D.d,D.e,0,D.i),D.h,n,n,new A.u(n,n,s,t,n,n,D.k),n,n,n,n,n,n,n,n),n,!0,n,n,n,n,new A.z("videoaula-artigo-"+u,x.O),n,n,n,n,n,n,new B.dsj(this,d),n,n,n,n,n,n,n),D.a1,D.x,0,n,n,n,n,n,D.S),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,n,n,"Assistir videoaula "+m+": "+l,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,D.a7,n)},
bol(){var w=null
return new A.B(C.b2G,A.x(A.a([C.bqX,D.K,A.d(this.e instanceof B.aee?y.l:"N\xe3o consegui buscar as videoaulas agora. Confira a conex\xe3o e tente de novo.",w,w,w,w,w,C.dXz,D.I,w,w),D.bJ,U.d_(Ap.iK,C.f9E,D.cP,new B.dsn(this),A.bP(D.o,w,w,w,w,D.f,w,w,C.b4T,w,w,w,w,w))],x.p),D.j,w,D.d,D.e,0,D.i),w)},
A(d){var w,v,u,t,s=this,r=null,q=s.d,p=I.dZ(d)?64:r,o=I.dZ(d)?A.fc(r,new B.dso(d)):r,n=x.p
p=A.f_(A.a([A.b5(r,r,r,r,Ap.iK,r,r,s.f?r:new B.dsp(s),r,r,r,"Atualizar videoaulas",r)],n),D.L,r,r,0,D.f,r,o,p,r,C.ei6,r)
o=s.a
o=A.a([A.d(o.e+" \xb7 "+o.c,r,r,r,r,r,C.e2K,r,r,r),D.ah,A.d(s.gbSy(),r,r,r,r,r,C.dXP,r,r,r),D.M,C.ei4],n)
w=q!=null
if(w){v=q.c==="youtube_api"
u=v?C.On:C.boL
u=A.a([D.a6,A.cs(D.az,A.a([s.aN7(u,v?"Busca no YouTube":"Cat\xe1logo de Videoaulas"),s.aN7(C.bmJ,""+q.a.length+" op\xe7\xf5es")],n),D.aM,r,8,8)],n)
v=q.d
if(v.length!==0)D.c.v(u,A.a([D.X,A.d(v,r,r,r,r,r,AZ.awM,r,r,r)],n))
D.c.v(o,u)}o=A.a([A.x(o,D.n,r,D.d,D.e,0,D.i),D.d0],n)
if(s.f)o.push(C.deU)
else if(s.e!=null)o.push(s.bol())
else if(w)for(w=q.a,t=0;t<w.length;++t){v=A.a([s.bh4(w[t],t)],n)
if(t<w.length-1)v.push(D.K)
D.c.v(o,v)}return A.by(p,D.L,A.ch(!0,A.aR(new A.b4(D.j3,Bk.PU(A.bn(!0,r,o,r,r,C.b3M,D.fY,r,D.B,!1),D.o,new B.dsq(s)),r),r,r,r),D.W,!1),r,r,C.f6U)}}
B.Bu.prototype={
K(){return new B.alB(this.$ti.i("alB<Bu.T,Bu.S>"))}}
B.alB.prototype={
a2(){var w,v=this
v.a7()
w=v.a
w.toString
w=A.dZl(w.$ti.c)
v.e=w
v.NF()},
b2(d){var w,v=this
v.be(d)
if(d.c!==v.a.c){if(v.d!=null){v.aw7()
v.a.toString
w=v.e
w===$&&A.f()
v.e=new A.fG(D.LP,w.b,w.c,w.d,w.$ti)}v.NF()}},
A(d){var w,v=this.a
v.toString
w=this.e
w===$&&A.f()
return v.tz(d,w)},
p(){this.aw7()
this.a5()},
NF(){var w,v=this
v.d=v.a.c.hb(new B.cDj(v),new B.cDk(v),new B.cDl(v))
v.a.toString
w=v.e
w===$&&A.f()
v.e=new A.fG(D.ud,w.b,w.c,w.d,w.$ti)},
aw7(){var w=this.d
if(w!=null){w.T(0)
this.d=null}}}
B.acX.prototype={
tz(d,e){return this.e.$2(d,e)}}
B.cgu.prototype={
gCf(){var w,v=this,u=v.go
if(u===$){w=A.aB(v.fr)
v.go!==$&&A.ba()
u=v.go=w.ax}return u},
ghP(){var w,v,u,t=this,s=t.id
if(s===$){w=A.aB(t.fr)
t.id!==$&&A.ba()
s=t.id=w.ok}w=s.as
if(w==null)w=null
else{v=t.gCf()
u=v.rx
v=u==null?v.k3:u
v=w.ck(v)
w=v}return w},
gdh(d){return new A.bR(new B.cgv(this),x.hR)},
gc5(d){return D.J},
gce(){return D.J},
gvZ(){var w=this.gCf(),v=w.rx
w=v==null?w.k3:v
return w},
gw5(){var w=this.gCf(),v=w.rx
w=v==null?w.k3:v
return w},
geQ(){var w=this.gCf(),v=w.to
if(v==null){v=w.I
w=v==null?w.k3:v}else w=v
w=new A.as(w,1,D.D,-1)
return w},
gie(){var w=null,v=this.gCf(),u=v.rx
v=u==null?v.k3:u
return new A.hY(18,w,w,w,w,v,w,w,w)},
gcD(d){return D.dP},
gws(){var w=this.ghP(),v=w==null?null:w.r
if(v==null)v=14
w=A.cw(this.fr,D.bt)
w=w==null?null:w.gbZ()
w=A.vG(D.fM,D.cw,A.aC((w==null?D.aR:w).aV(0,v)/14-1,0,1))
w.toString
return w}}
B.axg.prototype={
A(d){var w=null
A.aB(d)
A.aB(d)
return Bl.aAC(!1,w,D.b1,w,w,w,w,D.h,w,new B.cgu(d,!0,!1,w,w,w,w,w,w,w,w,w,!0,w,w,w,w,D.f1,w,w,w,0,w,w,w,w),w,C1.a3f,w,w,w,w,w,w,!0,this.d,w,w,w,w,this.z,w,w,w,w,!1,w,w,w,w,w,w,w,!0,w,w)}}
B.E2.prototype={
u(d,e){if(e==null)return!1
return e instanceof B.E2&&this.a===e.a&&A.fn(this.b,e.b)},
gG(d){return A.aP(this.a,C.bZF.j4(0,this.b),D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
n(d){return"PdfDocumentRefKey("+this.a+")"}}
B.qL.prototype={
F3(){return $.dOi().bm(0,this,new B.btd(this))}}
B.azB.prototype={
u4(d){var w=0,v=A.l(x.x),u,t=this
var $async$u4=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=3
return A.b(B.a3A(),$async$u4)
case 3:w=4
return A.b($.b_S().Le(t.c,!0,t.r,t.d,t.f,d,t.x,t.y,!1),$async$u4)
case 4:u=f
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$u4,v)}}
B.azA.prototype={
u4(d){var w=0,v=A.l(x.x),u,t=this
var $async$u4=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=3
return A.b(B.a3A(),$async$u4)
case 3:w=4
return A.b($.b_S().aUl(t.c,!0,t.d,!0),$async$u4)
case 4:u=f
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$u4,v)}}
B.IU.prototype={
a8n(d,e){return this.c4l(0,e)},
lZ(d){return this.a8n(0,!1)},
c4l(d,e){var w=0,v=A.l(x.ld),u,t=this,s,r
var $async$a8n=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:if(!e)s=t.c!=null||t.d!=null
else s=!1
if(s){u=null
w=1
break}r=new A.ys()
$.zD()
r.jX(0)
w=3
return A.b(B.aE5(t,new B.bta(t,e,r),x.ld),$async$a8n)
case 3:u=g
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$a8n,v)},
af(d,e){this.b.E(0,e)
return new B.bt8(this,e)},
W(d,e){this.b.H(0,e)
this.RF()},
RF(){var w,v,u=this
if(u.b.a===0&&u.x===0){w=$.dOi()
v=u.a
if(w.h(0,v)===u)w.H(0,v)
w=u.c
if(w!=null)w.p()
u.e=u.d=u.c=null
u.r=u.f=0
u.w=null}},
an(){var w,v=this.b,u=A.G(v,A.N(v).c),t=u.length,s=0
for(;s<u.length;u.length===t||(0,A.I)(u),++s){w=u[s]
if(v.k(0,w))w.$0()}},
Ww(d,e,f,g){return this.cbE(d,e,!0,g,g.i("0?"))},
cbE(d,e,f,g,h){var w=0,v=A.l(h),u,t=2,s=[],r=[],q=this,p
var $async$Ww=A.h(function(i,j){if(i===1){s.push(j)
w=t}for(;;)switch(w){case 0:t=3;++q.x
p=A.a([q.lZ(0)],x.en)
w=6
return A.b(A.dQF(p,x.z),$async$Ww)
case 6:p=q.c
w=p!=null?7:9
break
case 7:p=d.$1(p)
w=10
return A.b(g.i("a9<0>").b(p)?p:A.db(p,g),$async$Ww)
case 10:p=j
w=8
break
case 9:p=null
case 8:u=p
r=[1]
w=4
break
r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2;--q.x
q.RF()
w=r.pop()
break
case 5:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Ww,v)},
b_2(d){var w=this,v=w.c
if(d===v)return!1
w.c=d
if(v!=null)v.p()
w.e=w.d=null;++w.f
w.an()
return!0}}
B.IV.prototype={
u(d,e){var w,v=this
if(e==null)return!1
if(v===e)return!0
w=!1
if(e instanceof B.IV)if(e.a===v.a)if(e.b===v.b)w=e.c.a===v.c.a
return w},
amw(d){return new B.IV(this.a,this.b,d)},
gG(d){return D.m.gG(this.a)^D.m.gG(this.b)^D.m.gG(this.c.a)}}
B.csO.prototype={}
B.bu0.prototype={
Eu(){var w=0,v=A.l(x.H),u,t=this
var $async$Eu=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:if(t.a){w=1
break}w=3
return A.b(B.aE5(t,new B.bu3(t),x.P),$async$Eu)
case 3:case 1:return A.j(u,v)}})
return A.k($async$Eu,v)},
aUl(d,e,f,g){return this.Ct(new B.bu4(d,g),!0,null,f,"file%"+d,g)},
Le(d,e,f,g,h,i,j,k,l){return this.c6U(d,!0,f,g,h,i,j,k,!1)},
c6U(d,e,f,g,h,i,j,k,a0){var w=0,v=A.l(x.x),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$Le=A.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:m={}
m.a=null
q=new B.bu5(m)
t=4
w=i!=null?7:8
break
case 7:w=9
return A.b(r.Eu(),$async$Le)
case 9:p=A.dzr(new B.bu6(i))
o=b.G
m.a=new B.csO(o.PdfiumWasmCommunicator.registerCallback(p),o.PdfiumWasmCommunicator)
case 8:w=10
return A.b(r.Ct(new B.bu7(m,d,k,h,f,!1),!0,q,g,"uri%"+d.n(0),k),$async$Le)
case 10:m=a2
u=m
w=1
break
t=2
w=6
break
case 4:t=3
l=s.pop()
q.$0()
throw l
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Le,v)},
Ct(d,e,f,g,h,i){return this.bF6(d,!0,f,g,h,i)},
bF6(d,e,f,g,h,i){var w=0,v=A.l(x.x),u,t=this,s,r,q,p,o,n,m,l
var $async$Ct=A.h(function(j,k){if(j===1)return A.i(k,v)
for(;;)switch(w){case 0:w=3
return A.b(t.Eu(),$async$Ct)
case 3:s=x.aq,r=0
case 4:w=r===0?7:9
break
case 7:q=null
w=8
break
case 9:p=new A.aT($.b9,s)
p.a=8
w=10
return A.b(p,$async$Ct)
case 10:q=k
if(q==null)throw A.y(C.aMN)
case 8:w=11
return A.b(d.$1(q),$async$Ct)
case 11:o=k
p=J.P(o)
n=A.c7(p.h(o,"errorCode"))
m=n==null?null:D.l.a8(n)
if(m!=null){if(m===4){w=5
break}throw A.y(A.aS("Failed to open document: "+A.n(p.h(o,"errorCodeStr"))+" ("+A.n(m)+")"))}s=A.D0(null,null,x.bU)
n=new B.aOi(o,f,s,B.eAa(o))
n.Q=B.dT_(n,x.j.a(p.h(o,"pages")))
n.Wq(p.h(o,"missingFonts"))
if(!i)if(!n.d&&!n.f){n.f=!0
p=new B.Pq()
if(s.c)A.aF(A.aS(y.r))
l=s.b
if((l.c&4)===0)s.wD(p)
if(!l.gnb())A.aF(l.n_())
l.lC(p)}u=n
w=1
break
case 5:++r
w=4
break
case 6:case 1:return A.j(u,v)}})
return A.k($async$Ct,v)}}
B.aOi.prototype={
gSH(){var w="docHandle",v="documentId",u=A.H(x.N,x.z),t=this.b,s=J.P(t)
u.m(0,w,s.h(t,w))
if(s.h(t,v)!=null)u.m(0,v,s.h(t,v))
return u},
RR(d,e,f){return this.bLm(d,e,f,f.i("0?"))},
a3l(d,e){return this.RR(d,null,e)},
bLm(d,e,f,g){var w=0,v=A.l(g),u,t=2,s=[],r=this,q,p,o
var $async$RR=A.h(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:if(r.d){u=null
w=1
break}t=4
w=7
return A.b(d.$0(),$async$RR)
case 7:q=i
if(r.d){if(e!=null)e.$1(q)
u=null
w=1
break}u=q
w=1
break
t=2
w=6
break
case 4:t=3
o=s.pop()
if(r.d){u=null
w=1
break}throw o
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$RR,v)},
p(){var w=this.e
return w==null?this.e=this.a2j():w},
a2j(){var w=0,v=A.l(x.H),u=1,t=[],s=[],r=this,q
var $async$a2j=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:r.d=!0
r.y.aI(0)
u=2
w=5
return A.b(B.zi("closeDocument",r.b),$async$a2j)
case 5:s.push(4)
w=3
break
case 2:s=[1]
case 3:u=1
q=r.c
if(q!=null)q.$0()
w=s.pop()
break
case 4:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$a2j,v)},
a8p(){var w=0,v=A.l(x.fA),u,t=this,s,r
var $async$a8p=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=3
return A.b(t.a3l(new B.cqa(t),x.Y),$async$a8p)
case 3:r=e
if(r==null){u=A.a([],x.hs)
w=1
break}s=J.bB(x.j.a(J.w(r,"outline")),new B.cqb(),x.eZ)
s=A.G(s,s.$ti.i("at.E"))
u=s
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$a8p,v)},
a8q(d,e,f){return this.c4t(d,e,f)},
c4s(d,e,f){return this.a8q(d,e,f,x.z)},
c4t(d,e,f){var w=0,v=A.l(x.H),u,t=this
var $async$a8q=A.h(function(g,h){if(g===1)return A.i(h,v)
for(;;)switch(w){case 0:if(t.d){w=1
break}w=3
return A.b(B.aE5(t,new B.cqf(t,f,D.hm,e,d),x.P),$async$a8q)
case 3:case 1:return A.j(u,v)}})
return A.k($async$a8q,v)},
a2V(d,e){return this.bJs(d,e)},
bJs(d,e){var w=0,v=A.l(x.H),u,t=this,s
var $async$a2V=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:if(t.d){w=1
break}if(d==null)s=null
else s=J.xL(d.slice(0),A.a3(d).c)
w=3
return A.b(B.aE5(t,new B.cq7(t,e,s),x.P),$async$a2V)
case 3:case 1:return A.j(u,v)}})
return A.k($async$a2V,v)},
aJT(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.Q
g===$&&A.f()
w=g.length
v=A.a([],x.G)
u=A.H(x.S,x.ni)
t=A.G8(new B.cq8(h))
for(g=d.length,s=!e,r=x.oh,q=0;q<d.length;d.length===g||(0,A.I)(d),++q){p=d[q]
o=v.length
n=h.Q
if(o<n.length)if(p===n[o]){v.push(p)
continue}if(B.btu(p,r)==null)throw A.y(A.d1("Unsupported PdfPage instances found at ["+o+"]","newPages"))
m=o+1
l=B.et8(p,m)
v.push(l)
k=J.w(t.hx(),p)
if(k==null)k=-1
if(k!==-1)u.m(0,m,new B.aaf(l,k+1))
else{o=!0
if(s){n=h.Q
if(m<=n.length){j=B.btu(n[m-1],r)
i=B.btu(l,r)
o=!(j!=null&&i!=null&&j.a===i.a&&j.c===i.c)}}u.m(0,m,new B.Y1(l,o))}}h.Q=A.fH(v,x.jy)
if(u.a!==0||v.length!==w){h.f=!1
if(!h.d)h.y.E(0,new B.wb(h,u))}},
Wq(d){var w,v,u,t,s,r,q,p,o
if(this.d||d==null||J.bE(d))return
w=A.a([],x.nS)
for(v=J.dj(d),v=v.gS(v),u=x.Y;v.t();){t=u.a(v.gC(v).b)
s=J.P(t)
r=A.bf(s.h(t,"face"))
q=D.l.a8(A.hI(s.h(t,"weight")))
p=A.kl(s.h(t,"italic"))
o=D.l.a8(A.hI(s.h(t,"charset")))
o=$.egR().h(0,o)
o.toString
w.push(new B.azD(r,q,p,o,D.l.a8(A.hI(s.h(t,"pitchFamily")))))}this.y.E(0,new B.azz(w))}}
B.aOk.prototype={
T(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o
var $async$T=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:if(r.a){w=1
break}r.a=!0
q=r.b
if(q.a===0){w=1
break}t=4
q=A.G(q,A.N(q).c)
w=7
return A.b(B.zi("cancelRender",A.a5(["renderIds",q],x.X,x.z)),$async$T)
case 7:t=2
w=6
break
case 4:t=3
o=s.pop()
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$T,v)}}
B.LP.prototype={
a6a(){return new B.aOk(A.au(x.S))},
L1(){var w=0,v=A.l(x.cq),u,t=this,s,r,q,p,o
var $async$L1=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:o=t.a
if(o.d||!t.r){u=null
w=1
break}w=3
return A.b(o.a3l(new B.cqw(t),x.Y),$async$L1)
case 3:s=e
if(s==null){u=null
w=1
break}r=J.P(s)
q=J.bB(x.j.a(r.h(s,"charRects")),new B.cqx(t),x.jP)
p=A.G(q,q.$ti.i("at.E"))
o.Wq(r.h(s,"missingFonts"))
u=new B.Ps(A.bf(r.h(s,"fullText")),p)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$L1,v)},
Lz(d,e,f,g,h,i,j,k,l,m,n,o){return this.c9P(d,e,f,g,h,i,j,k,l,m,n,o)},
c9P(a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6){var w=0,v=A.l(x.ds),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$Lz=A.h(function(b8,b9){if(b8===1){s.push(b9)
w=t}for(;;)switch(w){case 0:a4={}
a4.a=b4
a4.b=b1
a4.c=b0
a4.d=a9
a4.e=b2
p=a7
f=q.a
if(!f.d){e=p
e=e==null?null:e.a
e=e===!0}else e=!0
if(e){u=null
w=1
break}e=b0==null?a4.c=q.d:b0
d=a9==null?a4.d=q.e:a9
if(b4==null)a4.a=D.l.a8(e)
if(b1==null)a4.b=D.l.a8(d)
o=(a8&131072)!==0
if((a8&65536)!==0&&!o){e=$.b9.h(0,C.f3_)
a0=e==null?$.egQ():e}else a0=null
n=a0
if(a6==null){e=n
e=e==null?null:(e.cbc(255,255,255)|4278190080)>>>0
a1=e}else a1=a6
if(a1==null)a1=o?4278190080:4294967295
m=a1
a2=J.A($.b9.h(0,C.dQP),!0)
if(b2==null)a4.e=a2?C.H1:C.RA
l=b.G.PdfiumWasmCommunicator.allocateRenderId()
e=p
if(e!=null)e.b.E(0,l)
t=3
w=6
return A.b(f.RR(new B.cqy(a4,q,l,b5,b6,o,m,n,a8,b3,a5),new B.cqz(),x.kg),$async$Lz)
case 6:k=b9
if(k==null){u=null
r=[1]
w=4
break}j=null
i=null
h=k
j=h.a
i=h.b
e=!0
if(!J.A(J.w(j,"cancelled"),!0))if(!f.d){e=p
e=e==null?null:e.a
e=e===!0}if(e){a4=i
if(a4!=null)a4.close()
u=null
r=[1]
w=4
break}try{f.Wq(J.w(j,"missingFonts"))
g=x.go.a(J.w(j,"imageData"))
if(g==null){if(i==null){a4=A.aS("The PDFium worker returned no rendered image.")
throw A.y(a4)}f=a4.a
a4=a4.b
e=i
u=new B.aad(f,a4,null,e)
r=[1]
w=4
break}f=a4.a
a4=a4.b
e=J.nA(g,0,null)
d=i
u=new B.aad(f,a4,e,d)
r=[1]
w=4
break}catch(b7){a4=i
if(a4!=null)a4.close()
throw b7}r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
a4=p
if(a4!=null)a4.b.H(0,l)
w=r.pop()
break
case 5:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Lz,v)},
ga6B(d){return this.a},
gc_(){return this.c},
gde(d){return this.d},
gbd(d){return this.e},
gm3(){return this.f},
giS(){return this.r}}
B.aad.prototype={}
B.aX0.prototype={}
B.a8v.prototype={
K(){var w=null,v=x.C
return new B.WW(new A.c8(w,v),new A.c8(w,v),w,w)}}
B.WW.prototype={
geS(){var w=this.e
if(w===$){w=this.a.fr
this.e=w}return w},
gQ4(){var w,v=$.aJ.aR$.x.h(0,this.f).gav()
v.toString
w=x.r.a(v).gM(0)
return this.a.f.zM(new A.af(0,0,0+w.a,0+w.b))},
gQ7(){var w=$.aJ.aR$.x.h(0,this.r).gav()
w.toString
w=x.r.a(w).gM(0)
return new A.af(0,0,0+w.a,0+w.b)},
HR(a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this
if(a4.u(0,D.N)||!isFinite(a4.a)||!isFinite(a4.b)){w=new A.cX(new Float64Array(16))
w.bR(a3)
return w}w=a2.as
if(w!=null&&a2.cx===C.wM){switch(a2.a.e.a){case 0:w=B.dTF(a4,D.F)
break
case 1:w=B.dTF(a4,D.B)
break
case 2:w=B.dTF(a4,w)
break
case 3:w=a4
break
default:w=null}v=w}else v=a4
u=new A.cX(new Float64Array(16))
u.bR(a3)
u.dR(v.a,v.b,0,1)
t=B.eb2(u,a2.gQ7())
if(a2.gQ4().ga85(0))return u
a2.a.toString
w=a2.gQ4()
s=a2.CW
r=A.iN()
q=w.c
p=w.a
o=q-p
n=w.d
w=w.b
m=n-w
r.dR(o/2,m/2,0,1)
r.Ah(s)
r.dR(-o/2,-m/2,0,1)
s=new A.dE(new Float64Array(3))
s.ef(p,w,0)
s=r.kQ(s)
o=new A.dE(new Float64Array(3))
o.ef(q,w,0)
o=r.kQ(o)
w=new A.dE(new Float64Array(3))
w.ef(q,n,0)
w=r.kQ(w)
q=new A.dE(new Float64Array(3))
q.ef(p,n,0)
q=r.kQ(q)
p=new Float64Array(3)
new A.dE(p).bR(s)
s=new Float64Array(3)
new A.dE(s).bR(o)
o=new Float64Array(3)
new A.dE(o).bR(w)
w=new Float64Array(3)
new A.dE(w).bR(q)
q=p[0]
n=s[0]
m=o[0]
l=w[0]
k=Math.min(q,Math.min(n,Math.min(m,l)))
p=p[1]
s=s[1]
o=o[1]
w=w[1]
j=Math.min(p,Math.min(s,Math.min(o,w)))
i=Math.max(q,Math.max(n,Math.max(m,l)))
h=Math.max(p,Math.max(s,Math.max(o,w)))
w=new A.dE(new Float64Array(3))
w.ef(k,j,0)
s=new A.dE(new Float64Array(3))
s.ef(i,j,0)
q=new A.dE(new Float64Array(3))
q.ef(i,h,0)
p=new A.dE(new Float64Array(3))
p.ef(k,h,0)
o=new A.dE(new Float64Array(3))
o.bR(w)
w=new A.dE(new Float64Array(3))
w.bR(s)
s=new A.dE(new Float64Array(3))
s.bR(q)
q=new A.dE(new Float64Array(3))
q.bR(p)
g=new A9.PP(o,w,s,q)
f=B.e9e(g,t)
if(f.u(0,D.N))return u
e=B.e9s(u)
d=a3.nI()
w=e.a-f.a*d
s=e.b-f.b*d
a0=new A.cX(new Float64Array(16))
a0.bR(a3)
q=new A.dE(new Float64Array(3))
q.ef(w,s,0)
a0.MC(q)
a1=B.e9e(g,B.eb2(a0,a2.gQ7()))
if(a1.u(0,D.N))return a0
q=a1.a===0
if(!q&&a1.b!==0){w=new A.cX(new Float64Array(16))
w.bR(a3)
return w}w=q?w:0
s=a1.b===0?s:0
q=new A.cX(new Float64Array(16))
q.bR(a3)
p=new A.dE(new Float64Array(3))
p.ef(w,s,0)
q.MC(p)
return q},
mm(d){var w,v,u
try{w=this.geS().a.a6r()
if(J.A(w,0)||!isFinite(w))return d
v=this.geS().mN(d)
return v}catch(u){if(A.a0(u) instanceof A.nG)return d
else throw u}},
agX(d,e){var w,v,u,t,s,r,q,p,o=this
if(e===1){w=new A.cX(new Float64Array(16))
w.bR(d)
return w}if(e<=0||!isFinite(e)){w=new A.cX(new Float64Array(16))
w.bR(d)
return w}o.a.toString
v=o.geS().a.nI()
if(v<=0||!isFinite(v)){w=new A.cX(new Float64Array(16))
w.bR(d)
return w}w=o.gQ4()
u=w.c-w.a
w=o.gQ4()
t=w.d-w.b
if(u>0&&t>0){w=o.gQ7()
s=o.gQ7()
r=Math.max((w.c-w.a)/u,(s.d-s.b)/t)}else r=0
q=Math.max(v*e,r)
w=o.a
p=A.aC(q,w.CW,w.ch)/v
if(p<=0||!isFinite(p)){w=new A.cX(new Float64Array(16))
w.bR(d)
return w}w=new A.cX(new Float64Array(16))
w.bR(d)
w.mU(p,p,p,1)
return w},
byn(d,e,f){var w,v,u,t
if(e===0||!isFinite(e)){w=new A.cX(new Float64Array(16))
w.bR(d)
return w}v=this.mm(f)
w=new A.cX(new Float64Array(16))
w.bR(d)
u=v.a
t=v.b
w.dR(u,t,0,1)
w.Ah(-e)
w.dR(-u,-t,0,1)
return w},
a1b(d){var w
A:{w=!0
if(C.azu===d){w=!1
break A}if(C.B4===d){this.a.toString
break A}if(C.wM===d||d==null){this.a.toString
break A}w=null}return w},
aDW(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return C.B4
else return C.wM},
byr(d){var w,v,u,t,s=this
s.a.dx.$1(d)
w=s.z
w===$&&A.f()
v=w.r
if(v!=null&&v.a!=null){w.aX(0)
w=s.z
w.sB(0,w.a)
w=s.w
if(w!=null)w.a.W(0,s.gQ5())
s.w=null}w=s.Q
w===$&&A.f()
v=w.r
if(v!=null&&v.a!=null){w.aX(0)
w=s.Q
w.sB(0,w.a)
w=s.x
if(w!=null)w.a.W(0,s.gQ6())
s.x=null}s.as=s.cx=null
u=s.geS().a.nI()
s.ay=u>0&&isFinite(u)?u:1
s.fr=1
w=d.b
s.at=s.mm(w)
v=s.geS().a
t=new A.cX(new Float64Array(16))
t.bR(v)
s.ax=t
s.dy=w
s.ch=s.CW},
byt(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=a0.d,d=isFinite(e)
if(!d||e<=0)return
f.bIJ()
w=f.geS().a.nI()
v=f.y=a0.c
u=f.mm(v)
t=f.cx
if(t===C.wM)t=f.cx=f.aDW(a0)
else if(t==null){t=f.aDW(a0)
f.cx=t}if(!f.a1b(t)){f.a.dy.$1(a0)
return}switch(t.a){case 1:s=f.ay
s=s!=null&&s>0&&isFinite(s)?s:1
r=w>0&&isFinite(w)?w:s
t=e>0
q=t&&d?e:1
p=f.a.at
if(p===1)o=q
else o=t&&d?Math.pow(e,p):1
n=s*o
m=n>0&&isFinite(n)&&r>0?n/r:1
f.dy=v
if(m>0&&isFinite(m)&&m!==1)f.geS().sB(0,f.agX(f.geS().a,m))
l=f.mm(v)
k=f.at
if(k==null)k=l
f.geS().sB(0,f.HR(f.geS().a,l.al(0,k)))
j=f.mm(v)
d=f.at
if(d==null||!new A.v(B.Dm(d.a),B.Dm(d.b)).u(0,new A.v(B.Dm(j.a),B.Dm(j.b))))f.at=j
break
case 2:d=a0.r
if(d===0||!isFinite(d)){f.a.dy.$1(a0)
return}t=f.ch
i=(t==null?0:t)+d
f.geS().sB(0,f.byn(f.geS().a,f.CW-i,v))
f.CW=i
break
case 0:h=f.at
if(h==null)h=u
if(e!==1){f.a.dy.$1(a0)
return}if(f.as==null)f.as=B.eFw(h,u)
g=u.al(0,h)
f.geS().sB(0,f.HR(f.geS().a,g))
f.at=f.mm(v)
break}d=f.geS().a
v=new A.cX(new Float64Array(16))
v.bR(d)
f.ax=v
f.a.dy.$1(a0)},
bIJ(){var w,v,u=this,t=u.at,s=u.ax
if(t==null||s==null||s.u(0,u.geS().a))return
u.at=u.mm(A.dR(s,t))
w=u.geS().a
v=new A.cX(new Float64Array(16))
v.bR(w)
u.ax=v},
byp(d){var w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.db.$1(d)
l.ax=l.at=l.ch=null
w=l.w
if(w!=null)w.a.W(0,l.gQ5())
w=l.x
if(w!=null)w.a.W(0,l.gQ6())
w=l.z
w===$&&A.f()
w.sB(0,w.a)
w=l.Q
w===$&&A.f()
w.sB(0,w.a)
w=l.cx
if(!l.a1b(w)){l.as=null
return}switch(w){case C.wM:l.a.toString
w=d.a.a
if(w.gdX()<50){l.as=null
return}v=l.geS().a.AH().a
u=v[0]
v=v[1]
t=A.WC(l.a.cy,u,w.a,0)
s=A.WC(l.a.cy,v,w.b,0)
r=B.e9q(w.gdX(),l.a.cy,0.5)
w=t.gzF()
q=s.gzF()
p=x.e
o=A.dn(D.n0,l.z,null)
l.w=new A.b1(o,new A.aZ(new A.v(u,v),new A.v(w,q),p),p.i("b1<bu.T>"))
l.z.e=A.cy(0,0,D.l.ac(r*1000),0,0)
o.af(0,l.gQ5())
l.z.ci(0)
break
case C.B4:l.a.toString
w=d.b
v=Math.abs(w)
if(v<0.1){l.as=null
return}n=l.geS().a.nI()
m=A.WC(l.a.cy*200,n,w/10,0)
r=B.e9q(v,l.a.cy,0.1)
w=m.jb(0,r)
v=l.a
u=v.cx
q=v.CW
w=B.eqP(u,v.ch,q,w,n)
q=x._
v=A.dn(D.n0,l.Q,null)
l.x=new A.b1(v,new A.aZ(n,w,q),q.i("b1<bu.T>"))
l.Q.e=A.cy(0,0,D.l.ac(r*1000),0,0)
v.af(0,l.gQ6())
l.Q.ci(0)
break
case C.azu:case null:case void 0:break}},
bE7(d){if(x.mI.b(d)){if(this.bxD(d))return
$.n3.cu$.aq5(0,d,this.gbyu())}else this.aDX(d)},
bxD(d){var w=d.gdz(d)===D.fT
if(w)this.a.toString
if(w)return!1
w=this.a
if(w.fx!=null){w=w.fy.$1(d)
return w==null?!1:w}return d.giX().b===0},
aDX(d){var w,v,u,t,s,r,q,p=this,o=null,n=d.geG(),m=d.gbk(d),l=null
if(x.mI.b(d)){u=d.gdz(d)===D.fT
if(u)p.a.toString
if(u){u=p.a.w.$1(d)
if(J.A(u,!0))return
u=p.a.dx
t=m
s=n
u.$1(new A.yl(t,s==null?t:s,0,o))
u=J.b06(m,d.giX())
t=d.giX()
r=A.J_(d.ge_(d),o,t,u)
if(!p.a1b(C.wM)){p.a.dy.$1(A.aBR(J.Ul(m,d.giX()),new A.v(-r.a,-r.b),1,J.Ul(n,d.giX()),0,0,1,o,1))
p.a.db.$1(new A.t2(D.jA,0,0))
return}w=p.mm(n)
q=p.mm(J.Ul(n,r))
p.geS().sB(0,p.aFd(p.HR(p.geS().a,q.al(0,w))))
p.a.dy.$1(A.aBR(J.Ul(m,d.giX()),new A.v(-r.a,-r.b),1,J.Ul(n,r),0,0,1,o,1))
p.a.db.$1(new A.t2(D.jA,0,0))
return}u=p.a.fx
if(u!=null){u.$1(d)
return}if(d.giX().b===0)return
u=d.giX()
p.a.toString
l=Math.exp(-u.b/200)}else if(x.ec.b(d)){p.a.go.$1(d)
return}else return
u=p.a.dx
t=m
s=n
u.$1(new A.yl(t,s==null?t:s,0,o))
if(!p.a1b(C.B4)){p.a.dy.$1(A.aBR(m,D.N,1,n,0,0,l,o,1))
p.a.db.$1(new A.t2(D.jA,0,0))
return}p.cx=C.B4
try{w=p.mm(n)
p.geS().sB(0,p.agX(p.geS().a,l))
v=p.mm(n)
p.geS().sB(0,p.aFd(p.HR(p.geS().a,J.Ul(v,w))))
p.a.dy.$1(A.aBR(m,D.N,1,n,0,0,l,o,1))
p.a.db.$1(new A.t2(D.jA,0,0))}finally{p.cx=null}},
byk(){var w,v,u,t=this,s=t.z
s===$&&A.f()
s=s.r
if(!(s!=null&&s.a!=null)){t.a.toString
s=t.w
if(s!=null)s.a.W(0,t.gQ5())
t.w=null
t.as=null
s=t.z
s.sB(0,s.a)
return}s=t.geS().a.AH().a
w=t.mm(new A.v(s[0],s[1]))
t.a.toString
s=t.w
v=s.b
s=s.a
u=t.mm(v.ar(0,s.gB(s))).al(0,w)
t.geS().sB(0,t.HR(t.geS().a,u))},
bj_(){var w=$.aJ.aR$.x.h(0,this.f).gav()
w.toString
return x.r.a(w).gM(0)},
bjZ(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
if(j.gQ4().ga85(0))return C.dFS
w=j.a.r
v=w==null?null:w.$0()
if(v!=null){w=v.c
u=v.a
t=(w-u)*f-g.a
w=v.d
s=v.b
r=(w-s)*f-g.b
w=t<-0.1
q=w?Math.abs(t)*(j.a.k4.a+1)/2:0
p=r<-0.1
o=p?Math.abs(r)*(j.a.k4.b+1)/2:0
u*=f
n=u-q
m=w?n:u+t
w=s*f
l=w-o
return B.e7D(new A.af(n,l,m,p?l:w+r))}w=j.bj_()
k=d.zM(new A.af(0,0,0+w.a,0+w.b))
t=(k.c-k.a)*f-g.a
r=(k.d-k.b)*f-g.b
w=t<-0.1
q=w?Math.abs(t)*(j.a.k4.a+1)/2:0
u=r<-0.1
o=u?Math.abs(r)*(j.a.k4.b+1)/2:0
n=-(d.a*f+q)
m=w?n:n+t
l=-(d.b*f+o)
return B.e7D(new A.af(n,l,m,u?l:-(d.d*f+o)+r))},
aFd(d){var w,v,u,t,s,r,q,p=B.e9s(d),o=d.nI(),n=this.gQ7(),m=this.bjZ(this.a.f,!1,o,new A.ao(n.c-n.a,n.d-n.b))
n=-m.a
w=-m.c
v=Math.min(n,w)
u=Math.max(n,w)
w=-m.b
n=-m.d
t=Math.min(w,n)
s=Math.max(w,n)
r=D.l.U(p.a,v,u)
q=D.l.U(p.b,t,s)
n=new A.cX(new Float64Array(16))
n.bR(d)
w=new A.dE(new Float64Array(3))
w.ef(r,q,0)
n.MC(w)
return n},
bE5(d){this.a.toString},
gc2b(){var w,v=this.z
v===$&&A.f()
v=v.r
w=!0
if(!(v!=null&&v.a!=null)){v=this.Q
v===$&&A.f()
v=v.r
if(!(v!=null&&v.a!=null)){v=this.cy
v===$&&A.f()
v=v.r
v=v!=null&&v.a!=null}else v=w}else v=w
return v},
b0X(){var w,v=this,u=v.z
u===$&&A.f()
w=u.r
if(w!=null&&w.a!=null){u.aX(0)
u=v.z
u.sB(0,u.a)
u=v.w
if(u!=null)u.a.W(0,v.gQ5())
v.w=null}u=v.Q
u===$&&A.f()
w=u.r
if(w!=null&&w.a!=null){u.aX(0)
u=v.Q
u.sB(0,u.a)
u=v.x
if(u!=null)u.a.W(0,v.gQ6())
v.x=null}u=v.cy
u===$&&A.f()
w=u.r
if(w!=null&&w.a!=null){u.aX(0)
u=v.cy
u.sB(0,u.a)
v.dx=null}v.go=v.fy=v.fx=null},
byl(){var w,v,u,t,s=this,r=s.Q
r===$&&A.f()
r=r.r
if(!(r!=null&&r.a!=null)){s.as=null
r=s.x
if(r!=null)r.a.W(0,s.gQ6())
s.x=null
r=s.Q
r.sB(0,r.a)
return}r=s.x
w=r.b
r=r.a
v=w.ar(0,r.gB(r))
r=s.geS().a.nI()
w=s.y
w===$&&A.f()
u=s.mm(w)
s.geS().sB(0,s.agX(s.geS().a,v/r))
t=s.mm(s.y)
s.geS().sB(0,s.HR(s.geS().a,t.al(0,u)))},
bym(){this.l(new B.bk9())},
a2(){var w=this,v=null
w.a7()
w.z=A.cu(v,v,v,1,v,w)
w.Q=A.cu(v,v,v,1,v,w)
w.cy=A.cu(v,D.hm,v,1,v,w)
w.geS().af(0,w.gagW())},
b2(d){var w,v,u,t=this
t.be(d)
w=t.a
v=w.f
if(!v.u(0,d.f))t.d=v
u=w.fr
if(u===d.fr)return
w=t.gagW()
t.geS().W(0,w)
t.e=u
t.geS().af(0,w)},
p(){var w=this,v=w.z
v===$&&A.f()
v.p()
v=w.Q
v===$&&A.f()
v.p()
v=w.cy
v===$&&A.f()
v.p()
w.geS().W(0,w.gagW())
w.a.toString
w.b48()},
A(d){var w,v,u,t=this,s=null
t.a.toString
w=t.geS().a
v=t.a.y
u=new B.aMo(v,t.f,D.v,!1,w,s,s)
return A.w0(D.iI,A.cL(D.ck,u,D.H,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,t.gbyo(),t.gbyq(),t.gbys(),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,!1,new A.v(0,-0.005)),t.r,s,t.gbE4(),s,s,s,t.gbE6(),s)}}
B.aMo.prototype={
A(d){var w=this,v=A.brM(D.aO,A.Lb(w.w,new A.h5(w.c,w.d),null,null,w.r,!0),1/0,1/0,0,0)
return A.pl(v,w.e,null)}}
B.ahC.prototype={
R(){return"_GestureType."+this.b}}
B.ai3.prototype={
bg(){this.bU()
this.bT()
this.fU()},
p(){var w=this,v=w.bQ$
if(v!=null)v.W(0,w.gfL())
w.bQ$=null
w.a5()}}
B.aKp.prototype={
a89(d){return!0},
eX(d,e){return new A.iQ(D.WL,x.cF)},
XM(d){return!1}}
B.brY.prototype={
b7q(d){var w,v,u=d.length
if(u===0)u=null
else{w=J.iw(u,x.S)
for(v=0;v<u;++v)w[v]=v
u=this.ai9(w)}this.b!==$&&A.c_()
this.b=u},
aoU(d,e){var w,v=this.a
if(e.length!==v.length)return!1
for(w=0;w<e.length;++w)if(!e[w].u(0,v[w]))return!1
return!0},
KN(d){return this.c.bm(0,d,new B.bs2(this,d))},
c3k(d,e){var w=A.a([],x.t),v=this.b
v===$&&A.f()
if(v!=null)new B.bs1(this,new B.bs0(e,d),w).$1(v)
D.c.ex(w)
return w},
amk(d){var w=A.a([],x.t),v=this.b
v===$&&A.f()
if(v!=null)new B.bs_(this,d,w).$1(v)
D.c.ex(w)
return w},
aTT(d){var w,v={}
v.a=null
v.b=1/0
w=this.b
w===$&&A.f()
if(w!=null)new B.bs5(v,this,new B.bs4(d)).$1(w)
return v.a},
ai9(d){var w,v,u,t,s=this,r=null,q=s.a,p=q[D.c.gN(d)]
for(w=A.c3(d,1,r,A.a3(d).c),v=w.$ti,w=new A.bi(w,w.gD(0),v.i("bi<at.E>")),v=v.i("at.E");w.t();){u=w.d
p=p.jN(q[u==null?v.a(u):u])}if(d.length<=8)return new B.a1D(p,r,r,d)
D.c.b9(d,new B.brZ(s,p.c-p.a>p.d-p.b))
t=d.length/2|0
return new B.a1D(p,s.ai9(D.c.dW(d,0,t)),s.ai9(D.c.ff(d,t)),r)}}
B.a1D.prototype={}
B.bs6.prototype={
cal(d){var w=this,v=w.b
v.a6(0)
v.SM(v,new A.aa(d,new B.bs7(),A.a3(d).i("aa<1,aV<o,fO>>")))
v=w.c
v.cY(v,new B.bs8(w))
v=w.d
v.cY(v,new B.bs9(w))}}
B.uw.prototype={
u(d,e){var w=this
if(e==null)return!1
return e instanceof B.uw&&w.a.u(0,e.a)&&w.b.u(0,e.b)&&w.c===e.c&&w.d===e.d&&w.e===e.e&&w.f===e.f&&w.r===e.r},
gG(d){var w=this
return A.aP(w.a,w.b,w.c,w.d,w.e,w.f,w.r,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.ahA.prototype={
K(){return new B.ahB(A.a([],x.hV))},
tz(d,e){return this.c.$2(d,e)}}
B.ahB.prototype={
p(){var w,v,u
for(w=this.d,v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u)w[u].p()
this.a5()},
bBo(d){this.d.push(d)
return d},
A(d){return this.a.tz(d,this.gbBn())}}
B.aai.prototype={
K(){return new B.aOm(A.au(x.ik))},
c6b(d,e,f){return this.c.$3(d,e,f)}}
B.aOm.prototype={
A(d){var w=null,v=new A.e5(new B.cqH(this),w),u=this.a
return A.vK(!1,!0,v,w,w,w,w,!0,w,u.d,w,new B.cqI(this),w,w)}}
B.a_i.prototype={
b7E(d,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
for(w=d.length,v=!0,u=0;u<w;++u){t=d[u]
s=t.b
e.b=Math.max(e.b,s)
r=t.d
e.c=Math.min(e.c,r)
v=v&&isFinite(t.a)&&isFinite(s)&&isFinite(t.c)&&isFinite(r)}if(!v||w<=32||a0<192)return
q=D.m.ah(a0-128,64)
e.d=1
s=1
for(;;){if(!(s*32<w&&s*2<=q))break
s*=2
e.d=s}r=e.e=D.m.jY(w+s-1,s)
p=e.f=new Float64Array(s*8)
for(o=0;o<s;++o){n=o*r
m=Math.min(n+r,w)
for(l=n,k=1/0,j=-1/0,i=-1/0,h=1/0;l<m;++l){t=d[l]
k=Math.min(k,t.a)
j=Math.max(j,t.b)
i=Math.max(i,t.c)
h=Math.min(h,t.d)}g=(s+o)*4
p[g]=k
p[g+1]=j
p[g+2]=i
p[g+3]=h}for(f=s-1;f>0;--f){g=f*4
k=f*8
i=k+4
p[g]=Math.min(p[k],p[i])
p[g+1]=Math.max(p[k+1],p[i+1])
p[g+2]=Math.max(p[k+2],p[i+2])
p[g+3]=Math.min(p[k+3],p[i+3])}},
aTU(d,e,f){var w,v,u,t=this,s={}
s.a=f*f
s.b=null
w=new B.bRJ(s,d,e)
v=t.d
if(v===0||!isFinite(e.a)||!isFinite(e.b)){w.$2(0,d.length)
return s.b}u=new B.bRI(t,e)
new B.bRK(s,t,w,u).$4(1,0,v*t.e,u.$1(1))
return s.b},
c5o(d,e){return this.aTU(d,e,1/0)},
c5p(d,e){var w,v=d.length
if(v===0)return null
w=e.b
if(w>this.b)return 0
if(w<this.c)return v-1
v=this.c5o(d,e)
return v==null?0:v}}
B.bRG.prototype={
gD(d){return this.c.length},
aRA(d){var w,v,u,t,s,r,q,p,o=this
for(w=o.c,v=w.length-1,u=d.c,t=d.a;v>=0;--v){s=w[v]
r=s.c.a.deref()
if(r===d&&s.a.a===u.length){D.c.iF(w,v)
w.push(s)
return s.a}if(r==null||s.b===t)o.d=o.d-(128+D.c.iF(w,v).a.f.byteLength)}q=new Float64Array(0)
p=new B.a_i(u.length,q)
p.b7E(u,131072)
u=p.f.byteLength
if(128+u>262144)return p
for(;;){if(!(w.length>=4||o.d+(128+p.f.byteLength)>262144))break
o.d=o.d-(128+D.c.iF(w,0).a.f.byteLength)}w.push(new A.aQG(p,t,new A.o9(new ($.GV())(d),x.gT)))
o.d=o.d+(128+p.f.byteLength)
return p},
Ez(d){D.c.cY(this.c,new B.bRH(this,d))}}
B.btP.prototype={
c49(d,e){var w,v,u,t,s,r,q=this,p=q.c,o=p.H(0,e)
if(o!=null){p.m(0,e,o)
return o}w=q.aAH(e)
w=A.G(w,w.$ti.i("J.E"))
w.$flags=1
v=w
w=e.b.length
if(w>262144)return v
u=p.$ti.i("bs<1>")
for(;;){t=p.a
if(t!==0)t=t>=16||q.d+w>262144
else t=!1
if(!t)break
s=new A.bs(p,u).gS(0)
if(!s.t())A.aF(A.eu())
r=s.gC(0)
q.d=q.d-r.b.length
p.H(0,r)}p.m(0,e,v)
q.d+=w
return v},
c3l(d){var w=this.c
w.cY(w,new B.btQ(this,d))},
aAH(d){return new A.ja(this.bo1(d),x.kK)},
bo1(d){return function(){var w=d
var v=0,u=1,t=[],s,r,q,p,o,n,m,l
return function $async$aAH(e,f,g){if(f===1){t.push(g)
v=u}for(;;)switch(v){case 0:s=w.b,r=s.length,q=w.c,p=0,o=0
case 2:if(!(o<=r)){v=4
break}if(o<r&&s.charCodeAt(o)!==10){v=3
break}v=p<o?5:6
break
case 5:n=D.b.q(D.b.Z(s,p,o))
v=n.length!==0?7:8
break
case 7:m=B.Y3(q,o,p)
l=w.arB(p)
l=l==null?null:l.f
v=9
return e.b=new A.aQt(m,l==null?C.mD:l,n),1
case 9:case 8:case 6:p=o+1
case 3:++o
v=2
break
case 4:return 0
case 1:return e.c=t.at(-1),3}}}}}
B.Ll.prototype={
K(){return new B.aWj()}}
B.aWj.prototype={
A(d){$.aJ.p1$.push(new B.dwB(this,d))
return new A.IO(this.d==null,this.a.c,null)}}
B.a7V.prototype={
aaA(d){var w=d.gav(),v=this.a
v=A.wk(w.fe(new A.v(v.a,v.b)),w.fe(new A.v(v.c,v.d)))
return v}}
B.aa9.prototype={
R(){return"PdfFitMode."+this.b}}
B.btq.prototype={}
B.btp.prototype={}
B.Y0.prototype={
gD(d){return this.b-this.a+1},
gc75(){return A.dQU(this.b-this.a+1,new B.btv(this),x.S)},
u(d,e){var w
if(e==null)return!1
if(this!==e)w=e instanceof B.Y0&&e.a===this.a&&e.b===this.b
else w=!0
return w},
gG(d){return A.aP(this.a,this.b,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
n(d){var w=this.a,v=this.b,u=""+w
return"PdfPageRange("+(w===v?u:u+"-"+v)+")"}}
B.bt3.prototype={
R(){return"PdfCrossAxisAlignment."+this.b}}
B.aCJ.prototype={
aj(b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=b1.d,a0=b1.a,a1=b1.b,a2=e.a,a3=a2===D.B,a4=new B.bF9(a3),a5=new B.bFa(a3),a6=e.c,a7=e.bzq(a0,e.aGf(a0,a1,a4,a5,C.zt,a6)),a8=a6*a7,a9=e.b*a7,b0=e.aGf(a0,a1,a4,a5,C.zt,a8)
a6=A.a([],x.fh)
for(w=0;w<a0.length;++w){v=a0[w]
v=v.gde(v)
u=b0[w]
t=a0[w]
a6.push(new A.ao(v*u,t.gbd(t)*b0[w]))}for(v=a6.length,s=0,r=0;r<a6.length;a6.length===v||(0,A.I)(a6),++r){q=a6[r]
s=Math.max(s,A.mh(a4.$2(q.a,q.b)))}v=a1.a
u=a1.b
a4.$2(v,u)
A:{break A}p=a4.$2(v,u)
o=a5.$2(v,u)
n=d&&p>0?o*(s+a8*2)/p:0
m=A.a([],x.oR)
l=d?0:a8
for(v=a8*2,w=0;w<a6.length;++w){q=a6[w]
u=q.a
t=q.b
k=a4.$2(u,t)
switch(1){case 1:j=(s-k)/2
break}i=a8+j
h=a5.$2(u,t)
g=d?Math.max(h+v,n):0
f=d?l+(g-h)/2:l
m.push(a3?new A.af(i,f,i+u,f+t):new A.af(f,i,f+u,i+t))
if(d)l+=g
else{l+=h
if(w<a6.length-1)l+=a9}}if(!d)l+=a8
a6=s+v
return new B.Y_(m,a3?new A.ao(a6,l):new A.ao(l,a6),a8,C.zt,a2)},
bzq(d,e){var w,v,u,t,s,r
for(w=1,v=-1,u=0;u<d.length;++u){t=d[u]
t=t.gde(t)
s=d[u]
r=t*s.gbd(s)
if(r>v){w=e[u]
v=r}}return w},
aGf(d,e,f,g,h,i){var w,v,u,t,s,r,q
switch(h.a){case 3:case 2:return A.dh(d.length,1,!1,x.i)
case 1:w=f.$2(e.a,e.b)-i*2
if(w<=0)return A.dh(d.length,1,!1,x.i)
v=A.a([],x.u)
for(u=d.length,t=0;t<d.length;d.length===u||(0,A.I)(d),++t){s=d[t]
v.push(w/f.$2(s.gde(s),s.gbd(s)))}return v
case 0:v=e.a
u=e.b
r=i*2
w=f.$2(v,u)-r
q=g.$2(v,u)-r
if(w<=0||q<=0)return A.dh(d.length,1,!1,x.i)
v=A.a([],x.u)
for(u=d.length,t=0;t<d.length;d.length===u||(0,A.I)(d),++t){s=d[t]
v.push(Math.min(w/f.$2(s.gde(s),s.gbd(s)),q/g.$2(s.gde(s),s.gbd(s))))}return v}},
u(d,e){var w,v=this
if(e==null)return!1
if(v!==e){w=!1
if(e instanceof B.aCJ)if(e.a===v.a)if(e.b===v.b)w=e.c===v.c}else w=!0
return w},
gG(d){return A.aP(this.a,this.b,this.c,C.zt,C.dnU,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.aaa.prototype={
aWh(d,e,f){var w,v=this,u=null
if(v.y)return u
if(d<0)throw A.y(A.he(d,"bytes",u))
w=!e
if(w&&d>v.aam(f))return u
v.aAQ(d,f)
if(v.y)return u
if(w&&v.b+v.e+d>v.a)return u
v.e+=d
if(f)v.f+=d
v.aHB()
return new B.btf(v,f,d)},
cbj(d,e){return this.aWh(d,e,!1)},
aam(d){var w=this,v=w.b,u=w.c,t=d?w.d:0
return Math.max(0,w.a-(v+w.e)+(v-u-t))},
ca3(){return this.aam(!1)},
YD(d,e){if(d.c)this.c+=e
else if(d.d)this.d+=e},
aAQ(d,e){var w,v,u,t,s,r,q,p,o,n=this,m=n.a
if(n.b+n.e+d<=m)return
w=x.jz
v=A.a([],w)
w=A.a([],w)
for(u=n.w,t=A.N(u).c,s=A.dc(u,u.r,t),r=s.$ti.c;s.t();){q=s.d
if(q==null)q=r.a(q)
if(!q.d)w.push(q)}if(!e)for(u=A.dc(u,u.r,t),t=u.$ti.c;u.t();){s=u.d
if(s==null)s=t.a(s)
if(s.d)w.push(s)}for(u=w.length,p=0;p<w.length;w.length===u||(0,A.I)(w),++p){o=w[p]
if(n.b+n.e+d<=m)break
if(o.c)continue
o.p()
v.push(o)}n.bCE(v)},
boB(d){return this.aAQ(d,!1)},
bCE(d){var w,v,u,t,s,r,q,p=null,o=null
for(t=d.length,s=0;s<d.length;d.length===t||(0,A.I)(d),++s){w=d[s]
try{w.bDy()}catch(r){v=A.a0(r)
u=A.ak(r)
if(p==null)p=v
if(o==null)o=u}}if(p!=null){t=p
q=o
q.toString
A.m2(t,q)}},
aHB(){var w=this,v=w.b+w.e
if(v>w.r)w.r=v},
ajn(){var w=this
if(w.x||w.y)return
w.x=!0
A.jF(new B.bte(w))},
p(){this.y=!0
this.ey()}}
B.btf.prototype={
bWt(d,e,f,g,h){var w,v
if(h<0||h>this.c)throw A.y(A.he(h,"retainedBytes",null))
w=this.a
if(w==null)throw A.y(A.aS("Image reservation has already been released"))
this.p()
if(!f&&w.b+w.e+h>w.a)return null
v=new B.aab(w,g,f,!0,h)
w.w.E(0,v)
w.b+=h
w.YD(v,h)
w.aHB()
return v},
p(){var w,v=this,u=v.a
if(u==null)return
v.a=null
w=v.c
u.e=u.e-w
if(v.b)u.f-=w
u.ajn()}}
B.aab.prototype={
aaD(d,e){var w,v,u,t=this,s=t.a
if(s==null)return
w=e==null?t.c:e
v=t.c
if(w!==v||d!==t.d){if(!(v&&!w))u=t.d&&!d&&!w
else u=!0
v=t.e
s.YD(t,-v)
t.c=w
t.d=d
s.YD(t,v)
if(u)s.ajn()}v=s.w
v.H(0,t)
v.E(0,t)
if(e===!1)s.boB(0)},
cb8(d){return this.aaD(d,null)},
p(){var w,v=this,u=v.a
if(u==null)return
v.a=null
u.w.H(0,v)
w=v.e
u.b=u.b-w
u.YD(v,-w)
u.ajn()},
bDy(){return this.b.$0()}}
B.azJ.prototype={}
B.z9.prototype={
an(){var w,v,u,t,s=this.a
B.ecS(s.gmB()?s:null)
s=this.k2
w=A.G(s,x.cj)
v=w.length
u=0
for(;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u]
if(D.c.k(s,t))t.$0()}},
asY(d,e,f,g,h){var w,v,u,t=this
if(t.ax)return
t.aHK()
w=t.e
if(w!=null)w.T(0)
t.y=null
v=t.x
w=!1
if(t.fx==null)if(v!=null)w=B.eG7(v.a,d)
if(w){t.as=h
w=new B.aS7(v.a,!0,v.c,h,g)
t.x=w
if(t.z!=null)t.z=w
return}u=new B.aS7(d,!0,f,h,g)
t.y=u
t.e=A.cA(D.jI,new B.cqF(t,u))},
b0Q(d,e){return this.asY(d,!0,!0,null,e)},
beh(d){var w,v=this
v.bgF()
v.z=v.y=null
v.x=d
v.fx=null
v.dy=!1
v.r=new B.wK(0,null,P.rk,A.N(v).i("wK<z9.T>"))
v.w=C.Q6
v.Q=0
v.as=d.d
v.id.a6(0)
v.ch=v.ay=null
if(B.eA8(d.a)){v.a34()
return}w=v.f
v.a3M(d,w,!1).bV(new B.cqA(v,w))},
aj0(d,e){var w=this,v=!d
w.axx(v)
w.r=new B.wK(0,null,P.rk,A.N(w).i("wK<z9.T>"))
w.w=C.Q6
w.id.a6(0)
w.ch=w.ay=null
w.dy=w.cy=!1
w.x=w.fx=null
if(v)w.y=null
w.z=null
w.Q=0
if(e)w.an()},
aI8(d){return this.aj0(!1,d)},
bJU(d){return this.aj0(d,!0)},
a34(){return this.aj0(!1,!0)},
axx(d){var w,v=this
if(d){w=v.e
if(w!=null)w.T(0)}v.k1.dM(0)
v.k1=new A.bC(new A.aT($.b9,x.D),x.h);++v.f},
bgF(){return this.axx(!0)},
a3M(d,e,f){return this.bOt(d,e,!1)},
bOt(d,e,f){var w=0,v=A.l(x.H),u=this,t
var $async$a3M=A.h(function(g,h){if(g===1)return A.i(h,v)
for(;;)switch(w){case 0:t=u.a
u.cy=(t.gmB()?t:null)!=null
t=t.gmB()?t:null
t=t==null?null:t.aWw(new B.cqC(u,e,!1,d),x.P)
w=2
return A.b(x.mj.b(t)?t:A.db(t,x.P),$async$a3M)
case 2:return A.j(null,v)}})
return A.k($async$a3M,v)},
aFv(d){var w,v,u,t=d.length,s=this.w
if(t!==s.length){this.aIr()
return null}w=this.as-1
if(w<0||w>=t)w=0
for(v=0;v<t;++v){u=D.m.a4(w+v,t)
if(!s[u])return d[u]}return null},
aHK(){var w,v=this,u=v.a
u=u.gmB()?u:null
if(u==null)w=null
else{u=u.a.w
u.toString
w=u}u=v.go
if(w==u)return
if(u!=null)v.aI8(!1)
u=v.fy
if(u!=null)u.T(0)
v.go=w
if(w==null)u=null
else{u=w.y
u=new A.dX(u,u.$ti.i("dX<1>")).cP(new B.cqB(v))}v.fy=u},
aIr(){var w,v,u,t,s=this
if(s.y!=null){s.bJU(!0)
return}w=s.x
s.a34()
if(w!=null){v=w.a
u=w.c
t=w.d
s.asY(v,!0,u,w.e,t)}},
a8r(d){return this.c4w(d)},
c4w(d){var w=0,v=A.l(x.Q),u,t=this,s,r,q
var $async$a8r=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:s=t.k1
r=t.f
q=t.a
q=q.gmB()?q:null
s=q==null?null:q.aWw(new B.cqE(t,r,d,s.a),x.Q)
w=3
return A.b(x.hh.b(s)?s:A.db(s,x.Q),$async$a8r)
case 3:u=f
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$a8r,v)},
Mq(){var w=0,v=A.l(x.S),u,t=this,s
var $async$Mq=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=t.ay
w=s==null?3:4
break
case 3:w=5
return A.b(t.xf(t.r.gD(0)-1),$async$Mq)
case 5:u=e
w=1
break
case 4:w=s>0?6:7
break
case 6:--s
t.ay=s
w=8
return A.b(t.xf(s),$async$Mq)
case 8:u=e
w=1
break
case 7:u=-1
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$Mq,v)},
Fz(){var w=0,v=A.l(x.S),u,t=this,s
var $async$Fz=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=t.ay
w=s==null?3:4
break
case 3:w=5
return A.b(t.xf(0),$async$Fz)
case 5:u=e
w=1
break
case 4:++s
w=s<t.r.gD(0)?6:7
break
case 6:t.ay=s
w=8
return A.b(t.xf(s),$async$Fz)
case 8:u=e
w=1
break
case 7:u=-1
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$Fz,v)},
X7(d){var w=0,v=A.l(x.H),u=this
var $async$X7=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=2
return A.b(u.a20(d),$async$X7)
case 2:return A.j(null,v)}})
return A.k($async$X7,v)},
a20(d){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o,n,m,l,k
var $async$a20=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:m=t.f
l=t.a
k=l.gmB()?l:null
t.ch=d
w=k!=null?3:4
break
case 3:s=d.a
r=d.gzh(0)
q=k.a
p=q.w.Q
p===$&&A.f()
s=s.a-1
o=p[s]
n=q.x.a[s]
s=n.a
p=n.b
w=5
return A.b(B.eAg(q,B.Y2(r,o,new A.ao(n.c-s,n.d-p)).nG(0,s,p),D.G,50),$async$a20)
case 5:case 4:s=!0
if(!t.ax)if(m===t.f){s=t.ch
s=s==null?d!=null:s!==d}if(s){w=1
break}s=l.gmB()?l:null
if(s!=null){r=d.a
s.a.ajC(r.a)}B.ecS(l.gmB()?l:null)
t.an()
case 1:return A.j(u,v)}})
return A.k($async$a20,v)},
aYh(d){var w,v,u,t,s
if(d<1||d>this.w.length)return null
w=d-1
v=this.r.aF1(w)
u=v.a
t=v.b
if(d>=1){s=this.w
w=d<=s.length&&s[w]}else w=!1
if(!w&&t.length===0)return null
return new A.ajP(u+t.length,u)},
xf(d){return this.aYN(d)},
aYN(d){var w=0,v=A.l(x.S),u,t=this
var $async$xf=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:if(d<0||d>=t.r.gD(0)){u=-1
w=1
break}t.ay=d
w=3
return A.b(t.X7(t.r.h(0,d)),$async$xf)
case 3:u=d
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$xf,v)},
c77(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.aYh(f.gc_())
if(h==null||h.b===h.a)return
w=j.a
v=w.gmB()?w:i
if(v==null)u=i
else{v=v.a.a
v.toString
v=v.f.ch
u=v}if(u==null)u=A.bK(127,C.GE.J()>>>16&255,C.GE.J()>>>8&255,C.GE.J()&255)
w=w.gmB()?w:i
if(w==null)t=i
else{w=w.a.a
w.toString
w=w.f.CW
t=w}if(t==null)t=A.bK(127,C.QT.J()>>>16&255,C.QT.J()>>>8&255,C.QT.J()&255)
for(w=j.r.AF(0,h.b,h.a),v=w.$ti,w=new A.bi(w,w.gD(0),v.i("bi<at.E>")),s=e.a,r=e.c-s,q=e.b,p=e.d-q,v=v.i("at.E");w.t();){o=w.d
if(o==null)o=v.a(o)
for(n=o.a,m=o.b,m=[B.Y3(n.c,o.c,m)],l=0;l<1;++l){n=B.Y2(m[l],f,new A.ao(r,p))
$.aH()
k=new A.dd(D.b3,D.aX,D.b9,D.ba,D.b6)
k.r=(o.u(0,j.ch)?t:u).gB(0)
d.di(new A.af(n.a+s,n.b+q,n.c+s,n.d+q),k)}}},
af(d,e){this.k2.push(e)
return new B.cqD(this,e)},
W(d,e){return D.c.H(this.k2,e)}}
B.wK.prototype={
agU(d,e,f,g,h){var w,v,u,t=this,s=null
if(f-e===1)return new B.SR(h,h.length,s,s,t.$ti.i("SR<1>"))
w=D.m.ah(e+f,2)
if(g<w){v=d==null
u=t.agU(v?s:d.c,e,w,g,h)
v=v?s:d.d
return B.e74(u,v,t.$ti.c)}v=d==null
u=v?s:d.c
return B.e74(u,t.agU(v?s:d.d,w,f,g,h),t.$ti.c)},
aF1(d){var w,v,u,t,s=this,r=s.b,q=s.a,p=0,o=0
for(;;){w=r==null
if(!(!w&&q-p>1))break
v=D.m.ah(p+q,2)
u=r.c
if(d<v){q=v
r=u}else{w=u==null?null:u.b
o+=w==null?0:w
r=r.d
p=v}}t=w?null:r.a
if(t==null)t=P.rk
if(t.length!==0){s.c=t
s.d=o}return new A.aQn(o,t)},
gD(d){var w=this.b
w=w==null?null:w.b
return w==null?0:w},
sD(d,e){A.aF(A.bN("Search results are read-only."))},
h(d,e){var w,v,u,t,s,r=this,q=e-r.d
if(q>=0&&q<r.c.length)return r.c[q]
w=r.gD(0)
A.axc(e,w,r,null,null)
v=r.b
v.toString
for(u=e,t=v;v=t.a,v==null;){v=t.c
s=v==null?null:v.b
if(s==null)s=0
if(u<s){v.toString
t=v}else{u-=s
v=t.d
v.toString
t=v}}v.toString
r.c=v
r.d=e-u
return v[u]},
AF(d,e,f){var w=this,v=w.d,u=e-v,t=f-v
if(u>=0&&t>=u&&t<=w.c.length){v=w.c
A.im(u,t,v.length,null,null)
return A.c3(v,u,t,A.a3(v).c)}return w.b1V(w,e,f)},
gS(d){return new A.o8(this.ah2().a())},
ah2(){return new A.ja(this.bzg(),this.$ti.i("ja<1>"))},
bzg(){var w=this
return function(){var v=0,u=2,t=[],s,r,q,p,o,n
return function $async$ah2(d,e,f){if(e===1){t.push(f)
v=u}for(;;)switch(v){case 0:n=w.b
if(n==null){v=1
break}s=A.a([n],w.$ti.i("q<SR<1>>"))
case 3:if(!(s.length!==0)){v=4
break}r=s.pop()
q=r.a
v=q!=null?5:7
break
case 5:v=8
return d.vF(q)
case 8:v=6
break
case 7:p=r.d
if(p!=null)s.push(p)
o=r.c
if(o!=null)s.push(o)
case 6:v=3
break
case 4:case 1:return 0
case 2:return d.c=t.at(-1),3}}}},
hR(d,e){var w=this.ah2(),v=w.$ti.i("J.E")
if(e)w=A.G(w,v)
else{w=A.G(w,v)
w.$flags=1
w=w}return w},
bo(d){return this.hR(0,!0)},
m(d,e,f){return A.aF(A.bN("Search results are read-only."))}}
B.SR.prototype={
gmt(d){return this.b}}
B.aS7.prototype={}
B.E4.prototype={
R(){return"PdfVisibleRenderState."+this.b}}
B.aOw.prototype={
af(d,e){var w=this
if(w.Y$<=0)w.b=w.a.$0()
w.at9(0,e)},
eP(d){var w,v,u=this
if(u.Y$<=0)return
w=$.ey
if(w.p4$===D.mH){if(u.c)return
u.c=!0
w.p1$.push(new B.csN(u))
return}v=u.a.$0()
if(v===u.b)return
u.b=v
u.an()}}
B.B3.prototype={
gDi(){var w=this.c
return w===$?this.c=new B.aOw(new B.btR(this),C.RC,$.aD()):w},
aGJ(d){var w=this,v=w.a
if(v!=null)v.ge7().W(0,w.gaGK())
w.a=d
if(d!=null)d.ge7().af(0,w.gaGK())
w.gDi().eP(0)},
bGg(){var w,v,u
for(w=this.b,v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u)w[u].$0()},
gmB(){var w=this.a,v=null
if(w==null)w=v
else{w=w.w
if(w==null)w=v
else{w=w.Q
w===$&&A.f()}}return w!=null},
aWw(d,e){return this.a.a.c.F3().Ww(d,null,!0,e)},
af(d,e){return this.b.push(e)},
W(d,e){return D.c.H(this.b,e)},
uE(d){var w=this.a
w.toString
return B.Ge(w,null,D.G,d)},
aWO(){var w=this.a
w.toString
return B.e7g(w,D.G,!1,null)},
aWN(){var w=this.a
w.toString
return B.e7f(w,D.G,!1,null)},
ab2(d,e,f){return this.cc1(d,e,f)},
cc1(d,e,f){var w=0,v=A.l(x.H),u=this,t,s,r,q,p
var $async$ab2=A.h(function(g,h){if(g===1)return A.i(h,v)
for(;;)switch(w){case 0:q=u.a
p=q.as.l9(D.N).al(0,e).fq(0,f)
q=q.d
t=q.a
t.toString
t=B.cqO(t,e)
t.toString
q=q.a
q.toString
s=B.LQ(q,t)
t=s.a
q=s.b
r=u.a
r.toString
w=2
return A.b(B.cqT(r,new A.v(t+p.a,q+p.b),f,d),$async$ab2)
case 2:return A.j(null,v)}})
return A.k($async$ab2,v)}}
B.cqi.prototype={
a5F(d){var w=this.x.H(0,d)
if(w!=null)w.p()
w=this.y.H(0,d)
if(w!=null)w.p()},
am3(){var w,v,u,t
for(w=this.x,v=new A.fa(w,w.r,w.e);v.t();){u=v.d.b
if(u!=null)u.T(0)}for(v=this.y,u=new A.fa(v,v.r,v.e);u.t();){t=u.d.b
if(t!=null)t.T(0)}w.a6(0)
v.a6(0)},
gapy(){var w,v,u=this,t=u.d
t=A.cl(new A.bs(t,A.N(t).i("bs<1>")),x.S)
w=u.f
t.v(0,new A.bs(w,A.N(w).i("bs<1>")))
w=u.w
t.v(0,new A.bs(w,A.N(w).i("bs<1>")))
w=u.x
v=A.N(w).i("bt<1,2>")
t.v(0,new A.eL(new A.S(new A.bt(w,v),new B.cql(),v.i("S<J.E>")),new B.cqm(),v.i("eL<J.E,o>")))
v=u.y
w=A.N(v).i("bt<1,2>")
t.v(0,new A.eL(new A.S(new A.bt(v,w),new B.cqn(),w.i("S<J.E>")),new B.cqo(),w.i("eL<J.E,o>")))
return t},
bTO(d,e){J.be(this.f.bm(0,d,new B.cqj()),e)},
bVc(d,e,f){var w=this.r
if(w.V(0,d))return!1
w.m(0,d,new A.aQl(f,e))
return!0},
Ab(){var w,v,u,t,s=this
s.Te()
for(w=s.d,v=new A.fa(w,w.r,w.e);v.t();)v.d.T(0)
w.a6(0)
for(w=s.w,v=new A.fa(w,w.r,w.e);v.t();){u=v.d
u.a.T(0)
u.b.T(0)}w.a6(0)
for(w=s.c,v=new A.fa(w,w.r,w.e);v.t();){u=v.d
t=u.c
if(t!=null)t.p()
u.a.p()}w.a6(0)
for(w=s.e,v=new A.fa(w,w.r,w.e);v.t();){u=v.d
t=u.c
if(t!=null)t.p()
u.a.p()}w.a6(0)
s.am3()},
aVi(d){return this.aHS(new B.cqp(d))},
aHS(d){var w,v,u,t,s=this,r=s.c,q=A.cl(new A.bs(r,A.N(r).i("bs<1>")),x.S),p=s.e
q.v(0,new A.bs(p,A.N(p).i("bs<1>")))
w=s.d
q.v(0,new A.bs(w,A.N(w).i("bs<1>")))
w=s.f
q.v(0,new A.bs(w,A.N(w).i("bs<1>")))
w=s.w
q.v(0,new A.bs(w,A.N(w).i("bs<1>")))
w=s.x
q.v(0,new A.bs(w,A.N(w).i("bs<1>")))
w=s.y
q.v(0,new A.bs(w,A.N(w).i("bs<1>")))
for(q=A.dc(q,q.r,A.N(q).c),w=q.$ti.c;q.t();){v=q.d
if(v==null)v=w.a(v)
if(!d.$1(v))continue
s.Tf(v)
u=r.H(0,v)
if(u!=null){t=u.c
if(t!=null)t.p()
u.a.p()}u=p.H(0,v)
if(u!=null){t=u.c
if(t!=null)t.p()
u.a.p()}s.a5F(v)}},
aOH(d){var w=this.w.H(0,d)
if(w!=null){w.a.T(0)
w.b.T(0)}},
aOI(d,e){var w,v,u=this,t=u.d.H(0,d)
if(t!=null)t.T(0)
if(e){t=u.x.h(0,d)
if(t!=null)t.p()
t=u.y.h(0,d)
if(t!=null)t.p()}u.aOH(d)
w=u.f.H(0,d)
if(w!=null){for(t=J.cU(w),v=t.gS(w);v.t();)v.gC(v).T(0)
t.a6(w)}},
Tf(d){return this.aOI(d,!0)},
Te(){var w,v,u,t=this
t.a=!1
w=t.gapy()
w=A.G(w,A.N(w).c)
v=w.length
u=0
for(;u<w.length;w.length===v||(0,A.I)(w),++u)t.Tf(w[u])
t.f.a6(0)},
cak(d){var w,v,u,t=this
t.Te()
t.am3()
t.aHS(new B.cqu(t,d,new B.cqv()))
w=t.c
w=A.G(new A.bp(w,A.N(w).i("bp<2>")),x.m)
v=t.e
D.c.v(w,new A.bp(v,A.N(v).i("bp<2>")))
v=w.length
u=0
for(;u<v;++u)w[u].e=!0},
aTD(d,e){var w,v,u,t,s=this
if(e==null){w=s.c.H(0,d)
if(w!=null)w.p()
v=s.e.H(0,d)
if(v!=null)v.p()
s.a5F(d)
return}v=new B.cqk(A.n(e.gde(e))+"x"+A.n(e.gbd(e))+"/"+e.gm3().a)
u=s.c.h(0,d)
if(u!=null&&!v.$1(u))u.e=!0
t=s.e.h(0,d)
if(t!=null&&!v.$1(t))t.e=!0
s.a5F(d)},
c9w(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m
D.c.b9(d,new B.cqq(g))
w=new B.cqt()
v=this.c
u=this.e
t=new A.bp(v,A.N(v).i("bp<2>")).cg(0,0,new B.cqr(w))+new A.bp(u,A.N(u).i("bp<2>")).cg(0,0,new B.cqs(w))
for(s=d.length,r=0;r<d.length;d.length===s||(0,A.I)(d),++r){q=d[r]
if(t<=e)break
p=v.H(0,q)
if(p!=null){o=p.a
t-=w.$1(o)
n=p.c
if(n!=null)n.p()
o.p()}m=u.H(0,q)
if(m!=null){o=m.a
t-=w.$1(o)
n=m.c
if(n!=null)n.p()
o.p()}}}}
B.rf.prototype={}
B.akE.prototype={
gaob(){var w=this.b
w=w==null?null:w.b!=null
return w===!0},
c92(d){var w=this.b
if(w!=null)w.T(0)
w=++this.a
if(w<3&&d!=null)this.b=A.cA(A.cy(0,0,w===1?250:1000,0,0),d)},
p(){var w=this.b
return w==null?null:w.T(0)}}
B.aOl.prototype={}
B.a2N.prototype={
R(){return"_VisiblePageImageKind."+this.b}}
B.SW.prototype={}
B.cpU.prototype={}
B.q4.prototype={
p(){var w=this.c
if(w!=null)w.p()
this.a.p()}}
B.LO.prototype={}
B.c2K.prototype={
aP1(){var w=this.b
this.b=null
if(w!=null)w.dM(0)},
bW9(){var w,v,u
for(w=this.d,v=new A.fa(w,w.r,w.e);v.t();){u=v.d.b
if(u!=null)u.T(0)}w.a6(0)}}
B.btg.prototype={}
B.cqh.prototype={
aSh(d){return new A.ja(this.c2v(d),x.mr)},
c2v(d){var w=this
return function(){var v=d
var u=0,t=1,s=[],r,q,p
return function $async$aSh(e,f,g){if(f===1){s.push(g)
u=t}for(;;)switch(u){case 0:q=w.a
p=A.N(q).i("bp<2>")
q=A.G(new A.bp(q,p),p.i("J.E"))
p=A.a3(q).i("ee<1>")
q=new A.ee(q,p)
q=new A.bi(q,q.gD(0),p.i("bi<at.E>"))
p=p.i("at.E")
case 2:if(!q.t()){u=3
break}r=q.d
if(r==null)r=p.a(r)
u=r.a.k(0,v)?4:5
break
case 4:u=6
return e.b=r,1
case 6:case 5:u=2
break
case 3:return 0
case 1:return e.c=s.at(-1),3}}}}}
B.aOj.prototype={
dG(d){return this.f!==d.f}}
B.a0C.prototype={
aL(d,e){return this.b.$2(d,e)},
cJ(d){return!0},
KG(d){var w=this.c
if(w==null)return!1
return w.$1(d)}}
B.bY2.prototype={
gahj(){var w,v=this.b
if(v===$){w=x.S
v=this.b=new B.bs6(new B.bY3(this),A.H(w,x.jy),A.H(w,x.jM),A.H(w,x.ll))}return v},
ca4(){var w,v=this
v.c=D.a3
v.e=v.d=null
w=v.gahj()
w.b.a6(0)
w.c.a6(0)
w.d.a6(0)}}
B.aOv.prototype={
sB(d,e){this.cd(0,B.za(this.ax,e,null,!1))},
an(){if(this.ay){this.ch=!0
return}this.ac2()},
aVV(d){var w=this
w.ay=!0
try{d.$0()}finally{w.ay=!1}if(!w.ch)return
w.ch=!1
A.I6(new B.csM(w),x.P)}}
B.a2B.prototype={
R(){return"_TextSelectionPart."+this.b}}
B.a2h.prototype={
R(){return"_SelectedTextVisitResult."+this.b}}
B.IX.prototype={
u(d,e){if(e==null)return!1
if(this===e)return!0
if(!(e instanceof B.IX))return!1
return this.a.u(0,e.a)&&this.b===e.b},
as3(d,e){var w=this.a.a,v=e.a.a
if(w!==v)return w<v
return this.b<e.b},
as2(d,e){var w=this.a.a,v=e.a.a
if(w!==v)return w<v
return this.b<=e.b},
gG(d){return this.a.gG(0)^D.m.gG(this.b)},
n(d){return C.f32.n(0)+"(text: "+this.a.n(0)+", index: "+this.b+")"}}
B.ne.prototype={
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
if(!(e instanceof B.ne))return!1
return w.a.u(0,e.a)&&w.b===e.b&&w.c===e.c&&w.d.u(0,e.d)&&w.e===e.e},
gG(d){var w=this,v=w.a
return(A.aP(v.a,v.b,v.c,v.d,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)^A.h_(w.b)^A.h_(w.c)^w.d.gG(0)^D.m.gG(w.e))>>>0}}
B.azK.prototype={
R(){return"PdfTextSelectionAnchorType."+this.b}}
B.Y_.prototype={
gaQC(){return this.e},
gasV(){var w,v=this,u=v.r
if(u===$){w=v.bgm()
v.r!==$&&A.ba()
v.r=w
u=w}return u},
bgm(){var w,v,u,t,s,r=this.gaQC()===D.B,q=A.a([],x.bG)
for(w=this.a,v=null,u=0;u<w.length;++u){t=w[u]
if(v!=null)if(r)s=t.b<v.d&&t.d>v.b
else s=t.a<v.c&&t.c>v.a
else s=!1
if(s){q[q.length-1]=new B.Y0(D.c.gam(q).a,u+1)
v=v.jN(t)
continue}s=u+1
q.push(new B.Y0(s,s))
v=t}return q},
gb0H(){var w,v,u,t,s,r=this,q=r.w
if(q===$){w=A.a([],x.oR)
for(v=r.gasV(),u=v.length,t=x.mW,s=0;s<v.length;v.length===u||(0,A.I)(v),++s)w.push(v[s].gc75().dK(0,new B.btr(r),t).j9(0,new B.bts()))
r.w!==$&&A.ba()
r.w=w
q=w}return q},
b0I(d){var w,v,u,t,s
if(d<1||d>this.a.length)return-1
w=this.gasV()
v=w.length-1
for(u=0;u<=v;){t=D.m.hX(u+v,1)
s=w[t]
if(d<s.a)v=t-1
else if(d>s.b)u=t+1
else return t}return-1},
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
if(!(e instanceof B.Y_))return!1
return A.fn(w.a,e.a)&&w.b.u(0,e.b)&&w.c===e.c&&w.d===e.d&&w.e===e.e&&A.fn(null,null)},
gG(d){var w=this,v=A.e1(w.a)
return A.aP(v,w.b,w.c,w.d,w.e,null,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.azF.prototype={
u(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof B.azF&&e.a===this.a&&e.b.u(0,this.b)},
gG(d){var w=this.b
return(A.h_(this.a)^D.l.gG(w.a)^D.l.gG(w.b))>>>0}}
B.Y4.prototype={
K(){var w=null,v=x.S
return new B.ajc(new B.c2K(A.au(v),A.H(v,x.eb)),new A.c8(w,x.at),C.c_p,B.e7c(),B.e7c(),A.D0(w,w,x.md),new B.bRG(A.a([],x.m0)),new B.btP(new A.qC(x.fO)),A.H(v,x.hh),A.au(x.ez),D.Z,C.l0,C.l0,C.amP,D.N,D.W,new B.cqh(A.H(x.K,x.m8)),D.N,C.l0,w,w)}}
B.ajc.prototype={
ge7(){var w,v,u=this,t=u.e
if(t===$){w=A.iN()
v=$.aD()
u.e!==$&&A.ba()
t=u.e=new B.aOv(u,w,v)}return t},
gahk(){var w=this.k2
return w===$?this.k2=B.e2K(9007199254740991):w},
gkr(){var w=this.a.f.y1
return w==null?this.gahk():w},
gGK(){var w=this.ok
return w===$?this.ok=new B.bY2(this,D.a3):w},
a2(){var w,v=this,u=null
v.a7()
v.k3=v.gkr().a
v.gkr().af(0,B.crr(v))
$.ym.gtf().af(0,v.gaG1())
w=$.e7m+1
$.e7m=w
v.pC!==$&&A.c_()
v.pC=w
B.a3A()
w=A.cu(u,D.G,u,1,u,v)
v.f!==$&&A.c_()
v.f=w
v.SF(u)
v.bRv()
v.aMN()
v.bSb()
v.aiI()},
gai8(){this.a.toString
return 4294967295},
b2(d){var w,v,u,t=this
t.be(d)
if(!t.z){w=t.a.f.c.u(0,d.f.c)
w=!w}else w=!0
t.z=w
w=t.a
v=d.f
u=v.y1
if(w.f.y1!=u){w=u==null?t.gahk():u
w.W(0,B.crr(t))
t.k3=t.gkr().a
t.k4=!1
t.gkr().af(0,B.crr(t))
t.id.Ab()
t.k1.Ab()}t.a.toString
t.SF(d)
w=t.a
if(!J.A(w.f.Y,v.Y))t.aMN()
t.a.toString
w=t.d
if(w!=null)w.gDi().eP(0)},
bRv(){var w,v=this,u=v.a1
if(u!=null)u.a=null
v.a.toString
u=new B.crv()
v.a1=u
w=v.d
if(w!=null)u.a=w},
aMN(){var w,v=this,u=v.bb
if(u!=null)u.a=null
u=v.a.f.Y
if(u==null)u=C.doA
u=new B.btV(u.a,0.1,!0,null,u.d)
v.bb=u
w=v.d
if(w!=null)u.a=w},
bSb(){this.a.toString
this.b_=new B.btX()},
SF(d){return this.bTc(d)},
bTc(d){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o
var $async$SF=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:o=t.a
if(o.u(0,d)){w=1
break}s=d==null
r=s?null:d.c.b
w=J.A(r,o.c.b)?3:5
break
case 3:o=t.a.f
r=s?null:d.f
q=!0
if(r!=null)if(r.b.u(0,o.b))if(r.c.u(0,o.c))if(r.f===o.f)if(r.at===o.at)if(J.A(r.ch,o.ch))if(J.A(r.CW,o.CW))if(C.tC.u(0,C.tC))if(r.k1===o.k1)if(r.rx===o.rx)if(r.x2===o.x2)if(r.y2===o.y2)if(r.bw===o.bw){o=J.A(r.Y,o.Y)
o=!o}else o=q
else o=q
else o=q
else o=q
else o=q
else o=q
else o=q
else o=q
else o=q
else o=q
else o=q
else o=q
else o=q
if(o){t.a.toString
o=s?null:C.vO
if(C.vO!==o){t.id.Ab()
t.k1.Ab()}}w=1
break
w=4
break
case 5:if(!s){o=d.c.F3()
o.b.H(0,t.gai0())
o.RF()}p=t.a.c
w=6
return A.b(B.a3A(),$async$SF)
case 6:if(t.c==null||!p.b.u(0,t.a.c.b)){w=1
break}o=t.a.c.F3()
o.af(0,t.gai0())
o.lZ(0)
case 4:t.a24()
case 1:return A.j(u,v)}})
return A.k($async$SF,v)},
a24(){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o,n,m
var $async$a24=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:n=t.a.c.F3().c
m=t.w
if(m!=null&&n===m){if(!J.A(t.ic,t.a.c.b)){t.ic=t.a.c.b
m=t.d
if(m!=null)m.gDi().eP(0)}w=1
break}++t.cy
s=!1
if(n!=null)if(t.ax!=null){if(J.A(t.ic,t.a.c.b))if(t.w!=null){m=x.l6.a($.b9.h(0,$.eiI()))
m=m==null?null:m.a.deref()
r=t.w
r=m==null?r==null:m===r
m=r}else m=s
else m=s
s=m}if(s){m=t.ax
m.toString
q=t.GU(n,m)}else q=null
t.aL3(!1,n)
t.ay=q
p=t.a.c.F3()
o=p.c
if(o==null){if(t.c!=null)t.l(new B.crH())
t.aFF()
if(p.d!=null)t.Ik(!1)
w=1
break}t.w=o
t.ic=t.a.c.b
m=B.e2N(o)
t.p4=m
t.R8=new B.btx(m,A.au(x.S))
m=t.d
if(m==null){m=t.a.d
t.d=m}m.aGJ(t)
t.ge7().af(0,t.gaFW())
m=o.y
t.dy=new A.dX(m,m.$ti.i("dX<1>")).cP(t.gbDl())
m=t.a1
if(m!=null){r=t.d
r.toString
m.a=r}m=t.bb
if(m!=null){r=t.d
r.toString
m.a=r}t.bRl()
if(t.c!=null)t.l(new B.crI())
t.aFF()
t.vb()
case 1:return A.j(u,v)}})
return A.k($async$a24,v)},
aL3(d,e){var w,v,u,t=this
t.y=t.x=null
t.z=!0
w=t.dy
if(w!=null)w.T(0)
t.dy=null
t.bjd()
w=t.ry
if(w!=null)w.T(0)
t.ry=null
t.bIs()
if(d){w=t.id
w.Te()
v=t.k1
v.Te()
w.Ab()
v.Ab()}else t.bJr(e)
t.eu=null
t.gGK().ca4()
w=t.R8
if(w!=null){u=w.a
w.a=null
if(u!=null)u.aI2(w.b,D.asM)
w.b=A.au(x.S)}t.p4=t.RG=t.R8=null
w=t.p3
w.c.a6(0)
w.d=0
w=t.p2
D.c.a6(w.c)
w.d=0
t.rx.a6(0)
if(d){t.xr=null
t.y1.a6(0)}else B.csd(t,!1)
w=t.CW
w.c.a6(0)
w.bW9()
w.aP1()
w.a=!1
t.P=t.ax=t.ay=null
t.ch=!1
t.ge7().W(0,t.gaFW())
w=t.d
if(w!=null)w.aGJ(null)
t.w=null},
bP3(d){return this.aL3(d,null)},
bJr(d){var w,v,u,t=this
t.k1.Ab()
w=t.w
v=!0
if(d!=null)if(w!=null)if(J.A(t.ic,t.a.c.b)){v=d.Q
v===$&&A.f()
v=v.length
u=w.Q
u===$&&A.f()
u=v!==u.length
v=u}if(v){t.id.Ab()
return}t.id.cak(d)},
vb(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g
var $async$vb=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:i=r.w
h=new B.crD(r,r.cx,i)
if(i==null||!h.$0()){w=1
break}o=i.Q
o===$&&A.f()
w=o.length!==0?3:4
break
case 3:w=5
return A.b($.aJ.gUa(),$async$vb)
case 5:if(!h.$0()){w=1
break}o=r.fr
o=o==null?null:o.c
w=6
return A.b(x.p8.b(o)?o:A.db(o,x.H),$async$vb)
case 6:if(!h.$0()){w=1
break}o=r.ay
if(o==null)o=r.a.r
n=r.GU(i,o)
o=x.fT
m=o.i("S<J.E>")
l=A.G(new A.S(new A.S(A.a([n-1,n,n+1],x.t),new B.crz(i),o),new B.crA(i),m),m.i("J.E"))
q=l
w=J.aq(q)!==0?7:8
break
case 7:t=10
w=13
return A.b(B.btb(i,q),$async$vb)
case 13:t=2
w=12
break
case 10:t=9
g=s.pop()
p=A.a0(g)
A.GN().$1("PdfViewer: Priority page loading failed: "+A.n(p))
w=12
break
case 9:w=2
break
case 12:case 8:case 4:if(!h.$0()){w=1
break}w=14
return A.b(A.fK(r.a.f.cu.a,null,x.z),$async$vb)
case 14:if(!h.$0()){w=1
break}r.a.toString
j=new A.ys()
$.zD()
j.jX(0)
o=r.ay
if(o==null)o=r.a.r
n=r.GU(i,o)
w=15
return A.b(i.c4s(r.w,new B.crB(h,j),n),$async$vb)
case 15:if(!h.$0()){w=1
break}h=i.Q
h===$&&A.f()
w=D.c.cG(h,new B.crC())?16:17
break
case 16:w=18
return A.b(r.Ik(!0),$async$vb)
case 18:case 17:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$vb,v)},
aFF(){if(this.a.f.k4!=null)A.I6(new B.crG(this),x.H)},
p(){var w,v=this
v.gkr().W(0,B.crr(v))
$.ym.gtf().W(0,v.gaG1())
$.dze.H(0,v)
w=v.a.c.F3()
w.b.H(0,v.gai0())
w.RF()
v.bP3(!0)
w=v.gahk()
w.y=!0
w.ey()
w=v.bN
if(w!=null){w.x.el$.H(0,w)
w.acm()}w=v.a1
if(w!=null)w.a=null
w=v.bb
if(w!=null)w.a=null
w=v.f
w===$&&A.f()
w.p()
w=v.ge7()
w.a1$=$.aD()
w.Y$=0
v.b6_()},
bEk(){return B.jT(this,!1)},
bDV(){var w=this
B.dTa(w)
if(w.cX)B.e7e(w)
w.a.toString
B.jT(w,!1)},
bRl(){this.a.toString
return},
bjd(){var w=this.fr
if(w!=null){w=w.b
if(w!=null)w.T(0)}this.fx=this.fr=null},
bDm(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a0 instanceof B.wb){for(w=d.y1,w=A.dc(w,w.r,A.N(w).c),v=w.$ti.c;w.t();){u=w.d;(u==null?v.a(u):u).$1(a0)}w=a0.a
v=w.Q
v===$&&A.f()
t=v.length
v=d.x
if(v!=null&&t<v.a.length){v=d.p2
D.c.a6(v.c)
v.d=0
d.id.aVi(t)
d.k1.aVi(t)}v=d.z=!0
for(s=a0.b,r=A.N(s),q=new A.bt(s,r.i("bt<1,2>")).gS(0),p=d.p2,o=d.p3,n=d.k1,m=d.id;q.t();){l=q.d
k=l.a
m.Tf(k)
n.Tf(k)
j=l.b
i=j instanceof B.Y1&&!j.b
m.aTD(k,i?j.a:null)
n.aTD(k,i?j.a:null)
h=d.gGK()
g=h.gahj()
g.c.H(0,k)
g.d.H(0,k)
g=h.e
if((g==null?null:g.gc_())===k){h.d=h.e=null
h.c=D.a3}h=d.p4
if(h!=null)h.Ez(k)
p.Ez(k)
o.c3l(k)}q=d.x1
if(q!=null&&d.x2!=null){q=q.a.a
p=d.x2.a.a
f=Math.min(q,p)
e=Math.max(q,p)
if(!(e>w.Q.length)?new A.bs(s,r.i("bs<1>")).aO(0,new B.crJ(f,e)):v)B.csd(d,!1)}B.jT(d,!1)}else if(a0 instanceof B.Pq)d.Ik(!0)},
Ik(d){return this.bCD(d)},
bCD(d){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o,n,m,l
var $async$Ik=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:l={}
l.a=d
s=t.CW
if(s.a){w=1
break}r=s.a=!0
q=t.w
p=t.cy
o=t.a.c
n=!1
if(d)if(q!=null){n=q.Q
n===$&&A.f()
n=n.length!==0}w=n?3:4
break
case 3:w=!t.aEa()&&!t.gaDU()?5:6
break
case 5:m=s.b
w=7
return A.b((m==null?s.b=new A.bC(new A.aT($.b9,x.D),x.h):m).a,$async$Ik)
case 7:case 6:if(t.c!=null?q!==t.w:r){w=1
break}if(t.gaDU())l.a=!1
case 4:A.I6(new B.crF(l,t,q,p,o.b),x.P)
case 1:return A.j(u,v)}})
return A.k($async$Ik,v)},
aEa(){var w,v=this,u=v.w
if(u==null)return!1
w=v.ay
w=v.id.c.h(0,v.GU(u,w==null?v.a.r:w))
w=(w==null?null:w.e)===!1
if(!w)v.a.toString
return w},
gaDU(){var w,v=this,u=v.w,t=!0
if(B.eAI(v))if(u!=null){t=u.Q
t===$&&A.f()
t=t.length===0}if(t)return!1
t=v.ay
w=v.GU(u,t==null?v.a.r:t)
t=u.Q
t===$&&A.f()
if(!t[w-1].giS()){t=v.CW.d.h(0,w)
t=(t==null?null:t.a>=3)===!0}else t=!1
return t},
ayL(){var w=this.CW
if(w.b==null||!this.aEa())return
w.aP1()},
A(d){var w,v,u,t=this,s=null,r=t.a.c.F3(),q=r.d
if(q!=null){w=t.a
v=w.f
u=v.ap
if(u==null)u=B.eQ_()
return A.r(s,u.$4(d,q,r.e,w.c),D.h,v.b,s,s,s,s,s,s,s,s,s,s)}if(t.w==null){q=t.a.f
w=q.ae
w=w==null?s:w.$3(d,r.r,r.w)
return A.r(s,w,D.h,q.b,s,s,s,s,s,s,s,s,s,s)}q=t.a.f
return A.r(s,new B.aai(B.eAr(t),new B.cs3(t),C.BF,new B.acX(new B.cs4(t),t.p1,s,x.p6),s),D.h,q.b,s,s,s,s,s,s,s,s,s,s)},
bgk(d,e){var w,v,u,t,s,r,q,p,o,n=this,m=n.Y
if(B.dQ8(m))return D.N
w=n.x
w.toString
v=B.B2(d,e,0)
u=-m.a
w=w.b
t=w.a+m.c
s=-m.b
r=w.b+m.d
if(n.eA!=null)n.a.toString
w=v.c
q=v.a
if(t-u<=w-q)p=(u+t-q-w)/2
else if(q<u)p=u-q
else p=w>t?t-w:0
w=v.d
q=v.b
if(r-s<=w-q)o=(s+r-q-w)/2
else if(q<s)o=s-q
else o=w>r?r-w:0
return new A.v(p,o)},
adP(d,e,f){var w,v=this.as
v.toString
this.av3(v,d.a[0],e)
w=this.bgk(d,f)
if(w.u(0,D.N))return d
v=new A.cX(new Float64Array(16))
v.bR(d)
v.dR(-w.a,-w.b,0,1)
return v},
adO(d,e){return this.adP(d,null,e)},
bRw(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this
if(d.b<=0)return
w=k.cy
v=k.bsf()
u=k.as
if(u==null)u=D.b_
t=k.x
s=k.at
s===$&&A.f()
r=new B.aak(u,t,s.a,s.c,s.d)
if(k.ch){u=k.ge7().a
s=k.as
s.toString
q=B.B2(u,s,0)}else q=D.cz
p=k.as
u=J.A(p,d)
o=!u
k.as=d
if(o)k.z=!0
n=k.bJq()
if(k.cH!=null){t=t==null?null:t.a.length
s=k.x
t=t!=(s==null?null:s.a.length)}else t=!1
if(t){t=k.f
t===$&&A.f()
t.aX(0)
k.cH=null}k.aiI()
k.go=k.b_.art(k.at)
t=k.at
s=k.ge7()
k.YC(d,Math.max(t.a,s.a.a[0]))
t=k.x
m=k.at
l=new B.aak(d,t,m.a,m.c,m.d)
m=new B.crN(k,o,d,p)
if(!k.ch&&t!=null){k.ch=!0
s.aVV(new B.crO(k,d))
A.I6(new B.crP(k,w,m),x.P)}else if(n&&u)s.aVV(new B.crQ(k,r,l,q,v))
else if(n||o)A.I6(new B.crR(k,w,r,l,q,v,n,o,m),x.P)
else if(v!=null&&k.ax!==v)k.ajC(v)},
axN(d){var w=this.x
if(d!=null)if(w!=null)this.a.toString
return},
ak3(){var w=this.fy,v=w.gaB()
if((v==null?null:v.gc2b())===!0){w=w.gaB()
if(w!=null)w.b0X()}},
bK7(){var w,v,u,t,s,r=this,q=r.ay
if(q!=null)return q
w=null
try{u=r.a
t=u.r
w=t}catch(s){v=A.a0(s)
A.GN().$1("PdfViewer: Initial page calculation failed: "+A.n(v))
w=r.a.r}u=r.w
u.toString
return r.ay=r.GU(u,w)},
GU(d,e){var w=d.Q
w===$&&A.f()
w=w.length
return w===0?e:D.m.U(e,1,w)},
br8(d,e,f){var w,v,u,t,s,r,q,p
for(w=[d,d-1,d+1],v=w.length,u=e.a,t=f.a,s=f.b,r=0;r<v;++r){q=w[r]
if(q>=1&&q<=u.length){p=this.bCR(new A.v(t,s),e,q)
if(p!=null)return p.a}}return null},
bxn(d,e,f){var w,v,u,t,s=null,r=this.w
if(r==null)w=s
else{r=r.Q
r===$&&A.f()
w=r}if(w==null)return s
r=d.a
if(e>=r.length)return s
v=r[e]
if(v.k(0,f)){u=w[e]
r=v.a
t=v.b
return new B.azF(u,B.brE(f.al(0,new A.v(r,t)),u,new A.ao(v.c-r,v.d-t)))}else return s},
bCR(d,e,f){var w,v,u,t,s=1/this.ge7().a.a[0]
for(w=d,v=D.N,u=0;u<500;++u){t=this.bxn(e,f,w)
if(t!=null)return new A.aQ9(t,v)
v=new A.v(v.a+s,v.b+0)
w=new A.v(w.a+s,w.b+0)}return null},
aij(){var w=this,v=w.b1
if(v!=null)v.T(0)
w.b1=null
w.bJ=!0
v=w.cu
if(v!=null)v.T(0)
w.a.toString
w.cX=!1},
bIs(){var w,v,u=this
B.aOt(u)
B.ajd(u,!1)
w=u.f
w===$&&A.f()
v=w.r
if(v!=null&&v.a!=null)w.aX(0)
u.cH=null
w=u.b1
if(w!=null)w.T(0)
u.b1=null
u.bJ=!1
w=u.cu
if(w!=null)w.T(0)
u.cu=null
u.cX=!1
w=u.fY
if(w!=null)w.T(0)
u.fY=null
w=u.a7e
if(w!=null)w.T(0)
u.a7e=null},
ak2(){var w=this,v=w.b1
if(v!=null)v.T(0)
if(w.c==null)return
w.b1=A.cA(D.cM,new B.crM(w))},
ajC(d){var w=this,v=w.ax
if(v!==d){w.ax=d
if(w.a.f.R8!=null)A.I6(new B.crL(w),x.H)}},
bgl(d,e,f){var w,v,u,t,s,r,q,p
if(f){w=d.c
v=e.a
if(w<=v||d.a>=e.c)return 0
u=d.a
v=u<v?v:u
t=e.c
return D.l.U(((w>t?t:w)-v)/(w-u),0,1)}else{s=d.d
r=e.b
if(s<=r||d.b>=e.d)return 0
q=d.b
r=q<r?r:q
p=e.d
return D.l.U(((s>p?p:s)-r)/(s-q),0,1)}},
bsf(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this
if(a5.x==null||a5.as==null)return null
a5.a.toString
w=a5.ge7().a
v=a5.as
v.toString
u=B.B2(w,v,0)
t=a5.x
v=t.b
w=v.a
v=v.b
s=w>v
r=a5.Q
q=A.H(x.S,x.i)
for(p=a5.y.c3k(u,s),o=p.length,n=t.a,m=0;m<p.length;p.length===o||(0,A.I)(p),++m){l=p[m]
k=a5.bgl(n[l],u,s)
if(k>0)q.m(0,l+1,k)}if(q.a===0){w=a5.ax
return w==null?1:w}j=a5.ax
p=q.$ti
o=p.i("bt<1,2>")
i=o.i("eL<J.E,o>")
h=A.G(new A.eL(new A.S(new A.bt(q,o),new B.crw(),o.i("S<J.E>")),new B.crx(),i),i.i("J.E"))
if(a5.dx){if(h.length<2&&r)a5.dx=!1}else if(h.length>=3||!r)a5.dx=!0
g=q.h(0,a5.P)
if((g==null?0:g)>=0.5)return a5.P
if(a5.P!=null){i=a5.f
i===$&&A.f()
i=i.r
i=!(i!=null&&i.a!=null)}else i=!1
if(i)a5.P=null
if(a5.dx){f=s?u.a:u.b
w=s?w:v
e=w-(s?u.c-u.a:u.d-u.b)
d=e>0?D.l.U(f/e,0,1):0
return D.m.U(D.l.eL(d*n.length)+1,1,n.length)}if(j!=null){a0=q.h(0,j)
if((a0==null?0:a0)>=1){if(D.c.k(h,1)&&j!==1)return 1
if(D.c.k(h,n.length)&&j!==n.length)return n.length
return j}a1=new A.bs(q,p.i("bs<1>")).gN(0)
for(w=new A.bt(q,o).gS(0),a2=0;w.t();){a3=w.d
a4=a3.b
if(!(a4>a2))v=a4===a2&&Math.abs(j-a3.a)<Math.abs(j-a1)
else v=!0
if(v){a1=a3.a
a2=a4}}return a1}return new A.bt(q,o).j9(0,new B.cry()).a},
bz2(d,e){var w,v,u,t=d.length
if(t<=1)return!0
for(--t,w=0;w<t;){v=d[w];++w
u=d[w]
if(e){if(u.a<v.c-1)return!1}else if(u.b<v.d-1)return!1}return!0},
bJq(){var w,v,u,t,s,r=this,q=null,p=r.w
if(p==null){r.y=r.x=null
return!1}if(!r.z&&r.x!=null)return!1
w=r.a.f
p=p.Q
p===$&&A.f()
v=r.as
if(v==null)v=D.b_
u=w.c.aj(new B.btp(p,v,!1))
r.z=!1
p=r.x
p=p==null?q:p.b
w=u.b
v=!1
if(J.A(p,w)){p=r.x
t=p==null
s=t?q:p.c
if(s===u.c){s=t?q:p.d
if(s===u.d){p=t?q:p.e
if(p===u.e){p=r.y
p=(p==null?q:p.aoU(0,u.a))===!0}else p=v}else p=v}else p=v}else p=v
if(p)return!1
r.x=u
p=u.a
v=x.mW
v=new B.brY(A.fH(p,v),A.H(v,x.f4))
v.b7q(p)
r.y=v
r.eo=null
r.eB=!1
r.Q=r.bz2(p,w.a>w.b)
return!0},
aiI(){var w,v,u,t,s=this,r=s.ax
if(r==null)r=s.P
w=s.bb
w.toString
v=s.as
if(v==null)v=D.b_
u=s.x
t=B.e7h(s)
s.a.toString
s.at=w.bVA(null,u,t,r,v)},
aBl(d,e,f){var w,v,u,t,s
if(f){for(w=this.go,v=w.length,u=0;u<v;++u){t=w[u]
if(t>d&&!(Math.abs(t-d)<0.01))return t}w=D.c.gam(w)
return w}else{for(w=this.go,s=w.length-1;s>=0;--s){t=w[s]
if(t<d&&!(Math.abs(t-d)<0.01))return t}w=D.c.gN(w)
return w}},
av3(d,e,f){var w,v,u,t,s,r,q,p,o,n=this
n.a.toString
if(B.dQ8(D.W)){n.Y=D.W
return}w=D.W.aSy(n.x.b)
v=w.a*e
u=w.b*e
t=d.a
s=v<t?(t-v)/e:0
t=d.b
r=u<t?(t-u)/e:0
q=f==null?null:f
p=n.aKz(s,q)
o=n.aKA(r,q)
n.Y=D.W.ag(0,new A.O(p.a,o.a,p.b,o.b))},
YC(d,e){return this.av3(d,e,null)},
aKz(d,e){var w
A:{if(C.doi===e||C.amL===e||C.dom===e||C.amJ===e){w=0
break A}if(C.dok===e||C.amM===e||C.doo===e||C.amK===e){w=1
break A}w=0.5
break A}return new A.Y(d*w,d*(1-w))},
aKA(d,e){var w
A:{if(C.Rz===e||C.amL===e||C.dol===e||C.amM===e){w=0
break A}if(C.H0===e||C.amJ===e||C.doj===e||C.amK===e){w=1
break A}w=0.5
break A}return new A.Y(d*w,d*(1-w))},
bfo(d){var w,v,u=this,t=d.gav(),s=x.p,r=A.a([],s),q=A.a([],s),p=B.e7j(u)
u.a.toString
for(s=J.aj(u.y.KN(p));s.t();){w=s.gC(s)
v=u.x.a[w]
u.w.Q===$&&A.f()
if(B.aOq(u,v,t)!=null)u.a.toString}s=A.G(r,x.l9)
D.c.v(s,q)
return s},
bfp(b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=null,b0=b1.gav()
A.eC(b1,C.f34,x.kz)
w=x.p
v=A.a([],w)
u=a8.ge7().a
t=a8.as
t.toString
s=B.B2(u,t,0)
for(u=J.aj(a8.y.KN(s)),t=x.O,r=a8.p3;u.t();){q=u.gC(u)
p=a8.x.a[q]
o=a8.w.Q
o===$&&A.f()
n=o[q]
m=B.aOq(a8,p,b0)
if(m==null||m.a>=m.c||m.b>=m.d)continue
l=A.a([],w)
k=B.ajb(a8,n.gc_(),!0,a9)
if(k!=null&&k.b.length!==0&&k.c.length!==0)for(q=J.aj(r.c49(0,k)),o=-m.a,j=-m.b,i=p.a,h=p.c-i,g=p.b,f=p.d-g,e=0;q.t();){d=q.gC(q)
a0=B.Y2(d.a,n,new A.ao(h,f))
a1=B.aOq(a8,new A.af(a0.a+i,a0.b+g,a0.c+i,a0.d+g),b0)
if(a1==null||a1.a>=a1.c||a1.b>=a1.d)continue
a0=n.gc_()
a2=a1.a
a3=a1.b
a4=a1.c
a5=a1.d
a6=d.c
a7=a8.bPU(d.b)
l.push(A.dRA(new A.u7(a9,new A.li(new A.t7(a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,!0,!0,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a6,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a7,new A.xW(e,a9),a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,D.a7,a9,a9,a9,a9),!1,!1,a9,!1,!1,D.kS,a9),a9,!1,a9,a9,a9,!1,a9,a9,a9,!0,a9,a9),new A.z("#__pageTextSemantics__:"+a0+":"+e,t),new A.af(a2+o,a3+j,a4+o,a5+j)));++e}a8.a.toString
if(l.length===0)continue
q=n.gc_()
o=n.gc_()
j=n.gc_()
v.push(A.dRA(new A.li(new A.t7(a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,"Page "+o,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,new A.xW(j,a9),a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,D.a7,a9,a9,a9,a9),!0,!0,a9,!1,!1,new A.aN(D.V,a9,D.c0,D.v,l,a9),a9),new A.z("#__pageSemantics__:"+q,t),m))}return v},
bPU(d){var w
A:{if(C.H2===d){w=D.dS
break A}if(C.mD===d||C.zu===d||C.H3===d){w=D.bE
break A}w=null}return w},
aG0(){var w,v=this
B.dT9(v,!0,!0)
w=v.ry
if(w!=null)w.T(0)
v.ry=A.cA(D.cM,new B.crK(v))},
aBY(){var w=this.cO
if(w==null||w.e==null)return null
return A.aw_(w,!0,!1)},
a2i(){var w=this.aBY()
if(w!=null)w.fP()},
a2h(d,e,f){var w=this
w.bG=e
if(w.bf!==f){w.bf=f
B.jT(w,!1)}},
bEY(d){var w,v,u=B.a1I(this,d)
if(u!=null){w=this.x1
if(w!=null){v=this.x2
w=v!=null&&w.as2(0,u)&&u.as2(0,v)}else w=!1
if(w)return C.amN
return C.amO}return C.amP},
a0N(d,e){var w,v,u,t=this
if(t.buY(d,e))return
w=B.LQ(t,d)
w.toString
v=t.bEY(w)
t.a2i()
t.a.toString
switch(e.a){case 0:B.csd(t,!0)
break
case 2:u=v===C.amO
if(u)t.gV4()
if(u)t.Xj(w,t.bf)
else B.e7u(t,w,v)
break
case 3:B.e7u(t,w,v)
break}},
buY(d,e){var w,v,u,t,s
for(w=new A.o8(this.bn.aSh(d).a()),v=d.a,u=d.b;w.t();){t=w.b
s=t.b
t=t.a
if(s.ccA(new B.btg(e,new A.v(v-t.a,u-t.b))))return!0}return!1},
bAS(d){var w,v,u,t,s,r,q,p,o=this,n=o.x1,m=o.x2
if(n==null||m==null)return null
w=n.a
v=w.a<m.a.a
u=v?n:m
t=v?m:n
v=u.a
s=v.a
r=t.a
q=r.a
if(s===q&&s===d)return w.Fv(n.b,m.b)
if(s===d)return new B.pC(v,u.b,v.c.length)
if(q===d)return new B.pC(r,0,t.b+1)
if(s<d&&d<q){p=B.ajb(o,d,!0,new B.crE(o))
if(p==null)return null
return new B.pC(p,0,p.b.length)}return null},
a4v(d,e,f){return this.bSK(d,e,f)},
bSK(a0,a1,a2){var w=0,v=A.l(x.fv),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$a4v=A.h(function(a3,a4){if(a3===1){s.push(a4)
w=t}for(;;)switch(w){case 0:f={}
e=q.w
d=q.cy
if(e==null){u=C.Bd
w=1
break}i=a0.a
h=i.a<a1.a.a
p=h?a0:a1
o=h?a1:a0
f.a=!1
n=!0
m=new B.crS(f,o,e,p)
g=q.y1
g.E(0,m)
l=new B.crU(f,q,d,o,e)
t=3
w=p.a.a===o.a.a?6:8
break
case 6:a2.$1(i.Fv(a0.b,a1.b))
w=7
break
case 8:a2.$1(p.a.Fv(p.b,p.a.c.length-1))
k=p.a.a+1
case 9:if(!(k<o.a.a)){w=11
break}if(!l.$0()){u=C.Bd
r=[1]
w=4
break}w=12
return A.b(B.aOr(q,k,!0,null),$async$a4v)
case 12:j=a4
if(!l.$0()){u=C.Bd
r=[1]
w=4
break}if(j==null){n=!1
w=10
break}if(j.b.length===0){w=10
break}a2.$1(j.Fv(0,j.c.length-1))
case 10:++k
w=9
break
case 11:a2.$1(o.a.Fv(0,o.b))
case 7:if(!l.$0()){u=C.Bd
r=[1]
w=4
break}i=n?C.azR:C.fmM
u=i
r=[1]
w=4
break
r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
g.H(0,m)
w=r.pop()
break
case 5:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$a4v,v)},
X0(){var w=0,v=A.l(x.N),u,t=this,s,r,q,p,o,n,m
var $async$X0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:B.dT9(t,!0,!0)
s=t.x1
r=t.x2
if(s==null||r==null){u=""
w=1
break}q=t.xr
if(q!=null&&q.a.u(0,s)&&q.b.u(0,r)){u=q.c
w=1
break}p=t.cy
o=A.a([],x.s)
w=3
return A.b(t.a4v(s,r,new B.cs5(o)),$async$X0)
case 3:n=e
if(n===C.Bd){u=""
w=1
break}m=D.c.hO(o)
if(n===C.azR&&p===t.cy&&s.u(0,t.x1)&&r.u(0,t.x2))t.xr=new A.aQo(s,r,m)
u=m
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$X0,v)},
gV4(){this.a.toString
return!0},
FE(){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o,n,m
var $async$FE=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:m=t.w.Q
m===$&&A.f()
if(m.length===0||t.x==null){w=1
break}r=1
case 3:m=t.w.Q
m===$&&A.f()
if(!(r<=m.length)){s=null
w=4
break}w=6
return A.b(B.aOr(t,r,!1,null),$async$FE)
case 6:q=e
if(q==null||q.b.length===0){w=5
break}s=q
w=4
break
case 5:++r
w=3
break
case 4:m=t.w.Q
m===$&&A.f()
r=m.length
case 7:if(!(r>=1)){p=null
w=8
break}w=10
return A.b(B.aOr(t,r,!1,null),$async$FE)
case 10:q=e
if(q==null||q.b.length===0){w=9
break}p=q
w=8
break
case 9:--r
w=7
break
case 8:if(s!=null&&p!=null){m=D.c.gN(s.c).gbl()
o=t.w.Q
o===$&&A.f()
n=s.a-1
t.x1=B.a1I(t,B.e2O(m,o[n],t.x.a[n]))
n=D.c.gam(p.c).gbl()
o=t.w.Q
o===$&&A.f()
m=p.a-1
t.x2=B.a1I(t,B.e2O(n,o[m],t.x.a[m]))}else t.x1=t.x2=null
t.ba=t.aa=t.ae=null
t.ao=C.l0
t.aC=!0
B.LR(t,!0)
case 1:return A.j(u,v)}})
return A.k($async$FE,v)},
Xj(d,e){return this.aZB(d,e)},
aZB(d,a0){var w=0,v=A.l(x.H),u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$Xj=A.h(function(a1,a2){if(a1===1)return A.i(a2,v)
for(;;)switch(w){case 0:t=u.y.amk(d),s=t.length,r=d.a,q=d.b,p=0
case 2:if(!(p<t.length)){w=4
break}o=t[p]
n=u.x.a[o]
if(!n.k(0,d)){w=3
break}w=5
return A.b(B.aOr(u,o+1,!1,null),$async$Xj)
case 5:m=a2
if(m==null||m.b.length===0){w=3
break}l=u.w.Q
l===$&&A.f()
k=l[o]
l=n.a
j=n.b
i=n.c-l
h=n.d-j
g=B.brE(new A.v(r+-l,q+-j),k,new A.ao(i,h))
f=A.OL(m.d,new B.cs6(g))
if(f==null){w=3
break}t=f.b
h=B.Y2(f.d,k,new A.ao(i,h))
e=new A.af(h.a+l,h.b+j,h.c+l,h.d+j)
u.x1=new B.IX(m,t)
u.x2=new B.IX(m,t+f.c-1)
t=m.arB(t)
t=t==null?null:t.f
if(t==null)t=C.mD
u.aa=new B.ne(e,t,C.vP,m,u.x1.b)
s=u.x2.b
u.ae=new B.ne(e,t,C.RB,m,s)
t=u.ge7().a.a
s=t[12]
r=t[0]
u.y2=new A.v(s/r,t[13]/r)
w=4
break
case 3:t.length===s||(0,A.I)(t),++p
w=2
break
case 4:u.ap=C.l0
u.ao=C.i_
u.aC=!1
u.aT=a0
u.ba=null
u.aK=!0
u.aG0()
B.jT(u,!1)
return A.j(null,v)}})
return A.k($async$Xj,v)},
OU(){var w=0,v=A.l(x.y),u,t=this,s,r,q
var $async$OU=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:q=t.w
if(q!=null){s=q.z
s=(s==null?null:(s.a&16)!==0)===!1}else s=!0
if(s){u=!1
w=1
break}w=3
return A.b(t.X0(),$async$OU)
case 3:r=e
if(t.c==null||q!==t.w||r.length===0){u=!1
w=1
break}b.G.window.navigator.clipboard.writeText(r)
u=!0
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$OU,v)},
a5T(){var w=0,v=A.l(x.y),u,t=this,s,r,q
var $async$a5T=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=t.x1
r=t.x2
w=3
return A.b(t.OU(),$async$a5T)
case 3:q=e
if(q&&t.c!=null&&J.A(s,t.x1)&&J.A(r,t.x2))B.csd(t,!0)
u=q
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$a5T,v)},
aU3(d,e){var w,v
if(e==null)return null
w=x.gx.a(d.gav())
if(w==null)return null
v=B.cqO(this,B.dT2(this,e))
if(v==null)return null
return w.fe(v)},
c5A(d,e){var w=d.gav()
return B.LQ(this,A.dR(w.bP(0,null),e))}}
B.ap6.prototype={
bg(){this.bU()
this.bT()
this.fU()},
p(){var w=this,v=w.bQ$
if(v!=null)v.W(0,w.gfL())
w.bQ$=null
w.a5()}}
B.btS.prototype={}
B.btT.prototype={
u(d,e){var w,v,u,t=this
if(e==null)return!1
if(t===e)return!0
w=!1
if(e.y1==t.y1)if(e.xr===t.xr)if(e.b.u(0,t.b))if(e.c.u(0,t.c))if(e.f===t.f)if(e.at===t.at)if(J.A(e.ch,t.ch))if(J.A(e.CW,t.CW))if(C.tC.u(0,C.tC))if(e.k1===t.k1)if(J.A(e.k4,t.k4))if(J.A(e.ok,t.ok))if(J.A(e.R8,t.R8))if(J.A(e.RG,t.RG))if(e.rx===t.rx)if(e.x2===t.x2)if(e.y2===t.y2)if(e.bw===t.bw)if(J.A(e.ae,t.ae))if(J.A(e.ap,t.ap)){v=e.aC
u=t.aC
if(v==null?u==null:v===u)if(C.BF.u(0,C.BF))if(e.cu.u(0,t.cu))w=J.A(e.Y,t.Y)}return w},
gG(d6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1=this,d2=null,d3=J.aL(d1.y1),d4=D.m.gG(d1.xr),d5=d1.b
d5=d5.gG(d5)
w=d1.c.gG(0)
v=D.cy.gG(d2)
u=A.h_(d1.f)
t=D.cy.gG(d2)
s=A.h_(C.vO)
r=D.cy.gG(d2)
q=A.h_(C.Rz)
p=D.cy.gG(d2)
o=A.h_(C.H0)
n=D.l.gG(d1.at)
m=D.cy.gG(d2)
l=J.aL(d1.ch)
k=J.aL(d1.CW)
j=C.tC.gG(0)
i=D.cy.gG(d2)
h=D.cy.gG(d2)
g=D.m.gG(1)
f=D.cy.gG(d2)
e=D.cy.gG(d2)
d=D.cy.gG(d2)
a0=D.cy.gG(d2)
a1=D.l.gG(d1.k1)
a2=D.cy.gG(d2)
a3=D.cy.gG(d2)
a4=J.aL(d1.k4)
a5=J.aL(d1.ok)
a6=D.cy.gG(d2)
a7=D.cy.gG(d2)
a8=D.cy.gG(d2)
a9=D.cy.gG(d2)
b0=J.aL(d1.R8)
b1=J.aL(d1.RG)
b2=D.l.gG(d1.rx)
b3=D.m.gG(1)
b4=D.m.gG(d1.x2)
b5=D.l.gG(d1.y2)
b6=D.l.gG(d1.bw)
b7=D.cy.gG(d2)
b8=D.cy.gG(d2)
b9=D.cy.gG(d2)
c0=J.aL(d1.ae)
c1=J.aL(d1.ap)
c2=D.cy.gG(d2)
c3=J.aL(d1.aC)
c4=D.cy.gG(d2)
c5=D.cy.gG(d2)
c6=D.cy.gG(d2)
c7=D.cy.gG(d2)
c8=D.cy.gG(d2)
c9=C.BF.gG(0)
d0=d1.cu.gG(0)
return(d3^d4^519018^d5^w^v^u^t^s^r^519018^q^p^o^n^m^218159^l^k^j^i^519018^519018^h^g^f^e^d^a0^a1^a2^a3^a4^a5^a6^a7^a8^a9^b0^b1^b2^b3^218159^519018^b4^b5^b6^b7^b8^b9^c0^c1^c2^c3^c4^c5^c6^c7^c8^c9^d0^218159^D.cy.gG(d2)^D.cy.gG(d2)^A.h_(A.ax(C.aMO))^J.aL(d1.Y)^A.h_(A.ax(C.aMP)))>>>0}}
B.aah.prototype={}
B.Pu.prototype={
R(){return"PdfViewerPart."+this.b}}
B.Pv.prototype={
R(){return"PdfViewerTextSelectionAnchorHandleState."+this.b}}
B.B4.prototype={
u(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof B.B4},
gG(d){var w=null
return D.cy.gG(w)^D.m.gG(72)^D.cy.gG(w)^D.cy.gG(w)^D.cy.gG(w)^D.m.gG(262144)^D.cy.gG(w)^D.cy.gG(w)^D.m.gG(1e5)}}
B.qM.prototype={
R(){return"PdfPageAnchor."+this.b}}
B.aaj.prototype={
u(d,e){if(e==null)return!1
if(this===e)return!0
return!0},
gG(d){return 218159^D.cy.gG(null)^D.cy.gG(null)}}
B.Y5.prototype={
R(){return"PdfViewerGeneralTapType."+this.b}}
B.azL.prototype={
u(d,e){var w,v,u=this
if(e==null)return!1
if(u===e)return!0
w=!1
if(e instanceof B.azL){v=e.a
if(v.a===u.a.a){v=e.e
if(v.a===u.e.a)w=e.f.a===u.f.a}}return w},
gG(d){var w=D.m.gG(this.a.a),v=D.m.gG(this.e.a),u=D.m.gG(this.f.a)
return w^519018^v^u^218159^218159}}
B.btU.prototype={}
B.azM.prototype={
u(d,e){if(e==null)return!1
return e instanceof B.azM},
gG(d){return A.h_(A.ax(this))}}
B.crv.prototype={
c7e(d,e,f){var w,v,u,t,s=this.a
if(s==null||!s.gmB())return
w=s.a.ge7().a
v=new A.cX(new Float64Array(16))
v.bR(w)
v.dR(e.a,e.b,0,1)
w=s.a
w.toString
w=B.za(w,v,null,!0)
u=s.a.ge7()
t=s.a
t.toString
u.cd(0,B.za(u.ax,B.za(t,w,null,!0),null,!1))},
aWM(d,e,f,g){var w,v,u=this.a
if(u==null||!u.gmB())return
w=u.a.ge7().a.a[0]
v=D.l.U(w*e,g.a,g.b)
if(Math.abs(v-w)<0.0001)return
u.ab2(D.Z,f,v)}}
B.btW.prototype={}
B.aak.prototype={
u(d,e){var w,v=this
if(e==null)return!1
if(v!==e)w=e instanceof B.aak&&v.a.u(0,e.a)&&J.A(v.b,e.b)&&v.c===e.c&&v.d===e.d&&v.e==e.e
else w=!0
return w},
gG(d){var w=this
return A.aP(w.a,w.b,w.c,w.d,w.e,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.aal.prototype={
u(d,e){var w
if(e==null)return!1
if(this!==e){w=!1
if(e instanceof B.aal)if(this.a===e.a)w=this.d===e.d}else w=!0
return w},
gG(d){return A.aP(this.a,0.1,!0,this.d,null,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.btV.prototype={
bVA(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n=null,m=e==null
if(!m){w=e.b
v=h.a/(w.a+0)
u=h.b/(w.b+0)
t=Math.max(v,u)
w=e.d
if(w===C.do3||w===C.do2)t=e.gaQC()===D.B?v:u}else t=1
if(g!=null&&g>=1&&g<=e.a.length){s=e.b0I(g)
r=s>=0?e.gb0H()[s]:e.a[g-1]
q=f*2
p=Math.min(h.a/(r.c-r.a+0+q),h.b/(r.d-r.b+0+q))
if(p<=0)p=n}else p=n
m=m?n:e.d
switch((m==null?C.zt:m).a){case 1:case 2:o=t
break
case 0:m=p==null?t:p
o=Math.min(m,t)
break
case 3:o=p==null?t:Math.min(t,p)
break
default:o=n}m=this.b
return new B.btS(Math.min(A.mh(o),m),m,t,p)},
aUc(d,a0,a1,a2,a3,a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=this.a
if(e==null)return
w=a4.b
if(B.eT1(a4,a3))v=a3.d
else{u=a3.c
v=a0<u||a0===a4.c?u:a0}if(a1){if(!a2&&w!=null&&B.eMM(e,w))return
if(w!=null&&d!=null){t=e.a.br8(d,w,a5)
s=t==null?f:t.a.gc_()
if(s==null)s=d
u=s-1
r=w.a[u]
q=a3.b.a[u]
u=r.a
p=r.b
o=new A.v(a5.a,a5.b).al(0,new A.v(u,p))
n=q.a
m=q.b
l=e.a
l.toString
B.cqN(l,new A.v(n+o.a/(r.c-u)*(q.c-n),m+o.b/(r.d-p)*(q.d-m)),D.Z,v)}return}u=e.a
if(v!==a0){k=v/a0
u=u.ge7().a.a
p=u[12]
u=u[0]
n=e.a.ge7().a.a
m=n[13]
n=n[0]
l=new Float64Array(3)
j=new A.dE(l)
j.ef(p/u,m/n,0)
i=A.iN()
i.dR(l[0],l[1],l[2],1)
i.mU(k,k,k,1)
u=new Float64Array(3)
p=new A.dE(u)
p.bR(j)
u[2]=-u[2]
u[1]=-u[1]
u[0]=-u[0]
p=p.oG(1/k).a
i.dR(p[0],p[1],p[2],1)
p=e.a.ge7().a
h=i.L5(p)
g=e.a.adO(h,a3.a)
e.a.ak3()
u=e.a.ge7()
p=e.a
p.toString
u.cd(0,B.za(u.ax,B.za(p,g,f,!0),f,!1))}else{u=u.ge7().a
g=e.a.adO(u,a3.a)
e.a.ak3()
u=e.a.ge7()
p=e.a
p.toString
u.cd(0,B.za(u.ax,B.za(p,g,f,!0),f,!1))}}}
B.btY.prototype={}
B.azN.prototype={
u(d,e){if(e==null)return!1
return e instanceof B.azN},
gG(d){return A.h_(A.ax(this))}}
B.btX.prototype={
art(d){var w,v=A.a([],x.u),u=d.d,t=d.c,s=d.a,r=d.b
if(u!=null&&!(Math.abs(u-t)<0.01))if(u<t){v.push(u)
w=t}else{v.push(t)
w=u}else w=t
if(w<0.0078125){v.push(1)
return v}while(w<r){v.push(w)
w*=2}if(!(Math.abs(w-r)<0.01))v.push(r)
w=D.c.gN(v)
while(w>s){w/=2
D.c.ec(v,0,w)}if(!(Math.abs(w-s)<0.01))D.c.ec(v,0,s)
return v}}
B.bu_.prototype={
aqM(){throw A.y(A.eW("PdfrxEntryFunctions.instance is not initialized. Please call pdfrxInitialize()/pdfrxFlutterInitialize() or explicitly set PdfrxEntryFunctions.instance."))},
Eu(){return this.aqM()},
aUl(d,e,f,g){return this.aqM()},
Le(d,e,f,g,h,i,j,k,l){return this.aqM()}}
B.bI5.prototype={
pX(d,e){var w=this.a
this.a=w+e},
gD(d){return this.a.length},
n(d){return this.a}}
B.aa8.prototype={
gG(d){var w,v=this,u=v.b
if(u===$){w=A.e1(v.a)
v.b!==$&&A.ba()
v.b=w
u=w}return u},
u(d,e){var w,v,u,t
if(e==null)return!1
if(this===e)return!0
if(!(e instanceof B.aa8)||this.gG(0)!==e.gG(0))return!1
for(w=this.a,v=w.length,u=e.a,t=0;t<v;++t)if(w[t]!==u[t])return!1
return!0},
cbc(d,e,f){var w=Math.min(d,Math.min(e,f))+Math.max(d,Math.max(e,f)),v=this.a[w],u=Math.min(w,510-w),t=new B.bt5(v,w,u===0?0:Math.min(v,510-v)/u)
return(t.$1(d)<<16|t.$1(e)<<8|t.$1(f))>>>0}}
B.azy.prototype={
n(d){return"PdfDest{pageNumber: "+this.a+", command: "+this.b.n(0)+", params: "+A.n(this.c)+"}"},
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e instanceof B.azy&&e.a===w.a&&e.b===w.b&&B.aqH(e.c,w.c)},
gG(d){return(D.m.gG(this.a)^A.h_(this.b)^A.h_(this.c))>>>0}}
B.pB.prototype={
R(){return"PdfDestCommand."+this.b},
gbK(d){return this.c}}
B.rW.prototype={}
B.Pq.prototype={$iy1:1}
B.wb.prototype={$iy1:1}
B.azz.prototype={$iy1:1}
B.azC.prototype={
n(d){return"PdfException: No password supplied by PasswordProvider."},
$ibv:1}
B.azH.prototype={}
B.azD.prototype={
n(d){var w=this,v=w.d.n(0),u=w.e,t=A.a([],x.s)
if((u&1)!==0)t.push("fixed")
if((u&16)!==0)t.push("roman")
if((u&64)!==0)t.push("script")
return'PdfFontQuery(face: "'+w.a+'", weight: '+w.b+", italic: "+w.c+", charset: "+v+", pitchFamily: "+u+"=["+D.c.a3(t,",")+"])"}}
B.nV.prototype={
R(){return"PdfFontCharset."+this.b},
n(d){return this.b+"("+this.c+")"}}
B.Pr.prototype={}
B.y2.prototype={
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e instanceof B.y2&&e.a===w.a&&J.A(e.b,w.b)&&B.aqH(e.c,w.c)},
gG(d){return(D.b.gG(this.a)^J.aL(this.b)^A.h_(this.c))>>>0}}
B.fO.prototype={}
B.btt.prototype={}
B.Pt.prototype={
R(){return"PdfPageRotation."+this.b}}
B.bt2.prototype={
R(){return"PdfAnnotationRenderingMode."+this.b}}
B.E3.prototype={}
B.aae.prototype={
R(){return"PdfPageRenderPriority."+this.b}}
B.IW.prototype={
a6a(){return this.a.a6a()},
ga6B(d){var w=this.a
return w.ga6B(w)},
gm3(){return this.a.gm3()},
gde(d){var w=this.a
return w.gde(w)},
gbd(d){var w=this.a
return w.gbd(w)},
giS(){return this.a.giS()},
L1(){return this.a.L1()},
Lz(d,e,f,g,h,i,j,k,l,m,n,o){return this.a.Lz(d,e,f,g,h,i,j,k,l,m,n,o)},
$ifO:1,
$idRt:1,
gc_(){return this.b}}
B.y3.prototype={}
B.aaf.prototype={
gG(d){return D.m.gG(this.b)},
u(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof B.aaf&&e.b===this.b},
n(d){return"PdfPageStatusMoved(oldPageNumber: "+this.b+")"},
glm(d){return this.a}}
B.Y1.prototype={
gG(d){return this.b?519018:218159},
u(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof B.Y1&&e.b===this.b},
n(d){return"PdfPageStatusModified(isContentChanged: "+this.b+")"},
glm(d){return this.a}}
B.azG.prototype={
gD(d){return this.c.a},
fR(d,e){var w,v,u=this,t=new A.Y(!1,!1)
if(!u.w.u(0,t)){u.a6(0)
u.w=t}w=u.c
v=w.H(0,e)
if(v!=null){w.m(0,e,v)
w=u.f
if(w.H(0,e))w.E(0,e)}return v},
eX(d,e){var w,v,u,t,s,r,q=this,p=q.fR(0,e.gc_())
if(p!=null)return A.du(p,x.a)
w=q.d
v=w.h(0,e.gc_())
if(v!=null)return v
u=q.w
t=A.ed()
s=x.a
t.sf1(A.dQE(new B.btC(e),s).cZ(new B.btD(q,e,t,u),new B.btE(q,e,t),s))
s=e.gc_()
r=t.bj()
w.m(0,s,r)
return r},
Ez(d){var w=this,v=w.c.H(0,d)
w.f.H(0,d)
if(v!=null)w.r=w.r-B.e2M(v)
w.d.H(0,d)},
q(d){var w,v=this,u=v.f,t=v.c
for(;;){if(!((t.a>16||v.r>8388608)&&u.a!==0))break
w=u.e
if(w==null)A.aF(A.aS("No elements"))
v.Ez(w.a)}},
aI2(d,e){var w,v,u,t,s,r,q=this
for(w=d.gS(d),v=q.e,u=!1;w.t();){t=w.gC(w)
if(e.k(0,t))continue
s=v.h(0,t)
s.toString
if(s===1){v.H(0,t)
u=!0}else v.m(0,t,s-1)}for(w=e.gS(e);w.t();){t=w.gC(w)
if(d.k(0,t))continue
r=v.h(0,t)
if(r==null)r=0
v.m(0,t,r+1)
if(r===0)u=!0}if(!u)return
w=q.f
w.a6(0)
v=q.c
t=A.N(v).i("bs<1>")
w.v(0,new A.S(new A.bs(v,t),new B.btz(q),t.i("S<J.E>")))
q.q(0)},
aOU(d,e){var w,v,u,t=this
if(e){w=t.f
w=A.G(w,A.N(w).c)
v=w.length
u=0
for(;u<w.length;w.length===v||(0,A.I)(w),++u)t.Ez(w[u])
w=t.d
w.cY(w,new B.btA(t))
return}t.c.a6(0)
t.f.a6(0)
t.d.a6(0)
t.r=0},
a6(d){return this.aOU(0,!1)},
bCV(d,e){var w={},v=e.Q
v===$&&A.f()
w.a=v.length
v=e.y
new A.dX(v,v.$ti.i("dX<1>")).EJ(new B.bty(w,this),this.gzj(this))}}
B.btx.prototype={
cbr(d){var w,v=this.a
if(v==null)return
w=d.dd(0)
v.aI2(this.b,w)
this.b=w}}
B.azI.prototype={
u(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof B.azI&&e.a===this.a&&e.b===this.b},
gG(d){return D.m.gG(this.a)^D.m.gG(this.b)}}
B.y4.prototype={
aQl(d){var w=new A.ra(new Float64Array(2))
w.asH(d.a-this.a,d.b-this.b)
return w},
n(d){return"PdfOffset("+A.n(this.a)+", "+A.n(this.b)+")"},
u(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof B.y4&&e.a===this.a&&e.b===this.b},
gG(d){return D.l.gG(this.a)^D.l.gG(this.b)},
aqr(d,e,f){var w=this,v=(f.gm3().a&1)===1,u=v?f.gbd(f):f.gde(f),t=v?f.gde(f):f.gbd(f)
switch(e&3){case 0:return w
case 1:return new B.y4(w.b,u-w.a)
case 2:return new B.y4(u-w.a,t-w.b)
case 3:return new B.y4(t-w.b,w.a)}},
cax(d,e){var w=this,v=(e.gm3().a&1)===1,u=v?e.gbd(e):e.gde(e),t=v?e.gde(e):e.gbd(e)
switch(d&3){case 0:return w
case 1:return new B.y4(u-w.b,w.a)
case 2:return new B.y4(u-w.a,t-w.b)
case 3:return new B.y4(w.b,t-w.a)}}}
B.j3.prototype={
gbl(){var w=this
return new B.y4((w.a+w.c)/2,(w.b+w.d)/2)},
aPc(d,e,f){var w=this
return d>=w.a-f&&d<=w.c+f&&e>=w.d-f&&e<=w.b+f},
c_G(d){var w,v,u=this,t=d.a,s=d.b
if(u.aPc(t,s,0))return 0
w=D.l.U(t,u.a,u.c)-t
v=D.l.U(s,u.d,u.b)-s
return w*w+v*v},
aqr(d,e,f){var w=this,v=(f.gm3().a&1)===1,u=v?f.gbd(f):f.gde(f),t=v?f.gde(f):f.gbd(f)
switch(e&3){case 0:return w
case 1:return new B.j3(w.d,u-w.a,w.b,u-w.c)
case 2:return new B.j3(u-w.c,t-w.d,u-w.a,t-w.b)
case 3:return new B.j3(t-w.b,w.c,t-w.d,w.a)}},
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e instanceof B.j3&&e.a===w.a&&e.b===w.b&&e.c===w.c&&e.d===w.d},
gG(d){var w=this
return D.l.gG(w.a)^D.l.gG(w.b)^D.l.gG(w.c)^D.l.gG(w.d)},
n(d){var w=this
return"PdfRect(left: "+A.n(w.a)+", top: "+A.n(w.b)+", right: "+A.n(w.c)+", bottom: "+A.n(w.d)+")"}}
B.Ps.prototype={
u(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof B.Ps&&e.a===this.a&&B.aqH(e.b,this.b)},
gG(d){return A.aP(this.a,this.b.length,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.k1.prototype={
Mb(d){var w,v,u,t,s,r=this
if(d===r.b.length)return J.aq(r.d.a)
w=r.d
v=B.eOV(w,A.dJ2(B.eU2(),x.mq),new B.btF(),new B.qN(r,d,0,C.dot,C.ac5,C.H3))
u=w.a
t=J.P(u)
if(v>t.gD(u))return-1
if(v===t.gD(u)){if(w.gD(0)===0)return-1
s=w.gam(w)
if(d>=s.b+s.c)return-1
return v-1}if(d<t.cM(u,v).b)return v-1
return v},
arB(d){var w=this.Mb(d)
if(w<0||w>=J.aq(this.d.a))return null
return J.oc(this.d.a,w)},
a5_(d,e,f){return this.bU8(0,e,!0)},
bU8(d,e,f){var $async$a5_=A.h(function(g,h){switch(g){case 2:r=u
w=r.pop()
break
case 1:s.push(h)
w=t}for(;;)switch(w){case 0:e=e.toLowerCase()
p=q.b.toLowerCase()
o=D.b.i_(e,p)
n=new A.aTb(o.a,o.b,o.c)
case 3:if(!n.t()){w=4
break}m=n.d
l=m.a
k=l+m.c.length
if(l===k){w=3
break}w=5
u=[1]
return A.id(A.v_(new B.pC(q,l,k)),$async$a5_,v)
case 5:w=3
break
case 4:case 1:return A.id(null,0,v)
case 2:return A.id(s.at(-1),1,v)}})
var w=0,v=A.aYC($async$a5_,x.pc),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k
return A.aYS(v)},
Fv(d,e){var w=d<e,v=w?d:e,u=w?e:d
if(v<0||u>this.b.length)throw A.y(A.k2("Indices out of range: "+v+", "+u+" for fullText length "+this.b.length+"."))
return new B.pC(this,v,u+1)},
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e instanceof B.k1&&e.a===w.a&&e.b===w.b&&B.aqH(e.c,w.c)&&B.aqH(e.d,w.d)},
gG(d){var w=this
return A.aP(w.a,w.b,w.c.length,J.aq(w.d.a),D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.lE.prototype={
R(){return"PdfTextDirection."+this.b}}
B.qN.prototype={
gd1(d){var w=this.b
return D.b.Z(this.a.b,w,w+this.c)},
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e.b===w.b&&e.d.u(0,w.d)&&B.aqH(e.e,w.e)&&e.gd1(0)===w.gd1(0)},
gG(d){return D.m.gG(this.b)^this.d.gG(0)^D.b.gG(this.gd1(0))},
gD(d){return this.c}}
B.pC.prototype={
gzh(d){return B.Y3(this.a.c,this.c,this.b)},
gaRj(){var w=this.a,v=w.Mb(this.b)
if(v<0||v>=J.aq(w.d.a))return null
return J.oc(w.d.a,v)},
gaTl(){var w=this.a,v=w.Mb(this.c-1)
if(v<0||v>=J.aq(w.d.a))return null
return J.oc(w.d.a,v)},
aQM(){return new A.ja(this.c06(),x.be)},
c06(){var w=this
return function(){var v=0,u=1,t=[],s,r,q,p,o,n,m,l,k,j
return function $async$aQM(d,e,f){if(e===1){t.push(f)
v=u}for(;;)switch(v){case 0:n=w.a
m=w.b
l=n.Mb(m)
k=w.c
j=n.Mb(k-1)
n=n.d.a,s=J.cU(n),r=l
case 2:if(!(r<=j)){v=4
break}q=s.cM(n,r)
p=q.b
o=q.c
if(p+o<=m||k<=p){v=3
break}v=5
return d.b=new B.aag(q,Math.max(m-p,0),Math.min(k-p,o)),1
case 5:case 3:++r
v=2
break
case 4:return 0
case 1:return d.c=t.at(-1),3}}}},
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e instanceof B.pC&&e.a.u(0,w.a)&&e.b===w.b&&e.c===w.c},
gG(d){return this.a.gG(0)^D.m.gG(this.b)^D.m.gG(this.c)}}
B.aag.prototype={
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e instanceof B.aag&&e.a.u(0,w.a)&&e.b===w.b&&e.c===w.c},
gG(d){return this.a.gG(0)^D.m.gG(this.b)^D.m.gG(this.c)}}
B.btZ.prototype={}
B.ae5.prototype={
sD(d,e){A.aF(A.bN("Cannot modify the length of an unmodifiable list"))},
h(d,e){return this.a[e+this.b]},
m(d,e,f){return A.aF(A.bN("Cannot modify an unmodifiable list"))},
gS(d){var w=this.a,v=this.b,u=v+this.c
A.im(v,u,w.length,null,null)
w=A.c3(w,v,u,A.a3(w).c)
return new A.bi(w,w.gD(0),w.$ti.i("bi<at.E>"))},
gD(d){return this.c}}
var z=a.updateTypes(["~()","C(kg)","a9<~>()","bH(a7V)","C(fO)","~(a1D)","C(Po)","~(y1)","~(c)","~(y7)","a9<zP>()","V(D,fO,B3,V)","y2(@)","~(mB)","C(mI)","Kr()","R6()","o(kg)","~(L<y2>,o)","Op(D,cd<V>,cd<V>)","~(rW?)","~(qL,C)","Lt(D,o,o?)","cV(D,Q,dw?,qL)","hU(D)","a9<~>(L<+fim,inicio,linha,trecho(o,o,o,c)>)","~(o,o,o,c)","QO(D)","Rm(D)","Ri(D)","ZW(D)","a__(D)","QN(D)","o(kg,kg)","C(I9)","~(I9)","c(kg)","mI()","o(aV<o,mI>,aV<o,mI>)","a9<HF?>()","a9<L<mI>>(oi)","Rn(D)","E2(qL)","IU()","a9<IV?>()","a9<Pr?>()","o(o,hv)","~(y8)","U<fO,o>()","LP(@)","j3(@)","~(yl)","~(Er)","~(t2)","~(y9)","~(y6)","aV<o,fO>(fO)","C(o,+autoDetect,links,page(C,L<e2L>,fO))","C(o,e72)","Qf(D,hs(hs))","hs(hs)","C(+index,pageNumber,text(a_i,o,C3<k1>))","C(k1,L<+bounds,direction,text(j3,lE,c)>)","~(Hs,af,fO)","a9<bH>(rW)","L<kg>(o,o,o,o)","a9<k1?>(rW)","E4()","C(aV<o,rf<V>>)","o(aV<o,rf<V>>)","C(aV<o,rf<uw>>)","o(aV<o,rf<uw>>)","L<E3>()","C(q4?,fO)","C(q4)","o(o,q4)","h1(h1,LO)","0^(0^)<Q?>","~(Y_)","o(aV<o,q4>,aV<o,q4>)","o(+page,rect,scale(fO,af,V),+page,rect,scale(fO,af,V))","C(+page,rect,scale(fO,af,V))","a9<k1?>()","C(uw)","m?(v?,v?,Pu)","v?(ao?,af,af?,ne?,v{margin:V,marginOnBottom:V?,marginOnTop:V?})","C(bc)","C(ne,B3,B4)","m?(D,ne,Pv)","af(ne,B4,v)","m(D,ne,B4,m,ao,v,v)","m?(D,aah)","C(o,o,rW?)","~(wb)","~(pC)","C(qN)","C(pB)","pB()","C(y1)","y3(y1)","~(fO?)","~(y3)","~({keepPinned:C})","a9<k1>()","k1(k1)","C(o,a9<k1>)","o(o,qN)","o(qN,qN)","lE(ra)","lE(o,o)","~(o,o,lE,j3{isNewLine:C,isSpace:C})","o(o,o,lE,j3)","L<+dir,end,start(lE,o,o)>(o,o)","a9<@>()","c(c)","m(D,Q,dw?,qL)","C(aaj,an,C)"])
B.b81.prototype={
$1(d){return x.f.b(d)?A.bQ(d,x.N,x.z):D.bH},
$S:474}
B.b84.prototype={
$1(d){return d.c.length!==0||J.cf(d.a)},
$S:1198}
B.b85.prototype={
$1(d){return d.b.length!==0||d.a.length!==0},
$S:1199}
B.b83.prototype={
$1(d){return J.aq(d)===this.a.length},
$S:177}
B.dF7.prototype={
$0(){var w=0,v=A.l(x.o),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i
var $async$$0=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
l=q.a
k=q.b
w=7
return A.b(A.D8("artigo_estudo_conteudo/"+l+"/"+k),$async$$0)
case 7:p=e
if(x.f.b(p)){o=B.dPE(A.bQ(p,x.N,x.z))
if(o.gnE()){$.dTK.m(0,q.c,o)
B.apK(l,k)
u=o
r=[1]
w=5
break}}w=8
return A.b(B.apK(l,k),$async$$0)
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
n=A.a0(i)
m=A.ak(i)
u=null
r=[1]
w=5
break
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
$.e8s.H(0,q.c)
w=r.pop()
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$0,v)},
$S:z+39}
B.csP.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=A.cw(d,D.bt)
k=k==null?l:k.gbZ()
w=(k==null?D.aR:k).aV(0,1)
k=e.b
v=k>=560&&w<=1.15
u=A.a([],x.mo)
for(t=this.a,s=t.c.f,r=s.length,t=t.d,q=0;q<s.length;s.length===r||(0,A.I)(s),++q){p=s[q]
o=new A.ap(20,20)
n=new A.as(D.f.j(0.09),1,D.D,-1)
u.push(A.r(l,E.jo(p,l,l,new A.t(!0,K.ki,l,l,l,l,t,D.q,l,l,l,l,1.5,l,l,l,l,l,l,l,l,l,l,l,l,l),l),D.h,l,l,new A.u(D.x,l,new A.bq(n,n,n,n),new A.ay(o,o,o,o),l,l,D.k),l,l,l,l,D.el,l,l,l))}if(!v){k=x.p
t=A.a([],k)
for(m=0;m<u.length;++m){s=A.a([],k)
if(m>0)s.push(D.z)
s.push(u[m])
D.c.v(t,s)}return A.x(t,D.av,l,D.d,D.e,0,D.i)}t=A.a([],x.p)
for(s=u.length,k=(k-12)/2,q=0;q<u.length;u.length===s||(0,A.I)(u),++q)t.push(new A.ac(k,l,u[q],l))
return A.cs(D.az,t,D.aM,l,12,12)},
$S:475}
B.bjO.prototype={
$2(d,e){var w,v,u=null,t=e.b,s=D.l.U(t*0.74,220,360),r=this.a,q=r.gQ0(),p=x.O,o=this.b
if(o.length===0){r=r.gQ0()
r=A.aR(A.x(A.a([C.a3a,D.z,A.d("Imagem do exemplo ainda n\xe3o gerada para esta lei.",u,u,u,u,u,C.e3_,D.I,u,u)],x.p),D.j,u,D.d,D.E,0,D.i),u,new A.z("exemplo-sem-imagem-"+r,p),u)}else{w=r.gQ0()
w=new B.aeD(new A.nS(o,D.cQ,D.w,D.m.U(D.l.ac(t*2),480,1080),D.jd,"Cena que representa o exemplo do "+r.gaIJ(),u,C.Xw,u),new A.z("zoom-cena-exemplo-"+w,p))
r=w}o=D.n8.j(0.88)
w=A.p(999)
v=x.p
return new A.ac(u,s,new A.aN(D.V,u,D.c0,D.v,A.a([new A.fX(D.f,!0,u,new A.z("exemplo-fundo-branco-"+q,p)),new A.B(C.b2U,r,u),A.bd(u,new B.qn(A.r(u,A.M(A.a([new B.Yw(A.al(A4.me,D.f,u,u,u,15),u),new A.ac(6,u,u,u),A.d("CENA DO EXEMPLO",u,u,u,u,u,A.ae(u,u,D.f,u,u,u,u,u,u,u,u,11,u,u,D.Y,u,1,!0,u,0.7,u,u,u,u,u,u),u,u,u)],v),D.j,u,D.d,D.E,0,u,u),D.h,u,u,new A.u(o,u,u,w,u,u,D.k),u,u,u,u,AJ.h4,u,u,u),0,u),u,u,14,u,14,u)],v),u),u)},
$S:314}
B.bUs.prototype={
$3(d,e,f){return A.hQ(D.w,f,null,e,null,null)},
$S:184}
B.bfi.prototype={
$2(d,e){return d+e.d.length},
$S:z+46}
B.bfj.prototype={
$2(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=a2.b>=720,i=this.a,h=i.goR(),g=i.gvw(),f=x.O,e=j?30:18,d=j?30:18,a0=A.p(6)
a0=A.de(D.a8,A.r(k,A.d(i.d.toUpperCase(),k,1,k,k,!1,C.awG,k,k,k),D.h,k,k,new A.u(D.qg,k,k,a0,k,k,D.k),k,k,k,k,D.fL,k,k,k),D.h,D.aN)
w=i.goR()
v=i.gvw()
u=A.p(18)
t=x.V
s=A.a([new A.bw(0,D.ap,D.o.j(0.22),D.rD,22)],t)
r=x.p
v=A.a([new A.bW(D.a8,k,k,a0,k),D.a6,new B.qn(A.r(k,A.d(i.e,k,k,k,k,k,A.ae(k,k,D.f,k,k,k,k,k,k,k,k,j?25:21,k,k,D.q,k,1.28,!0,k,k,k,k,k,k,k,k),k,k,k),D.h,k,k,new A.u(D.o,k,k,u,s,k,D.k),k,k,new A.z("titulo-central-folha-"+w+"-"+v,f),k,C.b4w,k,k,1/0),0,k)],r)
a0=i.f
if(a0.length!==0)D.c.v(v,A.a([D.a6,A.d(a0,k,k,k,k,k,A.ae(k,k,C.Cw,k,k,k,k,k,k,k,k,D.l.U(i.w,14,17),k,k,D.q,k,1.5,!0,k,k,k,k,k,k,k,k),k,k,k)],r))
v.push(D.z)
a0=i.Q
v.push(A.cs(D.az,A.a([A.d(a0,k,k,k,k,k,A.ae(k,k,C.Cw,k,k,k,k,k,k,k,k,12.5,k,k,D.q,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),C.bvH,A.d(i.gaw2(),k,k,k,k,k,C.dYg,k,k,k)],r),D.fm,k,2,2))
if(i.z){w=i.goR()
u=i.gvw()
s=A.p(24)
q=A.ah(D.c6.j(0.48),1.2)
t=A.a([new A.bw(0,D.ap,D.C.j(0.34),D.h9,26),new A.bw(0,D.ap,D.o.j(0.13),D.ha,30)],t)
p=A.p(17)
o=i.gaw2()
if(i.gaw4().length===0)n=A.r(D.w,C.aXP,D.h,k,k,k,k,k,new A.z("personagem-sem-imagem-"+i.goR(),f),k,k,k,k,k)
else{n=i.goR()
m=i.gvw()
m=new B.aeD(new A.nS(i.gaw4(),D.cQ,D.w,960,D.jd,k,k,C.Xw,new A.z("personagem-folha-"+i.goR(),f)),new A.z("zoom-foto-folha-"+n+"-"+m,f))
n=m}a0=A.dD(p,new Af.iZ(1.3333333333333333,new A.fX(D.f,!0,A.bA(k,k,k,n,!1,k,k,k,!1,k,!1,k,k,k,k,k,k,k,k,k,k,k,"Personagem do mapa: cena do "+o+" de "+a0,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,D.a7,k),k),k),D.a1,k)
o=i.goR()
n=A.p(999)
p=A.ah(D.qg,1.6)
m=i.at
D.c.v(v,A.a([D.bJ,new B.qn(A.r(k,A.x(A.a([a0,new A.B(H.a0B,A.M(A.a([C.bwg,D.iS,C.b8q,D.ad,new B.Yw(A.r(D.w,A.d(m==null?""+i.c+"\xba":m,k,k,k,k,k,C.TP,D.I,k,k),D.h,k,C.aHz,new A.u(H.jF,k,p,n,k,k,D.k),k,k,new A.z("selo-folha-"+o,f),k,A0.ks,k,k,k),k)],r),D.j,k,D.d,D.e,0,k,k),k)],r),D.av,k,D.d,D.e,0,D.i),D.h,k,k,new A.u(A_.oH,k,q,s,t,k,D.k),k,k,new A.z("moldura-foto-folha-"+w+"-"+u,f),k,D.dP,k,k,k),1,k)],r))}a0=i.y
if(a0!=null)D.c.v(v,A.a([D.bJ,a0],r))
v.push(D.aI)
v.push(new B.qn(i.bKC(),1,k))
v.push(D.bJ)
a0=A.bd(14,A.eO(k,k,k,new B.aK7(k),D.b_),k,k,10,k,14,2)
w=A.a([],r)
for(u=i.r,l=0;l<u.length;){t=A.a([],r)
if(l>0)t.push(D.aI)
s=i.bIz(l)
q=D.m.a4(l,6);++l
t.push(new A.aN(D.V,k,D.a_,D.h,A.a([new A.B(H.a0x,new B.qn(s,q,k),k),new A.dV(0,8,k,k,k,k,new A.aU(D.F,D.d,D.e,D.j,k,D.i,k,0,A.a([new B.qn(A.r(D.w,A.d(""+l,k,k,k,k,k,C.TP,k,k,k),D.h,k,k,H.tB,k,22,k,k,k,k,k,22),q,k),new A.Ad(new B.aSA(k),k,H.atn,k,k)],r),k),k)],r),k))
D.c.v(w,t)}v.push(new A.aN(D.V,k,D.a_,D.v,A.a([a0,A.x(w,D.av,k,D.d,D.e,0,D.i)],r),k))
i=i.x
if(i!=null)D.c.v(v,A.a([D.d0,i],r))
return A.r(k,A.x(v,D.av,k,D.d,D.e,0,D.i),D.h,k,k,C.aJ_,k,k,new A.z("folha-mapa-artigo-"+h+"-"+g,f),k,new A.O(e,20,d,24),k,k,1/0)},
$S:229}
B.bfg.prototype={
$2(d,e){var w=null
return A.M(A.a([A.al(d,D.c6,w,w,w,15),AV.iR,A.d(e,w,1,w,w,!1,C.dUx,w,w,w)],x.p),D.j,w,D.d,D.E,0,w,w)},
$S:300}
B.bfh.prototype={
$2$cabecalho(d,e){var w=null,v=e?D.f:D.a4,u=D.l.U(this.a.w,14,17)
return new A.B(C6.a_z,A.d(d,w,w,w,w,w,A.ae(w,w,v,w,w,w,w,w,w,w,w,u-2,w,w,D.q,w,1.4,!0,w,w,w,w,w,w,w,w),w,w,w),w)},
$1(d){return this.$2$cabecalho(d,!1)},
$S:301}
B.dxA.prototype={
$1(d){return d.a.length!==0},
$S:z+86}
B.blj.prototype={
$0(){var w=this.a
return w.d.$1(w.c[this.b])},
$S:0}
B.dDf.prototype={
$1(d){var w=null,v=x.p,u=A.M(A.a([C.b7L,A.b5(w,w,w,w,AR.ea,w,C.f9f,new B.dDe(d),w,w,w,"Fechar",w)],v),D.j,w,D.d,D.e,0,w,w),t=this.a,s=t.b,r=A.cs(D.az,A.a([B.aYP(B.bSj(s),B.adO(s)),B.aYP("Import\xe2ncia "+B.dQQ(t.c).toLowerCase(),D.f)],v),D.aM,w,7,7),q=B.adO(s).j(0.18),p=A.p(16)
s=A.ah(B.adO(s).j(0.55),1)
return A.ch(!0,A.dJ(new A.B(C.b4U,A.x(A.a([u,r,D.a6,A.r(w,A.d(t.a,w,w,w,w,w,C.e4J,w,w,w),D.h,w,w,new A.u(q,w,s,p,w,w,D.k),w,w,w,w,D.hM,w,w,1/0),D.a6,A.d(t.d,w,w,w,w,w,A.ae(w,w,D.f.j(0.86),w,w,w,w,w,w,w,w,15.5,w,w,w,w,1.6,!0,w,w,w,w,w,w,w,w),w,w,w),D.a6,A.d("Este grifo j\xe1 vem pronto e n\xe3o altera os grifos que voc\xea fez com a canetinha.",w,w,w,w,w,A.ae(w,w,D.f.j(0.58),w,w,w,w,w,w,w,w,12.5,w,w,w,w,1.45,!0,w,w,w,w,w,w,w,w),w,w,w)],v),D.n,w,D.d,D.E,0,D.i),w),w,D.H,w,w,w,w,!1,D.B),D.W,!1)},
$S:46}
B.dDe.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
B.bcG.prototype={
$3(d,e,f){var w=null
return A.fC(A.hG(A.hQ(D.aO,f,w,0.985+0.015*e,w,w),new A.v(0,14*(1-e))),w,e)},
$S:75}
B.cvy.prototype={
$2(d,e){var w=this.a.gqd().x
w===$&&A.f()
return A.hQ(D.w,e,null,1+0.06*D.f9.ar(0,w),null,null)},
$S:96}
B.cfp.prototype={
$2(d,e){var w,v,u,t,s,r,q=null,p=A.cw(d,D.bt)
p=p==null?q:p.gbZ()
w=(p==null?D.aR:p).aV(0,1)
p=e.b
if(!(p>=560&&w<=1.15)){p=x.p
v=A.a([],p)
for(u=this.a.c,t=0;t<u.length;++t){s=A.a([],p)
if(t>0)s.push(D.z)
s.push(u[t])
D.c.v(v,s)}return A.x(v,D.av,q,D.d,D.e,0,D.i)}v=A.a([],x.p)
for(u=this.a.c,s=u.length,p=(p-12)/2,r=0;r<u.length;u.length===s||(0,A.I)(u),++r)v.push(new A.ac(p,q,u[r],q))
return A.cs(D.az,v,D.aM,q,12,12)},
$S:475}
B.c3q.prototype={
$3(d,e,f){return A.fC(A.hG(f,new A.v(0,10*(1-e))),null,e)},
$S:75}
B.bZG.prototype={
$2(d,e){var w,v,u,t,s,r=null
if(!(e.b<560)){w=A.cw(d,D.bt)
w=w==null?r:w.gbZ()
v=(w==null?D.aR:w).aV(0,1)>1.3}else v=!0
w=this.a
u=w.c
t=new B.aia(u,w.e,w.f,w.r,r)
s=new B.aia(u,w.w,w.x,w.y,r)
if(v)return A.x(A.a([t,C.deD,s],x.p),D.av,r,D.d,D.e,0,D.i)
return A.M(A.a([A.Z(t,1),C.dg6,A.Z(s,1)],x.p),D.n,r,D.d,D.e,0,r,r)},
$S:134}
B.cfw.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=A.cw(d,D.bt)
o=o==null?p:o.gbZ()
w=(o==null?D.aR:o).aV(0,1)>1.3
if(e.b<560||w){o=x.p
v=A.a([],o)
for(u=this.a.c,t=0;t<u.length;++t){s=A.a([],o)
if(t>0)s.push(D.z)
s.push(u[t])
D.c.v(v,s)}return A.x(v,D.av,p,D.d,D.e,0,D.i)}o=x.p
v=A.a([],o)
for(u=this.a.c,t=0;t<u.length;t+=2){s=A.a([],o)
if(t>0)s.push(D.z)
r=u[t]
q=t+1
q=q<u.length?u[q]:D.b7
s.push(new A.aU(D.F,D.d,D.e,D.n,p,D.i,p,0,A.a([new A.aO(1,D.P,r,p),D.U,new A.aO(1,D.P,q,p)],o),p))
D.c.v(v,s)}return A.x(v,D.j,p,D.d,D.e,0,D.i)},
$S:103}
B.c3r.prototype={
$3(d,e,f){return A.fC(A.hG(f,new A.v(0,10*(1-e))),null,e)},
$S:75}
B.doi.prototype={
$0(){return A.ad(this.a,!1).d8()},
$S:0}
B.doj.prototype={
$2(d,e){var w=x.e
return new A.e6(e,!1,A.hP(d,new A.b1(e,new A.aZ(C.ddg,D.N,w),w.i("b1<bu.T>")),null,!0),null)},
$S:86}
B.doh.prototype={
$0(){var w=this.a
return w.l(new B.dog(w,this.b))},
$S:0}
B.dog.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.cyW.prototype={
$2(d,e){var w,v,u,t=null,s=e.b>=560,r=x.p,q=A.a([A.Z(C.e8o,s?4:1)],r)
if(s)D.c.v(q,A.a([Ao.rU,C.b76],r))
q=A.a([A.M(q,D.j,t,D.d,D.e,0,t,t),D.X],r)
for(w=this.a.c.f,v=0;v<w.length;v=u){u=v+1
D.c.v(q,A.a([new B.aMO(u,w[v],s,t),D.z],r))}return A.x(q,D.j,t,D.d,D.e,0,D.i)},
$S:103}
B.dEc.prototype={
$1(d){return D.b.q(d)},
$S:7}
B.dEd.prototype={
$1(d){return d.length!==0},
$S:1}
B.dEe.prototype={
$1(d){return!S.eaJ(d)},
$S:1}
B.bi9.prototype={
$1(d){var w=this.a,v=w.h(0,"color")
w=v==null?w.h(0,"cor"):v
return d.b===A.n(w==null?"":w)},
$S:304}
B.bia.prototype={
$0(){var w=this.a,v=w.h(0,"color")
w=v==null?w.h(0,"cor"):v
w=C.cTG.h(0,A.n(w==null?"":w))
if(w==null)w="amarelo"
return new A.aV(w,"",x.gc)},
$S:1208}
B.bib.prototype={
$1(d){var w,v,u,t,s
for(w=A.n(d).split(","),v=w.length,u=this.a,t=0;t<v;++t){s=D.b.q(w[t])
if(s.length!==0&&!D.c.k(u,s))u.push(s)}},
$S:20}
B.dDk.prototype={
$3(d,e,f){return new B.Op(this.a,null)},
$C:"$3",
$R:3,
$S:z+19}
B.dDl.prototype={
$4(d,e,f,g){var w=x.e
return A.hP(g,new A.b1(A.dn(D.aC,e,null),new A.aZ(D.lD,D.N,w),w.i("b1<bu.T>")),null,!0)},
$S:105}
B.cf0.prototype={
$1(d){return d.toLowerCase()===this.a.toLowerCase()},
$S:1}
B.cf1.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.cf5.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
B.cf6.prototype={
$0(){var w=this.a
return w.l(new B.cf4(w,this.b))},
$S:0}
B.cf4.prototype={
$0(){return this.a.f=this.b.a},
$S:0}
B.cf7.prototype={
$0(){var w=this.a
return w.l(new B.cf3(w,this.b))},
$S:0}
B.cf3.prototype={
$0(){var w=this.a,v=w.gJe(),u=A.a3(v).i("S<1>")
v=A.G(new A.S(v,new B.cf2(this.b),u),u.i("J.E"))
return w.r=v},
$S:0}
B.cf2.prototype={
$1(d){return d!==this.a},
$S:1}
B.cf8.prototype={
$0(){var w=this.a
return w.a1o(w.e.a.a)},
$S:0}
B.cf9.prototype={
$1(d){return d.toLowerCase()===this.a.toLowerCase()},
$S:1}
B.cfa.prototype={
$0(){return this.a.a1o(this.b)},
$S:0}
B.cfb.prototype={
$0(){var w=this.a.gaAn()
A.ad(this.b,!1).aH(new B.abG(C.Vr,w))
return null},
$S:0}
B.cfc.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
B.cfd.prototype={
$0(){var w=this.a,v=w.e.a.a
if(D.b.q(v).length!==0)w.a1o(v)
w=w.gaAn()
A.ad(this.b,!1).aH(new B.abG(C.aAn,w))},
$S:0}
B.dKb.prototype={
$4(d,e,f,g){var w,v,u,t,s,r,q=A.a([],x.Z)
for(w=this.b,v=this.a,u=d;u<=f;++u){t=u===d?e:0
s=u===f?g:w[u].length
if(s>t){r=v.a
if(r==null)r="amarelo"
q.push(new B.kg(u,t,s,r,D.b.Z(w[u],t,s),"voz","",D.t))}}return q},
$S:z+65}
B.dK9.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=d.length
if(i===0)return j
for(w=this.a,v=0;v<w.length;++v){u=B.dBz(w[v])
t=D.b.cb(u.b,d)
if(t>=0){w=u.a
s=w[t]
return new A.ak6([w[t+i-1]+1,s,v,v])}}r=B.dBz(D.c.a3(w," "))
q=D.b.cb(r.b,d)
if(q<0)return j
s=r.a
p=s[q]
o=s[q+i-1]+1
for(n=j,m=0,l=0,v=0;v<w.length;++v){i=w[v].length
k=m+i
if(n==null&&p<=k){l=D.m.U(p-m,0,i)
n=v}if(o<=k){n.toString
return new A.ak6([D.m.U(o-m,0,w[v].length),l,n,v])}m=k+1}return j},
$S:1209}
B.dKa.prototype={
$1(d){return d.length!==0},
$S:1}
B.dNO.prototype={
$1(d){var w=d.b
return w==null?"":w},
$S:483}
B.dNu.prototype={
$1(d){var w=d.b
return w==null?"":w},
$S:483}
B.dNv.prototype={
$1(d){var w=d.c,v=d.b
return w>v&&v<this.a.length&&w>0},
$S:z+1}
B.dNw.prototype={
$2(d,e){var w,v,u,t,s=null,r=this.a,q=r.length,p=0,o=0
for(;;){if(!(o<q)){w=s
break}v=r[o]
u=v.b
t=p+(u==null?"":u).length
if(d>=p&&d<t){w=v.a
break}++o
p=t}r=w==null
q=r?s:w.w
if(q==null)q=D.q
if(e!=null)r=D.f
else r=r?s:w.b
return A.ae(s,e,r,s,s,s,s,s,s,s,s,s,s,s,q,s,s,!0,s,s,s,s,s,s,s,s)},
$S:1211}
B.dNx.prototype={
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
$S:z+17}
B.dJI.prototype={
$2(d,e){return d+e},
$S:55}
B.due.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
B.duf.prototype={
$1(d){var w=A.R("[A-Za-z\xc0-\xff0-9\xa7]",!0,!1,!1,!1)
return w.b.test(d)},
$S:1}
B.du4.prototype={
$0(){var w=this.a,v=this.b
w.x=v.gcn()
w.y=v.gbk(v)
w.z=!1
w.w=w.r=this.c},
$S:0}
B.du5.prototype={
$0(){var w,v=this
if(v.b)v.a.z=!0
w=v.c
if(w!=null)v.a.w=w},
$S:0}
B.du7.prototype={
$0(){var w=this.a
w.at=this.b
w.as=this.c},
$S:0}
B.du8.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new B.du6(w))},
$S:0}
B.du6.prototype={
$0(){return this.a.as=-1},
$S:0}
B.du3.prototype={
$2(d,e){return D.aL},
$S:12}
B.du2.prototype={
$2(d,e){var w,v=this,u=null,t=e===v.a.a,s=A.p(999),r=v.b,q=r.a.w?u:new B.du1(r,e,v.c),p=t?D.o:D.f.j(0.07),o=A.p(999),n=A.ah(t?D.o:D.f.j(0.1),1),m=v.c[e]
if(t)r=D.f
else{w=D.f.j(r.a.w?0.35:0.68)
r=w}return A.aA(!1,s,!0,A.iF(D.w,A.d(m.b,u,u,u,u,u,A.ae(u,u,r,u,u,u,u,u,u,u,u,12,u,u,D.q,u,1,!0,u,u,u,u,u,u,u,u),u,u,u),u,D.d9,new A.u(p,u,n,o,u,u,D.k),A1.e5,u,u,u,u,D.qG,u,u),u,!0,u,u,u,u,new A.z("parte-artigo-"+e,x.O),u,u,u,u,u,u,q,u,u,u,u,u,u,u)},
$S:245}
B.du1.prototype={
$0(){var w=this.b
return this.a.a1d(w,this.c[w].a)},
$S:0}
B.duk.prototype={
$1(d){var w,v=this
if(v.a[d].c)return v.b.bZ6(D.bU.j(0.2),As.or,v.c-1,D.bx)
w=v.d
if(w>=0&&d!==w)return v.b.ck(D.f.j(0.48))
return v.b},
$S:1212}
B.duj.prototype={
$1(d){var w,v,u,t=this,s=null,r=t.b,q=t.c,p=r.$1(q),o=x.k,n=A.a([],o),m=q===0
if(m)D.c.v(n,A.a([A.bz(s,s,s,s,s,s,s,s,s,C.Ty,t.d),A.bz(s,s,s,s,s,s,s,s,s,A.ae(s,s,D.f.j(0.6),s,s,s,s,s,s,s,s,s,s,s,D.q,s,s,!0,s,s,s,s,s,s,s,s)," \u2014 ")],o))
o=t.e[q]
w=t.f
w=A.G(new A.S(w,new B.dug(q),A.a3(w).i("S<1>")),x.dm)
v=t.r
D.c.v(w,new A.S(v,new B.duh(q),A.a3(v).i("S<1>")))
v=t.a.a.at
D.c.v(w,new A.S(v,new B.dui(q),A.a3(v).i("S<1>")))
D.c.v(n,B.dWY(o.a,D.bV,w))
u=A.bz(n,s,s,s,s,s,s,s,s,p,s)
p=m?C.fdF:s
return A.eF(u,p,s,s,r.$1(q),s)},
$S:1213}
B.dug.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.duh.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.dui.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.dud.prototype={
$2(d,e){var w=this,v=null,u=w.a
return A.w0(D.jf,w.r,v,v,new B.dua(u),v,v,v,v,new B.dub(u,w.b,w.c,w.d,w.e,w.f,d,e))},
$S:1214}
B.dua.prototype={
$1(d){var w=this.a
w.b=d.geG()
w.a=new A.aK(Date.now(),0,!1)},
$S:82}
B.dub.prototype={
$1(a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.a,d=e.b,a0=e.a
e.a=e.b=null
if(d==null||a0==null)return
if(a1.geG().al(0,d).gdX()>14)return
if(D.m.ah(new A.aK(Date.now(),0,!1).d0(a0).a,1000)>450)return
e=g.c
w=B.a3K(e)
v=g.d
u=v==null
t=u?0:v.length+3
s=x.k
r=A.a([],s)
if(!u)D.c.v(r,A.a([A.bz(f,f,f,f,f,f,f,f,f,C.Ty,v),C.auV],s))
v=g.b
u=v.a.r
s=g.f
q=A.a3(u).i("S<1>")
u=A.G(new A.S(u,new B.du9(s),q),q.i("J.E"))
D.c.v(r,B.dWY(e,D.bV,u))
e=A.bz(r,f,f,f,f,f,f,f,f,g.e,f)
u=g.r
r=u.a_(x.in).w
u=A.cw(u,D.bt)
u=u==null?f:u.gbZ()
p=A.o1(f,D.cl,f,f,f,e,D.ag,r,f,u==null?D.aR:u,D.bN)
p.Vc(g.w.b)
e=w.length
o=D.m.U(p.fI(a1.geG()).a-t,0,e)
if(o===e&&o>0)--o
if(e===0)return
n=new B.duc()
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
v.a.x.$4(s,h,i,D.b.Z(w,h,i))},
$S:141}
B.du9.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.duc.prototype={
$1(d){var w=A.R("[A-Za-z\xc0-\xff0-9\xa7]",!0,!1,!1,!1)
return w.b.test(d)},
$S:1}
B.csX.prototype={
$4(d,e,f,g){return this.a.b7(A.d2(new A.af(d,e,d+f,e+g),D.RR),this.b)},
$S:1215}
B.b3p.prototype={
$1(d){return d.gnE()},
$S:z+6}
B.dAo.prototype={
$1(d){return d.gnE()},
$S:z+6}
B.dAp.prototype={
$1(d){return d.gnE()},
$S:z+6}
B.dF2.prototype={
$0(){var w=0,v=A.l(x.T),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h
var $async$$0=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
k=q.a
j=q.b
w=7
return A.b(A.D8("aulas_artigo/"+k+"/"+j),$async$$0)
case 7:p=e
o=B.aYw(p,"cache",D.cx,"")
if(o.gnE()){$.dxZ.m(0,q.c,o)
B.TL(k,j)
u=o
r=[1]
w=5
break}w=8
return A.b(B.TL(k,j),$async$$0)
case 8:n=e
if(n.gnE()){u=n
r=[1]
w=5
break}w=9
return A.b(B.aYb(k,q.d),$async$$0)
case 9:k=e
u=k
r=[1]
w=5
break
r.push(6)
w=5
break
case 4:t=3
h=s.pop()
m=A.a0(h)
l=A.ak(h)
k=B.aYb(q.a,q.d)
u=k
r=[1]
w=5
break
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
$.e8r.H(0,q.c)
w=r.pop()
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$0,v)},
$S:z+10}
B.cNm.prototype={
$0(){var w=this.a.a,v=w.d
return B.eK2(w.e,w.r,v)},
$S:z+10}
B.cNn.prototype={
$0(){var w=this.b
w.e=this.a.a
w.f=!1},
$S:0}
B.cNo.prototype={
$1(d){var w=null,v=A.p(16)
return A.r(w,w,D.h,w,w,new A.u(D.x,w,A.ah(D.a0,1),v,w,w,D.k),w,d,w,w,w,w,w,w)},
$S:1216}
B.cNp.prototype={
$0(){return this.a.bFj(this.b)},
$S:0}
B.cNq.prototype={
$0(){var w=this.a
return w.aE5(w.r-1)},
$S:0}
B.cNr.prototype={
$0(){var w=this.a.c
w.toString
return A.dq(w)},
$S:0}
B.cNs.prototype={
$0(){var w=this.a
return w.aE5(w.r+1)},
$S:0}
B.cNu.prototype={
$0(){return A.dq(this.a)},
$S:0}
B.cNw.prototype={
$1(d){var w=this.a
return w.l(new B.cNt(w,d))},
$S:29}
B.cNt.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.cNv.prototype={
$2(d,e){return this.a.bdK(this.b.b[e],e,this.c)},
$S:23}
B.dta.prototype={
$0(){return A.dq(this.a)},
$S:0}
B.dtb.prototype={
$0(){var w=this.a.a
return Cb.Qm(w.d+"\nhttps://www.youtube.com/watch?v="+w.c,null)},
$S:0}
B.dJG.prototype={
$1(d){return d.c>d.b&&d.f!=="ia"},
$S:z+1}
B.dyk.prototype={
$1(d){return A.n(d.dr(1))+A.n(d.dr(2))},
$S:14}
B.dyj.prototype={
$1(d){return A.n(d.dr(1))+A.n(d.dr(2))},
$S:14}
B.bMV.prototype={
$0(){A.cm("jurisprudencia_profunda")
var w=this.a
return Bh.ex_(w.w,w.r,w.e,w.d,w.f,w.c)},
$S:z+15}
B.bOb.prototype={
$0(){A.cm("artigo_praticar_cp")
return BS.exs(this.a.c)},
$S:z+16}
B.dfg.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new B.dff(w))},
$S:25}
B.dff.prototype={
$0(){return this.a.at=!0},
$S:0}
B.dew.prototype={
$0(){return null},
$S:11}
B.dex.prototype={
$1(d){return null},
$S:16}
B.dek.prototype={
$0(){var w,v,u=this.a
if(u.c==null||this.b!==u.as)return
w=this.b
v=w.Q
v===$&&A.f()
if(v.length<=80)u.bsd()
u.ZH(w)},
$S:11}
B.det.prototype={
$2(d,e){var w,v,u,t,s,r,q=this
for(u=J.aj(d),t=e+1;u.t();){w=u.gC(u)
s=w.b
r=s==null?null:s.a
v=r==null?0:r
if(D.b.q(w.a).length!==0&&v>=1)q.a.push(new A.aQJ(e,v,D.b.q(w.a)))
q.$2(w.c,t)}},
$S:z+18}
B.deu.prototype={
$0(){return this.a.dy=this.b},
$S:0}
B.dev.prototype={
$0(){return this.a.dy=C.ac4},
$S:0}
B.dem.prototype={
$0(){},
$S:0}
B.del.prototype={
$0(){return this.a.dx=this.b},
$S:0}
B.deN.prototype={
$0(){var w=0,v=A.l(x.cw),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$$0=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=r.a.as
l=!0
if(m!=null){o=r.b
if(o>=1){l=m.Q
l===$&&A.f()
l=o>l.length}}if(l){u=null
w=1
break}t=4
l=m.Q
l===$&&A.f()
q=l[r.b-1]
p=D.l.ac(384*J.ekS(q)/J.ekY(q))
w=7
return A.b(B.XZ(q,C.vO,null,null,null,0,null,null,p,null,384,0,0),$async$$0)
case 7:l=e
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
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$0,v)},
$S:1217}
B.deV.prototype={
$0(){var w=this.a
w.z=!0
w.y=!1},
$S:0}
B.deK.prototype={
$4(d,e,f,g){var w=e.gde(e)
return B.eMe(e.gbd(e),g,w)},
$C:"$4",
$R:4,
$S:z+11}
B.deJ.prototype={
$1(d){var w=this.a
if(w.c!=null&&d!=null){w.l(new B.deE(w,d))
if(!w.y){w.x=d
A.bj().b3(new B.deF(w,d),x.y)}}},
$S:325}
B.deE.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.deF.prototype={
$1(d){return d.aP("Int","pdf_pagina_"+this.a.a.d,this.b)},
$S:484}
B.deH.prototype={
$1(d){var w,v,u,t=this.a
if(t.c==null||d==null||d===t.as)return
t.as=d
t.ax=!1
w=t.x
v=d.Q
v===$&&A.f()
if(!B.ec6(w,v.length)){t.y=!1
u=t.Q
if(u!=null&&(u.a.a&30)===0)u.cL(0,!1)}t.l(new B.deG(t,d))},
$S:z+20}
B.deG.prototype={
$0(){var w=this.b.Q
w===$&&A.f()
return this.a.r=w.length},
$S:0}
B.deI.prototype={
$2(d,e){if(e)this.a.bb5()},
$S:z+21}
B.deL.prototype={
$3(d,e,f){return new B.Lt(null)},
$C:"$3",
$R:3,
$S:z+22}
B.deM.prototype={
$4(d,e,f,g){var w=null
return A.aR(new A.B(D.cb,A.x(A.a([C.bqa,D.a6,C.ejs,D.M,C.e7U,D.K,A.cp(D.cP,w,new B.deD(this.a),w)],x.p),D.j,w,D.d,D.E,0,D.i),w),w,w,w)},
$C:"$4",
$R:4,
$S:z+23}
B.deD.prototype={
$0(){var w=this.a
return w.l(new B.deC(w))},
$S:0}
B.deC.prototype={
$0(){return this.a.CW++},
$S:0}
B.deB.prototype={
$1(d){var w=null,v=this.b,u=this.a.r
u=A.cT(w,D.t,!0,w,!0,D.v,w,A.cW(),v,w,w,w,w,w,2,A.ea(w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,u>0?"1 a "+u:"N\xfamero da p\xe1gina",w,w,w,w,w,w,w,w,w,w,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w),D.H,!0,w,w,!0,w,!1,w,D.aH,w,w,w,w,w,D.iq,w,w,w,1,w,w,!1,"\u2022",w,w,w,new B.dey(d),w,!1,w,w,!1,w,!0,w,D.ak,w,w,w,w,w,w,w,w,w,w,w,w,!0,D.ag,w,D.aQ,w,w,w,w)
return B5.nC(A.a([A.dr(B6.o_,w,w,w,new B.dez(d),w,w),A.cp(C.edH,w,new B.deA(d,v),w)],x.p),w,u,w,w,C.ee1)},
$S:z+24}
B.dey.prototype={
$1(d){var w=A.b7(d,null)
A.ad(this.a,!1).aH(w)
return null},
$S:3}
B.dez.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
B.deA.prototype={
$0(){var w=A.b7(this.b.a.a,null)
A.ad(this.a,!1).aH(w)
return null},
$S:0}
B.deS.prototype={
$1(d){var w=this.a
return w.l(new B.deR(w,d))},
$S:1219}
B.deR.prototype={
$0(){var w=this.b
return this.a.cy=w.gN(w)},
$S:0}
B.deT.prototype={
$2(d,e){var w=null,v=this.a,u=v.dy[e],t=e===this.b,s=""+u.b,r=D.o.j(0.16),q=t?D.f:D.b5
return A.hZ(!1,new A.O(16+u.a*16,0,12,0),!0,w,!0,w,w,w,!0,w,new A.z("pdf-capitulo-"+s+"-"+e,x.O),w,w,w,w,w,new B.deQ(v,u),t,w,r,w,w,w,w,w,A.d(u.c,w,2,D.y,w,w,A.ae(w,w,q,w,w,w,w,w,w,w,w,13,w,w,D.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),A.d(s,w,w,w,w,w,BW.av3,w,w,w),w)},
$S:234}
B.deQ.prototype={
$0(){return this.a.d.uE(this.b.b)},
$S:0}
B.deU.prototype={
$2(d,e){var w=null,v=e+1,u=this.a,t=v===u.f,s=""+v,r=A.p(8),q=t?D.o:Ba.ex
q=A.ah(q,t?3:1)
r=A.r(w,A.rN(new B.deO(),u.bPk(v),x.cw),D.a1,w,C.aHy,new A.u(D.f,w,q,r,w,w,D.k),w,w,w,w,w,w,w,160)
q=t?D.f:D.nc
return new A.B(D.fK,A.cL(w,A.x(A.a([r,D.ah,A.d("P\xe1gina "+s,w,w,w,w,w,A.ae(w,w,q,w,w,w,w,w,w,w,w,12,w,w,D.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),D.j,w,D.d,D.e,0,D.i),D.H,!1,new A.z("pdf-miniatura-"+s,x.O),w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new B.deP(u,v),w,w,w,w,w,w,w,w,w,w,!1,D.aJ),w)},
$S:91}
B.deP.prototype={
$0(){return this.a.d.uE(this.b)},
$S:0}
B.deO.prototype={
$2(d,e){var w=null,v=e.b
if(v==null)return C.dOC
return A.e3g(D.w,w,w,w,w,D.jd,D.cQ,w,v,!1,!1,!1,w,D.mk,1,w)},
$S:1221}
B.deo.prototype={
$1(d){var w=D.b.q(d),v=this.a
if(w.length===0)v.grG().a34()
else v.grG().b0Q(w,v.f)},
$S:3}
B.dep.prototype={
$1(d){return this.a.grG().Fz()},
$S:3}
B.deq.prototype={
$0(){return this.a.grG().Mq()},
$S:0}
B.der.prototype={
$0(){return this.a.grG().Fz()},
$S:0}
B.des.prototype={
$0(){var w=this.a
return w.l(new B.den(w))},
$S:0}
B.den.prototype={
$0(){var w=this.a
w.db=!1
w.fx.cd(0,D.bL)
w.grG().a34()},
$S:0}
B.df_.prototype={
$0(){return A.dq(this.a)},
$S:0}
B.df0.prototype={
$0(){var w=this.a
return w.l(new B.deZ(w))},
$S:0}
B.deZ.prototype={
$0(){var w=this.a
return w.cx=!w.cx},
$S:0}
B.df1.prototype={
$0(){var w=this.a
return w.l(new B.deY(w))},
$S:0}
B.deY.prototype={
$0(){var w=this.a
return w.db=!w.db},
$S:0}
B.df7.prototype={
$0(){return this.a.d.aWN()},
$S:0}
B.df8.prototype={
$0(){return this.a.d.aWO()},
$S:0}
B.df9.prototype={
$1(d){var w=this.a
return w.l(new B.deX(w,d))},
$S:486}
B.deX.prototype={
$0(){var w=this.b
return this.a.e=w.gN(w)},
$S:0}
B.dfa.prototype={
$0(){var w=this.a
return w.d.uE(w.f-1)},
$S:0}
B.dfb.prototype={
$0(){var w=this.a
return w.d.uE(w.f+1)},
$S:0}
B.dfc.prototype={
$0(){return this.a.CM(!1)},
$S:0}
B.dfd.prototype={
$0(){return this.a.CM(!0)},
$S:0}
B.dfe.prototype={
$0(){var w=this.a
return w.d.uE(w.f-1)},
$S:0}
B.df2.prototype={
$0(){var w=0,v=A.l(x.H),u=this,t,s,r,q
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=u.a
r=s.w
q=s.f
if(r===q)q=0
s.l(new B.deW(s,q))
w=2
return A.b(A.bj(),$async$$0)
case 2:t=e
s=s.a
w=q===0?3:5
break
case 3:w=6
return A.b(t.H(0,"pdf_marcador_"+s.d),$async$$0)
case 6:w=4
break
case 5:w=7
return A.b(t.aP("Int","pdf_marcador_"+s.d,q),$async$$0)
case 7:case 4:return A.j(null,v)}})
return A.k($async$$0,v)},
$S:2}
B.deW.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.df3.prototype={
$0(){var w=this.a
return w.d.uE(w.w)},
$S:0}
B.df4.prototype={
$0(){return this.a.d.aWN()},
$S:0}
B.df5.prototype={
$0(){return this.a.d.aWO()},
$S:0}
B.df6.prototype={
$0(){var w=this.a
return w.d.uE(w.f+1)},
$S:0}
B.cHC.prototype={
$1(d){return d===this.a.gcC()},
$S:68}
B.cHD.prototype={
$1(d){return d.a==="Art. 250"},
$S:68}
B.cHj.prototype={
$0(){return this.a.p1=-1},
$S:0}
B.cHk.prototype={
$0(){return this.a.p1=this.b},
$S:0}
B.cHl.prototype={
$1(d){var w=this.a,v=$.aJ.aR$.x.h(0,w.p4)
if(v!=null&&w.c!=null)A.qX(v,0.32,D.iP,D.d9,D.dv)},
$S:5}
B.cHq.prototype={
$1(d){var w=A.R("[^a-z0-9]",!0,!1,!1,!1)
return A.a6(d.toLowerCase(),w,"")},
$S:7}
B.cH6.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.cGn.prototype={
$0(){var w=this.a
w.fx=!0
w.fr=!1
w.w="Artigo"},
$S:0}
B.cGo.prototype={
$1(d){var w=this.a
if(w.c!=null)w.go.fP()},
$S:5}
B.cHE.prototype={
$0(){var w=this.a
w.fx=!1
w.fy.cd(0,D.bL)
w.k1=C.PY
w.k2=-1},
$S:0}
B.cHp.prototype={
$0(){var w=this.a,v=this.b
w.k1=v
w.k2=v.length===0?-1:0},
$S:0}
B.cHI.prototype={
$0(){var w=this.a
w.k2=D.m.a4(w.k2+this.b,w.k1.length)},
$S:0}
B.cHL.prototype={
$1(d){var w=this.a,v=$.aJ.aR$.x.h(0,w.id)
if(v==null||w.c==null)return
w=w.c
w.toString
A.qX(v,0.3,D.iP,D.aC,A.ab(w,D.aw,x.w).w.ax?D.Z:D.dv)},
$S:5}
B.cH7.prototype={
$0(){var w=this.a,v=this.b
w.dy=v
if(v){w.w="Artigo"
w.ax=w.at=!1
w.as=null
w.cy=C.lw
w.cx=""}},
$S:0}
B.cH8.prototype={
$0(){return this.a.ay=!1},
$S:0}
B.cI9.prototype={
$0(){var w=this.a,v=w.ok
if(v.f.length!==0){v=v.gbk(0).at
v.toString
v=v>600}else v=!1
w.k4.sB(0,v)},
$S:0}
B.cHo.prototype={
$0(){var w=this.a
w.x=this.b
w.y=!1},
$S:0}
B.cHt.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new B.cHs())},
$S:25}
B.cHs.prototype={
$0(){},
$S:0}
B.cHu.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m=this.a
m.e=this.b
r=this.c.a
q=J.P(r)
p=A.ri(q.h(r,"fonte_leitura"))
m.f=p==null?17:p
p=A.bg(q.h(r,m.gae4()))
m.r=p==null?"":p
p=A.iU(q.h(r,"grifo_pronto_ativo"))
m.dy=p===!0
p=A.iU(q.h(r,"grifo_"+m.a.c.r+"_"+m.gcC().a))
if(p===!0)m.z=A.dU([m.gcC().a],x.N)
w=A.bg(q.h(r,"grifos_trechos_"+m.a.c.r+"_"+m.gcC().a))
if(w!=null&&w.length!==0)try{v=A.a([],x.Z)
for(r=J.aj(x.j.a(D.R.bu(0,w,null))),q=x.f,p=x.N,o=x.z;r.t();){u=r.gC(r)
if(q.b(u))J.be(v,B.e12(A.bQ(u,p,o)))}v=v
r=A.a3(v).i("S<1>")
v=A.G(new A.S(v,new B.cHr(),r),r.i("J.E"))
m.Q=v
if(D.c.gbz(v))m.z=A.dU([m.gcC().a],p)}catch(n){t=A.a0(n)
s=A.ak(n)}},
$S:0}
B.cHr.prototype={
$1(d){return d.c>d.b},
$S:z+1}
B.cHv.prototype={
$0(){var w,v,u=this,t=u.b
if(t===!0){w=u.a
v=A.cl(w.e,x.N)
v.E(0,w.a.c.a+"-"+w.gcC().a)
w.e=v}if(t===!1){t=u.a
w=A.cl(t.e,x.N)
w.H(0,t.a.c.a+"-"+t.gcC().a)
t.e=w}t=u.c
if(t===!0){w=u.a
w.z=A.dU([w.gcC().a],x.N)}if(t===!1)u.a.z=A.au(x.N)},
$S:0}
B.cHw.prototype={
$0(){var w,v=this.a,u=this.b
v.Q=u
w=x.N
v.z=J.bE(u)?A.au(w):A.dU([v.gcC().a],w)},
$S:0}
B.cHx.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.cHA.prototype={
$1(d){var w=null,v=A.ab(d,D.fo,x.w).w,u=this.b,t=A.a([C.ek4,D.z,A.cT(w,D.t,!0,w,!0,D.v,w,A.cW(),u,w,w,w,w,w,2,C.byJ,D.H,!0,w,w,!0,w,!1,w,D.aH,w,w,w,w,w,w,w,w,w,8,4,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,D.ak,w,w,w,w,w,w,w,w,w,w,w,w,!0,D.ag,w,D.aQ,w,w,w,w),D.z,A.cp(C7.axg,w,new B.cHy(d),w)],x.p)
if(this.a.r.length!==0)t.push(A.dr(C.e9x,w,w,w,new B.cHz(u,d),w,w))
return new A.B(new A.O(16,16,16,v.f.d+16),A.x(t,D.j,w,D.d,D.E,0,D.i),w)},
$S:159}
B.cHy.prototype={
$0(){A.ad(this.a,!1).aH(!0)
return null},
$S:0}
B.cHz.prototype={
$0(){this.a.cd(0,D.bL)
A.ad(this.b,!1).aH(!0)},
$S:0}
B.cHB.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.cGG.prototype={
$1(d){var w=null,v=this.a,u=x.p,t=A.a([A.aR(A.r(w,w,D.h,w,w,new A.u(D.f.j(0.22),w,w,A.p(999),w,w,D.k),w,4,w,D.fK,w,w,w,40),w,w,w),A.M(A.a([A.Z(A.x(A.a([C.eo1,A.d(F.kn(v.gcC().a)+" \xb7 "+v.a.c.a,w,w,w,w,w,D.mL,w,w,w)],u),D.n,w,D.d,D.e,0,D.i),1),A.b5(w,w,w,w,C.a33,w,w,new B.cGw(d),w,w,w,"Fechar fun\xe7\xf5es",w)],u),D.j,w,D.d,D.e,0,w,w),D.K],u),s=this.b
if(s!=null)D.c.v(t,A.a([v.n8(D.dw,"Escutar p\xedlula do artigo","\xc1udio do artigo no player",D.o,new B.cGx(v,d,s)),D.X],u))
t.push(v.n8(D.ch,"Fazer aula","Aula guiada em p\xe1ginas deste artigo",D.aj,new B.cGy(v,d)))
t.push(D.X)
t.push(v.n8(C.On,"Videoaula","3 v\xeddeos do tema para voc\xea escolher",D.o,new B.cGz(v,d)))
t.push(D.X)
t.push(v.n8(D.fu,"Mapa Mental","Mapa principal deste artigo, abre direto",D.bU,new B.cGA(v,d)))
t.push(D.X)
t.push(v.n8(D.v1,"Resumo","Conceitual, Feynman e Cornell",D.ai,new B.cGB(v,d)))
t.push(D.X)
t.push(v.n8(D.fN,"Perguntar","Tire d\xfavidas com a IA",D.bU,new B.cGC(v,d)))
t.push(D.X)
t.push(v.n8(D.c9,"Jurisprud\xeancia","S\xfamulas, temas e ac\xf3rd\xe3os do STF/STJ",C.aSg,new B.cGD(v,d)))
t.push(D.X)
t.push(v.n8(D.fP,"Grafo de conex\xf5es","Ver rela\xe7\xf5es do artigo",D.aj,new B.cGE(v,d)))
t.push(D.X)
t.push(v.n8(Bi.lp,"Copiar artigo","Texto para a \xe1rea de transfer\xeancia",D.cG,new B.cGF(v,d)))
return A.ua(D.w,A.r(w,A.ch(!0,A.bn(!0,w,t,w,w,AE.Dq,w,w,D.B,!1),D.W,!1),D.h,w,w,C.WD,w,w,C.fad,w,w,w,w,w),0.9,w)},
$S:230}
B.cGw.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
B.cGx.prototype={
$0(){var w,v,u
A.ad(this.b,!1).aH(null)
w=this.a
v=w.c
v.toString
u=this.c
AG.TZ(v,AH.dQh(null,D.o,D.uZ,null,u.d,u.e,"P\xedlula do artigo \xb7 "+w.a.c.a,u.a+" \xb7 "+u.b,u.c))},
$S:0}
B.cGy.prototype={
$0(){var w,v
A.ad(this.b,!1).aH(null)
w=this.a
v=w.c
v.toString
w=A.bl(new B.cGv(w),null,x.z)
A.ad(v,!1).ai(w)},
$S:0}
B.cGv.prototype={
$1(d){var w=this.a,v=w.a.c,u=w.gcC()
w.gcC()
return new B.QO(v.a,v.d,u.a,w.gPa(),null)},
$S:z+27}
B.cGz.prototype={
$0(){var w,v
A.ad(this.b,!1).aH(null)
w=this.a
v=w.c
v.toString
w=A.bl(new B.cGu(w),null,x.z)
A.ad(v,!1).ai(w)},
$S:0}
B.cGu.prototype={
$1(d){var w=this.a,v=w.a.c
return new B.Rm(v.a,v.e,w.gcC().a,w.gcC().b,w.gcC().d,w.gcC().c,null)},
$S:z+28}
B.cGA.prototype={
$0(){var w=0,v=A.l(x.H),u=this,t,s
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:A.ad(u.b,!1).aH(null)
t=u.a
s=t.c
s.toString
w=2
return A.b(A.aZ5(s,t.a.c.d,t.gcC().a),$async$$0)
case 2:if(!e&&t.c!=null)t.c.a_(x.q).f.aJ(A.cI(null,null,null,null,null,D.v,null,A.d("Mapa mental deste artigo ainda n\xe3o est\xe1 pronto.",null,null,null,null,null,null,null,null,null),null,D.a9,null,null,null,null,null,null,null,null,null,null))
return A.j(null,v)}})
return A.k($async$$0,v)},
$S:2}
B.cGB.prototype={
$0(){var w,v
A.ad(this.b,!1).aH(null)
w=this.a
v=w.c
v.toString
w=A.bl(new B.cGt(w),null,x.z)
A.ad(v,!1).ai(w)},
$S:0}
B.cGt.prototype={
$1(d){var w=this.a,v=w.a.c
return new B.Ri(v.a,v.e,w.gcC().a,w.gcC().b,w.gcC().d,w.gcC().c,null)},
$S:z+29}
B.cGC.prototype={
$0(){var w,v
A.ad(this.b,!1).aH(null)
w=this.a
v=w.c
v.toString
A.tB(v,new B.cGs(w),"")},
$S:0}
B.cGs.prototype={
$0(){var w=this.a.c
w.toString
return A.ad(w,!1).ai(A.bl(new B.cGp(),null,x.z))},
$S:0}
B.cGp.prototype={
$1(d){return D.fV},
$S:52}
B.cGD.prototype={
$0(){var w,v
A.ad(this.b,!1).aH(null)
w=this.a
v=w.c
v.toString
w=A.bl(new B.cGr(w),null,x.z)
A.ad(v,!1).ai(w)},
$S:0}
B.cGr.prototype={
$1(d){var w=this.a,v=w.a.c,u=w.gcC()
w=w.a.c
return new B.ZW(v.r,u.a,w.a,w.e,w.d,A.GH(w),null)},
$S:z+30}
B.cGE.prototype={
$0(){var w,v
A.ad(this.b,!1).aH(null)
w=this.a
v=w.c
v.toString
w=A.bl(new B.cGq(w),null,x.z)
A.ad(v,!1).ai(w)},
$S:0}
B.cGq.prototype={
$1(d){var w,v,u,t=this.a,s=t.a.c,r=s.e
r=r.length!==0?r:s.d
w=t.gcC()
v=A.a([],x.ka)
t=t.a.e
t=J.aj(t)
while(t.t()){u=t.gC(t)
v.push(new A.aQi(u.a,u.c))}return new A.BI(r,s.r,s.a,w.a,v,null)},
$S:488}
B.cGF.prototype={
$0(){A.ad(this.b,!1).aH(null)
var w=this.a
w.OP(w.gcC().a+" "+w.gcC().c,"Artigo copiado.")},
$S:0}
B.cH4.prototype={
$1(d){return new B.a__(this.a,null)},
$S:z+31}
B.cH5.prototype={
$1(d){var w=null,v=this.a,u=x.p
return A.ua(D.w,A.r(w,A.ch(!0,A.bn(!0,w,A.a([A.aR(A.r(w,w,D.h,w,w,new A.u(D.f.j(0.22),w,w,A.p(999),w,w,D.k),w,4,w,D.fK,w,w,w,40),w,w,w),A.M(A.a([A.Z(A.x(A.a([C.ebO,A.d(F.kn(v.gcC().a)+" \xb7 "+v.a.c.a,w,w,w,w,w,D.mL,w,w,w)],u),D.n,w,D.d,D.e,0,D.i),1),A.b5(w,w,w,w,C.a33,w,w,new B.cH0(d),w,w,w,"Fechar praticar",w)],u),D.j,w,D.d,D.e,0,w,w),D.K,v.n8(D.nx,"Quest\xf5es","Treine com quest\xf5es deste tema",D.o,new B.cH1(v,d)),D.X,v.n8(D.mi,"Flashcards","Memorize com revis\xe3o r\xe1pida",L.cp,new B.cH2(v,d)),D.X,v.n8(D.ch,"Li\xe7\xf5es","Estude a aula guiada do artigo",D.aj,new B.cH3(v,d))],u),w,w,AE.Dq,w,w,D.B,!1),D.W,!1),D.h,w,w,C.WD,w,w,w,w,w,w,w,w),0.9,w)},
$S:230}
B.cH0.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
B.cH1.prototype={
$0(){var w,v
A.ad(this.b,!1).aH(null)
w=this.a.c
w.toString
v=A.bl(new B.cH_(),null,x.z)
A.ad(w,!1).ai(v)},
$S:0}
B.cH_.prototype={
$1(d){return D.auJ},
$S:489}
B.cH2.prototype={
$0(){var w,v
A.ad(this.b,!1).aH(null)
w=this.a.c
w.toString
v=A.bl(new B.cGZ(),null,x.z)
A.ad(w,!1).ai(v)},
$S:0}
B.cGZ.prototype={
$1(d){return D.I5},
$S:490}
B.cH3.prototype={
$0(){var w,v
A.ad(this.b,!1).aH(null)
w=this.a
v=w.c
v.toString
w=A.bl(new B.cGY(w),null,x.z)
A.ad(v,!1).ai(w)},
$S:0}
B.cGY.prototype={
$1(d){var w=this.a
return new B.QN(w.a.c,w.gcC(),null)},
$S:z+32}
B.cHJ.prototype={
$0(){return this.a.w="Artigo"},
$S:0}
B.cHM.prototype={
$0(){var w,v=this.a,u=this.b
v.Q=u
w=x.N
v.z=u.length===0?A.au(w):A.dU([v.gcC().a],w)
v.as=null},
$S:0}
B.cGH.prototype={
$1(d){return!this.a.bBQ(d,this.b.b)},
$S:z+1}
B.cGI.prototype={
$0(){return this.a.CW=this.b.b.d},
$S:0}
B.cHG.prototype={
$1(d){var w=this.a
return d.a===w.a&&w.b<d.c&&d.b<w.c},
$S:z+1}
B.cHH.prototype={
$2(d,e){var w=d.a,v=e.a
return w!==v?D.m.ab(w,v):D.m.ab(d.b,e.b)},
$S:z+33}
B.cHm.prototype={
$1(d){return d.a===this.a&&this.b<d.c&&d.b<this.c},
$S:z+1}
B.cHn.prototype={
$1(d){var w=d.b
return w.a===this.a&&this.b<w.c&&w.b<this.c},
$S:z+34}
B.cHc.prototype={
$0(){return this.a.ay=!1},
$S:0}
B.cHd.prototype={
$0(){var w=this.a
w.ay=w.ax=w.at=!0
w.cx=""
w.cy=C.lw},
$S:0}
B.cHg.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new B.cH9(w,d))},
$S:3}
B.cH9.prototype={
$0(){return this.a.cx=this.b},
$S:0}
B.cHf.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.l(new B.cHa(w,d))
w.bHO(d)},
$S:3}
B.cHa.prototype={
$0(){var w=this.a
w.ay=!1
w.cx=this.b},
$S:0}
B.cHe.prototype={
$1(d){var w=null,v=this.a
if(v.c==null)return
v.l(new B.cHb(v))
v.c.a_(x.q).f.aJ(A.cI(w,w,w,w,w,D.v,w,A.d(d+". Confira a permissao do microfone.",w,w,w,w,w,w,w,w,w),w,D.a9,w,w,w,w,w,w,w,w,w,w))},
$S:3}
B.cHb.prototype={
$0(){return this.a.ay=!1},
$S:0}
B.cHh.prototype={
$0(){return this.a.ay=!1},
$S:0}
B.cHi.prototype={
$0(){return this.a.ay=!1},
$S:0}
B.cHK.prototype={
$0(){return this.a.cy=this.b.a},
$S:0}
B.cHF.prototype={
$0(){var w=this.a
w.ay=w.ax=w.at=!1
w.as=null
w.cy=C.lw
w.cx=""},
$S:0}
B.cGX.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=null,n=A.ab(d,D.T,x.w).w,m=this.a,l=x.p,k=A.a([C.eed,D.a6,m.n8(D.nv,"Grifo manual","Passe a canetinha sobre o trecho, sem menu de sele\xe7\xe3o",D.h0,new B.cGO(m,d)),D.X,m.n8(BP.v_,"Grifar por voz","Fale o trecho e a cor, por exemplo: grifa de amarelo...",D.ai,new B.cGP(m,d))],l),j=this.b
if(j.length!==0)D.c.v(k,A.a([D.bJ,new B.axV(j,new B.cGQ(d,this.c),o)],l))
if(J.cf(m.Q)){j=A.d("Grifos deste artigo ("+J.aq(m.Q)+")",o,o,o,o,o,D.bi,o,o,o)
w=A.a([],l)
for(v=J.aj(m.Q),u=x.s;v.t();){t=v.gC(v)
s=C.my.h(0,t.d)
s=A.r(o,o,D.h,o,o,new A.u(s==null?o:s.j(0.95),o,o,o,o,o,D.ae),o,22,o,o,o,o,o,22)
r=t.e
r=A.d(r.length===0?"Trecho grifado":r,o,2,D.y,o,o,o,o,o,o)
q=A.a([t.f==="voz"?"Por voz":"Manual"],u)
p=t.r
if(p.length!==0)q.push(p)
p=t.w
if(p.length!==0)q.push(new A.aa(p,new B.cGR(),A.a3(p).i("aa<1,c>")).a3(0," "))
w.push(A.hZ(!1,o,!0,o,!0,o,o,o,!0,o,o,s,o,o,o,o,new B.cGS(m,d,t),!1,o,o,o,o,o,A.d(D.c.a3(q," \xb7 "),o,2,D.y,o,o,o,o,o,o),o,r,A.b5(o,o,o,o,C.a3Q,o,o,new B.cGT(m,d,t),o,o,o,"Remover este grifo",o),o))}w=A.bn(!0,o,w,o,o,o,o,o,D.B,!0)
v=A.a([],l)
for(u=J.bB(m.Q,new B.cGU(),x.N).dd(0),u=A.dc(u,u.r,A.N(u).c),t=u.$ti.c;u.t();){s=u.d
if(s==null)s=t.a(s)
v.push(A.dr(A.d("Apagar "+s,o,o,o,o,o,o,o,o,o),o,o,o,new B.cGV(m,d,s),o,o))}v.push(A.dr(C.eiW,o,o,o,new B.cGW(m,d),o,o))
D.c.v(k,A.a([D.K,new A.bW(D.a8,o,o,j,o),D.M,new A.b4(C.aHu,w,o),A.cs(D.az,v,D.aM,o,0,8)],l))}return A.ch(!0,new A.b4(new A.az(0,1/0,0,n.a.b*0.86),A.dJ(new A.B(C.b3Y,A.x(k,D.j,o,D.d,D.E,0,D.i),o),o,D.H,o,o,o,o,!1,D.B),o),D.W,!0)},
$S:46}
B.cGO.prototype={
$0(){A.ad(this.b,!1).aH(null)
var w=this.a
w.l(new B.cGN(w))},
$S:0}
B.cGN.prototype={
$0(){var w=this.a
w.at=!0
w.ax=!1},
$S:0}
B.cGP.prototype={
$0(){A.ad(this.b,!1).aH(null)
this.a.Gn()},
$S:0}
B.cGQ.prototype={
$1(d){A.ad(this.a,!1).aH(null)
A.I6(new B.cGM(this.b,d),x.P)},
$S:z+35}
B.cGM.prototype={
$0(){var w=this.a
if(w.e!=null)B.eb9(w,this.b)},
$S:11}
B.cGR.prototype={
$1(d){return"#"+d},
$S:7}
B.cGS.prototype={
$0(){A.ad(this.b,!1).aH(null)
A.I6(new B.cGL(this.a,this.c),x.H)},
$S:0}
B.cGL.prototype={
$0(){return this.a.uP(this.b)},
$S:2}
B.cGT.prototype={
$0(){var w,v
A.ad(this.b,!1).aH(null)
w=this.a
v=J.bG(w.Q,new B.cGK(this.c))
v=A.G(v,v.$ti.i("J.E"))
w.RY(v,"Grifo removido")},
$S:0}
B.cGK.prototype={
$1(d){return d!==this.a},
$S:z+1}
B.cGU.prototype={
$1(d){return d.d},
$S:z+36}
B.cGV.prototype={
$0(){var w,v,u
A.ad(this.b,!1).aH(null)
w=this.a
v=this.c
u=J.bG(w.Q,new B.cGJ(v))
u=A.G(u,u.$ti.i("J.E"))
w.RY(u,"Grifos "+v+" apagados")},
$S:0}
B.cGJ.prototype={
$1(d){return d.d!==this.a},
$S:z+1}
B.cGW.prototype={
$0(){A.ad(this.b,!1).aH(null)
this.a.RY(C.lw,"Grifos apagados")},
$S:0}
B.cHV.prototype={
$0(){var w=0,v=A.l(x.H),u=this,t,s
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.b(B.a7r(t.a.c.a+"-"+t.gcC().a),$async$$0)
case 2:s=e
if(t.c!=null)t.l(new B.cHU(t,s))
w=3
return A.b(B.b_v(t.a.c,t.gcC(),s.k(0,t.a.c.a+"-"+t.gcC().a)),$async$$0)
case 3:return A.j(null,v)}})
return A.k($async$$0,v)},
$S:2}
B.cHU.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.cHW.prototype={
$0(){var w=this.a
return w.l(new B.cHT(w))},
$S:0}
B.cHT.prototype={
$0(){var w=this.a
return w.dx=!w.dx},
$S:0}
B.cHX.prototype={
$0(){var w=this.a
return w.OP(w.a.c.w,"Endere\xe7o oficial copiado.")},
$S:0}
B.cI1.prototype={
$0(){var w,v=this,u=v.b
if(u!=="Artigo"&&v.a.at)v.a.aB1()
w=v.a
w.l(new B.cHS(w,u))},
$S:0}
B.cHS.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.cI2.prototype={
$2(d,e){var w,v,u=$.cE(),t=u.gf0(),s=!1
if(t!=null){w=t.a
v=this.a
if(w===v.gHM()||w===v.gQ1()){w=u.r||u.w
s=w}}e.toString
return new A.DX(e,s,D.o,72,null)},
$S:1227}
B.cI3.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
B.cI4.prototype={
$2(d,e){var w=$.cE().gf0(),v=this.a,u=!0
if(!v.gml())if(w!=null){u=w.a
u=u!==v.gHM()&&u!==v.gQ1()}if(u)return D.b7
return A.dRb(new B.cHR(v),null,null,!0,null)},
$S:67}
B.cHR.prototype={
$0(){var w=$.aJ.aR$.x.h(0,this.a.p4)
if(w!=null)A.qX(w,0.32,D.iP,D.d9,D.dv)},
$S:0}
B.cI8.prototype={
$3(d,e,f){var w,v=null
if(e){w=D.bV.j(0.55)
w=A.x(A.a([A.aX(!1,D.G,!0,v,A.b5(v,v,v,v,C.bsb,v,v,new B.cHQ(this.a),v,v,v,"Voltar ao topo",v),D.h,D.x,6,v,v,new A.hf(0,new A.as(w,1,D.D,-1)),v,v,D.S),D.X],x.p),D.d4,v,D.d,D.E,0,D.i)}else w=D.b7
return w},
$S:1228}
B.cHQ.prototype={
$0(){return this.a.ok.eI(0,D.d9,D.dv)},
$S:0}
B.cI5.prototype={
$1(d){return this.a.ahK(1)},
$S:3}
B.cI6.prototype={
$0(){return this.a.ahK(-1)},
$S:0}
B.cI7.prototype={
$0(){return this.a.ahK(1)},
$S:0}
B.cHY.prototype={
$0(){return this.a.Gi(1)},
$S:0}
B.cHZ.prototype={
$0(){return this.a.Gi(-1)},
$S:0}
B.cI_.prototype={
$0(){var w=this.a
return w.l(new B.cHP(w))},
$S:0}
B.cHP.prototype={
$0(){var w=this.a
return w.fr=!w.fr},
$S:0}
B.cI0.prototype={
$0(){var w,v=this.a,u=this.b
v.l(new B.cHN(v,u))
w=v.cy
if(w.length!==0){v.l(new B.cHO(v))
v.Gq(w,u.a)}else if(v.as!=null&&!v.ax)v.bcK(u.a)},
$S:0}
B.cHN.prototype={
$0(){var w=this.a
w.CW=this.b.a
w.ch=!0},
$S:0}
B.cHO.prototype={
$0(){return this.a.cy=C.lw},
$S:0}
B.cNx.prototype={
$0(){return A.dq(this.a)},
$S:0}
B.cNy.prototype={
$0(){var w=this.c
return AG.TZ(this.b,AH.dQh(null,D.o,D.uZ,null,w.d,w.e,"P\xedlula do artigo \xb7 "+this.a.a.c.a,w.a+" \xb7 "+w.b,w.c))},
$S:0}
B.dLa.prototype={
$2(d,e){var w=this.a,v=w.a
return w.a=A.a6(v,d,e)},
$S:31}
B.dN8.prototype={
$0(){return this.a},
$S:z+37}
B.dN9.prototype={
$2(d,e){var w=this,v=w.a,u=w.b,t=w.c,s=w.d,r=w.e,q=B.dWx(d.b,v,t,u,s,r),p=D.m.ab(B.dWx(e.b,v,t,u,s,r),q)
return p!==0?p:D.m.ab(d.a,e.a)},
$S:z+38}
B.dCR.prototype={
$1(d){return d.a.length!==0},
$S:z+14}
B.dxP.prototype={
$1(d){return d.length>=4},
$S:1}
B.dxQ.prototype={
$1(d){return"titulo.ilike.%"+d+"%"},
$S:7}
B.dxR.prototype={
aXw(d){var w=0,v=A.l(x.L),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$$1=A.h(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:g=d.a
f=A.a(["id","video_id","titulo","sobre_aula","duracao_segundos","ordem",g==="areas"?"thumb":"thumbnail"],x.s)
if(d.r)f.push("area")
q=D.c.a3(f,",")
t=4
w=7
return A.b(r.a.a0(d.d).aD(0,q).jP(r.b).bB(120).aF(0,D.bf),$async$$1)
case 7:p=a1
o=A.a([],x.R)
for(f=J.aj(p),k=x.N,j=x.z;f.t();){n=f.gC(f)
i=V.b3q(g,A.bQ(n,k,j))
J.be(o,new B.mI(i.c,i.d,i.r,i.f,i.z,null,0))}u=o
w=1
break
t=2
w=6
break
case 4:t=3
e=s.pop()
m=A.a0(e)
l=A.ak(e)
u=C.pj
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$1,v)},
$1(d){return this.aXw(d)},
$S:z+40}
B.dsk.prototype={
$0(){var w=this.a
w.f=!0
w.e=null},
$S:0}
B.dsl.prototype={
$0(){var w=this.a
w.d=this.b
w.f=!1},
$S:0}
B.dsm.prototype={
$0(){var w=this.a
w.e=this.b
w.f=!1},
$S:0}
B.dsh.prototype={
$1(d){var w=this.a
return new B.Rn(w.a,w.b,null)},
$S:z+41}
B.dsj.prototype={
$0(){return this.a.bdk(this.b)},
$S:0}
B.dsi.prototype={
$3(d,e,f){return C.aXx},
$S:65}
B.dsn.prototype={
$0(){return this.a.Df(!0)},
$S:0}
B.dso.prototype={
$0(){return A.dq(this.a)},
$S:0}
B.dsp.prototype={
$0(){return this.a.Df(!0)},
$S:0}
B.dsq.prototype={
$0(){return this.a.Df(!0)},
$S:2}
B.cDj.prototype={
$1(d){var w=this.a
w.l(new B.cDi(w,d))},
$S(){return this.a.$ti.i("~(1)")}}
B.cDi.prototype={
$0(){var w=this.a,v=w.a
v.toString
w.e===$&&A.f()
w.e=new A.fG(C.Zy,this.b,null,null,v.$ti.i("fG<1>"))},
$S:0}
B.cDl.prototype={
$2(d,e){var w=this.a
w.l(new B.cDg(w,d,e))},
$S:21}
B.cDg.prototype={
$0(){var w=this.a,v=w.a
v.toString
w.e===$&&A.f()
w.e=new A.fG(C.Zy,null,this.b,this.c,v.$ti.i("fG<1>"))},
$S:0}
B.cDk.prototype={
$0(){var w=this.a
w.l(new B.cDh(w))},
$S:0}
B.cDh.prototype={
$0(){var w,v=this.a
v.a.toString
w=v.e
w===$&&A.f()
v.e=new A.fG(D.ng,w.b,w.c,w.d,w.$ti)},
$S:0}
B.cgv.prototype={
$1(d){var w,v
if(d.k(0,D.ay)&&d.k(0,D.ax)){w=this.a.gCf().k3
return A.bK(31,w.J()>>>16&255,w.J()>>>8&255,w.J()&255)}if(d.k(0,D.ax))return null
if(d.k(0,D.ay)){w=this.a.gCf()
v=w.Q
return v==null?w.y:v}return null},
$S:27}
B.btc.prototype={
$1(d){return d.b},
$S:z+42}
B.btd.prototype={
$0(){return new B.IU(this.a,A.au(x.cj))},
$S:z+43}
B.bta.prototype={
$0(){return this.aX4()},
aX4(){var w=0,v=A.l(x.ld),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$$0=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:j={}
if(!r.b){n=r.a
n=n.c!=null||n.d!=null}else n=!1
if(n){u=null
w=1
break}q=null
j.a=null
t=4
n=r.a
m=n.a
l=r.c
w=7
return A.b(m.u4(new B.bt9(j,n,l)),$async$$0)
case 7:q=e
A.GN().$1("PdfDocument initial load: "+m.b.n(0)+" ("+l.gzx()+" ms)")
t=2
w=6
break
case 4:t=3
i=s.pop()
p=A.a0(i)
o=A.ak(i)
n=r.a
n.d=p
n.e=o
m=n.c
if(m!=null)m.p()
n.c=null;++n.f
n.an()
j=j.a
j=j==null?null:j.amw(A.cy(0,r.c.gE2(),0,0,0))
u=j
w=1
break
w=6
break
case 3:w=2
break
case 6:n=r.a
w=$.dOi().h(0,n.a)!==n?8:9
break
case 8:w=10
return A.b(q.p(),$async$$0)
case 10:j=j.a
u=j==null?null:j.amw(A.cy(0,r.c.gE2(),0,0,0))
w=1
break
case 9:n.b_2(q)
j=j.a
u=j==null?null:j.amw(A.cy(0,r.c.gE2(),0,0,0))
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$0,v)},
$S:z+44}
B.bt9.prototype={
$2(d,e){var w=this.b
w.r=d
w.w=e
w.an()
this.a.a=new B.IV(d,e,A.cy(0,this.c.gE2(),0,0,0))},
$1(d){return this.$2(d,null)},
$S:1229}
B.bt8.prototype={
$0(){var w=this.a
w.b.H(0,this.b)
w.RF()
return null},
$S:0}
B.dLN.prototype={
$1(d){return this.aXD(d)},
aXD(d){var w=0,v=A.l(x.ev),u,t,s
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:t=J
s=D.eq
w=3
return A.b($.p9().eX(0,d),$async$$1)
case 3:u=t.nz(s.gd4(f))
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$$1,v)},
$S:1230}
B.bto.prototype={
$0(){var w=this,v=w.a.a,u=w.Q?1073741824:0
return w.b.Lz(w.z,w.x,w.as,v&3221225471|u,w.w,w.r,w.f,w.at,w.y,w.e,w.c,w.d)},
$S:z+45}
B.dLS.prototype={
$1(d){if($.dze.a!==0){A.GN().$1("pdfrx: Context menu event prevented because PdfViewer has focus.")
d.preventDefault()}else A.GN().$1("pdfrx: Context menu event allowed.")},
$S:13}
B.bu3.prototype={
$0(){var w=0,v=A.l(x.P),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$$0=A.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:d=q.a
if(d.a){w=1
break}if($.dRw==null){k=b.G.document.querySelector('meta[name="pdfium-wasm-module-url"]')
$.dRw=k==null?null:k.content}j=b.G
i=B.dRu("pdfium_worker.js")
h=B.dRu("pdfium.wasm")
g=new j.Blob(x.dM.a(A.bI(A.a(['const pdfiumWasmUrl="'+h+'";importScripts("'+i+'");'],x.s))),{type:"application/javascript"})
j.pdfiumWasmWorkerUrl=j.URL.createObjectURL(g)
f=j.document.createElement("script")
f.type="text/javascript"
f.charset="utf-8"
f.async=!0
f.type="module"
f.src=B.dRu("pdfium_client.js")
p=f
j.document.querySelector("head").appendChild(p)
o=new A.bC(new A.aT($.b9,x.j_),x.jk)
j=x.gX.c
n=A.G3(p,"load",new B.bu1(o),!1,j)
m=A.G3(p,"error",new B.bu2(o),!1,j)
t=4
w=7
return A.b(o.a,$async$$0)
case 7:r.push(6)
w=5
break
case 4:t=3
a0=s.pop()
l=A.a0(a0)
j=A.aS("Failed to load pdfium_client.js from "+A.n(A.aW(p,"src"))+": "+A.n(l))
throw A.y(j)
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
w=8
return A.b(J.a3W(n),$async$$0)
case 8:w=9
return A.b(J.a3W(m),$async$$0)
case 9:w=r.pop()
break
case 6:j=A.H(x.X,x.z)
j.m(0,"withCredentials",!1)
w=10
return A.b(B.zi("init",j),$async$$0)
case 10:d.a=!0
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$0,v)},
$S:28}
B.bu1.prototype={
$1(d){return this.a.dM(0)},
$S:8}
B.bu2.prototype={
$1(d){return this.a.i9(d)},
$S:8}
B.bu4.prototype={
$1(d){return B.zi("loadDocumentFromUrl",A.a5(["url",this.a,"password",d,"useProgressiveLoading",this.b],x.X,x.z))},
$S:491}
B.bu5.prototype={
$0(){var w=this.a.a
if(w!=null)w.b.unregisterCallback(w.a)
return null},
$S:0}
B.bu6.prototype={
$2(d,e){return this.a.$2(d,e)},
$S:136}
B.bu7.prototype={
$1(d){var w,v,u,t=this,s=A.H(x.X,x.z)
J.bo(s,"url",t.b.n(0))
J.bo(s,"password",d)
J.bo(s,"useProgressiveLoading",t.c)
u=t.a.a
if(u!=null)J.bo(s,"progressCallbackId",u.a)
J.bo(s,"preferRangeAccess",t.d)
w="headers"
v=t.e
if(v!=null)J.bo(s,w,v)
J.bo(s,"withCredentials",t.f)
return B.zi("loadDocumentFromUrl",s)},
$S:491}
B.cqa.prototype={
$0(){return B.zi("loadOutline",this.a.gSH())},
$S:224}
B.cqb.prototype={
$1(d){return B.e7b(d)},
$S:z+12}
B.cq3.prototype={
$1(d){return B.e7b(d)},
$S:z+12}
B.cqf.prototype={
$0(){var w=0,v=A.l(x.P),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7
var $async$$0=A.h(function(a8,a9){if(a8===1)return A.i(a9,v)
for(;;)switch(w){case 0:s=t.d,r=s!=null,q=t.a,p=x.j,o=t.c,n=x.Y,m=x.t,l=t.b,k=x.g5,j=x.g6,i=t.e
case 3:if(q.d){w=1
break}h=q.Q
h===$&&A.f()
g=B.eA9(h,l)
if(g.length===0){if(!q.d&&!q.f){q.f=!0
s=q.y
r=new B.Pq()
if(s.c)A.aF(A.aS(y.r))
q=s.b
if((q.c&4)===0)s.wD(r)
if(!q.gnb())A.aF(q.n_())
q.lC(r)}w=1
break}h=q.Q
f=D.c.j9(g,C.aLK)
e=A.a([],m)
for(d=f+1;d<h.length;++d)if(h[d].giS())e.push(d)
w=5
return A.b(q.a3l(new B.cqc(q,f,e,g,o),n),$async$$0)
case 5:a0=a9
if(a0==null){w=1
break}e=J.P(a0)
a1=B.dT_(q,p.a(e.h(a0,"pages")))
a2=q.Q
a2=A.a(a2.slice(0),A.a3(a2))
a2.$flags=1
a3=a2
for(a2=a1.length,a4=0;a4<a1.length;a1.length===a2||(0,A.I)(a1),++a4){a5=a1[a4]
a6=a5.gc_()-1
if(a6<a3.length&&a6<h.length&&a3[a6]===h[a6])a3[a6]=a5}q.aJT(a3,!1)
q.Wq(e.h(a0,"missingFonts"))
if(a1.length===0){w=1
break}h=q.Q
a7=new A.S(h,new B.cqd(),A.a3(h).i("S<1>")).gD(0)
w=r?6:7
break
case 6:h=s.$3(a7,q.Q.length,i)
if(!j.b(h)){e=new A.aT($.b9,k)
e.a=8
e.c=h
h=e}w=8
return A.b(h,$async$$0)
case 8:if(!a9){if(D.c.cG(q.Q,new B.cqe()))if(!q.d&&!q.f){q.f=!0
s=q.y
r=new B.Pq()
if(s.c)A.aF(A.aS(y.r))
q=s.b
if((q.c&4)===0)s.wD(r)
if(!q.gnb())A.aF(q.n_())
q.lC(r)}w=1
break}case 7:w=3
break
case 4:case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:28}
B.cqc.prototype={
$0(){var w=this,v=A.c9(w.a.gSH(),x.X,x.z)
v.m(0,"firstPageIndex",w.b)
v.m(0,"loadedPageIndices",w.c)
v.m(0,"pageIndices",w.d)
v.m(0,"loadUnitDuration",D.m.ah(w.e.a,1000))
return B.zi("loadPagesProgressively",v)},
$S:224}
B.cqd.prototype={
$1(d){return d.giS()},
$S:z+4}
B.cqe.prototype={
$1(d){return d.giS()},
$S:z+4}
B.cq9.prototype={
$1(d){if(d>=0&&d<this.a&&!this.b[d].giS())this.c.push(d)},
$S:29}
B.cq7.prototype={
$0(){var w=0,v=A.l(x.P),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:f=t.a
if(f.d){w=1
break}s=f.Q
s===$&&A.f()
r=t.b
if(r)for(q=t.c,p=q.length,o=s.length,n=0;n<p;++n){m=q[n]
if(m<1||m>o)throw A.y(A.he(m,"pageNumbers","Page number is outside the document"))}q=t.c
if(q==null)l=null
else{p=A.a3(q)
o=p.i("eL<1,o>")
o=A.cl(new A.eL(new A.S(q,new B.cq4(r,s),p.i("S<1>")),new B.cq5(),o),o.i("J.E"))
l=A.G(o,A.N(o).c)}if(r&&l.length===0){w=1
break}w=3
return A.b(f.a3l(new B.cq6(f,l),x.Y),$async$$0)
case 3:k=e
if(k==null){w=1
break}q=J.P(k)
j=B.dT_(f,x.j.a(q.h(k,"pages")))
p=f.Q
i=A.a(p.slice(0),A.a3(p))
for(p=j.length,n=0;n<j.length;j.length===p||(0,A.I)(j),++n){h=j[n]
g=h.gc_()-1
if(r)o=g>=i.length||g>=s.length||i[g]!==s[g]
else o=!1
if(o)continue
if(g<i.length)i[g]=h
else i.push(h)}f.aJT(i,!r)
f.Wq(q.h(k,"missingFonts"))
case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:28}
B.cq4.prototype={
$1(d){return!this.a||!this.b[d-1].giS()},
$S:37}
B.cq5.prototype={
$1(d){return d-1},
$S:59}
B.cq6.prototype={
$0(){var w=this.a,v=A.c9(w.gSH(),x.X,x.z),u=this.b
if(u!=null)v.m(0,"pageIndices",u)
w=w.Q
w===$&&A.f()
v.m(0,"currentPagesCount",w.length)
return B.zi("reloadPages",v)},
$S:224}
B.cq8.prototype={
$0(){var w,v=new A.qC(x.eM),u=A.a([],x.nD),t=this.a,s=x.bF,r=0
for(;;){w=t.Q
w===$&&A.f()
if(!(r<w.length))break
u.push(new A.aV(w[r],r,s));++r}v.SM(v,u)
return v},
$S:z+48}
B.cqg.prototype={
$1(d){var w=J.P(d),v=D.l.a8(A.hI(w.h(d,"pageIndex"))),u=w.h(d,"width"),t=w.h(d,"height"),s=D.l.a8(A.hI(w.h(d,"rotation"))),r=A.iU(w.h(d,"isLoaded")),q=A.hI(w.h(d,"bbLeft"))
w=A.hI(w.h(d,"bbBottom"))
return new B.LP(this.a,v+1,u,t,C.cpA[s],r===!0,q,w)},
$S:z+49}
B.cqw.prototype={
$0(){var w=this.a,v=A.c9(w.a.gSH(),x.X,x.z)
v.m(0,"pageIndex",w.c-1)
return B.zi("loadText",v)},
$S:224}
B.cqx.prototype={
$1(d){var w,v,u
x.j.a(d)
w=J.P(d)
v=this.a
u=v.w
v=v.x
return new B.j3(A.fb(w.h(d,0))-u,A.fb(w.h(d,1))-v,A.fb(w.h(d,2))-u,A.fb(w.h(d,3))-v)},
$S:z+50}
B.cqy.prototype={
$0(){var w,v=this,u="formHandle",t=v.b,s=t.a,r=A.c9(s.gSH(),x.X,x.z)
J.bo(r,"renderId",v.c)
w=v.a
J.bo(r,"priority",w.e.a)
J.bo(r,"pageIndex",t.c-1)
J.bo(r,"x",v.d)
J.bo(r,"y",v.e)
J.bo(r,"width",w.a)
J.bo(r,"height",w.b)
J.bo(r,"fullWidth",w.c)
J.bo(r,"fullHeight",w.d)
t=v.f
w=v.r
if(t)w=(w^16777215)>>>0
J.bo(r,"backgroundColor",w)
w=v.w
if(w!=null)J.bo(r,"toneCurve",new Uint16Array(A.jb(w.a)))
w=v.x
J.bo(r,"preserveVectorArtwork",(w&262144)!==0)
J.bo(r,"invert",t)
J.bo(r,"rotation",0)
J.bo(r,"annotationRenderingMode",v.z.a)
J.bo(r,"flags",w)
J.bo(r,u,J.w(s.b,u))
return B.dC8("renderPage","imageBitmap",r,x.bp)},
$S:1233}
B.cqz.prototype={
$1(d){var w=d.b
return w==null?null:w.close()},
$S:1234}
B.dBH.prototype={
$1(d){return A.fb(d)},
$S:587}
B.bk9.prototype={
$0(){},
$S:0}
B.bs2.prototype={
$0(){var w,v=this.a,u=v.c
if(u.a>=4)u.H(0,new A.bs(u,A.N(u).i("bs<1>")).gN(0))
w=A.a([],x.t)
u=v.b
u===$&&A.f()
if(u!=null)new B.bs3(v,this.b,w).$1(u)
D.c.ex(w)
return A.fH(w,x.S)},
$S:1235}
B.bs3.prototype={
$1(d){var w,v,u,t,s,r,q,p=this,o=p.b
if(!d.a.ij(o))return
w=d.d
if(w!=null)for(v=w.length,u=p.a.a,t=p.c,s=0;s<w.length;w.length===v||(0,A.I)(w),++s){r=w[s]
q=u[r].fZ(o)
if(!(q.a>=q.c||q.b>=q.d))t.push(r)}else{o=d.b
o.toString
p.$1(o)
o=d.c
o.toString
p.$1(o)}},
$S:z+5}
B.bs0.prototype={
$1(d){var w
if(this.a){w=this.b
w=d.c>w.a&&d.a<w.c}else{w=this.b
w=d.d>w.b&&d.b<w.d}return w},
$S:358}
B.bs1.prototype={
$1(d){var w,v,u,t,s,r,q=this,p=q.b
if(!p.$1(d.a))return
w=d.d
if(w!=null)for(v=w.length,u=q.a.a,t=q.c,s=0;s<w.length;w.length===v||(0,A.I)(w),++s){r=w[s]
if(p.$1(u[r]))t.push(r)}else{p=d.b
p.toString
q.$1(p)
p=d.c
p.toString
q.$1(p)}},
$S:z+5}
B.bs_.prototype={
$1(d){var w,v,u,t,s,r,q=this,p=q.b
if(!d.a.k(0,p))return
w=d.d
if(w!=null)for(v=w.length,u=q.a.a,t=q.c,s=0;s<w.length;w.length===v||(0,A.I)(w),++s){r=w[s]
if(u[r].k(0,p))t.push(r)}else{p=d.b
p.toString
q.$1(p)
p=d.c
p.toString
q.$1(p)}},
$S:z+5}
B.bs4.prototype={
$1(d){var w,v=this.a,u=v.a,t=Math.max(Math.max(d.a-u,u-d.c),0)
v=v.b
w=Math.max(Math.max(d.b-v,v-d.d),0)
return t*t+w*w},
$S:493}
B.bs5.prototype={
$1(d){var w,v,u,t,s,r,q,p=this,o=p.c,n=p.a
if(o.$1(d.a)>n.b)return
w=d.d
if(w!=null)for(v=w.length,u=p.b.a,t=0;t<w.length;w.length===v||(0,A.I)(w),++t){s=w[t]
r=o.$1(u[s])
q=n.b
if(!(r<q))if(r===q){q=n.a
q=q==null||s<q}else q=!1
else q=!0
if(q){n.a=s
n.b=r}}else{n=d.b
n.toString
v=d.c
v.toString
if(o.$1(n.a)<=o.$1(v.a)){p.$1(n)
p.$1(v)}else{p.$1(v)
p.$1(n)}}},
$S:z+5}
B.brZ.prototype={
$2(d,e){var w,v=this.a.a,u=v[d].gbl(),t=v[e].gbl()
v=this.b
w=v?u.a:u.b
return D.l.ab(w,v?t.a:t.b)},
$S:55}
B.bs7.prototype={
$1(d){return new A.aV(d.gc_(),d,x.p4)},
$S:z+56}
B.bs8.prototype={
$2(d,e){return this.a.b.h(0,d)!==e.c},
$S:z+57}
B.bs9.prototype={
$2(d,e){return this.a.b.h(0,d)!==e.a},
$S:z+58}
B.dLz.prototype={
$1(d){var w=this
return(Math.min(w.a,w.b+d)-Math.max(0,w.c-d))*(Math.min(w.d,w.e+d)-Math.max(0,w.f-d))},
$S:59}
B.dLC.prototype={
$2(d,e){var w=null,v=A.a([C.ff6,A.bz(w,w,w,w,w,w,w,w,w,D.bA," "+A.n(this.a)+"\n\n")],x.k),u=this.b
if(u!=null)v.push(A.bz(w,w,w,w,w,w,w,w,w,D.t5,u.n(0)))
u=A.By(A.p8(),w,-1,-1,w)
u.ae=new B.dLB()
v.push(A.bz(w,w,w,w,w,e.$1(u),w,w,w,w,"\n\nTo replace the error banner, set PdfViewerParams.errorBannerBuilder."))
return B2.dRS(A.eF(A.bz(v,w,w,w,w,w,w,w,w,w,w),w,w,w,C.e5R,w))},
$S:z+59}
B.dLB.prototype={
$0(){B.dW9("https://pub.dev/documentation/pdfrx/latest/pdfrx/PdfViewerParams/errorBannerBuilder.html")},
$S:0}
B.cqH.prototype={
$1(d){var w=A.aw_(d,!0,!1)
if(w==null)return this.a.a.f
return new A.pA(new B.cqG(this.a),null,w,null)},
$S:22}
B.cqG.prototype={
$2(d,e){return this.a.a.f},
$S:67}
B.cqI.prototype={
$2(d,e){var w,v,u,t=e instanceof A.vU
if(t||e instanceof A.AL){w=this.a
v=w.a
u=e.b
if(v.c6b(v.e,u,t)){w.d.E(0,u)
return D.p7}}else if(e instanceof A.It)if(this.a.d.H(0,e.b))return D.p7
return D.p8},
$S:308}
B.bRJ.prototype={
$2(d,e){var w,v,u,t,s,r,q
for(w=this.a,v=this.b,u=this.c,t=d;t<e;++t){s=v[t].c_G(u)
r=w.a
if(!(s<r)){q=!1
if(s===r)if(isFinite(s)){r=w.b
r=r==null||t<r}else r=q
else r=q}else r=!0
if(r){w.b=t
w.a=s}if(s===0)break}},
$S:136}
B.bRI.prototype={
$1(d){var w,v=d*4,u=this.a.f,t=this.b,s=t.a,r=Math.max(Math.max(u[v]-s,s-u[v+2]),0)
t=t.b
w=Math.max(Math.max(u[v+3]-t,t-u[v+1]),0)
return r*r+w*w},
$S:223}
B.bRK.prototype={
$4(d,e,f,g){var w,v,u,t,s,r,q,p=this,o=p.b,n=o.a,m=!0
if(e<n){w=p.a
v=w.a
if(!(g>v))if(g===v){m=w.b
m=m!=null&&e>=m}else m=!1}if(m)return
if(d>=o.d){p.c.$2(e,Math.min(e+f,n))
return}u=D.m.ah(f,2)
t=d*2
s=t+1
o=p.d
r=o.$1(t)
q=o.$1(s)
o=e+u
if(r<=q){p.$4(t,e,u,r)
p.$4(s,o,u,q)}else{p.$4(s,o,u,q)
p.$4(t,e,u,r)}},
$S:1238}
B.bRH.prototype={
$1(d){var w
if(d.b!==this.b)return!1
w=this.a
w.d=w.d-(128+d.a.f.byteLength)
return!0},
$S:z+61}
B.btQ.prototype={
$2(d,e){var w
if(d.a!==this.b)return!1
w=this.a
w.d=w.d-d.b.length
return!0},
$S:z+62}
B.dwB.prototype={
$1(d){return this.aXu(d)},
aXu(d){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o,n
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:n=t.a
if(n.c==null){w=1
break}s=t.b.gav()
if(!(s instanceof A.av)){w=1
break}r=A.dR(s.bP(0,null),D.N)
q=s.gM(0)
p=s.gM(0)
o=A.wk(r,A.dR(s.bP(0,null),new A.v(q.a,p.b)))
w=!J.A(n.d,o)?3:4
break
case 3:n.d=o
r=n.a.d.$1(new B.a7V(o))
w=5
return A.b(x.p8.b(r)?r:A.db(r,x.H),$async$$1)
case 5:if(n.c!=null)n.l(new B.dwA())
case 4:case 1:return A.j(u,v)}})
return A.k($async$$1,v)},
$S:495}
B.dwA.prototype={
$0(){},
$S:0}
B.btv.prototype={
$1(d){return this.a.a+d},
$S:59}
B.bF9.prototype={
$2(d,e){return this.a?d:e},
$S:83}
B.bFa.prototype={
$2(d,e){return this.a?e:d},
$S:83}
B.bte.prototype={
$0(){var w=this.a
w.x=!1
if(!w.y)w.an()},
$S:0}
B.cqF.prototype={
$0(){return this.a.beh(this.b)},
$S:0}
B.cqA.prototype={
$1(d){var w=this.a
if(w.ax||this.b!==w.f)return
w.fx=d
w.cy=!1
w.an()},
$S:33}
B.cqC.prototype={
$1(d){return this.aXk(d)},
aXk(b1){var w=0,v=A.l(x.P),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
var $async$$1=A.h(function(b2,b3){if(b2===1){s.push(b3)
w=t}for(;;)switch(w){case 0:a9=q.b
b0=q.a
if(a9!==b0.f){w=1
break}k=!q.c
j=new A.ys()
$.zD()
j.jX(0)
b0.cy=!0
i=b1.Q
i===$&&A.f()
h=b0.cx=i.length
if(b0.w.length!==h){b0.r=new B.wK(h,null,P.rk,A.N(b0).i("wK<z9.T>"))
b0.w=A.dh(h,!1,!1,x.y)
b0.dy=!1
b0.Q=0
b0.id.a6(0)
b0.ch=b0.ay=null}if(h===0){b0.cy=!1
b0.an()
w=1
break}g=b0.aFv(b1.Q),i=b0.id,f=A.N(b0).i("q<z9.T>"),e=q.d,d=e.e,a0=x.H,a1=e.a,a2=b0.b.a,e=e.c
case 3:if(!(g!=null)){w=5
break}g.gc_()
b0.as=g.gc_()
if(a9!==b0.f){w=1
break}if(g.giS())i.E(0,g.gc_())
p=null
w=6
return A.b(b0.a8r(g.gc_()),$async$$1)
case 6:a3=b3
p=a3
if(a9!==b0.f){w=1
break}if(p==null)b0.dy=!0
i.E(0,g.gc_())
o=A.a([],f)
n=!1
w=p!=null?7:8
break
case 7:a4=B.eDg(p,a1,!0)
a4=new A.v3(a4)
t=9
case 12:w=14
return A.b(a4.t(),$async$$1)
case 14:if(!b3){w=13
break}m=a4.gC(0)
if(a9!==b0.f){r=[1]
w=10
break}l=d
if(l!=null){a5=b0.r.b
a5=a5==null?null:a5.b
if(a5==null)a5=0
a5=a5+J.aq(o)>=l}else a5=!1
if(a5){n=!0
w=13
break}J.be(o,m)
w=D.m.a4(J.aq(o),128)===0?15:16
break
case 15:w=17
return A.b(A.fK(D.Z,null,a0),$async$$1)
case 17:if(a9!==b0.f){r=[1]
w=10
break}case 16:w=12
break
case 13:r.push(11)
w=10
break
case 9:r=[2]
case 10:t=2
w=18
return A.b(a4.T(0),$async$$1)
case 18:w=r.pop()
break
case 11:case 8:if(a9!==b0.f){w=1
break}a6=g.gc_()-1
if(J.aq(o)!==0){a7=b0.r.aF1(a6).a
a8=b0.ay
if(a8!=null&&a8>=a7)b0.ay=a8+J.aq(o)
a4=b0.r
a5=a4.a
b0.r=new B.wK(a5,a4.agU(a4.b,0,a5,a6,o),P.rk,a4.$ti)}else a7=0
if(!n){a4=b0.w
a4.$flags&2&&A.bM(a4)
a4[a6]=!0;++b0.Q}a4=!n&&b0.Q<h
b0.cy=a4
a5=!0
if(b0.Q!==1)if(a4){a4=g.gc_()
a5=b0.x
a4=a4===(a5==null?null:a5.d)||j.gE2()>=a2}else a4=a5
else a4=a5
if(a4){b0.an()
a4=j.b
j.a=a4==null?$.aaH.$0():a4}if(a9!==b0.f){w=1
break}if(J.aq(o)!==0&&k){if(e){b0.ay=a7
b0.ch=null
b0.xf(a7)}k=!1}if(n){w=1
break}case 4:g=b0.aFv(b1.Q)
w=3
break
case 5:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$1,v)},
$S:z+64}
B.cqB.prototype={
$1(d){var w,v,u,t
if(!(d instanceof B.wb)||this.a.x==null)return
w=this.a
v=w.cx
if(v!=null){u=d.a.Q
u===$&&A.f()
t=u.length!==v}else t=!1
if(!t){v=d.b
u=w.id
u=new A.bs(v,A.N(v).i("bs<1>")).aO(0,u.gdN(u))
v=u}else v=!0
if(v)w.aIr()},
$S:z+7}
B.cqE.prototype={
$1(d){return this.aXl(d)},
aXl(d){var w=0,v=A.l(x.Q),u,t=this,s,r,q,p,o,n
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:o=t.b
n=t.a
if(o!==n.f){u=null
w=1
break}s=d.Q
s===$&&A.f()
r=t.c
q=s[r-1]
w=q.giS()?3:5
break
case 3:f=q
w=4
break
case 5:w=6
return A.b(B.azE(q,t.d),$async$$1)
case 6:case 4:p=f
if(p==null||o!==n.f){u=null
w=1
break}if(n.x!=null)n.id.E(0,r)
u=B.e2N(d).eX(0,p)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$$1,v)},
$S:z+66}
B.cqD.prototype={
$0(){return D.c.H(this.a.k2,this.b)},
$S:0}
B.csN.prototype={
$1(d){var w=this.a
w.c=!1
w.eP(0)},
$S:5}
B.btR.prototype={
$0(){var w=this.a.a
w=w==null?null:B.eAy(w)
return w==null?C.RC:w},
$S:z+67}
B.cql.prototype={
$1(d){return d.b.gaob()},
$S:z+68}
B.cqm.prototype={
$1(d){return d.a},
$S:z+69}
B.cqn.prototype={
$1(d){return d.b.gaob()},
$S:z+70}
B.cqo.prototype={
$1(d){return d.a},
$S:z+71}
B.cqj.prototype={
$0(){return A.a([],x.nN)},
$S:z+72}
B.cqp.prototype={
$1(d){return d>this.a},
$S:37}
B.cqv.prototype={
$2(d,e){return d==null||!e.giS()||d.d===A.n(e.gde(e))+"x"+A.n(e.gbd(e))+"/"+e.gm3().a},
$S:z+73}
B.cqu.prototype={
$1(d){var w,v,u=this.b.Q
u===$&&A.f()
if(d>u.length)return!0
w=u[d-1]
u=this.c
v=this.a
return!u.$2(v.c.h(0,d),w)||!u.$2(v.e.h(0,d),w)},
$S:37}
B.cqk.prototype={
$1(d){return d.d===this.a},
$S:z+74}
B.cqq.prototype={
$2(d,e){var w=this.a
return J.qd(w.$1(e),w.$1(d))},
$S:55}
B.cqt.prototype={
$1(d){var w=D.m.a8(d.c*d.d*4)
return w},
$S:1240}
B.cqr.prototype={
$2(d,e){return d+this.a.$1(e.a)},
$S:z+75}
B.cqs.prototype={
$2(d,e){return d+this.a.$1(e.a)},
$S:z+76}
B.cqX.prototype={
$1(d){this.a.a.toString
return null},
$S:633}
B.cr_.prototype={
$1(d){var w=d.giX()
return B.e7d(this.a,new A.v(-w.a,-w.b),!0)},
$S:496}
B.cqV.prototype={
$1(d){var w=this.a
w.a.toString
B.eAl(w,d)
w.eB=w.eo!=null&&d.c>0
w.ak2()
w.a.toString
return null},
$S:1242}
B.cqW.prototype={
$1(d){var w,v,u,t=this.a
t.aij()
if(!t.eB){w=t.ge7().a.a[0]
v=t.at
v===$&&A.f()
v=!(w<v.a*0.999)
w=v}else w=!1
if(w)t.eo=null
if(t.as!=null){w=t.ge7()
v=w.a
u=t.as
u.toString
t.en=B.B2(v,u,0)
t.dc=w.a.a[0]
B.eAm(t)}w=t.aBY()
if((w==null?null:w.gd2())!==!0)t.a2i()
t.a.toString
return null},
$S:466}
B.cqY.prototype={
$3(d,e,f){return B.eAi(this.a,d,e,f)},
$S:z+116}
B.cqP.prototype={
$1(d){return d.dR(0,-this.a.a.f.x2,0,1)},
$S:186}
B.cqQ.prototype={
$1(d){return d.dR(0,this.a.a.f.x2,0,1)},
$S:186}
B.cqR.prototype={
$1(d){return d.dR(this.a.a.f.x2,0,0,1)},
$S:186}
B.cqS.prototype={
$1(d){return d.dR(-this.a.a.f.x2,0,0,1)},
$S:186}
B.cqU.prototype={
$1(d){var w,v=$.h9.dc$
v===$&&A.f()
v=v.a
w=A.N(v).i("bp<2>")
if(new A.bp(v,w).k(0,D.kM)||new A.bp(v,w).k(0,D.lz))this.a.a.toString
return!1},
$S:496}
B.cr0.prototype={
$1(d){return B.eAk(this.a,d)},
$S:1244}
B.cqZ.prototype={
$1(d){return B.eAj(this.a,d)},
$S:1245}
B.cqL.prototype={
$0(){var w,v,u=this.b
if(u.r!==0)return
u=u.ge7()
w=this.a.a
v=w.b
w=w.a
u.cd(0,v.ar(0,w.gB(w)))},
$S:0}
B.cqJ.prototype={
$1(d){var w,v,u,t=this,s=t.b,r=new B.cqK(d,s),q=t.c,p=q.a
p.toString
q.a=r.$2(p,t.d)
p=t.e
if(p!=null)v=p.$0()
else{p=q.b
p.toString
u=t.f
u=u==null?null:u+1
v=r.$2(p,u)}w=v
if(w==null){s=s.f
s===$&&A.f()
s.aX(0)
return}q.b=B.za(s,w,t.r,!0)
s=s.ge7()
q=t.a.a
p=q.b
q=q.a
s.cd(0,p.ar(0,q.gB(q)))},
$S:z+78}
B.cqK.prototype={
$2(d,e){var w,v,u
if(e==null||e<1||e>this.a.a.length)return d
v=e-1
u=this.b.x.a[v]
v=this.a.a[v]
w=new A.v(u.a,u.b).al(0,new A.v(v.a,v.b))
v=new A.cX(new Float64Array(16))
v.bR(d)
v.dR(-w.a,-w.b,0,1)
return v},
$S:1246}
B.cqM.prototype={
$0(){var w,v=this.b,u=this.a,t=u.b
t=B.dT4(v,B.eAd(v,u.a,t,this.c),u.b)
t.toString
w=v.as
w.toString
return v.adP(t,u.a,w)},
$S:1247}
B.bY3.prototype={
$0(){var w=this.a.a
if(w.c!=null)w.a.toString},
$S:0}
B.crt.prototype={
$2(d,e){return B.eAA(this.a,d,e)},
$S:310}
B.crs.prototype={
$0(){var w,v=this.a,u=v.gkr().a,t=!0
if(!v.k4)if(!v.id.a){if(!v.k1.a){w=v.k3
w===$&&A.f()
w=u!==w}else w=t
t=w}v.k3=u
v.k4=!1
v.id.a=!1
v.k1.a=!1
if(t){w=v.c!=null
if(w)v.a.toString}else w=!1
if(w)B.jT(v,!1)
return null},
$S:0}
B.cr9.prototype={
$1(d){return d+1},
$S:59}
B.cra.prototype={
$2(d,e){var w=this.a.x.a[e-1].fZ(this.b)
return d+Math.max(0,w.c-w.a)*Math.max(0,w.d-w.b)},
$S:1249}
B.crb.prototype={
$1(d){return d+1},
$S:59}
B.crj.prototype={
$1(d){var w=d.gbl().al(0,this.a.gbl()),v=this.b.mv
return w.a*v.a+w.b*v.b>0},
$S:358}
B.crk.prototype={
$1(d){var w=d.fZ(this.a)
return Math.max(0,w.c-w.a)*Math.max(0,w.d-w.b)},
$S:493}
B.cr8.prototype={
$2(d,e){var w,v,u,t=this.a,s=d.ij(t)
if(s!==e.ij(t))return s?-1:1
if(s){w=this.b
v=J.qd(w.$1(e),w.$1(d))
if(v!==0)return v}w=this.c
u=w.$1(d)
if(u!==w.$1(e))return u?-1:1
return D.l.ab(B.e7i(d,t),B.e7i(e,t))},
$S:1250}
B.crc.prototype={
$2(d,e){var w=this.b.x.a
return this.a.$2(w[e.a-1],w[d.a-1])},
$S:z+79}
B.crd.prototype={
$1(d){return!this.a.k(0,d)},
$S:37}
B.cre.prototype={
$4(d,e,f,g){var w=this.a.a.f.at
if(e.gde(e)>w||e.gbd(e)>w)return Math.min(w/e.gde(e),w/e.gbd(e))
return g},
$S:z+11}
B.crf.prototype={
$0(){if(this.a.b.k(0,this.b))B.jT(this.c,!1)},
$S:0}
B.crg.prototype={
$2(d,e){return this.a.$2(d.b,e.b)},
$S:z+80}
B.crh.prototype={
$1(d){return this.a.b.k(0,d.a.gc_())},
$S:z+81}
B.cri.prototype={
$1(d){var w=this.a.x.a
return w[d-1].gbl().al(0,w[this.b.gc_()-1].gbl()).gpx()},
$S:223}
B.cr7.prototype={
$0(){var w=this,v=w.a,u=!1
if(v.c!=null)if(w.b==v.w)if(!w.c){v.a.toString
v=w.d===v.db}else v=!0
else v=u
else v=u
return v},
$S:44}
B.cr5.prototype={
$0(){var w=0,v=A.l(x.Q),u,t=this,s,r,q,p,o,n,m,l,k
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:k=t.a
if(k.$0()){s=t.c.Q
s===$&&A.f()
s=t.b>s.length}else s=!0
if(s){u=null
w=1
break}s=t.d
r=t.b
q=s.fR(0,r)
if(q!=null){k=t.e
if(k!=null)k.$0()
u=q
w=1
break}p=t.c
o=p.Q
o===$&&A.f()
n=r-1
m=o[n]
if(!m.giS()){u=null
w=1
break}w=3
return A.b(s.eX(0,m),$async$$0)
case 3:l=e
if(k.$0()){k=p.Q
k=r>k.length||m!==k[n]}else k=!0
if(k){u=null
w=1
break}k=t.e
if(k!=null)k.$0()
u=l
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:z+82}
B.cr6.prototype={
$0(){var w=this.a.rx,v=this.b,u=w.h(0,v),t=this.c.bj()
if(u==null?t==null:u===t)w.H(0,v)},
$S:11}
B.crp.prototype={
$1(d){return B.eAz(this.a,d)},
$S:499}
B.crq.prototype={
$1$relayout(d){return B.jT(this.a,!1)},
$0(){return this.$1$relayout(!1)},
$S:1252}
B.cro.prototype={
$0(){var w,v,u,t=this
t.a.k4=!0
if(t.b){w=t.c.e
v=t.d
u=t.e
if(w.h(0,v)===u)w.H(0,v)
w=u}else{w=t.c.c
v=t.d
u=t.e
if(w.h(0,v)===u)w.H(0,v)
w=u}w.p()},
$S:0}
B.crl.prototype={
$0(){var w=this
return B.aOp(w.a,w.b,w.c,w.d,w.e,w.f)},
$S:0}
B.cr1.prototype={
$0(){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
var $async$$0=A.h(function(b2,b3){if(b2===1){s.push(b3)
w=t}for(;;)switch(w){case 0:b0=q.b
if(b0.c!=null){b0.a.toString
f=q.c.a}else f=!0
if(f){if(q.d!=null){b0.pC===$&&A.f()
q.e.gc_()}w=1
break}f=q.f
e=f.c
d=q.e
p=e.h(0,d.gc_())
if(p!=null&&!p.e&&p.b===q.a.c){w=1
break}a0=q.a
o=D.l.a8(Math.max(1,D.l.a8(a0.a))*Math.max(1,D.l.a8(a0.b))*12)
a1=q.r
a2=a1===C.H1
if(a2){a3=b0.gkr().aam(!0)
a4=p
if(a4==null)a4=null
else{a4=a4.c
a4=a4==null?null:a4.e}n=a3+(a4==null?0:a4)
m=o<=n?1:Math.sqrt(n/(a0.a*a0.b*12))
if(m<1)a3=m<0.5||b0.gkr().e>0
else a3=!1
if(a3){f.a=!0
w=1
break}a3=!1
if(m<1)if(p!=null)if(!p.e){a3=p.b
a4=a0.c
a3=a3<=a4&&a4*m<p.b*1.1}if(a3){f.a=!0
w=1
break}if(m<1){a5=a0.a*m
a0.a=a5
a6=a0.b*m
a0.b=a6
a0.c=a0.c*m
o=D.l.a8(Math.max(1,D.l.a8(a5))*Math.max(1,D.l.a8(a6))*12)}if(o>b0.gkr().aam(!0)){a3=p
if(a3!=null){a3=a3.c
if(a3!=null)a3.cb8(!1)}}}a3=b0.gkr()
a4=o
l=a3.aWh(a4,f.b.k(0,d.gc_())&&b0.gkr().e<=b0.gkr().f,a2)
if(l==null){f.a=!0
w=1
break}k=null
t=4
a2=a0.a
a3=a0.b
a4=b0.gai8()
b0.a.toString
a7=q.c
w=7
return A.b(B.XZ(d,C.vO,a4,a7,null,512,a3,a2,null,a1,null,0,0),$async$$0)
case 7:k=b3
a1=!0
if(k!=null)if(b0.c!=null){b0.a.toString
a1=a7.a}if(a1){e=!1
if(k==null)if(b0.c!=null){b0.a.toString
e=!a7.a}if(e)B.dT8(b0,f.x,d.gc_(),q.w,x.i)
e=q.d
if(e!=null){if(k==null)a8="pdfium returned no image"
else a8=b0.c==null?"viewer gone":"cancelled mid-render"
j=a8
b0.pC===$&&A.f()
d.gc_()
A.n(j)
e.gzx()}r=[1]
w=5
break}i=new B.q4(k,a0.c,A.n(d.gde(d))+"x"+A.n(d.gbd(d))+"/"+d.gm3().a)
k=null
if(b0.c!=null){b0.a.toString
a1=a7.a}else a1=!0
if(a1){i.p()
r=[1]
w=5
break}if(!B.e7l(b0,f,d.gc_(),i,l,!1)){r=[1]
w=5
break}a1=e.h(0,d.gc_())
if(a1!=null)a1.p()
e.m(0,d.gc_(),i)
e=f.x.H(0,d.gc_())
if(e!=null)e.p()
if(f===b0.id)b0.ayL()
e=q.d
if(e!=null){h=0-q.x
b0.pC===$&&A.f()
d.gc_()
D.l.ac(a0.a)
D.l.ac(a0.b)
e.gzx()
if(h>0)D.l.aS(h/1024,0)}B.jT(b0,!1)
r.push(6)
w=5
break
case 4:t=3
b1=s.pop()
g=A.a0(b1)
if(b0.c!=null){b0.a.toString
e=!q.c.a}else e=!1
if(e)B.dT8(b0,f.x,d.gc_(),q.w,x.i)
f=q.d
if(f!=null){b0.pC===$&&A.f()
d.gc_()
f.gzx()
A.n(g)}r=[1]
w=5
break
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
b0=k
if(b0!=null)b0.p()
l.p()
w=r.pop()
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$0,v)},
$S:2}
B.crn.prototype={
$1(d){var w,v,u=this,t=!1
if(d.f*d.r<=u.b){w=u.d
v=u.a.a
if(d.a.u(0,u.c))if(d.c===v){t=d.b
t=t.a<=w.a&&t.b<=w.b&&t.c>=w.c&&t.d>=w.d}}return t},
$S:z+83}
B.crm.prototype={
$0(){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i
var $async$$0=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:n=q.a
m=n.w
l=q.b
k=m.h(0,l.gc_())
j=q.c
i=j.bj()
if(k==null?i!=null:k!==i){w=1
break}t=3
k=q.d
if(!B.a1H(k,n)||q.e.a){r=[1]
w=4
break}w=6
return A.b(B.cr2(k,n,l,q.f,q.e),$async$$0)
case 6:p=e
if(p!=null){i=m.h(0,l.gc_())
o=j.bj()
o=i==null?o==null:i===o
i=o}else i=!1
if(i){i=n.e
o=i.H(0,l.gc_())
if(o!=null)o.p()
i.m(0,l.gc_(),p)
i=n.y.H(0,l.gc_())
if(i!=null)i.p()
if(n===k.id)k.ayL()
B.jT(k,!1)}else{k=p
if(k!=null)k.p()}r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
k=m.h(0,l.gc_())
j=j.bj()
if(k==null?j==null:k===j){m.H(0,l.gc_())
m=q.d
if(m.c!=null&&n===m.id){n=m.d
if(n!=null)n.gDi().eP(0)}}w=r.pop()
break
case 5:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$0,v)},
$S:2}
B.cr3.prototype={
$0(){var w,v=this,u=v.a,t=!1
if(B.a1H(u,v.b))if(!v.c.a){t=v.d
w=t.gc_()
u=u.x.a
u=w<=u.length&&u[t.gc_()-1].u(0,v.e.a)}else u=t
else u=t
return u},
$S:44}
B.cr4.prototype={
$0(){var w,v=this,u=v.a
if(u.c!=null){u.a.toString
w=!v.b.a}else w=!1
if(w)B.dT8(u,v.c.y,v.d.gc_(),v.e,x.ay)},
$S:0}
B.cru.prototype={
$0(){var w=this.a,v=w.c!=null
if(v)w.a.toString
if(v)B.jT(w,!1)
return null},
$S:0}
B.csI.prototype={
$1(d){return B.eAO(this.a,d)},
$S:62}
B.csJ.prototype={
$1(d){var w=this.a
B.e7s(w,B.LQ(w,d.a))
w.aT=w.bf
return null},
$S:38}
B.csH.prototype={
$1(d){var w=this.a
B.e7s(w,B.LQ(w,d.a))
w.ap=C.l0
w.aC=!1
B.jT(w,!1)
return null},
$S:47}
B.cse.prototype={
$0(){return B.LR(this.a,!0)},
$S:0}
B.csx.prototype={
$3(d,e,f){var w,v
if(d==null)return null
w=this.a
w.a.toString
v=B.eAR(w)
w.gV4()
return v.$2(this.b,new B.aah(!0,d,e,w))},
$S:z+84}
B.csw.prototype={
$0(){var w=this.b,v=this.a.$3(w.aU3(this.c,w.ba),null,w.aY)
w=A.a([],x.p)
if(v!=null)w.push(v)
return w},
$S:1253}
B.csy.prototype={
$1(d){var w=d instanceof A.dV||d instanceof A.bW
return w},
$S:1254}
B.csz.prototype={
$3$margin(d,e,f){var w,v,u,t,s
if(e==null)return d
w=d.a
v=d.b
u=e.a
t=this.a
s=t.a
if(w+u+f>s)w=s-u-f
if(w<f)w=f
u=e.b
t=t.b
if(v+u+f>t)v=t-u-f
return new A.v(w,v<f?f:v)},
$2(d,e){return this.$3$margin(d,e,8)},
$S:1255}
B.csf.prototype={
$8$margin$marginOnBottom$marginOnTop(d,e,f,g,h,i,j,k){var w,v,u,t,s,r,q,p,o,n=this
if(d==null||g==null)return null
w=A.ed()
v=A.ed()
u=e.gbl()
t=f==null
s=e.b
s=t?s:Math.min(s,f.b)
r=e.d
r=t?r:Math.max(r,f.d)
q=e.a
q=t?q:Math.min(q,f.a)
p=e.c
p=t?p:Math.max(p,f.c)
switch(g.b.a){case 0:case 1:case 3:t=d.a
w.b=u.a-t/2+i
if(w.bj()<i)w.b=i
else{o=n.a.a
if(w.bj()+t+i>o)w.b=o-t-i}t=d.b
o=k==null?i:k
v.b=s-t-o
if(v.bj()<i)v.b=r+(j==null?i:j)
break
case 2:if(g.c===C.vP){w.b=p+i
t=w.bj()
o=d.a
if(t+o+i>n.a.a)w.b=q-o-i}else{w.b=q-d.a-i
if(w.bj()<i)w.b=p+i}t=d.b
v.b=u.b-t/2
if(v.bj()<i)v.b=i
else{o=n.a.b
if(v.bj()+t+i>o)v.b=o-t-i}break}return n.b.$3$margin(new A.v(w.bj(),v.bj()),d,i)},
$5(d,e,f,g,h){return this.$8$margin$marginOnBottom$marginOnTop(d,e,f,g,h,8,null,null)},
$S:z+85}
B.csg.prototype={
$1(d){var w=this.a
w.lV=d.aaA(this.b)
B.jT(w,!1)},
$S:z+3}
B.csh.prototype={
$1(d){var w=this.a
w.zE=d.aaA(this.b)
B.jT(w,!1)},
$S:z+3}
B.csr.prototype={
$1(d){var w=this.a
w.hA=C.hC
B.jT(w,!1)
return null},
$S:54}
B.css.prototype={
$1(d){var w=this.a
w.hA=C.l0
B.jT(w,!1)
return null},
$S:50}
B.cst.prototype={
$1(d){var w=this.a
w.hA=C.hC
B.jT(w,!1)
return null},
$S:211}
B.csp.prototype={
$1(d){return B.e7p(this.a,C.hC,d)},
$S:62}
B.csq.prototype={
$1(d){return B.e7q(this.a,C.hC,d)},
$S:38}
B.cso.prototype={
$1(d){return B.e7o(this.a,C.hC,d)},
$S:47}
B.csi.prototype={
$1(d){var w=this.a
w.hL=d.aaA(this.b)
B.jT(w,!1)},
$S:z+3}
B.csl.prototype={
$1(d){var w=this.a
w.hA=C.i_
B.jT(w,!1)
return null},
$S:54}
B.csm.prototype={
$1(d){var w=this.a
w.hA=C.l0
B.jT(w,!1)
return null},
$S:50}
B.csn.prototype={
$1(d){var w=this.a
w.hA=C.i_
B.jT(w,!1)
return null},
$S:211}
B.csj.prototype={
$1(d){return B.e7p(this.a,C.i_,d)},
$S:62}
B.csk.prototype={
$1(d){return B.e7q(this.a,C.i_,d)},
$S:38}
B.csv.prototype={
$1(d){return B.e7o(this.a,C.i_,d)},
$S:47}
B.csu.prototype={
$1(d){var w=this.a
w.jr=d.aaA(this.b)
B.jT(w,!1)},
$S:z+3}
B.csL.prototype={
$3(d,e,f){var w=d.a,v=d.b===C.zu?w.c-w.a:w.d-w.b
return v*this.a.ge7().a.a[0]<72},
$S:z+87}
B.cs9.prototype={
$2(d,e){var w,v=this.a
if(v.a)d.a6H(this.b,D.C,4,!0)
$.aH()
w=A.b3()
w.r=v.b.gB(0)
w.b=D.aX
d.bv(this.b,w)},
$S:310}
B.csa.prototype={
$1(d){var w=d.a,v=!1
if(w>=0)if(w<=30){w=d.b
w=w>=0&&w<=30}else w=v
else w=v
return w},
$S:499}
B.csD.prototype={
$3(d,e,f){return B.eAK(this.a,d,e,f)},
$S:z+88}
B.csG.prototype={
$3(d,e,f){return B.eAN(this.a,d,e,f)},
$S:z+89}
B.csc.prototype={
$2(d,e){var w=null
return A.pl(A.eO(w,w,w,new B.a0C(new B.csb(this.a,this.b,d),w,w),new A.ao(e.b,e.d)),D.a1,w)},
$S:1256}
B.csb.prototype={
$2(d,e){var w=this.a,v=w.a,u=w.b,t=Math.max(e.a/(w.c-v),e.b/(w.d-u)),s=d.c
J.bJ(s.save())
d.aV(0,t)
s.translate(-v,-u)
u=this.b
u.a.toString
B.e7k(u,d,u.k1,null,!0,D.qR,262144,t*A.ab(this.c,null,x.w).w.b,w)
s.restore()},
$S:310}
B.csE.prototype={
$7(d,e,f,g,h,i,j){var w=null,v=h.a,u=h.b,t=80/Math.min(v,u),s=A.p(30),r=A.a([new A.bw(2,D.ap,B1.L3,D.N,8)],x.V)
return A.r(w,A.dD(A.p(30),new A.ac(v*t,u*t,g,w),D.a1,w),D.h,w,w,new A.u(w,w,w,s,r,w,D.k),w,w,w,w,w,w,w,w)},
$S:z+90}
B.csC.prototype={
$2(d,e){return B.eAJ(this.a,d,e)},
$S:z+91}
B.cs7.prototype={
$0(){return this.a.f.a5T()},
$S:0}
B.cs8.prototype={
$0(){return this.a.f.FE()},
$S:0}
B.csF.prototype={
$0(){var w=this.a
B.aOt(w)
B.LR(w,!0)
return null},
$S:0}
B.csK.prototype={
$1(d){return B.eAQ(this.a,d)},
$S:5}
B.csB.prototype={
$2(d,e){var w=Math.min(48,e/2)
if(w<=0)return 0
if(d<w)return-600*D.l.U((w-d)/w,0,1)
if(d>e-w)return 600*D.l.U((d-e+w)/w,0,1)
return 0},
$S:83}
B.csA.prototype={
$1(d){var w=this.a,v=this.b.ge7().a.a[0]
return d.dR(-w.a/v,-w.b/v,0,1)},
$S:186}
B.csM.prototype={
$0(){var w=this.a
if(w.ax.c!=null)w.an()},
$S:11}
B.btr.prototype={
$1(d){return this.a.a[d-1]},
$S:1257}
B.bts.prototype={
$2(d,e){return d.jN(e)},
$S:1258}
B.crH.prototype={
$0(){},
$S:0}
B.crI.prototype={
$0(){},
$S:0}
B.crD.prototype={
$0(){var w=this.a
if(w.c!=null){w.a.toString
w=this.b===w.cx&&this.c==w.w}else w=!1
return w},
$S:44}
B.crz.prototype={
$1(d){var w
if(d>=1){w=this.a.Q
w===$&&A.f()
w=d<=w.length}else w=!1
return w},
$S:37}
B.crA.prototype={
$1(d){var w=this.a.Q
w===$&&A.f()
return!w[d-1].giS()},
$S:37}
B.crB.prototype={
$3(d,e,f){if(this.a.$0()){A.GN().$1("PdfViewer: Loaded "+d+" of "+e+" pages in "+this.b.gzx()+" ms")
return!0}return!1},
$S:z+92}
B.crC.prototype={
$1(d){return d.giS()},
$S:z+4}
B.crG.prototype={
$0(){var w=this.a,v=w.a.f.k4
return v==null?null:v.$1(w.w)},
$S:0}
B.crJ.prototype={
$1(d){return d>=this.a&&d<=this.b},
$S:37}
B.crF.prototype={
$0(){var w=0,v=A.l(x.P),u,t=this,s,r,q
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:q=t.b
if(q.c==null){w=1
break}s=t.a.a
if(s&&t.c==q.w){q=q.a
s=q.f.ok
if(s!=null)s.$2(q.c,!0)}else{r=!1
if(!s)if(t.d===q.cy){s=t.c
s=s!=null?s===q.w:q.a.c.b.u(0,t.e)}else s=r
else s=r
if(s){q=q.a
s=q.f.ok
if(s!=null)s.$2(q.c,!1)}}case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:28}
B.cs3.prototype={
$1(d){var w=this.a
if(d)$.dze.E(0,w)
else $.dze.H(0,w)
return null},
$S:6}
B.cs4.prototype={
$2(d,e){var w=this.a
w.cO=d
return A.dk(new B.cs2(w))},
$S:1259}
B.cs2.prototype={
$2(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=this.a,a0=d.w.z
a0=a0==null?e:(a0.a&16)!==0
w=new A.ao(a2.b,a2.d)
d.a.toString
v=$.ym.gtf().a
v=v
d.bRw(w)
if(d.x==null)return D.b7
d.a.toString
u=d.ge7()
t=d.a
t.toString
s=B.eAt(d)
r=d.at
r===$&&A.f()
t=t.f
q=B.eAo(d)
p=B.eAp(d)
o=B.eAq(d)
n=B.eAu(d)
m=B.eAn(d)
l=B.eAs(d)
if(A.cg()!==D.e0)if(A.cg()!==D.fA)A.cg()
k=d.aKz(2,e)
j=d.aKA(2,e)
d.gV4()
i=B.aOu(d)?e:B.eAW(d)
h=B.aOu(d)?e:B.eAX(d)
g=B.aOu(d)?e:B.eAV(d)
f=A.dU([D.fR,D.fS],x.hm)
d.a.toString
f.E(0,D.ju)
i=A.kv(A.cL(e,A.eO(e,e,e,new B.a0C(B.eAG(d),B.eAE(d),e),d.x.b),D.qC,!1,e,e,e,e,e,e,e,e,e,e,e,e,g,i,h,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,f,!1,D.aJ),D.I1,D.iI,e,e,e,e,!0)
j=A.a([new A.fp(v,new B.a8v(t.f,C.b6q,e,s,A.cL(D.ck,A.cL(D.jf,i,D.H,!1,e,e,e,e,e,e,e,e,e,new B.crV(d),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B3.asJ,!1,D.aJ),D.H,!1,e,e,new B.crW(d),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new B.crX(d),e,e,e,new B.crY(d),e,e,e,e,e,e,e,!1,D.aJ),!1,!0,!0,1,r.b,r.a,e,t.k1,q,p,o,u,n,m,l,e,e,!0,!1,new A.eZ(k.a-1,j.a-1),d.fy),e)],x.p)
if(d.ch&&v)D.c.v(j,d.bfp(a1))
if(d.ch)d.gGK().a.a.toString
if(d.ch)D.c.v(j,d.bfo(a1))
if(d.ch)d.gGK().a.a.toString
u=d.ch
if(u)d.a.toString
if(u)D.c.v(j,B.eAP(d,a1,w,a0!==!1))
return A.w0(D.iI,new B.aOj(d.bn,new A.aN(D.V,e,D.a_,D.v,j,e),e),e,e,new B.crZ(d),new B.cs_(d),new B.cs0(d),e,e,new B.cs1(d))},
$S:311}
B.crZ.prototype={
$1(d){return this.a.a2h(d,d.geG(),d.gdz(d))},
$S:82}
B.cs0.prototype={
$1(d){return this.a.a2h(d,d.geG(),d.gdz(d))},
$S:555}
B.cs1.prototype={
$1(d){return this.a.a2h(d,d.geG(),d.gdz(d))},
$S:141}
B.cs_.prototype={
$1(d){return this.a.a2h(d,d.geG(),d.gdz(d))},
$S:211}
B.crY.prototype={
$1(d){return this.a.a0N(d.a,C.dov)},
$S:87}
B.crW.prototype={
$1(d){return this.a.a0N(d.a,C.dow)},
$S:61}
B.crX.prototype={
$1(d){return this.a.a0N(d.a,C.doy)},
$S:87}
B.crV.prototype={
$1(d){return this.a.a0N(d.a,C.dox)},
$S:267}
B.crN.prototype={
$0(){if(this.b){var w=this.a
if(w.d!=null)w.a.toString}},
$S:0}
B.crO.prototype={
$0(){var w,v,u,t=this.a
t.ax=t.P=t.bK7()
t.aiI()
w=t.b_
w.toString
v=t.at
v===$&&A.f()
t.go=w.art(v)
v=t.bb
if(v!=null){t.as.toString
w=t.at
t.ax.toString
t.x.toString
t.w.toString
u=v.a
u.toString
v=D.l.U(w.c,w.a,v.b)
u=u.a
u.toString
B.cqT(u,D.N,v,D.Z)}t.YC(this.b,Math.max(t.at.a,t.ge7().a.a[0]))
w=t.ax
w.toString
if(w<=t.x.a.length)B.Ge(t,null,D.Z,w)},
$S:0}
B.crP.prototype={
$0(){var w=this.a,v=!0
if(w.c!=null)if(this.b===w.cy){v=w.d
v=(v==null?null:v.gmB())!==!0}if(v)return
w.a.toString
this.c.$0()},
$S:11}
B.crQ.prototype={
$0(){var w=this,v=w.a,u=v.bb
if(u!=null)u.aUc(w.e,v.ge7().a.a[0],!0,!1,w.c,w.b,w.d)
if(v.cH==null)v.axN(w.e)},
$S:0}
B.crR.prototype={
$0(){var w=this,v=w.a,u=!0
if(v.c!=null)if(w.b===v.cy){u=v.d
u=(u==null?null:u.gmB())!==!0}if(u)return
u=v.bb
if(u!=null)u.aUc(w.f,v.ge7().a.a[0],w.r,w.w,w.d,w.c,w.e)
v.axN(w.f)
u=!0
if(v.c!=null)if(w.b===v.cy){v=v.d
v=(v==null?null:v.gmB())!==!0}else v=u
else v=u
if(v)return
if(w.w)w.x.$0()},
$S:11}
B.crM.prototype={
$0(){var w=this.a
w.bJ=!1
if(w.cX)B.e7e(w)
B.jT(w,!1)},
$S:0}
B.crL.prototype={
$0(){var w=this.a,v=w.a.f.R8
return v==null?null:v.$1(w.ax)},
$S:0}
B.crw.prototype={
$1(d){return d.b>=1},
$S:1261}
B.crx.prototype={
$1(d){return d.a},
$S:1262}
B.cry.prototype={
$2(d,e){return d.b>e.b?d:e},
$S:1263}
B.crK.prototype={
$0(){var w=this.a
if(w.c==null)return
w.a.toString},
$S:0}
B.crE.prototype={
$0(){return B.jT(this.a,!1)},
$S:0}
B.crS.prototype={
$1(d){var w=this,v=w.b,u=w.c.Q
u===$&&A.f()
if(v.a.a<=u.length){u=d.b
v=new A.bs(u,A.N(u).i("bs<1>")).aO(0,new B.crT(w.d,v))}else v=!0
if(v)w.a.a=!0},
$S:z+93}
B.crT.prototype={
$1(d){return d>=this.a.a.a&&d<=this.b.a.a},
$S:37}
B.crU.prototype={
$0(){var w=this,v=w.b,u=!1
if(v.c!=null)if(w.c===v.cy)if(!w.a.a){v=w.e.Q
v===$&&A.f()
v=w.d.a.a<=v.length}else v=u
else v=u
else v=u
return v},
$S:44}
B.cs5.prototype={
$1(d){return this.a.push(D.b.Z(d.a.b,d.b,d.c))},
$S:z+94}
B.cs6.prototype={
$1(d){var w=this.a
return d.d.aPc(w.a,w.b,0)},
$S:z+95}
B.bt4.prototype={
$1(d){return 1-d},
$S:4}
B.bt5.prototype={
$1(d){return D.m.U(D.l.ac((this.a+(2*d-this.b)*this.c)/2),0,255)},
$S:59}
B.bt6.prototype={
$1(d){return d.c===this.a},
$S:z+96}
B.bt7.prototype={
$0(){return C.amI},
$S:z+97}
B.bti.prototype={
$1(d){return d instanceof B.wb&&d.b.V(0,this.a.gc_())},
$S:z+98}
B.bth.prototype={
$1(d){var w=x.gk.a(d).b.h(0,this.a.gc_())
w.toString
return w},
$S:z+99}
B.btm.prototype={
$1(d){var w=this.a
if((w.a.a&30)===0)w.cL(0,d)},
$S:z+100}
B.btn.prototype={
$2(d,e){var w=this.a
if((w.a.a&30)===0)w.iN(d,e)},
$S:30}
B.btj.prototype={
$1(d){if(d.glm(d).giS())this.a.$1(d.glm(d))},
$S:z+101}
B.btk.prototype={
$0(){return this.a.$1(null)},
$S:0}
B.btl.prototype={
$1(d){return this.a.$1(null)},
$S:137}
B.btw.prototype={
$1(d){return!(d instanceof B.IW)},
$S:z+4}
B.btC.prototype={
$0(){return B.dRs(this.a,!1)},
$S:z+103}
B.btD.prototype={
$1(d){var w=this,v=w.a,u=v.d,t=w.b,s=u.h(0,t.gc_()),r=w.c.bj()
if(s==null?r==null:s===r){u.H(0,t.gc_())
if(t.giS()&&w.d.u(0,new A.Y(!1,!1))){v.c.m(0,t.gc_(),d)
if(!v.e.V(0,t.gc_()))v.f.E(0,t.gc_())
v.r=v.r+B.e2M(d)
v.q(0)}}return d},
$S:z+104}
B.btE.prototype={
$2(d,e){var w=this.a.d,v=this.b,u=w.h(0,v.gc_()),t=this.c.bj()
if(u==null?t==null:u===t)w.H(0,v.gc_())
A.m2(d,e)},
$S:165}
B.btz.prototype={
$1(d){return!this.a.e.V(0,d)},
$S:37}
B.btA.prototype={
$2(d,e){return!this.a.e.V(0,d)},
$S:z+105}
B.btB.prototype={
$2(d,e){return d+96+J.aq(e.e)*8},
$S:z+106}
B.bty.prototype={
$1(d){var w,v,u,t,s,r
if(d instanceof B.wb){w=d.a.Q
w===$&&A.f()
v=w.length
w=this.a
if(v<w.a)for(u=this.b,t=u.c,t=A.cl(new A.bs(t,A.N(t).i("bs<1>")),x.S),s=u.d,t.v(0,new A.bs(s,A.N(s).i("bs<1>"))),t=A.dc(t,t.r,A.N(t).c),s=t.$ti.c;t.t();){r=t.d
if(r==null)r=s.a(r)
if(r>v)u.Ez(r)}w.a=v
for(w=d.b,w=new A.ik(w,w.r,w.e),u=this.b;w.t();)u.Ez(w.d)}},
$S:z+7}
B.btF.prototype={
$2(d,e){return d.b-e.b},
$S:z+107}
B.btN.prototype={
$1(d){var w=d.a,v=w[0]
if(Math.abs(v)>Math.abs(w[1]))return v>0?C.mD:C.H2
else return C.zu},
$S:z+108}
B.btK.prototype={
$2(d,e){var w
if(d===e||d+1===e)return C.H3
w=this.b
return this.a.$1(w[d].gbl().aQl(w[e-1].gbl()))},
$S:z+109}
B.btH.prototype={
$6$isNewLine$isSpace(d,e,f,a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
if(d<e){w=g.a
v=w.a.length
if(a2){if(d>0&&e<g.b.length){u=g.b
t=u[d-1]
s=u[e]
q=d
for(;;){if(!(q<e)){r=!0
break}p=u[q]
if(p.c-p.a>0||p.b-p.d>0){r=!1
break}++q}o=r?0.25:1.5
switch(f.a){case 0:case 3:u=a0.b
n=a0.d
m=t.c
l=s.a
l=m<l?l:m
g.d.push(new B.j3(m,u,Math.min(l,m+(u-n)*o),n))
break
case 1:u=a0.b
n=a0.d
m=s.c
l=t.a
l=m<l?l:m
g.d.push(new B.j3(Math.max(m,l-(u-n)*o),u,l,n))
break
case 2:u=a0.c
n=a0.a
k=t.d
j=s.b
j=k>j?j:k
g.d.push(new B.j3(n,k,u,Math.max(j,k-(u-n)*o)))
break}w.pX(0," ")}}else if(a1){if(d>0){switch(f.a){case 0:case 3:u=a0.c
g.d.push(new B.j3(u,a0.b,u,a0.d))
break
case 1:u=a0.a
g.d.push(new B.j3(u,a0.b,u,a0.d))
break
case 2:u=a0.d
g.d.push(new B.j3(a0.a,u,a0.c,u))
break}w.pX(0,"\n")}}else{switch(f.a){case 0:case 1:case 3:for(u=g.b,n=g.d,i=a0.b,h=a0.d,q=d;q<e;++q){p=u[q]
n.push(new B.j3(p.a,i,p.c,h))}break
case 2:for(u=g.b,n=g.d,i=a0.a,h=a0.c,q=d;q<e;++q){p=u[q]
n.push(new B.j3(i,p.b,h,p.d))}break}w.pX(0,D.b.Z(g.e,d,e))}w=w.a.length
if(w>v)g.f.push(new A.aQ5(f,w-v))}},
$4(d,e,f,g){return this.$6$isNewLine$isSpace(d,e,f,g,!1,!1)},
$5$isNewLine(d,e,f,g,h){return this.$6$isNewLine$isSpace(d,e,f,g,h,!1)},
$5$isSpace(d,e,f,g,h){return this.$6$isNewLine$isSpace(d,e,f,g,!1,h)},
$S:z+110}
B.btI.prototype={
$4(d,e,f,g){var w,v,u,t,s,r,q,p,o=this.a,n=o.length,m=$.egT().i_(0,D.b.Z(this.b,d,e))
for(w=new A.o4(m.a,m.b,m.c),v=this.c,u=x.F,t=d;w.t();){s=w.d
r=(s==null?u.a(s):s).b
q=r.index
p=d+q
v.$4(t,p,f,g)
t=d+(q+r[0].length)
v.$5$isSpace(p,t,f,g,!0)}v.$4(t,e,f,g)
return o.length-n},
$S:z+111}
B.btJ.prototype={
$2(d,e){var w,v=d+1,u=this.a
if(v>=u.length)return e
w=u[v]
if(w.a>=w.c||w.b<=w.d)return e
return u[d].gbl().aQl(w.gbl())},
$S:1264}
B.btM.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o=A.a([],x.o3),n=e-1,m=this.a,l=new A.ra(new Float64Array(2))
l.asH(1,0)
w=m.$2(d,l)
for(v=d+1,l=this.b,u=d;v<n;){t=m.$2(v,w)
if(w.bUt(t)>1.5){s=v+1
o.push(new A.ak0(l.$1(w),s,u))
v+=2
if(v===e){u=s
break}w=m.$2(s,t)
u=s
continue}r=new Float64Array(2)
q=new A.ra(r)
p=w.a
r[1]=p[1]
r[0]=p[0]
q.E(0,t);++v
w=q}if(u<e)o.push(new A.ak0(l.$1(w),e,u))
return o},
$S:z+112}
B.btL.prototype={
$3$newLineEnd(d,e,f){var w,v,u,t,s,r,q,p,o=this,n=o.a.$2(d,e),m=o.b.$2(d,e),l=m.slice(0),k=A.a(l,A.a3(m))
if(k.length>=2)for(m=o.c,l=o.d,w=f!=null,v=o.e,u=0;u<k.length;){t=k[u]
s=t.c
r=t.b
q=B.Y3(m,r,s)
p=t.a
l.$4(s,r,p,q);++u
if(u===k.length&&w)v.$5$isNewLine(r,f,p,q,!0)}else{q=B.Y3(o.c,e,d)
o.d.$4(d,e,n,q)
if(f!=null)o.e.$5$isNewLine(e,f,n,q,!0)}},
$2(d,e){return this.$3$newLineEnd(d,e,null)},
$S:1265}
B.dLg.prototype={
$0(){return this.aXC(this.b)},
aXC(d){var w=0,v=A.l(d),u,t=this,s,r,q
var $async$$0=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:q=t.a.$0()
w=x.g7.b(q)?3:4
break
case 3:s=q
r=t.b
w=5
return A.b(r.i("a9<0>").b(s)?s:A.db(s,r),$async$$0)
case 5:q=f
case 4:u=q
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S(){return this.b.i("a9<0>()")}};(function aliases(){var w=B.apd.prototype
w.b66=w.p
w=B.aon.prototype
w.b5g=w.p
w=B.ai3.prototype
w.b48=w.p
w=B.ap6.prototype
w.b6_=w.p})();(function installTearOffs(){var w=a._instance_1u,v=a._instance_0u,u=a._static_0,t=a.installInstanceTearOff,s=a._static_1,r=a.installStaticTearOff
w(B.ahx.prototype,"gbzj","a1o",8)
var q
v(q=B.anh.prototype,"gaEE","bAc",0)
w(q,"gbgI","bgJ",9)
w(q,"gbgK","bgL",47)
w(q,"gbgM","bgN",54)
w(q,"gbgG","bgH",55)
v(B.alW.prototype,"gbFh","bFi",0)
u(B,"eRX","eC5",113)
v(q=B.amI.prototype,"gavF","bcf",0)
v(q,"gavp","YR",2)
v(q,"gbPj","Se",2)
v(q=B.alQ.prototype,"gavJ","avK",0)
v(q,"gb8z","b8A",0)
v(q,"gbpk","bpl",0)
w(q,"gbg1","bg2",8)
v(q,"gbL2","aIG",0)
v(q,"gbbI","Gl",2)
v(q,"gaAo","BS",2)
v(q,"gb9d","b9e",0)
v(q,"gb9L","b9M",0)
v(q,"gbFd","bFe",0)
w(q,"gbcM","YW",25)
t(q,"gbcw",0,4,null,["$4"],["bcx"],26,0,0)
v(q,"gbbT","Gn",2)
v(q,"gbpn","aB1",0)
v(q,"gauy","b9i",0)
s(B,"eUa","eIq",114)
w(q=B.WW.prototype,"gbyq","byr",51)
w(q,"gbys","byt",52)
w(q,"gbyo","byp",53)
w(q,"gbE6","bE7",13)
w(q,"gbyu","aDX",13)
v(q,"gQ5","byk",0)
w(q,"gbE4","bE5",9)
v(q,"gQ6","byl",0)
v(q,"gagW","bym",0)
w(B.ahB.prototype,"gbBn","bBo",60)
v(B.aaa.prototype,"geg","p",0)
t(B.z9.prototype,"gc76",0,3,null,["$3"],["c77"],63,0,0)
r(B,"eQ_",4,null,["$4"],["eEz"],115,0)
v(B.B3.prototype,"gaGK","bGg",0)
v(q=B.ajc.prototype,"gai0","a24",0)
v(q,"gaG1","bEk",0)
v(q,"gaFW","bDV",0)
w(q,"gbDl","bDm",7)
t(B.azG.prototype,"gzj",1,0,function(){return{keepPinned:!1}},["$1$keepPinned","$0"],["aOU","a6"],102,0,0)
r(B,"eU2",1,null,["$1$1","$1"],["ecN",function(d){return B.ecN(d,x.z)}],77,0)})();(function inheritance(){var w=a.mixinHard,v=a.mixin,u=a.inheritMany,t=a.inherit
u(A.fk,[B.buE,B.FI,B.axb,B.a_q,B.arw,B.ahC,B.aa9,B.bt3,B.E4,B.a2N,B.a2B,B.a2h,B.azK,B.Pu,B.Pv,B.qM,B.Y5,B.pB,B.nV,B.Pt,B.bt2,B.aae,B.lE])
u(A.Q,[B.bjB,B.HF,B.hv,B.bKm,B.bc,B.I9,B.lo,B.kg,B.abG,B.Ep,B.ayS,B.Po,B.zP,B.I5,B.B7,B.mI,B.Q6,B.aee,B.E2,B.qL,B.IV,B.csO,B.btZ,B.rW,B.E3,B.fO,B.Pr,B.brY,B.a1D,B.bs6,B.uw,B.a_i,B.bRG,B.btP,B.a7V,B.btq,B.btp,B.Y0,B.btf,B.aab,B.SR,B.aS7,B.cqi,B.akE,B.aOl,B.SW,B.cpU,B.q4,B.c2K,B.btg,B.cqh,B.bY2,B.IX,B.ne,B.Y_,B.azF,B.btS,B.btT,B.aah,B.B4,B.aaj,B.azL,B.btU,B.crv,B.btW,B.aak,B.btV,B.btY,B.btX,B.bu_,B.bI5,B.aa8,B.azy,B.Pq,B.wb,B.azz,B.azC,B.azD,B.y2,B.btt,B.IW,B.y3,B.azG,B.btx,B.azI,B.y4,B.j3,B.Ps,B.k1,B.qN,B.pC,B.aag])
u(A.c0,[B.b81,B.b84,B.b85,B.b83,B.bUs,B.bfh,B.dxA,B.dDf,B.bcG,B.c3q,B.c3r,B.dEc,B.dEd,B.dEe,B.bi9,B.bib,B.dDk,B.dDl,B.cf0,B.cf2,B.cf9,B.dKb,B.dK9,B.dKa,B.dNO,B.dNu,B.dNv,B.dNx,B.due,B.duf,B.duk,B.duj,B.dug,B.duh,B.dui,B.dua,B.dub,B.du9,B.duc,B.csX,B.b3p,B.dAo,B.dAp,B.cNo,B.cNw,B.dJG,B.dyk,B.dyj,B.dfg,B.dex,B.deK,B.deJ,B.deF,B.deH,B.deL,B.deM,B.deB,B.dey,B.deS,B.deo,B.dep,B.df9,B.cHC,B.cHD,B.cHl,B.cHq,B.cGo,B.cHL,B.cHt,B.cHr,B.cHA,B.cGG,B.cGv,B.cGu,B.cGt,B.cGp,B.cGr,B.cGq,B.cH4,B.cH5,B.cH_,B.cGZ,B.cGY,B.cGH,B.cHG,B.cHm,B.cHn,B.cHg,B.cHf,B.cHe,B.cGX,B.cGQ,B.cGR,B.cGK,B.cGU,B.cGJ,B.cI8,B.cI5,B.dCR,B.dxP,B.dxQ,B.dxR,B.dsh,B.dsi,B.cDj,B.cgv,B.btc,B.bt9,B.dLN,B.dLS,B.bu1,B.bu2,B.bu4,B.bu7,B.cqb,B.cq3,B.cqd,B.cqe,B.cq9,B.cq4,B.cq5,B.cqg,B.cqx,B.cqz,B.dBH,B.bs3,B.bs0,B.bs1,B.bs_,B.bs4,B.bs5,B.bs7,B.dLz,B.cqH,B.bRI,B.bRK,B.bRH,B.dwB,B.btv,B.cqA,B.cqC,B.cqB,B.cqE,B.csN,B.cql,B.cqm,B.cqn,B.cqo,B.cqp,B.cqu,B.cqk,B.cqt,B.cqX,B.cr_,B.cqV,B.cqW,B.cqY,B.cqP,B.cqQ,B.cqR,B.cqS,B.cqU,B.cr0,B.cqZ,B.cqJ,B.cr9,B.crb,B.crj,B.crk,B.crd,B.cre,B.crh,B.cri,B.crp,B.crq,B.crn,B.csI,B.csJ,B.csH,B.csx,B.csy,B.csz,B.csf,B.csg,B.csh,B.csr,B.css,B.cst,B.csp,B.csq,B.cso,B.csi,B.csl,B.csm,B.csn,B.csj,B.csk,B.csv,B.csu,B.csL,B.csa,B.csD,B.csG,B.csE,B.csK,B.csA,B.btr,B.crz,B.crA,B.crB,B.crC,B.crJ,B.cs3,B.crZ,B.cs0,B.cs1,B.cs_,B.crY,B.crW,B.crX,B.crV,B.crw,B.crx,B.crS,B.crT,B.cs5,B.cs6,B.bt4,B.bt5,B.bt6,B.bti,B.bth,B.btm,B.btj,B.btl,B.btw,B.btD,B.btz,B.bty,B.btN,B.btH,B.btI,B.btL])
u(A.ck,[B.dF7,B.blj,B.dDe,B.doi,B.doh,B.dog,B.bia,B.cf1,B.cf5,B.cf6,B.cf4,B.cf7,B.cf3,B.cf8,B.cfa,B.cfb,B.cfc,B.cfd,B.du4,B.du5,B.du7,B.du8,B.du6,B.du1,B.dF2,B.cNm,B.cNn,B.cNp,B.cNq,B.cNr,B.cNs,B.cNu,B.cNt,B.dta,B.dtb,B.bMV,B.bOb,B.dff,B.dew,B.dek,B.deu,B.dev,B.dem,B.del,B.deN,B.deV,B.deE,B.deG,B.deD,B.deC,B.dez,B.deA,B.deR,B.deQ,B.deP,B.deq,B.der,B.des,B.den,B.df_,B.df0,B.deZ,B.df1,B.deY,B.df7,B.df8,B.deX,B.dfa,B.dfb,B.dfc,B.dfd,B.dfe,B.df2,B.deW,B.df3,B.df4,B.df5,B.df6,B.cHj,B.cHk,B.cH6,B.cGn,B.cHE,B.cHp,B.cHI,B.cH7,B.cH8,B.cI9,B.cHo,B.cHs,B.cHu,B.cHv,B.cHw,B.cHx,B.cHy,B.cHz,B.cHB,B.cGw,B.cGx,B.cGy,B.cGz,B.cGA,B.cGB,B.cGC,B.cGs,B.cGD,B.cGE,B.cGF,B.cH0,B.cH1,B.cH2,B.cH3,B.cHJ,B.cHM,B.cGI,B.cHc,B.cHd,B.cH9,B.cHa,B.cHb,B.cHh,B.cHi,B.cHK,B.cHF,B.cGO,B.cGN,B.cGP,B.cGM,B.cGS,B.cGL,B.cGT,B.cGV,B.cGW,B.cHV,B.cHU,B.cHW,B.cHT,B.cHX,B.cI1,B.cHS,B.cI3,B.cHR,B.cHQ,B.cI6,B.cI7,B.cHY,B.cHZ,B.cI_,B.cHP,B.cI0,B.cHN,B.cHO,B.cNx,B.cNy,B.dN8,B.dsk,B.dsl,B.dsm,B.dsj,B.dsn,B.dso,B.dsp,B.dsq,B.cDi,B.cDg,B.cDk,B.cDh,B.btd,B.bta,B.bt8,B.bto,B.bu3,B.bu5,B.cqa,B.cqf,B.cqc,B.cq7,B.cq6,B.cq8,B.cqw,B.cqy,B.bk9,B.bs2,B.dLB,B.dwA,B.bte,B.cqF,B.cqD,B.btR,B.cqj,B.cqL,B.cqM,B.bY3,B.crs,B.crf,B.cr7,B.cr5,B.cr6,B.cro,B.crl,B.cr1,B.crm,B.cr3,B.cr4,B.cru,B.cse,B.csw,B.cs7,B.cs8,B.csF,B.csM,B.crH,B.crI,B.crD,B.crG,B.crF,B.crN,B.crO,B.crP,B.crQ,B.crR,B.crM,B.crL,B.crK,B.crE,B.crU,B.bt7,B.btk,B.btC,B.dLg])
u(A.a_,[B.atK,B.a4X,B.aLZ,B.aK2,B.aKf,B.aOx,B.OF,B.aeD,B.aw0,B.axk,B.axV,B.qn,B.atN,B.aLY,B.aHl,B.agO,B.aKe,B.aMX,B.aJl,B.aHZ,B.afk,B.ahG,B.afq,B.aK3,B.atL,B.atM,B.aM0,B.agQ,B.aKh,B.an7,B.aJn,B.aOz,B.aM_,B.afr,B.agP,B.aKg,B.aOy,B.an6,B.aJm,B.aI_,B.aia,B.aWc,B.Lr,B.SH,B.aHm,B.agF,B.aRF,B.aRH,B.aRG,B.aMO,B.M9,B.aeX,B.a0p,B.a8f,B.ZW,B.a__,B.aw5,B.axg,B.aMo])
u(A.cK,[B.csP,B.bjO,B.bfi,B.bfj,B.bfg,B.cvy,B.cfp,B.bZG,B.cfw,B.doj,B.cyW,B.dNw,B.dJI,B.du3,B.du2,B.dud,B.cNv,B.det,B.deI,B.deT,B.deU,B.deO,B.cHH,B.cI2,B.cI4,B.dLa,B.dN9,B.cDl,B.bu6,B.brZ,B.bs8,B.bs9,B.dLC,B.cqG,B.cqI,B.bRJ,B.btQ,B.bF9,B.bFa,B.cqv,B.cqq,B.cqr,B.cqs,B.cqK,B.crt,B.cra,B.cr8,B.crc,B.crg,B.cs9,B.csc,B.csb,B.csC,B.csB,B.bts,B.cs4,B.cs2,B.cry,B.btn,B.btE,B.btA,B.btB,B.btF,B.btK,B.btJ,B.btM])
u(A.kr,[B.aK7,B.aSA,B.aOF,B.a0C])
u(A.X,[B.Yw,B.Ri,B.Op,B.adE,B.QO,B.Rn,B.Lt,B.KM,B.K0,B.QN,B.Rm,B.Bu,B.a8v,B.ahA,B.aai,B.Ll,B.Y4])
u(A.a7,[B.apd,B.aUF,B.ahx,B.anh,B.alW,B.aUP,B.aon,B.amI,B.alQ,B.aTV,B.aUO,B.alB,B.ai3,B.ahB,B.aOm,B.aWj,B.ap6])
t(B.aPE,B.apd)
t(B.aHp,B.aon)
t(B.acX,B.Bu)
t(B.cgu,A.A4)
u(B.qL,[B.azB,B.azA])
u(A.b6,[B.IU,B.z9])
t(B.bu0,B.btZ)
t(B.aOi,B.rW)
t(B.aOk,B.E3)
t(B.aX0,B.fO)
t(B.LP,B.aX0)
t(B.aad,B.Pr)
t(B.WW,B.ai3)
t(B.aKp,A.mx)
t(B.aCJ,B.btq)
u(A.mt,[B.aaa,B.aOw])
t(B.azJ,B.z9)
u(A.b0,[B.wK,B.ae5])
t(B.B3,A.aec)
t(B.rf,B.akE)
t(B.LO,B.q4)
t(B.aOj,A.cN)
t(B.aOv,A9.ae_)
t(B.ajc,B.ap6)
t(B.azM,B.btU)
t(B.aal,B.btW)
t(B.azN,B.btY)
t(B.azH,B.azC)
u(B.y3,[B.aaf,B.Y1])
w(B.apd,A.er)
w(B.aon,A.er)
v(B.aX0,B.btt)
w(B.ai3,A.iq)
w(B.ap6,A.iq)})()
A.bF(b.typeUniverse,JSON.parse('{"atK":{"a_":[],"m":[]},"a4X":{"a_":[],"m":[]},"aLZ":{"a_":[],"m":[]},"aK2":{"a_":[],"m":[]},"aKf":{"a_":[],"m":[]},"aOx":{"a_":[],"m":[]},"OF":{"a_":[],"m":[]},"aeD":{"a_":[],"m":[]},"aw0":{"a_":[],"m":[]},"aK7":{"b6":[]},"aSA":{"b6":[]},"axk":{"a_":[],"m":[]},"axV":{"a_":[],"m":[]},"Yw":{"X":[],"m":[]},"qn":{"a_":[],"m":[]},"aPE":{"a7":["Yw"]},"atN":{"a_":[],"m":[]},"aLY":{"a_":[],"m":[]},"aHl":{"a_":[],"m":[]},"agO":{"a_":[],"m":[]},"aKe":{"a_":[],"m":[]},"aMX":{"a_":[],"m":[]},"aJl":{"a_":[],"m":[]},"aHZ":{"a_":[],"m":[]},"afk":{"a_":[],"m":[]},"ahG":{"a_":[],"m":[]},"afq":{"a_":[],"m":[]},"aK3":{"a_":[],"m":[]},"atL":{"a_":[],"m":[]},"atM":{"a_":[],"m":[]},"aM0":{"a_":[],"m":[]},"agQ":{"a_":[],"m":[]},"aKh":{"a_":[],"m":[]},"an7":{"a_":[],"m":[]},"aJn":{"a_":[],"m":[]},"aOz":{"a_":[],"m":[]},"aM_":{"a_":[],"m":[]},"afr":{"a_":[],"m":[]},"agP":{"a_":[],"m":[]},"aKg":{"a_":[],"m":[]},"aOy":{"a_":[],"m":[]},"an6":{"a_":[],"m":[]},"aJm":{"a_":[],"m":[]},"aI_":{"a_":[],"m":[]},"aia":{"a_":[],"m":[]},"aWc":{"a_":[],"m":[]},"Lr":{"a_":[],"m":[]},"SH":{"a_":[],"m":[]},"aHm":{"a_":[],"m":[]},"agF":{"a_":[],"m":[]},"Ri":{"X":[],"m":[]},"aUF":{"a7":["Ri"]},"aRF":{"a_":[],"m":[]},"aRH":{"a_":[],"m":[]},"aRG":{"a_":[],"m":[]},"aMO":{"a_":[],"m":[]},"M9":{"a_":[],"m":[]},"aeX":{"a_":[],"m":[]},"a0p":{"a_":[],"m":[]},"Op":{"X":[],"m":[]},"adE":{"X":[],"m":[]},"ahx":{"a7":["Op"]},"anh":{"a7":["adE"]},"a8f":{"a_":[],"m":[]},"aOF":{"b6":[]},"QO":{"X":[],"m":[]},"alW":{"a7":["QO"]},"Rn":{"X":[],"m":[]},"aUP":{"a7":["Rn"]},"ZW":{"a_":[],"m":[]},"a__":{"a_":[],"m":[]},"Lt":{"X":[],"m":[]},"QN":{"X":[],"m":[]},"aHp":{"a7":["Lt"]},"KM":{"X":[],"m":[]},"amI":{"a7":["KM"]},"K0":{"X":[],"m":[]},"alQ":{"a7":["K0"]},"aTV":{"a7":["QN"]},"aw5":{"a_":[],"m":[]},"Rm":{"X":[],"m":[]},"aee":{"bv":[]},"aUO":{"a7":["Rm"]},"Bu":{"X":[],"m":[]},"alB":{"a7":["Bu<1,2>"]},"acX":{"Bu":["1","fG<1>"],"X":[],"m":[],"Bu.T":"1","Bu.S":"fG<1>"},"axg":{"a_":[],"m":[]},"IU":{"b6":[]},"azB":{"qL":[]},"azA":{"qL":[]},"LP":{"fO":[]},"aOi":{"rW":[]},"aOk":{"E3":[]},"aad":{"Pr":[]},"a8v":{"X":[],"m":[]},"WW":{"a7":["a8v"]},"aMo":{"a_":[],"m":[]},"aKp":{"mx":["my"],"mx.T":"my"},"ahA":{"X":[],"m":[]},"ahB":{"a7":["ahA"]},"aai":{"X":[],"m":[]},"aOm":{"a7":["aai"]},"Ll":{"X":[],"m":[]},"aWj":{"a7":["Ll"]},"aaa":{"b6":[]},"azJ":{"z9":["pC"],"b6":[],"z9.T":"pC"},"z9":{"b6":[]},"wK":{"b0":["1"],"L":["1"],"ca":["1"],"J":["1"],"b0.E":"1","J.E":"1"},"B3":{"b6":[]},"rf":{"akE":[]},"LO":{"q4":[]},"Y4":{"X":[],"m":[]},"aOw":{"b6":[]},"aOj":{"cN":[],"cO":[],"m":[]},"a0C":{"b6":[]},"aOv":{"eg":["cX"],"b6":[]},"ajc":{"a7":["Y4"]},"wb":{"y1":[]},"Pq":{"y1":[]},"azz":{"y1":[]},"azC":{"bv":[]},"azH":{"bv":[]},"IW":{"dRt":[],"fO":[]},"et9":{"dRt":[],"fO":[]},"aaf":{"y3":[]},"Y1":{"y3":[]},"ae5":{"b0":["1"],"L":["1"],"ca":["1"],"J":["1"],"b0.E":"1","J.E":"1"}}'))
var y={d:"CAP\xcdTULO I \u203a DAS NORMAS FUNDAMENTAIS DO PROCESSO CIVIL",g:"CAP\xcdTULO II \u203a DA APLICA\xc7\xc3O DAS NORMAS PROCESSUAIS",p:"LIVRO II \u203a DA FUN\xc7\xc3O JURISDICIONAL \u203a T\xcdTULO I \u203a DA JURISDI\xc7\xc3O E DA A\xc7\xc3O",k:"LIVRO II \u203a DA FUN\xc7\xc3O JURISDICIONAL \u203a T\xcdTULO II \u203a CAP\xcdTULO II \u203a DA COOPERA\xc7\xc3O INTERNACIONAL \u203a SE\xc7\xc3O I \u203a DISPOSI\xc7\xd5ES GERAIS",o:"LIVRO II \u203a DA FUN\xc7\xc3O JURISDICIONAL \u203a T\xcdTULO II \u203a DOS LIMITES DA JURISDI\xc7\xc3O NACIONAL",l:"N\xe3o encontrei videoaula deste tema agora. Confira a conex\xe3o e toque em tentar de novo.",j:"Os termos que aparecem no artigo ou s\xe3o necess\xe1rios para entender a frase dele sem trocar o sentido.",r:"You cannot add items while items are being added from addStream",B:"mapas/personagem-codigo-penal-art1-legalidade.jpg",f:"mapas/personagem-codigo-penal-art2-tempo.jpg"}
var x=(function rtii(){var w=A.K
return{T:w("zP"),fg:w("oh<C>"),jS:w("oh<o>"),gS:w("jI"),b6:w("tV"),M:w("a1<c,Q>"),l:w("a1<c,c>"),b:w("c5<c>"),bE:w("Af"),in:w("kN"),mj:w("a9<bH>"),gE:w("a9<k1>"),g6:w("a9<C>"),g7:w("a9<@>"),c4:w("a9<pu?>"),hh:w("a9<k1?>"),p8:w("a9<~>"),g4:w("dz<o,F>"),mv:w("dz<o,L<bc>>"),dm:w("kg"),B:w("pu"),V:w("q<bw>"),W:w("q<F>"),mo:w("q<kM>"),lu:w("q<iG>"),I:w("q<j_>"),lE:w("q<a9<L<mI>>>"),en:w("q<a9<@>>"),hV:w("q<hs>"),fR:w("q<iK<a7<X>>>"),gA:w("q<I9>"),Z:w("q<kg>"),k:w("q<fM>"),E:w("q<L<c>>"),mN:w("q<L<c?>>"),nD:w("q<aV<fO,o>>"),J:w("q<U<c,Q>>"),c:w("q<U<c,@>>"),n:w("q<bc>"),oG:w("q<ayS>"),A:w("q<Po>"),eV:w("q<ar>"),v:w("q<fj>"),nS:w("q<azD>"),jz:w("q<aab>"),hs:w("q<y2>"),G:w("q<fO>"),bG:w("q<Y0>"),nN:w("q<E3>"),jf:w("q<qN>"),d:w("q<j3>"),U:w("q<hv>"),jn:w("q<+direction,length(lE,o)>"),ka:w("q<+numero,texto(c,c)>"),oP:w("q<+texto,titulo(c,c)>"),gC:w("q<+fim,inicio(V,V)>"),if:w("q<+itens,nota,titulo(L<c>,c,c)>"),jm:w("q<+page,rect,scale(fO,af,V)>"),o3:w("q<+dir,end,start(lE,o,o)>"),m0:w("q<+index,pageNumber,text(a_i,o,C3<k1>)>"),db:w("q<+fim,inicio,palavra(o,o,c)>"),bR:w("q<+nivel,pagina,titulo(o,o,c)>"),aF:w("q<+fim,inicio,linha,trecho(o,o,o,c)>"),oR:w("q<af>"),fh:w("q<ao>"),s:w("q<c>"),cI:w("q<k3>"),mH:w("q<bm>"),dg:w("q<t>"),lg:w("q<FI>"),R:w("q<mI>"),p:w("q<m>"),u:w("q<V>"),t:w("q<o>"),dM:w("q<Q?>"),mf:w("q<c?>"),f7:w("q<~()>"),i5:w("q<~(Hs,af,fO)>"),bp:w("aQ"),eM:w("qC<fO,o>"),fO:w("qC<k1,L<+bounds,direction,text(j3,lE,c)>>"),at:w("c8<WW>"),C:w("c8<a7<X>>"),oJ:w("L<bc>"),fA:w("L<y2>"),kV:w("L<E3>"),L:w("L<mI>"),j:w("L<@>"),f4:w("L<o>"),ik:w("an"),bF:w("aV<fO,o>"),gc:w("aV<c,c>"),p4:w("aV<o,fO>"),ea:w("U<c,@>"),f:w("U<@,@>"),Y:w("U<Q?,@>"),gQ:w("aa<c,c>"),aD:w("my"),md:w("cX"),w:w("d5"),P:w("bH"),K:w("Q"),ay:w("uw"),x:w("rW"),bU:w("y1"),gk:w("wb"),cl:w("aab"),eZ:w("y2"),jy:w("fO"),g0:w("dRt"),ni:w("y3"),a:w("k1"),mq:w("qN"),pc:w("pC"),jP:w("j3"),kz:w("ete"),hm:w("nf"),ec:w("Ba"),mI:w("uz"),kg:w("+(U<Q?,@>,aQ?)"),lf:w("+priority,token(aae,E3)"),jM:w("+autoDetect,links,page(C,L<e2L>,fO)"),mW:w("af"),F:w("qV"),r:w("av"),pe:w("abG"),ip:w("Q6"),gi:w("cj<c>"),p6:w("acX<cX>"),N:w("c"),cF:w("iQ<my>"),hU:w("adN"),e:w("aZ<v>"),_:w("aZ<V>"),ev:w("ia"),b4:w("lL<qN>"),hO:w("ae5<j3>"),O:w("z<c>"),hy:w("z<a_q>"),eu:w("f6<C>"),eg:w("mI"),bm:w("S<L<c>>"),ad:w("S<bc>"),iE:w("S<Po>"),kq:w("S<+texto,titulo(c,c)>"),m1:w("S<+itens,nota,titulo(L<c>,c,c)>"),nn:w("S<c>"),ci:w("S<mI>"),fT:w("S<o>"),l9:w("m"),jV:w("bC<C>"),jk:w("bC<@>"),ck:w("bC<fO?>"),h:w("bC<~>"),gX:w("agE<aQ>"),g5:w("aT<C>"),j_:w("aT<@>"),oj:w("aT<fO?>"),aq:w("aT<c?>"),D:w("aT<~>"),ll:w("e72"),jp:w("wK<pC>"),fL:w("SW"),dd:w("rf<uw>"),n5:w("rf<V>"),m:w("q4"),cu:w("LO"),m8:w("eAb"),oh:w("LP"),gd:w("aOl"),eb:w("akE"),q:w("ff"),fv:w("a2h"),be:w("ja<aag>"),kK:w("ja<+bounds,direction,text(j3,lE,c)>"),mr:w("ja<eAb>"),gT:w("o9<k1>"),hR:w("bR<F?>"),y:w("C"),i:w("V"),z:w("@"),S:w("o"),go:w("xm?"),o:w("HF?"),cw:w("pu?"),iq:w("L<kg>?"),g:w("L<@>?"),X:w("Q?"),ld:w("IV?"),ds:w("Pr?"),jK:w("fO?"),cq:w("Ps?"),Q:w("k1?"),gx:w("av?"),ju:w("Q6?"),jv:w("c?"),l6:w("C3<rW>?"),eG:w("LO?"),fU:w("C?"),H:w("~"),cj:w("~()"),ez:w("~(wb)")}})();(function constants(){var w=a.makeConstList
C.aAn=new B.arw(0,"salvar")
C.Vr=new B.arw(1,"remover")
C.aB3=new A.fo(0.07,A.K("fo<V>"))
C.ctI=w([],x.A)
C.lT=new B.zP("",C.ctI,"")
C.aGs=new A.ay(A6.w1,D.aA,A6.w1,D.aA)
C.aHu=new A.az(0,1/0,0,220)
C.aHy=new A.az(0,1/0,200,1/0)
C.aHz=new A.az(36,1/0,29,1/0)
C.aHI=new A.az(19,1/0,19,1/0)
C.aId=new A.u(D.x,null,null,Bj.x_,null,null,D.k)
C.K3=new A.as(D.L,1,D.D,-1)
C.aHd=new A.bq(C.K3,D.A,C.K3,D.A)
C.aJ_=new A.u(D.L,null,C.aHd,null,null,null,D.k)
C.aH6=new A.bq(C.K3,D.A,D.A,D.A)
C.aJu=new A.u(D.L,null,C.aH6,null,null,null,D.k)
C.aJE=new A.u(D.qg,null,null,null,null,null,D.k)
C.aWZ=new A.F(1,0.058823529411764705,0.058823529411764705,0.07450980392156863,D.p)
C.WD=new A.u(C.aWZ,null,null,D.jC,null,null,D.k)
C.aJW=new A.u(A_.oH,null,null,null,null,null,D.k)
C.aK8=new A.u(D.x,null,Ce.W7,null,null,null,D.k)
C.dbe=new A.v(2,2)
C.tC=new A.bw(2,D.ap,D.cK,C.dbe,4)
C.aLK=new A.rQ(A.eP9(),A.K("rQ<o>"))
C.aMN=new B.azH()
C.BF=new B.aaj()
C.aMO=new B.azM()
C.BG=new B.B4()
C.aMP=new B.azN()
C.aNh=new B.aee()
C.a3a=new A.a4(A4.me,54,D.a5,null,null,null)
C.Xw=new A.cV(D.w,null,null,C.a3a,null)
C.bxM=new B.a8f("volume",32,D.f,null)
C.aQl=new A.cV(D.w,null,null,C.bxM,null)
C.aS2=new A.F(0.8,0.06666666666666667,0.06666666666666667,0.0784313725490196,D.p)
C.aSg=new A.F(1,0.8313725490196079,0.6862745098039216,0.21568627450980393,D.p)
C.aU7=new A.F(0.4,1,0.7568627450980392,0.027450980392156862,D.p)
C.YH=new A.F(1,0.22745098039215686,0.1803921568627451,0.0196078431372549,D.p)
C.aVF=new A.F(1,0.1607843137254902,0.1450980392156863,0.1411764705882353,D.p)
C.aW3=new A.F(1,0.10588235294117647,0.10588235294117647,0.12549019607843137,D.p)
C.Cw=new A.F(1,0.8431372549019608,0.8627450980392157,0.9019607843137255,D.p)
C.LF=new A.F(0.30196078431372547,0.9921568627450981,0.9019607843137255,0.5411764705882353,D.p)
C.aXp=new A.fX(D.ot,!0,null,null)
C.On=new A.ag(62374,"MaterialIcons",!1)
C.bwm=new A.a4(C.On,44,D.lb,null,null,null)
C.aPl=new A.cV(D.w,null,null,C.bwm,null)
C.aXx=new A.fX(A_.oH,!0,C.aPl,null)
C.brp=new A.a4(A4.me,44,D.a5,null,null,null)
C.eiX=new A.E("Imagem ainda n\xe3o gerada para este artigo.",null,AD.TZ,D.I,null,null,null,null,null,null,null)
C.cAm=w([C.brp,D.X,C.eiX],x.p)
C.aXP=new A.e9(D.B,D.d,D.E,D.j,null,D.i,null,0,C.cAm,null)
C.Zy=new A.VJ(2,"active")
C.b1C=new A.b2(19e5)
C.b2G=new A.O(0,42,0,42)
C.b2H=new A.O(0,4,0,36)
C.b2U=new A.O(10,10,10,6)
C.b33=new A.O(12,10,14,10)
C.b3a=new A.O(12,6,4,6)
C.b3b=new A.O(12,7,8,7)
C.b3u=new A.O(14,9,16,9)
C.b3C=new A.O(16,10,16,12)
C.b3M=new A.O(16,12,16,36)
C.b3Y=new A.O(16,16,16,20)
C.b46=new A.O(16,24,16,28)
C.a01=new A.O(16,4,16,36)
C.b4l=new A.O(16,8,16,110)
C.b4p=new A.O(16,8,8,8)
C.b4q=new A.O(16,9,16,9)
C.b4u=new A.O(18,13,18,16)
C.b4w=new A.O(18,14,18,14)
C.ML=new A.O(18,20,18,20)
C.b4T=new A.O(20,14,20,14)
C.b4U=new A.O(20,14,20,22)
C.b4X=new A.O(20,16,10,8)
C.b5c=new A.O(20,8,16,12)
C.b5T=new A.O(32,0,0,0)
C.b5Y=new A.O(46,20,18,24)
C.b6h=new A.O(8,2,8,4)
C.a0E=new A.O(8,8,16,4)
C.N2=new A.O(9,5,9,5)
C.b6q=new A.O(1/0,1/0,1/0,1/0)
C.wB=new A.t(!0,D.bV,null,null,null,null,12,D.Y,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ekr=new A.E("IDEIA CENTRAL",null,C.wB,null,null,null,null,null,null,null,null)
C.b6X=new A.aO(1,D.P,C.ekr,null)
C.avC=new A.t(!0,A5.cU,null,null,null,null,11,D.Y,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e8A=new A.E("ANOTA\xc7\xd5ES",null,C.avC,null,null,null,null,null,null,null,null)
C.b76=new A.aO(8,D.P,C.e8A,null)
C.enJ=new A.E("Anota\xe7\xe3o do grifo",null,Ab.wx,null,null,null,null,null,null,null,null)
C.aTi=new A.F(1,0.7215686274509804,0.7215686274509804,0.7529411764705882,D.p)
C.dVi=new A.t(!0,C.aTi,null,null,null,null,12.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.efZ=new A.E("Salva junto do trecho, na sua conta.",null,C.dVi,null,null,null,null,null,null,null,null)
C.chY=w([C.enJ,C.efZ],x.p)
C.aYg=new A.e9(D.B,D.d,D.e,D.n,null,D.i,null,0,C.chY,null)
C.b7g=new A.aO(1,D.P,C.aYg,null)
C.e0a=new A.t(!0,D.bs,null,null,null,null,13,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.egw=new A.E("Grifo pronto",null,C.e0a,null,null,null,null,null,null,null,null)
C.b7L=new A.aO(1,D.P,C.egw,null)
C.e_H=new A.t(!0,C.Cw,null,null,null,null,12.5,D.q,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.eni=new A.E("Cena ilustrativa do artigo",null,C.e_H,null,null,null,null,null,null,null,null)
C.b8q=new A.aO(1,D.P,C.eni,null)
C.ee5=new A.E("PEGADINHAS DO ARTIGO",null,C.wB,null,null,null,null,null,null,null,null)
C.b8u=new A.aO(1,D.P,C.ee5,null)
C.bmJ=new A.ag(58041,"MaterialIcons",!1)
C.a1M=new A.ag(58128,"MaterialIcons",!1)
C.bnd=new A.ag(58887,"MaterialIcons",!1)
C.a2c=new A.ag(61378,"MaterialIcons",!1)
C.bnK=new A.ag(61487,"MaterialIcons",!1)
C.bnN=new A.ag(61572,"MaterialIcons",!0)
C.bnY=new A.ag(61713,"MaterialIcons",!1)
C.bo8=new A.ag(61877,"MaterialIcons",!1)
C.a2o=new A.ag(62080,"MaterialIcons",!1)
C.bor=new A.ag(62163,"MaterialIcons",!1)
C.a2u=new A.ag(62472,"MaterialIcons",!1)
C.boL=new A.ag(62600,"MaterialIcons",!1)
C.Er=new A.ag(984862,"MaterialIcons",!1)
C.bpl=new A.a4(Cr.O3,20,D.f,null,null,null)
C.bps=new A.a4(D.dx,21,D.bV,null,null,null)
C.bpy=new A.a4(Bs.ln,null,null,null,null,null)
C.bmM=new A.ag(58060,"MaterialIcons",!1)
C.bpI=new A.a4(C.bmM,null,null,null,null,null)
C.bq0=new A.a4(D.ky,20,D.bV,null,null,null)
C.bqa=new A.a4(Aq.v0,56,D.o,null,null,null)
C.bnn=new A.ag(61153,"MaterialIcons",!1)
C.bqh=new A.a4(C.bnn,null,null,null,null,null)
C.bqX=new A.a4(D.lo,46,D.bV,null,null,null)
C.br2=new A.a4(AK.p1,null,A8.C2,null,null,null)
C.bnZ=new A.ag(61737,"MaterialIcons",!0)
C.br4=new A.a4(C.bnZ,null,null,null,null,null)
C.bra=new A.a4(C.Er,23,D.bV,null,null,null)
C.a33=new A.a4(D.cN,26,null,null,null,null)
C.boS=new A.ag(62686,"MaterialIcons",!1)
C.a3c=new A.a4(C.boS,null,null,null,null,null)
C.bsb=new A.a4(D.qU,20,D.bV,null,null,null)
C.bsU=new A.a4(At.dp,20,A8.C2,null,null,null)
C.bsV=new A.a4(Bc.qV,22,D.f,null,null,null)
C.btt=new A.a4(D.ch,44,D.a5,null,null,null)
C.btM=new A.a4(D.cS,20,D.bV,null,null,null)
C.btV=new A.a4(C.a1M,20,D.bs,null,null,null)
C.bu6=new A.a4(D.dw,34,D.f,null,null,null)
C.boR=new A.ag(62684,"MaterialIcons",!1)
C.a3x=new A.a4(C.boR,null,null,null,null,null)
C.a3z=new A.a4(D.uO,null,null,null,null,null)
C.bv3=new A.a4(BM.ns,20,D.f,null,null,null)
C.bvo=new A.a4(At.dp,18,A8.C2,null,null,null)
C.bvB=new A.a4(C5.Ol,null,null,null,null,null)
C.bvC=new A.a4(D.a2w,null,null,null,null,null)
C.bvH=new A.a4(D.bY,15,D.c6,null,null,null)
C.bwg=new A.a4(A4.me,17,D.c6,null,null,null)
C.bwo=new A.a4(B_.yE,52,D.o,null,null,null)
C.bmL=new A.ag(58059,"MaterialIcons",!1)
C.bwU=new A.a4(C.bmL,null,null,null,null,null)
C.a3Q=new A.a4(C_.jN,null,D.dN,null,null,null)
C.bxc=new A.a4(AK.p1,null,L.cp,null,null,null)
C.byc=new B.OF(1,"A lei precisa existir antes da conduta",null,null,null,null)
C.byd=new B.OF(7,"Crime fora do Brasil, lei brasileira alcan\xe7ando",null,null,null,null)
C.ar=new B.axb(0,"essencial")
C.bD=new B.axb(1,"alta")
C.byu=new A.fN(null,null,null,null,null,null,null,null,null,null,null,"Buscar neste artigo",null,D.cd,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,D.m6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,D.lS,!0,null,null,null,null,null)
C.byJ=new A.fN(null,null,null,null,null,null,null,null,null,null,null,"Escreva sua anota\xe7\xe3o sobre este artigo...",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
C.byU=new A.fN(null,null,null,null,null,null,null,null,null,null,null,"Buscar no livro",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,D.kC,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,Bb.vN,!0,null,null,null,null,null)
C.c30=w([D.tU,G.l8],x.W)
C.bY1=new A.aY(D.aO,D.b2,D.Q,C.c30,null,null)
C.aU1=new A.F(1,0.7019607843137254,0.058823529411764705,0.19215686274509805,D.p)
C.cie=w([D.lZ,D.o,C.aU1],x.W)
C.bYu=new A.aY(D.aO,D.b2,D.Q,C.cie,null,null)
C.bZF=new A.OT(D.q6,A.K("OT<@>"))
C.cka=w(["Janeiro: a pessoa vende o produto X, ainda sem lei definindo isso como crime.","Fevereiro: a lei nova \xe9 publicada e entra em vigor, definindo a conduta como crime, com pena prevista.","Depois: tentam punir o fato de janeiro, mas n\xe3o pode, porque a lei de fevereiro n\xe3o \xe9 anterior ao fato."],x.s)
C.boG=new A.ag(62532,"MaterialIcons",!1)
C.dt0=new B.hv("Linha do tempo","Janeiro, fevereiro e depois","A data do fato decide qual lei pode alcan\xe7ar a conduta.",C.cka,C.boG,D.t,null,D.t)
C.bnJ=new A.ag(61485,"MaterialIcons",!1)
C.dt_=new B.hv("Fato em janeiro","N\xe3o pode ser punido pela lei de fevereiro","Quando a pessoa agiu, ainda n\xe3o havia lei anterior definindo a conduta como crime.",D.t,C.bnJ,D.t,null,D.t)
C.dt4=new B.hv("Fato depois da lei","A\xed sim pode responder","Se a pessoa pratica a conduta depois que a lei j\xe1 est\xe1 vigente, pode responder pelo crime e pela pena previstos nela.",D.t,Cl.Eb,D.t,null,D.t)
C.dt7=new B.hv("Pena que aumenta depois","E se s\xf3 a pena aumentar depois?","A pena maior nova n\xe3o alcan\xe7a o fato antigo para prejudicar a pessoa. Vale a previs\xe3o que j\xe1 existia quando a conduta foi praticada, salvo lei posterior mais favor\xe1vel, na regra do art. 2\xba.",D.t,N.Oq,D.t,null,D.t)
C.bZS=w([C.dt0,C.dt_,C.dt4,C.dt7],x.U)
C.c_p=w([1],x.u)
C.fm5=new B.lo("Caput","Ficam sujeitos \xe0 lei brasileira, embora cometidos no estrangeiro:","Crime cometido fora do Brasil ainda pode ser punido pela lei brasileira.","\xc9 a ideia central: o lugar \xe9 fora, mas a lei que alcan\xe7a pode ser a daqui.","O caput abre a porta da extraterritorialidade. Ele n\xe3o lista crime nenhum: s\xf3 avisa que os casos seguintes, mesmo praticados no estrangeiro, ficam sujeitos \xe0 lei brasileira. Quem entra nessa porta \xe9 definido pelos incisos I e II e pelo par\xe1grafo 3\xba.","Caput \xe9 a regra geral, os incisos dizem quais crimes entram.","Fun\xe7\xe3o: anunciar a exce\xe7\xe3o \xe0 territorialidade. Sem os incisos, o caput sozinho n\xe3o alcan\xe7a crime nenhum.")
C.fm2=new B.lo("Inciso I","I - os crimes:","Estes crimes l\xe1 fora respondem aqui de forma direta, sem condi\xe7\xe3o.","\xc9 o grupo forte do artigo: a lei brasileira alcan\xe7a e pronto.","O inciso I re\xfane os crimes que atingem o Brasil de forma mais grave. Para eles n\xe3o se pedem as cinco condi\xe7\xf5es do par\xe1grafo 2\xba, e o par\xe1grafo 1\xba ainda manda punir mesmo que a pessoa j\xe1 tenha sido absolvida ou condenada no estrangeiro.","Inciso I \xe9 direto, sem lista de condi\xe7\xf5es.","Fun\xe7\xe3o: separar o grupo incondicionado. As al\xedneas a a d dizem quais s\xe3o esses crimes.")
C.flV=new B.lo("Inciso I, Al\xednea a","a) contra a vida ou a liberdade do Presidente da Rep\xfablica;","Atentar contra o Presidente l\xe1 fora \xe9 responder pela lei brasileira.","Vale para a vida e para a liberdade do Presidente, onde quer que o fato aconte\xe7a.","A prote\xe7\xe3o \xe9 \xe0 pessoa do Presidente da Rep\xfablica, contra crime contra a vida ou contra a liberdade. Como est\xe1 no inciso I, n\xe3o depende de condi\xe7\xe3o nenhuma e vale mesmo com absolvi\xe7\xe3o ou condena\xe7\xe3o no estrangeiro, pelo par\xe1grafo 1\xba.","Presidente atingido l\xe1 fora, lei brasileira direta.","Quem entra: quem pratica crime contra a vida ou a liberdade do Presidente. Efeito: puni\xe7\xe3o pela lei brasileira sem condi\xe7\xf5es.")
C.flU=new B.lo("Inciso I, Al\xednea b","b) contra o patrim\xf4nio ou a f\xe9 p\xfablica da Uni\xe3o, do Distrito Federal, de Estado, de Territ\xf3rio, de Munic\xedpio, de empresa p\xfablica, sociedade de economia mista, autarquia ou funda\xe7\xe3o institu\xedda pelo Poder P\xfablico;","Mexeu com o dinheiro ou a f\xe9 p\xfablica do Poder P\xfablico l\xe1 fora, responde aqui.","Uni\xe3o, Estados, Munic\xedpios e as entidades p\xfablicas entram nessa prote\xe7\xe3o.","A al\xednea protege o patrim\xf4nio e a f\xe9 p\xfablica de todos os entes e entidades do Poder P\xfablico listados. Crime praticado no estrangeiro contra esse patrim\xf4nio ou essa f\xe9 p\xfablica fica sujeito \xe0 lei brasileira de forma direta, sem as condi\xe7\xf5es do par\xe1grafo 2\xba.","Patrim\xf4nio e f\xe9 p\xfablica protegidos em qualquer pa\xeds.","Quem entra: quem atinge patrim\xf4nio ou f\xe9 p\xfablica dos entes listados. Efeito: alcance direto da lei brasileira.")
C.fm3=new B.lo("Inciso I, Al\xednea c","c) contra a administra\xe7\xe3o p\xfablica, por quem est\xe1 a seu servi\xe7o;","Quem serve \xe0 administra\xe7\xe3o e delinque contra ela l\xe1 fora responde aqui.","O detalhe \xe9 o autor: precisa estar a servi\xe7o da administra\xe7\xe3o p\xfablica.","N\xe3o \xe9 qualquer crime contra a administra\xe7\xe3o p\xfablica no estrangeiro: a al\xednea exige que o autor esteja a servi\xe7o dela. Cumprido isso, o alcance \xe9 direto, como todo o inciso I.","Servidor a servi\xe7o da administra\xe7\xe3o, crime l\xe1 fora, lei daqui.","Quem entra: a pessoa a servi\xe7o da administra\xe7\xe3o p\xfablica. Sem esse v\xednculo, a al\xednea n\xe3o se aplica.")
C.fm1=new B.lo("Inciso I, Al\xednea d","d) de genoc\xeddio, quando o agente for brasileiro ou domiciliado no Brasil;","Genoc\xeddio por brasileiro ou domiciliado no Brasil responde pela lei brasileira.","O v\xednculo que importa aqui \xe9 o do agente com o Brasil.","O genoc\xeddio entra no grupo direto quando o agente \xe9 brasileiro ou domiciliado no Brasil, mesmo com o fato praticado no estrangeiro. N\xe3o se pedem as condi\xe7\xf5es do par\xe1grafo 2\xba.","Genoc\xeddio com agente ligado ao Brasil, alcance direto.","Quem entra: brasileiro ou domiciliado no Brasil que pratica genoc\xeddio. Efeito: lei brasileira sem condi\xe7\xf5es.")
C.fmb=new B.lo("Inciso II","II - os crimes:","Estes crimes l\xe1 fora s\xf3 respondem aqui se as condi\xe7\xf5es se juntarem.","\xc9 o grupo condicionado: a porta existe, mas tem fechadura.","O inciso II tamb\xe9m alcan\xe7a crime praticado no estrangeiro, mas a aplica\xe7\xe3o da lei brasileira depende das cinco condi\xe7\xf5es cumulativas do par\xe1grafo 2\xba. Faltando uma, a lei brasileira n\xe3o se aplica por este caminho.","Inciso II s\xf3 com as cinco condi\xe7\xf5es do par\xe1grafo 2\xba.","Fun\xe7\xe3o: separar o grupo condicionado. As al\xedneas a a c dizem quais crimes, o par\xe1grafo 2\xba diz quando.")
C.fm_=new B.lo("Inciso II, Al\xednea a","a) que, por tratado ou conven\xe7\xe3o, o Brasil se obrigou a reprimir;","Crime que o Brasil prometeu reprimir por tratado pode responder aqui.","A promessa internacional abre a porta, as condi\xe7\xf5es decidem.","Se um tratado ou conven\xe7\xe3o obriga o Brasil a reprimir aquele crime, ele entra no inciso II. Mas continua sendo grupo condicionado: a lei brasileira s\xf3 se aplica com as cinco condi\xe7\xf5es do par\xe1grafo 2\xba.","Tratado obriga a reprimir, condi\xe7\xf5es do par\xe1grafo 2\xba decidem.","Quem entra: crime coberto por tratado ou conven\xe7\xe3o assumido pelo Brasil. Efeito: alcance condicionado.")
C.fm6=new B.lo("Inciso II, Al\xednea b","b) praticados por brasileiro;","Brasileiro que delinque l\xe1 fora pode responder aqui, com condi\xe7\xf5es.","Ser brasileiro abre a porta, mas n\xe3o dispensa as cinco condi\xe7\xf5es.","O crime praticado por brasileiro no estrangeiro entra no inciso II. Para a lei brasileira se aplicar, ainda precisam se juntar as condi\xe7\xf5es do par\xe1grafo 2\xba, como entrar no Brasil e o fato ser pun\xedvel tamb\xe9m l\xe1 fora.","Autor brasileiro, alcance condicionado ao par\xe1grafo 2\xba.","Quem entra: brasileiro que pratica crime no estrangeiro. Efeito: s\xf3 responde aqui com as cinco condi\xe7\xf5es.")
C.fma=new B.lo("Inciso II, Al\xednea c","c) praticados em aeronaves ou embarca\xe7\xf5es brasileiras, mercantes ou de propriedade privada, quando em territ\xf3rio estrangeiro e a\xed n\xe3o sejam julgados.","Crime em avi\xe3o ou navio brasileiro l\xe1 fora, sem julgamento l\xe1, pode vir para c\xe1.","Vale para aeronave e embarca\xe7\xe3o mercante ou privada, em territ\xf3rio estrangeiro.","A al\xednea cobre crime praticado em aeronave ou embarca\xe7\xe3o brasileira mercante ou de propriedade privada, quando estiver em territ\xf3rio estrangeiro e l\xe1 n\xe3o for julgado. Mesmo assim, \xe9 inciso II: valem as condi\xe7\xf5es do par\xe1grafo 2\xba.","Aeronave ou embarca\xe7\xe3o brasileira sem julgamento l\xe1, com condi\xe7\xf5es.","Quem entra: crime a bordo, em territ\xf3rio estrangeiro e sem julgamento l\xe1. Se j\xe1 houve julgamento l\xe1, a al\xednea n\xe3o abre.")
C.fm9=new B.lo("Par\xe1grafo 1\xba","\xa7 1\xba Nos casos do inciso I, o agente \xe9 punido segundo a lei brasileira, ainda que absolvido ou condenado no estrangeiro.","No inciso I, nem absolvi\xe7\xe3o l\xe1 fora impede a puni\xe7\xe3o aqui.","Condenado l\xe1 tamb\xe9m n\xe3o impede: a lei brasileira pune de qualquer forma.","O par\xe1grafo 1\xba d\xe1 for\xe7a total ao inciso I. Mesmo que o agente j\xe1 tenha sido absolvido ou condenado no estrangeiro pelo mesmo fato, ele \xe9 punido segundo a lei brasileira. \xc9 o contr\xe1rio do inciso II, onde a absolvi\xe7\xe3o l\xe1 fora bloqueia.","Inciso I pune mesmo com absolvi\xe7\xe3o ou condena\xe7\xe3o l\xe1 fora.","Fun\xe7\xe3o: refor\xe7ar o inciso I e afastar o efeito do julgamento estrangeiro nesses casos.")
C.fm0=new B.lo("Par\xe1grafo 2\xba","\xa7 2\xba Nos casos do inciso II, a aplica\xe7\xe3o da lei brasileira depende do concurso das seguintes condi\xe7\xf5es:","No inciso II, a lei brasileira s\xf3 entra com todas as condi\xe7\xf5es juntas.","S\xe3o cinco condi\xe7\xf5es cumulativas: faltou uma, n\xe3o se aplica.","O par\xe1grafo 2\xba \xe9 a fechadura do inciso II. As al\xedneas a a e listam cinco condi\xe7\xf5es que precisam concorrer ao mesmo tempo. \xc9 aqui que a maioria dos casos do inciso II trava.","Par\xe1grafo 2\xba: cinco condi\xe7\xf5es juntas ou nada.","Fun\xe7\xe3o: condicionar o inciso II. Cada al\xednea \xe9 uma condi\xe7\xe3o, todas obrigat\xf3rias.")
C.flZ=new B.lo("Par\xe1grafo 2\xba, Al\xednea a","a) entrar o agente no territ\xf3rio nacional;","Primeira condi\xe7\xe3o: a pessoa precisa entrar no Brasil.","Sem entrar no territ\xf3rio nacional, a lei brasileira n\xe3o se aplica pelo inciso II.","A entrada do agente no territ\xf3rio nacional \xe9 a condi\xe7\xe3o de abertura do par\xe1grafo 2\xba. Enquanto ele estiver fora, o inciso II n\xe3o produz efeito por este caminho.","Condi\xe7\xe3o 1: entrar no Brasil.","O que pede: presen\xe7a do agente no territ\xf3rio nacional. Sem isso, as outras condi\xe7\xf5es nem s\xe3o examinadas.")
C.fm4=new B.lo("Par\xe1grafo 2\xba, Al\xednea b","b) ser o fato pun\xedvel tamb\xe9m no pa\xeds em que foi praticado;","Segunda condi\xe7\xe3o: o fato tamb\xe9m precisa ser crime l\xe1 fora.","Se no pa\xeds do fato aquilo \xe9 permitido, a lei brasileira n\xe3o alcan\xe7a pelo inciso II.","\xc9 a dupla punibilidade: o fato precisa ser pun\xedvel no Brasil e tamb\xe9m no pa\xeds onde foi praticado. Faltando a punibilidade l\xe1 fora, a condi\xe7\xe3o falha e o inciso II n\xe3o se aplica.","Condi\xe7\xe3o 2: pun\xedvel aqui e l\xe1 fora.","O que pede: crime nos dois pa\xedses. Efeito de faltar: fecha a porta do inciso II.")
C.flX=new B.lo("Par\xe1grafo 2\xba, Al\xednea c","c) estar o crime inclu\xeddo entre aqueles pelos quais a lei brasileira autoriza a extradi\xe7\xe3o;","Terceira condi\xe7\xe3o: precisa ser crime que admite extradi\xe7\xe3o em tese.","Crime pequeno, que n\xe3o autoriza extradi\xe7\xe3o, fica fora do inciso II.","O crime precisa estar entre aqueles pelos quais a lei brasileira autoriza a extradi\xe7\xe3o. \xc9 um filtro de gravidade: fato leve demais n\xe3o justifica alcan\xe7ar o crime praticado no estrangeiro por este caminho.","Condi\xe7\xe3o 3: crime extradit\xe1vel em tese.","O que pede: crime no rol que autoriza extradi\xe7\xe3o. Sem isso, inciso II n\xe3o se aplica.")
C.flW=new B.lo("Par\xe1grafo 2\xba, Al\xednea d","d) n\xe3o ter sido o agente absolvido no estrangeiro ou n\xe3o ter a\xed cumprido a pena;","Quarta condi\xe7\xe3o: nada de absolvi\xe7\xe3o ou pena j\xe1 cumprida l\xe1 fora.","Aqui \xe9 o contr\xe1rio do inciso I: julgamento l\xe1 fora bloqueia.","Se o agente j\xe1 foi absolvido no estrangeiro ou j\xe1 cumpriu a pena l\xe1, a condi\xe7\xe3o falha e a lei brasileira n\xe3o se aplica pelo inciso II. Compare com o par\xe1grafo 1\xba, onde isso n\xe3o impede nada.","Condi\xe7\xe3o 4: sem absolvi\xe7\xe3o nem pena cumprida l\xe1.","O que pede: fato ainda n\xe3o resolvido l\xe1 fora. Absolvido ou pena cumprida fecha a porta.")
C.flT=new B.lo("Par\xe1grafo 2\xba, Al\xednea e","e) n\xe3o ter sido o agente perdoado no estrangeiro ou, por outro motivo, n\xe3o estar extinta a punibilidade, segundo a lei mais favor\xe1vel.","Quinta condi\xe7\xe3o: punibilidade ainda viva, sem perd\xe3o l\xe1 fora.","Perd\xe3o no estrangeiro ou punibilidade extinta encerram o caminho do inciso II.","A \xfaltima condi\xe7\xe3o olha se a punibilidade continua existindo: o agente n\xe3o pode ter sido perdoado no estrangeiro nem estar extinta a punibilidade por outro motivo, segundo a lei mais favor\xe1vel.","Condi\xe7\xe3o 5: punibilidade n\xe3o extinta.","O que pede: punibilidade viva pela lei mais favor\xe1vel. Extinta, o inciso II n\xe3o alcan\xe7a.")
C.fm7=new B.lo("Par\xe1grafo 3\xba","\xa7 3\xba A lei brasileira aplica-se tamb\xe9m ao crime cometido por estrangeiro contra brasileiro fora do Brasil, se, reunidas as condi\xe7\xf5es previstas no par\xe1grafo anterior:","Estrangeiro que atinge brasileiro l\xe1 fora tamb\xe9m pode responder aqui.","Aqui quem liga o caso ao Brasil \xe9 a v\xedtima brasileira.","O par\xe1grafo 3\xba protege a v\xedtima brasileira: crime de estrangeiro contra brasileiro fora do Brasil tamb\xe9m fica sujeito \xe0 lei brasileira, desde que reunidas as condi\xe7\xf5es do par\xe1grafo 2\xba e mais as duas exig\xeancias das al\xedneas a e b.","V\xedtima brasileira l\xe1 fora, com condi\xe7\xf5es e requisi\xe7\xe3o.","Fun\xe7\xe3o: alcan\xe7ar o autor estrangeiro pela v\xedtima brasileira. Sem as condi\xe7\xf5es, n\xe3o se aplica.")
C.flY=new B.lo("Par\xe1grafo 3\xba, Al\xednea a","a) n\xe3o foi pedida ou foi negada a extradi\xe7\xe3o;","Primeira exig\xeancia: extradi\xe7\xe3o n\xe3o pedida ou negada.","Se a extradi\xe7\xe3o foi pedida e concedida, este caminho n\xe3o \xe9 o usado.","Para o par\xe1grafo 3\xba valer, a extradi\xe7\xe3o do estrangeiro n\xe3o pode ter sido pedida, ou, se pedida, precisa ter sido negada. \xc9 o que justifica julgar aqui em vez de trazer a pessoa para c\xe1 por extradi\xe7\xe3o.","Exig\xeancia 1: extradi\xe7\xe3o n\xe3o pedida ou negada.","O que pede: caminho da extradi\xe7\xe3o fechado ou nem tentado. Sem isso, par\xe1grafo 3\xba n\xe3o abre.")
C.fm8=new B.lo("Par\xe1grafo 3\xba, Al\xednea b","b) houve requisi\xe7\xe3o do Ministro da Justi\xe7a.","Segunda exig\xeancia: o Ministro da Justi\xe7a precisa requisitar.","Sem a requisi\xe7\xe3o, o par\xe1grafo 3\xba n\xe3o se aplica, mesmo com v\xedtima brasileira.","A requisi\xe7\xe3o do Ministro da Justi\xe7a \xe9 a chave final do par\xe1grafo 3\xba. Somada \xe0s condi\xe7\xf5es do par\xe1grafo 2\xba e \xe0 extradi\xe7\xe3o n\xe3o pedida ou negada, ela autoriza aplicar a lei brasileira ao estrangeiro que atingiu brasileiro fora do Brasil.","Exig\xeancia 2: requisi\xe7\xe3o do Ministro da Justi\xe7a.","O que pede: ato do Ministro da Justi\xe7a. \xc9 condi\xe7\xe3o obrigat\xf3ria, n\xe3o detalhe.")
C.a5v=w([C.fm5,C.fm2,C.flV,C.flU,C.fm3,C.fm1,C.fmb,C.fm_,C.fm6,C.fma,C.fm9,C.fm0,C.flZ,C.fm4,C.flX,C.flW,C.flT,C.fm7,C.flY,C.fm8],A.K("q<lo>"))
C.bmI=new A.ag(58040,"MaterialIcons",!0)
C.bri=new A.a4(C.bmI,16,null,null,null,null)
C.elE=new A.E("Cap\xedtulos",null,null,null,null,null,null,null,null,null,null)
C.aLA=new Q.oh(0,C.bri,C.elE,x.jS)
C.bu7=new A.a4(B9.Ec,16,null,null,null,null)
C.e7X=new A.E("Miniaturas",null,null,null,null,null,null,null,null,null,null)
C.aLC=new Q.oh(1,C.bu7,C.e7X,x.jS)
C.c3Z=w([C.aLA,C.aLC],A.K("q<oh<o>>"))
C.aNw=new B.aKp()
C.c5O=w([C.aNw],A.K("q<mx<@>>"))
C.cPP=w(["N\xe3o h\xe1 crime: resultado proibido sem a base legal exigida.","Sem lei anterior: a lei precisa existir antes do fato.","Que o defina: a lei precisa descrever a conduta como crime."],x.s)
C.dtb=new B.hv("Primeira trava","Sem lei anterior, sem crime","A conduta s\xf3 pode ser tratada como crime se uma lei anterior ao fato j\xe1 a definia como crime. Lei nova n\xe3o volta no tempo para prejudicar.",C.cPP,AM.a26,D.t,null,D.t)
C.cuR=w(["N\xe3o h\xe1 pena: sem base legal pr\xe9via, n\xe3o h\xe1 puni\xe7\xe3o penal.","Sem pr\xe9via comina\xe7\xe3o legal: a pena precisa estar prevista em lei antes do fato."],x.s)
C.dt2=new B.hv("Segunda trava","Sem previs\xe3o anterior, sem pena","N\xe3o basta a conduta ser crime. A pena aplic\xe1vel tamb\xe9m precisa estar prevista em lei antes do fato, com seus limites.",C.cuR,D.c_,D.t,null,D.t)
C.cf2=w(["Quando o fato aconteceu: marque a data da a\xe7\xe3o ou da omiss\xe3o.","A lei j\xe1 definia aquilo como crime: se a defini\xe7\xe3o veio depois, o fato anterior n\xe3o vira crime por essa lei nova.","A pena j\xe1 estava prevista: confira a pena e os limites que existiam na data do fato.","S\xf3 ent\xe3o o juiz aplica: o juiz interpreta e aplica a lei ao caso concreto, sem criar crime nem pena."],x.s)
C.dte=new B.hv("Como conferir um caso","Data, defini\xe7\xe3o, pena e aplica\xe7\xe3o","A confer\xeancia segue a ordem do tempo, sem pular etapa.",C.cf2,D.kA,D.t,null,D.t)
C.csN=w(["O que precisa existir antes: lei definindo o crime e prevendo a pena.","Antes de qu\xea: antes da a\xe7\xe3o ou da omiss\xe3o da pessoa.","Lei nova mais grave alcan\xe7a fato antigo: n\xe3o, isso violaria a anterioridade do art. 1\xba.","Lei nova mais favor\xe1vel pode alcan\xe7ar: pode, pela regra do art. 2\xba do C\xf3digo Penal."],x.s)
C.dtd=new B.hv("Pergunta e resposta","Quem define crime e pena?","A lei. O juiz aplica, n\xe3o cria.",C.csN,D.uP,D.t,null,D.t)
C.bnX=new A.ag(61698,"MaterialIcons",!1)
C.dt6=new B.hv("Lei nova favor\xe1vel","E se a lei nova ajudar a pessoa?","A\xed entra o art. 2\xba do C\xf3digo Penal: lei posterior que descriminaliza a conduta ou favorece a pessoa pode alcan\xe7ar fatos anteriores. O art. 1\xba impede a volta prejudicial, n\xe3o o benef\xedcio legal.",D.t,C.bnX,D.t,null,D.t)
C.dt5=new B.hv("Liga\xe7\xf5es diretas","Constitui\xe7\xe3o e artigos vizinhos","Constitui\xe7\xe3o, art. 5\xba, XXXIX, repete a legalidade penal. C\xf3digo Penal, art. 2\xba, trata da lei posterior favor\xe1vel. O art. 3\xba cuida da lei excepcional ou tempor\xe1ria.",D.t,AN.Ef,D.t,null,D.t)
C.c9L=w([C.dtb,C.dt2,C.dte,C.dtd,C.dt6,C.dt5],x.U)
C.eiT=new A.E("Folhear",null,null,null,null,null,null,null,null,null,null)
C.aLD=new Q.oh(!0,null,C.eiT,x.fg)
C.e8I=new A.E("Rolar",null,null,null,null,null,null,null,null,null,null)
C.aLF=new Q.oh(!1,null,C.e8I,x.fg)
C.cb5=w([C.aLD,C.aLF],A.K("q<oh<C>>"))
C.amI=new B.pB("unknown",0,"unknown")
C.do1=new B.pB("xyz",1,"xyz")
C.dnV=new B.pB("fit",2,"fit")
C.dnZ=new B.pB("fith",3,"fitH")
C.do0=new B.pB("fitv",4,"fitV")
C.do_=new B.pB("fitr",5,"fitR")
C.dnW=new B.pB("fitb",6,"fitB")
C.dnX=new B.pB("fitbh",7,"fitBH")
C.dnY=new B.pB("fitbv",8,"fitBV")
C.ci7=w([C.amI,C.do1,C.dnV,C.dnZ,C.do0,C.do_,C.dnW,C.dnX,C.dnY],A.K("q<pB>"))
C.bnO=new A.ag(61574,"MaterialIcons",!0)
C.dt1=new B.hv("Cena 1","Brasileiro furta no exterior e volta","Cai no inciso II, al\xednea b. Se o furto tamb\xe9m \xe9 pun\xedvel l\xe1, o crime \xe9 extradit\xe1vel em tese, ele n\xe3o foi absolvido nem cumpriu pena l\xe1 e a punibilidade n\xe3o est\xe1 extinta, a lei brasileira alcan\xe7a o fato.",D.t,C.bnO,D.t,null,D.t)
C.dtc=new B.hv("Cena 2","Atentado contra o Presidente, l\xe1 fora","Cai no inciso I, al\xednea a. A lei brasileira alcan\xe7a direto, e pelo par\xe1grafo 1\xba mesmo que haja absolvi\xe7\xe3o ou condena\xe7\xe3o no estrangeiro.",D.t,D.en,D.t,null,D.t)
C.dt3=new B.hv("Cena 3","Estrangeiro atinge brasileiro, l\xe1 fora","Cai no par\xe1grafo 3\xba. Precisa das condi\xe7\xf5es do par\xe1grafo 2\xba, de a extradi\xe7\xe3o n\xe3o ter sido pedida ou ter sido negada e da requisi\xe7\xe3o do Ministro da Justi\xe7a.",D.t,C.a2o,D.t,null,D.t)
C.dta=new B.hv("Cena 4","Crime em navio brasileiro privado","Embarca\xe7\xe3o brasileira mercante ou privada, em territ\xf3rio estrangeiro e sem julgamento l\xe1: inciso II, al\xednea c, ainda dependendo das condi\xe7\xf5es do par\xe1grafo 2\xba.",D.t,C.a2c,D.t,null,D.t)
C.bnk=new A.ag(61041,"MaterialIcons",!1)
C.dt9=new B.hv("A pergunta que decide","Localize a cena antes de responder","\xc9 inciso I, inciso II ou par\xe1grafo 3\xba? S\xf3 depois confira se as condi\xe7\xf5es daquele grupo est\xe3o completas.",D.t,C.bnk,D.t,null,D.t)
C.cj6=w([C.dt1,C.dtc,C.dt3,C.dta,C.dt9],x.U)
C.aKr=new A.bw(0,D.ap,D.xM,D.h9,32)
C.aai=w([C.aKr],x.V)
C.cp9=w(["Importante","Revisar","Prova","D\xfavida"],x.s)
C.dop=new B.Pt(0,"none")
C.doq=new B.Pt(1,"clockwise90")
C.dor=new B.Pt(2,"clockwise180")
C.dos=new B.Pt(3,"clockwise270")
C.cpA=w([C.dop,C.doq,C.dor,C.dos],A.K("q<Pt>"))
C.cqL=w(["cpc","cp"],x.s)
C.abX=w([],x.gA)
C.lw=w([],x.Z)
C.FI=w([],x.n)
C.PY=w([],x.oG)
C.cuc=w([],x.G)
C.ac5=w([],x.d)
C.ctR=w([],x.dg)
C.pj=w([],x.R)
C.Q6=w([],A.K("q<C>"))
C.ctQ=w([],x.gC)
C.ac4=w([],x.bR)
C.ctS=w([],x.aF)
C.cuN=w(["codigo-penal","cp"],x.s)
C.cxt=w(["high","medium","default"],x.s)
C.do4=new B.nV(0,0,"ansi")
C.dod=new B.nV(1,1,"default_")
C.doh=new B.nV(2,2,"symbol")
C.do5=new B.nV(128,3,"shiftJis")
C.do6=new B.nV(129,4,"hangul")
C.do7=new B.nV(134,5,"gb2312")
C.do8=new B.nV(136,6,"chineseBig5")
C.do9=new B.nV(161,7,"greek")
C.doa=new B.nV(163,8,"vietnamese")
C.dob=new B.nV(177,9,"hebrew")
C.doc=new B.nV(178,10,"arabic")
C.doe=new B.nV(204,11,"cyrillic")
C.dof=new B.nV(222,12,"thai")
C.dog=new B.nV(238,13,"easternEuropean")
C.cxA=w([C.do4,C.dod,C.doh,C.do5,C.do6,C.do7,C.do8,C.do9,C.doa,C.dob,C.doc,C.doe,C.dof,C.dog],A.K("q<nV>"))
C.cDm=w(["cp","codigo-penal"],x.s)
C.dr2=new B.B7("Art. 1","Anterioridade da lei","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-1.mp3","Pode haver crime sem lei anterior?","Nao. Crime e pena exigem lei anterior.")
C.dr0=new B.B7("Art. 4","Tempo do crime","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-4.mp3","Qual momento conta como tempo do crime?","O momento da acao ou da omissao.")
C.dqZ=new B.B7("Art. 5","Territorialidade","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-5.mp3","Qual lei vale para crime no Brasil?","A lei brasileira, respeitados tratados internacionais.")
C.dqY=new B.B7("Art. 6","Lugar do crime","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-6.mp3","Onde o crime e considerado praticado?","Onde ocorreu a acao ou omissao e onde se produziu o resultado.")
C.dr1=new B.B7("Art. 14","Crime consumado e tentado","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-14.mp3","Quando o crime e tentado?","Quando a execucao comeca e nao se consuma por circunstancias alheias a vontade do agente.")
C.dr_=new B.B7("Art. 121","Homic\xeddio","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-121.mp3","Qual e a pena base do homicidio simples?","Reclusao de seis a vinte anos.")
C.dr3=new B.B7("Art. 155","Furto","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-155.mp3","O que e furto?","Subtrair coisa alheia movel, para si ou para outrem.")
C.aei=w([C.dr2,C.dr0,C.dqZ,C.dqY,C.dr1,C.dr_,C.dr3],A.K("q<B7>"))
C.aKI=new A.bw(0,D.ap,D.l9,D.h9,24)
C.cNv=w([C.aKI],x.V)
C.d6f={"rgba(234, 179, 8, 0.55)":0,"rgba(34, 197, 94, 0.55)":1,"rgba(59, 130, 246, 0.55)":2,"rgba(236, 72, 153, 0.55)":3,"rgba(249, 115, 22, 0.55)":4}
C.cTG=new A.a1(C.d6f,["amarelo","verde","azul","rosa","laranja"],x.l)
C.c2=new B.FI(1,"regra")
C.d2P=new B.bc("processo civil ser\xe1 ordenado, disciplinado e interpretado",C.c2,C.ar,"Os tr\xeas verbos mandam no artigo inteiro: o processo \xe9 organizado, disciplinado e interpretado seguindo a Constitui\xe7\xe3o, nunca solto dela.")
C.ci=new B.FI(2,"condicao")
C.d3w=new B.bc("conforme os valores e as normas fundamentais",C.ci,C.ar,"Conforme \xe9 a condi\xe7\xe3o de leitura: regra do CPC que fere valor ou norma fundamental da Constitui\xe7\xe3o n\xe3o se aplica daquele jeito.")
C.ct=new B.FI(0,"termoChave")
C.d3s=new B.bc("normas fundamentais",C.ct,C.bD,"S\xe3o as normas da base da Constitui\xe7\xe3o que sustentam o processo, como ser ouvido, se defender e ser tratado com igualdade.")
C.d2F=new B.bc("Constitui\xe7\xe3o da Rep\xfablica Federativa do Brasil",C.ct,C.ar,"A Constitui\xe7\xe3o \xe9 a r\xe9gua maior. O CPC n\xe3o manda sozinho, ele \xe9 lido debaixo dela.")
C.es=new B.FI(5,"alcance")
C.d3Q=new B.bc("observando-se as disposi\xe7\xf5es deste C\xf3digo",C.es,C.bD,"Constitui\xe7\xe3o primeiro, sem apagar o CPC: as regras do pr\xf3prio C\xf3digo continuam valendo dentro da r\xe9gua constitucional.")
C.c8u=w([C.d2P,C.d3w,C.d3s,C.d2F,C.d3Q],x.n)
C.d32=new B.bc("processo come\xe7a",C.c2,C.ar,"A primeira metade da regra diz quem d\xe1 o primeiro passo para o processo nascer.")
C.d1Y=new B.bc("iniciativa da parte",C.ct,C.ar,"Quem quer o processo \xe9 que entra com a a\xe7\xe3o. O juiz n\xe3o inventa processo por conta pr\xf3pria.")
C.lO=new B.FI(4,"efeito")
C.d3Z=new B.bc("se desenvolve",C.lO,C.bD,"Depois de nascer, o processo anda etapa por etapa at\xe9 a decis\xe3o, sem ficar parado esperando pedido a cada movimento.")
C.d1o=new B.bc("impulso oficial",C.ct,C.ar,"Impulso oficial \xe9 o juiz tocando o processo aberto: manda citar, marca audi\xeancia, organiza prazos e decide dentro do pedido.")
C.eQ=new B.FI(3,"excecao")
C.d1k=new B.bc("salvo as exce\xe7\xf5es previstas em lei",C.eQ,C.ar,"Salvo abre a exce\xe7\xe3o: s\xf3 nos casos que a pr\xf3pria lei autoriza \xe9 que o juiz pode come\xe7ar ou agir sem pedido da parte.")
C.d1t=new B.bc("exce\xe7\xf5es previstas em lei",C.ci,C.bD,"A exce\xe7\xe3o precisa estar escrita em lei. Sem previs\xe3o legal, vale a regra: parte come\xe7a, juiz toca.")
C.cE5=w([C.d32,C.d1Y,C.d3Z,C.d1o,C.d1k,C.d1t],x.n)
C.d1L=new B.bc("N\xe3o se excluir\xe1",C.c2,C.ar,"A regra fecha a porta da recusa: direito amea\xe7ado ou machucado n\xe3o fica sem juiz para olhar.")
C.d2I=new B.bc("aprecia\xe7\xe3o jurisdicional",C.ct,C.ar,"Aprecia\xe7\xe3o jurisdicional \xe9 o juiz examinar o caso. \xc9 o nome t\xe9cnico da porta aberta do Judici\xe1rio.")
C.d1v=new B.bc("amea\xe7a ou les\xe3o a direito",C.ci,C.ar,"Amea\xe7a j\xe1 basta, n\xe3o precisa esperar o preju\xedzo acontecer. Les\xe3o \xe9 o direito j\xe1 atingido, amea\xe7a \xe9 o risco dele ser atingido.")
C.d2A=new B.bc("permitida a arbitragem",C.c2,C.bD,"Arbitragem \xe9 caminho oficial fora do juiz: as partes escolhem um \xe1rbitro para decidir, nos casos que a lei permite.")
C.d3p=new B.bc("na forma da lei",C.ci,C.bD,"A arbitragem n\xe3o vale de qualquer jeito. Ela precisa seguir a forma e os limites da lei dela.")
C.d1M=new B.bc("Estado promover\xe1",C.c2,C.bD,"O Estado tem o dever de empurrar a solu\xe7\xe3o conversada, n\xe3o s\xf3 de julgar briga pronta.")
C.d38=new B.bc("sempre que poss\xedvel",C.ci,C.bD,"Acordo \xe9 o caminho preferido quando cabe no caso. Quando n\xe3o \xe9 poss\xedvel, o processo segue para a decis\xe3o do juiz.")
C.d3D=new B.bc("solu\xe7\xe3o consensual dos conflitos",C.ct,C.ar,"Consensual \xe9 resolvido em acordo entre as partes, com ajuda de conciliador ou mediador, e o acordo vale como decis\xe3o cobr\xe1vel.")
C.d1p=new B.bc("concilia\xe7\xe3o, a media\xe7\xe3o e outros m\xe9todos de solu\xe7\xe3o consensual de conflitos",C.ct,C.bD,"Concilia\xe7\xe3o e media\xe7\xe3o s\xe3o os dois m\xe9todos nomeados, e a lei deixa a porta aberta para outros m\xe9todos de acordo.")
C.d0V=new B.bc("dever\xe3o ser estimulados",C.c2,C.bD,"N\xe3o \xe9 favor: ju\xedzes, advogados, defensores e Minist\xe9rio P\xfablico devem estimular o acordo de verdade.")
C.d1P=new B.bc("inclusive no curso do processo judicial",C.es,C.ar,"O alcance vai at\xe9 dentro do processo j\xe1 aberto: mesmo com a a\xe7\xe3o andando, o acordo continua sendo estimulado.")
C.crb=w([C.d1L,C.d2I,C.d1v,C.d2A,C.d3p,C.d1M,C.d38,C.d3D,C.d1p,C.d0V,C.d1P],x.n)
C.d3U=new B.bc("partes t\xeam o direito de obter",C.c2,C.ar,"N\xe3o \xe9 favor do Judici\xe1rio: obter a solu\xe7\xe3o completa \xe9 direito das partes, dos dois lados.")
C.d2g=new B.bc("prazo razo\xe1vel",C.ct,C.ar,"Tempo justo, sem pressa que atropela a defesa e sem eternidade que faz o direito perder o sentido.")
C.d1c=new B.bc("solu\xe7\xe3o integral do m\xe9rito",C.ct,C.ar,"Integral \xe9 o pedido inteiro decidido, sem deixar peda\xe7o do m\xe9rito para depois sem resposta.")
C.d2x=new B.bc("inclu\xedda a atividade satisfativa",C.lO,C.ar,"Ganhar no papel n\xe3o basta: a solu\xe7\xe3o inclui receber de verdade, com a atividade que entrega o bem da vida.")
C.d3t=new B.bc("atividade satisfativa",C.ci,C.bD,"Satisfativa \xe9 a etapa que satisfaz o direito na pr\xe1tica, como entregar a casa, pagar o valor ou cumprir a obriga\xe7\xe3o.")
C.chf=w([C.d3U,C.d2g,C.d1c,C.d2x,C.d3t],x.n)
C.d2Y=new B.bc("Aquele que de qualquer forma participa do processo",C.es,C.ar,"O alcance \xe9 total: autor, r\xe9u, advogado, testemunha, perito e juiz. De qualquer forma participa, de qualquer forma deve boa-f\xe9.")
C.d2G=new B.bc("deve comportar-se",C.c2,C.ar,"N\xe3o \xe9 conselho, \xe9 dever. O comportamento dentro do processo \xe9 obrigado a seguir a boa-f\xe9 do come\xe7o ao fim.")
C.d1w=new B.bc("de acordo com a boa-f\xe9",C.ct,C.ar,"Boa-f\xe9 aqui \xe9 honestidade e lealdade na conduta: sem mentira, sem documento escondido, sem atraso de prop\xf3sito e sem voltar atr\xe1s depois de criar confian\xe7a.")
C.d3M=new B.bc("boa-f\xe9",C.lO,C.bD,"Quem quebra a boa-f\xe9 pode ter o ato anulado, pagar multa por litig\xe2ncia de m\xe1-f\xe9 e indenizar o preju\xedzo causado.")
C.c4u=w([C.d2Y,C.d2G,C.d1w,C.d3M],x.n)
C.d0Z=new B.bc("Todos os sujeitos do processo",C.es,C.ar,"Todos mesmo: juiz, autor, r\xe9u, advogados, Minist\xe9rio P\xfablico e auxiliares da Justi\xe7a. Ningu\xe9m assiste de camarote.")
C.d1h=new B.bc("devem cooperar entre si",C.c2,C.ar,"Cooperar \xe9 dever, n\xe3o favor. Cada um faz a sua parte para o caso andar direito, sem abrir m\xe3o da pr\xf3pria defesa.")
C.d1X=new B.bc("tempo razo\xe1vel",C.ci,C.ar,"A decis\xe3o precisa chegar em dura\xe7\xe3o justa: sem pressa que atropela a defesa e sem demora que faz o direito perder o sentido.")
C.d3G=new B.bc("decis\xe3o de m\xe9rito",C.ct,C.ar,"M\xe9rito \xe9 o fundo do pedido, quem tem raz\xe3o na briga de verdade. A coopera\xe7\xe3o existe para o juiz decidir isso, e n\xe3o s\xf3 quest\xf5es de forma.")
C.d37=new B.bc("justa e efetiva",C.lO,C.ar,"Justa no caso concreto e efetiva na vida real: pagamento, entrega ou cumprimento acontecendo de verdade, n\xe3o s\xf3 no papel.")
C.cHe=w([C.d0Z,C.d1h,C.d1X,C.d3G,C.d37],x.n)
C.d3L=new B.bc("\xc9 assegurada \xe0s partes",C.c2,C.ar,"Paridade \xe9 direito assegurado aos dois lados, n\xe3o favor do juiz. Autor e r\xe9u jogam com as mesmas chances.")
C.d1y=new B.bc("paridade de tratamento",C.ct,C.ar,"Igualdade de oportunidades ao longo de todo o processo, sem privil\xe9gio criado pelo juiz para um dos lados.")
C.d1a=new B.bc("exerc\xedcio de direitos e faculdades processuais",C.es,C.bD,"Pedir prova, juntar documento, recorrer e ser ouvido s\xe3o oportunidades dos dois lados, nas mesmas condi\xe7\xf5es.")
C.d2D=new B.bc("meios de defesa",C.es,C.ar,"Cada parte conhece os argumentos e as provas do outro e tem prazo real para responder antes da decis\xe3o.")
C.d3c=new B.bc("\xf4nus, aos deveres e \xe0 aplica\xe7\xe3o de san\xe7\xf5es processuais",C.es,C.bD,"A mesma r\xe9gua vale para quem deve provar, cumprir prazo ou pagar multa. Diferen\xe7a s\xf3 quando a pr\xf3pria lei prev\xea para equilibrar for\xe7as desiguais.")
C.d2W=new B.bc("competindo ao juiz zelar",C.c2,C.ar,"Zelar \xe9 tarefa ativa do juiz: ele garante a paridade e impede a decis\xe3o de surpresa.")
C.d2K=new B.bc("efetivo contradit\xf3rio",C.ct,C.ar,"Contradit\xf3rio de verdade: saber o que o outro lado apresentou e poder responder antes de o juiz decidir.")
C.cmK=w([C.d3L,C.d1y,C.d1a,C.d2D,C.d3c,C.d2W,C.d2K],x.n)
C.d3N=new B.bc("Ao aplicar o ordenamento jur\xeddico",C.ci,C.bD,"O juiz aplica o conjunto das leis ao caso concreto. O art. 8 orienta esse momento, n\xe3o cria regra fora da lei.")
C.d1d=new B.bc("o juiz atender\xe1",C.c2,C.ar,"Atender\xe1 \xe9 dever: fins sociais, bem comum e dignidade entram obrigatoriamente na decis\xe3o.")
C.d2S=new B.bc("fins sociais",C.ct,C.ar,"A decis\xe3o olha o efeito na sociedade, al\xe9m da briga dos dois lados, sem premiar abuso nem criar injusti\xe7a coletiva.")
C.d1i=new B.bc("exig\xeancias do bem comum",C.ct,C.bD,"O interesse de todos pesa na aplica\xe7\xe3o da lei, junto com o interesse das partes do processo.")
C.d22=new B.bc("resguardando e promovendo a dignidade da pessoa humana",C.c2,C.ar,"Nenhuma decis\xe3o esmaga a pessoa: o m\xednimo para viver com dignidade, como moradia, alimenta\xe7\xe3o e sal\xe1rio de subsist\xeancia, fica protegido.")
C.d2p=new B.bc("proporcionalidade",C.ci,C.ar,"A medida do juiz cabe no tamanho do problema: nem fraca a ponto de n\xe3o resolver, nem pesada a ponto de punir al\xe9m do necess\xe1rio.")
C.d1e=new B.bc("razoabilidade",C.ci,C.bD,"Bom senso no caso concreto, fugindo da decis\xe3o absurda que a letra fria produziria sem olhar as circunst\xe2ncias reais.")
C.d39=new B.bc("legalidade",C.ci,C.ar,"O juiz continua preso \xe0 lei. Fins sociais e dignidade orientam a aplica\xe7\xe3o, nunca substituem a lei pela vontade do juiz.")
C.d3g=new B.bc("publicidade",C.ci,C.bD,"Decis\xe3o \xe0s claras, fundamentada e acess\xedvel \xe0s partes, ressalvados os casos de segredo de justi\xe7a previstos em lei.")
C.d2a=new B.bc("efici\xeancia",C.lO,C.bD,"Resolver sem desperd\xedcio de tempo, dinheiro e atos in\xfateis, mantendo defesa e contradit\xf3rio.")
C.ckk=w([C.d3N,C.d1d,C.d2S,C.d1i,C.d22,C.d2p,C.d1e,C.d39,C.d3g,C.d2a],x.n)
C.d20=new B.bc("N\xe3o se proferir\xe1 decis\xe3o contra uma das partes",C.c2,C.ar,"A proibi\xe7\xe3o mira a decis\xe3o que prejudica uma das partes. \xc9 contra ela que a oitiva pr\xe9via protege.")
C.d2J=new B.bc("sem que ela seja previamente ouvida",C.ci,C.ar,"Previamente \xe9 antes da decis\xe3o, com chance real de responder e provar. Ouvir depois n\xe3o cumpre a regra, fora das exce\xe7\xf5es.")
C.d1m=new B.bc("O disposto no caput n\xe3o se aplica",C.eQ,C.ar,"Aqui abre a lista fechada de tr\xeas situa\xe7\xf5es em que a decis\xe3o pode sair antes da oitiva.")
C.d2U=new B.bc("\xe0 tutela provis\xf3ria de urg\xeancia",C.eQ,C.ar,"Quando esperar a resposta pode causar dano grave, o juiz decide na hora e ouve a outra parte logo depois.")
C.d18=new B.bc("\xe0s hip\xf3teses de tutela da evid\xeancia previstas no art. 311, incisos II e III",C.eQ,C.ar,"S\xf3 dois incisos do art. 311: abuso de defesa ou prop\xf3sito protelat\xf3rio, e devolu\xe7\xe3o de bem com prova documental de dep\xf3sito. As outras hip\xf3teses de evid\xeancia exigem oitiva pr\xe9via.")
C.d1O=new B.bc("\xe0 decis\xe3o prevista no art. 701",C.eQ,C.ar,"\xc9 o mandado inicial da a\xe7\xe3o monit\xf3ria, de pagamento, entrega ou cumprimento. O r\xe9u se defende depois, por embargos.")
C.c_g=w([C.d20,C.d2J,C.d1m,C.d2U,C.d18,C.d1O],x.n)
C.d1q=new B.bc("O juiz n\xe3o pode decidir",C.c2,C.ar,"Proibi\xe7\xe3o direta ao julgador: fundamento n\xe3o debatido n\xe3o sustenta decis\xe3o.")
C.d2e=new B.bc("em grau algum de jurisdi\xe7\xe3o",C.es,C.ar,"Vale no primeiro grau, na apela\xe7\xe3o e nos tribunais superiores. Nenhum julgador pode surpreender as partes.")
C.d2Z=new B.bc("com base em fundamento",C.ct,C.ar,"Fundamento \xe9 a raz\xe3o de decidir, fato, prova, lei ou interpreta\xe7\xe3o que sustenta o resultado.")
C.d1U=new B.bc("n\xe3o se tenha dado \xe0s partes oportunidade de se manifestar",C.ci,C.ar,"A oportunidade precisa ser sobre aquele fundamento espec\xedfico, com prazo e meio reais para falar antes da decis\xe3o.")
C.d1C=new B.bc("ainda que se trate de mat\xe9ria sobre a qual deva decidir de of\xedcio",C.es,C.ar,"Mesmo a quest\xe3o que o juiz conhece sozinho, sem pedido, n\xe3o pode entrar de surpresa na decis\xe3o. Conhecer de of\xedcio pode, surpreender n\xe3o.")
C.c9d=w([C.d1q,C.d2e,C.d2Z,C.d1U,C.d1C],x.n)
C.d1l=new B.bc("Todos os julgamentos dos \xf3rg\xe3os do Poder Judici\xe1rio ser\xe3o p\xfablicos",C.c2,C.ar,"Porta aberta \xe9 a regra: qualquer pessoa pode assistir ao julgamento e fiscalizar a Justi\xe7a trabalhando.")
C.d34=new B.bc("fundamentadas todas as decis\xf5es",C.c2,C.ar,"Toda decis\xe3o escreve os motivos de fato e de direito, enfrentando os argumentos capazes de mudar a conclus\xe3o.")
C.d3q=new B.bc("sob pena de nulidade",C.lO,C.ar,"Decis\xe3o sem fundamento cai. N\xe3o \xe9 detalhe de estilo, \xe9 defeito grave que obriga a refazer.")
C.d2h=new B.bc("Nos casos de segredo de justi\xe7a",C.eQ,C.ar,"A exce\xe7\xe3o protege intimidade, como em muitos casos de fam\xedlia. Fecha a porta para o p\xfablico, sem dispensar o fundamento.")
C.d21=new B.bc("pode ser autorizada a presen\xe7a somente das partes, de seus advogados, de defensores p\xfablicos ou do Minist\xe9rio P\xfablico",C.es,C.bD,"A lista de quem pode estar na sala \xe9 fechada: partes, advogados, defensores p\xfablicos e Minist\xe9rio P\xfablico. P\xfablico em geral fica de fora.")
C.cBS=w([C.d1l,C.d34,C.d3q,C.d2h,C.d21],x.n)
C.d1D=new B.bc("atender\xe3o, preferencialmente, \xe0 ordem cronol\xf3gica de conclus\xe3o",C.c2,C.ar,"A fila conta da conclus\xe3o, quando o processo ficou pronto para decis\xe3o. Preferencialmente mostra que existem exclus\xf5es escritas na pr\xf3pria regra.")
C.d3e=new B.bc("para proferir senten\xe7a ou ac\xf3rd\xe3o",C.es,C.bD,"A ordem vale para a senten\xe7a do juiz e para o ac\xf3rd\xe3o do tribunal.")
C.d3I=new B.bc("A lista de processos aptos a julgamento dever\xe1 estar permanentemente \xe0 disposi\xe7\xe3o para consulta p\xfablica em cart\xf3rio e na rede mundial de computadores",C.c2,C.ar,"A fila \xe9 p\xfablica e permanente: qualquer pessoa consulta em cart\xf3rio e na internet e confere o lugar do processo.")
C.d3h=new B.bc("Est\xe3o exclu\xeddos da regra do caput",C.eQ,C.ar,"Aqui abre a lista dos nove grupos que podem ser julgados fora da ordem cronol\xf3gica.")
C.d2_=new B.bc("as senten\xe7as proferidas em audi\xeancia, homologat\xf3rias de acordo ou de improced\xeancia liminar do pedido",C.eQ,C.bD,"Decis\xf5es que nascem prontas: senten\xe7a na audi\xeancia, acordo homologado e pedido manifestamente improcedente julgado de in\xedcio.")
C.d13=new B.bc("o julgamento de processos em bloco para aplica\xe7\xe3o de tese jur\xeddica firmada em julgamento de casos repetitivos",C.eQ,C.bD,"Definida a tese dos repetitivos, muitos processos iguais s\xe3o decididos de uma vez, fora da fila individual.")
C.d3S=new B.bc("o julgamento de recursos repetitivos ou de incidente de resolu\xe7\xe3o de demandas repetitivas",C.eQ,C.bD,"O julgamento que firma a tese para muitos casos iguais tamb\xe9m fica fora da ordem comum.")
C.d29=new B.bc("as decis\xf5es proferidas com base nos arts. 485 e 932",C.eQ,C.bD,"Decis\xf5es de extin\xe7\xe3o sem m\xe9rito e decis\xf5es do relator nos tribunais n\xe3o esperam a fila da senten\xe7a ou do ac\xf3rd\xe3o.")
C.d1A=new B.bc("o julgamento de embargos de declara\xe7\xe3o",C.eQ,C.bD,"Embargos que pedem esclarecimento de obscuridade, contradi\xe7\xe3o ou omiss\xe3o s\xe3o julgados fora da ordem.")
C.d1Z=new B.bc("o julgamento de agravo interno",C.eQ,C.bD,"O recurso contra decis\xe3o do relator, julgado pelo colegiado, tamb\xe9m fica fora da fila.")
C.d2b=new B.bc("as prefer\xeancias legais e as metas estabelecidas pelo Conselho Nacional de Justi\xe7a",C.eQ,C.ar,"Prioridade que a lei d\xe1 a certas pessoas ou causas, e metas do CNJ, passam na frente da ordem comum.")
C.d2B=new B.bc("os processos criminais, nos \xf3rg\xe3os jurisdicionais que tenham compet\xeancia penal",C.eQ,C.bD,"Na vara ou \xf3rg\xe3o que tamb\xe9m julga crime, o processo criminal n\xe3o segue a fila civil do caput.")
C.d2M=new B.bc("a causa que exija urg\xeancia no julgamento, assim reconhecida por decis\xe3o fundamentada",C.eQ,C.ar,"Urg\xeancia fura a fila, mas precisa ser reconhecida em decis\xe3o com motivos escritos. Pressa alegada sem fundamento n\xe3o basta.")
C.d2H=new B.bc("respeitar-se-\xe1 a ordem cronol\xf3gica das conclus\xf5es entre as prefer\xeancias legais",C.c2,C.bD,"Entre os preferenciais tamb\xe9m h\xe1 fila: lista pr\xf3pria, respeitando a cronologia das conclus\xf5es de cada um.")
C.d2R=new B.bc("o requerimento formulado pela parte n\xe3o altera a ordem cronol\xf3gica para a decis\xe3o",C.c2,C.ar,"Pedido de pressa n\xe3o compra lugar. Depois de entrar na lista, a posi\xe7\xe3o fica protegida.")
C.d2T=new B.bc("exceto quando implicar a reabertura da instru\xe7\xe3o ou a convers\xe3o do julgamento em dilig\xeancia",C.eQ,C.bD,"S\xf3 sai da fila o processo que precisa voltar a produzir prova ou cumprir dilig\xeancia antes de decidir.")
C.d2L=new B.bc("o processo retornar\xe1 \xe0 mesma posi\xe7\xe3o em que anteriormente se encontrava na lista",C.lO,C.ar,"Depois da dilig\xeancia ou da instru\xe7\xe3o reaberta, o processo volta exatamente ao lugar que ocupava. N\xe3o vai para o fim.")
C.d3W=new B.bc("Ocupar\xe1 o primeiro lugar na lista",C.lO,C.ar,"Primeiro lugar \xe9 o pr\xeamio de quem j\xe1 esperou e teve a decis\xe3o anulada, ou volta para reexame na hip\xf3tese do art. 1.040, inciso II.")
C.d3V=new B.bc("tiver sua senten\xe7a ou ac\xf3rd\xe3o anulado, salvo quando houver necessidade de realiza\xe7\xe3o de dilig\xeancia ou de complementa\xe7\xe3o da instru\xe7\xe3o",C.ci,C.bD,"Senten\xe7a ou ac\xf3rd\xe3o anulado volta ao primeiro lugar, a menos que precise de dilig\xeancia ou de completar a prova antes.")
C.d1V=new B.bc("se enquadrar na hip\xf3tese do art. 1.040, inciso II",C.ci,C.bD,"\xc9 o reexame pelo tribunal de origem depois da tese firmada em recurso repetitivo. Tamb\xe9m ocupa o primeiro lugar.")
C.c_W=w([C.d1D,C.d3e,C.d3I,C.d3h,C.d2_,C.d13,C.d3S,C.d29,C.d1A,C.d1Z,C.d2b,C.d2B,C.d2M,C.d2H,C.d2R,C.d2T,C.d2L,C.d3W,C.d3V,C.d1V],x.n)
C.d17=new B.bc("A jurisdi\xe7\xe3o civil ser\xe1 regida",C.c2,C.ar,"A regra de condu\xe7\xe3o do processo civil julgado no Brasil \xe9 a brasileira.")
C.d4_=new B.bc("pelas normas processuais brasileiras",C.ct,C.ar,"Cita\xe7\xe3o, prazos, provas e recursos seguem o CPC e as leis processuais do Brasil.")
C.d3_=new B.bc("ressalvadas as disposi\xe7\xf5es espec\xedficas",C.eQ,C.ar,"A exce\xe7\xe3o \xe9 estreita: s\xf3 a disposi\xe7\xe3o espec\xedfica, sobre aquele ponto do processo.")
C.d1E=new B.bc("previstas em tratados, conven\xe7\xf5es ou acordos internacionais",C.ci,C.bD,"A disposi\xe7\xe3o precisa estar em compromisso internacional, n\xe3o em contrato ou costume estrangeiro.")
C.d2z=new B.bc("de que o Brasil seja parte",C.ci,C.ar,"Sem o Brasil ser parte do tratado, a exce\xe7\xe3o n\xe3o existe e vale a regra brasileira inteira.")
C.cnf=w([C.d17,C.d4_,C.d3_,C.d1E,C.d2z],x.n)
C.d1b=new B.bc("A norma processual n\xe3o retroagir\xe1",C.c2,C.ar,"A regra nova n\xe3o volta no tempo para desfazer ato j\xe1 praticado e v\xe1lido.")
C.d2V=new B.bc("ser\xe1 aplic\xe1vel imediatamente aos processos em curso",C.c2,C.ar,"Processo em curso n\xe3o congela: os atos seguintes j\xe1 seguem a norma nova.")
C.d3b=new B.bc("respeitados os atos processuais praticados",C.ci,C.ar,"Cita\xe7\xe3o, audi\xeancia e prova feitos sob a lei antiga continuam valendo.")
C.d11=new B.bc("as situa\xe7\xf5es jur\xeddicas consolidadas",C.ct,C.bD,"Posi\xe7\xe3o j\xe1 fechada, como prazo encerrado, fica protegida contra a mudan\xe7a.")
C.d0W=new B.bc("sob a vig\xeancia da norma revogada",C.es,C.bD,"O respeito vale para o que se consolidou enquanto a norma antiga vigorava.")
C.c_Q=w([C.d1b,C.d2V,C.d3b,C.d11,C.d0W],x.n)
C.d3m=new B.bc("Na aus\xeancia de normas",C.ci,C.ar,"A porta de entrada do CPC \xe9 o sil\xeancio da lei pr\xf3pria sobre aquele ponto.")
C.d19=new B.bc("que regulem processos eleitorais, trabalhistas ou administrativos",C.es,C.ar,"S\xe3o os tr\xeas territ\xf3rios que podem receber a ajuda do CPC.")
C.d1W=new B.bc("as disposi\xe7\xf5es deste C\xf3digo lhes ser\xe3o aplicadas",C.c2,C.bD,"\xc9 o CPC que empresta a regra que falta no processo especial.")
C.d2d=new B.bc("supletiva e subsidiariamente",C.ct,C.ar,"Supletiva completa o que falta, subsidi\xe1ria ajuda a interpretar o que existe.")
C.ckf=w([C.d3m,C.d19,C.d1W,C.d2d],x.n)
C.d1f=new B.bc("A jurisdi\xe7\xe3o civil \xe9 exercida",C.c2,C.ar,"Jurisdi\xe7\xe3o \xe9 o poder de julgar a briga civil e mandar cumprir a decis\xe3o.")
C.d3f=new B.bc("pelos ju\xedzes e pelos tribunais",C.ct,C.ar,"Ju\xedzes em primeiro grau e tribunais nos recursos e causas pr\xf3prias.")
C.d3K=new B.bc("em todo o territ\xf3rio nacional",C.es,C.ar,"O poder de julgar cobre o pa\xeds inteiro, sem buraco de jurisdi\xe7\xe3o.")
C.d23=new B.bc("conforme as disposi\xe7\xf5es deste C\xf3digo",C.ci,C.bD,"O exerc\xedcio segue compet\xeancia, procedimento e limites do CPC, n\xe3o vontade solta.")
C.c_L=w([C.d1f,C.d3f,C.d3K,C.d23],x.n)
C.d3v=new B.bc("Para postular em ju\xedzo",C.c2,C.ar,"Postular \xe9 pedir ao juiz. A porta do processo tem dois requisitos escritos no artigo.")
C.d26=new B.bc("\xe9 necess\xe1rio ter interesse",C.ct,C.ar,"Interesse \xe9 necessidade e utilidade da decis\xe3o para proteger o direito.")
C.d1u=new B.bc("e legitimidade",C.ct,C.ar,"Legitimidade \xe9 ser a pessoa certa para pedir, titular do direito ou autorizado pela lei.")
C.cHr=w([C.d3v,C.d26,C.d1u],x.n)
C.d2O=new B.bc("Ningu\xe9m poder\xe1 pleitear direito alheio em nome pr\xf3prio",C.c2,C.ar,"A regra protege o dono do direito: s\xf3 ele pleiteia, em nome pr\xf3prio.")
C.d2r=new B.bc("salvo quando autorizado pelo ordenamento jur\xeddico",C.eQ,C.ar,"A exce\xe7\xe3o \xe9 a substitui\xe7\xe3o processual, e a autoriza\xe7\xe3o vem da lei, n\xe3o da amizade.")
C.d1H=new B.bc("Havendo substitui\xe7\xe3o processual",C.ci,C.ar,"Substituto defende em nome pr\xf3prio o direito do substitu\xeddo, com autoriza\xe7\xe3o legal.")
C.d1B=new B.bc("o substitu\xeddo poder\xe1 intervir como assistente litisconsorcial",C.es,C.bD,"O dono do direito pode entrar ao lado do substituto e acompanhar a defesa.")
C.cMT=w([C.d2O,C.d2r,C.d1H,C.d1B],x.n)
C.d2C=new B.bc("O interesse do autor pode limitar-se \xe0 declara\xe7\xe3o",C.c2,C.ar,"Pedir s\xf3 a declara\xe7\xe3o j\xe1 \xe9 interesse suficiente, sem dinheiro junto.")
C.d2y=new B.bc("da exist\xeancia, da inexist\xeancia ou do modo de ser de uma rela\xe7\xe3o jur\xeddica",C.ct,C.ar,"O juiz declara se a rela\xe7\xe3o existe, n\xe3o existe ou como ela \xe9.")
C.d2f=new B.bc("da autenticidade ou da falsidade de documento",C.ct,C.ar,"Documento verdadeiro ou falso tamb\xe9m \xe9 declarado pelo juiz.")
C.ca_=w([C.d2C,C.d2y,C.d2f],x.n)
C.d3X=new B.bc("\xc9 admiss\xedvel a a\xe7\xe3o meramente declarat\xf3ria",C.c2,C.ar,"A a\xe7\xe3o que pede s\xf3 a declara\xe7\xe3o est\xe1 aberta, sem condena\xe7\xe3o obrigat\xf3ria.")
C.d31=new B.bc("ainda que tenha ocorrido a viola\xe7\xe3o do direito",C.es,C.ar,"O dano j\xe1 acontecido n\xe3o fecha a porta da declara\xe7\xe3o.")
C.cOk=w([C.d3X,C.d31],x.n)
C.d24=new B.bc("Compete \xe0 autoridade judici\xe1ria brasileira",C.c2,C.ar,"\xc9 o juiz brasileiro quem processa e julga quando existe uma das liga\xe7\xf5es do artigo.")
C.d2n=new B.bc("o r\xe9u, qualquer que seja a sua nacionalidade, estiver domiciliado no Brasil",C.ci,C.ar,"Nacionalidade n\xe3o importa: r\xe9u domiciliado no Brasil responde aqui.")
C.d36=new B.bc("no Brasil tiver de ser cumprida a obriga\xe7\xe3o",C.ci,C.ar,"Entrega, pagamento ou servi\xe7o a cumprir no Brasil traz a causa para c\xe1.")
C.d35=new B.bc("o fundamento seja fato ocorrido ou ato praticado no Brasil",C.ci,C.ar,"Fato ou ato acontecido no Brasil fundamenta a a\xe7\xe3o perante o juiz brasileiro.")
C.d2E=new B.bc("considera-se domiciliada no Brasil a pessoa jur\xeddica estrangeira",C.c2,C.bD,"Empresa estrangeira instalada aqui \xe9 tratada como domiciliada no Brasil.")
C.d3J=new B.bc("ag\xeancia, filial ou sucursal",C.ct,C.bD,"S\xe3o as formas de instala\xe7\xe3o da empresa estrangeira que contam como domic\xedlio aqui.")
C.c5f=w([C.d24,C.d2n,C.d36,C.d35,C.d2E,C.d3J],x.n)
C.d3E=new B.bc("Compete, ainda, \xe0 autoridade judici\xe1ria brasileira",C.c2,C.ar,"O ainda mostra que s\xe3o portas a mais, somadas \xe0s do art. 21.")
C.d0U=new B.bc("de alimentos",C.ct,C.ar,"A\xe7\xf5es de alimentos t\xeam portas pr\xf3prias de compet\xeancia brasileira.")
C.d1K=new B.bc("o credor tiver domic\xedlio ou resid\xeancia no Brasil",C.ci,C.ar,"Quem deve receber os alimentos morando aqui pode pedir aqui.")
C.d1z=new B.bc("o r\xe9u mantiver v\xednculos no Brasil",C.ci,C.bD,"Bens, renda ou benef\xedcios econ\xf4micos do r\xe9u no Brasil abrem a porta.")
C.d10=new B.bc("decorrentes de rela\xe7\xf5es de consumo",C.ct,C.ar,"Compra e servi\xe7o de consumo entram na compet\xeancia brasileira pela condi\xe7\xe3o seguinte.")
C.d3B=new B.bc("o consumidor tiver domic\xedlio ou resid\xeancia no Brasil",C.ci,C.ar,"Consumidor morando aqui processa aqui, mesmo contra fornecedor de fora.")
C.d2l=new B.bc("expressa ou tacitamente, se submeterem \xe0 jurisdi\xe7\xe3o nacional",C.ci,C.bD,"Partes que aceitam o juiz brasileiro, por escrito ou pelo comportamento, respondem aqui.")
C.cDX=w([C.d3E,C.d0U,C.d1K,C.d1z,C.d10,C.d3B,C.d2l],x.n)
C.d1_=new B.bc("Compete \xe0 autoridade judici\xe1ria brasileira, com exclus\xe3o de qualquer outra",C.c2,C.ar,"Compet\xeancia exclusiva: nenhum juiz estrangeiro decide no lugar do brasileiro.")
C.d1J=new B.bc("a\xe7\xf5es relativas a im\xf3veis situados no Brasil",C.ct,C.ar,"Im\xf3vel situado aqui \xe9 discutido perante a autoridade brasileira.")
C.d1Q=new B.bc("em mat\xe9ria de sucess\xe3o heredit\xe1ria",C.ct,C.bD,"Heran\xe7a com bens no Brasil entra na compet\xeancia exclusiva.")
C.d3F=new B.bc("invent\xe1rio e \xe0 partilha de bens situados no Brasil",C.c2,C.ar,"Levantar e dividir os bens daqui \xe9 tarefa do juiz brasileiro.")
C.d3H=new B.bc("em div\xf3rcio, separa\xe7\xe3o judicial ou dissolu\xe7\xe3o de uni\xe3o est\xe1vel",C.ci,C.bD,"O fim do casamento ou da uni\xe3o atrai a partilha dos bens daqui.")
C.d3n=new B.bc("ainda que o titular seja de nacionalidade estrangeira",C.es,C.bD,"Titular estrangeiro ou morando fora n\xe3o tira a partilha daqui.")
C.czg=w([C.d1_,C.d1J,C.d1Q,C.d3F,C.d3H,C.d3n],x.n)
C.d3z=new B.bc("A a\xe7\xe3o proposta perante tribunal estrangeiro n\xe3o induz litispend\xeancia",C.c2,C.ar,"Processo l\xe1 fora n\xe3o trava a mesma causa no Brasil por litispend\xeancia.")
C.d3l=new B.bc("n\xe3o obsta a que a autoridade judici\xe1ria brasileira conhe\xe7a da mesma causa",C.c2,C.ar,"O juiz brasileiro pode conhecer da mesma causa e das conexas.")
C.d1g=new B.bc("ressalvadas as disposi\xe7\xf5es em contr\xe1rio de tratados internacionais e acordos bilaterais",C.eQ,C.ar,"Tratado ou acordo em vigor no Brasil pode trazer regra diferente.")
C.d0Y=new B.bc("A pend\xeancia de causa perante a jurisdi\xe7\xe3o brasileira n\xe3o impede a homologa\xe7\xe3o de senten\xe7a judicial estrangeira",C.es,C.bD,"Causa andando aqui n\xe3o impede homologar a senten\xe7a de fora exigida para efeitos no Brasil.")
C.chl=w([C.d3z,C.d3l,C.d1g,C.d0Y],x.n)
C.d25=new B.bc("N\xe3o compete \xe0 autoridade judici\xe1ria brasileira",C.c2,C.ar,"Com a cl\xe1usula v\xe1lida e arguida, o juiz brasileiro n\xe3o processa nem julga a a\xe7\xe3o.")
C.d3a=new B.bc("cl\xe1usula de elei\xe7\xe3o de foro exclusivo estrangeiro",C.ct,C.ar,"As partes escolheram s\xf3 o foro de outro pa\xeds para as brigas do contrato.")
C.d2j=new B.bc("em contrato internacional",C.ci,C.ar,"A regra \xe9 para contrato que atravessa fronteiras.")
C.d0T=new B.bc("arguida pelo r\xe9u na contesta\xe7\xe3o",C.ci,C.ar,"O r\xe9u precisa levantar a cl\xe1usula na defesa, no momento pr\xf3prio.")
C.d3O=new B.bc("N\xe3o se aplica o disposto no caput \xe0s hip\xf3teses de compet\xeancia internacional exclusiva",C.eQ,C.ar,"Im\xf3vel, heran\xe7a e partilha de bens no Brasil continuam s\xf3 com juiz brasileiro.")
C.cj3=w([C.d25,C.d3a,C.d2j,C.d0T,C.d3O],x.n)
C.d3R=new B.bc("coopera\xe7\xe3o jur\xeddica internacional ser\xe1 regida por tratado",C.c2,C.ar,"O tratado de que o Brasil faz parte \xe9 a base que rege a coopera\xe7\xe3o.")
C.d2c=new B.bc("respeito \xe0s garantias do devido processo legal",C.ct,C.ar,"Cooperar n\xe3o pode atropelar as garantias do processo.")
C.d1j=new B.bc("igualdade de tratamento entre nacionais e estrangeiros",C.ct,C.ar,"Nacionais e estrangeiros, residentes ou n\xe3o, t\xeam o mesmo acesso \xe0 justi\xe7a.")
C.d3P=new B.bc("assist\xeancia judici\xe1ria aos necessitados",C.es,C.bD,"Quem n\xe3o pode pagar n\xe3o fica sem assist\xeancia na coopera\xe7\xe3o.")
C.d1T=new B.bc("publicidade processual",C.c2,C.bD,"A regra \xe9 publicidade, com exce\xe7\xe3o do sigilo previsto em lei.")
C.d1I=new B.bc("exist\xeancia de autoridade central",C.ct,C.ar,"Existe canal oficial para recep\xe7\xe3o e transmiss\xe3o dos pedidos.")
C.d3k=new B.bc("poder\xe1 realizar-se com base em reciprocidade",C.ci,C.bD,"Sem tratado, a coopera\xe7\xe3o pode se apoiar em reciprocidade diplom\xe1tica.")
C.d12=new B.bc("Minist\xe9rio da Justi\xe7a exercer\xe1 as fun\xe7\xf5es de autoridade central",C.c2,C.bD,"Sem designa\xe7\xe3o espec\xedfica, o Minist\xe9rio da Justi\xe7a assume a autoridade central.")
C.cvZ=w([C.d3R,C.d2c,C.d1j,C.d3P,C.d1T,C.d1I,C.d3k,C.d12],x.n)
C.d2t=new B.bc("cita\xe7\xe3o, intima\xe7\xe3o e notifica\xe7\xe3o judicial e extrajudicial",C.c2,C.ar,"Comunicar oficialmente a pessoa \xe9 o primeiro objeto da coopera\xe7\xe3o.")
C.d2v=new B.bc("colheita de provas e obten\xe7\xe3o de informa\xe7\xf5es",C.c2,C.ar,"Ouvir testemunha, juntar documento e buscar informa\xe7\xe3o entram na coopera\xe7\xe3o.")
C.d0X=new B.bc("homologa\xe7\xe3o e cumprimento de decis\xe3o",C.ct,C.ar,"Decis\xe3o estrangeira pode ser homologada e cumprida com a coopera\xe7\xe3o.")
C.d2X=new B.bc("concess\xe3o de medida judicial de urg\xeancia",C.ct,C.ar,"Prote\xe7\xe3o urgente tamb\xe9m \xe9 objeto da coopera\xe7\xe3o internacional.")
C.d28=new B.bc("assist\xeancia jur\xeddica internacional",C.es,C.bD,"Apoio jur\xeddico entre pa\xedses faz parte do objeto.")
C.d2u=new B.bc("qualquer outra medida judicial ou extrajudicial n\xe3o proibida pela lei brasileira",C.es,C.ar,"A lista fecha com outra medida cab\xedvel, nunca proibida pela lei brasileira.")
C.cg5=w([C.d2t,C.d2v,C.d0X,C.d2X,C.d28,C.d2u],x.n)
C.d1x=new B.bc("Cabe aux\xedlio direto",C.c2,C.ar,"Sem decis\xe3o estrangeira a delibar, a via \xe9 o aux\xedlio direto.")
C.d27=new B.bc("quando a medida n\xe3o decorrer diretamente de decis\xe3o de autoridade jurisdicional estrangeira",C.ci,C.ar,"O pedido n\xe3o nasce de senten\xe7a ou decis\xe3o de juiz de fora.")
C.d3C=new B.bc("a ser submetida a ju\xedzo de deliba\xe7\xe3o no Brasil",C.ct,C.ar,"Deliba\xe7\xe3o \xe9 o exame da decis\xe3o estrangeira para valer aqui.")
C.d1n=new B.bc("ju\xedzo de deliba\xe7\xe3o",C.ct,C.bD,"Se houvesse decis\xe3o a delibar, o caminho seria homologa\xe7\xe3o, n\xe3o aux\xedlio direto.")
C.c68=w([C.d1x,C.d27,C.d3C,C.d1n],x.n)
C.cTK=new A.dz([1,C.c8u,2,C.cE5,3,C.crb,4,C.chf,5,C.c4u,6,C.cHe,7,C.cmK,8,C.ckk,9,C.c_g,10,C.c9d,11,C.cBS,12,C.c_W,13,C.cnf,14,C.c_Q,15,C.ckf,16,C.c_L,17,C.cHr,18,C.cMT,19,C.ca_,20,C.cOk,21,C.c5f,22,C.cDX,23,C.czg,24,C.chl,25,C.cj3,26,C.cvZ,27,C.cg5,28,C.c68],x.mv)
C.d9p={cflor:0,cflor_codigo_florestal:1,cflorestal:2,emus:3,emus_estatuto_museus:4,emig:5,emig_estatuto_migracao:6,"estatuto-migracao":7,lmp:8,lmp_maria_penha:9,"lei-maria-penha":10,ld:11,ld_lei_drogas:12,"lei-drogas":13,loc:14,loc_organizacao_criminosa:15,"lei-organizacoes-criminosas":16,lia:17,lia_improbidade_administrativa:18,"lei-improbidade":19,nll:20,nll_licitacoes:21,"lei-licitacoes":22,lms:23,lms_mandado_seguranca:24,"lei-mandado-seguranca":25,lacp:26,lacp_acao_civil_publica:27,"lei-acao-civil-publica":28,lje:29,lje_juizados_especiais:30,"lei-juizados-especiais":31,lgpd:32,lgpd_protecao_dados:33,"lei-lgpd":34,mci:35,mci_marco_civil_internet:36,"lei-marco-civil":37,lf:38,lf_falencias:39,"lei-falencia":40,la:41,la_arbitragem:42,"lei-arbitragem":43,li:44,li_inquilinato:45,"lei-inquilinato":46,lrp:47,lrp_registros_publicos:48,"lei-registros-publicos":49,loman:50,loman_lei_organica_magistratura:51,"lc-loman":52,lat:53,lat_antiterrorismo:54,"lei-antiterrorismo":55,lindb:56,lindb_introducao_normas:57,"lei-lindb":58,ltort:59,ltort_tortura:60,"lei-tortura":61,lrac:62,lrac_racismo:63,llav:64,llav_lavagem_dinheiro:65,"lei-lavagem-dinheiro":66,lrf:67,lrf_responsabilidade_fiscal:68,"lei-lrf":69,lai:70,lai_acesso_informacao:71,"lei-acesso-informacao":72,lap:73,lap_acao_popular:74,"lei-acao-popular":75,lcp:76,lcp_contravencoes_penais:77,"lei-contravencoes":78,lomp:79,lomp_organica_mp:80,lsa:81,lsa_sociedades_acoes:82,"lei-sa":83,lcsf:84,lcsf_crimes_sistema_financeiro:85,"lei-crimes-financeiro":86,lppp:87,lppp_parcerias_publico_privadas:88,"lei-ppp":89,lhd:90,lhd_habeas_data:91,"lei-habeas-data":92,lalp:93,lalp_alienacao_parental:94,lalim:95,lalim_alimentos:96,lcade:97,lcade_antitruste:98,lci:99,lci_crimes_informaticos:100,lotcu:101,lotcu_organica_tcu:102,lbps:103,lbps_beneficios_previdencia:104,"lei-beneficios":105,lcss:106,lcss_custeio_seguridade:107,"lei-custeio":108,loas:109,loas_assistencia_social:110,"lei-mediacao":111,"lei-prisao-temporaria":112,"lei-pacote-anticrime":113,ca:114,cbt:115,cpi:116,cba:117,cba_codigo_brasileiro_aeronautica:118,lep:119,lep_execucao_penal:120,laa:121,laa_abuso_autoridade:122,lit:123,lit_interceptacao_telefonica:124,lch:125,lch_crimes_hediondos:126,lca:127,lca_crimes_ambientais:128,lpaf:129,lpaf_processo_administrativo:130,ldb:131,ldb_diretrizes_educacao:132,lda:133,lda_direitos_autorais:134,lace:135,lace_anticorrupcao:136,lcon:137,lcon_concessoes:138,lmi:139,lmi_mandado_injuncao:140,lpp:141,lpp_partidos_politicos:142,lele:143,lele_eleicoes:144,lfl:145,lfl_ficha_limpa:146,lsus:147,lsus_sistema_unico_saude:148,lle:149,lle_liberdade_economica:150,lmls:151,lmls_marco_legal_startups:152,"lei-crimes-tributario":153,"lei-execucao-fiscal":154}
C.cTL=new A.a1(C.d9p,["cflorestal","cflorestal","cflorestal","emus","emus","estatuto-migracao","estatuto-migracao","estatuto-migracao","lei-maria-penha","lei-maria-penha","lei-maria-penha","lei-drogas","lei-drogas","lei-drogas","lei-organizacoes-criminosas","lei-organizacoes-criminosas","lei-organizacoes-criminosas","lei-improbidade","lei-improbidade","lei-improbidade","lei-licitacoes","lei-licitacoes","lei-licitacoes","lei-mandado-seguranca","lei-mandado-seguranca","lei-mandado-seguranca","lei-acao-civil-publica","lei-acao-civil-publica","lei-acao-civil-publica","lei-juizados-especiais","lei-juizados-especiais","lei-juizados-especiais","lei-lgpd","lei-lgpd","lei-lgpd","lei-marco-civil","lei-marco-civil","lei-marco-civil","lei-falencia","lei-falencia","lei-falencia","lei-arbitragem","lei-arbitragem","lei-arbitragem","lei-inquilinato","lei-inquilinato","lei-inquilinato","lei-registros-publicos","lei-registros-publicos","lei-registros-publicos","lc-loman","lc-loman","lc-loman","lei-antiterrorismo","lei-antiterrorismo","lei-antiterrorismo","lei-lindb","lei-lindb","lei-lindb","lei-tortura","lei-tortura","lei-tortura","lrac","lrac","lei-lavagem-dinheiro","lei-lavagem-dinheiro","lei-lavagem-dinheiro","lei-lrf","lei-lrf","lei-lrf","lei-acesso-informacao","lei-acesso-informacao","lei-acesso-informacao","lei-acao-popular","lei-acao-popular","lei-acao-popular","lei-contravencoes","lei-contravencoes","lei-contravencoes","lomp","lomp","lei-sa","lei-sa","lei-sa","lei-crimes-financeiro","lei-crimes-financeiro","lei-crimes-financeiro","lei-ppp","lei-ppp","lei-ppp","lei-habeas-data","lei-habeas-data","lei-habeas-data","lalp","lalp","lalim","lalim","lcade","lcade","lci","lci","lotcu","lotcu","lei-beneficios","lei-beneficios","lei-beneficios","lei-custeio","lei-custeio","lei-custeio","loas","loas","lei-mediacao","lei-prisao-temporaria","lei-pacote-anticrime","ca","cbt","cpi","cba","cba","lei-lep","lei-lep","lei-abuso-autoridade","lei-abuso-autoridade","lei-interceptacao-telefonica","lei-interceptacao-telefonica","lei-crimes-hediondos","lei-crimes-hediondos","lei-crimes-ambientais","lei-crimes-ambientais","lei-processo-administrativo","lei-processo-administrativo","ldb","ldb","lda","lda","lei-anticorrupcao","lei-anticorrupcao","lei-concessoes","lei-concessoes","lmi","lmi","lei-partidos","lei-partidos","lei-eleicoes","lei-eleicoes","lei-ficha-limpa","lei-ficha-limpa","lsus","lsus","lle","lle","lmls","lmls","lei-crimes-tributario","lei-execucao-fiscal"],x.l)
C.d7E={"\xe1":0,"\xe0":1,"\xe2":2,"\xe3":3,"\xe4":4,"\xe9":5,"\xe8":6,"\xea":7,"\xeb":8,"\xed":9,"\xec":10,"\xee":11,"\xef":12,"\xf3":13,"\xf2":14,"\xf4":15,"\xf5":16,"\xf6":17,"\xfa":18,"\xf9":19,"\xfb":20,"\xfc":21,"\xe7":22,"\xf1":23,"\xba":24,"\xb0":25}
C.cTX=new A.a1(C.d7E,["a","a","a","a","a","e","e","e","e","i","i","i","i","o","o","o","o","o","u","u","u","u","c","n","",""],x.l)
C.d7S={cp:0,cp_codigo_penal:1,"codigo-penal":2,cpp:3,cpp_codigo_processo_penal:4,"codigo-processo-penal":5,cc:6,cc_codigo_civil:7,"codigo-civil":8,cpc:9,cpc_codigo_processo_civil:10,"codigo-processo-civil":11,clt:12,clt_consolidacao_leis_trabalho:13,ctb:14,ctb_codigo_transito_brasileiro:15,cdc:16,cdc_codigo_defesa_consumidor:17,"codigo-defesa-consumidor":18,ce:19,ce_codigo_eleitoral:20,"codigo-eleitoral":21,cpm:22,cpm_codigo_penal_militar:23,"codigo-penal-militar":24,cppm:25,cppm_codigo_processo_penal_militar:26,"codigo-processo-penal-militar":27,ctn:28,ctn_codigo_tributario_nacional:29,"codigo-tributario-nacional":30}
C.cUR=new A.a1(C.d7S,["cp","cp","cp","cpp","cpp","cpp","cc","cc","cc","cpc","cpc","cpc","clt","clt","ctb","ctb","cdc","cdc","cdc","ce","ce","ce","cpm","cpm","cpm","cppm","cppm","cppm","ctn","ctn","ctn"],x.l)
C.d5Q={"\xe1":0,"\xe0":1,"\xe2":2,"\xe3":3,"\xe4":4,"\xe9":5,"\xe8":6,"\xea":7,"\xeb":8,"\xed":9,"\xec":10,"\xee":11,"\xf3":12,"\xf2":13,"\xf4":14,"\xf5":15,"\xf6":16,"\xfa":17,"\xf9":18,"\xfb":19,"\xe7":20,"\xf1":21}
C.cVo=new A.a1(C.d5Q,["a","a","a","a","a","e","e","e","e","i","i","i","o","o","o","o","o","u","u","u","c","n"],x.l)
C.d61={amarelo:0,verde:1,azul:2,rosa:3,laranja:4,busca:5,"busca-atual":6}
C.aUY=new A.F(0.30196078431372547,0.5254901960784314,0.9372549019607843,0.6745098039215687,D.p)
C.aTa=new A.F(0.30196078431372547,0.5764705882352941,0.7725490196078432,0.9921568627450981,D.p)
C.aSY=new A.F(0.30196078431372547,0.9764705882352941,0.6588235294117647,0.8313725490196079,D.p)
C.aSj=new A.F(0.30196078431372547,0.9921568627450981,0.7294117647058823,0.4549019607843137,D.p)
C.aRT=new A.F(0.4,0.2196078431372549,0.7411764705882353,0.9725490196078431,D.p)
C.aVK=new A.F(0.8,0.9607843137254902,0.6196078431372549,0.043137254901960784,D.p)
C.my=new A.a1(C.d61,[C.LF,C.aUY,C.aTa,C.aSY,C.aSj,C.aRT,C.aVK],A.K("a1<c,F>"))
C.d7s={"\xe1":0,"\xe0":1,"\xe2":2,"\xe3":3,"\xe4":4,"\xe9":5,"\xe8":6,"\xea":7,"\xeb":8,"\xed":9,"\xec":10,"\xee":11,"\xef":12,"\xf3":13,"\xf2":14,"\xf4":15,"\xf5":16,"\xf6":17,"\xfa":18,"\xf9":19,"\xfb":20,"\xfc":21,"\xe7":22,"\xf1":23,"\xba":24,"\xaa":25}
C.cXS=new A.a1(C.d7s,["a","a","a","a","a","e","e","e","e","i","i","i","i","o","o","o","o","o","u","u","u","u","c","n","o","a"],x.l)
C.ba3=new B.I5("Lei anterior + conduta definida = crime\nLei anterior + pena prevista = pena","Se falta uma das duas, a conta n\xe3o fecha e n\xe3o h\xe1 puni\xe7\xe3o. As duas travas precisam estar de p\xe9 ao mesmo tempo.",Y.a5t)
C.ba4=new B.I5("Crime apagado = puni\xe7\xe3o encerrada\nLei nova melhor + fato anterior = regra melhor","Se a lei nova ajuda, ela alcan\xe7a o fato anterior. Senten\xe7a final n\xe3o bloqueia quem \xe9 favorecido.",Y.ael)
C.ba2=new B.I5("Lei tempor\xe1ria ou excepcional + fato na vig\xeancia = lei se aplica\nFato depois do fim = lei n\xe3o alcan\xe7a","A lei tempor\xe1ria ou excepcional continua valendo para o fato praticado enquanto ela existia, mesmo com julgamento depois do fim.",Y.acr)
C.ba5=new B.I5("A\xe7\xe3o ou omiss\xe3o = tempo do crime\nResultado depois \u2260 tempo do crime","Quem decide o tempo do crime \xe9 a conduta. O efeito pode vir depois, sem trocar o dia que a lei considera.",Y.aeE)
C.ba6=new B.I5("Territ\xf3rio nacional + crime = lei brasileira\nExtens\xe3o brasileira + crime = lei brasileira\nEstrangeiro privado aqui + crime = lei brasileira","S\xe3o tr\xeas portas de entrada para a lei brasileira. Basta uma delas estar aberta para este artigo chamar a lei brasileira.",Y.a5_)
C.akT=new A.dz([1,C.ba3,2,C.ba4,3,C.ba2,4,C.ba5,5,C.ba6],A.K("dz<o,I5>"))
C.d1R=new B.bc("N\xe3o h\xe1 crime",C.c2,C.ar,"Sem lei anterior definindo a conduta, ela n\xe3o vira crime. \xc9 a primeira trava do artigo.")
C.d1r=new B.bc("lei anterior",C.ct,C.ar,"A lei precisa existir antes do fato. Anterior \xe9 a palavra que d\xe1 nome ao princ\xedpio da anterioridade.")
C.d2o=new B.bc("que o defina",C.ci,C.bD,"N\xe3o basta existir uma lei qualquer. Ela precisa definir aquela conduta como crime.")
C.d30=new B.bc("N\xe3o h\xe1 pena",C.c2,C.ar,"A segunda trava protege a pena: ningu\xe9m recebe pena que n\xe3o estava prevista antes.")
C.d3T=new B.bc("pr\xe9via comina\xe7\xe3o legal",C.ct,C.ar,"Comina\xe7\xe3o \xe9 a previs\xe3o da pena na lei. Pr\xe9via quer dizer antes do fato, nunca criada depois para punir.")
C.c52=w([C.d1R,C.d1r,C.d2o,C.d30,C.d3T],x.n)
C.d1s=new B.bc("Ningu\xe9m pode ser punido",C.c2,C.ar,"A regra abre proibindo a puni\xe7\xe3o quando a lei nova descriminaliza o fato.")
C.d2q=new B.bc("lei posterior",C.ct,C.ar,"Posterior \xe9 a lei que vem depois do fato. Aqui ela s\xf3 entra para beneficiar, nunca para prejudicar.")
C.d33=new B.bc("deixa de considerar crime",C.ci,C.ar,"\xc9 a descriminaliza\xe7\xe3o: o fato continua tendo acontecido, mas a lei nova tira dele o car\xe1ter de crime.")
C.d3d=new B.bc("cessando",C.lO,C.bD,"Cessando quer dizer parando. A execu\xe7\xe3o da pena n\xe3o continua depois da descriminaliza\xe7\xe3o.")
C.d2w=new B.bc("execu\xe7\xe3o e os efeitos penais da senten\xe7a condenat\xf3ria",C.lO,C.ar,"N\xe3o para s\xf3 a pena em curso. Os efeitos penais da condena\xe7\xe3o tamb\xe9m cessam.")
C.d3i=new B.bc("de qualquer modo favorecer o agente",C.ci,C.ar,"\xc9 a lei penal mais ben\xe9fica. Se a lei posterior favorece a pessoa, ela volta para alcan\xe7ar o fato anterior.")
C.d40=new B.bc("aplica-se aos fatos anteriores",C.c2,C.ar,"Esta \xe9 a retroatividade ben\xe9fica: a lei nova anda para tr\xe1s no tempo porque ajuda o agente.")
C.d2s=new B.bc("ainda que decididos por senten\xe7a condenat\xf3ria transitada em julgado",C.es,C.ar,"Mesmo com o processo encerrado e a senten\xe7a definitiva, a lei mais ben\xe9fica ainda alcan\xe7a a pessoa.")
C.c2B=w([C.d1s,C.d2q,C.d33,C.d3d,C.d2w,C.d3i,C.d40,C.d2s],x.n)
C.d1F=new B.bc("lei excepcional ou tempor\xe1ria",C.ct,C.ar,"Lei tempor\xe1ria tem prazo marcado. Lei excepcional nasce para uma situa\xe7\xe3o anormal e vale enquanto ela durar.")
C.d3x=new B.bc("embora decorrido o per\xedodo de sua dura\xe7\xe3o",C.ci,C.bD,"O prazo acabou, mas isso n\xe3o apaga o crime praticado enquanto a lei tempor\xe1ria estava valendo.")
C.d2m=new B.bc("cessadas as circunst\xe2ncias que a determinaram",C.ci,C.bD,"A situa\xe7\xe3o excepcional terminou, mas a lei dela continua alcan\xe7ando o fato daquele per\xedodo.")
C.d2N=new B.bc("aplica-se ao fato praticado durante sua vig\xeancia",C.c2,C.ar,"\xc9 a ultratividade: a lei continua produzindo efeito depois de sair de cena, s\xf3 para o fato do tempo dela.")
C.d1S=new B.bc("durante sua vig\xeancia",C.es,C.ar,"O limite da ultratividade est\xe1 aqui. Fato fora do per\xedodo de vig\xeancia n\xe3o entra nesta regra.")
C.caR=w([C.d1F,C.d3x,C.d2m,C.d2N,C.d1S],x.n)
C.d2k=new B.bc("Considera-se praticado o crime",C.c2,C.ar,"O artigo n\xe3o pergunta quando o dano apareceu. Ele manda considerar o crime praticado num momento certo.")
C.d3Y=new B.bc("momento da a\xe7\xe3o ou omiss\xe3o",C.ct,C.ar,"\xc9 a teoria da atividade: vale quando a pessoa agiu ou deixou de agir, e \xe9 essa data que escolhe a lei do tempo do crime.")
C.d3A=new B.bc("ainda que outro seja o momento do resultado",C.eQ,C.ar,"Resultado depois n\xe3o muda o tempo do crime. A banca troca a\xe7\xe3o por resultado para confundir, e este trecho fecha essa troca.")
C.cBX=w([C.d2k,C.d3Y,C.d3A],x.n)
C.d1N=new B.bc("Aplica-se a lei brasileira",C.c2,C.ar,"\xc9 a territorialidade: crime no Brasil, em regra, responde pela lei brasileira.")
C.d15=new B.bc("sem preju\xedzo de conven\xe7\xf5es, tratados e regras de direito internacional",C.eQ,C.bD,"A regra brasileira n\xe3o apaga compromisso internacional. Tratado e regra de direito internacional continuam valendo ao lado dela.")
C.d3y=new B.bc("crime cometido no territ\xf3rio nacional",C.ci,C.ar,"A condi\xe7\xe3o do caput \xe9 o lugar: o crime foi cometido dentro do territ\xf3rio nacional.")
C.d2Q=new B.bc("extens\xe3o do territ\xf3rio nacional",C.ct,C.ar,"O par\xe1grafo primeiro finge, para o Direito Penal, que certos navios e aeronaves s\xe3o peda\xe7o do Brasil.")
C.d1G=new B.bc("embarca\xe7\xf5es e aeronaves brasileiras, de natureza p\xfablica ou a servi\xe7o do governo brasileiro",C.ci,C.bD,"Navio ou aeronave brasileira p\xfablica, ou trabalhando para o governo brasileiro, entra na extens\xe3o sem depender do lugar.")
C.d2i=new B.bc("onde quer que se encontrem",C.es,C.ar,"Este \xe9 o alcance mais largo do artigo: estando a servi\xe7o p\xfablico brasileiro, o lugar do mundo n\xe3o tira a lei brasileira.")
C.d3j=new B.bc("mercantes ou de propriedade privada",C.ci,C.bD,"Sendo brasileira particular, a extens\xe3o fica mais curta e depende de onde a aeronave ou a embarca\xe7\xe3o est\xe1.")
C.d3o=new B.bc("espa\xe7o a\xe9reo correspondente ou em alto-mar",C.ci,C.ar,"A leitura \xe9 respectivamente: aeronave no espa\xe7o a\xe9reo correspondente e embarca\xe7\xe3o em alto-mar.")
C.d3u=new B.bc("tamb\xe9m aplic\xe1vel a lei brasileira",C.c2,C.bD,"O par\xe1grafo segundo amplia de novo: at\xe9 navio e aeronave estrangeiros particulares podem cair na lei brasileira.")
C.d16=new B.bc("aeronaves ou embarca\xe7\xf5es estrangeiras de propriedade privada",C.ci,C.ar,"Aqui o bem \xe9 estrangeiro e particular. O que traz a lei brasileira \xe9 ele estar dentro do espa\xe7o do Brasil.")
C.d14=new B.bc("pouso no territ\xf3rio nacional ou em v\xf4o no espa\xe7o a\xe9reo correspondente",C.ci,C.bD,"Para a aeronave estrangeira particular, vale pousada no Brasil ou voando no espa\xe7o a\xe9reo brasileiro.")
C.d3r=new B.bc("porto ou mar territorial do Brasil",C.ci,C.bD,"Para a embarca\xe7\xe3o estrangeira particular, vale porto brasileiro ou mar territorial do Brasil.")
C.c5B=w([C.d1N,C.d15,C.d3y,C.d2Q,C.d1G,C.d2i,C.d3j,C.d3o,C.d3u,C.d16,C.d14,C.d3r],x.n)
C.cY7=new A.dz([1,C.c52,2,C.c2B,3,C.caR,4,C.cBX,5,C.c5B],x.mv)
C.d7_={lei_slug:0,lei_nome:1,artigo_numero:2,titulo:3,ideia_central:4,complemento:5,explicacao:6,exemplo:7,pegadinhas:8,fonte:9}
C.GQ={titulo:0,resumo:1,passos:2,partes:3,contexto:4,termos:5,destaques:6,fluxo:7,tabela:8,ramos:9}
C.c1C=w(["Primeiro passo \xe9 da parte: quem se sente prejudicado entra com a a\xe7\xe3o e diz o que quer. Sem esse pedido, n\xe3o existe processo.","O juiz n\xe3o come\xe7a por conta pr\xf3pria: ele n\xe3o pode abrir uma cobran\xe7a, um div\xf3rcio ou uma indeniza\xe7\xe3o s\xf3 porque soube do problema.","Processo aberto, o juiz toca: ele manda citar a outra parte, organiza os prazos, marca audi\xeancia e decide, sem esperar a parte pedir cada etapa.","Impulso oficial n\xe3o \xe9 o juiz advogar: ele faz o processo andar, mas n\xe3o inventa pedido novo nem decide al\xe9m do que foi pedido.","Exce\xe7\xe3o s\xf3 com lei autorizando: em casos previstos em lei, o juiz pode agir de of\xedcio, por exemplo determinar as provas que faltam para decidir e extinguir o processo abandonado pela parte.","Se a parte abandona: quem come\xe7ou e some por mais de 30 dias, sem dar andamento, pode ver o processo extinto, depois de intimado pessoalmente."],x.s)
C.c9a=w(["Art. 2\xba. O processo come\xe7a por iniciativa da parte e se desenvolve por impulso oficial, salvo as exce\xe7\xf5es previstas em lei."],x.s)
C.c54=w(["iniciativa da parte: o primeiro passo de quem entra com a a\xe7\xe3o e diz ao juiz o que quer.","impulso oficial: o juiz fazendo o processo j\xe1 aberto andar etapa por etapa, sem esperar pedido a cada movimento.","de of\xedcio: o juiz agindo por iniciativa pr\xf3pria, sem pedido da parte, s\xf3 quando a lei permite.","cita\xe7\xe3o: o chamado oficial para a outra parte saber do processo e se defender."],x.s)
C.crB=w(["iniciativa da parte","impulso oficial","exce\xe7\xe3o s\xf3 com lei"],x.s)
C.ciy=w(["A parte entra com a a\xe7\xe3o e diz o que quer","O juiz manda citar a outra parte","Audi\xeancia, provas e prazos andam por impulso oficial","O juiz decide dentro do que foi pedido"],x.s)
C.bZ={titulo:0,colunas:1,linhas:2}
C.cMJ=w(["Momento","Quem age"],x.s)
C.cBd=w(["Come\xe7o do processo","A parte, com o pedido"],x.s)
C.cuB=w(["Andamento das etapas","O juiz, por impulso oficial"],x.s)
C.chN=w(["Agir sem pedido","S\xf3 com lei autorizando"],x.s)
C.cd_=w([C.cBd,C.cuB,C.chN],x.E)
C.cYp=new A.a1(C.bZ,["Quem faz o qu\xea",C.cMJ,C.cd_],x.M)
C.bI={titulo:0,itens:1,nota:2}
C.cwt=w(["A parte prejudicada entra com a a\xe7\xe3o.","Ela diz quem deve, o que aconteceu e o que quer."],x.s)
C.cX4=new A.a1(C.bI,["Quem come\xe7a",C.cwt,"Sem pedido, sem processo."],x.M)
C.cyW=w(["O juiz manda citar e organiza as etapas.","Audi\xeancia, provas e decis\xe3o andam por impulso oficial."],x.s)
C.cWw=new A.a1(C.bI,["Quem toca",C.cyW,"A parte n\xe3o precisa pedir cada movimento."],x.M)
C.coH=w(["S\xf3 quando a lei autoriza o juiz age de of\xedcio.","Exemplo: determinar prova que falta e extinguir processo abandonado."],x.s)
C.cWu=new A.a1(C.bI,["Exce\xe7\xe3o da lei",C.coH,"Exce\xe7\xe3o n\xe3o vira regra."],x.M)
C.cya=w([C.cX4,C.cWw,C.cWu],x.J)
C.d_q=new A.a1(C.GQ,["Entenda o art. 2: quem pede come\xe7a, o juiz toca o processo","O processo s\xf3 nasce quando a parte pede. Depois de nascer, quem faz ele andar \xe9 o juiz, por impulso oficial, salvo as exce\xe7\xf5es que a lei prev\xea.",C.c1C,C.c9a,y.d,C.c54,C.crB,C.ciy,C.cYp,C.cya],x.M)
C.GS={titulo:0,texto:1,destaques:2,fluxo:3,tabela:4}
C.cle=w(["Marina d\xe1 o primeiro passo","juiz toca as etapas","decis\xe3o dentro do pedido"],x.s)
C.ceX=w(["Marina entra com a a\xe7\xe3o pedindo R$ 8.400","O juiz manda citar Paulo","Audi\xeancia e provas andam sem ela pedir cada etapa","Decis\xe3o dentro do pedido, ou extin\xe7\xe3o se ela abandonar"],x.s)
C.cQb=w(["Parte","Papel no caso"],x.s)
C.cfA=w(["Marina","Come\xe7a o processo com o pedido"],x.s)
C.cdM=w(["Paulo","Se defende depois da cita\xe7\xe3o"],x.s)
C.ch7=w(["Juiz","Toca as etapas e decide"],x.s)
C.cut=w([C.cfA,C.cdM,C.ch7],x.E)
C.cYi=new A.a1(C.bZ,["No caso da Marina",C.cQb,C.cut],x.M)
C.cZw=new A.a1(C.GS,["Marina cobra o conserto do carro","Marina pagou R$ 8.400 para a oficina de Paulo consertar o carro, o carro voltou com o mesmo defeito e Paulo se recusou a refazer o servi\xe7o ou devolver o dinheiro. Marina entra com a a\xe7\xe3o pedindo os R$ 8.400 de volta. \xc9 ela quem d\xe1 o primeiro passo: o juiz n\xe3o poderia abrir essa cobran\xe7a sozinho s\xf3 porque ouviu falar do caso. Com o processo aberto, o juiz manda citar Paulo, marca a audi\xeancia e organiza as provas sem Marina precisar pedir cada etapa. No fim, ele decide dentro do que Marina pediu. Se Marina sumisse por mais de 30 dias sem dar andamento, depois de intimada pessoalmente, o juiz poderia extinguir o processo por abandono, uma das exce\xe7\xf5es previstas em lei.",C.cle,C.ceX,C.cYi],x.M)
C.cJw=w(["Pergunta: o juiz pode abrir um processo sozinho porque soube de uma injusti\xe7a? Resposta: n\xe3o. Quem come\xe7a \xe9 a parte. Exce\xe7\xe3o s\xf3 quando a lei autoriza expressamente.","Pergunta: impulso oficial quer dizer que o juiz advoga para um lado? Resposta: n\xe3o. Ele faz o processo andar, mas continua imparcial e decide s\xf3 dentro do que foi pedido.","Pergunta: depois de entrar com a a\xe7\xe3o, a parte precisa pedir cada etapa? Resposta: n\xe3o. O processo se desenvolve por impulso oficial, o juiz toca as etapas.","Pergunta: se a parte abandonar o processo, ele fica parado para sempre? Resposta: n\xe3o. Abandono por mais de 30 dias, com intima\xe7\xe3o pessoal, pode levar \xe0 extin\xe7\xe3o do processo.","Pergunta: a exce\xe7\xe3o prevista em lei deixa o juiz fazer qualquer coisa de of\xedcio? Resposta: n\xe3o. S\xf3 o ato que a lei autoriza, como determinar prova necess\xe1ria e extinguir processo abandonado."],x.s)
C.cZ8=new A.a1(C.d7_,["cpc","C\xf3digo de Processo Civil","2","Quem pede come\xe7a, o juiz toca o processo","Quem quer o processo \xe9 que d\xe1 o primeiro passo. Depois que ele nasce, o juiz faz o processo andar sozinho, etapa por etapa.","O juiz n\xe3o inventa processo por conta pr\xf3pria para cobrar, separar ou punir algu\xe9m. Mas, com o processo j\xe1 aberto, ele n\xe3o fica esperando a parte pedir cada movimento: ele manda citar, marca audi\xeancia, decide os pedidos e empurra o caso at\xe9 o fim. S\xf3 nos casos em que a pr\xf3pria lei autoriza \xe9 que o juiz pode come\xe7ar ou agir sem pedido da parte.",C.d_q,C.cZw,C.cJw,"metodo_leigo_piloto_cpc_art2_mason_2026_12_20"],x.M)
C.d60={amarelo:0,verde:1,azul:2,rosa:3,laranja:4}
C.QP=new A.a1(C.d60,["rgba(253, 230, 138, 0.30)","rgba(134, 239, 172, 0.30)","rgba(147, 197, 253, 0.30)","rgba(249, 168, 212, 0.30)","rgba(253, 186, 116, 0.30)"],x.l)
C.dZ={titulo:0,ideia_central:1,complemento:2,explicacao:3,exemplo:4,pegadinhas:5,fonte:6}
C.fQ={titulo:0,resumo:1,passos:2,partes:3,contexto:4,termos:5,ramos:6,destaques:7,fluxo:8,tabela:9}
C.cjN=w(["Jurisdi\xe7\xe3o \xe9 poder de julgar: dizer quem tem raz\xe3o na briga civil e mandar cumprir o que foi decidido.","Ju\xedzes exercem em primeiro grau: \xe9 o juiz da vara que recebe a a\xe7\xe3o, ouve as partes, colhe a prova e sentencia.","Tribunais tamb\xe9m exercem: julgam recursos contra as decis\xf5es dos ju\xedzes e as causas que a lei entrega direto a eles.","Em todo o territ\xf3rio nacional: o poder de julgar cobre o pa\xeds inteiro, sem buraco onde a jurisdi\xe7\xe3o civil n\xe3o chegue.","Conforme o CPC: o exerc\xedcio segue as disposi\xe7\xf5es do C\xf3digo, compet\xeancia de cada ju\xedzo, procedimento e limites da decis\xe3o.","N\xe3o \xe9 poder solto: juiz e tribunal julgam dentro das regras, e a decis\xe3o fora delas pode ser corrigida pelo recurso."],x.s)
C.ch0=w(["Art. 16. A jurisdi\xe7\xe3o civil \xe9 exercida pelos ju\xedzes e pelos tribunais em todo o territ\xf3rio nacional, conforme as disposi\xe7\xf5es deste C\xf3digo."],x.s)
C.c23=w(["jurisdi\xe7\xe3o: o poder de julgar e mandar cumprir a decis\xe3o no caso concreto.","juiz: o julgador de primeiro grau, que recebe a a\xe7\xe3o e sentencia na vara.","tribunal: o \xf3rg\xe3o colegiado que julga recursos e causas pr\xf3prias, como o tribunal de justi\xe7a do estado.","territ\xf3rio nacional: todo o espa\xe7o do pa\xeds, onde a jurisdi\xe7\xe3o civil brasileira alcan\xe7a."],x.s)
C.cEu=w(["Ju\xedzes, em primeiro grau.","Tribunais, nos recursos e causas pr\xf3prias.","Sempre conforme o CPC."],x.s)
C.cWI=new A.a1(C.bI,["Quem exerce",C.cEu,"Dois andares do mesmo poder de julgar."],x.M)
C.c6Y=w(["Em todo o territ\xf3rio nacional.","Capital e cidade pequena do interior.","Sem buraco de jurisdi\xe7\xe3o."],x.s)
C.cWt=new A.a1(C.bI,["Onde exerce",C.c6Y,"O pa\xeds inteiro coberto."],x.M)
C.cfc=w(["Compet\xeancia de cada ju\xedzo respeitada.","Procedimento do C\xf3digo seguido.","Decis\xe3o fora da regra cabe recurso."],x.s)
C.cWL=new A.a1(C.bI,["Como exerce",C.cfc,"Poder com regra, n\xe3o vontade solta."],x.M)
C.chy=w([C.cWI,C.cWt,C.cWL],x.J)
C.cDA=w(["ju\xedzes e tribunais","todo o territ\xf3rio nacional","conforme o CPC"],x.s)
C.cHE=w(["Surge uma briga civil em qualquer cidade","O juiz local exerce a jurisdi\xe7\xe3o","Quem perde pode recorrer ao tribunal","A decis\xe3o \xe9 cumprida no territ\xf3rio nacional"],x.s)
C.cjC=w(["Quem","O que faz"],x.s)
C.cL2=w(["Juiz","Recebe a a\xe7\xe3o e sentencia"],x.s)
C.cKG=w(["Tribunal","Julga recursos e causas pr\xf3prias"],x.s)
C.cvW=w(["Os dois","Exercem conforme o CPC"],x.s)
C.ca9=w([C.cL2,C.cKG,C.cvW],x.E)
C.cYR=new A.a1(C.bZ,["Juiz e tribunal",C.cjC,C.ca9],x.M)
C.cUd=new A.a1(C.fQ,["Entenda o art. 16: jurisdi\xe7\xe3o civil em todo o territ\xf3rio","A jurisdi\xe7\xe3o civil \xe9 exercida pelos ju\xedzes e pelos tribunais em todo o territ\xf3rio nacional, conforme as disposi\xe7\xf5es deste C\xf3digo.",C.cjN,C.ch0,y.p,C.c23,C.chy,C.cDA,C.cHE,C.cYR],x.M)
C.eH={texto:0,titulo:1,destaques:2,fluxo:3,tabela:4}
C.czC=w(["fiado de R$ 26.000","juiz da comarca sentencia","tribunal mant\xe9m a condena\xe7\xe3o"],x.s)
C.cfE=w(["O fazendeiro para de pagar o fiado da mercearia","Seu Ant\xf4nio processa no f\xf3rum da comarca","O juiz condena e o tribunal mant\xe9m no recurso","A penhora alcan\xe7a os bens na fazenda"],x.s)
C.c7R=w(["Etapa","Quem exerceu"],x.s)
C.cla=w(["A\xe7\xe3o e senten\xe7a","Juiz da comarca"],x.s)
C.c0h=w(["Recurso","Tribunal de justi\xe7a"],x.s)
C.cRb=w(["Penhora na fazenda","Jurisdi\xe7\xe3o cumprindo a decis\xe3o"],x.s)
C.crN=w([C.cla,C.c0h,C.cRb],x.E)
C.cYQ=new A.a1(C.bZ,["No caso do seu Ant\xf4nio",C.c7R,C.crN],x.M)
C.cVh=new A.a1(C.eH,["Seu Ant\xf4nio tem uma mercearia numa cidade pequena do interior e vendeu fiado para um fazendeiro da regi\xe3o, que acumulou R$ 26.000 em compras e parou de pagar. Seu Ant\xf4nio entrou com a a\xe7\xe3o de cobran\xe7a no f\xf3rum da pr\xf3pria comarca, e o juiz local citou o fazendeiro, ouviu as testemunhas da mercearia e sentenciou condenando ao pagamento. O fazendeiro recorreu, e o tribunal de justi\xe7a do estado revisou o caso e manteve a condena\xe7\xe3o. Quando ele tentou dizer que, por morar em fazenda longe da capital, nenhuma decis\xe3o alcan\xe7aria os bens dele, o oficial de justi\xe7a penhorou gado e equipamentos na propriedade para garantir o pagamento. Da cidade pequena ao tribunal, a jurisdi\xe7\xe3o civil foi exercida em todo o territ\xf3rio, conforme o CPC, como o art. 16 estabelece.","Seu Ant\xf4nio cobra o fiado da mercearia",C.czC,C.cfE,C.cYQ],x.M)
C.caO=w(["Pergunta: jurisdi\xe7\xe3o civil \xe9 exercida s\xf3 pelos tribunais? Resposta: n\xe3o. Pelos ju\xedzes e pelos tribunais, conforme o CPC.","Pergunta: cidade pequena do interior fica fora da jurisdi\xe7\xe3o civil? Resposta: n\xe3o. Ela \xe9 exercida em todo o territ\xf3rio nacional.","Pergunta: juiz exerce jurisdi\xe7\xe3o do jeito que quiser? Resposta: n\xe3o. Conforme as disposi\xe7\xf5es do CPC, compet\xeancia, procedimento e limites do C\xf3digo.","Pergunta: tribunal s\xf3 revisa decis\xe3o de juiz? Resposta: n\xe3o s\xf3. Ele julga recursos e tamb\xe9m as causas que a lei entrega direto a ele.","Pergunta: jurisdi\xe7\xe3o \xe9 s\xf3 declarar quem tem raz\xe3o? Resposta: n\xe3o. Inclui mandar cumprir a decis\xe3o, com penhora e execu\xe7\xe3o se precisar."],x.s)
C.d_H=new A.a1(C.dZ,["Ju\xedzes e tribunais julgam em todo o Brasil","A jurisdi\xe7\xe3o civil \xe9 exercida pelos ju\xedzes e pelos tribunais em todo o territ\xf3rio nacional, conforme as disposi\xe7\xf5es do CPC.","Jurisdi\xe7\xe3o \xe9 o poder de dizer o direito no caso concreto, julgar a briga e mandar cumprir a decis\xe3o. No civil, esse poder mora nos ju\xedzes, que decidem em primeiro grau, e nos tribunais, que revisam e julgam os recursos e as causas pr\xf3prias. E ele cobre o pa\xeds inteiro: n\xe3o existe peda\xe7o do territ\xf3rio nacional sem jurisdi\xe7\xe3o civil, da capital \xe0 cidade pequena do interior. Conforme o CPC quer dizer que esse exerc\xedcio segue as regras do C\xf3digo, compet\xeancia, procedimento e limites desenhados nele, e n\xe3o a vontade solta de cada julgador.",C.cUd,C.cVh,C.caO,"metodo_leigo_cpc_lote_013_016_2026_12_20"],x.M)
C.ceg=w(["Com exclus\xe3o de qualquer outra: \xe9 compet\xeancia exclusiva, juiz estrangeiro n\xe3o substitui o brasileiro.","Im\xf3veis situados no Brasil: a\xe7\xf5es relativas a esses im\xf3veis s\xe3o conhecidas aqui.","Sucess\xe3o heredit\xe1ria: confirma\xe7\xe3o de testamento particular e invent\xe1rio e partilha de bens situados no Brasil.","Estrangeiro ou morando fora n\xe3o muda: autor da heran\xe7a estrangeiro ou domiciliado fora continua com invent\xe1rio aqui dos bens daqui.","Fim do casamento ou da uni\xe3o: div\xf3rcio, separa\xe7\xe3o judicial ou dissolu\xe7\xe3o de uni\xe3o est\xe1vel partilham os bens do Brasil aqui.","Titular estrangeiro tamb\xe9m n\xe3o muda: a partilha dos bens situados no Brasil \xe9 feita pela autoridade brasileira."],x.s)
C.cns=w(["Art. 23. Compete \xe0 autoridade judici\xe1ria brasileira, com exclus\xe3o de qualquer outra:","I - conhecer de a\xe7\xf5es relativas a im\xf3veis situados no Brasil;","II - em mat\xe9ria de sucess\xe3o heredit\xe1ria, proceder \xe0 confirma\xe7\xe3o de testamento particular e ao invent\xe1rio e \xe0 partilha de bens situados no Brasil, ainda que o autor da heran\xe7a seja de nacionalidade estrangeira ou tenha domic\xedlio fora do territ\xf3rio nacional;","III - em div\xf3rcio, separa\xe7\xe3o judicial ou dissolu\xe7\xe3o de uni\xe3o est\xe1vel, proceder \xe0 partilha de bens situados no Brasil, ainda que o titular seja de nacionalidade estrangeira ou tenha domic\xedlio fora do territ\xf3rio nacional."],x.s)
C.cb_=w(["compet\xeancia exclusiva: s\xf3 aquele juiz pode decidir, com exclus\xe3o de qualquer outro.","sucess\xe3o heredit\xe1ria: a transmiss\xe3o dos bens de quem morreu para os herdeiros.","invent\xe1rio e partilha: levantar os bens da heran\xe7a e dividir entre os herdeiros.","autor da heran\xe7a: a pessoa que morreu e deixou os bens."],x.s)
C.cMa=w(["A\xe7\xe3o sobre im\xf3vel no Brasil.","Conhecimento pelo juiz daqui.","Exclus\xe3o de qualquer outro."],x.s)
C.cWN=new A.a1(C.bI,["Im\xf3vel aqui",C.cMa,"A terra manda no foro."],x.M)
C.ceC=w(["Testamento particular confirmado aqui.","Invent\xe1rio e partilha dos bens daqui.","Mesmo com autor estrangeiro."],x.s)
C.cWD=new A.a1(C.bI,["Heran\xe7a aqui",C.ceC,"Bens no Brasil, invent\xe1rio no Brasil."],x.M)
C.c0l=w(["Div\xf3rcio, separa\xe7\xe3o ou dissolu\xe7\xe3o.","Bens situados no Brasil.","Mesmo com titular de fora."],x.s)
C.cWx=new A.a1(C.bI,["Partilha aqui",C.c0l,"A divis\xe3o dos bens daqui \xe9 daqui."],x.M)
C.cHN=w([C.cWN,C.cWD,C.cWx],x.J)
C.cx8=w(["exclus\xe3o de qualquer outra","im\xf3veis situados no Brasil","invent\xe1rio e partilha aqui"],x.s)
C.cHH=w(["Existe im\xf3vel, heran\xe7a ou partilha no Brasil","A mat\xe9ria \xe9 das exclusivas do art. 23","Nenhum juiz estrangeiro decide no lugar","A autoridade brasileira julga e partilha"],x.s)
C.bZV=w(["Mat\xe9ria","Regra"],x.s)
C.cHo=w(["Im\xf3vel no Brasil","A\xe7\xe3o conhecida aqui"],x.s)
C.cPy=w(["Sucess\xe3o com bens aqui","Invent\xe1rio e partilha aqui"],x.s)
C.c5l=w(["Div\xf3rcio ou dissolu\xe7\xe3o","Partilha dos bens daqui aqui"],x.s)
C.c0j=w([C.cHo,C.cPy,C.c5l],x.E)
C.cYs=new A.a1(C.bZ,["Compet\xeancia exclusiva do art. 23",C.bZV,C.c0j],x.M)
C.cUa=new A.a1(C.fQ,["Entenda o art. 23: compet\xeancia exclusiva, sem juiz estrangeiro","Im\xf3vel no Brasil, invent\xe1rio e partilha de bens aqui e partilha no fim do casamento ou da uni\xe3o: s\xf3 a autoridade judici\xe1ria brasileira.",C.ceg,C.cns,y.o,C.cb_,C.cHN,C.cx8,C.cHH,C.cYs],x.M)
C.c6m=w(["pai morava no Canad\xe1","casa em Curitiba","invent\xe1rio s\xf3 no Brasil"],x.s)
C.cCw=w(["O pai morre morando no Canad\xe1","Ele deixa casa e bens no Brasil","O invent\xe1rio dos bens daqui abre aqui","A partilha entrega a casa aos irm\xe3os"],x.s)
C.ab9=w(["Fato","Consequ\xeancia"],x.s)
C.cBO=w(["Pai domiciliado fora","N\xe3o tira a compet\xeancia brasileira"],x.s)
C.c_N=w(["Casa situada no Brasil","Invent\xe1rio e partilha aqui"],x.s)
C.cP5=w(["Juiz estrangeiro","Exclu\xeddo dessa partilha"],x.s)
C.c5a=w([C.cBO,C.c_N,C.cP5],x.E)
C.cYD=new A.a1(C.bZ,["No caso da Beatriz",C.ab9,C.c5a],x.M)
C.cVb=new A.a1(C.eH,["Beatriz e o irm\xe3o Rafael perderam o pai, que morava no Canad\xe1 havia vinte anos, mas mantinha uma casa em Curitiba e uma conta com investimentos no Brasil. Um primo sugeriu fazer todo o invent\xe1rio no Canad\xe1, onde o pai morava. Beatriz procurou um advogado e soube que a casa e os bens situados no Brasil entram em invent\xe1rio e partilha perante a autoridade judici\xe1ria brasileira, com exclus\xe3o de qualquer outra, mesmo o pai tendo domic\xedlio fora do pa\xeds. O invent\xe1rio brasileiro levantou a casa de Curitiba, pagou as d\xedvidas e partilhou o restante entre Beatriz e Rafael, sem depender de decis\xe3o canadense sobre os bens daqui.","Beatriz faz o invent\xe1rio da casa de Curitiba",C.c6m,C.cCw,C.cYD],x.M)
C.csK=w(["Pergunta: juiz estrangeiro pode decidir sobre im\xf3vel situado no Brasil? Resposta: n\xe3o. \xc9 compet\xeancia exclusiva da autoridade judici\xe1ria brasileira.","Pergunta: autor da heran\xe7a morando fora leva o invent\xe1rio dos bens do Brasil para fora? Resposta: n\xe3o. Invent\xe1rio e partilha de bens situados aqui s\xe3o feitos aqui.","Pergunta: testamento particular de bens no Brasil \xe9 confirmado onde? Resposta: no Brasil, em mat\xe9ria de sucess\xe3o heredit\xe1ria do inciso II.","Pergunta: div\xf3rcio feito fora partilha os bens situados no Brasil? Resposta: a partilha dos bens daqui compete \xe0 autoridade brasileira, com exclus\xe3o de qualquer outra.","Pergunta: titular estrangeiro muda a partilha dos bens do Brasil? Resposta: n\xe3o. Ainda que estrangeiro ou domiciliado fora, a partilha dos bens daqui \xe9 brasileira."],x.s)
C.d_I=new A.a1(C.dZ,["Im\xf3vel, heran\xe7a e partilha no Brasil: s\xf3 juiz brasileiro","Compete \xe0 autoridade judici\xe1ria brasileira, com exclus\xe3o de qualquer outra, julgar a\xe7\xf5es relativas a im\xf3veis no Brasil, invent\xe1rio e partilha de bens situados aqui e partilha de bens no Brasil em div\xf3rcio, separa\xe7\xe3o ou dissolu\xe7\xe3o de uni\xe3o est\xe1vel.","Exclus\xe3o de qualquer outra \xe9 a for\xe7a do art. 23: nessas mat\xe9rias, nenhum juiz estrangeiro decide no lugar do brasileiro. Im\xf3vel situado no Brasil \xe9 discutido aqui. Sucess\xe3o heredit\xe1ria com bens aqui tem confirma\xe7\xe3o de testamento particular, invent\xe1rio e partilha no Brasil, mesmo que o autor da heran\xe7a seja estrangeiro ou more fora. Div\xf3rcio, separa\xe7\xe3o judicial ou dissolu\xe7\xe3o de uni\xe3o est\xe1vel com bens no Brasil tamb\xe9m tem a partilha feita aqui, ainda que o titular seja estrangeiro ou domiciliado fora.",C.cUa,C.cVb,C.csK,"metodo_leigo_cpc_lote_021_024_2026_12_20"],x.M)
C.GR={contexto:0,partes:1,passos:2,ramos:3,resumo:4,termos:5,titulo:6,destaques:7,fluxo:8,tabela:9}
C.czh=w(["Art. 10. O juiz n\xe3o pode decidir, em grau algum de jurisdi\xe7\xe3o, com base em fundamento a respeito do qual n\xe3o se tenha dado \xe0s partes oportunidade de se manifestar, ainda que se trate de mat\xe9ria sobre a qual deva decidir de of\xedcio."],x.s)
C.cx5=w(["O problema que a regra evita: a pessoa prepara a defesa inteira sobre um assunto e perde por outro motivo, que nunca foi discutido no processo.","Fundamento \xe9 a raz\xe3o de decidir: pode ser um fato, uma prova, uma lei ou uma interpreta\xe7\xe3o que sustenta o resultado da decis\xe3o.","Se o fundamento \xe9 novo, abre a palavra: antes de decidir com base nele, o juiz intima as partes para se manifestarem sobre aquele ponto espec\xedfico.","Mesmo mat\xe9ria de of\xedcio entra na regra: ainda que o juiz possa conhecer da quest\xe3o sozinho, sem pedido, ele n\xe3o pode us\xe1-la de surpresa para decidir.","Vale em qualquer grau: primeiro grau, apela\xe7\xe3o, recurso especial e extraordin\xe1rio, nenhum julgador pode surpreender as partes com fundamento n\xe3o debatido.","Decis\xe3o de surpresa cai: quem perdeu por fundamento nunca discutido pode recorrer e pedir a anula\xe7\xe3o, para o debate acontecer antes da nova decis\xe3o."],x.s)
C.eI={itens:0,nota:1,titulo:2}
C.cP6=w(["Decidir por fundamento nunca debatido.","Surpreender quem preparou outra defesa."],x.s)
C.cXw=new A.a1(C.eI,[C.cP6,"Surpresa n\xe3o \xe9 fundamento v\xe1lido.","O que \xe9 proibido"],x.M)
C.cLR=w(["Mostra o ponto novo \xe0s partes.","Abre prazo para os dois lados falarem.","S\xf3 depois decide usando aquele fundamento."],x.s)
C.cXL=new A.a1(C.eI,[C.cLR,"Debate antes, decis\xe3o depois.","O que o juiz faz"],x.M)
C.chm=w(["Em qualquer grau de jurisdi\xe7\xe3o.","Tamb\xe9m em mat\xe9ria que ele conhece de of\xedcio."],x.s)
C.cXs=new A.a1(C.eI,[C.chm,"Nem tribunal, nem of\xedcio, escapam da regra.","Onde vale"],x.M)
C.c5P=w([C.cXw,C.cXL,C.cXs],x.J)
C.cpB=w(["decis\xe3o de surpresa: decis\xe3o apoiada em fundamento que as partes nunca tiveram chance de discutir.","fundamento: a raz\xe3o que sustenta a decis\xe3o, seja fato, prova, lei ou interpreta\xe7\xe3o.","oportunidade de se manifestar: prazo e meio reais para falar sobre o ponto antes da decis\xe3o.","mat\xe9ria de of\xedcio: quest\xe3o que o juiz pode examinar por iniciativa pr\xf3pria, sem pedido das partes.","grau de jurisdi\xe7\xe3o: cada n\xedvel de julgamento, do juiz de primeiro grau aos tribunais superiores."],x.s)
C.ciR=w(["nada de surpresa","fundamento novo abre a palavra","vale em qualquer grau"],x.s)
C.c3s=w(["O juiz enxerga um fundamento novo","Intima os dois lados sobre esse ponto","As partes se manifestam e provam","S\xf3 depois ele decide com esse fundamento"],x.s)
C.a91=w(["Ponto","Regra"],x.s)
C.c3j=w(["Fundamento nunca debatido","N\xe3o pode sustentar a decis\xe3o"],x.s)
C.cIw=w(["Mat\xe9ria de of\xedcio","Tamb\xe9m exige debate antes"],x.s)
C.c7L=w(["Tribunal em recurso","Preso \xe0 mesma proibi\xe7\xe3o"],x.s)
C.cbh=w([C.c3j,C.cIw,C.c7L],x.E)
C.cZ0=new A.a1(C.bZ,["Surpresa proibida",C.a91,C.cbh],x.M)
C.cUV=new A.a1(C.GR,[y.d,C.czh,C.cx5,C.c5P,"Em grau algum de jurisdi\xe7\xe3o o juiz decide com base em fundamento sobre o qual as partes n\xe3o tiveram oportunidade de se manifestar, ainda que seja mat\xe9ria de of\xedcio.",C.cpB,"Entenda o art. 10: fundamento novo, palavra aberta antes",C.ciR,C.c3s,C.cZ0],x.M)
C.cb2=w(["prescri\xe7\xe3o levantada pela ju\xedza","cobran\xe7as por escrito","parcela prescrita separada"],x.s)
C.cag=w(["Roberto e S\xe9rgio discutem os R$ 54.000","A ju\xedza percebe poss\xedvel prescri\xe7\xe3o","Os dois se manifestam sobre o prazo","A senten\xe7a usa a prescri\xe7\xe3o s\xf3 na parcela velha"],x.s)
C.cnd=w(["Momento","O que aconteceu"],x.s)
C.car=w(["Discuss\xe3o inicial","Valores, contrato e recibos"],x.s)
C.cgn=w(["Ponto novo da ju\xedza","Prescri\xe7\xe3o aberta ao debate"],x.s)
C.c5p=w(["Senten\xe7a","Decis\xe3o sem surpresa para ningu\xe9m"],x.s)
C.cNQ=w([C.car,C.cgn,C.c5p],x.E)
C.cYw=new A.a1(C.bZ,["No sal\xe3o do Roberto",C.cnd,C.cNQ],x.M)
C.cVg=new A.a1(C.eH,["Roberto alugou um sal\xe3o comercial para o inquilino S\xe9rgio e, depois de anos de alugu\xe9is atrasados, entrou com a a\xe7\xe3o cobrando R$ 54.000. Os dois lados discutiram o processo inteiro em torno dos valores: Roberto juntou o contrato e as planilhas, S\xe9rgio apresentou recibos e alegou que parte j\xe1 tinha sido paga em dinheiro. Ao estudar o caso para sentenciar, a ju\xedza percebeu um ponto que ningu\xe9m tinha levantado: parte da d\xedvida era muito antiga e podia estar prescrita, ou seja, velha demais para ser cobrada. Em vez de negar metade do pedido de surpresa na senten\xe7a, ela intimou Roberto e S\xe9rgio para se manifestarem sobre a prescri\xe7\xe3o. Roberto mostrou que tinha cobrado por escrito v\xe1rias vezes, interrompendo o prazo, e S\xe9rgio respondeu com os seus argumentos. S\xf3 depois desse debate a ju\xedza sentenciou, usando a prescri\xe7\xe3o apenas sobre a parcela que de fato estava prescrita. Se o caso subir em apela\xe7\xe3o e o tribunal enxergar outro fundamento novo, ter\xe1 de abrir a palavra aos dois do mesmo jeito, porque a proibi\xe7\xe3o da surpresa vale em qualquer grau.","Roberto responde sobre a prescri\xe7\xe3o antes da senten\xe7a",C.cb2,C.cag,C.cYw],x.M)
C.c2g=w(["Pergunta: se a mat\xe9ria \xe9 de ordem p\xfablica e o juiz pode conhec\xea-la de of\xedcio, ele pode decidir com base nela sem ouvir as partes? Resposta: n\xe3o. A regra alcan\xe7a expressamente a mat\xe9ria sobre a qual o juiz deva decidir de of\xedcio. Conhecer sozinho pode, surpreender n\xe3o.","Pergunta: a proibi\xe7\xe3o vale s\xf3 para o juiz de primeiro grau? Resposta: n\xe3o. Vale em grau algum de jurisdi\xe7\xe3o, incluindo tribunal de apela\xe7\xe3o e tribunais superiores.","Pergunta: basta a parte ter falado genericamente no processo para qualquer fundamento estar liberado? Resposta: n\xe3o. A oportunidade precisa ser sobre aquele fundamento espec\xedfico que vai sustentar a decis\xe3o.","Pergunta: o juiz pode usar fundamento novo se ele beneficiar a parte que n\xe3o foi ouvida? Resposta: a regra manda dar oportunidade de manifesta\xe7\xe3o \xe0s partes sobre o fundamento antes da decis\xe3o, sem transformar a surpresa em caminho normal de julgamento.","Pergunta: decis\xe3o de surpresa \xe9 s\xf3 um defeito pequeno, sem consequ\xeancia? Resposta: n\xe3o. Ela fere o contradit\xf3rio e pode ser anulada, para as partes debaterem o fundamento antes de nova decis\xe3o."],x.s)
C.d_J=new A.a1(C.dZ,["Nada de decis\xe3o de surpresa","O juiz n\xe3o pode decidir usando um fundamento que nenhuma das partes teve chance de discutir. Se ele enxerga um ponto novo no caso, precisa abrir a palavra aos dois lados antes de decidir com base nele.","Vale para qualquer fundamento, inclusive aqueles que o juiz poderia levantar sozinho, sem pedido de ningu\xe9m, como prescri\xe7\xe3o ou falta de uma condi\xe7\xe3o da a\xe7\xe3o. Vale tamb\xe9m em qualquer inst\xe2ncia: juiz de primeiro grau, tribunal e tribunais superiores est\xe3o presos \xe0 mesma proibi\xe7\xe3o. Quem foi pego de surpresa por um fundamento nunca debatido pode pedir a anula\xe7\xe3o da decis\xe3o.",C.cUV,C.cVg,C.c2g,"metodo_leigo_cpc_lote_009_012_2026_12_20"],x.M)
C.cdT=w(["Postular \xe9 pedir ao juiz: entrar com a a\xe7\xe3o, recorrer ou pedir uma provid\xeancia no processo.","Interesse \xe9 precisar do processo: a decis\xe3o tem de ser necess\xe1ria e \xfatil para proteger o direito.","Legitimidade \xe9 ser a pessoa certa: quem pede \xe9 o titular do direito ou quem a lei autoriza, e contra quem deve responder.","Os dois juntos: interesse sem legitimidade n\xe3o basta, e legitimidade sem interesse tamb\xe9m n\xe3o.","Curiosidade n\xe3o \xe9 interesse: querer saber da briga alheia ou fiscalizar por conta pr\xf3pria n\xe3o abre processo.","Sem um dos dois, o processo pode acabar sem m\xe9rito: o juiz reconhece a falta e extingue, sem dizer quem tinha raz\xe3o no fundo."],x.s)
C.cfx=w(["Art. 17. Para postular em ju\xedzo \xe9 necess\xe1rio ter interesse e legitimidade."],x.s)
C.cF_=w(["postular em ju\xedzo: pedir ao Poder Judici\xe1rio, como autor, r\xe9u que se defende ou recorrente.","interesse processual: a necessidade e a utilidade da decis\xe3o para proteger o direito.","legitimidade: ser a pessoa certa da rela\xe7\xe3o, titular do direito ou autorizado pela lei.","m\xe9rito: o fundo da briga, quem tem raz\xe3o sobre o direito discutido."],x.s)
C.cjk=w(["Necessidade da decis\xe3o.","Utilidade do pedido.","Direito travado ou amea\xe7ado."],x.s)
C.cX8=new A.a1(C.bI,["Interesse",C.cjk,"Processo precisa servir para alguma coisa."],x.M)
C.cHQ=w(["Pessoa certa para pedir.","Contra a pessoa certa.","Titular ou autorizado pela lei."],x.s)
C.cXk=new A.a1(C.bI,["Legitimidade",C.cHQ,"N\xe3o \xe9 qualquer um que entra."],x.M)
C.crq=w(["Curiosidade n\xe3o abre processo.","Briga alheia fica com o dono.","Extin\xe7\xe3o sem julgar o m\xe9rito."],x.s)
C.cWJ=new A.a1(C.bI,["Sem um dos dois",C.crq,"A porta fecha na entrada."],x.M)
C.cms=w([C.cX8,C.cXk,C.cWJ],x.J)
C.cDM=w(["interesse real","pessoa certa","os dois juntos"],x.s)
C.chP=w(["Surge um direito travado ou amea\xe7ado","A pessoa certa percebe a necessidade","Ela postula em ju\xedzo com interesse","O juiz examina o m\xe9rito da briga"],x.s)
C.cKR=w(["Requisito","Pergunta que responde"],x.s)
C.c96=w(["Interesse","Preciso mesmo do juiz para resolver?"],x.s)
C.c0I=w(["Legitimidade","Sou a pessoa certa para pedir?"],x.s)
C.cA4=w(["Faltando um","Processo pode acabar sem m\xe9rito"],x.s)
C.ce2=w([C.c96,C.c0I,C.cA4],x.E)
C.cYH=new A.a1(C.bZ,["Interesse e legitimidade",C.cKR,C.ce2],x.M)
C.cU6=new A.a1(C.fQ,["Entenda o art. 17: interesse e legitimidade, os dois juntos","Para postular em ju\xedzo \xe9 necess\xe1rio ter interesse e legitimidade.",C.cdT,C.cfx,y.p,C.cF_,C.cms,C.cDM,C.chP,C.cYH],x.M)
C.cip=w(["carro amassado na feira","preju\xedzo de R$ 4.700","vizinho sem legitimidade"],x.s)
C.clZ=w(["O motorista bate no carro de Renata e foge","Ele se recusa a pagar o conserto","Renata, dona do carro, entra com a a\xe7\xe3o","O juiz condena o motorista a pagar"],x.s)
C.c48=w(["Pessoa","Situa\xe7\xe3o"],x.s)
C.c_w=w(["Renata","Interesse e legitimidade, pode postular"],x.s)
C.cQo=w(["Vizinho indignado","Sem legitimidade, n\xe3o pode"],x.s)
C.cBx=w(["Motorista que bateu","R\xe9u certo da cobran\xe7a"],x.s)
C.cxp=w([C.c_w,C.cQo,C.cBx],x.E)
C.cYM=new A.a1(C.bZ,["No caso da Renata",C.c48,C.cxp],x.M)
C.cVc=new A.a1(C.eH,["Renata estacionou o carro na rua da feira e, ao voltar, encontrou a lateral amassada e um bilhete do motorista que bateu e fugiu, com a placa anotada por um feirante. O conserto ficou em R$ 4.700 e o motorista se recusou a pagar, dizendo que a culpa era do tr\xe2nsito. Renata entrou com a a\xe7\xe3o cobrando o conserto: ela tem interesse, porque sem a decis\xe3o do juiz o preju\xedzo fica no bolso dela, e tem legitimidade, porque o carro amassado \xe9 dela e quem bateu \xe9 o r\xe9u certo. O vizinho de Renata, que achou o caso um absurdo e queria processar o motorista por conta pr\xf3pria, n\xe3o poderia: o dano n\xe3o \xe9 dele, falta legitimidade, por maior que seja a indigna\xe7\xe3o. O juiz julgou o pedido de Renata e condenou o motorista a pagar o conserto, exatamente porque quem postulou tinha interesse e legitimidade, como o art. 17 exige.","Renata cobra o conserto do carro amassado",C.cip,C.clZ,C.cYM],x.M)
C.cdl=w(["Pergunta: basta ter interesse para postular em ju\xedzo? Resposta: n\xe3o. O art. 17 exige interesse e legitimidade, os dois juntos.","Pergunta: posso processar quem prejudicou meu vizinho porque achei injusto? Resposta: n\xe3o. Sem ser o titular do direito ou autorizado pela lei, falta legitimidade.","Pergunta: interesse \xe9 s\xf3 vontade de entrar com processo? Resposta: n\xe3o. \xc9 necessidade e utilidade da decis\xe3o para proteger o direito.","Pergunta: faltando legitimidade, o juiz julga o m\xe9rito mesmo assim? Resposta: n\xe3o. O processo pode ser extinto sem resolu\xe7\xe3o do m\xe9rito.","Pergunta: legitimidade vale s\xf3 para o autor? Resposta: n\xe3o. O r\xe9u tamb\xe9m precisa ser a pessoa certa para responder pela rela\xe7\xe3o discutida."],x.s)
C.d_K=new A.a1(C.dZ,["Para entrar no processo, precisa ser o seu caso","Para postular em ju\xedzo \xe9 necess\xe1rio ter interesse e legitimidade: a pessoa precisa de um motivo real para o processo e ser a pessoa certa para pedir aquele direito.","Interesse \xe9 a necessidade e a utilidade do processo: sem a decis\xe3o do juiz, o direito fica travado ou amea\xe7ado, e a decis\xe3o pedida precisa servir para resolver. Legitimidade \xe9 ser o dono da rela\xe7\xe3o discutida: quem sofreu o dano cobra, quem deve responde. Curiosidade, vontade de ajudar sem autoriza\xe7\xe3o ou briga dos outros n\xe3o abrem a porta do processo. Faltando interesse ou legitimidade, o juiz pode extinguir o processo sem julgar o m\xe9rito, porque a a\xe7\xe3o nasceu com a pessoa errada ou sem necessidade.",C.cU6,C.cVc,C.cdl,"metodo_leigo_cpc_lote_017_020_2026_12_20"],x.M)
C.cxj=w(["Tratado como base: a coopera\xe7\xe3o segue o tratado internacional de que o Brasil faz parte.","Devido processo no Estado requerente: o pedido precisa respeitar as garantias de quem pede e de quem \xe9 atingido.","Igualdade de tratamento: nacionais e estrangeiros, residentes ou n\xe3o, acessam a justi\xe7a em igualdade, com assist\xeancia aos necessitados.","Publicidade com sigilo protegido: o processo \xe9 p\xfablico, salvo sigilo previsto na lei brasileira ou na do Estado requerente.","Autoridade central e informa\xe7\xf5es: existe canal oficial para receber e transmitir pedidos, inclusive com transmiss\xe3o espont\xe2nea de informa\xe7\xf5es.","Sem tratado, reciprocidade diplom\xe1tica: a coopera\xe7\xe3o pode se apoiar em reciprocidade, sem exigi-la para homologar senten\xe7a estrangeira e sem ferir normas fundamentais brasileiras."],x.s)
C.cwn=w(["Art. 26. A coopera\xe7\xe3o jur\xeddica internacional ser\xe1 regida por tratado de que o Brasil faz parte e observar\xe1:","I - o respeito \xe0s garantias do devido processo legal no Estado requerente;","II - a igualdade de tratamento entre nacionais e estrangeiros, residentes ou n\xe3o no Brasil, em rela\xe7\xe3o ao acesso \xe0 justi\xe7a e \xe0 tramita\xe7\xe3o dos processos, assegurando-se assist\xeancia judici\xe1ria aos necessitados;","III - a publicidade processual, exceto nas hip\xf3teses de sigilo previstas na legisla\xe7\xe3o brasileira ou na do Estado requerente;","IV - a exist\xeancia de autoridade central para recep\xe7\xe3o e transmiss\xe3o dos pedidos de coopera\xe7\xe3o;","V - a espontaneidade na transmiss\xe3o de informa\xe7\xf5es a autoridades estrangeiras.","\xa7 1\xba Na aus\xeancia de tratado, a coopera\xe7\xe3o jur\xeddica internacional poder\xe1 realizar-se com base em reciprocidade, manifestada por via diplom\xe1tica.","\xa7 2\xba N\xe3o se exigir\xe1 a reciprocidade referida no \xa7 1\xba para homologa\xe7\xe3o de senten\xe7a estrangeira.","\xa7 3\xba Na coopera\xe7\xe3o jur\xeddica internacional n\xe3o ser\xe1 admitida a pr\xe1tica de atos que contrariem ou que produzam resultados incompat\xedveis com as normas fundamentais que regem o Estado brasileiro.","\xa7 4\xba O Minist\xe9rio da Justi\xe7a exercer\xe1 as fun\xe7\xf5es de autoridade central na aus\xeancia de designa\xe7\xe3o espec\xedfica."],x.s)
C.c9F=w(["Estado requerente: o pa\xeds que pede a coopera\xe7\xe3o.","autoridade central: o \xf3rg\xe3o oficial que recebe e transmite os pedidos entre pa\xedses.","reciprocidade: cooperar porque o outro pa\xeds tamb\xe9m coopera em situa\xe7\xe3o parecida.","homologa\xe7\xe3o: reconhecimento de senten\xe7a estrangeira para produzir efeitos no Brasil."],x.s)
C.c4T=w(["Devido processo legal.","Igualdade de tratamento.","Assist\xeancia aos necessitados."],x.s)
C.cWH=new A.a1(C.bI,["As garantias",C.c4T,"Cooperar n\xe3o atropela direitos."],x.M)
C.cmY=w(["Autoridade central recebe.","Autoridade central transmite.","Informa\xe7\xf5es podem ir espontaneamente."],x.s)
C.cWY=new A.a1(C.bI,["O canal",C.cmY,"Pedido tem caminho oficial."],x.M)
C.cQ1=w(["Sem tratado, reciprocidade diplom\xe1tica.","Homologa\xe7\xe3o dispensa reciprocidade.","Normas fundamentais brasileiras travam o ato."],x.s)
C.cWU=new A.a1(C.bI,["Os limites",C.cQ1,"A ponte tem regras e fronteira."],x.M)
C.cHj=w([C.cWH,C.cWY,C.cWU],x.J)
C.cKa=w(["tratado rege a coopera\xe7\xe3o","igualdade de tratamento","autoridade central"],x.s)
C.c0y=w(["Um pa\xeds precisa de ajuda jur\xeddica do Brasil","O tratado ou a reciprocidade abre o caminho","A autoridade central recebe e transmite o pedido","O ato acontece com garantias e limites"],x.s)
C.cOA=w(["Base","Como funciona"],x.s)
C.ci9=w(["Com tratado","O tratado de que o Brasil faz parte rege"],x.s)
C.cJB=w(["Sem tratado","Reciprocidade por via diplom\xe1tica"],x.s)
C.cPM=w(["Sem autoridade designada","Minist\xe9rio da Justi\xe7a exerce a fun\xe7\xe3o"],x.s)
C.cjV=w([C.ci9,C.cJB,C.cPM],x.E)
C.cYc=new A.a1(C.bZ,["As bases do art. 26",C.cOA,C.cjV],x.M)
C.cU7=new A.a1(C.fQ,["Entenda o art. 26: as regras da ponte jur\xeddica entre pa\xedses","Tratado manda na coopera\xe7\xe3o, com garantias do devido processo, igualdade, publicidade, autoridade central e limite nas normas fundamentais brasileiras.",C.cxj,C.cwn,y.k,C.c9F,C.cHj,C.cKa,C.c0y,C.cYc],x.M)
C.c8g=w(["testemunha mora no Brasil","pedido pela autoridade central","assist\xeancia judici\xe1ria garantida"],x.s)
C.ciS=w(["O processo estrangeiro precisa de testemunha aqui","O pedido chega pela autoridade central","Paulo recebe assist\xeancia e igualdade","A testemunha \xe9 ouvida com garantias"],x.s)
C.cxZ=w(["Garantia","Onde aparece"],x.s)
C.c98=w(["Autoridade central","Recebe e transmite o pedido"],x.s)
C.cdF=w(["Igualdade","Brasileiro e estrangeiro no mesmo acesso"],x.s)
C.cMB=w(["Assist\xeancia judici\xe1ria","Paulo necessitado n\xe3o fica sem defesa"],x.s)
C.c0v=w([C.c98,C.cdF,C.cMB],x.E)
C.cYx=new A.a1(C.bZ,["No caso do Paulo",C.cxZ,C.c0v],x.M)
C.cV9=new A.a1(C.eH,["Paulo \xe9 brasileiro e responde a um processo no exterior em que uma testemunha importante mora no Brasil. A autoridade estrangeira enviou pedido de coopera\xe7\xe3o para ouvir essa testemunha, e o pedido chegou pela autoridade central brasileira. Paulo, que n\xe3o tinha dinheiro para advogado no Brasil, recebeu assist\xeancia judici\xe1ria e foi tratado em igualdade com um estrangeiro na mesma situa\xe7\xe3o. A audi\xeancia respeitou o devido processo e a publicidade cab\xedvel, sem expor dado protegido por sigilo. A coopera\xe7\xe3o andou pelo canal oficial, exatamente como o art. 26 organiza a ponte entre os pa\xedses.","Paulo recebe assist\xeancia na coopera\xe7\xe3o",C.c8g,C.ciS,C.cYx],x.M)
C.cl1=w(["Pergunta: coopera\xe7\xe3o internacional s\xf3 existe com tratado? Resposta: n\xe3o. Sem tratado, pode se basear em reciprocidade manifestada por via diplom\xe1tica.","Pergunta: homologa\xe7\xe3o de senten\xe7a estrangeira exige reciprocidade? Resposta: n\xe3o. O par\xe1grafo 2\xba dispensa essa exig\xeancia.","Pergunta: estrangeiro n\xe3o residente pode ser tratado pior no acesso \xe0 justi\xe7a? Resposta: n\xe3o. O artigo manda igualdade entre nacionais e estrangeiros, residentes ou n\xe3o.","Pergunta: publicidade da coopera\xe7\xe3o \xe9 absoluta? Resposta: n\xe3o. H\xe1 exce\xe7\xe3o para sigilo previsto na lei brasileira ou na do Estado requerente.","Pergunta: quem \xe9 a autoridade central se ningu\xe9m foi designado? Resposta: o Minist\xe9rio da Justi\xe7a exerce as fun\xe7\xf5es na aus\xeancia de designa\xe7\xe3o espec\xedfica."],x.s)
C.d_L=new A.a1(C.dZ,["Coopera\xe7\xe3o entre pa\xedses com tratado, igualdade e autoridade central","A coopera\xe7\xe3o jur\xeddica internacional \xe9 regida por tratado de que o Brasil faz parte e observa devido processo legal, igualdade de tratamento, publicidade, autoridade central e transmiss\xe3o espont\xe2nea de informa\xe7\xf5es.","Sem tratado, a coopera\xe7\xe3o pode acontecer com base em reciprocidade manifestada por via diplom\xe1tica, mas reciprocidade n\xe3o \xe9 exigida para homologa\xe7\xe3o de senten\xe7a estrangeira. Nenhum ato pode contrariar ou produzir resultado incompat\xedvel com as normas fundamentais do Estado brasileiro. Se n\xe3o houver designa\xe7\xe3o espec\xedfica, o Minist\xe9rio da Justi\xe7a exerce as fun\xe7\xf5es de autoridade central, que recebe e transmite os pedidos.",C.cU7,C.cV9,C.cl1,"metodo_leigo_cpc_lote_025_028_2026_12_20"],x.M)
C.cQK=w(["Regra: direito alheio em nome pr\xf3prio, n\xe3o. Quem pleiteia \xe9 o dono do direito.","Exce\xe7\xe3o autorizada: quando o ordenamento jur\xeddico permite, outra pessoa defende o direito em nome pr\xf3prio.","Isso \xe9 substitui\xe7\xe3o processual: o substituto entra como parte, mas o direito defendido \xe9 do substitu\xeddo.","Exemplos cl\xe1ssicos: sindicato pela categoria e associa\xe7\xe3o pelos associados, nos casos que a lei prev\xea.","O substitu\xeddo pode entrar junto: como assistente litisconsorcial, acompanhando a defesa do direito dele.","Boa inten\xe7\xe3o n\xe3o autoriza: amizade, parentesco ou indigna\xe7\xe3o, sem previs\xe3o no ordenamento, n\xe3o bastam."],x.s)
C.cAa=w(["Art. 18. Ningu\xe9m poder\xe1 pleitear direito alheio em nome pr\xf3prio, salvo quando autorizado pelo ordenamento jur\xeddico.","Par\xe1grafo \xfanico. Havendo substitui\xe7\xe3o processual, o substitu\xeddo poder\xe1 intervir como assistente litisconsorcial."],x.s)
C.bZL=w(["direito alheio: o direito que pertence a outra pessoa.","substitui\xe7\xe3o processual: defender em nome pr\xf3prio, com autoriza\xe7\xe3o da lei, o direito de outra pessoa.","substitu\xeddo: o dono do direito defendido pelo substituto.","assistente litisconsorcial: o substitu\xeddo que entra no processo ao lado do substituto para ajudar na defesa."],x.s)
C.cj2=w(["Direito alheio, dono pleiteia.","Em nome pr\xf3prio, s\xf3 o titular.","Boa inten\xe7\xe3o n\xe3o autoriza."],x.s)
C.cWF=new A.a1(C.bI,["Regra",C.cj2,"O dono decide pelo direito dele."],x.M)
C.cEn=w(["Autoriza\xe7\xe3o do ordenamento jur\xeddico.","Substitui\xe7\xe3o processual.","Sindicato e associa\xe7\xe3o nos casos da lei."],x.s)
C.cX6=new A.a1(C.bI,["Exce\xe7\xe3o",C.cEn,"Exce\xe7\xe3o escrita na lei."],x.M)
C.c_l=w(["Direito continua sendo dele.","Pode intervir no processo.","Entra como assistente litisconsorcial."],x.s)
C.cXf=new A.a1(C.bI,["Substitu\xeddo",C.c_l,"Ele acompanha a pr\xf3pria defesa."],x.M)
C.cvG=w([C.cWF,C.cX6,C.cXf],x.J)
C.cPS=w(["direito alheio n\xe3o","exce\xe7\xe3o com autoriza\xe7\xe3o","substitu\xeddo pode entrar"],x.s)
C.cgv=w(["O direito pertence a outra pessoa","A lei autoriza algu\xe9m a defend\xea-lo","O substituto pleiteia em nome pr\xf3prio","O substitu\xeddo pode entrar como assistente"],x.s)
C.cdb=w(["Situa\xe7\xe3o","Pode pleitear?"],x.s)
C.c45=w(["Amigo indignado, sem lei","N\xe3o, direito alheio"],x.s)
C.ck3=w(["Sindicato pela categoria","Sim, substitui\xe7\xe3o autorizada"],x.s)
C.c2v=w(["Trabalhador substitu\xeddo","Pode entrar como assistente"],x.s)
C.cmm=w([C.c45,C.ck3,C.c2v],x.E)
C.cYZ=new A.a1(C.bZ,["Regra e exce\xe7\xe3o",C.cdb,C.cmm],x.M)
C.cU5=new A.a1(C.fQ,["Entenda o art. 18: direito alheio s\xf3 com autoriza\xe7\xe3o","Ningu\xe9m poder\xe1 pleitear direito alheio em nome pr\xf3prio, salvo quando autorizado pelo ordenamento jur\xeddico. Havendo substitui\xe7\xe3o processual, o substitu\xeddo poder\xe1 intervir como assistente litisconsorcial.",C.cQK,C.cAa,y.p,C.bZL,C.cvG,C.cPS,C.cgv,C.cYZ],x.M)
C.cfX=w(["horas extras cortadas","sindicato autorizado pela lei","Jorge entra como assistente"],x.s)
C.c9U=w(["A f\xe1brica corta as horas extras da categoria","Os trabalhadores t\xeam medo de processar sozinhos","O sindicato pleiteia em nome pr\xf3prio","Jorge interv\xe9m como assistente litisconsorcial"],x.s)
C.c8O=w(["Quem","Papel no processo"],x.s)
C.c2r=w(["Sindicato","Substituto, pleiteia em nome pr\xf3prio"],x.s)
C.cNG=w(["Jorge e colegas","Substitu\xeddos, donos do direito"],x.s)
C.cqP=w(["Colega sem autoriza\xe7\xe3o","N\xe3o pode pleitear direito alheio"],x.s)
C.cI8=w([C.c2r,C.cNG,C.cqP],x.E)
C.cYm=new A.a1(C.bZ,["No caso do Jorge",C.c8O,C.cI8],x.M)
C.cVf=new A.a1(C.eH,["A f\xe1brica onde Jorge trabalha cortou as horas extras de toda a categoria sem pagar o que j\xe1 tinha sido trabalhado, e muitos colegas tinham medo de processar sozinhos e perder o emprego. O sindicato da categoria entrou com a a\xe7\xe3o em nome pr\xf3prio cobrando as horas extras de todos os trabalhadores, porque a Constitui\xe7\xe3o e a lei autorizam o sindicato a defender os direitos da categoria: \xe9 substitui\xe7\xe3o processual, o direito \xe9 dos trabalhadores, mas quem pleiteia \xe9 o sindicato. Jorge, um dos substitu\xeddos, pediu para intervir no processo como assistente litisconsorcial, juntando os cart\xf5es de ponto dele e acompanhando as audi\xeancias ao lado do sindicato. Quando um colega de outra f\xe1brica, sem autoriza\xe7\xe3o nenhuma, tentou cobrar em nome pr\xf3prio o direito dos vizinhos de bairro, o juiz n\xe3o aceitou: direito alheio em nome pr\xf3prio s\xf3 com autoriza\xe7\xe3o do ordenamento jur\xeddico, como o art. 18 estabelece.","O sindicato cobra as horas extras da categoria",C.cfX,C.c9U,C.cYm],x.M)
C.cQh=w(["Pergunta: posso pleitear o direito do meu amigo em nome pr\xf3prio porque ele autorizou de boca? Resposta: n\xe3o. A autoriza\xe7\xe3o precisa vir do ordenamento jur\xeddico, n\xe3o da amizade.","Pergunta: na substitui\xe7\xe3o processual, o direito passa a ser do substituto? Resposta: n\xe3o. O direito continua do substitu\xeddo, o substituto s\xf3 defende em nome pr\xf3prio.","Pergunta: o substitu\xeddo fica de fora do processo? Resposta: n\xe3o precisa. Ele pode intervir como assistente litisconsorcial.","Pergunta: sindicato defendendo a categoria \xe9 exemplo de substitui\xe7\xe3o processual? Resposta: sim, \xe9 um dos exemplos cl\xe1ssicos autorizados pelo ordenamento.","Pergunta: assistente litisconsorcial \xe9 o mesmo que testemunha? Resposta: n\xe3o. Ele \xe9 parte ao lado do substituto, defendendo o pr\xf3prio direito, n\xe3o s\xf3 contando o que viu."],x.s)
C.d_M=new A.a1(C.dZ,["Direito dos outros, s\xf3 com autoriza\xe7\xe3o da lei","Ningu\xe9m pode pleitear direito alheio em nome pr\xf3prio, salvo quando autorizado pelo ordenamento jur\xeddico. Havendo substitui\xe7\xe3o processual, o substitu\xeddo pode intervir como assistente litisconsorcial.","A regra protege o dono do direito: s\xf3 ele decide se processa, quando e como. A exce\xe7\xe3o \xe9 a substitui\xe7\xe3o processual, quando a lei autoriza algu\xe9m a defender em nome pr\xf3prio o direito de outra pessoa, como o sindicato defendendo a categoria e a associa\xe7\xe3o defendendo os associados nos casos previstos. Quem substitui \xe9 parte no processo, mas o direito continua sendo do substitu\xeddo, que pode entrar ao lado dele como assistente litisconsorcial para acompanhar e ajudar na defesa do pr\xf3prio direito. Autoriza\xe7\xe3o de boca, amizade ou boa inten\xe7\xe3o n\xe3o substituem a autoriza\xe7\xe3o do ordenamento jur\xeddico.",C.cU5,C.cVf,C.cQh,"metodo_leigo_cpc_lote_017_020_2026_12_20"],x.M)
C.c43=w(["Tr\xeas territ\xf3rios: processos eleitorais, trabalhistas e administrativos podem receber a ajuda do CPC.","Na aus\xeancia de norma: o CPC s\xf3 entra onde a lei pr\xf3pria n\xe3o regulou aquele ponto. Sil\xeancio da lei especial \xe9 a porta de entrada.","Supletiva completa: falta a regra do ponto, o CPC empresta a dele para o processo andar.","Subsidi\xe1ria ajuda: a regra pr\xf3pria existe, mas n\xe3o resolve sozinha, e o CPC ajuda a interpretar e aplicar.","N\xe3o atropela a lei especial: onde a CLT, a lei eleitoral ou a lei administrativa t\xeam regra pr\xf3pria, \xe9 ela que manda.","Reserva, n\xe3o substituto: o CPC \xe9 o plano B do sistema, para nenhum processo ficar sem caminho por falta de regra."],x.s)
C.c9S=w(["Art. 15. Na aus\xeancia de normas que regulem processos eleitorais, trabalhistas ou administrativos, as disposi\xe7\xf5es deste C\xf3digo lhes ser\xe3o aplicadas supletiva e subsidiariamente."],x.s)
C.cA8=w(["aplica\xe7\xe3o supletiva: completar o que falta na lei pr\xf3pria com a regra do CPC.","aplica\xe7\xe3o subsidi\xe1ria: usar o CPC para ajudar a interpretar e aplicar a regra especial existente.","processo administrativo: o procedimento dentro da Administra\xe7\xe3o P\xfablica, como um recurso contra multa ou benef\xedcio negado.","lei especial: a norma pr\xf3pria daquele processo, como a CLT no trabalhista e o C\xf3digo Eleitoral no eleitoral."],x.s)
C.cem=w(["Processo eleitoral sem regra do ponto.","Processo trabalhista com buraco na CLT.","Processo administrativo sem forma prevista."],x.s)
C.cWE=new A.a1(C.bI,["Onde entra",C.cem,"S\xf3 na aus\xeancia de norma pr\xf3pria."],x.M)
C.cjt=w(["Supletiva, completando o que falta.","Subsidi\xe1ria, ajudando a interpretar.","Sem atropelar a lei especial."],x.s)
C.cWz=new A.a1(C.bI,["Como entra",C.cjt,"Reserva que completa, n\xe3o substitui."],x.M)
C.c31=w(["Regra pr\xf3pria existente continua mandando.","CPC n\xe3o muda prazo da CLT por vontade.","Compatibilidade com o processo especial."],x.s)
C.cWy=new A.a1(C.bI,["Limite",C.c31,"Ajuda s\xf3 onde cabe."],x.M)
C.cjq=w([C.cWE,C.cWz,C.cWy],x.J)
C.clY=w(["na aus\xeancia de regra","supletiva e subsidi\xe1ria","n\xe3o atropela a lei especial"],x.s)
C.ccZ=w(["O processo especial silencia num ponto","N\xe3o h\xe1 norma pr\xf3pria para aquilo","O CPC empresta a regra dele","O processo anda sem atropelar a lei especial"],x.s)
C.c4S=w(["Jeito","O que faz"],x.s)
C.cay=w(["Supletiva","Completa a regra que falta"],x.s)
C.cxw=w(["Subsidi\xe1ria","Ajuda a interpretar a que existe"],x.s)
C.cOx=w(["Lei especial com regra","\xc9 ela que vale, CPC n\xe3o entra"],x.s)
C.cln=w([C.cay,C.cxw,C.cOx],x.E)
C.cYh=new A.a1(C.bZ,["Supletiva e subsidi\xe1ria",C.c4S,C.cln],x.M)
C.cUb=new A.a1(C.fQ,["Entenda o art. 15: o CPC como reserva dos outros processos","Na aus\xeancia de normas que regulem processos eleitorais, trabalhistas ou administrativos, o CPC se aplica supletiva e subsidiariamente.",C.c43,C.c9S,y.g,C.cA8,C.cjq,C.clY,C.ccZ,C.cYh],x.M)
C.cws=w(["multa da prefeitura","lei municipal sem intima\xe7\xe3o","CPC completando o buraco"],x.s)
C.cfa=w(["S\xf4nia recorre da multa no processo administrativo","A lei municipal n\xe3o regula a intima\xe7\xe3o","A servidora aplica a intima\xe7\xe3o do CPC supletivamente","S\xf4nia se defende a tempo e a multa cai"],x.s)
C.aeP=w(["Ponto","Regra aplicada"],x.s)
C.csj=w(["Prazo do recurso","Lei municipal, regra pr\xf3pria"],x.s)
C.caG=w(["Forma da intima\xe7\xe3o","CPC, de forma supletiva"],x.s)
C.cEN=w(["Resultado","Defesa a tempo, multa anulada"],x.s)
C.cfs=w([C.csj,C.caG,C.cEN],x.E)
C.cYB=new A.a1(C.bZ,["No caso da S\xf4nia",C.aeP,C.cfs],x.M)
C.cV1=new A.a1(C.eH,["S\xf4nia recebeu uma multa da prefeitura por uma placa na fachada da sua papelaria e entrou com recurso no processo administrativo municipal. A lei do munic\xedpio regulava o recurso e o prazo, mas n\xe3o dizia nada sobre como ela seria intimada da decis\xe3o nem sobre o que acontecia se a intima\xe7\xe3o fosse feita para endere\xe7o errado. A servidora que cuidava do caso aplicou, nesse buraco, as regras de intima\xe7\xe3o do CPC, de forma supletiva: intima\xe7\xe3o no endere\xe7o certo, com prazo contado do jeito do C\xf3digo. S\xf4nia foi intimada corretamente, apresentou a defesa a tempo e a multa caiu porque a placa estava regular. O prazo do recurso continuou sendo o da lei municipal, porque ali havia regra pr\xf3pria. O CPC s\xf3 emprestou a regra onde a lei do processo administrativo silenciava, como o art. 15 permite.","S\xf4nia, a multa da placa e a regra emprestada",C.cws,C.cfa,C.cYB],x.M)
C.cp3=w(["Pergunta: o CPC substitui a CLT no processo trabalhista? Resposta: n\xe3o. Ele s\xf3 entra na aus\xeancia de norma trabalhista, de forma supletiva e subsidi\xe1ria.","Pergunta: supletiva e subsidi\xe1ria s\xe3o a mesma coisa? Resposta: n\xe3o. Supletiva completa a regra que falta, subsidi\xe1ria ajuda a interpretar a que existe.","Pergunta: onde a lei eleitoral tem regra pr\xf3pria, o CPC pode trocar por outra? Resposta: n\xe3o. Havendo norma pr\xf3pria, \xe9 ela que vale e o CPC n\xe3o atropela.","Pergunta: processo administrativo tamb\xe9m pode receber regra do CPC? Resposta: sim. O art. 15 cita eleitorais, trabalhistas e administrativos.","Pergunta: o CPC entra mesmo havendo regra especial clara sobre o ponto? Resposta: n\xe3o. A porta de entrada \xe9 a aus\xeancia de norma que regule aquele ponto."],x.s)
C.d_N=new A.a1(C.dZ,["Onde falta regra, o CPC empresta a dele","Na aus\xeancia de normas que regulem processos eleitorais, trabalhistas ou administrativos, as disposi\xe7\xf5es do CPC se aplicam de forma supletiva e subsidi\xe1ria.","Supletiva \xe9 completar o que falta: a lei pr\xf3pria existe, mas n\xe3o cuidou de um ponto, e o CPC preenche o buraco. Subsidi\xe1ria \xe9 ajudar a interpretar e aplicar a regra que existe, quando ela n\xe3o resolve sozinha. O CPC n\xe3o atropela a lei eleitoral, a CLT ou a lei do processo administrativo: onde elas t\xeam regra pr\xf3pria, \xe9 ela que vale. Ele entra como reserva, para o processo n\xe3o ficar sem caminho quando a norma especial silencia, como numa intima\xe7\xe3o, num prazo ou numa forma de prova n\xe3o previstos.",C.cUb,C.cV1,C.cp3,"metodo_leigo_cpc_lote_013_016_2026_12_20"],x.M)
C.c0Y=w(["Regra da casa: processo civil julgado no Brasil anda pelas normas processuais brasileiras, do primeiro ato at\xe9 o recurso.","Vale com estrangeiro no meio: empresa de outro pa\xeds, contrato assinado fora ou bem no exterior n\xe3o mudam, sozinhos, a regra do processo daqui.","Exce\xe7\xe3o tem endere\xe7o certo: s\xf3 disposi\xe7\xe3o espec\xedfica de tratado, conven\xe7\xe3o ou acordo internacional de que o Brasil seja parte afasta a regra brasileira.","Espec\xedfica quer dizer sobre aquele ponto: o tratado pode cuidar da cita\xe7\xe3o no exterior ou da prova colhida fora, e o resto do processo continua pelo CPC.","Cl\xe1usula do contrato n\xe3o \xe9 tratado: as partes podem escolher muita coisa no neg\xf3cio, mas n\xe3o trocam a lei processual do juiz brasileiro por vontade pr\xf3pria.","Se n\xe3o h\xe1 tratado sobre o ponto, aplica o CPC inteiro, sem importar prazo, forma ou recurso de outro pa\xeds."],x.s)
C.c8n=w(["Art. 13. A jurisdi\xe7\xe3o civil ser\xe1 regida pelas normas processuais brasileiras, ressalvadas as disposi\xe7\xf5es espec\xedficas previstas em tratados, conven\xe7\xf5es ou acordos internacionais de que o Brasil seja parte."],x.s)
C.cBN=w(["jurisdi\xe7\xe3o civil: o poder de julgar as causas civis, exercido pelos ju\xedzes e tribunais brasileiros.","normas processuais brasileiras: as regras de como o processo anda aqui, CPC e leis processuais do Brasil.","tratado, conven\xe7\xe3o ou acordo internacional: compromisso firmado entre pa\xedses, que o Brasil assinou e incorporou.","disposi\xe7\xe3o espec\xedfica: a regra do tratado sobre aquele ponto exato do processo, n\xe3o uma autoriza\xe7\xe3o geral para usar lei estrangeira."],x.s)
C.cz1=w(["Cita\xe7\xe3o, prazos e provas pelo CPC.","Audi\xeancia e recursos pela lei brasileira.","Vale com parte estrangeira no processo."],x.s)
C.cXb=new A.a1(C.bI,["Regra geral",C.cz1,"Quem julga aqui, conduz pela regra daqui."],x.M)
C.clV=w(["Tratado, conven\xe7\xe3o ou acordo internacional.","Brasil precisa ser parte do compromisso.","S\xf3 no ponto espec\xedfico que ele regula."],x.s)
C.cWC=new A.a1(C.bI,["Exce\xe7\xe3o",C.clV,"Exce\xe7\xe3o assinada entre pa\xedses, n\xe3o inventada."],x.M)
C.cn6=w(["Costume ou prazo de outro pa\xeds.","Cl\xe1usula solta escolhendo lei processual estrangeira.","Vontade de uma das partes."],x.s)
C.cXa=new A.a1(C.bI,["N\xe3o afasta",C.cn6,"Contrato n\xe3o vira tratado."],x.M)
C.cfz=w([C.cXb,C.cWC,C.cXa],x.J)
C.c_P=w(["regra brasileira","tratado espec\xedfico afasta","cl\xe1usula n\xe3o \xe9 tratado"],x.s)
C.cao=w(["A causa \xe9 julgada no Brasil","O processo anda pelas normas brasileiras","H\xe1 tratado espec\xedfico sobre um ponto","S\xf3 esse ponto segue o tratado"],x.s)
C.cOJ=w(["Situa\xe7\xe3o","O que vale"],x.s)
C.c8i=w(["Processo civil no Brasil","Normas processuais brasileiras"],x.s)
C.ceB=w(["Tratado espec\xedfico do Brasil","A disposi\xe7\xe3o do tratado naquele ponto"],x.s)
C.cjp=w(["Cl\xe1usula do contrato","N\xe3o troca a lei do processo"],x.s)
C.cba=w([C.c8i,C.ceB,C.cjp],x.E)
C.cYJ=new A.a1(C.bZ,["Regra e exce\xe7\xe3o",C.cOJ,C.cba],x.M)
C.cTY=new A.a1(C.fQ,["Entenda o art. 13: a regra do processo \xe9 a brasileira","A jurisdi\xe7\xe3o civil ser\xe1 regida pelas normas processuais brasileiras, ressalvadas as disposi\xe7\xf5es espec\xedficas de tratados, conven\xe7\xf5es ou acordos internacionais de que o Brasil seja parte.",C.c0Y,C.c8n,y.g,C.cBN,C.cfz,C.c_P,C.cao,C.cYJ],x.M)
C.cNm=w(["m\xe1quinas que n\xe3o chegaram","prazo alem\xe3o recusado","cita\xe7\xe3o por conven\xe7\xe3o"],x.s)
C.c7s=w(["Beatriz paga metade e as m\xe1quinas n\xe3o chegam","Ela processa a fornecedora alem\xe3 no Brasil","A empresa pede a lei processual alem\xe3","O juiz aplica o CPC e cita pela conven\xe7\xe3o"],x.s)
C.coD=w(["Prazos e provas","Normas brasileiras"],x.s)
C.crm=w(["Cita\xe7\xe3o na Alemanha","Conven\xe7\xe3o internacional"],x.s)
C.cot=w(["Contrato assinado fora","N\xe3o muda a regra do processo"],x.s)
C.cEY=w([C.coD,C.crm,C.cot],x.E)
C.cYn=new A.a1(C.bZ,["No caso da Beatriz",C.aeP,C.cEY],x.M)
C.cVa=new A.a1(C.eH,["Beatriz tem uma importadora em S\xe3o Paulo e comprou m\xe1quinas de uma fornecedora alem\xe3, pagando metade adiantada. As m\xe1quinas nunca chegaram e Beatriz processou a empresa alem\xe3 no Brasil, pedindo o dinheiro de volta e o preju\xedzo dos pedidos parados. A fornecedora respondeu dizendo que, como o contrato foi assinado na Alemanha, o processo deveria seguir os prazos e as formas da lei alem\xe3. O juiz n\xe3o aceitou: a causa est\xe1 sendo julgada pela jurisdi\xe7\xe3o civil brasileira, ent\xe3o cita\xe7\xe3o, prazos, provas e recursos seguem as normas processuais brasileiras. Para citar a empresa l\xe1 na Alemanha, o juiz usou o caminho de coopera\xe7\xe3o previsto em conven\xe7\xe3o internacional de que o Brasil \xe9 parte, porque nesse ponto espec\xedfico existe disposi\xe7\xe3o de tratado. O resto do processo inteiro continuou andando pelo CPC, como manda o art. 13.","Beatriz cobra a fornecedora alem\xe3 no Brasil",C.cNm,C.c7s,C.cYn],x.M)
C.cMY=w(["Pergunta: contrato assinado em outro pa\xeds faz o processo brasileiro seguir a lei processual de l\xe1? Resposta: n\xe3o. A jurisdi\xe7\xe3o civil \xe9 regida pelas normas processuais brasileiras.","Pergunta: qualquer tratado afasta o CPC inteiro? Resposta: n\xe3o. S\xf3 a disposi\xe7\xe3o espec\xedfica do tratado sobre aquele ponto, e o Brasil precisa ser parte dele.","Pergunta: as partes podem escolher no contrato a lei processual estrangeira para o juiz brasileiro? Resposta: n\xe3o. Cl\xe1usula do contrato n\xe3o \xe9 tratado e n\xe3o troca a regra do processo daqui.","Pergunta: empresa estrangeira r\xe9 no Brasil recebe prazos diferentes dos da parte brasileira? Resposta: n\xe3o. O processo anda pelas mesmas normas brasileiras para os dois lados.","Pergunta: citar pessoa que mora fora pode seguir conven\xe7\xe3o internacional? Resposta: sim. \xc9 o exemplo cl\xe1ssico da exce\xe7\xe3o do art. 13, disposi\xe7\xe3o espec\xedfica de tratado de que o Brasil \xe9 parte."],x.s)
C.d_O=new A.a1(C.dZ,["Processo no Brasil segue a regra brasileira","A jurisdi\xe7\xe3o civil brasileira \xe9 regida pelas normas processuais do Brasil. S\xf3 foge disso a disposi\xe7\xe3o espec\xedfica de tratado, conven\xe7\xe3o ou acordo internacional de que o Brasil seja parte.","Isso vale mesmo quando a briga envolve empresa ou pessoa de outro pa\xeds, contrato assinado fora ou dinheiro vindo do exterior. Quem julga aqui dentro conduz o processo pelo CPC e pelas leis processuais brasileiras: cita\xe7\xe3o, prazos, provas, audi\xeancia e recursos seguem a regra da casa. A exce\xe7\xe3o n\xe3o \xe9 qualquer costume estrangeiro nem cl\xe1usula solta do contrato. \xc9 preciso um tratado, conven\xe7\xe3o ou acordo internacional assinado pelo Brasil tratando daquele ponto espec\xedfico, como acontece com a cita\xe7\xe3o de pessoa que mora fora ou com a coopera\xe7\xe3o entre pa\xedses.",C.cTY,C.cVa,C.cMY,"metodo_leigo_cpc_lote_013_016_2026_12_20"],x.M)
C.cy8=w(["Alimentos, primeira porta: o credor, quem deve receber, tem domic\xedlio ou resid\xeancia no Brasil.","Alimentos, segunda porta: o r\xe9u mant\xe9m v\xednculos no Brasil, como bens, renda ou benef\xedcios econ\xf4micos.","Consumo: rela\xe7\xe3o de consumo com consumidor domiciliado ou residente no Brasil \xe9 julgada aqui.","Submiss\xe3o expressa: as partes escrevem no contrato que aceitam a jurisdi\xe7\xe3o brasileira.","Submiss\xe3o t\xe1cita: as partes aceitam pelo comportamento, sem escrever, como o r\xe9u que se defende sem contestar a jurisdi\xe7\xe3o.","O art. 22 soma ao art. 21: s\xe3o portas a mais, n\xe3o substituem as tr\xeas liga\xe7\xf5es anteriores."],x.s)
C.ci5=w(["Art. 22. Compete, ainda, \xe0 autoridade judici\xe1ria brasileira processar e julgar as a\xe7\xf5es:","I - de alimentos, quando:","a) o credor tiver domic\xedlio ou resid\xeancia no Brasil;","b) o r\xe9u mantiver v\xednculos no Brasil, tais como posse ou propriedade de bens, recebimento de renda ou obten\xe7\xe3o de benef\xedcios econ\xf4micos;","II - decorrentes de rela\xe7\xf5es de consumo, quando o consumidor tiver domic\xedlio ou resid\xeancia no Brasil;","III - em que as partes, expressa ou tacitamente, se submeterem \xe0 jurisdi\xe7\xe3o nacional."],x.s)
C.cmW=w(["credor de alimentos: quem tem direito de receber a pens\xe3o, como o filho ou o ex-c\xf4njuge necessitado.","v\xednculos no Brasil: bens, renda ou benef\xedcios econ\xf4micos que o r\xe9u mant\xe9m aqui.","rela\xe7\xe3o de consumo: compra ou servi\xe7o entre consumidor e fornecedor.","submiss\xe3o t\xe1cita: aceita\xe7\xe3o da jurisdi\xe7\xe3o pelo comportamento, sem declara\xe7\xe3o escrita."],x.s)
C.c50=w(["Credor no Brasil.","Ou r\xe9u com v\xednculos aqui.","Bens, renda ou benef\xedcios."],x.s)
C.cWR=new A.a1(C.bI,["Alimentos",C.c50,"Quem precisa receber fica protegido."],x.M)
C.cEo=w(["Consumidor no Brasil.","Domic\xedlio ou resid\xeancia aqui.","Fornecedor pode ser de fora."],x.s)
C.cX2=new A.a1(C.bI,["Consumo",C.cEo,"O consumidor n\xe3o precisa viajar para processar."],x.M)
C.cC5=w(["Expressa, escrita no contrato.","T\xe1cita, pelo comportamento.","Partes aceitam o juiz daqui."],x.s)
C.cWM=new A.a1(C.bI,["Submiss\xe3o",C.cC5,"Quem aceita, responde aqui."],x.M)
C.cIv=w([C.cWR,C.cX2,C.cWM],x.J)
C.cgg=w(["credor de alimentos no Brasil","consumidor no Brasil","submiss\xe3o \xe0 jurisdi\xe7\xe3o nacional"],x.s)
C.cuF=w(["Surge alimentos, consumo ou aceita\xe7\xe3o das partes","O credor ou o consumidor est\xe1 no Brasil","Ou o r\xe9u mant\xe9m v\xednculos e aceita a jurisdi\xe7\xe3o","O juiz brasileiro processa e julga"],x.s)
C.cEt=w(["Frente","Liga\xe7\xe3o com o Brasil"],x.s)
C.cAc=w(["Alimentos","Credor aqui ou r\xe9u com v\xednculos aqui"],x.s)
C.c2C=w(["Consumo","Consumidor domiciliado ou residente aqui"],x.s)
C.c77=w(["Submiss\xe3o","Partes aceitam, expressa ou tacitamente"],x.s)
C.c_m=w([C.cAc,C.c2C,C.c77],x.E)
C.cYC=new A.a1(C.bZ,["As tr\xeas frentes do art. 22",C.cEt,C.c_m],x.M)
C.cUc=new A.a1(C.fQ,["Entenda o art. 22: alimentos, consumo e aceita\xe7\xe3o das partes","Alimentos com credor no Brasil ou r\xe9u com v\xednculos aqui, consumo com consumidor no Brasil e submiss\xe3o das partes trazem o caso para c\xe1.",C.cy8,C.ci5,y.o,C.cmW,C.cIv,C.cgg,C.cuF,C.cYC],x.M)
C.chg=w(["filho de sete anos","pai morando em Portugal","apartamento alugado aqui"],x.s)
C.cGK=w(["O pai para de pagar a pens\xe3o do filho","Juliana e o filho moram em Belo Horizonte","O pai mant\xe9m renda de aluguel no Brasil","O juiz brasileiro fixa e cobra a pens\xe3o"],x.s)
C.cpa=w(["Porta do art. 22","Como se abre"],x.s)
C.cm4=w(["Credor no Brasil","Juliana e o filho moram aqui"],x.s)
C.cb7=w(["V\xednculo do r\xe9u","Renda do apartamento alugado"],x.s)
C.cKM=w(["Resultado","Alimentos julgados no Brasil"],x.s)
C.cl0=w([C.cm4,C.cb7,C.cKM],x.E)
C.cYW=new A.a1(C.bZ,["No caso da Juliana",C.cpa,C.cl0],x.M)
C.cV6=new A.a1(C.eH,["Juliana mora em Belo Horizonte com o filho de sete anos, e o pai da crian\xe7a foi morar em Portugal depois da separa\xe7\xe3o, parando de pagar a pens\xe3o combinada. Ele mant\xe9m um apartamento alugado em Belo Horizonte, de onde recebe renda todo m\xeas. Juliana entrou com a a\xe7\xe3o de alimentos no Brasil: ela e o filho, credores dos alimentos, t\xeam domic\xedlio aqui, e o pai ainda mant\xe9m v\xednculo econ\xf4mico no pa\xeds com o aluguel do apartamento. O juiz brasileiro fixou a pens\xe3o e determinou o desconto sobre a renda do im\xf3vel, exatamente pelas duas portas do inciso I do art. 22, sem Juliana precisar processar em Portugal.","Juliana pede alimentos do pai que mora fora",C.chg,C.cGK,C.cYW],x.M)
C.c3B=w(["Pergunta: pai morando fora s\xf3 pode ser cobrado alimentos no pa\xeds dele? Resposta: n\xe3o. Credor com domic\xedlio ou resid\xeancia no Brasil pode pedir aqui.","Pergunta: r\xe9u sem morar aqui, mas com bens e renda no Brasil, responde por alimentos aqui? Resposta: sim. V\xednculos como posse de bens e recebimento de renda abrem a porta.","Pergunta: consumidor no Brasil precisa processar fornecedor estrangeiro fora do pa\xeds? Resposta: n\xe3o. Rela\xe7\xe3o de consumo com consumidor domiciliado ou residente aqui \xe9 julgada no Brasil.","Pergunta: submiss\xe3o \xe0 jurisdi\xe7\xe3o nacional precisa ser escrita? Resposta: n\xe3o. Pode ser expressa ou t\xe1cita, pelo comportamento das partes.","Pergunta: o art. 22 substitui as hip\xf3teses do art. 21? Resposta: n\xe3o. Ele acrescenta portas novas, como diz o compete, ainda."],x.s)
C.d_P=new A.a1(C.dZ,["Alimentos, consumo e submiss\xe3o tamb\xe9m v\xeam para o Brasil","Compete ainda \xe0 autoridade judici\xe1ria brasileira julgar alimentos quando o credor tiver domic\xedlio ou resid\xeancia no Brasil ou o r\xe9u mantiver v\xednculos aqui, rela\xe7\xf5es de consumo com consumidor no Brasil e causas em que as partes se submeterem \xe0 jurisdi\xe7\xe3o nacional.","O art. 22 amplia o art. 21 em tr\xeas frentes. Nos alimentos, protege quem precisa receber: credor morando no Brasil pode pedir aqui, e r\xe9u com bens, renda ou benef\xedcios no Brasil tamb\xe9m responde aqui. No consumo, o consumidor domiciliado ou residente no Brasil processa aqui, mesmo contra fornecedor de fora. E se as partes se submeterem \xe0 jurisdi\xe7\xe3o nacional, expressa ou tacitamente, o juiz brasileiro julga porque elas aceitaram.",C.cUc,C.cV6,C.c3B,"metodo_leigo_cpc_lote_021_024_2026_12_20"],x.M)
C.c8H=w(["Vale para todo mundo: autor, r\xe9u, advogado, testemunha, perito, oficial de justi\xe7a e juiz. Ningu\xe9m fica de fora da regra.","Falar a verdade dos fatos: inventar hist\xf3ria, alterar documento ou afirmar o que sabe ser falso quebra a boa-f\xe9.","N\xe3o esconder o jogo: omitir documento decisivo, esconder endere\xe7o da outra parte ou segurar informa\xe7\xe3o para surpreender no fim \xe9 jogo sujo.","N\xe3o contradizer a pr\xf3pria conduta: quem aceitou um acordo, recebeu o dinheiro ou criou uma confian\xe7a n\xe3o pode voltar atr\xe1s s\xf3 para prejudicar o outro lado.","N\xe3o usar o processo como arma: entrar com a\xe7\xe3o ou recurso s\xf3 para atrasar, cansar ou chantagear a outra parte \xe9 abuso do direito de processar.","Quem quebra paga: o juiz pode anular o ato feito de m\xe1-f\xe9, aplicar multa, condenar a indenizar o preju\xedzo e at\xe9 desconsiderar a prova obtida com truque."],x.s)
C.cuS=w(["Art. 5\xba. Aquele que de qualquer forma participa do processo deve comportar-se de acordo com a boa-f\xe9."],x.s)
C.csf=w(["boa-f\xe9 processual: honestidade e lealdade na conduta dentro do processo, mesmo quando a pessoa est\xe1 defendendo o pr\xf3prio interesse.","litig\xe2ncia de m\xe1-f\xe9: o uso desonesto do processo, como mentir, esconder prova ou recorrer s\xf3 para atrasar, punido com multa e indeniza\xe7\xe3o.","comportamento contradit\xf3rio: dizer ou fazer uma coisa, criar confian\xe7a no outro lado e depois agir ao contr\xe1rio para tirar vantagem.","abuso processual: usar um direito que existe, como recorrer, com a finalidade escondida de prejudicar ou atrasar."],x.s)
C.cLF=w(["Autor e r\xe9u, com seus advogados.","Testemunha, perito e oficial de justi\xe7a.","O juiz tamb\xe9m age com lealdade."],x.s)
C.cXD=new A.a1(C.eI,[C.cLF,"De qualquer forma participa, de qualquer forma deve boa-f\xe9.","Quem deve"],x.M)
C.cKN=w(["Mentir, falsificar e esconder documento decisivo.","Criar tumulto, atrasar e chantagear com o processo.","Voltar atr\xe1s depois de criar confian\xe7a no outro lado."],x.s)
C.cXF=new A.a1(C.eI,[C.cKN,"Defender o pr\xf3prio lado pode, jogar sujo n\xe3o.","O que pro\xedbe"],x.M)
C.cmH=w(["O ato feito com truque pode ser anulado.","Multa e indeniza\xe7\xe3o pelo preju\xedzo causado.","A prova obtida de m\xe1-f\xe9 perde a for\xe7a."],x.s)
C.cXv=new A.a1(C.eI,[C.cmH,"A desonestidade sai mais cara que a derrota honesta.","Se quebrar"],x.M)
C.c4q=w([C.cXD,C.cXF,C.cXv],x.J)
C.cbW=w(["boa-f\xe9 de todos","nada de mentir ou esconder","quem quebra paga"],x.s)
C.c4A=w(["A pessoa participa do processo","Age com honestidade e lealdade","Sem mentira, truque ou abuso","Ato desonesto pode ser punido"],x.s)
C.c7v=w(["Conduta","Resultado"],x.s)
C.c38=w(["Defender o pr\xf3prio lado","Permitido, com firmeza"],x.s)
C.c7B=w(["Mentir e esconder documento","Quebra a boa-f\xe9"],x.s)
C.c9R=w(["Litig\xe2ncia de m\xe1-f\xe9","Multa e indeniza\xe7\xe3o"],x.s)
C.c5z=w([C.c38,C.c7B,C.c9R],x.E)
C.cYg=new A.a1(C.bZ,["Jogo limpo e jogo sujo",C.c7v,C.c5z],x.M)
C.cU1=new A.a1(C.fQ,["Entenda o art. 5: honestidade de todos, o tempo todo","Toda pessoa que participa do processo, de qualquer forma, deve se comportar de acordo com a boa-f\xe9, sem truque, sem mentira e sem abuso.",C.c8H,C.cuS,y.d,C.csf,C.c4q,C.cbW,C.c4A,C.cYg],x.M)
C.cQV=w(["recibo escondido","cobran\xe7a em dobro","multa por m\xe1-f\xe9"],x.s)
C.cc6=w(["Renata recebe o notebook e assina o recibo","Ela cobra os mesmos R$ 1.900 escondendo o recibo","Felipe mostra o recibo e a conversa de agradecimento","O juiz nega o pedido e pune a m\xe1-f\xe9"],x.s)
C.cho=w(["Pe\xe7a","O que provou"],x.s)
C.cmg=w(["Recibo assinado","Notebook entregue funcionando"],x.s)
C.c4B=w(["Ordem de servi\xe7o sozinha","Hist\xf3ria incompleta e enganosa"],x.s)
C.cBZ=w(["Senten\xe7a","Pedido negado, multa e custas"],x.s)
C.chA=w([C.cmg,C.c4B,C.cBZ],x.E)
C.cYN=new A.a1(C.bZ,["No caso da Renata",C.cho,C.chA],x.M)
C.cVi=new A.a1(C.eH,["Renata levou o notebook para a assist\xeancia de Felipe, pagou R$ 1.900 pelo conserto e recebeu o aparelho funcionando, com recibo assinado pelos dois. Meses depois, brigada com Felipe por outro motivo, Renata entrou com uma a\xe7\xe3o cobrando os mesmos R$ 1.900, dizendo que nunca tinha recebido o notebook de volta, e juntou s\xf3 a ordem de servi\xe7o, escondendo o recibo de entrega. Felipe apresentou o recibo assinado por ela e a conversa em que Renata agradece pelo conserto. O juiz negou o pedido, reconheceu que Renata alterou a verdade dos fatos e escondeu documento decisivo, e a condenou por litig\xe2ncia de m\xe1-f\xe9, com multa e pagamento das custas. Renata podia ter cobrado qualquer direito verdadeiro que tivesse contra Felipe. O que o art. 5 pro\xedbe \xe9 usar o processo com mentira e documento escondido para tentar receber duas vezes.","Renata cobra duas vezes o mesmo conserto",C.cQV,C.cc6,C.cYN],x.M)
C.cso=w(["Pergunta: a boa-f\xe9 do art. 5 vale s\xf3 para autor e r\xe9u? Resposta: n\xe3o. Vale para aquele que de qualquer forma participa do processo, incluindo advogado, testemunha, perito e juiz.","Pergunta: defender o pr\xf3prio interesse com firmeza quebra a boa-f\xe9? Resposta: n\xe3o. Cada lado pode argumentar, provar e recorrer. O que quebra \xe9 mentir, esconder, atrasar de prop\xf3sito e abusar.","Pergunta: esconder um documento que prejudica o pr\xf3prio caso \xe9 permitido? Resposta: n\xe3o, quando o documento \xe9 decisivo e a omiss\xe3o serve para enganar o juiz e a outra parte, h\xe1 quebra da boa-f\xe9.","Pergunta: boa-f\xe9 processual \xe9 s\xf3 uma recomenda\xe7\xe3o moral, sem puni\xe7\xe3o? Resposta: n\xe3o. A quebra pode gerar anula\xe7\xe3o do ato, multa por litig\xe2ncia de m\xe1-f\xe9 e indeniza\xe7\xe3o do preju\xedzo.","Pergunta: quem aceitou um acordo e recebeu o dinheiro pode depois cobrar de novo alegando que mudou de ideia? Resposta: n\xe3o. Voltar atr\xe1s depois de criar confian\xe7a no outro lado \xe9 comportamento contradit\xf3rio e fere a boa-f\xe9."],x.s)
C.d_Q=new A.a1(C.dZ,["No processo, ningu\xe9m pode jogar sujo","Quem entra num processo tem que agir com honestidade e lealdade do come\xe7o ao fim. Vale para quem cobra, para quem se defende, para o advogado, para a testemunha e tamb\xe9m para o juiz.","Boa-f\xe9 aqui n\xe3o \xe9 s\xf3 n\xe3o mentir na cara dura. \xc9 tamb\xe9m n\xe3o esconder documento que muda o caso, n\xe3o inventar endere\xe7o para a outra parte n\xe3o se defender, n\xe3o pedir de novo o que j\xe1 recebeu e n\xe3o mudar de posi\xe7\xe3o s\xf3 para atrapalhar depois de ter criado uma confian\xe7a no outro lado. Quem quebra essa regra pode ter o ato anulado, pagar multa e indenizar o preju\xedzo que causou, como acontece na litig\xe2ncia de m\xe1-f\xe9.",C.cU1,C.cVi,C.cso,"metodo_leigo_cpc_lote_005_008_2026_12_20"],x.M)
C.c5G=w(["Contrato internacional: a rela\xe7\xe3o atravessa fronteiras, como empresa brasileira comprando de fornecedor estrangeiro.","Cl\xe1usula de elei\xe7\xe3o de foro: as partes escrevem onde as brigas do contrato ser\xe3o julgadas.","Foro exclusivo estrangeiro: o contrato aponta s\xf3 o tribunal de outro pa\xeds, sem alternativa brasileira.","R\xe9u argui na contesta\xe7\xe3o: ele precisa levantar a cl\xe1usula na defesa, no momento pr\xf3prio.","Exce\xe7\xe3o da compet\xeancia exclusiva: im\xf3vel, heran\xe7a e partilha de bens no Brasil continuam s\xf3 com juiz brasileiro.","Regras do art. 63: a cl\xe1usula tamb\xe9m precisa respeitar os par\xe1grafos 1\xba a 4\xba daquele artigo."],x.s)
C.bZO=w(["Art. 25. N\xe3o compete \xe0 autoridade judici\xe1ria brasileira o processamento e o julgamento da a\xe7\xe3o quando houver cl\xe1usula de elei\xe7\xe3o de foro exclusivo estrangeiro em contrato internacional, arguida pelo r\xe9u na contesta\xe7\xe3o.","\xa7 1\xba N\xe3o se aplica o disposto no caput \xe0s hip\xf3teses de compet\xeancia internacional exclusiva previstas neste Cap\xedtulo.","\xa7 2\xba Aplica-se \xe0 hip\xf3tese do caput o art. 63, \xa7\xa7 1\xba a 4\xba."],x.s)
C.c8Z=w(["foro: o lugar e o tribunal onde a causa deve ser julgada.","cl\xe1usula de elei\xe7\xe3o de foro: a parte do contrato em que as partes escolhem onde processar.","contesta\xe7\xe3o: a defesa apresentada pelo r\xe9u no processo.","compet\xeancia internacional exclusiva: mat\xe9ria que s\xf3 o juiz brasileiro pode julgar."],x.s)
C.coF=w(["Contrato internacional.","Foro estrangeiro exclusivo.","Escolha escrita pelas partes."],x.s)
C.cWK=new A.a1(C.bI,["A cl\xe1usula",C.coF,"O combinado aponta para fora."],x.M)
C.cl7=w(["R\xe9u argui a cl\xe1usula.","Argui\xe7\xe3o na contesta\xe7\xe3o.","Sem argui\xe7\xe3o, a trava n\xe3o opera igual."],x.s)
C.cXi=new A.a1(C.bI,["O momento",C.cl7,"A defesa precisa levantar o ponto."],x.M)
C.cO4=w(["Compet\xeancia exclusiva fica no Brasil.","Im\xf3vel e partilha daqui n\xe3o saem.","Art. 63 tamb\xe9m se aplica."],x.s)
C.cWs=new A.a1(C.bI,["O limite",C.cO4,"Nem toda causa pode ser exportada."],x.M)
C.cMh=w([C.cWK,C.cXi,C.cWs],x.J)
C.cbV=w(["foro exclusivo estrangeiro","r\xe9u argui na contesta\xe7\xe3o","compet\xeancia exclusiva fica"],x.s)
C.c4K=w(["As partes assinam contrato internacional","O contrato elege foro estrangeiro exclusivo","O r\xe9u argui a cl\xe1usula na contesta\xe7\xe3o","O juiz brasileiro reconhece a incompet\xeancia"],x.s)
C.chF=w(["Requisito","Efeito"],x.s)
C.c_M=w(["Cl\xe1usula exclusiva estrangeira","Foro combinado fica fora"],x.s)
C.czz=w(["Argui\xe7\xe3o na contesta\xe7\xe3o","R\xe9u levanta a cl\xe1usula a tempo"],x.s)
C.cdm=w(["Compet\xeancia exclusiva brasileira","Cl\xe1usula n\xe3o afasta o juiz daqui"],x.s)
C.cIV=w([C.c_M,C.czz,C.cdm],x.E)
C.cYV=new A.a1(C.bZ,["Quando o Brasil sai da causa",C.chF,C.cIV],x.M)
C.cU8=new A.a1(C.fQ,["Entenda o art. 25: a escolha do foro estrangeiro afasta o juiz brasileiro","Cl\xe1usula exclusiva estrangeira em contrato internacional, arguida pelo r\xe9u na contesta\xe7\xe3o, retira a causa da autoridade judici\xe1ria brasileira.",C.c5G,C.bZO,y.o,C.c8Z,C.cMh,C.cbV,C.c4K,C.cYV],x.M)
C.cgi=w(["contrato internacional","foro exclusivo estrangeiro","cl\xe1usula arguida na contesta\xe7\xe3o"],x.s)
C.c8J=w(["Helena compra m\xe1quinas de fornecedor europeu","O contrato escolhe Amsterd\xe3 como foro exclusivo","Ela processa no Brasil e o r\xe9u contesta","O juiz brasileiro afasta a causa daqui"],x.s)
C.cab=w(["Cl\xe1usula em contrato internacional","Foro estrangeiro escolhido"],x.s)
C.c9V=w(["R\xe9u argui na contesta\xe7\xe3o","Requisito do art. 25 cumprido"],x.s)
C.c6E=w(["Sem compet\xeancia exclusiva","A\xe7\xe3o segue no foro escolhido"],x.s)
C.cpH=w([C.cab,C.c9V,C.c6E],x.E)
C.cY9=new A.a1(C.bZ,["No caso da Helena",C.ab9,C.cpH],x.M)
C.cVe=new A.a1(C.eH,["Helena dirige uma importadora em S\xe3o Paulo e assinou contrato internacional com um fornecedor europeu para comprar m\xe1quinas, com cl\xe1usula expressa de elei\xe7\xe3o de foro exclusivo em Amsterd\xe3. As m\xe1quinas chegaram com defeito e Helena entrou com a a\xe7\xe3o no Brasil pedindo indeniza\xe7\xe3o. O fornecedor apresentou contesta\xe7\xe3o arguindo a cl\xe1usula e mostrando que as duas empresas tinham negociado aquela escolha. Como n\xe3o era mat\xe9ria de compet\xeancia internacional exclusiva brasileira, o juiz reconheceu que n\xe3o competia \xe0 autoridade judici\xe1ria brasileira processar e julgar a a\xe7\xe3o, e Helena precisou cobrar no foro estrangeiro escolhido no contrato.","Helena assina foro exclusivo em Amsterd\xe3",C.cgi,C.c8J,C.cY9],x.M)
C.cHA=w(["Pergunta: qualquer cl\xe1usula de foro estrangeiro afasta o juiz brasileiro? Resposta: n\xe3o. Precisa ser foro exclusivo estrangeiro em contrato internacional e o r\xe9u precisa arguir na contesta\xe7\xe3o.","Pergunta: o juiz pode afastar a causa mesmo se o r\xe9u n\xe3o arguir a cl\xe1usula? Resposta: o artigo exige a argui\xe7\xe3o pelo r\xe9u na contesta\xe7\xe3o para a regra operar.","Pergunta: cl\xe1usula estrangeira tira do Brasil a\xe7\xe3o sobre im\xf3vel situado aqui? Resposta: n\xe3o. Nas hip\xf3teses de compet\xeancia internacional exclusiva, o caput n\xe3o se aplica.","Pergunta: basta escrever foro estrangeiro de qualquer jeito? Resposta: n\xe3o. Aplica-se tamb\xe9m o art. 63, par\xe1grafos 1\xba a 4\xba.","Pergunta: contrato s\xf3 brasileiro entra no art. 25? Resposta: n\xe3o. O artigo fala de cl\xe1usula em contrato internacional."],x.s)
C.d_R=new A.a1(C.dZ,["Contrato escolheu foro estrangeiro exclusivo: o Brasil sai da causa","N\xe3o compete ao juiz brasileiro processar e julgar a a\xe7\xe3o quando o contrato internacional tem cl\xe1usula de elei\xe7\xe3o de foro exclusivo estrangeiro e o r\xe9u argui essa cl\xe1usula na contesta\xe7\xe3o.","A cl\xe1usula precisa estar em contrato internacional, eleger foro estrangeiro exclusivo e ser arguida pelo r\xe9u na contesta\xe7\xe3o. Cumpridos esses requisitos, o juiz brasileiro reconhece que a causa foi combinada para outro pa\xeds. A regra n\xe3o vale nas hip\xf3teses de compet\xeancia internacional exclusiva do Cap\xedtulo, como im\xf3vel, invent\xe1rio e partilha de bens no Brasil. Tamb\xe9m se aplicam as exig\xeancias do art. 63, par\xe1grafos 1\xba a 4\xba, sobre a cl\xe1usula de elei\xe7\xe3o de foro.",C.cU8,C.cVe,C.cHA,"metodo_leigo_cpc_lote_025_028_2026_12_20"],x.M)
C.c3d=w(["R\xe9u domiciliado no Brasil: qualquer que seja a nacionalidade dele, o processo pode correr aqui.","Empresa estrangeira com ag\xeancia, filial ou sucursal no Brasil \xe9 considerada domiciliada no Brasil.","Obriga\xe7\xe3o a cumprir no Brasil: entrega, pagamento ou servi\xe7o que devia acontecer aqui tamb\xe9m traz o caso.","Fato ocorrido no Brasil: acidente, dano ou acontecimento que fundamenta o pedido e aconteceu aqui.","Ato praticado no Brasil: contrato assinado ou executado aqui serve de liga\xe7\xe3o com a jurisdi\xe7\xe3o brasileira.","Basta uma liga\xe7\xe3o: preenchido um dos incisos, a autoridade judici\xe1ria brasileira \xe9 competente."],x.s)
C.cmU=w(["Art. 21. Compete \xe0 autoridade judici\xe1ria brasileira processar e julgar as a\xe7\xf5es em que:","I - o r\xe9u, qualquer que seja a sua nacionalidade, estiver domiciliado no Brasil;","II - no Brasil tiver de ser cumprida a obriga\xe7\xe3o;","III - o fundamento seja fato ocorrido ou ato praticado no Brasil.","Par\xe1grafo \xfanico. Para o fim do disposto no inciso I, considera-se domiciliada no Brasil a pessoa jur\xeddica estrangeira que nele tiver ag\xeancia, filial ou sucursal."],x.s)
C.c_D=w(["domiciliado: quem tem domic\xedlio, a sede jur\xeddica da vida ou da empresa, no lugar.","autoridade judici\xe1ria brasileira: o juiz brasileiro, com poder de processar e julgar a causa.","obriga\xe7\xe3o: o dever de entregar, pagar ou fazer alguma coisa assumido no contrato.","filial ou sucursal: a unidade da empresa estrangeira instalada e funcionando no Brasil."],x.s)
C.cdE=w(["Domiciliado no Brasil.","Nacionalidade n\xe3o importa.","Filial conta como domic\xedlio."],x.s)
C.cX9=new A.a1(C.bI,["R\xe9u aqui",C.cdE,"A pessoa responde onde mora ou se instala."],x.M)
C.cmo=w(["Entrega no Brasil.","Pagamento no Brasil.","Servi\xe7o no Brasil."],x.s)
C.cXn=new A.a1(C.bI,["Obriga\xe7\xe3o aqui",C.cmo,"O cumprimento puxa o processo."],x.M)
C.cyN=w(["Fato ocorrido no Brasil.","Ato praticado no Brasil.","Fundamento ligado ao pa\xeds."],x.s)
C.cWQ=new A.a1(C.bI,["Fato ou ato aqui",C.cyN,"O acontecimento cria a liga\xe7\xe3o."],x.M)
C.cHb=w([C.cX9,C.cXn,C.cWQ],x.J)
C.cgD=w(["r\xe9u domiciliado no Brasil","obriga\xe7\xe3o cumprida aqui","fato ou ato no Brasil"],x.s)
C.cG2=w(["Surge uma liga\xe7\xe3o do caso com o Brasil","O r\xe9u mora aqui, a obriga\xe7\xe3o \xe9 aqui ou o fato foi aqui","A a\xe7\xe3o \xe9 proposta perante juiz brasileiro","O juiz processa e julga a causa"],x.s)
C.cAB=w(["Liga\xe7\xe3o","Exemplo"],x.s)
C.cea=w(["R\xe9u domiciliado","Estrangeiro que mora no Brasil"],x.s)
C.c09=w(["Obriga\xe7\xe3o no Brasil","Entrega combinada em S\xe3o Paulo"],x.s)
C.cep=w(["Fato ou ato no Brasil","Acidente ou contrato executado aqui"],x.s)
C.cn0=w([C.cea,C.c09,C.cep],x.E)
C.cY8=new A.a1(C.bZ,["As tr\xeas liga\xe7\xf5es do art. 21",C.cAB,C.cn0],x.M)
C.cU0=new A.a1(C.fQ,["Entenda o art. 21: tr\xeas liga\xe7\xf5es que trazem o caso para o Brasil","R\xe9u domiciliado no Brasil, obriga\xe7\xe3o a cumprir no Brasil ou fato e ato no Brasil: a autoridade judici\xe1ria brasileira processa e julga.",C.c3d,C.cmU,y.o,C.c_D,C.cHb,C.cgD,C.cG2,C.cY8],x.M)
C.c8K=w(["equipamentos de R$ 60.000","filial em S\xe3o Paulo","entrega na loja dela"],x.s)
C.c_n=w(["Camila compra equipamentos da empresa alem\xe3","A entrega defeituosa acontece em S\xe3o Paulo","A filial se recusa a trocar os equipamentos","O juiz brasileiro julga e condena a empresa"],x.s)
C.cGJ=w(["Liga\xe7\xe3o","Onde aparece"],x.s)
C.cyj=w(["Filial no Brasil","Empresa considerada domiciliada aqui"],x.s)
C.cuI=w(["Obriga\xe7\xe3o no Brasil","Entrega combinada na loja em S\xe3o Paulo"],x.s)
C.cM6=w(["Resultado","Juiz brasileiro processa e julga"],x.s)
C.c75=w([C.cyj,C.cuI,C.cM6],x.E)
C.cYr=new A.a1(C.bZ,["No caso da Camila",C.cGJ,C.c75],x.M)
C.cV7=new A.a1(C.eH,["Camila tem uma loja de cosm\xe9ticos em S\xe3o Paulo e comprou R$ 60.000 em equipamentos de uma empresa alem\xe3 que mant\xe9m filial na capital paulista, com entrega combinada na loja dela. Os equipamentos chegaram com defeito grave e a filial se recusou a trocar, dizendo que a matriz ficava na Alemanha e que Camila deveria processar l\xe1. Camila entrou com a a\xe7\xe3o no Brasil: a empresa estrangeira tem filial aqui, ent\xe3o \xe9 considerada domiciliada no Brasil, e a obriga\xe7\xe3o de entregar os equipamentos devia ser cumprida em S\xe3o Paulo. Duas liga\xe7\xf5es do art. 21 estavam presentes, e o juiz brasileiro processou, julgou e condenou a empresa a trocar os equipamentos e indenizar o preju\xedzo da loja.","Camila processa a empresa estrangeira com filial aqui",C.c8K,C.c_n,C.cYr],x.M)
C.c7j=w(["Pergunta: r\xe9u estrangeiro s\xf3 pode ser processado no pa\xeds dele? Resposta: n\xe3o. Domiciliado no Brasil, qualquer que seja a nacionalidade, ele responde perante a autoridade judici\xe1ria brasileira.","Pergunta: empresa estrangeira sem sede, mas com filial no Brasil, escapa do juiz brasileiro? Resposta: n\xe3o. Com ag\xeancia, filial ou sucursal aqui, ela \xe9 considerada domiciliada no Brasil.","Pergunta: obriga\xe7\xe3o que devia ser cumprida no Brasil pode ser cobrada aqui mesmo com r\xe9u fora? Resposta: sim. O inciso II abre essa porta.","Pergunta: fato ocorrido no Brasil fundamenta a\xe7\xe3o aqui? Resposta: sim. Fato ocorrido ou ato praticado no Brasil \xe9 a terceira liga\xe7\xe3o do artigo.","Pergunta: precisam existir as tr\xeas liga\xe7\xf5es juntas? Resposta: n\xe3o. Basta uma delas para a compet\xeancia brasileira."],x.s)
C.d_S=new A.a1(C.dZ,["R\xe9u no Brasil, obriga\xe7\xe3o ou fato aqui: juiz brasileiro julga","Compete \xe0 autoridade judici\xe1ria brasileira processar e julgar quando o r\xe9u estiver domiciliado no Brasil, quando a obriga\xe7\xe3o tiver de ser cumprida no Brasil ou quando o fundamento for fato ocorrido ou ato praticado no Brasil.","A nacionalidade do r\xe9u n\xe3o importa: estrangeiro domiciliado no Brasil responde aqui. Empresa estrangeira com ag\xeancia, filial ou sucursal no Brasil \xe9 considerada domiciliada aqui para esse fim. Tamb\xe9m abre a porta brasileira a obriga\xe7\xe3o que devia ser cumprida no Brasil, como entregar mercadoria em S\xe3o Paulo, e o fato ou ato acontecido no Brasil, como um acidente ou um contrato executado aqui. Basta uma dessas liga\xe7\xf5es com o Brasil.",C.cU0,C.cV7,C.c7j,"metodo_leigo_cpc_lote_021_024_2026_12_20"],x.M)
C.czV=w(["A\xe7\xe3o meramente declarat\xf3ria: pede s\xf3 a declara\xe7\xe3o, sem condena\xe7\xe3o junto.","Admiss\xedvel sempre: a porta continua aberta mesmo depois do problema acontecer.","Ainda que tenha ocorrido a viola\xe7\xe3o: o direito j\xe1 foi desrespeitado, e mesmo assim declarar cabe.","Viola\xe7\xe3o n\xe3o apaga o interesse: a incerteza continua travando e a declara\xe7\xe3o continua \xfatil.","Declarar pode resolver tudo: d\xedvida inexistente declarada encerra cobran\xe7a e negativa\xe7\xe3o.","Tamb\xe9m pode ser o primeiro passo: situa\xe7\xe3o certa primeiro, cobran\xe7a ou cumprimento depois, se precisar."],x.s)
C.cdu=w(["Art. 20. \xc9 admiss\xedvel a a\xe7\xe3o meramente declarat\xf3ria, ainda que tenha ocorrido a viola\xe7\xe3o do direito."],x.s)
C.cj7=w(["a\xe7\xe3o meramente declarat\xf3ria: a a\xe7\xe3o que pede s\xf3 a declara\xe7\xe3o do juiz, sem condena\xe7\xe3o.","viola\xe7\xe3o do direito: o desrespeito j\xe1 acontecido, como cobran\xe7a indevida ou negativa\xe7\xe3o.","admiss\xedvel: aceita pelo juiz, o caminho processual est\xe1 aberto.","interesse declarat\xf3rio: a utilidade de tirar a incerteza com a senten\xe7a."],x.s)
C.clb=w(["Declarat\xf3ria \xe9 admiss\xedvel.","Mesmo ap\xf3s a viola\xe7\xe3o.","Sem precisar condenar junto."],x.s)
C.cXg=new A.a1(C.bI,["Regra",C.clb,"A porta n\xe3o fecha com o dano."],x.M)
C.cKw=w(["Tira a incerteza que trava.","Encerra cobran\xe7a indevida.","Prepara acordo ou cobran\xe7a."],x.s)
C.cWO=new A.a1(C.bI,["Utilidade",C.cKw,"Declarar continua servindo."],x.M)
C.cJG=w(["N\xe3o \xe9 pr\xeamio de consola\xe7\xe3o.","N\xe3o exige pedido de dinheiro.","N\xe3o perde for\xe7a por ser s\xf3 declara\xe7\xe3o."],x.s)
C.cXe=new A.a1(C.bI,["N\xe3o confunda",C.cJG,"Senten\xe7a declarat\xf3ria vale."],x.M)
C.cwY=w([C.cXg,C.cWO,C.cXe],x.J)
C.cpF=w(["declarar continua cabendo","mesmo depois da viola\xe7\xe3o","incerteza tirada"],x.s)
C.cQI=w(["O direito \xe9 violado e a incerteza fica","A pessoa pede s\xf3 a declara\xe7\xe3o","O juiz declara a situa\xe7\xe3o real","A cobran\xe7a indevida perde o ch\xe3o"],x.s)
C.c6V=w(["Momento","Declarat\xf3ria cabe?"],x.s)
C.c63=w(["Antes da viola\xe7\xe3o","Sim, para tirar a incerteza"],x.s)
C.cR9=w(["Depois da viola\xe7\xe3o","Sim, o art. 20 garante"],x.s)
C.coP=w(["Com pedido de dinheiro","Pode, mas n\xe3o \xe9 obrigat\xf3rio"],x.s)
C.cQg=w([C.c63,C.cR9,C.coP],x.E)
C.cYX=new A.a1(C.bZ,["Antes e depois da viola\xe7\xe3o",C.c6V,C.cQg],x.M)
C.cU_=new A.a1(C.fQ,["Entenda o art. 20: viola\xe7\xe3o n\xe3o fecha a porta da declara\xe7\xe3o","\xc9 admiss\xedvel a a\xe7\xe3o meramente declarat\xf3ria, ainda que tenha ocorrido a viola\xe7\xe3o do direito.",C.czV,C.cdu,y.p,C.cj7,C.cwY,C.cpF,C.cQI,C.cYX],x.M)
C.cc0=w(["celular pago \xe0 vista","cobran\xe7a e nome negativado","declara\xe7\xe3o mesmo ap\xf3s a viola\xe7\xe3o"],x.s)
C.cib=w(["Thiago paga o celular \xe0 vista e guarda o recibo","A financeira cobra d\xedvida que n\xe3o existe e negativa","Ele pede s\xf3 a declara\xe7\xe3o de inexist\xeancia","A senten\xe7a declara e a negativa\xe7\xe3o \xe9 retirada"],x.s)
C.c9t=w(["Fato","Efeito"],x.s)
C.cQa=w(["Viola\xe7\xe3o j\xe1 ocorrida","N\xe3o fecha a declarat\xf3ria"],x.s)
C.cJA=w(["Senten\xe7a declarat\xf3ria","D\xedvida inexistente declarada"],x.s)
C.cHL=w(["Depois da declara\xe7\xe3o","Indeniza\xe7\xe3o cobrada com seguran\xe7a"],x.s)
C.c5L=w([C.cQa,C.cJA,C.cHL],x.E)
C.cYP=new A.a1(C.bZ,["No caso do Thiago",C.c9t,C.c5L],x.M)
C.cV3=new A.a1(C.eH,["Thiago pagou \xe0 vista um celular numa loja de bairro e guardou o recibo, mas dois meses depois come\xe7ou a receber liga\xe7\xf5es e cartas de cobran\xe7a de uma financeira, dizendo que ele devia as parcelas de um financiamento que nunca fez, e o nome dele foi negativado. O direito de Thiago j\xe1 tinha sido violado pela cobran\xe7a e pela negativa\xe7\xe3o, e mesmo assim ele entrou com a\xe7\xe3o meramente declarat\xf3ria pedindo a declara\xe7\xe3o de inexist\xeancia da d\xedvida. A financeira tentou dizer que, depois da viola\xe7\xe3o, ele deveria ter pedido indeniza\xe7\xe3o, mas o juiz aplicou o art. 20: a declarat\xf3ria \xe9 admiss\xedvel ainda que tenha ocorrido a viola\xe7\xe3o. A senten\xe7a declarou que a d\xedvida n\xe3o existia, a financeira retirou a negativa\xe7\xe3o e Thiago, com a situa\xe7\xe3o certa, cobrou depois a indeniza\xe7\xe3o pelo nome sujo.","Thiago declara que a d\xedvida n\xe3o existe",C.cc0,C.cib,C.cYP],x.M)
C.csC=w(["Pergunta: depois da viola\xe7\xe3o do direito, a\xe7\xe3o s\xf3 declarat\xf3ria ainda cabe? Resposta: sim. O art. 20 diz que ela \xe9 admiss\xedvel ainda que tenha ocorrido a viola\xe7\xe3o.","Pergunta: quem sofreu negativa\xe7\xe3o indevida \xe9 obrigado a pedir indeniza\xe7\xe3o junto? Resposta: n\xe3o. Pode pedir s\xf3 a declara\xe7\xe3o de inexist\xeancia da d\xedvida.","Pergunta: a\xe7\xe3o meramente declarat\xf3ria pede condena\xe7\xe3o? Resposta: n\xe3o. Meramente declarat\xf3ria pede s\xf3 a declara\xe7\xe3o do juiz.","Pergunta: declarar d\xedvida inexistente depois da cobran\xe7a resolve alguma coisa? Resposta: sim. Tira o ch\xe3o da cobran\xe7a e da negativa\xe7\xe3o entre as partes.","Pergunta: a viola\xe7\xe3o apaga o interesse de declarar? Resposta: n\xe3o. A incerteza continua e a declara\xe7\xe3o continua \xfatil, por isso o art. 20 a mant\xe9m admiss\xedvel."],x.s)
C.d_T=new A.a1(C.dZ,["Declarar continua cabendo, mesmo depois da viola\xe7\xe3o","\xc9 admiss\xedvel a a\xe7\xe3o meramente declarat\xf3ria, ainda que tenha ocorrido a viola\xe7\xe3o do direito. A pessoa n\xe3o perde o caminho da declara\xe7\xe3o s\xf3 porque o dano j\xe1 aconteceu.","Muita gente pensa que, depois da viola\xe7\xe3o, s\xf3 cabe cobrar indeniza\xe7\xe3o ou exigir cumprimento. O art. 20 diz o contr\xe1rio: mesmo com o direito j\xe1 violado, a a\xe7\xe3o s\xf3 de declara\xe7\xe3o continua admiss\xedvel. \xc0s vezes declarar que a d\xedvida n\xe3o existe, que o contrato acabou ou que o documento \xe9 falso resolve o problema inteiro, sem precisar de pedido condenat\xf3rio junto. A viola\xe7\xe3o n\xe3o apaga o interesse de tirar a incerteza, e a declara\xe7\xe3o pode ser o passo que destrava acordo, limpa o nome ou prepara a cobran\xe7a seguinte com a situa\xe7\xe3o j\xe1 certa.",C.cU_,C.cV3,C.csC,"metodo_leigo_cpc_lote_017_020_2026_12_20"],x.M)
C.cLC=w(["Cita\xe7\xe3o, intima\xe7\xe3o e notifica\xe7\xe3o: avisar oficialmente a pessoa no outro pa\xeds, em ato judicial ou extrajudicial.","Colheita de provas: ouvir testemunha, juntar documento e obter informa\xe7\xf5es para o processo estrangeiro ou brasileiro.","Homologa\xe7\xe3o e cumprimento de decis\xe3o: fazer a decis\xe3o estrangeira valer e ser executada no Brasil.","Medida judicial de urg\xeancia: conceder prote\xe7\xe3o r\xe1pida quando esperar causaria dano dif\xedcil de reparar.","Assist\xeancia jur\xeddica internacional: apoiar juridicamente quem precisa dentro da coopera\xe7\xe3o entre pa\xedses.","Outra medida n\xe3o proibida: qualquer medida judicial ou extrajudicial que a lei brasileira n\xe3o pro\xedba tamb\xe9m pode ser objeto."],x.s)
C.ciq=w(["Art. 27. A coopera\xe7\xe3o jur\xeddica internacional ter\xe1 por objeto:","I - cita\xe7\xe3o, intima\xe7\xe3o e notifica\xe7\xe3o judicial e extrajudicial;","II - colheita de provas e obten\xe7\xe3o de informa\xe7\xf5es;","III - homologa\xe7\xe3o e cumprimento de decis\xe3o;","IV - concess\xe3o de medida judicial de urg\xeancia;","V - assist\xeancia jur\xeddica internacional;","VI - qualquer outra medida judicial ou extrajudicial n\xe3o proibida pela lei brasileira."],x.s)
C.csL=w(["cita\xe7\xe3o: o chamado oficial para a pessoa entrar no processo e se defender.","colheita de provas: produzir e reunir prova, como ouvir testemunha e obter documento.","medida de urg\xeancia: prote\xe7\xe3o r\xe1pida do juiz antes da decis\xe3o final.","assist\xeancia jur\xeddica internacional: apoio jur\xeddico prestado na coopera\xe7\xe3o entre pa\xedses."],x.s)
C.c3c=w(["Cita\xe7\xe3o e intima\xe7\xe3o.","Notifica\xe7\xe3o judicial e extrajudicial.","Provas e informa\xe7\xf5es."],x.s)
C.cXj=new A.a1(C.bI,["Comunicar e provar",C.c3c,"A pessoa \xe9 avisada e a prova anda."],x.M)
C.c_i=w(["Homologa\xe7\xe3o de decis\xe3o.","Cumprimento no Brasil.","Medida de urg\xeancia."],x.s)
C.cX7=new A.a1(C.bI,["Decidir e cumprir",C.c_i,"Decis\xe3o de fora ganha efeito aqui."],x.M)
C.cBR=w(["Assist\xeancia jur\xeddica internacional.","Outra medida cab\xedvel.","Nada proibido pela lei brasileira."],x.s)
C.cWP=new A.a1(C.bI,["Apoiar e completar",C.cBR,"A lista fecha sem abrir para o proibido."],x.M)
C.cNE=w([C.cXj,C.cX7,C.cWP],x.J)
C.cKB=w(["cita\xe7\xe3o e intima\xe7\xe3o","colheita de provas","medida de urg\xeancia"],x.s)
C.cxr=w(["Surge uma necessidade em outro pa\xeds","O pedido entra na coopera\xe7\xe3o internacional","A medida \xe9 citada, provada ou homologada","O processo estrangeiro ou brasileiro avan\xe7a"],x.s)
C.cft=w(["Objeto","Exemplo"],x.s)
C.cFD=w(["Comunica\xe7\xe3o","Citar pessoa que mora no Brasil"],x.s)
C.c9B=w(["Prova","Ouvir testemunha e obter informa\xe7\xe3o"],x.s)
C.cn3=w(["Decis\xe3o e urg\xeancia","Homologar decis\xe3o e proteger bem"],x.s)
C.ceD=w([C.cFD,C.c9B,C.cn3],x.E)
C.cYu=new A.a1(C.bZ,["Os objetos do art. 27",C.cft,C.ceD],x.M)
C.cUe=new A.a1(C.fQ,["Entenda o art. 27: para que serve a coopera\xe7\xe3o internacional","Cita\xe7\xe3o, prova, homologa\xe7\xe3o, urg\xeancia, assist\xeancia e outra medida n\xe3o proibida pela lei brasileira s\xe3o os objetos da coopera\xe7\xe3o.",C.cLC,C.ciq,y.k,C.csL,C.cNE,C.cKB,C.cxr,C.cYu],x.M)
C.ciH=w(["cita\xe7\xe3o por coopera\xe7\xe3o","contador ouvido no Brasil","defesa desde o in\xedcio"],x.s)
C.c5H=w(["O processo corre no exterior","L\xedvia \xe9 citada em Recife pela coopera\xe7\xe3o","O contador presta prova no Brasil","A prova \xe9 transmitida ao juiz estrangeiro"],x.s)
C.cmX=w(["Objeto","Como aparece"],x.s)
C.cmy=w(["Cita\xe7\xe3o","Envelope oficial entregue em casa"],x.s)
C.cKE=w(["Colheita de provas","Contador ouvido no Brasil"],x.s)
C.c8X=w(["Informa\xe7\xf5es","Extratos obtidos e transmitidos"],x.s)
C.cjZ=w([C.cmy,C.cKE,C.c8X],x.E)
C.cYl=new A.a1(C.bZ,["No caso da L\xedvia",C.cmX,C.cjZ],x.M)
C.cV2=new A.a1(C.eH,["L\xedvia mora em Recife e foi citada para responder a um processo que corre no exterior sobre uma sociedade que ela tinha com um s\xf3cio estrangeiro. A cita\xe7\xe3o chegou por coopera\xe7\xe3o jur\xeddica internacional, com o envelope oficial entregue na casa dela. Depois, o juiz estrangeiro pediu a colheita de prova de um contador que tamb\xe9m mora no Brasil e a obten\xe7\xe3o de extratos da sociedade. L\xedvia conseguiu se defender sabendo do processo desde o in\xedcio, e a prova produzida aqui foi transmitida pelo canal da coopera\xe7\xe3o, nos objetos dos incisos I e II do art. 27.","L\xedvia \xe9 citada em Recife para processo de fora",C.ciH,C.c5H,C.cYl],x.M)
C.cLK=w(["Pergunta: coopera\xe7\xe3o internacional serve s\xf3 para cita\xe7\xe3o? Resposta: n\xe3o. Ela tamb\xe9m alcan\xe7a prova, homologa\xe7\xe3o, urg\xeancia, assist\xeancia e outra medida n\xe3o proibida.","Pergunta: notifica\xe7\xe3o extrajudicial entra no objeto? Resposta: sim. O inciso I fala de cita\xe7\xe3o, intima\xe7\xe3o e notifica\xe7\xe3o judicial e extrajudicial.","Pergunta: decis\xe3o estrangeira pode ser homologada e cumprida pela coopera\xe7\xe3o? Resposta: sim. Homologa\xe7\xe3o e cumprimento de decis\xe3o est\xe3o no inciso III.","Pergunta: medida urgente precisa esperar o fim do processo estrangeiro? Resposta: n\xe3o. Concess\xe3o de medida judicial de urg\xeancia \xe9 objeto pr\xf3prio do inciso IV.","Pergunta: qualquer medida imagin\xe1vel entra no inciso VI? Resposta: n\xe3o. S\xf3 medida judicial ou extrajudicial n\xe3o proibida pela lei brasileira."],x.s)
C.d_U=new A.a1(C.dZ,["Citar, provar, homologar e socorrer: o objeto da coopera\xe7\xe3o","A coopera\xe7\xe3o jur\xeddica internacional tem por objeto cita\xe7\xe3o, intima\xe7\xe3o e notifica\xe7\xe3o, colheita de provas e informa\xe7\xf5es, homologa\xe7\xe3o e cumprimento de decis\xe3o, medida de urg\xeancia, assist\xeancia jur\xeddica e outra medida n\xe3o proibida pela lei brasileira.","A lista mostra para que a ponte entre pa\xedses serve. Ela alcan\xe7a atos judiciais e extrajudiciais de comunica\xe7\xe3o, busca de prova e informa\xe7\xe3o, decis\xe3o estrangeira que precisa valer e ser cumprida, urg\xeancia que n\xe3o pode esperar, assist\xeancia jur\xeddica internacional e qualquer outra medida judicial ou extrajudicial que a lei brasileira n\xe3o pro\xedba.",C.cUe,C.cV2,C.cLK,"metodo_leigo_cpc_lote_025_028_2026_12_20"],x.M)
C.cDI=w(["N\xe3o retroage: a regra nova n\xe3o alcan\xe7a o passado para desfazer o que j\xe1 foi praticado e valeu.","Aplica imediatamente: processo em curso n\xe3o espera acabar. Os atos seguintes j\xe1 seguem a norma nova.","Ato praticado fica: cita\xe7\xe3o feita, audi\xeancia realizada e prova colhida sob a lei antiga continuam v\xe1lidos.","Situa\xe7\xe3o consolidada fica: prazo encerrado, preclus\xe3o consumada e posi\xe7\xe3o processual j\xe1 adquirida n\xe3o s\xe3o reabertos pela regra nova.","Cada ato no seu tempo: \xe9 o isolamento dos atos processuais, o passado pela lei antiga e o futuro pela lei nova.","Prazo correndo pede cuidado: a contagem segue a regra que protege o ato j\xe1 iniciado, sem encurtar de surpresa o tempo de quem j\xe1 estava contando."],x.s)
C.cgo=w(["Art. 14. A norma processual n\xe3o retroagir\xe1 e ser\xe1 aplic\xe1vel imediatamente aos processos em curso, respeitados os atos processuais praticados e as situa\xe7\xf5es jur\xeddicas consolidadas sob a vig\xeancia da norma revogada."],x.s)
C.c6x=w(["retroagir: voltar no tempo para atingir ato j\xe1 praticado, o que a norma processual nova n\xe3o faz.","aplica\xe7\xe3o imediata: a regra nova passa a valer j\xe1 nos processos em curso, para os atos seguintes.","ato processual praticado: o que j\xe1 foi feito no processo, como cita\xe7\xe3o, audi\xeancia e juntada de prova.","situa\xe7\xe3o jur\xeddica consolidada: posi\xe7\xe3o j\xe1 fechada sob a lei antiga, como prazo encerrado ou direito processual adquirido."],x.s)
C.c3t=w(["Atos praticados continuam v\xe1lidos.","Situa\xe7\xf5es consolidadas ficam protegidas.","Ningu\xe9m refaz o que j\xe1 valeu."],x.s)
C.cX_=new A.a1(C.bI,["Passado",C.c3t,"A regra nova n\xe3o apaga a hist\xf3ria."],x.M)
C.c6L=w(["Atos seguintes seguem a norma nova.","Vale j\xe1 nos processos em curso.","N\xe3o espera o processo acabar."],x.s)
C.cWB=new A.a1(C.bI,["Futuro",C.c6L,"Processo velho, regra nova daqui para frente."],x.M)
C.ca3=w(["Prazo em curso n\xe3o encurta de surpresa.","Preclus\xe3o consumada n\xe3o reabre.","Cada ato obedece \xe0 regra do seu tempo."],x.s)
C.cXl=new A.a1(C.bI,["Cuidado",C.ca3,"Isolamento dos atos processuais."],x.M)
C.co0=w([C.cX_,C.cWB,C.cXl],x.J)
C.cgd=w(["n\xe3o retroage","vale imediatamente","ato feito fica"],x.s)
C.cRi=w(["A norma processual nova entra em vigor","Atos j\xe1 praticados continuam valendo","Situa\xe7\xf5es consolidadas ficam protegidas","Atos seguintes seguem a regra nova"],x.s)
C.cgp=w(["Momento","Regra que vale"],x.s)
C.cNy=w(["Ato j\xe1 praticado","A lei antiga, ato respeitado"],x.s)
C.cB1=w(["Situa\xe7\xe3o consolidada","Protegida, n\xe3o reabre"],x.s)
C.cQq=w(["Ato seguinte no processo","A norma nova, imediatamente"],x.s)
C.ca6=w([C.cNy,C.cB1,C.cQq],x.E)
C.cYI=new A.a1(C.bZ,["Antes e depois da regra nova",C.cgp,C.ca6],x.M)
C.cU9=new A.a1(C.fQ,["Entenda o art. 14: vale j\xe1, sem voltar no tempo","A norma processual n\xe3o retroagir\xe1 e ser\xe1 aplic\xe1vel imediatamente aos processos em curso, respeitados os atos praticados e as situa\xe7\xf5es consolidadas sob a norma revogada.",C.cDI,C.cgo,y.g,C.c6x,C.co0,C.cgd,C.cRi,C.cYI],x.M)
C.c0A=w(["cita\xe7\xe3o j\xe1 feita","audi\xeancia respeitada","pr\xf3ximo ato na regra nova"],x.s)
C.c7f=w(["O processo de Andr\xe9 anda com cita\xe7\xe3o e audi\xeancia feitas","Entra em vigor uma norma processual nova","A construtora pede para anular os atos antigos","O juiz mant\xe9m o passado e aplica a regra nova daqui para frente"],x.s)
C.c6g=w(["Ato","Destino"],x.s)
C.cDx=w(["Cita\xe7\xe3o e audi\xeancia antigas","V\xe1lidas, sem refazer"],x.s)
C.ce3=w(["Pedido de anula\xe7\xe3o","Negado, regra n\xe3o retroage"],x.s)
C.cIO=w(["Intima\xe7\xf5es seguintes","J\xe1 na norma nova"],x.s)
C.cn9=w([C.cDx,C.ce3,C.cIO],x.E)
C.cYf=new A.a1(C.bZ,["No caso do Andr\xe9",C.c6g,C.cn9],x.M)
C.cV8=new A.a1(C.eH,["O escrit\xf3rio do advogado Andr\xe9 cuidava da cobran\xe7a de um cliente contra uma construtora, e o processo j\xe1 tinha cita\xe7\xe3o feita, contesta\xe7\xe3o apresentada e audi\xeancia de concilia\xe7\xe3o realizada quando entrou em vigor uma norma processual nova mudando a forma de intima\xe7\xe3o das partes e o jeito de apresentar certa prova. A construtora pediu para anular a cita\xe7\xe3o e a audi\xeancia, dizendo que elas n\xe3o seguiam a forma nova. O juiz negou: aqueles atos foram praticados e valeram sob a norma da \xe9poca, e a regra nova n\xe3o retroage para desfaz\xea-los. Ao mesmo tempo, o juiz avisou que as intima\xe7\xf5es seguintes e a prova ainda n\xe3o apresentada j\xe1 seguiriam a norma nova, porque ela se aplica imediatamente ao processo em curso. Andr\xe9 n\xe3o precisou refazer nada do passado, mas precisou se adaptar j\xe1 para o pr\xf3ximo ato, exatamente como o art. 14 desenha.","Andr\xe9 e a regra que mudou no meio do processo",C.c0A,C.c7f,C.cYf],x.M)
C.ciw=w(["Pergunta: norma processual nova s\xf3 vale para processo que come\xe7ar depois dela? Resposta: n\xe3o. Ela se aplica imediatamente aos processos em curso, para os atos seguintes.","Pergunta: ato praticado sob a lei antiga precisa ser refeito na forma nova? Resposta: n\xe3o. Os atos praticados s\xe3o respeitados, a regra nova n\xe3o retroage.","Pergunta: situa\xe7\xe3o consolidada, como prazo j\xe1 encerrado, pode ser reaberta pela lei nova? Resposta: n\xe3o. As situa\xe7\xf5es consolidadas sob a norma revogada ficam protegidas.","Pergunta: o processo em curso fica congelado na lei antiga at\xe9 terminar? Resposta: n\xe3o. S\xf3 o passado fica na lei antiga. O futuro do processo j\xe1 segue a norma nova.","Pergunta: cada ato obedece \xe0 regra do seu tempo tem nome? Resposta: sim, isolamento dos atos processuais, que \xe9 o sistema adotado pelo art. 14."],x.s)
C.d_V=new A.a1(C.dZ,["Regra nova vale j\xe1, mas n\xe3o apaga o que j\xe1 foi feito","A norma processual nova n\xe3o retroage: ela se aplica imediatamente aos processos em curso, respeitados os atos j\xe1 praticados e as situa\xe7\xf5es consolidadas sob a lei revogada.","\xc9 o sistema de isolamento dos atos: cada ato do processo obedece \xe0 regra do seu tempo. O que j\xe1 foi feito e valeu continua valendo, ningu\xe9m refaz cita\xe7\xe3o, audi\xeancia ou prova s\xf3 porque a regra mudou depois. Mas o processo n\xe3o congela na lei antiga at\xe9 acabar: os atos seguintes, ainda n\xe3o praticados, j\xe1 nascem sob a norma nova, mesmo num processo que come\xe7ou anos antes. E situa\xe7\xe3o consolidada, como prazo j\xe1 encerrado ou direito processual j\xe1 adquirido, fica protegida contra a mudan\xe7a.",C.cU9,C.cV8,C.ciw,"metodo_leigo_cpc_lote_013_016_2026_12_20"],x.M)
C.c67=w(["Todos os sujeitos: a coopera\xe7\xe3o \xe9 dever do juiz, das partes, dos advogados, do Minist\xe9rio P\xfablico e dos auxiliares da Justi\xe7a.","O juiz coopera ativamente: ele esclarece d\xfavidas, pede os documentos que faltam, organiza os pontos controvertidos e avisa as partes antes de decidir algo novo.","As partes cooperam com a verdade do caso: entregam os documentos que possuem, indicam onde est\xe1 a prova e cumprem os prazos sem manobra de atraso.","O alvo \xe9 a decis\xe3o de m\xe9rito: cooperar serve para o juiz julgar o pedido de verdade, quem tem raz\xe3o na cobran\xe7a, no contrato ou no dano, e n\xe3o s\xf3 quest\xf5es de forma.","Justa e efetiva: a decis\xe3o precisa acertar o caso concreto e produzir efeito pr\xe1tico, com o pagamento, a entrega ou o cumprimento acontecendo de verdade.","Em tempo razo\xe1vel: coopera\xe7\xe3o tamb\xe9m \xe9 ritmo. Processo que demora demais perde o sentido, e quem atrasa sem motivo trabalha contra a regra."],x.s)
C.ciI=w(["Art. 6\xba. Todos os sujeitos do processo devem cooperar entre si para que se obtenha, em tempo razo\xe1vel, decis\xe3o de m\xe9rito justa e efetiva."],x.s)
C.cH4=w(["coopera\xe7\xe3o processual: o dever de todos ajudarem o processo a andar direito, cada um fazendo a sua parte com lealdade.","decis\xe3o de m\xe9rito: a decis\xe3o sobre o pedido de verdade, quem tem raz\xe3o no fundo da briga, e n\xe3o s\xf3 sobre forma ou prazo.","tempo razo\xe1vel: dura\xe7\xe3o justa do processo, sem pressa que atropela a defesa e sem demora que esvazia o direito.","decis\xe3o efetiva: decis\xe3o que produz resultado na vida real, com cumprimento, pagamento ou entrega de verdade.","pontos controvertidos: os fatos e quest\xf5es em que os dois lados discordam e que precisam de prova e decis\xe3o."],x.s)
C.c0Q=w(["Juiz, autor, r\xe9u e advogados.","Minist\xe9rio P\xfablico e auxiliares da Justi\xe7a.","Ningu\xe9m assiste de camarote."],x.s)
C.cXB=new A.a1(C.eI,[C.c0Q,"Todos os sujeitos, sem exce\xe7\xe3o.","Quem coopera"],x.M)
C.cb0=w(["Juiz esclarece, organiza e avisa antes de decidir.","Partes entregam documentos e indicam as provas.","Prazos cumpridos, sem atraso de prop\xf3sito."],x.s)
C.cXJ=new A.a1(C.eI,[C.cb0,"Cooperar n\xe3o \xe9 concordar com o outro lado.","Como coopera"],x.M)
C.cdr=w(["Decis\xe3o de m\xe9rito, sobre o pedido de verdade.","Justa no caso concreto e efetiva na pr\xe1tica.","Em tempo razo\xe1vel, sem eternidade."],x.s)
C.cXK=new A.a1(C.eI,[C.cdr,"O processo existe para resolver, n\xe3o para durar.","Para qu\xea"],x.M)
C.cxU=w([C.cXB,C.cXJ,C.cXK],x.J)
C.cOZ=w(["todos cooperam","decis\xe3o de m\xe9rito","tempo razo\xe1vel"],x.s)
C.cJY=w(["Juiz organiza os pontos da briga","Partes entregam documentos e provas","Per\xedcia esclarece o fato decisivo","Decis\xe3o justa, efetiva e a tempo"],x.s)
C.ckw=w(["Quem","Como coopera"],x.s)
C.c0E=w(["Juiz","Esclarece e organiza os pontos"],x.s)
C.cg4=w(["Partes","Entregam documentos e indicam provas"],x.s)
C.csU=w(["Advogados","Cumprem prazos sem atraso in\xfatil"],x.s)
C.c9r=w([C.c0E,C.cg4,C.csU],x.E)
C.cYA=new A.a1(C.bZ,["Cada um faz a sua parte",C.ckw,C.c9r],x.M)
C.cU3=new A.a1(C.fQ,["Entenda o art. 6: coopera\xe7\xe3o para decidir o m\xe9rito, sem eternidade","Todos os sujeitos do processo cooperam entre si para obter, em tempo razo\xe1vel, decis\xe3o de m\xe9rito justa e efetiva.",C.c67,C.ciI,y.d,C.cH4,C.cxU,C.cOZ,C.cJY,C.cYA],x.M)
C.cjM=w(["motor queimado","per\xedcia na m\xe1quina","defeito de fabrica\xe7\xe3o"],x.s)
C.c6B=w(["A m\xe1quina de Paula para e a produ\xe7\xe3o atrasa","A ju\xedza organiza os dois pontos controvertidos","Paula e Jorge entregam documentos e a per\xedcia acontece","Jorge conserta a m\xe1quina e paga o preju\xedzo"],x.s)
C.cvm=w(["Lado","O que entregou"],x.s)
C.chS=w(["Paula","Notas dos pedidos e manuten\xe7\xe3o"],x.s)
C.c8L=w(["Jorge","Manual, laudo interno e t\xe9cnico"],x.s)
C.cih=w(["Ju\xedza","Pontos claros e decis\xe3o de m\xe9rito"],x.s)
C.cHk=w([C.chS,C.c8L,C.cih],x.E)
C.cZ_=new A.a1(C.bZ,["No caso da Paula",C.cvm,C.cHk],x.M)
C.cVl=new A.a1(C.eH,["Paula comprou uma m\xe1quina de costura industrial da f\xe1brica de Jorge para a sua confec\xe7\xe3o e, com tr\xeas meses de uso, o motor queimou e a produ\xe7\xe3o parou por duas semanas. Paula processou Jorge pedindo o conserto e o preju\xedzo dos pedidos atrasados, e Jorge respondeu que a m\xe1quina queimou por uso errado da equipe dela. Em vez de deixar a briga solta, a ju\xedza chamou os dois advogados, organizou os pontos controvertidos em duas perguntas claras, se o defeito era de fabrica\xe7\xe3o e qual foi o preju\xedzo real, e determinou uma per\xedcia na m\xe1quina. Paula entregou as notas dos pedidos cancelados e o registro de manuten\xe7\xe3o, Jorge entregou o manual, o laudo interno da f\xe1brica e liberou o t\xe9cnico para acompanhar a per\xedcia. Com o laudo mostrando defeito de fabrica\xe7\xe3o, a ju\xedza decidiu o m\xe9rito em poucos meses, condenando Jorge a consertar a m\xe1quina e pagar o preju\xedzo comprovado. Cada lado defendeu o seu interesse at\xe9 o fim, mas todos cooperaram para a decis\xe3o sair justa, efetiva e em tempo razo\xe1vel.","Paula, a f\xe1brica e a m\xe1quina que parou",C.cjM,C.c6B,C.cZ_],x.M)
C.cqg=w(["Pergunta: cooperar significa abrir m\xe3o da pr\xf3pria defesa para ajudar o outro lado? Resposta: n\xe3o. Cada parte continua defendendo o seu interesse. Cooperar \xe9 n\xe3o atrapalhar, entregar o que tem e ajudar o caso a ser bem decidido.","Pergunta: a coopera\xe7\xe3o \xe9 dever s\xf3 das partes? Resposta: n\xe3o. Todos os sujeitos do processo devem cooperar, e o juiz tem papel ativo de esclarecer, organizar e avisar as partes.","Pergunta: decis\xe3o de m\xe9rito \xe9 qualquer decis\xe3o do juiz? Resposta: n\xe3o. M\xe9rito \xe9 o fundo do pedido, quem tem raz\xe3o na briga. Decis\xe3o s\xf3 sobre forma ou prazo n\xe3o resolve o m\xe9rito.","Pergunta: tempo razo\xe1vel quer dizer processo o mais r\xe1pido poss\xedvel, mesmo atropelando a defesa? Resposta: n\xe3o. Razo\xe1vel \xe9 o equil\xedbrio, sem pressa que cala um lado e sem demora que faz o direito perder o sentido.","Pergunta: se uma parte esconde documento e atrasa de prop\xf3sito, ela fere s\xf3 a boa-f\xe9? Resposta: fere a boa-f\xe9 do art. 5 e tamb\xe9m o dever de coopera\xe7\xe3o do art. 6, pois trabalha contra a decis\xe3o justa e a tempo."],x.s)
C.d_W=new A.a1(C.dZ,["Todos remam juntos para a decis\xe3o sair justa e a tempo","Juiz, autor, r\xe9u, advogados e auxiliares devem cooperar entre si para o processo chegar, em tempo razo\xe1vel, a uma decis\xe3o de m\xe9rito justa e que funcione na vida real.","Cooperar n\xe3o \xe9 abrir m\xe3o da pr\xf3pria defesa nem concordar com o outro lado. \xc9 cada um fazer a sua parte para o caso andar direito: o juiz esclarece o que est\xe1 confuso e organiza os pontos da briga, as partes entregam os documentos que t\xeam, indicam as provas de verdade e n\xe3o criam atraso in\xfatil. Quando todos cooperam, o juiz decide sobre o m\xe9rito, que \xe9 o pedido de verdade, em vez de o processo morrer em discuss\xf5es de forma e prazo.",C.cU3,C.cVl,C.cqg,"metodo_leigo_cpc_lote_005_008_2026_12_20"],x.M)
C.c4R=w(["A Constitui\xe7\xe3o vem primeiro: ela \xe9 a lei maior e nenhuma regra do processo pode passar por cima dela.","O CPC organiza o caminho: prazos, audi\xeancias, provas e decis\xf5es seguem o C\xf3digo, sempre lidos com a Constitui\xe7\xe3o ao lado.","Ser ouvido \xe9 direito: ningu\xe9m perde uma causa sem ter chance de falar, apresentar prova e se defender.","Igualdade entre os lados: o juiz trata autor e r\xe9u com as mesmas oportunidades, sem favorecer um deles.","Decis\xe3o precisa de motivo: o juiz explica por que decidiu, para a parte entender e poder recorrer.","Se o processo fere a Constitui\xe7\xe3o: a decis\xe3o pode ser anulada e o ato refeito do jeito certo."],x.s)
C.c6f=w(["Art. 1\xba. O processo civil ser\xe1 ordenado, disciplinado e interpretado conforme os valores e as normas fundamentais estabelecidos na Constitui\xe7\xe3o da Rep\xfablica Federativa do Brasil, observando-se as disposi\xe7\xf5es deste C\xf3digo."],x.s)
C.cdI=w(["valores e normas fundamentais: as garantias grandes da Constitui\xe7\xe3o, como igualdade, defesa e devido processo legal.","devido processo legal: ningu\xe9m perde direito sem um processo justo, com chance de se defender.","contradit\xf3rio: o direito de saber o que o outro lado disse e responder antes da decis\xe3o.","ampla defesa: poder usar os meios legais para se defender, com advogado, provas e recursos."],x.s)
C.cQc=w(["Constitui\xe7\xe3o primeiro","ser ouvido","se defender","igualdade"],x.s)
C.cvX=w(["A Constitui\xe7\xe3o fixa as garantias","O CPC organiza o caminho do processo","Cada regra \xe9 lida conforme a Constitui\xe7\xe3o","Ato que fere a garantia pode ser anulado"],x.s)
C.cge=w(["Pe\xe7a","Papel"],x.s)
C.cml=w(["Constitui\xe7\xe3o","Fixa os direitos e mede o processo"],x.s)
C.crh=w(["CPC","Organiza prazos, audi\xeancia e provas"],x.s)
C.cjO=w(["Juiz","Aplica os dois juntos, ouvindo os lados"],x.s)
C.c3M=w([C.cml,C.crh,C.cjO],x.E)
C.cYa=new A.a1(C.bZ,["A r\xe9gua e o caminho",C.cge,C.c3M],x.M)
C.cL9=w(["A Constitui\xe7\xe3o mede o processo inteiro.","Regra do CPC se l\xea conforme ela."],x.s)
C.cWS=new A.a1(C.bI,["A r\xe9gua",C.cL9,"Constitui\xe7\xe3o primeiro, C\xf3digo depois."],x.M)
C.c0z=w(["Ser ouvido e se defender.","Igualdade de oportunidades entre os lados."],x.s)
C.cX0=new A.a1(C.bI,["Direitos no caminho",C.c0z,"Ningu\xe9m \xe9 calado no processo."],x.M)
C.cd5=w(["Ato contr\xe1rio \xe0 Constitui\xe7\xe3o pode cair.","A decis\xe3o pode ser anulada e refeita."],x.s)
C.cXh=new A.a1(C.bI,["Se ferir",C.cd5,"Processo injusto n\xe3o se sustenta."],x.M)
C.cOU=w([C.cWS,C.cX0,C.cXh],x.J)
C.d_r=new A.a1(C.GQ,["Entenda o art. 1: a Constitui\xe7\xe3o manda no processo","Ordenar, disciplinar e interpretar o processo civil sempre passa pelos valores e pelas normas fundamentais da Constitui\xe7\xe3o.",C.c4R,C.c6f,y.d,C.cdI,C.cQc,C.cvX,C.cYa,C.cOU],x.M)
C.cc3=w(["ser ouvida","mostrar os comprovantes","igualdade entre os lados"],x.s)
C.c2E=w(["O fornecedor cobra a d\xedvida na Justi\xe7a","Na audi\xeancia, L\xfacia \xe9 cortada toda vez que tenta falar","A garantia de ser ouvida \xe9 ferida","L\xfacia recorre e o ato pode ser anulado e refeito"],x.s)
C.cdj=w(["Lado","Direito"],x.s)
C.c56=w(["Fornecedor","Ser ouvido e apresentar a cobran\xe7a"],x.s)
C.cj9=w(["L\xfacia","Ser ouvida e mostrar os comprovantes"],x.s)
C.c7p=w(["Juiz","Ouvir os dois com igualdade"],x.s)
C.cJc=w([C.c56,C.cj9,C.c7p],x.E)
C.cYF=new A.a1(C.bZ,["Na audi\xeancia da L\xfacia",C.cdj,C.cJc],x.M)
C.cZx=new A.a1(C.GS,["L\xfacia quer ser ouvida na sua causa","L\xfacia tem uma lojinha e foi processada por um fornecedor que cobra uma d\xedvida que ela diz j\xe1 ter pago. Na audi\xeancia, o juiz ouve o fornecedor com calma, mas corta L\xfacia toda vez que ela tenta mostrar os comprovantes de pagamento e encerra sem deixar ela falar. Isso fere o art. 1: o processo precisa respeitar a Constitui\xe7\xe3o, que garante a L\xfacia ser ouvida, se defender e ser tratada com igualdade. L\xfacia pode recorrer mostrando que foi calada, e a decis\xe3o tomada sem ouvir o lado dela pode ser anulada para o ato ser refeito ouvindo os dois lados.",C.cc3,C.c2E,C.cYF],x.M)
C.cqw=w(["Pergunta: o CPC manda sozinho, sem olhar a Constitui\xe7\xe3o? Resposta: n\xe3o. Ele \xe9 ordenado, disciplinado e interpretado conforme a Constitui\xe7\xe3o.","Pergunta: o juiz pode decidir sem ouvir um dos lados para andar mais r\xe1pido? Resposta: n\xe3o. Ser ouvido e se defender \xe9 garantia constitucional.","Pergunta: igualdade no processo \xe9 tratar os dois lados sempre id\xeantico? Resposta: \xe9 dar oportunidades iguais, corrigindo desigualdade real quando a lei manda.","Pergunta: decis\xe3o sem motivo vale se o juiz tiver certeza? Resposta: n\xe3o. A decis\xe3o precisa ser fundamentada para a parte entender e recorrer.","Pergunta: ato do processo que fere a Constitui\xe7\xe3o fica valendo? Resposta: pode ser anulado, porque a Constitui\xe7\xe3o \xe9 a lei maior."],x.s)
C.d_X=new A.a1(C.dZ,["O processo segue a Constitui\xe7\xe3o, do come\xe7o ao fim","O C\xf3digo de Processo Civil n\xe3o manda sozinho. Ele \xe9 lido e aplicado conforme a Constitui\xe7\xe3o, respeitando direitos como ser ouvido, se defender e ser tratado com igualdade.","Se uma regra do processo for aplicada de um jeito que cala uma das partes, impede a defesa ou trata os dois lados de forma desigual sem motivo, esse jeito est\xe1 errado. A Constitui\xe7\xe3o \xe9 a r\xe9gua que mede o processo inteiro.",C.d_r,C.cZx,C.cqw,"metodo_leigo_piloto_cpc_art1_mason_2026_12_20"],x.M)
C.c55=w(["Art. 12. Os ju\xedzes e os tribunais atender\xe3o, preferencialmente, \xe0 ordem cronol\xf3gica de conclus\xe3o para proferir senten\xe7a ou ac\xf3rd\xe3o.","\xa7 1\xba A lista de processos aptos a julgamento dever\xe1 estar permanentemente \xe0 disposi\xe7\xe3o para consulta p\xfablica em cart\xf3rio e na rede mundial de computadores.","\xa7 2\xba Est\xe3o exclu\xeddos da regra do caput :","I - as senten\xe7as proferidas em audi\xeancia, homologat\xf3rias de acordo ou de improced\xeancia liminar do pedido;","II - o julgamento de processos em bloco para aplica\xe7\xe3o de tese jur\xeddica firmada em julgamento de casos repetitivos;","III - o julgamento de recursos repetitivos ou de incidente de resolu\xe7\xe3o de demandas repetitivas;","IV - as decis\xf5es proferidas com base nos arts. 485 e 932;","V - o julgamento de embargos de declara\xe7\xe3o;","VI - o julgamento de agravo interno;","VII - as prefer\xeancias legais e as metas estabelecidas pelo Conselho Nacional de Justi\xe7a;","VIII - os processos criminais, nos \xf3rg\xe3os jurisdicionais que tenham compet\xeancia penal;","IX - a causa que exija urg\xeancia no julgamento, assim reconhecida por decis\xe3o fundamentada.","\xa7 3\xba Ap\xf3s elabora\xe7\xe3o de lista pr\xf3pria, respeitar-se-\xe1 a ordem cronol\xf3gica das conclus\xf5es entre as prefer\xeancias legais.","\xa7 4\xba Ap\xf3s a inclus\xe3o do processo na lista de que trata o \xa7 1\xba, o requerimento formulado pela parte n\xe3o altera a ordem cronol\xf3gica para a decis\xe3o, exceto quando implicar a reabertura da instru\xe7\xe3o ou a convers\xe3o do julgamento em dilig\xeancia.","\xa7 5\xba Decidido o requerimento previsto no \xa7 4\xba, o processo retornar\xe1 \xe0 mesma posi\xe7\xe3o em que anteriormente se encontrava na lista.","\xa7 6\xba Ocupar\xe1 o primeiro lugar na lista prevista no \xa7 1\xba ou, conforme o caso, no \xa7 3\xba, o processo que:","I - tiver sua senten\xe7a ou ac\xf3rd\xe3o anulado, salvo quando houver necessidade de realiza\xe7\xe3o de dilig\xeancia ou de complementa\xe7\xe3o da instru\xe7\xe3o;","II - se enquadrar na hip\xf3tese do art. 1.040, inciso II."],x.s)
C.cHB=w(["A fila \xe9 pela conclus\xe3o: ju\xedzes e tribunais atendem preferencialmente \xe0 ordem cronol\xf3gica em que os processos ficaram prontos para senten\xe7a ou ac\xf3rd\xe3o, e a lista dos aptos a julgamento fica permanentemente dispon\xedvel para consulta p\xfablica em cart\xf3rio e na rede mundial de computadores.","Nove exclus\xf5es podem passar na frente: senten\xe7as em audi\xeancia, homologat\xf3rias de acordo ou de improced\xeancia liminar do pedido; julgamento em bloco para aplicar tese de casos repetitivos; recursos repetitivos e incidente de resolu\xe7\xe3o de demandas repetitivas; decis\xf5es dos arts. 485 e 932; embargos de declara\xe7\xe3o; agravo interno; prefer\xeancias legais e metas do Conselho Nacional de Justi\xe7a; processos criminais nos \xf3rg\xe3os com compet\xeancia penal; e causa urgente assim reconhecida por decis\xe3o fundamentada.","Prefer\xeancia legal tem fila pr\xf3pria: depois de elaborada a lista pr\xf3pria das prefer\xeancias, respeita-se a ordem cronol\xf3gica das conclus\xf5es tamb\xe9m entre elas, para um preferencial n\xe3o furar o outro sem crit\xe9rio.","Pedido novo n\xe3o compra lugar: depois que o processo entra na lista, requerimento da parte n\xe3o altera a ordem cronol\xf3gica, exceto quando implicar reabertura da instru\xe7\xe3o ou convers\xe3o do julgamento em dilig\xeancia.","Quem sai para dilig\xeancia volta ao mesmo lugar: decidido o requerimento que reabriu a instru\xe7\xe3o ou converteu o julgamento em dilig\xeancia, o processo retorna \xe0 mesma posi\xe7\xe3o que ocupava antes na lista.","Primeiro lugar em dois casos: ocupa o primeiro lugar da lista o processo com senten\xe7a ou ac\xf3rd\xe3o anulado, salvo se precisar de dilig\xeancia ou complementa\xe7\xe3o da instru\xe7\xe3o, e tamb\xe9m o processo enquadrado no art. 1.040, inciso II, o reexame pelo tribunal de origem depois da tese firmada em recurso repetitivo."],x.s)
C.cvF=w(["Ordem cronol\xf3gica de conclus\xe3o para senten\xe7a ou ac\xf3rd\xe3o.","Lista p\xfablica em cart\xf3rio e na internet."],x.s)
C.cXu=new A.a1(C.eI,[C.cvF,"Quem ficou pronto primeiro, julga primeiro.","A fila"],x.M)
C.cy2=w(["Acordo homologado, improced\xeancia liminar e senten\xe7a em audi\xeancia.","Repetitivos, embargos de declara\xe7\xe3o e agravo interno.","Prefer\xeancias legais, metas do CNJ, criminais e urg\xeancia fundamentada."],x.s)
C.cXA=new A.a1(C.eI,[C.cy2,"S\xf3 as exclus\xf5es escritas furam a fila.","Quem passa na frente"],x.M)
C.cEj=w(["Pedido novo n\xe3o muda a posi\xe7\xe3o, salvo reabertura da instru\xe7\xe3o ou dilig\xeancia.","Depois da dilig\xeancia, volta \xe0 mesma posi\xe7\xe3o.","Senten\xe7a anulada e hip\xf3tese do art. 1.040, inciso II, v\xe3o ao primeiro lugar."],x.s)
C.cXO=new A.a1(C.eI,[C.cEj,"Ningu\xe9m perde o lugar por pedir.","Lugar protegido"],x.M)
C.clu=w([C.cXu,C.cXA,C.cXO],x.J)
C.cGU=w(["conclus\xe3o: o momento em que o processo, j\xe1 pronto, chega ao juiz ou relator para senten\xe7a ou ac\xf3rd\xe3o. \xc9 dessa data que a fila conta.","ordem cronol\xf3gica: julgar na sequ\xeancia do tempo, quem ficou pronto primeiro \xe9 decidido primeiro, de prefer\xeancia.","lista de processos aptos a julgamento: a fila p\xfablica dos processos prontos para decis\xe3o, consult\xe1vel em cart\xf3rio e na internet.","prefer\xeancias legais: prioridades que a lei d\xe1 a certas pessoas ou causas, organizadas em lista pr\xf3pria com ordem cronol\xf3gica entre elas.","convers\xe3o do julgamento em dilig\xeancia: pausa no julgamento para colher uma prova ou esclarecer um ponto antes de decidir.","casos repetitivos: muitos processos iguais sobre a mesma quest\xe3o, julgados com uma tese \xfanica que depois \xe9 aplicada em bloco."],x.s)
C.cwJ=w(["ordem cronol\xf3gica de conclus\xe3o","lista p\xfablica","exclus\xf5es escritas na lei"],x.s)
C.cyn=w(["O processo fica concluso para senten\xe7a","Entra na lista p\xfablica de julgamento","Exclus\xf5es da lei podem passar na frente","Senten\xe7a sai na ordem da fila"],x.s)
C.caK=w(["Situa\xe7\xe3o","Lugar"],x.s)
C.c0n=w(["Processo concluso","Na ordem cronol\xf3gica da lista"],x.s)
C.cNl=w(["Acordo, urg\xeancia e prefer\xeancias","Exclu\xeddos da fila comum"],x.s)
C.c7e=w(["Senten\xe7a anulada","Primeiro lugar da lista"],x.s)
C.c6O=w([C.c0n,C.cNl,C.c7e],x.E)
C.cYb=new A.a1(C.bZ,["A fila da senten\xe7a",C.caK,C.c6O],x.M)
C.cUU=new A.a1(C.GR,[y.d,C.c55,C.cHB,C.clu,"Ordem cronol\xf3gica de conclus\xe3o para senten\xe7a ou ac\xf3rd\xe3o, com lista p\xfablica, exclus\xf5es expressas, prefer\xeancias em lista pr\xf3pria e retorno ao primeiro lugar nas hip\xf3teses previstas.",C.cGU,"Entenda o art. 12: fila p\xfablica para sentenciar",C.cwJ,C.cyn,C.cYb],x.M)
C.c3m=w(["lista consultada pela internet","dilig\xeancia sem perder o lugar","senten\xe7a anulada volta ao topo"],x.s)
C.c3a=w(["O processo de Carlos fica concluso","Ele acompanha a lista p\xfablica","A dilig\xeancia pausa e ele volta \xe0 mesma posi\xe7\xe3o","Anulada a senten\xe7a, ele vai ao primeiro lugar"],x.s)
C.cDQ=w(["Momento","Posi\xe7\xe3o"],x.s)
C.c5U=w(["Conclus\xe3o para senten\xe7a","Entra na lista p\xfablica"],x.s)
C.c9c=w(["Pedido de pressa","N\xe3o muda o lugar"],x.s)
C.cAf=w(["Senten\xe7a anulada","Primeiro lugar para nova decis\xe3o"],x.s)
C.cvI=w([C.c5U,C.c9c,C.cAf],x.E)
C.cYv=new A.a1(C.bZ,["Na fila do Carlos",C.cDQ,C.cvI],x.M)
C.cV5=new A.a1(C.eH,["Carlos processou a construtora que atrasou a entrega do apartamento dele e, depois da audi\xeancia e das provas, o processo ficou concluso para senten\xe7a, entrando na lista p\xfablica que ele passou a consultar pela internet. Carlos viu outros casos serem decididos antes do dele sem que isso fosse furo de fila: uma vizinha fechou acordo em audi\xeancia e teve a senten\xe7a homologat\xf3ria na hora, um pedido sem fundamento foi julgado improcedente liminarmente, dezenas de processos iguais sobre a mesma taxa foram decididos em bloco com a tese dos casos repetitivos, um recurso repetitivo e um incidente de resolu\xe7\xe3o de demandas repetitivas foram julgados pelo tribunal, decis\xf5es de extin\xe7\xe3o e decis\xf5es do relator sa\xedram pelos arts. 485 e 932, embargos de declara\xe7\xe3o e um agravo interno foram resolvidos fora da fila, uma idosa com prefer\xeancia legal e uma meta do Conselho Nacional de Justi\xe7a avan\xe7aram, um processo criminal da mesma vara com compet\xeancia penal foi julgado antes e um caso de urg\xeancia, reconhecida em decis\xe3o fundamentada, passou na frente. Entre os preferenciais, Carlos percebeu que tamb\xe9m havia ordem: a lista pr\xf3pria respeitava a cronologia das conclus\xf5es. Ele apresentou um requerimento pedindo pressa e o lugar dele n\xe3o mudou, porque pedido da parte n\xe3o altera a ordem. Quando o juiz converteu o julgamento em dilig\xeancia para ouvir uma testemunha que faltava, o processo saiu da fila por um tempo e, decidida a dilig\xeancia, voltou exatamente \xe0 mesma posi\xe7\xe3o. No fim, a senten\xe7a saiu, a construtora recorreu e o tribunal anulou a decis\xe3o por falta de fundamenta\xe7\xe3o: sem necessidade de nova prova, o processo de Carlos ocupou o primeiro lugar da lista para a nova senten\xe7a, do mesmo jeito que aconteceria com um caso enquadrado no art. 1.040, inciso II, voltando para reexame depois de tese firmada em recurso repetitivo.","Carlos acompanha o lugar dele na lista",C.c3m,C.c3a,C.cYv],x.M)
C.cdG=w(["Pergunta: a ordem cronol\xf3gica \xe9 absoluta, sem nenhuma exce\xe7\xe3o? Resposta: n\xe3o. Ela \xe9 preferencial e o \xa7 2\xba exclui nove grupos, como acordo homologado, embargos de declara\xe7\xe3o, prefer\xeancias legais e urg\xeancia fundamentada.","Pergunta: a fila conta da data em que a a\xe7\xe3o foi protocolada? Resposta: n\xe3o. Conta da conclus\xe3o, quando o processo ficou pronto para senten\xe7a ou ac\xf3rd\xe3o nas m\xe3os do juiz ou do relator.","Pergunta: apresentar um requerimento pedindo pressa faz o processo andar na lista? Resposta: n\xe3o. Depois da inclus\xe3o na lista, o requerimento n\xe3o altera a ordem, exceto se implicar reabertura da instru\xe7\xe3o ou convers\xe3o do julgamento em dilig\xeancia, e nesse caso o processo depois retorna \xe0 mesma posi\xe7\xe3o.","Pergunta: quem tem prefer\xeancia legal fura at\xe9 os outros preferenciais mais antigos? Resposta: n\xe3o. Elaborada a lista pr\xf3pria, respeita-se a ordem cronol\xf3gica das conclus\xf5es entre as prefer\xeancias legais.","Pergunta: senten\xe7a anulada volta para o fim da fila? Resposta: n\xe3o. O processo ocupa o primeiro lugar da lista, salvo se houver necessidade de dilig\xeancia ou complementa\xe7\xe3o da instru\xe7\xe3o. O mesmo primeiro lugar vale para a hip\xf3tese do art. 1.040, inciso II."],x.s)
C.d_Y=new A.a1(C.dZ,["Senten\xe7a na ordem da fila, sem furar sem motivo","Ju\xedzes e tribunais devem sentenciar e julgar seguindo, de prefer\xeancia, a ordem cronol\xf3gica em que os processos ficaram prontos para decis\xe3o. A lista de espera \xe9 p\xfablica, e s\xf3 os casos que a pr\xf3pria regra exclui podem passar na frente.","A fila conta da conclus\xe3o, o momento em que o processo chega pronto \xe0s m\xe3os do juiz ou do relator para senten\xe7a ou ac\xf3rd\xe3o. Quem concluiu primeiro, em regra, \xe9 julgado primeiro, e qualquer pessoa pode consultar a lista no cart\xf3rio e na internet. As exclus\xf5es cobrem decis\xf5es que nascem prontas ou urgentes, como acordo homologado, embargos de declara\xe7\xe3o, prefer\xeancias legais, metas do Conselho Nacional de Justi\xe7a e urg\xeancia reconhecida em decis\xe3o fundamentada. Pedido novo da parte n\xe3o muda o lugar na fila, salvo se reabrir a instru\xe7\xe3o ou virar dilig\xeancia, e processo com senten\xe7a anulada ou na hip\xf3tese do art. 1.040, inciso II, volta para o primeiro lugar.",C.cUU,C.cV5,C.cdG,"metodo_leigo_cpc_lote_009_012_2026_12_20"],x.M)
C.c5k=w(["Art. 11. Todos os julgamentos dos \xf3rg\xe3os do Poder Judici\xe1rio ser\xe3o p\xfablicos, e fundamentadas todas as decis\xf5es, sob pena de nulidade.","Par\xe1grafo \xfanico. Nos casos de segredo de justi\xe7a, pode ser autorizada a presen\xe7a somente das partes, de seus advogados, de defensores p\xfablicos ou do Minist\xe9rio P\xfablico."],x.s)
C.c2G=w(["Julgamento p\xfablico \xe9 a regra: qualquer pessoa pode entrar na sala, assistir \xe0 sess\xe3o e acompanhar o que os julgadores decidem.","Publicidade protege todo mundo: com a porta aberta, a sociedade fiscaliza a Justi\xe7a e as partes sabem que nada foi combinado escondido.","Toda decis\xe3o tem fundamento: o juiz escreve os motivos de fato e de direito que levaram \xe0quele resultado, enfrentando os argumentos capazes de mudar a conclus\xe3o.","Sem fundamento, a decis\xe3o \xe9 nula: a falta de explica\xe7\xe3o n\xe3o \xe9 detalhe de estilo, \xe9 defeito grave que derruba a decis\xe3o.","Segredo de justi\xe7a fecha a porta: nos casos que a lei protege, como muitos de fam\xedlia e de intimidade, pode ser autorizada s\xf3 a presen\xe7a das partes, dos advogados, dos defensores p\xfablicos e do Minist\xe9rio P\xfablico.","Segredo n\xe3o dispensa fundamento: mesmo com a sala fechada, a decis\xe3o continua precisando explicar os motivos para quem tem acesso ao processo."],x.s)
C.cx2=w(["Qualquer pessoa assiste ao julgamento.","A sociedade fiscaliza a Justi\xe7a trabalhando."],x.s)
C.cXE=new A.a1(C.eI,[C.cx2,"Justi\xe7a escondida n\xe3o \xe9 a regra.","Porta aberta"],x.M)
C.cr6=w(["Toda decis\xe3o explica o porqu\xea.","Sem fundamento, a decis\xe3o \xe9 nula."],x.s)
C.cXI=new A.a1(C.eI,[C.cr6,"Decidir sem explicar n\xe3o vale.","Motivo escrito"],x.M)
C.cd3=w(["S\xf3 partes, advogados, defensores p\xfablicos e Minist\xe9rio P\xfablico podem estar presentes.","O fundamento continua obrigat\xf3rio."],x.s)
C.cXy=new A.a1(C.eI,[C.cd3,"Fecha a porta, n\xe3o apaga o motivo.","Segredo de justi\xe7a"],x.M)
C.csH=w([C.cXE,C.cXI,C.cXy],x.J)
C.caa=w(["julgamento p\xfablico: sess\xe3o aberta, que qualquer pessoa pode assistir e acompanhar.","decis\xe3o fundamentada: decis\xe3o que escreve os motivos de fato e de direito do resultado.","nulidade: defeito grave que faz a decis\xe3o cair e precisar ser refeita.","segredo de justi\xe7a: prote\xe7\xe3o que restringe o acesso ao processo e \xe0 sala de julgamento nos casos previstos em lei.","\xf3rg\xe3os do Poder Judici\xe1rio: ju\xedzes, tribunais e demais \xf3rg\xe3os que julgam causas."],x.s)
C.c0o=w(["julgamento p\xfablico","decis\xe3o fundamentada","sem fundamento \xe9 nula"],x.s)
C.czk=w(["A sess\xe3o acontece de porta aberta","Advogados e partes s\xe3o ouvidos","O juiz decide escrevendo os motivos","Quem perde entende e pode recorrer"],x.s)
C.chE=w(["Regra","Efeito"],x.s)
C.cpc=w(["Publicidade","Qualquer pessoa assiste ao julgamento"],x.s)
C.cfn=w(["Fundamenta\xe7\xe3o","Motivos de fato e de direito escritos"],x.s)
C.c7T=w(["Segredo de justi\xe7a","Sala restrita, fundamento continua"],x.s)
C.c8h=w([C.cpc,C.cfn,C.c7T],x.E)
C.cYL=new A.a1(C.bZ,["Porta e motivo",C.chE,C.c8h],x.M)
C.cUW=new A.a1(C.GR,[y.d,C.c5k,C.c2G,C.csH,"Julgamentos p\xfablicos e decis\xf5es fundamentadas, sob pena de nulidade, com presen\xe7a restrita apenas nos casos de segredo de justi\xe7a.",C.caa,"Entenda o art. 11: porta aberta e motivo escrito",C.c0o,C.czk,C.cYL],x.M)
C.cLf=w(["porta aberta no f\xf3rum","motivos escritos na senten\xe7a","guarda em segredo de justi\xe7a"],x.s)
C.c_c=w(["Fernanda entra e assiste ao julgamento","A ju\xedza explica provas, laudo e lei","Quem perdeu l\xea os motivos e recorre","Na guarda da prima, a sala fecha e o fundamento fica"],x.s)
C.cpo=w(["Caso","Como foi"],x.s)
C.cB3=w(["Indeniza\xe7\xe3o","P\xfablico, com Fernanda na plateia"],x.s)
C.ccv=w(["Guarda dos filhos","Segredo, s\xf3 pessoas autorizadas"],x.s)
C.cng=w(["As duas decis\xf5es","Fundamentadas, sob pena de nulidade"],x.s)
C.cRd=w([C.cB3,C.ccv,C.cng],x.E)
C.cYj=new A.a1(C.bZ,["Nos dois julgamentos",C.cpo,C.cRd],x.M)
C.cVj=new A.a1(C.eH,["Fernanda \xe9 estudante de Direito e foi assistir, como qualquer pessoa do p\xfablico, ao julgamento de uma a\xe7\xe3o de indeniza\xe7\xe3o no f\xf3rum da cidade dela. A porta da sala estava aberta, ela sentou nos bancos do fundo e acompanhou os advogados falando e a ju\xedza decidindo. Na senten\xe7a, a ju\xedza n\xe3o escreveu s\xf3 o resultado: explicou quais provas convenceram, por que um laudo valeu mais que o outro e qual lei sustentava a condena\xe7\xe3o, de modo que quem perdeu entendeu os motivos e p\xf4de recorrer apontando onde discordava. Meses depois, Fernanda acompanhou a prima num processo de guarda dos filhos que tramitava em segredo de justi\xe7a. Dessa vez, a porta ficou fechada para o p\xfablico e s\xf3 entraram as partes, os advogados e o promotor de justi\xe7a, para proteger a intimidade das crian\xe7as. Mesmo assim, a decis\xe3o sobre a guarda veio escrita com todos os motivos, porque segredo fecha a sala, mas n\xe3o dispensa o fundamento. Se a ju\xedza tivesse decidido qualquer um dos dois casos sem explicar o porqu\xea, a decis\xe3o seria nula.","Fernanda assiste ao julgamento e l\xea os motivos",C.cLf,C.c_c,C.cYj],x.M)
C.ceW=w(["Pergunta: julgamento p\xfablico quer dizer que todo processo pode ser exposto sem limite? Resposta: n\xe3o. Nos casos de segredo de justi\xe7a, a presen\xe7a pode ficar restrita \xe0s partes, advogados, defensores p\xfablicos e Minist\xe9rio P\xfablico.","Pergunta: decis\xe3o sem fundamento vale se o resultado estiver certo? Resposta: n\xe3o. Todas as decis\xf5es devem ser fundamentadas, sob pena de nulidade, mesmo quando o julgador tem certeza do resultado.","Pergunta: no segredo de justi\xe7a, o juiz pode decidir sem explicar os motivos? Resposta: n\xe3o. O segredo restringe quem assiste e quem acessa, mas a fundamenta\xe7\xe3o continua obrigat\xf3ria.","Pergunta: quem pode estar presente num julgamento em segredo de justi\xe7a? Resposta: somente as partes, seus advogados, defensores p\xfablicos ou o Minist\xe9rio P\xfablico, quando autorizada essa presen\xe7a restrita.","Pergunta: fundamentar \xe9 repetir o texto da lei na decis\xe3o? Resposta: n\xe3o. \xc9 explicar os motivos do caso concreto, ligando os fatos e as provas \xe0 conclus\xe3o, enfrentando os argumentos importantes das partes."],x.s)
C.d_Z=new A.a1(C.dZ,["Julgamento \xe0s claras e decis\xe3o explicada","Todo julgamento do Poder Judici\xe1rio \xe9 p\xfablico e toda decis\xe3o precisa ser fundamentada, com os motivos escritos. Decis\xe3o sem fundamento \xe9 nula. S\xf3 nos casos de segredo de justi\xe7a a presen\xe7a na sala pode ficar restrita \xe0s pessoas autorizadas.","Publicidade quer dizer que qualquer pessoa pode assistir ao julgamento e saber o que foi decidido, para a Justi\xe7a n\xe3o trabalhar escondida. Fundamenta\xe7\xe3o quer dizer que o juiz explica por que decidiu daquele jeito, enfrentando os argumentos importantes das partes. No segredo de justi\xe7a, como em muitos casos de fam\xedlia, a porta fecha para o p\xfablico, mas a decis\xe3o continua precisando de fundamento do mesmo jeito.",C.cUW,C.cVj,C.ceW,"metodo_leigo_cpc_lote_009_012_2026_12_20"],x.M)
C.cH3=w(["Art. 9\xba. N\xe3o se proferir\xe1 decis\xe3o contra uma das partes sem que ela seja previamente ouvida.","Par\xe1grafo \xfanico. O disposto no caput n\xe3o se aplica:","I - \xe0 tutela provis\xf3ria de urg\xeancia;","II - \xe0s hip\xf3teses de tutela da evid\xeancia previstas no art. 311, incisos II e III;","III - \xe0 decis\xe3o prevista no art. 701."],x.s)
C.c9Q=w(["A regra \xe9 ouvir antes: se a decis\xe3o vai prejudicar uma das partes, ela precisa ter sido chamada a falar antes de a decis\xe3o sair.","Oitiva de verdade, n\xe3o de faz de conta: a pessoa precisa saber do que est\xe1 sendo acusada ou cobrada e ter prazo e meio para responder e apresentar prova.","Primeira exce\xe7\xe3o, a urg\xeancia: na tutela provis\xf3ria de urg\xeancia, quando esperar pode causar dano grave ou fazer o direito desaparecer, o juiz pode decidir na hora e ouvir a outra parte logo depois.","Segunda exce\xe7\xe3o, a evid\xeancia dos incisos II e III do art. 311: cabe decidir antes quando fica caracterizado abuso do direito de defesa ou prop\xf3sito de enrolar, e tamb\xe9m no pedido de devolu\xe7\xe3o de bem fundado em prova documental de contrato de dep\xf3sito, com ordem de entrega do objeto guardado sob pena de multa.","Terceira exce\xe7\xe3o, a monit\xf3ria do art. 701: havendo prova escrita sem for\xe7a de t\xedtulo executivo, o juiz expede de in\xedcio o mandado de pagamento, de entrega de coisa ou de cumprimento de obriga\xe7\xe3o de fazer ou n\xe3o fazer, e o r\xe9u se defende depois, por embargos.","Fora dessas tr\xeas, n\xe3o tem atalho: decis\xe3o contra quem nunca foi ouvido fere o contradit\xf3rio e pode ser anulada, para o ato ser refeito com a oitiva que faltou."],x.s)
C.cAQ=w(["Decis\xe3o contra uma parte s\xf3 depois de ouvi-la.","Ela conhece o pedido e pode responder e provar."],x.s)
C.cXz=new A.a1(C.eI,[C.cAQ,"Primeiro ouve, depois decide.","A regra"],x.M)
C.cgZ=w(["Urg\xeancia que n\xe3o pode esperar a resposta.","Evid\xeancia dos incisos II e III do art. 311.","Mandado inicial da monit\xf3ria, do art. 701."],x.s)
C.cXC=new A.a1(C.eI,[C.cgZ,"Exce\xe7\xe3o fechada, n\xe3o \xe9 carta branca.","As tr\xeas exce\xe7\xf5es"],x.M)
C.cnC=w(["A parte atingida \xe9 ouvida logo em seguida.","Na monit\xf3ria, a defesa vem por embargos."],x.s)
C.cXx=new A.a1(C.eI,[C.cnC,"A oitiva atrasa na exce\xe7\xe3o, n\xe3o desaparece.","Depois da exce\xe7\xe3o"],x.M)
C.cdS=w([C.cXz,C.cXC,C.cXx],x.J)
C.ckn=w(["previamente ouvida: chamada a se manifestar antes da decis\xe3o, com chance real de responder e provar.","contradit\xf3rio pr\xe9vio: saber o que o outro lado pediu e poder responder antes de o juiz decidir contra voc\xea.","tutela provis\xf3ria de urg\xeancia: decis\xe3o r\xe1pida e tempor\xe1ria para evitar dano grave enquanto o processo n\xe3o termina.","tutela da evid\xeancia: decis\xe3o antecipada quando o direito de quem pede aparece muito claro nas provas, nas hip\xf3teses que a lei lista.","a\xe7\xe3o monit\xf3ria: cobran\xe7a ou pedido de entrega com prova escrita sem for\xe7a de t\xedtulo executivo, que come\xe7a com um mandado do juiz e admite defesa por embargos."],x.s)
C.c5Z=w(["ouvir antes de decidir contra","tr\xeas exce\xe7\xf5es fechadas","oitiva depois, n\xe3o some"],x.s)
C.c5I=w(["Pedido contra uma das partes chega","A regra manda ouvir essa parte antes","Na exce\xe7\xe3o, decide e ouve logo depois","Fora das tr\xeas, decis\xe3o sem oitiva cai"],x.s)
C.cHK=w(["Situa\xe7\xe3o","Oitiva"],x.s)
C.cDE=w(["Caso comum","Antes da decis\xe3o contra"],x.s)
C.cvq=w(["Urg\xeancia e evid\xeancia dos incisos II e III","Depois da decis\xe3o r\xe1pida"],x.s)
C.cnB=w(["Monit\xf3ria do art. 701","Defesa por embargos"],x.s)
C.c6n=w([C.cDE,C.cvq,C.cnB],x.E)
C.cYt=new A.a1(C.bZ,["Regra e exce\xe7\xf5es",C.cHK,C.c6n],x.M)
C.cUT=new A.a1(C.GR,[y.d,C.cH3,C.c9Q,C.cdS,"Decis\xe3o contra uma das partes exige oitiva pr\xe9via dela, salvo tutela provis\xf3ria de urg\xeancia, tutela da evid\xeancia dos incisos II e III do art. 311 e a decis\xe3o do art. 701.",C.ckn,"Entenda o art. 9: primeiro ouve, depois decide contra",C.c5Z,C.c5I,C.cYt],x.M)
C.cNf=w(["comprovantes de Pix","cirurgia urgente da m\xe3e","cheque prescrito de R$ 6.400"],x.s)
C.cKs=w(["O fornecedor cobra R$ 18.700 e pede bloqueio","Camila \xe9 citada e mostra os Pix pagos","S\xf3 faltam R$ 2.300 da entrega com defeito","Na urg\xeancia da m\xe3e, a decis\xe3o sai no mesmo dia"],x.s)
C.cFq=w(["Caso","Ordem da oitiva"],x.s)
C.cDq=w(["Cobran\xe7a da farinha","Camila ouvida antes do bloqueio"],x.s)
C.cyH=w(["Cirurgia negada pelo plano","Urg\xeancia decidida e plano ouvido depois"],x.s)
C.cB2=w(["Cheque na monit\xf3ria","Mandado inicial e defesa por embargos"],x.s)
C.c2w=w([C.cDq,C.cyH,C.cB2],x.E)
C.cYT=new A.a1(C.bZ,["Na semana da Camila",C.cFq,C.c2w],x.M)
C.cVm=new A.a1(C.eH,["Camila tem uma padaria de bairro e foi processada pelo fornecedor de farinha, que cobrou R$ 18.700 e pediu o bloqueio imediato da conta da padaria, dizendo que ela nunca pagou nenhuma entrega. Camila tinha pago quase tudo por Pix e guardava os comprovantes. O juiz n\xe3o bloqueou nada de surpresa: mandou citar Camila, ela apresentou os comprovantes e mostrou que s\xf3 faltavam R$ 2.300 de uma entrega com defeito, e a decis\xe3o saiu depois de ouvir os dois lados. Na mesma semana, a m\xe3e de Camila precisou de uma cirurgia urgente negada pelo plano de sa\xfade, e a\xed o juiz concedeu a tutela de urg\xeancia no mesmo dia, antes de ouvir o plano, porque esperar a resposta colocaria a vida dela em risco, e o plano se manifestou logo depois. Camila tamb\xe9m viu o contr\xe1rio acontecer com o irm\xe3o, que guardava o carro de um amigo por contrato de dep\xf3sito e se recusava a devolver: com o contrato assinado nas m\xe3os do dono, o juiz ordenou a entrega do carro em tutela da evid\xeancia, sem ouvir o irm\xe3o antes, sob pena de multa. E quando Camila cobrou de um cliente um cheque prescrito de R$ 6.400 pela a\xe7\xe3o monit\xf3ria, o juiz expediu de in\xedcio o mandado de pagamento, e o cliente, citado, p\xf4de se defender por embargos. Fora dessas situa\xe7\xf5es, ningu\xe9m foi condenado sem antes falar.","Camila mostra os recibos antes de qualquer bloqueio",C.cNf,C.cKs,C.cYT],x.M)
C.c9u=w(["Pergunta: o juiz pode decidir contra uma parte sem ouvi-la para o processo andar mais r\xe1pido? Resposta: n\xe3o. Rapidez n\xe3o \xe9 exce\xe7\xe3o. S\xf3 urg\xeancia, evid\xeancia dos incisos II e III do art. 311 e a decis\xe3o monit\xf3ria do art. 701 permitem decidir antes da oitiva.","Pergunta: toda tutela da evid\xeancia dispensa ouvir a outra parte antes? Resposta: n\xe3o. S\xf3 as hip\xf3teses dos incisos II e III do art. 311, abuso de defesa ou prop\xf3sito protelat\xf3rio e pedido de devolu\xe7\xe3o de bem com prova documental de dep\xf3sito. As demais hip\xf3teses do art. 311 exigem a oitiva pr\xe9via.","Pergunta: na urg\xeancia, a parte atingida nunca \xe9 ouvida? Resposta: \xe9 ouvida depois. A exce\xe7\xe3o s\xf3 muda a ordem, porque esperar colocaria o direito em risco. A defesa continua existindo e pode derrubar a medida.","Pergunta: na monit\xf3ria, o mandado inicial j\xe1 \xe9 condena\xe7\xe3o definitiva sem defesa? Resposta: n\xe3o. O r\xe9u \xe9 citado e pode embargar. Se embargar, o caso segue como processo comum e o juiz decide depois de ouvir os dois lados.","Pergunta: ouvir a parte \xe9 s\xf3 mandar uma intima\xe7\xe3o qualquer, mesmo sem prazo real para responder? Resposta: n\xe3o. A oitiva precisa ser pr\xe9via e efetiva, com conhecimento do pedido e oportunidade concreta de se manifestar e provar."],x.s)
C.d0_=new A.a1(C.dZ,["Ningu\xe9m perde sem antes poder falar","Antes de decidir contra uma pessoa, o juiz precisa dar a ela a chance de se manifestar. S\xf3 em tr\xeas situa\xe7\xf5es bem espec\xedficas a decis\xe3o pode sair antes dessa oitiva: urg\xeancia, certas hip\xf3teses de tutela da evid\xeancia e a ordem inicial da a\xe7\xe3o monit\xf3ria.","Ser ouvida antes n\xe3o \xe9 favor, \xe9 a regra que protege quem pode sair prejudicado da decis\xe3o. A pessoa precisa conhecer o pedido e ter oportunidade real de responder, juntar documento e mostrar a sua vers\xe3o. As exce\xe7\xf5es existem porque, em alguns casos, esperar a resposta faria o direito perder o sentido, ou porque a lei criou um caminho r\xe1pido em que a defesa vem logo depois, como nos embargos da monit\xf3ria.",C.cUT,C.cVm,C.c9u,"metodo_leigo_cpc_lote_009_012_2026_12_20"],x.M)
C.cxX=w(["Medida pedida por outro pa\xeds: localizar pessoa, obter informa\xe7\xe3o ou praticar ato de coopera\xe7\xe3o no Brasil.","Sem decis\xe3o judicial estrangeira direta: o pedido n\xe3o nasce de senten\xe7a ou decis\xe3o de juiz de fora.","Sem ju\xedzo de deliba\xe7\xe3o: n\xe3o h\xe1 decis\xe3o estrangeira para o Brasil examinar e homologar antes.","Aux\xedlio direto \xe9 o caminho: a autoridade brasileira coopera diretamente na medida pedida.","Com decis\xe3o estrangeira a homologar, muda a via: senten\xe7a de fora que precisa valer aqui segue homologa\xe7\xe3o, n\xe3o aux\xedlio direto.","A pergunta que decide a via: a medida decorre diretamente de decis\xe3o jurisdicional estrangeira submetida a deliba\xe7\xe3o? Se n\xe3o, aux\xedlio direto."],x.s)
C.cLD=w(["Art. 28. Cabe aux\xedlio direto quando a medida n\xe3o decorrer diretamente de decis\xe3o de autoridade jurisdicional estrangeira a ser submetida a ju\xedzo de deliba\xe7\xe3o no Brasil."],x.s)
C.cA9=w(["aux\xedlio direto: coopera\xe7\xe3o prestada diretamente, sem homologar decis\xe3o estrangeira.","deliba\xe7\xe3o: exame da decis\xe3o estrangeira para ela produzir efeitos no Brasil.","autoridade jurisdicional estrangeira: o juiz ou tribunal do outro pa\xeds.","medida: o ato concreto pedido na coopera\xe7\xe3o, como localizar pessoa ou obter informa\xe7\xe3o."],x.s)
C.cxm=w(["Medida de coopera\xe7\xe3o.","Ajuda pedida ao Brasil.","Ato concreto a praticar aqui."],x.s)
C.cWX=new A.a1(C.bI,["O pedido",C.cxm,"O pedido \xe9 de ajuda, n\xe3o de senten\xe7a."],x.M)
C.coN=w(["Sem decis\xe3o judicial estrangeira direta.","Sem senten\xe7a para homologar.","Sem ju\xedzo de deliba\xe7\xe3o."],x.s)
C.cWV=new A.a1(C.bI,["O que n\xe3o existe",C.coN,"Falta a pe\xe7a que exigiria homologa\xe7\xe3o."],x.M)
C.cdh=w(["Aux\xedlio direto cabe.","Autoridade brasileira ajuda.","Coopera\xe7\xe3o anda sem deliba\xe7\xe3o."],x.s)
C.cXo=new A.a1(C.bI,["O caminho",C.cdh,"Direto porque n\xe3o h\xe1 decis\xe3o a examinar."],x.M)
C.cRe=w([C.cWX,C.cWV,C.cXo],x.J)
C.c4Y=w(["aux\xedlio direto","sem decis\xe3o estrangeira","sem ju\xedzo de deliba\xe7\xe3o"],x.s)
C.c2P=w(["Um pa\xeds pede ajuda ao Brasil","A medida n\xe3o nasce de decis\xe3o judicial estrangeira","N\xe3o h\xe1 senten\xe7a para passar por deliba\xe7\xe3o","O Brasil coopera por aux\xedlio direto"],x.s)
C.c3o=w(["Situa\xe7\xe3o","Via"],x.s)
C.cjA=w(["Localizar testemunha no Brasil","Aux\xedlio direto"],x.s)
C.ciu=w(["Obter informa\xe7\xe3o sem senten\xe7a de fora","Aux\xedlio direto"],x.s)
C.cA5=w(["Fazer senten\xe7a estrangeira valer aqui","Homologa\xe7\xe3o, com deliba\xe7\xe3o"],x.s)
C.cps=w([C.cjA,C.ciu,C.cA5],x.E)
C.cYO=new A.a1(C.bZ,["Aux\xedlio direto ou homologa\xe7\xe3o",C.c3o,C.cps],x.M)
C.cU4=new A.a1(C.fQ,["Entenda o art. 28: quando a ajuda \xe9 direta, sem deliba\xe7\xe3o","Sem decis\xe3o jurisdicional estrangeira para passar pelo ju\xedzo de deliba\xe7\xe3o no Brasil, a medida segue por aux\xedlio direto.",C.cxX,C.cLD,"LIVRO II \u203a DA FUN\xc7\xc3O JURISDICIONAL \u203a T\xcdTULO II \u203a CAP\xcdTULO II \u203a DA COOPERA\xc7\xc3O INTERNACIONAL \u203a SE\xc7\xc3O II \u203a DO AUX\xcdLIO DIRETO",C.cA9,C.cRe,C.c4Y,C.c2P,C.cYO],x.M)
C.ciF=w(["testemunha mudou para o Brasil","endere\xe7o confirmado aqui","sem senten\xe7a para homologar"],x.s)
C.clP=w(["A investiga\xe7\xe3o estrangeira perde a testemunha","O pedido de ajuda chega ao Brasil","A autoridade brasileira localiza a pessoa","As informa\xe7\xf5es voltam pelo canal oficial"],x.s)
C.caj=w(["Elemento","Consequ\xeancia"],x.s)
C.cvC=w(["Sem decis\xe3o judicial estrangeira","Nada para homologar"],x.s)
C.ceq=w(["Sem ju\xedzo de deliba\xe7\xe3o","Via direta aberta"],x.s)
C.cj_=w(["Medida de localiza\xe7\xe3o","Aux\xedlio direto do art. 28"],x.s)
C.cMq=w([C.cvC,C.ceq,C.cj_],x.E)
C.cYE=new A.a1(C.bZ,["No caso da testemunha",C.caj,C.cMq],x.M)
C.cVk=new A.a1(C.eH,["Uma autoridade estrangeira investigava um desvio e precisava localizar uma testemunha que tinha se mudado para o Brasil, al\xe9m de confirmar o endere\xe7o atual dela. N\xe3o havia senten\xe7a nem decis\xe3o de juiz estrangeiro para produzir efeitos aqui, s\xf3 um pedido de ajuda para encontrar a pessoa e obter informa\xe7\xf5es. O pedido seguiu por aux\xedlio direto: a autoridade brasileira localizou a testemunha, confirmou o endere\xe7o e transmitiu as informa\xe7\xf5es pelo canal da coopera\xe7\xe3o, sem ju\xedzo de deliba\xe7\xe3o, porque nenhuma decis\xe3o jurisdicional estrangeira precisava ser homologada.","Testemunha localizada por aux\xedlio direto",C.ciF,C.clP,C.cYE],x.M)
C.cvD=w(["Pergunta: aux\xedlio direto serve para fazer senten\xe7a estrangeira valer no Brasil? Resposta: n\xe3o. Senten\xe7a estrangeira que precisa produzir efeitos aqui segue homologa\xe7\xe3o, com deliba\xe7\xe3o.","Pergunta: o que \xe9 ju\xedzo de deliba\xe7\xe3o? Resposta: o exame da decis\xe3o estrangeira antes de ela produzir efeitos no Brasil.","Pergunta: localizar testemunha no Brasil sem decis\xe3o judicial estrangeira cabe em aux\xedlio direto? Resposta: sim. A medida n\xe3o decorre diretamente de decis\xe3o a ser submetida a deliba\xe7\xe3o.","Pergunta: basta o pedido vir de outro pa\xeds para ser aux\xedlio direto? Resposta: n\xe3o. O crit\xe9rio \xe9 a medida n\xe3o decorrer diretamente de decis\xe3o jurisdicional estrangeira a delibar.","Pergunta: aux\xedlio direto dispensa qualquer regra da coopera\xe7\xe3o? Resposta: n\xe3o. Ele \xe9 uma via da coopera\xe7\xe3o internacional e segue as regras dela."],x.s)
C.d00=new A.a1(C.dZ,["Aux\xedlio direto: ajuda sem decis\xe3o estrangeira para homologar","Cabe aux\xedlio direto quando a medida n\xe3o decorre diretamente de decis\xe3o de autoridade jurisdicional estrangeira a ser submetida a ju\xedzo de deliba\xe7\xe3o no Brasil.","Deliba\xe7\xe3o \xe9 o exame que o Brasil faz de uma decis\xe3o estrangeira antes de ela produzir efeitos aqui, como na homologa\xe7\xe3o. Se a medida pedida n\xe3o nasce diretamente de uma decis\xe3o judicial estrangeira desse tipo, o caminho \xe9 o aux\xedlio direto: a autoridade brasileira ajuda de forma direta, sem transformar o pedido em julgamento sobre uma senten\xe7a de fora. Localizar pessoa, obter informa\xe7\xe3o e praticar ato de coopera\xe7\xe3o sem decis\xe3o estrangeira a homologar s\xe3o o terreno t\xedpico do aux\xedlio direto.",C.cU4,C.cVk,C.cvD,"metodo_leigo_cpc_lote_025_028_2026_12_20"],x.M)
C.cgw=w(["Solu\xe7\xe3o integral: o juiz resolve o caso inteiro, o m\xe9rito, e n\xe3o s\xf3 um peda\xe7o da briga.","Prazo razo\xe1vel: o processo precisa andar em tempo justo, sem ficar parado anos numa gaveta.","Razo\xe1vel n\xe3o \xe9 instant\xe2neo: prova, audi\xeancia e defesa levam tempo, mas demora sem motivo n\xe3o \xe9 aceita.","Atividade satisfativa: depois da decis\xe3o, vem a etapa de cumprir, pagar, entregar, desocupar, fazer acontecer.","Ganhar e n\xe3o receber n\xe3o resolve: senten\xe7a sem cumprimento deixa o direito s\xf3 no papel.","As partes tamb\xe9m ajudam: quem atrasa de prop\xf3sito, esconde bem ou some prejudica o prazo de todos."],x.s)
C.cPZ=w(["Art. 4\xba. As partes t\xeam o direito de obter em prazo razo\xe1vel a solu\xe7\xe3o integral do m\xe9rito, inclu\xedda a atividade satisfativa."],x.s)
C.cxV=w(["m\xe9rito: o cora\xe7\xe3o da briga, quem tem raz\xe3o no pedido principal.","prazo razo\xe1vel: tempo justo para o processo andar, sem pressa que atropela e sem demora que eterniza.","atividade satisfativa: a etapa que entrega o resultado, pagamento, entrega do bem, cumprimento da ordem.","solu\xe7\xe3o integral: resolver o caso por completo, n\xe3o deixar peda\xe7o pendurado."],x.s)
C.cAh=w(["solu\xe7\xe3o integral","prazo razo\xe1vel","atividade satisfativa"],x.s)
C.cOD=w(["O caso \xe9 resolvido por completo","Em prazo razo\xe1vel, sem eternidade","Vem a atividade satisfativa","O direito \xe9 entregue na vida real"],x.s)
C.cjc=w(["Etapa","O que entrega"],x.s)
C.cQd=w(["Senten\xe7a","Quem tem raz\xe3o no papel"],x.s)
C.c92=w(["Cumprimento","Pagamento, entrega ou desocupa\xe7\xe3o"],x.s)
C.cMZ=w(["Prazo razo\xe1vel","Tempo justo em todas as etapas"],x.s)
C.c5s=w([C.cQd,C.c92,C.cMZ],x.E)
C.cYe=new A.a1(C.bZ,["Ganhar de verdade",C.cjc,C.c5s],x.M)
C.caC=w(["O m\xe9rito inteiro resolvido.","Nada de peda\xe7o pendurado."],x.s)
C.cWA=new A.a1(C.bI,["Completa",C.caC,"Solu\xe7\xe3o integral, n\xe3o meia solu\xe7\xe3o."],x.M)
C.c4X=w(["Prazo razo\xe1vel para andar.","Demora sem motivo fere o direito."],x.s)
C.cWZ=new A.a1(C.bI,["No tempo justo",C.c4X,"Nem atropelo, nem eternidade."],x.M)
C.cee=w(["Atividade satisfativa entrega o resultado.","Papel sem cumprimento n\xe3o basta."],x.s)
C.cX1=new A.a1(C.bI,["De verdade",C.cee,"Ganhar \xe9 receber."],x.M)
C.crW=w([C.cWA,C.cWZ,C.cX1],x.J)
C.d_s=new A.a1(C.GQ,["Entenda o art. 4: solu\xe7\xe3o completa, sem eternidade","Solu\xe7\xe3o integral do m\xe9rito em prazo razo\xe1vel, incluindo a atividade que satisfaz o direito de verdade.",C.cgw,C.cPZ,y.d,C.cxV,C.cAh,C.cOD,C.cYe,C.crW],x.M)
C.cbn=w(["senten\xe7a n\xe3o basta","chaves na m\xe3o","prazo razo\xe1vel"],x.s)
C.c_8=w(["Dona Cleusa entra com a a\xe7\xe3o","O juiz ouve os dois e decide a favor dela","Vem a atividade satisfativa, desocupar a casa","Ela recebe as chaves e volta para casa"],x.s)
C.c8T=w(["Etapa","Resultado"],x.s)
C.ckT=w(["Senten\xe7a","Direito reconhecido no papel"],x.s)
C.cpv=w(["Desocupa\xe7\xe3o","Casa vazia de verdade"],x.s)
C.cA_=w(["Chaves entregues","Solu\xe7\xe3o completa"],x.s)
C.cjK=w([C.ckT,C.cpv,C.cA_],x.E)
C.cYo=new A.a1(C.bZ,["No caso da dona Cleusa",C.c8T,C.cjK],x.M)
C.cZv=new A.a1(C.GS,["Dona Cleusa recebe a casa de volta","Dona Cleusa alugou a casinha dela para um inquilino que parou de pagar e se recusou a sair. Ela entrou com a a\xe7\xe3o, o juiz ouviu os dois lados e decidiu a favor dela, mandando desocupar o im\xf3vel. Pelo art. 4, o direito de dona Cleusa n\xe3o termina nessa senten\xe7a: ela tem direito \xe0 solu\xe7\xe3o completa em prazo razo\xe1vel, incluindo a atividade satisfativa, que \xe9 a entrega real das chaves e da casa vazia. Se o inquilino enrolasse por anos depois da decis\xe3o, o processo estaria ferindo esse direito, porque ganhar no papel sem voltar para a pr\xf3pria casa n\xe3o resolve a vida de ningu\xe9m.",C.cbn,C.c_8,C.cYo],x.M)
C.c3J=w(["Pergunta: prazo razo\xe1vel quer dizer decis\xe3o imediata? Resposta: n\xe3o. \xc9 tempo justo, com prova e defesa, sem demora sem motivo.","Pergunta: solu\xe7\xe3o integral \xe9 s\xf3 a senten\xe7a? Resposta: n\xe3o. Inclui a atividade satisfativa, o cumprimento de verdade.","Pergunta: ganhou a causa e nunca recebeu, est\xe1 tudo certo? Resposta: n\xe3o. O direito \xe9 \xe0 solu\xe7\xe3o completa, incluindo receber.","Pergunta: o art. 4 protege s\xf3 quem entra com a a\xe7\xe3o? Resposta: as partes t\xeam esse direito, autor e r\xe9u.","Pergunta: processo parado anos numa gaveta \xe9 normal e aceito? Resposta: n\xe3o. Fere o direito ao prazo razo\xe1vel."],x.s)
C.d01=new A.a1(C.dZ,["Ganhar no papel n\xe3o basta, tem que receber de verdade","Voc\xea tem direito a uma solu\xe7\xe3o completa do seu caso, em prazo razo\xe1vel. E solu\xe7\xe3o completa inclui a parte que faz a decis\xe3o acontecer de verdade, n\xe3o s\xf3 a senten\xe7a bonita no papel.","Processo que demora anos sem andar fere esse direito. E ganhar a causa sem nunca receber o dinheiro, a casa ou o bem tamb\xe9m n\xe3o resolve: a atividade satisfativa \xe9 a etapa que entrega o resultado na vida real.",C.d_s,C.cZv,C.c3J,"metodo_leigo_piloto_cpc_art4_mason_2026_12_20"],x.M)
C.crf=w(["Paridade \xe9 igualdade de chances: o que um lado pode fazer no processo, o outro tamb\xe9m pode, nas mesmas condi\xe7\xf5es.","Vale para direitos e faculdades: pedir prova, juntar documento, recorrer e ser ouvido s\xe3o oportunidades dos dois lados.","Vale para a defesa: cada parte conhece os argumentos e as provas do outro e tem prazo real para responder antes da decis\xe3o.","Vale para \xf4nus, deveres e san\xe7\xf5es: quem tem o dever de provar, cumprir prazo ou pagar multa \xe9 tratado pela mesma r\xe9gua, sem privil\xe9gio inventado.","Diferen\xe7a prevista em lei n\xe3o \xe9 privil\xe9gio: prazo em dobro para a Fazenda e invers\xe3o do \xf4nus da prova do consumidor existem para equilibrar for\xe7as desiguais.","O juiz zela pelo contradit\xf3rio efetivo: ele n\xe3o decide de surpresa, com base em fato ou documento que uma das partes n\xe3o teve chance de enfrentar."],x.s)
C.c8W=w(["Art. 7\xba. \xc9 assegurada \xe0s partes paridade de tratamento em rela\xe7\xe3o ao exerc\xedcio de direitos e faculdades processuais, aos meios de defesa, aos \xf4nus, aos deveres e \xe0 aplica\xe7\xe3o de san\xe7\xf5es processuais, competindo ao juiz zelar pelo efetivo contradit\xf3rio."],x.s)
C.cDR=w(["paridade de tratamento: igualdade de oportunidades entre autor e r\xe9u ao longo de todo o processo.","contradit\xf3rio efetivo: o direito real de saber o que o outro lado apresentou e responder antes de o juiz decidir, sem decis\xe3o de surpresa.","faculdades processuais: as possibilidades que a parte pode exercer se quiser, como recorrer, pedir prova ou desistir de um pedido.","\xf4nus processual: o encargo de fazer algo para n\xe3o sofrer a consequ\xeancia, como o \xf4nus de provar o que se alega.","san\xe7\xf5es processuais: puni\xe7\xf5es dentro do processo, como multa por m\xe1-f\xe9 ou por ato atentat\xf3rio \xe0 dignidade da Justi\xe7a."],x.s)
C.cja=w(["Direitos, faculdades e meios de defesa para os dois lados.","\xd4nus, deveres e san\xe7\xf5es pela mesma r\xe9gua.","Sem privil\xe9gio criado pelo juiz."],x.s)
C.cXr=new A.a1(C.eI,[C.cja,"Paridade \xe9 a regra do jogo limpo.","Mesmas chances"],x.M)
C.cad=w(["Prazo maior da Fazenda P\xfablica, previsto em lei.","Invers\xe3o do \xf4nus da prova em favor do consumidor.","Diferen\xe7a que equilibra for\xe7a desigual."],x.s)
C.cXt=new A.a1(C.eI,[C.cad,"Tratar desigual os desiguais tamb\xe9m \xe9 igualdade.","Diferen\xe7a da lei"],x.M)
C.cEl=w(["Nada de decis\xe3o de surpresa.","Documento novo, prazo para o outro lado responder.","Contradit\xf3rio de verdade, n\xe3o s\xf3 no papel."],x.s)
C.cXG=new A.a1(C.eI,[C.cEl,"Quem n\xe3o p\xf4de responder n\xe3o foi ouvido.","Juiz zelando"],x.M)
C.cEq=w([C.cXr,C.cXt,C.cXG],x.J)
C.cdJ=w(["paridade de tratamento","contradit\xf3rio efetivo","sem decis\xe3o de surpresa"],x.s)
C.csX=w(["Um lado apresenta prova ou argumento","O outro lado conhece o material","Prazo real para responder","S\xf3 ent\xe3o o juiz decide"],x.s)
C.c1M=w(["Direitos e defesa","Oportunidades iguais aos dois lados"],x.s)
C.chv=w(["\xd4nus, deveres e san\xe7\xf5es","Mesma r\xe9gua, sem privil\xe9gio inventado"],x.s)
C.c5t=w(["Diferen\xe7a prevista em lei","Equilibra for\xe7as desiguais"],x.s)
C.cEZ=w([C.c1M,C.chv,C.c5t],x.E)
C.cYS=new A.a1(C.bZ,["Mesmas chances",C.a91,C.cEZ],x.M)
C.cTZ=new A.a1(C.fQ,["Entenda o art. 7: paridade de tratamento e contradit\xf3rio de verdade","\xc9 assegurada \xe0s partes paridade de tratamento nos direitos, na defesa, nos \xf4nus, nos deveres e nas san\xe7\xf5es, cabendo ao juiz zelar pelo efetivo contradit\xf3rio.",C.crf,C.c8W,y.d,C.cDR,C.cEq,C.cdJ,C.csX,C.cYS],x.M)
C.caw=w(["planilha nova do banco","prazo para responder","encargo cobrado em dobro"],x.s)
C.cey=w(["O banco junta planilha nova de R$ 14.600","A ju\xedza manda entregar c\xf3pia a S\xf4nia","S\xf4nia aponta o encargo repetido e o banco responde","A d\xedvida cai para o valor correto"],x.s)
C.cIU=w(["Momento","Direito garantido"],x.s)
C.clw=w(["Planilha nova no processo","Conhecer o documento"],x.s)
C.cGi=w(["Prazo aberto pela ju\xedza","Responder antes da decis\xe3o"],x.s)
C.cQm=w(["Senten\xe7a","Valor corrigido com os dois ouvidos"],x.s)
C.c8e=w([C.clw,C.cGi,C.cQm],x.E)
C.cYK=new A.a1(C.bZ,["Na causa da S\xf4nia",C.cIU,C.c8e],x.M)
C.cV_=new A.a1(C.eH,["S\xf4nia foi processada pelo banco por uma d\xedvida de cart\xe3o de cr\xe9dito de R$ 14.600 e se defendeu dizendo que parte do valor era juros cobrados acima do contrato. Depois da defesa dela, o banco juntou uma planilha nova, com uma coluna de encargos que nunca tinha aparecido no processo, e pediu a condena\xe7\xe3o imediata de S\xf4nia. A ju\xedza n\xe3o decidiu na hora. Ela mandou entregar c\xf3pia da planilha a S\xf4nia e abriu prazo para ela se manifestar, do mesmo jeito que o banco teve prazo para responder \xe0 defesa dela. S\xf4nia apontou que a coluna nova repetia encargos j\xe1 cobrados em outra coluna, o banco foi ouvido de novo e s\xf3 ent\xe3o a ju\xedza decidiu, reduzindo a d\xedvida ao valor correto. Os dois lados tiveram as mesmas chances de apresentar prova, responder e ser ouvidos, e ningu\xe9m foi condenado com base em documento que n\xe3o p\xf4de enfrentar.","S\xf4nia responde \xe0 planilha nova do banco",C.caw,C.cey,C.cYK],x.M)
C.c5X=w(["Pergunta: paridade de tratamento obriga prazos e regras id\xeanticos para todo mundo, sempre? Resposta: n\xe3o. Diferen\xe7as previstas em lei para equilibrar for\xe7as desiguais, como o prazo da Fazenda P\xfablica, convivem com a paridade.","Pergunta: o juiz pode decidir com base em documento que s\xf3 um lado viu? Resposta: n\xe3o. Zelar pelo efetivo contradit\xf3rio impede a decis\xe3o de surpresa, sem chance de resposta da outra parte.","Pergunta: paridade vale s\xf3 para a defesa? Resposta: n\xe3o. Vale para direitos e faculdades, meios de defesa, \xf4nus, deveres e aplica\xe7\xe3o de san\xe7\xf5es processuais.","Pergunta: dar prazo para a parte responder a uma prova nova \xe9 favor do juiz? Resposta: n\xe3o. \xc9 dever dele, pois a paridade e o contradit\xf3rio efetivo s\xe3o assegurados \xe0s partes pelo art. 7.","Pergunta: a invers\xe3o do \xf4nus da prova em favor do consumidor quebra a paridade? Resposta: n\xe3o. Ela equilibra a desigualdade de for\xe7as entre consumidor e empresa, servindo \xe0 igualdade real entre os lados."],x.s)
C.d02=new A.a1(C.dZ,["Os dois lados jogam com as mesmas chances","Autor e r\xe9u t\xeam paridade de tratamento: as mesmas oportunidades para exercer direitos, se defender, cumprir \xf4nus e deveres e sofrer san\xe7\xf5es. E \xe9 o juiz quem zela para que o contradit\xf3rio seja de verdade, com cada lado sabendo o que o outro disse e podendo responder antes da decis\xe3o.","Paridade n\xe3o significa tratar todo mundo de forma id\xeantica em qualquer situa\xe7\xe3o. Quando a lei prev\xea uma diferen\xe7a para equilibrar for\xe7as desiguais, como prazo maior para a Fazenda P\xfablica ou a invers\xe3o do \xf4nus da prova em favor do consumidor, isso tamb\xe9m serve \xe0 igualdade real. O que a regra pro\xedbe \xe9 o juiz dar chance a um lado e negar ao outro sem motivo legal, ou decidir com base em documento e argumento que a parte contr\xe1ria nunca viu e n\xe3o p\xf4de responder.",C.cTZ,C.cV_,C.c5X,"metodo_leigo_cpc_lote_005_008_2026_12_20"],x.M)
C.c_a=w(["Amea\xe7a j\xe1 conta: se algu\xe9m est\xe1 prestes a invadir seu terreno ou cortar seu servi\xe7o sem direito, voc\xea n\xe3o precisa esperar o estrago.","Les\xe3o tamb\xe9m: se o preju\xedzo j\xe1 aconteceu, a porta do Judici\xe1rio continua aberta para reparar.","Arbitragem \xe9 permitida: se as partes combinaram em contrato, um \xe1rbitro escolhido pode decidir no lugar do juiz.","Acordo \xe9 caminho oficial: o Estado promove a solu\xe7\xe3o consensual dos conflitos sempre que poss\xedvel.","Concilia\xe7\xe3o e media\xe7\xe3o estimuladas: ju\xedzes, advogados, defensores p\xfablicos e Minist\xe9rio P\xfablico devem incentivar, inclusive com o processo j\xe1 aberto.","Acordo feito vale: o que fica combinado na concilia\xe7\xe3o ou media\xe7\xe3o \xe9 levado a s\xe9rio e pode ser cobrado."],x.s)
C.cfk=w(["Art. 3\xba. N\xe3o se excluir\xe1 da aprecia\xe7\xe3o jurisdicional amea\xe7a ou les\xe3o a direito.","\xa7 1\xba. \xc9 permitida a arbitragem, na forma da lei.","\xa7 2\xba. O Estado promover\xe1, sempre que poss\xedvel, a solu\xe7\xe3o consensual dos conflitos.","\xa7 3\xba. A concilia\xe7\xe3o, a media\xe7\xe3o e outros m\xe9todos de solu\xe7\xe3o consensual de conflitos dever\xe3o ser estimulados por ju\xedzes, advogados, defensores p\xfablicos e membros do Minist\xe9rio P\xfablico, inclusive no curso do processo judicial."],x.s)
C.cQB=w(["aprecia\xe7\xe3o jurisdicional: o juiz olhar o caso e decidir, ningu\xe9m pode fechar essa porta.","amea\xe7a a direito: o preju\xedzo ainda n\xe3o aconteceu, mas est\xe1 a caminho.","arbitragem: as partes combinam que um \xe1rbitro, fora do Judici\xe1rio, vai decidir a disputa.","concilia\xe7\xe3o e media\xe7\xe3o: conversa guiada por um terceiro neutro para os lados chegarem a um acordo."],x.s)
C.cjy=w(["amea\xe7a j\xe1 basta","porta aberta","acordo estimulado"],x.s)
C.cAW=w(["Amea\xe7a ou les\xe3o a direito aparece","A pessoa pode procurar o Judici\xe1rio","Concilia\xe7\xe3o e media\xe7\xe3o s\xe3o estimuladas","Acordo ou decis\xe3o resolve o conflito"],x.s)
C.cjD=w(["Caminho","Como funciona"],x.s)
C.cI_=w(["Judici\xe1rio","O juiz aprecia amea\xe7a ou les\xe3o"],x.s)
C.cIp=w(["Media\xe7\xe3o e concilia\xe7\xe3o","Conversa guiada at\xe9 o acordo"],x.s)
C.c_5=w(["Arbitragem","\xc1rbitro escolhido pelas partes decide"],x.s)
C.c5u=w([C.cI_,C.cIp,C.c_5],x.E)
C.cYU=new A.a1(C.bZ,["Caminhos de solu\xe7\xe3o",C.cjD,C.c5u],x.M)
C.coV=w(["Amea\xe7a ou les\xe3o, os dois podem ir ao juiz.","N\xe3o precisa esperar o preju\xedzo."],x.s)
C.cX3=new A.a1(C.bI,["Porta aberta",C.coV,"Ningu\xe9m fica sem onde reclamar."],x.M)
C.cGT=w(["Concilia\xe7\xe3o e media\xe7\xe3o estimuladas pela lei.","Acordo pode nascer dentro do processo."],x.s)
C.cWW=new A.a1(C.bI,["Sem briga",C.cGT,"Conversar tamb\xe9m \xe9 Justi\xe7a."],x.M)
C.cn7=w(["Vale quando as partes combinaram.","O \xe1rbitro decide na forma da lei."],x.s)
C.cWv=new A.a1(C.bI,["Arbitragem",C.cn7,"Escolha das partes, n\xe3o imposi\xe7\xe3o."],x.M)
C.cOW=w([C.cX3,C.cWW,C.cWv],x.J)
C.d_t=new A.a1(C.GQ,["Entenda o art. 3: ningu\xe9m fica sem porta para reclamar","Amea\xe7a ou les\xe3o a direito pode ir ao Judici\xe1rio, e os caminhos de acordo s\xe3o estimulados pela pr\xf3pria lei.",C.c_a,C.cfk,y.d,C.cQB,C.cjy,C.cAW,C.cYU,C.cOW],x.M)
C.ciZ=w(["amea\xe7a j\xe1 abre a porta","media\xe7\xe3o","acordo cobr\xe1vel"],x.s)
C.c46=w(["O muro avan\xe7a meio metro no quintal de Rafael","A amea\xe7a j\xe1 permite reclamar, sem esperar o muro pronto","Na media\xe7\xe3o, a medida do terreno \xe9 conferida","Carlos recua o muro no prazo do acordo"],x.s)
C.cNC=w(["Momento","O que vale"],x.s)
C.cOy=w(["Muro come\xe7ando","Amea\xe7a j\xe1 conta"],x.s)
C.cE7=w(["Media\xe7\xe3o","Conversa guiada resolve"],x.s)
C.cO2=w(["Acordo assinado","Pode ser cobrado se descumprir"],x.s)
C.c3H=w([C.cOy,C.cE7,C.cO2],x.E)
C.cYY=new A.a1(C.bZ,["No caso do muro",C.cNC,C.c3H],x.M)
C.cZu=new A.a1(C.GS,["Rafael e o vizinho resolvem o muro conversando","Rafael percebeu que o vizinho Carlos come\xe7ou a construir um muro avan\xe7ando meio metro para dentro do quintal dele. Rafael n\xe3o precisava esperar o muro ficar pronto para reclamar, porque a amea\xe7a ao direito dele j\xe1 abre a porta da Justi\xe7a. Antes da briga crescer, os dois foram chamados para uma media\xe7\xe3o: com a ajuda da mediadora, conferiram a medida do terreno, Carlos reconheceu o avan\xe7o e combinou recuar o muro para a divisa certa, com prazo escrito no acordo. O conflito se resolveu conversando, do jeito que o art. 3 estimula, e se Carlos n\xe3o cumprisse o combinado, Rafael poderia cobrar o acordo na Justi\xe7a.",C.ciZ,C.c46,C.cYY],x.M)
C.c3e=w(["Pergunta: s\xf3 pode ir \xe0 Justi\xe7a depois que o preju\xedzo acontecer? Resposta: n\xe3o. Amea\xe7a a direito tamb\xe9m pode ser levada ao Judici\xe1rio.","Pergunta: alguma lei pode fechar a porta do Judici\xe1rio para um tipo de reclama\xe7\xe3o? Resposta: n\xe3o. Amea\xe7a ou les\xe3o a direito n\xe3o se exclui da aprecia\xe7\xe3o jurisdicional.","Pergunta: arbitragem \xe9 o juiz obrigando as partes? Resposta: n\xe3o. \xc9 permitida na forma da lei e nasce da escolha das partes.","Pergunta: depois que o processo abre, n\xe3o pode mais fazer acordo? Resposta: pode. Concilia\xe7\xe3o e media\xe7\xe3o devem ser estimuladas inclusive no curso do processo.","Pergunta: acordo em media\xe7\xe3o \xe9 s\xf3 conversa, sem valor? Resposta: tem valor e pode ser cobrado se n\xe3o for cumprido."],x.s)
C.d03=new A.a1(C.dZ,["Direito amea\xe7ado ou machucado tem porta aberta na Justi\xe7a","Se um direito seu est\xe1 sendo amea\xe7ado ou j\xe1 foi prejudicado, voc\xea pode pedir ajuda ao Poder Judici\xe1rio. E nem sempre precisa de briga: acordo, concilia\xe7\xe3o, media\xe7\xe3o e arbitragem tamb\xe9m resolvem.","N\xe3o \xe9 preciso esperar o preju\xedzo acontecer para procurar a Justi\xe7a, a amea\xe7a j\xe1 basta. Ao mesmo tempo, a lei incentiva resolver conversando: o Estado promove a solu\xe7\xe3o consensual e ju\xedzes, advogados, defensores e Minist\xe9rio P\xfablico devem estimular concilia\xe7\xe3o e media\xe7\xe3o, inclusive dentro do processo.",C.d_t,C.cZu,C.c3e,"metodo_leigo_piloto_cpc_art3_mason_2026_12_20"],x.M)
C.ciV=w(["Interesse pode ser s\xf3 declarar: o autor n\xe3o precisa pedir dinheiro nem obriga\xe7\xe3o junto.","Rela\xe7\xe3o jur\xeddica: o juiz declara se ela existe, se n\xe3o existe ou qual \xe9 o modo de ser dela.","Documento: o juiz declara se ele \xe9 aut\xeantico ou falso, como assinatura contestada.","Incerteza que trava: sem saber se deve, se \xe9 dono ou se assinou, a pessoa n\xe3o consegue seguir a vida.","A declara\xe7\xe3o resolve: com a senten\xe7a, a situa\xe7\xe3o fica certa entre as partes e a incerteza acaba.","N\xe3o \xe9 opini\xe3o do juiz: \xe9 senten\xe7a declarat\xf3ria, com for\xe7a de coisa julgada sobre aquele ponto."],x.s)
C.cMH=w(["Art. 19. O interesse do autor pode limitar-se \xe0 declara\xe7\xe3o:","I - da exist\xeancia, da inexist\xeancia ou do modo de ser de uma rela\xe7\xe3o jur\xeddica;","II - da autenticidade ou da falsidade de documento."],x.s)
C.crV=w(["rela\xe7\xe3o jur\xeddica: o v\xednculo de direitos e deveres entre pessoas, como contrato, d\xedvida ou sociedade.","modo de ser: como a rela\xe7\xe3o \xe9 de verdade, seus contornos, limites e conte\xfado.","autenticidade: o documento ser verdadeiro, de quem parece ter assinado.","falsidade: o documento n\xe3o ser verdadeiro, como assinatura forjada."],x.s)
C.cDp=w(["Exist\xeancia da rela\xe7\xe3o.","Inexist\xeancia da rela\xe7\xe3o.","Modo de ser da rela\xe7\xe3o."],x.s)
C.cXd=new A.a1(C.bI,["Rela\xe7\xe3o jur\xeddica",C.cDp,"O juiz diz como as coisas s\xe3o."],x.M)
C.cC9=w(["Autenticidade do documento.","Falsidade do documento.","Assinatura contestada resolvida."],x.s)
C.cX5=new A.a1(C.bI,["Documento",C.cC9,"Verdadeiro ou falso, declarado."],x.M)
C.c_B=w(["Incerteza que travava acaba.","Senten\xe7a com for\xe7a entre as partes.","Vida destravada com seguran\xe7a."],x.s)
C.cXm=new A.a1(C.bI,["Efeito",C.c_B,"Declarar j\xe1 resolve."],x.M)
C.cFF=w([C.cXd,C.cX5,C.cXm],x.J)
C.coI=w(["s\xf3 a declara\xe7\xe3o basta","rela\xe7\xe3o ou documento","incerteza resolvida"],x.s)
C.cyw=w(["A incerteza trava a vida da pessoa","Ela pede s\xf3 a declara\xe7\xe3o ao juiz","O juiz examina rela\xe7\xe3o ou documento","A senten\xe7a declara como as coisas s\xe3o"],x.s)
C.cjP=w(["Objeto","Declara\xe7\xe3o poss\xedvel"],x.s)
C.cH2=w(["Rela\xe7\xe3o jur\xeddica","Existe, n\xe3o existe ou modo de ser"],x.s)
C.cDW=w(["Documento","Aut\xeantico ou falso"],x.s)
C.cqf=w(["Pedido","S\xf3 a declara\xe7\xe3o, sem dinheiro junto"],x.s)
C.c81=w([C.cH2,C.cDW,C.cqf],x.E)
C.cYq=new A.a1(C.bZ,["O que pode ser declarado",C.cjP,C.c81],x.M)
C.cUg=new A.a1(C.fQ,["Entenda o art. 19: pedir s\xf3 a declara\xe7\xe3o","O interesse do autor pode limitar-se \xe0 declara\xe7\xe3o da exist\xeancia, da inexist\xeancia ou do modo de ser de uma rela\xe7\xe3o jur\xeddica, ou da autenticidade ou da falsidade de documento.",C.ciV,C.cMH,y.p,C.crV,C.cFF,C.coI,C.cyw,C.cYq],x.M)
C.c8Y=w(["cobran\xe7a de R$ 18.000","assinatura que n\xe3o \xe9 dela","per\xedcia confirma a falsidade"],x.s)
C.cxv=w(["A financeira cobra um empr\xe9stimo que Camila n\xe3o fez","A assinatura do contrato n\xe3o \xe9 dela","Camila pede s\xf3 a declara\xe7\xe3o de falsidade","A senten\xe7a declara o documento falso e a cobran\xe7a cai"],x.s)
C.cga=w(["Pedido","Resultado"],x.s)
C.ck4=w(["Falsidade do documento","Declarada ap\xf3s a per\xedcia"],x.s)
C.c3L=w(["Inexist\xeancia do empr\xe9stimo","Declarada na senten\xe7a"],x.s)
C.cf1=w(["Dinheiro no processo","N\xe3o pediu, a declara\xe7\xe3o bastou"],x.s)
C.cpD=w([C.ck4,C.c3L,C.cf1],x.E)
C.cYk=new A.a1(C.bZ,["No caso da Camila",C.cga,C.cpD],x.M)
C.cV4=new A.a1(C.eH,["Camila recebeu uma cobran\xe7a de uma financeira dizendo que ela tinha assinado um empr\xe9stimo de R$ 18.000, mas Camila nunca assinou contrato nenhum com aquela empresa e a assinatura do documento apresentado n\xe3o era dela. Antes que a cobran\xe7a virasse negativa\xe7\xe3o, Camila entrou com a\xe7\xe3o pedindo s\xf3 a declara\xe7\xe3o de falsidade do documento e de inexist\xeancia da rela\xe7\xe3o de empr\xe9stimo entre ela e a financeira. O juiz mandou fazer per\xedcia grafot\xe9cnica, o perito confirmou que a assinatura era forjada e a senten\xe7a declarou o documento falso e inexistente o contrato. Camila n\xe3o pediu dinheiro nenhum naquele processo: a declara\xe7\xe3o bastou para a financeira retirar a cobran\xe7a e para ela limpar o nome com seguran\xe7a, exatamente o interesse que o art. 19 reconhece.","Camila pede a declara\xe7\xe3o da assinatura falsa",C.c8Y,C.cxv,C.cYk],x.M)
C.coe=w(["Pergunta: a\xe7\xe3o declarat\xf3ria precisa pedir dinheiro junto? Resposta: n\xe3o. O interesse pode limitar-se \xe0 declara\xe7\xe3o, como diz o art. 19.","Pergunta: o juiz pode declarar que uma rela\xe7\xe3o jur\xeddica n\xe3o existe? Resposta: sim. Exist\xeancia, inexist\xeancia e modo de ser s\xe3o declarados pelo inciso I.","Pergunta: documento com assinatura falsa pode ser objeto de declara\xe7\xe3o? Resposta: sim. Autenticidade ou falsidade de documento \xe9 o inciso II.","Pergunta: senten\xe7a declarat\xf3ria \xe9 s\xf3 uma opini\xe3o sem for\xe7a? Resposta: n\xe3o. Ela faz coisa julgada entre as partes sobre o ponto declarado.","Pergunta: modo de ser da rela\xe7\xe3o tamb\xe9m pode ser declarado? Resposta: sim. N\xe3o \xe9 s\xf3 existe ou n\xe3o existe, o juiz declara como a rela\xe7\xe3o \xe9."],x.s)
C.d04=new A.a1(C.dZ,["\xc0s vezes, s\xf3 a declara\xe7\xe3o j\xe1 resolve","O interesse do autor pode limitar-se \xe0 declara\xe7\xe3o da exist\xeancia, da inexist\xeancia ou do modo de ser de uma rela\xe7\xe3o jur\xeddica, ou da autenticidade ou da falsidade de um documento.","Nem todo processo pede dinheiro ou obriga\xe7\xe3o de fazer. \xc0s vezes a pessoa s\xf3 precisa que o juiz declare como as coisas s\xe3o: que um contrato existe ou n\xe3o existe, que uma rela\xe7\xe3o terminou, qual \xe9 o modo de ser dela, ou que a assinatura de um documento \xe9 aut\xeantica ou falsa. Essa declara\xe7\xe3o tira a incerteza que trava a vida da pessoa, permite negociar, vender, contratar e se defender com seguran\xe7a. O pedido \xe9 s\xf3 declarat\xf3rio, mas a senten\xe7a tem for\xe7a: depois dela, ningu\xe9m rediscute aquela exist\xeancia, inexist\xeancia ou autenticidade entre as partes.",C.cUg,C.cV4,C.coe,"metodo_leigo_cpc_lote_017_020_2026_12_20"],x.M)
C.cnm=w(["Tribunal estrangeiro primeiro: a a\xe7\xe3o proposta l\xe1 fora n\xe3o induz litispend\xeancia no Brasil.","Mesma causa aqui: a autoridade brasileira pode conhecer da mesma causa, mesmo com processo l\xe1 fora.","Causas conexas tamb\xe9m: as causas ligadas \xe0 principal podem ser conhecidas pelo juiz brasileiro.","Ressalva dos tratados: tratados internacionais e acordos bilaterais em vigor no Brasil podem dizer o contr\xe1rio.","Homologa\xe7\xe3o continua poss\xedvel: causa pendente no Brasil n\xe3o impede homologar senten\xe7a estrangeira exigida para efeitos aqui.","Senten\xe7a estrangeira com efeitos no Brasil: quando a homologa\xe7\xe3o \xe9 exigida, ela segue o caminho pr\xf3prio dela."],x.s)
C.cck=w(["Art. 24. A a\xe7\xe3o proposta perante tribunal estrangeiro n\xe3o induz litispend\xeancia e n\xe3o obsta a que a autoridade judici\xe1ria brasileira conhe\xe7a da mesma causa e das que lhe s\xe3o conexas, ressalvadas as disposi\xe7\xf5es em contr\xe1rio de tratados internacionais e acordos bilaterais em vigor no Brasil.","Par\xe1grafo \xfanico. A pend\xeancia de causa perante a jurisdi\xe7\xe3o brasileira n\xe3o impede a homologa\xe7\xe3o de senten\xe7a judicial estrangeira quando exigida para produzir efeitos no Brasil."],x.s)
C.cP0=w(["litispend\xeancia: a mesma causa j\xe1 pendente em outro ju\xedzo, que em regra trava a a\xe7\xe3o repetida.","causas conexas: causas ligadas entre si pelo pedido ou pela causa de pedir.","homologa\xe7\xe3o: o reconhecimento no Brasil de uma senten\xe7a estrangeira para ela produzir efeitos aqui.","tratado internacional: acordo entre pa\xedses, que pode trazer regra diferente para o caso."],x.s)
C.cGV=w(["N\xe3o induz litispend\xeancia.","N\xe3o obsta o juiz brasileiro.","Mesma causa pode andar aqui."],x.s)
C.cXc=new A.a1(C.bI,["Processo l\xe1 fora",C.cGV,"L\xe1 fora n\xe3o trava aqui."],x.M)
C.cFs=w(["Tratados internacionais.","Acordos bilaterais em vigor.","Disposi\xe7\xe3o em contr\xe1rio vale."],x.s)
C.cWT=new A.a1(C.bI,["Ressalva",C.cFs,"O tratado pode mudar a regra."],x.M)
C.clc=w(["Causa pendente no Brasil.","N\xe3o impede homologar senten\xe7a de fora.","Quando exigida para efeitos aqui."],x.s)
C.cWG=new A.a1(C.bI,["Homologa\xe7\xe3o",C.clc,"Os dois caminhos coexistem."],x.M)
C.cks=w([C.cXc,C.cWT,C.cWG],x.J)
C.ci0=w(["n\xe3o induz litispend\xeancia","n\xe3o obsta o juiz brasileiro","ressalva dos tratados"],x.s)
C.cR2=w(["Uma a\xe7\xe3o \xe9 proposta em tribunal estrangeiro","A mesma causa \xe9 proposta no Brasil","Sem tratado em contr\xe1rio, o juiz daqui conhece","Os dois processos seguem seus caminhos"],x.s)
C.cQA=w(["Situa\xe7\xe3o","Efeito"],x.s)
C.cOB=w(["A\xe7\xe3o no tribunal estrangeiro","N\xe3o induz litispend\xeancia aqui"],x.s)
C.cyZ=w(["Mesma causa no Brasil","Juiz brasileiro pode conhecer"],x.s)
C.cBY=w(["Tratado em contr\xe1rio","A ressalva pode travar"],x.s)
C.c6d=w([C.cOB,C.cyZ,C.cBY],x.E)
C.cYy=new A.a1(C.bZ,["Processo fora e processo aqui",C.cQA,C.c6d],x.M)
C.cUf=new A.a1(C.fQ,["Entenda o art. 24: dois processos podem andar, um l\xe1 e um aqui","A\xe7\xe3o em tribunal estrangeiro n\xe3o induz litispend\xeancia nem obsta o juiz brasileiro, salvo tratado ou acordo em contr\xe1rio.",C.cnm,C.cck,y.o,C.cP0,C.cks,C.ci0,C.cR2,C.cYy],x.M)
C.c0i=w(["pe\xe7as defeituosas na f\xe1brica","a\xe7\xe3o primeiro l\xe1 fora","litispend\xeancia afastada"],x.s)
C.c8c=w(["O fornecedor entrega pe\xe7as defeituosas","Ele processa Ricardo no pa\xeds dele","Ricardo entra com a a\xe7\xe3o no Brasil","O juiz brasileiro conhece da causa"],x.s)
C.c5e=w(["Alega\xe7\xe3o","Resposta do art. 24"],x.s)
C.che=w(["J\xe1 tem processo l\xe1 fora","N\xe3o induz litispend\xeancia aqui"],x.s)
C.ccz=w(["Mesma causa n\xe3o pode andar","N\xe3o obsta o juiz brasileiro"],x.s)
C.c1J=w(["Sem tratado em contr\xe1rio","Processo daqui segue"],x.s)
C.cQ9=w([C.che,C.ccz,C.c1J],x.E)
C.cYG=new A.a1(C.bZ,["No caso do Ricardo",C.c5e,C.cQ9],x.M)
C.cV0=new A.a1(C.eH,["Ricardo importa pe\xe7as para a f\xe1brica dele em Campinas e assinou contrato com um fornecedor estrangeiro, que entregou pe\xe7as defeituosas e ainda cobrou o pre\xe7o cheio. O fornecedor entrou primeiro com a\xe7\xe3o no tribunal do pa\xeds dele cobrando a fatura. Ricardo, que teve a linha de produ\xe7\xe3o parada por causa das pe\xe7as, entrou com a\xe7\xe3o no Brasil pedindo indeniza\xe7\xe3o e a declara\xe7\xe3o de que n\xe3o devia o valor cobrado. O fornecedor alegou litispend\xeancia, dizendo que a causa j\xe1 estava l\xe1 fora. O juiz brasileiro afastou a alega\xe7\xe3o: a\xe7\xe3o perante tribunal estrangeiro n\xe3o induz litispend\xeancia nem obsta o conhecimento da mesma causa e das conexas aqui, sem tratado em contr\xe1rio entre os pa\xedses, e o processo de Ricardo seguiu no Brasil.","Ricardo processa aqui mesmo com a\xe7\xe3o l\xe1 fora",C.c0i,C.c8c,C.cYG],x.M)
C.cn5=w(["Pergunta: a\xe7\xe3o em tribunal estrangeiro induz litispend\xeancia no Brasil? Resposta: n\xe3o. O art. 24 diz expressamente que n\xe3o induz.","Pergunta: processo l\xe1 fora impede o juiz brasileiro de conhecer da mesma causa? Resposta: n\xe3o obsta, nem da mesma causa nem das conexas.","Pergunta: tratado internacional pode mudar essa regra? Resposta: sim. Ficam ressalvadas as disposi\xe7\xf5es em contr\xe1rio de tratados e acordos bilaterais em vigor.","Pergunta: causa pendente no Brasil impede homologar senten\xe7a estrangeira? Resposta: n\xe3o impede, quando a homologa\xe7\xe3o \xe9 exigida para produzir efeitos no Brasil.","Pergunta: litispend\xeancia entre dois processos brasileiros segue a mesma regra do art. 24? Resposta: n\xe3o. O artigo trata de tribunal estrangeiro, dentro do Brasil a litispend\xeancia tem regra pr\xf3pria."],x.s)
C.d05=new A.a1(C.dZ,["Processo l\xe1 fora n\xe3o trava o processo no Brasil","A a\xe7\xe3o proposta perante tribunal estrangeiro n\xe3o induz litispend\xeancia e n\xe3o obsta a que a autoridade judici\xe1ria brasileira conhe\xe7a da mesma causa e das conexas, ressalvados tratados internacionais e acordos bilaterais em vigor no Brasil.","Litispend\xeancia \xe9 a mesma causa j\xe1 pendente em outro ju\xedzo, que normalmente trava a segunda a\xe7\xe3o. Com tribunal estrangeiro, a regra muda: o processo l\xe1 fora n\xe3o induz litispend\xeancia aqui e n\xe3o impede o juiz brasileiro de conhecer da mesma causa e das que lhe s\xe3o conexas. A ressalva s\xe3o os tratados internacionais e acordos bilaterais em vigor no Brasil que digam o contr\xe1rio. E a pend\xeancia de causa no Brasil n\xe3o impede a homologa\xe7\xe3o de senten\xe7a estrangeira quando ela for exigida para produzir efeitos aqui.",C.cUf,C.cV0,C.cn5,"metodo_leigo_cpc_lote_021_024_2026_12_20"],x.M)
C.cCv=w(["Fins sociais e bem comum: a decis\xe3o olha al\xe9m da briga dos dois lados e considera o efeito dela na sociedade, sem premiar abuso nem criar injusti\xe7a coletiva.","Dignidade da pessoa humana: nenhuma decis\xe3o pode esmagar a pessoa, tirando o m\xednimo para viver com dignidade, como moradia, alimenta\xe7\xe3o e sal\xe1rio de subsist\xeancia.","Proporcionalidade: a medida do juiz precisa caber no tamanho do problema, nem fraca a ponto de n\xe3o resolver, nem pesada a ponto de punir al\xe9m do necess\xe1rio.","Razoabilidade: bom senso no caso concreto, evitando decis\xe3o absurda que a letra fria produziria sem olhar as circunst\xe2ncias reais.","Legalidade: o juiz continua preso \xe0 lei. Fins sociais e dignidade orientam a aplica\xe7\xe3o da lei, n\xe3o substituem a lei pela vontade do juiz.","Publicidade e efici\xeancia: decis\xe3o \xe0s claras, fundamentada e acess\xedvel \xe0s partes, com o processo andando sem desperd\xedcio de tempo, dinheiro e atos in\xfateis."],x.s)
C.c8o=w(["Art. 8\xba. Ao aplicar o ordenamento jur\xeddico, o juiz atender\xe1 aos fins sociais e \xe0s exig\xeancias do bem comum, resguardando e promovendo a dignidade da pessoa humana e observando a proporcionalidade, a razoabilidade, a legalidade, a publicidade e a efici\xeancia."],x.s)
C.cBG=w(["ordenamento jur\xeddico: o conjunto das leis e normas do pa\xeds, que o juiz aplica ao caso concreto.","fins sociais e bem comum: o efeito da decis\xe3o na sociedade e no interesse de todos, al\xe9m do interesse dos dois lados da briga.","dignidade da pessoa humana: o valor que impede a pessoa de ser tratada como coisa e protege o m\xednimo para uma vida digna.","proporcionalidade: equil\xedbrio entre a medida adotada e o problema, sem excesso e sem falta.","razoabilidade: bom senso aplicado ao caso concreto, fugindo da decis\xe3o absurda.","legalidade, publicidade e efici\xeancia: decidir conforme a lei, \xe0s claras e sem desperd\xedcio de tempo e de recursos."],x.s)
C.cae=w(["Fins sociais da lei aplicada.","Exig\xeancias do bem comum.","Efeito da decis\xe3o al\xe9m dos dois lados."],x.s)
C.cXN=new A.a1(C.eI,[C.cae,"A briga \xe9 de dois, o efeito \xe9 de todos.","Olhar amplo"],x.M)
C.cxy=w(["Dignidade resguardada e promovida.","M\xednimo para viver protegido.","Medida proporcional e razo\xe1vel."],x.s)
C.cXH=new A.a1(C.eI,[C.cxy,"Ningu\xe9m vira n\xfamero no processo.","Pessoa no centro"],x.M)
C.ckb=w(["Legalidade: preso \xe0 lei, sem inventar regra.","Publicidade: decis\xe3o \xe0s claras e fundamentada.","Efici\xeancia: sem desperd\xedcio de tempo e atos."],x.s)
C.cXM=new A.a1(C.eI,[C.ckb,"Justi\xe7a humana, mas dentro da lei.","Jeito de decidir"],x.M)
C.csZ=w([C.cXN,C.cXH,C.cXM],x.J)
C.csE=w(["fins sociais e bem comum","dignidade da pessoa","medida proporcional"],x.s)
C.cDs=w(["O juiz aplica a lei ao caso concreto","Olha o efeito na vida da pessoa","Escolhe medida proporcional e razo\xe1vel","Decide \xe0s claras, sem desperd\xedcio"],x.s)
C.c4L=w(["Cuidado","O que manda"],x.s)
C.cg2=w(["Dignidade","Proteger o m\xednimo para viver"],x.s)
C.cDF=w(["Proporcionalidade","Medida do tamanho do problema"],x.s)
C.ckZ=w(["Legalidade","Decidir dentro da lei, sem inventar"],x.s)
C.cAz=w([C.cg2,C.cDF,C.ckZ],x.E)
C.cYd=new A.a1(C.bZ,["Os cuidados do juiz",C.c4L,C.cAz],x.M)
C.cU2=new A.a1(C.fQ,["Entenda o art. 8: fins sociais, dignidade e os cinco cuidados do juiz","O juiz aplica o ordenamento jur\xeddico atendendo aos fins sociais e ao bem comum, promovendo a dignidade da pessoa humana, com proporcionalidade, razoabilidade, legalidade, publicidade e efici\xeancia.",C.cCv,C.c8o,y.d,C.cBG,C.csZ,C.csE,C.cDs,C.cYd],x.M)
C.cfS=w(["d\xedvida de R$ 22.000","desconto limitado","aluguel e mercado preservados"],x.s)
C.c4_=w(["Andr\xe9 deve R$ 22.000 e fica sem o carro","A financeira pede bloqueio de toda a renda","O juiz limita o desconto mensal","A d\xedvida \xe9 paga sem tirar moradia e comida"],x.s)
C.cg7=w(["Parte","Resultado"],x.s)
C.c7n=w(["Financeira","Recebe m\xeas a m\xeas at\xe9 quitar"],x.s)
C.cje=w(["Andr\xe9","Continua trabalhando e pagando"],x.s)
C.cQ6=w(["Filha de seis anos","Moradia e alimenta\xe7\xe3o preservadas"],x.s)
C.cgm=w([C.c7n,C.cje,C.cQ6],x.E)
C.cYz=new A.a1(C.bZ,["No caso do Andr\xe9",C.cg7,C.cgm],x.M)
C.cVd=new A.a1(C.eH,["Andr\xe9, motorista de aplicativo, devia R$ 22.000 a uma financeira e n\xe3o conseguiu pagar depois que o carro ficou dois meses na oficina. A financeira pediu o bloqueio de todo o dinheiro que ca\xeda na conta dele, inclusive o valor do trabalho do m\xeas, que pagava o aluguel da casa onde Andr\xe9 mora com a filha de seis anos e a compra do mercado. O juiz reconheceu a d\xedvida e manteve a cobran\xe7a, mas limitou o desconto mensal a uma parte da renda de Andr\xe9, preservando o valor necess\xe1rio para moradia e alimenta\xe7\xe3o da fam\xedlia, e explicou os motivos na decis\xe3o p\xfablica do processo. A financeira continuou recebendo, m\xeas a m\xeas, at\xe9 quitar o d\xe9bito, e Andr\xe9 continuou trabalhando e sustentando a filha. O juiz aplicou a lei da cobran\xe7a sem esmagar a dignidade de Andr\xe9, com medida proporcional ao problema e eficiente para os dois lados.","O sal\xe1rio de Andr\xe9 n\xe3o some inteiro na d\xedvida",C.cfS,C.c4_,C.cYz],x.M)
C.c_j=w(["Pergunta: o art. 8 permite ao juiz decidir contra a lei em nome do bem comum? Resposta: n\xe3o. A legalidade est\xe1 na lista do pr\xf3prio artigo. Fins sociais e dignidade orientam a aplica\xe7\xe3o da lei, n\xe3o autorizam ignor\xe1-la.","Pergunta: proporcionalidade e razoabilidade s\xe3o a mesma coisa? Resposta: s\xe3o primas, n\xe3o g\xeameas. Proporcionalidade mede o tamanho da medida diante do problema, razoabilidade \xe9 o bom senso no caso concreto.","Pergunta: proteger a dignidade do devedor significa apagar a d\xedvida? Resposta: n\xe3o. A cobran\xe7a continua, mas sem tirar o m\xednimo para a pessoa viver, como moradia, alimenta\xe7\xe3o e sal\xe1rio de subsist\xeancia.","Pergunta: publicidade no art. 8 \xe9 o juiz divulgar o processo na imprensa? Resposta: n\xe3o. \xc9 decidir \xe0s claras, com fundamenta\xe7\xe3o acess\xedvel \xe0s partes, ressalvados os casos de segredo de justi\xe7a previstos em lei.","Pergunta: efici\xeancia \xe9 decidir r\xe1pido de qualquer jeito? Resposta: n\xe3o. \xc9 resolver sem desperd\xedcio de tempo e de atos, mantendo defesa, contradit\xf3rio e qualidade da decis\xe3o."],x.s)
C.d06=new A.a1(C.dZ,["O juiz decide olhando a vida real, sem sair da lei","Ao aplicar a lei, o juiz deve buscar os fins sociais e o bem comum, proteger e promover a dignidade da pessoa humana e observar proporcionalidade, razoabilidade, legalidade, publicidade e efici\xeancia.","Isso n\xe3o autoriza o juiz a decidir pelo cora\xe7\xe3o ou inventar regra pr\xf3pria. A legalidade continua mandando: a decis\xe3o nasce da lei. O art. 8 manda olhar o efeito da decis\xe3o na vida das pessoas e na sociedade, escolher a medida proporcional ao problema, agir com bom senso, decidir \xe0s claras e sem desperd\xedcio de tempo e de recursos. \xc9 o equil\xedbrio entre a letra da lei e a consequ\xeancia humana da decis\xe3o.",C.cU2,C.cVd,C.c_j,"metodo_leigo_cpc_lote_005_008_2026_12_20"],x.M)
C.d7C={cf88:0,cf:1,"cf88-adct":2}
C.ali=new A.a1(C.d7C,["cf88","cf88","cf88-adct"],x.l)
C.d8w={eca:0,"estatuto-eca":1,eca_estatuto_crianca_adolescente:2,ei:3,"estatuto-idoso":4,ei_estatuto_idoso:5,eoab:6,"estatuto-oab":7,eoab_estatuto_oab:8,ec:9,"estatuto-cidade":10,ec_estatuto_cidade:11,ed:12,"estatuto-desarmamento":13,ed_estatuto_desarmamento:14,epd:15,"estatuto-pessoa-deficiencia":16,epd_estatuto_pessoa_deficiencia:17,eir:18,"estatuto-igualdade-racial":19,eir_estatuto_igualdade_racial:20,ej:21,"estatuto-juventude":22,ej_estatuto_juventude:23,emet:24,"estatuto-metropole":25,emet_estatuto_metropole:26,em:27,"estatuto-militares":28,em_estatuto_militares:29,eind:30,"estatuto-indio":31,eind_estatuto_indio:32,eref:33,"estatuto-refugiado":34,eref_estatuto_refugiado:35,eterra:36,"estatuto-terra":37,eterra_estatuto_terra:38,et:39,"estatuto-torcedor":40,et_estatuto_torcedor:41,epc:42,"estatuto-cancer":43,"estatuto-pessoa-cancer":44,epc_estatuto_pessoa_cancer:45,eme:46,"estatuto-mpe":47,"estatuto-microempresa":48,eme_estatuto_microempresa:49,"lc-simples-nacional":50,l8112:51,"lei-servidor":52}
C.d0Q=new A.a1(C.d8w,["estatuto-eca","estatuto-eca","estatuto-eca","estatuto-idoso","estatuto-idoso","estatuto-idoso","estatuto-oab","estatuto-oab","estatuto-oab","estatuto-cidade","estatuto-cidade","estatuto-cidade","estatuto-desarmamento","estatuto-desarmamento","estatuto-desarmamento","estatuto-pessoa-deficiencia","estatuto-pessoa-deficiencia","estatuto-pessoa-deficiencia","estatuto-igualdade-racial","estatuto-igualdade-racial","estatuto-igualdade-racial","estatuto-juventude","estatuto-juventude","estatuto-juventude","estatuto-metropole","estatuto-metropole","estatuto-metropole","estatuto-militares","estatuto-militares","estatuto-militares","estatuto-indio","estatuto-indio","estatuto-indio","estatuto-refugiado","estatuto-refugiado","estatuto-refugiado","estatuto-terra","estatuto-terra","estatuto-terra","estatuto-torcedor","estatuto-torcedor","estatuto-torcedor","estatuto-cancer","estatuto-cancer","estatuto-cancer","estatuto-cancer","estatuto-mpe","estatuto-mpe","estatuto-mpe","estatuto-mpe","estatuto-mpe","lei-servidor","lei-servidor"],x.l)
C.aTk=new A.F(1,1,0.9529411764705882,0.8784313725490196,D.p)
C.aVN=new A.F(1,1,0.8784313725490196,0.6980392156862745,D.p)
C.aXl=new A.F(1,1,0.8,0.5019607843137255,D.p)
C.aRJ=new A.F(1,1,0.7176470588235294,0.30196078431372547,D.p)
C.aUh=new A.F(1,1,0.6549019607843137,0.14901960784313725,D.p)
C.aVs=new A.F(1,1,0.596078431372549,0,D.p)
C.aW7=new A.F(1,0.984313725490196,0.5490196078431373,0,D.p)
C.aTS=new A.F(1,0.9607843137254902,0.48627450980392156,0,D.p)
C.aW2=new A.F(1,0.9372549019607843,0.4235294117647059,0,D.p)
C.aSl=new A.F(1,0.9019607843137255,0.3176470588235294,0,D.p)
C.d0g=new A.dz([50,C.aTk,100,C.aVN,200,C.aXl,300,C.aRJ,400,C.aUh,500,C.aVs,600,C.aW7,700,C.aTS,800,C.aW2,900,C.aSl],x.g4)
C.QT=new A.Xn(C.d0g,1,1,0.596078431372549,0,D.p)
C.aU5=new A.F(1,1,0.9921568627450981,0.9058823529411765,D.p)
C.aXj=new A.F(1,1,0.9764705882352941,0.7686274509803922,D.p)
C.aV9=new A.F(1,1,0.9607843137254902,0.615686274509804,D.p)
C.aWe=new A.F(1,1,0.9450980392156862,0.4627450980392157,D.p)
C.aXf=new A.F(1,1,0.9333333333333333,0.34509803921568627,D.p)
C.aRA=new A.F(1,1,0.9215686274509803,0.23137254901960785,D.p)
C.aWu=new A.F(1,0.9921568627450981,0.8470588235294118,0.20784313725490197,D.p)
C.aUN=new A.F(1,0.984313725490196,0.7529411764705882,0.17647058823529413,D.p)
C.aUI=new A.F(1,0.9764705882352941,0.6588235294117647,0.1450980392156863,D.p)
C.aTP=new A.F(1,0.9607843137254902,0.4980392156862745,0.09019607843137255,D.p)
C.d0f=new A.dz([50,C.aU5,100,C.aXj,200,C.aV9,300,C.aWe,400,C.aXf,500,C.aRA,600,C.aWu,700,C.aUN,800,C.aUI,900,C.aTP],x.g4)
C.GE=new A.Xn(C.d0f,1,1,0.9215686274509803,0.23137254901960785,D.p)
C.dd1=new A.v(11.75,3.75)
C.ddg=new A.v(0,0.025)
C.aA1=new B.aWc(null)
C.aPG=new A.cV(D.w,null,null,C.aA1,null)
C.deD=new A.B(BI.jL,C.aPG,null)
C.emg=new A.E("Buscando tr\xeas videoaulas deste tema...",null,D.Ub,D.I,null,null,null,null,null,null,null)
C.dXm=new A.t(!0,D.c7,null,null,null,null,13.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ejN=new A.E("A primeira busca pode levar alguns segundos.",null,C.dXm,D.I,null,null,null,null,null,null,null)
C.cRc=w([D.tO,D.bJ,C.emg,D.ah,C.ejN],x.p)
C.aXM=new A.e9(D.B,D.d,D.e,D.j,null,D.i,null,0,C.cRc,null)
C.deU=new A.B(BN.a_s,C.aXM,null)
C.btz=new A.a4(Bu.yo,6,D.c6,null,null,null)
C.df2=new A.B(N.np,C.btz,null)
C.d53=new BC.DP(D.ai,"Ouvindo o grifo por voz",null)
C.dfd=new A.B(D.bP,C.d53,null)
C.eml=new A.E("Este PDF n\xe3o traz cap\xedtulos marcados. Use as miniaturas para navegar pelas p\xe1ginas.",null,D.iW,null,null,null,null,null,null,null,null)
C.dfq=new A.B(D.ak,C.eml,null)
C.bsl=new A.a4(Bz.qT,20,D.c6,null,null,null)
C.dfZ=new A.B(BJ.Mp,C.bsl,null)
C.b2W=new A.O(10,18,10,0)
C.dg6=new A.B(C.b2W,C.aA1,null)
C.vO=new B.bt2(2,"annotationAndForms")
C.dnU=new B.bt3(1,"center")
C.do2=new B.aa9(0,"fit")
C.do3=new B.aa9(1,"fill")
C.zt=new B.aa9(3,"none")
C.Rz=new B.qM(0,"top")
C.doi=new B.qM(1,"left")
C.amJ=new B.qM(10,"bottomLeft")
C.doj=new B.qM(11,"bottomCenter")
C.amK=new B.qM(12,"bottomRight")
C.dok=new B.qM(2,"right")
C.H0=new B.qM(3,"bottom")
C.amL=new B.qM(4,"topLeft")
C.dol=new B.qM(5,"topCenter")
C.amM=new B.qM(6,"topRight")
C.dom=new B.qM(7,"centerLeft")
C.don=new B.qM(8,"center")
C.doo=new B.qM(9,"centerRight")
C.RA=new B.aae(0,"high")
C.H1=new B.aae(2,"low")
C.dot=new B.j3(0,0,0,0)
C.mD=new B.lE(0,"ltr")
C.H2=new B.lE(1,"rtl")
C.zu=new B.lE(2,"vrtl")
C.H3=new B.lE(3,"unknown")
C.vP=new B.azK(0,"a")
C.RB=new B.azK(1,"b")
C.b1Y=new A.b2(6e4)
C.dou=new B.azL(D.iD,D.CX,C.b1Y)
C.dov=new B.Y5(0,"tap")
C.dow=new B.Y5(1,"doubleTap")
C.dox=new B.Y5(2,"longPress")
C.doy=new B.Y5(3,"secondaryTap")
C.amN=new B.Pu(0,"selectedText")
C.amO=new B.Pu(1,"nonSelectedText")
C.amP=new B.Pu(2,"background")
C.doz=new B.aal(12,2.5)
C.doA=new B.aal(8,2.7777777777777777)
C.amQ=new B.Pv(0,"normal")
C.amR=new B.Pv(1,"hover")
C.amS=new B.Pv(2,"dragging")
C.RC=new B.E4(0,"detached")
C.doB=new B.E4(2,"noVisiblePages")
C.rG=new B.E4(3,"pending")
C.doC=new B.E4(4,"failed")
C.doD=new B.E4(5,"ready")
C.dr4=new B.buE(1,"bgra8888")
C.e0K=new A.t(!0,D.o,null,null,null,null,11,D.q,null,null,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e8t=new A.E("Ouvir",null,C.e0K,null,null,null,null,null,null,null,null)
C.dsb=new A.dV(null,null,null,0,null,null,C.e8t,null)
C.dt8=new B.hv("Liga\xe7\xf5es diretas","Territorialidade, lugar do crime e pena cumprida","O art. 5\xba \xe9 a regra geral da territorialidade, crime no Brasil sob lei brasileira. O art. 6\xba diz onde o crime se considera praticado. O art. 8\xba manda atenuar ou computar a pena j\xe1 cumprida no estrangeiro pelo mesmo crime.",D.t,AN.Ef,D.t,null,D.t)
C.dFC=new A.af(11,5,22,19)
C.dFD=new A.af(11,9,17,15)
C.dFS=new A.af(-17976931348623157e292,-17976931348623157e292,17976931348623157e292,17976931348623157e292)
C.dGq=new B.Ep(C.lw,null)
C.aGx=new A.ay(A6.w1,A6.w1,D.aA,D.aA)
C.dHk=new A.bh(C.aGx,D.A)
C.bt3=new A.a4(D.dx,20,D.bV,null,null,null)
C.dWG=new A.t(!0,D.bV,null,null,null,null,14.5,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.emI=new A.E("Assistir agora",null,C.dWG,null,null,null,null,null,null,null,null)
C.ckN=w([C.bt3,D.iS,C.emI],x.p)
C.dI9=new A.aU(D.F,D.d,D.e,D.j,null,D.i,null,0,C.ckN,null)
C.btb=new A.a4(D.ky,22,D.bb,null,null,null)
C.eaL=new A.E("Um exemplo para testar se entendeu",null,D.is,null,null,null,null,null,null,null,null)
C.b8_=new A.aO(1,D.P,C.eaL,null)
C.c5r=w([C.btb,D.O,C.b8_],x.p)
C.dIf=new A.aU(D.F,D.d,D.e,D.j,null,D.i,null,0,C.c5r,null)
C.bwr=new A.a4(AP.hq,16,D.f,null,null,null)
C.edI=new A.E("Ver no Planalto",null,D.hU,null,null,null,null,null,null,null,null)
C.c7C=w([C.bwr,D.O,C.edI],x.p)
C.dIu=new A.aU(D.F,D.d,D.E,D.j,null,D.i,null,0,C.c7C,null)
C.d8F={CP:0,CC:1,CPP:2,CLT:3,CDC:4,CTN:5,CTB:6,CE:7,CPM:8,CPPM:9,CCOM:10,CFLOR:11,CMIN:12,CAGUA:13,CTEL:14,CF88:15}
C.dKC=new A.c5(C.d8F,16,x.b)
C.d6F={Ideia:0,Entenda:1,Exemplo:2,Pegadinhas:3}
C.dKF=new A.c5(C.d6F,4,x.b)
C.d6N={a:0,ao:1,aos:2,as:3,com:4,da:5,das:6,de:7,do:8,dos:9,e:10,em:11,na:12,nas:13,no:14,nos:15,o:16,os:17,para:18,pela:19,pelas:20,pelo:21,pelos:22,por:23,que:24,se:25,um:26,uma:27,art:28,artigo:29,lei:30,codigo:31,direito:32,videoaula:33,aula:34}
C.dL3=new A.c5(C.d6N,35,x.b)
C.d7j={cp:0,cc:1,cpc:2,eoab:3,ei:4}
C.dLT=new A.c5(C.d7j,5,x.b)
C.d6v={Entenda:0,Exemplo:1}
C.dLU=new A.c5(C.d6v,2,x.b)
C.dO9=new A.ac(44,44,null,null)
C.aGE=new A.ay(D.mF,D.mF,D.mF,D.mF)
C.bZe=new A.oC(4,C.aGE,null,null,D.o,null,null,null,null)
C.dOo=new A.ac(180,null,C.bZe,null)
C.bvY=new A.a4(D.cS,21,D.bV,null,null,null)
C.dOy=new A.ac(44,44,C.bvY,null)
C.aQD=new A.hJ(2.4,null,null,null,null,D.o,null,null,null,null)
C.dOA=new A.ac(22,22,C.aQD,null)
C.bpz=new A.a4(Aq.v0,null,D.Z_,null,null,null)
C.aPY=new A.cV(D.w,null,null,C.bpz,null)
C.dOC=new A.ac(null,200,C.aPY,null)
C.eiL=new A.E("T",null,D.avc,null,null,null,null,null,null,null,null)
C.aQ8=new A.cV(D.w,null,null,C.eiL,null)
C.dOE=new A.ac(44,44,C.aQ8,null)
C.fde=new A.z("rodape-artigo-oculto",x.O)
C.dOI=new A.ac(0,0,null,C.fde)
C.bwW=new A.a4(D.cN,22,D.f,null,null,null)
C.dP6=new A.ac(44,44,C.bwW,null)
C.dQP=new A.m6("pdfrx.backgroundWork")
C.au1=new A.wt("move")
C.au2=new A.wt("none")
C.dSC=new A.a_b(1,"sentences")
C.auV=new A.bm(" \u2014 ",null,null,D.a3,null,null,null,null,null,null,null)
C.dUx=new A.t(!0,C.Cw,null,null,null,null,11.5,D.q,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dUC=new A.t(!0,null,null,null,null,null,17,null,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dV2=new A.t(!0,D.o,null,null,null,null,20,D.ao,null,0.4,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dV9=new A.t(!0,D.a5,null,null,null,null,16,null,null,null,null,null,1.52,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dVm=new A.t(!0,D.f,null,null,null,null,19,D.ao,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.Ty=new A.t(!0,D.bV,null,"Barlow",null,null,null,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dW7=new A.t(!0,D.a4,null,null,null,null,18,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dWn=new A.t(!0,D.f,null,"PlusJakartaSans",null,null,30,D.fe,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.TA=new A.t(!0,D.f,null,null,null,null,23,D.ao,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ave=new A.t(!0,K.ki,null,null,null,null,15.5,D.q,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dWQ=new A.t(!0,D.a4,null,null,null,null,15.5,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dWZ=new A.t(!0,D.f,null,null,null,null,19,D.ao,null,null,null,null,1.38,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dX3=new A.t(!0,D.f,null,null,null,null,16.5,D.q,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dXk=new A.t(!0,D.bs,null,null,null,null,16,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dXz=new A.t(!0,D.f,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.aTW=new A.F(1,0.09019607843137255,0.1450980392156863,0.32941176470588235,D.p)
C.dXI=new A.t(!0,C.aTW,null,null,null,null,12,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dXK=new A.t(!0,D.a4,null,null,null,null,19,D.ao,null,null,null,null,1.42,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dXP=new A.t(!0,D.f,null,null,null,null,26,D.ao,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dYg=new A.t(!0,D.c6,null,null,null,null,12.5,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dYp=new A.t(!0,D.a4,null,null,null,null,19,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dYH=new A.t(!0,D.f,null,null,null,null,16,D.q,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dZb=new A.t(!0,D.f,null,null,null,null,15,D.q,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.avA=new A.t(!0,D.f,null,null,null,null,16.5,D.q,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dZH=new A.t(!0,A5.cU,null,null,null,null,12.5,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dZR=new A.t(!0,D.a4,null,null,null,null,16,D.q,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dZU=new A.t(!0,D.f,null,null,null,null,18,D.ao,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.TP=new A.t(!0,D.qg,null,null,null,null,12,D.q,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e_i=new A.t(!0,D.f,null,null,null,null,28,D.Y,null,null,null,null,1.08,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e0f=new A.t(!0,D.a4,null,null,null,null,16,D.q,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e0m=new A.t(!0,D.j4,null,null,null,null,13,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e0D=new A.t(!0,D.a4,null,null,null,null,27,D.Y,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e0P=new A.t(!0,D.a4,null,null,null,null,14.5,null,null,null,null,null,1.48,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.aw_=new A.t(!0,D.f,null,null,null,null,17,D.ao,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e1y=new A.t(!0,C.YH,null,null,null,null,10.5,D.q,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e2K=new A.t(!0,D.bV,null,null,null,null,13,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e2L=new A.t(!0,D.a4,null,null,null,null,24,D.q,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e2Y=new A.t(!0,D.nb,null,null,null,null,13,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e3_=new A.t(!0,D.a5,null,null,null,null,14,D.q,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e3r=new A.t(!0,D.o,null,null,null,null,20,D.ao,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e4J=new A.t(!0,D.f,null,null,null,null,18,D.ao,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e4S=new A.t(!0,D.c7,null,null,null,null,13.5,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.awG=new A.t(!0,D.f,null,null,null,null,11,D.Y,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e5D=new A.t(!0,As.or,null,null,null,null,12,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e5O=new A.t(!0,D.f,null,null,null,null,14,D.q,null,null,null,null,1.05,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e5R=new A.t(!0,D.f,null,null,null,null,20,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e5W=new A.t(!0,D.a4,null,null,null,null,17,D.q,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e6M=new A.t(!0,D.hI,null,null,null,null,14.5,D.q,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e7U=new A.E("Confira sua conex\xe3o e toque em tentar de novo.",null,null,D.I,null,null,null,null,null,null,null)
C.e82=new A.E("Ouvir esta p\xe1gina",null,null,null,null,null,null,null,null,null,null)
C.e8g=new A.E("Preparando as primeiras p\xe1ginas",null,D.t5,null,null,null,null,null,null,null,null)
C.e8o=new A.E("PERGUNTAS E PISTAS",null,C.avC,null,null,null,null,null,null,null,null)
C.dWv=new A.t(!0,D.f,null,null,null,null,26,D.Y,null,null,null,null,1.05,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e9v=new A.E("Resumo",null,C.dWv,null,null,null,null,null,null,null,null)
C.avP=new A.t(!0,D.dN,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e9x=new A.E("Apagar anota\xe7\xe3o",null,C.avP,null,null,null,null,null,null,null,null)
C.eaf=new A.E("Tags",null,D.bi,null,null,null,null,null,null,null,null)
C.e4d=new A.t(!0,A5.cU,null,null,null,null,11,D.Y,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.eau=new A.E("RESUMO DO RODAP\xc9",null,C.e4d,null,null,null,null,null,null,null,null)
C.ebO=new A.E("Praticar",null,Ad.IO,null,null,null,null,null,null,null,null)
C.e7u=new A.t(!0,D.nb,null,null,null,null,11,D.Y,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ebQ=new A.E("RESUMO CONCEITUAL",null,C.e7u,null,null,null,null,null,null,null,null)
C.ebY=new A.E("Escutar p\xedlula do artigo",null,null,null,null,null,null,null,null,null,null)
C.ecx=new A.E("Remover",null,null,null,null,null,null,null,null,null,null)
C.ecY=new A.E("Anterior",null,null,null,null,null,null,null,null,null,null)
C.ed1=new A.E("Onde a banca tenta confundir",null,C.TA,null,null,null,null,null,null,null,null)
C.edH=new A.E("Ir",null,null,null,null,null,null,null,null,null,null)
C.ee1=new A.E("Ir para p\xe1gina",null,null,null,null,null,null,null,null,null,null)
C.ee4=new A.E("Ouvir a aula inteira",null,null,null,null,null,null,null,null,null,null)
C.eed=new A.E("Grifar",null,D.hf,null,null,null,null,null,null,null,null)
C.eeR=new A.E("Come\xe7ar do in\xedcio",null,null,null,null,null,null,null,null,null,null)
C.e_V=new A.t(!0,D.bs,null,null,null,null,15,D.q,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.efx=new A.E("Feche a tela e explique em voz alta, sem ler. Se travar numa parte, volte s\xf3 nela. \xc9 ali que o estudo precisa continuar.",null,C.e_V,null,null,null,null,null,null,null,null)
C.e3b=new A.t(!0,D.f,null,null,null,null,11,D.Y,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.egD=new A.E("M\xc9TODO FEYNMAN",null,C.e3b,null,null,null,null,null,null,null,null)
C.e6a=new A.t(!0,D.a5,null,null,null,null,15,D.q,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ehj=new A.E("Esta aula ainda n\xe3o entrou no acervo. Volte em breve, o conte\xfado aparece aqui assim que for publicado.",null,C.e6a,D.I,null,null,null,null,null,null,null)
C.ehq=new A.E("Cor do grifo",null,D.bi,null,null,null,null,null,null,null,null)
C.dVO=new A.t(!0,D.c7,null,null,null,null,15,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ei4=new A.E("Tr\xeas videoaulas sobre este tema. Escolha a que combina com o seu jeito de estudar.",null,C.dVO,null,null,null,null,null,null,null,null)
C.ei6=new A.E("Videoaula",null,D.bi,null,null,null,null,null,null,null,null)
C.eiW=new A.E("Apagar todos",null,C.avP,null,null,null,null,null,null,null,null)
C.ejn=new A.E("M\xc9TODO CORNELL",null,C.awG,null,null,null,null,null,null,null,null)
C.ejs=new A.E("N\xe3o foi poss\xedvel abrir este PDF agora.",null,N.Ua,D.I,null,null,null,null,null,null,null)
C.axf=new A.E("Sua anota\xe7\xe3o",null,D.bi,null,null,null,null,null,null,null,null)
C.ek4=new A.E("Anota\xe7\xe3o do artigo",null,D.hf,null,null,null,null,null,null,null,null)
C.e7p=new A.t(!0,D.f,null,null,null,null,18,D.ao,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.el6=new A.E("\xd7",null,C.e7p,null,null,null,null,null,null,null,null)
C.elH=new A.E("Abrindo o livro",null,Ab.wx,null,null,null,null,null,null,null,null)
C.emF=new A.E("A cena do caso, antes da decis\xe3o.",null,AD.TZ,null,null,null,null,null,null,null,null)
C.enf=new A.E("Voc\xea parou nessa p\xe1gina na \xfaltima leitura.",null,Bd.avK,null,null,null,null,null,null,null,null)
C.e2n=new A.t(!0,K.ki,null,null,null,null,15.5,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.eo_=new A.E("As trocas mais comuns em prova, guardadas s\xf3 nesta aba, sem repetir o Entenda.",null,C.e2n,null,null,null,null,null,null,null,null)
C.eo1=new A.E("Fun\xe7\xf5es",null,Ad.IO,null,null,null,null,null,null,null,null)
C.axH=new B.a_q(0,"conceitual")
C.eoK=new B.a_q(1,"feynman")
C.eoL=new B.a_q(2,"cornell")
C.f3_=A.cJ("aa8")
C.f30=A.cJ("IW")
C.f31=A.cJ("et9")
C.f32=A.cJ("IX")
C.f33=A.cJ("B3")
C.f34=A.cJ("ete")
C.f42=new A.z("busca-artigo-proxima",x.O)
C.f4d=new A.z("contagem-busca-artigo",x.O)
C.f4m=new A.z("aula-artigo-paginas",x.O)
C.f4N=new A.z("remover-grifo-gaveta",x.O)
C.f4R=new A.z("campo-anotacao-grifo",x.O)
C.f54=new A.z("aula-artigo-ouvir-inteira",x.O)
C.f5F=new A.z("ideia-conteudo-estudo-tabela",x.O)
C.f5H=new A.z("campo-busca-artigo",x.O)
C.f63=new A.z("resumo-artigo-cornell",x.O)
C.f66=new A.z("ideia-brilho-painel-inicio",x.O)
C.f6n=new A.z("ideia-card-unico-vermelho",x.O)
C.f6w=new A.z("ideia-brilho-painel-inicio-art7",x.O)
C.f6x=new A.z("caneta-grifo-artigo",x.O)
C.f6E=new A.z("fonte-mais",x.O)
C.f6O=new A.z("menu-rodape-artigo",x.O)
C.f6P=new A.z("adicionar-tag-grifo",x.O)
C.f6U=new A.z("videoaula-artigo-tela",x.O)
C.f70=new A.z("busca-artigo-fechar",x.O)
C.f7c=new A.z("selo-grifar-quantidade",x.O)
C.f7g=new A.z("alternancia-partes-artigo",x.O)
C.f7l=new A.z("resumo-artigo-conceitual",x.O)
C.f7q=new A.z("botao-busca-artigo",x.O)
C.f7D=new A.z("salvar-grifo-gaveta",x.O)
C.f7U=new A.z("pdf-botao-busca",x.O)
C.f7W=new A.z("brasao-fixo-artigo",x.O)
C.f8i=new A.z("chavinha-grifo-pronto",x.O)
C.f8p=new A.z("aula-artigo-proxima",x.O)
C.f8r=new A.z("interruptor-grifo-pronto",x.O)
C.f8Z=new A.z("pegadinhas-piloto-cp-art1",x.O)
C.f8Y=new A.z("pegadinhas-piloto-cp-art7",x.O)
C.f9a=new A.z("botao-fechar-artigo-flutuante",x.O)
C.f9f=new A.z("fechar-detalhe-grifo-pronto",x.O)
C.f9D=new A.z("aula-artigo-anterior",x.O)
C.f9E=new A.z("videoaula-artigo-tentar-de-novo",x.O)
C.f9M=new A.z("campo-tag-grifo",x.O)
C.f9V=new A.z("pdf-painel-esquerdo",x.O)
C.fad=new A.z("funcoes-artigo-tela-toda",x.O)
C.faU=new A.z("pdf-barra-busca",x.O)
C.fb2=new A.z("pdf-botao-painel",x.O)
C.fb8=new A.z("aula-artigo-vazia",x.O)
C.fbi=new A.z("botao-fonte-artigo",x.O)
C.fbr=new A.z("ideia-card-unico-vermelho-art7",x.O)
C.fbE=new A.z("pdf-botao-tela-cheia",x.O)
C.fbJ=new A.z("fonte-menos",x.O)
C.fbZ=new A.z("pegadinhas-conteudo-estudo-tabela",x.O)
C.fc2=new A.z("resumo-artigo-cornell-folha-escura",x.O)
C.fcD=new A.z("termos-piloto-cp-art1",x.O)
C.fcC=new A.z("termos-piloto-cp-art7",x.O)
C.fcF=new A.z("gaveta-anotacao-grifo",x.O)
C.fcG=new A.z("pdfrxAnchorAPositioned",x.O)
C.fcH=new A.z("pdfrxAnchorBPositioned",x.O)
C.fcI=new A.z("pdfrxContextMenuPositioned",x.O)
C.fcJ=new A.z("pdfrxMagnifierPositioned",x.O)
C.fcR=new A.z("busca-artigo-anterior",x.O)
C.fcS=new A.z("barra-busca-artigo",x.O)
C.fd5=new A.z("pdf-sair-tela-cheia",x.O)
C.fdm=new A.z("lista-grifo-pronto",x.O)
C.fdF=new A.z("texto-artigo",x.O)
C.fdO=new A.z("formula-vade-mecum-cp1a5",x.O)
C.fe4=new A.z("diferencas-piloto-cp-art1",x.O)
C.fe3=new A.z("diferencas-piloto-cp-art7",x.O)
C.fe5=new A.z("resumo-artigo-feynman",x.O)
C.fet=new A.z("aula-artigo-carregando",x.O)
C.bmG=new A.ag(57911,"MaterialIcons",!1)
C.bxL=new A.a4(C.bmG,50,C.GE,null,null,null)
C.ff6=new A.uV(C.bxL,D.RE,null,null)
C.a2b=new A.ag(61296,"MaterialIcons",!1)
C.fh0=new B.afk(C.a2b,"DIFEREN\xc7AS DO ARTIGO","Conceitos parecidos, separados","Cada comparativo mostra o crit\xe9rio que separa os dois lados e fecha com a conclus\xe3o curta.",null)
C.az4=new B.Lr(C.a2b,"DIFEREN\xc7AS DO ARTIGO","Parecidos, mas n\xe3o iguais","Compare pelo crit\xe9rio que separa cada par. \xc9 essa fronteira que a quest\xe3o costuma trocar.",null)
C.fh5=new B.Lr(C.Er,"PEGADINHAS DO ARTIGO","Onde a banca tenta confundir","As trocas mais comuns em prova: anterioridade n\xe3o \xe9 impunidade, semelhan\xe7a n\xe3o \xe9 lei e lei favor\xe1vel n\xe3o \xe9 lei grave voltando no tempo.",null)
C.fh6=new B.Lr(T.lr,"TERMOS DO ARTIGO","As palavras, sem juridiqu\xeas","Cada termo abaixo aparece no art. 7\xba ou \xe9 necess\xe1rio para entender quando a lei brasileira alcan\xe7a o crime cometido l\xe1 fora.",null)
C.fh7=new B.Lr(T.lr,"TERMOS DO ARTIGO","As palavras, sem juridiqu\xeas","Cada termo abaixo aparece no art. 1\xba ou \xe9 necess\xe1rio para entender a frase dele sem trocar o sentido.",null)
C.fh8=new B.Lr(C.Er,"PEGADINHAS DO ARTIGO","Onde a banca tenta confundir","As trocas mais comuns em prova: tratar o inciso II como direto, esquecer uma condi\xe7\xe3o e ampliar hip\xf3tese que o texto fechou.",null)
C.fhe=new B.Lt(null)
C.wM=new B.ahC(0,"pan")
C.B4=new B.ahC(1,"scale")
C.azu=new B.ahC(2,"rotate")
C.Bd=new B.a2h(0,"invalid")
C.fmM=new B.a2h(1,"incomplete")
C.azR=new B.a2h(2,"complete")
C.l0=new B.a2B(0,"none")
C.JC=new B.a2B(1,"free")
C.hC=new B.a2B(2,"a")
C.i_=new B.a2B(3,"b")
C.bpj=new A.ag(985265,"MaterialIcons",!1)
C.fno=new B.M9(C.bpj,"Onde a explica\xe7\xe3o costuma travar",D.ai,null)
C.fnp=new B.M9(D.ic,"O conceito, parte por parte",D.cG,null)
C.fnq=new B.M9(T.lr,"Palavras que sustentam o conceito",D.cG,null)
C.fnr=new B.M9(D.mf,"Agora conte em passos simples",D.ai,null)
C.fns=new B.M9(Al.nz,"N\xe3o confunda",D.ai,null)
C.fnO=new B.a2N(0,"none")
C.fnP=new B.a2N(1,"unmeasured")
C.fnQ=new B.a2N(2,"preview")
C.fnR=new B.a2N(3,"partial")})();(function staticFields(){$.dTK=A.H(x.N,A.K("HF"))
$.e8s=A.H(x.N,A.K("a9<HF?>"))
$.dUB=A.H(x.N,A.K("U<c,L<bc>>"))
$.e9t=A.au(x.N)
$.dxZ=A.H(x.N,x.T)
$.e8r=A.H(x.N,A.K("a9<zP>"))
$.e9G=!1
$.dze=A.au(x.K)
$.e7m=0
$.eat=0
$.dRw=null
$.e2P=null
$.dVj=A.H(x.K,A.K("Hm"))})();(function lazyInitializers(){var w=a.lazyFinal,v=a.lazy
w($,"eXG","dOi",()=>new A.f8(new B.btc(),A.H(A.K("E2"),A.K("aV<qL,IU>")),A.K("f8<E2,qL,IU>")))
w($,"f_T","eiF",()=>new B.bu0())
w($,"f_W","eiI",()=>new A.Q())
w($,"eXF","egQ",()=>B.et1(new B.bt4()))
w($,"eXH","egR",()=>{var u,t,s=A.H(x.S,A.K("nV"))
for(u=0;u<14;++u){t=C.cxA[u]
s.m(0,t.c,t)}return s})
w($,"eXI","egS",()=>A.lb(null))
w($,"eXK","egT",()=>A.R("(\\s+)",!0,!1,!1,!0))
w($,"eXJ","dXH",()=>A.R("\\r?\\n",!0,!1,!1,!0))
v($,"etd","b_S",()=>new B.bu_())})()};
(a=>{a["If1mSlgK+nQNF2Dg1JWXsPH9EnU="]=a.current})($__dart_deferred_initializers__);