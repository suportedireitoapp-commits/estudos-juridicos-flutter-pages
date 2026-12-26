((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,AP,U,N,AQ,Al,AR,AS,AT,Am,AU,An,AV,AW,Ao,Ap,AX,AY,AZ,B_,B0,H,B1,B2,B3,B4,B5,V,Aq,A8,Ar,B6,B7,A0,B8,B9,Ba,Bb,A9,Bc,Bd,Aa,Be,Bf,I,Bg,O,As,At,Bh,Bi,Bj,Au,P,A1,Bk,Bl,Av,Bm,Aw,B={
eLY(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l=null
switch(h.a){case 1:w=!0
break
case 0:w=!1
break
case 2:w=A.aF(A.eY("RGB conversion from rgbaFloat32 data is not implemented"))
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
r=A.im(0,l,D.m.jZ(d.byteLength,s),l,l)*s
if(D.m.a4(r,4)!==0)A.aF(A.d1("The number of bytes to view must be a multiple of 4",l))
q=J.el2(D.bo.gd4(d),d.byteOffset+0*s,D.m.ah(r,4))
for(p=f-1,o=122;p>=0;--p){n=p*g
for(m=0;m<e;++m){t.setUint32(o,q[n],!0)
o+=4;++n}}return A.zn(J.ny(D.eo.gd4(t)),!0,l,l)},
buS:function buS(d,e){this.a=d
this.b=e},
bjQ:function bjQ(d,e,f){var _=this
_.a=null
_.b=d
_.c=e
_.e=f},
dPT(d){var w,v,u,t,s,r,q,p,o=new B.b8g(),n=d.h(0,"titulo")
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
return new B.HE(n,w,v,u,t,s,r)},
b8h(d){var w,v,u,t,s
if(!x.f.b(d))return null
w=J.P(d)
v=B.Ab(w.h(d,"colunas"))
u=A.a([],x.E)
t=x.g.a(w.h(d,"linhas"))
t=J.aj(t==null?D.da:t)
while(t.t())u.push(B.Ab(t.gC(t)))
t=x.bm
s=A.G(new A.R(u,new B.b8i(v),t),t.i("J.E"))
if(v.length===0||s.length===0)return null
w=w.h(d,"titulo")
return new B.bKU(D.b.q(A.n(w==null?"":w)),v,s)},
Ab(d){var w,v,u=A.a([],x.s)
x.g.a(d)
w=J.aj(d==null?D.da:d)
while(w.t()){v=w.gC(w)
if(D.b.q(A.n(v)).length!==0)u.push(D.b.q(A.n(v)))}return u},
edo(d){var w=D.b.cI(D.b.cI(D.b.q(d),A.S("^exemplo\\s+(inventado|ficticio|fict\xedcio)\\s*:?\\s*",!1,!1,!1,!1),""),A.S("^exemplo\\s*:\\s*",!1,!1,!1,!1),"")
return D.b.q(w.length!==0?w[0].toUpperCase()+D.b.aA(w,1):w)},
GD(d,e){var w,v=D.b.q(d)
v=A.a6(v.toLowerCase(),"artigo","")
v=A.a6(v,"art.","")
v=A.a6(v,"\xba","")
w=D.b.q(A.a6(v,"\xb0",""))
v=A.S("\\s+",!0,!1,!1,!1)
w=A.a6(w,v,"")
if(w.length===0)return""
if(e&&!D.b.O(w,"adct-"))return"adct-"+w
return w},
eLK(d,e){var w
if(D.b.q(d).toLowerCase()!=="cpc")return null
switch(B.GD(e,!1)){case"1":w=C.d_i
break
case"2":w=C.cYu
break
case"3":w=C.d_p
break
case"4":w=C.d_n
break
case"5":w=C.d_b
break
case"6":w=C.d_h
break
case"7":w=C.d_o
break
case"8":w=C.d_s
break
case"9":w=C.d_l
break
case"10":w=C.d_4
break
case"11":w=C.d_k
break
case"12":w=C.d_j
break
case"13":w=C.d_9
break
case"14":w=C.d_g
break
case"15":w=C.d_8
break
case"16":w=C.d_2
break
case"17":w=C.d_5
break
case"18":w=C.d_7
break
case"19":w=C.d_q
break
case"20":w=C.d_e
break
case"21":w=C.d_d
break
case"22":w=C.d_a
break
case"23":w=C.d_3
break
case"24":w=C.d_r
break
case"25":w=C.d_c
break
case"26":w=C.d_6
break
case"27":w=C.d_f
break
case"28":w=C.d_m
break
default:w=null
break}if(w==null)return null
return B.dPT(A.bR(w,x.N,x.z))},
dVy(d,e,f){var w=0,v=A.l(x.o),u,t,s,r,q,p
var $async$dVy=A.h(function(g,h){if(g===1)return A.i(h,v)
for(;;)switch(w){case 0:q=D.b.q(f).toLowerCase()
p=B.eLK(q,d)
if(p!=null){u=p
w=1
break}t=B.GD(d,e)
if(q.length===0||t.length===0){u=null
w=1
break}s=q+"|"+t
r=$.dU_.h(0,s)
if(r!=null){u=r
w=1
break}u=$.e8K.bm(0,s,new B.dFh(q,t,s))
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dVy,v)},
apT(d,e){return B.eDN(d,e)},
eDN(d,e){var w=0,v=A.l(x.o),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$apT=A.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:t=4
m=$.b_().b
m===$&&A.f()
l=m.gaL().e.a
if((l==null?null:l.r)==null){u=null
w=1
break}w=7
return A.b(m.a0("artigo_estudo_conteudo").iJ(0).a9("lei_slug",d).a9("artigo_numero",e).a9("ativo",!0).eq().aF(0,D.fa),$async$apT)
case 7:r=g
if(r==null){u=null
w=1
break}q=A.bR(r,x.N,x.z)
p=B.dPT(q)
if(!p.gnD()){u=null
w=1
break}$.dU_.m(0,d+"|"+e,p)
w=8
return A.b(A.D5("artigo_estudo_conteudo/"+d+"/"+e,q),$async$apT)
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
return A.k($async$apT,v)},
eJV(d,e){var w=D.b.q(d).toLowerCase(),v=B.GD(e,!1),u=w==="cp"
if(u&&v==="1")return A.nx(y.B)
if(u&&v==="2")return A.nx(y.f)
if(C.dLh.k(0,w)){u=A.S("^[0-9]+(?:-[a-z]+)*$",!0,!1,!1,!1)
u=u.b.test(v)}else u=!1
if(u)return A.nx("mapas/"+w+"/personagem-"+w+"-art-"+v+".jpg")
return""},
HE:function HE(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
b8g:function b8g(){},
b8j:function b8j(){},
b8k:function b8k(){},
b8i:function b8i(d){this.a=d},
dFh:function dFh(d,e,f){this.a=d
this.b=e
this.c=f},
atU:function atU(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
a53:function a53(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aM9:function aM9(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aKd:function aKd(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
aKq:function aKq(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
aOI:function aOI(d,e,f){this.c=d
this.d=e
this.a=f},
ctd:function ctd(d){this.a=d},
eOm(d){var w
A:{if(1===d){w=y.B
break A}if(2===d){w=y.f
break A}if(d>=3&&d<=20){w="mapas/cp/personagem-cp-art-"+d+".jpg"
break A}w=""
break A}return w.length===0?"":A.nx(w)},
OG:function OG(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bk2:function bk2(d,e){this.a=d
this.b=e},
eJW(d){var w
switch(d){case 1:w=y.B
break
case 2:w=y.f
break
default:w="mapas/cp/personagem-cp-art-"+d+".jpg"
break}return A.nx(w)},
Od(d,e,f,g,h,i,j,k,l,m,n,o,p,q){return new B.awa(k,f,q,m,l,e,n,h,j,i,o,p,d,g,null)},
hw:function hw(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.f=h
_.r=i
_.w=j
_.x=k},
bKU:function bKU(d,e,f){this.a=d
this.b=e
this.c=f},
aeJ:function aeJ(d,e){this.c=d
this.a=e},
bUp:function bUp(){},
awa:function awa(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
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
bfx:function bfx(){},
bfy:function bfy(d){this.a=d},
bfv:function bfv(){},
bfw:function bfw(d){this.a=d},
aKi:function aKi(d){this.a=d},
aSL:function aSL(d){this.a=d},
bSf(d){var w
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
eyF(d){var w="rosa"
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
adU(d){var w
switch(d.a){case 0:w=D.bs
break
case 1:w=An.qo
break
case 2:w=D.hK
break
case 3:w=D.ov
break
case 4:w=An.Cr
break
case 5:w=D.ov
break
default:w=null}return w},
dR4(d){var w
switch(d.a){case 0:w="Essencial"
break
case 1:w="Alta"
break
default:w=null}return w},
edM(d){var w=A.S("\\d+",!0,!1,!1,!1).bo(d),v=w==null?null:w.b[0]
v=A.b8(v==null?"":v,null)
return v==null?0:v},
ef6(d,e){var w=B.edM(e),v=D.b.q(d).toUpperCase()
if(v==="CPC")return w>=1&&w<=1072&&w!==945
return C.dK0.k(0,v)&&w>=1},
eIT(d){var w
A:{if("termo-chave"===d){w=C.ct
break A}if("condi\xe7\xe3o"===d||"condicao"===d){w=C.ch
break A}if("exce\xe7\xe3o"===d||"excecao"===d){w=C.eO
break A}if("efeito"===d){w=C.lP
break A}if("alcance"===d){w=C.es
break A}w=C.c3
break A}return w},
e8B(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=A.H(x.N,x.oJ)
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
i=B.eIT(A.n(i==null?"":i))
h=A.n(k.h(l,"importancia"))==="essencial"?C.ar:C.bC
k=k.h(l,"anotacao")
n.push(new B.bc(j,i,h,A.n(k==null?"":k)))}}n=A.G(new A.R(n,new B.dxJ(),v),u)
g.m(0,o,n)}if(g.a!==0)$.dUR.m(0,d,g)},
aqy(a6){var w=0,v=A.l(x.H),u=1,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$aqy=A.h(function(a7,a8){if(a7===1){t.push(a8)
w=u}for(;;)switch(w){case 0:a4=a6.length===0?C.cq6:A.a([D.b.q(a6).toLowerCase()],x.s)
j=a4.length,i=x.ea,h=x.j,g=x.N,f=x.z,e=x.f,d=0
case 2:if(!(d<a4.length)){w=4
break}r=a4[d]
if(J.aq(r)===0||$.dUR.V(0,r)){w=3
break}if(!$.e9L.E(0,r)){w=3
break}u=6
w=9
return A.b(A.D6("artigo_estudo_conteudo/grifo/"+A.n(r)),$async$aqy)
case 9:q=a8
if(e.b(q))B.e8B(r,A.bR(q,g,f))
a0=$.b_().b
a0===$&&A.f()
a1=a0.gaL().e.a
if((a1==null?null:a1.r)==null){s=[3]
w=7
break}w=10
return A.b(a0.a0("artigo_estudo_conteudo").az(0,"artigo_numero, grifo_pronto").a9("lei_slug",r).a9("ativo",!0).bA(5000).aF(0,D.bf),$async$aqy)
case 10:p=a8
o=A.H(g,f)
for(a0=J.dv(p,i),a1=A.N(a0),a0=new A.bk(a0,a0.gD(a0),a1.i("bk<b0.E>")),a1=a1.i("b0.E");a0.t();){a2=a0.d
n=a2==null?a1.a(a2):a2
m=J.w(n,"grifo_pronto")
if(h.b(m)&&J.cf(m))J.bn(o,A.n(J.w(n,"artigo_numero")),m)}w=o.a!==0?11:12
break
case 11:B.e8B(r,o)
w=13
return A.b(A.D5("artigo_estudo_conteudo/grifo/"+A.n(r),o),$async$aqy)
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
$.e9L.H(0,r)
w=s.pop()
break
case 8:case 3:a4.length===j||(0,A.I)(a4),++d
w=2
break
case 4:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$aqy,v)},
ePu(d,e){var w,v,u,t,s
if(!B.ef6(d,e))return C.FO
w=B.edM(e)
v=D.b.q(d).toLowerCase()
u=$.dUR.h(0,v)
if(u==null)t=null
else{s=D.b.q(e)
s=A.a6(s.toLowerCase(),"art.","")
s=A.a6(s,"\xba","")
t=u.h(0,A.a6(s," ",""))}if(t!=null)return t
switch(v){case"cp":u=C.cXt.h(0,w)
if(u==null)u=C.FO
break
case"cpc":u=C.cT5.h(0,w)
if(u==null)u=C.FO
break
default:u=C.FO
break}return u},
eRw(d,e,a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=B.ePu(a0,e),f=J.P(g)
if(f.gad(g))return C.abX
w=S.Uc(a1,d)
v=x.s
u=A.a([],v)
for(t=w.length,s=0;s<w.length;w.length===t||(0,A.I)(w),++s)u.push(B.a3Q(w[s].a))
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
if(l===0){r.push(new B.I8(t,new B.kg(j,h,h+p,B.eyF(o),q,"pronto",n,A.a([B.bSf(o),B.dR4(m)],v))))
k=!0
break}++l
i=h+p}++j}}return r},
aZ0(d,e){var w=null,v=e.j(0.16),u=A.p(999),t=A.ah(e.j(0.55),1)
return A.r(w,A.d(d,w,w,w,w,w,A.ae(w,w,e,w,w,w,w,w,w,w,w,11.5,w,w,D.p,w,1.1,!0,w,w,w,w,w,w,w,w),w,w,w),D.h,w,w,new A.u(v,w,t,u,w,w,D.k),w,w,w,w,C.N7,w,w,w)},
ebr(d,e){var w=null
return A.dp(C.aVH,w,new B.dDp(e.a),w,d,!0,!0,!0,C.dGK,w,w,!1,!1,x.H)},
FG:function FG(d,e){this.a=d
this.b=e},
axl:function axl(d,e){this.a=d
this.b=e},
bc:function bc(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
I8:function I8(d,e){this.a=d
this.b=e},
dxJ:function dxJ(){},
axu:function axu(d,e,f){this.c=d
this.d=e
this.a=f},
ay5:function ay5(d,e,f){this.c=d
this.d=e
this.a=f},
bly:function bly(d,e){this.a=d
this.b=e},
dDp:function dDp(d){this.a=d},
dDo:function dDo(d){this.a=d},
qn:function qn(d,e,f){this.c=d
this.d=e
this.a=f},
bcV:function bcV(){},
Yy:function Yy(d,e){this.c=d
this.a=e},
aPP:function aPP(d,e){var _=this
_.d=$
_.cl$=d
_.au$=e
_.c=_.a=null},
cw_:function cw_(d){this.a=d},
apm:function apm(){},
e7l(d,e,f,g,h,i,j,k){return new B.aN7(f,j,k,i,g,h,d,null)},
e6P(d,e,f){return new B.afx(d,f,e,null)},
atX:function atX(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aM8:function aM8(d,e,f){this.c=d
this.d=e
this.a=f},
aHw:function aHw(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.f=f
_.r=g
_.w=h
_.a=i},
agV:function agV(d,e,f){this.c=d
this.d=e
this.a=f},
aKp:function aKp(d,e,f){this.c=d
this.d=e
this.a=f},
aN7:function aN7(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.a=k},
aJw:function aJw(d,e,f){this.c=d
this.d=e
this.a=f},
aI9:function aI9(d,e,f){this.c=d
this.d=e
this.a=f},
afr:function afr(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
ahN:function ahN(d,e){this.c=d
this.a=e},
cg0:function cg0(d){this.a=d},
afx:function afx(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aKe:function aKe(d,e){this.c=d
this.a=e},
c3Z:function c3Z(){},
S2(d,e,f,g,h,i,j,k,l){return new B.aIa(g,h,l,j,f,k,i,e,d,null)},
lj(d,e,f,g,h){return new B.aHx(e,f,d,h,g,null)},
atV:function atV(d,e,f){this.c=d
this.d=e
this.a=f},
atW:function atW(d,e,f){this.c=d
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
aMb:function aMb(d,e){this.c=d
this.a=e},
agX:function agX(d,e){this.c=d
this.a=e},
aKs:function aKs(d,e){this.c=d
this.a=e},
ang:function ang(d,e){this.c=d
this.a=e},
aJy:function aJy(d,e){this.c=d
this.a=e},
aOK:function aOK(d,e){this.c=d
this.a=e},
aMa:function aMa(d,e){this.c=d
this.a=e},
afy:function afy(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
agW:function agW(d,e){this.c=d
this.a=e},
aKr:function aKr(d,e){this.c=d
this.a=e},
aOJ:function aOJ(d,e){this.c=d
this.a=e},
anf:function anf(d,e){this.c=d
this.a=e},
aJx:function aJx(d,e){this.c=d
this.a=e},
aIa:function aIa(d,e,f,g,h,i,j,k,l,m){var _=this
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
c_b:function c_b(d){this.a=d},
aih:function aih(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aWo:function aWo(d){this.a=d},
Ls:function Ls(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
SI:function SI(d,e){this.c=d
this.a=e},
cg6:function cg6(d){this.a=d},
aHx:function aHx(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
agM:function agM(d,e){this.c=d
this.a=e},
c4_:function c4_(){},
a_r:function a_r(d,e){this.a=d
this.b=e},
Rk:function Rk(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aUQ:function aUQ(d){var _=this
_.d=d
_.e=$
_.c=_.a=null},
dos:function dos(d){this.a=d},
dot:function dot(){},
dor:function dor(d,e){this.a=d
this.b=e},
doq:function doq(d,e){this.a=d
this.b=e},
aRQ:function aRQ(d,e,f){this.c=d
this.d=e
this.a=f},
aRS:function aRS(d,e,f){this.c=d
this.d=e
this.a=f},
aRR:function aRR(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
czn:function czn(d){this.a=d},
aMZ:function aMZ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Mb:function Mb(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
af3:function af3(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
a0s:function a0s(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ebD(d){var w=new A.ab(A.a(d.split("\n"),x.s),new B.dEm(),x.gQ).bE(0,new B.dEn())
return!w.gad(0)&&w.cG(0,new B.dEo())},
e1h(d){var w,v,u,t,s,r,q,p,o,n=d.h(0,"corNome"),m=A.n(n==null?"":n)
if(C.my.V(0,m))w=m
else{n=C.QU.gbW(C.QU)
w=n.eD(n,new B.bio(d),new B.bip(d)).a}v=d.h(0,"tags")
u=A.a([],x.s)
t=new B.biq(u)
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
eJm(d,e){return C_.GN(D.C.j(0.58),!0,"Fechar anota\xe7\xe3o do grifo",d,new B.dDu(e),new B.dDv(),D.kp,x.pe)},
dBI(d){var w,v,u,t,s,r,q,p=new A.es(""),o=A.a([],x.t)
for(w=d.length,v=!0,u=0;u<w;++u){t=d[u].toLowerCase()
s=C.cTi.h(0,t)
t=s==null?t:s
if(t.length===0)continue
r=A.S("[a-z0-9]",!0,!1,!1,!1)
if(!r.b.test(t)){if(!v){p.a+=" "
o.push(u)
v=!0}continue}p.a+=t
o.push(u)
v=!1}w=p.a
q=w.charCodeAt(0)==0?w:w
if(D.b.cJ(q," ")){q=D.b.Z(q,0,q.length-1)
o.pop()}return new A.aQr(o,q)},
eHv(d,e){var w,v,u,t,s,r,q,p=A.a([],x.db)
for(w=A.S("[a-z0-9]+",!0,!1,!1,!1).hL(0,d),w=new A.o4(w.a,w.b,w.c),v=x.F;w.t();){u=w.d
t=(u==null?v.a(u):u).b
s=t[0]
s.toString
r=t.index
q=e[r]
p.push(new A.aQP(e[r+t[0].length-1]+1,q,s))}return p},
ePg(b0,b1,b2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8={},a9=S.Uc(b0,b2)
if(a9.length===0||D.b.q(b1).length===0)return C.dFQ
w=x.s
v=A.a([],w)
for(u=a9.length,t=0;t<a9.length;a9.length===u||(0,A.I)(a9),++t)v.push(B.a3Q(a9[t].a))
s=B.dBI(b1).b
a8.a=null
for(u=J.aj(C.my.gbX(C.my));u.t();){r=u.gC(u)
q=A.S("\\b"+r+"\\b",!0,!1,!1,!1)
if(q.b.test(s)){a8.a=r
u=A.S("\\b(?:de|em|na cor|com a cor)?\\s*"+r+"\\b",!0,!1,!1,!1)
p=A.a6(s,u," ")
s=p
break}}u=D.b.cI(s,A.S("^(por favor )?(grifa|grifar|grife|marca|marcar|marque|destaca|destacar|destaque|sublinha|sublinhar) (o |a |esse |essa |este |esta )?(trecho |texto |parte )?(que diz |que fala )?",!0,!1,!1,!1),"")
r=A.S("\\s+",!0,!1,!1,!1)
s=D.b.q(A.a6(u,r," "))
if(s.length===0)return new B.En(C.lx,a8.a)
o=new B.dKq(a8,v)
n=new B.dKo(v)
m=A.S("^(?:do|desde o|desde a) (?:inicio|comeco) ate (.+)$",!0,!1,!1,!1).bo(s)
if(m!=null){u=m.b[1]
u.toString
l=n.$1(D.b.q(u))
if(l!=null){w=l.a
return new B.En(o.$4(0,0,w[3],w[0]),a8.a)}}k=A.S("^de (.+?) ate (.+)$",!0,!1,!1,!1).bo(s)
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
return new B.En(o.$4(v,w,u[3],u[0]),a8.a)}}h=n.$1(s)
if(h!=null){w=h.a
return new B.En(o.$4(w[2],w[1],w[3],w[0]),a8.a)}u=x.nn
g=A.G(new A.R(A.a(s.split(" "),w),new B.dKp(),u),u.i("J.E"))
for(f=-1,e=0,d=0,a0=0,a1=0;a1<v.length;++a1){a2=B.dBI(v[a1])
a3=B.eHv(a2.b,a2.a)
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
if(w)return new B.En(o.$4(f,e,f,d),a8.a)
return new B.En(C.lx,a8.a)},
a3Q(d){var w=Ae.dXc(d,D.bT)
return new A.ab(w,new B.dO2(),A.a2(w).i("ab<1,c>")).hR(0)},
e9p(d){var w,v,u,t,s=new A.es("")
for(w=new A.abW(d.toLowerCase());w.t();){v=w.d
if(v>=768&&v<=879)continue
u=A.fb(v)
t=C.cXd.h(0,u)
if(t==null)t=u
s.a+=t}w=s.a
t=A.S("\\s+",!0,!1,!1,!1)
return D.b.q(A.a6(w.charCodeAt(0)==0?w:w,t," "))},
eQ3(a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=B.e9p(a2),a0=d.length
if(a0===0)return C.Q3
w=A.a([],x.oG)
v=S.Uc(a1,a3)
for(u=x.t,t=0;t<v.length;++t){s=B.a3Q(v[t].a)
r=new A.es("")
q=A.a([],u)
p=A.a([],u)
for(o=new A.abW(s),n=0;o.t();n=l){m=A.fb(o.d)
l=n+m.length
k=D.b.q(m).length===0?" ":B.e9p(m)
j=k.length
if(j!==0){if(k===" "){i=r.a
i=i.length!==0&&D.b.cJ(i.charCodeAt(0)==0?i:i," ")}else i=!1
if(!i){r.a+=k
for(h=0;h<j;++h){q.push(n)
p.push(l)}}}}o=r.a
g=o.charCodeAt(0)==0?o:o
for(o=g.length-a0,f=0;f<=o;){e=D.b.iR(g,d,f)
if(e<0)break
f=e+a0
w.push(new B.az2(t,q[e],p[f-1]))}}return w},
dXd(a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=Ae.dXc(a0,a1),f=new A.ab(g,new B.dNJ(),A.a2(g).i("ab<1,c>")).hR(0),e=A.a2(a2).i("R<1>"),d=A.G(new A.R(a2,new B.dNK(f),e),e.i("J.E"))
if(d.length===0)return g
w=A.a([],x.t)
for(e=g.length,v=0,u=0;u<g.length;g.length===e||(0,A.I)(g),++u){t=g[u].b
v+=(t==null?"":t).length
w.push(v)}s=new B.dNL(g)
r=new B.dNM()
e=f.length
t=A.dU([0,e],x.S)
t.v(0,w)
for(q=d.length,u=0;u<d.length;d.length===q||(0,A.I)(d),++u){p=d[u]
t.E(0,D.m.U(p.b,0,e))
t.E(0,D.m.U(p.c,0,e))}o=A.G(t,t.$ti.c)
D.c.eg(o)
n=A.a([],x.mH)
for(m=0;l=m+1,l<o.length;m=l){k=o[m]
j=o[l]
if(j<=k)continue
for(e=d.length,i=h,u=0;u<d.length;d.length===e||(0,A.I)(d),++u){p=d[u]
t=p.b
if(t>k||p.c<j)continue
q=!0
if(i!=null)if(!(r.$1(p)>r.$1(i)))t=J.B(r.$1(p),r.$1(i))&&p.c-t<i.c-i.b
else t=q
else t=q
if(t)i=p}e=D.b.Z(f,k,j)
if(i==null)t=h
else{t=C.my.h(0,i.d)
if(t==null)t=C.LJ}t=s.$2(k,t)
n.push(new A.bm(e,h,h,D.a3,h,h,h,h,h,h,t))}return n},
eP8(d,e,f,g,h){var w,v,u,t,s,r,q,p=S.Uc(d,f),o=p.length
if(o===0)return-1
if(o===1)return 0
o=h.length
if(o!==0){w=o-1
for(v=0;v<o;++v)if(g<h[v].a){w=v
break}u=(w+0.5)/o}else u=D.l.U(e,0,1)
o=A.a([],x.t)
for(t=p.length,s=0;s<p.length;p.length===t||(0,A.I)(p),++s)o.push(D.b.q(B.a3Q(p[s].a)).length+8)
r=D.c.ca(o,0,new B.dJX())
for(t=p.length,q=0,v=0;v<t;++v){q+=o[v]
if(u<=q/r)return v}return t-1},
dEm:function dEm(){},
dEn:function dEn(){},
dEo:function dEo(){},
kg:function kg(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bio:function bio(d){this.a=d},
bip:function bip(d){this.a=d},
biq:function biq(d){this.a=d},
arF:function arF(d,e){this.a=d
this.b=e},
abM:function abM(d,e){this.a=d
this.b=e},
dDu:function dDu(d){this.a=d},
dDv:function dDv(){},
Oq:function Oq(d,e){this.c=d
this.a=e},
ahE:function ahE(d){var _=this
_.d=$
_.e=d
_.r=_.f=$
_.c=_.a=null},
cfC:function cfC(d){this.a=d},
cfD:function cfD(d,e){this.a=d
this.b=e},
cfH:function cfH(d){this.a=d},
cfI:function cfI(d,e){this.a=d
this.b=e},
cfG:function cfG(d,e){this.a=d
this.b=e},
cfJ:function cfJ(d,e){this.a=d
this.b=e},
cfF:function cfF(d,e){this.a=d
this.b=e},
cfE:function cfE(d){this.a=d},
cfK:function cfK(d){this.a=d},
cfL:function cfL(d){this.a=d},
cfM:function cfM(d,e){this.a=d
this.b=e},
cfN:function cfN(d,e){this.a=d
this.b=e},
cfO:function cfO(d){this.a=d},
cfP:function cfP(d,e){this.a=d
this.b=e},
En:function En(d,e){this.a=d
this.b=e},
dKq:function dKq(d,e){this.a=d
this.b=e},
dKo:function dKo(d){this.a=d},
dKp:function dKp(){},
dO2:function dO2(){},
az2:function az2(d,e,f){this.a=d
this.b=e
this.c=f},
dNJ:function dNJ(){},
dNK:function dNK(d){this.a=d},
dNL:function dNL(d){this.a=d},
dNM:function dNM(){},
dJX:function dJX(){},
adK:function adK(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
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
anq:function anq(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.y=_.x=_.w=_.r=null
_.z=!1
_.Q=null
_.at=_.as=-1
_.c=_.a=null},
dun:function dun(d){this.a=d},
duo:function duo(){},
dud:function dud(d,e,f){this.a=d
this.b=e
this.c=f},
due:function due(d,e,f){this.a=d
this.b=e
this.c=f},
dug:function dug(d,e,f){this.a=d
this.b=e
this.c=f},
duh:function duh(d){this.a=d},
duf:function duf(d){this.a=d},
duc:function duc(){},
dub:function dub(d,e,f){this.a=d
this.b=e
this.c=f},
dua:function dua(d,e,f){this.a=d
this.b=e
this.c=f},
dut:function dut(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dus:function dus(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dup:function dup(d){this.a=d},
duq:function duq(d){this.a=d},
dur:function dur(d){this.a=d},
dum:function dum(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
duj:function duj(d){this.a=d},
duk:function duk(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dui:function dui(d){this.a=d},
dul:function dul(){},
a8l:function a8l(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aOQ:function aOQ(d,e,f){this.b=d
this.c=e
this.a=f},
ctl:function ctl(d,e){this.a=d
this.b=e},
vb(d,e){var w,v,u,t,s
for(w=e.length,v=J.P(d),u=0;u<e.length;e.length===w||(0,A.I)(e),++u){t=v.h(d,e[u])
s=typeof t=="string"?D.b.q(t):""
if(s.length!==0)return s}return""},
dUW(d,e,f){var w,v=x.s,u=B.vb(d,A.a(["imagem_url","imagem","midia_url"],v))
if(u.length===0){u=e.h(0,B.vb(d,A.a(["id","cena"],v)))
if(u==null)u=""}if(u.length===0){w=B.vb(d,A.a(["imagem_arquivo","arquivo"],v))
if(w.length!==0&&f.length!==0)u="aulas-artigo/"+f+"/"+w}return new B.Pp(B.vb(d,A.a(["titulo","nome"],v)),B.vb(d,A.a(["narracao","texto","corpo","conteudo"],v)),B.vb(d,A.a(["destaque","trecho_artigo","trecho"],v)),A.nx(u),A.nx(B.vb(d,A.a(["audio_url","audio"],v))))},
eGa(d){var w,v,u,t,s,r=x.N,q=A.H(r,r)
if(x.j.b(d))for(r=J.aj(d),w=x.f,v=x.s;r.t();){u=r.gC(r)
if(w.b(u)){t=B.vb(u,A.a(["cena","id"],v))
s=B.vb(u,A.a(["url","imagem_url"],v))
if(t.length!==0&&s.length!==0)q.m(0,t,s)}}return q},
aYI(a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=a1
if(typeof a0=="string"&&D.b.q(a0).length!==0)try{a0=D.R.bu(0,a0,null)}catch(w){return C.lV}v=x.j
if(v.b(a0)){v=A.a([],x.A)
for(u=J.aj(a0),t=x.f;u.t();){s=u.gC(u)
if(t.b(s))v.push(B.dUW(s,D.cw,""))}u=x.iE
r=A.G(new A.R(v,new B.dAx(),u),u.i("J.E"))
return new B.zP("",r,"")}u=x.f
if(!u.b(a0))return C.lV
t=a0
q=x.s
p=B.vb(t,A.a(["lei_slug","slug"],q))
o=p.length!==0?p:a4
n=x.N
n=A.c9(a3,n,n)
m=J.P(t)
n.v(0,B.eGa(m.h(t,"imagens")))
l=A.nx(B.vb(t,A.a(["audio_url","audio"],q)))
for(k=["conteudo","aula_json","aula","aula_paginas"],j=k.length,i=0;i<j;++i){h=m.h(t,k[i])
if(u.b(h)||v.b(h)||typeof h=="string"){g=B.aYI(h,a2,n,o)
if(g.gnD()){f=B.vb(t,A.a(["titulo","nome"],q))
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
if(u.b(s))m.push(B.dUW(s,n,o))}v=x.iE
r=A.G(new A.R(m,new B.dAy(),v),v.i("J.E"))
if(r.length===0&&B.vb(t,A.a(["narracao","texto","corpo"],q)).length!==0)r.push(B.dUW(t,n,o))
return new B.zP(B.vb(t,A.a(["titulo","nome"],q)),r,l)},
eKM(d,e){var w
if(D.b.q(d).toLowerCase()!=="cp")return""
w=A.b8(B.GD(e,!1),null)
if(w==null||w<1||w>10)return""
return"assets/aulas-artigo/cp/cp-art-"+A.n(w)+".json"},
eKr(d,e,f){var w,v,u=D.b.q(f).toLowerCase(),t=B.GD(d,e)
if(u.length===0||t.length===0)return A.ds(C.lV,x.T)
w=u+"|"+t
v=$.dy7.h(0,w)
if(v!=null)return A.ds(v,x.T)
return $.e8J.bm(0,w,new B.dFc(u,t,w,d))},
eJa(d){var w
switch(d){case"cp":w=C.cCH
break
case"codigo-penal":w=C.cu9
break
default:w=A.a([d],x.s)
break}return w},
eJ9(d){var w=A.b8(d,null)
if(w!=null&&w>=1&&w<=9)return A.a([d,A.n(w)+"\xba"],x.s)
return A.a([d],x.s)},
TL(d,e){return B.eDM(d,e)},
eDM(d,e){var w=0,v=A.l(x.T),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$TL=A.h(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:t=4
j=$.b_().b
j===$&&A.f()
w=7
return A.b(j.a0("aulas_artigo").iJ(0).ih("lei_slug",B.eJa(d)).ih("artigo_numero",B.eJ9(e)).a9("ativo",!0).bA(1).eq().aF(0,D.fa),$async$TL)
case 7:r=a1
w=r!=null?8:9
break
case 8:q=B.aYI(r,"supabase",D.cw,"")
w=q.gnD()?10:11
break
case 10:$.dy7.m(0,d+"|"+e,q)
w=12
return A.b(A.D5("aulas_artigo/"+d+"/"+e,r),$async$TL)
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
h=j.gaL().e.a
if((h==null?null:h.r)==null){u=C.lV
w=1
break}w=17
return A.b(j.a0("artigo_estudo_conteudo").iJ(0).a9("lei_slug",d).a9("artigo_numero",e).a9("ativo",!0).eq().aF(0,D.fa),$async$TL)
case 17:n=a1
if(n==null){u=C.lV
w=1
break}m=B.aYI(n,"supabase",D.cw,"")
if(!m.gnD()){u=C.lV
w=1
break}$.dy7.m(0,d+"|"+e,m)
w=18
return A.b(A.D5("aulas_artigo/"+d+"/"+e,n),$async$TL)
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
u=C.lV
w=1
break
w=16
break
case 13:w=2
break
case 16:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$TL,v)},
aYn(d,e){var w=0,v=A.l(x.T),u,t=2,s=[],r,q,p,o,n
var $async$aYn=A.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:o=B.eKM(d,e)
if(J.aq(o)===0){u=C.lV
w=1
break}t=4
w=7
return A.b($.p9().wv(o),$async$aYn)
case 7:r=g
q=B.aYI(r,"local",D.cw,"")
u=q
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
u=C.lV
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$aYn,v)},
Pp:function Pp(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
zP:function zP(d,e,f){this.a=d
this.b=e
this.c=f},
b3F:function b3F(){},
dAx:function dAx(){},
dAy:function dAy(){},
dFc:function dFc(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
QQ:function QQ(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.r=g
_.a=h},
am4:function am4(d){var _=this
_.d=d
_.e=null
_.f=!0
_.r=0
_.c=_.a=null},
cNO:function cNO(d){this.a=d},
cNP:function cNP(d,e){this.a=d
this.b=e},
cNQ:function cNQ(){},
cNR:function cNR(d,e){this.a=d
this.b=e},
cNS:function cNS(d){this.a=d},
cNT:function cNT(d){this.a=d},
cNU:function cNU(d){this.a=d},
cNW:function cNW(d){this.a=d},
cNY:function cNY(d){this.a=d},
cNV:function cNV(d,e){this.a=d
this.b=e},
cNX:function cNX(d,e,f){this.a=d
this.b=e
this.c=f},
I4:function I4(d,e,f){this.a=d
this.b=e
this.c=f},
Rp:function Rp(d,e,f){this.c=d
this.d=e
this.a=f},
aV_:function aV_(){this.c=this.a=null},
dtj:function dtj(d){this.a=d},
dtk:function dtk(d){this.a=d},
b_I(d,e,f){return B.eTz(d,e,f)},
eTz(d,e,f){var w=0,v=A.l(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h
var $async$b_I=A.h(function(g,a0){if(g===1){s.push(a0)
w=t}for(;;)switch(w){case 0:j=A_.mN()
i=j
if(i==null)p=null
else{i=i.gaL().e.a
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
n=F.b_N(e.c)
m=n.length<=140?n:D.b.Z(n,0,140)
l=x.N
w=10
return A.b(o.hc(A.a5(["user_id",r,"tabela_codigo",i,"numero_artigo",q,"conteudo_preview",m,"artigo_id",i+"::"+A.n(q)],l,l),"user_id,tabela_codigo,numero_artigo"),$async$b_I)
case 10:w=8
break
case 9:w=11
return A.b(j.a0("artigos_favoritos").hj(0).a9("user_id",r).a9("tabela_codigo",i).a9("numero_artigo",q),$async$b_I)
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
return A.k($async$b_I,v)},
dEk(d,e){return B.eJP(d,e)},
eJP(d,e){var w=0,v=A.l(x.fU),u,t=2,s=[],r,q,p,o,n,m,l
var $async$dEk=A.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:n=A_.mN()
m=n
if(m==null)p=null
else{m=m.gaL().e.a
m=m==null?null:m.r
p=m==null?null:m.a}r=p
if(n==null||r==null){u=null
w=1
break}t=4
m=n.a0("artigos_favoritos").az(0,"id").a9("user_id",r).a9("tabela_codigo",d.r)
w=7
return A.b(m.a9("numero_artigo",D.b.q(A.a6(e.a,"Art.",""))).eq(),$async$dEk)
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
return A.k($async$dEk,v)},
dEl(d,e){return B.eJQ(d,e)},
eJQ(d,e){var w=0,v=A.l(x.fU),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$dEl=A.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:m=A_.mN()
l=m
if(l==null)o=null
else{l=l.gaL().e.a
l=l==null?null:l.r
o=l==null?null:l.a}r=o
if(m==null||r==null){u=null
w=1
break}t=4
l=m.a0("artigos_grifos").az(0,"highlights").a9("user_id",r).a9("tabela_codigo",d.r)
w=7
return A.b(l.a9("numero_artigo",D.b.q(A.a6(e.a,"Art.",""))).eq(),$async$dEl)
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
return A.k($async$dEl,v)},
a3N(d,e,f){return B.eTA(d,e,f)},
eTA(a4,a5,a6){var w=0,v=A.l(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$a3N=A.h(function(a7,a8){if(a7===1){s.push(a8)
w=t}for(;;)switch(w){case 0:a1=A_.mN()
a2=a1
if(a2==null)g=null
else{a2=a2.gaL().e.a
a2=a2==null?null:a2.r
g=a2==null?null:a2.a}r=g
if(a1==null||r==null){u=!1
w=1
break}q=D.b.q(A.a6(a5.a,"Art.",""))
t=4
a2=a4.r
w=7
return A.b(a1.a0("artigos_grifos").az(0,"highlights").a9("user_id",r).a9("tabela_codigo",a2).a9("numero_artigo",q).eq(),$async$a3N)
case 7:p=a8
f=p
o=f==null?null:J.w(f,"highlights")
n=[]
if(x.j.b(o))for(f=J.aj(o),e=x.f;f.t();){m=f.gC(f)
if(e.b(m)){d=J.w(m,"origem")
d=A.n(d==null?"":d)==="ia"}else d=!1
if(d)J.bh(n,m)}l=n
k=[]
for(j=0,n=J.P(a6),f=x.N,e=x.z,d="flutter-"+a2+"::";j<n.gD(a6);++j){i=A.H(f,e)
J.bn(i,"id",d+A.n(q)+"::"+A.n(j))
J.ej(i,n.h(a6,j).apl())
J.bh(k,i)}J.ej(k,l)
h=k
w=J.aq(h)===0?8:10
break
case 8:w=11
return A.b(a1.a0("artigos_grifos").hj(0).a9("user_id",r).a9("tabela_codigo",a2).a9("numero_artigo",q),$async$a3N)
case 11:w=9
break
case 10:w=12
return A.b(a1.a0("artigos_grifos").hc(A.a5(["user_id",r,"tabela_codigo",a2,"numero_artigo",q,"artigo_id",a2+"::"+A.n(q),"highlights",h,"updated_at",new A.aK(Date.now(),0,!1).cK().c4()],f,x.K),"user_id,tabela_codigo,numero_artigo"),$async$a3N)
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
return A.k($async$a3N,v)},
dJU(d,e){return B.eP7(d,e)},
eP7(d,e){var w=0,v=A.l(x.iq),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$dJU=A.h(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:h=A_.mN()
g=h
if(g==null)m=null
else{g=g.gaL().e.a
g=g==null?null:g.r
m=g==null?null:g.a}r=m
if(h==null||r==null){u=null
w=1
break}t=4
g=h.a0("artigos_grifos").az(0,"highlights").a9("user_id",r).a9("tabela_codigo",d.r)
w=7
return A.b(g.a9("numero_artigo",D.b.q(A.a6(e.a,"Art.",""))).eq(),$async$dJU)
case 7:q=a1
g=q
p=g==null?null:J.w(g,"highlights")
if(!x.j.b(p)){u=C.lx
w=1
break}o=A.a([],x.Z)
for(g=J.aj(p),l=x.f,k=x.N,j=x.z;g.t();){n=g.gC(g)
if(l.b(n))J.bh(o,B.e1h(A.bR(n,k,j)))}o=o
g=A.a2(o).i("R<1>")
o=A.G(new A.R(o,new B.dJV(),g),g.i("J.E"))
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
return A.k($async$dJU,v)},
dJV:function dJV(){},
eax(d,e,f){var w,v,u,t,s,r,q,p
if(f)for(w=[d.toLowerCase(),e.toLowerCase()],v=w.length,u=0;u<v;++u)if(C.ali.V(0,w[u]))return"constituicao/cf88-adct"
for(w=[d.toLowerCase(),e.toLowerCase()],v=w.length,u=0;u<v;++u){t=w[u]
s=C.ali.h(0,t)
if(s!=null)return"constituicao/"+s
r=C.cUc.h(0,t)
if(r!=null)return"codigos/"+r
q=C.d0b.h(0,t)
if(q!=null)return"estatutos/"+q
p=C.cT6.h(0,t)
if(p!=null)return"leis/"+p}return null},
e8V(d){var w,v,u,t=null,s=A.a6(d,"\xba",""),r=A.fW(A.a6(s,"\xb0",""),A.S("(\\d)\\.(\\d)",!0,!1,!1,!1),new B.dyt(),t),q=A.S("(?:art(?:igo)?\\.?\\s*)?(\\d+)(?:\\s*[-\u2013\u2014]\\s*([A-Za-z]))?",!1,!1,!1,!1).bo(r)
if(q==null)return t
s=q.b
w=s[1]
v=A.b8(w==null?"":w,t)
if(v==null||v<=0)return t
u=s[2]
s=u==null||u.length===0
w=A.n(v)
return s?w:w+"-"+u.toLowerCase()},
eEm(d){var w,v,u,t,s,r=null,q=A.jA(d),p=q==null?r:q.geH(q)
q=D.c.gam((p==null?d:p).split("/"))
w=A.S("\\.(mp3|wav|m4a|ogg)$",!0,!1,!1,!1)
v=A.a6(q.toLowerCase(),w,"")
q=A.S("_\\d{10,}$",!0,!1,!1,!1)
v=A.fW(A.a6(v,q,""),A.S("(\\d)\\.(\\d)",!0,!1,!1,!1),new B.dys(),r)
u=A.S("(?:art(?:igo)?)?[\\s_.-]*(\\d+)(?:[\\s_.-]*([a-z]))?(?:\\b|_|$)",!0,!1,!1,!1).bo(v)
if(u==null)return r
q=u.b
w=q[1]
t=A.b8(w==null?"":w,r)
if(t==null||t<=0)return r
s=q[2]
q=s==null||s.length===0
w=A.n(t)
return q?w:w+"-"+s},
eUq(d,e,f,g){var w,v,u,t=B.eax(e,g,d),s=B.e8V(f)
if(t==null||s==null)return null
w=s.split("-")
v=A.eT(D.c.gN(w),null,null)
u=w.length>1?"-"+w[1].toUpperCase():""
return"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/narracoes/"+t+"/"+("Art.%20"+D.b.aN(D.m.n(v),4,"0")+u+".mp3")},
eRx(d,e,f,g,h){var w,v=A.lq(f),u=B.e8V(g),t=B.eax(e,h,d),s=A.jA(v),r=s==null?null:s.geH(s)
if(r==null)r=""
w=t==null||D.b.k(r,"/narracoes/"+t+"/")
if((D.b.O(v,"https://")||D.b.O(v,"http://"))&&!D.b.k(v,"izspjvegxdfgkgibpyst.supabase.co")&&u!=null&&B.eEm(v)===u&&w)return v
return B.eUq(d,e,g,h)},
dyt:function dyt(){},
dys:function dys(){},
eCt(){return A.dX("artigo_praticar_cp","")},
ZX:function ZX(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
bMU:function bMU(d){this.a=d},
a_0:function a_0(d,e){this.c=d
this.a=e},
bO6:function bO6(d){this.a=d},
exH(d,e,f,g){return new B.KN(f,g,e,d,null)},
ewF(d,e,f){return new B.K1(f,d,e,null)},
B7:function B7(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
Lu:function Lu(d){this.a=d},
aHA:function aHA(d,e){var _=this
_.d=$
_.cl$=d
_.au$=e
_.c=_.a=null},
KN:function KN(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
amR:function amR(d,e,f,g,h){var _=this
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
dfN:function dfN(d){this.a=d},
dfM:function dfM(d){this.a=d},
df2:function df2(){},
df3:function df3(){},
deR:function deR(d,e){this.a=d
this.b=e},
df_:function df_(d){this.a=d},
df0:function df0(d,e){this.a=d
this.b=e},
df1:function df1(d){this.a=d},
deT:function deT(){},
deS:function deS(d,e){this.a=d
this.b=e},
dfj:function dfj(d,e){this.a=d
this.b=e},
dfr:function dfr(d){this.a=d},
dfg:function dfg(){},
dff:function dff(d){this.a=d},
dfa:function dfa(d,e){this.a=d
this.b=e},
dfb:function dfb(d,e){this.a=d
this.b=e},
dfd:function dfd(d){this.a=d},
dfc:function dfc(d,e){this.a=d
this.b=e},
dfe:function dfe(d){this.a=d},
dfh:function dfh(){},
dfi:function dfi(d){this.a=d},
df9:function df9(d){this.a=d},
df8:function df8(d){this.a=d},
df7:function df7(d,e){this.a=d
this.b=e},
df4:function df4(d){this.a=d},
df5:function df5(d){this.a=d},
df6:function df6(d,e){this.a=d
this.b=e},
dfo:function dfo(d){this.a=d},
dfn:function dfn(d,e){this.a=d
this.b=e},
dfp:function dfp(d,e){this.a=d
this.b=e},
dfm:function dfm(d,e){this.a=d
this.b=e},
dfq:function dfq(d){this.a=d},
dfl:function dfl(d,e){this.a=d
this.b=e},
dfk:function dfk(){},
deV:function deV(d){this.a=d},
deW:function deW(d){this.a=d},
deX:function deX(d){this.a=d},
deY:function deY(d){this.a=d},
deZ:function deZ(d){this.a=d},
deU:function deU(d){this.a=d},
dfw:function dfw(d){this.a=d},
dfx:function dfx(d){this.a=d},
dfv:function dfv(d){this.a=d},
dfy:function dfy(d){this.a=d},
dfu:function dfu(d){this.a=d},
dfE:function dfE(d){this.a=d},
dfF:function dfF(d){this.a=d},
dfG:function dfG(d){this.a=d},
dft:function dft(d,e){this.a=d
this.b=e},
dfH:function dfH(d){this.a=d},
dfI:function dfI(d){this.a=d},
dfJ:function dfJ(d){this.a=d},
dfK:function dfK(d){this.a=d},
dfL:function dfL(d){this.a=d},
dfz:function dfz(d){this.a=d},
dfs:function dfs(d,e){this.a=d
this.b=e},
dfA:function dfA(d){this.a=d},
dfB:function dfB(d){this.a=d},
dfC:function dfC(d){this.a=d},
dfD:function dfD(d){this.a=d},
K1:function K1(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
alZ:function alZ(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
cI3:function cI3(d){this.a=d},
cI4:function cI4(){},
cHL:function cHL(d){this.a=d},
cHM:function cHM(d,e){this.a=d
this.b=e},
cHN:function cHN(d){this.a=d},
cHS:function cHS(){},
cHy:function cHy(d,e){this.a=d
this.b=e},
cGP:function cGP(d){this.a=d},
cGQ:function cGQ(d){this.a=d},
cI5:function cI5(d){this.a=d},
cHR:function cHR(d,e){this.a=d
this.b=e},
cI9:function cI9(d,e){this.a=d
this.b=e},
cIc:function cIc(d){this.a=d},
cHz:function cHz(d,e){this.a=d
this.b=e},
cHA:function cHA(d){this.a=d},
cIB:function cIB(d){this.a=d},
cHQ:function cHQ(d,e){this.a=d
this.b=e},
cHV:function cHV(d){this.a=d},
cHU:function cHU(){},
cHW:function cHW(d,e,f){this.a=d
this.b=e
this.c=f},
cHT:function cHT(){},
cHX:function cHX(d,e,f){this.a=d
this.b=e
this.c=f},
cHY:function cHY(d,e){this.a=d
this.b=e},
cHZ:function cHZ(d,e){this.a=d
this.b=e},
cI1:function cI1(d,e){this.a=d
this.b=e},
cI_:function cI_(d){this.a=d},
cI0:function cI0(d,e){this.a=d
this.b=e},
cI2:function cI2(d,e){this.a=d
this.b=e},
cH7:function cH7(d,e){this.a=d
this.b=e},
cGY:function cGY(d){this.a=d},
cGZ:function cGZ(d,e,f){this.a=d
this.b=e
this.c=f},
cH_:function cH_(d,e){this.a=d
this.b=e},
cGX:function cGX(d){this.a=d},
cH0:function cH0(d,e){this.a=d
this.b=e},
cGW:function cGW(d){this.a=d},
cH1:function cH1(d,e){this.a=d
this.b=e},
cH2:function cH2(d,e){this.a=d
this.b=e},
cGV:function cGV(d){this.a=d},
cH3:function cH3(d,e){this.a=d
this.b=e},
cGU:function cGU(d){this.a=d},
cGR:function cGR(){},
cH4:function cH4(d,e){this.a=d
this.b=e},
cGT:function cGT(d){this.a=d},
cH5:function cH5(d,e){this.a=d
this.b=e},
cGS:function cGS(d){this.a=d},
cH6:function cH6(d,e){this.a=d
this.b=e},
cHw:function cHw(d){this.a=d},
cHx:function cHx(d){this.a=d},
cHs:function cHs(d){this.a=d},
cHt:function cHt(d,e){this.a=d
this.b=e},
cHr:function cHr(){},
cHu:function cHu(d,e){this.a=d
this.b=e},
cHq:function cHq(){},
cHv:function cHv(d,e){this.a=d
this.b=e},
cHp:function cHp(d){this.a=d},
cIa:function cIa(d){this.a=d},
cId:function cId(d,e){this.a=d
this.b=e},
cH8:function cH8(d,e){this.a=d
this.b=e},
cH9:function cH9(d,e){this.a=d
this.b=e},
cI7:function cI7(d){this.a=d},
cI8:function cI8(){},
cHO:function cHO(d,e,f){this.a=d
this.b=e
this.c=f},
cHP:function cHP(d,e,f){this.a=d
this.b=e
this.c=f},
cHE:function cHE(d){this.a=d},
cHF:function cHF(d){this.a=d},
cHI:function cHI(d){this.a=d},
cHB:function cHB(d,e){this.a=d
this.b=e},
cHH:function cHH(d){this.a=d},
cHC:function cHC(d,e){this.a=d
this.b=e},
cHG:function cHG(d){this.a=d},
cHD:function cHD(d){this.a=d},
cHJ:function cHJ(d){this.a=d},
cHK:function cHK(d){this.a=d},
cIb:function cIb(d,e){this.a=d
this.b=e},
cI6:function cI6(d){this.a=d},
cHo:function cHo(d,e,f){this.a=d
this.b=e
this.c=f},
cHf:function cHf(d,e){this.a=d
this.b=e},
cHe:function cHe(d){this.a=d},
cHg:function cHg(d,e){this.a=d
this.b=e},
cHh:function cHh(d,e){this.a=d
this.b=e},
cHd:function cHd(d,e){this.a=d
this.b=e},
cHi:function cHi(){},
cHj:function cHj(d,e,f){this.a=d
this.b=e
this.c=f},
cHc:function cHc(d,e){this.a=d
this.b=e},
cHk:function cHk(d,e,f){this.a=d
this.b=e
this.c=f},
cHb:function cHb(d){this.a=d},
cHl:function cHl(){},
cHm:function cHm(d,e,f){this.a=d
this.b=e
this.c=f},
cHa:function cHa(d){this.a=d},
cHn:function cHn(d,e){this.a=d
this.b=e},
cIm:function cIm(d){this.a=d},
cIl:function cIl(d,e){this.a=d
this.b=e},
cIn:function cIn(d){this.a=d},
cIk:function cIk(d){this.a=d},
cIo:function cIo(d){this.a=d},
cIt:function cIt(d,e){this.a=d
this.b=e},
cIj:function cIj(d,e){this.a=d
this.b=e},
cIu:function cIu(d){this.a=d},
cIv:function cIv(d){this.a=d},
cIw:function cIw(d){this.a=d},
cIi:function cIi(d){this.a=d},
cIA:function cIA(d){this.a=d},
cIh:function cIh(d){this.a=d},
cIx:function cIx(d){this.a=d},
cIy:function cIy(d){this.a=d},
cIz:function cIz(d){this.a=d},
cIp:function cIp(d){this.a=d},
cIq:function cIq(d){this.a=d},
cIr:function cIr(d){this.a=d},
cIg:function cIg(d){this.a=d},
cIs:function cIs(d,e){this.a=d
this.b=e},
cIe:function cIe(d,e){this.a=d
this.b=e},
cIf:function cIf(d){this.a=d},
QP:function QP(d,e,f){this.c=d
this.d=e
this.a=f},
aU5:function aU5(){this.c=this.a=null},
cNZ:function cNZ(d){this.a=d},
cO_:function cO_(d,e,f){this.a=d
this.b=e
this.c=f},
aow:function aow(){},
awf:function awf(d,e){this.c=d
this.a=e},
e6m(d){var w,v,u,t,s,r,q,p,o,n=d.h(0,"videoId")
if(n==null)n=d.h(0,"video_id")
w=B.Mo(n==null?d.h(0,"id"):n)
n=d.h(0,"thumb")
if(n==null)n=d.h(0,"thumbnail")
v=B.Mo(n==null?d.h(0,"capa"):n)
u=d.h(0,"thumbnails")
if(v.length===0&&x.f.b(u))for(n=x.f,t=J.P(u),s=0;s<3;++s){r=t.h(u,C.cwR[s])
if(n.b(r)){q=J.w(r,"url")
q=q==null?null:D.b.q(J.a1(q))
q=(q==null?"":q).length!==0}else q=!1
if(q){n=J.w(r,"url")
v=n==null?null:D.b.q(J.a1(n))
if(v==null)v=""
break}}n=d.h(0,"titulo")
if(n==null)n=d.h(0,"title")
n=B.dUj(B.Mo(n==null?d.h(0,"nome"):n))
t=d.h(0,"canal")
if(t==null)t=d.h(0,"channelTitle")
t=B.dUj(B.Mo(t==null?d.h(0,"channel"):t))
q=d.h(0,"duracaoSegundos")
if(q==null)q=d.h(0,"duracao_segundos")
q=B.e9S(q==null?d.h(0,"duracao"):q)
p=d.h(0,"publicadoEm")
p=A.e6(B.Mo(p==null?d.h(0,"publishedAt"):p))
o=d.h(0,"visualizacoes")
if(o==null)o=d.h(0,"viewCount")
return new B.mG(w,n,t,v,q,p,B.e9S(o==null?d.h(0,"views"):o))},
Mo(d){var w=d==null?null:D.b.q(J.a1(d))
return w==null?"":w},
e9S(d){var w,v
if(typeof d=="number")return D.l.a8(d)
w=B.Mo(d)
v=A.S("[^0-9-]",!0,!1,!1,!1)
w=A.b8(A.a6(w,v,""),null)
return w==null?0:w},
dUj(d){var w,v=A.a6(d,"&quot;",'"')
v=A.a6(v,"&#39;","'")
v=A.a6(v,"&apos;","'")
v=A.a6(v,"&lt;","<")
v=A.a6(v,"&gt;",">")
v=A.a6(v,"&amp;","&")
w=A.S("\\s+",!0,!1,!1,!1)
return D.b.q(A.a6(v,w," "))},
a3E(d){var w,v={}
v.a=d.toLowerCase()
C.cUK.aU(0,new B.dLp(v))
v=v.a
w=A.S("[^a-z0-9]+",!0,!1,!1,!1)
v=A.a6(v,w," ")
w=A.S("\\s+",!0,!1,!1,!1)
return D.b.q(A.a6(v,w," "))},
ar3(d,e){var w,v,u,t,s=A.au(x.N),r=A.a([],x.s)
for(w=B.a3E(d).split(" "),v=w.length,u=0;u<v;++u){t=w[u]
if(t.length<3||C.dKs.k(0,t))continue
if(s.E(0,t))r.push(t)
if(r.length>=e)break}return r},
aqd(d){var w=B.dUj(d),v=A.S("\\s+",!0,!1,!1,!1)
w=A.a6(w,v," ")
v=A.S("^[.\\-\u2013\u2014:;,\\s]+|[.\\-\u2013\u2014:;,\\s]+$",!0,!1,!1,!1)
return D.b.q(A.a6(w,v,""))},
dWN(d,e,f,g,h,i){var w,v,u,t,s,r,q,p=B.a3E(d.b),o=B.a3E(d.c),n=B.a3E(i),m=n.length>=5&&D.b.k(p,n)?45:0
for(w=B.ar3(e,8),v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u]
if(A.dD(p,t,0))m+=9
if(A.dD(o,t,0))m+=2}w=A.S("\\d+",!0,!1,!1,!1).bo(g)
s=w==null?null:w.b[0]
if(s==null)s=""
if(s.length!==0){w=A.S("(^| )(art|artigo) ?"+s+"( |$)",!0,!1,!1,!1)
w=w.b.test(p)}else w=!1
if(w)m+=28
r=B.a3E(f)
if(r.length>=5&&D.b.k(p,r))m+=16
q=B.a3E(h)
if(q.length>=2){w=A.S("(^| )"+A.GM(q)+"( |$)",!0,!1,!1,!1)
w=w.b.test(p)}else w=!1
if(w)m+=8
if(D.b.k(p,"videoaula")||D.b.k(p,"aula"))m+=5
w=d.e
if(w>=180)m+=6
if(w>0&&w<60)m-=25
w=d.r
if(w>=1e5)m+=4
return w>=1e4?m+2:m},
ef_(d,e,f,g,h,i,j){var w,v,u,t,s,r=x.eg,q=A.H(x.N,r)
for(w=J.aj(d);w.t();){v=w.gC(w)
u=v.a
if(u.length===0||v.b.length===0)continue
q.bm(0,u,new B.dNn(v))}w=q.$ti.i("bp<2>")
w=A.G(new A.bp(q,w),w.i("J.E"))
w=new A.rT(w,A.a2(w).i("rT<1>"))
t=w.gbW(w).bp(0)
D.c.b9(t,new B.dNo(e,g,f,i,j))
w=A.a([],x.R)
for(v=t.length,s=0;s<t.length;t.length===v||(0,A.I)(t),++s){u=t[s].b
if(B.dWN(u,e,f,g,i,j)>=h)w.push(u)}return A.c3(w,0,A.cw(3,"count",x.S),r).hU(0,!1)},
e9f(){var w,v
try{w=$.b_().b
w===$&&A.f()
return w}catch(v){return null}},
e8W(d){var w,v,u,t
for(w=new A.jI(B.a3E(d)),v=x.gS,w=new A.bk(w,w.gD(0),v.i("bk<b0.E>")),v=v.i("b0.E"),u=2166136261;w.t();){t=w.d
u=((u^(t==null?v.a(t):t))>>>0)*16777619>>>0}return"videoaula_artigo_"+D.m.mN(u,16)},
dAI(d){return B.eGV(d)},
eGV(a0){var w=0,v=A.l(x.ju),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$dAI=A.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bj(),$async$dAI)
case 7:r=a2
i=B.e8W(a0)
q=A.bg(J.w(r.a,i))
if(q==null||q.length===0){u=null
w=1
break}p=D.R.bu(0,q,null)
i=x.f
if(!i.b(p)){u=null
w=1
break}o=A.e6(B.Mo(J.w(p,"salvoEm")))
n=B.Mo(J.w(p,"fonte"))
m=J.B(n,"youtube_api")?D.Mk:D.a_9
if(o==null||new A.aK(Date.now(),0,!1).cX(o).a>m.a){u=null
w=1
break}l=A.a([],x.R)
k=J.w(p,"videos")
if(x.j.b(k))for(h=J.aj(k),g=x.N,f=x.z;h.t();){j=h.gC(h)
if(i.b(j))J.bh(l,B.e6m(A.bR(j,g,f)))}if(J.aq(l)===0){u=null
w=1
break}i=l
i=A.c3(i,0,A.cw(3,"count",x.S),A.a2(i).c).hU(0,!1)
h=J.aq(n)===0?"catalogo":n
g=B.Mo(J.w(p,"aviso"))
u=new B.Q8(i,a0,h,g)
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
return A.k($async$dAI,v)},
aqi(d){return B.eIi(d)},
eIi(d){var w=0,v=A.l(x.H),u=1,t=[],s,r,q,p,o,n,m,l,k,j
var $async$aqi=A.h(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.bj(),$async$aqi)
case 6:s=f
p=B.e8W(d.b)
o=new A.aK(Date.now(),0,!1).c4()
r=A.a([],x.c)
for(n=d.a,m=n.length,l=0;l<n.length;n.length===m||(0,A.I)(n),++l){q=n[l]
J.bh(r,q.aE())}w=7
return A.b(s.aP("String",p,D.R.bh(A.a5(["salvoEm",o,"fonte",d.c,"aviso",d.d,"videos",r],x.N,x.K),null)),$async$aqi)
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
return A.k($async$aqi,v)},
eJb(d){var w,v,u,t,s,r,q,p,o=d
if(typeof o=="string")try{o=D.R.bu(0,o,null)}catch(w){return C.pk}v=x.f
u=v.b(o)?J.w(o,"videos"):o
if(!x.j.b(u))return C.pk
t=A.a([],x.R)
for(s=J.aj(u),r=x.N,q=x.z;s.t();){p=s.gC(s)
if(v.b(p))t.push(B.e6m(A.bR(p,r,q)))}v=x.ci
v=A.G(new A.R(t,new B.dD0(),v),v.i("J.E"))
return v},
dy1(d,e,f,g,h,i){var w=0,v=A.l(x.L),u,t,s,r,q,p,o
var $async$dy1=A.h(function(j,k){if(j===1)return A.i(k,v)
for(;;)switch(w){case 0:r=B.e9f()
q=r==null
p=q?null:r.gaL().e.a
if(q||p==null){u=C.pk
w=1
break}q=r.ax
q===$&&A.f()
t=x.N
s=A.a5(["Authorization","Bearer "+p.c],t,t)
o=B
w=3
return A.b(q.kd("videoaula-artigo-youtube",A.a5(["leiNome",f,"siglaLei",h,"numeroArtigo",g,"tituloArtigo",i,"capitulo",d,"consulta",e,"limite",3],t,x.K),s).aF(0,D.D2),$async$dy1)
case 3:u=o.eJb(k.a)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dy1,v)},
eIP(d){var w,v=A.S("[^A-Za-z\xc0-\xd6\xd8-\xf6\xf8-\xff0-9 ]",!0,!1,!1,!1)
v=A.a6(d,v," ")
w=A.S("\\s+",!0,!1,!1,!1)
return D.b.q(A.a6(v,w," "))},
dxX(d,e){var w=0,v=A.l(x.L),u,t,s,r,q,p,o,n,m,l
var $async$dxX=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:l=B.e9f()
if(l==null){u=C.pk
w=1
break}t=x.N
s=A.cl(B.ar3(e,5),t)
s.v(0,B.ar3(d,5))
r=A.N(s).i("ks<1,c>")
q=r.i("R<J.E>")
p=A.kB(new A.R(new A.ks(s,B.eUB(),r),new B.dxY(),q),5,q.i("J.E"))
if(!p.gS(0).t()){u=C.pk
w=1
break}o=new B.dy_(l,A.eQ(p,new B.dxZ(),A.N(p).i("J.E"),t).a3(0,","))
t=A.a([],x.lE)
for(n=0;n<4;++n)t.push(o.$1(X.pc[n]))
w=3
return A.b(A.ey(t,!1,x.L),$async$dxX)
case 3:m=g
t=A.a([],x.R)
for(s=J.aj(m);s.t();)D.c.v(t,s.gC(s))
u=t
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dxX,v)},
dy0(){var w=0,v=A.l(x.L),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h
var $async$dy0=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b($.p9().wv("assets/videoaulas/catalogo_reserva.json"),$async$dy0)
case 7:r=e
q=D.R.bu(0,r,null)
if(!x.j.b(q)){u=C.pk
w=1
break}p=A.a([],x.R)
for(n=J.aj(q),m=x.f,l=x.N,k=x.z;n.t();){o=n.gC(n)
if(m.b(o)){j=W.b3G("",A.bR(o,l,k))
J.bh(p,new B.mG(j.c,j.d,j.r,j.f,j.z,null,0))}}u=p
w=1
break
t=2
w=6
break
case 4:t=3
h=s.pop()
u=C.pk
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$dy0,v)},
Mr(d,e,f,g,h,i,j){return B.eKH(d,e,f,g,h,i,j)},
eKH(a5,a6,a7,a8,a9,b0,b1){var w=0,v=A.l(x.ip),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$Mr=A.h(function(b2,b3){if(b2===1){s.push(b3)
w=t}for(;;)switch(w){case 0:a3=B.aqd(b1)
if(a3.length===0||B.ar3(a3,8).length===0)a3=B.aqd(a5)
if(a3.length===0||B.ar3(a3,8).length===0)a3=D.c.a3(B.ar3(b0,6)," ")
k=B.aqd(a8)
j=B.aqd(a7.length!==0?a7:a9)
i=A.a([],x.s)
if(k.length!==0)i.push(k)
if(j.length!==0)i.push(j)
if(a3.length!==0)i.push(a3)
i.push("videoaula")
i=D.c.a3(i," ")
h=A.S("\\s+",!0,!1,!1,!1)
r=D.b.q(A.a6(i,h," "))
w=!a6?3:4
break
case 3:w=5
return A.b(B.dAI(r),$async$Mr)
case 5:g=b3
if(g!=null){u=g
w=1
break}case 4:q=null
t=7
w=10
return A.b(B.dy1(a5,r,a7,a8,a9,b1),$async$Mr)
case 10:p=b3
o=B.ef_(p,r,a7,a8,-1000,a9,b1)
w=J.aq(o)!==0?11:12
break
case 11:n=new B.Q8(o,r,"youtube_api","")
w=13
return A.b(B.aqi(n),$async$Mr)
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
case 9:e=B.dxX(r,b1)
d=B.dy0()
w=14
return A.b(e,$async$Mr)
case 14:a0=b3
w=15
return A.b(d,$async$Mr)
case 15:a1=b3
i=A.G(a0,x.eg)
D.c.v(i,a1)
a2=B.ef_(i,r,a7,a8,12,a9,b1)
w=a2.length!==0?16:17
break
case 16:i=q==null?"Op\xe7\xf5es do cat\xe1logo de Videoaulas para este tema.":"A busca ao vivo do YouTube ainda n\xe3o respondeu. Mostrando o cat\xe1logo de Videoaulas deste tema."
n=new B.Q8(a2,r,"catalogo",i)
w=18
return A.b(B.aqi(n),$async$Mr)
case 18:u=n
w=1
break
case 17:throw A.y(C.aN4)
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Mr,v)},
mG:function mG(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
Q8:function Q8(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aek:function aek(){},
dLp:function dLp(d){this.a=d},
dNn:function dNn(d){this.a=d},
dNo:function dNo(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dD0:function dD0(){},
dxY:function dxY(){},
dxZ:function dxZ(){},
dy_:function dy_(d,e){this.a=d
this.b=e},
Ro:function Ro(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aUZ:function aUZ(){var _=this
_.e=_.d=null
_.f=!0
_.r=0
_.c=_.a=null},
dst:function dst(d){this.a=d},
dsu:function dsu(d,e){this.a=d
this.b=e},
dsv:function dsv(d,e){this.a=d
this.b=e},
dsq:function dsq(d){this.a=d},
dss:function dss(d,e){this.a=d
this.b=e},
dsr:function dsr(){},
dsw:function dsw(d){this.a=d},
dsx:function dsx(d){this.a=d},
dsy:function dsy(d){this.a=d},
dsz:function dsz(d){this.a=d},
Bu:function Bu(){},
alK:function alK(d){var _=this
_.d=null
_.e=$
_.c=_.a=null
_.$ti=d},
cDL:function cDL(d){this.a=d},
cDK:function cDK(d,e){this.a=d
this.b=e},
cDN:function cDN(d){this.a=d},
cDI:function cDI(d,e,f){this.a=d
this.b=e
this.c=f},
cDM:function cDM(d){this.a=d},
cDJ:function cDJ(d){this.a=d},
ad2:function ad2(d,e,f,g){var _=this
_.e=d
_.c=e
_.a=f
_.$ti=g},
ch4:function ch4(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4,a5){var _=this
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
ch5:function ch5(d){this.a=d},
axq:function axq(d,e,f){this.d=d
this.z=e
this.a=f},
eJ6(d,e,f){var w,v,u,t,s,r,q=x.N,p=A.H(q,q)
q=p.$ti.i("bs<1>")
w=A.G(new A.bs(p,q),q.i("J.E"))
D.c.eg(w)
q=A.a([],x.mN)
for(v=w.length,u=x.mf,t=0;t<w.length;w.length===v||(0,A.I)(w),++t){s=w[t]
q.push(A.a([s,p.h(0,s)],u))}r=D.xh.bF(D.d2.bF(D.R.bh(q,null)))
return new B.E0(d.n(0),A.fH(["uri",!1,A.aq6(r.a)],x.X))},
E0:function E0(d,e){this.a=d
this.b=e},
qL:function qL(){},
btq:function btq(){},
btr:function btr(d){this.a=d},
azM:function azM(d,e,f,g,h,i,j,k,l,m){var _=this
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
azL:function azL(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h
_.b=i},
IV:function IV(d,e){var _=this
_.a=d
_.b=e
_.e=_.d=_.c=null
_.r=_.f=0
_.w=null
_.x=0},
bto:function bto(d,e,f){this.a=d
this.b=e
this.c=f},
btn:function btn(d,e,f){this.a=d
this.b=e
this.c=f},
btm:function btm(d,e){this.a=d
this.b=e},
IW:function IW(d,e,f){this.a=d
this.b=e
this.c=f},
a3F(){var w=0,v=A.l(x.H),u,t
var $async$a3F=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:if($.e9Y){w=1
break}if($.aJ==null)A.aFO()
$.aJ.toString
t=$.eiY()
A.Ug("Setting PdfrxEntryFunctions instance: "+t.n(0))
if($.b04()!==t)$.eaL=$.eaL+1
$.etw=t
if($.e34==null)$.e34=new B.dM1()
w=3
return A.b(B.dM5(),$async$a3F)
case 3:$.e9Y=!0
case 1:return A.j(u,v)}})
return A.k($async$a3F,v)},
Y0(d,e,f,g,h,i,j,k,l,m,n,o,p){var w=null
return B.eto(d,e,f,g,h,i,j,k,l,m,n,o,p)},
eto(d,e,f,g,h,i,a0,a1,a2,a3,a4,a5,a6){var w=0,v=A.l(x.cw),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j
var $async$Y0=A.h(function(a7,a8){if(a7===1){s.push(a8)
w=t}for(;;)switch(w){case 0:j={}
j.a=i
q=null
m=B.eTO(d,a0,a1,a2,q,a4)
j.a=i|0
j=new B.btC(j,d,a5,a6,a4,a2,a1,a0,f,null,e,m,g,a3).$0()
w=3
return A.b(j,$async$Y0)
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
o=l?B.eM1(p):null
k=o
w=7
return A.b(k==null?B.aai(p,q):k,$async$Y0)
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
return A.k($async$Y0,v)},
aai(d,e){return B.etm(d,e)},
etm(d,e){var w=0,v=A.l(x.B),u,t=2,s=[],r=[],q,p,o,n,m,l,k
var $async$aai=A.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:o=null
n=null
m=d.c
w=3
return A.b(A.a8o(m==null?A.aF(A.aS("Display-only images have no raw pixel buffer.")):m),$async$aai)
case 3:l=g
k=null
t=4
p=new B.bjQ(d.a,d.b,C.dqv)
p.a=l.a
k=p
w=7
return A.b(k.aof(n,o),$async$aai)
case 7:q=g
t=8
w=11
return A.b(q.jc(),$async$aai)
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
return A.k($async$aai,v)},
Y4(d,e,f){var w=e.gm4(),v=d.aqi(0,w.a,e),u=f.b/e.gbd(e)
return new A.ag(v.a*u,(e.gbd(e)-v.b)*u,v.c*u,(e.gbd(e)-v.d)*u)},
btU(d,e,f){var w=f.a,v=f.b
return B.Y4(d,e,new A.ao(f.c-w,f.d-v)).nF(0,w,v)},
e33(d,e,f){var w=d.aqi(0,e.gm4().a,e),v=f.b,u=(f.d-v)/e.gbd(e)
return new A.v(w.a*u+f.a,(e.gbd(e)-w.b)*u+v)},
brT(d,e,f){var w=e.gbd(e)/f.b,v=e.gbd(e),u=e.gm4()
return new B.y4(d.a*w,v-d.b*w).cak(u.a,e)},
dM1:function dM1(){},
btC:function btC(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
dM5(){var w=0,v=A.l(x.H)
var $async$dM5=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:b.G.document.addEventListener("contextmenu",A.dN(new B.dM6()))
w=2
return A.b($.b04().Et(),$async$dM5)
case 2:return A.j(null,v)}})
return A.k($async$dM5,v)},
eM1(d){var w=d.d
d.d=null
if(w==null)return null
return B.dyS(w)},
dyS(d){return B.eEO(d)},
eEO(d){var w=0,v=A.l(x.B),u,t=2,s=[],r,q,p,o,n,m
var $async$dyS=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
r=A.i5(d,"ImageBitmap")
if(!r)A.aF(A.d1("Image source "+A.n(d)+" is not an ImageBitmap.","imageSource"))
r=$.aH()
q=d.width
p=d.height
o=A.dR3(d)
r=A.dc(A.a7e(r.amE(o),q,p,o),x.B)
w=7
return A.b(r,$async$dyS)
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
return A.k($async$dyS,v)},
dM6:function dM6(){},
zi(d,e){var w=0,v=A.l(x.Y),u,t,s,r,q
var $async$zi=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:t=b.G.PdfiumWasmCommunicator
s=A.bI(e)
r=x.Y
q=A
w=3
return A.b(A.fA(t.sendCommand(d,s,null),x.X),$async$zi)
case 3:u=r.a(q.Mu(g))
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$zi,v)},
dCi(d,e,f,g){return B.eIs(d,e,f,g,g.i("+(V<Q?,@>,0?)"))},
eIs(d,e,f,g,h){var w=0,v=A.l(h),u,t,s,r
var $async$dCi=A.h(function(i,j){if(i===1)return A.i(j,v)
for(;;)switch(w){case 0:s=b.G.PdfiumWasmCommunicator
r=A.bI(f)
w=3
return A.b(A.fA(s.sendCommand(d,r,null),x.X),$async$dCi)
case 3:s=j
s.toString
A.ic(s)
t=s[e]
delete s[e]
u=new A.Y(x.Y.a(A.Mu(s)),t)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dCi,v)},
dRI(d){var w,v=$.dRK
if(v!=null)return B.dRJ(d,B.dRJ(v,null))
w=$.Gr
return B.dRJ(w.x5("packages/pdfrx/assets/"+d),null)},
dRJ(d,e){var w=b.G,v=w.document.baseURI
v=e==null?v:e
return A.d6(v==null?w.window.location.href:v,0,null).LD(A.d6(d,0,null)).n(0)},
e7t(d){var w=J.P(d),v=w.h(d,"title"),u=B.eHJ(w.h(d,"dest"))
w=J.bB(x.j.a(w.h(d,"children")),new B.cqs(),x.eZ)
w=A.G(w,w.$ti.i("at.E"))
return new B.y2(v,u,w)},
eAx(d,e){var w,v,u=d.length,t=e==null?0:Math.min(Math.max(e-1,0),Math.max(u-1,0)),s=A.a([],x.t),r=new B.cqy(u,d,s)
r.$1(t)
w=1
for(;;){v=t+w
if(!(v<u||t-w>=0))break
r.$1(v)
r.$1(t-w);++w}return s},
eAy(d){var w=J.P(d),v=D.l.a8(A.hI(w.h(d,"permissions"))),u=D.l.a8(A.hI(w.h(d,"securityHandlerRevision")))
if(v>=0&&u>=0)return new B.azT(v,u)
else return null},
dTf(d,e){var w=J.bB(e,new B.cqF(d),x.oh)
w=A.G(w,w.$ti.i("at.E"))
return w},
eTO(d,e,f,g,h,i){var w=x.g0
for(;;){if(!(A.ax(d)===C.f2F||A.ax(d)===C.f2G))break
d=w.a(d).a}if(!(d instanceof B.LR))return!1
return!0},
eHJ(d){var w,v,u,t
if(d==null)return null
w=J.P(d)
v=x.j.a(w.h(d,"params"))
u=D.l.a8(A.hI(w.h(d,"pageIndex")))
w=B.etl(A.bf(w.h(d,"command")))
t=J.bB(v,new B.dBQ(),x.i)
t=A.G(t,t.$ti.i("at.E"))
return new B.azJ(u+1,w,t)},
ctc:function ctc(d,e){this.a=d
this.b=e},
bue:function bue(){this.a=!1},
buh:function buh(d){this.a=d},
buf:function buf(d){this.a=d},
bug:function bug(d){this.a=d},
bui:function bui(d,e){this.a=d
this.b=e},
buj:function buj(d){this.a=d},
buk:function buk(d){this.a=d},
bul:function bul(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aOt:function aOt(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=!1
_.e=null
_.f=!1
_.y=f
_.z=g
_.Q=$},
cqz:function cqz(d){this.a=d},
cqA:function cqA(){},
cqs:function cqs(){},
cqE:function cqE(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cqB:function cqB(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cqC:function cqC(){},
cqD:function cqD(){},
cqy:function cqy(d,e,f){this.a=d
this.b=e
this.c=f},
cqw:function cqw(d,e,f){this.a=d
this.b=e
this.c=f},
cqt:function cqt(d,e){this.a=d
this.b=e},
cqu:function cqu(){},
cqv:function cqv(d,e){this.a=d
this.b=e},
cqx:function cqx(d){this.a=d},
cqF:function cqF(d){this.a=d},
aOv:function aOv(d){this.a=!1
this.b=d},
LR:function LR(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.x=k},
cqV:function cqV(d){this.a=d},
cqW:function cqW(d){this.a=d},
cqX:function cqX(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cqY:function cqY(){},
aaj:function aaj(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dBQ:function dBQ(){},
aXc:function aXc(){},
bkq(d,e,f){var w,v,u=f.a,t=e.a,s=Math.pow(u[0]-t[0],2)+Math.pow(u[1]-t[1],2)
if(s===0)return e
w=d.al(0,e)
v=f.al(0,e)
return e.ag(0,v.oF(A.aB(w.tM(v)/s,0,1)))},
er9(d,e){var w,v,u,t,s,r,q,p=e.a,o=d.al(0,p),n=e.b,m=n.al(0,p),l=e.d,k=l.al(0,p),j=o.tM(m),i=m.tM(m),h=o.tM(k),g=k.tM(k)
if(0<=j&&j<=i&&0<=h&&h<=g)return d
w=e.c
v=[B.bkq(d,p,n),B.bkq(d,n,w),B.bkq(d,w,l),B.bkq(d,l,p)]
u=A.ee()
for(p=d.a,t=1/0,s=0;s<4;++s){r=v[s]
n=r.a
q=Math.sqrt(Math.pow(p[0]-n[0],2)+Math.pow(p[1]-n[1],2))
if(q<t){u.b=r
t=q}}return u.bj()},
er7(d,e,f,g,h){return g},
e9I(d,e,f){var w=Math.log(f/d)/Math.log(e/100)
if(!isFinite(w)||w<0)return 0
return w},
e9K(d){var w=d.AH().a
return new A.v(w[0],w[1])},
ebk(d,e){var w,v,u,t,s,r,q=new A.cY(new Float64Array(16))
q.bR(d)
q.kB(q)
w=e.a
v=e.b
u=new A.dG(new Float64Array(3))
u.ef(w,v,0)
u=q.kQ(u)
t=e.c
s=new A.dG(new Float64Array(3))
s.ef(t,v,0)
s=q.kQ(s)
v=e.d
r=new A.dG(new Float64Array(3))
r.ef(t,v,0)
r=q.kQ(r)
t=new A.dG(new Float64Array(3))
t.ef(w,v,0)
t=q.kQ(t)
w=new A.dG(new Float64Array(3))
w.bR(u)
v=new A.dG(new Float64Array(3))
v.bR(s)
u=new A.dG(new Float64Array(3))
u.bR(r)
s=new A.dG(new Float64Array(3))
s.bR(t)
return new Ab.PR(w,v,u,s)},
e9w(d,e){var w,v,u,t,s,r,q=[e.a,e.b,e.c,e.d]
for(w=D.N,v=0;v<4;++v){u=q[v]
t=B.er9(u,d).a
s=u.a
r=t[0]-s[0]
s=t[1]-s[1]
if(Math.abs(r)>Math.abs(w.a))w=new A.v(r,w.b)
if(Math.abs(s)>Math.abs(w.b))w=new A.v(w.a,s)}return new A.v(B.Dk(w.a),B.Dk(w.b))},
dTV(d,e){var w
switch(e.a){case 0:w=new A.v(d.a,0)
break
case 1:w=new A.v(0,d.b)
break
default:w=null}return w},
eFU(d,e){if(d.u(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?D.F:D.B},
e7V(d){return new A.ag(B.Dk(d.a),B.Dk(d.b),B.Dk(d.c),B.Dk(d.d))},
a8B:function a8B(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4,a5){var _=this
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
WY:function WY(d,e,f,g){var _=this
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
_.em$=f
_.bQ$=g
_.c=_.a=null},
bko:function bko(){},
aMz:function aMz(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
ahJ:function ahJ(d,e){this.a=d
this.b=e},
aia:function aia(){},
efr(d,e){if(A.eC(d,D.bQ,x.aD)!=null)return e
return Bq.erL(e,d,C.c5c,null)},
aKA:function aKA(){},
bsb:function bsb(d,e){this.a=d
this.b=$
this.c=e},
bsg:function bsg(d,e){this.a=d
this.b=e},
bsh:function bsh(d,e,f){this.a=d
this.b=e
this.c=f},
bse:function bse(d,e){this.a=d
this.b=e},
bsf:function bsf(d,e,f){this.a=d
this.b=e
this.c=f},
bsd:function bsd(d,e,f){this.a=d
this.b=e
this.c=f},
bsi:function bsi(d){this.a=d},
bsj:function bsj(d,e,f){this.a=d
this.b=e
this.c=f},
bsc:function bsc(d,e){this.a=d
this.b=e},
a1G:function a1G(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bsk:function bsk(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=!1},
bsl:function bsl(){},
bsm:function bsm(d){this.a=d},
bsn:function bsn(d){this.a=d},
eTi(d,e){var w,v,u,t,s,r,q
if(!isFinite(e)||e<=0||!d.gKN(0))return null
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
return new A.aR_([D.l.a8(r),q,w,u])},
edW(a6,a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=a6.a,a3=a6.b,a4=a7.nF(0,-a2,-a3),a5=B.eTi(a4,a8)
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
m=D.l.f9(a4.c*a8)
l=D.l.f9(a4.d*a8)
k=D.l.f9(q)
j=D.l.f9(p)
i=new B.dLO(k,m,o,j,l,n)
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
return new B.uw(a6,new A.ag(a2,a3,a2+a0/a8,a3+a1/a8),a8,e,d,a0,a1)},
uw:function uw(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dLO:function dLO(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
eQn(d,e,f){var w=null
return B.efr(d,A.r(w,A.aR(A.x(A.a([new B.ahH(new B.dLR(e,f,!0),w)],x.p),D.j,w,D.d,D.E,0,D.i),w,w,w),D.h,D.zo,w,w,w,w,w,w,w,w,w,w))},
dLR:function dLR(d,e,f){this.a=d
this.b=e
this.c=f},
dLQ:function dLQ(){},
ahH:function ahH(d,e){this.c=d
this.a=e},
ahI:function ahI(d){this.d=d
this.c=this.a=null},
aao:function aao(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aOx:function aOx(d){this.d=d
this.c=this.a=null},
cr5:function cr5(d){this.a=d},
cr4:function cr4(d){this.a=d},
cr6:function cr6(d){this.a=d},
a_j:function a_j(d,e){var _=this
_.a=d
_.b=-1/0
_.c=1/0
_.e=_.d=0
_.f=e},
bRF:function bRF(d,e,f){this.a=d
this.b=e
this.c=f},
bRE:function bRE(d,e){this.a=d
this.b=e},
bRG:function bRG(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bRC:function bRC(d){this.c=d
this.d=0},
bRD:function bRD(d,e){this.a=d
this.b=e},
bu2:function bu2(d){this.c=d
this.d=0},
bu3:function bu3(d,e){this.a=d
this.b=e},
Lm:function Lm(d,e,f){this.c=d
this.d=e
this.a=f},
aWv:function aWv(){this.c=this.a=this.d=null},
dwK:function dwK(d,e){this.a=d
this.b=e},
dwJ:function dwJ(){},
a80:function a80(d){this.a=d},
aaf:function aaf(d,e){this.a=d
this.b=e},
btE:function btE(){},
btD:function btD(d,e,f){this.a=d
this.b=e
this.d=f},
Y2:function Y2(d,e){this.a=d
this.b=e},
btJ:function btJ(d){this.a=d},
bth:function bth(d,e){this.a=d
this.b=e},
aCV:function aCV(d,e,f){this.a=d
this.b=e
this.c=f},
bFH:function bFH(d){this.a=d},
bFI:function bFI(d){this.a=d},
e3_(d){var w=$.aD()
return new B.aag(d,A.au(x.cl),w)},
aag:function aag(d,e,f){var _=this
_.a=d
_.r=_.f=_.e=_.d=_.c=_.b=0
_.w=e
_.y=_.x=!1
_.Y$=0
_.a1$=f
_.b_$=_.bb$=0},
bts:function bts(d){this.a=d},
btt:function btt(d,e,f){this.a=d
this.b=e
this.c=f},
aah:function aah(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
e7m(d,e,f){var w,v=d==null?null:d.b
if(v==null)v=0
w=e==null?null:e.b
return new B.SS(null,v+(w==null?0:w),d,e,f.i("SS<0>"))},
eAw(d){return d.length===0},
eGv(d,e){return d===e},
eDE(d,e,f){var w=d.a4R(0,e,!0)
return w},
azU:function azU(d,e,f,g,h,i,j,k,l){var _=this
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
cr3:function cr3(d,e){this.a=d
this.b=e},
cqZ:function cqZ(d,e){this.a=d
this.b=e},
cr0:function cr0(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cr_:function cr_(d){this.a=d},
cr2:function cr2(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cr1:function cr1(d,e){this.a=d
this.b=e},
wJ:function wJ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=0
_.$ti=g},
SS:function SS(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.$ti=h},
aSi:function aSi(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
e7u(){var w=x.S
return new B.cqH(A.au(w),A.H(w,x.m),A.H(w,x.hU),A.H(w,x.cu),A.H(w,x.kV),A.H(w,x.lf),A.H(w,x.gd),A.H(w,x.n5),A.H(w,x.dd))},
e7w(d){var w
d.a.toString
w=d.cu
if(w!=null)w.T(0)
d.cY=!1
d.eB=null
return},
dTk(d,e,f){d.a.toString
return e},
eAK(d){var w=d.x
d.eB=null
if(w!=null)d.a.toString
return},
eAO(d){return new B.crl(d)},
eAJ(d,e){d.da=d.eo=null
d.a.toString
return!1},
e7v(d,e,f){d.a.toString
return!1},
eAR(d){return new B.cro(d)},
eAM(d){return new B.crj(d)},
eAN(d){return new B.crk(d)},
eAG(d,e,f,g){var w,v,u,t=null
d.a.toString
A:{if(D.vE.u(0,f)){w=d.P
if(w==null){w=d.ax
w.toString}B.Gc(d,t,D.dn,w-1)
return!0}if(D.vD.u(0,f)){w=d.P
if(w==null){w=d.ax
w.toString}B.Gc(d,t,D.dn,w+1)
return!0}if(D.Qy.u(0,f)){w=$.h9.da$
w===$&&A.f()
w=w.a
v=A.N(w).i("bp<2>")
u=new A.bp(w,v).k(0,D.lB)||new A.bp(w,v).k(0,D.mx)?-1:1
w=d.P
if(w==null){w=d.ax
w.toString}B.Gc(d,t,D.dn,w+u)
return!0}if(D.po.u(0,f)){B.Gc(d,t,D.dn,1)
return!0}if(D.pn.u(0,f)){w=d.w.Q
w===$&&A.f()
w=w.length
d.a.toString
B.Gc(d,C.H5,D.dn,w)
return!0}if(D.akq.u(0,f)){w=$.h9.da$
w===$&&A.f()
w=w.a
v=A.N(w).i("bp<2>")
if(!(new A.bp(w,v).k(0,D.nH)||new A.bp(w,v).k(0,D.pp))){w=$.h9.da$
w===$&&A.f()
w=w.a
v=A.N(w).i("bp<2>")
w=new A.bp(w,v).k(0,D.kN)||new A.bp(w,v).k(0,D.lA)}else w=!0
if(w){B.e7y(d,D.dn,!1,t)
return!0}break A}if(D.QB.u(0,f)){w=$.h9.da$
w===$&&A.f()
w=w.a
v=A.N(w).i("bp<2>")
if(!(new A.bp(w,v).k(0,D.nH)||new A.bp(w,v).k(0,D.pp))){w=$.h9.da$
w===$&&A.f()
w=w.a
v=A.N(w).i("bp<2>")
w=new A.bp(w,v).k(0,D.kN)||new A.bp(w,v).k(0,D.lA)}else w=!0
if(w){B.e7x(d,D.dn,!1,t)
return!0}break A}if(D.ly.u(0,f)){B.aOz(d,new B.crd(d))
return!0}if(D.lz.u(0,f)){B.aOz(d,new B.cre(d))
return!0}if(D.kL.u(0,f)){B.aOz(d,new B.crf(d))
return!0}if(D.kM.u(0,f)){B.aOz(d,new B.crg(d))
return!0}if(D.Gv.u(0,f)){w=$.h9.da$
w===$&&A.f()
w=w.a
v=A.N(w).i("bp<2>")
if(!(new A.bp(w,v).k(0,D.nH)||new A.bp(w,v).k(0,D.pp))){w=$.h9.da$
w===$&&A.f()
w=w.a
v=A.N(w).i("bp<2>")
w=new A.bp(w,v).k(0,D.kN)||new A.bp(w,v).k(0,D.lA)}else w=!0
if(w){d.FD()
return!0}break A}if(D.Gw.u(0,f)){w=$.h9.da$
w===$&&A.f()
w=w.a
v=A.N(w).i("bp<2>")
if(!(new A.bp(w,v).k(0,D.nH)||new A.bp(w,v).k(0,D.pp))){w=$.h9.da$
w===$&&A.f()
w=w.a
v=A.N(w).i("bp<2>")
w=new A.bp(w,v).k(0,D.kN)||new A.bp(w,v).k(0,D.lA)}else w=!0
if(w){d.ON()
return!0}}}return!1},
eAP(d){return new B.crm(d)},
aOz(d,e){var w=d.ge7(),v=w.a,u=new A.cY(new Float64Array(16))
u.bR(v)
e.$1(u)
w.cb(0,B.za(w.ax,B.za(d,u,null,!0),null,!1))},
eAL(d){return new B.cri(d)},
eAI(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=$.h9.da$
k===$&&A.f()
k=k.a
m=A.N(k).i("bp<2>")
if(new A.bp(k,m).k(0,D.kN)||new A.bp(k,m).k(0,D.lA))d.a.toString
d.aif()
try{k=$.h9.da$
k===$&&A.f()
k=k.a
m=A.N(k).i("bp<2>")
if(new A.bp(k,m).k(0,D.kN)||new A.bp(k,m).k(0,D.lA)){w=-(e.giX().a+e.giX().b)/120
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
l=B.dTj(m,l)
l.toString
m=d.at
m===$&&A.f()
k.aWF(0,t,l,m)}return}k=d.a.f
s=k.rx
r=-e.giX().a
q=-e.giX().b
k=$.h9.da$
k===$&&A.f()
k=k.a
m=A.N(k).i("bp<2>")
if((new A.bp(k,m).k(0,D.lB)||new A.bp(k,m).k(0,D.mx))&&!J.B(q,0)&&J.B(r,0)){r=q
q=0}p=r*s
o=q*s
n=null
d.a.toString
n=new A.v(p,o)
if(B.e7v(d,J.B(s,0)?n:J.ekT(n,s),!1))return
k=d.a1
if(k!=null){m=n
l=d.at
l===$&&A.f()
k.c71(0,m,l)}}finally{d.ajY()}},
eAS(d){return new B.crp(d)},
eAH(d,e){var w,v,u,t,s
d.a.toString
d.aif()
try{d.a.toString
w=1
v=(e.gi5(e)-1)*w+1
u=d.a1
if(u!=null){t=e.geG()
s=d.at
s===$&&A.f()
u.aWF(0,v,t,s)}}finally{d.ajY()}},
eAQ(d){return new B.crn(d)},
za(d,e,f,g){var w
if(d.x!=null){w=d.as==null
if(!w)if(!g)d.a.toString}else w=!0
if(w)return e
d.a.toString
w=d.as
w.toString
return d.adM(e,f,w)},
dTg(d,e,f,g){var w,v,u,t=new A.dG(new Float64Array(3))
t.ef(-e.a*g+f.a/2,-e.b*g+f.b/2,0)
w=A.bwI()
v=new Float64Array(3)
new A.dG(v).ef(g,g,g)
u=new A.cY(new Float64Array(16))
u.abC(t,w)
u.mV(v[0],v[1],v[2],1)
return u},
dTh(d,e,f,g){var w,v,u
if(f==null)f=0
w=d.as
v=f*2
u=Math.min((w.a-v)/(e.c-e.a),(w.b-v)/(e.d-e.b))
if(!isFinite(u))u=d.ge7().a.a[0]
if(g!=null&&u>g)u=g
w=e.gbl()
v=d.as
v.toString
return B.dTg(d,w,v,u)},
eAD(d,e,f,g){var w=d.as.fs(0,g),v=f.c,u=f.a,t=v-u,s=w.a,r=Math.min(t,s),q=f.d,p=f.b,o=q-p,n=w.b,m=Math.min(o,n)
switch(e.a){case 0:return new A.ag(u,p,u+t,p+m)
case 1:return new A.ag(u,p,u+r,p+o)
case 2:v-=r
return new A.ag(v,p,v+r,p+o)
case 3:v=q-m
return new A.ag(u,v,u+t,v+m)
case 4:return new A.ag(u,p,u+s,p+n)
case 5:v=f.gaW6().a-r/2
return new A.ag(v,p,v+s,p+n)
case 6:v-=r
return new A.ag(v,p,v+s,p+n)
case 7:v=f.gbl().b-m/2
return new A.ag(u,v,u+s,v+n)
case 8:return A.eq(f.gbl(),m,r)
case 9:v-=r
u=f.gbl().b-m/2
return new A.ag(v,u,v+s,u+n)
case 10:v=q-m
return new A.ag(u,v,u+s,v+n)
case 11:v=f.gbl().a-r/2
q-=m
return new A.ag(v,q,v+s,q+n)
case 12:v-=r
q-=m
return new A.ag(v,q,v+s,q+n)
case 13:return f}},
e7z(d){var w=d.x
w=w==null?null:w.c
return w==null?0:w},
eAB(d,e,f,g){var w,v,u,t,s,r=e==null
if(r){d.a.toString
w=C.RE}else w=e
v=d.x.a[f-1].dZ(B.e7z(d))
if(w===C.dnO){r=v.gbl()
u=d.as
u.toString
return B.dTg(d,r,u,g)}if(r)t=d.Y
else{d.a.toString
t=D.W}s=B.ep1(t,v)
return B.dTh(d,B.eAD(d,w,s,g),null,g)},
a1J(d,e,f){var w=0,v=A.l(x.H)
var $async$a1J=A.h(function(g,h){if(g===1)return A.i(h,v)
for(;;)switch(w){case 0:w=2
return A.b(B.aOy(d,e,null,f,null),$async$a1J)
case 2:return A.j(null,v)}})
return A.k($async$a1J,v)},
aOy(d,e,f,g,h){return B.eAA(d,e,f,g,h)},
eAA(a0,a1,a2,a3,a4){var w=0,v=A.l(x.y),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$aOy=A.h(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:e={}
e.a=null
q=null
p=new B.cr9(e,a0)
t=4
if(a1==null){u=!1
r=[1]
w=5
break}a0.eB=null
a0.ajZ();++a0.r
k=a0.f
k===$&&A.f()
k.sB(0,k.a);--a0.r
a0.cH=null
o=B.za(a0,a1,a2,!0)
if(a3.a===0){a0.ge7().cb(0,o)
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
h=j.aTM(B.B2(o,h,0).gbl())
i=h}}l=i
g=new B.cr7(e,a0,n,m,a4,l,a2)
q=g
a0.cH=g
k.z=D.dU
w=7
return A.b(k.jC(1,D.f9,a3).gaUf(),$async$aOy)
case 7:u=!0
r=[1]
w=5
break
r.push(6)
w=5
break
case 4:t=3
d=s.pop()
if(A.a0(d) instanceof A.a_n){u=!1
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
return A.k($async$aOy,v)},
eAC(d,e,f){var w,v,u,t,s,r=d.ge7(),q=r.a,p=d.as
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
p=p<u?v:v+p-u}return B.dTh(d,new A.ag(q,p,q+s,p+(w.d-v)).dZ(f/r.a.a[0]),null,null)}return B.dTh(d,e,f,null)},
eAE(d,e,f,g){var w=B.eAC(d,e,g)
if(w===d.ge7().a)return B.a1J(d,w,f)
return B.a1J(d,B.dTk(d,w,null),f)},
Gc(d,e,f,g){return B.eAF(d,e,f,g)},
eAF(d,e,f,g){var w=0,v=A.l(x.H),u,t,s
var $async$Gc=A.h(function(h,i){if(h===1)return A.i(i,v)
for(;;)switch(w){case 0:s={}
s.a=e
u=d.w.Q
u===$&&A.f()
t=u.length
s.b=null
if(g<1)s.b=1
else if(g!==1&&g>=t){s.b=t
if(e==null){d.a.toString
s.a=C.H5}g=t}else s.b=g
d.P=g
u=new B.cra(s,d,d.ge7().a.a[0])
w=2
return A.b(B.aOy(d,u.$0(),s.a,f,u),$async$Gc)
case 2:if(i)d.ajx(s.b)
return A.j(null,v)}})
return A.k($async$Gc,v)},
crb(d,e,f,g){var w=0,v=A.l(x.H),u,t,s,r
var $async$crb=A.h(function(h,i){if(h===1)return A.i(i,v)
for(;;)switch(w){case 0:r=new A.dG(new Float64Array(3))
r.ef(-e.a*g,-e.b*g,0)
u=A.bwI()
t=new Float64Array(3)
new A.dG(t).ef(g,g,g)
s=new A.cY(new Float64Array(16))
s.abC(r,u)
s.mV(t[0],t[1],t[2],1)
r=d.as
r.toString
d.Yt(r,g)
r=d.as
r.toString
w=2
return A.b(B.a1J(d,d.adL(s,r),f),$async$crb)
case 2:return A.j(null,v)}})
return A.k($async$crb,v)},
crh(d,e,f,g){var w=d.as
w.toString
d.Yt(w,f)
w=d.as
w.toString
return B.a1J(d,B.dTk(d,B.dTg(d,e,w,f),null),g)},
e7y(d,e,f,g){var w=d.ge7(),v=w.a,u=d.as
u.toString
u=B.dRF(v,u)
return B.crh(d,u,d.aBf(w.a.a[0],!1,!0),e)},
e7x(d,e,f,g){var w=d.ge7(),v=w.a,u=d.as
u.toString
u=B.dRF(v,u)
return B.crh(d,u,d.aBf(w.a.a[0],!1,!1),e)},
dTl(d){var w=d.c.gav()
if(!(w instanceof A.av))return null
return w},
dTj(d,e){var w,v,u
try{w=B.dTl(d)
if(w==null)return null
v=w.ff(e)
return v}catch(u){return null}},
crc(d,e){var w,v,u
try{w=B.dTl(d)
if(w==null)return null
v=A.dS(w.bP(0,null),e)
return v}catch(u){return null}},
LS(d,e){var w,v,u,t=B.dTj(d,e)
if(t==null)return null
w=d.ge7().a.a
v=1/w[0]
u=w[12]
w=w[13]
return new A.v((t.a+-u)*v,(t.b+-w)*v)},
dTi(d,e){var w=d.ge7().a.a,v=w[0]
return new A.v(e.a*v+w[12],e.b*v+w[13])},
eEX(d,e,f,g){return B.eQn(d,e,f)},
e7B(d){var w,v=d.ge7().a,u=d.as
u.toString
w=B.B2(v,u,0)
u=d.a.f
return B.euC(w,(w.c-w.a)*u.y2,(w.d-w.b)*u.bw)},
aOB(d,e,f){var w,v=B.crc(d,B.dTi(d,new A.v(e.a,e.b)))
if(v==null)return null
w=B.crc(d,B.dTi(d,new A.v(e.c,e.d)))
if(w==null)return null
return A.wj(f.ff(v),f.ff(w))},
eAY(d,e,f){var w,v,u,t,s,r=d.ch
if(r)d.a.toString
if(!r)return
B.dTp(d,!0,!0)
r=d.ge7()
w=r.a
v=d.as
v.toString
u=B.B2(w,v,0)
t=d.dn
if(t==null||d.fD!==r.a.a[0]){d.dn=u.gbl()
d.fD=r.a.a[0]}else if(u.gbl().al(0,t).gdX()*r.a.a[0]>=8){d.mw=u.gbl().al(0,t)
d.dn=u.gbl()}w=d.a.f
v=B.e7B(d)
r=r.a.a[0]
s=d.c
s.toString
s=A.ac(s,null,x.w).w
d.a.toString
B.e7C(d,e,d.id,v,!0,D.qS,w.xr,r*s.b,u)},
eB3(d){return new B.crS(d)},
crQ(d){return new B.crR(d)},
dTp(d,e,f){var w,v,u,t,s,r,q,p,o,n=null
if(d.R8==null)return
if(f){d.a.toString
w=d.ch&&d.y!=null&&d.as!=null}else w=!1
if(w){w=d.y
w.toString
v=d.ge7().a
u=d.as
u.toString
t=w.KK(B.B2(v,u,0))}else t=D.di
w=d.x1
s=w==null?n:w.a.a
w=d.x2
r=w==null?n:w.a.a
q=s!=null&&r!=null?Math.min(s,r):n
p=s!=null&&r!=null?Math.max(s,r):n
o=d.RG
w=o==null
v=!1
if((w?n:o.a)==q)if((w?n:o.b)==p){v=A.fq(w?n:o.c,t)
w=v}else w=v
else w=v
if(w)return
d.RG=new A.aQQ(q,p,t)
w=A.au(x.S)
for(v=J.aj(t);v.t();)w.E(0,v.gC(v)+1)
if(q!=null)w.E(0,q)
if(p!=null)w.E(0,p)
v=d.R8
if(v!=null)v.cbe(w)},
e7C(d7,d8,d9,e0,e1,e2,e3,e4,e5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6=null
if(!B.a1K(d7,d9))return
d9.a=!1
w=x.t
v=A.a([],w)
u=A.a([],x.jm)
t=A.a([],w)
s=A.a([],w)
d7.a.toString
r=C.tF.jT()
r.b=D.aX
d7.a.toString
if(e0==null)e0=e5
w=d9===d7.id
q=w?A.H(x.S,x.fL):d6
p=x.S
o=J.bB(d7.y.KK(e5),new B.cry(),p).dd(0)
d9.b=o
n=o.ca(0,0,new B.crz(d7,e5))
for(o=d9.b,o=A.dd(o,o.r,A.N(o).c),m=d9.r,l=o.$ti.c;o.t();){k=o.d
j=m.h(0,k==null?l.a(k):k)
if((j==null?d6:j.a)===C.H6)j.b.T(0)}o=d9.w
m=A.N(o).i("bs<1>")
m=A.G(new A.bs(o,m),m.i("J.E"))
l=m.length
i=0
for(;i<m.length;m.length===l||(0,A.I)(m),++i){h=m[i]
if(!d9.b.k(0,h)){k=o.H(0,h)
if(k!=null){k.a.T(0)
k.b.T(0)}}}g=d7.y.KK(e0)
if(w){d7.a.toString
w=d7.gGI()
o=A.a([],x.G)
for(m=J.aj(g);m.t();){l=m.gC(m)
k=d7.w.Q
k===$&&A.f()
o.push(k[l])}o=w.gahf()
w.a.a.toString
o.ca8(C.ctz)
f=w.e
if(f!=null)o=o.b.h(0,f.gbY())!==f
else o=!1
if(o){w.d=w.e=null
w.c=D.a3}}w=J.cU(g)
e=w.dK(g,new B.crA(),p).dd(0)
d=new B.crx(e5,new B.crJ(e5),new B.crI(e5,d7))
o=d9.c
m=A.N(o)
l=m.i("bt<1,2>")
a0=A.G(new A.bt(o,l),l.i("J.E"))
D.c.b9(a0,new B.crB(d,d7))
for(l=a0.length,i=0;i<a0.length;a0.length===l||(0,A.I)(a0),++i){a1=a0[i]
k=a1.b.c
if(k!=null){a2=a1.a
a3=d9.b.k(0,a2)
k.aaz(e.k(0,a2),a3)}}l=d9.e
k=A.N(l)
a2=k.i("bt<1,2>")
a2=A.G(new A.bt(l,a2),a2.i("J.E"))
a3=a2.length
i=0
for(;i<a2.length;a2.length===a3||(0,A.I)(a2),++i){a1=a2[i]
a4=d9.b.k(0,a1.a)
a5=a1.b.c
if(a5!=null)a5.aaz(a4,a4)}for(a2=A.cl(d9.gapp(),p),a3=d9.x,a2.v(0,new A.bs(a3,A.N(a3).i("bs<1>"))),a3=d9.y,a2.v(0,new A.bs(a3,A.N(a3).i("bs<1>"))),a2=A.dd(a2,a2.r,A.N(a2).c),a3=a2.$ti.c;a2.t();){a5=a2.d
if(a5==null)a5=a3.a(a5)
if(!e.k(0,a5)){d9.T8(a5)
d9.a5w(a5)}}p=A.cl(new A.bs(o,m.i("bs<1>")),p)
p.v(0,new A.bs(l,k.i("bs<1>")))
D.c.v(v,new A.R(p,new B.crC(e),A.N(p).i("R<1>")))
d7.a.toString
for(w=w.gS(g),p=q!=null,m=r!==null,k=d8.c,a2=x.bE,a6=d6,a7=a6;w.t();){a3=w.gC(w)
a8=d7.x.a[a3]
a5=d7.w.Q
a5===$&&A.f()
a9=a5[a3]
if(a7==null)a7=a9.gbY()
a6=a9.gbY()
if(!a9.giS())t.push(a9.gbY())
b0=o.h(0,a9.gbY())
b1=l.h(0,a9.gbY())
b2=d7.a.f.RG
if(b2==null)b2=new B.crD(d7)
a3=d7.c
a3.toString
a5=d7.d
a5.toString
b3=b2.$4(a3,a9,a5,d7.bb.f)
b4=B.dTm(d7,b3,a9.gde(a9),a9.gbd(a9),a9.gde(a9)*a9.gbd(a9)*d9.b.a)
if(m){d7.a.toString
d8.dk(new A.ag(a8.a+2-2,a8.b+2-2,a8.c+2+2,a8.d+2+2),r)}d7.a.toString
a3=b0==null
if(a3)s.push(a9.gbY())
a5=!a3
if(a5){b5=b0.a
$.aH()
b6=new A.de(D.b3,D.aX,D.b9,D.ba,D.b7)
b6.z=e2
d8.qS(b5,new A.ag(0,0,b5.c,b5.d),a8,b6)}else{$.aH()
b5=new A.de(D.b3,D.aX,D.b9,D.ba,D.b7)
b5.r=A.d9(d7.gai4()).gB(0)
d8.dk(a8,b5)}b7=a9.gde(a9)>0&&a9.gbd(a9)>0?e4*Math.max((a8.c-a8.a)/a9.gde(a9),(a8.d-a8.b)/a9.gbd(a9)):0
b8=a3?d6:b0.b
if(b8==null)b8=0
b9=(b8>b4||b8>=b7)&&b8<=B.dTm(d7,b3,a9.gde(a9),a9.gbd(a9),a9.gde(a9)*a9.gbd(a9))?b8:b4
if(!a9.giS())d7.a.toString
c0=!1
a3=!a5||b0.e||b0.b!==b9
c0=a3
if(c0)u.push(new A.aQV(a9,a8,b4))
a3=b7>b9
c1=a3?B.eB_(d7,d9,a9,e4,e5,n):d6
if(b7>b9&&b1!=null){a3=b1.f
c2=a3.a
J.bJ(k.save())
k.clipRect(A.jp(a8),$.vl()[1],!0)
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
c8=new A.ag(b5+(a3.a-b6)*c3/c4,c5+(a3.b-c6)*c7/c8,b5+(a3.c-b6)*c3/c4,c5+(a3.d-c6)*c7/c8)
a3=c8}b5=new A.de(D.b3,D.aX,D.b9,D.ba,D.b7)
b5.z=e2
d8.qS(a5,new A.ag(0,0,a5.c,a5.d),a3,b5)
k.restore()}if(p&&d9.b.k(0,a9.gbY())){a3=a9.gbY()
q.m(0,a3,B.eAV(d7,!0,c0,a9,b1,c1,b0,c0?b4:b9,a8))}h=a9.gbY()
d7.a.toString
c9=B.aji(d7,h,!0,new B.crE(d9,h,d7))
if(c9!=null){d0=d7.bAE(a9.gbY())
if(d0!=null){a3=d7.c
a3.toString
a5=A.aA(a3).X.b
if(a5==null){a3=a3.a_(a2)
a3=(a3==null?D.nn:a3).x
d1=a3}else d1=a5
if(d1==null)d1=D.Cl
for(a3=new A.o8(d0.aQG().a()),a5=a8.a,b5=a8.c-a5,b6=a8.b,c3=a8.d-b6;a3.t();){c4=a3.b
c5=c4.a
c6=c5.b
c7=c4.b
c7=B.Y4(B.Y5(c5.a.c,c6+c4.c,c6+c7),a9,new A.ao(b5,c3))
c6=new A.de(D.b3,D.aX,D.b9,D.ba,D.b7)
c6.r=d1.gB(0)
d8.dk(new A.ag(c7.a+a5,c7.b+b6,c7.c+a5,c7.d+b6),c6)}}}d7.gGI().a.a.toString
a3=d7.a.f.aD
if(a3!=null)for(i=0;i<1;++i)a3[i].$3(d8,a8,a9)}D.c.b9(u,new B.crF(d))
if(D.c.aO(u,new B.crG(d9))){w=d9.gapp()
w=A.G(w,A.N(w).c)
o=w.length
i=0
for(;i<w.length;w.length===o||(0,A.I)(w),++i){h=w[i]
if(!d9.b.k(0,h))d9.aOC(h,!1)}}for(w=u.length,d2=!1,i=0;i<u.length;u.length===w||(0,A.I)(u),++i){d3=u[i]
d2=B.eAZ(d7,d9,d3.a,d3.c,d2)||d2}if(v.length!==0){d4=d7.ax
if(d4!=null&&d4>0){w=d7.w.Q
w===$&&A.f()
d5=w[d4-1]
d9.c9j(v,e3,d5,new B.crH(d7,d5))}}d7.a.toString
if(p){d7.ew=new B.cqi(d7.cy,e5,q)
w=d7.d
if(w!=null)w.gDh().eP(0)}},
eAV(d,e,f,g,h,i,j,k,l){var w,v=null
if(!g.giS())return new B.SX(l,C.fnp,v,0,D.cz)
if(i!=null){w=i.a?h:v
return new B.SX(l,C.fnr,w,i.c,i.b)}if(g.gde(g)*k<1||g.gbd(g)*k<1)return new B.SX(l,C.fno,v,0,D.cz)
return new B.SX(l,C.fnq,f?v:j,k,D.cz)},
eAW(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=a3.w
if(a3.c==null||a2==null)return C.RH
w=a3.a
if(!w.c.b.u(0,a3.ie))return C.rI
v=a3.x
u=a3.y
if(!a3.ch||v==null||u==null||a3.as==null)return C.rI
w=a3.ge7().a
t=a3.as
t.toString
s=B.B2(w,t,0)
r=u.KK(s)
w=J.P(r)
if(w.gad(r))return C.do1
q=a3.ew
if(q==null||q.a!==a3.cy||!q.b.u(0,s)||q.c.a!==w.gD(r))return C.rI
p=a3.id
A:for(w=w.gS(r),t=q.c,o=v.a,n=p.y,m=p.e,l=p.x,k=p.c,j=a3.CW.d,i=!1;w.t();){h=w.gC(w)
g=h+1
f=t.h(0,g)
if(f==null||!f.a.u(0,o[h]))return C.rI
e=!0
switch(f.b.a){case 0:continue A
case 1:d=a2.Q
d===$&&A.f()
if(!d[h].giS()&&j.V(0,g)){i=e
continue A}return C.rI
case 2:a0=f.c
if(a0!=null&&k.h(0,g)===a0&&!a0.e)continue A
h=l.h(0,g)
h=h==null?null:h.c
if(h===f.d){i=e
continue A}return C.rI
case 3:a0=f.c
if(a0!=null&&m.h(0,g)===a0&&!a0.e)continue A
a1=n.h(0,g)
if(a1!=null){h=a1.c
h=h.b.u(0,f.e)&&h.c===f.d}else h=!1
if(h){i=e
continue A}return C.rI}}return i?C.do2:C.do3},
eB5(d){d.a.toString
return!1},
eB0(d,e){var w=A.aA(e).X.b
if(w==null){w=e.a_(x.bE)
w=(w==null?D.nn:w).x}return w==null?D.Cl:w},
aji(d,e,f,g){var w,v=null,u=d.w,t=!0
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
B.aOC(d,e,!1,g==null&&f?B.eB2(d):g)
return v},
aOC(d,e,f,g){var w,v,u,t=d.w,s=d.p4,r=new B.crw(d,t,f,d.db),q=!0
if(t!=null)if(s!=null)if(r.$0()){q=t.Q
q===$&&A.f()
q=e>q.length}if(q)return A.ds(null,x.Q)
q=t.Q
q===$&&A.f()
if(!q[e-1].giS())return A.ds(null,x.Q)
w=s.fR(0,e)
if(w!=null)return A.ds(w,x.Q)
q=d.rx
v=q.h(0,e)
if(v!=null&&!f)return v
u=A.ee()
u.sf1(B.aEh(d,new B.cru(r,e,t,s,g,d),x.Q).fj(new B.crv(d,e,u)))
r=u.bj()
q.m(0,e,r)
return r},
eAX(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
if(d.ap!==C.JG&&B.aOF(d))return!1
if(d.w==null||d.x==null)return!1
for(w=d.y.amd(e),v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u]
s=d.x.a[t]
if(!s.k(0,e))continue
r=d.w.Q
r===$&&A.f()
q=r[t]
p=B.aji(d,q.gbY(),!1,null)
if(p==null)continue
for(r=p.d,o=r.$ti,r=new A.bk(r,r.gD(0),o.i("bk<b0.E>")),n=s.a,m=s.c-n,l=s.b,k=s.d-l,o=o.i("b0.E");r.t();){j=r.d
j=B.Y4((j==null?o.a(j):j).d,q,new A.ao(m,k))
if(new A.ag(j.a+n-3,j.b+l-3,j.c+n+3,j.d+l+3).k(0,e))return!0}}return!1},
eB1(d){return new B.crO(d)},
jS(d,e){var w
if(e)d.z=!0
d.p1.E(0,d.ge7().a)
w=d.d
if(w!=null)w.gDh().eP(0)},
eB2(d){return new B.crP(d)},
e7A(d,e){var w=Math.max(0,Math.max(e.a-d.c,d.a-e.c)),v=Math.max(0,Math.max(e.b-d.d,d.b-e.d))
return w*w+v*v},
dTm(d,e,f,g,h){var w
if(d.a.f.y1==null)return e
if(!isFinite(e)||e<=0||!isFinite(f)||!isFinite(g)||f<=0||g<=0)return 0
w=Math.max(1,D.m.ah(Math.min(d.gks().a,d.a.f.xr),12))
return Math.max(1/Math.min(f,g),Math.min(e,Math.sqrt(w/Math.max(f*g,h))))},
e7D(d,e,f,g,h,i){var w,v
if(!B.a1K(d,e)){g.p()
return!1}w=g.a
v=h.bWg(0,!0,e.b.k(0,f),new B.crN(d,i,e,f,g),w.c*w.d*8)
if(v==null){e.a=!0
g.p()
return!1}g.c=v
return!0},
eAZ(d,e,f,g,h){var w,v,u,t
if(!B.a1K(d,e))return!1
w=f.gde(f)*g
v=f.gbd(f)*g
if(w<1||v<1)return!1
if(!B.dTn(d,e.x,f.gbY(),g))return!1
if(!e.c.V(0,f.gbY()))u=!h||e.b.k(0,f.gbY())
else u=!1
if(u){B.aOA(d,e,f,w,v,g)
return!1}u=e.d
t=u.h(0,f.gbY())
if(t!=null)t.T(0)
t=d.c==null
if(!t)d.a.toString
if(t)return!1
u.m(0,f.gbY(),A.cx(d.a.f.cu.e,new B.crK(d,e,f,w,v,g)))
return!0},
aOA(d,e,f,g,h,i){return B.eAT(d,e,f,g,h,i)},
eAT(d,e,f,g,a0,a1){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j,i,h
var $async$aOA=A.h(function(a2,a3){if(a2===1){s.push(a3)
w=t}for(;;)switch(w){case 0:h={}
h.a=g
h.b=a0
h.c=a1
if(!B.a1K(d,e)){w=1
break}if(!B.dTn(d,e.x,f.gbY(),a1)){w=1
break}q=a1
l=e.c.h(0,f.gbY())
if(l!=null&&!l.e&&l.b===a1){w=1
break}p=f.a61()
o=e.b.k(0,f.gbY())?C.RF:C.H6
if(!e.bUZ(f.gbY(),p,o)){w=1
break}e.bTA(f.gbY(),p)
n=null
m=0
t=3
w=6
return A.b(A.dQT(new B.crq(h,d,p,n,f,e,o,q,m),x.H),$async$aOA)
case 6:r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
h=f.gbY()
e.r.H(0,h)
k=e.f
j=k.h(0,h)
i=j==null
if(!i)J.l2(j,p)
i=i?null:J.bD(j)
if(i===!0)k.H(0,h)
if(d.c!=null&&p.a)B.jS(d,!1)
if(d.c!=null&&e===d.id){h=d.d
if(h!=null)h.gDh().eP(0)}w=r.pop()
break
case 5:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$aOA,v)},
eB_(d,a0,a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e={}
e.a=a2
if(!B.a1K(d,a0))return f
w=d.x.a[a1.gbY()-1]
v=w.fX(a3)
u=v.c-v.a
t=v.d-v.b
a2=B.dTm(d,a2,u,t,a4)
e.a=a2
if(u<1||t<1)return f
s=B.edW(w,v,a2,0)
r=s==null
if(!r)q=s.f<1||s.r<1
else q=!1
if(q)return f
p=Math.min(d.gks().a,d.a.f.xr)
o=a4>0?u*t/a4:0
u=r?f:s.f*s.r
if(u==null)u=0
n=Math.max(u,D.l.eL(p/12*o))
u=new B.crM(e,n,w,v)
m=a0.e.h(0,a1.gbY())
if(m!=null&&!m.e&&u.$1(m.f)){a0.aOB(a1.gbY())
return new A.a1Y(!0,m.f.b,e.a)}t=a0.w
l=t.h(0,a1.gbY())
if(l!=null&&!l.b.a&&u.$1(l.c))return new A.a1Y(!1,l.c.b,e.a)
r=a0.y
q=r.h(0,a1.gbY())
k=q==null?f:q.c
j=k!=null&&u.$1(k)?k:B.edW(w,v,e.a,Math.min(n,D.m.ah(d.gks().c9R(),12)))
if(j==null)return f
i=new A.a1Y(!1,j.b,e.a)
if(!B.dTn(d,r,a1.gbY(),j))return i
e=t.h(0,a1.gbY())
if(e!=null){e.a.T(0)
e.b.T(0)}h=a1.a61()
g=A.ee()
g.sf1(new B.aOw(A.cx(d.a.f.cu.f,new B.crL(a0,a1,g,d,h,j)),h,j))
t.m(0,a1.gbY(),g.bj())
return i},
crr(d,e,f,g,h){return B.eAU(d,e,f,g,h)},
eAU(a3,a4,a5,a6,a7){var w=0,v=A.l(x.eG),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$crr=A.h(function(a8,a9){if(a8===1){s.push(a9)
w=t}for(;;)switch(w){case 0:a1=new B.crs(a3,a4,a7,a5,a6)
if(!a1.$0()){u=null
w=1
break}q=new B.crt(a3,a7,a4,a5,a6)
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
f=a3.gks()
d=a4.b.k(0,a5.gbY())&&a3.gks().e<=a3.gks().f
h=f.cb6(l*k*12,d)
if(h==null){a4.a=!0
u=null
w=1
break}t=4
f=a3.gai4()
a3.a.toString
w=7
return A.b(B.Y0(a5,C.vR,f,a7,null,j,o,p,k,C.RF,l,n,m),$async$crr)
case 7:i=a9
if(i==null||!a1.$0()){if(i==null&&!a7.a)q.$0()
u=null
r=[1]
w=5
break}g=new B.LQ(a6,i,e,A.n(a5.gde(a5))+"x"+A.n(a5.gbd(a5))+"/"+a5.gm4().a)
i=null
if(!a1.$0()){g.p()
u=null
r=[1]
w=5
break}if(!B.e7D(a3,a4,a5.gbY(),g,h,!0)){u=null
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
return A.k($async$crr,v)},
dTn(d,e,f,g){var w,v=e.h(0,f)
if(v==null)return!0
if(J.B(v.c,g))return v.a<3&&!v.gao2()
w=e.H(0,f)
if(w!=null)w.p()
return!0},
dTo(d,e,f,g,h){var w=e.h(0,f),v=w==null
if(v||!J.B(w.c,g)){if(!v)w.p()
w=new B.re(g,h.i("re<0>"))
e.m(0,f,w)}w.c8Q(B.eB4(d))},
eB4(d){return new B.crT(d)},
e7M(d,e,f){d.ba=e
d.aY=f
B.jS(d,!1)},
eBb(d,e){if(d.bJ&&d.bf!==D.fQ)return
d.ap=C.JG
d.aD=!1
d.ba=null
d.x1=B.a1L(d,B.LS(d,e.a))
d.x2=null
B.LT(d,!0)
d.a27()},
eBj(d){return new B.ct6(d)},
eBk(d){return new B.ct7(d)},
eBi(d){return new B.ct5(d)},
e7K(d,e){var w
if(d.ap!==C.JG)return
w=B.a1L(d,e)
if(w!=null){d.x2=w
B.LT(d,!0)}},
LT(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null
d.gUX()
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
p=u.Fu(t,s)
o=u.c
n=B.btU(o[p.b],r,q)
m=p.gaRd()
m=m==null?i:m.f
d.aa=new B.nd(n,m==null?C.mD:m,C.vS,u,t)
t=B.btU(o[p.c-1],r,q)
o=p.gaTe()
o=o==null?i:o.f
d.ae=new B.nd(t,o==null?C.mD:o,C.RG,u,s)}else{u=t<s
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
m=B.btU(s,n[m],d.x.a[m])
o=new B.pC(u,t,o).gaRd()
s=o==null?i:o.f
d.aa=new B.nd(m,s==null?C.mD:s,C.vS,u,t)
u=k.a
t=k.b
s=u.c[t]
o=d.w.Q
o===$&&A.f()
n=u.a-1
n=B.btU(s,o[n],d.x.a[n])
o=new B.pC(u,0,t+1).gaTe()
s=o==null?i:o.f
d.ae=new B.nd(n,s==null?C.mD:s,C.RG,u,t)}}j=d.xr
if(j!=null)u=!j.a.u(0,d.x1)||!j.b.u(0,d.x2)
else u=!1
if(u)d.xr=null
if(e){d.aFV()
B.jS(d,!1)}},
a1L(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
if(e==null)return null
for(w=d.y.amd(e),v=w.length,u=e.a,t=e.b,s=d.p2,r=0;r<w.length;w.length===v||(0,A.I)(w),++r){q=w[r]
p=d.x.a[q]
if(!p.k(0,e))continue
o=d.w.Q
o===$&&A.f()
n=o[q]
m=B.aji(d,q+1,!0,new B.csD(d))
if(m==null)continue
o=p.a
l=p.b
k=B.brT(new A.v(u+-o,t+-l),n,new A.ao(p.c-o,p.d-l))
j=s.aRu(m).aTN(m.c,k,8)
if(j!=null)return new B.IY(m,j)}return null},
aOF(d){var w
d.a.toString
w=d.bf
return w===D.dl},
a1K(d,e){var w=!1
if(d.c!=null){d.a.toString
w=e===d.id||d.tT}return w},
ajk(d,e){var w,v,u,t
if(d.tT===e)return
d.tT=e
if(e)return
w=d.k1
w.T7()
w.alX()
w.b.a6(0)
d.lV=d.mx=null
v=w.c
v=A.G(new A.bp(v,A.N(v).i("bp<2>")),x.m)
w=w.e
D.c.v(v,new A.bp(w,A.N(w).i("bp<2>")))
w=v.length
u=0
for(;u<v.length;v.length===w||(0,A.I)(v),++u){t=v[u].c
if(t!=null)t.aaz(!1,!1)}},
eBc(c2,c3,c4,c5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8=null,b9=new B.csW(c2,c3),c0=new B.csV(b9,c2,c3),c1=B.dTl(c2)
c2.a.toString
c2.gUX()
w=c1==null||c2.aa==null||c2.ae==null
if(w){B.ajk(c2,!1)
return c0.$0()}v=B.aOB(c2,c2.aa.a,c1)
u=B.aOB(c2,c2.ae.a,c1)
if(v==null||u==null){B.ajk(c2,!1)
return c0.$0()}t=b8
s=b8
r=b8
q=b8
p=b8
o=b8
n=b8
m=b8
if((B.aOF(c2)||c2.aT===D.dl)&&c2.ap!==C.JG){c2.a.toString
l=B.eBf(c2)
w=c2.aa
if(w!=null){if(c2.ap===C.hD)k=C.amQ
else k=c2.hB===C.hD?C.amP:C.amO
switch(w.b.a){case 0:case 3:s=c4.a-v.a
r=c4.b-v.b
break
case 1:t=v.c+0
r=c4.b-v.b
break
case 2:t=v.c+0
r=c4.b-v.b
break}n=l.$3(c3,w,k)}w=c2.ae
if(w!=null){if(c2.ap===C.i_)k=C.amQ
else k=c2.hB===C.i_?C.amP:C.amO
c2.a.toString
switch(w.b.a){case 0:case 3:q=u.c+0
p=u.d+0
break
case 1:o=c4.a-u.a
p=u.d+0
break
case 2:o=c4.a-u.a
p=u.d+0
break}m=l.$3(c3,w,k)}}else c2.hO=c2.jr=null
w=c2.ap
switch(w.a){case 2:w=c2.x1
w.toString
j=c2.x2
j.toString
w=w.arV(0,j)?C.hD:C.i_
break
case 3:w=c2.x1
w.toString
j=c2.x2
j.toString
w=w.arV(0,j)?C.i_:C.hD
break
default:break}i=new B.csX()
h=new B.csY(c4)
g=new B.csE(c4,h)
c2.a.toString
j=w===C.hD
f=!j
e=!f||w===C.i_
d=b8
if(e){if(j){e=c2.aa
e.toString
a0=e}else if(w===C.i_){e=c2.ae
e.toString
a0=e}else{if(c2.ao===C.hD){e=c2.aa
e.toString}else{e=c2.ae
e.toString}a0=e}e=c2.aT
if(e===D.dl){e=B.eBm(c2)
a1=c2.d
a1.toString
a2=e.$3(a0,a1,C.BL)}else a2=!1
if(a2){a3=j?v:u
if(j){j=c2.hO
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
a6=new A.v(e+(a5.a-(e-j.a/2)),a6.b)}j=B.eBh(c2)
a7=j.$3(a0,C.BL,a6)
a8=B.eB8(c2,c3,a7,C.BL)
l=B.eBg(c2)
d=l.$7(c3,a0,C.BL,a8,new A.ao(a7.c-a7.a,a7.d-a7.b),c2.bG,a5)
if(d!=null&&!i.$1(d)){j=c2.mx!=null?D.dn:D.a_
d=A.arW(b8,new B.Lm(d,new B.csF(c2,c3),new A.z("magnifier",x.O)),D.aG,j,C.fcq,a5.a,b8,a5.b,b8)
c2.mx=c2.lV}}else c2.lV=c2.mx=null}j=d!=null
B.ajk(c2,j)
c2.a.toString
e=c2.aT
a1=c2.ba
a9=a1==null
b0=!a9
if(b0)b1=!0
else{b1=e===D.dl&&c2.aa!=null&&c2.ae!=null&&c2.ap===C.l0
if(b1)c2.aY=C.amL}e=!1
if(b1)if(c2.ap===C.l0){if(a9){e=c2.ao
e=e===C.hD||e===C.i_||c2.aD}else e=!0
e=e&&c5}if(e){b2=b0?c2.aTX(c3,a1):b8
e=c2.aJ
if(!e&&b2!=null)b3=b2
else{if(e){c2.aJ=!1
e=c2.jr
b3=e==null?b8:new A.v(e.c,e.d)
if(b3==null){e=c2.hO
b3=e==null?b8:e.gbl()}}else b3=b8
if(b3==null)b3=c2.bG
e=c2.hO
if(e!=null&&c2.jr!=null){a1=c2.aa
switch(a1==null?b8:a1.b){case C.mD:if(e.dZ(16).k(0,b3))b3=new A.v(v.a+0,v.d+8)
b4=v.jO(u)
if(b4.d-b4.b<60&&b4.c-b4.a<250){e=c2.jr
b3=new A.v(e.c,e.d)}e=c2.jr
if(e.dZ(16).k(0,b3))b3=new A.v(e.c,e.d)
break
case C.H7:case C.zz:b5=b3.al(0,e.gbl()).gpx()
a1=c2.jr
b3=b5<b3.al(0,a1.gbl()).gpx()?new A.v(e.a+8,e.d+8):new A.v(a1.c+8,a1.b+8)
break}c2.ba=c2.c5n(c3,b3)}}b6=b9.$3(b3,b8,c2.aY)
if(b6!=null&&!i.$1(b6)){e=c2.ao
a1=e===C.hD
if(a1)a0=c2.aa
else a0=e===C.i_?c2.ae:b8
a3=a1?v:u
a4=a1?c2.hO:c2.jr
e=c2.zE
if(b2!=null)b7=h.$2(b2,e==null?b8:new A.ao(e.c-e.a,e.d-e.b))
else{e=e==null?b8:new A.ao(e.c-e.a,e.d-e.b)
e=g.$5(e,a3,a4,a0,c2.bG)
b7=e==null?D.N:e}b6=A.be(b8,new B.Lm(b6,new B.csG(c2,c3),new A.z("contextMenu",x.O)),b8,C.fcp,b7.a,b8,b7.b,b8)}else c2.zE=null}else b6=b8
if(!f||w===C.i_)c2.ao=w
w=A.a([],x.p)
if(n!=null){f=c2.ap===C.hD?C.atZ:C.atY
w.push(A.be(r,A.ku(A.cL(b8,new B.Lm(n,new B.csH(c2,c3),new A.z("anchorA",x.O)),D.G,!1,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,B.e7L(c2),new B.csN(c2),new B.csO(c2),new B.csP(c2),b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,!1,D.aJ),f,b8,b8,new B.csQ(c2),new B.csR(c2),new B.csS(c2),!0),b8,C.fcn,t,s,b8,b8))}if(m!=null){f=c2.ap===C.i_?C.atZ:C.atY
w.push(A.be(b8,A.ku(A.cL(b8,new B.Lm(m,new B.csT(c2,c3),new A.z("anchorB",x.O)),D.G,!1,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,B.e7L(c2),new B.csU(c2),new B.csI(c2),new B.csJ(c2),b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,!1,D.aJ),f,b8,b8,new B.csK(c2),new B.csL(c2),new B.csM(c2),!0),b8,C.fco,q,o,p,b8))}if(j)w.push(d)
if(b6!=null)w.push(b6)
return w},
eBm(d){return new B.ct9(d)},
aOD(d,e,f,g){var w,v=null,u={},t=B.eB0(d,e)
u.a=u.b=null
switch(g.a){case 0:w=new A.Y(t.j(0.7),!0)
break
case 2:w=new A.Y(t.j(1),!1)
break
case 1:w=new A.Y(t.j(1),!0)
break
default:w=v}u.b=w.a
u.a=w.b
return A.eW(v,v,v,new B.a0F(new B.csy(u,f),new B.csz(),v),new A.ao(30,30))},
eB7(d,e,f,g){var w,v=null
switch(f.b.a){case 0:w=x.v
if(f.c===C.vS){w=new A.bV($.aH().r,D.ao,v,v,A.a([],w))
w.L(new A.cQ(30,0))
w.L(new A.bl(30,30))
w.L(new A.bl(0,30))
w.L(new A.dQ())
return B.aOD(d,e,w,g)}else{w=new A.bV($.aH().r,D.ao,v,v,A.a([],w))
w.L(new A.cQ(0,0))
w.L(new A.bl(30,0))
w.L(new A.bl(0,30))
w.L(new A.dQ())
return B.aOD(d,e,w,g)}case 1:case 2:w=x.v
if(f.c===C.vS){w=new A.bV($.aH().r,D.ao,v,v,A.a([],w))
w.L(new A.cQ(0,30))
w.L(new A.bl(30,30))
w.L(new A.bl(0,0))
w.L(new A.dQ())
return B.aOD(d,e,w,g)}else{w=new A.bV($.aH().r,D.ao,v,v,A.a([],w))
w.L(new A.cQ(0,0))
w.L(new A.bl(30,0))
w.L(new A.bl(30,30))
w.L(new A.dQ())
return B.aOD(d,e,w,g)}case 3:w=new A.bV($.aH().r,D.ao,v,v,A.a([],x.v))
w.L(new A.cQ(0,0))
w.L(new A.bl(30,0))
w.L(new A.bl(30,30))
w.L(new A.bl(0,30))
w.L(new A.dQ())
return B.aOD(d,e,w,g)}},
eBf(d){return new B.ct1(d)},
eBa(d,e,f,g){var w,v,u,t,s=e.d,r=s.c[e.e],q=d.w.Q
q===$&&A.f()
w=r.c-r.a
v=r.b-r.d
switch(q[s.a-1].gm4().a&1){case 0:s=new A.Y(w,v)
break
default:s=new A.Y(v,w)
break}u=e.b
A:{if(C.mD===u||C.H7===u||C.H8===u){s=new A.aG(s.b,2,0.2)
break A}if(C.zz===u){s=new A.aG(s.a,0.2,2)
break A}s=null}t=s.a
q=e.a
w=t*s.b
s=t*s.c
return new A.ag(q.a-w,q.b-s,q.c+w,q.d+s)},
eBh(d){return new B.ct4(d)},
eB8(d,e,f,g){return A.dn(new B.csB(f,d))},
eBg(d){return new B.ct2(d)},
eB6(d,e,f){var w,v,u,t,s=null,r=x.lu,q=A.a([],r),p=f.f,o=p.w.z
p=(o==null?s:(o.a&16)!==0)!==!1&&p.x1!=null&&p.x2!=null
if(p)q.push(new A.iF(new B.csw(f),D.CP,s,s))
p=f.f.aD
if(!p)q.push(new A.iF(new B.csx(f),D.CQ,s,s))
d.a.toString
if(q.length===0)return s
w=A.eC(e,D.bQ,x.aD)
r=A.a([],r)
for(p=q.length,v=0;v<q.length;q.length===p||(0,A.I)(q),++v){u=q[v]
if(u.d==null){o=u.b
o=B.eB9(d,o==null?u.gdz(0).b:o,w)
t=u.gdz(0)
r.push(new A.iF(u.a,s,t,o))}else r.push(u)}return new A.bW(D.aN,s,s,B.efr(e,new A.Uz(r,new A.Ru(f.b,f.c),s)),s)},
eBe(d){return new B.ct0(d)},
eB9(d,e,f){var w,v=null,u="Select all",t="Search Web"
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
aOE(d){var w=d.bN
if(w!=null)w.aX(0)
d.bw=null
d.ap=C.l0
d.a.toString
B.ajk(d,!1)},
e7L(d){return new B.ct3(d)},
dTq(d){var w=d.bw
if(w!=null&&d.c!=null&&d.w!=null&&d.x!=null)B.e7J(d,B.LS(d,w))},
eBd(d,e){var w,v,u,t,s,r=D.l.U((e.a-d.I.a)/1e6,0,0.05)
d.I=e
w=d.bw
v=d.as
if(w==null||v==null)return
u=B.dTj(d,w)
if(u==null)return
t=new B.ct_()
s=new A.v(t.$2(u.a,v.a),t.$2(u.b,v.b)).aV(0,r)
if(!s.u(0,D.N))B.aOz(d,new B.csZ(s,d))
B.dTq(d)},
eBl(d){return new B.ct8(d)},
e7F(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=B.a1L(d,e)
if(l!=null)return l
w=d.y.aTM(e)
v=d.x.a
if(w==null)return m
u=B.aji(d,w+1,!0,m)
if(u==null||u.c.length===0)return m
t=v[w]
s=t.a
r=t.b
q=e.al(0,new A.v(s,r))
p=d.w.Q
p===$&&A.f()
o=B.brT(q,p[w],new A.ao(t.c-s,t.d-r))
n=d.p2.aRu(u).c5c(u.c,o)
return n==null?m:new B.IY(u,n)},
e7H(d,e,f){var w,v,u,t,s,r,q
if(d.bJ&&d.b1==null)return
w=f.a
v=B.LS(d,w)
u=e===C.hD
t=u?d.aa:d.ae
if(v==null||t==null)return
s=t.a
r=B.a1L(d,s.gbl())
if(r==null)return
q=d.b1
if(q!=null)q.T(0)
d.b1=null
d.bJ=!1
B.aOE(d)
d.ap=e
d.aD=!1
d.ba=null
if(u){d.y2=new A.v(s.a,s.b).al(0,v)
d.x1=r}else{d.y2=new A.v(s.c,s.d).al(0,v)
d.x2=r}d.bw=w
d.I=D.a_
w=d.bN;(w==null?d.bN=d.K_(B.eBl(d)):w).jY(0)
B.LT(d,!0)
d.a27()
d.a.toString},
e7J(d,e){var w,v,u,t=null
if(e==null)return!1
w=d.ap
if(w===C.hD){w=d.y2
w.toString
v=B.e7F(d,e.ag(0,w))
if(v==null)return!1
w=d.x1
w=w==null?t:w.a
if(J.B(w,v.a)){w=d.x1
w=w==null?t:w.b
w=w===v.b}else w=!1
if(w)return!0
d.x1=v}else if(w===C.i_){w=d.y2
w.toString
u=B.e7F(d,e.ag(0,w))
if(u==null)return!1
w=d.x2
w=w==null?t:w.a
if(J.B(w,u.a)){w=d.x2
w=w==null?t:w.b
w=w===u.b}else w=!1
if(w)return!0
d.x2=u}else return!1
B.LT(d,!0)
return!0},
e7I(d,e,f){if(d.bJ)return
if(d.bw==null)return
d.bw=f.a
d.ba=null
B.dTq(d)
if((e===C.hD?d.aa:d.ae)!=null)d.a.toString},
e7G(d,e,f){if(d.bw==null)return
B.e7J(d,B.LS(d,f.a))
B.aOE(d)
if((e===C.hD?d.aa:d.ae)!=null)d.a.toString
d.ap=C.l0
d.aD=!1
B.LT(d,!0)},
csC(d,e){B.aOE(d)
B.ajk(d,!1)
d.ba=d.aa=d.ae=d.x1=d.x2=null
d.aD=!1
B.LT(d,e)},
dRF(d,e){var w=d.a
return new A.v(e.a/2-w[12],e.b/2-w[13]).fs(0,w[0])},
B2(d,e,f){var w=B.dRF(d,e),v=f*2,u=d.a[0]
return A.eq(w,(e.b-v)/u,(e.a-v)/u)},
euC(d,e,f){return new A.ag(d.a-e,d.b-f,d.c+e,d.d+f)},
edb(d){var w,v
if(d==null)return
w=A.ax(d)
v=d.a
if(w===C.f2I){v.toString
B.jS(v,!1)}else{v.toString
B.jS(v,!0)}},
eNb(d,e){var w,v=d.a,u=v==null?null:v.cH
if(u!=null){w=v.x
w=w==null?null:w.a.length
w=w!==e.a.length}else w=!0
if(w)return!1
u.$1(e)
return!0},
E2:function E2(d,e){this.a=d
this.b=e},
aOH:function aOH(d,e,f){var _=this
_.a=d
_.b=e
_.c=!1
_.Y$=0
_.a1$=f
_.b_$=_.bb$=0},
ctb:function ctb(d){this.a=d},
B3:function B3(d){this.a=null
this.b=d
this.c=$},
bu4:function bu4(d){this.a=d},
cqH:function cqH(d,e,f,g,h,i,j,k,l){var _=this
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
cqK:function cqK(){},
cqL:function cqL(){},
cqM:function cqM(){},
cqN:function cqN(){},
cqI:function cqI(){},
cqO:function cqO(d){this.a=d},
cqU:function cqU(){},
cqT:function cqT(d,e,f){this.a=d
this.b=e
this.c=f},
cqJ:function cqJ(d){this.a=d},
cqP:function cqP(d){this.a=d},
cqS:function cqS(){},
cqQ:function cqQ(d){this.a=d},
cqR:function cqR(d){this.a=d},
re:function re(d,e){var _=this
_.c=d
_.a=0
_.b=null
_.$ti=e},
akN:function akN(){},
aOw:function aOw(d,e,f){this.a=d
this.b=e
this.c=f},
a2S:function a2S(d,e){this.a=d
this.b=e},
SX:function SX(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cqi:function cqi(d,e,f){this.a=d
this.b=e
this.c=f},
q4:function q4(d,e,f){var _=this
_.a=d
_.b=e
_.c=null
_.d=f
_.e=!1},
LQ:function LQ(d,e,f,g){var _=this
_.f=d
_.a=e
_.b=f
_.c=null
_.d=g
_.e=!1},
c3i:function c3i(d,e){var _=this
_.a=!1
_.b=null
_.c=d
_.d=e},
crl:function crl(d){this.a=d},
cro:function cro(d){this.a=d},
crj:function crj(d){this.a=d},
crk:function crk(d){this.a=d},
crm:function crm(d){this.a=d},
crd:function crd(d){this.a=d},
cre:function cre(d){this.a=d},
crf:function crf(d){this.a=d},
crg:function crg(d){this.a=d},
cri:function cri(d){this.a=d},
crp:function crp(d){this.a=d},
crn:function crn(d){this.a=d},
cr9:function cr9(d,e){this.a=d
this.b=e},
cr7:function cr7(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
cr8:function cr8(d,e){this.a=d
this.b=e},
cra:function cra(d,e,f){this.a=d
this.b=e
this.c=f},
btu:function btu(d,e){this.a=d
this.c=e},
cqG:function cqG(d){this.a=d},
aOu:function aOu(d,e,f){this.f=d
this.b=e
this.a=f},
a0F:function a0F(d,e,f){this.b=d
this.c=e
this.a=f},
bYx:function bYx(d,e){var _=this
_.a=d
_.b=$
_.c=e
_.e=_.d=null},
bYy:function bYy(d){this.a=d},
crS:function crS(d){this.a=d},
crR:function crR(d){this.a=d},
cry:function cry(){},
crz:function crz(d,e){this.a=d
this.b=e},
crA:function crA(){},
crI:function crI(d,e){this.a=d
this.b=e},
crJ:function crJ(d){this.a=d},
crx:function crx(d,e,f){this.a=d
this.b=e
this.c=f},
crB:function crB(d,e){this.a=d
this.b=e},
crC:function crC(d){this.a=d},
crD:function crD(d){this.a=d},
crE:function crE(d,e,f){this.a=d
this.b=e
this.c=f},
crF:function crF(d){this.a=d},
crG:function crG(d){this.a=d},
crH:function crH(d,e){this.a=d
this.b=e},
crw:function crw(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cru:function cru(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
crv:function crv(d,e,f){this.a=d
this.b=e
this.c=f},
crO:function crO(d){this.a=d},
crP:function crP(d){this.a=d},
crN:function crN(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
crK:function crK(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
crq:function crq(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
crM:function crM(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
crL:function crL(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
crs:function crs(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
crt:function crt(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
crT:function crT(d){this.a=d},
ct6:function ct6(d){this.a=d},
ct7:function ct7(d){this.a=d},
ct5:function ct5(d){this.a=d},
csD:function csD(d){this.a=d},
csW:function csW(d,e){this.a=d
this.b=e},
csV:function csV(d,e,f){this.a=d
this.b=e
this.c=f},
csX:function csX(){},
csY:function csY(d){this.a=d},
csE:function csE(d,e){this.a=d
this.b=e},
csF:function csF(d,e){this.a=d
this.b=e},
csG:function csG(d,e){this.a=d
this.b=e},
csQ:function csQ(d){this.a=d},
csR:function csR(d){this.a=d},
csS:function csS(d){this.a=d},
csO:function csO(d){this.a=d},
csP:function csP(d){this.a=d},
csN:function csN(d){this.a=d},
csH:function csH(d,e){this.a=d
this.b=e},
csK:function csK(d){this.a=d},
csL:function csL(d){this.a=d},
csM:function csM(d){this.a=d},
csI:function csI(d){this.a=d},
csJ:function csJ(d){this.a=d},
csU:function csU(d){this.a=d},
csT:function csT(d,e){this.a=d
this.b=e},
ct9:function ct9(d){this.a=d},
csy:function csy(d,e){this.a=d
this.b=e},
csz:function csz(){},
ct1:function ct1(d){this.a=d},
ct4:function ct4(d){this.a=d},
csB:function csB(d,e){this.a=d
this.b=e},
csA:function csA(d,e,f){this.a=d
this.b=e
this.c=f},
ct2:function ct2(d){this.a=d},
ct0:function ct0(d){this.a=d},
csw:function csw(d){this.a=d},
csx:function csx(d){this.a=d},
ct3:function ct3(d){this.a=d},
ct8:function ct8(d){this.a=d},
ct_:function ct_(){},
csZ:function csZ(d,e){this.a=d
this.b=e},
aOG:function aOG(d,e,f){var _=this
_.ax=d
_.ch=_.ay=!1
_.a=e
_.Y$=0
_.a1$=f
_.b_$=_.bb$=0},
cta:function cta(d){this.a=d},
a2G:function a2G(d,e){this.a=d
this.b=e},
a2l:function a2l(d,e){this.a=d
this.b=e},
IY:function IY(d,e){this.a=d
this.b=e},
nd:function nd(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
azV:function azV(d,e){this.a=d
this.b=e},
Y1:function Y1(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.x=_.w=_.r=$},
btF:function btF(d){this.a=d},
btG:function btG(){},
azQ:function azQ(d,e){this.a=d
this.b=e},
Y6:function Y6(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.f=f
_.r=g
_.a=h},
ajj:function ajj(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0){var _=this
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
_.aJ=_.aD=!1
_.ba=_.aT=null
_.aY=q
_.b1=null
_.bJ=!1
_.cu=null
_.cY=!1
_.cP=null
_.bG=r
_.bf=null
_.Y=s
_.b_=_.bb=_.a1=null
_.bn=t
_.ep=_.eB=_.da=_.eo=null
_.eC=!1
_.aw=_.X=_.fW=null
_.b8=0
_.aR=_.ie=_.ew=_.cH=_.P=null
_.mw=u
_.mx=_.lV=_.jr=_.hO=_.fD=_.dn=null
_.tT=!1
_.zE=null
_.hB=v
_.pC=$
_.a78=null
_.em$=w
_.bQ$=a0
_.c=_.a=null},
cs5:function cs5(){},
cs6:function cs6(){},
cs1:function cs1(d,e,f){this.a=d
this.b=e
this.c=f},
crY:function crY(d){this.a=d},
crZ:function crZ(d){this.a=d},
cs_:function cs_(d,e){this.a=d
this.b=e},
cs0:function cs0(){},
cs4:function cs4(d){this.a=d},
cs7:function cs7(d,e){this.a=d
this.b=e},
cs3:function cs3(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
css:function css(d){this.a=d},
cst:function cst(d){this.a=d},
csr:function csr(d){this.a=d},
csn:function csn(d){this.a=d},
csp:function csp(d){this.a=d},
csq:function csq(d){this.a=d},
cso:function cso(d){this.a=d},
csm:function csm(d){this.a=d},
csk:function csk(d){this.a=d},
csl:function csl(d){this.a=d},
csj:function csj(d){this.a=d},
csb:function csb(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
csc:function csc(d,e){this.a=d
this.b=e},
csd:function csd(d,e,f){this.a=d
this.b=e
this.c=f},
cse:function cse(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
csf:function csf(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
csa:function csa(d){this.a=d},
cs9:function cs9(d){this.a=d},
crV:function crV(){},
crW:function crW(){},
crX:function crX(){},
cs8:function cs8(d){this.a=d},
cs2:function cs2(d){this.a=d},
csg:function csg(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
csh:function csh(d,e){this.a=d
this.b=e},
csi:function csi(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
csu:function csu(d){this.a=d},
csv:function csv(d){this.a=d},
apf:function apf(){},
bu5:function bu5(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bu6:function bu6(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1){var _=this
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
_.aD=w
_.cu=a0
_.Y=a1},
aan:function aan(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.f=g},
Pv:function Pv(d,e){this.a=d
this.b=e},
Pw:function Pw(d,e){this.a=d
this.b=e},
B4:function B4(){},
qM:function qM(d,e){this.a=d
this.b=e},
aap:function aap(){},
Y7:function Y7(d,e){this.a=d
this.b=e},
azW:function azW(d,e,f){this.a=d
this.e=e
this.f=f},
bu7:function bu7(){},
azX:function azX(){},
crU:function crU(){this.a=null},
eTs(d,e){var w=d.b,v=e.b
if(w==null||v==null)return!1
return w.d!==v.d},
bu9:function bu9(){},
aaq:function aaq(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aar:function aar(d,e){this.a=d
this.d=e},
bu8:function bu8(d,e,f,g,h){var _=this
_.a=null
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h},
bub:function bub(){},
azY:function azY(){},
bua:function bua(){},
bud:function bud(){},
bID:function bID(){this.a=""},
etk(d){var w,v,u,t=new Uint16Array(511)
for(w=0;w<511;++w){v=w/510
u=d.$1(v)
if(!isFinite(u)||u<0||u>1)throw A.y(A.he(u,"transform("+A.n(v)+")","Expected a finite lightness from 0 to 1"))
t[w]=D.l.ab(u*510)}return new B.aae(D.Rf.bUG(t))},
aae:function aae(d){this.a=d
this.b=$},
bti:function bti(){},
btj:function btj(d,e,f){this.a=d
this.b=e
this.c=f},
etl(d){return D.c.eD(C.chs,new B.btk(d.toLowerCase()),new B.btl())},
azJ:function azJ(d,e,f){this.a=d
this.b=e
this.c=f},
pB:function pB(d,e,f){this.c=d
this.a=e
this.b=f},
btk:function btk(d){this.a=d},
btl:function btl(){},
btp(d,e){var w=0,v=A.l(x.H),u
var $async$btp=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:w=3
return A.b(d.a2L(e,!0),$async$btp)
case 3:w=1
break
case 1:return A.j(u,v)}})
return A.k($async$btp,v)},
rX:function rX(){},
Pr:function Pr(){},
wa:function wa(d,e){this.a=d
this.b=e},
azK:function azK(d){this.b=d},
azN:function azN(){},
azS:function azS(){},
azO:function azO(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
nV:function nV(d,e,f){this.c=d
this.a=e
this.b=f},
Ps:function Ps(){},
y2:function y2(d,e,f){this.a=d
this.b=e
this.c=f},
dRG(d,e){var w=0,v=A.l(x.a),u
var $async$dRG=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:u=B.bu1(d,d.gbY())
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dRG,v)},
etn(d){var w=d.ga6v(d).y,v=w.$ti.i("dW<1>"),u=v.i("p5<c4.T>")
return new A.et(new B.btv(d),new A.p5(new B.btw(d),new A.dW(w,v),u),u.i("et<c4.T,y3>"))},
azP(d,e){var w=0,v=A.l(x.jK),u,t=2,s=[],r=[],q,p,o,n,m,l
var $async$azP=A.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=d.ga6v(d).Q
l===$&&A.f()
n=l[d.gbY()-1]
if(n.giS()){u=n
w=1
break}q=new A.bC(new A.aT($.b9,x.oj),x.ck)
l=new B.btA(q)
m=new B.btB(q)
p=B.etn(d).hb(new B.btx(l),new B.bty(l),m)
o=null
if(e!=null)e.d_(new B.btz(l),m,x.H)
t=3
w=6
return A.b(q.a,$async$azP)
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
if(l!=null)J.a41(l)
w=7
return A.b(J.a41(p),$async$azP)
case 7:w=r.pop()
break
case 5:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$azP,v)},
etr(d,e){if(e===d.gbY())return d
return B.etq(d,e)},
fP:function fP(){},
btH:function btH(){},
btw:function btw(d){this.a=d},
btv:function btv(d){this.a=d},
btA:function btA(d){this.a=d},
btB:function btB(d){this.a=d},
btx:function btx(d){this.a=d},
bty:function bty(d){this.a=d},
btz:function btz(d){this.a=d},
Pu:function Pu(d,e){this.a=d
this.b=e},
btg:function btg(d,e){this.a=d
this.b=e},
E1:function E1(){},
aak:function aak(d,e){this.a=d
this.b=e},
btI(d,e){if(e.b(d))return d
if(d instanceof B.IX)return B.btI(d.a,e)
return null},
etp(d,e){var w
for(w=d;;){if(e.$1(w))return w
if(w instanceof B.IX)w=w.a
else return null}},
etq(d,e){var w=B.etp(d,new B.btK())
w.toString
return new B.IX(w,e)},
IX:function IX(d,e){this.a=d
this.b=e},
btK:function btK(){},
y3:function y3(){},
aal:function aal(d,e){this.a=d
this.b=e},
Y3:function Y3(d,e){this.a=d
this.b=e},
e32(d){var w,v=$.eha()
A.h4(d)
w=v.a.get(d)
if(w==null){w=x.S
w=new B.azR(A.H(w,x.a),A.H(w,x.gE),A.H(w,w),A.au(w),new A.Y(!1,!1))
w.bCJ(0,d)
v.m(0,d,w)
v=w}else v=w
return v},
e31(d){var w=d.d
return 256+d.b.length*2+d.c.length*64+w.ca(w,0,new B.btP())},
azR:function azR(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=0
_.w=h},
btQ:function btQ(d){this.a=d},
btR:function btR(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
btS:function btS(d,e,f){this.a=d
this.b=e
this.c=f},
btN:function btN(d){this.a=d},
btO:function btO(d){this.a=d},
btP:function btP(){},
btM:function btM(d,e){this.a=d
this.b=e},
btL:function btL(d,e){this.a=d
this.b=e},
azT:function azT(d,e){this.a=d
this.b=e},
y4:function y4(d,e){this.a=d
this.b=e},
Y5(d,e,f){var w,v,u,t,s,r,q,p,o,n,m
if(f==null)f=0
if(e==null)e=J.aq(d)
for(w=J.CK(d,f).jy(0,e-f),v=w.$ti,w=new A.bk(w,w.gD(0),v.i("bk<at.E>")),v=v.i("at.E"),u=1/0,t=-1/0,s=-1/0,r=1/0;w.t();){q=w.d
if(q==null)q=v.a(q)
p=q.a
if(p<u)u=p
o=q.b
if(o>t)t=o
n=q.c
if(n>s)s=n
m=q.d
if(m<r)r=m}if(u===1/0)throw A.y(A.aS("No rects"))
return new B.j4(u,t,s,r)},
j4:function j4(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Pt:function Pt(d,e){this.a=d
this.b=e},
k0:function k0(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
btT:function btT(){},
lD:function lD(d,e){this.a=d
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
aam:function aam(d,e,f){this.a=d
this.b=e
this.c=f},
bu1(d,e){var w=0,v=A.l(x.a),u,t,s
var $async$bu1=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:w=3
return A.b(d.KZ(),$async$bu1)
case 3:t=g
s=t==null?new B.Pt("",C.ac5):t
u=B.etv(s,e)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$bu1,v)},
etv(d,e){var w,v,u,t,s,r,q,p,o,n=B.etu(d,!0),m=A.a([],x.jf),l=n.a,k=new B.k0(e,n.c,l,new Bn.lK(m,x.b4))
for(w=n.b,v=w.length,u=x.hO,t=0,s=0;s<w.length;w.length===v||(0,A.I)(w),++s,t=p){r=w[s]
q=r.b
p=t+q
o=new B.aeb(l,t,p-t,u)
m.push(new B.qN(k,t,q,B.Y5(o,null,null),o,r.a))}return k},
etu(d,e){var w,v,u,t,s,r,q,p,o=B.ett(d),n=o.b,m=o.a,l=A.a([],x.jn),k=new B.bID(),j=A.a([],x.d),i=new B.bu0(),h=new B.btV(k,n,!0,j,m,l),g=new B.btZ(new B.btY(i,n),new B.bu_(new B.btX(n),i),n,new B.btW(l,m,h),h)
for(w=$.dXW().hL(0,m),w=new A.o4(w.a,w.b,w.c),v=x.F,u=0;w.t();){t=w.d
s=(t==null?v.a(t):t).b
r=s.index
if(u<r)g.$3$newLineEnd(u,r,r+s[0].length)
else if(k.a.length>0){q=D.c.gam(j)
p=q.a
j.push(new B.j4(p,q.b,p,q.d))
p=k.a
k.a=p+"\n"}u=r+s[0].length}w=m.length
if(u<w)g.$2(u,w)
return new A.aQG(j,l,k.a)},
ett(d){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.d),l=d.a,k=$.dXW().hL(0,l),j=A.G(k,A.N(k).i("J.E"))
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
D.c.v(m,D.c.dW(k,s,r))}if(w<l.length){l=u+D.b.aA(l,w)
D.c.v(m,D.c.fg(k,w))}else l=u
return new B.Pt(l.charCodeAt(0)==0?l:l,m)},
bu0:function bu0(){},
btY:function btY(d,e){this.a=d
this.b=e},
btV:function btV(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
btW:function btW(d,e,f){this.a=d
this.b=e
this.c=f},
btX:function btX(d){this.a=d},
bu_:function bu_(d,e){this.a=d
this.b=e},
btZ:function btZ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
buc:function buc(){},
aeb:function aeb(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.$ti=g},
dLu(d,e,f,g){return B.eQ0(d,e,f,g,g)},
eQ0(d,e,f,g,h){var w=0,v=A.l(h),u,t=2,s=[],r=[],q,p,o
var $async$dLu=A.h(function(i,j){if(i===1){s.push(j)
w=t}for(;;)switch(w){case 0:o=$.dVz.h(0,d)
if(o==null){o=new A.Hk()
$.dVz.m(0,d,o)}q=o
t=3
w=6
return A.b(q.xu(new B.dLv(e,g),f,g),$async$dLu)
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
if(q.a==null)$.dVz.H(0,d)
w=r.pop()
break
case 5:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$dLu,v)},
dLv:function dLv(d,e){this.a=d
this.b=e},
ePl(d,e,f,g){var w,v,u,t=d.a,s=J.P(t),r=A.im(0,null,s.gD(t),null,null),q=e.$1(g)
for(w=r,v=0;v<w;){u=v+D.m.hZ(w-v,1)
if(f.$2(e.$1(s.cN(t,u)),q)<0)v=u+1
else w=u}return v},
ed6(d){return d},
b_H(d,e,f){return B.eTy(d,e,f)},
eTy(d,e,f){var w=0,v=A.l(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$b_H=A.h(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:l=$.b_().b
l===$&&A.f()
r=l
l=r.gaL().e.a
l=l==null?null:l.r
q=l==null?null:l.a
if(q==null){u=!1
w=1
break}p=D.b.q(A.a6(e.a,"Art.",""))
t=4
l=d.r
w=7
return A.b(r.a0("artigos_anotacoes").hj(0).a9("user_id",q).a9("tabela_codigo",l).a9("numero_artigo",p),$async$b_H)
case 7:o=D.b.q(f)
w=o.length!==0?8:9
break
case 8:n=x.N
w=10
return A.b(r.a0("artigos_anotacoes").ex(0,A.a5(["tabela_codigo",l,"numero_artigo",p,"artigo_id",l+"::"+A.n(p),"anotacao",o,"user_id",q],n,n)),$async$b_H)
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
return A.k($async$b_H,v)},
dJG(d,e){return B.eP6(d,e)},
eP6(d,e){var w=0,v=A.l(x.jv),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$dJG=A.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=$.b_().b
l===$&&A.f()
r=l
l=r.gaL().e.a
l=l==null?null:l.r
q=l==null?null:l.a
if(q==null){u=null
w=1
break}p=D.b.q(A.a6(e.a,"Art.",""))
t=4
w=7
return A.b(r.a0("artigos_anotacoes").az(0,"anotacao").a9("user_id",q).a9("tabela_codigo",d.r).a9("numero_artigo",p).ce(0,"updated_at",!1).bA(1),$async$dJG)
case 7:o=g
n=o
if(J.bD(n)){u=null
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
return A.k($async$dJG,v)},
a7x(d){var w=0,v=A.l(x.gi),u,t
var $async$a7x=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=3
return A.b(AL.Wp(),$async$a7x)
case 3:t=f
if(t.k(0,d))t.H(0,d)
else t.E(0,d)
w=4
return A.b(C7.zq("favoritos",t.bp(0),null,null),$async$a7x)
case 4:w=5
return A.b(C8.MB("favoritos_excluidos_v1",d,!t.k(0,d)),$async$a7x)
case 5:u=t
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$a7x,v)},
ecp(d,e){return e>0&&d>1&&d<=e},
eME(d,e,f){if(!isFinite(f)||!isFinite(d)||f<=0||d<=0)return 5
return Math.min(Math.min(Math.max(e,5),4096/Math.max(f,d)),Math.sqrt(12582912/(f*d)))*0.999999999},
Dk(d){if(d==1/0||d==-1/0||isNaN(d))return d
return D.l.ab(d*1024)/1024},
dQn(d){var w=d.a,v=!0
if(!(w==1/0||w==-1/0)){w=d.c
if(!(w==1/0||w==-1/0)){w=d.b
if(!(w==1/0||w==-1/0)){w=d.d
w=w==1/0||w==-1/0}else w=v}else w=v}else w=v
return w},
ep1(d,e){if(B.dQn(d))return e
return d.zM(e)},
aqP(d,e){var w,v=J.P(d),u=v.gD(d),t=J.P(e),s=t.gD(e)
if(u!==s)return!1
if(d===e)return!0
for(w=0;w<v.gD(d);++w)if(!J.B(v.h(d,w),t.h(e,w)))return!1
return!0},
aEh(d,e,f){return B.dLu(d,e,null,f)},
dWo(d){var w=0,v=A.l(x.y),u
var $async$dWo=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:u=$.dY6().ED(d,new A.X8(A.ec6(D.rb),new A.a8p(!0,!0,D.cw),null))
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dWo,v)}},C,Bn,Q,W,X,Bo,Ab,Ac,Bp,Ad,Ax,Ae,G,Bq,Br,Bs,Bt,Bu,Ay,Bv,Bw,R,Af,Bx,By,Bz,BA,BB,BC,Az,AA,BD,BE,BF,BG,BH,BI,BJ,A2,S,A3,BK,BL,BM,BN,Ag,AB,BO,K,BP,Ah,BQ,BR,BS,AC,BT,BU,A4,BV,BW,BX,AD,BY,AE,BZ,C_,C0,Y,A5,C1,C2,AF,C3,AG,C4,AH,C5,C6,AI,C7,C8,Ai,AJ,C9,AK,A6,Ca,Cb,Cc,Cd,Ce,Cf,Cg,Ch,Ci,Cj,Ck,Cl,Cm,M,T,Z,Cn,AL,A_,Co,Cp,F,AM,AN,A7,Aj,Cq,Cr,E,Ak,Cs,AO,Ct,Cu,L
J=c[1]
A=c[0]
D=c[2]
AP=c[909]
U=c[768]
N=c[453]
AQ=c[917]
Al=c[661]
AR=c[672]
AS=c[912]
AT=c[154]
Am=c[319]
AU=c[905]
An=c[452]
AV=c[581]
AW=c[432]
Ao=c[305]
Ap=c[920]
AX=c[643]
AY=c[445]
AZ=c[786]
B_=c[523]
B0=c[253]
H=c[241]
B1=c[824]
B2=c[691]
B3=c[370]
B4=c[237]
B5=c[350]
V=c[246]
Aq=c[649]
A8=c[428]
Ar=c[534]
B6=c[550]
B7=c[571]
A0=c[395]
B8=c[880]
B9=c[245]
Ba=c[854]
Bb=c[339]
A9=c[762]
Bc=c[919]
Bd=c[244]
Aa=c[213]
Be=c[205]
Bf=c[914]
I=c[626]
Bg=c[368]
O=c[279]
As=c[389]
At=c[416]
Bh=c[366]
Bi=c[706]
Bj=c[558]
Au=c[394]
P=c[280]
A1=c[335]
Bk=c[336]
Bl=c[490]
Av=c[764]
Bm=c[525]
Aw=c[264]
B=a.updateHolder(c[60],B)
C=c[902]
Bn=c[105]
Q=c[881]
W=c[112]
X=c[910]
Bo=c[688]
Ab=c[100]
Ac=c[704]
Bp=c[492]
Ad=c[334]
Ax=c[477]
Ae=c[109]
G=c[867]
Bq=c[108]
Br=c[794]
Bs=c[176]
Bt=c[915]
Bu=c[651]
Ay=c[467]
Bv=c[684]
Bw=c[457]
R=c[160]
Af=c[911]
Bx=c[802]
By=c[891]
Bz=c[465]
BA=c[769]
BB=c[572]
BC=c[635]
Az=c[84]
AA=c[423]
BD=c[344]
BE=c[438]
BF=c[766]
BG=c[9]
BH=c[410]
BI=c[479]
BJ=c[632]
A2=c[809]
S=c[144]
A3=c[868]
BK=c[434]
BL=c[815]
BM=c[636]
BN=c[803]
Ag=c[186]
AB=c[440]
BO=c[155]
K=c[801]
BP=c[347]
Ah=c[236]
BQ=c[804]
BR=c[276]
BS=c[695]
AC=c[294]
BT=c[536]
BU=c[322]
A4=c[826]
BV=c[502]
BW=c[488]
BX=c[686]
AD=c[170]
BY=c[202]
AE=c[385]
BZ=c[538]
C_=c[220]
C0=c[194]
Y=c[278]
A5=c[448]
C1=c[514]
C2=c[562]
AF=c[547]
C3=c[557]
AG=c[521]
C4=c[567]
AH=c[568]
C5=c[734]
C6=c[80]
AI=c[222]
C7=c[219]
C8=c[218]
Ai=c[363]
AJ=c[918]
C9=c[878]
AK=c[340]
A6=c[916]
Ca=c[413]
Cb=c[317]
Cc=c[600]
Cd=c[596]
Ce=c[206]
Cf=c[813]
Cg=c[903]
Ch=c[913]
Ci=c[906]
Cj=c[320]
Ck=c[904]
Cl=c[498]
Cm=c[150]
M=c[126]
T=c[648]
Z=c[779]
Cn=c[422]
AL=c[134]
A_=c[182]
Co=c[325]
Cp=c[486]
F=c[162]
AM=c[117]
AN=c[83]
A7=c[221]
Aj=c[378]
Cq=c[116]
Cr=c[304]
E=c[231]
Ak=c[907]
Cs=c[665]
AO=c[675]
Ct=c[153]
Cu=c[908]
L=c[277]
B.buS.prototype={
R(){return"PixelFormat."+this.b}}
B.bjQ.prototype={
gde(d){return this.b},
aof(d,e){return this.c2Y(d,e)},
c2Y(d,e){var w=0,v=A.l(x.b6),u,t=this,s,r,q
var $async$aof=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:q=t.a
if(q==null)throw A.y(A.aS("Object is disposed"))
s=t.gde(0)
r=t.gde(0)
u=B.eLY(q,s,t.c,r,t.e)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$aof,v)}}
B.HE.prototype={
gnD(){var w,v=this,u=!0
if(v.b.length===0){w=v.d
if(!w.gby(w)){u=v.e
u=u.gby(u)||v.f.length!==0}}return u},
gaQQ(){var w=this.d.h(0,"titulo")
return D.b.q(A.n(w==null?"":w))},
ganq(){var w=this.d.h(0,"resumo")
return D.b.q(A.n(w==null?"":w))},
gaQP(){var w=this.d.h(0,"contexto")
return D.b.q(A.n(w==null?"":w))},
gc8C(){var w,v,u,t,s,r=A.a([],x.if),q=x.g.a(this.d.h(0,"ramos"))
q=J.aj(q==null?D.da:q)
w=x.f
while(q.t()){v=q.gC(q)
if(w.b(v)){u=J.P(v)
t=u.h(v,"titulo")
t=D.b.q(A.n(t==null?"":t))
s=B.Ab(u.h(v,"itens"))
u=u.h(v,"nota")
r.push(new A.aQS(s,D.b.q(A.n(u==null?"":u)),t))}}q=x.m1
r=A.G(new A.R(r,new B.b8j(),q),q.i("J.E"))
return r},
gaVV(){var w,v,u,t,s,r=A.a([],x.oP),q=x.g.a(this.d.h(0,"termos"))
q=J.aj(q==null?D.da:q)
w=x.f
while(q.t()){v=q.gC(q)
if(w.b(v)){u=J.P(v)
t=u.h(v,"titulo")
if(t==null)t=u.h(v,"termo")
t=D.b.q(A.n(t==null?"":t))
s=u.h(v,"texto")
u=s==null?u.h(v,"definicao"):s
r.push(new A.ak5(D.b.q(A.n(u==null?"":u)),t))}else if(D.b.q(A.n(v)).length!==0)r.push(new A.ak5(D.b.q(A.n(v)),""))}q=x.kq
r=A.G(new A.R(r,new B.b8k(),q),q.i("J.E"))
return r},
gaQM(){var w=this.e.h(0,"titulo")
return B.edo(A.n(w==null?"":w))},
gaq(){return this.a}}
B.atU.prototype={
gaIF(){var w=D.b.q(this.w)
if(this.x)return"ADCT, Art. "+w
return D.b.O(w.toLowerCase(),"art")?w:"Art. "+w},
gaJs(){if(this.x)return"ADCT"
var w=B.GD(this.w,!1)
return w.length===0?"":w.toUpperCase()},
gaFC(){var w=A.S("^[0-9]+",!0,!1,!1,!1).bo(B.GD(this.w,this.x))
w=w==null?null:w.b[0]
w=A.b8(w==null?"":w,null)
return w==null?0:w},
gaw_(){var w=this.c.r
return w.length!==0?w:B.eJV(this.f,this.w)},
A(d){var w,v=this,u=null,t=D.l.U(v.e,15,20)
switch(v.d){case"Ideia":w=new B.aM9(v.c,t,D.b.q(v.f).toLowerCase()+"-art"+B.GD(v.w,v.x),u)
break
case"Entenda":w=new B.aKd(v.c,t,v.r,v.gaIF(),v.gaJs(),v.gaFC(),v.gaw_(),D.b.q(v.f).toLowerCase()+"-art"+B.GD(v.w,v.x),u)
break
case"Exemplo":w=new B.aKq(v.c,t,v.r,v.gaIF(),v.gaJs(),v.gaFC(),v.gaw_(),D.b.q(v.f).toLowerCase()+"-art"+B.GD(v.w,v.x),u)
break
case"Pegadinhas":w=new B.aOI(v.c,t,u)
break
default:w=D.b5
break}return w}}
B.a53.prototype={
A(d){var w=null,v=D.l.U(this.e,15,20),u=this.c,t=x.p,s=A.a([A.d(u,w,w,w,w,w,C.e2U,w,w,w),D.J],t)
if(this.d)D.c.v(s,A.a([C.dNY,D.a7,A.d("Buscando o conte\xfado deste artigo.",w,w,w,w,w,A.ae(w,w,D.f,w,w,w,w,w,w,w,w,v,w,w,D.p,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w)],t))
else s.push(A.d("Conte\xfado de estudo ainda n\xe3o cadastrado para este artigo. O texto completo est\xe1 na aba Artigo.",w,w,w,w,w,A.ae(w,w,D.f,w,w,w,w,w,w,w,w,v,w,w,D.p,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w))
return A.x(s,D.n,new A.z("aviso-conteudo-estudo-"+u,x.O),D.d,D.e,0,D.i)}}
B.aM9.prototype={
A(d){var w,v,u,t,s,r,q,p=null,o=A.ac(d,D.T,x.w).w.a.a>=600,n=this.d,m=o?4:3,l=o?21:19,k=D.l.U(n+m,18,l),j=D.l.U(n,15,o?16:15.5)
n=A.a([D.o.j(0.24),G.l7],x.W)
m=A.p(22)
l=A.ah(D.o.j(0.42),1)
w=A.cW(0,A.Hp(90,!0,!1,p,new A.z("ideia-brilho-painel-"+this.e,x.O),!1,!1),p,0,0,0)
v=o?A8.qM:C.MQ
u=o?42:38
t=o?42:38
s=D.o.j(0.18)
r=A.p(14)
q=x.p
u=A.M(A.a([A.r(p,A.al(D.kA,D.bT,p,p,p,o?23:21),D.h,p,p,new A.u(s,p,p,r,p,p,D.k),p,t,p,p,p,p,p,u),D.V,C.b6q],q),D.j,p,D.d,D.e,0,p,p)
t=o?16:14
s=this.c
t=A.a([u,new A.aa(p,t,p,p),E.jo(s.b,p,p,A.ae(p,p,D.f,p,p,p,p,p,p,p,p,k,p,p,D.p,p,1.42,!0,p,p,p,p,p,p,p,p),p)],q)
u=s.c
if(u.length!==0)D.c.v(t,A.a([D.z,E.jo(u,p,p,A.ae(p,p,I.kj,p,p,p,p,p,p,p,p,j,p,p,D.p,p,1.55,!0,p,p,p,p,p,p,p,p),p)],q))
return A.r(p,new A.aN(D.U,p,D.Z,D.v,A.a([w,new A.C(v,A.x(t,D.n,p,D.d,D.e,0,D.i),p)],q),p),D.a1,p,p,new A.u(p,p,l,m,p,new A.aY(D.aN,D.b2,D.Q,n,p,p),D.k),p,p,C.f5j,p,p,p,p,p)}}
B.aKd.prototype={
A(d){var w,v,u,t,s,r,q,p,o=this,n=null,m="tabela",l=o.c,k=l.gaQQ().length!==0?l.gaQQ():l.a,j=l.ganq().length!==0&&l.ganq()!==l.c?l.ganq():"",i=k.length===0?o.f:k,h=l.d,g=A.a([new B.hw("Central",l.b,l.c,D.t,D.fM,B.Ab(h.h(0,"destaques")),n,D.t)],x.U)
if(l.gaQP().length!==0)g.push(new B.hw("Contexto","Onde este artigo mora",l.gaQP(),D.t,D.aK,D.t,n,D.t))
if(B.Ab(h.h(0,"passos")).length!==0)g.push(new B.hw("Passo a passo","A ordem de conferir o caso","Sem pular etapa, do fato ate a consequencia.",B.Ab(h.h(0,"passos")),AC.ls,D.t,n,B.Ab(h.h(0,"fluxo"))))
if(B.b8h(h.h(0,m))!=null)g.push(new B.hw("Tabela r\xe1pida",B.b8h(h.h(0,m)).a,"",D.t,D.Ow,D.t,B.b8h(h.h(0,m)),D.t))
for(w=l.gc8C(),v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u]
s=t.a
r=J.P(s)
q=r.gad(s)?"":r.gN(s)
s=r.gD(s)<=1?D.t:r.fg(s,1)
g.push(new B.hw(t.c,q,t.b,s,n,D.t,n,D.t))}if(B.Ab(h.h(0,"partes")).length!==0)g.push(new B.hw("Partes do artigo","Cada parte no seu papel","",B.Ab(h.h(0,"partes")),D.ib,D.t,n,D.t))
if(l.gaVV().length!==0){h=A.a([],x.s)
for(l=l.gaVV(),w=l.length,u=0;u<l.length;l.length===w||(0,A.I)(l),++u){p=l[u]
v=p.b
s=p.a
h.push(v.length===0?s:v+": "+s)}g.push(new B.hw("Palavras do artigo","Sem juridiqu\xeas",y.j,h,N.lr,D.t,n,D.t))}return B.Od(o.x,o.d,"Entenda",o.y,n,o.e,!0,o.w,g,j,n,o.f,o.r,i)}}
B.aKq.prototype={
A(d){var w,v,u,t,s,r=this,q=r.c,p=q.gaQM().length!==0?q.gaQM():"Exemplo do "+r.f,o=r.w,n=q.a
if(n.length===0)n=r.f
w=r.f
v=r.x
u=r.y
t=q.e
s=t.h(0,"texto")
return B.Od(v,r.d,"Exemplo",u,new B.OG(o,p,v,w,u,null),r.e,!1,o,A.a([new B.hw("Cena",p,B.edo(A.n(s==null?"":s)),D.t,D.dx,B.Ab(t.h(0,"destaques")),null,B.Ab(t.h(0,"fluxo"))),new B.hw("Como o artigo decide",q.b,q.c,D.t,D.c1,D.t,B.b8h(t.h(0,"tabela")),D.t)],x.U),"",null,w,r.r,n)}}
B.aOI.prototype={
A(d){var w,v,u,t,s=null
if(this.c.f.length===0)return new B.a53("Pegadinhas",!1,this.d,s)
w=A.a([D.o.j(0.24),G.l7],x.W)
v=A.p(22)
u=A.ah(D.o.j(0.42),1)
t=x.p
return A.x(A.a([A.r(s,A.x(A.a([A.M(A.a([A.r(s,C.bqE,D.h,s,s,new A.u(D.o.j(0.18),s,s,A.p(14),s,s,D.k),s,42,s,s,s,s,s,42),D.V,C.b7W],t),D.j,s,D.d,D.e,0,s,s),D.a7,C.ecD,D.M,C.enF],t),D.n,s,D.d,D.e,0,D.i),D.h,s,s,new A.u(s,s,u,v,s,new A.aY(D.aN,D.b2,D.Q,w,s,s),D.k),s,s,s,s,D.ek,s,s,s),D.J,A.dn(new B.ctd(this))],t),D.av,C.fbG,D.d,D.e,0,D.i)}}
B.OG.prototype={
gPU(){var w=this.r
return w==null?"cp-art"+this.c:w},
gaIE(){var w=this.f
return w==null?"artigo "+this.c:w},
A(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.e
if(k==null)k=B.eOm(m.c)
w=m.gaIE()
v=m.d
u=m.gPU()
t=x.O
s=A.p(24)
r=A.ah(D.bT.j(0.48),1.2)
q=A.a([new A.bv(0,D.ap,D.C.j(0.34),D.h8,26),new A.bv(0,D.ap,D.o.j(0.13),D.fP,30)],x.V)
p=m.gPU()
o=A.p(17)
n=x.p
return A.by(l,l,l,A.r(l,A.r(l,A.x(A.a([A.dn(new B.bk2(m,k)),new B.qn(A.r(l,A.M(A.a([A.r(D.x,C.boY,D.h,l,l,new A.u(D.o.j(0.16),l,l,A.p(12),l,l,D.k),l,38,l,l,l,l,l,38),D.V,A.Z(A.x(A.a([A.d(v,l,l,l,l,l,C.dY8,l,l,l),D.cx,C.emj],n),D.n,l,D.d,D.e,0,D.i),1)],n),D.n,l,D.d,D.e,0,l,l),D.h,l,l,C.aJg,l,l,l,l,C.b3Y,l,l,l),1,l)],n),D.av,l,D.d,D.e,0,D.i),D.a1,l,l,new A.u(D.L,l,l,o,l,l,D.k),l,l,new A.z("moldura-cena-exemplo-"+p,t),l,l,l,l,l),D.h,l,l,new A.u(D.y,l,r,s,q,l,D.k),l,l,new A.z("exemplo-imagem-"+u,t),l,D.dQ,l,l,l),!1,l,l,l,!1,l,!1,l,l,l,l,l,l,l,!0,l,l,l,"Imagem do exemplo pr\xe1tico do "+w+": "+v,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,D.a6,l)},
gaq(){return this.d}}
B.hw.prototype={
gaq(){return this.a}}
B.bKU.prototype={
gaq(){return this.a}}
B.aeJ.prototype={
A(d){if(A.ac(d,D.aw,x.w).w.ax)return A.pl(this.c,D.v,null)
return A.pl(A.kC(new B.bUp(),this.c,D.aA,AE.iF,null,new A.aZ(1.14,1,x._),x.i),D.v,null)}}
B.awa.prototype={
goQ(){var w=this.ay
return w==null?"cp-art"+this.c:w},
gavX(){var w=this.as
return w==null?"Art. "+this.c+"\xba":w},
gavZ(){var w=this.ax
return w==null?B.eJW(this.c):w},
gvw(){var w=A.a6(this.d.toLowerCase(),"\xe7","c")
w=A.a6(w,"\xe3","a")
return A.a6(w," ","-")},
gbQa(){var w=this.r
return w.length+D.c.ca(w,0,new B.bfx())},
A(d){return A.dn(new B.bfy(this))},
bKp(){var w=this,v=null,u=new B.bfv(),t=w.goQ(),s=w.gvw(),r=A.p(999),q=A.ah(D.c6.j(0.45),1)
return new A.bW(D.a8,v,v,A.db(D.a8,A.r(v,A.M(A.a([u.$2(D.ib,"Mapa"),D.V,u.$2(D.fM,""+w.r.length+" ramos"),D.V,u.$2(BS.yA,""+w.gbQa()+" elementos")],x.p),D.j,v,D.d,D.E,0,v,v),D.h,v,v,new A.u(U.oK,v,q,r,v,v,D.k),v,v,new A.z("resumo-folha-"+t+"-"+s,x.O),v,BN.oT,v,v,v),D.h,D.aL),v)},
bIm(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.r[d],h=k.goQ(),g=k.gvw(),f=A.p(8)
f=A.r(j,A.d(i.a,j,j,j,j,j,Bl.Iv,j,j,j),D.h,j,j,new A.u(D.qg,j,j,f,j,j,D.k),j,j,j,j,Bi.y9,j,j,j)
w=i.f
v=x.p
w=A.a([A.M(A.a([new A.bO(1,D.al,f,j),D.ad,new A.C(BU.m7,A.al(w==null?K.abv[D.m.a4(d,6)]:w,D.c6,j,j,j,22),j)],v),D.n,j,D.d,D.e,0,j,j)],v)
f=i.b
u=f.length
if(u!==0){t=k.w
D.c.v(w,A.a([BK.fj,A.d(f,j,j,j,j,j,A.ae(j,j,D.c6,j,j,j,j,j,j,j,j,u>42?D.l.U(t,14,17)+2:D.l.U(t,14,17)+4,j,j,D.p,j,1.12,!0,j,j,j,j,j,j,j,j),j,j,j)],v))}f=i.c
if(f.length!==0)D.c.v(w,A.a([D.ah,E.jo(f,j,j,A.ae(j,j,D.a5,j,j,j,j,j,j,j,j,D.l.U(k.w,14,17),j,j,D.p,j,1.45,!0,j,j,j,j,j,j,j,j),j)],v))
f=i.r
if(f.length!==0)w.push(k.brT(f))
f=i.d
if(J.cf(f))w.push(D.M)
for(u=f.length,t=k.w,s=x.k,r=0;r<f.length;f.length===u||(0,A.I)(f),++r){q=f[r]
p=D.b.cd(q,":")
if(p>2&&p<=42){o=D.b.Z(q,0,p)
n=D.l.U(t,14,17)
m=D.b.q(D.b.aA(q,p+1))
l=D.l.U(t,14,17)
o=A.a([new A.bm(o+": ",j,j,D.a3,j,j,j,j,j,j,new A.t(!0,D.c6,j,j,j,j,n-1,D.p,j,j,j,j,1.45,j,j,j,j,j,j,j,j,j,j,j,j,j)),new A.bm(m,j,j,D.a3,j,j,j,j,j,j,new A.t(!0,D.a5,j,j,j,j,l-1,D.p,j,j,j,j,1.45,j,j,j,j,j,j,j,j,j,j,j,j,j))],s)
o=A.eF(new A.bm(j,o,j,D.a3,j,j,j,j,j,j,j),j,j,j,j,j)}else{o=D.l.U(t,14,17)
o=E.jo(q,j,j,new A.t(!0,D.a5,j,j,j,j,o-1,D.p,j,j,j,j,1.45,j,j,j,j,j,j,j,j,j,j,j,j,j),j)}w.push(new A.C(BQ.Mq,new A.aV(D.F,D.d,D.e,D.n,j,D.i,j,0,A.a([C.deq,D.O,new A.aO(1,D.P,o,j)],v),j),j))}f=i.x
if(f.length!==0)w.push(k.bqb(f))
f=i.w
if(f!=null)w.push(k.bcZ(f))
return A.x(w,D.n,new A.z("ramo-folha-"+h+"-"+g+"-"+(d+1),x.O),D.d,D.e,0,D.i)},
brT(d){var w,v,u,t,s,r,q=null,p=this.goQ(),o=this.gvw(),n=A.a([],x.p)
for(w=d.length,v=this.w,u=0;u<d.length;d.length===w||(0,A.I)(d),++u){t=d[u]
s=new A.ap(6,6)
r=D.l.U(v,14,17)
n.push(A.r(q,A.d(t,q,q,q,q,q,new A.t(!0,D.qg,q,q,q,q,r-2,D.p,q,q,q,q,1.3,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q),D.h,q,q,new A.u(K.jH,q,q,new A.ay(s,s,s,s),q,q,D.k),q,q,q,q,C.N7,q,q,q))}return new A.C(AW.up,A.cv(D.az,n,D.aM,new A.z("grifos-folha-"+p+"-"+o,x.O),7,7),q)},
bqb(d){var w,v,u,t,s,r,q,p,o=null,n=this.goQ(),m=this.gvw(),l=x.p,k=A.a([],l)
for(w=this.w,v=0;v<d.length;v=s){u=new A.ap(12,12)
t=new A.as(D.c6.j(0.5),1,D.D,-1)
s=v+1
r=A.r(D.x,A.d(""+s,o,o,o,o,o,C.TU,o,o,o),D.h,o,o,K.tE,o,22,o,o,o,o,o,22)
q=d[v]
p=D.l.U(w,14,17)
u=A.a([A.r(o,new A.aV(D.F,D.d,D.e,D.n,o,D.i,o,0,A.a([r,A2.jX,new A.aO(1,D.P,A.d(q,o,o,o,o,o,new A.t(!0,D.a5,o,o,o,o,p-1,D.p,o,o,o,o,1.4,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o),o)],l),o),D.h,o,o,new A.u(U.oK,o,new A.bq(t,t,t,t),new A.ay(u,u,u,u),o,o,D.k),o,o,o,o,C9.Ds,o,o,o)],l)
if(v<d.length-1)u.push(C.dfo)
D.c.v(k,u)}return new A.C(AG.qG,A.x(k,D.av,new A.z("fluxo-folha-"+n+"-"+m,x.O),D.d,D.e,0,D.i),o)},
bcZ(d){var w,v,u,t,s,r,q=this,p=null,o=new B.bfw(q),n=q.goQ(),m=q.gvw(),l=A.d(d.a,p,p,p,p,p,A.ae(p,p,D.c6,p,p,p,p,p,p,p,p,D.l.U(q.w,14,17),p,p,D.p,p,1.3,!0,p,p,p,p,p,p,p,p),p,p,p),k=A.p(12),j=BO.bKV(D.c6.j(0.45)),i=x.p,h=A.a([],i)
for(w=d.b,v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u)h.push(o.$2$cabecalho(w[u],!0))
h=A.a([new Ag.k3(C.aJq,h)],x.cI)
for(w=d.c,v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u]
s=A.a([],i)
for(r=J.aj(t);r.t();)s.push(o.$1(r.gC(r)))
h.push(new Ag.k3(C.aJI,s))}return new A.C(AG.qG,A.x(A.a([l,D.M,A.dE(k,Ag.ZM(j,h,p,AB.uJ,AB.au4),D.a1,p)],i),D.av,new A.z("tabela-folha-"+n+"-"+m,x.O),D.d,D.e,0,D.i),p)}}
B.aKi.prototype={
aM(d,e){var w,v,u
$.aH()
w=A.b3()
w.r=D.c6.gB(0)
w.c=2
w.d=D.bL
for(v=e.b,u=0;u<v;){d.bM(new A.v(1,u),new A.v(1,D.m.U(u+5,0,v)),w)
u+=10}},
cL(d){return!1}}
B.aSL.prototype={
aM(d,e){var w,v,u
$.aH()
w=A.b3()
w.r=D.c6.gB(0)
w.c=2
w.d=D.bL
v=e.b
u=v/2
d.bM(new A.v(0,u),new A.v(4,u),w)
d.bM(new A.v(7,u),new A.v(11,u),w)
d.bM(new A.v(11,u),new A.v(15,1),w)
d.bM(new A.v(11,u),new A.v(15,v-1),w)},
cL(d){return!1}}
B.FG.prototype={
R(){return"TipoGrifoPronto."+this.b}}
B.axl.prototype={
R(){return"ImportanciaGrifoPronto."+this.b}}
B.bc.prototype={}
B.I8.prototype={}
B.axu.prototype={
A(d){var w,v,u,t,s,r,q=null,p=this.c,o=p?D.bs:D.f,n=A.ac(d,D.aw,x.w).w.ax,m=p?"Grifo pronto ativado. Toque para desativar.":"Ativar grifo pronto deste artigo",l=p?D.bs.j(0.16):D.xG,k=A.p(999),j=A.p(999),i=A.p(999),h=A.ah(p?D.bs.j(0.75):D.f.j(0.12),1),g=p?C.a1R:D.nz
g=A.al(g,o.j(p?1:0.72),q,q,q,17)
w=A.d("Grifo pronto",q,1,D.w,q,q,A.ae(q,q,o.j(p?1:0.82),q,q,q,q,q,q,q,q,13,q,q,D.p,q,1.1,!0,q,q,q,q,q,q,q,q),q,q,q)
v=n?D.a_:A0.e4
u=p?D.bs:D.f.j(0.18)
t=A.p(999)
s=n?D.a_:A0.e4
r=p?D.aD:D.a8
return A.by(q,!0,q,A.aX(!1,D.H,!0,k,A.az(!1,j,!0,A.r(q,A.M(A.a([g,D.ip,new A.bO(1,D.al,w,q),A2.jX,A.iE(q,Ce.b1j(r,A.r(q,q,D.h,q,q,new A.u(p?C.YJ:D.f,q,q,q,q,q,D.af),q,18,q,q,q,q,q,18),D.aA,s),q,D.aA,new A.u(u,q,q,t,q,q,D.k),v,q,24,C.f7X,q,BJ.MZ,q,42)],x.p),D.j,q,D.d,D.E,0,q,q),D.h,q,Cl.q3,new A.u(q,q,h,i,q,q,D.k),q,q,q,q,C.b2E,q,q,q),q,!0,q,q,q,q,C.f85,q,q,q,q,q,q,this.d,q,q,q,q,q,q,q),D.h,l,0,q,q,q,q,q,D.S),!1,q,q,q,!1,q,!1,q,q,q,q,q,q,q,q,q,q,q,m,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,p,q,q,D.a6,q)}}
B.ay5.prototype={
A(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=this.c
if(i.length===0)return D.b5
w=A.a([],x.lg)
for(v=i.length,u=0;t=i.length,u<t;i.length===v||(0,A.I)(i),++u){t=i[u].a.b
if(!D.c.k(w,t))w.push(t)}v=x.p
t=A.M(A.a([C.btp,A2.jX,A.Z(A.d("Grifo pronto ("+t+")",j,j,j,j,j,At.dI,j,j,j),1)],v),D.j,j,D.d,D.e,0,j,j)
s=A.d("Cada cor diz o papel do trecho na regra. Toque num termo grifado ou numa anota\xe7\xe3o para abrir o detalhe.",j,j,j,j,j,A.ae(j,j,D.f.j(0.68),j,j,j,j,j,j,j,j,13,j,j,j,j,1.45,!0,j,j,j,j,j,j,j,j),j,j,j)
r=A.a([],v)
for(q=w.length,u=0;u<w.length;w.length===q||(0,A.I)(w),++u){p=w[u]
r.push(B.aZ0(B.bSf(p),B.adU(p)))}t=A.a([t,D.eq,s,D.z,A.cv(D.az,r,D.aM,j,7,7),D.M],v)
for(s=x.O,o=0;o<i.length;++o){r=new A.ap(16,16)
q=i[o].a.b
n=new A.ap(999,999)
n=A.r(j,j,D.h,j,j,new A.u(B.adU(q),j,j,new A.ay(n,n,n,n),j,j,D.k),j,48,j,j,j,j,j,5)
q=A.a([B.aZ0(B.bSf(q),B.adU(q)),B.aZ0(B.dR4(i[o].a.c),D.f)],v)
m=i[o].a
l=A.d(m.a,j,j,j,j,j,Cg.avp,j,j,j)
k=D.f.j(0.74)
t.push(A.az(!1,new A.ay(r,r,r,r),!0,new A.C(D.m6,new A.aV(D.F,D.d,D.e,D.n,j,D.i,j,0,A.a([n,D.V,new A.aO(1,D.P,A.x(A.a([new A.pW(D.az,6,6,D.aM,q,j),D.eq,l,D.aa,A.d(m.d,j,j,j,j,j,new A.t(!0,k,j,j,j,j,13.5,j,j,j,j,j,1.5,j,j,j,j,j,j,j,j,j,j,j,j,j),j,j,j)],v),D.n,j,D.d,D.e,0,D.i),j)],v),j),j),j,!0,j,j,j,j,new A.z("grifo-pronto-item-"+o,s),j,j,j,j,j,j,new B.bly(this,o),j,j,j,j,j,j,j))}return A.x(t,D.n,C.fd2,D.d,D.e,0,D.i)}}
B.qn.prototype={
A(d){var w,v
if(A.ac(d,D.aw,x.w).w.ax)return this.c
w=Math.min(this.d,8)*70
v=520+w
return A.kC(new B.bcV(),this.c,new A.fB(w/v,1,D.aA),A.cy(0,0,v,0,0),null,new A.aZ(0,1,x._),x.i)},
glX(){return this.d}}
B.Yy.prototype={
K(){return new B.aPP(null,null)}}
B.aPP.prototype={
gqc(){var w,v=this,u=v.d
if(u===$){w=A.ct(null,C.b16,null,1,null,v)
v.d!==$&&A.ba()
v.d=w
u=w}return u},
b6(){var w,v,u=this
u.bL()
w=u.c
w.toString
if(A.ac(w,D.aw,x.w).w.ax){w=u.gqc()
w.aX(0)
w.sB(0,0)}else{w=u.gqc()
v=w.r
if(!(v!=null&&v.a!=null))w.wR(0,!0)}},
p(){this.gqc().p()
this.b5Z()},
A(d){return A.dl(this.gqc(),new B.cw_(this),this.a.c,null)}}
B.apm.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.W(0,w.gcU())
w.au$=null
w.a5()},
bg(){this.bV()
this.bT()
this.cV()}}
B.atX.prototype={
A(d){var w,v,u,t,s=this,r=null,q=M.b_v(s.c),p=D.l.U(s.e,15,20)
if(q===1)return new B.atV(s.d,p,r)
if(q===7)return new B.atW(s.d,p,r)
w=T.alc.h(0,q)
if(w==null)return D.b5
v=""+q
u=s.d
switch(u){case"Ideia":t=new B.aM8(w,p,r)
break
case"Entenda":t=new B.agV(w,p,r)
break
case"Explica\xe7\xe3o":t=new B.agV(w,p,r)
break
case"Exemplo":t=new B.aKp(w,p,r)
break
case"Termos":t=B.e7l("termos-piloto-cp-art"+v,w,p,N.lr,w.at,"Cada termo aparece no artigo ou \xe9 necess\xe1rio para entender a frase dele sem trocar o sentido.","TERMOS DO ARTIGO","As palavras, sem juridiqu\xeas")
break
case"Diferen\xe7as":t=new B.aJw(w,p,r)
break
case"Pegadinhas":t=B.e7l("pegadinhas-piloto-cp-art"+v,w,p,C.Ev,w.ay,"As trocas mais comuns em prova, guardadas s\xf3 nesta aba, sem repetir a Explica\xe7\xe3o.","PEGADINHAS DO ARTIGO","Onde a banca tenta confundir")
break
default:t=D.b5
break}return new B.aKe(t,new A.z("piloto-cp-"+v+"-"+u,x.O))}}
B.aM8.prototype={
A(d){var w=this.c
return new B.aHw(this.d,w.a,"IDEIA CENTRAL",w.c,w.d,null)}}
B.aHw.prototype={
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=A.ac(d,D.T,x.w).w.a.a>=600,k=n.c,j=l?4:3,i=l?21:19,h=D.l.U(k+j,18,i),g=D.l.U(k,15,l?16:15.5)
k=""+n.d
j=x.O
i=A.a([D.o.j(0.24),G.l7],x.W)
w=A.p(22)
v=A.ah(D.o.j(0.42),1)
u=A.cW(0,A.Hp(90,!0,!1,m,new A.z("ideia-brilho-painel-inicio-art"+k,j),!1,!1),m,0,0,0)
t=l?A8.qM:C.MQ
s=l?42:38
r=l?42:38
q=D.o.j(0.18)
p=A.p(14)
o=x.p
s=A.M(A.a([A.r(m,A.al(D.kA,D.bT,m,m,m,l?23:21),D.h,m,m,new A.u(q,m,m,p,m,m,D.k),m,r,m,m,m,m,m,s),D.V,A.Z(A.d(n.f,m,m,m,m,m,C.wF,m,m,m),1)],o),D.j,m,D.d,D.e,0,m,m)
r=l?16:14
return A.r(m,new A.aN(D.U,m,D.Z,D.v,A.a([u,new A.C(t,A.x(A.a([s,new A.aa(m,r,m,m),E.jo(n.r,m,m,A.ae(m,m,D.f,m,m,m,m,m,m,m,m,h,m,m,D.p,m,1.42,!0,m,m,m,m,m,m,m,m),m),D.z,E.jo(n.w,m,m,A.ae(m,m,I.kj,m,m,m,m,m,m,m,m,g,m,m,D.p,m,1.55,!0,m,m,m,m,m,m,m,m),m)],o),D.n,m,D.d,D.e,0,D.i),m)],o),m),D.a1,m,m,new A.u(m,m,v,w,m,new A.aY(D.aN,D.b2,D.Q,i,m,m),D.k),m,m,new A.z("ideia-card-unico-vermelho-art"+k,j),m,m,m,m,m)}}
B.agV.prototype={
A(d){var w,v,u,t,s,r,q,p=null,o=this.c,n=x.s,m=A.a([],n)
for(w=o.w,v=w.length,u=0;u<v;++u){t=w[u]
m.push(t.a+": "+t.b)}w=A.a([],n)
for(v=o.z,u=0;u<4;++u){s=v[u]
w.push(s.a+": "+s.b)}m=A.a([new B.hw("Central",o.c,o.d,D.t,D.fM,D.t,p,D.t),new B.hw("Passo a passo",o.f,"A ordem de conferir o caso, sem pular etapa.",m,AC.ls,D.t,p,D.t),new B.hw("Desmontando o artigo",o.x,o.y,w,D.jj,D.t,p,D.t)],x.U)
for(w=o.e,v=w.length,u=0;u<v;++u){r=w[u]
m.push(new B.hw(r.a,r.b,r.c,D.t,p,D.t,p,D.t))}n=A.a([],n)
for(w=o.at,u=0;u<4;++u){q=w[u]
n.push(q.a+": "+q.b)}m.push(new B.hw("Palavras do artigo","Sem juridiqu\xeas",y.j,n,N.lr,D.t,p,D.t))
return B.Od(p,this.d,"Entenda",p,p,"C\xf3digo Penal",!0,o.a,m,o.r,p,p,p,o.b)}}
B.aKp.prototype={
A(d){var w,v,u,t,s=null,r=this.c,q=r.a,p=r.Q,o=A.a([],x.s)
for(w=r.e,v=w.length,u=0;u<v;++u){t=w[u]
o.push(t.a+": "+t.b+" "+t.c)}return B.Od(s,this.d,"Exemplo",s,new B.OG(q,p,s,s,s,s),"C\xf3digo Penal",!1,q,A.a([new B.hw("Cena",p,r.as,D.t,D.dx,D.t,s,D.t),new B.hw("Como o artigo decide",r.c,r.d,D.t,D.c1,D.t,s,D.t),new B.hw("Aplica\xe7\xe3o parte por parte","Onde a cena encosta no artigo","Cada parte abaixo mostra o papel dela quando a cena acontece.",o,D.ib,D.t,s,D.t)],x.U),"",s,s,s,r.b)}}
B.aN7.prototype={
A(d){var w,v,u,t,s,r=this,q=x.p,p=A.a([],q)
for(w=r.x,v=w.length,u=r.d,t=0;t<v;++t){s=w[t]
p.push(new B.afx(u,s.a,s.b,null))}return A.x(A.a([new B.afr(r.w,r.e,r.f,r.r,null),D.J,new B.ahN(p,null)],q),D.av,new A.z(r.y,x.O),D.d,D.e,0,D.i)},
gaq(){return this.f}}
B.aJw.prototype={
A(d){var w,v,u,t=this.c,s=x.p,r=A.a([C.fgG,D.J],s)
for(w=t.ax,v=this.d,u=0;u<2;++u)D.c.v(r,A.a([new B.aI9(w[u],v,null),D.a7],s))
return A.x(r,D.av,new A.z("diferencas-piloto-cp-art"+t.a,x.O),D.d,D.e,0,D.i)}}
B.aI9.prototype={
A(d){var w=null,v=A.p(22),u=A.ah(D.f.j(0.1),1),t=this.c,s=this.d,r=t.b,q=t.c,p=x.p
return A.r(w,A.x(A.a([A.d(t.a,w,w,w,w,w,C.avW,w,w,w),D.a7,new B.ahN(A.a([B.e6P(s,r.b,r.a),B.e6P(s,q.b,q.a)],p),w),D.z,A.d(t.d,w,w,w,w,w,A.ae(w,w,I.kj,w,w,w,w,w,w,w,w,s,w,w,D.p,w,1.45,!0,w,w,w,w,w,w,w,w),w,w,w)],p),D.av,w,D.d,D.e,0,D.i),D.h,w,w,new A.u(D.y,w,u,v,w,w,D.k),w,w,w,w,D.ek,w,w,w)}}
B.afr.prototype={
A(d){var w=this,v=null,u=A.a([D.o.j(0.24),G.l7],x.W),t=A.p(22),s=A.ah(D.o.j(0.42),1),r=D.o.j(0.18),q=A.p(14),p=x.p
return A.r(v,A.x(A.a([A.M(A.a([A.r(v,A.al(w.c,D.bT,v,v,v,23),D.h,v,v,new A.u(r,v,v,q,v,v,D.k),v,42,v,v,v,v,v,42),D.V,A.Z(A.d(w.d,v,v,v,v,v,C.wF,v,v,v),1)],p),D.j,v,D.d,D.e,0,v,v),D.a7,A.d(w.e,v,v,v,v,v,C.TF,v,v,v),D.M,A.d(w.f,v,v,v,v,v,C.ava,v,v,v)],p),D.n,v,D.d,D.e,0,D.i),D.h,v,v,new A.u(v,v,s,t,v,new A.aY(D.aN,D.b2,D.Q,u,v,v),D.k),v,v,v,v,D.ek,v,v,v)},
gaq(){return this.e}}
B.ahN.prototype={
A(d){return A.dn(new B.cg0(this))}}
B.afx.prototype={
A(d){var w=null,v=A.p(20),u=D.f.j(0.09)
u=A.ah(u,1)
return A.r(w,A.x(A.a([A.d(this.d,w,w,w,w,w,C.avw,w,w,w),D.M,E.jo(this.e,w,w,A.ae(w,w,I.kj,w,w,w,w,w,w,w,w,this.c,w,w,D.p,w,1.5,!0,w,w,w,w,w,w,w,w),w)],x.p),D.n,w,D.d,D.e,0,D.i),D.h,w,w,new A.u(G.l7,w,u,v,w,w,D.k),w,w,w,w,D.ek,w,w,w)},
gaq(){return this.d}}
B.aKe.prototype={
A(d){if(A.ac(d,D.aw,x.w).w.ax)return this.c
return A.kC(new B.c3Z(),this.c,D.aA,D.h2,null,new A.aZ(0,1,x._),x.i)}}
B.atV.prototype={
A(d){var w,v=null,u=D.l.U(this.d,15,20),t=this.c
switch(t){case"Ideia":w=new B.aMa(u,v)
break
case"Entenda":w=new B.agW(u,v)
break
case"Explica\xe7\xe3o":w=new B.agW(u,v)
break
case"Exemplo":w=new B.aKr(u,v)
break
case"Termos":w=new B.anf(u,v)
break
case"Diferen\xe7as":w=new B.aJx(u,v)
break
case"Pegadinhas":w=new B.aOJ(u,v)
break
default:w=D.b5
break}return new B.agM(w,new A.z("piloto-cp-art1-"+t,x.O))}}
B.atW.prototype={
A(d){var w,v=null,u=D.l.U(this.d,15,20),t=this.c
switch(t){case"Ideia":w=new B.aMb(u,v)
break
case"Entenda":w=new B.agX(u,v)
break
case"Explica\xe7\xe3o":w=new B.agX(u,v)
break
case"Exemplo":w=new B.aKs(u,v)
break
case"Termos":w=new B.ang(u,v)
break
case"Diferen\xe7as":w=new B.aJy(u,v)
break
case"Pegadinhas":w=new B.aOK(u,v)
break
default:w=D.b5
break}return new B.agM(w,new A.z("piloto-cp-art7-"+t,x.O))}}
B.lm.prototype={}
B.aMb.prototype={
A(d){var w=D.c.gN(C.a5u)
return new B.afy(this.c,C.fb7,C.f6b,w.c,w.d,"IDEIA CENTRAL",null)}}
B.agX.prototype={
A(d){var w,v,u,t=null,s=this.c,r=A.a([],x.U)
for(w=x.s,v=0;v<20;++v){u=C.a5u[v]
r.push(new B.hw(u.a,u.f,u.e,A.a(["Trecho: "+u.b,u.r],w),t,D.t,t,D.t))}r.push(C.dsy)
return B.Od(t,s,"Entenda",t,t,"C\xf3digo Penal",!0,7,r,"Parte por parte, na ordem do artigo, com o trecho original e a fun\xe7\xe3o de cada Inciso, Al\xednea e Par\xe1grafo. Comece pela central, o Caput, e des\xe7a.",new B.ang(s,t),t,t,"Extraterritorialidade")}}
B.aKs.prototype={
A(d){var w=null
return B.Od(w,this.c,"Exemplo",w,C.bxG,"C\xf3digo Penal",!1,7,C.cir,"Tr\xeas cenas, tr\xeas respostas. Mesmo cen\xe1rio, crime fora do Brasil. O que muda a resposta \xe9 em qual inciso a cena cai e se as condi\xe7\xf5es se juntam.",w,w,w,"Extraterritorialidade")}}
B.ang.prototype={
A(d){var w=this.c,v=x.p
return A.x(A.a([C.fgM,D.J,new B.SI(A.a([B.lj(D.bT,w,D.p1,"Aplica\xe7\xe3o da lei brasileira a crime cometido fora do territ\xf3rio nacional, nas hip\xf3teses que o artigo lista.","Extraterritorialidade"),B.lj(D.bW,w,D.jR,"A pessoa que praticou o crime. \xc9 dela que o artigo fala ao exigir entrada no Brasil ou ao tratar de absolvi\xe7\xe3o l\xe1 fora.","Agente"),B.lj(L.cp,w,Ao.a2x,"A confian\xe7a que a sociedade deposita em documentos, moedas, selos e atos oficiais. Crime contra ela atinge essa confian\xe7a.","F\xe9 p\xfablica"),B.lj(P.ja,w,D.uZ,"Crime de destruir, no todo ou em parte, grupo nacional, \xe9tnico, racial ou religioso. No inciso I, s\xf3 entra quando o agente \xe9 brasileiro ou domiciliado no Brasil.","Genoc\xeddio"),B.lj(O.bB,w,AY.r9,"Acordo internacional pelo qual o Brasil se obrigou a reprimir determinado crime, como prev\xea o inciso II, al\xednea a.","Tratado ou conven\xe7\xe3o"),B.lj(Y.i3,w,C.a2w,"Entrega de uma pessoa por um pa\xeds a outro para responder a processo ou cumprir pena. O artigo usa a ideia duas vezes: crime extradit\xe1vel em tese e extradi\xe7\xe3o n\xe3o pedida ou negada.","Extradi\xe7\xe3o"),B.lj(D.bT,w,C.bnr,"A possibilidade jur\xeddica de punir. Se ela j\xe1 se extinguiu, por perd\xe3o l\xe1 fora ou outro motivo, a condi\xe7\xe3o do par\xe1grafo 2\xba falha.","Punibilidade"),B.lj(D.bW,w,C.bnD,"Pedido formal do Ministro da Justi\xe7a exigido no par\xe1grafo 3\xba para a lei brasileira alcan\xe7ar o estrangeiro que atingiu brasileiro l\xe1 fora.","Requisi\xe7\xe3o do Ministro da Justi\xe7a")],v),null)],v),D.av,C.fcj,D.d,D.e,0,D.i)}}
B.aJy.prototype={
A(d){var w=this.c
return A.x(A.a([C.ayY,D.J,B.S2("Inciso I \xe9 extraterritorialidade incondicionada. Inciso II \xe9 condicionada.",D.bW,D.bT,w,"Qual \xe9 a for\xe7a de cada grupo?","S\xf3 alcan\xe7a com as cinco condi\xe7\xf5es do par\xe1grafo 2\xba reunidas ao mesmo tempo.","Alcan\xe7a direto. Pelo par\xe1grafo 1\xba, mesmo com absolvi\xe7\xe3o ou condena\xe7\xe3o no estrangeiro.","Inciso II","Inciso I"),D.z,B.S2("Dentro do Brasil, a regra \xe9 a lei brasileira. Fora, ela \xe9 exce\xe7\xe3o listada.",O.bB,L.cp,w,"Onde o crime foi cometido?","Crime praticado no estrangeiro s\xf3 fica sob a lei brasileira nas hip\xf3teses listadas.","Crime praticado no territ\xf3rio nacional fica sob a lei brasileira, como regra geral.","Extraterritorialidade, art. 7\xba","Territorialidade, art. 5\xba"),D.z,B.S2("A mesma absolvi\xe7\xe3o tem efeito oposto conforme o inciso da cena.",P.ja,D.bT,w,"A pessoa j\xe1 foi absolvida l\xe1 fora. E agora?","A absolvi\xe7\xe3o l\xe1 fora quebra uma condi\xe7\xe3o do par\xe1grafo 2\xba e impede a aplica\xe7\xe3o.","A absolvi\xe7\xe3o no estrangeiro n\xe3o impede a puni\xe7\xe3o pela lei brasileira, par\xe1grafo 1\xba.","Caso do inciso II","Caso do inciso I"),D.z,B.S2("Num, o brasileiro \xe9 o agente. No outro, o brasileiro \xe9 a v\xedtima.",L.cp,Y.i3,w,"Quem \xe9 a v\xedtima e quem praticou?","Crime de estrangeiro contra brasileiro fora do Brasil, com condi\xe7\xf5es, extradi\xe7\xe3o n\xe3o pedida ou negada e requisi\xe7\xe3o do Ministro da Justi\xe7a.","Crime praticado por brasileiro no estrangeiro, com as condi\xe7\xf5es do par\xe1grafo 2\xba.","Par\xe1grafo 3\xba","Inciso II, al\xednea b")],x.p),D.av,C.fdK,D.d,D.e,0,D.i)}}
B.aOK.prototype={
A(d){var w=this.c,v=x.p
return A.x(A.a([C.fgO,D.J,new B.SI(A.a([B.lj(P.ja,w,C.bnW,"A lei brasileira n\xe3o alcan\xe7a qualquer crime no estrangeiro. S\xf3 as hip\xf3teses dos incisos I e II e o caso do par\xe1grafo 3\xba.","Nem todo crime l\xe1 fora entra"),B.lj(D.bT,w,C.bng,"Crime praticado por brasileiro \xe9 inciso II, al\xednea b. Sem as cinco condi\xe7\xf5es do par\xe1grafo 2\xba, a lei brasileira n\xe3o se aplica.","Brasileiro l\xe1 fora n\xe3o \xe9 autom\xe1tico"),B.lj(L.cp,w,D.cd,"No inciso I, a absolvi\xe7\xe3o estrangeira n\xe3o impede. No inciso II, impede. Trocar os dois \xe9 a pegadinha cl\xe1ssica.","Absolvido l\xe1 fora: depende do inciso"),B.lj(O.bB,w,C.a2g,"O inciso II, al\xednea c, fala de aeronaves e embarca\xe7\xf5es brasileiras mercantes ou privadas, em territ\xf3rio estrangeiro e sem julgamento l\xe1. N\xe3o \xe9 qualquer aeronave em qualquer lugar.","Navio e avi\xe3o t\xeam recorte"),B.lj(Y.i3,w,C.a2q,"No par\xe1grafo 3\xba, al\xe9m da v\xedtima brasileira, precisa das condi\xe7\xf5es do par\xe1grafo 2\xba, da extradi\xe7\xe3o n\xe3o pedida ou negada e da requisi\xe7\xe3o do Ministro da Justi\xe7a.","V\xedtima brasileira n\xe3o basta"),B.lj(D.bW,w,D.uZ,"No inciso I, al\xednea d, genoc\xeddio s\xf3 entra quando o agente for brasileiro ou domiciliado no Brasil.","Genoc\xeddio tem agente certo")],v),null)],v),D.av,C.f8D,D.d,D.e,0,D.i)}}
B.aMa.prototype={
A(d){return new B.afy(this.c,C.f62,C.f5M,"Ningu\xe9m pode ser punido por um crime que ainda n\xe3o existia.","E nenhuma pena vale se ela n\xe3o estava prevista antes.","IDEIA CENTRAL",null)}}
B.afy.prototype={
A(d){var w,v,u,t,s,r,q,p=this,o=null,n=A.ac(d,D.T,x.w).w.a.a>=600,m=p.c,l=n?4:3,k=n?21:19,j=D.l.U(m+l,18,k),i=D.l.U(m,15,n?16:15.5)
m=A.a([D.o.j(0.24),G.l7],x.W)
l=A.p(22)
k=A.ah(D.o.j(0.42),1)
w=A.cW(0,A.Hp(90,!0,!1,o,p.e,!1,!1),o,0,0,0)
v=n?A8.qM:C.MQ
u=n?42:38
t=n?42:38
s=D.o.j(0.18)
r=A.p(14)
q=x.p
u=A.M(A.a([A.r(o,A.al(D.kA,D.bT,o,o,o,n?23:21),D.h,o,o,new A.u(s,o,o,r,o,o,D.k),o,t,o,o,o,o,o,u),D.V,A.Z(A.d(p.w,o,o,o,o,o,C.wF,o,o,o),1)],q),D.j,o,D.d,D.e,0,o,o)
t=n?16:14
return A.r(o,new A.aN(D.U,o,D.Z,D.v,A.a([w,new A.C(v,A.x(A.a([u,new A.aa(o,t,o,o),E.jo(p.f,o,o,A.ae(o,o,D.f,o,o,o,o,o,o,o,o,j,o,o,D.p,o,1.42,!0,o,o,o,o,o,o,o,o),o),D.z,E.jo(p.r,o,o,A.ae(o,o,I.kj,o,o,o,o,o,o,o,o,i,o,o,D.p,o,1.55,!0,o,o,o,o,o,o,o,o),o)],q),D.n,o,D.d,D.e,0,D.i),o)],q),o),D.a1,o,o,new A.u(o,o,k,l,o,new A.aY(D.aN,D.b2,D.Q,m,o,o),D.k),o,o,p.d,o,o,o,o,o)}}
B.agW.prototype={
A(d){var w=null,v=this.c
return B.Od(w,v,"Entenda",w,w,"C\xf3digo Penal",!0,1,C.c96,"O artigo tem duas travas. Uma protege contra crime criado depois do fato. A outra protege contra pena criada ou aumentada depois dele.",new B.anf(v,w),w,w,"Anterioridade da lei")}}
B.aKr.prototype={
A(d){var w=null
return B.Od(w,this.c,"Exemplo",w,C.bxF,"C\xf3digo Penal",!1,1,C.bZh,"A mesma conduta, em datas diferentes. Imagine vender o produto X. Em janeiro ela ainda n\xe3o era crime. Em fevereiro, uma lei nova passa a defini-la como crime.",w,w,w,"Anterioridade da lei")}}
B.aOJ.prototype={
A(d){var w=this.c,v=x.p
return A.x(A.a([C.fgL,D.J,new B.SI(A.a([B.lj(P.ja,w,D.cd,"Se a lei j\xe1 existia antes do fato, a puni\xe7\xe3o pode ocorrer normalmente. O art. 1\xba s\xf3 barra crime ou pena criados depois da conduta.","Anterioridade n\xe3o \xe9 impunidade"),B.lj(D.bT,w,Ar.nD,"Conduta parecida com a proibida, mas fora do texto da lei, n\xe3o vira crime por semelhan\xe7a. Punir por analogia em preju\xedzo da pessoa \xe9 proibido.","Analogia prejudicial n\xe3o cria crime"),B.lj(L.cp,w,D.uZ,"Reprova\xe7\xe3o moral, costume, not\xedcia, vontade da autoridade ou semelhan\xe7a com outro crime n\xe3o substituem a lei anterior.","O que n\xe3o basta"),B.lj(O.bB,w,C.a2w,"Lei posterior mais favor\xe1vel pode alcan\xe7ar fato antigo pelo art. 2\xba. Lei posterior mais grave, nunca, porque isso quebra a anterioridade.","Favor\xe1vel volta, grave n\xe3o volta")],v),null)],v),D.av,C.f8E,D.d,D.e,0,D.i)}}
B.anf.prototype={
A(d){var w=this.c,v=x.p
return A.x(A.a([C.fgN,D.J,new B.SI(A.a([B.lj(D.bT,w,D.c1,"Crime e pena s\xf3 existem quando uma lei os prev\xea. Autoridade, costume e reprova\xe7\xe3o moral n\xe3o criam crime.","Legalidade"),B.lj(D.bW,w,D.kD,"A lei precisa existir antes da conduta. Lei criada depois n\xe3o transforma o fato antigo em crime.","Anterioridade"),B.lj(L.cp,w,D.bU,"\xc9 a pena prevista na lei para aquele crime, com a esp\xe9cie e os limites que podem ser aplicados.","Comina\xe7\xe3o legal"),B.lj(O.bB,w,C.bnd,"\xc9 a lei que j\xe1 definia a conduta como crime e previa a pena quando a pessoa agiu ou deixou de agir.","Lei anterior"),B.lj(Y.i3,w,D.jR,"\xc9 a a\xe7\xe3o ou a omiss\xe3o da pessoa. \xc9 a data do fato que decide qual lei pode ser usada contra ela.","Fato"),B.lj(P.ja,w,D.cd,"\xc9 a consequ\xeancia prevista para o crime. Ela tamb\xe9m precisa estar na lei antes do fato, n\xe3o basta o crime existir.","Pena")],v),null)],v),D.av,C.fck,D.d,D.e,0,D.i)}}
B.aJx.prototype={
A(d){var w="Anterioridade",v=this.c
return A.x(A.a([C.ayY,D.J,B.S2("Sem lei, falha a legalidade. Com lei s\xf3 depois do fato, falha a anterioridade.",D.bW,D.bT,v,"O que cada uma exige?","Essa lei precisa existir antes da a\xe7\xe3o ou da omiss\xe3o.","Precisa existir lei definindo o crime e prevendo a pena.",w,"Legalidade"),D.z,B.S2("Uma parte diz o que \xe9 proibido. A outra diz qual puni\xe7\xe3o j\xe1 estava prevista.",O.bB,L.cp,v,"O que a lei anterior precisa dizer?","Prever a consequ\xeancia e os limites da puni\xe7\xe3o que podem ser aplicados.","Descrever a conduta proibida com clareza suficiente para a pessoa saber o que n\xe3o pode fazer.","Cominar a pena","Definir o crime"),D.z,B.S2("A anterioridade impede a volta prejudicial. Lei posterior favor\xe1vel segue a regra pr\xf3pria do art. 2\xba.",D.bT,D.bW,v,"Qual \xe9 a rela\xe7\xe3o entre elas?","\xc9 a consequ\xeancia: lei nova mais grave n\xe3o volta para alcan\xe7ar fato antigo.","\xc9 a exig\xeancia de entrada: a lei penal precisa vir antes do fato.","Irretroatividade prejudicial",w),D.z,B.S2("Interpretar fica dentro do texto. Analogia prejudicial sai dele para punir, e isso o art. 1\xba n\xe3o permite.",Y.i3,P.ja,v,"Onde termina o texto da lei?","Procura o sentido poss\xedvel dentro das palavras que a lei realmente usou.","Cria proibi\xe7\xe3o por semelhan\xe7a com outro crime, mesmo quando a conduta ficou fora do texto.","Interpreta\xe7\xe3o do texto","Analogia prejudicial")],x.p),D.av,C.fdL,D.d,D.e,0,D.i)}}
B.aIa.prototype={
A(d){var w=this,v=null,u=A.p(20),t=A.ah(D.f.j(0.09),1),s=A.d(w.d,v,v,v,v,v,C.avw,v,v,v),r=A.dn(new B.c_b(w)),q=D.o.j(0.12),p=A.p(14),o=A.ah(D.o.j(0.38),1),n=x.p
return A.r(v,A.x(A.a([s,D.z,r,D.z,A.r(v,A.M(A.a([C.bpv,A2.jX,A.Z(E.jo(w.z,v,v,A.ae(v,v,D.f,v,v,v,v,v,v,v,v,w.c,v,v,D.p,v,1.45,!0,v,v,v,v,v,v,v,v),v),1)],n),D.n,v,D.d,D.e,0,v,v),D.h,v,v,new A.u(q,v,o,p,v,v,D.k),v,v,v,v,D.ut,v,v,v)],n),D.av,v,D.d,D.e,0,D.i),D.h,v,v,new A.u(D.y,v,t,u,v,v,D.k),v,v,v,v,D.ac,v,v,v)}}
B.aih.prototype={
A(d){var w=this,v=null,u=w.f,t=u.j(0.1),s=A.p(16),r=A.ah(u.j(0.38),1)
return A.r(v,A.x(A.a([A.d(w.d,v,v,v,v,v,A.ae(v,v,u,v,v,v,v,v,v,v,v,16,v,v,D.p,v,1.3,!0,v,v,v,v,v,v,v,v),v,v,v),D.eq,E.jo(w.e,v,v,A.ae(v,v,I.kj,v,v,v,v,v,v,v,v,w.c,v,v,D.p,v,1.45,!0,v,v,v,v,v,v,v,v),v)],x.p),D.n,v,D.d,D.e,0,D.i),D.h,v,v,new A.u(t,v,r,s,v,v,D.k),v,v,v,v,D.bd,v,v,v)},
gaq(){return this.d}}
B.aWo.prototype={
A(d){var w=null
return A.r(D.x,C.ekN,D.h,w,w,new A.u(D.y,w,A.ah(D.f.j(0.16),1),w,w,w,D.af),w,38,w,w,w,w,w,38)}}
B.Ls.prototype={
A(d){var w=this,v=null,u=A.a([D.o.j(0.24),G.l7],x.W),t=A.p(22),s=A.ah(D.o.j(0.42),1),r=D.o.j(0.18),q=A.p(14),p=x.p
return A.r(v,A.x(A.a([A.M(A.a([A.r(v,A.al(w.c,D.bT,v,v,v,23),D.h,v,v,new A.u(r,v,v,q,v,v,D.k),v,42,v,v,v,v,v,42),D.V,A.Z(A.d(w.d,v,v,v,v,v,C.wF,v,v,v),1)],p),D.j,v,D.d,D.e,0,v,v),D.a7,A.d(w.e,v,v,v,v,v,C.TF,v,v,v),D.M,A.d(w.f,v,v,v,v,v,C.ava,v,v,v)],p),D.n,v,D.d,D.e,0,D.i),D.h,v,v,new A.u(v,v,s,t,v,new A.aY(D.aN,D.b2,D.Q,u,v,v),D.k),v,v,v,v,D.ek,v,v,v)},
gaq(){return this.e}}
B.SI.prototype={
A(d){return A.dn(new B.cg6(this))}}
B.aHx.prototype={
A(d){var w,v,u,t,s=this,r=null,q=A.p(20),p=D.f.j(0.09)
p=A.ah(p,1)
w=s.e
v=w.j(0.16)
u=A.p(12)
t=x.p
return A.r(r,A.x(A.a([A.M(A.a([A.r(r,A.al(s.d,w,r,r,r,21),D.h,r,r,new A.u(v,r,r,u,r,r,D.k),r,38,r,r,r,r,r,38),BM.pD,A.Z(new A.C(T.ns,A.d(s.f,r,r,r,r,r,C.dWv,r,r,r),r),1)],t),D.n,r,D.d,D.e,0,r,r),Cf.SZ,E.jo(s.r,r,r,A.ae(r,r,I.kj,r,r,r,r,r,r,r,r,s.c,r,r,D.p,r,1.5,!0,r,r,r,r,r,r,r,r),r)],t),D.n,r,D.d,D.e,0,D.i),D.h,r,r,new A.u(G.l7,r,p,q,r,r,D.k),r,r,r,r,D.ac,r,r,r)},
gaq(){return this.f}}
B.agM.prototype={
A(d){if(A.ac(d,D.aw,x.w).w.ax)return this.c
return A.kC(new B.c4_(),this.c,D.aA,D.h2,null,new A.aZ(0,1,x._),x.i)}}
B.a_r.prototype={
R(){return"TipoResumoArtigo."+this.b}}
B.Rk.prototype={
K(){return new B.aUQ(C.axA)}}
B.aUQ.prototype={
gYP(){var w=this.a.e,v=D.b.q(A.a6(w,"Art.",""))
return D.b.O(v.toLowerCase(),"art")?this.a.e:"Art. "+v},
A(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.e
if(n===$){w=p.a
v=w.c
u=w.d
t=w.e
s=w.f
r=M.edy(w.r,v,t,u,w.w,s)
p.e!==$&&A.ba()
p.e=r
n=r}w=x.p
v=A.Z(A.x(A.a([C.e92,D.cx,A.d(p.a.c+" \xb7 "+p.gYP(),o,1,D.w,o,o,D.mN,o,o,o)],w),D.n,o,D.d,D.e,0,D.i),2)
u=D.f.j(0.06)
t=A.p(999)
s=A.ah(D.f.j(0.12),1)
t=A.M(A.a([new A.dL(new B.dos(d),"Voltar",o),v,new A.bO(1,D.al,A.r(o,A.d(n.z,o,1,D.w,o,o,AR.Ay,o,o,o),D.h,o,o,new A.u(u,o,s,t,o,o,D.k),o,o,o,o,Al.h3,o,o,o),o)],w),D.j,o,D.d,D.e,0,o,o)
s=A.dF(A.M(A.a([p.ae8(C.axA,D.ib,"Conceitual","Conceito e partes",D.cG),D.O,p.ae8(C.eoo,D.me,"Feynman","Explique simples",D.ai),D.O,p.ae8(C.eop,D.Eq,"Cornell","Perguntas e notas",D.bj)],w),D.j,o,D.d,D.e,0,o,o),o,D.G,o,o,o,o,!1,D.F)
v=A.ac(d,D.aw,x.w).w.ax?D.a_:D.kp
u=p.d
switch(u.a){case 0:q=new B.aRQ(n,p.gYP(),o)
break
case 1:q=new B.aRS(n,p.gYP(),o)
break
case 2:q=new B.aRR(n,p.a.c,p.gYP(),o)
break
default:q=o}return A.bx(o,D.L,A.cg(!0,A.x(A.a([new A.C(C.a0I,t,o),new A.C(C.b34,s,o),A.Z(new A.ho(new A.h5(q,new A.z(u,x.hy)),v,o,D.aA,D.hL,new B.dot(),A.jD(),o),1)],w),D.j,o,D.d,D.e,0,D.i),D.W,!0),o,o,o)},
ae8(d,e,f,g,h){var w,v,u,t,s=null,r=this.d===d,q=A.p(18),p=this.c
p.toString
p=A.ac(p,D.aw,x.w).w.ax?D.a_:A0.e4
w=r?h:G.l7
v=A.p(18)
u=A.ah(r?h:D.f.j(0.1),1)
t=x.p
return A.by(s,!0,s,A.az(!1,q,!0,A.iE(s,A.M(A.a([A.al(e,D.f,s,s,s,20),D.O,A.x(A.a([A.d(f,s,s,s,s,s,C.e5j,s,s,s),D.aF,A.d(g,s,s,s,s,s,A.ae(s,s,D.f.j(0.78),s,s,s,s,s,s,s,s,11,s,s,s,s,1.05,!0,s,s,s,s,s,s,s,s),s,s,s)],t),D.n,s,D.d,D.e,0,D.i)],t),D.j,s,D.d,D.E,0,s,s),s,D.aA,new A.u(w,s,u,v,s,s,D.k),p,s,s,s,s,C.b2x,s,s),s,!0,s,s,s,s,new A.z("resumo-artigo-tipo-"+d.b,x.O),s,s,s,s,s,s,new B.dor(this,d),s,s,s,s,s,s,s),!1,s,s,s,!1,s,!1,s,s,s,s,s,s,s,s,s,s,s,"Resumo "+f+", "+g,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,r,s,s,s,s,s,s,D.a6,s)}}
B.aRQ.prototype={
A(d){var w,v,u,t,s,r,q,p=null,o=A.p(26),n=A.ah(D.cG.j(0.55),1),m=this.c,l=x.p
o=A.a([new B.qn(A.r(p,A.x(A.a([C.ebs,D.X,A.d(m.a,p,p,p,p,p,C.dZK,p,p,p),D.ah,A.d(this.d,p,p,p,p,p,C.e2r,p,p,p),D.bK,A.d(m.b,p,p,p,p,p,C.dWq,p,p,p),D.X,A.d(m.c,p,p,p,p,p,A.ae(p,p,D.f.j(0.78),p,p,p,p,p,p,p,p,15,p,p,p,p,1.5,!0,p,p,p,p,p,p,p,p),p,p,p)],l),D.n,p,D.d,D.e,0,D.i),D.h,p,p,new A.u(p,p,n,o,p,C.bXs,D.k),p,p,p,p,D.ak,p,p,p),0,p),D.d1,C.fn_,D.z],l)
for(n=m.d,w=0;w<n.length;w=v){v=w+1
D.c.v(o,A.a([new B.qn(new B.af3(v,n[w],D.cG,p),w,p),D.X],l))}n=m.r
if(n.length!==0){u=A.a([D.z,C.fn0,D.z],l)
for(t=n.length,s=0;s<n.length;n.length===t||(0,A.I)(n),++s){r=n[s]
D.c.v(u,A.a([new B.a0s(r.a,r.b,D.cG,p),D.X],l))}D.c.v(o,u)}n=m.w
if(n.length!==0){m=A.a([D.z,C.fn2,D.z],l)
for(u=n.length,s=0;s<n.length;n.length===u||(0,A.I)(n),++s){q=n[s]
D.c.v(m,A.a([new B.a0s(q.a,q.b,D.ai,p),D.X],l))}D.c.v(o,m)}return A.bo(!0,p,o,p,C.f7_,C.a06,p,p,D.B,!1)}}
B.aRS.prototype={
A(d){var w,v,u,t,s=null,r=A.p(8),q=A.ah(D.a0,1),p=x.p,o=A.M(A.a([A.r(s,C.egf,D.h,s,s,new A.u(D.bc,s,s,A.p(999),s,s,D.k),s,s,s,s,A1.kv,s,s,s),D.bE,A.d(this.d,s,s,s,s,s,G.avu,s,s,s)],p),D.j,s,D.d,D.e,0,s,s),n=this.c,m=A.d("Explique "+n.a.toLowerCase()+" como se fosse para uma crian\xe7a",s,s,s,s,s,C.e03,s,s,s),l=A.p(18),k=A.ah(D.a0,1)
r=A.a([new B.qn(A.r(s,A.x(A.a([o,D.bK,m,D.J,A.r(s,A.d("\u201c"+n.b+"\u201d",s,s,s,s,s,C.dXb,s,s,s),D.h,s,s,new A.u(A3.kd,s,k,l,s,s,D.k),s,s,s,s,D.ac,s,s,1/0),D.a7,A.d(n.c,s,s,s,s,s,C.dUA,s,s,s)],p),D.n,s,D.d,D.e,0,D.i),D.h,s,s,new A.u(D.y,s,q,r,C.cMQ,s,D.k),s,s,s,s,D.ak,s,s,s),0,s),D.d1,C.fn1,D.z],p)
for(q=n.e,w=0;w<q.length;w=v){v=w+1
D.c.v(r,A.a([new B.qn(new B.af3(v,q[w],D.ai,s),w,s),D.X],p))}r.push(D.z)
q=A.p(22)
o=A.ah(D.ai.j(0.45),1)
r.push(A.r(s,A.x(A.a([C.dHF,D.z,A.d(n.x,s,s,s,s,s,C.dWM,s,s,s),D.ah,A.d(n.y,s,s,s,s,s,A.ae(s,s,D.f.j(0.82),s,s,s,s,s,s,s,s,15,s,s,s,s,1.52,!0,s,s,s,s,s,s,s,s),s,s,s)],p),D.n,s,D.d,D.e,0,D.i),D.h,s,s,new A.u(C.aVi,s,o,q,s,s,D.k),s,s,s,s,D.ek,s,s,s))
q=n.w
if(q.length!==0){o=A.a([D.d1,C.fmZ,D.z],p)
for(n=q.length,u=0;u<q.length;q.length===n||(0,A.I)(q),++u){t=q[u]
D.c.v(o,A.a([new B.a0s(t.a,t.b,D.ai,s),D.X],p))}D.c.v(r,o)}r.push(D.M)
r.push(A.r(s,C.efa,D.h,s,s,new A.u(T.xs,s,s,A.p(18),s,s,D.k),s,s,s,s,D.ac,s,s,s))
return A.bo(!0,s,r,s,C.fdM,C.a06,s,s,D.B,!1)}}
B.aRR.prototype={
A(d){var w,v,u=this,t=null,s=A.be(0,A.r(t,t,D.h,D.m2.j(0.65),t,t,t,t,t,t,t,t,t,1),t,t,34,t,0,t),r=A.r(t,C.ej1,D.h,t,t,new A.u(D.jF,t,t,A.p(6),t,t,D.k),t,t,t,t,A1.kv,t,t,t),q=A.p(999),p=u.c,o=p.b,n=u.e,m=x.p
q=A.Z(A.x(A.a([A.r(t,A.d(p.a,t,t,t,t,t,C.dUN,t,t,t),D.h,t,t,new A.u(A5.cT,t,t,q,t,t,D.k),t,t,t,t,C.b3U,t,t,t),D.z,A.d(o,t,t,t,t,t,C.e_G,t,t,t),D.M,A.d(u.d+" \xb7 "+n,t,t,t,t,t,C.dZ8,t,t,t)],m),D.n,t,D.d,D.e,0,D.i),1)
w=A.p(999)
v=A.ah(D.jF,1)
q=A.M(A.a([q,D.V,A.r(D.x,A.d(D.b.q(A.a6(n,"Art.","")),t,1,t,t,t,C.e_N,t,t,t),D.h,t,t,new A.u(K.jH,t,v,w,t,t,D.k),t,36,t,t,t,t,t,44)],m),D.n,t,D.d,D.e,0,t,t)
n=A.dn(new B.czn(u))
w=A.p(14)
v=A.ah(D.a0,1)
return A.bo(!0,t,A.a([new B.qn(A.r(t,new A.aN(D.U,t,D.Z,D.v,A.a([s,new A.C(C.b5r,A.x(A.a([new A.bW(D.a8,t,t,r,t),D.J,q,D.d1,AF.lf,D.a7,n,AF.lf,D.J,A.r(t,A.x(A.a([C.ea2,D.M,A.d(o+" "+p.c,t,t,t,t,t,C.dWh,t,t,t)],m),D.n,t,D.d,D.e,0,D.i),D.h,t,t,new A.u(A3.kd,t,v,w,t,t,D.k),t,t,t,t,D.ac,t,t,t)],m),D.av,t,D.d,D.e,0,D.i),t)],m),t),D.h,t,t,C.aJV,t,t,C.fbK,t,t,t,t,1/0),0,t)],m),t,C.f5J,C.b2a,t,t,D.B,!1)}}
B.aMZ.prototype={
A(d){var w=null,v=this.d,u=x.p,t=A.M(A.a([A.r(D.x,A.d(""+this.c,w,w,w,w,w,C.dX9,w,w,w),D.h,w,w,K.tE,w,24,w,w,w,w,w,24),D.O,A.Z(A.d(v.a,w,w,w,w,w,C.e6h,w,w,w),1)],u),D.n,w,D.d,D.e,0,w,w),s=A.d(v.b,w,w,w,w,w,C.e0f,w,w,w)
return A.r(w,this.e?A.M(A.a([A.Z(t,4),Au.rX,A.Z(s,8)],u),D.n,w,D.d,D.e,0,w,w):A.x(A.a([t,D.eq,new A.C(C.b5m,s,w)],u),D.n,w,D.d,D.e,0,D.i),D.h,w,w,BZ.BC,w,w,w,w,D.cg,w,w,w)}}
B.Mb.prototype={
A(d){var w=null
return A.M(A.a([A.al(this.c,this.e,w,w,w,21),D.O,A.Z(A.d(this.d,w,w,w,w,w,C.dZl,w,w,w),1)],x.p),D.j,w,D.d,D.e,0,w,w)},
gaq(){return this.d}}
B.af3.prototype={
A(d){var w=null,v=A.p(20),u=A.ah(D.f.j(0.08),1),t=this.d,s=x.p
return A.r(w,A.M(A.a([A.r(D.x,A.d(""+this.c,w,w,w,w,w,D.hd,w,w,w),D.h,w,w,new A.u(this.e,w,w,w,w,w,D.af),w,34,w,w,w,w,w,34),D.V,A.Z(A.x(A.a([A.d(t.a,w,w,w,w,w,BW.Iy,w,w,w),D.ah,A.d(t.b,w,w,w,w,w,A.ae(w,w,D.f.j(0.78),w,w,w,w,w,w,w,w,14.5,w,w,w,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w)],s),D.n,w,D.d,D.e,0,D.i),1)],s),D.n,w,D.d,D.e,0,w,w),D.h,w,w,new A.u(D.y,w,u,v,w,w,D.k),w,w,w,w,D.ac,w,w,w)}}
B.a0s.prototype={
A(d){var w=null,v=this.e,u=v.j(0.1),t=A.p(18),s=A.ah(v.j(0.32),1)
return A.r(w,A.x(A.a([A.d(this.c,w,w,w,w,w,A.ae(w,w,v,w,w,w,w,w,w,w,w,15.5,w,w,D.p,w,1.25,!0,w,w,w,w,w,w,w,w),w,w,w),D.ah,A.d(this.d,w,w,w,w,w,A.ae(w,w,D.f.j(0.82),w,w,w,w,w,w,w,w,14.5,w,w,w,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),D.n,w,D.d,D.e,0,D.i),D.h,w,w,new A.u(u,w,s,t,w,w,D.k),w,w,w,w,D.ac,w,w,1/0)},
gaq(){return this.c}}
B.kg.prototype={
aPc(d,e,f){var w=this,v=e==null?w.d:e
return new B.kg(w.a,w.b,w.c,v,w.e,w.f,d,f)},
bX3(d,e){return this.aPc(d,null,e)},
apl(){var w,v=this,u=v.d,t=C.QU.h(0,u)
if(t==null)t="rgba(253, 230, 138, 0.30)"
w=v.r
return A.a5(["lineIndex",v.a,"startOffset",v.b,"endOffset",v.c,"text",v.e,"color",t,"corNome",u,"origem",v.f,"anotacao",w,"annotation",w,"tags",v.w],x.N,x.z)}}
B.arF.prototype={
R(){return"AcaoGavetaGrifoVacatio."+this.b}}
B.abM.prototype={}
B.Oq.prototype={
K(){return new B.ahE(new A.ci(D.aQ,$.aD()))}}
B.ahE.prototype={
gad1(){var w,v=this.d
if(v===$){w=this.a.c
v=this.d=new A.ci(new A.em(w.r,D.dB,D.cs),$.aD())}return v},
gaze(){var w=this.f
return w===$?this.f=this.a.c.d:w},
gJb(){var w,v=this.r
if(v===$){w=A.G(this.a.c.w,x.N)
this.r=w
v=w}return v},
p(){var w=this.gad1(),v=$.aD()
w.a1$=v
w.Y$=0
w=this.e
w.a1$=v
w.Y$=0
this.a5()},
a1d(d){var w,v,u,t,s=this,r=A.G(s.gJb(),x.N)
for(w=d.split(","),v=w.length,u=0;u<v;++u){t=D.b.q(w[u])
if(t.length!==0&&!D.c.aO(r,new B.cfC(t)))r.push(t)}s.l(new B.cfD(s,r))
s.e.cb(0,D.bG)},
gaAj(){var w=this,v=w.a.c,u=w.gaze()
return v.aPc(D.b.q(w.gad1().a.a),u,w.gJb())},
A(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=x.w,d=A.ac(a2,D.T,e).w.a.a,a0=d<430?d*0.94:430,a1=C.my.h(0,g.gaze())
if(a1==null)a1=C.LJ
w=x.p
v=A.M(A.a([A.r(f,C.bqw,D.h,f,f,new A.u(a1.j(0.9),f,f,A.p(13),f,f,D.k),f,42,f,f,f,f,f,42),D.V,C.b6J,A.b5(f,f,f,f,D.hR,f,f,new B.cfH(a2),f,f,f,"Fechar",f)],w),D.j,f,D.d,D.e,0,f,f)
u=A.p(16)
t=A.ah(D.f.j(0.14),1)
s=D.b.q(g.a.c.e)
u=A.r(f,A.d(s.length===0?"Trecho grifado":s,f,f,f,f,f,C.dYD,f,f,f),D.h,f,f,new A.u(a1,f,t,u,f,f,D.k),f,f,f,f,D.bd,f,f,f)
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
m=l===p?C.bso:f
t.push(new A.C(Ck.a_g,A.az(!1,f,!0,A.r(f,m,D.h,f,f,new A.u(o,f,new A.bq(k,k,k,k),f,f,f,D.af),f,40,f,f,f,f,f,40),D.b1,!0,f,f,f,f,new A.z("gaveta-grifo-cor-"+p,r),f,f,f,f,f,f,new B.cfI(g,q),f,f,f,f,f,f,f),f))}u=A.a([u,D.aE,C.eh3,D.X,A.M(t,D.j,f,D.d,D.e,0,f,f),D.d1,C.ax9,D.X,A.cT(f,D.t,!0,f,!0,D.v,f,A.cX(),g.gad1(),f,f,f,f,f,2,A.eb(f,new A.cb(4,A.p(16),new A.as(D.f.j(0.14),1,D.D,-1)),f,f,f,f,f,f,!0,new A.cb(4,A.p(16),new A.as(D.f.j(0.14),1,D.D,-1)),f,f,f,f,f,D.y,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,"Escreva o que voc\xea quer lembrar...",f,f,f,f,f,f,f,f,f,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),D.G,!0,f,f,!0,f,!1,f,D.aI,f,f,f,C.f4v,f,f,f,f,f,9,5,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,D.ak,f,f,f,f,f,f,f,f,f,f,f,f,!0,D.ag,f,C.dS0,f,f,f,f),D.d1,C.e9O,D.X],w)
if(g.gJb().length!==0){t=A.a([],w)
for(s=g.gJb(),r=s.length,j=0;j<s.length;s.length===r||(0,A.I)(s),++j){i=s[j]
t.push(new B.axq(A.d(i,f,f,f,f,f,f,f,f,f),new B.cfJ(g,i),f))}D.c.v(u,A.a([A.cv(D.az,t,D.aM,f,8,8),D.z],w))}u.push(A.M(A.a([A.Z(A.cT(f,D.t,!1,f,!0,D.v,f,A.cX(),g.e,f,f,f,f,f,2,A.eb(f,new A.cb(4,A.p(16),new A.as(D.f.j(0.14),1,D.D,-1)),f,f,f,f,f,f,!0,new A.cb(4,A.p(16),new A.as(D.f.j(0.14),1,D.D,-1)),f,f,f,f,f,D.y,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,"Nova tag",f,f,f,f,f,f,f,f,f,f,!0,!0,!1,f,C.bv4,f,f,f,f,f,f,f,f,f,f,f,f,f),D.G,!0,f,f,!0,f,!1,f,D.aI,f,f,f,C.f9r,f,f,f,f,f,1,f,f,!1,"\u2022",f,f,f,g.gbz6(),f,!1,f,f,!1,f,!0,f,D.ak,f,f,f,f,f,f,f,f,f,f,f,f,!0,D.ag,f,D.aP,f,D.Al,f,f),1),D.ad,AT.AB(Cb.EA,C.f6t,new B.cfK(g),"Adicionar tag",f)],w),D.j,f,D.d,D.e,0,f,f))
u.push(D.z)
t=A.a([],w)
for(j=0;j<4;++j){h=C.cou[j]
if(!D.c.aO(g.gJb(),new B.cfL(h)))t.push(C0.H2(f,f,f,A.d(h,f,f,f,f,f,f,f,f,f),f,new B.cfM(g,h),f,f,f))}u.push(A.cv(D.az,t,D.aM,f,8,8))
u=A.Z(A.bo(!0,f,u,f,f,Bj.MV,f,f,D.B,!1),1)
e=A.ac(a2,D.fo,e).w
t=D.f.j(0.1)
return new A.bW(D.aD,f,f,A.aX(!1,D.H,!0,C.aGk,new A.aa(a0,1/0,A.cg(!0,A.x(A.a([new A.C(C.b4q,v,f),u,A.r(f,A.M(A.a([new A.bO(1,D.al,A.db(D.a8,A.no(Cc.yL,C.f4s,C.ec9,new B.cfN(g,a2),A.hz(f,f,f,f,f,f,f,f,f,f,f,D.dN,f,f,f,f,f,D.fc,f,f,f,f,f,f,f,f)),D.h,D.aL),f),D.bE,new A.bO(1,D.al,A.db(D.x,A.dk(AU.Uu,f,f,f,new B.cfO(a2),f,A.hz(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,D.fc,f,f,f,f,f,f,f,f)),D.h,D.aL),f),D.O,new A.bO(1,D.al,A.db(D.aD,V.d_(Bx.p7,C.f7h,C3.IX,new B.cfP(g,a2),f),D.h,D.aL),f)],w),D.j,f,D.d,D.e,0,f,f),D.h,f,f,new A.u(f,f,new A.bq(new A.as(t,1,D.D,-1),D.A,D.A,D.A),f,f,f,D.k),f,f,f,f,new A.O(16,12,16,14+e.f.d),f,f,f)],w),D.j,f,D.d,D.e,0,D.i),D.W,!0),f),D.a1,D.L,24,C.fcm,f,f,f,f,D.S),f)}}
B.En.prototype={}
B.az2.prototype={}
B.adK.prototype={
K(){return new B.anq(A.a([],x.fR),A3.abQ,C.ctc)}}
B.anq.prototype={
ae2(d){var w,v
for(w=this.d,v=x.C;w.length<=d;)w.push(new A.c8(null,v))
return w[d]},
b2(d){var w=this
w.be(d)
if(!w.a.w){w.x=w.w=w.r=null
w.z=!1}},
p(){var w=this.Q
if(w!=null)w.T(0)
this.a5()},
aGX(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h={}
if(j.e.length===0)return i
h.a=-1
for(w=d.b,v=x.gx,u=i,t=1/0,s=0;r=j.e,s<r.length;++s){r=j.ae2(s)
r=$.aJ.aR$.x.h(0,r)
q=v.a(r==null?i:r.gav())
if(q==null||q.fy==null)continue
r=A.dS(q.bP(0,i),D.N)
p=q.fy
if(p==null)p=A.aF(A.aS("RenderBox was not laid out: "+A.ax(q).n(0)+"#"+A.dr(q)))
r=r.b
p=r+p.b
if(w<r)o=r-w
else o=w>p?w-p:0
if(o<t){h.a=s
u=q
t=o}}w=h.a
if(w<0||u==null)return i
n=B.a3Q(r[w].a)
w=h.a
m=w===0?j.a.d.length+3:0
w=j.f[w]
v=x.k
r=A.a([],v)
if(h.a===0)D.c.v(r,A.a([A.bA(i,i,i,i,i,i,i,i,i,C.TD,j.a.d),C.auS],v))
v=j.e[h.a]
p=j.a.r
l=A.a2(p).i("R<1>")
p=A.G(new A.R(p,new B.dun(h),l),l.i("J.E"))
D.c.v(r,B.dXd(v.a,D.bT,p))
w=A.bA(r,i,i,i,i,i,i,i,i,w,i)
v=j.c.a_(x.in).w
r=j.c
r.toString
r=A.cA(r,D.bv)
r=r==null?i:r.gc_()
k=A.o1(i,D.cn,i,i,i,w,D.ag,v,i,r==null?D.aT:r,D.bP)
k.V4(u.gM(0).a)
return new A.aQe(D.m.U(k.fI(u.ff(d)).a-m,0,n.length),h.a)},
aLD(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=j.r,h=j.w
if(i==null||h==null)return C.ctd
w=h.b
v=i.b
if(w>=v)w=w===v&&h.a<i.a
else w=!0
if(w){u=i
t=h}else{u=h
t=i}s=new B.duo()
r=A.a([],x.aF)
q=t.b
w=u.b
p=t.a
o=u.a
n=q
for(;;){if(!(n<=w&&n<j.e.length))break
m=B.a3Q(j.e[n].a)
l=n===q?p:0
k=n===w?o:m.length
v=m.length
for(;;){if(!(l>0&&l<v&&s.$1(m[l-1])&&s.$1(m[l])))break;--l}for(;;){if(!(k>0&&k<v&&s.$1(m[k-1])&&s.$1(m[k])))break;++k}if(k>l&&D.b.q(D.b.Z(m,l,k)).length!==0)r.push(new A.akf([k,l,n,D.b.Z(m,l,k)]));++n}return r},
bHu(){var w,v,u,t,s=A.a([],x.Z)
for(w=this.aLD(),v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u].a
s.push(new B.kg(t[2],t[1],t[0],this.a.y,t[3],"manual","",D.t))}return s},
bzZ(){var w=this
w.y=w.x=w.w=w.r=null
w.z=!1},
bgx(d){var w,v=this,u=v.a.w
if(!u||v.x!=null)return
w=v.aGX(d.gbk(d))
if(w==null)return
v.l(new B.dud(v,d,w))},
bgz(d){var w,v,u,t=this
if(d.gcn()!==t.x)return
w=t.y
v=w!=null&&d.gbk(d).al(0,w).gdX()>10
u=t.aGX(d.gbk(d))
if(u==null&&!v)return
t.l(new B.due(t,v,u))},
bgB(d){var w,v,u,t=this
if(d.gcn()!==t.x)return
w=t.aLD()
v=t.z
t.l(t.gaEy())
if(w.length===0)return
if(v)t.a.z.$1(w)
else{t.a.toString
u=D.c.gN(w).a
t.a.x.$4(u[2],u[1],u[0],u[3])}},
bgv(d){if(d.gcn()!==this.x)return
this.l(this.gaEy())},
a12(d,e){return this.byt(d,e)},
byt(d,e){var w=0,v=A.l(x.H),u,t=this,s,r
var $async$a12=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:s=t.ae2(e)
r=$.aJ.aR$.x.h(0,s)
if(r==null){w=1
break}t.l(new B.dug(t,d,e))
s=t.Q
if(s!=null)s.T(0)
t.Q=A.cx(D.Mi,new B.duh(t))
s=t.c.pY(x.w)
s=s==null?null:s.w.ax
w=3
return A.b(A.qW(r,0.18,D.iR,D.aA,s===!0?D.a_:D.dv),$async$a12)
case 3:case 1:return A.j(u,v)}})
return A.k($async$a12,v)},
avh(d){var w,v,u=null,t={}
t.a=this.at
w=this.a
if(w.Q>=0){v=t.a=0
for(;v<d.length;++v)if(w.Q>=d[v].a)t.a=v}return new A.aa(u,36,B9.fO(!0,u,u,new B.dub(t,this,d),d.length,u,u,D.fX,u,D.F,new B.duc(),!1),C.f6V)},
A(b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0=e.a,a1=a0.c,a2=a0.d,a3=a0.e,a4=a0.f,a5=a0.r,a6=a0.Q,a7=a0.as,a8=e.e=S.Uc(a1,a4),a9=new B.dut(a8,A.ae(d,d,D.f,d,d,d,d,d,"Barlow",d,d,a3,d,d,D.p,d,1.8,!0,d,d,d,d,d,d,d,d),a3,a6)
a0=A.a([],x.dg)
for(w=0;w<a8.length;++w)a0.push(a9.$1(w))
e.f=a0
v=e.bHu()
a0=x.p
u=A.a([],a0)
if(B.ebD(a1)){t=D.bS.j(0.2)
s=A.p(999)
if(B.ebD(a1)){r=A.S("[([]\\s*Vetad[oa]",!1,!1,!1,!1)
r=r.b.test(a1)}else r=!1
D.c.v(u,A.a([A.r(d,A.d(r?"Dispositivo vetado":"Dispositivo revogado",d,d,d,d,d,C.e58,d,d,d),D.h,d,d,new A.u(t,d,d,s,d,d,D.k),d,d,d,d,A1.kv,d,d,d),D.z],a0))}for(w=0;w<a8.length;++w){t=e.a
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
n=!p||w===e.as?D.o.j(0.18):D.K
m=new A.ap(12,12)
if(!p||w===e.as)l=D.o
else l=a8[w].b===A3.axz?D.o.j(0.3):D.K
p=!p||w===e.as?3:2
k=e.ae2(w)
j=a8[w]
s=s?a2:d
u.push(new A.C(new A.O(q,r,0,0),A.iE(d,new A.h5(e.bAj(b0,w,j.a,j.b,s,a9.$1(w),new A.e5(new B.dus(e,a9,w,a2,a8,a5,v),d)),k),d,D.d9,new A.u(n,d,new A.bq(D.A,D.A,D.A,new A.as(l,p,D.D,-1)),new A.ay(m,m,m,m),d,d,D.k),D.hn,d,d,o,d,D.nv,d,d),t))}i=A.x(u,D.n,d,D.d,D.e,0,D.i)
h=M.edV(a1,a4)
g=h.length===0?i:A.x(A.a([e.avh(h),D.bK,i],a0),D.n,d,D.d,D.e,0,D.i)
u=e.a.w
if(!u)return g
f=A.by(d,d,d,A.w_(D.jf,i,C.f6c,e.gbgu(),e.gbgw(),d,e.gbgy(),d,d,e.gbgA()),!1,d,d,d,!1,d,!1,d,d,d,d,d,d,d,d,d,d,d,"Canetinha de grifo ativa. Passe o dedo sobre o texto para grifar.",d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,D.a6,d)
if(h.length===0)return f
return A.x(A.a([e.avh(h),D.bK,f],a0),D.n,d,D.d,D.e,0,D.i)},
bAj(d,e,f,g,h,i,j){var w={},v=this.a.w
if(v)return j
w.a=w.b=null
return A.dn(new B.dum(w,this,f,h,i,e,j))}}
B.a8l.prototype={
A(d){var w=null,v=this.d
return new A.aa(v,v,A.eW(w,w,w,new B.aOQ(this.c,this.e,w),D.b_),w)}}
B.aOQ.prototype={
aM(d,e){var w,v,u,t,s,r=null,q=e.a/24
d.m8(0,q,q)
w=$.aH()
v=A.b3()
v.r=this.c.gB(0)
v.b=D.b8
v.c=2
v.d=D.bL
v.e=D.d5
u=new B.ctl(d,v)
switch(this.b){case"grade":u.$4(3,3,7,7)
u.$4(14,3,7,7)
u.$4(14,14,7,7)
u.$4(3,14,7,7)
break
case"alvo":for(w=[10,6,2],t=w.length,s=0;s<t;++s)d.b0(Ci.rG,w[s],v)
break
case"volume":w=new A.bV(w.r,D.ao,r,r,A.a([],x.v))
w.L(new A.cQ(11,5))
w.L(new A.bl(6,9))
w.L(new A.bl(2,9))
w.L(new A.bl(2,15))
w.L(new A.bl(6,15))
w.L(new A.bl(11,19))
w.L(new A.dQ())
d.bv(w,v)
d.dY(C.dF2,-1.1,2.2,!1,v)
d.dY(C.dF1,-1.1,2.2,!1,v)
break
case"nota":w=new A.bV(w.r,D.ao,r,r,A.a([],x.v))
w.L(new A.cQ(16,3))
w.L(new A.bl(5,3))
w.L(new A.ec(3,3,3,5))
w.L(new A.bl(3,19))
w.L(new A.ec(3,21,5,21))
w.L(new A.bl(19,21))
w.L(new A.bl(21,19))
w.L(new A.bl(21,8))
w.L(new A.dQ())
w.L(new A.cQ(15,3))
w.L(new A.bl(15,8))
w.L(new A.bl(21,8))
d.bv(w,v)
break
case"pena":w=new A.bV(w.r,D.ao,r,r,A.a([],x.v))
w.L(new A.cQ(20.24,12.24))
w.aNX(C.dco,!1,C2.RY)
w.L(new A.bl(5,10.5))
w.L(new A.bl(5,19))
w.L(new A.bl(13.5,19))
w.L(new A.dQ())
w.L(new A.cQ(16,8))
w.L(new A.bl(2,22))
w.L(new A.cQ(17.5,15))
w.L(new A.bl(9,15))
d.bv(w,v)
break}},
cL(d){return d.b!==this.b||!d.c.u(0,this.c)}}
B.Pp.prototype={
gnD(){var w=this
return w.a.length!==0||w.b.length!==0||w.c.length!==0||w.d.length!==0},
gaq(){return this.a}}
B.zP.prototype={
gnD(){return D.c.aO(this.b,new B.b3F())},
gaq(){return this.a}}
B.QQ.prototype={
K(){return new B.am4(A.DX(0,1))}}
B.am4.prototype={
a2(){this.a7()
this.YZ()},
p(){this.d.p()
this.a5()},
YZ(){return this.bh0()},
bh0(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$YZ=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m={}
r.a.toString
q=new B.cNO(r)
m.a=null
t=4
k=m
w=7
return A.b(q.$0(),$async$YZ)
case 7:k.a=e
t=2
w=6
break
case 4:t=3
l=s.pop()
p=A.a0(l)
o=A.ak(l)
m.a=C.lV
w=6
break
case 3:w=2
break
case 6:if(r.c==null){w=1
break}r.l(new B.cNP(m,r))
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$YZ,v)},
aE_(d){var w=this.e,v=w==null?null:w.b.length
if(v==null)v=0
if(d<0||d>=v)return
w=this.c
w.toString
w=A.ac(w,D.aw,x.w).w.ax?D.a_:D.h2
this.d.zf(d,D.aA,w)},
bF6(d){var w,v,u,t,s,r,q,p=null,o=d.e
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
w.kl(A.a([A7.oq(p,p,p,D.o,Aj.f_,p,p,!1,p,p,D.ck,"aula-artigo:"+u+":"+v+":"+(t+1),!1,!0,p,p,F.kn(r.e),"Aula do artigo, "+q,D.en,s,D.eF,p,o)],x.I))},
bo7(){var w=null,v=new B.cNQ()
return A.bo(!0,w,A.a([v.$1(28),D.a7,v.$1(180),D.a7,v.$1(120)],x.p),w,C.fe9,Aq.qL,w,w,D.B,!1)},
bF5(){var w,v,u,t,s=null,r=this.e,q=r==null,p=q?s:r.c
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
w.kl(A.a([A7.oq(s,s,s,D.o,Aj.f_,s,s,!1,s,s,D.ck,"aula-artigo:"+u+":"+v,!1,!0,s,s,F.kn(q.e),"Aula do artigo, "+t,D.en,r,D.eF,s,p)],x.I))},
bdy(d,e,f){var w,v,u,t,s,r=this,q=null,p=""+e,o=x.O,n=x.p,m=A.a([A.d("P\xe1gina "+(e+1)+" de "+f,q,q,q,q,q,D.Az,q,q,q)],n),l=d.a,k=l.length===0
if(!k)D.c.v(m,A.a([D.M,A.d(l,q,q,q,q,q,C.e2d,q,q,q)],n))
if(e===0){w=r.e
w=w==null?q:w.c.length!==0
w=w===!0}else w=!1
if(w)D.c.v(m,A.a([D.J,new A.bW(D.a8,q,q,V.d_(Ai.jk,C.f4J,C.edH,r.gbF4(),A.bN(D.o,q,q,q,q,D.f,q,q,q,q,q,q,q,q)),q)],n))
w=d.d
if(w.length!==0){v=A.p(20)
u=r.c
u.toString
t=x.w
u=A.ac(u,D.T,t).w
s=r.c
s.toString
t=D.m.U(D.l.ab(u.a.a*A.ac(s,D.f2,t).w.b),720,1600)
D.c.v(m,A.a([D.J,A.dE(v,new Ah.j_(1.6,new A.nR(w,D.aV,D.x,t,D.aY,k?"Imagem da aula do "+F.kn(r.a.e):l,q,q,q),q),D.a1,q)],n))}l=d.c
if(l.length!==0){k=A.p(16)
w=A.ah(D.a0,1)
D.c.v(m,A.a([D.J,A.r(q,E.jo(l,q,q,C.dZi,q),D.h,q,q,new A.u(D.y,q,w,k,q,q,D.k),q,q,q,q,D.ac,q,q,q)],n))}l=d.b
if(l.length!==0)D.c.v(m,A.a([D.J,E.jo(l,q,q,C.e5r,q)],n))
if(d.e.length!==0)D.c.v(m,A.a([D.aE,new A.bW(D.a8,q,q,V.d_(Ai.jk,new A.z("aula-artigo-ouvir-"+p,o),C.e7z,new B.cNR(r,d),A.bN(D.o,q,q,q,q,D.f,q,q,q,q,q,q,q,q)),q)],n))
return A.bo(!0,q,m,q,new A.z("aula-artigo-pagina-"+p,o),Aq.qL,D.fX,q,D.B,!1)},
bKF(d){var w,v,u,t=this,s=null,r=t.r,q=r>=d-1,p=A.p(999)
p=A.dE(p,A.fn(D.y,s,s,s,6,s,s,d===0?0:(r+1)/d,Cs.VF),D.a1,s)
w=A.Z(A.fo(C.ecz,C.f9i,r===0?s:new B.cNS(t),s),1)
v=A.bN(D.o,s,s,s,s,D.f,s,s,s,s,s,s,s,s)
r=q?new B.cNT(t):new B.cNU(t)
u=x.p
return A.cg(!0,new A.C(Ak.MG,A.x(A.a([p,D.z,A.M(A.a([w,D.V,A.Z(A.cp(A.d(q?"Concluir aula":"Pr\xf3xima",s,s,s,s,s,s,s,s,s),C.f83,r,v),1)],u),D.j,s,D.d,D.e,0,s,s)],u),D.j,s,D.d,D.E,0,D.i),s),D.W,!1)},
A(d){var w,v,u,t=this,s=null,r=t.e,q=r==null,p=q?s:r.b.length
if(p==null)p=0
q=!q
w=q&&r.a.length!==0?r.a:"Aula do "+F.kn(t.a.e)
v=H.e_(d)?64:s
u=H.e_(d)?A.fd(s,new B.cNW(d)):s
v=A.eU(s,D.L,s,s,s,s,s,u,v,s,A.d(w,s,1,D.w,s,s,C.dVz,s,s,s),s)
if(t.f)u=t.bo7()
else u=!q||!r.gnD()?A.aR(new A.C(D.m9,A.x(A.a([C.bsY,D.J,A.d("Aula do "+F.kn(t.a.e)+" em preparo",s,s,s,s,s,C.dXR,D.I,s,s),D.X,C.egX],x.p),D.j,s,D.d,D.E,0,D.i),s),s,C.faP,s):A.Po(!1,D.v,t.d,new B.cNX(t,r,p),p,C.f40,new B.cNY(t),!0,D.F)
return A.bx(v,D.L,u,!t.f&&q&&r.gnD()?t.bKF(p):s,s,s)}}
B.I4.prototype={}
B.Rp.prototype={
K(){return new B.aV_()},
gaq(){return this.d}}
B.aV_.prototype={
A(d){var w=null,v=H.e_(d)?64:w,u=H.e_(d)?A.fd(w,new B.dtj(d)):w,t=A.d(this.a.d,w,1,D.w,w,w,w,w,w,w),s=x.p
t=A.eU(A.a([A.b5(w,w,w,w,Cu.OQ,w,w,new B.dtk(this),w,w,w,"Compartilhar aula",w)],s),D.L,w,w,w,D.f,w,u,v,w,t,w)
v=this.a
u=v.c
v=v.d
return A.bx(t,D.L,A.aR(new A.b4(AP.Wr,A.bo(!0,w,A.a([new W.Ye(u,v,w),new A.C(D.ac,A.d(v,w,w,w,w,w,Bg.fk,w,w,w),w)],s),w,w,w,w,w,D.B,!1),w),w,w,w),w,w,w)}}
B.ZX.prototype={
A(d){return new A.cF("Jurisprudencia",A.dX_(),new B.bMU(this),null)}}
B.a_0.prototype={
A(d){return new A.cF("Praticar o artigo",B.eSn(),new B.bO6(this),null)}}
B.B7.prototype={
gaq(){return this.b}}
B.Lu.prototype={
K(){return new B.aHA(null,null)}}
B.aHA.prototype={
ga3P(){var w,v=this,u=v.d
if(u===$){w=A.ct(null,AE.iF,null,1,null,v)
v.d!==$&&A.ba()
v.d=w
u=w}return u},
b6(){var w,v,u=this
u.bL()
w=u.c
w.toString
if(A.ac(w,D.aw,x.w).w.ax){w=u.ga3P()
w.aX(0)
w.sB(0,0.5)}else{w=u.ga3P()
v=w.r
if(!(v!=null&&v.a!=null))w.wR(0,!0)}},
p(){this.ga3P().p()
this.b58()},
A(d){var w=null,v=x._,u=A.dm(D.f9,this.ga3P(),w)
return A.aR(new A.C(Bw.iI,A.x(A.a([A.oP(D.x,A.r(w,C.bvS,D.h,w,w,new A.u(D.o.j(0.14),w,w,A.p(26),w,w,D.k),w,92,w,w,w,w,w,92),w,new A.b1(u,new A.aZ(0.92,1.08,v),v.i("b1<bu.T>"))),D.d1,C.elm,D.M,C.e7O,D.bK,C.dNM],x.p),D.j,w,D.d,D.E,0,D.i),w),w,w,w)}}
B.KN.prototype={
K(){var w=A.a([],x.f7)
return new B.amR(new B.B3(w),C.ac4,new A.ci(D.aQ,$.aD()),A.H(x.S,x.c4),B.e3_(268435456))},
gaq(){return this.c}}
B.amR.prototype={
grI(){var w,v=this,u=v.fr
if(u===$){w=new B.azU(v.d,D.dn,!1,null,new B.wJ(0,null,Q.rm,x.jp),C.Qb,A.au(x.S),new A.bC(new A.aT($.b9,x.D),x.h),A.a([],x.f7))
w.aHF()
v.fr!==$&&A.ba()
v.fr=w
u=w}return u},
a2(){var w,v=this
v.a7()
v.grI().af(0,v.gavA())
w=v.O6()
v.ay!==$&&A.c0()
v.ay=w
w.b3(new B.dfN(v),x.H)},
O6(){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o,n,m,l
var $async$O6=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:o=A.bj()
n=D.b.O(A.lq(t.a.d),"http")?$.zB().LX(A.lq(t.a.d)).lq(0,D.uj,new B.df2()).bU(new B.df3()):A.ds(null,x.jv)
w=3
return A.b(o,$async$O6)
case 3:m=e
w=4
return A.b(n,$async$O6)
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
return A.k($async$O6,v)},
p(){var w,v,u=this,t=u.grI(),s=t.k2
D.c.H(s,u.gavA())
t.ax=!0
w=t.fy
if(w!=null)w.T(0)
D.c.a6(s)
t.aI3(!1)
t=u.fx
t.a1$=$.aD()
t.Y$=0
t=u.go
t.y=!0
t.ez()
if(u.dx)W.ade(X.au0)
v=u.Q
if(v!=null&&(v.a.a&30)===0)v.cM(0,!1)
u.a5()},
bs0(){return},
baU(){var w=this,v=w.as
if(v==null||w.ax)return
w.ax=!0
A.fK(D.lj,new B.deR(w,v),x.H)},
Zy(d){return this.bhl(d)},
bhl(d){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n
var $async$Zy=A.h(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(d.a8l(),$async$Zy)
case 6:r=f
q=A.a([],x.bR)
p=new B.df_(q)
p.$2(r,0)
if(s.c!=null&&d===s.as)s.l(new B.df0(s,q))
u=1
w=5
break
case 3:u=2
n=t.pop()
if(s.c!=null)s.l(new B.df1(s))
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$Zy,v)},
bc1(){if(this.c!=null)this.l(new B.deT())},
YI(){var w=0,v=A.l(x.H),u=this,t
var $async$YI=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:t=!u.dx
u.l(new B.deS(u,t))
w=2
return A.b(W.ade(t?X.dQn:X.au0),$async$YI)
case 2:return A.j(null,v)}})
return A.k($async$YI,v)},
bP5(d){return this.fy.bm(0,d,new B.dfj(this,d))},
CL(d){return this.bKc(d)},
bKc(d){var w=0,v=A.l(x.H),u,t=this,s
var $async$CL=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:if(t.z){w=1
break}t.l(new B.dfr(t))
s=t.Q
if(s!=null&&(s.a.a&30)===0)s.cM(0,d)
w=d?3:5
break
case 3:w=6
return A.b(t.d.uC(t.x),$async$CL)
case 6:w=4
break
case 5:w=8
return A.b(A.bj(),$async$CL)
case 8:w=7
return A.b(f.aP("Int","pdf_pagina_"+t.a.d,t.f),$async$CL)
case 7:t.x=t.f
case 4:case 1:return A.j(u,v)}})
return A.k($async$CL,v)},
gaGc(){var w,v=this
if(v.y)return 1
w=v.r
if(w>0&&v.x>w)return 1
w=v.x
return w<1?1:w},
bzy(d){var w,v,u,t,s,r,q,p=this,o=null
if(!p.at)return C.fgU
w=d?D.F:D.B
v=A.a([p.grI().gc6U()],x.i5)
u=d?Ac.dg1:Ac.dg2
t=new B.bu6(D.L,new B.aCV(w,12,12),u,4096,C.aTO,Bu.Zt,0.000008,new B.dfd(p),new B.dfe(p),new B.dff(p),new B.dfg(),1,80,268435456,p.go,0.35,0.35,new B.dfh(),new B.dfi(p),v,C.dnV,C.do_)
s=p.ch
if(s==null)s=A.lq(p.a.d)
if(D.b.O(s,"file://")){w=A.d6(s,0,o).Fc()
v=p.CW
u=p.gaGc()
r=A.fH(D.kJ,x.X)
return new B.Y6(new B.azL(w,o,!0,!0,!0,new B.E0(w,r)),p.d,t,u,new A.z("pdf-local-"+v+"-"+s,x.O))}w=A.d6(s,0,o)
v=p.CW
u=p.gaGc()
r=v===0
q=B.eJ6(w,o,!1)
return new B.Y6(new B.azM(w,o,!0,r,o,!1,o,r,!0,q),p.d,t,u,new A.z("pdf-"+v+"-"+s,x.O))},
S9(){var w=0,v=A.l(x.H),u=this,t,s,r,q
var $async$S9=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=u.f
r=$.aD()
q=new A.ci(new A.em(""+s,D.dB,D.cs),r)
s=u.c
s.toString
w=2
return A.b(A.lT(null,null,!0,null,new B.df7(u,q),s,null,!0,x.S),$async$S9)
case 2:t=e
q.a1$=r
q.Y$=0
s=!1
if(t!=null)if(t>=1){s=u.r
s=s===0||t<=s}w=s?3:4
break
case 3:w=5
return A.b(u.d.uC(t),$async$S9)
case 5:case 4:return A.j(null,v)}})
return A.k($async$S9,v)},
gbgH(){var w,v,u,t,s
for(w=this.dy,v=w.length,u=this.f,t=-1,s=0;s<v;++s)if(w[s].b<=u)t=s
return t},
bFn(){var w,v=this,u=null,t=v.gbgH(),s=v.cy
if(s==null)s=0
w=x.S
w=R.dS4(!1,new B.dfo(v),C.c3m,A.dU([s],w),!0,u,w)
s=v.cy
if((s==null?0:s)===0){s=v.dy.length
s=s===0?C.deP:A.j2(!0,u,u,new B.dfp(v,t),s,u,u,u,u,u,u,D.B)}else s=A.j2(!0,u,u,new B.dfq(v),v.r,u,u,u,C.b3P,u,u,D.B)
return A.r(u,A.x(A.a([new A.C(By.a_J,w,u),A.Z(s,1)],x.p),D.j,u,D.d,D.e,0,D.i),D.h,D.n5,u,u,u,u,C.f9A,u,u,u,u,300)},
be3(){var w,v,u=this,t=null,s=u.grI(),r=s.r.gD(0),q=s.ay
if(q==null)q=-1
w=A.Z(A.cT(t,D.t,!0,t,!0,D.v,t,A.cX(),u.fx,t,t,t,t,t,2,C.bym,D.G,!0,t,t,!0,t,!1,t,D.aI,t,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,new B.deV(u),t,new B.deW(u),t,!1,t,t,!1,t,!0,t,D.ak,t,t,t,t,t,t,t,t,t,t,t,t,!0,D.ag,t,D.aP,t,t,t,t),1)
if(s.cy)s="Buscando\u2026"
else s=r===0?"0 resultados":""+(q+1)+" de "+r
s=A.d(s,t,t,t,t,t,t,t,t,t)
q=r===0
v=A.b5(t,t,t,t,Ad.a2X,t,t,q?t:new B.deX(u),t,t,t,"Resultado anterior",t)
return A.r(t,A.M(A.a([w,D.O,s,v,A.b5(t,t,t,t,C.bp3,t,t,q?t:new B.deY(u),t,t,t,"Pr\xf3ximo resultado",t),A.b5(t,t,t,t,D.hR,t,t,new B.deZ(u),t,t,t,"Fechar busca",t)],x.p),D.j,t,D.d,D.e,0,t,t),D.h,D.n5,t,t,t,t,C.faz,t,C.b3T,t,t,t)},
A(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k="Diminuir zoom",j="Aumentar zoom",i="P\xe1gina anterior",h="Pr\xf3xima p\xe1gina",g=A.ac(d,D.T,x.w).w.a.a>=1024,f=g&&m.e,e=g&&m.cx&&!m.dx
if(m.dx)w=l
else{w=H.e_(d)?64:l
v=H.e_(d)?A.fd(l,new B.dfw(d)):l
u=x.p
t=A.a([],u)
s=m.a
r=s.e
if(r!=null){s=s.f
D.c.v(t,A.a([new A.aa(28,40,new Az.vx(r,s==null?Az.zx("detalhe",r):s,4,l),l),D.ad],u))}t.push(A.Z(A.d(m.a.c,l,1,D.w,l,l,l,l,l,l),1))
t=A.M(t,D.j,l,D.d,D.e,0,l,l)
u=A.a([],u)
if(g){s=m.cx?"Fechar cap\xedtulos e miniaturas":"Cap\xedtulos e miniaturas"
u.push(A.b5(l,l,l,l,C.bv5,l,C.faJ,new B.dfx(m),l,l,l,s,l))}u.push(A.b5(l,l,l,l,D.kE,l,C.f7y,new B.dfy(m),l,l,l,"Buscar no livro",l))
u.push(A.b5(l,l,l,l,C.a3e,l,l,new B.dfE(m),l,l,l,k,l))
u.push(A.b5(l,l,l,l,C.a3y,l,l,new B.dfF(m),l,l,l,j,l))
if(g){s=x.y
u.push(R.dS4(!1,new B.dfG(m),C.caq,A.dU([m.e],s),!0,l,s))}u.push(A.b5(l,l,l,l,C.bwm,l,C.fbl,m.gavj(),l,l,l,"Tela cheia",l))
u.push(D.V)
w=A.eU(u,l,l,l,l,l,l,v,w,l,t,l)}v=x.p
u=A.a([],v)
if(m.db&&!m.dx)u.push(m.be3())
t=A.a([],v)
if(e)t.push(m.bFn())
s=g&&!m.dx?860:1/0
t.push(A.Z(A.aR(new A.b4(new A.aC(0,s,0,1/0),m.bzy(f),l),l,l,l),1))
u.push(A.Z(A.M(t,D.j,l,D.d,D.e,0,l,l),1))
u=A.a([A.x(u,D.j,l,D.d,D.e,0,D.i)],v)
if(m.dx)u.push(A.be(l,Aa.vO(l,C.bpc,C.fcN,m.gavj(),l,"Sair da tela cheia"),l,l,l,12,12,l))
if(f){t=e?316:16
s=m.f
t=A.be(0,A.aR(Aa.vO(l,C.a3A,l,s<=1?l:new B.dfH(m),l,i),l,l,l),l,l,t,l,0,l)
r=m.r
D.c.v(u,A.a([t,A.be(0,A.aR(Aa.vO(l,D.kF,l,r>0&&s>=r?l:new B.dfI(m),l,h),l,l,l),l,l,l,16,0,l)],v))}if(m.y&&B.ecp(m.x,m.r)){t=A.ah(D.f.j(0.15),1)
s=A.p(24)
u.push(A.be(104,A.aR(new A.b4(AA.tB,A.r(l,A.x(A.a([A.d("Continuar da p\xe1gina "+m.x+"?",l,l,l,l,l,At.dI,l,l,l),D.aa,C.emV,D.z,A.M(A.a([A.Z(A.fo(C.eeu,l,new B.dfJ(m),l),1),D.ad,A.Z(A.cp(BE.AW,l,new B.dfK(m),l),1)],v),D.j,l,D.d,D.e,0,l,l)],v),D.n,l,D.d,D.E,0,D.i),D.h,l,l,new A.u(D.n5,l,t,s,C.aaj,l,D.k),l,l,l,l,Af.a_X,l,l,l),l),l,l,l),l,l,12,12,l,l))}t=A.ah(D.f.j(0.15),1)
s=A.p(28)
r=m.r
r=r>0?m.f/r:l
r=A.Z(A.fn(D.f.j(0.12),A.p(999),D.o,l,4,l,l,r,l),1)
q=m.r
p=m.f
o=""+p
r=A.M(A.a([r,D.ad,A.d(q>0?"P\xe1gina "+o+" de "+q+", "+D.l.ab(p*100/q)+"%":"P\xe1gina "+o,l,l,l,l,l,B6.o0,l,l,l)],v),D.j,l,D.d,D.e,0,l,l)
q=m.f
p=A.b5(l,l,l,l,C.a3A,l,l,q<=1?l:new B.dfL(m),l,l,l,i,l)
q=m.w===q
o=q?"Remover marcador":"Marcar esta p\xe1gina"
n=q?BF.kz:D.cW
p=A.a([p,A.b5(l,l,l,l,A.al(n,q?D.o:l,l,l,l,l),l,l,new B.dfz(m),l,l,l,o,l)],v)
q=m.w
if(q>0&&q!==m.f)p.push(A.b5(l,l,l,l,C.bpM,l,l,new B.dfA(m),l,l,l,"Ir para o marcador, p\xe1gina "+q,l))
p.push(A.b5(l,l,l,l,C.bqy,l,l,m.gbP4(),l,l,l,"Ir para p\xe1gina",l))
p.push(A.b5(l,l,l,l,C.a3e,l,l,new B.dfB(m),l,l,l,k,l))
p.push(A.b5(l,l,l,l,C.a3y,l,l,new B.dfC(m),l,l,l,j,l))
q=m.r
p.push(A.b5(l,l,l,l,D.kF,l,l,q>0&&m.f>=q?l:new B.dfD(m),l,l,l,h,l))
u.push(A.be(12,A.aR(new A.b4(AA.tB,A.r(l,A.x(A.a([new A.C(C.b5L,r,l),A.M(p,D.j,l,D.zk,D.e,0,l,l)],v),D.j,l,D.d,D.E,0,D.i),D.h,l,l,new A.u(D.n5,l,t,s,C.aaj,l,D.k),l,l,l,l,Ac.a0G,l,l,l),l),l,l,l),l,l,12,12,l,l))
return A.bx(w,l,new A.aN(D.U,l,D.Z,D.v,u,l),l,l,l)}}
B.K1.prototype={
K(){var w=null,v=x.N,u=$.b07(),t=$.aD(),s=x.C
return new B.alZ(A.au(v),A.au(v),C.lx,C.lx,new AD.W5(u),new A.ci(D.aQ,t),A.kf(!0,w,!0,!0,w,w,!1),new A.c8(w,s),C.Q3,new A.eh(!1,t),A.i9(0,!0,w,w),new A.c8(w,s),C.ctb)}}
B.alZ.prototype={
gcC(){var w=this.d
return w===$?this.d=this.a.d:w},
gP3(){var w,v,u,t=this.a
if(t.c.d!=="cf88")return!1
w=t.e
t=J.cU(w)
v=t.kK(w,new B.cI3(this))
u=t.kK(w,new B.cI4())
return v>=0&&u>=0&&v>u},
gHM(){var w=this.a.c,v=this.gP3()?"adct:":""
return"narracao-artigo:"+w.r+":"+v+this.gcC().a},
gPV(){return"pilula-artigo:"+this.a.c.r+":"+this.gcC().a},
aKf(){var w,v=this,u=$.cE(),t=u.gf0(),s=!1
if(!v.gmm())if(t!=null){w=t.a
w=w===v.gHM()||w===v.gPV()
s=w}if(s===v.p2)return
v.p2=s
if(s)v.p3=u.aTV()
else{u.aoV(v.p3)
v.p3=null}},
avF(){var w,v,u,t,s,r,q,p,o=this
if(o.c==null)return
o.aKf()
w=$.cE()
v=w.gf0()
if(v==null||v.a!==o.gHM()){if(o.p1!==-1)o.l(new B.cHL(o))
return}u=w.at
t=u==null?null:D.m.ah(u.a,1000)
if(t==null)t=0
s=t>0?D.m.ah(w.as.a,1000)/t:0
u=o.gcC()
r=D.m.ah(w.as.a,1000)
q=o.R8
p=B.eP8(u.c,s,o.dx,r/1000,q)
if(p===o.p1)return
o.l(new B.cHM(o,p))
if(w.r&&o.w==="Artigo")$.aJ.p1$.push(new B.cHN(o))},
Zs(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$Zs=A.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)A:switch(w){case 0:d=r.R8.length
if(d!==0){w=1
break}t=4
d=r.a.c
j=d.r
i=A.S("_.*$",!0,!1,!1,!1)
h=A.dU([j.toLowerCase(),d.d.toLowerCase(),d.e.toLowerCase(),A.a6(j.toLowerCase(),i,"")],x.N)
h.H(0,"")
q=h
d=$.b_().b
d===$&&A.f()
d=d.a0("narracoes_artigos").az(0,"word_timings, artigo_numero, tabela_nome")
j=q
j=A.G(j,A.N(j).c)
w=7
return A.b(d.ih("tabela_nome",j).bA(60),$async$Zs)
case 7:p=a2
o=new B.cHS()
for(d=J.aj(p),j=x.f;d.t();){n=d.gC(d)
if(!j.b(n))continue
i=J.w(n,"artigo_numero")
i=o.$1(A.n(i==null?"":i))
g=r.d
if(g===$)g=r.d=r.a.d
if(!J.B(i,o.$1(g.a)))continue
m=J.w(n,"word_timings")
if(x.j.b(m)&&J.cf(m)){l=A.a([],x.gC)
for(d=J.aj(m);d.t();){k=d.gC(d)
if(j.b(k)){i=A.c7(J.w(k,"start"))
if(i==null)i=null
if(i==null)i=0
f=A.c7(J.w(k,"end"))
if(f==null)f=null
if(f==null)f=0
J.bh(l,new A.aQi(f,i))}}r.R8=l
r.avF()}w=1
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
return A.k($async$Zs,v)},
p(){var w,v=this,u=$.cE()
u.W(0,v.gavE())
if(v.p2){v.p2=!1
u.aoV(v.p3)
v.p3=null}v.db.hT()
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
Gh(d){return this.baW(d)},
baW(d){var w=0,v=A.l(x.H),u=this,t
var $async$Gh=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:t=D.l.U(u.f+d,9,23)
u.l(new B.cHy(u,t))
w=3
return A.b(A.bj(),$async$Gh)
case 3:w=2
return A.b(f.aP("Double","fonte_leitura",t),$async$Gh)
case 2:return A.j(null,v)}})
return A.k($async$Gh,v)},
gbme(){var w,v,u,t,s="busca-atual",r=A.a([],x.Z)
for(w=0;v=this.k1,w<v.length;++w){v=v[w]
u=w===this.k2
t=u?s:"busca"
u=u?s:"busca"
r.push(new B.kg(v.a,v.b,v.c,t,"",u,"",D.t))}return r},
b8r(){this.l(new B.cGP(this))
$.aJ.p1$.push(new B.cGQ(this))},
bp8(){var w=this,v=w.k3
if(v!=null)v.T(0)
w.go.ir()
w.l(new B.cI5(w))},
bfR(d){var w,v=this,u=B.eQ3(v.gcC().c,d,v.dx)
v.l(new B.cHR(v,u))
w=v.k3
if(w!=null)w.T(0)
if(u.length!==0)v.k3=A.cx(D.i7,v.gbKQ())},
ahG(d){var w=this
if(w.k1.length===0)return
w.l(new B.cI9(w,d))
w.aIB()},
aIB(){$.aJ.p1$.push(new B.cIc(this))},
gae1(){return"anotacao_"+this.a.c.r+"_"+this.gcC().a},
gmm(){var w=this.a.c
return Cm.dHz(w.d,w.e,w.r)},
gaBy(){return this.a.c.e.toUpperCase()==="CP"&&C.akT.V(0,M.b_v(this.gcC().a))},
gag6(){var w,v,u,t=this
if(!t.gmm()&&t.dy){w=t.a.c
v=t.gcC()
u=t.gcC()
u=B.eRw(t.dx,v.a,w.e,u.c)
w=u}else w=C.abX
return w},
Gk(){var w=0,v=A.l(x.H),u=this,t,s,r
var $async$Gk=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:r=!u.dy
u.l(new B.cHz(u,r))
w=r&&u.ay?2:3
break
case 2:w=4
return A.b(u.db.hT(),$async$Gk)
case 4:if(u.c!=null)u.l(new B.cHA(u))
case 3:w=6
return A.b(A.bj(),$async$Gk)
case 6:w=5
return A.b(e.aP("Bool","grifo_pronto_ativo",r),$async$Gk)
case 5:t=u.c
if(t!=null){s=r?"Grifo pronto ativado. A quantidade fica no Grifar, embaixo.":"Grifo pronto desativado. Seus grifos continuam salvos."
t.a_(x.q).f.aK(A.cI(null,null,null,null,null,D.v,null,A.d(s,null,null,null,null,null,null,null,null,null),null,D.a9,null,null,null,null,null,null,null,null,null,null))}return A.j(null,v)}})
return A.k($async$Gk,v)},
ga2h(){var w,v,u,t,s=this
if(s.a.c.e!=="CP")return null
for(w=0;w<7;++w){v=C.aej[w]
u=A.f3(v.a)
t=s.d
if(u===A.f3((t===$?s.d=s.a.d:t).a))return v}return null},
a2(){var w=this
w.a7()
$.cE().af(0,w.gavE())
w.aKf()
w.ok.af(0,new B.cIB(w))
w.o2()},
Zp(){var w=0,v=A.l(x.H),u,t=this,s,r
var $async$Zp=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:if(t.gmm()){t.x=null
t.y=!1
w=1
break}s=t.a.c
w=3
return A.b(B.dVy(t.gcC().a,t.gP3(),s.d),$async$Zp)
case 3:r=e
if(t.c==null){w=1
break}t.l(new B.cHQ(t,r))
case 1:return A.j(u,v)}})
return A.k($async$Zp,v)},
o2(){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i
var $async$o2=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:if(!t.gmm())B.aqy(t.a.c.d).b3(new B.cHV(t),x.H)
t.Zp()
w=3
return A.b(AL.Wp(),$async$o2)
case 3:s=e
w=4
return A.b(A.bj(),$async$o2)
case 4:r=e
if(t.c==null){w=1
break}t.l(new B.cHW(t,s,r))
w=5
return A.b(B.dEk(t.a.c,t.gcC()),$async$o2)
case 5:q=e
w=6
return A.b(B.dEl(t.a.c,t.gcC()),$async$o2)
case 6:p=e
if(t.c!=null)o=q!=null||p!=null
else o=!1
if(o)t.l(new B.cHX(t,q,p))
w=7
return A.b(B.dJU(t.a.c,t.gcC()),$async$o2)
case 7:n=e
w=t.c!=null&&n!=null?8:9
break
case 8:o=J.P(n)
w=o.gad(n)&&J.cf(t.Q)?10:12
break
case 10:w=13
return A.b(B.a3N(t.a.c,t.gcC(),t.Q),$async$o2)
case 13:w=11
break
case 12:t.l(new B.cHY(t,n))
m=t.a.c
l=t.gcC()
k=A.a([],x.c)
for(j=o.gS(n);j.t();)k.push(j.gC(j).apl())
w=14
return A.b(r.aP("String","grifos_trechos_"+m.r+"_"+l.a,D.R.bh(k,null)),$async$o2)
case 14:w=15
return A.b(r.aP("Bool","grifo_"+t.a.c.r+"_"+t.gcC().a,o.gby(n)),$async$o2)
case 15:case 11:case 9:w=16
return A.b(B.dJG(t.a.c,t.gcC()),$async$o2)
case 16:i=e
w=t.c!=null&&i!=null&&i.length!==0?17:18
break
case 17:t.l(new B.cHZ(t,i))
w=19
return A.b(r.aP("String",t.gae1(),i),$async$o2)
case 19:case 18:case 1:return A.j(u,v)}})
return A.k($async$o2,v)},
OI(d,e){return this.bkC(d,e)},
bkC(d,e){var w=0,v=A.l(x.H),u=this,t
var $async$OI=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:w=2
return A.b(A.nK(new A.mt(d)),$async$OI)
case 2:t=u.c
if(t!=null)t.a_(x.q).f.aK(A.cI(null,null,null,null,null,D.v,null,A.d(e,null,null,null,null,null,null,null,null,null),null,D.a9,null,null,null,null,null,null,null,null,null,null))
return A.j(null,v)}})
return A.k($async$OI,v)},
BQ(){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o,n
var $async$BQ=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:p=t.r
o=$.aD()
n=new A.ci(new A.em(p,D.dB,D.cs),o)
p=t.c
p.toString
w=3
return A.b(A.dp(null,null,new B.cI1(t,n),null,p,!0,!0,!0,null,null,null,!1,!1,x.y),$async$BQ)
case 3:s=e
r=D.b.q(n.a.a)
n.a1$=o
n.Y$=0
if(s!==!0){w=1
break}w=5
return A.b(A.bj(),$async$BQ)
case 5:w=4
return A.b(e.aP("String",t.gae1(),r),$async$BQ)
case 4:w=6
return A.b(B.b_H(t.a.c,t.gcC(),r),$async$BQ)
case 6:q=e
if(t.c==null){w=1
break}t.l(new B.cI2(t,r))
if(r.length===0)p="Anota\xe7\xe3o apagada."
else p=q?"Anota\xe7\xe3o salva na sua conta.":"Anota\xe7\xe3o salva neste aparelho."
t.c.a_(x.q).f.aK(A.cI(null,null,null,null,null,D.v,null,A.d(p,null,null,null,null,null,null,null,null,null),null,D.a9,null,null,null,null,null,null,null,null,null,null))
case 1:return A.j(u,v)}})
return A.k($async$BQ,v)},
n8(d,e,f,g,h){var w=null,v=A.p(16),u=A.p(16),t=A.p(16),s=A.ah(D.f.j(0.07),1),r=x.p
return A.aX(!1,D.H,!0,v,A.az(!1,u,!0,A.r(w,A.M(A.a([A.al(d,g,w,w,w,24),D.eM,A.Z(A.x(A.a([A.d(e,w,1,D.w,w,w,Bm.Av,w,w,w),D.aF,A.d(f,w,1,D.w,w,w,A.ae(w,w,D.f.j(0.6),w,w,w,w,w,w,w,w,12.5,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],r),D.n,w,D.am,D.e,0,D.i),1),A.al(Cp.OB,D.f.j(0.35),w,w,w,20)],r),D.j,w,D.d,D.e,0,w,w),D.h,w,w,new A.u(w,w,s,t,w,w,D.k),w,72,w,w,D.cc,w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,h,w,w,w,w,w,w,w),D.h,D.y,0,w,w,w,w,w,D.S)},
b93(){var w,v,u=this,t=null
if(u.gmm())return
w=u.ga2h()
v=u.c
v.toString
A.dp(D.K,t,new B.cH7(u,w),t,v,!0,!0,!0,t,t,t,!0,!1,x.H)},
b9B(){var w,v,u,t=this,s=null
if(t.gmm())return
w=t.gcC()
v=A.S("Art\\.?",!1,!1,!1,!1)
w=A.a6(w.a,v,"")
u=A.b8(D.b.q(A.a6(w,"\xba","")),s)
w=t.a.c
if((w.e==="CP"||w.d==="cp"||w.r==="CP_CODIGO_PENAL")&&u!=null&&u>=1&&u<=5){w=t.c
w.toString
v=A.bi(new B.cHw(u),s,x.z)
A.ad(w,!1).ai(v)
return}w=t.c
w.toString
A.dp(D.K,s,new B.cHx(t),s,w,!0,!0,!0,s,s,s,!0,!1,x.H)},
bF1(){var w,v,u,t,s,r,q,p,o,n=this,m=null
if(n.gmm())return
w=$.cE()
v=w.gf0()
if(v!=null){u=v.a
u=u===n.gHM()||u===n.gPV()}else u=!1
if(u){w.k8()
return}n.gcC()
u=n.a.c
t=n.gcC()
s=B.eRx(n.gP3(),u.d,"",t.a,u.r)
if(s!=null){if(n.w!=="Artigo")n.l(new B.cIa(n))
n.Zs()
u=n.gHM()
t=n.gcC()
r=n.a.c
w.kl(A.a([A7.oq(m,m,m,D.o,Aj.f_,m,m,!1,m,m,D.eA,u,!1,!0,m,m,F.kn(n.gcC().a),"Narra\xe7\xe3o do artigo \xb7 "+r.e,D.en,t.a+" \xb7 "+r.a,D.eF,m,s)],x.I))
return}q=n.ga2h()
if(q==null)n.c.a_(x.q).f.aK(A.cI(m,m,m,m,m,D.v,m,A.d("Narra\xe7\xe3o deste artigo ainda n\xe3o est\xe1 no acervo.",m,m,m,m,m,m,m,m,m),m,D.a9,m,m,m,m,m,m,m,m,m,m))
else{u=n.gPV()
t=q.a
r=q.b
p=n.a.c
o=q.c
w.kl(A.a([A7.oq(m,m,m,D.o,A.a([new Cq.ar(q.d,q.e)],x.eV),m,m,!1,m,m,BP.eB,u,!1,!0,m,m,m,"P\xedlula do artigo \xb7 "+p.a,D.en,t+" \xb7 "+r,D.eF,m,o)],x.I))}},
td(d,e,f){return this.bLw(d,e,f)},
RR(d,e){return this.td(d,e,!0)},
bLw(d,e,f){var w=0,v=A.l(x.y),u,t=this,s,r,q,p,o,n,m
var $async$td=A.h(function(g,h){if(g===1)return A.i(h,v)
for(;;)switch(w){case 0:w=3
return A.b(A.bj(),$async$td)
case 3:p=h
o=t.a.c
n=t.gcC()
m=A.a([],x.c)
for(s=d.length,r=0;r<d.length;d.length===s||(0,A.I)(d),++r)m.push(d[r].apl())
w=4
return A.b(p.aP("String","grifos_trechos_"+o.r+"_"+n.a,D.R.bh(m,null)),$async$td)
case 4:w=5
return A.b(p.aP("Bool","grifo_"+t.a.c.r+"_"+t.gcC().a,d.length!==0),$async$td)
case 5:if(t.c==null){u=!1
w=1
break}t.l(new B.cId(t,d))
w=6
return A.b(B.a3N(t.a.c,t.gcC(),d),$async$td)
case 6:q=h
o=t.c
if(o==null){u=q
w=1
break}if(f){n=q?e+" na sua conta.":e+" neste aparelho."
o.a_(x.q).f.aK(A.cI(null,null,null,null,null,D.v,null,A.d(n,null,null,null,null,null,null,null,null,null),null,D.a9,null,null,null,null,null,null,null,null,null,null))}u=q
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$td,v)},
bBD(d,e){return d.a===e.a&&d.b===e.b&&d.c===e.c},
aio(d){var w,v,u,t,s,r
for(w=J.aj(this.Q),v=d.a,u=d.c,t=d.b;w.t();){s=w.gC(w)
r=!1
if(s.a===v)if(s.b<u)if(t<s.c)r=s.r.length!==0||s.w.length!==0
if(r)return d.bX3(s.r,s.w)}return d},
uN(d){return this.b95(d)},
b95(d){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o,n,m
var $async$uN=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:m=t.c
m.toString
w=3
return A.b(B.eJm(m,d),$async$uN)
case 3:s=f
if(t.c==null||s==null){w=1
break}w=s.a===C.Vv?4:5
break
case 4:m=J.bG(t.Q,new B.cH8(t,s))
m=A.G(m,m.$ti.i("J.E"))
w=6
return A.b(t.RR(m,"Grifo removido"),$async$uN)
case 6:w=1
break
case 5:t.l(new B.cH9(t,s))
m=A.a([],x.Z)
for(r=J.aj(t.Q),q=s.b,p=q.b,o=q.c;r.t();){n=r.gC(r)
m.push(n.a===q.a&&n.b===p&&n.c===o?q:n)}w=7
return A.b(t.RR(m,q.r.length===0&&q.w.length===0?"Grifo salvo":"Anota\xe7\xe3o do grifo salva"),$async$uN)
case 7:case 1:return A.j(u,v)}})
return A.k($async$uN,v)},
ahA(d){var w,v,u=A.a([],x.Z)
for(w=J.aj(this.Q);w.t();){v=w.gC(w)
if(!D.c.aO(d,new B.cI7(v)))u.push(v)}D.c.v(u,d)
D.c.b9(u,new B.cI8())
return u},
Go(d,e){return this.bcy(d,e)},
bcx(d){return this.Go(d,!0)},
bcy(d,e){var w=0,v=A.l(x.H),u,t=this,s,r,q
var $async$Go=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:q=t.as
if(q==null||D.b.q(q.a[3]).length===0){w=1
break}s=q.a
r=t.aio(new B.kg(s[2],s[1],s[0],d,s[3],"manual","",D.t))
w=3
return A.b(t.td(t.ahA(A.a([r],x.Z)),"Trecho grifado",!1),$async$Go)
case 3:w=t.c!=null&&e?4:5
break
case 4:w=6
return A.b(t.uN(r),$async$Go)
case 6:case 5:case 1:return A.j(u,v)}})
return A.k($async$Go,v)},
YN(d){return this.bcA(d)},
bcA(d){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o
var $async$YN=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:o=A.a([],x.Z)
for(s=d.length,r=0;r<d.length;d.length===s||(0,A.I)(d),++r){q=d[r].a
p=q[3]
if(D.b.q(p).length!==0)o.push(t.aio(new B.kg(q[2],q[1],q[0],t.CW,p,"manual","",D.t)))}if(o.length===0){w=1
break}w=3
return A.b(t.td(t.ahA(o),"Trecho grifado",!1),$async$YN)
case 3:case 1:return A.j(u,v)}})
return A.k($async$YN,v)},
Gp(d,e){return this.bcB(d,e)},
bcB(d,e){var w=0,v=A.l(x.H),u=this,t,s,r,q,p,o
var $async$Gp=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:o=A.a([],x.Z)
for(t=d.length,s=0;s<d.length;d.length===t||(0,A.I)(d),++s){r=d[s]
o.push(u.aio(new B.kg(r.a,r.b,r.c,e,r.e,"voz","",D.t)))}t=u.ahA(o)
q=o.length===1
p=q?"Trecho grifado por voz":"Trechos grifados por voz"
w=2
return A.b(u.td(t,p,!q),$async$Gp)
case 2:w=u.c!=null&&o.length===1?3:4
break
case 3:w=5
return A.b(u.uN(D.c.gd3(o)),$async$Gp)
case 5:case 4:return A.j(null,v)}})
return A.k($async$Gp,v)},
bck(d,e,f,g){var w,v,u=this,t=J.bG(u.Q,new B.cHO(d,e,f))
if(!t.gad(0)){u.uN(t.gN(0))
return}if(u.dy&&!u.at){w=u.gag6()
v=new A.R(w,new B.cHP(d,e,f),A.a2(w).i("R<1>"))
if(!v.gad(0)){w=u.c
w.toString
B.ebr(w,v.gN(0))
return}}if(!u.at)return
u.as=new A.akf([f,e,d,g])
u.Go(u.CW,!1)},
Gm(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$Gm=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=r.ay?3:4
break
case 3:w=5
return A.b(r.db.hT(),$async$Gm)
case 5:if(r.c!=null)r.l(new B.cHE(r))
w=1
break
case 4:r.l(new B.cHF(r))
t=7
w=10
return A.b(r.db.vL(new B.cHG(r),new B.cHH(r),new B.cHI(r)),$async$Gm)
case 10:t=2
w=9
break
case 7:t=6
n=s.pop()
o=A.a0(n)
if(o instanceof AD.RN){q=o
if(r.c==null){w=1
break}r.l(new B.cHJ(r))
q.toString
r.c.a_(x.q).f.aK(A.cI(null,null,null,null,null,D.v,null,A.d("Permiss\xe3o de microfone negada ou indispon\xedvel. Confira a permissao do microfone.",null,null,null,null,null,null,null,null,null),null,D.a9,null,null,null,null,null,null,null,null,null,null))}else{if(r.c==null){w=1
break}r.l(new B.cHK(r))
r.c.a_(x.q).f.aK(A.cI(null,null,null,null,null,D.v,null,A.d("Reconhecimento de voz indisponivel neste aparelho ou navegador.",null,null,null,null,null,null,null,null,null),null,D.a9,null,null,null,null,null,null,null,null,null,null))}w=9
break
case 6:w=2
break
case 9:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Gm,v)},
bHB(d){var w,v=this,u=null,t=B.ePg(v.gcC().c,d,v.dx),s=t.a
if(s.length===0){v.c.a_(x.q).f.aK(A.cI(u,u,u,u,u,D.v,u,A.d("Nao consegui identificar o trecho. Fale o trecho como esta no artigo.",u,u,u,u,u,u,u,u,u),u,D.a9,u,u,u,u,u,u,u,u,u,u))
return}w=t.b
if(w==null)w=v.ch?v.CW:u
if(w==null){v.l(new B.cIb(v,t))
v.c.a_(x.q).f.aK(A.cI(u,u,u,u,u,D.v,u,A.d("Entendi o trecho. Escolha a cor na barra do grifo.",u,u,u,u,u,u,u,u,u),u,D.a9,u,u,u,u,u,u,u,u,u,u))
return}v.Gp(s,w)},
aAW(){var w=this
if(w.ay)w.db.hT()
w.l(new B.cI6(w))},
b97(){var w=null,v=this.gag6(),u=this.c
u.toString
A.dp(D.y,w,new B.cHo(this,v,u),w,u,!0,!0,!0,B5.dH,w,w,!1,!1,x.H)},
A(a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null,a4=a2.e.k(0,a2.a.c.a+"-"+a2.gcC().a),a5=a2.gag6(),a6=x.w,a7=A.ac(a9,D.T,a6).w,a8=a2.gmm()?"Artigo":a2.w
if(!a2.gmm())w=(a2.x!=null||M.dW1(a2.a.c.e,a2.gcC().a))&&C.dLi.k(0,a8)
else w=!1
v=A.cW(0,new A.dZ(!0,A.aR(A.dR("assets/images/brasao-republica.webp",D.x,a3,480,a3,a3,a3,!1,D.aY,D.cQ,!1,240,C.f7A,C.aAW,a3,240),a3,a3,a3),a3),a3,0,0,0)
u=A.r(a3,a3,D.h,a3,a3,new A.u(D.f.j(0.28),a3,a3,A.p(999),a3,a3,D.k),a3,4,a3,a3,a3,a3,a3,40)
t=a2.at&&!a2.ax?D.cZ:D.fX
s=a4?D.df:D.c4
s=A.b5(a3,a3,a3,a3,A.al(s,a4?D.dm:D.a4,a3,a3,a3,26),a3,a3,new B.cIm(a2),a3,a3,a3,"Favoritar",a3)
r=a2.dx
q=r?D.r6:D.v4
q=A.al(q,r?D.o:D.a4,a3,a3,a3,26)
r=r?"Ocultar reda\xe7\xf5es":"Mostrar reda\xe7\xf5es"
p=x.p
r=A.M(A.a([s,A.b5(a3,a3,a3,a3,q,a3,a3,new B.cIn(a2),a3,a3,a3,r,a3),D.bE,C.dNx],p),D.j,a3,D.d,D.e,0,a3,a3)
q=A.a([A.Z(A.d(F.kn(a2.gcC().a),a3,a3,a3,a3,a3,C.dVP,a3,a3,a3),1)],p)
if(!a2.gmm()&&B.ef6(a2.a.c.e,a2.gcC().a))q.push(new B.axu(a2.dy,a2.gbbv(),a3))
else if(a2.a.c.w.length!==0){s=A.p(999)
o=A.p(999)
q.push(A.az(!1,s,!0,A.r(a3,C.dHT,D.h,a3,a3,new A.u(D.y,a3,A.ah(D.f.j(0.12),1),o,a3,a3,D.k),a3,a3,a3,a3,C.b2X,a3,a3,a3),a3,!0,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,new B.cIo(a2),a3,a3,a3,a3,a3,a3,a3))}s=A.a([new A.C(C.a0I,r,a3),new A.C(C.b4G,A.M(q,D.j,a3,D.d,D.e,0,a3,a3),a3)],p)
if(!a2.gmm()){r=A.a([],p)
q=A.a(["Artigo","Ideia","Entenda","Exemplo"],x.s)
if(a2.gaBy())q.push("F\xf3rmula")
else q.push("Pegadinhas")
o=q.length
n=0
for(;n<q.length;q.length===o||(0,A.I)(q),++n){m=q[n]
l=new A.ap(12,12)
k=a2.w===m
j=k?D.o:D.K
i=new A.ap(12,12)
k=k?D.f:D.a4
r.push(new A.C(AZ.a_k,A.az(!1,new A.ay(l,l,l,l),!0,A.r(D.x,A.d(m,a3,a3,a3,a3,a3,new A.t(!0,k,a3,a3,a3,a3,14,D.p,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3),a3,a3,a3),D.h,a3,a3,new A.u(j,a3,a3,new A.ay(i,i,i,i),a3,a3,D.k),a3,a3,a3,a3,D.cc,a3,a3,a3),a3,!0,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,new B.cIt(a2,m),a3,a3,a3,a3,a3,a3,a3),a3))}s.push(A.r(a3,A.bo(!0,a3,r,a3,a3,D.eX,a3,a3,D.F,!1),D.h,a3,a3,C.aI1,a3,44,a3,D.DB,a3,a3,a3,a3))}r=w?0:20
q=w?0:20
o=a8==="Artigo"
if(o)l=a2.gmm()?104:140
else l=84
if(o){k=A.a([],p)
if(a2.gcC().b.length!==0)D.c.v(k,A.a([A.d(a2.gcC().b.toUpperCase(),a3,a3,a3,a3,a3,C.dUs,a3,a3,a3),D.a7,A.r(a3,a3,D.h,a3,a3,new A.u(a3,a3,a3,a3,a3,new A.aY(D.a8,D.aD,D.Q,A.a([D.o.j(0.35),D.o.j(0.08),D.K],x.W),a3,a3),D.k),a3,1,a3,a3,a3,a3,a3,a3),Bb.lI],p))
j=a2.gcC()
i=F.kn(a2.gcC().a)
h=a2.f
g=a2.dx
f=A.a([],x.Z)
for(e=a5.length,n=0;n<a5.length;a5.length===e||(0,A.I)(a5),++n)f.push(a5[n].b)
D.c.v(f,a2.Q)
e=a2.p1
d=a2.gbme()
a0=a2.k2
a0=a0>=0?a2.k1[a0].a:-1
k.push(new B.adK(j.c,i,h+1,g,f,a2.at,a2.gbcj(),a2.CW,a2.gbcz(),e,a2.p4,d,a0,a2.id,a3))
j=a2.r
if(j.length!==0)D.c.v(k,A.a([D.bq,A.qj(A.hZ(!1,a3,a3,a3,!0,a3,a3,a3,!0,a3,a3,C.bwF,a3,a3,a3,a3,a2.gaAk(),!1,a3,a3,a3,a3,a3,A.d(j,a3,a3,a3,a3,a3,a3,a3,a3,a3),a3,C.ax9,a3,a3),a3,a3,a3,a3)],p))
k=A.x(k,D.n,a3,D.d,D.e,0,D.i)}else if(a8==="F\xf3rmula"&&a2.gaBy()){k=C.akT.h(0,M.b_v(a2.gcC().a))
k.toString
k=new B.awf(k,a3)}else{k=a2.x
if(k!=null){j=a2.f
i=a2.a.c
i=new B.atU(k,a8,j+1,i.d,i.a,a2.gcC().a,a2.gP3(),a3)
k=i}else k=M.dW1(a2.a.c.e,a2.gcC().a)&&C.dK3.k(0,a8)?new B.atX(a2.gcC().a,a8,a2.f+1,a3):new B.a53(a8,a2.y,a2.f+1,a3)}s.push(new A.C(new A.O(r,24,q,l),k,a3))
t=A.Z(A.bo(!0,a3,s,a2.ok,a3,D.W,t,a3,D.B,!1),1)
s=A.ac(a9,D.aw,a6).w.ax?D.a_:D.hn
if(o){r=A.ah(D.f.j(0.15),1)
q=A.p(32)
l=A.a([],p)
if(!a2.gmm()){k=A.Z(a2.adw("grade","Fun\xe7\xf5es",a2.gb92()),1)
j=A.Z(a2.adw("alvo","Praticar",a2.gb9A()),1)
i=A.p(999)
h=$.cE()
D.c.v(l,A.a([k,j,A.Z(A.az(!1,i,!0,new A.aa(76,58,new A.aN(D.x,a3,D.Z,D.h,A.a([A.be(a3,new A.pA(new B.cIu(a2),A.r(a3,C.aQ8,D.h,a3,a3,new A.u(a3,a3,A.ah(D.y,4),a3,A.a([new A.bv(0,D.ap,D.o.j(0.45),D.il,20)],x.V),C.bXV,D.af),a3,72,a3,a3,a3,a3,a3,72),h,a3),a3,a3,a3,a3,-34,a3),C.drA],p),a3),a3),a3,!0,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a2.gbF0(),a3,a3,a3,a3,a3,a3,a3),1)],p))}l.push(A.Z(a2.adw("nota","Anota\xe7\xf5es",a2.gaAk()),1))
k=a2.at||J.cf(a2.Q)||a5.length!==0||a2.z.k(0,a2.gcC().a)
l.push(A.Z(a2.awC("pena","Grifar",a2.gaut(),k,J.aq(a2.Q)+a5.length),1))
q=new A.C(D.Dr,new A.bW(D.x,a3,1,new A.b4(D.Bz,A.r(a3,A.cg(!0,A.M(l,D.d8,a3,D.d,D.e,0,a3,a3),D.W,!1),D.h,a3,a3,new A.u(D.n5,a3,r,q,D.Qp,a3,D.k),a3,a3,C.f6s,a3,D.dQ,a3,a3,a3),a3),a3),a3)
r=q}else r=C.dO5
s=A.x(A.a([D.z,u,t,A.xd(D.b4,r,D.v,D.aA,s,a3)],p),D.j,a3,D.d,D.e,0,D.i)
r=D.o.j(0.45)
r=A.be(a3,A.by(a3,!0,a3,A.aX(!1,D.H,!0,a3,A.az(!1,a3,!0,C.dOu,D.b1,!0,a3,a3,a3,a3,C.f8Q,a3,a3,a3,a3,a3,a3,new B.cIv(a9),a3,a3,a3,a3,a3,a3,a3),D.h,D.o,8,a3,r,D.b1,a3,a3,D.S),!1,a3,a3,a3,!1,a3,!1,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,"Fechar artigo",a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,D.a6,a3),a3,a3,a3,16,24,a3)
u=o?104:20
u=A.be(u,new A.pA(new B.cIw(a2),a3,$.cE(),a3),a3,a3,0,0,a3,a3)
if(o)t=!a2.gmm()&&a2.p1>=0?188:108
else t=24
q=a2.fx?A.ac(a9,D.fo,a6).w.f.d:0
l=A.ac(a9,D.aw,a6).w.ax?D.a_:D.kp
if(a2.fx){a6=D.l.U(A.ac(a9,D.T,a6).w.a.a-32,280,420)
k=A.p(999)
j=A.ah(D.bT.j(0.55),1)
i=a2.fy
h=A.Z(A.cT(a3,D.t,!0,a3,!0,D.v,a3,A.cX(),i,a3,a3,a3,a3,a3,2,C.bxX,D.G,!0,a3,a3,!0,a3,!1,a2.go,D.aI,a3,a3,a3,C.f5l,a3,a3,a3,a3,a3,1,a3,a3,!1,"\u2022",a3,a2.gbfQ(),a3,new B.cIx(a2),a3,!1,a3,a3,!1,a3,!0,a3,D.ak,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,B_.Uf,!0,D.ag,a3,D.aP,a3,D.k_,a3,a3),1)
if(D.b.q(i.a.a).length===0)i=""
else{i=a2.k1.length
i=i===0?"0":""+(a2.k2+1)+"/"+i}i=A.d(i,C.f3S,a3,a3,a3,a3,B0.t8,a3,a3,a3)
g=a2.k1.length===0
f=A.b5(a3,a3,a3,a3,C.bsp,a3,C.fcy,g?a3:new B.cIy(a2),a3,a3,a3,"Ocorr\xeancia anterior",D.dJ)
a6=A.r(a3,A.M(A.a([C.btg,D.O,h,i,f,A.b5(a3,a3,a3,a3,T.a3_,a3,C.f3H,g?a3:new B.cIz(a2),a3,a3,a3,"Pr\xf3xima ocorr\xeancia",D.dJ),A.b5(a3,a3,a3,a3,D.OX,a3,C.f6F,a2.gbp7(),a3,a3,a3,"Fechar busca",D.dJ)],p),D.j,a3,D.d,D.e,0,a3,a3),D.h,a3,a3,new A.u(D.y,a3,j,k,Ak.Pw,a3,D.k),a3,a3,C.fcz,a3,C.b2D,a3,a3,a6)}else{a6=D.bT.j(0.55)
a6=A.by(a3,!0,a3,A.aX(!1,D.H,!0,a3,A.az(!1,a3,!0,C.dNW,D.b1,!0,a3,a3,a3,a3,C.f74,a3,a3,a3,a3,a3,a3,a2.gb8q(),a3,a3,a3,a3,a3,a3,a3),D.h,D.y,6,a3,a3,new A.hf(0,new A.as(a6,1,D.D,-1)),a3,a3,D.S),!1,a3,a3,a3,!1,a3,!1,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,"Buscar palavra neste artigo",a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,D.a6,a3)}l=A.a([new A.f6(a2.k4,new B.cIA(a2),a3,a3,x.eu),A.xd(D.aD,a6,D.v,D.aA,l,a3),D.X],p)
if(a2.fr){a6=A.p(18)
k=A.ah(D.f.j(0.12),1)
D.c.v(l,A.a([A.r(a3,A.x(A.a([A.b5(a3,a3,a3,a3,C.bux,a3,C.f6j,new B.cIp(a2),a3,a3,a3,"Aumentar fonte",a3),A.d(""+D.l.ab(a2.f+1)+"px",a3,a3,a3,a3,a3,As.fA,a3,a3,a3),A.b5(a3,a3,a3,a3,C.boR,a3,C.fbq,new B.cIq(a2),a3,a3,a3,"Diminuir fonte",a3)],p),D.j,a3,D.d,D.E,0,D.i),D.h,a3,a3,new A.u(D.y,a3,k,a6,Ak.Pw,a3,D.k),a3,a3,a3,a3,B1.N3,a3,a3,a3),D.X],p))}a6=D.o.j(0.5)
l.push(A.by(a3,!0,a3,A.aX(!1,D.H,!0,a3,A.az(!1,a3,!0,C.dO1,D.b1,!0,a3,a3,a3,a3,C.faZ,a3,a3,a3,a3,a3,a3,new B.cIr(a2),a3,a3,a3,a3,a3,a3,a3),D.h,D.o,8,a3,a6,D.b1,a3,a3,D.S),!1,a3,a3,a3,!1,a3,!1,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,"Aumentar a fonte do texto",a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,D.a6,a3))
l=A.a([v,s,r,u,A.be(t+q,A.x(l,D.d8,a3,D.d,D.E,0,D.i),a3,a3,a3,16,a3,a3)],p)
if(a2.at&&o){a6=A.p(22)
v=A.p(22)
u=A.ah(D.ai.j(0.55),1)
t=a2.ax
s=A.al(t?AH.oZ:D.nz,D.ai,a3,a3,a3,20)
if(a2.cy.length!==0)t="Entendi o trecho. Escolha a cor."
else if(t)t=a2.ay?"Ouvindo... fale o trecho e a cor.":"Toque no microfone e fale o trecho."
else t="Canetinha ativa: passe o dedo sobre o trecho. Toque num grifo para anotar. Feche para rolar."
t=A.a([A.M(A.a([s,D.O,A.Z(A.d(t,a3,a3,a3,a3,a3,D.lN,a3,a3,a3),1),A.b5(a3,a3,a3,a3,B3.OS,a3,a3,a2.gbpa(),a3,a3,a3,"Fechar grifo",a3)],p),D.j,a3,D.d,D.e,0,a3,a3)],p)
if(a2.ay)t.push(C.deB)
s=a2.cx
if(s.length!==0)t.push(new A.C(D.bO,A.d('"'+s+'"',a3,2,D.w,a3,a3,D.mN,a3,a3,a3),a3))
s=A.a([],p)
for(r=C.my.gbW(C.my),r=r.gS(r),q=x.O;r.t();){p=r.gC(r)
o=p.a
k=p.b.j(0.95)
j=a2.CW===o?D.f:D.f.j(0.35)
i=a2.CW===o
a1=new A.as(j,i?3:1,D.D,-1)
j=i?C.buS:a3
s.push(new A.C(D.cD,A.az(!1,a3,!0,A.r(a3,j,D.h,a3,a3,new A.u(k,a3,new A.bq(a1,a1,a1,a1),a3,a3,a3,D.af),a3,36,a3,a3,a3,a3,a3,36),D.b1,!0,a3,a3,a3,a3,new A.z("grifo-cor-"+o,q),a3,a3,a3,a3,a3,a3,new B.cIs(a2,p),a3,a3,a3,a3,a3,a3,a3),a3))}s.push(D.bE)
r=a2.ay
q=r?"Parar de ouvir":"Grifar por voz"
p=r?C.bmG:AH.oZ
s.push(A.b5(a3,a3,a3,a3,A.al(p,r?D.cu:D.ai,a3,a3,a3,a3),a3,a3,a2.gbbG(),a3,a3,a3,q,a3))
if(J.cf(a2.Q))s.push(A.b5(a3,a3,a3,a3,C.a3R,a3,a3,a2.gaut(),a3,a3,a3,"Apagar grifos",a3))
t.push(A.M(s,D.j,a3,D.d,D.e,0,a3,a3))
l.push(A.be(104,A.aX(!1,D.H,!0,a6,A.r(a3,A.x(t,D.n,a3,D.d,D.E,0,D.i),D.h,a3,a3,new A.u(a3,a3,u,v,a3,a3,D.k),a3,a3,a3,a3,D.a_Q,a3,a3,a3),D.h,D.y,12,a3,a3,a3,a3,a3,D.S),a3,a3,12,12,a3,a3))}return new A.bW(D.b4,a3,a3,A.aX(!1,D.H,!0,D.jD,new A.aa(a3,a7.a.b*0.9,new A.aN(D.U,a3,D.Z,D.h,l,a3),a3),D.a1,D.y,0,a3,a3,a3,a3,a3,D.S),a3)},
awC(d,e,f,g,h){var w,v,u=null,t=A.p(16),s=g?D.o:D.f.j(0.92),r=x.p
s=A.a([new B.a8l(d,28,s,u)],r)
if(h>0){w=A.p(999)
v=A.ah(D.y,2)
s.push(A.be(u,A.r(D.x,A.d(""+h,u,u,u,u,u,C.e0Z,u,u,u),D.h,u,C.aHy,new A.u(D.bs,u,v,w,u,u,D.k),u,u,C.f6R,u,X.a0C,u,u,u),u,u,u,-11,-7,u))}return A.az(!1,t,!0,new A.C(BT.ku,A.x(A.a([new A.aN(D.U,u,D.Z,D.h,s,u),D.ah,A.d(e,u,1,u,u,u,A.ae(u,u,g?D.o:D.f.j(0.86),u,u,u,u,u,u,u,u,11,u,u,D.p,u,1.1,!0,u,u,u,u,u,u,u,u),u,u,u)],r),D.j,u,D.d,D.E,0,D.i),u),u,!0,u,u,u,u,u,u,u,u,u,u,u,f,u,u,u,u,u,u,u)},
adw(d,e,f){return this.awC(d,e,f,!1,0)}}
B.QP.prototype={
K(){return new B.aU5()}}
B.aU5.prototype={
ga2h(){var w,v,u=this.a
if(u.c.e!=="CP")return null
for(w=0;w<7;++w){v=C.aej[w]
if(v.a===u.d.a)return v}return null},
Za(d,e,f){var w=null,v=x.p
return A.qj(new A.C(D.ac,A.x(A.a([A.M(A.a([A.al(f,D.o,w,w,w,22),D.O,A.Z(A.d(d,w,w,w,w,w,Ba.TQ,w,w,w),1)],v),D.j,w,D.d,D.e,0,w,w),D.X,E.jo(e,w,w,C.dU1,w)],v),D.n,w,D.d,D.e,0,D.i),w),w,w,w,w)},
A(d){var w,v,u,t,s,r,q=this,p=null,o=q.ga2h(),n=H.e_(d)?64:p,m=H.e_(d)?A.fd(p,new B.cNZ(d)):p,l=q.a
l=A.eU(p,p,p,p,p,p,p,m,n,p,A.d(l.c.a+" \xb7 "+l.d.a,p,p,p,p,p,p,p,p,p),p)
n=A.a([A.dY(q.a.c.y,-0.15),A.dY(q.a.c.y,-0.62)],x.W)
m=A.d(q.a.d.a,p,p,p,p,p,A.ae(p,p,D.f.j(0.85),p,p,p,p,p,p,p,p,p,p,p,D.Y,p,p,!0,p,1,p,p,p,p,p,p),p,p,p)
w=q.a
v=w.d.b
u=x.p
v=A.a([m,D.M,A.d(v.length===0?w.c.a:v,p,p,p,p,p,AS.auY,p,p,p),D.M,A.d("Aula do artigo, um exemplo s\xf3 e artigo na \xedntegra.",p,p,p,p,p,A.ae(p,p,D.f.j(0.9),p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],u)
m=o==null
if(!m)D.c.v(v,A.a([D.bK,V.d_(Ai.jk,p,C.ebA,new B.cO_(q,d,o),A.bN(D.f,p,p,p,p,D.o,p,p,p,p,p,p,p,p))],u))
n=A.r(p,A.x(v,D.n,p,D.d,D.e,0,D.i),D.h,p,p,new A.u(p,p,p,D.f3,p,new A.aY(D.aN,D.b2,D.Q,n,p,p),D.k),p,p,p,p,C.b3z,p,p,1/0)
w=m?p:o.d
w=q.Za("O que este artigo quer dizer?",w==null?"Leia o texto da lei e veja, em linguagem simples, o que ele manda, pro\xedbe ou permite.":w,D.uQ)
v=q.Za("Artigo na \xedntegra",q.a.d.c,D.aK)
m=m?p:o.e
m=q.Za("Explicando para leigo",m==null?"A regra est\xe1 no texto acima. Guarde quem \xe9 atingido, qual conduta importa e qual consequ\xeancia a lei prev\xea.":m,D.kA)
t=q.a
s=t.d
t=t.c
r=s.b
if(r.length===0)r=s.c
return A.bx(l,p,A.bo(!0,p,A.a([n,new A.C(Cr.hq,A.x(A.a([w,D.a7,v,D.a7,m,D.a7,q.Za("Recapitulando",s.a+" do "+t.a+": "+r+". Volte ao texto sempre que bater a d\xfavida.",D.cX)],u),D.j,p,D.d,D.e,0,D.i),p)],u),p,p,D.W,D.fX,p,D.B,!1),p,p,p)}}
B.aow.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.W(0,w.gcU())
w.au$=null
w.a5()},
bg(){this.bV()
this.bT()
this.cV()}}
B.awf.prototype={
A(d){var w=this.c
return new Ae.a7V(w.a,w.b,w.c,"","Equa\xe7\xe3o do Artigo",C.fdu)}}
B.mG.prototype={
gfo(){var w,v,u,t=this.e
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
B.Q8.prototype={}
B.aek.prototype={
n(d){return y.l},
$ibw:1}
B.Ro.prototype={
K(){return new B.aUZ()}}
B.aUZ.prototype={
gbSj(){var w,v=B.aqd(this.a.f)
if(v.length!==0)return v
w=B.aqd(this.a.r)
return w.length!==0?w:"Tema deste artigo"},
a2(){this.a7()
this.bSi()
var w=this.a
AI.zt("videoaula_artigo",w.d+":"+w.e,0)},
De(d){return this.bhc(d)},
bSi(){return this.De(!1)},
bhc(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g
var $async$De=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:h=++r.r
r.l(new B.dst(r))
t=4
n=r.a
m=n.c
l=n.d
k=n.e
j=n.f
j=B.Mr(n.r,d,m,k,l,n.w,j)
w=7
return A.b(j,$async$De)
case 7:q=f
if(r.c==null||!J.B(h,r.r)){w=1
break}r.l(new B.dsu(r,q))
t=2
w=6
break
case 4:t=3
g=s.pop()
p=A.a0(g)
o=A.ak(g)
if(r.c==null||!J.B(h,r.r)){w=1
break}r.l(new B.dsv(r,p))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$De,v)},
bd8(d){var w,v
AI.zt("videoaula_artigo_assistir",d.a,0)
w=this.c
w.toString
v=A.bi(new B.dsq(d),null,x.H)
A.ad(w,!1).ai(v)},
aN2(d,e){var w=null,v=A.p(999),u=A.ah(AO.ew,1)
return A.r(w,A.M(A.a([A.al(d,D.bT,w,w,w,16),D.aS,A.d(e,w,w,w,w,w,BL.IR,w,w,w)],x.p),D.j,w,D.d,D.E,0,w,w),D.h,w,w,new A.u(D.y,w,u,v,w,w,D.k),w,w,w,w,Ca.Mx,w,w,w)},
bgU(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=A.a([],x.s),l=d.c
if(l.length!==0)m.push(l)
if(d.gfo().length!==0)m.push(d.gfo())
l=d.f
if(l!=null)m.push(""+A.cH(l))
w=D.c.a3(m," \xb7 ")
m=""+(e+1)
l=d.b
v=A.p(20)
u=d.a
t=A.p(20)
s=A.ah(AO.ew,1)
r=d.d
r=r.length!==0?r:"https://i.ytimg.com/vi/"+u+"/hqdefault.jpg"
r=A.hG(r,D.x,720,new B.dsr(),D.aV,!1,n,n,n,n,n,D.ci,n)
q=A.aR(A.r(n,C.btB,D.h,n,n,D.hI,n,58,n,n,n,n,n,58),n,n,n)
p=A.p(999)
o=x.p
p=A.a([r,C.aWU,q,A.be(n,A.r(n,A.d("Op\xe7\xe3o "+m,n,n,n,n,n,As.fA,n,n,n),D.h,n,n,new A.u(C.aRP,n,n,p,n,n,D.k),n,n,n,n,C.N7,n,n,n),n,n,12,n,12,n)],o)
q=A.a([A.d(l,n,3,D.w,n,n,C.avW,n,n,n)],o)
if(w.length!==0)D.c.v(q,A.a([D.eq,A.d(w,n,2,D.w,n,n,C.e4n,n,n,n)],o))
q.push(D.a7)
q.push(C.dHz)
return A.by(n,!0,n,A.aX(!1,D.H,!0,v,A.az(!1,n,!0,A.r(n,A.x(A.a([new Ah.j_(1.7777777777777777,new A.aN(D.U,n,D.bZ,D.v,p,n),n),new A.C(BX.qI,A.x(q,D.n,n,D.d,D.e,0,D.i),n)],o),D.n,n,D.d,D.e,0,D.i),D.h,n,n,new A.u(n,n,s,t,n,n,D.k),n,n,n,n,n,n,n,n),n,!0,n,n,n,n,new A.z("videoaula-artigo-"+u,x.O),n,n,n,n,n,n,new B.dss(this,d),n,n,n,n,n,n,n),D.a1,D.y,0,n,n,n,n,n,D.S),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,n,n,"Assistir videoaula "+m+": "+l,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,D.a6,n)},
bo9(){var w=null
return new A.C(C.b29,A.x(A.a([C.bqq,D.J,A.d(this.e instanceof B.aek?y.l:"N\xe3o consegui buscar as videoaulas agora. Confira a conex\xe3o e tente de novo.",w,w,w,w,w,C.dX0,D.I,w,w),D.bK,V.d_(Aw.iM,C.f9j,D.cP,new B.dsw(this),A.bN(D.o,w,w,w,w,D.f,w,w,C.b4m,w,w,w,w,w))],x.p),D.j,w,D.d,D.e,0,D.i),w)},
A(d){var w,v,u,t,s=this,r=null,q=s.d,p=H.e_(d)?64:r,o=H.e_(d)?A.fd(r,new B.dsx(d)):r,n=x.p
p=A.eU(A.a([A.b5(r,r,r,r,Aw.iM,r,r,s.f?r:new B.dsy(s),r,r,r,"Atualizar videoaulas",r)],n),D.L,r,r,0,D.f,r,o,p,r,C.ehL,r)
o=s.a
o=A.a([A.d(o.e+" \xb7 "+o.c,r,r,r,r,r,C.e2b,r,r,r),D.ah,A.d(s.gbSj(),r,r,r,r,r,C.dXg,r,r,r),D.M,C.ehJ],n)
w=q!=null
if(w){v=q.c==="youtube_api"
u=v?C.Ou:C.bof
u=A.a([D.a7,A.cv(D.az,A.a([s.aN2(u,v?"Busca no YouTube":"Cat\xe1logo de Videoaulas"),s.aN2(C.bma,""+q.a.length+" op\xe7\xf5es")],n),D.aM,r,8,8)],n)
v=q.d
if(v.length!==0)D.c.v(u,A.a([D.X,A.d(v,r,r,r,r,r,Bo.awG,r,r,r)],n))
D.c.v(o,u)}o=A.a([A.x(o,D.n,r,D.d,D.e,0,D.i),D.d1],n)
if(s.f)o.push(C.deh)
else if(s.e!=null)o.push(s.bo9())
else if(w)for(w=q.a,t=0;t<w.length;++t){v=A.a([s.bgU(w[t],t)],n)
if(t<w.length-1)v.push(D.J)
D.c.v(o,v)}return A.bx(p,D.L,A.cg(!0,A.aR(new A.b4(D.j4,Be.PW(A.bo(!0,r,o,r,r,C.b3e,D.fX,r,D.B,!1),D.o,new B.dsz(s)),r),r,r,r),D.W,!1),r,r,C.f6y)}}
B.Bu.prototype={
K(){return new B.alK(this.$ti.i("alK<Bu.T,Bu.S>"))}}
B.alK.prototype={
a2(){var w,v=this
v.a7()
w=v.a
w.toString
w=A.dZA(w.$ti.c)
v.e=w
v.NA()},
b2(d){var w,v=this
v.be(d)
if(d.c!==v.a.c){if(v.d!=null){v.aw1()
v.a.toString
w=v.e
w===$&&A.f()
v.e=new A.fG(D.LS,w.b,w.c,w.d,w.$ti)}v.NA()}},
A(d){var w,v=this.a
v.toString
w=this.e
w===$&&A.f()
return v.ty(d,w)},
p(){this.aw1()
this.a5()},
NA(){var w,v=this
v.d=v.a.c.hb(new B.cDL(v),new B.cDM(v),new B.cDN(v))
v.a.toString
w=v.e
w===$&&A.f()
v.e=new A.fG(D.ug,w.b,w.c,w.d,w.$ti)},
aw1(){var w=this.d
if(w!=null){w.T(0)
this.d=null}}}
B.ad2.prototype={
ty(d,e){return this.e.$2(d,e)}}
B.ch4.prototype={
gCd(){var w,v=this,u=v.go
if(u===$){w=A.aA(v.fr)
v.go!==$&&A.ba()
u=v.go=w.ax}return u},
ghS(){var w,v,u,t=this,s=t.id
if(s===$){w=A.aA(t.fr)
t.id!==$&&A.ba()
s=t.id=w.ok}w=s.as
if(w==null)w=null
else{v=t.gCd()
u=v.rx
v=u==null?v.k3:u
v=w.ck(v)
w=v}return w},
gdh(d){return new A.bS(new B.ch5(this),x.hR)},
gc5(d){return D.K},
gcf(){return D.K},
gvZ(){var w=this.gCd(),v=w.rx
w=v==null?w.k3:v
return w},
gw5(){var w=this.gCd(),v=w.rx
w=v==null?w.k3:v
return w},
geQ(){var w=this.gCd(),v=w.to
if(v==null){v=w.I
w=v==null?w.k3:v}else w=v
w=new A.as(w,1,D.D,-1)
return w},
gig(){var w=null,v=this.gCd(),u=v.rx
v=u==null?v.k3:u
return new A.hY(18,w,w,w,w,v,w,w,w)},
gcD(d){return D.dQ},
gws(){var w=this.ghS(),v=w==null?null:w.r
if(v==null)v=14
w=A.cA(this.fr,D.bv)
w=w==null?null:w.gc_()
w=A.vH(D.fc,D.cD,A.aB((w==null?D.aT:w).aW(0,v)/14-1,0,1))
w.toString
return w}}
B.axq.prototype={
A(d){var w=null
A.aA(d)
A.aA(d)
return Bd.aAO(!1,w,D.b1,w,w,w,w,D.h,w,new B.ch4(d,!0,!1,w,w,w,w,w,w,w,w,w,!0,w,w,w,w,D.f0,w,w,w,0,w,w,w,w),w,Ch.a3h,w,w,w,w,w,w,!0,this.d,w,w,w,w,this.z,w,w,w,w,!1,w,w,w,w,w,w,w,!0,w,w)}}
B.E0.prototype={
u(d,e){if(e==null)return!1
return e instanceof B.E0&&this.a===e.a&&A.fq(this.b,e.b)},
gG(d){return A.aP(this.a,C.bZ4.j4(0,this.b),D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
n(d){return"PdfDocumentRefKey("+this.a+")"}}
B.qL.prototype={
F2(){return $.dOy().bm(0,this,new B.btr(this))}}
B.azM.prototype={
u2(d){var w=0,v=A.l(x.x),u,t=this
var $async$u2=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=3
return A.b(B.a3F(),$async$u2)
case 3:w=4
return A.b($.b04().Lb(t.c,!0,t.r,t.d,t.f,d,t.x,t.y,!1),$async$u2)
case 4:u=f
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$u2,v)}}
B.azL.prototype={
u2(d){var w=0,v=A.l(x.x),u,t=this
var $async$u2=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=3
return A.b(B.a3F(),$async$u2)
case 3:w=4
return A.b($.b04().aUe(t.c,!0,t.d,!0),$async$u2)
case 4:u=f
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$u2,v)}}
B.IV.prototype={
a8j(d,e){return this.c48(0,e)},
m_(d){return this.a8j(0,!1)},
c48(d,e){var w=0,v=A.l(x.ld),u,t=this,s,r
var $async$a8j=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:if(!e)s=t.c!=null||t.d!=null
else s=!1
if(s){u=null
w=1
break}r=new A.yr()
$.zC()
r.jY(0)
w=3
return A.b(B.aEh(t,new B.bto(t,e,r),x.ld),$async$a8j)
case 3:u=g
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$a8j,v)},
af(d,e){this.b.E(0,e)
return new B.btm(this,e)},
W(d,e){this.b.H(0,e)
this.Ry()},
Ry(){var w,v,u=this
if(u.b.a===0&&u.x===0){w=$.dOy()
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
Wo(d,e,f,g){return this.cbr(d,e,!0,g,g.i("0?"))},
cbr(d,e,f,g,h){var w=0,v=A.l(h),u,t=2,s=[],r=[],q=this,p
var $async$Wo=A.h(function(i,j){if(i===1){s.push(j)
w=t}for(;;)switch(w){case 0:t=3;++q.x
p=A.a([q.m_(0)],x.en)
w=6
return A.b(A.dQU(p,x.z),$async$Wo)
case 6:p=q.c
w=p!=null?7:9
break
case 7:p=d.$1(p)
w=10
return A.b(g.i("a9<0>").b(p)?p:A.dc(p,g),$async$Wo)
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
q.Ry()
w=r.pop()
break
case 5:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Wo,v)},
aZX(d){var w=this,v=w.c
if(d===v)return!1
w.c=d
if(v!=null)v.p()
w.e=w.d=null;++w.f
w.an()
return!0}}
B.IW.prototype={
u(d,e){var w,v=this
if(e==null)return!1
if(v===e)return!0
w=!1
if(e instanceof B.IW)if(e.a===v.a)if(e.b===v.b)w=e.c.a===v.c.a
return w},
amp(d){return new B.IW(this.a,this.b,d)},
gG(d){return D.m.gG(this.a)^D.m.gG(this.b)^D.m.gG(this.c.a)}}
B.ctc.prototype={}
B.bue.prototype={
Et(){var w=0,v=A.l(x.H),u,t=this
var $async$Et=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:if(t.a){w=1
break}w=3
return A.b(B.aEh(t,new B.buh(t),x.P),$async$Et)
case 3:case 1:return A.j(u,v)}})
return A.k($async$Et,v)},
aUe(d,e,f,g){return this.Cs(new B.bui(d,g),!0,null,f,"file%"+d,g)},
Lb(d,e,f,g,h,i,j,k,l){return this.c6H(d,!0,f,g,h,i,j,k,!1)},
c6H(d,e,f,g,h,i,j,k,a0){var w=0,v=A.l(x.x),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$Lb=A.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:m={}
m.a=null
q=new B.buj(m)
t=4
w=i!=null?7:8
break
case 7:w=9
return A.b(r.Et(),$async$Lb)
case 9:p=A.dzA(new B.buk(i))
o=b.G
m.a=new B.ctc(o.PdfiumWasmCommunicator.registerCallback(p),o.PdfiumWasmCommunicator)
case 8:w=10
return A.b(r.Cs(new B.bul(m,d,k,h,f,!1),!0,q,g,"uri%"+d.n(0),k),$async$Lb)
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
return A.k($async$Lb,v)},
Cs(d,e,f,g,h,i){return this.bEU(d,!0,f,g,h,i)},
bEU(d,e,f,g,h,i){var w=0,v=A.l(x.x),u,t=this,s,r,q,p,o,n,m,l
var $async$Cs=A.h(function(j,k){if(j===1)return A.i(k,v)
for(;;)switch(w){case 0:w=3
return A.b(t.Et(),$async$Cs)
case 3:s=x.aq,r=0
case 4:w=r===0?7:9
break
case 7:q=null
w=8
break
case 9:p=new A.aT($.b9,s)
p.a=8
w=10
return A.b(p,$async$Cs)
case 10:q=k
if(q==null)throw A.y(C.aMA)
case 8:w=11
return A.b(d.$1(q),$async$Cs)
case 11:o=k
p=J.P(o)
n=A.c7(p.h(o,"errorCode"))
m=n==null?null:D.l.a8(n)
if(m!=null){if(m===4){w=5
break}throw A.y(A.aS("Failed to open document: "+A.n(p.h(o,"errorCodeStr"))+" ("+A.n(m)+")"))}s=A.CZ(null,null,x.bU)
n=new B.aOt(o,f,s,B.eAy(o))
n.Q=B.dTf(n,x.j.a(p.h(o,"pages")))
n.Wi(p.h(o,"missingFonts"))
if(!i)if(!n.d&&!n.f){n.f=!0
p=new B.Pr()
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
return A.k($async$Cs,v)}}
B.aOt.prototype={
gSA(){var w="docHandle",v="documentId",u=A.H(x.N,x.z),t=this.b,s=J.P(t)
u.m(0,w,s.h(t,w))
if(s.h(t,v)!=null)u.m(0,v,s.h(t,v))
return u},
RK(d,e,f){return this.bL9(d,e,f,f.i("0?"))},
a3b(d,e){return this.RK(d,null,e)},
bL9(d,e,f,g){var w=0,v=A.l(g),u,t=2,s=[],r=this,q,p,o
var $async$RK=A.h(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:if(r.d){u=null
w=1
break}t=4
w=7
return A.b(d.$0(),$async$RK)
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
return A.k($async$RK,v)},
p(){var w=this.e
return w==null?this.e=this.a28():w},
a28(){var w=0,v=A.l(x.H),u=1,t=[],s=[],r=this,q
var $async$a28=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:r.d=!0
r.y.aI(0)
u=2
w=5
return A.b(B.zi("closeDocument",r.b),$async$a28)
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
return A.k($async$a28,v)},
a8l(){var w=0,v=A.l(x.fA),u,t=this,s,r
var $async$a8l=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=3
return A.b(t.a3b(new B.cqz(t),x.Y),$async$a8l)
case 3:r=e
if(r==null){u=A.a([],x.hs)
w=1
break}s=J.bB(x.j.a(J.w(r,"outline")),new B.cqA(),x.eZ)
s=A.G(s,s.$ti.i("at.E"))
u=s
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$a8l,v)},
a8m(d,e,f){return this.c4g(d,e,f)},
c4f(d,e,f){return this.a8m(d,e,f,x.z)},
c4g(d,e,f){var w=0,v=A.l(x.H),u,t=this
var $async$a8m=A.h(function(g,h){if(g===1)return A.i(h,v)
for(;;)switch(w){case 0:if(t.d){w=1
break}w=3
return A.b(B.aEh(t,new B.cqE(t,f,D.hm,e,d),x.P),$async$a8m)
case 3:case 1:return A.j(u,v)}})
return A.k($async$a8m,v)},
a2L(d,e){return this.bJf(d,e)},
bJf(d,e){var w=0,v=A.l(x.H),u,t=this,s
var $async$a2L=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:if(t.d){w=1
break}if(d==null)s=null
else s=J.xL(d.slice(0),A.a2(d).c)
w=3
return A.b(B.aEh(t,new B.cqw(t,e,s),x.P),$async$a2L)
case 3:case 1:return A.j(u,v)}})
return A.k($async$a2L,v)},
aJN(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.Q
g===$&&A.f()
w=g.length
v=A.a([],x.G)
u=A.H(x.S,x.ni)
t=A.G6(new B.cqx(h))
for(g=d.length,s=!e,r=x.oh,q=0;q<d.length;d.length===g||(0,A.I)(d),++q){p=d[q]
o=v.length
n=h.Q
if(o<n.length)if(p===n[o]){v.push(p)
continue}if(B.btI(p,r)==null)throw A.y(A.d1("Unsupported PdfPage instances found at ["+o+"]","newPages"))
m=o+1
l=B.etr(p,m)
v.push(l)
k=J.w(t.hy(),p)
if(k==null)k=-1
if(k!==-1)u.m(0,m,new B.aal(l,k+1))
else{o=!0
if(s){n=h.Q
if(m<=n.length){j=B.btI(n[m-1],r)
i=B.btI(l,r)
o=!(j!=null&&i!=null&&j.a===i.a&&j.c===i.c)}}u.m(0,m,new B.Y3(l,o))}}h.Q=A.fH(v,x.jy)
if(u.a!==0||v.length!==w){h.f=!1
if(!h.d)h.y.E(0,new B.wa(h,u))}},
Wi(d){var w,v,u,t,s,r,q,p,o
if(this.d||d==null||J.bD(d))return
w=A.a([],x.nS)
for(v=J.dj(d),v=v.gS(v),u=x.Y;v.t();){t=u.a(v.gC(v).b)
s=J.P(t)
r=A.bf(s.h(t,"face"))
q=D.l.a8(A.hI(s.h(t,"weight")))
p=A.kl(s.h(t,"italic"))
o=D.l.a8(A.hI(s.h(t,"charset")))
o=$.eh9().h(0,o)
o.toString
w.push(new B.azO(r,q,p,o,D.l.a8(A.hI(s.h(t,"pitchFamily")))))}this.y.E(0,new B.azK(w))}}
B.aOv.prototype={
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
B.LR.prototype={
a61(){return new B.aOv(A.au(x.S))},
KZ(){var w=0,v=A.l(x.cq),u,t=this,s,r,q,p,o
var $async$KZ=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:o=t.a
if(o.d||!t.r){u=null
w=1
break}w=3
return A.b(o.a3b(new B.cqV(t),x.Y),$async$KZ)
case 3:s=e
if(s==null){u=null
w=1
break}r=J.P(s)
q=J.bB(x.j.a(r.h(s,"charRects")),new B.cqW(t),x.jP)
p=A.G(q,q.$ti.i("at.E"))
o.Wi(r.h(s,"missingFonts"))
u=new B.Pt(A.bf(r.h(s,"fullText")),p)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$KZ,v)},
Lw(d,e,f,g,h,i,j,k,l,m,n,o){return this.c9C(d,e,f,g,h,i,j,k,l,m,n,o)},
c9C(a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6){var w=0,v=A.l(x.ds),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$Lw=A.h(function(b8,b9){if(b8===1){s.push(b9)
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
if((a8&65536)!==0&&!o){e=$.b9.h(0,C.f2E)
a0=e==null?$.eh8():e}else a0=null
n=a0
if(a6==null){e=n
e=e==null?null:(e.cb_(255,255,255)|4278190080)>>>0
a1=e}else a1=a6
if(a1==null)a1=o?4278190080:4294967295
m=a1
a2=J.B($.b9.h(0,C.dQd),!0)
if(b2==null)a4.e=a2?C.H6:C.RF
l=b.G.PdfiumWasmCommunicator.allocateRenderId()
e=p
if(e!=null)e.b.E(0,l)
t=3
w=6
return A.b(f.RK(new B.cqX(a4,q,l,b5,b6,o,m,n,a8,b3,a5),new B.cqY(),x.kg),$async$Lw)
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
if(!J.B(J.w(j,"cancelled"),!0))if(!f.d){e=p
e=e==null?null:e.a
e=e===!0}if(e){a4=i
if(a4!=null)a4.close()
u=null
r=[1]
w=4
break}try{f.Wi(J.w(j,"missingFonts"))
g=x.go.a(J.w(j,"imageData"))
if(g==null){if(i==null){a4=A.aS("The PDFium worker returned no rendered image.")
throw A.y(a4)}f=a4.a
a4=a4.b
e=i
u=new B.aaj(f,a4,null,e)
r=[1]
w=4
break}f=a4.a
a4=a4.b
e=J.nz(g,0,null)
d=i
u=new B.aaj(f,a4,e,d)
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
return A.k($async$Lw,v)},
ga6v(d){return this.a},
gbY(){return this.c},
gde(d){return this.d},
gbd(d){return this.e},
gm4(){return this.f},
giS(){return this.r}}
B.aaj.prototype={}
B.aXc.prototype={}
B.a8B.prototype={
K(){var w=null,v=x.C
return new B.WY(new A.c8(w,v),new A.c8(w,v),w,w)}}
B.WY.prototype={
geS(){var w=this.e
if(w===$){w=this.a.fr
this.e=w}return w},
gPY(){var w,v=$.aJ.aR$.x.h(0,this.f).gav()
v.toString
w=x.r.a(v).gM(0)
return this.a.f.zM(new A.ag(0,0,0+w.a,0+w.b))},
gQ0(){var w=$.aJ.aR$.x.h(0,this.r).gav()
w.toString
w=x.r.a(w).gM(0)
return new A.ag(0,0,0+w.a,0+w.b)},
HR(a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this
if(a4.u(0,D.N)||!isFinite(a4.a)||!isFinite(a4.b)){w=new A.cY(new Float64Array(16))
w.bR(a3)
return w}w=a2.as
if(w!=null&&a2.cx===C.wQ){switch(a2.a.e.a){case 0:w=B.dTV(a4,D.F)
break
case 1:w=B.dTV(a4,D.B)
break
case 2:w=B.dTV(a4,w)
break
case 3:w=a4
break
default:w=null}v=w}else v=a4
u=new A.cY(new Float64Array(16))
u.bR(a3)
u.dR(v.a,v.b,0,1)
t=B.ebk(u,a2.gQ0())
if(a2.gPY().ga81(0))return u
a2.a.toString
w=a2.gPY()
s=a2.CW
r=A.iM()
q=w.c
p=w.a
o=q-p
n=w.d
w=w.b
m=n-w
r.dR(o/2,m/2,0,1)
r.Ah(s)
r.dR(-o/2,-m/2,0,1)
s=new A.dG(new Float64Array(3))
s.ef(p,w,0)
s=r.kQ(s)
o=new A.dG(new Float64Array(3))
o.ef(q,w,0)
o=r.kQ(o)
w=new A.dG(new Float64Array(3))
w.ef(q,n,0)
w=r.kQ(w)
q=new A.dG(new Float64Array(3))
q.ef(p,n,0)
q=r.kQ(q)
p=new Float64Array(3)
new A.dG(p).bR(s)
s=new Float64Array(3)
new A.dG(s).bR(o)
o=new Float64Array(3)
new A.dG(o).bR(w)
w=new Float64Array(3)
new A.dG(w).bR(q)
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
w=new A.dG(new Float64Array(3))
w.ef(k,j,0)
s=new A.dG(new Float64Array(3))
s.ef(i,j,0)
q=new A.dG(new Float64Array(3))
q.ef(i,h,0)
p=new A.dG(new Float64Array(3))
p.ef(k,h,0)
o=new A.dG(new Float64Array(3))
o.bR(w)
w=new A.dG(new Float64Array(3))
w.bR(s)
s=new A.dG(new Float64Array(3))
s.bR(q)
q=new A.dG(new Float64Array(3))
q.bR(p)
g=new Ab.PR(o,w,s,q)
f=B.e9w(g,t)
if(f.u(0,D.N))return u
e=B.e9K(u)
d=a3.nH()
w=e.a-f.a*d
s=e.b-f.b*d
a0=new A.cY(new Float64Array(16))
a0.bR(a3)
q=new A.dG(new Float64Array(3))
q.ef(w,s,0)
a0.Mz(q)
a1=B.e9w(g,B.ebk(a0,a2.gQ0()))
if(a1.u(0,D.N))return a0
q=a1.a===0
if(!q&&a1.b!==0){w=new A.cY(new Float64Array(16))
w.bR(a3)
return w}w=q?w:0
s=a1.b===0?s:0
q=new A.cY(new Float64Array(16))
q.bR(a3)
p=new A.dG(new Float64Array(3))
p.ef(w,s,0)
q.Mz(p)
return q},
mn(d){var w,v,u
try{w=this.geS().a.a6i()
if(J.B(w,0)||!isFinite(w))return d
v=this.geS().mO(d)
return v}catch(u){if(A.a0(u) instanceof A.nF)return d
else throw u}},
agT(d,e){var w,v,u,t,s,r,q,p,o=this
if(e===1){w=new A.cY(new Float64Array(16))
w.bR(d)
return w}if(e<=0||!isFinite(e)){w=new A.cY(new Float64Array(16))
w.bR(d)
return w}o.a.toString
v=o.geS().a.nH()
if(v<=0||!isFinite(v)){w=new A.cY(new Float64Array(16))
w.bR(d)
return w}w=o.gPY()
u=w.c-w.a
w=o.gPY()
t=w.d-w.b
if(u>0&&t>0){w=o.gQ0()
s=o.gQ0()
r=Math.max((w.c-w.a)/u,(s.d-s.b)/t)}else r=0
q=Math.max(v*e,r)
w=o.a
p=A.aB(q,w.CW,w.ch)/v
if(p<=0||!isFinite(p)){w=new A.cY(new Float64Array(16))
w.bR(d)
return w}w=new A.cY(new Float64Array(16))
w.bR(d)
w.mV(p,p,p,1)
return w},
bya(d,e,f){var w,v,u,t
if(e===0||!isFinite(e)){w=new A.cY(new Float64Array(16))
w.bR(d)
return w}v=this.mn(f)
w=new A.cY(new Float64Array(16))
w.bR(d)
u=v.a
t=v.b
w.dR(u,t,0,1)
w.Ah(-e)
w.dR(-u,-t,0,1)
return w},
a10(d){var w
A:{w=!0
if(C.azm===d){w=!1
break A}if(C.Ba===d){this.a.toString
break A}if(C.wQ===d||d==null){this.a.toString
break A}w=null}return w},
aDQ(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return C.Ba
else return C.wQ},
bye(d){var w,v,u,t,s=this
s.a.dx.$1(d)
w=s.z
w===$&&A.f()
v=w.r
if(v!=null&&v.a!=null){w.aX(0)
w=s.z
w.sB(0,w.a)
w=s.w
if(w!=null)w.a.W(0,s.gPZ())
s.w=null}w=s.Q
w===$&&A.f()
v=w.r
if(v!=null&&v.a!=null){w.aX(0)
w=s.Q
w.sB(0,w.a)
w=s.x
if(w!=null)w.a.W(0,s.gQ_())
s.x=null}s.as=s.cx=null
u=s.geS().a.nH()
s.ay=u>0&&isFinite(u)?u:1
s.fr=1
w=d.b
s.at=s.mn(w)
v=s.geS().a
t=new A.cY(new Float64Array(16))
t.bR(v)
s.ax=t
s.dy=w
s.ch=s.CW},
byg(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=a0.d,d=isFinite(e)
if(!d||e<=0)return
f.bIw()
w=f.geS().a.nH()
v=f.y=a0.c
u=f.mn(v)
t=f.cx
if(t===C.wQ)t=f.cx=f.aDQ(a0)
else if(t==null){t=f.aDQ(a0)
f.cx=t}if(!f.a10(t)){f.a.dy.$1(a0)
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
if(m>0&&isFinite(m)&&m!==1)f.geS().sB(0,f.agT(f.geS().a,m))
l=f.mn(v)
k=f.at
if(k==null)k=l
f.geS().sB(0,f.HR(f.geS().a,l.al(0,k)))
j=f.mn(v)
d=f.at
if(d==null||!new A.v(B.Dk(d.a),B.Dk(d.b)).u(0,new A.v(B.Dk(j.a),B.Dk(j.b))))f.at=j
break
case 2:d=a0.r
if(d===0||!isFinite(d)){f.a.dy.$1(a0)
return}t=f.ch
i=(t==null?0:t)+d
f.geS().sB(0,f.bya(f.geS().a,f.CW-i,v))
f.CW=i
break
case 0:h=f.at
if(h==null)h=u
if(e!==1){f.a.dy.$1(a0)
return}if(f.as==null)f.as=B.eFU(h,u)
g=u.al(0,h)
f.geS().sB(0,f.HR(f.geS().a,g))
f.at=f.mn(v)
break}d=f.geS().a
v=new A.cY(new Float64Array(16))
v.bR(d)
f.ax=v
f.a.dy.$1(a0)},
bIw(){var w,v,u=this,t=u.at,s=u.ax
if(t==null||s==null||s.u(0,u.geS().a))return
u.at=u.mn(A.dS(s,t))
w=u.geS().a
v=new A.cY(new Float64Array(16))
v.bR(w)
u.ax=v},
byc(d){var w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.db.$1(d)
l.ax=l.at=l.ch=null
w=l.w
if(w!=null)w.a.W(0,l.gPZ())
w=l.x
if(w!=null)w.a.W(0,l.gQ_())
w=l.z
w===$&&A.f()
w.sB(0,w.a)
w=l.Q
w===$&&A.f()
w.sB(0,w.a)
w=l.cx
if(!l.a10(w)){l.as=null
return}switch(w){case C.wQ:l.a.toString
w=d.a.a
if(w.gdX()<50){l.as=null
return}v=l.geS().a.AH().a
u=v[0]
v=v[1]
t=A.WE(l.a.cy,u,w.a,0)
s=A.WE(l.a.cy,v,w.b,0)
r=B.e9I(w.gdX(),l.a.cy,0.5)
w=t.gzF()
q=s.gzF()
p=x.e
o=A.dm(D.n1,l.z,null)
l.w=new A.b1(o,new A.aZ(new A.v(u,v),new A.v(w,q),p),p.i("b1<bu.T>"))
l.z.e=A.cy(0,0,D.l.ab(r*1000),0,0)
o.af(0,l.gPZ())
l.z.ci(0)
break
case C.Ba:l.a.toString
w=d.b
v=Math.abs(w)
if(v<0.1){l.as=null
return}n=l.geS().a.nH()
m=A.WE(l.a.cy*200,n,w/10,0)
r=B.e9I(v,l.a.cy,0.1)
w=m.jb(0,r)
v=l.a
u=v.cx
q=v.CW
w=B.er7(u,v.ch,q,w,n)
q=x._
v=A.dm(D.n1,l.Q,null)
l.x=new A.b1(v,new A.aZ(n,w,q),q.i("b1<bu.T>"))
l.Q.e=A.cy(0,0,D.l.ab(r*1000),0,0)
v.af(0,l.gQ_())
l.Q.ci(0)
break
case C.azm:case null:case void 0:break}},
bDW(d){if(x.mI.b(d)){if(this.bxq(d))return
$.n1.cu$.apX(0,d,this.gbyh())}else this.aDR(d)},
bxq(d){var w=d.gdz(d)===D.fS
if(w)this.a.toString
if(w)return!1
w=this.a
if(w.fx!=null){w=w.fy.$1(d)
return w==null?!1:w}return d.giX().b===0},
aDR(d){var w,v,u,t,s,r,q,p=this,o=null,n=d.geG(),m=d.gbk(d),l=null
if(x.mI.b(d)){u=d.gdz(d)===D.fS
if(u)p.a.toString
if(u){u=p.a.w.$1(d)
if(J.B(u,!0))return
u=p.a.dx
t=m
s=n
u.$1(new A.yk(t,s==null?t:s,0,o))
u=J.b0j(m,d.giX())
t=d.giX()
r=A.J0(d.ge_(d),o,t,u)
if(!p.a10(C.wQ)){p.a.dy.$1(A.aC2(J.Un(m,d.giX()),new A.v(-r.a,-r.b),1,J.Un(n,d.giX()),0,0,1,o,1))
p.a.db.$1(new A.t3(D.jB,0,0))
return}w=p.mn(n)
q=p.mn(J.Un(n,r))
p.geS().sB(0,p.aF7(p.HR(p.geS().a,q.al(0,w))))
p.a.dy.$1(A.aC2(J.Un(m,d.giX()),new A.v(-r.a,-r.b),1,J.Un(n,r),0,0,1,o,1))
p.a.db.$1(new A.t3(D.jB,0,0))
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
u.$1(new A.yk(t,s==null?t:s,0,o))
if(!p.a10(C.Ba)){p.a.dy.$1(A.aC2(m,D.N,1,n,0,0,l,o,1))
p.a.db.$1(new A.t3(D.jB,0,0))
return}p.cx=C.Ba
try{w=p.mn(n)
p.geS().sB(0,p.agT(p.geS().a,l))
v=p.mn(n)
p.geS().sB(0,p.aF7(p.HR(p.geS().a,J.Un(v,w))))
p.a.dy.$1(A.aC2(m,D.N,1,n,0,0,l,o,1))
p.a.db.$1(new A.t3(D.jB,0,0))}finally{p.cx=null}},
by7(){var w,v,u,t=this,s=t.z
s===$&&A.f()
s=s.r
if(!(s!=null&&s.a!=null)){t.a.toString
s=t.w
if(s!=null)s.a.W(0,t.gPZ())
t.w=null
t.as=null
s=t.z
s.sB(0,s.a)
return}s=t.geS().a.AH().a
w=t.mn(new A.v(s[0],s[1]))
t.a.toString
s=t.w
v=s.b
s=s.a
u=t.mn(v.ar(0,s.gB(s))).al(0,w)
t.geS().sB(0,t.HR(t.geS().a,u))},
biO(){var w=$.aJ.aR$.x.h(0,this.f).gav()
w.toString
return x.r.a(w).gM(0)},
bjN(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
if(j.gPY().ga81(0))return C.dFh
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
return B.e7V(new A.ag(n,l,m,p?l:w+r))}w=j.biO()
k=d.zM(new A.ag(0,0,0+w.a,0+w.b))
t=(k.c-k.a)*f-g.a
r=(k.d-k.b)*f-g.b
w=t<-0.1
q=w?Math.abs(t)*(j.a.k4.a+1)/2:0
u=r<-0.1
o=u?Math.abs(r)*(j.a.k4.b+1)/2:0
n=-(d.a*f+q)
m=w?n:n+t
l=-(d.b*f+o)
return B.e7V(new A.ag(n,l,m,u?l:-(d.d*f+o)+r))},
aF7(d){var w,v,u,t,s,r,q,p=B.e9K(d),o=d.nH(),n=this.gQ0(),m=this.bjN(this.a.f,!1,o,new A.ao(n.c-n.a,n.d-n.b))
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
n=new A.cY(new Float64Array(16))
n.bR(d)
w=new A.dG(new Float64Array(3))
w.ef(r,q,0)
n.Mz(w)
return n},
bDU(d){this.a.toString},
gc1Z(){var w,v=this.z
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
b0R(){var w,v=this,u=v.z
u===$&&A.f()
w=u.r
if(w!=null&&w.a!=null){u.aX(0)
u=v.z
u.sB(0,u.a)
u=v.w
if(u!=null)u.a.W(0,v.gPZ())
v.w=null}u=v.Q
u===$&&A.f()
w=u.r
if(w!=null&&w.a!=null){u.aX(0)
u=v.Q
u.sB(0,u.a)
u=v.x
if(u!=null)u.a.W(0,v.gQ_())
v.x=null}u=v.cy
u===$&&A.f()
w=u.r
if(w!=null&&w.a!=null){u.aX(0)
u=v.cy
u.sB(0,u.a)
v.dx=null}v.go=v.fy=v.fx=null},
by8(){var w,v,u,t,s=this,r=s.Q
r===$&&A.f()
r=r.r
if(!(r!=null&&r.a!=null)){s.as=null
r=s.x
if(r!=null)r.a.W(0,s.gQ_())
s.x=null
r=s.Q
r.sB(0,r.a)
return}r=s.x
w=r.b
r=r.a
v=w.ar(0,r.gB(r))
r=s.geS().a.nH()
w=s.y
w===$&&A.f()
u=s.mn(w)
s.geS().sB(0,s.agT(s.geS().a,v/r))
t=s.mn(s.y)
s.geS().sB(0,s.HR(s.geS().a,t.al(0,u)))},
by9(){this.l(new B.bko())},
a2(){var w=this,v=null
w.a7()
w.z=A.ct(v,v,v,1,v,w)
w.Q=A.ct(v,v,v,1,v,w)
w.cy=A.ct(v,D.hm,v,1,v,w)
w.geS().af(0,w.gagS())},
b2(d){var w,v,u,t=this
t.be(d)
w=t.a
v=w.f
if(!v.u(0,d.f))t.d=v
u=w.fr
if(u===d.fr)return
w=t.gagS()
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
w.geS().W(0,w.gagS())
w.a.toString
w.b40()},
A(d){var w,v,u,t=this,s=null
t.a.toString
w=t.geS().a
v=t.a.y
u=new B.aMz(v,t.f,D.v,!1,w,s,s)
return A.w_(D.iJ,A.cL(D.cj,u,D.G,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,t.gbyb(),t.gbyd(),t.gbyf(),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,!1,new A.v(0,-0.005)),t.r,s,t.gbDT(),s,s,s,t.gbDV(),s)}}
B.aMz.prototype={
A(d){var w=this,v=A.aa0(D.aN,A.Lc(w.w,new A.h5(w.c,w.d),null,null,w.r,!0),1/0,1/0,0,0)
return A.pl(v,w.e,null)}}
B.ahJ.prototype={
R(){return"_GestureType."+this.b}}
B.aia.prototype={
bg(){this.bV()
this.bT()
this.fT()},
p(){var w=this,v=w.bQ$
if(v!=null)v.W(0,w.gfL())
w.bQ$=null
w.a5()}}
B.aKA.prototype={
a85(d){return!0},
eX(d,e){return new A.iQ(D.WP,x.cF)},
XE(d){return!1}}
B.bsb.prototype={
b7i(d){var w,v,u=d.length
if(u===0)u=null
else{w=J.iw(u,x.S)
for(v=0;v<u;++v)w[v]=v
u=this.ai5(w)}this.b!==$&&A.c0()
this.b=u},
aoL(d,e){var w,v=this.a
if(e.length!==v.length)return!1
for(w=0;w<e.length;++w)if(!e[w].u(0,v[w]))return!1
return!0},
KK(d){return this.c.bm(0,d,new B.bsg(this,d))},
c37(d,e){var w=A.a([],x.t),v=this.b
v===$&&A.f()
if(v!=null)new B.bsf(this,new B.bse(e,d),w).$1(v)
D.c.eg(w)
return w},
amd(d){var w=A.a([],x.t),v=this.b
v===$&&A.f()
if(v!=null)new B.bsd(this,d,w).$1(v)
D.c.eg(w)
return w},
aTM(d){var w,v={}
v.a=null
v.b=1/0
w=this.b
w===$&&A.f()
if(w!=null)new B.bsj(v,this,new B.bsi(d)).$1(w)
return v.a},
ai5(d){var w,v,u,t,s=this,r=null,q=s.a,p=q[D.c.gN(d)]
for(w=A.c3(d,1,r,A.a2(d).c),v=w.$ti,w=new A.bk(w,w.gD(0),v.i("bk<at.E>")),v=v.i("at.E");w.t();){u=w.d
p=p.jO(q[u==null?v.a(u):u])}if(d.length<=8)return new B.a1G(p,r,r,d)
D.c.b9(d,new B.bsc(s,p.c-p.a>p.d-p.b))
t=d.length/2|0
return new B.a1G(p,s.ai5(D.c.dW(d,0,t)),s.ai5(D.c.fg(d,t)),r)}}
B.a1G.prototype={}
B.bsk.prototype={
ca8(d){var w=this,v=w.b
v.a6(0)
v.SF(v,new A.ab(d,new B.bsl(),A.a2(d).i("ab<1,aU<o,fP>>")))
v=w.c
v.cZ(v,new B.bsm(w))
v=w.d
v.cZ(v,new B.bsn(w))}}
B.uw.prototype={
u(d,e){var w=this
if(e==null)return!1
return e instanceof B.uw&&w.a.u(0,e.a)&&w.b.u(0,e.b)&&w.c===e.c&&w.d===e.d&&w.e===e.e&&w.f===e.f&&w.r===e.r},
gG(d){var w=this
return A.aP(w.a,w.b,w.c,w.d,w.e,w.f,w.r,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.ahH.prototype={
K(){return new B.ahI(A.a([],x.hV))},
ty(d,e){return this.c.$2(d,e)}}
B.ahI.prototype={
p(){var w,v,u
for(w=this.d,v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u)w[u].p()
this.a5()},
bBa(d){this.d.push(d)
return d},
A(d){return this.a.ty(d,this.gbB9())}}
B.aao.prototype={
K(){return new B.aOx(A.au(x.ik))},
c5Z(d,e,f){return this.c.$3(d,e,f)}}
B.aOx.prototype={
A(d){var w=null,v=new A.e5(new B.cr5(this),w),u=this.a
return A.vL(!1,!0,v,w,w,w,w,!0,w,u.d,w,new B.cr6(this),w,w)}}
B.a_j.prototype={
b7w(d,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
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
e.d=s}r=e.e=D.m.jZ(w+s-1,s)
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
aTN(d,e,f){var w,v,u,t=this,s={}
s.a=f*f
s.b=null
w=new B.bRF(s,d,e)
v=t.d
if(v===0||!isFinite(e.a)||!isFinite(e.b)){w.$2(0,d.length)
return s.b}u=new B.bRE(t,e)
new B.bRG(s,t,w,u).$4(1,0,v*t.e,u.$1(1))
return s.b},
c5b(d,e){return this.aTN(d,e,1/0)},
c5c(d,e){var w,v=d.length
if(v===0)return null
w=e.b
if(w>this.b)return 0
if(w<this.c)return v-1
v=this.c5b(d,e)
return v==null?0:v}}
B.bRC.prototype={
gD(d){return this.c.length},
aRu(d){var w,v,u,t,s,r,q,p,o=this
for(w=o.c,v=w.length-1,u=d.c,t=d.a;v>=0;--v){s=w[v]
r=s.c.a.deref()
if(r===d&&s.a.a===u.length){D.c.iF(w,v)
w.push(s)
return s.a}if(r==null||s.b===t)o.d=o.d-(128+D.c.iF(w,v).a.f.byteLength)}q=new Float64Array(0)
p=new B.a_j(u.length,q)
p.b7w(u,131072)
u=p.f.byteLength
if(128+u>262144)return p
for(;;){if(!(w.length>=4||o.d+(128+p.f.byteLength)>262144))break
o.d=o.d-(128+D.c.iF(w,0).a.f.byteLength)}w.push(new A.aQR(p,t,new A.o9(new ($.GT())(d),x.gT)))
o.d=o.d+(128+p.f.byteLength)
return p},
Ey(d){D.c.cZ(this.c,new B.bRD(this,d))}}
B.bu2.prototype={
c3X(d,e){var w,v,u,t,s,r,q=this,p=q.c,o=p.H(0,e)
if(o!=null){p.m(0,e,o)
return o}w=q.aAD(e)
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
c38(d){var w=this.c
w.cZ(w,new B.bu3(this,d))},
aAD(d){return new A.jb(this.bnQ(d),x.kK)},
bnQ(d){return function(){var w=d
var v=0,u=1,t=[],s,r,q,p,o,n,m,l
return function $async$aAD(e,f,g){if(f===1){t.push(g)
v=u}for(;;)switch(v){case 0:s=w.b,r=s.length,q=w.c,p=0,o=0
case 2:if(!(o<=r)){v=4
break}if(o<r&&s.charCodeAt(o)!==10){v=3
break}v=p<o?5:6
break
case 5:n=D.b.q(D.b.Z(s,p,o))
v=n.length!==0?7:8
break
case 7:m=B.Y5(q,o,p)
l=w.ars(p)
l=l==null?null:l.f
v=9
return e.b=new A.aQE(m,l==null?C.mD:l,n),1
case 9:case 8:case 6:p=o+1
case 3:++o
v=2
break
case 4:return 0
case 1:return e.c=t.at(-1),3}}}}}
B.Lm.prototype={
K(){return new B.aWv()}}
B.aWv.prototype={
A(d){$.aJ.p1$.push(new B.dwK(this,d))
return new A.IP(this.d==null,this.a.c,null)}}
B.a80.prototype={
aaw(d){var w=d.gav(),v=this.a
v=A.wj(w.ff(new A.v(v.a,v.b)),w.ff(new A.v(v.c,v.d)))
return v}}
B.aaf.prototype={
R(){return"PdfFitMode."+this.b}}
B.btE.prototype={}
B.btD.prototype={}
B.Y2.prototype={
gD(d){return this.b-this.a+1},
gc6T(){return A.dR8(this.b-this.a+1,new B.btJ(this),x.S)},
u(d,e){var w
if(e==null)return!1
if(this!==e)w=e instanceof B.Y2&&e.a===this.a&&e.b===this.b
else w=!0
return w},
gG(d){return A.aP(this.a,this.b,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
n(d){var w=this.a,v=this.b,u=""+w
return"PdfPageRange("+(w===v?u:u+"-"+v)+")"}}
B.bth.prototype={
R(){return"PdfCrossAxisAlignment."+this.b}}
B.aCV.prototype={
aj(b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=b1.d,a0=b1.a,a1=b1.b,a2=e.a,a3=a2===D.B,a4=new B.bFH(a3),a5=new B.bFI(a3),a6=e.c,a7=e.bzd(a0,e.aGa(a0,a1,a4,a5,C.zy,a6)),a8=a6*a7,a9=e.b*a7,b0=e.aGa(a0,a1,a4,a5,C.zy,a8)
a6=A.a([],x.fh)
for(w=0;w<a0.length;++w){v=a0[w]
v=v.gde(v)
u=b0[w]
t=a0[w]
a6.push(new A.ao(v*u,t.gbd(t)*b0[w]))}for(v=a6.length,s=0,r=0;r<a6.length;a6.length===v||(0,A.I)(a6),++r){q=a6[r]
s=Math.max(s,A.mg(a4.$2(q.a,q.b)))}v=a1.a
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
m.push(a3?new A.ag(i,f,i+u,f+t):new A.ag(f,i,f+u,i+t))
if(d)l+=g
else{l+=h
if(w<a6.length-1)l+=a9}}if(!d)l+=a8
a6=s+v
return new B.Y1(m,a3?new A.ao(a6,l):new A.ao(l,a6),a8,C.zy,a2)},
bzd(d,e){var w,v,u,t,s,r
for(w=1,v=-1,u=0;u<d.length;++u){t=d[u]
t=t.gde(t)
s=d[u]
r=t*s.gbd(s)
if(r>v){w=e[u]
v=r}}return w},
aGa(d,e,f,g,h,i){var w,v,u,t,s,r,q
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
if(e instanceof B.aCV)if(e.a===v.a)if(e.b===v.b)w=e.c===v.c}else w=!0
return w},
gG(d){return A.aP(this.a,this.b,this.c,C.zy,C.dnk,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.aag.prototype={
aWa(d,e,f){var w,v=this,u=null
if(v.y)return u
if(d<0)throw A.y(A.he(d,"bytes",u))
w=!e
if(w&&d>v.aai(f))return u
v.aAM(d,f)
if(v.y)return u
if(w&&v.b+v.e+d>v.a)return u
v.e+=d
if(f)v.f+=d
v.aHw()
return new B.btt(v,f,d)},
cb6(d,e){return this.aWa(d,e,!1)},
aai(d){var w=this,v=w.b,u=w.c,t=d?w.d:0
return Math.max(0,w.a-(v+w.e)+(v-u-t))},
c9R(){return this.aai(!1)},
Yu(d,e){if(d.c)this.c+=e
else if(d.d)this.d+=e},
aAM(d,e){var w,v,u,t,s,r,q,p,o,n=this,m=n.a
if(n.b+n.e+d<=m)return
w=x.jz
v=A.a([],w)
w=A.a([],w)
for(u=n.w,t=A.N(u).c,s=A.dd(u,u.r,t),r=s.$ti.c;s.t();){q=s.d
if(q==null)q=r.a(q)
if(!q.d)w.push(q)}if(!e)for(u=A.dd(u,u.r,t),t=u.$ti.c;u.t();){s=u.d
if(s==null)s=t.a(s)
if(s.d)w.push(s)}for(u=w.length,p=0;p<w.length;w.length===u||(0,A.I)(w),++p){o=w[p]
if(n.b+n.e+d<=m)break
if(o.c)continue
o.p()
v.push(o)}n.bCs(v)},
bop(d){return this.aAM(d,!1)},
bCs(d){var w,v,u,t,s,r,q,p=null,o=null
for(t=d.length,s=0;s<d.length;d.length===t||(0,A.I)(d),++s){w=d[s]
try{w.bDm()}catch(r){v=A.a0(r)
u=A.ak(r)
if(p==null)p=v
if(o==null)o=u}}if(p!=null){t=p
q=o
q.toString
A.m1(t,q)}},
aHw(){var w=this,v=w.b+w.e
if(v>w.r)w.r=v},
ajh(){var w=this
if(w.x||w.y)return
w.x=!0
A.jF(new B.bts(w))},
p(){this.y=!0
this.ez()}}
B.btt.prototype={
bWg(d,e,f,g,h){var w,v
if(h<0||h>this.c)throw A.y(A.he(h,"retainedBytes",null))
w=this.a
if(w==null)throw A.y(A.aS("Image reservation has already been released"))
this.p()
if(!f&&w.b+w.e+h>w.a)return null
v=new B.aah(w,g,f,!0,h)
w.w.E(0,v)
w.b+=h
w.Yu(v,h)
w.aHw()
return v},
p(){var w,v=this,u=v.a
if(u==null)return
v.a=null
w=v.c
u.e=u.e-w
if(v.b)u.f-=w
u.ajh()}}
B.aah.prototype={
aaz(d,e){var w,v,u,t=this,s=t.a
if(s==null)return
w=e==null?t.c:e
v=t.c
if(w!==v||d!==t.d){if(!(v&&!w))u=t.d&&!d&&!w
else u=!0
v=t.e
s.Yu(t,-v)
t.c=w
t.d=d
s.Yu(t,v)
if(u)s.ajh()}v=s.w
v.H(0,t)
v.E(0,t)
if(e===!1)s.bop(0)},
caW(d){return this.aaz(d,null)},
p(){var w,v=this,u=v.a
if(u==null)return
v.a=null
u.w.H(0,v)
w=v.e
u.b=u.b-w
u.Yu(v,-w)
u.ajh()},
bDm(){return this.b.$0()}}
B.azU.prototype={}
B.z9.prototype={
an(){var w,v,u,t,s=this.a
B.edb(s.gmC()?s:null)
s=this.k2
w=A.G(s,x.cj)
v=w.length
u=0
for(;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u]
if(D.c.k(s,t))t.$0()}},
asP(d,e,f,g,h){var w,v,u,t=this
if(t.ax)return
t.aHF()
w=t.e
if(w!=null)w.T(0)
t.y=null
v=t.x
w=!1
if(t.fx==null)if(v!=null)w=B.eGv(v.a,d)
if(w){t.as=h
w=new B.aSi(v.a,!0,v.c,h,g)
t.x=w
if(t.z!=null)t.z=w
return}u=new B.aSi(d,!0,f,h,g)
t.y=u
t.e=A.cx(D.jL,new B.cr3(t,u))},
b0K(d,e){return this.asP(d,!0,!0,null,e)},
be5(d){var w,v=this
v.bgt()
v.z=v.y=null
v.x=d
v.fx=null
v.dy=!1
v.r=new B.wJ(0,null,Q.rm,A.N(v).i("wJ<z9.T>"))
v.w=C.Qb
v.Q=0
v.as=d.d
v.id.a6(0)
v.ch=v.ay=null
if(B.eAw(d.a)){v.a2V()
return}w=v.f
v.a3D(d,w,!1).bU(new B.cqZ(v,w))},
aiV(d,e){var w=this,v=!d
w.axs(v)
w.r=new B.wJ(0,null,Q.rm,A.N(w).i("wJ<z9.T>"))
w.w=C.Qb
w.id.a6(0)
w.ch=w.ay=null
w.dy=w.cy=!1
w.x=w.fx=null
if(v)w.y=null
w.z=null
w.Q=0
if(e)w.an()},
aI3(d){return this.aiV(!1,d)},
bJH(d){return this.aiV(d,!0)},
a2V(){return this.aiV(!1,!0)},
axs(d){var w,v=this
if(d){w=v.e
if(w!=null)w.T(0)}v.k1.dM(0)
v.k1=new A.bC(new A.aT($.b9,x.D),x.h);++v.f},
bgt(){return this.axs(!0)},
a3D(d,e,f){return this.bOg(d,e,!1)},
bOg(d,e,f){var w=0,v=A.l(x.H),u=this,t
var $async$a3D=A.h(function(g,h){if(g===1)return A.i(h,v)
for(;;)switch(w){case 0:t=u.a
u.cy=(t.gmC()?t:null)!=null
t=t.gmC()?t:null
t=t==null?null:t.aWp(new B.cr0(u,e,!1,d),x.P)
w=2
return A.b(x.mj.b(t)?t:A.dc(t,x.P),$async$a3D)
case 2:return A.j(null,v)}})
return A.k($async$a3D,v)},
aFp(d){var w,v,u,t=d.length,s=this.w
if(t!==s.length){this.aIm()
return null}w=this.as-1
if(w<0||w>=t)w=0
for(v=0;v<t;++v){u=D.m.a4(w+v,t)
if(!s[u])return d[u]}return null},
aHF(){var w,v=this,u=v.a
u=u.gmC()?u:null
if(u==null)w=null
else{u=u.a.w
u.toString
w=u}u=v.go
if(w==u)return
if(u!=null)v.aI3(!1)
u=v.fy
if(u!=null)u.T(0)
v.go=w
if(w==null)u=null
else{u=w.y
u=new A.dW(u,u.$ti.i("dW<1>")).cQ(new B.cr_(v))}v.fy=u},
aIm(){var w,v,u,t,s=this
if(s.y!=null){s.bJH(!0)
return}w=s.x
s.a2V()
if(w!=null){v=w.a
u=w.c
t=w.d
s.asP(v,!0,u,w.e,t)}},
a8n(d){return this.c4j(d)},
c4j(d){var w=0,v=A.l(x.Q),u,t=this,s,r,q
var $async$a8n=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:s=t.k1
r=t.f
q=t.a
q=q.gmC()?q:null
s=q==null?null:q.aWp(new B.cr2(t,r,d,s.a),x.Q)
w=3
return A.b(x.hh.b(s)?s:A.dc(s,x.Q),$async$a8n)
case 3:u=f
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$a8n,v)},
Mn(){var w=0,v=A.l(x.S),u,t=this,s
var $async$Mn=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=t.ay
w=s==null?3:4
break
case 3:w=5
return A.b(t.xf(t.r.gD(0)-1),$async$Mn)
case 5:u=e
w=1
break
case 4:w=s>0?6:7
break
case 6:--s
t.ay=s
w=8
return A.b(t.xf(s),$async$Mn)
case 8:u=e
w=1
break
case 7:u=-1
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$Mn,v)},
Fy(){var w=0,v=A.l(x.S),u,t=this,s
var $async$Fy=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=t.ay
w=s==null?3:4
break
case 3:w=5
return A.b(t.xf(0),$async$Fy)
case 5:u=e
w=1
break
case 4:++s
w=s<t.r.gD(0)?6:7
break
case 6:t.ay=s
w=8
return A.b(t.xf(s),$async$Fy)
case 8:u=e
w=1
break
case 7:u=-1
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$Fy,v)},
X_(d){var w=0,v=A.l(x.H),u=this
var $async$X_=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=2
return A.b(u.a1Q(d),$async$X_)
case 2:return A.j(null,v)}})
return A.k($async$X_,v)},
a1Q(d){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o,n,m,l,k
var $async$a1Q=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:m=t.f
l=t.a
k=l.gmC()?l:null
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
return A.b(B.eAE(q,B.Y4(r,o,new A.ao(n.c-s,n.d-p)).nF(0,s,p),D.H,50),$async$a1Q)
case 5:case 4:s=!0
if(!t.ax)if(m===t.f){s=t.ch
s=s==null?d!=null:s!==d}if(s){w=1
break}s=l.gmC()?l:null
if(s!=null){r=d.a
s.a.ajx(r.a)}B.edb(l.gmC()?l:null)
t.an()
case 1:return A.j(u,v)}})
return A.k($async$a1Q,v)},
aYb(d){var w,v,u,t,s
if(d<1||d>this.w.length)return null
w=d-1
v=this.r.aEW(w)
u=v.a
t=v.b
if(d>=1){s=this.w
w=d<=s.length&&s[w]}else w=!1
if(!w&&t.length===0)return null
return new A.ajW(u+t.length,u)},
xf(d){return this.aYH(d)},
aYH(d){var w=0,v=A.l(x.S),u,t=this
var $async$xf=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:if(d<0||d>=t.r.gD(0)){u=-1
w=1
break}t.ay=d
w=3
return A.b(t.X_(t.r.h(0,d)),$async$xf)
case 3:u=d
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$xf,v)},
c6V(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.aYb(f.gbY())
if(h==null||h.b===h.a)return
w=j.a
v=w.gmC()?w:i
if(v==null)u=i
else{v=v.a.a
v.toString
v=v.f.ch
u=v}if(u==null)u=A.bK(127,C.GJ.J()>>>16&255,C.GJ.J()>>>8&255,C.GJ.J()&255)
w=w.gmC()?w:i
if(w==null)t=i
else{w=w.a.a
w.toString
w=w.f.CW
t=w}if(t==null)t=A.bK(127,C.QY.J()>>>16&255,C.QY.J()>>>8&255,C.QY.J()&255)
for(w=j.r.AF(0,h.b,h.a),v=w.$ti,w=new A.bk(w,w.gD(0),v.i("bk<at.E>")),s=e.a,r=e.c-s,q=e.b,p=e.d-q,v=v.i("at.E");w.t();){o=w.d
if(o==null)o=v.a(o)
for(n=o.a,m=o.b,m=[B.Y5(n.c,o.c,m)],l=0;l<1;++l){n=B.Y4(m[l],f,new A.ao(r,p))
$.aH()
k=new A.de(D.b3,D.aX,D.b9,D.ba,D.b7)
k.r=(o.u(0,j.ch)?t:u).gB(0)
d.dk(new A.ag(n.a+s,n.b+q,n.c+s,n.d+q),k)}}},
af(d,e){this.k2.push(e)
return new B.cr1(this,e)},
W(d,e){return D.c.H(this.k2,e)}}
B.wJ.prototype={
agQ(d,e,f,g,h){var w,v,u,t=this,s=null
if(f-e===1)return new B.SS(h,h.length,s,s,t.$ti.i("SS<1>"))
w=D.m.ah(e+f,2)
if(g<w){v=d==null
u=t.agQ(v?s:d.c,e,w,g,h)
v=v?s:d.d
return B.e7m(u,v,t.$ti.c)}v=d==null
u=v?s:d.c
return B.e7m(u,t.agQ(v?s:d.d,w,f,g,h),t.$ti.c)},
aEW(d){var w,v,u,t,s=this,r=s.b,q=s.a,p=0,o=0
for(;;){w=r==null
if(!(!w&&q-p>1))break
v=D.m.ah(p+q,2)
u=r.c
if(d<v){q=v
r=u}else{w=u==null?null:u.b
o+=w==null?0:w
r=r.d
p=v}}t=w?null:r.a
if(t==null)t=Q.rm
if(t.length!==0){s.c=t
s.d=o}return new A.aQy(o,t)},
gD(d){var w=this.b
w=w==null?null:w.b
return w==null?0:w},
sD(d,e){A.aF(A.bP("Search results are read-only."))},
h(d,e){var w,v,u,t,s,r=this,q=e-r.d
if(q>=0&&q<r.c.length)return r.c[q]
w=r.gD(0)
A.axm(e,w,r,null,null)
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
return A.c3(v,u,t,A.a2(v).c)}return w.b1P(w,e,f)},
gS(d){return new A.o8(this.agZ().a())},
agZ(){return new A.jb(this.bz3(),this.$ti.i("jb<1>"))},
bz3(){var w=this
return function(){var v=0,u=2,t=[],s,r,q,p,o,n
return function $async$agZ(d,e,f){if(e===1){t.push(f)
v=u}for(;;)switch(v){case 0:n=w.b
if(n==null){v=1
break}s=A.a([n],w.$ti.i("q<SS<1>>"))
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
hU(d,e){var w=this.agZ(),v=w.$ti.i("J.E")
if(e)w=A.G(w,v)
else{w=A.G(w,v)
w.$flags=1
w=w}return w},
bp(d){return this.hU(0,!0)},
m(d,e,f){return A.aF(A.bP("Search results are read-only."))}}
B.SS.prototype={
gmu(d){return this.b}}
B.aSi.prototype={}
B.E2.prototype={
R(){return"PdfVisibleRenderState."+this.b}}
B.aOH.prototype={
af(d,e){var w=this
if(w.Y$<=0)w.b=w.a.$0()
w.at0(0,e)},
eP(d){var w,v,u=this
if(u.Y$<=0)return
w=$.ez
if(w.p4$===D.mH){if(u.c)return
u.c=!0
w.p1$.push(new B.ctb(u))
return}v=u.a.$0()
if(v===u.b)return
u.b=v
u.an()}}
B.B3.prototype={
gDh(){var w=this.c
return w===$?this.c=new B.aOH(new B.bu4(this),C.RH,$.aD()):w},
aGE(d){var w=this,v=w.a
if(v!=null)v.ge7().W(0,w.gaGF())
w.a=d
if(d!=null)d.ge7().af(0,w.gaGF())
w.gDh().eP(0)},
bG3(){var w,v,u
for(w=this.b,v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u)w[u].$0()},
gmC(){var w=this.a,v=null
if(w==null)w=v
else{w=w.w
if(w==null)w=v
else{w=w.Q
w===$&&A.f()}}return w!=null},
aWp(d,e){return this.a.a.c.F2().Wo(d,null,!0,e)},
af(d,e){return this.b.push(e)},
W(d,e){return D.c.H(this.b,e)},
uC(d){var w=this.a
w.toString
return B.Gc(w,null,D.H,d)},
aWH(){var w=this.a
w.toString
return B.e7y(w,D.H,!1,null)},
aWG(){var w=this.a
w.toString
return B.e7x(w,D.H,!1,null)},
aaZ(d,e,f){return this.cbP(d,e,f)},
cbP(d,e,f){var w=0,v=A.l(x.H),u=this,t,s,r,q,p
var $async$aaZ=A.h(function(g,h){if(g===1)return A.i(h,v)
for(;;)switch(w){case 0:q=u.a
p=q.as.l9(D.N).al(0,e).fs(0,f)
q=q.d
t=q.a
t.toString
t=B.crc(t,e)
t.toString
q=q.a
q.toString
s=B.LS(q,t)
t=s.a
q=s.b
r=u.a
r.toString
w=2
return A.b(B.crh(r,new A.v(t+p.a,q+p.b),f,d),$async$aaZ)
case 2:return A.j(null,v)}})
return A.k($async$aaZ,v)}}
B.cqH.prototype={
a5w(d){var w=this.x.H(0,d)
if(w!=null)w.p()
w=this.y.H(0,d)
if(w!=null)w.p()},
alX(){var w,v,u,t
for(w=this.x,v=new A.fa(w,w.r,w.e);v.t();){u=v.d.b
if(u!=null)u.T(0)}for(v=this.y,u=new A.fa(v,v.r,v.e);u.t();){t=u.d.b
if(t!=null)t.T(0)}w.a6(0)
v.a6(0)},
gapp(){var w,v,u=this,t=u.d
t=A.cl(new A.bs(t,A.N(t).i("bs<1>")),x.S)
w=u.f
t.v(0,new A.bs(w,A.N(w).i("bs<1>")))
w=u.w
t.v(0,new A.bs(w,A.N(w).i("bs<1>")))
w=u.x
v=A.N(w).i("bt<1,2>")
t.v(0,new A.eL(new A.R(new A.bt(w,v),new B.cqK(),v.i("R<J.E>")),new B.cqL(),v.i("eL<J.E,o>")))
v=u.y
w=A.N(v).i("bt<1,2>")
t.v(0,new A.eL(new A.R(new A.bt(v,w),new B.cqM(),w.i("R<J.E>")),new B.cqN(),w.i("eL<J.E,o>")))
return t},
bTA(d,e){J.bh(this.f.bm(0,d,new B.cqI()),e)},
bUZ(d,e,f){var w=this.r
if(w.V(0,d))return!1
w.m(0,d,new A.aQw(f,e))
return!0},
Ab(){var w,v,u,t,s=this
s.T7()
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
s.alX()},
aVb(d){return this.aHN(new B.cqO(d))},
aHN(d){var w,v,u,t,s=this,r=s.c,q=A.cl(new A.bs(r,A.N(r).i("bs<1>")),x.S),p=s.e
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
for(q=A.dd(q,q.r,A.N(q).c),w=q.$ti.c;q.t();){v=q.d
if(v==null)v=w.a(v)
if(!d.$1(v))continue
s.T8(v)
u=r.H(0,v)
if(u!=null){t=u.c
if(t!=null)t.p()
u.a.p()}u=p.H(0,v)
if(u!=null){t=u.c
if(t!=null)t.p()
u.a.p()}s.a5w(v)}},
aOB(d){var w=this.w.H(0,d)
if(w!=null){w.a.T(0)
w.b.T(0)}},
aOC(d,e){var w,v,u=this,t=u.d.H(0,d)
if(t!=null)t.T(0)
if(e){t=u.x.h(0,d)
if(t!=null)t.p()
t=u.y.h(0,d)
if(t!=null)t.p()}u.aOB(d)
w=u.f.H(0,d)
if(w!=null){for(t=J.cU(w),v=t.gS(w);v.t();)v.gC(v).T(0)
t.a6(w)}},
T8(d){return this.aOC(d,!0)},
T7(){var w,v,u,t=this
t.a=!1
w=t.gapp()
w=A.G(w,A.N(w).c)
v=w.length
u=0
for(;u<w.length;w.length===v||(0,A.I)(w),++u)t.T8(w[u])
t.f.a6(0)},
ca7(d){var w,v,u,t=this
t.T7()
t.alX()
t.aHN(new B.cqT(t,d,new B.cqU()))
w=t.c
w=A.G(new A.bp(w,A.N(w).i("bp<2>")),x.m)
v=t.e
D.c.v(w,new A.bp(v,A.N(v).i("bp<2>")))
v=w.length
u=0
for(;u<v;++u)w[u].e=!0},
aTw(d,e){var w,v,u,t,s=this
if(e==null){w=s.c.H(0,d)
if(w!=null)w.p()
v=s.e.H(0,d)
if(v!=null)v.p()
s.a5w(d)
return}v=new B.cqJ(A.n(e.gde(e))+"x"+A.n(e.gbd(e))+"/"+e.gm4().a)
u=s.c.h(0,d)
if(u!=null&&!v.$1(u))u.e=!0
t=s.e.h(0,d)
if(t!=null&&!v.$1(t))t.e=!0
s.a5w(d)},
c9j(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m
D.c.b9(d,new B.cqP(g))
w=new B.cqS()
v=this.c
u=this.e
t=new A.bp(v,A.N(v).i("bp<2>")).ca(0,0,new B.cqQ(w))+new A.bp(u,A.N(u).i("bp<2>")).ca(0,0,new B.cqR(w))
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
B.re.prototype={}
B.akN.prototype={
gao2(){var w=this.b
w=w==null?null:w.b!=null
return w===!0},
c8Q(d){var w=this.b
if(w!=null)w.T(0)
w=++this.a
if(w<3&&d!=null)this.b=A.cx(A.cy(0,0,w===1?250:1000,0,0),d)},
p(){var w=this.b
return w==null?null:w.T(0)}}
B.aOw.prototype={}
B.a2S.prototype={
R(){return"_VisiblePageImageKind."+this.b}}
B.SX.prototype={}
B.cqi.prototype={}
B.q4.prototype={
p(){var w=this.c
if(w!=null)w.p()
this.a.p()}}
B.LQ.prototype={}
B.c3i.prototype={
aOW(){var w=this.b
this.b=null
if(w!=null)w.dM(0)},
bVX(){var w,v,u
for(w=this.d,v=new A.fa(w,w.r,w.e);v.t();){u=v.d.b
if(u!=null)u.T(0)}w.a6(0)}}
B.btu.prototype={}
B.cqG.prototype={
aSb(d){return new A.jb(this.c2i(d),x.mr)},
c2i(d){var w=this
return function(){var v=d
var u=0,t=1,s=[],r,q,p
return function $async$aSb(e,f,g){if(f===1){s.push(g)
u=t}for(;;)switch(u){case 0:q=w.a
p=A.N(q).i("bp<2>")
q=A.G(new A.bp(q,p),p.i("J.E"))
p=A.a2(q).i("ef<1>")
q=new A.ef(q,p)
q=new A.bk(q,q.gD(0),p.i("bk<at.E>"))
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
B.aOu.prototype={
dG(d){return this.f!==d.f}}
B.a0F.prototype={
aM(d,e){return this.b.$2(d,e)},
cL(d){return!0},
KD(d){var w=this.c
if(w==null)return!1
return w.$1(d)}}
B.bYx.prototype={
gahf(){var w,v=this.b
if(v===$){w=x.S
v=this.b=new B.bsk(new B.bYy(this),A.H(w,x.jy),A.H(w,x.jM),A.H(w,x.ll))}return v},
c9S(){var w,v=this
v.c=D.a3
v.e=v.d=null
w=v.gahf()
w.b.a6(0)
w.c.a6(0)
w.d.a6(0)}}
B.aOG.prototype={
sB(d,e){this.cb(0,B.za(this.ax,e,null,!1))},
an(){if(this.ay){this.ch=!0
return}this.abZ()},
aVO(d){var w=this
w.ay=!0
try{d.$0()}finally{w.ay=!1}if(!w.ch)return
w.ch=!1
A.I5(new B.cta(w),x.P)}}
B.a2G.prototype={
R(){return"_TextSelectionPart."+this.b}}
B.a2l.prototype={
R(){return"_SelectedTextVisitResult."+this.b}}
B.IY.prototype={
u(d,e){if(e==null)return!1
if(this===e)return!0
if(!(e instanceof B.IY))return!1
return this.a.u(0,e.a)&&this.b===e.b},
arV(d,e){var w=this.a.a,v=e.a.a
if(w!==v)return w<v
return this.b<e.b},
arU(d,e){var w=this.a.a,v=e.a.a
if(w!==v)return w<v
return this.b<=e.b},
gG(d){return this.a.gG(0)^D.m.gG(this.b)},
n(d){return C.f2H.n(0)+"(text: "+this.a.n(0)+", index: "+this.b+")"}}
B.nd.prototype={
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
if(!(e instanceof B.nd))return!1
return w.a.u(0,e.a)&&w.b===e.b&&w.c===e.c&&w.d.u(0,e.d)&&w.e===e.e},
gG(d){var w=this,v=w.a
return(A.aP(v.a,v.b,v.c,v.d,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)^A.h_(w.b)^A.h_(w.c)^w.d.gG(0)^D.m.gG(w.e))>>>0}}
B.azV.prototype={
R(){return"PdfTextSelectionAnchorType."+this.b}}
B.Y1.prototype={
gaQw(){return this.e},
gasM(){var w,v=this,u=v.r
if(u===$){w=v.bga()
v.r!==$&&A.ba()
v.r=w
u=w}return u},
bga(){var w,v,u,t,s,r=this.gaQw()===D.B,q=A.a([],x.bG)
for(w=this.a,v=null,u=0;u<w.length;++u){t=w[u]
if(v!=null)if(r)s=t.b<v.d&&t.d>v.b
else s=t.a<v.c&&t.c>v.a
else s=!1
if(s){q[q.length-1]=new B.Y2(D.c.gam(q).a,u+1)
v=v.jO(t)
continue}s=u+1
q.push(new B.Y2(s,s))
v=t}return q},
gb0B(){var w,v,u,t,s,r=this,q=r.w
if(q===$){w=A.a([],x.oR)
for(v=r.gasM(),u=v.length,t=x.mW,s=0;s<v.length;v.length===u||(0,A.I)(v),++s)w.push(v[s].gc6T().dK(0,new B.btF(r),t).j9(0,new B.btG()))
r.w!==$&&A.ba()
r.w=w
q=w}return q},
b0C(d){var w,v,u,t,s
if(d<1||d>this.a.length)return-1
w=this.gasM()
v=w.length-1
for(u=0;u<=v;){t=D.m.hZ(u+v,1)
s=w[t]
if(d<s.a)v=t-1
else if(d>s.b)u=t+1
else return t}return-1},
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
if(!(e instanceof B.Y1))return!1
return A.fq(w.a,e.a)&&w.b.u(0,e.b)&&w.c===e.c&&w.d===e.d&&w.e===e.e&&A.fq(null,null)},
gG(d){var w=this,v=A.e1(w.a)
return A.aP(v,w.b,w.c,w.d,w.e,null,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.azQ.prototype={
u(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof B.azQ&&e.a===this.a&&e.b.u(0,this.b)},
gG(d){var w=this.b
return(A.h_(this.a)^D.l.gG(w.a)^D.l.gG(w.b))>>>0}}
B.Y6.prototype={
K(){var w=null,v=x.S
return new B.ajj(new B.c3i(A.au(v),A.H(v,x.eb)),new A.c8(w,x.at),C.bZP,B.e7u(),B.e7u(),A.CZ(w,w,x.md),new B.bRC(A.a([],x.m0)),new B.bu2(new A.qC(x.fO)),A.H(v,x.hh),A.au(x.ez),D.a_,C.l0,C.l0,C.amN,D.N,D.W,new B.cqG(A.H(x.K,x.m8)),D.N,C.l0,w,w)}}
B.ajj.prototype={
ge7(){var w,v,u=this,t=u.e
if(t===$){w=A.iM()
v=$.aD()
u.e!==$&&A.ba()
t=u.e=new B.aOG(u,w,v)}return t},
gahg(){var w=this.k2
return w===$?this.k2=B.e3_(9007199254740991):w},
gks(){var w=this.a.f.y1
return w==null?this.gahg():w},
gGI(){var w=this.ok
return w===$?this.ok=new B.bYx(this,D.a3):w},
a2(){var w,v=this,u=null
v.a7()
v.k3=v.gks().a
v.gks().af(0,B.crQ(v))
$.yl.gte().af(0,v.gaFW())
w=$.e7E+1
$.e7E=w
v.pC!==$&&A.c0()
v.pC=w
B.a3F()
w=A.ct(u,D.H,u,1,u,v)
v.f!==$&&A.c0()
v.f=w
v.Sy(u)
v.bRg()
v.aMI()
v.bRX()
v.aiC()},
gai4(){this.a.toString
return 4294967295},
b2(d){var w,v,u,t=this
t.be(d)
if(!t.z){w=t.a.f.c.u(0,d.f.c)
w=!w}else w=!0
t.z=w
w=t.a
v=d.f
u=v.y1
if(w.f.y1!=u){w=u==null?t.gahg():u
w.W(0,B.crQ(t))
t.k3=t.gks().a
t.k4=!1
t.gks().af(0,B.crQ(t))
t.id.Ab()
t.k1.Ab()}t.a.toString
t.Sy(d)
w=t.a
if(!J.B(w.f.Y,v.Y))t.aMI()
t.a.toString
w=t.d
if(w!=null)w.gDh().eP(0)},
bRg(){var w,v=this,u=v.a1
if(u!=null)u.a=null
v.a.toString
u=new B.crU()
v.a1=u
w=v.d
if(w!=null)u.a=w},
aMI(){var w,v=this,u=v.bb
if(u!=null)u.a=null
u=v.a.f.Y
if(u==null)u=C.do0
u=new B.bu8(u.a,0.1,!0,null,u.d)
v.bb=u
w=v.d
if(w!=null)u.a=w},
bRX(){this.a.toString
this.b_=new B.bua()},
Sy(d){return this.bSY(d)},
bSY(d){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o
var $async$Sy=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:o=t.a
if(o.u(0,d)){w=1
break}s=d==null
r=s?null:d.c.b
w=J.B(r,o.c.b)?3:5
break
case 3:o=t.a.f
r=s?null:d.f
q=!0
if(r!=null)if(r.b.u(0,o.b))if(r.c.u(0,o.c))if(r.f===o.f)if(r.at===o.at)if(J.B(r.ch,o.ch))if(J.B(r.CW,o.CW))if(C.tF.u(0,C.tF))if(r.k1===o.k1)if(r.rx===o.rx)if(r.x2===o.x2)if(r.y2===o.y2)if(r.bw===o.bw){o=J.B(r.Y,o.Y)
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
o=s?null:C.vR
if(C.vR!==o){t.id.Ab()
t.k1.Ab()}}w=1
break
w=4
break
case 5:if(!s){o=d.c.F2()
o.b.H(0,t.gahX())
o.Ry()}p=t.a.c
w=6
return A.b(B.a3F(),$async$Sy)
case 6:if(t.c==null||!p.b.u(0,t.a.c.b)){w=1
break}o=t.a.c.F2()
o.af(0,t.gahX())
o.m_(0)
case 4:t.a1U()
case 1:return A.j(u,v)}})
return A.k($async$Sy,v)},
a1U(){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o,n,m
var $async$a1U=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:n=t.a.c.F2().c
m=t.w
if(m!=null&&n===m){if(!J.B(t.ie,t.a.c.b)){t.ie=t.a.c.b
m=t.d
if(m!=null)m.gDh().eP(0)}w=1
break}++t.cy
s=!1
if(n!=null)if(t.ax!=null){if(J.B(t.ie,t.a.c.b))if(t.w!=null){m=x.l6.a($.b9.h(0,$.ej0()))
m=m==null?null:m.a.deref()
r=t.w
r=m==null?r==null:m===r
m=r}else m=s
else m=s
s=m}if(s){m=t.ax
m.toString
q=t.GT(n,m)}else q=null
t.aKY(!1,n)
t.ay=q
p=t.a.c.F2()
o=p.c
if(o==null){if(t.c!=null)t.l(new B.cs5())
t.aFz()
if(p.d!=null)t.Ik(!1)
w=1
break}t.w=o
t.ie=t.a.c.b
m=B.e32(o)
t.p4=m
t.R8=new B.btL(m,A.au(x.S))
m=t.d
if(m==null){m=t.a.d
t.d=m}m.aGE(t)
t.ge7().af(0,t.gaFQ())
m=o.y
t.dy=new A.dW(m,m.$ti.i("dW<1>")).cQ(t.gbD9())
m=t.a1
if(m!=null){r=t.d
r.toString
m.a=r}m=t.bb
if(m!=null){r=t.d
r.toString
m.a=r}t.bR6()
if(t.c!=null)t.l(new B.cs6())
t.aFz()
t.vb()
case 1:return A.j(u,v)}})
return A.k($async$a1U,v)},
aKY(d,e){var w,v,u,t=this
t.y=t.x=null
t.z=!0
w=t.dy
if(w!=null)w.T(0)
t.dy=null
t.bj1()
w=t.ry
if(w!=null)w.T(0)
t.ry=null
t.bIf()
if(d){w=t.id
w.T7()
v=t.k1
v.T7()
w.Ab()
v.Ab()}else t.bJe(e)
t.ew=null
t.gGI().c9S()
w=t.R8
if(w!=null){u=w.a
w.a=null
if(u!=null)u.aHY(w.b,D.asK)
w.b=A.au(x.S)}t.p4=t.RG=t.R8=null
w=t.p3
w.c.a6(0)
w.d=0
w=t.p2
D.c.a6(w.c)
w.d=0
t.rx.a6(0)
if(d){t.xr=null
t.y1.a6(0)}else B.csC(t,!1)
w=t.CW
w.c.a6(0)
w.bVX()
w.aOW()
w.a=!1
t.P=t.ax=t.ay=null
t.ch=!1
t.ge7().W(0,t.gaFQ())
w=t.d
if(w!=null)w.aGE(null)
t.w=null},
bOR(d){return this.aKY(d,null)},
bJe(d){var w,v,u,t=this
t.k1.Ab()
w=t.w
v=!0
if(d!=null)if(w!=null)if(J.B(t.ie,t.a.c.b)){v=d.Q
v===$&&A.f()
v=v.length
u=w.Q
u===$&&A.f()
u=v!==u.length
v=u}if(v){t.id.Ab()
return}t.id.ca7(d)},
vb(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g
var $async$vb=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:i=r.w
h=new B.cs1(r,r.cx,i)
if(i==null||!h.$0()){w=1
break}o=i.Q
o===$&&A.f()
w=o.length!==0?3:4
break
case 3:w=5
return A.b($.aJ.gU3(),$async$vb)
case 5:if(!h.$0()){w=1
break}o=r.fr
o=o==null?null:o.c
w=6
return A.b(x.p8.b(o)?o:A.dc(o,x.H),$async$vb)
case 6:if(!h.$0()){w=1
break}o=r.ay
if(o==null)o=r.a.r
n=r.GT(i,o)
o=x.fT
m=o.i("R<J.E>")
l=A.G(new A.R(new A.R(A.a([n-1,n,n+1],x.t),new B.crY(i),o),new B.crZ(i),m),m.i("J.E"))
q=l
w=J.aq(q)!==0?7:8
break
case 7:t=10
w=13
return A.b(B.btp(i,q),$async$vb)
case 13:t=2
w=12
break
case 10:t=9
g=s.pop()
p=A.a0(g)
A.GL().$1("PdfViewer: Priority page loading failed: "+A.n(p))
w=12
break
case 9:w=2
break
case 12:case 8:case 4:if(!h.$0()){w=1
break}w=14
return A.b(A.fK(r.a.f.cu.a,null,x.z),$async$vb)
case 14:if(!h.$0()){w=1
break}r.a.toString
j=new A.yr()
$.zC()
j.jY(0)
o=r.ay
if(o==null)o=r.a.r
n=r.GT(i,o)
w=15
return A.b(i.c4f(r.w,new B.cs_(h,j),n),$async$vb)
case 15:if(!h.$0()){w=1
break}h=i.Q
h===$&&A.f()
w=D.c.cG(h,new B.cs0())?16:17
break
case 16:w=18
return A.b(r.Ik(!0),$async$vb)
case 18:case 17:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$vb,v)},
aFz(){if(this.a.f.k4!=null)A.I5(new B.cs4(this),x.H)},
p(){var w,v=this
v.gks().W(0,B.crQ(v))
$.yl.gte().W(0,v.gaFW())
$.dzn.H(0,v)
w=v.a.c.F2()
w.b.H(0,v.gahX())
w.Ry()
v.bOR(!0)
w=v.gahg()
w.y=!0
w.ez()
w=v.bN
if(w!=null){w.x.em$.H(0,w)
w.aci()}w=v.a1
if(w!=null)w.a=null
w=v.bb
if(w!=null)w.a=null
w=v.f
w===$&&A.f()
w.p()
w=v.ge7()
w.a1$=$.aD()
w.Y$=0
v.b5S()},
bE8(){return B.jS(this,!1)},
bDJ(){var w=this
B.dTq(w)
if(w.cY)B.e7w(w)
w.a.toString
B.jS(w,!1)},
bR6(){this.a.toString
return},
bj1(){var w=this.fr
if(w!=null){w=w.b
if(w!=null)w.T(0)}this.fx=this.fr=null},
bDa(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a0 instanceof B.wa){for(w=d.y1,w=A.dd(w,w.r,A.N(w).c),v=w.$ti.c;w.t();){u=w.d;(u==null?v.a(u):u).$1(a0)}w=a0.a
v=w.Q
v===$&&A.f()
t=v.length
v=d.x
if(v!=null&&t<v.a.length){v=d.p2
D.c.a6(v.c)
v.d=0
d.id.aVb(t)
d.k1.aVb(t)}v=d.z=!0
for(s=a0.b,r=A.N(s),q=new A.bt(s,r.i("bt<1,2>")).gS(0),p=d.p2,o=d.p3,n=d.k1,m=d.id;q.t();){l=q.d
k=l.a
m.T8(k)
n.T8(k)
j=l.b
i=j instanceof B.Y3&&!j.b
m.aTw(k,i?j.a:null)
n.aTw(k,i?j.a:null)
h=d.gGI()
g=h.gahf()
g.c.H(0,k)
g.d.H(0,k)
g=h.e
if((g==null?null:g.gbY())===k){h.d=h.e=null
h.c=D.a3}h=d.p4
if(h!=null)h.Ey(k)
p.Ey(k)
o.c38(k)}q=d.x1
if(q!=null&&d.x2!=null){q=q.a.a
p=d.x2.a.a
f=Math.min(q,p)
e=Math.max(q,p)
if(!(e>w.Q.length)?new A.bs(s,r.i("bs<1>")).aO(0,new B.cs7(f,e)):v)B.csC(d,!1)}B.jS(d,!1)}else if(a0 instanceof B.Pr)d.Ik(!0)},
Ik(d){return this.bCr(d)},
bCr(d){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o,n,m,l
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
case 3:w=!t.aE4()&&!t.gaDO()?5:6
break
case 5:m=s.b
w=7
return A.b((m==null?s.b=new A.bC(new A.aT($.b9,x.D),x.h):m).a,$async$Ik)
case 7:case 6:if(t.c!=null?q!==t.w:r){w=1
break}if(t.gaDO())l.a=!1
case 4:A.I5(new B.cs3(l,t,q,p,o.b),x.P)
case 1:return A.j(u,v)}})
return A.k($async$Ik,v)},
aE4(){var w,v=this,u=v.w
if(u==null)return!1
w=v.ay
w=v.id.c.h(0,v.GT(u,w==null?v.a.r:w))
w=(w==null?null:w.e)===!1
if(!w)v.a.toString
return w},
gaDO(){var w,v=this,u=v.w,t=!0
if(B.eB5(v))if(u!=null){t=u.Q
t===$&&A.f()
t=t.length===0}if(t)return!1
t=v.ay
w=v.GT(u,t==null?v.a.r:t)
t=u.Q
t===$&&A.f()
if(!t[w-1].giS()){t=v.CW.d.h(0,w)
t=(t==null?null:t.a>=3)===!0}else t=!1
return t},
ayH(){var w=this.CW
if(w.b==null||!this.aE4())return
w.aOW()},
A(d){var w,v,u,t=this,s=null,r=t.a.c.F2(),q=r.d
if(q!=null){w=t.a
v=w.f
u=v.ap
if(u==null)u=B.eQq()
return A.r(s,u.$4(d,q,r.e,w.c),D.h,v.b,s,s,s,s,s,s,s,s,s,s)}if(t.w==null){q=t.a.f
w=q.ae
w=w==null?s:w.$3(d,r.r,r.w)
return A.r(s,w,D.h,q.b,s,s,s,s,s,s,s,s,s,s)}q=t.a.f
return A.r(s,new B.aao(B.eAP(t),new B.css(t),C.BK,new B.ad2(new B.cst(t),t.p1,s,x.p6),s),D.h,q.b,s,s,s,s,s,s,s,s,s,s)},
bg8(d,e){var w,v,u,t,s,r,q,p,o,n=this,m=n.Y
if(B.dQn(m))return D.N
w=n.x
w.toString
v=B.B2(d,e,0)
u=-m.a
w=w.b
t=w.a+m.c
s=-m.b
r=w.b+m.d
if(n.eB!=null)n.a.toString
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
adM(d,e,f){var w,v=this.as
v.toString
this.auY(v,d.a[0],e)
w=this.bg8(d,f)
if(w.u(0,D.N))return d
v=new A.cY(new Float64Array(16))
v.bR(d)
v.dR(-w.a,-w.b,0,1)
return v},
adL(d,e){return this.adM(d,null,e)},
bRh(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this
if(d.b<=0)return
w=k.cy
v=k.bs2()
u=k.as
if(u==null)u=D.b_
t=k.x
s=k.at
s===$&&A.f()
r=new B.aaq(u,t,s.a,s.c,s.d)
if(k.ch){u=k.ge7().a
s=k.as
s.toString
q=B.B2(u,s,0)}else q=D.cz
p=k.as
u=J.B(p,d)
o=!u
k.as=d
if(o)k.z=!0
n=k.bJd()
if(k.cH!=null){t=t==null?null:t.a.length
s=k.x
t=t!=(s==null?null:s.a.length)}else t=!1
if(t){t=k.f
t===$&&A.f()
t.aX(0)
k.cH=null}k.aiC()
k.go=k.b_.ark(k.at)
t=k.at
s=k.ge7()
k.Yt(d,Math.max(t.a,s.a.a[0]))
t=k.x
m=k.at
l=new B.aaq(d,t,m.a,m.c,m.d)
m=new B.csb(k,o,d,p)
if(!k.ch&&t!=null){k.ch=!0
s.aVO(new B.csc(k,d))
A.I5(new B.csd(k,w,m),x.P)}else if(n&&u)s.aVO(new B.cse(k,r,l,q,v))
else if(n||o)A.I5(new B.csf(k,w,r,l,q,v,n,o,m),x.P)
else if(v!=null&&k.ax!==v)k.ajx(v)},
axJ(d){var w=this.x
if(d!=null)if(w!=null)this.a.toString
return},
ajZ(){var w=this.fy,v=w.gaC()
if((v==null?null:v.gc1Z())===!0){w=w.gaC()
if(w!=null)w.b0R()}},
bJV(){var w,v,u,t,s,r=this,q=r.ay
if(q!=null)return q
w=null
try{u=r.a
t=u.r
w=t}catch(s){v=A.a0(s)
A.GL().$1("PdfViewer: Initial page calculation failed: "+A.n(v))
w=r.a.r}u=r.w
u.toString
return r.ay=r.GT(u,w)},
GT(d,e){var w=d.Q
w===$&&A.f()
w=w.length
return w===0?e:D.m.U(e,1,w)},
bqW(d,e,f){var w,v,u,t,s,r,q,p
for(w=[d,d-1,d+1],v=w.length,u=e.a,t=f.a,s=f.b,r=0;r<v;++r){q=w[r]
if(q>=1&&q<=u.length){p=this.bCF(new A.v(t,s),e,q)
if(p!=null)return p.a}}return null},
bxa(d,e,f){var w,v,u,t,s=null,r=this.w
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
return new B.azQ(u,B.brT(f.al(0,new A.v(r,t)),u,new A.ao(v.c-r,v.d-t)))}else return s},
bCF(d,e,f){var w,v,u,t,s=1/this.ge7().a.a[0]
for(w=d,v=D.N,u=0;u<500;++u){t=this.bxa(e,f,w)
if(t!=null)return new A.aQk(t,v)
v=new A.v(v.a+s,v.b+0)
w=new A.v(w.a+s,w.b+0)}return null},
aif(){var w=this,v=w.b1
if(v!=null)v.T(0)
w.b1=null
w.bJ=!0
v=w.cu
if(v!=null)v.T(0)
w.a.toString
w.cY=!1},
bIf(){var w,v,u=this
B.aOE(u)
B.ajk(u,!1)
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
u.cY=!1
w=u.fW
if(w!=null)w.T(0)
u.fW=null
w=u.a78
if(w!=null)w.T(0)
u.a78=null},
ajY(){var w=this,v=w.b1
if(v!=null)v.T(0)
if(w.c==null)return
w.b1=A.cx(D.cM,new B.csa(w))},
ajx(d){var w=this,v=w.ax
if(v!==d){w.ax=d
if(w.a.f.R8!=null)A.I5(new B.cs9(w),x.H)}},
bg9(d,e,f){var w,v,u,t,s,r,q,p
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
bs2(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this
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
for(p=a5.y.c37(u,s),o=p.length,n=t.a,m=0;m<p.length;p.length===o||(0,A.I)(p),++m){l=p[m]
k=a5.bg9(n[l],u,s)
if(k>0)q.m(0,l+1,k)}if(q.a===0){w=a5.ax
return w==null?1:w}j=a5.ax
p=q.$ti
o=p.i("bt<1,2>")
i=o.i("eL<J.E,o>")
h=A.G(new A.eL(new A.R(new A.bt(q,o),new B.crV(),o.i("R<J.E>")),new B.crW(),i),i.i("J.E"))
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
a2=a4}}return a1}return new A.bt(q,o).j9(0,new B.crX()).a},
byQ(d,e){var w,v,u,t=d.length
if(t<=1)return!0
for(--t,w=0;w<t;){v=d[w];++w
u=d[w]
if(e){if(u.a<v.c-1)return!1}else if(u.b<v.d-1)return!1}return!0},
bJd(){var w,v,u,t,s,r=this,q=null,p=r.w
if(p==null){r.y=r.x=null
return!1}if(!r.z&&r.x!=null)return!1
w=r.a.f
p=p.Q
p===$&&A.f()
v=r.as
if(v==null)v=D.b_
u=w.c.aj(new B.btD(p,v,!1))
r.z=!1
p=r.x
p=p==null?q:p.b
w=u.b
v=!1
if(J.B(p,w)){p=r.x
t=p==null
s=t?q:p.c
if(s===u.c){s=t?q:p.d
if(s===u.d){p=t?q:p.e
if(p===u.e){p=r.y
p=(p==null?q:p.aoL(0,u.a))===!0}else p=v}else p=v}else p=v}else p=v
if(p)return!1
r.x=u
p=u.a
v=x.mW
v=new B.bsb(A.fH(p,v),A.H(v,x.f4))
v.b7i(p)
r.y=v
r.ep=null
r.eC=!1
r.Q=r.byQ(p,w.a>w.b)
return!0},
aiC(){var w,v,u,t,s=this,r=s.ax
if(r==null)r=s.P
w=s.bb
w.toString
v=s.as
if(v==null)v=D.b_
u=s.x
t=B.e7z(s)
s.a.toString
s.at=w.bVm(null,u,t,r,v)},
aBf(d,e,f){var w,v,u,t,s
if(f){for(w=this.go,v=w.length,u=0;u<v;++u){t=w[u]
if(t>d&&!(Math.abs(t-d)<0.01))return t}w=D.c.gam(w)
return w}else{for(w=this.go,s=w.length-1;s>=0;--s){t=w[s]
if(t<d&&!(Math.abs(t-d)<0.01))return t}w=D.c.gN(w)
return w}},
auY(d,e,f){var w,v,u,t,s,r,q,p,o,n=this
n.a.toString
if(B.dQn(D.W)){n.Y=D.W
return}w=D.W.aSs(n.x.b)
v=w.a*e
u=w.b*e
t=d.a
s=v<t?(t-v)/e:0
t=d.b
r=u<t?(t-u)/e:0
q=f==null?null:f
p=n.aKt(s,q)
o=n.aKu(r,q)
n.Y=D.W.ag(0,new A.O(p.a,o.a,p.b,o.b))},
Yt(d,e){return this.auY(d,e,null)},
aKt(d,e){var w
A:{if(C.dnJ===e||C.amJ===e||C.dnN===e||C.amH===e){w=0
break A}if(C.dnL===e||C.amK===e||C.dnP===e||C.amI===e){w=1
break A}w=0.5
break A}return new A.Y(d*w,d*(1-w))},
aKu(d,e){var w
A:{if(C.RE===e||C.amJ===e||C.dnM===e||C.amK===e){w=0
break A}if(C.H5===e||C.amH===e||C.dnK===e||C.amI===e){w=1
break A}w=0.5
break A}return new A.Y(d*w,d*(1-w))},
bfc(d){var w,v,u=this,t=d.gav(),s=x.p,r=A.a([],s),q=A.a([],s),p=B.e7B(u)
u.a.toString
for(s=J.aj(u.y.KK(p));s.t();){w=s.gC(s)
v=u.x.a[w]
u.w.Q===$&&A.f()
if(B.aOB(u,v,t)!=null)u.a.toString}s=A.G(r,x.l9)
D.c.v(s,q)
return s},
bfd(b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=null,b0=b1.gav()
A.eC(b1,C.f2J,x.kz)
w=x.p
v=A.a([],w)
u=a8.ge7().a
t=a8.as
t.toString
s=B.B2(u,t,0)
for(u=J.aj(a8.y.KK(s)),t=x.O,r=a8.p3;u.t();){q=u.gC(u)
p=a8.x.a[q]
o=a8.w.Q
o===$&&A.f()
n=o[q]
m=B.aOB(a8,p,b0)
if(m==null||m.a>=m.c||m.b>=m.d)continue
l=A.a([],w)
k=B.aji(a8,n.gbY(),!0,a9)
if(k!=null&&k.b.length!==0&&k.c.length!==0)for(q=J.aj(r.c3X(0,k)),o=-m.a,j=-m.b,i=p.a,h=p.c-i,g=p.b,f=p.d-g,e=0;q.t();){d=q.gC(q)
a0=B.Y4(d.a,n,new A.ao(h,f))
a1=B.aOB(a8,new A.ag(a0.a+i,a0.b+g,a0.c+i,a0.d+g),b0)
if(a1==null||a1.a>=a1.c||a1.b>=a1.d)continue
a0=n.gbY()
a2=a1.a
a3=a1.b
a4=a1.c
a5=a1.d
a6=d.c
a7=a8.bPF(d.b)
l.push(A.dRO(new A.u8(a9,new A.le(new A.t8(a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,!0,!0,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a6,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a7,new A.xW(e,a9),a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,D.a6,a9,a9,a9,a9),!1,!1,a9,!1,!1,D.kS,a9),a9,!1,a9,a9,a9,!1,a9,a9,a9,!0,a9,a9),new A.z("#__pageTextSemantics__:"+a0+":"+e,t),new A.ag(a2+o,a3+j,a4+o,a5+j)));++e}a8.a.toString
if(l.length===0)continue
q=n.gbY()
o=n.gbY()
j=n.gbY()
v.push(A.dRO(new A.le(new A.t8(a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,"Page "+o,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,new A.xW(j,a9),a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,D.a6,a9,a9,a9,a9),!0,!0,a9,!1,!1,new A.aN(D.U,a9,D.bZ,D.v,l,a9),a9),new A.z("#__pageSemantics__:"+q,t),m))}return v},
bPF(d){var w
A:{if(C.H7===d){w=D.dT
break A}if(C.mD===d||C.zz===d||C.H8===d){w=D.bF
break A}w=null}return w},
aFV(){var w,v=this
B.dTp(v,!0,!0)
w=v.ry
if(w!=null)w.T(0)
v.ry=A.cx(D.cM,new B.cs8(v))},
aBS(){var w=this.cP
if(w==null||w.e==null)return null
return A.aw9(w,!0,!1)},
a27(){var w=this.aBS()
if(w!=null)w.fP()},
a26(d,e,f){var w=this
w.bG=e
if(w.bf!==f){w.bf=f
B.jS(w,!1)}},
bEM(d){var w,v,u=B.a1L(this,d)
if(u!=null){w=this.x1
if(w!=null){v=this.x2
w=v!=null&&w.arU(0,u)&&u.arU(0,v)}else w=!1
if(w)return C.amL
return C.amM}return C.amN},
a0C(d,e){var w,v,u,t=this
if(t.buL(d,e))return
w=B.LS(t,d)
w.toString
v=t.bEM(w)
t.a27()
t.a.toString
switch(e.a){case 0:B.csC(t,!0)
break
case 2:u=v===C.amM
if(u)t.gUX()
if(u)t.Xb(w,t.bf)
else B.e7M(t,w,v)
break
case 3:B.e7M(t,w,v)
break}},
buL(d,e){var w,v,u,t,s
for(w=new A.o8(this.bn.aSb(d).a()),v=d.a,u=d.b;w.t();){t=w.b
s=t.b
t=t.a
if(s.ccn(new B.btu(e,new A.v(v-t.a,u-t.b))))return!0}return!1},
bAE(d){var w,v,u,t,s,r,q,p,o=this,n=o.x1,m=o.x2
if(n==null||m==null)return null
w=n.a
v=w.a<m.a.a
u=v?n:m
t=v?m:n
v=u.a
s=v.a
r=t.a
q=r.a
if(s===q&&s===d)return w.Fu(n.b,m.b)
if(s===d)return new B.pC(v,u.b,v.c.length)
if(q===d)return new B.pC(r,0,t.b+1)
if(s<d&&d<q){p=B.aji(o,d,!0,new B.cs2(o))
if(p==null)return null
return new B.pC(p,0,p.b.length)}return null},
a4m(d,e,f){return this.bSv(d,e,f)},
bSv(a0,a1,a2){var w=0,v=A.l(x.fv),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$a4m=A.h(function(a3,a4){if(a3===1){s.push(a4)
w=t}for(;;)switch(w){case 0:f={}
e=q.w
d=q.cy
if(e==null){u=C.Bj
w=1
break}i=a0.a
h=i.a<a1.a.a
p=h?a0:a1
o=h?a1:a0
f.a=!1
n=!0
m=new B.csg(f,o,e,p)
g=q.y1
g.E(0,m)
l=new B.csi(f,q,d,o,e)
t=3
w=p.a.a===o.a.a?6:8
break
case 6:a2.$1(i.Fu(a0.b,a1.b))
w=7
break
case 8:a2.$1(p.a.Fu(p.b,p.a.c.length-1))
k=p.a.a+1
case 9:if(!(k<o.a.a)){w=11
break}if(!l.$0()){u=C.Bj
r=[1]
w=4
break}w=12
return A.b(B.aOC(q,k,!0,null),$async$a4m)
case 12:j=a4
if(!l.$0()){u=C.Bj
r=[1]
w=4
break}if(j==null){n=!1
w=10
break}if(j.b.length===0){w=10
break}a2.$1(j.Fu(0,j.c.length-1))
case 10:++k
w=9
break
case 11:a2.$1(o.a.Fu(0,o.b))
case 7:if(!l.$0()){u=C.Bj
r=[1]
w=4
break}i=n?C.azJ:C.fmp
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
return A.k($async$a4m,v)},
WT(){var w=0,v=A.l(x.N),u,t=this,s,r,q,p,o,n,m
var $async$WT=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:B.dTp(t,!0,!0)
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
return A.b(t.a4m(s,r,new B.csu(o)),$async$WT)
case 3:n=e
if(n===C.Bj){u=""
w=1
break}m=D.c.hR(o)
if(n===C.azJ&&p===t.cy&&s.u(0,t.x1)&&r.u(0,t.x2))t.xr=new A.aQz(s,r,m)
u=m
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$WT,v)},
gUX(){this.a.toString
return!0},
FD(){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o,n,m
var $async$FD=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:m=t.w.Q
m===$&&A.f()
if(m.length===0||t.x==null){w=1
break}r=1
case 3:m=t.w.Q
m===$&&A.f()
if(!(r<=m.length)){s=null
w=4
break}w=6
return A.b(B.aOC(t,r,!1,null),$async$FD)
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
return A.b(B.aOC(t,r,!1,null),$async$FD)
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
t.x1=B.a1L(t,B.e33(m,o[n],t.x.a[n]))
n=D.c.gam(p.c).gbl()
o=t.w.Q
o===$&&A.f()
m=p.a-1
t.x2=B.a1L(t,B.e33(n,o[m],t.x.a[m]))}else t.x1=t.x2=null
t.ba=t.aa=t.ae=null
t.ao=C.l0
t.aD=!0
B.LT(t,!0)
case 1:return A.j(u,v)}})
return A.k($async$FD,v)},
Xb(d,e){return this.aZv(d,e)},
aZv(d,a0){var w=0,v=A.l(x.H),u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$Xb=A.h(function(a1,a2){if(a1===1)return A.i(a2,v)
for(;;)switch(w){case 0:t=u.y.amd(d),s=t.length,r=d.a,q=d.b,p=0
case 2:if(!(p<t.length)){w=4
break}o=t[p]
n=u.x.a[o]
if(!n.k(0,d)){w=3
break}w=5
return A.b(B.aOC(u,o+1,!1,null),$async$Xb)
case 5:m=a2
if(m==null||m.b.length===0){w=3
break}l=u.w.Q
l===$&&A.f()
k=l[o]
l=n.a
j=n.b
i=n.c-l
h=n.d-j
g=B.brT(new A.v(r+-l,q+-j),k,new A.ao(i,h))
f=A.OM(m.d,new B.csv(g))
if(f==null){w=3
break}t=f.b
h=B.Y4(f.d,k,new A.ao(i,h))
e=new A.ag(h.a+l,h.b+j,h.c+l,h.d+j)
u.x1=new B.IY(m,t)
u.x2=new B.IY(m,t+f.c-1)
t=m.ars(t)
t=t==null?null:t.f
if(t==null)t=C.mD
u.aa=new B.nd(e,t,C.vS,m,u.x1.b)
s=u.x2.b
u.ae=new B.nd(e,t,C.RG,m,s)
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
u.aD=!1
u.aT=a0
u.ba=null
u.aJ=!0
u.aFV()
B.jS(u,!1)
return A.j(null,v)}})
return A.k($async$Xb,v)},
ON(){var w=0,v=A.l(x.y),u,t=this,s,r,q
var $async$ON=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:q=t.w
if(q!=null){s=q.z
s=(s==null?null:(s.a&16)!==0)===!1}else s=!0
if(s){u=!1
w=1
break}w=3
return A.b(t.WT(),$async$ON)
case 3:r=e
if(t.c==null||q!==t.w||r.length===0){u=!1
w=1
break}b.G.window.navigator.clipboard.writeText(r)
u=!0
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$ON,v)},
a5K(){var w=0,v=A.l(x.y),u,t=this,s,r,q
var $async$a5K=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=t.x1
r=t.x2
w=3
return A.b(t.ON(),$async$a5K)
case 3:q=e
if(q&&t.c!=null&&J.B(s,t.x1)&&J.B(r,t.x2))B.csC(t,!0)
u=q
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$a5K,v)},
aTX(d,e){var w,v
if(e==null)return null
w=x.gx.a(d.gav())
if(w==null)return null
v=B.crc(this,B.dTi(this,e))
if(v==null)return null
return w.ff(v)},
c5n(d,e){var w=d.gav()
return B.LS(this,A.dS(w.bP(0,null),e))}}
B.apf.prototype={
bg(){this.bV()
this.bT()
this.fT()},
p(){var w=this,v=w.bQ$
if(v!=null)v.W(0,w.gfL())
w.bQ$=null
w.a5()}}
B.bu5.prototype={}
B.bu6.prototype={
u(d,e){var w,v,u,t=this
if(e==null)return!1
if(t===e)return!0
w=!1
if(e.y1==t.y1)if(e.xr===t.xr)if(e.b.u(0,t.b))if(e.c.u(0,t.c))if(e.f===t.f)if(e.at===t.at)if(J.B(e.ch,t.ch))if(J.B(e.CW,t.CW))if(C.tF.u(0,C.tF))if(e.k1===t.k1)if(J.B(e.k4,t.k4))if(J.B(e.ok,t.ok))if(J.B(e.R8,t.R8))if(J.B(e.RG,t.RG))if(e.rx===t.rx)if(e.x2===t.x2)if(e.y2===t.y2)if(e.bw===t.bw)if(J.B(e.ae,t.ae))if(J.B(e.ap,t.ap)){v=e.aD
u=t.aD
if(v==null?u==null:v===u)if(C.BK.u(0,C.BK))if(e.cu.u(0,t.cu))w=J.B(e.Y,t.Y)}return w},
gG(d6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1=this,d2=null,d3=J.aL(d1.y1),d4=D.m.gG(d1.xr),d5=d1.b
d5=d5.gG(d5)
w=d1.c.gG(0)
v=D.cy.gG(d2)
u=A.h_(d1.f)
t=D.cy.gG(d2)
s=A.h_(C.vR)
r=D.cy.gG(d2)
q=A.h_(C.RE)
p=D.cy.gG(d2)
o=A.h_(C.H5)
n=D.l.gG(d1.at)
m=D.cy.gG(d2)
l=J.aL(d1.ch)
k=J.aL(d1.CW)
j=C.tF.gG(0)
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
c3=J.aL(d1.aD)
c4=D.cy.gG(d2)
c5=D.cy.gG(d2)
c6=D.cy.gG(d2)
c7=D.cy.gG(d2)
c8=D.cy.gG(d2)
c9=C.BK.gG(0)
d0=d1.cu.gG(0)
return(d3^d4^519018^d5^w^v^u^t^s^r^519018^q^p^o^n^m^218159^l^k^j^i^519018^519018^h^g^f^e^d^a0^a1^a2^a3^a4^a5^a6^a7^a8^a9^b0^b1^b2^b3^218159^519018^b4^b5^b6^b7^b8^b9^c0^c1^c2^c3^c4^c5^c6^c7^c8^c9^d0^218159^D.cy.gG(d2)^D.cy.gG(d2)^A.h_(A.ax(C.aMB))^J.aL(d1.Y)^A.h_(A.ax(C.aMC)))>>>0}}
B.aan.prototype={}
B.Pv.prototype={
R(){return"PdfViewerPart."+this.b}}
B.Pw.prototype={
R(){return"PdfViewerTextSelectionAnchorHandleState."+this.b}}
B.B4.prototype={
u(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof B.B4},
gG(d){var w=null
return D.cy.gG(w)^D.m.gG(72)^D.cy.gG(w)^D.cy.gG(w)^D.cy.gG(w)^D.m.gG(262144)^D.cy.gG(w)^D.cy.gG(w)^D.m.gG(1e5)}}
B.qM.prototype={
R(){return"PdfPageAnchor."+this.b}}
B.aap.prototype={
u(d,e){if(e==null)return!1
if(this===e)return!0
return!0},
gG(d){return 218159^D.cy.gG(null)^D.cy.gG(null)}}
B.Y7.prototype={
R(){return"PdfViewerGeneralTapType."+this.b}}
B.azW.prototype={
u(d,e){var w,v,u=this
if(e==null)return!1
if(u===e)return!0
w=!1
if(e instanceof B.azW){v=e.a
if(v.a===u.a.a){v=e.e
if(v.a===u.e.a)w=e.f.a===u.f.a}}return w},
gG(d){var w=D.m.gG(this.a.a),v=D.m.gG(this.e.a),u=D.m.gG(this.f.a)
return w^519018^v^u^218159^218159}}
B.bu7.prototype={}
B.azX.prototype={
u(d,e){if(e==null)return!1
return e instanceof B.azX},
gG(d){return A.h_(A.ax(this))}}
B.crU.prototype={
c71(d,e,f){var w,v,u,t,s=this.a
if(s==null||!s.gmC())return
w=s.a.ge7().a
v=new A.cY(new Float64Array(16))
v.bR(w)
v.dR(e.a,e.b,0,1)
w=s.a
w.toString
w=B.za(w,v,null,!0)
u=s.a.ge7()
t=s.a
t.toString
u.cb(0,B.za(u.ax,B.za(t,w,null,!0),null,!1))},
aWF(d,e,f,g){var w,v,u=this.a
if(u==null||!u.gmC())return
w=u.a.ge7().a.a[0]
v=D.l.U(w*e,g.a,g.b)
if(Math.abs(v-w)<0.0001)return
u.aaZ(D.a_,f,v)}}
B.bu9.prototype={}
B.aaq.prototype={
u(d,e){var w,v=this
if(e==null)return!1
if(v!==e)w=e instanceof B.aaq&&v.a.u(0,e.a)&&J.B(v.b,e.b)&&v.c===e.c&&v.d===e.d&&v.e==e.e
else w=!0
return w},
gG(d){var w=this
return A.aP(w.a,w.b,w.c,w.d,w.e,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.aar.prototype={
u(d,e){var w
if(e==null)return!1
if(this!==e){w=!1
if(e instanceof B.aar)if(this.a===e.a)w=this.d===e.d}else w=!0
return w},
gG(d){return A.aP(this.a,0.1,!0,this.d,null,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.bu8.prototype={
bVm(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n=null,m=e==null
if(!m){w=e.b
v=h.a/(w.a+0)
u=h.b/(w.b+0)
t=Math.max(v,u)
w=e.d
if(w===C.dnu||w===C.dnt)t=e.gaQw()===D.B?v:u}else t=1
if(g!=null&&g>=1&&g<=e.a.length){s=e.b0C(g)
r=s>=0?e.gb0B()[s]:e.a[g-1]
q=f*2
p=Math.min(h.a/(r.c-r.a+0+q),h.b/(r.d-r.b+0+q))
if(p<=0)p=n}else p=n
m=m?n:e.d
switch((m==null?C.zy:m).a){case 1:case 2:o=t
break
case 0:m=p==null?t:p
o=Math.min(m,t)
break
case 3:o=p==null?t:Math.min(t,p)
break
default:o=n}m=this.b
return new B.bu5(Math.min(A.mg(o),m),m,t,p)},
aU5(d,a0,a1,a2,a3,a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=this.a
if(e==null)return
w=a4.b
if(B.eTs(a4,a3))v=a3.d
else{u=a3.c
v=a0<u||a0===a4.c?u:a0}if(a1){if(!a2&&w!=null&&B.eNb(e,w))return
if(w!=null&&d!=null){t=e.a.bqW(d,w,a5)
s=t==null?f:t.a.gbY()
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
B.crb(l,new A.v(n+o.a/(r.c-u)*(q.c-n),m+o.b/(r.d-p)*(q.d-m)),D.a_,v)}return}u=e.a
if(v!==a0){k=v/a0
u=u.ge7().a.a
p=u[12]
u=u[0]
n=e.a.ge7().a.a
m=n[13]
n=n[0]
l=new Float64Array(3)
j=new A.dG(l)
j.ef(p/u,m/n,0)
i=A.iM()
i.dR(l[0],l[1],l[2],1)
i.mV(k,k,k,1)
u=new Float64Array(3)
p=new A.dG(u)
p.bR(j)
u[2]=-u[2]
u[1]=-u[1]
u[0]=-u[0]
p=p.oF(1/k).a
i.dR(p[0],p[1],p[2],1)
p=e.a.ge7().a
h=i.L2(p)
g=e.a.adL(h,a3.a)
e.a.ajZ()
u=e.a.ge7()
p=e.a
p.toString
u.cb(0,B.za(u.ax,B.za(p,g,f,!0),f,!1))}else{u=u.ge7().a
g=e.a.adL(u,a3.a)
e.a.ajZ()
u=e.a.ge7()
p=e.a
p.toString
u.cb(0,B.za(u.ax,B.za(p,g,f,!0),f,!1))}}}
B.bub.prototype={}
B.azY.prototype={
u(d,e){if(e==null)return!1
return e instanceof B.azY},
gG(d){return A.h_(A.ax(this))}}
B.bua.prototype={
ark(d){var w,v=A.a([],x.u),u=d.d,t=d.c,s=d.a,r=d.b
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
B.bud.prototype={
aqD(){throw A.y(A.eY("PdfrxEntryFunctions.instance is not initialized. Please call pdfrxInitialize()/pdfrxFlutterInitialize() or explicitly set PdfrxEntryFunctions.instance."))},
Et(){return this.aqD()},
aUe(d,e,f,g){return this.aqD()},
Lb(d,e,f,g,h,i,j,k,l){return this.aqD()}}
B.bID.prototype={
pX(d,e){var w=this.a
this.a=w+e},
gD(d){return this.a.length},
n(d){return this.a}}
B.aae.prototype={
gG(d){var w,v=this,u=v.b
if(u===$){w=A.e1(v.a)
v.b!==$&&A.ba()
v.b=w
u=w}return u},
u(d,e){var w,v,u,t
if(e==null)return!1
if(this===e)return!0
if(!(e instanceof B.aae)||this.gG(0)!==e.gG(0))return!1
for(w=this.a,v=w.length,u=e.a,t=0;t<v;++t)if(w[t]!==u[t])return!1
return!0},
cb_(d,e,f){var w=Math.min(d,Math.min(e,f))+Math.max(d,Math.max(e,f)),v=this.a[w],u=Math.min(w,510-w),t=new B.btj(v,w,u===0?0:Math.min(v,510-v)/u)
return(t.$1(d)<<16|t.$1(e)<<8|t.$1(f))>>>0}}
B.azJ.prototype={
n(d){return"PdfDest{pageNumber: "+this.a+", command: "+this.b.n(0)+", params: "+A.n(this.c)+"}"},
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e instanceof B.azJ&&e.a===w.a&&e.b===w.b&&B.aqP(e.c,w.c)},
gG(d){return(D.m.gG(this.a)^A.h_(this.b)^A.h_(this.c))>>>0}}
B.pB.prototype={
R(){return"PdfDestCommand."+this.b},
gbK(d){return this.c}}
B.rX.prototype={}
B.Pr.prototype={$iy1:1}
B.wa.prototype={$iy1:1}
B.azK.prototype={$iy1:1}
B.azN.prototype={
n(d){return"PdfException: No password supplied by PasswordProvider."},
$ibw:1}
B.azS.prototype={}
B.azO.prototype={
n(d){var w=this,v=w.d.n(0),u=w.e,t=A.a([],x.s)
if((u&1)!==0)t.push("fixed")
if((u&16)!==0)t.push("roman")
if((u&64)!==0)t.push("script")
return'PdfFontQuery(face: "'+w.a+'", weight: '+w.b+", italic: "+w.c+", charset: "+v+", pitchFamily: "+u+"=["+D.c.a3(t,",")+"])"}}
B.nV.prototype={
R(){return"PdfFontCharset."+this.b},
n(d){return this.b+"("+this.c+")"}}
B.Ps.prototype={}
B.y2.prototype={
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e instanceof B.y2&&e.a===w.a&&J.B(e.b,w.b)&&B.aqP(e.c,w.c)},
gG(d){return(D.b.gG(this.a)^J.aL(this.b)^A.h_(this.c))>>>0}}
B.fP.prototype={}
B.btH.prototype={}
B.Pu.prototype={
R(){return"PdfPageRotation."+this.b}}
B.btg.prototype={
R(){return"PdfAnnotationRenderingMode."+this.b}}
B.E1.prototype={}
B.aak.prototype={
R(){return"PdfPageRenderPriority."+this.b}}
B.IX.prototype={
a61(){return this.a.a61()},
ga6v(d){var w=this.a
return w.ga6v(w)},
gm4(){return this.a.gm4()},
gde(d){var w=this.a
return w.gde(w)},
gbd(d){var w=this.a
return w.gbd(w)},
giS(){return this.a.giS()},
KZ(){return this.a.KZ()},
Lw(d,e,f,g,h,i,j,k,l,m,n,o){return this.a.Lw(d,e,f,g,h,i,j,k,l,m,n,o)},
$ifP:1,
$idRH:1,
gbY(){return this.b}}
B.y3.prototype={}
B.aal.prototype={
gG(d){return D.m.gG(this.b)},
u(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof B.aal&&e.b===this.b},
n(d){return"PdfPageStatusMoved(oldPageNumber: "+this.b+")"},
glm(d){return this.a}}
B.Y3.prototype={
gG(d){return this.b?519018:218159},
u(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof B.Y3&&e.b===this.b},
n(d){return"PdfPageStatusModified(isContentChanged: "+this.b+")"},
glm(d){return this.a}}
B.azR.prototype={
gD(d){return this.c.a},
fR(d,e){var w,v,u=this,t=new A.Y(!1,!1)
if(!u.w.u(0,t)){u.a6(0)
u.w=t}w=u.c
v=w.H(0,e)
if(v!=null){w.m(0,e,v)
w=u.f
if(w.H(0,e))w.E(0,e)}return v},
eX(d,e){var w,v,u,t,s,r,q=this,p=q.fR(0,e.gbY())
if(p!=null)return A.ds(p,x.a)
w=q.d
v=w.h(0,e.gbY())
if(v!=null)return v
u=q.w
t=A.ee()
s=x.a
t.sf1(A.dQT(new B.btQ(e),s).d_(new B.btR(q,e,t,u),new B.btS(q,e,t),s))
s=e.gbY()
r=t.bj()
w.m(0,s,r)
return r},
Ey(d){var w=this,v=w.c.H(0,d)
w.f.H(0,d)
if(v!=null)w.r=w.r-B.e31(v)
w.d.H(0,d)},
q(d){var w,v=this,u=v.f,t=v.c
for(;;){if(!((t.a>16||v.r>8388608)&&u.a!==0))break
w=u.e
if(w==null)A.aF(A.aS("No elements"))
v.Ey(w.a)}},
aHY(d,e){var w,v,u,t,s,r,q=this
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
w.v(0,new A.R(new A.bs(v,t),new B.btN(q),t.i("R<J.E>")))
q.q(0)},
aOO(d,e){var w,v,u,t=this
if(e){w=t.f
w=A.G(w,A.N(w).c)
v=w.length
u=0
for(;u<w.length;w.length===v||(0,A.I)(w),++u)t.Ey(w[u])
w=t.d
w.cZ(w,new B.btO(t))
return}t.c.a6(0)
t.f.a6(0)
t.d.a6(0)
t.r=0},
a6(d){return this.aOO(0,!1)},
bCJ(d,e){var w={},v=e.Q
v===$&&A.f()
w.a=v.length
v=e.y
new A.dW(v,v.$ti.i("dW<1>")).EI(new B.btM(w,this),this.gzj(this))}}
B.btL.prototype={
cbe(d){var w,v=this.a
if(v==null)return
w=d.dd(0)
v.aHY(this.b,w)
this.b=w}}
B.azT.prototype={
u(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof B.azT&&e.a===this.a&&e.b===this.b},
gG(d){return D.m.gG(this.a)^D.m.gG(this.b)}}
B.y4.prototype={
aQf(d){var w=new A.r9(new Float64Array(2))
w.asy(d.a-this.a,d.b-this.b)
return w},
n(d){return"PdfOffset("+A.n(this.a)+", "+A.n(this.b)+")"},
u(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof B.y4&&e.a===this.a&&e.b===this.b},
gG(d){return D.l.gG(this.a)^D.l.gG(this.b)},
aqi(d,e,f){var w=this,v=(f.gm4().a&1)===1,u=v?f.gbd(f):f.gde(f),t=v?f.gde(f):f.gbd(f)
switch(e&3){case 0:return w
case 1:return new B.y4(w.b,u-w.a)
case 2:return new B.y4(u-w.a,t-w.b)
case 3:return new B.y4(t-w.b,w.a)}},
cak(d,e){var w=this,v=(e.gm4().a&1)===1,u=v?e.gbd(e):e.gde(e),t=v?e.gde(e):e.gbd(e)
switch(d&3){case 0:return w
case 1:return new B.y4(u-w.b,w.a)
case 2:return new B.y4(u-w.a,t-w.b)
case 3:return new B.y4(w.b,t-w.a)}}}
B.j4.prototype={
gbl(){var w=this
return new B.y4((w.a+w.c)/2,(w.b+w.d)/2)},
aP6(d,e,f){var w=this
return d>=w.a-f&&d<=w.c+f&&e>=w.d-f&&e<=w.b+f},
c_t(d){var w,v,u=this,t=d.a,s=d.b
if(u.aP6(t,s,0))return 0
w=D.l.U(t,u.a,u.c)-t
v=D.l.U(s,u.d,u.b)-s
return w*w+v*v},
aqi(d,e,f){var w=this,v=(f.gm4().a&1)===1,u=v?f.gbd(f):f.gde(f),t=v?f.gde(f):f.gbd(f)
switch(e&3){case 0:return w
case 1:return new B.j4(w.d,u-w.a,w.b,u-w.c)
case 2:return new B.j4(u-w.c,t-w.d,u-w.a,t-w.b)
case 3:return new B.j4(t-w.b,w.c,t-w.d,w.a)}},
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e instanceof B.j4&&e.a===w.a&&e.b===w.b&&e.c===w.c&&e.d===w.d},
gG(d){var w=this
return D.l.gG(w.a)^D.l.gG(w.b)^D.l.gG(w.c)^D.l.gG(w.d)},
n(d){var w=this
return"PdfRect(left: "+A.n(w.a)+", top: "+A.n(w.b)+", right: "+A.n(w.c)+", bottom: "+A.n(w.d)+")"}}
B.Pt.prototype={
u(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof B.Pt&&e.a===this.a&&B.aqP(e.b,this.b)},
gG(d){return A.aP(this.a,this.b.length,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.k0.prototype={
M8(d){var w,v,u,t,s,r=this
if(d===r.b.length)return J.aq(r.d.a)
w=r.d
v=B.ePl(w,A.dJh(B.eUt(),x.mq),new B.btT(),new B.qN(r,d,0,C.dnU,C.ac5,C.H8))
u=w.a
t=J.P(u)
if(v>t.gD(u))return-1
if(v===t.gD(u)){if(w.gD(0)===0)return-1
s=w.gam(w)
if(d>=s.b+s.c)return-1
return v-1}if(d<t.cN(u,v).b)return v-1
return v},
ars(d){var w=this.M8(d)
if(w<0||w>=J.aq(this.d.a))return null
return J.od(this.d.a,w)},
a4R(d,e,f){return this.bTV(0,e,!0)},
bTV(d,e,f){var $async$a4R=A.h(function(g,h){switch(g){case 2:r=u
w=r.pop()
break
case 1:s.push(h)
w=t}for(;;)switch(w){case 0:e=e.toLowerCase()
p=q.b.toLowerCase()
o=D.b.hL(e,p)
n=new A.aTm(o.a,o.b,o.c)
case 3:if(!n.t()){w=4
break}m=n.d
l=m.a
k=l+m.c.length
if(l===k){w=3
break}w=5
u=[1]
return A.id(A.v1(new B.pC(q,l,k)),$async$a4R,v)
case 5:w=3
break
case 4:case 1:return A.id(null,0,v)
case 2:return A.id(s.at(-1),1,v)}})
var w=0,v=A.aYO($async$a4R,x.pc),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k
return A.aZ3(v)},
Fu(d,e){var w=d<e,v=w?d:e,u=w?e:d
if(v<0||u>this.b.length)throw A.y(A.k1("Indices out of range: "+v+", "+u+" for fullText length "+this.b.length+"."))
return new B.pC(this,v,u+1)},
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e instanceof B.k0&&e.a===w.a&&e.b===w.b&&B.aqP(e.c,w.c)&&B.aqP(e.d,w.d)},
gG(d){var w=this
return A.aP(w.a,w.b,w.c.length,J.aq(w.d.a),D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.lD.prototype={
R(){return"PdfTextDirection."+this.b}}
B.qN.prototype={
gd1(d){var w=this.b
return D.b.Z(this.a.b,w,w+this.c)},
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e.b===w.b&&e.d.u(0,w.d)&&B.aqP(e.e,w.e)&&e.gd1(0)===w.gd1(0)},
gG(d){return D.m.gG(this.b)^this.d.gG(0)^D.b.gG(this.gd1(0))},
gD(d){return this.c}}
B.pC.prototype={
gzh(d){return B.Y5(this.a.c,this.c,this.b)},
gaRd(){var w=this.a,v=w.M8(this.b)
if(v<0||v>=J.aq(w.d.a))return null
return J.od(w.d.a,v)},
gaTe(){var w=this.a,v=w.M8(this.c-1)
if(v<0||v>=J.aq(w.d.a))return null
return J.od(w.d.a,v)},
aQG(){return new A.jb(this.c_U(),x.be)},
c_U(){var w=this
return function(){var v=0,u=1,t=[],s,r,q,p,o,n,m,l,k,j
return function $async$aQG(d,e,f){if(e===1){t.push(f)
v=u}for(;;)switch(v){case 0:n=w.a
m=w.b
l=n.M8(m)
k=w.c
j=n.M8(k-1)
n=n.d.a,s=J.cU(n),r=l
case 2:if(!(r<=j)){v=4
break}q=s.cN(n,r)
p=q.b
o=q.c
if(p+o<=m||k<=p){v=3
break}v=5
return d.b=new B.aam(q,Math.max(m-p,0),Math.min(k-p,o)),1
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
B.aam.prototype={
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e instanceof B.aam&&e.a.u(0,w.a)&&e.b===w.b&&e.c===w.c},
gG(d){return this.a.gG(0)^D.m.gG(this.b)^D.m.gG(this.c)}}
B.buc.prototype={}
B.aeb.prototype={
sD(d,e){A.aF(A.bP("Cannot modify the length of an unmodifiable list"))},
h(d,e){return this.a[e+this.b]},
m(d,e,f){return A.aF(A.bP("Cannot modify an unmodifiable list"))},
gS(d){var w=this.a,v=this.b,u=v+this.c
A.im(v,u,w.length,null,null)
w=A.c3(w,v,u,A.a2(w).c)
return new A.bk(w,w.gD(0),w.$ti.i("bk<at.E>"))},
gD(d){return this.c}}
var z=a.updateTypes(["~()","A(kg)","a9<~>()","bH(a80)","A(fP)","~(a1G)","A(Pp)","~(y1)","~(c)","~(y7)","a9<zP>()","U(D,fP,B3,U)","y2(@)","~(mA)","A(mG)","Ks()","R8()","o(kg)","~(L<y2>,o)","Oq(D,cd<U>,cd<U>)","~(rX?)","~(qL,A)","Lu(D,o,o?)","cV(D,Q,du?,qL)","hU(D)","a9<~>(L<+fim,inicio,linha,trecho(o,o,o,c)>)","~(o,o,o,c)","QQ(D)","Ro(D)","Rk(D)","ZX(D)","a_0(D)","QP(D)","o(kg,kg)","A(I8)","~(I8)","c(kg)","mG()","o(aU<o,mG>,aU<o,mG>)","a9<HE?>()","a9<L<mG>>(oj)","Rp(D)","E0(qL)","IV()","a9<IW?>()","a9<Ps?>()","o(o,hw)","~(y8)","V<fP,o>()","LR(@)","j4(@)","~(yk)","~(Ep)","~(t3)","~(y9)","~(y6)","aU<o,fP>(fP)","A(o,+autoDetect,links,page(A,L<e30>,fP))","A(o,e7k)","Qh(D,ht(ht))","ht(ht)","A(+index,pageNumber,text(a_j,o,C3<k0>))","A(k0,L<+bounds,direction,text(j4,lD,c)>)","~(Hr,ag,fP)","a9<bH>(rX)","L<kg>(o,o,o,o)","a9<k0?>(rX)","E2()","A(aU<o,re<U>>)","o(aU<o,re<U>>)","A(aU<o,re<uw>>)","o(aU<o,re<uw>>)","L<E1>()","A(q4?,fP)","A(q4)","o(o,q4)","h1(h1,LQ)","0^(0^)<Q?>","~(Y1)","o(aU<o,q4>,aU<o,q4>)","o(+page,rect,scale(fP,ag,U),+page,rect,scale(fP,ag,U))","A(+page,rect,scale(fP,ag,U))","a9<k0?>()","A(uw)","m?(v?,v?,Pv)","v?(ao?,ag,ag?,nd?,v{margin:U,marginOnBottom:U?,marginOnTop:U?})","A(bc)","A(nd,B3,B4)","m?(D,nd,Pw)","ag(nd,B4,v)","m(D,nd,B4,m,ao,v,v)","m?(D,aan)","A(o,o,rX?)","~(wa)","~(pC)","A(qN)","A(pB)","pB()","A(y1)","y3(y1)","~(fP?)","~(y3)","~({keepPinned:A})","a9<k0>()","k0(k0)","A(o,a9<k0>)","o(o,qN)","o(qN,qN)","lD(r9)","lD(o,o)","~(o,o,lD,j4{isNewLine:A,isSpace:A})","o(o,o,lD,j4)","L<+dir,end,start(lD,o,o)>(o,o)","a9<@>()","c(c)","m(D,Q,du?,qL)","A(aap,an,A)"])
B.b8g.prototype={
$1(d){return x.f.b(d)?A.bR(d,x.N,x.z):D.bI},
$S:432}
B.b8j.prototype={
$1(d){return d.c.length!==0||J.cf(d.a)},
$S:1202}
B.b8k.prototype={
$1(d){return d.b.length!==0||d.a.length!==0},
$S:1203}
B.b8i.prototype={
$1(d){return J.aq(d)===this.a.length},
$S:174}
B.dFh.prototype={
$0(){var w=0,v=A.l(x.o),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i
var $async$$0=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
l=q.a
k=q.b
w=7
return A.b(A.D6("artigo_estudo_conteudo/"+l+"/"+k),$async$$0)
case 7:p=e
if(x.f.b(p)){o=B.dPT(A.bR(p,x.N,x.z))
if(o.gnD()){$.dU_.m(0,q.c,o)
B.apT(l,k)
u=o
r=[1]
w=5
break}}w=8
return A.b(B.apT(l,k),$async$$0)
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
$.e8K.H(0,q.c)
w=r.pop()
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$0,v)},
$S:z+39}
B.ctd.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=A.cA(d,D.bv)
k=k==null?l:k.gc_()
w=(k==null?D.aT:k).aW(0,1)
k=e.b
v=k>=560&&w<=1.15
u=A.a([],x.mo)
for(t=this.a,s=t.c.f,r=s.length,t=t.d,q=0;q<s.length;s.length===r||(0,A.I)(s),++q){p=s[q]
o=new A.ap(20,20)
n=new A.as(D.f.j(0.09),1,D.D,-1)
u.push(A.r(l,E.jo(p,l,l,new A.t(!0,I.kj,l,l,l,l,t,D.p,l,l,l,l,1.5,l,l,l,l,l,l,l,l,l,l,l,l,l),l),D.h,l,l,new A.u(D.y,l,new A.bq(n,n,n,n),new A.ay(o,o,o,o),l,l,D.k),l,l,l,l,D.ek,l,l,l))}if(!v){k=x.p
t=A.a([],k)
for(m=0;m<u.length;++m){s=A.a([],k)
if(m>0)s.push(D.z)
s.push(u[m])
D.c.v(t,s)}return A.x(t,D.av,l,D.d,D.e,0,D.i)}t=A.a([],x.p)
for(s=u.length,k=(k-12)/2,q=0;q<u.length;u.length===s||(0,A.I)(u),++q)t.push(new A.aa(k,l,u[q],l))
return A.cv(D.az,t,D.aM,l,12,12)},
$S:431}
B.bk2.prototype={
$2(d,e){var w,v,u=null,t=e.b,s=D.l.U(t*0.74,220,360),r=this.a,q=r.gPU(),p=x.O,o=this.b
if(o.length===0){r=r.gPU()
r=A.aR(A.x(A.a([C.a3c,D.z,A.d("Imagem do exemplo ainda n\xe3o gerada para esta lei.",u,u,u,u,u,C.e2t,D.I,u,u)],x.p),D.j,u,D.d,D.E,0,D.i),u,new A.z("exemplo-sem-imagem-"+r,p),u)}else{w=r.gPU()
w=new B.aeJ(new A.nR(o,D.cQ,D.x,D.m.U(D.l.ab(t*2),480,1080),D.jd,"Cena que representa o exemplo do "+r.gaIE(),u,C.XA,u),new A.z("zoom-cena-exemplo-"+w,p))
r=w}o=D.nc.j(0.88)
w=A.p(999)
v=x.p
return new A.aa(u,s,new A.aN(D.U,u,D.bZ,D.v,A.a([new A.fX(D.f,!0,u,new A.z("exemplo-fundo-branco-"+q,p)),new A.C(C.b2n,r,u),A.be(u,new B.qn(A.r(u,A.M(A.a([new B.Yy(A.al(A4.md,D.f,u,u,u,15),u),new A.aa(6,u,u,u),A.d("CENA DO EXEMPLO",u,u,u,u,u,A.ae(u,u,D.f,u,u,u,u,u,u,u,u,11,u,u,D.Y,u,1,!0,u,0.7,u,u,u,u,u,u),u,u,u)],v),D.j,u,D.d,D.E,0,u,u),D.h,u,u,new A.u(o,u,u,w,u,u,D.k),u,u,u,u,Al.h3,u,u,u),0,u),u,u,14,u,14,u)],v),u),u)},
$S:178}
B.bUp.prototype={
$3(d,e,f){return A.hQ(D.x,f,null,e,null,null)},
$S:181}
B.bfx.prototype={
$2(d,e){return d+e.d.length},
$S:z+46}
B.bfy.prototype={
$2(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=a2.b>=720,i=this.a,h=i.goQ(),g=i.gvw(),f=x.O,e=j?30:18,d=j?30:18,a0=A.p(6)
a0=A.db(D.a8,A.r(k,A.d(i.d.toUpperCase(),k,1,k,k,!1,C.awA,k,k,k),D.h,k,k,new A.u(D.qg,k,k,a0,k,k,D.k),k,k,k,k,D.fJ,k,k,k),D.h,D.aL)
w=i.goQ()
v=i.gvw()
u=A.p(18)
t=x.V
s=A.a([new A.bv(0,D.ap,D.o.j(0.22),D.rF,22)],t)
r=x.p
v=A.a([new A.bW(D.a8,k,k,a0,k),D.a7,new B.qn(A.r(k,A.d(i.e,k,k,k,k,k,A.ae(k,k,D.f,k,k,k,k,k,k,k,k,j?25:21,k,k,D.p,k,1.28,!0,k,k,k,k,k,k,k,k),k,k,k),D.h,k,k,new A.u(D.o,k,k,u,s,k,D.k),k,k,new A.z("titulo-central-folha-"+w+"-"+v,f),k,C.b4_,k,k,1/0),0,k)],r)
a0=i.f
if(a0.length!==0)D.c.v(v,A.a([D.a7,A.d(a0,k,k,k,k,k,A.ae(k,k,C.CA,k,k,k,k,k,k,k,k,D.l.U(i.w,14,17),k,k,D.p,k,1.5,!0,k,k,k,k,k,k,k,k),k,k,k)],r))
v.push(D.z)
a0=i.Q
v.push(A.cv(D.az,A.a([A.d(a0,k,k,k,k,k,A.ae(k,k,C.CA,k,k,k,k,k,k,k,k,12.5,k,k,D.p,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),C.bva,A.d(i.gavX(),k,k,k,k,k,C.dXI,k,k,k)],r),D.fm,k,2,2))
if(i.z){w=i.goQ()
u=i.gvw()
s=A.p(24)
q=A.ah(D.c6.j(0.48),1.2)
t=A.a([new A.bv(0,D.ap,D.C.j(0.34),D.h8,26),new A.bv(0,D.ap,D.o.j(0.13),D.fP,30)],t)
p=A.p(17)
o=i.gavX()
if(i.gavZ().length===0)n=A.r(D.x,C.aXj,D.h,k,k,k,k,k,new A.z("personagem-sem-imagem-"+i.goQ(),f),k,k,k,k,k)
else{n=i.goQ()
m=i.gvw()
m=new B.aeJ(new A.nR(i.gavZ(),D.cQ,D.x,960,D.jd,k,k,C.XA,new A.z("personagem-folha-"+i.goQ(),f)),new A.z("zoom-foto-folha-"+n+"-"+m,f))
n=m}a0=A.dE(p,new Ah.j_(1.3333333333333333,new A.fX(D.f,!0,A.by(k,k,k,n,!1,k,k,k,!1,k,!1,k,k,k,k,k,k,k,k,k,k,k,"Personagem do mapa: cena do "+o+" de "+a0,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,D.a6,k),k),k),D.a1,k)
o=i.goQ()
n=A.p(999)
p=A.ah(D.qg,1.6)
m=i.at
D.c.v(v,A.a([D.bK,new B.qn(A.r(k,A.x(A.a([a0,new A.C(K.a0F,A.M(A.a([C.bvK,D.ip,C.b7S,D.ad,new B.Yy(A.r(D.x,A.d(m==null?""+i.c+"\xba":m,k,k,k,k,k,C.TU,D.I,k,k),D.h,k,C.aHr,new A.u(K.jH,k,p,n,k,k,D.k),k,k,new A.z("selo-folha-"+o,f),k,A1.kv,k,k,k),k)],r),D.j,k,D.d,D.e,0,k,k),k)],r),D.av,k,D.d,D.e,0,D.i),D.h,k,k,new A.u(U.oK,k,q,s,t,k,D.k),k,k,new A.z("moldura-foto-folha-"+w+"-"+u,f),k,D.dQ,k,k,k),1,k)],r))}a0=i.y
if(a0!=null)D.c.v(v,A.a([D.bK,a0],r))
v.push(D.aE)
v.push(new B.qn(i.bKp(),1,k))
v.push(D.bK)
a0=A.be(14,A.eW(k,k,k,new B.aKi(k),D.b_),k,k,10,k,14,2)
w=A.a([],r)
for(u=i.r,l=0;l<u.length;){t=A.a([],r)
if(l>0)t.push(D.aE)
s=i.bIm(l)
q=D.m.a4(l,6);++l
t.push(new A.aN(D.U,k,D.Z,D.h,A.a([new A.C(K.a0A,new B.qn(s,q,k),k),new A.e0(0,8,k,k,k,k,new A.aV(D.F,D.d,D.e,D.j,k,D.i,k,0,A.a([new B.qn(A.r(D.x,A.d(""+l,k,k,k,k,k,C.TU,k,k,k),D.h,k,k,K.tE,k,22,k,k,k,k,k,22),q,k),new A.Ad(new B.aSL(k),k,K.atl,k,k)],r),k),k)],r),k))
D.c.v(w,t)}v.push(new A.aN(D.U,k,D.Z,D.v,A.a([a0,A.x(w,D.av,k,D.d,D.e,0,D.i)],r),k))
i=i.x
if(i!=null)D.c.v(v,A.a([D.d1,i],r))
return A.r(k,A.x(v,D.av,k,D.d,D.e,0,D.i),D.h,k,k,C.aIN,k,k,new A.z("folha-mapa-artigo-"+h+"-"+g,f),k,new A.O(e,20,d,24),k,k,1/0)},
$S:247}
B.bfv.prototype={
$2(d,e){var w=null
return A.M(A.a([A.al(d,D.c6,w,w,w,15),Bk.iT,A.d(e,w,1,w,w,!1,C.dTW,w,w,w)],x.p),D.j,w,D.d,D.E,0,w,w)},
$S:291}
B.bfw.prototype={
$2$cabecalho(d,e){var w=null,v=e?D.f:D.a5,u=D.l.U(this.a.w,14,17)
return new A.C(Cn.a_E,A.d(d,w,w,w,w,w,A.ae(w,w,v,w,w,w,w,w,w,w,w,u-2,w,w,D.p,w,1.4,!0,w,w,w,w,w,w,w,w),w,w,w),w)},
$1(d){return this.$2$cabecalho(d,!1)},
$S:290}
B.dxJ.prototype={
$1(d){return d.a.length!==0},
$S:z+86}
B.bly.prototype={
$0(){var w=this.a
return w.d.$1(w.c[this.b])},
$S:0}
B.dDp.prototype={
$1(d){var w=null,v=x.p,u=A.M(A.a([C.b7c,A.b5(w,w,w,w,Bh.eb,w,C.f8V,new B.dDo(d),w,w,w,"Fechar",w)],v),D.j,w,D.d,D.e,0,w,w),t=this.a,s=t.b,r=A.cv(D.az,A.a([B.aZ0(B.bSf(s),B.adU(s)),B.aZ0("Import\xe2ncia "+B.dR4(t.c).toLowerCase(),D.f)],v),D.aM,w,7,7),q=B.adU(s).j(0.18),p=A.p(16)
s=A.ah(B.adU(s).j(0.55),1)
return A.cg(!0,A.dF(new A.C(C.b4n,A.x(A.a([u,r,D.a7,A.r(w,A.d(t.a,w,w,w,w,w,C.e4e,w,w,w),D.h,w,w,new A.u(q,w,s,p,w,w,D.k),w,w,w,w,D.hO,w,w,1/0),D.a7,A.d(t.d,w,w,w,w,w,A.ae(w,w,D.f.j(0.86),w,w,w,w,w,w,w,w,15.5,w,w,w,w,1.6,!0,w,w,w,w,w,w,w,w),w,w,w),D.a7,A.d("Este grifo j\xe1 vem pronto e n\xe3o altera os grifos que voc\xea fez com a canetinha.",w,w,w,w,w,A.ae(w,w,D.f.j(0.58),w,w,w,w,w,w,w,w,12.5,w,w,w,w,1.45,!0,w,w,w,w,w,w,w,w),w,w,w)],v),D.n,w,D.d,D.E,0,D.i),w),w,D.G,w,w,w,w,!1,D.B),D.W,!1)},
$S:46}
B.dDo.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
B.bcV.prototype={
$3(d,e,f){var w=null
return A.fC(A.hl(A.hQ(D.aN,f,w,0.985+0.015*e,w,w),new A.v(0,14*(1-e))),w,e)},
$S:73}
B.cw_.prototype={
$2(d,e){var w=this.a.gqc().x
w===$&&A.f()
return A.hQ(D.x,e,null,1+0.06*D.f9.ar(0,w),null,null)},
$S:93}
B.cg0.prototype={
$2(d,e){var w,v,u,t,s,r,q=null,p=A.cA(d,D.bv)
p=p==null?q:p.gc_()
w=(p==null?D.aT:p).aW(0,1)
p=e.b
if(!(p>=560&&w<=1.15)){p=x.p
v=A.a([],p)
for(u=this.a.c,t=0;t<u.length;++t){s=A.a([],p)
if(t>0)s.push(D.z)
s.push(u[t])
D.c.v(v,s)}return A.x(v,D.av,q,D.d,D.e,0,D.i)}v=A.a([],x.p)
for(u=this.a.c,s=u.length,p=(p-12)/2,r=0;r<u.length;u.length===s||(0,A.I)(u),++r)v.push(new A.aa(p,q,u[r],q))
return A.cv(D.az,v,D.aM,q,12,12)},
$S:431}
B.c3Z.prototype={
$3(d,e,f){return A.fC(A.hl(f,new A.v(0,10*(1-e))),null,e)},
$S:73}
B.c_b.prototype={
$2(d,e){var w,v,u,t,s,r=null
if(!(e.b<560)){w=A.cA(d,D.bv)
w=w==null?r:w.gc_()
v=(w==null?D.aT:w).aW(0,1)>1.3}else v=!0
w=this.a
u=w.c
t=new B.aih(u,w.e,w.f,w.r,r)
s=new B.aih(u,w.w,w.x,w.y,r)
if(v)return A.x(A.a([t,C.de0,s],x.p),D.av,r,D.d,D.e,0,D.i)
return A.M(A.a([A.Z(t,1),C.dfx,A.Z(s,1)],x.p),D.n,r,D.d,D.e,0,r,r)},
$S:129}
B.cg6.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=A.cA(d,D.bv)
o=o==null?p:o.gc_()
w=(o==null?D.aT:o).aW(0,1)>1.3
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
q=q<u.length?u[q]:D.b5
s.push(new A.aV(D.F,D.d,D.e,D.n,p,D.i,p,0,A.a([new A.aO(1,D.P,r,p),D.V,new A.aO(1,D.P,q,p)],o),p))
D.c.v(v,s)}return A.x(v,D.j,p,D.d,D.e,0,D.i)},
$S:100}
B.c4_.prototype={
$3(d,e,f){return A.fC(A.hl(f,new A.v(0,10*(1-e))),null,e)},
$S:73}
B.dos.prototype={
$0(){return A.ad(this.a,!1).dc()},
$S:0}
B.dot.prototype={
$2(d,e){var w=x.e
return new A.e7(e,!1,A.hP(d,new A.b1(e,new A.aZ(C.dcD,D.N,w),w.i("b1<bu.T>")),null,!0),null)},
$S:83}
B.dor.prototype={
$0(){var w=this.a
return w.l(new B.doq(w,this.b))},
$S:0}
B.doq.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.czn.prototype={
$2(d,e){var w,v,u,t=null,s=e.b>=560,r=x.p,q=A.a([A.Z(C.e7W,s?4:1)],r)
if(s)D.c.v(q,A.a([Au.rX,C.b6A],r))
q=A.a([A.M(q,D.j,t,D.d,D.e,0,t,t),D.X],r)
for(w=this.a.c.f,v=0;v<w.length;v=u){u=v+1
D.c.v(q,A.a([new B.aMZ(u,w[v],s,t),D.z],r))}return A.x(q,D.j,t,D.d,D.e,0,D.i)},
$S:100}
B.dEm.prototype={
$1(d){return D.b.q(d)},
$S:7}
B.dEn.prototype={
$1(d){return d.length!==0},
$S:1}
B.dEo.prototype={
$1(d){return!S.eb0(d)},
$S:1}
B.bio.prototype={
$1(d){var w=this.a,v=w.h(0,"color")
w=v==null?w.h(0,"cor"):v
return d.b===A.n(w==null?"":w)},
$S:289}
B.bip.prototype={
$0(){var w=this.a,v=w.h(0,"color")
w=v==null?w.h(0,"cor"):v
w=C.cT1.h(0,A.n(w==null?"":w))
if(w==null)w="amarelo"
return new A.aU(w,"",x.gc)},
$S:1212}
B.biq.prototype={
$1(d){var w,v,u,t,s
for(w=A.n(d).split(","),v=w.length,u=this.a,t=0;t<v;++t){s=D.b.q(w[t])
if(s.length!==0&&!D.c.k(u,s))u.push(s)}},
$S:20}
B.dDu.prototype={
$3(d,e,f){return new B.Oq(this.a,null)},
$C:"$3",
$R:3,
$S:z+19}
B.dDv.prototype={
$4(d,e,f,g){var w=x.e
return A.hP(g,new A.b1(A.dm(D.aA,e,null),new A.aZ(D.lE,D.N,w),w.i("b1<bu.T>")),null,!0)},
$S:102}
B.cfC.prototype={
$1(d){return d.toLowerCase()===this.a.toLowerCase()},
$S:1}
B.cfD.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.cfH.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
B.cfI.prototype={
$0(){var w=this.a
return w.l(new B.cfG(w,this.b))},
$S:0}
B.cfG.prototype={
$0(){return this.a.f=this.b.a},
$S:0}
B.cfJ.prototype={
$0(){var w=this.a
return w.l(new B.cfF(w,this.b))},
$S:0}
B.cfF.prototype={
$0(){var w=this.a,v=w.gJb(),u=A.a2(v).i("R<1>")
v=A.G(new A.R(v,new B.cfE(this.b),u),u.i("J.E"))
return w.r=v},
$S:0}
B.cfE.prototype={
$1(d){return d!==this.a},
$S:1}
B.cfK.prototype={
$0(){var w=this.a
return w.a1d(w.e.a.a)},
$S:0}
B.cfL.prototype={
$1(d){return d.toLowerCase()===this.a.toLowerCase()},
$S:1}
B.cfM.prototype={
$0(){return this.a.a1d(this.b)},
$S:0}
B.cfN.prototype={
$0(){var w=this.a.gaAj()
A.ad(this.b,!1).aH(new B.abM(C.Vv,w))
return null},
$S:0}
B.cfO.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
B.cfP.prototype={
$0(){var w=this.a,v=w.e.a.a
if(D.b.q(v).length!==0)w.a1d(v)
w=w.gaAj()
A.ad(this.b,!1).aH(new B.abM(C.aAf,w))},
$S:0}
B.dKq.prototype={
$4(d,e,f,g){var w,v,u,t,s,r,q=A.a([],x.Z)
for(w=this.b,v=this.a,u=d;u<=f;++u){t=u===d?e:0
s=u===f?g:w[u].length
if(s>t){r=v.a
if(r==null)r="amarelo"
q.push(new B.kg(u,t,s,r,D.b.Z(w[u],t,s),"voz","",D.t))}}return q},
$S:z+65}
B.dKo.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=d.length
if(i===0)return j
for(w=this.a,v=0;v<w.length;++v){u=B.dBI(w[v])
t=D.b.cd(u.b,d)
if(t>=0){w=u.a
s=w[t]
return new A.ake([w[t+i-1]+1,s,v,v])}}r=B.dBI(D.c.a3(w," "))
q=D.b.cd(r.b,d)
if(q<0)return j
s=r.a
p=s[q]
o=s[q+i-1]+1
for(n=j,m=0,l=0,v=0;v<w.length;++v){i=w[v].length
k=m+i
if(n==null&&p<=k){l=D.m.U(p-m,0,i)
n=v}if(o<=k){n.toString
return new A.ake([D.m.U(o-m,0,w[v].length),l,n,v])}m=k+1}return j},
$S:1213}
B.dKp.prototype={
$1(d){return d.length!==0},
$S:1}
B.dO2.prototype={
$1(d){var w=d.b
return w==null?"":w},
$S:421}
B.dNJ.prototype={
$1(d){var w=d.b
return w==null?"":w},
$S:421}
B.dNK.prototype={
$1(d){var w=d.c,v=d.b
return w>v&&v<this.a.length&&w>0},
$S:z+1}
B.dNL.prototype={
$2(d,e){var w,v,u,t,s=null,r=this.a,q=r.length,p=0,o=0
for(;;){if(!(o<q)){w=s
break}v=r[o]
u=v.b
t=p+(u==null?"":u).length
if(d>=p&&d<t){w=v.a
break}++o
p=t}r=w==null
q=r?s:w.w
if(q==null)q=D.p
if(e!=null)r=D.f
else r=r?s:w.b
return A.ae(s,e,r,s,s,s,s,s,s,s,s,s,s,s,q,s,s,!0,s,s,s,s,s,s,s,s)},
$S:1215}
B.dNM.prototype={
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
B.dJX.prototype={
$2(d,e){return d+e},
$S:48}
B.dun.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
B.duo.prototype={
$1(d){var w=A.S("[A-Za-z\xc0-\xff0-9\xa7]",!0,!1,!1,!1)
return w.b.test(d)},
$S:1}
B.dud.prototype={
$0(){var w=this.a,v=this.b
w.x=v.gcn()
w.y=v.gbk(v)
w.z=!1
w.w=w.r=this.c},
$S:0}
B.due.prototype={
$0(){var w,v=this
if(v.b)v.a.z=!0
w=v.c
if(w!=null)v.a.w=w},
$S:0}
B.dug.prototype={
$0(){var w=this.a
w.at=this.b
w.as=this.c},
$S:0}
B.duh.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new B.duf(w))},
$S:0}
B.duf.prototype={
$0(){return this.a.as=-1},
$S:0}
B.duc.prototype={
$2(d,e){return D.aS},
$S:11}
B.dub.prototype={
$2(d,e){var w,v=this,u=null,t=e===v.a.a,s=A.p(999),r=v.b,q=r.a.w?u:new B.dua(r,e,v.c),p=t?D.o:D.f.j(0.07),o=A.p(999),n=A.ah(t?D.o:D.f.j(0.1),1),m=v.c[e]
if(t)r=D.f
else{w=D.f.j(r.a.w?0.35:0.68)
r=w}return A.az(!1,s,!0,A.iE(D.x,A.d(m.b,u,u,u,u,u,A.ae(u,u,r,u,u,u,u,u,u,u,u,12,u,u,D.p,u,1,!0,u,u,u,u,u,u,u,u),u,u,u),u,D.d9,new A.u(p,u,n,o,u,u,D.k),A0.e4,u,u,u,u,D.qH,u,u),u,!0,u,u,u,u,new A.z("parte-artigo-"+e,x.O),u,u,u,u,u,u,q,u,u,u,u,u,u,u)},
$S:207}
B.dua.prototype={
$0(){var w=this.b
return this.a.a12(w,this.c[w].a)},
$S:0}
B.dut.prototype={
$1(d){var w,v=this
if(v.a[d].c)return v.b.bYU(D.bS.j(0.2),Av.ou,v.c-1,D.bA)
w=v.d
if(w>=0&&d!==w)return v.b.ck(D.f.j(0.48))
return v.b},
$S:1216}
B.dus.prototype={
$1(d){var w,v,u,t=this,s=null,r=t.b,q=t.c,p=r.$1(q),o=x.k,n=A.a([],o),m=q===0
if(m)D.c.v(n,A.a([A.bA(s,s,s,s,s,s,s,s,s,C.TD,t.d),A.bA(s,s,s,s,s,s,s,s,s,A.ae(s,s,D.f.j(0.6),s,s,s,s,s,s,s,s,s,s,s,D.p,s,s,!0,s,s,s,s,s,s,s,s)," \u2014 ")],o))
o=t.e[q]
w=t.f
w=A.G(new A.R(w,new B.dup(q),A.a2(w).i("R<1>")),x.dm)
v=t.r
D.c.v(w,new A.R(v,new B.duq(q),A.a2(v).i("R<1>")))
v=t.a.a.at
D.c.v(w,new A.R(v,new B.dur(q),A.a2(v).i("R<1>")))
D.c.v(n,B.dXd(o.a,D.bT,w))
u=A.bA(n,s,s,s,s,s,s,s,s,p,s)
p=m?C.fdl:s
return A.eF(u,p,s,s,r.$1(q),s)},
$S:1217}
B.dup.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.duq.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.dur.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.dum.prototype={
$2(d,e){var w=this,v=null,u=w.a
return A.w_(D.jf,w.r,v,v,new B.duj(u),v,v,v,v,new B.duk(u,w.b,w.c,w.d,w.e,w.f,d,e))},
$S:1218}
B.duj.prototype={
$1(d){var w=this.a
w.b=d.geG()
w.a=new A.aK(Date.now(),0,!1)},
$S:86}
B.duk.prototype={
$1(a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.a,d=e.b,a0=e.a
e.a=e.b=null
if(d==null||a0==null)return
if(a1.geG().al(0,d).gdX()>14)return
if(D.m.ah(new A.aK(Date.now(),0,!1).cX(a0).a,1000)>450)return
e=g.c
w=B.a3Q(e)
v=g.d
u=v==null
t=u?0:v.length+3
s=x.k
r=A.a([],s)
if(!u)D.c.v(r,A.a([A.bA(f,f,f,f,f,f,f,f,f,C.TD,v),C.auS],s))
v=g.b
u=v.a.r
s=g.f
q=A.a2(u).i("R<1>")
u=A.G(new A.R(u,new B.dui(s),q),q.i("J.E"))
D.c.v(r,B.dXd(e,D.bT,u))
e=A.bA(r,f,f,f,f,f,f,f,f,g.e,f)
u=g.r
r=u.a_(x.in).w
u=A.cA(u,D.bv)
u=u==null?f:u.gc_()
p=A.o1(f,D.cn,f,f,f,e,D.ag,r,f,u==null?D.aT:u,D.bP)
p.V4(g.w.b)
e=w.length
o=D.m.U(p.fI(a1.geG()).a-t,0,e)
if(o===e&&o>0)--o
if(e===0)return
n=new B.dul()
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
$S:142}
B.dui.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.dul.prototype={
$1(d){var w=A.S("[A-Za-z\xc0-\xff0-9\xa7]",!0,!1,!1,!1)
return w.b.test(d)},
$S:1}
B.ctl.prototype={
$4(d,e,f,g){return this.a.b7(A.d2(new A.ag(d,e,d+f,e+g),D.RW),this.b)},
$S:1219}
B.b3F.prototype={
$1(d){return d.gnD()},
$S:z+6}
B.dAx.prototype={
$1(d){return d.gnD()},
$S:z+6}
B.dAy.prototype={
$1(d){return d.gnD()},
$S:z+6}
B.dFc.prototype={
$0(){var w=0,v=A.l(x.T),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h
var $async$$0=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
k=q.a
j=q.b
w=7
return A.b(A.D6("aulas_artigo/"+k+"/"+j),$async$$0)
case 7:p=e
o=B.aYI(p,"cache",D.cw,"")
if(o.gnD()){$.dy7.m(0,q.c,o)
B.TL(k,j)
u=o
r=[1]
w=5
break}w=8
return A.b(B.TL(k,j),$async$$0)
case 8:n=e
if(n.gnD()){u=n
r=[1]
w=5
break}w=9
return A.b(B.aYn(k,q.d),$async$$0)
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
k=B.aYn(q.a,q.d)
u=k
r=[1]
w=5
break
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
$.e8J.H(0,q.c)
w=r.pop()
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$0,v)},
$S:z+10}
B.cNO.prototype={
$0(){var w=this.a.a,v=w.d
return B.eKr(w.e,w.r,v)},
$S:z+10}
B.cNP.prototype={
$0(){var w=this.b
w.e=this.a.a
w.f=!1},
$S:0}
B.cNQ.prototype={
$1(d){var w=null,v=A.p(16)
return A.r(w,w,D.h,w,w,new A.u(D.y,w,A.ah(D.a0,1),v,w,w,D.k),w,d,w,w,w,w,w,w)},
$S:1220}
B.cNR.prototype={
$0(){return this.a.bF6(this.b)},
$S:0}
B.cNS.prototype={
$0(){var w=this.a
return w.aE_(w.r-1)},
$S:0}
B.cNT.prototype={
$0(){var w=this.a.c
w.toString
return A.dy(w)},
$S:0}
B.cNU.prototype={
$0(){var w=this.a
return w.aE_(w.r+1)},
$S:0}
B.cNW.prototype={
$0(){return A.dy(this.a)},
$S:0}
B.cNY.prototype={
$1(d){var w=this.a
return w.l(new B.cNV(w,d))},
$S:29}
B.cNV.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.cNX.prototype={
$2(d,e){return this.a.bdy(this.b.b[e],e,this.c)},
$S:23}
B.dtj.prototype={
$0(){return A.dy(this.a)},
$S:0}
B.dtk.prototype={
$0(){var w=this.a.a
return Ct.Qo(w.d+"\nhttps://www.youtube.com/watch?v="+w.c,null)},
$S:0}
B.dJV.prototype={
$1(d){return d.c>d.b&&d.f!=="ia"},
$S:z+1}
B.dyt.prototype={
$1(d){return A.n(d.dr(1))+A.n(d.dr(2))},
$S:14}
B.dys.prototype={
$1(d){return A.n(d.dr(1))+A.n(d.dr(2))},
$S:14}
B.bMU.prototype={
$0(){A.cm("jurisprudencia_profunda")
var w=this.a
return BG.exj(w.w,w.r,w.e,w.d,w.f,w.c)},
$S:z+15}
B.bO6.prototype={
$0(){A.cm("artigo_praticar_cp")
return C6.exM(this.a.c)},
$S:z+16}
B.dfN.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new B.dfM(w))},
$S:25}
B.dfM.prototype={
$0(){return this.a.at=!0},
$S:0}
B.df2.prototype={
$0(){return null},
$S:12}
B.df3.prototype={
$1(d){return null},
$S:16}
B.deR.prototype={
$0(){var w,v,u=this.a
if(u.c==null||this.b!==u.as)return
w=this.b
v=w.Q
v===$&&A.f()
if(v.length<=80)u.bs0()
u.Zy(w)},
$S:12}
B.df_.prototype={
$2(d,e){var w,v,u,t,s,r,q=this
for(u=J.aj(d),t=e+1;u.t();){w=u.gC(u)
s=w.b
r=s==null?null:s.a
v=r==null?0:r
if(D.b.q(w.a).length!==0&&v>=1)q.a.push(new A.aQU(e,v,D.b.q(w.a)))
q.$2(w.c,t)}},
$S:z+18}
B.df0.prototype={
$0(){return this.a.dy=this.b},
$S:0}
B.df1.prototype={
$0(){return this.a.dy=C.ac4},
$S:0}
B.deT.prototype={
$0(){},
$S:0}
B.deS.prototype={
$0(){return this.a.dx=this.b},
$S:0}
B.dfj.prototype={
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
p=D.l.ab(384*J.ela(q)/J.elg(q))
w=7
return A.b(B.Y0(q,C.vR,null,null,null,0,null,null,p,null,384,0,0),$async$$0)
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
$S:1221}
B.dfr.prototype={
$0(){var w=this.a
w.z=!0
w.y=!1},
$S:0}
B.dfg.prototype={
$4(d,e,f,g){var w=e.gde(e)
return B.eME(e.gbd(e),g,w)},
$C:"$4",
$R:4,
$S:z+11}
B.dff.prototype={
$1(d){var w=this.a
if(w.c!=null&&d!=null){w.l(new B.dfa(w,d))
if(!w.y){w.x=d
A.bj().b3(new B.dfb(w,d),x.y)}}},
$S:357}
B.dfa.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.dfb.prototype={
$1(d){return d.aP("Int","pdf_pagina_"+this.a.a.d,this.b)},
$S:420}
B.dfd.prototype={
$1(d){var w,v,u,t=this.a
if(t.c==null||d==null||d===t.as)return
t.as=d
t.ax=!1
w=t.x
v=d.Q
v===$&&A.f()
if(!B.ecp(w,v.length)){t.y=!1
u=t.Q
if(u!=null&&(u.a.a&30)===0)u.cM(0,!1)}t.l(new B.dfc(t,d))},
$S:z+20}
B.dfc.prototype={
$0(){var w=this.b.Q
w===$&&A.f()
return this.a.r=w.length},
$S:0}
B.dfe.prototype={
$2(d,e){if(e)this.a.baU()},
$S:z+21}
B.dfh.prototype={
$3(d,e,f){return new B.Lu(null)},
$C:"$3",
$R:3,
$S:z+22}
B.dfi.prototype={
$4(d,e,f,g){var w=null
return A.aR(new A.C(D.c9,A.x(A.a([C.bpF,D.a7,C.ej6,D.M,C.e7q,D.J,A.cp(D.cP,w,new B.df9(this.a),w)],x.p),D.j,w,D.d,D.E,0,D.i),w),w,w,w)},
$C:"$4",
$R:4,
$S:z+23}
B.df9.prototype={
$0(){var w=this.a
return w.l(new B.df8(w))},
$S:0}
B.df8.prototype={
$0(){return this.a.CW++},
$S:0}
B.df7.prototype={
$1(d){var w=null,v=this.b,u=this.a.r
u=A.cT(w,D.t,!0,w,!0,D.v,w,A.cX(),v,w,w,w,w,w,2,A.eb(w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,u>0?"1 a "+u:"N\xfamero da p\xe1gina",w,w,w,w,w,w,w,w,w,w,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w),D.G,!0,w,w,!0,w,!1,w,D.aI,w,w,w,w,w,D.iq,w,w,w,1,w,w,!1,"\u2022",w,w,w,new B.df4(d),w,!1,w,w,!1,w,!0,w,D.ak,w,w,w,w,w,w,w,w,w,w,w,w,!0,D.ag,w,D.aP,w,w,w,w)
return B4.nB(A.a([A.dk(Bv.o3,w,w,w,new B.df5(d),w,w),A.cp(C.edi,w,new B.df6(d,v),w)],x.p),w,u,w,w,C.edE)},
$S:z+24}
B.df4.prototype={
$1(d){var w=A.b8(d,null)
A.ad(this.a,!1).aH(w)
return null},
$S:3}
B.df5.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
B.df6.prototype={
$0(){var w=A.b8(this.b.a.a,null)
A.ad(this.a,!1).aH(w)
return null},
$S:0}
B.dfo.prototype={
$1(d){var w=this.a
return w.l(new B.dfn(w,d))},
$S:1223}
B.dfn.prototype={
$0(){var w=this.b
return this.a.cy=w.gN(w)},
$S:0}
B.dfp.prototype={
$2(d,e){var w=null,v=this.a,u=v.dy[e],t=e===this.b,s=""+u.b,r=D.o.j(0.16),q=t?D.f:D.b6
return A.hZ(!1,new A.O(16+u.a*16,0,12,0),!0,w,!0,w,w,w,!0,w,new A.z("pdf-capitulo-"+s+"-"+e,x.O),w,w,w,w,w,new B.dfm(v,u),t,w,r,w,w,w,w,w,A.d(u.c,w,2,D.w,w,w,A.ae(w,w,q,w,w,w,w,w,w,w,w,13,w,w,D.p,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),A.d(s,w,w,w,w,w,Bf.av0,w,w,w),w)},
$S:244}
B.dfm.prototype={
$0(){return this.a.d.uC(this.b.b)},
$S:0}
B.dfq.prototype={
$2(d,e){var w=null,v=e+1,u=this.a,t=v===u.f,s=""+v,r=A.p(8),q=t?D.o:BA.ex
q=A.ah(q,t?3:1)
r=A.r(w,A.rN(new B.dfk(),u.bP5(v),x.cw),D.a1,w,C.aHq,new A.u(D.f,w,q,r,w,w,D.k),w,w,w,w,w,w,w,160)
q=t?D.f:D.nf
return new A.C(D.hN,A.cL(w,A.x(A.a([r,D.ah,A.d("P\xe1gina "+s,w,w,w,w,w,A.ae(w,w,q,w,w,w,w,w,w,w,w,12,w,w,D.p,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),D.j,w,D.d,D.e,0,D.i),D.G,!1,new A.z("pdf-miniatura-"+s,x.O),w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new B.dfl(u,v),w,w,w,w,w,w,w,w,w,w,!1,D.aJ),w)},
$S:90}
B.dfl.prototype={
$0(){return this.a.d.uC(this.b)},
$S:0}
B.dfk.prototype={
$2(d,e){var w=null,v=e.b
if(v==null)return C.dO_
return A.e3w(D.x,w,w,w,w,D.jd,D.cQ,w,v,!1,!1,!1,w,D.mj,1,w)},
$S:1225}
B.deV.prototype={
$1(d){var w=D.b.q(d),v=this.a
if(w.length===0)v.grI().a2V()
else v.grI().b0K(w,v.f)},
$S:3}
B.deW.prototype={
$1(d){return this.a.grI().Fy()},
$S:3}
B.deX.prototype={
$0(){return this.a.grI().Mn()},
$S:0}
B.deY.prototype={
$0(){return this.a.grI().Fy()},
$S:0}
B.deZ.prototype={
$0(){var w=this.a
return w.l(new B.deU(w))},
$S:0}
B.deU.prototype={
$0(){var w=this.a
w.db=!1
w.fx.cb(0,D.bG)
w.grI().a2V()},
$S:0}
B.dfw.prototype={
$0(){return A.dy(this.a)},
$S:0}
B.dfx.prototype={
$0(){var w=this.a
return w.l(new B.dfv(w))},
$S:0}
B.dfv.prototype={
$0(){var w=this.a
return w.cx=!w.cx},
$S:0}
B.dfy.prototype={
$0(){var w=this.a
return w.l(new B.dfu(w))},
$S:0}
B.dfu.prototype={
$0(){var w=this.a
return w.db=!w.db},
$S:0}
B.dfE.prototype={
$0(){return this.a.d.aWG()},
$S:0}
B.dfF.prototype={
$0(){return this.a.d.aWH()},
$S:0}
B.dfG.prototype={
$1(d){var w=this.a
return w.l(new B.dft(w,d))},
$S:418}
B.dft.prototype={
$0(){var w=this.b
return this.a.e=w.gN(w)},
$S:0}
B.dfH.prototype={
$0(){var w=this.a
return w.d.uC(w.f-1)},
$S:0}
B.dfI.prototype={
$0(){var w=this.a
return w.d.uC(w.f+1)},
$S:0}
B.dfJ.prototype={
$0(){return this.a.CL(!1)},
$S:0}
B.dfK.prototype={
$0(){return this.a.CL(!0)},
$S:0}
B.dfL.prototype={
$0(){var w=this.a
return w.d.uC(w.f-1)},
$S:0}
B.dfz.prototype={
$0(){var w=0,v=A.l(x.H),u=this,t,s,r,q
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=u.a
r=s.w
q=s.f
if(r===q)q=0
s.l(new B.dfs(s,q))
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
B.dfs.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.dfA.prototype={
$0(){var w=this.a
return w.d.uC(w.w)},
$S:0}
B.dfB.prototype={
$0(){return this.a.d.aWG()},
$S:0}
B.dfC.prototype={
$0(){return this.a.d.aWH()},
$S:0}
B.dfD.prototype={
$0(){var w=this.a
return w.d.uC(w.f+1)},
$S:0}
B.cI3.prototype={
$1(d){return d===this.a.gcC()},
$S:68}
B.cI4.prototype={
$1(d){return d.a==="Art. 250"},
$S:68}
B.cHL.prototype={
$0(){return this.a.p1=-1},
$S:0}
B.cHM.prototype={
$0(){return this.a.p1=this.b},
$S:0}
B.cHN.prototype={
$1(d){var w=this.a,v=$.aJ.aR$.x.h(0,w.p4)
if(v!=null&&w.c!=null)A.qW(v,0.32,D.iR,D.d9,D.dv)},
$S:5}
B.cHS.prototype={
$1(d){var w=A.S("[^a-z0-9]",!0,!1,!1,!1)
return A.a6(d.toLowerCase(),w,"")},
$S:7}
B.cHy.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.cGP.prototype={
$0(){var w=this.a
w.fx=!0
w.fr=!1
w.w="Artigo"},
$S:0}
B.cGQ.prototype={
$1(d){var w=this.a
if(w.c!=null)w.go.fP()},
$S:5}
B.cI5.prototype={
$0(){var w=this.a
w.fx=!1
w.fy.cb(0,D.bG)
w.k1=C.Q3
w.k2=-1},
$S:0}
B.cHR.prototype={
$0(){var w=this.a,v=this.b
w.k1=v
w.k2=v.length===0?-1:0},
$S:0}
B.cI9.prototype={
$0(){var w=this.a
w.k2=D.m.a4(w.k2+this.b,w.k1.length)},
$S:0}
B.cIc.prototype={
$1(d){var w=this.a,v=$.aJ.aR$.x.h(0,w.id)
if(v==null||w.c==null)return
w=w.c
w.toString
A.qW(v,0.3,D.iR,D.aA,A.ac(w,D.aw,x.w).w.ax?D.a_:D.dv)},
$S:5}
B.cHz.prototype={
$0(){var w=this.a,v=this.b
w.dy=v
if(v){w.w="Artigo"
w.ax=w.at=!1
w.as=null
w.cy=C.lx
w.cx=""}},
$S:0}
B.cHA.prototype={
$0(){return this.a.ay=!1},
$S:0}
B.cIB.prototype={
$0(){var w=this.a,v=w.ok
if(v.f.length!==0){v=v.gbk(0).at
v.toString
v=v>600}else v=!1
w.k4.sB(0,v)},
$S:0}
B.cHQ.prototype={
$0(){var w=this.a
w.x=this.b
w.y=!1},
$S:0}
B.cHV.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new B.cHU())},
$S:25}
B.cHU.prototype={
$0(){},
$S:0}
B.cHW.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m=this.a
m.e=this.b
r=this.c.a
q=J.P(r)
p=A.rh(q.h(r,"fonte_leitura"))
m.f=p==null?17:p
p=A.bg(q.h(r,m.gae1()))
m.r=p==null?"":p
p=A.iU(q.h(r,"grifo_pronto_ativo"))
m.dy=p===!0
p=A.iU(q.h(r,"grifo_"+m.a.c.r+"_"+m.gcC().a))
if(p===!0)m.z=A.dU([m.gcC().a],x.N)
w=A.bg(q.h(r,"grifos_trechos_"+m.a.c.r+"_"+m.gcC().a))
if(w!=null&&w.length!==0)try{v=A.a([],x.Z)
for(r=J.aj(x.j.a(D.R.bu(0,w,null))),q=x.f,p=x.N,o=x.z;r.t();){u=r.gC(r)
if(q.b(u))J.bh(v,B.e1h(A.bR(u,p,o)))}v=v
r=A.a2(v).i("R<1>")
v=A.G(new A.R(v,new B.cHT(),r),r.i("J.E"))
m.Q=v
if(D.c.gby(v))m.z=A.dU([m.gcC().a],p)}catch(n){t=A.a0(n)
s=A.ak(n)}},
$S:0}
B.cHT.prototype={
$1(d){return d.c>d.b},
$S:z+1}
B.cHX.prototype={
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
B.cHY.prototype={
$0(){var w,v=this.a,u=this.b
v.Q=u
w=x.N
v.z=J.bD(u)?A.au(w):A.dU([v.gcC().a],w)},
$S:0}
B.cHZ.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.cI1.prototype={
$1(d){var w=null,v=A.ac(d,D.fo,x.w).w,u=this.b,t=A.a([C.ejM,D.z,A.cT(w,D.t,!0,w,!0,D.v,w,A.cX(),u,w,w,w,w,w,2,C.byb,D.G,!0,w,w,!0,w,!1,w,D.aI,w,w,w,w,w,w,w,w,w,8,4,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,D.ak,w,w,w,w,w,w,w,w,w,w,w,w,!0,D.ag,w,D.aP,w,w,w,w),D.z,A.cp(Co.axa,w,new B.cI_(d),w)],x.p)
if(this.a.r.length!==0)t.push(A.dk(C.e94,w,w,w,new B.cI0(u,d),w,w))
return new A.C(new A.O(16,16,16,v.f.d+16),A.x(t,D.j,w,D.d,D.E,0,D.i),w)},
$S:144}
B.cI_.prototype={
$0(){A.ad(this.a,!1).aH(!0)
return null},
$S:0}
B.cI0.prototype={
$0(){this.a.cb(0,D.bG)
A.ad(this.b,!1).aH(!0)},
$S:0}
B.cI2.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.cH7.prototype={
$1(d){var w=null,v=this.a,u=x.p,t=A.a([A.aR(A.r(w,w,D.h,w,w,new A.u(D.f.j(0.22),w,w,A.p(999),w,w,D.k),w,4,w,D.hN,w,w,w,40),w,w,w),A.M(A.a([A.Z(A.x(A.a([C.enH,A.d(F.kn(v.gcC().a)+" \xb7 "+v.a.c.a,w,w,w,w,w,D.mN,w,w,w)],u),D.n,w,D.d,D.e,0,D.i),1),A.b5(w,w,w,w,C.a35,w,w,new B.cGY(d),w,w,w,"Fechar fun\xe7\xf5es",w)],u),D.j,w,D.d,D.e,0,w,w),D.J],u),s=this.b
if(s!=null)D.c.v(t,A.a([v.n8(D.dw,"Escutar p\xedlula do artigo","\xc1udio do artigo no player",D.o,new B.cGZ(v,d,s)),D.X],u))
t.push(v.n8(D.ck,"Fazer aula","Aula guiada em p\xe1ginas deste artigo",D.aj,new B.cH_(v,d)))
t.push(D.X)
t.push(v.n8(C.Ou,"Videoaula","3 v\xeddeos do tema para voc\xea escolher",D.o,new B.cH0(v,d)))
t.push(D.X)
t.push(v.n8(D.fu,"Mapa Mental","Mapa principal deste artigo, abre direto",D.bS,new B.cH1(v,d)))
t.push(D.X)
t.push(v.n8(D.v2,"Resumo","Conceitual, Feynman e Cornell",D.ai,new B.cH2(v,d)))
t.push(D.X)
t.push(v.n8(D.fK,"Perguntar","Tire d\xfavidas com a IA",D.bS,new B.cH3(v,d)))
t.push(D.X)
t.push(v.n8(D.cd,"Jurisprud\xeancia","S\xfamulas, temas e ac\xf3rd\xe3os do STF/STJ",C.aS3,new B.cH4(v,d)))
t.push(D.X)
t.push(v.n8(D.fM,"Grafo de conex\xf5es","Ver rela\xe7\xf5es do artigo",D.aj,new B.cH5(v,d)))
t.push(D.X)
t.push(v.n8(AV.lp,"Copiar artigo","Texto para a \xe1rea de transfer\xeancia",D.cG,new B.cH6(v,d)))
return A.rL(D.x,A.r(w,A.cg(!0,A.bo(!0,w,t,w,w,AK.Du,w,w,D.B,!1),D.W,!1),D.h,w,w,C.WH,w,w,C.f9T,w,w,w,w,w),0.9,w)},
$S:193}
B.cGY.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
B.cGZ.prototype={
$0(){var w,v,u
A.ad(this.b,!1).aH(null)
w=this.a
v=w.c
v.toString
u=this.c
AM.U_(v,AN.dQw(null,D.o,D.v_,null,u.d,u.e,"P\xedlula do artigo \xb7 "+w.a.c.a,u.a+" \xb7 "+u.b,u.c))},
$S:0}
B.cH_.prototype={
$0(){var w,v
A.ad(this.b,!1).aH(null)
w=this.a
v=w.c
v.toString
w=A.bi(new B.cGX(w),null,x.z)
A.ad(v,!1).ai(w)},
$S:0}
B.cGX.prototype={
$1(d){var w=this.a,v=w.a.c,u=w.gcC()
w.gcC()
return new B.QQ(v.a,v.d,u.a,w.gP3(),null)},
$S:z+27}
B.cH0.prototype={
$0(){var w,v
A.ad(this.b,!1).aH(null)
w=this.a
v=w.c
v.toString
w=A.bi(new B.cGW(w),null,x.z)
A.ad(v,!1).ai(w)},
$S:0}
B.cGW.prototype={
$1(d){var w=this.a,v=w.a.c
return new B.Ro(v.a,v.e,w.gcC().a,w.gcC().b,w.gcC().d,w.gcC().c,null)},
$S:z+28}
B.cH1.prototype={
$0(){var w=0,v=A.l(x.H),u=this,t,s
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:A.ad(u.b,!1).aH(null)
t=u.a
s=t.c
s.toString
w=2
return A.b(A.aZi(s,t.a.c.d,t.gcC().a),$async$$0)
case 2:if(!e&&t.c!=null)t.c.a_(x.q).f.aK(A.cI(null,null,null,null,null,D.v,null,A.d("Mapa mental deste artigo ainda n\xe3o est\xe1 pronto.",null,null,null,null,null,null,null,null,null),null,D.a9,null,null,null,null,null,null,null,null,null,null))
return A.j(null,v)}})
return A.k($async$$0,v)},
$S:2}
B.cH2.prototype={
$0(){var w,v
A.ad(this.b,!1).aH(null)
w=this.a
v=w.c
v.toString
w=A.bi(new B.cGV(w),null,x.z)
A.ad(v,!1).ai(w)},
$S:0}
B.cGV.prototype={
$1(d){var w=this.a,v=w.a.c
return new B.Rk(v.a,v.e,w.gcC().a,w.gcC().b,w.gcC().d,w.gcC().c,null)},
$S:z+29}
B.cH3.prototype={
$0(){var w,v
A.ad(this.b,!1).aH(null)
w=this.a
v=w.c
v.toString
A.ve(v,new B.cGU(w),"")},
$S:0}
B.cGU.prototype={
$0(){var w=this.a.c
w.toString
return A.ad(w,!1).ai(A.bi(new B.cGR(),null,x.z))},
$S:0}
B.cGR.prototype={
$1(d){return D.fU},
$S:52}
B.cH4.prototype={
$0(){var w,v
A.ad(this.b,!1).aH(null)
w=this.a
v=w.c
v.toString
w=A.bi(new B.cGT(w),null,x.z)
A.ad(v,!1).ai(w)},
$S:0}
B.cGT.prototype={
$1(d){var w=this.a,v=w.a.c,u=w.gcC()
w=w.a.c
return new B.ZX(v.r,u.a,w.a,w.e,w.d,A.GF(w),null)},
$S:z+30}
B.cH5.prototype={
$0(){var w,v
A.ad(this.b,!1).aH(null)
w=this.a
v=w.c
v.toString
w=A.bi(new B.cGS(w),null,x.z)
A.ad(v,!1).ai(w)},
$S:0}
B.cGS.prototype={
$1(d){var w,v,u,t=this.a,s=t.a.c,r=s.e
r=r.length!==0?r:s.d
w=t.gcC()
v=A.a([],x.ka)
t=t.a.e
t=J.aj(t)
while(t.t()){u=t.gC(t)
v.push(new A.aQt(u.a,u.c))}return new A.BI(r,s.r,s.a,w.a,v,null)},
$S:417}
B.cH6.prototype={
$0(){A.ad(this.b,!1).aH(null)
var w=this.a
w.OI(w.gcC().a+" "+w.gcC().c,"Artigo copiado.")},
$S:0}
B.cHw.prototype={
$1(d){return new B.a_0(this.a,null)},
$S:z+31}
B.cHx.prototype={
$1(d){var w=null,v=this.a,u=x.p
return A.rL(D.x,A.r(w,A.cg(!0,A.bo(!0,w,A.a([A.aR(A.r(w,w,D.h,w,w,new A.u(D.f.j(0.22),w,w,A.p(999),w,w,D.k),w,4,w,D.hN,w,w,w,40),w,w,w),A.M(A.a([A.Z(A.x(A.a([C.ebq,A.d(F.kn(v.gcC().a)+" \xb7 "+v.a.c.a,w,w,w,w,w,D.mN,w,w,w)],u),D.n,w,D.d,D.e,0,D.i),1),A.b5(w,w,w,w,C.a35,w,w,new B.cHs(d),w,w,w,"Fechar praticar",w)],u),D.j,w,D.d,D.e,0,w,w),D.J,v.n8(D.nB,"Quest\xf5es","Treine com quest\xf5es deste tema",D.o,new B.cHt(v,d)),D.X,v.n8(D.mh,"Flashcards","Memorize com revis\xe3o r\xe1pida",L.cp,new B.cHu(v,d)),D.X,v.n8(D.ck,"Li\xe7\xf5es","Estude a aula guiada do artigo",D.aj,new B.cHv(v,d))],u),w,w,AK.Du,w,w,D.B,!1),D.W,!1),D.h,w,w,C.WH,w,w,w,w,w,w,w,w),0.9,w)},
$S:193}
B.cHs.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
B.cHt.prototype={
$0(){var w,v
A.ad(this.b,!1).aH(null)
w=this.a.c
w.toString
v=A.bi(new B.cHr(),null,x.z)
A.ad(w,!1).ai(v)},
$S:0}
B.cHr.prototype={
$1(d){return D.auF},
$S:416}
B.cHu.prototype={
$0(){var w,v
A.ad(this.b,!1).aH(null)
w=this.a.c
w.toString
v=A.bi(new B.cHq(),null,x.z)
A.ad(w,!1).ai(v)},
$S:0}
B.cHq.prototype={
$1(d){return D.I9},
$S:415}
B.cHv.prototype={
$0(){var w,v
A.ad(this.b,!1).aH(null)
w=this.a
v=w.c
v.toString
w=A.bi(new B.cHp(w),null,x.z)
A.ad(v,!1).ai(w)},
$S:0}
B.cHp.prototype={
$1(d){var w=this.a
return new B.QP(w.a.c,w.gcC(),null)},
$S:z+32}
B.cIa.prototype={
$0(){return this.a.w="Artigo"},
$S:0}
B.cId.prototype={
$0(){var w,v=this.a,u=this.b
v.Q=u
w=x.N
v.z=u.length===0?A.au(w):A.dU([v.gcC().a],w)
v.as=null},
$S:0}
B.cH8.prototype={
$1(d){return!this.a.bBD(d,this.b.b)},
$S:z+1}
B.cH9.prototype={
$0(){return this.a.CW=this.b.b.d},
$S:0}
B.cI7.prototype={
$1(d){var w=this.a
return d.a===w.a&&w.b<d.c&&d.b<w.c},
$S:z+1}
B.cI8.prototype={
$2(d,e){var w=d.a,v=e.a
return w!==v?D.m.ac(w,v):D.m.ac(d.b,e.b)},
$S:z+33}
B.cHO.prototype={
$1(d){return d.a===this.a&&this.b<d.c&&d.b<this.c},
$S:z+1}
B.cHP.prototype={
$1(d){var w=d.b
return w.a===this.a&&this.b<w.c&&w.b<this.c},
$S:z+34}
B.cHE.prototype={
$0(){return this.a.ay=!1},
$S:0}
B.cHF.prototype={
$0(){var w=this.a
w.ay=w.ax=w.at=!0
w.cx=""
w.cy=C.lx},
$S:0}
B.cHI.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new B.cHB(w,d))},
$S:3}
B.cHB.prototype={
$0(){return this.a.cx=this.b},
$S:0}
B.cHH.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.l(new B.cHC(w,d))
w.bHB(d)},
$S:3}
B.cHC.prototype={
$0(){var w=this.a
w.ay=!1
w.cx=this.b},
$S:0}
B.cHG.prototype={
$1(d){var w=null,v=this.a
if(v.c==null)return
v.l(new B.cHD(v))
v.c.a_(x.q).f.aK(A.cI(w,w,w,w,w,D.v,w,A.d(d+". Confira a permissao do microfone.",w,w,w,w,w,w,w,w,w),w,D.a9,w,w,w,w,w,w,w,w,w,w))},
$S:3}
B.cHD.prototype={
$0(){return this.a.ay=!1},
$S:0}
B.cHJ.prototype={
$0(){return this.a.ay=!1},
$S:0}
B.cHK.prototype={
$0(){return this.a.ay=!1},
$S:0}
B.cIb.prototype={
$0(){return this.a.cy=this.b.a},
$S:0}
B.cI6.prototype={
$0(){var w=this.a
w.ay=w.ax=w.at=!1
w.as=null
w.cy=C.lx
w.cx=""},
$S:0}
B.cHo.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=null,n=A.ac(d,D.T,x.w).w,m=this.a,l=x.p,k=A.a([C.edQ,D.a7,m.n8(D.nz,"Grifo manual","Passe a canetinha sobre o trecho, sem menu de sele\xe7\xe3o",D.h_,new B.cHf(m,d)),D.X,m.n8(B8.v0,"Grifar por voz","Fale o trecho e a cor, por exemplo: grifa de amarelo...",D.ai,new B.cHg(m,d))],l),j=this.b
if(j.length!==0)D.c.v(k,A.a([D.bK,new B.ay5(j,new B.cHh(d,this.c),o)],l))
if(J.cf(m.Q)){j=A.d("Grifos deste artigo ("+J.aq(m.Q)+")",o,o,o,o,o,D.bh,o,o,o)
w=A.a([],l)
for(v=J.aj(m.Q),u=x.s;v.t();){t=v.gC(v)
s=C.my.h(0,t.d)
s=A.r(o,o,D.h,o,o,new A.u(s==null?o:s.j(0.95),o,o,o,o,o,D.af),o,22,o,o,o,o,o,22)
r=t.e
r=A.d(r.length===0?"Trecho grifado":r,o,2,D.w,o,o,o,o,o,o)
q=A.a([t.f==="voz"?"Por voz":"Manual"],u)
p=t.r
if(p.length!==0)q.push(p)
p=t.w
if(p.length!==0)q.push(new A.ab(p,new B.cHi(),A.a2(p).i("ab<1,c>")).a3(0," "))
w.push(A.hZ(!1,o,!0,o,!0,o,o,o,!0,o,o,s,o,o,o,o,new B.cHj(m,d,t),!1,o,o,o,o,o,A.d(D.c.a3(q," \xb7 "),o,2,D.w,o,o,o,o,o,o),o,r,A.b5(o,o,o,o,C.a3R,o,o,new B.cHk(m,d,t),o,o,o,"Remover este grifo",o),o))}w=A.bo(!0,o,w,o,o,o,o,o,D.B,!0)
v=A.a([],l)
for(u=J.bB(m.Q,new B.cHl(),x.N).dd(0),u=A.dd(u,u.r,A.N(u).c),t=u.$ti.c;u.t();){s=u.d
if(s==null)s=t.a(s)
v.push(A.dk(A.d("Apagar "+s,o,o,o,o,o,o,o,o,o),o,o,o,new B.cHm(m,d,s),o,o))}v.push(A.dk(C.eiA,o,o,o,new B.cHn(m,d),o,o))
D.c.v(k,A.a([D.J,new A.bW(D.a8,o,o,j,o),D.M,new A.b4(C.aHm,w,o),A.cv(D.az,v,D.aM,o,0,8)],l))}return A.cg(!0,new A.b4(new A.aC(0,1/0,0,n.a.b*0.86),A.dF(new A.C(C.b3q,A.x(k,D.j,o,D.d,D.E,0,D.i),o),o,D.G,o,o,o,o,!1,D.B),o),D.W,!0)},
$S:46}
B.cHf.prototype={
$0(){A.ad(this.b,!1).aH(null)
var w=this.a
w.l(new B.cHe(w))},
$S:0}
B.cHe.prototype={
$0(){var w=this.a
w.at=!0
w.ax=!1},
$S:0}
B.cHg.prototype={
$0(){A.ad(this.b,!1).aH(null)
this.a.Gm()},
$S:0}
B.cHh.prototype={
$1(d){A.ad(this.a,!1).aH(null)
A.I5(new B.cHd(this.b,d),x.P)},
$S:z+35}
B.cHd.prototype={
$0(){var w=this.a
if(w.e!=null)B.ebr(w,this.b)},
$S:12}
B.cHi.prototype={
$1(d){return"#"+d},
$S:7}
B.cHj.prototype={
$0(){A.ad(this.b,!1).aH(null)
A.I5(new B.cHc(this.a,this.c),x.H)},
$S:0}
B.cHc.prototype={
$0(){return this.a.uN(this.b)},
$S:2}
B.cHk.prototype={
$0(){var w,v
A.ad(this.b,!1).aH(null)
w=this.a
v=J.bG(w.Q,new B.cHb(this.c))
v=A.G(v,v.$ti.i("J.E"))
w.RR(v,"Grifo removido")},
$S:0}
B.cHb.prototype={
$1(d){return d!==this.a},
$S:z+1}
B.cHl.prototype={
$1(d){return d.d},
$S:z+36}
B.cHm.prototype={
$0(){var w,v,u
A.ad(this.b,!1).aH(null)
w=this.a
v=this.c
u=J.bG(w.Q,new B.cHa(v))
u=A.G(u,u.$ti.i("J.E"))
w.RR(u,"Grifos "+v+" apagados")},
$S:0}
B.cHa.prototype={
$1(d){return d.d!==this.a},
$S:z+1}
B.cHn.prototype={
$0(){A.ad(this.b,!1).aH(null)
this.a.RR(C.lx,"Grifos apagados")},
$S:0}
B.cIm.prototype={
$0(){var w=0,v=A.l(x.H),u=this,t,s
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.b(B.a7x(t.a.c.a+"-"+t.gcC().a),$async$$0)
case 2:s=e
if(t.c!=null)t.l(new B.cIl(t,s))
w=3
return A.b(B.b_I(t.a.c,t.gcC(),s.k(0,t.a.c.a+"-"+t.gcC().a)),$async$$0)
case 3:return A.j(null,v)}})
return A.k($async$$0,v)},
$S:2}
B.cIl.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.cIn.prototype={
$0(){var w=this.a
return w.l(new B.cIk(w))},
$S:0}
B.cIk.prototype={
$0(){var w=this.a
return w.dx=!w.dx},
$S:0}
B.cIo.prototype={
$0(){var w=this.a
return w.OI(w.a.c.w,"Endere\xe7o oficial copiado.")},
$S:0}
B.cIt.prototype={
$0(){var w,v=this,u=v.b
if(u!=="Artigo"&&v.a.at)v.a.aAW()
w=v.a
w.l(new B.cIj(w,u))},
$S:0}
B.cIj.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.cIu.prototype={
$2(d,e){var w,v,u=$.cE(),t=u.gf0(),s=!1
if(t!=null){w=t.a
v=this.a
if(w===v.gHM()||w===v.gPV()){w=u.r||u.w
s=w}}e.toString
return new A.DV(e,s,D.o,72,null)},
$S:1231}
B.cIv.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
B.cIw.prototype={
$2(d,e){var w=$.cE().gf0(),v=this.a,u=!0
if(!v.gmm())if(w!=null){u=w.a
u=u!==v.gHM()&&u!==v.gPV()}if(u)return D.b5
return A.dRq(new B.cIi(v),null,null,!0,null)},
$S:72}
B.cIi.prototype={
$0(){var w=$.aJ.aR$.x.h(0,this.a.p4)
if(w!=null)A.qW(w,0.32,D.iR,D.d9,D.dv)},
$S:0}
B.cIA.prototype={
$3(d,e,f){var w,v=null
if(e){w=D.bT.j(0.55)
w=A.x(A.a([A.aX(!1,D.H,!0,v,A.b5(v,v,v,v,C.brG,v,v,new B.cIh(this.a),v,v,v,"Voltar ao topo",v),D.h,D.y,6,v,v,new A.hf(0,new A.as(w,1,D.D,-1)),v,v,D.S),D.X],x.p),D.d8,v,D.d,D.E,0,D.i)}else w=D.b5
return w},
$S:1232}
B.cIh.prototype={
$0(){return this.a.ok.eI(0,D.d9,D.dv)},
$S:0}
B.cIx.prototype={
$1(d){return this.a.ahG(1)},
$S:3}
B.cIy.prototype={
$0(){return this.a.ahG(-1)},
$S:0}
B.cIz.prototype={
$0(){return this.a.ahG(1)},
$S:0}
B.cIp.prototype={
$0(){return this.a.Gh(1)},
$S:0}
B.cIq.prototype={
$0(){return this.a.Gh(-1)},
$S:0}
B.cIr.prototype={
$0(){var w=this.a
return w.l(new B.cIg(w))},
$S:0}
B.cIg.prototype={
$0(){var w=this.a
return w.fr=!w.fr},
$S:0}
B.cIs.prototype={
$0(){var w,v=this.a,u=this.b
v.l(new B.cIe(v,u))
w=v.cy
if(w.length!==0){v.l(new B.cIf(v))
v.Gp(w,u.a)}else if(v.as!=null&&!v.ax)v.bcx(u.a)},
$S:0}
B.cIe.prototype={
$0(){var w=this.a
w.CW=this.b.a
w.ch=!0},
$S:0}
B.cIf.prototype={
$0(){return this.a.cy=C.lx},
$S:0}
B.cNZ.prototype={
$0(){return A.dy(this.a)},
$S:0}
B.cO_.prototype={
$0(){var w=this.c
return AM.U_(this.b,AN.dQw(null,D.o,D.v_,null,w.d,w.e,"P\xedlula do artigo \xb7 "+this.a.a.c.a,w.a+" \xb7 "+w.b,w.c))},
$S:0}
B.dLp.prototype={
$2(d,e){var w=this.a,v=w.a
return w.a=A.a6(v,d,e)},
$S:31}
B.dNn.prototype={
$0(){return this.a},
$S:z+37}
B.dNo.prototype={
$2(d,e){var w=this,v=w.a,u=w.b,t=w.c,s=w.d,r=w.e,q=B.dWN(d.b,v,t,u,s,r),p=D.m.ac(B.dWN(e.b,v,t,u,s,r),q)
return p!==0?p:D.m.ac(d.a,e.a)},
$S:z+38}
B.dD0.prototype={
$1(d){return d.a.length!==0},
$S:z+14}
B.dxY.prototype={
$1(d){return d.length>=4},
$S:1}
B.dxZ.prototype={
$1(d){return"titulo.ilike.%"+d+"%"},
$S:7}
B.dy_.prototype={
aXp(d){var w=0,v=A.l(x.L),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$$1=A.h(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:g=d.a
f=A.a(["id","video_id","titulo","sobre_aula","duracao_segundos","ordem",g==="areas"?"thumb":"thumbnail"],x.s)
if(d.r)f.push("area")
q=D.c.a3(f,",")
t=4
w=7
return A.b(r.a.a0(d.d).az(0,q).jv(r.b).bA(120).aF(0,D.bf),$async$$1)
case 7:p=a1
o=A.a([],x.R)
for(f=J.aj(p),k=x.N,j=x.z;f.t();){n=f.gC(f)
i=W.b3G(g,A.bR(n,k,j))
J.bh(o,new B.mG(i.c,i.d,i.r,i.f,i.z,null,0))}u=o
w=1
break
t=2
w=6
break
case 4:t=3
e=s.pop()
m=A.a0(e)
l=A.ak(e)
u=C.pk
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$1,v)},
$1(d){return this.aXp(d)},
$S:z+40}
B.dst.prototype={
$0(){var w=this.a
w.f=!0
w.e=null},
$S:0}
B.dsu.prototype={
$0(){var w=this.a
w.d=this.b
w.f=!1},
$S:0}
B.dsv.prototype={
$0(){var w=this.a
w.e=this.b
w.f=!1},
$S:0}
B.dsq.prototype={
$1(d){var w=this.a
return new B.Rp(w.a,w.b,null)},
$S:z+41}
B.dss.prototype={
$0(){return this.a.bd8(this.b)},
$S:0}
B.dsr.prototype={
$3(d,e,f){return C.aX1},
$S:62}
B.dsw.prototype={
$0(){return this.a.De(!0)},
$S:0}
B.dsx.prototype={
$0(){return A.dy(this.a)},
$S:0}
B.dsy.prototype={
$0(){return this.a.De(!0)},
$S:0}
B.dsz.prototype={
$0(){return this.a.De(!0)},
$S:2}
B.cDL.prototype={
$1(d){var w=this.a
w.l(new B.cDK(w,d))},
$S(){return this.a.$ti.i("~(1)")}}
B.cDK.prototype={
$0(){var w=this.a,v=w.a
v.toString
w.e===$&&A.f()
w.e=new A.fG(C.ZC,this.b,null,null,v.$ti.i("fG<1>"))},
$S:0}
B.cDN.prototype={
$2(d,e){var w=this.a
w.l(new B.cDI(w,d,e))},
$S:21}
B.cDI.prototype={
$0(){var w=this.a,v=w.a
v.toString
w.e===$&&A.f()
w.e=new A.fG(C.ZC,null,this.b,this.c,v.$ti.i("fG<1>"))},
$S:0}
B.cDM.prototype={
$0(){var w=this.a
w.l(new B.cDJ(w))},
$S:0}
B.cDJ.prototype={
$0(){var w,v=this.a
v.a.toString
w=v.e
w===$&&A.f()
v.e=new A.fG(D.nk,w.b,w.c,w.d,w.$ti)},
$S:0}
B.ch5.prototype={
$1(d){var w,v
if(d.k(0,D.ay)&&d.k(0,D.ax)){w=this.a.gCd().k3
return A.bK(31,w.J()>>>16&255,w.J()>>>8&255,w.J()&255)}if(d.k(0,D.ax))return null
if(d.k(0,D.ay)){w=this.a.gCd()
v=w.Q
return v==null?w.y:v}return null},
$S:28}
B.btq.prototype={
$1(d){return d.b},
$S:z+42}
B.btr.prototype={
$0(){return new B.IV(this.a,A.au(x.cj))},
$S:z+43}
B.bto.prototype={
$0(){return this.aWY()},
aWY(){var w=0,v=A.l(x.ld),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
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
return A.b(m.u2(new B.btn(j,n,l)),$async$$0)
case 7:q=e
A.GL().$1("PdfDocument initial load: "+m.b.n(0)+" ("+l.gzx()+" ms)")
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
j=j==null?null:j.amp(A.cy(0,r.c.gE1(),0,0,0))
u=j
w=1
break
w=6
break
case 3:w=2
break
case 6:n=r.a
w=$.dOy().h(0,n.a)!==n?8:9
break
case 8:w=10
return A.b(q.p(),$async$$0)
case 10:j=j.a
u=j==null?null:j.amp(A.cy(0,r.c.gE1(),0,0,0))
w=1
break
case 9:n.aZX(q)
j=j.a
u=j==null?null:j.amp(A.cy(0,r.c.gE1(),0,0,0))
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$0,v)},
$S:z+44}
B.btn.prototype={
$2(d,e){var w=this.b
w.r=d
w.w=e
w.an()
this.a.a=new B.IW(d,e,A.cy(0,this.c.gE1(),0,0,0))},
$1(d){return this.$2(d,null)},
$S:1233}
B.btm.prototype={
$0(){var w=this.a
w.b.H(0,this.b)
w.Ry()
return null},
$S:0}
B.dM1.prototype={
$1(d){return this.aXx(d)},
aXx(d){var w=0,v=A.l(x.ev),u,t,s
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:t=J
s=D.eo
w=3
return A.b($.p9().eX(0,d),$async$$1)
case 3:u=t.ny(s.gd4(f))
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$$1,v)},
$S:1234}
B.btC.prototype={
$0(){var w=this,v=w.a.a,u=w.Q?1073741824:0
return w.b.Lw(w.z,w.x,w.as,v&3221225471|u,w.w,w.r,w.f,w.at,w.y,w.e,w.c,w.d)},
$S:z+45}
B.dM6.prototype={
$1(d){if($.dzn.a!==0){A.GL().$1("pdfrx: Context menu event prevented because PdfViewer has focus.")
d.preventDefault()}else A.GL().$1("pdfrx: Context menu event allowed.")},
$S:13}
B.buh.prototype={
$0(){var w=0,v=A.l(x.P),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$$0=A.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:d=q.a
if(d.a){w=1
break}if($.dRK==null){k=b.G.document.querySelector('meta[name="pdfium-wasm-module-url"]')
$.dRK=k==null?null:k.content}j=b.G
i=B.dRI("pdfium_worker.js")
h=B.dRI("pdfium.wasm")
g=new j.Blob(x.dM.a(A.bI(A.a(['const pdfiumWasmUrl="'+h+'";importScripts("'+i+'");'],x.s))),{type:"application/javascript"})
j.pdfiumWasmWorkerUrl=j.URL.createObjectURL(g)
f=j.document.createElement("script")
f.type="text/javascript"
f.charset="utf-8"
f.async=!0
f.type="module"
f.src=B.dRI("pdfium_client.js")
p=f
j.document.querySelector("head").appendChild(p)
o=new A.bC(new A.aT($.b9,x.j_),x.jk)
j=x.gX.c
n=A.G1(p,"load",new B.buf(o),!1,j)
m=A.G1(p,"error",new B.bug(o),!1,j)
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
return A.b(J.a41(n),$async$$0)
case 8:w=9
return A.b(J.a41(m),$async$$0)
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
$S:27}
B.buf.prototype={
$1(d){return this.a.dM(0)},
$S:8}
B.bug.prototype={
$1(d){return this.a.ia(d)},
$S:8}
B.bui.prototype={
$1(d){return B.zi("loadDocumentFromUrl",A.a5(["url",this.a,"password",d,"useProgressiveLoading",this.b],x.X,x.z))},
$S:414}
B.buj.prototype={
$0(){var w=this.a.a
if(w!=null)w.b.unregisterCallback(w.a)
return null},
$S:0}
B.buk.prototype={
$2(d,e){return this.a.$2(d,e)},
$S:136}
B.bul.prototype={
$1(d){var w,v,u,t=this,s=A.H(x.X,x.z)
J.bn(s,"url",t.b.n(0))
J.bn(s,"password",d)
J.bn(s,"useProgressiveLoading",t.c)
u=t.a.a
if(u!=null)J.bn(s,"progressCallbackId",u.a)
J.bn(s,"preferRangeAccess",t.d)
w="headers"
v=t.e
if(v!=null)J.bn(s,w,v)
J.bn(s,"withCredentials",t.f)
return B.zi("loadDocumentFromUrl",s)},
$S:414}
B.cqz.prototype={
$0(){return B.zi("loadOutline",this.a.gSA())},
$S:248}
B.cqA.prototype={
$1(d){return B.e7t(d)},
$S:z+12}
B.cqs.prototype={
$1(d){return B.e7t(d)},
$S:z+12}
B.cqE.prototype={
$0(){var w=0,v=A.l(x.P),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7
var $async$$0=A.h(function(a8,a9){if(a8===1)return A.i(a9,v)
for(;;)switch(w){case 0:s=t.d,r=s!=null,q=t.a,p=x.j,o=t.c,n=x.Y,m=x.t,l=t.b,k=x.g5,j=x.g6,i=t.e
case 3:if(q.d){w=1
break}h=q.Q
h===$&&A.f()
g=B.eAx(h,l)
if(g.length===0){if(!q.d&&!q.f){q.f=!0
s=q.y
r=new B.Pr()
if(s.c)A.aF(A.aS(y.r))
q=s.b
if((q.c&4)===0)s.wD(r)
if(!q.gnb())A.aF(q.n_())
q.lC(r)}w=1
break}h=q.Q
f=D.c.j9(g,C.aLx)
e=A.a([],m)
for(d=f+1;d<h.length;++d)if(h[d].giS())e.push(d)
w=5
return A.b(q.a3b(new B.cqB(q,f,e,g,o),n),$async$$0)
case 5:a0=a9
if(a0==null){w=1
break}e=J.P(a0)
a1=B.dTf(q,p.a(e.h(a0,"pages")))
a2=q.Q
a2=A.a(a2.slice(0),A.a2(a2))
a2.$flags=1
a3=a2
for(a2=a1.length,a4=0;a4<a1.length;a1.length===a2||(0,A.I)(a1),++a4){a5=a1[a4]
a6=a5.gbY()-1
if(a6<a3.length&&a6<h.length&&a3[a6]===h[a6])a3[a6]=a5}q.aJN(a3,!1)
q.Wi(e.h(a0,"missingFonts"))
if(a1.length===0){w=1
break}h=q.Q
a7=new A.R(h,new B.cqC(),A.a2(h).i("R<1>")).gD(0)
w=r?6:7
break
case 6:h=s.$3(a7,q.Q.length,i)
if(!j.b(h)){e=new A.aT($.b9,k)
e.a=8
e.c=h
h=e}w=8
return A.b(h,$async$$0)
case 8:if(!a9){if(D.c.cG(q.Q,new B.cqD()))if(!q.d&&!q.f){q.f=!0
s=q.y
r=new B.Pr()
if(s.c)A.aF(A.aS(y.r))
q=s.b
if((q.c&4)===0)s.wD(r)
if(!q.gnb())A.aF(q.n_())
q.lC(r)}w=1
break}case 7:w=3
break
case 4:case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:27}
B.cqB.prototype={
$0(){var w=this,v=A.c9(w.a.gSA(),x.X,x.z)
v.m(0,"firstPageIndex",w.b)
v.m(0,"loadedPageIndices",w.c)
v.m(0,"pageIndices",w.d)
v.m(0,"loadUnitDuration",D.m.ah(w.e.a,1000))
return B.zi("loadPagesProgressively",v)},
$S:248}
B.cqC.prototype={
$1(d){return d.giS()},
$S:z+4}
B.cqD.prototype={
$1(d){return d.giS()},
$S:z+4}
B.cqy.prototype={
$1(d){if(d>=0&&d<this.a&&!this.b[d].giS())this.c.push(d)},
$S:29}
B.cqw.prototype={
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
else{p=A.a2(q)
o=p.i("eL<1,o>")
o=A.cl(new A.eL(new A.R(q,new B.cqt(r,s),p.i("R<1>")),new B.cqu(),o),o.i("J.E"))
l=A.G(o,A.N(o).c)}if(r&&l.length===0){w=1
break}w=3
return A.b(f.a3b(new B.cqv(f,l),x.Y),$async$$0)
case 3:k=e
if(k==null){w=1
break}q=J.P(k)
j=B.dTf(f,x.j.a(q.h(k,"pages")))
p=f.Q
i=A.a(p.slice(0),A.a2(p))
for(p=j.length,n=0;n<j.length;j.length===p||(0,A.I)(j),++n){h=j[n]
g=h.gbY()-1
if(r)o=g>=i.length||g>=s.length||i[g]!==s[g]
else o=!1
if(o)continue
if(g<i.length)i[g]=h
else i.push(h)}f.aJN(i,!r)
f.Wi(q.h(k,"missingFonts"))
case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:27}
B.cqt.prototype={
$1(d){return!this.a||!this.b[d-1].giS()},
$S:37}
B.cqu.prototype={
$1(d){return d-1},
$S:57}
B.cqv.prototype={
$0(){var w=this.a,v=A.c9(w.gSA(),x.X,x.z),u=this.b
if(u!=null)v.m(0,"pageIndices",u)
w=w.Q
w===$&&A.f()
v.m(0,"currentPagesCount",w.length)
return B.zi("reloadPages",v)},
$S:248}
B.cqx.prototype={
$0(){var w,v=new A.qC(x.eM),u=A.a([],x.nD),t=this.a,s=x.bF,r=0
for(;;){w=t.Q
w===$&&A.f()
if(!(r<w.length))break
u.push(new A.aU(w[r],r,s));++r}v.SF(v,u)
return v},
$S:z+48}
B.cqF.prototype={
$1(d){var w=J.P(d),v=D.l.a8(A.hI(w.h(d,"pageIndex"))),u=w.h(d,"width"),t=w.h(d,"height"),s=D.l.a8(A.hI(w.h(d,"rotation"))),r=A.iU(w.h(d,"isLoaded")),q=A.hI(w.h(d,"bbLeft"))
w=A.hI(w.h(d,"bbBottom"))
return new B.LR(this.a,v+1,u,t,C.coW[s],r===!0,q,w)},
$S:z+49}
B.cqV.prototype={
$0(){var w=this.a,v=A.c9(w.a.gSA(),x.X,x.z)
v.m(0,"pageIndex",w.c-1)
return B.zi("loadText",v)},
$S:248}
B.cqW.prototype={
$1(d){var w,v,u
x.j.a(d)
w=J.P(d)
v=this.a
u=v.w
v=v.x
return new B.j4(A.fc(w.h(d,0))-u,A.fc(w.h(d,1))-v,A.fc(w.h(d,2))-u,A.fc(w.h(d,3))-v)},
$S:z+50}
B.cqX.prototype={
$0(){var w,v=this,u="formHandle",t=v.b,s=t.a,r=A.c9(s.gSA(),x.X,x.z)
J.bn(r,"renderId",v.c)
w=v.a
J.bn(r,"priority",w.e.a)
J.bn(r,"pageIndex",t.c-1)
J.bn(r,"x",v.d)
J.bn(r,"y",v.e)
J.bn(r,"width",w.a)
J.bn(r,"height",w.b)
J.bn(r,"fullWidth",w.c)
J.bn(r,"fullHeight",w.d)
t=v.f
w=v.r
if(t)w=(w^16777215)>>>0
J.bn(r,"backgroundColor",w)
w=v.w
if(w!=null)J.bn(r,"toneCurve",new Uint16Array(A.jc(w.a)))
w=v.x
J.bn(r,"preserveVectorArtwork",(w&262144)!==0)
J.bn(r,"invert",t)
J.bn(r,"rotation",0)
J.bn(r,"annotationRenderingMode",v.z.a)
J.bn(r,"flags",w)
J.bn(r,u,J.w(s.b,u))
return B.dCi("renderPage","imageBitmap",r,x.bp)},
$S:1237}
B.cqY.prototype={
$1(d){var w=d.b
return w==null?null:w.close()},
$S:1238}
B.dBQ.prototype={
$1(d){return A.fc(d)},
$S:364}
B.bko.prototype={
$0(){},
$S:0}
B.bsg.prototype={
$0(){var w,v=this.a,u=v.c
if(u.a>=4)u.H(0,new A.bs(u,A.N(u).i("bs<1>")).gN(0))
w=A.a([],x.t)
u=v.b
u===$&&A.f()
if(u!=null)new B.bsh(v,this.b,w).$1(u)
D.c.eg(w)
return A.fH(w,x.S)},
$S:1239}
B.bsh.prototype={
$1(d){var w,v,u,t,s,r,q,p=this,o=p.b
if(!d.a.ik(o))return
w=d.d
if(w!=null)for(v=w.length,u=p.a.a,t=p.c,s=0;s<w.length;w.length===v||(0,A.I)(w),++s){r=w[s]
q=u[r].fX(o)
if(!(q.a>=q.c||q.b>=q.d))t.push(r)}else{o=d.b
o.toString
p.$1(o)
o=d.c
o.toString
p.$1(o)}},
$S:z+5}
B.bse.prototype={
$1(d){var w
if(this.a){w=this.b
w=d.c>w.a&&d.a<w.c}else{w=this.b
w=d.d>w.b&&d.b<w.d}return w},
$S:330}
B.bsf.prototype={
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
B.bsd.prototype={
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
B.bsi.prototype={
$1(d){var w,v=this.a,u=v.a,t=Math.max(Math.max(d.a-u,u-d.c),0)
v=v.b
w=Math.max(Math.max(d.b-v,v-d.d),0)
return t*t+w*w},
$S:410}
B.bsj.prototype={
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
B.bsc.prototype={
$2(d,e){var w,v=this.a.a,u=v[d].gbl(),t=v[e].gbl()
v=this.b
w=v?u.a:u.b
return D.l.ac(w,v?t.a:t.b)},
$S:48}
B.bsl.prototype={
$1(d){return new A.aU(d.gbY(),d,x.p4)},
$S:z+56}
B.bsm.prototype={
$2(d,e){return this.a.b.h(0,d)!==e.c},
$S:z+57}
B.bsn.prototype={
$2(d,e){return this.a.b.h(0,d)!==e.a},
$S:z+58}
B.dLO.prototype={
$1(d){var w=this
return(Math.min(w.a,w.b+d)-Math.max(0,w.c-d))*(Math.min(w.d,w.e+d)-Math.max(0,w.f-d))},
$S:57}
B.dLR.prototype={
$2(d,e){var w=null,v=A.a([C.feN,A.bA(w,w,w,w,w,w,w,w,w,D.bz," "+A.n(this.a)+"\n\n")],x.k),u=this.b
if(u!=null)v.push(A.bA(w,w,w,w,w,w,w,w,w,D.t7,u.n(0)))
u=A.By(A.p8(),w,-1,-1,w)
u.ae=new B.dLQ()
v.push(A.bA(w,w,w,w,w,e.$1(u),w,w,w,w,"\n\nTo replace the error banner, set PdfViewerParams.errorBannerBuilder."))
return Bs.dS5(A.eF(A.bA(v,w,w,w,w,w,w,w,w,w,w),w,w,w,C.e5m,w))},
$S:z+59}
B.dLQ.prototype={
$0(){B.dWo("https://pub.dev/documentation/pdfrx/latest/pdfrx/PdfViewerParams/errorBannerBuilder.html")},
$S:0}
B.cr5.prototype={
$1(d){var w=A.aw9(d,!0,!1)
if(w==null)return this.a.a.f
return new A.pA(new B.cr4(this.a),null,w,null)},
$S:22}
B.cr4.prototype={
$2(d,e){return this.a.a.f},
$S:72}
B.cr6.prototype={
$2(d,e){var w,v,u,t=e instanceof A.vT
if(t||e instanceof A.AK){w=this.a
v=w.a
u=e.b
if(v.c5Z(v.e,u,t)){w.d.E(0,u)
return D.p9}}else if(e instanceof A.It)if(this.a.d.H(0,e.b))return D.p9
return D.pa},
$S:350}
B.bRF.prototype={
$2(d,e){var w,v,u,t,s,r,q
for(w=this.a,v=this.b,u=this.c,t=d;t<e;++t){s=v[t].c_t(u)
r=w.a
if(!(s<r)){q=!1
if(s===r)if(isFinite(s)){r=w.b
r=r==null||t<r}else r=q
else r=q}else r=!0
if(r){w.b=t
w.a=s}if(s===0)break}},
$S:136}
B.bRE.prototype={
$1(d){var w,v=d*4,u=this.a.f,t=this.b,s=t.a,r=Math.max(Math.max(u[v]-s,s-u[v+2]),0)
t=t.b
w=Math.max(Math.max(u[v+3]-t,t-u[v+1]),0)
return r*r+w*w},
$S:222}
B.bRG.prototype={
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
$S:1242}
B.bRD.prototype={
$1(d){var w
if(d.b!==this.b)return!1
w=this.a
w.d=w.d-(128+d.a.f.byteLength)
return!0},
$S:z+61}
B.bu3.prototype={
$2(d,e){var w
if(d.a!==this.b)return!1
w=this.a
w.d=w.d-d.b.length
return!0},
$S:z+62}
B.dwK.prototype={
$1(d){return this.aXn(d)},
aXn(d){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o,n
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:n=t.a
if(n.c==null){w=1
break}s=t.b.gav()
if(!(s instanceof A.av)){w=1
break}r=A.dS(s.bP(0,null),D.N)
q=s.gM(0)
p=s.gM(0)
o=A.wj(r,A.dS(s.bP(0,null),new A.v(q.a,p.b)))
w=!J.B(n.d,o)?3:4
break
case 3:n.d=o
r=n.a.d.$1(new B.a80(o))
w=5
return A.b(x.p8.b(r)?r:A.dc(r,x.H),$async$$1)
case 5:if(n.c!=null)n.l(new B.dwJ())
case 4:case 1:return A.j(u,v)}})
return A.k($async$$1,v)},
$S:408}
B.dwJ.prototype={
$0(){},
$S:0}
B.btJ.prototype={
$1(d){return this.a.a+d},
$S:57}
B.bFH.prototype={
$2(d,e){return this.a?d:e},
$S:85}
B.bFI.prototype={
$2(d,e){return this.a?e:d},
$S:85}
B.bts.prototype={
$0(){var w=this.a
w.x=!1
if(!w.y)w.an()},
$S:0}
B.cr3.prototype={
$0(){return this.a.be5(this.b)},
$S:0}
B.cqZ.prototype={
$1(d){var w=this.a
if(w.ax||this.b!==w.f)return
w.fx=d
w.cy=!1
w.an()},
$S:33}
B.cr0.prototype={
$1(d){return this.aXd(d)},
aXd(b1){var w=0,v=A.l(x.P),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
var $async$$1=A.h(function(b2,b3){if(b2===1){s.push(b3)
w=t}for(;;)switch(w){case 0:a9=q.b
b0=q.a
if(a9!==b0.f){w=1
break}k=!q.c
j=new A.yr()
$.zC()
j.jY(0)
b0.cy=!0
i=b1.Q
i===$&&A.f()
h=b0.cx=i.length
if(b0.w.length!==h){b0.r=new B.wJ(h,null,Q.rm,A.N(b0).i("wJ<z9.T>"))
b0.w=A.dh(h,!1,!1,x.y)
b0.dy=!1
b0.Q=0
b0.id.a6(0)
b0.ch=b0.ay=null}if(h===0){b0.cy=!1
b0.an()
w=1
break}g=b0.aFp(b1.Q),i=b0.id,f=A.N(b0).i("q<z9.T>"),e=q.d,d=e.e,a0=x.H,a1=e.a,a2=b0.b.a,e=e.c
case 3:if(!(g!=null)){w=5
break}g.gbY()
b0.as=g.gbY()
if(a9!==b0.f){w=1
break}if(g.giS())i.E(0,g.gbY())
p=null
w=6
return A.b(b0.a8n(g.gbY()),$async$$1)
case 6:a3=b3
p=a3
if(a9!==b0.f){w=1
break}if(p==null)b0.dy=!0
i.E(0,g.gbY())
o=A.a([],f)
n=!1
w=p!=null?7:8
break
case 7:a4=B.eDE(p,a1,!0)
a4=new A.v5(a4)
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
break}J.bh(o,m)
w=D.m.a4(J.aq(o),128)===0?15:16
break
case 15:w=17
return A.b(A.fK(D.a_,null,a0),$async$$1)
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
break}a6=g.gbY()-1
if(J.aq(o)!==0){a7=b0.r.aEW(a6).a
a8=b0.ay
if(a8!=null&&a8>=a7)b0.ay=a8+J.aq(o)
a4=b0.r
a5=a4.a
b0.r=new B.wJ(a5,a4.agQ(a4.b,0,a5,a6,o),Q.rm,a4.$ti)}else a7=0
if(!n){a4=b0.w
a4.$flags&2&&A.bM(a4)
a4[a6]=!0;++b0.Q}a4=!n&&b0.Q<h
b0.cy=a4
a5=!0
if(b0.Q!==1)if(a4){a4=g.gbY()
a5=b0.x
a4=a4===(a5==null?null:a5.d)||j.gE1()>=a2}else a4=a5
else a4=a5
if(a4){b0.an()
a4=j.b
j.a=a4==null?$.aaN.$0():a4}if(a9!==b0.f){w=1
break}if(J.aq(o)!==0&&k){if(e){b0.ay=a7
b0.ch=null
b0.xf(a7)}k=!1}if(n){w=1
break}case 4:g=b0.aFp(b1.Q)
w=3
break
case 5:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$1,v)},
$S:z+64}
B.cr_.prototype={
$1(d){var w,v,u,t
if(!(d instanceof B.wa)||this.a.x==null)return
w=this.a
v=w.cx
if(v!=null){u=d.a.Q
u===$&&A.f()
t=u.length!==v}else t=!1
if(!t){v=d.b
u=w.id
u=new A.bs(v,A.N(v).i("bs<1>")).aO(0,u.gdN(u))
v=u}else v=!0
if(v)w.aIm()},
$S:z+7}
B.cr2.prototype={
$1(d){return this.aXe(d)},
aXe(d){var w=0,v=A.l(x.Q),u,t=this,s,r,q,p,o,n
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
return A.b(B.azP(q,t.d),$async$$1)
case 6:case 4:p=f
if(p==null||o!==n.f){u=null
w=1
break}if(n.x!=null)n.id.E(0,r)
u=B.e32(d).eX(0,p)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$$1,v)},
$S:z+66}
B.cr1.prototype={
$0(){return D.c.H(this.a.k2,this.b)},
$S:0}
B.ctb.prototype={
$1(d){var w=this.a
w.c=!1
w.eP(0)},
$S:5}
B.bu4.prototype={
$0(){var w=this.a.a
w=w==null?null:B.eAW(w)
return w==null?C.RH:w},
$S:z+67}
B.cqK.prototype={
$1(d){return d.b.gao2()},
$S:z+68}
B.cqL.prototype={
$1(d){return d.a},
$S:z+69}
B.cqM.prototype={
$1(d){return d.b.gao2()},
$S:z+70}
B.cqN.prototype={
$1(d){return d.a},
$S:z+71}
B.cqI.prototype={
$0(){return A.a([],x.nN)},
$S:z+72}
B.cqO.prototype={
$1(d){return d>this.a},
$S:37}
B.cqU.prototype={
$2(d,e){return d==null||!e.giS()||d.d===A.n(e.gde(e))+"x"+A.n(e.gbd(e))+"/"+e.gm4().a},
$S:z+73}
B.cqT.prototype={
$1(d){var w,v,u=this.b.Q
u===$&&A.f()
if(d>u.length)return!0
w=u[d-1]
u=this.c
v=this.a
return!u.$2(v.c.h(0,d),w)||!u.$2(v.e.h(0,d),w)},
$S:37}
B.cqJ.prototype={
$1(d){return d.d===this.a},
$S:z+74}
B.cqP.prototype={
$2(d,e){var w=this.a
return J.qd(w.$1(e),w.$1(d))},
$S:48}
B.cqS.prototype={
$1(d){var w=D.m.a8(d.c*d.d*4)
return w},
$S:1244}
B.cqQ.prototype={
$2(d,e){return d+this.a.$1(e.a)},
$S:z+75}
B.cqR.prototype={
$2(d,e){return d+this.a.$1(e.a)},
$S:z+76}
B.crl.prototype={
$1(d){this.a.a.toString
return null},
$S:437}
B.cro.prototype={
$1(d){var w=d.giX()
return B.e7v(this.a,new A.v(-w.a,-w.b),!0)},
$S:407}
B.crj.prototype={
$1(d){var w=this.a
w.a.toString
B.eAJ(w,d)
w.eC=w.ep!=null&&d.c>0
w.ajY()
w.a.toString
return null},
$S:1246}
B.crk.prototype={
$1(d){var w,v,u,t=this.a
t.aif()
if(!t.eC){w=t.ge7().a.a[0]
v=t.at
v===$&&A.f()
v=!(w<v.a*0.999)
w=v}else w=!1
if(w)t.ep=null
if(t.as!=null){w=t.ge7()
v=w.a
u=t.as
u.toString
t.eo=B.B2(v,u,0)
t.da=w.a.a[0]
B.eAK(t)}w=t.aBS()
if((w==null?null:w.gd2())!==!0)t.a27()
t.a.toString
return null},
$S:438}
B.crm.prototype={
$3(d,e,f){return B.eAG(this.a,d,e,f)},
$S:z+116}
B.crd.prototype={
$1(d){return d.dR(0,-this.a.a.f.x2,0,1)},
$S:180}
B.cre.prototype={
$1(d){return d.dR(0,this.a.a.f.x2,0,1)},
$S:180}
B.crf.prototype={
$1(d){return d.dR(this.a.a.f.x2,0,0,1)},
$S:180}
B.crg.prototype={
$1(d){return d.dR(-this.a.a.f.x2,0,0,1)},
$S:180}
B.cri.prototype={
$1(d){var w,v=$.h9.da$
v===$&&A.f()
v=v.a
w=A.N(v).i("bp<2>")
if(new A.bp(v,w).k(0,D.kN)||new A.bp(v,w).k(0,D.lA))this.a.a.toString
return!1},
$S:407}
B.crp.prototype={
$1(d){return B.eAI(this.a,d)},
$S:1248}
B.crn.prototype={
$1(d){return B.eAH(this.a,d)},
$S:1249}
B.cr9.prototype={
$0(){var w,v,u=this.b
if(u.r!==0)return
u=u.ge7()
w=this.a.a
v=w.b
w=w.a
u.cb(0,v.ar(0,w.gB(w)))},
$S:0}
B.cr7.prototype={
$1(d){var w,v,u,t=this,s=t.b,r=new B.cr8(d,s),q=t.c,p=q.a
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
s.cb(0,p.ar(0,q.gB(q)))},
$S:z+78}
B.cr8.prototype={
$2(d,e){var w,v,u
if(e==null||e<1||e>this.a.a.length)return d
v=e-1
u=this.b.x.a[v]
v=this.a.a[v]
w=new A.v(u.a,u.b).al(0,new A.v(v.a,v.b))
v=new A.cY(new Float64Array(16))
v.bR(d)
v.dR(-w.a,-w.b,0,1)
return v},
$S:1250}
B.cra.prototype={
$0(){var w,v=this.b,u=this.a,t=u.b
t=B.dTk(v,B.eAB(v,u.a,t,this.c),u.b)
t.toString
w=v.as
w.toString
return v.adM(t,u.a,w)},
$S:1251}
B.bYy.prototype={
$0(){var w=this.a.a
if(w.c!=null)w.a.toString},
$S:0}
B.crS.prototype={
$2(d,e){return B.eAY(this.a,d,e)},
$S:286}
B.crR.prototype={
$0(){var w,v=this.a,u=v.gks().a,t=!0
if(!v.k4)if(!v.id.a){if(!v.k1.a){w=v.k3
w===$&&A.f()
w=u!==w}else w=t
t=w}v.k3=u
v.k4=!1
v.id.a=!1
v.k1.a=!1
if(t){w=v.c!=null
if(w)v.a.toString}else w=!1
if(w)B.jS(v,!1)
return null},
$S:0}
B.cry.prototype={
$1(d){return d+1},
$S:57}
B.crz.prototype={
$2(d,e){var w=this.a.x.a[e-1].fX(this.b)
return d+Math.max(0,w.c-w.a)*Math.max(0,w.d-w.b)},
$S:1253}
B.crA.prototype={
$1(d){return d+1},
$S:57}
B.crI.prototype={
$1(d){var w=d.gbl().al(0,this.a.gbl()),v=this.b.mw
return w.a*v.a+w.b*v.b>0},
$S:330}
B.crJ.prototype={
$1(d){var w=d.fX(this.a)
return Math.max(0,w.c-w.a)*Math.max(0,w.d-w.b)},
$S:410}
B.crx.prototype={
$2(d,e){var w,v,u,t=this.a,s=d.ik(t)
if(s!==e.ik(t))return s?-1:1
if(s){w=this.b
v=J.qd(w.$1(e),w.$1(d))
if(v!==0)return v}w=this.c
u=w.$1(d)
if(u!==w.$1(e))return u?-1:1
return D.l.ac(B.e7A(d,t),B.e7A(e,t))},
$S:1254}
B.crB.prototype={
$2(d,e){var w=this.b.x.a
return this.a.$2(w[e.a-1],w[d.a-1])},
$S:z+79}
B.crC.prototype={
$1(d){return!this.a.k(0,d)},
$S:37}
B.crD.prototype={
$4(d,e,f,g){var w=this.a.a.f.at
if(e.gde(e)>w||e.gbd(e)>w)return Math.min(w/e.gde(e),w/e.gbd(e))
return g},
$S:z+11}
B.crE.prototype={
$0(){if(this.a.b.k(0,this.b))B.jS(this.c,!1)},
$S:0}
B.crF.prototype={
$2(d,e){return this.a.$2(d.b,e.b)},
$S:z+80}
B.crG.prototype={
$1(d){return this.a.b.k(0,d.a.gbY())},
$S:z+81}
B.crH.prototype={
$1(d){var w=this.a.x.a
return w[d-1].gbl().al(0,w[this.b.gbY()-1].gbl()).gpx()},
$S:222}
B.crw.prototype={
$0(){var w=this,v=w.a,u=!1
if(v.c!=null)if(w.b==v.w)if(!w.c){v.a.toString
v=w.d===v.db}else v=!0
else v=u
else v=u
return v},
$S:44}
B.cru.prototype={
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
B.crv.prototype={
$0(){var w=this.a.rx,v=this.b,u=w.h(0,v),t=this.c.bj()
if(u==null?t==null:u===t)w.H(0,v)},
$S:12}
B.crO.prototype={
$1(d){return B.eAX(this.a,d)},
$S:404}
B.crP.prototype={
$1$relayout(d){return B.jS(this.a,!1)},
$0(){return this.$1$relayout(!1)},
$S:1256}
B.crN.prototype={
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
B.crK.prototype={
$0(){var w=this
return B.aOA(w.a,w.b,w.c,w.d,w.e,w.f)},
$S:0}
B.crq.prototype={
$0(){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
var $async$$0=A.h(function(b2,b3){if(b2===1){s.push(b3)
w=t}for(;;)switch(w){case 0:b0=q.b
if(b0.c!=null){b0.a.toString
f=q.c.a}else f=!0
if(f){if(q.d!=null){b0.pC===$&&A.f()
q.e.gbY()}w=1
break}f=q.f
e=f.c
d=q.e
p=e.h(0,d.gbY())
if(p!=null&&!p.e&&p.b===q.a.c){w=1
break}a0=q.a
o=D.l.a8(Math.max(1,D.l.a8(a0.a))*Math.max(1,D.l.a8(a0.b))*12)
a1=q.r
a2=a1===C.H6
if(a2){a3=b0.gks().aai(!0)
a4=p
if(a4==null)a4=null
else{a4=a4.c
a4=a4==null?null:a4.e}n=a3+(a4==null?0:a4)
m=o<=n?1:Math.sqrt(n/(a0.a*a0.b*12))
if(m<1)a3=m<0.5||b0.gks().e>0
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
o=D.l.a8(Math.max(1,D.l.a8(a5))*Math.max(1,D.l.a8(a6))*12)}if(o>b0.gks().aai(!0)){a3=p
if(a3!=null){a3=a3.c
if(a3!=null)a3.caW(!1)}}}a3=b0.gks()
a4=o
l=a3.aWa(a4,f.b.k(0,d.gbY())&&b0.gks().e<=b0.gks().f,a2)
if(l==null){f.a=!0
w=1
break}k=null
t=4
a2=a0.a
a3=a0.b
a4=b0.gai4()
b0.a.toString
a7=q.c
w=7
return A.b(B.Y0(d,C.vR,a4,a7,null,512,a3,a2,null,a1,null,0,0),$async$$0)
case 7:k=b3
a1=!0
if(k!=null)if(b0.c!=null){b0.a.toString
a1=a7.a}if(a1){e=!1
if(k==null)if(b0.c!=null){b0.a.toString
e=!a7.a}if(e)B.dTo(b0,f.x,d.gbY(),q.w,x.i)
e=q.d
if(e!=null){if(k==null)a8="pdfium returned no image"
else a8=b0.c==null?"viewer gone":"cancelled mid-render"
j=a8
b0.pC===$&&A.f()
d.gbY()
A.n(j)
e.gzx()}r=[1]
w=5
break}i=new B.q4(k,a0.c,A.n(d.gde(d))+"x"+A.n(d.gbd(d))+"/"+d.gm4().a)
k=null
if(b0.c!=null){b0.a.toString
a1=a7.a}else a1=!0
if(a1){i.p()
r=[1]
w=5
break}if(!B.e7D(b0,f,d.gbY(),i,l,!1)){r=[1]
w=5
break}a1=e.h(0,d.gbY())
if(a1!=null)a1.p()
e.m(0,d.gbY(),i)
e=f.x.H(0,d.gbY())
if(e!=null)e.p()
if(f===b0.id)b0.ayH()
e=q.d
if(e!=null){h=0-q.x
b0.pC===$&&A.f()
d.gbY()
D.l.ab(a0.a)
D.l.ab(a0.b)
e.gzx()
if(h>0)D.l.aS(h/1024,0)}B.jS(b0,!1)
r.push(6)
w=5
break
case 4:t=3
b1=s.pop()
g=A.a0(b1)
if(b0.c!=null){b0.a.toString
e=!q.c.a}else e=!1
if(e)B.dTo(b0,f.x,d.gbY(),q.w,x.i)
f=q.d
if(f!=null){b0.pC===$&&A.f()
d.gbY()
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
B.crM.prototype={
$1(d){var w,v,u=this,t=!1
if(d.f*d.r<=u.b){w=u.d
v=u.a.a
if(d.a.u(0,u.c))if(d.c===v){t=d.b
t=t.a<=w.a&&t.b<=w.b&&t.c>=w.c&&t.d>=w.d}}return t},
$S:z+83}
B.crL.prototype={
$0(){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i
var $async$$0=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:n=q.a
m=n.w
l=q.b
k=m.h(0,l.gbY())
j=q.c
i=j.bj()
if(k==null?i!=null:k!==i){w=1
break}t=3
k=q.d
if(!B.a1K(k,n)||q.e.a){r=[1]
w=4
break}w=6
return A.b(B.crr(k,n,l,q.f,q.e),$async$$0)
case 6:p=e
if(p!=null){i=m.h(0,l.gbY())
o=j.bj()
o=i==null?o==null:i===o
i=o}else i=!1
if(i){i=n.e
o=i.H(0,l.gbY())
if(o!=null)o.p()
i.m(0,l.gbY(),p)
i=n.y.H(0,l.gbY())
if(i!=null)i.p()
if(n===k.id)k.ayH()
B.jS(k,!1)}else{k=p
if(k!=null)k.p()}r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
k=m.h(0,l.gbY())
j=j.bj()
if(k==null?j==null:k===j){m.H(0,l.gbY())
m=q.d
if(m.c!=null&&n===m.id){n=m.d
if(n!=null)n.gDh().eP(0)}}w=r.pop()
break
case 5:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$0,v)},
$S:2}
B.crs.prototype={
$0(){var w,v=this,u=v.a,t=!1
if(B.a1K(u,v.b))if(!v.c.a){t=v.d
w=t.gbY()
u=u.x.a
u=w<=u.length&&u[t.gbY()-1].u(0,v.e.a)}else u=t
else u=t
return u},
$S:44}
B.crt.prototype={
$0(){var w,v=this,u=v.a
if(u.c!=null){u.a.toString
w=!v.b.a}else w=!1
if(w)B.dTo(u,v.c.y,v.d.gbY(),v.e,x.ay)},
$S:0}
B.crT.prototype={
$0(){var w=this.a,v=w.c!=null
if(v)w.a.toString
if(v)B.jS(w,!1)
return null},
$S:0}
B.ct6.prototype={
$1(d){return B.eBb(this.a,d)},
$S:64}
B.ct7.prototype={
$1(d){var w=this.a
B.e7K(w,B.LS(w,d.a))
w.aT=w.bf
return null},
$S:38}
B.ct5.prototype={
$1(d){var w=this.a
B.e7K(w,B.LS(w,d.a))
w.ap=C.l0
w.aD=!1
B.jS(w,!1)
return null},
$S:47}
B.csD.prototype={
$0(){return B.LT(this.a,!0)},
$S:0}
B.csW.prototype={
$3(d,e,f){var w,v
if(d==null)return null
w=this.a
w.a.toString
v=B.eBe(w)
w.gUX()
return v.$2(this.b,new B.aan(!0,d,e,w))},
$S:z+84}
B.csV.prototype={
$0(){var w=this.b,v=this.a.$3(w.aTX(this.c,w.ba),null,w.aY)
w=A.a([],x.p)
if(v!=null)w.push(v)
return w},
$S:1257}
B.csX.prototype={
$1(d){var w=d instanceof A.e0||d instanceof A.bW
return w},
$S:1258}
B.csY.prototype={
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
$S:1259}
B.csE.prototype={
$8$margin$marginOnBottom$marginOnTop(d,e,f,g,h,i,j,k){var w,v,u,t,s,r,q,p,o,n=this
if(d==null||g==null)return null
w=A.ee()
v=A.ee()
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
case 2:if(g.c===C.vS){w.b=p+i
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
B.csF.prototype={
$1(d){var w=this.a
w.lV=d.aaw(this.b)
B.jS(w,!1)},
$S:z+3}
B.csG.prototype={
$1(d){var w=this.a
w.zE=d.aaw(this.b)
B.jS(w,!1)},
$S:z+3}
B.csQ.prototype={
$1(d){var w=this.a
w.hB=C.hD
B.jS(w,!1)
return null},
$S:55}
B.csR.prototype={
$1(d){var w=this.a
w.hB=C.l0
B.jS(w,!1)
return null},
$S:51}
B.csS.prototype={
$1(d){var w=this.a
w.hB=C.hD
B.jS(w,!1)
return null},
$S:242}
B.csO.prototype={
$1(d){return B.e7H(this.a,C.hD,d)},
$S:64}
B.csP.prototype={
$1(d){return B.e7I(this.a,C.hD,d)},
$S:38}
B.csN.prototype={
$1(d){return B.e7G(this.a,C.hD,d)},
$S:47}
B.csH.prototype={
$1(d){var w=this.a
w.hO=d.aaw(this.b)
B.jS(w,!1)},
$S:z+3}
B.csK.prototype={
$1(d){var w=this.a
w.hB=C.i_
B.jS(w,!1)
return null},
$S:55}
B.csL.prototype={
$1(d){var w=this.a
w.hB=C.l0
B.jS(w,!1)
return null},
$S:51}
B.csM.prototype={
$1(d){var w=this.a
w.hB=C.i_
B.jS(w,!1)
return null},
$S:242}
B.csI.prototype={
$1(d){return B.e7H(this.a,C.i_,d)},
$S:64}
B.csJ.prototype={
$1(d){return B.e7I(this.a,C.i_,d)},
$S:38}
B.csU.prototype={
$1(d){return B.e7G(this.a,C.i_,d)},
$S:47}
B.csT.prototype={
$1(d){var w=this.a
w.jr=d.aaw(this.b)
B.jS(w,!1)},
$S:z+3}
B.ct9.prototype={
$3(d,e,f){var w=d.a,v=d.b===C.zz?w.c-w.a:w.d-w.b
return v*this.a.ge7().a.a[0]<72},
$S:z+87}
B.csy.prototype={
$2(d,e){var w,v=this.a
if(v.a)d.a6B(this.b,D.C,4,!0)
$.aH()
w=A.b3()
w.r=v.b.gB(0)
w.b=D.aX
d.bv(this.b,w)},
$S:286}
B.csz.prototype={
$1(d){var w=d.a,v=!1
if(w>=0)if(w<=30){w=d.b
w=w>=0&&w<=30}else w=v
else w=v
return w},
$S:404}
B.ct1.prototype={
$3(d,e,f){return B.eB7(this.a,d,e,f)},
$S:z+88}
B.ct4.prototype={
$3(d,e,f){return B.eBa(this.a,d,e,f)},
$S:z+89}
B.csB.prototype={
$2(d,e){var w=null
return A.pl(A.eW(w,w,w,new B.a0F(new B.csA(this.a,this.b,d),w,w),new A.ao(e.b,e.d)),D.a1,w)},
$S:1260}
B.csA.prototype={
$2(d,e){var w=this.a,v=w.a,u=w.b,t=Math.max(e.a/(w.c-v),e.b/(w.d-u)),s=d.c
J.bJ(s.save())
d.aW(0,t)
s.translate(-v,-u)
u=this.b
u.a.toString
B.e7C(u,d,u.k1,null,!0,D.qS,262144,t*A.ac(this.c,null,x.w).w.b,w)
s.restore()},
$S:286}
B.ct2.prototype={
$7(d,e,f,g,h,i,j){var w=null,v=h.a,u=h.b,t=80/Math.min(v,u),s=A.p(30),r=A.a([new A.bv(2,D.ap,Br.L8,D.N,8)],x.V)
return A.r(w,A.dE(A.p(30),new A.aa(v*t,u*t,g,w),D.a1,w),D.h,w,w,new A.u(w,w,w,s,r,w,D.k),w,w,w,w,w,w,w,w)},
$S:z+90}
B.ct0.prototype={
$2(d,e){return B.eB6(this.a,d,e)},
$S:z+91}
B.csw.prototype={
$0(){return this.a.f.a5K()},
$S:0}
B.csx.prototype={
$0(){return this.a.f.FD()},
$S:0}
B.ct3.prototype={
$0(){var w=this.a
B.aOE(w)
B.LT(w,!0)
return null},
$S:0}
B.ct8.prototype={
$1(d){return B.eBd(this.a,d)},
$S:5}
B.ct_.prototype={
$2(d,e){var w=Math.min(48,e/2)
if(w<=0)return 0
if(d<w)return-600*D.l.U((w-d)/w,0,1)
if(d>e-w)return 600*D.l.U((d-e+w)/w,0,1)
return 0},
$S:85}
B.csZ.prototype={
$1(d){var w=this.a,v=this.b.ge7().a.a[0]
return d.dR(-w.a/v,-w.b/v,0,1)},
$S:180}
B.cta.prototype={
$0(){var w=this.a
if(w.ax.c!=null)w.an()},
$S:12}
B.btF.prototype={
$1(d){return this.a.a[d-1]},
$S:1261}
B.btG.prototype={
$2(d,e){return d.jO(e)},
$S:1262}
B.cs5.prototype={
$0(){},
$S:0}
B.cs6.prototype={
$0(){},
$S:0}
B.cs1.prototype={
$0(){var w=this.a
if(w.c!=null){w.a.toString
w=this.b===w.cx&&this.c==w.w}else w=!1
return w},
$S:44}
B.crY.prototype={
$1(d){var w
if(d>=1){w=this.a.Q
w===$&&A.f()
w=d<=w.length}else w=!1
return w},
$S:37}
B.crZ.prototype={
$1(d){var w=this.a.Q
w===$&&A.f()
return!w[d-1].giS()},
$S:37}
B.cs_.prototype={
$3(d,e,f){if(this.a.$0()){A.GL().$1("PdfViewer: Loaded "+d+" of "+e+" pages in "+this.b.gzx()+" ms")
return!0}return!1},
$S:z+92}
B.cs0.prototype={
$1(d){return d.giS()},
$S:z+4}
B.cs4.prototype={
$0(){var w=this.a,v=w.a.f.k4
return v==null?null:v.$1(w.w)},
$S:0}
B.cs7.prototype={
$1(d){return d>=this.a&&d<=this.b},
$S:37}
B.cs3.prototype={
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
$S:27}
B.css.prototype={
$1(d){var w=this.a
if(d)$.dzn.E(0,w)
else $.dzn.H(0,w)
return null},
$S:6}
B.cst.prototype={
$2(d,e){var w=this.a
w.cP=d
return A.dn(new B.csr(w))},
$S:1263}
B.csr.prototype={
$2(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=this.a,a0=d.w.z
a0=a0==null?e:(a0.a&16)!==0
w=new A.ao(a2.b,a2.d)
d.a.toString
v=$.yl.gte().a
v=v
d.bRh(w)
if(d.x==null)return D.b5
d.a.toString
u=d.ge7()
t=d.a
t.toString
s=B.eAR(d)
r=d.at
r===$&&A.f()
t=t.f
q=B.eAM(d)
p=B.eAN(d)
o=B.eAO(d)
n=B.eAS(d)
m=B.eAL(d)
l=B.eAQ(d)
if(A.ch()!==D.e0)if(A.ch()!==D.fz)A.ch()
k=d.aKt(2,e)
j=d.aKu(2,e)
d.gUX()
i=B.aOF(d)?e:B.eBj(d)
h=B.aOF(d)?e:B.eBk(d)
g=B.aOF(d)?e:B.eBi(d)
f=A.dU([D.fQ,D.fR],x.hm)
d.a.toString
f.E(0,D.jv)
i=A.ku(A.cL(e,A.eW(e,e,e,new B.a0F(B.eB3(d),B.eB1(d),e),d.x.b),D.qD,!1,e,e,e,e,e,e,e,e,e,e,e,e,g,i,h,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,f,!1,D.aJ),D.I4,D.iJ,e,e,e,e,!0)
j=A.a([new A.fr(v,new B.a8B(t.f,C.b5U,e,s,A.cL(D.cj,A.cL(D.jf,i,D.G,!1,e,e,e,e,e,e,e,e,e,new B.csj(d),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,Bt.asH,!1,D.aJ),D.G,!1,e,e,new B.csk(d),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new B.csl(d),e,e,e,new B.csm(d),e,e,e,e,e,e,e,!1,D.aJ),!1,!0,!0,1,r.b,r.a,e,t.k1,q,p,o,u,n,m,l,e,e,!0,!1,new A.f_(k.a-1,j.a-1),d.fy),e)],x.p)
if(d.ch&&v)D.c.v(j,d.bfd(a1))
if(d.ch)d.gGI().a.a.toString
if(d.ch)D.c.v(j,d.bfc(a1))
if(d.ch)d.gGI().a.a.toString
u=d.ch
if(u)d.a.toString
if(u)D.c.v(j,B.eBc(d,a1,w,a0!==!1))
return A.w_(D.iJ,new B.aOu(d.bn,new A.aN(D.U,e,D.Z,D.v,j,e),e),e,e,new B.csn(d),new B.cso(d),new B.csp(d),e,e,new B.csq(d))},
$S:285}
B.csn.prototype={
$1(d){return this.a.a26(d,d.geG(),d.gdz(d))},
$S:86}
B.csp.prototype={
$1(d){return this.a.a26(d,d.geG(),d.gdz(d))},
$S:429}
B.csq.prototype={
$1(d){return this.a.a26(d,d.geG(),d.gdz(d))},
$S:142}
B.cso.prototype={
$1(d){return this.a.a26(d,d.geG(),d.gdz(d))},
$S:242}
B.csm.prototype={
$1(d){return this.a.a0C(d.a,C.dnW)},
$S:84}
B.csk.prototype={
$1(d){return this.a.a0C(d.a,C.dnX)},
$S:60}
B.csl.prototype={
$1(d){return this.a.a0C(d.a,C.dnZ)},
$S:84}
B.csj.prototype={
$1(d){return this.a.a0C(d.a,C.dnY)},
$S:327}
B.csb.prototype={
$0(){if(this.b){var w=this.a
if(w.d!=null)w.a.toString}},
$S:0}
B.csc.prototype={
$0(){var w,v,u,t=this.a
t.ax=t.P=t.bJV()
t.aiC()
w=t.b_
w.toString
v=t.at
v===$&&A.f()
t.go=w.ark(v)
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
B.crh(u,D.N,v,D.a_)}t.Yt(this.b,Math.max(t.at.a,t.ge7().a.a[0]))
w=t.ax
w.toString
if(w<=t.x.a.length)B.Gc(t,null,D.a_,w)},
$S:0}
B.csd.prototype={
$0(){var w=this.a,v=!0
if(w.c!=null)if(this.b===w.cy){v=w.d
v=(v==null?null:v.gmC())!==!0}if(v)return
w.a.toString
this.c.$0()},
$S:12}
B.cse.prototype={
$0(){var w=this,v=w.a,u=v.bb
if(u!=null)u.aU5(w.e,v.ge7().a.a[0],!0,!1,w.c,w.b,w.d)
if(v.cH==null)v.axJ(w.e)},
$S:0}
B.csf.prototype={
$0(){var w=this,v=w.a,u=!0
if(v.c!=null)if(w.b===v.cy){u=v.d
u=(u==null?null:u.gmC())!==!0}if(u)return
u=v.bb
if(u!=null)u.aU5(w.f,v.ge7().a.a[0],w.r,w.w,w.d,w.c,w.e)
v.axJ(w.f)
u=!0
if(v.c!=null)if(w.b===v.cy){v=v.d
v=(v==null?null:v.gmC())!==!0}else v=u
else v=u
if(v)return
if(w.w)w.x.$0()},
$S:12}
B.csa.prototype={
$0(){var w=this.a
w.bJ=!1
if(w.cY)B.e7w(w)
B.jS(w,!1)},
$S:0}
B.cs9.prototype={
$0(){var w=this.a,v=w.a.f.R8
return v==null?null:v.$1(w.ax)},
$S:0}
B.crV.prototype={
$1(d){return d.b>=1},
$S:1265}
B.crW.prototype={
$1(d){return d.a},
$S:1266}
B.crX.prototype={
$2(d,e){return d.b>e.b?d:e},
$S:1267}
B.cs8.prototype={
$0(){var w=this.a
if(w.c==null)return
w.a.toString},
$S:0}
B.cs2.prototype={
$0(){return B.jS(this.a,!1)},
$S:0}
B.csg.prototype={
$1(d){var w=this,v=w.b,u=w.c.Q
u===$&&A.f()
if(v.a.a<=u.length){u=d.b
v=new A.bs(u,A.N(u).i("bs<1>")).aO(0,new B.csh(w.d,v))}else v=!0
if(v)w.a.a=!0},
$S:z+93}
B.csh.prototype={
$1(d){return d>=this.a.a.a&&d<=this.b.a.a},
$S:37}
B.csi.prototype={
$0(){var w=this,v=w.b,u=!1
if(v.c!=null)if(w.c===v.cy)if(!w.a.a){v=w.e.Q
v===$&&A.f()
v=w.d.a.a<=v.length}else v=u
else v=u
else v=u
return v},
$S:44}
B.csu.prototype={
$1(d){return this.a.push(D.b.Z(d.a.b,d.b,d.c))},
$S:z+94}
B.csv.prototype={
$1(d){var w=this.a
return d.d.aP6(w.a,w.b,0)},
$S:z+95}
B.bti.prototype={
$1(d){return 1-d},
$S:4}
B.btj.prototype={
$1(d){return D.m.U(D.l.ab((this.a+(2*d-this.b)*this.c)/2),0,255)},
$S:57}
B.btk.prototype={
$1(d){return d.c===this.a},
$S:z+96}
B.btl.prototype={
$0(){return C.amG},
$S:z+97}
B.btw.prototype={
$1(d){return d instanceof B.wa&&d.b.V(0,this.a.gbY())},
$S:z+98}
B.btv.prototype={
$1(d){var w=x.gk.a(d).b.h(0,this.a.gbY())
w.toString
return w},
$S:z+99}
B.btA.prototype={
$1(d){var w=this.a
if((w.a.a&30)===0)w.cM(0,d)},
$S:z+100}
B.btB.prototype={
$2(d,e){var w=this.a
if((w.a.a&30)===0)w.iN(d,e)},
$S:30}
B.btx.prototype={
$1(d){if(d.glm(d).giS())this.a.$1(d.glm(d))},
$S:z+101}
B.bty.prototype={
$0(){return this.a.$1(null)},
$S:0}
B.btz.prototype={
$1(d){return this.a.$1(null)},
$S:161}
B.btK.prototype={
$1(d){return!(d instanceof B.IX)},
$S:z+4}
B.btQ.prototype={
$0(){return B.dRG(this.a,!1)},
$S:z+103}
B.btR.prototype={
$1(d){var w=this,v=w.a,u=v.d,t=w.b,s=u.h(0,t.gbY()),r=w.c.bj()
if(s==null?r==null:s===r){u.H(0,t.gbY())
if(t.giS()&&w.d.u(0,new A.Y(!1,!1))){v.c.m(0,t.gbY(),d)
if(!v.e.V(0,t.gbY()))v.f.E(0,t.gbY())
v.r=v.r+B.e31(d)
v.q(0)}}return d},
$S:z+104}
B.btS.prototype={
$2(d,e){var w=this.a.d,v=this.b,u=w.h(0,v.gbY()),t=this.c.bj()
if(u==null?t==null:u===t)w.H(0,v.gbY())
A.m1(d,e)},
$S:170}
B.btN.prototype={
$1(d){return!this.a.e.V(0,d)},
$S:37}
B.btO.prototype={
$2(d,e){return!this.a.e.V(0,d)},
$S:z+105}
B.btP.prototype={
$2(d,e){return d+96+J.aq(e.e)*8},
$S:z+106}
B.btM.prototype={
$1(d){var w,v,u,t,s,r
if(d instanceof B.wa){w=d.a.Q
w===$&&A.f()
v=w.length
w=this.a
if(v<w.a)for(u=this.b,t=u.c,t=A.cl(new A.bs(t,A.N(t).i("bs<1>")),x.S),s=u.d,t.v(0,new A.bs(s,A.N(s).i("bs<1>"))),t=A.dd(t,t.r,A.N(t).c),s=t.$ti.c;t.t();){r=t.d
if(r==null)r=s.a(r)
if(r>v)u.Ey(r)}w.a=v
for(w=d.b,w=new A.ik(w,w.r,w.e),u=this.b;w.t();)u.Ey(w.d)}},
$S:z+7}
B.btT.prototype={
$2(d,e){return d.b-e.b},
$S:z+107}
B.bu0.prototype={
$1(d){var w=d.a,v=w[0]
if(Math.abs(v)>Math.abs(w[1]))return v>0?C.mD:C.H7
else return C.zz},
$S:z+108}
B.btY.prototype={
$2(d,e){var w
if(d===e||d+1===e)return C.H8
w=this.b
return this.a.$1(w[d].gbl().aQf(w[e-1].gbl()))},
$S:z+109}
B.btV.prototype={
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
g.d.push(new B.j4(m,u,Math.min(l,m+(u-n)*o),n))
break
case 1:u=a0.b
n=a0.d
m=s.c
l=t.a
l=m<l?l:m
g.d.push(new B.j4(Math.max(m,l-(u-n)*o),u,l,n))
break
case 2:u=a0.c
n=a0.a
k=t.d
j=s.b
j=k>j?j:k
g.d.push(new B.j4(n,k,u,Math.max(j,k-(u-n)*o)))
break}w.pX(0," ")}}else if(a1){if(d>0){switch(f.a){case 0:case 3:u=a0.c
g.d.push(new B.j4(u,a0.b,u,a0.d))
break
case 1:u=a0.a
g.d.push(new B.j4(u,a0.b,u,a0.d))
break
case 2:u=a0.d
g.d.push(new B.j4(a0.a,u,a0.c,u))
break}w.pX(0,"\n")}}else{switch(f.a){case 0:case 1:case 3:for(u=g.b,n=g.d,i=a0.b,h=a0.d,q=d;q<e;++q){p=u[q]
n.push(new B.j4(p.a,i,p.c,h))}break
case 2:for(u=g.b,n=g.d,i=a0.a,h=a0.c,q=d;q<e;++q){p=u[q]
n.push(new B.j4(i,p.b,h,p.d))}break}w.pX(0,D.b.Z(g.e,d,e))}w=w.a.length
if(w>v)g.f.push(new A.aQg(f,w-v))}},
$4(d,e,f,g){return this.$6$isNewLine$isSpace(d,e,f,g,!1,!1)},
$5$isNewLine(d,e,f,g,h){return this.$6$isNewLine$isSpace(d,e,f,g,h,!1)},
$5$isSpace(d,e,f,g,h){return this.$6$isNewLine$isSpace(d,e,f,g,!1,h)},
$S:z+110}
B.btW.prototype={
$4(d,e,f,g){var w,v,u,t,s,r,q,p,o=this.a,n=o.length,m=$.ehb().hL(0,D.b.Z(this.b,d,e))
for(w=new A.o4(m.a,m.b,m.c),v=this.c,u=x.F,t=d;w.t();){s=w.d
r=(s==null?u.a(s):s).b
q=r.index
p=d+q
v.$4(t,p,f,g)
t=d+(q+r[0].length)
v.$5$isSpace(p,t,f,g,!0)}v.$4(t,e,f,g)
return o.length-n},
$S:z+111}
B.btX.prototype={
$2(d,e){var w,v=d+1,u=this.a
if(v>=u.length)return e
w=u[v]
if(w.a>=w.c||w.b<=w.d)return e
return u[d].gbl().aQf(w.gbl())},
$S:1268}
B.bu_.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o=A.a([],x.o3),n=e-1,m=this.a,l=new A.r9(new Float64Array(2))
l.asy(1,0)
w=m.$2(d,l)
for(v=d+1,l=this.b,u=d;v<n;){t=m.$2(v,w)
if(w.bUf(t)>1.5){s=v+1
o.push(new A.ak8(l.$1(w),s,u))
v+=2
if(v===e){u=s
break}w=m.$2(s,t)
u=s
continue}r=new Float64Array(2)
q=new A.r9(r)
p=w.a
r[1]=p[1]
r[0]=p[0]
q.E(0,t);++v
w=q}if(u<e)o.push(new A.ak8(l.$1(w),e,u))
return o},
$S:z+112}
B.btZ.prototype={
$3$newLineEnd(d,e,f){var w,v,u,t,s,r,q,p,o=this,n=o.a.$2(d,e),m=o.b.$2(d,e),l=m.slice(0),k=A.a(l,A.a2(m))
if(k.length>=2)for(m=o.c,l=o.d,w=f!=null,v=o.e,u=0;u<k.length;){t=k[u]
s=t.c
r=t.b
q=B.Y5(m,r,s)
p=t.a
l.$4(s,r,p,q);++u
if(u===k.length&&w)v.$5$isNewLine(r,f,p,q,!0)}else{q=B.Y5(o.c,e,d)
o.d.$4(d,e,n,q)
if(f!=null)o.e.$5$isNewLine(e,f,n,q,!0)}},
$2(d,e){return this.$3$newLineEnd(d,e,null)},
$S:1269}
B.dLv.prototype={
$0(){return this.aXw(this.b)},
aXw(d){var w=0,v=A.l(d),u,t=this,s,r,q
var $async$$0=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:q=t.a.$0()
w=x.g7.b(q)?3:4
break
case 3:s=q
r=t.b
w=5
return A.b(r.i("a9<0>").b(s)?s:A.dc(s,r),$async$$0)
case 5:q=f
case 4:u=q
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S(){return this.b.i("a9<0>()")}};(function aliases(){var w=B.apm.prototype
w.b5Z=w.p
w=B.aow.prototype
w.b58=w.p
w=B.aia.prototype
w.b40=w.p
w=B.apf.prototype
w.b5S=w.p})();(function installTearOffs(){var w=a._instance_1u,v=a._instance_0u,u=a._static_0,t=a.installInstanceTearOff,s=a._static_1,r=a.installStaticTearOff
w(B.ahE.prototype,"gbz6","a1d",8)
var q
v(q=B.anq.prototype,"gaEy","bzZ",0)
w(q,"gbgw","bgx",9)
w(q,"gbgy","bgz",47)
w(q,"gbgA","bgB",54)
w(q,"gbgu","bgv",55)
v(B.am4.prototype,"gbF4","bF5",0)
u(B,"eSn","eCt",113)
v(q=B.amR.prototype,"gavA","bc1",0)
v(q,"gavj","YI",2)
v(q,"gbP4","S9",2)
v(q=B.alZ.prototype,"gavE","avF",0)
v(q,"gb8q","b8r",0)
v(q,"gbp7","bp8",0)
w(q,"gbfQ","bfR",8)
v(q,"gbKQ","aIB",0)
v(q,"gbbv","Gk",2)
v(q,"gaAk","BQ",2)
v(q,"gb92","b93",0)
v(q,"gb9A","b9B",0)
v(q,"gbF0","bF1",0)
w(q,"gbcz","YN",25)
t(q,"gbcj",0,4,null,["$4"],["bck"],26,0,0)
v(q,"gbbG","Gm",2)
v(q,"gbpa","aAW",0)
v(q,"gaut","b97",0)
s(B,"eUB","eIP",114)
w(q=B.WY.prototype,"gbyd","bye",51)
w(q,"gbyf","byg",52)
w(q,"gbyb","byc",53)
w(q,"gbDV","bDW",13)
w(q,"gbyh","aDR",13)
v(q,"gPZ","by7",0)
w(q,"gbDT","bDU",9)
v(q,"gQ_","by8",0)
v(q,"gagS","by9",0)
w(B.ahI.prototype,"gbB9","bBa",60)
v(B.aag.prototype,"geh","p",0)
t(B.z9.prototype,"gc6U",0,3,null,["$3"],["c6V"],63,0,0)
r(B,"eQq",4,null,["$4"],["eEX"],115,0)
v(B.B3.prototype,"gaGF","bG3",0)
v(q=B.ajj.prototype,"gahX","a1U",0)
v(q,"gaFW","bE8",0)
v(q,"gaFQ","bDJ",0)
w(q,"gbD9","bDa",7)
t(B.azR.prototype,"gzj",1,0,function(){return{keepPinned:!1}},["$1$keepPinned","$0"],["aOO","a6"],102,0,0)
r(B,"eUt",1,null,["$1$1","$1"],["ed6",function(d){return B.ed6(d,x.z)}],77,0)})();(function inheritance(){var w=a.mixinHard,v=a.mixin,u=a.inheritMany,t=a.inherit
u(A.fg,[B.buS,B.FG,B.axl,B.a_r,B.arF,B.ahJ,B.aaf,B.bth,B.E2,B.a2S,B.a2G,B.a2l,B.azV,B.Pv,B.Pw,B.qM,B.Y7,B.pB,B.nV,B.Pu,B.btg,B.aak,B.lD])
u(A.Q,[B.bjQ,B.HE,B.hw,B.bKU,B.bc,B.I8,B.lm,B.kg,B.abM,B.En,B.az2,B.Pp,B.zP,B.I4,B.B7,B.mG,B.Q8,B.aek,B.E0,B.qL,B.IW,B.ctc,B.buc,B.rX,B.E1,B.fP,B.Ps,B.bsb,B.a1G,B.bsk,B.uw,B.a_j,B.bRC,B.bu2,B.a80,B.btE,B.btD,B.Y2,B.btt,B.aah,B.SS,B.aSi,B.cqH,B.akN,B.aOw,B.SX,B.cqi,B.q4,B.c3i,B.btu,B.cqG,B.bYx,B.IY,B.nd,B.Y1,B.azQ,B.bu5,B.bu6,B.aan,B.B4,B.aap,B.azW,B.bu7,B.crU,B.bu9,B.aaq,B.bu8,B.bub,B.bua,B.bud,B.bID,B.aae,B.azJ,B.Pr,B.wa,B.azK,B.azN,B.azO,B.y2,B.btH,B.IX,B.y3,B.azR,B.btL,B.azT,B.y4,B.j4,B.Pt,B.k0,B.qN,B.pC,B.aam])
u(A.bY,[B.b8g,B.b8j,B.b8k,B.b8i,B.bUp,B.bfw,B.dxJ,B.dDp,B.bcV,B.c3Z,B.c4_,B.dEm,B.dEn,B.dEo,B.bio,B.biq,B.dDu,B.dDv,B.cfC,B.cfE,B.cfL,B.dKq,B.dKo,B.dKp,B.dO2,B.dNJ,B.dNK,B.dNM,B.dun,B.duo,B.dut,B.dus,B.dup,B.duq,B.dur,B.duj,B.duk,B.dui,B.dul,B.ctl,B.b3F,B.dAx,B.dAy,B.cNQ,B.cNY,B.dJV,B.dyt,B.dys,B.dfN,B.df3,B.dfg,B.dff,B.dfb,B.dfd,B.dfh,B.dfi,B.df7,B.df4,B.dfo,B.deV,B.deW,B.dfG,B.cI3,B.cI4,B.cHN,B.cHS,B.cGQ,B.cIc,B.cHV,B.cHT,B.cI1,B.cH7,B.cGX,B.cGW,B.cGV,B.cGR,B.cGT,B.cGS,B.cHw,B.cHx,B.cHr,B.cHq,B.cHp,B.cH8,B.cI7,B.cHO,B.cHP,B.cHI,B.cHH,B.cHG,B.cHo,B.cHh,B.cHi,B.cHb,B.cHl,B.cHa,B.cIA,B.cIx,B.dD0,B.dxY,B.dxZ,B.dy_,B.dsq,B.dsr,B.cDL,B.ch5,B.btq,B.btn,B.dM1,B.dM6,B.buf,B.bug,B.bui,B.bul,B.cqA,B.cqs,B.cqC,B.cqD,B.cqy,B.cqt,B.cqu,B.cqF,B.cqW,B.cqY,B.dBQ,B.bsh,B.bse,B.bsf,B.bsd,B.bsi,B.bsj,B.bsl,B.dLO,B.cr5,B.bRE,B.bRG,B.bRD,B.dwK,B.btJ,B.cqZ,B.cr0,B.cr_,B.cr2,B.ctb,B.cqK,B.cqL,B.cqM,B.cqN,B.cqO,B.cqT,B.cqJ,B.cqS,B.crl,B.cro,B.crj,B.crk,B.crm,B.crd,B.cre,B.crf,B.crg,B.cri,B.crp,B.crn,B.cr7,B.cry,B.crA,B.crI,B.crJ,B.crC,B.crD,B.crG,B.crH,B.crO,B.crP,B.crM,B.ct6,B.ct7,B.ct5,B.csW,B.csX,B.csY,B.csE,B.csF,B.csG,B.csQ,B.csR,B.csS,B.csO,B.csP,B.csN,B.csH,B.csK,B.csL,B.csM,B.csI,B.csJ,B.csU,B.csT,B.ct9,B.csz,B.ct1,B.ct4,B.ct2,B.ct8,B.csZ,B.btF,B.crY,B.crZ,B.cs_,B.cs0,B.cs7,B.css,B.csn,B.csp,B.csq,B.cso,B.csm,B.csk,B.csl,B.csj,B.crV,B.crW,B.csg,B.csh,B.csu,B.csv,B.bti,B.btj,B.btk,B.btw,B.btv,B.btA,B.btx,B.btz,B.btK,B.btR,B.btN,B.btM,B.bu0,B.btV,B.btW,B.btZ])
u(A.ck,[B.dFh,B.bly,B.dDo,B.dos,B.dor,B.doq,B.bip,B.cfD,B.cfH,B.cfI,B.cfG,B.cfJ,B.cfF,B.cfK,B.cfM,B.cfN,B.cfO,B.cfP,B.dud,B.due,B.dug,B.duh,B.duf,B.dua,B.dFc,B.cNO,B.cNP,B.cNR,B.cNS,B.cNT,B.cNU,B.cNW,B.cNV,B.dtj,B.dtk,B.bMU,B.bO6,B.dfM,B.df2,B.deR,B.df0,B.df1,B.deT,B.deS,B.dfj,B.dfr,B.dfa,B.dfc,B.df9,B.df8,B.df5,B.df6,B.dfn,B.dfm,B.dfl,B.deX,B.deY,B.deZ,B.deU,B.dfw,B.dfx,B.dfv,B.dfy,B.dfu,B.dfE,B.dfF,B.dft,B.dfH,B.dfI,B.dfJ,B.dfK,B.dfL,B.dfz,B.dfs,B.dfA,B.dfB,B.dfC,B.dfD,B.cHL,B.cHM,B.cHy,B.cGP,B.cI5,B.cHR,B.cI9,B.cHz,B.cHA,B.cIB,B.cHQ,B.cHU,B.cHW,B.cHX,B.cHY,B.cHZ,B.cI_,B.cI0,B.cI2,B.cGY,B.cGZ,B.cH_,B.cH0,B.cH1,B.cH2,B.cH3,B.cGU,B.cH4,B.cH5,B.cH6,B.cHs,B.cHt,B.cHu,B.cHv,B.cIa,B.cId,B.cH9,B.cHE,B.cHF,B.cHB,B.cHC,B.cHD,B.cHJ,B.cHK,B.cIb,B.cI6,B.cHf,B.cHe,B.cHg,B.cHd,B.cHj,B.cHc,B.cHk,B.cHm,B.cHn,B.cIm,B.cIl,B.cIn,B.cIk,B.cIo,B.cIt,B.cIj,B.cIv,B.cIi,B.cIh,B.cIy,B.cIz,B.cIp,B.cIq,B.cIr,B.cIg,B.cIs,B.cIe,B.cIf,B.cNZ,B.cO_,B.dNn,B.dst,B.dsu,B.dsv,B.dss,B.dsw,B.dsx,B.dsy,B.dsz,B.cDK,B.cDI,B.cDM,B.cDJ,B.btr,B.bto,B.btm,B.btC,B.buh,B.buj,B.cqz,B.cqE,B.cqB,B.cqw,B.cqv,B.cqx,B.cqV,B.cqX,B.bko,B.bsg,B.dLQ,B.dwJ,B.bts,B.cr3,B.cr1,B.bu4,B.cqI,B.cr9,B.cra,B.bYy,B.crR,B.crE,B.crw,B.cru,B.crv,B.crN,B.crK,B.crq,B.crL,B.crs,B.crt,B.crT,B.csD,B.csV,B.csw,B.csx,B.ct3,B.cta,B.cs5,B.cs6,B.cs1,B.cs4,B.cs3,B.csb,B.csc,B.csd,B.cse,B.csf,B.csa,B.cs9,B.cs8,B.cs2,B.csi,B.btl,B.bty,B.btQ,B.dLv])
u(A.a_,[B.atU,B.a53,B.aM9,B.aKd,B.aKq,B.aOI,B.OG,B.aeJ,B.awa,B.axu,B.ay5,B.qn,B.atX,B.aM8,B.aHw,B.agV,B.aKp,B.aN7,B.aJw,B.aI9,B.afr,B.ahN,B.afx,B.aKe,B.atV,B.atW,B.aMb,B.agX,B.aKs,B.ang,B.aJy,B.aOK,B.aMa,B.afy,B.agW,B.aKr,B.aOJ,B.anf,B.aJx,B.aIa,B.aih,B.aWo,B.Ls,B.SI,B.aHx,B.agM,B.aRQ,B.aRS,B.aRR,B.aMZ,B.Mb,B.af3,B.a0s,B.a8l,B.ZX,B.a_0,B.awf,B.axq,B.aMz])
u(A.cK,[B.ctd,B.bk2,B.bfx,B.bfy,B.bfv,B.cw_,B.cg0,B.c_b,B.cg6,B.dot,B.czn,B.dNL,B.dJX,B.duc,B.dub,B.dum,B.cNX,B.df_,B.dfe,B.dfp,B.dfq,B.dfk,B.cI8,B.cIu,B.cIw,B.dLp,B.dNo,B.cDN,B.buk,B.bsc,B.bsm,B.bsn,B.dLR,B.cr4,B.cr6,B.bRF,B.bu3,B.bFH,B.bFI,B.cqU,B.cqP,B.cqQ,B.cqR,B.cr8,B.crS,B.crz,B.crx,B.crB,B.crF,B.csy,B.csB,B.csA,B.ct0,B.ct_,B.btG,B.cst,B.csr,B.crX,B.btB,B.btS,B.btO,B.btP,B.btT,B.btY,B.btX,B.bu_])
u(A.kr,[B.aKi,B.aSL,B.aOQ,B.a0F])
u(A.X,[B.Yy,B.Rk,B.Oq,B.adK,B.QQ,B.Rp,B.Lu,B.KN,B.K1,B.QP,B.Ro,B.Bu,B.a8B,B.ahH,B.aao,B.Lm,B.Y6])
u(A.a7,[B.apm,B.aUQ,B.ahE,B.anq,B.am4,B.aV_,B.aow,B.amR,B.alZ,B.aU5,B.aUZ,B.alK,B.aia,B.ahI,B.aOx,B.aWv,B.apf])
t(B.aPP,B.apm)
t(B.aHA,B.aow)
t(B.ad2,B.Bu)
t(B.ch4,A.A4)
u(B.qL,[B.azM,B.azL])
u(A.b7,[B.IV,B.z9])
t(B.bue,B.buc)
t(B.aOt,B.rX)
t(B.aOv,B.E1)
t(B.aXc,B.fP)
t(B.LR,B.aXc)
t(B.aaj,B.Ps)
t(B.WY,B.aia)
t(B.aKA,A.mw)
t(B.aCV,B.btE)
u(A.ms,[B.aag,B.aOH])
t(B.azU,B.z9)
u(A.b0,[B.wJ,B.aeb])
t(B.B3,A.aei)
t(B.re,B.akN)
t(B.LQ,B.q4)
t(B.aOu,A.cN)
t(B.aOG,Ab.ae5)
t(B.ajj,B.apf)
t(B.azX,B.bu7)
t(B.aar,B.bu9)
t(B.azY,B.bub)
t(B.azS,B.azN)
u(B.y3,[B.aal,B.Y3])
w(B.apm,A.er)
w(B.aow,A.er)
v(B.aXc,B.btH)
w(B.aia,A.iq)
w(B.apf,A.iq)})()
A.bF(b.typeUniverse,JSON.parse('{"atU":{"a_":[],"m":[]},"a53":{"a_":[],"m":[]},"aM9":{"a_":[],"m":[]},"aKd":{"a_":[],"m":[]},"aKq":{"a_":[],"m":[]},"aOI":{"a_":[],"m":[]},"OG":{"a_":[],"m":[]},"aeJ":{"a_":[],"m":[]},"awa":{"a_":[],"m":[]},"aKi":{"b7":[]},"aSL":{"b7":[]},"axu":{"a_":[],"m":[]},"ay5":{"a_":[],"m":[]},"Yy":{"X":[],"m":[]},"qn":{"a_":[],"m":[]},"aPP":{"a7":["Yy"]},"atX":{"a_":[],"m":[]},"aM8":{"a_":[],"m":[]},"aHw":{"a_":[],"m":[]},"agV":{"a_":[],"m":[]},"aKp":{"a_":[],"m":[]},"aN7":{"a_":[],"m":[]},"aJw":{"a_":[],"m":[]},"aI9":{"a_":[],"m":[]},"afr":{"a_":[],"m":[]},"ahN":{"a_":[],"m":[]},"afx":{"a_":[],"m":[]},"aKe":{"a_":[],"m":[]},"atV":{"a_":[],"m":[]},"atW":{"a_":[],"m":[]},"aMb":{"a_":[],"m":[]},"agX":{"a_":[],"m":[]},"aKs":{"a_":[],"m":[]},"ang":{"a_":[],"m":[]},"aJy":{"a_":[],"m":[]},"aOK":{"a_":[],"m":[]},"aMa":{"a_":[],"m":[]},"afy":{"a_":[],"m":[]},"agW":{"a_":[],"m":[]},"aKr":{"a_":[],"m":[]},"aOJ":{"a_":[],"m":[]},"anf":{"a_":[],"m":[]},"aJx":{"a_":[],"m":[]},"aIa":{"a_":[],"m":[]},"aih":{"a_":[],"m":[]},"aWo":{"a_":[],"m":[]},"Ls":{"a_":[],"m":[]},"SI":{"a_":[],"m":[]},"aHx":{"a_":[],"m":[]},"agM":{"a_":[],"m":[]},"Rk":{"X":[],"m":[]},"aUQ":{"a7":["Rk"]},"aRQ":{"a_":[],"m":[]},"aRS":{"a_":[],"m":[]},"aRR":{"a_":[],"m":[]},"aMZ":{"a_":[],"m":[]},"Mb":{"a_":[],"m":[]},"af3":{"a_":[],"m":[]},"a0s":{"a_":[],"m":[]},"Oq":{"X":[],"m":[]},"adK":{"X":[],"m":[]},"ahE":{"a7":["Oq"]},"anq":{"a7":["adK"]},"a8l":{"a_":[],"m":[]},"aOQ":{"b7":[]},"QQ":{"X":[],"m":[]},"am4":{"a7":["QQ"]},"Rp":{"X":[],"m":[]},"aV_":{"a7":["Rp"]},"ZX":{"a_":[],"m":[]},"a_0":{"a_":[],"m":[]},"Lu":{"X":[],"m":[]},"QP":{"X":[],"m":[]},"aHA":{"a7":["Lu"]},"KN":{"X":[],"m":[]},"amR":{"a7":["KN"]},"K1":{"X":[],"m":[]},"alZ":{"a7":["K1"]},"aU5":{"a7":["QP"]},"awf":{"a_":[],"m":[]},"Ro":{"X":[],"m":[]},"aek":{"bw":[]},"aUZ":{"a7":["Ro"]},"Bu":{"X":[],"m":[]},"alK":{"a7":["Bu<1,2>"]},"ad2":{"Bu":["1","fG<1>"],"X":[],"m":[],"Bu.T":"1","Bu.S":"fG<1>"},"axq":{"a_":[],"m":[]},"IV":{"b7":[]},"azM":{"qL":[]},"azL":{"qL":[]},"LR":{"fP":[]},"aOt":{"rX":[]},"aOv":{"E1":[]},"aaj":{"Ps":[]},"a8B":{"X":[],"m":[]},"WY":{"a7":["a8B"]},"aMz":{"a_":[],"m":[]},"aKA":{"mw":["mx"],"mw.T":"mx"},"ahH":{"X":[],"m":[]},"ahI":{"a7":["ahH"]},"aao":{"X":[],"m":[]},"aOx":{"a7":["aao"]},"Lm":{"X":[],"m":[]},"aWv":{"a7":["Lm"]},"aag":{"b7":[]},"azU":{"z9":["pC"],"b7":[],"z9.T":"pC"},"z9":{"b7":[]},"wJ":{"b0":["1"],"L":["1"],"ca":["1"],"J":["1"],"b0.E":"1","J.E":"1"},"B3":{"b7":[]},"re":{"akN":[]},"LQ":{"q4":[]},"Y6":{"X":[],"m":[]},"aOH":{"b7":[]},"aOu":{"cN":[],"cO":[],"m":[]},"a0F":{"b7":[]},"aOG":{"eh":["cY"],"b7":[]},"ajj":{"a7":["Y6"]},"wa":{"y1":[]},"Pr":{"y1":[]},"azK":{"y1":[]},"azN":{"bw":[]},"azS":{"bw":[]},"IX":{"dRH":[],"fP":[]},"ets":{"dRH":[],"fP":[]},"aal":{"y3":[]},"Y3":{"y3":[]},"aeb":{"b0":["1"],"L":["1"],"ca":["1"],"J":["1"],"b0.E":"1","J.E":"1"}}'))
var y={d:"CAP\xcdTULO I \u203a DAS NORMAS FUNDAMENTAIS DO PROCESSO CIVIL",g:"CAP\xcdTULO II \u203a DA APLICA\xc7\xc3O DAS NORMAS PROCESSUAIS",p:"LIVRO II \u203a DA FUN\xc7\xc3O JURISDICIONAL \u203a T\xcdTULO I \u203a DA JURISDI\xc7\xc3O E DA A\xc7\xc3O",k:"LIVRO II \u203a DA FUN\xc7\xc3O JURISDICIONAL \u203a T\xcdTULO II \u203a CAP\xcdTULO II \u203a DA COOPERA\xc7\xc3O INTERNACIONAL \u203a SE\xc7\xc3O I \u203a DISPOSI\xc7\xd5ES GERAIS",o:"LIVRO II \u203a DA FUN\xc7\xc3O JURISDICIONAL \u203a T\xcdTULO II \u203a DOS LIMITES DA JURISDI\xc7\xc3O NACIONAL",l:"N\xe3o encontrei videoaula deste tema agora. Confira a conex\xe3o e toque em tentar de novo.",j:"Os termos que aparecem no artigo ou s\xe3o necess\xe1rios para entender a frase dele sem trocar o sentido.",r:"You cannot add items while items are being added from addStream",B:"mapas/personagem-codigo-penal-art1-legalidade.jpg",f:"mapas/personagem-codigo-penal-art2-tempo.jpg"}
var x=(function rtii(){var w=A.K
return{T:w("zP"),fg:w("oi<A>"),jS:w("oi<o>"),gS:w("jI"),b6:w("tW"),M:w("a3<c,Q>"),l:w("a3<c,c>"),b:w("c5<c>"),bE:w("Af"),in:w("kM"),mj:w("a9<bH>"),gE:w("a9<k0>"),g6:w("a9<A>"),g7:w("a9<@>"),c4:w("a9<pu?>"),hh:w("a9<k0?>"),p8:w("a9<~>"),g4:w("dx<o,F>"),mv:w("dx<o,L<bc>>"),dm:w("kg"),B:w("pu"),V:w("q<bv>"),W:w("q<F>"),mo:w("q<kL>"),lu:w("q<iF>"),I:w("q<j0>"),lE:w("q<a9<L<mG>>>"),en:w("q<a9<@>>"),hV:w("q<ht>"),fR:w("q<iJ<a7<X>>>"),gA:w("q<I8>"),Z:w("q<kg>"),k:w("q<fM>"),E:w("q<L<c>>"),mN:w("q<L<c?>>"),nD:w("q<aU<fP,o>>"),J:w("q<V<c,Q>>"),c:w("q<V<c,@>>"),n:w("q<bc>"),oG:w("q<az2>"),A:w("q<Pp>"),eV:w("q<ar>"),v:w("q<fk>"),nS:w("q<azO>"),jz:w("q<aah>"),hs:w("q<y2>"),G:w("q<fP>"),bG:w("q<Y2>"),nN:w("q<E1>"),jf:w("q<qN>"),d:w("q<j4>"),U:w("q<hw>"),jn:w("q<+direction,length(lD,o)>"),ka:w("q<+numero,texto(c,c)>"),oP:w("q<+texto,titulo(c,c)>"),gC:w("q<+fim,inicio(U,U)>"),if:w("q<+itens,nota,titulo(L<c>,c,c)>"),jm:w("q<+page,rect,scale(fP,ag,U)>"),o3:w("q<+dir,end,start(lD,o,o)>"),m0:w("q<+index,pageNumber,text(a_j,o,C3<k0>)>"),db:w("q<+fim,inicio,palavra(o,o,c)>"),bR:w("q<+nivel,pagina,titulo(o,o,c)>"),aF:w("q<+fim,inicio,linha,trecho(o,o,o,c)>"),oR:w("q<ag>"),fh:w("q<ao>"),s:w("q<c>"),cI:w("q<k3>"),mH:w("q<bm>"),dg:w("q<t>"),lg:w("q<FG>"),R:w("q<mG>"),p:w("q<m>"),u:w("q<U>"),t:w("q<o>"),dM:w("q<Q?>"),mf:w("q<c?>"),f7:w("q<~()>"),i5:w("q<~(Hr,ag,fP)>"),bp:w("aQ"),eM:w("qC<fP,o>"),fO:w("qC<k0,L<+bounds,direction,text(j4,lD,c)>>"),at:w("c8<WY>"),C:w("c8<a7<X>>"),oJ:w("L<bc>"),fA:w("L<y2>"),kV:w("L<E1>"),L:w("L<mG>"),j:w("L<@>"),f4:w("L<o>"),ik:w("an"),bF:w("aU<fP,o>"),gc:w("aU<c,c>"),p4:w("aU<o,fP>"),ea:w("V<c,@>"),f:w("V<@,@>"),Y:w("V<Q?,@>"),gQ:w("ab<c,c>"),aD:w("mx"),md:w("cY"),w:w("d5"),P:w("bH"),K:w("Q"),ay:w("uw"),x:w("rX"),bU:w("y1"),gk:w("wa"),cl:w("aah"),eZ:w("y2"),jy:w("fP"),g0:w("dRH"),ni:w("y3"),a:w("k0"),mq:w("qN"),pc:w("pC"),jP:w("j4"),kz:w("etx"),hm:w("ne"),ec:w("Ba"),mI:w("uz"),kg:w("+(V<Q?,@>,aQ?)"),lf:w("+priority,token(aak,E1)"),jM:w("+autoDetect,links,page(A,L<e30>,fP)"),mW:w("ag"),F:w("oM"),r:w("av"),pe:w("abM"),ip:w("Q8"),gi:w("cj<c>"),p6:w("ad2<cY>"),N:w("c"),cF:w("iQ<mx>"),hU:w("adT"),e:w("aZ<v>"),_:w("aZ<U>"),ev:w("ia"),b4:w("lK<qN>"),hO:w("aeb<j4>"),O:w("z<c>"),hy:w("z<a_r>"),eu:w("f6<A>"),eg:w("mG"),bm:w("R<L<c>>"),ad:w("R<bc>"),iE:w("R<Pp>"),kq:w("R<+texto,titulo(c,c)>"),m1:w("R<+itens,nota,titulo(L<c>,c,c)>"),nn:w("R<c>"),ci:w("R<mG>"),fT:w("R<o>"),l9:w("m"),jV:w("bC<A>"),jk:w("bC<@>"),ck:w("bC<fP?>"),h:w("bC<~>"),gX:w("agL<aQ>"),g5:w("aT<A>"),j_:w("aT<@>"),oj:w("aT<fP?>"),aq:w("aT<c?>"),D:w("aT<~>"),ll:w("e7k"),jp:w("wJ<pC>"),fL:w("SX"),dd:w("re<uw>"),n5:w("re<U>"),m:w("q4"),cu:w("LQ"),m8:w("eAz"),oh:w("LR"),gd:w("aOw"),eb:w("akN"),q:w("fl"),fv:w("a2l"),be:w("jb<aam>"),kK:w("jb<+bounds,direction,text(j4,lD,c)>"),mr:w("jb<eAz>"),gT:w("o9<k0>"),hR:w("bS<F?>"),y:w("A"),i:w("U"),z:w("@"),S:w("o"),go:w("xl?"),o:w("HE?"),cw:w("pu?"),iq:w("L<kg>?"),g:w("L<@>?"),X:w("Q?"),ld:w("IW?"),ds:w("Ps?"),jK:w("fP?"),cq:w("Pt?"),Q:w("k0?"),gx:w("av?"),ju:w("Q8?"),jv:w("c?"),l6:w("C3<rX>?"),eG:w("LQ?"),fU:w("A?"),H:w("~"),cj:w("~()"),ez:w("~(wa)")}})();(function constants(){var w=a.makeConstList
C.aAf=new B.arF(0,"salvar")
C.Vv=new B.arF(1,"remover")
C.aAW=new A.f4(0.07,A.K("f4<U>"))
C.ct3=w([],x.A)
C.lV=new B.zP("",C.ct3,"")
C.aGk=new A.ay(A6.w4,D.aB,A6.w4,D.aB)
C.aHm=new A.aC(0,1/0,0,220)
C.aHq=new A.aC(0,1/0,200,1/0)
C.aHr=new A.aC(36,1/0,29,1/0)
C.aHy=new A.aC(19,1/0,19,1/0)
C.aI1=new A.u(D.y,null,null,BH.x3,null,null,D.k)
C.K7=new A.as(D.L,1,D.D,-1)
C.aH5=new A.bq(C.K7,D.A,C.K7,D.A)
C.aIN=new A.u(D.L,null,C.aH5,null,null,null,D.k)
C.aGZ=new A.bq(C.K7,D.A,D.A,D.A)
C.aJg=new A.u(D.L,null,C.aGZ,null,null,null,D.k)
C.aJq=new A.u(D.qg,null,null,null,null,null,D.k)
C.aWv=new A.F(1,0.058823529411764705,0.058823529411764705,0.07450980392156863,D.q)
C.WH=new A.u(C.aWv,null,null,D.jD,null,null,D.k)
C.aJI=new A.u(U.oK,null,null,null,null,null,D.k)
C.aJV=new A.u(D.y,null,AQ.Wb,null,null,null,D.k)
C.daB=new A.v(2,2)
C.tF=new A.bv(2,D.ap,D.cK,C.daB,4)
C.aLx=new A.rQ(A.ePA(),A.K("rQ<o>"))
C.aMA=new B.azS()
C.BK=new B.aap()
C.aMB=new B.azX()
C.BL=new B.B4()
C.aMC=new B.azY()
C.aN4=new B.aek()
C.a3c=new A.a4(A4.md,54,D.a4,null,null,null)
C.XA=new A.cV(D.x,null,null,C.a3c,null)
C.bxe=new B.a8l("volume",32,D.f,null)
C.aQ8=new A.cV(D.x,null,null,C.bxe,null)
C.aRP=new A.F(0.8,0.06666666666666667,0.06666666666666667,0.0784313725490196,D.q)
C.aS3=new A.F(1,0.8313725490196079,0.6862745098039216,0.21568627450980393,D.q)
C.aTO=new A.F(0.4,1,0.7568627450980392,0.027450980392156862,D.q)
C.YJ=new A.F(1,0.22745098039215686,0.1803921568627451,0.0196078431372549,D.q)
C.aVi=new A.F(1,0.1607843137254902,0.1450980392156863,0.1411764705882353,D.q)
C.aVH=new A.F(1,0.10588235294117647,0.10588235294117647,0.12549019607843137,D.q)
C.CA=new A.F(1,0.8431372549019608,0.8627450980392157,0.9019607843137255,D.q)
C.LJ=new A.F(0.30196078431372547,0.9921568627450981,0.9019607843137255,0.5411764705882353,D.q)
C.aWU=new A.fX(D.ow,!0,null,null)
C.Ou=new A.af(62374,"MaterialIcons",!1)
C.bvQ=new A.a4(C.Ou,44,D.la,null,null,null)
C.aP8=new A.cV(D.x,null,null,C.bvQ,null)
C.aX1=new A.fX(U.oK,!0,C.aP8,null)
C.bqT=new A.a4(A4.md,44,D.a4,null,null,null)
C.eiB=new A.E("Imagem ainda n\xe3o gerada para este artigo.",null,AJ.U3,D.I,null,null,null,null,null,null,null)
C.czJ=w([C.bqT,D.X,C.eiB],x.p)
C.aXj=new A.ea(D.B,D.d,D.E,D.j,null,D.i,null,0,C.czJ,null)
C.ZC=new A.VL(2,"active")
C.b16=new A.b2(19e5)
C.b29=new A.O(0,42,0,42)
C.b2a=new A.O(0,4,0,36)
C.b2n=new A.O(10,10,10,6)
C.b2x=new A.O(12,10,14,10)
C.b2D=new A.O(12,6,4,6)
C.b2E=new A.O(12,7,8,7)
C.b2X=new A.O(14,9,16,9)
C.b34=new A.O(16,10,16,12)
C.b3e=new A.O(16,12,16,36)
C.b3q=new A.O(16,16,16,20)
C.b3z=new A.O(16,24,16,28)
C.a06=new A.O(16,4,16,36)
C.b3P=new A.O(16,8,16,110)
C.b3T=new A.O(16,8,8,8)
C.b3U=new A.O(16,9,16,9)
C.b3Y=new A.O(18,13,18,16)
C.b4_=new A.O(18,14,18,14)
C.MQ=new A.O(18,20,18,20)
C.b4m=new A.O(20,14,20,14)
C.b4n=new A.O(20,14,20,22)
C.b4q=new A.O(20,16,10,8)
C.b4G=new A.O(20,8,16,12)
C.b5m=new A.O(32,0,0,0)
C.b5r=new A.O(46,20,18,24)
C.b5L=new A.O(8,2,8,4)
C.a0I=new A.O(8,8,16,4)
C.N7=new A.O(9,5,9,5)
C.b5U=new A.O(1/0,1/0,1/0,1/0)
C.wF=new A.t(!0,D.bT,null,null,null,null,12,D.Y,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ek8=new A.E("IDEIA CENTRAL",null,C.wF,null,null,null,null,null,null,null,null)
C.b6q=new A.aO(1,D.P,C.ek8,null)
C.avy=new A.t(!0,A5.cT,null,null,null,null,11,D.Y,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e87=new A.E("ANOTA\xc7\xd5ES",null,C.avy,null,null,null,null,null,null,null,null)
C.b6A=new A.aO(8,D.P,C.e87,null)
C.eno=new A.E("Anota\xe7\xe3o do grifo",null,Ad.wA,null,null,null,null,null,null,null,null)
C.aT3=new A.F(1,0.7215686274509804,0.7215686274509804,0.7529411764705882,D.q)
C.dUJ=new A.t(!0,C.aT3,null,null,null,null,12.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.efB=new A.E("Salva junto do trecho, na sua conta.",null,C.dUJ,null,null,null,null,null,null,null,null)
C.chi=w([C.eno,C.efB],x.p)
C.aXL=new A.ea(D.B,D.d,D.e,D.n,null,D.i,null,0,C.chi,null)
C.b6J=new A.aO(1,D.P,C.aXL,null)
C.e_B=new A.t(!0,D.bs,null,null,null,null,13,D.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.eg8=new A.E("Grifo pronto",null,C.e_B,null,null,null,null,null,null,null,null)
C.b7c=new A.aO(1,D.P,C.eg8,null)
C.e_7=new A.t(!0,C.CA,null,null,null,null,12.5,D.p,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.emY=new A.E("Cena ilustrativa do artigo",null,C.e_7,null,null,null,null,null,null,null,null)
C.b7S=new A.aO(1,D.P,C.emY,null)
C.edI=new A.E("PEGADINHAS DO ARTIGO",null,C.wF,null,null,null,null,null,null,null,null)
C.b7W=new A.aO(1,D.P,C.edI,null)
C.bma=new A.af(58041,"MaterialIcons",!1)
C.a1R=new A.af(58128,"MaterialIcons",!1)
C.bmG=new A.af(58887,"MaterialIcons",!1)
C.a2g=new A.af(61378,"MaterialIcons",!1)
C.bnd=new A.af(61487,"MaterialIcons",!1)
C.bng=new A.af(61572,"MaterialIcons",!0)
C.bnr=new A.af(61713,"MaterialIcons",!1)
C.bnD=new A.af(61877,"MaterialIcons",!1)
C.a2q=new A.af(62080,"MaterialIcons",!1)
C.bnW=new A.af(62163,"MaterialIcons",!1)
C.a2w=new A.af(62472,"MaterialIcons",!1)
C.bof=new A.af(62600,"MaterialIcons",!1)
C.Ev=new A.af(984862,"MaterialIcons",!1)
C.boR=new A.a4(B2.O7,20,D.f,null,null,null)
C.boY=new A.a4(D.dx,21,D.bT,null,null,null)
C.bp3=new A.a4(BI.ln,null,null,null,null,null)
C.bmd=new A.af(58060,"MaterialIcons",!1)
C.bpc=new A.a4(C.bmd,null,null,null,null,null)
C.bpv=new A.a4(D.kA,20,D.bT,null,null,null)
C.bpF=new A.a4(Ay.v1,56,D.o,null,null,null)
C.bmR=new A.af(61153,"MaterialIcons",!1)
C.bpM=new A.a4(C.bmR,null,null,null,null,null)
C.bqq=new A.a4(D.lo,46,D.bT,null,null,null)
C.bqw=new A.a4(Am.p3,null,A9.C7,null,null,null)
C.bns=new A.af(61737,"MaterialIcons",!0)
C.bqy=new A.a4(C.bns,null,null,null,null,null)
C.bqE=new A.a4(C.Ev,23,D.bT,null,null,null)
C.a35=new A.a4(D.cN,26,null,null,null,null)
C.bon=new A.af(62686,"MaterialIcons",!1)
C.a3e=new A.a4(C.bon,null,null,null,null,null)
C.brG=new A.a4(D.qV,20,D.bT,null,null,null)
C.bso=new A.a4(Ax.dp,20,A9.C7,null,null,null)
C.bsp=new A.a4(BC.qW,22,D.f,null,null,null)
C.bsY=new A.a4(D.ck,44,D.a4,null,null,null)
C.btg=new A.a4(D.cS,20,D.bT,null,null,null)
C.btp=new A.a4(C.a1R,20,D.bs,null,null,null)
C.btB=new A.a4(D.dw,34,D.f,null,null,null)
C.bom=new A.af(62684,"MaterialIcons",!1)
C.a3y=new A.a4(C.bom,null,null,null,null,null)
C.a3A=new A.a4(D.uP,null,null,null,null,null)
C.bux=new A.a4(C4.nw,20,D.f,null,null,null)
C.buS=new A.a4(Ax.dp,18,A9.C7,null,null,null)
C.bv4=new A.a4(Bc.Os,null,null,null,null,null)
C.bv5=new A.a4(D.a2y,null,null,null,null,null)
C.bva=new A.a4(D.bX,15,D.c6,null,null,null)
C.bvK=new A.a4(A4.md,17,D.c6,null,null,null)
C.bvS=new A.a4(Bp.yJ,52,D.o,null,null,null)
C.bmc=new A.af(58059,"MaterialIcons",!1)
C.bwm=new A.a4(C.bmc,null,null,null,null,null)
C.a3R=new A.a4(Cd.jQ,null,D.dN,null,null,null)
C.bwF=new A.a4(Am.p3,null,L.cp,null,null,null)
C.bxF=new B.OG(1,"A lei precisa existir antes da conduta",null,null,null,null)
C.bxG=new B.OG(7,"Crime fora do Brasil, lei brasileira alcan\xe7ando",null,null,null,null)
C.ar=new B.axl(0,"essencial")
C.bC=new B.axl(1,"alta")
C.bxX=new A.fN(null,null,null,null,null,null,null,null,null,null,null,"Buscar neste artigo",null,D.cb,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,D.m6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,D.lU,!0,null,null,null,null,null)
C.byb=new A.fN(null,null,null,null,null,null,null,null,null,null,null,"Escreva sua anota\xe7\xe3o sobre este artigo...",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
C.bym=new A.fN(null,null,null,null,null,null,null,null,null,null,null,"Buscar no livro",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,D.kE,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,BB.vQ,!0,null,null,null,null,null)
C.c2p=w([D.j7,G.l7],x.W)
C.bXs=new A.aY(D.aN,D.b2,D.Q,C.c2p,null,null)
C.aTJ=new A.F(1,0.7019607843137254,0.058823529411764705,0.19215686274509805,D.q)
C.chz=w([D.m0,D.o,C.aTJ],x.W)
C.bXV=new A.aY(D.aN,D.b2,D.Q,C.chz,null,null)
C.bZ4=new A.OU(D.q6,A.K("OU<@>"))
C.cjv=w(["Janeiro: a pessoa vende o produto X, ainda sem lei definindo isso como crime.","Fevereiro: a lei nova \xe9 publicada e entra em vigor, definindo a conduta como crime, com pena prevista.","Depois: tentam punir o fato de janeiro, mas n\xe3o pode, porque a lei de fevereiro n\xe3o \xe9 anterior ao fato."],x.s)
C.boa=new A.af(62532,"MaterialIcons",!1)
C.dsq=new B.hw("Linha do tempo","Janeiro, fevereiro e depois","A data do fato decide qual lei pode alcan\xe7ar a conduta.",C.cjv,C.boa,D.t,null,D.t)
C.bnc=new A.af(61485,"MaterialIcons",!1)
C.dsp=new B.hw("Fato em janeiro","N\xe3o pode ser punido pela lei de fevereiro","Quando a pessoa agiu, ainda n\xe3o havia lei anterior definindo a conduta como crime.",D.t,C.bnc,D.t,null,D.t)
C.dsu=new B.hw("Fato depois da lei","A\xed sim pode responder","Se a pessoa pratica a conduta depois que a lei j\xe1 est\xe1 vigente, pode responder pelo crime e pela pena previstos nela.",D.t,AX.Ef,D.t,null,D.t)
C.dsx=new B.hw("Pena que aumenta depois","E se s\xf3 a pena aumentar depois?","A pena maior nova n\xe3o alcan\xe7a o fato antigo para prejudicar a pessoa. Vale a previs\xe3o que j\xe1 existia quando a conduta foi praticada, salvo lei posterior mais favor\xe1vel, na regra do art. 2\xba.",D.t,T.Ox,D.t,null,D.t)
C.bZh=w([C.dsq,C.dsp,C.dsu,C.dsx],x.U)
C.bZP=w([1],x.u)
C.flJ=new B.lm("Caput","Ficam sujeitos \xe0 lei brasileira, embora cometidos no estrangeiro:","Crime cometido fora do Brasil ainda pode ser punido pela lei brasileira.","\xc9 a ideia central: o lugar \xe9 fora, mas a lei que alcan\xe7a pode ser a daqui.","O caput abre a porta da extraterritorialidade. Ele n\xe3o lista crime nenhum: s\xf3 avisa que os casos seguintes, mesmo praticados no estrangeiro, ficam sujeitos \xe0 lei brasileira. Quem entra nessa porta \xe9 definido pelos incisos I e II e pelo par\xe1grafo 3\xba.","Caput \xe9 a regra geral, os incisos dizem quais crimes entram.","Fun\xe7\xe3o: anunciar a exce\xe7\xe3o \xe0 territorialidade. Sem os incisos, o caput sozinho n\xe3o alcan\xe7a crime nenhum.")
C.flG=new B.lm("Inciso I","I - os crimes:","Estes crimes l\xe1 fora respondem aqui de forma direta, sem condi\xe7\xe3o.","\xc9 o grupo forte do artigo: a lei brasileira alcan\xe7a e pronto.","O inciso I re\xfane os crimes que atingem o Brasil de forma mais grave. Para eles n\xe3o se pedem as cinco condi\xe7\xf5es do par\xe1grafo 2\xba, e o par\xe1grafo 1\xba ainda manda punir mesmo que a pessoa j\xe1 tenha sido absolvida ou condenada no estrangeiro.","Inciso I \xe9 direto, sem lista de condi\xe7\xf5es.","Fun\xe7\xe3o: separar o grupo incondicionado. As al\xedneas a a d dizem quais s\xe3o esses crimes.")
C.fly=new B.lm("Inciso I, Al\xednea a","a) contra a vida ou a liberdade do Presidente da Rep\xfablica;","Atentar contra o Presidente l\xe1 fora \xe9 responder pela lei brasileira.","Vale para a vida e para a liberdade do Presidente, onde quer que o fato aconte\xe7a.","A prote\xe7\xe3o \xe9 \xe0 pessoa do Presidente da Rep\xfablica, contra crime contra a vida ou contra a liberdade. Como est\xe1 no inciso I, n\xe3o depende de condi\xe7\xe3o nenhuma e vale mesmo com absolvi\xe7\xe3o ou condena\xe7\xe3o no estrangeiro, pelo par\xe1grafo 1\xba.","Presidente atingido l\xe1 fora, lei brasileira direta.","Quem entra: quem pratica crime contra a vida ou a liberdade do Presidente. Efeito: puni\xe7\xe3o pela lei brasileira sem condi\xe7\xf5es.")
C.flx=new B.lm("Inciso I, Al\xednea b","b) contra o patrim\xf4nio ou a f\xe9 p\xfablica da Uni\xe3o, do Distrito Federal, de Estado, de Territ\xf3rio, de Munic\xedpio, de empresa p\xfablica, sociedade de economia mista, autarquia ou funda\xe7\xe3o institu\xedda pelo Poder P\xfablico;","Mexeu com o dinheiro ou a f\xe9 p\xfablica do Poder P\xfablico l\xe1 fora, responde aqui.","Uni\xe3o, Estados, Munic\xedpios e as entidades p\xfablicas entram nessa prote\xe7\xe3o.","A al\xednea protege o patrim\xf4nio e a f\xe9 p\xfablica de todos os entes e entidades do Poder P\xfablico listados. Crime praticado no estrangeiro contra esse patrim\xf4nio ou essa f\xe9 p\xfablica fica sujeito \xe0 lei brasileira de forma direta, sem as condi\xe7\xf5es do par\xe1grafo 2\xba.","Patrim\xf4nio e f\xe9 p\xfablica protegidos em qualquer pa\xeds.","Quem entra: quem atinge patrim\xf4nio ou f\xe9 p\xfablica dos entes listados. Efeito: alcance direto da lei brasileira.")
C.flH=new B.lm("Inciso I, Al\xednea c","c) contra a administra\xe7\xe3o p\xfablica, por quem est\xe1 a seu servi\xe7o;","Quem serve \xe0 administra\xe7\xe3o e delinque contra ela l\xe1 fora responde aqui.","O detalhe \xe9 o autor: precisa estar a servi\xe7o da administra\xe7\xe3o p\xfablica.","N\xe3o \xe9 qualquer crime contra a administra\xe7\xe3o p\xfablica no estrangeiro: a al\xednea exige que o autor esteja a servi\xe7o dela. Cumprido isso, o alcance \xe9 direto, como todo o inciso I.","Servidor a servi\xe7o da administra\xe7\xe3o, crime l\xe1 fora, lei daqui.","Quem entra: a pessoa a servi\xe7o da administra\xe7\xe3o p\xfablica. Sem esse v\xednculo, a al\xednea n\xe3o se aplica.")
C.flF=new B.lm("Inciso I, Al\xednea d","d) de genoc\xeddio, quando o agente for brasileiro ou domiciliado no Brasil;","Genoc\xeddio por brasileiro ou domiciliado no Brasil responde pela lei brasileira.","O v\xednculo que importa aqui \xe9 o do agente com o Brasil.","O genoc\xeddio entra no grupo direto quando o agente \xe9 brasileiro ou domiciliado no Brasil, mesmo com o fato praticado no estrangeiro. N\xe3o se pedem as condi\xe7\xf5es do par\xe1grafo 2\xba.","Genoc\xeddio com agente ligado ao Brasil, alcance direto.","Quem entra: brasileiro ou domiciliado no Brasil que pratica genoc\xeddio. Efeito: lei brasileira sem condi\xe7\xf5es.")
C.flP=new B.lm("Inciso II","II - os crimes:","Estes crimes l\xe1 fora s\xf3 respondem aqui se as condi\xe7\xf5es se juntarem.","\xc9 o grupo condicionado: a porta existe, mas tem fechadura.","O inciso II tamb\xe9m alcan\xe7a crime praticado no estrangeiro, mas a aplica\xe7\xe3o da lei brasileira depende das cinco condi\xe7\xf5es cumulativas do par\xe1grafo 2\xba. Faltando uma, a lei brasileira n\xe3o se aplica por este caminho.","Inciso II s\xf3 com as cinco condi\xe7\xf5es do par\xe1grafo 2\xba.","Fun\xe7\xe3o: separar o grupo condicionado. As al\xedneas a a c dizem quais crimes, o par\xe1grafo 2\xba diz quando.")
C.flD=new B.lm("Inciso II, Al\xednea a","a) que, por tratado ou conven\xe7\xe3o, o Brasil se obrigou a reprimir;","Crime que o Brasil prometeu reprimir por tratado pode responder aqui.","A promessa internacional abre a porta, as condi\xe7\xf5es decidem.","Se um tratado ou conven\xe7\xe3o obriga o Brasil a reprimir aquele crime, ele entra no inciso II. Mas continua sendo grupo condicionado: a lei brasileira s\xf3 se aplica com as cinco condi\xe7\xf5es do par\xe1grafo 2\xba.","Tratado obriga a reprimir, condi\xe7\xf5es do par\xe1grafo 2\xba decidem.","Quem entra: crime coberto por tratado ou conven\xe7\xe3o assumido pelo Brasil. Efeito: alcance condicionado.")
C.flK=new B.lm("Inciso II, Al\xednea b","b) praticados por brasileiro;","Brasileiro que delinque l\xe1 fora pode responder aqui, com condi\xe7\xf5es.","Ser brasileiro abre a porta, mas n\xe3o dispensa as cinco condi\xe7\xf5es.","O crime praticado por brasileiro no estrangeiro entra no inciso II. Para a lei brasileira se aplicar, ainda precisam se juntar as condi\xe7\xf5es do par\xe1grafo 2\xba, como entrar no Brasil e o fato ser pun\xedvel tamb\xe9m l\xe1 fora.","Autor brasileiro, alcance condicionado ao par\xe1grafo 2\xba.","Quem entra: brasileiro que pratica crime no estrangeiro. Efeito: s\xf3 responde aqui com as cinco condi\xe7\xf5es.")
C.flO=new B.lm("Inciso II, Al\xednea c","c) praticados em aeronaves ou embarca\xe7\xf5es brasileiras, mercantes ou de propriedade privada, quando em territ\xf3rio estrangeiro e a\xed n\xe3o sejam julgados.","Crime em avi\xe3o ou navio brasileiro l\xe1 fora, sem julgamento l\xe1, pode vir para c\xe1.","Vale para aeronave e embarca\xe7\xe3o mercante ou privada, em territ\xf3rio estrangeiro.","A al\xednea cobre crime praticado em aeronave ou embarca\xe7\xe3o brasileira mercante ou de propriedade privada, quando estiver em territ\xf3rio estrangeiro e l\xe1 n\xe3o for julgado. Mesmo assim, \xe9 inciso II: valem as condi\xe7\xf5es do par\xe1grafo 2\xba.","Aeronave ou embarca\xe7\xe3o brasileira sem julgamento l\xe1, com condi\xe7\xf5es.","Quem entra: crime a bordo, em territ\xf3rio estrangeiro e sem julgamento l\xe1. Se j\xe1 houve julgamento l\xe1, a al\xednea n\xe3o abre.")
C.flN=new B.lm("Par\xe1grafo 1\xba","\xa7 1\xba Nos casos do inciso I, o agente \xe9 punido segundo a lei brasileira, ainda que absolvido ou condenado no estrangeiro.","No inciso I, nem absolvi\xe7\xe3o l\xe1 fora impede a puni\xe7\xe3o aqui.","Condenado l\xe1 tamb\xe9m n\xe3o impede: a lei brasileira pune de qualquer forma.","O par\xe1grafo 1\xba d\xe1 for\xe7a total ao inciso I. Mesmo que o agente j\xe1 tenha sido absolvido ou condenado no estrangeiro pelo mesmo fato, ele \xe9 punido segundo a lei brasileira. \xc9 o contr\xe1rio do inciso II, onde a absolvi\xe7\xe3o l\xe1 fora bloqueia.","Inciso I pune mesmo com absolvi\xe7\xe3o ou condena\xe7\xe3o l\xe1 fora.","Fun\xe7\xe3o: refor\xe7ar o inciso I e afastar o efeito do julgamento estrangeiro nesses casos.")
C.flE=new B.lm("Par\xe1grafo 2\xba","\xa7 2\xba Nos casos do inciso II, a aplica\xe7\xe3o da lei brasileira depende do concurso das seguintes condi\xe7\xf5es:","No inciso II, a lei brasileira s\xf3 entra com todas as condi\xe7\xf5es juntas.","S\xe3o cinco condi\xe7\xf5es cumulativas: faltou uma, n\xe3o se aplica.","O par\xe1grafo 2\xba \xe9 a fechadura do inciso II. As al\xedneas a a e listam cinco condi\xe7\xf5es que precisam concorrer ao mesmo tempo. \xc9 aqui que a maioria dos casos do inciso II trava.","Par\xe1grafo 2\xba: cinco condi\xe7\xf5es juntas ou nada.","Fun\xe7\xe3o: condicionar o inciso II. Cada al\xednea \xe9 uma condi\xe7\xe3o, todas obrigat\xf3rias.")
C.flC=new B.lm("Par\xe1grafo 2\xba, Al\xednea a","a) entrar o agente no territ\xf3rio nacional;","Primeira condi\xe7\xe3o: a pessoa precisa entrar no Brasil.","Sem entrar no territ\xf3rio nacional, a lei brasileira n\xe3o se aplica pelo inciso II.","A entrada do agente no territ\xf3rio nacional \xe9 a condi\xe7\xe3o de abertura do par\xe1grafo 2\xba. Enquanto ele estiver fora, o inciso II n\xe3o produz efeito por este caminho.","Condi\xe7\xe3o 1: entrar no Brasil.","O que pede: presen\xe7a do agente no territ\xf3rio nacional. Sem isso, as outras condi\xe7\xf5es nem s\xe3o examinadas.")
C.flI=new B.lm("Par\xe1grafo 2\xba, Al\xednea b","b) ser o fato pun\xedvel tamb\xe9m no pa\xeds em que foi praticado;","Segunda condi\xe7\xe3o: o fato tamb\xe9m precisa ser crime l\xe1 fora.","Se no pa\xeds do fato aquilo \xe9 permitido, a lei brasileira n\xe3o alcan\xe7a pelo inciso II.","\xc9 a dupla punibilidade: o fato precisa ser pun\xedvel no Brasil e tamb\xe9m no pa\xeds onde foi praticado. Faltando a punibilidade l\xe1 fora, a condi\xe7\xe3o falha e o inciso II n\xe3o se aplica.","Condi\xe7\xe3o 2: pun\xedvel aqui e l\xe1 fora.","O que pede: crime nos dois pa\xedses. Efeito de faltar: fecha a porta do inciso II.")
C.flA=new B.lm("Par\xe1grafo 2\xba, Al\xednea c","c) estar o crime inclu\xeddo entre aqueles pelos quais a lei brasileira autoriza a extradi\xe7\xe3o;","Terceira condi\xe7\xe3o: precisa ser crime que admite extradi\xe7\xe3o em tese.","Crime pequeno, que n\xe3o autoriza extradi\xe7\xe3o, fica fora do inciso II.","O crime precisa estar entre aqueles pelos quais a lei brasileira autoriza a extradi\xe7\xe3o. \xc9 um filtro de gravidade: fato leve demais n\xe3o justifica alcan\xe7ar o crime praticado no estrangeiro por este caminho.","Condi\xe7\xe3o 3: crime extradit\xe1vel em tese.","O que pede: crime no rol que autoriza extradi\xe7\xe3o. Sem isso, inciso II n\xe3o se aplica.")
C.flz=new B.lm("Par\xe1grafo 2\xba, Al\xednea d","d) n\xe3o ter sido o agente absolvido no estrangeiro ou n\xe3o ter a\xed cumprido a pena;","Quarta condi\xe7\xe3o: nada de absolvi\xe7\xe3o ou pena j\xe1 cumprida l\xe1 fora.","Aqui \xe9 o contr\xe1rio do inciso I: julgamento l\xe1 fora bloqueia.","Se o agente j\xe1 foi absolvido no estrangeiro ou j\xe1 cumpriu a pena l\xe1, a condi\xe7\xe3o falha e a lei brasileira n\xe3o se aplica pelo inciso II. Compare com o par\xe1grafo 1\xba, onde isso n\xe3o impede nada.","Condi\xe7\xe3o 4: sem absolvi\xe7\xe3o nem pena cumprida l\xe1.","O que pede: fato ainda n\xe3o resolvido l\xe1 fora. Absolvido ou pena cumprida fecha a porta.")
C.flw=new B.lm("Par\xe1grafo 2\xba, Al\xednea e","e) n\xe3o ter sido o agente perdoado no estrangeiro ou, por outro motivo, n\xe3o estar extinta a punibilidade, segundo a lei mais favor\xe1vel.","Quinta condi\xe7\xe3o: punibilidade ainda viva, sem perd\xe3o l\xe1 fora.","Perd\xe3o no estrangeiro ou punibilidade extinta encerram o caminho do inciso II.","A \xfaltima condi\xe7\xe3o olha se a punibilidade continua existindo: o agente n\xe3o pode ter sido perdoado no estrangeiro nem estar extinta a punibilidade por outro motivo, segundo a lei mais favor\xe1vel.","Condi\xe7\xe3o 5: punibilidade n\xe3o extinta.","O que pede: punibilidade viva pela lei mais favor\xe1vel. Extinta, o inciso II n\xe3o alcan\xe7a.")
C.flL=new B.lm("Par\xe1grafo 3\xba","\xa7 3\xba A lei brasileira aplica-se tamb\xe9m ao crime cometido por estrangeiro contra brasileiro fora do Brasil, se, reunidas as condi\xe7\xf5es previstas no par\xe1grafo anterior:","Estrangeiro que atinge brasileiro l\xe1 fora tamb\xe9m pode responder aqui.","Aqui quem liga o caso ao Brasil \xe9 a v\xedtima brasileira.","O par\xe1grafo 3\xba protege a v\xedtima brasileira: crime de estrangeiro contra brasileiro fora do Brasil tamb\xe9m fica sujeito \xe0 lei brasileira, desde que reunidas as condi\xe7\xf5es do par\xe1grafo 2\xba e mais as duas exig\xeancias das al\xedneas a e b.","V\xedtima brasileira l\xe1 fora, com condi\xe7\xf5es e requisi\xe7\xe3o.","Fun\xe7\xe3o: alcan\xe7ar o autor estrangeiro pela v\xedtima brasileira. Sem as condi\xe7\xf5es, n\xe3o se aplica.")
C.flB=new B.lm("Par\xe1grafo 3\xba, Al\xednea a","a) n\xe3o foi pedida ou foi negada a extradi\xe7\xe3o;","Primeira exig\xeancia: extradi\xe7\xe3o n\xe3o pedida ou negada.","Se a extradi\xe7\xe3o foi pedida e concedida, este caminho n\xe3o \xe9 o usado.","Para o par\xe1grafo 3\xba valer, a extradi\xe7\xe3o do estrangeiro n\xe3o pode ter sido pedida, ou, se pedida, precisa ter sido negada. \xc9 o que justifica julgar aqui em vez de trazer a pessoa para c\xe1 por extradi\xe7\xe3o.","Exig\xeancia 1: extradi\xe7\xe3o n\xe3o pedida ou negada.","O que pede: caminho da extradi\xe7\xe3o fechado ou nem tentado. Sem isso, par\xe1grafo 3\xba n\xe3o abre.")
C.flM=new B.lm("Par\xe1grafo 3\xba, Al\xednea b","b) houve requisi\xe7\xe3o do Ministro da Justi\xe7a.","Segunda exig\xeancia: o Ministro da Justi\xe7a precisa requisitar.","Sem a requisi\xe7\xe3o, o par\xe1grafo 3\xba n\xe3o se aplica, mesmo com v\xedtima brasileira.","A requisi\xe7\xe3o do Ministro da Justi\xe7a \xe9 a chave final do par\xe1grafo 3\xba. Somada \xe0s condi\xe7\xf5es do par\xe1grafo 2\xba e \xe0 extradi\xe7\xe3o n\xe3o pedida ou negada, ela autoriza aplicar a lei brasileira ao estrangeiro que atingiu brasileiro fora do Brasil.","Exig\xeancia 2: requisi\xe7\xe3o do Ministro da Justi\xe7a.","O que pede: ato do Ministro da Justi\xe7a. \xc9 condi\xe7\xe3o obrigat\xf3ria, n\xe3o detalhe.")
C.a5u=w([C.flJ,C.flG,C.fly,C.flx,C.flH,C.flF,C.flP,C.flD,C.flK,C.flO,C.flN,C.flE,C.flC,C.flI,C.flA,C.flz,C.flw,C.flL,C.flB,C.flM],A.K("q<lm>"))
C.bm9=new A.af(58040,"MaterialIcons",!0)
C.bqM=new A.a4(C.bm9,16,null,null,null,null)
C.elj=new A.E("Cap\xedtulos",null,null,null,null,null,null,null,null,null,null)
C.aLn=new R.oi(0,C.bqM,C.elj,x.jS)
C.btC=new A.a4(Bz.Eg,16,null,null,null,null)
C.e7t=new A.E("Miniaturas",null,null,null,null,null,null,null,null,null,null)
C.aLp=new R.oi(1,C.btC,C.e7t,x.jS)
C.c3m=w([C.aLn,C.aLp],A.K("q<oi<o>>"))
C.aNj=new B.aKA()
C.c5c=w([C.aNj],A.K("q<mw<@>>"))
C.cPa=w(["N\xe3o h\xe1 crime: resultado proibido sem a base legal exigida.","Sem lei anterior: a lei precisa existir antes do fato.","Que o defina: a lei precisa descrever a conduta como crime."],x.s)
C.dsB=new B.hw("Primeira trava","Sem lei anterior, sem crime","A conduta s\xf3 pode ser tratada como crime se uma lei anterior ao fato j\xe1 a definia como crime. Lei nova n\xe3o volta no tempo para prejudicar.",C.cPa,Ao.a2b,D.t,null,D.t)
C.cud=w(["N\xe3o h\xe1 pena: sem base legal pr\xe9via, n\xe3o h\xe1 puni\xe7\xe3o penal.","Sem pr\xe9via comina\xe7\xe3o legal: a pena precisa estar prevista em lei antes do fato."],x.s)
C.dss=new B.hw("Segunda trava","Sem previs\xe3o anterior, sem pena","N\xe3o basta a conduta ser crime. A pena aplic\xe1vel tamb\xe9m precisa estar prevista em lei antes do fato, com seus limites.",C.cud,D.c1,D.t,null,D.t)
C.cen=w(["Quando o fato aconteceu: marque a data da a\xe7\xe3o ou da omiss\xe3o.","A lei j\xe1 definia aquilo como crime: se a defini\xe7\xe3o veio depois, o fato anterior n\xe3o vira crime por essa lei nova.","A pena j\xe1 estava prevista: confira a pena e os limites que existiam na data do fato.","S\xf3 ent\xe3o o juiz aplica: o juiz interpreta e aplica a lei ao caso concreto, sem criar crime nem pena."],x.s)
C.dsE=new B.hw("Como conferir um caso","Data, defini\xe7\xe3o, pena e aplica\xe7\xe3o","A confer\xeancia segue a ordem do tempo, sem pular etapa.",C.cen,D.kC,D.t,null,D.t)
C.cs8=w(["O que precisa existir antes: lei definindo o crime e prevendo a pena.","Antes de qu\xea: antes da a\xe7\xe3o ou da omiss\xe3o da pessoa.","Lei nova mais grave alcan\xe7a fato antigo: n\xe3o, isso violaria a anterioridade do art. 1\xba.","Lei nova mais favor\xe1vel pode alcan\xe7ar: pode, pela regra do art. 2\xba do C\xf3digo Penal."],x.s)
C.dsD=new B.hw("Pergunta e resposta","Quem define crime e pena?","A lei. O juiz aplica, n\xe3o cria.",C.cs8,D.uQ,D.t,null,D.t)
C.bnq=new A.af(61698,"MaterialIcons",!1)
C.dsw=new B.hw("Lei nova favor\xe1vel","E se a lei nova ajudar a pessoa?","A\xed entra o art. 2\xba do C\xf3digo Penal: lei posterior que descriminaliza a conduta ou favorece a pessoa pode alcan\xe7ar fatos anteriores. O art. 1\xba impede a volta prejudicial, n\xe3o o benef\xedcio legal.",D.t,C.bnq,D.t,null,D.t)
C.dsv=new B.hw("Liga\xe7\xf5es diretas","Constitui\xe7\xe3o e artigos vizinhos","Constitui\xe7\xe3o, art. 5\xba, XXXIX, repete a legalidade penal. C\xf3digo Penal, art. 2\xba, trata da lei posterior favor\xe1vel. O art. 3\xba cuida da lei excepcional ou tempor\xe1ria.",D.t,Ap.Ej,D.t,null,D.t)
C.c96=w([C.dsB,C.dss,C.dsE,C.dsD,C.dsw,C.dsv],x.U)
C.eix=new A.E("Folhear",null,null,null,null,null,null,null,null,null,null)
C.aLq=new R.oi(!0,null,C.eix,x.fg)
C.e8f=new A.E("Rolar",null,null,null,null,null,null,null,null,null,null)
C.aLs=new R.oi(!1,null,C.e8f,x.fg)
C.caq=w([C.aLq,C.aLs],A.K("q<oi<A>>"))
C.amG=new B.pB("unknown",0,"unknown")
C.dns=new B.pB("xyz",1,"xyz")
C.dnl=new B.pB("fit",2,"fit")
C.dnp=new B.pB("fith",3,"fitH")
C.dnr=new B.pB("fitv",4,"fitV")
C.dnq=new B.pB("fitr",5,"fitR")
C.dnm=new B.pB("fitb",6,"fitB")
C.dnn=new B.pB("fitbh",7,"fitBH")
C.dno=new B.pB("fitbv",8,"fitBV")
C.chs=w([C.amG,C.dns,C.dnl,C.dnp,C.dnr,C.dnq,C.dnm,C.dnn,C.dno],A.K("q<pB>"))
C.bnh=new A.af(61574,"MaterialIcons",!0)
C.dsr=new B.hw("Cena 1","Brasileiro furta no exterior e volta","Cai no inciso II, al\xednea b. Se o furto tamb\xe9m \xe9 pun\xedvel l\xe1, o crime \xe9 extradit\xe1vel em tese, ele n\xe3o foi absolvido nem cumpriu pena l\xe1 e a punibilidade n\xe3o est\xe1 extinta, a lei brasileira alcan\xe7a o fato.",D.t,C.bnh,D.t,null,D.t)
C.dsC=new B.hw("Cena 2","Atentado contra o Presidente, l\xe1 fora","Cai no inciso I, al\xednea a. A lei brasileira alcan\xe7a direto, e pelo par\xe1grafo 1\xba mesmo que haja absolvi\xe7\xe3o ou condena\xe7\xe3o no estrangeiro.",D.t,D.el,D.t,null,D.t)
C.dst=new B.hw("Cena 3","Estrangeiro atinge brasileiro, l\xe1 fora","Cai no par\xe1grafo 3\xba. Precisa das condi\xe7\xf5es do par\xe1grafo 2\xba, de a extradi\xe7\xe3o n\xe3o ter sido pedida ou ter sido negada e da requisi\xe7\xe3o do Ministro da Justi\xe7a.",D.t,C.a2q,D.t,null,D.t)
C.dsA=new B.hw("Cena 4","Crime em navio brasileiro privado","Embarca\xe7\xe3o brasileira mercante ou privada, em territ\xf3rio estrangeiro e sem julgamento l\xe1: inciso II, al\xednea c, ainda dependendo das condi\xe7\xf5es do par\xe1grafo 2\xba.",D.t,C.a2g,D.t,null,D.t)
C.bmN=new A.af(61041,"MaterialIcons",!1)
C.dsz=new B.hw("A pergunta que decide","Localize a cena antes de responder","\xc9 inciso I, inciso II ou par\xe1grafo 3\xba? S\xf3 depois confira se as condi\xe7\xf5es daquele grupo est\xe3o completas.",D.t,C.bmN,D.t,null,D.t)
C.cir=w([C.dsr,C.dsC,C.dst,C.dsA,C.dsz],x.U)
C.aKe=new A.bv(0,D.ap,D.xP,D.h8,32)
C.aaj=w([C.aKe],x.V)
C.cou=w(["Importante","Revisar","Prova","D\xfavida"],x.s)
C.dnQ=new B.Pu(0,"none")
C.dnR=new B.Pu(1,"clockwise90")
C.dnS=new B.Pu(2,"clockwise180")
C.dnT=new B.Pu(3,"clockwise270")
C.coW=w([C.dnQ,C.dnR,C.dnS,C.dnT],A.K("q<Pu>"))
C.cq6=w(["cpc","cp"],x.s)
C.abX=w([],x.gA)
C.lx=w([],x.Z)
C.FO=w([],x.n)
C.Q3=w([],x.oG)
C.ctz=w([],x.G)
C.ac5=w([],x.d)
C.ctc=w([],x.dg)
C.pk=w([],x.R)
C.Qb=w([],A.K("q<A>"))
C.ctb=w([],x.gC)
C.ac4=w([],x.bR)
C.ctd=w([],x.aF)
C.cu9=w(["codigo-penal","cp"],x.s)
C.cwR=w(["high","medium","default"],x.s)
C.dnv=new B.nV(0,0,"ansi")
C.dnE=new B.nV(1,1,"default_")
C.dnI=new B.nV(2,2,"symbol")
C.dnw=new B.nV(128,3,"shiftJis")
C.dnx=new B.nV(129,4,"hangul")
C.dny=new B.nV(134,5,"gb2312")
C.dnz=new B.nV(136,6,"chineseBig5")
C.dnA=new B.nV(161,7,"greek")
C.dnB=new B.nV(163,8,"vietnamese")
C.dnC=new B.nV(177,9,"hebrew")
C.dnD=new B.nV(178,10,"arabic")
C.dnF=new B.nV(204,11,"cyrillic")
C.dnG=new B.nV(222,12,"thai")
C.dnH=new B.nV(238,13,"easternEuropean")
C.cwY=w([C.dnv,C.dnE,C.dnI,C.dnw,C.dnx,C.dny,C.dnz,C.dnA,C.dnB,C.dnC,C.dnD,C.dnF,C.dnG,C.dnH],A.K("q<nV>"))
C.cCH=w(["cp","codigo-penal"],x.s)
C.dqt=new B.B7("Art. 1","Anterioridade da lei","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-1.mp3","Pode haver crime sem lei anterior?","Nao. Crime e pena exigem lei anterior.")
C.dqr=new B.B7("Art. 4","Tempo do crime","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-4.mp3","Qual momento conta como tempo do crime?","O momento da acao ou da omissao.")
C.dqp=new B.B7("Art. 5","Territorialidade","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-5.mp3","Qual lei vale para crime no Brasil?","A lei brasileira, respeitados tratados internacionais.")
C.dqo=new B.B7("Art. 6","Lugar do crime","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-6.mp3","Onde o crime e considerado praticado?","Onde ocorreu a acao ou omissao e onde se produziu o resultado.")
C.dqs=new B.B7("Art. 14","Crime consumado e tentado","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-14.mp3","Quando o crime e tentado?","Quando a execucao comeca e nao se consuma por circunstancias alheias a vontade do agente.")
C.dqq=new B.B7("Art. 121","Homic\xeddio","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-121.mp3","Qual e a pena base do homicidio simples?","Reclusao de seis a vinte anos.")
C.dqu=new B.B7("Art. 155","Furto","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-155.mp3","O que e furto?","Subtrair coisa alheia movel, para si ou para outrem.")
C.aej=w([C.dqt,C.dqr,C.dqp,C.dqo,C.dqs,C.dqq,C.dqu],A.K("q<B7>"))
C.aKv=new A.bv(0,D.ap,D.l8,D.h8,24)
C.cMQ=w([C.aKv],x.V)
C.d5D={"rgba(234, 179, 8, 0.55)":0,"rgba(34, 197, 94, 0.55)":1,"rgba(59, 130, 246, 0.55)":2,"rgba(236, 72, 153, 0.55)":3,"rgba(249, 115, 22, 0.55)":4}
C.cT1=new A.a3(C.d5D,["amarelo","verde","azul","rosa","laranja"],x.l)
C.c3=new B.FG(1,"regra")
C.d2a=new B.bc("processo civil ser\xe1 ordenado, disciplinado e interpretado",C.c3,C.ar,"Os tr\xeas verbos mandam no artigo inteiro: o processo \xe9 organizado, disciplinado e interpretado seguindo a Constitui\xe7\xe3o, nunca solto dela.")
C.ch=new B.FG(2,"condicao")
C.d2S=new B.bc("conforme os valores e as normas fundamentais",C.ch,C.ar,"Conforme \xe9 a condi\xe7\xe3o de leitura: regra do CPC que fere valor ou norma fundamental da Constitui\xe7\xe3o n\xe3o se aplica daquele jeito.")
C.ct=new B.FG(0,"termoChave")
C.d2O=new B.bc("normas fundamentais",C.ct,C.bC,"S\xe3o as normas da base da Constitui\xe7\xe3o que sustentam o processo, como ser ouvido, se defender e ser tratado com igualdade.")
C.d20=new B.bc("Constitui\xe7\xe3o da Rep\xfablica Federativa do Brasil",C.ct,C.ar,"A Constitui\xe7\xe3o \xe9 a r\xe9gua maior. O CPC n\xe3o manda sozinho, ele \xe9 lido debaixo dela.")
C.es=new B.FG(5,"alcance")
C.d3b=new B.bc("observando-se as disposi\xe7\xf5es deste C\xf3digo",C.es,C.bC,"Constitui\xe7\xe3o primeiro, sem apagar o CPC: as regras do pr\xf3prio C\xf3digo continuam valendo dentro da r\xe9gua constitucional.")
C.c7S=w([C.d2a,C.d2S,C.d2O,C.d20,C.d3b],x.n)
C.d2o=new B.bc("processo come\xe7a",C.c3,C.ar,"A primeira metade da regra diz quem d\xe1 o primeiro passo para o processo nascer.")
C.d1j=new B.bc("iniciativa da parte",C.ct,C.ar,"Quem quer o processo \xe9 que entra com a a\xe7\xe3o. O juiz n\xe3o inventa processo por conta pr\xf3pria.")
C.lP=new B.FG(4,"efeito")
C.d3k=new B.bc("se desenvolve",C.lP,C.bC,"Depois de nascer, o processo anda etapa por etapa at\xe9 a decis\xe3o, sem ficar parado esperando pedido a cada movimento.")
C.d0K=new B.bc("impulso oficial",C.ct,C.ar,"Impulso oficial \xe9 o juiz tocando o processo aberto: manda citar, marca audi\xeancia, organiza prazos e decide dentro do pedido.")
C.eO=new B.FG(3,"excecao")
C.d0G=new B.bc("salvo as exce\xe7\xf5es previstas em lei",C.eO,C.ar,"Salvo abre a exce\xe7\xe3o: s\xf3 nos casos que a pr\xf3pria lei autoriza \xe9 que o juiz pode come\xe7ar ou agir sem pedido da parte.")
C.d0P=new B.bc("exce\xe7\xf5es previstas em lei",C.ch,C.bC,"A exce\xe7\xe3o precisa estar escrita em lei. Sem previs\xe3o legal, vale a regra: parte come\xe7a, juiz toca.")
C.cDq=w([C.d2o,C.d1j,C.d3k,C.d0K,C.d0G,C.d0P],x.n)
C.d16=new B.bc("N\xe3o se excluir\xe1",C.c3,C.ar,"A regra fecha a porta da recusa: direito amea\xe7ado ou machucado n\xe3o fica sem juiz para olhar.")
C.d23=new B.bc("aprecia\xe7\xe3o jurisdicional",C.ct,C.ar,"Aprecia\xe7\xe3o jurisdicional \xe9 o juiz examinar o caso. \xc9 o nome t\xe9cnico da porta aberta do Judici\xe1rio.")
C.d0R=new B.bc("amea\xe7a ou les\xe3o a direito",C.ch,C.ar,"Amea\xe7a j\xe1 basta, n\xe3o precisa esperar o preju\xedzo acontecer. Les\xe3o \xe9 o direito j\xe1 atingido, amea\xe7a \xe9 o risco dele ser atingido.")
C.d1W=new B.bc("permitida a arbitragem",C.c3,C.bC,"Arbitragem \xe9 caminho oficial fora do juiz: as partes escolhem um \xe1rbitro para decidir, nos casos que a lei permite.")
C.d2L=new B.bc("na forma da lei",C.ch,C.bC,"A arbitragem n\xe3o vale de qualquer jeito. Ela precisa seguir a forma e os limites da lei dela.")
C.d17=new B.bc("Estado promover\xe1",C.c3,C.bC,"O Estado tem o dever de empurrar a solu\xe7\xe3o conversada, n\xe3o s\xf3 de julgar briga pronta.")
C.d2u=new B.bc("sempre que poss\xedvel",C.ch,C.bC,"Acordo \xe9 o caminho preferido quando cabe no caso. Quando n\xe3o \xe9 poss\xedvel, o processo segue para a decis\xe3o do juiz.")
C.d2Z=new B.bc("solu\xe7\xe3o consensual dos conflitos",C.ct,C.ar,"Consensual \xe9 resolvido em acordo entre as partes, com ajuda de conciliador ou mediador, e o acordo vale como decis\xe3o cobr\xe1vel.")
C.d0L=new B.bc("concilia\xe7\xe3o, a media\xe7\xe3o e outros m\xe9todos de solu\xe7\xe3o consensual de conflitos",C.ct,C.bC,"Concilia\xe7\xe3o e media\xe7\xe3o s\xe3o os dois m\xe9todos nomeados, e a lei deixa a porta aberta para outros m\xe9todos de acordo.")
C.d0g=new B.bc("dever\xe3o ser estimulados",C.c3,C.bC,"N\xe3o \xe9 favor: ju\xedzes, advogados, defensores e Minist\xe9rio P\xfablico devem estimular o acordo de verdade.")
C.d1a=new B.bc("inclusive no curso do processo judicial",C.es,C.ar,"O alcance vai at\xe9 dentro do processo j\xe1 aberto: mesmo com a a\xe7\xe3o andando, o acordo continua sendo estimulado.")
C.cqx=w([C.d16,C.d23,C.d0R,C.d1W,C.d2L,C.d17,C.d2u,C.d2Z,C.d0L,C.d0g,C.d1a],x.n)
C.d3f=new B.bc("partes t\xeam o direito de obter",C.c3,C.ar,"N\xe3o \xe9 favor do Judici\xe1rio: obter a solu\xe7\xe3o completa \xe9 direito das partes, dos dois lados.")
C.d1C=new B.bc("prazo razo\xe1vel",C.ct,C.ar,"Tempo justo, sem pressa que atropela a defesa e sem eternidade que faz o direito perder o sentido.")
C.d0y=new B.bc("solu\xe7\xe3o integral do m\xe9rito",C.ct,C.ar,"Integral \xe9 o pedido inteiro decidido, sem deixar peda\xe7o do m\xe9rito para depois sem resposta.")
C.d1T=new B.bc("inclu\xedda a atividade satisfativa",C.lP,C.ar,"Ganhar no papel n\xe3o basta: a solu\xe7\xe3o inclui receber de verdade, com a atividade que entrega o bem da vida.")
C.d2P=new B.bc("atividade satisfativa",C.ch,C.bC,"Satisfativa \xe9 a etapa que satisfaz o direito na pr\xe1tica, como entregar a casa, pagar o valor ou cumprir a obriga\xe7\xe3o.")
C.cgA=w([C.d3f,C.d1C,C.d0y,C.d1T,C.d2P],x.n)
C.d2j=new B.bc("Aquele que de qualquer forma participa do processo",C.es,C.ar,"O alcance \xe9 total: autor, r\xe9u, advogado, testemunha, perito e juiz. De qualquer forma participa, de qualquer forma deve boa-f\xe9.")
C.d21=new B.bc("deve comportar-se",C.c3,C.ar,"N\xe3o \xe9 conselho, \xe9 dever. O comportamento dentro do processo \xe9 obrigado a seguir a boa-f\xe9 do come\xe7o ao fim.")
C.d0S=new B.bc("de acordo com a boa-f\xe9",C.ct,C.ar,"Boa-f\xe9 aqui \xe9 honestidade e lealdade na conduta: sem mentira, sem documento escondido, sem atraso de prop\xf3sito e sem voltar atr\xe1s depois de criar confian\xe7a.")
C.d37=new B.bc("boa-f\xe9",C.lP,C.bC,"Quem quebra a boa-f\xe9 pode ter o ato anulado, pagar multa por litig\xe2ncia de m\xe1-f\xe9 e indenizar o preju\xedzo causado.")
C.c3T=w([C.d2j,C.d21,C.d0S,C.d37],x.n)
C.d0k=new B.bc("Todos os sujeitos do processo",C.es,C.ar,"Todos mesmo: juiz, autor, r\xe9u, advogados, Minist\xe9rio P\xfablico e auxiliares da Justi\xe7a. Ningu\xe9m assiste de camarote.")
C.d0D=new B.bc("devem cooperar entre si",C.c3,C.ar,"Cooperar \xe9 dever, n\xe3o favor. Cada um faz a sua parte para o caso andar direito, sem abrir m\xe3o da pr\xf3pria defesa.")
C.d1i=new B.bc("tempo razo\xe1vel",C.ch,C.ar,"A decis\xe3o precisa chegar em dura\xe7\xe3o justa: sem pressa que atropela a defesa e sem demora que faz o direito perder o sentido.")
C.d31=new B.bc("decis\xe3o de m\xe9rito",C.ct,C.ar,"M\xe9rito \xe9 o fundo do pedido, quem tem raz\xe3o na briga de verdade. A coopera\xe7\xe3o existe para o juiz decidir isso, e n\xe3o s\xf3 quest\xf5es de forma.")
C.d2t=new B.bc("justa e efetiva",C.lP,C.ar,"Justa no caso concreto e efetiva na vida real: pagamento, entrega ou cumprimento acontecendo de verdade, n\xe3o s\xf3 no papel.")
C.cGz=w([C.d0k,C.d0D,C.d1i,C.d31,C.d2t],x.n)
C.d36=new B.bc("\xc9 assegurada \xe0s partes",C.c3,C.ar,"Paridade \xe9 direito assegurado aos dois lados, n\xe3o favor do juiz. Autor e r\xe9u jogam com as mesmas chances.")
C.d0U=new B.bc("paridade de tratamento",C.ct,C.ar,"Igualdade de oportunidades ao longo de todo o processo, sem privil\xe9gio criado pelo juiz para um dos lados.")
C.d0w=new B.bc("exerc\xedcio de direitos e faculdades processuais",C.es,C.bC,"Pedir prova, juntar documento, recorrer e ser ouvido s\xe3o oportunidades dos dois lados, nas mesmas condi\xe7\xf5es.")
C.d1Z=new B.bc("meios de defesa",C.es,C.ar,"Cada parte conhece os argumentos e as provas do outro e tem prazo real para responder antes da decis\xe3o.")
C.d2y=new B.bc("\xf4nus, aos deveres e \xe0 aplica\xe7\xe3o de san\xe7\xf5es processuais",C.es,C.bC,"A mesma r\xe9gua vale para quem deve provar, cumprir prazo ou pagar multa. Diferen\xe7a s\xf3 quando a pr\xf3pria lei prev\xea para equilibrar for\xe7as desiguais.")
C.d2h=new B.bc("competindo ao juiz zelar",C.c3,C.ar,"Zelar \xe9 tarefa ativa do juiz: ele garante a paridade e impede a decis\xe3o de surpresa.")
C.d25=new B.bc("efetivo contradit\xf3rio",C.ct,C.ar,"Contradit\xf3rio de verdade: saber o que o outro lado apresentou e poder responder antes de o juiz decidir.")
C.cm4=w([C.d36,C.d0U,C.d0w,C.d1Z,C.d2y,C.d2h,C.d25],x.n)
C.d38=new B.bc("Ao aplicar o ordenamento jur\xeddico",C.ch,C.bC,"O juiz aplica o conjunto das leis ao caso concreto. O art. 8 orienta esse momento, n\xe3o cria regra fora da lei.")
C.d0z=new B.bc("o juiz atender\xe1",C.c3,C.ar,"Atender\xe1 \xe9 dever: fins sociais, bem comum e dignidade entram obrigatoriamente na decis\xe3o.")
C.d2d=new B.bc("fins sociais",C.ct,C.ar,"A decis\xe3o olha o efeito na sociedade, al\xe9m da briga dos dois lados, sem premiar abuso nem criar injusti\xe7a coletiva.")
C.d0E=new B.bc("exig\xeancias do bem comum",C.ct,C.bC,"O interesse de todos pesa na aplica\xe7\xe3o da lei, junto com o interesse das partes do processo.")
C.d1o=new B.bc("resguardando e promovendo a dignidade da pessoa humana",C.c3,C.ar,"Nenhuma decis\xe3o esmaga a pessoa: o m\xednimo para viver com dignidade, como moradia, alimenta\xe7\xe3o e sal\xe1rio de subsist\xeancia, fica protegido.")
C.d1L=new B.bc("proporcionalidade",C.ch,C.ar,"A medida do juiz cabe no tamanho do problema: nem fraca a ponto de n\xe3o resolver, nem pesada a ponto de punir al\xe9m do necess\xe1rio.")
C.d0A=new B.bc("razoabilidade",C.ch,C.bC,"Bom senso no caso concreto, fugindo da decis\xe3o absurda que a letra fria produziria sem olhar as circunst\xe2ncias reais.")
C.d2v=new B.bc("legalidade",C.ch,C.ar,"O juiz continua preso \xe0 lei. Fins sociais e dignidade orientam a aplica\xe7\xe3o, nunca substituem a lei pela vontade do juiz.")
C.d2C=new B.bc("publicidade",C.ch,C.bC,"Decis\xe3o \xe0s claras, fundamentada e acess\xedvel \xe0s partes, ressalvados os casos de segredo de justi\xe7a previstos em lei.")
C.d1w=new B.bc("efici\xeancia",C.lP,C.bC,"Resolver sem desperd\xedcio de tempo, dinheiro e atos in\xfateis, mantendo defesa e contradit\xf3rio.")
C.cjF=w([C.d38,C.d0z,C.d2d,C.d0E,C.d1o,C.d1L,C.d0A,C.d2v,C.d2C,C.d1w],x.n)
C.d1m=new B.bc("N\xe3o se proferir\xe1 decis\xe3o contra uma das partes",C.c3,C.ar,"A proibi\xe7\xe3o mira a decis\xe3o que prejudica uma das partes. \xc9 contra ela que a oitiva pr\xe9via protege.")
C.d24=new B.bc("sem que ela seja previamente ouvida",C.ch,C.ar,"Previamente \xe9 antes da decis\xe3o, com chance real de responder e provar. Ouvir depois n\xe3o cumpre a regra, fora das exce\xe7\xf5es.")
C.d0I=new B.bc("O disposto no caput n\xe3o se aplica",C.eO,C.ar,"Aqui abre a lista fechada de tr\xeas situa\xe7\xf5es em que a decis\xe3o pode sair antes da oitiva.")
C.d2f=new B.bc("\xe0 tutela provis\xf3ria de urg\xeancia",C.eO,C.ar,"Quando esperar a resposta pode causar dano grave, o juiz decide na hora e ouve a outra parte logo depois.")
C.d0u=new B.bc("\xe0s hip\xf3teses de tutela da evid\xeancia previstas no art. 311, incisos II e III",C.eO,C.ar,"S\xf3 dois incisos do art. 311: abuso de defesa ou prop\xf3sito protelat\xf3rio, e devolu\xe7\xe3o de bem com prova documental de dep\xf3sito. As outras hip\xf3teses de evid\xeancia exigem oitiva pr\xe9via.")
C.d19=new B.bc("\xe0 decis\xe3o prevista no art. 701",C.eO,C.ar,"\xc9 o mandado inicial da a\xe7\xe3o monit\xf3ria, de pagamento, entrega ou cumprimento. O r\xe9u se defende depois, por embargos.")
C.bZG=w([C.d1m,C.d24,C.d0I,C.d2f,C.d0u,C.d19],x.n)
C.d0M=new B.bc("O juiz n\xe3o pode decidir",C.c3,C.ar,"Proibi\xe7\xe3o direta ao julgador: fundamento n\xe3o debatido n\xe3o sustenta decis\xe3o.")
C.d1A=new B.bc("em grau algum de jurisdi\xe7\xe3o",C.es,C.ar,"Vale no primeiro grau, na apela\xe7\xe3o e nos tribunais superiores. Nenhum julgador pode surpreender as partes.")
C.d2k=new B.bc("com base em fundamento",C.ct,C.ar,"Fundamento \xe9 a raz\xe3o de decidir, fato, prova, lei ou interpreta\xe7\xe3o que sustenta o resultado.")
C.d1f=new B.bc("n\xe3o se tenha dado \xe0s partes oportunidade de se manifestar",C.ch,C.ar,"A oportunidade precisa ser sobre aquele fundamento espec\xedfico, com prazo e meio reais para falar antes da decis\xe3o.")
C.d0Y=new B.bc("ainda que se trate de mat\xe9ria sobre a qual deva decidir de of\xedcio",C.es,C.ar,"Mesmo a quest\xe3o que o juiz conhece sozinho, sem pedido, n\xe3o pode entrar de surpresa na decis\xe3o. Conhecer de of\xedcio pode, surpreender n\xe3o.")
C.c8z=w([C.d0M,C.d1A,C.d2k,C.d1f,C.d0Y],x.n)
C.d0H=new B.bc("Todos os julgamentos dos \xf3rg\xe3os do Poder Judici\xe1rio ser\xe3o p\xfablicos",C.c3,C.ar,"Porta aberta \xe9 a regra: qualquer pessoa pode assistir ao julgamento e fiscalizar a Justi\xe7a trabalhando.")
C.d2q=new B.bc("fundamentadas todas as decis\xf5es",C.c3,C.ar,"Toda decis\xe3o escreve os motivos de fato e de direito, enfrentando os argumentos capazes de mudar a conclus\xe3o.")
C.d2M=new B.bc("sob pena de nulidade",C.lP,C.ar,"Decis\xe3o sem fundamento cai. N\xe3o \xe9 detalhe de estilo, \xe9 defeito grave que obriga a refazer.")
C.d1D=new B.bc("Nos casos de segredo de justi\xe7a",C.eO,C.ar,"A exce\xe7\xe3o protege intimidade, como em muitos casos de fam\xedlia. Fecha a porta para o p\xfablico, sem dispensar o fundamento.")
C.d1n=new B.bc("pode ser autorizada a presen\xe7a somente das partes, de seus advogados, de defensores p\xfablicos ou do Minist\xe9rio P\xfablico",C.es,C.bC,"A lista de quem pode estar na sala \xe9 fechada: partes, advogados, defensores p\xfablicos e Minist\xe9rio P\xfablico. P\xfablico em geral fica de fora.")
C.cBc=w([C.d0H,C.d2q,C.d2M,C.d1D,C.d1n],x.n)
C.d0Z=new B.bc("atender\xe3o, preferencialmente, \xe0 ordem cronol\xf3gica de conclus\xe3o",C.c3,C.ar,"A fila conta da conclus\xe3o, quando o processo ficou pronto para decis\xe3o. Preferencialmente mostra que existem exclus\xf5es escritas na pr\xf3pria regra.")
C.d2A=new B.bc("para proferir senten\xe7a ou ac\xf3rd\xe3o",C.es,C.bC,"A ordem vale para a senten\xe7a do juiz e para o ac\xf3rd\xe3o do tribunal.")
C.d33=new B.bc("A lista de processos aptos a julgamento dever\xe1 estar permanentemente \xe0 disposi\xe7\xe3o para consulta p\xfablica em cart\xf3rio e na rede mundial de computadores",C.c3,C.ar,"A fila \xe9 p\xfablica e permanente: qualquer pessoa consulta em cart\xf3rio e na internet e confere o lugar do processo.")
C.d2D=new B.bc("Est\xe3o exclu\xeddos da regra do caput",C.eO,C.ar,"Aqui abre a lista dos nove grupos que podem ser julgados fora da ordem cronol\xf3gica.")
C.d1l=new B.bc("as senten\xe7as proferidas em audi\xeancia, homologat\xf3rias de acordo ou de improced\xeancia liminar do pedido",C.eO,C.bC,"Decis\xf5es que nascem prontas: senten\xe7a na audi\xeancia, acordo homologado e pedido manifestamente improcedente julgado de in\xedcio.")
C.d0p=new B.bc("o julgamento de processos em bloco para aplica\xe7\xe3o de tese jur\xeddica firmada em julgamento de casos repetitivos",C.eO,C.bC,"Definida a tese dos repetitivos, muitos processos iguais s\xe3o decididos de uma vez, fora da fila individual.")
C.d3d=new B.bc("o julgamento de recursos repetitivos ou de incidente de resolu\xe7\xe3o de demandas repetitivas",C.eO,C.bC,"O julgamento que firma a tese para muitos casos iguais tamb\xe9m fica fora da ordem comum.")
C.d1v=new B.bc("as decis\xf5es proferidas com base nos arts. 485 e 932",C.eO,C.bC,"Decis\xf5es de extin\xe7\xe3o sem m\xe9rito e decis\xf5es do relator nos tribunais n\xe3o esperam a fila da senten\xe7a ou do ac\xf3rd\xe3o.")
C.d0W=new B.bc("o julgamento de embargos de declara\xe7\xe3o",C.eO,C.bC,"Embargos que pedem esclarecimento de obscuridade, contradi\xe7\xe3o ou omiss\xe3o s\xe3o julgados fora da ordem.")
C.d1k=new B.bc("o julgamento de agravo interno",C.eO,C.bC,"O recurso contra decis\xe3o do relator, julgado pelo colegiado, tamb\xe9m fica fora da fila.")
C.d1x=new B.bc("as prefer\xeancias legais e as metas estabelecidas pelo Conselho Nacional de Justi\xe7a",C.eO,C.ar,"Prioridade que a lei d\xe1 a certas pessoas ou causas, e metas do CNJ, passam na frente da ordem comum.")
C.d1X=new B.bc("os processos criminais, nos \xf3rg\xe3os jurisdicionais que tenham compet\xeancia penal",C.eO,C.bC,"Na vara ou \xf3rg\xe3o que tamb\xe9m julga crime, o processo criminal n\xe3o segue a fila civil do caput.")
C.d27=new B.bc("a causa que exija urg\xeancia no julgamento, assim reconhecida por decis\xe3o fundamentada",C.eO,C.ar,"Urg\xeancia fura a fila, mas precisa ser reconhecida em decis\xe3o com motivos escritos. Pressa alegada sem fundamento n\xe3o basta.")
C.d22=new B.bc("respeitar-se-\xe1 a ordem cronol\xf3gica das conclus\xf5es entre as prefer\xeancias legais",C.c3,C.bC,"Entre os preferenciais tamb\xe9m h\xe1 fila: lista pr\xf3pria, respeitando a cronologia das conclus\xf5es de cada um.")
C.d2c=new B.bc("o requerimento formulado pela parte n\xe3o altera a ordem cronol\xf3gica para a decis\xe3o",C.c3,C.ar,"Pedido de pressa n\xe3o compra lugar. Depois de entrar na lista, a posi\xe7\xe3o fica protegida.")
C.d2e=new B.bc("exceto quando implicar a reabertura da instru\xe7\xe3o ou a convers\xe3o do julgamento em dilig\xeancia",C.eO,C.bC,"S\xf3 sai da fila o processo que precisa voltar a produzir prova ou cumprir dilig\xeancia antes de decidir.")
C.d26=new B.bc("o processo retornar\xe1 \xe0 mesma posi\xe7\xe3o em que anteriormente se encontrava na lista",C.lP,C.ar,"Depois da dilig\xeancia ou da instru\xe7\xe3o reaberta, o processo volta exatamente ao lugar que ocupava. N\xe3o vai para o fim.")
C.d3h=new B.bc("Ocupar\xe1 o primeiro lugar na lista",C.lP,C.ar,"Primeiro lugar \xe9 o pr\xeamio de quem j\xe1 esperou e teve a decis\xe3o anulada, ou volta para reexame na hip\xf3tese do art. 1.040, inciso II.")
C.d3g=new B.bc("tiver sua senten\xe7a ou ac\xf3rd\xe3o anulado, salvo quando houver necessidade de realiza\xe7\xe3o de dilig\xeancia ou de complementa\xe7\xe3o da instru\xe7\xe3o",C.ch,C.bC,"Senten\xe7a ou ac\xf3rd\xe3o anulado volta ao primeiro lugar, a menos que precise de dilig\xeancia ou de completar a prova antes.")
C.d1g=new B.bc("se enquadrar na hip\xf3tese do art. 1.040, inciso II",C.ch,C.bC,"\xc9 o reexame pelo tribunal de origem depois da tese firmada em recurso repetitivo. Tamb\xe9m ocupa o primeiro lugar.")
C.c_l=w([C.d0Z,C.d2A,C.d33,C.d2D,C.d1l,C.d0p,C.d3d,C.d1v,C.d0W,C.d1k,C.d1x,C.d1X,C.d27,C.d22,C.d2c,C.d2e,C.d26,C.d3h,C.d3g,C.d1g],x.n)
C.d0t=new B.bc("A jurisdi\xe7\xe3o civil ser\xe1 regida",C.c3,C.ar,"A regra de condu\xe7\xe3o do processo civil julgado no Brasil \xe9 a brasileira.")
C.d3l=new B.bc("pelas normas processuais brasileiras",C.ct,C.ar,"Cita\xe7\xe3o, prazos, provas e recursos seguem o CPC e as leis processuais do Brasil.")
C.d2l=new B.bc("ressalvadas as disposi\xe7\xf5es espec\xedficas",C.eO,C.ar,"A exce\xe7\xe3o \xe9 estreita: s\xf3 a disposi\xe7\xe3o espec\xedfica, sobre aquele ponto do processo.")
C.d1_=new B.bc("previstas em tratados, conven\xe7\xf5es ou acordos internacionais",C.ch,C.bC,"A disposi\xe7\xe3o precisa estar em compromisso internacional, n\xe3o em contrato ou costume estrangeiro.")
C.d1V=new B.bc("de que o Brasil seja parte",C.ch,C.ar,"Sem o Brasil ser parte do tratado, a exce\xe7\xe3o n\xe3o existe e vale a regra brasileira inteira.")
C.cmA=w([C.d0t,C.d3l,C.d2l,C.d1_,C.d1V],x.n)
C.d0x=new B.bc("A norma processual n\xe3o retroagir\xe1",C.c3,C.ar,"A regra nova n\xe3o volta no tempo para desfazer ato j\xe1 praticado e v\xe1lido.")
C.d2g=new B.bc("ser\xe1 aplic\xe1vel imediatamente aos processos em curso",C.c3,C.ar,"Processo em curso n\xe3o congela: os atos seguintes j\xe1 seguem a norma nova.")
C.d2x=new B.bc("respeitados os atos processuais praticados",C.ch,C.ar,"Cita\xe7\xe3o, audi\xeancia e prova feitos sob a lei antiga continuam valendo.")
C.d0n=new B.bc("as situa\xe7\xf5es jur\xeddicas consolidadas",C.ct,C.bC,"Posi\xe7\xe3o j\xe1 fechada, como prazo encerrado, fica protegida contra a mudan\xe7a.")
C.d0h=new B.bc("sob a vig\xeancia da norma revogada",C.es,C.bC,"O respeito vale para o que se consolidou enquanto a norma antiga vigorava.")
C.c_f=w([C.d0x,C.d2g,C.d2x,C.d0n,C.d0h],x.n)
C.d2I=new B.bc("Na aus\xeancia de normas",C.ch,C.ar,"A porta de entrada do CPC \xe9 o sil\xeancio da lei pr\xf3pria sobre aquele ponto.")
C.d0v=new B.bc("que regulem processos eleitorais, trabalhistas ou administrativos",C.es,C.ar,"S\xe3o os tr\xeas territ\xf3rios que podem receber a ajuda do CPC.")
C.d1h=new B.bc("as disposi\xe7\xf5es deste C\xf3digo lhes ser\xe3o aplicadas",C.c3,C.bC,"\xc9 o CPC que empresta a regra que falta no processo especial.")
C.d1z=new B.bc("supletiva e subsidiariamente",C.ct,C.ar,"Supletiva completa o que falta, subsidi\xe1ria ajuda a interpretar o que existe.")
C.cjA=w([C.d2I,C.d0v,C.d1h,C.d1z],x.n)
C.d0B=new B.bc("A jurisdi\xe7\xe3o civil \xe9 exercida",C.c3,C.ar,"Jurisdi\xe7\xe3o \xe9 o poder de julgar a briga civil e mandar cumprir a decis\xe3o.")
C.d2B=new B.bc("pelos ju\xedzes e pelos tribunais",C.ct,C.ar,"Ju\xedzes em primeiro grau e tribunais nos recursos e causas pr\xf3prias.")
C.d35=new B.bc("em todo o territ\xf3rio nacional",C.es,C.ar,"O poder de julgar cobre o pa\xeds inteiro, sem buraco de jurisdi\xe7\xe3o.")
C.d1p=new B.bc("conforme as disposi\xe7\xf5es deste C\xf3digo",C.ch,C.bC,"O exerc\xedcio segue compet\xeancia, procedimento e limites do CPC, n\xe3o vontade solta.")
C.c_a=w([C.d0B,C.d2B,C.d35,C.d1p],x.n)
C.d2R=new B.bc("Para postular em ju\xedzo",C.c3,C.ar,"Postular \xe9 pedir ao juiz. A porta do processo tem dois requisitos escritos no artigo.")
C.d1s=new B.bc("\xe9 necess\xe1rio ter interesse",C.ct,C.ar,"Interesse \xe9 necessidade e utilidade da decis\xe3o para proteger o direito.")
C.d0Q=new B.bc("e legitimidade",C.ct,C.ar,"Legitimidade \xe9 ser a pessoa certa para pedir, titular do direito ou autorizado pela lei.")
C.cGM=w([C.d2R,C.d1s,C.d0Q],x.n)
C.d29=new B.bc("Ningu\xe9m poder\xe1 pleitear direito alheio em nome pr\xf3prio",C.c3,C.ar,"A regra protege o dono do direito: s\xf3 ele pleiteia, em nome pr\xf3prio.")
C.d1N=new B.bc("salvo quando autorizado pelo ordenamento jur\xeddico",C.eO,C.ar,"A exce\xe7\xe3o \xe9 a substitui\xe7\xe3o processual, e a autoriza\xe7\xe3o vem da lei, n\xe3o da amizade.")
C.d12=new B.bc("Havendo substitui\xe7\xe3o processual",C.ch,C.ar,"Substituto defende em nome pr\xf3prio o direito do substitu\xeddo, com autoriza\xe7\xe3o legal.")
C.d0X=new B.bc("o substitu\xeddo poder\xe1 intervir como assistente litisconsorcial",C.es,C.bC,"O dono do direito pode entrar ao lado do substituto e acompanhar a defesa.")
C.cMe=w([C.d29,C.d1N,C.d12,C.d0X],x.n)
C.d1Y=new B.bc("O interesse do autor pode limitar-se \xe0 declara\xe7\xe3o",C.c3,C.ar,"Pedir s\xf3 a declara\xe7\xe3o j\xe1 \xe9 interesse suficiente, sem dinheiro junto.")
C.d1U=new B.bc("da exist\xeancia, da inexist\xeancia ou do modo de ser de uma rela\xe7\xe3o jur\xeddica",C.ct,C.ar,"O juiz declara se a rela\xe7\xe3o existe, n\xe3o existe ou como ela \xe9.")
C.d1B=new B.bc("da autenticidade ou da falsidade de documento",C.ct,C.ar,"Documento verdadeiro ou falso tamb\xe9m \xe9 declarado pelo juiz.")
C.c9l=w([C.d1Y,C.d1U,C.d1B],x.n)
C.d3i=new B.bc("\xc9 admiss\xedvel a a\xe7\xe3o meramente declarat\xf3ria",C.c3,C.ar,"A a\xe7\xe3o que pede s\xf3 a declara\xe7\xe3o est\xe1 aberta, sem condena\xe7\xe3o obrigat\xf3ria.")
C.d2n=new B.bc("ainda que tenha ocorrido a viola\xe7\xe3o do direito",C.es,C.ar,"O dano j\xe1 acontecido n\xe3o fecha a porta da declara\xe7\xe3o.")
C.cNF=w([C.d3i,C.d2n],x.n)
C.d1q=new B.bc("Compete \xe0 autoridade judici\xe1ria brasileira",C.c3,C.ar,"\xc9 o juiz brasileiro quem processa e julga quando existe uma das liga\xe7\xf5es do artigo.")
C.d1J=new B.bc("o r\xe9u, qualquer que seja a sua nacionalidade, estiver domiciliado no Brasil",C.ch,C.ar,"Nacionalidade n\xe3o importa: r\xe9u domiciliado no Brasil responde aqui.")
C.d2s=new B.bc("no Brasil tiver de ser cumprida a obriga\xe7\xe3o",C.ch,C.ar,"Entrega, pagamento ou servi\xe7o a cumprir no Brasil traz a causa para c\xe1.")
C.d2r=new B.bc("o fundamento seja fato ocorrido ou ato praticado no Brasil",C.ch,C.ar,"Fato ou ato acontecido no Brasil fundamenta a a\xe7\xe3o perante o juiz brasileiro.")
C.d2_=new B.bc("considera-se domiciliada no Brasil a pessoa jur\xeddica estrangeira",C.c3,C.bC,"Empresa estrangeira instalada aqui \xe9 tratada como domiciliada no Brasil.")
C.d34=new B.bc("ag\xeancia, filial ou sucursal",C.ct,C.bC,"S\xe3o as formas de instala\xe7\xe3o da empresa estrangeira que contam como domic\xedlio aqui.")
C.c4E=w([C.d1q,C.d1J,C.d2s,C.d2r,C.d2_,C.d34],x.n)
C.d3_=new B.bc("Compete, ainda, \xe0 autoridade judici\xe1ria brasileira",C.c3,C.ar,"O ainda mostra que s\xe3o portas a mais, somadas \xe0s do art. 21.")
C.d0f=new B.bc("de alimentos",C.ct,C.ar,"A\xe7\xf5es de alimentos t\xeam portas pr\xf3prias de compet\xeancia brasileira.")
C.d15=new B.bc("o credor tiver domic\xedlio ou resid\xeancia no Brasil",C.ch,C.ar,"Quem deve receber os alimentos morando aqui pode pedir aqui.")
C.d0V=new B.bc("o r\xe9u mantiver v\xednculos no Brasil",C.ch,C.bC,"Bens, renda ou benef\xedcios econ\xf4micos do r\xe9u no Brasil abrem a porta.")
C.d0m=new B.bc("decorrentes de rela\xe7\xf5es de consumo",C.ct,C.ar,"Compra e servi\xe7o de consumo entram na compet\xeancia brasileira pela condi\xe7\xe3o seguinte.")
C.d2X=new B.bc("o consumidor tiver domic\xedlio ou resid\xeancia no Brasil",C.ch,C.ar,"Consumidor morando aqui processa aqui, mesmo contra fornecedor de fora.")
C.d1H=new B.bc("expressa ou tacitamente, se submeterem \xe0 jurisdi\xe7\xe3o nacional",C.ch,C.bC,"Partes que aceitam o juiz brasileiro, por escrito ou pelo comportamento, respondem aqui.")
C.cDh=w([C.d3_,C.d0f,C.d15,C.d0V,C.d0m,C.d2X,C.d1H],x.n)
C.d0l=new B.bc("Compete \xe0 autoridade judici\xe1ria brasileira, com exclus\xe3o de qualquer outra",C.c3,C.ar,"Compet\xeancia exclusiva: nenhum juiz estrangeiro decide no lugar do brasileiro.")
C.d14=new B.bc("a\xe7\xf5es relativas a im\xf3veis situados no Brasil",C.ct,C.ar,"Im\xf3vel situado aqui \xe9 discutido perante a autoridade brasileira.")
C.d1b=new B.bc("em mat\xe9ria de sucess\xe3o heredit\xe1ria",C.ct,C.bC,"Heran\xe7a com bens no Brasil entra na compet\xeancia exclusiva.")
C.d30=new B.bc("invent\xe1rio e \xe0 partilha de bens situados no Brasil",C.c3,C.ar,"Levantar e dividir os bens daqui \xe9 tarefa do juiz brasileiro.")
C.d32=new B.bc("em div\xf3rcio, separa\xe7\xe3o judicial ou dissolu\xe7\xe3o de uni\xe3o est\xe1vel",C.ch,C.bC,"O fim do casamento ou da uni\xe3o atrai a partilha dos bens daqui.")
C.d2J=new B.bc("ainda que o titular seja de nacionalidade estrangeira",C.es,C.bC,"Titular estrangeiro ou morando fora n\xe3o tira a partilha daqui.")
C.cyC=w([C.d0l,C.d14,C.d1b,C.d30,C.d32,C.d2J],x.n)
C.d2V=new B.bc("A a\xe7\xe3o proposta perante tribunal estrangeiro n\xe3o induz litispend\xeancia",C.c3,C.ar,"Processo l\xe1 fora n\xe3o trava a mesma causa no Brasil por litispend\xeancia.")
C.d2H=new B.bc("n\xe3o obsta a que a autoridade judici\xe1ria brasileira conhe\xe7a da mesma causa",C.c3,C.ar,"O juiz brasileiro pode conhecer da mesma causa e das conexas.")
C.d0C=new B.bc("ressalvadas as disposi\xe7\xf5es em contr\xe1rio de tratados internacionais e acordos bilaterais",C.eO,C.ar,"Tratado ou acordo em vigor no Brasil pode trazer regra diferente.")
C.d0j=new B.bc("A pend\xeancia de causa perante a jurisdi\xe7\xe3o brasileira n\xe3o impede a homologa\xe7\xe3o de senten\xe7a judicial estrangeira",C.es,C.bC,"Causa andando aqui n\xe3o impede homologar a senten\xe7a de fora exigida para efeitos no Brasil.")
C.cgG=w([C.d2V,C.d2H,C.d0C,C.d0j],x.n)
C.d1r=new B.bc("N\xe3o compete \xe0 autoridade judici\xe1ria brasileira",C.c3,C.ar,"Com a cl\xe1usula v\xe1lida e arguida, o juiz brasileiro n\xe3o processa nem julga a a\xe7\xe3o.")
C.d2w=new B.bc("cl\xe1usula de elei\xe7\xe3o de foro exclusivo estrangeiro",C.ct,C.ar,"As partes escolheram s\xf3 o foro de outro pa\xeds para as brigas do contrato.")
C.d1F=new B.bc("em contrato internacional",C.ch,C.ar,"A regra \xe9 para contrato que atravessa fronteiras.")
C.d0e=new B.bc("arguida pelo r\xe9u na contesta\xe7\xe3o",C.ch,C.ar,"O r\xe9u precisa levantar a cl\xe1usula na defesa, no momento pr\xf3prio.")
C.d39=new B.bc("N\xe3o se aplica o disposto no caput \xe0s hip\xf3teses de compet\xeancia internacional exclusiva",C.eO,C.ar,"Im\xf3vel, heran\xe7a e partilha de bens no Brasil continuam s\xf3 com juiz brasileiro.")
C.cio=w([C.d1r,C.d2w,C.d1F,C.d0e,C.d39],x.n)
C.d3c=new B.bc("coopera\xe7\xe3o jur\xeddica internacional ser\xe1 regida por tratado",C.c3,C.ar,"O tratado de que o Brasil faz parte \xe9 a base que rege a coopera\xe7\xe3o.")
C.d1y=new B.bc("respeito \xe0s garantias do devido processo legal",C.ct,C.ar,"Cooperar n\xe3o pode atropelar as garantias do processo.")
C.d0F=new B.bc("igualdade de tratamento entre nacionais e estrangeiros",C.ct,C.ar,"Nacionais e estrangeiros, residentes ou n\xe3o, t\xeam o mesmo acesso \xe0 justi\xe7a.")
C.d3a=new B.bc("assist\xeancia judici\xe1ria aos necessitados",C.es,C.bC,"Quem n\xe3o pode pagar n\xe3o fica sem assist\xeancia na coopera\xe7\xe3o.")
C.d1e=new B.bc("publicidade processual",C.c3,C.bC,"A regra \xe9 publicidade, com exce\xe7\xe3o do sigilo previsto em lei.")
C.d13=new B.bc("exist\xeancia de autoridade central",C.ct,C.ar,"Existe canal oficial para recep\xe7\xe3o e transmiss\xe3o dos pedidos.")
C.d2G=new B.bc("poder\xe1 realizar-se com base em reciprocidade",C.ch,C.bC,"Sem tratado, a coopera\xe7\xe3o pode se apoiar em reciprocidade diplom\xe1tica.")
C.d0o=new B.bc("Minist\xe9rio da Justi\xe7a exercer\xe1 as fun\xe7\xf5es de autoridade central",C.c3,C.bC,"Sem designa\xe7\xe3o espec\xedfica, o Minist\xe9rio da Justi\xe7a assume a autoridade central.")
C.cvl=w([C.d3c,C.d1y,C.d0F,C.d3a,C.d1e,C.d13,C.d2G,C.d0o],x.n)
C.d1P=new B.bc("cita\xe7\xe3o, intima\xe7\xe3o e notifica\xe7\xe3o judicial e extrajudicial",C.c3,C.ar,"Comunicar oficialmente a pessoa \xe9 o primeiro objeto da coopera\xe7\xe3o.")
C.d1R=new B.bc("colheita de provas e obten\xe7\xe3o de informa\xe7\xf5es",C.c3,C.ar,"Ouvir testemunha, juntar documento e buscar informa\xe7\xe3o entram na coopera\xe7\xe3o.")
C.d0i=new B.bc("homologa\xe7\xe3o e cumprimento de decis\xe3o",C.ct,C.ar,"Decis\xe3o estrangeira pode ser homologada e cumprida com a coopera\xe7\xe3o.")
C.d2i=new B.bc("concess\xe3o de medida judicial de urg\xeancia",C.ct,C.ar,"Prote\xe7\xe3o urgente tamb\xe9m \xe9 objeto da coopera\xe7\xe3o internacional.")
C.d1u=new B.bc("assist\xeancia jur\xeddica internacional",C.es,C.bC,"Apoio jur\xeddico entre pa\xedses faz parte do objeto.")
C.d1Q=new B.bc("qualquer outra medida judicial ou extrajudicial n\xe3o proibida pela lei brasileira",C.es,C.ar,"A lista fecha com outra medida cab\xedvel, nunca proibida pela lei brasileira.")
C.cfq=w([C.d1P,C.d1R,C.d0i,C.d2i,C.d1u,C.d1Q],x.n)
C.d0T=new B.bc("Cabe aux\xedlio direto",C.c3,C.ar,"Sem decis\xe3o estrangeira a delibar, a via \xe9 o aux\xedlio direto.")
C.d1t=new B.bc("quando a medida n\xe3o decorrer diretamente de decis\xe3o de autoridade jurisdicional estrangeira",C.ch,C.ar,"O pedido n\xe3o nasce de senten\xe7a ou decis\xe3o de juiz de fora.")
C.d2Y=new B.bc("a ser submetida a ju\xedzo de deliba\xe7\xe3o no Brasil",C.ct,C.ar,"Deliba\xe7\xe3o \xe9 o exame da decis\xe3o estrangeira para valer aqui.")
C.d0J=new B.bc("ju\xedzo de deliba\xe7\xe3o",C.ct,C.bC,"Se houvesse decis\xe3o a delibar, o caminho seria homologa\xe7\xe3o, n\xe3o aux\xedlio direto.")
C.c5x=w([C.d0T,C.d1t,C.d2Y,C.d0J],x.n)
C.cT5=new A.dx([1,C.c7S,2,C.cDq,3,C.cqx,4,C.cgA,5,C.c3T,6,C.cGz,7,C.cm4,8,C.cjF,9,C.bZG,10,C.c8z,11,C.cBc,12,C.c_l,13,C.cmA,14,C.c_f,15,C.cjA,16,C.c_a,17,C.cGM,18,C.cMe,19,C.c9l,20,C.cNF,21,C.c4E,22,C.cDh,23,C.cyC,24,C.cgG,25,C.cio,26,C.cvl,27,C.cfq,28,C.c5x],x.mv)
C.d8M={cflor:0,cflor_codigo_florestal:1,cflorestal:2,emus:3,emus_estatuto_museus:4,emig:5,emig_estatuto_migracao:6,"estatuto-migracao":7,lmp:8,lmp_maria_penha:9,"lei-maria-penha":10,ld:11,ld_lei_drogas:12,"lei-drogas":13,loc:14,loc_organizacao_criminosa:15,"lei-organizacoes-criminosas":16,lia:17,lia_improbidade_administrativa:18,"lei-improbidade":19,nll:20,nll_licitacoes:21,"lei-licitacoes":22,lms:23,lms_mandado_seguranca:24,"lei-mandado-seguranca":25,lacp:26,lacp_acao_civil_publica:27,"lei-acao-civil-publica":28,lje:29,lje_juizados_especiais:30,"lei-juizados-especiais":31,lgpd:32,lgpd_protecao_dados:33,"lei-lgpd":34,mci:35,mci_marco_civil_internet:36,"lei-marco-civil":37,lf:38,lf_falencias:39,"lei-falencia":40,la:41,la_arbitragem:42,"lei-arbitragem":43,li:44,li_inquilinato:45,"lei-inquilinato":46,lrp:47,lrp_registros_publicos:48,"lei-registros-publicos":49,loman:50,loman_lei_organica_magistratura:51,"lc-loman":52,lat:53,lat_antiterrorismo:54,"lei-antiterrorismo":55,lindb:56,lindb_introducao_normas:57,"lei-lindb":58,ltort:59,ltort_tortura:60,"lei-tortura":61,lrac:62,lrac_racismo:63,llav:64,llav_lavagem_dinheiro:65,"lei-lavagem-dinheiro":66,lrf:67,lrf_responsabilidade_fiscal:68,"lei-lrf":69,lai:70,lai_acesso_informacao:71,"lei-acesso-informacao":72,lap:73,lap_acao_popular:74,"lei-acao-popular":75,lcp:76,lcp_contravencoes_penais:77,"lei-contravencoes":78,lomp:79,lomp_organica_mp:80,lsa:81,lsa_sociedades_acoes:82,"lei-sa":83,lcsf:84,lcsf_crimes_sistema_financeiro:85,"lei-crimes-financeiro":86,lppp:87,lppp_parcerias_publico_privadas:88,"lei-ppp":89,lhd:90,lhd_habeas_data:91,"lei-habeas-data":92,lalp:93,lalp_alienacao_parental:94,lalim:95,lalim_alimentos:96,lcade:97,lcade_antitruste:98,lci:99,lci_crimes_informaticos:100,lotcu:101,lotcu_organica_tcu:102,lbps:103,lbps_beneficios_previdencia:104,"lei-beneficios":105,lcss:106,lcss_custeio_seguridade:107,"lei-custeio":108,loas:109,loas_assistencia_social:110,"lei-mediacao":111,"lei-prisao-temporaria":112,"lei-pacote-anticrime":113,ca:114,cbt:115,cpi:116,cba:117,cba_codigo_brasileiro_aeronautica:118,lep:119,lep_execucao_penal:120,laa:121,laa_abuso_autoridade:122,lit:123,lit_interceptacao_telefonica:124,lch:125,lch_crimes_hediondos:126,lca:127,lca_crimes_ambientais:128,lpaf:129,lpaf_processo_administrativo:130,ldb:131,ldb_diretrizes_educacao:132,lda:133,lda_direitos_autorais:134,lace:135,lace_anticorrupcao:136,lcon:137,lcon_concessoes:138,lmi:139,lmi_mandado_injuncao:140,lpp:141,lpp_partidos_politicos:142,lele:143,lele_eleicoes:144,lfl:145,lfl_ficha_limpa:146,lsus:147,lsus_sistema_unico_saude:148,lle:149,lle_liberdade_economica:150,lmls:151,lmls_marco_legal_startups:152,"lei-crimes-tributario":153,"lei-execucao-fiscal":154}
C.cT6=new A.a3(C.d8M,["cflorestal","cflorestal","cflorestal","emus","emus","estatuto-migracao","estatuto-migracao","estatuto-migracao","lei-maria-penha","lei-maria-penha","lei-maria-penha","lei-drogas","lei-drogas","lei-drogas","lei-organizacoes-criminosas","lei-organizacoes-criminosas","lei-organizacoes-criminosas","lei-improbidade","lei-improbidade","lei-improbidade","lei-licitacoes","lei-licitacoes","lei-licitacoes","lei-mandado-seguranca","lei-mandado-seguranca","lei-mandado-seguranca","lei-acao-civil-publica","lei-acao-civil-publica","lei-acao-civil-publica","lei-juizados-especiais","lei-juizados-especiais","lei-juizados-especiais","lei-lgpd","lei-lgpd","lei-lgpd","lei-marco-civil","lei-marco-civil","lei-marco-civil","lei-falencia","lei-falencia","lei-falencia","lei-arbitragem","lei-arbitragem","lei-arbitragem","lei-inquilinato","lei-inquilinato","lei-inquilinato","lei-registros-publicos","lei-registros-publicos","lei-registros-publicos","lc-loman","lc-loman","lc-loman","lei-antiterrorismo","lei-antiterrorismo","lei-antiterrorismo","lei-lindb","lei-lindb","lei-lindb","lei-tortura","lei-tortura","lei-tortura","lrac","lrac","lei-lavagem-dinheiro","lei-lavagem-dinheiro","lei-lavagem-dinheiro","lei-lrf","lei-lrf","lei-lrf","lei-acesso-informacao","lei-acesso-informacao","lei-acesso-informacao","lei-acao-popular","lei-acao-popular","lei-acao-popular","lei-contravencoes","lei-contravencoes","lei-contravencoes","lomp","lomp","lei-sa","lei-sa","lei-sa","lei-crimes-financeiro","lei-crimes-financeiro","lei-crimes-financeiro","lei-ppp","lei-ppp","lei-ppp","lei-habeas-data","lei-habeas-data","lei-habeas-data","lalp","lalp","lalim","lalim","lcade","lcade","lci","lci","lotcu","lotcu","lei-beneficios","lei-beneficios","lei-beneficios","lei-custeio","lei-custeio","lei-custeio","loas","loas","lei-mediacao","lei-prisao-temporaria","lei-pacote-anticrime","ca","cbt","cpi","cba","cba","lei-lep","lei-lep","lei-abuso-autoridade","lei-abuso-autoridade","lei-interceptacao-telefonica","lei-interceptacao-telefonica","lei-crimes-hediondos","lei-crimes-hediondos","lei-crimes-ambientais","lei-crimes-ambientais","lei-processo-administrativo","lei-processo-administrativo","ldb","ldb","lda","lda","lei-anticorrupcao","lei-anticorrupcao","lei-concessoes","lei-concessoes","lmi","lmi","lei-partidos","lei-partidos","lei-eleicoes","lei-eleicoes","lei-ficha-limpa","lei-ficha-limpa","lsus","lsus","lle","lle","lmls","lmls","lei-crimes-tributario","lei-execucao-fiscal"],x.l)
C.d70={"\xe1":0,"\xe0":1,"\xe2":2,"\xe3":3,"\xe4":4,"\xe9":5,"\xe8":6,"\xea":7,"\xeb":8,"\xed":9,"\xec":10,"\xee":11,"\xef":12,"\xf3":13,"\xf2":14,"\xf4":15,"\xf5":16,"\xf6":17,"\xfa":18,"\xf9":19,"\xfb":20,"\xfc":21,"\xe7":22,"\xf1":23,"\xba":24,"\xb0":25}
C.cTi=new A.a3(C.d70,["a","a","a","a","a","e","e","e","e","i","i","i","i","o","o","o","o","o","u","u","u","u","c","n","",""],x.l)
C.d7e={cp:0,cp_codigo_penal:1,"codigo-penal":2,cpp:3,cpp_codigo_processo_penal:4,"codigo-processo-penal":5,cc:6,cc_codigo_civil:7,"codigo-civil":8,cpc:9,cpc_codigo_processo_civil:10,"codigo-processo-civil":11,clt:12,clt_consolidacao_leis_trabalho:13,ctb:14,ctb_codigo_transito_brasileiro:15,cdc:16,cdc_codigo_defesa_consumidor:17,"codigo-defesa-consumidor":18,ce:19,ce_codigo_eleitoral:20,"codigo-eleitoral":21,cpm:22,cpm_codigo_penal_militar:23,"codigo-penal-militar":24,cppm:25,cppm_codigo_processo_penal_militar:26,"codigo-processo-penal-militar":27,ctn:28,ctn_codigo_tributario_nacional:29,"codigo-tributario-nacional":30}
C.cUc=new A.a3(C.d7e,["cp","cp","cp","cpp","cpp","cpp","cc","cc","cc","cpc","cpc","cpc","clt","clt","ctb","ctb","cdc","cdc","cdc","ce","ce","ce","cpm","cpm","cpm","cppm","cppm","cppm","ctn","ctn","ctn"],x.l)
C.d5c={"\xe1":0,"\xe0":1,"\xe2":2,"\xe3":3,"\xe4":4,"\xe9":5,"\xe8":6,"\xea":7,"\xeb":8,"\xed":9,"\xec":10,"\xee":11,"\xf3":12,"\xf2":13,"\xf4":14,"\xf5":15,"\xf6":16,"\xfa":17,"\xf9":18,"\xfb":19,"\xe7":20,"\xf1":21}
C.cUK=new A.a3(C.d5c,["a","a","a","a","a","e","e","e","e","i","i","i","o","o","o","o","o","u","u","u","c","n"],x.l)
C.d5o={amarelo:0,verde:1,azul:2,rosa:3,laranja:4,busca:5,"busca-atual":6}
C.aUB=new A.F(0.30196078431372547,0.5254901960784314,0.9372549019607843,0.6745098039215687,D.q)
C.aSX=new A.F(0.30196078431372547,0.5764705882352941,0.7725490196078432,0.9921568627450981,D.q)
C.aSK=new A.F(0.30196078431372547,0.9764705882352941,0.6588235294117647,0.8313725490196079,D.q)
C.aS6=new A.F(0.30196078431372547,0.9921568627450981,0.7294117647058823,0.4549019607843137,D.q)
C.aRF=new A.F(0.4,0.2196078431372549,0.7411764705882353,0.9725490196078431,D.q)
C.aVn=new A.F(0.8,0.9607843137254902,0.6196078431372549,0.043137254901960784,D.q)
C.my=new A.a3(C.d5o,[C.LJ,C.aUB,C.aSX,C.aSK,C.aS6,C.aRF,C.aVn],A.K("a3<c,F>"))
C.d6P={"\xe1":0,"\xe0":1,"\xe2":2,"\xe3":3,"\xe4":4,"\xe9":5,"\xe8":6,"\xea":7,"\xeb":8,"\xed":9,"\xec":10,"\xee":11,"\xef":12,"\xf3":13,"\xf2":14,"\xf4":15,"\xf5":16,"\xf6":17,"\xfa":18,"\xf9":19,"\xfb":20,"\xfc":21,"\xe7":22,"\xf1":23,"\xba":24,"\xaa":25}
C.cXd=new A.a3(C.d6P,["a","a","a","a","a","e","e","e","e","i","i","i","i","o","o","o","o","o","u","u","u","u","c","n","o","a"],x.l)
C.b9v=new B.I4("Lei anterior + conduta definida = crime\nLei anterior + pena prevista = pena","Se falta uma das duas, a conta n\xe3o fecha e n\xe3o h\xe1 puni\xe7\xe3o. As duas travas precisam estar de p\xe9 ao mesmo tempo.",Z.a5s)
C.b9w=new B.I4("Crime apagado = puni\xe7\xe3o encerrada\nLei nova melhor + fato anterior = regra melhor","Se a lei nova ajuda, ela alcan\xe7a o fato anterior. Senten\xe7a final n\xe3o bloqueia quem \xe9 favorecido.",Z.aem)
C.b9u=new B.I4("Lei tempor\xe1ria ou excepcional + fato na vig\xeancia = lei se aplica\nFato depois do fim = lei n\xe3o alcan\xe7a","A lei tempor\xe1ria ou excepcional continua valendo para o fato praticado enquanto ela existia, mesmo com julgamento depois do fim.",Z.acr)
C.b9x=new B.I4("A\xe7\xe3o ou omiss\xe3o = tempo do crime\nResultado depois \u2260 tempo do crime","Quem decide o tempo do crime \xe9 a conduta. O efeito pode vir depois, sem trocar o dia que a lei considera.",Z.aeF)
C.b9y=new B.I4("Territ\xf3rio nacional + crime = lei brasileira\nExtens\xe3o brasileira + crime = lei brasileira\nEstrangeiro privado aqui + crime = lei brasileira","S\xe3o tr\xeas portas de entrada para a lei brasileira. Basta uma delas estar aberta para este artigo chamar a lei brasileira.",Z.a5_)
C.akT=new A.dx([1,C.b9v,2,C.b9w,3,C.b9u,4,C.b9x,5,C.b9y],A.K("dx<o,I4>"))
C.d1c=new B.bc("N\xe3o h\xe1 crime",C.c3,C.ar,"Sem lei anterior definindo a conduta, ela n\xe3o vira crime. \xc9 a primeira trava do artigo.")
C.d0N=new B.bc("lei anterior",C.ct,C.ar,"A lei precisa existir antes do fato. Anterior \xe9 a palavra que d\xe1 nome ao princ\xedpio da anterioridade.")
C.d1K=new B.bc("que o defina",C.ch,C.bC,"N\xe3o basta existir uma lei qualquer. Ela precisa definir aquela conduta como crime.")
C.d2m=new B.bc("N\xe3o h\xe1 pena",C.c3,C.ar,"A segunda trava protege a pena: ningu\xe9m recebe pena que n\xe3o estava prevista antes.")
C.d3e=new B.bc("pr\xe9via comina\xe7\xe3o legal",C.ct,C.ar,"Comina\xe7\xe3o \xe9 a previs\xe3o da pena na lei. Pr\xe9via quer dizer antes do fato, nunca criada depois para punir.")
C.c4r=w([C.d1c,C.d0N,C.d1K,C.d2m,C.d3e],x.n)
C.d0O=new B.bc("Ningu\xe9m pode ser punido",C.c3,C.ar,"A regra abre proibindo a puni\xe7\xe3o quando a lei nova descriminaliza o fato.")
C.d1M=new B.bc("lei posterior",C.ct,C.ar,"Posterior \xe9 a lei que vem depois do fato. Aqui ela s\xf3 entra para beneficiar, nunca para prejudicar.")
C.d2p=new B.bc("deixa de considerar crime",C.ch,C.ar,"\xc9 a descriminaliza\xe7\xe3o: o fato continua tendo acontecido, mas a lei nova tira dele o car\xe1ter de crime.")
C.d2z=new B.bc("cessando",C.lP,C.bC,"Cessando quer dizer parando. A execu\xe7\xe3o da pena n\xe3o continua depois da descriminaliza\xe7\xe3o.")
C.d1S=new B.bc("execu\xe7\xe3o e os efeitos penais da senten\xe7a condenat\xf3ria",C.lP,C.ar,"N\xe3o para s\xf3 a pena em curso. Os efeitos penais da condena\xe7\xe3o tamb\xe9m cessam.")
C.d2E=new B.bc("de qualquer modo favorecer o agente",C.ch,C.ar,"\xc9 a lei penal mais ben\xe9fica. Se a lei posterior favorece a pessoa, ela volta para alcan\xe7ar o fato anterior.")
C.d3m=new B.bc("aplica-se aos fatos anteriores",C.c3,C.ar,"Esta \xe9 a retroatividade ben\xe9fica: a lei nova anda para tr\xe1s no tempo porque ajuda o agente.")
C.d1O=new B.bc("ainda que decididos por senten\xe7a condenat\xf3ria transitada em julgado",C.es,C.ar,"Mesmo com o processo encerrado e a senten\xe7a definitiva, a lei mais ben\xe9fica ainda alcan\xe7a a pessoa.")
C.c2_=w([C.d0O,C.d1M,C.d2p,C.d2z,C.d1S,C.d2E,C.d3m,C.d1O],x.n)
C.d10=new B.bc("lei excepcional ou tempor\xe1ria",C.ct,C.ar,"Lei tempor\xe1ria tem prazo marcado. Lei excepcional nasce para uma situa\xe7\xe3o anormal e vale enquanto ela durar.")
C.d2T=new B.bc("embora decorrido o per\xedodo de sua dura\xe7\xe3o",C.ch,C.bC,"O prazo acabou, mas isso n\xe3o apaga o crime praticado enquanto a lei tempor\xe1ria estava valendo.")
C.d1I=new B.bc("cessadas as circunst\xe2ncias que a determinaram",C.ch,C.bC,"A situa\xe7\xe3o excepcional terminou, mas a lei dela continua alcan\xe7ando o fato daquele per\xedodo.")
C.d28=new B.bc("aplica-se ao fato praticado durante sua vig\xeancia",C.c3,C.ar,"\xc9 a ultratividade: a lei continua produzindo efeito depois de sair de cena, s\xf3 para o fato do tempo dela.")
C.d1d=new B.bc("durante sua vig\xeancia",C.es,C.ar,"O limite da ultratividade est\xe1 aqui. Fato fora do per\xedodo de vig\xeancia n\xe3o entra nesta regra.")
C.cab=w([C.d10,C.d2T,C.d1I,C.d28,C.d1d],x.n)
C.d1G=new B.bc("Considera-se praticado o crime",C.c3,C.ar,"O artigo n\xe3o pergunta quando o dano apareceu. Ele manda considerar o crime praticado num momento certo.")
C.d3j=new B.bc("momento da a\xe7\xe3o ou omiss\xe3o",C.ct,C.ar,"\xc9 a teoria da atividade: vale quando a pessoa agiu ou deixou de agir, e \xe9 essa data que escolhe a lei do tempo do crime.")
C.d2W=new B.bc("ainda que outro seja o momento do resultado",C.eO,C.ar,"Resultado depois n\xe3o muda o tempo do crime. A banca troca a\xe7\xe3o por resultado para confundir, e este trecho fecha essa troca.")
C.cBh=w([C.d1G,C.d3j,C.d2W],x.n)
C.d18=new B.bc("Aplica-se a lei brasileira",C.c3,C.ar,"\xc9 a territorialidade: crime no Brasil, em regra, responde pela lei brasileira.")
C.d0r=new B.bc("sem preju\xedzo de conven\xe7\xf5es, tratados e regras de direito internacional",C.eO,C.bC,"A regra brasileira n\xe3o apaga compromisso internacional. Tratado e regra de direito internacional continuam valendo ao lado dela.")
C.d2U=new B.bc("crime cometido no territ\xf3rio nacional",C.ch,C.ar,"A condi\xe7\xe3o do caput \xe9 o lugar: o crime foi cometido dentro do territ\xf3rio nacional.")
C.d2b=new B.bc("extens\xe3o do territ\xf3rio nacional",C.ct,C.ar,"O par\xe1grafo primeiro finge, para o Direito Penal, que certos navios e aeronaves s\xe3o peda\xe7o do Brasil.")
C.d11=new B.bc("embarca\xe7\xf5es e aeronaves brasileiras, de natureza p\xfablica ou a servi\xe7o do governo brasileiro",C.ch,C.bC,"Navio ou aeronave brasileira p\xfablica, ou trabalhando para o governo brasileiro, entra na extens\xe3o sem depender do lugar.")
C.d1E=new B.bc("onde quer que se encontrem",C.es,C.ar,"Este \xe9 o alcance mais largo do artigo: estando a servi\xe7o p\xfablico brasileiro, o lugar do mundo n\xe3o tira a lei brasileira.")
C.d2F=new B.bc("mercantes ou de propriedade privada",C.ch,C.bC,"Sendo brasileira particular, a extens\xe3o fica mais curta e depende de onde a aeronave ou a embarca\xe7\xe3o est\xe1.")
C.d2K=new B.bc("espa\xe7o a\xe9reo correspondente ou em alto-mar",C.ch,C.ar,"A leitura \xe9 respectivamente: aeronave no espa\xe7o a\xe9reo correspondente e embarca\xe7\xe3o em alto-mar.")
C.d2Q=new B.bc("tamb\xe9m aplic\xe1vel a lei brasileira",C.c3,C.bC,"O par\xe1grafo segundo amplia de novo: at\xe9 navio e aeronave estrangeiros particulares podem cair na lei brasileira.")
C.d0s=new B.bc("aeronaves ou embarca\xe7\xf5es estrangeiras de propriedade privada",C.ch,C.ar,"Aqui o bem \xe9 estrangeiro e particular. O que traz a lei brasileira \xe9 ele estar dentro do espa\xe7o do Brasil.")
C.d0q=new B.bc("pouso no territ\xf3rio nacional ou em v\xf4o no espa\xe7o a\xe9reo correspondente",C.ch,C.bC,"Para a aeronave estrangeira particular, vale pousada no Brasil ou voando no espa\xe7o a\xe9reo brasileiro.")
C.d2N=new B.bc("porto ou mar territorial do Brasil",C.ch,C.bC,"Para a embarca\xe7\xe3o estrangeira particular, vale porto brasileiro ou mar territorial do Brasil.")
C.c5_=w([C.d18,C.d0r,C.d2U,C.d2b,C.d11,C.d1E,C.d2F,C.d2K,C.d2Q,C.d0s,C.d0q,C.d2N],x.n)
C.cXt=new A.dx([1,C.c4r,2,C.c2_,3,C.cab,4,C.cBh,5,C.c5_],x.mv)
C.d6m={lei_slug:0,lei_nome:1,artigo_numero:2,titulo:3,ideia_central:4,complemento:5,explicacao:6,exemplo:7,pegadinhas:8,fonte:9}
C.GV={titulo:0,resumo:1,passos:2,partes:3,contexto:4,termos:5,destaques:6,fluxo:7,tabela:8,ramos:9}
C.c11=w(["Primeiro passo \xe9 da parte: quem se sente prejudicado entra com a a\xe7\xe3o e diz o que quer. Sem esse pedido, n\xe3o existe processo.","O juiz n\xe3o come\xe7a por conta pr\xf3pria: ele n\xe3o pode abrir uma cobran\xe7a, um div\xf3rcio ou uma indeniza\xe7\xe3o s\xf3 porque soube do problema.","Processo aberto, o juiz toca: ele manda citar a outra parte, organiza os prazos, marca audi\xeancia e decide, sem esperar a parte pedir cada etapa.","Impulso oficial n\xe3o \xe9 o juiz advogar: ele faz o processo andar, mas n\xe3o inventa pedido novo nem decide al\xe9m do que foi pedido.","Exce\xe7\xe3o s\xf3 com lei autorizando: em casos previstos em lei, o juiz pode agir de of\xedcio, por exemplo determinar as provas que faltam para decidir e extinguir o processo abandonado pela parte.","Se a parte abandona: quem come\xe7ou e some por mais de 30 dias, sem dar andamento, pode ver o processo extinto, depois de intimado pessoalmente."],x.s)
C.c8w=w(["Art. 2\xba. O processo come\xe7a por iniciativa da parte e se desenvolve por impulso oficial, salvo as exce\xe7\xf5es previstas em lei."],x.s)
C.c4t=w(["iniciativa da parte: o primeiro passo de quem entra com a a\xe7\xe3o e diz ao juiz o que quer.","impulso oficial: o juiz fazendo o processo j\xe1 aberto andar etapa por etapa, sem esperar pedido a cada movimento.","de of\xedcio: o juiz agindo por iniciativa pr\xf3pria, sem pedido da parte, s\xf3 quando a lei permite.","cita\xe7\xe3o: o chamado oficial para a outra parte saber do processo e se defender."],x.s)
C.cqX=w(["iniciativa da parte","impulso oficial","exce\xe7\xe3o s\xf3 com lei"],x.s)
C.chT=w(["A parte entra com a a\xe7\xe3o e diz o que quer","O juiz manda citar a outra parte","Audi\xeancia, provas e prazos andam por impulso oficial","O juiz decide dentro do que foi pedido"],x.s)
C.bY={titulo:0,colunas:1,linhas:2}
C.cM4=w(["Momento","Quem age"],x.s)
C.cAy=w(["Come\xe7o do processo","A parte, com o pedido"],x.s)
C.ctY=w(["Andamento das etapas","O juiz, por impulso oficial"],x.s)
C.ch7=w(["Agir sem pedido","S\xf3 com lei autorizando"],x.s)
C.ccl=w([C.cAy,C.ctY,C.ch7],x.E)
C.cXL=new A.a3(C.bY,["Quem faz o qu\xea",C.cM4,C.ccl],x.M)
C.bJ={titulo:0,itens:1,nota:2}
C.cvQ=w(["A parte prejudicada entra com a a\xe7\xe3o.","Ela diz quem deve, o que aconteceu e o que quer."],x.s)
C.cWq=new A.a3(C.bJ,["Quem come\xe7a",C.cvQ,"Sem pedido, sem processo."],x.M)
C.cyj=w(["O juiz manda citar e organiza as etapas.","Audi\xeancia, provas e decis\xe3o andam por impulso oficial."],x.s)
C.cVS=new A.a3(C.bJ,["Quem toca",C.cyj,"A parte n\xe3o precisa pedir cada movimento."],x.M)
C.co1=w(["S\xf3 quando a lei autoriza o juiz age de of\xedcio.","Exemplo: determinar prova que falta e extinguir processo abandonado."],x.s)
C.cVQ=new A.a3(C.bJ,["Exce\xe7\xe3o da lei",C.co1,"Exce\xe7\xe3o n\xe3o vira regra."],x.M)
C.cxy=w([C.cWq,C.cVS,C.cVQ],x.J)
C.cZM=new A.a3(C.GV,["Entenda o art. 2: quem pede come\xe7a, o juiz toca o processo","O processo s\xf3 nasce quando a parte pede. Depois de nascer, quem faz ele andar \xe9 o juiz, por impulso oficial, salvo as exce\xe7\xf5es que a lei prev\xea.",C.c11,C.c8w,y.d,C.c4t,C.cqX,C.chT,C.cXL,C.cxy],x.M)
C.GX={titulo:0,texto:1,destaques:2,fluxo:3,tabela:4}
C.ckz=w(["Marina d\xe1 o primeiro passo","juiz toca as etapas","decis\xe3o dentro do pedido"],x.s)
C.ceh=w(["Marina entra com a a\xe7\xe3o pedindo R$ 8.400","O juiz manda citar Paulo","Audi\xeancia e provas andam sem ela pedir cada etapa","Decis\xe3o dentro do pedido, ou extin\xe7\xe3o se ela abandonar"],x.s)
C.cPx=w(["Parte","Papel no caso"],x.s)
C.ceV=w(["Marina","Come\xe7a o processo com o pedido"],x.s)
C.cd6=w(["Paulo","Se defende depois da cita\xe7\xe3o"],x.s)
C.cgs=w(["Juiz","Toca as etapas e decide"],x.s)
C.ctQ=w([C.ceV,C.cd6,C.cgs],x.E)
C.cXE=new A.a3(C.bY,["No caso da Marina",C.cPx,C.ctQ],x.M)
C.cYS=new A.a3(C.GX,["Marina cobra o conserto do carro","Marina pagou R$ 8.400 para a oficina de Paulo consertar o carro, o carro voltou com o mesmo defeito e Paulo se recusou a refazer o servi\xe7o ou devolver o dinheiro. Marina entra com a a\xe7\xe3o pedindo os R$ 8.400 de volta. \xc9 ela quem d\xe1 o primeiro passo: o juiz n\xe3o poderia abrir essa cobran\xe7a sozinho s\xf3 porque ouviu falar do caso. Com o processo aberto, o juiz manda citar Paulo, marca a audi\xeancia e organiza as provas sem Marina precisar pedir cada etapa. No fim, ele decide dentro do que Marina pediu. Se Marina sumisse por mais de 30 dias sem dar andamento, depois de intimada pessoalmente, o juiz poderia extinguir o processo por abandono, uma das exce\xe7\xf5es previstas em lei.",C.ckz,C.ceh,C.cXE],x.M)
C.cIR=w(["Pergunta: o juiz pode abrir um processo sozinho porque soube de uma injusti\xe7a? Resposta: n\xe3o. Quem come\xe7a \xe9 a parte. Exce\xe7\xe3o s\xf3 quando a lei autoriza expressamente.","Pergunta: impulso oficial quer dizer que o juiz advoga para um lado? Resposta: n\xe3o. Ele faz o processo andar, mas continua imparcial e decide s\xf3 dentro do que foi pedido.","Pergunta: depois de entrar com a a\xe7\xe3o, a parte precisa pedir cada etapa? Resposta: n\xe3o. O processo se desenvolve por impulso oficial, o juiz toca as etapas.","Pergunta: se a parte abandonar o processo, ele fica parado para sempre? Resposta: n\xe3o. Abandono por mais de 30 dias, com intima\xe7\xe3o pessoal, pode levar \xe0 extin\xe7\xe3o do processo.","Pergunta: a exce\xe7\xe3o prevista em lei deixa o juiz fazer qualquer coisa de of\xedcio? Resposta: n\xe3o. S\xf3 o ato que a lei autoriza, como determinar prova necess\xe1ria e extinguir processo abandonado."],x.s)
C.cYu=new A.a3(C.d6m,["cpc","C\xf3digo de Processo Civil","2","Quem pede come\xe7a, o juiz toca o processo","Quem quer o processo \xe9 que d\xe1 o primeiro passo. Depois que ele nasce, o juiz faz o processo andar sozinho, etapa por etapa.","O juiz n\xe3o inventa processo por conta pr\xf3pria para cobrar, separar ou punir algu\xe9m. Mas, com o processo j\xe1 aberto, ele n\xe3o fica esperando a parte pedir cada movimento: ele manda citar, marca audi\xeancia, decide os pedidos e empurra o caso at\xe9 o fim. S\xf3 nos casos em que a pr\xf3pria lei autoriza \xe9 que o juiz pode come\xe7ar ou agir sem pedido da parte.",C.cZM,C.cYS,C.cIR,"metodo_leigo_piloto_cpc_art2_mason_2026_12_20"],x.M)
C.d5n={amarelo:0,verde:1,azul:2,rosa:3,laranja:4}
C.QU=new A.a3(C.d5n,["rgba(253, 230, 138, 0.30)","rgba(134, 239, 172, 0.30)","rgba(147, 197, 253, 0.30)","rgba(249, 168, 212, 0.30)","rgba(253, 186, 116, 0.30)"],x.l)
C.e_={titulo:0,ideia_central:1,complemento:2,explicacao:3,exemplo:4,pegadinhas:5,fonte:6}
C.fO={titulo:0,resumo:1,passos:2,partes:3,contexto:4,termos:5,ramos:6,destaques:7,fluxo:8,tabela:9}
C.cj7=w(["Jurisdi\xe7\xe3o \xe9 poder de julgar: dizer quem tem raz\xe3o na briga civil e mandar cumprir o que foi decidido.","Ju\xedzes exercem em primeiro grau: \xe9 o juiz da vara que recebe a a\xe7\xe3o, ouve as partes, colhe a prova e sentencia.","Tribunais tamb\xe9m exercem: julgam recursos contra as decis\xf5es dos ju\xedzes e as causas que a lei entrega direto a eles.","Em todo o territ\xf3rio nacional: o poder de julgar cobre o pa\xeds inteiro, sem buraco onde a jurisdi\xe7\xe3o civil n\xe3o chegue.","Conforme o CPC: o exerc\xedcio segue as disposi\xe7\xf5es do C\xf3digo, compet\xeancia de cada ju\xedzo, procedimento e limites da decis\xe3o.","N\xe3o \xe9 poder solto: juiz e tribunal julgam dentro das regras, e a decis\xe3o fora delas pode ser corrigida pelo recurso."],x.s)
C.cgl=w(["Art. 16. A jurisdi\xe7\xe3o civil \xe9 exercida pelos ju\xedzes e pelos tribunais em todo o territ\xf3rio nacional, conforme as disposi\xe7\xf5es deste C\xf3digo."],x.s)
C.c1s=w(["jurisdi\xe7\xe3o: o poder de julgar e mandar cumprir a decis\xe3o no caso concreto.","juiz: o julgador de primeiro grau, que recebe a a\xe7\xe3o e sentencia na vara.","tribunal: o \xf3rg\xe3o colegiado que julga recursos e causas pr\xf3prias, como o tribunal de justi\xe7a do estado.","territ\xf3rio nacional: todo o espa\xe7o do pa\xeds, onde a jurisdi\xe7\xe3o civil brasileira alcan\xe7a."],x.s)
C.cDP=w(["Ju\xedzes, em primeiro grau.","Tribunais, nos recursos e causas pr\xf3prias.","Sempre conforme o CPC."],x.s)
C.cW3=new A.a3(C.bJ,["Quem exerce",C.cDP,"Dois andares do mesmo poder de julgar."],x.M)
C.c6m=w(["Em todo o territ\xf3rio nacional.","Capital e cidade pequena do interior.","Sem buraco de jurisdi\xe7\xe3o."],x.s)
C.cVP=new A.a3(C.bJ,["Onde exerce",C.c6m,"O pa\xeds inteiro coberto."],x.M)
C.cex=w(["Compet\xeancia de cada ju\xedzo respeitada.","Procedimento do C\xf3digo seguido.","Decis\xe3o fora da regra cabe recurso."],x.s)
C.cW6=new A.a3(C.bJ,["Como exerce",C.cex,"Poder com regra, n\xe3o vontade solta."],x.M)
C.cgT=w([C.cW3,C.cVP,C.cW6],x.J)
C.cCV=w(["ju\xedzes e tribunais","todo o territ\xf3rio nacional","conforme o CPC"],x.s)
C.cGZ=w(["Surge uma briga civil em qualquer cidade","O juiz local exerce a jurisdi\xe7\xe3o","Quem perde pode recorrer ao tribunal","A decis\xe3o \xe9 cumprida no territ\xf3rio nacional"],x.s)
C.ciX=w(["Quem","O que faz"],x.s)
C.cKn=w(["Juiz","Recebe a a\xe7\xe3o e sentencia"],x.s)
C.cK0=w(["Tribunal","Julga recursos e causas pr\xf3prias"],x.s)
C.cvi=w(["Os dois","Exercem conforme o CPC"],x.s)
C.c9v=w([C.cKn,C.cK0,C.cvi],x.E)
C.cYc=new A.a3(C.bY,["Juiz e tribunal",C.ciX,C.c9v],x.M)
C.cTz=new A.a3(C.fO,["Entenda o art. 16: jurisdi\xe7\xe3o civil em todo o territ\xf3rio","A jurisdi\xe7\xe3o civil \xe9 exercida pelos ju\xedzes e pelos tribunais em todo o territ\xf3rio nacional, conforme as disposi\xe7\xf5es deste C\xf3digo.",C.cj7,C.cgl,y.p,C.c1s,C.cgT,C.cCV,C.cGZ,C.cYc],x.M)
C.eG={texto:0,titulo:1,destaques:2,fluxo:3,tabela:4}
C.cyY=w(["fiado de R$ 26.000","juiz da comarca sentencia","tribunal mant\xe9m a condena\xe7\xe3o"],x.s)
C.ceZ=w(["O fazendeiro para de pagar o fiado da mercearia","Seu Ant\xf4nio processa no f\xf3rum da comarca","O juiz condena e o tribunal mant\xe9m no recurso","A penhora alcan\xe7a os bens na fazenda"],x.s)
C.c7d=w(["Etapa","Quem exerceu"],x.s)
C.ckv=w(["A\xe7\xe3o e senten\xe7a","Juiz da comarca"],x.s)
C.c_H=w(["Recurso","Tribunal de justi\xe7a"],x.s)
C.cQx=w(["Penhora na fazenda","Jurisdi\xe7\xe3o cumprindo a decis\xe3o"],x.s)
C.cr8=w([C.ckv,C.c_H,C.cQx],x.E)
C.cYb=new A.a3(C.bY,["No caso do seu Ant\xf4nio",C.c7d,C.cr8],x.M)
C.cUD=new A.a3(C.eG,["Seu Ant\xf4nio tem uma mercearia numa cidade pequena do interior e vendeu fiado para um fazendeiro da regi\xe3o, que acumulou R$ 26.000 em compras e parou de pagar. Seu Ant\xf4nio entrou com a a\xe7\xe3o de cobran\xe7a no f\xf3rum da pr\xf3pria comarca, e o juiz local citou o fazendeiro, ouviu as testemunhas da mercearia e sentenciou condenando ao pagamento. O fazendeiro recorreu, e o tribunal de justi\xe7a do estado revisou o caso e manteve a condena\xe7\xe3o. Quando ele tentou dizer que, por morar em fazenda longe da capital, nenhuma decis\xe3o alcan\xe7aria os bens dele, o oficial de justi\xe7a penhorou gado e equipamentos na propriedade para garantir o pagamento. Da cidade pequena ao tribunal, a jurisdi\xe7\xe3o civil foi exercida em todo o territ\xf3rio, conforme o CPC, como o art. 16 estabelece.","Seu Ant\xf4nio cobra o fiado da mercearia",C.cyY,C.ceZ,C.cYb],x.M)
C.ca8=w(["Pergunta: jurisdi\xe7\xe3o civil \xe9 exercida s\xf3 pelos tribunais? Resposta: n\xe3o. Pelos ju\xedzes e pelos tribunais, conforme o CPC.","Pergunta: cidade pequena do interior fica fora da jurisdi\xe7\xe3o civil? Resposta: n\xe3o. Ela \xe9 exercida em todo o territ\xf3rio nacional.","Pergunta: juiz exerce jurisdi\xe7\xe3o do jeito que quiser? Resposta: n\xe3o. Conforme as disposi\xe7\xf5es do CPC, compet\xeancia, procedimento e limites do C\xf3digo.","Pergunta: tribunal s\xf3 revisa decis\xe3o de juiz? Resposta: n\xe3o s\xf3. Ele julga recursos e tamb\xe9m as causas que a lei entrega direto a ele.","Pergunta: jurisdi\xe7\xe3o \xe9 s\xf3 declarar quem tem raz\xe3o? Resposta: n\xe3o. Inclui mandar cumprir a decis\xe3o, com penhora e execu\xe7\xe3o se precisar."],x.s)
C.d_2=new A.a3(C.e_,["Ju\xedzes e tribunais julgam em todo o Brasil","A jurisdi\xe7\xe3o civil \xe9 exercida pelos ju\xedzes e pelos tribunais em todo o territ\xf3rio nacional, conforme as disposi\xe7\xf5es do CPC.","Jurisdi\xe7\xe3o \xe9 o poder de dizer o direito no caso concreto, julgar a briga e mandar cumprir a decis\xe3o. No civil, esse poder mora nos ju\xedzes, que decidem em primeiro grau, e nos tribunais, que revisam e julgam os recursos e as causas pr\xf3prias. E ele cobre o pa\xeds inteiro: n\xe3o existe peda\xe7o do territ\xf3rio nacional sem jurisdi\xe7\xe3o civil, da capital \xe0 cidade pequena do interior. Conforme o CPC quer dizer que esse exerc\xedcio segue as regras do C\xf3digo, compet\xeancia, procedimento e limites desenhados nele, e n\xe3o a vontade solta de cada julgador.",C.cTz,C.cUD,C.ca8,"metodo_leigo_cpc_lote_013_016_2026_12_20"],x.M)
C.cdB=w(["Com exclus\xe3o de qualquer outra: \xe9 compet\xeancia exclusiva, juiz estrangeiro n\xe3o substitui o brasileiro.","Im\xf3veis situados no Brasil: a\xe7\xf5es relativas a esses im\xf3veis s\xe3o conhecidas aqui.","Sucess\xe3o heredit\xe1ria: confirma\xe7\xe3o de testamento particular e invent\xe1rio e partilha de bens situados no Brasil.","Estrangeiro ou morando fora n\xe3o muda: autor da heran\xe7a estrangeiro ou domiciliado fora continua com invent\xe1rio aqui dos bens daqui.","Fim do casamento ou da uni\xe3o: div\xf3rcio, separa\xe7\xe3o judicial ou dissolu\xe7\xe3o de uni\xe3o est\xe1vel partilham os bens do Brasil aqui.","Titular estrangeiro tamb\xe9m n\xe3o muda: a partilha dos bens situados no Brasil \xe9 feita pela autoridade brasileira."],x.s)
C.cmN=w(["Art. 23. Compete \xe0 autoridade judici\xe1ria brasileira, com exclus\xe3o de qualquer outra:","I - conhecer de a\xe7\xf5es relativas a im\xf3veis situados no Brasil;","II - em mat\xe9ria de sucess\xe3o heredit\xe1ria, proceder \xe0 confirma\xe7\xe3o de testamento particular e ao invent\xe1rio e \xe0 partilha de bens situados no Brasil, ainda que o autor da heran\xe7a seja de nacionalidade estrangeira ou tenha domic\xedlio fora do territ\xf3rio nacional;","III - em div\xf3rcio, separa\xe7\xe3o judicial ou dissolu\xe7\xe3o de uni\xe3o est\xe1vel, proceder \xe0 partilha de bens situados no Brasil, ainda que o titular seja de nacionalidade estrangeira ou tenha domic\xedlio fora do territ\xf3rio nacional."],x.s)
C.cak=w(["compet\xeancia exclusiva: s\xf3 aquele juiz pode decidir, com exclus\xe3o de qualquer outro.","sucess\xe3o heredit\xe1ria: a transmiss\xe3o dos bens de quem morreu para os herdeiros.","invent\xe1rio e partilha: levantar os bens da heran\xe7a e dividir entre os herdeiros.","autor da heran\xe7a: a pessoa que morreu e deixou os bens."],x.s)
C.cLw=w(["A\xe7\xe3o sobre im\xf3vel no Brasil.","Conhecimento pelo juiz daqui.","Exclus\xe3o de qualquer outro."],x.s)
C.cW8=new A.a3(C.bJ,["Im\xf3vel aqui",C.cLw,"A terra manda no foro."],x.M)
C.cdX=w(["Testamento particular confirmado aqui.","Invent\xe1rio e partilha dos bens daqui.","Mesmo com autor estrangeiro."],x.s)
C.cVZ=new A.a3(C.bJ,["Heran\xe7a aqui",C.cdX,"Bens no Brasil, invent\xe1rio no Brasil."],x.M)
C.c_L=w(["Div\xf3rcio, separa\xe7\xe3o ou dissolu\xe7\xe3o.","Bens situados no Brasil.","Mesmo com titular de fora."],x.s)
C.cVT=new A.a3(C.bJ,["Partilha aqui",C.c_L,"A divis\xe3o dos bens daqui \xe9 daqui."],x.M)
C.cH7=w([C.cW8,C.cVZ,C.cVT],x.J)
C.cww=w(["exclus\xe3o de qualquer outra","im\xf3veis situados no Brasil","invent\xe1rio e partilha aqui"],x.s)
C.cH1=w(["Existe im\xf3vel, heran\xe7a ou partilha no Brasil","A mat\xe9ria \xe9 das exclusivas do art. 23","Nenhum juiz estrangeiro decide no lugar","A autoridade brasileira julga e partilha"],x.s)
C.bZk=w(["Mat\xe9ria","Regra"],x.s)
C.cGJ=w(["Im\xf3vel no Brasil","A\xe7\xe3o conhecida aqui"],x.s)
C.cOU=w(["Sucess\xe3o com bens aqui","Invent\xe1rio e partilha aqui"],x.s)
C.c4K=w(["Div\xf3rcio ou dissolu\xe7\xe3o","Partilha dos bens daqui aqui"],x.s)
C.c_J=w([C.cGJ,C.cOU,C.c4K],x.E)
C.cXO=new A.a3(C.bY,["Compet\xeancia exclusiva do art. 23",C.bZk,C.c_J],x.M)
C.cTw=new A.a3(C.fO,["Entenda o art. 23: compet\xeancia exclusiva, sem juiz estrangeiro","Im\xf3vel no Brasil, invent\xe1rio e partilha de bens aqui e partilha no fim do casamento ou da uni\xe3o: s\xf3 a autoridade judici\xe1ria brasileira.",C.cdB,C.cmN,y.o,C.cak,C.cH7,C.cww,C.cH1,C.cXO],x.M)
C.c5L=w(["pai morava no Canad\xe1","casa em Curitiba","invent\xe1rio s\xf3 no Brasil"],x.s)
C.cBR=w(["O pai morre morando no Canad\xe1","Ele deixa casa e bens no Brasil","O invent\xe1rio dos bens daqui abre aqui","A partilha entrega a casa aos irm\xe3os"],x.s)
C.aba=w(["Fato","Consequ\xeancia"],x.s)
C.cB8=w(["Pai domiciliado fora","N\xe3o tira a compet\xeancia brasileira"],x.s)
C.c_c=w(["Casa situada no Brasil","Invent\xe1rio e partilha aqui"],x.s)
C.cOr=w(["Juiz estrangeiro","Exclu\xeddo dessa partilha"],x.s)
C.c4z=w([C.cB8,C.c_c,C.cOr],x.E)
C.cXZ=new A.a3(C.bY,["No caso da Beatriz",C.aba,C.c4z],x.M)
C.cUx=new A.a3(C.eG,["Beatriz e o irm\xe3o Rafael perderam o pai, que morava no Canad\xe1 havia vinte anos, mas mantinha uma casa em Curitiba e uma conta com investimentos no Brasil. Um primo sugeriu fazer todo o invent\xe1rio no Canad\xe1, onde o pai morava. Beatriz procurou um advogado e soube que a casa e os bens situados no Brasil entram em invent\xe1rio e partilha perante a autoridade judici\xe1ria brasileira, com exclus\xe3o de qualquer outra, mesmo o pai tendo domic\xedlio fora do pa\xeds. O invent\xe1rio brasileiro levantou a casa de Curitiba, pagou as d\xedvidas e partilhou o restante entre Beatriz e Rafael, sem depender de decis\xe3o canadense sobre os bens daqui.","Beatriz faz o invent\xe1rio da casa de Curitiba",C.c5L,C.cBR,C.cXZ],x.M)
C.cs5=w(["Pergunta: juiz estrangeiro pode decidir sobre im\xf3vel situado no Brasil? Resposta: n\xe3o. \xc9 compet\xeancia exclusiva da autoridade judici\xe1ria brasileira.","Pergunta: autor da heran\xe7a morando fora leva o invent\xe1rio dos bens do Brasil para fora? Resposta: n\xe3o. Invent\xe1rio e partilha de bens situados aqui s\xe3o feitos aqui.","Pergunta: testamento particular de bens no Brasil \xe9 confirmado onde? Resposta: no Brasil, em mat\xe9ria de sucess\xe3o heredit\xe1ria do inciso II.","Pergunta: div\xf3rcio feito fora partilha os bens situados no Brasil? Resposta: a partilha dos bens daqui compete \xe0 autoridade brasileira, com exclus\xe3o de qualquer outra.","Pergunta: titular estrangeiro muda a partilha dos bens do Brasil? Resposta: n\xe3o. Ainda que estrangeiro ou domiciliado fora, a partilha dos bens daqui \xe9 brasileira."],x.s)
C.d_3=new A.a3(C.e_,["Im\xf3vel, heran\xe7a e partilha no Brasil: s\xf3 juiz brasileiro","Compete \xe0 autoridade judici\xe1ria brasileira, com exclus\xe3o de qualquer outra, julgar a\xe7\xf5es relativas a im\xf3veis no Brasil, invent\xe1rio e partilha de bens situados aqui e partilha de bens no Brasil em div\xf3rcio, separa\xe7\xe3o ou dissolu\xe7\xe3o de uni\xe3o est\xe1vel.","Exclus\xe3o de qualquer outra \xe9 a for\xe7a do art. 23: nessas mat\xe9rias, nenhum juiz estrangeiro decide no lugar do brasileiro. Im\xf3vel situado no Brasil \xe9 discutido aqui. Sucess\xe3o heredit\xe1ria com bens aqui tem confirma\xe7\xe3o de testamento particular, invent\xe1rio e partilha no Brasil, mesmo que o autor da heran\xe7a seja estrangeiro ou more fora. Div\xf3rcio, separa\xe7\xe3o judicial ou dissolu\xe7\xe3o de uni\xe3o est\xe1vel com bens no Brasil tamb\xe9m tem a partilha feita aqui, ainda que o titular seja estrangeiro ou domiciliado fora.",C.cTw,C.cUx,C.cs5,"metodo_leigo_cpc_lote_021_024_2026_12_20"],x.M)
C.GW={contexto:0,partes:1,passos:2,ramos:3,resumo:4,termos:5,titulo:6,destaques:7,fluxo:8,tabela:9}
C.cyD=w(["Art. 10. O juiz n\xe3o pode decidir, em grau algum de jurisdi\xe7\xe3o, com base em fundamento a respeito do qual n\xe3o se tenha dado \xe0s partes oportunidade de se manifestar, ainda que se trate de mat\xe9ria sobre a qual deva decidir de of\xedcio."],x.s)
C.cwt=w(["O problema que a regra evita: a pessoa prepara a defesa inteira sobre um assunto e perde por outro motivo, que nunca foi discutido no processo.","Fundamento \xe9 a raz\xe3o de decidir: pode ser um fato, uma prova, uma lei ou uma interpreta\xe7\xe3o que sustenta o resultado da decis\xe3o.","Se o fundamento \xe9 novo, abre a palavra: antes de decidir com base nele, o juiz intima as partes para se manifestarem sobre aquele ponto espec\xedfico.","Mesmo mat\xe9ria de of\xedcio entra na regra: ainda que o juiz possa conhecer da quest\xe3o sozinho, sem pedido, ele n\xe3o pode us\xe1-la de surpresa para decidir.","Vale em qualquer grau: primeiro grau, apela\xe7\xe3o, recurso especial e extraordin\xe1rio, nenhum julgador pode surpreender as partes com fundamento n\xe3o debatido.","Decis\xe3o de surpresa cai: quem perdeu por fundamento nunca discutido pode recorrer e pedir a anula\xe7\xe3o, para o debate acontecer antes da nova decis\xe3o."],x.s)
C.eH={itens:0,nota:1,titulo:2}
C.cOs=w(["Decidir por fundamento nunca debatido.","Surpreender quem preparou outra defesa."],x.s)
C.cWS=new A.a3(C.eH,[C.cOs,"Surpresa n\xe3o \xe9 fundamento v\xe1lido.","O que \xe9 proibido"],x.M)
C.cLd=w(["Mostra o ponto novo \xe0s partes.","Abre prazo para os dois lados falarem.","S\xf3 depois decide usando aquele fundamento."],x.s)
C.cX6=new A.a3(C.eH,[C.cLd,"Debate antes, decis\xe3o depois.","O que o juiz faz"],x.M)
C.cgH=w(["Em qualquer grau de jurisdi\xe7\xe3o.","Tamb\xe9m em mat\xe9ria que ele conhece de of\xedcio."],x.s)
C.cWO=new A.a3(C.eH,[C.cgH,"Nem tribunal, nem of\xedcio, escapam da regra.","Onde vale"],x.M)
C.c5d=w([C.cWS,C.cX6,C.cWO],x.J)
C.coX=w(["decis\xe3o de surpresa: decis\xe3o apoiada em fundamento que as partes nunca tiveram chance de discutir.","fundamento: a raz\xe3o que sustenta a decis\xe3o, seja fato, prova, lei ou interpreta\xe7\xe3o.","oportunidade de se manifestar: prazo e meio reais para falar sobre o ponto antes da decis\xe3o.","mat\xe9ria de of\xedcio: quest\xe3o que o juiz pode examinar por iniciativa pr\xf3pria, sem pedido das partes.","grau de jurisdi\xe7\xe3o: cada n\xedvel de julgamento, do juiz de primeiro grau aos tribunais superiores."],x.s)
C.cib=w(["nada de surpresa","fundamento novo abre a palavra","vale em qualquer grau"],x.s)
C.c2R=w(["O juiz enxerga um fundamento novo","Intima os dois lados sobre esse ponto","As partes se manifestam e provam","S\xf3 depois ele decide com esse fundamento"],x.s)
C.a94=w(["Ponto","Regra"],x.s)
C.c2I=w(["Fundamento nunca debatido","N\xe3o pode sustentar a decis\xe3o"],x.s)
C.cHR=w(["Mat\xe9ria de of\xedcio","Tamb\xe9m exige debate antes"],x.s)
C.c77=w(["Tribunal em recurso","Preso \xe0 mesma proibi\xe7\xe3o"],x.s)
C.caC=w([C.c2I,C.cHR,C.c77],x.E)
C.cYm=new A.a3(C.bY,["Surpresa proibida",C.a94,C.caC],x.M)
C.cUg=new A.a3(C.GW,[y.d,C.cyD,C.cwt,C.c5d,"Em grau algum de jurisdi\xe7\xe3o o juiz decide com base em fundamento sobre o qual as partes n\xe3o tiveram oportunidade de se manifestar, ainda que seja mat\xe9ria de of\xedcio.",C.coX,"Entenda o art. 10: fundamento novo, palavra aberta antes",C.cib,C.c2R,C.cYm],x.M)
C.can=w(["prescri\xe7\xe3o levantada pela ju\xedza","cobran\xe7as por escrito","parcela prescrita separada"],x.s)
C.c9C=w(["Roberto e S\xe9rgio discutem os R$ 54.000","A ju\xedza percebe poss\xedvel prescri\xe7\xe3o","Os dois se manifestam sobre o prazo","A senten\xe7a usa a prescri\xe7\xe3o s\xf3 na parcela velha"],x.s)
C.cmy=w(["Momento","O que aconteceu"],x.s)
C.c9M=w(["Discuss\xe3o inicial","Valores, contrato e recibos"],x.s)
C.cfI=w(["Ponto novo da ju\xedza","Prescri\xe7\xe3o aberta ao debate"],x.s)
C.c4O=w(["Senten\xe7a","Decis\xe3o sem surpresa para ningu\xe9m"],x.s)
C.cNa=w([C.c9M,C.cfI,C.c4O],x.E)
C.cXS=new A.a3(C.bY,["No sal\xe3o do Roberto",C.cmy,C.cNa],x.M)
C.cUC=new A.a3(C.eG,["Roberto alugou um sal\xe3o comercial para o inquilino S\xe9rgio e, depois de anos de alugu\xe9is atrasados, entrou com a a\xe7\xe3o cobrando R$ 54.000. Os dois lados discutiram o processo inteiro em torno dos valores: Roberto juntou o contrato e as planilhas, S\xe9rgio apresentou recibos e alegou que parte j\xe1 tinha sido paga em dinheiro. Ao estudar o caso para sentenciar, a ju\xedza percebeu um ponto que ningu\xe9m tinha levantado: parte da d\xedvida era muito antiga e podia estar prescrita, ou seja, velha demais para ser cobrada. Em vez de negar metade do pedido de surpresa na senten\xe7a, ela intimou Roberto e S\xe9rgio para se manifestarem sobre a prescri\xe7\xe3o. Roberto mostrou que tinha cobrado por escrito v\xe1rias vezes, interrompendo o prazo, e S\xe9rgio respondeu com os seus argumentos. S\xf3 depois desse debate a ju\xedza sentenciou, usando a prescri\xe7\xe3o apenas sobre a parcela que de fato estava prescrita. Se o caso subir em apela\xe7\xe3o e o tribunal enxergar outro fundamento novo, ter\xe1 de abrir a palavra aos dois do mesmo jeito, porque a proibi\xe7\xe3o da surpresa vale em qualquer grau.","Roberto responde sobre a prescri\xe7\xe3o antes da senten\xe7a",C.can,C.c9C,C.cXS],x.M)
C.c1F=w(["Pergunta: se a mat\xe9ria \xe9 de ordem p\xfablica e o juiz pode conhec\xea-la de of\xedcio, ele pode decidir com base nela sem ouvir as partes? Resposta: n\xe3o. A regra alcan\xe7a expressamente a mat\xe9ria sobre a qual o juiz deva decidir de of\xedcio. Conhecer sozinho pode, surpreender n\xe3o.","Pergunta: a proibi\xe7\xe3o vale s\xf3 para o juiz de primeiro grau? Resposta: n\xe3o. Vale em grau algum de jurisdi\xe7\xe3o, incluindo tribunal de apela\xe7\xe3o e tribunais superiores.","Pergunta: basta a parte ter falado genericamente no processo para qualquer fundamento estar liberado? Resposta: n\xe3o. A oportunidade precisa ser sobre aquele fundamento espec\xedfico que vai sustentar a decis\xe3o.","Pergunta: o juiz pode usar fundamento novo se ele beneficiar a parte que n\xe3o foi ouvida? Resposta: a regra manda dar oportunidade de manifesta\xe7\xe3o \xe0s partes sobre o fundamento antes da decis\xe3o, sem transformar a surpresa em caminho normal de julgamento.","Pergunta: decis\xe3o de surpresa \xe9 s\xf3 um defeito pequeno, sem consequ\xeancia? Resposta: n\xe3o. Ela fere o contradit\xf3rio e pode ser anulada, para as partes debaterem o fundamento antes de nova decis\xe3o."],x.s)
C.d_4=new A.a3(C.e_,["Nada de decis\xe3o de surpresa","O juiz n\xe3o pode decidir usando um fundamento que nenhuma das partes teve chance de discutir. Se ele enxerga um ponto novo no caso, precisa abrir a palavra aos dois lados antes de decidir com base nele.","Vale para qualquer fundamento, inclusive aqueles que o juiz poderia levantar sozinho, sem pedido de ningu\xe9m, como prescri\xe7\xe3o ou falta de uma condi\xe7\xe3o da a\xe7\xe3o. Vale tamb\xe9m em qualquer inst\xe2ncia: juiz de primeiro grau, tribunal e tribunais superiores est\xe3o presos \xe0 mesma proibi\xe7\xe3o. Quem foi pego de surpresa por um fundamento nunca debatido pode pedir a anula\xe7\xe3o da decis\xe3o.",C.cUg,C.cUC,C.c1F,"metodo_leigo_cpc_lote_009_012_2026_12_20"],x.M)
C.cdd=w(["Postular \xe9 pedir ao juiz: entrar com a a\xe7\xe3o, recorrer ou pedir uma provid\xeancia no processo.","Interesse \xe9 precisar do processo: a decis\xe3o tem de ser necess\xe1ria e \xfatil para proteger o direito.","Legitimidade \xe9 ser a pessoa certa: quem pede \xe9 o titular do direito ou quem a lei autoriza, e contra quem deve responder.","Os dois juntos: interesse sem legitimidade n\xe3o basta, e legitimidade sem interesse tamb\xe9m n\xe3o.","Curiosidade n\xe3o \xe9 interesse: querer saber da briga alheia ou fiscalizar por conta pr\xf3pria n\xe3o abre processo.","Sem um dos dois, o processo pode acabar sem m\xe9rito: o juiz reconhece a falta e extingue, sem dizer quem tinha raz\xe3o no fundo."],x.s)
C.ceS=w(["Art. 17. Para postular em ju\xedzo \xe9 necess\xe1rio ter interesse e legitimidade."],x.s)
C.cEk=w(["postular em ju\xedzo: pedir ao Poder Judici\xe1rio, como autor, r\xe9u que se defende ou recorrente.","interesse processual: a necessidade e a utilidade da decis\xe3o para proteger o direito.","legitimidade: ser a pessoa certa da rela\xe7\xe3o, titular do direito ou autorizado pela lei.","m\xe9rito: o fundo da briga, quem tem raz\xe3o sobre o direito discutido."],x.s)
C.ciF=w(["Necessidade da decis\xe3o.","Utilidade do pedido.","Direito travado ou amea\xe7ado."],x.s)
C.cWu=new A.a3(C.bJ,["Interesse",C.ciF,"Processo precisa servir para alguma coisa."],x.M)
C.cHa=w(["Pessoa certa para pedir.","Contra a pessoa certa.","Titular ou autorizado pela lei."],x.s)
C.cWG=new A.a3(C.bJ,["Legitimidade",C.cHa,"N\xe3o \xe9 qualquer um que entra."],x.M)
C.cqM=w(["Curiosidade n\xe3o abre processo.","Briga alheia fica com o dono.","Extin\xe7\xe3o sem julgar o m\xe9rito."],x.s)
C.cW4=new A.a3(C.bJ,["Sem um dos dois",C.cqM,"A porta fecha na entrada."],x.M)
C.clN=w([C.cWu,C.cWG,C.cW4],x.J)
C.cD6=w(["interesse real","pessoa certa","os dois juntos"],x.s)
C.ch9=w(["Surge um direito travado ou amea\xe7ado","A pessoa certa percebe a necessidade","Ela postula em ju\xedzo com interesse","O juiz examina o m\xe9rito da briga"],x.s)
C.cKb=w(["Requisito","Pergunta que responde"],x.s)
C.c8t=w(["Interesse","Preciso mesmo do juiz para resolver?"],x.s)
C.c07=w(["Legitimidade","Sou a pessoa certa para pedir?"],x.s)
C.czq=w(["Faltando um","Processo pode acabar sem m\xe9rito"],x.s)
C.cdn=w([C.c8t,C.c07,C.czq],x.E)
C.cY2=new A.a3(C.bY,["Interesse e legitimidade",C.cKb,C.cdn],x.M)
C.cTs=new A.a3(C.fO,["Entenda o art. 17: interesse e legitimidade, os dois juntos","Para postular em ju\xedzo \xe9 necess\xe1rio ter interesse e legitimidade.",C.cdd,C.ceS,y.p,C.cEk,C.clN,C.cD6,C.ch9,C.cY2],x.M)
C.chK=w(["carro amassado na feira","preju\xedzo de R$ 4.700","vizinho sem legitimidade"],x.s)
C.clj=w(["O motorista bate no carro de Renata e foge","Ele se recusa a pagar o conserto","Renata, dona do carro, entra com a a\xe7\xe3o","O juiz condena o motorista a pagar"],x.s)
C.c3w=w(["Pessoa","Situa\xe7\xe3o"],x.s)
C.bZW=w(["Renata","Interesse e legitimidade, pode postular"],x.s)
C.cPK=w(["Vizinho indignado","Sem legitimidade, n\xe3o pode"],x.s)
C.cAS=w(["Motorista que bateu","R\xe9u certo da cobran\xe7a"],x.s)
C.cwN=w([C.bZW,C.cPK,C.cAS],x.E)
C.cY7=new A.a3(C.bY,["No caso da Renata",C.c3w,C.cwN],x.M)
C.cUy=new A.a3(C.eG,["Renata estacionou o carro na rua da feira e, ao voltar, encontrou a lateral amassada e um bilhete do motorista que bateu e fugiu, com a placa anotada por um feirante. O conserto ficou em R$ 4.700 e o motorista se recusou a pagar, dizendo que a culpa era do tr\xe2nsito. Renata entrou com a a\xe7\xe3o cobrando o conserto: ela tem interesse, porque sem a decis\xe3o do juiz o preju\xedzo fica no bolso dela, e tem legitimidade, porque o carro amassado \xe9 dela e quem bateu \xe9 o r\xe9u certo. O vizinho de Renata, que achou o caso um absurdo e queria processar o motorista por conta pr\xf3pria, n\xe3o poderia: o dano n\xe3o \xe9 dele, falta legitimidade, por maior que seja a indigna\xe7\xe3o. O juiz julgou o pedido de Renata e condenou o motorista a pagar o conserto, exatamente porque quem postulou tinha interesse e legitimidade, como o art. 17 exige.","Renata cobra o conserto do carro amassado",C.chK,C.clj,C.cY7],x.M)
C.ccH=w(["Pergunta: basta ter interesse para postular em ju\xedzo? Resposta: n\xe3o. O art. 17 exige interesse e legitimidade, os dois juntos.","Pergunta: posso processar quem prejudicou meu vizinho porque achei injusto? Resposta: n\xe3o. Sem ser o titular do direito ou autorizado pela lei, falta legitimidade.","Pergunta: interesse \xe9 s\xf3 vontade de entrar com processo? Resposta: n\xe3o. \xc9 necessidade e utilidade da decis\xe3o para proteger o direito.","Pergunta: faltando legitimidade, o juiz julga o m\xe9rito mesmo assim? Resposta: n\xe3o. O processo pode ser extinto sem resolu\xe7\xe3o do m\xe9rito.","Pergunta: legitimidade vale s\xf3 para o autor? Resposta: n\xe3o. O r\xe9u tamb\xe9m precisa ser a pessoa certa para responder pela rela\xe7\xe3o discutida."],x.s)
C.d_5=new A.a3(C.e_,["Para entrar no processo, precisa ser o seu caso","Para postular em ju\xedzo \xe9 necess\xe1rio ter interesse e legitimidade: a pessoa precisa de um motivo real para o processo e ser a pessoa certa para pedir aquele direito.","Interesse \xe9 a necessidade e a utilidade do processo: sem a decis\xe3o do juiz, o direito fica travado ou amea\xe7ado, e a decis\xe3o pedida precisa servir para resolver. Legitimidade \xe9 ser o dono da rela\xe7\xe3o discutida: quem sofreu o dano cobra, quem deve responde. Curiosidade, vontade de ajudar sem autoriza\xe7\xe3o ou briga dos outros n\xe3o abrem a porta do processo. Faltando interesse ou legitimidade, o juiz pode extinguir o processo sem julgar o m\xe9rito, porque a a\xe7\xe3o nasceu com a pessoa errada ou sem necessidade.",C.cTs,C.cUy,C.ccH,"metodo_leigo_cpc_lote_017_020_2026_12_20"],x.M)
C.cwH=w(["Tratado como base: a coopera\xe7\xe3o segue o tratado internacional de que o Brasil faz parte.","Devido processo no Estado requerente: o pedido precisa respeitar as garantias de quem pede e de quem \xe9 atingido.","Igualdade de tratamento: nacionais e estrangeiros, residentes ou n\xe3o, acessam a justi\xe7a em igualdade, com assist\xeancia aos necessitados.","Publicidade com sigilo protegido: o processo \xe9 p\xfablico, salvo sigilo previsto na lei brasileira ou na do Estado requerente.","Autoridade central e informa\xe7\xf5es: existe canal oficial para receber e transmitir pedidos, inclusive com transmiss\xe3o espont\xe2nea de informa\xe7\xf5es.","Sem tratado, reciprocidade diplom\xe1tica: a coopera\xe7\xe3o pode se apoiar em reciprocidade, sem exigi-la para homologar senten\xe7a estrangeira e sem ferir normas fundamentais brasileiras."],x.s)
C.cvK=w(["Art. 26. A coopera\xe7\xe3o jur\xeddica internacional ser\xe1 regida por tratado de que o Brasil faz parte e observar\xe1:","I - o respeito \xe0s garantias do devido processo legal no Estado requerente;","II - a igualdade de tratamento entre nacionais e estrangeiros, residentes ou n\xe3o no Brasil, em rela\xe7\xe3o ao acesso \xe0 justi\xe7a e \xe0 tramita\xe7\xe3o dos processos, assegurando-se assist\xeancia judici\xe1ria aos necessitados;","III - a publicidade processual, exceto nas hip\xf3teses de sigilo previstas na legisla\xe7\xe3o brasileira ou na do Estado requerente;","IV - a exist\xeancia de autoridade central para recep\xe7\xe3o e transmiss\xe3o dos pedidos de coopera\xe7\xe3o;","V - a espontaneidade na transmiss\xe3o de informa\xe7\xf5es a autoridades estrangeiras.","\xa7 1\xba Na aus\xeancia de tratado, a coopera\xe7\xe3o jur\xeddica internacional poder\xe1 realizar-se com base em reciprocidade, manifestada por via diplom\xe1tica.","\xa7 2\xba N\xe3o se exigir\xe1 a reciprocidade referida no \xa7 1\xba para homologa\xe7\xe3o de senten\xe7a estrangeira.","\xa7 3\xba Na coopera\xe7\xe3o jur\xeddica internacional n\xe3o ser\xe1 admitida a pr\xe1tica de atos que contrariem ou que produzam resultados incompat\xedveis com as normas fundamentais que regem o Estado brasileiro.","\xa7 4\xba O Minist\xe9rio da Justi\xe7a exercer\xe1 as fun\xe7\xf5es de autoridade central na aus\xeancia de designa\xe7\xe3o espec\xedfica."],x.s)
C.c90=w(["Estado requerente: o pa\xeds que pede a coopera\xe7\xe3o.","autoridade central: o \xf3rg\xe3o oficial que recebe e transmite os pedidos entre pa\xedses.","reciprocidade: cooperar porque o outro pa\xeds tamb\xe9m coopera em situa\xe7\xe3o parecida.","homologa\xe7\xe3o: reconhecimento de senten\xe7a estrangeira para produzir efeitos no Brasil."],x.s)
C.c4h=w(["Devido processo legal.","Igualdade de tratamento.","Assist\xeancia aos necessitados."],x.s)
C.cW2=new A.a3(C.bJ,["As garantias",C.c4h,"Cooperar n\xe3o atropela direitos."],x.M)
C.cmi=w(["Autoridade central recebe.","Autoridade central transmite.","Informa\xe7\xf5es podem ir espontaneamente."],x.s)
C.cWj=new A.a3(C.bJ,["O canal",C.cmi,"Pedido tem caminho oficial."],x.M)
C.cPn=w(["Sem tratado, reciprocidade diplom\xe1tica.","Homologa\xe7\xe3o dispensa reciprocidade.","Normas fundamentais brasileiras travam o ato."],x.s)
C.cWf=new A.a3(C.bJ,["Os limites",C.cPn,"A ponte tem regras e fronteira."],x.M)
C.cGE=w([C.cW2,C.cWj,C.cWf],x.J)
C.cJv=w(["tratado rege a coopera\xe7\xe3o","igualdade de tratamento","autoridade central"],x.s)
C.c_Y=w(["Um pa\xeds precisa de ajuda jur\xeddica do Brasil","O tratado ou a reciprocidade abre o caminho","A autoridade central recebe e transmite o pedido","O ato acontece com garantias e limites"],x.s)
C.cNV=w(["Base","Como funciona"],x.s)
C.chu=w(["Com tratado","O tratado de que o Brasil faz parte rege"],x.s)
C.cIW=w(["Sem tratado","Reciprocidade por via diplom\xe1tica"],x.s)
C.cP7=w(["Sem autoridade designada","Minist\xe9rio da Justi\xe7a exerce a fun\xe7\xe3o"],x.s)
C.cjf=w([C.chu,C.cIW,C.cP7],x.E)
C.cXy=new A.a3(C.bY,["As bases do art. 26",C.cNV,C.cjf],x.M)
C.cTt=new A.a3(C.fO,["Entenda o art. 26: as regras da ponte jur\xeddica entre pa\xedses","Tratado manda na coopera\xe7\xe3o, com garantias do devido processo, igualdade, publicidade, autoridade central e limite nas normas fundamentais brasileiras.",C.cwH,C.cvK,y.k,C.c90,C.cGE,C.cJv,C.c_Y,C.cXy],x.M)
C.c7D=w(["testemunha mora no Brasil","pedido pela autoridade central","assist\xeancia judici\xe1ria garantida"],x.s)
C.cic=w(["O processo estrangeiro precisa de testemunha aqui","O pedido chega pela autoridade central","Paulo recebe assist\xeancia e igualdade","A testemunha \xe9 ouvida com garantias"],x.s)
C.cxm=w(["Garantia","Onde aparece"],x.s)
C.c8v=w(["Autoridade central","Recebe e transmite o pedido"],x.s)
C.cd_=w(["Igualdade","Brasileiro e estrangeiro no mesmo acesso"],x.s)
C.cLX=w(["Assist\xeancia judici\xe1ria","Paulo necessitado n\xe3o fica sem defesa"],x.s)
C.c_V=w([C.c8v,C.cd_,C.cLX],x.E)
C.cXT=new A.a3(C.bY,["No caso do Paulo",C.cxm,C.c_V],x.M)
C.cUv=new A.a3(C.eG,["Paulo \xe9 brasileiro e responde a um processo no exterior em que uma testemunha importante mora no Brasil. A autoridade estrangeira enviou pedido de coopera\xe7\xe3o para ouvir essa testemunha, e o pedido chegou pela autoridade central brasileira. Paulo, que n\xe3o tinha dinheiro para advogado no Brasil, recebeu assist\xeancia judici\xe1ria e foi tratado em igualdade com um estrangeiro na mesma situa\xe7\xe3o. A audi\xeancia respeitou o devido processo e a publicidade cab\xedvel, sem expor dado protegido por sigilo. A coopera\xe7\xe3o andou pelo canal oficial, exatamente como o art. 26 organiza a ponte entre os pa\xedses.","Paulo recebe assist\xeancia na coopera\xe7\xe3o",C.c7D,C.cic,C.cXT],x.M)
C.ckm=w(["Pergunta: coopera\xe7\xe3o internacional s\xf3 existe com tratado? Resposta: n\xe3o. Sem tratado, pode se basear em reciprocidade manifestada por via diplom\xe1tica.","Pergunta: homologa\xe7\xe3o de senten\xe7a estrangeira exige reciprocidade? Resposta: n\xe3o. O par\xe1grafo 2\xba dispensa essa exig\xeancia.","Pergunta: estrangeiro n\xe3o residente pode ser tratado pior no acesso \xe0 justi\xe7a? Resposta: n\xe3o. O artigo manda igualdade entre nacionais e estrangeiros, residentes ou n\xe3o.","Pergunta: publicidade da coopera\xe7\xe3o \xe9 absoluta? Resposta: n\xe3o. H\xe1 exce\xe7\xe3o para sigilo previsto na lei brasileira ou na do Estado requerente.","Pergunta: quem \xe9 a autoridade central se ningu\xe9m foi designado? Resposta: o Minist\xe9rio da Justi\xe7a exerce as fun\xe7\xf5es na aus\xeancia de designa\xe7\xe3o espec\xedfica."],x.s)
C.d_6=new A.a3(C.e_,["Coopera\xe7\xe3o entre pa\xedses com tratado, igualdade e autoridade central","A coopera\xe7\xe3o jur\xeddica internacional \xe9 regida por tratado de que o Brasil faz parte e observa devido processo legal, igualdade de tratamento, publicidade, autoridade central e transmiss\xe3o espont\xe2nea de informa\xe7\xf5es.","Sem tratado, a coopera\xe7\xe3o pode acontecer com base em reciprocidade manifestada por via diplom\xe1tica, mas reciprocidade n\xe3o \xe9 exigida para homologa\xe7\xe3o de senten\xe7a estrangeira. Nenhum ato pode contrariar ou produzir resultado incompat\xedvel com as normas fundamentais do Estado brasileiro. Se n\xe3o houver designa\xe7\xe3o espec\xedfica, o Minist\xe9rio da Justi\xe7a exerce as fun\xe7\xf5es de autoridade central, que recebe e transmite os pedidos.",C.cTt,C.cUv,C.ckm,"metodo_leigo_cpc_lote_025_028_2026_12_20"],x.M)
C.cQ5=w(["Regra: direito alheio em nome pr\xf3prio, n\xe3o. Quem pleiteia \xe9 o dono do direito.","Exce\xe7\xe3o autorizada: quando o ordenamento jur\xeddico permite, outra pessoa defende o direito em nome pr\xf3prio.","Isso \xe9 substitui\xe7\xe3o processual: o substituto entra como parte, mas o direito defendido \xe9 do substitu\xeddo.","Exemplos cl\xe1ssicos: sindicato pela categoria e associa\xe7\xe3o pelos associados, nos casos que a lei prev\xea.","O substitu\xeddo pode entrar junto: como assistente litisconsorcial, acompanhando a defesa do direito dele.","Boa inten\xe7\xe3o n\xe3o autoriza: amizade, parentesco ou indigna\xe7\xe3o, sem previs\xe3o no ordenamento, n\xe3o bastam."],x.s)
C.czx=w(["Art. 18. Ningu\xe9m poder\xe1 pleitear direito alheio em nome pr\xf3prio, salvo quando autorizado pelo ordenamento jur\xeddico.","Par\xe1grafo \xfanico. Havendo substitui\xe7\xe3o processual, o substitu\xeddo poder\xe1 intervir como assistente litisconsorcial."],x.s)
C.bZa=w(["direito alheio: o direito que pertence a outra pessoa.","substitui\xe7\xe3o processual: defender em nome pr\xf3prio, com autoriza\xe7\xe3o da lei, o direito de outra pessoa.","substitu\xeddo: o dono do direito defendido pelo substituto.","assistente litisconsorcial: o substitu\xeddo que entra no processo ao lado do substituto para ajudar na defesa."],x.s)
C.cin=w(["Direito alheio, dono pleiteia.","Em nome pr\xf3prio, s\xf3 o titular.","Boa inten\xe7\xe3o n\xe3o autoriza."],x.s)
C.cW0=new A.a3(C.bJ,["Regra",C.cin,"O dono decide pelo direito dele."],x.M)
C.cDI=w(["Autoriza\xe7\xe3o do ordenamento jur\xeddico.","Substitui\xe7\xe3o processual.","Sindicato e associa\xe7\xe3o nos casos da lei."],x.s)
C.cWs=new A.a3(C.bJ,["Exce\xe7\xe3o",C.cDI,"Exce\xe7\xe3o escrita na lei."],x.M)
C.bZL=w(["Direito continua sendo dele.","Pode intervir no processo.","Entra como assistente litisconsorcial."],x.s)
C.cWB=new A.a3(C.bJ,["Substitu\xeddo",C.bZL,"Ele acompanha a pr\xf3pria defesa."],x.M)
C.cv2=w([C.cW0,C.cWs,C.cWB],x.J)
C.cPd=w(["direito alheio n\xe3o","exce\xe7\xe3o com autoriza\xe7\xe3o","substitu\xeddo pode entrar"],x.s)
C.cfQ=w(["O direito pertence a outra pessoa","A lei autoriza algu\xe9m a defend\xea-lo","O substituto pleiteia em nome pr\xf3prio","O substitu\xeddo pode entrar como assistente"],x.s)
C.ccx=w(["Situa\xe7\xe3o","Pode pleitear?"],x.s)
C.c3t=w(["Amigo indignado, sem lei","N\xe3o, direito alheio"],x.s)
C.cjo=w(["Sindicato pela categoria","Sim, substitui\xe7\xe3o autorizada"],x.s)
C.c1U=w(["Trabalhador substitu\xeddo","Pode entrar como assistente"],x.s)
C.clH=w([C.c3t,C.cjo,C.c1U],x.E)
C.cYk=new A.a3(C.bY,["Regra e exce\xe7\xe3o",C.ccx,C.clH],x.M)
C.cTr=new A.a3(C.fO,["Entenda o art. 18: direito alheio s\xf3 com autoriza\xe7\xe3o","Ningu\xe9m poder\xe1 pleitear direito alheio em nome pr\xf3prio, salvo quando autorizado pelo ordenamento jur\xeddico. Havendo substitui\xe7\xe3o processual, o substitu\xeddo poder\xe1 intervir como assistente litisconsorcial.",C.cQ5,C.czx,y.p,C.bZa,C.cv2,C.cPd,C.cfQ,C.cYk],x.M)
C.cfh=w(["horas extras cortadas","sindicato autorizado pela lei","Jorge entra como assistente"],x.s)
C.c9f=w(["A f\xe1brica corta as horas extras da categoria","Os trabalhadores t\xeam medo de processar sozinhos","O sindicato pleiteia em nome pr\xf3prio","Jorge interv\xe9m como assistente litisconsorcial"],x.s)
C.c8b=w(["Quem","Papel no processo"],x.s)
C.c1Q=w(["Sindicato","Substituto, pleiteia em nome pr\xf3prio"],x.s)
C.cN0=w(["Jorge e colegas","Substitu\xeddos, donos do direito"],x.s)
C.cqa=w(["Colega sem autoriza\xe7\xe3o","N\xe3o pode pleitear direito alheio"],x.s)
C.cHt=w([C.c1Q,C.cN0,C.cqa],x.E)
C.cXI=new A.a3(C.bY,["No caso do Jorge",C.c8b,C.cHt],x.M)
C.cUB=new A.a3(C.eG,["A f\xe1brica onde Jorge trabalha cortou as horas extras de toda a categoria sem pagar o que j\xe1 tinha sido trabalhado, e muitos colegas tinham medo de processar sozinhos e perder o emprego. O sindicato da categoria entrou com a a\xe7\xe3o em nome pr\xf3prio cobrando as horas extras de todos os trabalhadores, porque a Constitui\xe7\xe3o e a lei autorizam o sindicato a defender os direitos da categoria: \xe9 substitui\xe7\xe3o processual, o direito \xe9 dos trabalhadores, mas quem pleiteia \xe9 o sindicato. Jorge, um dos substitu\xeddos, pediu para intervir no processo como assistente litisconsorcial, juntando os cart\xf5es de ponto dele e acompanhando as audi\xeancias ao lado do sindicato. Quando um colega de outra f\xe1brica, sem autoriza\xe7\xe3o nenhuma, tentou cobrar em nome pr\xf3prio o direito dos vizinhos de bairro, o juiz n\xe3o aceitou: direito alheio em nome pr\xf3prio s\xf3 com autoriza\xe7\xe3o do ordenamento jur\xeddico, como o art. 18 estabelece.","O sindicato cobra as horas extras da categoria",C.cfh,C.c9f,C.cXI],x.M)
C.cPD=w(["Pergunta: posso pleitear o direito do meu amigo em nome pr\xf3prio porque ele autorizou de boca? Resposta: n\xe3o. A autoriza\xe7\xe3o precisa vir do ordenamento jur\xeddico, n\xe3o da amizade.","Pergunta: na substitui\xe7\xe3o processual, o direito passa a ser do substituto? Resposta: n\xe3o. O direito continua do substitu\xeddo, o substituto s\xf3 defende em nome pr\xf3prio.","Pergunta: o substitu\xeddo fica de fora do processo? Resposta: n\xe3o precisa. Ele pode intervir como assistente litisconsorcial.","Pergunta: sindicato defendendo a categoria \xe9 exemplo de substitui\xe7\xe3o processual? Resposta: sim, \xe9 um dos exemplos cl\xe1ssicos autorizados pelo ordenamento.","Pergunta: assistente litisconsorcial \xe9 o mesmo que testemunha? Resposta: n\xe3o. Ele \xe9 parte ao lado do substituto, defendendo o pr\xf3prio direito, n\xe3o s\xf3 contando o que viu."],x.s)
C.d_7=new A.a3(C.e_,["Direito dos outros, s\xf3 com autoriza\xe7\xe3o da lei","Ningu\xe9m pode pleitear direito alheio em nome pr\xf3prio, salvo quando autorizado pelo ordenamento jur\xeddico. Havendo substitui\xe7\xe3o processual, o substitu\xeddo pode intervir como assistente litisconsorcial.","A regra protege o dono do direito: s\xf3 ele decide se processa, quando e como. A exce\xe7\xe3o \xe9 a substitui\xe7\xe3o processual, quando a lei autoriza algu\xe9m a defender em nome pr\xf3prio o direito de outra pessoa, como o sindicato defendendo a categoria e a associa\xe7\xe3o defendendo os associados nos casos previstos. Quem substitui \xe9 parte no processo, mas o direito continua sendo do substitu\xeddo, que pode entrar ao lado dele como assistente litisconsorcial para acompanhar e ajudar na defesa do pr\xf3prio direito. Autoriza\xe7\xe3o de boca, amizade ou boa inten\xe7\xe3o n\xe3o substituem a autoriza\xe7\xe3o do ordenamento jur\xeddico.",C.cTr,C.cUB,C.cPD,"metodo_leigo_cpc_lote_017_020_2026_12_20"],x.M)
C.c3r=w(["Tr\xeas territ\xf3rios: processos eleitorais, trabalhistas e administrativos podem receber a ajuda do CPC.","Na aus\xeancia de norma: o CPC s\xf3 entra onde a lei pr\xf3pria n\xe3o regulou aquele ponto. Sil\xeancio da lei especial \xe9 a porta de entrada.","Supletiva completa: falta a regra do ponto, o CPC empresta a dele para o processo andar.","Subsidi\xe1ria ajuda: a regra pr\xf3pria existe, mas n\xe3o resolve sozinha, e o CPC ajuda a interpretar e aplicar.","N\xe3o atropela a lei especial: onde a CLT, a lei eleitoral ou a lei administrativa t\xeam regra pr\xf3pria, \xe9 ela que manda.","Reserva, n\xe3o substituto: o CPC \xe9 o plano B do sistema, para nenhum processo ficar sem caminho por falta de regra."],x.s)
C.c9d=w(["Art. 15. Na aus\xeancia de normas que regulem processos eleitorais, trabalhistas ou administrativos, as disposi\xe7\xf5es deste C\xf3digo lhes ser\xe3o aplicadas supletiva e subsidiariamente."],x.s)
C.czv=w(["aplica\xe7\xe3o supletiva: completar o que falta na lei pr\xf3pria com a regra do CPC.","aplica\xe7\xe3o subsidi\xe1ria: usar o CPC para ajudar a interpretar e aplicar a regra especial existente.","processo administrativo: o procedimento dentro da Administra\xe7\xe3o P\xfablica, como um recurso contra multa ou benef\xedcio negado.","lei especial: a norma pr\xf3pria daquele processo, como a CLT no trabalhista e o C\xf3digo Eleitoral no eleitoral."],x.s)
C.cdH=w(["Processo eleitoral sem regra do ponto.","Processo trabalhista com buraco na CLT.","Processo administrativo sem forma prevista."],x.s)
C.cW_=new A.a3(C.bJ,["Onde entra",C.cdH,"S\xf3 na aus\xeancia de norma pr\xf3pria."],x.M)
C.ciO=w(["Supletiva, completando o que falta.","Subsidi\xe1ria, ajudando a interpretar.","Sem atropelar a lei especial."],x.s)
C.cVV=new A.a3(C.bJ,["Como entra",C.ciO,"Reserva que completa, n\xe3o substitui."],x.M)
C.c2q=w(["Regra pr\xf3pria existente continua mandando.","CPC n\xe3o muda prazo da CLT por vontade.","Compatibilidade com o processo especial."],x.s)
C.cVU=new A.a3(C.bJ,["Limite",C.c2q,"Ajuda s\xf3 onde cabe."],x.M)
C.ciL=w([C.cW_,C.cVV,C.cVU],x.J)
C.cli=w(["na aus\xeancia de regra","supletiva e subsidi\xe1ria","n\xe3o atropela a lei especial"],x.s)
C.cck=w(["O processo especial silencia num ponto","N\xe3o h\xe1 norma pr\xf3pria para aquilo","O CPC empresta a regra dele","O processo anda sem atropelar a lei especial"],x.s)
C.c4g=w(["Jeito","O que faz"],x.s)
C.c9T=w(["Supletiva","Completa a regra que falta"],x.s)
C.cwU=w(["Subsidi\xe1ria","Ajuda a interpretar a que existe"],x.s)
C.cNS=w(["Lei especial com regra","\xc9 ela que vale, CPC n\xe3o entra"],x.s)
C.ckI=w([C.c9T,C.cwU,C.cNS],x.E)
C.cXD=new A.a3(C.bY,["Supletiva e subsidi\xe1ria",C.c4g,C.ckI],x.M)
C.cTx=new A.a3(C.fO,["Entenda o art. 15: o CPC como reserva dos outros processos","Na aus\xeancia de normas que regulem processos eleitorais, trabalhistas ou administrativos, o CPC se aplica supletiva e subsidiariamente.",C.c3r,C.c9d,y.g,C.czv,C.ciL,C.cli,C.cck,C.cXD],x.M)
C.cvP=w(["multa da prefeitura","lei municipal sem intima\xe7\xe3o","CPC completando o buraco"],x.s)
C.cev=w(["S\xf4nia recorre da multa no processo administrativo","A lei municipal n\xe3o regula a intima\xe7\xe3o","A servidora aplica a intima\xe7\xe3o do CPC supletivamente","S\xf4nia se defende a tempo e a multa cai"],x.s)
C.aeQ=w(["Ponto","Regra aplicada"],x.s)
C.crF=w(["Prazo do recurso","Lei municipal, regra pr\xf3pria"],x.s)
C.ca0=w(["Forma da intima\xe7\xe3o","CPC, de forma supletiva"],x.s)
C.cE7=w(["Resultado","Defesa a tempo, multa anulada"],x.s)
C.ceN=w([C.crF,C.ca0,C.cE7],x.E)
C.cXX=new A.a3(C.bY,["No caso da S\xf4nia",C.aeQ,C.ceN],x.M)
C.cUn=new A.a3(C.eG,["S\xf4nia recebeu uma multa da prefeitura por uma placa na fachada da sua papelaria e entrou com recurso no processo administrativo municipal. A lei do munic\xedpio regulava o recurso e o prazo, mas n\xe3o dizia nada sobre como ela seria intimada da decis\xe3o nem sobre o que acontecia se a intima\xe7\xe3o fosse feita para endere\xe7o errado. A servidora que cuidava do caso aplicou, nesse buraco, as regras de intima\xe7\xe3o do CPC, de forma supletiva: intima\xe7\xe3o no endere\xe7o certo, com prazo contado do jeito do C\xf3digo. S\xf4nia foi intimada corretamente, apresentou a defesa a tempo e a multa caiu porque a placa estava regular. O prazo do recurso continuou sendo o da lei municipal, porque ali havia regra pr\xf3pria. O CPC s\xf3 emprestou a regra onde a lei do processo administrativo silenciava, como o art. 15 permite.","S\xf4nia, a multa da placa e a regra emprestada",C.cvP,C.cev,C.cXX],x.M)
C.coo=w(["Pergunta: o CPC substitui a CLT no processo trabalhista? Resposta: n\xe3o. Ele s\xf3 entra na aus\xeancia de norma trabalhista, de forma supletiva e subsidi\xe1ria.","Pergunta: supletiva e subsidi\xe1ria s\xe3o a mesma coisa? Resposta: n\xe3o. Supletiva completa a regra que falta, subsidi\xe1ria ajuda a interpretar a que existe.","Pergunta: onde a lei eleitoral tem regra pr\xf3pria, o CPC pode trocar por outra? Resposta: n\xe3o. Havendo norma pr\xf3pria, \xe9 ela que vale e o CPC n\xe3o atropela.","Pergunta: processo administrativo tamb\xe9m pode receber regra do CPC? Resposta: sim. O art. 15 cita eleitorais, trabalhistas e administrativos.","Pergunta: o CPC entra mesmo havendo regra especial clara sobre o ponto? Resposta: n\xe3o. A porta de entrada \xe9 a aus\xeancia de norma que regule aquele ponto."],x.s)
C.d_8=new A.a3(C.e_,["Onde falta regra, o CPC empresta a dele","Na aus\xeancia de normas que regulem processos eleitorais, trabalhistas ou administrativos, as disposi\xe7\xf5es do CPC se aplicam de forma supletiva e subsidi\xe1ria.","Supletiva \xe9 completar o que falta: a lei pr\xf3pria existe, mas n\xe3o cuidou de um ponto, e o CPC preenche o buraco. Subsidi\xe1ria \xe9 ajudar a interpretar e aplicar a regra que existe, quando ela n\xe3o resolve sozinha. O CPC n\xe3o atropela a lei eleitoral, a CLT ou a lei do processo administrativo: onde elas t\xeam regra pr\xf3pria, \xe9 ela que vale. Ele entra como reserva, para o processo n\xe3o ficar sem caminho quando a norma especial silencia, como numa intima\xe7\xe3o, num prazo ou numa forma de prova n\xe3o previstos.",C.cTx,C.cUn,C.coo,"metodo_leigo_cpc_lote_013_016_2026_12_20"],x.M)
C.c0n=w(["Regra da casa: processo civil julgado no Brasil anda pelas normas processuais brasileiras, do primeiro ato at\xe9 o recurso.","Vale com estrangeiro no meio: empresa de outro pa\xeds, contrato assinado fora ou bem no exterior n\xe3o mudam, sozinhos, a regra do processo daqui.","Exce\xe7\xe3o tem endere\xe7o certo: s\xf3 disposi\xe7\xe3o espec\xedfica de tratado, conven\xe7\xe3o ou acordo internacional de que o Brasil seja parte afasta a regra brasileira.","Espec\xedfica quer dizer sobre aquele ponto: o tratado pode cuidar da cita\xe7\xe3o no exterior ou da prova colhida fora, e o resto do processo continua pelo CPC.","Cl\xe1usula do contrato n\xe3o \xe9 tratado: as partes podem escolher muita coisa no neg\xf3cio, mas n\xe3o trocam a lei processual do juiz brasileiro por vontade pr\xf3pria.","Se n\xe3o h\xe1 tratado sobre o ponto, aplica o CPC inteiro, sem importar prazo, forma ou recurso de outro pa\xeds."],x.s)
C.c7L=w(["Art. 13. A jurisdi\xe7\xe3o civil ser\xe1 regida pelas normas processuais brasileiras, ressalvadas as disposi\xe7\xf5es espec\xedficas previstas em tratados, conven\xe7\xf5es ou acordos internacionais de que o Brasil seja parte."],x.s)
C.cB7=w(["jurisdi\xe7\xe3o civil: o poder de julgar as causas civis, exercido pelos ju\xedzes e tribunais brasileiros.","normas processuais brasileiras: as regras de como o processo anda aqui, CPC e leis processuais do Brasil.","tratado, conven\xe7\xe3o ou acordo internacional: compromisso firmado entre pa\xedses, que o Brasil assinou e incorporou.","disposi\xe7\xe3o espec\xedfica: a regra do tratado sobre aquele ponto exato do processo, n\xe3o uma autoriza\xe7\xe3o geral para usar lei estrangeira."],x.s)
C.cyo=w(["Cita\xe7\xe3o, prazos e provas pelo CPC.","Audi\xeancia e recursos pela lei brasileira.","Vale com parte estrangeira no processo."],x.s)
C.cWx=new A.a3(C.bJ,["Regra geral",C.cyo,"Quem julga aqui, conduz pela regra daqui."],x.M)
C.clf=w(["Tratado, conven\xe7\xe3o ou acordo internacional.","Brasil precisa ser parte do compromisso.","S\xf3 no ponto espec\xedfico que ele regula."],x.s)
C.cVY=new A.a3(C.bJ,["Exce\xe7\xe3o",C.clf,"Exce\xe7\xe3o assinada entre pa\xedses, n\xe3o inventada."],x.M)
C.cmr=w(["Costume ou prazo de outro pa\xeds.","Cl\xe1usula solta escolhendo lei processual estrangeira.","Vontade de uma das partes."],x.s)
C.cWw=new A.a3(C.bJ,["N\xe3o afasta",C.cmr,"Contrato n\xe3o vira tratado."],x.M)
C.ceU=w([C.cWx,C.cVY,C.cWw],x.J)
C.c_e=w(["regra brasileira","tratado espec\xedfico afasta","cl\xe1usula n\xe3o \xe9 tratado"],x.s)
C.c9J=w(["A causa \xe9 julgada no Brasil","O processo anda pelas normas brasileiras","H\xe1 tratado espec\xedfico sobre um ponto","S\xf3 esse ponto segue o tratado"],x.s)
C.cO3=w(["Situa\xe7\xe3o","O que vale"],x.s)
C.c7F=w(["Processo civil no Brasil","Normas processuais brasileiras"],x.s)
C.cdW=w(["Tratado espec\xedfico do Brasil","A disposi\xe7\xe3o do tratado naquele ponto"],x.s)
C.ciK=w(["Cl\xe1usula do contrato","N\xe3o troca a lei do processo"],x.s)
C.cav=w([C.c7F,C.cdW,C.ciK],x.E)
C.cY4=new A.a3(C.bY,["Regra e exce\xe7\xe3o",C.cO3,C.cav],x.M)
C.cTj=new A.a3(C.fO,["Entenda o art. 13: a regra do processo \xe9 a brasileira","A jurisdi\xe7\xe3o civil ser\xe1 regida pelas normas processuais brasileiras, ressalvadas as disposi\xe7\xf5es espec\xedficas de tratados, conven\xe7\xf5es ou acordos internacionais de que o Brasil seja parte.",C.c0n,C.c7L,y.g,C.cB7,C.ceU,C.c_e,C.c9J,C.cY4],x.M)
C.cMH=w(["m\xe1quinas que n\xe3o chegaram","prazo alem\xe3o recusado","cita\xe7\xe3o por conven\xe7\xe3o"],x.s)
C.c6R=w(["Beatriz paga metade e as m\xe1quinas n\xe3o chegam","Ela processa a fornecedora alem\xe3 no Brasil","A empresa pede a lei processual alem\xe3","O juiz aplica o CPC e cita pela conven\xe7\xe3o"],x.s)
C.cnY=w(["Prazos e provas","Normas brasileiras"],x.s)
C.cqI=w(["Cita\xe7\xe3o na Alemanha","Conven\xe7\xe3o internacional"],x.s)
C.cnO=w(["Contrato assinado fora","N\xe3o muda a regra do processo"],x.s)
C.cEi=w([C.cnY,C.cqI,C.cnO],x.E)
C.cXJ=new A.a3(C.bY,["No caso da Beatriz",C.aeQ,C.cEi],x.M)
C.cUw=new A.a3(C.eG,["Beatriz tem uma importadora em S\xe3o Paulo e comprou m\xe1quinas de uma fornecedora alem\xe3, pagando metade adiantada. As m\xe1quinas nunca chegaram e Beatriz processou a empresa alem\xe3 no Brasil, pedindo o dinheiro de volta e o preju\xedzo dos pedidos parados. A fornecedora respondeu dizendo que, como o contrato foi assinado na Alemanha, o processo deveria seguir os prazos e as formas da lei alem\xe3. O juiz n\xe3o aceitou: a causa est\xe1 sendo julgada pela jurisdi\xe7\xe3o civil brasileira, ent\xe3o cita\xe7\xe3o, prazos, provas e recursos seguem as normas processuais brasileiras. Para citar a empresa l\xe1 na Alemanha, o juiz usou o caminho de coopera\xe7\xe3o previsto em conven\xe7\xe3o internacional de que o Brasil \xe9 parte, porque nesse ponto espec\xedfico existe disposi\xe7\xe3o de tratado. O resto do processo inteiro continuou andando pelo CPC, como manda o art. 13.","Beatriz cobra a fornecedora alem\xe3 no Brasil",C.cMH,C.c6R,C.cXJ],x.M)
C.cMi=w(["Pergunta: contrato assinado em outro pa\xeds faz o processo brasileiro seguir a lei processual de l\xe1? Resposta: n\xe3o. A jurisdi\xe7\xe3o civil \xe9 regida pelas normas processuais brasileiras.","Pergunta: qualquer tratado afasta o CPC inteiro? Resposta: n\xe3o. S\xf3 a disposi\xe7\xe3o espec\xedfica do tratado sobre aquele ponto, e o Brasil precisa ser parte dele.","Pergunta: as partes podem escolher no contrato a lei processual estrangeira para o juiz brasileiro? Resposta: n\xe3o. Cl\xe1usula do contrato n\xe3o \xe9 tratado e n\xe3o troca a regra do processo daqui.","Pergunta: empresa estrangeira r\xe9 no Brasil recebe prazos diferentes dos da parte brasileira? Resposta: n\xe3o. O processo anda pelas mesmas normas brasileiras para os dois lados.","Pergunta: citar pessoa que mora fora pode seguir conven\xe7\xe3o internacional? Resposta: sim. \xc9 o exemplo cl\xe1ssico da exce\xe7\xe3o do art. 13, disposi\xe7\xe3o espec\xedfica de tratado de que o Brasil \xe9 parte."],x.s)
C.d_9=new A.a3(C.e_,["Processo no Brasil segue a regra brasileira","A jurisdi\xe7\xe3o civil brasileira \xe9 regida pelas normas processuais do Brasil. S\xf3 foge disso a disposi\xe7\xe3o espec\xedfica de tratado, conven\xe7\xe3o ou acordo internacional de que o Brasil seja parte.","Isso vale mesmo quando a briga envolve empresa ou pessoa de outro pa\xeds, contrato assinado fora ou dinheiro vindo do exterior. Quem julga aqui dentro conduz o processo pelo CPC e pelas leis processuais brasileiras: cita\xe7\xe3o, prazos, provas, audi\xeancia e recursos seguem a regra da casa. A exce\xe7\xe3o n\xe3o \xe9 qualquer costume estrangeiro nem cl\xe1usula solta do contrato. \xc9 preciso um tratado, conven\xe7\xe3o ou acordo internacional assinado pelo Brasil tratando daquele ponto espec\xedfico, como acontece com a cita\xe7\xe3o de pessoa que mora fora ou com a coopera\xe7\xe3o entre pa\xedses.",C.cTj,C.cUw,C.cMi,"metodo_leigo_cpc_lote_013_016_2026_12_20"],x.M)
C.cxw=w(["Alimentos, primeira porta: o credor, quem deve receber, tem domic\xedlio ou resid\xeancia no Brasil.","Alimentos, segunda porta: o r\xe9u mant\xe9m v\xednculos no Brasil, como bens, renda ou benef\xedcios econ\xf4micos.","Consumo: rela\xe7\xe3o de consumo com consumidor domiciliado ou residente no Brasil \xe9 julgada aqui.","Submiss\xe3o expressa: as partes escrevem no contrato que aceitam a jurisdi\xe7\xe3o brasileira.","Submiss\xe3o t\xe1cita: as partes aceitam pelo comportamento, sem escrever, como o r\xe9u que se defende sem contestar a jurisdi\xe7\xe3o.","O art. 22 soma ao art. 21: s\xe3o portas a mais, n\xe3o substituem as tr\xeas liga\xe7\xf5es anteriores."],x.s)
C.chq=w(["Art. 22. Compete, ainda, \xe0 autoridade judici\xe1ria brasileira processar e julgar as a\xe7\xf5es:","I - de alimentos, quando:","a) o credor tiver domic\xedlio ou resid\xeancia no Brasil;","b) o r\xe9u mantiver v\xednculos no Brasil, tais como posse ou propriedade de bens, recebimento de renda ou obten\xe7\xe3o de benef\xedcios econ\xf4micos;","II - decorrentes de rela\xe7\xf5es de consumo, quando o consumidor tiver domic\xedlio ou resid\xeancia no Brasil;","III - em que as partes, expressa ou tacitamente, se submeterem \xe0 jurisdi\xe7\xe3o nacional."],x.s)
C.cmg=w(["credor de alimentos: quem tem direito de receber a pens\xe3o, como o filho ou o ex-c\xf4njuge necessitado.","v\xednculos no Brasil: bens, renda ou benef\xedcios econ\xf4micos que o r\xe9u mant\xe9m aqui.","rela\xe7\xe3o de consumo: compra ou servi\xe7o entre consumidor e fornecedor.","submiss\xe3o t\xe1cita: aceita\xe7\xe3o da jurisdi\xe7\xe3o pelo comportamento, sem declara\xe7\xe3o escrita."],x.s)
C.c4p=w(["Credor no Brasil.","Ou r\xe9u com v\xednculos aqui.","Bens, renda ou benef\xedcios."],x.s)
C.cWc=new A.a3(C.bJ,["Alimentos",C.c4p,"Quem precisa receber fica protegido."],x.M)
C.cDJ=w(["Consumidor no Brasil.","Domic\xedlio ou resid\xeancia aqui.","Fornecedor pode ser de fora."],x.s)
C.cWo=new A.a3(C.bJ,["Consumo",C.cDJ,"O consumidor n\xe3o precisa viajar para processar."],x.M)
C.cBq=w(["Expressa, escrita no contrato.","T\xe1cita, pelo comportamento.","Partes aceitam o juiz daqui."],x.s)
C.cW7=new A.a3(C.bJ,["Submiss\xe3o",C.cBq,"Quem aceita, responde aqui."],x.M)
C.cHQ=w([C.cWc,C.cWo,C.cW7],x.J)
C.cfB=w(["credor de alimentos no Brasil","consumidor no Brasil","submiss\xe3o \xe0 jurisdi\xe7\xe3o nacional"],x.s)
C.cu1=w(["Surge alimentos, consumo ou aceita\xe7\xe3o das partes","O credor ou o consumidor est\xe1 no Brasil","Ou o r\xe9u mant\xe9m v\xednculos e aceita a jurisdi\xe7\xe3o","O juiz brasileiro processa e julga"],x.s)
C.cDO=w(["Frente","Liga\xe7\xe3o com o Brasil"],x.s)
C.czz=w(["Alimentos","Credor aqui ou r\xe9u com v\xednculos aqui"],x.s)
C.c20=w(["Consumo","Consumidor domiciliado ou residente aqui"],x.s)
C.c6w=w(["Submiss\xe3o","Partes aceitam, expressa ou tacitamente"],x.s)
C.bZM=w([C.czz,C.c20,C.c6w],x.E)
C.cXY=new A.a3(C.bY,["As tr\xeas frentes do art. 22",C.cDO,C.bZM],x.M)
C.cTy=new A.a3(C.fO,["Entenda o art. 22: alimentos, consumo e aceita\xe7\xe3o das partes","Alimentos com credor no Brasil ou r\xe9u com v\xednculos aqui, consumo com consumidor no Brasil e submiss\xe3o das partes trazem o caso para c\xe1.",C.cxw,C.chq,y.o,C.cmg,C.cHQ,C.cfB,C.cu1,C.cXY],x.M)
C.cgB=w(["filho de sete anos","pai morando em Portugal","apartamento alugado aqui"],x.s)
C.cG4=w(["O pai para de pagar a pens\xe3o do filho","Juliana e o filho moram em Belo Horizonte","O pai mant\xe9m renda de aluguel no Brasil","O juiz brasileiro fixa e cobra a pens\xe3o"],x.s)
C.cov=w(["Porta do art. 22","Como se abre"],x.s)
C.clp=w(["Credor no Brasil","Juliana e o filho moram aqui"],x.s)
C.cas=w(["V\xednculo do r\xe9u","Renda do apartamento alugado"],x.s)
C.cK6=w(["Resultado","Alimentos julgados no Brasil"],x.s)
C.ckl=w([C.clp,C.cas,C.cK6],x.E)
C.cYh=new A.a3(C.bY,["No caso da Juliana",C.cov,C.ckl],x.M)
C.cUs=new A.a3(C.eG,["Juliana mora em Belo Horizonte com o filho de sete anos, e o pai da crian\xe7a foi morar em Portugal depois da separa\xe7\xe3o, parando de pagar a pens\xe3o combinada. Ele mant\xe9m um apartamento alugado em Belo Horizonte, de onde recebe renda todo m\xeas. Juliana entrou com a a\xe7\xe3o de alimentos no Brasil: ela e o filho, credores dos alimentos, t\xeam domic\xedlio aqui, e o pai ainda mant\xe9m v\xednculo econ\xf4mico no pa\xeds com o aluguel do apartamento. O juiz brasileiro fixou a pens\xe3o e determinou o desconto sobre a renda do im\xf3vel, exatamente pelas duas portas do inciso I do art. 22, sem Juliana precisar processar em Portugal.","Juliana pede alimentos do pai que mora fora",C.cgB,C.cG4,C.cYh],x.M)
C.c2Z=w(["Pergunta: pai morando fora s\xf3 pode ser cobrado alimentos no pa\xeds dele? Resposta: n\xe3o. Credor com domic\xedlio ou resid\xeancia no Brasil pode pedir aqui.","Pergunta: r\xe9u sem morar aqui, mas com bens e renda no Brasil, responde por alimentos aqui? Resposta: sim. V\xednculos como posse de bens e recebimento de renda abrem a porta.","Pergunta: consumidor no Brasil precisa processar fornecedor estrangeiro fora do pa\xeds? Resposta: n\xe3o. Rela\xe7\xe3o de consumo com consumidor domiciliado ou residente aqui \xe9 julgada no Brasil.","Pergunta: submiss\xe3o \xe0 jurisdi\xe7\xe3o nacional precisa ser escrita? Resposta: n\xe3o. Pode ser expressa ou t\xe1cita, pelo comportamento das partes.","Pergunta: o art. 22 substitui as hip\xf3teses do art. 21? Resposta: n\xe3o. Ele acrescenta portas novas, como diz o compete, ainda."],x.s)
C.d_a=new A.a3(C.e_,["Alimentos, consumo e submiss\xe3o tamb\xe9m v\xeam para o Brasil","Compete ainda \xe0 autoridade judici\xe1ria brasileira julgar alimentos quando o credor tiver domic\xedlio ou resid\xeancia no Brasil ou o r\xe9u mantiver v\xednculos aqui, rela\xe7\xf5es de consumo com consumidor no Brasil e causas em que as partes se submeterem \xe0 jurisdi\xe7\xe3o nacional.","O art. 22 amplia o art. 21 em tr\xeas frentes. Nos alimentos, protege quem precisa receber: credor morando no Brasil pode pedir aqui, e r\xe9u com bens, renda ou benef\xedcios no Brasil tamb\xe9m responde aqui. No consumo, o consumidor domiciliado ou residente no Brasil processa aqui, mesmo contra fornecedor de fora. E se as partes se submeterem \xe0 jurisdi\xe7\xe3o nacional, expressa ou tacitamente, o juiz brasileiro julga porque elas aceitaram.",C.cTy,C.cUs,C.c2Z,"metodo_leigo_cpc_lote_021_024_2026_12_20"],x.M)
C.c84=w(["Vale para todo mundo: autor, r\xe9u, advogado, testemunha, perito, oficial de justi\xe7a e juiz. Ningu\xe9m fica de fora da regra.","Falar a verdade dos fatos: inventar hist\xf3ria, alterar documento ou afirmar o que sabe ser falso quebra a boa-f\xe9.","N\xe3o esconder o jogo: omitir documento decisivo, esconder endere\xe7o da outra parte ou segurar informa\xe7\xe3o para surpreender no fim \xe9 jogo sujo.","N\xe3o contradizer a pr\xf3pria conduta: quem aceitou um acordo, recebeu o dinheiro ou criou uma confian\xe7a n\xe3o pode voltar atr\xe1s s\xf3 para prejudicar o outro lado.","N\xe3o usar o processo como arma: entrar com a\xe7\xe3o ou recurso s\xf3 para atrasar, cansar ou chantagear a outra parte \xe9 abuso do direito de processar.","Quem quebra paga: o juiz pode anular o ato feito de m\xe1-f\xe9, aplicar multa, condenar a indenizar o preju\xedzo e at\xe9 desconsiderar a prova obtida com truque."],x.s)
C.cue=w(["Art. 5\xba. Aquele que de qualquer forma participa do processo deve comportar-se de acordo com a boa-f\xe9."],x.s)
C.crB=w(["boa-f\xe9 processual: honestidade e lealdade na conduta dentro do processo, mesmo quando a pessoa est\xe1 defendendo o pr\xf3prio interesse.","litig\xe2ncia de m\xe1-f\xe9: o uso desonesto do processo, como mentir, esconder prova ou recorrer s\xf3 para atrasar, punido com multa e indeniza\xe7\xe3o.","comportamento contradit\xf3rio: dizer ou fazer uma coisa, criar confian\xe7a no outro lado e depois agir ao contr\xe1rio para tirar vantagem.","abuso processual: usar um direito que existe, como recorrer, com a finalidade escondida de prejudicar ou atrasar."],x.s)
C.cL_=w(["Autor e r\xe9u, com seus advogados.","Testemunha, perito e oficial de justi\xe7a.","O juiz tamb\xe9m age com lealdade."],x.s)
C.cWZ=new A.a3(C.eH,[C.cL_,"De qualquer forma participa, de qualquer forma deve boa-f\xe9.","Quem deve"],x.M)
C.cK7=w(["Mentir, falsificar e esconder documento decisivo.","Criar tumulto, atrasar e chantagear com o processo.","Voltar atr\xe1s depois de criar confian\xe7a no outro lado."],x.s)
C.cX0=new A.a3(C.eH,[C.cK7,"Defender o pr\xf3prio lado pode, jogar sujo n\xe3o.","O que pro\xedbe"],x.M)
C.cm1=w(["O ato feito com truque pode ser anulado.","Multa e indeniza\xe7\xe3o pelo preju\xedzo causado.","A prova obtida de m\xe1-f\xe9 perde a for\xe7a."],x.s)
C.cWR=new A.a3(C.eH,[C.cm1,"A desonestidade sai mais cara que a derrota honesta.","Se quebrar"],x.M)
C.c3P=w([C.cWZ,C.cX0,C.cWR],x.J)
C.cbh=w(["boa-f\xe9 de todos","nada de mentir ou esconder","quem quebra paga"],x.s)
C.c3Z=w(["A pessoa participa do processo","Age com honestidade e lealdade","Sem mentira, truque ou abuso","Ato desonesto pode ser punido"],x.s)
C.c6U=w(["Conduta","Resultado"],x.s)
C.c2x=w(["Defender o pr\xf3prio lado","Permitido, com firmeza"],x.s)
C.c6Z=w(["Mentir e esconder documento","Quebra a boa-f\xe9"],x.s)
C.c9c=w(["Litig\xe2ncia de m\xe1-f\xe9","Multa e indeniza\xe7\xe3o"],x.s)
C.c4Y=w([C.c2x,C.c6Z,C.c9c],x.E)
C.cXC=new A.a3(C.bY,["Jogo limpo e jogo sujo",C.c6U,C.c4Y],x.M)
C.cTn=new A.a3(C.fO,["Entenda o art. 5: honestidade de todos, o tempo todo","Toda pessoa que participa do processo, de qualquer forma, deve se comportar de acordo com a boa-f\xe9, sem truque, sem mentira e sem abuso.",C.c84,C.cue,y.d,C.crB,C.c3P,C.cbh,C.c3Z,C.cXC],x.M)
C.cQg=w(["recibo escondido","cobran\xe7a em dobro","multa por m\xe1-f\xe9"],x.s)
C.cbs=w(["Renata recebe o notebook e assina o recibo","Ela cobra os mesmos R$ 1.900 escondendo o recibo","Felipe mostra o recibo e a conversa de agradecimento","O juiz nega o pedido e pune a m\xe1-f\xe9"],x.s)
C.cgJ=w(["Pe\xe7a","O que provou"],x.s)
C.clB=w(["Recibo assinado","Notebook entregue funcionando"],x.s)
C.c4_=w(["Ordem de servi\xe7o sozinha","Hist\xf3ria incompleta e enganosa"],x.s)
C.cBj=w(["Senten\xe7a","Pedido negado, multa e custas"],x.s)
C.cgV=w([C.clB,C.c4_,C.cBj],x.E)
C.cY8=new A.a3(C.bY,["No caso da Renata",C.cgJ,C.cgV],x.M)
C.cUE=new A.a3(C.eG,["Renata levou o notebook para a assist\xeancia de Felipe, pagou R$ 1.900 pelo conserto e recebeu o aparelho funcionando, com recibo assinado pelos dois. Meses depois, brigada com Felipe por outro motivo, Renata entrou com uma a\xe7\xe3o cobrando os mesmos R$ 1.900, dizendo que nunca tinha recebido o notebook de volta, e juntou s\xf3 a ordem de servi\xe7o, escondendo o recibo de entrega. Felipe apresentou o recibo assinado por ela e a conversa em que Renata agradece pelo conserto. O juiz negou o pedido, reconheceu que Renata alterou a verdade dos fatos e escondeu documento decisivo, e a condenou por litig\xe2ncia de m\xe1-f\xe9, com multa e pagamento das custas. Renata podia ter cobrado qualquer direito verdadeiro que tivesse contra Felipe. O que o art. 5 pro\xedbe \xe9 usar o processo com mentira e documento escondido para tentar receber duas vezes.","Renata cobra duas vezes o mesmo conserto",C.cQg,C.cbs,C.cY8],x.M)
C.crK=w(["Pergunta: a boa-f\xe9 do art. 5 vale s\xf3 para autor e r\xe9u? Resposta: n\xe3o. Vale para aquele que de qualquer forma participa do processo, incluindo advogado, testemunha, perito e juiz.","Pergunta: defender o pr\xf3prio interesse com firmeza quebra a boa-f\xe9? Resposta: n\xe3o. Cada lado pode argumentar, provar e recorrer. O que quebra \xe9 mentir, esconder, atrasar de prop\xf3sito e abusar.","Pergunta: esconder um documento que prejudica o pr\xf3prio caso \xe9 permitido? Resposta: n\xe3o, quando o documento \xe9 decisivo e a omiss\xe3o serve para enganar o juiz e a outra parte, h\xe1 quebra da boa-f\xe9.","Pergunta: boa-f\xe9 processual \xe9 s\xf3 uma recomenda\xe7\xe3o moral, sem puni\xe7\xe3o? Resposta: n\xe3o. A quebra pode gerar anula\xe7\xe3o do ato, multa por litig\xe2ncia de m\xe1-f\xe9 e indeniza\xe7\xe3o do preju\xedzo.","Pergunta: quem aceitou um acordo e recebeu o dinheiro pode depois cobrar de novo alegando que mudou de ideia? Resposta: n\xe3o. Voltar atr\xe1s depois de criar confian\xe7a no outro lado \xe9 comportamento contradit\xf3rio e fere a boa-f\xe9."],x.s)
C.d_b=new A.a3(C.e_,["No processo, ningu\xe9m pode jogar sujo","Quem entra num processo tem que agir com honestidade e lealdade do come\xe7o ao fim. Vale para quem cobra, para quem se defende, para o advogado, para a testemunha e tamb\xe9m para o juiz.","Boa-f\xe9 aqui n\xe3o \xe9 s\xf3 n\xe3o mentir na cara dura. \xc9 tamb\xe9m n\xe3o esconder documento que muda o caso, n\xe3o inventar endere\xe7o para a outra parte n\xe3o se defender, n\xe3o pedir de novo o que j\xe1 recebeu e n\xe3o mudar de posi\xe7\xe3o s\xf3 para atrapalhar depois de ter criado uma confian\xe7a no outro lado. Quem quebra essa regra pode ter o ato anulado, pagar multa e indenizar o preju\xedzo que causou, como acontece na litig\xe2ncia de m\xe1-f\xe9.",C.cTn,C.cUE,C.crK,"metodo_leigo_cpc_lote_005_008_2026_12_20"],x.M)
C.c54=w(["Contrato internacional: a rela\xe7\xe3o atravessa fronteiras, como empresa brasileira comprando de fornecedor estrangeiro.","Cl\xe1usula de elei\xe7\xe3o de foro: as partes escrevem onde as brigas do contrato ser\xe3o julgadas.","Foro exclusivo estrangeiro: o contrato aponta s\xf3 o tribunal de outro pa\xeds, sem alternativa brasileira.","R\xe9u argui na contesta\xe7\xe3o: ele precisa levantar a cl\xe1usula na defesa, no momento pr\xf3prio.","Exce\xe7\xe3o da compet\xeancia exclusiva: im\xf3vel, heran\xe7a e partilha de bens no Brasil continuam s\xf3 com juiz brasileiro.","Regras do art. 63: a cl\xe1usula tamb\xe9m precisa respeitar os par\xe1grafos 1\xba a 4\xba daquele artigo."],x.s)
C.bZd=w(["Art. 25. N\xe3o compete \xe0 autoridade judici\xe1ria brasileira o processamento e o julgamento da a\xe7\xe3o quando houver cl\xe1usula de elei\xe7\xe3o de foro exclusivo estrangeiro em contrato internacional, arguida pelo r\xe9u na contesta\xe7\xe3o.","\xa7 1\xba N\xe3o se aplica o disposto no caput \xe0s hip\xf3teses de compet\xeancia internacional exclusiva previstas neste Cap\xedtulo.","\xa7 2\xba Aplica-se \xe0 hip\xf3tese do caput o art. 63, \xa7\xa7 1\xba a 4\xba."],x.s)
C.c8l=w(["foro: o lugar e o tribunal onde a causa deve ser julgada.","cl\xe1usula de elei\xe7\xe3o de foro: a parte do contrato em que as partes escolhem onde processar.","contesta\xe7\xe3o: a defesa apresentada pelo r\xe9u no processo.","compet\xeancia internacional exclusiva: mat\xe9ria que s\xf3 o juiz brasileiro pode julgar."],x.s)
C.co_=w(["Contrato internacional.","Foro estrangeiro exclusivo.","Escolha escrita pelas partes."],x.s)
C.cW5=new A.a3(C.bJ,["A cl\xe1usula",C.co_,"O combinado aponta para fora."],x.M)
C.cks=w(["R\xe9u argui a cl\xe1usula.","Argui\xe7\xe3o na contesta\xe7\xe3o.","Sem argui\xe7\xe3o, a trava n\xe3o opera igual."],x.s)
C.cWE=new A.a3(C.bJ,["O momento",C.cks,"A defesa precisa levantar o ponto."],x.M)
C.cNp=w(["Compet\xeancia exclusiva fica no Brasil.","Im\xf3vel e partilha daqui n\xe3o saem.","Art. 63 tamb\xe9m se aplica."],x.s)
C.cVO=new A.a3(C.bJ,["O limite",C.cNp,"Nem toda causa pode ser exportada."],x.M)
C.cLD=w([C.cW5,C.cWE,C.cVO],x.J)
C.cbg=w(["foro exclusivo estrangeiro","r\xe9u argui na contesta\xe7\xe3o","compet\xeancia exclusiva fica"],x.s)
C.c48=w(["As partes assinam contrato internacional","O contrato elege foro estrangeiro exclusivo","O r\xe9u argui a cl\xe1usula na contesta\xe7\xe3o","O juiz brasileiro reconhece a incompet\xeancia"],x.s)
C.ch_=w(["Requisito","Efeito"],x.s)
C.c_b=w(["Cl\xe1usula exclusiva estrangeira","Foro combinado fica fora"],x.s)
C.cyV=w(["Argui\xe7\xe3o na contesta\xe7\xe3o","R\xe9u levanta a cl\xe1usula a tempo"],x.s)
C.ccI=w(["Compet\xeancia exclusiva brasileira","Cl\xe1usula n\xe3o afasta o juiz daqui"],x.s)
C.cIf=w([C.c_b,C.cyV,C.ccI],x.E)
C.cYg=new A.a3(C.bY,["Quando o Brasil sai da causa",C.ch_,C.cIf],x.M)
C.cTu=new A.a3(C.fO,["Entenda o art. 25: a escolha do foro estrangeiro afasta o juiz brasileiro","Cl\xe1usula exclusiva estrangeira em contrato internacional, arguida pelo r\xe9u na contesta\xe7\xe3o, retira a causa da autoridade judici\xe1ria brasileira.",C.c54,C.bZd,y.o,C.c8l,C.cLD,C.cbg,C.c48,C.cYg],x.M)
C.cfD=w(["contrato internacional","foro exclusivo estrangeiro","cl\xe1usula arguida na contesta\xe7\xe3o"],x.s)
C.c86=w(["Helena compra m\xe1quinas de fornecedor europeu","O contrato escolhe Amsterd\xe3 como foro exclusivo","Ela processa no Brasil e o r\xe9u contesta","O juiz brasileiro afasta a causa daqui"],x.s)
C.c9x=w(["Cl\xe1usula em contrato internacional","Foro estrangeiro escolhido"],x.s)
C.c9g=w(["R\xe9u argui na contesta\xe7\xe3o","Requisito do art. 25 cumprido"],x.s)
C.c62=w(["Sem compet\xeancia exclusiva","A\xe7\xe3o segue no foro escolhido"],x.s)
C.cp2=w([C.c9x,C.c9g,C.c62],x.E)
C.cXv=new A.a3(C.bY,["No caso da Helena",C.aba,C.cp2],x.M)
C.cUA=new A.a3(C.eG,["Helena dirige uma importadora em S\xe3o Paulo e assinou contrato internacional com um fornecedor europeu para comprar m\xe1quinas, com cl\xe1usula expressa de elei\xe7\xe3o de foro exclusivo em Amsterd\xe3. As m\xe1quinas chegaram com defeito e Helena entrou com a a\xe7\xe3o no Brasil pedindo indeniza\xe7\xe3o. O fornecedor apresentou contesta\xe7\xe3o arguindo a cl\xe1usula e mostrando que as duas empresas tinham negociado aquela escolha. Como n\xe3o era mat\xe9ria de compet\xeancia internacional exclusiva brasileira, o juiz reconheceu que n\xe3o competia \xe0 autoridade judici\xe1ria brasileira processar e julgar a a\xe7\xe3o, e Helena precisou cobrar no foro estrangeiro escolhido no contrato.","Helena assina foro exclusivo em Amsterd\xe3",C.cfD,C.c86,C.cXv],x.M)
C.cGV=w(["Pergunta: qualquer cl\xe1usula de foro estrangeiro afasta o juiz brasileiro? Resposta: n\xe3o. Precisa ser foro exclusivo estrangeiro em contrato internacional e o r\xe9u precisa arguir na contesta\xe7\xe3o.","Pergunta: o juiz pode afastar a causa mesmo se o r\xe9u n\xe3o arguir a cl\xe1usula? Resposta: o artigo exige a argui\xe7\xe3o pelo r\xe9u na contesta\xe7\xe3o para a regra operar.","Pergunta: cl\xe1usula estrangeira tira do Brasil a\xe7\xe3o sobre im\xf3vel situado aqui? Resposta: n\xe3o. Nas hip\xf3teses de compet\xeancia internacional exclusiva, o caput n\xe3o se aplica.","Pergunta: basta escrever foro estrangeiro de qualquer jeito? Resposta: n\xe3o. Aplica-se tamb\xe9m o art. 63, par\xe1grafos 1\xba a 4\xba.","Pergunta: contrato s\xf3 brasileiro entra no art. 25? Resposta: n\xe3o. O artigo fala de cl\xe1usula em contrato internacional."],x.s)
C.d_c=new A.a3(C.e_,["Contrato escolheu foro estrangeiro exclusivo: o Brasil sai da causa","N\xe3o compete ao juiz brasileiro processar e julgar a a\xe7\xe3o quando o contrato internacional tem cl\xe1usula de elei\xe7\xe3o de foro exclusivo estrangeiro e o r\xe9u argui essa cl\xe1usula na contesta\xe7\xe3o.","A cl\xe1usula precisa estar em contrato internacional, eleger foro estrangeiro exclusivo e ser arguida pelo r\xe9u na contesta\xe7\xe3o. Cumpridos esses requisitos, o juiz brasileiro reconhece que a causa foi combinada para outro pa\xeds. A regra n\xe3o vale nas hip\xf3teses de compet\xeancia internacional exclusiva do Cap\xedtulo, como im\xf3vel, invent\xe1rio e partilha de bens no Brasil. Tamb\xe9m se aplicam as exig\xeancias do art. 63, par\xe1grafos 1\xba a 4\xba, sobre a cl\xe1usula de elei\xe7\xe3o de foro.",C.cTu,C.cUA,C.cGV,"metodo_leigo_cpc_lote_025_028_2026_12_20"],x.M)
C.c2C=w(["R\xe9u domiciliado no Brasil: qualquer que seja a nacionalidade dele, o processo pode correr aqui.","Empresa estrangeira com ag\xeancia, filial ou sucursal no Brasil \xe9 considerada domiciliada no Brasil.","Obriga\xe7\xe3o a cumprir no Brasil: entrega, pagamento ou servi\xe7o que devia acontecer aqui tamb\xe9m traz o caso.","Fato ocorrido no Brasil: acidente, dano ou acontecimento que fundamenta o pedido e aconteceu aqui.","Ato praticado no Brasil: contrato assinado ou executado aqui serve de liga\xe7\xe3o com a jurisdi\xe7\xe3o brasileira.","Basta uma liga\xe7\xe3o: preenchido um dos incisos, a autoridade judici\xe1ria brasileira \xe9 competente."],x.s)
C.cme=w(["Art. 21. Compete \xe0 autoridade judici\xe1ria brasileira processar e julgar as a\xe7\xf5es em que:","I - o r\xe9u, qualquer que seja a sua nacionalidade, estiver domiciliado no Brasil;","II - no Brasil tiver de ser cumprida a obriga\xe7\xe3o;","III - o fundamento seja fato ocorrido ou ato praticado no Brasil.","Par\xe1grafo \xfanico. Para o fim do disposto no inciso I, considera-se domiciliada no Brasil a pessoa jur\xeddica estrangeira que nele tiver ag\xeancia, filial ou sucursal."],x.s)
C.c_2=w(["domiciliado: quem tem domic\xedlio, a sede jur\xeddica da vida ou da empresa, no lugar.","autoridade judici\xe1ria brasileira: o juiz brasileiro, com poder de processar e julgar a causa.","obriga\xe7\xe3o: o dever de entregar, pagar ou fazer alguma coisa assumido no contrato.","filial ou sucursal: a unidade da empresa estrangeira instalada e funcionando no Brasil."],x.s)
C.ccZ=w(["Domiciliado no Brasil.","Nacionalidade n\xe3o importa.","Filial conta como domic\xedlio."],x.s)
C.cWv=new A.a3(C.bJ,["R\xe9u aqui",C.ccZ,"A pessoa responde onde mora ou se instala."],x.M)
C.clJ=w(["Entrega no Brasil.","Pagamento no Brasil.","Servi\xe7o no Brasil."],x.s)
C.cWJ=new A.a3(C.bJ,["Obriga\xe7\xe3o aqui",C.clJ,"O cumprimento puxa o processo."],x.M)
C.cya=w(["Fato ocorrido no Brasil.","Ato praticado no Brasil.","Fundamento ligado ao pa\xeds."],x.s)
C.cWb=new A.a3(C.bJ,["Fato ou ato aqui",C.cya,"O acontecimento cria a liga\xe7\xe3o."],x.M)
C.cGw=w([C.cWv,C.cWJ,C.cWb],x.J)
C.cfY=w(["r\xe9u domiciliado no Brasil","obriga\xe7\xe3o cumprida aqui","fato ou ato no Brasil"],x.s)
C.cFn=w(["Surge uma liga\xe7\xe3o do caso com o Brasil","O r\xe9u mora aqui, a obriga\xe7\xe3o \xe9 aqui ou o fato foi aqui","A a\xe7\xe3o \xe9 proposta perante juiz brasileiro","O juiz processa e julga a causa"],x.s)
C.czY=w(["Liga\xe7\xe3o","Exemplo"],x.s)
C.cdv=w(["R\xe9u domiciliado","Estrangeiro que mora no Brasil"],x.s)
C.c_z=w(["Obriga\xe7\xe3o no Brasil","Entrega combinada em S\xe3o Paulo"],x.s)
C.cdK=w(["Fato ou ato no Brasil","Acidente ou contrato executado aqui"],x.s)
C.cml=w([C.cdv,C.c_z,C.cdK],x.E)
C.cXu=new A.a3(C.bY,["As tr\xeas liga\xe7\xf5es do art. 21",C.czY,C.cml],x.M)
C.cTm=new A.a3(C.fO,["Entenda o art. 21: tr\xeas liga\xe7\xf5es que trazem o caso para o Brasil","R\xe9u domiciliado no Brasil, obriga\xe7\xe3o a cumprir no Brasil ou fato e ato no Brasil: a autoridade judici\xe1ria brasileira processa e julga.",C.c2C,C.cme,y.o,C.c_2,C.cGw,C.cfY,C.cFn,C.cXu],x.M)
C.c87=w(["equipamentos de R$ 60.000","filial em S\xe3o Paulo","entrega na loja dela"],x.s)
C.bZN=w(["Camila compra equipamentos da empresa alem\xe3","A entrega defeituosa acontece em S\xe3o Paulo","A filial se recusa a trocar os equipamentos","O juiz brasileiro julga e condena a empresa"],x.s)
C.cG3=w(["Liga\xe7\xe3o","Onde aparece"],x.s)
C.cxH=w(["Filial no Brasil","Empresa considerada domiciliada aqui"],x.s)
C.cu4=w(["Obriga\xe7\xe3o no Brasil","Entrega combinada na loja em S\xe3o Paulo"],x.s)
C.cLs=w(["Resultado","Juiz brasileiro processa e julga"],x.s)
C.c6u=w([C.cxH,C.cu4,C.cLs],x.E)
C.cXN=new A.a3(C.bY,["No caso da Camila",C.cG3,C.c6u],x.M)
C.cUt=new A.a3(C.eG,["Camila tem uma loja de cosm\xe9ticos em S\xe3o Paulo e comprou R$ 60.000 em equipamentos de uma empresa alem\xe3 que mant\xe9m filial na capital paulista, com entrega combinada na loja dela. Os equipamentos chegaram com defeito grave e a filial se recusou a trocar, dizendo que a matriz ficava na Alemanha e que Camila deveria processar l\xe1. Camila entrou com a a\xe7\xe3o no Brasil: a empresa estrangeira tem filial aqui, ent\xe3o \xe9 considerada domiciliada no Brasil, e a obriga\xe7\xe3o de entregar os equipamentos devia ser cumprida em S\xe3o Paulo. Duas liga\xe7\xf5es do art. 21 estavam presentes, e o juiz brasileiro processou, julgou e condenou a empresa a trocar os equipamentos e indenizar o preju\xedzo da loja.","Camila processa a empresa estrangeira com filial aqui",C.c87,C.bZN,C.cXN],x.M)
C.c6I=w(["Pergunta: r\xe9u estrangeiro s\xf3 pode ser processado no pa\xeds dele? Resposta: n\xe3o. Domiciliado no Brasil, qualquer que seja a nacionalidade, ele responde perante a autoridade judici\xe1ria brasileira.","Pergunta: empresa estrangeira sem sede, mas com filial no Brasil, escapa do juiz brasileiro? Resposta: n\xe3o. Com ag\xeancia, filial ou sucursal aqui, ela \xe9 considerada domiciliada no Brasil.","Pergunta: obriga\xe7\xe3o que devia ser cumprida no Brasil pode ser cobrada aqui mesmo com r\xe9u fora? Resposta: sim. O inciso II abre essa porta.","Pergunta: fato ocorrido no Brasil fundamenta a\xe7\xe3o aqui? Resposta: sim. Fato ocorrido ou ato praticado no Brasil \xe9 a terceira liga\xe7\xe3o do artigo.","Pergunta: precisam existir as tr\xeas liga\xe7\xf5es juntas? Resposta: n\xe3o. Basta uma delas para a compet\xeancia brasileira."],x.s)
C.d_d=new A.a3(C.e_,["R\xe9u no Brasil, obriga\xe7\xe3o ou fato aqui: juiz brasileiro julga","Compete \xe0 autoridade judici\xe1ria brasileira processar e julgar quando o r\xe9u estiver domiciliado no Brasil, quando a obriga\xe7\xe3o tiver de ser cumprida no Brasil ou quando o fundamento for fato ocorrido ou ato praticado no Brasil.","A nacionalidade do r\xe9u n\xe3o importa: estrangeiro domiciliado no Brasil responde aqui. Empresa estrangeira com ag\xeancia, filial ou sucursal no Brasil \xe9 considerada domiciliada aqui para esse fim. Tamb\xe9m abre a porta brasileira a obriga\xe7\xe3o que devia ser cumprida no Brasil, como entregar mercadoria em S\xe3o Paulo, e o fato ou ato acontecido no Brasil, como um acidente ou um contrato executado aqui. Basta uma dessas liga\xe7\xf5es com o Brasil.",C.cTm,C.cUt,C.c6I,"metodo_leigo_cpc_lote_021_024_2026_12_20"],x.M)
C.czg=w(["A\xe7\xe3o meramente declarat\xf3ria: pede s\xf3 a declara\xe7\xe3o, sem condena\xe7\xe3o junto.","Admiss\xedvel sempre: a porta continua aberta mesmo depois do problema acontecer.","Ainda que tenha ocorrido a viola\xe7\xe3o: o direito j\xe1 foi desrespeitado, e mesmo assim declarar cabe.","Viola\xe7\xe3o n\xe3o apaga o interesse: a incerteza continua travando e a declara\xe7\xe3o continua \xfatil.","Declarar pode resolver tudo: d\xedvida inexistente declarada encerra cobran\xe7a e negativa\xe7\xe3o.","Tamb\xe9m pode ser o primeiro passo: situa\xe7\xe3o certa primeiro, cobran\xe7a ou cumprimento depois, se precisar."],x.s)
C.ccQ=w(["Art. 20. \xc9 admiss\xedvel a a\xe7\xe3o meramente declarat\xf3ria, ainda que tenha ocorrido a viola\xe7\xe3o do direito."],x.s)
C.cis=w(["a\xe7\xe3o meramente declarat\xf3ria: a a\xe7\xe3o que pede s\xf3 a declara\xe7\xe3o do juiz, sem condena\xe7\xe3o.","viola\xe7\xe3o do direito: o desrespeito j\xe1 acontecido, como cobran\xe7a indevida ou negativa\xe7\xe3o.","admiss\xedvel: aceita pelo juiz, o caminho processual est\xe1 aberto.","interesse declarat\xf3rio: a utilidade de tirar a incerteza com a senten\xe7a."],x.s)
C.ckw=w(["Declarat\xf3ria \xe9 admiss\xedvel.","Mesmo ap\xf3s a viola\xe7\xe3o.","Sem precisar condenar junto."],x.s)
C.cWC=new A.a3(C.bJ,["Regra",C.ckw,"A porta n\xe3o fecha com o dano."],x.M)
C.cJR=w(["Tira a incerteza que trava.","Encerra cobran\xe7a indevida.","Prepara acordo ou cobran\xe7a."],x.s)
C.cW9=new A.a3(C.bJ,["Utilidade",C.cJR,"Declarar continua servindo."],x.M)
C.cJ0=w(["N\xe3o \xe9 pr\xeamio de consola\xe7\xe3o.","N\xe3o exige pedido de dinheiro.","N\xe3o perde for\xe7a por ser s\xf3 declara\xe7\xe3o."],x.s)
C.cWA=new A.a3(C.bJ,["N\xe3o confunda",C.cJ0,"Senten\xe7a declarat\xf3ria vale."],x.M)
C.cwl=w([C.cWC,C.cW9,C.cWA],x.J)
C.cp0=w(["declarar continua cabendo","mesmo depois da viola\xe7\xe3o","incerteza tirada"],x.s)
C.cQ3=w(["O direito \xe9 violado e a incerteza fica","A pessoa pede s\xf3 a declara\xe7\xe3o","O juiz declara a situa\xe7\xe3o real","A cobran\xe7a indevida perde o ch\xe3o"],x.s)
C.c6j=w(["Momento","Declarat\xf3ria cabe?"],x.s)
C.c5s=w(["Antes da viola\xe7\xe3o","Sim, para tirar a incerteza"],x.s)
C.cQv=w(["Depois da viola\xe7\xe3o","Sim, o art. 20 garante"],x.s)
C.co8=w(["Com pedido de dinheiro","Pode, mas n\xe3o \xe9 obrigat\xf3rio"],x.s)
C.cPC=w([C.c5s,C.cQv,C.co8],x.E)
C.cYi=new A.a3(C.bY,["Antes e depois da viola\xe7\xe3o",C.c6j,C.cPC],x.M)
C.cTl=new A.a3(C.fO,["Entenda o art. 20: viola\xe7\xe3o n\xe3o fecha a porta da declara\xe7\xe3o","\xc9 admiss\xedvel a a\xe7\xe3o meramente declarat\xf3ria, ainda que tenha ocorrido a viola\xe7\xe3o do direito.",C.czg,C.ccQ,y.p,C.cis,C.cwl,C.cp0,C.cQ3,C.cYi],x.M)
C.cbm=w(["celular pago \xe0 vista","cobran\xe7a e nome negativado","declara\xe7\xe3o mesmo ap\xf3s a viola\xe7\xe3o"],x.s)
C.chw=w(["Thiago paga o celular \xe0 vista e guarda o recibo","A financeira cobra d\xedvida que n\xe3o existe e negativa","Ele pede s\xf3 a declara\xe7\xe3o de inexist\xeancia","A senten\xe7a declara e a negativa\xe7\xe3o \xe9 retirada"],x.s)
C.c8P=w(["Fato","Efeito"],x.s)
C.cPw=w(["Viola\xe7\xe3o j\xe1 ocorrida","N\xe3o fecha a declarat\xf3ria"],x.s)
C.cIV=w(["Senten\xe7a declarat\xf3ria","D\xedvida inexistente declarada"],x.s)
C.cH5=w(["Depois da declara\xe7\xe3o","Indeniza\xe7\xe3o cobrada com seguran\xe7a"],x.s)
C.c59=w([C.cPw,C.cIV,C.cH5],x.E)
C.cYa=new A.a3(C.bY,["No caso do Thiago",C.c8P,C.c59],x.M)
C.cUp=new A.a3(C.eG,["Thiago pagou \xe0 vista um celular numa loja de bairro e guardou o recibo, mas dois meses depois come\xe7ou a receber liga\xe7\xf5es e cartas de cobran\xe7a de uma financeira, dizendo que ele devia as parcelas de um financiamento que nunca fez, e o nome dele foi negativado. O direito de Thiago j\xe1 tinha sido violado pela cobran\xe7a e pela negativa\xe7\xe3o, e mesmo assim ele entrou com a\xe7\xe3o meramente declarat\xf3ria pedindo a declara\xe7\xe3o de inexist\xeancia da d\xedvida. A financeira tentou dizer que, depois da viola\xe7\xe3o, ele deveria ter pedido indeniza\xe7\xe3o, mas o juiz aplicou o art. 20: a declarat\xf3ria \xe9 admiss\xedvel ainda que tenha ocorrido a viola\xe7\xe3o. A senten\xe7a declarou que a d\xedvida n\xe3o existia, a financeira retirou a negativa\xe7\xe3o e Thiago, com a situa\xe7\xe3o certa, cobrou depois a indeniza\xe7\xe3o pelo nome sujo.","Thiago declara que a d\xedvida n\xe3o existe",C.cbm,C.chw,C.cYa],x.M)
C.crY=w(["Pergunta: depois da viola\xe7\xe3o do direito, a\xe7\xe3o s\xf3 declarat\xf3ria ainda cabe? Resposta: sim. O art. 20 diz que ela \xe9 admiss\xedvel ainda que tenha ocorrido a viola\xe7\xe3o.","Pergunta: quem sofreu negativa\xe7\xe3o indevida \xe9 obrigado a pedir indeniza\xe7\xe3o junto? Resposta: n\xe3o. Pode pedir s\xf3 a declara\xe7\xe3o de inexist\xeancia da d\xedvida.","Pergunta: a\xe7\xe3o meramente declarat\xf3ria pede condena\xe7\xe3o? Resposta: n\xe3o. Meramente declarat\xf3ria pede s\xf3 a declara\xe7\xe3o do juiz.","Pergunta: declarar d\xedvida inexistente depois da cobran\xe7a resolve alguma coisa? Resposta: sim. Tira o ch\xe3o da cobran\xe7a e da negativa\xe7\xe3o entre as partes.","Pergunta: a viola\xe7\xe3o apaga o interesse de declarar? Resposta: n\xe3o. A incerteza continua e a declara\xe7\xe3o continua \xfatil, por isso o art. 20 a mant\xe9m admiss\xedvel."],x.s)
C.d_e=new A.a3(C.e_,["Declarar continua cabendo, mesmo depois da viola\xe7\xe3o","\xc9 admiss\xedvel a a\xe7\xe3o meramente declarat\xf3ria, ainda que tenha ocorrido a viola\xe7\xe3o do direito. A pessoa n\xe3o perde o caminho da declara\xe7\xe3o s\xf3 porque o dano j\xe1 aconteceu.","Muita gente pensa que, depois da viola\xe7\xe3o, s\xf3 cabe cobrar indeniza\xe7\xe3o ou exigir cumprimento. O art. 20 diz o contr\xe1rio: mesmo com o direito j\xe1 violado, a a\xe7\xe3o s\xf3 de declara\xe7\xe3o continua admiss\xedvel. \xc0s vezes declarar que a d\xedvida n\xe3o existe, que o contrato acabou ou que o documento \xe9 falso resolve o problema inteiro, sem precisar de pedido condenat\xf3rio junto. A viola\xe7\xe3o n\xe3o apaga o interesse de tirar a incerteza, e a declara\xe7\xe3o pode ser o passo que destrava acordo, limpa o nome ou prepara a cobran\xe7a seguinte com a situa\xe7\xe3o j\xe1 certa.",C.cTl,C.cUp,C.crY,"metodo_leigo_cpc_lote_017_020_2026_12_20"],x.M)
C.cKX=w(["Cita\xe7\xe3o, intima\xe7\xe3o e notifica\xe7\xe3o: avisar oficialmente a pessoa no outro pa\xeds, em ato judicial ou extrajudicial.","Colheita de provas: ouvir testemunha, juntar documento e obter informa\xe7\xf5es para o processo estrangeiro ou brasileiro.","Homologa\xe7\xe3o e cumprimento de decis\xe3o: fazer a decis\xe3o estrangeira valer e ser executada no Brasil.","Medida judicial de urg\xeancia: conceder prote\xe7\xe3o r\xe1pida quando esperar causaria dano dif\xedcil de reparar.","Assist\xeancia jur\xeddica internacional: apoiar juridicamente quem precisa dentro da coopera\xe7\xe3o entre pa\xedses.","Outra medida n\xe3o proibida: qualquer medida judicial ou extrajudicial que a lei brasileira n\xe3o pro\xedba tamb\xe9m pode ser objeto."],x.s)
C.chL=w(["Art. 27. A coopera\xe7\xe3o jur\xeddica internacional ter\xe1 por objeto:","I - cita\xe7\xe3o, intima\xe7\xe3o e notifica\xe7\xe3o judicial e extrajudicial;","II - colheita de provas e obten\xe7\xe3o de informa\xe7\xf5es;","III - homologa\xe7\xe3o e cumprimento de decis\xe3o;","IV - concess\xe3o de medida judicial de urg\xeancia;","V - assist\xeancia jur\xeddica internacional;","VI - qualquer outra medida judicial ou extrajudicial n\xe3o proibida pela lei brasileira."],x.s)
C.cs6=w(["cita\xe7\xe3o: o chamado oficial para a pessoa entrar no processo e se defender.","colheita de provas: produzir e reunir prova, como ouvir testemunha e obter documento.","medida de urg\xeancia: prote\xe7\xe3o r\xe1pida do juiz antes da decis\xe3o final.","assist\xeancia jur\xeddica internacional: apoio jur\xeddico prestado na coopera\xe7\xe3o entre pa\xedses."],x.s)
C.c2B=w(["Cita\xe7\xe3o e intima\xe7\xe3o.","Notifica\xe7\xe3o judicial e extrajudicial.","Provas e informa\xe7\xf5es."],x.s)
C.cWF=new A.a3(C.bJ,["Comunicar e provar",C.c2B,"A pessoa \xe9 avisada e a prova anda."],x.M)
C.bZI=w(["Homologa\xe7\xe3o de decis\xe3o.","Cumprimento no Brasil.","Medida de urg\xeancia."],x.s)
C.cWt=new A.a3(C.bJ,["Decidir e cumprir",C.bZI,"Decis\xe3o de fora ganha efeito aqui."],x.M)
C.cBb=w(["Assist\xeancia jur\xeddica internacional.","Outra medida cab\xedvel.","Nada proibido pela lei brasileira."],x.s)
C.cWa=new A.a3(C.bJ,["Apoiar e completar",C.cBb,"A lista fecha sem abrir para o proibido."],x.M)
C.cMZ=w([C.cWF,C.cWt,C.cWa],x.J)
C.cJW=w(["cita\xe7\xe3o e intima\xe7\xe3o","colheita de provas","medida de urg\xeancia"],x.s)
C.cwP=w(["Surge uma necessidade em outro pa\xeds","O pedido entra na coopera\xe7\xe3o internacional","A medida \xe9 citada, provada ou homologada","O processo estrangeiro ou brasileiro avan\xe7a"],x.s)
C.ceO=w(["Objeto","Exemplo"],x.s)
C.cEY=w(["Comunica\xe7\xe3o","Citar pessoa que mora no Brasil"],x.s)
C.c8X=w(["Prova","Ouvir testemunha e obter informa\xe7\xe3o"],x.s)
C.cmo=w(["Decis\xe3o e urg\xeancia","Homologar decis\xe3o e proteger bem"],x.s)
C.cdY=w([C.cEY,C.c8X,C.cmo],x.E)
C.cXQ=new A.a3(C.bY,["Os objetos do art. 27",C.ceO,C.cdY],x.M)
C.cTA=new A.a3(C.fO,["Entenda o art. 27: para que serve a coopera\xe7\xe3o internacional","Cita\xe7\xe3o, prova, homologa\xe7\xe3o, urg\xeancia, assist\xeancia e outra medida n\xe3o proibida pela lei brasileira s\xe3o os objetos da coopera\xe7\xe3o.",C.cKX,C.chL,y.k,C.cs6,C.cMZ,C.cJW,C.cwP,C.cXQ],x.M)
C.ci1=w(["cita\xe7\xe3o por coopera\xe7\xe3o","contador ouvido no Brasil","defesa desde o in\xedcio"],x.s)
C.c55=w(["O processo corre no exterior","L\xedvia \xe9 citada em Recife pela coopera\xe7\xe3o","O contador presta prova no Brasil","A prova \xe9 transmitida ao juiz estrangeiro"],x.s)
C.cmh=w(["Objeto","Como aparece"],x.s)
C.clT=w(["Cita\xe7\xe3o","Envelope oficial entregue em casa"],x.s)
C.cJZ=w(["Colheita de provas","Contador ouvido no Brasil"],x.s)
C.c8j=w(["Informa\xe7\xf5es","Extratos obtidos e transmitidos"],x.s)
C.cjj=w([C.clT,C.cJZ,C.c8j],x.E)
C.cXH=new A.a3(C.bY,["No caso da L\xedvia",C.cmh,C.cjj],x.M)
C.cUo=new A.a3(C.eG,["L\xedvia mora em Recife e foi citada para responder a um processo que corre no exterior sobre uma sociedade que ela tinha com um s\xf3cio estrangeiro. A cita\xe7\xe3o chegou por coopera\xe7\xe3o jur\xeddica internacional, com o envelope oficial entregue na casa dela. Depois, o juiz estrangeiro pediu a colheita de prova de um contador que tamb\xe9m mora no Brasil e a obten\xe7\xe3o de extratos da sociedade. L\xedvia conseguiu se defender sabendo do processo desde o in\xedcio, e a prova produzida aqui foi transmitida pelo canal da coopera\xe7\xe3o, nos objetos dos incisos I e II do art. 27.","L\xedvia \xe9 citada em Recife para processo de fora",C.ci1,C.c55,C.cXH],x.M)
C.cL5=w(["Pergunta: coopera\xe7\xe3o internacional serve s\xf3 para cita\xe7\xe3o? Resposta: n\xe3o. Ela tamb\xe9m alcan\xe7a prova, homologa\xe7\xe3o, urg\xeancia, assist\xeancia e outra medida n\xe3o proibida.","Pergunta: notifica\xe7\xe3o extrajudicial entra no objeto? Resposta: sim. O inciso I fala de cita\xe7\xe3o, intima\xe7\xe3o e notifica\xe7\xe3o judicial e extrajudicial.","Pergunta: decis\xe3o estrangeira pode ser homologada e cumprida pela coopera\xe7\xe3o? Resposta: sim. Homologa\xe7\xe3o e cumprimento de decis\xe3o est\xe3o no inciso III.","Pergunta: medida urgente precisa esperar o fim do processo estrangeiro? Resposta: n\xe3o. Concess\xe3o de medida judicial de urg\xeancia \xe9 objeto pr\xf3prio do inciso IV.","Pergunta: qualquer medida imagin\xe1vel entra no inciso VI? Resposta: n\xe3o. S\xf3 medida judicial ou extrajudicial n\xe3o proibida pela lei brasileira."],x.s)
C.d_f=new A.a3(C.e_,["Citar, provar, homologar e socorrer: o objeto da coopera\xe7\xe3o","A coopera\xe7\xe3o jur\xeddica internacional tem por objeto cita\xe7\xe3o, intima\xe7\xe3o e notifica\xe7\xe3o, colheita de provas e informa\xe7\xf5es, homologa\xe7\xe3o e cumprimento de decis\xe3o, medida de urg\xeancia, assist\xeancia jur\xeddica e outra medida n\xe3o proibida pela lei brasileira.","A lista mostra para que a ponte entre pa\xedses serve. Ela alcan\xe7a atos judiciais e extrajudiciais de comunica\xe7\xe3o, busca de prova e informa\xe7\xe3o, decis\xe3o estrangeira que precisa valer e ser cumprida, urg\xeancia que n\xe3o pode esperar, assist\xeancia jur\xeddica internacional e qualquer outra medida judicial ou extrajudicial que a lei brasileira n\xe3o pro\xedba.",C.cTA,C.cUo,C.cL5,"metodo_leigo_cpc_lote_025_028_2026_12_20"],x.M)
C.cD2=w(["N\xe3o retroage: a regra nova n\xe3o alcan\xe7a o passado para desfazer o que j\xe1 foi praticado e valeu.","Aplica imediatamente: processo em curso n\xe3o espera acabar. Os atos seguintes j\xe1 seguem a norma nova.","Ato praticado fica: cita\xe7\xe3o feita, audi\xeancia realizada e prova colhida sob a lei antiga continuam v\xe1lidos.","Situa\xe7\xe3o consolidada fica: prazo encerrado, preclus\xe3o consumada e posi\xe7\xe3o processual j\xe1 adquirida n\xe3o s\xe3o reabertos pela regra nova.","Cada ato no seu tempo: \xe9 o isolamento dos atos processuais, o passado pela lei antiga e o futuro pela lei nova.","Prazo correndo pede cuidado: a contagem segue a regra que protege o ato j\xe1 iniciado, sem encurtar de surpresa o tempo de quem j\xe1 estava contando."],x.s)
C.cfJ=w(["Art. 14. A norma processual n\xe3o retroagir\xe1 e ser\xe1 aplic\xe1vel imediatamente aos processos em curso, respeitados os atos processuais praticados e as situa\xe7\xf5es jur\xeddicas consolidadas sob a vig\xeancia da norma revogada."],x.s)
C.c5W=w(["retroagir: voltar no tempo para atingir ato j\xe1 praticado, o que a norma processual nova n\xe3o faz.","aplica\xe7\xe3o imediata: a regra nova passa a valer j\xe1 nos processos em curso, para os atos seguintes.","ato processual praticado: o que j\xe1 foi feito no processo, como cita\xe7\xe3o, audi\xeancia e juntada de prova.","situa\xe7\xe3o jur\xeddica consolidada: posi\xe7\xe3o j\xe1 fechada sob a lei antiga, como prazo encerrado ou direito processual adquirido."],x.s)
C.c2S=w(["Atos praticados continuam v\xe1lidos.","Situa\xe7\xf5es consolidadas ficam protegidas.","Ningu\xe9m refaz o que j\xe1 valeu."],x.s)
C.cWl=new A.a3(C.bJ,["Passado",C.c2S,"A regra nova n\xe3o apaga a hist\xf3ria."],x.M)
C.c69=w(["Atos seguintes seguem a norma nova.","Vale j\xe1 nos processos em curso.","N\xe3o espera o processo acabar."],x.s)
C.cVX=new A.a3(C.bJ,["Futuro",C.c69,"Processo velho, regra nova daqui para frente."],x.M)
C.c9p=w(["Prazo em curso n\xe3o encurta de surpresa.","Preclus\xe3o consumada n\xe3o reabre.","Cada ato obedece \xe0 regra do seu tempo."],x.s)
C.cWH=new A.a3(C.bJ,["Cuidado",C.c9p,"Isolamento dos atos processuais."],x.M)
C.cnl=w([C.cWl,C.cVX,C.cWH],x.J)
C.cfy=w(["n\xe3o retroage","vale imediatamente","ato feito fica"],x.s)
C.cQE=w(["A norma processual nova entra em vigor","Atos j\xe1 praticados continuam valendo","Situa\xe7\xf5es consolidadas ficam protegidas","Atos seguintes seguem a regra nova"],x.s)
C.cfK=w(["Momento","Regra que vale"],x.s)
C.cMT=w(["Ato j\xe1 praticado","A lei antiga, ato respeitado"],x.s)
C.cAm=w(["Situa\xe7\xe3o consolidada","Protegida, n\xe3o reabre"],x.s)
C.cPM=w(["Ato seguinte no processo","A norma nova, imediatamente"],x.s)
C.c9s=w([C.cMT,C.cAm,C.cPM],x.E)
C.cY3=new A.a3(C.bY,["Antes e depois da regra nova",C.cfK,C.c9s],x.M)
C.cTv=new A.a3(C.fO,["Entenda o art. 14: vale j\xe1, sem voltar no tempo","A norma processual n\xe3o retroagir\xe1 e ser\xe1 aplic\xe1vel imediatamente aos processos em curso, respeitados os atos praticados e as situa\xe7\xf5es consolidadas sob a norma revogada.",C.cD2,C.cfJ,y.g,C.c5W,C.cnl,C.cfy,C.cQE,C.cY3],x.M)
C.c0_=w(["cita\xe7\xe3o j\xe1 feita","audi\xeancia respeitada","pr\xf3ximo ato na regra nova"],x.s)
C.c6E=w(["O processo de Andr\xe9 anda com cita\xe7\xe3o e audi\xeancia feitas","Entra em vigor uma norma processual nova","A construtora pede para anular os atos antigos","O juiz mant\xe9m o passado e aplica a regra nova daqui para frente"],x.s)
C.c5F=w(["Ato","Destino"],x.s)
C.cCS=w(["Cita\xe7\xe3o e audi\xeancia antigas","V\xe1lidas, sem refazer"],x.s)
C.cdo=w(["Pedido de anula\xe7\xe3o","Negado, regra n\xe3o retroage"],x.s)
C.cI8=w(["Intima\xe7\xf5es seguintes","J\xe1 na norma nova"],x.s)
C.cmu=w([C.cCS,C.cdo,C.cI8],x.E)
C.cXB=new A.a3(C.bY,["No caso do Andr\xe9",C.c5F,C.cmu],x.M)
C.cUu=new A.a3(C.eG,["O escrit\xf3rio do advogado Andr\xe9 cuidava da cobran\xe7a de um cliente contra uma construtora, e o processo j\xe1 tinha cita\xe7\xe3o feita, contesta\xe7\xe3o apresentada e audi\xeancia de concilia\xe7\xe3o realizada quando entrou em vigor uma norma processual nova mudando a forma de intima\xe7\xe3o das partes e o jeito de apresentar certa prova. A construtora pediu para anular a cita\xe7\xe3o e a audi\xeancia, dizendo que elas n\xe3o seguiam a forma nova. O juiz negou: aqueles atos foram praticados e valeram sob a norma da \xe9poca, e a regra nova n\xe3o retroage para desfaz\xea-los. Ao mesmo tempo, o juiz avisou que as intima\xe7\xf5es seguintes e a prova ainda n\xe3o apresentada j\xe1 seguiriam a norma nova, porque ela se aplica imediatamente ao processo em curso. Andr\xe9 n\xe3o precisou refazer nada do passado, mas precisou se adaptar j\xe1 para o pr\xf3ximo ato, exatamente como o art. 14 desenha.","Andr\xe9 e a regra que mudou no meio do processo",C.c0_,C.c6E,C.cXB],x.M)
C.chR=w(["Pergunta: norma processual nova s\xf3 vale para processo que come\xe7ar depois dela? Resposta: n\xe3o. Ela se aplica imediatamente aos processos em curso, para os atos seguintes.","Pergunta: ato praticado sob a lei antiga precisa ser refeito na forma nova? Resposta: n\xe3o. Os atos praticados s\xe3o respeitados, a regra nova n\xe3o retroage.","Pergunta: situa\xe7\xe3o consolidada, como prazo j\xe1 encerrado, pode ser reaberta pela lei nova? Resposta: n\xe3o. As situa\xe7\xf5es consolidadas sob a norma revogada ficam protegidas.","Pergunta: o processo em curso fica congelado na lei antiga at\xe9 terminar? Resposta: n\xe3o. S\xf3 o passado fica na lei antiga. O futuro do processo j\xe1 segue a norma nova.","Pergunta: cada ato obedece \xe0 regra do seu tempo tem nome? Resposta: sim, isolamento dos atos processuais, que \xe9 o sistema adotado pelo art. 14."],x.s)
C.d_g=new A.a3(C.e_,["Regra nova vale j\xe1, mas n\xe3o apaga o que j\xe1 foi feito","A norma processual nova n\xe3o retroage: ela se aplica imediatamente aos processos em curso, respeitados os atos j\xe1 praticados e as situa\xe7\xf5es consolidadas sob a lei revogada.","\xc9 o sistema de isolamento dos atos: cada ato do processo obedece \xe0 regra do seu tempo. O que j\xe1 foi feito e valeu continua valendo, ningu\xe9m refaz cita\xe7\xe3o, audi\xeancia ou prova s\xf3 porque a regra mudou depois. Mas o processo n\xe3o congela na lei antiga at\xe9 acabar: os atos seguintes, ainda n\xe3o praticados, j\xe1 nascem sob a norma nova, mesmo num processo que come\xe7ou anos antes. E situa\xe7\xe3o consolidada, como prazo j\xe1 encerrado ou direito processual j\xe1 adquirido, fica protegida contra a mudan\xe7a.",C.cTv,C.cUu,C.chR,"metodo_leigo_cpc_lote_013_016_2026_12_20"],x.M)
C.c5w=w(["Todos os sujeitos: a coopera\xe7\xe3o \xe9 dever do juiz, das partes, dos advogados, do Minist\xe9rio P\xfablico e dos auxiliares da Justi\xe7a.","O juiz coopera ativamente: ele esclarece d\xfavidas, pede os documentos que faltam, organiza os pontos controvertidos e avisa as partes antes de decidir algo novo.","As partes cooperam com a verdade do caso: entregam os documentos que possuem, indicam onde est\xe1 a prova e cumprem os prazos sem manobra de atraso.","O alvo \xe9 a decis\xe3o de m\xe9rito: cooperar serve para o juiz julgar o pedido de verdade, quem tem raz\xe3o na cobran\xe7a, no contrato ou no dano, e n\xe3o s\xf3 quest\xf5es de forma.","Justa e efetiva: a decis\xe3o precisa acertar o caso concreto e produzir efeito pr\xe1tico, com o pagamento, a entrega ou o cumprimento acontecendo de verdade.","Em tempo razo\xe1vel: coopera\xe7\xe3o tamb\xe9m \xe9 ritmo. Processo que demora demais perde o sentido, e quem atrasa sem motivo trabalha contra a regra."],x.s)
C.ci2=w(["Art. 6\xba. Todos os sujeitos do processo devem cooperar entre si para que se obtenha, em tempo razo\xe1vel, decis\xe3o de m\xe9rito justa e efetiva."],x.s)
C.cGp=w(["coopera\xe7\xe3o processual: o dever de todos ajudarem o processo a andar direito, cada um fazendo a sua parte com lealdade.","decis\xe3o de m\xe9rito: a decis\xe3o sobre o pedido de verdade, quem tem raz\xe3o no fundo da briga, e n\xe3o s\xf3 sobre forma ou prazo.","tempo razo\xe1vel: dura\xe7\xe3o justa do processo, sem pressa que atropela a defesa e sem demora que esvazia o direito.","decis\xe3o efetiva: decis\xe3o que produz resultado na vida real, com cumprimento, pagamento ou entrega de verdade.","pontos controvertidos: os fatos e quest\xf5es em que os dois lados discordam e que precisam de prova e decis\xe3o."],x.s)
C.c0f=w(["Juiz, autor, r\xe9u e advogados.","Minist\xe9rio P\xfablico e auxiliares da Justi\xe7a.","Ningu\xe9m assiste de camarote."],x.s)
C.cWX=new A.a3(C.eH,[C.c0f,"Todos os sujeitos, sem exce\xe7\xe3o.","Quem coopera"],x.M)
C.cal=w(["Juiz esclarece, organiza e avisa antes de decidir.","Partes entregam documentos e indicam as provas.","Prazos cumpridos, sem atraso de prop\xf3sito."],x.s)
C.cX4=new A.a3(C.eH,[C.cal,"Cooperar n\xe3o \xe9 concordar com o outro lado.","Como coopera"],x.M)
C.ccN=w(["Decis\xe3o de m\xe9rito, sobre o pedido de verdade.","Justa no caso concreto e efetiva na pr\xe1tica.","Em tempo razo\xe1vel, sem eternidade."],x.s)
C.cX5=new A.a3(C.eH,[C.ccN,"O processo existe para resolver, n\xe3o para durar.","Para qu\xea"],x.M)
C.cxh=w([C.cWX,C.cX4,C.cX5],x.J)
C.cOk=w(["todos cooperam","decis\xe3o de m\xe9rito","tempo razo\xe1vel"],x.s)
C.cJi=w(["Juiz organiza os pontos da briga","Partes entregam documentos e provas","Per\xedcia esclarece o fato decisivo","Decis\xe3o justa, efetiva e a tempo"],x.s)
C.cjR=w(["Quem","Como coopera"],x.s)
C.c03=w(["Juiz","Esclarece e organiza os pontos"],x.s)
C.cfp=w(["Partes","Entregam documentos e indicam provas"],x.s)
C.csf=w(["Advogados","Cumprem prazos sem atraso in\xfatil"],x.s)
C.c8N=w([C.c03,C.cfp,C.csf],x.E)
C.cXW=new A.a3(C.bY,["Cada um faz a sua parte",C.cjR,C.c8N],x.M)
C.cTp=new A.a3(C.fO,["Entenda o art. 6: coopera\xe7\xe3o para decidir o m\xe9rito, sem eternidade","Todos os sujeitos do processo cooperam entre si para obter, em tempo razo\xe1vel, decis\xe3o de m\xe9rito justa e efetiva.",C.c5w,C.ci2,y.d,C.cGp,C.cxh,C.cOk,C.cJi,C.cXW],x.M)
C.cj6=w(["motor queimado","per\xedcia na m\xe1quina","defeito de fabrica\xe7\xe3o"],x.s)
C.c6_=w(["A m\xe1quina de Paula para e a produ\xe7\xe3o atrasa","A ju\xedza organiza os dois pontos controvertidos","Paula e Jorge entregam documentos e a per\xedcia acontece","Jorge conserta a m\xe1quina e paga o preju\xedzo"],x.s)
C.cuJ=w(["Lado","O que entregou"],x.s)
C.chc=w(["Paula","Notas dos pedidos e manuten\xe7\xe3o"],x.s)
C.c88=w(["Jorge","Manual, laudo interno e t\xe9cnico"],x.s)
C.chC=w(["Ju\xedza","Pontos claros e decis\xe3o de m\xe9rito"],x.s)
C.cGF=w([C.chc,C.c88,C.chC],x.E)
C.cYl=new A.a3(C.bY,["No caso da Paula",C.cuJ,C.cGF],x.M)
C.cUH=new A.a3(C.eG,["Paula comprou uma m\xe1quina de costura industrial da f\xe1brica de Jorge para a sua confec\xe7\xe3o e, com tr\xeas meses de uso, o motor queimou e a produ\xe7\xe3o parou por duas semanas. Paula processou Jorge pedindo o conserto e o preju\xedzo dos pedidos atrasados, e Jorge respondeu que a m\xe1quina queimou por uso errado da equipe dela. Em vez de deixar a briga solta, a ju\xedza chamou os dois advogados, organizou os pontos controvertidos em duas perguntas claras, se o defeito era de fabrica\xe7\xe3o e qual foi o preju\xedzo real, e determinou uma per\xedcia na m\xe1quina. Paula entregou as notas dos pedidos cancelados e o registro de manuten\xe7\xe3o, Jorge entregou o manual, o laudo interno da f\xe1brica e liberou o t\xe9cnico para acompanhar a per\xedcia. Com o laudo mostrando defeito de fabrica\xe7\xe3o, a ju\xedza decidiu o m\xe9rito em poucos meses, condenando Jorge a consertar a m\xe1quina e pagar o preju\xedzo comprovado. Cada lado defendeu o seu interesse at\xe9 o fim, mas todos cooperaram para a decis\xe3o sair justa, efetiva e em tempo razo\xe1vel.","Paula, a f\xe1brica e a m\xe1quina que parou",C.cj6,C.c6_,C.cYl],x.M)
C.cpC=w(["Pergunta: cooperar significa abrir m\xe3o da pr\xf3pria defesa para ajudar o outro lado? Resposta: n\xe3o. Cada parte continua defendendo o seu interesse. Cooperar \xe9 n\xe3o atrapalhar, entregar o que tem e ajudar o caso a ser bem decidido.","Pergunta: a coopera\xe7\xe3o \xe9 dever s\xf3 das partes? Resposta: n\xe3o. Todos os sujeitos do processo devem cooperar, e o juiz tem papel ativo de esclarecer, organizar e avisar as partes.","Pergunta: decis\xe3o de m\xe9rito \xe9 qualquer decis\xe3o do juiz? Resposta: n\xe3o. M\xe9rito \xe9 o fundo do pedido, quem tem raz\xe3o na briga. Decis\xe3o s\xf3 sobre forma ou prazo n\xe3o resolve o m\xe9rito.","Pergunta: tempo razo\xe1vel quer dizer processo o mais r\xe1pido poss\xedvel, mesmo atropelando a defesa? Resposta: n\xe3o. Razo\xe1vel \xe9 o equil\xedbrio, sem pressa que cala um lado e sem demora que faz o direito perder o sentido.","Pergunta: se uma parte esconde documento e atrasa de prop\xf3sito, ela fere s\xf3 a boa-f\xe9? Resposta: fere a boa-f\xe9 do art. 5 e tamb\xe9m o dever de coopera\xe7\xe3o do art. 6, pois trabalha contra a decis\xe3o justa e a tempo."],x.s)
C.d_h=new A.a3(C.e_,["Todos remam juntos para a decis\xe3o sair justa e a tempo","Juiz, autor, r\xe9u, advogados e auxiliares devem cooperar entre si para o processo chegar, em tempo razo\xe1vel, a uma decis\xe3o de m\xe9rito justa e que funcione na vida real.","Cooperar n\xe3o \xe9 abrir m\xe3o da pr\xf3pria defesa nem concordar com o outro lado. \xc9 cada um fazer a sua parte para o caso andar direito: o juiz esclarece o que est\xe1 confuso e organiza os pontos da briga, as partes entregam os documentos que t\xeam, indicam as provas de verdade e n\xe3o criam atraso in\xfatil. Quando todos cooperam, o juiz decide sobre o m\xe9rito, que \xe9 o pedido de verdade, em vez de o processo morrer em discuss\xf5es de forma e prazo.",C.cTp,C.cUH,C.cpC,"metodo_leigo_cpc_lote_005_008_2026_12_20"],x.M)
C.c4f=w(["A Constitui\xe7\xe3o vem primeiro: ela \xe9 a lei maior e nenhuma regra do processo pode passar por cima dela.","O CPC organiza o caminho: prazos, audi\xeancias, provas e decis\xf5es seguem o C\xf3digo, sempre lidos com a Constitui\xe7\xe3o ao lado.","Ser ouvido \xe9 direito: ningu\xe9m perde uma causa sem ter chance de falar, apresentar prova e se defender.","Igualdade entre os lados: o juiz trata autor e r\xe9u com as mesmas oportunidades, sem favorecer um deles.","Decis\xe3o precisa de motivo: o juiz explica por que decidiu, para a parte entender e poder recorrer.","Se o processo fere a Constitui\xe7\xe3o: a decis\xe3o pode ser anulada e o ato refeito do jeito certo."],x.s)
C.c5E=w(["Art. 1\xba. O processo civil ser\xe1 ordenado, disciplinado e interpretado conforme os valores e as normas fundamentais estabelecidos na Constitui\xe7\xe3o da Rep\xfablica Federativa do Brasil, observando-se as disposi\xe7\xf5es deste C\xf3digo."],x.s)
C.cd2=w(["valores e normas fundamentais: as garantias grandes da Constitui\xe7\xe3o, como igualdade, defesa e devido processo legal.","devido processo legal: ningu\xe9m perde direito sem um processo justo, com chance de se defender.","contradit\xf3rio: o direito de saber o que o outro lado disse e responder antes da decis\xe3o.","ampla defesa: poder usar os meios legais para se defender, com advogado, provas e recursos."],x.s)
C.cPy=w(["Constitui\xe7\xe3o primeiro","ser ouvido","se defender","igualdade"],x.s)
C.cvj=w(["A Constitui\xe7\xe3o fixa as garantias","O CPC organiza o caminho do processo","Cada regra \xe9 lida conforme a Constitui\xe7\xe3o","Ato que fere a garantia pode ser anulado"],x.s)
C.cfz=w(["Pe\xe7a","Papel"],x.s)
C.clG=w(["Constitui\xe7\xe3o","Fixa os direitos e mede o processo"],x.s)
C.cqD=w(["CPC","Organiza prazos, audi\xeancia e provas"],x.s)
C.cj8=w(["Juiz","Aplica os dois juntos, ouvindo os lados"],x.s)
C.c39=w([C.clG,C.cqD,C.cj8],x.E)
C.cXw=new A.a3(C.bY,["A r\xe9gua e o caminho",C.cfz,C.c39],x.M)
C.cKu=w(["A Constitui\xe7\xe3o mede o processo inteiro.","Regra do CPC se l\xea conforme ela."],x.s)
C.cWd=new A.a3(C.bJ,["A r\xe9gua",C.cKu,"Constitui\xe7\xe3o primeiro, C\xf3digo depois."],x.M)
C.c_Z=w(["Ser ouvido e se defender.","Igualdade de oportunidades entre os lados."],x.s)
C.cWm=new A.a3(C.bJ,["Direitos no caminho",C.c_Z,"Ningu\xe9m \xe9 calado no processo."],x.M)
C.ccr=w(["Ato contr\xe1rio \xe0 Constitui\xe7\xe3o pode cair.","A decis\xe3o pode ser anulada e refeita."],x.s)
C.cWD=new A.a3(C.bJ,["Se ferir",C.ccr,"Processo injusto n\xe3o se sustenta."],x.M)
C.cOf=w([C.cWd,C.cWm,C.cWD],x.J)
C.cZN=new A.a3(C.GV,["Entenda o art. 1: a Constitui\xe7\xe3o manda no processo","Ordenar, disciplinar e interpretar o processo civil sempre passa pelos valores e pelas normas fundamentais da Constitui\xe7\xe3o.",C.c4f,C.c5E,y.d,C.cd2,C.cPy,C.cvj,C.cXw,C.cOf],x.M)
C.cbp=w(["ser ouvida","mostrar os comprovantes","igualdade entre os lados"],x.s)
C.c22=w(["O fornecedor cobra a d\xedvida na Justi\xe7a","Na audi\xeancia, L\xfacia \xe9 cortada toda vez que tenta falar","A garantia de ser ouvida \xe9 ferida","L\xfacia recorre e o ato pode ser anulado e refeito"],x.s)
C.ccF=w(["Lado","Direito"],x.s)
C.c4v=w(["Fornecedor","Ser ouvido e apresentar a cobran\xe7a"],x.s)
C.ciu=w(["L\xfacia","Ser ouvida e mostrar os comprovantes"],x.s)
C.c6O=w(["Juiz","Ouvir os dois com igualdade"],x.s)
C.cIx=w([C.c4v,C.ciu,C.c6O],x.E)
C.cY0=new A.a3(C.bY,["Na audi\xeancia da L\xfacia",C.ccF,C.cIx],x.M)
C.cYT=new A.a3(C.GX,["L\xfacia quer ser ouvida na sua causa","L\xfacia tem uma lojinha e foi processada por um fornecedor que cobra uma d\xedvida que ela diz j\xe1 ter pago. Na audi\xeancia, o juiz ouve o fornecedor com calma, mas corta L\xfacia toda vez que ela tenta mostrar os comprovantes de pagamento e encerra sem deixar ela falar. Isso fere o art. 1: o processo precisa respeitar a Constitui\xe7\xe3o, que garante a L\xfacia ser ouvida, se defender e ser tratada com igualdade. L\xfacia pode recorrer mostrando que foi calada, e a decis\xe3o tomada sem ouvir o lado dela pode ser anulada para o ato ser refeito ouvindo os dois lados.",C.cbp,C.c22,C.cY0],x.M)
C.cpS=w(["Pergunta: o CPC manda sozinho, sem olhar a Constitui\xe7\xe3o? Resposta: n\xe3o. Ele \xe9 ordenado, disciplinado e interpretado conforme a Constitui\xe7\xe3o.","Pergunta: o juiz pode decidir sem ouvir um dos lados para andar mais r\xe1pido? Resposta: n\xe3o. Ser ouvido e se defender \xe9 garantia constitucional.","Pergunta: igualdade no processo \xe9 tratar os dois lados sempre id\xeantico? Resposta: \xe9 dar oportunidades iguais, corrigindo desigualdade real quando a lei manda.","Pergunta: decis\xe3o sem motivo vale se o juiz tiver certeza? Resposta: n\xe3o. A decis\xe3o precisa ser fundamentada para a parte entender e recorrer.","Pergunta: ato do processo que fere a Constitui\xe7\xe3o fica valendo? Resposta: pode ser anulado, porque a Constitui\xe7\xe3o \xe9 a lei maior."],x.s)
C.d_i=new A.a3(C.e_,["O processo segue a Constitui\xe7\xe3o, do come\xe7o ao fim","O C\xf3digo de Processo Civil n\xe3o manda sozinho. Ele \xe9 lido e aplicado conforme a Constitui\xe7\xe3o, respeitando direitos como ser ouvido, se defender e ser tratado com igualdade.","Se uma regra do processo for aplicada de um jeito que cala uma das partes, impede a defesa ou trata os dois lados de forma desigual sem motivo, esse jeito est\xe1 errado. A Constitui\xe7\xe3o \xe9 a r\xe9gua que mede o processo inteiro.",C.cZN,C.cYT,C.cpS,"metodo_leigo_piloto_cpc_art1_mason_2026_12_20"],x.M)
C.c4u=w(["Art. 12. Os ju\xedzes e os tribunais atender\xe3o, preferencialmente, \xe0 ordem cronol\xf3gica de conclus\xe3o para proferir senten\xe7a ou ac\xf3rd\xe3o.","\xa7 1\xba A lista de processos aptos a julgamento dever\xe1 estar permanentemente \xe0 disposi\xe7\xe3o para consulta p\xfablica em cart\xf3rio e na rede mundial de computadores.","\xa7 2\xba Est\xe3o exclu\xeddos da regra do caput :","I - as senten\xe7as proferidas em audi\xeancia, homologat\xf3rias de acordo ou de improced\xeancia liminar do pedido;","II - o julgamento de processos em bloco para aplica\xe7\xe3o de tese jur\xeddica firmada em julgamento de casos repetitivos;","III - o julgamento de recursos repetitivos ou de incidente de resolu\xe7\xe3o de demandas repetitivas;","IV - as decis\xf5es proferidas com base nos arts. 485 e 932;","V - o julgamento de embargos de declara\xe7\xe3o;","VI - o julgamento de agravo interno;","VII - as prefer\xeancias legais e as metas estabelecidas pelo Conselho Nacional de Justi\xe7a;","VIII - os processos criminais, nos \xf3rg\xe3os jurisdicionais que tenham compet\xeancia penal;","IX - a causa que exija urg\xeancia no julgamento, assim reconhecida por decis\xe3o fundamentada.","\xa7 3\xba Ap\xf3s elabora\xe7\xe3o de lista pr\xf3pria, respeitar-se-\xe1 a ordem cronol\xf3gica das conclus\xf5es entre as prefer\xeancias legais.","\xa7 4\xba Ap\xf3s a inclus\xe3o do processo na lista de que trata o \xa7 1\xba, o requerimento formulado pela parte n\xe3o altera a ordem cronol\xf3gica para a decis\xe3o, exceto quando implicar a reabertura da instru\xe7\xe3o ou a convers\xe3o do julgamento em dilig\xeancia.","\xa7 5\xba Decidido o requerimento previsto no \xa7 4\xba, o processo retornar\xe1 \xe0 mesma posi\xe7\xe3o em que anteriormente se encontrava na lista.","\xa7 6\xba Ocupar\xe1 o primeiro lugar na lista prevista no \xa7 1\xba ou, conforme o caso, no \xa7 3\xba, o processo que:","I - tiver sua senten\xe7a ou ac\xf3rd\xe3o anulado, salvo quando houver necessidade de realiza\xe7\xe3o de dilig\xeancia ou de complementa\xe7\xe3o da instru\xe7\xe3o;","II - se enquadrar na hip\xf3tese do art. 1.040, inciso II."],x.s)
C.cGW=w(["A fila \xe9 pela conclus\xe3o: ju\xedzes e tribunais atendem preferencialmente \xe0 ordem cronol\xf3gica em que os processos ficaram prontos para senten\xe7a ou ac\xf3rd\xe3o, e a lista dos aptos a julgamento fica permanentemente dispon\xedvel para consulta p\xfablica em cart\xf3rio e na rede mundial de computadores.","Nove exclus\xf5es podem passar na frente: senten\xe7as em audi\xeancia, homologat\xf3rias de acordo ou de improced\xeancia liminar do pedido; julgamento em bloco para aplicar tese de casos repetitivos; recursos repetitivos e incidente de resolu\xe7\xe3o de demandas repetitivas; decis\xf5es dos arts. 485 e 932; embargos de declara\xe7\xe3o; agravo interno; prefer\xeancias legais e metas do Conselho Nacional de Justi\xe7a; processos criminais nos \xf3rg\xe3os com compet\xeancia penal; e causa urgente assim reconhecida por decis\xe3o fundamentada.","Prefer\xeancia legal tem fila pr\xf3pria: depois de elaborada a lista pr\xf3pria das prefer\xeancias, respeita-se a ordem cronol\xf3gica das conclus\xf5es tamb\xe9m entre elas, para um preferencial n\xe3o furar o outro sem crit\xe9rio.","Pedido novo n\xe3o compra lugar: depois que o processo entra na lista, requerimento da parte n\xe3o altera a ordem cronol\xf3gica, exceto quando implicar reabertura da instru\xe7\xe3o ou convers\xe3o do julgamento em dilig\xeancia.","Quem sai para dilig\xeancia volta ao mesmo lugar: decidido o requerimento que reabriu a instru\xe7\xe3o ou converteu o julgamento em dilig\xeancia, o processo retorna \xe0 mesma posi\xe7\xe3o que ocupava antes na lista.","Primeiro lugar em dois casos: ocupa o primeiro lugar da lista o processo com senten\xe7a ou ac\xf3rd\xe3o anulado, salvo se precisar de dilig\xeancia ou complementa\xe7\xe3o da instru\xe7\xe3o, e tamb\xe9m o processo enquadrado no art. 1.040, inciso II, o reexame pelo tribunal de origem depois da tese firmada em recurso repetitivo."],x.s)
C.cv1=w(["Ordem cronol\xf3gica de conclus\xe3o para senten\xe7a ou ac\xf3rd\xe3o.","Lista p\xfablica em cart\xf3rio e na internet."],x.s)
C.cWQ=new A.a3(C.eH,[C.cv1,"Quem ficou pronto primeiro, julga primeiro.","A fila"],x.M)
C.cxq=w(["Acordo homologado, improced\xeancia liminar e senten\xe7a em audi\xeancia.","Repetitivos, embargos de declara\xe7\xe3o e agravo interno.","Prefer\xeancias legais, metas do CNJ, criminais e urg\xeancia fundamentada."],x.s)
C.cWW=new A.a3(C.eH,[C.cxq,"S\xf3 as exclus\xf5es escritas furam a fila.","Quem passa na frente"],x.M)
C.cDE=w(["Pedido novo n\xe3o muda a posi\xe7\xe3o, salvo reabertura da instru\xe7\xe3o ou dilig\xeancia.","Depois da dilig\xeancia, volta \xe0 mesma posi\xe7\xe3o.","Senten\xe7a anulada e hip\xf3tese do art. 1.040, inciso II, v\xe3o ao primeiro lugar."],x.s)
C.cX9=new A.a3(C.eH,[C.cDE,"Ningu\xe9m perde o lugar por pedir.","Lugar protegido"],x.M)
C.ckP=w([C.cWQ,C.cWW,C.cX9],x.J)
C.cGe=w(["conclus\xe3o: o momento em que o processo, j\xe1 pronto, chega ao juiz ou relator para senten\xe7a ou ac\xf3rd\xe3o. \xc9 dessa data que a fila conta.","ordem cronol\xf3gica: julgar na sequ\xeancia do tempo, quem ficou pronto primeiro \xe9 decidido primeiro, de prefer\xeancia.","lista de processos aptos a julgamento: a fila p\xfablica dos processos prontos para decis\xe3o, consult\xe1vel em cart\xf3rio e na internet.","prefer\xeancias legais: prioridades que a lei d\xe1 a certas pessoas ou causas, organizadas em lista pr\xf3pria com ordem cronol\xf3gica entre elas.","convers\xe3o do julgamento em dilig\xeancia: pausa no julgamento para colher uma prova ou esclarecer um ponto antes de decidir.","casos repetitivos: muitos processos iguais sobre a mesma quest\xe3o, julgados com uma tese \xfanica que depois \xe9 aplicada em bloco."],x.s)
C.cw5=w(["ordem cronol\xf3gica de conclus\xe3o","lista p\xfablica","exclus\xf5es escritas na lei"],x.s)
C.cxL=w(["O processo fica concluso para senten\xe7a","Entra na lista p\xfablica de julgamento","Exclus\xf5es da lei podem passar na frente","Senten\xe7a sai na ordem da fila"],x.s)
C.ca4=w(["Situa\xe7\xe3o","Lugar"],x.s)
C.c_N=w(["Processo concluso","Na ordem cronol\xf3gica da lista"],x.s)
C.cMG=w(["Acordo, urg\xeancia e prefer\xeancias","Exclu\xeddos da fila comum"],x.s)
C.c6D=w(["Senten\xe7a anulada","Primeiro lugar da lista"],x.s)
C.c6c=w([C.c_N,C.cMG,C.c6D],x.E)
C.cXx=new A.a3(C.bY,["A fila da senten\xe7a",C.ca4,C.c6c],x.M)
C.cUf=new A.a3(C.GW,[y.d,C.c4u,C.cGW,C.ckP,"Ordem cronol\xf3gica de conclus\xe3o para senten\xe7a ou ac\xf3rd\xe3o, com lista p\xfablica, exclus\xf5es expressas, prefer\xeancias em lista pr\xf3pria e retorno ao primeiro lugar nas hip\xf3teses previstas.",C.cGe,"Entenda o art. 12: fila p\xfablica para sentenciar",C.cw5,C.cxL,C.cXx],x.M)
C.c2L=w(["lista consultada pela internet","dilig\xeancia sem perder o lugar","senten\xe7a anulada volta ao topo"],x.s)
C.c2z=w(["O processo de Carlos fica concluso","Ele acompanha a lista p\xfablica","A dilig\xeancia pausa e ele volta \xe0 mesma posi\xe7\xe3o","Anulada a senten\xe7a, ele vai ao primeiro lugar"],x.s)
C.cDa=w(["Momento","Posi\xe7\xe3o"],x.s)
C.c5i=w(["Conclus\xe3o para senten\xe7a","Entra na lista p\xfablica"],x.s)
C.c8y=w(["Pedido de pressa","N\xe3o muda o lugar"],x.s)
C.czC=w(["Senten\xe7a anulada","Primeiro lugar para nova decis\xe3o"],x.s)
C.cv4=w([C.c5i,C.c8y,C.czC],x.E)
C.cXR=new A.a3(C.bY,["Na fila do Carlos",C.cDa,C.cv4],x.M)
C.cUr=new A.a3(C.eG,["Carlos processou a construtora que atrasou a entrega do apartamento dele e, depois da audi\xeancia e das provas, o processo ficou concluso para senten\xe7a, entrando na lista p\xfablica que ele passou a consultar pela internet. Carlos viu outros casos serem decididos antes do dele sem que isso fosse furo de fila: uma vizinha fechou acordo em audi\xeancia e teve a senten\xe7a homologat\xf3ria na hora, um pedido sem fundamento foi julgado improcedente liminarmente, dezenas de processos iguais sobre a mesma taxa foram decididos em bloco com a tese dos casos repetitivos, um recurso repetitivo e um incidente de resolu\xe7\xe3o de demandas repetitivas foram julgados pelo tribunal, decis\xf5es de extin\xe7\xe3o e decis\xf5es do relator sa\xedram pelos arts. 485 e 932, embargos de declara\xe7\xe3o e um agravo interno foram resolvidos fora da fila, uma idosa com prefer\xeancia legal e uma meta do Conselho Nacional de Justi\xe7a avan\xe7aram, um processo criminal da mesma vara com compet\xeancia penal foi julgado antes e um caso de urg\xeancia, reconhecida em decis\xe3o fundamentada, passou na frente. Entre os preferenciais, Carlos percebeu que tamb\xe9m havia ordem: a lista pr\xf3pria respeitava a cronologia das conclus\xf5es. Ele apresentou um requerimento pedindo pressa e o lugar dele n\xe3o mudou, porque pedido da parte n\xe3o altera a ordem. Quando o juiz converteu o julgamento em dilig\xeancia para ouvir uma testemunha que faltava, o processo saiu da fila por um tempo e, decidida a dilig\xeancia, voltou exatamente \xe0 mesma posi\xe7\xe3o. No fim, a senten\xe7a saiu, a construtora recorreu e o tribunal anulou a decis\xe3o por falta de fundamenta\xe7\xe3o: sem necessidade de nova prova, o processo de Carlos ocupou o primeiro lugar da lista para a nova senten\xe7a, do mesmo jeito que aconteceria com um caso enquadrado no art. 1.040, inciso II, voltando para reexame depois de tese firmada em recurso repetitivo.","Carlos acompanha o lugar dele na lista",C.c2L,C.c2z,C.cXR],x.M)
C.cd0=w(["Pergunta: a ordem cronol\xf3gica \xe9 absoluta, sem nenhuma exce\xe7\xe3o? Resposta: n\xe3o. Ela \xe9 preferencial e o \xa7 2\xba exclui nove grupos, como acordo homologado, embargos de declara\xe7\xe3o, prefer\xeancias legais e urg\xeancia fundamentada.","Pergunta: a fila conta da data em que a a\xe7\xe3o foi protocolada? Resposta: n\xe3o. Conta da conclus\xe3o, quando o processo ficou pronto para senten\xe7a ou ac\xf3rd\xe3o nas m\xe3os do juiz ou do relator.","Pergunta: apresentar um requerimento pedindo pressa faz o processo andar na lista? Resposta: n\xe3o. Depois da inclus\xe3o na lista, o requerimento n\xe3o altera a ordem, exceto se implicar reabertura da instru\xe7\xe3o ou convers\xe3o do julgamento em dilig\xeancia, e nesse caso o processo depois retorna \xe0 mesma posi\xe7\xe3o.","Pergunta: quem tem prefer\xeancia legal fura at\xe9 os outros preferenciais mais antigos? Resposta: n\xe3o. Elaborada a lista pr\xf3pria, respeita-se a ordem cronol\xf3gica das conclus\xf5es entre as prefer\xeancias legais.","Pergunta: senten\xe7a anulada volta para o fim da fila? Resposta: n\xe3o. O processo ocupa o primeiro lugar da lista, salvo se houver necessidade de dilig\xeancia ou complementa\xe7\xe3o da instru\xe7\xe3o. O mesmo primeiro lugar vale para a hip\xf3tese do art. 1.040, inciso II."],x.s)
C.d_j=new A.a3(C.e_,["Senten\xe7a na ordem da fila, sem furar sem motivo","Ju\xedzes e tribunais devem sentenciar e julgar seguindo, de prefer\xeancia, a ordem cronol\xf3gica em que os processos ficaram prontos para decis\xe3o. A lista de espera \xe9 p\xfablica, e s\xf3 os casos que a pr\xf3pria regra exclui podem passar na frente.","A fila conta da conclus\xe3o, o momento em que o processo chega pronto \xe0s m\xe3os do juiz ou do relator para senten\xe7a ou ac\xf3rd\xe3o. Quem concluiu primeiro, em regra, \xe9 julgado primeiro, e qualquer pessoa pode consultar a lista no cart\xf3rio e na internet. As exclus\xf5es cobrem decis\xf5es que nascem prontas ou urgentes, como acordo homologado, embargos de declara\xe7\xe3o, prefer\xeancias legais, metas do Conselho Nacional de Justi\xe7a e urg\xeancia reconhecida em decis\xe3o fundamentada. Pedido novo da parte n\xe3o muda o lugar na fila, salvo se reabrir a instru\xe7\xe3o ou virar dilig\xeancia, e processo com senten\xe7a anulada ou na hip\xf3tese do art. 1.040, inciso II, volta para o primeiro lugar.",C.cUf,C.cUr,C.cd0,"metodo_leigo_cpc_lote_009_012_2026_12_20"],x.M)
C.c4J=w(["Art. 11. Todos os julgamentos dos \xf3rg\xe3os do Poder Judici\xe1rio ser\xe3o p\xfablicos, e fundamentadas todas as decis\xf5es, sob pena de nulidade.","Par\xe1grafo \xfanico. Nos casos de segredo de justi\xe7a, pode ser autorizada a presen\xe7a somente das partes, de seus advogados, de defensores p\xfablicos ou do Minist\xe9rio P\xfablico."],x.s)
C.c24=w(["Julgamento p\xfablico \xe9 a regra: qualquer pessoa pode entrar na sala, assistir \xe0 sess\xe3o e acompanhar o que os julgadores decidem.","Publicidade protege todo mundo: com a porta aberta, a sociedade fiscaliza a Justi\xe7a e as partes sabem que nada foi combinado escondido.","Toda decis\xe3o tem fundamento: o juiz escreve os motivos de fato e de direito que levaram \xe0quele resultado, enfrentando os argumentos capazes de mudar a conclus\xe3o.","Sem fundamento, a decis\xe3o \xe9 nula: a falta de explica\xe7\xe3o n\xe3o \xe9 detalhe de estilo, \xe9 defeito grave que derruba a decis\xe3o.","Segredo de justi\xe7a fecha a porta: nos casos que a lei protege, como muitos de fam\xedlia e de intimidade, pode ser autorizada s\xf3 a presen\xe7a das partes, dos advogados, dos defensores p\xfablicos e do Minist\xe9rio P\xfablico.","Segredo n\xe3o dispensa fundamento: mesmo com a sala fechada, a decis\xe3o continua precisando explicar os motivos para quem tem acesso ao processo."],x.s)
C.cwq=w(["Qualquer pessoa assiste ao julgamento.","A sociedade fiscaliza a Justi\xe7a trabalhando."],x.s)
C.cX_=new A.a3(C.eH,[C.cwq,"Justi\xe7a escondida n\xe3o \xe9 a regra.","Porta aberta"],x.M)
C.cqs=w(["Toda decis\xe3o explica o porqu\xea.","Sem fundamento, a decis\xe3o \xe9 nula."],x.s)
C.cX3=new A.a3(C.eH,[C.cqs,"Decidir sem explicar n\xe3o vale.","Motivo escrito"],x.M)
C.ccp=w(["S\xf3 partes, advogados, defensores p\xfablicos e Minist\xe9rio P\xfablico podem estar presentes.","O fundamento continua obrigat\xf3rio."],x.s)
C.cWU=new A.a3(C.eH,[C.ccp,"Fecha a porta, n\xe3o apaga o motivo.","Segredo de justi\xe7a"],x.M)
C.cs2=w([C.cX_,C.cX3,C.cWU],x.J)
C.c9w=w(["julgamento p\xfablico: sess\xe3o aberta, que qualquer pessoa pode assistir e acompanhar.","decis\xe3o fundamentada: decis\xe3o que escreve os motivos de fato e de direito do resultado.","nulidade: defeito grave que faz a decis\xe3o cair e precisar ser refeita.","segredo de justi\xe7a: prote\xe7\xe3o que restringe o acesso ao processo e \xe0 sala de julgamento nos casos previstos em lei.","\xf3rg\xe3os do Poder Judici\xe1rio: ju\xedzes, tribunais e demais \xf3rg\xe3os que julgam causas."],x.s)
C.c_O=w(["julgamento p\xfablico","decis\xe3o fundamentada","sem fundamento \xe9 nula"],x.s)
C.cyG=w(["A sess\xe3o acontece de porta aberta","Advogados e partes s\xe3o ouvidos","O juiz decide escrevendo os motivos","Quem perde entende e pode recorrer"],x.s)
C.cgZ=w(["Regra","Efeito"],x.s)
C.cox=w(["Publicidade","Qualquer pessoa assiste ao julgamento"],x.s)
C.ceI=w(["Fundamenta\xe7\xe3o","Motivos de fato e de direito escritos"],x.s)
C.c7f=w(["Segredo de justi\xe7a","Sala restrita, fundamento continua"],x.s)
C.c7E=w([C.cox,C.ceI,C.c7f],x.E)
C.cY6=new A.a3(C.bY,["Porta e motivo",C.cgZ,C.c7E],x.M)
C.cUh=new A.a3(C.GW,[y.d,C.c4J,C.c24,C.cs2,"Julgamentos p\xfablicos e decis\xf5es fundamentadas, sob pena de nulidade, com presen\xe7a restrita apenas nos casos de segredo de justi\xe7a.",C.c9w,"Entenda o art. 11: porta aberta e motivo escrito",C.c_O,C.cyG,C.cY6],x.M)
C.cKA=w(["porta aberta no f\xf3rum","motivos escritos na senten\xe7a","guarda em segredo de justi\xe7a"],x.s)
C.bZC=w(["Fernanda entra e assiste ao julgamento","A ju\xedza explica provas, laudo e lei","Quem perdeu l\xea os motivos e recorre","Na guarda da prima, a sala fecha e o fundamento fica"],x.s)
C.coK=w(["Caso","Como foi"],x.s)
C.cAo=w(["Indeniza\xe7\xe3o","P\xfablico, com Fernanda na plateia"],x.s)
C.cbR=w(["Guarda dos filhos","Segredo, s\xf3 pessoas autorizadas"],x.s)
C.cmB=w(["As duas decis\xf5es","Fundamentadas, sob pena de nulidade"],x.s)
C.cQz=w([C.cAo,C.cbR,C.cmB],x.E)
C.cXF=new A.a3(C.bY,["Nos dois julgamentos",C.coK,C.cQz],x.M)
C.cUF=new A.a3(C.eG,["Fernanda \xe9 estudante de Direito e foi assistir, como qualquer pessoa do p\xfablico, ao julgamento de uma a\xe7\xe3o de indeniza\xe7\xe3o no f\xf3rum da cidade dela. A porta da sala estava aberta, ela sentou nos bancos do fundo e acompanhou os advogados falando e a ju\xedza decidindo. Na senten\xe7a, a ju\xedza n\xe3o escreveu s\xf3 o resultado: explicou quais provas convenceram, por que um laudo valeu mais que o outro e qual lei sustentava a condena\xe7\xe3o, de modo que quem perdeu entendeu os motivos e p\xf4de recorrer apontando onde discordava. Meses depois, Fernanda acompanhou a prima num processo de guarda dos filhos que tramitava em segredo de justi\xe7a. Dessa vez, a porta ficou fechada para o p\xfablico e s\xf3 entraram as partes, os advogados e o promotor de justi\xe7a, para proteger a intimidade das crian\xe7as. Mesmo assim, a decis\xe3o sobre a guarda veio escrita com todos os motivos, porque segredo fecha a sala, mas n\xe3o dispensa o fundamento. Se a ju\xedza tivesse decidido qualquer um dos dois casos sem explicar o porqu\xea, a decis\xe3o seria nula.","Fernanda assiste ao julgamento e l\xea os motivos",C.cKA,C.bZC,C.cXF],x.M)
C.ceg=w(["Pergunta: julgamento p\xfablico quer dizer que todo processo pode ser exposto sem limite? Resposta: n\xe3o. Nos casos de segredo de justi\xe7a, a presen\xe7a pode ficar restrita \xe0s partes, advogados, defensores p\xfablicos e Minist\xe9rio P\xfablico.","Pergunta: decis\xe3o sem fundamento vale se o resultado estiver certo? Resposta: n\xe3o. Todas as decis\xf5es devem ser fundamentadas, sob pena de nulidade, mesmo quando o julgador tem certeza do resultado.","Pergunta: no segredo de justi\xe7a, o juiz pode decidir sem explicar os motivos? Resposta: n\xe3o. O segredo restringe quem assiste e quem acessa, mas a fundamenta\xe7\xe3o continua obrigat\xf3ria.","Pergunta: quem pode estar presente num julgamento em segredo de justi\xe7a? Resposta: somente as partes, seus advogados, defensores p\xfablicos ou o Minist\xe9rio P\xfablico, quando autorizada essa presen\xe7a restrita.","Pergunta: fundamentar \xe9 repetir o texto da lei na decis\xe3o? Resposta: n\xe3o. \xc9 explicar os motivos do caso concreto, ligando os fatos e as provas \xe0 conclus\xe3o, enfrentando os argumentos importantes das partes."],x.s)
C.d_k=new A.a3(C.e_,["Julgamento \xe0s claras e decis\xe3o explicada","Todo julgamento do Poder Judici\xe1rio \xe9 p\xfablico e toda decis\xe3o precisa ser fundamentada, com os motivos escritos. Decis\xe3o sem fundamento \xe9 nula. S\xf3 nos casos de segredo de justi\xe7a a presen\xe7a na sala pode ficar restrita \xe0s pessoas autorizadas.","Publicidade quer dizer que qualquer pessoa pode assistir ao julgamento e saber o que foi decidido, para a Justi\xe7a n\xe3o trabalhar escondida. Fundamenta\xe7\xe3o quer dizer que o juiz explica por que decidiu daquele jeito, enfrentando os argumentos importantes das partes. No segredo de justi\xe7a, como em muitos casos de fam\xedlia, a porta fecha para o p\xfablico, mas a decis\xe3o continua precisando de fundamento do mesmo jeito.",C.cUh,C.cUF,C.ceg,"metodo_leigo_cpc_lote_009_012_2026_12_20"],x.M)
C.cGo=w(["Art. 9\xba. N\xe3o se proferir\xe1 decis\xe3o contra uma das partes sem que ela seja previamente ouvida.","Par\xe1grafo \xfanico. O disposto no caput n\xe3o se aplica:","I - \xe0 tutela provis\xf3ria de urg\xeancia;","II - \xe0s hip\xf3teses de tutela da evid\xeancia previstas no art. 311, incisos II e III;","III - \xe0 decis\xe3o prevista no art. 701."],x.s)
C.c9b=w(["A regra \xe9 ouvir antes: se a decis\xe3o vai prejudicar uma das partes, ela precisa ter sido chamada a falar antes de a decis\xe3o sair.","Oitiva de verdade, n\xe3o de faz de conta: a pessoa precisa saber do que est\xe1 sendo acusada ou cobrada e ter prazo e meio para responder e apresentar prova.","Primeira exce\xe7\xe3o, a urg\xeancia: na tutela provis\xf3ria de urg\xeancia, quando esperar pode causar dano grave ou fazer o direito desaparecer, o juiz pode decidir na hora e ouvir a outra parte logo depois.","Segunda exce\xe7\xe3o, a evid\xeancia dos incisos II e III do art. 311: cabe decidir antes quando fica caracterizado abuso do direito de defesa ou prop\xf3sito de enrolar, e tamb\xe9m no pedido de devolu\xe7\xe3o de bem fundado em prova documental de contrato de dep\xf3sito, com ordem de entrega do objeto guardado sob pena de multa.","Terceira exce\xe7\xe3o, a monit\xf3ria do art. 701: havendo prova escrita sem for\xe7a de t\xedtulo executivo, o juiz expede de in\xedcio o mandado de pagamento, de entrega de coisa ou de cumprimento de obriga\xe7\xe3o de fazer ou n\xe3o fazer, e o r\xe9u se defende depois, por embargos.","Fora dessas tr\xeas, n\xe3o tem atalho: decis\xe3o contra quem nunca foi ouvido fere o contradit\xf3rio e pode ser anulada, para o ato ser refeito com a oitiva que faltou."],x.s)
C.cAb=w(["Decis\xe3o contra uma parte s\xf3 depois de ouvi-la.","Ela conhece o pedido e pode responder e provar."],x.s)
C.cWV=new A.a3(C.eH,[C.cAb,"Primeiro ouve, depois decide.","A regra"],x.M)
C.cgj=w(["Urg\xeancia que n\xe3o pode esperar a resposta.","Evid\xeancia dos incisos II e III do art. 311.","Mandado inicial da monit\xf3ria, do art. 701."],x.s)
C.cWY=new A.a3(C.eH,[C.cgj,"Exce\xe7\xe3o fechada, n\xe3o \xe9 carta branca.","As tr\xeas exce\xe7\xf5es"],x.M)
C.cmX=w(["A parte atingida \xe9 ouvida logo em seguida.","Na monit\xf3ria, a defesa vem por embargos."],x.s)
C.cWT=new A.a3(C.eH,[C.cmX,"A oitiva atrasa na exce\xe7\xe3o, n\xe3o desaparece.","Depois da exce\xe7\xe3o"],x.M)
C.cdc=w([C.cWV,C.cWY,C.cWT],x.J)
C.cjI=w(["previamente ouvida: chamada a se manifestar antes da decis\xe3o, com chance real de responder e provar.","contradit\xf3rio pr\xe9vio: saber o que o outro lado pediu e poder responder antes de o juiz decidir contra voc\xea.","tutela provis\xf3ria de urg\xeancia: decis\xe3o r\xe1pida e tempor\xe1ria para evitar dano grave enquanto o processo n\xe3o termina.","tutela da evid\xeancia: decis\xe3o antecipada quando o direito de quem pede aparece muito claro nas provas, nas hip\xf3teses que a lei lista.","a\xe7\xe3o monit\xf3ria: cobran\xe7a ou pedido de entrega com prova escrita sem for\xe7a de t\xedtulo executivo, que come\xe7a com um mandado do juiz e admite defesa por embargos."],x.s)
C.c5n=w(["ouvir antes de decidir contra","tr\xeas exce\xe7\xf5es fechadas","oitiva depois, n\xe3o some"],x.s)
C.c56=w(["Pedido contra uma das partes chega","A regra manda ouvir essa parte antes","Na exce\xe7\xe3o, decide e ouve logo depois","Fora das tr\xeas, decis\xe3o sem oitiva cai"],x.s)
C.cH4=w(["Situa\xe7\xe3o","Oitiva"],x.s)
C.cCZ=w(["Caso comum","Antes da decis\xe3o contra"],x.s)
C.cuN=w(["Urg\xeancia e evid\xeancia dos incisos II e III","Depois da decis\xe3o r\xe1pida"],x.s)
C.cmW=w(["Monit\xf3ria do art. 701","Defesa por embargos"],x.s)
C.c5M=w([C.cCZ,C.cuN,C.cmW],x.E)
C.cXP=new A.a3(C.bY,["Regra e exce\xe7\xf5es",C.cH4,C.c5M],x.M)
C.cUe=new A.a3(C.GW,[y.d,C.cGo,C.c9b,C.cdc,"Decis\xe3o contra uma das partes exige oitiva pr\xe9via dela, salvo tutela provis\xf3ria de urg\xeancia, tutela da evid\xeancia dos incisos II e III do art. 311 e a decis\xe3o do art. 701.",C.cjI,"Entenda o art. 9: primeiro ouve, depois decide contra",C.c5n,C.c56,C.cXP],x.M)
C.cMA=w(["comprovantes de Pix","cirurgia urgente da m\xe3e","cheque prescrito de R$ 6.400"],x.s)
C.cJN=w(["O fornecedor cobra R$ 18.700 e pede bloqueio","Camila \xe9 citada e mostra os Pix pagos","S\xf3 faltam R$ 2.300 da entrega com defeito","Na urg\xeancia da m\xe3e, a decis\xe3o sai no mesmo dia"],x.s)
C.cEL=w(["Caso","Ordem da oitiva"],x.s)
C.cCL=w(["Cobran\xe7a da farinha","Camila ouvida antes do bloqueio"],x.s)
C.cy4=w(["Cirurgia negada pelo plano","Urg\xeancia decidida e plano ouvido depois"],x.s)
C.cAn=w(["Cheque na monit\xf3ria","Mandado inicial e defesa por embargos"],x.s)
C.c1V=w([C.cCL,C.cy4,C.cAn],x.E)
C.cYe=new A.a3(C.bY,["Na semana da Camila",C.cEL,C.c1V],x.M)
C.cUI=new A.a3(C.eG,["Camila tem uma padaria de bairro e foi processada pelo fornecedor de farinha, que cobrou R$ 18.700 e pediu o bloqueio imediato da conta da padaria, dizendo que ela nunca pagou nenhuma entrega. Camila tinha pago quase tudo por Pix e guardava os comprovantes. O juiz n\xe3o bloqueou nada de surpresa: mandou citar Camila, ela apresentou os comprovantes e mostrou que s\xf3 faltavam R$ 2.300 de uma entrega com defeito, e a decis\xe3o saiu depois de ouvir os dois lados. Na mesma semana, a m\xe3e de Camila precisou de uma cirurgia urgente negada pelo plano de sa\xfade, e a\xed o juiz concedeu a tutela de urg\xeancia no mesmo dia, antes de ouvir o plano, porque esperar a resposta colocaria a vida dela em risco, e o plano se manifestou logo depois. Camila tamb\xe9m viu o contr\xe1rio acontecer com o irm\xe3o, que guardava o carro de um amigo por contrato de dep\xf3sito e se recusava a devolver: com o contrato assinado nas m\xe3os do dono, o juiz ordenou a entrega do carro em tutela da evid\xeancia, sem ouvir o irm\xe3o antes, sob pena de multa. E quando Camila cobrou de um cliente um cheque prescrito de R$ 6.400 pela a\xe7\xe3o monit\xf3ria, o juiz expediu de in\xedcio o mandado de pagamento, e o cliente, citado, p\xf4de se defender por embargos. Fora dessas situa\xe7\xf5es, ningu\xe9m foi condenado sem antes falar.","Camila mostra os recibos antes de qualquer bloqueio",C.cMA,C.cJN,C.cYe],x.M)
C.c8Q=w(["Pergunta: o juiz pode decidir contra uma parte sem ouvi-la para o processo andar mais r\xe1pido? Resposta: n\xe3o. Rapidez n\xe3o \xe9 exce\xe7\xe3o. S\xf3 urg\xeancia, evid\xeancia dos incisos II e III do art. 311 e a decis\xe3o monit\xf3ria do art. 701 permitem decidir antes da oitiva.","Pergunta: toda tutela da evid\xeancia dispensa ouvir a outra parte antes? Resposta: n\xe3o. S\xf3 as hip\xf3teses dos incisos II e III do art. 311, abuso de defesa ou prop\xf3sito protelat\xf3rio e pedido de devolu\xe7\xe3o de bem com prova documental de dep\xf3sito. As demais hip\xf3teses do art. 311 exigem a oitiva pr\xe9via.","Pergunta: na urg\xeancia, a parte atingida nunca \xe9 ouvida? Resposta: \xe9 ouvida depois. A exce\xe7\xe3o s\xf3 muda a ordem, porque esperar colocaria o direito em risco. A defesa continua existindo e pode derrubar a medida.","Pergunta: na monit\xf3ria, o mandado inicial j\xe1 \xe9 condena\xe7\xe3o definitiva sem defesa? Resposta: n\xe3o. O r\xe9u \xe9 citado e pode embargar. Se embargar, o caso segue como processo comum e o juiz decide depois de ouvir os dois lados.","Pergunta: ouvir a parte \xe9 s\xf3 mandar uma intima\xe7\xe3o qualquer, mesmo sem prazo real para responder? Resposta: n\xe3o. A oitiva precisa ser pr\xe9via e efetiva, com conhecimento do pedido e oportunidade concreta de se manifestar e provar."],x.s)
C.d_l=new A.a3(C.e_,["Ningu\xe9m perde sem antes poder falar","Antes de decidir contra uma pessoa, o juiz precisa dar a ela a chance de se manifestar. S\xf3 em tr\xeas situa\xe7\xf5es bem espec\xedficas a decis\xe3o pode sair antes dessa oitiva: urg\xeancia, certas hip\xf3teses de tutela da evid\xeancia e a ordem inicial da a\xe7\xe3o monit\xf3ria.","Ser ouvida antes n\xe3o \xe9 favor, \xe9 a regra que protege quem pode sair prejudicado da decis\xe3o. A pessoa precisa conhecer o pedido e ter oportunidade real de responder, juntar documento e mostrar a sua vers\xe3o. As exce\xe7\xf5es existem porque, em alguns casos, esperar a resposta faria o direito perder o sentido, ou porque a lei criou um caminho r\xe1pido em que a defesa vem logo depois, como nos embargos da monit\xf3ria.",C.cUe,C.cUI,C.c8Q,"metodo_leigo_cpc_lote_009_012_2026_12_20"],x.M)
C.cxk=w(["Medida pedida por outro pa\xeds: localizar pessoa, obter informa\xe7\xe3o ou praticar ato de coopera\xe7\xe3o no Brasil.","Sem decis\xe3o judicial estrangeira direta: o pedido n\xe3o nasce de senten\xe7a ou decis\xe3o de juiz de fora.","Sem ju\xedzo de deliba\xe7\xe3o: n\xe3o h\xe1 decis\xe3o estrangeira para o Brasil examinar e homologar antes.","Aux\xedlio direto \xe9 o caminho: a autoridade brasileira coopera diretamente na medida pedida.","Com decis\xe3o estrangeira a homologar, muda a via: senten\xe7a de fora que precisa valer aqui segue homologa\xe7\xe3o, n\xe3o aux\xedlio direto.","A pergunta que decide a via: a medida decorre diretamente de decis\xe3o jurisdicional estrangeira submetida a deliba\xe7\xe3o? Se n\xe3o, aux\xedlio direto."],x.s)
C.cKY=w(["Art. 28. Cabe aux\xedlio direto quando a medida n\xe3o decorrer diretamente de decis\xe3o de autoridade jurisdicional estrangeira a ser submetida a ju\xedzo de deliba\xe7\xe3o no Brasil."],x.s)
C.czw=w(["aux\xedlio direto: coopera\xe7\xe3o prestada diretamente, sem homologar decis\xe3o estrangeira.","deliba\xe7\xe3o: exame da decis\xe3o estrangeira para ela produzir efeitos no Brasil.","autoridade jurisdicional estrangeira: o juiz ou tribunal do outro pa\xeds.","medida: o ato concreto pedido na coopera\xe7\xe3o, como localizar pessoa ou obter informa\xe7\xe3o."],x.s)
C.cwK=w(["Medida de coopera\xe7\xe3o.","Ajuda pedida ao Brasil.","Ato concreto a praticar aqui."],x.s)
C.cWi=new A.a3(C.bJ,["O pedido",C.cwK,"O pedido \xe9 de ajuda, n\xe3o de senten\xe7a."],x.M)
C.co6=w(["Sem decis\xe3o judicial estrangeira direta.","Sem senten\xe7a para homologar.","Sem ju\xedzo de deliba\xe7\xe3o."],x.s)
C.cWg=new A.a3(C.bJ,["O que n\xe3o existe",C.co6,"Falta a pe\xe7a que exigiria homologa\xe7\xe3o."],x.M)
C.ccD=w(["Aux\xedlio direto cabe.","Autoridade brasileira ajuda.","Coopera\xe7\xe3o anda sem deliba\xe7\xe3o."],x.s)
C.cWK=new A.a3(C.bJ,["O caminho",C.ccD,"Direto porque n\xe3o h\xe1 decis\xe3o a examinar."],x.M)
C.cQA=w([C.cWi,C.cWg,C.cWK],x.J)
C.c4m=w(["aux\xedlio direto","sem decis\xe3o estrangeira","sem ju\xedzo de deliba\xe7\xe3o"],x.s)
C.c2d=w(["Um pa\xeds pede ajuda ao Brasil","A medida n\xe3o nasce de decis\xe3o judicial estrangeira","N\xe3o h\xe1 senten\xe7a para passar por deliba\xe7\xe3o","O Brasil coopera por aux\xedlio direto"],x.s)
C.c2N=w(["Situa\xe7\xe3o","Via"],x.s)
C.ciV=w(["Localizar testemunha no Brasil","Aux\xedlio direto"],x.s)
C.chP=w(["Obter informa\xe7\xe3o sem senten\xe7a de fora","Aux\xedlio direto"],x.s)
C.czr=w(["Fazer senten\xe7a estrangeira valer aqui","Homologa\xe7\xe3o, com deliba\xe7\xe3o"],x.s)
C.coO=w([C.ciV,C.chP,C.czr],x.E)
C.cY9=new A.a3(C.bY,["Aux\xedlio direto ou homologa\xe7\xe3o",C.c2N,C.coO],x.M)
C.cTq=new A.a3(C.fO,["Entenda o art. 28: quando a ajuda \xe9 direta, sem deliba\xe7\xe3o","Sem decis\xe3o jurisdicional estrangeira para passar pelo ju\xedzo de deliba\xe7\xe3o no Brasil, a medida segue por aux\xedlio direto.",C.cxk,C.cKY,"LIVRO II \u203a DA FUN\xc7\xc3O JURISDICIONAL \u203a T\xcdTULO II \u203a CAP\xcdTULO II \u203a DA COOPERA\xc7\xc3O INTERNACIONAL \u203a SE\xc7\xc3O II \u203a DO AUX\xcdLIO DIRETO",C.czw,C.cQA,C.c4m,C.c2d,C.cY9],x.M)
C.ci_=w(["testemunha mudou para o Brasil","endere\xe7o confirmado aqui","sem senten\xe7a para homologar"],x.s)
C.cl9=w(["A investiga\xe7\xe3o estrangeira perde a testemunha","O pedido de ajuda chega ao Brasil","A autoridade brasileira localiza a pessoa","As informa\xe7\xf5es voltam pelo canal oficial"],x.s)
C.c9F=w(["Elemento","Consequ\xeancia"],x.s)
C.cuZ=w(["Sem decis\xe3o judicial estrangeira","Nada para homologar"],x.s)
C.cdL=w(["Sem ju\xedzo de deliba\xe7\xe3o","Via direta aberta"],x.s)
C.cik=w(["Medida de localiza\xe7\xe3o","Aux\xedlio direto do art. 28"],x.s)
C.cLM=w([C.cuZ,C.cdL,C.cik],x.E)
C.cY_=new A.a3(C.bY,["No caso da testemunha",C.c9F,C.cLM],x.M)
C.cUG=new A.a3(C.eG,["Uma autoridade estrangeira investigava um desvio e precisava localizar uma testemunha que tinha se mudado para o Brasil, al\xe9m de confirmar o endere\xe7o atual dela. N\xe3o havia senten\xe7a nem decis\xe3o de juiz estrangeiro para produzir efeitos aqui, s\xf3 um pedido de ajuda para encontrar a pessoa e obter informa\xe7\xf5es. O pedido seguiu por aux\xedlio direto: a autoridade brasileira localizou a testemunha, confirmou o endere\xe7o e transmitiu as informa\xe7\xf5es pelo canal da coopera\xe7\xe3o, sem ju\xedzo de deliba\xe7\xe3o, porque nenhuma decis\xe3o jurisdicional estrangeira precisava ser homologada.","Testemunha localizada por aux\xedlio direto",C.ci_,C.cl9,C.cY_],x.M)
C.cv_=w(["Pergunta: aux\xedlio direto serve para fazer senten\xe7a estrangeira valer no Brasil? Resposta: n\xe3o. Senten\xe7a estrangeira que precisa produzir efeitos aqui segue homologa\xe7\xe3o, com deliba\xe7\xe3o.","Pergunta: o que \xe9 ju\xedzo de deliba\xe7\xe3o? Resposta: o exame da decis\xe3o estrangeira antes de ela produzir efeitos no Brasil.","Pergunta: localizar testemunha no Brasil sem decis\xe3o judicial estrangeira cabe em aux\xedlio direto? Resposta: sim. A medida n\xe3o decorre diretamente de decis\xe3o a ser submetida a deliba\xe7\xe3o.","Pergunta: basta o pedido vir de outro pa\xeds para ser aux\xedlio direto? Resposta: n\xe3o. O crit\xe9rio \xe9 a medida n\xe3o decorrer diretamente de decis\xe3o jurisdicional estrangeira a delibar.","Pergunta: aux\xedlio direto dispensa qualquer regra da coopera\xe7\xe3o? Resposta: n\xe3o. Ele \xe9 uma via da coopera\xe7\xe3o internacional e segue as regras dela."],x.s)
C.d_m=new A.a3(C.e_,["Aux\xedlio direto: ajuda sem decis\xe3o estrangeira para homologar","Cabe aux\xedlio direto quando a medida n\xe3o decorre diretamente de decis\xe3o de autoridade jurisdicional estrangeira a ser submetida a ju\xedzo de deliba\xe7\xe3o no Brasil.","Deliba\xe7\xe3o \xe9 o exame que o Brasil faz de uma decis\xe3o estrangeira antes de ela produzir efeitos aqui, como na homologa\xe7\xe3o. Se a medida pedida n\xe3o nasce diretamente de uma decis\xe3o judicial estrangeira desse tipo, o caminho \xe9 o aux\xedlio direto: a autoridade brasileira ajuda de forma direta, sem transformar o pedido em julgamento sobre uma senten\xe7a de fora. Localizar pessoa, obter informa\xe7\xe3o e praticar ato de coopera\xe7\xe3o sem decis\xe3o estrangeira a homologar s\xe3o o terreno t\xedpico do aux\xedlio direto.",C.cTq,C.cUG,C.cv_,"metodo_leigo_cpc_lote_025_028_2026_12_20"],x.M)
C.cfR=w(["Solu\xe7\xe3o integral: o juiz resolve o caso inteiro, o m\xe9rito, e n\xe3o s\xf3 um peda\xe7o da briga.","Prazo razo\xe1vel: o processo precisa andar em tempo justo, sem ficar parado anos numa gaveta.","Razo\xe1vel n\xe3o \xe9 instant\xe2neo: prova, audi\xeancia e defesa levam tempo, mas demora sem motivo n\xe3o \xe9 aceita.","Atividade satisfativa: depois da decis\xe3o, vem a etapa de cumprir, pagar, entregar, desocupar, fazer acontecer.","Ganhar e n\xe3o receber n\xe3o resolve: senten\xe7a sem cumprimento deixa o direito s\xf3 no papel.","As partes tamb\xe9m ajudam: quem atrasa de prop\xf3sito, esconde bem ou some prejudica o prazo de todos."],x.s)
C.cPk=w(["Art. 4\xba. As partes t\xeam o direito de obter em prazo razo\xe1vel a solu\xe7\xe3o integral do m\xe9rito, inclu\xedda a atividade satisfativa."],x.s)
C.cxi=w(["m\xe9rito: o cora\xe7\xe3o da briga, quem tem raz\xe3o no pedido principal.","prazo razo\xe1vel: tempo justo para o processo andar, sem pressa que atropela e sem demora que eterniza.","atividade satisfativa: a etapa que entrega o resultado, pagamento, entrega do bem, cumprimento da ordem.","solu\xe7\xe3o integral: resolver o caso por completo, n\xe3o deixar peda\xe7o pendurado."],x.s)
C.czE=w(["solu\xe7\xe3o integral","prazo razo\xe1vel","atividade satisfativa"],x.s)
C.cNY=w(["O caso \xe9 resolvido por completo","Em prazo razo\xe1vel, sem eternidade","Vem a atividade satisfativa","O direito \xe9 entregue na vida real"],x.s)
C.cix=w(["Etapa","O que entrega"],x.s)
C.cPz=w(["Senten\xe7a","Quem tem raz\xe3o no papel"],x.s)
C.c8p=w(["Cumprimento","Pagamento, entrega ou desocupa\xe7\xe3o"],x.s)
C.cMj=w(["Prazo razo\xe1vel","Tempo justo em todas as etapas"],x.s)
C.c4R=w([C.cPz,C.c8p,C.cMj],x.E)
C.cXA=new A.a3(C.bY,["Ganhar de verdade",C.cix,C.c4R],x.M)
C.c9X=w(["O m\xe9rito inteiro resolvido.","Nada de peda\xe7o pendurado."],x.s)
C.cVW=new A.a3(C.bJ,["Completa",C.c9X,"Solu\xe7\xe3o integral, n\xe3o meia solu\xe7\xe3o."],x.M)
C.c4l=w(["Prazo razo\xe1vel para andar.","Demora sem motivo fere o direito."],x.s)
C.cWk=new A.a3(C.bJ,["No tempo justo",C.c4l,"Nem atropelo, nem eternidade."],x.M)
C.cdz=w(["Atividade satisfativa entrega o resultado.","Papel sem cumprimento n\xe3o basta."],x.s)
C.cWn=new A.a3(C.bJ,["De verdade",C.cdz,"Ganhar \xe9 receber."],x.M)
C.crh=w([C.cVW,C.cWk,C.cWn],x.J)
C.cZO=new A.a3(C.GV,["Entenda o art. 4: solu\xe7\xe3o completa, sem eternidade","Solu\xe7\xe3o integral do m\xe9rito em prazo razo\xe1vel, incluindo a atividade que satisfaz o direito de verdade.",C.cfR,C.cPk,y.d,C.cxi,C.czE,C.cNY,C.cXA,C.crh],x.M)
C.caI=w(["senten\xe7a n\xe3o basta","chaves na m\xe3o","prazo razo\xe1vel"],x.s)
C.bZy=w(["Dona Cleusa entra com a a\xe7\xe3o","O juiz ouve os dois e decide a favor dela","Vem a atividade satisfativa, desocupar a casa","Ela recebe as chaves e volta para casa"],x.s)
C.c8f=w(["Etapa","Resultado"],x.s)
C.ckd=w(["Senten\xe7a","Direito reconhecido no papel"],x.s)
C.coR=w(["Desocupa\xe7\xe3o","Casa vazia de verdade"],x.s)
C.czl=w(["Chaves entregues","Solu\xe7\xe3o completa"],x.s)
C.cj4=w([C.ckd,C.coR,C.czl],x.E)
C.cXK=new A.a3(C.bY,["No caso da dona Cleusa",C.c8f,C.cj4],x.M)
C.cYR=new A.a3(C.GX,["Dona Cleusa recebe a casa de volta","Dona Cleusa alugou a casinha dela para um inquilino que parou de pagar e se recusou a sair. Ela entrou com a a\xe7\xe3o, o juiz ouviu os dois lados e decidiu a favor dela, mandando desocupar o im\xf3vel. Pelo art. 4, o direito de dona Cleusa n\xe3o termina nessa senten\xe7a: ela tem direito \xe0 solu\xe7\xe3o completa em prazo razo\xe1vel, incluindo a atividade satisfativa, que \xe9 a entrega real das chaves e da casa vazia. Se o inquilino enrolasse por anos depois da decis\xe3o, o processo estaria ferindo esse direito, porque ganhar no papel sem voltar para a pr\xf3pria casa n\xe3o resolve a vida de ningu\xe9m.",C.caI,C.bZy,C.cXK],x.M)
C.c36=w(["Pergunta: prazo razo\xe1vel quer dizer decis\xe3o imediata? Resposta: n\xe3o. \xc9 tempo justo, com prova e defesa, sem demora sem motivo.","Pergunta: solu\xe7\xe3o integral \xe9 s\xf3 a senten\xe7a? Resposta: n\xe3o. Inclui a atividade satisfativa, o cumprimento de verdade.","Pergunta: ganhou a causa e nunca recebeu, est\xe1 tudo certo? Resposta: n\xe3o. O direito \xe9 \xe0 solu\xe7\xe3o completa, incluindo receber.","Pergunta: o art. 4 protege s\xf3 quem entra com a a\xe7\xe3o? Resposta: as partes t\xeam esse direito, autor e r\xe9u.","Pergunta: processo parado anos numa gaveta \xe9 normal e aceito? Resposta: n\xe3o. Fere o direito ao prazo razo\xe1vel."],x.s)
C.d_n=new A.a3(C.e_,["Ganhar no papel n\xe3o basta, tem que receber de verdade","Voc\xea tem direito a uma solu\xe7\xe3o completa do seu caso, em prazo razo\xe1vel. E solu\xe7\xe3o completa inclui a parte que faz a decis\xe3o acontecer de verdade, n\xe3o s\xf3 a senten\xe7a bonita no papel.","Processo que demora anos sem andar fere esse direito. E ganhar a causa sem nunca receber o dinheiro, a casa ou o bem tamb\xe9m n\xe3o resolve: a atividade satisfativa \xe9 a etapa que entrega o resultado na vida real.",C.cZO,C.cYR,C.c36,"metodo_leigo_piloto_cpc_art4_mason_2026_12_20"],x.M)
C.cqB=w(["Paridade \xe9 igualdade de chances: o que um lado pode fazer no processo, o outro tamb\xe9m pode, nas mesmas condi\xe7\xf5es.","Vale para direitos e faculdades: pedir prova, juntar documento, recorrer e ser ouvido s\xe3o oportunidades dos dois lados.","Vale para a defesa: cada parte conhece os argumentos e as provas do outro e tem prazo real para responder antes da decis\xe3o.","Vale para \xf4nus, deveres e san\xe7\xf5es: quem tem o dever de provar, cumprir prazo ou pagar multa \xe9 tratado pela mesma r\xe9gua, sem privil\xe9gio inventado.","Diferen\xe7a prevista em lei n\xe3o \xe9 privil\xe9gio: prazo em dobro para a Fazenda e invers\xe3o do \xf4nus da prova do consumidor existem para equilibrar for\xe7as desiguais.","O juiz zela pelo contradit\xf3rio efetivo: ele n\xe3o decide de surpresa, com base em fato ou documento que uma das partes n\xe3o teve chance de enfrentar."],x.s)
C.c8i=w(["Art. 7\xba. \xc9 assegurada \xe0s partes paridade de tratamento em rela\xe7\xe3o ao exerc\xedcio de direitos e faculdades processuais, aos meios de defesa, aos \xf4nus, aos deveres e \xe0 aplica\xe7\xe3o de san\xe7\xf5es processuais, competindo ao juiz zelar pelo efetivo contradit\xf3rio."],x.s)
C.cDb=w(["paridade de tratamento: igualdade de oportunidades entre autor e r\xe9u ao longo de todo o processo.","contradit\xf3rio efetivo: o direito real de saber o que o outro lado apresentou e responder antes de o juiz decidir, sem decis\xe3o de surpresa.","faculdades processuais: as possibilidades que a parte pode exercer se quiser, como recorrer, pedir prova ou desistir de um pedido.","\xf4nus processual: o encargo de fazer algo para n\xe3o sofrer a consequ\xeancia, como o \xf4nus de provar o que se alega.","san\xe7\xf5es processuais: puni\xe7\xf5es dentro do processo, como multa por m\xe1-f\xe9 ou por ato atentat\xf3rio \xe0 dignidade da Justi\xe7a."],x.s)
C.civ=w(["Direitos, faculdades e meios de defesa para os dois lados.","\xd4nus, deveres e san\xe7\xf5es pela mesma r\xe9gua.","Sem privil\xe9gio criado pelo juiz."],x.s)
C.cWN=new A.a3(C.eH,[C.civ,"Paridade \xe9 a regra do jogo limpo.","Mesmas chances"],x.M)
C.c9z=w(["Prazo maior da Fazenda P\xfablica, previsto em lei.","Invers\xe3o do \xf4nus da prova em favor do consumidor.","Diferen\xe7a que equilibra for\xe7a desigual."],x.s)
C.cWP=new A.a3(C.eH,[C.c9z,"Tratar desigual os desiguais tamb\xe9m \xe9 igualdade.","Diferen\xe7a da lei"],x.M)
C.cDG=w(["Nada de decis\xe3o de surpresa.","Documento novo, prazo para o outro lado responder.","Contradit\xf3rio de verdade, n\xe3o s\xf3 no papel."],x.s)
C.cX1=new A.a3(C.eH,[C.cDG,"Quem n\xe3o p\xf4de responder n\xe3o foi ouvido.","Juiz zelando"],x.M)
C.cDL=w([C.cWN,C.cWP,C.cX1],x.J)
C.cd3=w(["paridade de tratamento","contradit\xf3rio efetivo","sem decis\xe3o de surpresa"],x.s)
C.csi=w(["Um lado apresenta prova ou argumento","O outro lado conhece o material","Prazo real para responder","S\xf3 ent\xe3o o juiz decide"],x.s)
C.c1b=w(["Direitos e defesa","Oportunidades iguais aos dois lados"],x.s)
C.cgQ=w(["\xd4nus, deveres e san\xe7\xf5es","Mesma r\xe9gua, sem privil\xe9gio inventado"],x.s)
C.c4S=w(["Diferen\xe7a prevista em lei","Equilibra for\xe7as desiguais"],x.s)
C.cEj=w([C.c1b,C.cgQ,C.c4S],x.E)
C.cYd=new A.a3(C.bY,["Mesmas chances",C.a94,C.cEj],x.M)
C.cTk=new A.a3(C.fO,["Entenda o art. 7: paridade de tratamento e contradit\xf3rio de verdade","\xc9 assegurada \xe0s partes paridade de tratamento nos direitos, na defesa, nos \xf4nus, nos deveres e nas san\xe7\xf5es, cabendo ao juiz zelar pelo efetivo contradit\xf3rio.",C.cqB,C.c8i,y.d,C.cDb,C.cDL,C.cd3,C.csi,C.cYd],x.M)
C.c9R=w(["planilha nova do banco","prazo para responder","encargo cobrado em dobro"],x.s)
C.cdT=w(["O banco junta planilha nova de R$ 14.600","A ju\xedza manda entregar c\xf3pia a S\xf4nia","S\xf4nia aponta o encargo repetido e o banco responde","A d\xedvida cai para o valor correto"],x.s)
C.cIe=w(["Momento","Direito garantido"],x.s)
C.ckR=w(["Planilha nova no processo","Conhecer o documento"],x.s)
C.cFD=w(["Prazo aberto pela ju\xedza","Responder antes da decis\xe3o"],x.s)
C.cPI=w(["Senten\xe7a","Valor corrigido com os dois ouvidos"],x.s)
C.c7B=w([C.ckR,C.cFD,C.cPI],x.E)
C.cY5=new A.a3(C.bY,["Na causa da S\xf4nia",C.cIe,C.c7B],x.M)
C.cUl=new A.a3(C.eG,["S\xf4nia foi processada pelo banco por uma d\xedvida de cart\xe3o de cr\xe9dito de R$ 14.600 e se defendeu dizendo que parte do valor era juros cobrados acima do contrato. Depois da defesa dela, o banco juntou uma planilha nova, com uma coluna de encargos que nunca tinha aparecido no processo, e pediu a condena\xe7\xe3o imediata de S\xf4nia. A ju\xedza n\xe3o decidiu na hora. Ela mandou entregar c\xf3pia da planilha a S\xf4nia e abriu prazo para ela se manifestar, do mesmo jeito que o banco teve prazo para responder \xe0 defesa dela. S\xf4nia apontou que a coluna nova repetia encargos j\xe1 cobrados em outra coluna, o banco foi ouvido de novo e s\xf3 ent\xe3o a ju\xedza decidiu, reduzindo a d\xedvida ao valor correto. Os dois lados tiveram as mesmas chances de apresentar prova, responder e ser ouvidos, e ningu\xe9m foi condenado com base em documento que n\xe3o p\xf4de enfrentar.","S\xf4nia responde \xe0 planilha nova do banco",C.c9R,C.cdT,C.cY5],x.M)
C.c5l=w(["Pergunta: paridade de tratamento obriga prazos e regras id\xeanticos para todo mundo, sempre? Resposta: n\xe3o. Diferen\xe7as previstas em lei para equilibrar for\xe7as desiguais, como o prazo da Fazenda P\xfablica, convivem com a paridade.","Pergunta: o juiz pode decidir com base em documento que s\xf3 um lado viu? Resposta: n\xe3o. Zelar pelo efetivo contradit\xf3rio impede a decis\xe3o de surpresa, sem chance de resposta da outra parte.","Pergunta: paridade vale s\xf3 para a defesa? Resposta: n\xe3o. Vale para direitos e faculdades, meios de defesa, \xf4nus, deveres e aplica\xe7\xe3o de san\xe7\xf5es processuais.","Pergunta: dar prazo para a parte responder a uma prova nova \xe9 favor do juiz? Resposta: n\xe3o. \xc9 dever dele, pois a paridade e o contradit\xf3rio efetivo s\xe3o assegurados \xe0s partes pelo art. 7.","Pergunta: a invers\xe3o do \xf4nus da prova em favor do consumidor quebra a paridade? Resposta: n\xe3o. Ela equilibra a desigualdade de for\xe7as entre consumidor e empresa, servindo \xe0 igualdade real entre os lados."],x.s)
C.d_o=new A.a3(C.e_,["Os dois lados jogam com as mesmas chances","Autor e r\xe9u t\xeam paridade de tratamento: as mesmas oportunidades para exercer direitos, se defender, cumprir \xf4nus e deveres e sofrer san\xe7\xf5es. E \xe9 o juiz quem zela para que o contradit\xf3rio seja de verdade, com cada lado sabendo o que o outro disse e podendo responder antes da decis\xe3o.","Paridade n\xe3o significa tratar todo mundo de forma id\xeantica em qualquer situa\xe7\xe3o. Quando a lei prev\xea uma diferen\xe7a para equilibrar for\xe7as desiguais, como prazo maior para a Fazenda P\xfablica ou a invers\xe3o do \xf4nus da prova em favor do consumidor, isso tamb\xe9m serve \xe0 igualdade real. O que a regra pro\xedbe \xe9 o juiz dar chance a um lado e negar ao outro sem motivo legal, ou decidir com base em documento e argumento que a parte contr\xe1ria nunca viu e n\xe3o p\xf4de responder.",C.cTk,C.cUl,C.c5l,"metodo_leigo_cpc_lote_005_008_2026_12_20"],x.M)
C.bZA=w(["Amea\xe7a j\xe1 conta: se algu\xe9m est\xe1 prestes a invadir seu terreno ou cortar seu servi\xe7o sem direito, voc\xea n\xe3o precisa esperar o estrago.","Les\xe3o tamb\xe9m: se o preju\xedzo j\xe1 aconteceu, a porta do Judici\xe1rio continua aberta para reparar.","Arbitragem \xe9 permitida: se as partes combinaram em contrato, um \xe1rbitro escolhido pode decidir no lugar do juiz.","Acordo \xe9 caminho oficial: o Estado promove a solu\xe7\xe3o consensual dos conflitos sempre que poss\xedvel.","Concilia\xe7\xe3o e media\xe7\xe3o estimuladas: ju\xedzes, advogados, defensores p\xfablicos e Minist\xe9rio P\xfablico devem incentivar, inclusive com o processo j\xe1 aberto.","Acordo feito vale: o que fica combinado na concilia\xe7\xe3o ou media\xe7\xe3o \xe9 levado a s\xe9rio e pode ser cobrado."],x.s)
C.ceF=w(["Art. 3\xba. N\xe3o se excluir\xe1 da aprecia\xe7\xe3o jurisdicional amea\xe7a ou les\xe3o a direito.","\xa7 1\xba. \xc9 permitida a arbitragem, na forma da lei.","\xa7 2\xba. O Estado promover\xe1, sempre que poss\xedvel, a solu\xe7\xe3o consensual dos conflitos.","\xa7 3\xba. A concilia\xe7\xe3o, a media\xe7\xe3o e outros m\xe9todos de solu\xe7\xe3o consensual de conflitos dever\xe3o ser estimulados por ju\xedzes, advogados, defensores p\xfablicos e membros do Minist\xe9rio P\xfablico, inclusive no curso do processo judicial."],x.s)
C.cPX=w(["aprecia\xe7\xe3o jurisdicional: o juiz olhar o caso e decidir, ningu\xe9m pode fechar essa porta.","amea\xe7a a direito: o preju\xedzo ainda n\xe3o aconteceu, mas est\xe1 a caminho.","arbitragem: as partes combinam que um \xe1rbitro, fora do Judici\xe1rio, vai decidir a disputa.","concilia\xe7\xe3o e media\xe7\xe3o: conversa guiada por um terceiro neutro para os lados chegarem a um acordo."],x.s)
C.ciT=w(["amea\xe7a j\xe1 basta","porta aberta","acordo estimulado"],x.s)
C.cAg=w(["Amea\xe7a ou les\xe3o a direito aparece","A pessoa pode procurar o Judici\xe1rio","Concilia\xe7\xe3o e media\xe7\xe3o s\xe3o estimuladas","Acordo ou decis\xe3o resolve o conflito"],x.s)
C.ciY=w(["Caminho","Como funciona"],x.s)
C.cHk=w(["Judici\xe1rio","O juiz aprecia amea\xe7a ou les\xe3o"],x.s)
C.cHK=w(["Media\xe7\xe3o e concilia\xe7\xe3o","Conversa guiada at\xe9 o acordo"],x.s)
C.bZv=w(["Arbitragem","\xc1rbitro escolhido pelas partes decide"],x.s)
C.c4T=w([C.cHk,C.cHK,C.bZv],x.E)
C.cYf=new A.a3(C.bY,["Caminhos de solu\xe7\xe3o",C.ciY,C.c4T],x.M)
C.cof=w(["Amea\xe7a ou les\xe3o, os dois podem ir ao juiz.","N\xe3o precisa esperar o preju\xedzo."],x.s)
C.cWp=new A.a3(C.bJ,["Porta aberta",C.cof,"Ningu\xe9m fica sem onde reclamar."],x.M)
C.cGd=w(["Concilia\xe7\xe3o e media\xe7\xe3o estimuladas pela lei.","Acordo pode nascer dentro do processo."],x.s)
C.cWh=new A.a3(C.bJ,["Sem briga",C.cGd,"Conversar tamb\xe9m \xe9 Justi\xe7a."],x.M)
C.cms=w(["Vale quando as partes combinaram.","O \xe1rbitro decide na forma da lei."],x.s)
C.cVR=new A.a3(C.bJ,["Arbitragem",C.cms,"Escolha das partes, n\xe3o imposi\xe7\xe3o."],x.M)
C.cOh=w([C.cWp,C.cWh,C.cVR],x.J)
C.cZP=new A.a3(C.GV,["Entenda o art. 3: ningu\xe9m fica sem porta para reclamar","Amea\xe7a ou les\xe3o a direito pode ir ao Judici\xe1rio, e os caminhos de acordo s\xe3o estimulados pela pr\xf3pria lei.",C.bZA,C.ceF,y.d,C.cPX,C.ciT,C.cAg,C.cYf,C.cOh],x.M)
C.cij=w(["amea\xe7a j\xe1 abre a porta","media\xe7\xe3o","acordo cobr\xe1vel"],x.s)
C.c3u=w(["O muro avan\xe7a meio metro no quintal de Rafael","A amea\xe7a j\xe1 permite reclamar, sem esperar o muro pronto","Na media\xe7\xe3o, a medida do terreno \xe9 conferida","Carlos recua o muro no prazo do acordo"],x.s)
C.cMX=w(["Momento","O que vale"],x.s)
C.cNT=w(["Muro come\xe7ando","Amea\xe7a j\xe1 conta"],x.s)
C.cDs=w(["Media\xe7\xe3o","Conversa guiada resolve"],x.s)
C.cNn=w(["Acordo assinado","Pode ser cobrado se descumprir"],x.s)
C.c34=w([C.cNT,C.cDs,C.cNn],x.E)
C.cYj=new A.a3(C.bY,["No caso do muro",C.cMX,C.c34],x.M)
C.cYQ=new A.a3(C.GX,["Rafael e o vizinho resolvem o muro conversando","Rafael percebeu que o vizinho Carlos come\xe7ou a construir um muro avan\xe7ando meio metro para dentro do quintal dele. Rafael n\xe3o precisava esperar o muro ficar pronto para reclamar, porque a amea\xe7a ao direito dele j\xe1 abre a porta da Justi\xe7a. Antes da briga crescer, os dois foram chamados para uma media\xe7\xe3o: com a ajuda da mediadora, conferiram a medida do terreno, Carlos reconheceu o avan\xe7o e combinou recuar o muro para a divisa certa, com prazo escrito no acordo. O conflito se resolveu conversando, do jeito que o art. 3 estimula, e se Carlos n\xe3o cumprisse o combinado, Rafael poderia cobrar o acordo na Justi\xe7a.",C.cij,C.c3u,C.cYj],x.M)
C.c2D=w(["Pergunta: s\xf3 pode ir \xe0 Justi\xe7a depois que o preju\xedzo acontecer? Resposta: n\xe3o. Amea\xe7a a direito tamb\xe9m pode ser levada ao Judici\xe1rio.","Pergunta: alguma lei pode fechar a porta do Judici\xe1rio para um tipo de reclama\xe7\xe3o? Resposta: n\xe3o. Amea\xe7a ou les\xe3o a direito n\xe3o se exclui da aprecia\xe7\xe3o jurisdicional.","Pergunta: arbitragem \xe9 o juiz obrigando as partes? Resposta: n\xe3o. \xc9 permitida na forma da lei e nasce da escolha das partes.","Pergunta: depois que o processo abre, n\xe3o pode mais fazer acordo? Resposta: pode. Concilia\xe7\xe3o e media\xe7\xe3o devem ser estimuladas inclusive no curso do processo.","Pergunta: acordo em media\xe7\xe3o \xe9 s\xf3 conversa, sem valor? Resposta: tem valor e pode ser cobrado se n\xe3o for cumprido."],x.s)
C.d_p=new A.a3(C.e_,["Direito amea\xe7ado ou machucado tem porta aberta na Justi\xe7a","Se um direito seu est\xe1 sendo amea\xe7ado ou j\xe1 foi prejudicado, voc\xea pode pedir ajuda ao Poder Judici\xe1rio. E nem sempre precisa de briga: acordo, concilia\xe7\xe3o, media\xe7\xe3o e arbitragem tamb\xe9m resolvem.","N\xe3o \xe9 preciso esperar o preju\xedzo acontecer para procurar a Justi\xe7a, a amea\xe7a j\xe1 basta. Ao mesmo tempo, a lei incentiva resolver conversando: o Estado promove a solu\xe7\xe3o consensual e ju\xedzes, advogados, defensores e Minist\xe9rio P\xfablico devem estimular concilia\xe7\xe3o e media\xe7\xe3o, inclusive dentro do processo.",C.cZP,C.cYQ,C.c2D,"metodo_leigo_piloto_cpc_art3_mason_2026_12_20"],x.M)
C.cif=w(["Interesse pode ser s\xf3 declarar: o autor n\xe3o precisa pedir dinheiro nem obriga\xe7\xe3o junto.","Rela\xe7\xe3o jur\xeddica: o juiz declara se ela existe, se n\xe3o existe ou qual \xe9 o modo de ser dela.","Documento: o juiz declara se ele \xe9 aut\xeantico ou falso, como assinatura contestada.","Incerteza que trava: sem saber se deve, se \xe9 dono ou se assinou, a pessoa n\xe3o consegue seguir a vida.","A declara\xe7\xe3o resolve: com a senten\xe7a, a situa\xe7\xe3o fica certa entre as partes e a incerteza acaba.","N\xe3o \xe9 opini\xe3o do juiz: \xe9 senten\xe7a declarat\xf3ria, com for\xe7a de coisa julgada sobre aquele ponto."],x.s)
C.cM2=w(["Art. 19. O interesse do autor pode limitar-se \xe0 declara\xe7\xe3o:","I - da exist\xeancia, da inexist\xeancia ou do modo de ser de uma rela\xe7\xe3o jur\xeddica;","II - da autenticidade ou da falsidade de documento."],x.s)
C.crg=w(["rela\xe7\xe3o jur\xeddica: o v\xednculo de direitos e deveres entre pessoas, como contrato, d\xedvida ou sociedade.","modo de ser: como a rela\xe7\xe3o \xe9 de verdade, seus contornos, limites e conte\xfado.","autenticidade: o documento ser verdadeiro, de quem parece ter assinado.","falsidade: o documento n\xe3o ser verdadeiro, como assinatura forjada."],x.s)
C.cCK=w(["Exist\xeancia da rela\xe7\xe3o.","Inexist\xeancia da rela\xe7\xe3o.","Modo de ser da rela\xe7\xe3o."],x.s)
C.cWz=new A.a3(C.bJ,["Rela\xe7\xe3o jur\xeddica",C.cCK,"O juiz diz como as coisas s\xe3o."],x.M)
C.cBu=w(["Autenticidade do documento.","Falsidade do documento.","Assinatura contestada resolvida."],x.s)
C.cWr=new A.a3(C.bJ,["Documento",C.cBu,"Verdadeiro ou falso, declarado."],x.M)
C.c_0=w(["Incerteza que travava acaba.","Senten\xe7a com for\xe7a entre as partes.","Vida destravada com seguran\xe7a."],x.s)
C.cWI=new A.a3(C.bJ,["Efeito",C.c_0,"Declarar j\xe1 resolve."],x.M)
C.cF_=w([C.cWz,C.cWr,C.cWI],x.J)
C.co2=w(["s\xf3 a declara\xe7\xe3o basta","rela\xe7\xe3o ou documento","incerteza resolvida"],x.s)
C.cxU=w(["A incerteza trava a vida da pessoa","Ela pede s\xf3 a declara\xe7\xe3o ao juiz","O juiz examina rela\xe7\xe3o ou documento","A senten\xe7a declara como as coisas s\xe3o"],x.s)
C.cj9=w(["Objeto","Declara\xe7\xe3o poss\xedvel"],x.s)
C.cGn=w(["Rela\xe7\xe3o jur\xeddica","Existe, n\xe3o existe ou modo de ser"],x.s)
C.cDg=w(["Documento","Aut\xeantico ou falso"],x.s)
C.cpB=w(["Pedido","S\xf3 a declara\xe7\xe3o, sem dinheiro junto"],x.s)
C.c7o=w([C.cGn,C.cDg,C.cpB],x.E)
C.cXM=new A.a3(C.bY,["O que pode ser declarado",C.cj9,C.c7o],x.M)
C.cTC=new A.a3(C.fO,["Entenda o art. 19: pedir s\xf3 a declara\xe7\xe3o","O interesse do autor pode limitar-se \xe0 declara\xe7\xe3o da exist\xeancia, da inexist\xeancia ou do modo de ser de uma rela\xe7\xe3o jur\xeddica, ou da autenticidade ou da falsidade de documento.",C.cif,C.cM2,y.p,C.crg,C.cF_,C.co2,C.cxU,C.cXM],x.M)
C.c8k=w(["cobran\xe7a de R$ 18.000","assinatura que n\xe3o \xe9 dela","per\xedcia confirma a falsidade"],x.s)
C.cwT=w(["A financeira cobra um empr\xe9stimo que Camila n\xe3o fez","A assinatura do contrato n\xe3o \xe9 dela","Camila pede s\xf3 a declara\xe7\xe3o de falsidade","A senten\xe7a declara o documento falso e a cobran\xe7a cai"],x.s)
C.cfv=w(["Pedido","Resultado"],x.s)
C.cjp=w(["Falsidade do documento","Declarada ap\xf3s a per\xedcia"],x.s)
C.c38=w(["Inexist\xeancia do empr\xe9stimo","Declarada na senten\xe7a"],x.s)
C.cem=w(["Dinheiro no processo","N\xe3o pediu, a declara\xe7\xe3o bastou"],x.s)
C.coZ=w([C.cjp,C.c38,C.cem],x.E)
C.cXG=new A.a3(C.bY,["No caso da Camila",C.cfv,C.coZ],x.M)
C.cUq=new A.a3(C.eG,["Camila recebeu uma cobran\xe7a de uma financeira dizendo que ela tinha assinado um empr\xe9stimo de R$ 18.000, mas Camila nunca assinou contrato nenhum com aquela empresa e a assinatura do documento apresentado n\xe3o era dela. Antes que a cobran\xe7a virasse negativa\xe7\xe3o, Camila entrou com a\xe7\xe3o pedindo s\xf3 a declara\xe7\xe3o de falsidade do documento e de inexist\xeancia da rela\xe7\xe3o de empr\xe9stimo entre ela e a financeira. O juiz mandou fazer per\xedcia grafot\xe9cnica, o perito confirmou que a assinatura era forjada e a senten\xe7a declarou o documento falso e inexistente o contrato. Camila n\xe3o pediu dinheiro nenhum naquele processo: a declara\xe7\xe3o bastou para a financeira retirar a cobran\xe7a e para ela limpar o nome com seguran\xe7a, exatamente o interesse que o art. 19 reconhece.","Camila pede a declara\xe7\xe3o da assinatura falsa",C.c8k,C.cwT,C.cXG],x.M)
C.cnz=w(["Pergunta: a\xe7\xe3o declarat\xf3ria precisa pedir dinheiro junto? Resposta: n\xe3o. O interesse pode limitar-se \xe0 declara\xe7\xe3o, como diz o art. 19.","Pergunta: o juiz pode declarar que uma rela\xe7\xe3o jur\xeddica n\xe3o existe? Resposta: sim. Exist\xeancia, inexist\xeancia e modo de ser s\xe3o declarados pelo inciso I.","Pergunta: documento com assinatura falsa pode ser objeto de declara\xe7\xe3o? Resposta: sim. Autenticidade ou falsidade de documento \xe9 o inciso II.","Pergunta: senten\xe7a declarat\xf3ria \xe9 s\xf3 uma opini\xe3o sem for\xe7a? Resposta: n\xe3o. Ela faz coisa julgada entre as partes sobre o ponto declarado.","Pergunta: modo de ser da rela\xe7\xe3o tamb\xe9m pode ser declarado? Resposta: sim. N\xe3o \xe9 s\xf3 existe ou n\xe3o existe, o juiz declara como a rela\xe7\xe3o \xe9."],x.s)
C.d_q=new A.a3(C.e_,["\xc0s vezes, s\xf3 a declara\xe7\xe3o j\xe1 resolve","O interesse do autor pode limitar-se \xe0 declara\xe7\xe3o da exist\xeancia, da inexist\xeancia ou do modo de ser de uma rela\xe7\xe3o jur\xeddica, ou da autenticidade ou da falsidade de um documento.","Nem todo processo pede dinheiro ou obriga\xe7\xe3o de fazer. \xc0s vezes a pessoa s\xf3 precisa que o juiz declare como as coisas s\xe3o: que um contrato existe ou n\xe3o existe, que uma rela\xe7\xe3o terminou, qual \xe9 o modo de ser dela, ou que a assinatura de um documento \xe9 aut\xeantica ou falsa. Essa declara\xe7\xe3o tira a incerteza que trava a vida da pessoa, permite negociar, vender, contratar e se defender com seguran\xe7a. O pedido \xe9 s\xf3 declarat\xf3rio, mas a senten\xe7a tem for\xe7a: depois dela, ningu\xe9m rediscute aquela exist\xeancia, inexist\xeancia ou autenticidade entre as partes.",C.cTC,C.cUq,C.cnz,"metodo_leigo_cpc_lote_017_020_2026_12_20"],x.M)
C.cmH=w(["Tribunal estrangeiro primeiro: a a\xe7\xe3o proposta l\xe1 fora n\xe3o induz litispend\xeancia no Brasil.","Mesma causa aqui: a autoridade brasileira pode conhecer da mesma causa, mesmo com processo l\xe1 fora.","Causas conexas tamb\xe9m: as causas ligadas \xe0 principal podem ser conhecidas pelo juiz brasileiro.","Ressalva dos tratados: tratados internacionais e acordos bilaterais em vigor no Brasil podem dizer o contr\xe1rio.","Homologa\xe7\xe3o continua poss\xedvel: causa pendente no Brasil n\xe3o impede homologar senten\xe7a estrangeira exigida para efeitos aqui.","Senten\xe7a estrangeira com efeitos no Brasil: quando a homologa\xe7\xe3o \xe9 exigida, ela segue o caminho pr\xf3prio dela."],x.s)
C.cbG=w(["Art. 24. A a\xe7\xe3o proposta perante tribunal estrangeiro n\xe3o induz litispend\xeancia e n\xe3o obsta a que a autoridade judici\xe1ria brasileira conhe\xe7a da mesma causa e das que lhe s\xe3o conexas, ressalvadas as disposi\xe7\xf5es em contr\xe1rio de tratados internacionais e acordos bilaterais em vigor no Brasil.","Par\xe1grafo \xfanico. A pend\xeancia de causa perante a jurisdi\xe7\xe3o brasileira n\xe3o impede a homologa\xe7\xe3o de senten\xe7a judicial estrangeira quando exigida para produzir efeitos no Brasil."],x.s)
C.cOm=w(["litispend\xeancia: a mesma causa j\xe1 pendente em outro ju\xedzo, que em regra trava a a\xe7\xe3o repetida.","causas conexas: causas ligadas entre si pelo pedido ou pela causa de pedir.","homologa\xe7\xe3o: o reconhecimento no Brasil de uma senten\xe7a estrangeira para ela produzir efeitos aqui.","tratado internacional: acordo entre pa\xedses, que pode trazer regra diferente para o caso."],x.s)
C.cGf=w(["N\xe3o induz litispend\xeancia.","N\xe3o obsta o juiz brasileiro.","Mesma causa pode andar aqui."],x.s)
C.cWy=new A.a3(C.bJ,["Processo l\xe1 fora",C.cGf,"L\xe1 fora n\xe3o trava aqui."],x.M)
C.cEN=w(["Tratados internacionais.","Acordos bilaterais em vigor.","Disposi\xe7\xe3o em contr\xe1rio vale."],x.s)
C.cWe=new A.a3(C.bJ,["Ressalva",C.cEN,"O tratado pode mudar a regra."],x.M)
C.ckx=w(["Causa pendente no Brasil.","N\xe3o impede homologar senten\xe7a de fora.","Quando exigida para efeitos aqui."],x.s)
C.cW1=new A.a3(C.bJ,["Homologa\xe7\xe3o",C.ckx,"Os dois caminhos coexistem."],x.M)
C.cjN=w([C.cWy,C.cWe,C.cW1],x.J)
C.chl=w(["n\xe3o induz litispend\xeancia","n\xe3o obsta o juiz brasileiro","ressalva dos tratados"],x.s)
C.cQo=w(["Uma a\xe7\xe3o \xe9 proposta em tribunal estrangeiro","A mesma causa \xe9 proposta no Brasil","Sem tratado em contr\xe1rio, o juiz daqui conhece","Os dois processos seguem seus caminhos"],x.s)
C.cPW=w(["Situa\xe7\xe3o","Efeito"],x.s)
C.cNW=w(["A\xe7\xe3o no tribunal estrangeiro","N\xe3o induz litispend\xeancia aqui"],x.s)
C.cyl=w(["Mesma causa no Brasil","Juiz brasileiro pode conhecer"],x.s)
C.cBi=w(["Tratado em contr\xe1rio","A ressalva pode travar"],x.s)
C.c5C=w([C.cNW,C.cyl,C.cBi],x.E)
C.cXU=new A.a3(C.bY,["Processo fora e processo aqui",C.cPW,C.c5C],x.M)
C.cTB=new A.a3(C.fO,["Entenda o art. 24: dois processos podem andar, um l\xe1 e um aqui","A\xe7\xe3o em tribunal estrangeiro n\xe3o induz litispend\xeancia nem obsta o juiz brasileiro, salvo tratado ou acordo em contr\xe1rio.",C.cmH,C.cbG,y.o,C.cOm,C.cjN,C.chl,C.cQo,C.cXU],x.M)
C.c_I=w(["pe\xe7as defeituosas na f\xe1brica","a\xe7\xe3o primeiro l\xe1 fora","litispend\xeancia afastada"],x.s)
C.c7z=w(["O fornecedor entrega pe\xe7as defeituosas","Ele processa Ricardo no pa\xeds dele","Ricardo entra com a a\xe7\xe3o no Brasil","O juiz brasileiro conhece da causa"],x.s)
C.c4D=w(["Alega\xe7\xe3o","Resposta do art. 24"],x.s)
C.cgz=w(["J\xe1 tem processo l\xe1 fora","N\xe3o induz litispend\xeancia aqui"],x.s)
C.cbV=w(["Mesma causa n\xe3o pode andar","N\xe3o obsta o juiz brasileiro"],x.s)
C.c18=w(["Sem tratado em contr\xe1rio","Processo daqui segue"],x.s)
C.cPv=w([C.cgz,C.cbV,C.c18],x.E)
C.cY1=new A.a3(C.bY,["No caso do Ricardo",C.c4D,C.cPv],x.M)
C.cUm=new A.a3(C.eG,["Ricardo importa pe\xe7as para a f\xe1brica dele em Campinas e assinou contrato com um fornecedor estrangeiro, que entregou pe\xe7as defeituosas e ainda cobrou o pre\xe7o cheio. O fornecedor entrou primeiro com a\xe7\xe3o no tribunal do pa\xeds dele cobrando a fatura. Ricardo, que teve a linha de produ\xe7\xe3o parada por causa das pe\xe7as, entrou com a\xe7\xe3o no Brasil pedindo indeniza\xe7\xe3o e a declara\xe7\xe3o de que n\xe3o devia o valor cobrado. O fornecedor alegou litispend\xeancia, dizendo que a causa j\xe1 estava l\xe1 fora. O juiz brasileiro afastou a alega\xe7\xe3o: a\xe7\xe3o perante tribunal estrangeiro n\xe3o induz litispend\xeancia nem obsta o conhecimento da mesma causa e das conexas aqui, sem tratado em contr\xe1rio entre os pa\xedses, e o processo de Ricardo seguiu no Brasil.","Ricardo processa aqui mesmo com a\xe7\xe3o l\xe1 fora",C.c_I,C.c7z,C.cY1],x.M)
C.cmq=w(["Pergunta: a\xe7\xe3o em tribunal estrangeiro induz litispend\xeancia no Brasil? Resposta: n\xe3o. O art. 24 diz expressamente que n\xe3o induz.","Pergunta: processo l\xe1 fora impede o juiz brasileiro de conhecer da mesma causa? Resposta: n\xe3o obsta, nem da mesma causa nem das conexas.","Pergunta: tratado internacional pode mudar essa regra? Resposta: sim. Ficam ressalvadas as disposi\xe7\xf5es em contr\xe1rio de tratados e acordos bilaterais em vigor.","Pergunta: causa pendente no Brasil impede homologar senten\xe7a estrangeira? Resposta: n\xe3o impede, quando a homologa\xe7\xe3o \xe9 exigida para produzir efeitos no Brasil.","Pergunta: litispend\xeancia entre dois processos brasileiros segue a mesma regra do art. 24? Resposta: n\xe3o. O artigo trata de tribunal estrangeiro, dentro do Brasil a litispend\xeancia tem regra pr\xf3pria."],x.s)
C.d_r=new A.a3(C.e_,["Processo l\xe1 fora n\xe3o trava o processo no Brasil","A a\xe7\xe3o proposta perante tribunal estrangeiro n\xe3o induz litispend\xeancia e n\xe3o obsta a que a autoridade judici\xe1ria brasileira conhe\xe7a da mesma causa e das conexas, ressalvados tratados internacionais e acordos bilaterais em vigor no Brasil.","Litispend\xeancia \xe9 a mesma causa j\xe1 pendente em outro ju\xedzo, que normalmente trava a segunda a\xe7\xe3o. Com tribunal estrangeiro, a regra muda: o processo l\xe1 fora n\xe3o induz litispend\xeancia aqui e n\xe3o impede o juiz brasileiro de conhecer da mesma causa e das que lhe s\xe3o conexas. A ressalva s\xe3o os tratados internacionais e acordos bilaterais em vigor no Brasil que digam o contr\xe1rio. E a pend\xeancia de causa no Brasil n\xe3o impede a homologa\xe7\xe3o de senten\xe7a estrangeira quando ela for exigida para produzir efeitos aqui.",C.cTB,C.cUm,C.cmq,"metodo_leigo_cpc_lote_021_024_2026_12_20"],x.M)
C.cBQ=w(["Fins sociais e bem comum: a decis\xe3o olha al\xe9m da briga dos dois lados e considera o efeito dela na sociedade, sem premiar abuso nem criar injusti\xe7a coletiva.","Dignidade da pessoa humana: nenhuma decis\xe3o pode esmagar a pessoa, tirando o m\xednimo para viver com dignidade, como moradia, alimenta\xe7\xe3o e sal\xe1rio de subsist\xeancia.","Proporcionalidade: a medida do juiz precisa caber no tamanho do problema, nem fraca a ponto de n\xe3o resolver, nem pesada a ponto de punir al\xe9m do necess\xe1rio.","Razoabilidade: bom senso no caso concreto, evitando decis\xe3o absurda que a letra fria produziria sem olhar as circunst\xe2ncias reais.","Legalidade: o juiz continua preso \xe0 lei. Fins sociais e dignidade orientam a aplica\xe7\xe3o da lei, n\xe3o substituem a lei pela vontade do juiz.","Publicidade e efici\xeancia: decis\xe3o \xe0s claras, fundamentada e acess\xedvel \xe0s partes, com o processo andando sem desperd\xedcio de tempo, dinheiro e atos in\xfateis."],x.s)
C.c7M=w(["Art. 8\xba. Ao aplicar o ordenamento jur\xeddico, o juiz atender\xe1 aos fins sociais e \xe0s exig\xeancias do bem comum, resguardando e promovendo a dignidade da pessoa humana e observando a proporcionalidade, a razoabilidade, a legalidade, a publicidade e a efici\xeancia."],x.s)
C.cB0=w(["ordenamento jur\xeddico: o conjunto das leis e normas do pa\xeds, que o juiz aplica ao caso concreto.","fins sociais e bem comum: o efeito da decis\xe3o na sociedade e no interesse de todos, al\xe9m do interesse dos dois lados da briga.","dignidade da pessoa humana: o valor que impede a pessoa de ser tratada como coisa e protege o m\xednimo para uma vida digna.","proporcionalidade: equil\xedbrio entre a medida adotada e o problema, sem excesso e sem falta.","razoabilidade: bom senso aplicado ao caso concreto, fugindo da decis\xe3o absurda.","legalidade, publicidade e efici\xeancia: decidir conforme a lei, \xe0s claras e sem desperd\xedcio de tempo e de recursos."],x.s)
C.c9A=w(["Fins sociais da lei aplicada.","Exig\xeancias do bem comum.","Efeito da decis\xe3o al\xe9m dos dois lados."],x.s)
C.cX8=new A.a3(C.eH,[C.c9A,"A briga \xe9 de dois, o efeito \xe9 de todos.","Olhar amplo"],x.M)
C.cwW=w(["Dignidade resguardada e promovida.","M\xednimo para viver protegido.","Medida proporcional e razo\xe1vel."],x.s)
C.cX2=new A.a3(C.eH,[C.cwW,"Ningu\xe9m vira n\xfamero no processo.","Pessoa no centro"],x.M)
C.cjw=w(["Legalidade: preso \xe0 lei, sem inventar regra.","Publicidade: decis\xe3o \xe0s claras e fundamentada.","Efici\xeancia: sem desperd\xedcio de tempo e atos."],x.s)
C.cX7=new A.a3(C.eH,[C.cjw,"Justi\xe7a humana, mas dentro da lei.","Jeito de decidir"],x.M)
C.csk=w([C.cX8,C.cX2,C.cX7],x.J)
C.cs_=w(["fins sociais e bem comum","dignidade da pessoa","medida proporcional"],x.s)
C.cCN=w(["O juiz aplica a lei ao caso concreto","Olha o efeito na vida da pessoa","Escolhe medida proporcional e razo\xe1vel","Decide \xe0s claras, sem desperd\xedcio"],x.s)
C.c49=w(["Cuidado","O que manda"],x.s)
C.cfn=w(["Dignidade","Proteger o m\xednimo para viver"],x.s)
C.cD_=w(["Proporcionalidade","Medida do tamanho do problema"],x.s)
C.ckj=w(["Legalidade","Decidir dentro da lei, sem inventar"],x.s)
C.czW=w([C.cfn,C.cD_,C.ckj],x.E)
C.cXz=new A.a3(C.bY,["Os cuidados do juiz",C.c49,C.czW],x.M)
C.cTo=new A.a3(C.fO,["Entenda o art. 8: fins sociais, dignidade e os cinco cuidados do juiz","O juiz aplica o ordenamento jur\xeddico atendendo aos fins sociais e ao bem comum, promovendo a dignidade da pessoa humana, com proporcionalidade, razoabilidade, legalidade, publicidade e efici\xeancia.",C.cBQ,C.c7M,y.d,C.cB0,C.csk,C.cs_,C.cCN,C.cXz],x.M)
C.cfc=w(["d\xedvida de R$ 22.000","desconto limitado","aluguel e mercado preservados"],x.s)
C.c3n=w(["Andr\xe9 deve R$ 22.000 e fica sem o carro","A financeira pede bloqueio de toda a renda","O juiz limita o desconto mensal","A d\xedvida \xe9 paga sem tirar moradia e comida"],x.s)
C.cfs=w(["Parte","Resultado"],x.s)
C.c6M=w(["Financeira","Recebe m\xeas a m\xeas at\xe9 quitar"],x.s)
C.ciz=w(["Andr\xe9","Continua trabalhando e pagando"],x.s)
C.cPs=w(["Filha de seis anos","Moradia e alimenta\xe7\xe3o preservadas"],x.s)
C.cfH=w([C.c6M,C.ciz,C.cPs],x.E)
C.cXV=new A.a3(C.bY,["No caso do Andr\xe9",C.cfs,C.cfH],x.M)
C.cUz=new A.a3(C.eG,["Andr\xe9, motorista de aplicativo, devia R$ 22.000 a uma financeira e n\xe3o conseguiu pagar depois que o carro ficou dois meses na oficina. A financeira pediu o bloqueio de todo o dinheiro que ca\xeda na conta dele, inclusive o valor do trabalho do m\xeas, que pagava o aluguel da casa onde Andr\xe9 mora com a filha de seis anos e a compra do mercado. O juiz reconheceu a d\xedvida e manteve a cobran\xe7a, mas limitou o desconto mensal a uma parte da renda de Andr\xe9, preservando o valor necess\xe1rio para moradia e alimenta\xe7\xe3o da fam\xedlia, e explicou os motivos na decis\xe3o p\xfablica do processo. A financeira continuou recebendo, m\xeas a m\xeas, at\xe9 quitar o d\xe9bito, e Andr\xe9 continuou trabalhando e sustentando a filha. O juiz aplicou a lei da cobran\xe7a sem esmagar a dignidade de Andr\xe9, com medida proporcional ao problema e eficiente para os dois lados.","O sal\xe1rio de Andr\xe9 n\xe3o some inteiro na d\xedvida",C.cfc,C.c3n,C.cXV],x.M)
C.bZJ=w(["Pergunta: o art. 8 permite ao juiz decidir contra a lei em nome do bem comum? Resposta: n\xe3o. A legalidade est\xe1 na lista do pr\xf3prio artigo. Fins sociais e dignidade orientam a aplica\xe7\xe3o da lei, n\xe3o autorizam ignor\xe1-la.","Pergunta: proporcionalidade e razoabilidade s\xe3o a mesma coisa? Resposta: s\xe3o primas, n\xe3o g\xeameas. Proporcionalidade mede o tamanho da medida diante do problema, razoabilidade \xe9 o bom senso no caso concreto.","Pergunta: proteger a dignidade do devedor significa apagar a d\xedvida? Resposta: n\xe3o. A cobran\xe7a continua, mas sem tirar o m\xednimo para a pessoa viver, como moradia, alimenta\xe7\xe3o e sal\xe1rio de subsist\xeancia.","Pergunta: publicidade no art. 8 \xe9 o juiz divulgar o processo na imprensa? Resposta: n\xe3o. \xc9 decidir \xe0s claras, com fundamenta\xe7\xe3o acess\xedvel \xe0s partes, ressalvados os casos de segredo de justi\xe7a previstos em lei.","Pergunta: efici\xeancia \xe9 decidir r\xe1pido de qualquer jeito? Resposta: n\xe3o. \xc9 resolver sem desperd\xedcio de tempo e de atos, mantendo defesa, contradit\xf3rio e qualidade da decis\xe3o."],x.s)
C.d_s=new A.a3(C.e_,["O juiz decide olhando a vida real, sem sair da lei","Ao aplicar a lei, o juiz deve buscar os fins sociais e o bem comum, proteger e promover a dignidade da pessoa humana e observar proporcionalidade, razoabilidade, legalidade, publicidade e efici\xeancia.","Isso n\xe3o autoriza o juiz a decidir pelo cora\xe7\xe3o ou inventar regra pr\xf3pria. A legalidade continua mandando: a decis\xe3o nasce da lei. O art. 8 manda olhar o efeito da decis\xe3o na vida das pessoas e na sociedade, escolher a medida proporcional ao problema, agir com bom senso, decidir \xe0s claras e sem desperd\xedcio de tempo e de recursos. \xc9 o equil\xedbrio entre a letra da lei e a consequ\xeancia humana da decis\xe3o.",C.cTo,C.cUz,C.bZJ,"metodo_leigo_cpc_lote_005_008_2026_12_20"],x.M)
C.d6Z={cf88:0,cf:1,"cf88-adct":2}
C.ali=new A.a3(C.d6Z,["cf88","cf88","cf88-adct"],x.l)
C.d7T={eca:0,"estatuto-eca":1,eca_estatuto_crianca_adolescente:2,ei:3,"estatuto-idoso":4,ei_estatuto_idoso:5,eoab:6,"estatuto-oab":7,eoab_estatuto_oab:8,ec:9,"estatuto-cidade":10,ec_estatuto_cidade:11,ed:12,"estatuto-desarmamento":13,ed_estatuto_desarmamento:14,epd:15,"estatuto-pessoa-deficiencia":16,epd_estatuto_pessoa_deficiencia:17,eir:18,"estatuto-igualdade-racial":19,eir_estatuto_igualdade_racial:20,ej:21,"estatuto-juventude":22,ej_estatuto_juventude:23,emet:24,"estatuto-metropole":25,emet_estatuto_metropole:26,em:27,"estatuto-militares":28,em_estatuto_militares:29,eind:30,"estatuto-indio":31,eind_estatuto_indio:32,eref:33,"estatuto-refugiado":34,eref_estatuto_refugiado:35,eterra:36,"estatuto-terra":37,eterra_estatuto_terra:38,et:39,"estatuto-torcedor":40,et_estatuto_torcedor:41,epc:42,"estatuto-cancer":43,"estatuto-pessoa-cancer":44,epc_estatuto_pessoa_cancer:45,eme:46,"estatuto-mpe":47,"estatuto-microempresa":48,eme_estatuto_microempresa:49,"lc-simples-nacional":50,l8112:51,"lei-servidor":52}
C.d0b=new A.a3(C.d7T,["estatuto-eca","estatuto-eca","estatuto-eca","estatuto-idoso","estatuto-idoso","estatuto-idoso","estatuto-oab","estatuto-oab","estatuto-oab","estatuto-cidade","estatuto-cidade","estatuto-cidade","estatuto-desarmamento","estatuto-desarmamento","estatuto-desarmamento","estatuto-pessoa-deficiencia","estatuto-pessoa-deficiencia","estatuto-pessoa-deficiencia","estatuto-igualdade-racial","estatuto-igualdade-racial","estatuto-igualdade-racial","estatuto-juventude","estatuto-juventude","estatuto-juventude","estatuto-metropole","estatuto-metropole","estatuto-metropole","estatuto-militares","estatuto-militares","estatuto-militares","estatuto-indio","estatuto-indio","estatuto-indio","estatuto-refugiado","estatuto-refugiado","estatuto-refugiado","estatuto-terra","estatuto-terra","estatuto-terra","estatuto-torcedor","estatuto-torcedor","estatuto-torcedor","estatuto-cancer","estatuto-cancer","estatuto-cancer","estatuto-cancer","estatuto-mpe","estatuto-mpe","estatuto-mpe","estatuto-mpe","estatuto-mpe","lei-servidor","lei-servidor"],x.l)
C.aT5=new A.F(1,1,0.9529411764705882,0.8784313725490196,D.q)
C.aVq=new A.F(1,1,0.8784313725490196,0.6980392156862745,D.q)
C.aWQ=new A.F(1,1,0.8,0.5019607843137255,D.q)
C.aRv=new A.F(1,1,0.7176470588235294,0.30196078431372547,D.q)
C.aTY=new A.F(1,1,0.6549019607843137,0.14901960784313725,D.q)
C.aV5=new A.F(1,1,0.596078431372549,0,D.q)
C.aVK=new A.F(1,0.984313725490196,0.5490196078431373,0,D.q)
C.aTA=new A.F(1,0.9607843137254902,0.48627450980392156,0,D.q)
C.aVG=new A.F(1,0.9372549019607843,0.4235294117647059,0,D.q)
C.aS8=new A.F(1,0.9019607843137255,0.3176470588235294,0,D.q)
C.d_C=new A.dx([50,C.aT5,100,C.aVq,200,C.aWQ,300,C.aRv,400,C.aTY,500,C.aV5,600,C.aVK,700,C.aTA,800,C.aVG,900,C.aS8],x.g4)
C.QY=new A.Xp(C.d_C,1,1,0.596078431372549,0,D.q)
C.aTM=new A.F(1,1,0.9921568627450981,0.9058823529411765,D.q)
C.aWO=new A.F(1,1,0.9764705882352941,0.7686274509803922,D.q)
C.aUN=new A.F(1,1,0.9607843137254902,0.615686274509804,D.q)
C.aVR=new A.F(1,1,0.9450980392156862,0.4627450980392157,D.q)
C.aWL=new A.F(1,1,0.9333333333333333,0.34509803921568627,D.q)
C.aRm=new A.F(1,1,0.9215686274509803,0.23137254901960785,D.q)
C.aW5=new A.F(1,0.9921568627450981,0.8470588235294118,0.20784313725490197,D.q)
C.aUr=new A.F(1,0.984313725490196,0.7529411764705882,0.17647058823529413,D.q)
C.aUm=new A.F(1,0.9764705882352941,0.6588235294117647,0.1450980392156863,D.q)
C.aTx=new A.F(1,0.9607843137254902,0.4980392156862745,0.09019607843137255,D.q)
C.d_B=new A.dx([50,C.aTM,100,C.aWO,200,C.aUN,300,C.aVR,400,C.aWL,500,C.aRm,600,C.aW5,700,C.aUr,800,C.aUm,900,C.aTx],x.g4)
C.GJ=new A.Xp(C.d_B,1,1,0.9215686274509803,0.23137254901960785,D.q)
C.dco=new A.v(11.75,3.75)
C.dcD=new A.v(0,0.025)
C.azU=new B.aWo(null)
C.aPt=new A.cV(D.x,null,null,C.azU,null)
C.de0=new A.C(Cj.jO,C.aPt,null)
C.elW=new A.E("Buscando tr\xeas videoaulas deste tema...",null,D.Ue,D.I,null,null,null,null,null,null,null)
C.dWO=new A.t(!0,D.c7,null,null,null,null,13.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ejt=new A.E("A primeira busca pode levar alguns segundos.",null,C.dWO,D.I,null,null,null,null,null,null,null)
C.cQy=w([D.tR,D.bK,C.elW,D.ah,C.ejt],x.p)
C.aXg=new A.ea(D.B,D.d,D.e,D.j,null,D.i,null,0,C.cQy,null)
C.deh=new A.C(C5.a_w,C.aXg,null)
C.bt3=new A.a4(BR.yu,6,D.c6,null,null,null)
C.deq=new A.C(T.ns,C.bt3,null)
C.d4q=new BY.DO(D.ai,"Ouvindo o grifo por voz",null)
C.deB=new A.C(D.bO,C.d4q,null)
C.em0=new A.E("Este PDF n\xe3o traz cap\xedtulos marcados. Use as miniaturas para navegar pelas p\xe1ginas.",null,D.iX,null,null,null,null,null,null,null,null)
C.deP=new A.C(D.ak,C.em0,null)
C.brQ=new A.a4(BV.qU,20,D.c6,null,null,null)
C.dfo=new A.C(C1.Mt,C.brQ,null)
C.b2p=new A.O(10,18,10,0)
C.dfx=new A.C(C.b2p,C.azU,null)
C.vR=new B.btg(2,"annotationAndForms")
C.dnk=new B.bth(1,"center")
C.dnt=new B.aaf(0,"fit")
C.dnu=new B.aaf(1,"fill")
C.zy=new B.aaf(3,"none")
C.RE=new B.qM(0,"top")
C.dnJ=new B.qM(1,"left")
C.amH=new B.qM(10,"bottomLeft")
C.dnK=new B.qM(11,"bottomCenter")
C.amI=new B.qM(12,"bottomRight")
C.dnL=new B.qM(2,"right")
C.H5=new B.qM(3,"bottom")
C.amJ=new B.qM(4,"topLeft")
C.dnM=new B.qM(5,"topCenter")
C.amK=new B.qM(6,"topRight")
C.dnN=new B.qM(7,"centerLeft")
C.dnO=new B.qM(8,"center")
C.dnP=new B.qM(9,"centerRight")
C.RF=new B.aak(0,"high")
C.H6=new B.aak(2,"low")
C.dnU=new B.j4(0,0,0,0)
C.mD=new B.lD(0,"ltr")
C.H7=new B.lD(1,"rtl")
C.zz=new B.lD(2,"vrtl")
C.H8=new B.lD(3,"unknown")
C.vS=new B.azV(0,"a")
C.RG=new B.azV(1,"b")
C.b1s=new A.b2(6e4)
C.dnV=new B.azW(D.iE,D.D1,C.b1s)
C.dnW=new B.Y7(0,"tap")
C.dnX=new B.Y7(1,"doubleTap")
C.dnY=new B.Y7(2,"longPress")
C.dnZ=new B.Y7(3,"secondaryTap")
C.amL=new B.Pv(0,"selectedText")
C.amM=new B.Pv(1,"nonSelectedText")
C.amN=new B.Pv(2,"background")
C.do_=new B.aar(12,2.5)
C.do0=new B.aar(8,2.7777777777777777)
C.amO=new B.Pw(0,"normal")
C.amP=new B.Pw(1,"hover")
C.amQ=new B.Pw(2,"dragging")
C.RH=new B.E2(0,"detached")
C.do1=new B.E2(2,"noVisiblePages")
C.rI=new B.E2(3,"pending")
C.do2=new B.E2(4,"failed")
C.do3=new B.E2(5,"ready")
C.dqv=new B.buS(1,"bgra8888")
C.e09=new A.t(!0,D.o,null,null,null,null,11,D.p,null,null,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e80=new A.E("Ouvir",null,C.e09,null,null,null,null,null,null,null,null)
C.drA=new A.e0(null,null,null,0,null,null,C.e80,null)
C.dsy=new B.hw("Liga\xe7\xf5es diretas","Territorialidade, lugar do crime e pena cumprida","O art. 5\xba \xe9 a regra geral da territorialidade, crime no Brasil sob lei brasileira. O art. 6\xba diz onde o crime se considera praticado. O art. 8\xba manda atenuar ou computar a pena j\xe1 cumprida no estrangeiro pelo mesmo crime.",D.t,Ap.Ej,D.t,null,D.t)
C.dF1=new A.ag(11,5,22,19)
C.dF2=new A.ag(11,9,17,15)
C.dFh=new A.ag(-17976931348623157e292,-17976931348623157e292,17976931348623157e292,17976931348623157e292)
C.dFQ=new B.En(C.lx,null)
C.aGp=new A.ay(A6.w4,A6.w4,D.aB,D.aB)
C.dGK=new A.bd(C.aGp,D.A)
C.bsy=new A.a4(D.dx,20,D.bT,null,null,null)
C.dW7=new A.t(!0,D.bT,null,null,null,null,14.5,D.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.emm=new A.E("Assistir agora",null,C.dW7,null,null,null,null,null,null,null,null)
C.ck7=w([C.bsy,D.ip,C.emm],x.p)
C.dHz=new A.aV(D.F,D.d,D.e,D.j,null,D.i,null,0,C.ck7,null)
C.bsG=new A.a4(D.kA,22,D.bc,null,null,null)
C.eak=new A.E("Um exemplo para testar se entendeu",null,D.it,null,null,null,null,null,null,null,null)
C.b7r=new A.aO(1,D.P,C.eak,null)
C.c4Q=w([C.bsG,D.O,C.b7r],x.p)
C.dHF=new A.aV(D.F,D.d,D.e,D.j,null,D.i,null,0,C.c4Q,null)
C.bvV=new A.a4(B7.hr,16,D.f,null,null,null)
C.edj=new A.E("Ver no Planalto",null,D.hV,null,null,null,null,null,null,null,null)
C.c7_=w([C.bvV,D.O,C.edj],x.p)
C.dHT=new A.aV(D.F,D.d,D.E,D.j,null,D.i,null,0,C.c7_,null)
C.d81={CP:0,CC:1,CPP:2,CLT:3,CDC:4,CTN:5,CTB:6,CE:7,CPM:8,CPPM:9,CCOM:10,CFLOR:11,CMIN:12,CAGUA:13,CTEL:14,CF88:15}
C.dK0=new A.c5(C.d81,16,x.b)
C.d61={Ideia:0,Entenda:1,Exemplo:2,Pegadinhas:3}
C.dK3=new A.c5(C.d61,4,x.b)
C.d69={a:0,ao:1,aos:2,as:3,com:4,da:5,das:6,de:7,do:8,dos:9,e:10,em:11,na:12,nas:13,no:14,nos:15,o:16,os:17,para:18,pela:19,pelas:20,pelo:21,pelos:22,por:23,que:24,se:25,um:26,uma:27,art:28,artigo:29,lei:30,codigo:31,direito:32,videoaula:33,aula:34}
C.dKs=new A.c5(C.d69,35,x.b)
C.d6G={cp:0,cc:1,cpc:2,eoab:3,ei:4}
C.dLh=new A.c5(C.d6G,5,x.b)
C.d5S={Entenda:0,Exemplo:1}
C.dLi=new A.c5(C.d5S,2,x.b)
C.dNx=new A.aa(44,44,null,null)
C.aGw=new A.ay(D.mF,D.mF,D.mF,D.mF)
C.bYE=new A.n7(4,C.aGw,null,null,D.o,null,null,null,null)
C.dNM=new A.aa(180,null,C.bYE,null)
C.bvr=new A.a4(D.cS,21,D.bT,null,null,null)
C.dNW=new A.aa(44,44,C.bvr,null)
C.aQq=new A.hJ(2.4,null,null,null,null,D.o,null,null,null,null)
C.dNY=new A.aa(22,22,C.aQq,null)
C.bp4=new A.a4(Ay.v1,null,D.Z1,null,null,null)
C.aPL=new A.cV(D.x,null,null,C.bp4,null)
C.dO_=new A.aa(null,200,C.aPL,null)
C.eip=new A.E("T",null,D.av8,null,null,null,null,null,null,null,null)
C.aPW=new A.cV(D.x,null,null,C.eip,null)
C.dO1=new A.aa(44,44,C.aPW,null)
C.fcW=new A.z("rodape-artigo-oculto",x.O)
C.dO5=new A.aa(0,0,null,C.fcW)
C.bwo=new A.a4(D.cN,22,D.f,null,null,null)
C.dOu=new A.aa(44,44,C.bwo,null)
C.dQd=new A.m5("pdfrx.backgroundWork")
C.atY=new A.ws("move")
C.atZ=new A.ws("none")
C.dS0=new A.a_c(1,"sentences")
C.auS=new A.bm(" \u2014 ",null,null,D.a3,null,null,null,null,null,null,null)
C.dTW=new A.t(!0,C.CA,null,null,null,null,11.5,D.p,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dU1=new A.t(!0,null,null,null,null,null,17,null,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dUs=new A.t(!0,D.o,null,null,null,null,20,D.an,null,0.4,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dUA=new A.t(!0,D.a4,null,null,null,null,16,null,null,null,null,null,1.52,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dUN=new A.t(!0,D.f,null,null,null,null,19,D.an,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.TD=new A.t(!0,D.bT,null,"Barlow",null,null,null,D.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dVz=new A.t(!0,D.a5,null,null,null,null,18,D.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dVP=new A.t(!0,D.f,null,"PlusJakartaSans",null,null,30,D.fe,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.TF=new A.t(!0,D.f,null,null,null,null,23,D.an,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ava=new A.t(!0,I.kj,null,null,null,null,15.5,D.p,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dWh=new A.t(!0,D.a5,null,null,null,null,15.5,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dWq=new A.t(!0,D.f,null,null,null,null,19,D.an,null,null,null,null,1.38,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dWv=new A.t(!0,D.f,null,null,null,null,16.5,D.p,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dWM=new A.t(!0,D.bs,null,null,null,null,16,D.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dX0=new A.t(!0,D.f,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.aTE=new A.F(1,0.09019607843137255,0.1450980392156863,0.32941176470588235,D.q)
C.dX9=new A.t(!0,C.aTE,null,null,null,null,12,D.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dXb=new A.t(!0,D.a5,null,null,null,null,19,D.an,null,null,null,null,1.42,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dXg=new A.t(!0,D.f,null,null,null,null,26,D.an,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dXI=new A.t(!0,D.c6,null,null,null,null,12.5,D.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dXR=new A.t(!0,D.a5,null,null,null,null,19,D.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dY8=new A.t(!0,D.f,null,null,null,null,16,D.p,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dYD=new A.t(!0,D.f,null,null,null,null,15,D.p,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.avw=new A.t(!0,D.f,null,null,null,null,16.5,D.p,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dZ8=new A.t(!0,A5.cT,null,null,null,null,12.5,D.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dZi=new A.t(!0,D.a5,null,null,null,null,16,D.p,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dZl=new A.t(!0,D.f,null,null,null,null,18,D.an,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.TU=new A.t(!0,D.qg,null,null,null,null,12,D.p,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dZK=new A.t(!0,D.f,null,null,null,null,28,D.Y,null,null,null,null,1.08,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e_G=new A.t(!0,D.a5,null,null,null,null,16,D.p,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e_N=new A.t(!0,D.jF,null,null,null,null,13,D.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e03=new A.t(!0,D.a5,null,null,null,null,27,D.Y,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e0f=new A.t(!0,D.a5,null,null,null,null,14.5,null,null,null,null,null,1.48,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.avW=new A.t(!0,D.f,null,null,null,null,17,D.an,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e0Z=new A.t(!0,C.YJ,null,null,null,null,10.5,D.p,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e2b=new A.t(!0,D.bT,null,null,null,null,13,D.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e2d=new A.t(!0,D.a5,null,null,null,null,24,D.p,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e2r=new A.t(!0,D.ne,null,null,null,null,13,D.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e2t=new A.t(!0,D.a4,null,null,null,null,14,D.p,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e2U=new A.t(!0,D.o,null,null,null,null,20,D.an,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e4e=new A.t(!0,D.f,null,null,null,null,18,D.an,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e4n=new A.t(!0,D.c7,null,null,null,null,13.5,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.awA=new A.t(!0,D.f,null,null,null,null,11,D.Y,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e58=new A.t(!0,Av.ou,null,null,null,null,12,D.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e5j=new A.t(!0,D.f,null,null,null,null,14,D.p,null,null,null,null,1.05,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e5m=new A.t(!0,D.f,null,null,null,null,20,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e5r=new A.t(!0,D.a5,null,null,null,null,17,D.p,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e6h=new A.t(!0,D.hK,null,null,null,null,14.5,D.p,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e7q=new A.E("Confira sua conex\xe3o e toque em tentar de novo.",null,null,D.I,null,null,null,null,null,null,null)
C.e7z=new A.E("Ouvir esta p\xe1gina",null,null,null,null,null,null,null,null,null,null)
C.e7O=new A.E("Preparando as primeiras p\xe1ginas",null,D.t7,null,null,null,null,null,null,null,null)
C.e7W=new A.E("PERGUNTAS E PISTAS",null,C.avy,null,null,null,null,null,null,null,null)
C.dVX=new A.t(!0,D.f,null,null,null,null,26,D.Y,null,null,null,null,1.05,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e92=new A.E("Resumo",null,C.dVX,null,null,null,null,null,null,null,null)
C.avL=new A.t(!0,D.dN,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e94=new A.E("Apagar anota\xe7\xe3o",null,C.avL,null,null,null,null,null,null,null,null)
C.e9O=new A.E("Tags",null,D.bh,null,null,null,null,null,null,null,null)
C.e3G=new A.t(!0,A5.cT,null,null,null,null,11,D.Y,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ea2=new A.E("RESUMO DO RODAP\xc9",null,C.e3G,null,null,null,null,null,null,null,null)
C.ebq=new A.E("Praticar",null,Af.IU,null,null,null,null,null,null,null,null)
C.e70=new A.t(!0,D.ne,null,null,null,null,11,D.Y,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ebs=new A.E("RESUMO CONCEITUAL",null,C.e70,null,null,null,null,null,null,null,null)
C.ebA=new A.E("Escutar p\xedlula do artigo",null,null,null,null,null,null,null,null,null,null)
C.ec9=new A.E("Remover",null,null,null,null,null,null,null,null,null,null)
C.ecz=new A.E("Anterior",null,null,null,null,null,null,null,null,null,null)
C.ecD=new A.E("Onde a banca tenta confundir",null,C.TF,null,null,null,null,null,null,null,null)
C.edi=new A.E("Ir",null,null,null,null,null,null,null,null,null,null)
C.edE=new A.E("Ir para p\xe1gina",null,null,null,null,null,null,null,null,null,null)
C.edH=new A.E("Ouvir a aula inteira",null,null,null,null,null,null,null,null,null,null)
C.edQ=new A.E("Grifar",null,D.he,null,null,null,null,null,null,null,null)
C.eeu=new A.E("Come\xe7ar do in\xedcio",null,null,null,null,null,null,null,null,null,null)
C.e_l=new A.t(!0,D.bs,null,null,null,null,15,D.p,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.efa=new A.E("Feche a tela e explique em voz alta, sem ler. Se travar numa parte, volte s\xf3 nela. \xc9 ali que o estudo precisa continuar.",null,C.e_l,null,null,null,null,null,null,null,null)
C.e2F=new A.t(!0,D.f,null,null,null,null,11,D.Y,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.egf=new A.E("M\xc9TODO FEYNMAN",null,C.e2F,null,null,null,null,null,null,null,null)
C.e5G=new A.t(!0,D.a4,null,null,null,null,15,D.p,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.egX=new A.E("Esta aula ainda n\xe3o entrou no acervo. Volte em breve, o conte\xfado aparece aqui assim que for publicado.",null,C.e5G,D.I,null,null,null,null,null,null,null)
C.eh3=new A.E("Cor do grifo",null,D.bh,null,null,null,null,null,null,null,null)
C.dVf=new A.t(!0,D.c7,null,null,null,null,15,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ehJ=new A.E("Tr\xeas videoaulas sobre este tema. Escolha a que combina com o seu jeito de estudar.",null,C.dVf,null,null,null,null,null,null,null,null)
C.ehL=new A.E("Videoaula",null,D.bh,null,null,null,null,null,null,null,null)
C.eiA=new A.E("Apagar todos",null,C.avL,null,null,null,null,null,null,null,null)
C.ej1=new A.E("M\xc9TODO CORNELL",null,C.awA,null,null,null,null,null,null,null,null)
C.ej6=new A.E("N\xe3o foi poss\xedvel abrir este PDF agora.",null,D.IO,D.I,null,null,null,null,null,null,null)
C.ax9=new A.E("Sua anota\xe7\xe3o",null,D.bh,null,null,null,null,null,null,null,null)
C.ejM=new A.E("Anota\xe7\xe3o do artigo",null,D.he,null,null,null,null,null,null,null,null)
C.e6W=new A.t(!0,D.f,null,null,null,null,18,D.an,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ekN=new A.E("\xd7",null,C.e6W,null,null,null,null,null,null,null,null)
C.elm=new A.E("Abrindo o livro",null,Ad.wA,null,null,null,null,null,null,null,null)
C.emj=new A.E("A cena do caso, antes da decis\xe3o.",null,AJ.U3,null,null,null,null,null,null,null,null)
C.emV=new A.E("Voc\xea parou nessa p\xe1gina na \xfaltima leitura.",null,BD.avG,null,null,null,null,null,null,null,null)
C.e1P=new A.t(!0,I.kj,null,null,null,null,15.5,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.enF=new A.E("As trocas mais comuns em prova, guardadas s\xf3 nesta aba, sem repetir o Entenda.",null,C.e1P,null,null,null,null,null,null,null,null)
C.enH=new A.E("Fun\xe7\xf5es",null,Af.IU,null,null,null,null,null,null,null,null)
C.axA=new B.a_r(0,"conceitual")
C.eoo=new B.a_r(1,"feynman")
C.eop=new B.a_r(2,"cornell")
C.f2E=A.cJ("aae")
C.f2F=A.cJ("IX")
C.f2G=A.cJ("ets")
C.f2H=A.cJ("IY")
C.f2I=A.cJ("B3")
C.f2J=A.cJ("etx")
C.f3H=new A.z("busca-artigo-proxima",x.O)
C.f3S=new A.z("contagem-busca-artigo",x.O)
C.f40=new A.z("aula-artigo-paginas",x.O)
C.f4s=new A.z("remover-grifo-gaveta",x.O)
C.f4v=new A.z("campo-anotacao-grifo",x.O)
C.f4J=new A.z("aula-artigo-ouvir-inteira",x.O)
C.f5j=new A.z("ideia-conteudo-estudo-tabela",x.O)
C.f5l=new A.z("campo-busca-artigo",x.O)
C.f5J=new A.z("resumo-artigo-cornell",x.O)
C.f5M=new A.z("ideia-brilho-painel-inicio",x.O)
C.f62=new A.z("ideia-card-unico-vermelho",x.O)
C.f6b=new A.z("ideia-brilho-painel-inicio-art7",x.O)
C.f6c=new A.z("caneta-grifo-artigo",x.O)
C.f6j=new A.z("fonte-mais",x.O)
C.f6s=new A.z("menu-rodape-artigo",x.O)
C.f6t=new A.z("adicionar-tag-grifo",x.O)
C.f6y=new A.z("videoaula-artigo-tela",x.O)
C.f6F=new A.z("busca-artigo-fechar",x.O)
C.f6R=new A.z("selo-grifar-quantidade",x.O)
C.f6V=new A.z("alternancia-partes-artigo",x.O)
C.f7_=new A.z("resumo-artigo-conceitual",x.O)
C.f74=new A.z("botao-busca-artigo",x.O)
C.f7h=new A.z("salvar-grifo-gaveta",x.O)
C.f7y=new A.z("pdf-botao-busca",x.O)
C.f7A=new A.z("brasao-fixo-artigo",x.O)
C.f7X=new A.z("chavinha-grifo-pronto",x.O)
C.f83=new A.z("aula-artigo-proxima",x.O)
C.f85=new A.z("interruptor-grifo-pronto",x.O)
C.f8E=new A.z("pegadinhas-piloto-cp-art1",x.O)
C.f8D=new A.z("pegadinhas-piloto-cp-art7",x.O)
C.f8Q=new A.z("botao-fechar-artigo-flutuante",x.O)
C.f8V=new A.z("fechar-detalhe-grifo-pronto",x.O)
C.f9i=new A.z("aula-artigo-anterior",x.O)
C.f9j=new A.z("videoaula-artigo-tentar-de-novo",x.O)
C.f9r=new A.z("campo-tag-grifo",x.O)
C.f9A=new A.z("pdf-painel-esquerdo",x.O)
C.f9T=new A.z("funcoes-artigo-tela-toda",x.O)
C.faz=new A.z("pdf-barra-busca",x.O)
C.faJ=new A.z("pdf-botao-painel",x.O)
C.faP=new A.z("aula-artigo-vazia",x.O)
C.faZ=new A.z("botao-fonte-artigo",x.O)
C.fb7=new A.z("ideia-card-unico-vermelho-art7",x.O)
C.fbl=new A.z("pdf-botao-tela-cheia",x.O)
C.fbq=new A.z("fonte-menos",x.O)
C.fbG=new A.z("pegadinhas-conteudo-estudo-tabela",x.O)
C.fbK=new A.z("resumo-artigo-cornell-folha-escura",x.O)
C.fck=new A.z("termos-piloto-cp-art1",x.O)
C.fcj=new A.z("termos-piloto-cp-art7",x.O)
C.fcm=new A.z("gaveta-anotacao-grifo",x.O)
C.fcn=new A.z("pdfrxAnchorAPositioned",x.O)
C.fco=new A.z("pdfrxAnchorBPositioned",x.O)
C.fcp=new A.z("pdfrxContextMenuPositioned",x.O)
C.fcq=new A.z("pdfrxMagnifierPositioned",x.O)
C.fcy=new A.z("busca-artigo-anterior",x.O)
C.fcz=new A.z("barra-busca-artigo",x.O)
C.fcN=new A.z("pdf-sair-tela-cheia",x.O)
C.fd2=new A.z("lista-grifo-pronto",x.O)
C.fdl=new A.z("texto-artigo",x.O)
C.fdu=new A.z("formula-vade-mecum-cp1a5",x.O)
C.fdL=new A.z("diferencas-piloto-cp-art1",x.O)
C.fdK=new A.z("diferencas-piloto-cp-art7",x.O)
C.fdM=new A.z("resumo-artigo-feynman",x.O)
C.fe9=new A.z("aula-artigo-carregando",x.O)
C.bm7=new A.af(57911,"MaterialIcons",!1)
C.bxd=new A.a4(C.bm7,50,C.GJ,null,null,null)
C.feN=new A.uX(C.bxd,D.RJ,null,null)
C.a2f=new A.af(61296,"MaterialIcons",!1)
C.fgG=new B.afr(C.a2f,"DIFEREN\xc7AS DO ARTIGO","Conceitos parecidos, separados","Cada comparativo mostra o crit\xe9rio que separa os dois lados e fecha com a conclus\xe3o curta.",null)
C.ayY=new B.Ls(C.a2f,"DIFEREN\xc7AS DO ARTIGO","Parecidos, mas n\xe3o iguais","Compare pelo crit\xe9rio que separa cada par. \xc9 essa fronteira que a quest\xe3o costuma trocar.",null)
C.fgL=new B.Ls(C.Ev,"PEGADINHAS DO ARTIGO","Onde a banca tenta confundir","As trocas mais comuns em prova: anterioridade n\xe3o \xe9 impunidade, semelhan\xe7a n\xe3o \xe9 lei e lei favor\xe1vel n\xe3o \xe9 lei grave voltando no tempo.",null)
C.fgM=new B.Ls(N.lr,"TERMOS DO ARTIGO","As palavras, sem juridiqu\xeas","Cada termo abaixo aparece no art. 7\xba ou \xe9 necess\xe1rio para entender quando a lei brasileira alcan\xe7a o crime cometido l\xe1 fora.",null)
C.fgN=new B.Ls(N.lr,"TERMOS DO ARTIGO","As palavras, sem juridiqu\xeas","Cada termo abaixo aparece no art. 1\xba ou \xe9 necess\xe1rio para entender a frase dele sem trocar o sentido.",null)
C.fgO=new B.Ls(C.Ev,"PEGADINHAS DO ARTIGO","Onde a banca tenta confundir","As trocas mais comuns em prova: tratar o inciso II como direto, esquecer uma condi\xe7\xe3o e ampliar hip\xf3tese que o texto fechou.",null)
C.fgU=new B.Lu(null)
C.wQ=new B.ahJ(0,"pan")
C.Ba=new B.ahJ(1,"scale")
C.azm=new B.ahJ(2,"rotate")
C.Bj=new B.a2l(0,"invalid")
C.fmp=new B.a2l(1,"incomplete")
C.azJ=new B.a2l(2,"complete")
C.l0=new B.a2G(0,"none")
C.JG=new B.a2G(1,"free")
C.hD=new B.a2G(2,"a")
C.i_=new B.a2G(3,"b")
C.boP=new A.af(985265,"MaterialIcons",!1)
C.fmZ=new B.Mb(C.boP,"Onde a explica\xe7\xe3o costuma travar",D.ai,null)
C.fn_=new B.Mb(D.ib,"O conceito, parte por parte",D.cG,null)
C.fn0=new B.Mb(N.lr,"Palavras que sustentam o conceito",D.cG,null)
C.fn1=new B.Mb(D.me,"Agora conte em passos simples",D.ai,null)
C.fn2=new B.Mb(Ar.nD,"N\xe3o confunda",D.ai,null)
C.fno=new B.a2S(0,"none")
C.fnp=new B.a2S(1,"unmeasured")
C.fnq=new B.a2S(2,"preview")
C.fnr=new B.a2S(3,"partial")})();(function staticFields(){$.dU_=A.H(x.N,A.K("HE"))
$.e8K=A.H(x.N,A.K("a9<HE?>"))
$.dUR=A.H(x.N,A.K("V<c,L<bc>>"))
$.e9L=A.au(x.N)
$.dy7=A.H(x.N,x.T)
$.e8J=A.H(x.N,A.K("a9<zP>"))
$.e9Y=!1
$.dzn=A.au(x.K)
$.e7E=0
$.eaL=0
$.dRK=null
$.e34=null
$.dVz=A.H(x.K,A.K("Hk"))})();(function lazyInitializers(){var w=a.lazyFinal,v=a.lazy
w($,"eY6","dOy",()=>new A.f8(new B.btq(),A.H(A.K("E0"),A.K("aU<qL,IV>")),A.K("f8<E0,qL,IV>")))
w($,"f0j","eiY",()=>new B.bue())
w($,"f0m","ej0",()=>new A.Q())
w($,"eY5","eh8",()=>B.etk(new B.bti()))
w($,"eY7","eh9",()=>{var u,t,s=A.H(x.S,A.K("nV"))
for(u=0;u<14;++u){t=C.cwY[u]
s.m(0,t.c,t)}return s})
w($,"eY8","eha",()=>A.l8(null))
w($,"eYa","ehb",()=>A.S("(\\s+)",!0,!1,!1,!0))
w($,"eY9","dXW",()=>A.S("\\r?\\n",!0,!1,!1,!0))
v($,"etw","b04",()=>new B.bud())})()};
(a=>{a["ry8gydf0rh638pCZmftqImTtxp8="]=a.current})($__dart_deferred_initializers__);