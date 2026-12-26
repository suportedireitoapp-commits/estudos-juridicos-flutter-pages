((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,AM,AN,AO,U,AP,A0,Ah,V,AQ,AR,I,Ai,Aj,A1,A4,AS,AT,A5,Ak,Al,AU,AV,AW,AX,AY,AZ,N,B_,B0,Am,B1,B2,B3,B4,An,B5,Ao,B6,B7,B8,Ap,B9,Ba,Bb,Bc,Bd,Be,Bf,Bg,A6,Bh,F,K,Bi,Bj,Bk,W,Aq,A7,A8,Ar,Bl,Bm,Bn,Bo,Bp,A9,Bq,L,Br,As,O,At,Bs,Bt,Au,Bu,P,Aa,Bv,Av,B={
f11(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l=null
switch(h.a){case 1:w=!0
break
case 0:w=!1
break
case 2:w=A.az(A.f8("RGB conversion from rgbaFloat32 data is not implemented"))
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
r=A.i9(0,l,D.m.hG(d.byteLength,s),l,l)*s
if(D.m.a2(r,4)!==0)A.az(A.d6("The number of bytes to view must be a multiple of 4",l))
q=J.e33(D.bo.gcQ(d),d.byteOffset+0*s,D.m.ai(r,4))
for(p=f-1,o=122;p>=0;--p){n=p*g
for(m=0;m<e;++m){t.setUint32(o,q[n],!0)
o+=4;++n}}return A.A4(J.nh(D.el.gcQ(t)),!0,l,l)},
bCI:function bCI(d,e){this.a=d
this.b=e},
brp:function brp(d,e,f){var _=this
_.a=null
_.b=d
_.c=e
_.e=f},
e3Z(d){var w,v,u,t,s,r,q,p,o=new B.bfK(),n=d.h(0,"titulo")
n=D.b.q(A.n(n==null?"":n))
w=d.h(0,"ideia_central")
w=D.b.q(A.n(w==null?"":w))
v=d.h(0,"complemento")
v=D.b.q(A.n(v==null?"":v))
u=o.$1(d.h(0,"explicacao"))
t=o.$1(d.h(0,"exemplo"))
s=A.a([],x.s)
r=x.g.a(d.h(0,"pegadinhas"))
r=J.ag(r==null?D.d5:r)
while(r.t()){q=r.gC(r)
if(D.b.q(A.n(q)).length!==0)s.push(D.b.q(A.n(q)))}r=d.h(0,"imagem_url")
if(r==null)r=d.h(0,"imagem")
r=A.nZ(A.n(r==null?"":r))
p=d.h(0,"audio_url")
if(p==null)p=d.h(0,"audio")
A.nZ(A.n(p==null?"":p))
return new B.Ix(n,w,v,u,t,s,r)},
bfL(d){var w,v,u,t,s
if(!x.f.b(d))return null
w=J.S(d)
v=B.AX(w.h(d,"colunas"))
u=A.a([],x.E)
t=x.g.a(w.h(d,"linhas"))
t=J.ag(t==null?D.d5:t)
while(t.t())u.push(B.AX(t.gC(t)))
t=x.bm
s=A.I(new A.V(u,new B.bfM(v),t),t.i("L.E"))
if(v.length===0||s.length===0)return null
w=w.h(d,"titulo")
return new E.aJI(D.b.q(A.n(w==null?"":w)),v,s)},
AX(d){var w,v,u=A.a([],x.s)
x.g.a(d)
w=J.ag(d==null?D.d5:d)
while(w.t()){v=w.gC(w)
if(D.b.q(A.n(v)).length!==0)u.push(D.b.q(A.n(v)))}return u},
esY(d){var w=D.b.cD(D.b.cD(D.b.q(d),A.U("^exemplo\\s+(inventado|ficticio|fict\xedcio)\\s*:?\\s*",!1,!1,!1,!1),""),A.U("^exemplo\\s*:\\s*",!1,!1,!1,!1),"")
return D.b.q(w.length!==0?w[0].toUpperCase()+D.b.aC(w,1):w)},
Hw(d,e){var w,v=D.b.q(d)
v=A.a5(v.toLowerCase(),"artigo","")
v=A.a5(v,"art.","")
v=A.a5(v,"\xba","")
w=D.b.q(A.a5(v,"\xb0",""))
v=A.U("\\s+",!0,!1,!1,!1)
w=A.a5(w,v,"")
if(w.length===0)return""
if(e&&!D.b.S(w,"adct-"))return"adct-"+w
return w},
f0O(d,e){var w
if(D.b.q(d).toLowerCase()!=="cpc")return null
switch(B.Hw(e,!1)){case"1":w=C.d7Q
break
case"2":w=C.d60
break
case"3":w=C.d7X
break
case"4":w=C.d7V
break
case"5":w=C.d7J
break
case"6":w=C.d7P
break
case"7":w=C.d7W
break
case"8":w=C.d8_
break
case"9":w=C.d7T
break
case"10":w=C.d7C
break
case"11":w=C.d7S
break
case"12":w=C.d7R
break
case"13":w=C.d7H
break
case"14":w=C.d7O
break
case"15":w=C.d7G
break
case"16":w=C.d7A
break
case"17":w=C.d7D
break
case"18":w=C.d7F
break
case"19":w=C.d7Y
break
case"20":w=C.d7M
break
case"21":w=C.d7L
break
case"22":w=C.d7I
break
case"23":w=C.d7B
break
case"24":w=C.d7Z
break
case"25":w=C.d7K
break
case"26":w=C.d7E
break
case"27":w=C.d7N
break
case"28":w=C.d7U
break
default:w=null
break}if(w==null)return null
return B.e3Z(A.bX(w,x.N,x.z))},
e9M(d,e,f){var w=0,v=A.m(x.o),u,t,s,r,q,p
var $async$e9M=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:q=D.b.q(f).toLowerCase()
p=B.f0O(q,d)
if(p!=null){u=p
w=1
break}t=B.Hw(d,e)
if(q.length===0||t.length===0){u=null
w=1
break}s=q+"|"+t
r=$.e8c.h(0,s)
if(r!=null){u=r
w=1
break}u=$.eog.bu(0,s,new B.dUa(q,t,s))
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$e9M,v)},
au3(d,e){return B.eTE(d,e)},
eTE(d,e){var w=0,v=A.m(x.o),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$au3=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:t=4
m=$.b5().b
m===$&&A.e()
l=m.gaO().e.a
if((l==null?null:l.r)==null){u=null
w=1
break}w=7
return A.b(m.a3("artigo_estudo_conteudo").iY(0).ab("lei_slug",d).ab("artigo_numero",e).ab("ativo",!0).ev().aH(0,D.fg),$async$au3)
case 7:r=g
if(r==null){u=null
w=1
break}q=A.bX(r,x.N,x.z)
p=B.e3Z(q)
if(!p.gnV()){u=null
w=1
break}$.e8c.n(0,d+"|"+e,p)
w=8
return A.b(M.DV("artigo_estudo_conteudo/"+d+"/"+e,q),$async$au3)
case 8:u=p
w=1
break
t=2
w=6
break
case 4:t=3
j=s.pop()
o=A.a3(j)
n=A.al(j)
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$au3,v)},
eZY(d,e){var w=D.b.q(d).toLowerCase(),v=B.Hw(e,!1),u=w==="cp"
if(u&&v==="1")return A.nZ(y.B)
if(u&&v==="2")return A.nZ(y.f)
if(C.dUb.k(0,w)){u=A.U("^[0-9]+(?:-[a-z]+)*$",!0,!1,!1,!1)
u=u.b.test(v)}else u=!1
if(u)return A.nZ("mapas/"+w+"/personagem-"+w+"-art-"+v+".jpg")
return""},
Ix:function Ix(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bfK:function bfK(){},
bfN:function bfN(){},
bfO:function bfO(){},
bfM:function bfM(d){this.a=d},
dUa:function dUa(d,e,f){this.a=d
this.b=e
this.c=f},
ayq:function ayq(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
a6A:function a6A(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aSo:function aSo(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aQc:function aQc(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
aQp:function aQp(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
aVi:function aVi(d,e,f){this.c=d
this.d=e
this.a=f},
cEd:function cEd(d){this.a=d},
f3r(d){var w
A:{if(1===d){w=y.B
break A}if(2===d){w=y.f
break A}if(d>=3&&d<=20){w="mapas/cp/personagem-cp-art-"+d+".jpg"
break A}w=""
break A}return w.length===0?"":A.nZ(w)},
PK:function PK(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
brC:function brC(d,e){this.a=d
this.b=e},
c_q(d){var w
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
eOq(d){var w="rosa"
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
agz(d){var w
switch(d.a){case 0:w=D.c_
break
case 1:w=Ao.qD
break
case 2:w=AL.iL
break
case 3:w=G.ub
break
case 4:w=Ao.CK
break
case 5:w=G.ub
break
default:w=null}return w},
e5e(d){var w
switch(d.a){case 0:w="Essencial"
break
case 1:w="Alta"
break
default:w=null}return w},
etn(d){var w=A.U("\\d+",!0,!1,!1,!1).br(d),v=w==null?null:w.b[0]
v=A.bb(v==null?"":v,null)
return v==null?0:v},
euL(d,e){var w=B.etn(e),v=D.b.q(d).toUpperCase()
if(v==="CPC")return w>=1&&w<=1072&&w!==945
return C.dSS.k(0,v)&&w>=1},
eYW(d){var w
A:{if("termo-chave"===d){w=C.cv
break A}if("condi\xe7\xe3o"===d||"condicao"===d){w=C.cl
break A}if("exce\xe7\xe3o"===d||"excecao"===d){w=C.eV
break A}if("efeito"===d){w=C.lS
break A}if("alcance"===d){w=C.ey
break A}w=C.c5
break A}return w},
eo7(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=A.K(x.N,x.oJ)
for(w=new A.by(e,A.N(e).i("by<1,2>")).gU(0),v=x.ad,u=v.i("L.E"),t=x.f,s=x.n,r=x.j;w.t();){q=w.d
p=q.b
if(!r.b(p))continue
o=q.a
n=A.a([],s)
for(m=J.ag(p);m.t();){l=m.gC(m)
if(t.b(l)){k=J.S(l)
j=k.h(l,"termo")
j=A.n(j==null?"":j)
i=k.h(l,"tipo")
i=B.eYW(A.n(i==null?"":i))
h=A.n(k.h(l,"importancia"))==="essencial"?C.av:C.bI
k=k.h(l,"anotacao")
n.push(new B.bg(j,i,h,A.n(k==null?"":k)))}}n=A.I(new A.V(n,new B.dMw(),v),u)
g.n(0,o,n)}if(g.a!==0)$.e94.n(0,d,g)},
auI(a6){var w=0,v=A.m(x.H),u=1,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$auI=A.i(function(a7,a8){if(a7===1){t.push(a8)
w=u}for(;;)switch(w){case 0:a4=a6.length===0?C.cxS:A.a([D.b.q(a6).toLowerCase()],x.s)
j=a4.length,i=x.ea,h=x.j,g=x.N,f=x.z,e=x.f,d=0
case 2:if(!(d<a4.length)){w=4
break}r=a4[d]
if(J.aq(r)===0||$.e94.W(0,r)){w=3
break}if(!$.epi.E(0,r)){w=3
break}u=6
w=9
return A.b(M.DW("artigo_estudo_conteudo/grifo/"+A.n(r)),$async$auI)
case 9:q=a8
if(e.b(q))B.eo7(r,A.bX(q,g,f))
a0=$.b5().b
a0===$&&A.e()
a1=a0.gaO().e.a
if((a1==null?null:a1.r)==null){s=[3]
w=7
break}w=10
return A.b(a0.a3("artigo_estudo_conteudo").aB(0,"artigo_numero, grifo_pronto").ab("lei_slug",r).ab("ativo",!0).bH(5000).aH(0,D.bf),$async$auI)
case 10:p=a8
o=A.K(g,f)
for(a0=J.dB(p,i),a1=A.N(a0),a0=new A.b9(a0,a0.gD(a0),a1.i("b9<b7.E>")),a1=a1.i("b7.E");a0.t();){a2=a0.d
n=a2==null?a1.a(a2):a2
m=J.w(n,"grifo_pronto")
if(h.b(m)&&J.ch(m))J.bv(o,A.n(J.w(n,"artigo_numero")),m)}w=o.a!==0?11:12
break
case 11:B.eo7(r,o)
w=13
return A.b(M.DV("artigo_estudo_conteudo/grifo/"+A.n(r),o),$async$auI)
case 13:case 12:s.push(8)
w=7
break
case 6:u=5
a5=t.pop()
l=A.a3(a5)
k=A.al(a5)
s.push(8)
w=7
break
case 5:s=[1]
case 7:u=1
$.epi.I(0,r)
w=s.pop()
break
case 8:case 3:a4.length===j||(0,A.J)(a4),++d
w=2
break
case 4:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$auI,v)},
f4z(d,e){var w,v,u,t,s
if(!B.euL(d,e))return C.G7
w=B.etn(e)
v=D.b.q(d).toLowerCase()
u=$.e94.h(0,v)
if(u==null)t=null
else{s=D.b.q(e)
s=A.a5(s.toLowerCase(),"art.","")
s=A.a5(s,"\xba","")
t=u.h(0,A.a5(s," ",""))}if(t!=null)return t
switch(v){case"cp":u=C.d5_.h(0,w)
if(u==null)u=C.G7
break
case"cpc":u=C.d0C.h(0,w)
if(u==null)u=C.G7
break
default:u=C.G7
break}return u},
f6B(d,e,a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=B.f4z(a0,e),f=J.S(g)
if(f.gae(g))return C.adr
w=S.Vp(a1,d)
v=x.s
u=A.a([],v)
for(t=w.length,s=0;s<w.length;w.length===t||(0,A.J)(w),++s)u.push(B.a5m(w[s].a))
r=A.a([],x.gA)
for(f=f.gU(g);f.t();){t=f.gC(f)
q=t.a
p=q.length
o=t.b
n=t.d
m=t.c
l=0
k=!1
j=0
for(;;){if(!(j<u.length&&!k))break
for(i=0;;){h=D.b.j6(u[j],q,i)
if(h<0)break
if(l===0){r.push(new B.J6(t,new B.kB(j,h,h+p,B.eOq(o),q,"pronto",n,A.a([B.c_q(o),B.e5e(m)],v))))
k=!0
break}++l
i=h+p}++j}}return r},
b5t(d,e){var w=null,v=e.j(0.16),u=A.r(999),t=A.ai(e.j(0.55),1)
return A.v(w,A.d(d,w,w,w,w,w,A.ae(w,w,e,w,w,w,w,w,w,w,w,11.5,w,w,D.q,w,1.1,!0,w,w,w,w,w,w,w,w),w,w,w),D.h,w,w,new A.t(v,w,t,u,w,w,D.l),w,w,w,w,G.NG,w,w,w)},
eqZ(d,e){var w=null
return A.dI(C.aYF,w,new B.dSh(e.a),w,d,!0,!0,!0,C.dPA,w,w,!1,!1,x.H)},
Gy:function Gy(d,e){this.a=d
this.b=e},
aCj:function aCj(d,e){this.a=d
this.b=e},
bg:function bg(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
J6:function J6(d,e){this.a=d
this.b=e},
dMw:function dMw(){},
aCu:function aCu(d,e,f){this.c=d
this.d=e
this.a=f},
aD8:function aD8(d,e,f){this.c=d
this.d=e
this.a=f},
btf:function btf(d,e){this.a=d
this.b=e},
dSh:function dSh(d){this.a=d},
dSg:function dSg(d){this.a=d},
emQ(d,e,f,g,h,i,j,k){return new B.aTs(f,j,k,i,g,h,d,null)},
emi(d,e,f){return new B.air(d,f,e,null)},
ayt:function ayt(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aSn:function aSn(d,e,f){this.c=d
this.d=e
this.a=f},
aNg:function aNg(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.f=f
_.r=g
_.w=h
_.a=i},
ajU:function ajU(d,e,f){this.c=d
this.d=e
this.a=f},
aQo:function aQo(d,e,f){this.c=d
this.d=e
this.a=f},
aTs:function aTs(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.a=k},
aPn:function aPn(d,e,f){this.c=d
this.d=e
this.a=f},
aNZ:function aNZ(d,e,f){this.c=d
this.d=e
this.a=f},
aik:function aik(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
akN:function akN(d,e){this.c=d
this.a=e},
cpk:function cpk(d){this.a=d},
air:function air(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aQd:function aQd(d,e){this.c=d
this.a=e},
ccS:function ccS(){},
Tg(d,e,f,g,h,i,j,k,l){return new B.aO_(g,h,l,j,f,k,i,e,d,null)},
lD(d,e,f,g,h){return new B.aNj(e,f,d,h,g,null)},
ayr:function ayr(d,e,f){this.c=d
this.d=e
this.a=f},
ays:function ays(d,e,f){this.c=d
this.d=e
this.a=f},
lF:function lF(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
aSq:function aSq(d,e){this.c=d
this.a=e},
ajW:function ajW(d,e){this.c=d
this.a=e},
aQr:function aQr(d,e){this.c=d
this.a=e},
aqv:function aqv(d,e){this.c=d
this.a=e},
aPp:function aPp(d,e){this.c=d
this.a=e},
aVk:function aVk(d,e){this.c=d
this.a=e},
aSp:function aSp(d,e){this.c=d
this.a=e},
ais:function ais(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
ajV:function ajV(d,e){this.c=d
this.a=e},
aQq:function aQq(d,e){this.c=d
this.a=e},
aVj:function aVj(d,e){this.c=d
this.a=e},
aqu:function aqu(d,e){this.c=d
this.a=e},
aPo:function aPo(d,e){this.c=d
this.a=e},
aO_:function aO_(d,e,f,g,h,i,j,k,l,m){var _=this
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
c7Q:function c7Q(d){this.a=d},
alk:function alk(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b2J:function b2J(d){this.a=d},
Mt:function Mt(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
TX:function TX(d,e){this.c=d
this.a=e},
cpq:function cpq(d){this.a=d},
aNj:function aNj(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
ajK:function ajK(d,e){this.c=d
this.a=e},
ccT:function ccT(){},
a0T:function a0T(d,e){this.a=d
this.b=e},
St:function St(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
b12:function b12(d){var _=this
_.d=d
_.e=$
_.c=_.a=null},
dCc:function dCc(d){this.a=d},
dCd:function dCd(){},
dCb:function dCb(d,e){this.a=d
this.b=e},
dCa:function dCa(d,e){this.a=d
this.b=e},
aYB:function aYB(d,e,f){this.c=d
this.d=e
this.a=f},
aYD:function aYD(d,e,f){this.c=d
this.d=e
this.a=f},
aYC:function aYC(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
cKM:function cKM(d){this.a=d},
aTk:function aTk(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Na:function Na(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ahX:function ahX(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
a1X:function a1X(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
era(d){var w=new A.ab(A.a(d.split("\n"),x.s),new B.dTf(),x.gQ).bK(0,new B.dTg())
return!w.gae(0)&&w.cK(0,new B.dTh())},
egG(d){var w,v,u,t,s,r,q,p,o,n=d.h(0,"corNome"),m=A.n(n==null?"":n)
if(C.mJ.W(0,m))w=m
else{n=C.RA.gc0(C.RA)
w=n.eT(n,new B.bpY(d),new B.bpZ(d)).a}v=d.h(0,"tags")
u=A.a([],x.s)
t=new B.bq_(u)
if(x.j.b(v))for(n=J.ag(v);n.t();)t.$1(n.gC(n))
else if(v!=null)t.$1(v)
n=A.c9(d.h(0,"lineIndex"))
n=n==null?null:D.k.aa(n)
if(n==null)n=0
s=A.c9(d.h(0,"startOffset"))
s=s==null?null:D.k.aa(s)
if(s==null)s=0
r=A.c9(d.h(0,"endOffset"))
r=r==null?null:D.k.aa(r)
if(r==null)r=0
q=d.h(0,"text")
q=A.n(q==null?"":q)
p=d.h(0,"origem")
p=A.n(p==null?"manual":p)
o=d.h(0,"anotacao")
if(o==null)o=d.h(0,"annotation")
if(o==null)o=d.h(0,"note")
return new B.kB(n,s,r,w,q,p,A.n(o==null?"":o),u)},
eZp(d,e){return C5.HG(D.C.j(0.58),!0,"Fechar anota\xe7\xe3o do grifo",d,new B.dSn(e),new B.dSo(),D.jr,x.pe)},
dQy(d){var w,v,u,t,s,r,q,p=new A.ez(""),o=A.a([],x.t)
for(w=d.length,v=!0,u=0;u<w;++u){t=d[u].toLowerCase()
s=C.d0P.h(0,t)
t=s==null?t:s
if(t.length===0)continue
r=A.U("[a-z0-9]",!0,!1,!1,!1)
if(!r.b.test(t)){if(!v){p.a+=" "
o.push(u)
v=!0}continue}p.a+=t
o.push(u)
v=!1}w=p.a
q=w.charCodeAt(0)==0?w:w
if(D.b.cS(q," ")){q=D.b.a_(q,0,q.length-1)
o.pop()}return new A.aXb(o,q)},
eXv(d,e){var w,v,u,t,s,r,q,p=A.a([],x.db)
for(w=A.U("[a-z0-9]+",!0,!1,!1,!1).hd(0,d),w=new A.nT(w.a,w.b,w.c),v=x.F;w.t();){u=w.d
t=(u==null?v.a(u):u).b
s=t[0]
s.toString
r=t.index
q=e[r]
p.push(new A.aXz(e[r+t[0].length-1]+1,q,s))}return p},
f4m(b0,b1,b2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8={},a9=S.Vp(b0,b2)
if(a9.length===0||D.b.q(b1).length===0)return C.dOF
w=x.s
v=A.a([],w)
for(u=a9.length,t=0;t<a9.length;a9.length===u||(0,A.J)(a9),++t)v.push(B.a5m(a9[t].a))
s=B.dQy(b1).b
a8.a=null
for(u=J.ag(C.mJ.gc2(C.mJ));u.t();){r=u.gC(u)
q=A.U("\\b"+r+"\\b",!0,!1,!1,!1)
if(q.b.test(s)){a8.a=r
u=A.U("\\b(?:de|em|na cor|com a cor)?\\s*"+r+"\\b",!0,!1,!1,!1)
p=A.a5(s,u," ")
s=p
break}}u=D.b.cD(s,A.U("^(por favor )?(grifa|grifar|grife|marca|marcar|marque|destaca|destacar|destaque|sublinha|sublinhar) (o |a |esse |essa |este |esta )?(trecho |texto |parte )?(que diz |que fala )?",!0,!1,!1,!1),"")
r=A.U("\\s+",!0,!1,!1,!1)
s=D.b.q(A.a5(u,r," "))
if(s.length===0)return new B.Fe(C.lB,a8.a)
o=new B.dZn(a8,v)
n=new B.dZl(v)
m=A.U("^(?:do|desde o|desde a) (?:inicio|comeco) ate (.+)$",!0,!1,!1,!1).br(s)
if(m!=null){u=m.b[1]
u.toString
l=n.$1(D.b.q(u))
if(l!=null){w=l.a
return new B.Fe(o.$4(0,0,w[3],w[0]),a8.a)}}k=A.U("^de (.+?) ate (.+)$",!0,!1,!1,!1).br(s)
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
return new B.Fe(o.$4(v,w,u[3],u[0]),a8.a)}}h=n.$1(s)
if(h!=null){w=h.a
return new B.Fe(o.$4(w[2],w[1],w[3],w[0]),a8.a)}u=x.nn
g=A.I(new A.V(A.a(s.split(" "),w),new B.dZm(),u),u.i("L.E"))
for(f=-1,e=0,d=0,a0=0,a1=0;a1<v.length;++a1){a2=B.dQy(v[a1])
a3=B.eXv(a2.b,a2.a)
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
if(w)return new B.Fe(o.$4(f,e,f,d),a8.a)
return new B.Fe(C.lB,a8.a)},
a5m(d){var w=Af.ebr(d,D.bV)
return new A.ab(w,new B.e22(),A.a2(w).i("ab<1,c>")).hy(0)},
eoX(d){var w,v,u,t,s=new A.ez("")
for(w=new A.aej(d.toLowerCase());w.t();){v=w.d
if(v>=768&&v<=879)continue
u=A.fd(v)
t=C.d4K.h(0,u)
if(t==null)t=u
s.a+=t}w=s.a
t=A.U("\\s+",!0,!1,!1,!1)
return D.b.q(A.a5(w.charCodeAt(0)==0?w:w,t," "))},
f58(a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=B.eoX(a2),a0=d.length
if(a0===0)return C.QI
w=A.a([],x.oG)
v=S.Vp(a1,a3)
for(u=x.t,t=0;t<v.length;++t){s=B.a5m(v[t].a)
r=new A.ez("")
q=A.a([],u)
p=A.a([],u)
for(o=new A.aej(s),n=0;o.t();n=l){m=A.fd(o.d)
l=n+m.length
k=D.b.q(m).length===0?" ":B.eoX(m)
j=k.length
if(j!==0){if(k===" "){i=r.a
i=i.length!==0&&D.b.cS(i.charCodeAt(0)==0?i:i," ")}else i=!1
if(!i){r.a+=k
for(h=0;h<j;++h){q.push(n)
p.push(l)}}}}o=r.a
g=o.charCodeAt(0)==0?o:o
for(o=g.length-a0,f=0;f<=o;){e=D.b.j6(g,d,f)
if(e<0)break
f=e+a0
w.push(new B.aEc(t,q[e],p[f-1]))}}return w},
ebs(a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=Af.ebr(a0,a1),f=new A.ab(g,new B.e1H(),A.a2(g).i("ab<1,c>")).hy(0),e=A.a2(a2).i("V<1>"),d=A.I(new A.V(a2,new B.e1I(f),e),e.i("L.E"))
if(d.length===0)return g
w=A.a([],x.t)
for(e=g.length,v=0,u=0;u<g.length;g.length===e||(0,A.J)(g),++u){t=g[u].b
v+=(t==null?"":t).length
w.push(v)}s=new B.e1J(g)
r=new B.e1K()
e=f.length
t=A.dZ([0,e],x.S)
t.v(0,w)
for(q=d.length,u=0;u<d.length;d.length===q||(0,A.J)(d),++u){p=d[u]
t.E(0,D.m.K(p.b,0,e))
t.E(0,D.m.K(p.c,0,e))}o=A.I(t,t.$ti.c)
D.c.ek(o)
n=A.a([],x.mH)
for(m=0;l=m+1,l<o.length;m=l){k=o[m]
j=o[l]
if(j<=k)continue
for(e=d.length,i=h,u=0;u<d.length;d.length===e||(0,A.J)(d),++u){p=d[u]
t=p.b
if(t>k||p.c<j)continue
q=!0
if(i!=null)if(!(r.$1(p)>r.$1(i)))t=J.D(r.$1(p),r.$1(i))&&p.c-t<i.c-i.b
else t=q
else t=q
if(t)i=p}e=D.b.a_(f,k,j)
if(i==null)t=h
else{t=C.mJ.h(0,i.d)
if(t==null)t=C.Mc}t=s.$2(k,t)
n.push(new A.bo(e,h,h,D.a3,h,h,h,h,h,h,t))}return n},
f4e(d,e,f,g,h){var w,v,u,t,s,r,q,p=S.Vp(d,f),o=p.length
if(o===0)return-1
if(o===1)return 0
o=h.length
if(o!==0){w=o-1
for(v=0;v<o;++v)if(g<h[v].a){w=v
break}u=(w+0.5)/o}else u=D.k.K(e,0,1)
o=A.a([],x.t)
for(t=p.length,s=0;s<p.length;p.length===t||(0,A.J)(p),++s)o.push(D.b.q(B.a5m(p[s].a)).length+8)
r=D.c.c1(o,0,new B.dYU())
for(t=p.length,q=0,v=0;v<t;++v){q+=o[v]
if(u<=q/r)return v}return t-1},
dTf:function dTf(){},
dTg:function dTg(){},
dTh:function dTh(){},
kB:function kB(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bpY:function bpY(d){this.a=d},
bpZ:function bpZ(d){this.a=d},
bq_:function bq_(d){this.a=d},
avQ:function avQ(d,e){this.a=d
this.b=e},
ae8:function ae8(d,e){this.a=d
this.b=e},
dSn:function dSn(d){this.a=d},
dSo:function dSo(){},
Pu:function Pu(d,e){this.c=d
this.a=e},
akE:function akE(d){var _=this
_.d=$
_.e=d
_.r=_.f=$
_.c=_.a=null},
coU:function coU(d){this.a=d},
coV:function coV(d,e){this.a=d
this.b=e},
coZ:function coZ(d){this.a=d},
cp_:function cp_(d,e){this.a=d
this.b=e},
coY:function coY(d,e){this.a=d
this.b=e},
cp0:function cp0(d,e){this.a=d
this.b=e},
coX:function coX(d,e){this.a=d
this.b=e},
coW:function coW(d){this.a=d},
cp1:function cp1(d){this.a=d},
cp2:function cp2(d){this.a=d},
cp3:function cp3(d,e){this.a=d
this.b=e},
cp4:function cp4(d,e){this.a=d
this.b=e},
cp5:function cp5(d){this.a=d},
cp6:function cp6(d,e){this.a=d
this.b=e},
Fe:function Fe(d,e){this.a=d
this.b=e},
dZn:function dZn(d,e){this.a=d
this.b=e},
dZl:function dZl(d){this.a=d},
dZm:function dZm(){},
e22:function e22(){},
aEc:function aEc(d,e,f){this.a=d
this.b=e
this.c=f},
e1H:function e1H(){},
e1I:function e1I(d){this.a=d},
e1J:function e1J(d){this.a=d},
e1K:function e1K(){},
dYU:function dYU(){},
agp:function agp(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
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
aqF:function aqF(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.y=_.x=_.w=_.r=null
_.z=!1
_.Q=null
_.at=_.as=-1
_.c=_.a=null},
dIh:function dIh(d){this.a=d},
dIi:function dIi(){},
dI7:function dI7(d,e,f){this.a=d
this.b=e
this.c=f},
dI8:function dI8(d,e,f){this.a=d
this.b=e
this.c=f},
dIa:function dIa(d,e,f){this.a=d
this.b=e
this.c=f},
dIb:function dIb(d){this.a=d},
dI9:function dI9(d){this.a=d},
dI6:function dI6(){},
dI5:function dI5(d,e,f){this.a=d
this.b=e
this.c=f},
dI4:function dI4(d,e,f){this.a=d
this.b=e
this.c=f},
dIn:function dIn(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dIm:function dIm(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dIj:function dIj(d){this.a=d},
dIk:function dIk(d){this.a=d},
dIl:function dIl(d){this.a=d},
dIg:function dIg(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dId:function dId(d){this.a=d},
dIe:function dIe(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dIc:function dIc(d){this.a=d},
dIf:function dIf(){},
aaj:function aaj(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aVq:function aVq(d,e,f){this.b=d
this.c=e
this.a=f},
cEl:function cEl(d,e){this.a=d
this.b=e},
vI(d,e){var w,v,u,t,s
for(w=e.length,v=J.S(d),u=0;u<e.length;e.length===w||(0,A.J)(e),++u){t=v.h(d,e[u])
s=typeof t=="string"?D.b.q(t):""
if(s.length!==0)return s}return""},
e99(d,e,f){var w,v=x.s,u=B.vI(d,A.a(["imagem_url","imagem","midia_url"],v))
if(u.length===0){u=e.h(0,B.vI(d,A.a(["id","cena"],v)))
if(u==null)u=""}if(u.length===0){w=B.vI(d,A.a(["imagem_arquivo","arquivo"],v))
if(w.length!==0&&f.length!==0)u="aulas-artigo/"+f+"/"+w}return new B.Qw(B.vI(d,A.a(["titulo","nome"],v)),B.vI(d,A.a(["narracao","texto","corpo","conteudo"],v)),B.vI(d,A.a(["destaque","trecho_artigo","trecho"],v)),A.nZ(u),A.nZ(B.vI(d,A.a(["audio_url","audio"],v))))},
eW7(d){var w,v,u,t,s,r=x.N,q=A.K(r,r)
if(x.j.b(d))for(r=J.ag(d),w=x.f,v=x.s;r.t();){u=r.gC(r)
if(w.b(u)){t=B.vI(u,A.a(["cena","id"],v))
s=B.vI(u,A.a(["url","imagem_url"],v))
if(t.length!==0&&s.length!==0)q.n(0,t,s)}}return q},
b5a(a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=a1
if(typeof a0=="string"&&D.b.q(a0).length!==0)try{a0=D.R.bx(0,a0,null)}catch(w){return C.lX}v=x.j
if(v.b(a0)){v=A.a([],x.A)
for(u=J.ag(a0),t=x.f;u.t();){s=u.gC(u)
if(t.b(s))v.push(B.e99(s,D.cy,""))}u=x.iE
r=A.I(new A.V(v,new B.dPk(),u),u.i("L.E"))
return new B.Aw("",r,"")}u=x.f
if(!u.b(a0))return C.lX
t=a0
q=x.s
p=B.vI(t,A.a(["lei_slug","slug"],q))
o=p.length!==0?p:a4
n=x.N
n=A.ci(a3,n,n)
m=J.S(t)
n.v(0,B.eW7(m.h(t,"imagens")))
l=A.nZ(B.vI(t,A.a(["audio_url","audio"],q)))
for(k=["conteudo","aula_json","aula","aula_paginas"],j=k.length,i=0;i<j;++i){h=m.h(t,k[i])
if(u.b(h)||v.b(h)||typeof h=="string"){g=B.b5a(h,a2,n,o)
if(g.gnV()){f=B.vI(t,A.a(["titulo","nome"],q))
v=f.length!==0?f:g.a
u=l.length!==0?l:g.c
return new B.Aw(v,g.b,u)}}}k=["cenas","paginas","etapas"]
j=k.length
i=0
for(;;){if(!(i<j)){e=null
break}d=k[i]
if(v.b(m.h(t,d))){e=m.h(t,d)
break}++i}m=A.a([],x.A)
if(v.b(e))for(v=J.ag(e);v.t();){s=v.gC(v)
if(u.b(s))m.push(B.e99(s,n,o))}v=x.iE
r=A.I(new A.V(m,new B.dPl(),v),v.i("L.E"))
if(r.length===0&&B.vI(t,A.a(["narracao","texto","corpo"],q)).length!==0)r.push(B.e99(t,n,o))
return new B.Aw(B.vI(t,A.a(["titulo","nome"],q)),r,l)},
f_P(d,e){var w
if(D.b.q(d).toLowerCase()!=="cp")return""
w=A.bb(B.Hw(e,!1),null)
if(w==null||w<1||w>10)return""
return"assets/aulas-artigo/cp/cp-art-"+A.n(w)+".json"},
f_u(d,e,f){var w,v,u=D.b.q(f).toLowerCase(),t=B.Hw(d,e)
if(u.length===0||t.length===0)return A.dC(C.lX,x.T)
w=u+"|"+t
v=$.dMV.h(0,w)
if(v!=null)return A.dC(v,x.T)
return $.eof.bu(0,w,new B.dU5(u,t,w,d))},
eZd(d){var w
switch(d){case"cp":w=C.cKQ
break
case"codigo-penal":w=C.cC1
break
default:w=A.a([d],x.s)
break}return w},
eZc(d){var w=A.bb(d,null)
if(w!=null&&w>=1&&w<=9)return A.a([d,A.n(w)+"\xba"],x.s)
return A.a([d],x.s)},
V0(d,e){return B.eTD(d,e)},
eTD(d,e){var w=0,v=A.m(x.T),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$V0=A.i(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:t=4
j=$.b5().b
j===$&&A.e()
w=7
return A.b(j.a3("aulas_artigo").iY(0).iv("lei_slug",B.eZd(d)).iv("artigo_numero",B.eZc(e)).ab("ativo",!0).bH(1).ev().aH(0,D.fg),$async$V0)
case 7:r=a1
w=r!=null?8:9
break
case 8:q=B.b5a(r,"supabase",D.cy,"")
w=q.gnV()?10:11
break
case 10:$.dMV.n(0,d+"|"+e,q)
w=12
return A.b(M.DV("aulas_artigo/"+d+"/"+e,r),$async$V0)
case 12:u=q
w=1
break
case 11:case 9:t=2
w=6
break
case 4:t=3
g=s.pop()
p=A.a3(g)
o=A.al(g)
w=6
break
case 3:w=2
break
case 6:t=14
j=$.b5().b
j===$&&A.e()
h=j.gaO().e.a
if((h==null?null:h.r)==null){u=C.lX
w=1
break}w=17
return A.b(j.a3("artigo_estudo_conteudo").iY(0).ab("lei_slug",d).ab("artigo_numero",e).ab("ativo",!0).ev().aH(0,D.fg),$async$V0)
case 17:n=a1
if(n==null){u=C.lX
w=1
break}m=B.b5a(n,"supabase",D.cy,"")
if(!m.gnV()){u=C.lX
w=1
break}$.dMV.n(0,d+"|"+e,m)
w=18
return A.b(M.DV("aulas_artigo/"+d+"/"+e,n),$async$V0)
case 18:u=m
w=1
break
t=2
w=16
break
case 14:t=13
f=s.pop()
l=A.a3(f)
k=A.al(f)
u=C.lX
w=1
break
w=16
break
case 13:w=2
break
case 16:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$V0,v)},
b4P(d,e){var w=0,v=A.m(x.T),u,t=2,s=[],r,q,p,o,n
var $async$b4P=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:o=B.f_P(d,e)
if(J.aq(o)===0){u=C.lX
w=1
break}t=4
w=7
return A.b($.oJ().uw(o),$async$b4P)
case 7:r=g
q=B.b5a(r,"local",D.cy,"")
u=q
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
u=C.lX
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$b4P,v)},
Qw:function Qw(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
Aw:function Aw(d,e,f){this.a=d
this.b=e
this.c=f},
bb4:function bb4(){},
dPk:function dPk(){},
dPl:function dPl(){},
dU5:function dU5(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
RY:function RY(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.r=g
_.a=h},
aph:function aph(d){var _=this
_.d=d
_.e=null
_.f=!0
_.r=0
_.c=_.a=null},
d_C:function d_C(d){this.a=d},
d_D:function d_D(d,e){this.a=d
this.b=e},
d_E:function d_E(){},
d_F:function d_F(d,e){this.a=d
this.b=e},
d_G:function d_G(d){this.a=d},
d_H:function d_H(d){this.a=d},
d_I:function d_I(d){this.a=d},
d_K:function d_K(d){this.a=d},
d_M:function d_M(d){this.a=d},
d_J:function d_J(d,e){this.a=d
this.b=e},
d_L:function d_L(d,e,f){this.a=d
this.b=e
this.c=f},
J0:function J0(d,e,f){this.a=d
this.b=e
this.c=f},
Sy:function Sy(d,e,f){this.c=d
this.d=e
this.a=f},
b1c:function b1c(){this.c=this.a=null},
dHd:function dHd(d){this.a=d},
dHe:function dHe(d){this.a=d},
b77(d,e,f){return B.f8F(d,e,f)},
f8F(d,e,f){var w=0,v=A.m(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h
var $async$b77=A.i(function(g,a0){if(g===1){s.push(a0)
w=t}for(;;)switch(w){case 0:j=V.ne()
i=j
if(i==null)p=null
else{i=i.gaO().e.a
i=i==null?null:i.r
p=i==null?null:i.a}r=p
if(j==null||r==null){u=!1
w=1
break}q=D.b.q(A.a5(e.a,"Art.",""))
t=4
i=d.r
w=f?7:9
break
case 7:o=j.a3("artigos_favoritos")
n=B6.b7c(e.c)
m=n.length<=140?n:D.b.a_(n,0,140)
l=x.N
w=10
return A.b(o.hC(A.a6(["user_id",r,"tabela_codigo",i,"numero_artigo",q,"conteudo_preview",m,"artigo_id",i+"::"+A.n(q)],l,l),"user_id,tabela_codigo,numero_artigo"),$async$b77)
case 10:w=8
break
case 9:w=11
return A.b(j.a3("artigos_favoritos").hv(0).ab("user_id",r).ab("tabela_codigo",i).ab("numero_artigo",q),$async$b77)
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
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$b77,v)},
dTd(d,e){return B.eZS(d,e)},
eZS(d,e){var w=0,v=A.m(x.fU),u,t=2,s=[],r,q,p,o,n,m,l
var $async$dTd=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:n=V.ne()
m=n
if(m==null)p=null
else{m=m.gaO().e.a
m=m==null?null:m.r
p=m==null?null:m.a}r=p
if(n==null||r==null){u=null
w=1
break}t=4
m=n.a3("artigos_favoritos").aB(0,"id").ab("user_id",r).ab("tabela_codigo",d.r)
w=7
return A.b(m.ab("numero_artigo",D.b.q(A.a5(e.a,"Art.",""))).ev(),$async$dTd)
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
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$dTd,v)},
dTe(d,e){return B.eZT(d,e)},
eZT(d,e){var w=0,v=A.m(x.fU),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$dTe=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:m=V.ne()
l=m
if(l==null)o=null
else{l=l.gaO().e.a
l=l==null?null:l.r
o=l==null?null:l.a}r=o
if(m==null||r==null){u=null
w=1
break}t=4
l=m.a3("artigos_grifos").aB(0,"highlights").ab("user_id",r).ab("tabela_codigo",d.r)
w=7
return A.b(l.ab("numero_artigo",D.b.q(A.a5(e.a,"Art.",""))).ev(),$async$dTe)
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
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$dTe,v)},
a5j(d,e,f){return B.f8G(d,e,f)},
f8G(a4,a5,a6){var w=0,v=A.m(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$a5j=A.i(function(a7,a8){if(a7===1){s.push(a8)
w=t}for(;;)switch(w){case 0:a1=V.ne()
a2=a1
if(a2==null)g=null
else{a2=a2.gaO().e.a
a2=a2==null?null:a2.r
g=a2==null?null:a2.a}r=g
if(a1==null||r==null){u=!1
w=1
break}q=D.b.q(A.a5(a5.a,"Art.",""))
t=4
a2=a4.r
w=7
return A.b(a1.a3("artigos_grifos").aB(0,"highlights").ab("user_id",r).ab("tabela_codigo",a2).ab("numero_artigo",q).ev(),$async$a5j)
case 7:p=a8
f=p
o=f==null?null:J.w(f,"highlights")
n=[]
if(x.j.b(o))for(f=J.ag(o),e=x.f;f.t();){m=f.gC(f)
if(e.b(m)){d=J.w(m,"origem")
d=A.n(d==null?"":d)==="ia"}else d=!1
if(d)J.bf(n,m)}l=n
k=[]
for(j=0,n=J.S(a6),f=x.N,e=x.z,d="flutter-"+a2+"::";j<n.gD(a6);++j){i=A.K(f,e)
J.bv(i,"id",d+A.n(q)+"::"+A.n(j))
J.em(i,n.h(a6,j).M4())
J.bf(k,i)}J.em(k,l)
h=k
w=J.aq(h)===0?8:10
break
case 8:w=11
return A.b(a1.a3("artigos_grifos").hv(0).ab("user_id",r).ab("tabela_codigo",a2).ab("numero_artigo",q),$async$a5j)
case 11:w=9
break
case 10:w=12
return A.b(a1.a3("artigos_grifos").hC(A.a6(["user_id",r,"tabela_codigo",a2,"numero_artigo",q,"artigo_id",a2+"::"+A.n(q),"highlights",h,"updated_at",new A.aN(Date.now(),0,!1).d4().cd()],f,x.K),"user_id,tabela_codigo,numero_artigo"),$async$a5j)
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
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a5j,v)},
dYN(d,e){return B.f4c(d,e)},
f4c(d,e){var w=0,v=A.m(x.iq),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$dYN=A.i(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:h=V.ne()
g=h
if(g==null)m=null
else{g=g.gaO().e.a
g=g==null?null:g.r
m=g==null?null:g.a}r=m
if(h==null||r==null){u=null
w=1
break}t=4
g=h.a3("artigos_grifos").aB(0,"highlights").ab("user_id",r).ab("tabela_codigo",d.r)
w=7
return A.b(g.ab("numero_artigo",D.b.q(A.a5(e.a,"Art.",""))).ev(),$async$dYN)
case 7:q=a1
g=q
p=g==null?null:J.w(g,"highlights")
if(!x.j.b(p)){u=C.lB
w=1
break}o=A.a([],x.Z)
for(g=J.ag(p),l=x.f,k=x.N,j=x.z;g.t();){n=g.gC(g)
if(l.b(n))J.bf(o,B.egG(A.bX(n,k,j)))}o=o
g=A.a2(o).i("V<1>")
o=A.I(new A.V(o,new B.dYO(),g),g.i("L.E"))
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
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$dYN,v)},
dYO:function dYO(){},
ax4:function ax4(d,e,f,g){var _=this
_.c=d
_.d=e
_.r=f
_.a=g},
ax6:function ax6(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.f=f
_.r=g
_.a=h},
eq4(d,e,f){var w,v,u,t,s,r,q,p
if(f)for(w=[d.toLowerCase(),e.toLowerCase()],v=w.length,u=0;u<v;++u)if(C.amP.W(0,w[u]))return"constituicao/cf88-adct"
for(w=[d.toLowerCase(),e.toLowerCase()],v=w.length,u=0;u<v;++u){t=w[u]
s=C.amP.h(0,t)
if(s!=null)return"constituicao/"+s
r=C.d1J.h(0,t)
if(r!=null)return"codigos/"+r
q=C.d8K.h(0,t)
if(q!=null)return"estatutos/"+q
p=C.d0D.h(0,t)
if(p!=null)return"leis/"+p}return null},
eos(d){var w,v,u,t=null,s=A.a5(d,"\xba",""),r=A.h5(A.a5(s,"\xb0",""),A.U("(\\d)\\.(\\d)",!0,!1,!1,!1),new B.dNg(),t),q=A.U("(?:art(?:igo)?\\.?\\s*)?(\\d+)(?:\\s*[-\u2013\u2014]\\s*([A-Za-z]))?",!1,!1,!1,!1).br(r)
if(q==null)return t
s=q.b
w=s[1]
v=A.bb(w==null?"":w,t)
if(v==null||v<=0)return t
u=s[2]
s=u==null||u.length===0
w=A.n(v)
return s?w:w+"-"+u.toLowerCase()},
eUd(d){var w,v,u,t,s,r=null,q=A.jT(d),p=q==null?r:q.geW(q)
q=D.c.gam((p==null?d:p).split("/"))
w=A.U("\\.(mp3|wav|m4a|ogg)$",!0,!1,!1,!1)
v=A.a5(q.toLowerCase(),w,"")
q=A.U("_\\d{10,}$",!0,!1,!1,!1)
v=A.h5(A.a5(v,q,""),A.U("(\\d)\\.(\\d)",!0,!1,!1,!1),new B.dNf(),r)
u=A.U("(?:art(?:igo)?)?[\\s_.-]*(\\d+)(?:[\\s_.-]*([a-z]))?(?:\\b|_|$)",!0,!1,!1,!1).br(v)
if(u==null)return r
q=u.b
w=q[1]
t=A.bb(w==null?"":w,r)
if(t==null||t<=0)return r
s=q[2]
q=s==null||s.length===0
w=A.n(t)
return q?w:w+"-"+s},
f9z(d,e,f,g){var w,v,u,t=B.eq4(e,g,d),s=B.eos(f)
if(t==null||s==null)return null
w=s.split("-")
v=A.eV(D.c.gN(w),null,null)
u=w.length>1?"-"+w[1].toUpperCase():""
return"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/narracoes/"+t+"/"+("Art.%20"+D.b.aP(D.m.p(v),4,"0")+u+".mp3")},
f6C(d,e,f,g,h){var w,v=A.le(f),u=B.eos(g),t=B.eq4(e,h,d),s=A.jT(v),r=s==null?null:s.geW(s)
if(r==null)r=""
w=t==null||D.b.k(r,"/narracoes/"+t+"/")
if((D.b.S(v,"https://")||D.b.S(v,"http://"))&&!D.b.k(v,"izspjvegxdfgkgibpyst.supabase.co")&&u!=null&&B.eUd(v)===u&&w)return v
return B.f9z(d,e,g,h)},
dNg:function dNg(){},
dNf:function dNf(){},
eSk(){return A.e7("artigo_praticar_cp","")},
a0p:function a0p(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
bV8:function bV8(d){this.a=d},
a0t:function a0t(d,e){this.c=d
this.a=e},
bWl:function bWl(d){this.a=d},
eNs(d,e,f,g){return new B.LO(f,g,e,d,null)},
eMq(d,e,f){return new B.L2(f,d,e,null)},
BU:function BU(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
Mv:function Mv(d){this.a=d},
aNm:function aNm(d,e){var _=this
_.d=$
_.cr$=d
_.az$=e
_.c=_.a=null},
LO:function LO(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aq4:function aq4(d,e,f,g,h){var _=this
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
dt5:function dt5(d){this.a=d},
dt4:function dt4(d){this.a=d},
dsl:function dsl(){},
dsm:function dsm(){},
ds9:function ds9(d,e){this.a=d
this.b=e},
dsi:function dsi(d){this.a=d},
dsj:function dsj(d,e){this.a=d
this.b=e},
dsk:function dsk(d){this.a=d},
dsb:function dsb(){},
dsa:function dsa(d,e){this.a=d
this.b=e},
dsC:function dsC(d,e){this.a=d
this.b=e},
dsK:function dsK(d){this.a=d},
dsz:function dsz(){},
dsy:function dsy(d){this.a=d},
dst:function dst(d,e){this.a=d
this.b=e},
dsu:function dsu(d,e){this.a=d
this.b=e},
dsw:function dsw(d){this.a=d},
dsv:function dsv(d,e){this.a=d
this.b=e},
dsx:function dsx(d){this.a=d},
dsA:function dsA(){},
dsB:function dsB(d){this.a=d},
dss:function dss(d){this.a=d},
dsr:function dsr(d){this.a=d},
dsq:function dsq(d,e){this.a=d
this.b=e},
dsn:function dsn(d){this.a=d},
dso:function dso(d){this.a=d},
dsp:function dsp(d,e){this.a=d
this.b=e},
dsH:function dsH(d){this.a=d},
dsG:function dsG(d,e){this.a=d
this.b=e},
dsI:function dsI(d,e){this.a=d
this.b=e},
dsF:function dsF(d,e){this.a=d
this.b=e},
dsJ:function dsJ(d){this.a=d},
dsE:function dsE(d,e){this.a=d
this.b=e},
dsD:function dsD(){},
dsd:function dsd(d){this.a=d},
dse:function dse(d){this.a=d},
dsf:function dsf(d){this.a=d},
dsg:function dsg(d){this.a=d},
dsh:function dsh(d){this.a=d},
dsc:function dsc(d){this.a=d},
dsP:function dsP(d){this.a=d},
dsQ:function dsQ(d){this.a=d},
dsO:function dsO(d){this.a=d},
dsR:function dsR(d){this.a=d},
dsN:function dsN(d){this.a=d},
dsX:function dsX(d){this.a=d},
dsY:function dsY(d){this.a=d},
dsZ:function dsZ(d){this.a=d},
dsM:function dsM(d,e){this.a=d
this.b=e},
dt_:function dt_(d){this.a=d},
dt0:function dt0(d){this.a=d},
dt1:function dt1(d){this.a=d},
dt2:function dt2(d){this.a=d},
dt3:function dt3(d){this.a=d},
dsS:function dsS(d){this.a=d},
dsL:function dsL(d,e){this.a=d
this.b=e},
dsT:function dsT(d){this.a=d},
dsU:function dsU(d){this.a=d},
dsV:function dsV(d){this.a=d},
dsW:function dsW(d){this.a=d},
L2:function L2(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
apb:function apb(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
cUF:function cUF(d){this.a=d},
cUG:function cUG(){},
cUm:function cUm(d){this.a=d},
cUn:function cUn(d,e){this.a=d
this.b=e},
cUo:function cUo(d){this.a=d},
cUt:function cUt(){},
cU9:function cU9(d,e){this.a=d
this.b=e},
cTq:function cTq(d){this.a=d},
cTr:function cTr(d){this.a=d},
cUH:function cUH(d){this.a=d},
cUs:function cUs(d,e){this.a=d
this.b=e},
cUL:function cUL(d,e){this.a=d
this.b=e},
cUO:function cUO(d){this.a=d},
cUa:function cUa(d,e){this.a=d
this.b=e},
cUb:function cUb(d){this.a=d},
cVc:function cVc(d){this.a=d},
cUr:function cUr(d,e){this.a=d
this.b=e},
cUw:function cUw(d){this.a=d},
cUv:function cUv(){},
cUx:function cUx(d,e,f){this.a=d
this.b=e
this.c=f},
cUu:function cUu(){},
cUy:function cUy(d,e,f){this.a=d
this.b=e
this.c=f},
cUz:function cUz(d,e){this.a=d
this.b=e},
cUA:function cUA(d,e){this.a=d
this.b=e},
cUD:function cUD(d,e){this.a=d
this.b=e},
cUB:function cUB(d){this.a=d},
cUC:function cUC(d,e){this.a=d
this.b=e},
cUE:function cUE(d,e){this.a=d
this.b=e},
cTJ:function cTJ(d,e){this.a=d
this.b=e},
cTz:function cTz(d){this.a=d},
cTA:function cTA(d,e,f){this.a=d
this.b=e
this.c=f},
cTB:function cTB(d,e){this.a=d
this.b=e},
cTy:function cTy(d){this.a=d},
cTC:function cTC(d,e){this.a=d
this.b=e},
cTx:function cTx(d){this.a=d},
cTD:function cTD(d,e){this.a=d
this.b=e},
cTE:function cTE(d,e){this.a=d
this.b=e},
cTw:function cTw(d){this.a=d},
cTF:function cTF(d,e){this.a=d
this.b=e},
cTv:function cTv(d){this.a=d},
cTs:function cTs(){},
cTG:function cTG(d,e){this.a=d
this.b=e},
cTu:function cTu(d){this.a=d},
cTH:function cTH(d,e){this.a=d
this.b=e},
cTt:function cTt(d){this.a=d},
cTI:function cTI(d,e){this.a=d
this.b=e},
cU7:function cU7(d){this.a=d},
cU8:function cU8(d){this.a=d},
cU3:function cU3(d){this.a=d},
cU4:function cU4(d,e){this.a=d
this.b=e},
cU2:function cU2(){},
cU5:function cU5(d,e){this.a=d
this.b=e},
cU1:function cU1(){},
cU6:function cU6(d,e){this.a=d
this.b=e},
cU0:function cU0(d){this.a=d},
cUM:function cUM(d){this.a=d},
cUP:function cUP(d,e){this.a=d
this.b=e},
cTK:function cTK(d,e){this.a=d
this.b=e},
cTL:function cTL(d,e){this.a=d
this.b=e},
cUJ:function cUJ(d){this.a=d},
cUK:function cUK(){},
cUp:function cUp(d,e,f){this.a=d
this.b=e
this.c=f},
cUq:function cUq(d,e,f){this.a=d
this.b=e
this.c=f},
cUf:function cUf(d){this.a=d},
cUg:function cUg(d){this.a=d},
cUj:function cUj(d){this.a=d},
cUc:function cUc(d,e){this.a=d
this.b=e},
cUi:function cUi(d){this.a=d},
cUd:function cUd(d,e){this.a=d
this.b=e},
cUh:function cUh(d){this.a=d},
cUe:function cUe(d){this.a=d},
cUk:function cUk(d){this.a=d},
cUl:function cUl(d){this.a=d},
cUN:function cUN(d,e){this.a=d
this.b=e},
cUI:function cUI(d){this.a=d},
cU_:function cU_(d,e,f){this.a=d
this.b=e
this.c=f},
cTR:function cTR(d,e){this.a=d
this.b=e},
cTQ:function cTQ(d){this.a=d},
cTS:function cTS(d,e){this.a=d
this.b=e},
cTT:function cTT(d,e){this.a=d
this.b=e},
cTP:function cTP(d,e){this.a=d
this.b=e},
cTU:function cTU(){},
cTV:function cTV(d,e,f){this.a=d
this.b=e
this.c=f},
cTO:function cTO(d,e){this.a=d
this.b=e},
cTW:function cTW(d,e,f){this.a=d
this.b=e
this.c=f},
cTN:function cTN(d){this.a=d},
cTX:function cTX(){},
cTY:function cTY(d,e,f){this.a=d
this.b=e
this.c=f},
cTM:function cTM(d){this.a=d},
cTZ:function cTZ(d,e){this.a=d
this.b=e},
cUY:function cUY(d){this.a=d},
cUX:function cUX(d,e){this.a=d
this.b=e},
cUZ:function cUZ(d){this.a=d},
cUW:function cUW(d){this.a=d},
cV_:function cV_(d){this.a=d},
cV4:function cV4(d,e){this.a=d
this.b=e},
cUV:function cUV(d,e){this.a=d
this.b=e},
cV5:function cV5(d){this.a=d},
cV6:function cV6(d){this.a=d},
cV7:function cV7(d){this.a=d},
cUU:function cUU(d){this.a=d},
cVb:function cVb(d){this.a=d},
cUT:function cUT(d){this.a=d},
cV8:function cV8(d){this.a=d},
cV9:function cV9(d){this.a=d},
cVa:function cVa(d){this.a=d},
cV0:function cV0(d){this.a=d},
cV1:function cV1(d){this.a=d},
cV2:function cV2(d){this.a=d},
cUS:function cUS(d){this.a=d},
cV3:function cV3(d,e){this.a=d
this.b=e},
cUQ:function cUQ(d,e){this.a=d
this.b=e},
cUR:function cUR(d){this.a=d},
RX:function RX(d,e,f){this.c=d
this.d=e
this.a=f},
b0i:function b0i(){this.c=this.a=null},
d_N:function d_N(d){this.a=d},
d_O:function d_O(d,e,f){this.a=d
this.b=e
this.c=f},
as_:function as_(){},
aB7:function aB7(d,e){this.c=d
this.a=e},
elS(d){var w,v,u,t,s,r,q,p,o,n=d.h(0,"videoId")
if(n==null)n=d.h(0,"video_id")
w=B.Nn(n==null?d.h(0,"id"):n)
n=d.h(0,"thumb")
if(n==null)n=d.h(0,"thumbnail")
v=B.Nn(n==null?d.h(0,"capa"):n)
u=d.h(0,"thumbnails")
if(v.length===0&&x.f.b(u))for(n=x.f,t=J.S(u),s=0;s<3;++s){r=t.h(u,C.cEL[s])
if(n.b(r)){q=J.w(r,"url")
q=q==null?null:D.b.q(J.a0(q))
q=(q==null?"":q).length!==0}else q=!1
if(q){n=J.w(r,"url")
v=n==null?null:D.b.q(J.a0(n))
if(v==null)v=""
break}}n=d.h(0,"titulo")
if(n==null)n=d.h(0,"title")
n=B.e8w(B.Nn(n==null?d.h(0,"nome"):n))
t=d.h(0,"canal")
if(t==null)t=d.h(0,"channelTitle")
t=B.e8w(B.Nn(t==null?d.h(0,"channel"):t))
q=d.h(0,"duracaoSegundos")
if(q==null)q=d.h(0,"duracao_segundos")
q=B.epp(q==null?d.h(0,"duracao"):q)
p=d.h(0,"publicadoEm")
p=A.ej(B.Nn(p==null?d.h(0,"publishedAt"):p))
o=d.h(0,"visualizacoes")
if(o==null)o=d.h(0,"viewCount")
return new B.n7(w,n,t,v,q,p,B.epp(o==null?d.h(0,"views"):o))},
Nn(d){var w=d==null?null:D.b.q(J.a0(d))
return w==null?"":w},
epp(d){var w,v
if(typeof d=="number")return D.k.aa(d)
w=B.Nn(d)
v=A.U("[^0-9-]",!0,!1,!1,!1)
w=A.bb(A.a5(w,v,""),null)
return w==null?0:w},
e8w(d){var w,v=A.a5(d,"&quot;",'"')
v=A.a5(v,"&#39;","'")
v=A.a5(v,"&apos;","'")
v=A.a5(v,"&lt;","<")
v=A.a5(v,"&gt;",">")
v=A.a5(v,"&amp;","&")
w=A.U("\\s+",!0,!1,!1,!1)
return D.b.q(A.a5(v,w," "))},
a59(d){var w,v={}
v.a=d.toLowerCase()
C.d2g.ar(0,new B.e_m(v))
v=v.a
w=A.U("[^a-z0-9]+",!0,!1,!1,!1)
v=A.a5(v,w," ")
w=A.U("\\s+",!0,!1,!1,!1)
return D.b.q(A.a5(v,w," "))},
ave(d,e){var w,v,u,t,s=A.as(x.N),r=A.a([],x.s)
for(w=B.a59(d).split(" "),v=w.length,u=0;u<v;++u){t=w[u]
if(t.length<3||C.dTl.k(0,t))continue
if(s.E(0,t))r.push(t)
if(r.length>=e)break}return r},
auo(d){var w=B.e8w(d),v=A.U("\\s+",!0,!1,!1,!1)
w=A.a5(w,v," ")
v=A.U("^[.\\-\u2013\u2014:;,\\s]+|[.\\-\u2013\u2014:;,\\s]+$",!0,!1,!1,!1)
return D.b.q(A.a5(w,v,""))},
eb1(d,e,f,g,h,i){var w,v,u,t,s,r,q,p=B.a59(d.b),o=B.a59(d.c),n=B.a59(i),m=n.length>=5&&D.b.k(p,n)?45:0
for(w=B.ave(e,8),v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){t=w[u]
if(A.dn(p,t,0))m+=9
if(A.dn(o,t,0))m+=2}w=A.U("\\d+",!0,!1,!1,!1).br(g)
s=w==null?null:w.b[0]
if(s==null)s=""
if(s.length!==0){w=A.U("(^| )(art|artigo) ?"+s+"( |$)",!0,!1,!1,!1)
w=w.b.test(p)}else w=!1
if(w)m+=28
r=B.a59(f)
if(r.length>=5&&D.b.k(p,r))m+=16
q=B.a59(h)
if(q.length>=2){w=A.U("(^| )"+A.Aa(q)+"( |$)",!0,!1,!1,!1)
w=w.b.test(p)}else w=!1
if(w)m+=8
if(D.b.k(p,"videoaula")||D.b.k(p,"aula"))m+=5
w=d.e
if(w>=180)m+=6
if(w>0&&w<60)m-=25
w=d.r
if(w>=1e5)m+=4
return w>=1e4?m+2:m},
euE(d,e,f,g,h,i,j){var w,v,u,t,s,r=x.eg,q=A.K(x.N,r)
for(w=J.ag(d);w.t();){v=w.gC(w)
u=v.a
if(u.length===0||v.b.length===0)continue
q.bu(0,u,new B.e1l(v))}w=q.$ti.i("bs<2>")
w=A.I(new A.bs(q,w),w.i("L.E"))
w=new A.ts(w,A.a2(w).i("ts<1>"))
t=w.gc0(w).bv(0)
D.c.bh(t,new B.e1m(e,g,f,i,j))
w=A.a([],x.R)
for(v=t.length,s=0;s<t.length;t.length===v||(0,A.J)(t),++s){u=t[s].b
if(B.eb1(u,e,f,g,i,j)>=h)w.push(u)}return A.bV(w,0,A.cu(3,"count",x.S),r).i3(0,!1)},
eoN(){var w,v
try{w=$.b5().b
w===$&&A.e()
return w}catch(v){return null}},
eot(d){var w,v,u,t
for(w=new A.k0(B.a59(d)),v=x.gS,w=new A.b9(w,w.gD(0),v.i("b9<b7.E>")),v=v.i("b7.E"),u=2166136261;w.t();){t=w.d
u=((u^(t==null?v.a(t):t))>>>0)*16777619>>>0}return"videoaula_artigo_"+D.m.n3(u,16)},
dPv(d){return B.eWS(d)},
eWS(a0){var w=0,v=A.m(x.ju),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$dPv=A.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bj(),$async$dPv)
case 7:r=a2
i=B.eot(a0)
q=A.bh(J.w(r.a,i))
if(q==null||q.length===0){u=null
w=1
break}p=D.R.bx(0,q,null)
i=x.f
if(!i.b(p)){u=null
w=1
break}o=A.ej(B.Nn(J.w(p,"salvoEm")))
n=B.Nn(J.w(p,"fonte"))
m=J.D(n,"youtube_api")?D.MP:D.a0x
if(o==null||new A.aN(Date.now(),0,!1).cR(o).a>m.a){u=null
w=1
break}l=A.a([],x.R)
k=J.w(p,"videos")
if(x.j.b(k))for(h=J.ag(k),g=x.N,f=x.z;h.t();){j=h.gC(h)
if(i.b(j))J.bf(l,B.elS(A.bX(j,g,f)))}if(J.aq(l)===0){u=null
w=1
break}i=l
i=A.bV(i,0,A.cu(3,"count",x.S),A.a2(i).c).i3(0,!1)
h=J.aq(n)===0?"catalogo":n
g=B.Nn(J.w(p,"aviso"))
u=new B.Re(i,a0,h,g)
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
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$dPv,v)},
aut(d){return B.eYj(d)},
eYj(d){var w=0,v=A.m(x.H),u=1,t=[],s,r,q,p,o,n,m,l,k,j
var $async$aut=A.i(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.bj(),$async$aut)
case 6:s=f
p=B.eot(d.b)
o=new A.aN(Date.now(),0,!1).cd()
r=A.a([],x.c)
for(n=d.a,m=n.length,l=0;l<n.length;n.length===m||(0,A.J)(n),++l){q=n[l]
J.bf(r,q.aJ())}w=7
return A.b(s.aW("String",p,D.R.bn(A.a6(["salvoEm",o,"fonte",d.c,"aviso",d.d,"videos",r],x.N,x.K),null)),$async$aut)
case 7:u=1
w=5
break
case 3:u=2
j=t.pop()
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$aut,v)},
eZe(d){var w,v,u,t,s,r,q,p,o=d
if(typeof o=="string")try{o=D.R.bx(0,o,null)}catch(w){return C.pG}v=x.f
u=v.b(o)?J.w(o,"videos"):o
if(!x.j.b(u))return C.pG
t=A.a([],x.R)
for(s=J.ag(u),r=x.N,q=x.z;s.t();){p=s.gC(s)
if(v.b(p))t.push(B.elS(A.bX(p,r,q)))}v=x.ci
v=A.I(new A.V(t,new B.dRT(),v),v.i("L.E"))
return v},
dMP(d,e,f,g,h,i){var w=0,v=A.m(x.L),u,t,s,r,q,p,o
var $async$dMP=A.i(function(j,k){if(j===1)return A.j(k,v)
for(;;)switch(w){case 0:r=B.eoN()
q=r==null
p=q?null:r.gaO().e.a
if(q||p==null){u=C.pG
w=1
break}q=r.ax
q===$&&A.e()
t=x.N
s=A.a6(["Authorization","Bearer "+p.c],t,t)
o=B
w=3
return A.b(q.kw("videoaula-artigo-youtube",A.a6(["leiNome",f,"siglaLei",h,"numeroArtigo",g,"tituloArtigo",i,"capitulo",d,"consulta",e,"limite",3],t,x.K),s).aH(0,D.Dh),$async$dMP)
case 3:u=o.eZe(k.a)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$dMP,v)},
eYS(d){var w,v=A.U("[^A-Za-z\xc0-\xd6\xd8-\xf6\xf8-\xff0-9 ]",!0,!1,!1,!1)
v=A.a5(d,v," ")
w=A.U("\\s+",!0,!1,!1,!1)
return D.b.q(A.a5(v,w," "))},
dMK(d,e){var w=0,v=A.m(x.L),u,t,s,r,q,p,o,n,m,l
var $async$dMK=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:l=B.eoN()
if(l==null){u=C.pG
w=1
break}t=x.N
s=A.cw(B.ave(e,5),t)
s.v(0,B.ave(d,5))
r=A.N(s).i("kN<1,c>")
q=r.i("V<L.E>")
p=A.k8(new A.V(new A.kN(s,B.f9K(),r),new B.dML(),q),5,q.i("L.E"))
if(!p.gU(0).t()){u=C.pG
w=1
break}o=new B.dMN(l,A.eU(p,new B.dMM(),A.N(p).i("L.E"),t).a5(0,","))
t=A.a([],x.lE)
for(n=0;n<4;++n)t.push(o.$1(Y.px[n]))
w=3
return A.b(A.eG(t,!1,x.L),$async$dMK)
case 3:m=g
t=A.a([],x.R)
for(s=J.ag(m);s.t();)D.c.v(t,s.gC(s))
u=t
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$dMK,v)},
dMO(){var w=0,v=A.m(x.L),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h
var $async$dMO=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b($.oJ().uw("assets/videoaulas/catalogo_reserva.json"),$async$dMO)
case 7:r=e
q=D.R.bx(0,r,null)
if(!x.j.b(q)){u=C.pG
w=1
break}p=A.a([],x.R)
for(n=J.ag(q),m=x.f,l=x.N,k=x.z;n.t();){o=n.gC(n)
if(m.b(o)){j=X.bb5("",A.bX(o,l,k))
J.bf(p,new B.n7(j.c,j.d,j.r,j.f,j.z,null,0))}}u=p
w=1
break
t=2
w=6
break
case 4:t=3
h=s.pop()
u=C.pG
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$dMO,v)},
Np(d,e,f,g,h,i,j){return B.f_K(d,e,f,g,h,i,j)},
f_K(a5,a6,a7,a8,a9,b0,b1){var w=0,v=A.m(x.ip),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$Np=A.i(function(b2,b3){if(b2===1){s.push(b3)
w=t}for(;;)switch(w){case 0:a3=B.auo(b1)
if(a3.length===0||B.ave(a3,8).length===0)a3=B.auo(a5)
if(a3.length===0||B.ave(a3,8).length===0)a3=D.c.a5(B.ave(b0,6)," ")
k=B.auo(a8)
j=B.auo(a7.length!==0?a7:a9)
i=A.a([],x.s)
if(k.length!==0)i.push(k)
if(j.length!==0)i.push(j)
if(a3.length!==0)i.push(a3)
i.push("videoaula")
i=D.c.a5(i," ")
h=A.U("\\s+",!0,!1,!1,!1)
r=D.b.q(A.a5(i,h," "))
w=!a6?3:4
break
case 3:w=5
return A.b(B.dPv(r),$async$Np)
case 5:g=b3
if(g!=null){u=g
w=1
break}case 4:q=null
t=7
w=10
return A.b(B.dMP(a5,r,a7,a8,a9,b1),$async$Np)
case 10:p=b3
o=B.euE(p,r,a7,a8,-1000,a9,b1)
w=J.aq(o)!==0?11:12
break
case 11:n=new B.Re(o,r,"youtube_api","")
w=13
return A.b(B.aut(n),$async$Np)
case 13:u=n
w=1
break
case 12:t=2
w=9
break
case 7:t=6
a4=s.pop()
m=A.a3(a4)
l=A.al(a4)
q=m
w=9
break
case 6:w=2
break
case 9:e=B.dMK(r,b1)
d=B.dMO()
w=14
return A.b(e,$async$Np)
case 14:a0=b3
w=15
return A.b(d,$async$Np)
case 15:a1=b3
i=A.I(a0,x.eg)
D.c.v(i,a1)
a2=B.euE(i,r,a7,a8,12,a9,b1)
w=a2.length!==0?16:17
break
case 16:i=q==null?"Op\xe7\xf5es do cat\xe1logo de Videoaulas para este tema.":"A busca ao vivo do YouTube ainda n\xe3o respondeu. Mostrando o cat\xe1logo de Videoaulas deste tema."
n=new B.Re(a2,r,"catalogo",i)
w=18
return A.b(B.aut(n),$async$Np)
case 18:u=n
w=1
break
case 17:throw A.y(C.aOX)
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Np,v)},
n7:function n7(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
Re:function Re(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ahb:function ahb(){},
e_m:function e_m(d){this.a=d},
e1l:function e1l(d){this.a=d},
e1m:function e1m(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dRT:function dRT(){},
dML:function dML(){},
dMM:function dMM(){},
dMN:function dMN(d,e){this.a=d
this.b=e},
Sx:function Sx(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
b1b:function b1b(){var _=this
_.e=_.d=null
_.f=!0
_.r=0
_.c=_.a=null},
dGn:function dGn(d){this.a=d},
dGo:function dGo(d,e){this.a=d
this.b=e},
dGp:function dGp(d,e){this.a=d
this.b=e},
dGk:function dGk(d){this.a=d},
dGm:function dGm(d,e){this.a=d
this.b=e},
dGl:function dGl(){},
dGq:function dGq(d){this.a=d},
dGr:function dGr(d){this.a=d},
dGs:function dGs(d){this.a=d},
dGt:function dGt(d){this.a=d},
Cf:function Cf(){},
aoV:function aoV(d){var _=this
_.d=null
_.e=$
_.c=_.a=null
_.$ti=d},
cPT:function cPT(d){this.a=d},
cPS:function cPS(d,e){this.a=d
this.b=e},
cPV:function cPV(d){this.a=d},
cPQ:function cPQ(d,e,f){this.a=d
this.b=e
this.c=f},
cPU:function cPU(d){this.a=d},
cPR:function cPR(d){this.a=d},
afD:function afD(d,e,f,g){var _=this
_.e=d
_.c=e
_.a=f
_.$ti=g},
a6U:function a6U(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.x=h
_.a=i},
aMJ:function aMJ(d,e,f,g){var _=this
_.d=$
_.b4$=d
_.b2$=e
_.bS$=f
_.b6$=g
_.c=_.a=null},
c44:function c44(d){this.a=d},
aYH:function aYH(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
cKP:function cKP(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
arM:function arM(){},
emG(d){var w,v,u,t,s=new A.bi($.ar().r,D.a7,null,null,A.a([],x.v)),r=d*0.42
s.H(new A.c3(0,r))
w=-d
v=d*0.02
u=w*0.42
s.H(new A.ha(w*0.62,v,w*0.5,u,w*0.23,u))
t=w*0.33
s.H(new A.ha(w*0.1,u,w*0.02,t,0,w*0.25))
s.H(new A.ha(v,t,d*0.1,u,d*0.23,u))
s.H(new A.ha(d*0.5,u,d*0.62,v,0,r))
s.H(new A.di())
return s},
ab2:function ab2(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.y=i
_.a=j},
aTb:function aTb(d,e,f,g){var _=this
_.d=$
_.b4$=d
_.b2$=e
_.bS$=f
_.b6$=g
_.c=_.a=null},
csK:function csK(d){this.a=d},
aRU:function aRU(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
asN:function asN(){},
cr2:function cr2(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4,a5){var _=this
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
cr3:function cr3(d){this.a=d},
aCq:function aCq(d,e,f){this.d=d
this.z=e
this.a=f},
eZ9(d,e,f){var w,v,u,t,s,r,q=x.N,p=A.K(q,q)
q=p.$ti.i("bz<1>")
w=A.I(new A.bz(p,q),q.i("L.E"))
D.c.ek(w)
q=A.a([],x.mN)
for(v=w.length,u=x.mf,t=0;t<w.length;w.length===v||(0,A.J)(w),++t){s=w[t]
q.push(A.a([s,p.h(0,s)],u))}r=D.xo.bL(D.cU.bL(D.R.bn(q,null)))
return new B.ES(d.p(0),A.fX(["uri",!1,A.auh(r.a)],x.X))},
ES:function ES(d,e){this.a=d
this.b=e},
rk:function rk(){},
bBm:function bBm(){},
bBn:function bBn(d){this.a=d},
aF1:function aF1(d,e,f,g,h,i,j,k,l,m){var _=this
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
aF0:function aF0(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h
_.b=i},
JW:function JW(d,e){var _=this
_.a=d
_.b=e
_.e=_.d=_.c=null
_.r=_.f=0
_.w=null
_.x=0},
bBk:function bBk(d,e,f){this.a=d
this.b=e
this.c=f},
bBj:function bBj(d,e,f){this.a=d
this.b=e
this.c=f},
bBi:function bBi(d,e){this.a=d
this.b=e},
JX:function JX(d,e,f){this.a=d
this.b=e
this.c=f},
a5a(){var w=0,v=A.m(x.H),u,t
var $async$a5a=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:if($.epv){w=1
break}if($.aM==null)A.aLh()
$.aM.toString
t=$.eyD()
A.Vt("Setting PdfrxEntryFunctions instance: "+t.p(0))
if($.b7u()!==t)$.eqj=$.eqj+1
$.eJe=t
if($.eiu==null)$.eiu=new B.e_Z()
w=3
return A.b(B.e02(),$async$a5a)
case 3:$.epv=!0
case 1:return A.k(u,v)}})
return A.l($async$a5a,v)},
Zj(d,e,f,g,h,i,j,k,l,m,n,o,p){var w=null
return B.eJ6(d,e,f,g,h,i,j,k,l,m,n,o,p)},
eJ6(d,e,f,g,h,i,a0,a1,a2,a3,a4,a5,a6){var w=0,v=A.m(x.cw),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j
var $async$Zj=A.i(function(a7,a8){if(a7===1){s.push(a8)
w=t}for(;;)switch(w){case 0:j={}
j.a=i
q=null
m=B.f8U(d,a0,a1,a2,q,a4)
j.a=i|0
j=new B.bBy(j,d,a5,a6,a4,a2,a1,a0,f,null,e,m,g,a3).$0()
w=3
return A.b(j,$async$Zj)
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
o=l?B.f15(p):null
k=o
w=7
return A.b(k==null?B.acw(p,q):k,$async$Zj)
case 7:n=a8
j=j?null:g.a
if(j===!0){n.m()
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
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Zj,v)},
acw(d,e){return B.eJ4(d,e)},
eJ4(d,e){var w=0,v=A.m(x.B),u,t=2,s=[],r=[],q,p,o,n,m,l,k
var $async$acw=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:o=null
n=null
m=d.c
w=3
return A.b(A.aam(m==null?A.az(A.aX("Display-only images have no raw pixel buffer.")):m),$async$acw)
case 3:l=g
k=null
t=4
p=new B.brp(d.a,d.b,C.dyT)
p.a=l.a
k=p
w=7
return A.b(k.aqE(n,o),$async$acw)
case 7:q=g
t=8
w=11
return A.b(q.jt(),$async$acw)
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
q.m()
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
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$acw,v)},
Zn(d,e,f){var w=e.gml(),v=d.asF(0,w.a,e),u=f.b/e.gbf(e)
return new A.ac(v.a*u,(e.gbf(e)-v.b)*u,v.c*u,(e.gbf(e)-v.d)*u)},
bBQ(d,e,f){var w=f.a,v=f.b
return B.Zn(d,e,new A.ak(f.c-w,f.d-v)).nX(0,w,v)},
eit(d,e,f){var w=d.asF(0,e.gml().a,e),v=f.b,u=(f.d-v)/e.gbf(e)
return new A.q(w.a*u+f.a,(e.gbf(e)-w.b)*u+v)},
bzM(d,e,f){var w=e.gbf(e)/f.b,v=e.gbf(e),u=e.gml()
return new B.yI(d.a*w,v-d.b*w).cgN(u.a,e)},
e_Z:function e_Z(){},
bBy:function bBy(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
e02(){var w=0,v=A.m(x.H)
var $async$e02=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:b.G.document.addEventListener("contextmenu",A.e1(new B.e03()))
w=2
return A.b($.b7u().F9(),$async$e02)
case 2:return A.k(null,v)}})
return A.l($async$e02,v)},
f15(d){var w=d.d
d.d=null
if(w==null)return null
return B.dNF(w)},
dNF(d){return B.eUF(d)},
eUF(d){var w=0,v=A.m(x.B),u,t=2,s=[],r,q,p,o,n,m
var $async$dNF=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
r=A.iq(d,"ImageBitmap")
if(!r)A.az(A.d6("Image source "+A.n(d)+" is not an ImageBitmap.","imageSource"))
r=$.ar()
q=d.width
p=d.height
o=A.e5d(d)
r=A.dq(A.a8Z(r.ap1(o),q,p,o),x.B)
w=7
return A.b(r,$async$dNF)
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
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$dNF,v)},
e03:function e03(){},
A_(d,e){var w=0,v=A.m(x.Y),u,t,s,r,q
var $async$A_=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:t=b.G.PdfiumWasmCommunicator
s=A.bP(e)
r=x.Y
q=A
w=3
return A.b(A.fN(t.sendCommand(d,s,null),x.X),$async$A_)
case 3:u=r.a(q.Ns(g))
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$A_,v)},
dRa(d,e,f,g){return B.eYv(d,e,f,g,g.i("+(X<T?,@>,0?)"))},
eYv(d,e,f,g,h){var w=0,v=A.m(h),u,t,s,r
var $async$dRa=A.i(function(i,j){if(i===1)return A.j(j,v)
for(;;)switch(w){case 0:s=b.G.PdfiumWasmCommunicator
r=A.bP(f)
w=3
return A.b(A.fN(s.sendCommand(d,r,null),x.X),$async$dRa)
case 3:s=j
s.toString
A.iA(s)
t=s[e]
delete s[e]
u=new A.W(x.Y.a(A.Ns(s)),t)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$dRa,v)},
e5U(d){var w,v=$.e5W
if(v!=null)return B.e5V(d,B.e5V(v,null))
w=$.D4
return B.e5V(w.v1("packages/pdfrx/assets/"+d),null)},
e5V(d,e){var w=b.G,v=w.document.baseURI
v=e==null?v:e
return A.dh(v==null?w.window.location.href:v,0,null).Mq(A.dh(d,0,null)).p(0)},
emZ(d){var w=J.S(d),v=w.h(d,"title"),u=B.eXJ(w.h(d,"dest"))
w=J.bI(x.j.a(w.h(d,"children")),new B.cBs(),x.eZ)
w=A.I(w,w.$ti.i("at.E"))
return new B.yG(v,u,w)},
eQl(d,e){var w,v,u=d.length,t=e==null?0:Math.min(Math.max(e-1,0),Math.max(u-1,0)),s=A.a([],x.t),r=new B.cBy(u,d,s)
r.$1(t)
w=1
for(;;){v=t+w
if(!(v<u||t-w>=0))break
r.$1(v)
r.$1(t-w);++w}return s},
eQm(d){var w=J.S(d),v=D.k.aa(A.i1(w.h(d,"permissions"))),u=D.k.aa(A.i1(w.h(d,"securityHandlerRevision")))
if(v>=0&&u>=0)return new B.aF8(v,u)
else return null},
e7r(d,e){var w=J.bI(e,new B.cBF(d),x.oh)
w=A.I(w,w.$ti.i("at.E"))
return w},
f8U(d,e,f,g,h,i){var w=x.g0
for(;;){if(!(A.aB(d)===C.fc6||A.aB(d)===C.fc7))break
d=w.a(d).a}if(!(d instanceof B.MQ))return!1
return!0},
eXJ(d){var w,v,u,t
if(d==null)return null
w=J.S(d)
v=x.j.a(w.h(d,"params"))
u=D.k.aa(A.i1(w.h(d,"pageIndex")))
w=B.eJ3(A.bk(w.h(d,"command")))
t=J.bI(v,new B.dQH(),x.i)
t=A.I(t,t.$ti.i("at.E"))
return new B.aEZ(u+1,w,t)},
cEc:function cEc(d,e){this.a=d
this.b=e},
bCa:function bCa(){this.a=!1},
bCd:function bCd(d){this.a=d},
bCb:function bCb(d){this.a=d},
bCc:function bCc(d){this.a=d},
bCe:function bCe(d,e){this.a=d
this.b=e},
bCf:function bCf(d){this.a=d},
bCg:function bCg(d){this.a=d},
bCh:function bCh(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aV3:function aV3(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=!1
_.e=null
_.f=!1
_.y=f
_.z=g
_.Q=$},
cBz:function cBz(d){this.a=d},
cBA:function cBA(){},
cBs:function cBs(){},
cBE:function cBE(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cBB:function cBB(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cBC:function cBC(){},
cBD:function cBD(){},
cBy:function cBy(d,e,f){this.a=d
this.b=e
this.c=f},
cBw:function cBw(d,e,f){this.a=d
this.b=e
this.c=f},
cBt:function cBt(d,e){this.a=d
this.b=e},
cBu:function cBu(){},
cBv:function cBv(d,e){this.a=d
this.b=e},
cBx:function cBx(d){this.a=d},
cBF:function cBF(d){this.a=d},
aV5:function aV5(d){this.a=!1
this.b=d},
MQ:function MQ(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.x=k},
cBV:function cBV(d){this.a=d},
cBW:function cBW(d){this.a=d},
cBX:function cBX(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cBY:function cBY(){},
acx:function acx(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dQH:function dQH(){},
b3E:function b3E(){},
bs4(d,e,f){var w,v,u=f.a,t=e.a,s=Math.pow(u[0]-t[0],2)+Math.pow(u[1]-t[1],2)
if(s===0)return e
w=d.an(0,e)
v=f.an(0,e)
return e.ak(0,v.p0(A.aF(w.uc(v)/s,0,1)))},
eGP(d,e){var w,v,u,t,s,r,q,p=e.a,o=d.an(0,p),n=e.b,m=n.an(0,p),l=e.d,k=l.an(0,p),j=o.uc(m),i=m.uc(m),h=o.uc(k),g=k.uc(k)
if(0<=j&&j<=i&&0<=h&&h<=g)return d
w=e.c
v=[B.bs4(d,p,n),B.bs4(d,n,w),B.bs4(d,w,l),B.bs4(d,l,p)]
u=A.el()
for(p=d.a,t=1/0,s=0;s<4;++s){r=v[s]
n=r.a
q=Math.sqrt(Math.pow(p[0]-n[0],2)+Math.pow(p[1]-n[1],2))
if(q<t){u.b=r
t=q}}return u.bp()},
eGN(d,e,f,g,h){return g},
epf(d,e,f){var w=Math.log(f/d)/Math.log(e/100)
if(!isFinite(w)||w<0)return 0
return w},
eph(d){var w=d.B9().a
return new A.q(w[0],w[1])},
eqS(d,e){var w,v,u,t,s,r,q=new A.d8(new Float64Array(16))
q.bY(d)
q.kW(q)
w=e.a
v=e.b
u=new A.dT(new Float64Array(3))
u.ex(w,v,0)
u=q.la(u)
t=e.c
s=new A.dT(new Float64Array(3))
s.ex(t,v,0)
s=q.la(s)
v=e.d
r=new A.dT(new Float64Array(3))
r.ex(t,v,0)
r=q.la(r)
t=new A.dT(new Float64Array(3))
t.ex(w,v,0)
t=q.la(t)
w=new A.dT(new Float64Array(3))
w.bY(u)
v=new A.dT(new Float64Array(3))
v.bY(s)
u=new A.dT(new Float64Array(3))
u.bY(r)
s=new A.dT(new Float64Array(3))
s.bY(t)
return new Ab.QY(w,v,u,s)},
ep3(d,e){var w,v,u,t,s,r,q=[e.a,e.b,e.c,e.d]
for(w=D.G,v=0;v<4;++v){u=q[v]
t=B.eGP(u,d).a
s=u.a
r=t[0]-s[0]
s=t[1]-s[1]
if(Math.abs(r)>Math.abs(w.a))w=new A.q(r,w.b)
if(Math.abs(s)>Math.abs(w.b))w=new A.q(w.a,s)}return new A.q(B.Ea(w.a),B.Ea(w.b))},
e87(d,e){var w
switch(e.a){case 0:w=new A.q(d.a,0)
break
case 1:w=new A.q(0,d.b)
break
default:w=null}return w},
eVQ(d,e){if(d.u(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?D.a9:D.B},
enq(d){return new A.ac(B.Ea(d.a),B.Ea(d.b),B.Ea(d.c),B.Ea(d.d))},
aaA:function aaA(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4,a5){var _=this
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
Ye:function Ye(d,e,f,g){var _=this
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
_.eD$=f
_.bX$=g
_.c=_.a=null},
bs2:function bs2(){},
aSP:function aSP(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
akJ:function akJ(d,e){this.a=d
this.b=e},
ald:function ald(){},
ev5(d,e){if(A.eJ(d,D.bR,x.aD)!=null)return e
return Bz.eHq(e,d,C.cco,null)},
aQy:function aQy(){},
bA4:function bA4(d,e){this.a=d
this.b=$
this.c=e},
bA9:function bA9(d,e){this.a=d
this.b=e},
bAa:function bAa(d,e,f){this.a=d
this.b=e
this.c=f},
bA7:function bA7(d,e){this.a=d
this.b=e},
bA8:function bA8(d,e,f){this.a=d
this.b=e
this.c=f},
bA6:function bA6(d,e,f){this.a=d
this.b=e
this.c=f},
bAb:function bAb(d){this.a=d},
bAc:function bAc(d,e,f){this.a=d
this.b=e
this.c=f},
bA5:function bA5(d,e){this.a=d
this.b=e},
a36:function a36(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bAd:function bAd(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=!1},
bAe:function bAe(){},
bAf:function bAf(d){this.a=d},
bAg:function bAg(d){this.a=d},
f8o(d,e){var w,v,u,t,s,r,q
if(!isFinite(e)||e<=0||!d.gLB(0))return null
w=d.a
v=w*e
u=d.b
t=u*e
s=(d.c-w)*e
r=(d.d-u)*e
if(!isFinite(v)||!isFinite(t)||!isFinite(s)||!isFinite(r))return null
w=D.k.aa(v)
u=D.k.aa(t)
q=D.k.aa(s)
return new A.aXK([D.k.aa(r),q,w,u])},
ety(a6,a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=a6.a,a3=a6.b,a4=a7.nX(0,-a2,-a3),a5=B.f8o(a4,a8)
if(a5==null)return null
w=a5.a
v=w[2]
u=w[3]
t=w[1]
s=w[0]
r=new B.v4(a6,a7,a8,v,u,t,s)
if(t<1||s<1||a9<=t*s)return r
q=(a6.c-a2)*a8
p=(a6.d-a3)*a8
if(!isFinite(q)||!isFinite(p))return null
o=D.k.dr(a4.a*a8)
n=D.k.dr(a4.b*a8)
m=D.k.es(a4.c*a8)
l=D.k.es(a4.d*a8)
k=D.k.es(q)
j=D.k.es(p)
i=new B.e_L(k,m,o,j,l,n)
if(i.$1(0)>a9)return r
h=Math.min(64,D.k.ai(Math.min(w[1],w[0]),8))
for(g=0;g<h;){f=D.m.ai(g+h+1,2)
if(i.$1(f)<=a9)g=f
else h=f-1}e=Math.max(0,o-g)
d=Math.max(0,n-g)
a0=Math.min(k,m+g)-e
a1=Math.min(j,l+g)-d
a2+=e/a8
a3+=d/a8
return new B.v4(a6,new A.ac(a2,a3,a2+a0/a8,a3+a1/a8),a8,e,d,a0,a1)},
v4:function v4(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
e_L:function e_L(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
f5r(d,e,f){var w=null
return B.ev5(d,A.v(w,A.aP(A.x(A.a([new B.akH(new B.e_O(e,f,!0),w)],x.p),D.i,w,D.d,D.F,0,D.j),w,w,w),D.h,D.zG,w,w,w,w,w,w,w,w,w,w))},
e_O:function e_O(d,e,f){this.a=d
this.b=e
this.c=f},
e_N:function e_N(){},
akH:function akH(d,e){this.c=d
this.a=e},
akI:function akI(d){this.d=d
this.c=this.a=null},
acC:function acC(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aV7:function aV7(d){this.d=d
this.c=this.a=null},
cC5:function cC5(d){this.a=d},
cC4:function cC4(d){this.a=d},
cC6:function cC6(d){this.a=d},
a0N:function a0N(d,e){var _=this
_.a=d
_.b=-1/0
_.c=1/0
_.e=_.d=0
_.f=e},
bZP:function bZP(d,e,f){this.a=d
this.b=e
this.c=f},
bZO:function bZO(d,e){this.a=d
this.b=e},
bZQ:function bZQ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bZM:function bZM(d){this.c=d
this.d=0},
bZN:function bZN(d,e){this.a=d
this.b=e},
bBZ:function bBZ(d){this.c=d
this.d=0},
bC_:function bC_(d,e){this.a=d
this.b=e},
Mn:function Mn(d,e,f){this.c=d
this.d=e
this.a=f},
b2T:function b2T(){this.c=this.a=this.d=null},
dLx:function dLx(d,e){this.a=d
this.b=e},
dLw:function dLw(){},
a9U:function a9U(d){this.a=d},
act:function act(d,e){this.a=d
this.b=e},
bBA:function bBA(){},
bBz:function bBz(d,e,f){this.a=d
this.b=e
this.d=f},
Zl:function Zl(d,e){this.a=d
this.b=e},
bBF:function bBF(d){this.a=d},
bBd:function bBd(d,e){this.a=d
this.b=e},
aId:function aId(d,e,f){this.a=d
this.b=e
this.c=f},
bNN:function bNN(d){this.a=d},
bNO:function bNO(d){this.a=d},
eip(d){var w=$.aA()
return new B.acu(d,A.as(x.cl),w)},
acu:function acu(d,e,f){var _=this
_.a=d
_.r=_.f=_.e=_.d=_.c=_.b=0
_.w=e
_.y=_.x=!1
_.Y$=0
_.a4$=f
_.bc$=_.bm$=0},
bBo:function bBo(d){this.a=d},
bBp:function bBp(d,e,f){this.a=d
this.b=e
this.c=f},
acv:function acv(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
emR(d,e,f){var w,v=d==null?null:d.b
if(v==null)v=0
w=e==null?null:e.b
return new B.U6(null,v+(w==null?0:w),d,e,f.i("U6<0>"))},
eQk(d){return d.length===0},
eWs(d,e){return d===e},
eTv(d,e,f){var w=d.a6L(0,e,!0)
return w},
aF9:function aF9(d,e,f,g,h,i,j,k,l){var _=this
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
zR:function zR(){},
cC3:function cC3(d,e){this.a=d
this.b=e},
cBZ:function cBZ(d,e){this.a=d
this.b=e},
cC0:function cC0(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cC_:function cC_(d){this.a=d},
cC2:function cC2(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cC1:function cC1(d,e){this.a=d
this.b=e},
xi:function xi(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=0
_.$ti=g},
U6:function U6(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.$ti=h},
aZa:function aZa(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
en_(){var w=x.S
return new B.cBH(A.as(w),A.K(w,x.m),A.K(w,x.hU),A.K(w,x.cu),A.K(w,x.kV),A.K(w,x.lf),A.K(w,x.gd),A.K(w,x.n5),A.K(w,x.dd))},
en1(d){var w
d.a.toString
w=d.cF
if(w!=null)w.V(0)
d.d2=!1
d.eR=null
return},
e7w(d,e,f){d.a.toString
return e},
eQy(d){var w=d.x
d.eR=null
if(w!=null)d.a.toString
return},
eQC(d){return new B.cCl(d)},
eQx(d,e){d.dg=d.eF=null
d.a.toString
return!1},
en0(d,e,f){d.a.toString
return!1},
eQF(d){return new B.cCo(d)},
eQA(d){return new B.cCj(d)},
eQB(d){return new B.cCk(d)},
eQu(d,e,f,g){var w,v,u,t=null
d.a.toString
A:{if(D.vK.u(0,f)){w=d.R
if(w==null){w=d.ax
w.toString}B.H7(d,t,D.dp,w-1)
return!0}if(D.vJ.u(0,f)){w=d.R
if(w==null){w=d.ax
w.toString}B.H7(d,t,D.dp,w+1)
return!0}if(D.Rd.u(0,f)){w=$.hs.dg$
w===$&&A.e()
w=w.a
v=A.N(w).i("bs<2>")
u=new A.bs(w,v).k(0,D.lF)||new A.bs(w,v).k(0,D.mI)?-1:1
w=d.R
if(w==null){w=d.ax
w.toString}B.H7(d,t,D.dp,w+u)
return!0}if(D.pK.u(0,f)){B.H7(d,t,D.dp,1)
return!0}if(D.pJ.u(0,f)){w=d.w.Q
w===$&&A.e()
w=w.length
d.a.toString
B.H7(d,C.Hs,D.dp,w)
return!0}if(D.alW.u(0,f)){w=$.hs.dg$
w===$&&A.e()
w=w.a
v=A.N(w).i("bs<2>")
if(!(new A.bs(w,v).k(0,D.nZ)||new A.bs(w,v).k(0,D.pL))){w=$.hs.dg$
w===$&&A.e()
w=w.a
v=A.N(w).i("bs<2>")
w=new A.bs(w,v).k(0,D.kX)||new A.bs(w,v).k(0,D.lE)}else w=!0
if(w){B.en3(d,D.dp,!1,t)
return!0}break A}if(D.Rg.u(0,f)){w=$.hs.dg$
w===$&&A.e()
w=w.a
v=A.N(w).i("bs<2>")
if(!(new A.bs(w,v).k(0,D.nZ)||new A.bs(w,v).k(0,D.pL))){w=$.hs.dg$
w===$&&A.e()
w=w.a
v=A.N(w).i("bs<2>")
w=new A.bs(w,v).k(0,D.kX)||new A.bs(w,v).k(0,D.lE)}else w=!0
if(w){B.en2(d,D.dp,!1,t)
return!0}break A}if(D.lC.u(0,f)){B.aV9(d,new B.cCd(d))
return!0}if(D.lD.u(0,f)){B.aV9(d,new B.cCe(d))
return!0}if(D.kV.u(0,f)){B.aV9(d,new B.cCf(d))
return!0}if(D.kW.u(0,f)){B.aV9(d,new B.cCg(d))
return!0}if(D.GO.u(0,f)){w=$.hs.dg$
w===$&&A.e()
w=w.a
v=A.N(w).i("bs<2>")
if(!(new A.bs(w,v).k(0,D.nZ)||new A.bs(w,v).k(0,D.pL))){w=$.hs.dg$
w===$&&A.e()
w=w.a
v=A.N(w).i("bs<2>")
w=new A.bs(w,v).k(0,D.kX)||new A.bs(w,v).k(0,D.lE)}else w=!0
if(w){d.Gk()
return!0}break A}if(D.GP.u(0,f)){w=$.hs.dg$
w===$&&A.e()
w=w.a
v=A.N(w).i("bs<2>")
if(!(new A.bs(w,v).k(0,D.nZ)||new A.bs(w,v).k(0,D.pL))){w=$.hs.dg$
w===$&&A.e()
w=w.a
v=A.N(w).i("bs<2>")
w=new A.bs(w,v).k(0,D.kX)||new A.bs(w,v).k(0,D.lE)}else w=!0
if(w){d.PM()
return!0}}}return!1},
eQD(d){return new B.cCm(d)},
aV9(d,e){var w=d.gel(),v=w.a,u=new A.d8(new Float64Array(16))
u.bY(v)
e.$1(u)
w.cm(0,B.zS(w.ax,B.zS(d,u,null,!0),null,!1))},
eQz(d){return new B.cCi(d)},
eQw(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=$.hs.dg$
k===$&&A.e()
k=k.a
m=A.N(k).i("bs<2>")
if(new A.bs(k,m).k(0,D.kX)||new A.bs(k,m).k(0,D.lE))d.a.toString
d.akt()
try{k=$.hs.dg$
k===$&&A.e()
k=k.a
m=A.N(k).i("bs<2>")
if(new A.bs(k,m).k(0,D.kX)||new A.bs(k,m).k(0,D.lE)){w=-(e.gjd().a+e.gjd().b)/120
v=Math.pow(1.2,w)
d.a.toString
u=1
t=(v-1)*u+1
k=d.a4
if(k!=null){m=d.d
m.toString
l=e.gbD(e)
m=m.a
m.toString
l=B.e7v(m,l)
l.toString
m=d.at
m===$&&A.e()
k.aZU(0,t,l,m)}return}k=d.a.f
s=k.rx
r=-e.gjd().a
q=-e.gjd().b
k=$.hs.dg$
k===$&&A.e()
k=k.a
m=A.N(k).i("bs<2>")
if((new A.bs(k,m).k(0,D.lF)||new A.bs(k,m).k(0,D.mI))&&!J.D(q,0)&&J.D(r,0)){r=q
q=0}p=r*s
o=q*s
n=null
d.a.toString
n=new A.q(p,o)
if(B.en0(d,J.D(s,0)?n:J.eAz(n,s),!1))return
k=d.a4
if(k!=null){m=n
l=d.at
l===$&&A.e()
k.cdm(0,m,l)}}finally{d.aml()}},
eQG(d){return new B.cCp(d)},
eQv(d,e){var w,v,u,t,s
d.a.toString
d.akt()
try{d.a.toString
w=1
v=(e.gil(e)-1)*w+1
u=d.a4
if(u!=null){t=e.gem()
s=d.at
s===$&&A.e()
u.aZU(0,v,t,s)}}finally{d.aml()}},
eQE(d){return new B.cCn(d)},
zS(d,e,f,g){var w
if(d.x!=null){w=d.as==null
if(!w)if(!g)d.a.toString}else w=!0
if(w)return e
d.a.toString
w=d.as
w.toString
return d.afK(e,f,w)},
e7s(d,e,f,g){var w,v,u,t=new A.dT(new Float64Array(3))
t.ex(-e.a*g+f.a/2,-e.b*g+f.b/2,0)
w=A.bEC()
v=new Float64Array(3)
new A.dT(v).ex(g,g,g)
u=new A.d8(new Float64Array(16))
u.adA(t,w)
u.kk(v[0],v[1],v[2],1)
return u},
e7t(d,e,f,g){var w,v,u
if(f==null)f=0
w=d.as
v=f*2
u=Math.min((w.a-v)/(e.c-e.a),(w.b-v)/(e.d-e.b))
if(!isFinite(u))u=d.gel().a.a[0]
if(g!=null&&u>g)u=g
w=e.gbq()
v=d.as
v.toString
return B.e7s(d,w,v,u)},
eQr(d,e,f,g){var w=d.as.fA(0,g),v=f.c,u=f.a,t=v-u,s=w.a,r=Math.min(t,s),q=f.d,p=f.b,o=q-p,n=w.b,m=Math.min(o,n)
switch(e.a){case 0:return new A.ac(u,p,u+t,p+m)
case 1:return new A.ac(u,p,u+r,p+o)
case 2:v-=r
return new A.ac(v,p,v+r,p+o)
case 3:v=q-m
return new A.ac(u,v,u+t,v+m)
case 4:return new A.ac(u,p,u+s,p+n)
case 5:v=f.gaZl().a-r/2
return new A.ac(v,p,v+s,p+n)
case 6:v-=r
return new A.ac(v,p,v+s,p+n)
case 7:v=f.gbq().b-m/2
return new A.ac(u,v,u+s,v+n)
case 8:return A.e5(f.gbq(),m,r)
case 9:v-=r
u=f.gbq().b-m/2
return new A.ac(v,u,v+s,u+n)
case 10:v=q-m
return new A.ac(u,v,u+s,v+n)
case 11:v=f.gbq().a-r/2
q-=m
return new A.ac(v,q,v+s,q+n)
case 12:v-=r
q-=m
return new A.ac(v,q,v+s,q+n)
case 13:return f}},
en4(d){var w=d.x
w=w==null?null:w.c
return w==null?0:w},
eQp(d,e,f,g){var w,v,u,t,s,r=e==null
if(r){d.a.toString
w=C.Sl}else w=e
v=d.x.a[f-1].d7(B.en4(d))
if(w===C.dwb){r=v.gbq()
u=d.as
u.toString
return B.e7s(d,r,u,g)}if(r)t=d.Y
else{d.a.toString
t=D.W}s=B.eEF(t,v)
return B.e7t(d,B.eQr(d,w,s,g),null,g)},
a39(d,e,f){var w=0,v=A.m(x.H)
var $async$a39=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:w=2
return A.b(B.aV8(d,e,null,f,null),$async$a39)
case 2:return A.k(null,v)}})
return A.l($async$a39,v)},
aV8(d,e,f,g,h){return B.eQo(d,e,f,g,h)},
eQo(a0,a1,a2,a3,a4){var w=0,v=A.m(x.y),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$aV8=A.i(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:e={}
e.a=null
q=null
p=new B.cC9(e,a0)
t=4
if(a1==null){u=!1
r=[1]
w=5
break}a0.eR=null
a0.amm();++a0.r
k=a0.f
k===$&&A.e()
k.sB(0,k.a);--a0.r
a0.cN=null
o=B.zS(a0,a1,a2,!0)
if(a3.a===0){a0.gel().cm(0,o)
u=!0
r=[1]
w=5
break}n=new A.JC(a0.gel().a,o)
j=n
e.a=new A.b_(k,j,A.N(j).i("b_<bp.T>"))
k.aj(0,p)
m=a0.ax
i=null
if(a4==null){j=a0.y
if(!(j==null)){h=a0.as
h.toString
h=j.aWZ(B.BQ(o,h,0).gbq())
i=h}}l=i
g=new B.cC7(e,a0,n,m,a4,l,a2)
q=g
a0.cN=g
k.z=D.dy
w=7
return A.b(k.iJ(1,D.dA,a3).gWW(),$async$aV8)
case 7:u=!0
r=[1]
w=5
break
r.push(6)
w=5
break
case 4:t=3
d=s.pop()
if(A.a3(d) instanceof A.SI){u=!1
r=[1]
w=5
break}else throw d
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
e=e.a
if(e!=null)e.a.T(0,p)
if(q!=null){e=a0.cN
k=q
k=e==null?k==null:e===k
e=k}else e=!1
if(e)a0.cN=null
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$aV8,v)},
eQq(d,e,f){var w,v,u,t,s,r=d.gel(),q=r.a,p=d.as
p.toString
w=B.BQ(q,p,f)
q=e.a
p=e.b
if(w.k(0,new A.q(q,p))&&w.k(0,new A.q(e.c,e.d)))return r.a
v=e.c
u=w.c
t=w.a
s=u-t
if(v-q<=s&&e.d-p<w.d-w.b){if(!(q<t))q=v<u?t:t+v-u
v=w.b
if(!(p<v)){p=e.d
u=w.d
p=p<u?v:v+p-u}return B.e7t(d,new A.ac(q,p,q+s,p+(w.d-v)).d7(f/r.a.a[0]),null,null)}return B.e7t(d,e,f,null)},
eQs(d,e,f,g){var w=B.eQq(d,e,g)
if(w===d.gel().a)return B.a39(d,w,f)
return B.a39(d,B.e7w(d,w,null),f)},
H7(d,e,f,g){return B.eQt(d,e,f,g)},
eQt(d,e,f,g){var w=0,v=A.m(x.H),u,t,s
var $async$H7=A.i(function(h,i){if(h===1)return A.j(i,v)
for(;;)switch(w){case 0:s={}
s.a=e
u=d.w.Q
u===$&&A.e()
t=u.length
s.b=null
if(g<1)s.b=1
else if(g!==1&&g>=t){s.b=t
if(e==null){d.a.toString
s.a=C.Hs}g=t}else s.b=g
d.R=g
u=new B.cCa(s,d,d.gel().a.a[0])
w=2
return A.b(B.aV8(d,u.$0(),s.a,f,u),$async$H7)
case 2:if(i)d.alT(s.b)
return A.k(null,v)}})
return A.l($async$H7,v)},
cCb(d,e,f,g){var w=0,v=A.m(x.H),u,t,s,r
var $async$cCb=A.i(function(h,i){if(h===1)return A.j(i,v)
for(;;)switch(w){case 0:r=new A.dT(new Float64Array(3))
r.ex(-e.a*g,-e.b*g,0)
u=A.bEC()
t=new Float64Array(3)
new A.dT(t).ex(g,g,g)
s=new A.d8(new Float64Array(16))
s.adA(r,u)
s.kk(t[0],t[1],t[2],1)
r=d.as
r.toString
d.ZR(r,g)
r=d.as
r.toString
w=2
return A.b(B.a39(d,d.afJ(s,r),f),$async$cCb)
case 2:return A.k(null,v)}})
return A.l($async$cCb,v)},
cCh(d,e,f,g){var w=d.as
w.toString
d.ZR(w,f)
w=d.as
w.toString
return B.a39(d,B.e7w(d,B.e7s(d,e,w,f),null),g)},
en3(d,e,f,g){var w=d.gel(),v=w.a,u=d.as
u.toString
u=B.e5R(v,u)
return B.cCh(d,u,d.aDJ(w.a.a[0],!1,!0),e)},
en2(d,e,f,g){var w=d.gel(),v=w.a,u=d.as
u.toString
u=B.e5R(v,u)
return B.cCh(d,u,d.aDJ(w.a.a[0],!1,!1),e)},
e7x(d){var w=d.c.gaA()
if(!(w instanceof A.ax))return null
return w},
e7v(d,e){var w,v,u
try{w=B.e7x(d)
if(w==null)return null
v=w.fs(e)
return v}catch(u){return null}},
cCc(d,e){var w,v,u
try{w=B.e7x(d)
if(w==null)return null
v=A.e_(w.bV(0,null),e)
return v}catch(u){return null}},
MR(d,e){var w,v,u,t=B.e7v(d,e)
if(t==null)return null
w=d.gel().a.a
v=1/w[0]
u=w[12]
w=w[13]
return new A.q((t.a+-u)*v,(t.b+-w)*v)},
e7u(d,e){var w=d.gel().a.a,v=w[0]
return new A.q(e.a*v+w[12],e.b*v+w[13])},
eUO(d,e,f,g){return B.f5r(d,e,f)},
en6(d){var w,v=d.gel().a,u=d.as
u.toString
w=B.BQ(v,u,0)
u=d.a.f
return B.eKl(w,(w.c-w.a)*u.y2,(w.d-w.b)*u.bG)},
aVb(d,e,f){var w,v=B.cCc(d,B.e7u(d,new A.q(e.a,e.b)))
if(v==null)return null
w=B.cCc(d,B.e7u(d,new A.q(e.c,e.d)))
if(w==null)return null
return A.wT(f.fs(v),f.fs(w))},
eQM(d,e,f){var w,v,u,t,s,r=d.ch
if(r)d.a.toString
if(!r)return
B.e7B(d,!0,!0)
r=d.gel()
w=r.a
v=d.as
v.toString
u=B.BQ(w,v,0)
t=d.dF
if(t==null||d.fR!==r.a.a[0]){d.dF=u.gbq()
d.fR=r.a.a[0]}else if(u.gbq().an(0,t).gdw()*r.a.a[0]>=8){d.mN=u.gbq().an(0,t)
d.dF=u.gbq()}w=d.a.f
v=B.en6(d)
r=r.a.a[0]
s=d.c
s.toString
s=A.ad(s,null,x.w).w
d.a.toString
B.en7(d,e,d.id,v,!0,D.r8,w.xr,r*s.b,u)},
eQS(d){return new B.cCS(d)},
cCQ(d){return new B.cCR(d)},
e7B(d,e,f){var w,v,u,t,s,r,q,p,o,n=null
if(d.R8==null)return
if(f){d.a.toString
w=d.ch&&d.y!=null&&d.as!=null}else w=!1
if(w){w=d.y
w.toString
v=d.gel().a
u=d.as
u.toString
t=w.Ly(B.BQ(v,u,0))}else t=D.d4
w=d.x1
s=w==null?n:w.a.a
w=d.x2
r=w==null?n:w.a.a
q=s!=null&&r!=null?Math.min(s,r):n
p=s!=null&&r!=null?Math.max(s,r):n
o=d.RG
w=o==null
v=!1
if((w?n:o.a)==q)if((w?n:o.b)==p){v=A.fD(w?n:o.c,t)
w=v}else w=v
else w=v
if(w)return
d.RG=new A.aXA(q,p,t)
w=A.as(x.S)
for(v=J.ag(t);v.t();)w.E(0,v.gC(v)+1)
if(q!=null)w.E(0,q)
if(p!=null)w.E(0,p)
v=d.R8
if(v!=null)v.chH(w)},
en7(d7,d8,d9,e0,e1,e2,e3,e4,e5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6=null
if(!B.a3a(d7,d9))return
d9.a=!1
w=x.t
v=A.a([],w)
u=A.a([],x.jm)
t=A.a([],w)
s=A.a([],w)
d7.a.toString
r=C.tY.kf()
r.b=D.az
d7.a.toString
if(e0==null)e0=e5
w=d9===d7.id
q=w?A.K(x.S,x.fL):d6
p=x.S
o=J.bI(d7.y.Ly(e5),new B.cCy(),p).di(0)
d9.b=o
n=o.c1(0,0,new B.cCz(d7,e5))
for(o=d9.b,o=A.cd(o,o.r,A.N(o).c),m=d9.r,l=o.$ti.c;o.t();){k=o.d
j=m.h(0,k==null?l.a(k):k)
if((j==null?d6:j.a)===C.Ht)j.b.V(0)}o=d9.w
m=A.N(o).i("bz<1>")
m=A.I(new A.bz(o,m),m.i("L.E"))
l=m.length
i=0
for(;i<m.length;m.length===l||(0,A.J)(m),++i){h=m[i]
if(!d9.b.k(0,h)){k=o.I(0,h)
if(k!=null){k.a.V(0)
k.b.V(0)}}}g=d7.y.Ly(e0)
if(w){d7.a.toString
w=d7.gHo()
o=A.a([],x.G)
for(m=J.ag(g);m.t();){l=m.gC(m)
k=d7.w.Q
k===$&&A.e()
o.push(k[l])}o=w.gajp()
w.a.a.toString
o.cgB(C.cBp)
f=w.e
if(f!=null)o=o.b.h(0,f.gc5())!==f
else o=!1
if(o){w.d=w.e=null
w.c=D.a3}}w=J.d3(g)
e=w.e1(g,new B.cCA(),p).di(0)
d=new B.cCx(e5,new B.cCJ(e5),new B.cCI(e5,d7))
o=d9.c
m=A.N(o)
l=m.i("by<1,2>")
a0=A.I(new A.by(o,l),l.i("L.E"))
D.c.bh(a0,new B.cCB(d,d7))
for(l=a0.length,i=0;i<a0.length;a0.length===l||(0,A.J)(a0),++i){a1=a0[i]
k=a1.b.c
if(k!=null){a2=a1.a
a3=d9.b.k(0,a2)
k.acx(e.k(0,a2),a3)}}l=d9.e
k=A.N(l)
a2=k.i("by<1,2>")
a2=A.I(new A.by(l,a2),a2.i("L.E"))
a3=a2.length
i=0
for(;i<a2.length;a2.length===a3||(0,A.J)(a2),++i){a1=a2[i]
a4=d9.b.k(0,a1.a)
a5=a1.b.c
if(a5!=null)a5.acx(a4,a4)}for(a2=A.cw(d9.garP(),p),a3=d9.x,a2.v(0,new A.bz(a3,A.N(a3).i("bz<1>"))),a3=d9.y,a2.v(0,new A.bz(a3,A.N(a3).i("bz<1>"))),a2=A.cd(a2,a2.r,A.N(a2).c),a3=a2.$ti.c;a2.t();){a5=a2.d
if(a5==null)a5=a3.a(a5)
if(!e.k(0,a5)){d9.Ur(a5)
d9.a7t(a5)}}p=A.cw(new A.bz(o,m.i("bz<1>")),p)
p.v(0,new A.bz(l,k.i("bz<1>")))
D.c.v(v,new A.V(p,new B.cCC(e),A.N(p).i("V<1>")))
d7.a.toString
for(w=w.gU(g),p=q!=null,m=r!==null,k=d8.c,a2=x.bE,a6=d6,a7=a6;w.t();){a3=w.gC(w)
a8=d7.x.a[a3]
a5=d7.w.Q
a5===$&&A.e()
a9=a5[a3]
if(a7==null)a7=a9.gc5()
a6=a9.gc5()
if(!a9.gj7())t.push(a9.gc5())
b0=o.h(0,a9.gc5())
b1=l.h(0,a9.gc5())
b2=d7.a.f.RG
if(b2==null)b2=new B.cCD(d7)
a3=d7.c
a3.toString
a5=d7.d
a5.toString
b3=b2.$4(a3,a9,a5,d7.bm.f)
b4=B.e7y(d7,b3,a9.gdj(a9),a9.gbf(a9),a9.gdj(a9)*a9.gbf(a9)*d9.b.a)
if(m){d7.a.toString
d8.cJ(new A.ac(a8.a+2-2,a8.b+2-2,a8.c+2+2,a8.d+2+2),r)}d7.a.toString
a3=b0==null
if(a3)s.push(a9.gc5())
a5=!a3
if(a5){b5=b0.a
$.ar()
b6=new A.cG(D.aG,D.az,D.aP,D.aS,D.aK)
b6.z=e2
d8.rh(b5,new A.ac(0,0,b5.c,b5.d),a8,b6)}else{$.ar()
b5=new A.cG(D.aG,D.az,D.aP,D.aS,D.aK)
b5.r=A.dA(d7.gaki()).gB(0)
d8.cJ(a8,b5)}b7=a9.gdj(a9)>0&&a9.gbf(a9)>0?e4*Math.max((a8.c-a8.a)/a9.gdj(a9),(a8.d-a8.b)/a9.gbf(a9)):0
b8=a3?d6:b0.b
if(b8==null)b8=0
b9=(b8>b4||b8>=b7)&&b8<=B.e7y(d7,b3,a9.gdj(a9),a9.gbf(a9),a9.gdj(a9)*a9.gbf(a9))?b8:b4
if(!a9.gj7())d7.a.toString
c0=!1
a3=!a5||b0.e||b0.b!==b9
c0=a3
if(c0)u.push(new A.aXF(a9,a8,b4))
a3=b7>b9
c1=a3?B.eQO(d7,d9,a9,e4,e5,n):d6
if(b7>b9&&b1!=null){a3=b1.f
c2=a3.a
J.bC(k.save())
k.clipRect(A.hx(a8),$.lJ()[1],!0)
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
c8=new A.ac(b5+(a3.a-b6)*c3/c4,c5+(a3.b-c6)*c7/c8,b5+(a3.c-b6)*c3/c4,c5+(a3.d-c6)*c7/c8)
a3=c8}b5=new A.cG(D.aG,D.az,D.aP,D.aS,D.aK)
b5.z=e2
d8.rh(a5,new A.ac(0,0,a5.c,a5.d),a3,b5)
k.restore()}if(p&&d9.b.k(0,a9.gc5())){a3=a9.gc5()
q.n(0,a3,B.eQJ(d7,!0,c0,a9,b1,c1,b0,c0?b4:b9,a8))}h=a9.gc5()
d7.a.toString
c9=B.amt(d7,h,!0,new B.cCE(d9,h,d7))
if(c9!=null){d0=d7.bFR(a9.gc5())
if(d0!=null){a3=d7.c
a3.toString
a5=A.aw(a3).X.b
if(a5==null){a3=a3.a0(a2)
a3=(a3==null?D.ny:a3).x
d1=a3}else d1=a5
if(d1==null)d1=D.CB
for(a3=new A.oE(d0.aTU().a()),a5=a8.a,b5=a8.c-a5,b6=a8.b,c3=a8.d-b6;a3.t();){c4=a3.b
c5=c4.a
c6=c5.b
c7=c4.b
c7=B.Zn(B.Zo(c5.a.c,c6+c4.c,c6+c7),a9,new A.ak(b5,c3))
c6=new A.cG(D.aG,D.az,D.aP,D.aS,D.aK)
c6.r=d1.gB(0)
d8.cJ(new A.ac(c7.a+a5,c7.b+b6,c7.c+a5,c7.d+b6),c6)}}}d7.gHo().a.a.toString
a3=d7.a.f.aG
if(a3!=null)for(i=0;i<1;++i)a3[i].$3(d8,a8,a9)}D.c.bh(u,new B.cCF(d))
if(D.c.aN(u,new B.cCG(d9))){w=d9.garP()
w=A.I(w,A.N(w).c)
o=w.length
i=0
for(;i<w.length;w.length===o||(0,A.J)(w),++i){h=w[i]
if(!d9.b.k(0,h))d9.aRO(h,!1)}}for(w=u.length,d2=!1,i=0;i<u.length;u.length===w||(0,A.J)(u),++i){d3=u[i]
d2=B.eQN(d7,d9,d3.a,d3.c,d2)||d2}if(v.length!==0){d4=d7.ax
if(d4!=null&&d4>0){w=d7.w.Q
w===$&&A.e()
d5=w[d4-1]
d9.cfM(v,e3,d5,new B.cCH(d7,d5))}}d7.a.toString
if(p){d7.eL=new B.cBg(d7.cy,e5,q)
w=d7.d
if(w!=null)w.gDU().f4(0)}},
eQJ(d,e,f,g,h,i,j,k,l){var w,v=null
if(!g.gj7())return new B.Ub(l,C.fxk,v,0,D.cC)
if(i!=null){w=i.a?h:v
return new B.Ub(l,C.fxm,w,i.c,i.b)}if(g.gdj(g)*k<1||g.gbf(g)*k<1)return new B.Ub(l,C.fxj,v,0,D.cC)
return new B.Ub(l,C.fxl,f?v:j,k,D.cC)},
eQK(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=a3.w
if(a3.c==null||a2==null)return C.So
w=a3.a
if(!w.c.b.u(0,a3.it))return C.t2
v=a3.x
u=a3.y
if(!a3.ch||v==null||u==null||a3.as==null)return C.t2
w=a3.gel().a
t=a3.as
t.toString
s=B.BQ(w,t,0)
r=u.Ly(s)
w=J.S(r)
if(w.gae(r))return C.dwp
q=a3.eL
if(q==null||q.a!==a3.cy||!q.b.u(0,s)||q.c.a!==w.gD(r))return C.t2
p=a3.id
A:for(w=w.gU(r),t=q.c,o=v.a,n=p.y,m=p.e,l=p.x,k=p.c,j=a3.CW.d,i=!1;w.t();){h=w.gC(w)
g=h+1
f=t.h(0,g)
if(f==null||!f.a.u(0,o[h]))return C.t2
e=!0
switch(f.b.a){case 0:continue A
case 1:d=a2.Q
d===$&&A.e()
if(!d[h].gj7()&&j.W(0,g)){i=e
continue A}return C.t2
case 2:a0=f.c
if(a0!=null&&k.h(0,g)===a0&&!a0.e)continue A
h=l.h(0,g)
h=h==null?null:h.c
if(h===f.d){i=e
continue A}return C.t2
case 3:a0=f.c
if(a0!=null&&m.h(0,g)===a0&&!a0.e)continue A
a1=n.h(0,g)
if(a1!=null){h=a1.c
h=h.b.u(0,f.e)&&h.c===f.d}else h=!1
if(h){i=e
continue A}return C.t2}}return i?C.dwq:C.dwr},
eQU(d){d.a.toString
return!1},
eQP(d,e){var w=A.aw(e).X.b
if(w==null){w=e.a0(x.bE)
w=(w==null?D.ny:w).x}return w==null?D.CB:w},
amt(d,e,f,g){var w,v=null,u=d.w,t=!0
if(u!=null){d.a.toString
t=u.Q
t===$&&A.e()
t=e>t.length}if(t)return v
t=u.Q
t===$&&A.e()
if(!t[e-1].gj7())return v
t=d.p4
w=t==null?v:t.fZ(0,e)
if(w!=null)return w
B.aVc(d,e,!1,g==null&&f?B.eQR(d):g)
return v},
aVc(d,e,f,g){var w,v,u,t=d.w,s=d.p4,r=new B.cCw(d,t,f,d.db),q=!0
if(t!=null)if(s!=null)if(r.$0()){q=t.Q
q===$&&A.e()
q=e>q.length}if(q)return A.dC(null,x.Q)
q=t.Q
q===$&&A.e()
if(!q[e-1].gj7())return A.dC(null,x.Q)
w=s.fZ(0,e)
if(w!=null)return A.dC(w,x.Q)
q=d.rx
v=q.h(0,e)
if(v!=null&&!f)return v
u=A.el()
u.sfb(B.aJD(d,new B.cCu(r,e,t,s,g,d),x.Q).fz(new B.cCv(d,e,u)))
r=u.bp()
q.n(0,e,r)
return r},
eQL(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
if(d.aw!==C.K7&&B.aVf(d))return!1
if(d.w==null||d.x==null)return!1
for(w=d.y.aoB(e),v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){t=w[u]
s=d.x.a[t]
if(!s.k(0,e))continue
r=d.w.Q
r===$&&A.e()
q=r[t]
p=B.amt(d,q.gc5(),!1,null)
if(p==null)continue
for(r=p.d,o=r.$ti,r=new A.b9(r,r.gD(0),o.i("b9<b7.E>")),n=s.a,m=s.c-n,l=s.b,k=s.d-l,o=o.i("b7.E");r.t();){j=r.d
j=B.Zn((j==null?o.a(j):j).d,q,new A.ak(m,k))
if(new A.ac(j.a+n-3,j.b+l-3,j.c+n+3,j.d+l+3).k(0,e))return!0}}return!1},
eQQ(d){return new B.cCO(d)},
kb(d,e){var w
if(e)d.z=!0
d.p1.E(0,d.gel().a)
w=d.d
if(w!=null)w.gDU().f4(0)},
eQR(d){return new B.cCP(d)},
en5(d,e){var w=Math.max(0,Math.max(e.a-d.c,d.a-e.c)),v=Math.max(0,Math.max(e.b-d.d,d.b-e.d))
return w*w+v*v},
e7y(d,e,f,g,h){var w
if(d.a.f.y1==null)return e
if(!isFinite(e)||e<=0||!isFinite(f)||!isFinite(g)||f<=0||g<=0)return 0
w=Math.max(1,D.m.ai(Math.min(d.gkM().a,d.a.f.xr),12))
return Math.max(1/Math.min(f,g),Math.min(e,Math.sqrt(w/Math.max(f*g,h))))},
en8(d,e,f,g,h,i){var w,v
if(!B.a3a(d,e)){g.m()
return!1}w=g.a
v=h.c1k(0,!0,e.b.k(0,f),new B.cCN(d,i,e,f,g),w.c*w.d*8)
if(v==null){e.a=!0
g.m()
return!1}g.c=v
return!0},
eQN(d,e,f,g,h){var w,v,u,t
if(!B.a3a(d,e))return!1
w=f.gdj(f)*g
v=f.gbf(f)*g
if(w<1||v<1)return!1
if(!B.e7z(d,e.x,f.gc5(),g))return!1
if(!e.c.W(0,f.gc5()))u=!h||e.b.k(0,f.gc5())
else u=!1
if(u){B.aVa(d,e,f,w,v,g)
return!1}u=e.d
t=u.h(0,f.gc5())
if(t!=null)t.V(0)
t=d.c==null
if(!t)d.a.toString
if(t)return!1
u.n(0,f.gc5(),A.cD(d.a.f.cF.e,new B.cCK(d,e,f,w,v,g)))
return!0},
aVa(d,e,f,g,h,i){return B.eQH(d,e,f,g,h,i)},
eQH(d,e,f,g,a0,a1){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j,i,h
var $async$aVa=A.i(function(a2,a3){if(a2===1){s.push(a3)
w=t}for(;;)switch(w){case 0:h={}
h.a=g
h.b=a0
h.c=a1
if(!B.a3a(d,e)){w=1
break}if(!B.e7z(d,e.x,f.gc5(),a1)){w=1
break}q=a1
l=e.c.h(0,f.gc5())
if(l!=null&&!l.e&&l.b===a1){w=1
break}p=f.a7W()
o=e.b.k(0,f.gc5())?C.Sm:C.Ht
if(!e.c01(f.gc5(),p,o)){w=1
break}e.bZD(f.gc5(),p)
n=null
m=0
t=3
w=6
return A.b(A.e52(new B.cCq(h,d,p,n,f,e,o,q,m),x.H),$async$aVa)
case 6:r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
h=f.gc5()
e.r.I(0,h)
k=e.f
j=k.h(0,h)
i=j==null
if(!i)J.li(j,p)
i=i?null:J.bG(j)
if(i===!0)k.I(0,h)
if(d.c!=null&&p.a)B.kb(d,!1)
if(d.c!=null&&e===d.id){h=d.d
if(h!=null)h.gDU().f4(0)}w=r.pop()
break
case 5:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$aVa,v)},
eQO(d,a0,a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e={}
e.a=a2
if(!B.a3a(d,a0))return f
w=d.x.a[a1.gc5()-1]
v=w.h5(a3)
u=v.c-v.a
t=v.d-v.b
a2=B.e7y(d,a2,u,t,a4)
e.a=a2
if(u<1||t<1)return f
s=B.ety(w,v,a2,0)
r=s==null
if(!r)q=s.f<1||s.r<1
else q=!1
if(q)return f
p=Math.min(d.gkM().a,d.a.f.xr)
o=a4>0?u*t/a4:0
u=r?f:s.f*s.r
if(u==null)u=0
n=Math.max(u,D.k.dr(p/12*o))
u=new B.cCM(e,n,w,v)
m=a0.e.h(0,a1.gc5())
if(m!=null&&!m.e&&u.$1(m.f)){a0.aRN(a1.gc5())
return new A.a3p(!0,m.f.b,e.a)}t=a0.w
l=t.h(0,a1.gc5())
if(l!=null&&!l.b.a&&u.$1(l.c))return new A.a3p(!1,l.c.b,e.a)
r=a0.y
q=r.h(0,a1.gc5())
k=q==null?f:q.c
j=k!=null&&u.$1(k)?k:B.ety(w,v,e.a,Math.min(n,D.m.ai(d.gkM().cgj(),12)))
if(j==null)return f
i=new A.a3p(!1,j.b,e.a)
if(!B.e7z(d,r,a1.gc5(),j))return i
e=t.h(0,a1.gc5())
if(e!=null){e.a.V(0)
e.b.V(0)}h=a1.a7W()
g=A.el()
g.sfb(new B.aV6(A.cD(d.a.f.cF.f,new B.cCL(a0,a1,g,d,h,j)),h,j))
t.n(0,a1.gc5(),g.bp())
return i},
cCr(d,e,f,g,h){return B.eQI(d,e,f,g,h)},
eQI(a3,a4,a5,a6,a7){var w=0,v=A.m(x.eG),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$cCr=A.i(function(a8,a9){if(a8===1){s.push(a9)
w=t}for(;;)switch(w){case 0:a1=new B.cCs(a3,a4,a7,a5,a6)
if(!a1.$0()){u=null
w=1
break}q=new B.cCt(a3,a7,a4,a5,a6)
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
f=a3.gkM()
d=a4.b.k(0,a5.gc5())&&a3.gkM().e<=a3.gkM().f
h=f.chz(l*k*12,d)
if(h==null){a4.a=!0
u=null
w=1
break}t=4
f=a3.gaki()
a3.a.toString
w=7
return A.b(B.Zj(a5,C.vV,f,a7,null,j,o,p,k,C.Sm,l,n,m),$async$cCr)
case 7:i=a9
if(i==null||!a1.$0()){if(i==null&&!a7.a)q.$0()
u=null
r=[1]
w=5
break}g=new B.MP(a6,i,e,A.n(a5.gdj(a5))+"x"+A.n(a5.gbf(a5))+"/"+a5.gml().a)
i=null
if(!a1.$0()){g.m()
u=null
r=[1]
w=5
break}if(!B.en8(a3,a4,a5.gc5(),g,h,!0)){u=null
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
if(f!=null)f.m()
h.m()
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$cCr,v)},
e7z(d,e,f,g){var w,v=e.h(0,f)
if(v==null)return!0
if(J.D(v.c,g))return v.a<3&&!v.gaqr()
w=e.I(0,f)
if(w!=null)w.m()
return!0},
e7A(d,e,f,g,h){var w=e.h(0,f),v=w==null
if(v||!J.D(w.c,g)){if(!v)w.m()
w=new B.rO(g,h.i("rO<0>"))
e.n(0,f,w)}w.cfi(B.eQT(d))},
eQT(d){return new B.cCT(d)},
enh(d,e,f){d.bl=e
d.b8=f
B.kb(d,!1)},
eR_(d,e){if(d.bR&&d.bo!==D.h_)return
d.aw=C.K7
d.aG=!1
d.bl=null
d.x1=B.a3b(d,B.MR(d,e.a))
d.x2=null
B.MS(d,!0)
d.a3N()},
eR7(d){return new B.cE6(d)},
eR8(d){return new B.cE7(d)},
eR6(d){return new B.cE5(d)},
enf(d,e){var w
if(d.aw!==C.K7)return
w=B.a3b(d,e)
if(w!=null){d.x2=w
B.MS(d,!0)}},
MS(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null
d.gWj()
w=d.x1
v=d.x2
if(w==null||v==null)d.ac=d.af=null
else{u=w.a
t=u.a
s=v.a.a
if(t===s){s=d.w.Q
s===$&&A.e();--t
r=s[t]
q=d.x.a[t]
t=w.b
s=v.b
p=u.Gb(t,s)
o=u.c
n=B.bBQ(o[p.b],r,q)
m=p.gaUr()
m=m==null?i:m.f
d.ac=new B.nF(n,m==null?C.mP:m,C.vW,u,t)
t=B.bBQ(o[p.c-1],r,q)
o=p.gaWr()
o=o==null?i:o.f
d.af=new B.nF(t,o==null?C.mP:o,C.Sn,u,s)}else{u=t<s
l=u?w:v
k=u?v:w
u=l.a
t=l.b
s=u.c
o=s.length
s=s[t]
n=d.w.Q
n===$&&A.e()
m=u.a-1
m=B.bBQ(s,n[m],d.x.a[m])
o=new B.qb(u,t,o).gaUr()
s=o==null?i:o.f
d.ac=new B.nF(m,s==null?C.mP:s,C.vW,u,t)
u=k.a
t=k.b
s=u.c[t]
o=d.w.Q
o===$&&A.e()
n=u.a-1
n=B.bBQ(s,o[n],d.x.a[n])
o=new B.qb(u,0,t+1).gaWr()
s=o==null?i:o.f
d.af=new B.nF(n,s==null?C.mP:s,C.Sn,u,t)}}j=d.xr
if(j!=null)u=!j.a.u(0,d.x1)||!j.b.u(0,d.x2)
else u=!1
if(u)d.xr=null
if(e){d.aID()
B.kb(d,!1)}},
a3b(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
if(e==null)return null
for(w=d.y.aoB(e),v=w.length,u=e.a,t=e.b,s=d.p2,r=0;r<w.length;w.length===v||(0,A.J)(w),++r){q=w[r]
p=d.x.a[q]
if(!p.k(0,e))continue
o=d.w.Q
o===$&&A.e()
n=o[q]
m=B.amt(d,q+1,!0,new B.cDD(d))
if(m==null)continue
o=p.a
l=p.b
k=B.bzM(new A.q(u+-o,t+-l),n,new A.ak(p.c-o,p.d-l))
j=s.aUH(m).aX_(m.c,k,8)
if(j!=null)return new B.JZ(m,j)}return null},
aVf(d){var w
d.a.toString
w=d.bo
return w===D.dm},
a3a(d,e){var w=!1
if(d.c!=null){d.a.toString
w=e===d.id||d.uj}return w},
amv(d,e){var w,v,u,t
if(d.uj===e)return
d.uj=e
if(e)return
w=d.k1
w.Uq()
w.aok()
w.b.a9(0)
d.mc=d.mO=null
v=w.c
v=A.I(new A.bs(v,A.N(v).i("bs<2>")),x.m)
w=w.e
D.c.v(v,new A.bs(w,A.N(w).i("bs<2>")))
w=v.length
u=0
for(;u<v.length;v.length===w||(0,A.J)(v),++u){t=v[u].c
if(t!=null)t.acx(!1,!1)}},
eR0(c2,c3,c4,c5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8=null,b9=new B.cDW(c2,c3),c0=new B.cDV(b9,c2,c3),c1=B.e7x(c2)
c2.a.toString
c2.gWj()
w=c1==null||c2.ac==null||c2.af==null
if(w){B.amv(c2,!1)
return c0.$0()}v=B.aVb(c2,c2.ac.a,c1)
u=B.aVb(c2,c2.af.a,c1)
if(v==null||u==null){B.amv(c2,!1)
return c0.$0()}t=b8
s=b8
r=b8
q=b8
p=b8
o=b8
n=b8
m=b8
if((B.aVf(c2)||c2.b3===D.dm)&&c2.aw!==C.K7){c2.a.toString
l=B.eR3(c2)
w=c2.ac
if(w!=null){if(c2.aw===C.hN)k=C.aoj
else k=c2.hP===C.hN?C.aoi:C.aoh
switch(w.b.a){case 0:case 3:s=c4.a-v.a
r=c4.b-v.b
break
case 1:t=v.c+0
r=c4.b-v.b
break
case 2:t=v.c+0
r=c4.b-v.b
break}n=l.$3(c3,w,k)}w=c2.af
if(w!=null){if(c2.aw===C.i4)k=C.aoj
else k=c2.hP===C.i4?C.aoi:C.aoh
c2.a.toString
switch(w.b.a){case 0:case 3:q=u.c+0
p=u.d+0
break
case 1:o=c4.a-u.a
p=u.d+0
break
case 2:o=c4.a-u.a
p=u.d+0
break}m=l.$3(c3,w,k)}}else c2.hY=c2.jL=null
w=c2.aw
switch(w.a){case 2:w=c2.x1
w.toString
j=c2.x2
j.toString
w=w.aug(0,j)?C.hN:C.i4
break
case 3:w=c2.x1
w.toString
j=c2.x2
j.toString
w=w.aug(0,j)?C.i4:C.hN
break
default:break}i=new B.cDX()
h=new B.cDY(c4)
g=new B.cDE(c4,h)
c2.a.toString
j=w===C.hN
f=!j
e=!f||w===C.i4
d=b8
if(e){if(j){e=c2.ac
e.toString
a0=e}else if(w===C.i4){e=c2.af
e.toString
a0=e}else{if(c2.av===C.hN){e=c2.ac
e.toString}else{e=c2.af
e.toString}a0=e}e=c2.b3
if(e===D.dm){e=B.eRa(c2)
a1=c2.d
a1.toString
a2=e.$3(a0,a1,C.C1)}else a2=!1
if(a2){a3=j?v:u
if(j){j=c2.hY
j.toString
a4=j}else{j=c2.jL
j.toString
a4=j}j=c2.mc
j=j==null?b8:new A.ak(j.c-j.a,j.d-j.b)
a5=g.$8$margin$marginOnBottom$marginOnTop(j,a3,a4,a0,c2.bO,10,80,20)
if(a5==null)a5=D.G
a6=c2.bO
j=c2.mc
j=j==null?b8:new A.ak(j.c-j.a,j.d-j.b)
if(j!=null){e=a6.a
a6=new A.q(e+(a5.a-(e-j.a/2)),a6.b)}j=B.eR5(c2)
a7=j.$3(a0,C.C1,a6)
a8=B.eQX(c2,c3,a7,C.C1)
l=B.eR4(c2)
d=l.$7(c3,a0,C.C1,a8,new A.ak(a7.c-a7.a,a7.d-a7.b),c2.bO,a5)
if(d!=null&&!i.$1(d)){j=c2.mO!=null?D.dp:D.Z
d=A.aw5(b8,new B.Mn(d,new B.cDF(c2,c3),new A.z("magnifier",x.O)),D.ac,j,C.fmg,a5.a,b8,a5.b,b8)
c2.mO=c2.mc}}else c2.mc=c2.mO=null}j=d!=null
B.amv(c2,j)
c2.a.toString
e=c2.b3
a1=c2.bl
a9=a1==null
b0=!a9
if(b0)b1=!0
else{b1=e===D.dm&&c2.ac!=null&&c2.af!=null&&c2.aw===C.l8
if(b1)c2.b8=C.aoe}e=!1
if(b1)if(c2.aw===C.l8){if(a9){e=c2.av
e=e===C.hN||e===C.i4||c2.aG}else e=!0
e=e&&c5}if(e){b2=b0?c2.aX8(c3,a1):b8
e=c2.aU
if(!e&&b2!=null)b3=b2
else{if(e){c2.aU=!1
e=c2.jL
b3=e==null?b8:new A.q(e.c,e.d)
if(b3==null){e=c2.hY
b3=e==null?b8:e.gbq()}}else b3=b8
if(b3==null)b3=c2.bO
e=c2.hY
if(e!=null&&c2.jL!=null){a1=c2.ac
switch(a1==null?b8:a1.b){case C.mP:if(e.d7(16).k(0,b3))b3=new A.q(v.a+0,v.d+8)
b4=v.jG(u)
if(b4.d-b4.b<60&&b4.c-b4.a<250){e=c2.jL
b3=new A.q(e.c,e.d)}e=c2.jL
if(e.d7(16).k(0,b3))b3=new A.q(e.c,e.d)
break
case C.Hu:case C.zQ:b5=b3.an(0,e.gbq()).gpU()
a1=c2.jL
b3=b5<b3.an(0,a1.gbq()).gpU()?new A.q(e.a+8,e.d+8):new A.q(a1.c+8,a1.b+8)
break}c2.bl=c2.cbF(c3,b3)}}b6=b9.$3(b3,b8,c2.b8)
if(b6!=null&&!i.$1(b6)){e=c2.av
a1=e===C.hN
if(a1)a0=c2.ac
else a0=e===C.i4?c2.af:b8
a3=a1?v:u
a4=a1?c2.hY:c2.jL
e=c2.A8
if(b2!=null)b7=h.$2(b2,e==null?b8:new A.ak(e.c-e.a,e.d-e.b))
else{e=e==null?b8:new A.ak(e.c-e.a,e.d-e.b)
e=g.$5(e,a3,a4,a0,c2.bO)
b7=e==null?D.G:e}b6=A.b8(b8,new B.Mn(b6,new B.cDG(c2,c3),new A.z("contextMenu",x.O)),b8,C.fmf,b7.a,b8,b7.b,b8)}else c2.A8=null}else b6=b8
if(!f||w===C.i4)c2.av=w
w=A.a([],x.p)
if(n!=null){f=c2.aw===C.hN?C.avo:C.avn
w.push(A.b8(r,A.kD(A.ca(b8,new B.Mn(n,new B.cDH(c2,c3),new A.z("anchorA",x.O)),D.E,!1,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,B.eng(c2),b8,new B.cDN(c2),new B.cDO(c2),new B.cDP(c2),b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,!1,D.at),f,b8,b8,new B.cDQ(c2),new B.cDR(c2),new B.cDS(c2),!0),b8,C.fmd,t,s,b8,b8))}if(m!=null){f=c2.aw===C.i4?C.avo:C.avn
w.push(A.b8(b8,A.kD(A.ca(b8,new B.Mn(m,new B.cDT(c2,c3),new A.z("anchorB",x.O)),D.E,!1,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,B.eng(c2),b8,new B.cDU(c2),new B.cDI(c2),new B.cDJ(c2),b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,!1,D.at),f,b8,b8,new B.cDK(c2),new B.cDL(c2),new B.cDM(c2),!0),b8,C.fme,q,o,p,b8))}if(j)w.push(d)
if(b6!=null)w.push(b6)
return w},
eRa(d){return new B.cE9(d)},
aVd(d,e,f,g){var w,v=null,u={},t=B.eQP(d,e)
u.a=u.b=null
switch(g.a){case 0:w=new A.W(t.j(0.7),!0)
break
case 2:w=new A.W(t.j(1),!1)
break
case 1:w=new A.W(t.j(1),!0)
break
default:w=v}u.b=w.a
u.a=w.b
return A.cB(v,v,v,new B.a27(new B.cDy(u,f),new B.cDz(),v),new A.ak(30,30))},
eQW(d,e,f,g){var w,v=null
switch(f.b.a){case 0:w=x.v
if(f.c===C.vW){w=new A.bi($.ar().r,D.a7,v,v,A.a([],w))
w.H(new A.c3(30,0))
w.H(new A.aY(30,30))
w.H(new A.aY(0,30))
w.H(new A.di())
return B.aVd(d,e,w,g)}else{w=new A.bi($.ar().r,D.a7,v,v,A.a([],w))
w.H(new A.c3(0,0))
w.H(new A.aY(30,0))
w.H(new A.aY(0,30))
w.H(new A.di())
return B.aVd(d,e,w,g)}case 1:case 2:w=x.v
if(f.c===C.vW){w=new A.bi($.ar().r,D.a7,v,v,A.a([],w))
w.H(new A.c3(0,30))
w.H(new A.aY(30,30))
w.H(new A.aY(0,0))
w.H(new A.di())
return B.aVd(d,e,w,g)}else{w=new A.bi($.ar().r,D.a7,v,v,A.a([],w))
w.H(new A.c3(0,0))
w.H(new A.aY(30,0))
w.H(new A.aY(30,30))
w.H(new A.di())
return B.aVd(d,e,w,g)}case 3:w=new A.bi($.ar().r,D.a7,v,v,A.a([],x.v))
w.H(new A.c3(0,0))
w.H(new A.aY(30,0))
w.H(new A.aY(30,30))
w.H(new A.aY(0,30))
w.H(new A.di())
return B.aVd(d,e,w,g)}},
eR3(d){return new B.cE1(d)},
eQZ(d,e,f,g){var w,v,u,t,s=e.d,r=s.c[e.e],q=d.w.Q
q===$&&A.e()
w=r.c-r.a
v=r.b-r.d
switch(q[s.a-1].gml().a&1){case 0:s=new A.W(w,v)
break
default:s=new A.W(v,w)
break}u=e.b
A:{if(C.mP===u||C.Hu===u||C.Hv===u){s=new A.aJ(s.b,2,0.2)
break A}if(C.zQ===u){s=new A.aJ(s.a,0.2,2)
break A}s=null}t=s.a
q=e.a
w=t*s.b
s=t*s.c
return new A.ac(q.a-w,q.b-s,q.c+w,q.d+s)},
eR5(d){return new B.cE4(d)},
eQX(d,e,f,g){return A.d9(new B.cDB(f,d))},
eR4(d){return new B.cE2(d)},
eQV(d,e,f){var w,v,u,t,s=null,r=x.lu,q=A.a([],r),p=f.f,o=p.w.z
p=(o==null?s:(o.a&16)!==0)!==!1&&p.x1!=null&&p.x2!=null
if(p)q.push(new A.j_(new B.cDw(f),D.D3,s,s))
p=f.f.aG
if(!p)q.push(new A.j_(new B.cDx(f),D.D4,s,s))
d.a.toString
if(q.length===0)return s
w=A.eJ(e,D.bR,x.aD)
r=A.a([],r)
for(p=q.length,v=0;v<q.length;q.length===p||(0,A.J)(q),++v){u=q[v]
if(u.d==null){o=u.b
o=B.eQY(d,o==null?u.gdL(0).b:o,w)
t=u.gdL(0)
r.push(new A.j_(u.a,s,t,o))}else r.push(u)}return new A.bK(D.aI,s,s,B.ev5(e,new A.VQ(r,new A.SD(f.b,f.c),s)),s)},
eR2(d){return new B.cE0(d)},
eQY(d,e,f){var w,v=null,u="Select all",t="Search Web"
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
aVe(d){var w=d.bW
if(w!=null)w.aR(0)
d.bG=null
d.aw=C.l8
d.a.toString
B.amv(d,!1)},
eng(d){return new B.cE3(d)},
e7C(d){var w=d.bG
if(w!=null&&d.c!=null&&d.w!=null&&d.x!=null)B.ene(d,B.MR(d,w))},
eR1(d,e){var w,v,u,t,s,r=D.k.K((e.a-d.L.a)/1e6,0,0.05)
d.L=e
w=d.bG
v=d.as
if(w==null||v==null)return
u=B.e7v(d,w)
if(u==null)return
t=new B.cE_()
s=new A.q(t.$2(u.a,v.a),t.$2(u.b,v.b)).aY(0,r)
if(!s.u(0,D.G))B.aV9(d,new B.cDZ(s,d))
B.e7C(d)},
eR9(d){return new B.cE8(d)},
ena(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=B.a3b(d,e)
if(l!=null)return l
w=d.y.aWZ(e)
v=d.x.a
if(w==null)return m
u=B.amt(d,w+1,!0,m)
if(u==null||u.c.length===0)return m
t=v[w]
s=t.a
r=t.b
q=e.an(0,new A.q(s,r))
p=d.w.Q
p===$&&A.e()
o=B.bzM(q,p[w],new A.ak(t.c-s,t.d-r))
n=d.p2.aUH(u).cbu(u.c,o)
return n==null?m:new B.JZ(u,n)},
enc(d,e,f){var w,v,u,t,s,r,q
if(d.bR&&d.bd==null)return
w=f.a
v=B.MR(d,w)
u=e===C.hN
t=u?d.ac:d.af
if(v==null||t==null)return
s=t.a
r=B.a3b(d,s.gbq())
if(r==null)return
q=d.bd
if(q!=null)q.V(0)
d.bd=null
d.bR=!1
B.aVe(d)
d.aw=e
d.aG=!1
d.bl=null
if(u){d.y2=new A.q(s.a,s.b).an(0,v)
d.x1=r}else{d.y2=new A.q(s.c,s.d).an(0,v)
d.x2=r}d.bG=w
d.L=D.Z
w=d.bW;(w==null?d.bW=d.mL(B.eR9(d)):w).ha(0)
B.MS(d,!0)
d.a3N()
d.a.toString},
ene(d,e){var w,v,u,t=null
if(e==null)return!1
w=d.aw
if(w===C.hN){w=d.y2
w.toString
v=B.ena(d,e.ak(0,w))
if(v==null)return!1
w=d.x1
w=w==null?t:w.a
if(J.D(w,v.a)){w=d.x1
w=w==null?t:w.b
w=w===v.b}else w=!1
if(w)return!0
d.x1=v}else if(w===C.i4){w=d.y2
w.toString
u=B.ena(d,e.ak(0,w))
if(u==null)return!1
w=d.x2
w=w==null?t:w.a
if(J.D(w,u.a)){w=d.x2
w=w==null?t:w.b
w=w===u.b}else w=!1
if(w)return!0
d.x2=u}else return!1
B.MS(d,!0)
return!0},
end(d,e,f){if(d.bR)return
if(d.bG==null)return
d.bG=f.a
d.bl=null
B.e7C(d)
if((e===C.hN?d.ac:d.af)!=null)d.a.toString},
enb(d,e,f){if(d.bG==null)return
B.ene(d,B.MR(d,f.a))
B.aVe(d)
if((e===C.hN?d.ac:d.af)!=null)d.a.toString
d.aw=C.l8
d.aG=!1
B.MS(d,!0)},
cDC(d,e){B.aVe(d)
B.amv(d,!1)
d.bl=d.ac=d.af=d.x1=d.x2=null
d.aG=!1
B.MS(d,e)},
e5R(d,e){var w=d.a
return new A.q(e.a/2-w[12],e.b/2-w[13]).fA(0,w[0])},
BQ(d,e,f){var w=B.e5R(d,e),v=f*2,u=d.a[0]
return A.e5(w,(e.b-v)/u,(e.a-v)/u)},
eKl(d,e,f){return new A.ac(d.a-e,d.b-f,d.c+e,d.d+f)},
esL(d){var w,v
if(d==null)return
w=A.aB(d)
v=d.a
if(w===C.fc9){v.toString
B.kb(v,!1)}else{v.toString
B.kb(v,!0)}},
f2f(d,e){var w,v=d.a,u=v==null?null:v.cN
if(u!=null){w=v.x
w=w==null?null:w.a.length
w=w!==e.a.length}else w=!0
if(w)return!1
u.$1(e)
return!0},
EU:function EU(d,e){this.a=d
this.b=e},
aVh:function aVh(d,e,f){var _=this
_.a=d
_.b=e
_.c=!1
_.Y$=0
_.a4$=f
_.bc$=_.bm$=0},
cEb:function cEb(d){this.a=d},
BR:function BR(d){this.a=null
this.b=d
this.c=$},
bC0:function bC0(d){this.a=d},
cBH:function cBH(d,e,f,g,h,i,j,k,l){var _=this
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
cBK:function cBK(){},
cBL:function cBL(){},
cBM:function cBM(){},
cBN:function cBN(){},
cBI:function cBI(){},
cBO:function cBO(d){this.a=d},
cBU:function cBU(){},
cBT:function cBT(d,e,f){this.a=d
this.b=e
this.c=f},
cBJ:function cBJ(d){this.a=d},
cBP:function cBP(d){this.a=d},
cBS:function cBS(){},
cBQ:function cBQ(d){this.a=d},
cBR:function cBR(d){this.a=d},
rO:function rO(d,e){var _=this
_.c=d
_.a=0
_.b=null
_.$ti=e},
anV:function anV(){},
aV6:function aV6(d,e,f){this.a=d
this.b=e
this.c=f},
a4j:function a4j(d,e){this.a=d
this.b=e},
Ub:function Ub(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cBg:function cBg(d,e,f){this.a=d
this.b=e
this.c=f},
qE:function qE(d,e,f){var _=this
_.a=d
_.b=e
_.c=null
_.d=f
_.e=!1},
MP:function MP(d,e,f,g){var _=this
_.f=d
_.a=e
_.b=f
_.c=null
_.d=g
_.e=!1},
ccb:function ccb(d,e){var _=this
_.a=!1
_.b=null
_.c=d
_.d=e},
cCl:function cCl(d){this.a=d},
cCo:function cCo(d){this.a=d},
cCj:function cCj(d){this.a=d},
cCk:function cCk(d){this.a=d},
cCm:function cCm(d){this.a=d},
cCd:function cCd(d){this.a=d},
cCe:function cCe(d){this.a=d},
cCf:function cCf(d){this.a=d},
cCg:function cCg(d){this.a=d},
cCi:function cCi(d){this.a=d},
cCp:function cCp(d){this.a=d},
cCn:function cCn(d){this.a=d},
cC9:function cC9(d,e){this.a=d
this.b=e},
cC7:function cC7(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
cC8:function cC8(d,e){this.a=d
this.b=e},
cCa:function cCa(d,e,f){this.a=d
this.b=e
this.c=f},
bBq:function bBq(d,e){this.a=d
this.c=e},
cBG:function cBG(d){this.a=d},
aV4:function aV4(d,e,f){this.f=d
this.b=e
this.a=f},
a27:function a27(d,e,f){this.b=d
this.c=e
this.a=f},
c5T:function c5T(d,e){var _=this
_.a=d
_.b=$
_.c=e
_.e=_.d=null},
c5U:function c5U(d){this.a=d},
cCS:function cCS(d){this.a=d},
cCR:function cCR(d){this.a=d},
cCy:function cCy(){},
cCz:function cCz(d,e){this.a=d
this.b=e},
cCA:function cCA(){},
cCI:function cCI(d,e){this.a=d
this.b=e},
cCJ:function cCJ(d){this.a=d},
cCx:function cCx(d,e,f){this.a=d
this.b=e
this.c=f},
cCB:function cCB(d,e){this.a=d
this.b=e},
cCC:function cCC(d){this.a=d},
cCD:function cCD(d){this.a=d},
cCE:function cCE(d,e,f){this.a=d
this.b=e
this.c=f},
cCF:function cCF(d){this.a=d},
cCG:function cCG(d){this.a=d},
cCH:function cCH(d,e){this.a=d
this.b=e},
cCw:function cCw(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cCu:function cCu(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cCv:function cCv(d,e,f){this.a=d
this.b=e
this.c=f},
cCO:function cCO(d){this.a=d},
cCP:function cCP(d){this.a=d},
cCN:function cCN(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cCK:function cCK(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cCq:function cCq(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
cCM:function cCM(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cCL:function cCL(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cCs:function cCs(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cCt:function cCt(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cCT:function cCT(d){this.a=d},
cE6:function cE6(d){this.a=d},
cE7:function cE7(d){this.a=d},
cE5:function cE5(d){this.a=d},
cDD:function cDD(d){this.a=d},
cDW:function cDW(d,e){this.a=d
this.b=e},
cDV:function cDV(d,e,f){this.a=d
this.b=e
this.c=f},
cDX:function cDX(){},
cDY:function cDY(d){this.a=d},
cDE:function cDE(d,e){this.a=d
this.b=e},
cDF:function cDF(d,e){this.a=d
this.b=e},
cDG:function cDG(d,e){this.a=d
this.b=e},
cDQ:function cDQ(d){this.a=d},
cDR:function cDR(d){this.a=d},
cDS:function cDS(d){this.a=d},
cDO:function cDO(d){this.a=d},
cDP:function cDP(d){this.a=d},
cDN:function cDN(d){this.a=d},
cDH:function cDH(d,e){this.a=d
this.b=e},
cDK:function cDK(d){this.a=d},
cDL:function cDL(d){this.a=d},
cDM:function cDM(d){this.a=d},
cDI:function cDI(d){this.a=d},
cDJ:function cDJ(d){this.a=d},
cDU:function cDU(d){this.a=d},
cDT:function cDT(d,e){this.a=d
this.b=e},
cE9:function cE9(d){this.a=d},
cDy:function cDy(d,e){this.a=d
this.b=e},
cDz:function cDz(){},
cE1:function cE1(d){this.a=d},
cE4:function cE4(d){this.a=d},
cDB:function cDB(d,e){this.a=d
this.b=e},
cDA:function cDA(d,e,f){this.a=d
this.b=e
this.c=f},
cE2:function cE2(d){this.a=d},
cE0:function cE0(d){this.a=d},
cDw:function cDw(d){this.a=d},
cDx:function cDx(d){this.a=d},
cE3:function cE3(d){this.a=d},
cE8:function cE8(d){this.a=d},
cE_:function cE_(){},
cDZ:function cDZ(d,e){this.a=d
this.b=e},
aVg:function aVg(d,e,f){var _=this
_.ax=d
_.ch=_.ay=!1
_.a=e
_.Y$=0
_.a4$=f
_.bc$=_.bm$=0},
cEa:function cEa(d){this.a=d},
a45:function a45(d,e){this.a=d
this.b=e},
a3L:function a3L(d,e){this.a=d
this.b=e},
JZ:function JZ(d,e){this.a=d
this.b=e},
nF:function nF(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aFa:function aFa(d,e){this.a=d
this.b=e},
Zk:function Zk(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.x=_.w=_.r=$},
bBB:function bBB(d){this.a=d},
bBC:function bBC(){},
aF5:function aF5(d,e){this.a=d
this.b=e},
Zp:function Zp(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.f=f
_.r=g
_.a=h},
amu:function amu(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0){var _=this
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
_.bW=_.bG=_.y2=null
_.L=n
_.af=_.ac=null
_.aw=o
_.av=p
_.aU=_.aG=!1
_.bl=_.b3=null
_.b8=q
_.bd=null
_.bR=!1
_.cF=null
_.d2=!1
_.cY=null
_.bO=r
_.bo=null
_.Y=s
_.bc=_.bm=_.a4=null
_.by=t
_.eG=_.eR=_.dg=_.eF=null
_.eS=!1
_.aD=_.X=_.h3=null
_.bi=0
_.b_=_.it=_.eL=_.cN=_.R=null
_.mN=u
_.mO=_.mc=_.jL=_.hY=_.fR=_.dF=null
_.uj=!1
_.A8=null
_.hP=v
_.pZ=$
_.a91=null
_.eD$=w
_.bX$=a0
_.c=_.a=null},
cD5:function cD5(){},
cD6:function cD6(){},
cD1:function cD1(d,e,f){this.a=d
this.b=e
this.c=f},
cCY:function cCY(d){this.a=d},
cCZ:function cCZ(d){this.a=d},
cD_:function cD_(d,e){this.a=d
this.b=e},
cD0:function cD0(){},
cD4:function cD4(d){this.a=d},
cD7:function cD7(d,e){this.a=d
this.b=e},
cD3:function cD3(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cDs:function cDs(d){this.a=d},
cDt:function cDt(d){this.a=d},
cDr:function cDr(d){this.a=d},
cDn:function cDn(d){this.a=d},
cDp:function cDp(d){this.a=d},
cDq:function cDq(d){this.a=d},
cDo:function cDo(d){this.a=d},
cDm:function cDm(d){this.a=d},
cDk:function cDk(d){this.a=d},
cDl:function cDl(d){this.a=d},
cDj:function cDj(d){this.a=d},
cDb:function cDb(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cDc:function cDc(d,e){this.a=d
this.b=e},
cDd:function cDd(d,e,f){this.a=d
this.b=e
this.c=f},
cDe:function cDe(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cDf:function cDf(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
cDa:function cDa(d){this.a=d},
cD9:function cD9(d){this.a=d},
cCV:function cCV(){},
cCW:function cCW(){},
cCX:function cCX(){},
cD8:function cD8(d){this.a=d},
cD2:function cD2(d){this.a=d},
cDg:function cDg(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cDh:function cDh(d,e){this.a=d
this.b=e},
cDi:function cDi(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cDu:function cDu(d){this.a=d},
cDv:function cDv(d){this.a=d},
at3:function at3(){},
bC1:function bC1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bC2:function bC2(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1){var _=this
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
_.bG=t
_.af=u
_.aw=v
_.aG=w
_.cF=a0
_.Y=a1},
acB:function acB(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.f=g},
QC:function QC(d,e){this.a=d
this.b=e},
QD:function QD(d,e){this.a=d
this.b=e},
BS:function BS(){},
rl:function rl(d,e){this.a=d
this.b=e},
acD:function acD(){},
Zq:function Zq(d,e){this.a=d
this.b=e},
aFb:function aFb(d,e,f){this.a=d
this.e=e
this.f=f},
bC3:function bC3(){},
aFc:function aFc(){},
cCU:function cCU(){this.a=null},
f8y(d,e){var w=d.b,v=e.b
if(w==null||v==null)return!1
return w.d!==v.d},
bC5:function bC5(){},
acE:function acE(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
acF:function acF(d,e){this.a=d
this.d=e},
bC4:function bC4(d,e,f,g,h){var _=this
_.a=null
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h},
bC7:function bC7(){},
aFd:function aFd(){},
bC6:function bC6(){},
bC9:function bC9(){},
bQR:function bQR(){this.a=""},
eJ2(d){var w,v,u,t=new Uint16Array(511)
for(w=0;w<511;++w){v=w/510
u=d.$1(v)
if(!isFinite(u)||u<0||u>1)throw A.y(A.hJ(u,"transform("+A.n(v)+")","Expected a finite lightness from 0 to 1"))
t[w]=D.k.a6(u*510)}return new B.acs(D.H4.c_J(t))},
acs:function acs(d){this.a=d
this.b=$},
bBe:function bBe(){},
bBf:function bBf(d,e,f){this.a=d
this.b=e
this.c=f},
eJ3(d){return D.c.eT(C.cp_,new B.bBg(d.toLowerCase()),new B.bBh())},
aEZ:function aEZ(d,e,f){this.a=d
this.b=e
this.c=f},
qa:function qa(d,e,f){this.c=d
this.a=e
this.b=f},
bBg:function bBg(d){this.a=d},
bBh:function bBh(){},
bBl(d,e){var w=0,v=A.m(x.H),u
var $async$bBl=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:w=3
return A.b(d.a4t(e,!0),$async$bBl)
case 3:w=1
break
case 1:return A.k(u,v)}})
return A.l($async$bBl,v)},
tw:function tw(){},
Qy:function Qy(){},
wK:function wK(d,e){this.a=d
this.b=e},
aF_:function aF_(d){this.b=d},
aF2:function aF2(){},
aF7:function aF7(){},
aF3:function aF3(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
on:function on(d,e,f){this.c=d
this.a=e
this.b=f},
Qz:function Qz(){},
yG:function yG(d,e,f){this.a=d
this.b=e
this.c=f},
e5S(d,e){var w=0,v=A.m(x.a),u
var $async$e5S=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:u=B.bBY(d,d.gc5())
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$e5S,v)},
eJ5(d){var w=d.ga8p(d).y,v=w.$ti.i("e9<1>"),u=v.i("pD<cc.T>")
return new A.eA(new B.bBr(d),new A.pD(new B.bBs(d),new A.e9(w,v),u),u.i("eA<cc.T,yH>"))},
aF4(d,e){var w=0,v=A.m(x.jK),u,t=2,s=[],r=[],q,p,o,n,m,l
var $async$aF4=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=d.ga8p(d).Q
l===$&&A.e()
n=l[d.gc5()-1]
if(n.gj7()){u=n
w=1
break}q=new A.bJ(new A.b1($.bc,x.oj),x.ck)
l=new B.bBw(q)
m=new B.bBx(q)
p=B.eJ5(d).hk(new B.bBt(l),new B.bBu(l),m)
o=null
if(e!=null)e.d3(new B.bBv(l),m,x.H)
t=3
w=6
return A.b(q.a,$async$aF4)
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
if(l!=null)J.a5y(l)
w=7
return A.b(J.a5y(p),$async$aF4)
case 7:w=r.pop()
break
case 5:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$aF4,v)},
eJ9(d,e){if(e===d.gc5())return d
return B.eJ8(d,e)},
h3:function h3(){},
bBD:function bBD(){},
bBs:function bBs(d){this.a=d},
bBr:function bBr(d){this.a=d},
bBw:function bBw(d){this.a=d},
bBx:function bBx(d){this.a=d},
bBt:function bBt(d){this.a=d},
bBu:function bBu(d){this.a=d},
bBv:function bBv(d){this.a=d},
QB:function QB(d,e){this.a=d
this.b=e},
bBc:function bBc(d,e){this.a=d
this.b=e},
ET:function ET(){},
acy:function acy(d,e){this.a=d
this.b=e},
bBE(d,e){if(e.b(d))return d
if(d instanceof B.JY)return B.bBE(d.a,e)
return null},
eJ7(d,e){var w
for(w=d;;){if(e.$1(w))return w
if(w instanceof B.JY)w=w.a
else return null}},
eJ8(d,e){var w=B.eJ7(d,new B.bBG())
w.toString
return new B.JY(w,e)},
JY:function JY(d,e){this.a=d
this.b=e},
bBG:function bBG(){},
yH:function yH(){},
acz:function acz(d,e){this.a=d
this.b=e},
Zm:function Zm(d,e){this.a=d
this.b=e},
eis(d){var w,v=$.ewP()
A.hn(d)
w=v.a.get(d)
if(w==null){w=x.S
w=new B.aF6(A.K(w,x.a),A.K(w,x.gE),A.K(w,w),A.as(w),new A.W(!1,!1))
w.bHX(0,d)
v.n(0,d,w)
v=w}else v=w
return v},
eir(d){var w=d.d
return 256+d.b.length*2+d.c.length*64+w.c1(w,0,new B.bBL())},
aF6:function aF6(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=0
_.w=h},
bBM:function bBM(d){this.a=d},
bBN:function bBN(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bBO:function bBO(d,e,f){this.a=d
this.b=e
this.c=f},
bBJ:function bBJ(d){this.a=d},
bBK:function bBK(d){this.a=d},
bBL:function bBL(){},
bBI:function bBI(d,e){this.a=d
this.b=e},
bBH:function bBH(d,e){this.a=d
this.b=e},
aF8:function aF8(d,e){this.a=d
this.b=e},
yI:function yI(d,e){this.a=d
this.b=e},
Zo(d,e,f){var w,v,u,t,s,r,q,p,o,n,m
if(f==null)f=0
if(e==null)e=J.aq(d)
for(w=J.Dt(d,f).ja(0,e-f),v=w.$ti,w=new A.b9(w,w.gD(0),v.i("b9<at.E>")),v=v.i("at.E"),u=1/0,t=-1/0,s=-1/0,r=1/0;w.t();){q=w.d
if(q==null)q=v.a(q)
p=q.a
if(p<u)u=p
o=q.b
if(o>t)t=o
n=q.c
if(n>s)s=n
m=q.d
if(m<r)r=m}if(u===1/0)throw A.y(A.aX("No rects"))
return new B.jo(u,t,s,r)},
jo:function jo(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
QA:function QA(d,e){this.a=d
this.b=e},
kn:function kn(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bBP:function bBP(){},
lV:function lV(d,e){this.a=d
this.b=e},
rm:function rm(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
qb:function qb(d,e,f){this.a=d
this.b=e
this.c=f},
acA:function acA(d,e,f){this.a=d
this.b=e
this.c=f},
bBY(d,e){var w=0,v=A.m(x.a),u,t,s
var $async$bBY=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:w=3
return A.b(d.LO(),$async$bBY)
case 3:t=g
s=t==null?new B.QA("",C.adA):t
u=B.eJd(s,e)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$bBY,v)},
eJd(d,e){var w,v,u,t,s,r,q,p,o,n=B.eJc(d,!0),m=A.a([],x.jf),l=n.a,k=new B.kn(e,n.c,l,new Bw.m1(m,x.b4))
for(w=n.b,v=w.length,u=x.hO,t=0,s=0;s<w.length;w.length===v||(0,A.J)(w),++s,t=p){r=w[s]
q=r.b
p=t+q
o=new B.ah0(l,t,p-t,u)
m.push(new B.rm(k,t,q,B.Zo(o,null,null),o,r.a))}return k},
eJc(d,e){var w,v,u,t,s,r,q,p,o=B.eJb(d),n=o.b,m=o.a,l=A.a([],x.jn),k=new B.bQR(),j=A.a([],x.d),i=new B.bBX(),h=new B.bBR(k,n,!0,j,m,l),g=new B.bBV(new B.bBU(i,n),new B.bBW(new B.bBT(n),i),n,new B.bBS(l,m,h),h)
for(w=$.eca().hd(0,m),w=new A.nT(w.a,w.b,w.c),v=x.F,u=0;w.t();){t=w.d
s=(t==null?v.a(t):t).b
r=s.index
if(u<r)g.$3$newLineEnd(u,r,r+s[0].length)
else if(k.a.length>0){q=D.c.gam(j)
p=q.a
j.push(new B.jo(p,q.b,p,q.d))
p=k.a
k.a=p+"\n"}u=r+s[0].length}w=m.length
if(u<w)g.$2(u,w)
return new A.aXq(j,l,k.a)},
eJb(d){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.d),l=d.a,k=$.eca().hd(0,l),j=A.I(k,A.N(k).i("L.E"))
for(k=d.b,w=0,v=0,u="";v<j.length;w=r){t=j[v].b
s=t.index
u+=D.b.a_(l,w,s)
D.c.v(m,D.c.dY(k,w,s))
r=s+t[0].length;++v
if(v<j.length){q=j[v]
if(s-w===1&&q.b.index-r===1){p=k[w]
o=k[r]
n=(o.a+o.c)/2
if(p.a<n&&n<p.c&&p.b>o.b)continue}}u+=D.b.a_(l,s,r)
D.c.v(m,D.c.dY(k,s,r))}if(w<l.length){l=u+D.b.aC(l,w)
D.c.v(m,D.c.ft(k,w))}else l=u
return new B.QA(l.charCodeAt(0)==0?l:l,m)},
bBX:function bBX(){},
bBU:function bBU(d,e){this.a=d
this.b=e},
bBR:function bBR(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bBS:function bBS(d,e,f){this.a=d
this.b=e
this.c=f},
bBT:function bBT(d){this.a=d},
bBW:function bBW(d,e){this.a=d
this.b=e},
bBV:function bBV(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bC8:function bC8(){},
ah0:function ah0(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.$ti=g},
e_r(d,e,f,g){return B.f55(d,e,f,g,g)},
f55(d,e,f,g,h){var w=0,v=A.m(h),u,t=2,s=[],r=[],q,p,o
var $async$e_r=A.i(function(i,j){if(i===1){s.push(j)
w=t}for(;;)switch(w){case 0:o=$.e9N.h(0,d)
if(o==null){o=new A.Ib()
$.e9N.n(0,d,o)}q=o
t=3
w=6
return A.b(q.xV(new B.e_s(e,g),f,g),$async$e_r)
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
if(q.a==null)$.e9N.I(0,d)
w=r.pop()
break
case 5:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$e_r,v)},
e_s:function e_s(d,e){this.a=d
this.b=e},
f4r(d,e,f,g){var w,v,u,t=d.a,s=J.S(t),r=A.i9(0,null,s.gD(t),null,null),q=e.$1(g)
for(w=r,v=0;v<w;){u=v+D.m.ia(w-v,1)
if(f.$2(e.$1(s.cW(t,u)),q)<0)v=u+1
else w=u}return v},
esG(d){return d},
b76(d,e,f){return B.f8E(d,e,f)},
f8E(d,e,f){var w=0,v=A.m(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$b76=A.i(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:l=$.b5().b
l===$&&A.e()
r=l
l=r.gaO().e.a
l=l==null?null:l.r
q=l==null?null:l.a
if(q==null){u=!1
w=1
break}p=D.b.q(A.a5(e.a,"Art.",""))
t=4
l=d.r
w=7
return A.b(r.a3("artigos_anotacoes").hv(0).ab("user_id",q).ab("tabela_codigo",l).ab("numero_artigo",p),$async$b76)
case 7:o=D.b.q(f)
w=o.length!==0?8:9
break
case 8:n=x.N
w=10
return A.b(r.a3("artigos_anotacoes").eM(0,A.a6(["tabela_codigo",l,"numero_artigo",p,"artigo_id",l+"::"+A.n(p),"anotacao",o,"user_id",q],n,n)),$async$b76)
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
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$b76,v)},
dYz(d,e){return B.f4b(d,e)},
f4b(d,e){var w=0,v=A.m(x.jv),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$dYz=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=$.b5().b
l===$&&A.e()
r=l
l=r.gaO().e.a
l=l==null?null:l.r
q=l==null?null:l.a
if(q==null){u=null
w=1
break}p=D.b.q(A.a5(e.a,"Art.",""))
t=4
w=7
return A.b(r.a3("artigos_anotacoes").aB(0,"anotacao").ab("user_id",q).ab("tabela_codigo",d.r).ab("numero_artigo",p).cl(0,"updated_at",!1).bH(1),$async$dYz)
case 7:o=g
n=o
if(J.bG(n)){u=null
w=1
break}l=J.w(x.f.a(J.eL(n)),"anotacao")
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
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$dYz,v)},
a9k(d){var w=0,v=A.m(x.gi),u,t
var $async$a9k=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=3
return A.b(Ah.XK(),$async$a9k)
case 3:t=f
if(t.k(0,d))t.I(0,d)
else t.E(0,d)
w=4
return A.b(Cf.A7("favoritos",t.bv(0),null,null),$async$a9k)
case 4:w=5
return A.b(Cg.NA("favoritos_excluidos_v1",d,!t.k(0,d)),$async$a9k)
case 5:u=t
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$a9k,v)},
erY(d,e){return e>0&&d>1&&d<=e},
f1I(d,e,f){if(!isFinite(f)||!isFinite(d)||f<=0||d<=0)return 5
return Math.min(Math.min(Math.max(e,5),4096/Math.max(f,d)),Math.sqrt(12582912/(f*d)))*0.999999999},
Ea(d){if(d==1/0||d==-1/0||isNaN(d))return d
return D.k.a6(d*1024)/1024},
e4r(d){var w=d.a,v=!0
if(!(w==1/0||w==-1/0)){w=d.c
if(!(w==1/0||w==-1/0)){w=d.b
if(!(w==1/0||w==-1/0)){w=d.d
w=w==1/0||w==-1/0}else w=v}else w=v}else w=v
return w},
eEF(d,e){if(B.e4r(d))return e
return d.Ag(e)},
av_(d,e){var w,v=J.S(d),u=v.gD(d),t=J.S(e),s=t.gD(e)
if(u!==s)return!1
if(d===e)return!0
for(w=0;w<v.gD(d);++w)if(!J.D(v.h(d,w),t.h(e,w)))return!1
return!0},
aJD(d,e,f){return B.e_r(d,e,null,f)},
eaD(d){var w=0,v=A.m(x.y),u
var $async$eaD=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:u=$.ecl().Fj(d,new A.Yq(A.erF(D.rt),new A.aan(!0,!0,D.cy),null))
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$eaD,v)}},C,Aw,Bw,Q,X,Y,Bx,Ab,Ac,By,Ad,Bz,BA,BB,BC,E,G,BD,Ax,BE,R,Ae,BF,BG,BH,BI,BJ,Ay,Az,BK,BL,AA,BM,BN,AB,BO,AC,BP,BQ,BR,BS,S,Z,Af,H,BT,BU,BV,BW,BX,BY,M,AD,A2,AE,BZ,C_,C0,C1,AF,C2,C3,C4,AG,C5,C6,A_,C7,C8,T,C9,AH,Ca,Cb,Cc,AI,Cd,Ce,AJ,Cf,Cg,Ag,Ch,AK,A3,AL,Ci,Cj,Ck,Cl,Cm,Cn,Co
J=c[1]
A=c[0]
D=c[2]
AM=c[1010]
AN=c[1007]
AO=c[174]
U=c[879]
AP=c[1022]
A0=c[468]
Ah=c[155]
V=c[222]
AQ=c[390]
AR=c[575]
I=c[234]
Ai=c[126]
Aj=c[83]
A1=c[271]
A4=c[449]
AS=c[125]
AT=c[291]
A5=c[1011]
Ak=c[767]
Al=c[777]
AU=c[178]
AV=c[1012]
AW=c[1013]
AX=c[913]
AY=c[870]
AZ=c[238]
N=c[540]
B_=c[1021]
B0=c[605]
Am=c[763]
B1=c[774]
B2=c[953]
B3=c[1016]
B4=c[180]
An=c[396]
B5=c[1009]
Ao=c[539]
B6=c[197]
B7=c[513]
B8=c[371]
Ap=c[1023]
B9=c[744]
Ba=c[529]
Bb=c[614]
Bc=c[318]
Bd=c[921]
Be=c[793]
Bf=c[441]
Bg=c[295]
A6=c[699]
Bh=c[368]
F=c[286]
K=c[300]
Bi=c[290]
Bj=c[420]
Bk=c[1024]
W=c[310]
Aq=c[750]
A7=c[864]
A8=c[506]
Ar=c[625]
Bl=c[640]
Bm=c[664]
Bn=c[981]
Bo=c[306]
Bp=c[409]
A9=c[247]
Bq=c[1018]
L=c[727]
Br=c[439]
As=c[462]
O=c[343]
At=c[489]
Bs=c[436]
Bt=c[647]
Au=c[467]
Bu=c[454]
P=c[344]
Aa=c[405]
Bv=c[616]
Av=c[329]
B=a.updateHolder(c[60],B)
C=c[1005]
Aw=c[866]
Bw=c[115]
Q=c[982]
X=c[121]
Y=c[1014]
Bx=c[790]
Ab=c[108]
Ac=c[806]
By=c[582]
Ad=c[404]
Bz=c[118]
BA=c[581]
BB=c[214]
BC=c[1019]
E=c[142]
G=c[749]
BD=c[752]
Ax=c[554]
BE=c[786]
R=c[194]
Ae=c[1015]
BF=c[901]
BG=c[995]
BH=c[552]
BI=c[665]
BJ=c[735]
Ay=c[309]
Az=c[86]
BK=c[84]
BL=c[885]
AA=c[496]
BM=c[414]
BN=c[520]
AB=c[308]
BO=c[9]
AC=c[307]
BP=c[674]
BQ=c[483]
BR=c[544]
BS=c[304]
S=c[168]
Z=c[970]
Af=c[119]
H=c[969]
BT=c[732]
BU=c[369]
BV=c[788]
BW=c[911]
BX=c[736]
BY=c[566]
M=c[281]
AD=c[900]
A2=c[599]
AE=c[358]
BZ=c[392]
C_=c[627]
C0=c[923]
C1=c[577]
AF=c[207]
C2=c[251]
C3=c[416]
C4=c[629]
AG=c[292]
C5=c[270]
C6=c[240]
A_=c[342]
C7=c[385]
C8=c[522]
T=c[503]
C9=c[656]
AH=c[499]
Ca=c[458]
Cb=c[646]
Cc=c[660]
AI=c[661]
Cd=c[836]
Ce=c[80]
AJ=c[272]
Cf=c[269]
Cg=c[268]
Ag=c[433]
Ch=c[1025]
AK=c[410]
A3=c[1020]
AL=c[538]
Ci=c[486]
Cj=c[382]
Ck=c[1008]
Cl=c[395]
Cm=c[258]
Cn=c[1006]
Co=c[1017]
B.bCI.prototype={
P(){return"PixelFormat."+this.b}}
B.brp.prototype={
gdj(d){return this.b},
aqE(d,e){return this.c9d(d,e)},
c9d(d,e){var w=0,v=A.m(x.b6),u,t=this,s,r,q
var $async$aqE=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:q=t.a
if(q==null)throw A.y(A.aX("Object is disposed"))
s=t.gdj(0)
r=t.gdj(0)
u=B.f11(q,s,t.c,r,t.e)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$aqE,v)}}
B.Ix.prototype={
gnV(){var w,v=this,u=!0
if(v.b.length===0){w=v.d
if(!w.gbE(w)){u=v.e
u=u.gbE(u)||v.f.length!==0}}return u},
gaU3(){var w=this.d.h(0,"titulo")
return D.b.q(A.n(w==null?"":w))},
gapO(){var w=this.d.h(0,"resumo")
return D.b.q(A.n(w==null?"":w))},
gaU2(){var w=this.d.h(0,"contexto")
return D.b.q(A.n(w==null?"":w))},
gcf3(){var w,v,u,t,s,r=A.a([],x.if),q=x.g.a(this.d.h(0,"ramos"))
q=J.ag(q==null?D.d5:q)
w=x.f
while(q.t()){v=q.gC(q)
if(w.b(v)){u=J.S(v)
t=u.h(v,"titulo")
t=D.b.q(A.n(t==null?"":t))
s=B.AX(u.h(v,"itens"))
u=u.h(v,"nota")
r.push(new A.aXC(s,D.b.q(A.n(u==null?"":u)),t))}}q=x.m1
r=A.I(new A.V(r,new B.bfN(),q),q.i("L.E"))
return r},
gaZ8(){var w,v,u,t,s,r=A.a([],x.oP),q=x.g.a(this.d.h(0,"termos"))
q=J.ag(q==null?D.d5:q)
w=x.f
while(q.t()){v=q.gC(q)
if(w.b(v)){u=J.S(v)
t=u.h(v,"titulo")
if(t==null)t=u.h(v,"termo")
t=D.b.q(A.n(t==null?"":t))
s=u.h(v,"texto")
u=s==null?u.h(v,"definicao"):s
r.push(new A.anf(D.b.q(A.n(u==null?"":u)),t))}else if(D.b.q(A.n(v)).length!==0)r.push(new A.anf(D.b.q(A.n(v)),""))}q=x.kq
r=A.I(new A.V(r,new B.bfO(),q),q.i("L.E"))
return r},
gaU_(){var w=this.e.h(0,"titulo")
return B.esY(A.n(w==null?"":w))},
gaq(){return this.a}}
B.ayq.prototype={
gaLq(){var w=D.b.q(this.w)
if(this.x)return"ADCT, Art. "+w
return D.b.S(w.toLowerCase(),"art")?w:"Art. "+w},
gaMh(){if(this.x)return"ADCT"
var w=B.Hw(this.w,!1)
return w.length===0?"":w.toUpperCase()},
gaIj(){var w=A.U("^[0-9]+",!0,!1,!1,!1).br(B.Hw(this.w,this.x))
w=w==null?null:w.b[0]
w=A.bb(w==null?"":w,null)
return w==null?0:w},
gayq(){var w=this.c.r
return w.length!==0?w:B.eZY(this.f,this.w)},
A(d){var w,v=this,u=null,t=D.k.K(v.e,15,20)
switch(v.d){case"Ideia":w=new B.aSo(v.c,t,D.b.q(v.f).toLowerCase()+"-art"+B.Hw(v.w,v.x),u)
break
case"Entenda":w=new B.aQc(v.c,t,v.r,v.gaLq(),v.gaMh(),v.gaIj(),v.gayq(),D.b.q(v.f).toLowerCase()+"-art"+B.Hw(v.w,v.x),u)
break
case"Exemplo":w=new B.aQp(v.c,t,v.r,v.gaLq(),v.gaMh(),v.gaIj(),v.gayq(),D.b.q(v.f).toLowerCase()+"-art"+B.Hw(v.w,v.x),u)
break
case"Pegadinhas":w=new B.aVi(v.c,t,u)
break
default:w=D.ba
break}return w}}
B.a6A.prototype={
A(d){var w=null,v=D.k.K(this.e,15,20),u=this.c,t=x.p,s=A.a([A.d(u,w,w,w,w,w,C.ec8,w,w,w),D.J],t)
if(this.d)D.c.v(s,A.a([C.dX_,D.a8,A.d("Buscando o conte\xfado deste artigo.",w,w,w,w,w,A.ae(w,w,D.f,w,w,w,w,w,w,w,w,v,w,w,D.q,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w)],t))
else s.push(A.d("Conte\xfado de estudo ainda n\xe3o cadastrado para este artigo. O texto completo est\xe1 na aba Artigo.",w,w,w,w,w,A.ae(w,w,D.f,w,w,w,w,w,w,w,w,v,w,w,D.q,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w))
return A.x(s,D.n,new A.z("aviso-conteudo-estudo-"+u,x.O),D.d,D.e,0,D.j)}}
B.aSo.prototype={
A(d){var w,v,u,t,s,r,q,p=null,o=A.ad(d,D.X,x.w).w.a.a>=600,n=this.d,m=o?4:3,l=o?21:19,k=D.k.K(n+m,18,l),j=D.k.K(n,15,o?16:15.5)
n=A.a([D.o.j(0.24),H.lg],x.W)
m=A.r(22)
l=A.ai(D.o.j(0.42),1)
w=A.cN(0,A.Ih(90,!0,!1,p,new A.z("ideia-brilho-painel-"+this.e,x.O),!1,!1),p,0,0,0)
v=o?A8.r2:C.Nr
u=o?42:38
t=o?42:38
s=D.o.j(0.18)
r=A.r(14)
q=x.p
u=A.F(A.a([A.v(p,A.am(T.lt,D.bV,p,p,p,o?23:21),D.h,p,p,new A.t(s,p,p,r,p,p,D.l),p,t,p,p,p,p,p,u),D.U,C.baf],q),D.i,p,D.d,D.e,0,p)
t=o?16:14
s=this.c
t=A.a([u,new A.a9(p,t,p,p),F.ju(s.b,p,p,A.ae(p,p,D.f,p,p,p,p,p,p,p,p,k,p,p,D.q,p,1.42,!0,p,p,p,p,p,p,p,p),p)],q)
u=s.c
if(u.length!==0)D.c.v(t,A.a([D.z,F.ju(u,p,p,A.ae(p,p,L.kB,p,p,p,p,p,p,p,p,j,p,p,D.q,p,1.55,!0,p,p,p,p,p,p,p,p),p)],q))
return A.v(p,new A.aK(D.Q,p,D.Y,D.t,A.a([w,new A.B(v,A.x(t,D.n,p,D.d,D.e,0,D.j),p)],q),p),D.a0,p,p,new A.t(p,p,l,m,p,new A.aZ(D.aI,D.b2,D.O,n,p,p),D.l),p,p,C.ff2,p,p,p,p,p)}}
B.aQc.prototype={
A(d){var w,v,u,t,s,r,q,p,o=this,n=null,m="tabela",l=o.c,k=l.gaU3().length!==0?l.gaU3():l.a,j=l.gapO().length!==0&&l.gapO()!==l.c?l.gapO():"",i=k.length===0?o.f:k,h=l.d,g=A.a([new E.hr("Central",l.b,l.c,D.u,"",D.fX,B.AX(h.h(0,"destaques")),n,D.u)],x.U)
if(l.gaU2().length!==0)g.push(new E.hr("Contexto","Onde este artigo mora",l.gaU2(),D.u,"",D.aU,D.u,n,D.u))
if(B.AX(h.h(0,"passos")).length!==0)g.push(new E.hr("Passo a passo","A ordem de conferir o caso","Sem pular etapa, do fato ate a consequencia.",B.AX(h.h(0,"passos")),"",AE.lw,D.u,n,B.AX(h.h(0,"fluxo"))))
if(B.bfL(h.h(0,m))!=null)g.push(new E.hr("Tabela r\xe1pida",B.bfL(h.h(0,m)).a,"",D.u,"",C8.EK,D.u,B.bfL(h.h(0,m)),D.u))
for(w=l.gcf3(),v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){t=w[u]
s=t.a
r=J.S(s)
q=r.gae(s)?"":r.gN(s)
s=r.gD(s)<=1?D.u:r.ft(s,1)
g.push(new E.hr(t.c,q,t.b,s,"",n,D.u,n,D.u))}if(B.AX(h.h(0,"partes")).length!==0)g.push(new E.hr("Partes do artigo","Cada parte no seu papel","",B.AX(h.h(0,"partes")),"",A2.im,D.u,n,D.u))
if(l.gaZ8().length!==0){h=A.a([],x.s)
for(l=l.gaZ8(),w=l.length,u=0;u<l.length;l.length===w||(0,A.J)(l),++u){p=l[u]
v=p.b
s=p.a
h.push(v.length===0?s:v+": "+s)}g.push(new E.hr("Palavras do artigo","Sem juridiqu\xeas",y.j,h,"",N.lv,D.u,n,D.u))}return E.IZ(o.x,o.d,"Entenda",o.y,n,o.e,!0,o.w,g,j,n,o.f,o.r,i)}}
B.aQp.prototype={
A(d){var w,v,u,t,s,r=this,q=r.c,p=q.gaU_().length!==0?q.gaU_():"Exemplo do "+r.f,o=r.w,n=q.a
if(n.length===0)n=r.f
w=r.f
v=r.x
u=r.y
t=q.e
s=t.h(0,"texto")
return E.IZ(v,r.d,"Exemplo",u,new B.PK(o,p,v,w,u,null),r.e,!1,o,A.a([new E.hr("Cena",p,B.esY(A.n(s==null?"":s)),D.u,"",D.dt,B.AX(t.h(0,"destaques")),null,B.AX(t.h(0,"fluxo"))),new E.hr("Como o artigo decide",q.b,q.c,D.u,"",D.c8,D.u,B.bfL(t.h(0,"tabela")),D.u)],x.U),"",null,w,r.r,n)}}
B.aVi.prototype={
A(d){var w,v,u,t,s=null
if(this.c.f.length===0)return new B.a6A("Pegadinhas",!1,this.d,s)
w=A.a([D.o.j(0.24),H.lg],x.W)
v=A.r(22)
u=A.ai(D.o.j(0.42),1)
t=x.p
return A.x(A.a([A.v(s,A.x(A.a([A.F(A.a([A.v(s,C.buL,D.h,s,s,new A.t(D.o.j(0.18),s,s,A.r(14),s,s,D.l),s,42,s,s,s,s,s,42),D.U,C.bbR],t),D.i,s,D.d,D.e,0,s),D.a8,C.elZ,D.M,C.ex4],t),D.n,s,D.d,D.e,0,D.j),D.h,s,s,new A.t(s,s,u,v,s,new A.aZ(D.aI,D.b2,D.O,w,s,s),D.l),s,s,s,s,D.ee,s,s,s),D.J,A.d9(new B.cEd(this))],t),D.as,C.flv,D.d,D.e,0,D.j)}}
B.PK.prototype={
gQZ(){var w=this.r
return w==null?"cp-art"+this.c:w},
gaLp(){var w=this.f
return w==null?"artigo "+this.c:w},
A(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.e
if(k==null)k=B.f3r(m.c)
w=m.gaLp()
v=m.d
u=m.gQZ()
t=x.O
s=A.r(24)
r=A.ai(D.bV.j(0.48),1.2)
q=A.a([new A.bt(0,D.am,D.C.j(0.34),D.hI,26),new A.bt(0,D.am,D.o.j(0.13),D.fC,30)],x.V)
p=m.gQZ()
o=A.r(17)
n=x.p
return A.b4(l,l,l,A.v(l,A.v(l,A.x(A.a([A.d9(new B.brC(m,k)),new E.qY(A.v(l,A.F(A.a([A.v(D.v,C.bt4,D.h,l,l,new A.t(D.o.j(0.16),l,l,A.r(12),l,l,D.l),l,38,l,l,l,l,l,38),D.U,A.a1(A.x(A.a([A.d(v,l,l,l,l,l,C.e6o,l,l,l),D.cz,C.evG],n),D.n,l,D.d,D.e,0,D.j),1)],n),D.n,l,D.d,D.e,0,l),D.h,l,l,C.aL3,l,l,l,l,C.b7A,l,l,l),1,l)],n),D.as,l,D.d,D.e,0,D.j),D.a0,l,l,new A.t(D.L,l,l,o,l,l,D.l),l,l,new A.z("moldura-cena-exemplo-"+p,t),l,l,l,l,l),D.h,l,l,new A.t(D.y,l,r,s,q,l,D.l),l,l,new A.z("exemplo-imagem-"+u,t),l,D.dV,l,l,l),!1,l,l,l,l,!1,l,!1,l,l,l,l,l,l,l,!0,l,l,l,l,"Imagem do exemplo pr\xe1tico do "+w+": "+v,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,D.S,l)},
gaq(){return this.d}}
B.Gy.prototype={
P(){return"TipoGrifoPronto."+this.b}}
B.aCj.prototype={
P(){return"ImportanciaGrifoPronto."+this.b}}
B.bg.prototype={}
B.J6.prototype={}
B.aCu.prototype={
A(d){var w,v,u,t,s,r,q=null,p=this.c,o=p?D.c_:D.f,n=A.ad(d,D.ak,x.w).w.ax,m=p?"Grifo pronto ativado. Toque para desativar.":"Ativar grifo pronto deste artigo",l=p?D.c_.j(0.16):D.xQ,k=A.r(999),j=A.r(999),i=A.r(999),h=A.ai(p?D.c_.j(0.75):D.f.j(0.12),1),g=p?C.a3f:D.nQ
g=A.am(g,o.j(p?1:0.72),q,q,q,17)
w=A.d("Grifo pronto",q,1,D.x,q,q,A.ae(q,q,o.j(p?1:0.82),q,q,q,q,q,q,q,q,13,q,q,D.q,q,1.1,!0,q,q,q,q,q,q,q,q),q,q,q)
v=n?D.Z:A0.dU
u=p?D.c_:D.f.j(0.18)
t=A.r(999)
s=n?D.Z:A0.dU
r=p?D.aE:D.a2
return A.b4(q,!0,q,A.b3(!1,D.H,!0,k,A.aG(!1,j,!0,A.v(q,A.F(A.a([g,D.iz,new A.bR(1,D.ap,w,q),A6.j3,A.i2(q,Cm.b8J(r,A.v(q,q,D.h,q,q,new A.t(p?C.a__:D.f,q,q,q,q,q,D.af),q,18,q,q,q,q,q,18),D.aw,s),D.h,q,D.aw,new A.t(u,q,q,t,q,q,D.l),v,q,24,C.fhL,q,BT.Nz,q,42)],x.p),D.i,q,D.d,D.F,0,q),D.h,q,BZ.oB,new A.t(q,q,h,i,q,q,D.l),q,q,q,q,C.b6b,q,q,q),q,!0,q,q,q,q,C.fhU,q,q,q,q,q,q,this.d,q,q,q,q,q,q,q),D.h,l,0,q,q,q,q,q,D.T),!1,q,q,q,q,!1,q,!1,q,q,q,q,q,q,q,q,q,q,q,q,m,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,p,q,q,D.S,q)}}
B.aD8.prototype={
A(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=this.c
if(i.length===0)return D.ba
w=A.a([],x.lg)
for(v=i.length,u=0;t=i.length,u<t;i.length===v||(0,A.J)(i),++u){t=i[u].a.b
if(!D.c.k(w,t))w.push(t)}v=x.p
t=A.F(A.a([C.bxq,A6.j3,A.a1(A.d("Grifo pronto ("+t+")",j,j,j,j,j,At.dN,j,j,j),1)],v),D.i,j,D.d,D.e,0,j)
s=A.d("Cada cor diz o papel do trecho na regra. Toque num termo grifado ou numa anota\xe7\xe3o para abrir o detalhe.",j,j,j,j,j,A.ae(j,j,D.f.j(0.68),j,j,j,j,j,j,j,j,13,j,j,j,j,1.45,!0,j,j,j,j,j,j,j,j),j,j,j)
r=A.a([],v)
for(q=w.length,u=0;u<w.length;w.length===q||(0,A.J)(w),++u){p=w[u]
r.push(B.b5t(B.c_q(p),B.agz(p)))}t=A.a([t,D.dM,s,D.z,A.cH(D.aH,r,D.b1,j,7,7),D.M],v)
for(s=x.O,o=0;o<i.length;++o){r=new A.ao(16,16)
q=i[o].a.b
n=new A.ao(999,999)
n=A.v(j,j,D.h,j,j,new A.t(B.agz(q),j,j,new A.aD(n,n,n,n),j,j,D.l),j,48,j,j,j,j,j,5)
q=A.a([B.b5t(B.c_q(q),B.agz(q)),B.b5t(B.e5e(i[o].a.c),D.f)],v)
m=i[o].a
l=A.d(m.a,j,j,j,j,j,Cn.awT,j,j,j)
k=D.f.j(0.74)
t.push(A.aG(!1,new A.aD(r,r,r,r),!0,new A.B(D.mg,A.F(A.a([n,D.U,new A.aQ(1,D.P,A.x(A.a([new A.nS(D.aH,6,6,D.b1,q,j),D.dM,l,D.aa,A.d(m.d,j,j,j,j,j,new A.u(!0,k,j,j,j,j,13.5,j,j,j,j,j,1.5,j,j,j,j,j,j,j,j,j,j,j,j,j),j,j,j)],v),D.n,j,D.d,D.e,0,D.j),j)],v),D.n,j,D.d,D.e,0,j),j),j,!0,j,j,j,j,new A.z("grifo-pronto-item-"+o,s),j,j,j,j,j,j,new B.btf(this,o),j,j,j,j,j,j,j))}return A.x(t,D.n,C.fmS,D.d,D.e,0,D.j)}}
B.ayt.prototype={
A(d){var w,v,u,t,s=this,r=null,q=E.b6V(s.c),p=D.k.K(s.e,15,20)
if(q===1)return new B.ayr(s.d,p,r)
if(q===7)return new B.ays(s.d,p,r)
w=G.amJ.h(0,q)
if(w==null)return D.ba
v=""+q
u=s.d
switch(u){case"Ideia":t=new B.aSn(w,p,r)
break
case"Entenda":t=new B.ajU(w,p,r)
break
case"Explica\xe7\xe3o":t=new B.ajU(w,p,r)
break
case"Exemplo":t=new B.aQo(w,p,r)
break
case"Termos":t=B.emQ("termos-piloto-cp-art"+v,w,p,N.lv,w.at,"Cada termo aparece no artigo ou \xe9 necess\xe1rio para entender a frase dele sem trocar o sentido.","TERMOS DO ARTIGO","As palavras, sem juridiqu\xeas")
break
case"Diferen\xe7as":t=new B.aPn(w,p,r)
break
case"Pegadinhas":t=B.emQ("pegadinhas-piloto-cp-art"+v,w,p,C.EP,w.ay,"As trocas mais comuns em prova, guardadas s\xf3 nesta aba, sem repetir a Explica\xe7\xe3o.","PEGADINHAS DO ARTIGO","Onde a banca tenta confundir")
break
default:t=D.ba
break}return new B.aQd(t,new A.z("piloto-cp-"+v+"-"+u,x.O))}}
B.aSn.prototype={
A(d){var w=this.c
return new B.aNg(this.d,w.a,"IDEIA CENTRAL",w.c,w.d,null)}}
B.aNg.prototype={
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=A.ad(d,D.X,x.w).w.a.a>=600,k=n.c,j=l?4:3,i=l?21:19,h=D.k.K(k+j,18,i),g=D.k.K(k,15,l?16:15.5)
k=""+n.d
j=x.O
i=A.a([D.o.j(0.24),H.lg],x.W)
w=A.r(22)
v=A.ai(D.o.j(0.42),1)
u=A.cN(0,A.Ih(90,!0,!1,m,new A.z("ideia-brilho-painel-inicio-art"+k,j),!1,!1),m,0,0,0)
t=l?A8.r2:C.Nr
s=l?42:38
r=l?42:38
q=D.o.j(0.18)
p=A.r(14)
o=x.p
s=A.F(A.a([A.v(m,A.am(T.lt,D.bV,m,m,m,l?23:21),D.h,m,m,new A.t(q,m,m,p,m,m,D.l),m,r,m,m,m,m,m,s),D.U,A.a1(A.d(n.f,m,m,m,m,m,C.wJ,m,m,m),1)],o),D.i,m,D.d,D.e,0,m)
r=l?16:14
return A.v(m,new A.aK(D.Q,m,D.Y,D.t,A.a([u,new A.B(t,A.x(A.a([s,new A.a9(m,r,m,m),F.ju(n.r,m,m,A.ae(m,m,D.f,m,m,m,m,m,m,m,m,h,m,m,D.q,m,1.42,!0,m,m,m,m,m,m,m,m),m),D.z,F.ju(n.w,m,m,A.ae(m,m,L.kB,m,m,m,m,m,m,m,m,g,m,m,D.q,m,1.55,!0,m,m,m,m,m,m,m,m),m)],o),D.n,m,D.d,D.e,0,D.j),m)],o),m),D.a0,m,m,new A.t(m,m,v,w,m,new A.aZ(D.aI,D.b2,D.O,i,m,m),D.l),m,m,new A.z("ideia-card-unico-vermelho-art"+k,j),m,m,m,m,m)}}
B.ajU.prototype={
A(d){var w,v,u,t,s,r,q,p=null,o=this.c,n=x.s,m=A.a([],n)
for(w=o.w,v=w.length,u=0;u<v;++u){t=w[u]
m.push(t.a+": "+t.b)}w=A.a([],n)
for(v=o.z,u=0;u<4;++u){s=v[u]
w.push(s.a+": "+s.b)}m=A.a([new E.hr("Central",o.c,o.d,D.u,"",D.fX,D.u,p,D.u),new E.hr("Passo a passo",o.f,"A ordem de conferir o caso, sem pular etapa.",m,"",AE.lw,D.u,p,D.u),new E.hr("Desmontando o artigo",o.x,o.y,w,"",D.jE,D.u,p,D.u)],x.U)
for(w=o.e,v=w.length,u=0;u<v;++u){r=w[u]
m.push(new E.hr(r.a,r.b,r.c,D.u,"",p,D.u,p,D.u))}n=A.a([],n)
for(w=o.at,u=0;u<4;++u){q=w[u]
n.push(q.a+": "+q.b)}m.push(new E.hr("Palavras do artigo","Sem juridiqu\xeas",y.j,n,"",N.lv,D.u,p,D.u))
return E.IZ(p,this.d,"Entenda",p,p,"C\xf3digo Penal",!0,o.a,m,o.r,p,p,p,o.b)}}
B.aQo.prototype={
A(d){var w,v,u,t,s=null,r=this.c,q=r.a,p=r.Q,o=A.a([],x.s)
for(w=r.e,v=w.length,u=0;u<v;++u){t=w[u]
o.push(t.a+": "+t.b+" "+t.c)}return E.IZ(s,this.d,"Exemplo",s,new B.PK(q,p,s,s,s,s),"C\xf3digo Penal",!1,q,A.a([new E.hr("Cena",p,r.as,D.u,"",D.dt,D.u,s,D.u),new E.hr("Como o artigo decide",r.c,r.d,D.u,"",D.c8,D.u,s,D.u),new E.hr("Aplica\xe7\xe3o parte por parte","Onde a cena encosta no artigo","Cada parte abaixo mostra o papel dela quando a cena acontece.",o,"",A2.im,D.u,s,D.u)],x.U),"",s,s,s,r.b)}}
B.aTs.prototype={
A(d){var w,v,u,t,s,r=this,q=x.p,p=A.a([],q)
for(w=r.x,v=w.length,u=r.d,t=0;t<v;++t){s=w[t]
p.push(new B.air(u,s.a,s.b,null))}return A.x(A.a([new B.aik(r.w,r.e,r.f,r.r,null),D.J,new B.akN(p,null)],q),D.as,new A.z(r.y,x.O),D.d,D.e,0,D.j)},
gaq(){return this.f}}
B.aPn.prototype={
A(d){var w,v,u,t=this.c,s=x.p,r=A.a([C.fqy,D.J],s)
for(w=t.ax,v=this.d,u=0;u<2;++u)D.c.v(r,A.a([new B.aNZ(w[u],v,null),D.a8],s))
return A.x(r,D.as,new A.z("diferencas-piloto-cp-art"+t.a,x.O),D.d,D.e,0,D.j)}}
B.aNZ.prototype={
A(d){var w=null,v=A.r(22),u=A.ai(D.f.j(0.1),1),t=this.c,s=this.d,r=t.b,q=t.c,p=x.p
return A.v(w,A.x(A.a([A.d(t.a,w,w,w,w,w,C.axr,w,w,w),D.a8,new B.akN(A.a([B.emi(s,r.b,r.a),B.emi(s,q.b,q.a)],p),w),D.z,A.d(t.d,w,w,w,w,w,A.ae(w,w,L.kB,w,w,w,w,w,w,w,w,s,w,w,D.q,w,1.45,!0,w,w,w,w,w,w,w,w),w,w,w)],p),D.as,w,D.d,D.e,0,D.j),D.h,w,w,new A.t(D.y,w,u,v,w,w,D.l),w,w,w,w,D.ee,w,w,w)}}
B.aik.prototype={
A(d){var w=this,v=null,u=A.a([D.o.j(0.24),H.lg],x.W),t=A.r(22),s=A.ai(D.o.j(0.42),1),r=D.o.j(0.18),q=A.r(14),p=x.p
return A.v(v,A.x(A.a([A.F(A.a([A.v(v,A.am(w.c,D.bV,v,v,v,23),D.h,v,v,new A.t(r,v,v,q,v,v,D.l),v,42,v,v,v,v,v,42),D.U,A.a1(A.d(w.d,v,v,v,v,v,C.wJ,v,v,v),1)],p),D.i,v,D.d,D.e,0,v),D.a8,A.d(w.e,v,v,v,v,v,C.UD,v,v,v),D.M,A.d(w.f,v,v,v,v,v,C.awB,v,v,v)],p),D.n,v,D.d,D.e,0,D.j),D.h,v,v,new A.t(v,v,s,t,v,new A.aZ(D.aI,D.b2,D.O,u,v,v),D.l),v,v,v,v,D.ee,v,v,v)},
gaq(){return this.e}}
B.akN.prototype={
A(d){return A.d9(new B.cpk(this))}}
B.air.prototype={
A(d){var w=null,v=A.r(20),u=D.f.j(0.09)
u=A.ai(u,1)
return A.v(w,A.x(A.a([A.d(this.d,w,w,w,w,w,C.ax_,w,w,w),D.M,F.ju(this.e,w,w,A.ae(w,w,L.kB,w,w,w,w,w,w,w,w,this.c,w,w,D.q,w,1.5,!0,w,w,w,w,w,w,w,w),w)],x.p),D.n,w,D.d,D.e,0,D.j),D.h,w,w,new A.t(H.lg,w,u,v,w,w,D.l),w,w,w,w,D.ee,w,w,w)},
gaq(){return this.d}}
B.aQd.prototype={
A(d){if(A.ad(d,D.ak,x.w).w.ax)return this.c
return A.fp(new B.ccS(),this.c,D.aw,D.eG,null,null,new A.aL(0,1,x.b),x.i)}}
B.ayr.prototype={
A(d){var w,v=null,u=D.k.K(this.d,15,20),t=this.c
switch(t){case"Ideia":w=new B.aSp(u,v)
break
case"Entenda":w=new B.ajV(u,v)
break
case"Explica\xe7\xe3o":w=new B.ajV(u,v)
break
case"Exemplo":w=new B.aQq(u,v)
break
case"Termos":w=new B.aqu(u,v)
break
case"Diferen\xe7as":w=new B.aPo(u,v)
break
case"Pegadinhas":w=new B.aVj(u,v)
break
default:w=D.ba
break}return new B.ajK(w,new A.z("piloto-cp-art1-"+t,x.O))}}
B.ays.prototype={
A(d){var w,v=null,u=D.k.K(this.d,15,20),t=this.c
switch(t){case"Ideia":w=new B.aSq(u,v)
break
case"Entenda":w=new B.ajW(u,v)
break
case"Explica\xe7\xe3o":w=new B.ajW(u,v)
break
case"Exemplo":w=new B.aQr(u,v)
break
case"Termos":w=new B.aqv(u,v)
break
case"Diferen\xe7as":w=new B.aPp(u,v)
break
case"Pegadinhas":w=new B.aVk(u,v)
break
default:w=D.ba
break}return new B.ajK(w,new A.z("piloto-cp-art7-"+t,x.O))}}
B.lF.prototype={}
B.aSq.prototype={
A(d){var w=D.c.gN(C.a6W)
return new B.ais(this.c,C.fkW,C.ffW,w.c,w.d,"IDEIA CENTRAL",null)}}
B.ajW.prototype={
A(d){var w,v,u,t=null,s=this.c,r=A.a([],x.U)
for(w=x.s,v=0;v<20;++v){u=C.a6W[v]
r.push(new E.hr(u.a,u.f,u.e,A.a(["Trecho: "+u.b,u.r],w),"",t,D.u,t,D.u))}r.push(C.dB6)
return E.IZ(t,s,"Entenda",t,t,"C\xf3digo Penal",!0,7,r,"Parte por parte, na ordem do artigo, com o trecho original e a fun\xe7\xe3o de cada Inciso, Al\xednea e Par\xe1grafo. Comece pela central, o Caput, e des\xe7a.",new B.aqv(s,t),t,t,"Extraterritorialidade")}}
B.aQr.prototype={
A(d){var w=null
return E.IZ(w,this.c,"Exemplo",w,C.bBN,"C\xf3digo Penal",!1,7,C.csB,"Tr\xeas cenas, tr\xeas respostas. Mesmo cen\xe1rio, crime fora do Brasil. O que muda a resposta \xe9 em qual inciso a cena cai e se as condi\xe7\xf5es se juntam.",w,w,w,"Extraterritorialidade")}}
B.aqv.prototype={
A(d){var w=this.c,v=x.p
return A.x(A.a([C.fqE,D.J,new B.TX(A.a([B.lD(D.bV,w,D.pl,"Aplica\xe7\xe3o da lei brasileira a crime cometido fora do territ\xf3rio nacional, nas hip\xf3teses que o artigo lista.","Extraterritorialidade"),B.lD(D.bZ,w,D.k7,"A pessoa que praticou o crime. \xc9 dela que o artigo fala ao exigir entrada no Brasil ou ao tratar de absolvi\xe7\xe3o l\xe1 fora.","Agente"),B.lD(D.cq,w,BU.P9,"A confian\xe7a que a sociedade deposita em documentos, moedas, selos e atos oficiais. Crime contra ela atinge essa confian\xe7a.","F\xe9 p\xfablica"),B.lD(P.jn,w,D.v6,"Crime de destruir, no todo ou em parte, grupo nacional, \xe9tnico, racial ou religioso. No inciso I, s\xf3 entra quando o agente \xe9 brasileiro ou domiciliado no Brasil.","Genoc\xeddio"),B.lD(O.bF,w,Ba.rr,"Acordo internacional pelo qual o Brasil se obrigou a reprimir determinado crime, como prev\xea o inciso II, al\xednea a.","Tratado ou conven\xe7\xe3o"),B.lD(A_.ib,w,C.a3V,"Entrega de uma pessoa por um pa\xeds a outro para responder a processo ou cumprir pena. O artigo usa a ideia duas vezes: crime extradit\xe1vel em tese e extradi\xe7\xe3o n\xe3o pedida ou negada.","Extradi\xe7\xe3o"),B.lD(D.bV,w,C.bry,"A possibilidade jur\xeddica de punir. Se ela j\xe1 se extinguiu, por perd\xe3o l\xe1 fora ou outro motivo, a condi\xe7\xe3o do par\xe1grafo 2\xba falha.","Punibilidade"),B.lD(D.bZ,w,C.brK,"Pedido formal do Ministro da Justi\xe7a exigido no par\xe1grafo 3\xba para a lei brasileira alcan\xe7ar o estrangeiro que atingiu brasileiro l\xe1 fora.","Requisi\xe7\xe3o do Ministro da Justi\xe7a")],v),null)],v),D.as,C.fm9,D.d,D.e,0,D.j)}}
B.aPp.prototype={
A(d){var w=this.c
return A.x(A.a([C.aAx,D.J,B.Tg("Inciso I \xe9 extraterritorialidade incondicionada. Inciso II \xe9 condicionada.",D.bZ,D.bV,w,"Qual \xe9 a for\xe7a de cada grupo?","S\xf3 alcan\xe7a com as cinco condi\xe7\xf5es do par\xe1grafo 2\xba reunidas ao mesmo tempo.","Alcan\xe7a direto. Pelo par\xe1grafo 1\xba, mesmo com absolvi\xe7\xe3o ou condena\xe7\xe3o no estrangeiro.","Inciso II","Inciso I"),D.z,B.Tg("Dentro do Brasil, a regra \xe9 a lei brasileira. Fora, ela \xe9 exce\xe7\xe3o listada.",O.bF,D.cq,w,"Onde o crime foi cometido?","Crime praticado no estrangeiro s\xf3 fica sob a lei brasileira nas hip\xf3teses listadas.","Crime praticado no territ\xf3rio nacional fica sob a lei brasileira, como regra geral.","Extraterritorialidade, art. 7\xba","Territorialidade, art. 5\xba"),D.z,B.Tg("A mesma absolvi\xe7\xe3o tem efeito oposto conforme o inciso da cena.",P.jn,D.bV,w,"A pessoa j\xe1 foi absolvida l\xe1 fora. E agora?","A absolvi\xe7\xe3o l\xe1 fora quebra uma condi\xe7\xe3o do par\xe1grafo 2\xba e impede a aplica\xe7\xe3o.","A absolvi\xe7\xe3o no estrangeiro n\xe3o impede a puni\xe7\xe3o pela lei brasileira, par\xe1grafo 1\xba.","Caso do inciso II","Caso do inciso I"),D.z,B.Tg("Num, o brasileiro \xe9 o agente. No outro, o brasileiro \xe9 a v\xedtima.",D.cq,A_.ib,w,"Quem \xe9 a v\xedtima e quem praticou?","Crime de estrangeiro contra brasileiro fora do Brasil, com condi\xe7\xf5es, extradi\xe7\xe3o n\xe3o pedida ou negada e requisi\xe7\xe3o do Ministro da Justi\xe7a.","Crime praticado por brasileiro no estrangeiro, com as condi\xe7\xf5es do par\xe1grafo 2\xba.","Par\xe1grafo 3\xba","Inciso II, al\xednea b")],x.p),D.as,C.fnB,D.d,D.e,0,D.j)}}
B.aVk.prototype={
A(d){var w=this.c,v=x.p
return A.x(A.a([C.fqG,D.J,new B.TX(A.a([B.lD(P.jn,w,C.bs2,"A lei brasileira n\xe3o alcan\xe7a qualquer crime no estrangeiro. S\xf3 as hip\xf3teses dos incisos I e II e o caso do par\xe1grafo 3\xba.","Nem todo crime l\xe1 fora entra"),B.lD(D.bV,w,C.brn,"Crime praticado por brasileiro \xe9 inciso II, al\xednea b. Sem as cinco condi\xe7\xf5es do par\xe1grafo 2\xba, a lei brasileira n\xe3o se aplica.","Brasileiro l\xe1 fora n\xe3o \xe9 autom\xe1tico"),B.lD(D.cq,w,D.ck,"No inciso I, a absolvi\xe7\xe3o estrangeira n\xe3o impede. No inciso II, impede. Trocar os dois \xe9 a pegadinha cl\xe1ssica.","Absolvido l\xe1 fora: depende do inciso"),B.lD(O.bF,w,C.a3G,"O inciso II, al\xednea c, fala de aeronaves e embarca\xe7\xf5es brasileiras mercantes ou privadas, em territ\xf3rio estrangeiro e sem julgamento l\xe1. N\xe3o \xe9 qualquer aeronave em qualquer lugar.","Navio e avi\xe3o t\xeam recorte"),B.lD(A_.ib,w,C.a3P,"No par\xe1grafo 3\xba, al\xe9m da v\xedtima brasileira, precisa das condi\xe7\xf5es do par\xe1grafo 2\xba, da extradi\xe7\xe3o n\xe3o pedida ou negada e da requisi\xe7\xe3o do Ministro da Justi\xe7a.","V\xedtima brasileira n\xe3o basta"),B.lD(D.bZ,w,D.v6,"No inciso I, al\xednea d, genoc\xeddio s\xf3 entra quando o agente for brasileiro ou domiciliado no Brasil.","Genoc\xeddio tem agente certo")],v),null)],v),D.as,C.fis,D.d,D.e,0,D.j)}}
B.aSp.prototype={
A(d){return new B.ais(this.c,C.ffN,C.ffv,"Ningu\xe9m pode ser punido por um crime que ainda n\xe3o existia.","E nenhuma pena vale se ela n\xe3o estava prevista antes.","IDEIA CENTRAL",null)}}
B.ais.prototype={
A(d){var w,v,u,t,s,r,q,p=this,o=null,n=A.ad(d,D.X,x.w).w.a.a>=600,m=p.c,l=n?4:3,k=n?21:19,j=D.k.K(m+l,18,k),i=D.k.K(m,15,n?16:15.5)
m=A.a([D.o.j(0.24),H.lg],x.W)
l=A.r(22)
k=A.ai(D.o.j(0.42),1)
w=A.cN(0,A.Ih(90,!0,!1,o,p.e,!1,!1),o,0,0,0)
v=n?A8.r2:C.Nr
u=n?42:38
t=n?42:38
s=D.o.j(0.18)
r=A.r(14)
q=x.p
u=A.F(A.a([A.v(o,A.am(T.lt,D.bV,o,o,o,n?23:21),D.h,o,o,new A.t(s,o,o,r,o,o,D.l),o,t,o,o,o,o,o,u),D.U,A.a1(A.d(p.w,o,o,o,o,o,C.wJ,o,o,o),1)],q),D.i,o,D.d,D.e,0,o)
t=n?16:14
return A.v(o,new A.aK(D.Q,o,D.Y,D.t,A.a([w,new A.B(v,A.x(A.a([u,new A.a9(o,t,o,o),F.ju(p.f,o,o,A.ae(o,o,D.f,o,o,o,o,o,o,o,o,j,o,o,D.q,o,1.42,!0,o,o,o,o,o,o,o,o),o),D.z,F.ju(p.r,o,o,A.ae(o,o,L.kB,o,o,o,o,o,o,o,o,i,o,o,D.q,o,1.55,!0,o,o,o,o,o,o,o,o),o)],q),D.n,o,D.d,D.e,0,D.j),o)],q),o),D.a0,o,o,new A.t(o,o,k,l,o,new A.aZ(D.aI,D.b2,D.O,m,o,o),D.l),o,o,p.d,o,o,o,o,o)}}
B.ajV.prototype={
A(d){var w=null,v=this.c
return E.IZ(w,v,"Entenda",w,w,"C\xf3digo Penal",!0,1,C.csj,"O artigo tem duas travas. Uma protege contra crime criado depois do fato. A outra protege contra pena criada ou aumentada depois dele.",new B.aqu(v,w),w,w,"Anterioridade da lei")}}
B.aQq.prototype={
A(d){var w=null
return E.IZ(w,this.c,"Exemplo",w,C.bBM,"C\xf3digo Penal",!1,1,C.cSw,"A mesma conduta, em datas diferentes. Imagine vender o produto X. Em janeiro ela ainda n\xe3o era crime. Em fevereiro, uma lei nova passa a defini-la como crime.",w,w,w,"Anterioridade da lei")}}
B.aVj.prototype={
A(d){var w=this.c,v=x.p
return A.x(A.a([C.fqD,D.J,new B.TX(A.a([B.lD(P.jn,w,D.ck,"Se a lei j\xe1 existia antes do fato, a puni\xe7\xe3o pode ocorrer normalmente. O art. 1\xba s\xf3 barra crime ou pena criados depois da conduta.","Anterioridade n\xe3o \xe9 impunidade"),B.lD(D.bV,w,Ar.nU,"Conduta parecida com a proibida, mas fora do texto da lei, n\xe3o vira crime por semelhan\xe7a. Punir por analogia em preju\xedzo da pessoa \xe9 proibido.","Analogia prejudicial n\xe3o cria crime"),B.lD(D.cq,w,D.v6,"Reprova\xe7\xe3o moral, costume, not\xedcia, vontade da autoridade ou semelhan\xe7a com outro crime n\xe3o substituem a lei anterior.","O que n\xe3o basta"),B.lD(O.bF,w,C.a3V,"Lei posterior mais favor\xe1vel pode alcan\xe7ar fato antigo pelo art. 2\xba. Lei posterior mais grave, nunca, porque isso quebra a anterioridade.","Favor\xe1vel volta, grave n\xe3o volta")],v),null)],v),D.as,C.fit,D.d,D.e,0,D.j)}}
B.aqu.prototype={
A(d){var w=this.c,v=x.p
return A.x(A.a([C.fqF,D.J,new B.TX(A.a([B.lD(D.bV,w,D.c8,"Crime e pena s\xf3 existem quando uma lei os prev\xea. Autoridade, costume e reprova\xe7\xe3o moral n\xe3o criam crime.","Legalidade"),B.lD(D.bZ,w,D.kN,"A lei precisa existir antes da conduta. Lei criada depois n\xe3o transforma o fato antigo em crime.","Anterioridade"),B.lD(D.cq,w,D.bW,"\xc9 a pena prevista na lei para aquele crime, com a esp\xe9cie e os limites que podem ser aplicados.","Comina\xe7\xe3o legal"),B.lD(O.bF,w,C.brk,"\xc9 a lei que j\xe1 definia a conduta como crime e previa a pena quando a pessoa agiu ou deixou de agir.","Lei anterior"),B.lD(A_.ib,w,D.k7,"\xc9 a a\xe7\xe3o ou a omiss\xe3o da pessoa. \xc9 a data do fato que decide qual lei pode ser usada contra ela.","Fato"),B.lD(P.jn,w,D.ck,"\xc9 a consequ\xeancia prevista para o crime. Ela tamb\xe9m precisa estar na lei antes do fato, n\xe3o basta o crime existir.","Pena")],v),null)],v),D.as,C.fma,D.d,D.e,0,D.j)}}
B.aPo.prototype={
A(d){var w="Anterioridade",v=this.c
return A.x(A.a([C.aAx,D.J,B.Tg("Sem lei, falha a legalidade. Com lei s\xf3 depois do fato, falha a anterioridade.",D.bZ,D.bV,v,"O que cada uma exige?","Essa lei precisa existir antes da a\xe7\xe3o ou da omiss\xe3o.","Precisa existir lei definindo o crime e prevendo a pena.",w,"Legalidade"),D.z,B.Tg("Uma parte diz o que \xe9 proibido. A outra diz qual puni\xe7\xe3o j\xe1 estava prevista.",O.bF,D.cq,v,"O que a lei anterior precisa dizer?","Prever a consequ\xeancia e os limites da puni\xe7\xe3o que podem ser aplicados.","Descrever a conduta proibida com clareza suficiente para a pessoa saber o que n\xe3o pode fazer.","Cominar a pena","Definir o crime"),D.z,B.Tg("A anterioridade impede a volta prejudicial. Lei posterior favor\xe1vel segue a regra pr\xf3pria do art. 2\xba.",D.bV,D.bZ,v,"Qual \xe9 a rela\xe7\xe3o entre elas?","\xc9 a consequ\xeancia: lei nova mais grave n\xe3o volta para alcan\xe7ar fato antigo.","\xc9 a exig\xeancia de entrada: a lei penal precisa vir antes do fato.","Irretroatividade prejudicial",w),D.z,B.Tg("Interpretar fica dentro do texto. Analogia prejudicial sai dele para punir, e isso o art. 1\xba n\xe3o permite.",A_.ib,P.jn,v,"Onde termina o texto da lei?","Procura o sentido poss\xedvel dentro das palavras que a lei realmente usou.","Cria proibi\xe7\xe3o por semelhan\xe7a com outro crime, mesmo quando a conduta ficou fora do texto.","Interpreta\xe7\xe3o do texto","Analogia prejudicial")],x.p),D.as,C.fnC,D.d,D.e,0,D.j)}}
B.aO_.prototype={
A(d){var w=this,v=null,u=A.r(20),t=A.ai(D.f.j(0.09),1),s=A.d(w.d,v,v,v,v,v,C.ax_,v,v,v),r=A.d9(new B.c7Q(w)),q=D.o.j(0.12),p=A.r(14),o=A.ai(D.o.j(0.38),1),n=x.p
return A.v(v,A.x(A.a([s,D.z,r,D.z,A.v(v,A.F(A.a([C.btD,A6.j3,A.a1(F.ju(w.z,v,v,A.ae(v,v,D.f,v,v,v,v,v,v,v,v,w.c,v,v,D.q,v,1.45,!0,v,v,v,v,v,v,v,v),v),1)],n),D.n,v,D.d,D.e,0,v),D.h,v,v,new A.t(q,v,o,p,v,v,D.l),v,v,v,v,D.uD,v,v,v)],n),D.as,v,D.d,D.e,0,D.j),D.h,v,v,new A.t(D.y,v,t,u,v,v,D.l),v,v,v,v,D.ad,v,v,v)}}
B.alk.prototype={
A(d){var w=this,v=null,u=w.f,t=u.j(0.1),s=A.r(16),r=A.ai(u.j(0.38),1)
return A.v(v,A.x(A.a([A.d(w.d,v,v,v,v,v,A.ae(v,v,u,v,v,v,v,v,v,v,v,16,v,v,D.q,v,1.3,!0,v,v,v,v,v,v,v,v),v,v,v),D.dM,F.ju(w.e,v,v,A.ae(v,v,L.kB,v,v,v,v,v,v,v,v,w.c,v,v,D.q,v,1.45,!0,v,v,v,v,v,v,v,v),v)],x.p),D.n,v,D.d,D.e,0,D.j),D.h,v,v,new A.t(t,v,r,s,v,v,D.l),v,v,v,v,D.bb,v,v,v)},
gaq(){return this.d}}
B.b2J.prototype={
A(d){var w=null
return A.v(D.v,C.eub,D.h,w,w,new A.t(D.y,w,A.ai(D.f.j(0.16),1),w,w,w,D.af),w,38,w,w,w,w,w,38)}}
B.Mt.prototype={
A(d){var w=this,v=null,u=A.a([D.o.j(0.24),H.lg],x.W),t=A.r(22),s=A.ai(D.o.j(0.42),1),r=D.o.j(0.18),q=A.r(14),p=x.p
return A.v(v,A.x(A.a([A.F(A.a([A.v(v,A.am(w.c,D.bV,v,v,v,23),D.h,v,v,new A.t(r,v,v,q,v,v,D.l),v,42,v,v,v,v,v,42),D.U,A.a1(A.d(w.d,v,v,v,v,v,C.wJ,v,v,v),1)],p),D.i,v,D.d,D.e,0,v),D.a8,A.d(w.e,v,v,v,v,v,C.UD,v,v,v),D.M,A.d(w.f,v,v,v,v,v,C.awB,v,v,v)],p),D.n,v,D.d,D.e,0,D.j),D.h,v,v,new A.t(v,v,s,t,v,new A.aZ(D.aI,D.b2,D.O,u,v,v),D.l),v,v,v,v,D.ee,v,v,v)},
gaq(){return this.e}}
B.TX.prototype={
A(d){return A.d9(new B.cpq(this))}}
B.aNj.prototype={
A(d){var w,v,u,t,s=this,r=null,q=A.r(20),p=D.f.j(0.09)
p=A.ai(p,1)
w=s.e
v=w.j(0.16)
u=A.r(12)
t=x.p
return A.v(r,A.x(A.a([A.F(A.a([A.v(r,A.am(s.d,w,r,r,r,21),D.h,r,r,new A.t(v,r,r,u,r,r,D.l),r,38,r,r,r,r,r,38),BX.q_,A.a1(new A.B(G.nG,A.d(s.f,r,r,r,r,r,C.e4L,r,r,r),r),1)],t),D.n,r,D.d,D.e,0,r),BW.Im,F.ju(s.r,r,r,A.ae(r,r,L.kB,r,r,r,r,r,r,r,r,s.c,r,r,D.q,r,1.5,!0,r,r,r,r,r,r,r,r),r)],t),D.n,r,D.d,D.e,0,D.j),D.h,r,r,new A.t(H.lg,r,p,q,r,r,D.l),r,r,r,r,D.ad,r,r,r)},
gaq(){return this.f}}
B.ajK.prototype={
A(d){if(A.ad(d,D.ak,x.w).w.ax)return this.c
return A.fp(new B.ccT(),this.c,D.aw,D.eG,null,null,new A.aL(0,1,x.b),x.i)}}
B.a0T.prototype={
P(){return"TipoResumoArtigo."+this.b}}
B.St.prototype={
J(){return new B.b12(C.az5)}}
B.b12.prototype={
ga_c(){var w=this.a.e,v=D.b.q(A.a5(w,"Art.",""))
return D.b.S(v.toLowerCase(),"art")?this.a.e:"Art. "+v},
A(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.e
if(n===$){w=p.a
v=w.c
u=w.d
t=w.e
s=w.f
r=E.et8(w.r,v,t,u,w.w,s)
p.e!==$&&A.aW()
p.e=r
n=r}w=x.p
v=A.a1(A.x(A.a([C.eip,D.cz,A.d(p.a.c+" \xb7 "+p.ga_c(),o,1,D.x,o,o,D.i_,o,o,o)],w),D.n,o,D.d,D.e,0,D.j),2)
u=D.f.j(0.06)
t=A.r(999)
s=A.ai(D.f.j(0.12),1)
t=A.F(A.a([new A.dV(new B.dCc(d),"Voltar",o),v,new A.bR(1,D.ap,A.v(o,A.d(n.z,o,1,D.x,o,o,B1.AN,o,o,o),D.h,o,o,new A.t(u,o,s,t,o,o,D.l),o,o,o,o,Am.fw,o,o,o),o)],w),D.i,o,D.d,D.e,0,o)
s=A.dp(A.F(A.a([p.ag6(C.az5,A2.im,"Conceitual","Conceito e partes",D.cF),D.N,p.ag6(C.exO,D.mp,"Feynman","Explique simples",D.ar),D.N,p.ag6(C.exP,Z.EL,"Cornell","Perguntas e notas",D.bl)],w),D.i,o,D.d,D.e,0,o),o,D.E,o,o,o,o,!1,D.a9)
v=A.ad(d,D.ak,x.w).w.ax?D.Z:D.jr
u=p.d
switch(u.a){case 0:q=new B.aYB(n,p.ga_c(),o)
break
case 1:q=new B.aYD(n,p.ga_c(),o)
break
case 2:q=new B.aYC(n,p.a.c,p.ga_c(),o)
break
default:q=o}return A.bD(o,D.L,A.cp(!0,A.x(A.a([new A.B(C.a21,t,o),new A.B(C.b6G,s,o),A.a1(new A.fb(new A.hh(q,new A.z(u,x.hy)),v,o,D.aw,D.hw,new B.dCd(),A.hW(),o),1)],w),D.i,o,D.d,D.e,0,D.j),D.W,!0),o,o,o)},
ag6(d,e,f,g,h){var w,v,u,t,s=null,r=this.d===d,q=A.r(18),p=this.c
p.toString
p=A.ad(p,D.ak,x.w).w.ax?D.Z:A0.dU
w=r?h:H.lg
v=A.r(18)
u=A.ai(r?h:D.f.j(0.1),1)
t=x.p
return A.b4(s,!0,s,A.aG(!1,q,!0,A.i2(s,A.F(A.a([A.am(e,D.f,s,s,s,20),D.N,A.x(A.a([A.d(f,s,s,s,s,s,C.eeE,s,s,s),D.aO,A.d(g,s,s,s,s,s,A.ae(s,s,D.f.j(0.78),s,s,s,s,s,s,s,s,11,s,s,s,s,1.05,!0,s,s,s,s,s,s,s,s),s,s,s)],t),D.n,s,D.d,D.e,0,D.j)],t),D.i,s,D.d,D.F,0,s),D.h,s,D.aw,new A.t(w,s,u,v,s,s,D.l),p,s,s,s,s,C.b62,s,s),s,!0,s,s,s,s,new A.z("resumo-artigo-tipo-"+d.b,x.O),s,s,s,s,s,s,new B.dCb(this,d),s,s,s,s,s,s,s),!1,s,s,s,s,!1,s,!1,s,s,s,s,s,s,s,s,s,s,s,s,"Resumo "+f+", "+g,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,r,s,s,s,s,s,s,s,D.S,s)}}
B.aYB.prototype={
A(d){var w,v,u,t,s,r,q,p=null,o=A.r(26),n=A.ai(D.cF.j(0.55),1),m=this.c,l=x.p
o=A.a([new E.qY(A.v(p,A.x(A.a([C.ekP,D.a_,A.d(m.a,p,p,p,p,p,C.e8_,p,p,p),D.ai,A.d(this.d,p,p,p,p,p,C.ebG,p,p,p),D.by,A.d(m.b,p,p,p,p,p,C.e4H,p,p,p),D.a_,A.d(m.c,p,p,p,p,p,A.ae(p,p,D.f.j(0.78),p,p,p,p,p,p,p,p,15,p,p,p,p,1.5,!0,p,p,p,p,p,p,p,p),p,p,p)],l),D.n,p,D.d,D.e,0,D.j),D.h,p,p,new A.t(p,p,n,o,p,C.c3r,D.l),p,p,p,p,D.ao,p,p,p),0,p),D.cS,C.fwV,D.z],l)
for(n=m.d,w=0;w<n.length;w=v){v=w+1
D.c.v(o,A.a([new E.qY(new B.ahX(v,n[w],D.cF,p),w,p),D.a_],l))}n=m.r
if(n.length!==0){u=A.a([D.z,C.fwW,D.z],l)
for(t=n.length,s=0;s<n.length;n.length===t||(0,A.J)(n),++s){r=n[s]
D.c.v(u,A.a([new B.a1X(r.a,r.b,D.cF,p),D.a_],l))}D.c.v(o,u)}n=m.w
if(n.length!==0){m=A.a([D.z,C.fwY,D.z],l)
for(u=n.length,s=0;s<n.length;n.length===u||(0,A.J)(n),++s){q=n[s]
D.c.v(m,A.a([new B.a1X(q.a,q.b,D.ar,p),D.a_],l))}D.c.v(o,m)}return A.bu(!0,p,o,p,C.fgK,C.a1p,p,p,D.B,!1)}}
B.aYD.prototype={
A(d){var w,v,u,t,s=null,r=A.r(8),q=A.ai(D.a1,1),p=x.p,o=A.F(A.a([A.v(s,C.epz,D.h,s,s,new A.t(D.be,s,s,A.r(999),s,s,D.l),s,s,s,s,Aa.kJ,s,s,s),D.bJ,A.d(this.d,s,s,s,s,s,H.awY,s,s,s)],p),D.i,s,D.d,D.e,0,s),n=this.c,m=A.d("Explique "+n.a.toLowerCase()+" como se fosse para uma crian\xe7a",s,s,s,s,s,C.e9h,s,s,s),l=A.r(18),k=A.ai(D.a1,1)
r=A.a([new E.qY(A.v(s,A.x(A.a([o,D.by,m,D.J,A.v(s,A.d("\u201c"+n.b+"\u201d",s,s,s,s,s,C.e5q,s,s,s),D.h,s,s,new A.t(Z.jZ,s,k,l,s,s,D.l),s,s,s,s,D.ad,s,s,1/0),D.a8,A.d(n.c,s,s,s,s,s,C.e2M,s,s,s)],p),D.n,s,D.d,D.e,0,D.j),D.h,s,s,new A.t(D.y,s,q,r,C.cVm,s,D.l),s,s,s,s,D.ao,s,s,s),0,s),D.cS,C.fwX,D.z],p)
for(q=n.e,w=0;w<q.length;w=v){v=w+1
D.c.v(r,A.a([new E.qY(new B.ahX(v,q[w],D.ar,s),w,s),D.a_],p))}r.push(D.z)
q=A.r(22)
o=A.ai(D.ar.j(0.45),1)
r.push(A.v(s,A.x(A.a([C.dQw,D.z,A.d(n.x,s,s,s,s,s,C.e51,s,s,s),D.ai,A.d(n.y,s,s,s,s,s,A.ae(s,s,D.f.j(0.82),s,s,s,s,s,s,s,s,15,s,s,s,s,1.52,!0,s,s,s,s,s,s,s,s),s,s,s)],p),D.n,s,D.d,D.e,0,D.j),D.h,s,s,new A.t(C.aY9,s,o,q,s,s,D.l),s,s,s,s,D.ee,s,s,s))
q=n.w
if(q.length!==0){o=A.a([D.cS,C.fwU,D.z],p)
for(n=q.length,u=0;u<q.length;q.length===n||(0,A.J)(q),++u){t=q[u]
D.c.v(o,A.a([new B.a1X(t.a,t.b,D.ar,s),D.a_],p))}D.c.v(r,o)}r.push(D.M)
r.push(A.v(s,C.eou,D.h,s,s,new A.t(G.xB,s,s,A.r(18),s,s,D.l),s,s,s,s,D.ad,s,s,s))
return A.bu(!0,s,r,s,C.fnD,C.a1p,s,s,D.B,!1)}}
B.aYC.prototype={
A(d){var w,v,u=this,t=null,s=A.b8(0,A.v(t,t,D.h,B0.m8.j(0.65),t,t,t,t,t,t,t,t,t,1),t,t,34,t,0,t),r=A.v(t,C.esn,D.h,t,t,new A.t(D.jX,t,t,A.r(6),t,t,D.l),t,t,t,t,Aa.kJ,t,t,t),q=A.r(999),p=u.c,o=p.b,n=u.e,m=x.p
q=A.a1(A.x(A.a([A.v(t,A.d(p.a,t,t,t,t,t,C.e2Z,t,t,t),D.h,t,t,new A.t(D.cN,t,t,q,t,t,D.l),t,t,t,t,C.b7w,t,t,t),D.z,A.d(o,t,t,t,t,t,C.e8U,t,t,t),D.M,A.d(u.d+" \xb7 "+n,t,t,t,t,t,C.e7m,t,t,t)],m),D.n,t,D.d,D.e,0,D.j),1)
w=A.r(999)
v=A.ai(D.jX,1)
q=A.F(A.a([q,D.U,A.v(D.v,A.d(D.b.q(A.a5(n,"Art.","")),t,1,t,t,t,C.e9_,t,t,t),D.h,t,t,new A.t(AD.jk,t,v,w,t,t,D.l),t,36,t,t,t,t,t,44)],m),D.n,t,D.d,D.e,0,t)
n=A.d9(new B.cKM(u))
w=A.r(14)
v=A.ai(D.a1,1)
return A.bu(!0,t,A.a([new E.qY(A.v(t,new A.aK(D.Q,t,D.Y,D.t,A.a([s,new A.B(C.b97,A.x(A.a([new A.bK(D.a2,t,t,r,t),D.J,q,D.cS,AH.k3,D.a8,n,AH.k3,D.J,A.v(t,A.x(A.a([C.ejq,D.M,A.d(o+" "+p.c,t,t,t,t,t,C.e4v,t,t,t)],m),D.n,t,D.d,D.e,0,D.j),D.h,t,t,new A.t(Z.jZ,t,v,w,t,t,D.l),t,t,t,t,D.ad,t,t,t)],m),D.as,t,D.d,D.e,0,D.j),t)],m),t),D.h,t,t,C.aLH,t,t,C.flz,t,t,t,t,1/0),0,t)],m),t,C.ffs,C.b5H,t,t,D.B,!1)}}
B.aTk.prototype={
A(d){var w=null,v=this.d,u=x.p,t=A.F(A.a([A.v(D.v,A.d(""+this.c,w,w,w,w,w,C.e5p,w,w,w),D.h,w,w,AD.tX,w,24,w,w,w,w,w,24),D.N,A.a1(A.d(v.a,w,w,w,w,w,C.efB,w,w,w),1)],u),D.n,w,D.d,D.e,0,w),s=A.d(v.b,w,w,w,w,w,C.e9t,w,w,w)
return A.v(w,this.e?A.F(A.a([A.a1(t,4),Au.tg,A.a1(s,8)],u),D.n,w,D.d,D.e,0,w):A.x(A.a([t,D.dM,new A.B(C.b92,s,w)],u),D.n,w,D.d,D.e,0,D.j),D.h,w,w,C4.BR,w,w,w,w,D.cn,w,w,w)}}
B.Na.prototype={
A(d){var w=null
return A.F(A.a([A.am(this.c,this.e,w,w,w,21),D.N,A.a1(A.d(this.d,w,w,w,w,w,C.e7z,w,w,w),1)],x.p),D.i,w,D.d,D.e,0,w)},
gaq(){return this.d}}
B.ahX.prototype={
A(d){var w=null,v=A.r(20),u=A.ai(D.f.j(0.08),1),t=this.d,s=x.p
return A.v(w,A.F(A.a([A.v(D.v,A.d(""+this.c,w,w,w,w,w,D.h5,w,w,w),D.h,w,w,new A.t(this.e,w,w,w,w,w,D.af),w,34,w,w,w,w,w,34),D.U,A.a1(A.x(A.a([A.d(t.a,w,w,w,w,w,C1.J0,w,w,w),D.ai,A.d(t.b,w,w,w,w,w,A.ae(w,w,D.f.j(0.78),w,w,w,w,w,w,w,w,14.5,w,w,w,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w)],s),D.n,w,D.d,D.e,0,D.j),1)],s),D.n,w,D.d,D.e,0,w),D.h,w,w,new A.t(D.y,w,u,v,w,w,D.l),w,w,w,w,D.ad,w,w,w)}}
B.a1X.prototype={
A(d){var w=null,v=this.e,u=v.j(0.1),t=A.r(18),s=A.ai(v.j(0.32),1)
return A.v(w,A.x(A.a([A.d(this.c,w,w,w,w,w,A.ae(w,w,v,w,w,w,w,w,w,w,w,15.5,w,w,D.q,w,1.25,!0,w,w,w,w,w,w,w,w),w,w,w),D.ai,A.d(this.d,w,w,w,w,w,A.ae(w,w,D.f.j(0.82),w,w,w,w,w,w,w,w,14.5,w,w,w,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),D.n,w,D.d,D.e,0,D.j),D.h,w,w,new A.t(u,w,s,t,w,w,D.l),w,w,w,w,D.ad,w,w,1/0)},
gaq(){return this.c}}
B.kB.prototype={
aSo(d,e,f){var w=this,v=e==null?w.d:e
return new B.kB(w.a,w.b,w.c,v,w.e,w.f,d,f)},
c27(d,e){return this.aSo(d,null,e)},
M4(){var w,v=this,u=v.d,t=C.RA.h(0,u)
if(t==null)t="rgba(253, 230, 138, 0.30)"
w=v.r
return A.a6(["lineIndex",v.a,"startOffset",v.b,"endOffset",v.c,"text",v.e,"color",t,"corNome",u,"origem",v.f,"anotacao",w,"annotation",w,"tags",v.w],x.N,x.z)}}
B.avQ.prototype={
P(){return"AcaoGavetaGrifoVacatio."+this.b}}
B.ae8.prototype={}
B.Pu.prototype={
J(){return new B.akE(new A.cq(D.aX,$.aA()))}}
B.akE.prototype={
gaf1(){var w,v=this.d
if(v===$){w=this.a.c
v=this.d=new A.cq(new A.eu(w.r,D.dE,D.cu),$.aA())}return v},
gaBI(){var w=this.f
return w===$?this.f=this.a.c.d:w},
gJV(){var w,v=this.r
if(v===$){w=A.I(this.a.c.w,x.N)
this.r=w
v=w}return v},
m(){var w=this.gaf1(),v=$.aA()
w.a4$=v
w.Y$=0
w=this.e
w.a4$=v
w.Y$=0
this.Z()},
a2M(d){var w,v,u,t,s=this,r=A.I(s.gJV(),x.N)
for(w=d.split(","),v=w.length,u=0;u<v;++u){t=D.b.q(w[u])
if(t.length!==0&&!D.c.aN(r,new B.coU(t)))r.push(t)}s.l(new B.coV(s,r))
s.e.cm(0,D.bO)},
gaCL(){var w=this,v=w.a.c,u=w.gaBI()
return v.aSo(D.b.q(w.gaf1().a.a),u,w.gJV())},
A(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=x.w,d=A.ad(a2,D.X,e).w.a.a,a0=d<430?d*0.94:430,a1=C.mJ.h(0,g.gaBI())
if(a1==null)a1=C.Mc
w=x.p
v=A.F(A.a([A.v(f,C.buE,D.h,f,f,new A.t(a1.j(0.9),f,f,A.r(13),f,f,D.l),f,42,f,f,f,f,f,42),D.U,C.baz,A.bd(f,f,f,f,D.hW,f,f,new B.coZ(a2),f,f,f,"Fechar",f)],w),D.i,f,D.d,D.e,0,f)
u=A.r(16)
t=A.ai(D.f.j(0.14),1)
s=D.b.q(g.a.c.e)
u=A.v(f,A.d(s.length===0?"Trecho grifado":s,f,f,f,f,f,C.e6S,f,f,f),D.h,f,f,new A.t(a1,f,t,u,f,f,D.l),f,f,f,f,D.bb,f,f,f)
t=A.a([],w)
for(s=C.mJ.gc0(C.mJ),s=s.gU(s),r=x.O;s.t();){q=s.gC(s)
p=q.a
o=q.b.j(0.95)
n=g.f
m=(n===$?g.f=g.a.c.d:n)===p?D.f:D.f.j(0.28)
n=g.f
if(n===$){n=g.f=g.a.c.d
l=n}else l=n
k=new A.av(m,n===p?3:1,D.D,-1)
m=l===p?C.bwq:f
t.push(new A.B(AN.a0E,A.aG(!1,f,!0,A.v(f,m,D.h,f,f,new A.t(o,f,new A.br(k,k,k,k),f,f,f,D.af),f,40,f,f,f,f,f,40),D.b8,!0,f,f,f,f,new A.z("gaveta-grifo-cor-"+p,r),f,f,f,f,f,f,new B.cp_(g,q),f,f,f,f,f,f,f),f))}u=A.a([u,D.aR,C.eqo,D.a_,A.F(t,D.i,f,D.d,D.e,0,f),D.cS,C.ayG,D.a_,A.d5(f,D.u,!0,f,!0,D.t,f,A.d7(),g.gaf1(),f,f,f,f,f,2,A.en(f,new A.cb(4,A.r(16),new A.av(D.f.j(0.14),1,D.D,-1)),f,f,f,f,f,f,!0,new A.cb(4,A.r(16),new A.av(D.f.j(0.14),1,D.D,-1)),f,f,f,f,f,D.y,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,"Escreva o que voc\xea quer lembrar...",f,f,f,f,f,f,f,f,f,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),D.E,!0,f,f,!0,f,!1,f,D.aT,f,f,f,C.fec,f,f,f,f,f,9,5,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,D.ao,f,f,f,f,f,f,f,f,f,f,f,f,!0,D.ag,f,C.e0b,f,f,f,f),D.cS,C.ejb,D.a_],w)
if(g.gJV().length!==0){t=A.a([],w)
for(s=g.gJV(),r=s.length,j=0;j<s.length;s.length===r||(0,A.J)(s),++j){i=s[j]
t.push(new B.aCq(A.d(i,f,f,f,f,f,f,f,f,f),new B.cp0(g,i),f))}D.c.v(u,A.a([A.cH(D.aH,t,D.b1,f,8,8),D.z],w))}u.push(A.F(A.a([A.a1(A.d5(f,D.u,!1,f,!0,D.t,f,A.d7(),g.e,f,f,f,f,f,2,A.en(f,new A.cb(4,A.r(16),new A.av(D.f.j(0.14),1,D.D,-1)),f,f,f,f,f,f,!0,new A.cb(4,A.r(16),new A.av(D.f.j(0.14),1,D.D,-1)),f,f,f,f,f,D.y,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,"Nova tag",f,f,f,f,f,f,f,f,f,f,!0,!0,!1,f,C.bz7,f,f,f,f,f,f,f,f,f,f,f,f,f),D.E,!0,f,f,!0,f,!1,f,D.aT,f,f,f,C.fje,f,f,f,f,f,1,f,f,!1,"\u2022",f,f,f,g.gbE4(),f,!1,f,f,!1,f,!0,f,D.ao,f,f,f,f,f,f,f,f,f,f,f,f,!0,D.ag,f,D.b0,f,D.AB,f,f),1),D.ah,B4.Bk(Cj.ET,C.fgd,new B.cp1(g),"Adicionar tag",f)],w),D.i,f,D.d,D.e,0,f))
u.push(D.z)
t=A.a([],w)
for(j=0;j<4;++j){h=C.cwc[j]
if(!D.c.aN(g.gJV(),new B.cp2(h)))t.push(C6.HX(f,f,f,A.d(h,f,f,f,f,f,f,f,f,f),f,new B.cp3(g,h),f,f,f))}u.push(A.cH(D.aH,t,D.b1,f,8,8))
u=A.a1(A.bu(!0,f,u,f,f,Bt.Nw,f,f,D.B,!1),1)
e=A.ad(a2,D.fq,e).w
t=D.f.j(0.1)
return new A.bK(D.aE,f,f,A.b3(!1,D.H,!0,C.aI3,new A.a9(a0,1/0,A.cp(!0,A.x(A.a([new A.B(C.b84,v,f),u,A.v(f,A.F(A.a([new A.bR(1,D.ap,new A.cM(D.aV,D.a2,D.h,A.nM(Ck.EV,C.fe9,C.elv,new B.cp4(g,a2),A.hU(f,f,f,f,f,f,f,f,f,f,f,D.dR,f,f,f,f,f,D.f4,f,f,f,f,f,f,f,f)),f),f),D.bJ,new A.bR(1,D.ap,new A.cM(D.aV,D.v,D.h,A.ds(B5.Vv,f,f,f,new B.cp5(a2),f,A.hU(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,D.f4,f,f,f,f,f,f,f,f)),f),f),D.N,new A.bR(1,D.ap,new A.cM(D.aV,D.aE,D.h,W.dd(BF.pr,C.fh3,Cb.Jq,new B.cp6(g,a2),f),f),f)],w),D.i,f,D.d,D.e,0,f),D.h,f,f,new A.t(f,f,new A.br(new A.av(t,1,D.D,-1),D.A,D.A,D.A),f,f,f,D.l),f,f,f,f,new A.P(16,12,16,14+e.f.d),f,f,f)],w),D.i,f,D.d,D.e,0,D.j),D.W,!0),f),D.a0,D.L,24,C.fmc,f,f,f,f,D.T),f)}}
B.Fe.prototype={}
B.aEc.prototype={}
B.agp.prototype={
J(){return new B.aqF(A.a([],x.fR),Z.adi,C.cB1)}}
B.aqF.prototype={
ag0(d){var w,v
for(w=this.d,v=x.C;w.length<=d;)w.push(new A.cg(null,v))
return w[d]},
aI(d){var w=this
w.aS(d)
if(!w.a.w){w.x=w.w=w.r=null
w.z=!1}},
m(){var w=this.Q
if(w!=null)w.V(0)
this.Z()},
aJF(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h={}
if(j.e.length===0)return i
h.a=-1
for(w=d.b,v=x.gx,u=i,t=1/0,s=0;r=j.e,s<r.length;++s){r=j.ag0(s)
r=$.aM.b_$.x.h(0,r)
q=v.a(r==null?i:r.gaA())
if(q==null||q.fy==null)continue
r=A.e_(q.bV(0,i),D.G)
p=q.fy
if(p==null)p=A.az(A.aX("RenderBox was not laid out: "+A.aB(q).p(0)+"#"+A.dE(q)))
r=r.b
p=r+p.b
if(w<r)o=r-w
else o=w>p?w-p:0
if(o<t){h.a=s
u=q
t=o}}w=h.a
if(w<0||u==null)return i
n=B.a5m(r[w].a)
w=h.a
m=w===0?j.a.d.length+3:0
w=j.f[w]
v=x.k
r=A.a([],v)
if(h.a===0)D.c.v(r,A.a([A.bB(i,i,i,i,i,i,i,i,i,C.UB,j.a.d),C.awf],v))
v=j.e[h.a]
p=j.a.r
l=A.a2(p).i("V<1>")
p=A.I(new A.V(p,new B.dIh(h),l),l.i("L.E"))
D.c.v(r,B.ebs(v.a,D.bV,p))
w=A.bB(r,i,i,i,i,i,i,i,i,w,i)
v=j.c.a0(x.in).w
r=j.c
r.toString
r=A.bO(r,D.bq)
r=r==null?i:r.gbU()
k=A.l5(i,D.c3,i,i,i,w,D.ag,v,i,r==null?D.aM:r,D.bE)
k.Fk(u.gO(0).a)
return new A.aWZ(D.m.K(k.fJ(u.fs(d)).a-m,0,n.length),h.a)},
aOL(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=j.r,h=j.w
if(i==null||h==null)return C.cB2
w=h.b
v=i.b
if(w>=v)w=w===v&&h.a<i.a
else w=!0
if(w){u=i
t=h}else{u=h
t=i}s=new B.dIi()
r=A.a([],x.aF)
q=t.b
w=u.b
p=t.a
o=u.a
n=q
for(;;){if(!(n<=w&&n<j.e.length))break
m=B.a5m(j.e[n].a)
l=n===q?p:0
k=n===w?o:m.length
v=m.length
for(;;){if(!(l>0&&l<v&&s.$1(m[l-1])&&s.$1(m[l])))break;--l}for(;;){if(!(k>0&&k<v&&s.$1(m[k-1])&&s.$1(m[k])))break;++k}if(k>l&&D.b.q(D.b.a_(m,l,k)).length!==0)r.push(new A.anp([k,l,n,D.b.a_(m,l,k)]));++n}return r},
bMW(){var w,v,u,t,s=A.a([],x.Z)
for(w=this.aOL(),v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){t=w[u].a
s.push(new B.kB(t[2],t[1],t[0],this.a.y,t[3],"manual","",D.u))}return s},
bF6(){var w=this
w.y=w.x=w.w=w.r=null
w.z=!1},
bli(d){var w,v=this,u=v.a.w
if(!u||v.x!=null)return
w=v.aJF(d.gbD(d))
if(w==null)return
v.l(new B.dI7(v,d,w))},
blk(d){var w,v,u,t=this
if(d.gcp()!==t.x)return
w=t.y
v=w!=null&&d.gbD(d).an(0,w).gdw()>10
u=t.aJF(d.gbD(d))
if(u==null&&!v)return
t.l(new B.dI8(t,v,u))},
blm(d){var w,v,u,t=this
if(d.gcp()!==t.x)return
w=t.aOL()
v=t.z
t.l(t.gaHb())
if(w.length===0)return
if(v)t.a.z.$1(w)
else{t.a.toString
u=D.c.gN(w).a
t.a.x.$4(u[2],u[1],u[0],u[3])}},
blg(d){if(d.gcp()!==this.x)return
this.l(this.gaHb())},
a2B(d,e){return this.bDq(d,e)},
bDq(d,e){var w=0,v=A.m(x.H),u,t=this,s,r
var $async$a2B=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:s=t.ag0(e)
r=$.aM.b_$.x.h(0,s)
if(r==null){w=1
break}t.l(new B.dIa(t,d,e))
s=t.Q
if(s!=null)s.V(0)
t.Q=A.cD(D.qT,new B.dIb(t))
s=t.c.qk(x.w)
s=s==null?null:s.w.ax
w=3
return A.b(A.tF(r,0.18,D.iy,D.aw,s===!0?D.Z:D.dH),$async$a2B)
case 3:case 1:return A.k(u,v)}})
return A.l($async$a2B,v)},
axG(d){var w,v,u=null,t={}
t.a=this.at
w=this.a
if(w.Q>=0){v=t.a=0
for(;v<d.length;++v)if(w.Q>=d[v].a)t.a=v}return new A.a9(u,36,Bo.h2(!0,u,u,new B.dI5(t,this,d),d.length,u,u,D.fH,u,D.a9,new B.dI6(),!1),C.fgF)},
A(b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0=e.a,a1=a0.c,a2=a0.d,a3=a0.e,a4=a0.f,a5=a0.r,a6=a0.Q,a7=a0.as,a8=e.e=S.Vp(a1,a4),a9=new B.dIn(a8,A.ae(d,d,D.f,d,d,d,d,d,"Barlow",d,d,a3,d,d,D.q,d,1.8,!0,d,d,d,d,d,d,d,d),a3,a6)
a0=A.a([],x.dg)
for(w=0;w<a8.length;++w)a0.push(a9.$1(w))
e.f=a0
v=e.bMW()
a0=x.p
u=A.a([],a0)
if(B.era(a1)){t=D.bU.j(0.2)
s=A.r(999)
if(B.era(a1)){r=A.U("[([]\\s*Vetad[oa]",!1,!1,!1,!1)
r=r.b.test(a1)}else r=!1
D.c.v(u,A.a([A.v(d,A.d(r?"Dispositivo vetado":"Dispositivo revogado",d,d,d,d,d,C.ees,d,d,d),D.h,d,d,new A.t(t,d,d,s,d,d,D.l),d,d,d,d,Aa.kJ,d,d,d),D.z],a0))}for(w=0;w<a8.length;++w){t=e.a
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
m=new A.ao(12,12)
if(!p||w===e.as)l=D.o
else l=a8[w].b===Z.az4?D.o.j(0.3):D.K
p=!p||w===e.as?3:2
k=e.ag0(w)
j=a8[w]
s=s?a2:d
u.push(new A.B(new A.P(q,r,0,0),A.i2(d,new A.hh(e.bFr(b0,w,j.a,j.b,s,a9.$1(w),new A.eh(new B.dIm(e,a9,w,a2,a8,a5,v),d)),k),D.h,d,D.ce,new A.t(n,d,new A.br(D.A,D.A,D.A,new A.av(l,p,D.D,-1)),new A.aD(m,m,m,m),d,d,D.l),D.f2,d,d,o,d,D.nL,d,d),t))}i=A.x(u,D.n,d,D.d,D.e,0,D.j)
h=E.etx(a1,a4)
g=h.length===0?i:A.x(A.a([e.axG(h),D.by,i],a0),D.n,d,D.d,D.e,0,D.j)
u=e.a.w
if(!u)return g
f=A.b4(d,d,d,A.q6(D.ij,i,C.ffX,e.gblf(),e.gblh(),d,e.gblj(),d,d,e.gbll()),!1,d,d,d,d,!1,d,!1,d,d,d,d,d,d,d,d,d,d,d,d,"Canetinha de grifo ativa. Passe o dedo sobre o texto para grifar.",d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,D.S,d)
if(h.length===0)return f
return A.x(A.a([e.axG(h),D.by,f],a0),D.n,d,D.d,D.e,0,D.j)},
bFr(d,e,f,g,h,i,j){var w={},v=this.a.w
if(v)return j
w.a=w.b=null
return A.d9(new B.dIg(w,this,f,h,i,e,j))}}
B.aaj.prototype={
A(d){var w=null,v=this.d
return new A.a9(v,v,A.cB(w,w,w,new B.aVq(this.c,this.e,w),D.ay),w)}}
B.aVq.prototype={
ag(d,e){var w,v,u,t,s,r=null,q=e.a/24
d.lf(0,q,q)
w=$.ar()
v=A.aC()
v.r=this.c.gB(0)
v.b=D.aB
v.c=2
v.d=D.b7
v.e=D.c4
u=new B.cEl(d,v)
switch(this.b){case"grade":u.$4(3,3,7,7)
u.$4(14,3,7,7)
u.$4(14,14,7,7)
u.$4(3,14,7,7)
break
case"alvo":for(w=[10,6,2],t=w.length,s=0;s<t;++s)d.aX(AM.t0,w[s],v)
break
case"volume":w=new A.bi(w.r,D.a7,r,r,A.a([],x.v))
w.H(new A.c3(11,5))
w.H(new A.aY(6,9))
w.H(new A.aY(2,9))
w.H(new A.aY(2,15))
w.H(new A.aY(6,15))
w.H(new A.aY(11,19))
w.H(new A.di())
d.b0(w,v)
d.dn(C.dO1,-1.1,2.2,!1,v)
d.dn(C.dO0,-1.1,2.2,!1,v)
break
case"nota":w=new A.bi(w.r,D.a7,r,r,A.a([],x.v))
w.H(new A.c3(16,3))
w.H(new A.aY(5,3))
w.H(new A.ec(3,3,3,5))
w.H(new A.aY(3,19))
w.H(new A.ec(3,21,5,21))
w.H(new A.aY(19,21))
w.H(new A.aY(21,19))
w.H(new A.aY(21,8))
w.H(new A.di())
w.H(new A.c3(15,3))
w.H(new A.aY(15,8))
w.H(new A.aY(21,8))
d.b0(w,v)
break
case"pena":w=new A.bi(w.r,D.a7,r,r,A.a([],x.v))
w.H(new A.c3(20.24,12.24))
w.aR8(C.dkJ,!1,C9.HI)
w.H(new A.aY(5,10.5))
w.H(new A.aY(5,19))
w.H(new A.aY(13.5,19))
w.H(new A.di())
w.H(new A.c3(16,8))
w.H(new A.aY(2,22))
w.H(new A.c3(17.5,15))
w.H(new A.aY(9,15))
d.b0(w,v)
break}},
bj(d){return d.b!==this.b||!d.c.u(0,this.c)}}
B.Qw.prototype={
gnV(){var w=this
return w.a.length!==0||w.b.length!==0||w.c.length!==0||w.d.length!==0},
gaq(){return this.a}}
B.Aw.prototype={
gnV(){return D.c.aN(this.b,new B.bb4())},
gaq(){return this.a}}
B.RY.prototype={
J(){return new B.aph(A.EO(0,1))}}
B.aph.prototype={
a1(){this.a7()
this.a_m()},
m(){this.d.m()
this.Z()},
a_m(){return this.blM()},
blM(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$a_m=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m={}
r.a.toString
q=new B.d_C(r)
m.a=null
t=4
k=m
w=7
return A.b(q.$0(),$async$a_m)
case 7:k.a=e
t=2
w=6
break
case 4:t=3
l=s.pop()
p=A.a3(l)
o=A.al(l)
m.a=C.lX
w=6
break
case 3:w=2
break
case 6:if(r.c==null){w=1
break}r.l(new B.d_D(m,r))
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a_m,v)},
aGB(d){var w=this.e,v=w==null?null:w.b.length
if(v==null)v=0
if(d<0||d>=v)return
w=this.c
w.toString
w=A.ad(w,D.ak,x.w).w.ax?D.Z:D.eG
this.d.zK(d,D.aw,w)},
bKq(d){var w,v,u,t,s,r,q,p=null,o=d.e
if(o.length===0)return
w=$.cR()
v=this.a
u=v.d
v=v.e
t=this.r
s=d.a
if(s.length===0)s="Aula do "+I.fZ(v)
r=this.a
q=r.c
w.kF(A.a([A1.oY(p,p,p,D.o,A4.f8,p,p,!1,p,p,D.co,"aula-artigo:"+u+":"+v+":"+(t+1),!1,!0,p,p,I.fZ(r.e),"Aula do artigo, "+q,D.et,s,D.eO,p,o)],x.I))},
bsW(){var w=null,v=new B.d_E()
return A.bu(!0,w,A.a([v.$1(28),D.a8,v.$1(180),D.a8,v.$1(120)],x.p),w,C.fo_,Aq.r1,w,w,D.B,!1)},
bKp(){var w,v,u,t,s=null,r=this.e,q=r==null,p=q?s:r.c
if(p==null)p=""
if(p.length===0)return
w=$.cR()
v=this.a
u=v.d
v=v.e
q=q?s:r.a.length!==0
r=q===!0?r.a:"Aula do "+I.fZ(v)
q=this.a
t=q.c
w.kF(A.a([A1.oY(s,s,s,D.o,A4.f8,s,s,!1,s,s,D.co,"aula-artigo:"+u+":"+v,!1,!0,s,s,I.fZ(q.e),"Aula do artigo, "+t,D.et,r,D.eO,s,p)],x.I))},
bij(d,e,f){var w,v,u,t,s,r=this,q=null,p=""+e,o=x.O,n=x.p,m=A.a([A.d("P\xe1gina "+(e+1)+" de "+f,q,q,q,q,q,D.AO,q,q,q)],n),l=d.a,k=l.length===0
if(!k)D.c.v(m,A.a([D.M,A.d(l,q,q,q,q,q,C.ebt,q,q,q)],n))
if(e===0){w=r.e
w=w==null?q:w.c.length!==0
w=w===!0}else w=!1
if(w)D.c.v(m,A.a([D.J,new A.bK(D.a2,q,q,W.dd(Ag.k9,C.feq,C.en1,r.gbKo(),A.c_(D.o,q,q,q,q,D.f,q,q,q,q,q,q,q,q)),q)],n))
w=d.d
if(w.length!==0){v=A.r(20)
u=r.c
u.toString
t=x.w
u=A.ad(u,D.X,t).w
s=r.c
s.toString
t=D.m.K(D.k.a6(u.a.a*A.ad(s,D.fc,t).w.b),720,1600)
D.c.v(m,A.a([D.J,A.dO(v,new AG.jj(1.6,new A.oj(w,D.b3,D.v,t,D.b5,k?"Imagem da aula do "+I.fZ(r.a.e):l,q,q,q),q),D.a0,q)],n))}l=d.c
if(l.length!==0){k=A.r(16)
w=A.ai(D.a1,1)
D.c.v(m,A.a([D.J,A.v(q,F.ju(l,q,q,C.e7w,q),D.h,q,q,new A.t(D.y,q,w,k,q,q,D.l),q,q,q,q,D.ad,q,q,q)],n))}l=d.b
if(l.length!==0)D.c.v(m,A.a([D.J,F.ju(l,q,q,C.eeM,q)],n))
if(d.e.length!==0)D.c.v(m,A.a([D.aR,new A.bK(D.a2,q,q,W.dd(Ag.k9,new A.z("aula-artigo-ouvir-"+p,o),C.egY,new B.d_F(r,d),A.c_(D.o,q,q,q,q,D.f,q,q,q,q,q,q,q,q)),q)],n))
return A.bu(!0,q,m,q,new A.z("aula-artigo-pagina-"+p,o),Aq.r1,D.fH,q,D.B,!1)},
bQb(d){var w,v,u,t=this,s=null,r=t.r,q=r>=d-1,p=A.r(999)
p=A.dO(p,A.fW(D.y,s,s,s,6,d===0?0:(r+1)/d,Ak.WM),D.a0,s)
w=A.a1(A.fu(C.elV,C.fj6,r===0?s:new B.d_G(t),s),1)
v=A.c_(D.o,s,s,s,s,D.f,s,s,s,s,s,s,s,s)
r=q?new B.d_H(t):new B.d_I(t)
u=x.p
return A.cp(!0,new A.B(A5.Nf,A.x(A.a([p,D.z,A.F(A.a([w,D.U,A.a1(A.cK(A.d(q?"Concluir aula":"Pr\xf3xima",s,s,s,s,s,s,s,s,s),C.fhS,r,v),1)],u),D.i,s,D.d,D.e,0,s)],u),D.i,s,D.d,D.F,0,D.j),s),D.W,!1)},
A(d){var w,v,u,t=this,s=null,r=t.e,q=r==null,p=q?s:r.b.length
if(p==null)p=0
q=!q
w=q&&r.a.length!==0?r.a:"Aula do "+I.fZ(t.a.e)
v=K.dM(d)?64:s
u=K.dM(d)?A.f5(s,new B.d_K(d)):s
v=A.eS(s,D.L,s,s,s,s,s,u,v,s,A.d(w,s,1,D.x,s,s,C.e3O,s,s,s),s)
if(t.f)u=t.bsW()
else u=!q||!r.gnV()?A.aP(new A.B(D.lq,A.x(A.a([C.bwZ,D.J,A.d("Aula do "+I.fZ(t.a.e)+" em preparo",s,s,s,s,s,C.e66,D.I,s,s),D.a_,C.eqh],x.p),D.i,s,D.d,D.F,0,D.j),s),s,C.fkC,s):A.Qv(!1,D.t,t.d,new B.d_L(t,r,p),p,C.fdI,new B.d_M(t),!0,D.a9)
return A.bD(v,D.L,u,!t.f&&q&&r.gnV()?t.bQb(p):s,s,s)}}
B.J0.prototype={}
B.Sy.prototype={
J(){return new B.b1c()},
gaq(){return this.d}}
B.b1c.prototype={
A(d){var w=null,v=K.dM(d)?64:w,u=K.dM(d)?A.f5(w,new B.dHd(d)):w,t=A.d(this.a.d,w,1,D.x,w,w,w,w,w,w),s=x.p
t=A.eS(A.a([A.bd(w,w,w,w,AV.Pq,w,w,new B.dHe(this),w,w,w,"Compartilhar aula",w)],s),D.L,w,w,w,D.f,w,u,v,w,t,w)
v=this.a
u=v.c
v=v.d
return A.bD(t,D.L,A.aP(new A.b6(AW.Xz,A.bu(!0,w,A.a([new X.Zx(u,v,w),new A.B(D.ad,A.d(v,w,w,w,w,w,Br.fl,w,w,w),w)],s),w,w,w,w,w,D.B,!1),w),w,w,w),w,w,w)}}
B.ax4.prototype={
A(d){var w=this.c,v=w?"Remover dos favoritos":"Favoritar"
return new B.ab2(w,this.d,26,D.dd,this.r,v,null)}}
B.ax6.prototype={
A(d){var w=this
return new B.a6U(w.c,w.d,24,w.f,w.r,null)}}
B.a0p.prototype={
A(d){return new A.cT("Jurisprudencia",A.ebe(),new B.bV8(this),null)}}
B.a0t.prototype={
A(d){return new A.cT("Praticar o artigo",B.f7s(),new B.bWl(this),null)}}
B.BU.prototype={
gaq(){return this.b}}
B.Mv.prototype={
J(){return new B.aNm(null,null)}}
B.aNm.prototype={
ga5C(){var w,v=this,u=v.d
if(u===$){w=A.bH(null,Ca.dg,null,1,null,v)
v.d!==$&&A.aW()
v.d=w
u=w}return u},
ah(){var w,v,u=this
u.b5()
w=u.c
w.toString
if(A.ad(w,D.ak,x.w).w.ax){w=u.ga5C()
w.aR(0)
w.sB(0,0.5)}else{w=u.ga5C()
v=w.r
if(!(v!=null&&v.a!=null))w.uO(0,!0)}},
m(){this.ga5C().m()
this.b8D()},
A(d){var w=null,v=x.b,u=A.dr(D.dA,this.ga5C(),w)
return A.aP(new A.B(BR.jx,A.x(A.a([A.lw(D.v,A.v(w,C.bzT,D.h,w,w,new A.t(D.o.j(0.14),w,w,A.r(26),w,w,D.l),w,92,w,w,w,w,w,92),w,new A.b_(u,new A.aL(0.92,1.08,v),v.i("b_<bp.T>"))),D.cS,C.euK,D.M,C.ehb,D.by,C.dWQ],x.p),D.i,w,D.d,D.F,0,D.j),w),w,w,w)}}
B.LO.prototype={
J(){var w=A.a([],x.f7)
return new B.aq4(new B.BR(w),C.adz,new A.cq(D.aX,$.aA()),A.K(x.S,x.c4),B.eip(268435456))},
gaq(){return this.c}}
B.aq4.prototype={
gt7(){var w,v=this,u=v.fr
if(u===$){w=new B.aF9(v.d,D.dp,!1,null,new B.xi(0,null,Q.rE,x.jp),C.QQ,A.as(x.S),new A.bJ(new A.b1($.bc,x.D),x.h),A.a([],x.f7))
w.aKm()
v.fr!==$&&A.aW()
v.fr=w
u=w}return u},
a1(){var w,v=this
v.a7()
v.gt7().aj(0,v.gaxZ())
w=v.P3()
v.ay!==$&&A.bQ()
v.ay=w
w.b9(new B.dt5(v),x.H)},
P3(){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n,m,l
var $async$P3=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:o=A.bj()
n=D.b.S(A.le(t.a.d),"http")?$.Ak().MI(A.le(t.a.d)).lJ(0,D.p5,new B.dsl()).c4(new B.dsm()):A.dC(null,x.jv)
w=3
return A.b(o,$async$P3)
case 3:m=e
w=4
return A.b(n,$async$P3)
case 4:l=e
if(t.c==null){w=1
break}s=t.a.d
r=m.a
q=J.S(r)
p=A.eE(q.h(r,"pdf_pagina_"+s))
if(p==null)p=1
t.ch=l
s=A.eE(q.h(r,"pdf_marcador_"+t.a.d))
t.w=s==null?0:s
t.x=p
s=p>1
t.y=s
if(s)t.Q=new A.bJ(new A.b1($.bc,x.g5),x.jV)
case 1:return A.k(u,v)}})
return A.l($async$P3,v)},
m(){var w,v,u=this,t=u.gt7(),s=t.k2
D.c.I(s,u.gaxZ())
t.ax=!0
w=t.fy
if(w!=null)w.V(0)
D.c.a9(s)
t.aKM(!1)
t=u.fx
t.a4$=$.aA()
t.Y$=0
t=u.go
t.y=!0
t.eO()
if(u.dx)X.afT(Y.avq)
v=u.Q
if(v!=null&&(v.a.a&30)===0)v.cV(0,!1)
u.Z()},
bwR(){return},
bfx(){var w=this,v=w.as
if(v==null||w.ax)return
w.ax=!0
A.fO(D.ig,new B.ds9(w,v),x.H)},
a_W(d){return this.bm6(d)},
bm6(d){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n
var $async$a_W=A.i(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(d.aaf(),$async$a_W)
case 6:r=f
q=A.a([],x.bR)
p=new B.dsi(q)
p.$2(r,0)
if(s.c!=null&&d===s.as)s.l(new B.dsj(s,q))
u=1
w=5
break
case 3:u=2
n=t.pop()
if(s.c!=null)s.l(new B.dsk(s))
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$a_W,v)},
bgJ(){if(this.c!=null)this.l(new B.dsb())},
a_4(){var w=0,v=A.m(x.H),u=this,t
var $async$a_4=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:t=!u.dx
u.l(new B.dsa(u,t))
w=2
return A.b(X.afT(t?Y.dZx:Y.avq),$async$a_4)
case 2:return A.k(null,v)}})
return A.l($async$a_4,v)},
bUS(d){return this.fy.bu(0,d,new B.dsC(this,d))},
Dk(d){return this.bPF(d)},
bPF(d){var w=0,v=A.m(x.H),u,t=this,s
var $async$Dk=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:if(t.z){w=1
break}t.l(new B.dsK(t))
s=t.Q
if(s!=null&&(s.a.a&30)===0)s.cV(0,d)
w=d?3:5
break
case 3:w=6
return A.b(t.d.v5(t.x),$async$Dk)
case 6:w=4
break
case 5:w=8
return A.b(A.bj(),$async$Dk)
case 8:w=7
return A.b(f.aW("Int","pdf_pagina_"+t.a.d,t.f),$async$Dk)
case 7:t.x=t.f
case 4:case 1:return A.k(u,v)}})
return A.l($async$Dk,v)},
gaIV(){var w,v=this
if(v.y)return 1
w=v.r
if(w>0&&v.x>w)return 1
w=v.x
return w<1?1:w},
bEy(d){var w,v,u,t,s,r,q,p=this,o=null
if(!p.at)return C.fqM
w=d?D.a9:D.B
v=A.a([p.gt7().gcde()],x.i5)
u=d?Ac.dop:Ac.doq
t=new B.bC2(D.L,new B.aId(w,12,12),u,4096,C.aWl,BD.a_R,0.000008,new B.dsw(p),new B.dsx(p),new B.dsy(p),new B.dsz(),1,80,268435456,p.go,0.35,0.35,new B.dsA(),new B.dsB(p),v,C.dwi,C.dwn)
s=p.ch
if(s==null)s=A.le(p.a.d)
if(D.b.S(s,"file://")){w=A.dh(s,0,o).FU()
v=p.CW
u=p.gaIV()
r=A.fX(D.kT,x.X)
return new B.Zp(new B.aF0(w,o,!0,!0,!0,new B.ES(w,r)),p.d,t,u,new A.z("pdf-local-"+v+"-"+s,x.O))}w=A.dh(s,0,o)
v=p.CW
u=p.gaIV()
r=v===0
q=B.eZ9(w,o,!1)
return new B.Zp(new B.aF1(w,o,!0,r,o,!1,o,r,!0,q),p.d,t,u,new A.z("pdf-"+v+"-"+s,x.O))},
Tr(){var w=0,v=A.m(x.H),u=this,t,s,r,q
var $async$Tr=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=u.f
r=$.aA()
q=new A.cq(new A.eu(""+s,D.dE,D.cu),r)
s=u.c
s.toString
w=2
return A.b(A.lg(null,null,!0,null,new B.dsq(u,q),s,null,!0,x.S),$async$Tr)
case 2:t=e
q.a4$=r
q.Y$=0
s=!1
if(t!=null)if(t>=1){s=u.r
s=s===0||t<=s}w=s?3:4
break
case 3:w=5
return A.b(u.d.v5(t),$async$Tr)
case 5:case 4:return A.k(null,v)}})
return A.l($async$Tr,v)},
gbls(){var w,v,u,t,s
for(w=this.dy,v=w.length,u=this.f,t=-1,s=0;s<v;++s)if(w[s].b<=u)t=s
return t},
bKI(){var w,v=this,u=null,t=v.gbls(),s=v.cy
if(s==null)s=0
w=x.S
w=R.e6f(!1,new B.dsH(v),C.caw,A.dZ([s],w),!0,u,w)
s=v.cy
if((s==null?0:s)===0){s=v.dy.length
s=s===0?C.dna:A.jO(!0,u,u,new B.dsI(v,t),s,u,u,u,u,u,u,D.B)}else s=A.jO(!0,u,u,new B.dsJ(v),v.r,u,u,u,C.b7r,u,u,D.B)
return A.v(u,A.x(A.a([new A.B(BG.a14,w,u),A.a1(s,1)],x.p),D.i,u,D.d,D.e,0,D.j),D.h,D.nh,u,u,u,u,C.fjn,u,u,u,u,300)},
biN(){var w,v,u=this,t=null,s=u.gt7(),r=s.r.gD(0),q=s.ay
if(q==null)q=-1
w=A.a1(A.d5(t,D.u,!0,t,!0,D.t,t,A.d7(),u.fx,t,t,t,t,t,2,C.bCu,D.E,!0,t,t,!0,t,!1,t,D.aT,t,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,new B.dsd(u),t,new B.dse(u),t,!1,t,t,!1,t,!0,t,D.ao,t,t,t,t,t,t,t,t,t,t,t,t,!0,D.ag,t,D.b0,t,t,t,t),1)
if(s.cy)s="Buscando\u2026"
else s=r===0?"0 resultados":""+(q+1)+" de "+r
s=A.d(s,t,t,t,t,t,t,t,t,t)
q=r===0
v=A.bd(t,t,t,t,Ad.a4m,t,t,q?t:new B.dsf(u),t,t,t,"Resultado anterior",t)
return A.v(t,A.F(A.a([w,D.N,s,v,A.bd(t,t,t,t,C.bta,t,t,q?t:new B.dsg(u),t,t,t,"Pr\xf3ximo resultado",t),A.bd(t,t,t,t,D.hW,t,t,new B.dsh(u),t,t,t,"Fechar busca",t)],x.p),D.i,t,D.d,D.e,0,t),D.h,D.nh,t,t,t,t,C.fkm,t,C.b7v,t,t,t)},
A(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k="Diminuir zoom",j="Aumentar zoom",i="P\xe1gina anterior",h="Pr\xf3xima p\xe1gina",g=A.ad(d,D.X,x.w).w.a.a>=1024,f=g&&m.e,e=g&&m.cx&&!m.dx
if(m.dx)w=l
else{w=K.dM(d)?64:l
v=K.dM(d)?A.f5(l,new B.dsP(d)):l
u=x.p
t=A.a([],u)
s=m.a
r=s.e
if(r!=null){s=s.f
D.c.v(t,A.a([new A.a9(28,40,new Az.t6(r,s==null?Az.Ag("detalhe",r):s,4,l),l),D.ah],u))}t.push(A.a1(A.d(m.a.c,l,1,D.x,l,l,l,l,l,l),1))
t=A.F(t,D.i,l,D.d,D.e,0,l)
u=A.a([],u)
if(g){s=m.cx?"Fechar cap\xedtulos e miniaturas":"Cap\xedtulos e miniaturas"
u.push(A.bd(l,l,l,l,C.bz8,l,C.fkw,new B.dsQ(m),l,l,l,s,l))}u.push(A.bd(l,l,l,l,D.kO,l,C.fhk,new B.dsR(m),l,l,l,"Buscar no livro",l))
u.push(A.bd(l,l,l,l,C.a4D,l,l,new B.dsX(m),l,l,l,k,l))
u.push(A.bd(l,l,l,l,C.a4Y,l,l,new B.dsY(m),l,l,l,j,l))
if(g){s=x.y
u.push(R.e6f(!1,new B.dsZ(m),C.chN,A.dZ([m.e],s),!0,l,s))}u.push(A.bd(l,l,l,l,C.bAo,l,C.fl8,m.gaxI(),l,l,l,"Tela cheia",l))
u.push(D.U)
w=A.eS(u,l,l,l,l,l,l,v,w,l,t,l)}v=x.p
u=A.a([],v)
if(m.db&&!m.dx)u.push(m.biN())
t=A.a([],v)
if(e)t.push(m.bKI())
s=g&&!m.dx?860:1/0
t.push(A.a1(A.aP(new A.b6(new A.aE(0,s,0,1/0),m.bEy(f),l),l,l,l),1))
u.push(A.a1(A.F(t,D.i,l,D.d,D.e,0,l),1))
u=A.a([A.x(u,D.i,l,D.d,D.e,0,D.j)],v)
if(m.dx)u.push(A.b8(l,A9.yk(l,C.btj,C.fmD,m.gaxI(),l,"Sair da tela cheia"),l,l,l,12,12,l))
if(f){t=e?316:16
s=m.f
t=A.b8(0,A.aP(A9.yk(l,C.a5_,l,s<=1?l:new B.dt_(m),l,i),l,l,l),l,l,t,l,0,l)
r=m.r
D.c.v(u,A.a([t,A.b8(0,A.aP(A9.yk(l,D.kP,l,r>0&&s>=r?l:new B.dt0(m),l,h),l,l,l),l,l,l,16,0,l)],v))}if(m.y&&B.erY(m.x,m.r)){t=A.ai(D.f.j(0.15),1)
s=A.r(24)
u.push(A.b8(104,A.aP(new A.b6(AA.tU,A.v(l,A.x(A.a([A.d("Continuar da p\xe1gina "+m.x+"?",l,l,l,l,l,At.dN,l,l,l),D.aa,C.ewi,D.z,A.F(A.a([A.a1(A.fu(C.enO,l,new B.dt1(m),l),1),D.ah,A.a1(A.cK(BN.Ba,l,new B.dt2(m),l),1)],v),D.i,l,D.d,D.e,0,l)],v),D.n,l,D.d,D.F,0,D.j),D.h,l,l,new A.t(D.nh,l,t,s,C.abM,l,D.l),l,l,l,l,Ae.a1h,l,l,l),l),l,l,l),l,l,12,12,l,l))}t=A.ai(D.f.j(0.15),1)
s=A.r(28)
r=m.r
q=r>0
p=A.a1(new BK.a6G(q?m.f/r:0,D.o,l),1)
o=m.f
n=""+o
r=A.F(A.a([p,D.ah,A.d(q?"P\xe1gina "+n+" de "+r+", "+D.k.a6(o*100/r)+"%":"P\xe1gina "+n,l,l,l,l,l,Bl.mU,l,l,l)],v),D.i,l,D.d,D.e,0,l)
q=m.f
p=A.bd(l,l,l,l,C.a5_,l,l,q<=1?l:new B.dt3(m),l,l,l,i,l)
q=m.w===q
o=q?"Remover marcador":"Marcar esta p\xe1gina"
o=A.a([p,new B.ax6(q,new B.dsS(m),D.o,o,l)],v)
q=m.w
if(q>0&&q!==m.f)o.push(A.bd(l,l,l,l,C.btT,l,l,new B.dsT(m),l,l,l,"Ir para o marcador, p\xe1gina "+q,l))
o.push(A.bd(l,l,l,l,C.buF,l,l,m.gbUR(),l,l,l,"Ir para p\xe1gina",l))
o.push(A.bd(l,l,l,l,C.a4D,l,l,new B.dsU(m),l,l,l,k,l))
o.push(A.bd(l,l,l,l,C.a4Y,l,l,new B.dsV(m),l,l,l,j,l))
q=m.r
o.push(A.bd(l,l,l,l,D.kP,l,l,q>0&&m.f>=q?l:new B.dsW(m),l,l,l,h,l))
u.push(A.b8(12,A.aP(new A.b6(AA.tU,A.v(l,A.x(A.a([new A.B(C.b9r,r,l),A.F(o,D.i,l,D.zD,D.e,0,l)],v),D.i,l,D.d,D.F,0,D.j),D.h,l,l,new A.t(D.nh,l,t,s,C.abM,l,D.l),l,l,l,l,Ac.a2_,l,l,l),l),l,l,l),l,l,12,12,l,l))
return A.bD(w,l,new A.aK(D.Q,l,D.Y,D.t,u,l),l,l,l)}}
B.L2.prototype={
J(){var w=null,v=x.N,u=$.b7x(),t=$.aA(),s=x.C
return new B.apb(A.as(v),A.as(v),C.lB,C.lB,new AF.Xp(u),new A.cq(D.aX,t),A.jE(!0,w,!0,!0,w,w,!1),new A.cg(w,s),C.QI,new A.dR(!1,t),A.ix(0,!0,w,w),new A.cg(w,s),C.cB0)}}
B.apb.prototype={
gcM(){var w=this.d
return w===$?this.d=this.a.d:w},
gQ2(){var w,v,u,t=this.a
if(t.c.d!=="cf88")return!1
w=t.e
t=J.d3(w)
v=t.kv(w,new B.cUF(this))
u=t.kv(w,new B.cUG())
return v>=0&&u>=0&&v>u},
gIs(){var w=this.a.c,v=this.gQ2()?"adct:":""
return"narracao-artigo:"+w.r+":"+v+this.gcM().a},
gR_(){return"pilula-artigo:"+this.a.c.r+":"+this.gcM().a},
aN7(){var w,v=this,u=$.cR(),t=u.gfe(),s=!1
if(!v.gmC())if(t!=null){w=t.a
w=w===v.gIs()||w===v.gR_()
s=w}if(s===v.p2)return
v.p2=s
if(s)v.p3=u.aX6()
else{u.ark(v.p3)
v.p3=null}},
ay3(){var w,v,u,t,s,r,q,p,o=this
if(o.c==null)return
o.aN7()
w=$.cR()
v=w.gfe()
if(v==null||v.a!==o.gIs()){if(o.p1!==-1)o.l(new B.cUm(o))
return}u=w.at
t=u==null?null:D.m.ai(u.a,1000)
if(t==null)t=0
s=t>0?D.m.ai(w.as.a,1000)/t:0
u=o.gcM()
r=D.m.ai(w.as.a,1000)
q=o.R8
p=B.f4e(u.c,s,o.dx,r/1000,q)
if(p===o.p1)return
o.l(new B.cUn(o,p))
if(w.r&&o.w==="Artigo")$.aM.p1$.push(new B.cUo(o))},
a_R(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$a_R=A.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)A:switch(w){case 0:d=r.R8.length
if(d!==0){w=1
break}t=4
d=r.a.c
j=d.r
i=A.U("_.*$",!0,!1,!1,!1)
h=A.dZ([j.toLowerCase(),d.d.toLowerCase(),d.e.toLowerCase(),A.a5(j.toLowerCase(),i,"")],x.N)
h.I(0,"")
q=h
d=$.b5().b
d===$&&A.e()
d=d.a3("narracoes_artigos").aB(0,"word_timings, artigo_numero, tabela_nome")
j=q
j=A.I(j,A.N(j).c)
w=7
return A.b(d.iv("tabela_nome",j).bH(60),$async$a_R)
case 7:p=a2
o=new B.cUt()
for(d=J.ag(p),j=x.f;d.t();){n=d.gC(d)
if(!j.b(n))continue
i=J.w(n,"artigo_numero")
i=o.$1(A.n(i==null?"":i))
g=r.d
if(g===$)g=r.d=r.a.d
if(!J.D(i,o.$1(g.a)))continue
m=J.w(n,"word_timings")
if(x.j.b(m)&&J.ch(m)){l=A.a([],x.gC)
for(d=J.ag(m);d.t();){k=d.gC(d)
if(j.b(k)){i=A.c9(J.w(k,"start"))
if(i==null)i=null
if(i==null)i=0
f=A.c9(J.w(k,"end"))
if(f==null)f=null
if(f==null)f=0
J.bf(l,new A.aX2(f,i))}}r.R8=l
r.ay3()}w=1
break A}t=2
w=6
break
case 4:t=3
a0=s.pop()
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a_R,v)},
m(){var w,v=this,u=$.cR()
u.T(0,v.gay2())
if(v.p2){v.p2=!1
u.ark(v.p3)
v.p3=null}v.db.i1()
u=v.k3
if(u!=null)u.V(0)
u=v.fy
w=$.aA()
u.a4$=w
u.Y$=0
v.go.m()
u=v.k4
u.a4$=w
u.Y$=0
v.ok.m()
v.Z()},
GZ(d){return this.bfz(d)},
bfz(d){var w=0,v=A.m(x.H),u=this,t
var $async$GZ=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:t=D.k.K(u.f+d,9,23)
u.l(new B.cU9(u,t))
w=3
return A.b(A.bj(),$async$GZ)
case 3:w=2
return A.b(f.aW("Double","fonte_leitura",t),$async$GZ)
case 2:return A.k(null,v)}})
return A.l($async$GZ,v)},
gbr2(){var w,v,u,t,s="busca-atual",r=A.a([],x.Z)
for(w=0;v=this.k1,w<v.length;++w){v=v[w]
u=w===this.k2
t=u?s:"busca"
u=u?s:"busca"
r.push(new B.kB(v.a,v.b,v.c,t,"",u,"",D.u))}return r},
bd4(){this.l(new B.cTq(this))
$.aM.p1$.push(new B.cTr(this))},
btY(){var w=this,v=w.k3
if(v!=null)v.V(0)
w.go.h8()
w.l(new B.cUH(w))},
bkE(d){var w,v=this,u=B.f58(v.gcM().c,d,v.dx)
v.l(new B.cUs(v,u))
w=v.k3
if(w!=null)w.V(0)
if(u.length!==0)v.k3=A.cD(D.hT,v.gbQm())},
ajU(d){var w=this
if(w.k1.length===0)return
w.l(new B.cUL(w,d))
w.aLm()},
aLm(){$.aM.p1$.push(new B.cUO(this))},
gag_(){return"anotacao_"+this.a.c.r+"_"+this.gcM().a},
gmC(){var w=this.a.c
return AO.dWr(w.d,w.e,w.r)},
gaE4(){return this.a.c.e.toUpperCase()==="CP"&&C.amn.W(0,E.b6V(this.gcM().a))},
gaib(){var w,v,u,t=this
if(!t.gmC()&&t.dy){w=t.a.c
v=t.gcM()
u=t.gcM()
u=B.f6B(t.dx,v.a,w.e,u.c)
w=u}else w=C.adr
return w},
H1(){var w=0,v=A.m(x.H),u=this,t,s,r
var $async$H1=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:r=!u.dy
u.l(new B.cUa(u,r))
w=r&&u.ay?2:3
break
case 2:w=4
return A.b(u.db.i1(),$async$H1)
case 4:if(u.c!=null)u.l(new B.cUb(u))
case 3:w=6
return A.b(A.bj(),$async$H1)
case 6:w=5
return A.b(e.aW("Bool","grifo_pronto_ativo",r),$async$H1)
case 5:t=u.c
if(t!=null){s=r?"Grifo pronto ativado. A quantidade fica no Grifar, embaixo.":"Grifo pronto desativado. Seus grifos continuam salvos."
t.a0(x.q).f.aQ(A.cZ(null,null,null,null,null,D.t,null,A.d(s,null,null,null,null,null,null,null,null,null),null,D.ab,null,null,null,null,null,null,null,null,null,null))}return A.k(null,v)}})
return A.l($async$H1,v)},
ga3X(){var w,v,u,t,s=this
if(s.a.c.e!=="CP")return null
for(w=0;w<7;++w){v=C.afQ[w]
u=A.fg(v.a)
t=s.d
if(u===A.fg((t===$?s.d=s.a.d:t).a))return v}return null},
a1(){var w=this
w.a7()
$.cR().aj(0,w.gay2())
w.aN7()
w.ok.aj(0,new B.cVc(w))
w.on()},
a_O(){var w=0,v=A.m(x.H),u,t=this,s,r
var $async$a_O=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:if(t.gmC()){t.x=null
t.y=!1
w=1
break}s=t.a.c
w=3
return A.b(B.e9M(t.gcM().a,t.gQ2(),s.d),$async$a_O)
case 3:r=e
if(t.c==null){w=1
break}t.l(new B.cUr(t,r))
case 1:return A.k(u,v)}})
return A.l($async$a_O,v)},
on(){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i
var $async$on=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:if(!t.gmC())B.auI(t.a.c.d).b9(new B.cUw(t),x.H)
t.a_O()
w=3
return A.b(Ah.XK(),$async$on)
case 3:s=e
w=4
return A.b(A.bj(),$async$on)
case 4:r=e
if(t.c==null){w=1
break}t.l(new B.cUx(t,s,r))
w=5
return A.b(B.dTd(t.a.c,t.gcM()),$async$on)
case 5:q=e
w=6
return A.b(B.dTe(t.a.c,t.gcM()),$async$on)
case 6:p=e
if(t.c!=null)o=q!=null||p!=null
else o=!1
if(o)t.l(new B.cUy(t,q,p))
w=7
return A.b(B.dYN(t.a.c,t.gcM()),$async$on)
case 7:n=e
w=t.c!=null&&n!=null?8:9
break
case 8:o=J.S(n)
w=o.gae(n)&&J.ch(t.Q)?10:12
break
case 10:w=13
return A.b(B.a5j(t.a.c,t.gcM(),t.Q),$async$on)
case 13:w=11
break
case 12:t.l(new B.cUz(t,n))
m=t.a.c
l=t.gcM()
k=A.a([],x.c)
for(j=o.gU(n);j.t();)k.push(j.gC(j).M4())
w=14
return A.b(r.aW("String","grifos_trechos_"+m.r+"_"+l.a,D.R.bn(k,null)),$async$on)
case 14:w=15
return A.b(r.aW("Bool","grifo_"+t.a.c.r+"_"+t.gcM().a,o.gbE(n)),$async$on)
case 15:case 11:case 9:w=16
return A.b(B.dYz(t.a.c,t.gcM()),$async$on)
case 16:i=e
w=t.c!=null&&i!=null&&i.length!==0?17:18
break
case 17:t.l(new B.cUA(t,i))
w=19
return A.b(r.aW("String",t.gag_(),i),$async$on)
case 19:case 18:case 1:return A.k(u,v)}})
return A.l($async$on,v)},
PI(d,e){return this.bpo(d,e)},
bpo(d,e){var w=0,v=A.m(x.H),u=this,t
var $async$PI=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:w=2
return A.b(A.oa(new A.mP(d)),$async$PI)
case 2:t=u.c
if(t!=null)t.a0(x.q).f.aQ(A.cZ(null,null,null,null,null,D.t,null,A.d(e,null,null,null,null,null,null,null,null,null),null,D.ab,null,null,null,null,null,null,null,null,null,null))
return A.k(null,v)}})
return A.l($async$PI,v)},
Cj(){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n
var $async$Cj=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:p=t.r
o=$.aA()
n=new A.cq(new A.eu(p,D.dE,D.cu),o)
p=t.c
p.toString
w=3
return A.b(A.dI(null,null,new B.cUD(t,n),null,p,!0,!0,!0,null,null,null,!1,!1,x.y),$async$Cj)
case 3:s=e
r=D.b.q(n.a.a)
n.a4$=o
n.Y$=0
if(s!==!0){w=1
break}w=5
return A.b(A.bj(),$async$Cj)
case 5:w=4
return A.b(e.aW("String",t.gag_(),r),$async$Cj)
case 4:w=6
return A.b(B.b76(t.a.c,t.gcM(),r),$async$Cj)
case 6:q=e
if(t.c==null){w=1
break}t.l(new B.cUE(t,r))
if(r.length===0)p="Anota\xe7\xe3o apagada."
else p=q?"Anota\xe7\xe3o salva na sua conta.":"Anota\xe7\xe3o salva neste aparelho."
t.c.a0(x.q).f.aQ(A.cZ(null,null,null,null,null,D.t,null,A.d(p,null,null,null,null,null,null,null,null,null),null,D.ab,null,null,null,null,null,null,null,null,null,null))
case 1:return A.k(u,v)}})
return A.l($async$Cj,v)},
nq(d,e,f,g,h){var w=null,v=A.r(16),u=A.r(16),t=A.r(16),s=A.ai(D.f.j(0.07),1),r=x.p
return A.b3(!1,D.H,!0,v,A.aG(!1,u,!0,A.v(w,A.F(A.a([A.am(d,g,w,w,w,24),D.ew,A.a1(A.x(A.a([A.d(e,w,1,D.x,w,w,Bv.AK,w,w,w),D.aO,A.d(f,w,1,D.x,w,w,A.ae(w,w,D.f.j(0.6),w,w,w,w,w,w,w,w,12.5,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],r),D.n,w,D.aq,D.e,0,D.j),1),A.am(AR.Pa,D.f.j(0.35),w,w,w,20)],r),D.i,w,D.d,D.e,0,w),D.h,w,w,new A.t(w,w,s,t,w,w,D.l),w,72,w,w,D.cg,w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,h,w,w,w,w,w,w,w),D.h,D.y,0,w,w,w,w,w,D.T)},
bdG(){var w,v,u=this,t=null
if(u.gmC())return
w=u.ga3X()
v=u.c
v.toString
A.dI(D.K,t,new B.cTJ(u,w),t,v,!0,!0,!0,t,t,t,!0,!1,x.H)},
bee(){var w,v,u,t=this,s=null
if(t.gmC())return
w=t.gcM()
v=A.U("Art\\.?",!1,!1,!1,!1)
w=A.a5(w.a,v,"")
u=A.bb(D.b.q(A.a5(w,"\xba","")),s)
w=t.a.c
if((w.e==="CP"||w.d==="cp"||w.r==="CP_CODIGO_PENAL")&&u!=null&&u>=1&&u<=5){w=t.c
w.toString
v=A.bn(new B.cU7(u),s,x.z)
A.af(w,!1).al(v)
return}w=t.c
w.toString
A.dI(D.K,s,new B.cU8(t),s,w,!0,!0,!0,s,s,s,!0,!1,x.H)},
bKl(){var w,v,u,t,s,r,q,p,o,n=this,m=null
if(n.gmC())return
w=$.cR()
v=w.gfe()
if(v!=null){u=v.a
u=u===n.gIs()||u===n.gR_()}else u=!1
if(u){w.kq()
return}n.gcM()
u=n.a.c
t=n.gcM()
s=B.f6C(n.gQ2(),u.d,"",t.a,u.r)
if(s!=null){if(n.w!=="Artigo")n.l(new B.cUM(n))
n.a_R()
u=n.gIs()
t=n.gcM()
r=n.a.c
w.kF(A.a([A1.oY(m,m,m,D.o,A4.f8,m,m,!1,m,m,D.eI,u,!1,!0,m,m,I.fZ(n.gcM().a),"Narra\xe7\xe3o do artigo \xb7 "+r.e,D.et,t.a+" \xb7 "+r.a,D.eO,m,s)],x.I))
return}q=n.ga3X()
if(q==null)n.c.a0(x.q).f.aQ(A.cZ(m,m,m,m,m,D.t,m,A.d("Narra\xe7\xe3o deste artigo ainda n\xe3o est\xe1 no acervo.",m,m,m,m,m,m,m,m,m),m,D.ab,m,m,m,m,m,m,m,m,m,m))
else{u=n.gR_()
t=q.a
r=q.b
p=n.a.c
o=q.c
w.kF(A.a([A1.oY(m,m,m,D.o,A.a([new AS.au(q.d,q.e)],x.eV),m,m,!1,m,m,C3.eJ,u,!1,!0,m,m,m,"P\xedlula do artigo \xb7 "+p.a,D.et,t+" \xb7 "+r,D.eO,m,o)],x.I))}},
tE(d,e,f){return this.bR4(d,e,f)},
T7(d,e){return this.tE(d,e,!0)},
bR4(d,e,f){var w=0,v=A.m(x.y),u,t=this,s,r,q,p,o,n,m
var $async$tE=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:w=3
return A.b(A.bj(),$async$tE)
case 3:p=h
o=t.a.c
n=t.gcM()
m=A.a([],x.c)
for(s=d.length,r=0;r<d.length;d.length===s||(0,A.J)(d),++r)m.push(d[r].M4())
w=4
return A.b(p.aW("String","grifos_trechos_"+o.r+"_"+n.a,D.R.bn(m,null)),$async$tE)
case 4:w=5
return A.b(p.aW("Bool","grifo_"+t.a.c.r+"_"+t.gcM().a,d.length!==0),$async$tE)
case 5:if(t.c==null){u=!1
w=1
break}t.l(new B.cUP(t,d))
w=6
return A.b(B.a5j(t.a.c,t.gcM(),d),$async$tE)
case 6:q=h
o=t.c
if(o==null){u=q
w=1
break}if(f){n=q?e+" na sua conta.":e+" neste aparelho."
o.a0(x.q).f.aQ(A.cZ(null,null,null,null,null,D.t,null,A.d(n,null,null,null,null,null,null,null,null,null),null,D.ab,null,null,null,null,null,null,null,null,null,null))}u=q
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$tE,v)},
bGQ(d,e){return d.a===e.a&&d.b===e.b&&d.c===e.c},
akE(d){var w,v,u,t,s,r
for(w=J.ag(this.Q),v=d.a,u=d.c,t=d.b;w.t();){s=w.gC(w)
r=!1
if(s.a===v)if(s.b<u)if(t<s.c)r=s.r.length!==0||s.w.length!==0
if(r)return d.c27(s.r,s.w)}return d},
vf(d){return this.bdI(d)},
bdI(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n,m
var $async$vf=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:m=t.c
m.toString
w=3
return A.b(B.eZp(m,d),$async$vf)
case 3:s=f
if(t.c==null||s==null){w=1
break}w=s.a===C.WC?4:5
break
case 4:m=J.bM(t.Q,new B.cTK(t,s))
m=A.I(m,m.$ti.i("L.E"))
w=6
return A.b(t.T7(m,"Grifo removido"),$async$vf)
case 6:w=1
break
case 5:t.l(new B.cTL(t,s))
m=A.a([],x.Z)
for(r=J.ag(t.Q),q=s.b,p=q.b,o=q.c;r.t();){n=r.gC(r)
m.push(n.a===q.a&&n.b===p&&n.c===o?q:n)}w=7
return A.b(t.T7(m,q.r.length===0&&q.w.length===0?"Grifo salvo":"Anota\xe7\xe3o do grifo salva"),$async$vf)
case 7:case 1:return A.k(u,v)}})
return A.l($async$vf,v)},
ajM(d){var w,v,u=A.a([],x.Z)
for(w=J.ag(this.Q);w.t();){v=w.gC(w)
if(!D.c.aN(d,new B.cUJ(v)))u.push(v)}D.c.v(u,d)
D.c.bh(u,new B.cUK())
return u},
H5(d,e){return this.bhg(d,e)},
bhf(d){return this.H5(d,!0)},
bhg(d,e){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$H5=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:q=t.as
if(q==null||D.b.q(q.a[3]).length===0){w=1
break}s=q.a
r=t.akE(new B.kB(s[2],s[1],s[0],d,s[3],"manual","",D.u))
w=3
return A.b(t.tE(t.ajM(A.a([r],x.Z)),"Trecho grifado",!1),$async$H5)
case 3:w=t.c!=null&&e?4:5
break
case 4:w=6
return A.b(t.vf(r),$async$H5)
case 6:case 5:case 1:return A.k(u,v)}})
return A.l($async$H5,v)},
a_9(d){return this.bhi(d)},
bhi(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o
var $async$a_9=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:o=A.a([],x.Z)
for(s=d.length,r=0;r<d.length;d.length===s||(0,A.J)(d),++r){q=d[r].a
p=q[3]
if(D.b.q(p).length!==0)o.push(t.akE(new B.kB(q[2],q[1],q[0],t.CW,p,"manual","",D.u)))}if(o.length===0){w=1
break}w=3
return A.b(t.tE(t.ajM(o),"Trecho grifado",!1),$async$a_9)
case 3:case 1:return A.k(u,v)}})
return A.l($async$a_9,v)},
H6(d,e){return this.bhj(d,e)},
bhj(d,e){var w=0,v=A.m(x.H),u=this,t,s,r,q,p,o
var $async$H6=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:o=A.a([],x.Z)
for(t=d.length,s=0;s<d.length;d.length===t||(0,A.J)(d),++s){r=d[s]
o.push(u.akE(new B.kB(r.a,r.b,r.c,e,r.e,"voz","",D.u)))}t=u.ajM(o)
q=o.length===1
p=q?"Trecho grifado por voz":"Trechos grifados por voz"
w=2
return A.b(u.tE(t,p,!q),$async$H6)
case 2:w=u.c!=null&&o.length===1?3:4
break
case 3:w=5
return A.b(u.vf(D.c.gd9(o)),$async$H6)
case 5:case 4:return A.k(null,v)}})
return A.l($async$H6,v)},
bh2(d,e,f,g){var w,v,u=this,t=J.bM(u.Q,new B.cUp(d,e,f))
if(!t.gae(0)){u.vf(t.gN(0))
return}if(u.dy&&!u.at){w=u.gaib()
v=new A.V(w,new B.cUq(d,e,f),A.a2(w).i("V<1>"))
if(!v.gae(0)){w=u.c
w.toString
B.eqZ(w,v.gN(0))
return}}if(!u.at)return
u.as=new A.anp([f,e,d,g])
u.H5(u.CW,!1)},
H3(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$H3=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=r.ay?3:4
break
case 3:w=5
return A.b(r.db.i1(),$async$H3)
case 5:if(r.c!=null)r.l(new B.cUf(r))
w=1
break
case 4:r.l(new B.cUg(r))
t=7
w=10
return A.b(r.db.wd(new B.cUh(r),new B.cUi(r),new B.cUj(r)),$async$H3)
case 10:t=2
w=9
break
case 7:t=6
n=s.pop()
o=A.a3(n)
if(o instanceof AF.T0){q=o
if(r.c==null){w=1
break}r.l(new B.cUk(r))
q.toString
r.c.a0(x.q).f.aQ(A.cZ(null,null,null,null,null,D.t,null,A.d("Permiss\xe3o de microfone negada ou indispon\xedvel. Confira a permissao do microfone.",null,null,null,null,null,null,null,null,null),null,D.ab,null,null,null,null,null,null,null,null,null,null))}else{if(r.c==null){w=1
break}r.l(new B.cUl(r))
r.c.a0(x.q).f.aQ(A.cZ(null,null,null,null,null,D.t,null,A.d("Reconhecimento de voz indisponivel neste aparelho ou navegador.",null,null,null,null,null,null,null,null,null),null,D.ab,null,null,null,null,null,null,null,null,null,null))}w=9
break
case 6:w=2
break
case 9:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$H3,v)},
bN2(d){var w,v=this,u=null,t=B.f4m(v.gcM().c,d,v.dx),s=t.a
if(s.length===0){v.c.a0(x.q).f.aQ(A.cZ(u,u,u,u,u,D.t,u,A.d("Nao consegui identificar o trecho. Fale o trecho como esta no artigo.",u,u,u,u,u,u,u,u,u),u,D.ab,u,u,u,u,u,u,u,u,u,u))
return}w=t.b
if(w==null)w=v.ch?v.CW:u
if(w==null){v.l(new B.cUN(v,t))
v.c.a0(x.q).f.aQ(A.cZ(u,u,u,u,u,D.t,u,A.d("Entendi o trecho. Escolha a cor na barra do grifo.",u,u,u,u,u,u,u,u,u),u,D.ab,u,u,u,u,u,u,u,u,u,u))
return}v.H6(s,w)},
aDp(){var w=this
if(w.ay)w.db.i1()
w.l(new B.cUI(w))},
bdK(){var w=null,v=this.gaib(),u=this.c
u.toString
A.dI(D.y,w,new B.cU_(this,v,u),w,u,!0,!0,!0,Bj.dL,w,w,!1,!1,x.H)},
A(a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null,a4=a2.e.k(0,a2.a.c.a+"-"+a2.gcM().a),a5=a2.gaib(),a6=x.w,a7=A.ad(a9,D.X,a6).w,a8=a2.gmC()?"Artigo":a2.w
if(!a2.gmC())w=(a2.x!=null||E.eaf(a2.a.c.e,a2.gcM().a))&&C.dUc.k(0,a8)
else w=!1
v=A.cN(0,new A.dL(!0,A.aP(A.dY("assets/images/brasao-republica.webp",D.v,a3,480,a3,a3,a3,!1,D.b5,D.cT,!1,240,C.fhn,C.aCF,a3,240),a3,a3,a3),a3),a3,0,0,0)
u=A.v(a3,a3,D.h,a3,a3,new A.t(D.f.j(0.28),a3,a3,A.r(999),a3,a3,D.l),a3,4,a3,a3,a3,a3,a3,40)
t=a2.at&&!a2.ax?D.d6:D.fH
s=a2.dx
r=s?D.rn:D.vb
r=A.am(r,s?D.o:D.a6,a3,a3,a3,26)
s=s?"Ocultar reda\xe7\xf5es":"Mostrar reda\xe7\xf5es"
q=x.p
s=A.F(A.a([new B.ax4(a4,new B.cUY(a2),D.a6,a3),A.bd(a3,a3,a3,a3,r,a3,a3,new B.cUZ(a2),a3,a3,a3,s,a3),D.bJ,C.dWB],q),D.i,a3,D.d,D.e,0,a3)
r=A.a([A.a1(A.d(I.fZ(a2.gcM().a),a3,a3,a3,a3,a3,C.e43,a3,a3,a3),1)],q)
if(!a2.gmC()&&B.euL(a2.a.c.e,a2.gcM().a))r.push(new B.aCu(a2.dy,a2.gbga(),a3))
else if(a2.a.c.w.length!==0){p=A.r(999)
o=A.r(999)
r.push(A.aG(!1,p,!0,A.v(a3,C.dQK,D.h,a3,a3,new A.t(D.y,a3,A.ai(D.f.j(0.12),1),o,a3,a3,D.l),a3,a3,a3,a3,C.b6y,a3,a3,a3),a3,!0,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,new B.cV_(a2),a3,a3,a3,a3,a3,a3,a3))}s=A.a([new A.B(C.a21,s,a3),new A.B(C.b8j,A.F(r,D.i,a3,D.d,D.e,0,a3),a3)],q)
if(!a2.gmC()){r=A.a([],q)
p=A.a(["Artigo","Ideia","Entenda","Exemplo"],x.s)
if(a2.gaE4())p.push("F\xf3rmula")
else p.push("Pegadinhas")
o=p.length
n=0
for(;n<p.length;p.length===o||(0,A.J)(p),++n){m=p[n]
l=new A.ao(12,12)
k=a2.w===m
j=k?D.o:D.K
i=new A.ao(12,12)
k=k?D.f:D.a6
r.push(new A.B(BL.a0H,A.aG(!1,new A.aD(l,l,l,l),!0,A.v(D.v,A.d(m,a3,a3,a3,a3,a3,new A.u(!0,k,a3,a3,a3,a3,14,D.q,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3),a3,a3,a3),D.h,a3,a3,new A.t(j,a3,a3,new A.aD(i,i,i,i),a3,a3,D.l),a3,a3,a3,a3,D.cg,a3,a3,a3),a3,!0,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,new B.cV4(a2,m),a3,a3,a3,a3,a3,a3,a3),a3))}s.push(A.v(a3,A.bu(!0,a3,r,a3,a3,D.f3,a3,a3,D.a9,!1),D.h,a3,a3,C.aJM,a3,44,a3,D.DS,a3,a3,a3,a3))}r=w?0:20
p=w?0:20
o=a8==="Artigo"
if(o)l=a2.gmC()?104:140
else l=84
if(o){k=A.a([],q)
if(a2.gcM().b.length!==0)D.c.v(k,A.a([A.d(a2.gcM().b.toUpperCase(),a3,a3,a3,a3,a3,C.e2E,a3,a3,a3),D.a8,A.v(a3,a3,D.h,a3,a3,new A.t(a3,a3,a3,a3,a3,new A.aZ(D.a2,D.aE,D.O,A.a([D.o.j(0.35),D.o.j(0.08),D.K],x.W),a3,a3),D.l),a3,1,a3,a3,a3,a3,a3,a3),Bp.lJ],q))
j=a2.gcM()
i=I.fZ(a2.gcM().a)
h=a2.f
g=a2.dx
f=A.a([],x.Z)
for(e=a5.length,n=0;n<a5.length;a5.length===e||(0,A.J)(a5),++n)f.push(a5[n].b)
D.c.v(f,a2.Q)
e=a2.p1
d=a2.gbr2()
a0=a2.k2
a0=a0>=0?a2.k1[a0].a:-1
k.push(new B.agp(j.c,i,h+1,g,f,a2.at,a2.gbh1(),a2.CW,a2.gbhh(),e,a2.p4,d,a0,a2.id,a3))
j=a2.r
if(j.length!==0)D.c.v(k,A.a([D.bp,A.t7(A.is(!1,a3,a3,a3,!0,a3,a3,a3,!0,a3,a3,C.bAI,a3,a3,a3,a3,a2.gaCM(),!1,a3,a3,a3,a3,a3,A.d(j,a3,a3,a3,a3,a3,a3,a3,a3,a3),a3,C.ayG,a3,a3),a3,a3,a3,a3)],q))
k=A.x(k,D.n,a3,D.d,D.e,0,D.j)}else if(a8==="F\xf3rmula"&&a2.gaE4()){k=C.amn.h(0,E.b6V(a2.gcM().a))
k.toString
k=new B.aB7(k,a3)}else{k=a2.x
if(k!=null){j=a2.f
i=a2.a.c
i=new B.ayq(k,a8,j+1,i.d,i.a,a2.gcM().a,a2.gQ2(),a3)
k=i}else k=E.eaf(a2.a.c.e,a2.gcM().a)&&C.dSW.k(0,a8)?new B.ayt(a2.gcM().a,a8,a2.f+1,a3):new B.a6A(a8,a2.y,a2.f+1,a3)}s.push(new A.B(new A.P(r,24,p,l),k,a3))
t=A.a1(A.bu(!0,a3,s,a2.ok,a3,D.W,t,a3,D.B,!1),1)
s=A.ad(a9,D.ak,a6).w.ax?D.Z:D.f2
if(o){r=A.ai(D.f.j(0.15),1)
p=A.r(32)
l=A.a([],q)
if(!a2.gmC()){k=A.a1(a2.afv("grade","Fun\xe7\xf5es",a2.gbdF()),1)
j=A.a1(a2.afv("alvo","Praticar",a2.gbed()),1)
i=A.r(999)
h=$.cR()
D.c.v(l,A.a([k,j,A.a1(A.aG(!1,i,!0,new A.a9(76,58,new A.aK(D.v,a3,D.Y,D.h,A.a([A.b8(a3,new A.q5(new B.cV5(a2),A.v(a3,C.aS8,D.h,a3,a3,new A.t(a3,a3,A.ai(D.y,4),a3,A.a([new A.bt(0,D.am,D.o.j(0.45),D.iv,20)],x.V),C.c3V,D.af),a3,72,a3,a3,a3,a3,a3,72),h,a3),a3,a3,a3,a3,-34,a3),C.dA1],q),a3),a3),a3,!0,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a2.gbKk(),a3,a3,a3,a3,a3,a3,a3),1)],q))}l.push(A.a1(a2.afv("nota","Anota\xe7\xf5es",a2.gaCM()),1))
k=a2.at||J.ch(a2.Q)||a5.length!==0||a2.z.k(0,a2.gcM().a)
l.push(A.a1(a2.az1("pena","Grifar",a2.gawR(),k,J.aq(a2.Q)+a5.length),1))
p=new A.B(D.DH,new A.bK(D.v,a3,1,new A.b6(D.BO,A.v(a3,A.cp(!0,A.F(l,D.d7,a3,D.d,D.e,0,a3),D.W,!1),D.h,a3,a3,new A.t(D.nh,a3,r,p,D.R3,a3,D.l),a3,a3,C.fgb,a3,D.dV,a3,a3,a3),a3),a3),a3)
r=p}else r=C.dX7
s=A.x(A.a([D.z,u,t,A.DA(D.aW,r,D.t,D.aw,s,a3)],q),D.i,a3,D.d,D.e,0,D.j)
r=D.o.j(0.45)
r=A.b8(a3,A.b4(a3,!0,a3,A.b3(!1,D.H,!0,a3,A.aG(!1,a3,!0,C.dXz,D.b8,!0,a3,a3,a3,a3,C.fiF,a3,a3,a3,a3,a3,a3,new B.cV6(a9),a3,a3,a3,a3,a3,a3,a3),D.h,D.o,8,a3,r,D.b8,a3,a3,D.T),!1,a3,a3,a3,a3,!1,a3,!1,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,"Fechar artigo",a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,D.S,a3),a3,a3,a3,16,24,a3)
u=o?104:20
u=A.b8(u,new A.q5(new B.cV7(a2),a3,$.cR(),a3),a3,a3,0,0,a3,a3)
if(o)t=!a2.gmC()&&a2.p1>=0?188:108
else t=24
p=a2.fx?A.ad(a9,D.fq,a6).w.f.d:0
l=A.ad(a9,D.ak,a6).w.ax?D.Z:D.jr
if(a2.fx){a6=D.k.K(A.ad(a9,D.X,a6).w.a.a-32,280,420)
k=A.r(999)
j=A.ai(D.bV.j(0.55),1)
i=a2.fy
h=A.a1(A.d5(a3,D.u,!0,a3,!0,D.t,a3,A.d7(),i,a3,a3,a3,a3,a3,2,C.bC5,D.E,!0,a3,a3,!0,a3,!1,a2.go,D.aT,a3,a3,a3,C.ff4,a3,a3,a3,a3,a3,1,a3,a3,!1,"\u2022",a3,a2.gbkD(),a3,new B.cV8(a2),a3,!1,a3,a3,!1,a3,!0,a3,D.ao,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,Bb.Vf,!0,D.ag,a3,D.b0,a3,D.kj,a3,a3),1)
if(D.b.q(i.a.a).length===0)i=""
else{i=a2.k1.length
i=i===0?"0":""+(a2.k2+1)+"/"+i}i=A.d(i,C.fdz,a3,a3,a3,a3,Bc.q9,a3,a3,a3)
g=a2.k1.length===0
f=A.bd(a3,a3,a3,a3,C.bws,a3,C.fmo,g?a3:new B.cV9(a2),a3,a3,a3,"Ocorr\xeancia anterior",D.dO)
a6=A.v(a3,A.F(A.a([C.bxh,D.N,h,i,f,A.bd(a3,a3,a3,a3,G.a4p,a3,C.fdn,g?a3:new B.cVa(a2),a3,a3,a3,"Pr\xf3xima ocorr\xeancia",D.dO),A.bd(a3,a3,a3,a3,D.Pz,a3,C.fgp,a2.gbtX(),a3,a3,a3,"Fechar busca",D.dO)],q),D.i,a3,D.d,D.e,0,a3),D.h,a3,a3,new A.t(D.y,a3,j,k,A5.Qd,a3,D.l),a3,a3,C.fmp,a3,C.b6a,a3,a3,a6)}else{a6=D.bV.j(0.55)
a6=A.b4(a3,!0,a3,A.b3(!1,D.H,!0,a3,A.aG(!1,a3,!0,C.dWZ,D.b8,!0,a3,a3,a3,a3,C.fgQ,a3,a3,a3,a3,a3,a3,a2.gbd3(),a3,a3,a3,a3,a3,a3,a3),D.h,D.y,6,a3,a3,new A.hz(0,new A.av(a6,1,D.D,-1)),a3,a3,D.T),!1,a3,a3,a3,a3,!1,a3,!1,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,"Buscar palavra neste artigo",a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,D.S,a3)}l=A.a([new A.fe(a2.k4,new B.cVb(a2),a3,a3,x.eu),A.DA(D.aE,a6,D.t,D.aw,l,a3),D.a_],q)
if(a2.fr){a6=A.r(18)
k=A.ai(D.f.j(0.12),1)
D.c.v(l,A.a([A.v(a3,A.x(A.a([A.bd(a3,a3,a3,a3,C.byz,a3,C.fg2,new B.cV0(a2),a3,a3,a3,"Aumentar fonte",a3),A.d(""+D.k.a6(a2.f+1)+"px",a3,a3,a3,a3,a3,As.fm,a3,a3,a3),A.bd(a3,a3,a3,a3,C.bsZ,a3,C.fld,new B.cV1(a2),a3,a3,a3,"Diminuir fonte",a3)],q),D.i,a3,D.d,D.F,0,D.j),D.h,a3,a3,new A.t(D.y,a3,k,a6,A5.Qd,a3,D.l),a3,a3,a3,a3,Bd.NC,a3,a3,a3),D.a_],q))}a6=D.o.j(0.5)
l.push(A.b4(a3,!0,a3,A.b3(!1,D.H,!0,a3,A.aG(!1,a3,!0,C.dX3,D.b8,!0,a3,a3,a3,a3,C.fkN,a3,a3,a3,a3,a3,a3,new B.cV2(a2),a3,a3,a3,a3,a3,a3,a3),D.h,D.o,8,a3,a6,D.b8,a3,a3,D.T),!1,a3,a3,a3,a3,!1,a3,!1,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,"Aumentar a fonte do texto",a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,D.S,a3))
l=A.a([v,s,r,u,A.b8(t+p,A.x(l,D.d7,a3,D.d,D.F,0,D.j),a3,a3,a3,16,a3,a3)],q)
if(a2.at&&o){a6=A.r(22)
v=A.r(22)
u=A.ai(D.ar.j(0.55),1)
t=a2.ax
s=A.am(t?AI.pi:D.nQ,D.ar,a3,a3,a3,20)
if(a2.cy.length!==0)t="Entendi o trecho. Escolha a cor."
else if(t)t=a2.ay?"Ouvindo... fale o trecho e a cor.":"Toque no microfone e fale o trecho."
else t="Canetinha ativa: passe o dedo sobre o trecho. Toque num grifo para anotar. Feche para rolar."
t=A.a([A.F(A.a([s,D.N,A.a1(A.d(t,a3,a3,a3,a3,a3,D.lP,a3,a3,a3),1),A.bd(a3,a3,a3,a3,Bf.Pt,a3,a3,a2.gbu_(),a3,a3,a3,"Fechar grifo",a3)],q),D.i,a3,D.d,D.e,0,a3)],q)
if(a2.ay)t.push(C.dmZ)
s=a2.cx
if(s.length!==0)t.push(new A.B(D.bM,A.d('"'+s+'"',a3,2,D.x,a3,a3,D.i_,a3,a3,a3),a3))
s=A.a([],q)
for(r=C.mJ.gc0(C.mJ),r=r.gU(r),q=x.O;r.t();){p=r.gC(r)
o=p.a
k=p.b.j(0.95)
j=a2.CW===o?D.f:D.f.j(0.35)
i=a2.CW===o
a1=new A.av(j,i?3:1,D.D,-1)
j=i?C.byV:a3
s.push(new A.B(D.cO,A.aG(!1,a3,!0,A.v(a3,j,D.h,a3,a3,new A.t(k,a3,new A.br(a1,a1,a1,a1),a3,a3,a3,D.af),a3,36,a3,a3,a3,a3,a3,36),D.b8,!0,a3,a3,a3,a3,new A.z("grifo-cor-"+o,q),a3,a3,a3,a3,a3,a3,new B.cV3(a2,p),a3,a3,a3,a3,a3,a3,a3),a3))}s.push(D.bJ)
r=a2.ay
q=r?"Parar de ouvir":"Grifar por voz"
p=r?C.bqM:AI.pi
s.push(A.bd(a3,a3,a3,a3,A.am(p,r?D.cw:D.ar,a3,a3,a3,a3),a3,a3,a2.gbgl(),a3,a3,a3,q,a3))
if(J.ch(a2.Q))s.push(A.bd(a3,a3,a3,a3,C.a5g,a3,a3,a2.gawR(),a3,a3,a3,"Apagar grifos",a3))
t.push(A.F(s,D.i,a3,D.d,D.e,0,a3))
l.push(A.b8(104,A.b3(!1,D.H,!0,a6,A.v(a3,A.x(t,D.n,a3,D.d,D.F,0,D.j),D.h,a3,a3,new A.t(a3,a3,u,v,a3,a3,D.l),a3,a3,a3,a3,D.a1a,a3,a3,a3),D.h,D.y,12,a3,a3,a3,a3,a3,D.T),a3,a3,12,12,a3,a3))}return new A.bK(D.aW,a3,a3,A.b3(!1,D.H,!0,D.jW,new A.a9(a3,a7.a.b*0.9,new A.aK(D.Q,a3,D.Y,D.h,l,a3),a3),D.a0,D.y,0,a3,a3,a3,a3,a3,D.T),a3)},
az1(d,e,f,g,h){var w,v,u=null,t=A.r(16),s=g?D.o:D.f.j(0.92),r=x.p
s=A.a([new B.aaj(d,28,s,u)],r)
if(h>0){w=A.r(999)
v=A.ai(D.y,2)
s.push(A.b8(u,A.v(D.v,A.d(""+h,u,u,u,u,u,C.ead,u,u,u),D.h,u,C.aJj,new A.t(D.c_,u,v,w,u,u,D.l),u,u,C.fgB,u,Y.a1V,u,u,u),u,u,u,-11,-7,u))}return A.aG(!1,t,!0,new A.B(C_.kI,A.x(A.a([new A.aK(D.Q,u,D.Y,D.h,s,u),D.ai,A.d(e,u,1,u,u,u,A.ae(u,u,g?D.o:D.f.j(0.86),u,u,u,u,u,u,u,u,11,u,u,D.q,u,1.1,!0,u,u,u,u,u,u,u,u),u,u,u)],r),D.i,u,D.d,D.F,0,D.j),u),u,!0,u,u,u,u,u,u,u,u,u,u,u,f,u,u,u,u,u,u,u)},
afv(d,e,f){return this.az1(d,e,f,!1,0)}}
B.RX.prototype={
J(){return new B.b0i()}}
B.b0i.prototype={
ga3X(){var w,v,u=this.a
if(u.c.e!=="CP")return null
for(w=0;w<7;++w){v=C.afQ[w]
if(v.a===u.d.a)return v}return null},
a_z(d,e,f){var w=null,v=x.p
return A.t7(new A.B(D.ad,A.x(A.a([A.F(A.a([A.am(f,D.o,w,w,w,22),D.N,A.a1(A.d(d,w,w,w,w,w,B2.ax2,w,w,w),1)],v),D.i,w,D.d,D.e,0,w),D.a_,F.ju(e,w,w,C.e2c,w)],v),D.n,w,D.d,D.e,0,D.j),w),w,w,w,w)},
A(d){var w,v,u,t,s,r,q=this,p=null,o=q.ga3X(),n=K.dM(d)?64:p,m=K.dM(d)?A.f5(p,new B.d_N(d)):p,l=q.a
l=A.eS(p,p,p,p,p,p,p,m,n,p,A.d(l.c.a+" \xb7 "+l.d.a,p,p,p,p,p,p,p,p,p),p)
n=A.a([A.eb(q.a.c.y,-0.15),A.eb(q.a.c.y,-0.62)],x.W)
m=A.d(q.a.d.a,p,p,p,p,p,A.ae(p,p,D.f.j(0.85),p,p,p,p,p,p,p,p,p,p,p,D.V,p,p,!0,p,1,p,p,p,p,p,p),p,p,p)
w=q.a
v=w.d.b
u=x.p
v=A.a([m,D.M,A.d(v.length===0?w.c.a:v,p,p,p,p,p,B3.awm,p,p,p),D.M,A.d("Aula do artigo, um exemplo s\xf3 e artigo na \xedntegra.",p,p,p,p,p,A.ae(p,p,D.f.j(0.9),p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],u)
m=o==null
if(!m)D.c.v(v,A.a([D.by,W.dd(Ag.k9,p,C.ekX,new B.d_O(q,d,o),A.c_(D.f,p,p,p,p,D.o,p,p,p,p,p,p,p,p))],u))
n=A.v(p,A.x(v,D.n,p,D.d,D.e,0,D.j),D.h,p,p,new A.t(p,p,p,D.fd,p,new A.aZ(D.aI,D.b2,D.O,n,p,p),D.l),p,p,p,p,C.b7a,p,p,1/0)
w=m?p:o.d
w=q.a_z("O que este artigo quer dizer?",w==null?"Leia o texto da lei e veja, em linguagem simples, o que ele manda, pro\xedbe ou permite.":w,D.uZ)
v=q.a_z("Artigo na \xedntegra",q.a.d.c,D.aU)
m=m?p:o.e
m=q.a_z("Explicando para leigo",m==null?"A regra est\xe1 no texto acima. Guarde quem \xe9 atingido, qual conduta importa e qual consequ\xeancia a lei prev\xea.":m,T.lt)
t=q.a
s=t.d
t=t.c
r=s.b
if(r.length===0)r=s.c
return A.bD(l,p,A.bu(!0,p,A.a([n,new A.B(Bh.hz,A.x(A.a([w,D.a8,v,D.a8,m,D.a8,q.a_z("Recapitulando",s.a+" do "+t.a+": "+r+". Volte ao texto sempre que bater a d\xfavida.",D.d0)],u),D.i,p,D.d,D.e,0,D.j),p)],u),p,p,D.W,D.fH,p,D.B,!1),p,p,p)}}
B.as_.prototype={
m(){var w=this,v=w.az$
if(v!=null)v.T(0,w.gcT())
w.az$=null
w.Z()},
aT(){this.ba()
this.c_()
this.cU()}}
B.aB7.prototype={
A(d){var w=this.c
return new Af.XT(w.a,w.b,w.c,"","Equa\xe7\xe3o do Artigo",C.fnk)}}
B.n7.prototype={
gdz(){var w,v,u,t=this.e
if(t<=0)return""
w=D.m.ai(t,3600)
v=D.m.ai(D.m.a2(t,3600),60)
u=D.m.a2(t,60)
if(w>0)return""+w+":"+D.b.aP(D.m.p(v),2,"0")+":"+D.b.aP(D.m.p(u),2,"0")
return""+v+":"+D.b.aP(D.m.p(u),2,"0")},
aJ(){var w=this,v=w.f
v=v==null?null:v.cd()
return A.a6(["videoId",w.a,"titulo",w.b,"canal",w.c,"thumb",w.d,"duracaoSegundos",w.e,"publicadoEm",v,"visualizacoes",w.r],x.N,x.z)},
gaq(){return this.b}}
B.Re.prototype={}
B.ahb.prototype={
p(d){return y.l},
$ibE:1}
B.Sx.prototype={
J(){return new B.b1b()}}
B.b1b.prototype={
gbYe(){var w,v=B.auo(this.a.f)
if(v.length!==0)return v
w=B.auo(this.a.r)
return w.length!==0?w:"Tema deste artigo"},
a1(){this.a7()
this.bYd()
var w=this.a
AJ.Ab("videoaula_artigo",w.d+":"+w.e,0)},
DR(d){return this.blY(d)},
bYd(){return this.DR(!1)},
blY(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g
var $async$DR=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:h=++r.r
r.l(new B.dGn(r))
t=4
n=r.a
m=n.c
l=n.d
k=n.e
j=n.f
j=B.Np(n.r,d,m,k,l,n.w,j)
w=7
return A.b(j,$async$DR)
case 7:q=f
if(r.c==null||!J.D(h,r.r)){w=1
break}r.l(new B.dGo(r,q))
t=2
w=6
break
case 4:t=3
g=s.pop()
p=A.a3(g)
o=A.al(g)
if(r.c==null||!J.D(h,r.r)){w=1
break}r.l(new B.dGp(r,p))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$DR,v)},
bhT(d){var w,v
AJ.Ab("videoaula_artigo_assistir",d.a,0)
w=this.c
w.toString
v=A.bn(new B.dGk(d),null,x.H)
A.af(w,!1).al(v)},
aQc(d,e){var w=null,v=A.r(999),u=A.ai(Al.eE,1)
return A.v(w,A.F(A.a([A.am(d,D.bV,w,w,w,16),D.b_,A.d(e,w,w,w,w,w,AX.Vj,w,w,w)],x.p),D.i,w,D.d,D.F,0,w),D.h,w,w,new A.t(D.y,w,u,v,w,w,D.l),w,w,w,w,Ci.N6,w,w,w)},
blE(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=A.a([],x.s),l=d.c
if(l.length!==0)m.push(l)
if(d.gdz().length!==0)m.push(d.gdz())
l=d.f
if(l!=null)m.push(""+A.cW(l))
w=D.c.a5(m," \xb7 ")
m=""+(e+1)
l=d.b
v=A.r(20)
u=d.a
t=A.r(20)
s=A.ai(Al.eE,1)
r=d.d
r=r.length!==0?r:"https://i.ytimg.com/vi/"+u+"/hqdefault.jpg"
r=A.i_(r,D.v,720,new B.dGl(),D.b3,!1,n,n,n,n,n,D.cm,n)
q=A.aP(A.v(n,C.bxD,D.h,n,n,D.i9,n,58,n,n,n,n,n,58),n,n,n)
p=A.r(999)
o=x.p
p=A.a([r,C.b_e,q,A.b8(n,A.v(n,A.d("Op\xe7\xe3o "+m,n,n,n,n,n,As.fm,n,n,n),D.h,n,n,new A.t(C.aTZ,n,n,p,n,n,D.l),n,n,n,n,G.NG,n,n,n),n,n,12,n,12,n)],o)
q=A.a([A.d(l,n,3,D.x,n,n,C.axr,n,n,n)],o)
if(w.length!==0)D.c.v(q,A.a([D.dM,A.d(w,n,2,D.x,n,n,C.edH,n,n,n)],o))
q.push(D.a8)
q.push(C.dQq)
return A.b4(n,!0,n,A.b3(!1,D.H,!0,v,A.aG(!1,n,!0,A.v(n,A.x(A.a([new AG.jj(1.7777777777777777,new A.aK(D.Q,n,D.bK,D.t,p,n),n),new A.B(BV.pc,A.x(q,D.n,n,D.d,D.e,0,D.j),n)],o),D.n,n,D.d,D.e,0,D.j),D.h,n,n,new A.t(n,n,s,t,n,n,D.l),n,n,n,n,n,n,n,n),n,!0,n,n,n,n,new A.z("videoaula-artigo-"+u,x.O),n,n,n,n,n,n,new B.dGm(this,d),n,n,n,n,n,n,n),D.a0,D.y,0,n,n,n,n,n,D.T),!1,n,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,n,n,n,"Assistir videoaula "+m+": "+l,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,D.S,n)},
bsY(){var w=null
return new A.B(C.b5G,A.x(A.a([C.buy,D.J,A.d(this.e instanceof B.ahb?y.l:"N\xe3o consegui buscar as videoaulas agora. Confira a conex\xe3o e tente de novo.",w,w,w,w,w,C.e5g,D.I,w,w),D.by,W.dd(Av.iU,C.fj7,D.cM,new B.dGq(this),A.c_(D.o,w,w,w,w,D.f,w,w,C.b80,w,w,w,w,w))],x.p),D.i,w,D.d,D.e,0,D.j),w)},
A(d){var w,v,u,t,s=this,r=null,q=s.d,p=K.dM(d)?64:r,o=K.dM(d)?A.f5(r,new B.dGr(d)):r,n=x.p
p=A.eS(A.a([A.bd(r,r,r,r,Av.iU,r,r,s.f?r:new B.dGs(s),r,r,r,"Atualizar videoaulas",r)],n),D.L,r,r,0,D.f,r,o,p,r,C.er6,r)
o=s.a
o=A.a([A.d(o.e+" \xb7 "+o.c,r,r,r,r,r,C.ebs,r,r,r),D.ai,A.d(s.gbYe(),r,r,r,r,r,C.e5v,r,r,r),D.M,C.er4],n)
w=q!=null
if(w){v=q.c==="youtube_api"
u=v?C.P4:C.bsm
u=A.a([D.a8,A.cH(D.aH,A.a([s.aQc(u,v?"Busca no YouTube":"Cat\xe1logo de Videoaulas"),s.aQc(C.bqk,""+q.a.length+" op\xe7\xf5es")],n),D.b1,r,8,8)],n)
v=q.d
if(v.length!==0)D.c.v(u,A.a([D.a_,A.d(v,r,r,r,r,r,Bx.aya,r,r,r)],n))
D.c.v(o,u)}o=A.a([A.x(o,D.n,r,D.d,D.e,0,D.j),D.cS],n)
if(s.f)o.push(C.dmD)
else if(s.e!=null)o.push(s.bsY())
else if(w)for(w=q.a,t=0;t<w.length;++t){v=A.a([s.blE(w[t],t)],n)
if(t<w.length-1)v.push(D.J)
D.c.v(o,v)}return A.bD(p,D.L,A.cp(!0,A.aP(new A.b6(D.i8,AZ.aGg(A.bu(!0,r,o,r,r,C.b6Q,D.fH,r,D.B,!1),D.o,new B.dGt(s)),r),r,r,r),D.W,!1),r,r,C.fgi)}}
B.Cf.prototype={
J(){return new B.aoV(this.$ti.i("aoV<Cf.T,Cf.S>"))}}
B.aoV.prototype={
a1(){var w,v=this
v.a7()
w=v.a
w.toString
w=A.edR(w.$ti.c)
v.e=w
v.Os()},
aI(d){var w,v=this
v.aS(d)
if(d.c!==v.a.c){if(v.d!=null){v.ays()
v.a.toString
w=v.e
w===$&&A.e()
v.e=new A.fV(D.Mm,w.b,w.c,w.d,w.$ti)}v.Os()}},
A(d){var w,v=this.a
v.toString
w=this.e
w===$&&A.e()
return v.pG(d,w)},
m(){this.ays()
this.Z()},
Os(){var w,v=this
v.d=v.a.c.hk(new B.cPT(v),new B.cPU(v),new B.cPV(v))
v.a.toString
w=v.e
w===$&&A.e()
v.e=new A.fV(D.uv,w.b,w.c,w.d,w.$ti)},
ays(){var w=this.d
if(w!=null){w.V(0)
this.d=null}}}
B.afD.prototype={
pG(d,e){return this.e.$2(d,e)}}
B.a6U.prototype={
J(){return new B.aMJ(A.as(x.jx),null,1,!1)},
ka(d){return this.d.$1(d)}}
B.aMJ.prototype={
gafu(){var w,v,u=this,t=u.d
if(t===$){w=u.a.c?1:0
v=A.bH(null,C.a0w,new A.aS(252e3),1,w,u)
u.d!==$&&A.aW()
u.d=v
t=v}return t},
aI(d){var w,v,u=this
u.aS(d)
w=u.gafu()
v=u.a
v.toString
w.e=C.a0w
if(d.c===v.c)return
v=u.c
v.toString
v=A.bO(v,D.ak)
v=v==null?null:v.ax
if(v===!0)w.sB(0,u.a.c?1:0)
else if(u.a.c)w.k8(0,0)
else w.ds(0)},
m(){this.gafu().m()
this.b8o()},
A(d){var w,v,u,t,s=this,r=null,q=A.aw(d).ax,p=s.a,o=p.c,n=p.x
p=p.e
w=Math.max(48,p*1.2)
v=s.gafu()
u=s.a.f
t=q.rx
if(t==null)t=q.k3
return A.b4(r,!0,r,A.ca(D.bs,A.tK(A.aP(A.cB(r,r,r,new B.aYH(v,u,t,v),new A.ak(p,p)),r,r,r),w),D.E,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new B.c44(s),r,r,r,r,r,r,r,r,r,r,r,!1,D.at),!1,r,r,r,r,!1,r,!1,r,r,r,r,r,r,r,r,r,r,r,r,n,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,o,r,r,D.S,r)}}
B.aYH.prototype={
ag(d,e){var w,v,u,t,s,r,q,p,o,n=this.b,m=n.x
m===$&&A.e()
w=e.gdu()
n=n.Q
n===$&&A.e()
v=n===D.fr
n=e.a/2
u=w*0.29
u=new B.cKP(e.b/2-w*0.42,w*0.84,w,n-u,n+u,e)
t=v?0:Math.sin(C.bCR.a8(0,m)*3.141592653589793)*w*0.07
d.c.translate(0,t)
s=v?D.ec.a8(0,m):C.bDg.a8(0,m)
if(s<1){n=u.$2(1,1)
$.ar()
r=A.aC()
r.b=D.aB
r.c=w*0.075
r.e=D.c4
r.r=this.d.gB(0)
d.b0(n,r)}if(s<=0)return
q=v?1:C.bDf.a8(0,m)
n=Math.max(0.13,s*(v?1:1+Math.sin(C.bCV.a8(0,m)*3.141592653589793)*0.1))
m=q*s
r=u.$2(n,m)
$.ar()
p=A.aC()
o=this.c
p.r=o.gB(o)
p.b=D.az
d.b0(r,p)
m=u.$2(n,m)
n=A.aC()
n.r=o.gB(o)
n.b=D.aB
n.e=D.c4
n.c=w*0.075
d.b0(m,n)},
bj(d){return!d.c.u(0,this.c)||!d.d.u(0,this.d)}}
B.arM.prototype={
aT(){var w=this
w.ba()
w.dQ()
w.b4$.ar(0,w.gdR())},
ah(){var w,v,u,t,s=this
s.b5()
w=s.c
w.toString
s.bS$=Ay.fo(w)
w=s.c
w.toString
v=AB.ft(w)
if(s.b6$&&!v)for(w=s.b4$,w=A.cd(w,w.r,A.N(w).c),u=w.$ti.c;w.t();){t=w.d;(t==null?u.a(t):t).as=!0}s.b6$=v},
m(){var w=this,v=w.b2$
if(v!=null)v.T(0,w.gdI())
w.b2$=null
w.Z()}}
B.ab2.prototype={
J(){return new B.aTb(A.as(x.jx),null,1,!1)},
ka(d){return this.d.$1(d)}}
B.aTb.prototype={
gajf(){var w,v=this,u=v.d
if(u===$){w=A.bH(null,H.MR,D.k4,1,v.a.c?1:0,v)
v.d!==$&&A.aW()
v.d=w
u=w}return u},
aI(d){var w,v,u=this
u.aS(d)
w=u.gajf()
v=u.a
v.toString
w.e=H.MR
v=v.c
if(d.c===v)return
if(v){v=u.c
v.toString
Bg.om(v,w)}else w.sB(0,0)},
m(){this.gajf().m()
this.b9A()},
A(d){var w,v,u,t,s=this,r=null,q=s.a,p=q.c,o=q.y
q=q.e
w=Math.max(48,q*1.2)
v=s.gajf()
u=s.a
t=u.f
u=u.r
return A.b4(r,!0,r,A.ca(D.bs,A.tK(A.aP(new A.da(A.cB(r,r,r,new B.aRU(v,t,u,C.cLS,v),new A.ak(q,q)),r),r,r,r),w),D.E,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new B.csK(s),r,r,r,r,r,r,r,r,r,r,r,!1,D.at),!1,r,r,r,r,!1,r,!1,r,r,r,r,r,r,r,r,r,r,r,r,o,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,p,r,r,D.S,r)}}
B.aRU.prototype={
ag(a6,a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=this,a5=a4.b.x
a5===$&&A.e()
w=a7.gdu()
v=a6.c
v.translate(a7.a/2,a7.b/2)
u=1-C.bDa.a8(0,a5)
if(u>0){J.bC(v.save())
a6.b1(0,0.6+0.4*u)
t=B.emG(w)
$.ar()
s=A.aC()
s.b=D.aB
s.c=w*0.075
s.e=D.c4
r=a4.d
s.r=r.j(r.a*u).gB(0)
a6.b0(t,s)
v.restore()}if(a5===0)return
q=C.bD7.a8(0,a5)
p=C.bCT.a8(0,a5)
if(p<1){o=w*0.68*q
n=o*(1-p)
$.ar()
v=A.aC()
v.b=D.aB
v.c=n
v.r=A.aH(a4.c,a4.e[1],p).gB(0)
a6.aX(D.G,o-n/2,v)}m=C.bCQ.a8(0,a5)
if(m>0&&m<1){l=1-C.bDk.a8(0,m)
for(v=a4.e,k=0;k<8;k=i){j=k*3.141592653589793/4-1.5707963267948966
for(i=k+1,t=[new A.ct([0,1.02,0.055,k]),new A.ct([0.24,0.84,0.035,i])],s=t.length,h=0;h<s;++h){r=t[h].a
g=r[0]
f=r[1]
e=r[2]
d=r[3]
r=j+g
a0=w*(0.5+(f-0.5)*m)
a1=Math.cos(r)
r=Math.sin(r)
$.ar()
a2=new A.cG(D.aG,D.az,D.aP,D.aS,D.aK)
a2.r=v[D.m.a2(d,4)].gB(0)
a6.aX(new A.q(a0*a1,a0*r),w*e*l,a2)}}}a3=C.bDh.a8(0,a5)
if(a3>0){a6.b1(0,a3)
a5=B.emG(w)
$.ar()
v=A.aC()
v.r=a4.c.gB(0)
a6.b0(a5,v)}},
bj(d){return!d.c.u(0,this.c)||!d.d.u(0,this.d)||d.e!==this.e}}
B.asN.prototype={
aT(){var w=this
w.ba()
w.dQ()
w.b4$.ar(0,w.gdR())},
ah(){var w,v,u,t,s=this
s.b5()
w=s.c
w.toString
s.bS$=Ay.fo(w)
w=s.c
w.toString
v=AB.ft(w)
if(s.b6$&&!v)for(w=s.b4$,w=A.cd(w,w.r,A.N(w).c),u=w.$ti.c;w.t();){t=w.d;(t==null?u.a(t):t).as=!0}s.b6$=v},
m(){var w=this,v=w.b2$
if(v!=null)v.T(0,w.gdI())
w.b2$=null
w.Z()}}
B.cr2.prototype={
gCJ(){var w,v=this,u=v.go
if(u===$){w=A.aw(v.fr)
v.go!==$&&A.aW()
u=v.go=w.ax}return u},
gi0(){var w,v,u,t=this,s=t.id
if(s===$){w=A.aw(t.fr)
t.id!==$&&A.aW()
s=t.id=w.ok}w=s.as
if(w==null)w=null
else{v=t.gCJ()
u=v.rx
v=u==null?v.k3:u
v=w.ca(v)
w=v}return w},
gdm(d){return new A.ce(new B.cr3(this),x.hR)},
gce(d){return D.K},
gcq(){return D.K},
gwr(){var w=this.gCJ(),v=w.rx
w=v==null?w.k3:v
return w},
gwz(){var w=this.gCJ(),v=w.rx
w=v==null?w.k3:v
return w},
gf5(){var w=this.gCJ(),v=w.to
if(v==null){v=w.L
w=v==null?w.k3:v}else w=v
w=new A.av(w,1,D.D,-1)
return w},
giu(){var w=null,v=this.gCJ(),u=v.rx
v=u==null?v.k3:u
return new A.i7(18,w,w,w,w,v,w,w,w)},
gcO(d){return D.dV},
gwV(){var w=this.gi0(),v=w==null?null:w.r
if(v==null)v=14
w=A.bO(this.fr,D.bq)
w=w==null?null:w.gbU()
w=A.wc(D.f4,D.cO,A.aF((w==null?D.aM:w).b1(0,v)/14-1,0,1))
w.toString
return w}}
B.aCq.prototype={
A(d){var w=null
A.aw(d)
A.aw(d)
return BS.aG3(!1,w,D.b8,w,w,w,w,D.h,w,new B.cr2(d,!0,!1,w,w,w,w,w,w,w,w,w,!0,w,w,w,w,D.fE,w,w,w,0,w,w,w,w),w,Co.a4H,w,w,w,w,w,w,!0,this.d,w,w,w,w,this.z,w,w,w,w,!1,w,w,w,w,w,w,w,!0,w,w)}}
B.ES.prototype={
u(d,e){if(e==null)return!1
return e instanceof B.ES&&this.a===e.a&&A.fD(this.b,e.b)},
gG(d){return A.aU(this.a,C.c58.jm(0,this.b),D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
p(d){return"PdfDocumentRefKey("+this.a+")"}}
B.rk.prototype={
FL(){return $.e2y().bu(0,this,new B.bBn(this))}}
B.aF1.prototype={
uv(d){var w=0,v=A.m(x.x),u,t=this
var $async$uv=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=3
return A.b(B.a5a(),$async$uv)
case 3:w=4
return A.b($.b7u().M_(t.c,!0,t.r,t.d,t.f,d,t.x,t.y,!1),$async$uv)
case 4:u=f
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$uv,v)}}
B.aF0.prototype={
uv(d){var w=0,v=A.m(x.x),u,t=this
var $async$uv=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=3
return A.b(B.a5a(),$async$uv)
case 3:w=4
return A.b($.b7u().aXr(t.c,!0,t.d,!0),$async$uv)
case 4:u=f
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$uv,v)}}
B.JW.prototype={
aad(d,e){return this.caq(0,e)},
mf(d){return this.aad(0,!1)},
caq(d,e){var w=0,v=A.m(x.ld),u,t=this,s,r
var $async$aad=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:if(!e)s=t.c!=null||t.d!=null
else s=!1
if(s){u=null
w=1
break}r=new A.z7()
$.Al()
r.ha(0)
w=3
return A.b(B.aJD(t,new B.bBk(t,e,r),x.ld),$async$aad)
case 3:u=g
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$aad,v)},
aj(d,e){this.b.E(0,e)
return new B.bBi(this,e)},
T(d,e){this.b.I(0,e)
this.SN()},
SN(){var w,v,u=this
if(u.b.a===0&&u.x===0){w=$.e2y()
v=u.a
if(w.h(0,v)===u)w.I(0,v)
w=u.c
if(w!=null)w.m()
u.e=u.d=u.c=null
u.r=u.f=0
u.w=null}},
au(){var w,v=this.b,u=A.I(v,A.N(v).c),t=u.length,s=0
for(;s<u.length;u.length===t||(0,A.J)(u),++s){w=u[s]
if(v.k(0,w))w.$0()}},
XO(d,e,f,g){return this.chU(d,e,!0,g,g.i("0?"))},
chU(d,e,f,g,h){var w=0,v=A.m(h),u,t=2,s=[],r=[],q=this,p
var $async$XO=A.i(function(i,j){if(i===1){s.push(j)
w=t}for(;;)switch(w){case 0:t=3;++q.x
p=A.a([q.mf(0)],x.en)
w=6
return A.b(A.e53(p,x.z),$async$XO)
case 6:p=q.c
w=p!=null?7:9
break
case 7:p=d.$1(p)
w=10
return A.b(g.i("aa<0>").b(p)?p:A.dq(p,g),$async$XO)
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
q.SN()
w=r.pop()
break
case 5:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$XO,v)},
b2h(d){var w=this,v=w.c
if(d===v)return!1
w.c=d
if(v!=null)v.m()
w.e=w.d=null;++w.f
w.au()
return!0}}
B.JX.prototype={
u(d,e){var w,v=this
if(e==null)return!1
if(v===e)return!0
w=!1
if(e instanceof B.JX)if(e.a===v.a)if(e.b===v.b)w=e.c.a===v.c.a
return w},
aoN(d){return new B.JX(this.a,this.b,d)},
gG(d){return D.m.gG(this.a)^D.m.gG(this.b)^D.m.gG(this.c.a)}}
B.cEc.prototype={}
B.bCa.prototype={
F9(){var w=0,v=A.m(x.H),u,t=this
var $async$F9=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:if(t.a){w=1
break}w=3
return A.b(B.aJD(t,new B.bCd(t),x.P),$async$F9)
case 3:case 1:return A.k(u,v)}})
return A.l($async$F9,v)},
aXr(d,e,f,g){return this.D1(new B.bCe(d,g),!0,null,f,"file%"+d,g)},
M_(d,e,f,g,h,i,j,k,l){return this.cd1(d,!0,f,g,h,i,j,k,!1)},
cd1(d,e,f,g,h,i,j,k,a0){var w=0,v=A.m(x.x),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$M_=A.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:m={}
m.a=null
q=new B.bCf(m)
t=4
w=i!=null?7:8
break
case 7:w=9
return A.b(r.F9(),$async$M_)
case 9:p=A.dOn(new B.bCg(i))
o=b.G
m.a=new B.cEc(o.PdfiumWasmCommunicator.registerCallback(p),o.PdfiumWasmCommunicator)
case 8:w=10
return A.b(r.D1(new B.bCh(m,d,k,h,f,!1),!0,q,g,"uri%"+d.p(0),k),$async$M_)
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
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$M_,v)},
D1(d,e,f,g,h,i){return this.bKd(d,!0,f,g,h,i)},
bKd(d,e,f,g,h,i){var w=0,v=A.m(x.x),u,t=this,s,r,q,p,o,n,m,l
var $async$D1=A.i(function(j,k){if(j===1)return A.j(k,v)
for(;;)switch(w){case 0:w=3
return A.b(t.F9(),$async$D1)
case 3:s=x.aq,r=0
case 4:w=r===0?7:9
break
case 7:q=null
w=8
break
case 9:p=new A.b1($.bc,s)
p.a=8
w=10
return A.b(p,$async$D1)
case 10:q=k
if(q==null)throw A.y(C.aOs)
case 8:w=11
return A.b(d.$1(q),$async$D1)
case 11:o=k
p=J.S(o)
n=A.c9(p.h(o,"errorCode"))
m=n==null?null:D.k.aa(n)
if(m!=null){if(m===4){w=5
break}throw A.y(A.aX("Failed to open document: "+A.n(p.h(o,"errorCodeStr"))+" ("+A.n(m)+")"))}s=A.DP(null,null,x.bU)
n=new B.aV3(o,f,s,B.eQm(o))
n.Q=B.e7r(n,x.j.a(p.h(o,"pages")))
n.XJ(p.h(o,"missingFonts"))
if(!i)if(!n.d&&!n.f){n.f=!0
p=new B.Qy()
if(s.c)A.az(A.aX(y.r))
l=s.b
if((l.c&4)===0)s.x6(p)
if(!l.gnt())A.az(l.nh())
l.lU(p)}u=n
w=1
break
case 5:++r
w=4
break
case 6:case 1:return A.k(u,v)}})
return A.l($async$D1,v)}}
B.aV3.prototype={
gTV(){var w="docHandle",v="documentId",u=A.K(x.N,x.z),t=this.b,s=J.S(t)
u.n(0,w,s.h(t,w))
if(s.h(t,v)!=null)u.n(0,v,s.h(t,v))
return u},
T0(d,e,f){return this.bQH(d,e,f,f.i("0?"))},
a4V(d,e){return this.T0(d,null,e)},
bQH(d,e,f,g){var w=0,v=A.m(g),u,t=2,s=[],r=this,q,p,o
var $async$T0=A.i(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:if(r.d){u=null
w=1
break}t=4
w=7
return A.b(d.$0(),$async$T0)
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
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$T0,v)},
m(){var w=this.e
return w==null?this.e=this.a3O():w},
a3O(){var w=0,v=A.m(x.H),u=1,t=[],s=[],r=this,q
var $async$a3O=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:r.d=!0
r.y.aM(0)
u=2
w=5
return A.b(B.A_("closeDocument",r.b),$async$a3O)
case 5:s.push(4)
w=3
break
case 2:s=[1]
case 3:u=1
q=r.c
if(q!=null)q.$0()
w=s.pop()
break
case 4:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$a3O,v)},
aaf(){var w=0,v=A.m(x.fA),u,t=this,s,r
var $async$aaf=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=3
return A.b(t.a4V(new B.cBz(t),x.Y),$async$aaf)
case 3:r=e
if(r==null){u=A.a([],x.hs)
w=1
break}s=J.bI(x.j.a(J.w(r,"outline")),new B.cBA(),x.eZ)
s=A.I(s,s.$ti.i("at.E"))
u=s
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$aaf,v)},
aag(d,e,f){return this.cay(d,e,f)},
cax(d,e,f){return this.aag(d,e,f,x.z)},
cay(d,e,f){var w=0,v=A.m(x.H),u,t=this
var $async$aag=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:if(t.d){w=1
break}w=3
return A.b(B.aJD(t,new B.cBE(t,f,D.hc,e,d),x.P),$async$aag)
case 3:case 1:return A.k(u,v)}})
return A.l($async$aag,v)},
a4t(d,e){return this.bOI(d,e)},
bOI(d,e){var w=0,v=A.m(x.H),u,t=this,s
var $async$a4t=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:if(t.d){w=1
break}if(d==null)s=null
else s=J.yo(d.slice(0),A.a2(d).c)
w=3
return A.b(B.aJD(t,new B.cBw(t,e,s),x.P),$async$a4t)
case 3:case 1:return A.k(u,v)}})
return A.l($async$a4t,v)},
aMC(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.Q
g===$&&A.e()
w=g.length
v=A.a([],x.G)
u=A.K(x.S,x.ni)
t=A.H1(new B.cBx(h))
for(g=d.length,s=!e,r=x.oh,q=0;q<d.length;d.length===g||(0,A.J)(d),++q){p=d[q]
o=v.length
n=h.Q
if(o<n.length)if(p===n[o]){v.push(p)
continue}if(B.bBE(p,r)==null)throw A.y(A.d6("Unsupported PdfPage instances found at ["+o+"]","newPages"))
m=o+1
l=B.eJ9(p,m)
v.push(l)
k=J.w(t.hL(),p)
if(k==null)k=-1
if(k!==-1)u.n(0,m,new B.acz(l,k+1))
else{o=!0
if(s){n=h.Q
if(m<=n.length){j=B.bBE(n[m-1],r)
i=B.bBE(l,r)
o=!(j!=null&&i!=null&&j.a===i.a&&j.c===i.c)}}u.n(0,m,new B.Zm(l,o))}}h.Q=A.fX(v,x.jy)
if(u.a!==0||v.length!==w){h.f=!1
if(!h.d)h.y.E(0,new B.wK(h,u))}},
XJ(d){var w,v,u,t,s,r,q,p,o
if(this.d||d==null||J.bG(d))return
w=A.a([],x.nS)
for(v=J.dw(d),v=v.gU(v),u=x.Y;v.t();){t=u.a(v.gC(v).b)
s=J.S(t)
r=A.bk(s.h(t,"face"))
q=D.k.aa(A.i1(s.h(t,"weight")))
p=A.kH(s.h(t,"italic"))
o=D.k.aa(A.i1(s.h(t,"charset")))
o=$.ewO().h(0,o)
o.toString
w.push(new B.aF3(r,q,p,o,D.k.aa(A.i1(s.h(t,"pitchFamily")))))}this.y.E(0,new B.aF_(w))}}
B.aV5.prototype={
V(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o
var $async$V=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:if(r.a){w=1
break}r.a=!0
q=r.b
if(q.a===0){w=1
break}t=4
q=A.I(q,A.N(q).c)
w=7
return A.b(B.A_("cancelRender",A.a6(["renderIds",q],x.X,x.z)),$async$V)
case 7:t=2
w=6
break
case 4:t=3
o=s.pop()
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$V,v)}}
B.MQ.prototype={
a7W(){return new B.aV5(A.as(x.S))},
LO(){var w=0,v=A.m(x.cq),u,t=this,s,r,q,p,o
var $async$LO=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:o=t.a
if(o.d||!t.r){u=null
w=1
break}w=3
return A.b(o.a4V(new B.cBV(t),x.Y),$async$LO)
case 3:s=e
if(s==null){u=null
w=1
break}r=J.S(s)
q=J.bI(x.j.a(r.h(s,"charRects")),new B.cBW(t),x.jP)
p=A.I(q,q.$ti.i("at.E"))
o.XJ(r.h(s,"missingFonts"))
u=new B.QA(A.bk(r.h(s,"fullText")),p)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$LO,v)},
Mj(d,e,f,g,h,i,j,k,l,m,n,o){return this.cg4(d,e,f,g,h,i,j,k,l,m,n,o)},
cg4(a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6){var w=0,v=A.m(x.ds),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$Mj=A.i(function(b8,b9){if(b8===1){s.push(b9)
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
if(b4==null)a4.a=D.k.aa(e)
if(b1==null)a4.b=D.k.aa(d)
o=(a8&131072)!==0
if((a8&65536)!==0&&!o){e=$.bc.h(0,C.fc5)
a0=e==null?$.ewN():e}else a0=null
n=a0
if(a6==null){e=n
e=e==null?null:(e.chs(255,255,255)|4278190080)>>>0
a1=e}else a1=a6
if(a1==null)a1=o?4278190080:4294967295
m=a1
a2=J.D($.bc.h(0,C.dZn),!0)
if(b2==null)a4.e=a2?C.Ht:C.Sm
l=b.G.PdfiumWasmCommunicator.allocateRenderId()
e=p
if(e!=null)e.b.E(0,l)
t=3
w=6
return A.b(f.T0(new B.cBX(a4,q,l,b5,b6,o,m,n,a8,b3,a5),new B.cBY(),x.kg),$async$Mj)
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
if(!J.D(J.w(j,"cancelled"),!0))if(!f.d){e=p
e=e==null?null:e.a
e=e===!0}if(e){a4=i
if(a4!=null)a4.close()
u=null
r=[1]
w=4
break}try{f.XJ(J.w(j,"missingFonts"))
g=x.go.a(J.w(j,"imageData"))
if(g==null){if(i==null){a4=A.aX("The PDFium worker returned no rendered image.")
throw A.y(a4)}f=a4.a
a4=a4.b
e=i
u=new B.acx(f,a4,null,e)
r=[1]
w=4
break}f=a4.a
a4=a4.b
e=J.o1(g,0,null)
d=i
u=new B.acx(f,a4,e,d)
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
if(a4!=null)a4.b.I(0,l)
w=r.pop()
break
case 5:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Mj,v)},
ga8p(d){return this.a},
gc5(){return this.c},
gdj(d){return this.d},
gbf(d){return this.e},
gml(){return this.f},
gj7(){return this.r}}
B.acx.prototype={}
B.b3E.prototype={}
B.aaA.prototype={
J(){var w=null,v=x.C
return new B.Ye(new A.cg(w,v),new A.cg(w,v),w,w)}}
B.Ye.prototype={
gf7(){var w=this.e
if(w===$){w=this.a.fr
this.e=w}return w},
gR2(){var w,v=$.aM.b_$.x.h(0,this.f).gaA()
v.toString
w=x.r.a(v).gO(0)
return this.a.f.Ag(new A.ac(0,0,0+w.a,0+w.b))},
gR5(){var w=$.aM.b_$.x.h(0,this.r).gaA()
w.toString
w=x.r.a(w).gO(0)
return new A.ac(0,0,0+w.a,0+w.b)},
Ix(a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this
if(a4.u(0,D.G)||!isFinite(a4.a)||!isFinite(a4.b)){w=new A.d8(new Float64Array(16))
w.bY(a3)
return w}w=a2.as
if(w!=null&&a2.cx===C.wV){switch(a2.a.e.a){case 0:w=B.e87(a4,D.a9)
break
case 1:w=B.e87(a4,D.B)
break
case 2:w=B.e87(a4,w)
break
case 3:w=a4
break
default:w=null}v=w}else v=a4
u=new A.d8(new Float64Array(16))
u.bY(a3)
u.dG(v.a,v.b,0,1)
t=B.eqS(u,a2.gR5())
if(a2.gR2().ga9U(0))return u
a2.a.toString
w=a2.gR2()
s=a2.CW
r=A.hD()
q=w.c
p=w.a
o=q-p
n=w.d
w=w.b
m=n-w
r.dG(o/2,m/2,0,1)
r.qb(s)
r.dG(-o/2,-m/2,0,1)
s=new A.dT(new Float64Array(3))
s.ex(p,w,0)
s=r.la(s)
o=new A.dT(new Float64Array(3))
o.ex(q,w,0)
o=r.la(o)
w=new A.dT(new Float64Array(3))
w.ex(q,n,0)
w=r.la(w)
q=new A.dT(new Float64Array(3))
q.ex(p,n,0)
q=r.la(q)
p=new Float64Array(3)
new A.dT(p).bY(s)
s=new Float64Array(3)
new A.dT(s).bY(o)
o=new Float64Array(3)
new A.dT(o).bY(w)
w=new Float64Array(3)
new A.dT(w).bY(q)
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
w=new A.dT(new Float64Array(3))
w.ex(k,j,0)
s=new A.dT(new Float64Array(3))
s.ex(i,j,0)
q=new A.dT(new Float64Array(3))
q.ex(i,h,0)
p=new A.dT(new Float64Array(3))
p.ex(k,h,0)
o=new A.dT(new Float64Array(3))
o.bY(w)
w=new A.dT(new Float64Array(3))
w.bY(s)
s=new A.dT(new Float64Array(3))
s.bY(q)
q=new A.dT(new Float64Array(3))
q.bY(p)
g=new Ab.QY(o,w,s,q)
f=B.ep3(g,t)
if(f.u(0,D.G))return u
e=B.eph(u)
d=a3.o_()
w=e.a-f.a*d
s=e.b-f.b*d
a0=new A.d8(new Float64Array(16))
a0.bY(a3)
q=new A.dT(new Float64Array(3))
q.ex(w,s,0)
a0.Nl(q)
a1=B.ep3(g,B.eqS(a0,a2.gR5()))
if(a1.u(0,D.G))return a0
q=a1.a===0
if(!q&&a1.b!==0){w=new A.d8(new Float64Array(16))
w.bY(a3)
return w}w=q?w:0
s=a1.b===0?s:0
q=new A.d8(new Float64Array(16))
q.bY(a3)
p=new A.dT(new Float64Array(3))
p.ex(w,s,0)
q.Nl(p)
return q},
mD(d){var w,v,u
try{w=this.gf7().a.a8c()
if(J.D(w,0)||!isFinite(w))return d
v=this.gf7().n4(d)
return v}catch(u){if(A.a3(u) instanceof A.o5)return d
else throw u}},
aj_(d,e){var w,v,u,t,s,r,q,p,o=this
if(e===1){w=new A.d8(new Float64Array(16))
w.bY(d)
return w}if(e<=0||!isFinite(e)){w=new A.d8(new Float64Array(16))
w.bY(d)
return w}o.a.toString
v=o.gf7().a.o_()
if(v<=0||!isFinite(v)){w=new A.d8(new Float64Array(16))
w.bY(d)
return w}w=o.gR2()
u=w.c-w.a
w=o.gR2()
t=w.d-w.b
if(u>0&&t>0){w=o.gR5()
s=o.gR5()
r=Math.max((w.c-w.a)/u,(s.d-s.b)/t)}else r=0
q=Math.max(v*e,r)
w=o.a
p=A.aF(q,w.CW,w.ch)/v
if(p<=0||!isFinite(p)){w=new A.d8(new Float64Array(16))
w.bY(d)
return w}w=new A.d8(new Float64Array(16))
w.bY(d)
w.kk(p,p,p,1)
return w},
bD7(d,e,f){var w,v,u,t
if(e===0||!isFinite(e)){w=new A.d8(new Float64Array(16))
w.bY(d)
return w}v=this.mD(f)
w=new A.d8(new Float64Array(16))
w.bY(d)
u=v.a
t=v.b
w.dG(u,t,0,1)
w.qb(-e)
w.dG(-u,-t,0,1)
return w},
a2z(d){var w
A:{w=!0
if(C.aAV===d){w=!1
break A}if(C.Bo===d){this.a.toString
break A}if(C.wV===d||d==null){this.a.toString
break A}w=null}return w},
aGr(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return C.Bo
else return C.wV},
bDb(d){var w,v,u,t,s=this
s.a.dx.$1(d)
w=s.z
w===$&&A.e()
v=w.r
if(v!=null&&v.a!=null){w.aR(0)
w=s.z
w.sB(0,w.a)
w=s.w
if(w!=null)w.a.T(0,s.gR3())
s.w=null}w=s.Q
w===$&&A.e()
v=w.r
if(v!=null&&v.a!=null){w.aR(0)
w=s.Q
w.sB(0,w.a)
w=s.x
if(w!=null)w.a.T(0,s.gR4())
s.x=null}s.as=s.cx=null
u=s.gf7().a.o_()
s.ay=u>0&&isFinite(u)?u:1
s.fr=1
w=d.b
s.at=s.mD(w)
v=s.gf7().a
t=new A.d8(new Float64Array(16))
t.bY(v)
s.ax=t
s.dy=w
s.ch=s.CW},
bDd(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=a0.d,d=isFinite(e)
if(!d||e<=0)return
f.bNX()
w=f.gf7().a.o_()
v=f.y=a0.c
u=f.mD(v)
t=f.cx
if(t===C.wV)t=f.cx=f.aGr(a0)
else if(t==null){t=f.aGr(a0)
f.cx=t}if(!f.a2z(t)){f.a.dy.$1(a0)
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
if(m>0&&isFinite(m)&&m!==1)f.gf7().sB(0,f.aj_(f.gf7().a,m))
l=f.mD(v)
k=f.at
if(k==null)k=l
f.gf7().sB(0,f.Ix(f.gf7().a,l.an(0,k)))
j=f.mD(v)
d=f.at
if(d==null||!new A.q(B.Ea(d.a),B.Ea(d.b)).u(0,new A.q(B.Ea(j.a),B.Ea(j.b))))f.at=j
break
case 2:d=a0.r
if(d===0||!isFinite(d)){f.a.dy.$1(a0)
return}t=f.ch
i=(t==null?0:t)+d
f.gf7().sB(0,f.bD7(f.gf7().a,f.CW-i,v))
f.CW=i
break
case 0:h=f.at
if(h==null)h=u
if(e!==1){f.a.dy.$1(a0)
return}if(f.as==null)f.as=B.eVQ(h,u)
g=u.an(0,h)
f.gf7().sB(0,f.Ix(f.gf7().a,g))
f.at=f.mD(v)
break}d=f.gf7().a
v=new A.d8(new Float64Array(16))
v.bY(d)
f.ax=v
f.a.dy.$1(a0)},
bNX(){var w,v,u=this,t=u.at,s=u.ax
if(t==null||s==null||s.u(0,u.gf7().a))return
u.at=u.mD(A.e_(s,t))
w=u.gf7().a
v=new A.d8(new Float64Array(16))
v.bY(w)
u.ax=v},
bD9(d){var w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.db.$1(d)
l.ax=l.at=l.ch=null
w=l.w
if(w!=null)w.a.T(0,l.gR3())
w=l.x
if(w!=null)w.a.T(0,l.gR4())
w=l.z
w===$&&A.e()
w.sB(0,w.a)
w=l.Q
w===$&&A.e()
w.sB(0,w.a)
w=l.cx
if(!l.a2z(w)){l.as=null
return}switch(w){case C.wV:l.a.toString
w=d.a.a
if(w.gdw()<50){l.as=null
return}v=l.gf7().a.B9().a
u=v[0]
v=v[1]
t=A.XV(l.a.cy,u,w.a,0)
s=A.XV(l.a.cy,v,w.b,0)
r=B.epf(w.gdw(),l.a.cy,0.5)
w=t.gA9()
q=s.gA9()
p=x.e
o=A.dr(D.nb,l.z,null)
l.w=new A.b_(o,new A.aL(new A.q(u,v),new A.q(w,q),p),p.i("b_<bp.T>"))
l.z.e=A.cI(0,0,D.k.a6(r*1000),0,0)
o.aj(0,l.gR3())
l.z.c9(0)
break
case C.Bo:l.a.toString
w=d.b
v=Math.abs(w)
if(v<0.1){l.as=null
return}n=l.gf7().a.o_()
m=A.XV(l.a.cy*200,n,w/10,0)
r=B.epf(v,l.a.cy,0.1)
w=m.jc(0,r)
v=l.a
u=v.cx
q=v.CW
w=B.eGN(u,v.ch,q,w,n)
q=x.b
v=A.dr(D.nb,l.Q,null)
l.x=new A.b_(v,new A.aL(n,w,q),q.i("b_<bp.T>"))
l.Q.e=A.cI(0,0,D.k.a6(r*1000),0,0)
v.aj(0,l.gR4())
l.Q.c9(0)
break
case C.aAV:case null:case void 0:break}},
bJb(d){if(x.mI.b(d)){if(this.bCl(d))return
$.nu.cF$.asl(0,d,this.gbDe())}else this.aGs(d)},
bCl(d){var w=d.gdL(d)===D.h1
if(w)this.a.toString
if(w)return!1
w=this.a
if(w.fx!=null){w=w.fy.$1(d)
return w==null?!1:w}return d.gjd().b===0},
aGs(d){var w,v,u,t,s,r,q,p=this,o=null,n=d.gem(),m=d.gbD(d),l=null
if(x.mI.b(d)){u=d.gdL(d)===D.h1
if(u)p.a.toString
if(u){u=p.a.w.$1(d)
if(J.D(u,!0))return
u=p.a.dx
t=m
s=n
u.$1(new A.z0(t,s==null?t:s,0,o))
u=J.b7J(m,d.gjd())
t=d.gjd()
r=A.K1(d.gec(d),o,t,u)
if(!p.a2z(C.wV)){p.a.dy.$1(A.aHn(J.VC(m,d.gjd()),new A.q(-r.a,-r.b),1,J.VC(n,d.gjd()),0,0,1,o,1))
p.a.db.$1(new A.tD(D.jb,0,0))
return}w=p.mD(n)
q=p.mD(J.VC(n,r))
p.gf7().sB(0,p.aHL(p.Ix(p.gf7().a,q.an(0,w))))
p.a.dy.$1(A.aHn(J.VC(m,d.gjd()),new A.q(-r.a,-r.b),1,J.VC(n,r),0,0,1,o,1))
p.a.db.$1(new A.tD(D.jb,0,0))
return}u=p.a.fx
if(u!=null){u.$1(d)
return}if(d.gjd().b===0)return
u=d.gjd()
p.a.toString
l=Math.exp(-u.b/200)}else if(x.ec.b(d)){p.a.go.$1(d)
return}else return
u=p.a.dx
t=m
s=n
u.$1(new A.z0(t,s==null?t:s,0,o))
if(!p.a2z(C.Bo)){p.a.dy.$1(A.aHn(m,D.G,1,n,0,0,l,o,1))
p.a.db.$1(new A.tD(D.jb,0,0))
return}p.cx=C.Bo
try{w=p.mD(n)
p.gf7().sB(0,p.aj_(p.gf7().a,l))
v=p.mD(n)
p.gf7().sB(0,p.aHL(p.Ix(p.gf7().a,J.VC(v,w))))
p.a.dy.$1(A.aHn(m,D.G,1,n,0,0,l,o,1))
p.a.db.$1(new A.tD(D.jb,0,0))}finally{p.cx=null}},
bD4(){var w,v,u,t=this,s=t.z
s===$&&A.e()
s=s.r
if(!(s!=null&&s.a!=null)){t.a.toString
s=t.w
if(s!=null)s.a.T(0,t.gR3())
t.w=null
t.as=null
s=t.z
s.sB(0,s.a)
return}s=t.gf7().a.B9().a
w=t.mD(new A.q(s[0],s[1]))
t.a.toString
s=t.w
v=s.b
s=s.a
u=t.mD(v.a8(0,s.gB(s))).an(0,w)
t.gf7().sB(0,t.Ix(t.gf7().a,u))},
bnz(){var w=$.aM.b_$.x.h(0,this.f).gaA()
w.toString
return x.r.a(w).gO(0)},
boA(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
if(j.gR2().ga9U(0))return C.dOe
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
return B.enq(new A.ac(n,l,m,p?l:w+r))}w=j.bnz()
k=d.Ag(new A.ac(0,0,0+w.a,0+w.b))
t=(k.c-k.a)*f-g.a
r=(k.d-k.b)*f-g.b
w=t<-0.1
q=w?Math.abs(t)*(j.a.k4.a+1)/2:0
u=r<-0.1
o=u?Math.abs(r)*(j.a.k4.b+1)/2:0
n=-(d.a*f+q)
m=w?n:n+t
l=-(d.b*f+o)
return B.enq(new A.ac(n,l,m,u?l:-(d.d*f+o)+r))},
aHL(d){var w,v,u,t,s,r,q,p=B.eph(d),o=d.o_(),n=this.gR5(),m=this.boA(this.a.f,!1,o,new A.ak(n.c-n.a,n.d-n.b))
n=-m.a
w=-m.c
v=Math.min(n,w)
u=Math.max(n,w)
w=-m.b
n=-m.d
t=Math.min(w,n)
s=Math.max(w,n)
r=D.k.K(p.a,v,u)
q=D.k.K(p.b,t,s)
n=new A.d8(new Float64Array(16))
n.bY(d)
w=new A.dT(new Float64Array(3))
w.ex(r,q,0)
n.Nl(w)
return n},
bJ9(d){this.a.toString},
gc8d(){var w,v=this.z
v===$&&A.e()
v=v.r
w=!0
if(!(v!=null&&v.a!=null)){v=this.Q
v===$&&A.e()
v=v.r
if(!(v!=null&&v.a!=null)){v=this.cy
v===$&&A.e()
v=v.r
v=v!=null&&v.a!=null}else v=w}else v=w
return v},
b4a(){var w,v=this,u=v.z
u===$&&A.e()
w=u.r
if(w!=null&&w.a!=null){u.aR(0)
u=v.z
u.sB(0,u.a)
u=v.w
if(u!=null)u.a.T(0,v.gR3())
v.w=null}u=v.Q
u===$&&A.e()
w=u.r
if(w!=null&&w.a!=null){u.aR(0)
u=v.Q
u.sB(0,u.a)
u=v.x
if(u!=null)u.a.T(0,v.gR4())
v.x=null}u=v.cy
u===$&&A.e()
w=u.r
if(w!=null&&w.a!=null){u.aR(0)
u=v.cy
u.sB(0,u.a)
v.dx=null}v.go=v.fy=v.fx=null},
bD5(){var w,v,u,t,s=this,r=s.Q
r===$&&A.e()
r=r.r
if(!(r!=null&&r.a!=null)){s.as=null
r=s.x
if(r!=null)r.a.T(0,s.gR4())
s.x=null
r=s.Q
r.sB(0,r.a)
return}r=s.x
w=r.b
r=r.a
v=w.a8(0,r.gB(r))
r=s.gf7().a.o_()
w=s.y
w===$&&A.e()
u=s.mD(w)
s.gf7().sB(0,s.aj_(s.gf7().a,v/r))
t=s.mD(s.y)
s.gf7().sB(0,s.Ix(s.gf7().a,t.an(0,u)))},
bD6(){this.l(new B.bs2())},
a1(){var w=this,v=null
w.a7()
w.z=A.bH(v,v,v,1,v,w)
w.Q=A.bH(v,v,v,1,v,w)
w.cy=A.bH(v,D.hc,v,1,v,w)
w.gf7().aj(0,w.gaiZ())},
aI(d){var w,v,u,t=this
t.aS(d)
w=t.a
v=w.f
if(!v.u(0,d.f))t.d=v
u=w.fr
if(u===d.fr)return
w=t.gaiZ()
t.gf7().T(0,w)
t.e=u
t.gf7().aj(0,w)},
m(){var w=this,v=w.z
v===$&&A.e()
v.m()
v=w.Q
v===$&&A.e()
v.m()
v=w.cy
v===$&&A.e()
v.m()
w.gf7().T(0,w.gaiZ())
w.a.toString
w.b7l()},
A(d){var w,v,u,t=this,s=null
t.a.toString
w=t.gf7().a
v=t.a.y
u=new B.aSP(v,t.f,D.t,!1,w,s,s)
return A.q6(D.ii,A.ca(D.bs,u,D.E,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,t.gbD8(),t.gbDa(),t.gbDc(),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,!1,new A.q(0,-0.005)),t.r,s,t.gbJ8(),s,s,s,t.gbJa(),s)}}
B.aSP.prototype={
A(d){var w=this,v=null,u=A.JQ(D.aI,A.qt(w.w,new A.hh(w.c,w.d),v,v,w.r,!0),v,1/0,1/0,0,0)
return A.ky(u,w.e,v)}}
B.akJ.prototype={
P(){return"_GestureType."+this.b}}
B.ald.prototype={
aT(){this.ba()
this.c_()
this.h1()},
m(){var w=this,v=w.bX$
if(v!=null)v.T(0,w.gfU())
w.bX$=null
w.Z()}}
B.aQy.prototype={
a9Y(d){return!0},
eA(d,e){return new A.j6(D.Y_,x.cF)},
Z1(d){return!1}}
B.bA4.prototype={
bbU(d){var w,v,u=d.length
if(u===0)u=null
else{w=J.ir(u,x.S)
for(v=0;v<u;++v)w[v]=v
u=this.akj(w)}this.b!==$&&A.bQ()
this.b=u},
ar9(d,e){var w,v=this.a
if(e.length!==v.length)return!1
for(w=0;w<e.length;++w)if(!e[w].u(0,v[w]))return!1
return!0},
Ly(d){return this.c.bu(0,d,new B.bA9(this,d))},
c9n(d,e){var w=A.a([],x.t),v=this.b
v===$&&A.e()
if(v!=null)new B.bA8(this,new B.bA7(e,d),w).$1(v)
D.c.ek(w)
return w},
aoB(d){var w=A.a([],x.t),v=this.b
v===$&&A.e()
if(v!=null)new B.bA6(this,d,w).$1(v)
D.c.ek(w)
return w},
aWZ(d){var w,v={}
v.a=null
v.b=1/0
w=this.b
w===$&&A.e()
if(w!=null)new B.bAc(v,this,new B.bAb(d)).$1(w)
return v.a},
akj(d){var w,v,u,t,s=this,r=null,q=s.a,p=q[D.c.gN(d)]
for(w=A.bV(d,1,r,A.a2(d).c),v=w.$ti,w=new A.b9(w,w.gD(0),v.i("b9<at.E>")),v=v.i("at.E");w.t();){u=w.d
p=p.jG(q[u==null?v.a(u):u])}if(d.length<=8)return new B.a36(p,r,r,d)
D.c.bh(d,new B.bA5(s,p.c-p.a>p.d-p.b))
t=d.length/2|0
return new B.a36(p,s.akj(D.c.dY(d,0,t)),s.akj(D.c.ft(d,t)),r)}}
B.a36.prototype={}
B.bAd.prototype={
cgB(d){var w=this,v=w.b
v.a9(0)
v.U_(v,new A.ab(d,new B.bAe(),A.a2(d).i("ab<1,b2<p,h3>>")))
v=w.c
v.cP(v,new B.bAf(w))
v=w.d
v.cP(v,new B.bAg(w))}}
B.v4.prototype={
u(d,e){var w=this
if(e==null)return!1
return e instanceof B.v4&&w.a.u(0,e.a)&&w.b.u(0,e.b)&&w.c===e.c&&w.d===e.d&&w.e===e.e&&w.f===e.f&&w.r===e.r},
gG(d){var w=this
return A.aU(w.a,w.b,w.c,w.d,w.e,w.f,w.r,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.akH.prototype={
J(){return new B.akI(A.a([],x.hV))},
pG(d,e){return this.c.$2(d,e)}}
B.akI.prototype={
m(){var w,v,u
for(w=this.d,v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u)w[u].m()
this.Z()},
bGn(d){this.d.push(d)
return d},
A(d){return this.a.pG(d,this.gbGm())}}
B.acC.prototype={
J(){return new B.aV7(A.as(x.ik))},
ccj(d,e,f){return this.c.$3(d,e,f)}}
B.aV7.prototype={
A(d){var w=null,v=new A.eh(new B.cC5(this),w),u=this.a
return A.wj(!1,!0,v,w,w,w,w,!0,w,u.d,w,new B.cC6(this),w,w)}}
B.a0N.prototype={
bc7(d,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
for(w=d.length,v=!0,u=0;u<w;++u){t=d[u]
s=t.b
e.b=Math.max(e.b,s)
r=t.d
e.c=Math.min(e.c,r)
v=v&&isFinite(t.a)&&isFinite(s)&&isFinite(t.c)&&isFinite(r)}if(!v||w<=32||a0<192)return
q=D.m.ai(a0-128,64)
e.d=1
s=1
for(;;){if(!(s*32<w&&s*2<=q))break
s*=2
e.d=s}r=e.e=D.m.hG(w+s-1,s)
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
aX_(d,e,f){var w,v,u,t=this,s={}
s.a=f*f
s.b=null
w=new B.bZP(s,d,e)
v=t.d
if(v===0||!isFinite(e.a)||!isFinite(e.b)){w.$2(0,d.length)
return s.b}u=new B.bZO(t,e)
new B.bZQ(s,t,w,u).$4(1,0,v*t.e,u.$1(1))
return s.b},
cbt(d,e){return this.aX_(d,e,1/0)},
cbu(d,e){var w,v=d.length
if(v===0)return null
w=e.b
if(w>this.b)return 0
if(w<this.c)return v-1
v=this.cbt(d,e)
return v==null?0:v}}
B.bZM.prototype={
gD(d){return this.c.length},
aUH(d){var w,v,u,t,s,r,q,p,o=this
for(w=o.c,v=w.length-1,u=d.c,t=d.a;v>=0;--v){s=w[v]
r=s.c.a.deref()
if(r===d&&s.a.a===u.length){D.c.iC(w,v)
w.push(s)
return s.a}if(r==null||s.b===t)o.d=o.d-(128+D.c.iC(w,v).a.f.byteLength)}q=new Float64Array(0)
p=new B.a0N(u.length,q)
p.bc7(u,131072)
u=p.f.byteLength
if(128+u>262144)return p
for(;;){if(!(w.length>=4||o.d+(128+p.f.byteLength)>262144))break
o.d=o.d-(128+D.c.iC(w,0).a.f.byteLength)}w.push(new A.aXB(p,t,new A.oF(new ($.HN())(d),x.gT)))
o.d=o.d+(128+p.f.byteLength)
return p},
Fe(d){D.c.cP(this.c,new B.bZN(this,d))}}
B.bBZ.prototype={
cac(d,e){var w,v,u,t,s,r,q=this,p=q.c,o=p.I(0,e)
if(o!=null){p.n(0,e,o)
return o}w=q.aD5(e)
w=A.I(w,w.$ti.i("L.E"))
w.$flags=1
v=w
w=e.b.length
if(w>262144)return v
u=p.$ti.i("bz<1>")
for(;;){t=p.a
if(t!==0)t=t>=16||q.d+w>262144
else t=!1
if(!t)break
s=new A.bz(p,u).gU(0)
if(!s.t())A.az(A.de())
r=s.gC(0)
q.d=q.d-r.b.length
p.I(0,r)}p.n(0,e,v)
q.d+=w
return v},
c9o(d){var w=this.c
w.cP(w,new B.bC_(this,d))},
aD5(d){return new A.jy(this.bsE(d),x.kK)},
bsE(d){return function(){var w=d
var v=0,u=1,t=[],s,r,q,p,o,n,m,l
return function $async$aD5(e,f,g){if(f===1){t.push(g)
v=u}for(;;)switch(v){case 0:s=w.b,r=s.length,q=w.c,p=0,o=0
case 2:if(!(o<=r)){v=4
break}if(o<r&&s.charCodeAt(o)!==10){v=3
break}v=p<o?5:6
break
case 5:n=D.b.q(D.b.a_(s,p,o))
v=n.length!==0?7:8
break
case 7:m=B.Zo(q,o,p)
l=w.atO(p)
l=l==null?null:l.f
v=9
return e.b=new A.aXo(m,l==null?C.mP:l,n),1
case 9:case 8:case 6:p=o+1
case 3:++o
v=2
break
case 4:return 0
case 1:return e.c=t.at(-1),3}}}}}
B.Mn.prototype={
J(){return new B.b2T()}}
B.b2T.prototype={
A(d){$.aM.p1$.push(new B.dLx(this,d))
return new A.JO(this.d==null,this.a.c,null)}}
B.a9U.prototype={
act(d){var w=d.gaA(),v=this.a
v=A.wT(w.fs(new A.q(v.a,v.b)),w.fs(new A.q(v.c,v.d)))
return v}}
B.act.prototype={
P(){return"PdfFitMode."+this.b}}
B.bBA.prototype={}
B.bBz.prototype={}
B.Zl.prototype={
gD(d){return this.b-this.a+1},
gcdd(){return A.e5k(this.b-this.a+1,new B.bBF(this),x.S)},
u(d,e){var w
if(e==null)return!1
if(this!==e)w=e instanceof B.Zl&&e.a===this.a&&e.b===this.b
else w=!0
return w},
gG(d){return A.aU(this.a,this.b,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
p(d){var w=this.a,v=this.b,u=""+w
return"PdfPageRange("+(w===v?u:u+"-"+v)+")"}}
B.bBd.prototype={
P(){return"PdfCrossAxisAlignment."+this.b}}
B.aId.prototype={
ao(b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=b1.d,a0=b1.a,a1=b1.b,a2=e.a,a3=a2===D.B,a4=new B.bNN(a3),a5=new B.bNO(a3),a6=e.c,a7=e.bEb(a0,e.aIT(a0,a1,a4,a5,C.zP,a6)),a8=a6*a7,a9=e.b*a7,b0=e.aIT(a0,a1,a4,a5,C.zP,a8)
a6=A.a([],x.fh)
for(w=0;w<a0.length;++w){v=a0[w]
v=v.gdj(v)
u=b0[w]
t=a0[w]
a6.push(new A.ak(v*u,t.gbf(t)*b0[w]))}for(v=a6.length,s=0,r=0;r<a6.length;a6.length===v||(0,A.J)(a6),++r){q=a6[r]
s=Math.max(s,A.mA(a4.$2(q.a,q.b)))}v=a1.a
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
m.push(a3?new A.ac(i,f,i+u,f+t):new A.ac(f,i,f+u,i+t))
if(d)l+=g
else{l+=h
if(w<a6.length-1)l+=a9}}if(!d)l+=a8
a6=s+v
return new B.Zk(m,a3?new A.ak(a6,l):new A.ak(l,a6),a8,C.zP,a2)},
bEb(d,e){var w,v,u,t,s,r
for(w=1,v=-1,u=0;u<d.length;++u){t=d[u]
t=t.gdj(t)
s=d[u]
r=t*s.gbf(s)
if(r>v){w=e[u]
v=r}}return w},
aIT(d,e,f,g,h,i){var w,v,u,t,s,r,q
switch(h.a){case 3:case 2:return A.db(d.length,1,!1,x.i)
case 1:w=f.$2(e.a,e.b)-i*2
if(w<=0)return A.db(d.length,1,!1,x.i)
v=A.a([],x.u)
for(u=d.length,t=0;t<d.length;d.length===u||(0,A.J)(d),++t){s=d[t]
v.push(w/f.$2(s.gdj(s),s.gbf(s)))}return v
case 0:v=e.a
u=e.b
r=i*2
w=f.$2(v,u)-r
q=g.$2(v,u)-r
if(w<=0||q<=0)return A.db(d.length,1,!1,x.i)
v=A.a([],x.u)
for(u=d.length,t=0;t<d.length;d.length===u||(0,A.J)(d),++t){s=d[t]
v.push(Math.min(w/f.$2(s.gdj(s),s.gbf(s)),q/g.$2(s.gdj(s),s.gbf(s))))}return v}},
u(d,e){var w,v=this
if(e==null)return!1
if(v!==e){w=!1
if(e instanceof B.aId)if(e.a===v.a)if(e.b===v.b)w=e.c===v.c}else w=!0
return w},
gG(d){return A.aU(this.a,this.b,this.c,C.zP,C.dvI,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.acu.prototype={
aZp(d,e,f){var w,v=this,u=null
if(v.y)return u
if(d<0)throw A.y(A.hJ(d,"bytes",u))
w=!e
if(w&&d>v.ace(f))return u
v.aDf(d,f)
if(v.y)return u
if(w&&v.b+v.e+d>v.a)return u
v.e+=d
if(f)v.f+=d
v.aKd()
return new B.bBp(v,f,d)},
chz(d,e){return this.aZp(d,e,!1)},
ace(d){var w=this,v=w.b,u=w.c,t=d?w.d:0
return Math.max(0,w.a-(v+w.e)+(v-u-t))},
cgj(){return this.ace(!1)},
ZS(d,e){if(d.c)this.c+=e
else if(d.d)this.d+=e},
aDf(d,e){var w,v,u,t,s,r,q,p,o,n=this,m=n.a
if(n.b+n.e+d<=m)return
w=x.jz
v=A.a([],w)
w=A.a([],w)
for(u=n.w,t=A.N(u).c,s=A.cd(u,u.r,t),r=s.$ti.c;s.t();){q=s.d
if(q==null)q=r.a(q)
if(!q.d)w.push(q)}if(!e)for(u=A.cd(u,u.r,t),t=u.$ti.c;u.t();){s=u.d
if(s==null)s=t.a(s)
if(s.d)w.push(s)}for(u=w.length,p=0;p<w.length;w.length===u||(0,A.J)(w),++p){o=w[p]
if(n.b+n.e+d<=m)break
if(o.c)continue
o.m()
v.push(o)}n.bHG(v)},
btd(d){return this.aDf(d,!1)},
bHG(d){var w,v,u,t,s,r,q,p=null,o=null
for(t=d.length,s=0;s<d.length;d.length===t||(0,A.J)(d),++s){w=d[s]
try{w.bID()}catch(r){v=A.a3(r)
u=A.al(r)
if(p==null)p=v
if(o==null)o=u}}if(p!=null){t=p
q=o
q.toString
A.ml(t,q)}},
aKd(){var w=this,v=w.b+w.e
if(v>w.r)w.r=v},
alD(){var w=this
if(w.x||w.y)return
w.x=!0
A.jY(new B.bBo(w))},
m(){this.y=!0
this.eO()}}
B.bBp.prototype={
c1k(d,e,f,g,h){var w,v
if(h<0||h>this.c)throw A.y(A.hJ(h,"retainedBytes",null))
w=this.a
if(w==null)throw A.y(A.aX("Image reservation has already been released"))
this.m()
if(!f&&w.b+w.e+h>w.a)return null
v=new B.acv(w,g,f,!0,h)
w.w.E(0,v)
w.b+=h
w.ZS(v,h)
w.aKd()
return v},
m(){var w,v=this,u=v.a
if(u==null)return
v.a=null
w=v.c
u.e=u.e-w
if(v.b)u.f-=w
u.alD()}}
B.acv.prototype={
acx(d,e){var w,v,u,t=this,s=t.a
if(s==null)return
w=e==null?t.c:e
v=t.c
if(w!==v||d!==t.d){if(!(v&&!w))u=t.d&&!d&&!w
else u=!0
v=t.e
s.ZS(t,-v)
t.c=w
t.d=d
s.ZS(t,v)
if(u)s.alD()}v=s.w
v.I(0,t)
v.E(0,t)
if(e===!1)s.btd(0)},
cho(d){return this.acx(d,null)},
m(){var w,v=this,u=v.a
if(u==null)return
v.a=null
u.w.I(0,v)
w=v.e
u.b=u.b-w
u.ZS(v,-w)
u.alD()},
bID(){return this.b.$0()}}
B.aF9.prototype={}
B.zR.prototype={
au(){var w,v,u,t,s=this.a
B.esL(s.gmT()?s:null)
s=this.k2
w=A.I(s,x.cj)
v=w.length
u=0
for(;u<w.length;w.length===v||(0,A.J)(w),++u){t=w[u]
if(D.c.k(s,t))t.$0()}},
ava(d,e,f,g,h){var w,v,u,t=this
if(t.ax)return
t.aKm()
w=t.e
if(w!=null)w.V(0)
t.y=null
v=t.x
w=!1
if(t.fx==null)if(v!=null)w=B.eWs(v.a,d)
if(w){t.as=h
w=new B.aZa(v.a,!0,v.c,h,g)
t.x=w
if(t.z!=null)t.z=w
return}u=new B.aZa(d,!0,f,h,g)
t.y=u
t.e=A.cD(D.js,new B.cC3(t,u))},
b43(d,e){return this.ava(d,!0,!0,null,e)},
biP(d){var w,v=this
v.ble()
v.z=v.y=null
v.x=d
v.fx=null
v.dy=!1
v.r=new B.xi(0,null,Q.rE,A.N(v).i("xi<zR.T>"))
v.w=C.QQ
v.Q=0
v.as=d.d
v.id.a9(0)
v.ch=v.ay=null
if(B.eQk(d.a)){v.a4D()
return}w=v.f
v.a5o(d,w,!1).c4(new B.cBZ(v,w))},
alb(d,e){var w=this,v=!d
w.azU(v)
w.r=new B.xi(0,null,Q.rE,A.N(w).i("xi<zR.T>"))
w.w=C.QQ
w.id.a9(0)
w.ch=w.ay=null
w.dy=w.cy=!1
w.x=w.fx=null
if(v)w.y=null
w.z=null
w.Q=0
if(e)w.au()},
aKM(d){return this.alb(!1,d)},
bP9(d){return this.alb(d,!0)},
a4D(){return this.alb(!1,!0)},
azU(d){var w,v=this
if(d){w=v.e
if(w!=null)w.V(0)}v.k1.e3(0)
v.k1=new A.bJ(new A.b1($.bc,x.D),x.h);++v.f},
ble(){return this.azU(!0)},
a5o(d,e,f){return this.bTT(d,e,!1)},
bTT(d,e,f){var w=0,v=A.m(x.H),u=this,t
var $async$a5o=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:t=u.a
u.cy=(t.gmT()?t:null)!=null
t=t.gmT()?t:null
t=t==null?null:t.aZE(new B.cC0(u,e,!1,d),x.P)
w=2
return A.b(x.mj.b(t)?t:A.dq(t,x.P),$async$a5o)
case 2:return A.k(null,v)}})
return A.l($async$a5o,v)},
aI4(d){var w,v,u,t=d.length,s=this.w
if(t!==s.length){this.aL4()
return null}w=this.as-1
if(w<0||w>=t)w=0
for(v=0;v<t;++v){u=D.m.a2(w+v,t)
if(!s[u])return d[u]}return null},
aKm(){var w,v=this,u=v.a
u=u.gmT()?u:null
if(u==null)w=null
else{u=u.a.w
u.toString
w=u}u=v.go
if(w==u)return
if(u!=null)v.aKM(!1)
u=v.fy
if(u!=null)u.V(0)
v.go=w
if(w==null)u=null
else{u=w.y
u=new A.e9(u,u.$ti.i("e9<1>")).cZ(new B.cC_(v))}v.fy=u},
aL4(){var w,v,u,t,s=this
if(s.y!=null){s.bP9(!0)
return}w=s.x
s.a4D()
if(w!=null){v=w.a
u=w.c
t=w.d
s.ava(v,!0,u,w.e,t)}},
aah(d){return this.caB(d)},
caB(d){var w=0,v=A.m(x.Q),u,t=this,s,r,q
var $async$aah=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:s=t.k1
r=t.f
q=t.a
q=q.gmT()?q:null
s=q==null?null:q.aZE(new B.cC2(t,r,d,s.a),x.Q)
w=3
return A.b(x.hh.b(s)?s:A.dq(s,x.Q),$async$aah)
case 3:u=f
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$aah,v)},
N8(){var w=0,v=A.m(x.S),u,t=this,s
var $async$N8=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=t.ay
w=s==null?3:4
break
case 3:w=5
return A.b(t.xH(t.r.gD(0)-1),$async$N8)
case 5:u=e
w=1
break
case 4:w=s>0?6:7
break
case 6:--s
t.ay=s
w=8
return A.b(t.xH(s),$async$N8)
case 8:u=e
w=1
break
case 7:u=-1
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$N8,v)},
Gf(){var w=0,v=A.m(x.S),u,t=this,s
var $async$Gf=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=t.ay
w=s==null?3:4
break
case 3:w=5
return A.b(t.xH(0),$async$Gf)
case 5:u=e
w=1
break
case 4:++s
w=s<t.r.gD(0)?6:7
break
case 6:t.ay=s
w=8
return A.b(t.xH(s),$async$Gf)
case 8:u=e
w=1
break
case 7:u=-1
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$Gf,v)},
Yp(d){var w=0,v=A.m(x.H),u=this
var $async$Yp=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=2
return A.b(u.a3v(d),$async$Yp)
case 2:return A.k(null,v)}})
return A.l($async$Yp,v)},
a3v(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n,m,l,k
var $async$a3v=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:m=t.f
l=t.a
k=l.gmT()?l:null
t.ch=d
w=k!=null?3:4
break
case 3:s=d.a
r=d.gzM(0)
q=k.a
p=q.w.Q
p===$&&A.e()
s=s.a-1
o=p[s]
n=q.x.a[s]
s=n.a
p=n.b
w=5
return A.b(B.eQs(q,B.Zn(r,o,new A.ak(n.c-s,n.d-p)).nX(0,s,p),D.H,50),$async$a3v)
case 5:case 4:s=!0
if(!t.ax)if(m===t.f){s=t.ch
s=s==null?d!=null:s!==d}if(s){w=1
break}s=l.gmT()?l:null
if(s!=null){r=d.a
s.a.alT(r.a)}B.esL(l.gmT()?l:null)
t.au()
case 1:return A.k(u,v)}})
return A.l($async$a3v,v)},
b0v(d){var w,v,u,t,s
if(d<1||d>this.w.length)return null
w=d-1
v=this.r.aHz(w)
u=v.a
t=v.b
if(d>=1){s=this.w
w=d<=s.length&&s[w]}else w=!1
if(!w&&t.length===0)return null
return new A.an6(u+t.length,u)},
xH(d){return this.b11(d)},
b11(d){var w=0,v=A.m(x.S),u,t=this
var $async$xH=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:if(d<0||d>=t.r.gD(0)){u=-1
w=1
break}t.ay=d
w=3
return A.b(t.Yp(t.r.h(0,d)),$async$xH)
case 3:u=d
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$xH,v)},
cdf(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.b0v(f.gc5())
if(h==null||h.b===h.a)return
w=j.a
v=w.gmT()?w:i
if(v==null)u=i
else{v=v.a.a
v.toString
v=v.f.ch
u=v}if(u==null)u=A.bW(127,C.H1.M()>>>16&255,C.H1.M()>>>8&255,C.H1.M()&255)
w=w.gmT()?w:i
if(w==null)t=i
else{w=w.a.a
w.toString
w=w.f.CW
t=w}if(t==null)t=A.bW(127,C.RE.M()>>>16&255,C.RE.M()>>>8&255,C.RE.M()&255)
for(w=j.r.B7(0,h.b,h.a),v=w.$ti,w=new A.b9(w,w.gD(0),v.i("b9<at.E>")),s=e.a,r=e.c-s,q=e.b,p=e.d-q,v=v.i("at.E");w.t();){o=w.d
if(o==null)o=v.a(o)
for(n=o.a,m=o.b,m=[B.Zo(n.c,o.c,m)],l=0;l<1;++l){n=B.Zn(m[l],f,new A.ak(r,p))
$.ar()
k=new A.cG(D.aG,D.az,D.aP,D.aS,D.aK)
k.r=(o.u(0,j.ch)?t:u).gB(0)
d.cJ(new A.ac(n.a+s,n.b+q,n.c+s,n.d+q),k)}}},
aj(d,e){this.k2.push(e)
return new B.cC1(this,e)},
T(d,e){return D.c.I(this.k2,e)}}
B.xi.prototype={
aiX(d,e,f,g,h){var w,v,u,t=this,s=null
if(f-e===1)return new B.U6(h,h.length,s,s,t.$ti.i("U6<1>"))
w=D.m.ai(e+f,2)
if(g<w){v=d==null
u=t.aiX(v?s:d.c,e,w,g,h)
v=v?s:d.d
return B.emR(u,v,t.$ti.c)}v=d==null
u=v?s:d.c
return B.emR(u,t.aiX(v?s:d.d,w,f,g,h),t.$ti.c)},
aHz(d){var w,v,u,t,s=this,r=s.b,q=s.a,p=0,o=0
for(;;){w=r==null
if(!(!w&&q-p>1))break
v=D.m.ai(p+q,2)
u=r.c
if(d<v){q=v
r=u}else{w=u==null?null:u.b
o+=w==null?0:w
r=r.d
p=v}}t=w?null:r.a
if(t==null)t=Q.rE
if(t.length!==0){s.c=t
s.d=o}return new A.aXi(o,t)},
gD(d){var w=this.b
w=w==null?null:w.b
return w==null?0:w},
sD(d,e){A.az(A.bU("Search results are read-only."))},
h(d,e){var w,v,u,t,s,r=this,q=e-r.d
if(q>=0&&q<r.c.length)return r.c[q]
w=r.gD(0)
A.aCk(e,w,r,null,null)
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
B7(d,e,f){var w=this,v=w.d,u=e-v,t=f-v
if(u>=0&&t>=u&&t<=w.c.length){v=w.c
A.i9(u,t,v.length,null,null)
return A.bV(v,u,t,A.a2(v).c)}return w.b59(w,e,f)},
gU(d){return new A.oE(this.aj5().a())},
aj5(){return new A.jy(this.bE0(),this.$ti.i("jy<1>"))},
bE0(){var w=this
return function(){var v=0,u=2,t=[],s,r,q,p,o,n
return function $async$aj5(d,e,f){if(e===1){t.push(f)
v=u}for(;;)switch(v){case 0:n=w.b
if(n==null){v=1
break}s=A.a([n],w.$ti.i("o<U6<1>>"))
case 3:if(!(s.length!==0)){v=4
break}r=s.pop()
q=r.a
v=q!=null?5:7
break
case 5:v=8
return d.w8(q)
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
i3(d,e){var w=this.aj5(),v=w.$ti.i("L.E")
if(e)w=A.I(w,v)
else{w=A.I(w,v)
w.$flags=1
w=w}return w},
bv(d){return this.i3(0,!0)},
n(d,e,f){return A.az(A.bU("Search results are read-only."))}}
B.U6.prototype={
gjE(d){return this.b}}
B.aZa.prototype={}
B.EU.prototype={
P(){return"PdfVisibleRenderState."+this.b}}
B.aVh.prototype={
aj(d,e){var w=this
if(w.Y$<=0)w.b=w.a.$0()
w.avn(0,e)},
f4(d){var w,v,u=this
if(u.Y$<=0)return
w=$.eD
if(w.p4$===D.lH){if(u.c)return
u.c=!0
w.p1$.push(new B.cEb(u))
return}v=u.a.$0()
if(v===u.b)return
u.b=v
u.au()}}
B.BR.prototype={
gDU(){var w=this.c
return w===$?this.c=new B.aVh(new B.bC0(this),C.So,$.aA()):w},
aJl(d){var w=this,v=w.a
if(v!=null)v.gel().T(0,w.gaJm())
w.a=d
if(d!=null)d.gel().aj(0,w.gaJm())
w.gDU().f4(0)},
bLt(){var w,v,u
for(w=this.b,v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u)w[u].$0()},
gmT(){var w=this.a,v=null
if(w==null)w=v
else{w=w.w
if(w==null)w=v
else{w=w.Q
w===$&&A.e()}}return w!=null},
aZE(d,e){return this.a.a.c.FL().XO(d,null,!0,e)},
aj(d,e){return this.b.push(e)},
T(d,e){return D.c.I(this.b,e)},
v5(d){var w=this.a
w.toString
return B.H7(w,null,D.H,d)},
aZW(){var w=this.a
w.toString
return B.en3(w,D.H,!1,null)},
aZV(){var w=this.a
w.toString
return B.en2(w,D.H,!1,null)},
acX(d,e,f){return this.cih(d,e,f)},
cih(d,e,f){var w=0,v=A.m(x.H),u=this,t,s,r,q,p
var $async$acX=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:q=u.a
p=q.as.eX(D.G).an(0,e).fA(0,f)
q=q.d
t=q.a
t.toString
t=B.cCc(t,e)
t.toString
q=q.a
q.toString
s=B.MR(q,t)
t=s.a
q=s.b
r=u.a
r.toString
w=2
return A.b(B.cCh(r,new A.q(t+p.a,q+p.b),f,d),$async$acX)
case 2:return A.k(null,v)}})
return A.l($async$acX,v)}}
B.cBH.prototype={
a7t(d){var w=this.x.I(0,d)
if(w!=null)w.m()
w=this.y.I(0,d)
if(w!=null)w.m()},
aok(){var w,v,u,t
for(w=this.x,v=new A.fi(w,w.r,w.e);v.t();){u=v.d.b
if(u!=null)u.V(0)}for(v=this.y,u=new A.fi(v,v.r,v.e);u.t();){t=u.d.b
if(t!=null)t.V(0)}w.a9(0)
v.a9(0)},
garP(){var w,v,u=this,t=u.d
t=A.cw(new A.bz(t,A.N(t).i("bz<1>")),x.S)
w=u.f
t.v(0,new A.bz(w,A.N(w).i("bz<1>")))
w=u.w
t.v(0,new A.bz(w,A.N(w).i("bz<1>")))
w=u.x
v=A.N(w).i("by<1,2>")
t.v(0,new A.eT(new A.V(new A.by(w,v),new B.cBK(),v.i("V<L.E>")),new B.cBL(),v.i("eT<L.E,p>")))
v=u.y
w=A.N(v).i("by<1,2>")
t.v(0,new A.eT(new A.V(new A.by(v,w),new B.cBM(),w.i("V<L.E>")),new B.cBN(),w.i("eT<L.E,p>")))
return t},
bZD(d,e){J.bf(this.f.bu(0,d,new B.cBI()),e)},
c01(d,e,f){var w=this.r
if(w.W(0,d))return!1
w.n(0,d,new A.aXg(f,e))
return!0},
AH(){var w,v,u,t,s=this
s.Uq()
for(w=s.d,v=new A.fi(w,w.r,w.e);v.t();)v.d.V(0)
w.a9(0)
for(w=s.w,v=new A.fi(w,w.r,w.e);v.t();){u=v.d
u.a.V(0)
u.b.V(0)}w.a9(0)
for(w=s.c,v=new A.fi(w,w.r,w.e);v.t();){u=v.d
t=u.c
if(t!=null)t.m()
u.a.m()}w.a9(0)
for(w=s.e,v=new A.fi(w,w.r,w.e);v.t();){u=v.d
t=u.c
if(t!=null)t.m()
u.a.m()}w.a9(0)
s.aok()},
aYp(d){return this.aKv(new B.cBO(d))},
aKv(d){var w,v,u,t,s=this,r=s.c,q=A.cw(new A.bz(r,A.N(r).i("bz<1>")),x.S),p=s.e
q.v(0,new A.bz(p,A.N(p).i("bz<1>")))
w=s.d
q.v(0,new A.bz(w,A.N(w).i("bz<1>")))
w=s.f
q.v(0,new A.bz(w,A.N(w).i("bz<1>")))
w=s.w
q.v(0,new A.bz(w,A.N(w).i("bz<1>")))
w=s.x
q.v(0,new A.bz(w,A.N(w).i("bz<1>")))
w=s.y
q.v(0,new A.bz(w,A.N(w).i("bz<1>")))
for(q=A.cd(q,q.r,A.N(q).c),w=q.$ti.c;q.t();){v=q.d
if(v==null)v=w.a(v)
if(!d.$1(v))continue
s.Ur(v)
u=r.I(0,v)
if(u!=null){t=u.c
if(t!=null)t.m()
u.a.m()}u=p.I(0,v)
if(u!=null){t=u.c
if(t!=null)t.m()
u.a.m()}s.a7t(v)}},
aRN(d){var w=this.w.I(0,d)
if(w!=null){w.a.V(0)
w.b.V(0)}},
aRO(d,e){var w,v,u=this,t=u.d.I(0,d)
if(t!=null)t.V(0)
if(e){t=u.x.h(0,d)
if(t!=null)t.m()
t=u.y.h(0,d)
if(t!=null)t.m()}u.aRN(d)
w=u.f.I(0,d)
if(w!=null){for(t=J.d3(w),v=t.gU(w);v.t();)v.gC(v).V(0)
t.a9(w)}},
Ur(d){return this.aRO(d,!0)},
Uq(){var w,v,u,t=this
t.a=!1
w=t.garP()
w=A.I(w,A.N(w).c)
v=w.length
u=0
for(;u<w.length;w.length===v||(0,A.J)(w),++u)t.Ur(w[u])
t.f.a9(0)},
cgA(d){var w,v,u,t=this
t.Uq()
t.aok()
t.aKv(new B.cBT(t,d,new B.cBU()))
w=t.c
w=A.I(new A.bs(w,A.N(w).i("bs<2>")),x.m)
v=t.e
D.c.v(w,new A.bs(v,A.N(v).i("bs<2>")))
v=w.length
u=0
for(;u<v;++u)w[u].e=!0},
aWJ(d,e){var w,v,u,t,s=this
if(e==null){w=s.c.I(0,d)
if(w!=null)w.m()
v=s.e.I(0,d)
if(v!=null)v.m()
s.a7t(d)
return}v=new B.cBJ(A.n(e.gdj(e))+"x"+A.n(e.gbf(e))+"/"+e.gml().a)
u=s.c.h(0,d)
if(u!=null&&!v.$1(u))u.e=!0
t=s.e.h(0,d)
if(t!=null&&!v.$1(t))t.e=!0
s.a7t(d)},
cfM(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m
D.c.bh(d,new B.cBP(g))
w=new B.cBS()
v=this.c
u=this.e
t=new A.bs(v,A.N(v).i("bs<2>")).c1(0,0,new B.cBQ(w))+new A.bs(u,A.N(u).i("bs<2>")).c1(0,0,new B.cBR(w))
for(s=d.length,r=0;r<d.length;d.length===s||(0,A.J)(d),++r){q=d[r]
if(t<=e)break
p=v.I(0,q)
if(p!=null){o=p.a
t-=w.$1(o)
n=p.c
if(n!=null)n.m()
o.m()}m=u.I(0,q)
if(m!=null){o=m.a
t-=w.$1(o)
n=m.c
if(n!=null)n.m()
o.m()}}}}
B.rO.prototype={}
B.anV.prototype={
gaqr(){var w=this.b
w=w==null?null:w.b!=null
return w===!0},
cfi(d){var w=this.b
if(w!=null)w.V(0)
w=++this.a
if(w<3&&d!=null)this.b=A.cD(A.cI(0,0,w===1?250:1000,0,0),d)},
m(){var w=this.b
return w==null?null:w.V(0)}}
B.aV6.prototype={}
B.a4j.prototype={
P(){return"_VisiblePageImageKind."+this.b}}
B.Ub.prototype={}
B.cBg.prototype={}
B.qE.prototype={
m(){var w=this.c
if(w!=null)w.m()
this.a.m()}}
B.MP.prototype={}
B.ccb.prototype={
aS7(){var w=this.b
this.b=null
if(w!=null)w.e3(0)},
c10(){var w,v,u
for(w=this.d,v=new A.fi(w,w.r,w.e);v.t();){u=v.d.b
if(u!=null)u.V(0)}w.a9(0)}}
B.bBq.prototype={}
B.cBG.prototype={
aVo(d){return new A.jy(this.c8y(d),x.mr)},
c8y(d){var w=this
return function(){var v=d
var u=0,t=1,s=[],r,q,p
return function $async$aVo(e,f,g){if(f===1){s.push(g)
u=t}for(;;)switch(u){case 0:q=w.a
p=A.N(q).i("bs<2>")
q=A.I(new A.bs(q,p),p.i("L.E"))
p=A.a2(q).i("e0<1>")
q=new A.e0(q,p)
q=new A.b9(q,q.gD(0),p.i("b9<at.E>"))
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
B.aV4.prototype={
dM(d){return this.f!==d.f}}
B.a27.prototype={
ag(d,e){return this.b.$2(d,e)},
bj(d){return!0},
Lr(d){var w=this.c
if(w==null)return!1
return w.$1(d)}}
B.c5T.prototype={
gajp(){var w,v=this.b
if(v===$){w=x.S
v=this.b=new B.bAd(new B.c5U(this),A.K(w,x.jy),A.K(w,x.jM),A.K(w,x.ll))}return v},
cgk(){var w,v=this
v.c=D.a3
v.e=v.d=null
w=v.gajp()
w.b.a9(0)
w.c.a9(0)
w.d.a9(0)}}
B.aVg.prototype={
sB(d,e){this.cm(0,B.zS(this.ax,e,null,!1))},
au(){if(this.ay){this.ch=!0
return}this.adY()},
aZ1(d){var w=this
w.ay=!0
try{d.$0()}finally{w.ay=!1}if(!w.ch)return
w.ch=!1
A.J2(new B.cEa(w),x.P)}}
B.a45.prototype={
P(){return"_TextSelectionPart."+this.b}}
B.a3L.prototype={
P(){return"_SelectedTextVisitResult."+this.b}}
B.JZ.prototype={
u(d,e){if(e==null)return!1
if(this===e)return!0
if(!(e instanceof B.JZ))return!1
return this.a.u(0,e.a)&&this.b===e.b},
aug(d,e){var w=this.a.a,v=e.a.a
if(w!==v)return w<v
return this.b<e.b},
auf(d,e){var w=this.a.a,v=e.a.a
if(w!==v)return w<v
return this.b<=e.b},
gG(d){return this.a.gG(0)^D.m.gG(this.b)},
p(d){return C.fc8.p(0)+"(text: "+this.a.p(0)+", index: "+this.b+")"}}
B.nF.prototype={
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
if(!(e instanceof B.nF))return!1
return w.a.u(0,e.a)&&w.b===e.b&&w.c===e.c&&w.d.u(0,e.d)&&w.e===e.e},
gG(d){var w=this,v=w.a
return(A.aU(v.a,v.b,v.c,v.d,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)^A.hj(w.b)^A.hj(w.c)^w.d.gG(0)^D.m.gG(w.e))>>>0}}
B.aFa.prototype={
P(){return"PdfTextSelectionAnchorType."+this.b}}
B.Zk.prototype={
gaTJ(){return this.e},
gav8(){var w,v=this,u=v.r
if(u===$){w=v.bkW()
v.r!==$&&A.aW()
v.r=w
u=w}return u},
bkW(){var w,v,u,t,s,r=this.gaTJ()===D.B,q=A.a([],x.bG)
for(w=this.a,v=null,u=0;u<w.length;++u){t=w[u]
if(v!=null)if(r)s=t.b<v.d&&t.d>v.b
else s=t.a<v.c&&t.c>v.a
else s=!1
if(s){q[q.length-1]=new B.Zl(D.c.gam(q).a,u+1)
v=v.jG(t)
continue}s=u+1
q.push(new B.Zl(s,s))
v=t}return q},
gb3V(){var w,v,u,t,s,r=this,q=r.w
if(q===$){w=A.a([],x.oR)
for(v=r.gav8(),u=v.length,t=x.mW,s=0;s<v.length;v.length===u||(0,A.J)(v),++s)w.push(v[s].gcdd().e1(0,new B.bBB(r),t).i2(0,new B.bBC()))
r.w!==$&&A.aW()
r.w=w
q=w}return q},
b3W(d){var w,v,u,t,s
if(d<1||d>this.a.length)return-1
w=this.gav8()
v=w.length-1
for(u=0;u<=v;){t=D.m.ia(u+v,1)
s=w[t]
if(d<s.a)v=t-1
else if(d>s.b)u=t+1
else return t}return-1},
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
if(!(e instanceof B.Zk))return!1
return A.fD(w.a,e.a)&&w.b.u(0,e.b)&&w.c===e.c&&w.d===e.d&&w.e===e.e&&A.fD(null,null)},
gG(d){var w=this,v=A.e4(w.a)
return A.aU(v,w.b,w.c,w.d,w.e,null,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.aF5.prototype={
u(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof B.aF5&&e.a===this.a&&e.b.u(0,this.b)},
gG(d){var w=this.b
return(A.hj(this.a)^D.k.gG(w.a)^D.k.gG(w.b))>>>0}}
B.Zp.prototype={
J(){var w=null,v=x.S
return new B.amu(new B.ccb(A.as(v),A.K(v,x.eb)),new A.cg(w,x.at),C.c5S,B.en_(),B.en_(),A.DP(w,w,x.md),new B.bZM(A.a([],x.m0)),new B.bBZ(new A.rb(x.fO)),A.K(v,x.hh),A.as(x.ez),D.Z,C.l8,C.l8,C.aog,D.G,D.W,new B.cBG(A.K(x.K,x.m8)),D.G,C.l8,w,w)}}
B.amu.prototype={
gel(){var w,v,u=this,t=u.e
if(t===$){w=A.hD()
v=$.aA()
u.e!==$&&A.aW()
t=u.e=new B.aVg(u,w,v)}return t},
gajq(){var w=this.k2
return w===$?this.k2=B.eip(9007199254740991):w},
gkM(){var w=this.a.f.y1
return w==null?this.gajq():w},
gHo(){var w=this.ok
return w===$?this.ok=new B.c5T(this,D.a3):w},
a1(){var w,v=this,u=null
v.a7()
v.k3=v.gkM().a
v.gkM().aj(0,B.cCQ(v))
$.z1.gtF().aj(0,v.gaIE())
w=$.en9+1
$.en9=w
v.pZ!==$&&A.bQ()
v.pZ=w
B.a5a()
w=A.bH(u,D.H,u,1,u,v)
v.f!==$&&A.bQ()
v.f=w
v.TT(u)
v.bXa()
v.aPR()
v.bXR()
v.akT()},
gaki(){this.a.toString
return 4294967295},
aI(d){var w,v,u,t=this
t.aS(d)
if(!t.z){w=t.a.f.c.u(0,d.f.c)
w=!w}else w=!0
t.z=w
w=t.a
v=d.f
u=v.y1
if(w.f.y1!=u){w=u==null?t.gajq():u
w.T(0,B.cCQ(t))
t.k3=t.gkM().a
t.k4=!1
t.gkM().aj(0,B.cCQ(t))
t.id.AH()
t.k1.AH()}t.a.toString
t.TT(d)
w=t.a
if(!J.D(w.f.Y,v.Y))t.aPR()
t.a.toString
w=t.d
if(w!=null)w.gDU().f4(0)},
bXa(){var w,v=this,u=v.a4
if(u!=null)u.a=null
v.a.toString
u=new B.cCU()
v.a4=u
w=v.d
if(w!=null)u.a=w},
aPR(){var w,v=this,u=v.bm
if(u!=null)u.a=null
u=v.a.f.Y
if(u==null)u=C.dwo
u=new B.bC4(u.a,0.1,!0,null,u.d)
v.bm=u
w=v.d
if(w!=null)u.a=w},
bXR(){this.a.toString
this.bc=new B.bC6()},
TT(d){return this.bYZ(d)},
bYZ(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o
var $async$TT=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:o=t.a
if(o.u(0,d)){w=1
break}s=d==null
r=s?null:d.c.b
w=J.D(r,o.c.b)?3:5
break
case 3:o=t.a.f
r=s?null:d.f
q=!0
if(r!=null)if(r.b.u(0,o.b))if(r.c.u(0,o.c))if(r.f===o.f)if(r.at===o.at)if(J.D(r.ch,o.ch))if(J.D(r.CW,o.CW))if(C.tY.u(0,C.tY))if(r.k1===o.k1)if(r.rx===o.rx)if(r.x2===o.x2)if(r.y2===o.y2)if(r.bG===o.bG){o=J.D(r.Y,o.Y)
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
o=s?null:C.vV
if(C.vV!==o){t.id.AH()
t.k1.AH()}}w=1
break
w=4
break
case 5:if(!s){o=d.c.FL()
o.b.I(0,t.gak9())
o.SN()}p=t.a.c
w=6
return A.b(B.a5a(),$async$TT)
case 6:if(t.c==null||!p.b.u(0,t.a.c.b)){w=1
break}o=t.a.c.FL()
o.aj(0,t.gak9())
o.mf(0)
case 4:t.a3z()
case 1:return A.k(u,v)}})
return A.l($async$TT,v)},
a3z(){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n,m
var $async$a3z=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:n=t.a.c.FL().c
m=t.w
if(m!=null&&n===m){if(!J.D(t.it,t.a.c.b)){t.it=t.a.c.b
m=t.d
if(m!=null)m.gDU().f4(0)}w=1
break}++t.cy
s=!1
if(n!=null)if(t.ax!=null){if(J.D(t.it,t.a.c.b))if(t.w!=null){m=x.l6.a($.bc.h(0,$.eyF()))
m=m==null?null:m.a.deref()
r=t.w
r=m==null?r==null:m===r
m=r}else m=s
else m=s
s=m}if(s){m=t.ax
m.toString
q=t.Hy(n,m)}else q=null
t.aO0(!1,n)
t.ay=q
p=t.a.c.FL()
o=p.c
if(o==null){if(t.c!=null)t.l(new B.cD5())
t.aIe()
if(p.d!=null)t.IY(!1)
w=1
break}t.w=o
t.it=t.a.c.b
m=B.eis(o)
t.p4=m
t.R8=new B.bBH(m,A.as(x.S))
m=t.d
if(m==null){m=t.a.d
t.d=m}m.aJl(t)
t.gel().aj(0,t.gaIy())
m=o.y
t.dy=new A.e9(m,m.$ti.i("e9<1>")).cZ(t.gbIq())
m=t.a4
if(m!=null){r=t.d
r.toString
m.a=r}m=t.bm
if(m!=null){r=t.d
r.toString
m.a=r}t.bX0()
if(t.c!=null)t.l(new B.cD6())
t.aIe()
t.vF()
case 1:return A.k(u,v)}})
return A.l($async$a3z,v)},
aO0(d,e){var w,v,u,t=this
t.y=t.x=null
t.z=!0
w=t.dy
if(w!=null)w.V(0)
t.dy=null
t.bnN()
w=t.ry
if(w!=null)w.V(0)
t.ry=null
t.bNE()
if(d){w=t.id
w.Uq()
v=t.k1
v.Uq()
w.AH()
v.AH()}else t.bOH(e)
t.eL=null
t.gHo().cgk()
w=t.R8
if(w!=null){u=w.a
w.a=null
if(u!=null)u.aKG(w.b,D.Tj)
w.b=A.as(x.S)}t.p4=t.RG=t.R8=null
w=t.p3
w.c.a9(0)
w.d=0
w=t.p2
D.c.a9(w.c)
w.d=0
t.rx.a9(0)
if(d){t.xr=null
t.y1.a9(0)}else B.cDC(t,!1)
w=t.CW
w.c.a9(0)
w.c10()
w.aS7()
w.a=!1
t.R=t.ax=t.ay=null
t.ch=!1
t.gel().T(0,t.gaIy())
w=t.d
if(w!=null)w.aJl(null)
t.w=null},
bUD(d){return this.aO0(d,null)},
bOH(d){var w,v,u,t=this
t.k1.AH()
w=t.w
v=!0
if(d!=null)if(w!=null)if(J.D(t.it,t.a.c.b)){v=d.Q
v===$&&A.e()
v=v.length
u=w.Q
u===$&&A.e()
u=v!==u.length
v=u}if(v){t.id.AH()
return}t.id.cgA(d)},
vF(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g
var $async$vF=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:i=r.w
h=new B.cD1(r,r.cx,i)
if(i==null||!h.$0()){w=1
break}o=i.Q
o===$&&A.e()
w=o.length!==0?3:4
break
case 3:w=5
return A.b($.aM.gVr(),$async$vF)
case 5:if(!h.$0()){w=1
break}o=r.fr
o=o==null?null:o.c
w=6
return A.b(x.p8.b(o)?o:A.dq(o,x.H),$async$vF)
case 6:if(!h.$0()){w=1
break}o=r.ay
if(o==null)o=r.a.r
n=r.Hy(i,o)
o=x.fT
m=o.i("V<L.E>")
l=A.I(new A.V(new A.V(A.a([n-1,n,n+1],x.t),new B.cCY(i),o),new B.cCZ(i),m),m.i("L.E"))
q=l
w=J.aq(q)!==0?7:8
break
case 7:t=10
w=13
return A.b(B.bBl(i,q),$async$vF)
case 13:t=2
w=12
break
case 10:t=9
g=s.pop()
p=A.a3(g)
A.HF().$1("PdfViewer: Priority page loading failed: "+A.n(p))
w=12
break
case 9:w=2
break
case 12:case 8:case 4:if(!h.$0()){w=1
break}w=14
return A.b(A.fO(r.a.f.cF.a,null,x.z),$async$vF)
case 14:if(!h.$0()){w=1
break}r.a.toString
j=new A.z7()
$.Al()
j.ha(0)
o=r.ay
if(o==null)o=r.a.r
n=r.Hy(i,o)
w=15
return A.b(i.cax(r.w,new B.cD_(h,j),n),$async$vF)
case 15:if(!h.$0()){w=1
break}h=i.Q
h===$&&A.e()
w=D.c.cK(h,new B.cD0())?16:17
break
case 16:w=18
return A.b(r.IY(!0),$async$vF)
case 18:case 17:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$vF,v)},
aIe(){if(this.a.f.k4!=null)A.J2(new B.cD4(this),x.H)},
m(){var w,v=this
v.gkM().T(0,B.cCQ(v))
$.z1.gtF().T(0,v.gaIE())
$.dOa.I(0,v)
w=v.a.c.FL()
w.b.I(0,v.gak9())
w.SN()
v.bUD(!0)
w=v.gajq()
w.y=!0
w.eO()
w=v.bW
if(w!=null){w.x.eD$.I(0,w)
w.Zn()}w=v.a4
if(w!=null)w.a=null
w=v.bm
if(w!=null)w.a=null
w=v.f
w===$&&A.e()
w.m()
w=v.gel()
w.a4$=$.aA()
w.Y$=0
v.b9R()},
bJq(){return B.kb(this,!1)},
bIZ(){var w=this
B.e7C(w)
if(w.d2)B.en1(w)
w.a.toString
B.kb(w,!1)},
bX0(){this.a.toString
return},
bnN(){var w=this.fr
if(w!=null){w=w.b
if(w!=null)w.V(0)}this.fx=this.fr=null},
bIr(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a0 instanceof B.wK){for(w=d.y1,w=A.cd(w,w.r,A.N(w).c),v=w.$ti.c;w.t();){u=w.d;(u==null?v.a(u):u).$1(a0)}w=a0.a
v=w.Q
v===$&&A.e()
t=v.length
v=d.x
if(v!=null&&t<v.a.length){v=d.p2
D.c.a9(v.c)
v.d=0
d.id.aYp(t)
d.k1.aYp(t)}v=d.z=!0
for(s=a0.b,r=A.N(s),q=new A.by(s,r.i("by<1,2>")).gU(0),p=d.p2,o=d.p3,n=d.k1,m=d.id;q.t();){l=q.d
k=l.a
m.Ur(k)
n.Ur(k)
j=l.b
i=j instanceof B.Zm&&!j.b
m.aWJ(k,i?j.a:null)
n.aWJ(k,i?j.a:null)
h=d.gHo()
g=h.gajp()
g.c.I(0,k)
g.d.I(0,k)
g=h.e
if((g==null?null:g.gc5())===k){h.d=h.e=null
h.c=D.a3}h=d.p4
if(h!=null)h.Fe(k)
p.Fe(k)
o.c9o(k)}q=d.x1
if(q!=null&&d.x2!=null){q=q.a.a
p=d.x2.a.a
f=Math.min(q,p)
e=Math.max(q,p)
if(!(e>w.Q.length)?new A.bz(s,r.i("bz<1>")).aN(0,new B.cD7(f,e)):v)B.cDC(d,!1)}B.kb(d,!1)}else if(a0 instanceof B.Qy)d.IY(!0)},
IY(d){return this.bHF(d)},
bHF(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n,m,l
var $async$IY=A.i(function(e,f){if(e===1)return A.j(f,v)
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
n===$&&A.e()
n=n.length!==0}w=n?3:4
break
case 3:w=!t.aGG()&&!t.gaGo()?5:6
break
case 5:m=s.b
w=7
return A.b((m==null?s.b=new A.bJ(new A.b1($.bc,x.D),x.h):m).a,$async$IY)
case 7:case 6:if(t.c!=null?q!==t.w:r){w=1
break}if(t.gaGo())l.a=!1
case 4:A.J2(new B.cD3(l,t,q,p,o.b),x.P)
case 1:return A.k(u,v)}})
return A.l($async$IY,v)},
aGG(){var w,v=this,u=v.w
if(u==null)return!1
w=v.ay
w=v.id.c.h(0,v.Hy(u,w==null?v.a.r:w))
w=(w==null?null:w.e)===!1
if(!w)v.a.toString
return w},
gaGo(){var w,v=this,u=v.w,t=!0
if(B.eQU(v))if(u!=null){t=u.Q
t===$&&A.e()
t=t.length===0}if(t)return!1
t=v.ay
w=v.Hy(u,t==null?v.a.r:t)
t=u.Q
t===$&&A.e()
if(!t[w-1].gj7()){t=v.CW.d.h(0,w)
t=(t==null?null:t.a>=3)===!0}else t=!1
return t},
aB9(){var w=this.CW
if(w.b==null||!this.aGG())return
w.aS7()},
A(d){var w,v,u,t=this,s=null,r=t.a.c.FL(),q=r.d
if(q!=null){w=t.a
v=w.f
u=v.aw
if(u==null)u=B.f5u()
return A.v(s,u.$4(d,q,r.e,w.c),D.h,v.b,s,s,s,s,s,s,s,s,s,s)}if(t.w==null){q=t.a.f
w=q.af
w=w==null?s:w.$3(d,r.r,r.w)
return A.v(s,w,D.h,q.b,s,s,s,s,s,s,s,s,s,s)}q=t.a.f
return A.v(s,new B.acC(B.eQD(t),new B.cDs(t),C.C0,new B.afD(new B.cDt(t),t.p1,s,x.p6),s),D.h,q.b,s,s,s,s,s,s,s,s,s,s)},
bkU(d,e){var w,v,u,t,s,r,q,p,o,n=this,m=n.Y
if(B.e4r(m))return D.G
w=n.x
w.toString
v=B.BQ(d,e,0)
u=-m.a
w=w.b
t=w.a+m.c
s=-m.b
r=w.b+m.d
if(n.eR!=null)n.a.toString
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
return new A.q(p,o)},
afK(d,e,f){var w,v=this.as
v.toString
this.axm(v,d.a[0],e)
w=this.bkU(d,f)
if(w.u(0,D.G))return d
v=new A.d8(new Float64Array(16))
v.bY(d)
v.dG(-w.a,-w.b,0,1)
return v},
afJ(d,e){return this.afK(d,null,e)},
bXb(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this
if(d.b<=0)return
w=k.cy
v=k.bwU()
u=k.as
if(u==null)u=D.ay
t=k.x
s=k.at
s===$&&A.e()
r=new B.acE(u,t,s.a,s.c,s.d)
if(k.ch){u=k.gel().a
s=k.as
s.toString
q=B.BQ(u,s,0)}else q=D.cC
p=k.as
u=J.D(p,d)
o=!u
k.as=d
if(o)k.z=!0
n=k.bOF()
if(k.cN!=null){t=t==null?null:t.a.length
s=k.x
t=t!=(s==null?null:s.a.length)}else t=!1
if(t){t=k.f
t===$&&A.e()
t.aR(0)
k.cN=null}k.akT()
k.go=k.bc.atG(k.at)
t=k.at
s=k.gel()
k.ZR(d,Math.max(t.a,s.a.a[0]))
t=k.x
m=k.at
l=new B.acE(d,t,m.a,m.c,m.d)
m=new B.cDb(k,o,d,p)
if(!k.ch&&t!=null){k.ch=!0
s.aZ1(new B.cDc(k,d))
A.J2(new B.cDd(k,w,m),x.P)}else if(n&&u)s.aZ1(new B.cDe(k,r,l,q,v))
else if(n||o)A.J2(new B.cDf(k,w,r,l,q,v,n,o,m),x.P)
else if(v!=null&&k.ax!==v)k.alT(v)},
aA9(d){var w=this.x
if(d!=null)if(w!=null)this.a.toString
return},
amm(){var w=this.fy,v=w.gaF()
if((v==null?null:v.gc8d())===!0){w=w.gaF()
if(w!=null)w.b4a()}},
bPn(){var w,v,u,t,s,r=this,q=r.ay
if(q!=null)return q
w=null
try{u=r.a
t=u.r
w=t}catch(s){v=A.a3(s)
A.HF().$1("PdfViewer: Initial page calculation failed: "+A.n(v))
w=r.a.r}u=r.w
u.toString
return r.ay=r.Hy(u,w)},
Hy(d,e){var w=d.Q
w===$&&A.e()
w=w.length
return w===0?e:D.m.K(e,1,w)},
bvL(d,e,f){var w,v,u,t,s,r,q,p
for(w=[d,d-1,d+1],v=w.length,u=e.a,t=f.a,s=f.b,r=0;r<v;++r){q=w[r]
if(q>=1&&q<=u.length){p=this.bHT(new A.q(t,s),e,q)
if(p!=null)return p.a}}return null},
bC5(d,e,f){var w,v,u,t,s=null,r=this.w
if(r==null)w=s
else{r=r.Q
r===$&&A.e()
w=r}if(w==null)return s
r=d.a
if(e>=r.length)return s
v=r[e]
if(v.k(0,f)){u=w[e]
r=v.a
t=v.b
return new B.aF5(u,B.bzM(f.an(0,new A.q(r,t)),u,new A.ak(v.c-r,v.d-t)))}else return s},
bHT(d,e,f){var w,v,u,t,s=1/this.gel().a.a[0]
for(w=d,v=D.G,u=0;u<500;++u){t=this.bC5(e,f,w)
if(t!=null)return new A.aX4(t,v)
v=new A.q(v.a+s,v.b+0)
w=new A.q(w.a+s,w.b+0)}return null},
akt(){var w=this,v=w.bd
if(v!=null)v.V(0)
w.bd=null
w.bR=!0
v=w.cF
if(v!=null)v.V(0)
w.a.toString
w.d2=!1},
bNE(){var w,v,u=this
B.aVe(u)
B.amv(u,!1)
w=u.f
w===$&&A.e()
v=w.r
if(v!=null&&v.a!=null)w.aR(0)
u.cN=null
w=u.bd
if(w!=null)w.V(0)
u.bd=null
u.bR=!1
w=u.cF
if(w!=null)w.V(0)
u.cF=null
u.d2=!1
w=u.h3
if(w!=null)w.V(0)
u.h3=null
w=u.a91
if(w!=null)w.V(0)
u.a91=null},
aml(){var w=this,v=w.bd
if(v!=null)v.V(0)
if(w.c==null)return
w.bd=A.cD(D.cR,new B.cDa(w))},
alT(d){var w=this,v=w.ax
if(v!==d){w.ax=d
if(w.a.f.R8!=null)A.J2(new B.cD9(w),x.H)}},
bkV(d,e,f){var w,v,u,t,s,r,q,p
if(f){w=d.c
v=e.a
if(w<=v||d.a>=e.c)return 0
u=d.a
v=u<v?v:u
t=e.c
return D.k.K(((w>t?t:w)-v)/(w-u),0,1)}else{s=d.d
r=e.b
if(s<=r||d.b>=e.d)return 0
q=d.b
r=q<r?r:q
p=e.d
return D.k.K(((s>p?p:s)-r)/(s-q),0,1)}},
bwU(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this
if(a5.x==null||a5.as==null)return null
a5.a.toString
w=a5.gel().a
v=a5.as
v.toString
u=B.BQ(w,v,0)
t=a5.x
v=t.b
w=v.a
v=v.b
s=w>v
r=a5.Q
q=A.K(x.S,x.i)
for(p=a5.y.c9n(u,s),o=p.length,n=t.a,m=0;m<p.length;p.length===o||(0,A.J)(p),++m){l=p[m]
k=a5.bkV(n[l],u,s)
if(k>0)q.n(0,l+1,k)}if(q.a===0){w=a5.ax
return w==null?1:w}j=a5.ax
p=q.$ti
o=p.i("by<1,2>")
i=o.i("eT<L.E,p>")
h=A.I(new A.eT(new A.V(new A.by(q,o),new B.cCV(),o.i("V<L.E>")),new B.cCW(),i),i.i("L.E"))
if(a5.dx){if(h.length<2&&r)a5.dx=!1}else if(h.length>=3||!r)a5.dx=!0
g=q.h(0,a5.R)
if((g==null?0:g)>=0.5)return a5.R
if(a5.R!=null){i=a5.f
i===$&&A.e()
i=i.r
i=!(i!=null&&i.a!=null)}else i=!1
if(i)a5.R=null
if(a5.dx){f=s?u.a:u.b
w=s?w:v
e=w-(s?u.c-u.a:u.d-u.b)
d=e>0?D.k.K(f/e,0,1):0
return D.m.K(D.k.dr(d*n.length)+1,1,n.length)}if(j!=null){a0=q.h(0,j)
if((a0==null?0:a0)>=1){if(D.c.k(h,1)&&j!==1)return 1
if(D.c.k(h,n.length)&&j!==n.length)return n.length
return j}a1=new A.bz(q,p.i("bz<1>")).gN(0)
for(w=new A.by(q,o).gU(0),a2=0;w.t();){a3=w.d
a4=a3.b
if(!(a4>a2))v=a4===a2&&Math.abs(j-a3.a)<Math.abs(j-a1)
else v=!0
if(v){a1=a3.a
a2=a4}}return a1}return new A.by(q,o).i2(0,new B.cCX()).a},
bDN(d,e){var w,v,u,t=d.length
if(t<=1)return!0
for(--t,w=0;w<t;){v=d[w];++w
u=d[w]
if(e){if(u.a<v.c-1)return!1}else if(u.b<v.d-1)return!1}return!0},
bOF(){var w,v,u,t,s,r=this,q=null,p=r.w
if(p==null){r.y=r.x=null
return!1}if(!r.z&&r.x!=null)return!1
w=r.a.f
p=p.Q
p===$&&A.e()
v=r.as
if(v==null)v=D.ay
u=w.c.ao(new B.bBz(p,v,!1))
r.z=!1
p=r.x
p=p==null?q:p.b
w=u.b
v=!1
if(J.D(p,w)){p=r.x
t=p==null
s=t?q:p.c
if(s===u.c){s=t?q:p.d
if(s===u.d){p=t?q:p.e
if(p===u.e){p=r.y
p=(p==null?q:p.ar9(0,u.a))===!0}else p=v}else p=v}else p=v}else p=v
if(p)return!1
r.x=u
p=u.a
v=x.mW
v=new B.bA4(A.fX(p,v),A.K(v,x.f4))
v.bbU(p)
r.y=v
r.eG=null
r.eS=!1
r.Q=r.bDN(p,w.a>w.b)
return!0},
akT(){var w,v,u,t,s=this,r=s.ax
if(r==null)r=s.R
w=s.bm
w.toString
v=s.as
if(v==null)v=D.ay
u=s.x
t=B.en4(s)
s.a.toString
s.at=w.c0o(null,u,t,r,v)},
aDJ(d,e,f){var w,v,u,t,s
if(f){for(w=this.go,v=w.length,u=0;u<v;++u){t=w[u]
if(t>d&&!(Math.abs(t-d)<0.01))return t}w=D.c.gam(w)
return w}else{for(w=this.go,s=w.length-1;s>=0;--s){t=w[s]
if(t<d&&!(Math.abs(t-d)<0.01))return t}w=D.c.gN(w)
return w}},
axm(d,e,f){var w,v,u,t,s,r,q,p,o,n=this
n.a.toString
if(B.e4r(D.W)){n.Y=D.W
return}w=D.W.aVF(n.x.b)
v=w.a*e
u=w.b*e
t=d.a
s=v<t?(t-v)/e:0
t=d.b
r=u<t?(t-u)/e:0
q=f==null?null:f
p=n.aNm(s,q)
o=n.aNn(r,q)
n.Y=D.W.ak(0,new A.P(p.a,o.a,p.b,o.b))},
ZR(d,e){return this.axm(d,e,null)},
aNm(d,e){var w
A:{if(C.dw6===e||C.aoc===e||C.dwa===e||C.aoa===e){w=0
break A}if(C.dw8===e||C.aod===e||C.dwc===e||C.aob===e){w=1
break A}w=0.5
break A}return new A.W(d*w,d*(1-w))},
aNn(d,e){var w
A:{if(C.Sl===e||C.aoc===e||C.dw9===e||C.aod===e){w=0
break A}if(C.Hs===e||C.aoa===e||C.dw7===e||C.aob===e){w=1
break A}w=0.5
break A}return new A.W(d*w,d*(1-w))},
bjY(d){var w,v,u=this,t=d.gaA(),s=x.p,r=A.a([],s),q=A.a([],s),p=B.en6(u)
u.a.toString
for(s=J.ag(u.y.Ly(p));s.t();){w=s.gC(s)
v=u.x.a[w]
u.w.Q===$&&A.e()
if(B.aVb(u,v,t)!=null)u.a.toString}s=A.I(r,x.l9)
D.c.v(s,q)
return s},
bjZ(b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=null,b0=b1.gaA()
A.eJ(b1,C.fca,x.kz)
w=x.p
v=A.a([],w)
u=a8.gel().a
t=a8.as
t.toString
s=B.BQ(u,t,0)
for(u=J.ag(a8.y.Ly(s)),t=x.O,r=a8.p3;u.t();){q=u.gC(u)
p=a8.x.a[q]
o=a8.w.Q
o===$&&A.e()
n=o[q]
m=B.aVb(a8,p,b0)
if(m==null||m.a>=m.c||m.b>=m.d)continue
l=A.a([],w)
k=B.amt(a8,n.gc5(),!0,a9)
if(k!=null&&k.b.length!==0&&k.c.length!==0)for(q=J.ag(r.cac(0,k)),o=-m.a,j=-m.b,i=p.a,h=p.c-i,g=p.b,f=p.d-g,e=0;q.t();){d=q.gC(q)
a0=B.Zn(d.a,n,new A.ak(h,f))
a1=B.aVb(a8,new A.ac(a0.a+i,a0.b+g,a0.c+i,a0.d+g),b0)
if(a1==null||a1.a>=a1.c||a1.b>=a1.d)continue
a0=n.gc5()
a2=a1.a
a3=a1.b
a4=a1.c
a5=a1.d
a6=d.c
a7=a8.bVs(d.b)
l.push(A.bDQ(new A.uH(a9,new A.ko(new A.ou(a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,!0,!0,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a6,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a7,new A.yA(e,a9),a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,D.S,a9,a9,a9,a9),!1,!1,a9,!1,!1,D.hZ,a9),a9,!1,a9,a9,a9,!1,a9,a9,a9,!0,a9,a9),new A.z("#__pageTextSemantics__:"+a0+":"+e,t),new A.ac(a2+o,a3+j,a4+o,a5+j)));++e}a8.a.toString
if(l.length===0)continue
q=n.gc5()
o=n.gc5()
j=n.gc5()
v.push(A.bDQ(new A.ko(new A.ou(a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,"Page "+o,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,new A.yA(j,a9),a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,D.S,a9,a9,a9,a9),!0,!0,a9,!1,!1,new A.aK(D.Q,a9,D.bK,D.t,l,a9),a9),new A.z("#__pageSemantics__:"+q,t),m))}return v},
bVs(d){var w
A:{if(C.Hu===d){w=D.e_
break A}if(C.mP===d||C.zQ===d||C.Hv===d){w=D.bD
break A}w=null}return w},
aID(){var w,v=this
B.e7B(v,!0,!0)
w=v.ry
if(w!=null)w.V(0)
v.ry=A.cD(D.cR,new B.cD8(v))},
aEp(){var w=this.cY
if(w==null||w.e==null)return null
return A.aAZ(w,!0,!1)},
a3N(){var w=this.aEp()
if(w!=null)w.fY()},
a3M(d,e,f){var w=this
w.bO=e
if(w.bo!==f){w.bo=f
B.kb(w,!1)}},
bK5(d){var w,v,u=B.a3b(this,d)
if(u!=null){w=this.x1
if(w!=null){v=this.x2
w=v!=null&&w.auf(0,u)&&u.auf(0,v)}else w=!1
if(w)return C.aoe
return C.aof}return C.aog},
a29(d,e){var w,v,u,t=this
if(t.bzC(d,e))return
w=B.MR(t,d)
w.toString
v=t.bK5(w)
t.a3N()
t.a.toString
switch(e.a){case 0:B.cDC(t,!0)
break
case 2:u=v===C.aof
if(u)t.gWj()
if(u)t.YA(w,t.bo)
else B.enh(t,w,v)
break
case 3:B.enh(t,w,v)
break}},
bzC(d,e){var w,v,u,t,s
for(w=new A.oE(this.by.aVo(d).a()),v=d.a,u=d.b;w.t();){t=w.b
s=t.b
t=t.a
if(s.ciQ(new B.bBq(e,new A.q(v-t.a,u-t.b))))return!0}return!1},
bFR(d){var w,v,u,t,s,r,q,p,o=this,n=o.x1,m=o.x2
if(n==null||m==null)return null
w=n.a
v=w.a<m.a.a
u=v?n:m
t=v?m:n
v=u.a
s=v.a
r=t.a
q=r.a
if(s===q&&s===d)return w.Gb(n.b,m.b)
if(s===d)return new B.qb(v,u.b,v.c.length)
if(q===d)return new B.qb(r,0,t.b+1)
if(s<d&&d<q){p=B.amt(o,d,!0,new B.cD2(o))
if(p==null)return null
return new B.qb(p,0,p.b.length)}return null},
a6d(d,e,f){return this.bYq(d,e,f)},
bYq(a0,a1,a2){var w=0,v=A.m(x.fv),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$a6d=A.i(function(a3,a4){if(a3===1){s.push(a4)
w=t}for(;;)switch(w){case 0:f={}
e=q.w
d=q.cy
if(e==null){u=C.Bx
w=1
break}i=a0.a
h=i.a<a1.a.a
p=h?a0:a1
o=h?a1:a0
f.a=!1
n=!0
m=new B.cDg(f,o,e,p)
g=q.y1
g.E(0,m)
l=new B.cDi(f,q,d,o,e)
t=3
w=p.a.a===o.a.a?6:8
break
case 6:a2.$1(i.Gb(a0.b,a1.b))
w=7
break
case 8:a2.$1(p.a.Gb(p.b,p.a.c.length-1))
k=p.a.a+1
case 9:if(!(k<o.a.a)){w=11
break}if(!l.$0()){u=C.Bx
r=[1]
w=4
break}w=12
return A.b(B.aVc(q,k,!0,null),$async$a6d)
case 12:j=a4
if(!l.$0()){u=C.Bx
r=[1]
w=4
break}if(j==null){n=!1
w=10
break}if(j.b.length===0){w=10
break}a2.$1(j.Gb(0,j.c.length-1))
case 10:++k
w=9
break
case 11:a2.$1(o.a.Gb(0,o.b))
case 7:if(!l.$0()){u=C.Bx
r=[1]
w=4
break}i=n?C.aBh:C.fwj
u=i
r=[1]
w=4
break
r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
g.I(0,m)
w=r.pop()
break
case 5:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a6d,v)},
Yi(){var w=0,v=A.m(x.N),u,t=this,s,r,q,p,o,n,m
var $async$Yi=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:B.e7B(t,!0,!0)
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
return A.b(t.a6d(s,r,new B.cDu(o)),$async$Yi)
case 3:n=e
if(n===C.Bx){u=""
w=1
break}m=D.c.hy(o)
if(n===C.aBh&&p===t.cy&&s.u(0,t.x1)&&r.u(0,t.x2))t.xr=new A.aXj(s,r,m)
u=m
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$Yi,v)},
gWj(){this.a.toString
return!0},
Gk(){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n,m
var $async$Gk=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:m=t.w.Q
m===$&&A.e()
if(m.length===0||t.x==null){w=1
break}r=1
case 3:m=t.w.Q
m===$&&A.e()
if(!(r<=m.length)){s=null
w=4
break}w=6
return A.b(B.aVc(t,r,!1,null),$async$Gk)
case 6:q=e
if(q==null||q.b.length===0){w=5
break}s=q
w=4
break
case 5:++r
w=3
break
case 4:m=t.w.Q
m===$&&A.e()
r=m.length
case 7:if(!(r>=1)){p=null
w=8
break}w=10
return A.b(B.aVc(t,r,!1,null),$async$Gk)
case 10:q=e
if(q==null||q.b.length===0){w=9
break}p=q
w=8
break
case 9:--r
w=7
break
case 8:if(s!=null&&p!=null){m=D.c.gN(s.c).gbq()
o=t.w.Q
o===$&&A.e()
n=s.a-1
t.x1=B.a3b(t,B.eit(m,o[n],t.x.a[n]))
n=D.c.gam(p.c).gbq()
o=t.w.Q
o===$&&A.e()
m=p.a-1
t.x2=B.a3b(t,B.eit(n,o[m],t.x.a[m]))}else t.x1=t.x2=null
t.bl=t.ac=t.af=null
t.av=C.l8
t.aG=!0
B.MS(t,!0)
case 1:return A.k(u,v)}})
return A.l($async$Gk,v)},
YA(d,e){return this.b1Q(d,e)},
b1Q(d,a0){var w=0,v=A.m(x.H),u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$YA=A.i(function(a1,a2){if(a1===1)return A.j(a2,v)
for(;;)switch(w){case 0:t=u.y.aoB(d),s=t.length,r=d.a,q=d.b,p=0
case 2:if(!(p<t.length)){w=4
break}o=t[p]
n=u.x.a[o]
if(!n.k(0,d)){w=3
break}w=5
return A.b(B.aVc(u,o+1,!1,null),$async$YA)
case 5:m=a2
if(m==null||m.b.length===0){w=3
break}l=u.w.Q
l===$&&A.e()
k=l[o]
l=n.a
j=n.b
i=n.c-l
h=n.d-j
g=B.bzM(new A.q(r+-l,q+-j),k,new A.ak(i,h))
f=A.PQ(m.d,new B.cDv(g))
if(f==null){w=3
break}t=f.b
h=B.Zn(f.d,k,new A.ak(i,h))
e=new A.ac(h.a+l,h.b+j,h.c+l,h.d+j)
u.x1=new B.JZ(m,t)
u.x2=new B.JZ(m,t+f.c-1)
t=m.atO(t)
t=t==null?null:t.f
if(t==null)t=C.mP
u.ac=new B.nF(e,t,C.vW,m,u.x1.b)
s=u.x2.b
u.af=new B.nF(e,t,C.Sn,m,s)
t=u.gel().a.a
s=t[12]
r=t[0]
u.y2=new A.q(s/r,t[13]/r)
w=4
break
case 3:t.length===s||(0,A.J)(t),++p
w=2
break
case 4:u.aw=C.l8
u.av=C.i4
u.aG=!1
u.b3=a0
u.bl=null
u.aU=!0
u.aID()
B.kb(u,!1)
return A.k(null,v)}})
return A.l($async$YA,v)},
PM(){var w=0,v=A.m(x.y),u,t=this,s,r,q
var $async$PM=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:q=t.w
if(q!=null){s=q.z
s=(s==null?null:(s.a&16)!==0)===!1}else s=!0
if(s){u=!1
w=1
break}w=3
return A.b(t.Yi(),$async$PM)
case 3:r=e
if(t.c==null||q!==t.w||r.length===0){u=!1
w=1
break}b.G.window.navigator.clipboard.writeText(r)
u=!0
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$PM,v)},
a7H(){var w=0,v=A.m(x.y),u,t=this,s,r,q
var $async$a7H=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=t.x1
r=t.x2
w=3
return A.b(t.PM(),$async$a7H)
case 3:q=e
if(q&&t.c!=null&&J.D(s,t.x1)&&J.D(r,t.x2))B.cDC(t,!0)
u=q
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$a7H,v)},
aX8(d,e){var w,v
if(e==null)return null
w=x.gx.a(d.gaA())
if(w==null)return null
v=B.cCc(this,B.e7u(this,e))
if(v==null)return null
return w.fs(v)},
cbF(d,e){var w=d.gaA()
return B.MR(this,A.e_(w.bV(0,null),e))}}
B.at3.prototype={
aT(){this.ba()
this.c_()
this.h1()},
m(){var w=this,v=w.bX$
if(v!=null)v.T(0,w.gfU())
w.bX$=null
w.Z()}}
B.bC1.prototype={}
B.bC2.prototype={
u(d,e){var w,v,u,t=this
if(e==null)return!1
if(t===e)return!0
w=!1
if(e.y1==t.y1)if(e.xr===t.xr)if(e.b.u(0,t.b))if(e.c.u(0,t.c))if(e.f===t.f)if(e.at===t.at)if(J.D(e.ch,t.ch))if(J.D(e.CW,t.CW))if(C.tY.u(0,C.tY))if(e.k1===t.k1)if(J.D(e.k4,t.k4))if(J.D(e.ok,t.ok))if(J.D(e.R8,t.R8))if(J.D(e.RG,t.RG))if(e.rx===t.rx)if(e.x2===t.x2)if(e.y2===t.y2)if(e.bG===t.bG)if(J.D(e.af,t.af))if(J.D(e.aw,t.aw)){v=e.aG
u=t.aG
if(v==null?u==null:v===u)if(C.C0.u(0,C.C0))if(e.cF.u(0,t.cF))w=J.D(e.Y,t.Y)}return w},
gG(d6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1=this,d2=null,d3=J.aR(d1.y1),d4=D.m.gG(d1.xr),d5=d1.b
d5=d5.gG(d5)
w=d1.c.gG(0)
v=D.cB.gG(d2)
u=A.hj(d1.f)
t=D.cB.gG(d2)
s=A.hj(C.vV)
r=D.cB.gG(d2)
q=A.hj(C.Sl)
p=D.cB.gG(d2)
o=A.hj(C.Hs)
n=D.k.gG(d1.at)
m=D.cB.gG(d2)
l=J.aR(d1.ch)
k=J.aR(d1.CW)
j=C.tY.gG(0)
i=D.cB.gG(d2)
h=D.cB.gG(d2)
g=D.m.gG(1)
f=D.cB.gG(d2)
e=D.cB.gG(d2)
d=D.cB.gG(d2)
a0=D.cB.gG(d2)
a1=D.k.gG(d1.k1)
a2=D.cB.gG(d2)
a3=D.cB.gG(d2)
a4=J.aR(d1.k4)
a5=J.aR(d1.ok)
a6=D.cB.gG(d2)
a7=D.cB.gG(d2)
a8=D.cB.gG(d2)
a9=D.cB.gG(d2)
b0=J.aR(d1.R8)
b1=J.aR(d1.RG)
b2=D.k.gG(d1.rx)
b3=D.m.gG(1)
b4=D.m.gG(d1.x2)
b5=D.k.gG(d1.y2)
b6=D.k.gG(d1.bG)
b7=D.cB.gG(d2)
b8=D.cB.gG(d2)
b9=D.cB.gG(d2)
c0=J.aR(d1.af)
c1=J.aR(d1.aw)
c2=D.cB.gG(d2)
c3=J.aR(d1.aG)
c4=D.cB.gG(d2)
c5=D.cB.gG(d2)
c6=D.cB.gG(d2)
c7=D.cB.gG(d2)
c8=D.cB.gG(d2)
c9=C.C0.gG(0)
d0=d1.cF.gG(0)
return(d3^d4^519018^d5^w^v^u^t^s^r^519018^q^p^o^n^m^218159^l^k^j^i^519018^519018^h^g^f^e^d^a0^a1^a2^a3^a4^a5^a6^a7^a8^a9^b0^b1^b2^b3^218159^519018^b4^b5^b6^b7^b8^b9^c0^c1^c2^c3^c4^c5^c6^c7^c8^c9^d0^218159^D.cB.gG(d2)^D.cB.gG(d2)^A.hj(A.aB(C.aOt))^J.aR(d1.Y)^A.hj(A.aB(C.aOu)))>>>0}}
B.acB.prototype={}
B.QC.prototype={
P(){return"PdfViewerPart."+this.b}}
B.QD.prototype={
P(){return"PdfViewerTextSelectionAnchorHandleState."+this.b}}
B.BS.prototype={
u(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof B.BS},
gG(d){var w=null
return D.cB.gG(w)^D.m.gG(72)^D.cB.gG(w)^D.cB.gG(w)^D.cB.gG(w)^D.m.gG(262144)^D.cB.gG(w)^D.cB.gG(w)^D.m.gG(1e5)}}
B.rl.prototype={
P(){return"PdfPageAnchor."+this.b}}
B.acD.prototype={
u(d,e){if(e==null)return!1
if(this===e)return!0
return!0},
gG(d){return 218159^D.cB.gG(null)^D.cB.gG(null)}}
B.Zq.prototype={
P(){return"PdfViewerGeneralTapType."+this.b}}
B.aFb.prototype={
u(d,e){var w,v,u=this
if(e==null)return!1
if(u===e)return!0
w=!1
if(e instanceof B.aFb){v=e.a
if(v.a===u.a.a){v=e.e
if(v.a===u.e.a)w=e.f.a===u.f.a}}return w},
gG(d){var w=D.m.gG(this.a.a),v=D.m.gG(this.e.a),u=D.m.gG(this.f.a)
return w^519018^v^u^218159^218159}}
B.bC3.prototype={}
B.aFc.prototype={
u(d,e){if(e==null)return!1
return e instanceof B.aFc},
gG(d){return A.hj(A.aB(this))}}
B.cCU.prototype={
cdm(d,e,f){var w,v,u,t,s=this.a
if(s==null||!s.gmT())return
w=s.a.gel().a
v=new A.d8(new Float64Array(16))
v.bY(w)
v.dG(e.a,e.b,0,1)
w=s.a
w.toString
w=B.zS(w,v,null,!0)
u=s.a.gel()
t=s.a
t.toString
u.cm(0,B.zS(u.ax,B.zS(t,w,null,!0),null,!1))},
aZU(d,e,f,g){var w,v,u=this.a
if(u==null||!u.gmT())return
w=u.a.gel().a.a[0]
v=D.k.K(w*e,g.a,g.b)
if(Math.abs(v-w)<0.0001)return
u.acX(D.Z,f,v)}}
B.bC5.prototype={}
B.acE.prototype={
u(d,e){var w,v=this
if(e==null)return!1
if(v!==e)w=e instanceof B.acE&&v.a.u(0,e.a)&&J.D(v.b,e.b)&&v.c===e.c&&v.d===e.d&&v.e==e.e
else w=!0
return w},
gG(d){var w=this
return A.aU(w.a,w.b,w.c,w.d,w.e,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.acF.prototype={
u(d,e){var w
if(e==null)return!1
if(this!==e){w=!1
if(e instanceof B.acF)if(this.a===e.a)w=this.d===e.d}else w=!0
return w},
gG(d){return A.aU(this.a,0.1,!0,this.d,null,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.bC4.prototype={
c0o(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n=null,m=e==null
if(!m){w=e.b
v=h.a/(w.a+0)
u=h.b/(w.b+0)
t=Math.max(v,u)
w=e.d
if(w===C.dvS||w===C.dvR)t=e.gaTJ()===D.B?v:u}else t=1
if(g!=null&&g>=1&&g<=e.a.length){s=e.b3W(g)
r=s>=0?e.gb3V()[s]:e.a[g-1]
q=f*2
p=Math.min(h.a/(r.c-r.a+0+q),h.b/(r.d-r.b+0+q))
if(p<=0)p=n}else p=n
m=m?n:e.d
switch((m==null?C.zP:m).a){case 1:case 2:o=t
break
case 0:m=p==null?t:p
o=Math.min(m,t)
break
case 3:o=p==null?t:Math.min(t,p)
break
default:o=n}m=this.b
return new B.bC1(Math.min(A.mA(o),m),m,t,p)},
aXh(d,a0,a1,a2,a3,a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=this.a
if(e==null)return
w=a4.b
if(B.f8y(a4,a3))v=a3.d
else{u=a3.c
v=a0<u||a0===a4.c?u:a0}if(a1){if(!a2&&w!=null&&B.f2f(e,w))return
if(w!=null&&d!=null){t=e.a.bvL(d,w,a5)
s=t==null?f:t.a.gc5()
if(s==null)s=d
u=s-1
r=w.a[u]
q=a3.b.a[u]
u=r.a
p=r.b
o=new A.q(a5.a,a5.b).an(0,new A.q(u,p))
n=q.a
m=q.b
l=e.a
l.toString
B.cCb(l,new A.q(n+o.a/(r.c-u)*(q.c-n),m+o.b/(r.d-p)*(q.d-m)),D.Z,v)}return}u=e.a
if(v!==a0){k=v/a0
u=u.gel().a.a
p=u[12]
u=u[0]
n=e.a.gel().a.a
m=n[13]
n=n[0]
l=new Float64Array(3)
j=new A.dT(l)
j.ex(p/u,m/n,0)
i=A.hD()
i.dG(l[0],l[1],l[2],1)
i.kk(k,k,k,1)
u=new Float64Array(3)
p=new A.dT(u)
p.bY(j)
u[2]=-u[2]
u[1]=-u[1]
u[0]=-u[0]
p=p.p0(1/k).a
i.dG(p[0],p[1],p[2],1)
p=e.a.gel().a
h=i.LS(p)
g=e.a.afJ(h,a3.a)
e.a.amm()
u=e.a.gel()
p=e.a
p.toString
u.cm(0,B.zS(u.ax,B.zS(p,g,f,!0),f,!1))}else{u=u.gel().a
g=e.a.afJ(u,a3.a)
e.a.amm()
u=e.a.gel()
p=e.a
p.toString
u.cm(0,B.zS(u.ax,B.zS(p,g,f,!0),f,!1))}}}
B.bC7.prototype={}
B.aFd.prototype={
u(d,e){if(e==null)return!1
return e instanceof B.aFd},
gG(d){return A.hj(A.aB(this))}}
B.bC6.prototype={
atG(d){var w,v=A.a([],x.u),u=d.d,t=d.c,s=d.a,r=d.b
if(u!=null&&!(Math.abs(u-t)<0.01))if(u<t){v.push(u)
w=t}else{v.push(t)
w=u}else w=t
if(w<0.0078125){v.push(1)
return v}while(w<r){v.push(w)
w*=2}if(!(Math.abs(w-r)<0.01))v.push(r)
w=D.c.gN(v)
while(w>s){w/=2
D.c.eu(v,0,w)}if(!(Math.abs(w-s)<0.01))D.c.eu(v,0,s)
return v}}
B.bC9.prototype={
asZ(){throw A.y(A.f8("PdfrxEntryFunctions.instance is not initialized. Please call pdfrxInitialize()/pdfrxFlutterInitialize() or explicitly set PdfrxEntryFunctions.instance."))},
F9(){return this.asZ()},
aXr(d,e,f,g){return this.asZ()},
M_(d,e,f,g,h,i,j,k,l){return this.asZ()}}
B.bQR.prototype={
qj(d,e){var w=this.a
this.a=w+e},
gD(d){return this.a.length},
p(d){return this.a}}
B.acs.prototype={
gG(d){var w,v=this,u=v.b
if(u===$){w=A.e4(v.a)
v.b!==$&&A.aW()
v.b=w
u=w}return u},
u(d,e){var w,v,u,t
if(e==null)return!1
if(this===e)return!0
if(!(e instanceof B.acs)||this.gG(0)!==e.gG(0))return!1
for(w=this.a,v=w.length,u=e.a,t=0;t<v;++t)if(w[t]!==u[t])return!1
return!0},
chs(d,e,f){var w=Math.min(d,Math.min(e,f))+Math.max(d,Math.max(e,f)),v=this.a[w],u=Math.min(w,510-w),t=new B.bBf(v,w,u===0?0:Math.min(v,510-v)/u)
return(t.$1(d)<<16|t.$1(e)<<8|t.$1(f))>>>0}}
B.aEZ.prototype={
p(d){return"PdfDest{pageNumber: "+this.a+", command: "+this.b.p(0)+", params: "+A.n(this.c)+"}"},
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e instanceof B.aEZ&&e.a===w.a&&e.b===w.b&&B.av_(e.c,w.c)},
gG(d){return(D.m.gG(this.a)^A.hj(this.b)^A.hj(this.c))>>>0}}
B.qa.prototype={
P(){return"PdfDestCommand."+this.b},
gbI(d){return this.c}}
B.tw.prototype={}
B.Qy.prototype={$iyF:1}
B.wK.prototype={$iyF:1}
B.aF_.prototype={$iyF:1}
B.aF2.prototype={
p(d){return"PdfException: No password supplied by PasswordProvider."},
$ibE:1}
B.aF7.prototype={}
B.aF3.prototype={
p(d){var w=this,v=w.d.p(0),u=w.e,t=A.a([],x.s)
if((u&1)!==0)t.push("fixed")
if((u&16)!==0)t.push("roman")
if((u&64)!==0)t.push("script")
return'PdfFontQuery(face: "'+w.a+'", weight: '+w.b+", italic: "+w.c+", charset: "+v+", pitchFamily: "+u+"=["+D.c.a5(t,",")+"])"}}
B.on.prototype={
P(){return"PdfFontCharset."+this.b},
p(d){return this.b+"("+this.c+")"}}
B.Qz.prototype={}
B.yG.prototype={
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e instanceof B.yG&&e.a===w.a&&J.D(e.b,w.b)&&B.av_(e.c,w.c)},
gG(d){return(D.b.gG(this.a)^J.aR(this.b)^A.hj(this.c))>>>0}}
B.h3.prototype={}
B.bBD.prototype={}
B.QB.prototype={
P(){return"PdfPageRotation."+this.b}}
B.bBc.prototype={
P(){return"PdfAnnotationRenderingMode."+this.b}}
B.ET.prototype={}
B.acy.prototype={
P(){return"PdfPageRenderPriority."+this.b}}
B.JY.prototype={
a7W(){return this.a.a7W()},
ga8p(d){var w=this.a
return w.ga8p(w)},
gml(){return this.a.gml()},
gdj(d){var w=this.a
return w.gdj(w)},
gbf(d){var w=this.a
return w.gbf(w)},
gj7(){return this.a.gj7()},
LO(){return this.a.LO()},
Mj(d,e,f,g,h,i,j,k,l,m,n,o){return this.a.Mj(d,e,f,g,h,i,j,k,l,m,n,o)},
$ih3:1,
$ie5T:1,
gc5(){return this.b}}
B.yH.prototype={}
B.acz.prototype={
gG(d){return D.m.gG(this.b)},
u(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof B.acz&&e.b===this.b},
p(d){return"PdfPageStatusMoved(oldPageNumber: "+this.b+")"},
glF(d){return this.a}}
B.Zm.prototype={
gG(d){return this.b?519018:218159},
u(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof B.Zm&&e.b===this.b},
p(d){return"PdfPageStatusModified(isContentChanged: "+this.b+")"},
glF(d){return this.a}}
B.aF6.prototype={
gD(d){return this.c.a},
fZ(d,e){var w,v,u=this,t=new A.W(!1,!1)
if(!u.w.u(0,t)){u.a9(0)
u.w=t}w=u.c
v=w.I(0,e)
if(v!=null){w.n(0,e,v)
w=u.f
if(w.I(0,e))w.E(0,e)}return v},
eA(d,e){var w,v,u,t,s,r,q=this,p=q.fZ(0,e.gc5())
if(p!=null)return A.dC(p,x.a)
w=q.d
v=w.h(0,e.gc5())
if(v!=null)return v
u=q.w
t=A.el()
s=x.a
t.sfb(A.e52(new B.bBM(e),s).d3(new B.bBN(q,e,t,u),new B.bBO(q,e,t),s))
s=e.gc5()
r=t.bp()
w.n(0,s,r)
return r},
Fe(d){var w=this,v=w.c.I(0,d)
w.f.I(0,d)
if(v!=null)w.r=w.r-B.eir(v)
w.d.I(0,d)},
q(d){var w,v=this,u=v.f,t=v.c
for(;;){if(!((t.a>16||v.r>8388608)&&u.a!==0))break
w=u.e
if(w==null)A.az(A.aX("No elements"))
v.Fe(w.a)}},
aKG(d,e){var w,v,u,t,s,r,q=this
for(w=d.gU(d),v=q.e,u=!1;w.t();){t=w.gC(w)
if(e.k(0,t))continue
s=v.h(0,t)
s.toString
if(s===1){v.I(0,t)
u=!0}else v.n(0,t,s-1)}for(w=e.gU(e);w.t();){t=w.gC(w)
if(d.k(0,t))continue
r=v.h(0,t)
if(r==null)r=0
v.n(0,t,r+1)
if(r===0)u=!0}if(!u)return
w=q.f
w.a9(0)
v=q.c
t=A.N(v).i("bz<1>")
w.v(0,new A.V(new A.bz(v,t),new B.bBJ(q),t.i("V<L.E>")))
q.q(0)},
aS_(d,e){var w,v,u,t=this
if(e){w=t.f
w=A.I(w,A.N(w).c)
v=w.length
u=0
for(;u<w.length;w.length===v||(0,A.J)(w),++u)t.Fe(w[u])
w=t.d
w.cP(w,new B.bBK(t))
return}t.c.a9(0)
t.f.a9(0)
t.d.a9(0)
t.r=0},
a9(d){return this.aS_(0,!1)},
bHX(d,e){var w={},v=e.Q
v===$&&A.e()
w.a=v.length
v=e.y
new A.e9(v,v.$ti.i("e9<1>")).Fp(new B.bBI(w,this),this.gzO(this))}}
B.bBH.prototype={
chH(d){var w,v=this.a
if(v==null)return
w=d.di(0)
v.aKG(this.b,w)
this.b=w}}
B.aF8.prototype={
u(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof B.aF8&&e.a===this.a&&e.b===this.b},
gG(d){return D.m.gG(this.a)^D.m.gG(this.b)}}
B.yI.prototype={
aTr(d){var w=new A.rJ(new Float64Array(2))
w.auU(d.a-this.a,d.b-this.b)
return w},
p(d){return"PdfOffset("+A.n(this.a)+", "+A.n(this.b)+")"},
u(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof B.yI&&e.a===this.a&&e.b===this.b},
gG(d){return D.k.gG(this.a)^D.k.gG(this.b)},
asF(d,e,f){var w=this,v=(f.gml().a&1)===1,u=v?f.gbf(f):f.gdj(f),t=v?f.gdj(f):f.gbf(f)
switch(e&3){case 0:return w
case 1:return new B.yI(w.b,u-w.a)
case 2:return new B.yI(u-w.a,t-w.b)
case 3:return new B.yI(t-w.b,w.a)}},
cgN(d,e){var w=this,v=(e.gml().a&1)===1,u=v?e.gbf(e):e.gdj(e),t=v?e.gdj(e):e.gbf(e)
switch(d&3){case 0:return w
case 1:return new B.yI(u-w.b,w.a)
case 2:return new B.yI(u-w.a,t-w.b)
case 3:return new B.yI(w.b,t-w.a)}}}
B.jo.prototype={
gbq(){var w=this
return new B.yI((w.a+w.c)/2,(w.b+w.d)/2)},
aSi(d,e,f){var w=this
return d>=w.a-f&&d<=w.c+f&&e>=w.d-f&&e<=w.b+f},
c5G(d){var w,v,u=this,t=d.a,s=d.b
if(u.aSi(t,s,0))return 0
w=D.k.K(t,u.a,u.c)-t
v=D.k.K(s,u.d,u.b)-s
return w*w+v*v},
asF(d,e,f){var w=this,v=(f.gml().a&1)===1,u=v?f.gbf(f):f.gdj(f),t=v?f.gdj(f):f.gbf(f)
switch(e&3){case 0:return w
case 1:return new B.jo(w.d,u-w.a,w.b,u-w.c)
case 2:return new B.jo(u-w.c,t-w.d,u-w.a,t-w.b)
case 3:return new B.jo(t-w.b,w.c,t-w.d,w.a)}},
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e instanceof B.jo&&e.a===w.a&&e.b===w.b&&e.c===w.c&&e.d===w.d},
gG(d){var w=this
return D.k.gG(w.a)^D.k.gG(w.b)^D.k.gG(w.c)^D.k.gG(w.d)},
p(d){var w=this
return"PdfRect(left: "+A.n(w.a)+", top: "+A.n(w.b)+", right: "+A.n(w.c)+", bottom: "+A.n(w.d)+")"}}
B.QA.prototype={
u(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof B.QA&&e.a===this.a&&B.av_(e.b,this.b)},
gG(d){return A.aU(this.a,this.b.length,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.kn.prototype={
MT(d){var w,v,u,t,s,r=this
if(d===r.b.length)return J.aq(r.d.a)
w=r.d
v=B.f4r(w,A.dYa(B.f9C(),x.mq),new B.bBP(),new B.rm(r,d,0,C.dwh,C.adA,C.Hv))
u=w.a
t=J.S(u)
if(v>t.gD(u))return-1
if(v===t.gD(u)){if(w.gD(0)===0)return-1
s=w.gam(w)
if(d>=s.b+s.c)return-1
return v-1}if(d<t.cW(u,v).b)return v-1
return v},
atO(d){var w=this.MT(d)
if(w<0||w>=J.aq(this.d.a))return null
return J.oK(this.d.a,w)},
a6L(d,e,f){return this.bZY(0,e,!0)},
bZY(d,e,f){var $async$a6L=A.i(function(g,h){switch(g){case 2:r=u
w=r.pop()
break
case 1:s.push(h)
w=t}for(;;)switch(w){case 0:e=e.toLowerCase()
p=q.b.toLowerCase()
o=D.b.hd(e,p)
n=new A.b_v(o.a,o.b,o.c)
case 3:if(!n.t()){w=4
break}m=n.d
l=m.a
k=l+m.c.length
if(l===k){w=3
break}w=5
u=[1]
return A.iB(A.vy(new B.qb(q,l,k)),$async$a6L,v)
case 5:w=3
break
case 4:case 1:return A.iB(null,0,v)
case 2:return A.iB(s.at(-1),1,v)}})
var w=0,v=A.b5g($async$a6L,x.pc),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k
return A.b5w(v)},
Gb(d,e){var w=d<e,v=w?d:e,u=w?e:d
if(v<0||u>this.b.length)throw A.y(A.jr("Indices out of range: "+v+", "+u+" for fullText length "+this.b.length+"."))
return new B.qb(this,v,u+1)},
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e instanceof B.kn&&e.a===w.a&&e.b===w.b&&B.av_(e.c,w.c)&&B.av_(e.d,w.d)},
gG(d){var w=this
return A.aU(w.a,w.b,w.c.length,J.aq(w.d.a),D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.lV.prototype={
P(){return"PdfTextDirection."+this.b}}
B.rm.prototype={
gd8(d){var w=this.b
return D.b.a_(this.a.b,w,w+this.c)},
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e.b===w.b&&e.d.u(0,w.d)&&B.av_(e.e,w.e)&&e.gd8(0)===w.gd8(0)},
gG(d){return D.m.gG(this.b)^this.d.gG(0)^D.b.gG(this.gd8(0))},
gD(d){return this.c}}
B.qb.prototype={
gzM(d){return B.Zo(this.a.c,this.c,this.b)},
gaUr(){var w=this.a,v=w.MT(this.b)
if(v<0||v>=J.aq(w.d.a))return null
return J.oK(w.d.a,v)},
gaWr(){var w=this.a,v=w.MT(this.c-1)
if(v<0||v>=J.aq(w.d.a))return null
return J.oK(w.d.a,v)},
aTU(){return new A.jy(this.c68(),x.be)},
c68(){var w=this
return function(){var v=0,u=1,t=[],s,r,q,p,o,n,m,l,k,j
return function $async$aTU(d,e,f){if(e===1){t.push(f)
v=u}for(;;)switch(v){case 0:n=w.a
m=w.b
l=n.MT(m)
k=w.c
j=n.MT(k-1)
n=n.d.a,s=J.d3(n),r=l
case 2:if(!(r<=j)){v=4
break}q=s.cW(n,r)
p=q.b
o=q.c
if(p+o<=m||k<=p){v=3
break}v=5
return d.b=new B.acA(q,Math.max(m-p,0),Math.min(k-p,o)),1
case 5:case 3:++r
v=2
break
case 4:return 0
case 1:return d.c=t.at(-1),3}}}},
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e instanceof B.qb&&e.a.u(0,w.a)&&e.b===w.b&&e.c===w.c},
gG(d){return this.a.gG(0)^D.m.gG(this.b)^D.m.gG(this.c)}}
B.acA.prototype={
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e instanceof B.acA&&e.a.u(0,w.a)&&e.b===w.b&&e.c===w.c},
gG(d){return this.a.gG(0)^D.m.gG(this.b)^D.m.gG(this.c)}}
B.bC8.prototype={}
B.ah0.prototype={
sD(d,e){A.az(A.bU("Cannot modify the length of an unmodifiable list"))},
h(d,e){return this.a[e+this.b]},
n(d,e,f){return A.az(A.bU("Cannot modify an unmodifiable list"))},
gU(d){var w=this.a,v=this.b,u=v+this.c
A.i9(v,u,w.length,null,null)
w=A.bV(w,v,u,A.a2(w).c)
return new A.b9(w,w.gD(0),w.$ti.i("b9<at.E>"))},
gD(d){return this.c}}
var z=a.updateTypes(["~()","C(kB)","aa<~>()","bN(a9U)","C(h3)","~(a36)","C(Qw)","~(yF)","~(c)","~(yM)","aa<Aw>()","M(A,h3,BR,M)","yG(@)","~(mX)","C(n7)","Sh()","C(bg)","~(O<yG>,p)","O<kB>(p,p,p,p)","~(tw?)","~(rk,C)","Mv(A,p,p?)","cV(A,T,dH?,rk)","id(A)","aa<~>(O<+fim,inicio,linha,trecho(p,p,p,c)>)","~(p,p,p,c)","RY(A)","Sx(A)","St(A)","a0p(A)","a0t(A)","RX(A)","p(kB,kB)","C(J6)","~(J6)","c(kB)","n7()","p(b2<p,n7>,b2<p,n7>)","aa<Ix?>()","aa<O<n7>>(oQ)","Sy(A)","ES(rk)","JW()","aa<JX?>()","aa<Qz?>()","~(yN)","~(yO)","X<h3,p>()","MQ(@)","jo(@)","~(z0)","~(Fg)","~(tD)","~(yL)","Pu(A,c6<M>,c6<M>)","b2<p,h3>(h3)","C(p,+autoDetect,links,page(C,O<eiq>,h3))","C(p,emP)","Rm(A,hO(hO))","hO(hO)","C(+index,pageNumber,text(a0N,p,CM<kn>))","C(kn,O<+bounds,direction,text(jo,lV,c)>)","~(w3,ac,h3)","aa<bN>(tw)","p(kB)","aa<kn?>(tw)","EU()","C(b2<p,rO<M>>)","p(b2<p,rO<M>>)","C(b2<p,rO<v4>>)","p(b2<p,rO<v4>>)","O<ET>()","C(qE?,h3)","C(qE)","p(p,qE)","fU(fU,MP)","0^(0^)<T?>","~(Zk)","p(b2<p,qE>,b2<p,qE>)","p(+page,rect,scale(h3,ac,M),+page,rect,scale(h3,ac,M))","C(+page,rect,scale(h3,ac,M))","aa<kn?>()","C(v4)","h?(q?,q?,QC)","q?(ak?,ac,ac?,nF?,q{margin:M,marginOnBottom:M?,marginOnTop:M?})","Lt()","C(nF,BR,BS)","h?(A,nF,QD)","ac(nF,BS,q)","h(A,nF,BS,h,ak,q,q)","h?(A,acB)","C(p,p,tw?)","~(wK)","~(qb)","C(rm)","C(qa)","qa()","C(yF)","yH(yF)","~(h3?)","~(yH)","~({keepPinned:C})","aa<kn>()","kn(kn)","C(p,aa<kn>)","p(p,rm)","p(rm,rm)","lV(rJ)","lV(p,p)","~(p,p,lV,jo{isNewLine:C,isSpace:C})","p(p,p,lV,jo)","O<+dir,end,start(lV,p,p)>(p,p)","aa<@>()","c(c)","h(A,T,dH?,rk)","C(acD,ap,C)"])
B.bfK.prototype={
$1(d){return x.f.b(d)?A.bX(d,x.N,x.z):D.bN},
$S:537}
B.bfN.prototype={
$1(d){return d.c.length!==0||J.ch(d.a)},
$S:1193}
B.bfO.prototype={
$1(d){return d.b.length!==0||d.a.length!==0},
$S:1194}
B.bfM.prototype={
$1(d){return J.aq(d)===this.a.length},
$S:147}
B.dUa.prototype={
$0(){var w=0,v=A.m(x.o),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i
var $async$$0=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
l=q.a
k=q.b
w=7
return A.b(M.DW("artigo_estudo_conteudo/"+l+"/"+k),$async$$0)
case 7:p=e
if(x.f.b(p)){o=B.e3Z(A.bX(p,x.N,x.z))
if(o.gnV()){$.e8c.n(0,q.c,o)
B.au3(l,k)
u=o
r=[1]
w=5
break}}w=8
return A.b(B.au3(l,k),$async$$0)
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
n=A.a3(i)
m=A.al(i)
u=null
r=[1]
w=5
break
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
$.eog.I(0,q.c)
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$0,v)},
$S:z+38}
B.cEd.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=A.bO(d,D.bq)
k=k==null?l:k.gbU()
w=(k==null?D.aM:k).b1(0,1)
k=e.b
v=k>=560&&w<=1.15
u=A.a([],x.mo)
for(t=this.a,s=t.c.f,r=s.length,t=t.d,q=0;q<s.length;s.length===r||(0,A.J)(s),++q){p=s[q]
o=new A.ao(20,20)
n=new A.av(D.f.j(0.09),1,D.D,-1)
u.push(A.v(l,F.ju(p,l,l,new A.u(!0,L.kB,l,l,l,l,t,D.q,l,l,l,l,1.5,l,l,l,l,l,l,l,l,l,l,l,l,l),l),D.h,l,l,new A.t(D.y,l,new A.br(n,n,n,n),new A.aD(o,o,o,o),l,l,D.l),l,l,l,l,D.ee,l,l,l))}if(!v){k=x.p
t=A.a([],k)
for(m=0;m<u.length;++m){s=A.a([],k)
if(m>0)s.push(D.z)
s.push(u[m])
D.c.v(t,s)}return A.x(t,D.as,l,D.d,D.e,0,D.j)}t=A.a([],x.p)
for(s=u.length,k=(k-12)/2,q=0;q<u.length;u.length===s||(0,A.J)(u),++q)t.push(new A.a9(k,l,u[q],l))
return A.cH(D.aH,t,D.b1,l,12,12)},
$S:538}
B.brC.prototype={
$2(d,e){var w,v,u=null,t=e.b,s=D.k.K(t*0.74,220,360),r=this.a,q=r.gQZ(),p=x.O,o=this.b
if(o.length===0){r=r.gQZ()
r=A.aP(A.x(A.a([G.a4B,D.z,A.d("Imagem do exemplo ainda n\xe3o gerada para esta lei.",u,u,u,u,u,C.ebH,D.I,u,u)],x.p),D.i,u,D.d,D.F,0,D.j),u,new A.z("exemplo-sem-imagem-"+r,p),u)}else{w=r.gQZ()
w=new E.ahD(new A.oj(o,D.cT,D.v,D.m.K(D.k.a6(t*2),480,1080),D.jy,"Cena que representa o exemplo do "+r.gaLp(),u,G.YN,u),new A.z("zoom-cena-exemplo-"+w,p))
r=w}o=D.uo.j(0.88)
w=A.r(999)
v=x.p
return new A.a9(u,s,new A.aK(D.Q,u,D.bK,D.t,A.a([new A.fr(D.f,!0,u,new A.z("exemplo-fundo-branco-"+q,p)),new A.B(C.b5V,r,u),A.b8(u,new E.qY(A.v(u,A.F(A.a([new E.ZU(A.am(C0.mo,D.f,u,u,u,15),u),new A.a9(6,u,u,u),A.d("CENA DO EXEMPLO",u,u,u,u,u,A.ae(u,u,D.f,u,u,u,u,u,u,u,u,11,u,u,D.V,u,1,!0,u,0.7,u,u,u,u,u,u),u,u,u)],v),D.i,u,D.d,D.F,0,u),D.h,u,u,new A.t(o,u,u,w,u,u,D.l),u,u,u,u,Am.fw,u,u,u),0,u),u,u,14,u,14,u)],v),u),u)},
$S:146}
B.dMw.prototype={
$1(d){return d.a.length!==0},
$S:z+16}
B.btf.prototype={
$0(){var w=this.a
return w.d.$1(w.c[this.b])},
$S:0}
B.dSh.prototype={
$1(d){var w=null,v=x.p,u=A.F(A.a([C.bb5,A.bd(w,w,w,w,Bs.eK,w,C.fiK,new B.dSg(d),w,w,w,"Fechar",w)],v),D.i,w,D.d,D.e,0,w),t=this.a,s=t.b,r=A.cH(D.aH,A.a([B.b5t(B.c_q(s),B.agz(s)),B.b5t("Import\xe2ncia "+B.e5e(t.c).toLowerCase(),D.f)],v),D.b1,w,7,7),q=B.agz(s).j(0.18),p=A.r(16)
s=A.ai(B.agz(s).j(0.55),1)
return A.cp(!0,A.dp(new A.B(C.b81,A.x(A.a([u,r,D.a8,A.v(w,A.d(t.a,w,w,w,w,w,C.edx,w,w,w),D.h,w,w,new A.t(q,w,s,p,w,w,D.l),w,w,w,w,D.hy,w,w,1/0),D.a8,A.d(t.d,w,w,w,w,w,A.ae(w,w,D.f.j(0.86),w,w,w,w,w,w,w,w,15.5,w,w,w,w,1.6,!0,w,w,w,w,w,w,w,w),w,w,w),D.a8,A.d("Este grifo j\xe1 vem pronto e n\xe3o altera os grifos que voc\xea fez com a canetinha.",w,w,w,w,w,A.ae(w,w,D.f.j(0.58),w,w,w,w,w,w,w,w,12.5,w,w,w,w,1.45,!0,w,w,w,w,w,w,w,w),w,w,w)],v),D.n,w,D.d,D.F,0,D.j),w),w,D.E,w,w,w,w,!1,D.B),D.W,!1)},
$S:51}
B.dSg.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
B.cpk.prototype={
$2(d,e){var w,v,u,t,s,r,q=null,p=A.bO(d,D.bq)
p=p==null?q:p.gbU()
w=(p==null?D.aM:p).b1(0,1)
p=e.b
if(!(p>=560&&w<=1.15)){p=x.p
v=A.a([],p)
for(u=this.a.c,t=0;t<u.length;++t){s=A.a([],p)
if(t>0)s.push(D.z)
s.push(u[t])
D.c.v(v,s)}return A.x(v,D.as,q,D.d,D.e,0,D.j)}v=A.a([],x.p)
for(u=this.a.c,s=u.length,p=(p-12)/2,r=0;r<u.length;u.length===s||(0,A.J)(u),++r)v.push(new A.a9(p,q,u[r],q))
return A.cH(D.aH,v,D.b1,q,12,12)},
$S:538}
B.ccS.prototype={
$3(d,e,f){return A.fj(A.f_(f,new A.q(0,10*(1-e))),null,e)},
$S:86}
B.c7Q.prototype={
$2(d,e){var w,v,u,t,s,r=null
if(!(e.b<560)){w=A.bO(d,D.bq)
w=w==null?r:w.gbU()
v=(w==null?D.aM:w).b1(0,1)>1.3}else v=!0
w=this.a
u=w.c
t=new B.alk(u,w.e,w.f,w.r,r)
s=new B.alk(u,w.w,w.x,w.y,r)
if(v)return A.x(A.a([t,C.dmk,s],x.p),D.as,r,D.d,D.e,0,D.j)
return A.F(A.a([A.a1(t,1),C.dnV,A.a1(s,1)],x.p),D.n,r,D.d,D.e,0,r)},
$S:130}
B.cpq.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=A.bO(d,D.bq)
o=o==null?p:o.gbU()
w=(o==null?D.aM:o).b1(0,1)>1.3
if(e.b<560||w){o=x.p
v=A.a([],o)
for(u=this.a.c,t=0;t<u.length;++t){s=A.a([],o)
if(t>0)s.push(D.z)
s.push(u[t])
D.c.v(v,s)}return A.x(v,D.as,p,D.d,D.e,0,D.j)}o=x.p
v=A.a([],o)
for(u=this.a.c,t=0;t<u.length;t+=2){s=A.a([],o)
if(t>0)s.push(D.z)
r=u[t]
q=t+1
q=q<u.length?u[q]:D.ba
s.push(A.F(A.a([new A.aQ(1,D.P,r,p),D.U,new A.aQ(1,D.P,q,p)],o),D.n,p,D.d,D.e,0,p))
D.c.v(v,s)}return A.x(v,D.i,p,D.d,D.e,0,D.j)},
$S:105}
B.ccT.prototype={
$3(d,e,f){return A.fj(A.f_(f,new A.q(0,10*(1-e))),null,e)},
$S:86}
B.dCc.prototype={
$0(){return A.af(this.a,!1).dd()},
$S:0}
B.dCd.prototype={
$2(d,e){var w=x.e
return new A.dK(e,!1,A.hd(d,new A.b_(e,new A.aL(C.dkZ,D.G,w),w.i("b_<bp.T>")),null,!0),null)},
$S:67}
B.dCb.prototype={
$0(){var w=this.a
return w.l(new B.dCa(w,this.b))},
$S:0}
B.dCa.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.cKM.prototype={
$2(d,e){var w,v,u,t=null,s=e.b>=560,r=x.p,q=A.a([A.a1(C.ehi,s?4:1)],r)
if(s)D.c.v(q,A.a([Au.tg,C.baq],r))
q=A.a([A.F(q,D.i,t,D.d,D.e,0,t),D.a_],r)
for(w=this.a.c.f,v=0;v<w.length;v=u){u=v+1
D.c.v(q,A.a([new B.aTk(u,w[v],s,t),D.z],r))}return A.x(q,D.i,t,D.d,D.e,0,D.j)},
$S:105}
B.dTf.prototype={
$1(d){return D.b.q(d)},
$S:7}
B.dTg.prototype={
$1(d){return d.length!==0},
$S:1}
B.dTh.prototype={
$1(d){return!S.eqy(d)},
$S:1}
B.bpY.prototype={
$1(d){var w=this.a,v=w.h(0,"color")
w=v==null?w.h(0,"cor"):v
return d.b===A.n(w==null?"":w)},
$S:301}
B.bpZ.prototype={
$0(){var w=this.a,v=w.h(0,"color")
w=v==null?w.h(0,"cor"):v
w=C.d0y.h(0,A.n(w==null?"":w))
if(w==null)w="amarelo"
return new A.b2(w,"",x.gc)},
$S:1200}
B.bq_.prototype={
$1(d){var w,v,u,t,s
for(w=A.n(d).split(","),v=w.length,u=this.a,t=0;t<v;++t){s=D.b.q(w[t])
if(s.length!==0&&!D.c.k(u,s))u.push(s)}},
$S:20}
B.dSn.prototype={
$3(d,e,f){return new B.Pu(this.a,null)},
$C:"$3",
$R:3,
$S:z+54}
B.dSo.prototype={
$4(d,e,f,g){var w=x.e
return A.hd(g,new A.b_(A.dr(D.aw,e,null),new A.aL(D.kY,D.G,w),w.i("b_<bp.T>")),null,!0)},
$S:107}
B.coU.prototype={
$1(d){return d.toLowerCase()===this.a.toLowerCase()},
$S:1}
B.coV.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.coZ.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
B.cp_.prototype={
$0(){var w=this.a
return w.l(new B.coY(w,this.b))},
$S:0}
B.coY.prototype={
$0(){return this.a.f=this.b.a},
$S:0}
B.cp0.prototype={
$0(){var w=this.a
return w.l(new B.coX(w,this.b))},
$S:0}
B.coX.prototype={
$0(){var w=this.a,v=w.gJV(),u=A.a2(v).i("V<1>")
v=A.I(new A.V(v,new B.coW(this.b),u),u.i("L.E"))
return w.r=v},
$S:0}
B.coW.prototype={
$1(d){return d!==this.a},
$S:1}
B.cp1.prototype={
$0(){var w=this.a
return w.a2M(w.e.a.a)},
$S:0}
B.cp2.prototype={
$1(d){return d.toLowerCase()===this.a.toLowerCase()},
$S:1}
B.cp3.prototype={
$0(){return this.a.a2M(this.b)},
$S:0}
B.cp4.prototype={
$0(){var w=this.a.gaCL()
A.af(this.b,!1).aK(new B.ae8(C.WC,w))
return null},
$S:0}
B.cp5.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
B.cp6.prototype={
$0(){var w=this.a,v=w.e.a.a
if(D.b.q(v).length!==0)w.a2M(v)
w=w.gaCL()
A.af(this.b,!1).aK(new B.ae8(C.aBO,w))},
$S:0}
B.dZn.prototype={
$4(d,e,f,g){var w,v,u,t,s,r,q=A.a([],x.Z)
for(w=this.b,v=this.a,u=d;u<=f;++u){t=u===d?e:0
s=u===f?g:w[u].length
if(s>t){r=v.a
if(r==null)r="amarelo"
q.push(new B.kB(u,t,s,r,D.b.a_(w[u],t,s),"voz","",D.u))}}return q},
$S:z+18}
B.dZl.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=d.length
if(i===0)return j
for(w=this.a,v=0;v<w.length;++v){u=B.dQy(w[v])
t=D.b.cc(u.b,d)
if(t>=0){w=u.a
s=w[t]
return new A.ano([w[t+i-1]+1,s,v,v])}}r=B.dQy(D.c.a5(w," "))
q=D.b.cc(r.b,d)
if(q<0)return j
s=r.a
p=s[q]
o=s[q+i-1]+1
for(n=j,m=0,l=0,v=0;v<w.length;++v){i=w[v].length
k=m+i
if(n==null&&p<=k){l=D.m.K(p-m,0,i)
n=v}if(o<=k){n.toString
return new A.ano([D.m.K(o-m,0,w[v].length),l,n,v])}m=k+1}return j},
$S:1201}
B.dZm.prototype={
$1(d){return d.length!==0},
$S:1}
B.e22.prototype={
$1(d){var w=d.b
return w==null?"":w},
$S:539}
B.e1H.prototype={
$1(d){var w=d.b
return w==null?"":w},
$S:539}
B.e1I.prototype={
$1(d){var w=d.c,v=d.b
return w>v&&v<this.a.length&&w>0},
$S:z+1}
B.e1J.prototype={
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
$S:1203}
B.e1K.prototype={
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
$S:z+64}
B.dYU.prototype={
$2(d,e){return d+e},
$S:43}
B.dIh.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
B.dIi.prototype={
$1(d){var w=A.U("[A-Za-z\xc0-\xff0-9\xa7]",!0,!1,!1,!1)
return w.b.test(d)},
$S:1}
B.dI7.prototype={
$0(){var w=this.a,v=this.b
w.x=v.gcp()
w.y=v.gbD(v)
w.z=!1
w.w=w.r=this.c},
$S:0}
B.dI8.prototype={
$0(){var w,v=this
if(v.b)v.a.z=!0
w=v.c
if(w!=null)v.a.w=w},
$S:0}
B.dIa.prototype={
$0(){var w=this.a
w.at=this.b
w.as=this.c},
$S:0}
B.dIb.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new B.dI9(w))},
$S:0}
B.dI9.prototype={
$0(){return this.a.as=-1},
$S:0}
B.dI6.prototype={
$2(d,e){return D.b_},
$S:11}
B.dI5.prototype={
$2(d,e){var w,v=this,u=null,t=e===v.a.a,s=A.r(999),r=v.b,q=r.a.w?u:new B.dI4(r,e,v.c),p=t?D.o:D.f.j(0.07),o=A.r(999),n=A.ai(t?D.o:D.f.j(0.1),1),m=v.c[e]
if(t)r=D.f
else{w=D.f.j(r.a.w?0.35:0.68)
r=w}return A.aG(!1,s,!0,A.i2(D.v,A.d(m.b,u,u,u,u,u,A.ae(u,u,r,u,u,u,u,u,u,u,u,12,u,u,D.q,u,1,!0,u,u,u,u,u,u,u,u),u,u,u),D.h,u,D.ce,new A.t(p,u,n,o,u,u,D.l),A0.dU,u,u,u,u,D.nI,u,u),u,!0,u,u,u,u,new A.z("parte-artigo-"+e,x.O),u,u,u,u,u,u,q,u,u,u,u,u,u,u)},
$S:231}
B.dI4.prototype={
$0(){var w=this.b
return this.a.a2B(w,this.c[w].a)},
$S:0}
B.dIn.prototype={
$1(d){var w,v=this
if(v.a[d].c)return v.b.c43(D.bU.j(0.2),Aw.nd,v.c-1,D.bG)
w=v.d
if(w>=0&&d!==w)return v.b.ca(D.f.j(0.48))
return v.b},
$S:1204}
B.dIm.prototype={
$1(d){var w,v,u,t=this,s=null,r=t.b,q=t.c,p=r.$1(q),o=x.k,n=A.a([],o),m=q===0
if(m)D.c.v(n,A.a([A.bB(s,s,s,s,s,s,s,s,s,C.UB,t.d),A.bB(s,s,s,s,s,s,s,s,s,A.ae(s,s,D.f.j(0.6),s,s,s,s,s,s,s,s,s,s,s,D.q,s,s,!0,s,s,s,s,s,s,s,s)," \u2014 ")],o))
o=t.e[q]
w=t.f
w=A.I(new A.V(w,new B.dIj(q),A.a2(w).i("V<1>")),x.dm)
v=t.r
D.c.v(w,new A.V(v,new B.dIk(q),A.a2(v).i("V<1>")))
v=t.a.a.at
D.c.v(w,new A.V(v,new B.dIl(q),A.a2(v).i("V<1>")))
D.c.v(n,B.ebs(o.a,D.bV,w))
u=A.bB(n,s,s,s,s,s,s,s,s,p,s)
p=m?C.fnb:s
return A.eO(u,p,s,s,r.$1(q),s)},
$S:1205}
B.dIj.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.dIk.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.dIl.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.dIg.prototype={
$2(d,e){var w=this,v=null,u=w.a
return A.q6(D.ij,w.r,v,v,new B.dId(u),v,v,v,v,new B.dIe(u,w.b,w.c,w.d,w.e,w.f,d,e))},
$S:540}
B.dId.prototype={
$1(d){var w=this.a
w.b=d.gem()
w.a=new A.aN(Date.now(),0,!1)},
$S:66}
B.dIe.prototype={
$1(a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.a,d=e.b,a0=e.a
e.a=e.b=null
if(d==null||a0==null)return
if(a1.gem().an(0,d).gdw()>14)return
if(D.m.ai(new A.aN(Date.now(),0,!1).cR(a0).a,1000)>450)return
e=g.c
w=B.a5m(e)
v=g.d
u=v==null
t=u?0:v.length+3
s=x.k
r=A.a([],s)
if(!u)D.c.v(r,A.a([A.bB(f,f,f,f,f,f,f,f,f,C.UB,v),C.awf],s))
v=g.b
u=v.a.r
s=g.f
q=A.a2(u).i("V<1>")
u=A.I(new A.V(u,new B.dIc(s),q),q.i("L.E"))
D.c.v(r,B.ebs(e,D.bV,u))
e=A.bB(r,f,f,f,f,f,f,f,f,g.e,f)
u=g.r
r=u.a0(x.in).w
u=A.bO(u,D.bq)
u=u==null?f:u.gbU()
p=A.l5(f,D.c3,f,f,f,e,D.ag,r,f,u==null?D.aM:u,D.bE)
p.Fk(g.w.b)
e=w.length
o=D.m.K(p.fJ(a1.gem()).a-t,0,e)
if(o===e&&o>0)--o
if(e===0)return
n=new B.dIf()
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
v.a.x.$4(s,h,i,D.b.a_(w,h,i))},
$S:117}
B.dIc.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.dIf.prototype={
$1(d){var w=A.U("[A-Za-z\xc0-\xff0-9\xa7]",!0,!1,!1,!1)
return w.b.test(d)},
$S:1}
B.cEl.prototype={
$4(d,e,f,g){return this.a.b7(A.d4(new A.ac(d,e,d+f,e+g),D.SH),this.b)},
$S:1207}
B.bb4.prototype={
$1(d){return d.gnV()},
$S:z+6}
B.dPk.prototype={
$1(d){return d.gnV()},
$S:z+6}
B.dPl.prototype={
$1(d){return d.gnV()},
$S:z+6}
B.dU5.prototype={
$0(){var w=0,v=A.m(x.T),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h
var $async$$0=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
k=q.a
j=q.b
w=7
return A.b(M.DW("aulas_artigo/"+k+"/"+j),$async$$0)
case 7:p=e
o=B.b5a(p,"cache",D.cy,"")
if(o.gnV()){$.dMV.n(0,q.c,o)
B.V0(k,j)
u=o
r=[1]
w=5
break}w=8
return A.b(B.V0(k,j),$async$$0)
case 8:n=e
if(n.gnV()){u=n
r=[1]
w=5
break}w=9
return A.b(B.b4P(k,q.d),$async$$0)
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
m=A.a3(h)
l=A.al(h)
k=B.b4P(q.a,q.d)
u=k
r=[1]
w=5
break
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
$.eof.I(0,q.c)
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$0,v)},
$S:z+10}
B.d_C.prototype={
$0(){var w=this.a.a,v=w.d
return B.f_u(w.e,w.r,v)},
$S:z+10}
B.d_D.prototype={
$0(){var w=this.b
w.e=this.a.a
w.f=!1},
$S:0}
B.d_E.prototype={
$1(d){var w=null,v=A.r(16)
return A.v(w,w,D.h,w,w,new A.t(D.y,w,A.ai(D.a1,1),v,w,w,D.l),w,d,w,w,w,w,w,w)},
$S:1208}
B.d_F.prototype={
$0(){return this.a.bKq(this.b)},
$S:0}
B.d_G.prototype={
$0(){var w=this.a
return w.aGB(w.r-1)},
$S:0}
B.d_H.prototype={
$0(){var w=this.a.c
w.toString
return A.dy(w)},
$S:0}
B.d_I.prototype={
$0(){var w=this.a
return w.aGB(w.r+1)},
$S:0}
B.d_K.prototype={
$0(){return A.dy(this.a)},
$S:0}
B.d_M.prototype={
$1(d){var w=this.a
return w.l(new B.d_J(w,d))},
$S:26}
B.d_J.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.d_L.prototype={
$2(d,e){return this.a.bij(this.b.b[e],e,this.c)},
$S:27}
B.dHd.prototype={
$0(){return A.dy(this.a)},
$S:0}
B.dHe.prototype={
$0(){var w=this.a.a
return AU.Rt(w.d+"\nhttps://www.youtube.com/watch?v="+w.c,null)},
$S:0}
B.dYO.prototype={
$1(d){return d.c>d.b&&d.f!=="ia"},
$S:z+1}
B.dNg.prototype={
$1(d){return A.n(d.dB(1))+A.n(d.dB(2))},
$S:13}
B.dNf.prototype={
$1(d){return A.n(d.dB(1))+A.n(d.dB(2))},
$S:13}
B.bV8.prototype={
$0(){A.cx("jurisprudencia_profunda")
var w=this.a
return BO.eN4(w.w,w.r,w.e,w.d,w.f,w.c)},
$S:z+85}
B.bWl.prototype={
$0(){A.cx("artigo_praticar_cp")
return Ce.eNx(this.a.c)},
$S:z+15}
B.dt5.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new B.dt4(w))},
$S:24}
B.dt4.prototype={
$0(){return this.a.at=!0},
$S:0}
B.dsl.prototype={
$0(){return null},
$S:12}
B.dsm.prototype={
$1(d){return null},
$S:15}
B.ds9.prototype={
$0(){var w,v,u=this.a
if(u.c==null||this.b!==u.as)return
w=this.b
v=w.Q
v===$&&A.e()
if(v.length<=80)u.bwR()
u.a_W(w)},
$S:12}
B.dsi.prototype={
$2(d,e){var w,v,u,t,s,r,q=this
for(u=J.ag(d),t=e+1;u.t();){w=u.gC(u)
s=w.b
r=s==null?null:s.a
v=r==null?0:r
if(D.b.q(w.a).length!==0&&v>=1)q.a.push(new A.aXE(e,v,D.b.q(w.a)))
q.$2(w.c,t)}},
$S:z+17}
B.dsj.prototype={
$0(){return this.a.dy=this.b},
$S:0}
B.dsk.prototype={
$0(){return this.a.dy=C.adz},
$S:0}
B.dsb.prototype={
$0(){},
$S:0}
B.dsa.prototype={
$0(){return this.a.dx=this.b},
$S:0}
B.dsC.prototype={
$0(){var w=0,v=A.m(x.cw),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$$0=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=r.a.as
l=!0
if(m!=null){o=r.b
if(o>=1){l=m.Q
l===$&&A.e()
l=o>l.length}}if(l){u=null
w=1
break}t=4
l=m.Q
l===$&&A.e()
q=l[r.b-1]
p=D.k.a6(384*J.eAP(q)/J.eAV(q))
w=7
return A.b(B.Zj(q,C.vV,null,null,null,0,null,null,p,null,384,0,0),$async$$0)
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
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$0,v)},
$S:1209}
B.dsK.prototype={
$0(){var w=this.a
w.z=!0
w.y=!1},
$S:0}
B.dsz.prototype={
$4(d,e,f,g){var w=e.gdj(e)
return B.f1I(e.gbf(e),g,w)},
$C:"$4",
$R:4,
$S:z+11}
B.dsy.prototype={
$1(d){var w=this.a
if(w.c!=null&&d!=null){w.l(new B.dst(w,d))
if(!w.y){w.x=d
A.bj().b9(new B.dsu(w,d),x.y)}}},
$S:121}
B.dst.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.dsu.prototype={
$1(d){return d.aW("Int","pdf_pagina_"+this.a.a.d,this.b)},
$S:541}
B.dsw.prototype={
$1(d){var w,v,u,t=this.a
if(t.c==null||d==null||d===t.as)return
t.as=d
t.ax=!1
w=t.x
v=d.Q
v===$&&A.e()
if(!B.erY(w,v.length)){t.y=!1
u=t.Q
if(u!=null&&(u.a.a&30)===0)u.cV(0,!1)}t.l(new B.dsv(t,d))},
$S:z+19}
B.dsv.prototype={
$0(){var w=this.b.Q
w===$&&A.e()
return this.a.r=w.length},
$S:0}
B.dsx.prototype={
$2(d,e){if(e)this.a.bfx()},
$S:z+20}
B.dsA.prototype={
$3(d,e,f){return new B.Mv(null)},
$C:"$3",
$R:3,
$S:z+21}
B.dsB.prototype={
$4(d,e,f,g){var w=null
return A.aP(new A.B(D.c7,A.x(A.a([C.btM,D.a8,C.est,D.M,C.egO,D.J,A.cK(D.cM,w,new B.dss(this.a),w)],x.p),D.i,w,D.d,D.F,0,D.j),w),w,w,w)},
$C:"$4",
$R:4,
$S:z+22}
B.dss.prototype={
$0(){var w=this.a
return w.l(new B.dsr(w))},
$S:0}
B.dsr.prototype={
$0(){return this.a.CW++},
$S:0}
B.dsq.prototype={
$1(d){var w=null,v=this.b,u=this.a.r
u=A.d5(w,D.u,!0,w,!0,D.t,w,A.d7(),v,w,w,w,w,w,2,A.en(w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,u>0?"1 a "+u:"N\xfamero da p\xe1gina",w,w,w,w,w,w,w,w,w,w,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w),D.E,!0,w,w,!0,w,!1,w,D.aT,w,w,w,w,w,D.iB,w,w,w,1,w,w,!1,"\u2022",w,w,w,new B.dsn(d),w,!1,w,w,!1,w,!0,w,D.ao,w,w,w,w,w,w,w,w,w,w,w,w,!0,D.ag,w,D.b0,w,w,w,w)
return Bi.mG(A.a([A.ds(BE.ok,w,w,w,new B.dso(d),w,w),A.cK(C.emC,w,new B.dsp(d,v),w)],x.p),w,u,w,w,C.emZ)},
$S:z+23}
B.dsn.prototype={
$1(d){var w=A.bb(d,null)
A.af(this.a,!1).aK(w)
return null},
$S:2}
B.dso.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
B.dsp.prototype={
$0(){var w=A.bb(this.b.a.a,null)
A.af(this.a,!1).aK(w)
return null},
$S:0}
B.dsH.prototype={
$1(d){var w=this.a
return w.l(new B.dsG(w,d))},
$S:1211}
B.dsG.prototype={
$0(){var w=this.b
return this.a.cy=w.gN(w)},
$S:0}
B.dsI.prototype={
$2(d,e){var w=null,v=this.a,u=v.dy[e],t=e===this.b,s=""+u.b,r=D.o.j(0.16),q=t?D.f:D.b9
return A.is(!1,new A.P(16+u.a*16,0,12,0),!0,w,!0,w,w,w,!0,w,new A.z("pdf-capitulo-"+s+"-"+e,x.O),w,w,w,w,w,new B.dsF(v,u),t,w,r,w,w,w,w,w,A.d(u.c,w,2,D.x,w,w,A.ae(w,w,q,w,w,w,w,w,w,w,w,13,w,w,D.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),A.d(s,w,w,w,w,w,Bq.awp,w,w,w),w)},
$S:251}
B.dsF.prototype={
$0(){return this.a.d.v5(this.b.b)},
$S:0}
B.dsJ.prototype={
$2(d,e){var w=null,v=e+1,u=this.a,t=v===u.f,s=""+v,r=A.r(8),q=t?D.o:Bu.dT
q=A.ai(q,t?3:1)
r=A.v(w,A.tm(new B.dsD(),u.bUS(v),x.cw),D.a0,w,C.aJa,new A.t(D.f,w,q,r,w,w,D.l),w,w,w,w,w,w,w,160)
q=t?D.f:D.nq
return new A.B(D.fR,A.ca(w,A.x(A.a([r,D.ai,A.d("P\xe1gina "+s,w,w,w,w,w,A.ae(w,w,q,w,w,w,w,w,w,w,w,12,w,w,D.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),D.i,w,D.d,D.e,0,D.j),D.E,!1,new A.z("pdf-miniatura-"+s,x.O),w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new B.dsE(u,v),w,w,w,w,w,w,w,w,w,w,w,!1,D.at),w)},
$S:85}
B.dsE.prototype={
$0(){return this.a.d.v5(this.b)},
$S:0}
B.dsD.prototype={
$2(d,e){var w=null,v=e.b
if(v==null)return C.dX1
return A.eiX(D.v,w,w,w,w,D.jy,D.cT,w,v,!1,!1,!1,w,D.mu,1,w)},
$S:1213}
B.dsd.prototype={
$1(d){var w=D.b.q(d),v=this.a
if(w.length===0)v.gt7().a4D()
else v.gt7().b43(w,v.f)},
$S:2}
B.dse.prototype={
$1(d){return this.a.gt7().Gf()},
$S:2}
B.dsf.prototype={
$0(){return this.a.gt7().N8()},
$S:0}
B.dsg.prototype={
$0(){return this.a.gt7().Gf()},
$S:0}
B.dsh.prototype={
$0(){var w=this.a
return w.l(new B.dsc(w))},
$S:0}
B.dsc.prototype={
$0(){var w=this.a
w.db=!1
w.fx.cm(0,D.bO)
w.gt7().a4D()},
$S:0}
B.dsP.prototype={
$0(){return A.dy(this.a)},
$S:0}
B.dsQ.prototype={
$0(){var w=this.a
return w.l(new B.dsO(w))},
$S:0}
B.dsO.prototype={
$0(){var w=this.a
return w.cx=!w.cx},
$S:0}
B.dsR.prototype={
$0(){var w=this.a
return w.l(new B.dsN(w))},
$S:0}
B.dsN.prototype={
$0(){var w=this.a
return w.db=!w.db},
$S:0}
B.dsX.prototype={
$0(){return this.a.d.aZV()},
$S:0}
B.dsY.prototype={
$0(){return this.a.d.aZW()},
$S:0}
B.dsZ.prototype={
$1(d){var w=this.a
return w.l(new B.dsM(w,d))},
$S:542}
B.dsM.prototype={
$0(){var w=this.b
return this.a.e=w.gN(w)},
$S:0}
B.dt_.prototype={
$0(){var w=this.a
return w.d.v5(w.f-1)},
$S:0}
B.dt0.prototype={
$0(){var w=this.a
return w.d.v5(w.f+1)},
$S:0}
B.dt1.prototype={
$0(){return this.a.Dk(!1)},
$S:0}
B.dt2.prototype={
$0(){return this.a.Dk(!0)},
$S:0}
B.dt3.prototype={
$0(){var w=this.a
return w.d.v5(w.f-1)},
$S:0}
B.dsS.prototype={
$1(d){return this.b_F(d)},
b_F(d){var w=0,v=A.m(x.H),u=this,t,s,r
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:s=d?u.a.f:0
r=u.a
r.l(new B.dsL(r,s))
w=2
return A.b(A.bj(),$async$$1)
case 2:t=f
r=r.a
w=s===0?3:5
break
case 3:w=6
return A.b(t.I(0,"pdf_marcador_"+r.d),$async$$1)
case 6:w=4
break
case 5:w=7
return A.b(t.aW("Int","pdf_marcador_"+r.d,s),$async$$1)
case 7:case 4:return A.k(null,v)}})
return A.l($async$$1,v)},
$S:219}
B.dsL.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.dsT.prototype={
$0(){var w=this.a
return w.d.v5(w.w)},
$S:0}
B.dsU.prototype={
$0(){return this.a.d.aZV()},
$S:0}
B.dsV.prototype={
$0(){return this.a.d.aZW()},
$S:0}
B.dsW.prototype={
$0(){var w=this.a
return w.d.v5(w.f+1)},
$S:0}
B.cUF.prototype={
$1(d){return d===this.a.gcM()},
$S:74}
B.cUG.prototype={
$1(d){return d.a==="Art. 250"},
$S:74}
B.cUm.prototype={
$0(){return this.a.p1=-1},
$S:0}
B.cUn.prototype={
$0(){return this.a.p1=this.b},
$S:0}
B.cUo.prototype={
$1(d){var w=this.a,v=$.aM.b_$.x.h(0,w.p4)
if(v!=null&&w.c!=null)A.tF(v,0.32,D.iy,D.ce,D.dH)},
$S:4}
B.cUt.prototype={
$1(d){var w=A.U("[^a-z0-9]",!0,!1,!1,!1)
return A.a5(d.toLowerCase(),w,"")},
$S:7}
B.cU9.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.cTq.prototype={
$0(){var w=this.a
w.fx=!0
w.fr=!1
w.w="Artigo"},
$S:0}
B.cTr.prototype={
$1(d){var w=this.a
if(w.c!=null)w.go.fY()},
$S:4}
B.cUH.prototype={
$0(){var w=this.a
w.fx=!1
w.fy.cm(0,D.bO)
w.k1=C.QI
w.k2=-1},
$S:0}
B.cUs.prototype={
$0(){var w=this.a,v=this.b
w.k1=v
w.k2=v.length===0?-1:0},
$S:0}
B.cUL.prototype={
$0(){var w=this.a
w.k2=D.m.a2(w.k2+this.b,w.k1.length)},
$S:0}
B.cUO.prototype={
$1(d){var w=this.a,v=$.aM.b_$.x.h(0,w.id)
if(v==null||w.c==null)return
w=w.c
w.toString
A.tF(v,0.3,D.iy,D.aw,A.ad(w,D.ak,x.w).w.ax?D.Z:D.dH)},
$S:4}
B.cUa.prototype={
$0(){var w=this.a,v=this.b
w.dy=v
if(v){w.w="Artigo"
w.ax=w.at=!1
w.as=null
w.cy=C.lB
w.cx=""}},
$S:0}
B.cUb.prototype={
$0(){return this.a.ay=!1},
$S:0}
B.cVc.prototype={
$0(){var w=this.a,v=w.ok
if(v.f.length!==0){v=v.gbD(0).at
v.toString
v=v>600}else v=!1
w.k4.sB(0,v)},
$S:0}
B.cUr.prototype={
$0(){var w=this.a
w.x=this.b
w.y=!1},
$S:0}
B.cUw.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new B.cUv())},
$S:24}
B.cUv.prototype={
$0(){},
$S:0}
B.cUx.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m=this.a
m.e=this.b
r=this.c.a
q=J.S(r)
p=A.rR(q.h(r,"fonte_leitura"))
m.f=p==null?17:p
p=A.bh(q.h(r,m.gag_()))
m.r=p==null?"":p
p=A.ja(q.h(r,"grifo_pronto_ativo"))
m.dy=p===!0
p=A.ja(q.h(r,"grifo_"+m.a.c.r+"_"+m.gcM().a))
if(p===!0)m.z=A.dZ([m.gcM().a],x.N)
w=A.bh(q.h(r,"grifos_trechos_"+m.a.c.r+"_"+m.gcM().a))
if(w!=null&&w.length!==0)try{v=A.a([],x.Z)
for(r=J.ag(x.j.a(D.R.bx(0,w,null))),q=x.f,p=x.N,o=x.z;r.t();){u=r.gC(r)
if(q.b(u))J.bf(v,B.egG(A.bX(u,p,o)))}v=v
r=A.a2(v).i("V<1>")
v=A.I(new A.V(v,new B.cUu(),r),r.i("L.E"))
m.Q=v
if(D.c.gbE(v))m.z=A.dZ([m.gcM().a],p)}catch(n){t=A.a3(n)
s=A.al(n)}},
$S:0}
B.cUu.prototype={
$1(d){return d.c>d.b},
$S:z+1}
B.cUy.prototype={
$0(){var w,v,u=this,t=u.b
if(t===!0){w=u.a
v=A.cw(w.e,x.N)
v.E(0,w.a.c.a+"-"+w.gcM().a)
w.e=v}if(t===!1){t=u.a
w=A.cw(t.e,x.N)
w.I(0,t.a.c.a+"-"+t.gcM().a)
t.e=w}t=u.c
if(t===!0){w=u.a
w.z=A.dZ([w.gcM().a],x.N)}if(t===!1)u.a.z=A.as(x.N)},
$S:0}
B.cUz.prototype={
$0(){var w,v=this.a,u=this.b
v.Q=u
w=x.N
v.z=J.bG(u)?A.as(w):A.dZ([v.gcM().a],w)},
$S:0}
B.cUA.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.cUD.prototype={
$1(d){var w=null,v=A.ad(d,D.fq,x.w).w,u=this.b,t=A.a([C.et7,D.z,A.d5(w,D.u,!0,w,!0,D.t,w,A.d7(),u,w,w,w,w,w,2,C.bCi,D.E,!0,w,w,!0,w,!1,w,D.aT,w,w,w,w,w,w,w,w,w,8,4,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,D.ao,w,w,w,w,w,w,w,w,w,w,w,w,!0,D.ag,w,D.b0,w,w,w,w),D.z,A.cK(AQ.ayH,w,new B.cUB(d),w)],x.p)
if(this.a.r.length!==0)t.push(A.ds(C.eir,w,w,w,new B.cUC(u,d),w,w))
return new A.B(new A.P(16,16,16,v.f.d+16),A.x(t,D.i,w,D.d,D.F,0,D.j),w)},
$S:161}
B.cUB.prototype={
$0(){A.af(this.a,!1).aK(!0)
return null},
$S:0}
B.cUC.prototype={
$0(){this.a.cm(0,D.bO)
A.af(this.b,!1).aK(!0)},
$S:0}
B.cUE.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.cTJ.prototype={
$1(d){var w=null,v=this.a,u=x.p,t=A.a([A.aP(A.v(w,w,D.h,w,w,new A.t(D.f.j(0.22),w,w,A.r(999),w,w,D.l),w,4,w,D.fR,w,w,w,40),w,w,w),A.F(A.a([A.a1(A.x(A.a([C.ex6,A.d(I.fZ(v.gcM().a)+" \xb7 "+v.a.c.a,w,w,w,w,w,D.i_,w,w,w)],u),D.n,w,D.d,D.e,0,D.j),1),A.bd(w,w,w,w,C.a4u,w,w,new B.cTz(d),w,w,w,"Fechar fun\xe7\xf5es",w)],u),D.i,w,D.d,D.e,0,w),D.J],u),s=this.b
if(s!=null)D.c.v(t,A.a([v.nq(D.ds,"Escutar p\xedlula do artigo","\xc1udio do artigo no player",D.o,new B.cTA(v,d,s)),D.a_],u))
t.push(v.nq(D.co,"Fazer aula","Aula guiada em p\xe1ginas deste artigo",D.an,new B.cTB(v,d)))
t.push(D.a_)
t.push(v.nq(C.P4,"Videoaula","3 v\xeddeos do tema para voc\xea escolher",D.o,new B.cTC(v,d)))
t.push(D.a_)
t.push(v.nq(D.fW,"Mapa Mental","Mapa principal deste artigo, abre direto",D.bU,new B.cTD(v,d)))
t.push(D.a_)
t.push(v.nq(D.va,"Resumo","Conceitual, Feynman e Cornell",D.ar,new B.cTE(v,d)))
t.push(D.a_)
t.push(v.nq(D.fU,"Perguntar","Tire d\xfavidas com a IA",D.bU,new B.cTF(v,d)))
t.push(D.a_)
t.push(v.nq(D.ck,"Jurisprud\xeancia","S\xfamulas, temas e ac\xf3rd\xe3os do STF/STJ",C.aUg,new B.cTG(v,d)))
t.push(D.a_)
t.push(v.nq(D.fX,"Grafo de conex\xf5es","Ver rela\xe7\xf5es do artigo",D.an,new B.cTH(v,d)))
t.push(D.a_)
t.push(v.nq(BP.mn,"Copiar artigo","Texto para a \xe1rea de transfer\xeancia",D.cF,new B.cTI(v,d)))
return A.r4(D.v,A.v(w,A.cp(!0,A.bu(!0,w,t,w,w,AK.DK,w,w,D.B,!1),D.W,!1),D.h,w,w,C.XR,w,w,C.fjF,w,w,w,w,w),0.9,w)},
$S:233}
B.cTz.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
B.cTA.prototype={
$0(){var w,v,u
A.af(this.b,!1).aK(null)
w=this.a
v=w.c
v.toString
u=this.c
Ai.Ve(v,Aj.e4D(null,D.o,D.v7,null,u.d,u.e,"P\xedlula do artigo \xb7 "+w.a.c.a,u.a+" \xb7 "+u.b,u.c))},
$S:0}
B.cTB.prototype={
$0(){var w,v
A.af(this.b,!1).aK(null)
w=this.a
v=w.c
v.toString
w=A.bn(new B.cTy(w),null,x.z)
A.af(v,!1).al(w)},
$S:0}
B.cTy.prototype={
$1(d){var w=this.a,v=w.a.c,u=w.gcM()
w.gcM()
return new B.RY(v.a,v.d,u.a,w.gQ2(),null)},
$S:z+26}
B.cTC.prototype={
$0(){var w,v
A.af(this.b,!1).aK(null)
w=this.a
v=w.c
v.toString
w=A.bn(new B.cTx(w),null,x.z)
A.af(v,!1).al(w)},
$S:0}
B.cTx.prototype={
$1(d){var w=this.a,v=w.a.c
return new B.Sx(v.a,v.e,w.gcM().a,w.gcM().b,w.gcM().d,w.gcM().c,null)},
$S:z+27}
B.cTD.prototype={
$0(){var w=0,v=A.m(x.H),u=this,t,s
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:A.af(u.b,!1).aK(null)
t=u.a
s=t.c
s.toString
w=2
return A.b(A.b5L(s,t.a.c.d,t.gcM().a),$async$$0)
case 2:if(!e&&t.c!=null)t.c.a0(x.q).f.aQ(A.cZ(null,null,null,null,null,D.t,null,A.d("Mapa mental deste artigo ainda n\xe3o est\xe1 pronto.",null,null,null,null,null,null,null,null,null),null,D.ab,null,null,null,null,null,null,null,null,null,null))
return A.k(null,v)}})
return A.l($async$$0,v)},
$S:3}
B.cTE.prototype={
$0(){var w,v
A.af(this.b,!1).aK(null)
w=this.a
v=w.c
v.toString
w=A.bn(new B.cTw(w),null,x.z)
A.af(v,!1).al(w)},
$S:0}
B.cTw.prototype={
$1(d){var w=this.a,v=w.a.c
return new B.St(v.a,v.e,w.gcM().a,w.gcM().b,w.gcM().d,w.gcM().c,null)},
$S:z+28}
B.cTF.prototype={
$0(){var w,v
A.af(this.b,!1).aK(null)
w=this.a
v=w.c
v.toString
A.vM(v,new B.cTv(w),"")},
$S:0}
B.cTv.prototype={
$0(){var w=this.a.c
w.toString
return A.af(w,!1).al(A.bn(new B.cTs(),null,x.z))},
$S:0}
B.cTs.prototype={
$1(d){return D.h3},
$S:59}
B.cTG.prototype={
$0(){var w,v
A.af(this.b,!1).aK(null)
w=this.a
v=w.c
v.toString
w=A.bn(new B.cTu(w),null,x.z)
A.af(v,!1).al(w)},
$S:0}
B.cTu.prototype={
$1(d){var w=this.a,v=w.a.c,u=w.gcM()
w=w.a.c
return new B.a0p(v.r,u.a,w.a,w.e,w.d,A.Hz(w),null)},
$S:z+29}
B.cTH.prototype={
$0(){var w,v
A.af(this.b,!1).aK(null)
w=this.a
v=w.c
v.toString
w=A.bn(new B.cTt(w),null,x.z)
A.af(v,!1).al(w)},
$S:0}
B.cTt.prototype={
$1(d){var w,v,u,t=this.a,s=t.a.c,r=s.e
r=r.length!==0?r:s.d
w=t.gcM()
v=A.a([],x.ka)
t=t.a.e
t=J.ag(t)
while(t.t()){u=t.gC(t)
v.push(new A.aXd(u.a,u.c))}return new A.Ct(r,s.r,s.a,w.a,v,null)},
$S:544}
B.cTI.prototype={
$0(){A.af(this.b,!1).aK(null)
var w=this.a
w.PI(w.gcM().a+" "+w.gcM().c,"Artigo copiado.")},
$S:0}
B.cU7.prototype={
$1(d){return new B.a0t(this.a,null)},
$S:z+30}
B.cU8.prototype={
$1(d){var w=null,v=this.a,u=x.p
return A.r4(D.v,A.v(w,A.cp(!0,A.bu(!0,w,A.a([A.aP(A.v(w,w,D.h,w,w,new A.t(D.f.j(0.22),w,w,A.r(999),w,w,D.l),w,4,w,D.fR,w,w,w,40),w,w,w),A.F(A.a([A.a1(A.x(A.a([C.ekN,A.d(I.fZ(v.gcM().a)+" \xb7 "+v.a.c.a,w,w,w,w,w,D.i_,w,w,w)],u),D.n,w,D.d,D.e,0,D.j),1),A.bd(w,w,w,w,C.a4u,w,w,new B.cU3(d),w,w,w,"Fechar praticar",w)],u),D.i,w,D.d,D.e,0,w),D.J,v.nq(D.nS,"Quest\xf5es","Treine com quest\xf5es deste tema",D.o,new B.cU4(v,d)),D.a_,v.nq(D.ms,"Flashcards","Memorize com revis\xe3o r\xe1pida",D.cq,new B.cU5(v,d)),D.a_,v.nq(D.co,"Li\xe7\xf5es","Estude a aula guiada do artigo",D.an,new B.cU6(v,d))],u),w,w,AK.DK,w,w,D.B,!1),D.W,!1),D.h,w,w,C.XR,w,w,w,w,w,w,w,w),0.9,w)},
$S:233}
B.cU3.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
B.cU4.prototype={
$0(){var w,v
A.af(this.b,!1).aK(null)
w=this.a.c
w.toString
v=A.bn(new B.cU2(),null,x.z)
A.af(w,!1).al(v)},
$S:0}
B.cU2.prototype={
$1(d){return D.aw3},
$S:545}
B.cU5.prototype={
$0(){var w,v
A.af(this.b,!1).aK(null)
w=this.a.c
w.toString
v=A.bn(new B.cU1(),null,x.z)
A.af(w,!1).al(v)},
$S:0}
B.cU1.prototype={
$1(d){return D.ID},
$S:546}
B.cU6.prototype={
$0(){var w,v
A.af(this.b,!1).aK(null)
w=this.a
v=w.c
v.toString
w=A.bn(new B.cU0(w),null,x.z)
A.af(v,!1).al(w)},
$S:0}
B.cU0.prototype={
$1(d){var w=this.a
return new B.RX(w.a.c,w.gcM(),null)},
$S:z+31}
B.cUM.prototype={
$0(){return this.a.w="Artigo"},
$S:0}
B.cUP.prototype={
$0(){var w,v=this.a,u=this.b
v.Q=u
w=x.N
v.z=u.length===0?A.as(w):A.dZ([v.gcM().a],w)
v.as=null},
$S:0}
B.cTK.prototype={
$1(d){return!this.a.bGQ(d,this.b.b)},
$S:z+1}
B.cTL.prototype={
$0(){return this.a.CW=this.b.b.d},
$S:0}
B.cUJ.prototype={
$1(d){var w=this.a
return d.a===w.a&&w.b<d.c&&d.b<w.c},
$S:z+1}
B.cUK.prototype={
$2(d,e){var w=d.a,v=e.a
return w!==v?D.m.ad(w,v):D.m.ad(d.b,e.b)},
$S:z+32}
B.cUp.prototype={
$1(d){return d.a===this.a&&this.b<d.c&&d.b<this.c},
$S:z+1}
B.cUq.prototype={
$1(d){var w=d.b
return w.a===this.a&&this.b<w.c&&w.b<this.c},
$S:z+33}
B.cUf.prototype={
$0(){return this.a.ay=!1},
$S:0}
B.cUg.prototype={
$0(){var w=this.a
w.ay=w.ax=w.at=!0
w.cx=""
w.cy=C.lB},
$S:0}
B.cUj.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new B.cUc(w,d))},
$S:2}
B.cUc.prototype={
$0(){return this.a.cx=this.b},
$S:0}
B.cUi.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.l(new B.cUd(w,d))
w.bN2(d)},
$S:2}
B.cUd.prototype={
$0(){var w=this.a
w.ay=!1
w.cx=this.b},
$S:0}
B.cUh.prototype={
$1(d){var w=null,v=this.a
if(v.c==null)return
v.l(new B.cUe(v))
v.c.a0(x.q).f.aQ(A.cZ(w,w,w,w,w,D.t,w,A.d(d+". Confira a permissao do microfone.",w,w,w,w,w,w,w,w,w),w,D.ab,w,w,w,w,w,w,w,w,w,w))},
$S:2}
B.cUe.prototype={
$0(){return this.a.ay=!1},
$S:0}
B.cUk.prototype={
$0(){return this.a.ay=!1},
$S:0}
B.cUl.prototype={
$0(){return this.a.ay=!1},
$S:0}
B.cUN.prototype={
$0(){return this.a.cy=this.b.a},
$S:0}
B.cUI.prototype={
$0(){var w=this.a
w.ay=w.ax=w.at=!1
w.as=null
w.cy=C.lB
w.cx=""},
$S:0}
B.cU_.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=null,n=A.ad(d,D.X,x.w).w,m=this.a,l=x.p,k=A.a([C.ena,D.a8,m.nq(D.nQ,"Grifo manual","Passe a canetinha sobre o trecho, sem menu de sele\xe7\xe3o",D.ha,new B.cTR(m,d)),D.a_,m.nq(Bn.v8,"Grifar por voz","Fale o trecho e a cor, por exemplo: grifa de amarelo...",D.ar,new B.cTS(m,d))],l),j=this.b
if(j.length!==0)D.c.v(k,A.a([D.by,new B.aD8(j,new B.cTT(d,this.c),o)],l))
if(J.ch(m.Q)){j=A.d("Grifos deste artigo ("+J.aq(m.Q)+")",o,o,o,o,o,D.bj,o,o,o)
w=A.a([],l)
for(v=J.ag(m.Q),u=x.s;v.t();){t=v.gC(v)
s=C.mJ.h(0,t.d)
s=A.v(o,o,D.h,o,o,new A.t(s==null?o:s.j(0.95),o,o,o,o,o,D.af),o,22,o,o,o,o,o,22)
r=t.e
r=A.d(r.length===0?"Trecho grifado":r,o,2,D.x,o,o,o,o,o,o)
q=A.a([t.f==="voz"?"Por voz":"Manual"],u)
p=t.r
if(p.length!==0)q.push(p)
p=t.w
if(p.length!==0)q.push(new A.ab(p,new B.cTU(),A.a2(p).i("ab<1,c>")).a5(0," "))
w.push(A.is(!1,o,!0,o,!0,o,o,o,!0,o,o,s,o,o,o,o,new B.cTV(m,d,t),!1,o,o,o,o,o,A.d(D.c.a5(q," \xb7 "),o,2,D.x,o,o,o,o,o,o),o,r,A.bd(o,o,o,o,C.a5g,o,o,new B.cTW(m,d,t),o,o,o,"Remover este grifo",o),o))}w=A.bu(!0,o,w,o,o,o,o,o,D.B,!0)
v=A.a([],l)
for(u=J.bI(m.Q,new B.cTX(),x.N).di(0),u=A.cd(u,u.r,A.N(u).c),t=u.$ti.c;u.t();){s=u.d
if(s==null)s=t.a(s)
v.push(A.ds(A.d("Apagar "+s,o,o,o,o,o,o,o,o,o),o,o,o,new B.cTY(m,d,s),o,o))}v.push(A.ds(C.erW,o,o,o,new B.cTZ(m,d),o,o))
D.c.v(k,A.a([D.J,new A.bK(D.a2,o,o,j,o),D.M,new A.b6(C.aJ6,w,o),A.cH(D.aH,v,D.b1,o,0,8)],l))}return A.cp(!0,new A.b6(new A.aE(0,1/0,0,n.a.b*0.86),A.dp(new A.B(C.b71,A.x(k,D.i,o,D.d,D.F,0,D.j),o),o,D.E,o,o,o,o,!1,D.B),o),D.W,!0)},
$S:51}
B.cTR.prototype={
$0(){A.af(this.b,!1).aK(null)
var w=this.a
w.l(new B.cTQ(w))},
$S:0}
B.cTQ.prototype={
$0(){var w=this.a
w.at=!0
w.ax=!1},
$S:0}
B.cTS.prototype={
$0(){A.af(this.b,!1).aK(null)
this.a.H3()},
$S:0}
B.cTT.prototype={
$1(d){A.af(this.a,!1).aK(null)
A.J2(new B.cTP(this.b,d),x.P)},
$S:z+34}
B.cTP.prototype={
$0(){var w=this.a
if(w.e!=null)B.eqZ(w,this.b)},
$S:12}
B.cTU.prototype={
$1(d){return"#"+d},
$S:7}
B.cTV.prototype={
$0(){A.af(this.b,!1).aK(null)
A.J2(new B.cTO(this.a,this.c),x.H)},
$S:0}
B.cTO.prototype={
$0(){return this.a.vf(this.b)},
$S:3}
B.cTW.prototype={
$0(){var w,v
A.af(this.b,!1).aK(null)
w=this.a
v=J.bM(w.Q,new B.cTN(this.c))
v=A.I(v,v.$ti.i("L.E"))
w.T7(v,"Grifo removido")},
$S:0}
B.cTN.prototype={
$1(d){return d!==this.a},
$S:z+1}
B.cTX.prototype={
$1(d){return d.d},
$S:z+35}
B.cTY.prototype={
$0(){var w,v,u
A.af(this.b,!1).aK(null)
w=this.a
v=this.c
u=J.bM(w.Q,new B.cTM(v))
u=A.I(u,u.$ti.i("L.E"))
w.T7(u,"Grifos "+v+" apagados")},
$S:0}
B.cTM.prototype={
$1(d){return d.d!==this.a},
$S:z+1}
B.cTZ.prototype={
$0(){A.af(this.b,!1).aK(null)
this.a.T7(C.lB,"Grifos apagados")},
$S:0}
B.cUY.prototype={
$1(d){return this.b_w(d)},
b_w(d){var w=0,v=A.m(x.H),u=this,t,s
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.b(B.a9k(t.a.c.a+"-"+t.gcM().a),$async$$1)
case 2:s=f
if(t.c!=null)t.l(new B.cUX(t,s))
w=3
return A.b(B.b77(t.a.c,t.gcM(),s.k(0,t.a.c.a+"-"+t.gcM().a)),$async$$1)
case 3:return A.k(null,v)}})
return A.l($async$$1,v)},
$S:219}
B.cUX.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.cUZ.prototype={
$0(){var w=this.a
return w.l(new B.cUW(w))},
$S:0}
B.cUW.prototype={
$0(){var w=this.a
return w.dx=!w.dx},
$S:0}
B.cV_.prototype={
$0(){var w=this.a
return w.PI(w.a.c.w,"Endere\xe7o oficial copiado.")},
$S:0}
B.cV4.prototype={
$0(){var w,v=this,u=v.b
if(u!=="Artigo"&&v.a.at)v.a.aDp()
w=v.a
w.l(new B.cUV(w,u))},
$S:0}
B.cUV.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.cV5.prototype={
$2(d,e){var w,v,u=$.cR(),t=u.gfe(),s=!1
if(t!=null){w=t.a
v=this.a
if(w===v.gIs()||w===v.gR_()){w=u.r||u.w
s=w}}e.toString
return new A.EM(e,s,D.o,72,null)},
$S:1220}
B.cV6.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
B.cV7.prototype={
$2(d,e){var w=$.cR().gfe(),v=this.a,u=!0
if(!v.gmC())if(w!=null){u=w.a
u=u!==v.gIs()&&u!==v.gR_()}if(u)return D.ba
return A.e5B(new B.cUU(v),null,null,!0,null)},
$S:57}
B.cUU.prototype={
$0(){var w=$.aM.b_$.x.h(0,this.a.p4)
if(w!=null)A.tF(w,0.32,D.iy,D.ce,D.dH)},
$S:0}
B.cVb.prototype={
$3(d,e,f){var w,v=null
if(e){w=D.bV.j(0.55)
w=A.x(A.a([A.b3(!1,D.H,!0,v,A.bd(v,v,v,v,C.bvK,v,v,new B.cUT(this.a),v,v,v,"Voltar ao topo",v),D.h,D.y,6,v,v,new A.hz(0,new A.av(w,1,D.D,-1)),v,v,D.T),D.a_],x.p),D.d7,v,D.d,D.F,0,D.j)}else w=D.ba
return w},
$S:1221}
B.cUT.prototype={
$0(){return this.a.ok.fl(0,D.ce,D.dH)},
$S:0}
B.cV8.prototype={
$1(d){return this.a.ajU(1)},
$S:2}
B.cV9.prototype={
$0(){return this.a.ajU(-1)},
$S:0}
B.cVa.prototype={
$0(){return this.a.ajU(1)},
$S:0}
B.cV0.prototype={
$0(){return this.a.GZ(1)},
$S:0}
B.cV1.prototype={
$0(){return this.a.GZ(-1)},
$S:0}
B.cV2.prototype={
$0(){var w=this.a
return w.l(new B.cUS(w))},
$S:0}
B.cUS.prototype={
$0(){var w=this.a
return w.fr=!w.fr},
$S:0}
B.cV3.prototype={
$0(){var w,v=this.a,u=this.b
v.l(new B.cUQ(v,u))
w=v.cy
if(w.length!==0){v.l(new B.cUR(v))
v.H6(w,u.a)}else if(v.as!=null&&!v.ax)v.bhf(u.a)},
$S:0}
B.cUQ.prototype={
$0(){var w=this.a
w.CW=this.b.a
w.ch=!0},
$S:0}
B.cUR.prototype={
$0(){return this.a.cy=C.lB},
$S:0}
B.d_N.prototype={
$0(){return A.dy(this.a)},
$S:0}
B.d_O.prototype={
$0(){var w=this.c
return Ai.Ve(this.b,Aj.e4D(null,D.o,D.v7,null,w.d,w.e,"P\xedlula do artigo \xb7 "+this.a.a.c.a,w.a+" \xb7 "+w.b,w.c))},
$S:0}
B.e_m.prototype={
$2(d,e){var w=this.a,v=w.a
return w.a=A.a5(v,d,e)},
$S:33}
B.e1l.prototype={
$0(){return this.a},
$S:z+36}
B.e1m.prototype={
$2(d,e){var w=this,v=w.a,u=w.b,t=w.c,s=w.d,r=w.e,q=B.eb1(d.b,v,t,u,s,r),p=D.m.ad(B.eb1(e.b,v,t,u,s,r),q)
return p!==0?p:D.m.ad(d.a,e.a)},
$S:z+37}
B.dRT.prototype={
$1(d){return d.a.length!==0},
$S:z+14}
B.dML.prototype={
$1(d){return d.length>=4},
$S:1}
B.dMM.prototype={
$1(d){return"titulo.ilike.%"+d+"%"},
$S:7}
B.dMN.prototype={
b_J(d){var w=0,v=A.m(x.L),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$$1=A.i(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:g=d.a
f=A.a(["id","video_id","titulo","sobre_aula","duracao_segundos","ordem",g==="areas"?"thumb":"thumbnail"],x.s)
if(d.r)f.push("area")
q=D.c.a5(f,",")
t=4
w=7
return A.b(r.a.a3(d.d).aB(0,q).jr(r.b).bH(120).aH(0,D.bf),$async$$1)
case 7:p=a1
o=A.a([],x.R)
for(f=J.ag(p),k=x.N,j=x.z;f.t();){n=f.gC(f)
i=X.bb5(g,A.bX(n,k,j))
J.bf(o,new B.n7(i.c,i.d,i.r,i.f,i.z,null,0))}u=o
w=1
break
t=2
w=6
break
case 4:t=3
e=s.pop()
m=A.a3(e)
l=A.al(e)
u=C.pG
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$1,v)},
$1(d){return this.b_J(d)},
$S:z+39}
B.dGn.prototype={
$0(){var w=this.a
w.f=!0
w.e=null},
$S:0}
B.dGo.prototype={
$0(){var w=this.a
w.d=this.b
w.f=!1},
$S:0}
B.dGp.prototype={
$0(){var w=this.a
w.e=this.b
w.f=!1},
$S:0}
B.dGk.prototype={
$1(d){var w=this.a
return new B.Sy(w.a,w.b,null)},
$S:z+40}
B.dGm.prototype={
$0(){return this.a.bhT(this.b)},
$S:0}
B.dGl.prototype={
$3(d,e,f){return C.b_m},
$S:71}
B.dGq.prototype={
$0(){return this.a.DR(!0)},
$S:0}
B.dGr.prototype={
$0(){return A.dy(this.a)},
$S:0}
B.dGs.prototype={
$0(){return this.a.DR(!0)},
$S:0}
B.dGt.prototype={
$0(){return this.a.DR(!0)},
$S:3}
B.cPT.prototype={
$1(d){var w=this.a
w.l(new B.cPS(w,d))},
$S(){return this.a.$ti.i("~(1)")}}
B.cPS.prototype={
$0(){var w=this.a,v=w.a
v.toString
w.e===$&&A.e()
w.e=new A.fV(C.a00,this.b,null,null,v.$ti.i("fV<1>"))},
$S:0}
B.cPV.prototype={
$2(d,e){var w=this.a
w.l(new B.cPQ(w,d,e))},
$S:22}
B.cPQ.prototype={
$0(){var w=this.a,v=w.a
v.toString
w.e===$&&A.e()
w.e=new A.fV(C.a00,null,this.b,this.c,v.$ti.i("fV<1>"))},
$S:0}
B.cPU.prototype={
$0(){var w=this.a
w.l(new B.cPR(w))},
$S:0}
B.cPR.prototype={
$0(){var w,v=this.a
v.a.toString
w=v.e
w===$&&A.e()
v.e=new A.fV(D.nv,w.b,w.c,w.d,w.$ti)},
$S:0}
B.c44.prototype={
$0(){var w=this.a.a
return w.ka(!w.c)},
$S:0}
B.cKP.prototype={
$2(d,e){var w,v=this,u=v.a,t=u+v.b*d,s=v.c,r=s*0.1,q=new A.ao(r,r),p=new A.bi($.ar().r,D.a7,null,null,A.a([],x.v)),o=v.d,n=u+r
p.H(new A.c3(o,n))
p.iM(new A.q(o+r,u),q)
w=v.e
p.H(new A.aY(w-r,u))
p.iM(new A.q(w,n),q)
p.H(new A.aY(w,t))
p.H(new A.aY(v.f.a/2,t-s*0.2*e))
p.H(new A.aY(o,t))
p.H(new A.di())
return p},
$S:305}
B.csK.prototype={
$0(){var w=this.a.a
return w.ka(!w.c)},
$S:0}
B.cr3.prototype={
$1(d){var w,v
if(d.k(0,D.aJ)&&d.k(0,D.aL)){w=this.a.gCJ().k3
return A.bW(31,w.M()>>>16&255,w.M()>>>8&255,w.M()&255)}if(d.k(0,D.aL))return null
if(d.k(0,D.aJ)){w=this.a.gCJ()
v=w.Q
return v==null?w.y:v}return null},
$S:29}
B.bBm.prototype={
$1(d){return d.b},
$S:z+41}
B.bBn.prototype={
$0(){return new B.JW(this.a,A.as(x.cj))},
$S:z+42}
B.bBk.prototype={
$0(){return this.b_d()},
b_d(){var w=0,v=A.m(x.ld),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$$0=A.i(function(d,e){if(d===1){s.push(e)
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
return A.b(m.uv(new B.bBj(j,n,l)),$async$$0)
case 7:q=e
A.HF().$1("PdfDocument initial load: "+m.b.p(0)+" ("+l.gA0()+" ms)")
t=2
w=6
break
case 4:t=3
i=s.pop()
p=A.a3(i)
o=A.al(i)
n=r.a
n.d=p
n.e=o
m=n.c
if(m!=null)m.m()
n.c=null;++n.f
n.au()
j=j.a
j=j==null?null:j.aoN(A.cI(0,r.c.gEG(),0,0,0))
u=j
w=1
break
w=6
break
case 3:w=2
break
case 6:n=r.a
w=$.e2y().h(0,n.a)!==n?8:9
break
case 8:w=10
return A.b(q.m(),$async$$0)
case 10:j=j.a
u=j==null?null:j.aoN(A.cI(0,r.c.gEG(),0,0,0))
w=1
break
case 9:n.b2h(q)
j=j.a
u=j==null?null:j.aoN(A.cI(0,r.c.gEG(),0,0,0))
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$0,v)},
$S:z+43}
B.bBj.prototype={
$2(d,e){var w=this.b
w.r=d
w.w=e
w.au()
this.a.a=new B.JX(d,e,A.cI(0,this.c.gEG(),0,0,0))},
$1(d){return this.$2(d,null)},
$S:1835}
B.bBi.prototype={
$0(){var w=this.a
w.b.I(0,this.b)
w.SN()
return null},
$S:0}
B.e_Z.prototype={
$1(d){return this.b_R(d)},
b_R(d){var w=0,v=A.m(x.ev),u,t,s
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:t=J
s=D.el
w=3
return A.b($.oJ().eA(0,d),$async$$1)
case 3:u=t.nh(s.gcQ(f))
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$1,v)},
$S:1224}
B.bBy.prototype={
$0(){var w=this,v=w.a.a,u=w.Q?1073741824:0
return w.b.Mj(w.z,w.x,w.as,v&3221225471|u,w.w,w.r,w.f,w.at,w.y,w.e,w.c,w.d)},
$S:z+44}
B.e03.prototype={
$1(d){if($.dOa.a!==0){A.HF().$1("pdfrx: Context menu event prevented because PdfViewer has focus.")
d.preventDefault()}else A.HF().$1("pdfrx: Context menu event allowed.")},
$S:14}
B.bCd.prototype={
$0(){var w=0,v=A.m(x.P),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$$0=A.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:d=q.a
if(d.a){w=1
break}if($.e5W==null){k=b.G.document.querySelector('meta[name="pdfium-wasm-module-url"]')
$.e5W=k==null?null:k.content}j=b.G
i=B.e5U("pdfium_worker.js")
h=B.e5U("pdfium.wasm")
g=new j.Blob(x.dM.a(A.bP(A.a(['const pdfiumWasmUrl="'+h+'";importScripts("'+i+'");'],x.s))),{type:"application/javascript"})
j.pdfiumWasmWorkerUrl=j.URL.createObjectURL(g)
f=j.document.createElement("script")
f.type="text/javascript"
f.charset="utf-8"
f.async=!0
f.type="module"
f.src=B.e5U("pdfium_client.js")
p=f
j.document.querySelector("head").appendChild(p)
o=new A.bJ(new A.b1($.bc,x.j_),x.jk)
j=x.gX.c
n=A.GW(p,"load",new B.bCb(o),!1,j)
m=A.GW(p,"error",new B.bCc(o),!1,j)
t=4
w=7
return A.b(o.a,$async$$0)
case 7:r.push(6)
w=5
break
case 4:t=3
a0=s.pop()
l=A.a3(a0)
j=A.aX("Failed to load pdfium_client.js from "+A.n(A.b0(p,"src"))+": "+A.n(l))
throw A.y(j)
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
w=8
return A.b(J.a5y(n),$async$$0)
case 8:w=9
return A.b(J.a5y(m),$async$$0)
case 9:w=r.pop()
break
case 6:j=A.K(x.X,x.z)
j.n(0,"withCredentials",!1)
w=10
return A.b(B.A_("init",j),$async$$0)
case 10:d.a=!0
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$0,v)},
$S:28}
B.bCb.prototype={
$1(d){return this.a.e3(0)},
$S:8}
B.bCc.prototype={
$1(d){return this.a.ir(d)},
$S:8}
B.bCe.prototype={
$1(d){return B.A_("loadDocumentFromUrl",A.a6(["url",this.a,"password",d,"useProgressiveLoading",this.b],x.X,x.z))},
$S:548}
B.bCf.prototype={
$0(){var w=this.a.a
if(w!=null)w.b.unregisterCallback(w.a)
return null},
$S:0}
B.bCg.prototype={
$2(d,e){return this.a.$2(d,e)},
$S:156}
B.bCh.prototype={
$1(d){var w,v,u,t=this,s=A.K(x.X,x.z)
J.bv(s,"url",t.b.p(0))
J.bv(s,"password",d)
J.bv(s,"useProgressiveLoading",t.c)
u=t.a.a
if(u!=null)J.bv(s,"progressCallbackId",u.a)
J.bv(s,"preferRangeAccess",t.d)
w="headers"
v=t.e
if(v!=null)J.bv(s,w,v)
J.bv(s,"withCredentials",t.f)
return B.A_("loadDocumentFromUrl",s)},
$S:548}
B.cBz.prototype={
$0(){return B.A_("loadOutline",this.a.gTV())},
$S:212}
B.cBA.prototype={
$1(d){return B.emZ(d)},
$S:z+12}
B.cBs.prototype={
$1(d){return B.emZ(d)},
$S:z+12}
B.cBE.prototype={
$0(){var w=0,v=A.m(x.P),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7
var $async$$0=A.i(function(a8,a9){if(a8===1)return A.j(a9,v)
for(;;)switch(w){case 0:s=t.d,r=s!=null,q=t.a,p=x.j,o=t.c,n=x.Y,m=x.t,l=t.b,k=x.g5,j=x.g6,i=t.e
case 3:if(q.d){w=1
break}h=q.Q
h===$&&A.e()
g=B.eQl(h,l)
if(g.length===0){if(!q.d&&!q.f){q.f=!0
s=q.y
r=new B.Qy()
if(s.c)A.az(A.aX(y.r))
q=s.b
if((q.c&4)===0)s.x6(r)
if(!q.gnt())A.az(q.nh())
q.lU(r)}w=1
break}h=q.Q
f=D.c.i2(g,C.aNp)
e=A.a([],m)
for(d=f+1;d<h.length;++d)if(h[d].gj7())e.push(d)
w=5
return A.b(q.a4V(new B.cBB(q,f,e,g,o),n),$async$$0)
case 5:a0=a9
if(a0==null){w=1
break}e=J.S(a0)
a1=B.e7r(q,p.a(e.h(a0,"pages")))
a2=q.Q
a2=A.a(a2.slice(0),A.a2(a2))
a2.$flags=1
a3=a2
for(a2=a1.length,a4=0;a4<a1.length;a1.length===a2||(0,A.J)(a1),++a4){a5=a1[a4]
a6=a5.gc5()-1
if(a6<a3.length&&a6<h.length&&a3[a6]===h[a6])a3[a6]=a5}q.aMC(a3,!1)
q.XJ(e.h(a0,"missingFonts"))
if(a1.length===0){w=1
break}h=q.Q
a7=new A.V(h,new B.cBC(),A.a2(h).i("V<1>")).gD(0)
w=r?6:7
break
case 6:h=s.$3(a7,q.Q.length,i)
if(!j.b(h)){e=new A.b1($.bc,k)
e.a=8
e.c=h
h=e}w=8
return A.b(h,$async$$0)
case 8:if(!a9){if(D.c.cK(q.Q,new B.cBD()))if(!q.d&&!q.f){q.f=!0
s=q.y
r=new B.Qy()
if(s.c)A.az(A.aX(y.r))
q=s.b
if((q.c&4)===0)s.x6(r)
if(!q.gnt())A.az(q.nh())
q.lU(r)}w=1
break}case 7:w=3
break
case 4:case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:28}
B.cBB.prototype={
$0(){var w=this,v=A.ci(w.a.gTV(),x.X,x.z)
v.n(0,"firstPageIndex",w.b)
v.n(0,"loadedPageIndices",w.c)
v.n(0,"pageIndices",w.d)
v.n(0,"loadUnitDuration",D.m.ai(w.e.a,1000))
return B.A_("loadPagesProgressively",v)},
$S:212}
B.cBC.prototype={
$1(d){return d.gj7()},
$S:z+4}
B.cBD.prototype={
$1(d){return d.gj7()},
$S:z+4}
B.cBy.prototype={
$1(d){if(d>=0&&d<this.a&&!this.b[d].gj7())this.c.push(d)},
$S:26}
B.cBw.prototype={
$0(){var w=0,v=A.m(x.P),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:f=t.a
if(f.d){w=1
break}s=f.Q
s===$&&A.e()
r=t.b
if(r)for(q=t.c,p=q.length,o=s.length,n=0;n<p;++n){m=q[n]
if(m<1||m>o)throw A.y(A.hJ(m,"pageNumbers","Page number is outside the document"))}q=t.c
if(q==null)l=null
else{p=A.a2(q)
o=p.i("eT<1,p>")
o=A.cw(new A.eT(new A.V(q,new B.cBt(r,s),p.i("V<1>")),new B.cBu(),o),o.i("L.E"))
l=A.I(o,A.N(o).c)}if(r&&l.length===0){w=1
break}w=3
return A.b(f.a4V(new B.cBv(f,l),x.Y),$async$$0)
case 3:k=e
if(k==null){w=1
break}q=J.S(k)
j=B.e7r(f,x.j.a(q.h(k,"pages")))
p=f.Q
i=A.a(p.slice(0),A.a2(p))
for(p=j.length,n=0;n<j.length;j.length===p||(0,A.J)(j),++n){h=j[n]
g=h.gc5()-1
if(r)o=g>=i.length||g>=s.length||i[g]!==s[g]
else o=!1
if(o)continue
if(g<i.length)i[g]=h
else i.push(h)}f.aMC(i,!r)
f.XJ(q.h(k,"missingFonts"))
case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:28}
B.cBt.prototype={
$1(d){return!this.a||!this.b[d-1].gj7()},
$S:34}
B.cBu.prototype={
$1(d){return d-1},
$S:63}
B.cBv.prototype={
$0(){var w=this.a,v=A.ci(w.gTV(),x.X,x.z),u=this.b
if(u!=null)v.n(0,"pageIndices",u)
w=w.Q
w===$&&A.e()
v.n(0,"currentPagesCount",w.length)
return B.A_("reloadPages",v)},
$S:212}
B.cBx.prototype={
$0(){var w,v=new A.rb(x.eM),u=A.a([],x.nD),t=this.a,s=x.bF,r=0
for(;;){w=t.Q
w===$&&A.e()
if(!(r<w.length))break
u.push(new A.b2(w[r],r,s));++r}v.U_(v,u)
return v},
$S:z+47}
B.cBF.prototype={
$1(d){var w=J.S(d),v=D.k.aa(A.i1(w.h(d,"pageIndex"))),u=w.h(d,"width"),t=w.h(d,"height"),s=D.k.aa(A.i1(w.h(d,"rotation"))),r=A.ja(w.h(d,"isLoaded")),q=A.i1(w.h(d,"bbLeft"))
w=A.i1(w.h(d,"bbBottom"))
return new B.MQ(this.a,v+1,u,t,C.cwF[s],r===!0,q,w)},
$S:z+48}
B.cBV.prototype={
$0(){var w=this.a,v=A.ci(w.a.gTV(),x.X,x.z)
v.n(0,"pageIndex",w.c-1)
return B.A_("loadText",v)},
$S:212}
B.cBW.prototype={
$1(d){var w,v,u
x.j.a(d)
w=J.S(d)
v=this.a
u=v.w
v=v.x
return new B.jo(A.fq(w.h(d,0))-u,A.fq(w.h(d,1))-v,A.fq(w.h(d,2))-u,A.fq(w.h(d,3))-v)},
$S:z+49}
B.cBX.prototype={
$0(){var w,v=this,u="formHandle",t=v.b,s=t.a,r=A.ci(s.gTV(),x.X,x.z)
J.bv(r,"renderId",v.c)
w=v.a
J.bv(r,"priority",w.e.a)
J.bv(r,"pageIndex",t.c-1)
J.bv(r,"x",v.d)
J.bv(r,"y",v.e)
J.bv(r,"width",w.a)
J.bv(r,"height",w.b)
J.bv(r,"fullWidth",w.c)
J.bv(r,"fullHeight",w.d)
t=v.f
w=v.r
if(t)w=(w^16777215)>>>0
J.bv(r,"backgroundColor",w)
w=v.w
if(w!=null)J.bv(r,"toneCurve",new Uint16Array(A.jb(w.a)))
w=v.x
J.bv(r,"preserveVectorArtwork",(w&262144)!==0)
J.bv(r,"invert",t)
J.bv(r,"rotation",0)
J.bv(r,"annotationRenderingMode",v.z.a)
J.bv(r,"flags",w)
J.bv(r,u,J.w(s.b,u))
return B.dRa("renderPage","imageBitmap",r,x.bp)},
$S:1227}
B.cBY.prototype={
$1(d){var w=d.b
return w==null?null:w.close()},
$S:1228}
B.dQH.prototype={
$1(d){return A.fq(d)},
$S:456}
B.bs2.prototype={
$0(){},
$S:0}
B.bA9.prototype={
$0(){var w,v=this.a,u=v.c
if(u.a>=4)u.I(0,new A.bz(u,A.N(u).i("bz<1>")).gN(0))
w=A.a([],x.t)
u=v.b
u===$&&A.e()
if(u!=null)new B.bAa(v,this.b,w).$1(u)
D.c.ek(w)
return A.fX(w,x.S)},
$S:1229}
B.bAa.prototype={
$1(d){var w,v,u,t,s,r,q,p=this,o=p.b
if(!d.a.iy(o))return
w=d.d
if(w!=null)for(v=w.length,u=p.a.a,t=p.c,s=0;s<w.length;w.length===v||(0,A.J)(w),++s){r=w[s]
q=u[r].h5(o)
if(!(q.a>=q.c||q.b>=q.d))t.push(r)}else{o=d.b
o.toString
p.$1(o)
o=d.c
o.toString
p.$1(o)}},
$S:z+5}
B.bA7.prototype={
$1(d){var w
if(this.a){w=this.b
w=d.c>w.a&&d.a<w.c}else{w=this.b
w=d.d>w.b&&d.b<w.d}return w},
$S:236}
B.bA8.prototype={
$1(d){var w,v,u,t,s,r,q=this,p=q.b
if(!p.$1(d.a))return
w=d.d
if(w!=null)for(v=w.length,u=q.a.a,t=q.c,s=0;s<w.length;w.length===v||(0,A.J)(w),++s){r=w[s]
if(p.$1(u[r]))t.push(r)}else{p=d.b
p.toString
q.$1(p)
p=d.c
p.toString
q.$1(p)}},
$S:z+5}
B.bA6.prototype={
$1(d){var w,v,u,t,s,r,q=this,p=q.b
if(!d.a.k(0,p))return
w=d.d
if(w!=null)for(v=w.length,u=q.a.a,t=q.c,s=0;s<w.length;w.length===v||(0,A.J)(w),++s){r=w[s]
if(u[r].k(0,p))t.push(r)}else{p=d.b
p.toString
q.$1(p)
p=d.c
p.toString
q.$1(p)}},
$S:z+5}
B.bAb.prototype={
$1(d){var w,v=this.a,u=v.a,t=Math.max(Math.max(d.a-u,u-d.c),0)
v=v.b
w=Math.max(Math.max(d.b-v,v-d.d),0)
return t*t+w*w},
$S:549}
B.bAc.prototype={
$1(d){var w,v,u,t,s,r,q,p=this,o=p.c,n=p.a
if(o.$1(d.a)>n.b)return
w=d.d
if(w!=null)for(v=w.length,u=p.b.a,t=0;t<w.length;w.length===v||(0,A.J)(w),++t){s=w[t]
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
B.bA5.prototype={
$2(d,e){var w,v=this.a.a,u=v[d].gbq(),t=v[e].gbq()
v=this.b
w=v?u.a:u.b
return D.k.ad(w,v?t.a:t.b)},
$S:43}
B.bAe.prototype={
$1(d){return new A.b2(d.gc5(),d,x.p4)},
$S:z+55}
B.bAf.prototype={
$2(d,e){return this.a.b.h(0,d)!==e.c},
$S:z+56}
B.bAg.prototype={
$2(d,e){return this.a.b.h(0,d)!==e.a},
$S:z+57}
B.e_L.prototype={
$1(d){var w=this
return(Math.min(w.a,w.b+d)-Math.max(0,w.c-d))*(Math.min(w.d,w.e+d)-Math.max(0,w.f-d))},
$S:63}
B.e_O.prototype={
$2(d,e){var w=null,v=A.a([C.foF,A.bB(w,w,w,w,w,w,w,w,w,D.bu," "+A.n(this.a)+"\n\n")],x.k),u=this.b
if(u!=null)v.push(A.bB(w,w,w,w,w,w,w,w,w,D.ts,u.p(0)))
u=A.Cj(A.pH(),w,-1,-1,w)
u.af=new B.e_N()
v.push(A.bB(w,w,w,w,w,e.$1(u),w,w,w,w,"\n\nTo replace the error banner, set PdfViewerParams.errorBannerBuilder."))
return BB.e6g(A.eO(A.bB(v,w,w,w,w,w,w,w,w,w,w),w,w,w,C.eeH,w))},
$S:z+58}
B.e_N.prototype={
$0(){B.eaD("https://pub.dev/documentation/pdfrx/latest/pdfrx/PdfViewerParams/errorBannerBuilder.html")},
$S:0}
B.cC5.prototype={
$1(d){var w=A.aAZ(d,!0,!1)
if(w==null)return this.a.a.f
return new A.q5(new B.cC4(this.a),null,w,null)},
$S:23}
B.cC4.prototype={
$2(d,e){return this.a.a.f},
$S:57}
B.cC6.prototype={
$2(d,e){var w,v,u,t=e instanceof A.ws
if(t||e instanceof A.Bs){w=this.a
v=w.a
u=e.b
if(v.ccj(v.e,u,t)){w.d.E(0,u)
return D.pu}}else if(e instanceof A.Jr)if(this.a.d.I(0,e.b))return D.pu
return D.pv},
$S:307}
B.bZP.prototype={
$2(d,e){var w,v,u,t,s,r,q
for(w=this.a,v=this.b,u=this.c,t=d;t<e;++t){s=v[t].c5G(u)
r=w.a
if(!(s<r)){q=!1
if(s===r)if(isFinite(s)){r=w.b
r=r==null||t<r}else r=q
else r=q}else r=!0
if(r){w.b=t
w.a=s}if(s===0)break}},
$S:156}
B.bZO.prototype={
$1(d){var w,v=d*4,u=this.a.f,t=this.b,s=t.a,r=Math.max(Math.max(u[v]-s,s-u[v+2]),0)
t=t.b
w=Math.max(Math.max(u[v+3]-t,t-u[v+1]),0)
return r*r+w*w},
$S:141}
B.bZQ.prototype={
$4(d,e,f,g){var w,v,u,t,s,r,q,p=this,o=p.b,n=o.a,m=!0
if(e<n){w=p.a
v=w.a
if(!(g>v))if(g===v){m=w.b
m=m!=null&&e>=m}else m=!1}if(m)return
if(d>=o.d){p.c.$2(e,Math.min(e+f,n))
return}u=D.m.ai(f,2)
t=d*2
s=t+1
o=p.d
r=o.$1(t)
q=o.$1(s)
o=e+u
if(r<=q){p.$4(t,e,u,r)
p.$4(s,o,u,q)}else{p.$4(s,o,u,q)
p.$4(t,e,u,r)}},
$S:1232}
B.bZN.prototype={
$1(d){var w
if(d.b!==this.b)return!1
w=this.a
w.d=w.d-(128+d.a.f.byteLength)
return!0},
$S:z+60}
B.bC_.prototype={
$2(d,e){var w
if(d.a!==this.b)return!1
w=this.a
w.d=w.d-d.b.length
return!0},
$S:z+61}
B.dLx.prototype={
$1(d){return this.b_H(d)},
b_H(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:n=t.a
if(n.c==null){w=1
break}s=t.b.gaA()
if(!(s instanceof A.ax)){w=1
break}r=A.e_(s.bV(0,null),D.G)
q=s.gO(0)
p=s.gO(0)
o=A.wT(r,A.e_(s.bV(0,null),new A.q(q.a,p.b)))
w=!J.D(n.d,o)?3:4
break
case 3:n.d=o
r=n.a.d.$1(new B.a9U(o))
w=5
return A.b(x.p8.b(r)?r:A.dq(r,x.H),$async$$1)
case 5:if(n.c!=null)n.l(new B.dLw())
case 4:case 1:return A.k(u,v)}})
return A.l($async$$1,v)},
$S:550}
B.dLw.prototype={
$0(){},
$S:0}
B.bBF.prototype={
$1(d){return this.a.a+d},
$S:63}
B.bNN.prototype={
$2(d,e){return this.a?d:e},
$S:89}
B.bNO.prototype={
$2(d,e){return this.a?e:d},
$S:89}
B.bBo.prototype={
$0(){var w=this.a
w.x=!1
if(!w.y)w.au()},
$S:0}
B.cC3.prototype={
$0(){return this.a.biP(this.b)},
$S:0}
B.cBZ.prototype={
$1(d){var w=this.a
if(w.ax||this.b!==w.f)return
w.fx=d
w.cy=!1
w.au()},
$S:38}
B.cC0.prototype={
$1(d){return this.b_u(d)},
b_u(b1){var w=0,v=A.m(x.P),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
var $async$$1=A.i(function(b2,b3){if(b2===1){s.push(b3)
w=t}for(;;)switch(w){case 0:a9=q.b
b0=q.a
if(a9!==b0.f){w=1
break}k=!q.c
j=new A.z7()
$.Al()
j.ha(0)
b0.cy=!0
i=b1.Q
i===$&&A.e()
h=b0.cx=i.length
if(b0.w.length!==h){b0.r=new B.xi(h,null,Q.rE,A.N(b0).i("xi<zR.T>"))
b0.w=A.db(h,!1,!1,x.y)
b0.dy=!1
b0.Q=0
b0.id.a9(0)
b0.ch=b0.ay=null}if(h===0){b0.cy=!1
b0.au()
w=1
break}g=b0.aI4(b1.Q),i=b0.id,f=A.N(b0).i("o<zR.T>"),e=q.d,d=e.e,a0=x.H,a1=e.a,a2=b0.b.a,e=e.c
case 3:if(!(g!=null)){w=5
break}g.gc5()
b0.as=g.gc5()
if(a9!==b0.f){w=1
break}if(g.gj7())i.E(0,g.gc5())
p=null
w=6
return A.b(b0.aah(g.gc5()),$async$$1)
case 6:a3=b3
p=a3
if(a9!==b0.f){w=1
break}if(p==null)b0.dy=!0
i.E(0,g.gc5())
o=A.a([],f)
n=!1
w=p!=null?7:8
break
case 7:a4=B.eTv(p,a1,!0)
a4=new A.vC(a4)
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
break}J.bf(o,m)
w=D.m.a2(J.aq(o),128)===0?15:16
break
case 15:w=17
return A.b(A.fO(D.Z,null,a0),$async$$1)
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
return A.b(a4.V(0),$async$$1)
case 18:w=r.pop()
break
case 11:case 8:if(a9!==b0.f){w=1
break}a6=g.gc5()-1
if(J.aq(o)!==0){a7=b0.r.aHz(a6).a
a8=b0.ay
if(a8!=null&&a8>=a7)b0.ay=a8+J.aq(o)
a4=b0.r
a5=a4.a
b0.r=new B.xi(a5,a4.aiX(a4.b,0,a5,a6,o),Q.rE,a4.$ti)}else a7=0
if(!n){a4=b0.w
a4.$flags&2&&A.bq(a4)
a4[a6]=!0;++b0.Q}a4=!n&&b0.Q<h
b0.cy=a4
a5=!0
if(b0.Q!==1)if(a4){a4=g.gc5()
a5=b0.x
a4=a4===(a5==null?null:a5.d)||j.gEG()>=a2}else a4=a5
else a4=a5
if(a4){b0.au()
a4=j.b
j.a=a4==null?$.ad4.$0():a4}if(a9!==b0.f){w=1
break}if(J.aq(o)!==0&&k){if(e){b0.ay=a7
b0.ch=null
b0.xH(a7)}k=!1}if(n){w=1
break}case 4:g=b0.aI4(b1.Q)
w=3
break
case 5:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$1,v)},
$S:z+63}
B.cC_.prototype={
$1(d){var w,v,u,t
if(!(d instanceof B.wK)||this.a.x==null)return
w=this.a
v=w.cx
if(v!=null){u=d.a.Q
u===$&&A.e()
t=u.length!==v}else t=!1
if(!t){v=d.b
u=w.id
u=new A.bz(v,A.N(v).i("bz<1>")).aN(0,u.gdZ(u))
v=u}else v=!0
if(v)w.aL4()},
$S:z+7}
B.cC2.prototype={
$1(d){return this.b_v(d)},
b_v(d){var w=0,v=A.m(x.Q),u,t=this,s,r,q,p,o,n
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:o=t.b
n=t.a
if(o!==n.f){u=null
w=1
break}s=d.Q
s===$&&A.e()
r=t.c
q=s[r-1]
w=q.gj7()?3:5
break
case 3:f=q
w=4
break
case 5:w=6
return A.b(B.aF4(q,t.d),$async$$1)
case 6:case 4:p=f
if(p==null||o!==n.f){u=null
w=1
break}if(n.x!=null)n.id.E(0,r)
u=B.eis(d).eA(0,p)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$1,v)},
$S:z+65}
B.cC1.prototype={
$0(){return D.c.I(this.a.k2,this.b)},
$S:0}
B.cEb.prototype={
$1(d){var w=this.a
w.c=!1
w.f4(0)},
$S:4}
B.bC0.prototype={
$0(){var w=this.a.a
w=w==null?null:B.eQK(w)
return w==null?C.So:w},
$S:z+66}
B.cBK.prototype={
$1(d){return d.b.gaqr()},
$S:z+67}
B.cBL.prototype={
$1(d){return d.a},
$S:z+68}
B.cBM.prototype={
$1(d){return d.b.gaqr()},
$S:z+69}
B.cBN.prototype={
$1(d){return d.a},
$S:z+70}
B.cBI.prototype={
$0(){return A.a([],x.nN)},
$S:z+71}
B.cBO.prototype={
$1(d){return d>this.a},
$S:34}
B.cBU.prototype={
$2(d,e){return d==null||!e.gj7()||d.d===A.n(e.gdj(e))+"x"+A.n(e.gbf(e))+"/"+e.gml().a},
$S:z+72}
B.cBT.prototype={
$1(d){var w,v,u=this.b.Q
u===$&&A.e()
if(d>u.length)return!0
w=u[d-1]
u=this.c
v=this.a
return!u.$2(v.c.h(0,d),w)||!u.$2(v.e.h(0,d),w)},
$S:34}
B.cBJ.prototype={
$1(d){return d.d===this.a},
$S:z+73}
B.cBP.prototype={
$2(d,e){var w=this.a
return J.qN(w.$1(e),w.$1(d))},
$S:43}
B.cBS.prototype={
$1(d){var w=D.m.aa(d.c*d.d*4)
return w},
$S:1234}
B.cBQ.prototype={
$2(d,e){return d+this.a.$1(e.a)},
$S:z+74}
B.cBR.prototype={
$2(d,e){return d+this.a.$1(e.a)},
$S:z+75}
B.cCl.prototype={
$1(d){this.a.a.toString
return null},
$S:533}
B.cCo.prototype={
$1(d){var w=d.gjd()
return B.en0(this.a,new A.q(-w.a,-w.b),!0)},
$S:551}
B.cCj.prototype={
$1(d){var w=this.a
w.a.toString
B.eQx(w,d)
w.eS=w.eG!=null&&d.c>0
w.aml()
w.a.toString
return null},
$S:1236}
B.cCk.prototype={
$1(d){var w,v,u,t=this.a
t.akt()
if(!t.eS){w=t.gel().a.a[0]
v=t.at
v===$&&A.e()
v=!(w<v.a*0.999)
w=v}else w=!1
if(w)t.eG=null
if(t.as!=null){w=t.gel()
v=w.a
u=t.as
u.toString
t.eF=B.BQ(v,u,0)
t.dg=w.a.a[0]
B.eQy(t)}w=t.aEp()
if((w==null?null:w.gd6())!==!0)t.a3N()
t.a.toString
return null},
$S:532}
B.cCm.prototype={
$3(d,e,f){return B.eQu(this.a,d,e,f)},
$S:z+115}
B.cCd.prototype={
$1(d){return d.dG(0,-this.a.a.f.x2,0,1)},
$S:206}
B.cCe.prototype={
$1(d){return d.dG(0,this.a.a.f.x2,0,1)},
$S:206}
B.cCf.prototype={
$1(d){return d.dG(this.a.a.f.x2,0,0,1)},
$S:206}
B.cCg.prototype={
$1(d){return d.dG(-this.a.a.f.x2,0,0,1)},
$S:206}
B.cCi.prototype={
$1(d){var w,v=$.hs.dg$
v===$&&A.e()
v=v.a
w=A.N(v).i("bs<2>")
if(new A.bs(v,w).k(0,D.kX)||new A.bs(v,w).k(0,D.lE))this.a.a.toString
return!1},
$S:551}
B.cCp.prototype={
$1(d){return B.eQw(this.a,d)},
$S:1238}
B.cCn.prototype={
$1(d){return B.eQv(this.a,d)},
$S:1239}
B.cC9.prototype={
$0(){var w,v,u=this.b
if(u.r!==0)return
u=u.gel()
w=this.a.a
v=w.b
w=w.a
u.cm(0,v.a8(0,w.gB(w)))},
$S:0}
B.cC7.prototype={
$1(d){var w,v,u,t=this,s=t.b,r=new B.cC8(d,s),q=t.c,p=q.a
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
s===$&&A.e()
s.aR(0)
return}q.b=B.zS(s,w,t.r,!0)
s=s.gel()
q=t.a.a
p=q.b
q=q.a
s.cm(0,p.a8(0,q.gB(q)))},
$S:z+77}
B.cC8.prototype={
$2(d,e){var w,v,u
if(e==null||e<1||e>this.a.a.length)return d
v=e-1
u=this.b.x.a[v]
v=this.a.a[v]
w=new A.q(u.a,u.b).an(0,new A.q(v.a,v.b))
v=new A.d8(new Float64Array(16))
v.bY(d)
v.dG(-w.a,-w.b,0,1)
return v},
$S:1240}
B.cCa.prototype={
$0(){var w,v=this.b,u=this.a,t=u.b
t=B.e7w(v,B.eQp(v,u.a,t,this.c),u.b)
t.toString
w=v.as
w.toString
return v.afK(t,u.a,w)},
$S:1241}
B.c5U.prototype={
$0(){var w=this.a.a
if(w.c!=null)w.a.toString},
$S:0}
B.cCS.prototype={
$2(d,e){return B.eQM(this.a,d,e)},
$S:276}
B.cCR.prototype={
$0(){var w,v=this.a,u=v.gkM().a,t=!0
if(!v.k4)if(!v.id.a){if(!v.k1.a){w=v.k3
w===$&&A.e()
w=u!==w}else w=t
t=w}v.k3=u
v.k4=!1
v.id.a=!1
v.k1.a=!1
if(t){w=v.c!=null
if(w)v.a.toString}else w=!1
if(w)B.kb(v,!1)
return null},
$S:0}
B.cCy.prototype={
$1(d){return d+1},
$S:63}
B.cCz.prototype={
$2(d,e){var w=this.a.x.a[e-1].h5(this.b)
return d+Math.max(0,w.c-w.a)*Math.max(0,w.d-w.b)},
$S:1243}
B.cCA.prototype={
$1(d){return d+1},
$S:63}
B.cCI.prototype={
$1(d){var w=d.gbq().an(0,this.a.gbq()),v=this.b.mN
return w.a*v.a+w.b*v.b>0},
$S:236}
B.cCJ.prototype={
$1(d){var w=d.h5(this.a)
return Math.max(0,w.c-w.a)*Math.max(0,w.d-w.b)},
$S:549}
B.cCx.prototype={
$2(d,e){var w,v,u,t=this.a,s=d.iy(t)
if(s!==e.iy(t))return s?-1:1
if(s){w=this.b
v=J.qN(w.$1(e),w.$1(d))
if(v!==0)return v}w=this.c
u=w.$1(d)
if(u!==w.$1(e))return u?-1:1
return D.k.ad(B.en5(d,t),B.en5(e,t))},
$S:1244}
B.cCB.prototype={
$2(d,e){var w=this.b.x.a
return this.a.$2(w[e.a-1],w[d.a-1])},
$S:z+78}
B.cCC.prototype={
$1(d){return!this.a.k(0,d)},
$S:34}
B.cCD.prototype={
$4(d,e,f,g){var w=this.a.a.f.at
if(e.gdj(e)>w||e.gbf(e)>w)return Math.min(w/e.gdj(e),w/e.gbf(e))
return g},
$S:z+11}
B.cCE.prototype={
$0(){if(this.a.b.k(0,this.b))B.kb(this.c,!1)},
$S:0}
B.cCF.prototype={
$2(d,e){return this.a.$2(d.b,e.b)},
$S:z+79}
B.cCG.prototype={
$1(d){return this.a.b.k(0,d.a.gc5())},
$S:z+80}
B.cCH.prototype={
$1(d){var w=this.a.x.a
return w[d-1].gbq().an(0,w[this.b.gc5()-1].gbq()).gpU()},
$S:141}
B.cCw.prototype={
$0(){var w=this,v=w.a,u=!1
if(v.c!=null)if(w.b==v.w)if(!w.c){v.a.toString
v=w.d===v.db}else v=!0
else v=u
else v=u
return v},
$S:48}
B.cCu.prototype={
$0(){var w=0,v=A.m(x.Q),u,t=this,s,r,q,p,o,n,m,l,k
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:k=t.a
if(k.$0()){s=t.c.Q
s===$&&A.e()
s=t.b>s.length}else s=!0
if(s){u=null
w=1
break}s=t.d
r=t.b
q=s.fZ(0,r)
if(q!=null){k=t.e
if(k!=null)k.$0()
u=q
w=1
break}p=t.c
o=p.Q
o===$&&A.e()
n=r-1
m=o[n]
if(!m.gj7()){u=null
w=1
break}w=3
return A.b(s.eA(0,m),$async$$0)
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
case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:z+81}
B.cCv.prototype={
$0(){var w=this.a.rx,v=this.b,u=w.h(0,v),t=this.c.bp()
if(u==null?t==null:u===t)w.I(0,v)},
$S:12}
B.cCO.prototype={
$1(d){return B.eQL(this.a,d)},
$S:553}
B.cCP.prototype={
$1$relayout(d){return B.kb(this.a,!1)},
$0(){return this.$1$relayout(!1)},
$S:1246}
B.cCN.prototype={
$0(){var w,v,u,t=this
t.a.k4=!0
if(t.b){w=t.c.e
v=t.d
u=t.e
if(w.h(0,v)===u)w.I(0,v)
w=u}else{w=t.c.c
v=t.d
u=t.e
if(w.h(0,v)===u)w.I(0,v)
w=u}w.m()},
$S:0}
B.cCK.prototype={
$0(){var w=this
return B.aVa(w.a,w.b,w.c,w.d,w.e,w.f)},
$S:0}
B.cCq.prototype={
$0(){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
var $async$$0=A.i(function(b2,b3){if(b2===1){s.push(b3)
w=t}for(;;)switch(w){case 0:b0=q.b
if(b0.c!=null){b0.a.toString
f=q.c.a}else f=!0
if(f){if(q.d!=null){b0.pZ===$&&A.e()
q.e.gc5()}w=1
break}f=q.f
e=f.c
d=q.e
p=e.h(0,d.gc5())
if(p!=null&&!p.e&&p.b===q.a.c){w=1
break}a0=q.a
o=D.k.aa(Math.max(1,D.k.aa(a0.a))*Math.max(1,D.k.aa(a0.b))*12)
a1=q.r
a2=a1===C.Ht
if(a2){a3=b0.gkM().ace(!0)
a4=p
if(a4==null)a4=null
else{a4=a4.c
a4=a4==null?null:a4.e}n=a3+(a4==null?0:a4)
m=o<=n?1:Math.sqrt(n/(a0.a*a0.b*12))
if(m<1)a3=m<0.5||b0.gkM().e>0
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
o=D.k.aa(Math.max(1,D.k.aa(a5))*Math.max(1,D.k.aa(a6))*12)}if(o>b0.gkM().ace(!0)){a3=p
if(a3!=null){a3=a3.c
if(a3!=null)a3.cho(!1)}}}a3=b0.gkM()
a4=o
l=a3.aZp(a4,f.b.k(0,d.gc5())&&b0.gkM().e<=b0.gkM().f,a2)
if(l==null){f.a=!0
w=1
break}k=null
t=4
a2=a0.a
a3=a0.b
a4=b0.gaki()
b0.a.toString
a7=q.c
w=7
return A.b(B.Zj(d,C.vV,a4,a7,null,512,a3,a2,null,a1,null,0,0),$async$$0)
case 7:k=b3
a1=!0
if(k!=null)if(b0.c!=null){b0.a.toString
a1=a7.a}if(a1){e=!1
if(k==null)if(b0.c!=null){b0.a.toString
e=!a7.a}if(e)B.e7A(b0,f.x,d.gc5(),q.w,x.i)
e=q.d
if(e!=null){if(k==null)a8="pdfium returned no image"
else a8=b0.c==null?"viewer gone":"cancelled mid-render"
j=a8
b0.pZ===$&&A.e()
d.gc5()
A.n(j)
e.gA0()}r=[1]
w=5
break}i=new B.qE(k,a0.c,A.n(d.gdj(d))+"x"+A.n(d.gbf(d))+"/"+d.gml().a)
k=null
if(b0.c!=null){b0.a.toString
a1=a7.a}else a1=!0
if(a1){i.m()
r=[1]
w=5
break}if(!B.en8(b0,f,d.gc5(),i,l,!1)){r=[1]
w=5
break}a1=e.h(0,d.gc5())
if(a1!=null)a1.m()
e.n(0,d.gc5(),i)
e=f.x.I(0,d.gc5())
if(e!=null)e.m()
if(f===b0.id)b0.aB9()
e=q.d
if(e!=null){h=0-q.x
b0.pZ===$&&A.e()
d.gc5()
D.k.a6(a0.a)
D.k.a6(a0.b)
e.gA0()
if(h>0)D.k.aZ(h/1024,0)}B.kb(b0,!1)
r.push(6)
w=5
break
case 4:t=3
b1=s.pop()
g=A.a3(b1)
if(b0.c!=null){b0.a.toString
e=!q.c.a}else e=!1
if(e)B.e7A(b0,f.x,d.gc5(),q.w,x.i)
f=q.d
if(f!=null){b0.pZ===$&&A.e()
d.gc5()
f.gA0()
A.n(g)}r=[1]
w=5
break
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
b0=k
if(b0!=null)b0.m()
l.m()
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$0,v)},
$S:3}
B.cCM.prototype={
$1(d){var w,v,u=this,t=!1
if(d.f*d.r<=u.b){w=u.d
v=u.a.a
if(d.a.u(0,u.c))if(d.c===v){t=d.b
t=t.a<=w.a&&t.b<=w.b&&t.c>=w.c&&t.d>=w.d}}return t},
$S:z+82}
B.cCL.prototype={
$0(){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i
var $async$$0=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:n=q.a
m=n.w
l=q.b
k=m.h(0,l.gc5())
j=q.c
i=j.bp()
if(k==null?i!=null:k!==i){w=1
break}t=3
k=q.d
if(!B.a3a(k,n)||q.e.a){r=[1]
w=4
break}w=6
return A.b(B.cCr(k,n,l,q.f,q.e),$async$$0)
case 6:p=e
if(p!=null){i=m.h(0,l.gc5())
o=j.bp()
o=i==null?o==null:i===o
i=o}else i=!1
if(i){i=n.e
o=i.I(0,l.gc5())
if(o!=null)o.m()
i.n(0,l.gc5(),p)
i=n.y.I(0,l.gc5())
if(i!=null)i.m()
if(n===k.id)k.aB9()
B.kb(k,!1)}else{k=p
if(k!=null)k.m()}r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
k=m.h(0,l.gc5())
j=j.bp()
if(k==null?j==null:k===j){m.I(0,l.gc5())
m=q.d
if(m.c!=null&&n===m.id){n=m.d
if(n!=null)n.gDU().f4(0)}}w=r.pop()
break
case 5:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$0,v)},
$S:3}
B.cCs.prototype={
$0(){var w,v=this,u=v.a,t=!1
if(B.a3a(u,v.b))if(!v.c.a){t=v.d
w=t.gc5()
u=u.x.a
u=w<=u.length&&u[t.gc5()-1].u(0,v.e.a)}else u=t
else u=t
return u},
$S:48}
B.cCt.prototype={
$0(){var w,v=this,u=v.a
if(u.c!=null){u.a.toString
w=!v.b.a}else w=!1
if(w)B.e7A(u,v.c.y,v.d.gc5(),v.e,x.ay)},
$S:0}
B.cCT.prototype={
$0(){var w=this.a,v=w.c!=null
if(v)w.a.toString
if(v)B.kb(w,!1)
return null},
$S:0}
B.cE6.prototype={
$1(d){return B.eR_(this.a,d)},
$S:56}
B.cE7.prototype={
$1(d){var w=this.a
B.enf(w,B.MR(w,d.a))
w.b3=w.bo
return null},
$S:30}
B.cE5.prototype={
$1(d){var w=this.a
B.enf(w,B.MR(w,d.a))
w.aw=C.l8
w.aG=!1
B.kb(w,!1)
return null},
$S:37}
B.cDD.prototype={
$0(){return B.MS(this.a,!0)},
$S:0}
B.cDW.prototype={
$3(d,e,f){var w,v
if(d==null)return null
w=this.a
w.a.toString
v=B.eR2(w)
w.gWj()
return v.$2(this.b,new B.acB(!0,d,e,w))},
$S:z+83}
B.cDV.prototype={
$0(){var w=this.b,v=this.a.$3(w.aX8(this.c,w.bl),null,w.b8)
w=A.a([],x.p)
if(v!=null)w.push(v)
return w},
$S:1247}
B.cDX.prototype={
$1(d){var w=d instanceof A.dz||d instanceof A.bK
return w},
$S:1248}
B.cDY.prototype={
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
return new A.q(w,v<f?f:v)},
$2(d,e){return this.$3$margin(d,e,8)},
$S:1249}
B.cDE.prototype={
$8$margin$marginOnBottom$marginOnTop(d,e,f,g,h,i,j,k){var w,v,u,t,s,r,q,p,o,n=this
if(d==null||g==null)return null
w=A.el()
v=A.el()
u=e.gbq()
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
if(w.bp()<i)w.b=i
else{o=n.a.a
if(w.bp()+t+i>o)w.b=o-t-i}t=d.b
o=k==null?i:k
v.b=s-t-o
if(v.bp()<i)v.b=r+(j==null?i:j)
break
case 2:if(g.c===C.vW){w.b=p+i
t=w.bp()
o=d.a
if(t+o+i>n.a.a)w.b=q-o-i}else{w.b=q-d.a-i
if(w.bp()<i)w.b=p+i}t=d.b
v.b=u.b-t/2
if(v.bp()<i)v.b=i
else{o=n.a.b
if(v.bp()+t+i>o)v.b=o-t-i}break}return n.b.$3$margin(new A.q(w.bp(),v.bp()),d,i)},
$5(d,e,f,g,h){return this.$8$margin$marginOnBottom$marginOnTop(d,e,f,g,h,8,null,null)},
$S:z+84}
B.cDF.prototype={
$1(d){var w=this.a
w.mc=d.act(this.b)
B.kb(w,!1)},
$S:z+3}
B.cDG.prototype={
$1(d){var w=this.a
w.A8=d.act(this.b)
B.kb(w,!1)},
$S:z+3}
B.cDQ.prototype={
$1(d){var w=this.a
w.hP=C.hN
B.kb(w,!1)
return null},
$S:68}
B.cDR.prototype={
$1(d){var w=this.a
w.hP=C.l8
B.kb(w,!1)
return null},
$S:55}
B.cDS.prototype={
$1(d){var w=this.a
w.hP=C.hN
B.kb(w,!1)
return null},
$S:193}
B.cDO.prototype={
$1(d){return B.enc(this.a,C.hN,d)},
$S:56}
B.cDP.prototype={
$1(d){return B.end(this.a,C.hN,d)},
$S:30}
B.cDN.prototype={
$1(d){return B.enb(this.a,C.hN,d)},
$S:37}
B.cDH.prototype={
$1(d){var w=this.a
w.hY=d.act(this.b)
B.kb(w,!1)},
$S:z+3}
B.cDK.prototype={
$1(d){var w=this.a
w.hP=C.i4
B.kb(w,!1)
return null},
$S:68}
B.cDL.prototype={
$1(d){var w=this.a
w.hP=C.l8
B.kb(w,!1)
return null},
$S:55}
B.cDM.prototype={
$1(d){var w=this.a
w.hP=C.i4
B.kb(w,!1)
return null},
$S:193}
B.cDI.prototype={
$1(d){return B.enc(this.a,C.i4,d)},
$S:56}
B.cDJ.prototype={
$1(d){return B.end(this.a,C.i4,d)},
$S:30}
B.cDU.prototype={
$1(d){return B.enb(this.a,C.i4,d)},
$S:37}
B.cDT.prototype={
$1(d){var w=this.a
w.jL=d.act(this.b)
B.kb(w,!1)},
$S:z+3}
B.cE9.prototype={
$3(d,e,f){var w=d.a,v=d.b===C.zQ?w.c-w.a:w.d-w.b
return v*this.a.gel().a.a[0]<72},
$S:z+86}
B.cDy.prototype={
$2(d,e){var w,v=this.a
if(v.a)d.EF(this.b,D.C,4,!0)
$.ar()
w=A.aC()
w.r=v.b.gB(0)
w.b=D.az
d.b0(this.b,w)},
$S:276}
B.cDz.prototype={
$1(d){var w=d.a,v=!1
if(w>=0)if(w<=30){w=d.b
w=w>=0&&w<=30}else w=v
else w=v
return w},
$S:553}
B.cE1.prototype={
$3(d,e,f){return B.eQW(this.a,d,e,f)},
$S:z+87}
B.cE4.prototype={
$3(d,e,f){return B.eQZ(this.a,d,e,f)},
$S:z+88}
B.cDB.prototype={
$2(d,e){var w=null
return A.ky(A.cB(w,w,w,new B.a27(new B.cDA(this.a,this.b,d),w,w),new A.ak(e.b,e.d)),D.a0,w)},
$S:1250}
B.cDA.prototype={
$2(d,e){var w=this.a,v=w.a,u=w.b,t=Math.max(e.a/(w.c-v),e.b/(w.d-u)),s=d.c
J.bC(s.save())
d.b1(0,t)
s.translate(-v,-u)
u=this.b
u.a.toString
B.en7(u,d,u.k1,null,!0,D.r8,262144,t*A.ad(this.c,null,x.w).w.b,w)
s.restore()},
$S:276}
B.cE2.prototype={
$7(d,e,f,g,h,i,j){var w=null,v=h.a,u=h.b,t=80/Math.min(v,u),s=A.r(30),r=A.a([new A.bt(2,D.am,BA.CA,D.G,8)],x.V)
return A.v(w,A.dO(A.r(30),new A.a9(v*t,u*t,g,w),D.a0,w),D.h,w,w,new A.t(w,w,w,s,r,w,D.l),w,w,w,w,w,w,w,w)},
$S:z+89}
B.cE0.prototype={
$2(d,e){return B.eQV(this.a,d,e)},
$S:z+90}
B.cDw.prototype={
$0(){return this.a.f.a7H()},
$S:0}
B.cDx.prototype={
$0(){return this.a.f.Gk()},
$S:0}
B.cE3.prototype={
$0(){var w=this.a
B.aVe(w)
B.MS(w,!0)
return null},
$S:0}
B.cE8.prototype={
$1(d){return B.eR1(this.a,d)},
$S:4}
B.cE_.prototype={
$2(d,e){var w=Math.min(48,e/2)
if(w<=0)return 0
if(d<w)return-600*D.k.K((w-d)/w,0,1)
if(d>e-w)return 600*D.k.K((d-e+w)/w,0,1)
return 0},
$S:89}
B.cDZ.prototype={
$1(d){var w=this.a,v=this.b.gel().a.a[0]
return d.dG(-w.a/v,-w.b/v,0,1)},
$S:206}
B.cEa.prototype={
$0(){var w=this.a
if(w.ax.c!=null)w.au()},
$S:12}
B.bBB.prototype={
$1(d){return this.a.a[d-1]},
$S:554}
B.bBC.prototype={
$2(d,e){return d.jG(e)},
$S:1252}
B.cD5.prototype={
$0(){},
$S:0}
B.cD6.prototype={
$0(){},
$S:0}
B.cD1.prototype={
$0(){var w=this.a
if(w.c!=null){w.a.toString
w=this.b===w.cx&&this.c==w.w}else w=!1
return w},
$S:48}
B.cCY.prototype={
$1(d){var w
if(d>=1){w=this.a.Q
w===$&&A.e()
w=d<=w.length}else w=!1
return w},
$S:34}
B.cCZ.prototype={
$1(d){var w=this.a.Q
w===$&&A.e()
return!w[d-1].gj7()},
$S:34}
B.cD_.prototype={
$3(d,e,f){if(this.a.$0()){A.HF().$1("PdfViewer: Loaded "+d+" of "+e+" pages in "+this.b.gA0()+" ms")
return!0}return!1},
$S:z+91}
B.cD0.prototype={
$1(d){return d.gj7()},
$S:z+4}
B.cD4.prototype={
$0(){var w=this.a,v=w.a.f.k4
return v==null?null:v.$1(w.w)},
$S:0}
B.cD7.prototype={
$1(d){return d>=this.a&&d<=this.b},
$S:34}
B.cD3.prototype={
$0(){var w=0,v=A.m(x.P),u,t=this,s,r,q
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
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
if(s!=null)s.$2(q.c,!1)}}case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:28}
B.cDs.prototype={
$1(d){var w=this.a
if(d)$.dOa.E(0,w)
else $.dOa.I(0,w)
return null},
$S:6}
B.cDt.prototype={
$2(d,e){var w=this.a
w.cY=d
return A.d9(new B.cDr(w))},
$S:1253}
B.cDr.prototype={
$2(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=this.a,a0=d.w.z
a0=a0==null?e:(a0.a&16)!==0
w=new A.ak(a2.b,a2.d)
d.a.toString
v=$.z1.gtF().a
v=v
d.bXb(w)
if(d.x==null)return D.ba
d.a.toString
u=d.gel()
t=d.a
t.toString
s=B.eQF(d)
r=d.at
r===$&&A.e()
t=t.f
q=B.eQA(d)
p=B.eQB(d)
o=B.eQC(d)
n=B.eQG(d)
m=B.eQz(d)
l=B.eQE(d)
if(A.cr()!==D.e9)if(A.cr()!==D.fF)A.cr()
k=d.aNm(2,e)
j=d.aNn(2,e)
d.gWj()
i=B.aVf(d)?e:B.eR7(d)
h=B.aVf(d)?e:B.eR8(d)
g=B.aVf(d)?e:B.eR6(d)
f=A.dZ([D.h_,D.h0],x.hm)
d.a.toString
f.E(0,D.jO)
i=A.kD(A.ca(e,A.cB(e,e,e,new B.a27(B.eQS(d),B.eQQ(d),e),d.x.b),D.qR,!1,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,g,i,h,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,f,!1,D.at),D.Iy,D.ii,e,e,e,e,!0)
j=A.a([new A.ew(v,new B.aaA(t.f,C.b9B,e,s,A.ca(D.bs,A.ca(D.ij,i,D.E,!1,e,e,e,e,e,e,e,e,e,e,e,e,new B.cDj(d),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,BC.au9,!1,D.at),D.E,!1,e,e,new B.cDk(d),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new B.cDl(d),e,e,e,new B.cDm(d),e,e,e,e,e,e,e,e,!1,D.at),!1,!0,!0,1,r.b,r.a,e,t.k1,q,p,o,u,n,m,l,e,e,!0,!1,new A.ep(k.a-1,j.a-1),d.fy),e)],x.p)
if(d.ch&&v)D.c.v(j,d.bjZ(a1))
if(d.ch)d.gHo().a.a.toString
if(d.ch)D.c.v(j,d.bjY(a1))
if(d.ch)d.gHo().a.a.toString
u=d.ch
if(u)d.a.toString
if(u)D.c.v(j,B.eR0(d,a1,w,a0!==!1))
return A.q6(D.ii,new B.aV4(d.by,new A.aK(D.Q,e,D.Y,D.t,j,e),e),e,e,new B.cDn(d),new B.cDo(d),new B.cDp(d),e,e,new B.cDq(d))},
$S:310}
B.cDn.prototype={
$1(d){return this.a.a3M(d,d.gem(),d.gdL(d))},
$S:66}
B.cDp.prototype={
$1(d){return this.a.a3M(d,d.gem(),d.gdL(d))},
$S:224}
B.cDq.prototype={
$1(d){return this.a.a3M(d,d.gem(),d.gdL(d))},
$S:117}
B.cDo.prototype={
$1(d){return this.a.a3M(d,d.gem(),d.gdL(d))},
$S:193}
B.cDm.prototype={
$1(d){return this.a.a29(d.a,C.dwj)},
$S:60}
B.cDk.prototype={
$1(d){return this.a.a29(d.a,C.dwk)},
$S:50}
B.cDl.prototype={
$1(d){return this.a.a29(d.a,C.dwm)},
$S:60}
B.cDj.prototype={
$1(d){return this.a.a29(d.a,C.dwl)},
$S:239}
B.cDb.prototype={
$0(){if(this.b){var w=this.a
if(w.d!=null)w.a.toString}},
$S:0}
B.cDc.prototype={
$0(){var w,v,u,t=this.a
t.ax=t.R=t.bPn()
t.akT()
w=t.bc
w.toString
v=t.at
v===$&&A.e()
t.go=w.atG(v)
v=t.bm
if(v!=null){t.as.toString
w=t.at
t.ax.toString
t.x.toString
t.w.toString
u=v.a
u.toString
v=D.k.K(w.c,w.a,v.b)
u=u.a
u.toString
B.cCh(u,D.G,v,D.Z)}t.ZR(this.b,Math.max(t.at.a,t.gel().a.a[0]))
w=t.ax
w.toString
if(w<=t.x.a.length)B.H7(t,null,D.Z,w)},
$S:0}
B.cDd.prototype={
$0(){var w=this.a,v=!0
if(w.c!=null)if(this.b===w.cy){v=w.d
v=(v==null?null:v.gmT())!==!0}if(v)return
w.a.toString
this.c.$0()},
$S:12}
B.cDe.prototype={
$0(){var w=this,v=w.a,u=v.bm
if(u!=null)u.aXh(w.e,v.gel().a.a[0],!0,!1,w.c,w.b,w.d)
if(v.cN==null)v.aA9(w.e)},
$S:0}
B.cDf.prototype={
$0(){var w=this,v=w.a,u=!0
if(v.c!=null)if(w.b===v.cy){u=v.d
u=(u==null?null:u.gmT())!==!0}if(u)return
u=v.bm
if(u!=null)u.aXh(w.f,v.gel().a.a[0],w.r,w.w,w.d,w.c,w.e)
v.aA9(w.f)
u=!0
if(v.c!=null)if(w.b===v.cy){v=v.d
v=(v==null?null:v.gmT())!==!0}else v=u
else v=u
if(v)return
if(w.w)w.x.$0()},
$S:12}
B.cDa.prototype={
$0(){var w=this.a
w.bR=!1
if(w.d2)B.en1(w)
B.kb(w,!1)},
$S:0}
B.cD9.prototype={
$0(){var w=this.a,v=w.a.f.R8
return v==null?null:v.$1(w.ax)},
$S:0}
B.cCV.prototype={
$1(d){return d.b>=1},
$S:1255}
B.cCW.prototype={
$1(d){return d.a},
$S:1256}
B.cCX.prototype={
$2(d,e){return d.b>e.b?d:e},
$S:1257}
B.cD8.prototype={
$0(){var w=this.a
if(w.c==null)return
w.a.toString},
$S:0}
B.cD2.prototype={
$0(){return B.kb(this.a,!1)},
$S:0}
B.cDg.prototype={
$1(d){var w=this,v=w.b,u=w.c.Q
u===$&&A.e()
if(v.a.a<=u.length){u=d.b
v=new A.bz(u,A.N(u).i("bz<1>")).aN(0,new B.cDh(w.d,v))}else v=!0
if(v)w.a.a=!0},
$S:z+92}
B.cDh.prototype={
$1(d){return d>=this.a.a.a&&d<=this.b.a.a},
$S:34}
B.cDi.prototype={
$0(){var w=this,v=w.b,u=!1
if(v.c!=null)if(w.c===v.cy)if(!w.a.a){v=w.e.Q
v===$&&A.e()
v=w.d.a.a<=v.length}else v=u
else v=u
else v=u
return v},
$S:48}
B.cDu.prototype={
$1(d){return this.a.push(D.b.a_(d.a.b,d.b,d.c))},
$S:z+93}
B.cDv.prototype={
$1(d){var w=this.a
return d.d.aSi(w.a,w.b,0)},
$S:z+94}
B.bBe.prototype={
$1(d){return 1-d},
$S:5}
B.bBf.prototype={
$1(d){return D.m.K(D.k.a6((this.a+(2*d-this.b)*this.c)/2),0,255)},
$S:63}
B.bBg.prototype={
$1(d){return d.c===this.a},
$S:z+95}
B.bBh.prototype={
$0(){return C.ao9},
$S:z+96}
B.bBs.prototype={
$1(d){return d instanceof B.wK&&d.b.W(0,this.a.gc5())},
$S:z+97}
B.bBr.prototype={
$1(d){var w=x.gk.a(d).b.h(0,this.a.gc5())
w.toString
return w},
$S:z+98}
B.bBw.prototype={
$1(d){var w=this.a
if((w.a.a&30)===0)w.cV(0,d)},
$S:z+99}
B.bBx.prototype={
$2(d,e){var w=this.a
if((w.a.a&30)===0)w.j2(d,e)},
$S:32}
B.bBt.prototype={
$1(d){if(d.glF(d).gj7())this.a.$1(d.glF(d))},
$S:z+100}
B.bBu.prototype={
$0(){return this.a.$1(null)},
$S:0}
B.bBv.prototype={
$1(d){return this.a.$1(null)},
$S:173}
B.bBG.prototype={
$1(d){return!(d instanceof B.JY)},
$S:z+4}
B.bBM.prototype={
$0(){return B.e5S(this.a,!1)},
$S:z+102}
B.bBN.prototype={
$1(d){var w=this,v=w.a,u=v.d,t=w.b,s=u.h(0,t.gc5()),r=w.c.bp()
if(s==null?r==null:s===r){u.I(0,t.gc5())
if(t.gj7()&&w.d.u(0,new A.W(!1,!1))){v.c.n(0,t.gc5(),d)
if(!v.e.W(0,t.gc5()))v.f.E(0,t.gc5())
v.r=v.r+B.eir(d)
v.q(0)}}return d},
$S:z+103}
B.bBO.prototype={
$2(d,e){var w=this.a.d,v=this.b,u=w.h(0,v.gc5()),t=this.c.bp()
if(u==null?t==null:u===t)w.I(0,v.gc5())
A.ml(d,e)},
$S:207}
B.bBJ.prototype={
$1(d){return!this.a.e.W(0,d)},
$S:34}
B.bBK.prototype={
$2(d,e){return!this.a.e.W(0,d)},
$S:z+104}
B.bBL.prototype={
$2(d,e){return d+96+J.aq(e.e)*8},
$S:z+105}
B.bBI.prototype={
$1(d){var w,v,u,t,s,r
if(d instanceof B.wK){w=d.a.Q
w===$&&A.e()
v=w.length
w=this.a
if(v<w.a)for(u=this.b,t=u.c,t=A.cw(new A.bz(t,A.N(t).i("bz<1>")),x.S),s=u.d,t.v(0,new A.bz(s,A.N(s).i("bz<1>"))),t=A.cd(t,t.r,A.N(t).c),s=t.$ti.c;t.t();){r=t.d
if(r==null)r=s.a(r)
if(r>v)u.Fe(r)}w.a=v
for(w=d.b,w=new A.iG(w,w.r,w.e),u=this.b;w.t();)u.Fe(w.d)}},
$S:z+7}
B.bBP.prototype={
$2(d,e){return d.b-e.b},
$S:z+106}
B.bBX.prototype={
$1(d){var w=d.a,v=w[0]
if(Math.abs(v)>Math.abs(w[1]))return v>0?C.mP:C.Hu
else return C.zQ},
$S:z+107}
B.bBU.prototype={
$2(d,e){var w
if(d===e||d+1===e)return C.Hv
w=this.b
return this.a.$1(w[d].gbq().aTr(w[e-1].gbq()))},
$S:z+108}
B.bBR.prototype={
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
g.d.push(new B.jo(m,u,Math.min(l,m+(u-n)*o),n))
break
case 1:u=a0.b
n=a0.d
m=s.c
l=t.a
l=m<l?l:m
g.d.push(new B.jo(Math.max(m,l-(u-n)*o),u,l,n))
break
case 2:u=a0.c
n=a0.a
k=t.d
j=s.b
j=k>j?j:k
g.d.push(new B.jo(n,k,u,Math.max(j,k-(u-n)*o)))
break}w.qj(0," ")}}else if(a1){if(d>0){switch(f.a){case 0:case 3:u=a0.c
g.d.push(new B.jo(u,a0.b,u,a0.d))
break
case 1:u=a0.a
g.d.push(new B.jo(u,a0.b,u,a0.d))
break
case 2:u=a0.d
g.d.push(new B.jo(a0.a,u,a0.c,u))
break}w.qj(0,"\n")}}else{switch(f.a){case 0:case 1:case 3:for(u=g.b,n=g.d,i=a0.b,h=a0.d,q=d;q<e;++q){p=u[q]
n.push(new B.jo(p.a,i,p.c,h))}break
case 2:for(u=g.b,n=g.d,i=a0.a,h=a0.c,q=d;q<e;++q){p=u[q]
n.push(new B.jo(i,p.b,h,p.d))}break}w.qj(0,D.b.a_(g.e,d,e))}w=w.a.length
if(w>v)g.f.push(new A.aX0(f,w-v))}},
$4(d,e,f,g){return this.$6$isNewLine$isSpace(d,e,f,g,!1,!1)},
$5$isNewLine(d,e,f,g,h){return this.$6$isNewLine$isSpace(d,e,f,g,h,!1)},
$5$isSpace(d,e,f,g,h){return this.$6$isNewLine$isSpace(d,e,f,g,!1,h)},
$S:z+109}
B.bBS.prototype={
$4(d,e,f,g){var w,v,u,t,s,r,q,p,o=this.a,n=o.length,m=$.ewQ().hd(0,D.b.a_(this.b,d,e))
for(w=new A.nT(m.a,m.b,m.c),v=this.c,u=x.F,t=d;w.t();){s=w.d
r=(s==null?u.a(s):s).b
q=r.index
p=d+q
v.$4(t,p,f,g)
t=d+(q+r[0].length)
v.$5$isSpace(p,t,f,g,!0)}v.$4(t,e,f,g)
return o.length-n},
$S:z+110}
B.bBT.prototype={
$2(d,e){var w,v=d+1,u=this.a
if(v>=u.length)return e
w=u[v]
if(w.a>=w.c||w.b<=w.d)return e
return u[d].gbq().aTr(w.gbq())},
$S:1258}
B.bBW.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o=A.a([],x.o3),n=e-1,m=this.a,l=new A.rJ(new Float64Array(2))
l.auU(1,0)
w=m.$2(d,l)
for(v=d+1,l=this.b,u=d;v<n;){t=m.$2(v,w)
if(w.c_i(t)>1.5){s=v+1
o.push(new A.ani(l.$1(w),s,u))
v+=2
if(v===e){u=s
break}w=m.$2(s,t)
u=s
continue}r=new Float64Array(2)
q=new A.rJ(r)
p=w.a
r[1]=p[1]
r[0]=p[0]
q.E(0,t);++v
w=q}if(u<e)o.push(new A.ani(l.$1(w),e,u))
return o},
$S:z+111}
B.bBV.prototype={
$3$newLineEnd(d,e,f){var w,v,u,t,s,r,q,p,o=this,n=o.a.$2(d,e),m=o.b.$2(d,e),l=m.slice(0),k=A.a(l,A.a2(m))
if(k.length>=2)for(m=o.c,l=o.d,w=f!=null,v=o.e,u=0;u<k.length;){t=k[u]
s=t.c
r=t.b
q=B.Zo(m,r,s)
p=t.a
l.$4(s,r,p,q);++u
if(u===k.length&&w)v.$5$isNewLine(r,f,p,q,!0)}else{q=B.Zo(o.c,e,d)
o.d.$4(d,e,n,q)
if(f!=null)o.e.$5$isNewLine(e,f,n,q,!0)}},
$2(d,e){return this.$3$newLineEnd(d,e,null)},
$S:1259}
B.e_s.prototype={
$0(){return this.b_Q(this.b)},
b_Q(d){var w=0,v=A.m(d),u,t=this,s,r,q
var $async$$0=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:q=t.a.$0()
w=x.g7.b(q)?3:4
break
case 3:s=q
r=t.b
w=5
return A.b(r.i("aa<0>").b(s)?s:A.dq(s,r),$async$$0)
case 5:q=f
case 4:u=q
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S(){return this.b.i("aa<0>()")}};(function aliases(){var w=B.as_.prototype
w.b8D=w.m
w=B.arM.prototype
w.b8o=w.m
w=B.asN.prototype
w.b9A=w.m
w=B.ald.prototype
w.b7l=w.m
w=B.at3.prototype
w.b9R=w.m})();(function installTearOffs(){var w=a._instance_1u,v=a._instance_0u,u=a._static_0,t=a.installInstanceTearOff,s=a._static_1,r=a.installStaticTearOff
w(B.akE.prototype,"gbE4","a2M",8)
var q
v(q=B.aqF.prototype,"gaHb","bF6",0)
w(q,"gblh","bli",9)
w(q,"gblj","blk",45)
w(q,"gbll","blm",46)
w(q,"gblf","blg",53)
v(B.aph.prototype,"gbKo","bKp",0)
u(B,"f7s","eSk",112)
v(q=B.aq4.prototype,"gaxZ","bgJ",0)
v(q,"gaxI","a_4",2)
v(q,"gbUR","Tr",2)
v(q=B.apb.prototype,"gay2","ay3",0)
v(q,"gbd3","bd4",0)
v(q,"gbtX","btY",0)
w(q,"gbkD","bkE",8)
v(q,"gbQm","aLm",0)
v(q,"gbga","H1",2)
v(q,"gaCM","Cj",2)
v(q,"gbdF","bdG",0)
v(q,"gbed","bee",0)
v(q,"gbKk","bKl",0)
w(q,"gbhh","a_9",24)
t(q,"gbh1",0,4,null,["$4"],["bh2"],25,0,0)
v(q,"gbgl","H3",2)
v(q,"gbu_","aDp",0)
v(q,"gawR","bdK",0)
s(B,"f9K","eYS",113)
w(q=B.Ye.prototype,"gbDa","bDb",50)
w(q,"gbDc","bDd",51)
w(q,"gbD8","bD9",52)
w(q,"gbJa","bJb",13)
w(q,"gbDe","aGs",13)
v(q,"gR3","bD4",0)
w(q,"gbJ8","bJ9",9)
v(q,"gR4","bD5",0)
v(q,"gaiZ","bD6",0)
w(B.akI.prototype,"gbGm","bGn",59)
v(B.acu.prototype,"gey","m",0)
t(B.zR.prototype,"gcde",0,3,null,["$3"],["cdf"],62,0,0)
r(B,"f5u",4,null,["$4"],["eUO"],114,0)
v(B.BR.prototype,"gaJm","bLt",0)
v(q=B.amu.prototype,"gak9","a3z",0)
v(q,"gaIE","bJq",0)
v(q,"gaIy","bIZ",0)
w(q,"gbIq","bIr",7)
t(B.aF6.prototype,"gzO",1,0,function(){return{keepPinned:!1}},["$1$keepPinned","$0"],["aS_","a9"],101,0,0)
r(B,"f9C",1,null,["$1$1","$1"],["esG",function(d){return B.esG(d,x.z)}],76,0)})();(function inheritance(){var w=a.mixinHard,v=a.mixin,u=a.inheritMany,t=a.inherit
u(A.eQ,[B.bCI,B.Gy,B.aCj,B.a0T,B.avQ,B.akJ,B.act,B.bBd,B.EU,B.a4j,B.a45,B.a3L,B.aFa,B.QC,B.QD,B.rl,B.Zq,B.qa,B.on,B.QB,B.bBc,B.acy,B.lV])
u(A.T,[B.brp,B.Ix,B.bg,B.J6,B.lF,B.kB,B.ae8,B.Fe,B.aEc,B.Qw,B.Aw,B.J0,B.BU,B.n7,B.Re,B.ahb,B.ES,B.rk,B.JX,B.cEc,B.bC8,B.tw,B.ET,B.h3,B.Qz,B.bA4,B.a36,B.bAd,B.v4,B.a0N,B.bZM,B.bBZ,B.a9U,B.bBA,B.bBz,B.Zl,B.bBp,B.acv,B.U6,B.aZa,B.cBH,B.anV,B.aV6,B.Ub,B.cBg,B.qE,B.ccb,B.bBq,B.cBG,B.c5T,B.JZ,B.nF,B.Zk,B.aF5,B.bC1,B.bC2,B.acB,B.BS,B.acD,B.aFb,B.bC3,B.cCU,B.bC5,B.acE,B.bC4,B.bC7,B.bC6,B.bC9,B.bQR,B.acs,B.aEZ,B.Qy,B.wK,B.aF_,B.aF2,B.aF3,B.yG,B.bBD,B.JY,B.yH,B.aF6,B.bBH,B.aF8,B.yI,B.jo,B.QA,B.kn,B.rm,B.qb,B.acA])
u(A.bA,[B.bfK,B.bfN,B.bfO,B.bfM,B.dMw,B.dSh,B.ccS,B.ccT,B.dTf,B.dTg,B.dTh,B.bpY,B.bq_,B.dSn,B.dSo,B.coU,B.coW,B.cp2,B.dZn,B.dZl,B.dZm,B.e22,B.e1H,B.e1I,B.e1K,B.dIh,B.dIi,B.dIn,B.dIm,B.dIj,B.dIk,B.dIl,B.dId,B.dIe,B.dIc,B.dIf,B.cEl,B.bb4,B.dPk,B.dPl,B.d_E,B.d_M,B.dYO,B.dNg,B.dNf,B.dt5,B.dsm,B.dsz,B.dsy,B.dsu,B.dsw,B.dsA,B.dsB,B.dsq,B.dsn,B.dsH,B.dsd,B.dse,B.dsZ,B.dsS,B.cUF,B.cUG,B.cUo,B.cUt,B.cTr,B.cUO,B.cUw,B.cUu,B.cUD,B.cTJ,B.cTy,B.cTx,B.cTw,B.cTs,B.cTu,B.cTt,B.cU7,B.cU8,B.cU2,B.cU1,B.cU0,B.cTK,B.cUJ,B.cUp,B.cUq,B.cUj,B.cUi,B.cUh,B.cU_,B.cTT,B.cTU,B.cTN,B.cTX,B.cTM,B.cUY,B.cVb,B.cV8,B.dRT,B.dML,B.dMM,B.dMN,B.dGk,B.dGl,B.cPT,B.cr3,B.bBm,B.bBj,B.e_Z,B.e03,B.bCb,B.bCc,B.bCe,B.bCh,B.cBA,B.cBs,B.cBC,B.cBD,B.cBy,B.cBt,B.cBu,B.cBF,B.cBW,B.cBY,B.dQH,B.bAa,B.bA7,B.bA8,B.bA6,B.bAb,B.bAc,B.bAe,B.e_L,B.cC5,B.bZO,B.bZQ,B.bZN,B.dLx,B.bBF,B.cBZ,B.cC0,B.cC_,B.cC2,B.cEb,B.cBK,B.cBL,B.cBM,B.cBN,B.cBO,B.cBT,B.cBJ,B.cBS,B.cCl,B.cCo,B.cCj,B.cCk,B.cCm,B.cCd,B.cCe,B.cCf,B.cCg,B.cCi,B.cCp,B.cCn,B.cC7,B.cCy,B.cCA,B.cCI,B.cCJ,B.cCC,B.cCD,B.cCG,B.cCH,B.cCO,B.cCP,B.cCM,B.cE6,B.cE7,B.cE5,B.cDW,B.cDX,B.cDY,B.cDE,B.cDF,B.cDG,B.cDQ,B.cDR,B.cDS,B.cDO,B.cDP,B.cDN,B.cDH,B.cDK,B.cDL,B.cDM,B.cDI,B.cDJ,B.cDU,B.cDT,B.cE9,B.cDz,B.cE1,B.cE4,B.cE2,B.cE8,B.cDZ,B.bBB,B.cCY,B.cCZ,B.cD_,B.cD0,B.cD7,B.cDs,B.cDn,B.cDp,B.cDq,B.cDo,B.cDm,B.cDk,B.cDl,B.cDj,B.cCV,B.cCW,B.cDg,B.cDh,B.cDu,B.cDv,B.bBe,B.bBf,B.bBg,B.bBs,B.bBr,B.bBw,B.bBt,B.bBv,B.bBG,B.bBN,B.bBJ,B.bBI,B.bBX,B.bBR,B.bBS,B.bBV])
u(A.c7,[B.dUa,B.btf,B.dSg,B.dCc,B.dCb,B.dCa,B.bpZ,B.coV,B.coZ,B.cp_,B.coY,B.cp0,B.coX,B.cp1,B.cp3,B.cp4,B.cp5,B.cp6,B.dI7,B.dI8,B.dIa,B.dIb,B.dI9,B.dI4,B.dU5,B.d_C,B.d_D,B.d_F,B.d_G,B.d_H,B.d_I,B.d_K,B.d_J,B.dHd,B.dHe,B.bV8,B.bWl,B.dt4,B.dsl,B.ds9,B.dsj,B.dsk,B.dsb,B.dsa,B.dsC,B.dsK,B.dst,B.dsv,B.dss,B.dsr,B.dso,B.dsp,B.dsG,B.dsF,B.dsE,B.dsf,B.dsg,B.dsh,B.dsc,B.dsP,B.dsQ,B.dsO,B.dsR,B.dsN,B.dsX,B.dsY,B.dsM,B.dt_,B.dt0,B.dt1,B.dt2,B.dt3,B.dsL,B.dsT,B.dsU,B.dsV,B.dsW,B.cUm,B.cUn,B.cU9,B.cTq,B.cUH,B.cUs,B.cUL,B.cUa,B.cUb,B.cVc,B.cUr,B.cUv,B.cUx,B.cUy,B.cUz,B.cUA,B.cUB,B.cUC,B.cUE,B.cTz,B.cTA,B.cTB,B.cTC,B.cTD,B.cTE,B.cTF,B.cTv,B.cTG,B.cTH,B.cTI,B.cU3,B.cU4,B.cU5,B.cU6,B.cUM,B.cUP,B.cTL,B.cUf,B.cUg,B.cUc,B.cUd,B.cUe,B.cUk,B.cUl,B.cUN,B.cUI,B.cTR,B.cTQ,B.cTS,B.cTP,B.cTV,B.cTO,B.cTW,B.cTY,B.cTZ,B.cUX,B.cUZ,B.cUW,B.cV_,B.cV4,B.cUV,B.cV6,B.cUU,B.cUT,B.cV9,B.cVa,B.cV0,B.cV1,B.cV2,B.cUS,B.cV3,B.cUQ,B.cUR,B.d_N,B.d_O,B.e1l,B.dGn,B.dGo,B.dGp,B.dGm,B.dGq,B.dGr,B.dGs,B.dGt,B.cPS,B.cPQ,B.cPU,B.cPR,B.c44,B.csK,B.bBn,B.bBk,B.bBi,B.bBy,B.bCd,B.bCf,B.cBz,B.cBE,B.cBB,B.cBw,B.cBv,B.cBx,B.cBV,B.cBX,B.bs2,B.bA9,B.e_N,B.dLw,B.bBo,B.cC3,B.cC1,B.bC0,B.cBI,B.cC9,B.cCa,B.c5U,B.cCR,B.cCE,B.cCw,B.cCu,B.cCv,B.cCN,B.cCK,B.cCq,B.cCL,B.cCs,B.cCt,B.cCT,B.cDD,B.cDV,B.cDw,B.cDx,B.cE3,B.cEa,B.cD5,B.cD6,B.cD1,B.cD4,B.cD3,B.cDb,B.cDc,B.cDd,B.cDe,B.cDf,B.cDa,B.cD9,B.cD8,B.cD2,B.cDi,B.bBh,B.bBu,B.bBM,B.e_s])
u(A.R,[B.ayq,B.a6A,B.aSo,B.aQc,B.aQp,B.aVi,B.PK,B.aCu,B.aD8,B.ayt,B.aSn,B.aNg,B.ajU,B.aQo,B.aTs,B.aPn,B.aNZ,B.aik,B.akN,B.air,B.aQd,B.ayr,B.ays,B.aSq,B.ajW,B.aQr,B.aqv,B.aPp,B.aVk,B.aSp,B.ais,B.ajV,B.aQq,B.aVj,B.aqu,B.aPo,B.aO_,B.alk,B.b2J,B.Mt,B.TX,B.aNj,B.ajK,B.aYB,B.aYD,B.aYC,B.aTk,B.Na,B.ahX,B.a1X,B.aaj,B.ax4,B.ax6,B.a0p,B.a0t,B.aB7,B.aCq,B.aSP])
u(A.co,[B.cEd,B.brC,B.cpk,B.c7Q,B.cpq,B.dCd,B.cKM,B.e1J,B.dYU,B.dI6,B.dI5,B.dIg,B.d_L,B.dsi,B.dsx,B.dsI,B.dsJ,B.dsD,B.cUK,B.cV5,B.cV7,B.e_m,B.e1m,B.cPV,B.cKP,B.bCg,B.bA5,B.bAf,B.bAg,B.e_O,B.cC4,B.cC6,B.bZP,B.bC_,B.bNN,B.bNO,B.cBU,B.cBP,B.cBQ,B.cBR,B.cC8,B.cCS,B.cCz,B.cCx,B.cCB,B.cCF,B.cDy,B.cDB,B.cDA,B.cE0,B.cE_,B.bBC,B.cDt,B.cDr,B.cCX,B.bBx,B.bBO,B.bBK,B.bBL,B.bBP,B.bBU,B.bBT,B.bBW])
u(A.Q,[B.St,B.Pu,B.agp,B.RY,B.Sy,B.Mv,B.LO,B.L2,B.RX,B.Sx,B.Cf,B.a6U,B.ab2,B.aaA,B.akH,B.acC,B.Mn,B.Zp])
u(A.Z,[B.b12,B.akE,B.aqF,B.aph,B.b1c,B.as_,B.aq4,B.apb,B.b0i,B.b1b,B.aoV,B.arM,B.asN,B.ald,B.akI,B.aV7,B.b2T,B.at3])
u(A.bw,[B.aVq,B.aYH,B.aRU,B.a27])
t(B.aNm,B.as_)
t(B.afD,B.Cf)
t(B.aMJ,B.arM)
t(B.aTb,B.asN)
t(B.cr2,A.AN)
u(B.rk,[B.aF1,B.aF0])
u(A.aO,[B.JW,B.zR])
t(B.bCa,B.bC8)
t(B.aV3,B.tw)
t(B.aV5,B.ET)
t(B.b3E,B.h3)
t(B.MQ,B.b3E)
t(B.acx,B.Qz)
t(B.Ye,B.ald)
t(B.aQy,A.mT)
t(B.aId,B.bBA)
u(A.mO,[B.acu,B.aVh])
t(B.aF9,B.zR)
u(A.b7,[B.xi,B.ah0])
t(B.BR,A.ah7)
t(B.rO,B.anV)
t(B.MP,B.qE)
t(B.aV4,A.cX)
t(B.aVg,Ab.agR)
t(B.amu,B.at3)
t(B.aFc,B.bC3)
t(B.acF,B.bC5)
t(B.aFd,B.bC7)
t(B.aF7,B.aF2)
u(B.yH,[B.acz,B.Zm])
w(B.as_,A.es)
w(B.arM,AC.f6)
w(B.asN,AC.f6)
v(B.b3E,B.bBD)
w(B.ald,A.iK)
w(B.at3,A.iK)})()
A.bm(b.typeUniverse,JSON.parse('{"ayq":{"R":[],"h":[]},"a6A":{"R":[],"h":[]},"aSo":{"R":[],"h":[]},"aQc":{"R":[],"h":[]},"aQp":{"R":[],"h":[]},"aVi":{"R":[],"h":[]},"PK":{"R":[],"h":[]},"aCu":{"R":[],"h":[]},"aD8":{"R":[],"h":[]},"ayt":{"R":[],"h":[]},"aSn":{"R":[],"h":[]},"aNg":{"R":[],"h":[]},"ajU":{"R":[],"h":[]},"aQo":{"R":[],"h":[]},"aTs":{"R":[],"h":[]},"aPn":{"R":[],"h":[]},"aNZ":{"R":[],"h":[]},"aik":{"R":[],"h":[]},"akN":{"R":[],"h":[]},"air":{"R":[],"h":[]},"aQd":{"R":[],"h":[]},"ayr":{"R":[],"h":[]},"ays":{"R":[],"h":[]},"aSq":{"R":[],"h":[]},"ajW":{"R":[],"h":[]},"aQr":{"R":[],"h":[]},"aqv":{"R":[],"h":[]},"aPp":{"R":[],"h":[]},"aVk":{"R":[],"h":[]},"aSp":{"R":[],"h":[]},"ais":{"R":[],"h":[]},"ajV":{"R":[],"h":[]},"aQq":{"R":[],"h":[]},"aVj":{"R":[],"h":[]},"aqu":{"R":[],"h":[]},"aPo":{"R":[],"h":[]},"aO_":{"R":[],"h":[]},"alk":{"R":[],"h":[]},"b2J":{"R":[],"h":[]},"Mt":{"R":[],"h":[]},"TX":{"R":[],"h":[]},"aNj":{"R":[],"h":[]},"ajK":{"R":[],"h":[]},"St":{"Q":[],"h":[]},"b12":{"Z":["St"]},"aYB":{"R":[],"h":[]},"aYD":{"R":[],"h":[]},"aYC":{"R":[],"h":[]},"aTk":{"R":[],"h":[]},"Na":{"R":[],"h":[]},"ahX":{"R":[],"h":[]},"a1X":{"R":[],"h":[]},"Pu":{"Q":[],"h":[]},"agp":{"Q":[],"h":[]},"akE":{"Z":["Pu"]},"aqF":{"Z":["agp"]},"aaj":{"R":[],"h":[]},"aVq":{"bw":[],"aO":[]},"RY":{"Q":[],"h":[]},"aph":{"Z":["RY"]},"Sy":{"Q":[],"h":[]},"b1c":{"Z":["Sy"]},"ax4":{"R":[],"h":[]},"ax6":{"R":[],"h":[]},"a0p":{"R":[],"h":[]},"a0t":{"R":[],"h":[]},"Mv":{"Q":[],"h":[]},"RX":{"Q":[],"h":[]},"aNm":{"Z":["Mv"]},"LO":{"Q":[],"h":[]},"aq4":{"Z":["LO"]},"L2":{"Q":[],"h":[]},"apb":{"Z":["L2"]},"b0i":{"Z":["RX"]},"aB7":{"R":[],"h":[]},"Sx":{"Q":[],"h":[]},"ahb":{"bE":[]},"b1b":{"Z":["Sx"]},"Cf":{"Q":[],"h":[]},"aoV":{"Z":["Cf<1,2>"]},"afD":{"Cf":["1","fV<1>"],"Q":[],"h":[],"Cf.T":"1","Cf.S":"fV<1>"},"a6U":{"Q":[],"h":[]},"aMJ":{"Z":["a6U"]},"aYH":{"bw":[],"aO":[]},"ab2":{"Q":[],"h":[]},"aTb":{"Z":["ab2"]},"aRU":{"bw":[],"aO":[]},"aCq":{"R":[],"h":[]},"JW":{"aO":[]},"aF1":{"rk":[]},"aF0":{"rk":[]},"MQ":{"h3":[]},"aV3":{"tw":[]},"aV5":{"ET":[]},"acx":{"Qz":[]},"aaA":{"Q":[],"h":[]},"Ye":{"Z":["aaA"]},"aSP":{"R":[],"h":[]},"aQy":{"mT":["mU"],"mT.T":"mU"},"akH":{"Q":[],"h":[]},"akI":{"Z":["akH"]},"acC":{"Q":[],"h":[]},"aV7":{"Z":["acC"]},"Mn":{"Q":[],"h":[]},"b2T":{"Z":["Mn"]},"acu":{"aO":[]},"aF9":{"zR":["qb"],"aO":[],"zR.T":"qb"},"zR":{"aO":[]},"xi":{"b7":["1"],"O":["1"],"cj":["1"],"L":["1"],"b7.E":"1","L.E":"1"},"BR":{"aO":[]},"rO":{"anV":[]},"MP":{"qE":[]},"Zp":{"Q":[],"h":[]},"aVh":{"aO":[]},"aV4":{"cX":[],"d0":[],"h":[]},"a27":{"bw":[],"aO":[]},"aVg":{"dR":["d8"],"aO":[]},"amu":{"Z":["Zp"]},"wK":{"yF":[]},"Qy":{"yF":[]},"aF_":{"yF":[]},"aF2":{"bE":[]},"aF7":{"bE":[]},"JY":{"e5T":[],"h3":[]},"eJa":{"e5T":[],"h3":[]},"acz":{"yH":[]},"Zm":{"yH":[]},"ah0":{"b7":["1"],"O":["1"],"cj":["1"],"L":["1"],"b7.E":"1","L.E":"1"}}'))
var y={d:"CAP\xcdTULO I \u203a DAS NORMAS FUNDAMENTAIS DO PROCESSO CIVIL",g:"CAP\xcdTULO II \u203a DA APLICA\xc7\xc3O DAS NORMAS PROCESSUAIS",p:"LIVRO II \u203a DA FUN\xc7\xc3O JURISDICIONAL \u203a T\xcdTULO I \u203a DA JURISDI\xc7\xc3O E DA A\xc7\xc3O",k:"LIVRO II \u203a DA FUN\xc7\xc3O JURISDICIONAL \u203a T\xcdTULO II \u203a CAP\xcdTULO II \u203a DA COOPERA\xc7\xc3O INTERNACIONAL \u203a SE\xc7\xc3O I \u203a DISPOSI\xc7\xd5ES GERAIS",o:"LIVRO II \u203a DA FUN\xc7\xc3O JURISDICIONAL \u203a T\xcdTULO II \u203a DOS LIMITES DA JURISDI\xc7\xc3O NACIONAL",l:"N\xe3o encontrei videoaula deste tema agora. Confira a conex\xe3o e toque em tentar de novo.",j:"Os termos que aparecem no artigo ou s\xe3o necess\xe1rios para entender a frase dele sem trocar o sentido.",r:"You cannot add items while items are being added from addStream",B:"mapas/personagem-codigo-penal-art1-legalidade.jpg",f:"mapas/personagem-codigo-penal-art2-tempo.jpg"}
var x=(function rtii(){var w=A.G
return{T:w("Aw"),fg:w("oP<C>"),jS:w("oP<p>"),gS:w("k0"),b6:w("uu"),M:w("a4<c,T>"),l:w("a4<c,c>"),_:w("c5<c>"),bE:w("B_"),in:w("k2"),mj:w("aa<bN>"),gE:w("aa<kn>"),g6:w("aa<C>"),g7:w("aa<@>"),c4:w("aa<oh?>"),hh:w("aa<kn?>"),p8:w("aa<~>"),g4:w("dx<p,E>"),mv:w("dx<p,O<bg>>"),dm:w("kB"),B:w("oh"),V:w("o<bt>"),W:w("o<E>"),mo:w("o<mQ>"),lu:w("o<j_>"),I:w("o<jl>"),lE:w("o<aa<O<n7>>>"),en:w("o<aa<@>>"),hV:w("o<hO>"),fR:w("o<iR<Z<Q>>>"),gA:w("o<J6>"),Z:w("o<kB>"),k:w("o<fQ>"),E:w("o<O<c>>"),mN:w("o<O<c?>>"),nD:w("o<b2<h3,p>>"),J:w("o<X<c,T>>"),c:w("o<X<c,@>>"),n:w("o<bg>"),oG:w("o<aEc>"),A:w("o<Qw>"),eV:w("o<au>"),v:w("o<dG>"),nS:w("o<aF3>"),jz:w("o<acv>"),hs:w("o<yG>"),G:w("o<h3>"),bG:w("o<Zl>"),nN:w("o<ET>"),jf:w("o<rm>"),d:w("o<jo>"),U:w("o<hr>"),jn:w("o<+direction,length(lV,p)>"),ka:w("o<+numero,texto(c,c)>"),oP:w("o<+texto,titulo(c,c)>"),gC:w("o<+fim,inicio(M,M)>"),if:w("o<+itens,nota,titulo(O<c>,c,c)>"),jm:w("o<+page,rect,scale(h3,ac,M)>"),o3:w("o<+dir,end,start(lV,p,p)>"),m0:w("o<+index,pageNumber,text(a0N,p,CM<kn>)>"),db:w("o<+fim,inicio,palavra(p,p,c)>"),bR:w("o<+nivel,pagina,titulo(p,p,c)>"),aF:w("o<+fim,inicio,linha,trecho(p,p,p,c)>"),oR:w("o<ac>"),fh:w("o<ak>"),s:w("o<c>"),mH:w("o<bo>"),dg:w("o<u>"),lg:w("o<Gy>"),R:w("o<n7>"),p:w("o<h>"),u:w("o<M>"),t:w("o<p>"),dM:w("o<T?>"),mf:w("o<c?>"),f7:w("o<~()>"),i5:w("o<~(w3,ac,h3)>"),bp:w("aV"),eM:w("rb<h3,p>"),fO:w("rb<kn,O<+bounds,direction,text(jo,lV,c)>>"),at:w("cg<Ye>"),C:w("cg<Z<Q>>"),oJ:w("O<bg>"),fA:w("O<yG>"),kV:w("O<ET>"),L:w("O<n7>"),j:w("O<@>"),f4:w("O<p>"),ik:w("ap"),bF:w("b2<h3,p>"),gc:w("b2<c,c>"),p4:w("b2<p,h3>"),ea:w("X<c,@>"),f:w("X<@,@>"),Y:w("X<T?,@>"),gQ:w("ab<c,c>"),aD:w("mU"),md:w("d8"),w:w("dc"),P:w("bN"),K:w("T"),ay:w("v4"),x:w("tw"),bU:w("yF"),gk:w("wK"),cl:w("acv"),eZ:w("yG"),jy:w("h3"),g0:w("e5T"),ni:w("yH"),a:w("kn"),mq:w("rm"),pc:w("qb"),jP:w("jo"),kz:w("eJf"),hm:w("nG"),ec:w("BX"),mI:w("v7"),kg:w("+(X<T?,@>,aV?)"),lf:w("+priority,token(acy,ET)"),jM:w("+autoDetect,links,page(C,O<eiq>,h3)"),mW:w("ac"),F:w("oo"),r:w("ax"),pe:w("ae8"),ip:w("Re"),gi:w("cs<c>"),p6:w("afD<d8>"),N:w("c"),cF:w("j6<mU>"),hU:w("agy"),e:w("aL<q>"),b:w("aL<M>"),ev:w("iy"),b4:w("m1<rm>"),hO:w("ah0<jo>"),O:w("z<c>"),hy:w("z<a0T>"),eu:w("fe<C>"),eg:w("n7"),bm:w("V<O<c>>"),ad:w("V<bg>"),iE:w("V<Qw>"),kq:w("V<+texto,titulo(c,c)>"),m1:w("V<+itens,nota,titulo(O<c>,c,c)>"),nn:w("V<c>"),ci:w("V<n7>"),fT:w("V<p>"),l9:w("h"),jV:w("bJ<C>"),jk:w("bJ<@>"),ck:w("bJ<h3?>"),h:w("bJ<~>"),gX:w("ajJ<aV>"),g5:w("b1<C>"),j_:w("b1<@>"),oj:w("b1<h3?>"),aq:w("b1<c?>"),D:w("b1<~>"),ll:w("emP"),jp:w("xi<qb>"),fL:w("Ub"),dd:w("rO<v4>"),n5:w("rO<M>"),m:w("qE"),cu:w("MP"),m8:w("eQn"),oh:w("MQ"),gd:w("aV6"),eb:w("anV"),q:w("fC"),jx:w("hw"),fv:w("a3L"),be:w("jy<acA>"),kK:w("jy<+bounds,direction,text(jo,lV,c)>"),mr:w("jy<eQn>"),gT:w("oF<kn>"),hR:w("ce<E?>"),y:w("C"),i:w("M"),z:w("@"),S:w("p"),go:w("xX?"),o:w("Ix?"),cw:w("oh?"),iq:w("O<kB>?"),g:w("O<@>?"),X:w("T?"),ld:w("JX?"),ds:w("Qz?"),jK:w("h3?"),cq:w("QA?"),Q:w("kn?"),gx:w("ax?"),ju:w("Re?"),jv:w("c?"),l6:w("CM<tw>?"),eG:w("MP?"),fU:w("C?"),H:w("~"),cj:w("~()"),ez:w("~(wK)")}})();(function constants(){var w=a.makeConstList
C.aBO=new B.avQ(0,"salvar")
C.WC=new B.avQ(1,"remover")
C.aCF=new A.fl(0.07,A.G("fl<M>"))
C.cAT=w([],x.A)
C.lX=new B.Aw("",C.cAT,"")
C.aI3=new A.aD(A3.pR,D.aD,A3.pR,D.aD)
C.aJ6=new A.aE(0,1/0,0,220)
C.aJa=new A.aE(0,1/0,200,1/0)
C.aJj=new A.aE(19,1/0,19,1/0)
C.aJM=new A.t(D.y,null,null,BQ.xb,null,null,D.l)
C.aII=new A.br(G.Kz,D.A,D.A,D.A)
C.aL3=new A.t(D.L,null,C.aII,null,null,null,D.l)
C.aZN=new A.E(1,0.058823529411764705,0.058823529411764705,0.07450980392156863,D.p)
C.XR=new A.t(C.aZN,null,null,D.jW,null,null,D.l)
C.aLH=new A.t(D.y,null,B_.Xj,null,null,null,D.l)
C.dj2=new A.q(2,2)
C.tY=new A.bt(2,D.am,D.cH,C.dj2,4)
C.aNp=new A.q_(A.et3(),A.G("q_<p>"))
C.aOs=new B.aF7()
C.C0=new B.acD()
C.aOt=new B.aFc()
C.C1=new B.BS()
C.aOu=new B.aFd()
C.aOX=new B.ahb()
C.bBk=new B.aaj("volume",32,D.f,null)
C.aS8=new A.cV(D.v,null,null,C.bBk,null)
C.aTZ=new A.E(0.8,0.06666666666666667,0.06666666666666667,0.0784313725490196,D.p)
C.aUg=new A.E(1,0.8313725490196079,0.6862745098039216,0.21568627450980393,D.p)
C.aWl=new A.E(0.4,1,0.7568627450980392,0.027450980392156862,D.p)
C.a__=new A.E(1,0.22745098039215686,0.1803921568627451,0.0196078431372549,D.p)
C.aY9=new A.E(1,0.1607843137254902,0.1450980392156863,0.1411764705882353,D.p)
C.aYF=new A.E(1,0.10588235294117647,0.10588235294117647,0.12549019607843137,D.p)
C.Mc=new A.E(0.30196078431372547,0.9921568627450981,0.9019607843137255,0.5411764705882353,D.p)
C.b_e=new A.fr(D.oM,!0,null,null)
C.P4=new A.ah(62374,"MaterialIcons",!1)
C.bzR=new A.a7(C.P4,44,D.m5,null,null,null)
C.aR8=new A.cV(D.v,null,null,C.bzR,null)
C.b_m=new A.fr(AY.nt,!0,C.aR8,null)
C.a00=new A.X5(2,"active")
C.a0w=new A.aS(72e4)
C.b5G=new A.P(0,42,0,42)
C.b5H=new A.P(0,4,0,36)
C.b5V=new A.P(10,10,10,6)
C.b62=new A.P(12,10,14,10)
C.b6a=new A.P(12,6,4,6)
C.b6b=new A.P(12,7,8,7)
C.b6y=new A.P(14,9,16,9)
C.b6G=new A.P(16,10,16,12)
C.b6Q=new A.P(16,12,16,36)
C.b71=new A.P(16,16,16,20)
C.b7a=new A.P(16,24,16,28)
C.a1p=new A.P(16,4,16,36)
C.b7r=new A.P(16,8,16,110)
C.b7v=new A.P(16,8,8,8)
C.b7w=new A.P(16,9,16,9)
C.b7A=new A.P(18,13,18,16)
C.Nr=new A.P(18,20,18,20)
C.b80=new A.P(20,14,20,14)
C.b81=new A.P(20,14,20,22)
C.b84=new A.P(20,16,10,8)
C.b8j=new A.P(20,8,16,12)
C.b92=new A.P(32,0,0,0)
C.b97=new A.P(46,20,18,24)
C.b9r=new A.P(8,2,8,4)
C.a21=new A.P(8,8,16,4)
C.b9B=new A.P(1/0,1/0,1/0,1/0)
C.wJ=new A.u(!0,D.bV,null,null,null,null,12,D.V,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.etu=new A.H("IDEIA CENTRAL",null,C.wJ,null,null,null,null,null,null,null,null)
C.baf=new A.aQ(1,D.P,C.etu,null)
C.ax1=new A.u(!0,D.cN,null,null,null,null,11,D.V,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ehv=new A.H("ANOTA\xc7\xd5ES",null,C.ax1,null,null,null,null,null,null,null,null)
C.baq=new A.aQ(8,D.P,C.ehv,null)
C.ewO=new A.H("Anota\xe7\xe3o do grifo",null,Ad.wF,null,null,null,null,null,null,null,null)
C.aVt=new A.E(1,0.7215686274509804,0.7215686274509804,0.7529411764705882,D.p)
C.e2V=new A.u(!0,C.aVt,null,null,null,null,12.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.eoT=new A.H("Salva junto do trecho, na sua conta.",null,C.e2V,null,null,null,null,null,null,null,null)
C.coP=w([C.ewO,C.eoT],x.p)
C.b07=new A.ee(D.B,D.d,D.e,D.n,null,D.j,null,0,C.coP,null)
C.baz=new A.aQ(1,D.P,C.b07,null)
C.e8P=new A.u(!0,D.c_,null,null,null,null,13,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.eps=new A.H("Grifo pronto",null,C.e8P,null,null,null,null,null,null,null,null)
C.bb5=new A.aQ(1,D.P,C.eps,null)
C.en2=new A.H("PEGADINHAS DO ARTIGO",null,C.wJ,null,null,null,null,null,null,null,null)
C.bbR=new A.aQ(1,D.P,C.en2,null)
C.bqk=new A.ah(58041,"MaterialIcons",!1)
C.a3f=new A.ah(58128,"MaterialIcons",!1)
C.bqM=new A.ah(58887,"MaterialIcons",!1)
C.a3G=new A.ah(61378,"MaterialIcons",!1)
C.brk=new A.ah(61487,"MaterialIcons",!1)
C.brn=new A.ah(61572,"MaterialIcons",!0)
C.bry=new A.ah(61713,"MaterialIcons",!1)
C.brK=new A.ah(61877,"MaterialIcons",!1)
C.a3P=new A.ah(62080,"MaterialIcons",!1)
C.bs2=new A.ah(62163,"MaterialIcons",!1)
C.a3V=new A.ah(62472,"MaterialIcons",!1)
C.bsm=new A.ah(62600,"MaterialIcons",!1)
C.EP=new A.ah(984862,"MaterialIcons",!1)
C.bsZ=new A.a7(Be.OI,20,D.f,null,null,null)
C.bt4=new A.a7(D.dt,21,D.bV,null,null,null)
C.bta=new A.a7(BY.ls,null,null,null,null,null)
C.bqn=new A.ah(58060,"MaterialIcons",!1)
C.btj=new A.a7(C.bqn,null,null,null,null,null)
C.btD=new A.a7(T.lt,20,D.bV,null,null,null)
C.btM=new A.a7(Ax.v9,56,D.o,null,null,null)
C.bqY=new A.ah(61153,"MaterialIcons",!1)
C.btT=new A.a7(C.bqY,null,null,null,null,null)
C.buy=new A.a7(D.mm,46,D.bV,null,null,null)
C.buE=new A.a7(An.pn,null,A7.Cm,null,null,null)
C.brz=new A.ah(61737,"MaterialIcons",!0)
C.buF=new A.a7(C.brz,null,null,null,null,null)
C.buL=new A.a7(C.EP,23,D.bV,null,null,null)
C.a4u=new A.a7(D.cP,26,null,null,null,null)
C.bsu=new A.ah(62686,"MaterialIcons",!1)
C.a4D=new A.a7(C.bsu,null,null,null,null,null)
C.bvK=new A.a7(D.rb,20,D.bV,null,null,null)
C.bwq=new A.a7(D.dI,20,A7.Cm,null,null,null)
C.bws=new A.a7(BJ.rc,22,D.f,null,null,null)
C.bwZ=new A.a7(D.co,44,D.a6,null,null,null)
C.bxh=new A.a7(D.cW,20,D.bV,null,null,null)
C.bxq=new A.a7(C.a3f,20,D.c_,null,null,null)
C.bxD=new A.a7(D.ds,34,D.f,null,null,null)
C.bst=new A.ah(62684,"MaterialIcons",!1)
C.a4Y=new A.a7(C.bst,null,null,null,null,null)
C.a5_=new A.a7(D.uY,null,null,null,null,null)
C.byz=new A.a7(Cc.nM,20,D.f,null,null,null)
C.byV=new A.a7(D.dI,18,A7.Cm,null,null,null)
C.bz7=new A.a7(AP.P2,null,null,null,null,null)
C.bz8=new A.a7(D.a3W,null,null,null,null,null)
C.bzT=new A.a7(By.z_,52,D.o,null,null,null)
C.bqm=new A.ah(58059,"MaterialIcons",!1)
C.bAo=new A.a7(C.bqm,null,null,null,null,null)
C.a5g=new A.a7(Cl.jA,null,D.dR,null,null,null)
C.bAI=new A.a7(An.pn,null,D.cq,null,null,null)
C.bBM=new B.PK(1,"A lei precisa existir antes da conduta",null,null,null,null)
C.bBN=new B.PK(7,"Crime fora do Brasil, lei brasileira alcan\xe7ando",null,null,null,null)
C.av=new B.aCj(0,"essencial")
C.bI=new B.aCj(1,"alta")
C.bC5=new A.hc(null,null,null,null,null,null,null,null,null,null,null,"Buscar neste artigo",null,D.cj,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,D.mg,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,D.jV,!0,null,null,null,null,null)
C.bCi=new A.hc(null,null,null,null,null,null,null,null,null,null,null,"Escreva sua anota\xe7\xe3o sobre este artigo...",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
C.bCu=new A.hc(null,null,null,null,null,null,null,null,null,null,null,"Buscar no livro",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,D.kO,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,BI.zO,!0,null,null,null,null,null)
C.bCQ=new A.cy(0.22,0.95,D.aw)
C.bCR=new A.cy(0,0.5,D.ac)
C.bCT=new A.cy(0.12,0.42,D.ce)
C.bCV=new A.cy(0.35,0.75,D.ac)
C.bD7=new A.cy(0,0.3,D.aw)
C.bDa=new A.cy(0,0.12,D.ac)
C.dZ3=new AT.vh(0.32)
C.bDf=new A.cy(0.34,1,C.dZ3)
C.bDg=new A.cy(0.08,0.5,D.ff)
C.bDh=new A.cy(0.16,0.9,B7.TY)
C.bDk=new A.cy(0.55,1,D.ac)
C.c9w=w([D.oQ,H.lg],x.W)
C.c3r=new A.aZ(D.aI,D.b2,D.O,C.c9w,null,null)
C.aWc=new A.E(1,0.7019607843137254,0.058823529411764705,0.19215686274509805,D.p)
C.cp6=w([D.m2,D.o,C.aWc],x.W)
C.c3V=new A.aZ(D.aI,D.b2,D.O,C.cp6,null,null)
C.c58=new A.Q0(D.qq,A.G("Q0<@>"))
C.c5S=w([1],x.u)
C.fvA=new B.lF("Caput","Ficam sujeitos \xe0 lei brasileira, embora cometidos no estrangeiro:","Crime cometido fora do Brasil ainda pode ser punido pela lei brasileira.","\xc9 a ideia central: o lugar \xe9 fora, mas a lei que alcan\xe7a pode ser a daqui.","O caput abre a porta da extraterritorialidade. Ele n\xe3o lista crime nenhum: s\xf3 avisa que os casos seguintes, mesmo praticados no estrangeiro, ficam sujeitos \xe0 lei brasileira. Quem entra nessa porta \xe9 definido pelos incisos I e II e pelo par\xe1grafo 3\xba.","Caput \xe9 a regra geral, os incisos dizem quais crimes entram.","Fun\xe7\xe3o: anunciar a exce\xe7\xe3o \xe0 territorialidade. Sem os incisos, o caput sozinho n\xe3o alcan\xe7a crime nenhum.")
C.fvx=new B.lF("Inciso I","I - os crimes:","Estes crimes l\xe1 fora respondem aqui de forma direta, sem condi\xe7\xe3o.","\xc9 o grupo forte do artigo: a lei brasileira alcan\xe7a e pronto.","O inciso I re\xfane os crimes que atingem o Brasil de forma mais grave. Para eles n\xe3o se pedem as cinco condi\xe7\xf5es do par\xe1grafo 2\xba, e o par\xe1grafo 1\xba ainda manda punir mesmo que a pessoa j\xe1 tenha sido absolvida ou condenada no estrangeiro.","Inciso I \xe9 direto, sem lista de condi\xe7\xf5es.","Fun\xe7\xe3o: separar o grupo incondicionado. As al\xedneas a a d dizem quais s\xe3o esses crimes.")
C.fvp=new B.lF("Inciso I, Al\xednea a","a) contra a vida ou a liberdade do Presidente da Rep\xfablica;","Atentar contra o Presidente l\xe1 fora \xe9 responder pela lei brasileira.","Vale para a vida e para a liberdade do Presidente, onde quer que o fato aconte\xe7a.","A prote\xe7\xe3o \xe9 \xe0 pessoa do Presidente da Rep\xfablica, contra crime contra a vida ou contra a liberdade. Como est\xe1 no inciso I, n\xe3o depende de condi\xe7\xe3o nenhuma e vale mesmo com absolvi\xe7\xe3o ou condena\xe7\xe3o no estrangeiro, pelo par\xe1grafo 1\xba.","Presidente atingido l\xe1 fora, lei brasileira direta.","Quem entra: quem pratica crime contra a vida ou a liberdade do Presidente. Efeito: puni\xe7\xe3o pela lei brasileira sem condi\xe7\xf5es.")
C.fvo=new B.lF("Inciso I, Al\xednea b","b) contra o patrim\xf4nio ou a f\xe9 p\xfablica da Uni\xe3o, do Distrito Federal, de Estado, de Territ\xf3rio, de Munic\xedpio, de empresa p\xfablica, sociedade de economia mista, autarquia ou funda\xe7\xe3o institu\xedda pelo Poder P\xfablico;","Mexeu com o dinheiro ou a f\xe9 p\xfablica do Poder P\xfablico l\xe1 fora, responde aqui.","Uni\xe3o, Estados, Munic\xedpios e as entidades p\xfablicas entram nessa prote\xe7\xe3o.","A al\xednea protege o patrim\xf4nio e a f\xe9 p\xfablica de todos os entes e entidades do Poder P\xfablico listados. Crime praticado no estrangeiro contra esse patrim\xf4nio ou essa f\xe9 p\xfablica fica sujeito \xe0 lei brasileira de forma direta, sem as condi\xe7\xf5es do par\xe1grafo 2\xba.","Patrim\xf4nio e f\xe9 p\xfablica protegidos em qualquer pa\xeds.","Quem entra: quem atinge patrim\xf4nio ou f\xe9 p\xfablica dos entes listados. Efeito: alcance direto da lei brasileira.")
C.fvy=new B.lF("Inciso I, Al\xednea c","c) contra a administra\xe7\xe3o p\xfablica, por quem est\xe1 a seu servi\xe7o;","Quem serve \xe0 administra\xe7\xe3o e delinque contra ela l\xe1 fora responde aqui.","O detalhe \xe9 o autor: precisa estar a servi\xe7o da administra\xe7\xe3o p\xfablica.","N\xe3o \xe9 qualquer crime contra a administra\xe7\xe3o p\xfablica no estrangeiro: a al\xednea exige que o autor esteja a servi\xe7o dela. Cumprido isso, o alcance \xe9 direto, como todo o inciso I.","Servidor a servi\xe7o da administra\xe7\xe3o, crime l\xe1 fora, lei daqui.","Quem entra: a pessoa a servi\xe7o da administra\xe7\xe3o p\xfablica. Sem esse v\xednculo, a al\xednea n\xe3o se aplica.")
C.fvw=new B.lF("Inciso I, Al\xednea d","d) de genoc\xeddio, quando o agente for brasileiro ou domiciliado no Brasil;","Genoc\xeddio por brasileiro ou domiciliado no Brasil responde pela lei brasileira.","O v\xednculo que importa aqui \xe9 o do agente com o Brasil.","O genoc\xeddio entra no grupo direto quando o agente \xe9 brasileiro ou domiciliado no Brasil, mesmo com o fato praticado no estrangeiro. N\xe3o se pedem as condi\xe7\xf5es do par\xe1grafo 2\xba.","Genoc\xeddio com agente ligado ao Brasil, alcance direto.","Quem entra: brasileiro ou domiciliado no Brasil que pratica genoc\xeddio. Efeito: lei brasileira sem condi\xe7\xf5es.")
C.fvG=new B.lF("Inciso II","II - os crimes:","Estes crimes l\xe1 fora s\xf3 respondem aqui se as condi\xe7\xf5es se juntarem.","\xc9 o grupo condicionado: a porta existe, mas tem fechadura.","O inciso II tamb\xe9m alcan\xe7a crime praticado no estrangeiro, mas a aplica\xe7\xe3o da lei brasileira depende das cinco condi\xe7\xf5es cumulativas do par\xe1grafo 2\xba. Faltando uma, a lei brasileira n\xe3o se aplica por este caminho.","Inciso II s\xf3 com as cinco condi\xe7\xf5es do par\xe1grafo 2\xba.","Fun\xe7\xe3o: separar o grupo condicionado. As al\xedneas a a c dizem quais crimes, o par\xe1grafo 2\xba diz quando.")
C.fvu=new B.lF("Inciso II, Al\xednea a","a) que, por tratado ou conven\xe7\xe3o, o Brasil se obrigou a reprimir;","Crime que o Brasil prometeu reprimir por tratado pode responder aqui.","A promessa internacional abre a porta, as condi\xe7\xf5es decidem.","Se um tratado ou conven\xe7\xe3o obriga o Brasil a reprimir aquele crime, ele entra no inciso II. Mas continua sendo grupo condicionado: a lei brasileira s\xf3 se aplica com as cinco condi\xe7\xf5es do par\xe1grafo 2\xba.","Tratado obriga a reprimir, condi\xe7\xf5es do par\xe1grafo 2\xba decidem.","Quem entra: crime coberto por tratado ou conven\xe7\xe3o assumido pelo Brasil. Efeito: alcance condicionado.")
C.fvB=new B.lF("Inciso II, Al\xednea b","b) praticados por brasileiro;","Brasileiro que delinque l\xe1 fora pode responder aqui, com condi\xe7\xf5es.","Ser brasileiro abre a porta, mas n\xe3o dispensa as cinco condi\xe7\xf5es.","O crime praticado por brasileiro no estrangeiro entra no inciso II. Para a lei brasileira se aplicar, ainda precisam se juntar as condi\xe7\xf5es do par\xe1grafo 2\xba, como entrar no Brasil e o fato ser pun\xedvel tamb\xe9m l\xe1 fora.","Autor brasileiro, alcance condicionado ao par\xe1grafo 2\xba.","Quem entra: brasileiro que pratica crime no estrangeiro. Efeito: s\xf3 responde aqui com as cinco condi\xe7\xf5es.")
C.fvF=new B.lF("Inciso II, Al\xednea c","c) praticados em aeronaves ou embarca\xe7\xf5es brasileiras, mercantes ou de propriedade privada, quando em territ\xf3rio estrangeiro e a\xed n\xe3o sejam julgados.","Crime em avi\xe3o ou navio brasileiro l\xe1 fora, sem julgamento l\xe1, pode vir para c\xe1.","Vale para aeronave e embarca\xe7\xe3o mercante ou privada, em territ\xf3rio estrangeiro.","A al\xednea cobre crime praticado em aeronave ou embarca\xe7\xe3o brasileira mercante ou de propriedade privada, quando estiver em territ\xf3rio estrangeiro e l\xe1 n\xe3o for julgado. Mesmo assim, \xe9 inciso II: valem as condi\xe7\xf5es do par\xe1grafo 2\xba.","Aeronave ou embarca\xe7\xe3o brasileira sem julgamento l\xe1, com condi\xe7\xf5es.","Quem entra: crime a bordo, em territ\xf3rio estrangeiro e sem julgamento l\xe1. Se j\xe1 houve julgamento l\xe1, a al\xednea n\xe3o abre.")
C.fvE=new B.lF("Par\xe1grafo 1\xba","\xa7 1\xba Nos casos do inciso I, o agente \xe9 punido segundo a lei brasileira, ainda que absolvido ou condenado no estrangeiro.","No inciso I, nem absolvi\xe7\xe3o l\xe1 fora impede a puni\xe7\xe3o aqui.","Condenado l\xe1 tamb\xe9m n\xe3o impede: a lei brasileira pune de qualquer forma.","O par\xe1grafo 1\xba d\xe1 for\xe7a total ao inciso I. Mesmo que o agente j\xe1 tenha sido absolvido ou condenado no estrangeiro pelo mesmo fato, ele \xe9 punido segundo a lei brasileira. \xc9 o contr\xe1rio do inciso II, onde a absolvi\xe7\xe3o l\xe1 fora bloqueia.","Inciso I pune mesmo com absolvi\xe7\xe3o ou condena\xe7\xe3o l\xe1 fora.","Fun\xe7\xe3o: refor\xe7ar o inciso I e afastar o efeito do julgamento estrangeiro nesses casos.")
C.fvv=new B.lF("Par\xe1grafo 2\xba","\xa7 2\xba Nos casos do inciso II, a aplica\xe7\xe3o da lei brasileira depende do concurso das seguintes condi\xe7\xf5es:","No inciso II, a lei brasileira s\xf3 entra com todas as condi\xe7\xf5es juntas.","S\xe3o cinco condi\xe7\xf5es cumulativas: faltou uma, n\xe3o se aplica.","O par\xe1grafo 2\xba \xe9 a fechadura do inciso II. As al\xedneas a a e listam cinco condi\xe7\xf5es que precisam concorrer ao mesmo tempo. \xc9 aqui que a maioria dos casos do inciso II trava.","Par\xe1grafo 2\xba: cinco condi\xe7\xf5es juntas ou nada.","Fun\xe7\xe3o: condicionar o inciso II. Cada al\xednea \xe9 uma condi\xe7\xe3o, todas obrigat\xf3rias.")
C.fvt=new B.lF("Par\xe1grafo 2\xba, Al\xednea a","a) entrar o agente no territ\xf3rio nacional;","Primeira condi\xe7\xe3o: a pessoa precisa entrar no Brasil.","Sem entrar no territ\xf3rio nacional, a lei brasileira n\xe3o se aplica pelo inciso II.","A entrada do agente no territ\xf3rio nacional \xe9 a condi\xe7\xe3o de abertura do par\xe1grafo 2\xba. Enquanto ele estiver fora, o inciso II n\xe3o produz efeito por este caminho.","Condi\xe7\xe3o 1: entrar no Brasil.","O que pede: presen\xe7a do agente no territ\xf3rio nacional. Sem isso, as outras condi\xe7\xf5es nem s\xe3o examinadas.")
C.fvz=new B.lF("Par\xe1grafo 2\xba, Al\xednea b","b) ser o fato pun\xedvel tamb\xe9m no pa\xeds em que foi praticado;","Segunda condi\xe7\xe3o: o fato tamb\xe9m precisa ser crime l\xe1 fora.","Se no pa\xeds do fato aquilo \xe9 permitido, a lei brasileira n\xe3o alcan\xe7a pelo inciso II.","\xc9 a dupla punibilidade: o fato precisa ser pun\xedvel no Brasil e tamb\xe9m no pa\xeds onde foi praticado. Faltando a punibilidade l\xe1 fora, a condi\xe7\xe3o falha e o inciso II n\xe3o se aplica.","Condi\xe7\xe3o 2: pun\xedvel aqui e l\xe1 fora.","O que pede: crime nos dois pa\xedses. Efeito de faltar: fecha a porta do inciso II.")
C.fvr=new B.lF("Par\xe1grafo 2\xba, Al\xednea c","c) estar o crime inclu\xeddo entre aqueles pelos quais a lei brasileira autoriza a extradi\xe7\xe3o;","Terceira condi\xe7\xe3o: precisa ser crime que admite extradi\xe7\xe3o em tese.","Crime pequeno, que n\xe3o autoriza extradi\xe7\xe3o, fica fora do inciso II.","O crime precisa estar entre aqueles pelos quais a lei brasileira autoriza a extradi\xe7\xe3o. \xc9 um filtro de gravidade: fato leve demais n\xe3o justifica alcan\xe7ar o crime praticado no estrangeiro por este caminho.","Condi\xe7\xe3o 3: crime extradit\xe1vel em tese.","O que pede: crime no rol que autoriza extradi\xe7\xe3o. Sem isso, inciso II n\xe3o se aplica.")
C.fvq=new B.lF("Par\xe1grafo 2\xba, Al\xednea d","d) n\xe3o ter sido o agente absolvido no estrangeiro ou n\xe3o ter a\xed cumprido a pena;","Quarta condi\xe7\xe3o: nada de absolvi\xe7\xe3o ou pena j\xe1 cumprida l\xe1 fora.","Aqui \xe9 o contr\xe1rio do inciso I: julgamento l\xe1 fora bloqueia.","Se o agente j\xe1 foi absolvido no estrangeiro ou j\xe1 cumpriu a pena l\xe1, a condi\xe7\xe3o falha e a lei brasileira n\xe3o se aplica pelo inciso II. Compare com o par\xe1grafo 1\xba, onde isso n\xe3o impede nada.","Condi\xe7\xe3o 4: sem absolvi\xe7\xe3o nem pena cumprida l\xe1.","O que pede: fato ainda n\xe3o resolvido l\xe1 fora. Absolvido ou pena cumprida fecha a porta.")
C.fvn=new B.lF("Par\xe1grafo 2\xba, Al\xednea e","e) n\xe3o ter sido o agente perdoado no estrangeiro ou, por outro motivo, n\xe3o estar extinta a punibilidade, segundo a lei mais favor\xe1vel.","Quinta condi\xe7\xe3o: punibilidade ainda viva, sem perd\xe3o l\xe1 fora.","Perd\xe3o no estrangeiro ou punibilidade extinta encerram o caminho do inciso II.","A \xfaltima condi\xe7\xe3o olha se a punibilidade continua existindo: o agente n\xe3o pode ter sido perdoado no estrangeiro nem estar extinta a punibilidade por outro motivo, segundo a lei mais favor\xe1vel.","Condi\xe7\xe3o 5: punibilidade n\xe3o extinta.","O que pede: punibilidade viva pela lei mais favor\xe1vel. Extinta, o inciso II n\xe3o alcan\xe7a.")
C.fvC=new B.lF("Par\xe1grafo 3\xba","\xa7 3\xba A lei brasileira aplica-se tamb\xe9m ao crime cometido por estrangeiro contra brasileiro fora do Brasil, se, reunidas as condi\xe7\xf5es previstas no par\xe1grafo anterior:","Estrangeiro que atinge brasileiro l\xe1 fora tamb\xe9m pode responder aqui.","Aqui quem liga o caso ao Brasil \xe9 a v\xedtima brasileira.","O par\xe1grafo 3\xba protege a v\xedtima brasileira: crime de estrangeiro contra brasileiro fora do Brasil tamb\xe9m fica sujeito \xe0 lei brasileira, desde que reunidas as condi\xe7\xf5es do par\xe1grafo 2\xba e mais as duas exig\xeancias das al\xedneas a e b.","V\xedtima brasileira l\xe1 fora, com condi\xe7\xf5es e requisi\xe7\xe3o.","Fun\xe7\xe3o: alcan\xe7ar o autor estrangeiro pela v\xedtima brasileira. Sem as condi\xe7\xf5es, n\xe3o se aplica.")
C.fvs=new B.lF("Par\xe1grafo 3\xba, Al\xednea a","a) n\xe3o foi pedida ou foi negada a extradi\xe7\xe3o;","Primeira exig\xeancia: extradi\xe7\xe3o n\xe3o pedida ou negada.","Se a extradi\xe7\xe3o foi pedida e concedida, este caminho n\xe3o \xe9 o usado.","Para o par\xe1grafo 3\xba valer, a extradi\xe7\xe3o do estrangeiro n\xe3o pode ter sido pedida, ou, se pedida, precisa ter sido negada. \xc9 o que justifica julgar aqui em vez de trazer a pessoa para c\xe1 por extradi\xe7\xe3o.","Exig\xeancia 1: extradi\xe7\xe3o n\xe3o pedida ou negada.","O que pede: caminho da extradi\xe7\xe3o fechado ou nem tentado. Sem isso, par\xe1grafo 3\xba n\xe3o abre.")
C.fvD=new B.lF("Par\xe1grafo 3\xba, Al\xednea b","b) houve requisi\xe7\xe3o do Ministro da Justi\xe7a.","Segunda exig\xeancia: o Ministro da Justi\xe7a precisa requisitar.","Sem a requisi\xe7\xe3o, o par\xe1grafo 3\xba n\xe3o se aplica, mesmo com v\xedtima brasileira.","A requisi\xe7\xe3o do Ministro da Justi\xe7a \xe9 a chave final do par\xe1grafo 3\xba. Somada \xe0s condi\xe7\xf5es do par\xe1grafo 2\xba e \xe0 extradi\xe7\xe3o n\xe3o pedida ou negada, ela autoriza aplicar a lei brasileira ao estrangeiro que atingiu brasileiro fora do Brasil.","Exig\xeancia 2: requisi\xe7\xe3o do Ministro da Justi\xe7a.","O que pede: ato do Ministro da Justi\xe7a. \xc9 condi\xe7\xe3o obrigat\xf3ria, n\xe3o detalhe.")
C.a6W=w([C.fvA,C.fvx,C.fvp,C.fvo,C.fvy,C.fvw,C.fvG,C.fvu,C.fvB,C.fvF,C.fvE,C.fvv,C.fvt,C.fvz,C.fvr,C.fvq,C.fvn,C.fvC,C.fvs,C.fvD],A.G("o<lF>"))
C.bqj=new A.ah(58040,"MaterialIcons",!0)
C.buT=new A.a7(C.bqj,16,null,null,null,null)
C.euH=new A.H("Cap\xedtulos",null,null,null,null,null,null,null,null,null,null)
C.aNe=new R.oP(0,C.buT,C.euH,x.jS)
C.bxE=new A.a7(BH.Ez,16,null,null,null,null)
C.egR=new A.H("Miniaturas",null,null,null,null,null,null,null,null,null,null)
C.aNg=new R.oP(1,C.bxE,C.egR,x.jS)
C.caw=w([C.aNe,C.aNg],A.G("o<oP<p>>"))
C.aPb=new B.aQy()
C.cco=w([C.aPb],A.G("o<mT<@>>"))
C.erT=new A.H("Folhear",null,null,null,null,null,null,null,null,null,null)
C.aNh=new R.oP(!0,null,C.erT,x.fg)
C.ehD=new A.H("Rolar",null,null,null,null,null,null,null,null,null,null)
C.aNj=new R.oP(!1,null,C.ehD,x.fg)
C.chN=w([C.aNh,C.aNj],A.G("o<oP<C>>"))
C.ao9=new B.qa("unknown",0,"unknown")
C.dvQ=new B.qa("xyz",1,"xyz")
C.dvJ=new B.qa("fit",2,"fit")
C.dvN=new B.qa("fith",3,"fitH")
C.dvP=new B.qa("fitv",4,"fitV")
C.dvO=new B.qa("fitr",5,"fitR")
C.dvK=new B.qa("fitb",6,"fitB")
C.dvL=new B.qa("fitbh",7,"fitBH")
C.dvM=new B.qa("fitbv",8,"fitBV")
C.cp_=w([C.ao9,C.dvQ,C.dvJ,C.dvN,C.dvP,C.dvO,C.dvK,C.dvL,C.dvM],A.G("o<qa>"))
C.aM1=new A.bt(0,D.am,D.y0,D.hI,32)
C.abM=w([C.aM1],x.V)
C.cXI=w(["N\xe3o h\xe1 crime: resultado proibido sem a base legal exigida.","Sem lei anterior: a lei precisa existir antes do fato.","Que o defina: a lei precisa descrever a conduta como crime."],x.s)
C.dB1=new E.hr("Primeira trava","Sem lei anterior, sem crime","A conduta s\xf3 pode ser tratada como crime se uma lei anterior ao fato j\xe1 a definia como crime. Lei nova n\xe3o volta no tempo para prejudicar.",C.cXI,"",B8.a3B,D.u,null,D.u)
C.cC6=w(["N\xe3o h\xe1 pena: sem base legal pr\xe9via, n\xe3o h\xe1 puni\xe7\xe3o penal.","Sem pr\xe9via comina\xe7\xe3o legal: a pena precisa estar prevista em lei antes do fato."],x.s)
C.dB8=new E.hr("Segunda trava","Sem previs\xe3o anterior, sem pena","N\xe3o basta a conduta ser crime. A pena aplic\xe1vel tamb\xe9m precisa estar prevista em lei antes do fato, com seus limites.",C.cC6,"",D.c8,D.u,null,D.u)
C.clS=w(["Quando o fato aconteceu: marque a data da a\xe7\xe3o ou da omiss\xe3o.","A lei j\xe1 definia aquilo como crime: se a defini\xe7\xe3o veio depois, o fato anterior n\xe3o vira crime por essa lei nova.","A pena j\xe1 estava prevista: confira a pena e os limites que existiam na data do fato.","S\xf3 ent\xe3o o juiz aplica: o juiz interpreta e aplica a lei ao caso concreto, sem criar crime nem pena."],x.s)
C.dB4=new E.hr("Como conferir um caso","Data, defini\xe7\xe3o, pena e aplica\xe7\xe3o","A confer\xeancia segue a ordem do tempo, sem pular etapa.",C.clS,"",D.k8,D.u,null,D.u)
C.czW=w(["O que precisa existir antes: lei definindo o crime e prevendo a pena.","Antes de qu\xea: antes da a\xe7\xe3o ou da omiss\xe3o da pessoa.","Lei nova mais grave alcan\xe7a fato antigo: n\xe3o, isso violaria a anterioridade do art. 1\xba.","Lei nova mais favor\xe1vel pode alcan\xe7ar: pode, pela regra do art. 2\xba do C\xf3digo Penal."],x.s)
C.dB0=new E.hr("Pergunta e resposta","Quem define crime e pena?","A lei. O juiz aplica, n\xe3o cria.",C.czW,"",D.uZ,D.u,null,D.u)
C.brx=new A.ah(61698,"MaterialIcons",!1)
C.dB_=new E.hr("Lei nova favor\xe1vel","E se a lei nova ajudar a pessoa?","A\xed entra o art. 2\xba do C\xf3digo Penal: lei posterior que descriminaliza a conduta ou favorece a pessoa pode alcan\xe7ar fatos anteriores. O art. 1\xba impede a volta prejudicial, n\xe3o o benef\xedcio legal.",D.u,"",C.brx,D.u,null,D.u)
C.dB5=new E.hr("Liga\xe7\xf5es diretas","Constitui\xe7\xe3o e artigos vizinhos","Constitui\xe7\xe3o, art. 5\xba, XXXIX, repete a legalidade penal. C\xf3digo Penal, art. 2\xba, trata da lei posterior favor\xe1vel. O art. 3\xba cuida da lei excepcional ou tempor\xe1ria.",D.u,"",Ap.EC,D.u,null,D.u)
C.csj=w([C.dB1,C.dB8,C.dB4,C.dB0,C.dB_,C.dB5],x.U)
C.bro=new A.ah(61574,"MaterialIcons",!0)
C.dBa=new E.hr("Cena 1","Brasileiro furta no exterior e volta","Cai no inciso II, al\xednea b. Se o furto tamb\xe9m \xe9 pun\xedvel l\xe1, o crime \xe9 extradit\xe1vel em tese, ele n\xe3o foi absolvido nem cumpriu pena l\xe1 e a punibilidade n\xe3o est\xe1 extinta, a lei brasileira alcan\xe7a o fato.",D.u,"",C.bro,D.u,null,D.u)
C.dAY=new E.hr("Cena 2","Atentado contra o Presidente, l\xe1 fora","Cai no inciso I, al\xednea a. A lei brasileira alcan\xe7a direto, e pelo par\xe1grafo 1\xba mesmo que haja absolvi\xe7\xe3o ou condena\xe7\xe3o no estrangeiro.",D.u,"",D.er,D.u,null,D.u)
C.dB2=new E.hr("Cena 3","Estrangeiro atinge brasileiro, l\xe1 fora","Cai no par\xe1grafo 3\xba. Precisa das condi\xe7\xf5es do par\xe1grafo 2\xba, de a extradi\xe7\xe3o n\xe3o ter sido pedida ou ter sido negada e da requisi\xe7\xe3o do Ministro da Justi\xe7a.",D.u,"",C.a3P,D.u,null,D.u)
C.dAX=new E.hr("Cena 4","Crime em navio brasileiro privado","Embarca\xe7\xe3o brasileira mercante ou privada, em territ\xf3rio estrangeiro e sem julgamento l\xe1: inciso II, al\xednea c, ainda dependendo das condi\xe7\xf5es do par\xe1grafo 2\xba.",D.u,"",C.a3G,D.u,null,D.u)
C.bqT=new A.ah(61041,"MaterialIcons",!1)
C.dAW=new E.hr("A pergunta que decide","Localize a cena antes de responder","\xc9 inciso I, inciso II ou par\xe1grafo 3\xba? S\xf3 depois confira se as condi\xe7\xf5es daquele grupo est\xe3o completas.",D.u,"",C.bqT,D.u,null,D.u)
C.csB=w([C.dBa,C.dAY,C.dB2,C.dAX,C.dAW],x.U)
C.cwc=w(["Importante","Revisar","Prova","D\xfavida"],x.s)
C.dwd=new B.QB(0,"none")
C.dwe=new B.QB(1,"clockwise90")
C.dwf=new B.QB(2,"clockwise180")
C.dwg=new B.QB(3,"clockwise270")
C.cwF=w([C.dwd,C.dwe,C.dwf,C.dwg],A.G("o<QB>"))
C.cxS=w(["cpc","cp"],x.s)
C.adr=w([],x.gA)
C.lB=w([],x.Z)
C.G7=w([],x.n)
C.QI=w([],x.oG)
C.cBp=w([],x.G)
C.adA=w([],x.d)
C.cB1=w([],x.dg)
C.pG=w([],x.R)
C.QQ=w([],A.G("o<C>"))
C.cB0=w([],x.gC)
C.adz=w([],x.bR)
C.cB2=w([],x.aF)
C.cC1=w(["codigo-penal","cp"],x.s)
C.cEL=w(["high","medium","default"],x.s)
C.dvT=new B.on(0,0,"ansi")
C.dw1=new B.on(1,1,"default_")
C.dw5=new B.on(2,2,"symbol")
C.dvU=new B.on(128,3,"shiftJis")
C.dvV=new B.on(129,4,"hangul")
C.dvW=new B.on(134,5,"gb2312")
C.dvX=new B.on(136,6,"chineseBig5")
C.dvY=new B.on(161,7,"greek")
C.dvZ=new B.on(163,8,"vietnamese")
C.dw_=new B.on(177,9,"hebrew")
C.dw0=new B.on(178,10,"arabic")
C.dw2=new B.on(204,11,"cyrillic")
C.dw3=new B.on(222,12,"thai")
C.dw4=new B.on(238,13,"easternEuropean")
C.cES=w([C.dvT,C.dw1,C.dw5,C.dvU,C.dvV,C.dvW,C.dvX,C.dvY,C.dvZ,C.dw_,C.dw0,C.dw2,C.dw3,C.dw4],A.G("o<on>"))
C.cKQ=w(["cp","codigo-penal"],x.s)
C.aZE=new A.E(1,0.9411764705882353,0.2196078431372549,0.3607843137254902,D.p)
C.aZf=new A.E(1,1,0.6901960784313725,0.1803921568627451,D.p)
C.aZh=new A.E(1,0.49019607843137253,0.4196078431372549,0.9490196078431372,D.p)
C.cLS=w([C.aZE,C.aZf,Bk.a_T,C.aZh],x.W)
C.dyR=new B.BU("Art. 1","Anterioridade da lei","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-1.mp3","Pode haver crime sem lei anterior?","Nao. Crime e pena exigem lei anterior.")
C.dyP=new B.BU("Art. 4","Tempo do crime","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-4.mp3","Qual momento conta como tempo do crime?","O momento da acao ou da omissao.")
C.dyN=new B.BU("Art. 5","Territorialidade","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-5.mp3","Qual lei vale para crime no Brasil?","A lei brasileira, respeitados tratados internacionais.")
C.dyM=new B.BU("Art. 6","Lugar do crime","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-6.mp3","Onde o crime e considerado praticado?","Onde ocorreu a acao ou omissao e onde se produziu o resultado.")
C.dyQ=new B.BU("Art. 14","Crime consumado e tentado","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-14.mp3","Quando o crime e tentado?","Quando a execucao comeca e nao se consuma por circunstancias alheias a vontade do agente.")
C.dyO=new B.BU("Art. 121","Homic\xeddio","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-121.mp3","Qual e a pena base do homicidio simples?","Reclusao de seis a vinte anos.")
C.dyS=new B.BU("Art. 155","Furto","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-155.mp3","O que e furto?","Subtrair coisa alheia movel, para si ou para outrem.")
C.afQ=w([C.dyR,C.dyP,C.dyN,C.dyM,C.dyQ,C.dyO,C.dyS],A.G("o<BU>"))
C.cr7=w(["Janeiro: a pessoa vende o produto X, ainda sem lei definindo isso como crime.","Fevereiro: a lei nova \xe9 publicada e entra em vigor, definindo a conduta como crime, com pena prevista.","Depois: tentam punir o fato de janeiro, mas n\xe3o pode, porque a lei de fevereiro n\xe3o \xe9 anterior ao fato."],x.s)
C.bsh=new A.ah(62532,"MaterialIcons",!1)
C.dAZ=new E.hr("Linha do tempo","Janeiro, fevereiro e depois","A data do fato decide qual lei pode alcan\xe7ar a conduta.",C.cr7,"",C.bsh,D.u,null,D.u)
C.brj=new A.ah(61485,"MaterialIcons",!1)
C.dB9=new E.hr("Fato em janeiro","N\xe3o pode ser punido pela lei de fevereiro","Quando a pessoa agiu, ainda n\xe3o havia lei anterior definindo a conduta como crime.",D.u,"",C.brj,D.u,null,D.u)
C.dB3=new E.hr("Fato depois da lei","A\xed sim pode responder","Se a pessoa pratica a conduta depois que a lei j\xe1 est\xe1 vigente, pode responder pelo crime e pela pena previstos nela.",D.u,"",B9.Ey,D.u,null,D.u)
C.dB7=new E.hr("Pena que aumenta depois","E se s\xf3 a pena aumentar depois?","A pena maior nova n\xe3o alcan\xe7a o fato antigo para prejudicar a pessoa. Vale a previs\xe3o que j\xe1 existia quando a conduta foi praticada, salvo lei posterior mais favor\xe1vel, na regra do art. 2\xba.",D.u,"",G.P6,D.u,null,D.u)
C.cSw=w([C.dAZ,C.dB9,C.dB3,C.dB7],x.U)
C.aMi=new A.bt(0,D.am,D.iI,D.hI,24)
C.cVm=w([C.aMi],x.V)
C.dek={"rgba(234, 179, 8, 0.55)":0,"rgba(34, 197, 94, 0.55)":1,"rgba(59, 130, 246, 0.55)":2,"rgba(236, 72, 153, 0.55)":3,"rgba(249, 115, 22, 0.55)":4}
C.d0y=new A.a4(C.dek,["amarelo","verde","azul","rosa","laranja"],x.l)
C.c5=new B.Gy(1,"regra")
C.daJ=new B.bg("processo civil ser\xe1 ordenado, disciplinado e interpretado",C.c5,C.av,"Os tr\xeas verbos mandam no artigo inteiro: o processo \xe9 organizado, disciplinado e interpretado seguindo a Constitui\xe7\xe3o, nunca solto dela.")
C.cl=new B.Gy(2,"condicao")
C.dbq=new B.bg("conforme os valores e as normas fundamentais",C.cl,C.av,"Conforme \xe9 a condi\xe7\xe3o de leitura: regra do CPC que fere valor ou norma fundamental da Constitui\xe7\xe3o n\xe3o se aplica daquele jeito.")
C.cv=new B.Gy(0,"termoChave")
C.dbm=new B.bg("normas fundamentais",C.cv,C.bI,"S\xe3o as normas da base da Constitui\xe7\xe3o que sustentam o processo, como ser ouvido, se defender e ser tratado com igualdade.")
C.daz=new B.bg("Constitui\xe7\xe3o da Rep\xfablica Federativa do Brasil",C.cv,C.av,"A Constitui\xe7\xe3o \xe9 a r\xe9gua maior. O CPC n\xe3o manda sozinho, ele \xe9 lido debaixo dela.")
C.ey=new B.Gy(5,"alcance")
C.dbK=new B.bg("observando-se as disposi\xe7\xf5es deste C\xf3digo",C.ey,C.bI,"Constitui\xe7\xe3o primeiro, sem apagar o CPC: as regras do pr\xf3prio C\xf3digo continuam valendo dentro da r\xe9gua constitucional.")
C.cf9=w([C.daJ,C.dbq,C.dbm,C.daz,C.dbK],x.n)
C.daX=new B.bg("processo come\xe7a",C.c5,C.av,"A primeira metade da regra diz quem d\xe1 o primeiro passo para o processo nascer.")
C.d9S=new B.bg("iniciativa da parte",C.cv,C.av,"Quem quer o processo \xe9 que entra com a a\xe7\xe3o. O juiz n\xe3o inventa processo por conta pr\xf3pria.")
C.lS=new B.Gy(4,"efeito")
C.dbT=new B.bg("se desenvolve",C.lS,C.bI,"Depois de nascer, o processo anda etapa por etapa at\xe9 a decis\xe3o, sem ficar parado esperando pedido a cada movimento.")
C.d9i=new B.bg("impulso oficial",C.cv,C.av,"Impulso oficial \xe9 o juiz tocando o processo aberto: manda citar, marca audi\xeancia, organiza prazos e decide dentro do pedido.")
C.eV=new B.Gy(3,"excecao")
C.d9e=new B.bg("salvo as exce\xe7\xf5es previstas em lei",C.eV,C.av,"Salvo abre a exce\xe7\xe3o: s\xf3 nos casos que a pr\xf3pria lei autoriza \xe9 que o juiz pode come\xe7ar ou agir sem pedido da parte.")
C.d9n=new B.bg("exce\xe7\xf5es previstas em lei",C.cl,C.bI,"A exce\xe7\xe3o precisa estar escrita em lei. Sem previs\xe3o legal, vale a regra: parte come\xe7a, juiz toca.")
C.cLz=w([C.daX,C.d9S,C.dbT,C.d9i,C.d9e,C.d9n],x.n)
C.d9F=new B.bg("N\xe3o se excluir\xe1",C.c5,C.av,"A regra fecha a porta da recusa: direito amea\xe7ado ou machucado n\xe3o fica sem juiz para olhar.")
C.daC=new B.bg("aprecia\xe7\xe3o jurisdicional",C.cv,C.av,"Aprecia\xe7\xe3o jurisdicional \xe9 o juiz examinar o caso. \xc9 o nome t\xe9cnico da porta aberta do Judici\xe1rio.")
C.d9p=new B.bg("amea\xe7a ou les\xe3o a direito",C.cl,C.av,"Amea\xe7a j\xe1 basta, n\xe3o precisa esperar o preju\xedzo acontecer. Les\xe3o \xe9 o direito j\xe1 atingido, amea\xe7a \xe9 o risco dele ser atingido.")
C.dau=new B.bg("permitida a arbitragem",C.c5,C.bI,"Arbitragem \xe9 caminho oficial fora do juiz: as partes escolhem um \xe1rbitro para decidir, nos casos que a lei permite.")
C.dbj=new B.bg("na forma da lei",C.cl,C.bI,"A arbitragem n\xe3o vale de qualquer jeito. Ela precisa seguir a forma e os limites da lei dela.")
C.d9G=new B.bg("Estado promover\xe1",C.c5,C.bI,"O Estado tem o dever de empurrar a solu\xe7\xe3o conversada, n\xe3o s\xf3 de julgar briga pronta.")
C.db2=new B.bg("sempre que poss\xedvel",C.cl,C.bI,"Acordo \xe9 o caminho preferido quando cabe no caso. Quando n\xe3o \xe9 poss\xedvel, o processo segue para a decis\xe3o do juiz.")
C.dbx=new B.bg("solu\xe7\xe3o consensual dos conflitos",C.cv,C.av,"Consensual \xe9 resolvido em acordo entre as partes, com ajuda de conciliador ou mediador, e o acordo vale como decis\xe3o cobr\xe1vel.")
C.d9j=new B.bg("concilia\xe7\xe3o, a media\xe7\xe3o e outros m\xe9todos de solu\xe7\xe3o consensual de conflitos",C.cv,C.bI,"Concilia\xe7\xe3o e media\xe7\xe3o s\xe3o os dois m\xe9todos nomeados, e a lei deixa a porta aberta para outros m\xe9todos de acordo.")
C.d8P=new B.bg("dever\xe3o ser estimulados",C.c5,C.bI,"N\xe3o \xe9 favor: ju\xedzes, advogados, defensores e Minist\xe9rio P\xfablico devem estimular o acordo de verdade.")
C.d9J=new B.bg("inclusive no curso do processo judicial",C.ey,C.av,"O alcance vai at\xe9 dentro do processo j\xe1 aberto: mesmo com a a\xe7\xe3o andando, o acordo continua sendo estimulado.")
C.cyj=w([C.d9F,C.daC,C.d9p,C.dau,C.dbj,C.d9G,C.db2,C.dbx,C.d9j,C.d8P,C.d9J],x.n)
C.dbO=new B.bg("partes t\xeam o direito de obter",C.c5,C.av,"N\xe3o \xe9 favor do Judici\xe1rio: obter a solu\xe7\xe3o completa \xe9 direito das partes, dos dois lados.")
C.daa=new B.bg("prazo razo\xe1vel",C.cv,C.av,"Tempo justo, sem pressa que atropela a defesa e sem eternidade que faz o direito perder o sentido.")
C.d96=new B.bg("solu\xe7\xe3o integral do m\xe9rito",C.cv,C.av,"Integral \xe9 o pedido inteiro decidido, sem deixar peda\xe7o do m\xe9rito para depois sem resposta.")
C.dar=new B.bg("inclu\xedda a atividade satisfativa",C.lS,C.av,"Ganhar no papel n\xe3o basta: a solu\xe7\xe3o inclui receber de verdade, com a atividade que entrega o bem da vida.")
C.dbn=new B.bg("atividade satisfativa",C.cl,C.bI,"Satisfativa \xe9 a etapa que satisfaz o direito na pr\xe1tica, como entregar a casa, pagar o valor ou cumprir a obriga\xe7\xe3o.")
C.co6=w([C.dbO,C.daa,C.d96,C.dar,C.dbn],x.n)
C.daS=new B.bg("Aquele que de qualquer forma participa do processo",C.ey,C.av,"O alcance \xe9 total: autor, r\xe9u, advogado, testemunha, perito e juiz. De qualquer forma participa, de qualquer forma deve boa-f\xe9.")
C.daA=new B.bg("deve comportar-se",C.c5,C.av,"N\xe3o \xe9 conselho, \xe9 dever. O comportamento dentro do processo \xe9 obrigado a seguir a boa-f\xe9 do come\xe7o ao fim.")
C.d9q=new B.bg("de acordo com a boa-f\xe9",C.cv,C.av,"Boa-f\xe9 aqui \xe9 honestidade e lealdade na conduta: sem mentira, sem documento escondido, sem atraso de prop\xf3sito e sem voltar atr\xe1s depois de criar confian\xe7a.")
C.dbG=new B.bg("boa-f\xe9",C.lS,C.bI,"Quem quebra a boa-f\xe9 pode ter o ato anulado, pagar multa por litig\xe2ncia de m\xe1-f\xe9 e indenizar o preju\xedzo causado.")
C.cb2=w([C.daS,C.daA,C.d9q,C.dbG],x.n)
C.d8T=new B.bg("Todos os sujeitos do processo",C.ey,C.av,"Todos mesmo: juiz, autor, r\xe9u, advogados, Minist\xe9rio P\xfablico e auxiliares da Justi\xe7a. Ningu\xe9m assiste de camarote.")
C.d9b=new B.bg("devem cooperar entre si",C.c5,C.av,"Cooperar \xe9 dever, n\xe3o favor. Cada um faz a sua parte para o caso andar direito, sem abrir m\xe3o da pr\xf3pria defesa.")
C.d9R=new B.bg("tempo razo\xe1vel",C.cl,C.av,"A decis\xe3o precisa chegar em dura\xe7\xe3o justa: sem pressa que atropela a defesa e sem demora que faz o direito perder o sentido.")
C.dbA=new B.bg("decis\xe3o de m\xe9rito",C.cv,C.av,"M\xe9rito \xe9 o fundo do pedido, quem tem raz\xe3o na briga de verdade. A coopera\xe7\xe3o existe para o juiz decidir isso, e n\xe3o s\xf3 quest\xf5es de forma.")
C.db1=new B.bg("justa e efetiva",C.lS,C.av,"Justa no caso concreto e efetiva na vida real: pagamento, entrega ou cumprimento acontecendo de verdade, n\xe3o s\xf3 no papel.")
C.cOS=w([C.d8T,C.d9b,C.d9R,C.dbA,C.db1],x.n)
C.dbF=new B.bg("\xc9 assegurada \xe0s partes",C.c5,C.av,"Paridade \xe9 direito assegurado aos dois lados, n\xe3o favor do juiz. Autor e r\xe9u jogam com as mesmas chances.")
C.d9s=new B.bg("paridade de tratamento",C.cv,C.av,"Igualdade de oportunidades ao longo de todo o processo, sem privil\xe9gio criado pelo juiz para um dos lados.")
C.d94=new B.bg("exerc\xedcio de direitos e faculdades processuais",C.ey,C.bI,"Pedir prova, juntar documento, recorrer e ser ouvido s\xe3o oportunidades dos dois lados, nas mesmas condi\xe7\xf5es.")
C.dax=new B.bg("meios de defesa",C.ey,C.av,"Cada parte conhece os argumentos e as provas do outro e tem prazo real para responder antes da decis\xe3o.")
C.db6=new B.bg("\xf4nus, aos deveres e \xe0 aplica\xe7\xe3o de san\xe7\xf5es processuais",C.ey,C.bI,"A mesma r\xe9gua vale para quem deve provar, cumprir prazo ou pagar multa. Diferen\xe7a s\xf3 quando a pr\xf3pria lei prev\xea para equilibrar for\xe7as desiguais.")
C.daQ=new B.bg("competindo ao juiz zelar",C.c5,C.av,"Zelar \xe9 tarefa ativa do juiz: ele garante a paridade e impede a decis\xe3o de surpresa.")
C.daE=new B.bg("efetivo contradit\xf3rio",C.cv,C.av,"Contradit\xf3rio de verdade: saber o que o outro lado apresentou e poder responder antes de o juiz decidir.")
C.ctI=w([C.dbF,C.d9s,C.d94,C.dax,C.db6,C.daQ,C.daE],x.n)
C.dbH=new B.bg("Ao aplicar o ordenamento jur\xeddico",C.cl,C.bI,"O juiz aplica o conjunto das leis ao caso concreto. O art. 8 orienta esse momento, n\xe3o cria regra fora da lei.")
C.d97=new B.bg("o juiz atender\xe1",C.c5,C.av,"Atender\xe1 \xe9 dever: fins sociais, bem comum e dignidade entram obrigatoriamente na decis\xe3o.")
C.daM=new B.bg("fins sociais",C.cv,C.av,"A decis\xe3o olha o efeito na sociedade, al\xe9m da briga dos dois lados, sem premiar abuso nem criar injusti\xe7a coletiva.")
C.d9c=new B.bg("exig\xeancias do bem comum",C.cv,C.bI,"O interesse de todos pesa na aplica\xe7\xe3o da lei, junto com o interesse das partes do processo.")
C.d9X=new B.bg("resguardando e promovendo a dignidade da pessoa humana",C.c5,C.av,"Nenhuma decis\xe3o esmaga a pessoa: o m\xednimo para viver com dignidade, como moradia, alimenta\xe7\xe3o e sal\xe1rio de subsist\xeancia, fica protegido.")
C.daj=new B.bg("proporcionalidade",C.cl,C.av,"A medida do juiz cabe no tamanho do problema: nem fraca a ponto de n\xe3o resolver, nem pesada a ponto de punir al\xe9m do necess\xe1rio.")
C.d98=new B.bg("razoabilidade",C.cl,C.bI,"Bom senso no caso concreto, fugindo da decis\xe3o absurda que a letra fria produziria sem olhar as circunst\xe2ncias reais.")
C.db3=new B.bg("legalidade",C.cl,C.av,"O juiz continua preso \xe0 lei. Fins sociais e dignidade orientam a aplica\xe7\xe3o, nunca substituem a lei pela vontade do juiz.")
C.dba=new B.bg("publicidade",C.cl,C.bI,"Decis\xe3o \xe0s claras, fundamentada e acess\xedvel \xe0s partes, ressalvados os casos de segredo de justi\xe7a previstos em lei.")
C.da4=new B.bg("efici\xeancia",C.lS,C.bI,"Resolver sem desperd\xedcio de tempo, dinheiro e atos in\xfateis, mantendo defesa e contradit\xf3rio.")
C.crh=w([C.dbH,C.d97,C.daM,C.d9c,C.d9X,C.daj,C.d98,C.db3,C.dba,C.da4],x.n)
C.d9V=new B.bg("N\xe3o se proferir\xe1 decis\xe3o contra uma das partes",C.c5,C.av,"A proibi\xe7\xe3o mira a decis\xe3o que prejudica uma das partes. \xc9 contra ela que a oitiva pr\xe9via protege.")
C.daD=new B.bg("sem que ela seja previamente ouvida",C.cl,C.av,"Previamente \xe9 antes da decis\xe3o, com chance real de responder e provar. Ouvir depois n\xe3o cumpre a regra, fora das exce\xe7\xf5es.")
C.d9g=new B.bg("O disposto no caput n\xe3o se aplica",C.eV,C.av,"Aqui abre a lista fechada de tr\xeas situa\xe7\xf5es em que a decis\xe3o pode sair antes da oitiva.")
C.daO=new B.bg("\xe0 tutela provis\xf3ria de urg\xeancia",C.eV,C.av,"Quando esperar a resposta pode causar dano grave, o juiz decide na hora e ouve a outra parte logo depois.")
C.d92=new B.bg("\xe0s hip\xf3teses de tutela da evid\xeancia previstas no art. 311, incisos II e III",C.eV,C.av,"S\xf3 dois incisos do art. 311: abuso de defesa ou prop\xf3sito protelat\xf3rio, e devolu\xe7\xe3o de bem com prova documental de dep\xf3sito. As outras hip\xf3teses de evid\xeancia exigem oitiva pr\xe9via.")
C.d9I=new B.bg("\xe0 decis\xe3o prevista no art. 701",C.eV,C.av,"\xc9 o mandado inicial da a\xe7\xe3o monit\xf3ria, de pagamento, entrega ou cumprimento. O r\xe9u se defende depois, por embargos.")
C.c5J=w([C.d9V,C.daD,C.d9g,C.daO,C.d92,C.d9I],x.n)
C.d9k=new B.bg("O juiz n\xe3o pode decidir",C.c5,C.av,"Proibi\xe7\xe3o direta ao julgador: fundamento n\xe3o debatido n\xe3o sustenta decis\xe3o.")
C.da8=new B.bg("em grau algum de jurisdi\xe7\xe3o",C.ey,C.av,"Vale no primeiro grau, na apela\xe7\xe3o e nos tribunais superiores. Nenhum julgador pode surpreender as partes.")
C.daT=new B.bg("com base em fundamento",C.cv,C.av,"Fundamento \xe9 a raz\xe3o de decidir, fato, prova, lei ou interpreta\xe7\xe3o que sustenta o resultado.")
C.d9O=new B.bg("n\xe3o se tenha dado \xe0s partes oportunidade de se manifestar",C.cl,C.av,"A oportunidade precisa ser sobre aquele fundamento espec\xedfico, com prazo e meio reais para falar antes da decis\xe3o.")
C.d9w=new B.bg("ainda que se trate de mat\xe9ria sobre a qual deva decidir de of\xedcio",C.ey,C.av,"Mesmo a quest\xe3o que o juiz conhece sozinho, sem pedido, n\xe3o pode entrar de surpresa na decis\xe3o. Conhecer de of\xedcio pode, surpreender n\xe3o.")
C.cfQ=w([C.d9k,C.da8,C.daT,C.d9O,C.d9w],x.n)
C.d9f=new B.bg("Todos os julgamentos dos \xf3rg\xe3os do Poder Judici\xe1rio ser\xe3o p\xfablicos",C.c5,C.av,"Porta aberta \xe9 a regra: qualquer pessoa pode assistir ao julgamento e fiscalizar a Justi\xe7a trabalhando.")
C.daZ=new B.bg("fundamentadas todas as decis\xf5es",C.c5,C.av,"Toda decis\xe3o escreve os motivos de fato e de direito, enfrentando os argumentos capazes de mudar a conclus\xe3o.")
C.dbk=new B.bg("sob pena de nulidade",C.lS,C.av,"Decis\xe3o sem fundamento cai. N\xe3o \xe9 detalhe de estilo, \xe9 defeito grave que obriga a refazer.")
C.dab=new B.bg("Nos casos de segredo de justi\xe7a",C.eV,C.av,"A exce\xe7\xe3o protege intimidade, como em muitos casos de fam\xedlia. Fecha a porta para o p\xfablico, sem dispensar o fundamento.")
C.d9W=new B.bg("pode ser autorizada a presen\xe7a somente das partes, de seus advogados, de defensores p\xfablicos ou do Minist\xe9rio P\xfablico",C.ey,C.bI,"A lista de quem pode estar na sala \xe9 fechada: partes, advogados, defensores p\xfablicos e Minist\xe9rio P\xfablico. P\xfablico em geral fica de fora.")
C.cJl=w([C.d9f,C.daZ,C.dbk,C.dab,C.d9W],x.n)
C.d9x=new B.bg("atender\xe3o, preferencialmente, \xe0 ordem cronol\xf3gica de conclus\xe3o",C.c5,C.av,"A fila conta da conclus\xe3o, quando o processo ficou pronto para decis\xe3o. Preferencialmente mostra que existem exclus\xf5es escritas na pr\xf3pria regra.")
C.db8=new B.bg("para proferir senten\xe7a ou ac\xf3rd\xe3o",C.ey,C.bI,"A ordem vale para a senten\xe7a do juiz e para o ac\xf3rd\xe3o do tribunal.")
C.dbC=new B.bg("A lista de processos aptos a julgamento dever\xe1 estar permanentemente \xe0 disposi\xe7\xe3o para consulta p\xfablica em cart\xf3rio e na rede mundial de computadores",C.c5,C.av,"A fila \xe9 p\xfablica e permanente: qualquer pessoa consulta em cart\xf3rio e na internet e confere o lugar do processo.")
C.dbb=new B.bg("Est\xe3o exclu\xeddos da regra do caput",C.eV,C.av,"Aqui abre a lista dos nove grupos que podem ser julgados fora da ordem cronol\xf3gica.")
C.d9U=new B.bg("as senten\xe7as proferidas em audi\xeancia, homologat\xf3rias de acordo ou de improced\xeancia liminar do pedido",C.eV,C.bI,"Decis\xf5es que nascem prontas: senten\xe7a na audi\xeancia, acordo homologado e pedido manifestamente improcedente julgado de in\xedcio.")
C.d8Y=new B.bg("o julgamento de processos em bloco para aplica\xe7\xe3o de tese jur\xeddica firmada em julgamento de casos repetitivos",C.eV,C.bI,"Definida a tese dos repetitivos, muitos processos iguais s\xe3o decididos de uma vez, fora da fila individual.")
C.dbM=new B.bg("o julgamento de recursos repetitivos ou de incidente de resolu\xe7\xe3o de demandas repetitivas",C.eV,C.bI,"O julgamento que firma a tese para muitos casos iguais tamb\xe9m fica fora da ordem comum.")
C.da3=new B.bg("as decis\xf5es proferidas com base nos arts. 485 e 932",C.eV,C.bI,"Decis\xf5es de extin\xe7\xe3o sem m\xe9rito e decis\xf5es do relator nos tribunais n\xe3o esperam a fila da senten\xe7a ou do ac\xf3rd\xe3o.")
C.d9u=new B.bg("o julgamento de embargos de declara\xe7\xe3o",C.eV,C.bI,"Embargos que pedem esclarecimento de obscuridade, contradi\xe7\xe3o ou omiss\xe3o s\xe3o julgados fora da ordem.")
C.d9T=new B.bg("o julgamento de agravo interno",C.eV,C.bI,"O recurso contra decis\xe3o do relator, julgado pelo colegiado, tamb\xe9m fica fora da fila.")
C.da5=new B.bg("as prefer\xeancias legais e as metas estabelecidas pelo Conselho Nacional de Justi\xe7a",C.eV,C.av,"Prioridade que a lei d\xe1 a certas pessoas ou causas, e metas do CNJ, passam na frente da ordem comum.")
C.dav=new B.bg("os processos criminais, nos \xf3rg\xe3os jurisdicionais que tenham compet\xeancia penal",C.eV,C.bI,"Na vara ou \xf3rg\xe3o que tamb\xe9m julga crime, o processo criminal n\xe3o segue a fila civil do caput.")
C.daG=new B.bg("a causa que exija urg\xeancia no julgamento, assim reconhecida por decis\xe3o fundamentada",C.eV,C.av,"Urg\xeancia fura a fila, mas precisa ser reconhecida em decis\xe3o com motivos escritos. Pressa alegada sem fundamento n\xe3o basta.")
C.daB=new B.bg("respeitar-se-\xe1 a ordem cronol\xf3gica das conclus\xf5es entre as prefer\xeancias legais",C.c5,C.bI,"Entre os preferenciais tamb\xe9m h\xe1 fila: lista pr\xf3pria, respeitando a cronologia das conclus\xf5es de cada um.")
C.daL=new B.bg("o requerimento formulado pela parte n\xe3o altera a ordem cronol\xf3gica para a decis\xe3o",C.c5,C.av,"Pedido de pressa n\xe3o compra lugar. Depois de entrar na lista, a posi\xe7\xe3o fica protegida.")
C.daN=new B.bg("exceto quando implicar a reabertura da instru\xe7\xe3o ou a convers\xe3o do julgamento em dilig\xeancia",C.eV,C.bI,"S\xf3 sai da fila o processo que precisa voltar a produzir prova ou cumprir dilig\xeancia antes de decidir.")
C.daF=new B.bg("o processo retornar\xe1 \xe0 mesma posi\xe7\xe3o em que anteriormente se encontrava na lista",C.lS,C.av,"Depois da dilig\xeancia ou da instru\xe7\xe3o reaberta, o processo volta exatamente ao lugar que ocupava. N\xe3o vai para o fim.")
C.dbQ=new B.bg("Ocupar\xe1 o primeiro lugar na lista",C.lS,C.av,"Primeiro lugar \xe9 o pr\xeamio de quem j\xe1 esperou e teve a decis\xe3o anulada, ou volta para reexame na hip\xf3tese do art. 1.040, inciso II.")
C.dbP=new B.bg("tiver sua senten\xe7a ou ac\xf3rd\xe3o anulado, salvo quando houver necessidade de realiza\xe7\xe3o de dilig\xeancia ou de complementa\xe7\xe3o da instru\xe7\xe3o",C.cl,C.bI,"Senten\xe7a ou ac\xf3rd\xe3o anulado volta ao primeiro lugar, a menos que precise de dilig\xeancia ou de completar a prova antes.")
C.d9P=new B.bg("se enquadrar na hip\xf3tese do art. 1.040, inciso II",C.cl,C.bI,"\xc9 o reexame pelo tribunal de origem depois da tese firmada em recurso repetitivo. Tamb\xe9m ocupa o primeiro lugar.")
C.c6n=w([C.d9x,C.db8,C.dbC,C.dbb,C.d9U,C.d8Y,C.dbM,C.da3,C.d9u,C.d9T,C.da5,C.dav,C.daG,C.daB,C.daL,C.daN,C.daF,C.dbQ,C.dbP,C.d9P],x.n)
C.d91=new B.bg("A jurisdi\xe7\xe3o civil ser\xe1 regida",C.c5,C.av,"A regra de condu\xe7\xe3o do processo civil julgado no Brasil \xe9 a brasileira.")
C.dbU=new B.bg("pelas normas processuais brasileiras",C.cv,C.av,"Cita\xe7\xe3o, prazos, provas e recursos seguem o CPC e as leis processuais do Brasil.")
C.daU=new B.bg("ressalvadas as disposi\xe7\xf5es espec\xedficas",C.eV,C.av,"A exce\xe7\xe3o \xe9 estreita: s\xf3 a disposi\xe7\xe3o espec\xedfica, sobre aquele ponto do processo.")
C.d9y=new B.bg("previstas em tratados, conven\xe7\xf5es ou acordos internacionais",C.cl,C.bI,"A disposi\xe7\xe3o precisa estar em compromisso internacional, n\xe3o em contrato ou costume estrangeiro.")
C.dat=new B.bg("de que o Brasil seja parte",C.cl,C.av,"Sem o Brasil ser parte do tratado, a exce\xe7\xe3o n\xe3o existe e vale a regra brasileira inteira.")
C.cue=w([C.d91,C.dbU,C.daU,C.d9y,C.dat],x.n)
C.d95=new B.bg("A norma processual n\xe3o retroagir\xe1",C.c5,C.av,"A regra nova n\xe3o volta no tempo para desfazer ato j\xe1 praticado e v\xe1lido.")
C.daP=new B.bg("ser\xe1 aplic\xe1vel imediatamente aos processos em curso",C.c5,C.av,"Processo em curso n\xe3o congela: os atos seguintes j\xe1 seguem a norma nova.")
C.db5=new B.bg("respeitados os atos processuais praticados",C.cl,C.av,"Cita\xe7\xe3o, audi\xeancia e prova feitos sob a lei antiga continuam valendo.")
C.d8W=new B.bg("as situa\xe7\xf5es jur\xeddicas consolidadas",C.cv,C.bI,"Posi\xe7\xe3o j\xe1 fechada, como prazo encerrado, fica protegida contra a mudan\xe7a.")
C.d8Q=new B.bg("sob a vig\xeancia da norma revogada",C.ey,C.bI,"O respeito vale para o que se consolidou enquanto a norma antiga vigorava.")
C.c6i=w([C.d95,C.daP,C.db5,C.d8W,C.d8Q],x.n)
C.dbg=new B.bg("Na aus\xeancia de normas",C.cl,C.av,"A porta de entrada do CPC \xe9 o sil\xeancio da lei pr\xf3pria sobre aquele ponto.")
C.d93=new B.bg("que regulem processos eleitorais, trabalhistas ou administrativos",C.ey,C.av,"S\xe3o os tr\xeas territ\xf3rios que podem receber a ajuda do CPC.")
C.d9Q=new B.bg("as disposi\xe7\xf5es deste C\xf3digo lhes ser\xe3o aplicadas",C.c5,C.bI,"\xc9 o CPC que empresta a regra que falta no processo especial.")
C.da7=new B.bg("supletiva e subsidiariamente",C.cv,C.av,"Supletiva completa o que falta, subsidi\xe1ria ajuda a interpretar o que existe.")
C.crc=w([C.dbg,C.d93,C.d9Q,C.da7],x.n)
C.d99=new B.bg("A jurisdi\xe7\xe3o civil \xe9 exercida",C.c5,C.av,"Jurisdi\xe7\xe3o \xe9 o poder de julgar a briga civil e mandar cumprir a decis\xe3o.")
C.db9=new B.bg("pelos ju\xedzes e pelos tribunais",C.cv,C.av,"Ju\xedzes em primeiro grau e tribunais nos recursos e causas pr\xf3prias.")
C.dbE=new B.bg("em todo o territ\xf3rio nacional",C.ey,C.av,"O poder de julgar cobre o pa\xeds inteiro, sem buraco de jurisdi\xe7\xe3o.")
C.d9Y=new B.bg("conforme as disposi\xe7\xf5es deste C\xf3digo",C.cl,C.bI,"O exerc\xedcio segue compet\xeancia, procedimento e limites do CPC, n\xe3o vontade solta.")
C.c6d=w([C.d99,C.db9,C.dbE,C.d9Y],x.n)
C.dbp=new B.bg("Para postular em ju\xedzo",C.c5,C.av,"Postular \xe9 pedir ao juiz. A porta do processo tem dois requisitos escritos no artigo.")
C.da0=new B.bg("\xe9 necess\xe1rio ter interesse",C.cv,C.av,"Interesse \xe9 necessidade e utilidade da decis\xe3o para proteger o direito.")
C.d9o=new B.bg("e legitimidade",C.cv,C.av,"Legitimidade \xe9 ser a pessoa certa para pedir, titular do direito ou autorizado pela lei.")
C.cP5=w([C.dbp,C.da0,C.d9o],x.n)
C.daI=new B.bg("Ningu\xe9m poder\xe1 pleitear direito alheio em nome pr\xf3prio",C.c5,C.av,"A regra protege o dono do direito: s\xf3 ele pleiteia, em nome pr\xf3prio.")
C.dal=new B.bg("salvo quando autorizado pelo ordenamento jur\xeddico",C.eV,C.av,"A exce\xe7\xe3o \xe9 a substitui\xe7\xe3o processual, e a autoriza\xe7\xe3o vem da lei, n\xe3o da amizade.")
C.d9B=new B.bg("Havendo substitui\xe7\xe3o processual",C.cl,C.av,"Substituto defende em nome pr\xf3prio o direito do substitu\xeddo, com autoriza\xe7\xe3o legal.")
C.d9v=new B.bg("o substitu\xeddo poder\xe1 intervir como assistente litisconsorcial",C.ey,C.bI,"O dono do direito pode entrar ao lado do substituto e acompanhar a defesa.")
C.cUL=w([C.daI,C.dal,C.d9B,C.d9v],x.n)
C.daw=new B.bg("O interesse do autor pode limitar-se \xe0 declara\xe7\xe3o",C.c5,C.av,"Pedir s\xf3 a declara\xe7\xe3o j\xe1 \xe9 interesse suficiente, sem dinheiro junto.")
C.das=new B.bg("da exist\xeancia, da inexist\xeancia ou do modo de ser de uma rela\xe7\xe3o jur\xeddica",C.cv,C.av,"O juiz declara se a rela\xe7\xe3o existe, n\xe3o existe ou como ela \xe9.")
C.da9=new B.bg("da autenticidade ou da falsidade de documento",C.cv,C.av,"Documento verdadeiro ou falso tamb\xe9m \xe9 declarado pelo juiz.")
C.cgE=w([C.daw,C.das,C.da9],x.n)
C.dbR=new B.bg("\xc9 admiss\xedvel a a\xe7\xe3o meramente declarat\xf3ria",C.c5,C.av,"A a\xe7\xe3o que pede s\xf3 a declara\xe7\xe3o est\xe1 aberta, sem condena\xe7\xe3o obrigat\xf3ria.")
C.daW=new B.bg("ainda que tenha ocorrido a viola\xe7\xe3o do direito",C.ey,C.av,"O dano j\xe1 acontecido n\xe3o fecha a porta da declara\xe7\xe3o.")
C.cWc=w([C.dbR,C.daW],x.n)
C.d9Z=new B.bg("Compete \xe0 autoridade judici\xe1ria brasileira",C.c5,C.av,"\xc9 o juiz brasileiro quem processa e julga quando existe uma das liga\xe7\xf5es do artigo.")
C.dah=new B.bg("o r\xe9u, qualquer que seja a sua nacionalidade, estiver domiciliado no Brasil",C.cl,C.av,"Nacionalidade n\xe3o importa: r\xe9u domiciliado no Brasil responde aqui.")
C.db0=new B.bg("no Brasil tiver de ser cumprida a obriga\xe7\xe3o",C.cl,C.av,"Entrega, pagamento ou servi\xe7o a cumprir no Brasil traz a causa para c\xe1.")
C.db_=new B.bg("o fundamento seja fato ocorrido ou ato praticado no Brasil",C.cl,C.av,"Fato ou ato acontecido no Brasil fundamenta a a\xe7\xe3o perante o juiz brasileiro.")
C.day=new B.bg("considera-se domiciliada no Brasil a pessoa jur\xeddica estrangeira",C.c5,C.bI,"Empresa estrangeira instalada aqui \xe9 tratada como domiciliada no Brasil.")
C.dbD=new B.bg("ag\xeancia, filial ou sucursal",C.cv,C.bI,"S\xe3o as formas de instala\xe7\xe3o da empresa estrangeira que contam como domic\xedlio aqui.")
C.cbQ=w([C.d9Z,C.dah,C.db0,C.db_,C.day,C.dbD],x.n)
C.dby=new B.bg("Compete, ainda, \xe0 autoridade judici\xe1ria brasileira",C.c5,C.av,"O ainda mostra que s\xe3o portas a mais, somadas \xe0s do art. 21.")
C.d8O=new B.bg("de alimentos",C.cv,C.av,"A\xe7\xf5es de alimentos t\xeam portas pr\xf3prias de compet\xeancia brasileira.")
C.d9E=new B.bg("o credor tiver domic\xedlio ou resid\xeancia no Brasil",C.cl,C.av,"Quem deve receber os alimentos morando aqui pode pedir aqui.")
C.d9t=new B.bg("o r\xe9u mantiver v\xednculos no Brasil",C.cl,C.bI,"Bens, renda ou benef\xedcios econ\xf4micos do r\xe9u no Brasil abrem a porta.")
C.d8V=new B.bg("decorrentes de rela\xe7\xf5es de consumo",C.cv,C.av,"Compra e servi\xe7o de consumo entram na compet\xeancia brasileira pela condi\xe7\xe3o seguinte.")
C.dbv=new B.bg("o consumidor tiver domic\xedlio ou resid\xeancia no Brasil",C.cl,C.av,"Consumidor morando aqui processa aqui, mesmo contra fornecedor de fora.")
C.daf=new B.bg("expressa ou tacitamente, se submeterem \xe0 jurisdi\xe7\xe3o nacional",C.cl,C.bI,"Partes que aceitam o juiz brasileiro, por escrito ou pelo comportamento, respondem aqui.")
C.cLq=w([C.dby,C.d8O,C.d9E,C.d9t,C.d8V,C.dbv,C.daf],x.n)
C.d8U=new B.bg("Compete \xe0 autoridade judici\xe1ria brasileira, com exclus\xe3o de qualquer outra",C.c5,C.av,"Compet\xeancia exclusiva: nenhum juiz estrangeiro decide no lugar do brasileiro.")
C.d9D=new B.bg("a\xe7\xf5es relativas a im\xf3veis situados no Brasil",C.cv,C.av,"Im\xf3vel situado aqui \xe9 discutido perante a autoridade brasileira.")
C.d9K=new B.bg("em mat\xe9ria de sucess\xe3o heredit\xe1ria",C.cv,C.bI,"Heran\xe7a com bens no Brasil entra na compet\xeancia exclusiva.")
C.dbz=new B.bg("invent\xe1rio e \xe0 partilha de bens situados no Brasil",C.c5,C.av,"Levantar e dividir os bens daqui \xe9 tarefa do juiz brasileiro.")
C.dbB=new B.bg("em div\xf3rcio, separa\xe7\xe3o judicial ou dissolu\xe7\xe3o de uni\xe3o est\xe1vel",C.cl,C.bI,"O fim do casamento ou da uni\xe3o atrai a partilha dos bens daqui.")
C.dbh=new B.bg("ainda que o titular seja de nacionalidade estrangeira",C.ey,C.bI,"Titular estrangeiro ou morando fora n\xe3o tira a partilha daqui.")
C.cGB=w([C.d8U,C.d9D,C.d9K,C.dbz,C.dbB,C.dbh],x.n)
C.dbt=new B.bg("A a\xe7\xe3o proposta perante tribunal estrangeiro n\xe3o induz litispend\xeancia",C.c5,C.av,"Processo l\xe1 fora n\xe3o trava a mesma causa no Brasil por litispend\xeancia.")
C.dbf=new B.bg("n\xe3o obsta a que a autoridade judici\xe1ria brasileira conhe\xe7a da mesma causa",C.c5,C.av,"O juiz brasileiro pode conhecer da mesma causa e das conexas.")
C.d9a=new B.bg("ressalvadas as disposi\xe7\xf5es em contr\xe1rio de tratados internacionais e acordos bilaterais",C.eV,C.av,"Tratado ou acordo em vigor no Brasil pode trazer regra diferente.")
C.d8S=new B.bg("A pend\xeancia de causa perante a jurisdi\xe7\xe3o brasileira n\xe3o impede a homologa\xe7\xe3o de senten\xe7a judicial estrangeira",C.ey,C.bI,"Causa andando aqui n\xe3o impede homologar a senten\xe7a de fora exigida para efeitos no Brasil.")
C.coc=w([C.dbt,C.dbf,C.d9a,C.d8S],x.n)
C.da_=new B.bg("N\xe3o compete \xe0 autoridade judici\xe1ria brasileira",C.c5,C.av,"Com a cl\xe1usula v\xe1lida e arguida, o juiz brasileiro n\xe3o processa nem julga a a\xe7\xe3o.")
C.db4=new B.bg("cl\xe1usula de elei\xe7\xe3o de foro exclusivo estrangeiro",C.cv,C.av,"As partes escolheram s\xf3 o foro de outro pa\xeds para as brigas do contrato.")
C.dad=new B.bg("em contrato internacional",C.cl,C.av,"A regra \xe9 para contrato que atravessa fronteiras.")
C.d8N=new B.bg("arguida pelo r\xe9u na contesta\xe7\xe3o",C.cl,C.av,"O r\xe9u precisa levantar a cl\xe1usula na defesa, no momento pr\xf3prio.")
C.dbI=new B.bg("N\xe3o se aplica o disposto no caput \xe0s hip\xf3teses de compet\xeancia internacional exclusiva",C.eV,C.av,"Im\xf3vel, heran\xe7a e partilha de bens no Brasil continuam s\xf3 com juiz brasileiro.")
C.cpY=w([C.da_,C.db4,C.dad,C.d8N,C.dbI],x.n)
C.dbL=new B.bg("coopera\xe7\xe3o jur\xeddica internacional ser\xe1 regida por tratado",C.c5,C.av,"O tratado de que o Brasil faz parte \xe9 a base que rege a coopera\xe7\xe3o.")
C.da6=new B.bg("respeito \xe0s garantias do devido processo legal",C.cv,C.av,"Cooperar n\xe3o pode atropelar as garantias do processo.")
C.d9d=new B.bg("igualdade de tratamento entre nacionais e estrangeiros",C.cv,C.av,"Nacionais e estrangeiros, residentes ou n\xe3o, t\xeam o mesmo acesso \xe0 justi\xe7a.")
C.dbJ=new B.bg("assist\xeancia judici\xe1ria aos necessitados",C.ey,C.bI,"Quem n\xe3o pode pagar n\xe3o fica sem assist\xeancia na coopera\xe7\xe3o.")
C.d9N=new B.bg("publicidade processual",C.c5,C.bI,"A regra \xe9 publicidade, com exce\xe7\xe3o do sigilo previsto em lei.")
C.d9C=new B.bg("exist\xeancia de autoridade central",C.cv,C.av,"Existe canal oficial para recep\xe7\xe3o e transmiss\xe3o dos pedidos.")
C.dbe=new B.bg("poder\xe1 realizar-se com base em reciprocidade",C.cl,C.bI,"Sem tratado, a coopera\xe7\xe3o pode se apoiar em reciprocidade diplom\xe1tica.")
C.d8X=new B.bg("Minist\xe9rio da Justi\xe7a exercer\xe1 as fun\xe7\xf5es de autoridade central",C.c5,C.bI,"Sem designa\xe7\xe3o espec\xedfica, o Minist\xe9rio da Justi\xe7a assume a autoridade central.")
C.cDe=w([C.dbL,C.da6,C.d9d,C.dbJ,C.d9N,C.d9C,C.dbe,C.d8X],x.n)
C.dan=new B.bg("cita\xe7\xe3o, intima\xe7\xe3o e notifica\xe7\xe3o judicial e extrajudicial",C.c5,C.av,"Comunicar oficialmente a pessoa \xe9 o primeiro objeto da coopera\xe7\xe3o.")
C.dap=new B.bg("colheita de provas e obten\xe7\xe3o de informa\xe7\xf5es",C.c5,C.av,"Ouvir testemunha, juntar documento e buscar informa\xe7\xe3o entram na coopera\xe7\xe3o.")
C.d8R=new B.bg("homologa\xe7\xe3o e cumprimento de decis\xe3o",C.cv,C.av,"Decis\xe3o estrangeira pode ser homologada e cumprida com a coopera\xe7\xe3o.")
C.daR=new B.bg("concess\xe3o de medida judicial de urg\xeancia",C.cv,C.av,"Prote\xe7\xe3o urgente tamb\xe9m \xe9 objeto da coopera\xe7\xe3o internacional.")
C.da2=new B.bg("assist\xeancia jur\xeddica internacional",C.ey,C.bI,"Apoio jur\xeddico entre pa\xedses faz parte do objeto.")
C.dao=new B.bg("qualquer outra medida judicial ou extrajudicial n\xe3o proibida pela lei brasileira",C.ey,C.av,"A lista fecha com outra medida cab\xedvel, nunca proibida pela lei brasileira.")
C.cmV=w([C.dan,C.dap,C.d8R,C.daR,C.da2,C.dao],x.n)
C.d9r=new B.bg("Cabe aux\xedlio direto",C.c5,C.av,"Sem decis\xe3o estrangeira a delibar, a via \xe9 o aux\xedlio direto.")
C.da1=new B.bg("quando a medida n\xe3o decorrer diretamente de decis\xe3o de autoridade jurisdicional estrangeira",C.cl,C.av,"O pedido n\xe3o nasce de senten\xe7a ou decis\xe3o de juiz de fora.")
C.dbw=new B.bg("a ser submetida a ju\xedzo de deliba\xe7\xe3o no Brasil",C.cv,C.av,"Deliba\xe7\xe3o \xe9 o exame da decis\xe3o estrangeira para valer aqui.")
C.d9h=new B.bg("ju\xedzo de deliba\xe7\xe3o",C.cv,C.bI,"Se houvesse decis\xe3o a delibar, o caminho seria homologa\xe7\xe3o, n\xe3o aux\xedlio direto.")
C.ccJ=w([C.d9r,C.da1,C.dbw,C.d9h],x.n)
C.d0C=new A.dx([1,C.cf9,2,C.cLz,3,C.cyj,4,C.co6,5,C.cb2,6,C.cOS,7,C.ctI,8,C.crh,9,C.c5J,10,C.cfQ,11,C.cJl,12,C.c6n,13,C.cue,14,C.c6i,15,C.crc,16,C.c6d,17,C.cP5,18,C.cUL,19,C.cgE,20,C.cWc,21,C.cbQ,22,C.cLq,23,C.cGB,24,C.coc,25,C.cpY,26,C.cDe,27,C.cmV,28,C.ccJ],x.mv)
C.dhv={cflor:0,cflor_codigo_florestal:1,cflorestal:2,emus:3,emus_estatuto_museus:4,emig:5,emig_estatuto_migracao:6,"estatuto-migracao":7,lmp:8,lmp_maria_penha:9,"lei-maria-penha":10,ld:11,ld_lei_drogas:12,"lei-drogas":13,loc:14,loc_organizacao_criminosa:15,"lei-organizacoes-criminosas":16,lia:17,lia_improbidade_administrativa:18,"lei-improbidade":19,nll:20,nll_licitacoes:21,"lei-licitacoes":22,lms:23,lms_mandado_seguranca:24,"lei-mandado-seguranca":25,lacp:26,lacp_acao_civil_publica:27,"lei-acao-civil-publica":28,lje:29,lje_juizados_especiais:30,"lei-juizados-especiais":31,lgpd:32,lgpd_protecao_dados:33,"lei-lgpd":34,mci:35,mci_marco_civil_internet:36,"lei-marco-civil":37,lf:38,lf_falencias:39,"lei-falencia":40,la:41,la_arbitragem:42,"lei-arbitragem":43,li:44,li_inquilinato:45,"lei-inquilinato":46,lrp:47,lrp_registros_publicos:48,"lei-registros-publicos":49,loman:50,loman_lei_organica_magistratura:51,"lc-loman":52,lat:53,lat_antiterrorismo:54,"lei-antiterrorismo":55,lindb:56,lindb_introducao_normas:57,"lei-lindb":58,ltort:59,ltort_tortura:60,"lei-tortura":61,lrac:62,lrac_racismo:63,llav:64,llav_lavagem_dinheiro:65,"lei-lavagem-dinheiro":66,lrf:67,lrf_responsabilidade_fiscal:68,"lei-lrf":69,lai:70,lai_acesso_informacao:71,"lei-acesso-informacao":72,lap:73,lap_acao_popular:74,"lei-acao-popular":75,lcp:76,lcp_contravencoes_penais:77,"lei-contravencoes":78,lomp:79,lomp_organica_mp:80,lsa:81,lsa_sociedades_acoes:82,"lei-sa":83,lcsf:84,lcsf_crimes_sistema_financeiro:85,"lei-crimes-financeiro":86,lppp:87,lppp_parcerias_publico_privadas:88,"lei-ppp":89,lhd:90,lhd_habeas_data:91,"lei-habeas-data":92,lalp:93,lalp_alienacao_parental:94,lalim:95,lalim_alimentos:96,lcade:97,lcade_antitruste:98,lci:99,lci_crimes_informaticos:100,lotcu:101,lotcu_organica_tcu:102,lbps:103,lbps_beneficios_previdencia:104,"lei-beneficios":105,lcss:106,lcss_custeio_seguridade:107,"lei-custeio":108,loas:109,loas_assistencia_social:110,"lei-mediacao":111,"lei-prisao-temporaria":112,"lei-pacote-anticrime":113,ca:114,cbt:115,cpi:116,cba:117,cba_codigo_brasileiro_aeronautica:118,lep:119,lep_execucao_penal:120,laa:121,laa_abuso_autoridade:122,lit:123,lit_interceptacao_telefonica:124,lch:125,lch_crimes_hediondos:126,lca:127,lca_crimes_ambientais:128,lpaf:129,lpaf_processo_administrativo:130,ldb:131,ldb_diretrizes_educacao:132,lda:133,lda_direitos_autorais:134,lace:135,lace_anticorrupcao:136,lcon:137,lcon_concessoes:138,lmi:139,lmi_mandado_injuncao:140,lpp:141,lpp_partidos_politicos:142,lele:143,lele_eleicoes:144,lfl:145,lfl_ficha_limpa:146,lsus:147,lsus_sistema_unico_saude:148,lle:149,lle_liberdade_economica:150,lmls:151,lmls_marco_legal_startups:152,"lei-crimes-tributario":153,"lei-execucao-fiscal":154}
C.d0D=new A.a4(C.dhv,["cflorestal","cflorestal","cflorestal","emus","emus","estatuto-migracao","estatuto-migracao","estatuto-migracao","lei-maria-penha","lei-maria-penha","lei-maria-penha","lei-drogas","lei-drogas","lei-drogas","lei-organizacoes-criminosas","lei-organizacoes-criminosas","lei-organizacoes-criminosas","lei-improbidade","lei-improbidade","lei-improbidade","lei-licitacoes","lei-licitacoes","lei-licitacoes","lei-mandado-seguranca","lei-mandado-seguranca","lei-mandado-seguranca","lei-acao-civil-publica","lei-acao-civil-publica","lei-acao-civil-publica","lei-juizados-especiais","lei-juizados-especiais","lei-juizados-especiais","lei-lgpd","lei-lgpd","lei-lgpd","lei-marco-civil","lei-marco-civil","lei-marco-civil","lei-falencia","lei-falencia","lei-falencia","lei-arbitragem","lei-arbitragem","lei-arbitragem","lei-inquilinato","lei-inquilinato","lei-inquilinato","lei-registros-publicos","lei-registros-publicos","lei-registros-publicos","lc-loman","lc-loman","lc-loman","lei-antiterrorismo","lei-antiterrorismo","lei-antiterrorismo","lei-lindb","lei-lindb","lei-lindb","lei-tortura","lei-tortura","lei-tortura","lrac","lrac","lei-lavagem-dinheiro","lei-lavagem-dinheiro","lei-lavagem-dinheiro","lei-lrf","lei-lrf","lei-lrf","lei-acesso-informacao","lei-acesso-informacao","lei-acesso-informacao","lei-acao-popular","lei-acao-popular","lei-acao-popular","lei-contravencoes","lei-contravencoes","lei-contravencoes","lomp","lomp","lei-sa","lei-sa","lei-sa","lei-crimes-financeiro","lei-crimes-financeiro","lei-crimes-financeiro","lei-ppp","lei-ppp","lei-ppp","lei-habeas-data","lei-habeas-data","lei-habeas-data","lalp","lalp","lalim","lalim","lcade","lcade","lci","lci","lotcu","lotcu","lei-beneficios","lei-beneficios","lei-beneficios","lei-custeio","lei-custeio","lei-custeio","loas","loas","lei-mediacao","lei-prisao-temporaria","lei-pacote-anticrime","ca","cbt","cpi","cba","cba","lei-lep","lei-lep","lei-abuso-autoridade","lei-abuso-autoridade","lei-interceptacao-telefonica","lei-interceptacao-telefonica","lei-crimes-hediondos","lei-crimes-hediondos","lei-crimes-ambientais","lei-crimes-ambientais","lei-processo-administrativo","lei-processo-administrativo","ldb","ldb","lda","lda","lei-anticorrupcao","lei-anticorrupcao","lei-concessoes","lei-concessoes","lmi","lmi","lei-partidos","lei-partidos","lei-eleicoes","lei-eleicoes","lei-ficha-limpa","lei-ficha-limpa","lsus","lsus","lle","lle","lmls","lmls","lei-crimes-tributario","lei-execucao-fiscal"],x.l)
C.dfK={"\xe1":0,"\xe0":1,"\xe2":2,"\xe3":3,"\xe4":4,"\xe9":5,"\xe8":6,"\xea":7,"\xeb":8,"\xed":9,"\xec":10,"\xee":11,"\xef":12,"\xf3":13,"\xf2":14,"\xf4":15,"\xf5":16,"\xf6":17,"\xfa":18,"\xf9":19,"\xfb":20,"\xfc":21,"\xe7":22,"\xf1":23,"\xba":24,"\xb0":25}
C.d0P=new A.a4(C.dfK,["a","a","a","a","a","e","e","e","e","i","i","i","i","o","o","o","o","o","u","u","u","u","c","n","",""],x.l)
C.dfY={cp:0,cp_codigo_penal:1,"codigo-penal":2,cpp:3,cpp_codigo_processo_penal:4,"codigo-processo-penal":5,cc:6,cc_codigo_civil:7,"codigo-civil":8,cpc:9,cpc_codigo_processo_civil:10,"codigo-processo-civil":11,clt:12,clt_consolidacao_leis_trabalho:13,ctb:14,ctb_codigo_transito_brasileiro:15,cdc:16,cdc_codigo_defesa_consumidor:17,"codigo-defesa-consumidor":18,ce:19,ce_codigo_eleitoral:20,"codigo-eleitoral":21,cpm:22,cpm_codigo_penal_militar:23,"codigo-penal-militar":24,cppm:25,cppm_codigo_processo_penal_militar:26,"codigo-processo-penal-militar":27,ctn:28,ctn_codigo_tributario_nacional:29,"codigo-tributario-nacional":30}
C.d1J=new A.a4(C.dfY,["cp","cp","cp","cpp","cpp","cpp","cc","cc","cc","cpc","cpc","cpc","clt","clt","ctb","ctb","cdc","cdc","cdc","ce","ce","ce","cpm","cpm","cpm","cppm","cppm","cppm","ctn","ctn","ctn"],x.l)
C.ddU={"\xe1":0,"\xe0":1,"\xe2":2,"\xe3":3,"\xe4":4,"\xe9":5,"\xe8":6,"\xea":7,"\xeb":8,"\xed":9,"\xec":10,"\xee":11,"\xf3":12,"\xf2":13,"\xf4":14,"\xf5":15,"\xf6":16,"\xfa":17,"\xf9":18,"\xfb":19,"\xe7":20,"\xf1":21}
C.d2g=new A.a4(C.ddU,["a","a","a","a","a","e","e","e","e","i","i","i","o","o","o","o","o","u","u","u","c","n"],x.l)
C.de5={amarelo:0,verde:1,azul:2,rosa:3,laranja:4,busca:5,"busca-atual":6}
C.aXi=new A.E(0.30196078431372547,0.5254901960784314,0.9372549019607843,0.6745098039215687,D.p)
C.aVj=new A.E(0.30196078431372547,0.5764705882352941,0.7725490196078432,0.9921568627450981,D.p)
C.aV1=new A.E(0.30196078431372547,0.9764705882352941,0.6588235294117647,0.8313725490196079,D.p)
C.aUj=new A.E(0.30196078431372547,0.9921568627450981,0.7294117647058823,0.4549019607843137,D.p)
C.aTM=new A.E(0.4,0.2196078431372549,0.7411764705882353,0.9725490196078431,D.p)
C.aYe=new A.E(0.8,0.9607843137254902,0.6196078431372549,0.043137254901960784,D.p)
C.mJ=new A.a4(C.de5,[C.Mc,C.aXi,C.aVj,C.aV1,C.aUj,C.aTM,C.aYe],A.G("a4<c,E>"))
C.dfx={"\xe1":0,"\xe0":1,"\xe2":2,"\xe3":3,"\xe4":4,"\xe9":5,"\xe8":6,"\xea":7,"\xeb":8,"\xed":9,"\xec":10,"\xee":11,"\xef":12,"\xf3":13,"\xf2":14,"\xf4":15,"\xf5":16,"\xf6":17,"\xfa":18,"\xf9":19,"\xfb":20,"\xfc":21,"\xe7":22,"\xf1":23,"\xba":24,"\xaa":25}
C.d4K=new A.a4(C.dfx,["a","a","a","a","a","e","e","e","e","i","i","i","i","o","o","o","o","o","u","u","u","u","c","n","o","a"],x.l)
C.bdD=new B.J0("Lei anterior + conduta definida = crime\nLei anterior + pena prevista = pena","Se falta uma das duas, a conta n\xe3o fecha e n\xe3o h\xe1 puni\xe7\xe3o. As duas travas precisam estar de p\xe9 ao mesmo tempo.",U.a6U)
C.bdE=new B.J0("Crime apagado = puni\xe7\xe3o encerrada\nLei nova melhor + fato anterior = regra melhor","Se a lei nova ajuda, ela alcan\xe7a o fato anterior. Senten\xe7a final n\xe3o bloqueia quem \xe9 favorecido.",U.afS)
C.bdC=new B.J0("Lei tempor\xe1ria ou excepcional + fato na vig\xeancia = lei se aplica\nFato depois do fim = lei n\xe3o alcan\xe7a","A lei tempor\xe1ria ou excepcional continua valendo para o fato praticado enquanto ela existia, mesmo com julgamento depois do fim.",U.adX)
C.bdF=new B.J0("A\xe7\xe3o ou omiss\xe3o = tempo do crime\nResultado depois \u2260 tempo do crime","Quem decide o tempo do crime \xe9 a conduta. O efeito pode vir depois, sem trocar o dia que a lei considera.",U.agb)
C.bdG=new B.J0("Territ\xf3rio nacional + crime = lei brasileira\nExtens\xe3o brasileira + crime = lei brasileira\nEstrangeiro privado aqui + crime = lei brasileira","S\xe3o tr\xeas portas de entrada para a lei brasileira. Basta uma delas estar aberta para este artigo chamar a lei brasileira.",U.a6q)
C.amn=new A.dx([1,C.bdD,2,C.bdE,3,C.bdC,4,C.bdF,5,C.bdG],A.G("dx<p,J0>"))
C.d9L=new B.bg("N\xe3o h\xe1 crime",C.c5,C.av,"Sem lei anterior definindo a conduta, ela n\xe3o vira crime. \xc9 a primeira trava do artigo.")
C.d9l=new B.bg("lei anterior",C.cv,C.av,"A lei precisa existir antes do fato. Anterior \xe9 a palavra que d\xe1 nome ao princ\xedpio da anterioridade.")
C.dai=new B.bg("que o defina",C.cl,C.bI,"N\xe3o basta existir uma lei qualquer. Ela precisa definir aquela conduta como crime.")
C.daV=new B.bg("N\xe3o h\xe1 pena",C.c5,C.av,"A segunda trava protege a pena: ningu\xe9m recebe pena que n\xe3o estava prevista antes.")
C.dbN=new B.bg("pr\xe9via comina\xe7\xe3o legal",C.cv,C.av,"Comina\xe7\xe3o \xe9 a previs\xe3o da pena na lei. Pr\xe9via quer dizer antes do fato, nunca criada depois para punir.")
C.cbD=w([C.d9L,C.d9l,C.dai,C.daV,C.dbN],x.n)
C.d9m=new B.bg("Ningu\xe9m pode ser punido",C.c5,C.av,"A regra abre proibindo a puni\xe7\xe3o quando a lei nova descriminaliza o fato.")
C.dak=new B.bg("lei posterior",C.cv,C.av,"Posterior \xe9 a lei que vem depois do fato. Aqui ela s\xf3 entra para beneficiar, nunca para prejudicar.")
C.daY=new B.bg("deixa de considerar crime",C.cl,C.av,"\xc9 a descriminaliza\xe7\xe3o: o fato continua tendo acontecido, mas a lei nova tira dele o car\xe1ter de crime.")
C.db7=new B.bg("cessando",C.lS,C.bI,"Cessando quer dizer parando. A execu\xe7\xe3o da pena n\xe3o continua depois da descriminaliza\xe7\xe3o.")
C.daq=new B.bg("execu\xe7\xe3o e os efeitos penais da senten\xe7a condenat\xf3ria",C.lS,C.av,"N\xe3o para s\xf3 a pena em curso. Os efeitos penais da condena\xe7\xe3o tamb\xe9m cessam.")
C.dbc=new B.bg("de qualquer modo favorecer o agente",C.cl,C.av,"\xc9 a lei penal mais ben\xe9fica. Se a lei posterior favorece a pessoa, ela volta para alcan\xe7ar o fato anterior.")
C.dbV=new B.bg("aplica-se aos fatos anteriores",C.c5,C.av,"Esta \xe9 a retroatividade ben\xe9fica: a lei nova anda para tr\xe1s no tempo porque ajuda o agente.")
C.dam=new B.bg("ainda que decididos por senten\xe7a condenat\xf3ria transitada em julgado",C.ey,C.av,"Mesmo com o processo encerrado e a senten\xe7a definitiva, a lei mais ben\xe9fica ainda alcan\xe7a a pessoa.")
C.c96=w([C.d9m,C.dak,C.daY,C.db7,C.daq,C.dbc,C.dbV,C.dam],x.n)
C.d9z=new B.bg("lei excepcional ou tempor\xe1ria",C.cv,C.av,"Lei tempor\xe1ria tem prazo marcado. Lei excepcional nasce para uma situa\xe7\xe3o anormal e vale enquanto ela durar.")
C.dbr=new B.bg("embora decorrido o per\xedodo de sua dura\xe7\xe3o",C.cl,C.bI,"O prazo acabou, mas isso n\xe3o apaga o crime praticado enquanto a lei tempor\xe1ria estava valendo.")
C.dag=new B.bg("cessadas as circunst\xe2ncias que a determinaram",C.cl,C.bI,"A situa\xe7\xe3o excepcional terminou, mas a lei dela continua alcan\xe7ando o fato daquele per\xedodo.")
C.daH=new B.bg("aplica-se ao fato praticado durante sua vig\xeancia",C.c5,C.av,"\xc9 a ultratividade: a lei continua produzindo efeito depois de sair de cena, s\xf3 para o fato do tempo dela.")
C.d9M=new B.bg("durante sua vig\xeancia",C.ey,C.av,"O limite da ultratividade est\xe1 aqui. Fato fora do per\xedodo de vig\xeancia n\xe3o entra nesta regra.")
C.chy=w([C.d9z,C.dbr,C.dag,C.daH,C.d9M],x.n)
C.dae=new B.bg("Considera-se praticado o crime",C.c5,C.av,"O artigo n\xe3o pergunta quando o dano apareceu. Ele manda considerar o crime praticado num momento certo.")
C.dbS=new B.bg("momento da a\xe7\xe3o ou omiss\xe3o",C.cv,C.av,"\xc9 a teoria da atividade: vale quando a pessoa agiu ou deixou de agir, e \xe9 essa data que escolhe a lei do tempo do crime.")
C.dbu=new B.bg("ainda que outro seja o momento do resultado",C.eV,C.av,"Resultado depois n\xe3o muda o tempo do crime. A banca troca a\xe7\xe3o por resultado para confundir, e este trecho fecha essa troca.")
C.cJq=w([C.dae,C.dbS,C.dbu],x.n)
C.d9H=new B.bg("Aplica-se a lei brasileira",C.c5,C.av,"\xc9 a territorialidade: crime no Brasil, em regra, responde pela lei brasileira.")
C.d9_=new B.bg("sem preju\xedzo de conven\xe7\xf5es, tratados e regras de direito internacional",C.eV,C.bI,"A regra brasileira n\xe3o apaga compromisso internacional. Tratado e regra de direito internacional continuam valendo ao lado dela.")
C.dbs=new B.bg("crime cometido no territ\xf3rio nacional",C.cl,C.av,"A condi\xe7\xe3o do caput \xe9 o lugar: o crime foi cometido dentro do territ\xf3rio nacional.")
C.daK=new B.bg("extens\xe3o do territ\xf3rio nacional",C.cv,C.av,"O par\xe1grafo primeiro finge, para o Direito Penal, que certos navios e aeronaves s\xe3o peda\xe7o do Brasil.")
C.d9A=new B.bg("embarca\xe7\xf5es e aeronaves brasileiras, de natureza p\xfablica ou a servi\xe7o do governo brasileiro",C.cl,C.bI,"Navio ou aeronave brasileira p\xfablica, ou trabalhando para o governo brasileiro, entra na extens\xe3o sem depender do lugar.")
C.dac=new B.bg("onde quer que se encontrem",C.ey,C.av,"Este \xe9 o alcance mais largo do artigo: estando a servi\xe7o p\xfablico brasileiro, o lugar do mundo n\xe3o tira a lei brasileira.")
C.dbd=new B.bg("mercantes ou de propriedade privada",C.cl,C.bI,"Sendo brasileira particular, a extens\xe3o fica mais curta e depende de onde a aeronave ou a embarca\xe7\xe3o est\xe1.")
C.dbi=new B.bg("espa\xe7o a\xe9reo correspondente ou em alto-mar",C.cl,C.av,"A leitura \xe9 respectivamente: aeronave no espa\xe7o a\xe9reo correspondente e embarca\xe7\xe3o em alto-mar.")
C.dbo=new B.bg("tamb\xe9m aplic\xe1vel a lei brasileira",C.c5,C.bI,"O par\xe1grafo segundo amplia de novo: at\xe9 navio e aeronave estrangeiros particulares podem cair na lei brasileira.")
C.d90=new B.bg("aeronaves ou embarca\xe7\xf5es estrangeiras de propriedade privada",C.cl,C.av,"Aqui o bem \xe9 estrangeiro e particular. O que traz a lei brasileira \xe9 ele estar dentro do espa\xe7o do Brasil.")
C.d8Z=new B.bg("pouso no territ\xf3rio nacional ou em v\xf4o no espa\xe7o a\xe9reo correspondente",C.cl,C.bI,"Para a aeronave estrangeira particular, vale pousada no Brasil ou voando no espa\xe7o a\xe9reo brasileiro.")
C.dbl=new B.bg("porto ou mar territorial do Brasil",C.cl,C.bI,"Para a embarca\xe7\xe3o estrangeira particular, vale porto brasileiro ou mar territorial do Brasil.")
C.ccc=w([C.d9H,C.d9_,C.dbs,C.daK,C.d9A,C.dac,C.dbd,C.dbi,C.dbo,C.d90,C.d8Z,C.dbl],x.n)
C.d5_=new A.dx([1,C.cbD,2,C.c96,3,C.chy,4,C.cJq,5,C.ccc],x.mv)
C.df4={lei_slug:0,lei_nome:1,artigo_numero:2,titulo:3,ideia_central:4,complemento:5,explicacao:6,exemplo:7,pegadinhas:8,fonte:9}
C.He={titulo:0,resumo:1,passos:2,partes:3,contexto:4,termos:5,destaques:6,fluxo:7,tabela:8,ramos:9}
C.c88=w(["Primeiro passo \xe9 da parte: quem se sente prejudicado entra com a a\xe7\xe3o e diz o que quer. Sem esse pedido, n\xe3o existe processo.","O juiz n\xe3o come\xe7a por conta pr\xf3pria: ele n\xe3o pode abrir uma cobran\xe7a, um div\xf3rcio ou uma indeniza\xe7\xe3o s\xf3 porque soube do problema.","Processo aberto, o juiz toca: ele manda citar a outra parte, organiza os prazos, marca audi\xeancia e decide, sem esperar a parte pedir cada etapa.","Impulso oficial n\xe3o \xe9 o juiz advogar: ele faz o processo andar, mas n\xe3o inventa pedido novo nem decide al\xe9m do que foi pedido.","Exce\xe7\xe3o s\xf3 com lei autorizando: em casos previstos em lei, o juiz pode agir de of\xedcio, por exemplo determinar as provas que faltam para decidir e extinguir o processo abandonado pela parte.","Se a parte abandona: quem come\xe7ou e some por mais de 30 dias, sem dar andamento, pode ver o processo extinto, depois de intimado pessoalmente."],x.s)
C.cfN=w(["Art. 2\xba. O processo come\xe7a por iniciativa da parte e se desenvolve por impulso oficial, salvo as exce\xe7\xf5es previstas em lei."],x.s)
C.cbF=w(["iniciativa da parte: o primeiro passo de quem entra com a a\xe7\xe3o e diz ao juiz o que quer.","impulso oficial: o juiz fazendo o processo j\xe1 aberto andar etapa por etapa, sem esperar pedido a cada movimento.","de of\xedcio: o juiz agindo por iniciativa pr\xf3pria, sem pedido da parte, s\xf3 quando a lei permite.","cita\xe7\xe3o: o chamado oficial para a outra parte saber do processo e se defender."],x.s)
C.cyK=w(["iniciativa da parte","impulso oficial","exce\xe7\xe3o s\xf3 com lei"],x.s)
C.cpq=w(["A parte entra com a a\xe7\xe3o e diz o que quer","O juiz manda citar a outra parte","Audi\xeancia, provas e prazos andam por impulso oficial","O juiz decide dentro do que foi pedido"],x.s)
C.c0={titulo:0,colunas:1,linhas:2}
C.cUA=w(["Momento","Quem age"],x.s)
C.cIB=w(["Come\xe7o do processo","A parte, com o pedido"],x.s)
C.cBP=w(["Andamento das etapas","O juiz, por impulso oficial"],x.s)
C.coF=w(["Agir sem pedido","S\xf3 com lei autorizando"],x.s)
C.cjJ=w([C.cIB,C.cBP,C.coF],x.E)
C.d5h=new A.a4(C.c0,["Quem faz o qu\xea",C.cUA,C.cjJ],x.M)
C.bP={titulo:0,itens:1,nota:2}
C.cDJ=w(["A parte prejudicada entra com a a\xe7\xe3o.","Ela diz quem deve, o que aconteceu e o que quer."],x.s)
C.d3X=new A.a4(C.bP,["Quem come\xe7a",C.cDJ,"Sem pedido, sem processo."],x.M)
C.cGg=w(["O juiz manda citar e organiza as etapas.","Audi\xeancia, provas e decis\xe3o andam por impulso oficial."],x.s)
C.d3o=new A.a4(C.bP,["Quem toca",C.cGg,"A parte n\xe3o precisa pedir cada movimento."],x.M)
C.cvJ=w(["S\xf3 quando a lei autoriza o juiz age de of\xedcio.","Exemplo: determinar prova que falta e extinguir processo abandonado."],x.s)
C.d3m=new A.a4(C.bP,["Exce\xe7\xe3o da lei",C.cvJ,"Exce\xe7\xe3o n\xe3o vira regra."],x.M)
C.cFt=w([C.d3X,C.d3o,C.d3m],x.J)
C.d7j=new A.a4(C.He,["Entenda o art. 2: quem pede come\xe7a, o juiz toca o processo","O processo s\xf3 nasce quando a parte pede. Depois de nascer, quem faz ele andar \xe9 o juiz, por impulso oficial, salvo as exce\xe7\xf5es que a lei prev\xea.",C.c88,C.cfN,y.d,C.cbF,C.cyK,C.cpq,C.d5h,C.cFt],x.M)
C.Hg={titulo:0,texto:1,destaques:2,fluxo:3,tabela:4}
C.csc=w(["Marina d\xe1 o primeiro passo","juiz toca as etapas","decis\xe3o dentro do pedido"],x.s)
C.clN=w(["Marina entra com a a\xe7\xe3o pedindo R$ 8.400","O juiz manda citar Paulo","Audi\xeancia e provas andam sem ela pedir cada etapa","Decis\xe3o dentro do pedido, ou extin\xe7\xe3o se ela abandonar"],x.s)
C.cY4=w(["Parte","Papel no caso"],x.s)
C.cmp=w(["Marina","Come\xe7a o processo com o pedido"],x.s)
C.ckx=w(["Paulo","Se defende depois da cita\xe7\xe3o"],x.s)
C.cnY=w(["Juiz","Toca as etapas e decide"],x.s)
C.cBF=w([C.cmp,C.ckx,C.cnY],x.E)
C.d5a=new A.a4(C.c0,["No caso da Marina",C.cY4,C.cBF],x.M)
C.d6p=new A.a4(C.Hg,["Marina cobra o conserto do carro","Marina pagou R$ 8.400 para a oficina de Paulo consertar o carro, o carro voltou com o mesmo defeito e Paulo se recusou a refazer o servi\xe7o ou devolver o dinheiro. Marina entra com a a\xe7\xe3o pedindo os R$ 8.400 de volta. \xc9 ela quem d\xe1 o primeiro passo: o juiz n\xe3o poderia abrir essa cobran\xe7a sozinho s\xf3 porque ouviu falar do caso. Com o processo aberto, o juiz manda citar Paulo, marca a audi\xeancia e organiza as provas sem Marina precisar pedir cada etapa. No fim, ele decide dentro do que Marina pediu. Se Marina sumisse por mais de 30 dias sem dar andamento, depois de intimada pessoalmente, o juiz poderia extinguir o processo por abandono, uma das exce\xe7\xf5es previstas em lei.",C.csc,C.clN,C.d5a],x.M)
C.cRj=w(["Pergunta: o juiz pode abrir um processo sozinho porque soube de uma injusti\xe7a? Resposta: n\xe3o. Quem come\xe7a \xe9 a parte. Exce\xe7\xe3o s\xf3 quando a lei autoriza expressamente.","Pergunta: impulso oficial quer dizer que o juiz advoga para um lado? Resposta: n\xe3o. Ele faz o processo andar, mas continua imparcial e decide s\xf3 dentro do que foi pedido.","Pergunta: depois de entrar com a a\xe7\xe3o, a parte precisa pedir cada etapa? Resposta: n\xe3o. O processo se desenvolve por impulso oficial, o juiz toca as etapas.","Pergunta: se a parte abandonar o processo, ele fica parado para sempre? Resposta: n\xe3o. Abandono por mais de 30 dias, com intima\xe7\xe3o pessoal, pode levar \xe0 extin\xe7\xe3o do processo.","Pergunta: a exce\xe7\xe3o prevista em lei deixa o juiz fazer qualquer coisa de of\xedcio? Resposta: n\xe3o. S\xf3 o ato que a lei autoriza, como determinar prova necess\xe1ria e extinguir processo abandonado."],x.s)
C.d60=new A.a4(C.df4,["cpc","C\xf3digo de Processo Civil","2","Quem pede come\xe7a, o juiz toca o processo","Quem quer o processo \xe9 que d\xe1 o primeiro passo. Depois que ele nasce, o juiz faz o processo andar sozinho, etapa por etapa.","O juiz n\xe3o inventa processo por conta pr\xf3pria para cobrar, separar ou punir algu\xe9m. Mas, com o processo j\xe1 aberto, ele n\xe3o fica esperando a parte pedir cada movimento: ele manda citar, marca audi\xeancia, decide os pedidos e empurra o caso at\xe9 o fim. S\xf3 nos casos em que a pr\xf3pria lei autoriza \xe9 que o juiz pode come\xe7ar ou agir sem pedido da parte.",C.d7j,C.d6p,C.cRj,"metodo_leigo_piloto_cpc_art2_mason_2026_12_20"],x.M)
C.de4={amarelo:0,verde:1,azul:2,rosa:3,laranja:4}
C.RA=new A.a4(C.de4,["rgba(253, 230, 138, 0.30)","rgba(134, 239, 172, 0.30)","rgba(147, 197, 253, 0.30)","rgba(249, 168, 212, 0.30)","rgba(253, 186, 116, 0.30)"],x.l)
C.e8={titulo:0,ideia_central:1,complemento:2,explicacao:3,exemplo:4,pegadinhas:5,fonte:6}
C.fZ={titulo:0,resumo:1,passos:2,partes:3,contexto:4,termos:5,ramos:6,destaques:7,fluxo:8,tabela:9}
C.cqI=w(["Jurisdi\xe7\xe3o \xe9 poder de julgar: dizer quem tem raz\xe3o na briga civil e mandar cumprir o que foi decidido.","Ju\xedzes exercem em primeiro grau: \xe9 o juiz da vara que recebe a a\xe7\xe3o, ouve as partes, colhe a prova e sentencia.","Tribunais tamb\xe9m exercem: julgam recursos contra as decis\xf5es dos ju\xedzes e as causas que a lei entrega direto a eles.","Em todo o territ\xf3rio nacional: o poder de julgar cobre o pa\xeds inteiro, sem buraco onde a jurisdi\xe7\xe3o civil n\xe3o chegue.","Conforme o CPC: o exerc\xedcio segue as disposi\xe7\xf5es do C\xf3digo, compet\xeancia de cada ju\xedzo, procedimento e limites da decis\xe3o.","N\xe3o \xe9 poder solto: juiz e tribunal julgam dentro das regras, e a decis\xe3o fora delas pode ser corrigida pelo recurso."],x.s)
C.cnR=w(["Art. 16. A jurisdi\xe7\xe3o civil \xe9 exercida pelos ju\xedzes e pelos tribunais em todo o territ\xf3rio nacional, conforme as disposi\xe7\xf5es deste C\xf3digo."],x.s)
C.c8z=w(["jurisdi\xe7\xe3o: o poder de julgar e mandar cumprir a decis\xe3o no caso concreto.","juiz: o julgador de primeiro grau, que recebe a a\xe7\xe3o e sentencia na vara.","tribunal: o \xf3rg\xe3o colegiado que julga recursos e causas pr\xf3prias, como o tribunal de justi\xe7a do estado.","territ\xf3rio nacional: todo o espa\xe7o do pa\xeds, onde a jurisdi\xe7\xe3o civil brasileira alcan\xe7a."],x.s)
C.cLZ=w(["Ju\xedzes, em primeiro grau.","Tribunais, nos recursos e causas pr\xf3prias.","Sempre conforme o CPC."],x.s)
C.d3A=new A.a4(C.bP,["Quem exerce",C.cLZ,"Dois andares do mesmo poder de julgar."],x.M)
C.cdB=w(["Em todo o territ\xf3rio nacional.","Capital e cidade pequena do interior.","Sem buraco de jurisdi\xe7\xe3o."],x.s)
C.d3l=new A.a4(C.bP,["Onde exerce",C.cdB,"O pa\xeds inteiro coberto."],x.M)
C.cm0=w(["Compet\xeancia de cada ju\xedzo respeitada.","Procedimento do C\xf3digo seguido.","Decis\xe3o fora da regra cabe recurso."],x.s)
C.d3D=new A.a4(C.bP,["Como exerce",C.cm0,"Poder com regra, n\xe3o vontade solta."],x.M)
C.coq=w([C.d3A,C.d3l,C.d3D],x.J)
C.cL3=w(["ju\xedzes e tribunais","todo o territ\xf3rio nacional","conforme o CPC"],x.s)
C.cPi=w(["Surge uma briga civil em qualquer cidade","O juiz local exerce a jurisdi\xe7\xe3o","Quem perde pode recorrer ao tribunal","A decis\xe3o \xe9 cumprida no territ\xf3rio nacional"],x.s)
C.cqx=w(["Quem","O que faz"],x.s)
C.cSS=w(["Juiz","Recebe a a\xe7\xe3o e sentencia"],x.s)
C.cSu=w(["Tribunal","Julga recursos e causas pr\xf3prias"],x.s)
C.cDb=w(["Os dois","Exercem conforme o CPC"],x.s)
C.cgO=w([C.cSS,C.cSu,C.cDb],x.E)
C.d5J=new A.a4(C.c0,["Juiz e tribunal",C.cqx,C.cgO],x.M)
C.d15=new A.a4(C.fZ,["Entenda o art. 16: jurisdi\xe7\xe3o civil em todo o territ\xf3rio","A jurisdi\xe7\xe3o civil \xe9 exercida pelos ju\xedzes e pelos tribunais em todo o territ\xf3rio nacional, conforme as disposi\xe7\xf5es deste C\xf3digo.",C.cqI,C.cnR,y.p,C.c8z,C.coq,C.cL3,C.cPi,C.d5J],x.M)
C.eP={texto:0,titulo:1,destaques:2,fluxo:3,tabela:4}
C.cGY=w(["fiado de R$ 26.000","juiz da comarca sentencia","tribunal mant\xe9m a condena\xe7\xe3o"],x.s)
C.cmt=w(["O fazendeiro para de pagar o fiado da mercearia","Seu Ant\xf4nio processa no f\xf3rum da comarca","O juiz condena e o tribunal mant\xe9m no recurso","A penhora alcan\xe7a os bens na fazenda"],x.s)
C.cew=w(["Etapa","Quem exerceu"],x.s)
C.cs8=w(["A\xe7\xe3o e senten\xe7a","Juiz da comarca"],x.s)
C.c6K=w(["Recurso","Tribunal de justi\xe7a"],x.s)
C.cZ2=w(["Penhora na fazenda","Jurisdi\xe7\xe3o cumprindo a decis\xe3o"],x.s)
C.cyW=w([C.cs8,C.c6K,C.cZ2],x.E)
C.d5I=new A.a4(C.c0,["No caso do seu Ant\xf4nio",C.cew,C.cyW],x.M)
C.d29=new A.a4(C.eP,["Seu Ant\xf4nio tem uma mercearia numa cidade pequena do interior e vendeu fiado para um fazendeiro da regi\xe3o, que acumulou R$ 26.000 em compras e parou de pagar. Seu Ant\xf4nio entrou com a a\xe7\xe3o de cobran\xe7a no f\xf3rum da pr\xf3pria comarca, e o juiz local citou o fazendeiro, ouviu as testemunhas da mercearia e sentenciou condenando ao pagamento. O fazendeiro recorreu, e o tribunal de justi\xe7a do estado revisou o caso e manteve a condena\xe7\xe3o. Quando ele tentou dizer que, por morar em fazenda longe da capital, nenhuma decis\xe3o alcan\xe7aria os bens dele, o oficial de justi\xe7a penhorou gado e equipamentos na propriedade para garantir o pagamento. Da cidade pequena ao tribunal, a jurisdi\xe7\xe3o civil foi exercida em todo o territ\xf3rio, conforme o CPC, como o art. 16 estabelece.","Seu Ant\xf4nio cobra o fiado da mercearia",C.cGY,C.cmt,C.d5I],x.M)
C.chu=w(["Pergunta: jurisdi\xe7\xe3o civil \xe9 exercida s\xf3 pelos tribunais? Resposta: n\xe3o. Pelos ju\xedzes e pelos tribunais, conforme o CPC.","Pergunta: cidade pequena do interior fica fora da jurisdi\xe7\xe3o civil? Resposta: n\xe3o. Ela \xe9 exercida em todo o territ\xf3rio nacional.","Pergunta: juiz exerce jurisdi\xe7\xe3o do jeito que quiser? Resposta: n\xe3o. Conforme as disposi\xe7\xf5es do CPC, compet\xeancia, procedimento e limites do C\xf3digo.","Pergunta: tribunal s\xf3 revisa decis\xe3o de juiz? Resposta: n\xe3o s\xf3. Ele julga recursos e tamb\xe9m as causas que a lei entrega direto a ele.","Pergunta: jurisdi\xe7\xe3o \xe9 s\xf3 declarar quem tem raz\xe3o? Resposta: n\xe3o. Inclui mandar cumprir a decis\xe3o, com penhora e execu\xe7\xe3o se precisar."],x.s)
C.d7A=new A.a4(C.e8,["Ju\xedzes e tribunais julgam em todo o Brasil","A jurisdi\xe7\xe3o civil \xe9 exercida pelos ju\xedzes e pelos tribunais em todo o territ\xf3rio nacional, conforme as disposi\xe7\xf5es do CPC.","Jurisdi\xe7\xe3o \xe9 o poder de dizer o direito no caso concreto, julgar a briga e mandar cumprir a decis\xe3o. No civil, esse poder mora nos ju\xedzes, que decidem em primeiro grau, e nos tribunais, que revisam e julgam os recursos e as causas pr\xf3prias. E ele cobre o pa\xeds inteiro: n\xe3o existe peda\xe7o do territ\xf3rio nacional sem jurisdi\xe7\xe3o civil, da capital \xe0 cidade pequena do interior. Conforme o CPC quer dizer que esse exerc\xedcio segue as regras do C\xf3digo, compet\xeancia, procedimento e limites desenhados nele, e n\xe3o a vontade solta de cada julgador.",C.d15,C.d29,C.chu,"metodo_leigo_cpc_lote_013_016_2026_12_20"],x.M)
C.cl2=w(["Com exclus\xe3o de qualquer outra: \xe9 compet\xeancia exclusiva, juiz estrangeiro n\xe3o substitui o brasileiro.","Im\xf3veis situados no Brasil: a\xe7\xf5es relativas a esses im\xf3veis s\xe3o conhecidas aqui.","Sucess\xe3o heredit\xe1ria: confirma\xe7\xe3o de testamento particular e invent\xe1rio e partilha de bens situados no Brasil.","Estrangeiro ou morando fora n\xe3o muda: autor da heran\xe7a estrangeiro ou domiciliado fora continua com invent\xe1rio aqui dos bens daqui.","Fim do casamento ou da uni\xe3o: div\xf3rcio, separa\xe7\xe3o judicial ou dissolu\xe7\xe3o de uni\xe3o est\xe1vel partilham os bens do Brasil aqui.","Titular estrangeiro tamb\xe9m n\xe3o muda: a partilha dos bens situados no Brasil \xe9 feita pela autoridade brasileira."],x.s)
C.cus=w(["Art. 23. Compete \xe0 autoridade judici\xe1ria brasileira, com exclus\xe3o de qualquer outra:","I - conhecer de a\xe7\xf5es relativas a im\xf3veis situados no Brasil;","II - em mat\xe9ria de sucess\xe3o heredit\xe1ria, proceder \xe0 confirma\xe7\xe3o de testamento particular e ao invent\xe1rio e \xe0 partilha de bens situados no Brasil, ainda que o autor da heran\xe7a seja de nacionalidade estrangeira ou tenha domic\xedlio fora do territ\xf3rio nacional;","III - em div\xf3rcio, separa\xe7\xe3o judicial ou dissolu\xe7\xe3o de uni\xe3o est\xe1vel, proceder \xe0 partilha de bens situados no Brasil, ainda que o titular seja de nacionalidade estrangeira ou tenha domic\xedlio fora do territ\xf3rio nacional."],x.s)
C.chH=w(["compet\xeancia exclusiva: s\xf3 aquele juiz pode decidir, com exclus\xe3o de qualquer outro.","sucess\xe3o heredit\xe1ria: a transmiss\xe3o dos bens de quem morreu para os herdeiros.","invent\xe1rio e partilha: levantar os bens da heran\xe7a e dividir entre os herdeiros.","autor da heran\xe7a: a pessoa que morreu e deixou os bens."],x.s)
C.cU2=w(["A\xe7\xe3o sobre im\xf3vel no Brasil.","Conhecimento pelo juiz daqui.","Exclus\xe3o de qualquer outro."],x.s)
C.d3F=new A.a4(C.bP,["Im\xf3vel aqui",C.cU2,"A terra manda no foro."],x.M)
C.clq=w(["Testamento particular confirmado aqui.","Invent\xe1rio e partilha dos bens daqui.","Mesmo com autor estrangeiro."],x.s)
C.d3v=new A.a4(C.bP,["Heran\xe7a aqui",C.clq,"Bens no Brasil, invent\xe1rio no Brasil."],x.M)
C.c6O=w(["Div\xf3rcio, separa\xe7\xe3o ou dissolu\xe7\xe3o.","Bens situados no Brasil.","Mesmo com titular de fora."],x.s)
C.d3p=new A.a4(C.bP,["Partilha aqui",C.c6O,"A divis\xe3o dos bens daqui \xe9 daqui."],x.M)
C.cPt=w([C.d3F,C.d3v,C.d3p],x.J)
C.cEq=w(["exclus\xe3o de qualquer outra","im\xf3veis situados no Brasil","invent\xe1rio e partilha aqui"],x.s)
C.cPm=w(["Existe im\xf3vel, heran\xe7a ou partilha no Brasil","A mat\xe9ria \xe9 das exclusivas do art. 23","Nenhum juiz estrangeiro decide no lugar","A autoridade brasileira julga e partilha"],x.s)
C.c5n=w(["Mat\xe9ria","Regra"],x.s)
C.cP1=w(["Im\xf3vel no Brasil","A\xe7\xe3o conhecida aqui"],x.s)
C.cXr=w(["Sucess\xe3o com bens aqui","Invent\xe1rio e partilha aqui"],x.s)
C.cbW=w(["Div\xf3rcio ou dissolu\xe7\xe3o","Partilha dos bens daqui aqui"],x.s)
C.c6M=w([C.cP1,C.cXr,C.cbW],x.E)
C.d5k=new A.a4(C.c0,["Compet\xeancia exclusiva do art. 23",C.c5n,C.c6M],x.M)
C.d12=new A.a4(C.fZ,["Entenda o art. 23: compet\xeancia exclusiva, sem juiz estrangeiro","Im\xf3vel no Brasil, invent\xe1rio e partilha de bens aqui e partilha no fim do casamento ou da uni\xe3o: s\xf3 a autoridade judici\xe1ria brasileira.",C.cl2,C.cus,y.o,C.chH,C.cPt,C.cEq,C.cPm,C.d5k],x.M)
C.ccY=w(["pai morava no Canad\xe1","casa em Curitiba","invent\xe1rio s\xf3 no Brasil"],x.s)
C.cK_=w(["O pai morre morando no Canad\xe1","Ele deixa casa e bens no Brasil","O invent\xe1rio dos bens daqui abre aqui","A partilha entrega a casa aos irm\xe3os"],x.s)
C.acE=w(["Fato","Consequ\xeancia"],x.s)
C.cJh=w(["Pai domiciliado fora","N\xe3o tira a compet\xeancia brasileira"],x.s)
C.c6f=w(["Casa situada no Brasil","Invent\xe1rio e partilha aqui"],x.s)
C.cWZ=w(["Juiz estrangeiro","Exclu\xeddo dessa partilha"],x.s)
C.cbL=w([C.cJh,C.c6f,C.cWZ],x.E)
C.d5v=new A.a4(C.c0,["No caso da Beatriz",C.acE,C.cbL],x.M)
C.d23=new A.a4(C.eP,["Beatriz e o irm\xe3o Rafael perderam o pai, que morava no Canad\xe1 havia vinte anos, mas mantinha uma casa em Curitiba e uma conta com investimentos no Brasil. Um primo sugeriu fazer todo o invent\xe1rio no Canad\xe1, onde o pai morava. Beatriz procurou um advogado e soube que a casa e os bens situados no Brasil entram em invent\xe1rio e partilha perante a autoridade judici\xe1ria brasileira, com exclus\xe3o de qualquer outra, mesmo o pai tendo domic\xedlio fora do pa\xeds. O invent\xe1rio brasileiro levantou a casa de Curitiba, pagou as d\xedvidas e partilhou o restante entre Beatriz e Rafael, sem depender de decis\xe3o canadense sobre os bens daqui.","Beatriz faz o invent\xe1rio da casa de Curitiba",C.ccY,C.cK_,C.d5v],x.M)
C.czT=w(["Pergunta: juiz estrangeiro pode decidir sobre im\xf3vel situado no Brasil? Resposta: n\xe3o. \xc9 compet\xeancia exclusiva da autoridade judici\xe1ria brasileira.","Pergunta: autor da heran\xe7a morando fora leva o invent\xe1rio dos bens do Brasil para fora? Resposta: n\xe3o. Invent\xe1rio e partilha de bens situados aqui s\xe3o feitos aqui.","Pergunta: testamento particular de bens no Brasil \xe9 confirmado onde? Resposta: no Brasil, em mat\xe9ria de sucess\xe3o heredit\xe1ria do inciso II.","Pergunta: div\xf3rcio feito fora partilha os bens situados no Brasil? Resposta: a partilha dos bens daqui compete \xe0 autoridade brasileira, com exclus\xe3o de qualquer outra.","Pergunta: titular estrangeiro muda a partilha dos bens do Brasil? Resposta: n\xe3o. Ainda que estrangeiro ou domiciliado fora, a partilha dos bens daqui \xe9 brasileira."],x.s)
C.d7B=new A.a4(C.e8,["Im\xf3vel, heran\xe7a e partilha no Brasil: s\xf3 juiz brasileiro","Compete \xe0 autoridade judici\xe1ria brasileira, com exclus\xe3o de qualquer outra, julgar a\xe7\xf5es relativas a im\xf3veis no Brasil, invent\xe1rio e partilha de bens situados aqui e partilha de bens no Brasil em div\xf3rcio, separa\xe7\xe3o ou dissolu\xe7\xe3o de uni\xe3o est\xe1vel.","Exclus\xe3o de qualquer outra \xe9 a for\xe7a do art. 23: nessas mat\xe9rias, nenhum juiz estrangeiro decide no lugar do brasileiro. Im\xf3vel situado no Brasil \xe9 discutido aqui. Sucess\xe3o heredit\xe1ria com bens aqui tem confirma\xe7\xe3o de testamento particular, invent\xe1rio e partilha no Brasil, mesmo que o autor da heran\xe7a seja estrangeiro ou more fora. Div\xf3rcio, separa\xe7\xe3o judicial ou dissolu\xe7\xe3o de uni\xe3o est\xe1vel com bens no Brasil tamb\xe9m tem a partilha feita aqui, ainda que o titular seja estrangeiro ou domiciliado fora.",C.d12,C.d23,C.czT,"metodo_leigo_cpc_lote_021_024_2026_12_20"],x.M)
C.Hf={contexto:0,partes:1,passos:2,ramos:3,resumo:4,termos:5,titulo:6,destaques:7,fluxo:8,tabela:9}
C.cGC=w(["Art. 10. O juiz n\xe3o pode decidir, em grau algum de jurisdi\xe7\xe3o, com base em fundamento a respeito do qual n\xe3o se tenha dado \xe0s partes oportunidade de se manifestar, ainda que se trate de mat\xe9ria sobre a qual deva decidir de of\xedcio."],x.s)
C.cEn=w(["O problema que a regra evita: a pessoa prepara a defesa inteira sobre um assunto e perde por outro motivo, que nunca foi discutido no processo.","Fundamento \xe9 a raz\xe3o de decidir: pode ser um fato, uma prova, uma lei ou uma interpreta\xe7\xe3o que sustenta o resultado da decis\xe3o.","Se o fundamento \xe9 novo, abre a palavra: antes de decidir com base nele, o juiz intima as partes para se manifestarem sobre aquele ponto espec\xedfico.","Mesmo mat\xe9ria de of\xedcio entra na regra: ainda que o juiz possa conhecer da quest\xe3o sozinho, sem pedido, ele n\xe3o pode us\xe1-la de surpresa para decidir.","Vale em qualquer grau: primeiro grau, apela\xe7\xe3o, recurso especial e extraordin\xe1rio, nenhum julgador pode surpreender as partes com fundamento n\xe3o debatido.","Decis\xe3o de surpresa cai: quem perdeu por fundamento nunca discutido pode recorrer e pedir a anula\xe7\xe3o, para o debate acontecer antes da nova decis\xe3o."],x.s)
C.eQ={itens:0,nota:1,titulo:2}
C.cX_=w(["Decidir por fundamento nunca debatido.","Surpreender quem preparou outra defesa."],x.s)
C.d4o=new A.a4(C.eQ,[C.cX_,"Surpresa n\xe3o \xe9 fundamento v\xe1lido.","O que \xe9 proibido"],x.M)
C.cTK=w(["Mostra o ponto novo \xe0s partes.","Abre prazo para os dois lados falarem.","S\xf3 depois decide usando aquele fundamento."],x.s)
C.d4D=new A.a4(C.eQ,[C.cTK,"Debate antes, decis\xe3o depois.","O que o juiz faz"],x.M)
C.cod=w(["Em qualquer grau de jurisdi\xe7\xe3o.","Tamb\xe9m em mat\xe9ria que ele conhece de of\xedcio."],x.s)
C.d4k=new A.a4(C.eQ,[C.cod,"Nem tribunal, nem of\xedcio, escapam da regra.","Onde vale"],x.M)
C.ccp=w([C.d4o,C.d4D,C.d4k],x.J)
C.cwG=w(["decis\xe3o de surpresa: decis\xe3o apoiada em fundamento que as partes nunca tiveram chance de discutir.","fundamento: a raz\xe3o que sustenta a decis\xe3o, seja fato, prova, lei ou interpreta\xe7\xe3o.","oportunidade de se manifestar: prazo e meio reais para falar sobre o ponto antes da decis\xe3o.","mat\xe9ria de of\xedcio: quest\xe3o que o juiz pode examinar por iniciativa pr\xf3pria, sem pedido das partes.","grau de jurisdi\xe7\xe3o: cada n\xedvel de julgamento, do juiz de primeiro grau aos tribunais superiores."],x.s)
C.cpL=w(["nada de surpresa","fundamento novo abre a palavra","vale em qualquer grau"],x.s)
C.c9Z=w(["O juiz enxerga um fundamento novo","Intima os dois lados sobre esse ponto","As partes se manifestam e provam","S\xf3 depois ele decide com esse fundamento"],x.s)
C.aat=w(["Ponto","Regra"],x.s)
C.c9Q=w(["Fundamento nunca debatido","N\xe3o pode sustentar a decis\xe3o"],x.s)
C.cQf=w(["Mat\xe9ria de of\xedcio","Tamb\xe9m exige debate antes"],x.s)
C.ceq=w(["Tribunal em recurso","Preso \xe0 mesma proibi\xe7\xe3o"],x.s)
C.chZ=w([C.c9Q,C.cQf,C.ceq],x.E)
C.d5T=new A.a4(C.c0,["Surpresa proibida",C.aat,C.chZ],x.M)
C.d1N=new A.a4(C.Hf,[y.d,C.cGC,C.cEn,C.ccp,"Em grau algum de jurisdi\xe7\xe3o o juiz decide com base em fundamento sobre o qual as partes n\xe3o tiveram oportunidade de se manifestar, ainda que seja mat\xe9ria de of\xedcio.",C.cwG,"Entenda o art. 10: fundamento novo, palavra aberta antes",C.cpL,C.c9Z,C.d5T],x.M)
C.chK=w(["prescri\xe7\xe3o levantada pela ju\xedza","cobran\xe7as por escrito","parcela prescrita separada"],x.s)
C.cgV=w(["Roberto e S\xe9rgio discutem os R$ 54.000","A ju\xedza percebe poss\xedvel prescri\xe7\xe3o","Os dois se manifestam sobre o prazo","A senten\xe7a usa a prescri\xe7\xe3o s\xf3 na parcela velha"],x.s)
C.cuc=w(["Momento","O que aconteceu"],x.s)
C.ch5=w(["Discuss\xe3o inicial","Valores, contrato e recibos"],x.s)
C.cnc=w(["Ponto novo da ju\xedza","Prescri\xe7\xe3o aberta ao debate"],x.s)
C.cc_=w(["Senten\xe7a","Decis\xe3o sem surpresa para ningu\xe9m"],x.s)
C.cVH=w([C.ch5,C.cnc,C.cc_],x.E)
C.d5o=new A.a4(C.c0,["No sal\xe3o do Roberto",C.cuc,C.cVH],x.M)
C.d28=new A.a4(C.eP,["Roberto alugou um sal\xe3o comercial para o inquilino S\xe9rgio e, depois de anos de alugu\xe9is atrasados, entrou com a a\xe7\xe3o cobrando R$ 54.000. Os dois lados discutiram o processo inteiro em torno dos valores: Roberto juntou o contrato e as planilhas, S\xe9rgio apresentou recibos e alegou que parte j\xe1 tinha sido paga em dinheiro. Ao estudar o caso para sentenciar, a ju\xedza percebeu um ponto que ningu\xe9m tinha levantado: parte da d\xedvida era muito antiga e podia estar prescrita, ou seja, velha demais para ser cobrada. Em vez de negar metade do pedido de surpresa na senten\xe7a, ela intimou Roberto e S\xe9rgio para se manifestarem sobre a prescri\xe7\xe3o. Roberto mostrou que tinha cobrado por escrito v\xe1rias vezes, interrompendo o prazo, e S\xe9rgio respondeu com os seus argumentos. S\xf3 depois desse debate a ju\xedza sentenciou, usando a prescri\xe7\xe3o apenas sobre a parcela que de fato estava prescrita. Se o caso subir em apela\xe7\xe3o e o tribunal enxergar outro fundamento novo, ter\xe1 de abrir a palavra aos dois do mesmo jeito, porque a proibi\xe7\xe3o da surpresa vale em qualquer grau.","Roberto responde sobre a prescri\xe7\xe3o antes da senten\xe7a",C.chK,C.cgV,C.d5o],x.M)
C.c8N=w(["Pergunta: se a mat\xe9ria \xe9 de ordem p\xfablica e o juiz pode conhec\xea-la de of\xedcio, ele pode decidir com base nela sem ouvir as partes? Resposta: n\xe3o. A regra alcan\xe7a expressamente a mat\xe9ria sobre a qual o juiz deva decidir de of\xedcio. Conhecer sozinho pode, surpreender n\xe3o.","Pergunta: a proibi\xe7\xe3o vale s\xf3 para o juiz de primeiro grau? Resposta: n\xe3o. Vale em grau algum de jurisdi\xe7\xe3o, incluindo tribunal de apela\xe7\xe3o e tribunais superiores.","Pergunta: basta a parte ter falado genericamente no processo para qualquer fundamento estar liberado? Resposta: n\xe3o. A oportunidade precisa ser sobre aquele fundamento espec\xedfico que vai sustentar a decis\xe3o.","Pergunta: o juiz pode usar fundamento novo se ele beneficiar a parte que n\xe3o foi ouvida? Resposta: a regra manda dar oportunidade de manifesta\xe7\xe3o \xe0s partes sobre o fundamento antes da decis\xe3o, sem transformar a surpresa em caminho normal de julgamento.","Pergunta: decis\xe3o de surpresa \xe9 s\xf3 um defeito pequeno, sem consequ\xeancia? Resposta: n\xe3o. Ela fere o contradit\xf3rio e pode ser anulada, para as partes debaterem o fundamento antes de nova decis\xe3o."],x.s)
C.d7C=new A.a4(C.e8,["Nada de decis\xe3o de surpresa","O juiz n\xe3o pode decidir usando um fundamento que nenhuma das partes teve chance de discutir. Se ele enxerga um ponto novo no caso, precisa abrir a palavra aos dois lados antes de decidir com base nele.","Vale para qualquer fundamento, inclusive aqueles que o juiz poderia levantar sozinho, sem pedido de ningu\xe9m, como prescri\xe7\xe3o ou falta de uma condi\xe7\xe3o da a\xe7\xe3o. Vale tamb\xe9m em qualquer inst\xe2ncia: juiz de primeiro grau, tribunal e tribunais superiores est\xe3o presos \xe0 mesma proibi\xe7\xe3o. Quem foi pego de surpresa por um fundamento nunca debatido pode pedir a anula\xe7\xe3o da decis\xe3o.",C.d1N,C.d28,C.c8N,"metodo_leigo_cpc_lote_009_012_2026_12_20"],x.M)
C.ckF=w(["Postular \xe9 pedir ao juiz: entrar com a a\xe7\xe3o, recorrer ou pedir uma provid\xeancia no processo.","Interesse \xe9 precisar do processo: a decis\xe3o tem de ser necess\xe1ria e \xfatil para proteger o direito.","Legitimidade \xe9 ser a pessoa certa: quem pede \xe9 o titular do direito ou quem a lei autoriza, e contra quem deve responder.","Os dois juntos: interesse sem legitimidade n\xe3o basta, e legitimidade sem interesse tamb\xe9m n\xe3o.","Curiosidade n\xe3o \xe9 interesse: querer saber da briga alheia ou fiscalizar por conta pr\xf3pria n\xe3o abre processo.","Sem um dos dois, o processo pode acabar sem m\xe9rito: o juiz reconhece a falta e extingue, sem dizer quem tinha raz\xe3o no fundo."],x.s)
C.cml=w(["Art. 17. Para postular em ju\xedzo \xe9 necess\xe1rio ter interesse e legitimidade."],x.s)
C.cMv=w(["postular em ju\xedzo: pedir ao Poder Judici\xe1rio, como autor, r\xe9u que se defende ou recorrente.","interesse processual: a necessidade e a utilidade da decis\xe3o para proteger o direito.","legitimidade: ser a pessoa certa da rela\xe7\xe3o, titular do direito ou autorizado pela lei.","m\xe9rito: o fundo da briga, quem tem raz\xe3o sobre o direito discutido."],x.s)
C.cqe=w(["Necessidade da decis\xe3o.","Utilidade do pedido.","Direito travado ou amea\xe7ado."],x.s)
C.d40=new A.a4(C.bP,["Interesse",C.cqe,"Processo precisa servir para alguma coisa."],x.M)
C.cPw=w(["Pessoa certa para pedir.","Contra a pessoa certa.","Titular ou autorizado pela lei."],x.s)
C.d4c=new A.a4(C.bP,["Legitimidade",C.cPw,"N\xe3o \xe9 qualquer um que entra."],x.M)
C.cyz=w(["Curiosidade n\xe3o abre processo.","Briga alheia fica com o dono.","Extin\xe7\xe3o sem julgar o m\xe9rito."],x.s)
C.d3B=new A.a4(C.bP,["Sem um dos dois",C.cyz,"A porta fecha na entrada."],x.M)
C.ctr=w([C.d40,C.d4c,C.d3B],x.J)
C.cLf=w(["interesse real","pessoa certa","os dois juntos"],x.s)
C.coH=w(["Surge um direito travado ou amea\xe7ado","A pessoa certa percebe a necessidade","Ela postula em ju\xedzo com interesse","O juiz examina o m\xe9rito da briga"],x.s)
C.cSG=w(["Requisito","Pergunta que responde"],x.s)
C.cfK=w(["Interesse","Preciso mesmo do juiz para resolver?"],x.s)
C.c7b=w(["Legitimidade","Sou a pessoa certa para pedir?"],x.s)
C.cHq=w(["Faltando um","Processo pode acabar sem m\xe9rito"],x.s)
C.ckP=w([C.cfK,C.c7b,C.cHq],x.E)
C.d5z=new A.a4(C.c0,["Interesse e legitimidade",C.cSG,C.ckP],x.M)
C.d0Z=new A.a4(C.fZ,["Entenda o art. 17: interesse e legitimidade, os dois juntos","Para postular em ju\xedzo \xe9 necess\xe1rio ter interesse e legitimidade.",C.ckF,C.cml,y.p,C.cMv,C.ctr,C.cLf,C.coH,C.d5z],x.M)
C.cph=w(["carro amassado na feira","preju\xedzo de R$ 4.700","vizinho sem legitimidade"],x.s)
C.csZ=w(["O motorista bate no carro de Renata e foge","Ele se recusa a pagar o conserto","Renata, dona do carro, entra com a a\xe7\xe3o","O juiz condena o motorista a pagar"],x.s)
C.caF=w(["Pessoa","Situa\xe7\xe3o"],x.s)
C.c5Z=w(["Renata","Interesse e legitimidade, pode postular"],x.s)
C.cYh=w(["Vizinho indignado","Sem legitimidade, n\xe3o pode"],x.s)
C.cIZ=w(["Motorista que bateu","R\xe9u certo da cobran\xe7a"],x.s)
C.cEH=w([C.c5Z,C.cYh,C.cIZ],x.E)
C.d5E=new A.a4(C.c0,["No caso da Renata",C.caF,C.cEH],x.M)
C.d24=new A.a4(C.eP,["Renata estacionou o carro na rua da feira e, ao voltar, encontrou a lateral amassada e um bilhete do motorista que bateu e fugiu, com a placa anotada por um feirante. O conserto ficou em R$ 4.700 e o motorista se recusou a pagar, dizendo que a culpa era do tr\xe2nsito. Renata entrou com a a\xe7\xe3o cobrando o conserto: ela tem interesse, porque sem a decis\xe3o do juiz o preju\xedzo fica no bolso dela, e tem legitimidade, porque o carro amassado \xe9 dela e quem bateu \xe9 o r\xe9u certo. O vizinho de Renata, que achou o caso um absurdo e queria processar o motorista por conta pr\xf3pria, n\xe3o poderia: o dano n\xe3o \xe9 dele, falta legitimidade, por maior que seja a indigna\xe7\xe3o. O juiz julgou o pedido de Renata e condenou o motorista a pagar o conserto, exatamente porque quem postulou tinha interesse e legitimidade, como o art. 17 exige.","Renata cobra o conserto do carro amassado",C.cph,C.csZ,C.d5E],x.M)
C.ck6=w(["Pergunta: basta ter interesse para postular em ju\xedzo? Resposta: n\xe3o. O art. 17 exige interesse e legitimidade, os dois juntos.","Pergunta: posso processar quem prejudicou meu vizinho porque achei injusto? Resposta: n\xe3o. Sem ser o titular do direito ou autorizado pela lei, falta legitimidade.","Pergunta: interesse \xe9 s\xf3 vontade de entrar com processo? Resposta: n\xe3o. \xc9 necessidade e utilidade da decis\xe3o para proteger o direito.","Pergunta: faltando legitimidade, o juiz julga o m\xe9rito mesmo assim? Resposta: n\xe3o. O processo pode ser extinto sem resolu\xe7\xe3o do m\xe9rito.","Pergunta: legitimidade vale s\xf3 para o autor? Resposta: n\xe3o. O r\xe9u tamb\xe9m precisa ser a pessoa certa para responder pela rela\xe7\xe3o discutida."],x.s)
C.d7D=new A.a4(C.e8,["Para entrar no processo, precisa ser o seu caso","Para postular em ju\xedzo \xe9 necess\xe1rio ter interesse e legitimidade: a pessoa precisa de um motivo real para o processo e ser a pessoa certa para pedir aquele direito.","Interesse \xe9 a necessidade e a utilidade do processo: sem a decis\xe3o do juiz, o direito fica travado ou amea\xe7ado, e a decis\xe3o pedida precisa servir para resolver. Legitimidade \xe9 ser o dono da rela\xe7\xe3o discutida: quem sofreu o dano cobra, quem deve responde. Curiosidade, vontade de ajudar sem autoriza\xe7\xe3o ou briga dos outros n\xe3o abrem a porta do processo. Faltando interesse ou legitimidade, o juiz pode extinguir o processo sem julgar o m\xe9rito, porque a a\xe7\xe3o nasceu com a pessoa errada ou sem necessidade.",C.d0Z,C.d24,C.ck6,"metodo_leigo_cpc_lote_017_020_2026_12_20"],x.M)
C.cEB=w(["Tratado como base: a coopera\xe7\xe3o segue o tratado internacional de que o Brasil faz parte.","Devido processo no Estado requerente: o pedido precisa respeitar as garantias de quem pede e de quem \xe9 atingido.","Igualdade de tratamento: nacionais e estrangeiros, residentes ou n\xe3o, acessam a justi\xe7a em igualdade, com assist\xeancia aos necessitados.","Publicidade com sigilo protegido: o processo \xe9 p\xfablico, salvo sigilo previsto na lei brasileira ou na do Estado requerente.","Autoridade central e informa\xe7\xf5es: existe canal oficial para receber e transmitir pedidos, inclusive com transmiss\xe3o espont\xe2nea de informa\xe7\xf5es.","Sem tratado, reciprocidade diplom\xe1tica: a coopera\xe7\xe3o pode se apoiar em reciprocidade, sem exigi-la para homologar senten\xe7a estrangeira e sem ferir normas fundamentais brasileiras."],x.s)
C.cDD=w(["Art. 26. A coopera\xe7\xe3o jur\xeddica internacional ser\xe1 regida por tratado de que o Brasil faz parte e observar\xe1:","I - o respeito \xe0s garantias do devido processo legal no Estado requerente;","II - a igualdade de tratamento entre nacionais e estrangeiros, residentes ou n\xe3o no Brasil, em rela\xe7\xe3o ao acesso \xe0 justi\xe7a e \xe0 tramita\xe7\xe3o dos processos, assegurando-se assist\xeancia judici\xe1ria aos necessitados;","III - a publicidade processual, exceto nas hip\xf3teses de sigilo previstas na legisla\xe7\xe3o brasileira ou na do Estado requerente;","IV - a exist\xeancia de autoridade central para recep\xe7\xe3o e transmiss\xe3o dos pedidos de coopera\xe7\xe3o;","V - a espontaneidade na transmiss\xe3o de informa\xe7\xf5es a autoridades estrangeiras.","\xa7 1\xba Na aus\xeancia de tratado, a coopera\xe7\xe3o jur\xeddica internacional poder\xe1 realizar-se com base em reciprocidade, manifestada por via diplom\xe1tica.","\xa7 2\xba N\xe3o se exigir\xe1 a reciprocidade referida no \xa7 1\xba para homologa\xe7\xe3o de senten\xe7a estrangeira.","\xa7 3\xba Na coopera\xe7\xe3o jur\xeddica internacional n\xe3o ser\xe1 admitida a pr\xe1tica de atos que contrariem ou que produzam resultados incompat\xedveis com as normas fundamentais que regem o Estado brasileiro.","\xa7 4\xba O Minist\xe9rio da Justi\xe7a exercer\xe1 as fun\xe7\xf5es de autoridade central na aus\xeancia de designa\xe7\xe3o espec\xedfica."],x.s)
C.cgi=w(["Estado requerente: o pa\xeds que pede a coopera\xe7\xe3o.","autoridade central: o \xf3rg\xe3o oficial que recebe e transmite os pedidos entre pa\xedses.","reciprocidade: cooperar porque o outro pa\xeds tamb\xe9m coopera em situa\xe7\xe3o parecida.","homologa\xe7\xe3o: reconhecimento de senten\xe7a estrangeira para produzir efeitos no Brasil."],x.s)
C.cbt=w(["Devido processo legal.","Igualdade de tratamento.","Assist\xeancia aos necessitados."],x.s)
C.d3z=new A.a4(C.bP,["As garantias",C.cbt,"Cooperar n\xe3o atropela direitos."],x.M)
C.ctW=w(["Autoridade central recebe.","Autoridade central transmite.","Informa\xe7\xf5es podem ir espontaneamente."],x.s)
C.d3Q=new A.a4(C.bP,["O canal",C.ctW,"Pedido tem caminho oficial."],x.M)
C.cXV=w(["Sem tratado, reciprocidade diplom\xe1tica.","Homologa\xe7\xe3o dispensa reciprocidade.","Normas fundamentais brasileiras travam o ato."],x.s)
C.d3M=new A.a4(C.bP,["Os limites",C.cXV,"A ponte tem regras e fronteira."],x.M)
C.cOX=w([C.d3z,C.d3Q,C.d3M],x.J)
C.cRY=w(["tratado rege a coopera\xe7\xe3o","igualdade de tratamento","autoridade central"],x.s)
C.c71=w(["Um pa\xeds precisa de ajuda jur\xeddica do Brasil","O tratado ou a reciprocidade abre o caminho","A autoridade central recebe e transmite o pedido","O ato acontece com garantias e limites"],x.s)
C.cWs=w(["Base","Como funciona"],x.s)
C.cp1=w(["Com tratado","O tratado de que o Brasil faz parte rege"],x.s)
C.cRo=w(["Sem tratado","Reciprocidade por via diplom\xe1tica"],x.s)
C.cXF=w(["Sem autoridade designada","Minist\xe9rio da Justi\xe7a exerce a fun\xe7\xe3o"],x.s)
C.cqQ=w([C.cp1,C.cRo,C.cXF],x.E)
C.d54=new A.a4(C.c0,["As bases do art. 26",C.cWs,C.cqQ],x.M)
C.d1_=new A.a4(C.fZ,["Entenda o art. 26: as regras da ponte jur\xeddica entre pa\xedses","Tratado manda na coopera\xe7\xe3o, com garantias do devido processo, igualdade, publicidade, autoridade central e limite nas normas fundamentais brasileiras.",C.cEB,C.cDD,y.k,C.cgi,C.cOX,C.cRY,C.c71,C.d54],x.M)
C.ceW=w(["testemunha mora no Brasil","pedido pela autoridade central","assist\xeancia judici\xe1ria garantida"],x.s)
C.cpM=w(["O processo estrangeiro precisa de testemunha aqui","O pedido chega pela autoridade central","Paulo recebe assist\xeancia e igualdade","A testemunha \xe9 ouvida com garantias"],x.s)
C.cFg=w(["Garantia","Onde aparece"],x.s)
C.cfM=w(["Autoridade central","Recebe e transmite o pedido"],x.s)
C.ckq=w(["Igualdade","Brasileiro e estrangeiro no mesmo acesso"],x.s)
C.cUs=w(["Assist\xeancia judici\xe1ria","Paulo necessitado n\xe3o fica sem defesa"],x.s)
C.c6Z=w([C.cfM,C.ckq,C.cUs],x.E)
C.d5p=new A.a4(C.c0,["No caso do Paulo",C.cFg,C.c6Z],x.M)
C.d21=new A.a4(C.eP,["Paulo \xe9 brasileiro e responde a um processo no exterior em que uma testemunha importante mora no Brasil. A autoridade estrangeira enviou pedido de coopera\xe7\xe3o para ouvir essa testemunha, e o pedido chegou pela autoridade central brasileira. Paulo, que n\xe3o tinha dinheiro para advogado no Brasil, recebeu assist\xeancia judici\xe1ria e foi tratado em igualdade com um estrangeiro na mesma situa\xe7\xe3o. A audi\xeancia respeitou o devido processo e a publicidade cab\xedvel, sem expor dado protegido por sigilo. A coopera\xe7\xe3o andou pelo canal oficial, exatamente como o art. 26 organiza a ponte entre os pa\xedses.","Paulo recebe assist\xeancia na coopera\xe7\xe3o",C.ceW,C.cpM,C.d5p],x.M)
C.crY=w(["Pergunta: coopera\xe7\xe3o internacional s\xf3 existe com tratado? Resposta: n\xe3o. Sem tratado, pode se basear em reciprocidade manifestada por via diplom\xe1tica.","Pergunta: homologa\xe7\xe3o de senten\xe7a estrangeira exige reciprocidade? Resposta: n\xe3o. O par\xe1grafo 2\xba dispensa essa exig\xeancia.","Pergunta: estrangeiro n\xe3o residente pode ser tratado pior no acesso \xe0 justi\xe7a? Resposta: n\xe3o. O artigo manda igualdade entre nacionais e estrangeiros, residentes ou n\xe3o.","Pergunta: publicidade da coopera\xe7\xe3o \xe9 absoluta? Resposta: n\xe3o. H\xe1 exce\xe7\xe3o para sigilo previsto na lei brasileira ou na do Estado requerente.","Pergunta: quem \xe9 a autoridade central se ningu\xe9m foi designado? Resposta: o Minist\xe9rio da Justi\xe7a exerce as fun\xe7\xf5es na aus\xeancia de designa\xe7\xe3o espec\xedfica."],x.s)
C.d7E=new A.a4(C.e8,["Coopera\xe7\xe3o entre pa\xedses com tratado, igualdade e autoridade central","A coopera\xe7\xe3o jur\xeddica internacional \xe9 regida por tratado de que o Brasil faz parte e observa devido processo legal, igualdade de tratamento, publicidade, autoridade central e transmiss\xe3o espont\xe2nea de informa\xe7\xf5es.","Sem tratado, a coopera\xe7\xe3o pode acontecer com base em reciprocidade manifestada por via diplom\xe1tica, mas reciprocidade n\xe3o \xe9 exigida para homologa\xe7\xe3o de senten\xe7a estrangeira. Nenhum ato pode contrariar ou produzir resultado incompat\xedvel com as normas fundamentais do Estado brasileiro. Se n\xe3o houver designa\xe7\xe3o espec\xedfica, o Minist\xe9rio da Justi\xe7a exerce as fun\xe7\xf5es de autoridade central, que recebe e transmite os pedidos.",C.d1_,C.d21,C.crY,"metodo_leigo_cpc_lote_025_028_2026_12_20"],x.M)
C.cYD=w(["Regra: direito alheio em nome pr\xf3prio, n\xe3o. Quem pleiteia \xe9 o dono do direito.","Exce\xe7\xe3o autorizada: quando o ordenamento jur\xeddico permite, outra pessoa defende o direito em nome pr\xf3prio.","Isso \xe9 substitui\xe7\xe3o processual: o substituto entra como parte, mas o direito defendido \xe9 do substitu\xeddo.","Exemplos cl\xe1ssicos: sindicato pela categoria e associa\xe7\xe3o pelos associados, nos casos que a lei prev\xea.","O substitu\xeddo pode entrar junto: como assistente litisconsorcial, acompanhando a defesa do direito dele.","Boa inten\xe7\xe3o n\xe3o autoriza: amizade, parentesco ou indigna\xe7\xe3o, sem previs\xe3o no ordenamento, n\xe3o bastam."],x.s)
C.cHx=w(["Art. 18. Ningu\xe9m poder\xe1 pleitear direito alheio em nome pr\xf3prio, salvo quando autorizado pelo ordenamento jur\xeddico.","Par\xe1grafo \xfanico. Havendo substitui\xe7\xe3o processual, o substitu\xeddo poder\xe1 intervir como assistente litisconsorcial."],x.s)
C.c5e=w(["direito alheio: o direito que pertence a outra pessoa.","substitui\xe7\xe3o processual: defender em nome pr\xf3prio, com autoriza\xe7\xe3o da lei, o direito de outra pessoa.","substitu\xeddo: o dono do direito defendido pelo substituto.","assistente litisconsorcial: o substitu\xeddo que entra no processo ao lado do substituto para ajudar na defesa."],x.s)
C.cpX=w(["Direito alheio, dono pleiteia.","Em nome pr\xf3prio, s\xf3 o titular.","Boa inten\xe7\xe3o n\xe3o autoriza."],x.s)
C.d3x=new A.a4(C.bP,["Regra",C.cpX,"O dono decide pelo direito dele."],x.M)
C.cLT=w(["Autoriza\xe7\xe3o do ordenamento jur\xeddico.","Substitui\xe7\xe3o processual.","Sindicato e associa\xe7\xe3o nos casos da lei."],x.s)
C.d3Z=new A.a4(C.bP,["Exce\xe7\xe3o",C.cLT,"Exce\xe7\xe3o escrita na lei."],x.M)
C.c5O=w(["Direito continua sendo dele.","Pode intervir no processo.","Entra como assistente litisconsorcial."],x.s)
C.d47=new A.a4(C.bP,["Substitu\xeddo",C.c5O,"Ele acompanha a pr\xf3pria defesa."],x.M)
C.cCW=w([C.d3x,C.d3Z,C.d47],x.J)
C.cXL=w(["direito alheio n\xe3o","exce\xe7\xe3o com autoriza\xe7\xe3o","substitu\xeddo pode entrar"],x.s)
C.cnk=w(["O direito pertence a outra pessoa","A lei autoriza algu\xe9m a defend\xea-lo","O substituto pleiteia em nome pr\xf3prio","O substitu\xeddo pode entrar como assistente"],x.s)
C.cjX=w(["Situa\xe7\xe3o","Pode pleitear?"],x.s)
C.caC=w(["Amigo indignado, sem lei","N\xe3o, direito alheio"],x.s)
C.cr0=w(["Sindicato pela categoria","Sim, substitui\xe7\xe3o autorizada"],x.s)
C.c90=w(["Trabalhador substitu\xeddo","Pode entrar como assistente"],x.s)
C.ctl=w([C.caC,C.cr0,C.c90],x.E)
C.d5R=new A.a4(C.c0,["Regra e exce\xe7\xe3o",C.cjX,C.ctl],x.M)
C.d0Y=new A.a4(C.fZ,["Entenda o art. 18: direito alheio s\xf3 com autoriza\xe7\xe3o","Ningu\xe9m poder\xe1 pleitear direito alheio em nome pr\xf3prio, salvo quando autorizado pelo ordenamento jur\xeddico. Havendo substitui\xe7\xe3o processual, o substitu\xeddo poder\xe1 intervir como assistente litisconsorcial.",C.cYD,C.cHx,y.p,C.c5e,C.cCW,C.cXL,C.cnk,C.d5R],x.M)
C.cmM=w(["horas extras cortadas","sindicato autorizado pela lei","Jorge entra como assistente"],x.s)
C.cgx=w(["A f\xe1brica corta as horas extras da categoria","Os trabalhadores t\xeam medo de processar sozinhos","O sindicato pleiteia em nome pr\xf3prio","Jorge interv\xe9m como assistente litisconsorcial"],x.s)
C.cfs=w(["Quem","Papel no processo"],x.s)
C.c8X=w(["Sindicato","Substituto, pleiteia em nome pr\xf3prio"],x.s)
C.cVx=w(["Jorge e colegas","Substitu\xeddos, donos do direito"],x.s)
C.cxW=w(["Colega sem autoriza\xe7\xe3o","N\xe3o pode pleitear direito alheio"],x.s)
C.cPS=w([C.c8X,C.cVx,C.cxW],x.E)
C.d5e=new A.a4(C.c0,["No caso do Jorge",C.cfs,C.cPS],x.M)
C.d27=new A.a4(C.eP,["A f\xe1brica onde Jorge trabalha cortou as horas extras de toda a categoria sem pagar o que j\xe1 tinha sido trabalhado, e muitos colegas tinham medo de processar sozinhos e perder o emprego. O sindicato da categoria entrou com a a\xe7\xe3o em nome pr\xf3prio cobrando as horas extras de todos os trabalhadores, porque a Constitui\xe7\xe3o e a lei autorizam o sindicato a defender os direitos da categoria: \xe9 substitui\xe7\xe3o processual, o direito \xe9 dos trabalhadores, mas quem pleiteia \xe9 o sindicato. Jorge, um dos substitu\xeddos, pediu para intervir no processo como assistente litisconsorcial, juntando os cart\xf5es de ponto dele e acompanhando as audi\xeancias ao lado do sindicato. Quando um colega de outra f\xe1brica, sem autoriza\xe7\xe3o nenhuma, tentou cobrar em nome pr\xf3prio o direito dos vizinhos de bairro, o juiz n\xe3o aceitou: direito alheio em nome pr\xf3prio s\xf3 com autoriza\xe7\xe3o do ordenamento jur\xeddico, como o art. 18 estabelece.","O sindicato cobra as horas extras da categoria",C.cmM,C.cgx,C.d5e],x.M)
C.cYa=w(["Pergunta: posso pleitear o direito do meu amigo em nome pr\xf3prio porque ele autorizou de boca? Resposta: n\xe3o. A autoriza\xe7\xe3o precisa vir do ordenamento jur\xeddico, n\xe3o da amizade.","Pergunta: na substitui\xe7\xe3o processual, o direito passa a ser do substituto? Resposta: n\xe3o. O direito continua do substitu\xeddo, o substituto s\xf3 defende em nome pr\xf3prio.","Pergunta: o substitu\xeddo fica de fora do processo? Resposta: n\xe3o precisa. Ele pode intervir como assistente litisconsorcial.","Pergunta: sindicato defendendo a categoria \xe9 exemplo de substitui\xe7\xe3o processual? Resposta: sim, \xe9 um dos exemplos cl\xe1ssicos autorizados pelo ordenamento.","Pergunta: assistente litisconsorcial \xe9 o mesmo que testemunha? Resposta: n\xe3o. Ele \xe9 parte ao lado do substituto, defendendo o pr\xf3prio direito, n\xe3o s\xf3 contando o que viu."],x.s)
C.d7F=new A.a4(C.e8,["Direito dos outros, s\xf3 com autoriza\xe7\xe3o da lei","Ningu\xe9m pode pleitear direito alheio em nome pr\xf3prio, salvo quando autorizado pelo ordenamento jur\xeddico. Havendo substitui\xe7\xe3o processual, o substitu\xeddo pode intervir como assistente litisconsorcial.","A regra protege o dono do direito: s\xf3 ele decide se processa, quando e como. A exce\xe7\xe3o \xe9 a substitui\xe7\xe3o processual, quando a lei autoriza algu\xe9m a defender em nome pr\xf3prio o direito de outra pessoa, como o sindicato defendendo a categoria e a associa\xe7\xe3o defendendo os associados nos casos previstos. Quem substitui \xe9 parte no processo, mas o direito continua sendo do substitu\xeddo, que pode entrar ao lado dele como assistente litisconsorcial para acompanhar e ajudar na defesa do pr\xf3prio direito. Autoriza\xe7\xe3o de boca, amizade ou boa inten\xe7\xe3o n\xe3o substituem a autoriza\xe7\xe3o do ordenamento jur\xeddico.",C.d0Y,C.d27,C.cYa,"metodo_leigo_cpc_lote_017_020_2026_12_20"],x.M)
C.caA=w(["Tr\xeas territ\xf3rios: processos eleitorais, trabalhistas e administrativos podem receber a ajuda do CPC.","Na aus\xeancia de norma: o CPC s\xf3 entra onde a lei pr\xf3pria n\xe3o regulou aquele ponto. Sil\xeancio da lei especial \xe9 a porta de entrada.","Supletiva completa: falta a regra do ponto, o CPC empresta a dele para o processo andar.","Subsidi\xe1ria ajuda: a regra pr\xf3pria existe, mas n\xe3o resolve sozinha, e o CPC ajuda a interpretar e aplicar.","N\xe3o atropela a lei especial: onde a CLT, a lei eleitoral ou a lei administrativa t\xeam regra pr\xf3pria, \xe9 ela que manda.","Reserva, n\xe3o substituto: o CPC \xe9 o plano B do sistema, para nenhum processo ficar sem caminho por falta de regra."],x.s)
C.cgv=w(["Art. 15. Na aus\xeancia de normas que regulem processos eleitorais, trabalhistas ou administrativos, as disposi\xe7\xf5es deste C\xf3digo lhes ser\xe3o aplicadas supletiva e subsidiariamente."],x.s)
C.cHv=w(["aplica\xe7\xe3o supletiva: completar o que falta na lei pr\xf3pria com a regra do CPC.","aplica\xe7\xe3o subsidi\xe1ria: usar o CPC para ajudar a interpretar e aplicar a regra especial existente.","processo administrativo: o procedimento dentro da Administra\xe7\xe3o P\xfablica, como um recurso contra multa ou benef\xedcio negado.","lei especial: a norma pr\xf3pria daquele processo, como a CLT no trabalhista e o C\xf3digo Eleitoral no eleitoral."],x.s)
C.cl8=w(["Processo eleitoral sem regra do ponto.","Processo trabalhista com buraco na CLT.","Processo administrativo sem forma prevista."],x.s)
C.d3w=new A.a4(C.bP,["Onde entra",C.cl8,"S\xf3 na aus\xeancia de norma pr\xf3pria."],x.M)
C.cqn=w(["Supletiva, completando o que falta.","Subsidi\xe1ria, ajudando a interpretar.","Sem atropelar a lei especial."],x.s)
C.d3r=new A.a4(C.bP,["Como entra",C.cqn,"Reserva que completa, n\xe3o substitui."],x.M)
C.c9x=w(["Regra pr\xf3pria existente continua mandando.","CPC n\xe3o muda prazo da CLT por vontade.","Compatibilidade com o processo especial."],x.s)
C.d3q=new A.a4(C.bP,["Limite",C.c9x,"Ajuda s\xf3 onde cabe."],x.M)
C.cql=w([C.d3w,C.d3r,C.d3q],x.J)
C.csY=w(["na aus\xeancia de regra","supletiva e subsidi\xe1ria","n\xe3o atropela a lei especial"],x.s)
C.cjI=w(["O processo especial silencia num ponto","N\xe3o h\xe1 norma pr\xf3pria para aquilo","O CPC empresta a regra dele","O processo anda sem atropelar a lei especial"],x.s)
C.cbs=w(["Jeito","O que faz"],x.s)
C.chd=w(["Supletiva","Completa a regra que falta"],x.s)
C.cEO=w(["Subsidi\xe1ria","Ajuda a interpretar a que existe"],x.s)
C.cWp=w(["Lei especial com regra","\xc9 ela que vale, CPC n\xe3o entra"],x.s)
C.csm=w([C.chd,C.cEO,C.cWp],x.E)
C.d59=new A.a4(C.c0,["Supletiva e subsidi\xe1ria",C.cbs,C.csm],x.M)
C.d13=new A.a4(C.fZ,["Entenda o art. 15: o CPC como reserva dos outros processos","Na aus\xeancia de normas que regulem processos eleitorais, trabalhistas ou administrativos, o CPC se aplica supletiva e subsidiariamente.",C.caA,C.cgv,y.g,C.cHv,C.cql,C.csY,C.cjI,C.d59],x.M)
C.cDI=w(["multa da prefeitura","lei municipal sem intima\xe7\xe3o","CPC completando o buraco"],x.s)
C.clZ=w(["S\xf4nia recorre da multa no processo administrativo","A lei municipal n\xe3o regula a intima\xe7\xe3o","A servidora aplica a intima\xe7\xe3o do CPC supletivamente","S\xf4nia se defende a tempo e a multa cai"],x.s)
C.agl=w(["Ponto","Regra aplicada"],x.s)
C.czr=w(["Prazo do recurso","Lei municipal, regra pr\xf3pria"],x.s)
C.chl=w(["Forma da intima\xe7\xe3o","CPC, de forma supletiva"],x.s)
C.cMi=w(["Resultado","Defesa a tempo, multa anulada"],x.s)
C.cmg=w([C.czr,C.chl,C.cMi],x.E)
C.d5t=new A.a4(C.c0,["No caso da S\xf4nia",C.agl,C.cmg],x.M)
C.d1U=new A.a4(C.eP,["S\xf4nia recebeu uma multa da prefeitura por uma placa na fachada da sua papelaria e entrou com recurso no processo administrativo municipal. A lei do munic\xedpio regulava o recurso e o prazo, mas n\xe3o dizia nada sobre como ela seria intimada da decis\xe3o nem sobre o que acontecia se a intima\xe7\xe3o fosse feita para endere\xe7o errado. A servidora que cuidava do caso aplicou, nesse buraco, as regras de intima\xe7\xe3o do CPC, de forma supletiva: intima\xe7\xe3o no endere\xe7o certo, com prazo contado do jeito do C\xf3digo. S\xf4nia foi intimada corretamente, apresentou a defesa a tempo e a multa caiu porque a placa estava regular. O prazo do recurso continuou sendo o da lei municipal, porque ali havia regra pr\xf3pria. O CPC s\xf3 emprestou a regra onde a lei do processo administrativo silenciava, como o art. 15 permite.","S\xf4nia, a multa da placa e a regra emprestada",C.cDI,C.clZ,C.d5t],x.M)
C.cw5=w(["Pergunta: o CPC substitui a CLT no processo trabalhista? Resposta: n\xe3o. Ele s\xf3 entra na aus\xeancia de norma trabalhista, de forma supletiva e subsidi\xe1ria.","Pergunta: supletiva e subsidi\xe1ria s\xe3o a mesma coisa? Resposta: n\xe3o. Supletiva completa a regra que falta, subsidi\xe1ria ajuda a interpretar a que existe.","Pergunta: onde a lei eleitoral tem regra pr\xf3pria, o CPC pode trocar por outra? Resposta: n\xe3o. Havendo norma pr\xf3pria, \xe9 ela que vale e o CPC n\xe3o atropela.","Pergunta: processo administrativo tamb\xe9m pode receber regra do CPC? Resposta: sim. O art. 15 cita eleitorais, trabalhistas e administrativos.","Pergunta: o CPC entra mesmo havendo regra especial clara sobre o ponto? Resposta: n\xe3o. A porta de entrada \xe9 a aus\xeancia de norma que regule aquele ponto."],x.s)
C.d7G=new A.a4(C.e8,["Onde falta regra, o CPC empresta a dele","Na aus\xeancia de normas que regulem processos eleitorais, trabalhistas ou administrativos, as disposi\xe7\xf5es do CPC se aplicam de forma supletiva e subsidi\xe1ria.","Supletiva \xe9 completar o que falta: a lei pr\xf3pria existe, mas n\xe3o cuidou de um ponto, e o CPC preenche o buraco. Subsidi\xe1ria \xe9 ajudar a interpretar e aplicar a regra que existe, quando ela n\xe3o resolve sozinha. O CPC n\xe3o atropela a lei eleitoral, a CLT ou a lei do processo administrativo: onde elas t\xeam regra pr\xf3pria, \xe9 ela que vale. Ele entra como reserva, para o processo n\xe3o ficar sem caminho quando a norma especial silencia, como numa intima\xe7\xe3o, num prazo ou numa forma de prova n\xe3o previstos.",C.d13,C.d1U,C.cw5,"metodo_leigo_cpc_lote_013_016_2026_12_20"],x.M)
C.c7t=w(["Regra da casa: processo civil julgado no Brasil anda pelas normas processuais brasileiras, do primeiro ato at\xe9 o recurso.","Vale com estrangeiro no meio: empresa de outro pa\xeds, contrato assinado fora ou bem no exterior n\xe3o mudam, sozinhos, a regra do processo daqui.","Exce\xe7\xe3o tem endere\xe7o certo: s\xf3 disposi\xe7\xe3o espec\xedfica de tratado, conven\xe7\xe3o ou acordo internacional de que o Brasil seja parte afasta a regra brasileira.","Espec\xedfica quer dizer sobre aquele ponto: o tratado pode cuidar da cita\xe7\xe3o no exterior ou da prova colhida fora, e o resto do processo continua pelo CPC.","Cl\xe1usula do contrato n\xe3o \xe9 tratado: as partes podem escolher muita coisa no neg\xf3cio, mas n\xe3o trocam a lei processual do juiz brasileiro por vontade pr\xf3pria.","Se n\xe3o h\xe1 tratado sobre o ponto, aplica o CPC inteiro, sem importar prazo, forma ou recurso de outro pa\xeds."],x.s)
C.cf3=w(["Art. 13. A jurisdi\xe7\xe3o civil ser\xe1 regida pelas normas processuais brasileiras, ressalvadas as disposi\xe7\xf5es espec\xedficas previstas em tratados, conven\xe7\xf5es ou acordos internacionais de que o Brasil seja parte."],x.s)
C.cJg=w(["jurisdi\xe7\xe3o civil: o poder de julgar as causas civis, exercido pelos ju\xedzes e tribunais brasileiros.","normas processuais brasileiras: as regras de como o processo anda aqui, CPC e leis processuais do Brasil.","tratado, conven\xe7\xe3o ou acordo internacional: compromisso firmado entre pa\xedses, que o Brasil assinou e incorporou.","disposi\xe7\xe3o espec\xedfica: a regra do tratado sobre aquele ponto exato do processo, n\xe3o uma autoriza\xe7\xe3o geral para usar lei estrangeira."],x.s)
C.cGl=w(["Cita\xe7\xe3o, prazos e provas pelo CPC.","Audi\xeancia e recursos pela lei brasileira.","Vale com parte estrangeira no processo."],x.s)
C.d43=new A.a4(C.bP,["Regra geral",C.cGl,"Quem julga aqui, conduz pela regra daqui."],x.M)
C.csT=w(["Tratado, conven\xe7\xe3o ou acordo internacional.","Brasil precisa ser parte do compromisso.","S\xf3 no ponto espec\xedfico que ele regula."],x.s)
C.d3u=new A.a4(C.bP,["Exce\xe7\xe3o",C.csT,"Exce\xe7\xe3o assinada entre pa\xedses, n\xe3o inventada."],x.M)
C.cu5=w(["Costume ou prazo de outro pa\xeds.","Cl\xe1usula solta escolhendo lei processual estrangeira.","Vontade de uma das partes."],x.s)
C.d42=new A.a4(C.bP,["N\xe3o afasta",C.cu5,"Contrato n\xe3o vira tratado."],x.M)
C.cmn=w([C.d43,C.d3u,C.d42],x.J)
C.c6h=w(["regra brasileira","tratado espec\xedfico afasta","cl\xe1usula n\xe3o \xe9 tratado"],x.s)
C.ch1=w(["A causa \xe9 julgada no Brasil","O processo anda pelas normas brasileiras","H\xe1 tratado espec\xedfico sobre um ponto","S\xf3 esse ponto segue o tratado"],x.s)
C.cWB=w(["Situa\xe7\xe3o","O que vale"],x.s)
C.ceY=w(["Processo civil no Brasil","Normas processuais brasileiras"],x.s)
C.clp=w(["Tratado espec\xedfico do Brasil","A disposi\xe7\xe3o do tratado naquele ponto"],x.s)
C.cqj=w(["Cl\xe1usula do contrato","N\xe3o troca a lei do processo"],x.s)
C.chS=w([C.ceY,C.clp,C.cqj],x.E)
C.d5B=new A.a4(C.c0,["Regra e exce\xe7\xe3o",C.cWB,C.chS],x.M)
C.d0Q=new A.a4(C.fZ,["Entenda o art. 13: a regra do processo \xe9 a brasileira","A jurisdi\xe7\xe3o civil ser\xe1 regida pelas normas processuais brasileiras, ressalvadas as disposi\xe7\xf5es espec\xedficas de tratados, conven\xe7\xf5es ou acordos internacionais de que o Brasil seja parte.",C.c7t,C.cf3,y.g,C.cJg,C.cmn,C.c6h,C.ch1,C.d5B],x.M)
C.cVd=w(["m\xe1quinas que n\xe3o chegaram","prazo alem\xe3o recusado","cita\xe7\xe3o por conven\xe7\xe3o"],x.s)
C.cea=w(["Beatriz paga metade e as m\xe1quinas n\xe3o chegam","Ela processa a fornecedora alem\xe3 no Brasil","A empresa pede a lei processual alem\xe3","O juiz aplica o CPC e cita pela conven\xe7\xe3o"],x.s)
C.cvF=w(["Prazos e provas","Normas brasileiras"],x.s)
C.cyu=w(["Cita\xe7\xe3o na Alemanha","Conven\xe7\xe3o internacional"],x.s)
C.cvv=w(["Contrato assinado fora","N\xe3o muda a regra do processo"],x.s)
C.cMt=w([C.cvF,C.cyu,C.cvv],x.E)
C.d5f=new A.a4(C.c0,["No caso da Beatriz",C.agl,C.cMt],x.M)
C.d22=new A.a4(C.eP,["Beatriz tem uma importadora em S\xe3o Paulo e comprou m\xe1quinas de uma fornecedora alem\xe3, pagando metade adiantada. As m\xe1quinas nunca chegaram e Beatriz processou a empresa alem\xe3 no Brasil, pedindo o dinheiro de volta e o preju\xedzo dos pedidos parados. A fornecedora respondeu dizendo que, como o contrato foi assinado na Alemanha, o processo deveria seguir os prazos e as formas da lei alem\xe3. O juiz n\xe3o aceitou: a causa est\xe1 sendo julgada pela jurisdi\xe7\xe3o civil brasileira, ent\xe3o cita\xe7\xe3o, prazos, provas e recursos seguem as normas processuais brasileiras. Para citar a empresa l\xe1 na Alemanha, o juiz usou o caminho de coopera\xe7\xe3o previsto em conven\xe7\xe3o internacional de que o Brasil \xe9 parte, porque nesse ponto espec\xedfico existe disposi\xe7\xe3o de tratado. O resto do processo inteiro continuou andando pelo CPC, como manda o art. 13.","Beatriz cobra a fornecedora alem\xe3 no Brasil",C.cVd,C.cea,C.d5f],x.M)
C.cUP=w(["Pergunta: contrato assinado em outro pa\xeds faz o processo brasileiro seguir a lei processual de l\xe1? Resposta: n\xe3o. A jurisdi\xe7\xe3o civil \xe9 regida pelas normas processuais brasileiras.","Pergunta: qualquer tratado afasta o CPC inteiro? Resposta: n\xe3o. S\xf3 a disposi\xe7\xe3o espec\xedfica do tratado sobre aquele ponto, e o Brasil precisa ser parte dele.","Pergunta: as partes podem escolher no contrato a lei processual estrangeira para o juiz brasileiro? Resposta: n\xe3o. Cl\xe1usula do contrato n\xe3o \xe9 tratado e n\xe3o troca a regra do processo daqui.","Pergunta: empresa estrangeira r\xe9 no Brasil recebe prazos diferentes dos da parte brasileira? Resposta: n\xe3o. O processo anda pelas mesmas normas brasileiras para os dois lados.","Pergunta: citar pessoa que mora fora pode seguir conven\xe7\xe3o internacional? Resposta: sim. \xc9 o exemplo cl\xe1ssico da exce\xe7\xe3o do art. 13, disposi\xe7\xe3o espec\xedfica de tratado de que o Brasil \xe9 parte."],x.s)
C.d7H=new A.a4(C.e8,["Processo no Brasil segue a regra brasileira","A jurisdi\xe7\xe3o civil brasileira \xe9 regida pelas normas processuais do Brasil. S\xf3 foge disso a disposi\xe7\xe3o espec\xedfica de tratado, conven\xe7\xe3o ou acordo internacional de que o Brasil seja parte.","Isso vale mesmo quando a briga envolve empresa ou pessoa de outro pa\xeds, contrato assinado fora ou dinheiro vindo do exterior. Quem julga aqui dentro conduz o processo pelo CPC e pelas leis processuais brasileiras: cita\xe7\xe3o, prazos, provas, audi\xeancia e recursos seguem a regra da casa. A exce\xe7\xe3o n\xe3o \xe9 qualquer costume estrangeiro nem cl\xe1usula solta do contrato. \xc9 preciso um tratado, conven\xe7\xe3o ou acordo internacional assinado pelo Brasil tratando daquele ponto espec\xedfico, como acontece com a cita\xe7\xe3o de pessoa que mora fora ou com a coopera\xe7\xe3o entre pa\xedses.",C.d0Q,C.d22,C.cUP,"metodo_leigo_cpc_lote_013_016_2026_12_20"],x.M)
C.cFq=w(["Alimentos, primeira porta: o credor, quem deve receber, tem domic\xedlio ou resid\xeancia no Brasil.","Alimentos, segunda porta: o r\xe9u mant\xe9m v\xednculos no Brasil, como bens, renda ou benef\xedcios econ\xf4micos.","Consumo: rela\xe7\xe3o de consumo com consumidor domiciliado ou residente no Brasil \xe9 julgada aqui.","Submiss\xe3o expressa: as partes escrevem no contrato que aceitam a jurisdi\xe7\xe3o brasileira.","Submiss\xe3o t\xe1cita: as partes aceitam pelo comportamento, sem escrever, como o r\xe9u que se defende sem contestar a jurisdi\xe7\xe3o.","O art. 22 soma ao art. 21: s\xe3o portas a mais, n\xe3o substituem as tr\xeas liga\xe7\xf5es anteriores."],x.s)
C.coX=w(["Art. 22. Compete, ainda, \xe0 autoridade judici\xe1ria brasileira processar e julgar as a\xe7\xf5es:","I - de alimentos, quando:","a) o credor tiver domic\xedlio ou resid\xeancia no Brasil;","b) o r\xe9u mantiver v\xednculos no Brasil, tais como posse ou propriedade de bens, recebimento de renda ou obten\xe7\xe3o de benef\xedcios econ\xf4micos;","II - decorrentes de rela\xe7\xf5es de consumo, quando o consumidor tiver domic\xedlio ou resid\xeancia no Brasil;","III - em que as partes, expressa ou tacitamente, se submeterem \xe0 jurisdi\xe7\xe3o nacional."],x.s)
C.ctU=w(["credor de alimentos: quem tem direito de receber a pens\xe3o, como o filho ou o ex-c\xf4njuge necessitado.","v\xednculos no Brasil: bens, renda ou benef\xedcios econ\xf4micos que o r\xe9u mant\xe9m aqui.","rela\xe7\xe3o de consumo: compra ou servi\xe7o entre consumidor e fornecedor.","submiss\xe3o t\xe1cita: aceita\xe7\xe3o da jurisdi\xe7\xe3o pelo comportamento, sem declara\xe7\xe3o escrita."],x.s)
C.cbB=w(["Credor no Brasil.","Ou r\xe9u com v\xednculos aqui.","Bens, renda ou benef\xedcios."],x.s)
C.d3J=new A.a4(C.bP,["Alimentos",C.cbB,"Quem precisa receber fica protegido."],x.M)
C.cLU=w(["Consumidor no Brasil.","Domic\xedlio ou resid\xeancia aqui.","Fornecedor pode ser de fora."],x.s)
C.d3V=new A.a4(C.bP,["Consumo",C.cLU,"O consumidor n\xe3o precisa viajar para processar."],x.M)
C.cJz=w(["Expressa, escrita no contrato.","T\xe1cita, pelo comportamento.","Partes aceitam o juiz daqui."],x.s)
C.d3E=new A.a4(C.bP,["Submiss\xe3o",C.cJz,"Quem aceita, responde aqui."],x.M)
C.cQe=w([C.d3J,C.d3V,C.d3E],x.J)
C.cn5=w(["credor de alimentos no Brasil","consumidor no Brasil","submiss\xe3o \xe0 jurisdi\xe7\xe3o nacional"],x.s)
C.cBT=w(["Surge alimentos, consumo ou aceita\xe7\xe3o das partes","O credor ou o consumidor est\xe1 no Brasil","Ou o r\xe9u mant\xe9m v\xednculos e aceita a jurisdi\xe7\xe3o","O juiz brasileiro processa e julga"],x.s)
C.cLY=w(["Frente","Liga\xe7\xe3o com o Brasil"],x.s)
C.cHz=w(["Alimentos","Credor aqui ou r\xe9u com v\xednculos aqui"],x.s)
C.c97=w(["Consumo","Consumidor domiciliado ou residente aqui"],x.s)
C.cdP=w(["Submiss\xe3o","Partes aceitam, expressa ou tacitamente"],x.s)
C.c5P=w([C.cHz,C.c97,C.cdP],x.E)
C.d5u=new A.a4(C.c0,["As tr\xeas frentes do art. 22",C.cLY,C.c5P],x.M)
C.d14=new A.a4(C.fZ,["Entenda o art. 22: alimentos, consumo e aceita\xe7\xe3o das partes","Alimentos com credor no Brasil ou r\xe9u com v\xednculos aqui, consumo com consumidor no Brasil e submiss\xe3o das partes trazem o caso para c\xe1.",C.cFq,C.coX,y.o,C.ctU,C.cQe,C.cn5,C.cBT,C.d5u],x.M)
C.co7=w(["filho de sete anos","pai morando em Portugal","apartamento alugado aqui"],x.s)
C.cOo=w(["O pai para de pagar a pens\xe3o do filho","Juliana e o filho moram em Belo Horizonte","O pai mant\xe9m renda de aluguel no Brasil","O juiz brasileiro fixa e cobra a pens\xe3o"],x.s)
C.cwd=w(["Porta do art. 22","Como se abre"],x.s)
C.ct4=w(["Credor no Brasil","Juliana e o filho moram aqui"],x.s)
C.chP=w(["V\xednculo do r\xe9u","Renda do apartamento alugado"],x.s)
C.cSB=w(["Resultado","Alimentos julgados no Brasil"],x.s)
C.crX=w([C.ct4,C.chP,C.cSB],x.E)
C.d5O=new A.a4(C.c0,["No caso da Juliana",C.cwd,C.crX],x.M)
C.d1Z=new A.a4(C.eP,["Juliana mora em Belo Horizonte com o filho de sete anos, e o pai da crian\xe7a foi morar em Portugal depois da separa\xe7\xe3o, parando de pagar a pens\xe3o combinada. Ele mant\xe9m um apartamento alugado em Belo Horizonte, de onde recebe renda todo m\xeas. Juliana entrou com a a\xe7\xe3o de alimentos no Brasil: ela e o filho, credores dos alimentos, t\xeam domic\xedlio aqui, e o pai ainda mant\xe9m v\xednculo econ\xf4mico no pa\xeds com o aluguel do apartamento. O juiz brasileiro fixou a pens\xe3o e determinou o desconto sobre a renda do im\xf3vel, exatamente pelas duas portas do inciso I do art. 22, sem Juliana precisar processar em Portugal.","Juliana pede alimentos do pai que mora fora",C.co7,C.cOo,C.d5O],x.M)
C.ca7=w(["Pergunta: pai morando fora s\xf3 pode ser cobrado alimentos no pa\xeds dele? Resposta: n\xe3o. Credor com domic\xedlio ou resid\xeancia no Brasil pode pedir aqui.","Pergunta: r\xe9u sem morar aqui, mas com bens e renda no Brasil, responde por alimentos aqui? Resposta: sim. V\xednculos como posse de bens e recebimento de renda abrem a porta.","Pergunta: consumidor no Brasil precisa processar fornecedor estrangeiro fora do pa\xeds? Resposta: n\xe3o. Rela\xe7\xe3o de consumo com consumidor domiciliado ou residente aqui \xe9 julgada no Brasil.","Pergunta: submiss\xe3o \xe0 jurisdi\xe7\xe3o nacional precisa ser escrita? Resposta: n\xe3o. Pode ser expressa ou t\xe1cita, pelo comportamento das partes.","Pergunta: o art. 22 substitui as hip\xf3teses do art. 21? Resposta: n\xe3o. Ele acrescenta portas novas, como diz o compete, ainda."],x.s)
C.d7I=new A.a4(C.e8,["Alimentos, consumo e submiss\xe3o tamb\xe9m v\xeam para o Brasil","Compete ainda \xe0 autoridade judici\xe1ria brasileira julgar alimentos quando o credor tiver domic\xedlio ou resid\xeancia no Brasil ou o r\xe9u mantiver v\xednculos aqui, rela\xe7\xf5es de consumo com consumidor no Brasil e causas em que as partes se submeterem \xe0 jurisdi\xe7\xe3o nacional.","O art. 22 amplia o art. 21 em tr\xeas frentes. Nos alimentos, protege quem precisa receber: credor morando no Brasil pode pedir aqui, e r\xe9u com bens, renda ou benef\xedcios no Brasil tamb\xe9m responde aqui. No consumo, o consumidor domiciliado ou residente no Brasil processa aqui, mesmo contra fornecedor de fora. E se as partes se submeterem \xe0 jurisdi\xe7\xe3o nacional, expressa ou tacitamente, o juiz brasileiro julga porque elas aceitaram.",C.d14,C.d1Z,C.ca7,"metodo_leigo_cpc_lote_021_024_2026_12_20"],x.M)
C.cfl=w(["Vale para todo mundo: autor, r\xe9u, advogado, testemunha, perito, oficial de justi\xe7a e juiz. Ningu\xe9m fica de fora da regra.","Falar a verdade dos fatos: inventar hist\xf3ria, alterar documento ou afirmar o que sabe ser falso quebra a boa-f\xe9.","N\xe3o esconder o jogo: omitir documento decisivo, esconder endere\xe7o da outra parte ou segurar informa\xe7\xe3o para surpreender no fim \xe9 jogo sujo.","N\xe3o contradizer a pr\xf3pria conduta: quem aceitou um acordo, recebeu o dinheiro ou criou uma confian\xe7a n\xe3o pode voltar atr\xe1s s\xf3 para prejudicar o outro lado.","N\xe3o usar o processo como arma: entrar com a\xe7\xe3o ou recurso s\xf3 para atrasar, cansar ou chantagear a outra parte \xe9 abuso do direito de processar.","Quem quebra paga: o juiz pode anular o ato feito de m\xe1-f\xe9, aplicar multa, condenar a indenizar o preju\xedzo e at\xe9 desconsiderar a prova obtida com truque."],x.s)
C.cC7=w(["Art. 5\xba. Aquele que de qualquer forma participa do processo deve comportar-se de acordo com a boa-f\xe9."],x.s)
C.czn=w(["boa-f\xe9 processual: honestidade e lealdade na conduta dentro do processo, mesmo quando a pessoa est\xe1 defendendo o pr\xf3prio interesse.","litig\xe2ncia de m\xe1-f\xe9: o uso desonesto do processo, como mentir, esconder prova ou recorrer s\xf3 para atrasar, punido com multa e indeniza\xe7\xe3o.","comportamento contradit\xf3rio: dizer ou fazer uma coisa, criar confian\xe7a no outro lado e depois agir ao contr\xe1rio para tirar vantagem.","abuso processual: usar um direito que existe, como recorrer, com a finalidade escondida de prejudicar ou atrasar."],x.s)
C.cTv=w(["Autor e r\xe9u, com seus advogados.","Testemunha, perito e oficial de justi\xe7a.","O juiz tamb\xe9m age com lealdade."],x.s)
C.d4v=new A.a4(C.eQ,[C.cTv,"De qualquer forma participa, de qualquer forma deve boa-f\xe9.","Quem deve"],x.M)
C.cSC=w(["Mentir, falsificar e esconder documento decisivo.","Criar tumulto, atrasar e chantagear com o processo.","Voltar atr\xe1s depois de criar confian\xe7a no outro lado."],x.s)
C.d4x=new A.a4(C.eQ,[C.cSC,"Defender o pr\xf3prio lado pode, jogar sujo n\xe3o.","O que pro\xedbe"],x.M)
C.ctF=w(["O ato feito com truque pode ser anulado.","Multa e indeniza\xe7\xe3o pelo preju\xedzo causado.","A prova obtida de m\xe1-f\xe9 perde a for\xe7a."],x.s)
C.d4n=new A.a4(C.eQ,[C.ctF,"A desonestidade sai mais cara que a derrota honesta.","Se quebrar"],x.M)
C.caZ=w([C.d4v,C.d4x,C.d4n],x.J)
C.ciE=w(["boa-f\xe9 de todos","nada de mentir ou esconder","quem quebra paga"],x.s)
C.cb9=w(["A pessoa participa do processo","Age com honestidade e lealdade","Sem mentira, truque ou abuso","Ato desonesto pode ser punido"],x.s)
C.ced=w(["Conduta","Resultado"],x.s)
C.c9E=w(["Defender o pr\xf3prio lado","Permitido, com firmeza"],x.s)
C.cei=w(["Mentir e esconder documento","Quebra a boa-f\xe9"],x.s)
C.cgu=w(["Litig\xe2ncia de m\xe1-f\xe9","Multa e indeniza\xe7\xe3o"],x.s)
C.cca=w([C.c9E,C.cei,C.cgu],x.E)
C.d58=new A.a4(C.c0,["Jogo limpo e jogo sujo",C.ced,C.cca],x.M)
C.d0U=new A.a4(C.fZ,["Entenda o art. 5: honestidade de todos, o tempo todo","Toda pessoa que participa do processo, de qualquer forma, deve se comportar de acordo com a boa-f\xe9, sem truque, sem mentira e sem abuso.",C.cfl,C.cC7,y.d,C.czn,C.caZ,C.ciE,C.cb9,C.d58],x.M)
C.cYM=w(["recibo escondido","cobran\xe7a em dobro","multa por m\xe1-f\xe9"],x.s)
C.ciP=w(["Renata recebe o notebook e assina o recibo","Ela cobra os mesmos R$ 1.900 escondendo o recibo","Felipe mostra o recibo e a conversa de agradecimento","O juiz nega o pedido e pune a m\xe1-f\xe9"],x.s)
C.cof=w(["Pe\xe7a","O que provou"],x.s)
C.ctf=w(["Recibo assinado","Notebook entregue funcionando"],x.s)
C.cba=w(["Ordem de servi\xe7o sozinha","Hist\xf3ria incompleta e enganosa"],x.s)
C.cJs=w(["Senten\xe7a","Pedido negado, multa e custas"],x.s)
C.cos=w([C.ctf,C.cba,C.cJs],x.E)
C.d5F=new A.a4(C.c0,["No caso da Renata",C.cof,C.cos],x.M)
C.d2a=new A.a4(C.eP,["Renata levou o notebook para a assist\xeancia de Felipe, pagou R$ 1.900 pelo conserto e recebeu o aparelho funcionando, com recibo assinado pelos dois. Meses depois, brigada com Felipe por outro motivo, Renata entrou com uma a\xe7\xe3o cobrando os mesmos R$ 1.900, dizendo que nunca tinha recebido o notebook de volta, e juntou s\xf3 a ordem de servi\xe7o, escondendo o recibo de entrega. Felipe apresentou o recibo assinado por ela e a conversa em que Renata agradece pelo conserto. O juiz negou o pedido, reconheceu que Renata alterou a verdade dos fatos e escondeu documento decisivo, e a condenou por litig\xe2ncia de m\xe1-f\xe9, com multa e pagamento das custas. Renata podia ter cobrado qualquer direito verdadeiro que tivesse contra Felipe. O que o art. 5 pro\xedbe \xe9 usar o processo com mentira e documento escondido para tentar receber duas vezes.","Renata cobra duas vezes o mesmo conserto",C.cYM,C.ciP,C.d5F],x.M)
C.czw=w(["Pergunta: a boa-f\xe9 do art. 5 vale s\xf3 para autor e r\xe9u? Resposta: n\xe3o. Vale para aquele que de qualquer forma participa do processo, incluindo advogado, testemunha, perito e juiz.","Pergunta: defender o pr\xf3prio interesse com firmeza quebra a boa-f\xe9? Resposta: n\xe3o. Cada lado pode argumentar, provar e recorrer. O que quebra \xe9 mentir, esconder, atrasar de prop\xf3sito e abusar.","Pergunta: esconder um documento que prejudica o pr\xf3prio caso \xe9 permitido? Resposta: n\xe3o, quando o documento \xe9 decisivo e a omiss\xe3o serve para enganar o juiz e a outra parte, h\xe1 quebra da boa-f\xe9.","Pergunta: boa-f\xe9 processual \xe9 s\xf3 uma recomenda\xe7\xe3o moral, sem puni\xe7\xe3o? Resposta: n\xe3o. A quebra pode gerar anula\xe7\xe3o do ato, multa por litig\xe2ncia de m\xe1-f\xe9 e indeniza\xe7\xe3o do preju\xedzo.","Pergunta: quem aceitou um acordo e recebeu o dinheiro pode depois cobrar de novo alegando que mudou de ideia? Resposta: n\xe3o. Voltar atr\xe1s depois de criar confian\xe7a no outro lado \xe9 comportamento contradit\xf3rio e fere a boa-f\xe9."],x.s)
C.d7J=new A.a4(C.e8,["No processo, ningu\xe9m pode jogar sujo","Quem entra num processo tem que agir com honestidade e lealdade do come\xe7o ao fim. Vale para quem cobra, para quem se defende, para o advogado, para a testemunha e tamb\xe9m para o juiz.","Boa-f\xe9 aqui n\xe3o \xe9 s\xf3 n\xe3o mentir na cara dura. \xc9 tamb\xe9m n\xe3o esconder documento que muda o caso, n\xe3o inventar endere\xe7o para a outra parte n\xe3o se defender, n\xe3o pedir de novo o que j\xe1 recebeu e n\xe3o mudar de posi\xe7\xe3o s\xf3 para atrapalhar depois de ter criado uma confian\xe7a no outro lado. Quem quebra essa regra pode ter o ato anulado, pagar multa e indenizar o preju\xedzo que causou, como acontece na litig\xe2ncia de m\xe1-f\xe9.",C.d0U,C.d2a,C.czw,"metodo_leigo_cpc_lote_005_008_2026_12_20"],x.M)
C.ccg=w(["Contrato internacional: a rela\xe7\xe3o atravessa fronteiras, como empresa brasileira comprando de fornecedor estrangeiro.","Cl\xe1usula de elei\xe7\xe3o de foro: as partes escrevem onde as brigas do contrato ser\xe3o julgadas.","Foro exclusivo estrangeiro: o contrato aponta s\xf3 o tribunal de outro pa\xeds, sem alternativa brasileira.","R\xe9u argui na contesta\xe7\xe3o: ele precisa levantar a cl\xe1usula na defesa, no momento pr\xf3prio.","Exce\xe7\xe3o da compet\xeancia exclusiva: im\xf3vel, heran\xe7a e partilha de bens no Brasil continuam s\xf3 com juiz brasileiro.","Regras do art. 63: a cl\xe1usula tamb\xe9m precisa respeitar os par\xe1grafos 1\xba a 4\xba daquele artigo."],x.s)
C.c5h=w(["Art. 25. N\xe3o compete \xe0 autoridade judici\xe1ria brasileira o processamento e o julgamento da a\xe7\xe3o quando houver cl\xe1usula de elei\xe7\xe3o de foro exclusivo estrangeiro em contrato internacional, arguida pelo r\xe9u na contesta\xe7\xe3o.","\xa7 1\xba N\xe3o se aplica o disposto no caput \xe0s hip\xf3teses de compet\xeancia internacional exclusiva previstas neste Cap\xedtulo.","\xa7 2\xba Aplica-se \xe0 hip\xf3tese do caput o art. 63, \xa7\xa7 1\xba a 4\xba."],x.s)
C.cfC=w(["foro: o lugar e o tribunal onde a causa deve ser julgada.","cl\xe1usula de elei\xe7\xe3o de foro: a parte do contrato em que as partes escolhem onde processar.","contesta\xe7\xe3o: a defesa apresentada pelo r\xe9u no processo.","compet\xeancia internacional exclusiva: mat\xe9ria que s\xf3 o juiz brasileiro pode julgar."],x.s)
C.cvH=w(["Contrato internacional.","Foro estrangeiro exclusivo.","Escolha escrita pelas partes."],x.s)
C.d3C=new A.a4(C.bP,["A cl\xe1usula",C.cvH,"O combinado aponta para fora."],x.M)
C.cs4=w(["R\xe9u argui a cl\xe1usula.","Argui\xe7\xe3o na contesta\xe7\xe3o.","Sem argui\xe7\xe3o, a trava n\xe3o opera igual."],x.s)
C.d4a=new A.a4(C.bP,["O momento",C.cs4,"A defesa precisa levantar o ponto."],x.M)
C.cVW=w(["Compet\xeancia exclusiva fica no Brasil.","Im\xf3vel e partilha daqui n\xe3o saem.","Art. 63 tamb\xe9m se aplica."],x.s)
C.d3k=new A.a4(C.bP,["O limite",C.cVW,"Nem toda causa pode ser exportada."],x.M)
C.cU8=w([C.d3C,C.d4a,C.d3k],x.J)
C.ciD=w(["foro exclusivo estrangeiro","r\xe9u argui na contesta\xe7\xe3o","compet\xeancia exclusiva fica"],x.s)
C.cbk=w(["As partes assinam contrato internacional","O contrato elege foro estrangeiro exclusivo","O r\xe9u argui a cl\xe1usula na contesta\xe7\xe3o","O juiz brasileiro reconhece a incompet\xeancia"],x.s)
C.cox=w(["Requisito","Efeito"],x.s)
C.c6e=w(["Cl\xe1usula exclusiva estrangeira","Foro combinado fica fora"],x.s)
C.cGV=w(["Argui\xe7\xe3o na contesta\xe7\xe3o","R\xe9u levanta a cl\xe1usula a tempo"],x.s)
C.ck7=w(["Compet\xeancia exclusiva brasileira","Cl\xe1usula n\xe3o afasta o juiz daqui"],x.s)
C.cQH=w([C.c6e,C.cGV,C.ck7],x.E)
C.d5N=new A.a4(C.c0,["Quando o Brasil sai da causa",C.cox,C.cQH],x.M)
C.d10=new A.a4(C.fZ,["Entenda o art. 25: a escolha do foro estrangeiro afasta o juiz brasileiro","Cl\xe1usula exclusiva estrangeira em contrato internacional, arguida pelo r\xe9u na contesta\xe7\xe3o, retira a causa da autoridade judici\xe1ria brasileira.",C.ccg,C.c5h,y.o,C.cfC,C.cU8,C.ciD,C.cbk,C.d5N],x.M)
C.cn7=w(["contrato internacional","foro exclusivo estrangeiro","cl\xe1usula arguida na contesta\xe7\xe3o"],x.s)
C.cfn=w(["Helena compra m\xe1quinas de fornecedor europeu","O contrato escolhe Amsterd\xe3 como foro exclusivo","Ela processa no Brasil e o r\xe9u contesta","O juiz brasileiro afasta a causa daqui"],x.s)
C.cgQ=w(["Cl\xe1usula em contrato internacional","Foro estrangeiro escolhido"],x.s)
C.cgz=w(["R\xe9u argui na contesta\xe7\xe3o","Requisito do art. 25 cumprido"],x.s)
C.cdf=w(["Sem compet\xeancia exclusiva","A\xe7\xe3o segue no foro escolhido"],x.s)
C.cwM=w([C.cgQ,C.cgz,C.cdf],x.E)
C.d51=new A.a4(C.c0,["No caso da Helena",C.acE,C.cwM],x.M)
C.d26=new A.a4(C.eP,["Helena dirige uma importadora em S\xe3o Paulo e assinou contrato internacional com um fornecedor europeu para comprar m\xe1quinas, com cl\xe1usula expressa de elei\xe7\xe3o de foro exclusivo em Amsterd\xe3. As m\xe1quinas chegaram com defeito e Helena entrou com a a\xe7\xe3o no Brasil pedindo indeniza\xe7\xe3o. O fornecedor apresentou contesta\xe7\xe3o arguindo a cl\xe1usula e mostrando que as duas empresas tinham negociado aquela escolha. Como n\xe3o era mat\xe9ria de compet\xeancia internacional exclusiva brasileira, o juiz reconheceu que n\xe3o competia \xe0 autoridade judici\xe1ria brasileira processar e julgar a a\xe7\xe3o, e Helena precisou cobrar no foro estrangeiro escolhido no contrato.","Helena assina foro exclusivo em Amsterd\xe3",C.cn7,C.cfn,C.d51],x.M)
C.cPf=w(["Pergunta: qualquer cl\xe1usula de foro estrangeiro afasta o juiz brasileiro? Resposta: n\xe3o. Precisa ser foro exclusivo estrangeiro em contrato internacional e o r\xe9u precisa arguir na contesta\xe7\xe3o.","Pergunta: o juiz pode afastar a causa mesmo se o r\xe9u n\xe3o arguir a cl\xe1usula? Resposta: o artigo exige a argui\xe7\xe3o pelo r\xe9u na contesta\xe7\xe3o para a regra operar.","Pergunta: cl\xe1usula estrangeira tira do Brasil a\xe7\xe3o sobre im\xf3vel situado aqui? Resposta: n\xe3o. Nas hip\xf3teses de compet\xeancia internacional exclusiva, o caput n\xe3o se aplica.","Pergunta: basta escrever foro estrangeiro de qualquer jeito? Resposta: n\xe3o. Aplica-se tamb\xe9m o art. 63, par\xe1grafos 1\xba a 4\xba.","Pergunta: contrato s\xf3 brasileiro entra no art. 25? Resposta: n\xe3o. O artigo fala de cl\xe1usula em contrato internacional."],x.s)
C.d7K=new A.a4(C.e8,["Contrato escolheu foro estrangeiro exclusivo: o Brasil sai da causa","N\xe3o compete ao juiz brasileiro processar e julgar a a\xe7\xe3o quando o contrato internacional tem cl\xe1usula de elei\xe7\xe3o de foro exclusivo estrangeiro e o r\xe9u argui essa cl\xe1usula na contesta\xe7\xe3o.","A cl\xe1usula precisa estar em contrato internacional, eleger foro estrangeiro exclusivo e ser arguida pelo r\xe9u na contesta\xe7\xe3o. Cumpridos esses requisitos, o juiz brasileiro reconhece que a causa foi combinada para outro pa\xeds. A regra n\xe3o vale nas hip\xf3teses de compet\xeancia internacional exclusiva do Cap\xedtulo, como im\xf3vel, invent\xe1rio e partilha de bens no Brasil. Tamb\xe9m se aplicam as exig\xeancias do art. 63, par\xe1grafos 1\xba a 4\xba, sobre a cl\xe1usula de elei\xe7\xe3o de foro.",C.d10,C.d26,C.cPf,"metodo_leigo_cpc_lote_025_028_2026_12_20"],x.M)
C.c9J=w(["R\xe9u domiciliado no Brasil: qualquer que seja a nacionalidade dele, o processo pode correr aqui.","Empresa estrangeira com ag\xeancia, filial ou sucursal no Brasil \xe9 considerada domiciliada no Brasil.","Obriga\xe7\xe3o a cumprir no Brasil: entrega, pagamento ou servi\xe7o que devia acontecer aqui tamb\xe9m traz o caso.","Fato ocorrido no Brasil: acidente, dano ou acontecimento que fundamenta o pedido e aconteceu aqui.","Ato praticado no Brasil: contrato assinado ou executado aqui serve de liga\xe7\xe3o com a jurisdi\xe7\xe3o brasileira.","Basta uma liga\xe7\xe3o: preenchido um dos incisos, a autoridade judici\xe1ria brasileira \xe9 competente."],x.s)
C.ctR=w(["Art. 21. Compete \xe0 autoridade judici\xe1ria brasileira processar e julgar as a\xe7\xf5es em que:","I - o r\xe9u, qualquer que seja a sua nacionalidade, estiver domiciliado no Brasil;","II - no Brasil tiver de ser cumprida a obriga\xe7\xe3o;","III - o fundamento seja fato ocorrido ou ato praticado no Brasil.","Par\xe1grafo \xfanico. Para o fim do disposto no inciso I, considera-se domiciliada no Brasil a pessoa jur\xeddica estrangeira que nele tiver ag\xeancia, filial ou sucursal."],x.s)
C.c65=w(["domiciliado: quem tem domic\xedlio, a sede jur\xeddica da vida ou da empresa, no lugar.","autoridade judici\xe1ria brasileira: o juiz brasileiro, com poder de processar e julgar a causa.","obriga\xe7\xe3o: o dever de entregar, pagar ou fazer alguma coisa assumido no contrato.","filial ou sucursal: a unidade da empresa estrangeira instalada e funcionando no Brasil."],x.s)
C.ckp=w(["Domiciliado no Brasil.","Nacionalidade n\xe3o importa.","Filial conta como domic\xedlio."],x.s)
C.d41=new A.a4(C.bP,["R\xe9u aqui",C.ckp,"A pessoa responde onde mora ou se instala."],x.M)
C.ctn=w(["Entrega no Brasil.","Pagamento no Brasil.","Servi\xe7o no Brasil."],x.s)
C.d4f=new A.a4(C.bP,["Obriga\xe7\xe3o aqui",C.ctn,"O cumprimento puxa o processo."],x.M)
C.cG7=w(["Fato ocorrido no Brasil.","Ato praticado no Brasil.","Fundamento ligado ao pa\xeds."],x.s)
C.d3I=new A.a4(C.bP,["Fato ou ato aqui",C.cG7,"O acontecimento cria a liga\xe7\xe3o."],x.M)
C.cOP=w([C.d41,C.d4f,C.d3I],x.J)
C.cnr=w(["r\xe9u domiciliado no Brasil","obriga\xe7\xe3o cumprida aqui","fato ou ato no Brasil"],x.s)
C.cNH=w(["Surge uma liga\xe7\xe3o do caso com o Brasil","O r\xe9u mora aqui, a obriga\xe7\xe3o \xe9 aqui ou o fato foi aqui","A a\xe7\xe3o \xe9 proposta perante juiz brasileiro","O juiz processa e julga a causa"],x.s)
C.cHZ=w(["Liga\xe7\xe3o","Exemplo"],x.s)
C.ckX=w(["R\xe9u domiciliado","Estrangeiro que mora no Brasil"],x.s)
C.c6C=w(["Obriga\xe7\xe3o no Brasil","Entrega combinada em S\xe3o Paulo"],x.s)
C.clb=w(["Fato ou ato no Brasil","Acidente ou contrato executado aqui"],x.s)
C.ctZ=w([C.ckX,C.c6C,C.clb],x.E)
C.d50=new A.a4(C.c0,["As tr\xeas liga\xe7\xf5es do art. 21",C.cHZ,C.ctZ],x.M)
C.d0T=new A.a4(C.fZ,["Entenda o art. 21: tr\xeas liga\xe7\xf5es que trazem o caso para o Brasil","R\xe9u domiciliado no Brasil, obriga\xe7\xe3o a cumprir no Brasil ou fato e ato no Brasil: a autoridade judici\xe1ria brasileira processa e julga.",C.c9J,C.ctR,y.o,C.c65,C.cOP,C.cnr,C.cNH,C.d50],x.M)
C.cfo=w(["equipamentos de R$ 60.000","filial em S\xe3o Paulo","entrega na loja dela"],x.s)
C.c5Q=w(["Camila compra equipamentos da empresa alem\xe3","A entrega defeituosa acontece em S\xe3o Paulo","A filial se recusa a trocar os equipamentos","O juiz brasileiro julga e condena a empresa"],x.s)
C.cOn=w(["Liga\xe7\xe3o","Onde aparece"],x.s)
C.cFC=w(["Filial no Brasil","Empresa considerada domiciliada aqui"],x.s)
C.cBW=w(["Obriga\xe7\xe3o no Brasil","Entrega combinada na loja em S\xe3o Paulo"],x.s)
C.cTZ=w(["Resultado","Juiz brasileiro processa e julga"],x.s)
C.cdN=w([C.cFC,C.cBW,C.cTZ],x.E)
C.d5j=new A.a4(C.c0,["No caso da Camila",C.cOn,C.cdN],x.M)
C.d2_=new A.a4(C.eP,["Camila tem uma loja de cosm\xe9ticos em S\xe3o Paulo e comprou R$ 60.000 em equipamentos de uma empresa alem\xe3 que mant\xe9m filial na capital paulista, com entrega combinada na loja dela. Os equipamentos chegaram com defeito grave e a filial se recusou a trocar, dizendo que a matriz ficava na Alemanha e que Camila deveria processar l\xe1. Camila entrou com a a\xe7\xe3o no Brasil: a empresa estrangeira tem filial aqui, ent\xe3o \xe9 considerada domiciliada no Brasil, e a obriga\xe7\xe3o de entregar os equipamentos devia ser cumprida em S\xe3o Paulo. Duas liga\xe7\xf5es do art. 21 estavam presentes, e o juiz brasileiro processou, julgou e condenou a empresa a trocar os equipamentos e indenizar o preju\xedzo da loja.","Camila processa a empresa estrangeira com filial aqui",C.cfo,C.c5Q,C.d5j],x.M)
C.ce1=w(["Pergunta: r\xe9u estrangeiro s\xf3 pode ser processado no pa\xeds dele? Resposta: n\xe3o. Domiciliado no Brasil, qualquer que seja a nacionalidade, ele responde perante a autoridade judici\xe1ria brasileira.","Pergunta: empresa estrangeira sem sede, mas com filial no Brasil, escapa do juiz brasileiro? Resposta: n\xe3o. Com ag\xeancia, filial ou sucursal aqui, ela \xe9 considerada domiciliada no Brasil.","Pergunta: obriga\xe7\xe3o que devia ser cumprida no Brasil pode ser cobrada aqui mesmo com r\xe9u fora? Resposta: sim. O inciso II abre essa porta.","Pergunta: fato ocorrido no Brasil fundamenta a\xe7\xe3o aqui? Resposta: sim. Fato ocorrido ou ato praticado no Brasil \xe9 a terceira liga\xe7\xe3o do artigo.","Pergunta: precisam existir as tr\xeas liga\xe7\xf5es juntas? Resposta: n\xe3o. Basta uma delas para a compet\xeancia brasileira."],x.s)
C.d7L=new A.a4(C.e8,["R\xe9u no Brasil, obriga\xe7\xe3o ou fato aqui: juiz brasileiro julga","Compete \xe0 autoridade judici\xe1ria brasileira processar e julgar quando o r\xe9u estiver domiciliado no Brasil, quando a obriga\xe7\xe3o tiver de ser cumprida no Brasil ou quando o fundamento for fato ocorrido ou ato praticado no Brasil.","A nacionalidade do r\xe9u n\xe3o importa: estrangeiro domiciliado no Brasil responde aqui. Empresa estrangeira com ag\xeancia, filial ou sucursal no Brasil \xe9 considerada domiciliada aqui para esse fim. Tamb\xe9m abre a porta brasileira a obriga\xe7\xe3o que devia ser cumprida no Brasil, como entregar mercadoria em S\xe3o Paulo, e o fato ou ato acontecido no Brasil, como um acidente ou um contrato executado aqui. Basta uma dessas liga\xe7\xf5es com o Brasil.",C.d0T,C.d2_,C.ce1,"metodo_leigo_cpc_lote_021_024_2026_12_20"],x.M)
C.cHg=w(["A\xe7\xe3o meramente declarat\xf3ria: pede s\xf3 a declara\xe7\xe3o, sem condena\xe7\xe3o junto.","Admiss\xedvel sempre: a porta continua aberta mesmo depois do problema acontecer.","Ainda que tenha ocorrido a viola\xe7\xe3o: o direito j\xe1 foi desrespeitado, e mesmo assim declarar cabe.","Viola\xe7\xe3o n\xe3o apaga o interesse: a incerteza continua travando e a declara\xe7\xe3o continua \xfatil.","Declarar pode resolver tudo: d\xedvida inexistente declarada encerra cobran\xe7a e negativa\xe7\xe3o.","Tamb\xe9m pode ser o primeiro passo: situa\xe7\xe3o certa primeiro, cobran\xe7a ou cumprimento depois, se precisar."],x.s)
C.ckf=w(["Art. 20. \xc9 admiss\xedvel a a\xe7\xe3o meramente declarat\xf3ria, ainda que tenha ocorrido a viola\xe7\xe3o do direito."],x.s)
C.cq0=w(["a\xe7\xe3o meramente declarat\xf3ria: a a\xe7\xe3o que pede s\xf3 a declara\xe7\xe3o do juiz, sem condena\xe7\xe3o.","viola\xe7\xe3o do direito: o desrespeito j\xe1 acontecido, como cobran\xe7a indevida ou negativa\xe7\xe3o.","admiss\xedvel: aceita pelo juiz, o caminho processual est\xe1 aberto.","interesse declarat\xf3rio: a utilidade de tirar a incerteza com a senten\xe7a."],x.s)
C.cs9=w(["Declarat\xf3ria \xe9 admiss\xedvel.","Mesmo ap\xf3s a viola\xe7\xe3o.","Sem precisar condenar junto."],x.s)
C.d48=new A.a4(C.bP,["Regra",C.cs9,"A porta n\xe3o fecha com o dano."],x.M)
C.cSk=w(["Tira a incerteza que trava.","Encerra cobran\xe7a indevida.","Prepara acordo ou cobran\xe7a."],x.s)
C.d3G=new A.a4(C.bP,["Utilidade",C.cSk,"Declarar continua servindo."],x.M)
C.cRt=w(["N\xe3o \xe9 pr\xeamio de consola\xe7\xe3o.","N\xe3o exige pedido de dinheiro.","N\xe3o perde for\xe7a por ser s\xf3 declara\xe7\xe3o."],x.s)
C.d46=new A.a4(C.bP,["N\xe3o confunda",C.cRt,"Senten\xe7a declarat\xf3ria vale."],x.M)
C.cEe=w([C.d48,C.d3G,C.d46],x.J)
C.cwK=w(["declarar continua cabendo","mesmo depois da viola\xe7\xe3o","incerteza tirada"],x.s)
C.cYB=w(["O direito \xe9 violado e a incerteza fica","A pessoa pede s\xf3 a declara\xe7\xe3o","O juiz declara a situa\xe7\xe3o real","A cobran\xe7a indevida perde o ch\xe3o"],x.s)
C.cdx=w(["Momento","Declarat\xf3ria cabe?"],x.s)
C.ccE=w(["Antes da viola\xe7\xe3o","Sim, para tirar a incerteza"],x.s)
C.cZ0=w(["Depois da viola\xe7\xe3o","Sim, o art. 20 garante"],x.s)
C.cvR=w(["Com pedido de dinheiro","Pode, mas n\xe3o \xe9 obrigat\xf3rio"],x.s)
C.cY9=w([C.ccE,C.cZ0,C.cvR],x.E)
C.d5P=new A.a4(C.c0,["Antes e depois da viola\xe7\xe3o",C.cdx,C.cY9],x.M)
C.d0S=new A.a4(C.fZ,["Entenda o art. 20: viola\xe7\xe3o n\xe3o fecha a porta da declara\xe7\xe3o","\xc9 admiss\xedvel a a\xe7\xe3o meramente declarat\xf3ria, ainda que tenha ocorrido a viola\xe7\xe3o do direito.",C.cHg,C.ckf,y.p,C.cq0,C.cEe,C.cwK,C.cYB,C.d5P],x.M)
C.ciJ=w(["celular pago \xe0 vista","cobran\xe7a e nome negativado","declara\xe7\xe3o mesmo ap\xf3s a viola\xe7\xe3o"],x.s)
C.cp3=w(["Thiago paga o celular \xe0 vista e guarda o recibo","A financeira cobra d\xedvida que n\xe3o existe e negativa","Ele pede s\xf3 a declara\xe7\xe3o de inexist\xeancia","A senten\xe7a declara e a negativa\xe7\xe3o \xe9 retirada"],x.s)
C.cg5=w(["Fato","Efeito"],x.s)
C.cY3=w(["Viola\xe7\xe3o j\xe1 ocorrida","N\xe3o fecha a declarat\xf3ria"],x.s)
C.cRn=w(["Senten\xe7a declarat\xf3ria","D\xedvida inexistente declarada"],x.s)
C.cPq=w(["Depois da declara\xe7\xe3o","Indeniza\xe7\xe3o cobrada com seguran\xe7a"],x.s)
C.ccl=w([C.cY3,C.cRn,C.cPq],x.E)
C.d5H=new A.a4(C.c0,["No caso do Thiago",C.cg5,C.ccl],x.M)
C.d1W=new A.a4(C.eP,["Thiago pagou \xe0 vista um celular numa loja de bairro e guardou o recibo, mas dois meses depois come\xe7ou a receber liga\xe7\xf5es e cartas de cobran\xe7a de uma financeira, dizendo que ele devia as parcelas de um financiamento que nunca fez, e o nome dele foi negativado. O direito de Thiago j\xe1 tinha sido violado pela cobran\xe7a e pela negativa\xe7\xe3o, e mesmo assim ele entrou com a\xe7\xe3o meramente declarat\xf3ria pedindo a declara\xe7\xe3o de inexist\xeancia da d\xedvida. A financeira tentou dizer que, depois da viola\xe7\xe3o, ele deveria ter pedido indeniza\xe7\xe3o, mas o juiz aplicou o art. 20: a declarat\xf3ria \xe9 admiss\xedvel ainda que tenha ocorrido a viola\xe7\xe3o. A senten\xe7a declarou que a d\xedvida n\xe3o existia, a financeira retirou a negativa\xe7\xe3o e Thiago, com a situa\xe7\xe3o certa, cobrou depois a indeniza\xe7\xe3o pelo nome sujo.","Thiago declara que a d\xedvida n\xe3o existe",C.ciJ,C.cp3,C.d5H],x.M)
C.czL=w(["Pergunta: depois da viola\xe7\xe3o do direito, a\xe7\xe3o s\xf3 declarat\xf3ria ainda cabe? Resposta: sim. O art. 20 diz que ela \xe9 admiss\xedvel ainda que tenha ocorrido a viola\xe7\xe3o.","Pergunta: quem sofreu negativa\xe7\xe3o indevida \xe9 obrigado a pedir indeniza\xe7\xe3o junto? Resposta: n\xe3o. Pode pedir s\xf3 a declara\xe7\xe3o de inexist\xeancia da d\xedvida.","Pergunta: a\xe7\xe3o meramente declarat\xf3ria pede condena\xe7\xe3o? Resposta: n\xe3o. Meramente declarat\xf3ria pede s\xf3 a declara\xe7\xe3o do juiz.","Pergunta: declarar d\xedvida inexistente depois da cobran\xe7a resolve alguma coisa? Resposta: sim. Tira o ch\xe3o da cobran\xe7a e da negativa\xe7\xe3o entre as partes.","Pergunta: a viola\xe7\xe3o apaga o interesse de declarar? Resposta: n\xe3o. A incerteza continua e a declara\xe7\xe3o continua \xfatil, por isso o art. 20 a mant\xe9m admiss\xedvel."],x.s)
C.d7M=new A.a4(C.e8,["Declarar continua cabendo, mesmo depois da viola\xe7\xe3o","\xc9 admiss\xedvel a a\xe7\xe3o meramente declarat\xf3ria, ainda que tenha ocorrido a viola\xe7\xe3o do direito. A pessoa n\xe3o perde o caminho da declara\xe7\xe3o s\xf3 porque o dano j\xe1 aconteceu.","Muita gente pensa que, depois da viola\xe7\xe3o, s\xf3 cabe cobrar indeniza\xe7\xe3o ou exigir cumprimento. O art. 20 diz o contr\xe1rio: mesmo com o direito j\xe1 violado, a a\xe7\xe3o s\xf3 de declara\xe7\xe3o continua admiss\xedvel. \xc0s vezes declarar que a d\xedvida n\xe3o existe, que o contrato acabou ou que o documento \xe9 falso resolve o problema inteiro, sem precisar de pedido condenat\xf3rio junto. A viola\xe7\xe3o n\xe3o apaga o interesse de tirar a incerteza, e a declara\xe7\xe3o pode ser o passo que destrava acordo, limpa o nome ou prepara a cobran\xe7a seguinte com a situa\xe7\xe3o j\xe1 certa.",C.d0S,C.d1W,C.czL,"metodo_leigo_cpc_lote_017_020_2026_12_20"],x.M)
C.cTs=w(["Cita\xe7\xe3o, intima\xe7\xe3o e notifica\xe7\xe3o: avisar oficialmente a pessoa no outro pa\xeds, em ato judicial ou extrajudicial.","Colheita de provas: ouvir testemunha, juntar documento e obter informa\xe7\xf5es para o processo estrangeiro ou brasileiro.","Homologa\xe7\xe3o e cumprimento de decis\xe3o: fazer a decis\xe3o estrangeira valer e ser executada no Brasil.","Medida judicial de urg\xeancia: conceder prote\xe7\xe3o r\xe1pida quando esperar causaria dano dif\xedcil de reparar.","Assist\xeancia jur\xeddica internacional: apoiar juridicamente quem precisa dentro da coopera\xe7\xe3o entre pa\xedses.","Outra medida n\xe3o proibida: qualquer medida judicial ou extrajudicial que a lei brasileira n\xe3o pro\xedba tamb\xe9m pode ser objeto."],x.s)
C.cpi=w(["Art. 27. A coopera\xe7\xe3o jur\xeddica internacional ter\xe1 por objeto:","I - cita\xe7\xe3o, intima\xe7\xe3o e notifica\xe7\xe3o judicial e extrajudicial;","II - colheita de provas e obten\xe7\xe3o de informa\xe7\xf5es;","III - homologa\xe7\xe3o e cumprimento de decis\xe3o;","IV - concess\xe3o de medida judicial de urg\xeancia;","V - assist\xeancia jur\xeddica internacional;","VI - qualquer outra medida judicial ou extrajudicial n\xe3o proibida pela lei brasileira."],x.s)
C.czU=w(["cita\xe7\xe3o: o chamado oficial para a pessoa entrar no processo e se defender.","colheita de provas: produzir e reunir prova, como ouvir testemunha e obter documento.","medida de urg\xeancia: prote\xe7\xe3o r\xe1pida do juiz antes da decis\xe3o final.","assist\xeancia jur\xeddica internacional: apoio jur\xeddico prestado na coopera\xe7\xe3o entre pa\xedses."],x.s)
C.c9I=w(["Cita\xe7\xe3o e intima\xe7\xe3o.","Notifica\xe7\xe3o judicial e extrajudicial.","Provas e informa\xe7\xf5es."],x.s)
C.d4b=new A.a4(C.bP,["Comunicar e provar",C.c9I,"A pessoa \xe9 avisada e a prova anda."],x.M)
C.c5L=w(["Homologa\xe7\xe3o de decis\xe3o.","Cumprimento no Brasil.","Medida de urg\xeancia."],x.s)
C.d4_=new A.a4(C.bP,["Decidir e cumprir",C.c5L,"Decis\xe3o de fora ganha efeito aqui."],x.M)
C.cJk=w(["Assist\xeancia jur\xeddica internacional.","Outra medida cab\xedvel.","Nada proibido pela lei brasileira."],x.s)
C.d3H=new A.a4(C.bP,["Apoiar e completar",C.cJk,"A lista fecha sem abrir para o proibido."],x.M)
C.cVv=w([C.d4b,C.d4_,C.d3H],x.J)
C.cSp=w(["cita\xe7\xe3o e intima\xe7\xe3o","colheita de provas","medida de urg\xeancia"],x.s)
C.cEJ=w(["Surge uma necessidade em outro pa\xeds","O pedido entra na coopera\xe7\xe3o internacional","A medida \xe9 citada, provada ou homologada","O processo estrangeiro ou brasileiro avan\xe7a"],x.s)
C.cmh=w(["Objeto","Exemplo"],x.s)
C.cN9=w(["Comunica\xe7\xe3o","Citar pessoa que mora no Brasil"],x.s)
C.cgd=w(["Prova","Ouvir testemunha e obter informa\xe7\xe3o"],x.s)
C.cu2=w(["Decis\xe3o e urg\xeancia","Homologar decis\xe3o e proteger bem"],x.s)
C.cls=w([C.cN9,C.cgd,C.cu2],x.E)
C.d5m=new A.a4(C.c0,["Os objetos do art. 27",C.cmh,C.cls],x.M)
C.d16=new A.a4(C.fZ,["Entenda o art. 27: para que serve a coopera\xe7\xe3o internacional","Cita\xe7\xe3o, prova, homologa\xe7\xe3o, urg\xeancia, assist\xeancia e outra medida n\xe3o proibida pela lei brasileira s\xe3o os objetos da coopera\xe7\xe3o.",C.cTs,C.cpi,y.k,C.czU,C.cVv,C.cSp,C.cEJ,C.d5m],x.M)
C.cpz=w(["cita\xe7\xe3o por coopera\xe7\xe3o","contador ouvido no Brasil","defesa desde o in\xedcio"],x.s)
C.cch=w(["O processo corre no exterior","L\xedvia \xe9 citada em Recife pela coopera\xe7\xe3o","O contador presta prova no Brasil","A prova \xe9 transmitida ao juiz estrangeiro"],x.s)
C.ctV=w(["Objeto","Como aparece"],x.s)
C.ctv=w(["Cita\xe7\xe3o","Envelope oficial entregue em casa"],x.s)
C.cSs=w(["Colheita de provas","Contador ouvido no Brasil"],x.s)
C.cfA=w(["Informa\xe7\xf5es","Extratos obtidos e transmitidos"],x.s)
C.cqW=w([C.ctv,C.cSs,C.cfA],x.E)
C.d5d=new A.a4(C.c0,["No caso da L\xedvia",C.ctV,C.cqW],x.M)
C.d1V=new A.a4(C.eP,["L\xedvia mora em Recife e foi citada para responder a um processo que corre no exterior sobre uma sociedade que ela tinha com um s\xf3cio estrangeiro. A cita\xe7\xe3o chegou por coopera\xe7\xe3o jur\xeddica internacional, com o envelope oficial entregue na casa dela. Depois, o juiz estrangeiro pediu a colheita de prova de um contador que tamb\xe9m mora no Brasil e a obten\xe7\xe3o de extratos da sociedade. L\xedvia conseguiu se defender sabendo do processo desde o in\xedcio, e a prova produzida aqui foi transmitida pelo canal da coopera\xe7\xe3o, nos objetos dos incisos I e II do art. 27.","L\xedvia \xe9 citada em Recife para processo de fora",C.cpz,C.cch,C.d5d],x.M)
C.cTB=w(["Pergunta: coopera\xe7\xe3o internacional serve s\xf3 para cita\xe7\xe3o? Resposta: n\xe3o. Ela tamb\xe9m alcan\xe7a prova, homologa\xe7\xe3o, urg\xeancia, assist\xeancia e outra medida n\xe3o proibida.","Pergunta: notifica\xe7\xe3o extrajudicial entra no objeto? Resposta: sim. O inciso I fala de cita\xe7\xe3o, intima\xe7\xe3o e notifica\xe7\xe3o judicial e extrajudicial.","Pergunta: decis\xe3o estrangeira pode ser homologada e cumprida pela coopera\xe7\xe3o? Resposta: sim. Homologa\xe7\xe3o e cumprimento de decis\xe3o est\xe3o no inciso III.","Pergunta: medida urgente precisa esperar o fim do processo estrangeiro? Resposta: n\xe3o. Concess\xe3o de medida judicial de urg\xeancia \xe9 objeto pr\xf3prio do inciso IV.","Pergunta: qualquer medida imagin\xe1vel entra no inciso VI? Resposta: n\xe3o. S\xf3 medida judicial ou extrajudicial n\xe3o proibida pela lei brasileira."],x.s)
C.d7N=new A.a4(C.e8,["Citar, provar, homologar e socorrer: o objeto da coopera\xe7\xe3o","A coopera\xe7\xe3o jur\xeddica internacional tem por objeto cita\xe7\xe3o, intima\xe7\xe3o e notifica\xe7\xe3o, colheita de provas e informa\xe7\xf5es, homologa\xe7\xe3o e cumprimento de decis\xe3o, medida de urg\xeancia, assist\xeancia jur\xeddica e outra medida n\xe3o proibida pela lei brasileira.","A lista mostra para que a ponte entre pa\xedses serve. Ela alcan\xe7a atos judiciais e extrajudiciais de comunica\xe7\xe3o, busca de prova e informa\xe7\xe3o, decis\xe3o estrangeira que precisa valer e ser cumprida, urg\xeancia que n\xe3o pode esperar, assist\xeancia jur\xeddica internacional e qualquer outra medida judicial ou extrajudicial que a lei brasileira n\xe3o pro\xedba.",C.d16,C.d1V,C.cTB,"metodo_leigo_cpc_lote_025_028_2026_12_20"],x.M)
C.cLb=w(["N\xe3o retroage: a regra nova n\xe3o alcan\xe7a o passado para desfazer o que j\xe1 foi praticado e valeu.","Aplica imediatamente: processo em curso n\xe3o espera acabar. Os atos seguintes j\xe1 seguem a norma nova.","Ato praticado fica: cita\xe7\xe3o feita, audi\xeancia realizada e prova colhida sob a lei antiga continuam v\xe1lidos.","Situa\xe7\xe3o consolidada fica: prazo encerrado, preclus\xe3o consumada e posi\xe7\xe3o processual j\xe1 adquirida n\xe3o s\xe3o reabertos pela regra nova.","Cada ato no seu tempo: \xe9 o isolamento dos atos processuais, o passado pela lei antiga e o futuro pela lei nova.","Prazo correndo pede cuidado: a contagem segue a regra que protege o ato j\xe1 iniciado, sem encurtar de surpresa o tempo de quem j\xe1 estava contando."],x.s)
C.cnd=w(["Art. 14. A norma processual n\xe3o retroagir\xe1 e ser\xe1 aplic\xe1vel imediatamente aos processos em curso, respeitados os atos processuais praticados e as situa\xe7\xf5es jur\xeddicas consolidadas sob a vig\xeancia da norma revogada."],x.s)
C.cd8=w(["retroagir: voltar no tempo para atingir ato j\xe1 praticado, o que a norma processual nova n\xe3o faz.","aplica\xe7\xe3o imediata: a regra nova passa a valer j\xe1 nos processos em curso, para os atos seguintes.","ato processual praticado: o que j\xe1 foi feito no processo, como cita\xe7\xe3o, audi\xeancia e juntada de prova.","situa\xe7\xe3o jur\xeddica consolidada: posi\xe7\xe3o j\xe1 fechada sob a lei antiga, como prazo encerrado ou direito processual adquirido."],x.s)
C.ca0=w(["Atos praticados continuam v\xe1lidos.","Situa\xe7\xf5es consolidadas ficam protegidas.","Ningu\xe9m refaz o que j\xe1 valeu."],x.s)
C.d3S=new A.a4(C.bP,["Passado",C.ca0,"A regra nova n\xe3o apaga a hist\xf3ria."],x.M)
C.cdm=w(["Atos seguintes seguem a norma nova.","Vale j\xe1 nos processos em curso.","N\xe3o espera o processo acabar."],x.s)
C.d3t=new A.a4(C.bP,["Futuro",C.cdm,"Processo velho, regra nova daqui para frente."],x.M)
C.cgI=w(["Prazo em curso n\xe3o encurta de surpresa.","Preclus\xe3o consumada n\xe3o reabre.","Cada ato obedece \xe0 regra do seu tempo."],x.s)
C.d4d=new A.a4(C.bP,["Cuidado",C.cgI,"Isolamento dos atos processuais."],x.M)
C.cv0=w([C.d3S,C.d3t,C.d4d],x.J)
C.cn2=w(["n\xe3o retroage","vale imediatamente","ato feito fica"],x.s)
C.cZa=w(["A norma processual nova entra em vigor","Atos j\xe1 praticados continuam valendo","Situa\xe7\xf5es consolidadas ficam protegidas","Atos seguintes seguem a regra nova"],x.s)
C.cne=w(["Momento","Regra que vale"],x.s)
C.cVp=w(["Ato j\xe1 praticado","A lei antiga, ato respeitado"],x.s)
C.cIo=w(["Situa\xe7\xe3o consolidada","Protegida, n\xe3o reabre"],x.s)
C.cYj=w(["Ato seguinte no processo","A norma nova, imediatamente"],x.s)
C.cgL=w([C.cVp,C.cIo,C.cYj],x.E)
C.d5A=new A.a4(C.c0,["Antes e depois da regra nova",C.cne,C.cgL],x.M)
C.d11=new A.a4(C.fZ,["Entenda o art. 14: vale j\xe1, sem voltar no tempo","A norma processual n\xe3o retroagir\xe1 e ser\xe1 aplic\xe1vel imediatamente aos processos em curso, respeitados os atos praticados e as situa\xe7\xf5es consolidadas sob a norma revogada.",C.cLb,C.cnd,y.g,C.cd8,C.cv0,C.cn2,C.cZa,C.d5A],x.M)
C.c73=w(["cita\xe7\xe3o j\xe1 feita","audi\xeancia respeitada","pr\xf3ximo ato na regra nova"],x.s)
C.cdX=w(["O processo de Andr\xe9 anda com cita\xe7\xe3o e audi\xeancia feitas","Entra em vigor uma norma processual nova","A construtora pede para anular os atos antigos","O juiz mant\xe9m o passado e aplica a regra nova daqui para frente"],x.s)
C.ccR=w(["Ato","Destino"],x.s)
C.cL0=w(["Cita\xe7\xe3o e audi\xeancia antigas","V\xe1lidas, sem refazer"],x.s)
C.ckQ=w(["Pedido de anula\xe7\xe3o","Negado, regra n\xe3o retroage"],x.s)
C.cQA=w(["Intima\xe7\xf5es seguintes","J\xe1 na norma nova"],x.s)
C.cu8=w([C.cL0,C.ckQ,C.cQA],x.E)
C.d57=new A.a4(C.c0,["No caso do Andr\xe9",C.ccR,C.cu8],x.M)
C.d20=new A.a4(C.eP,["O escrit\xf3rio do advogado Andr\xe9 cuidava da cobran\xe7a de um cliente contra uma construtora, e o processo j\xe1 tinha cita\xe7\xe3o feita, contesta\xe7\xe3o apresentada e audi\xeancia de concilia\xe7\xe3o realizada quando entrou em vigor uma norma processual nova mudando a forma de intima\xe7\xe3o das partes e o jeito de apresentar certa prova. A construtora pediu para anular a cita\xe7\xe3o e a audi\xeancia, dizendo que elas n\xe3o seguiam a forma nova. O juiz negou: aqueles atos foram praticados e valeram sob a norma da \xe9poca, e a regra nova n\xe3o retroage para desfaz\xea-los. Ao mesmo tempo, o juiz avisou que as intima\xe7\xf5es seguintes e a prova ainda n\xe3o apresentada j\xe1 seguiriam a norma nova, porque ela se aplica imediatamente ao processo em curso. Andr\xe9 n\xe3o precisou refazer nada do passado, mas precisou se adaptar j\xe1 para o pr\xf3ximo ato, exatamente como o art. 14 desenha.","Andr\xe9 e a regra que mudou no meio do processo",C.c73,C.cdX,C.d57],x.M)
C.cpo=w(["Pergunta: norma processual nova s\xf3 vale para processo que come\xe7ar depois dela? Resposta: n\xe3o. Ela se aplica imediatamente aos processos em curso, para os atos seguintes.","Pergunta: ato praticado sob a lei antiga precisa ser refeito na forma nova? Resposta: n\xe3o. Os atos praticados s\xe3o respeitados, a regra nova n\xe3o retroage.","Pergunta: situa\xe7\xe3o consolidada, como prazo j\xe1 encerrado, pode ser reaberta pela lei nova? Resposta: n\xe3o. As situa\xe7\xf5es consolidadas sob a norma revogada ficam protegidas.","Pergunta: o processo em curso fica congelado na lei antiga at\xe9 terminar? Resposta: n\xe3o. S\xf3 o passado fica na lei antiga. O futuro do processo j\xe1 segue a norma nova.","Pergunta: cada ato obedece \xe0 regra do seu tempo tem nome? Resposta: sim, isolamento dos atos processuais, que \xe9 o sistema adotado pelo art. 14."],x.s)
C.d7O=new A.a4(C.e8,["Regra nova vale j\xe1, mas n\xe3o apaga o que j\xe1 foi feito","A norma processual nova n\xe3o retroage: ela se aplica imediatamente aos processos em curso, respeitados os atos j\xe1 praticados e as situa\xe7\xf5es consolidadas sob a lei revogada.","\xc9 o sistema de isolamento dos atos: cada ato do processo obedece \xe0 regra do seu tempo. O que j\xe1 foi feito e valeu continua valendo, ningu\xe9m refaz cita\xe7\xe3o, audi\xeancia ou prova s\xf3 porque a regra mudou depois. Mas o processo n\xe3o congela na lei antiga at\xe9 acabar: os atos seguintes, ainda n\xe3o praticados, j\xe1 nascem sob a norma nova, mesmo num processo que come\xe7ou anos antes. E situa\xe7\xe3o consolidada, como prazo j\xe1 encerrado ou direito processual j\xe1 adquirido, fica protegida contra a mudan\xe7a.",C.d11,C.d20,C.cpo,"metodo_leigo_cpc_lote_013_016_2026_12_20"],x.M)
C.ccI=w(["Todos os sujeitos: a coopera\xe7\xe3o \xe9 dever do juiz, das partes, dos advogados, do Minist\xe9rio P\xfablico e dos auxiliares da Justi\xe7a.","O juiz coopera ativamente: ele esclarece d\xfavidas, pede os documentos que faltam, organiza os pontos controvertidos e avisa as partes antes de decidir algo novo.","As partes cooperam com a verdade do caso: entregam os documentos que possuem, indicam onde est\xe1 a prova e cumprem os prazos sem manobra de atraso.","O alvo \xe9 a decis\xe3o de m\xe9rito: cooperar serve para o juiz julgar o pedido de verdade, quem tem raz\xe3o na cobran\xe7a, no contrato ou no dano, e n\xe3o s\xf3 quest\xf5es de forma.","Justa e efetiva: a decis\xe3o precisa acertar o caso concreto e produzir efeito pr\xe1tico, com o pagamento, a entrega ou o cumprimento acontecendo de verdade.","Em tempo razo\xe1vel: coopera\xe7\xe3o tamb\xe9m \xe9 ritmo. Processo que demora demais perde o sentido, e quem atrasa sem motivo trabalha contra a regra."],x.s)
C.cpA=w(["Art. 6\xba. Todos os sujeitos do processo devem cooperar entre si para que se obtenha, em tempo razo\xe1vel, decis\xe3o de m\xe9rito justa e efetiva."],x.s)
C.cOJ=w(["coopera\xe7\xe3o processual: o dever de todos ajudarem o processo a andar direito, cada um fazendo a sua parte com lealdade.","decis\xe3o de m\xe9rito: a decis\xe3o sobre o pedido de verdade, quem tem raz\xe3o no fundo da briga, e n\xe3o s\xf3 sobre forma ou prazo.","tempo razo\xe1vel: dura\xe7\xe3o justa do processo, sem pressa que atropela a defesa e sem demora que esvazia o direito.","decis\xe3o efetiva: decis\xe3o que produz resultado na vida real, com cumprimento, pagamento ou entrega de verdade.","pontos controvertidos: os fatos e quest\xf5es em que os dois lados discordam e que precisam de prova e decis\xe3o."],x.s)
C.c7k=w(["Juiz, autor, r\xe9u e advogados.","Minist\xe9rio P\xfablico e auxiliares da Justi\xe7a.","Ningu\xe9m assiste de camarote."],x.s)
C.d4t=new A.a4(C.eQ,[C.c7k,"Todos os sujeitos, sem exce\xe7\xe3o.","Quem coopera"],x.M)
C.chI=w(["Juiz esclarece, organiza e avisa antes de decidir.","Partes entregam documentos e indicam as provas.","Prazos cumpridos, sem atraso de prop\xf3sito."],x.s)
C.d4B=new A.a4(C.eQ,[C.chI,"Cooperar n\xe3o \xe9 concordar com o outro lado.","Como coopera"],x.M)
C.ckc=w(["Decis\xe3o de m\xe9rito, sobre o pedido de verdade.","Justa no caso concreto e efetiva na pr\xe1tica.","Em tempo razo\xe1vel, sem eternidade."],x.s)
C.d4C=new A.a4(C.eQ,[C.ckc,"O processo existe para resolver, n\xe3o para durar.","Para qu\xea"],x.M)
C.cFb=w([C.d4t,C.d4B,C.d4C],x.J)
C.cWS=w(["todos cooperam","decis\xe3o de m\xe9rito","tempo razo\xe1vel"],x.s)
C.cRL=w(["Juiz organiza os pontos da briga","Partes entregam documentos e provas","Per\xedcia esclarece o fato decisivo","Decis\xe3o justa, efetiva e a tempo"],x.s)
C.crt=w(["Quem","Como coopera"],x.s)
C.c77=w(["Juiz","Esclarece e organiza os pontos"],x.s)
C.cmU=w(["Partes","Entregam documentos e indicam provas"],x.s)
C.cA3=w(["Advogados","Cumprem prazos sem atraso in\xfatil"],x.s)
C.cg3=w([C.c77,C.cmU,C.cA3],x.E)
C.d5s=new A.a4(C.c0,["Cada um faz a sua parte",C.crt,C.cg3],x.M)
C.d0W=new A.a4(C.fZ,["Entenda o art. 6: coopera\xe7\xe3o para decidir o m\xe9rito, sem eternidade","Todos os sujeitos do processo cooperam entre si para obter, em tempo razo\xe1vel, decis\xe3o de m\xe9rito justa e efetiva.",C.ccI,C.cpA,y.d,C.cOJ,C.cFb,C.cWS,C.cRL,C.d5s],x.M)
C.cqH=w(["motor queimado","per\xedcia na m\xe1quina","defeito de fabrica\xe7\xe3o"],x.s)
C.cdc=w(["A m\xe1quina de Paula para e a produ\xe7\xe3o atrasa","A ju\xedza organiza os dois pontos controvertidos","Paula e Jorge entregam documentos e a per\xedcia acontece","Jorge conserta a m\xe1quina e paga o preju\xedzo"],x.s)
C.cCC=w(["Lado","O que entregou"],x.s)
C.coK=w(["Paula","Notas dos pedidos e manuten\xe7\xe3o"],x.s)
C.cfp=w(["Jorge","Manual, laudo interno e t\xe9cnico"],x.s)
C.cp9=w(["Ju\xedza","Pontos claros e decis\xe3o de m\xe9rito"],x.s)
C.cOY=w([C.coK,C.cfp,C.cp9],x.E)
C.d5S=new A.a4(C.c0,["No caso da Paula",C.cCC,C.cOY],x.M)
C.d2d=new A.a4(C.eP,["Paula comprou uma m\xe1quina de costura industrial da f\xe1brica de Jorge para a sua confec\xe7\xe3o e, com tr\xeas meses de uso, o motor queimou e a produ\xe7\xe3o parou por duas semanas. Paula processou Jorge pedindo o conserto e o preju\xedzo dos pedidos atrasados, e Jorge respondeu que a m\xe1quina queimou por uso errado da equipe dela. Em vez de deixar a briga solta, a ju\xedza chamou os dois advogados, organizou os pontos controvertidos em duas perguntas claras, se o defeito era de fabrica\xe7\xe3o e qual foi o preju\xedzo real, e determinou uma per\xedcia na m\xe1quina. Paula entregou as notas dos pedidos cancelados e o registro de manuten\xe7\xe3o, Jorge entregou o manual, o laudo interno da f\xe1brica e liberou o t\xe9cnico para acompanhar a per\xedcia. Com o laudo mostrando defeito de fabrica\xe7\xe3o, a ju\xedza decidiu o m\xe9rito em poucos meses, condenando Jorge a consertar a m\xe1quina e pagar o preju\xedzo comprovado. Cada lado defendeu o seu interesse at\xe9 o fim, mas todos cooperaram para a decis\xe3o sair justa, efetiva e em tempo razo\xe1vel.","Paula, a f\xe1brica e a m\xe1quina que parou",C.cqH,C.cdc,C.d5S],x.M)
C.cxl=w(["Pergunta: cooperar significa abrir m\xe3o da pr\xf3pria defesa para ajudar o outro lado? Resposta: n\xe3o. Cada parte continua defendendo o seu interesse. Cooperar \xe9 n\xe3o atrapalhar, entregar o que tem e ajudar o caso a ser bem decidido.","Pergunta: a coopera\xe7\xe3o \xe9 dever s\xf3 das partes? Resposta: n\xe3o. Todos os sujeitos do processo devem cooperar, e o juiz tem papel ativo de esclarecer, organizar e avisar as partes.","Pergunta: decis\xe3o de m\xe9rito \xe9 qualquer decis\xe3o do juiz? Resposta: n\xe3o. M\xe9rito \xe9 o fundo do pedido, quem tem raz\xe3o na briga. Decis\xe3o s\xf3 sobre forma ou prazo n\xe3o resolve o m\xe9rito.","Pergunta: tempo razo\xe1vel quer dizer processo o mais r\xe1pido poss\xedvel, mesmo atropelando a defesa? Resposta: n\xe3o. Razo\xe1vel \xe9 o equil\xedbrio, sem pressa que cala um lado e sem demora que faz o direito perder o sentido.","Pergunta: se uma parte esconde documento e atrasa de prop\xf3sito, ela fere s\xf3 a boa-f\xe9? Resposta: fere a boa-f\xe9 do art. 5 e tamb\xe9m o dever de coopera\xe7\xe3o do art. 6, pois trabalha contra a decis\xe3o justa e a tempo."],x.s)
C.d7P=new A.a4(C.e8,["Todos remam juntos para a decis\xe3o sair justa e a tempo","Juiz, autor, r\xe9u, advogados e auxiliares devem cooperar entre si para o processo chegar, em tempo razo\xe1vel, a uma decis\xe3o de m\xe9rito justa e que funcione na vida real.","Cooperar n\xe3o \xe9 abrir m\xe3o da pr\xf3pria defesa nem concordar com o outro lado. \xc9 cada um fazer a sua parte para o caso andar direito: o juiz esclarece o que est\xe1 confuso e organiza os pontos da briga, as partes entregam os documentos que t\xeam, indicam as provas de verdade e n\xe3o criam atraso in\xfatil. Quando todos cooperam, o juiz decide sobre o m\xe9rito, que \xe9 o pedido de verdade, em vez de o processo morrer em discuss\xf5es de forma e prazo.",C.d0W,C.d2d,C.cxl,"metodo_leigo_cpc_lote_005_008_2026_12_20"],x.M)
C.cbr=w(["A Constitui\xe7\xe3o vem primeiro: ela \xe9 a lei maior e nenhuma regra do processo pode passar por cima dela.","O CPC organiza o caminho: prazos, audi\xeancias, provas e decis\xf5es seguem o C\xf3digo, sempre lidos com a Constitui\xe7\xe3o ao lado.","Ser ouvido \xe9 direito: ningu\xe9m perde uma causa sem ter chance de falar, apresentar prova e se defender.","Igualdade entre os lados: o juiz trata autor e r\xe9u com as mesmas oportunidades, sem favorecer um deles.","Decis\xe3o precisa de motivo: o juiz explica por que decidiu, para a parte entender e poder recorrer.","Se o processo fere a Constitui\xe7\xe3o: a decis\xe3o pode ser anulada e o ato refeito do jeito certo."],x.s)
C.ccQ=w(["Art. 1\xba. O processo civil ser\xe1 ordenado, disciplinado e interpretado conforme os valores e as normas fundamentais estabelecidos na Constitui\xe7\xe3o da Rep\xfablica Federativa do Brasil, observando-se as disposi\xe7\xf5es deste C\xf3digo."],x.s)
C.ckt=w(["valores e normas fundamentais: as garantias grandes da Constitui\xe7\xe3o, como igualdade, defesa e devido processo legal.","devido processo legal: ningu\xe9m perde direito sem um processo justo, com chance de se defender.","contradit\xf3rio: o direito de saber o que o outro lado disse e responder antes da decis\xe3o.","ampla defesa: poder usar os meios legais para se defender, com advogado, provas e recursos."],x.s)
C.cY5=w(["Constitui\xe7\xe3o primeiro","ser ouvido","se defender","igualdade"],x.s)
C.cDc=w(["A Constitui\xe7\xe3o fixa as garantias","O CPC organiza o caminho do processo","Cada regra \xe9 lida conforme a Constitui\xe7\xe3o","Ato que fere a garantia pode ser anulado"],x.s)
C.cn3=w(["Pe\xe7a","Papel"],x.s)
C.ctj=w(["Constitui\xe7\xe3o","Fixa os direitos e mede o processo"],x.s)
C.cyp=w(["CPC","Organiza prazos, audi\xeancia e provas"],x.s)
C.cqJ=w(["Juiz","Aplica os dois juntos, ouvindo os lados"],x.s)
C.caj=w([C.ctj,C.cyp,C.cqJ],x.E)
C.d52=new A.a4(C.c0,["A r\xe9gua e o caminho",C.cn3,C.caj],x.M)
C.cT_=w(["A Constitui\xe7\xe3o mede o processo inteiro.","Regra do CPC se l\xea conforme ela."],x.s)
C.d3K=new A.a4(C.bP,["A r\xe9gua",C.cT_,"Constitui\xe7\xe3o primeiro, C\xf3digo depois."],x.M)
C.c72=w(["Ser ouvido e se defender.","Igualdade de oportunidades entre os lados."],x.s)
C.d3T=new A.a4(C.bP,["Direitos no caminho",C.c72,"Ningu\xe9m \xe9 calado no processo."],x.M)
C.cjR=w(["Ato contr\xe1rio \xe0 Constitui\xe7\xe3o pode cair.","A decis\xe3o pode ser anulada e refeita."],x.s)
C.d49=new A.a4(C.bP,["Se ferir",C.cjR,"Processo injusto n\xe3o se sustenta."],x.M)
C.cWN=w([C.d3K,C.d3T,C.d49],x.J)
C.d7k=new A.a4(C.He,["Entenda o art. 1: a Constitui\xe7\xe3o manda no processo","Ordenar, disciplinar e interpretar o processo civil sempre passa pelos valores e pelas normas fundamentais da Constitui\xe7\xe3o.",C.cbr,C.ccQ,y.d,C.ckt,C.cY5,C.cDc,C.d52,C.cWN],x.M)
C.ciM=w(["ser ouvida","mostrar os comprovantes","igualdade entre os lados"],x.s)
C.c99=w(["O fornecedor cobra a d\xedvida na Justi\xe7a","Na audi\xeancia, L\xfacia \xe9 cortada toda vez que tenta falar","A garantia de ser ouvida \xe9 ferida","L\xfacia recorre e o ato pode ser anulado e refeito"],x.s)
C.ck4=w(["Lado","Direito"],x.s)
C.cbH=w(["Fornecedor","Ser ouvido e apresentar a cobran\xe7a"],x.s)
C.cq2=w(["L\xfacia","Ser ouvida e mostrar os comprovantes"],x.s)
C.ce7=w(["Juiz","Ouvir os dois com igualdade"],x.s)
C.cQZ=w([C.cbH,C.cq2,C.ce7],x.E)
C.d5x=new A.a4(C.c0,["Na audi\xeancia da L\xfacia",C.ck4,C.cQZ],x.M)
C.d6q=new A.a4(C.Hg,["L\xfacia quer ser ouvida na sua causa","L\xfacia tem uma lojinha e foi processada por um fornecedor que cobra uma d\xedvida que ela diz j\xe1 ter pago. Na audi\xeancia, o juiz ouve o fornecedor com calma, mas corta L\xfacia toda vez que ela tenta mostrar os comprovantes de pagamento e encerra sem deixar ela falar. Isso fere o art. 1: o processo precisa respeitar a Constitui\xe7\xe3o, que garante a L\xfacia ser ouvida, se defender e ser tratada com igualdade. L\xfacia pode recorrer mostrando que foi calada, e a decis\xe3o tomada sem ouvir o lado dela pode ser anulada para o ato ser refeito ouvindo os dois lados.",C.ciM,C.c99,C.d5x],x.M)
C.cxB=w(["Pergunta: o CPC manda sozinho, sem olhar a Constitui\xe7\xe3o? Resposta: n\xe3o. Ele \xe9 ordenado, disciplinado e interpretado conforme a Constitui\xe7\xe3o.","Pergunta: o juiz pode decidir sem ouvir um dos lados para andar mais r\xe1pido? Resposta: n\xe3o. Ser ouvido e se defender \xe9 garantia constitucional.","Pergunta: igualdade no processo \xe9 tratar os dois lados sempre id\xeantico? Resposta: \xe9 dar oportunidades iguais, corrigindo desigualdade real quando a lei manda.","Pergunta: decis\xe3o sem motivo vale se o juiz tiver certeza? Resposta: n\xe3o. A decis\xe3o precisa ser fundamentada para a parte entender e recorrer.","Pergunta: ato do processo que fere a Constitui\xe7\xe3o fica valendo? Resposta: pode ser anulado, porque a Constitui\xe7\xe3o \xe9 a lei maior."],x.s)
C.d7Q=new A.a4(C.e8,["O processo segue a Constitui\xe7\xe3o, do come\xe7o ao fim","O C\xf3digo de Processo Civil n\xe3o manda sozinho. Ele \xe9 lido e aplicado conforme a Constitui\xe7\xe3o, respeitando direitos como ser ouvido, se defender e ser tratado com igualdade.","Se uma regra do processo for aplicada de um jeito que cala uma das partes, impede a defesa ou trata os dois lados de forma desigual sem motivo, esse jeito est\xe1 errado. A Constitui\xe7\xe3o \xe9 a r\xe9gua que mede o processo inteiro.",C.d7k,C.d6q,C.cxB,"metodo_leigo_piloto_cpc_art1_mason_2026_12_20"],x.M)
C.cbG=w(["Art. 12. Os ju\xedzes e os tribunais atender\xe3o, preferencialmente, \xe0 ordem cronol\xf3gica de conclus\xe3o para proferir senten\xe7a ou ac\xf3rd\xe3o.","\xa7 1\xba A lista de processos aptos a julgamento dever\xe1 estar permanentemente \xe0 disposi\xe7\xe3o para consulta p\xfablica em cart\xf3rio e na rede mundial de computadores.","\xa7 2\xba Est\xe3o exclu\xeddos da regra do caput :","I - as senten\xe7as proferidas em audi\xeancia, homologat\xf3rias de acordo ou de improced\xeancia liminar do pedido;","II - o julgamento de processos em bloco para aplica\xe7\xe3o de tese jur\xeddica firmada em julgamento de casos repetitivos;","III - o julgamento de recursos repetitivos ou de incidente de resolu\xe7\xe3o de demandas repetitivas;","IV - as decis\xf5es proferidas com base nos arts. 485 e 932;","V - o julgamento de embargos de declara\xe7\xe3o;","VI - o julgamento de agravo interno;","VII - as prefer\xeancias legais e as metas estabelecidas pelo Conselho Nacional de Justi\xe7a;","VIII - os processos criminais, nos \xf3rg\xe3os jurisdicionais que tenham compet\xeancia penal;","IX - a causa que exija urg\xeancia no julgamento, assim reconhecida por decis\xe3o fundamentada.","\xa7 3\xba Ap\xf3s elabora\xe7\xe3o de lista pr\xf3pria, respeitar-se-\xe1 a ordem cronol\xf3gica das conclus\xf5es entre as prefer\xeancias legais.","\xa7 4\xba Ap\xf3s a inclus\xe3o do processo na lista de que trata o \xa7 1\xba, o requerimento formulado pela parte n\xe3o altera a ordem cronol\xf3gica para a decis\xe3o, exceto quando implicar a reabertura da instru\xe7\xe3o ou a convers\xe3o do julgamento em dilig\xeancia.","\xa7 5\xba Decidido o requerimento previsto no \xa7 4\xba, o processo retornar\xe1 \xe0 mesma posi\xe7\xe3o em que anteriormente se encontrava na lista.","\xa7 6\xba Ocupar\xe1 o primeiro lugar na lista prevista no \xa7 1\xba ou, conforme o caso, no \xa7 3\xba, o processo que:","I - tiver sua senten\xe7a ou ac\xf3rd\xe3o anulado, salvo quando houver necessidade de realiza\xe7\xe3o de dilig\xeancia ou de complementa\xe7\xe3o da instru\xe7\xe3o;","II - se enquadrar na hip\xf3tese do art. 1.040, inciso II."],x.s)
C.cPg=w(["A fila \xe9 pela conclus\xe3o: ju\xedzes e tribunais atendem preferencialmente \xe0 ordem cronol\xf3gica em que os processos ficaram prontos para senten\xe7a ou ac\xf3rd\xe3o, e a lista dos aptos a julgamento fica permanentemente dispon\xedvel para consulta p\xfablica em cart\xf3rio e na rede mundial de computadores.","Nove exclus\xf5es podem passar na frente: senten\xe7as em audi\xeancia, homologat\xf3rias de acordo ou de improced\xeancia liminar do pedido; julgamento em bloco para aplicar tese de casos repetitivos; recursos repetitivos e incidente de resolu\xe7\xe3o de demandas repetitivas; decis\xf5es dos arts. 485 e 932; embargos de declara\xe7\xe3o; agravo interno; prefer\xeancias legais e metas do Conselho Nacional de Justi\xe7a; processos criminais nos \xf3rg\xe3os com compet\xeancia penal; e causa urgente assim reconhecida por decis\xe3o fundamentada.","Prefer\xeancia legal tem fila pr\xf3pria: depois de elaborada a lista pr\xf3pria das prefer\xeancias, respeita-se a ordem cronol\xf3gica das conclus\xf5es tamb\xe9m entre elas, para um preferencial n\xe3o furar o outro sem crit\xe9rio.","Pedido novo n\xe3o compra lugar: depois que o processo entra na lista, requerimento da parte n\xe3o altera a ordem cronol\xf3gica, exceto quando implicar reabertura da instru\xe7\xe3o ou convers\xe3o do julgamento em dilig\xeancia.","Quem sai para dilig\xeancia volta ao mesmo lugar: decidido o requerimento que reabriu a instru\xe7\xe3o ou converteu o julgamento em dilig\xeancia, o processo retorna \xe0 mesma posi\xe7\xe3o que ocupava antes na lista.","Primeiro lugar em dois casos: ocupa o primeiro lugar da lista o processo com senten\xe7a ou ac\xf3rd\xe3o anulado, salvo se precisar de dilig\xeancia ou complementa\xe7\xe3o da instru\xe7\xe3o, e tamb\xe9m o processo enquadrado no art. 1.040, inciso II, o reexame pelo tribunal de origem depois da tese firmada em recurso repetitivo."],x.s)
C.cCV=w(["Ordem cronol\xf3gica de conclus\xe3o para senten\xe7a ou ac\xf3rd\xe3o.","Lista p\xfablica em cart\xf3rio e na internet."],x.s)
C.d4m=new A.a4(C.eQ,[C.cCV,"Quem ficou pronto primeiro, julga primeiro.","A fila"],x.M)
C.cFk=w(["Acordo homologado, improced\xeancia liminar e senten\xe7a em audi\xeancia.","Repetitivos, embargos de declara\xe7\xe3o e agravo interno.","Prefer\xeancias legais, metas do CNJ, criminais e urg\xeancia fundamentada."],x.s)
C.d4s=new A.a4(C.eQ,[C.cFk,"S\xf3 as exclus\xf5es escritas furam a fila.","Quem passa na frente"],x.M)
C.cLN=w(["Pedido novo n\xe3o muda a posi\xe7\xe3o, salvo reabertura da instru\xe7\xe3o ou dilig\xeancia.","Depois da dilig\xeancia, volta \xe0 mesma posi\xe7\xe3o.","Senten\xe7a anulada e hip\xf3tese do art. 1.040, inciso II, v\xe3o ao primeiro lugar."],x.s)
C.d4G=new A.a4(C.eQ,[C.cLN,"Ningu\xe9m perde o lugar por pedir.","Lugar protegido"],x.M)
C.css=w([C.d4m,C.d4s,C.d4G],x.J)
C.cOy=w(["conclus\xe3o: o momento em que o processo, j\xe1 pronto, chega ao juiz ou relator para senten\xe7a ou ac\xf3rd\xe3o. \xc9 dessa data que a fila conta.","ordem cronol\xf3gica: julgar na sequ\xeancia do tempo, quem ficou pronto primeiro \xe9 decidido primeiro, de prefer\xeancia.","lista de processos aptos a julgamento: a fila p\xfablica dos processos prontos para decis\xe3o, consult\xe1vel em cart\xf3rio e na internet.","prefer\xeancias legais: prioridades que a lei d\xe1 a certas pessoas ou causas, organizadas em lista pr\xf3pria com ordem cronol\xf3gica entre elas.","convers\xe3o do julgamento em dilig\xeancia: pausa no julgamento para colher uma prova ou esclarecer um ponto antes de decidir.","casos repetitivos: muitos processos iguais sobre a mesma quest\xe3o, julgados com uma tese \xfanica que depois \xe9 aplicada em bloco."],x.s)
C.cDZ=w(["ordem cronol\xf3gica de conclus\xe3o","lista p\xfablica","exclus\xf5es escritas na lei"],x.s)
C.cFH=w(["O processo fica concluso para senten\xe7a","Entra na lista p\xfablica de julgamento","Exclus\xf5es da lei podem passar na frente","Senten\xe7a sai na ordem da fila"],x.s)
C.chp=w(["Situa\xe7\xe3o","Lugar"],x.s)
C.c6Q=w(["Processo concluso","Na ordem cronol\xf3gica da lista"],x.s)
C.cVc=w(["Acordo, urg\xeancia e prefer\xeancias","Exclu\xeddos da fila comum"],x.s)
C.cdW=w(["Senten\xe7a anulada","Primeiro lugar da lista"],x.s)
C.cdp=w([C.c6Q,C.cVc,C.cdW],x.E)
C.d53=new A.a4(C.c0,["A fila da senten\xe7a",C.chp,C.cdp],x.M)
C.d1M=new A.a4(C.Hf,[y.d,C.cbG,C.cPg,C.css,"Ordem cronol\xf3gica de conclus\xe3o para senten\xe7a ou ac\xf3rd\xe3o, com lista p\xfablica, exclus\xf5es expressas, prefer\xeancias em lista pr\xf3pria e retorno ao primeiro lugar nas hip\xf3teses previstas.",C.cOy,"Entenda o art. 12: fila p\xfablica para sentenciar",C.cDZ,C.cFH,C.d53],x.M)
C.c9T=w(["lista consultada pela internet","dilig\xeancia sem perder o lugar","senten\xe7a anulada volta ao topo"],x.s)
C.c9G=w(["O processo de Carlos fica concluso","Ele acompanha a lista p\xfablica","A dilig\xeancia pausa e ele volta \xe0 mesma posi\xe7\xe3o","Anulada a senten\xe7a, ele vai ao primeiro lugar"],x.s)
C.cLj=w(["Momento","Posi\xe7\xe3o"],x.s)
C.ccu=w(["Conclus\xe3o para senten\xe7a","Entra na lista p\xfablica"],x.s)
C.cfP=w(["Pedido de pressa","N\xe3o muda o lugar"],x.s)
C.cHC=w(["Senten\xe7a anulada","Primeiro lugar para nova decis\xe3o"],x.s)
C.cCY=w([C.ccu,C.cfP,C.cHC],x.E)
C.d5n=new A.a4(C.c0,["Na fila do Carlos",C.cLj,C.cCY],x.M)
C.d1Y=new A.a4(C.eP,["Carlos processou a construtora que atrasou a entrega do apartamento dele e, depois da audi\xeancia e das provas, o processo ficou concluso para senten\xe7a, entrando na lista p\xfablica que ele passou a consultar pela internet. Carlos viu outros casos serem decididos antes do dele sem que isso fosse furo de fila: uma vizinha fechou acordo em audi\xeancia e teve a senten\xe7a homologat\xf3ria na hora, um pedido sem fundamento foi julgado improcedente liminarmente, dezenas de processos iguais sobre a mesma taxa foram decididos em bloco com a tese dos casos repetitivos, um recurso repetitivo e um incidente de resolu\xe7\xe3o de demandas repetitivas foram julgados pelo tribunal, decis\xf5es de extin\xe7\xe3o e decis\xf5es do relator sa\xedram pelos arts. 485 e 932, embargos de declara\xe7\xe3o e um agravo interno foram resolvidos fora da fila, uma idosa com prefer\xeancia legal e uma meta do Conselho Nacional de Justi\xe7a avan\xe7aram, um processo criminal da mesma vara com compet\xeancia penal foi julgado antes e um caso de urg\xeancia, reconhecida em decis\xe3o fundamentada, passou na frente. Entre os preferenciais, Carlos percebeu que tamb\xe9m havia ordem: a lista pr\xf3pria respeitava a cronologia das conclus\xf5es. Ele apresentou um requerimento pedindo pressa e o lugar dele n\xe3o mudou, porque pedido da parte n\xe3o altera a ordem. Quando o juiz converteu o julgamento em dilig\xeancia para ouvir uma testemunha que faltava, o processo saiu da fila por um tempo e, decidida a dilig\xeancia, voltou exatamente \xe0 mesma posi\xe7\xe3o. No fim, a senten\xe7a saiu, a construtora recorreu e o tribunal anulou a decis\xe3o por falta de fundamenta\xe7\xe3o: sem necessidade de nova prova, o processo de Carlos ocupou o primeiro lugar da lista para a nova senten\xe7a, do mesmo jeito que aconteceria com um caso enquadrado no art. 1.040, inciso II, voltando para reexame depois de tese firmada em recurso repetitivo.","Carlos acompanha o lugar dele na lista",C.c9T,C.c9G,C.d5n],x.M)
C.ckr=w(["Pergunta: a ordem cronol\xf3gica \xe9 absoluta, sem nenhuma exce\xe7\xe3o? Resposta: n\xe3o. Ela \xe9 preferencial e o \xa7 2\xba exclui nove grupos, como acordo homologado, embargos de declara\xe7\xe3o, prefer\xeancias legais e urg\xeancia fundamentada.","Pergunta: a fila conta da data em que a a\xe7\xe3o foi protocolada? Resposta: n\xe3o. Conta da conclus\xe3o, quando o processo ficou pronto para senten\xe7a ou ac\xf3rd\xe3o nas m\xe3os do juiz ou do relator.","Pergunta: apresentar um requerimento pedindo pressa faz o processo andar na lista? Resposta: n\xe3o. Depois da inclus\xe3o na lista, o requerimento n\xe3o altera a ordem, exceto se implicar reabertura da instru\xe7\xe3o ou convers\xe3o do julgamento em dilig\xeancia, e nesse caso o processo depois retorna \xe0 mesma posi\xe7\xe3o.","Pergunta: quem tem prefer\xeancia legal fura at\xe9 os outros preferenciais mais antigos? Resposta: n\xe3o. Elaborada a lista pr\xf3pria, respeita-se a ordem cronol\xf3gica das conclus\xf5es entre as prefer\xeancias legais.","Pergunta: senten\xe7a anulada volta para o fim da fila? Resposta: n\xe3o. O processo ocupa o primeiro lugar da lista, salvo se houver necessidade de dilig\xeancia ou complementa\xe7\xe3o da instru\xe7\xe3o. O mesmo primeiro lugar vale para a hip\xf3tese do art. 1.040, inciso II."],x.s)
C.d7R=new A.a4(C.e8,["Senten\xe7a na ordem da fila, sem furar sem motivo","Ju\xedzes e tribunais devem sentenciar e julgar seguindo, de prefer\xeancia, a ordem cronol\xf3gica em que os processos ficaram prontos para decis\xe3o. A lista de espera \xe9 p\xfablica, e s\xf3 os casos que a pr\xf3pria regra exclui podem passar na frente.","A fila conta da conclus\xe3o, o momento em que o processo chega pronto \xe0s m\xe3os do juiz ou do relator para senten\xe7a ou ac\xf3rd\xe3o. Quem concluiu primeiro, em regra, \xe9 julgado primeiro, e qualquer pessoa pode consultar a lista no cart\xf3rio e na internet. As exclus\xf5es cobrem decis\xf5es que nascem prontas ou urgentes, como acordo homologado, embargos de declara\xe7\xe3o, prefer\xeancias legais, metas do Conselho Nacional de Justi\xe7a e urg\xeancia reconhecida em decis\xe3o fundamentada. Pedido novo da parte n\xe3o muda o lugar na fila, salvo se reabrir a instru\xe7\xe3o ou virar dilig\xeancia, e processo com senten\xe7a anulada ou na hip\xf3tese do art. 1.040, inciso II, volta para o primeiro lugar.",C.d1M,C.d1Y,C.ckr,"metodo_leigo_cpc_lote_009_012_2026_12_20"],x.M)
C.cbV=w(["Art. 11. Todos os julgamentos dos \xf3rg\xe3os do Poder Judici\xe1rio ser\xe3o p\xfablicos, e fundamentadas todas as decis\xf5es, sob pena de nulidade.","Par\xe1grafo \xfanico. Nos casos de segredo de justi\xe7a, pode ser autorizada a presen\xe7a somente das partes, de seus advogados, de defensores p\xfablicos ou do Minist\xe9rio P\xfablico."],x.s)
C.c9b=w(["Julgamento p\xfablico \xe9 a regra: qualquer pessoa pode entrar na sala, assistir \xe0 sess\xe3o e acompanhar o que os julgadores decidem.","Publicidade protege todo mundo: com a porta aberta, a sociedade fiscaliza a Justi\xe7a e as partes sabem que nada foi combinado escondido.","Toda decis\xe3o tem fundamento: o juiz escreve os motivos de fato e de direito que levaram \xe0quele resultado, enfrentando os argumentos capazes de mudar a conclus\xe3o.","Sem fundamento, a decis\xe3o \xe9 nula: a falta de explica\xe7\xe3o n\xe3o \xe9 detalhe de estilo, \xe9 defeito grave que derruba a decis\xe3o.","Segredo de justi\xe7a fecha a porta: nos casos que a lei protege, como muitos de fam\xedlia e de intimidade, pode ser autorizada s\xf3 a presen\xe7a das partes, dos advogados, dos defensores p\xfablicos e do Minist\xe9rio P\xfablico.","Segredo n\xe3o dispensa fundamento: mesmo com a sala fechada, a decis\xe3o continua precisando explicar os motivos para quem tem acesso ao processo."],x.s)
C.cEj=w(["Qualquer pessoa assiste ao julgamento.","A sociedade fiscaliza a Justi\xe7a trabalhando."],x.s)
C.d4w=new A.a4(C.eQ,[C.cEj,"Justi\xe7a escondida n\xe3o \xe9 a regra.","Porta aberta"],x.M)
C.cye=w(["Toda decis\xe3o explica o porqu\xea.","Sem fundamento, a decis\xe3o \xe9 nula."],x.s)
C.d4A=new A.a4(C.eQ,[C.cye,"Decidir sem explicar n\xe3o vale.","Motivo escrito"],x.M)
C.cjP=w(["S\xf3 partes, advogados, defensores p\xfablicos e Minist\xe9rio P\xfablico podem estar presentes.","O fundamento continua obrigat\xf3rio."],x.s)
C.d4q=new A.a4(C.eQ,[C.cjP,"Fecha a porta, n\xe3o apaga o motivo.","Segredo de justi\xe7a"],x.M)
C.czQ=w([C.d4w,C.d4A,C.d4q],x.J)
C.cgP=w(["julgamento p\xfablico: sess\xe3o aberta, que qualquer pessoa pode assistir e acompanhar.","decis\xe3o fundamentada: decis\xe3o que escreve os motivos de fato e de direito do resultado.","nulidade: defeito grave que faz a decis\xe3o cair e precisar ser refeita.","segredo de justi\xe7a: prote\xe7\xe3o que restringe o acesso ao processo e \xe0 sala de julgamento nos casos previstos em lei.","\xf3rg\xe3os do Poder Judici\xe1rio: ju\xedzes, tribunais e demais \xf3rg\xe3os que julgam causas."],x.s)
C.c6R=w(["julgamento p\xfablico","decis\xe3o fundamentada","sem fundamento \xe9 nula"],x.s)
C.cGF=w(["A sess\xe3o acontece de porta aberta","Advogados e partes s\xe3o ouvidos","O juiz decide escrevendo os motivos","Quem perde entende e pode recorrer"],x.s)
C.cow=w(["Regra","Efeito"],x.s)
C.cwf=w(["Publicidade","Qualquer pessoa assiste ao julgamento"],x.s)
C.cmb=w(["Fundamenta\xe7\xe3o","Motivos de fato e de direito escritos"],x.s)
C.cez=w(["Segredo de justi\xe7a","Sala restrita, fundamento continua"],x.s)
C.ceX=w([C.cwf,C.cmb,C.cez],x.E)
C.d5D=new A.a4(C.c0,["Porta e motivo",C.cow,C.ceX],x.M)
C.d1O=new A.a4(C.Hf,[y.d,C.cbV,C.c9b,C.czQ,"Julgamentos p\xfablicos e decis\xf5es fundamentadas, sob pena de nulidade, com presen\xe7a restrita apenas nos casos de segredo de justi\xe7a.",C.cgP,"Entenda o art. 11: porta aberta e motivo escrito",C.c6R,C.cGF,C.d5D],x.M)
C.cT5=w(["porta aberta no f\xf3rum","motivos escritos na senten\xe7a","guarda em segredo de justi\xe7a"],x.s)
C.c5F=w(["Fernanda entra e assiste ao julgamento","A ju\xedza explica provas, laudo e lei","Quem perdeu l\xea os motivos e recorre","Na guarda da prima, a sala fecha e o fundamento fica"],x.s)
C.cws=w(["Caso","Como foi"],x.s)
C.cIq=w(["Indeniza\xe7\xe3o","P\xfablico, com Fernanda na plateia"],x.s)
C.cjd=w(["Guarda dos filhos","Segredo, s\xf3 pessoas autorizadas"],x.s)
C.cuf=w(["As duas decis\xf5es","Fundamentadas, sob pena de nulidade"],x.s)
C.cZ4=w([C.cIq,C.cjd,C.cuf],x.E)
C.d5b=new A.a4(C.c0,["Nos dois julgamentos",C.cws,C.cZ4],x.M)
C.d2b=new A.a4(C.eP,["Fernanda \xe9 estudante de Direito e foi assistir, como qualquer pessoa do p\xfablico, ao julgamento de uma a\xe7\xe3o de indeniza\xe7\xe3o no f\xf3rum da cidade dela. A porta da sala estava aberta, ela sentou nos bancos do fundo e acompanhou os advogados falando e a ju\xedza decidindo. Na senten\xe7a, a ju\xedza n\xe3o escreveu s\xf3 o resultado: explicou quais provas convenceram, por que um laudo valeu mais que o outro e qual lei sustentava a condena\xe7\xe3o, de modo que quem perdeu entendeu os motivos e p\xf4de recorrer apontando onde discordava. Meses depois, Fernanda acompanhou a prima num processo de guarda dos filhos que tramitava em segredo de justi\xe7a. Dessa vez, a porta ficou fechada para o p\xfablico e s\xf3 entraram as partes, os advogados e o promotor de justi\xe7a, para proteger a intimidade das crian\xe7as. Mesmo assim, a decis\xe3o sobre a guarda veio escrita com todos os motivos, porque segredo fecha a sala, mas n\xe3o dispensa o fundamento. Se a ju\xedza tivesse decidido qualquer um dos dois casos sem explicar o porqu\xea, a decis\xe3o seria nula.","Fernanda assiste ao julgamento e l\xea os motivos",C.cT5,C.c5F,C.d5b],x.M)
C.clM=w(["Pergunta: julgamento p\xfablico quer dizer que todo processo pode ser exposto sem limite? Resposta: n\xe3o. Nos casos de segredo de justi\xe7a, a presen\xe7a pode ficar restrita \xe0s partes, advogados, defensores p\xfablicos e Minist\xe9rio P\xfablico.","Pergunta: decis\xe3o sem fundamento vale se o resultado estiver certo? Resposta: n\xe3o. Todas as decis\xf5es devem ser fundamentadas, sob pena de nulidade, mesmo quando o julgador tem certeza do resultado.","Pergunta: no segredo de justi\xe7a, o juiz pode decidir sem explicar os motivos? Resposta: n\xe3o. O segredo restringe quem assiste e quem acessa, mas a fundamenta\xe7\xe3o continua obrigat\xf3ria.","Pergunta: quem pode estar presente num julgamento em segredo de justi\xe7a? Resposta: somente as partes, seus advogados, defensores p\xfablicos ou o Minist\xe9rio P\xfablico, quando autorizada essa presen\xe7a restrita.","Pergunta: fundamentar \xe9 repetir o texto da lei na decis\xe3o? Resposta: n\xe3o. \xc9 explicar os motivos do caso concreto, ligando os fatos e as provas \xe0 conclus\xe3o, enfrentando os argumentos importantes das partes."],x.s)
C.d7S=new A.a4(C.e8,["Julgamento \xe0s claras e decis\xe3o explicada","Todo julgamento do Poder Judici\xe1rio \xe9 p\xfablico e toda decis\xe3o precisa ser fundamentada, com os motivos escritos. Decis\xe3o sem fundamento \xe9 nula. S\xf3 nos casos de segredo de justi\xe7a a presen\xe7a na sala pode ficar restrita \xe0s pessoas autorizadas.","Publicidade quer dizer que qualquer pessoa pode assistir ao julgamento e saber o que foi decidido, para a Justi\xe7a n\xe3o trabalhar escondida. Fundamenta\xe7\xe3o quer dizer que o juiz explica por que decidiu daquele jeito, enfrentando os argumentos importantes das partes. No segredo de justi\xe7a, como em muitos casos de fam\xedlia, a porta fecha para o p\xfablico, mas a decis\xe3o continua precisando de fundamento do mesmo jeito.",C.d1O,C.d2b,C.clM,"metodo_leigo_cpc_lote_009_012_2026_12_20"],x.M)
C.cOI=w(["Art. 9\xba. N\xe3o se proferir\xe1 decis\xe3o contra uma das partes sem que ela seja previamente ouvida.","Par\xe1grafo \xfanico. O disposto no caput n\xe3o se aplica:","I - \xe0 tutela provis\xf3ria de urg\xeancia;","II - \xe0s hip\xf3teses de tutela da evid\xeancia previstas no art. 311, incisos II e III;","III - \xe0 decis\xe3o prevista no art. 701."],x.s)
C.cgt=w(["A regra \xe9 ouvir antes: se a decis\xe3o vai prejudicar uma das partes, ela precisa ter sido chamada a falar antes de a decis\xe3o sair.","Oitiva de verdade, n\xe3o de faz de conta: a pessoa precisa saber do que est\xe1 sendo acusada ou cobrada e ter prazo e meio para responder e apresentar prova.","Primeira exce\xe7\xe3o, a urg\xeancia: na tutela provis\xf3ria de urg\xeancia, quando esperar pode causar dano grave ou fazer o direito desaparecer, o juiz pode decidir na hora e ouvir a outra parte logo depois.","Segunda exce\xe7\xe3o, a evid\xeancia dos incisos II e III do art. 311: cabe decidir antes quando fica caracterizado abuso do direito de defesa ou prop\xf3sito de enrolar, e tamb\xe9m no pedido de devolu\xe7\xe3o de bem fundado em prova documental de contrato de dep\xf3sito, com ordem de entrega do objeto guardado sob pena de multa.","Terceira exce\xe7\xe3o, a monit\xf3ria do art. 701: havendo prova escrita sem for\xe7a de t\xedtulo executivo, o juiz expede de in\xedcio o mandado de pagamento, de entrega de coisa ou de cumprimento de obriga\xe7\xe3o de fazer ou n\xe3o fazer, e o r\xe9u se defende depois, por embargos.","Fora dessas tr\xeas, n\xe3o tem atalho: decis\xe3o contra quem nunca foi ouvido fere o contradit\xf3rio e pode ser anulada, para o ato ser refeito com a oitiva que faltou."],x.s)
C.cIc=w(["Decis\xe3o contra uma parte s\xf3 depois de ouvi-la.","Ela conhece o pedido e pode responder e provar."],x.s)
C.d4r=new A.a4(C.eQ,[C.cIc,"Primeiro ouve, depois decide.","A regra"],x.M)
C.cnO=w(["Urg\xeancia que n\xe3o pode esperar a resposta.","Evid\xeancia dos incisos II e III do art. 311.","Mandado inicial da monit\xf3ria, do art. 701."],x.s)
C.d4u=new A.a4(C.eQ,[C.cnO,"Exce\xe7\xe3o fechada, n\xe3o \xe9 carta branca.","As tr\xeas exce\xe7\xf5es"],x.M)
C.cuC=w(["A parte atingida \xe9 ouvida logo em seguida.","Na monit\xf3ria, a defesa vem por embargos."],x.s)
C.d4p=new A.a4(C.eQ,[C.cuC,"A oitiva atrasa na exce\xe7\xe3o, n\xe3o desaparece.","Depois da exce\xe7\xe3o"],x.M)
C.ckE=w([C.d4r,C.d4u,C.d4p],x.J)
C.crk=w(["previamente ouvida: chamada a se manifestar antes da decis\xe3o, com chance real de responder e provar.","contradit\xf3rio pr\xe9vio: saber o que o outro lado pediu e poder responder antes de o juiz decidir contra voc\xea.","tutela provis\xf3ria de urg\xeancia: decis\xe3o r\xe1pida e tempor\xe1ria para evitar dano grave enquanto o processo n\xe3o termina.","tutela da evid\xeancia: decis\xe3o antecipada quando o direito de quem pede aparece muito claro nas provas, nas hip\xf3teses que a lei lista.","a\xe7\xe3o monit\xf3ria: cobran\xe7a ou pedido de entrega com prova escrita sem for\xe7a de t\xedtulo executivo, que come\xe7a com um mandado do juiz e admite defesa por embargos."],x.s)
C.ccz=w(["ouvir antes de decidir contra","tr\xeas exce\xe7\xf5es fechadas","oitiva depois, n\xe3o some"],x.s)
C.cci=w(["Pedido contra uma das partes chega","A regra manda ouvir essa parte antes","Na exce\xe7\xe3o, decide e ouve logo depois","Fora das tr\xeas, decis\xe3o sem oitiva cai"],x.s)
C.cPp=w(["Situa\xe7\xe3o","Oitiva"],x.s)
C.cL7=w(["Caso comum","Antes da decis\xe3o contra"],x.s)
C.cCG=w(["Urg\xeancia e evid\xeancia dos incisos II e III","Depois da decis\xe3o r\xe1pida"],x.s)
C.cuB=w(["Monit\xf3ria do art. 701","Defesa por embargos"],x.s)
C.ccZ=w([C.cL7,C.cCG,C.cuB],x.E)
C.d5l=new A.a4(C.c0,["Regra e exce\xe7\xf5es",C.cPp,C.ccZ],x.M)
C.d1L=new A.a4(C.Hf,[y.d,C.cOI,C.cgt,C.ckE,"Decis\xe3o contra uma das partes exige oitiva pr\xe9via dela, salvo tutela provis\xf3ria de urg\xeancia, tutela da evid\xeancia dos incisos II e III do art. 311 e a decis\xe3o do art. 701.",C.crk,"Entenda o art. 9: primeiro ouve, depois decide contra",C.ccz,C.cci,C.d5l],x.M)
C.cV6=w(["comprovantes de Pix","cirurgia urgente da m\xe3e","cheque prescrito de R$ 6.400"],x.s)
C.cSf=w(["O fornecedor cobra R$ 18.700 e pede bloqueio","Camila \xe9 citada e mostra os Pix pagos","S\xf3 faltam R$ 2.300 da entrega com defeito","Na urg\xeancia da m\xe3e, a decis\xe3o sai no mesmo dia"],x.s)
C.cMX=w(["Caso","Ordem da oitiva"],x.s)
C.cKU=w(["Cobran\xe7a da farinha","Camila ouvida antes do bloqueio"],x.s)
C.cG1=w(["Cirurgia negada pelo plano","Urg\xeancia decidida e plano ouvido depois"],x.s)
C.cIp=w(["Cheque na monit\xf3ria","Mandado inicial e defesa por embargos"],x.s)
C.c91=w([C.cKU,C.cG1,C.cIp],x.E)
C.d5L=new A.a4(C.c0,["Na semana da Camila",C.cMX,C.c91],x.M)
C.d2e=new A.a4(C.eP,["Camila tem uma padaria de bairro e foi processada pelo fornecedor de farinha, que cobrou R$ 18.700 e pediu o bloqueio imediato da conta da padaria, dizendo que ela nunca pagou nenhuma entrega. Camila tinha pago quase tudo por Pix e guardava os comprovantes. O juiz n\xe3o bloqueou nada de surpresa: mandou citar Camila, ela apresentou os comprovantes e mostrou que s\xf3 faltavam R$ 2.300 de uma entrega com defeito, e a decis\xe3o saiu depois de ouvir os dois lados. Na mesma semana, a m\xe3e de Camila precisou de uma cirurgia urgente negada pelo plano de sa\xfade, e a\xed o juiz concedeu a tutela de urg\xeancia no mesmo dia, antes de ouvir o plano, porque esperar a resposta colocaria a vida dela em risco, e o plano se manifestou logo depois. Camila tamb\xe9m viu o contr\xe1rio acontecer com o irm\xe3o, que guardava o carro de um amigo por contrato de dep\xf3sito e se recusava a devolver: com o contrato assinado nas m\xe3os do dono, o juiz ordenou a entrega do carro em tutela da evid\xeancia, sem ouvir o irm\xe3o antes, sob pena de multa. E quando Camila cobrou de um cliente um cheque prescrito de R$ 6.400 pela a\xe7\xe3o monit\xf3ria, o juiz expediu de in\xedcio o mandado de pagamento, e o cliente, citado, p\xf4de se defender por embargos. Fora dessas situa\xe7\xf5es, ningu\xe9m foi condenado sem antes falar.","Camila mostra os recibos antes de qualquer bloqueio",C.cV6,C.cSf,C.d5L],x.M)
C.cg6=w(["Pergunta: o juiz pode decidir contra uma parte sem ouvi-la para o processo andar mais r\xe1pido? Resposta: n\xe3o. Rapidez n\xe3o \xe9 exce\xe7\xe3o. S\xf3 urg\xeancia, evid\xeancia dos incisos II e III do art. 311 e a decis\xe3o monit\xf3ria do art. 701 permitem decidir antes da oitiva.","Pergunta: toda tutela da evid\xeancia dispensa ouvir a outra parte antes? Resposta: n\xe3o. S\xf3 as hip\xf3teses dos incisos II e III do art. 311, abuso de defesa ou prop\xf3sito protelat\xf3rio e pedido de devolu\xe7\xe3o de bem com prova documental de dep\xf3sito. As demais hip\xf3teses do art. 311 exigem a oitiva pr\xe9via.","Pergunta: na urg\xeancia, a parte atingida nunca \xe9 ouvida? Resposta: \xe9 ouvida depois. A exce\xe7\xe3o s\xf3 muda a ordem, porque esperar colocaria o direito em risco. A defesa continua existindo e pode derrubar a medida.","Pergunta: na monit\xf3ria, o mandado inicial j\xe1 \xe9 condena\xe7\xe3o definitiva sem defesa? Resposta: n\xe3o. O r\xe9u \xe9 citado e pode embargar. Se embargar, o caso segue como processo comum e o juiz decide depois de ouvir os dois lados.","Pergunta: ouvir a parte \xe9 s\xf3 mandar uma intima\xe7\xe3o qualquer, mesmo sem prazo real para responder? Resposta: n\xe3o. A oitiva precisa ser pr\xe9via e efetiva, com conhecimento do pedido e oportunidade concreta de se manifestar e provar."],x.s)
C.d7T=new A.a4(C.e8,["Ningu\xe9m perde sem antes poder falar","Antes de decidir contra uma pessoa, o juiz precisa dar a ela a chance de se manifestar. S\xf3 em tr\xeas situa\xe7\xf5es bem espec\xedficas a decis\xe3o pode sair antes dessa oitiva: urg\xeancia, certas hip\xf3teses de tutela da evid\xeancia e a ordem inicial da a\xe7\xe3o monit\xf3ria.","Ser ouvida antes n\xe3o \xe9 favor, \xe9 a regra que protege quem pode sair prejudicado da decis\xe3o. A pessoa precisa conhecer o pedido e ter oportunidade real de responder, juntar documento e mostrar a sua vers\xe3o. As exce\xe7\xf5es existem porque, em alguns casos, esperar a resposta faria o direito perder o sentido, ou porque a lei criou um caminho r\xe1pido em que a defesa vem logo depois, como nos embargos da monit\xf3ria.",C.d1L,C.d2e,C.cg6,"metodo_leigo_cpc_lote_009_012_2026_12_20"],x.M)
C.cFd=w(["Medida pedida por outro pa\xeds: localizar pessoa, obter informa\xe7\xe3o ou praticar ato de coopera\xe7\xe3o no Brasil.","Sem decis\xe3o judicial estrangeira direta: o pedido n\xe3o nasce de senten\xe7a ou decis\xe3o de juiz de fora.","Sem ju\xedzo de deliba\xe7\xe3o: n\xe3o h\xe1 decis\xe3o estrangeira para o Brasil examinar e homologar antes.","Aux\xedlio direto \xe9 o caminho: a autoridade brasileira coopera diretamente na medida pedida.","Com decis\xe3o estrangeira a homologar, muda a via: senten\xe7a de fora que precisa valer aqui segue homologa\xe7\xe3o, n\xe3o aux\xedlio direto.","A pergunta que decide a via: a medida decorre diretamente de decis\xe3o jurisdicional estrangeira submetida a deliba\xe7\xe3o? Se n\xe3o, aux\xedlio direto."],x.s)
C.cTt=w(["Art. 28. Cabe aux\xedlio direto quando a medida n\xe3o decorrer diretamente de decis\xe3o de autoridade jurisdicional estrangeira a ser submetida a ju\xedzo de deliba\xe7\xe3o no Brasil."],x.s)
C.cHw=w(["aux\xedlio direto: coopera\xe7\xe3o prestada diretamente, sem homologar decis\xe3o estrangeira.","deliba\xe7\xe3o: exame da decis\xe3o estrangeira para ela produzir efeitos no Brasil.","autoridade jurisdicional estrangeira: o juiz ou tribunal do outro pa\xeds.","medida: o ato concreto pedido na coopera\xe7\xe3o, como localizar pessoa ou obter informa\xe7\xe3o."],x.s)
C.cEE=w(["Medida de coopera\xe7\xe3o.","Ajuda pedida ao Brasil.","Ato concreto a praticar aqui."],x.s)
C.d3P=new A.a4(C.bP,["O pedido",C.cEE,"O pedido \xe9 de ajuda, n\xe3o de senten\xe7a."],x.M)
C.cvO=w(["Sem decis\xe3o judicial estrangeira direta.","Sem senten\xe7a para homologar.","Sem ju\xedzo de deliba\xe7\xe3o."],x.s)
C.d3N=new A.a4(C.bP,["O que n\xe3o existe",C.cvO,"Falta a pe\xe7a que exigiria homologa\xe7\xe3o."],x.M)
C.ck2=w(["Aux\xedlio direto cabe.","Autoridade brasileira ajuda.","Coopera\xe7\xe3o anda sem deliba\xe7\xe3o."],x.s)
C.d4g=new A.a4(C.bP,["O caminho",C.ck2,"Direto porque n\xe3o h\xe1 decis\xe3o a examinar."],x.M)
C.cZ5=w([C.d3P,C.d3N,C.d4g],x.J)
C.cby=w(["aux\xedlio direto","sem decis\xe3o estrangeira","sem ju\xedzo de deliba\xe7\xe3o"],x.s)
C.c9k=w(["Um pa\xeds pede ajuda ao Brasil","A medida n\xe3o nasce de decis\xe3o judicial estrangeira","N\xe3o h\xe1 senten\xe7a para passar por deliba\xe7\xe3o","O Brasil coopera por aux\xedlio direto"],x.s)
C.c9V=w(["Situa\xe7\xe3o","Via"],x.s)
C.cqu=w(["Localizar testemunha no Brasil","Aux\xedlio direto"],x.s)
C.cpm=w(["Obter informa\xe7\xe3o sem senten\xe7a de fora","Aux\xedlio direto"],x.s)
C.cHr=w(["Fazer senten\xe7a estrangeira valer aqui","Homologa\xe7\xe3o, com deliba\xe7\xe3o"],x.s)
C.cwx=w([C.cqu,C.cpm,C.cHr],x.E)
C.d5G=new A.a4(C.c0,["Aux\xedlio direto ou homologa\xe7\xe3o",C.c9V,C.cwx],x.M)
C.d0X=new A.a4(C.fZ,["Entenda o art. 28: quando a ajuda \xe9 direta, sem deliba\xe7\xe3o","Sem decis\xe3o jurisdicional estrangeira para passar pelo ju\xedzo de deliba\xe7\xe3o no Brasil, a medida segue por aux\xedlio direto.",C.cFd,C.cTt,"LIVRO II \u203a DA FUN\xc7\xc3O JURISDICIONAL \u203a T\xcdTULO II \u203a CAP\xcdTULO II \u203a DA COOPERA\xc7\xc3O INTERNACIONAL \u203a SE\xc7\xc3O II \u203a DO AUX\xcdLIO DIRETO",C.cHw,C.cZ5,C.cby,C.c9k,C.d5G],x.M)
C.cpx=w(["testemunha mudou para o Brasil","endere\xe7o confirmado aqui","sem senten\xe7a para homologar"],x.s)
C.csN=w(["A investiga\xe7\xe3o estrangeira perde a testemunha","O pedido de ajuda chega ao Brasil","A autoridade brasileira localiza a pessoa","As informa\xe7\xf5es voltam pelo canal oficial"],x.s)
C.cgY=w(["Elemento","Consequ\xeancia"],x.s)
C.cCS=w(["Sem decis\xe3o judicial estrangeira","Nada para homologar"],x.s)
C.clc=w(["Sem ju\xedzo de deliba\xe7\xe3o","Via direta aberta"],x.s)
C.cpU=w(["Medida de localiza\xe7\xe3o","Aux\xedlio direto do art. 28"],x.s)
C.cUh=w([C.cCS,C.clc,C.cpU],x.E)
C.d5w=new A.a4(C.c0,["No caso da testemunha",C.cgY,C.cUh],x.M)
C.d2c=new A.a4(C.eP,["Uma autoridade estrangeira investigava um desvio e precisava localizar uma testemunha que tinha se mudado para o Brasil, al\xe9m de confirmar o endere\xe7o atual dela. N\xe3o havia senten\xe7a nem decis\xe3o de juiz estrangeiro para produzir efeitos aqui, s\xf3 um pedido de ajuda para encontrar a pessoa e obter informa\xe7\xf5es. O pedido seguiu por aux\xedlio direto: a autoridade brasileira localizou a testemunha, confirmou o endere\xe7o e transmitiu as informa\xe7\xf5es pelo canal da coopera\xe7\xe3o, sem ju\xedzo de deliba\xe7\xe3o, porque nenhuma decis\xe3o jurisdicional estrangeira precisava ser homologada.","Testemunha localizada por aux\xedlio direto",C.cpx,C.csN,C.d5w],x.M)
C.cCT=w(["Pergunta: aux\xedlio direto serve para fazer senten\xe7a estrangeira valer no Brasil? Resposta: n\xe3o. Senten\xe7a estrangeira que precisa produzir efeitos aqui segue homologa\xe7\xe3o, com deliba\xe7\xe3o.","Pergunta: o que \xe9 ju\xedzo de deliba\xe7\xe3o? Resposta: o exame da decis\xe3o estrangeira antes de ela produzir efeitos no Brasil.","Pergunta: localizar testemunha no Brasil sem decis\xe3o judicial estrangeira cabe em aux\xedlio direto? Resposta: sim. A medida n\xe3o decorre diretamente de decis\xe3o a ser submetida a deliba\xe7\xe3o.","Pergunta: basta o pedido vir de outro pa\xeds para ser aux\xedlio direto? Resposta: n\xe3o. O crit\xe9rio \xe9 a medida n\xe3o decorrer diretamente de decis\xe3o jurisdicional estrangeira a delibar.","Pergunta: aux\xedlio direto dispensa qualquer regra da coopera\xe7\xe3o? Resposta: n\xe3o. Ele \xe9 uma via da coopera\xe7\xe3o internacional e segue as regras dela."],x.s)
C.d7U=new A.a4(C.e8,["Aux\xedlio direto: ajuda sem decis\xe3o estrangeira para homologar","Cabe aux\xedlio direto quando a medida n\xe3o decorre diretamente de decis\xe3o de autoridade jurisdicional estrangeira a ser submetida a ju\xedzo de deliba\xe7\xe3o no Brasil.","Deliba\xe7\xe3o \xe9 o exame que o Brasil faz de uma decis\xe3o estrangeira antes de ela produzir efeitos aqui, como na homologa\xe7\xe3o. Se a medida pedida n\xe3o nasce diretamente de uma decis\xe3o judicial estrangeira desse tipo, o caminho \xe9 o aux\xedlio direto: a autoridade brasileira ajuda de forma direta, sem transformar o pedido em julgamento sobre uma senten\xe7a de fora. Localizar pessoa, obter informa\xe7\xe3o e praticar ato de coopera\xe7\xe3o sem decis\xe3o estrangeira a homologar s\xe3o o terreno t\xedpico do aux\xedlio direto.",C.d0X,C.d2c,C.cCT,"metodo_leigo_cpc_lote_025_028_2026_12_20"],x.M)
C.cnl=w(["Solu\xe7\xe3o integral: o juiz resolve o caso inteiro, o m\xe9rito, e n\xe3o s\xf3 um peda\xe7o da briga.","Prazo razo\xe1vel: o processo precisa andar em tempo justo, sem ficar parado anos numa gaveta.","Razo\xe1vel n\xe3o \xe9 instant\xe2neo: prova, audi\xeancia e defesa levam tempo, mas demora sem motivo n\xe3o \xe9 aceita.","Atividade satisfativa: depois da decis\xe3o, vem a etapa de cumprir, pagar, entregar, desocupar, fazer acontecer.","Ganhar e n\xe3o receber n\xe3o resolve: senten\xe7a sem cumprimento deixa o direito s\xf3 no papel.","As partes tamb\xe9m ajudam: quem atrasa de prop\xf3sito, esconde bem ou some prejudica o prazo de todos."],x.s)
C.cXS=w(["Art. 4\xba. As partes t\xeam o direito de obter em prazo razo\xe1vel a solu\xe7\xe3o integral do m\xe9rito, inclu\xedda a atividade satisfativa."],x.s)
C.cFc=w(["m\xe9rito: o cora\xe7\xe3o da briga, quem tem raz\xe3o no pedido principal.","prazo razo\xe1vel: tempo justo para o processo andar, sem pressa que atropela e sem demora que eterniza.","atividade satisfativa: a etapa que entrega o resultado, pagamento, entrega do bem, cumprimento da ordem.","solu\xe7\xe3o integral: resolver o caso por completo, n\xe3o deixar peda\xe7o pendurado."],x.s)
C.cHE=w(["solu\xe7\xe3o integral","prazo razo\xe1vel","atividade satisfativa"],x.s)
C.cWv=w(["O caso \xe9 resolvido por completo","Em prazo razo\xe1vel, sem eternidade","Vem a atividade satisfativa","O direito \xe9 entregue na vida real"],x.s)
C.cq5=w(["Etapa","O que entrega"],x.s)
C.cY6=w(["Senten\xe7a","Quem tem raz\xe3o no papel"],x.s)
C.cfG=w(["Cumprimento","Pagamento, entrega ou desocupa\xe7\xe3o"],x.s)
C.cUQ=w(["Prazo razo\xe1vel","Tempo justo em todas as etapas"],x.s)
C.cc3=w([C.cY6,C.cfG,C.cUQ],x.E)
C.d56=new A.a4(C.c0,["Ganhar de verdade",C.cq5,C.cc3],x.M)
C.chh=w(["O m\xe9rito inteiro resolvido.","Nada de peda\xe7o pendurado."],x.s)
C.d3s=new A.a4(C.bP,["Completa",C.chh,"Solu\xe7\xe3o integral, n\xe3o meia solu\xe7\xe3o."],x.M)
C.cbx=w(["Prazo razo\xe1vel para andar.","Demora sem motivo fere o direito."],x.s)
C.d3R=new A.a4(C.bP,["No tempo justo",C.cbx,"Nem atropelo, nem eternidade."],x.M)
C.cl0=w(["Atividade satisfativa entrega o resultado.","Papel sem cumprimento n\xe3o basta."],x.s)
C.d3U=new A.a4(C.bP,["De verdade",C.cl0,"Ganhar \xe9 receber."],x.M)
C.cz4=w([C.d3s,C.d3R,C.d3U],x.J)
C.d7l=new A.a4(C.He,["Entenda o art. 4: solu\xe7\xe3o completa, sem eternidade","Solu\xe7\xe3o integral do m\xe9rito em prazo razo\xe1vel, incluindo a atividade que satisfaz o direito de verdade.",C.cnl,C.cXS,y.d,C.cFc,C.cHE,C.cWv,C.d56,C.cz4],x.M)
C.ci4=w(["senten\xe7a n\xe3o basta","chaves na m\xe3o","prazo razo\xe1vel"],x.s)
C.c5B=w(["Dona Cleusa entra com a a\xe7\xe3o","O juiz ouve os dois e decide a favor dela","Vem a atividade satisfativa, desocupar a casa","Ela recebe as chaves e volta para casa"],x.s)
C.cfw=w(["Etapa","Resultado"],x.s)
C.crR=w(["Senten\xe7a","Direito reconhecido no papel"],x.s)
C.cwA=w(["Desocupa\xe7\xe3o","Casa vazia de verdade"],x.s)
C.cHl=w(["Chaves entregues","Solu\xe7\xe3o completa"],x.s)
C.cqF=w([C.crR,C.cwA,C.cHl],x.E)
C.d5g=new A.a4(C.c0,["No caso da dona Cleusa",C.cfw,C.cqF],x.M)
C.d6o=new A.a4(C.Hg,["Dona Cleusa recebe a casa de volta","Dona Cleusa alugou a casinha dela para um inquilino que parou de pagar e se recusou a sair. Ela entrou com a a\xe7\xe3o, o juiz ouviu os dois lados e decidiu a favor dela, mandando desocupar o im\xf3vel. Pelo art. 4, o direito de dona Cleusa n\xe3o termina nessa senten\xe7a: ela tem direito \xe0 solu\xe7\xe3o completa em prazo razo\xe1vel, incluindo a atividade satisfativa, que \xe9 a entrega real das chaves e da casa vazia. Se o inquilino enrolasse por anos depois da decis\xe3o, o processo estaria ferindo esse direito, porque ganhar no papel sem voltar para a pr\xf3pria casa n\xe3o resolve a vida de ningu\xe9m.",C.ci4,C.c5B,C.d5g],x.M)
C.cag=w(["Pergunta: prazo razo\xe1vel quer dizer decis\xe3o imediata? Resposta: n\xe3o. \xc9 tempo justo, com prova e defesa, sem demora sem motivo.","Pergunta: solu\xe7\xe3o integral \xe9 s\xf3 a senten\xe7a? Resposta: n\xe3o. Inclui a atividade satisfativa, o cumprimento de verdade.","Pergunta: ganhou a causa e nunca recebeu, est\xe1 tudo certo? Resposta: n\xe3o. O direito \xe9 \xe0 solu\xe7\xe3o completa, incluindo receber.","Pergunta: o art. 4 protege s\xf3 quem entra com a a\xe7\xe3o? Resposta: as partes t\xeam esse direito, autor e r\xe9u.","Pergunta: processo parado anos numa gaveta \xe9 normal e aceito? Resposta: n\xe3o. Fere o direito ao prazo razo\xe1vel."],x.s)
C.d7V=new A.a4(C.e8,["Ganhar no papel n\xe3o basta, tem que receber de verdade","Voc\xea tem direito a uma solu\xe7\xe3o completa do seu caso, em prazo razo\xe1vel. E solu\xe7\xe3o completa inclui a parte que faz a decis\xe3o acontecer de verdade, n\xe3o s\xf3 a senten\xe7a bonita no papel.","Processo que demora anos sem andar fere esse direito. E ganhar a causa sem nunca receber o dinheiro, a casa ou o bem tamb\xe9m n\xe3o resolve: a atividade satisfativa \xe9 a etapa que entrega o resultado na vida real.",C.d7l,C.d6o,C.cag,"metodo_leigo_piloto_cpc_art4_mason_2026_12_20"],x.M)
C.cyn=w(["Paridade \xe9 igualdade de chances: o que um lado pode fazer no processo, o outro tamb\xe9m pode, nas mesmas condi\xe7\xf5es.","Vale para direitos e faculdades: pedir prova, juntar documento, recorrer e ser ouvido s\xe3o oportunidades dos dois lados.","Vale para a defesa: cada parte conhece os argumentos e as provas do outro e tem prazo real para responder antes da decis\xe3o.","Vale para \xf4nus, deveres e san\xe7\xf5es: quem tem o dever de provar, cumprir prazo ou pagar multa \xe9 tratado pela mesma r\xe9gua, sem privil\xe9gio inventado.","Diferen\xe7a prevista em lei n\xe3o \xe9 privil\xe9gio: prazo em dobro para a Fazenda e invers\xe3o do \xf4nus da prova do consumidor existem para equilibrar for\xe7as desiguais.","O juiz zela pelo contradit\xf3rio efetivo: ele n\xe3o decide de surpresa, com base em fato ou documento que uma das partes n\xe3o teve chance de enfrentar."],x.s)
C.cfz=w(["Art. 7\xba. \xc9 assegurada \xe0s partes paridade de tratamento em rela\xe7\xe3o ao exerc\xedcio de direitos e faculdades processuais, aos meios de defesa, aos \xf4nus, aos deveres e \xe0 aplica\xe7\xe3o de san\xe7\xf5es processuais, competindo ao juiz zelar pelo efetivo contradit\xf3rio."],x.s)
C.cLk=w(["paridade de tratamento: igualdade de oportunidades entre autor e r\xe9u ao longo de todo o processo.","contradit\xf3rio efetivo: o direito real de saber o que o outro lado apresentou e responder antes de o juiz decidir, sem decis\xe3o de surpresa.","faculdades processuais: as possibilidades que a parte pode exercer se quiser, como recorrer, pedir prova ou desistir de um pedido.","\xf4nus processual: o encargo de fazer algo para n\xe3o sofrer a consequ\xeancia, como o \xf4nus de provar o que se alega.","san\xe7\xf5es processuais: puni\xe7\xf5es dentro do processo, como multa por m\xe1-f\xe9 ou por ato atentat\xf3rio \xe0 dignidade da Justi\xe7a."],x.s)
C.cq3=w(["Direitos, faculdades e meios de defesa para os dois lados.","\xd4nus, deveres e san\xe7\xf5es pela mesma r\xe9gua.","Sem privil\xe9gio criado pelo juiz."],x.s)
C.d4j=new A.a4(C.eQ,[C.cq3,"Paridade \xe9 a regra do jogo limpo.","Mesmas chances"],x.M)
C.cgS=w(["Prazo maior da Fazenda P\xfablica, previsto em lei.","Invers\xe3o do \xf4nus da prova em favor do consumidor.","Diferen\xe7a que equilibra for\xe7a desigual."],x.s)
C.d4l=new A.a4(C.eQ,[C.cgS,"Tratar desigual os desiguais tamb\xe9m \xe9 igualdade.","Diferen\xe7a da lei"],x.M)
C.cLP=w(["Nada de decis\xe3o de surpresa.","Documento novo, prazo para o outro lado responder.","Contradit\xf3rio de verdade, n\xe3o s\xf3 no papel."],x.s)
C.d4y=new A.a4(C.eQ,[C.cLP,"Quem n\xe3o p\xf4de responder n\xe3o foi ouvido.","Juiz zelando"],x.M)
C.cLV=w([C.d4j,C.d4l,C.d4y],x.J)
C.cku=w(["paridade de tratamento","contradit\xf3rio efetivo","sem decis\xe3o de surpresa"],x.s)
C.cA6=w(["Um lado apresenta prova ou argumento","O outro lado conhece o material","Prazo real para responder","S\xf3 ent\xe3o o juiz decide"],x.s)
C.c8j=w(["Direitos e defesa","Oportunidades iguais aos dois lados"],x.s)
C.con=w(["\xd4nus, deveres e san\xe7\xf5es","Mesma r\xe9gua, sem privil\xe9gio inventado"],x.s)
C.cc4=w(["Diferen\xe7a prevista em lei","Equilibra for\xe7as desiguais"],x.s)
C.cMu=w([C.c8j,C.con,C.cc4],x.E)
C.d5K=new A.a4(C.c0,["Mesmas chances",C.aat,C.cMu],x.M)
C.d0R=new A.a4(C.fZ,["Entenda o art. 7: paridade de tratamento e contradit\xf3rio de verdade","\xc9 assegurada \xe0s partes paridade de tratamento nos direitos, na defesa, nos \xf4nus, nos deveres e nas san\xe7\xf5es, cabendo ao juiz zelar pelo efetivo contradit\xf3rio.",C.cyn,C.cfz,y.d,C.cLk,C.cLV,C.cku,C.cA6,C.d5K],x.M)
C.chb=w(["planilha nova do banco","prazo para responder","encargo cobrado em dobro"],x.s)
C.cll=w(["O banco junta planilha nova de R$ 14.600","A ju\xedza manda entregar c\xf3pia a S\xf4nia","S\xf4nia aponta o encargo repetido e o banco responde","A d\xedvida cai para o valor correto"],x.s)
C.cQG=w(["Momento","Direito garantido"],x.s)
C.csu=w(["Planilha nova no processo","Conhecer o documento"],x.s)
C.cNX=w(["Prazo aberto pela ju\xedza","Responder antes da decis\xe3o"],x.s)
C.cYf=w(["Senten\xe7a","Valor corrigido com os dois ouvidos"],x.s)
C.ceU=w([C.csu,C.cNX,C.cYf],x.E)
C.d5C=new A.a4(C.c0,["Na causa da S\xf4nia",C.cQG,C.ceU],x.M)
C.d1S=new A.a4(C.eP,["S\xf4nia foi processada pelo banco por uma d\xedvida de cart\xe3o de cr\xe9dito de R$ 14.600 e se defendeu dizendo que parte do valor era juros cobrados acima do contrato. Depois da defesa dela, o banco juntou uma planilha nova, com uma coluna de encargos que nunca tinha aparecido no processo, e pediu a condena\xe7\xe3o imediata de S\xf4nia. A ju\xedza n\xe3o decidiu na hora. Ela mandou entregar c\xf3pia da planilha a S\xf4nia e abriu prazo para ela se manifestar, do mesmo jeito que o banco teve prazo para responder \xe0 defesa dela. S\xf4nia apontou que a coluna nova repetia encargos j\xe1 cobrados em outra coluna, o banco foi ouvido de novo e s\xf3 ent\xe3o a ju\xedza decidiu, reduzindo a d\xedvida ao valor correto. Os dois lados tiveram as mesmas chances de apresentar prova, responder e ser ouvidos, e ningu\xe9m foi condenado com base em documento que n\xe3o p\xf4de enfrentar.","S\xf4nia responde \xe0 planilha nova do banco",C.chb,C.cll,C.d5C],x.M)
C.ccx=w(["Pergunta: paridade de tratamento obriga prazos e regras id\xeanticos para todo mundo, sempre? Resposta: n\xe3o. Diferen\xe7as previstas em lei para equilibrar for\xe7as desiguais, como o prazo da Fazenda P\xfablica, convivem com a paridade.","Pergunta: o juiz pode decidir com base em documento que s\xf3 um lado viu? Resposta: n\xe3o. Zelar pelo efetivo contradit\xf3rio impede a decis\xe3o de surpresa, sem chance de resposta da outra parte.","Pergunta: paridade vale s\xf3 para a defesa? Resposta: n\xe3o. Vale para direitos e faculdades, meios de defesa, \xf4nus, deveres e aplica\xe7\xe3o de san\xe7\xf5es processuais.","Pergunta: dar prazo para a parte responder a uma prova nova \xe9 favor do juiz? Resposta: n\xe3o. \xc9 dever dele, pois a paridade e o contradit\xf3rio efetivo s\xe3o assegurados \xe0s partes pelo art. 7.","Pergunta: a invers\xe3o do \xf4nus da prova em favor do consumidor quebra a paridade? Resposta: n\xe3o. Ela equilibra a desigualdade de for\xe7as entre consumidor e empresa, servindo \xe0 igualdade real entre os lados."],x.s)
C.d7W=new A.a4(C.e8,["Os dois lados jogam com as mesmas chances","Autor e r\xe9u t\xeam paridade de tratamento: as mesmas oportunidades para exercer direitos, se defender, cumprir \xf4nus e deveres e sofrer san\xe7\xf5es. E \xe9 o juiz quem zela para que o contradit\xf3rio seja de verdade, com cada lado sabendo o que o outro disse e podendo responder antes da decis\xe3o.","Paridade n\xe3o significa tratar todo mundo de forma id\xeantica em qualquer situa\xe7\xe3o. Quando a lei prev\xea uma diferen\xe7a para equilibrar for\xe7as desiguais, como prazo maior para a Fazenda P\xfablica ou a invers\xe3o do \xf4nus da prova em favor do consumidor, isso tamb\xe9m serve \xe0 igualdade real. O que a regra pro\xedbe \xe9 o juiz dar chance a um lado e negar ao outro sem motivo legal, ou decidir com base em documento e argumento que a parte contr\xe1ria nunca viu e n\xe3o p\xf4de responder.",C.d0R,C.d1S,C.ccx,"metodo_leigo_cpc_lote_005_008_2026_12_20"],x.M)
C.c5D=w(["Amea\xe7a j\xe1 conta: se algu\xe9m est\xe1 prestes a invadir seu terreno ou cortar seu servi\xe7o sem direito, voc\xea n\xe3o precisa esperar o estrago.","Les\xe3o tamb\xe9m: se o preju\xedzo j\xe1 aconteceu, a porta do Judici\xe1rio continua aberta para reparar.","Arbitragem \xe9 permitida: se as partes combinaram em contrato, um \xe1rbitro escolhido pode decidir no lugar do juiz.","Acordo \xe9 caminho oficial: o Estado promove a solu\xe7\xe3o consensual dos conflitos sempre que poss\xedvel.","Concilia\xe7\xe3o e media\xe7\xe3o estimuladas: ju\xedzes, advogados, defensores p\xfablicos e Minist\xe9rio P\xfablico devem incentivar, inclusive com o processo j\xe1 aberto.","Acordo feito vale: o que fica combinado na concilia\xe7\xe3o ou media\xe7\xe3o \xe9 levado a s\xe9rio e pode ser cobrado."],x.s)
C.cm7=w(["Art. 3\xba. N\xe3o se excluir\xe1 da aprecia\xe7\xe3o jurisdicional amea\xe7a ou les\xe3o a direito.","\xa7 1\xba. \xc9 permitida a arbitragem, na forma da lei.","\xa7 2\xba. O Estado promover\xe1, sempre que poss\xedvel, a solu\xe7\xe3o consensual dos conflitos.","\xa7 3\xba. A concilia\xe7\xe3o, a media\xe7\xe3o e outros m\xe9todos de solu\xe7\xe3o consensual de conflitos dever\xe3o ser estimulados por ju\xedzes, advogados, defensores p\xfablicos e membros do Minist\xe9rio P\xfablico, inclusive no curso do processo judicial."],x.s)
C.cYv=w(["aprecia\xe7\xe3o jurisdicional: o juiz olhar o caso e decidir, ningu\xe9m pode fechar essa porta.","amea\xe7a a direito: o preju\xedzo ainda n\xe3o aconteceu, mas est\xe1 a caminho.","arbitragem: as partes combinam que um \xe1rbitro, fora do Judici\xe1rio, vai decidir a disputa.","concilia\xe7\xe3o e media\xe7\xe3o: conversa guiada por um terceiro neutro para os lados chegarem a um acordo."],x.s)
C.cqs=w(["amea\xe7a j\xe1 basta","porta aberta","acordo estimulado"],x.s)
C.cIi=w(["Amea\xe7a ou les\xe3o a direito aparece","A pessoa pode procurar o Judici\xe1rio","Concilia\xe7\xe3o e media\xe7\xe3o s\xe3o estimuladas","Acordo ou decis\xe3o resolve o conflito"],x.s)
C.cqy=w(["Caminho","Como funciona"],x.s)
C.cPH=w(["Judici\xe1rio","O juiz aprecia amea\xe7a ou les\xe3o"],x.s)
C.cQ8=w(["Media\xe7\xe3o e concilia\xe7\xe3o","Conversa guiada at\xe9 o acordo"],x.s)
C.c5y=w(["Arbitragem","\xc1rbitro escolhido pelas partes decide"],x.s)
C.cc5=w([C.cPH,C.cQ8,C.c5y],x.E)
C.d5M=new A.a4(C.c0,["Caminhos de solu\xe7\xe3o",C.cqy,C.cc5],x.M)
C.cvX=w(["Amea\xe7a ou les\xe3o, os dois podem ir ao juiz.","N\xe3o precisa esperar o preju\xedzo."],x.s)
C.d3W=new A.a4(C.bP,["Porta aberta",C.cvX,"Ningu\xe9m fica sem onde reclamar."],x.M)
C.cOx=w(["Concilia\xe7\xe3o e media\xe7\xe3o estimuladas pela lei.","Acordo pode nascer dentro do processo."],x.s)
C.d3O=new A.a4(C.bP,["Sem briga",C.cOx,"Conversar tamb\xe9m \xe9 Justi\xe7a."],x.M)
C.cu6=w(["Vale quando as partes combinaram.","O \xe1rbitro decide na forma da lei."],x.s)
C.d3n=new A.a4(C.bP,["Arbitragem",C.cu6,"Escolha das partes, n\xe3o imposi\xe7\xe3o."],x.M)
C.cWP=w([C.d3W,C.d3O,C.d3n],x.J)
C.d7m=new A.a4(C.He,["Entenda o art. 3: ningu\xe9m fica sem porta para reclamar","Amea\xe7a ou les\xe3o a direito pode ir ao Judici\xe1rio, e os caminhos de acordo s\xe3o estimulados pela pr\xf3pria lei.",C.c5D,C.cm7,y.d,C.cYv,C.cqs,C.cIi,C.d5M,C.cWP],x.M)
C.cpT=w(["amea\xe7a j\xe1 abre a porta","media\xe7\xe3o","acordo cobr\xe1vel"],x.s)
C.caD=w(["O muro avan\xe7a meio metro no quintal de Rafael","A amea\xe7a j\xe1 permite reclamar, sem esperar o muro pronto","Na media\xe7\xe3o, a medida do terreno \xe9 conferida","Carlos recua o muro no prazo do acordo"],x.s)
C.cVt=w(["Momento","O que vale"],x.s)
C.cWq=w(["Muro come\xe7ando","Amea\xe7a j\xe1 conta"],x.s)
C.cLB=w(["Media\xe7\xe3o","Conversa guiada resolve"],x.s)
C.cVU=w(["Acordo assinado","Pode ser cobrado se descumprir"],x.s)
C.cae=w([C.cWq,C.cLB,C.cVU],x.E)
C.d5Q=new A.a4(C.c0,["No caso do muro",C.cVt,C.cae],x.M)
C.d6n=new A.a4(C.Hg,["Rafael e o vizinho resolvem o muro conversando","Rafael percebeu que o vizinho Carlos come\xe7ou a construir um muro avan\xe7ando meio metro para dentro do quintal dele. Rafael n\xe3o precisava esperar o muro ficar pronto para reclamar, porque a amea\xe7a ao direito dele j\xe1 abre a porta da Justi\xe7a. Antes da briga crescer, os dois foram chamados para uma media\xe7\xe3o: com a ajuda da mediadora, conferiram a medida do terreno, Carlos reconheceu o avan\xe7o e combinou recuar o muro para a divisa certa, com prazo escrito no acordo. O conflito se resolveu conversando, do jeito que o art. 3 estimula, e se Carlos n\xe3o cumprisse o combinado, Rafael poderia cobrar o acordo na Justi\xe7a.",C.cpT,C.caD,C.d5Q],x.M)
C.c9K=w(["Pergunta: s\xf3 pode ir \xe0 Justi\xe7a depois que o preju\xedzo acontecer? Resposta: n\xe3o. Amea\xe7a a direito tamb\xe9m pode ser levada ao Judici\xe1rio.","Pergunta: alguma lei pode fechar a porta do Judici\xe1rio para um tipo de reclama\xe7\xe3o? Resposta: n\xe3o. Amea\xe7a ou les\xe3o a direito n\xe3o se exclui da aprecia\xe7\xe3o jurisdicional.","Pergunta: arbitragem \xe9 o juiz obrigando as partes? Resposta: n\xe3o. \xc9 permitida na forma da lei e nasce da escolha das partes.","Pergunta: depois que o processo abre, n\xe3o pode mais fazer acordo? Resposta: pode. Concilia\xe7\xe3o e media\xe7\xe3o devem ser estimuladas inclusive no curso do processo.","Pergunta: acordo em media\xe7\xe3o \xe9 s\xf3 conversa, sem valor? Resposta: tem valor e pode ser cobrado se n\xe3o for cumprido."],x.s)
C.d7X=new A.a4(C.e8,["Direito amea\xe7ado ou machucado tem porta aberta na Justi\xe7a","Se um direito seu est\xe1 sendo amea\xe7ado ou j\xe1 foi prejudicado, voc\xea pode pedir ajuda ao Poder Judici\xe1rio. E nem sempre precisa de briga: acordo, concilia\xe7\xe3o, media\xe7\xe3o e arbitragem tamb\xe9m resolvem.","N\xe3o \xe9 preciso esperar o preju\xedzo acontecer para procurar a Justi\xe7a, a amea\xe7a j\xe1 basta. Ao mesmo tempo, a lei incentiva resolver conversando: o Estado promove a solu\xe7\xe3o consensual e ju\xedzes, advogados, defensores e Minist\xe9rio P\xfablico devem estimular concilia\xe7\xe3o e media\xe7\xe3o, inclusive dentro do processo.",C.d7m,C.d6n,C.c9K,"metodo_leigo_piloto_cpc_art3_mason_2026_12_20"],x.M)
C.cpP=w(["Interesse pode ser s\xf3 declarar: o autor n\xe3o precisa pedir dinheiro nem obriga\xe7\xe3o junto.","Rela\xe7\xe3o jur\xeddica: o juiz declara se ela existe, se n\xe3o existe ou qual \xe9 o modo de ser dela.","Documento: o juiz declara se ele \xe9 aut\xeantico ou falso, como assinatura contestada.","Incerteza que trava: sem saber se deve, se \xe9 dono ou se assinou, a pessoa n\xe3o consegue seguir a vida.","A declara\xe7\xe3o resolve: com a senten\xe7a, a situa\xe7\xe3o fica certa entre as partes e a incerteza acaba.","N\xe3o \xe9 opini\xe3o do juiz: \xe9 senten\xe7a declarat\xf3ria, com for\xe7a de coisa julgada sobre aquele ponto."],x.s)
C.cUy=w(["Art. 19. O interesse do autor pode limitar-se \xe0 declara\xe7\xe3o:","I - da exist\xeancia, da inexist\xeancia ou do modo de ser de uma rela\xe7\xe3o jur\xeddica;","II - da autenticidade ou da falsidade de documento."],x.s)
C.cz3=w(["rela\xe7\xe3o jur\xeddica: o v\xednculo de direitos e deveres entre pessoas, como contrato, d\xedvida ou sociedade.","modo de ser: como a rela\xe7\xe3o \xe9 de verdade, seus contornos, limites e conte\xfado.","autenticidade: o documento ser verdadeiro, de quem parece ter assinado.","falsidade: o documento n\xe3o ser verdadeiro, como assinatura forjada."],x.s)
C.cKT=w(["Exist\xeancia da rela\xe7\xe3o.","Inexist\xeancia da rela\xe7\xe3o.","Modo de ser da rela\xe7\xe3o."],x.s)
C.d45=new A.a4(C.bP,["Rela\xe7\xe3o jur\xeddica",C.cKT,"O juiz diz como as coisas s\xe3o."],x.M)
C.cJD=w(["Autenticidade do documento.","Falsidade do documento.","Assinatura contestada resolvida."],x.s)
C.d3Y=new A.a4(C.bP,["Documento",C.cJD,"Verdadeiro ou falso, declarado."],x.M)
C.c63=w(["Incerteza que travava acaba.","Senten\xe7a com for\xe7a entre as partes.","Vida destravada com seguran\xe7a."],x.s)
C.d4e=new A.a4(C.bP,["Efeito",C.c63,"Declarar j\xe1 resolve."],x.M)
C.cNd=w([C.d45,C.d3Y,C.d4e],x.J)
C.cvK=w(["s\xf3 a declara\xe7\xe3o basta","rela\xe7\xe3o ou documento","incerteza resolvida"],x.s)
C.cFQ=w(["A incerteza trava a vida da pessoa","Ela pede s\xf3 a declara\xe7\xe3o ao juiz","O juiz examina rela\xe7\xe3o ou documento","A senten\xe7a declara como as coisas s\xe3o"],x.s)
C.cqK=w(["Objeto","Declara\xe7\xe3o poss\xedvel"],x.s)
C.cOH=w(["Rela\xe7\xe3o jur\xeddica","Existe, n\xe3o existe ou modo de ser"],x.s)
C.cLp=w(["Documento","Aut\xeantico ou falso"],x.s)
C.cxk=w(["Pedido","S\xf3 a declara\xe7\xe3o, sem dinheiro junto"],x.s)
C.ceI=w([C.cOH,C.cLp,C.cxk],x.E)
C.d5i=new A.a4(C.c0,["O que pode ser declarado",C.cqK,C.ceI],x.M)
C.d18=new A.a4(C.fZ,["Entenda o art. 19: pedir s\xf3 a declara\xe7\xe3o","O interesse do autor pode limitar-se \xe0 declara\xe7\xe3o da exist\xeancia, da inexist\xeancia ou do modo de ser de uma rela\xe7\xe3o jur\xeddica, ou da autenticidade ou da falsidade de documento.",C.cpP,C.cUy,y.p,C.cz3,C.cNd,C.cvK,C.cFQ,C.d5i],x.M)
C.cfB=w(["cobran\xe7a de R$ 18.000","assinatura que n\xe3o \xe9 dela","per\xedcia confirma a falsidade"],x.s)
C.cEN=w(["A financeira cobra um empr\xe9stimo que Camila n\xe3o fez","A assinatura do contrato n\xe3o \xe9 dela","Camila pede s\xf3 a declara\xe7\xe3o de falsidade","A senten\xe7a declara o documento falso e a cobran\xe7a cai"],x.s)
C.cn_=w(["Pedido","Resultado"],x.s)
C.cr1=w(["Falsidade do documento","Declarada ap\xf3s a per\xedcia"],x.s)
C.cai=w(["Inexist\xeancia do empr\xe9stimo","Declarada na senten\xe7a"],x.s)
C.clR=w(["Dinheiro no processo","N\xe3o pediu, a declara\xe7\xe3o bastou"],x.s)
C.cwI=w([C.cr1,C.cai,C.clR],x.E)
C.d5c=new A.a4(C.c0,["No caso da Camila",C.cn_,C.cwI],x.M)
C.d1X=new A.a4(C.eP,["Camila recebeu uma cobran\xe7a de uma financeira dizendo que ela tinha assinado um empr\xe9stimo de R$ 18.000, mas Camila nunca assinou contrato nenhum com aquela empresa e a assinatura do documento apresentado n\xe3o era dela. Antes que a cobran\xe7a virasse negativa\xe7\xe3o, Camila entrou com a\xe7\xe3o pedindo s\xf3 a declara\xe7\xe3o de falsidade do documento e de inexist\xeancia da rela\xe7\xe3o de empr\xe9stimo entre ela e a financeira. O juiz mandou fazer per\xedcia grafot\xe9cnica, o perito confirmou que a assinatura era forjada e a senten\xe7a declarou o documento falso e inexistente o contrato. Camila n\xe3o pediu dinheiro nenhum naquele processo: a declara\xe7\xe3o bastou para a financeira retirar a cobran\xe7a e para ela limpar o nome com seguran\xe7a, exatamente o interesse que o art. 19 reconhece.","Camila pede a declara\xe7\xe3o da assinatura falsa",C.cfB,C.cEN,C.d5c],x.M)
C.cvg=w(["Pergunta: a\xe7\xe3o declarat\xf3ria precisa pedir dinheiro junto? Resposta: n\xe3o. O interesse pode limitar-se \xe0 declara\xe7\xe3o, como diz o art. 19.","Pergunta: o juiz pode declarar que uma rela\xe7\xe3o jur\xeddica n\xe3o existe? Resposta: sim. Exist\xeancia, inexist\xeancia e modo de ser s\xe3o declarados pelo inciso I.","Pergunta: documento com assinatura falsa pode ser objeto de declara\xe7\xe3o? Resposta: sim. Autenticidade ou falsidade de documento \xe9 o inciso II.","Pergunta: senten\xe7a declarat\xf3ria \xe9 s\xf3 uma opini\xe3o sem for\xe7a? Resposta: n\xe3o. Ela faz coisa julgada entre as partes sobre o ponto declarado.","Pergunta: modo de ser da rela\xe7\xe3o tamb\xe9m pode ser declarado? Resposta: sim. N\xe3o \xe9 s\xf3 existe ou n\xe3o existe, o juiz declara como a rela\xe7\xe3o \xe9."],x.s)
C.d7Y=new A.a4(C.e8,["\xc0s vezes, s\xf3 a declara\xe7\xe3o j\xe1 resolve","O interesse do autor pode limitar-se \xe0 declara\xe7\xe3o da exist\xeancia, da inexist\xeancia ou do modo de ser de uma rela\xe7\xe3o jur\xeddica, ou da autenticidade ou da falsidade de um documento.","Nem todo processo pede dinheiro ou obriga\xe7\xe3o de fazer. \xc0s vezes a pessoa s\xf3 precisa que o juiz declare como as coisas s\xe3o: que um contrato existe ou n\xe3o existe, que uma rela\xe7\xe3o terminou, qual \xe9 o modo de ser dela, ou que a assinatura de um documento \xe9 aut\xeantica ou falsa. Essa declara\xe7\xe3o tira a incerteza que trava a vida da pessoa, permite negociar, vender, contratar e se defender com seguran\xe7a. O pedido \xe9 s\xf3 declarat\xf3rio, mas a senten\xe7a tem for\xe7a: depois dela, ningu\xe9m rediscute aquela exist\xeancia, inexist\xeancia ou autenticidade entre as partes.",C.d18,C.d1X,C.cvg,"metodo_leigo_cpc_lote_017_020_2026_12_20"],x.M)
C.cum=w(["Tribunal estrangeiro primeiro: a a\xe7\xe3o proposta l\xe1 fora n\xe3o induz litispend\xeancia no Brasil.","Mesma causa aqui: a autoridade brasileira pode conhecer da mesma causa, mesmo com processo l\xe1 fora.","Causas conexas tamb\xe9m: as causas ligadas \xe0 principal podem ser conhecidas pelo juiz brasileiro.","Ressalva dos tratados: tratados internacionais e acordos bilaterais em vigor no Brasil podem dizer o contr\xe1rio.","Homologa\xe7\xe3o continua poss\xedvel: causa pendente no Brasil n\xe3o impede homologar senten\xe7a estrangeira exigida para efeitos aqui.","Senten\xe7a estrangeira com efeitos no Brasil: quando a homologa\xe7\xe3o \xe9 exigida, ela segue o caminho pr\xf3prio dela."],x.s)
C.cj2=w(["Art. 24. A a\xe7\xe3o proposta perante tribunal estrangeiro n\xe3o induz litispend\xeancia e n\xe3o obsta a que a autoridade judici\xe1ria brasileira conhe\xe7a da mesma causa e das que lhe s\xe3o conexas, ressalvadas as disposi\xe7\xf5es em contr\xe1rio de tratados internacionais e acordos bilaterais em vigor no Brasil.","Par\xe1grafo \xfanico. A pend\xeancia de causa perante a jurisdi\xe7\xe3o brasileira n\xe3o impede a homologa\xe7\xe3o de senten\xe7a judicial estrangeira quando exigida para produzir efeitos no Brasil."],x.s)
C.cWU=w(["litispend\xeancia: a mesma causa j\xe1 pendente em outro ju\xedzo, que em regra trava a a\xe7\xe3o repetida.","causas conexas: causas ligadas entre si pelo pedido ou pela causa de pedir.","homologa\xe7\xe3o: o reconhecimento no Brasil de uma senten\xe7a estrangeira para ela produzir efeitos aqui.","tratado internacional: acordo entre pa\xedses, que pode trazer regra diferente para o caso."],x.s)
C.cOz=w(["N\xe3o induz litispend\xeancia.","N\xe3o obsta o juiz brasileiro.","Mesma causa pode andar aqui."],x.s)
C.d44=new A.a4(C.bP,["Processo l\xe1 fora",C.cOz,"L\xe1 fora n\xe3o trava aqui."],x.M)
C.cMZ=w(["Tratados internacionais.","Acordos bilaterais em vigor.","Disposi\xe7\xe3o em contr\xe1rio vale."],x.s)
C.d3L=new A.a4(C.bP,["Ressalva",C.cMZ,"O tratado pode mudar a regra."],x.M)
C.csa=w(["Causa pendente no Brasil.","N\xe3o impede homologar senten\xe7a de fora.","Quando exigida para efeitos aqui."],x.s)
C.d3y=new A.a4(C.bP,["Homologa\xe7\xe3o",C.csa,"Os dois caminhos coexistem."],x.M)
C.crp=w([C.d44,C.d3L,C.d3y],x.J)
C.coS=w(["n\xe3o induz litispend\xeancia","n\xe3o obsta o juiz brasileiro","ressalva dos tratados"],x.s)
C.cYT=w(["Uma a\xe7\xe3o \xe9 proposta em tribunal estrangeiro","A mesma causa \xe9 proposta no Brasil","Sem tratado em contr\xe1rio, o juiz daqui conhece","Os dois processos seguem seus caminhos"],x.s)
C.cYu=w(["Situa\xe7\xe3o","Efeito"],x.s)
C.cWt=w(["A\xe7\xe3o no tribunal estrangeiro","N\xe3o induz litispend\xeancia aqui"],x.s)
C.cGi=w(["Mesma causa no Brasil","Juiz brasileiro pode conhecer"],x.s)
C.cJr=w(["Tratado em contr\xe1rio","A ressalva pode travar"],x.s)
C.ccO=w([C.cWt,C.cGi,C.cJr],x.E)
C.d5q=new A.a4(C.c0,["Processo fora e processo aqui",C.cYu,C.ccO],x.M)
C.d17=new A.a4(C.fZ,["Entenda o art. 24: dois processos podem andar, um l\xe1 e um aqui","A\xe7\xe3o em tribunal estrangeiro n\xe3o induz litispend\xeancia nem obsta o juiz brasileiro, salvo tratado ou acordo em contr\xe1rio.",C.cum,C.cj2,y.o,C.cWU,C.crp,C.coS,C.cYT,C.d5q],x.M)
C.c6L=w(["pe\xe7as defeituosas na f\xe1brica","a\xe7\xe3o primeiro l\xe1 fora","litispend\xeancia afastada"],x.s)
C.ceS=w(["O fornecedor entrega pe\xe7as defeituosas","Ele processa Ricardo no pa\xeds dele","Ricardo entra com a a\xe7\xe3o no Brasil","O juiz brasileiro conhece da causa"],x.s)
C.cbP=w(["Alega\xe7\xe3o","Resposta do art. 24"],x.s)
C.co4=w(["J\xe1 tem processo l\xe1 fora","N\xe3o induz litispend\xeancia aqui"],x.s)
C.cjh=w(["Mesma causa n\xe3o pode andar","N\xe3o obsta o juiz brasileiro"],x.s)
C.c8g=w(["Sem tratado em contr\xe1rio","Processo daqui segue"],x.s)
C.cY2=w([C.co4,C.cjh,C.c8g],x.E)
C.d5y=new A.a4(C.c0,["No caso do Ricardo",C.cbP,C.cY2],x.M)
C.d1T=new A.a4(C.eP,["Ricardo importa pe\xe7as para a f\xe1brica dele em Campinas e assinou contrato com um fornecedor estrangeiro, que entregou pe\xe7as defeituosas e ainda cobrou o pre\xe7o cheio. O fornecedor entrou primeiro com a\xe7\xe3o no tribunal do pa\xeds dele cobrando a fatura. Ricardo, que teve a linha de produ\xe7\xe3o parada por causa das pe\xe7as, entrou com a\xe7\xe3o no Brasil pedindo indeniza\xe7\xe3o e a declara\xe7\xe3o de que n\xe3o devia o valor cobrado. O fornecedor alegou litispend\xeancia, dizendo que a causa j\xe1 estava l\xe1 fora. O juiz brasileiro afastou a alega\xe7\xe3o: a\xe7\xe3o perante tribunal estrangeiro n\xe3o induz litispend\xeancia nem obsta o conhecimento da mesma causa e das conexas aqui, sem tratado em contr\xe1rio entre os pa\xedses, e o processo de Ricardo seguiu no Brasil.","Ricardo processa aqui mesmo com a\xe7\xe3o l\xe1 fora",C.c6L,C.ceS,C.d5y],x.M)
C.cu4=w(["Pergunta: a\xe7\xe3o em tribunal estrangeiro induz litispend\xeancia no Brasil? Resposta: n\xe3o. O art. 24 diz expressamente que n\xe3o induz.","Pergunta: processo l\xe1 fora impede o juiz brasileiro de conhecer da mesma causa? Resposta: n\xe3o obsta, nem da mesma causa nem das conexas.","Pergunta: tratado internacional pode mudar essa regra? Resposta: sim. Ficam ressalvadas as disposi\xe7\xf5es em contr\xe1rio de tratados e acordos bilaterais em vigor.","Pergunta: causa pendente no Brasil impede homologar senten\xe7a estrangeira? Resposta: n\xe3o impede, quando a homologa\xe7\xe3o \xe9 exigida para produzir efeitos no Brasil.","Pergunta: litispend\xeancia entre dois processos brasileiros segue a mesma regra do art. 24? Resposta: n\xe3o. O artigo trata de tribunal estrangeiro, dentro do Brasil a litispend\xeancia tem regra pr\xf3pria."],x.s)
C.d7Z=new A.a4(C.e8,["Processo l\xe1 fora n\xe3o trava o processo no Brasil","A a\xe7\xe3o proposta perante tribunal estrangeiro n\xe3o induz litispend\xeancia e n\xe3o obsta a que a autoridade judici\xe1ria brasileira conhe\xe7a da mesma causa e das conexas, ressalvados tratados internacionais e acordos bilaterais em vigor no Brasil.","Litispend\xeancia \xe9 a mesma causa j\xe1 pendente em outro ju\xedzo, que normalmente trava a segunda a\xe7\xe3o. Com tribunal estrangeiro, a regra muda: o processo l\xe1 fora n\xe3o induz litispend\xeancia aqui e n\xe3o impede o juiz brasileiro de conhecer da mesma causa e das que lhe s\xe3o conexas. A ressalva s\xe3o os tratados internacionais e acordos bilaterais em vigor no Brasil que digam o contr\xe1rio. E a pend\xeancia de causa no Brasil n\xe3o impede a homologa\xe7\xe3o de senten\xe7a estrangeira quando ela for exigida para produzir efeitos aqui.",C.d17,C.d1T,C.cu4,"metodo_leigo_cpc_lote_021_024_2026_12_20"],x.M)
C.cJZ=w(["Fins sociais e bem comum: a decis\xe3o olha al\xe9m da briga dos dois lados e considera o efeito dela na sociedade, sem premiar abuso nem criar injusti\xe7a coletiva.","Dignidade da pessoa humana: nenhuma decis\xe3o pode esmagar a pessoa, tirando o m\xednimo para viver com dignidade, como moradia, alimenta\xe7\xe3o e sal\xe1rio de subsist\xeancia.","Proporcionalidade: a medida do juiz precisa caber no tamanho do problema, nem fraca a ponto de n\xe3o resolver, nem pesada a ponto de punir al\xe9m do necess\xe1rio.","Razoabilidade: bom senso no caso concreto, evitando decis\xe3o absurda que a letra fria produziria sem olhar as circunst\xe2ncias reais.","Legalidade: o juiz continua preso \xe0 lei. Fins sociais e dignidade orientam a aplica\xe7\xe3o da lei, n\xe3o substituem a lei pela vontade do juiz.","Publicidade e efici\xeancia: decis\xe3o \xe0s claras, fundamentada e acess\xedvel \xe0s partes, com o processo andando sem desperd\xedcio de tempo, dinheiro e atos in\xfateis."],x.s)
C.cf4=w(["Art. 8\xba. Ao aplicar o ordenamento jur\xeddico, o juiz atender\xe1 aos fins sociais e \xe0s exig\xeancias do bem comum, resguardando e promovendo a dignidade da pessoa humana e observando a proporcionalidade, a razoabilidade, a legalidade, a publicidade e a efici\xeancia."],x.s)
C.cJ8=w(["ordenamento jur\xeddico: o conjunto das leis e normas do pa\xeds, que o juiz aplica ao caso concreto.","fins sociais e bem comum: o efeito da decis\xe3o na sociedade e no interesse de todos, al\xe9m do interesse dos dois lados da briga.","dignidade da pessoa humana: o valor que impede a pessoa de ser tratada como coisa e protege o m\xednimo para uma vida digna.","proporcionalidade: equil\xedbrio entre a medida adotada e o problema, sem excesso e sem falta.","razoabilidade: bom senso aplicado ao caso concreto, fugindo da decis\xe3o absurda.","legalidade, publicidade e efici\xeancia: decidir conforme a lei, \xe0s claras e sem desperd\xedcio de tempo e de recursos."],x.s)
C.cgT=w(["Fins sociais da lei aplicada.","Exig\xeancias do bem comum.","Efeito da decis\xe3o al\xe9m dos dois lados."],x.s)
C.d4F=new A.a4(C.eQ,[C.cgT,"A briga \xe9 de dois, o efeito \xe9 de todos.","Olhar amplo"],x.M)
C.cEQ=w(["Dignidade resguardada e promovida.","M\xednimo para viver protegido.","Medida proporcional e razo\xe1vel."],x.s)
C.d4z=new A.a4(C.eQ,[C.cEQ,"Ningu\xe9m vira n\xfamero no processo.","Pessoa no centro"],x.M)
C.cr8=w(["Legalidade: preso \xe0 lei, sem inventar regra.","Publicidade: decis\xe3o \xe0s claras e fundamentada.","Efici\xeancia: sem desperd\xedcio de tempo e atos."],x.s)
C.d4E=new A.a4(C.eQ,[C.cr8,"Justi\xe7a humana, mas dentro da lei.","Jeito de decidir"],x.M)
C.cA8=w([C.d4F,C.d4z,C.d4E],x.J)
C.czN=w(["fins sociais e bem comum","dignidade da pessoa","medida proporcional"],x.s)
C.cKW=w(["O juiz aplica a lei ao caso concreto","Olha o efeito na vida da pessoa","Escolhe medida proporcional e razo\xe1vel","Decide \xe0s claras, sem desperd\xedcio"],x.s)
C.cbl=w(["Cuidado","O que manda"],x.s)
C.cmS=w(["Dignidade","Proteger o m\xednimo para viver"],x.s)
C.cL8=w(["Proporcionalidade","Medida do tamanho do problema"],x.s)
C.crV=w(["Legalidade","Decidir dentro da lei, sem inventar"],x.s)
C.cHX=w([C.cmS,C.cL8,C.crV],x.E)
C.d55=new A.a4(C.c0,["Os cuidados do juiz",C.cbl,C.cHX],x.M)
C.d0V=new A.a4(C.fZ,["Entenda o art. 8: fins sociais, dignidade e os cinco cuidados do juiz","O juiz aplica o ordenamento jur\xeddico atendendo aos fins sociais e ao bem comum, promovendo a dignidade da pessoa humana, com proporcionalidade, razoabilidade, legalidade, publicidade e efici\xeancia.",C.cJZ,C.cf4,y.d,C.cJ8,C.cA8,C.czN,C.cKW,C.d55],x.M)
C.cmH=w(["d\xedvida de R$ 22.000","desconto limitado","aluguel e mercado preservados"],x.s)
C.cax=w(["Andr\xe9 deve R$ 22.000 e fica sem o carro","A financeira pede bloqueio de toda a renda","O juiz limita o desconto mensal","A d\xedvida \xe9 paga sem tirar moradia e comida"],x.s)
C.cmX=w(["Parte","Resultado"],x.s)
C.ce5=w(["Financeira","Recebe m\xeas a m\xeas at\xe9 quitar"],x.s)
C.cq7=w(["Andr\xe9","Continua trabalhando e pagando"],x.s)
C.cY_=w(["Filha de seis anos","Moradia e alimenta\xe7\xe3o preservadas"],x.s)
C.cnb=w([C.ce5,C.cq7,C.cY_],x.E)
C.d5r=new A.a4(C.c0,["No caso do Andr\xe9",C.cmX,C.cnb],x.M)
C.d25=new A.a4(C.eP,["Andr\xe9, motorista de aplicativo, devia R$ 22.000 a uma financeira e n\xe3o conseguiu pagar depois que o carro ficou dois meses na oficina. A financeira pediu o bloqueio de todo o dinheiro que ca\xeda na conta dele, inclusive o valor do trabalho do m\xeas, que pagava o aluguel da casa onde Andr\xe9 mora com a filha de seis anos e a compra do mercado. O juiz reconheceu a d\xedvida e manteve a cobran\xe7a, mas limitou o desconto mensal a uma parte da renda de Andr\xe9, preservando o valor necess\xe1rio para moradia e alimenta\xe7\xe3o da fam\xedlia, e explicou os motivos na decis\xe3o p\xfablica do processo. A financeira continuou recebendo, m\xeas a m\xeas, at\xe9 quitar o d\xe9bito, e Andr\xe9 continuou trabalhando e sustentando a filha. O juiz aplicou a lei da cobran\xe7a sem esmagar a dignidade de Andr\xe9, com medida proporcional ao problema e eficiente para os dois lados.","O sal\xe1rio de Andr\xe9 n\xe3o some inteiro na d\xedvida",C.cmH,C.cax,C.d5r],x.M)
C.c5M=w(["Pergunta: o art. 8 permite ao juiz decidir contra a lei em nome do bem comum? Resposta: n\xe3o. A legalidade est\xe1 na lista do pr\xf3prio artigo. Fins sociais e dignidade orientam a aplica\xe7\xe3o da lei, n\xe3o autorizam ignor\xe1-la.","Pergunta: proporcionalidade e razoabilidade s\xe3o a mesma coisa? Resposta: s\xe3o primas, n\xe3o g\xeameas. Proporcionalidade mede o tamanho da medida diante do problema, razoabilidade \xe9 o bom senso no caso concreto.","Pergunta: proteger a dignidade do devedor significa apagar a d\xedvida? Resposta: n\xe3o. A cobran\xe7a continua, mas sem tirar o m\xednimo para a pessoa viver, como moradia, alimenta\xe7\xe3o e sal\xe1rio de subsist\xeancia.","Pergunta: publicidade no art. 8 \xe9 o juiz divulgar o processo na imprensa? Resposta: n\xe3o. \xc9 decidir \xe0s claras, com fundamenta\xe7\xe3o acess\xedvel \xe0s partes, ressalvados os casos de segredo de justi\xe7a previstos em lei.","Pergunta: efici\xeancia \xe9 decidir r\xe1pido de qualquer jeito? Resposta: n\xe3o. \xc9 resolver sem desperd\xedcio de tempo e de atos, mantendo defesa, contradit\xf3rio e qualidade da decis\xe3o."],x.s)
C.d8_=new A.a4(C.e8,["O juiz decide olhando a vida real, sem sair da lei","Ao aplicar a lei, o juiz deve buscar os fins sociais e o bem comum, proteger e promover a dignidade da pessoa humana e observar proporcionalidade, razoabilidade, legalidade, publicidade e efici\xeancia.","Isso n\xe3o autoriza o juiz a decidir pelo cora\xe7\xe3o ou inventar regra pr\xf3pria. A legalidade continua mandando: a decis\xe3o nasce da lei. O art. 8 manda olhar o efeito da decis\xe3o na vida das pessoas e na sociedade, escolher a medida proporcional ao problema, agir com bom senso, decidir \xe0s claras e sem desperd\xedcio de tempo e de recursos. \xc9 o equil\xedbrio entre a letra da lei e a consequ\xeancia humana da decis\xe3o.",C.d0V,C.d25,C.c5M,"metodo_leigo_cpc_lote_005_008_2026_12_20"],x.M)
C.dfH={cf88:0,cf:1,"cf88-adct":2}
C.amP=new A.a4(C.dfH,["cf88","cf88","cf88-adct"],x.l)
C.dgC={eca:0,"estatuto-eca":1,eca_estatuto_crianca_adolescente:2,ei:3,"estatuto-idoso":4,ei_estatuto_idoso:5,eoab:6,"estatuto-oab":7,eoab_estatuto_oab:8,ec:9,"estatuto-cidade":10,ec_estatuto_cidade:11,ed:12,"estatuto-desarmamento":13,ed_estatuto_desarmamento:14,epd:15,"estatuto-pessoa-deficiencia":16,epd_estatuto_pessoa_deficiencia:17,eir:18,"estatuto-igualdade-racial":19,eir_estatuto_igualdade_racial:20,ej:21,"estatuto-juventude":22,ej_estatuto_juventude:23,emet:24,"estatuto-metropole":25,emet_estatuto_metropole:26,em:27,"estatuto-militares":28,em_estatuto_militares:29,eind:30,"estatuto-indio":31,eind_estatuto_indio:32,eref:33,"estatuto-refugiado":34,eref_estatuto_refugiado:35,eterra:36,"estatuto-terra":37,eterra_estatuto_terra:38,et:39,"estatuto-torcedor":40,et_estatuto_torcedor:41,epc:42,"estatuto-cancer":43,"estatuto-pessoa-cancer":44,epc_estatuto_pessoa_cancer:45,eme:46,"estatuto-mpe":47,"estatuto-microempresa":48,eme_estatuto_microempresa:49,"lc-simples-nacional":50,l8112:51,"lei-servidor":52}
C.d8K=new A.a4(C.dgC,["estatuto-eca","estatuto-eca","estatuto-eca","estatuto-idoso","estatuto-idoso","estatuto-idoso","estatuto-oab","estatuto-oab","estatuto-oab","estatuto-cidade","estatuto-cidade","estatuto-cidade","estatuto-desarmamento","estatuto-desarmamento","estatuto-desarmamento","estatuto-pessoa-deficiencia","estatuto-pessoa-deficiencia","estatuto-pessoa-deficiencia","estatuto-igualdade-racial","estatuto-igualdade-racial","estatuto-igualdade-racial","estatuto-juventude","estatuto-juventude","estatuto-juventude","estatuto-metropole","estatuto-metropole","estatuto-metropole","estatuto-militares","estatuto-militares","estatuto-militares","estatuto-indio","estatuto-indio","estatuto-indio","estatuto-refugiado","estatuto-refugiado","estatuto-refugiado","estatuto-terra","estatuto-terra","estatuto-terra","estatuto-torcedor","estatuto-torcedor","estatuto-torcedor","estatuto-cancer","estatuto-cancer","estatuto-cancer","estatuto-cancer","estatuto-mpe","estatuto-mpe","estatuto-mpe","estatuto-mpe","estatuto-mpe","lei-servidor","lei-servidor"],x.l)
C.aVw=new A.E(1,1,0.9529411764705882,0.8784313725490196,D.p)
C.aYh=new A.E(1,1,0.8784313725490196,0.6980392156862745,D.p)
C.b_a=new A.E(1,1,0.8,0.5019607843137255,D.p)
C.aTA=new A.E(1,1,0.7176470588235294,0.30196078431372547,D.p)
C.aWw=new A.E(1,1,0.6549019607843137,0.14901960784313725,D.p)
C.aXV=new A.E(1,1,0.596078431372549,0,D.p)
C.aYM=new A.E(1,0.984313725490196,0.5490196078431373,0,D.p)
C.aW4=new A.E(1,0.9607843137254902,0.48627450980392156,0,D.p)
C.aYE=new A.E(1,0.9372549019607843,0.4235294117647059,0,D.p)
C.d89=new A.dx([50,C.aVw,100,C.aYh,200,C.b_a,300,C.aTA,400,C.aWw,500,C.aXV,600,C.aYM,700,C.aW4,800,C.aYE,900,D.Zh],x.g4)
C.RE=new A.YH(C.d89,1,1,0.596078431372549,0,D.p)
C.aWh=new A.E(1,1,0.9921568627450981,0.9058823529411765,D.p)
C.b_8=new A.E(1,1,0.9764705882352941,0.7686274509803922,D.p)
C.aXy=new A.E(1,1,0.9607843137254902,0.615686274509804,D.p)
C.aYX=new A.E(1,1,0.9450980392156862,0.4627450980392157,D.p)
C.b_4=new A.E(1,1,0.9333333333333333,0.34509803921568627,D.p)
C.aTr=new A.E(1,1,0.9215686274509803,0.23137254901960785,D.p)
C.aZe=new A.E(1,0.9921568627450981,0.8470588235294118,0.20784313725490197,D.p)
C.aX6=new A.E(1,0.984313725490196,0.7529411764705882,0.17647058823529413,D.p)
C.aX1=new A.E(1,0.9764705882352941,0.6588235294117647,0.1450980392156863,D.p)
C.aW2=new A.E(1,0.9607843137254902,0.4980392156862745,0.09019607843137255,D.p)
C.d88=new A.dx([50,C.aWh,100,C.b_8,200,C.aXy,300,C.aYX,400,C.b_4,500,C.aTr,600,C.aZe,700,C.aX6,800,C.aX1,900,C.aW2],x.g4)
C.H1=new A.YH(C.d88,1,1,0.9215686274509803,0.23137254901960785,D.p)
C.dkJ=new A.q(11.75,3.75)
C.dkZ=new A.q(0,0.025)
C.aBs=new B.b2J(null)
C.aRs=new A.cV(D.v,null,null,C.aBs,null)
C.dmk=new A.B(C7.k5,C.aRs,null)
C.evi=new A.H("Buscando tr\xeas videoaulas deste tema...",null,D.Ve,D.I,null,null,null,null,null,null,null)
C.e53=new A.u(!0,D.cb,null,null,null,null,13.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.esP=new A.H("A primeira busca pode levar alguns segundos.",null,C.e53,D.I,null,null,null,null,null,null,null)
C.cZ3=w([D.u9,D.by,C.evi,D.ai,C.esP],x.p)
C.b_E=new A.ee(D.B,D.d,D.e,D.i,null,D.j,null,0,C.cZ3,null)
C.dmD=new A.B(Cd.a0S,C.b_E,null)
C.dd0=new C2.EF(D.ar,"Ouvindo o grifo por voz",null)
C.dmZ=new A.B(D.bM,C.dd0,null)
C.evo=new A.H("Este PDF n\xe3o traz cap\xedtulos marcados. Use as miniaturas para navegar pelas p\xe1ginas.",null,D.j7,null,null,null,null,null,null,null,null)
C.dna=new A.B(D.ao,C.evo,null)
C.b5X=new A.P(10,18,10,0)
C.dnV=new A.B(C.b5X,C.aBs,null)
C.vV=new B.bBc(2,"annotationAndForms")
C.dvI=new B.bBd(1,"center")
C.dvR=new B.act(0,"fit")
C.dvS=new B.act(1,"fill")
C.zP=new B.act(3,"none")
C.Sl=new B.rl(0,"top")
C.dw6=new B.rl(1,"left")
C.aoa=new B.rl(10,"bottomLeft")
C.dw7=new B.rl(11,"bottomCenter")
C.aob=new B.rl(12,"bottomRight")
C.dw8=new B.rl(2,"right")
C.Hs=new B.rl(3,"bottom")
C.aoc=new B.rl(4,"topLeft")
C.dw9=new B.rl(5,"topCenter")
C.aod=new B.rl(6,"topRight")
C.dwa=new B.rl(7,"centerLeft")
C.dwb=new B.rl(8,"center")
C.dwc=new B.rl(9,"centerRight")
C.Sm=new B.acy(0,"high")
C.Ht=new B.acy(2,"low")
C.dwh=new B.jo(0,0,0,0)
C.mP=new B.lV(0,"ltr")
C.Hu=new B.lV(1,"rtl")
C.zQ=new B.lV(2,"vrtl")
C.Hv=new B.lV(3,"unknown")
C.vW=new B.aFa(0,"a")
C.Sn=new B.aFa(1,"b")
C.b5_=new A.aS(6e4)
C.dwi=new B.aFb(D.iN,D.Df,C.b5_)
C.dwj=new B.Zq(0,"tap")
C.dwk=new B.Zq(1,"doubleTap")
C.dwl=new B.Zq(2,"longPress")
C.dwm=new B.Zq(3,"secondaryTap")
C.aoe=new B.QC(0,"selectedText")
C.aof=new B.QC(1,"nonSelectedText")
C.aog=new B.QC(2,"background")
C.dwn=new B.acF(12,2.5)
C.dwo=new B.acF(8,2.7777777777777777)
C.aoh=new B.QD(0,"normal")
C.aoi=new B.QD(1,"hover")
C.aoj=new B.QD(2,"dragging")
C.So=new B.EU(0,"detached")
C.dwp=new B.EU(2,"noVisiblePages")
C.t2=new B.EU(3,"pending")
C.dwq=new B.EU(4,"failed")
C.dwr=new B.EU(5,"ready")
C.dyT=new B.bCI(1,"bgra8888")
C.e9o=new A.u(!0,D.o,null,null,null,null,11,D.q,null,null,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.eho=new A.H("Ouvir",null,C.e9o,null,null,null,null,null,null,null,null)
C.dA1=new A.dz(null,null,null,0,null,null,C.eho,null)
C.dB6=new E.hr("Liga\xe7\xf5es diretas","Territorialidade, lugar do crime e pena cumprida","O art. 5\xba \xe9 a regra geral da territorialidade, crime no Brasil sob lei brasileira. O art. 6\xba diz onde o crime se considera praticado. O art. 8\xba manda atenuar ou computar a pena j\xe1 cumprida no estrangeiro pelo mesmo crime.",D.u,"",Ap.EC,D.u,null,D.u)
C.dO0=new A.ac(11,5,22,19)
C.dO1=new A.ac(11,9,17,15)
C.dOe=new A.ac(-17976931348623157e292,-17976931348623157e292,17976931348623157e292,17976931348623157e292)
C.dOF=new B.Fe(C.lB,null)
C.aI8=new A.aD(A3.pR,A3.pR,D.aD,D.aD)
C.dPA=new A.bl(C.aI8,D.A)
C.bwB=new A.a7(D.dt,20,D.bV,null,null,null)
C.e4l=new A.u(!0,D.bV,null,null,null,null,14.5,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.evJ=new A.H("Assistir agora",null,C.e4l,null,null,null,null,null,null,null,null)
C.crL=w([C.bwB,D.iz,C.evJ],x.p)
C.dQq=new A.dl(D.a9,D.d,D.e,D.i,null,D.j,null,0,C.crL,null)
C.bwJ=new A.a7(T.lt,22,D.be,null,null,null)
C.ejI=new A.H("Um exemplo para testar se entendeu",null,D.iE,null,null,null,null,null,null,null,null)
C.bbk=new A.aQ(1,D.P,C.ejI,null)
C.cc2=w([C.bwJ,D.N,C.bbk],x.p)
C.dQw=new A.dl(D.a9,D.d,D.e,D.i,null,D.j,null,0,C.cc2,null)
C.bzW=new A.a7(Bm.hA,16,D.f,null,null,null)
C.emD=new A.H("Ver no Planalto",null,D.iC,null,null,null,null,null,null,null,null)
C.cej=w([C.bzW,D.N,C.emD],x.p)
C.dQK=new A.dl(D.a9,D.d,D.F,D.i,null,D.j,null,0,C.cej,null)
C.dgL={CP:0,CC:1,CPP:2,CLT:3,CDC:4,CTN:5,CTB:6,CE:7,CPM:8,CPPM:9,CCOM:10,CFLOR:11,CMIN:12,CAGUA:13,CTEL:14,CF88:15}
C.dSS=new A.c5(C.dgL,16,x._)
C.deK={Ideia:0,Entenda:1,Exemplo:2,Pegadinhas:3}
C.dSW=new A.c5(C.deK,4,x._)
C.deS={a:0,ao:1,aos:2,as:3,com:4,da:5,das:6,de:7,do:8,dos:9,e:10,em:11,na:12,nas:13,no:14,nos:15,o:16,os:17,para:18,pela:19,pelas:20,pelo:21,pelos:22,por:23,que:24,se:25,um:26,uma:27,art:28,artigo:29,lei:30,codigo:31,direito:32,videoaula:33,aula:34}
C.dTl=new A.c5(C.deS,35,x._)
C.dfo={cp:0,cc:1,cpc:2,eoab:3,ei:4}
C.dUb=new A.c5(C.dfo,5,x._)
C.deA={Entenda:0,Exemplo:1}
C.dUc=new A.c5(C.deA,2,x._)
C.dWB=new A.a9(44,44,null,null)
C.aIf=new A.aD(D.mR,D.mR,D.mR,D.mR)
C.c4I=new A.yt(4,C.aIf,null,null,D.o,null,null,null,null)
C.dWQ=new A.a9(180,null,C.c4I,null)
C.bzt=new A.a7(D.cW,21,D.bV,null,null,null)
C.dWZ=new A.a9(44,44,C.bzt,null)
C.aSr=new A.i3(2.4,null,null,null,null,D.o,null,null,null,null)
C.dX_=new A.a9(22,22,C.aSr,null)
C.btb=new A.a7(Ax.v9,null,D.a_l,null,null,null)
C.aRM=new A.cV(D.v,null,null,C.btb,null)
C.dX1=new A.a9(null,200,C.aRM,null)
C.erL=new A.H("T",null,D.awz,null,null,null,null,null,null,null,null)
C.aRX=new A.cV(D.v,null,null,C.erL,null)
C.dX3=new A.a9(44,44,C.aRX,null)
C.fmL=new A.z("rodape-artigo-oculto",x.O)
C.dX7=new A.a9(0,0,null,C.fmL)
C.bAq=new A.a7(D.cP,22,D.f,null,null,null)
C.dXz=new A.a9(44,44,C.bAq,null)
C.dZn=new A.mr("pdfrx.backgroundWork")
C.avn=new A.x1("move")
C.avo=new A.x1("none")
C.e0b=new A.a0G(1,"sentences")
C.awf=new A.bo(" \u2014 ",null,null,D.a3,null,null,null,null,null,null,null)
C.e2c=new A.u(!0,null,null,null,null,null,17,null,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e2E=new A.u(!0,D.o,null,null,null,null,20,D.al,null,0.4,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e2M=new A.u(!0,D.a6,null,null,null,null,16,null,null,null,null,null,1.52,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e2Z=new A.u(!0,D.f,null,null,null,null,19,D.al,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.UB=new A.u(!0,D.bV,null,"Barlow",null,null,null,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e3O=new A.u(!0,D.a5,null,null,null,null,18,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e43=new A.u(!0,D.f,null,"PlusJakartaSans",null,null,30,D.d3,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.UD=new A.u(!0,D.f,null,null,null,null,23,D.al,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.awB=new A.u(!0,L.kB,null,null,null,null,15.5,D.q,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e4v=new A.u(!0,D.a5,null,null,null,null,15.5,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e4H=new A.u(!0,D.f,null,null,null,null,19,D.al,null,null,null,null,1.38,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e4L=new A.u(!0,D.f,null,null,null,null,16.5,D.q,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e51=new A.u(!0,D.c_,null,null,null,null,16,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e5g=new A.u(!0,D.f,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e5p=new A.u(!0,Ak.ZJ,null,null,null,null,12,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e5q=new A.u(!0,D.a5,null,null,null,null,19,D.al,null,null,null,null,1.42,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e5v=new A.u(!0,D.f,null,null,null,null,26,D.al,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e66=new A.u(!0,D.a5,null,null,null,null,19,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e6o=new A.u(!0,D.f,null,null,null,null,16,D.q,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e6S=new A.u(!0,D.f,null,null,null,null,15,D.q,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ax_=new A.u(!0,D.f,null,null,null,null,16.5,D.q,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e7m=new A.u(!0,D.cN,null,null,null,null,12.5,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e7w=new A.u(!0,D.a5,null,null,null,null,16,D.q,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e7z=new A.u(!0,D.f,null,null,null,null,18,D.al,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e8_=new A.u(!0,D.f,null,null,null,null,28,D.V,null,null,null,null,1.08,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e8U=new A.u(!0,D.a5,null,null,null,null,16,D.q,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e9_=new A.u(!0,D.jX,null,null,null,null,13,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e9h=new A.u(!0,D.a5,null,null,null,null,27,D.V,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e9t=new A.u(!0,D.a5,null,null,null,null,14.5,null,null,null,null,null,1.48,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.axr=new A.u(!0,D.f,null,null,null,null,17,D.al,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ead=new A.u(!0,C.a__,null,null,null,null,10.5,D.q,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ebs=new A.u(!0,D.bV,null,null,null,null,13,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ebt=new A.u(!0,D.a5,null,null,null,null,24,D.q,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ebG=new A.u(!0,D.lj,null,null,null,null,13,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ebH=new A.u(!0,D.a6,null,null,null,null,14,D.q,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ec8=new A.u(!0,D.o,null,null,null,null,20,D.al,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.edx=new A.u(!0,D.f,null,null,null,null,18,D.al,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.edH=new A.u(!0,D.cb,null,null,null,null,13.5,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ees=new A.u(!0,Aw.nd,null,null,null,null,12,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.eeE=new A.u(!0,D.f,null,null,null,null,14,D.q,null,null,null,null,1.05,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.eeH=new A.u(!0,D.f,null,null,null,null,20,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.eeM=new A.u(!0,D.a5,null,null,null,null,17,D.q,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.efB=new A.u(!0,AL.iL,null,null,null,null,14.5,D.q,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.egO=new A.H("Confira sua conex\xe3o e toque em tentar de novo.",null,null,D.I,null,null,null,null,null,null,null)
C.egY=new A.H("Ouvir esta p\xe1gina",null,null,null,null,null,null,null,null,null,null)
C.ehb=new A.H("Preparando as primeiras p\xe1ginas",null,D.ts,null,null,null,null,null,null,null,null)
C.ehi=new A.H("PERGUNTAS E PISTAS",null,C.ax1,null,null,null,null,null,null,null,null)
C.e4b=new A.u(!0,D.f,null,null,null,null,26,D.V,null,null,null,null,1.05,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.eip=new A.H("Resumo",null,C.e4b,null,null,null,null,null,null,null,null)
C.axe=new A.u(!0,D.dR,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.eir=new A.H("Apagar anota\xe7\xe3o",null,C.axe,null,null,null,null,null,null,null,null)
C.ejb=new A.H("Tags",null,D.bj,null,null,null,null,null,null,null,null)
C.ecX=new A.u(!0,D.cN,null,null,null,null,11,D.V,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ejq=new A.H("RESUMO DO RODAP\xc9",null,C.ecX,null,null,null,null,null,null,null,null)
C.ekN=new A.H("Praticar",null,Ae.Jm,null,null,null,null,null,null,null,null)
C.egn=new A.u(!0,D.lj,null,null,null,null,11,D.V,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ekP=new A.H("RESUMO CONCEITUAL",null,C.egn,null,null,null,null,null,null,null,null)
C.ekX=new A.H("Escutar p\xedlula do artigo",null,null,null,null,null,null,null,null,null,null)
C.elv=new A.H("Remover",null,null,null,null,null,null,null,null,null,null)
C.elV=new A.H("Anterior",null,null,null,null,null,null,null,null,null,null)
C.elZ=new A.H("Onde a banca tenta confundir",null,C.UD,null,null,null,null,null,null,null,null)
C.emC=new A.H("Ir",null,null,null,null,null,null,null,null,null,null)
C.emZ=new A.H("Ir para p\xe1gina",null,null,null,null,null,null,null,null,null,null)
C.en1=new A.H("Ouvir a aula inteira",null,null,null,null,null,null,null,null,null,null)
C.ena=new A.H("Grifar",null,D.hn,null,null,null,null,null,null,null,null)
C.enO=new A.H("Come\xe7ar do in\xedcio",null,null,null,null,null,null,null,null,null,null)
C.e8C=new A.u(!0,D.c_,null,null,null,null,15,D.q,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.eou=new A.H("Feche a tela e explique em voz alta, sem ler. Se travar numa parte, volte s\xf3 nela. \xc9 ali que o estudo precisa continuar.",null,C.e8C,null,null,null,null,null,null,null,null)
C.ebT=new A.u(!0,D.f,null,null,null,null,11,D.V,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.epz=new A.H("M\xc9TODO FEYNMAN",null,C.ebT,null,null,null,null,null,null,null,null)
C.ef_=new A.u(!0,D.a6,null,null,null,null,15,D.q,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.eqh=new A.H("Esta aula ainda n\xe3o entrou no acervo. Volte em breve, o conte\xfado aparece aqui assim que for publicado.",null,C.ef_,D.I,null,null,null,null,null,null,null)
C.eqo=new A.H("Cor do grifo",null,D.bj,null,null,null,null,null,null,null,null)
C.e3t=new A.u(!0,D.cb,null,null,null,null,15,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.er4=new A.H("Tr\xeas videoaulas sobre este tema. Escolha a que combina com o seu jeito de estudar.",null,C.e3t,null,null,null,null,null,null,null,null)
C.er6=new A.H("Videoaula",null,D.bj,null,null,null,null,null,null,null,null)
C.erW=new A.H("Apagar todos",null,C.axe,null,null,null,null,null,null,null,null)
C.esn=new A.H("M\xc9TODO CORNELL",null,G.ay4,null,null,null,null,null,null,null,null)
C.est=new A.H("N\xe3o foi poss\xedvel abrir este PDF agora.",null,G.Vd,D.I,null,null,null,null,null,null,null)
C.ayG=new A.H("Sua anota\xe7\xe3o",null,D.bj,null,null,null,null,null,null,null,null)
C.et7=new A.H("Anota\xe7\xe3o do artigo",null,D.hn,null,null,null,null,null,null,null,null)
C.egi=new A.u(!0,D.f,null,null,null,null,18,D.al,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.eub=new A.H("\xd7",null,C.egi,null,null,null,null,null,null,null,null)
C.euK=new A.H("Abrindo o livro",null,Ad.wF,null,null,null,null,null,null,null,null)
C.evG=new A.H("A cena do caso, antes da decis\xe3o.",null,Ch.V2,null,null,null,null,null,null,null,null)
C.ewi=new A.H("Voc\xea parou nessa p\xe1gina na \xfaltima leitura.",null,BM.ax9,null,null,null,null,null,null,null,null)
C.eb1=new A.u(!0,L.kB,null,null,null,null,15.5,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ex4=new A.H("As trocas mais comuns em prova, guardadas s\xf3 nesta aba, sem repetir o Entenda.",null,C.eb1,null,null,null,null,null,null,null,null)
C.ex6=new A.H("Fun\xe7\xf5es",null,Ae.Jm,null,null,null,null,null,null,null,null)
C.az5=new B.a0T(0,"conceitual")
C.exO=new B.a0T(1,"feynman")
C.exP=new B.a0T(2,"cornell")
C.fc5=A.d_("acs")
C.fc6=A.d_("JY")
C.fc7=A.d_("eJa")
C.fc8=A.d_("JZ")
C.fc9=A.d_("BR")
C.fca=A.d_("eJf")
C.fdn=new A.z("busca-artigo-proxima",x.O)
C.fdz=new A.z("contagem-busca-artigo",x.O)
C.fdI=new A.z("aula-artigo-paginas",x.O)
C.fe9=new A.z("remover-grifo-gaveta",x.O)
C.fec=new A.z("campo-anotacao-grifo",x.O)
C.feq=new A.z("aula-artigo-ouvir-inteira",x.O)
C.ff2=new A.z("ideia-conteudo-estudo-tabela",x.O)
C.ff4=new A.z("campo-busca-artigo",x.O)
C.ffs=new A.z("resumo-artigo-cornell",x.O)
C.ffv=new A.z("ideia-brilho-painel-inicio",x.O)
C.ffN=new A.z("ideia-card-unico-vermelho",x.O)
C.ffW=new A.z("ideia-brilho-painel-inicio-art7",x.O)
C.ffX=new A.z("caneta-grifo-artigo",x.O)
C.fg2=new A.z("fonte-mais",x.O)
C.fgb=new A.z("menu-rodape-artigo",x.O)
C.fgd=new A.z("adicionar-tag-grifo",x.O)
C.fgi=new A.z("videoaula-artigo-tela",x.O)
C.fgp=new A.z("busca-artigo-fechar",x.O)
C.fgB=new A.z("selo-grifar-quantidade",x.O)
C.fgF=new A.z("alternancia-partes-artigo",x.O)
C.fgK=new A.z("resumo-artigo-conceitual",x.O)
C.fgQ=new A.z("botao-busca-artigo",x.O)
C.fh3=new A.z("salvar-grifo-gaveta",x.O)
C.fhk=new A.z("pdf-botao-busca",x.O)
C.fhn=new A.z("brasao-fixo-artigo",x.O)
C.fhL=new A.z("chavinha-grifo-pronto",x.O)
C.fhS=new A.z("aula-artigo-proxima",x.O)
C.fhU=new A.z("interruptor-grifo-pronto",x.O)
C.fit=new A.z("pegadinhas-piloto-cp-art1",x.O)
C.fis=new A.z("pegadinhas-piloto-cp-art7",x.O)
C.fiF=new A.z("botao-fechar-artigo-flutuante",x.O)
C.fiK=new A.z("fechar-detalhe-grifo-pronto",x.O)
C.fj6=new A.z("aula-artigo-anterior",x.O)
C.fj7=new A.z("videoaula-artigo-tentar-de-novo",x.O)
C.fje=new A.z("campo-tag-grifo",x.O)
C.fjn=new A.z("pdf-painel-esquerdo",x.O)
C.fjF=new A.z("funcoes-artigo-tela-toda",x.O)
C.fkm=new A.z("pdf-barra-busca",x.O)
C.fkw=new A.z("pdf-botao-painel",x.O)
C.fkC=new A.z("aula-artigo-vazia",x.O)
C.fkN=new A.z("botao-fonte-artigo",x.O)
C.fkW=new A.z("ideia-card-unico-vermelho-art7",x.O)
C.fl8=new A.z("pdf-botao-tela-cheia",x.O)
C.fld=new A.z("fonte-menos",x.O)
C.flv=new A.z("pegadinhas-conteudo-estudo-tabela",x.O)
C.flz=new A.z("resumo-artigo-cornell-folha-escura",x.O)
C.fma=new A.z("termos-piloto-cp-art1",x.O)
C.fm9=new A.z("termos-piloto-cp-art7",x.O)
C.fmc=new A.z("gaveta-anotacao-grifo",x.O)
C.fmd=new A.z("pdfrxAnchorAPositioned",x.O)
C.fme=new A.z("pdfrxAnchorBPositioned",x.O)
C.fmf=new A.z("pdfrxContextMenuPositioned",x.O)
C.fmg=new A.z("pdfrxMagnifierPositioned",x.O)
C.fmo=new A.z("busca-artigo-anterior",x.O)
C.fmp=new A.z("barra-busca-artigo",x.O)
C.fmD=new A.z("pdf-sair-tela-cheia",x.O)
C.fmS=new A.z("lista-grifo-pronto",x.O)
C.fnb=new A.z("texto-artigo",x.O)
C.fnk=new A.z("formula-vade-mecum-cp1a5",x.O)
C.fnC=new A.z("diferencas-piloto-cp-art1",x.O)
C.fnB=new A.z("diferencas-piloto-cp-art7",x.O)
C.fnD=new A.z("resumo-artigo-feynman",x.O)
C.fo_=new A.z("aula-artigo-carregando",x.O)
C.bqh=new A.ah(57911,"MaterialIcons",!1)
C.bBh=new A.a7(C.bqh,50,C.H1,null,null,null)
C.foF=new A.tT(C.bBh,D.Hy,null,null)
C.a3F=new A.ah(61296,"MaterialIcons",!1)
C.fqy=new B.aik(C.a3F,"DIFEREN\xc7AS DO ARTIGO","Conceitos parecidos, separados","Cada comparativo mostra o crit\xe9rio que separa os dois lados e fecha com a conclus\xe3o curta.",null)
C.aAx=new B.Mt(C.a3F,"DIFEREN\xc7AS DO ARTIGO","Parecidos, mas n\xe3o iguais","Compare pelo crit\xe9rio que separa cada par. \xc9 essa fronteira que a quest\xe3o costuma trocar.",null)
C.fqD=new B.Mt(C.EP,"PEGADINHAS DO ARTIGO","Onde a banca tenta confundir","As trocas mais comuns em prova: anterioridade n\xe3o \xe9 impunidade, semelhan\xe7a n\xe3o \xe9 lei e lei favor\xe1vel n\xe3o \xe9 lei grave voltando no tempo.",null)
C.fqE=new B.Mt(N.lv,"TERMOS DO ARTIGO","As palavras, sem juridiqu\xeas","Cada termo abaixo aparece no art. 7\xba ou \xe9 necess\xe1rio para entender quando a lei brasileira alcan\xe7a o crime cometido l\xe1 fora.",null)
C.fqF=new B.Mt(N.lv,"TERMOS DO ARTIGO","As palavras, sem juridiqu\xeas","Cada termo abaixo aparece no art. 1\xba ou \xe9 necess\xe1rio para entender a frase dele sem trocar o sentido.",null)
C.fqG=new B.Mt(C.EP,"PEGADINHAS DO ARTIGO","Onde a banca tenta confundir","As trocas mais comuns em prova: tratar o inciso II como direto, esquecer uma condi\xe7\xe3o e ampliar hip\xf3tese que o texto fechou.",null)
C.fqM=new B.Mv(null)
C.wV=new B.akJ(0,"pan")
C.Bo=new B.akJ(1,"scale")
C.aAV=new B.akJ(2,"rotate")
C.Bx=new B.a3L(0,"invalid")
C.fwj=new B.a3L(1,"incomplete")
C.aBh=new B.a3L(2,"complete")
C.l8=new B.a45(0,"none")
C.K7=new B.a45(1,"free")
C.hN=new B.a45(2,"a")
C.i4=new B.a45(3,"b")
C.bsX=new A.ah(985265,"MaterialIcons",!1)
C.fwU=new B.Na(C.bsX,"Onde a explica\xe7\xe3o costuma travar",D.ar,null)
C.fwV=new B.Na(A2.im,"O conceito, parte por parte",D.cF,null)
C.fwW=new B.Na(N.lv,"Palavras que sustentam o conceito",D.cF,null)
C.fwX=new B.Na(D.mp,"Agora conte em passos simples",D.ar,null)
C.fwY=new B.Na(Ar.nU,"N\xe3o confunda",D.ar,null)
C.fxj=new B.a4j(0,"none")
C.fxk=new B.a4j(1,"unmeasured")
C.fxl=new B.a4j(2,"preview")
C.fxm=new B.a4j(3,"partial")})();(function staticFields(){$.e8c=A.K(x.N,A.G("Ix"))
$.eog=A.K(x.N,A.G("aa<Ix?>"))
$.e94=A.K(x.N,A.G("X<c,O<bg>>"))
$.epi=A.as(x.N)
$.dMV=A.K(x.N,x.T)
$.eof=A.K(x.N,A.G("aa<Aw>"))
$.epv=!1
$.dOa=A.as(x.K)
$.en9=0
$.eqj=0
$.e5W=null
$.eiu=null
$.e9N=A.K(x.K,A.G("Ib"))})();(function lazyInitializers(){var w=a.lazyFinal,v=a.lazy
w($,"fdi","e2y",()=>new A.fm(new B.bBm(),A.K(A.G("ES"),A.G("b2<rk,JW>")),A.G("fm<ES,rk,JW>")))
w($,"fgy","eyD",()=>new B.bCa())
w($,"fgB","eyF",()=>new A.T())
w($,"fdh","ewN",()=>B.eJ2(new B.bBe()))
w($,"fdj","ewO",()=>{var u,t,s=A.K(x.S,A.G("on"))
for(u=0;u<14;++u){t=C.cES[u]
s.n(0,t.c,t)}return s})
w($,"fdk","ewP",()=>A.lp(null))
w($,"fdm","ewQ",()=>A.U("(\\s+)",!0,!1,!1,!0))
w($,"fdl","eca",()=>A.U("\\r?\\n",!0,!1,!1,!0))
v($,"eJe","b7u",()=>new B.bC9())})()};
(a=>{a["LJ108xUmEqISKtTMQRc32gZYh7w="]=a.current})($__dart_deferred_initializers__);