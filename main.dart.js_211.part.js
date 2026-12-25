((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,I,E,AO,K,Al,AP,Am,A8,An,AQ,AR,AS,AT,Ao,O,A0,AU,AV,AW,U,Ap,B={
eL7(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l=null
switch(h.a){case 1:w=!0
break
case 0:w=!1
break
case 2:w=A.aF(A.eU("RGB conversion from rgbaFloat32 data is not implemented"))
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
r=A.im(0,l,D.m.jX(d.byteLength,s),l,l)*s
if(D.m.a4(r,4)!==0)A.aF(A.d1("The number of bytes to view must be a multiple of 4",l))
q=J.ekl(D.bm.gd4(d),d.byteOffset+0*s,D.m.ah(r,4))
for(p=f-1,o=122;p>=0;--p){n=p*g
for(m=0;m<e;++m){t.setUint32(o,q[n],!0)
o+=4;++n}}return A.zn(J.nz(D.eq.gd4(t)),!0,l,l)},
buu:function buu(d,e){this.a=d
this.b=e},
bjr:function bjr(d,e,f){var _=this
_.a=null
_.b=d
_.c=e
_.e=f},
dPk(d){var w,v,u,t,s,r,q,p,o=new B.b7S(),n=d.h(0,"titulo")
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
b7T(d){var w,v,u,t,s
if(!x.f.b(d))return null
w=J.P(d)
v=B.Aa(w.h(d,"colunas"))
u=A.a([],x.E)
t=x.g.a(w.h(d,"linhas"))
t=J.aj(t==null?D.da:t)
while(t.t())u.push(B.Aa(t.gC(t)))
t=x.bm
s=A.G(new A.R(u,new B.b7U(v),t),t.i("J.E"))
if(v.length===0||s.length===0)return null
w=w.h(d,"titulo")
return new B.bK8(D.b.q(A.n(w==null?"":w)),v,s)},
Aa(d){var w,v,u=A.a([],x.s)
x.g.a(d)
w=J.aj(d==null?D.da:d)
while(w.t()){v=w.gC(w)
if(D.b.q(A.n(v)).length!==0)u.push(D.b.q(A.n(v)))}return u},
ecF(d){var w=D.b.cI(D.b.cI(D.b.q(d),A.T("^exemplo\\s+(inventado|ficticio|fict\xedcio)\\s*:?\\s*",!1,!1,!1,!1),""),A.T("^exemplo\\s*:\\s*",!1,!1,!1,!1),"")
return D.b.q(w.length!==0?w[0].toUpperCase()+D.b.aA(w,1):w)},
GE(d,e){var w,v=D.b.q(d)
v=A.a6(v.toLowerCase(),"artigo","")
v=A.a6(v,"art.","")
v=A.a6(v,"\xba","")
w=D.b.q(A.a6(v,"\xb0",""))
v=A.T("\\s+",!0,!1,!1,!1)
w=A.a6(w,v,"")
if(w.length===0)return""
if(e&&!D.b.O(w,"adct-"))return"adct-"+w
return w},
eKU(d,e){var w
if(D.b.q(d).toLowerCase()!=="cpc")return null
switch(B.GE(e,!1)){case"1":w=C.d_Z
break
case"2":w=C.cZb
break
case"3":w=C.d05
break
case"4":w=C.d03
break
case"5":w=C.d_S
break
case"6":w=C.d_Y
break
case"7":w=C.d04
break
case"8":w=C.d08
break
case"9":w=C.d01
break
case"10":w=C.d_L
break
case"11":w=C.d00
break
case"12":w=C.d0_
break
case"13":w=C.d_Q
break
case"14":w=C.d_X
break
case"15":w=C.d_P
break
case"16":w=C.d_J
break
case"17":w=C.d_M
break
case"18":w=C.d_O
break
case"19":w=C.d06
break
case"20":w=C.d_V
break
case"21":w=C.d_U
break
case"22":w=C.d_R
break
case"23":w=C.d_K
break
case"24":w=C.d07
break
case"25":w=C.d_T
break
case"26":w=C.d_N
break
case"27":w=C.d_W
break
case"28":w=C.d02
break
default:w=null
break}if(w==null)return null
return B.dPk(A.bQ(w,x.N,x.z))},
dUW(d,e,f){var w=0,v=A.l(x.o),u,t,s,r,q,p
var $async$dUW=A.h(function(g,h){if(g===1)return A.i(h,v)
for(;;)switch(w){case 0:q=D.b.q(f).toLowerCase()
p=B.eKU(q,d)
if(p!=null){u=p
w=1
break}t=B.GE(d,e)
if(q.length===0||t.length===0){u=null
w=1
break}s=q+"|"+t
r=$.dTo.h(0,s)
if(r!=null){u=r
w=1
break}u=$.e82.bm(0,s,new B.dER(q,t,s))
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dUW,v)},
apH(d,e){return B.eCZ(d,e)},
eCZ(d,e){var w=0,v=A.l(x.o),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$apH=A.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:t=4
m=$.b_().b
m===$&&A.f()
l=m.gaM().e.a
if((l==null?null:l.r)==null){u=null
w=1
break}w=7
return A.b(m.a0("artigo_estudo_conteudo").iI(0).a9("lei_slug",d).a9("artigo_numero",e).a9("ativo",!0).eD().aF(0,D.fa),$async$apH)
case 7:r=g
if(r==null){u=null
w=1
break}q=A.bQ(r,x.N,x.z)
p=B.dPk(q)
if(!p.gnF()){u=null
w=1
break}$.dTo.m(0,d+"|"+e,p)
w=8
return A.b(A.D6("artigo_estudo_conteudo/"+d+"/"+e,q),$async$apH)
case 8:u=p
w=1
break
t=2
w=6
break
case 4:t=3
j=s.pop()
o=A.a1(j)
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
return A.k($async$apH,v)},
eJ5(d,e){var w=D.b.q(d).toLowerCase(),v=B.GE(e,!1),u=w==="cp"
if(u&&v==="1")return A.nx(y.B)
if(u&&v==="2")return A.nx(y.f)
if(C.dLQ.k(0,w)){u=A.T("^[0-9]+(?:-[a-z]+)*$",!0,!1,!1,!1)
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
b7S:function b7S(){},
b7V:function b7V(){},
b7W:function b7W(){},
b7U:function b7U(d){this.a=d},
dER:function dER(d,e,f){this.a=d
this.b=e
this.c=f},
atF:function atF(d,e,f,g,h,i,j,k){var _=this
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
aLT:function aLT(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aJY:function aJY(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
aKa:function aKa(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
aOr:function aOr(d,e,f){this.c=d
this.d=e
this.a=f},
csC:function csC(d){this.a=d},
eNu(d){var w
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
bjE:function bjE(d,e){this.a=d
this.b=e},
eJ6(d){var w
switch(d){case 1:w=y.B
break
case 2:w=y.f
break
default:w="mapas/cp/personagem-cp-art-"+d+".jpg"
break}return A.nx(w)},
Oc(d,e,f,g,h,i,j,k,l,m,n,o,p,q){return new B.avW(k,f,q,m,l,e,n,h,j,i,o,p,d,g,null)},
hv:function hv(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.f=h
_.r=i
_.w=j
_.x=k},
bK8:function bK8(d,e,f){this.a=d
this.b=e
this.c=f},
aez:function aez(d,e){this.c=d
this.a=e},
bUe:function bUe(){},
avW:function avW(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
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
bf8:function bf8(){},
bf9:function bf9(d){this.a=d},
bf6:function bf6(){},
bf7:function bf7(d){this.a=d},
aK2:function aK2(d){this.a=d},
aSu:function aSu(d){this.a=d},
bS5(d){var w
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
exU(d){var w="rosa"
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
switch(d.a){case 0:w=D.bs
break
case 1:w=AL.qn
break
case 2:w=D.hH
break
case 3:w=D.os
break
case 4:w=AL.Ch
break
case 5:w=D.os
break
default:w=null}return w},
dQw(d){var w
switch(d.a){case 0:w="Essencial"
break
case 1:w="Alta"
break
default:w=null}return w},
ed2(d){var w=A.T("\\d+",!0,!1,!1,!1).br(d),v=w==null?null:w.b[0]
v=A.b7(v==null?"":v,null)
return v==null?0:v},
eep(d,e){var w=B.ed2(e),v=D.b.q(d).toUpperCase()
if(v==="CPC")return w>=1&&w<=1072&&w!==945
return C.dKz.k(0,v)&&w>=1},
eI3(d){var w
A:{if("termo-chave"===d){w=C.ct
break A}if("condi\xe7\xe3o"===d||"condicao"===d){w=C.ci
break A}if("exce\xe7\xe3o"===d||"excecao"===d){w=C.eQ
break A}if("efeito"===d){w=C.lO
break A}if("alcance"===d){w=C.es
break A}w=C.c2
break A}return w},
e7U(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=A.H(x.N,x.oJ)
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
i=B.eI3(A.n(i==null?"":i))
h=A.n(k.h(l,"importancia"))==="essencial"?C.ar:C.bD
k=k.h(l,"anotacao")
n.push(new B.bc(j,i,h,A.n(k==null?"":k)))}}n=A.G(new A.R(n,new B.dxi(),v),u)
g.m(0,o,n)}if(g.a!==0)$.dUf.m(0,d,g)},
aqm(a6){var w=0,v=A.l(x.H),u=1,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$aqm=A.h(function(a7,a8){if(a7===1){t.push(a8)
w=u}for(;;)switch(w){case 0:a4=a6.length===0?C.cqN:A.a([D.b.q(a6).toLowerCase()],x.s)
j=a4.length,i=x.ea,h=x.j,g=x.N,f=x.z,e=x.f,d=0
case 2:if(!(d<a4.length)){w=4
break}r=a4[d]
if(J.aq(r)===0||$.dUf.V(0,r)){w=3
break}if(!$.e93.E(0,r)){w=3
break}u=6
w=9
return A.b(A.D7("artigo_estudo_conteudo/grifo/"+A.n(r)),$async$aqm)
case 9:q=a8
if(e.b(q))B.e7U(r,A.bQ(q,g,f))
a0=$.b_().b
a0===$&&A.f()
a1=a0.gaM().e.a
if((a1==null?null:a1.r)==null){s=[3]
w=7
break}w=10
return A.b(a0.a0("artigo_estudo_conteudo").aD(0,"artigo_numero, grifo_pronto").a9("lei_slug",r).a9("ativo",!0).bB(5000).aF(0,D.bf),$async$aqm)
case 10:p=a8
o=A.H(g,f)
for(a0=J.dw(p,i),a1=A.N(a0),a0=new A.bi(a0,a0.gD(a0),a1.i("bi<b0.E>")),a1=a1.i("b0.E");a0.t();){a2=a0.d
n=a2==null?a1.a(a2):a2
m=J.w(n,"grifo_pronto")
if(h.b(m)&&J.cf(m))J.bo(o,A.n(J.w(n,"artigo_numero")),m)}w=o.a!==0?11:12
break
case 11:B.e7U(r,o)
w=13
return A.b(A.D6("artigo_estudo_conteudo/grifo/"+A.n(r),o),$async$aqm)
case 13:case 12:s.push(8)
w=7
break
case 6:u=5
a5=t.pop()
l=A.a1(a5)
k=A.ak(a5)
s.push(8)
w=7
break
case 5:s=[1]
case 7:u=1
$.e93.H(0,r)
w=s.pop()
break
case 8:case 3:a4.length===j||(0,A.I)(a4),++d
w=2
break
case 4:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$aqm,v)},
eOB(d,e){var w,v,u,t,s
if(!B.eep(d,e))return C.FD
w=B.ed2(e)
v=D.b.q(d).toLowerCase()
u=$.dUf.h(0,v)
if(u==null)t=null
else{s=D.b.q(e)
s=A.a6(s.toLowerCase(),"art.","")
s=A.a6(s,"\xba","")
t=u.h(0,A.a6(s," ",""))}if(t!=null)return t
switch(v){case"cp":u=C.cYa.h(0,w)
if(u==null)u=C.FD
break
case"cpc":u=C.cTN.h(0,w)
if(u==null)u=C.FD
break
default:u=C.FD
break}return u},
eQC(d,e,a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=B.eOB(a0,e),f=J.P(g)
if(f.gad(g))return C.abW
w=S.U8(a1,d)
v=x.s
u=A.a([],v)
for(t=w.length,s=0;s<w.length;w.length===t||(0,A.I)(w),++s)u.push(B.a3H(w[s].a))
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
for(i=0;;){h=D.b.iA(u[j],q,i)
if(h<0)break
if(l===0){r.push(new B.I9(t,new B.kg(j,h,h+p,B.exU(o),q,"pronto",n,A.a([B.bS5(o),B.dQw(m)],v))))
k=!0
break}++l
i=h+p}++j}}return r},
aYJ(d,e){var w=null,v=e.j(0.16),u=A.p(999),t=A.ah(e.j(0.55),1)
return A.r(w,A.d(d,w,w,w,w,w,A.af(w,w,e,w,w,w,w,w,w,w,w,11.5,w,w,D.q,w,1.1,!0,w,w,w,w,w,w,w,w),w,w,w),D.h,w,w,new A.u(v,w,t,u,w,w,D.k),w,w,w,w,C.MV,w,w,w)},
eaK(d,e){var w=null
return A.dk(C.aW8,w,new B.dCY(e.a),w,d,!0,!0,!0,C.dHh,w,w,!1,!1,x.H)},
FH:function FH(d,e){this.a=d
this.b=e},
ax6:function ax6(d,e){this.a=d
this.b=e},
bc:function bc(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
I9:function I9(d,e){this.a=d
this.b=e},
dxi:function dxi(){},
axf:function axf(d,e,f){this.c=d
this.d=e
this.a=f},
axQ:function axQ(d,e,f){this.c=d
this.d=e
this.a=f},
bl9:function bl9(d,e){this.a=d
this.b=e},
dCY:function dCY(d){this.a=d},
dCX:function dCX(d){this.a=d},
qo:function qo(d,e,f){this.c=d
this.d=e
this.a=f},
bcw:function bcw(){},
Yt:function Yt(d,e){this.c=d
this.a=e},
aPy:function aPy(d,e){var _=this
_.d=$
_.ck$=d
_.au$=e
_.c=_.a=null},
cvl:function cvl(d){this.a=d},
apa:function apa(){},
e6G(d,e,f,g,h,i,j,k){return new B.aMR(f,j,k,i,g,h,d,null)},
e69(d,e,f){return new B.afm(d,f,e,null)},
atI:function atI(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aLS:function aLS(d,e,f){this.c=d
this.d=e
this.a=f},
aHg:function aHg(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.f=f
_.r=g
_.w=h
_.a=i},
agK:function agK(d,e,f){this.c=d
this.d=e
this.a=f},
aK9:function aK9(d,e,f){this.c=d
this.d=e
this.a=f},
aMR:function aMR(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.a=k},
aJg:function aJg(d,e,f){this.c=d
this.d=e
this.a=f},
aHU:function aHU(d,e,f){this.c=d
this.d=e
this.a=f},
afg:function afg(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
ahC:function ahC(d,e){this.c=d
this.a=e},
cfc:function cfc(d){this.a=d},
afm:function afm(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aJZ:function aJZ(d,e){this.c=d
this.a=e},
c3d:function c3d(){},
S_(d,e,f,g,h,i,j,k,l){return new B.aHV(g,h,l,j,f,k,i,e,d,null)},
ln(d,e,f,g,h){return new B.aHh(e,f,d,h,g,null)},
atG:function atG(d,e,f){this.c=d
this.d=e
this.a=f},
atH:function atH(d,e,f){this.c=d
this.d=e
this.a=f},
lp:function lp(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
aLV:function aLV(d,e){this.c=d
this.a=e},
agM:function agM(d,e){this.c=d
this.a=e},
aKc:function aKc(d,e){this.c=d
this.a=e},
an4:function an4(d,e){this.c=d
this.a=e},
aJi:function aJi(d,e){this.c=d
this.a=e},
aOt:function aOt(d,e){this.c=d
this.a=e},
aLU:function aLU(d,e){this.c=d
this.a=e},
afn:function afn(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
agL:function agL(d,e){this.c=d
this.a=e},
aKb:function aKb(d,e){this.c=d
this.a=e},
aOs:function aOs(d,e){this.c=d
this.a=e},
an3:function an3(d,e){this.c=d
this.a=e},
aJh:function aJh(d,e){this.c=d
this.a=e},
aHV:function aHV(d,e,f,g,h,i,j,k,l,m){var _=this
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
bZs:function bZs(d){this.a=d},
ai7:function ai7(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aW6:function aW6(d){this.a=d},
Lr:function Lr(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
SG:function SG(d,e){this.c=d
this.a=e},
cfj:function cfj(d){this.a=d},
aHh:function aHh(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
agB:function agB(d,e){this.c=d
this.a=e},
c3e:function c3e(){},
a_n:function a_n(d,e){this.a=d
this.b=e},
Rh:function Rh(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aUz:function aUz(d){var _=this
_.d=d
_.e=$
_.c=_.a=null},
do3:function do3(d){this.a=d},
do4:function do4(){},
do2:function do2(d,e){this.a=d
this.b=e},
do1:function do1(d,e){this.a=d
this.b=e},
aRz:function aRz(d,e,f){this.c=d
this.d=e
this.a=f},
aRB:function aRB(d,e,f){this.c=d
this.d=e
this.a=f},
aRA:function aRA(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
cyJ:function cyJ(d){this.a=d},
aMI:function aMI(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
M9:function M9(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aeT:function aeT(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
a0m:function a0m(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
eaW(d){var w=new A.aa(A.a(d.split("\n"),x.s),new B.dDV(),x.gQ).bE(0,new B.dDW())
return!w.gad(0)&&w.cG(0,new B.dDX())},
e0F(d){var w,v,u,t,s,r,q,p,o,n=d.h(0,"corNome"),m=A.n(n==null?"":n)
if(C.mx.V(0,m))w=m
else{n=C.QH.gbV(C.QH)
w=n.eB(n,new B.bi_(d),new B.bi0(d)).a}v=d.h(0,"tags")
u=A.a([],x.s)
t=new B.bi1(u)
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
eIx(d,e){return BD.GO(D.C.j(0.58),!0,"Fechar anota\xe7\xe3o do grifo",d,new B.dD2(e),new B.dD3(),D.kn,x.pe)},
dBh(d){var w,v,u,t,s,r,q,p=new A.es(""),o=A.a([],x.t)
for(w=d.length,v=!0,u=0;u<w;++u){t=d[u].toLowerCase()
s=C.cU_.h(0,t)
t=s==null?t:s
if(t.length===0)continue
r=A.T("[a-z0-9]",!0,!1,!1,!1)
if(!r.b.test(t)){if(!v){p.a+=" "
o.push(u)
v=!0}continue}p.a+=t
o.push(u)
v=!1}w=p.a
q=w.charCodeAt(0)==0?w:w
if(D.b.cK(q," ")){q=D.b.Z(q,0,q.length-1)
o.pop()}return new A.aQa(o,q)},
eGH(d,e){var w,v,u,t,s,r,q,p=A.a([],x.db)
for(w=A.T("[a-z0-9]+",!0,!1,!1,!1).iu(0,d),w=new A.o4(w.a,w.b,w.c),v=x.F;w.t();){u=w.d
t=(u==null?v.a(u):u).b
s=t[0]
s.toString
r=t.index
q=e[r]
p.push(new A.aQy(e[r+t[0].length-1]+1,q,s))}return p},
eOn(b0,b1,b2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8={},a9=S.U8(b0,b2)
if(a9.length===0||D.b.q(b1).length===0)return C.dGn
w=x.s
v=A.a([],w)
for(u=a9.length,t=0;t<a9.length;a9.length===u||(0,A.I)(a9),++t)v.push(B.a3H(a9[t].a))
s=B.dBh(b1).b
a8.a=null
for(u=J.aj(C.mx.gbW(C.mx));u.t();){r=u.gC(u)
q=A.T("\\b"+r+"\\b",!0,!1,!1,!1)
if(q.b.test(s)){a8.a=r
u=A.T("\\b(?:de|em|na cor|com a cor)?\\s*"+r+"\\b",!0,!1,!1,!1)
p=A.a6(s,u," ")
s=p
break}}u=D.b.cI(s,A.T("^(por favor )?(grifa|grifar|grife|marca|marcar|marque|destaca|destacar|destaque|sublinha|sublinhar) (o |a |esse |essa |este |esta )?(trecho |texto |parte )?(que diz |que fala )?",!0,!1,!1,!1),"")
r=A.T("\\s+",!0,!1,!1,!1)
s=D.b.q(A.a6(u,r," "))
if(s.length===0)return new B.Eo(C.lx,a8.a)
o=new B.dJT(a8,v)
n=new B.dJR(v)
m=A.T("^(?:do|desde o|desde a) (?:inicio|comeco) ate (.+)$",!0,!1,!1,!1).br(s)
if(m!=null){u=m.b[1]
u.toString
l=n.$1(D.b.q(u))
if(l!=null){w=l.a
return new B.Eo(o.$4(0,0,w[3],w[0]),a8.a)}}k=A.T("^de (.+?) ate (.+)$",!0,!1,!1,!1).br(s)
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
return new B.Eo(o.$4(v,w,u[3],u[0]),a8.a)}}h=n.$1(s)
if(h!=null){w=h.a
return new B.Eo(o.$4(w[2],w[1],w[3],w[0]),a8.a)}u=x.nn
g=A.G(new A.R(A.a(s.split(" "),w),new B.dJS(),u),u.i("J.E"))
for(f=-1,e=0,d=0,a0=0,a1=0;a1<v.length;++a1){a2=B.dBh(v[a1])
a3=B.eGH(a2.b,a2.a)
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
if(w)return new B.Eo(o.$4(f,e,f,d),a8.a)
return new B.Eo(C.lx,a8.a)},
a3H(d){var w=Ac.dWz(d,D.bP)
return new A.aa(w,new B.dNu(),A.a0(w).i("aa<1,c>")).hN(0)},
e8I(d){var w,v,u,t,s=new A.es("")
for(w=new A.abM(d.toLowerCase());w.t();){v=w.d
if(v>=768&&v<=879)continue
u=A.f4(v)
t=C.cXV.h(0,u)
if(t==null)t=u
s.a+=t}w=s.a
t=A.T("\\s+",!0,!1,!1,!1)
return D.b.q(A.a6(w.charCodeAt(0)==0?w:w,t," "))},
eP9(a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=B.e8I(a2),a0=d.length
if(a0===0)return C.PQ
w=A.a([],x.oG)
v=S.U8(a1,a3)
for(u=x.t,t=0;t<v.length;++t){s=B.a3H(v[t].a)
r=new A.es("")
q=A.a([],u)
p=A.a([],u)
for(o=new A.abM(s),n=0;o.t();n=l){m=A.f4(o.d)
l=n+m.length
k=D.b.q(m).length===0?" ":B.e8I(m)
j=k.length
if(j!==0){if(k===" "){i=r.a
i=i.length!==0&&D.b.cK(i.charCodeAt(0)==0?i:i," ")}else i=!1
if(!i){r.a+=k
for(h=0;h<j;++h){q.push(n)
p.push(l)}}}}o=r.a
g=o.charCodeAt(0)==0?o:o
for(o=g.length-a0,f=0;f<=o;){e=D.b.iA(g,d,f)
if(e<0)break
f=e+a0
w.push(new B.ayN(t,q[e],p[f-1]))}}return w},
dWA(a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=Ac.dWz(a0,a1),f=new A.aa(g,new B.dN9(),A.a0(g).i("aa<1,c>")).hN(0),e=A.a0(a2).i("R<1>"),d=A.G(new A.R(a2,new B.dNa(f),e),e.i("J.E"))
if(d.length===0)return g
w=A.a([],x.t)
for(e=g.length,v=0,u=0;u<g.length;g.length===e||(0,A.I)(g),++u){t=g[u].b
v+=(t==null?"":t).length
w.push(v)}s=new B.dNb(g)
r=new B.dNc()
e=f.length
t=A.dT([0,e],x.S)
t.v(0,w)
for(q=d.length,u=0;u<d.length;d.length===q||(0,A.I)(d),++u){p=d[u]
t.E(0,D.m.U(p.b,0,e))
t.E(0,D.m.U(p.c,0,e))}o=A.G(t,t.$ti.c)
D.c.ew(o)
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
else{t=C.mx.h(0,i.d)
if(t==null)t=C.Lw}t=s.$2(k,t)
n.push(new A.bm(e,h,h,D.a3,h,h,h,h,h,h,t))}return n},
eOg(d,e,f,g,h){var w,v,u,t,s,r,q,p=S.U8(d,f),o=p.length
if(o===0)return-1
if(o===1)return 0
o=h.length
if(o!==0){w=o-1
for(v=0;v<o;++v)if(g<h[v].a){w=v
break}u=(w+0.5)/o}else u=D.l.U(e,0,1)
o=A.a([],x.t)
for(t=p.length,s=0;s<p.length;p.length===t||(0,A.I)(p),++s)o.push(D.b.q(B.a3H(p[s].a)).length+8)
r=D.c.cf(o,0,new B.dJp())
for(t=p.length,q=0,v=0;v<t;++v){q+=o[v]
if(u<=q/r)return v}return t-1},
dDV:function dDV(){},
dDW:function dDW(){},
dDX:function dDX(){},
kg:function kg(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bi_:function bi_(d){this.a=d},
bi0:function bi0(d){this.a=d},
bi1:function bi1(d){this.a=d},
arr:function arr(d,e){this.a=d
this.b=e},
abC:function abC(d,e){this.a=d
this.b=e},
dD2:function dD2(d){this.a=d},
dD3:function dD3(){},
Op:function Op(d,e){this.c=d
this.a=e},
aht:function aht(d){var _=this
_.d=$
_.e=d
_.r=_.f=$
_.c=_.a=null},
ceO:function ceO(d){this.a=d},
ceP:function ceP(d,e){this.a=d
this.b=e},
ceT:function ceT(d){this.a=d},
ceU:function ceU(d,e){this.a=d
this.b=e},
ceS:function ceS(d,e){this.a=d
this.b=e},
ceV:function ceV(d,e){this.a=d
this.b=e},
ceR:function ceR(d,e){this.a=d
this.b=e},
ceQ:function ceQ(d){this.a=d},
ceW:function ceW(d){this.a=d},
ceX:function ceX(d){this.a=d},
ceY:function ceY(d,e){this.a=d
this.b=e},
ceZ:function ceZ(d,e){this.a=d
this.b=e},
cf_:function cf_(d){this.a=d},
cf0:function cf0(d,e){this.a=d
this.b=e},
Eo:function Eo(d,e){this.a=d
this.b=e},
dJT:function dJT(d,e){this.a=d
this.b=e},
dJR:function dJR(d){this.a=d},
dJS:function dJS(){},
dNu:function dNu(){},
ayN:function ayN(d,e,f){this.a=d
this.b=e
this.c=f},
dN9:function dN9(){},
dNa:function dNa(d){this.a=d},
dNb:function dNb(d){this.a=d},
dNc:function dNc(){},
dJp:function dJp(){},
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
ane:function ane(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.y=_.x=_.w=_.r=null
_.z=!1
_.Q=null
_.at=_.as=-1
_.c=_.a=null},
dtX:function dtX(d){this.a=d},
dtY:function dtY(){},
dtN:function dtN(d,e,f){this.a=d
this.b=e
this.c=f},
dtO:function dtO(d,e,f){this.a=d
this.b=e
this.c=f},
dtQ:function dtQ(d,e,f){this.a=d
this.b=e
this.c=f},
dtR:function dtR(d){this.a=d},
dtP:function dtP(d){this.a=d},
dtM:function dtM(){},
dtL:function dtL(d,e,f){this.a=d
this.b=e
this.c=f},
dtK:function dtK(d,e,f){this.a=d
this.b=e
this.c=f},
du2:function du2(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
du1:function du1(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dtZ:function dtZ(d){this.a=d},
du_:function du_(d){this.a=d},
du0:function du0(d){this.a=d},
dtW:function dtW(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dtT:function dtT(d){this.a=d},
dtU:function dtU(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dtS:function dtS(d){this.a=d},
dtV:function dtV(){},
a8b:function a8b(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aOz:function aOz(d,e,f){this.b=d
this.c=e
this.a=f},
csK:function csK(d,e){this.a=d
this.b=e},
v9(d,e){var w,v,u,t,s
for(w=e.length,v=J.P(d),u=0;u<e.length;e.length===w||(0,A.I)(e),++u){t=v.h(d,e[u])
s=typeof t=="string"?D.b.q(t):""
if(s.length!==0)return s}return""},
dUk(d,e,f){var w,v=x.s,u=B.v9(d,A.a(["imagem_url","imagem","midia_url"],v))
if(u.length===0){u=e.h(0,B.v9(d,A.a(["id","cena"],v)))
if(u==null)u=""}if(u.length===0){w=B.v9(d,A.a(["imagem_arquivo","arquivo"],v))
if(w.length!==0&&f.length!==0)u="aulas-artigo/"+f+"/"+w}return new B.Po(B.v9(d,A.a(["titulo","nome"],v)),B.v9(d,A.a(["narracao","texto","corpo","conteudo"],v)),B.v9(d,A.a(["destaque","trecho_artigo","trecho"],v)),A.nx(u),A.nx(B.v9(d,A.a(["audio_url","audio"],v))))},
eFm(d){var w,v,u,t,s,r=x.N,q=A.H(r,r)
if(x.j.b(d))for(r=J.aj(d),w=x.f,v=x.s;r.t();){u=r.gC(r)
if(w.b(u)){t=B.v9(u,A.a(["cena","id"],v))
s=B.v9(u,A.a(["url","imagem_url"],v))
if(t.length!==0&&s.length!==0)q.m(0,t,s)}}return q},
aYq(a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=a1
if(typeof a0=="string"&&D.b.q(a0).length!==0)try{a0=D.S.bx(0,a0,null)}catch(w){return C.lT}v=x.j
if(v.b(a0)){v=A.a([],x.A)
for(u=J.aj(a0),t=x.f;u.t();){s=u.gC(u)
if(t.b(s))v.push(B.dUk(s,D.cx,""))}u=x.iE
r=A.G(new A.R(v,new B.dA6(),u),u.i("J.E"))
return new B.zO("",r,"")}u=x.f
if(!u.b(a0))return C.lT
t=a0
q=x.s
p=B.v9(t,A.a(["lei_slug","slug"],q))
o=p.length!==0?p:a4
n=x.N
n=A.c9(a3,n,n)
m=J.P(t)
n.v(0,B.eFm(m.h(t,"imagens")))
l=A.nx(B.v9(t,A.a(["audio_url","audio"],q)))
for(k=["conteudo","aula_json","aula","aula_paginas"],j=k.length,i=0;i<j;++i){h=m.h(t,k[i])
if(u.b(h)||v.b(h)||typeof h=="string"){g=B.aYq(h,a2,n,o)
if(g.gnF()){f=B.v9(t,A.a(["titulo","nome"],q))
v=f.length!==0?f:g.a
u=l.length!==0?l:g.c
return new B.zO(v,g.b,u)}}}k=["cenas","paginas","etapas"]
j=k.length
i=0
for(;;){if(!(i<j)){e=null
break}d=k[i]
if(v.b(m.h(t,d))){e=m.h(t,d)
break}++i}m=A.a([],x.A)
if(v.b(e))for(v=J.aj(e);v.t();){s=v.gC(v)
if(u.b(s))m.push(B.dUk(s,n,o))}v=x.iE
r=A.G(new A.R(m,new B.dA7(),v),v.i("J.E"))
if(r.length===0&&B.v9(t,A.a(["narracao","texto","corpo"],q)).length!==0)r.push(B.dUk(t,n,o))
return new B.zO(B.v9(t,A.a(["titulo","nome"],q)),r,l)},
eJX(d,e){var w
if(D.b.q(d).toLowerCase()!=="cp")return""
w=A.b7(B.GE(e,!1),null)
if(w==null||w<1||w>10)return""
return"assets/aulas-artigo/cp/cp-art-"+A.n(w)+".json"},
eJC(d,e,f){var w,v,u=D.b.q(f).toLowerCase(),t=B.GE(d,e)
if(u.length===0||t.length===0)return A.dt(C.lT,x.T)
w=u+"|"+t
v=$.dxH.h(0,w)
if(v!=null)return A.dt(v,x.T)
return $.e81.bm(0,w,new B.dEM(u,t,w,d))},
eIl(d){var w
switch(d){case"cp":w=C.cDm
break
case"codigo-penal":w=C.cuO
break
default:w=A.a([d],x.s)
break}return w},
eIk(d){var w=A.b7(d,null)
if(w!=null&&w>=1&&w<=9)return A.a([d,A.n(w)+"\xba"],x.s)
return A.a([d],x.s)},
TK(d,e){return B.eCY(d,e)},
eCY(d,e){var w=0,v=A.l(x.T),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$TK=A.h(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:t=4
j=$.b_().b
j===$&&A.f()
w=7
return A.b(j.a0("aulas_artigo").iI(0).j3("lei_slug",B.eIl(d)).j3("artigo_numero",B.eIk(e)).a9("ativo",!0).bB(1).eD().aF(0,D.fa),$async$TK)
case 7:r=a1
w=r!=null?8:9
break
case 8:q=B.aYq(r,"supabase",D.cx,"")
w=q.gnF()?10:11
break
case 10:$.dxH.m(0,d+"|"+e,q)
w=12
return A.b(A.D6("aulas_artigo/"+d+"/"+e,r),$async$TK)
case 12:u=q
w=1
break
case 11:case 9:t=2
w=6
break
case 4:t=3
g=s.pop()
p=A.a1(g)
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
return A.b(j.a0("artigo_estudo_conteudo").iI(0).a9("lei_slug",d).a9("artigo_numero",e).a9("ativo",!0).eD().aF(0,D.fa),$async$TK)
case 17:n=a1
if(n==null){u=C.lT
w=1
break}m=B.aYq(n,"supabase",D.cx,"")
if(!m.gnF()){u=C.lT
w=1
break}$.dxH.m(0,d+"|"+e,m)
w=18
return A.b(A.D6("aulas_artigo/"+d+"/"+e,n),$async$TK)
case 18:u=m
w=1
break
t=2
w=16
break
case 14:t=13
f=s.pop()
l=A.a1(f)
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
return A.k($async$TK,v)},
aY5(d,e){var w=0,v=A.l(x.T),u,t=2,s=[],r,q,p,o,n
var $async$aY5=A.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:o=B.eJX(d,e)
if(J.aq(o)===0){u=C.lT
w=1
break}t=4
w=7
return A.b($.p9().ww(o),$async$aY5)
case 7:r=g
q=B.aYq(r,"local",D.cx,"")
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
return A.k($async$aY5,v)},
Po:function Po(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
zO:function zO(d,e,f){this.a=d
this.b=e
this.c=f},
b3g:function b3g(){},
dA6:function dA6(){},
dA7:function dA7(){},
dEM:function dEM(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
QN:function QN(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.r=g
_.a=h},
alT:function alT(d){var _=this
_.d=d
_.e=null
_.f=!0
_.r=0
_.c=_.a=null},
cN9:function cN9(d){this.a=d},
cNa:function cNa(d,e){this.a=d
this.b=e},
cNb:function cNb(){},
cNc:function cNc(d,e){this.a=d
this.b=e},
cNd:function cNd(d){this.a=d},
cNe:function cNe(d){this.a=d},
cNf:function cNf(d){this.a=d},
cNh:function cNh(d){this.a=d},
cNj:function cNj(d){this.a=d},
cNg:function cNg(d,e){this.a=d
this.b=e},
cNi:function cNi(d,e,f){this.a=d
this.b=e
this.c=f},
I5:function I5(d,e,f){this.a=d
this.b=e
this.c=f},
Rm:function Rm(d,e,f){this.c=d
this.d=e
this.a=f},
aUJ:function aUJ(){this.c=this.a=null},
dsT:function dsT(d){this.a=d},
dsU:function dsU(d){this.a=d},
b_n(d,e,f){return B.eSF(d,e,f)},
eSF(d,e,f){var w=0,v=A.l(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h
var $async$b_n=A.h(function(g,a0){if(g===1){s.push(a0)
w=t}for(;;)switch(w){case 0:j=Z.mQ()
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
n=F.dNr(e.c)
m=n.length<=140?n:D.b.Z(n,0,140)
l=x.N
w=10
return A.b(o.hc(A.a5(["user_id",r,"tabela_codigo",i,"numero_artigo",q,"conteudo_preview",m,"artigo_id",i+"::"+A.n(q)],l,l),"user_id,tabela_codigo,numero_artigo"),$async$b_n)
case 10:w=8
break
case 9:w=11
return A.b(j.a0("artigos_favoritos").hj(0).a9("user_id",r).a9("tabela_codigo",i).a9("numero_artigo",q),$async$b_n)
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
return A.k($async$b_n,v)},
dDT(d,e){return B.eJ_(d,e)},
eJ_(d,e){var w=0,v=A.l(x.fU),u,t=2,s=[],r,q,p,o,n,m,l
var $async$dDT=A.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:n=Z.mQ()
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
return A.b(m.a9("numero_artigo",D.b.q(A.a6(e.a,"Art.",""))).eD(),$async$dDT)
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
return A.k($async$dDT,v)},
dDU(d,e){return B.eJ0(d,e)},
eJ0(d,e){var w=0,v=A.l(x.fU),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$dDU=A.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:m=Z.mQ()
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
return A.b(l.a9("numero_artigo",D.b.q(A.a6(e.a,"Art.",""))).eD(),$async$dDU)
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
return A.k($async$dDU,v)},
a3E(d,e,f){return B.eSG(d,e,f)},
eSG(a4,a5,a6){var w=0,v=A.l(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$a3E=A.h(function(a7,a8){if(a7===1){s.push(a8)
w=t}for(;;)switch(w){case 0:a1=Z.mQ()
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
return A.b(a1.a0("artigos_grifos").aD(0,"highlights").a9("user_id",r).a9("tabela_codigo",a2).a9("numero_artigo",q).eD(),$async$a3E)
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
J.e9(i,n.h(a6,j).aps())
J.be(k,i)}J.e9(k,l)
h=k
w=J.aq(h)===0?8:10
break
case 8:w=11
return A.b(a1.a0("artigos_grifos").hj(0).a9("user_id",r).a9("tabela_codigo",a2).a9("numero_artigo",q),$async$a3E)
case 11:w=9
break
case 10:w=12
return A.b(a1.a0("artigos_grifos").hc(A.a5(["user_id",r,"tabela_codigo",a2,"numero_artigo",q,"artigo_id",a2+"::"+A.n(q),"highlights",h,"updated_at",new A.aL(Date.now(),0,!1).cS().c4()],f,x.K),"user_id,tabela_codigo,numero_artigo"),$async$a3E)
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
return A.k($async$a3E,v)},
dJl(d,e){return B.eOf(d,e)},
eOf(d,e){var w=0,v=A.l(x.iq),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$dJl=A.h(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:h=Z.mQ()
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
return A.b(g.a9("numero_artigo",D.b.q(A.a6(e.a,"Art.",""))).eD(),$async$dJl)
case 7:q=a1
g=q
p=g==null?null:J.w(g,"highlights")
if(!x.j.b(p)){u=C.lx
w=1
break}o=A.a([],x.Z)
for(g=J.aj(p),l=x.f,k=x.N,j=x.z;g.t();){n=g.gC(g)
if(l.b(n))J.be(o,B.e0F(A.bQ(n,k,j)))}o=o
g=A.a0(o).i("R<1>")
o=A.G(new A.R(o,new B.dJm(),g),g.i("J.E"))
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
return A.k($async$dJl,v)},
dJm:function dJm(){},
e9Q(d,e,f){var w,v,u,t,s,r,q,p
if(f)for(w=[d.toLowerCase(),e.toLowerCase()],v=w.length,u=0;u<v;++u)if(C.ali.V(0,w[u]))return"constituicao/cf88-adct"
for(w=[d.toLowerCase(),e.toLowerCase()],v=w.length,u=0;u<v;++u){t=w[u]
s=C.ali.h(0,t)
if(s!=null)return"constituicao/"+s
r=C.cUU.h(0,t)
if(r!=null)return"codigos/"+r
q=C.d0S.h(0,t)
if(q!=null)return"estatutos/"+q
p=C.cTO.h(0,t)
if(p!=null)return"leis/"+p}return null},
e8d(d){var w,v,u,t=null,s=A.a6(d,"\xba",""),r=A.h2(A.a6(s,"\xb0",""),A.T("(\\d)\\.(\\d)",!0,!1,!1,!1),new B.dy2(),t),q=A.T("(?:art(?:igo)?\\.?\\s*)?(\\d+)(?:\\s*[-\u2013\u2014]\\s*([A-Za-z]))?",!1,!1,!1,!1).br(r)
if(q==null)return t
s=q.b
w=s[1]
v=A.b7(w==null?"":w,t)
if(v==null||v<=0)return t
u=s[2]
s=u==null||u.length===0
w=A.n(v)
return s?w:w+"-"+u.toLowerCase()},
eDy(d){var w,v,u,t,s,r=null,q=A.jA(d),p=q==null?r:q.geJ(q)
q=D.c.gal((p==null?d:p).split("/"))
w=A.T("\\.(mp3|wav|m4a|ogg)$",!0,!1,!1,!1)
v=A.a6(q.toLowerCase(),w,"")
q=A.T("_\\d{10,}$",!0,!1,!1,!1)
v=A.h2(A.a6(v,q,""),A.T("(\\d)\\.(\\d)",!0,!1,!1,!1),new B.dy1(),r)
u=A.T("(?:art(?:igo)?)?[\\s_.-]*(\\d+)(?:[\\s_.-]*([a-z]))?(?:\\b|_|$)",!0,!1,!1,!1).br(v)
if(u==null)return r
q=u.b
w=q[1]
t=A.b7(w==null?"":w,r)
if(t==null||t<=0)return r
s=q[2]
q=s==null||s.length===0
w=A.n(t)
return q?w:w+"-"+s},
eTv(d,e,f,g){var w,v,u,t=B.e9Q(e,g,d),s=B.e8d(f)
if(t==null||s==null)return null
w=s.split("-")
v=A.eW(D.c.gN(w),null,null)
u=w.length>1?"-"+w[1].toUpperCase():""
return"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/narracoes/"+t+"/"+("Art.%20"+D.b.aN(D.m.n(v),4,"0")+u+".mp3")},
eQD(d,e,f,g,h){var w,v=A.lt(f),u=B.e8d(g),t=B.e9Q(e,h,d),s=A.jA(v),r=s==null?null:s.geJ(s)
if(r==null)r=""
w=t==null||D.b.k(r,"/narracoes/"+t+"/")
if((D.b.O(v,"https://")||D.b.O(v,"http://"))&&!D.b.k(v,"izspjvegxdfgkgibpyst.supabase.co")&&u!=null&&B.eDy(v)===u&&w)return v
return B.eTv(d,e,g,h)},
dy2:function dy2(){},
dy1:function dy1(){},
eBF(){return A.dX("artigo_praticar_cp","")},
ZT:function ZT(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
bMH:function bMH(d){this.a=d},
ZX:function ZX(d,e){this.c=d
this.a=e},
bNY:function bNY(d){this.a=d},
ewX(d,e,f,g){return new B.KM(f,g,e,d,null)},
evV(d,e,f){return new B.K0(f,d,e,null)},
B6:function B6(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
Lt:function Lt(d){this.a=d},
aHk:function aHk(d,e){var _=this
_.d=$
_.ck$=d
_.au$=e
_.c=_.a=null},
KM:function KM(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
amF:function amF(d,e,f,g,h){var _=this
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
df_:function df_(d){this.a=d},
deZ:function deZ(d){this.a=d},
def:function def(){},
deg:function deg(){},
de3:function de3(d,e){this.a=d
this.b=e},
dec:function dec(d){this.a=d},
ded:function ded(d,e){this.a=d
this.b=e},
dee:function dee(d){this.a=d},
de5:function de5(){},
de4:function de4(d,e){this.a=d
this.b=e},
dew:function dew(d,e){this.a=d
this.b=e},
deE:function deE(d){this.a=d},
det:function det(){},
des:function des(d){this.a=d},
den:function den(d,e){this.a=d
this.b=e},
deo:function deo(d,e){this.a=d
this.b=e},
deq:function deq(d){this.a=d},
dep:function dep(d,e){this.a=d
this.b=e},
der:function der(d){this.a=d},
deu:function deu(){},
dev:function dev(d){this.a=d},
dem:function dem(d){this.a=d},
del:function del(d){this.a=d},
dek:function dek(d,e){this.a=d
this.b=e},
deh:function deh(d){this.a=d},
dei:function dei(d){this.a=d},
dej:function dej(d,e){this.a=d
this.b=e},
deB:function deB(d){this.a=d},
deA:function deA(d,e){this.a=d
this.b=e},
deC:function deC(d,e){this.a=d
this.b=e},
dez:function dez(d,e){this.a=d
this.b=e},
deD:function deD(d){this.a=d},
dey:function dey(d,e){this.a=d
this.b=e},
dex:function dex(){},
de7:function de7(d){this.a=d},
de8:function de8(d){this.a=d},
de9:function de9(d){this.a=d},
dea:function dea(d){this.a=d},
deb:function deb(d){this.a=d},
de6:function de6(d){this.a=d},
deJ:function deJ(d){this.a=d},
deK:function deK(d){this.a=d},
deI:function deI(d){this.a=d},
deL:function deL(d){this.a=d},
deH:function deH(d){this.a=d},
deR:function deR(d){this.a=d},
deS:function deS(d){this.a=d},
deT:function deT(d){this.a=d},
deG:function deG(d,e){this.a=d
this.b=e},
deU:function deU(d){this.a=d},
deV:function deV(d){this.a=d},
deW:function deW(d){this.a=d},
deX:function deX(d){this.a=d},
deY:function deY(d){this.a=d},
deM:function deM(d){this.a=d},
deF:function deF(d,e){this.a=d
this.b=e},
deN:function deN(d){this.a=d},
deO:function deO(d){this.a=d},
deP:function deP(d){this.a=d},
deQ:function deQ(d){this.a=d},
K0:function K0(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
alN:function alN(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
cHp:function cHp(d){this.a=d},
cHq:function cHq(){},
cH6:function cH6(d){this.a=d},
cH7:function cH7(d,e){this.a=d
this.b=e},
cH8:function cH8(d){this.a=d},
cHd:function cHd(){},
cGU:function cGU(d,e){this.a=d
this.b=e},
cGa:function cGa(d){this.a=d},
cGb:function cGb(d){this.a=d},
cHr:function cHr(d){this.a=d},
cHc:function cHc(d,e){this.a=d
this.b=e},
cHv:function cHv(d,e){this.a=d
this.b=e},
cHy:function cHy(d){this.a=d},
cGV:function cGV(d,e){this.a=d
this.b=e},
cGW:function cGW(d){this.a=d},
cHX:function cHX(d){this.a=d},
cHb:function cHb(d,e){this.a=d
this.b=e},
cHg:function cHg(d){this.a=d},
cHf:function cHf(){},
cHh:function cHh(d,e,f){this.a=d
this.b=e
this.c=f},
cHe:function cHe(){},
cHi:function cHi(d,e,f){this.a=d
this.b=e
this.c=f},
cHj:function cHj(d,e){this.a=d
this.b=e},
cHk:function cHk(d,e){this.a=d
this.b=e},
cHn:function cHn(d,e){this.a=d
this.b=e},
cHl:function cHl(d){this.a=d},
cHm:function cHm(d,e){this.a=d
this.b=e},
cHo:function cHo(d,e){this.a=d
this.b=e},
cGt:function cGt(d,e){this.a=d
this.b=e},
cGj:function cGj(d){this.a=d},
cGk:function cGk(d,e,f){this.a=d
this.b=e
this.c=f},
cGl:function cGl(d,e){this.a=d
this.b=e},
cGi:function cGi(d){this.a=d},
cGm:function cGm(d,e){this.a=d
this.b=e},
cGh:function cGh(d){this.a=d},
cGn:function cGn(d,e){this.a=d
this.b=e},
cGo:function cGo(d,e){this.a=d
this.b=e},
cGg:function cGg(d){this.a=d},
cGp:function cGp(d,e){this.a=d
this.b=e},
cGf:function cGf(d){this.a=d},
cGc:function cGc(){},
cGq:function cGq(d,e){this.a=d
this.b=e},
cGe:function cGe(d){this.a=d},
cGr:function cGr(d,e){this.a=d
this.b=e},
cGd:function cGd(d){this.a=d},
cGs:function cGs(d,e){this.a=d
this.b=e},
cGS:function cGS(d){this.a=d},
cGT:function cGT(d){this.a=d},
cGO:function cGO(d){this.a=d},
cGP:function cGP(d,e){this.a=d
this.b=e},
cGN:function cGN(){},
cGQ:function cGQ(d,e){this.a=d
this.b=e},
cGM:function cGM(){},
cGR:function cGR(d,e){this.a=d
this.b=e},
cGL:function cGL(d){this.a=d},
cHw:function cHw(d){this.a=d},
cHz:function cHz(d,e){this.a=d
this.b=e},
cGu:function cGu(d,e){this.a=d
this.b=e},
cGv:function cGv(d,e){this.a=d
this.b=e},
cHt:function cHt(d){this.a=d},
cHu:function cHu(){},
cH9:function cH9(d,e,f){this.a=d
this.b=e
this.c=f},
cHa:function cHa(d,e,f){this.a=d
this.b=e
this.c=f},
cH_:function cH_(d){this.a=d},
cH0:function cH0(d){this.a=d},
cH3:function cH3(d){this.a=d},
cGX:function cGX(d,e){this.a=d
this.b=e},
cH2:function cH2(d){this.a=d},
cGY:function cGY(d,e){this.a=d
this.b=e},
cH1:function cH1(d){this.a=d},
cGZ:function cGZ(d){this.a=d},
cH4:function cH4(d){this.a=d},
cH5:function cH5(d){this.a=d},
cHx:function cHx(d,e){this.a=d
this.b=e},
cHs:function cHs(d){this.a=d},
cGK:function cGK(d,e,f){this.a=d
this.b=e
this.c=f},
cGB:function cGB(d,e){this.a=d
this.b=e},
cGA:function cGA(d){this.a=d},
cGC:function cGC(d,e){this.a=d
this.b=e},
cGD:function cGD(d,e){this.a=d
this.b=e},
cGz:function cGz(d,e){this.a=d
this.b=e},
cGE:function cGE(){},
cGF:function cGF(d,e,f){this.a=d
this.b=e
this.c=f},
cGy:function cGy(d,e){this.a=d
this.b=e},
cGG:function cGG(d,e,f){this.a=d
this.b=e
this.c=f},
cGx:function cGx(d){this.a=d},
cGH:function cGH(){},
cGI:function cGI(d,e,f){this.a=d
this.b=e
this.c=f},
cGw:function cGw(d){this.a=d},
cGJ:function cGJ(d,e){this.a=d
this.b=e},
cHI:function cHI(d){this.a=d},
cHH:function cHH(d,e){this.a=d
this.b=e},
cHJ:function cHJ(d){this.a=d},
cHG:function cHG(d){this.a=d},
cHK:function cHK(d){this.a=d},
cHP:function cHP(d,e){this.a=d
this.b=e},
cHF:function cHF(d,e){this.a=d
this.b=e},
cHQ:function cHQ(d){this.a=d},
cHR:function cHR(d){this.a=d},
cHS:function cHS(d){this.a=d},
cHE:function cHE(d){this.a=d},
cHW:function cHW(d){this.a=d},
cHD:function cHD(d){this.a=d},
cHT:function cHT(d){this.a=d},
cHU:function cHU(d){this.a=d},
cHV:function cHV(d){this.a=d},
cHL:function cHL(d){this.a=d},
cHM:function cHM(d){this.a=d},
cHN:function cHN(d){this.a=d},
cHC:function cHC(d){this.a=d},
cHO:function cHO(d,e){this.a=d
this.b=e},
cHA:function cHA(d,e){this.a=d
this.b=e},
cHB:function cHB(d){this.a=d},
QM:function QM(d,e,f){this.c=d
this.d=e
this.a=f},
aTP:function aTP(){this.c=this.a=null},
cNk:function cNk(d){this.a=d},
cNl:function cNl(d,e,f){this.a=d
this.b=e
this.c=f},
aok:function aok(){},
aw0:function aw0(d,e){this.c=d
this.a=e},
e5K(d){var w,v,u,t,s,r,q,p,o,n=d.h(0,"videoId")
if(n==null)n=d.h(0,"video_id")
w=B.Mm(n==null?d.h(0,"id"):n)
n=d.h(0,"thumb")
if(n==null)n=d.h(0,"thumbnail")
v=B.Mm(n==null?d.h(0,"capa"):n)
u=d.h(0,"thumbnails")
if(v.length===0&&x.f.b(u))for(n=x.f,t=J.P(u),s=0;s<3;++s){r=t.h(u,C.cxt[s])
if(n.b(r)){q=J.w(r,"url")
q=q==null?null:D.b.q(J.a3(q))
q=(q==null?"":q).length!==0}else q=!1
if(q){n=J.w(r,"url")
v=n==null?null:D.b.q(J.a3(n))
if(v==null)v=""
break}}n=d.h(0,"titulo")
if(n==null)n=d.h(0,"title")
n=B.dTI(B.Mm(n==null?d.h(0,"nome"):n))
t=d.h(0,"canal")
if(t==null)t=d.h(0,"channelTitle")
t=B.dTI(B.Mm(t==null?d.h(0,"channel"):t))
q=d.h(0,"duracaoSegundos")
if(q==null)q=d.h(0,"duracao_segundos")
q=B.e9a(q==null?d.h(0,"duracao"):q)
p=d.h(0,"publicadoEm")
p=A.en(B.Mm(p==null?d.h(0,"publishedAt"):p))
o=d.h(0,"visualizacoes")
if(o==null)o=d.h(0,"viewCount")
return new B.mJ(w,n,t,v,q,p,B.e9a(o==null?d.h(0,"views"):o))},
Mm(d){var w=d==null?null:D.b.q(J.a3(d))
return w==null?"":w},
e9a(d){var w,v
if(typeof d=="number")return D.l.a8(d)
w=B.Mm(d)
v=A.T("[^0-9-]",!0,!1,!1,!1)
w=A.b7(A.a6(w,v,""),null)
return w==null?0:w},
dTI(d){var w,v=A.a6(d,"&quot;",'"')
v=A.a6(v,"&#39;","'")
v=A.a6(v,"&apos;","'")
v=A.a6(v,"&lt;","<")
v=A.a6(v,"&gt;",">")
v=A.a6(v,"&amp;","&")
w=A.T("\\s+",!0,!1,!1,!1)
return D.b.q(A.a6(v,w," "))},
a3w(d){var w,v={}
v.a=d.toLowerCase()
C.cVr.aV(0,new B.dKS(v))
v=v.a
w=A.T("[^a-z0-9]+",!0,!1,!1,!1)
v=A.a6(v,w," ")
w=A.T("\\s+",!0,!1,!1,!1)
return D.b.q(A.a6(v,w," "))},
aqQ(d,e){var w,v,u,t,s=A.au(x.N),r=A.a([],x.s)
for(w=B.a3w(d).split(" "),v=w.length,u=0;u<v;++u){t=w[u]
if(t.length<3||C.dL0.k(0,t))continue
if(s.E(0,t))r.push(t)
if(r.length>=e)break}return r},
aq1(d){var w=B.dTI(d),v=A.T("\\s+",!0,!1,!1,!1)
w=A.a6(w,v," ")
v=A.T("^[.\\-\u2013\u2014:;,\\s]+|[.\\-\u2013\u2014:;,\\s]+$",!0,!1,!1,!1)
return D.b.q(A.a6(w,v,""))},
dWa(d,e,f,g,h,i){var w,v,u,t,s,r,q,p=B.a3w(d.b),o=B.a3w(d.c),n=B.a3w(i),m=n.length>=5&&D.b.k(p,n)?45:0
for(w=B.aqQ(e,8),v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u]
if(A.ds(p,t,0))m+=9
if(A.ds(o,t,0))m+=2}w=A.T("\\d+",!0,!1,!1,!1).br(g)
s=w==null?null:w.b[0]
if(s==null)s=""
if(s.length!==0){w=A.T("(^| )(art|artigo) ?"+s+"( |$)",!0,!1,!1,!1)
w=w.b.test(p)}else w=!1
if(w)m+=28
r=B.a3w(f)
if(r.length>=5&&D.b.k(p,r))m+=16
q=B.a3w(h)
if(q.length>=2){w=A.T("(^| )"+A.GN(q)+"( |$)",!0,!1,!1,!1)
w=w.b.test(p)}else w=!1
if(w)m+=8
if(D.b.k(p,"videoaula")||D.b.k(p,"aula"))m+=5
w=d.e
if(w>=180)m+=6
if(w>0&&w<60)m-=25
w=d.r
if(w>=1e5)m+=4
return w>=1e4?m+2:m},
eei(d,e,f,g,h,i,j){var w,v,u,t,s,r=x.eg,q=A.H(x.N,r)
for(w=J.aj(d);w.t();){v=w.gC(w)
u=v.a
if(u.length===0||v.b.length===0)continue
q.bm(0,u,new B.dMO(v))}w=q.$ti.i("bp<2>")
w=A.G(new A.bp(q,w),w.i("J.E"))
w=new A.rS(w,A.a0(w).i("rS<1>"))
t=w.gbV(w).bo(0)
D.c.b9(t,new B.dMP(e,g,f,i,j))
w=A.a([],x.R)
for(v=t.length,s=0;s<t.length;t.length===v||(0,A.I)(t),++s){u=t[s].b
if(B.dWa(u,e,f,g,i,j)>=h)w.push(u)}return A.c3(w,0,A.cx(3,"count",x.S),r).hQ(0,!1)},
e8y(){var w,v
try{w=$.b_().b
w===$&&A.f()
return w}catch(v){return null}},
e8e(d){var w,v,u,t
for(w=new A.jI(B.a3w(d)),v=x.gS,w=new A.bi(w,w.gD(0),v.i("bi<b0.E>")),v=v.i("b0.E"),u=2166136261;w.t();){t=w.d
u=((u^(t==null?v.a(t):t))>>>0)*16777619>>>0}return"videoaula_artigo_"+D.m.mM(u,16)},
dAh(d){return B.eG6(d)},
eG6(a0){var w=0,v=A.l(x.ju),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$dAh=A.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bl(),$async$dAh)
case 7:r=a2
i=B.e8e(a0)
q=A.bh(J.w(r.a,i))
if(q==null||q.length===0){u=null
w=1
break}p=D.S.bx(0,q,null)
i=x.f
if(!i.b(p)){u=null
w=1
break}o=A.en(B.Mm(J.w(p,"salvoEm")))
n=B.Mm(J.w(p,"fonte"))
m=J.A(n,"youtube_api")?D.M7:D.a_2
if(o==null||new A.aL(Date.now(),0,!1).d1(o).a>m.a){u=null
w=1
break}l=A.a([],x.R)
k=J.w(p,"videos")
if(x.j.b(k))for(h=J.aj(k),g=x.N,f=x.z;h.t();){j=h.gC(h)
if(i.b(j))J.be(l,B.e5K(A.bQ(j,g,f)))}if(J.aq(l)===0){u=null
w=1
break}i=l
i=A.c3(i,0,A.cx(3,"count",x.S),A.a0(i).c).hQ(0,!1)
h=J.aq(n)===0?"catalogo":n
g=B.Mm(J.w(p,"aviso"))
u=new B.Q5(i,a0,h,g)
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
return A.k($async$dAh,v)},
aq6(d){return B.eHu(d)},
eHu(d){var w=0,v=A.l(x.H),u=1,t=[],s,r,q,p,o,n,m,l,k,j
var $async$aq6=A.h(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.bl(),$async$aq6)
case 6:s=f
p=B.e8e(d.b)
o=new A.aL(Date.now(),0,!1).c4()
r=A.a([],x.c)
for(n=d.a,m=n.length,l=0;l<n.length;n.length===m||(0,A.I)(n),++l){q=n[l]
J.be(r,q.aE())}w=7
return A.b(s.aQ("String",p,D.S.bi(A.a5(["salvoEm",o,"fonte",d.c,"aviso",d.d,"videos",r],x.N,x.K),null)),$async$aq6)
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
return A.k($async$aq6,v)},
eIm(d){var w,v,u,t,s,r,q,p,o=d
if(typeof o=="string")try{o=D.S.bx(0,o,null)}catch(w){return C.pj}v=x.f
u=v.b(o)?J.w(o,"videos"):o
if(!x.j.b(u))return C.pj
t=A.a([],x.R)
for(s=J.aj(u),r=x.N,q=x.z;s.t();){p=s.gC(s)
if(v.b(p))t.push(B.e5K(A.bQ(p,r,q)))}v=x.ci
v=A.G(new A.R(t,new B.dCz(),v),v.i("J.E"))
return v},
dxB(d,e,f,g,h,i){var w=0,v=A.l(x.L),u,t,s,r,q,p,o
var $async$dxB=A.h(function(j,k){if(j===1)return A.i(k,v)
for(;;)switch(w){case 0:r=B.e8y()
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
return A.b(q.kc("videoaula-artigo-youtube",A.a5(["leiNome",f,"siglaLei",h,"numeroArtigo",g,"tituloArtigo",i,"capitulo",d,"consulta",e,"limite",3],t,x.K),s).aF(0,D.CT),$async$dxB)
case 3:u=o.eIm(k.a)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dxB,v)},
eI_(d){var w,v=A.T("[^A-Za-z\xc0-\xd6\xd8-\xf6\xf8-\xff0-9 ]",!0,!1,!1,!1)
v=A.a6(d,v," ")
w=A.T("\\s+",!0,!1,!1,!1)
return D.b.q(A.a6(v,w," "))},
dxw(d,e){var w=0,v=A.l(x.L),u,t,s,r,q,p,o,n,m,l
var $async$dxw=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:l=B.e8y()
if(l==null){u=C.pj
w=1
break}t=x.N
s=A.ck(B.aqQ(e,5),t)
s.v(0,B.aqQ(d,5))
r=A.N(s).i("kq<1,c>")
q=r.i("R<J.E>")
p=A.kC(new A.R(new A.kq(s,B.eTG(),r),new B.dxx(),q),5,q.i("J.E"))
if(!p.gS(0).t()){u=C.pj
w=1
break}o=new B.dxz(l,A.eZ(p,new B.dxy(),A.N(p).i("J.E"),t).a3(0,","))
t=A.a([],x.lE)
for(n=0;n<4;++n)t.push(o.$1(W.pb[n]))
w=3
return A.b(A.eD(t,!1,x.L),$async$dxw)
case 3:m=g
t=A.a([],x.R)
for(s=J.aj(m);s.t();)D.c.v(t,s.gC(s))
u=t
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dxw,v)},
dxA(){var w=0,v=A.l(x.L),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h
var $async$dxA=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b($.p9().ww("assets/videoaulas/catalogo_reserva.json"),$async$dxA)
case 7:r=e
q=D.S.bx(0,r,null)
if(!x.j.b(q)){u=C.pj
w=1
break}p=A.a([],x.R)
for(n=J.aj(q),m=x.f,l=x.N,k=x.z;n.t();){o=n.gC(n)
if(m.b(o)){j=V.b3h("",A.bQ(o,l,k))
J.be(p,new B.mJ(j.c,j.d,j.r,j.f,j.z,null,0))}}u=p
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
return A.k($async$dxA,v)},
Mp(d,e,f,g,h,i,j){return B.eJS(d,e,f,g,h,i,j)},
eJS(a5,a6,a7,a8,a9,b0,b1){var w=0,v=A.l(x.ip),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$Mp=A.h(function(b2,b3){if(b2===1){s.push(b3)
w=t}for(;;)switch(w){case 0:a3=B.aq1(b1)
if(a3.length===0||B.aqQ(a3,8).length===0)a3=B.aq1(a5)
if(a3.length===0||B.aqQ(a3,8).length===0)a3=D.c.a3(B.aqQ(b0,6)," ")
k=B.aq1(a8)
j=B.aq1(a7.length!==0?a7:a9)
i=A.a([],x.s)
if(k.length!==0)i.push(k)
if(j.length!==0)i.push(j)
if(a3.length!==0)i.push(a3)
i.push("videoaula")
i=D.c.a3(i," ")
h=A.T("\\s+",!0,!1,!1,!1)
r=D.b.q(A.a6(i,h," "))
w=!a6?3:4
break
case 3:w=5
return A.b(B.dAh(r),$async$Mp)
case 5:g=b3
if(g!=null){u=g
w=1
break}case 4:q=null
t=7
w=10
return A.b(B.dxB(a5,r,a7,a8,a9,b1),$async$Mp)
case 10:p=b3
o=B.eei(p,r,a7,a8,-1000,a9,b1)
w=J.aq(o)!==0?11:12
break
case 11:n=new B.Q5(o,r,"youtube_api","")
w=13
return A.b(B.aq6(n),$async$Mp)
case 13:u=n
w=1
break
case 12:t=2
w=9
break
case 7:t=6
a4=s.pop()
m=A.a1(a4)
l=A.ak(a4)
q=m
w=9
break
case 6:w=2
break
case 9:e=B.dxw(r,b1)
d=B.dxA()
w=14
return A.b(e,$async$Mp)
case 14:a0=b3
w=15
return A.b(d,$async$Mp)
case 15:a1=b3
i=A.G(a0,x.eg)
D.c.v(i,a1)
a2=B.eei(i,r,a7,a8,12,a9,b1)
w=a2.length!==0?16:17
break
case 16:i=q==null?"Op\xe7\xf5es do cat\xe1logo de Videoaulas para este tema.":"A busca ao vivo do YouTube ainda n\xe3o respondeu. Mostrando o cat\xe1logo de Videoaulas deste tema."
n=new B.Q5(a2,r,"catalogo",i)
w=18
return A.b(B.aq6(n),$async$Mp)
case 18:u=n
w=1
break
case 17:throw A.y(C.aNm)
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Mp,v)},
mJ:function mJ(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
Q5:function Q5(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aea:function aea(){},
dKS:function dKS(d){this.a=d},
dMO:function dMO(d){this.a=d},
dMP:function dMP(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dCz:function dCz(){},
dxx:function dxx(){},
dxy:function dxy(){},
dxz:function dxz(d,e){this.a=d
this.b=e},
Rl:function Rl(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aUI:function aUI(){var _=this
_.e=_.d=null
_.f=!0
_.r=0
_.c=_.a=null},
ds2:function ds2(d){this.a=d},
ds3:function ds3(d,e){this.a=d
this.b=e},
ds4:function ds4(d,e){this.a=d
this.b=e},
ds_:function ds_(d){this.a=d},
ds1:function ds1(d,e){this.a=d
this.b=e},
ds0:function ds0(){},
ds5:function ds5(d){this.a=d},
ds6:function ds6(d){this.a=d},
ds7:function ds7(d){this.a=d},
ds8:function ds8(d){this.a=d},
Bt:function Bt(){},
aly:function aly(d){var _=this
_.d=null
_.e=$
_.c=_.a=null
_.$ti=d},
cD6:function cD6(d){this.a=d},
cD5:function cD5(d,e){this.a=d
this.b=e},
cD8:function cD8(d){this.a=d},
cD3:function cD3(d,e,f){this.a=d
this.b=e
this.c=f},
cD7:function cD7(d){this.a=d},
cD4:function cD4(d){this.a=d},
acT:function acT(d,e,f,g){var _=this
_.e=d
_.c=e
_.a=f
_.$ti=g},
cgh:function cgh(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4,a5){var _=this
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
cgi:function cgi(d){this.a=d},
axb:function axb(d,e,f){this.d=d
this.z=e
this.a=f},
eIh(d,e,f){var w,v,u,t,s,r,q=x.N,p=A.H(q,q)
q=p.$ti.i("bs<1>")
w=A.G(new A.bs(p,q),q.i("J.E"))
D.c.ew(w)
q=A.a([],x.mN)
for(v=w.length,u=x.mf,t=0;t<w.length;w.length===v||(0,A.I)(w),++t){s=w[t]
q.push(A.a([s,p.h(0,s)],u))}r=D.xc.bF(D.d0.bF(D.S.bi(q,null)))
return new B.E0(d.n(0),A.fH(["uri",!1,A.apV(r.a)],x.X))},
E0:function E0(d,e){this.a=d
this.b=e},
qL:function qL(){},
bt2:function bt2(){},
bt3:function bt3(d){this.a=d},
azw:function azw(d,e,f,g,h,i,j,k,l,m){var _=this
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
azv:function azv(d,e,f,g,h,i){var _=this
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
bt0:function bt0(d,e,f){this.a=d
this.b=e
this.c=f},
bt_:function bt_(d,e,f){this.a=d
this.b=e
this.c=f},
bsZ:function bsZ(d,e){this.a=d
this.b=e},
IV:function IV(d,e,f){this.a=d
this.b=e
this.c=f},
a3x(){var w=0,v=A.l(x.H),u,t
var $async$a3x=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:if($.e9g){w=1
break}if($.aJ==null)A.aFx()
$.aJ.toString
t=$.eig()
A.Uc("Setting PdfrxEntryFunctions instance: "+t.n(0))
if($.b_J()!==t)$.ea3=$.ea3+1
$.esO=t
if($.e2r==null)$.e2r=new B.dLu()
w=3
return A.b(B.dLy(),$async$a3x)
case 3:$.e9g=!0
case 1:return A.j(u,v)}})
return A.k($async$a3x,v)},
XW(d,e,f,g,h,i,j,k,l,m,n,o,p){var w=null
return B.esG(d,e,f,g,h,i,j,k,l,m,n,o,p)},
esG(d,e,f,g,h,i,a0,a1,a2,a3,a4,a5,a6){var w=0,v=A.l(x.cw),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j
var $async$XW=A.h(function(a7,a8){if(a7===1){s.push(a8)
w=t}for(;;)switch(w){case 0:j={}
j.a=i
q=null
m=B.eSU(d,a0,a1,a2,q,a4)
j.a=i|0
j=new B.bte(j,d,a5,a6,a4,a2,a1,a0,f,null,e,m,g,a3).$0()
w=3
return A.b(j,$async$XW)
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
o=l?B.eLb(p):null
k=o
w=7
return A.b(k==null?B.aa8(p,q):k,$async$XW)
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
return A.k($async$XW,v)},
aa8(d,e){return B.esE(d,e)},
esE(d,e){var w=0,v=A.l(x.B),u,t=2,s=[],r=[],q,p,o,n,m,l,k
var $async$aa8=A.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:o=null
n=null
m=d.c
w=3
return A.b(A.a8e(m==null?A.aF(A.aS("Display-only images have no raw pixel buffer.")):m),$async$aa8)
case 3:l=g
k=null
t=4
p=new B.bjr(d.a,d.b,C.dr1)
p.a=l.a
k=p
w=7
return A.b(k.aom(n,o),$async$aa8)
case 7:q=g
t=8
w=11
return A.b(q.jc(),$async$aa8)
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
return A.k($async$aa8,v)},
Y_(d,e,f){var w=e.gm3(),v=d.aqp(0,w.a,e),u=f.b/e.gbd(e)
return new A.ae(v.a*u,(e.gbd(e)-v.b)*u,v.c*u,(e.gbd(e)-v.d)*u)},
btw(d,e,f){var w=f.a,v=f.b
return B.Y_(d,e,new A.ao(f.c-w,f.d-v)).nH(0,w,v)},
e2q(d,e,f){var w=d.aqp(0,e.gm3().a,e),v=f.b,u=(f.d-v)/e.gbd(e)
return new A.v(w.a*u+f.a,(e.gbd(e)-w.b)*u+v)},
bru(d,e,f){var w=e.gbd(e)/f.b,v=e.gbd(e),u=e.gm3()
return new B.y4(d.a*w,v-d.b*w).cav(u.a,e)},
dLu:function dLu(){},
bte:function bte(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
dLy(){var w=0,v=A.l(x.H)
var $async$dLy=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:b.G.document.addEventListener("contextmenu",A.dM(new B.dLz()))
w=2
return A.b($.b_J().Eu(),$async$dLy)
case 2:return A.j(null,v)}})
return A.k($async$dLy,v)},
eLb(d){var w=d.d
d.d=null
if(w==null)return null
return B.dyr(w)},
dyr(d){return B.eE_(d)},
eE_(d){var w=0,v=A.l(x.B),u,t=2,s=[],r,q,p,o,n,m
var $async$dyr=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
r=A.i5(d,"ImageBitmap")
if(!r)A.aF(A.d1("Image source "+A.n(d)+" is not an ImageBitmap.","imageSource"))
r=$.aH()
q=d.width
p=d.height
o=A.dQv(d)
r=A.db(A.a74(r.amJ(o),q,p,o),x.B)
w=7
return A.b(r,$async$dyr)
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
return A.k($async$dyr,v)},
dLz:function dLz(){},
zh(d,e){var w=0,v=A.l(x.Y),u,t,s,r,q
var $async$zh=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:t=b.G.PdfiumWasmCommunicator
s=A.bG(e)
r=x.Y
q=A
w=3
return A.b(A.fA(t.sendCommand(d,s,null),x.X),$async$zh)
case 3:u=r.a(q.Ms(g))
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$zh,v)},
dBR(d,e,f,g){return B.eHD(d,e,f,g,g.i("+(V<Q?,@>,0?)"))},
eHD(d,e,f,g,h){var w=0,v=A.l(h),u,t,s,r
var $async$dBR=A.h(function(i,j){if(i===1)return A.i(j,v)
for(;;)switch(w){case 0:s=b.G.PdfiumWasmCommunicator
r=A.bG(f)
w=3
return A.b(A.fA(s.sendCommand(d,r,null),x.X),$async$dBR)
case 3:s=j
s.toString
A.ic(s)
t=s[e]
delete s[e]
u=new A.X(x.Y.a(A.Ms(s)),t)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dBR,v)},
dRa(d){var w,v=$.dRc
if(v!=null)return B.dRb(d,B.dRb(v,null))
w=$.Gs
return B.dRb(w.x6("packages/pdfrx/assets/"+d),null)},
dRb(d,e){var w=b.G,v=w.document.baseURI
v=e==null?v:e
return A.d5(v==null?w.window.location.href:v,0,null).LF(A.d5(d,0,null)).n(0)},
e6O(d){var w=J.P(d),v=w.h(d,"title"),u=B.eGV(w.h(d,"dest"))
w=J.bB(x.j.a(w.h(d,"children")),new B.cpR(),x.eZ)
w=A.G(w,w.$ti.i("at.E"))
return new B.y2(v,u,w)},
ezJ(d,e){var w,v,u=d.length,t=e==null?0:Math.min(Math.max(e-1,0),Math.max(u-1,0)),s=A.a([],x.t),r=new B.cpX(u,d,s)
r.$1(t)
w=1
for(;;){v=t+w
if(!(v<u||t-w>=0))break
r.$1(v)
r.$1(t-w);++w}return s},
ezK(d){var w=J.P(d),v=D.l.a8(A.hI(w.h(d,"permissions"))),u=D.l.a8(A.hI(w.h(d,"securityHandlerRevision")))
if(v>=0&&u>=0)return new B.azD(v,u)
else return null},
dSE(d,e){var w=J.bB(e,new B.cq3(d),x.oh)
w=A.G(w,w.$ti.i("at.E"))
return w},
eSU(d,e,f,g,h,i){var w=x.g0
for(;;){if(!(A.ax(d)===C.f2X||A.ax(d)===C.f2Y))break
d=w.a(d).a}if(!(d instanceof B.LP))return!1
return!0},
eGV(d){var w,v,u,t
if(d==null)return null
w=J.P(d)
v=x.j.a(w.h(d,"params"))
u=D.l.a8(A.hI(w.h(d,"pageIndex")))
w=B.esD(A.bd(w.h(d,"command")))
t=J.bB(v,new B.dBp(),x.i)
t=A.G(t,t.$ti.i("at.E"))
return new B.azt(u+1,w,t)},
csB:function csB(d,e){this.a=d
this.b=e},
btR:function btR(){this.a=!1},
btU:function btU(d){this.a=d},
btS:function btS(d){this.a=d},
btT:function btT(d){this.a=d},
btV:function btV(d,e){this.a=d
this.b=e},
btW:function btW(d){this.a=d},
btX:function btX(d){this.a=d},
btY:function btY(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aOc:function aOc(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=!1
_.e=null
_.f=!1
_.y=f
_.z=g
_.Q=$},
cpY:function cpY(d){this.a=d},
cpZ:function cpZ(){},
cpR:function cpR(){},
cq2:function cq2(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cq_:function cq_(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cq0:function cq0(){},
cq1:function cq1(){},
cpX:function cpX(d,e,f){this.a=d
this.b=e
this.c=f},
cpV:function cpV(d,e,f){this.a=d
this.b=e
this.c=f},
cpS:function cpS(d,e){this.a=d
this.b=e},
cpT:function cpT(){},
cpU:function cpU(d,e){this.a=d
this.b=e},
cpW:function cpW(d){this.a=d},
cq3:function cq3(d){this.a=d},
aOe:function aOe(d){this.a=!1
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
cqj:function cqj(d){this.a=d},
cqk:function cqk(d){this.a=d},
cql:function cql(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cqm:function cqm(){},
aa9:function aa9(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dBp:function dBp(){},
aWV:function aWV(){},
bk1(d,e,f){var w,v,u=f.a,t=e.a,s=Math.pow(u[0]-t[0],2)+Math.pow(u[1]-t[1],2)
if(s===0)return e
w=d.am(0,e)
v=f.am(0,e)
return e.ag(0,v.oH(A.aC(w.tN(v)/s,0,1)))},
eqs(d,e){var w,v,u,t,s,r,q,p=e.a,o=d.am(0,p),n=e.b,m=n.am(0,p),l=e.d,k=l.am(0,p),j=o.tN(m),i=m.tN(m),h=o.tN(k),g=k.tN(k)
if(0<=j&&j<=i&&0<=h&&h<=g)return d
w=e.c
v=[B.bk1(d,p,n),B.bk1(d,n,w),B.bk1(d,w,l),B.bk1(d,l,p)]
u=A.eh()
for(p=d.a,t=1/0,s=0;s<4;++s){r=v[s]
n=r.a
q=Math.sqrt(Math.pow(p[0]-n[0],2)+Math.pow(p[1]-n[1],2))
if(q<t){u.b=r
t=q}}return u.bk()},
eqq(d,e,f,g,h){return g},
e90(d,e,f){var w=Math.log(f/d)/Math.log(e/100)
if(!isFinite(w)||w<0)return 0
return w},
e92(d){var w=d.AH().a
return new A.v(w[0],w[1])},
eaD(d,e){var w,v,u,t,s,r,q=new A.cX(new Float64Array(16))
q.bR(d)
q.kA(q)
w=e.a
v=e.b
u=new A.dF(new Float64Array(3))
u.ef(w,v,0)
u=q.kQ(u)
t=e.c
s=new A.dF(new Float64Array(3))
s.ef(t,v,0)
s=q.kQ(s)
v=e.d
r=new A.dF(new Float64Array(3))
r.ef(t,v,0)
r=q.kQ(r)
t=new A.dF(new Float64Array(3))
t.ef(w,v,0)
t=q.kQ(t)
w=new A.dF(new Float64Array(3))
w.bR(u)
v=new A.dF(new Float64Array(3))
v.bR(s)
u=new A.dF(new Float64Array(3))
u.bR(r)
s=new A.dF(new Float64Array(3))
s.bR(t)
return new A9.PP(w,v,u,s)},
e8P(d,e){var w,v,u,t,s,r,q=[e.a,e.b,e.c,e.d]
for(w=D.N,v=0;v<4;++v){u=q[v]
t=B.eqs(u,d).a
s=u.a
r=t[0]-s[0]
s=t[1]-s[1]
if(Math.abs(r)>Math.abs(w.a))w=new A.v(r,w.b)
if(Math.abs(s)>Math.abs(w.b))w=new A.v(w.a,s)}return new A.v(B.Dk(w.a),B.Dk(w.b))},
dTj(d,e){var w
switch(e.a){case 0:w=new A.v(d.a,0)
break
case 1:w=new A.v(0,d.b)
break
default:w=null}return w},
eF5(d,e){if(d.u(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?D.E:D.B},
e7f(d){return new A.ae(B.Dk(d.a),B.Dk(d.b),B.Dk(d.c),B.Dk(d.d))},
a8r:function a8r(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4,a5){var _=this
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
WT:function WT(d,e,f,g){var _=this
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
_.bP$=g
_.c=_.a=null},
bk_:function bk_(){},
aMi:function aMi(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
ahy:function ahy(d,e){this.a=d
this.b=e},
ai0:function ai0(){},
eeK(d,e){if(A.eB(d,D.bQ,x.aD)!=null)return e
return B_.er2(e,d,C.c5Q,null)},
aKk:function aKk(){},
brO:function brO(d,e){this.a=d
this.b=$
this.c=e},
brT:function brT(d,e){this.a=d
this.b=e},
brU:function brU(d,e,f){this.a=d
this.b=e
this.c=f},
brR:function brR(d,e){this.a=d
this.b=e},
brS:function brS(d,e,f){this.a=d
this.b=e
this.c=f},
brQ:function brQ(d,e,f){this.a=d
this.b=e
this.c=f},
brV:function brV(d){this.a=d},
brW:function brW(d,e,f){this.a=d
this.b=e
this.c=f},
brP:function brP(d,e){this.a=d
this.b=e},
a1z:function a1z(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
brX:function brX(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=!1},
brY:function brY(){},
brZ:function brZ(d){this.a=d},
bs_:function bs_(d){this.a=d},
eSo(d,e){var w,v,u,t,s,r,q
if(!isFinite(e)||e<=0||!d.gKP(0))return null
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
return new A.aQJ([D.l.a8(r),q,w,u])},
edc(a6,a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=a6.a,a3=a6.b,a4=a7.nH(0,-a2,-a3),a5=B.eSo(a4,a8)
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
o=D.l.eN(a4.a*a8)
n=D.l.eN(a4.b*a8)
m=D.l.fA(a4.c*a8)
l=D.l.fA(a4.d*a8)
k=D.l.fA(q)
j=D.l.fA(p)
i=new B.dLg(k,m,o,j,l,n)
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
return new B.uw(a6,new A.ae(a2,a3,a2+a0/a8,a3+a1/a8),a8,e,d,a0,a1)},
uw:function uw(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dLg:function dLg(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
ePt(d,e,f){var w=null
return B.eeK(d,A.r(w,A.aR(A.x(A.a([new B.ahw(new B.dLj(e,f,!0),w)],x.p),D.j,w,D.d,D.F,0,D.i),w,w,w),D.h,D.zi,w,w,w,w,w,w,w,w,w,w))},
dLj:function dLj(d,e,f){this.a=d
this.b=e
this.c=f},
dLi:function dLi(){},
ahw:function ahw(d,e){this.c=d
this.a=e},
ahx:function ahx(d){this.d=d
this.c=this.a=null},
aae:function aae(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aOg:function aOg(d){this.d=d
this.c=this.a=null},
cqu:function cqu(d){this.a=d},
cqt:function cqt(d){this.a=d},
cqv:function cqv(d){this.a=d},
a_f:function a_f(d,e){var _=this
_.a=d
_.b=-1/0
_.c=1/0
_.e=_.d=0
_.f=e},
bRv:function bRv(d,e,f){this.a=d
this.b=e
this.c=f},
bRu:function bRu(d,e){this.a=d
this.b=e},
bRw:function bRw(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bRs:function bRs(d){this.c=d
this.d=0},
bRt:function bRt(d,e){this.a=d
this.b=e},
btF:function btF(d){this.c=d
this.d=0},
btG:function btG(d,e){this.a=d
this.b=e},
Ll:function Ll(d,e,f){this.c=d
this.d=e
this.a=f},
aWd:function aWd(){this.c=this.a=this.d=null},
dwj:function dwj(d,e){this.a=d
this.b=e},
dwi:function dwi(){},
a7R:function a7R(d){this.a=d},
aa5:function aa5(d,e){this.a=d
this.b=e},
btg:function btg(){},
btf:function btf(d,e,f){this.a=d
this.b=e
this.d=f},
XY:function XY(d,e){this.a=d
this.b=e},
btl:function btl(d){this.a=d},
bsU:function bsU(d,e){this.a=d
this.b=e},
aCE:function aCE(d,e,f){this.a=d
this.b=e
this.c=f},
bEW:function bEW(d){this.a=d},
bEX:function bEX(d){this.a=d},
e2m(d){var w=$.aD()
return new B.aa6(d,A.au(x.cl),w)},
aa6:function aa6(d,e,f){var _=this
_.a=d
_.r=_.f=_.e=_.d=_.c=_.b=0
_.w=e
_.y=_.x=!1
_.Y$=0
_.a1$=f
_.b_$=_.bb$=0},
bt4:function bt4(d){this.a=d},
bt5:function bt5(d,e,f){this.a=d
this.b=e
this.c=f},
aa7:function aa7(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
e6H(d,e,f){var w,v=d==null?null:d.b
if(v==null)v=0
w=e==null?null:e.b
return new B.SQ(null,v+(w==null?0:w),d,e,f.i("SQ<0>"))},
ezI(d){return d.length===0},
eFH(d,e){return d===e},
eCQ(d,e,f){var w=d.a5_(0,e,!0)
return w},
azE:function azE(d,e,f,g,h,i,j,k,l){var _=this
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
z8:function z8(){},
cqs:function cqs(d,e){this.a=d
this.b=e},
cqn:function cqn(d,e){this.a=d
this.b=e},
cqp:function cqp(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cqo:function cqo(d){this.a=d},
cqr:function cqr(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cqq:function cqq(d,e){this.a=d
this.b=e},
wK:function wK(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=0
_.$ti=g},
SQ:function SQ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.$ti=h},
aS1:function aS1(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
e6P(){var w=x.S
return new B.cq5(A.au(w),A.H(w,x.m),A.H(w,x.hU),A.H(w,x.cu),A.H(w,x.kV),A.H(w,x.lf),A.H(w,x.gd),A.H(w,x.n5),A.H(w,x.dd))},
e6R(d){var w
d.a.toString
w=d.cu
if(w!=null)w.T(0)
d.cX=!1
d.ez=null
return},
dSJ(d,e,f){d.a.toString
return e},
ezW(d){var w=d.x
d.ez=null
if(w!=null)d.a.toString
return},
eA_(d){return new B.cqK(d)},
ezV(d,e){d.da=d.en=null
d.a.toString
return!1},
e6Q(d,e,f){d.a.toString
return!1},
eA2(d){return new B.cqN(d)},
ezY(d){return new B.cqI(d)},
ezZ(d){return new B.cqJ(d)},
ezS(d,e,f,g){var w,v,u,t=null
d.a.toString
A:{if(D.vA.u(0,f)){w=d.P
if(w==null){w=d.ax
w.toString}B.Gd(d,t,D.dp,w-1)
return!0}if(D.vz.u(0,f)){w=d.P
if(w==null){w=d.ax
w.toString}B.Gd(d,t,D.dp,w+1)
return!0}if(D.Ql.u(0,f)){w=$.h9.da$
w===$&&A.f()
w=w.a
v=A.N(w).i("bp<2>")
u=new A.bp(w,v).k(0,D.lB)||new A.bp(w,v).k(0,D.mw)?-1:1
w=d.P
if(w==null){w=d.ax
w.toString}B.Gd(d,t,D.dp,w+u)
return!0}if(D.pn.u(0,f)){B.Gd(d,t,D.dp,1)
return!0}if(D.pm.u(0,f)){w=d.w.Q
w===$&&A.f()
w=w.length
d.a.toString
B.Gd(d,C.GW,D.dp,w)
return!0}if(D.akq.u(0,f)){w=$.h9.da$
w===$&&A.f()
w=w.a
v=A.N(w).i("bp<2>")
if(!(new A.bp(w,v).k(0,D.nD)||new A.bp(w,v).k(0,D.po))){w=$.h9.da$
w===$&&A.f()
w=w.a
v=A.N(w).i("bp<2>")
w=new A.bp(w,v).k(0,D.kM)||new A.bp(w,v).k(0,D.lA)}else w=!0
if(w){B.e6T(d,D.dp,!1,t)
return!0}break A}if(D.Qo.u(0,f)){w=$.h9.da$
w===$&&A.f()
w=w.a
v=A.N(w).i("bp<2>")
if(!(new A.bp(w,v).k(0,D.nD)||new A.bp(w,v).k(0,D.po))){w=$.h9.da$
w===$&&A.f()
w=w.a
v=A.N(w).i("bp<2>")
w=new A.bp(w,v).k(0,D.kM)||new A.bp(w,v).k(0,D.lA)}else w=!0
if(w){B.e6S(d,D.dp,!1,t)
return!0}break A}if(D.ly.u(0,f)){B.aOi(d,new B.cqC(d))
return!0}if(D.lz.u(0,f)){B.aOi(d,new B.cqD(d))
return!0}if(D.kK.u(0,f)){B.aOi(d,new B.cqE(d))
return!0}if(D.kL.u(0,f)){B.aOi(d,new B.cqF(d))
return!0}if(D.Gl.u(0,f)){w=$.h9.da$
w===$&&A.f()
w=w.a
v=A.N(w).i("bp<2>")
if(!(new A.bp(w,v).k(0,D.nD)||new A.bp(w,v).k(0,D.po))){w=$.h9.da$
w===$&&A.f()
w=w.a
v=A.N(w).i("bp<2>")
w=new A.bp(w,v).k(0,D.kM)||new A.bp(w,v).k(0,D.lA)}else w=!0
if(w){d.FE()
return!0}break A}if(D.Gm.u(0,f)){w=$.h9.da$
w===$&&A.f()
w=w.a
v=A.N(w).i("bp<2>")
if(!(new A.bp(w,v).k(0,D.nD)||new A.bp(w,v).k(0,D.po))){w=$.h9.da$
w===$&&A.f()
w=w.a
v=A.N(w).i("bp<2>")
w=new A.bp(w,v).k(0,D.kM)||new A.bp(w,v).k(0,D.lA)}else w=!0
if(w){d.OS()
return!0}}}return!1},
eA0(d){return new B.cqL(d)},
aOi(d,e){var w=d.ge6(),v=w.a,u=new A.cX(new Float64Array(16))
u.bR(v)
e.$1(u)
w.cc(0,B.z9(w.ax,B.z9(d,u,null,!0),null,!1))},
ezX(d){return new B.cqH(d)},
ezU(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=$.h9.da$
k===$&&A.f()
k=k.a
m=A.N(k).i("bp<2>")
if(new A.bp(k,m).k(0,D.kM)||new A.bp(k,m).k(0,D.lA))d.a.toString
d.aii()
try{k=$.h9.da$
k===$&&A.f()
k=k.a
m=A.N(k).i("bp<2>")
if(new A.bp(k,m).k(0,D.kM)||new A.bp(k,m).k(0,D.lA)){w=-(e.giV().a+e.giV().b)/120
v=Math.pow(1.2,w)
d.a.toString
u=1
t=(v-1)*u+1
k=d.a1
if(k!=null){m=d.d
m.toString
l=e.gbj(e)
m=m.a
m.toString
l=B.dSI(m,l)
l.toString
m=d.at
m===$&&A.f()
k.aWM(0,t,l,m)}return}k=d.a.f
s=k.rx
r=-e.giV().a
q=-e.giV().b
k=$.h9.da$
k===$&&A.f()
k=k.a
m=A.N(k).i("bp<2>")
if((new A.bp(k,m).k(0,D.lB)||new A.bp(k,m).k(0,D.mw))&&!J.A(q,0)&&J.A(r,0)){r=q
q=0}p=r*s
o=q*s
n=null
d.a.toString
n=new A.v(p,o)
if(B.e6Q(d,J.A(s,0)?n:J.ekb(n,s),!1))return
k=d.a1
if(k!=null){m=n
l=d.at
l===$&&A.f()
k.c7c(0,m,l)}}finally{d.ak1()}},
eA3(d){return new B.cqO(d)},
ezT(d,e){var w,v,u,t,s
d.a.toString
d.aii()
try{d.a.toString
w=1
v=(e.gi3(e)-1)*w+1
u=d.a1
if(u!=null){t=e.geI()
s=d.at
s===$&&A.f()
u.aWM(0,v,t,s)}}finally{d.ak1()}},
eA1(d){return new B.cqM(d)},
z9(d,e,f,g){var w
if(d.x!=null){w=d.as==null
if(!w)if(!g)d.a.toString}else w=!0
if(w)return e
d.a.toString
w=d.as
w.toString
return d.adO(e,f,w)},
dSF(d,e,f,g){var w,v,u,t=new A.dF(new Float64Array(3))
t.ef(-e.a*g+f.a/2,-e.b*g+f.b/2,0)
w=A.bwk()
v=new Float64Array(3)
new A.dF(v).ef(g,g,g)
u=new A.cX(new Float64Array(16))
u.abG(t,w)
u.mU(v[0],v[1],v[2],1)
return u},
dSG(d,e,f,g){var w,v,u
if(f==null)f=0
w=d.as
v=f*2
u=Math.min((w.a-v)/(e.c-e.a),(w.b-v)/(e.d-e.b))
if(!isFinite(u))u=d.ge6().a.a[0]
if(g!=null&&u>g)u=g
w=e.gbl()
v=d.as
v.toString
return B.dSF(d,w,v,u)},
ezP(d,e,f,g){var w=d.as.fq(0,g),v=f.c,u=f.a,t=v-u,s=w.a,r=Math.min(t,s),q=f.d,p=f.b,o=q-p,n=w.b,m=Math.min(o,n)
switch(e.a){case 0:return new A.ae(u,p,u+t,p+m)
case 1:return new A.ae(u,p,u+r,p+o)
case 2:v-=r
return new A.ae(v,p,v+r,p+o)
case 3:v=q-m
return new A.ae(u,v,u+t,v+m)
case 4:return new A.ae(u,p,u+s,p+n)
case 5:v=f.gaWd().a-r/2
return new A.ae(v,p,v+s,p+n)
case 6:v-=r
return new A.ae(v,p,v+s,p+n)
case 7:v=f.gbl().b-m/2
return new A.ae(u,v,u+s,v+n)
case 8:return A.eq(f.gbl(),m,r)
case 9:v-=r
u=f.gbl().b-m/2
return new A.ae(v,u,v+s,u+n)
case 10:v=q-m
return new A.ae(u,v,u+s,v+n)
case 11:v=f.gbl().a-r/2
q-=m
return new A.ae(v,q,v+s,q+n)
case 12:v-=r
q-=m
return new A.ae(v,q,v+s,q+n)
case 13:return f}},
e6U(d){var w=d.x
w=w==null?null:w.c
return w==null?0:w},
ezN(d,e,f,g){var w,v,u,t,s,r=e==null
if(r){d.a.toString
w=C.Rs}else w=e
v=d.x.a[f-1].dX(B.e6U(d))
if(w===C.dok){r=v.gbl()
u=d.as
u.toString
return B.dSF(d,r,u,g)}if(r)t=d.Y
else{d.a.toString
t=D.W}s=B.eok(t,v)
return B.dSG(d,B.ezP(d,w,s,g),null,g)},
a1C(d,e,f){var w=0,v=A.l(x.H)
var $async$a1C=A.h(function(g,h){if(g===1)return A.i(h,v)
for(;;)switch(w){case 0:w=2
return A.b(B.aOh(d,e,null,f,null),$async$a1C)
case 2:return A.j(null,v)}})
return A.k($async$a1C,v)},
aOh(d,e,f,g,h){return B.ezM(d,e,f,g,h)},
ezM(a0,a1,a2,a3,a4){var w=0,v=A.l(x.y),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$aOh=A.h(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:e={}
e.a=null
q=null
p=new B.cqy(e,a0)
t=4
if(a1==null){u=!1
r=[1]
w=5
break}a0.ez=null
a0.ak2();++a0.r
k=a0.f
k===$&&A.f()
k.sB(0,k.a);--a0.r
a0.cH=null
o=B.z9(a0,a1,a2,!0)
if(a3.a===0){a0.ge6().cc(0,o)
u=!0
r=[1]
w=5
break}n=new A.IF(a0.ge6().a,o)
j=n
e.a=new A.b1(k,j,A.N(j).i("b1<bu.T>"))
k.af(0,p)
m=a0.ax
i=null
if(a4==null){j=a0.y
if(!(j==null)){h=a0.as
h.toString
h=j.aTT(B.B1(o,h,0).gbl())
i=h}}l=i
g=new B.cqw(e,a0,n,m,a4,l,a2)
q=g
a0.cH=g
k.z=D.dS
w=7
return A.b(k.jB(1,D.f9,a3).gaUm(),$async$aOh)
case 7:u=!0
r=[1]
w=5
break
r.push(6)
w=5
break
case 4:t=3
d=s.pop()
if(A.a1(d) instanceof A.a_j){u=!1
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
return A.k($async$aOh,v)},
ezO(d,e,f){var w,v,u,t,s,r=d.ge6(),q=r.a,p=d.as
p.toString
w=B.B1(q,p,f)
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
p=p<u?v:v+p-u}return B.dSG(d,new A.ae(q,p,q+s,p+(w.d-v)).dX(f/r.a.a[0]),null,null)}return B.dSG(d,e,f,null)},
ezQ(d,e,f,g){var w=B.ezO(d,e,g)
if(w===d.ge6().a)return B.a1C(d,w,f)
return B.a1C(d,B.dSJ(d,w,null),f)},
Gd(d,e,f,g){return B.ezR(d,e,f,g)},
ezR(d,e,f,g){var w=0,v=A.l(x.H),u,t,s
var $async$Gd=A.h(function(h,i){if(h===1)return A.i(i,v)
for(;;)switch(w){case 0:s={}
s.a=e
u=d.w.Q
u===$&&A.f()
t=u.length
s.b=null
if(g<1)s.b=1
else if(g!==1&&g>=t){s.b=t
if(e==null){d.a.toString
s.a=C.GW}g=t}else s.b=g
d.P=g
u=new B.cqz(s,d,d.ge6().a.a[0])
w=2
return A.b(B.aOh(d,u.$0(),s.a,f,u),$async$Gd)
case 2:if(i)d.ajB(s.b)
return A.j(null,v)}})
return A.k($async$Gd,v)},
cqA(d,e,f,g){var w=0,v=A.l(x.H),u,t,s,r
var $async$cqA=A.h(function(h,i){if(h===1)return A.i(i,v)
for(;;)switch(w){case 0:r=new A.dF(new Float64Array(3))
r.ef(-e.a*g,-e.b*g,0)
u=A.bwk()
t=new Float64Array(3)
new A.dF(t).ef(g,g,g)
s=new A.cX(new Float64Array(16))
s.abG(r,u)
s.mU(t[0],t[1],t[2],1)
r=d.as
r.toString
d.YB(r,g)
r=d.as
r.toString
w=2
return A.b(B.a1C(d,d.adN(s,r),f),$async$cqA)
case 2:return A.j(null,v)}})
return A.k($async$cqA,v)},
cqG(d,e,f,g){var w=d.as
w.toString
d.YB(w,f)
w=d.as
w.toString
return B.a1C(d,B.dSJ(d,B.dSF(d,e,w,f),null),g)},
e6T(d,e,f,g){var w=d.ge6(),v=w.a,u=d.as
u.toString
u=B.dR7(v,u)
return B.cqG(d,u,d.aBk(w.a.a[0],!1,!0),e)},
e6S(d,e,f,g){var w=d.ge6(),v=w.a,u=d.as
u.toString
u=B.dR7(v,u)
return B.cqG(d,u,d.aBk(w.a.a[0],!1,!1),e)},
dSK(d){var w=d.c.gav()
if(!(w instanceof A.av))return null
return w},
dSI(d,e){var w,v,u
try{w=B.dSK(d)
if(w==null)return null
v=w.fe(e)
return v}catch(u){return null}},
cqB(d,e){var w,v,u
try{w=B.dSK(d)
if(w==null)return null
v=A.dY(w.bQ(0,null),e)
return v}catch(u){return null}},
LQ(d,e){var w,v,u,t=B.dSI(d,e)
if(t==null)return null
w=d.ge6().a.a
v=1/w[0]
u=w[12]
w=w[13]
return new A.v((t.a+-u)*v,(t.b+-w)*v)},
dSH(d,e){var w=d.ge6().a.a,v=w[0]
return new A.v(e.a*v+w[12],e.b*v+w[13])},
eE8(d,e,f,g){return B.ePt(d,e,f)},
e6W(d){var w,v=d.ge6().a,u=d.as
u.toString
w=B.B1(v,u,0)
u=d.a.f
return B.etU(w,(w.c-w.a)*u.y2,(w.d-w.b)*u.bv)},
aOk(d,e,f){var w,v=B.cqB(d,B.dSH(d,new A.v(e.a,e.b)))
if(v==null)return null
w=B.cqB(d,B.dSH(d,new A.v(e.c,e.d)))
if(w==null)return null
return A.wk(f.fe(v),f.fe(w))},
eA9(d,e,f){var w,v,u,t,s,r=d.ch
if(r)d.a.toString
if(!r)return
B.dSO(d,!0,!0)
r=d.ge6()
w=r.a
v=d.as
v.toString
u=B.B1(w,v,0)
t=d.dq
if(t==null||d.fD!==r.a.a[0]){d.dq=u.gbl()
d.fD=r.a.a[0]}else if(u.gbl().am(0,t).ge7()*r.a.a[0]>=8){d.mv=u.gbl().am(0,t)
d.dq=u.gbl()}w=d.a.f
v=B.e6W(d)
r=r.a.a[0]
s=d.c
s.toString
s=A.ab(s,null,x.w).w
d.a.toString
B.e6X(d,e,d.id,v,!0,D.qS,w.xr,r*s.b,u)},
eAf(d){return new B.crg(d)},
cre(d){return new B.crf(d)},
dSO(d,e,f){var w,v,u,t,s,r,q,p,o,n=null
if(d.R8==null)return
if(f){d.a.toString
w=d.ch&&d.y!=null&&d.as!=null}else w=!1
if(w){w=d.y
w.toString
v=d.ge6().a
u=d.as
u.toString
t=w.KM(B.B1(v,u,0))}else t=D.dj
w=d.x1
s=w==null?n:w.a.a
w=d.x2
r=w==null?n:w.a.a
q=s!=null&&r!=null?Math.min(s,r):n
p=s!=null&&r!=null?Math.max(s,r):n
o=d.RG
w=o==null
v=!1
if((w?n:o.a)==q)if((w?n:o.b)==p){v=A.fm(w?n:o.c,t)
w=v}else w=v
else w=v
if(w)return
d.RG=new A.aQz(q,p,t)
w=A.au(x.S)
for(v=J.aj(t);v.t();)w.E(0,v.gC(v)+1)
if(q!=null)w.E(0,q)
if(p!=null)w.E(0,p)
v=d.R8
if(v!=null)v.cbp(w)},
e6X(d7,d8,d9,e0,e1,e2,e3,e4,e5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6=null
if(!B.a1D(d7,d9))return
d9.a=!1
w=x.t
v=A.a([],w)
u=A.a([],x.jm)
t=A.a([],w)
s=A.a([],w)
d7.a.toString
r=C.tD.jR()
r.b=D.aX
d7.a.toString
if(e0==null)e0=e5
w=d9===d7.id
q=w?A.H(x.S,x.fL):d6
p=x.S
o=J.bB(d7.y.KM(e5),new B.cqX(),p).dc(0)
d9.b=o
n=o.cf(0,0,new B.cqY(d7,e5))
for(o=d9.b,o=A.dc(o,o.r,A.N(o).c),m=d9.r,l=o.$ti.c;o.t();){k=o.d
j=m.h(0,k==null?l.a(k):k)
if((j==null?d6:j.a)===C.GX)j.b.T(0)}o=d9.w
m=A.N(o).i("bs<1>")
m=A.G(new A.bs(o,m),m.i("J.E"))
l=m.length
i=0
for(;i<m.length;m.length===l||(0,A.I)(m),++i){h=m[i]
if(!d9.b.k(0,h)){k=o.H(0,h)
if(k!=null){k.a.T(0)
k.b.T(0)}}}g=d7.y.KM(e0)
if(w){d7.a.toString
w=d7.gGK()
o=A.a([],x.G)
for(m=J.aj(g);m.t();){l=m.gC(m)
k=d7.w.Q
k===$&&A.f()
o.push(k[l])}o=w.gahi()
w.a.a.toString
o.caj(C.cue)
f=w.e
if(f!=null)o=o.b.h(0,f.gc_())!==f
else o=!1
if(o){w.d=w.e=null
w.c=D.a3}}w=J.cV(g)
e=w.dJ(g,new B.cqZ(),p).dc(0)
d=new B.cqW(e5,new B.cr7(e5),new B.cr6(e5,d7))
o=d9.c
m=A.N(o)
l=m.i("bt<1,2>")
a0=A.G(new A.bt(o,l),l.i("J.E"))
D.c.b9(a0,new B.cr_(d,d7))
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
if(a5!=null)a5.aaD(a4,a4)}for(a2=A.ck(d9.gapw(),p),a3=d9.x,a2.v(0,new A.bs(a3,A.N(a3).i("bs<1>"))),a3=d9.y,a2.v(0,new A.bs(a3,A.N(a3).i("bs<1>"))),a2=A.dc(a2,a2.r,A.N(a2).c),a3=a2.$ti.c;a2.t();){a5=a2.d
if(a5==null)a5=a3.a(a5)
if(!e.k(0,a5)){d9.Td(a5)
d9.a5F(a5)}}p=A.ck(new A.bs(o,m.i("bs<1>")),p)
p.v(0,new A.bs(l,k.i("bs<1>")))
D.c.v(v,new A.R(p,new B.cr0(e),A.N(p).i("R<1>")))
d7.a.toString
for(w=w.gS(g),p=q!=null,m=r!==null,k=d8.c,a2=x.bE,a6=d6,a7=a6;w.t();){a3=w.gC(w)
a8=d7.x.a[a3]
a5=d7.w.Q
a5===$&&A.f()
a9=a5[a3]
if(a7==null)a7=a9.gc_()
a6=a9.gc_()
if(!a9.giQ())t.push(a9.gc_())
b0=o.h(0,a9.gc_())
b1=l.h(0,a9.gc_())
b2=d7.a.f.RG
if(b2==null)b2=new B.cr1(d7)
a3=d7.c
a3.toString
a5=d7.d
a5.toString
b3=b2.$4(a3,a9,a5,d7.bb.f)
b4=B.dSL(d7,b3,a9.gde(a9),a9.gbd(a9),a9.gde(a9)*a9.gbd(a9)*d9.b.a)
if(m){d7.a.toString
d8.di(new A.ae(a8.a+2-2,a8.b+2-2,a8.c+2+2,a8.d+2+2),r)}d7.a.toString
a3=b0==null
if(a3)s.push(a9.gc_())
a5=!a3
if(a5){b5=b0.a
$.aH()
b6=new A.dd(D.b3,D.aX,D.b9,D.ba,D.b7)
b6.z=e2
d8.qR(b5,new A.ae(0,0,b5.c,b5.d),a8,b6)}else{$.aH()
b5=new A.dd(D.b3,D.aX,D.b9,D.ba,D.b7)
b5.r=A.d8(d7.gai7()).gB(0)
d8.di(a8,b5)}b7=a9.gde(a9)>0&&a9.gbd(a9)>0?e4*Math.max((a8.c-a8.a)/a9.gde(a9),(a8.d-a8.b)/a9.gbd(a9)):0
b8=a3?d6:b0.b
if(b8==null)b8=0
b9=(b8>b4||b8>=b7)&&b8<=B.dSL(d7,b3,a9.gde(a9),a9.gbd(a9),a9.gde(a9)*a9.gbd(a9))?b8:b4
if(!a9.giQ())d7.a.toString
c0=!1
a3=!a5||b0.e||b0.b!==b9
c0=a3
if(c0)u.push(new A.aQE(a9,a8,b4))
a3=b7>b9
c1=a3?B.eAb(d7,d9,a9,e4,e5,n):d6
if(b7>b9&&b1!=null){a3=b1.f
c2=a3.a
J.bH(k.save())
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
c8=new A.ae(b5+(a3.a-b6)*c3/c4,c5+(a3.b-c6)*c7/c8,b5+(a3.c-b6)*c3/c4,c5+(a3.d-c6)*c7/c8)
a3=c8}b5=new A.dd(D.b3,D.aX,D.b9,D.ba,D.b7)
b5.z=e2
d8.qR(a5,new A.ae(0,0,a5.c,a5.d),a3,b5)
k.restore()}if(p&&d9.b.k(0,a9.gc_())){a3=a9.gc_()
q.m(0,a3,B.eA6(d7,!0,c0,a9,b1,c1,b0,c0?b4:b9,a8))}h=a9.gc_()
d7.a.toString
c9=B.aj8(d7,h,!0,new B.cr2(d9,h,d7))
if(c9!=null){d0=d7.bAS(a9.gc_())
if(d0!=null){a3=d7.c
a3.toString
a5=A.az(a3).X.b
if(a5==null){a3=a3.a_(a2)
a3=(a3==null?D.ni:a3).x
d1=a3}else d1=a5
if(d1==null)d1=D.Cb
for(a3=new A.o8(d0.aQM().a()),a5=a8.a,b5=a8.c-a5,b6=a8.b,c3=a8.d-b6;a3.t();){c4=a3.b
c5=c4.a
c6=c5.b
c7=c4.b
c7=B.Y_(B.Y0(c5.a.c,c6+c4.c,c6+c7),a9,new A.ao(b5,c3))
c6=new A.dd(D.b3,D.aX,D.b9,D.ba,D.b7)
c6.r=d1.gB(0)
d8.di(new A.ae(c7.a+a5,c7.b+b6,c7.c+a5,c7.d+b6),c6)}}}d7.gGK().a.a.toString
a3=d7.a.f.aC
if(a3!=null)for(i=0;i<1;++i)a3[i].$3(d8,a8,a9)}D.c.b9(u,new B.cr3(d))
if(D.c.aO(u,new B.cr4(d9))){w=d9.gapw()
w=A.G(w,A.N(w).c)
o=w.length
i=0
for(;i<w.length;w.length===o||(0,A.I)(w),++i){h=w[i]
if(!d9.b.k(0,h))d9.aOI(h,!1)}}for(w=u.length,d2=!1,i=0;i<u.length;u.length===w||(0,A.I)(u),++i){d3=u[i]
d2=B.eAa(d7,d9,d3.a,d3.c,d2)||d2}if(v.length!==0){d4=d7.ax
if(d4!=null&&d4>0){w=d7.w.Q
w===$&&A.f()
d5=w[d4-1]
d9.c9u(v,e3,d5,new B.cr5(d7,d5))}}d7.a.toString
if(p){d7.es=new B.cpH(d7.cy,e5,q)
w=d7.d
if(w!=null)w.gDi().eR(0)}},
eA6(d,e,f,g,h,i,j,k,l){var w,v=null
if(!g.giQ())return new B.SV(l,C.fnI,v,0,D.cz)
if(i!=null){w=i.a?h:v
return new B.SV(l,C.fnK,w,i.c,i.b)}if(g.gde(g)*k<1||g.gbd(g)*k<1)return new B.SV(l,C.fnH,v,0,D.cz)
return new B.SV(l,C.fnJ,f?v:j,k,D.cz)},
eA7(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=a3.w
if(a3.c==null||a2==null)return C.Rv
w=a3.a
if(!w.c.b.u(0,a3.ib))return C.rH
v=a3.x
u=a3.y
if(!a3.ch||v==null||u==null||a3.as==null)return C.rH
w=a3.ge6().a
t=a3.as
t.toString
s=B.B1(w,t,0)
r=u.KM(s)
w=J.P(r)
if(w.gad(r))return C.doy
q=a3.es
if(q==null||q.a!==a3.cy||!q.b.u(0,s)||q.c.a!==w.gD(r))return C.rH
p=a3.id
A:for(w=w.gS(r),t=q.c,o=v.a,n=p.y,m=p.e,l=p.x,k=p.c,j=a3.CW.d,i=!1;w.t();){h=w.gC(w)
g=h+1
f=t.h(0,g)
if(f==null||!f.a.u(0,o[h]))return C.rH
e=!0
switch(f.b.a){case 0:continue A
case 1:d=a2.Q
d===$&&A.f()
if(!d[h].giQ()&&j.V(0,g)){i=e
continue A}return C.rH
case 2:a0=f.c
if(a0!=null&&k.h(0,g)===a0&&!a0.e)continue A
h=l.h(0,g)
h=h==null?null:h.c
if(h===f.d){i=e
continue A}return C.rH
case 3:a0=f.c
if(a0!=null&&m.h(0,g)===a0&&!a0.e)continue A
a1=n.h(0,g)
if(a1!=null){h=a1.c
h=h.b.u(0,f.e)&&h.c===f.d}else h=!1
if(h){i=e
continue A}return C.rH}}return i?C.doz:C.doA},
eAh(d){d.a.toString
return!1},
eAc(d,e){var w=A.az(e).X.b
if(w==null){w=e.a_(x.bE)
w=(w==null?D.ni:w).x}return w==null?D.Cb:w},
aj8(d,e,f,g){var w,v=null,u=d.w,t=!0
if(u!=null){d.a.toString
t=u.Q
t===$&&A.f()
t=e>t.length}if(t)return v
t=u.Q
t===$&&A.f()
if(!t[e-1].giQ())return v
t=d.p4
w=t==null?v:t.fR(0,e)
if(w!=null)return w
B.aOl(d,e,!1,g==null&&f?B.eAe(d):g)
return v},
aOl(d,e,f,g){var w,v,u,t=d.w,s=d.p4,r=new B.cqV(d,t,f,d.db),q=!0
if(t!=null)if(s!=null)if(r.$0()){q=t.Q
q===$&&A.f()
q=e>q.length}if(q)return A.dt(null,x.Q)
q=t.Q
q===$&&A.f()
if(!q[e-1].giQ())return A.dt(null,x.Q)
w=s.fR(0,e)
if(w!=null)return A.dt(w,x.Q)
q=d.rx
v=q.h(0,e)
if(v!=null&&!f)return v
u=A.eh()
u.sf9(B.aE0(d,new B.cqT(r,e,t,s,g,d),x.Q).fi(new B.cqU(d,e,u)))
r=u.bk()
q.m(0,e,r)
return r},
eA8(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
if(d.ap!==C.Jx&&B.aOo(d))return!1
if(d.w==null||d.x==null)return!1
for(w=d.y.ami(e),v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u]
s=d.x.a[t]
if(!s.k(0,e))continue
r=d.w.Q
r===$&&A.f()
q=r[t]
p=B.aj8(d,q.gc_(),!1,null)
if(p==null)continue
for(r=p.d,o=r.$ti,r=new A.bi(r,r.gD(0),o.i("bi<b0.E>")),n=s.a,m=s.c-n,l=s.b,k=s.d-l,o=o.i("b0.E");r.t();){j=r.d
j=B.Y_((j==null?o.a(j):j).d,q,new A.ao(m,k))
if(new A.ae(j.a+n-3,j.b+l-3,j.c+n+3,j.d+l+3).k(0,e))return!0}}return!1},
eAd(d){return new B.crc(d)},
jT(d,e){var w
if(e)d.z=!0
d.p1.E(0,d.ge6().a)
w=d.d
if(w!=null)w.gDi().eR(0)},
eAe(d){return new B.crd(d)},
e6V(d,e){var w=Math.max(0,Math.max(e.a-d.c,d.a-e.c)),v=Math.max(0,Math.max(e.b-d.d,d.b-e.d))
return w*w+v*v},
dSL(d,e,f,g,h){var w
if(d.a.f.y1==null)return e
if(!isFinite(e)||e<=0||!isFinite(f)||!isFinite(g)||f<=0||g<=0)return 0
w=Math.max(1,D.m.ah(Math.min(d.gkr().a,d.a.f.xr),12))
return Math.max(1/Math.min(f,g),Math.min(e,Math.sqrt(w/Math.max(f*g,h))))},
e6Y(d,e,f,g,h,i){var w,v
if(!B.a1D(d,e)){g.p()
return!1}w=g.a
v=h.bWr(0,!0,e.b.k(0,f),new B.crb(d,i,e,f,g),w.c*w.d*8)
if(v==null){e.a=!0
g.p()
return!1}g.c=v
return!0},
eAa(d,e,f,g,h){var w,v,u,t
if(!B.a1D(d,e))return!1
w=f.gde(f)*g
v=f.gbd(f)*g
if(w<1||v<1)return!1
if(!B.dSM(d,e.x,f.gc_(),g))return!1
if(!e.c.V(0,f.gc_()))u=!h||e.b.k(0,f.gc_())
else u=!1
if(u){B.aOj(d,e,f,w,v,g)
return!1}u=e.d
t=u.h(0,f.gc_())
if(t!=null)t.T(0)
t=d.c==null
if(!t)d.a.toString
if(t)return!1
u.m(0,f.gc_(),A.cB(d.a.f.cu.e,new B.cr8(d,e,f,w,v,g)))
return!0},
aOj(d,e,f,g,h,i){return B.eA4(d,e,f,g,h,i)},
eA4(d,e,f,g,a0,a1){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j,i,h
var $async$aOj=A.h(function(a2,a3){if(a2===1){s.push(a3)
w=t}for(;;)switch(w){case 0:h={}
h.a=g
h.b=a0
h.c=a1
if(!B.a1D(d,e)){w=1
break}if(!B.dSM(d,e.x,f.gc_(),a1)){w=1
break}q=a1
l=e.c.h(0,f.gc_())
if(l!=null&&!l.e&&l.b===a1){w=1
break}p=f.a6a()
o=e.b.k(0,f.gc_())?C.Rt:C.GX
if(!e.bVa(f.gc_(),p,o)){w=1
break}e.bTM(f.gc_(),p)
n=null
m=0
t=3
w=6
return A.b(A.dQk(new B.cqP(h,d,p,n,f,e,o,q,m),x.H),$async$aOj)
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
i=i?null:J.bF(j)
if(i===!0)k.H(0,h)
if(d.c!=null&&p.a)B.jT(d,!1)
if(d.c!=null&&e===d.id){h=d.d
if(h!=null)h.gDi().eR(0)}w=r.pop()
break
case 5:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$aOj,v)},
eAb(d,a0,a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e={}
e.a=a2
if(!B.a1D(d,a0))return f
w=d.x.a[a1.gc_()-1]
v=w.fZ(a3)
u=v.c-v.a
t=v.d-v.b
a2=B.dSL(d,a2,u,t,a4)
e.a=a2
if(u<1||t<1)return f
s=B.edc(w,v,a2,0)
r=s==null
if(!r)q=s.f<1||s.r<1
else q=!1
if(q)return f
p=Math.min(d.gkr().a,d.a.f.xr)
o=a4>0?u*t/a4:0
u=r?f:s.f*s.r
if(u==null)u=0
n=Math.max(u,D.l.eN(p/12*o))
u=new B.cra(e,n,w,v)
m=a0.e.h(0,a1.gc_())
if(m!=null&&!m.e&&u.$1(m.f)){a0.aOH(a1.gc_())
return new A.a1R(!0,m.f.b,e.a)}t=a0.w
l=t.h(0,a1.gc_())
if(l!=null&&!l.b.a&&u.$1(l.c))return new A.a1R(!1,l.c.b,e.a)
r=a0.y
q=r.h(0,a1.gc_())
k=q==null?f:q.c
j=k!=null&&u.$1(k)?k:B.edc(w,v,e.a,Math.min(n,D.m.ah(d.gkr().ca1(),12)))
if(j==null)return f
i=new A.a1R(!1,j.b,e.a)
if(!B.dSM(d,r,a1.gc_(),j))return i
e=t.h(0,a1.gc_())
if(e!=null){e.a.T(0)
e.b.T(0)}h=a1.a6a()
g=A.eh()
g.sf9(new B.aOf(A.cB(d.a.f.cu.f,new B.cr9(a0,a1,g,d,h,j)),h,j))
t.m(0,a1.gc_(),g.bk())
return i},
cqQ(d,e,f,g,h){return B.eA5(d,e,f,g,h)},
eA5(a3,a4,a5,a6,a7){var w=0,v=A.l(x.eG),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$cqQ=A.h(function(a8,a9){if(a8===1){s.push(a9)
w=t}for(;;)switch(w){case 0:a1=new B.cqR(a3,a4,a7,a5,a6)
if(!a1.$0()){u=null
w=1
break}q=new B.cqS(a3,a7,a4,a5,a6)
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
h=f.cbh(l*k*12,d)
if(h==null){a4.a=!0
u=null
w=1
break}t=4
f=a3.gai7()
a3.a.toString
w=7
return A.b(B.XW(a5,C.vN,f,a7,null,j,o,p,k,C.Rt,l,n,m),$async$cqQ)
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
break}if(!B.e6Y(a3,a4,a5.gc_(),g,h,!0)){u=null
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
return A.k($async$cqQ,v)},
dSM(d,e,f,g){var w,v=e.h(0,f)
if(v==null)return!0
if(J.A(v.c,g))return v.a<3&&!v.gao9()
w=e.H(0,f)
if(w!=null)w.p()
return!0},
dSN(d,e,f,g,h){var w=e.h(0,f),v=w==null
if(v||!J.A(w.c,g)){if(!v)w.p()
w=new B.rf(g,h.i("rf<0>"))
e.m(0,f,w)}w.c90(B.eAg(d))},
eAg(d){return new B.crh(d)},
e76(d,e,f){d.ba=e
d.aY=f
B.jT(d,!1)},
eAn(d,e){if(d.bJ&&d.bf!==D.fR)return
d.ap=C.Jx
d.aC=!1
d.ba=null
d.x1=B.a1E(d,B.LQ(d,e.a))
d.x2=null
B.LR(d,!0)
d.a2h()},
eAv(d){return new B.csv(d)},
eAw(d){return new B.csw(d)},
eAu(d){return new B.csu(d)},
e74(d,e){var w
if(d.ap!==C.Jx)return
w=B.a1E(d,e)
if(w!=null){d.x2=w
B.LR(d,!0)}},
LR(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null
d.gV2()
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
n=B.btw(o[p.b],r,q)
m=p.gaRj()
m=m==null?i:m.f
d.aa=new B.ne(n,m==null?C.mC:m,C.vO,u,t)
t=B.btw(o[p.c-1],r,q)
o=p.gaTl()
o=o==null?i:o.f
d.ae=new B.ne(t,o==null?C.mC:o,C.Ru,u,s)}else{u=t<s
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
m=B.btw(s,n[m],d.x.a[m])
o=new B.pD(u,t,o).gaRj()
s=o==null?i:o.f
d.aa=new B.ne(m,s==null?C.mC:s,C.vO,u,t)
u=k.a
t=k.b
s=u.c[t]
o=d.w.Q
o===$&&A.f()
n=u.a-1
n=B.btw(s,o[n],d.x.a[n])
o=new B.pD(u,0,t+1).gaTl()
s=o==null?i:o.f
d.ae=new B.ne(n,s==null?C.mC:s,C.Ru,u,t)}}j=d.xr
if(j!=null)u=!j.a.u(0,d.x1)||!j.b.u(0,d.x2)
else u=!1
if(u)d.xr=null
if(e){d.aG_()
B.jT(d,!1)}},
a1E(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
if(e==null)return null
for(w=d.y.ami(e),v=w.length,u=e.a,t=e.b,s=d.p2,r=0;r<w.length;w.length===v||(0,A.I)(w),++r){q=w[r]
p=d.x.a[q]
if(!p.k(0,e))continue
o=d.w.Q
o===$&&A.f()
n=o[q]
m=B.aj8(d,q+1,!0,new B.cs1(d))
if(m==null)continue
o=p.a
l=p.b
k=B.bru(new A.v(u+-o,t+-l),n,new A.ao(p.c-o,p.d-l))
j=s.aRA(m).aTU(m.c,k,8)
if(j!=null)return new B.IX(m,j)}return null},
aOo(d){var w
d.a.toString
w=d.bf
return w===D.dm},
a1D(d,e){var w=!1
if(d.c!=null){d.a.toString
w=e===d.id||d.tU}return w},
aja(d,e){var w,v,u,t
if(d.tU===e)return
d.tU=e
if(e)return
w=d.k1
w.Tc()
w.am1()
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
eAo(c2,c3,c4,c5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8=null,b9=new B.csk(c2,c3),c0=new B.csj(b9,c2,c3),c1=B.dSK(c2)
c2.a.toString
c2.gV2()
w=c1==null||c2.aa==null||c2.ae==null
if(w){B.aja(c2,!1)
return c0.$0()}v=B.aOk(c2,c2.aa.a,c1)
u=B.aOk(c2,c2.ae.a,c1)
if(v==null||u==null){B.aja(c2,!1)
return c0.$0()}t=b8
s=b8
r=b8
q=b8
p=b8
o=b8
n=b8
m=b8
if((B.aOo(c2)||c2.aT===D.dm)&&c2.ap!==C.Jx){c2.a.toString
l=B.eAr(c2)
w=c2.aa
if(w!=null){if(c2.ap===C.hB)k=C.amU
else k=c2.hA===C.hB?C.amT:C.amS
switch(w.b.a){case 0:case 3:s=c4.a-v.a
r=c4.b-v.b
break
case 1:t=v.c+0
r=c4.b-v.b
break
case 2:t=v.c+0
r=c4.b-v.b
break}n=l.$3(c3,w,k)}w=c2.ae
if(w!=null){if(c2.ap===C.i_)k=C.amU
else k=c2.hA===C.i_?C.amT:C.amS
c2.a.toString
switch(w.b.a){case 0:case 3:q=u.c+0
p=u.d+0
break
case 1:o=c4.a-u.a
p=u.d+0
break
case 2:o=c4.a-u.a
p=u.d+0
break}m=l.$3(c3,w,k)}}else c2.hK=c2.jr=null
w=c2.ap
switch(w.a){case 2:w=c2.x1
w.toString
j=c2.x2
j.toString
w=w.as1(0,j)?C.hB:C.i_
break
case 3:w=c2.x1
w.toString
j=c2.x2
j.toString
w=w.as1(0,j)?C.i_:C.hB
break
default:break}i=new B.csl()
h=new B.csm(c4)
g=new B.cs2(c4,h)
c2.a.toString
j=w===C.hB
f=!j
e=!f||w===C.i_
d=b8
if(e){if(j){e=c2.aa
e.toString
a0=e}else if(w===C.i_){e=c2.ae
e.toString
a0=e}else{if(c2.ao===C.hB){e=c2.aa
e.toString}else{e=c2.ae
e.toString}a0=e}e=c2.aT
if(e===D.dm){e=B.eAy(c2)
a1=c2.d
a1.toString
a2=e.$3(a0,a1,C.BB)}else a2=!1
if(a2){a3=j?v:u
if(j){j=c2.hK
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
a6=new A.v(e+(a5.a-(e-j.a/2)),a6.b)}j=B.eAt(c2)
a7=j.$3(a0,C.BB,a6)
a8=B.eAk(c2,c3,a7,C.BB)
l=B.eAs(c2)
d=l.$7(c3,a0,C.BB,a8,new A.ao(a7.c-a7.a,a7.d-a7.b),c2.bG,a5)
if(d!=null&&!i.$1(d)){j=c2.mw!=null?D.dp:D.Z
d=A.arI(b8,new B.Ll(d,new B.cs3(c2,c3),new A.z("magnifier",x.O)),D.aF,j,C.fcF,a5.a,b8,a5.b,b8)
c2.mw=c2.lV}}else c2.lV=c2.mw=null}j=d!=null
B.aja(c2,j)
c2.a.toString
e=c2.aT
a1=c2.ba
a9=a1==null
b0=!a9
if(b0)b1=!0
else{b1=e===D.dm&&c2.aa!=null&&c2.ae!=null&&c2.ap===C.l1
if(b1)c2.aY=C.amP}e=!1
if(b1)if(c2.ap===C.l1){if(a9){e=c2.ao
e=e===C.hB||e===C.i_||c2.aC}else e=!0
e=e&&c5}if(e){b2=b0?c2.aU3(c3,a1):b8
e=c2.aK
if(!e&&b2!=null)b3=b2
else{if(e){c2.aK=!1
e=c2.jr
b3=e==null?b8:new A.v(e.c,e.d)
if(b3==null){e=c2.hK
b3=e==null?b8:e.gbl()}}else b3=b8
if(b3==null)b3=c2.bG
e=c2.hK
if(e!=null&&c2.jr!=null){a1=c2.aa
switch(a1==null?b8:a1.b){case C.mC:if(e.dX(16).k(0,b3))b3=new A.v(v.a+0,v.d+8)
b4=v.jM(u)
if(b4.d-b4.b<60&&b4.c-b4.a<250){e=c2.jr
b3=new A.v(e.c,e.d)}e=c2.jr
if(e.dX(16).k(0,b3))b3=new A.v(e.c,e.d)
break
case C.GY:case C.zr:b5=b3.am(0,e.gbl()).gpx()
a1=c2.jr
b3=b5<b3.am(0,a1.gbl()).gpx()?new A.v(e.a+8,e.d+8):new A.v(a1.c+8,a1.b+8)
break}c2.ba=c2.c5y(c3,b3)}}b6=b9.$3(b3,b8,c2.aY)
if(b6!=null&&!i.$1(b6)){e=c2.ao
a1=e===C.hB
if(a1)a0=c2.aa
else a0=e===C.i_?c2.ae:b8
a3=a1?v:u
a4=a1?c2.hK:c2.jr
e=c2.zE
if(b2!=null)b7=h.$2(b2,e==null?b8:new A.ao(e.c-e.a,e.d-e.b))
else{e=e==null?b8:new A.ao(e.c-e.a,e.d-e.b)
e=g.$5(e,a3,a4,a0,c2.bG)
b7=e==null?D.N:e}b6=A.bf(b8,new B.Ll(b6,new B.cs4(c2,c3),new A.z("contextMenu",x.O)),b8,C.fcE,b7.a,b8,b7.b,b8)}else c2.zE=null}else b6=b8
if(!f||w===C.i_)c2.ao=w
w=A.a([],x.p)
if(n!=null){f=c2.ap===C.hB?C.au4:C.au3
w.push(A.bf(r,A.kt(A.cK(b8,new B.Ll(n,new B.cs5(c2,c3),new A.z("anchorA",x.O)),D.G,!1,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,B.e75(c2),new B.csb(c2),new B.csc(c2),new B.csd(c2),b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,!1,D.aJ),f,b8,b8,new B.cse(c2),new B.csf(c2),new B.csg(c2),!0),b8,C.fcC,t,s,b8,b8))}if(m!=null){f=c2.ap===C.i_?C.au4:C.au3
w.push(A.bf(b8,A.kt(A.cK(b8,new B.Ll(m,new B.csh(c2,c3),new A.z("anchorB",x.O)),D.G,!1,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,B.e75(c2),new B.csi(c2),new B.cs6(c2),new B.cs7(c2),b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,b8,!1,D.aJ),f,b8,b8,new B.cs8(c2),new B.cs9(c2),new B.csa(c2),!0),b8,C.fcD,q,o,p,b8))}if(j)w.push(d)
if(b6!=null)w.push(b6)
return w},
eAy(d){return new B.csy(d)},
aOm(d,e,f,g){var w,v=null,u={},t=B.eAc(d,e)
u.a=u.b=null
switch(g.a){case 0:w=new A.X(t.j(0.7),!0)
break
case 2:w=new A.X(t.j(1),!1)
break
case 1:w=new A.X(t.j(1),!0)
break
default:w=v}u.b=w.a
u.a=w.b
return A.eO(v,v,v,new B.a0z(new B.crX(u,f),new B.crY(),v),new A.ao(30,30))},
eAj(d,e,f,g){var w,v=null
switch(f.b.a){case 0:w=x.v
if(f.c===C.vO){w=new A.bW($.aH().r,D.an,v,v,A.a([],w))
w.L(new A.cQ(30,0))
w.L(new A.bj(30,30))
w.L(new A.bj(0,30))
w.L(new A.dP())
return B.aOm(d,e,w,g)}else{w=new A.bW($.aH().r,D.an,v,v,A.a([],w))
w.L(new A.cQ(0,0))
w.L(new A.bj(30,0))
w.L(new A.bj(0,30))
w.L(new A.dP())
return B.aOm(d,e,w,g)}case 1:case 2:w=x.v
if(f.c===C.vO){w=new A.bW($.aH().r,D.an,v,v,A.a([],w))
w.L(new A.cQ(0,30))
w.L(new A.bj(30,30))
w.L(new A.bj(0,0))
w.L(new A.dP())
return B.aOm(d,e,w,g)}else{w=new A.bW($.aH().r,D.an,v,v,A.a([],w))
w.L(new A.cQ(0,0))
w.L(new A.bj(30,0))
w.L(new A.bj(30,30))
w.L(new A.dP())
return B.aOm(d,e,w,g)}case 3:w=new A.bW($.aH().r,D.an,v,v,A.a([],x.v))
w.L(new A.cQ(0,0))
w.L(new A.bj(30,0))
w.L(new A.bj(30,30))
w.L(new A.bj(0,30))
w.L(new A.dP())
return B.aOm(d,e,w,g)}},
eAr(d){return new B.csq(d)},
eAm(d,e,f,g){var w,v,u,t,s=e.d,r=s.c[e.e],q=d.w.Q
q===$&&A.f()
w=r.c-r.a
v=r.b-r.d
switch(q[s.a-1].gm3().a&1){case 0:s=new A.X(w,v)
break
default:s=new A.X(v,w)
break}u=e.b
A:{if(C.mC===u||C.GY===u||C.GZ===u){s=new A.aG(s.b,2,0.2)
break A}if(C.zr===u){s=new A.aG(s.a,0.2,2)
break A}s=null}t=s.a
q=e.a
w=t*s.b
s=t*s.c
return new A.ae(q.a-w,q.b-s,q.c+w,q.d+s)},
eAt(d){return new B.cst(d)},
eAk(d,e,f,g){return A.dh(new B.cs_(f,d))},
eAs(d){return new B.csr(d)},
eAi(d,e,f){var w,v,u,t,s=null,r=x.lu,q=A.a([],r),p=f.f,o=p.w.z
p=(o==null?s:(o.a&16)!==0)!==!1&&p.x1!=null&&p.x2!=null
if(p)q.push(new A.iH(new B.crV(f),D.CF,s,s))
p=f.f.aC
if(!p)q.push(new A.iH(new B.crW(f),D.CG,s,s))
d.a.toString
if(q.length===0)return s
w=A.eB(e,D.bQ,x.aD)
r=A.a([],r)
for(p=q.length,v=0;v<q.length;q.length===p||(0,A.I)(q),++v){u=q[v]
if(u.d==null){o=u.b
o=B.eAl(d,o==null?u.gdw(0).b:o,w)
t=u.gdw(0)
r.push(new A.iH(u.a,s,t,o))}else r.push(u)}return new A.bV(D.aO,s,s,B.eeK(e,new A.Uv(r,new A.Rr(f.b,f.c),s)),s)},
eAq(d){return new B.csp(d)},
eAl(d,e,f){var w,v=null,u="Select all",t="Search Web"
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
aOn(d){var w=d.bN
if(w!=null)w.aX(0)
d.bv=null
d.ap=C.l1
d.a.toString
B.aja(d,!1)},
e75(d){return new B.css(d)},
dSP(d){var w=d.bv
if(w!=null&&d.c!=null&&d.w!=null&&d.x!=null)B.e73(d,B.LQ(d,w))},
eAp(d,e){var w,v,u,t,s,r=D.l.U((e.a-d.I.a)/1e6,0,0.05)
d.I=e
w=d.bv
v=d.as
if(w==null||v==null)return
u=B.dSI(d,w)
if(u==null)return
t=new B.cso()
s=new A.v(t.$2(u.a,v.a),t.$2(u.b,v.b)).aW(0,r)
if(!s.u(0,D.N))B.aOi(d,new B.csn(s,d))
B.dSP(d)},
eAx(d){return new B.csx(d)},
e7_(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=B.a1E(d,e)
if(l!=null)return l
w=d.y.aTT(e)
v=d.x.a
if(w==null)return m
u=B.aj8(d,w+1,!0,m)
if(u==null||u.c.length===0)return m
t=v[w]
s=t.a
r=t.b
q=e.am(0,new A.v(s,r))
p=d.w.Q
p===$&&A.f()
o=B.bru(q,p[w],new A.ao(t.c-s,t.d-r))
n=d.p2.aRA(u).c5n(u.c,o)
return n==null?m:new B.IX(u,n)},
e71(d,e,f){var w,v,u,t,s,r,q
if(d.bJ&&d.b1==null)return
w=f.a
v=B.LQ(d,w)
u=e===C.hB
t=u?d.aa:d.ae
if(v==null||t==null)return
s=t.a
r=B.a1E(d,s.gbl())
if(r==null)return
q=d.b1
if(q!=null)q.T(0)
d.b1=null
d.bJ=!1
B.aOn(d)
d.ap=e
d.aC=!1
d.ba=null
if(u){d.y2=new A.v(s.a,s.b).am(0,v)
d.x1=r}else{d.y2=new A.v(s.c,s.d).am(0,v)
d.x2=r}d.bv=w
d.I=D.Z
w=d.bN;(w==null?d.bN=d.K1(B.eAx(d)):w).jW(0)
B.LR(d,!0)
d.a2h()
d.a.toString},
e73(d,e){var w,v,u,t=null
if(e==null)return!1
w=d.ap
if(w===C.hB){w=d.y2
w.toString
v=B.e7_(d,e.ag(0,w))
if(v==null)return!1
w=d.x1
w=w==null?t:w.a
if(J.A(w,v.a)){w=d.x1
w=w==null?t:w.b
w=w===v.b}else w=!1
if(w)return!0
d.x1=v}else if(w===C.i_){w=d.y2
w.toString
u=B.e7_(d,e.ag(0,w))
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
e72(d,e,f){if(d.bJ)return
if(d.bv==null)return
d.bv=f.a
d.ba=null
B.dSP(d)
if((e===C.hB?d.aa:d.ae)!=null)d.a.toString},
e70(d,e,f){if(d.bv==null)return
B.e73(d,B.LQ(d,f.a))
B.aOn(d)
if((e===C.hB?d.aa:d.ae)!=null)d.a.toString
d.ap=C.l1
d.aC=!1
B.LR(d,!0)},
cs0(d,e){B.aOn(d)
B.aja(d,!1)
d.ba=d.aa=d.ae=d.x1=d.x2=null
d.aC=!1
B.LR(d,e)},
dR7(d,e){var w=d.a
return new A.v(e.a/2-w[12],e.b/2-w[13]).fq(0,w[0])},
B1(d,e,f){var w=B.dR7(d,e),v=f*2,u=d.a[0]
return A.eq(w,(e.b-v)/u,(e.a-v)/u)},
etU(d,e,f){return new A.ae(d.a-e,d.b-f,d.c+e,d.d+f)},
ecs(d){var w,v
if(d==null)return
w=A.ax(d)
v=d.a
if(w===C.f3_){v.toString
B.jT(v,!1)}else{v.toString
B.jT(v,!0)}},
eMk(d,e){var w,v=d.a,u=v==null?null:v.cH
if(u!=null){w=v.x
w=w==null?null:w.a.length
w=w!==e.a.length}else w=!0
if(w)return!1
u.$1(e)
return!0},
E2:function E2(d,e){this.a=d
this.b=e},
aOq:function aOq(d,e,f){var _=this
_.a=d
_.b=e
_.c=!1
_.Y$=0
_.a1$=f
_.b_$=_.bb$=0},
csA:function csA(d){this.a=d},
B2:function B2(d){this.a=null
this.b=d
this.c=$},
btH:function btH(d){this.a=d},
cq5:function cq5(d,e,f,g,h,i,j,k,l){var _=this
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
cq8:function cq8(){},
cq9:function cq9(){},
cqa:function cqa(){},
cqb:function cqb(){},
cq6:function cq6(){},
cqc:function cqc(d){this.a=d},
cqi:function cqi(){},
cqh:function cqh(d,e,f){this.a=d
this.b=e
this.c=f},
cq7:function cq7(d){this.a=d},
cqd:function cqd(d){this.a=d},
cqg:function cqg(){},
cqe:function cqe(d){this.a=d},
cqf:function cqf(d){this.a=d},
rf:function rf(d,e){var _=this
_.c=d
_.a=0
_.b=null
_.$ti=e},
akB:function akB(){},
aOf:function aOf(d,e,f){this.a=d
this.b=e
this.c=f},
a2J:function a2J(d,e){this.a=d
this.b=e},
SV:function SV(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cpH:function cpH(d,e,f){this.a=d
this.b=e
this.c=f},
q5:function q5(d,e,f){var _=this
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
c2x:function c2x(d,e){var _=this
_.a=!1
_.b=null
_.c=d
_.d=e},
cqK:function cqK(d){this.a=d},
cqN:function cqN(d){this.a=d},
cqI:function cqI(d){this.a=d},
cqJ:function cqJ(d){this.a=d},
cqL:function cqL(d){this.a=d},
cqC:function cqC(d){this.a=d},
cqD:function cqD(d){this.a=d},
cqE:function cqE(d){this.a=d},
cqF:function cqF(d){this.a=d},
cqH:function cqH(d){this.a=d},
cqO:function cqO(d){this.a=d},
cqM:function cqM(d){this.a=d},
cqy:function cqy(d,e){this.a=d
this.b=e},
cqw:function cqw(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
cqx:function cqx(d,e){this.a=d
this.b=e},
cqz:function cqz(d,e,f){this.a=d
this.b=e
this.c=f},
bt6:function bt6(d,e){this.a=d
this.c=e},
cq4:function cq4(d){this.a=d},
aOd:function aOd(d,e,f){this.f=d
this.b=e
this.a=f},
a0z:function a0z(d,e,f){this.b=d
this.c=e
this.a=f},
bXP:function bXP(d,e){var _=this
_.a=d
_.b=$
_.c=e
_.e=_.d=null},
bXQ:function bXQ(d){this.a=d},
crg:function crg(d){this.a=d},
crf:function crf(d){this.a=d},
cqX:function cqX(){},
cqY:function cqY(d,e){this.a=d
this.b=e},
cqZ:function cqZ(){},
cr6:function cr6(d,e){this.a=d
this.b=e},
cr7:function cr7(d){this.a=d},
cqW:function cqW(d,e,f){this.a=d
this.b=e
this.c=f},
cr_:function cr_(d,e){this.a=d
this.b=e},
cr0:function cr0(d){this.a=d},
cr1:function cr1(d){this.a=d},
cr2:function cr2(d,e,f){this.a=d
this.b=e
this.c=f},
cr3:function cr3(d){this.a=d},
cr4:function cr4(d){this.a=d},
cr5:function cr5(d,e){this.a=d
this.b=e},
cqV:function cqV(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cqT:function cqT(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cqU:function cqU(d,e,f){this.a=d
this.b=e
this.c=f},
crc:function crc(d){this.a=d},
crd:function crd(d){this.a=d},
crb:function crb(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cr8:function cr8(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cqP:function cqP(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
cra:function cra(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cr9:function cr9(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cqR:function cqR(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cqS:function cqS(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
crh:function crh(d){this.a=d},
csv:function csv(d){this.a=d},
csw:function csw(d){this.a=d},
csu:function csu(d){this.a=d},
cs1:function cs1(d){this.a=d},
csk:function csk(d,e){this.a=d
this.b=e},
csj:function csj(d,e,f){this.a=d
this.b=e
this.c=f},
csl:function csl(){},
csm:function csm(d){this.a=d},
cs2:function cs2(d,e){this.a=d
this.b=e},
cs3:function cs3(d,e){this.a=d
this.b=e},
cs4:function cs4(d,e){this.a=d
this.b=e},
cse:function cse(d){this.a=d},
csf:function csf(d){this.a=d},
csg:function csg(d){this.a=d},
csc:function csc(d){this.a=d},
csd:function csd(d){this.a=d},
csb:function csb(d){this.a=d},
cs5:function cs5(d,e){this.a=d
this.b=e},
cs8:function cs8(d){this.a=d},
cs9:function cs9(d){this.a=d},
csa:function csa(d){this.a=d},
cs6:function cs6(d){this.a=d},
cs7:function cs7(d){this.a=d},
csi:function csi(d){this.a=d},
csh:function csh(d,e){this.a=d
this.b=e},
csy:function csy(d){this.a=d},
crX:function crX(d,e){this.a=d
this.b=e},
crY:function crY(){},
csq:function csq(d){this.a=d},
cst:function cst(d){this.a=d},
cs_:function cs_(d,e){this.a=d
this.b=e},
crZ:function crZ(d,e,f){this.a=d
this.b=e
this.c=f},
csr:function csr(d){this.a=d},
csp:function csp(d){this.a=d},
crV:function crV(d){this.a=d},
crW:function crW(d){this.a=d},
css:function css(d){this.a=d},
csx:function csx(d){this.a=d},
cso:function cso(){},
csn:function csn(d,e){this.a=d
this.b=e},
aOp:function aOp(d,e,f){var _=this
_.ax=d
_.ch=_.ay=!1
_.a=e
_.Y$=0
_.a1$=f
_.b_$=_.bb$=0},
csz:function csz(d){this.a=d},
a2x:function a2x(d,e){this.a=d
this.b=e},
a2d:function a2d(d,e){this.a=d
this.b=e},
IX:function IX(d,e){this.a=d
this.b=e},
ne:function ne(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
azF:function azF(d,e){this.a=d
this.b=e},
XX:function XX(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.x=_.w=_.r=$},
bth:function bth(d){this.a=d},
bti:function bti(){},
azA:function azA(d,e){this.a=d
this.b=e},
Y1:function Y1(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.f=f
_.r=g
_.a=h},
aj9:function aj9(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0){var _=this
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
_.bN=_.bv=_.y2=null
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
_.eo=_.ez=_.da=_.en=null
_.eA=!1
_.aw=_.X=_.fY=null
_.b8=0
_.aR=_.ib=_.es=_.cH=_.P=null
_.mv=u
_.mw=_.lV=_.jr=_.hK=_.fD=_.dq=null
_.tU=!1
_.zE=null
_.hA=v
_.pC=$
_.a7e=null
_.el$=w
_.bP$=a0
_.c=_.a=null},
cru:function cru(){},
crv:function crv(){},
crq:function crq(d,e,f){this.a=d
this.b=e
this.c=f},
crm:function crm(d){this.a=d},
crn:function crn(d){this.a=d},
cro:function cro(d,e){this.a=d
this.b=e},
crp:function crp(){},
crt:function crt(d){this.a=d},
crw:function crw(d,e){this.a=d
this.b=e},
crs:function crs(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
crR:function crR(d){this.a=d},
crS:function crS(d){this.a=d},
crQ:function crQ(d){this.a=d},
crM:function crM(d){this.a=d},
crO:function crO(d){this.a=d},
crP:function crP(d){this.a=d},
crN:function crN(d){this.a=d},
crL:function crL(d){this.a=d},
crJ:function crJ(d){this.a=d},
crK:function crK(d){this.a=d},
crI:function crI(d){this.a=d},
crA:function crA(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
crB:function crB(d,e){this.a=d
this.b=e},
crC:function crC(d,e,f){this.a=d
this.b=e
this.c=f},
crD:function crD(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
crE:function crE(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
crz:function crz(d){this.a=d},
cry:function cry(d){this.a=d},
crj:function crj(){},
crk:function crk(){},
crl:function crl(){},
crx:function crx(d){this.a=d},
crr:function crr(d){this.a=d},
crF:function crF(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
crG:function crG(d,e){this.a=d
this.b=e},
crH:function crH(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
crT:function crT(d){this.a=d},
crU:function crU(d){this.a=d},
ap3:function ap3(){},
btI:function btI(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
btJ:function btJ(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1){var _=this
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
_.bv=t
_.ae=u
_.ap=v
_.aC=w
_.cu=a0
_.Y=a1},
aad:function aad(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.f=g},
Pu:function Pu(d,e){this.a=d
this.b=e},
Pv:function Pv(d,e){this.a=d
this.b=e},
B3:function B3(){},
qM:function qM(d,e){this.a=d
this.b=e},
aaf:function aaf(){},
Y2:function Y2(d,e){this.a=d
this.b=e},
azG:function azG(d,e,f){this.a=d
this.e=e
this.f=f},
btK:function btK(){},
azH:function azH(){},
cri:function cri(){this.a=null},
eSy(d,e){var w=d.b,v=e.b
if(w==null||v==null)return!1
return w.d!==v.d},
btM:function btM(){},
aag:function aag(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aah:function aah(d,e){this.a=d
this.d=e},
btL:function btL(d,e,f,g,h){var _=this
_.a=null
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h},
btO:function btO(){},
azI:function azI(){},
btN:function btN(){},
btQ:function btQ(){},
bHS:function bHS(){this.a=""},
esC(d){var w,v,u,t=new Uint16Array(511)
for(w=0;w<511;++w){v=w/510
u=d.$1(v)
if(!isFinite(u)||u<0||u>1)throw A.y(A.he(u,"transform("+A.n(v)+")","Expected a finite lightness from 0 to 1"))
t[w]=D.l.ac(u*510)}return new B.aa4(D.R2.bUS(t))},
aa4:function aa4(d){this.a=d
this.b=$},
bsV:function bsV(){},
bsW:function bsW(d,e,f){this.a=d
this.b=e
this.c=f},
esD(d){return D.c.eB(C.ci8,new B.bsX(d.toLowerCase()),new B.bsY())},
azt:function azt(d,e,f){this.a=d
this.b=e
this.c=f},
pC:function pC(d,e,f){this.c=d
this.a=e
this.b=f},
bsX:function bsX(d){this.a=d},
bsY:function bsY(){},
bt1(d,e){var w=0,v=A.l(x.H),u
var $async$bt1=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:w=3
return A.b(d.a2V(e,!0),$async$bt1)
case 3:w=1
break
case 1:return A.j(u,v)}})
return A.k($async$bt1,v)},
rW:function rW(){},
Pq:function Pq(){},
wb:function wb(d,e){this.a=d
this.b=e},
azu:function azu(d){this.b=d},
azx:function azx(){},
azC:function azC(){},
azy:function azy(d,e,f,g,h){var _=this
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
dR8(d,e){var w=0,v=A.l(x.a),u
var $async$dR8=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:u=B.btE(d,d.gc_())
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dR8,v)},
esF(d){var w=d.ga6B(d).y,v=w.$ti.i("dW<1>"),u=v.i("p5<c4.T>")
return new A.et(new B.bt7(d),new A.p5(new B.bt8(d),new A.dW(w,v),u),u.i("et<c4.T,y3>"))},
azz(d,e){var w=0,v=A.l(x.jK),u,t=2,s=[],r=[],q,p,o,n,m,l
var $async$azz=A.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=d.ga6B(d).Q
l===$&&A.f()
n=l[d.gc_()-1]
if(n.giQ()){u=n
w=1
break}q=new A.bC(new A.aT($.b9,x.oj),x.ck)
l=new B.btc(q)
m=new B.btd(q)
p=B.esF(d).hb(new B.bt9(l),new B.bta(l),m)
o=null
if(e!=null)e.cZ(new B.btb(l),m,x.H)
t=3
w=6
return A.b(q.a,$async$azz)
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
if(l!=null)J.a3T(l)
w=7
return A.b(J.a3T(p),$async$azz)
case 7:w=r.pop()
break
case 5:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$azz,v)},
esJ(d,e){if(e===d.gc_())return d
return B.esI(d,e)},
fN:function fN(){},
btj:function btj(){},
bt8:function bt8(d){this.a=d},
bt7:function bt7(d){this.a=d},
btc:function btc(d){this.a=d},
btd:function btd(d){this.a=d},
bt9:function bt9(d){this.a=d},
bta:function bta(d){this.a=d},
btb:function btb(d){this.a=d},
Pt:function Pt(d,e){this.a=d
this.b=e},
bsT:function bsT(d,e){this.a=d
this.b=e},
E1:function E1(){},
aaa:function aaa(d,e){this.a=d
this.b=e},
btk(d,e){if(e.b(d))return d
if(d instanceof B.IW)return B.btk(d.a,e)
return null},
esH(d,e){var w
for(w=d;;){if(e.$1(w))return w
if(w instanceof B.IW)w=w.a
else return null}},
esI(d,e){var w=B.esH(d,new B.btm())
w.toString
return new B.IW(w,e)},
IW:function IW(d,e){this.a=d
this.b=e},
btm:function btm(){},
y3:function y3(){},
aab:function aab(d,e){this.a=d
this.b=e},
XZ:function XZ(d,e){this.a=d
this.b=e},
e2p(d){var w,v=$.egt()
A.h5(d)
w=v.a.get(d)
if(w==null){w=x.S
w=new B.azB(A.H(w,x.a),A.H(w,x.gE),A.H(w,w),A.au(w),new A.X(!1,!1))
w.bCT(0,d)
v.m(0,d,w)
v=w}else v=w
return v},
e2o(d){var w=d.d
return 256+d.b.length*2+d.c.length*64+w.cf(w,0,new B.btr())},
azB:function azB(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=0
_.w=h},
bts:function bts(d){this.a=d},
btt:function btt(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
btu:function btu(d,e,f){this.a=d
this.b=e
this.c=f},
btp:function btp(d){this.a=d},
btq:function btq(d){this.a=d},
btr:function btr(){},
bto:function bto(d,e){this.a=d
this.b=e},
btn:function btn(d,e){this.a=d
this.b=e},
azD:function azD(d,e){this.a=d
this.b=e},
y4:function y4(d,e){this.a=d
this.b=e},
Y0(d,e,f){var w,v,u,t,s,r,q,p,o,n,m
if(f==null)f=0
if(e==null)e=J.aq(d)
for(w=J.CL(d,f).jx(0,e-f),v=w.$ti,w=new A.bi(w,w.gD(0),v.i("bi<at.E>")),v=v.i("at.E"),u=1/0,t=-1/0,s=-1/0,r=1/0;w.t();){q=w.d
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
btv:function btv(){},
lF:function lF(d,e){this.a=d
this.b=e},
qN:function qN(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
pD:function pD(d,e,f){this.a=d
this.b=e
this.c=f},
aac:function aac(d,e,f){this.a=d
this.b=e
this.c=f},
btE(d,e){var w=0,v=A.l(x.a),u,t,s
var $async$btE=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:w=3
return A.b(d.L0(),$async$btE)
case 3:t=g
s=t==null?new B.Ps("",C.ac5):t
u=B.esN(s,e)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$btE,v)},
esN(d,e){var w,v,u,t,s,r,q,p,o,n=B.esM(d,!0),m=A.a([],x.jf),l=n.a,k=new B.k1(e,n.c,l,new AX.lM(m,x.b4))
for(w=n.b,v=w.length,u=x.hO,t=0,s=0;s<w.length;w.length===v||(0,A.I)(w),++s,t=p){r=w[s]
q=r.b
p=t+q
o=new B.ae1(l,t,p-t,u)
m.push(new B.qN(k,t,q,B.Y0(o,null,null),o,r.a))}return k},
esM(d,e){var w,v,u,t,s,r,q,p,o=B.esL(d),n=o.b,m=o.a,l=A.a([],x.jn),k=new B.bHS(),j=A.a([],x.d),i=new B.btD(),h=new B.btx(k,n,!0,j,m,l),g=new B.btB(new B.btA(i,n),new B.btC(new B.btz(n),i),n,new B.bty(l,m,h),h)
for(w=$.dXj().iu(0,m),w=new A.o4(w.a,w.b,w.c),v=x.F,u=0;w.t();){t=w.d
s=(t==null?v.a(t):t).b
r=s.index
if(u<r)g.$3$newLineEnd(u,r,r+s[0].length)
else if(k.a.length>0){q=D.c.gal(j)
p=q.a
j.push(new B.j3(p,q.b,p,q.d))
p=k.a
k.a=p+"\n"}u=r+s[0].length}w=m.length
if(u<w)g.$2(u,w)
return new A.aQp(j,l,k.a)},
esL(d){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.d),l=d.a,k=$.dXj().iu(0,l),j=A.G(k,A.N(k).i("J.E"))
for(k=d.b,w=0,v=0,u="";v<j.length;w=r){t=j[v].b
s=t.index
u+=D.b.Z(l,w,s)
D.c.v(m,D.c.dV(k,w,s))
r=s+t[0].length;++v
if(v<j.length){q=j[v]
if(s-w===1&&q.b.index-r===1){p=k[w]
o=k[r]
n=(o.a+o.c)/2
if(p.a<n&&n<p.c&&p.b>o.b)continue}}u+=D.b.Z(l,s,r)
D.c.v(m,D.c.dV(k,s,r))}if(w<l.length){l=u+D.b.aA(l,w)
D.c.v(m,D.c.ff(k,w))}else l=u
return new B.Ps(l.charCodeAt(0)==0?l:l,m)},
btD:function btD(){},
btA:function btA(d,e){this.a=d
this.b=e},
btx:function btx(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bty:function bty(d,e,f){this.a=d
this.b=e
this.c=f},
btz:function btz(d){this.a=d},
btC:function btC(d,e){this.a=d
this.b=e},
btB:function btB(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
btP:function btP(){},
ae1:function ae1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.$ti=g},
dKX(d,e,f,g){return B.eP6(d,e,f,g,g)},
eP6(d,e,f,g,h){var w=0,v=A.l(h),u,t=2,s=[],r=[],q,p,o
var $async$dKX=A.h(function(i,j){if(i===1){s.push(j)
w=t}for(;;)switch(w){case 0:o=$.dUX.h(0,d)
if(o==null){o=new A.Hl()
$.dUX.m(0,d,o)}q=o
t=3
w=6
return A.b(q.xv(new B.dKY(e,g),f,g),$async$dKX)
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
if(q.a==null)$.dUX.H(0,d)
w=r.pop()
break
case 5:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$dKX,v)},
dKY:function dKY(d,e){this.a=d
this.b=e},
eOs(d,e,f,g){var w,v,u,t=d.a,s=J.P(t),r=A.im(0,null,s.gD(t),null,null),q=e.$1(g)
for(w=r,v=0;v<w;){u=v+D.m.hX(w-v,1)
if(f.$2(e.$1(s.cM(t,u)),q)<0)v=u+1
else w=u}return v},
ecn(d){return d},
b_m(d,e,f){return B.eSE(d,e,f)},
eSE(d,e,f){var w=0,v=A.l(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$b_m=A.h(function(g,h){if(g===1){s.push(h)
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
return A.b(r.a0("artigos_anotacoes").hj(0).a9("user_id",q).a9("tabela_codigo",l).a9("numero_artigo",p),$async$b_m)
case 7:o=D.b.q(f)
w=o.length!==0?8:9
break
case 8:n=x.N
w=10
return A.b(r.a0("artigos_anotacoes").eu(0,A.a5(["tabela_codigo",l,"numero_artigo",p,"artigo_id",l+"::"+A.n(p),"anotacao",o,"user_id",q],n,n)),$async$b_m)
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
return A.k($async$b_m,v)},
dJ7(d,e){return B.eOe(d,e)},
eOe(d,e){var w=0,v=A.l(x.jv),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$dJ7=A.h(function(f,g){if(f===1){s.push(g)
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
return A.b(r.a0("artigos_anotacoes").aD(0,"anotacao").a9("user_id",q).a9("tabela_codigo",d.r).a9("numero_artigo",p).cb(0,"updated_at",!1).bB(1),$async$dJ7)
case 7:o=g
n=o
if(J.bF(n)){u=null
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
return A.k($async$dJ7,v)},
a7n(d){var w=0,v=A.l(x.gi),u,t
var $async$a7n=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=3
return A.b(AF.Wk(),$async$a7n)
case 3:t=f
if(t.k(0,d))t.H(0,d)
else t.E(0,d)
w=4
return A.b(BS.zq("favoritos",t.bo(0),null,null),$async$a7n)
case 4:w=5
return A.b(BT.MA("favoritos_excluidos_v1",d,!t.k(0,d)),$async$a7n)
case 5:u=t
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$a7n,v)},
ebH(d,e){return e>0&&d>1&&d<=e},
eLN(d,e,f){if(!isFinite(f)||!isFinite(d)||f<=0||d<=0)return 5
return Math.min(Math.min(Math.max(e,5),4096/Math.max(f,d)),Math.sqrt(12582912/(f*d)))*0.999999999},
Dk(d){if(d==1/0||d==-1/0||isNaN(d))return d
return D.l.ac(d*1024)/1024},
dPP(d){var w=d.a,v=!0
if(!(w==1/0||w==-1/0)){w=d.c
if(!(w==1/0||w==-1/0)){w=d.b
if(!(w==1/0||w==-1/0)){w=d.d
w=w==1/0||w==-1/0}else w=v}else w=v}else w=v
return w},
eok(d,e){if(B.dPP(d))return e
return d.zM(e)},
aqD(d,e){var w,v=J.P(d),u=v.gD(d),t=J.P(e),s=t.gD(e)
if(u!==s)return!1
if(d===e)return!0
for(w=0;w<v.gD(d);++w)if(!J.A(v.h(d,w),t.h(e,w)))return!1
return!0},
aE0(d,e,f){return B.dKX(d,e,null,f)},
dVN(d){var w=0,v=A.l(x.y),u
var $async$dVN=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:u=$.dXu().EE(d,new A.X3(A.ebo(D.ra),new A.a8f(!0,!0,D.cx),null))
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dVN,v)}},C,AX,P,V,W,AY,A9,Aa,AZ,Ab,Ac,G,B_,B0,B1,B2,B3,Aq,M,N,B4,B5,Q,Ad,B6,B7,B8,B9,Ba,Bb,Ar,Bc,Bd,Be,Bf,Bg,Bh,Bi,R,Bj,A1,Bk,L,As,Bl,A2,S,A3,At,Bm,Bn,Bo,Bp,Ae,Au,Bq,H,Br,Bs,Bt,Bu,Av,Bv,Bw,Bx,A4,By,Bz,BA,Aw,BB,BC,BD,BE,X,A5,BF,BG,BH,BI,Ax,BJ,Af,BK,Ay,BL,Az,BM,AA,AB,Ag,BN,BO,BP,BQ,Ah,BR,AC,BS,BT,Ai,AD,BU,AE,BV,A6,BW,BX,BY,BZ,C_,C0,C1,C2,C3,Y,C4,C5,AF,Z,C6,C7,F,AG,AH,A7,Aj,C8,Ak,C9,AI,Ca,Cb,Cc,A_,T,Cd,AJ,Ce,Cf,Cg,Ch,AK,AL,Ci,Cj,AM,AN,Ck,Cl,Cm,Cn,Co,Cp,Cq,Cr
J=c[1]
A=c[0]
D=c[2]
I=c[241]
E=c[231]
AO=c[567]
K=c[623]
Al=c[531]
AP=c[366]
Am=c[387]
A8=c[761]
An=c[414]
AQ=c[364]
AR=c[349]
AS=c[703]
AT=c[555]
Ao=c[392]
O=c[279]
A0=c[334]
AU=c[335]
AV=c[488]
AW=c[523]
U=c[245]
Ap=c[263]
B=a.updateHolder(c[61],B)
C=c[895]
AX=c[106]
P=c[875]
V=c[113]
W=c[903]
AY=c[685]
A9=c[101]
Aa=c[701]
AZ=c[490]
Ab=c[333]
Ac=c[110]
G=c[862]
B_=c[109]
B0=c[792]
B1=c[175]
B2=c[908]
B3=c[648]
Aq=c[463]
M=c[127]
N=c[645]
B4=c[237]
B5=c[681]
Q=c[160]
Ad=c[904]
B6=c[799]
B7=c[886]
B8=c[461]
B9=c[767]
Ba=c[568]
Bb=c[631]
Ar=c[85]
Bc=c[343]
Bd=c[436]
Be=c[547]
Bf=c[764]
Bg=c[9]
Bh=c[578]
Bi=c[408]
R=c[278]
Bj=c[206]
A1=c[393]
Bk=c[244]
L=c[276]
As=c[762]
Bl=c[628]
A2=c[806]
S=c[145]
A3=c[863]
At=c[475]
Bm=c[431]
Bn=c[632]
Bo=c[454]
Bp=c[800]
Ae=c[185]
Au=c[438]
Bq=c[155]
H=c[798]
Br=c[477]
Bs=c[801]
Bt=c[275]
Bu=c[692]
Av=c[294]
Bv=c[496]
Bw=c[533]
Bx=c[321]
A4=c[821]
By=c[499]
Bz=c[486]
BA=c[683]
Aw=c[169]
BB=c[202]
BC=c[535]
BD=c[220]
BE=c[193]
X=c[277]
A5=c[445]
BF=c[304]
BG=c[319]
BH=c[512]
BI=c[559]
Ax=c[544]
BJ=c[346]
Af=c[236]
BK=c[554]
Ay=c[519]
BL=c[563]
Az=c[564]
BM=c[731]
AA=c[383]
AB=c[646]
Ag=c[425]
BN=c[874]
BO=c[243]
BP=c[849]
BQ=c[338]
Ah=c[213]
BR=c[81]
AC=c[222]
BS=c[219]
BT=c[218]
Ai=c[361]
AD=c[911]
BU=c[872]
AE=c[339]
BV=c[907]
A6=c[909]
BW=c[411]
BX=c[316]
BY=c[597]
BZ=c[593]
C_=c[896]
C0=c[906]
C1=c[899]
C2=c[897]
C3=c[150]
Y=c[777]
C4=c[912]
C5=c[420]
AF=c[135]
Z=c[181]
C6=c[324]
C7=c[484]
F=c[151]
AG=c[118]
AH=c[84]
A7=c[221]
Aj=c[376]
C8=c[117]
Ak=c[900]
C9=c[662]
AI=c[672]
Ca=c[153]
Cb=c[901]
Cc=c[902]
A_=c[766]
T=c[450]
Cd=c[910]
AJ=c[658]
Ce=c[669]
Cf=c[898]
Cg=c[905]
Ch=c[154]
AK=c[318]
AL=c[449]
Ci=c[133]
Cj=c[429]
AM=c[305]
AN=c[913]
Ck=c[639]
Cl=c[442]
Cm=c[784]
Cn=c[521]
Co=c[252]
Cp=c[819]
Cq=c[688]
Cr=c[368]
B.buu.prototype={
R(){return"PixelFormat."+this.b}}
B.bjr.prototype={
gde(d){return this.b},
aom(d,e){return this.c38(d,e)},
c38(d,e){var w=0,v=A.l(x.b6),u,t=this,s,r,q
var $async$aom=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:q=t.a
if(q==null)throw A.y(A.aS("Object is disposed"))
s=t.gde(0)
r=t.gde(0)
u=B.eL7(q,s,t.c,r,t.e)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$aom,v)}}
B.HF.prototype={
gnF(){var w,v=this,u=!0
if(v.b.length===0){w=v.d
if(!w.gbz(w)){u=v.e
u=u.gbz(u)||v.f.length!==0}}return u},
gaQW(){var w=this.d.h(0,"titulo")
return D.b.q(A.n(w==null?"":w))},
ganx(){var w=this.d.h(0,"resumo")
return D.b.q(A.n(w==null?"":w))},
gaQV(){var w=this.d.h(0,"contexto")
return D.b.q(A.n(w==null?"":w))},
gc8N(){var w,v,u,t,s,r=A.a([],x.if),q=x.g.a(this.d.h(0,"ramos"))
q=J.aj(q==null?D.da:q)
w=x.f
while(q.t()){v=q.gC(q)
if(w.b(v)){u=J.P(v)
t=u.h(v,"titulo")
t=D.b.q(A.n(t==null?"":t))
s=B.Aa(u.h(v,"itens"))
u=u.h(v,"nota")
r.push(new A.aQB(s,D.b.q(A.n(u==null?"":u)),t))}}q=x.m1
r=A.G(new A.R(r,new B.b7V(),q),q.i("J.E"))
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
r.push(new A.ajV(D.b.q(A.n(u==null?"":u)),t))}else if(D.b.q(A.n(v)).length!==0)r.push(new A.ajV(D.b.q(A.n(v)),""))}q=x.kq
r=A.G(new A.R(r,new B.b7W(),q),q.i("J.E"))
return r},
gaQS(){var w=this.e.h(0,"titulo")
return B.ecF(A.n(w==null?"":w))},
gaq(){return this.a}}
B.atF.prototype={
gaIJ(){var w=D.b.q(this.w)
if(this.x)return"ADCT, Art. "+w
return D.b.O(w.toLowerCase(),"art")?w:"Art. "+w},
gaJx(){if(this.x)return"ADCT"
var w=B.GE(this.w,!1)
return w.length===0?"":w.toUpperCase()},
gaFH(){var w=A.T("^[0-9]+",!0,!1,!1,!1).br(B.GE(this.w,this.x))
w=w==null?null:w.b[0]
w=A.b7(w==null?"":w,null)
return w==null?0:w},
gaw3(){var w=this.c.r
return w.length!==0?w:B.eJ5(this.f,this.w)},
A(d){var w,v=this,u=null,t=D.l.U(v.e,15,20)
switch(v.d){case"Ideia":w=new B.aLT(v.c,t,D.b.q(v.f).toLowerCase()+"-art"+B.GE(v.w,v.x),u)
break
case"Entenda":w=new B.aJY(v.c,t,v.r,v.gaIJ(),v.gaJx(),v.gaFH(),v.gaw3(),D.b.q(v.f).toLowerCase()+"-art"+B.GE(v.w,v.x),u)
break
case"Exemplo":w=new B.aKa(v.c,t,v.r,v.gaIJ(),v.gaJx(),v.gaFH(),v.gaw3(),D.b.q(v.f).toLowerCase()+"-art"+B.GE(v.w,v.x),u)
break
case"Pegadinhas":w=new B.aOr(v.c,t,u)
break
default:w=D.b5
break}return w}}
B.a4T.prototype={
A(d){var w=null,v=D.l.U(this.e,15,20),u=this.c,t=x.p,s=A.a([A.d(u,w,w,w,w,w,C.e3n,w,w,w),D.K],t)
if(this.d)D.c.v(s,A.a([C.dOx,D.a6,A.d("Buscando o conte\xfado deste artigo.",w,w,w,w,w,A.af(w,w,D.f,w,w,w,w,w,w,w,w,v,w,w,D.q,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w)],t))
else s.push(A.d("Conte\xfado de estudo ainda n\xe3o cadastrado para este artigo. O texto completo est\xe1 na aba Artigo.",w,w,w,w,w,A.af(w,w,D.f,w,w,w,w,w,w,w,w,v,w,w,D.q,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w))
return A.x(s,D.n,new A.z("aviso-conteudo-estudo-"+u,x.O),D.d,D.e,0,D.i)}}
B.aLT.prototype={
A(d){var w,v,u,t,s,r,q,p=null,o=A.ab(d,D.T,x.w).w.a.a>=600,n=this.d,m=o?4:3,l=o?21:19,k=D.l.U(n+m,18,l),j=D.l.U(n,15,o?16:15.5)
n=A.a([D.o.j(0.24),G.l9],x.W)
m=A.p(22)
l=A.ah(D.o.j(0.42),1)
w=A.cZ(0,A.Nb(90,!0,p,new A.z("ideia-brilho-painel-"+this.e,x.O),!1,!1),p,0,0,0)
v=o?Ag.qM:C.MD
u=o?42:38
t=o?42:38
s=D.o.j(0.18)
r=A.p(14)
q=x.p
u=A.M(A.a([A.r(p,A.al(D.ky,D.bP,p,p,p,o?23:21),D.h,p,p,new A.u(s,p,p,r,p,p,D.k),p,t,p,p,p,p,p,u),D.U,C.b7_],q),D.j,p,D.d,D.e,0,p,p)
t=o?16:14
s=this.c
t=A.a([u,new A.ac(p,t,p,p),E.jo(s.b,p,p,A.af(p,p,D.f,p,p,p,p,p,p,p,p,k,p,p,D.q,p,1.42,!0,p,p,p,p,p,p,p,p),p)],q)
u=s.c
if(u.length!==0)D.c.v(t,A.a([D.z,E.jo(u,p,p,A.af(p,p,K.ki,p,p,p,p,p,p,p,p,j,p,p,D.q,p,1.55,!0,p,p,p,p,p,p,p,p),p)],q))
return A.r(p,new A.aN(D.V,p,D.a_,D.v,A.a([w,new A.B(v,A.x(t,D.n,p,D.d,D.e,0,D.i),p)],q),p),D.a1,p,p,new A.u(p,p,l,m,p,new A.aY(D.aO,D.b2,D.Q,n,p,p),D.k),p,p,C.f5B,p,p,p,p,p)}}
B.aJY.prototype={
A(d){var w,v,u,t,s,r,q,p,o=this,n=null,m="tabela",l=o.c,k=l.gaQW().length!==0?l.gaQW():l.a,j=l.ganx().length!==0&&l.ganx()!==l.c?l.ganx():"",i=k.length===0?o.f:k,h=l.d,g=A.a([new B.hv("Central",l.b,l.c,D.t,D.fP,B.Aa(h.h(0,"destaques")),n,D.t)],x.U)
if(l.gaQV().length!==0)g.push(new B.hv("Contexto","Onde este artigo mora",l.gaQV(),D.t,D.aK,D.t,n,D.t))
if(B.Aa(h.h(0,"passos")).length!==0)g.push(new B.hv("Passo a passo","A ordem de conferir o caso","Sem pular etapa, do fato ate a consequencia.",B.Aa(h.h(0,"passos")),Av.lt,D.t,n,B.Aa(h.h(0,"fluxo"))))
if(B.b7T(h.h(0,m))!=null)g.push(new B.hv("Tabela r\xe1pida",B.b7T(h.h(0,m)).a,"",D.t,D.Oh,D.t,B.b7T(h.h(0,m)),D.t))
for(w=l.gc8N(),v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u]
s=t.a
r=J.P(s)
q=r.gad(s)?"":r.gN(s)
s=r.gD(s)<=1?D.t:r.ff(s,1)
g.push(new B.hv(t.c,q,t.b,s,n,D.t,n,D.t))}if(B.Aa(h.h(0,"partes")).length!==0)g.push(new B.hv("Partes do artigo","Cada parte no seu papel","",B.Aa(h.h(0,"partes")),D.ic,D.t,n,D.t))
if(l.gaW1().length!==0){h=A.a([],x.s)
for(l=l.gaW1(),w=l.length,u=0;u<l.length;l.length===w||(0,A.I)(l),++u){p=l[u]
v=p.b
s=p.a
h.push(v.length===0?s:v+": "+s)}g.push(new B.hv("Palavras do artigo","Sem juridiqu\xeas",y.j,h,T.ls,D.t,n,D.t))}return B.Oc(o.x,o.d,"Entenda",o.y,n,o.e,!0,o.w,g,j,n,o.f,o.r,i)}}
B.aKa.prototype={
A(d){var w,v,u,t,s,r=this,q=r.c,p=q.gaQS().length!==0?q.gaQS():"Exemplo do "+r.f,o=r.w,n=q.a
if(n.length===0)n=r.f
w=r.f
v=r.x
u=r.y
t=q.e
s=t.h(0,"texto")
return B.Oc(v,r.d,"Exemplo",u,new B.OF(o,p,v,w,u,null),r.e,!1,o,A.a([new B.hv("Cena",p,B.ecF(A.n(s==null?"":s)),D.t,D.dw,B.Aa(t.h(0,"destaques")),null,B.Aa(t.h(0,"fluxo"))),new B.hv("Como o artigo decide",q.b,q.c,D.t,D.c_,D.t,B.b7T(t.h(0,"tabela")),D.t)],x.U),"",null,w,r.r,n)}}
B.aOr.prototype={
A(d){var w,v,u,t,s=null
if(this.c.f.length===0)return new B.a4T("Pegadinhas",!1,this.d,s)
w=A.a([D.o.j(0.24),G.l9],x.W)
v=A.p(22)
u=A.ah(D.o.j(0.42),1)
t=x.p
return A.x(A.a([A.r(s,A.x(A.a([A.M(A.a([A.r(s,C.bre,D.h,s,s,new A.u(D.o.j(0.18),s,s,A.p(14),s,s,D.k),s,42,s,s,s,s,s,42),D.U,C.b8x],t),D.j,s,D.d,D.e,0,s,s),D.a6,C.ecY,D.M,C.enW],t),D.n,s,D.d,D.e,0,D.i),D.h,s,s,new A.u(s,s,u,v,s,new A.aY(D.aO,D.b2,D.Q,w,s,s),D.k),s,s,s,s,D.el,s,s,s),D.K,A.dh(new B.csC(this))],t),D.av,C.fbV,D.d,D.e,0,D.i)}}
B.OF.prototype={
gPZ(){var w=this.r
return w==null?"cp-art"+this.c:w},
gaII(){var w=this.f
return w==null?"artigo "+this.c:w},
A(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.e
if(k==null)k=B.eNu(m.c)
w=m.gaII()
v=m.d
u=m.gPZ()
t=x.O
s=A.p(24)
r=A.ah(D.bP.j(0.48),1.2)
q=A.a([new A.bw(0,D.ap,D.C.j(0.34),D.h9,26),new A.bw(0,D.ap,D.o.j(0.13),D.ha,30)],x.V)
p=m.gPZ()
o=A.p(17)
n=x.p
return A.bA(l,l,l,A.r(l,A.r(l,A.x(A.a([A.dh(new B.bjE(m,k)),new B.qo(A.r(l,A.M(A.a([A.r(D.w,C.bpw,D.h,l,l,new A.u(D.o.j(0.16),l,l,A.p(12),l,l,D.k),l,38,l,l,l,l,l,38),D.U,A.Z(A.x(A.a([A.d(v,l,l,l,l,l,C.dYE,l,l,l),D.cB,C.emB],n),D.n,l,D.d,D.e,0,D.i),1)],n),D.n,l,D.d,D.e,0,l,l),D.h,l,l,C.aJy,l,l,l,l,C.b4z,l,l,l),1,l)],n),D.av,l,D.d,D.e,0,D.i),D.a1,l,l,new A.u(D.L,l,l,o,l,l,D.k),l,l,new A.z("moldura-cena-exemplo-"+p,t),l,l,l,l,l),D.h,l,l,new A.u(D.y,l,r,s,q,l,D.k),l,l,new A.z("exemplo-imagem-"+u,t),l,D.dN,l,l,l),!1,l,l,l,!1,l,!1,l,l,l,l,l,l,l,!0,l,l,l,"Imagem do exemplo pr\xe1tico do "+w+": "+v,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,D.a7,l)},
gaq(){return this.d}}
B.hv.prototype={
gaq(){return this.a}}
B.bK8.prototype={
gaq(){return this.a}}
B.aez.prototype={
A(d){if(A.ab(d,D.aw,x.w).w.ax)return A.pl(this.c,D.v,null)
return A.pl(A.kD(new B.bUe(),this.c,D.aC,AA.iE,null,new A.aZ(1.14,1,x._),x.i),D.v,null)}}
B.avW.prototype={
goS(){var w=this.ay
return w==null?"cp-art"+this.c:w},
gaw0(){var w=this.as
return w==null?"Art. "+this.c+"\xba":w},
gaw2(){var w=this.ax
return w==null?B.eJ6(this.c):w},
gvx(){var w=A.a6(this.d.toLowerCase(),"\xe7","c")
w=A.a6(w,"\xe3","a")
return A.a6(w," ","-")},
gbQo(){var w=this.r
return w.length+D.c.cf(w,0,new B.bf8())},
A(d){return A.dh(new B.bf9(this))},
bKA(){var w=this,v=null,u=new B.bf6(),t=w.goS(),s=w.gvx(),r=A.p(999),q=A.ah(D.c5.j(0.45),1)
return new A.bV(D.a8,v,v,A.de(D.a8,A.r(v,A.M(A.a([u.$2(D.ic,"Mapa"),D.U,u.$2(D.fP,""+w.r.length+" ramos"),D.U,u.$2(Bu.yu,""+w.gbQo()+" elementos")],x.p),D.j,v,D.d,D.F,0,v,v),D.h,v,v,new A.u(A_.oH,v,q,r,v,v,D.k),v,v,new A.z("resumo-folha-"+t+"-"+s,x.O),v,Bp.oQ,v,v,v),D.h,D.aN),v)},
bIx(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.r[d],h=k.goS(),g=k.gvx(),f=A.p(8)
f=A.r(j,A.d(i.a,j,j,j,j,j,AV.Ik,j,j,j),D.h,j,j,new A.u(D.qg,j,j,f,j,j,D.k),j,j,j,j,AS.y5,j,j,j)
w=i.f
v=x.p
w=A.a([A.M(A.a([new A.bU(1,D.al,f,j),D.ae,new A.B(Bx.m7,A.al(w==null?H.abt[D.m.a4(d,6)]:w,D.c5,j,j,j,22),j)],v),D.n,j,D.d,D.e,0,j,j)],v)
f=i.b
u=f.length
if(u!==0){t=k.w
D.c.v(w,A.a([Bm.fj,A.d(f,j,j,j,j,j,A.af(j,j,D.c5,j,j,j,j,j,j,j,j,u>42?D.l.U(t,14,17)+2:D.l.U(t,14,17)+4,j,j,D.q,j,1.12,!0,j,j,j,j,j,j,j,j),j,j,j)],v))}f=i.c
if(f.length!==0)D.c.v(w,A.a([D.ah,E.jo(f,j,j,A.af(j,j,D.a4,j,j,j,j,j,j,j,j,D.l.U(k.w,14,17),j,j,D.q,j,1.45,!0,j,j,j,j,j,j,j,j),j)],v))
f=i.r
if(f.length!==0)w.push(k.bs5(f))
f=i.d
if(J.cf(f))w.push(D.M)
for(u=f.length,t=k.w,s=x.k,r=0;r<f.length;f.length===u||(0,A.I)(f),++r){q=f[r]
p=D.b.cl(q,":")
if(p>2&&p<=42){o=D.b.Z(q,0,p)
n=D.l.U(t,14,17)
m=D.b.q(D.b.aA(q,p+1))
l=D.l.U(t,14,17)
o=A.a([new A.bm(o+": ",j,j,D.a3,j,j,j,j,j,j,new A.t(!0,D.c5,j,j,j,j,n-1,D.q,j,j,j,j,1.45,j,j,j,j,j,j,j,j,j,j,j,j,j)),new A.bm(m,j,j,D.a3,j,j,j,j,j,j,new A.t(!0,D.a4,j,j,j,j,l-1,D.q,j,j,j,j,1.45,j,j,j,j,j,j,j,j,j,j,j,j,j))],s)
o=A.eG(new A.bm(j,o,j,D.a3,j,j,j,j,j,j,j),j,j,j,j,j)}else{o=D.l.U(t,14,17)
o=E.jo(q,j,j,new A.t(!0,D.a4,j,j,j,j,o-1,D.q,j,j,j,j,1.45,j,j,j,j,j,j,j,j,j,j,j,j,j),j)}w.push(new A.B(Bs.Md,new A.aU(D.E,D.d,D.e,D.n,j,D.i,j,0,A.a([C.df_,D.O,new A.aO(1,D.P,o,j)],v),j),j))}f=i.x
if(f.length!==0)w.push(k.bqo(f))
f=i.w
if(f!=null)w.push(k.bdc(f))
return A.x(w,D.n,new A.z("ramo-folha-"+h+"-"+g+"-"+(d+1),x.O),D.d,D.e,0,D.i)},
bs5(d){var w,v,u,t,s,r,q=null,p=this.goS(),o=this.gvx(),n=A.a([],x.p)
for(w=d.length,v=this.w,u=0;u<d.length;d.length===w||(0,A.I)(d),++u){t=d[u]
s=new A.ap(6,6)
r=D.l.U(v,14,17)
n.push(A.r(q,A.d(t,q,q,q,q,q,new A.t(!0,D.qg,q,q,q,q,r-2,D.q,q,q,q,q,1.3,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q),D.h,q,q,new A.u(H.jF,q,q,new A.aB(s,s,s,s),q,q,D.k),q,q,q,q,C.MV,q,q,q))}return new A.B(Cj.um,A.cs(D.az,n,D.aM,new A.z("grifos-folha-"+p+"-"+o,x.O),7,7),q)},
bqo(d){var w,v,u,t,s,r,q,p,o=null,n=this.goS(),m=this.gvx(),l=x.p,k=A.a([],l)
for(w=this.w,v=0;v<d.length;v=s){u=new A.ap(12,12)
t=new A.as(D.c5.j(0.5),1,D.D,-1)
s=v+1
r=A.r(D.w,A.d(""+s,o,o,o,o,o,C.TJ,o,o,o),D.h,o,o,H.tC,o,22,o,o,o,o,o,22)
q=d[v]
p=D.l.U(w,14,17)
u=A.a([A.r(o,new A.aU(D.E,D.d,D.e,D.n,o,D.i,o,0,A.a([r,A2.jW,new A.aO(1,D.P,A.d(q,o,o,o,o,o,new A.t(!0,D.a4,o,o,o,o,p-1,D.q,o,o,o,o,1.4,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o),o)],l),o),D.h,o,o,new A.u(A_.oH,o,new A.br(t,t,t,t),new A.aB(u,u,u,u),o,o,D.k),o,o,o,o,BU.Di,o,o,o)],l)
if(v<d.length-1)u.push(C.dfW)
D.c.v(k,u)}return new A.B(Ay.qG,A.x(k,D.av,new A.z("fluxo-folha-"+n+"-"+m,x.O),D.d,D.e,0,D.i),o)},
bdc(d){var w,v,u,t,s,r,q=this,p=null,o=new B.bf7(q),n=q.goS(),m=q.gvx(),l=A.d(d.a,p,p,p,p,p,A.af(p,p,D.c5,p,p,p,p,p,p,p,p,D.l.U(q.w,14,17),p,p,D.q,p,1.3,!0,p,p,p,p,p,p,p,p),p,p,p),k=A.p(12),j=Bq.bK9(D.c5.j(0.45)),i=x.p,h=A.a([],i)
for(w=d.b,v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u)h.push(o.$2$cabecalho(w[u],!0))
h=A.a([new Ae.k3(C.aJJ,h)],x.cI)
for(w=d.c,v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u]
s=A.a([],i)
for(r=J.aj(t);r.t();)s.push(o.$1(r.gC(r)))
h.push(new Ae.k3(C.aK0,s))}return new A.B(Ay.qG,A.x(A.a([l,D.M,A.dE(k,Ae.ZH(j,h,p,Au.uH,Au.aua),D.a1,p)],i),D.av,new A.z("tabela-folha-"+n+"-"+m,x.O),D.d,D.e,0,D.i),p)}}
B.aK2.prototype={
aL(d,e){var w,v,u
$.aH()
w=A.b4()
w.r=D.c5.gB(0)
w.c=2
w.d=D.bK
for(v=e.b,u=0;u<v;){d.bM(new A.v(1,u),new A.v(1,D.m.U(u+5,0,v)),w)
u+=10}},
cJ(d){return!1}}
B.aSu.prototype={
aL(d,e){var w,v,u
$.aH()
w=A.b4()
w.r=D.c5.gB(0)
w.c=2
w.d=D.bK
v=e.b
u=v/2
d.bM(new A.v(0,u),new A.v(4,u),w)
d.bM(new A.v(7,u),new A.v(11,u),w)
d.bM(new A.v(11,u),new A.v(15,1),w)
d.bM(new A.v(11,u),new A.v(15,v-1),w)},
cJ(d){return!1}}
B.FH.prototype={
R(){return"TipoGrifoPronto."+this.b}}
B.ax6.prototype={
R(){return"ImportanciaGrifoPronto."+this.b}}
B.bc.prototype={}
B.I9.prototype={}
B.axf.prototype={
A(d){var w,v,u,t,s,r,q=null,p=this.c,o=p?D.bs:D.f,n=A.ab(d,D.aw,x.w).w.ax,m=p?"Grifo pronto ativado. Toque para desativar.":"Ativar grifo pronto deste artigo",l=p?D.bs.j(0.16):D.xD,k=A.p(999),j=A.p(999),i=A.p(999),h=A.ah(p?D.bs.j(0.75):D.f.j(0.12),1),g=p?C.a1K:D.nv
g=A.al(g,o.j(p?1:0.72),q,q,q,17)
w=A.d("Grifo pronto",q,1,D.x,q,q,A.af(q,q,o.j(p?1:0.82),q,q,q,q,q,q,q,q,13,q,q,D.q,q,1.1,!0,q,q,q,q,q,q,q,q),q,q,q)
v=n?D.Z:A1.e5
u=p?D.bs:D.f.j(0.18)
t=A.p(999)
s=n?D.Z:A1.e5
r=p?D.aB:D.a8
return A.bA(q,!0,q,A.aX(!1,D.H,!0,k,A.aA(!1,j,!0,A.r(q,A.M(A.a([g,D.iS,new A.bU(1,D.al,w,q),A2.jW,A.iF(q,Ci.dOH(r,A.r(q,q,D.h,q,q,new A.u(p?C.YC:D.f,q,q,q,q,q,D.ad),q,18,q,q,q,q,q,18),D.aC,s),q,D.aC,new A.u(u,q,q,t,q,q,D.k),v,q,24,C.f8e,q,Bl.ML,q,42)],x.p),D.j,q,D.d,D.F,0,q,q),D.h,q,Bv.q3,new A.u(q,q,h,i,q,q,D.k),q,q,q,q,C.b3g,q,q,q),q,!0,q,q,q,q,C.f8n,q,q,q,q,q,q,this.d,q,q,q,q,q,q,q),D.h,l,0,q,q,q,q,q,D.R),!1,q,q,q,!1,q,!1,q,q,q,q,q,q,q,q,q,q,q,m,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,p,q,q,D.a7,q)}}
B.axQ.prototype={
A(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=this.c
if(i.length===0)return D.b5
w=A.a([],x.lg)
for(v=i.length,u=0;t=i.length,u<t;i.length===v||(0,A.I)(i),++u){t=i[u].a.b
if(!D.c.k(w,t))w.push(t)}v=x.p
t=A.M(A.a([C.btZ,A2.jW,A.Z(A.d("Grifo pronto ("+t+")",j,j,j,j,j,An.e2,j,j,j),1)],v),D.j,j,D.d,D.e,0,j,j)
s=A.d("Cada cor diz o papel do trecho na regra. Toque num termo grifado ou numa anota\xe7\xe3o para abrir o detalhe.",j,j,j,j,j,A.af(j,j,D.f.j(0.68),j,j,j,j,j,j,j,j,13,j,j,j,j,1.45,!0,j,j,j,j,j,j,j,j),j,j,j)
r=A.a([],v)
for(q=w.length,u=0;u<w.length;w.length===q||(0,A.I)(w),++u){p=w[u]
r.push(B.aYJ(B.bS5(p),B.adK(p)))}t=A.a([t,D.e_,s,D.z,A.cs(D.az,r,D.aM,j,7,7),D.M],v)
for(s=x.O,o=0;o<i.length;++o){r=new A.ap(16,16)
q=i[o].a.b
n=new A.ap(999,999)
n=A.r(j,j,D.h,j,j,new A.u(B.adK(q),j,j,new A.aB(n,n,n,n),j,j,D.k),j,48,j,j,j,j,j,5)
q=A.a([B.aYJ(B.bS5(q),B.adK(q)),B.aYJ(B.dQw(i[o].a.c),D.f)],v)
m=i[o].a
l=A.d(m.a,j,j,j,j,j,C_.avv,j,j,j)
k=D.f.j(0.74)
t.push(A.aA(!1,new A.aB(r,r,r,r),!0,new A.B(D.m6,new A.aU(D.E,D.d,D.e,D.n,j,D.i,j,0,A.a([n,D.U,new A.aO(1,D.P,A.x(A.a([new A.pX(D.az,6,6,D.aM,q,j),D.e_,l,D.aa,A.d(m.d,j,j,j,j,j,new A.t(!0,k,j,j,j,j,13.5,j,j,j,j,j,1.5,j,j,j,j,j,j,j,j,j,j,j,j,j),j,j,j)],v),D.n,j,D.d,D.e,0,D.i),j)],v),j),j),j,!0,j,j,j,j,new A.z("grifo-pronto-item-"+o,s),j,j,j,j,j,j,new B.bl9(this,o),j,j,j,j,j,j,j))}return A.x(t,D.n,C.fdh,D.d,D.e,0,D.i)}}
B.qo.prototype={
A(d){var w,v
if(A.ab(d,D.aw,x.w).w.ax)return this.c
w=Math.min(this.d,8)*70
v=520+w
return A.kD(new B.bcw(),this.c,new A.fB(w/v,1,D.aC),A.cy(0,0,v,0,0),null,new A.aZ(0,1,x._),x.i)},
glX(){return this.d}}
B.Yt.prototype={
K(){return new B.aPy(null,null)}}
B.aPy.prototype={
gqd(){var w,v=this,u=v.d
if(u===$){w=A.cu(null,C.b1H,null,1,null,v)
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
if(!(v!=null&&v.a!=null))w.wS(0,!0)}},
p(){this.gqd().p()
this.b66()},
A(d){return A.dm(this.gqd(),new B.cvl(this),this.a.c,null)}}
B.apa.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.W(0,w.gcU())
w.au$=null
w.a5()},
bg(){this.bU()
this.bT()
this.cV()}}
B.atI.prototype={
A(d){var w,v,u,t,s=this,r=null,q=M.b_9(s.c),p=D.l.U(s.e,15,20)
if(q===1)return new B.atG(s.d,p,r)
if(q===7)return new B.atH(s.d,p,r)
w=N.alc.h(0,q)
if(w==null)return D.b5
v=""+q
u=s.d
switch(u){case"Ideia":t=new B.aLS(w,p,r)
break
case"Entenda":t=new B.agK(w,p,r)
break
case"Explica\xe7\xe3o":t=new B.agK(w,p,r)
break
case"Exemplo":t=new B.aK9(w,p,r)
break
case"Termos":t=B.e6G("termos-piloto-cp-art"+v,w,p,T.ls,w.at,"Cada termo aparece no artigo ou \xe9 necess\xe1rio para entender a frase dele sem trocar o sentido.","TERMOS DO ARTIGO","As palavras, sem juridiqu\xeas")
break
case"Diferen\xe7as":t=new B.aJg(w,p,r)
break
case"Pegadinhas":t=B.e6G("pegadinhas-piloto-cp-art"+v,w,p,C.Em,w.ay,"As trocas mais comuns em prova, guardadas s\xf3 nesta aba, sem repetir a Explica\xe7\xe3o.","PEGADINHAS DO ARTIGO","Onde a banca tenta confundir")
break
default:t=D.b5
break}return new B.aJZ(t,new A.z("piloto-cp-"+v+"-"+u,x.O))}}
B.aLS.prototype={
A(d){var w=this.c
return new B.aHg(this.d,w.a,"IDEIA CENTRAL",w.c,w.d,null)}}
B.aHg.prototype={
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=A.ab(d,D.T,x.w).w.a.a>=600,k=n.c,j=l?4:3,i=l?21:19,h=D.l.U(k+j,18,i),g=D.l.U(k,15,l?16:15.5)
k=""+n.d
j=x.O
i=A.a([D.o.j(0.24),G.l9],x.W)
w=A.p(22)
v=A.ah(D.o.j(0.42),1)
u=A.cZ(0,A.Nb(90,!0,m,new A.z("ideia-brilho-painel-inicio-art"+k,j),!1,!1),m,0,0,0)
t=l?Ag.qM:C.MD
s=l?42:38
r=l?42:38
q=D.o.j(0.18)
p=A.p(14)
o=x.p
s=A.M(A.a([A.r(m,A.al(D.ky,D.bP,m,m,m,l?23:21),D.h,m,m,new A.u(q,m,m,p,m,m,D.k),m,r,m,m,m,m,m,s),D.U,A.Z(A.d(n.f,m,m,m,m,m,C.wB,m,m,m),1)],o),D.j,m,D.d,D.e,0,m,m)
r=l?16:14
return A.r(m,new A.aN(D.V,m,D.a_,D.v,A.a([u,new A.B(t,A.x(A.a([s,new A.ac(m,r,m,m),E.jo(n.r,m,m,A.af(m,m,D.f,m,m,m,m,m,m,m,m,h,m,m,D.q,m,1.42,!0,m,m,m,m,m,m,m,m),m),D.z,E.jo(n.w,m,m,A.af(m,m,K.ki,m,m,m,m,m,m,m,m,g,m,m,D.q,m,1.55,!0,m,m,m,m,m,m,m,m),m)],o),D.n,m,D.d,D.e,0,D.i),m)],o),m),D.a1,m,m,new A.u(m,m,v,w,m,new A.aY(D.aO,D.b2,D.Q,i,m,m),D.k),m,m,new A.z("ideia-card-unico-vermelho-art"+k,j),m,m,m,m,m)}}
B.agK.prototype={
A(d){var w,v,u,t,s,r,q,p=null,o=this.c,n=x.s,m=A.a([],n)
for(w=o.w,v=w.length,u=0;u<v;++u){t=w[u]
m.push(t.a+": "+t.b)}w=A.a([],n)
for(v=o.z,u=0;u<4;++u){s=v[u]
w.push(s.a+": "+s.b)}m=A.a([new B.hv("Central",o.c,o.d,D.t,D.fP,D.t,p,D.t),new B.hv("Passo a passo",o.f,"A ordem de conferir o caso, sem pular etapa.",m,Av.lt,D.t,p,D.t),new B.hv("Desmontando o artigo",o.x,o.y,w,D.jj,D.t,p,D.t)],x.U)
for(w=o.e,v=w.length,u=0;u<v;++u){r=w[u]
m.push(new B.hv(r.a,r.b,r.c,D.t,p,D.t,p,D.t))}n=A.a([],n)
for(w=o.at,u=0;u<4;++u){q=w[u]
n.push(q.a+": "+q.b)}m.push(new B.hv("Palavras do artigo","Sem juridiqu\xeas",y.j,n,T.ls,D.t,p,D.t))
return B.Oc(p,this.d,"Entenda",p,p,"C\xf3digo Penal",!0,o.a,m,o.r,p,p,p,o.b)}}
B.aK9.prototype={
A(d){var w,v,u,t,s=null,r=this.c,q=r.a,p=r.Q,o=A.a([],x.s)
for(w=r.e,v=w.length,u=0;u<v;++u){t=w[u]
o.push(t.a+": "+t.b+" "+t.c)}return B.Oc(s,this.d,"Exemplo",s,new B.OF(q,p,s,s,s,s),"C\xf3digo Penal",!1,q,A.a([new B.hv("Cena",p,r.as,D.t,D.dw,D.t,s,D.t),new B.hv("Como o artigo decide",r.c,r.d,D.t,D.c_,D.t,s,D.t),new B.hv("Aplica\xe7\xe3o parte por parte","Onde a cena encosta no artigo","Cada parte abaixo mostra o papel dela quando a cena acontece.",o,D.ic,D.t,s,D.t)],x.U),"",s,s,s,r.b)}}
B.aMR.prototype={
A(d){var w,v,u,t,s,r=this,q=x.p,p=A.a([],q)
for(w=r.x,v=w.length,u=r.d,t=0;t<v;++t){s=w[t]
p.push(new B.afm(u,s.a,s.b,null))}return A.x(A.a([new B.afg(r.w,r.e,r.f,r.r,null),D.K,new B.ahC(p,null)],q),D.av,new A.z(r.y,x.O),D.d,D.e,0,D.i)},
gaq(){return this.f}}
B.aJg.prototype={
A(d){var w,v,u,t=this.c,s=x.p,r=A.a([C.fgU,D.K],s)
for(w=t.ax,v=this.d,u=0;u<2;++u)D.c.v(r,A.a([new B.aHU(w[u],v,null),D.a6],s))
return A.x(r,D.av,new A.z("diferencas-piloto-cp-art"+t.a,x.O),D.d,D.e,0,D.i)}}
B.aHU.prototype={
A(d){var w=null,v=A.p(22),u=A.ah(D.f.j(0.1),1),t=this.c,s=this.d,r=t.b,q=t.c,p=x.p
return A.r(w,A.x(A.a([A.d(t.a,w,w,w,w,w,C.aw1,w,w,w),D.a6,new B.ahC(A.a([B.e69(s,r.b,r.a),B.e69(s,q.b,q.a)],p),w),D.z,A.d(t.d,w,w,w,w,w,A.af(w,w,K.ki,w,w,w,w,w,w,w,w,s,w,w,D.q,w,1.45,!0,w,w,w,w,w,w,w,w),w,w,w)],p),D.av,w,D.d,D.e,0,D.i),D.h,w,w,new A.u(D.y,w,u,v,w,w,D.k),w,w,w,w,D.el,w,w,w)}}
B.afg.prototype={
A(d){var w=this,v=null,u=A.a([D.o.j(0.24),G.l9],x.W),t=A.p(22),s=A.ah(D.o.j(0.42),1),r=D.o.j(0.18),q=A.p(14),p=x.p
return A.r(v,A.x(A.a([A.M(A.a([A.r(v,A.al(w.c,D.bP,v,v,v,23),D.h,v,v,new A.u(r,v,v,q,v,v,D.k),v,42,v,v,v,v,v,42),D.U,A.Z(A.d(w.d,v,v,v,v,v,C.wB,v,v,v),1)],p),D.j,v,D.d,D.e,0,v,v),D.a6,A.d(w.e,v,v,v,v,v,C.Tu,v,v,v),D.M,A.d(w.f,v,v,v,v,v,C.avg,v,v,v)],p),D.n,v,D.d,D.e,0,D.i),D.h,v,v,new A.u(v,v,s,t,v,new A.aY(D.aO,D.b2,D.Q,u,v,v),D.k),v,v,v,v,D.el,v,v,v)},
gaq(){return this.e}}
B.ahC.prototype={
A(d){return A.dh(new B.cfc(this))}}
B.afm.prototype={
A(d){var w=null,v=A.p(20),u=D.f.j(0.09)
u=A.ah(u,1)
return A.r(w,A.x(A.a([A.d(this.d,w,w,w,w,w,C.avC,w,w,w),D.M,E.jo(this.e,w,w,A.af(w,w,K.ki,w,w,w,w,w,w,w,w,this.c,w,w,D.q,w,1.5,!0,w,w,w,w,w,w,w,w),w)],x.p),D.n,w,D.d,D.e,0,D.i),D.h,w,w,new A.u(G.l9,w,u,v,w,w,D.k),w,w,w,w,D.el,w,w,w)},
gaq(){return this.d}}
B.aJZ.prototype={
A(d){if(A.ab(d,D.aw,x.w).w.ax)return this.c
return A.kD(new B.c3d(),this.c,D.aC,D.h3,null,new A.aZ(0,1,x._),x.i)}}
B.atG.prototype={
A(d){var w,v=null,u=D.l.U(this.d,15,20),t=this.c
switch(t){case"Ideia":w=new B.aLU(u,v)
break
case"Entenda":w=new B.agL(u,v)
break
case"Explica\xe7\xe3o":w=new B.agL(u,v)
break
case"Exemplo":w=new B.aKb(u,v)
break
case"Termos":w=new B.an3(u,v)
break
case"Diferen\xe7as":w=new B.aJh(u,v)
break
case"Pegadinhas":w=new B.aOs(u,v)
break
default:w=D.b5
break}return new B.agB(w,new A.z("piloto-cp-art1-"+t,x.O))}}
B.atH.prototype={
A(d){var w,v=null,u=D.l.U(this.d,15,20),t=this.c
switch(t){case"Ideia":w=new B.aLV(u,v)
break
case"Entenda":w=new B.agM(u,v)
break
case"Explica\xe7\xe3o":w=new B.agM(u,v)
break
case"Exemplo":w=new B.aKc(u,v)
break
case"Termos":w=new B.an4(u,v)
break
case"Diferen\xe7as":w=new B.aJi(u,v)
break
case"Pegadinhas":w=new B.aOt(u,v)
break
default:w=D.b5
break}return new B.agB(w,new A.z("piloto-cp-art7-"+t,x.O))}}
B.lp.prototype={}
B.aLV.prototype={
A(d){var w=D.c.gN(C.a5u)
return new B.afn(this.c,C.fbn,C.f6s,w.c,w.d,"IDEIA CENTRAL",null)}}
B.agM.prototype={
A(d){var w,v,u,t=null,s=this.c,r=A.a([],x.U)
for(w=x.s,v=0;v<20;++v){u=C.a5u[v]
r.push(new B.hv(u.a,u.f,u.e,A.a(["Trecho: "+u.b,u.r],w),t,D.t,t,D.t))}r.push(C.dt5)
return B.Oc(t,s,"Entenda",t,t,"C\xf3digo Penal",!0,7,r,"Parte por parte, na ordem do artigo, com o trecho original e a fun\xe7\xe3o de cada Inciso, Al\xednea e Par\xe1grafo. Comece pela central, o Caput, e des\xe7a.",new B.an4(s,t),t,t,"Extraterritorialidade")}}
B.aKc.prototype={
A(d){var w=null
return B.Oc(w,this.c,"Exemplo",w,C.byh,"C\xf3digo Penal",!1,7,C.cj6,"Tr\xeas cenas, tr\xeas respostas. Mesmo cen\xe1rio, crime fora do Brasil. O que muda a resposta \xe9 em qual inciso a cena cai e se as condi\xe7\xf5es se juntam.",w,w,w,"Extraterritorialidade")}}
B.an4.prototype={
A(d){var w=this.c,v=x.p
return A.x(A.a([C.fh_,D.K,new B.SG(A.a([B.ln(D.bP,w,D.p_,"Aplica\xe7\xe3o da lei brasileira a crime cometido fora do territ\xf3rio nacional, nas hip\xf3teses que o artigo lista.","Extraterritorialidade"),B.ln(D.bU,w,D.jO,"A pessoa que praticou o crime. \xc9 dela que o artigo fala ao exigir entrada no Brasil ou ao tratar de absolvi\xe7\xe3o l\xe1 fora.","Agente"),B.ln(L.cp,w,AM.a2t,"A confian\xe7a que a sociedade deposita em documentos, moedas, selos e atos oficiais. Crime contra ela atinge essa confian\xe7a.","F\xe9 p\xfablica"),B.ln(O.j9,w,D.uX,"Crime de destruir, no todo ou em parte, grupo nacional, \xe9tnico, racial ou religioso. No inciso I, s\xf3 entra quando o agente \xe9 brasileiro ou domiciliado no Brasil.","Genoc\xeddio"),B.ln(R.bC,w,Cl.r8,"Acordo internacional pelo qual o Brasil se obrigou a reprimir determinado crime, como prev\xea o inciso II, al\xednea a.","Tratado ou conven\xe7\xe3o"),B.ln(X.i4,w,C.a2s,"Entrega de uma pessoa por um pa\xeds a outro para responder a processo ou cumprir pena. O artigo usa a ideia duas vezes: crime extradit\xe1vel em tese e extradi\xe7\xe3o n\xe3o pedida ou negada.","Extradi\xe7\xe3o"),B.ln(D.bP,w,C.bo0,"A possibilidade jur\xeddica de punir. Se ela j\xe1 se extinguiu, por perd\xe3o l\xe1 fora ou outro motivo, a condi\xe7\xe3o do par\xe1grafo 2\xba falha.","Punibilidade"),B.ln(D.bU,w,C.bob,"Pedido formal do Ministro da Justi\xe7a exigido no par\xe1grafo 3\xba para a lei brasileira alcan\xe7ar o estrangeiro que atingiu brasileiro l\xe1 fora.","Requisi\xe7\xe3o do Ministro da Justi\xe7a")],v),null)],v),D.av,C.fcy,D.d,D.e,0,D.i)}}
B.aJi.prototype={
A(d){var w=this.c
return A.x(A.a([C.az7,D.K,B.S_("Inciso I \xe9 extraterritorialidade incondicionada. Inciso II \xe9 condicionada.",D.bU,D.bP,w,"Qual \xe9 a for\xe7a de cada grupo?","S\xf3 alcan\xe7a com as cinco condi\xe7\xf5es do par\xe1grafo 2\xba reunidas ao mesmo tempo.","Alcan\xe7a direto. Pelo par\xe1grafo 1\xba, mesmo com absolvi\xe7\xe3o ou condena\xe7\xe3o no estrangeiro.","Inciso II","Inciso I"),D.z,B.S_("Dentro do Brasil, a regra \xe9 a lei brasileira. Fora, ela \xe9 exce\xe7\xe3o listada.",R.bC,L.cp,w,"Onde o crime foi cometido?","Crime praticado no estrangeiro s\xf3 fica sob a lei brasileira nas hip\xf3teses listadas.","Crime praticado no territ\xf3rio nacional fica sob a lei brasileira, como regra geral.","Extraterritorialidade, art. 7\xba","Territorialidade, art. 5\xba"),D.z,B.S_("A mesma absolvi\xe7\xe3o tem efeito oposto conforme o inciso da cena.",O.j9,D.bP,w,"A pessoa j\xe1 foi absolvida l\xe1 fora. E agora?","A absolvi\xe7\xe3o l\xe1 fora quebra uma condi\xe7\xe3o do par\xe1grafo 2\xba e impede a aplica\xe7\xe3o.","A absolvi\xe7\xe3o no estrangeiro n\xe3o impede a puni\xe7\xe3o pela lei brasileira, par\xe1grafo 1\xba.","Caso do inciso II","Caso do inciso I"),D.z,B.S_("Num, o brasileiro \xe9 o agente. No outro, o brasileiro \xe9 a v\xedtima.",L.cp,X.i4,w,"Quem \xe9 a v\xedtima e quem praticou?","Crime de estrangeiro contra brasileiro fora do Brasil, com condi\xe7\xf5es, extradi\xe7\xe3o n\xe3o pedida ou negada e requisi\xe7\xe3o do Ministro da Justi\xe7a.","Crime praticado por brasileiro no estrangeiro, com as condi\xe7\xf5es do par\xe1grafo 2\xba.","Par\xe1grafo 3\xba","Inciso II, al\xednea b")],x.p),D.av,C.fdZ,D.d,D.e,0,D.i)}}
B.aOt.prototype={
A(d){var w=this.c,v=x.p
return A.x(A.a([C.fh1,D.K,new B.SG(A.a([B.ln(O.j9,w,C.bou,"A lei brasileira n\xe3o alcan\xe7a qualquer crime no estrangeiro. S\xf3 as hip\xf3teses dos incisos I e II e o caso do par\xe1grafo 3\xba.","Nem todo crime l\xe1 fora entra"),B.ln(D.bP,w,C.bnQ,"Crime praticado por brasileiro \xe9 inciso II, al\xednea b. Sem as cinco condi\xe7\xf5es do par\xe1grafo 2\xba, a lei brasileira n\xe3o se aplica.","Brasileiro l\xe1 fora n\xe3o \xe9 autom\xe1tico"),B.ln(L.cp,w,D.c9,"No inciso I, a absolvi\xe7\xe3o estrangeira n\xe3o impede. No inciso II, impede. Trocar os dois \xe9 a pegadinha cl\xe1ssica.","Absolvido l\xe1 fora: depende do inciso"),B.ln(R.bC,w,C.a2a,"O inciso II, al\xednea c, fala de aeronaves e embarca\xe7\xf5es brasileiras mercantes ou privadas, em territ\xf3rio estrangeiro e sem julgamento l\xe1. N\xe3o \xe9 qualquer aeronave em qualquer lugar.","Navio e avi\xe3o t\xeam recorte"),B.ln(X.i4,w,C.a2m,"No par\xe1grafo 3\xba, al\xe9m da v\xedtima brasileira, precisa das condi\xe7\xf5es do par\xe1grafo 2\xba, da extradi\xe7\xe3o n\xe3o pedida ou negada e da requisi\xe7\xe3o do Ministro da Justi\xe7a.","V\xedtima brasileira n\xe3o basta"),B.ln(D.bU,w,D.uX,"No inciso I, al\xednea d, genoc\xeddio s\xf3 entra quando o agente for brasileiro ou domiciliado no Brasil.","Genoc\xeddio tem agente certo")],v),null)],v),D.av,C.f8U,D.d,D.e,0,D.i)}}
B.aLU.prototype={
A(d){return new B.afn(this.c,C.f6j,C.f62,"Ningu\xe9m pode ser punido por um crime que ainda n\xe3o existia.","E nenhuma pena vale se ela n\xe3o estava prevista antes.","IDEIA CENTRAL",null)}}
B.afn.prototype={
A(d){var w,v,u,t,s,r,q,p=this,o=null,n=A.ab(d,D.T,x.w).w.a.a>=600,m=p.c,l=n?4:3,k=n?21:19,j=D.l.U(m+l,18,k),i=D.l.U(m,15,n?16:15.5)
m=A.a([D.o.j(0.24),G.l9],x.W)
l=A.p(22)
k=A.ah(D.o.j(0.42),1)
w=A.cZ(0,A.Nb(90,!0,o,p.e,!1,!1),o,0,0,0)
v=n?Ag.qM:C.MD
u=n?42:38
t=n?42:38
s=D.o.j(0.18)
r=A.p(14)
q=x.p
u=A.M(A.a([A.r(o,A.al(D.ky,D.bP,o,o,o,n?23:21),D.h,o,o,new A.u(s,o,o,r,o,o,D.k),o,t,o,o,o,o,o,u),D.U,A.Z(A.d(p.w,o,o,o,o,o,C.wB,o,o,o),1)],q),D.j,o,D.d,D.e,0,o,o)
t=n?16:14
return A.r(o,new A.aN(D.V,o,D.a_,D.v,A.a([w,new A.B(v,A.x(A.a([u,new A.ac(o,t,o,o),E.jo(p.f,o,o,A.af(o,o,D.f,o,o,o,o,o,o,o,o,j,o,o,D.q,o,1.42,!0,o,o,o,o,o,o,o,o),o),D.z,E.jo(p.r,o,o,A.af(o,o,K.ki,o,o,o,o,o,o,o,o,i,o,o,D.q,o,1.55,!0,o,o,o,o,o,o,o,o),o)],q),D.n,o,D.d,D.e,0,D.i),o)],q),o),D.a1,o,o,new A.u(o,o,k,l,o,new A.aY(D.aO,D.b2,D.Q,m,o,o),D.k),o,o,p.d,o,o,o,o,o)}}
B.agL.prototype={
A(d){var w=null,v=this.c
return B.Oc(w,v,"Entenda",w,w,"C\xf3digo Penal",!0,1,C.c9J,"O artigo tem duas travas. Uma protege contra crime criado depois do fato. A outra protege contra pena criada ou aumentada depois dele.",new B.an3(v,w),w,w,"Anterioridade da lei")}}
B.aKb.prototype={
A(d){var w=null
return B.Oc(w,this.c,"Exemplo",w,C.byg,"C\xf3digo Penal",!1,1,C.bZU,"A mesma conduta, em datas diferentes. Imagine vender o produto X. Em janeiro ela ainda n\xe3o era crime. Em fevereiro, uma lei nova passa a defini-la como crime.",w,w,w,"Anterioridade da lei")}}
B.aOs.prototype={
A(d){var w=this.c,v=x.p
return A.x(A.a([C.fgZ,D.K,new B.SG(A.a([B.ln(O.j9,w,D.c9,"Se a lei j\xe1 existia antes do fato, a puni\xe7\xe3o pode ocorrer normalmente. O art. 1\xba s\xf3 barra crime ou pena criados depois da conduta.","Anterioridade n\xe3o \xe9 impunidade"),B.ln(D.bP,w,Al.nz,"Conduta parecida com a proibida, mas fora do texto da lei, n\xe3o vira crime por semelhan\xe7a. Punir por analogia em preju\xedzo da pessoa \xe9 proibido.","Analogia prejudicial n\xe3o cria crime"),B.ln(L.cp,w,D.uX,"Reprova\xe7\xe3o moral, costume, not\xedcia, vontade da autoridade ou semelhan\xe7a com outro crime n\xe3o substituem a lei anterior.","O que n\xe3o basta"),B.ln(R.bC,w,C.a2s,"Lei posterior mais favor\xe1vel pode alcan\xe7ar fato antigo pelo art. 2\xba. Lei posterior mais grave, nunca, porque isso quebra a anterioridade.","Favor\xe1vel volta, grave n\xe3o volta")],v),null)],v),D.av,C.f8V,D.d,D.e,0,D.i)}}
B.an3.prototype={
A(d){var w=this.c,v=x.p
return A.x(A.a([C.fh0,D.K,new B.SG(A.a([B.ln(D.bP,w,D.c_,"Crime e pena s\xf3 existem quando uma lei os prev\xea. Autoridade, costume e reprova\xe7\xe3o moral n\xe3o criam crime.","Legalidade"),B.ln(D.bU,w,D.kB,"A lei precisa existir antes da conduta. Lei criada depois n\xe3o transforma o fato antigo em crime.","Anterioridade"),B.ln(L.cp,w,D.bW,"\xc9 a pena prevista na lei para aquele crime, com a esp\xe9cie e os limites que podem ser aplicados.","Comina\xe7\xe3o legal"),B.ln(R.bC,w,C.bnN,"\xc9 a lei que j\xe1 definia a conduta como crime e previa a pena quando a pessoa agiu ou deixou de agir.","Lei anterior"),B.ln(X.i4,w,D.jO,"\xc9 a a\xe7\xe3o ou a omiss\xe3o da pessoa. \xc9 a data do fato que decide qual lei pode ser usada contra ela.","Fato"),B.ln(O.j9,w,D.c9,"\xc9 a consequ\xeancia prevista para o crime. Ela tamb\xe9m precisa estar na lei antes do fato, n\xe3o basta o crime existir.","Pena")],v),null)],v),D.av,C.fcz,D.d,D.e,0,D.i)}}
B.aJh.prototype={
A(d){var w="Anterioridade",v=this.c
return A.x(A.a([C.az7,D.K,B.S_("Sem lei, falha a legalidade. Com lei s\xf3 depois do fato, falha a anterioridade.",D.bU,D.bP,v,"O que cada uma exige?","Essa lei precisa existir antes da a\xe7\xe3o ou da omiss\xe3o.","Precisa existir lei definindo o crime e prevendo a pena.",w,"Legalidade"),D.z,B.S_("Uma parte diz o que \xe9 proibido. A outra diz qual puni\xe7\xe3o j\xe1 estava prevista.",R.bC,L.cp,v,"O que a lei anterior precisa dizer?","Prever a consequ\xeancia e os limites da puni\xe7\xe3o que podem ser aplicados.","Descrever a conduta proibida com clareza suficiente para a pessoa saber o que n\xe3o pode fazer.","Cominar a pena","Definir o crime"),D.z,B.S_("A anterioridade impede a volta prejudicial. Lei posterior favor\xe1vel segue a regra pr\xf3pria do art. 2\xba.",D.bP,D.bU,v,"Qual \xe9 a rela\xe7\xe3o entre elas?","\xc9 a consequ\xeancia: lei nova mais grave n\xe3o volta para alcan\xe7ar fato antigo.","\xc9 a exig\xeancia de entrada: a lei penal precisa vir antes do fato.","Irretroatividade prejudicial",w),D.z,B.S_("Interpretar fica dentro do texto. Analogia prejudicial sai dele para punir, e isso o art. 1\xba n\xe3o permite.",X.i4,O.j9,v,"Onde termina o texto da lei?","Procura o sentido poss\xedvel dentro das palavras que a lei realmente usou.","Cria proibi\xe7\xe3o por semelhan\xe7a com outro crime, mesmo quando a conduta ficou fora do texto.","Interpreta\xe7\xe3o do texto","Analogia prejudicial")],x.p),D.av,C.fe_,D.d,D.e,0,D.i)}}
B.aHV.prototype={
A(d){var w=this,v=null,u=A.p(20),t=A.ah(D.f.j(0.09),1),s=A.d(w.d,v,v,v,v,v,C.avC,v,v,v),r=A.dh(new B.bZs(w)),q=D.o.j(0.12),p=A.p(14),o=A.ah(D.o.j(0.38),1),n=x.p
return A.r(v,A.x(A.a([s,D.z,r,D.z,A.r(v,A.M(A.a([C.bq4,A2.jW,A.Z(E.jo(w.z,v,v,A.af(v,v,D.f,v,v,v,v,v,v,v,v,w.c,v,v,D.q,v,1.45,!0,v,v,v,v,v,v,v,v),v),1)],n),D.n,v,D.d,D.e,0,v,v),D.h,v,v,new A.u(q,v,o,p,v,v,D.k),v,v,v,v,D.uq,v,v,v)],n),D.av,v,D.d,D.e,0,D.i),D.h,v,v,new A.u(D.y,v,t,u,v,v,D.k),v,v,v,v,D.ac,v,v,v)}}
B.ai7.prototype={
A(d){var w=this,v=null,u=w.f,t=u.j(0.1),s=A.p(16),r=A.ah(u.j(0.38),1)
return A.r(v,A.x(A.a([A.d(w.d,v,v,v,v,v,A.af(v,v,u,v,v,v,v,v,v,v,v,16,v,v,D.q,v,1.3,!0,v,v,v,v,v,v,v,v),v,v,v),D.e_,E.jo(w.e,v,v,A.af(v,v,K.ki,v,v,v,v,v,v,v,v,w.c,v,v,D.q,v,1.45,!0,v,v,v,v,v,v,v,v),v)],x.p),D.n,v,D.d,D.e,0,D.i),D.h,v,v,new A.u(t,v,r,s,v,v,D.k),v,v,v,v,D.bd,v,v,v)},
gaq(){return this.d}}
B.aW6.prototype={
A(d){var w=null
return A.r(D.w,C.el2,D.h,w,w,new A.u(D.y,w,A.ah(D.f.j(0.16),1),w,w,w,D.ad),w,38,w,w,w,w,w,38)}}
B.Lr.prototype={
A(d){var w=this,v=null,u=A.a([D.o.j(0.24),G.l9],x.W),t=A.p(22),s=A.ah(D.o.j(0.42),1),r=D.o.j(0.18),q=A.p(14),p=x.p
return A.r(v,A.x(A.a([A.M(A.a([A.r(v,A.al(w.c,D.bP,v,v,v,23),D.h,v,v,new A.u(r,v,v,q,v,v,D.k),v,42,v,v,v,v,v,42),D.U,A.Z(A.d(w.d,v,v,v,v,v,C.wB,v,v,v),1)],p),D.j,v,D.d,D.e,0,v,v),D.a6,A.d(w.e,v,v,v,v,v,C.Tu,v,v,v),D.M,A.d(w.f,v,v,v,v,v,C.avg,v,v,v)],p),D.n,v,D.d,D.e,0,D.i),D.h,v,v,new A.u(v,v,s,t,v,new A.aY(D.aO,D.b2,D.Q,u,v,v),D.k),v,v,v,v,D.el,v,v,v)},
gaq(){return this.e}}
B.SG.prototype={
A(d){return A.dh(new B.cfj(this))}}
B.aHh.prototype={
A(d){var w,v,u,t,s=this,r=null,q=A.p(20),p=D.f.j(0.09)
p=A.ah(p,1)
w=s.e
v=w.j(0.16)
u=A.p(12)
t=x.p
return A.r(r,A.x(A.a([A.M(A.a([A.r(r,A.al(s.d,w,r,r,r,21),D.h,r,r,new A.u(v,r,r,u,r,r,D.k),r,38,r,r,r,r,r,38),Bn.pC,A.Z(new A.B(N.no,A.d(s.f,r,r,r,r,r,C.dX0,r,r,r),r),1)],t),D.n,r,D.d,D.e,0,r,r),H.atG,E.jo(s.r,r,r,A.af(r,r,K.ki,r,r,r,r,r,r,r,r,s.c,r,r,D.q,r,1.5,!0,r,r,r,r,r,r,r,r),r)],t),D.n,r,D.d,D.e,0,D.i),D.h,r,r,new A.u(G.l9,r,p,q,r,r,D.k),r,r,r,r,D.ac,r,r,r)},
gaq(){return this.f}}
B.agB.prototype={
A(d){if(A.ab(d,D.aw,x.w).w.ax)return this.c
return A.kD(new B.c3e(),this.c,D.aC,D.h3,null,new A.aZ(0,1,x._),x.i)}}
B.a_n.prototype={
R(){return"TipoResumoArtigo."+this.b}}
B.Rh.prototype={
K(){return new B.aUz(C.axJ)}}
B.aUz.prototype={
gYX(){var w=this.a.e,v=D.b.q(A.a6(w,"Art.",""))
return D.b.O(v.toLowerCase(),"art")?this.a.e:"Art. "+v},
A(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.e
if(n===$){w=p.a
v=w.c
u=w.d
t=w.e
s=w.f
r=M.ecP(w.r,v,t,u,w.w,s)
p.e!==$&&A.ba()
p.e=r
n=r}w=x.p
v=A.Z(A.x(A.a([C.e9r,D.cB,A.d(p.a.c+" \xb7 "+p.gYX(),o,1,D.x,o,o,D.mK,o,o,o)],w),D.n,o,D.d,D.e,0,D.i),2)
u=D.f.j(0.06)
t=A.p(999)
s=A.ah(D.f.j(0.12),1)
t=A.M(A.a([new A.dL(new B.do3(d),"Voltar",o),v,new A.bU(1,D.al,A.r(o,A.d(n.z,o,1,D.x,o,o,Ce.Ap,o,o,o),D.h,o,o,new A.u(u,o,s,t,o,o,D.k),o,o,o,o,AJ.h4,o,o,o),o)],w),D.j,o,D.d,D.e,0,o,o)
s=A.dz(A.M(A.a([p.aea(C.axJ,D.ic,"Conceitual","Conceito e partes",D.cG),D.O,p.aea(C.eoG,D.me,"Feynman","Explique simples",D.ai),D.O,p.aea(C.eoH,D.Eh,"Cornell","Perguntas e notas",D.bj)],w),D.j,o,D.d,D.e,0,o,o),o,D.G,o,o,o,o,!1,D.E)
v=A.ab(d,D.aw,x.w).w.ax?D.Z:D.kn
u=p.d
switch(u.a){case 0:q=new B.aRz(n,p.gYX(),o)
break
case 1:q=new B.aRB(n,p.gYX(),o)
break
case 2:q=new B.aRA(n,p.a.c,p.gYX(),o)
break
default:q=o}return A.by(o,D.L,A.ch(!0,A.x(A.a([new A.B(C.a0C,t,o),new A.B(C.b3H,s,o),A.Z(new A.hn(new A.h6(q,new A.z(u,x.hy)),v,o,D.aC,D.hI,new B.do4(),A.jD(),o),1)],w),D.j,o,D.d,D.e,0,D.i),D.W,!0),o,o,o)},
aea(d,e,f,g,h){var w,v,u,t,s=null,r=this.d===d,q=A.p(18),p=this.c
p.toString
p=A.ab(p,D.aw,x.w).w.ax?D.Z:A1.e5
w=r?h:G.l9
v=A.p(18)
u=A.ah(r?h:D.f.j(0.1),1)
t=x.p
return A.bA(s,!0,s,A.aA(!1,q,!0,A.iF(s,A.M(A.a([A.al(e,D.f,s,s,s,20),D.O,A.x(A.a([A.d(f,s,s,s,s,s,C.e5L,s,s,s),D.aD,A.d(g,s,s,s,s,s,A.af(s,s,D.f.j(0.78),s,s,s,s,s,s,s,s,11,s,s,s,s,1.05,!0,s,s,s,s,s,s,s,s),s,s,s)],t),D.n,s,D.d,D.e,0,D.i)],t),D.j,s,D.d,D.F,0,s,s),s,D.aC,new A.u(w,s,u,v,s,s,D.k),p,s,s,s,s,C.b38,s,s),s,!0,s,s,s,s,new A.z("resumo-artigo-tipo-"+d.b,x.O),s,s,s,s,s,s,new B.do2(this,d),s,s,s,s,s,s,s),!1,s,s,s,!1,s,!1,s,s,s,s,s,s,s,s,s,s,s,"Resumo "+f+", "+g,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,r,s,s,s,s,s,s,D.a7,s)}}
B.aRz.prototype={
A(d){var w,v,u,t,s,r,q,p=null,o=A.p(26),n=A.ah(D.cG.j(0.55),1),m=this.c,l=x.p
o=A.a([new B.qo(A.r(p,A.x(A.a([C.ebN,D.X,A.d(m.a,p,p,p,p,p,C.e_e,p,p,p),D.ah,A.d(this.d,p,p,p,p,p,C.e2U,p,p,p),D.bJ,A.d(m.b,p,p,p,p,p,C.dWW,p,p,p),D.X,A.d(m.c,p,p,p,p,p,A.af(p,p,D.f.j(0.78),p,p,p,p,p,p,p,p,15,p,p,p,p,1.5,!0,p,p,p,p,p,p,p,p),p,p,p)],l),D.n,p,D.d,D.e,0,D.i),D.h,p,p,new A.u(p,p,n,o,p,C.bY5,D.k),p,p,p,p,D.ak,p,p,p),0,p),D.d_,C.fni,D.z],l)
for(n=m.d,w=0;w<n.length;w=v){v=w+1
D.c.v(o,A.a([new B.qo(new B.aeT(v,n[w],D.cG,p),w,p),D.X],l))}n=m.r
if(n.length!==0){u=A.a([D.z,C.fnj,D.z],l)
for(t=n.length,s=0;s<n.length;n.length===t||(0,A.I)(n),++s){r=n[s]
D.c.v(u,A.a([new B.a0m(r.a,r.b,D.cG,p),D.X],l))}D.c.v(o,u)}n=m.w
if(n.length!==0){m=A.a([D.z,C.fnl,D.z],l)
for(u=n.length,s=0;s<n.length;n.length===u||(0,A.I)(n),++s){q=n[s]
D.c.v(m,A.a([new B.a0m(q.a,q.b,D.ai,p),D.X],l))}D.c.v(o,m)}return A.bn(!0,p,o,p,C.f7h,C.a_Z,p,p,D.B,!1)}}
B.aRB.prototype={
A(d){var w,v,u,t,s=null,r=A.p(8),q=A.ah(D.a0,1),p=x.p,o=A.M(A.a([A.r(s,C.egz,D.h,s,s,new A.u(D.bb,s,s,A.p(999),s,s,D.k),s,s,s,s,A0.ks,s,s,s),D.bF,A.d(this.d,s,s,s,s,s,G.avA,s,s,s)],p),D.j,s,D.d,D.e,0,s,s),n=this.c,m=A.d("Explique "+n.a.toLowerCase()+" como se fosse para uma crian\xe7a",s,s,s,s,s,C.e0y,s,s,s),l=A.p(18),k=A.ah(D.a0,1)
r=A.a([new B.qo(A.r(s,A.x(A.a([o,D.bJ,m,D.K,A.r(s,A.d("\u201c"+n.b+"\u201d",s,s,s,s,s,C.dXH,s,s,s),D.h,s,s,new A.u(A3.kb,s,k,l,s,s,D.k),s,s,s,s,D.ac,s,s,1/0),D.a6,A.d(n.c,s,s,s,s,s,C.dV6,s,s,s)],p),D.n,s,D.d,D.e,0,D.i),D.h,s,s,new A.u(D.y,s,q,r,C.cNy,s,D.k),s,s,s,s,D.ak,s,s,s),0,s),D.d_,C.fnk,D.z],p)
for(q=n.e,w=0;w<q.length;w=v){v=w+1
D.c.v(r,A.a([new B.qo(new B.aeT(v,q[w],D.ai,s),w,s),D.X],p))}r.push(D.z)
q=A.p(22)
o=A.ah(D.ai.j(0.45),1)
r.push(A.r(s,A.x(A.a([C.dIc,D.z,A.d(n.x,s,s,s,s,s,C.dXh,s,s,s),D.ah,A.d(n.y,s,s,s,s,s,A.af(s,s,D.f.j(0.82),s,s,s,s,s,s,s,s,15,s,s,s,s,1.52,!0,s,s,s,s,s,s,s,s),s,s,s)],p),D.n,s,D.d,D.e,0,D.i),D.h,s,s,new A.u(C.aVK,s,o,q,s,s,D.k),s,s,s,s,D.el,s,s,s))
q=n.w
if(q.length!==0){o=A.a([D.d_,C.fnh,D.z],p)
for(n=q.length,u=0;u<q.length;q.length===n||(0,A.I)(q),++u){t=q[u]
D.c.v(o,A.a([new B.a0m(t.a,t.b,D.ai,s),D.X],p))}D.c.v(r,o)}r.push(D.M)
r.push(A.r(s,C.eft,D.h,s,s,new A.u(N.xo,s,s,A.p(18),s,s,D.k),s,s,s,s,D.ac,s,s,s))
return A.bn(!0,s,r,s,C.fe0,C.a_Z,s,s,D.B,!1)}}
B.aRA.prototype={
A(d){var w,v,u=this,t=null,s=A.bf(0,A.r(t,t,D.h,D.m2.j(0.65),t,t,t,t,t,t,t,t,t,1),t,t,34,t,0,t),r=A.r(t,C.ejj,D.h,t,t,new A.u(D.j4,t,t,A.p(6),t,t,D.k),t,t,t,t,A0.ks,t,t,t),q=A.p(999),p=u.c,o=p.b,n=u.e,m=x.p
q=A.Z(A.x(A.a([A.r(t,A.d(p.a,t,t,t,t,t,C.dVj,t,t,t),D.h,t,t,new A.u(A5.cT,t,t,q,t,t,D.k),t,t,t,t,C.b4v,t,t,t),D.z,A.d(o,t,t,t,t,t,C.e0a,t,t,t),D.M,A.d(u.d+" \xb7 "+n,t,t,t,t,t,C.dZD,t,t,t)],m),D.n,t,D.d,D.e,0,D.i),1)
w=A.p(999)
v=A.ah(D.j4,1)
q=A.M(A.a([q,D.U,A.r(D.w,A.d(D.b.q(A.a6(n,"Art.","")),t,1,t,t,t,C.e0h,t,t,t),D.h,t,t,new A.u(H.jF,t,v,w,t,t,D.k),t,36,t,t,t,t,t,44)],m),D.n,t,D.d,D.e,0,t,t)
n=A.dh(new B.cyJ(u))
w=A.p(14)
v=A.ah(D.a0,1)
return A.bn(!0,t,A.a([new B.qo(A.r(t,new A.aN(D.V,t,D.a_,D.v,A.a([s,new A.B(C.b61,A.x(A.a([new A.bV(D.a8,t,t,r,t),D.K,q,D.d_,Ax.lg,D.a6,n,Ax.lg,D.K,A.r(t,A.x(A.a([C.ear,D.M,A.d(o+" "+p.c,t,t,t,t,t,C.dWN,t,t,t)],m),D.n,t,D.d,D.e,0,D.i),D.h,t,t,new A.u(A3.kb,t,v,w,t,t,D.k),t,t,t,t,D.ac,t,t,t)],m),D.av,t,D.d,D.e,0,D.i),t)],m),t),D.h,t,t,C.aKd,t,t,C.fbZ,t,t,t,t,1/0),0,t)],m),t,C.f6_,C.b2M,t,t,D.B,!1)}}
B.aMI.prototype={
A(d){var w=null,v=this.d,u=x.p,t=A.M(A.a([A.r(D.w,A.d(""+this.c,w,w,w,w,w,C.dXF,w,w,w),D.h,w,w,H.tC,w,24,w,w,w,w,w,24),D.O,A.Z(A.d(v.a,w,w,w,w,w,C.e6J,w,w,w),1)],u),D.n,w,D.d,D.e,0,w,w),s=A.d(v.b,w,w,w,w,w,C.e0K,w,w,w)
return A.r(w,this.e?A.M(A.a([A.Z(t,4),Ao.rV,A.Z(s,8)],u),D.n,w,D.d,D.e,0,w,w):A.x(A.a([t,D.e_,new A.B(C.b5X,s,w)],u),D.n,w,D.d,D.e,0,D.i),D.h,w,w,BC.Bs,w,w,w,w,D.ce,w,w,w)}}
B.M9.prototype={
A(d){var w=null
return A.M(A.a([A.al(this.c,this.e,w,w,w,21),D.O,A.Z(A.d(this.d,w,w,w,w,w,C.dZQ,w,w,w),1)],x.p),D.j,w,D.d,D.e,0,w,w)},
gaq(){return this.d}}
B.aeT.prototype={
A(d){var w=null,v=A.p(20),u=A.ah(D.f.j(0.08),1),t=this.d,s=x.p
return A.r(w,A.M(A.a([A.r(D.w,A.d(""+this.c,w,w,w,w,w,D.he,w,w,w),D.h,w,w,new A.u(this.e,w,w,w,w,w,D.ad),w,34,w,w,w,w,w,34),D.U,A.Z(A.x(A.a([A.d(t.a,w,w,w,w,w,Bz.In,w,w,w),D.ah,A.d(t.b,w,w,w,w,w,A.af(w,w,D.f.j(0.78),w,w,w,w,w,w,w,w,14.5,w,w,w,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w)],s),D.n,w,D.d,D.e,0,D.i),1)],s),D.n,w,D.d,D.e,0,w,w),D.h,w,w,new A.u(D.y,w,u,v,w,w,D.k),w,w,w,w,D.ac,w,w,w)}}
B.a0m.prototype={
A(d){var w=null,v=this.e,u=v.j(0.1),t=A.p(18),s=A.ah(v.j(0.32),1)
return A.r(w,A.x(A.a([A.d(this.c,w,w,w,w,w,A.af(w,w,v,w,w,w,w,w,w,w,w,15.5,w,w,D.q,w,1.25,!0,w,w,w,w,w,w,w,w),w,w,w),D.ah,A.d(this.d,w,w,w,w,w,A.af(w,w,D.f.j(0.82),w,w,w,w,w,w,w,w,14.5,w,w,w,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),D.n,w,D.d,D.e,0,D.i),D.h,w,w,new A.u(u,w,s,t,w,w,D.k),w,w,w,w,D.ac,w,w,1/0)},
gaq(){return this.c}}
B.kg.prototype={
aPi(d,e,f){var w=this,v=e==null?w.d:e
return new B.kg(w.a,w.b,w.c,v,w.e,w.f,d,f)},
bXe(d,e){return this.aPi(d,null,e)},
aps(){var w,v=this,u=v.d,t=C.QH.h(0,u)
if(t==null)t="rgba(253, 230, 138, 0.30)"
w=v.r
return A.a5(["lineIndex",v.a,"startOffset",v.b,"endOffset",v.c,"text",v.e,"color",t,"corNome",u,"origem",v.f,"anotacao",w,"annotation",w,"tags",v.w],x.N,x.z)}}
B.arr.prototype={
R(){return"AcaoGavetaGrifoVacatio."+this.b}}
B.abC.prototype={}
B.Op.prototype={
K(){return new B.aht(new A.ci(D.aS,$.aD()))}}
B.aht.prototype={
gad4(){var w,v=this.d
if(v===$){w=this.a.c
v=this.d=new A.ci(new A.el(w.r,D.dC,D.cs),$.aD())}return v},
gazg(){var w=this.f
return w===$?this.f=this.a.c.d:w},
gJd(){var w,v=this.r
if(v===$){w=A.G(this.a.c.w,x.N)
this.r=w
v=w}return v},
p(){var w=this.gad4(),v=$.aD()
w.a1$=v
w.Y$=0
w=this.e
w.a1$=v
w.Y$=0
this.a5()},
a1n(d){var w,v,u,t,s=this,r=A.G(s.gJd(),x.N)
for(w=d.split(","),v=w.length,u=0;u<v;++u){t=D.b.q(w[u])
if(t.length!==0&&!D.c.aO(r,new B.ceO(t)))r.push(t)}s.l(new B.ceP(s,r))
s.e.cc(0,D.bL)},
gaAl(){var w=this,v=w.a.c,u=w.gazg()
return v.aPi(D.b.q(w.gad4().a.a),u,w.gJd())},
A(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=x.w,d=A.ab(a2,D.T,e).w.a.a,a0=d<430?d*0.94:430,a1=C.mx.h(0,g.gazg())
if(a1==null)a1=C.Lw
w=x.p
v=A.M(A.a([A.r(f,C.br6,D.h,f,f,new A.u(a1.j(0.9),f,f,A.p(13),f,f,D.k),f,42,f,f,f,f,f,42),D.U,C.b7j,A.b5(f,f,f,f,D.hP,f,f,new B.ceT(a2),f,f,f,"Fechar",f)],w),D.j,f,D.d,D.e,0,f,f)
u=A.p(16)
t=A.ah(D.f.j(0.14),1)
s=D.b.q(g.a.c.e)
u=A.r(f,A.d(s.length===0?"Trecho grifado":s,f,f,f,f,f,C.dZ7,f,f,f),D.h,f,f,new A.u(a1,f,t,u,f,f,D.k),f,f,f,f,D.bd,f,f,f)
t=A.a([],w)
for(s=C.mx.gbV(C.mx),s=s.gS(s),r=x.O;s.t();){q=s.gC(s)
p=q.a
o=q.b.j(0.95)
n=g.f
m=(n===$?g.f=g.a.c.d:n)===p?D.f:D.f.j(0.28)
n=g.f
if(n===$){n=g.f=g.a.c.d
l=n}else l=n
k=new A.as(m,n===p?3:1,D.D,-1)
m=l===p?C.bsY:f
t.push(new A.B(C2.a_9,A.aA(!1,f,!0,A.r(f,m,D.h,f,f,new A.u(o,f,new A.br(k,k,k,k),f,f,f,D.ad),f,40,f,f,f,f,f,40),D.b1,!0,f,f,f,f,new A.z("gaveta-grifo-cor-"+p,r),f,f,f,f,f,f,new B.ceU(g,q),f,f,f,f,f,f,f),f))}u=A.a([u,D.aI,C.ehm,D.X,A.M(t,D.j,f,D.d,D.e,0,f,f),D.d_,C.axh,D.X,A.cT(f,D.t,!0,f,!0,D.v,f,A.cW(),g.gad4(),f,f,f,f,f,2,A.eb(f,new A.cb(4,A.p(16),new A.as(D.f.j(0.14),1,D.D,-1)),f,f,f,f,f,f,!0,new A.cb(4,A.p(16),new A.as(D.f.j(0.14),1,D.D,-1)),f,f,f,f,f,D.y,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,"Escreva o que voc\xea quer lembrar...",f,f,f,f,f,f,f,f,f,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),D.G,!0,f,f,!0,f,!1,f,D.aH,f,f,f,C.f4N,f,f,f,f,f,9,5,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,D.ak,f,f,f,f,f,f,f,f,f,f,f,f,!0,D.ag,f,C.dSz,f,f,f,f),D.d_,C.eac,D.X],w)
if(g.gJd().length!==0){t=A.a([],w)
for(s=g.gJd(),r=s.length,j=0;j<s.length;s.length===r||(0,A.I)(s),++j){i=s[j]
t.push(new B.axb(A.d(i,f,f,f,f,f,f,f,f,f),new B.ceV(g,i),f))}D.c.v(u,A.a([A.cs(D.az,t,D.aM,f,8,8),D.z],w))}u.push(A.M(A.a([A.Z(A.cT(f,D.t,!1,f,!0,D.v,f,A.cW(),g.e,f,f,f,f,f,2,A.eb(f,new A.cb(4,A.p(16),new A.as(D.f.j(0.14),1,D.D,-1)),f,f,f,f,f,f,!0,new A.cb(4,A.p(16),new A.as(D.f.j(0.14),1,D.D,-1)),f,f,f,f,f,D.y,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,"Nova tag",f,f,f,f,f,f,f,f,f,f,!0,!0,!1,f,C.bvF,f,f,f,f,f,f,f,f,f,f,f,f,f),D.G,!0,f,f,!0,f,!1,f,D.aH,f,f,f,C.f9I,f,f,f,f,f,1,f,f,!1,"\u2022",f,f,f,g.gbzj(),f,!1,f,f,!1,f,!0,f,D.ak,f,f,f,f,f,f,f,f,f,f,f,f,!0,D.ag,f,D.aQ,f,D.Ac,f,f),1),D.ae,Ch.AA(BX.Er,C.f6L,new B.ceW(g),"Adicionar tag",f)],w),D.j,f,D.d,D.e,0,f,f))
u.push(D.z)
t=A.a([],w)
for(j=0;j<4;++j){h=C.cpb[j]
if(!D.c.aO(g.gJd(),new B.ceX(h)))t.push(BE.H3(f,f,f,A.d(h,f,f,f,f,f,f,f,f,f),f,new B.ceY(g,h),f,f,f))}u.push(A.cs(D.az,t,D.aM,f,8,8))
u=A.Z(A.bn(!0,f,u,f,f,AT.MI,f,f,D.B,!1),1)
e=A.ab(a2,D.fo,e).w
t=D.f.j(0.1)
return new A.bV(D.aB,f,f,A.aX(!1,D.H,!0,C.aGu,new A.ac(a0,1/0,A.ch(!0,A.x(A.a([new A.B(C.b51,v,f),u,A.r(f,A.M(A.a([new A.bU(1,D.al,A.de(D.a8,A.mI(BY.yG,C.f4J,C.ect,new B.ceZ(g,a2),A.hG(f,f,f,f,f,f,f,f,f,f,f,D.dL,f,f,f,f,f,D.fM,f,f,f,f,f,f,f,f)),D.h,D.aN),f),D.bF,new A.bU(1,D.al,A.de(D.w,A.dq(Cf.Uk,f,f,f,new B.cf_(a2),f,A.hG(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,D.fM,f,f,f,f,f,f,f,f)),D.h,D.aN),f),D.O,new A.bU(1,D.al,A.de(D.aB,U.d_(B6.p5,C.f7z,BK.IN,new B.cf0(g,a2),f),D.h,D.aN),f)],w),D.j,f,D.d,D.e,0,f,f),D.h,f,f,new A.u(f,f,new A.br(new A.as(t,1,D.D,-1),D.A,D.A,D.A),f,f,f,D.k),f,f,f,f,new A.O(16,12,16,14+e.f.d),f,f,f)],w),D.j,f,D.d,D.e,0,D.i),D.W,!0),f),D.a1,D.L,24,C.fcB,f,f,f,f,D.R),f)}}
B.Eo.prototype={}
B.ayN.prototype={}
B.adA.prototype={
K(){return new B.ane(A.a([],x.fR),A3.abO,C.ctS)}}
B.ane.prototype={
ae4(d){var w,v
for(w=this.d,v=x.C;w.length<=d;)w.push(new A.c8(null,v))
return w[d]},
b2(d){var w=this
w.be(d)
if(!w.a.w){w.x=w.w=w.r=null
w.z=!1}},
p(){var w=this.Q
if(w!=null)w.T(0)
this.a5()},
aH0(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h={}
if(j.e.length===0)return i
h.a=-1
for(w=d.b,v=x.gx,u=i,t=1/0,s=0;r=j.e,s<r.length;++s){r=j.ae4(s)
r=$.aJ.aR$.x.h(0,r)
q=v.a(r==null?i:r.gav())
if(q==null||q.fy==null)continue
r=A.dY(q.bQ(0,i),D.N)
p=q.fy
if(p==null)p=A.aF(A.aS("RenderBox was not laid out: "+A.ax(q).n(0)+"#"+A.dA(q)))
r=r.b
p=r+p.b
if(w<r)o=r-w
else o=w>p?w-p:0
if(o<t){h.a=s
u=q
t=o}}w=h.a
if(w<0||u==null)return i
n=B.a3H(r[w].a)
w=h.a
m=w===0?j.a.d.length+3:0
w=j.f[w]
v=x.k
r=A.a([],v)
if(h.a===0)D.c.v(r,A.a([A.bz(i,i,i,i,i,i,i,i,i,C.Ts,j.a.d),C.auX],v))
v=j.e[h.a]
p=j.a.r
l=A.a0(p).i("R<1>")
p=A.G(new A.R(p,new B.dtX(h),l),l.i("J.E"))
D.c.v(r,B.dWA(v.a,D.bP,p))
w=A.bz(r,i,i,i,i,i,i,i,i,w,i)
v=j.c.a_(x.in).w
r=j.c
r.toString
r=A.cw(r,D.bt)
r=r==null?i:r.gbY()
k=A.o1(i,D.cl,i,i,i,w,D.ag,v,i,r==null?D.aR:r,D.bN)
k.Va(u.gM(0).a)
return new A.aPY(D.m.U(k.fI(u.fe(d)).a-m,0,n.length),h.a)},
aLH(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=j.r,h=j.w
if(i==null||h==null)return C.ctT
w=h.b
v=i.b
if(w>=v)w=w===v&&h.a<i.a
else w=!0
if(w){u=i
t=h}else{u=h
t=i}s=new B.dtY()
r=A.a([],x.aF)
q=t.b
w=u.b
p=t.a
o=u.a
n=q
for(;;){if(!(n<=w&&n<j.e.length))break
m=B.a3H(j.e[n].a)
l=n===q?p:0
k=n===w?o:m.length
v=m.length
for(;;){if(!(l>0&&l<v&&s.$1(m[l-1])&&s.$1(m[l])))break;--l}for(;;){if(!(k>0&&k<v&&s.$1(m[k-1])&&s.$1(m[k])))break;++k}if(k>l&&D.b.q(D.b.Z(m,l,k)).length!==0)r.push(new A.ak4([k,l,n,D.b.Z(m,l,k)]));++n}return r},
bHF(){var w,v,u,t,s=A.a([],x.Z)
for(w=this.aLH(),v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u].a
s.push(new B.kg(t[2],t[1],t[0],this.a.y,t[3],"manual","",D.t))}return s},
bAc(){var w=this
w.y=w.x=w.w=w.r=null
w.z=!1},
bgK(d){var w,v=this,u=v.a.w
if(!u||v.x!=null)return
w=v.aH0(d.gbj(d))
if(w==null)return
v.l(new B.dtN(v,d,w))},
bgM(d){var w,v,u,t=this
if(d.gcn()!==t.x)return
w=t.y
v=w!=null&&d.gbj(d).am(0,w).ge7()>10
u=t.aH0(d.gbj(d))
if(u==null&&!v)return
t.l(new B.dtO(t,v,u))},
bgO(d){var w,v,u,t=this
if(d.gcn()!==t.x)return
w=t.aLH()
v=t.z
t.l(t.gaED())
if(w.length===0)return
if(v)t.a.z.$1(w)
else{t.a.toString
u=D.c.gN(w).a
t.a.x.$4(u[2],u[1],u[0],u[3])}},
bgI(d){if(d.gcn()!==this.x)return
this.l(this.gaED())},
a1c(d,e){return this.byG(d,e)},
byG(d,e){var w=0,v=A.l(x.H),u,t=this,s,r
var $async$a1c=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:s=t.ae4(e)
r=$.aJ.aR$.x.h(0,s)
if(r==null){w=1
break}t.l(new B.dtQ(t,d,e))
s=t.Q
if(s!=null)s.T(0)
t.Q=A.cB(D.M5,new B.dtR(t))
s=t.c.pY(x.w)
s=s==null?null:s.w.ax
w=3
return A.b(A.qX(r,0.18,D.iP,D.aC,s===!0?D.Z:D.dv),$async$a1c)
case 3:case 1:return A.j(u,v)}})
return A.k($async$a1c,v)},
avl(d){var w,v,u=null,t={}
t.a=this.at
w=this.a
if(w.Q>=0){v=t.a=0
for(;v<d.length;++v)if(w.Q>=d[v].a)t.a=v}return new A.ac(u,36,BO.fU(!0,u,u,new B.dtL(t,this,d),d.length,u,u,D.fY,u,D.E,new B.dtM(),!1),C.f7c)},
A(b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0=e.a,a1=a0.c,a2=a0.d,a3=a0.e,a4=a0.f,a5=a0.r,a6=a0.Q,a7=a0.as,a8=e.e=S.U8(a1,a4),a9=new B.du2(a8,A.af(d,d,D.f,d,d,d,d,d,"Barlow",d,d,a3,d,d,D.q,d,1.8,!0,d,d,d,d,d,d,d,d),a3,a6)
a0=A.a([],x.dg)
for(w=0;w<a8.length;++w)a0.push(a9.$1(w))
e.f=a0
v=e.bHF()
a0=x.p
u=A.a([],a0)
if(B.eaW(a1)){t=D.bV.j(0.2)
s=A.p(999)
if(B.eaW(a1)){r=A.T("[([]\\s*Vetad[oa]",!1,!1,!1,!1)
r=r.b.test(a1)}else r=!1
D.c.v(u,A.a([A.r(d,A.d(r?"Dispositivo vetado":"Dispositivo revogado",d,d,d,d,d,C.e5A,d,d,d),D.h,d,d,new A.u(t,d,d,s,d,d,D.k),d,d,d,d,A0.ks,d,d,d),D.z],a0))}for(w=0;w<a8.length;++w){t=e.a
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
else l=a8[w].b===A3.axI?D.o.j(0.3):D.J
p=!p||w===e.as?3:2
k=e.ae4(w)
j=a8[w]
s=s?a2:d
u.push(new A.B(new A.O(q,r,0,0),A.iF(d,new A.h6(e.bAx(b0,w,j.a,j.b,s,a9.$1(w),new A.e5(new B.du1(e,a9,w,a2,a8,a5,v),d)),k),d,D.d9,new A.u(n,d,new A.br(D.A,D.A,D.A,new A.as(l,p,D.D,-1)),new A.aB(m,m,m,m),d,d,D.k),D.hK,d,d,o,d,D.nq,d,d),t))}i=A.x(u,D.n,d,D.d,D.e,0,D.i)
h=M.edb(a1,a4)
g=h.length===0?i:A.x(A.a([e.avl(h),D.bJ,i],a0),D.n,d,D.d,D.e,0,D.i)
u=e.a.w
if(!u)return g
f=A.bA(d,d,d,A.w0(D.jf,i,C.f6t,e.gbgH(),e.gbgJ(),d,e.gbgL(),d,d,e.gbgN()),!1,d,d,d,!1,d,!1,d,d,d,d,d,d,d,d,d,d,d,"Canetinha de grifo ativa. Passe o dedo sobre o texto para grifar.",d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,D.a7,d)
if(h.length===0)return f
return A.x(A.a([e.avl(h),D.bJ,f],a0),D.n,d,D.d,D.e,0,D.i)},
bAx(d,e,f,g,h,i,j){var w={},v=this.a.w
if(v)return j
w.a=w.b=null
return A.dh(new B.dtW(w,this,f,h,i,e,j))}}
B.a8b.prototype={
A(d){var w=null,v=this.d
return new A.ac(v,v,A.eO(w,w,w,new B.aOz(this.c,this.e,w),D.b_),w)}}
B.aOz.prototype={
aL(d,e){var w,v,u,t,s,r=null,q=e.a/24
d.m7(0,q,q)
w=$.aH()
v=A.b4()
v.r=this.c.gB(0)
v.b=D.b8
v.c=2
v.d=D.bK
v.e=D.d6
u=new B.csK(d,v)
switch(this.b){case"grade":u.$4(3,3,7,7)
u.$4(14,3,7,7)
u.$4(14,14,7,7)
u.$4(3,14,7,7)
break
case"alvo":for(w=[10,6,2],t=w.length,s=0;s<t;++s)d.b0(C1.rF,w[s],v)
break
case"volume":w=new A.bW(w.r,D.an,r,r,A.a([],x.v))
w.L(new A.cQ(11,5))
w.L(new A.bj(6,9))
w.L(new A.bj(2,9))
w.L(new A.bj(2,15))
w.L(new A.bj(6,15))
w.L(new A.bj(11,19))
w.L(new A.dP())
d.bu(w,v)
d.dW(C.dFA,-1.1,2.2,!1,v)
d.dW(C.dFz,-1.1,2.2,!1,v)
break
case"nota":w=new A.bW(w.r,D.an,r,r,A.a([],x.v))
w.L(new A.cQ(16,3))
w.L(new A.bj(5,3))
w.L(new A.ec(3,3,3,5))
w.L(new A.bj(3,19))
w.L(new A.ec(3,21,5,21))
w.L(new A.bj(19,21))
w.L(new A.bj(21,19))
w.L(new A.bj(21,8))
w.L(new A.dP())
w.L(new A.cQ(15,3))
w.L(new A.bj(15,8))
w.L(new A.bj(21,8))
d.bu(w,v)
break
case"pena":w=new A.bW(w.r,D.an,r,r,A.a([],x.v))
w.L(new A.cQ(20.24,12.24))
w.aO2(C.dd2,!1,BI.RM)
w.L(new A.bj(5,10.5))
w.L(new A.bj(5,19))
w.L(new A.bj(13.5,19))
w.L(new A.dP())
w.L(new A.cQ(16,8))
w.L(new A.bj(2,22))
w.L(new A.cQ(17.5,15))
w.L(new A.bj(9,15))
d.bu(w,v)
break}},
cJ(d){return d.b!==this.b||!d.c.u(0,this.c)}}
B.Po.prototype={
gnF(){var w=this
return w.a.length!==0||w.b.length!==0||w.c.length!==0||w.d.length!==0},
gaq(){return this.a}}
B.zO.prototype={
gnF(){return D.c.aO(this.b,new B.b3g())},
gaq(){return this.a}}
B.QN.prototype={
K(){return new B.alT(A.DX(0,1))}}
B.alT.prototype={
a2(){this.a7()
this.Z6()},
p(){this.d.p()
this.a5()},
Z6(){return this.bhc()},
bhc(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$Z6=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m={}
r.a.toString
q=new B.cN9(r)
m.a=null
t=4
k=m
w=7
return A.b(q.$0(),$async$Z6)
case 7:k.a=e
t=2
w=6
break
case 4:t=3
l=s.pop()
p=A.a1(l)
o=A.ak(l)
m.a=C.lT
w=6
break
case 3:w=2
break
case 6:if(r.c==null){w=1
break}r.l(new B.cNa(m,r))
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Z6,v)},
aE4(d){var w=this.e,v=w==null?null:w.b.length
if(v==null)v=0
if(d<0||d>=v)return
w=this.c
w.toString
w=A.ab(w,D.aw,x.w).w.ax?D.Z:D.h3
this.d.zf(d,D.aC,w)},
bFh(d){var w,v,u,t,s,r,q,p=null,o=d.e
if(o.length===0)return
w=$.cE()
v=this.a
u=v.d
v=v.e
t=this.r
s=d.a
if(s.length===0)s="Aula do "+F.l2(v)
r=this.a
q=r.c
w.kk(A.a([A7.op(p,p,p,D.o,Aj.f1,p,p,!1,p,p,D.ch,"aula-artigo:"+u+":"+v+":"+(t+1),!0,p,p,F.l2(r.e),"Aula do artigo, "+q,D.ep,s,D.eF,p,o)],x.I))},
bok(){var w=null,v=new B.cNb()
return A.bn(!0,w,A.a([v.$1(28),D.a6,v.$1(180),D.a6,v.$1(120)],x.p),w,C.feo,AB.qL,w,w,D.B,!1)},
bFg(){var w,v,u,t,s=null,r=this.e,q=r==null,p=q?s:r.c
if(p==null)p=""
if(p.length===0)return
w=$.cE()
v=this.a
u=v.d
v=v.e
q=q?s:r.a.length!==0
r=q===!0?r.a:"Aula do "+F.l2(v)
q=this.a
t=q.c
w.kk(A.a([A7.op(s,s,s,D.o,Aj.f1,s,s,!1,s,s,D.ch,"aula-artigo:"+u+":"+v,!0,s,s,F.l2(q.e),"Aula do artigo, "+t,D.ep,r,D.eF,s,p)],x.I))},
bdL(d,e,f){var w,v,u,t,s,r=this,q=null,p=""+e,o=x.O,n=x.p,m=A.a([A.d("P\xe1gina "+(e+1)+" de "+f,q,q,q,q,q,D.Aq,q,q,q)],n),l=d.a,k=l.length===0
if(!k)D.c.v(m,A.a([D.M,A.d(l,q,q,q,q,q,C.e2H,q,q,q)],n))
if(e===0){w=r.e
w=w==null?q:w.c.length!==0
w=w===!0}else w=!1
if(w)D.c.v(m,A.a([D.K,new A.bV(D.a8,q,q,U.d_(Ai.jk,C.f50,C.ee0,r.gbFf(),A.bP(D.o,q,q,q,q,D.f,q,q,q,q,q,q,q,q)),q)],n))
w=d.d
if(w.length!==0){v=A.p(20)
u=r.c
u.toString
t=x.w
u=A.ab(u,D.T,t).w
s=r.c
s.toString
t=D.m.U(D.l.ac(u.a.a*A.ab(s,D.f4,t).w.b),720,1600)
D.c.v(m,A.a([D.K,A.dE(v,new Af.j_(1.6,new A.nS(w,D.aV,D.w,t,D.aY,k?"Imagem da aula do "+F.l2(r.a.e):l,q,q,q),q),D.a1,q)],n))}l=d.c
if(l.length!==0){k=A.p(16)
w=A.ah(D.a0,1)
D.c.v(m,A.a([D.K,A.r(q,E.jo(l,q,q,C.dZN,q),D.h,q,q,new A.u(D.y,q,w,k,q,q,D.k),q,q,q,q,D.ac,q,q,q)],n))}l=d.b
if(l.length!==0)D.c.v(m,A.a([D.K,E.jo(l,q,q,C.e5T,q)],n))
if(d.e.length!==0)D.c.v(m,A.a([D.aI,new A.bV(D.a8,q,q,U.d_(Ai.jk,new A.z("aula-artigo-ouvir-"+p,o),C.e7Z,new B.cNc(r,d),A.bP(D.o,q,q,q,q,D.f,q,q,q,q,q,q,q,q)),q)],n))
return A.bn(!0,q,m,q,new A.z("aula-artigo-pagina-"+p,o),AB.qL,D.fY,q,D.B,!1)},
bKQ(d){var w,v,u,t=this,s=null,r=t.r,q=r>=d-1,p=A.p(999)
p=A.dE(p,A.fl(D.y,s,s,s,6,s,s,d===0?0:(r+1)/d,C9.Vv),D.a1,s)
w=A.Z(A.fr(C.ecU,C.f9z,r===0?s:new B.cNd(t),s),1)
v=A.bP(D.o,s,s,s,s,D.f,s,s,s,s,s,s,s,s)
r=q?new B.cNe(t):new B.cNf(t)
u=x.p
return A.ch(!0,new A.B(Ak.Mt,A.x(A.a([p,D.z,A.M(A.a([w,D.U,A.Z(A.cp(A.d(q?"Concluir aula":"Pr\xf3xima",s,s,s,s,s,s,s,s,s),C.f8l,r,v),1)],u),D.j,s,D.d,D.e,0,s,s)],u),D.j,s,D.d,D.F,0,D.i),s),D.W,!1)},
A(d){var w,v,u,t=this,s=null,r=t.e,q=r==null,p=q?s:r.b.length
if(p==null)p=0
q=!q
w=q&&r.a.length!==0?r.a:"Aula do "+F.l2(t.a.e)
v=I.dZ(d)?64:s
u=I.dZ(d)?A.fc(s,new B.cNh(d)):s
v=A.eX(s,D.L,s,s,s,s,s,u,v,s,A.d(w,s,1,D.x,s,s,C.dW4,s,s,s),s)
if(t.f)u=t.bok()
else u=!q||!r.gnF()?A.aR(new A.B(D.ma,A.x(A.a([C.btx,D.K,A.d("Aula do "+F.l2(t.a.e)+" em preparo",s,s,s,s,s,C.dYm,D.I,s,s),D.X,C.ehf],x.p),D.j,s,D.d,D.F,0,D.i),s),s,C.fb4,s):A.Pn(!1,D.v,t.d,new B.cNi(t,r,p),p,C.f4i,new B.cNj(t),!0,D.E)
return A.by(v,D.L,u,!t.f&&q&&r.gnF()?t.bKQ(p):s,s,s)}}
B.I5.prototype={}
B.Rm.prototype={
K(){return new B.aUJ()},
gaq(){return this.d}}
B.aUJ.prototype={
A(d){var w=null,v=I.dZ(d)?64:w,u=I.dZ(d)?A.fc(w,new B.dsT(d)):w,t=A.d(this.a.d,w,1,D.x,w,w,w,w,w,w),s=x.p
t=A.eX(A.a([A.b5(w,w,w,w,Cb.OB,w,w,new B.dsU(this),w,w,w,"Compartilhar aula",w)],s),D.L,w,w,w,D.f,w,u,v,w,t,w)
v=this.a
u=v.c
v=v.d
return A.by(t,D.L,A.aR(new A.b2(Cc.Wh,A.bn(!0,w,A.a([new V.Y9(u,v,w),new A.B(D.ac,A.d(v,w,w,w,w,w,AP.fk,w,w,w),w)],s),w,w,w,w,w,D.B,!1),w),w,w,w),w,w,w)}}
B.ZT.prototype={
A(d){return new A.cF("Jurisprudencia",A.dWn(),new B.bMH(this),null)}}
B.ZX.prototype={
A(d){return new A.cF("Praticar o artigo",B.eRt(),new B.bNY(this),null)}}
B.B6.prototype={
gaq(){return this.b}}
B.Lt.prototype={
K(){return new B.aHk(null,null)}}
B.aHk.prototype={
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
if(!(v!=null&&v.a!=null))w.wS(0,!0)}},
p(){this.ga3Y().p()
this.b5g()},
A(d){var w=null,v=x._,u=A.dn(D.f9,this.ga3Y(),w)
return A.aR(new A.B(Bo.iH,A.x(A.a([A.oO(D.w,A.r(w,C.bws,D.h,w,w,new A.u(D.o.j(0.14),w,w,A.p(26),w,w,D.k),w,92,w,w,w,w,w,92),w,new A.b1(u,new A.aZ(0.92,1.08,v),v.i("b1<bu.T>"))),D.d_,C.elE,D.M,C.e8c,D.bJ,C.dOl],x.p),D.j,w,D.d,D.F,0,D.i),w),w,w,w)}}
B.KM.prototype={
K(){var w=A.a([],x.f7)
return new B.amF(new B.B2(w),C.ac4,new A.ci(D.aS,$.aD()),A.H(x.S,x.c4),B.e2m(268435456))},
gaq(){return this.c}}
B.amF.prototype={
grG(){var w,v=this,u=v.fr
if(u===$){w=new B.azE(v.d,D.dp,!1,null,new B.wK(0,null,P.rl,x.jp),C.PZ,A.au(x.S),new A.bC(new A.aT($.b9,x.D),x.h),A.a([],x.f7))
w.aHJ()
v.fr!==$&&A.ba()
v.fr=w
u=w}return u},
a2(){var w,v=this
v.a7()
v.grG().af(0,v.gavD())
w=v.Oa()
v.ay!==$&&A.c_()
v.ay=w
w.b3(new B.df_(v),x.H)},
Oa(){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o,n,m,l
var $async$Oa=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:o=A.bl()
n=D.b.O(A.lt(t.a.d),"http")?$.zB().LZ(A.lt(t.a.d)).lq(0,D.uf,new B.def()).bZ(new B.deg()):A.dt(null,x.jv)
w=3
return A.b(o,$async$Oa)
case 3:m=e
w=4
return A.b(n,$async$Oa)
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
return A.k($async$Oa,v)},
p(){var w,v,u=this,t=u.grG(),s=t.k2
D.c.H(s,u.gavD())
t.ax=!0
w=t.fy
if(w!=null)w.T(0)
D.c.a6(s)
t.aI7(!1)
t=u.fx
t.a1$=$.aD()
t.Y$=0
t=u.go
t.y=!0
t.ex()
if(u.dx)V.ad4(W.au6)
v=u.Q
if(v!=null&&(v.a.a&30)===0)v.cL(0,!1)
u.a5()},
bsd(){return},
bb6(){var w=this,v=w.as
if(v==null||w.ax)return
w.ax=!0
A.fK(D.lk,new B.de3(w,v),x.H)},
ZG(d){return this.bhx(d)},
bhx(d){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n
var $async$ZG=A.h(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(d.a8p(),$async$ZG)
case 6:r=f
q=A.a([],x.bR)
p=new B.dec(q)
p.$2(r,0)
if(s.c!=null&&d===s.as)s.l(new B.ded(s,q))
u=1
w=5
break
case 3:u=2
n=t.pop()
if(s.c!=null)s.l(new B.dee(s))
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$ZG,v)},
bcg(){if(this.c!=null)this.l(new B.de5())},
YQ(){var w=0,v=A.l(x.H),u=this,t
var $async$YQ=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:t=!u.dx
u.l(new B.de4(u,t))
w=2
return A.b(V.ad4(t?W.dQW:W.au6),$async$YQ)
case 2:return A.j(null,v)}})
return A.k($async$YQ,v)},
bPi(d){return this.fy.bm(0,d,new B.dew(this,d))},
CM(d){return this.bKn(d)},
bKn(d){var w=0,v=A.l(x.H),u,t=this,s
var $async$CM=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:if(t.z){w=1
break}t.l(new B.deE(t))
s=t.Q
if(s!=null&&(s.a.a&30)===0)s.cL(0,d)
w=d?3:5
break
case 3:w=6
return A.b(t.d.uD(t.x),$async$CM)
case 6:w=4
break
case 5:w=8
return A.b(A.bl(),$async$CM)
case 8:w=7
return A.b(f.aQ("Int","pdf_pagina_"+t.a.d,t.f),$async$CM)
case 7:t.x=t.f
case 4:case 1:return A.j(u,v)}})
return A.k($async$CM,v)},
gaGg(){var w,v=this
if(v.y)return 1
w=v.r
if(w>0&&v.x>w)return 1
w=v.x
return w<1?1:w},
bzM(d){var w,v,u,t,s,r,q,p=this,o=null
if(!p.at)return C.fh7
w=d?D.E:D.B
v=A.a([p.grG().gc74()],x.i5)
u=d?Aa.dgy:Aa.dgz
t=new B.btJ(D.L,new B.aCE(w,12,12),u,4096,C.aUc,B3.Zm,0.000008,new B.deq(p),new B.der(p),new B.des(p),new B.det(),1,80,268435456,p.go,0.35,0.35,new B.deu(),new B.dev(p),v,C.dor,C.dow)
s=p.ch
if(s==null)s=A.lt(p.a.d)
if(D.b.O(s,"file://")){w=A.d5(s,0,o).Fd()
v=p.CW
u=p.gaGg()
r=A.fH(D.kI,x.X)
return new B.Y1(new B.azv(w,o,!0,!0,!0,new B.E0(w,r)),p.d,t,u,new A.z("pdf-local-"+v+"-"+s,x.O))}w=A.d5(s,0,o)
v=p.CW
u=p.gaGg()
r=v===0
q=B.eIh(w,o,!1)
return new B.Y1(new B.azw(w,o,!0,r,o,!1,o,r,!0,q),p.d,t,u,new A.z("pdf-"+v+"-"+s,x.O))},
Sc(){var w=0,v=A.l(x.H),u=this,t,s,r,q
var $async$Sc=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=u.f
r=$.aD()
q=new A.ci(new A.el(""+s,D.dC,D.cs),r)
s=u.c
s.toString
w=2
return A.b(A.lV(null,null,!0,null,new B.dek(u,q),s,null,!0,x.S),$async$Sc)
case 2:t=e
q.a1$=r
q.Y$=0
s=!1
if(t!=null)if(t>=1){s=u.r
s=s===0||t<=s}w=s?3:4
break
case 3:w=5
return A.b(u.d.uD(t),$async$Sc)
case 5:case 4:return A.j(null,v)}})
return A.k($async$Sc,v)},
gbgU(){var w,v,u,t,s
for(w=this.dy,v=w.length,u=this.f,t=-1,s=0;s<v;++s)if(w[s].b<=u)t=s
return t},
bFy(){var w,v=this,u=null,t=v.gbgU(),s=v.cy
if(s==null)s=0
w=x.S
w=Q.dRv(!1,new B.deB(v),C.c42,A.dT([s],w),!0,u,w)
s=v.cy
if((s==null?0:s)===0){s=v.dy.length
s=s===0?C.dfn:A.jl(!0,u,u,new B.deC(v,t),s,u,u,u,u,u,u,D.B)}else s=A.jl(!0,u,u,new B.deD(v),v.r,u,u,u,C.b4q,u,u,D.B)
return A.r(u,A.x(A.a([new A.B(B7.a_B,w,u),A.Z(s,1)],x.p),D.j,u,D.d,D.e,0,D.i),D.h,D.n3,u,u,u,u,C.f9R,u,u,u,u,300)},
beg(){var w,v,u=this,t=null,s=u.grG(),r=s.r.gD(0),q=s.ay
if(q==null)q=-1
w=A.Z(A.cT(t,D.t,!0,t,!0,D.v,t,A.cW(),u.fx,t,t,t,t,t,2,C.byY,D.G,!0,t,t,!0,t,!1,t,D.aH,t,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,new B.de7(u),t,new B.de8(u),t,!1,t,t,!1,t,!0,t,D.ak,t,t,t,t,t,t,t,t,t,t,t,t,!0,D.ag,t,D.aQ,t,t,t,t),1)
if(s.cy)s="Buscando\u2026"
else s=r===0?"0 resultados":""+(q+1)+" de "+r
s=A.d(s,t,t,t,t,t,t,t,t,t)
q=r===0
v=A.b5(t,t,t,t,Ab.a2S,t,t,q?t:new B.de9(u),t,t,t,"Resultado anterior",t)
return A.r(t,A.M(A.a([w,D.O,s,v,A.b5(t,t,t,t,C.bpC,t,t,q?t:new B.dea(u),t,t,t,"Pr\xf3ximo resultado",t),A.b5(t,t,t,t,D.hP,t,t,new B.deb(u),t,t,t,"Fechar busca",t)],x.p),D.j,t,D.d,D.e,0,t,t),D.h,D.n3,t,t,t,t,C.faQ,t,C.b4u,t,t,t)},
A(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k="Diminuir zoom",j="Aumentar zoom",i="P\xe1gina anterior",h="Pr\xf3xima p\xe1gina",g=A.ab(d,D.T,x.w).w.a.a>=1024,f=g&&m.e,e=g&&m.cx&&!m.dx
if(m.dx)w=l
else{w=I.dZ(d)?64:l
v=I.dZ(d)?A.fc(l,new B.deJ(d)):l
u=x.p
t=A.a([],u)
s=m.a
r=s.e
if(r!=null){s=s.f
D.c.v(t,A.a([new A.ac(28,40,new Ar.vw(r,s==null?Ar.zx("detalhe",r):s,4,l),l),D.ae],u))}t.push(A.Z(A.d(m.a.c,l,1,D.x,l,l,l,l,l,l),1))
t=A.M(t,D.j,l,D.d,D.e,0,l,l)
u=A.a([],u)
if(g){s=m.cx?"Fechar cap\xedtulos e miniaturas":"Cap\xedtulos e miniaturas"
u.push(A.b5(l,l,l,l,C.bvG,l,C.faZ,new B.deK(m),l,l,l,s,l))}u.push(A.b5(l,l,l,l,D.kC,l,C.f7Q,new B.deL(m),l,l,l,"Buscar no livro",l))
u.push(A.b5(l,l,l,l,C.a39,l,l,new B.deR(m),l,l,l,k,l))
u.push(A.b5(l,l,l,l,C.a3v,l,l,new B.deS(m),l,l,l,j,l))
if(g){s=x.y
u.push(Q.dRv(!1,new B.deT(m),C.cb3,A.dT([m.e],s),!0,l,s))}u.push(A.b5(l,l,l,l,C.bwY,l,C.fbA,m.gavn(),l,l,l,"Tela cheia",l))
u.push(D.U)
w=A.eX(u,l,l,l,l,l,l,v,w,l,t,l)}v=x.p
u=A.a([],v)
if(m.db&&!m.dx)u.push(m.beg())
t=A.a([],v)
if(e)t.push(m.bFy())
s=g&&!m.dx?860:1/0
t.push(A.Z(A.aR(new A.b2(new A.ay(0,s,0,1/0),m.bzM(f),l),l,l,l),1))
u.push(A.Z(A.M(t,D.j,l,D.d,D.e,0,l,l),1))
u=A.a([A.x(u,D.j,l,D.d,D.e,0,D.i)],v)
if(m.dx)u.push(A.bf(l,Ah.vO(l,C.bpM,C.fd1,m.gavn(),l,"Sair da tela cheia"),l,l,l,12,12,l))
if(f){t=e?316:16
s=m.f
t=A.bf(0,A.aR(Ah.vO(l,C.a3x,l,s<=1?l:new B.deU(m),l,i),l,l,l),l,l,t,l,0,l)
r=m.r
D.c.v(u,A.a([t,A.bf(0,A.aR(Ah.vO(l,D.kD,l,r>0&&s>=r?l:new B.deV(m),l,h),l,l,l),l,l,l,16,0,l)],v))}if(m.y&&B.ebH(m.x,m.r)){t=A.ah(D.f.j(0.15),1)
s=A.p(24)
u.push(A.bf(104,A.aR(new A.b2(D.q2,A.r(l,A.x(A.a([A.d("Continuar da p\xe1gina "+m.x+"?",l,l,l,l,l,An.e2,l,l,l),D.aa,C.enb,D.z,A.M(A.a([A.Z(A.fr(C.eeN,l,new B.deW(m),l),1),D.ae,A.Z(A.cp(Bd.AL,l,new B.deX(m),l),1)],v),D.j,l,D.d,D.e,0,l,l)],v),D.n,l,D.d,D.F,0,D.i),D.h,l,l,new A.u(D.n3,l,t,s,C.aah,l,D.k),l,l,l,l,Ad.a_P,l,l,l),l),l,l,l),l,l,12,12,l,l))}t=A.ah(D.f.j(0.15),1)
s=A.p(28)
r=m.r
r=r>0?m.f/r:l
r=A.Z(A.fl(D.f.j(0.12),A.p(999),D.o,l,4,l,l,r,l),1)
q=m.r
p=m.f
o=""+p
r=A.M(A.a([r,D.ae,A.d(q>0?"P\xe1gina "+o+" de "+q+", "+D.l.ac(p*100/q)+"%":"P\xe1gina "+o,l,l,l,l,l,Be.nW,l,l,l)],v),D.j,l,D.d,D.e,0,l,l)
q=m.f
p=A.b5(l,l,l,l,C.a3x,l,l,q<=1?l:new B.deY(m),l,l,l,i,l)
q=m.w===q
o=q?"Remover marcador":"Marcar esta p\xe1gina"
n=q?Bf.kx:D.cW
p=A.a([p,A.b5(l,l,l,l,A.al(n,q?D.o:l,l,l,l,l),l,l,new B.deM(m),l,l,l,o,l)],v)
q=m.w
if(q>0&&q!==m.f)p.push(A.b5(l,l,l,l,C.bql,l,l,new B.deN(m),l,l,l,"Ir para o marcador, p\xe1gina "+q,l))
p.push(A.b5(l,l,l,l,C.br8,l,l,m.gbPh(),l,l,l,"Ir para p\xe1gina",l))
p.push(A.b5(l,l,l,l,C.a39,l,l,new B.deO(m),l,l,l,k,l))
p.push(A.b5(l,l,l,l,C.a3v,l,l,new B.deP(m),l,l,l,j,l))
q=m.r
p.push(A.b5(l,l,l,l,D.kD,l,l,q>0&&m.f>=q?l:new B.deQ(m),l,l,l,h,l))
u.push(A.bf(12,A.aR(new A.b2(D.q2,A.r(l,A.x(A.a([new A.B(C.b6k,r,l),A.M(p,D.j,l,D.ze,D.e,0,l,l)],v),D.j,l,D.d,D.F,0,D.i),D.h,l,l,new A.u(D.n3,l,t,s,C.aah,l,D.k),l,l,l,l,Aa.a0A,l,l,l),l),l,l,l),l,l,12,12,l,l))
return A.by(w,l,new A.aN(D.V,l,D.a_,D.v,u,l),l,l,l)}}
B.K0.prototype={
K(){var w=null,v=x.N,u=$.b_M(),t=$.aD(),s=x.C
return new B.alN(A.au(v),A.au(v),C.lx,C.lx,new Aw.W0(u),new A.ci(D.aS,t),A.kf(!0,w,!0,!0,w,w,!1),new A.c8(w,s),C.PQ,new A.eg(!1,t),A.i9(0,!0,w,w),new A.c8(w,s),C.ctR)}}
B.alN.prototype={
gcB(){var w=this.d
return w===$?this.d=this.a.d:w},
gP8(){var w,v,u,t=this.a
if(t.c.d!=="cf88")return!1
w=t.e
t=J.cV(w)
v=t.kJ(w,new B.cHp(this))
u=t.kJ(w,new B.cHq())
return v>=0&&u>=0&&v>u},
gHM(){var w=this.a.c,v=this.gP8()?"adct:":""
return"narracao-artigo:"+w.r+":"+v+this.gcB().a},
gQ_(){return"pilula-artigo:"+this.a.c.r+":"+this.gcB().a},
aKk(){var w,v=this,u=$.cE(),t=u.gf0(),s=!1
if(!v.gml())if(t!=null){w=t.a
w=w===v.gHM()||w===v.gQ_()
s=w}if(s===v.p2)return
v.p2=s
if(s)v.p3=u.aU1()
else{u.ap1(v.p3)
v.p3=null}},
avI(){var w,v,u,t,s,r,q,p,o=this
if(o.c==null)return
o.aKk()
w=$.cE()
v=w.gf0()
if(v==null||v.a!==o.gHM()){if(o.p1!==-1)o.l(new B.cH6(o))
return}u=w.at
t=u==null?null:D.m.ah(u.a,1000)
if(t==null)t=0
s=t>0?D.m.ah(w.as.a,1000)/t:0
u=o.gcB()
r=D.m.ah(w.as.a,1000)
q=o.R8
p=B.eOg(u.c,s,o.dx,r/1000,q)
if(p===o.p1)return
o.l(new B.cH7(o,p))
if(w.r&&o.w==="Artigo")$.aJ.p1$.push(new B.cH8(o))},
ZA(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$ZA=A.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)A:switch(w){case 0:d=r.R8.length
if(d!==0){w=1
break}t=4
d=r.a.c
j=d.r
i=A.T("_.*$",!0,!1,!1,!1)
h=A.dT([j.toLowerCase(),d.d.toLowerCase(),d.e.toLowerCase(),A.a6(j.toLowerCase(),i,"")],x.N)
h.H(0,"")
q=h
d=$.b_().b
d===$&&A.f()
d=d.a0("narracoes_artigos").aD(0,"word_timings, artigo_numero, tabela_nome")
j=q
j=A.G(j,A.N(j).c)
w=7
return A.b(d.j3("tabela_nome",j).bB(60),$async$ZA)
case 7:p=a2
o=new B.cHd()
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
J.be(l,new A.aQ1(f,i))}}r.R8=l
r.avI()}w=1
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
return A.k($async$ZA,v)},
p(){var w,v=this,u=$.cE()
u.W(0,v.gavH())
if(v.p2){v.p2=!1
u.ap1(v.p3)
v.p3=null}v.db.hP()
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
Gi(d){return this.bb8(d)},
bb8(d){var w=0,v=A.l(x.H),u=this,t
var $async$Gi=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:t=D.l.U(u.f+d,9,23)
u.l(new B.cGU(u,t))
w=3
return A.b(A.bl(),$async$Gi)
case 3:w=2
return A.b(f.aQ("Double","fonte_leitura",t),$async$Gi)
case 2:return A.j(null,v)}})
return A.k($async$Gi,v)},
gbms(){var w,v,u,t,s="busca-atual",r=A.a([],x.Z)
for(w=0;v=this.k1,w<v.length;++w){v=v[w]
u=w===this.k2
t=u?s:"busca"
u=u?s:"busca"
r.push(new B.kg(v.a,v.b,v.c,t,"",u,"",D.t))}return r},
b8B(){this.l(new B.cGa(this))
$.aJ.p1$.push(new B.cGb(this))},
bpl(){var w=this,v=w.k3
if(v!=null)v.T(0)
w.go.io()
w.l(new B.cHr(w))},
bg3(d){var w,v=this,u=B.eP9(v.gcB().c,d,v.dx)
v.l(new B.cHc(v,u))
w=v.k3
if(w!=null)w.T(0)
if(u.length!==0)v.k3=A.cB(D.i8,v.gbL0())},
ahJ(d){var w=this
if(w.k1.length===0)return
w.l(new B.cHv(w,d))
w.aIF()},
aIF(){$.aJ.p1$.push(new B.cHy(this))},
gae3(){return"anotacao_"+this.a.c.r+"_"+this.gcB().a},
gml(){var w=this.a.c
return C3.dH1(w.d,w.e,w.r)},
gaBD(){return this.a.c.e.toUpperCase()==="CP"&&C.akT.V(0,M.b_9(this.gcB().a))},
gag9(){var w,v,u,t=this
if(!t.gml()&&t.dy){w=t.a.c
v=t.gcB()
u=t.gcB()
u=B.eQC(t.dx,v.a,w.e,u.c)
w=u}else w=C.abW
return w},
Gl(){var w=0,v=A.l(x.H),u=this,t,s,r
var $async$Gl=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:r=!u.dy
u.l(new B.cGV(u,r))
w=r&&u.ay?2:3
break
case 2:w=4
return A.b(u.db.hP(),$async$Gl)
case 4:if(u.c!=null)u.l(new B.cGW(u))
case 3:w=6
return A.b(A.bl(),$async$Gl)
case 6:w=5
return A.b(e.aQ("Bool","grifo_pronto_ativo",r),$async$Gl)
case 5:t=u.c
if(t!=null){s=r?"Grifo pronto ativado. A quantidade fica no Grifar, embaixo.":"Grifo pronto desativado. Seus grifos continuam salvos."
t.a_(x.q).f.aJ(A.cI(null,null,null,null,null,D.v,null,A.d(s,null,null,null,null,null,null,null,null,null),null,D.a9,null,null,null,null,null,null,null,null,null,null))}return A.j(null,v)}})
return A.k($async$Gl,v)},
ga2r(){var w,v,u,t,s=this
if(s.a.c.e!=="CP")return null
for(w=0;w<7;++w){v=C.aei[w]
u=A.f0(v.a)
t=s.d
if(u===A.f0((t===$?s.d=s.a.d:t).a))return v}return null},
a2(){var w=this
w.a7()
$.cE().af(0,w.gavH())
w.aKk()
w.ok.af(0,new B.cHX(w))
w.o4()},
Zx(){var w=0,v=A.l(x.H),u,t=this,s,r
var $async$Zx=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:if(t.gml()){t.x=null
t.y=!1
w=1
break}s=t.a.c
w=3
return A.b(B.dUW(t.gcB().a,t.gP8(),s.d),$async$Zx)
case 3:r=e
if(t.c==null){w=1
break}t.l(new B.cHb(t,r))
case 1:return A.j(u,v)}})
return A.k($async$Zx,v)},
o4(){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i
var $async$o4=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:if(!t.gml())B.aqm(t.a.c.d).b3(new B.cHg(t),x.H)
t.Zx()
w=3
return A.b(AF.Wk(),$async$o4)
case 3:s=e
w=4
return A.b(A.bl(),$async$o4)
case 4:r=e
if(t.c==null){w=1
break}t.l(new B.cHh(t,s,r))
w=5
return A.b(B.dDT(t.a.c,t.gcB()),$async$o4)
case 5:q=e
w=6
return A.b(B.dDU(t.a.c,t.gcB()),$async$o4)
case 6:p=e
if(t.c!=null)o=q!=null||p!=null
else o=!1
if(o)t.l(new B.cHi(t,q,p))
w=7
return A.b(B.dJl(t.a.c,t.gcB()),$async$o4)
case 7:n=e
w=t.c!=null&&n!=null?8:9
break
case 8:o=J.P(n)
w=o.gad(n)&&J.cf(t.Q)?10:12
break
case 10:w=13
return A.b(B.a3E(t.a.c,t.gcB(),t.Q),$async$o4)
case 13:w=11
break
case 12:t.l(new B.cHj(t,n))
m=t.a.c
l=t.gcB()
k=A.a([],x.c)
for(j=o.gS(n);j.t();)k.push(j.gC(j).aps())
w=14
return A.b(r.aQ("String","grifos_trechos_"+m.r+"_"+l.a,D.S.bi(k,null)),$async$o4)
case 14:w=15
return A.b(r.aQ("Bool","grifo_"+t.a.c.r+"_"+t.gcB().a,o.gbz(n)),$async$o4)
case 15:case 11:case 9:w=16
return A.b(B.dJ7(t.a.c,t.gcB()),$async$o4)
case 16:i=e
w=t.c!=null&&i!=null&&i.length!==0?17:18
break
case 17:t.l(new B.cHk(t,i))
w=19
return A.b(r.aQ("String",t.gae3(),i),$async$o4)
case 19:case 18:case 1:return A.j(u,v)}})
return A.k($async$o4,v)},
ON(d,e){return this.bkP(d,e)},
bkP(d,e){var w=0,v=A.l(x.H),u=this,t
var $async$ON=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:w=2
return A.b(A.nL(new A.mw(d)),$async$ON)
case 2:t=u.c
if(t!=null)t.a_(x.q).f.aJ(A.cI(null,null,null,null,null,D.v,null,A.d(e,null,null,null,null,null,null,null,null,null),null,D.a9,null,null,null,null,null,null,null,null,null,null))
return A.j(null,v)}})
return A.k($async$ON,v)},
BS(){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o,n
var $async$BS=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:p=t.r
o=$.aD()
n=new A.ci(new A.el(p,D.dC,D.cs),o)
p=t.c
p.toString
w=3
return A.b(A.dk(null,null,new B.cHn(t,n),null,p,!0,!0,!0,null,null,null,!1,!1,x.y),$async$BS)
case 3:s=e
r=D.b.q(n.a.a)
n.a1$=o
n.Y$=0
if(s!==!0){w=1
break}w=5
return A.b(A.bl(),$async$BS)
case 5:w=4
return A.b(e.aQ("String",t.gae3(),r),$async$BS)
case 4:w=6
return A.b(B.b_m(t.a.c,t.gcB(),r),$async$BS)
case 6:q=e
if(t.c==null){w=1
break}t.l(new B.cHo(t,r))
if(r.length===0)p="Anota\xe7\xe3o apagada."
else p=q?"Anota\xe7\xe3o salva na sua conta.":"Anota\xe7\xe3o salva neste aparelho."
t.c.a_(x.q).f.aJ(A.cI(null,null,null,null,null,D.v,null,A.d(p,null,null,null,null,null,null,null,null,null),null,D.a9,null,null,null,null,null,null,null,null,null,null))
case 1:return A.j(u,v)}})
return A.k($async$BS,v)},
n9(d,e,f,g,h){var w=null,v=A.p(16),u=A.p(16),t=A.p(16),s=A.ah(D.f.j(0.07),1),r=x.p
return A.aX(!1,D.H,!0,v,A.aA(!1,u,!0,A.r(w,A.M(A.a([A.al(d,g,w,w,w,24),D.eN,A.Z(A.x(A.a([A.d(e,w,1,D.x,w,w,AW.An,w,w,w),D.aD,A.d(f,w,1,D.x,w,w,A.af(w,w,D.f.j(0.6),w,w,w,w,w,w,w,w,12.5,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],r),D.n,w,D.am,D.e,0,D.i),1),A.al(C7.Om,D.f.j(0.35),w,w,w,20)],r),D.j,w,D.d,D.e,0,w,w),D.h,w,w,new A.u(w,w,s,t,w,w,D.k),w,72,w,w,D.cg,w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,h,w,w,w,w,w,w,w),D.h,D.y,0,w,w,w,w,w,D.R)},
b9f(){var w,v,u=this,t=null
if(u.gml())return
w=u.ga2r()
v=u.c
v.toString
A.dk(D.J,t,new B.cGt(u,w),t,v,!0,!0,!0,t,t,t,!0,!1,x.H)},
b9N(){var w,v,u,t=this,s=null
if(t.gml())return
w=t.gcB()
v=A.T("Art\\.?",!1,!1,!1,!1)
w=A.a6(w.a,v,"")
u=A.b7(D.b.q(A.a6(w,"\xba","")),s)
w=t.a.c
if((w.e==="CP"||w.d==="cp"||w.r==="CP_CODIGO_PENAL")&&u!=null&&u>=1&&u<=5){w=t.c
w.toString
v=A.bk(new B.cGS(u),s,x.z)
A.ad(w,!1).ai(v)
return}w=t.c
w.toString
A.dk(D.J,s,new B.cGT(t),s,w,!0,!0,!0,s,s,s,!0,!1,x.H)},
bFc(){var w,v,u,t,s,r,q,p,o,n=this,m=null
if(n.gml())return
w=$.cE()
v=w.gf0()
if(v!=null){u=v.a
u=u===n.gHM()||u===n.gQ_()}else u=!1
if(u){w.k7()
return}n.gcB()
u=n.a.c
t=n.gcB()
s=B.eQD(n.gP8(),u.d,"",t.a,u.r)
if(s!=null){if(n.w!=="Artigo")n.l(new B.cHw(n))
n.ZA()
u=n.gHM()
t=n.gcB()
r=n.a.c
w.kk(A.a([A7.op(m,m,m,D.o,Aj.f1,m,m,!1,m,m,D.eA,u,!0,m,m,F.l2(n.gcB().a),"Narra\xe7\xe3o do artigo \xb7 "+r.e,D.ep,t.a+" \xb7 "+r.a,D.eF,m,s)],x.I))
return}q=n.ga2r()
if(q==null)n.c.a_(x.q).f.aJ(A.cI(m,m,m,m,m,D.v,m,A.d("Narra\xe7\xe3o deste artigo ainda n\xe3o est\xe1 no acervo.",m,m,m,m,m,m,m,m,m),m,D.a9,m,m,m,m,m,m,m,m,m,m))
else{u=n.gQ_()
t=q.a
r=q.b
p=n.a.c
o=q.c
w.kk(A.a([A7.op(m,m,m,D.o,A.a([new C8.ar(q.d,q.e)],x.eV),m,m,!1,m,m,BJ.eB,u,!0,m,m,m,"P\xedlula do artigo \xb7 "+p.a,D.ep,t+" \xb7 "+r,D.eF,m,o)],x.I))}},
td(d,e,f){return this.bLI(d,e,f)},
RW(d,e){return this.td(d,e,!0)},
bLI(d,e,f){var w=0,v=A.l(x.y),u,t=this,s,r,q,p,o,n,m
var $async$td=A.h(function(g,h){if(g===1)return A.i(h,v)
for(;;)switch(w){case 0:w=3
return A.b(A.bl(),$async$td)
case 3:p=h
o=t.a.c
n=t.gcB()
m=A.a([],x.c)
for(s=d.length,r=0;r<d.length;d.length===s||(0,A.I)(d),++r)m.push(d[r].aps())
w=4
return A.b(p.aQ("String","grifos_trechos_"+o.r+"_"+n.a,D.S.bi(m,null)),$async$td)
case 4:w=5
return A.b(p.aQ("Bool","grifo_"+t.a.c.r+"_"+t.gcB().a,d.length!==0),$async$td)
case 5:if(t.c==null){u=!1
w=1
break}t.l(new B.cHz(t,d))
w=6
return A.b(B.a3E(t.a.c,t.gcB(),d),$async$td)
case 6:q=h
o=t.c
if(o==null){u=q
w=1
break}if(f){n=q?e+" na sua conta.":e+" neste aparelho."
o.a_(x.q).f.aJ(A.cI(null,null,null,null,null,D.v,null,A.d(n,null,null,null,null,null,null,null,null,null),null,D.a9,null,null,null,null,null,null,null,null,null,null))}u=q
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$td,v)},
bBP(d,e){return d.a===e.a&&d.b===e.b&&d.c===e.c},
ait(d){var w,v,u,t,s,r
for(w=J.aj(this.Q),v=d.a,u=d.c,t=d.b;w.t();){s=w.gC(w)
r=!1
if(s.a===v)if(s.b<u)if(t<s.c)r=s.r.length!==0||s.w.length!==0
if(r)return d.bXe(s.r,s.w)}return d},
uO(d){return this.b9h(d)},
b9h(d){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o,n,m
var $async$uO=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:m=t.c
m.toString
w=3
return A.b(B.eIx(m,d),$async$uO)
case 3:s=f
if(t.c==null||s==null){w=1
break}w=s.a===C.Vl?4:5
break
case 4:m=J.bO(t.Q,new B.cGu(t,s))
m=A.G(m,m.$ti.i("J.E"))
w=6
return A.b(t.RW(m,"Grifo removido"),$async$uO)
case 6:w=1
break
case 5:t.l(new B.cGv(t,s))
m=A.a([],x.Z)
for(r=J.aj(t.Q),q=s.b,p=q.b,o=q.c;r.t();){n=r.gC(r)
m.push(n.a===q.a&&n.b===p&&n.c===o?q:n)}w=7
return A.b(t.RW(m,q.r.length===0&&q.w.length===0?"Grifo salvo":"Anota\xe7\xe3o do grifo salva"),$async$uO)
case 7:case 1:return A.j(u,v)}})
return A.k($async$uO,v)},
ahD(d){var w,v,u=A.a([],x.Z)
for(w=J.aj(this.Q);w.t();){v=w.gC(w)
if(!D.c.aO(d,new B.cHt(v)))u.push(v)}D.c.v(u,d)
D.c.b9(u,new B.cHu())
return u},
Gp(d,e){return this.bcM(d,e)},
bcL(d){return this.Gp(d,!0)},
bcM(d,e){var w=0,v=A.l(x.H),u,t=this,s,r,q
var $async$Gp=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:q=t.as
if(q==null||D.b.q(q.a[3]).length===0){w=1
break}s=q.a
r=t.ait(new B.kg(s[2],s[1],s[0],d,s[3],"manual","",D.t))
w=3
return A.b(t.td(t.ahD(A.a([r],x.Z)),"Trecho grifado",!1),$async$Gp)
case 3:w=t.c!=null&&e?4:5
break
case 4:w=6
return A.b(t.uO(r),$async$Gp)
case 6:case 5:case 1:return A.j(u,v)}})
return A.k($async$Gp,v)},
YV(d){return this.bcO(d)},
bcO(d){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o
var $async$YV=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:o=A.a([],x.Z)
for(s=d.length,r=0;r<d.length;d.length===s||(0,A.I)(d),++r){q=d[r].a
p=q[3]
if(D.b.q(p).length!==0)o.push(t.ait(new B.kg(q[2],q[1],q[0],t.CW,p,"manual","",D.t)))}if(o.length===0){w=1
break}w=3
return A.b(t.td(t.ahD(o),"Trecho grifado",!1),$async$YV)
case 3:case 1:return A.j(u,v)}})
return A.k($async$YV,v)},
Gq(d,e){return this.bcP(d,e)},
bcP(d,e){var w=0,v=A.l(x.H),u=this,t,s,r,q,p,o
var $async$Gq=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:o=A.a([],x.Z)
for(t=d.length,s=0;s<d.length;d.length===t||(0,A.I)(d),++s){r=d[s]
o.push(u.ait(new B.kg(r.a,r.b,r.c,e,r.e,"voz","",D.t)))}t=u.ahD(o)
q=o.length===1
p=q?"Trecho grifado por voz":"Trechos grifados por voz"
w=2
return A.b(u.td(t,p,!q),$async$Gq)
case 2:w=u.c!=null&&o.length===1?3:4
break
case 3:w=5
return A.b(u.uO(D.c.gd3(o)),$async$Gq)
case 5:case 4:return A.j(null,v)}})
return A.k($async$Gq,v)},
bcy(d,e,f,g){var w,v,u=this,t=J.bO(u.Q,new B.cH9(d,e,f))
if(!t.gad(0)){u.uO(t.gN(0))
return}if(u.dy&&!u.at){w=u.gag9()
v=new A.R(w,new B.cHa(d,e,f),A.a0(w).i("R<1>"))
if(!v.gad(0)){w=u.c
w.toString
B.eaK(w,v.gN(0))
return}}if(!u.at)return
u.as=new A.ak4([f,e,d,g])
u.Gp(u.CW,!1)},
Gn(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$Gn=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=r.ay?3:4
break
case 3:w=5
return A.b(r.db.hP(),$async$Gn)
case 5:if(r.c!=null)r.l(new B.cH_(r))
w=1
break
case 4:r.l(new B.cH0(r))
t=7
w=10
return A.b(r.db.vM(new B.cH1(r),new B.cH2(r),new B.cH3(r)),$async$Gn)
case 10:t=2
w=9
break
case 7:t=6
n=s.pop()
o=A.a1(n)
if(o instanceof Aw.RK){q=o
if(r.c==null){w=1
break}r.l(new B.cH4(r))
q.toString
r.c.a_(x.q).f.aJ(A.cI(null,null,null,null,null,D.v,null,A.d("Permiss\xe3o de microfone negada ou indispon\xedvel. Confira a permissao do microfone.",null,null,null,null,null,null,null,null,null),null,D.a9,null,null,null,null,null,null,null,null,null,null))}else{if(r.c==null){w=1
break}r.l(new B.cH5(r))
r.c.a_(x.q).f.aJ(A.cI(null,null,null,null,null,D.v,null,A.d("Reconhecimento de voz indisponivel neste aparelho ou navegador.",null,null,null,null,null,null,null,null,null),null,D.a9,null,null,null,null,null,null,null,null,null,null))}w=9
break
case 6:w=2
break
case 9:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Gn,v)},
bHM(d){var w,v=this,u=null,t=B.eOn(v.gcB().c,d,v.dx),s=t.a
if(s.length===0){v.c.a_(x.q).f.aJ(A.cI(u,u,u,u,u,D.v,u,A.d("Nao consegui identificar o trecho. Fale o trecho como esta no artigo.",u,u,u,u,u,u,u,u,u),u,D.a9,u,u,u,u,u,u,u,u,u,u))
return}w=t.b
if(w==null)w=v.ch?v.CW:u
if(w==null){v.l(new B.cHx(v,t))
v.c.a_(x.q).f.aJ(A.cI(u,u,u,u,u,D.v,u,A.d("Entendi o trecho. Escolha a cor na barra do grifo.",u,u,u,u,u,u,u,u,u),u,D.a9,u,u,u,u,u,u,u,u,u,u))
return}v.Gq(s,w)},
aB0(){var w=this
if(w.ay)w.db.hP()
w.l(new B.cHs(w))},
b9j(){var w=null,v=this.gag9(),u=this.c
u.toString
A.dk(D.y,w,new B.cGK(this,v,u),w,u,!0,!0,!0,AR.dA,w,w,!1,!1,x.H)},
A(a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null,a4=a2.e.k(0,a2.a.c.a+"-"+a2.gcB().a),a5=a2.gag9(),a6=x.w,a7=A.ab(a9,D.T,a6).w,a8=a2.gml()?"Artigo":a2.w
if(!a2.gml())w=(a2.x!=null||M.dVp(a2.a.c.e,a2.gcB().a))&&C.dLR.k(0,a8)
else w=!1
v=A.cZ(0,new A.e0(!0,A.aR(A.dQ("assets/images/brasao-republica.webp",D.w,a3,480,a3,a3,a3,!1,D.aY,D.cQ,!1,240,C.f7S,C.aB5,a3,240),a3,a3,a3),a3),a3,0,0,0)
u=A.r(a3,a3,D.h,a3,a3,new A.u(D.f.j(0.28),a3,a3,A.p(999),a3,a3,D.k),a3,4,a3,a3,a3,a3,a3,40)
t=a2.at&&!a2.ax?D.d5:D.fY
s=a4?D.df:D.c7
s=A.b5(a3,a3,a3,a3,A.al(s,a4?D.dn:D.a5,a3,a3,a3,26),a3,a3,new B.cHI(a2),a3,a3,a3,"Favoritar",a3)
r=a2.dx
q=r?D.r5:D.v2
q=A.al(q,r?D.o:D.a5,a3,a3,a3,26)
r=r?"Ocultar reda\xe7\xf5es":"Mostrar reda\xe7\xf5es"
p=x.p
r=A.M(A.a([s,A.b5(a3,a3,a3,a3,q,a3,a3,new B.cHJ(a2),a3,a3,a3,r,a3),D.bF,C.dO6],p),D.j,a3,D.d,D.e,0,a3,a3)
q=A.a([A.Z(A.d(F.l2(a2.gcB().a),a3,a3,a3,a3,a3,C.dWk,a3,a3,a3),1)],p)
if(!a2.gml()&&B.eep(a2.a.c.e,a2.gcB().a))q.push(new B.axf(a2.dy,a2.gbbJ(),a3))
else if(a2.a.c.w.length!==0){s=A.p(999)
o=A.p(999)
q.push(A.aA(!1,s,!0,A.r(a3,C.dIr,D.h,a3,a3,new A.u(D.y,a3,A.ah(D.f.j(0.12),1),o,a3,a3,D.k),a3,a3,a3,a3,C.b3z,a3,a3,a3),a3,!0,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,new B.cHK(a2),a3,a3,a3,a3,a3,a3,a3))}s=A.a([new A.B(C.a0C,r,a3),new A.B(C.b5h,A.M(q,D.j,a3,D.d,D.e,0,a3,a3),a3)],p)
if(!a2.gml()){r=A.a([],p)
q=A.a(["Artigo","Ideia","Entenda","Exemplo"],x.s)
if(a2.gaBD())q.push("F\xf3rmula")
else q.push("Pegadinhas")
o=q.length
n=0
for(;n<q.length;q.length===o||(0,A.I)(q),++n){m=q[n]
l=new A.ap(12,12)
k=a2.w===m
j=k?D.o:D.J
i=new A.ap(12,12)
k=k?D.f:D.a5
r.push(new A.B(Cm.a_d,A.aA(!1,new A.aB(l,l,l,l),!0,A.r(D.w,A.d(m,a3,a3,a3,a3,a3,new A.t(!0,k,a3,a3,a3,a3,14,D.q,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3),a3,a3,a3),D.h,a3,a3,new A.u(j,a3,a3,new A.aB(i,i,i,i),a3,a3,D.k),a3,a3,a3,a3,D.cg,a3,a3,a3),a3,!0,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,new B.cHP(a2,m),a3,a3,a3,a3,a3,a3,a3),a3))}s.push(A.r(a3,A.bn(!0,a3,r,a3,a3,D.fc,a3,a3,D.E,!1),D.h,a3,a3,C.aIf,a3,44,a3,D.Dr,a3,a3,a3,a3))}r=w?0:20
q=w?0:20
o=a8==="Artigo"
if(o)l=a2.gml()?104:140
else l=84
if(o){k=A.a([],p)
if(a2.gcB().b.length!==0)D.c.v(k,A.a([A.d(a2.gcB().b.toUpperCase(),a3,a3,a3,a3,a3,C.dV_,a3,a3,a3),D.a6,A.r(a3,a3,D.h,a3,a3,new A.u(a3,a3,a3,a3,a3,new A.aY(D.a8,D.aB,D.Q,A.a([D.o.j(0.35),D.o.j(0.08),D.J],x.W),a3,a3),D.k),a3,1,a3,a3,a3,a3,a3,a3),BQ.lH],p))
j=a2.gcB()
i=F.l2(a2.gcB().a)
h=a2.f
g=a2.dx
f=A.a([],x.Z)
for(e=a5.length,n=0;n<a5.length;a5.length===e||(0,A.I)(a5),++n)f.push(a5[n].b)
D.c.v(f,a2.Q)
e=a2.p1
d=a2.gbms()
a0=a2.k2
a0=a0>=0?a2.k1[a0].a:-1
k.push(new B.adA(j.c,i,h+1,g,f,a2.at,a2.gbcx(),a2.CW,a2.gbcN(),e,a2.p4,d,a0,a2.id,a3))
j=a2.r
if(j.length!==0)D.c.v(k,A.a([D.bp,A.qk(A.hZ(!1,a3,a3,a3,!0,a3,a3,a3,!0,a3,a3,C.bxg,a3,a3,a3,a3,a2.gaAm(),!1,a3,a3,a3,a3,a3,A.d(j,a3,a3,a3,a3,a3,a3,a3,a3,a3),a3,C.axh,a3,a3),a3,a3,a3,a3)],p))
k=A.x(k,D.n,a3,D.d,D.e,0,D.i)}else if(a8==="F\xf3rmula"&&a2.gaBD()){k=C.akT.h(0,M.b_9(a2.gcB().a))
k.toString
k=new B.aw0(k,a3)}else{k=a2.x
if(k!=null){j=a2.f
i=a2.a.c
i=new B.atF(k,a8,j+1,i.d,i.a,a2.gcB().a,a2.gP8(),a3)
k=i}else k=M.dVp(a2.a.c.e,a2.gcB().a)&&C.dKC.k(0,a8)?new B.atI(a2.gcB().a,a8,a2.f+1,a3):new B.a4T(a8,a2.y,a2.f+1,a3)}s.push(new A.B(new A.O(r,24,q,l),k,a3))
t=A.Z(A.bn(!0,a3,s,a2.ok,a3,D.W,t,a3,D.B,!1),1)
s=A.ab(a9,D.aw,a6).w.ax?D.Z:D.hK
if(o){r=A.ah(D.f.j(0.15),1)
q=A.p(32)
l=A.a([],p)
if(!a2.gml()){k=A.Z(a2.ady("grade","Fun\xe7\xf5es",a2.gb9e()),1)
j=A.Z(a2.ady("alvo","Praticar",a2.gb9M()),1)
i=A.p(999)
h=$.cE()
D.c.v(l,A.a([k,j,A.Z(A.aA(!1,i,!0,new A.ac(76,58,new A.aN(D.w,a3,D.a_,D.h,A.a([A.bf(a3,new A.pB(new B.cHQ(a2),A.r(a3,C.aQq,D.h,a3,a3,new A.u(a3,a3,A.ah(D.y,4),a3,A.a([new A.bw(0,D.ap,D.o.j(0.45),D.hR,20)],x.V),C.bYy,D.ad),a3,72,a3,a3,a3,a3,a3,72),h,a3),a3,a3,a3,a3,-34,a3),C.ds8],p),a3),a3),a3,!0,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a2.gbFb(),a3,a3,a3,a3,a3,a3,a3),1)],p))}l.push(A.Z(a2.ady("nota","Anota\xe7\xf5es",a2.gaAm()),1))
k=a2.at||J.cf(a2.Q)||a5.length!==0||a2.z.k(0,a2.gcB().a)
l.push(A.Z(a2.awF("pena","Grifar",a2.gauw(),k,J.aq(a2.Q)+a5.length),1))
q=new A.B(D.Dh,new A.bV(D.w,a3,1,new A.b2(D.Bp,A.r(a3,A.ch(!0,A.M(l,D.d3,a3,D.d,D.e,0,a3,a3),D.W,!1),D.h,a3,a3,new A.u(D.n3,a3,r,q,D.Qc,a3,D.k),a3,a3,C.f6K,a3,D.dN,a3,a3,a3),a3),a3),a3)
r=q}else r=C.dOF
s=A.x(A.a([D.z,u,t,A.xe(D.b4,r,D.v,D.aC,s,a3)],p),D.j,a3,D.d,D.e,0,D.i)
r=D.o.j(0.45)
r=A.bf(a3,A.bA(a3,!0,a3,A.aX(!1,D.H,!0,a3,A.aA(!1,a3,!0,C.dP3,D.b1,!0,a3,a3,a3,a3,C.f96,a3,a3,a3,a3,a3,a3,new B.cHR(a9),a3,a3,a3,a3,a3,a3,a3),D.h,D.o,8,a3,r,D.b1,a3,a3,D.R),!1,a3,a3,a3,!1,a3,!1,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,"Fechar artigo",a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,D.a7,a3),a3,a3,a3,16,24,a3)
u=o?104:20
u=A.bf(u,new A.pB(new B.cHS(a2),a3,$.cE(),a3),a3,a3,0,0,a3,a3)
if(o)t=!a2.gml()&&a2.p1>=0?188:108
else t=24
q=a2.fx?A.ab(a9,D.fo,a6).w.f.d:0
l=A.ab(a9,D.aw,a6).w.ax?D.Z:D.kn
if(a2.fx){a6=D.l.U(A.ab(a9,D.T,a6).w.a.a-32,280,420)
k=A.p(999)
j=A.ah(D.bP.j(0.55),1)
i=a2.fy
h=A.Z(A.cT(a3,D.t,!0,a3,!0,D.v,a3,A.cW(),i,a3,a3,a3,a3,a3,2,C.byy,D.G,!0,a3,a3,!0,a3,!1,a2.go,D.aH,a3,a3,a3,C.f5D,a3,a3,a3,a3,a3,1,a3,a3,!1,"\u2022",a3,a2.gbg2(),a3,new B.cHT(a2),a3,!1,a3,a3,!1,a3,!0,a3,D.ak,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,Cn.U6,!0,D.ag,a3,D.aQ,a3,D.jY,a3,a3),1)
if(D.b.q(i.a.a).length===0)i=""
else{i=a2.k1.length
i=i===0?"0":""+(a2.k2+1)+"/"+i}i=A.d(i,C.f49,a3,a3,a3,a3,Co.t7,a3,a3,a3)
g=a2.k1.length===0
f=A.b5(a3,a3,a3,a3,C.bsZ,a3,C.fcN,g?a3:new B.cHU(a2),a3,a3,a3,"Ocorr\xeancia anterior",D.dH)
a6=A.r(a3,A.M(A.a([C.btQ,D.O,h,i,f,A.b5(a3,a3,a3,a3,N.a2V,a3,C.f3Z,g?a3:new B.cHV(a2),a3,a3,a3,"Pr\xf3xima ocorr\xeancia",D.dH),A.b5(a3,a3,a3,a3,D.OH,a3,C.f6X,a2.gbpk(),a3,a3,a3,"Fechar busca",D.dH)],p),D.j,a3,D.d,D.e,0,a3,a3),D.h,a3,a3,new A.u(D.y,a3,j,k,Ak.Pg,a3,D.k),a3,a3,C.fcO,a3,C.b3f,a3,a3,a6)}else{a6=D.bP.j(0.55)
a6=A.bA(a3,!0,a3,A.aX(!1,D.H,!0,a3,A.aA(!1,a3,!0,C.dOv,D.b1,!0,a3,a3,a3,a3,C.f7m,a3,a3,a3,a3,a3,a3,a2.gb8A(),a3,a3,a3,a3,a3,a3,a3),D.h,D.y,6,a3,a3,new A.hf(0,new A.as(a6,1,D.D,-1)),a3,a3,D.R),!1,a3,a3,a3,!1,a3,!1,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,"Buscar palavra neste artigo",a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,D.a7,a3)}l=A.a([new A.f5(a2.k4,new B.cHW(a2),a3,a3,x.eu),A.xe(D.aB,a6,D.v,D.aC,l,a3),D.X],p)
if(a2.fr){a6=A.p(18)
k=A.ah(D.f.j(0.12),1)
D.c.v(l,A.a([A.r(a3,A.x(A.a([A.b5(a3,a3,a3,a3,C.bv7,a3,C.f6A,new B.cHL(a2),a3,a3,a3,"Aumentar fonte",a3),A.d(""+D.l.ac(a2.f+1)+"px",a3,a3,a3,a3,a3,Am.fB,a3,a3,a3),A.b5(a3,a3,a3,a3,C.bpp,a3,C.fbF,new B.cHM(a2),a3,a3,a3,"Diminuir fonte",a3)],p),D.j,a3,D.d,D.F,0,D.i),D.h,a3,a3,new A.u(D.y,a3,k,a6,Ak.Pg,a3,D.k),a3,a3,a3,a3,Cp.MR,a3,a3,a3),D.X],p))}a6=D.o.j(0.5)
l.push(A.bA(a3,!0,a3,A.aX(!1,D.H,!0,a3,A.aA(!1,a3,!0,C.dOB,D.b1,!0,a3,a3,a3,a3,C.fbe,a3,a3,a3,a3,a3,a3,new B.cHN(a2),a3,a3,a3,a3,a3,a3,a3),D.h,D.o,8,a3,a6,D.b1,a3,a3,D.R),!1,a3,a3,a3,!1,a3,!1,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,"Aumentar a fonte do texto",a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,D.a7,a3))
l=A.a([v,s,r,u,A.bf(t+q,A.x(l,D.d3,a3,D.d,D.F,0,D.i),a3,a3,a3,16,a3,a3)],p)
if(a2.at&&o){a6=A.p(22)
v=A.p(22)
u=A.ah(D.ai.j(0.55),1)
t=a2.ax
s=A.al(t?Az.oW:D.nv,D.ai,a3,a3,a3,20)
if(a2.cy.length!==0)t="Entendi o trecho. Escolha a cor."
else if(t)t=a2.ay?"Ouvindo... fale o trecho e a cor.":"Toque no microfone e fale o trecho."
else t="Canetinha ativa: passe o dedo sobre o trecho. Toque num grifo para anotar. Feche para rolar."
t=A.a([A.M(A.a([s,D.O,A.Z(A.d(t,a3,a3,a3,a3,a3,D.lM,a3,a3,a3),1),A.b5(a3,a3,a3,a3,Cr.OD,a3,a3,a2.gbpn(),a3,a3,a3,"Fechar grifo",a3)],p),D.j,a3,D.d,D.e,0,a3,a3)],p)
if(a2.ay)t.push(C.dfa)
s=a2.cx
if(s.length!==0)t.push(new A.B(D.bS,A.d('"'+s+'"',a3,2,D.x,a3,a3,D.mK,a3,a3,a3),a3))
s=A.a([],p)
for(r=C.mx.gbV(C.mx),r=r.gS(r),q=x.O;r.t();){p=r.gC(r)
o=p.a
k=p.b.j(0.95)
j=a2.CW===o?D.f:D.f.j(0.35)
i=a2.CW===o
a1=new A.as(j,i?3:1,D.D,-1)
j=i?C.bvs:a3
s.push(new A.B(D.cw,A.aA(!1,a3,!0,A.r(a3,j,D.h,a3,a3,new A.u(k,a3,new A.br(a1,a1,a1,a1),a3,a3,a3,D.ad),a3,36,a3,a3,a3,a3,a3,36),D.b1,!0,a3,a3,a3,a3,new A.z("grifo-cor-"+o,q),a3,a3,a3,a3,a3,a3,new B.cHO(a2,p),a3,a3,a3,a3,a3,a3,a3),a3))}s.push(D.bF)
r=a2.ay
q=r?"Parar de ouvir":"Grifar por voz"
p=r?C.bng:Az.oW
s.push(A.b5(a3,a3,a3,a3,A.al(p,r?D.cu:D.ai,a3,a3,a3,a3),a3,a3,a2.gbbU(),a3,a3,a3,q,a3))
if(J.cf(a2.Q))s.push(A.b5(a3,a3,a3,a3,C.a3P,a3,a3,a2.gauw(),a3,a3,a3,"Apagar grifos",a3))
t.push(A.M(s,D.j,a3,D.d,D.e,0,a3,a3))
l.push(A.bf(104,A.aX(!1,D.H,!0,a6,A.r(a3,A.x(t,D.n,a3,D.d,D.F,0,D.i),D.h,a3,a3,new A.u(a3,a3,u,v,a3,a3,D.k),a3,a3,a3,a3,D.a_H,a3,a3,a3),D.h,D.y,12,a3,a3,a3,a3,a3,D.R),a3,a3,12,12,a3,a3))}return new A.bV(D.b4,a3,a3,A.aX(!1,D.H,!0,D.jC,new A.ac(a3,a7.a.b*0.9,new A.aN(D.V,a3,D.a_,D.h,l,a3),a3),D.a1,D.y,0,a3,a3,a3,a3,a3,D.R),a3)},
awF(d,e,f,g,h){var w,v,u=null,t=A.p(16),s=g?D.o:D.f.j(0.92),r=x.p
s=A.a([new B.a8b(d,28,s,u)],r)
if(h>0){w=A.p(999)
v=A.ah(D.y,2)
s.push(A.bf(u,A.r(D.w,A.d(""+h,u,u,u,u,u,C.e1t,u,u,u),D.h,u,C.aHK,new A.u(D.bs,u,v,w,u,u,D.k),u,u,C.f78,u,W.a0x,u,u,u),u,u,u,-11,-7,u))}return A.aA(!1,t,!0,new A.B(Bw.kr,A.x(A.a([new A.aN(D.V,u,D.a_,D.h,s,u),D.ah,A.d(e,u,1,u,u,u,A.af(u,u,g?D.o:D.f.j(0.86),u,u,u,u,u,u,u,u,11,u,u,D.q,u,1.1,!0,u,u,u,u,u,u,u,u),u,u,u)],r),D.j,u,D.d,D.F,0,D.i),u),u,!0,u,u,u,u,u,u,u,u,u,u,u,f,u,u,u,u,u,u,u)},
ady(d,e,f){return this.awF(d,e,f,!1,0)}}
B.QM.prototype={
K(){return new B.aTP()}}
B.aTP.prototype={
ga2r(){var w,v,u=this.a
if(u.c.e!=="CP")return null
for(w=0;w<7;++w){v=C.aei[w]
if(v.a===u.d.a)return v}return null},
Zi(d,e,f){var w=null,v=x.p
return A.qk(new A.B(D.ac,A.x(A.a([A.M(A.a([A.al(f,D.o,w,w,w,22),D.O,A.Z(A.d(d,w,w,w,w,w,BP.TF,w,w,w),1)],v),D.j,w,D.d,D.e,0,w,w),D.X,E.jo(e,w,w,C.dUz,w)],v),D.n,w,D.d,D.e,0,D.i),w),w,w,w,w)},
A(d){var w,v,u,t,s,r,q=this,p=null,o=q.ga2r(),n=I.dZ(d)?64:p,m=I.dZ(d)?A.fc(p,new B.cNk(d)):p,l=q.a
l=A.eX(p,p,p,p,p,p,p,m,n,p,A.d(l.c.a+" \xb7 "+l.d.a,p,p,p,p,p,p,p,p,p),p)
n=A.a([A.e_(q.a.c.y,-0.15),A.e_(q.a.c.y,-0.62)],x.W)
m=A.d(q.a.d.a,p,p,p,p,p,A.af(p,p,D.f.j(0.85),p,p,p,p,p,p,p,p,p,p,p,D.Y,p,p,!0,p,1,p,p,p,p,p,p),p,p,p)
w=q.a
v=w.d.b
u=x.p
v=A.a([m,D.M,A.d(v.length===0?w.c.a:v,p,p,p,p,p,Cg.av2,p,p,p),D.M,A.d("Aula do artigo, um exemplo s\xf3 e artigo na \xedntegra.",p,p,p,p,p,A.af(p,p,D.f.j(0.9),p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],u)
m=o==null
if(!m)D.c.v(v,A.a([D.bJ,U.d_(Ai.jk,p,C.ebV,new B.cNl(q,d,o),A.bP(D.f,p,p,p,p,D.o,p,p,p,p,p,p,p,p))],u))
n=A.r(p,A.x(v,D.n,p,D.d,D.e,0,D.i),D.h,p,p,new A.u(p,p,p,D.eS,p,new A.aY(D.aO,D.b2,D.Q,n,p,p),D.k),p,p,p,p,C.b4b,p,p,1/0)
w=m?p:o.d
w=q.Zi("O que este artigo quer dizer?",w==null?"Leia o texto da lei e veja, em linguagem simples, o que ele manda, pro\xedbe ou permite.":w,D.uO)
v=q.Zi("Artigo na \xedntegra",q.a.d.c,D.aK)
m=m?p:o.e
m=q.Zi("Explicando para leigo",m==null?"A regra est\xe1 no texto acima. Guarde quem \xe9 atingido, qual conduta importa e qual consequ\xeancia a lei prev\xea.":m,D.ky)
t=q.a
s=t.d
t=t.c
r=s.b
if(r.length===0)r=s.c
return A.by(l,p,A.bn(!0,p,A.a([n,new A.B(BF.ho,A.x(A.a([w,D.a6,v,D.a6,m,D.a6,q.Zi("Recapitulando",s.a+" do "+t.a+": "+r+". Volte ao texto sempre que bater a d\xfavida.",D.d4)],u),D.j,p,D.d,D.e,0,D.i),p)],u),p,p,D.W,D.fY,p,D.B,!1),p,p,p)}}
B.aok.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.W(0,w.gcU())
w.au$=null
w.a5()},
bg(){this.bU()
this.bT()
this.cV()}}
B.aw0.prototype={
A(d){var w=this.c
return new Ac.a7L(w.a,w.b,w.c,"","Equa\xe7\xe3o do Artigo",C.fdJ)}}
B.mJ.prototype={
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
B.Q5.prototype={}
B.aea.prototype={
n(d){return y.l},
$ibv:1}
B.Rl.prototype={
K(){return new B.aUI()}}
B.aUI.prototype={
gbSw(){var w,v=B.aq1(this.a.f)
if(v.length!==0)return v
w=B.aq1(this.a.r)
return w.length!==0?w:"Tema deste artigo"},
a2(){this.a7()
this.bSv()
var w=this.a
AC.zt("videoaula_artigo",w.d+":"+w.e,0)},
Df(d){return this.bho(d)},
bSv(){return this.Df(!1)},
bho(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g
var $async$Df=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:h=++r.r
r.l(new B.ds2(r))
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
break}r.l(new B.ds3(r,q))
t=2
w=6
break
case 4:t=3
g=s.pop()
p=A.a1(g)
o=A.ak(g)
if(r.c==null||!J.A(h,r.r)){w=1
break}r.l(new B.ds4(r,p))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Df,v)},
bdl(d){var w,v
AC.zt("videoaula_artigo_assistir",d.a,0)
w=this.c
w.toString
v=A.bk(new B.ds_(d),null,x.H)
A.ad(w,!1).ai(v)},
aN7(d,e){var w=null,v=A.p(999),u=A.ah(AI.ew,1)
return A.r(w,A.M(A.a([A.al(d,D.bP,w,w,w,16),D.aL,A.d(e,w,w,w,w,w,D.AH,w,w,w)],x.p),D.j,w,D.d,D.F,0,w,w),D.h,w,w,new A.u(D.y,w,u,v,w,w,D.k),w,w,w,w,BW.Ml,w,w,w)},
bh5(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=A.a([],x.s),l=d.c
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
r=A.hF(r,D.w,720,new B.ds0(),D.aV,!1,n,n,n,n,n,D.cj,n)
q=A.aR(A.r(n,C.bua,D.h,n,n,D.hF,n,58,n,n,n,n,n,58),n,n,n)
p=A.p(999)
o=x.p
p=A.a([r,C.aXu,q,A.bf(n,A.r(n,A.d("Op\xe7\xe3o "+m,n,n,n,n,n,Am.fB,n,n,n),D.h,n,n,new A.u(C.aS7,n,n,p,n,n,D.k),n,n,n,n,C.MV,n,n,n),n,n,12,n,12,n)],o)
q=A.a([A.d(l,n,3,D.x,n,n,C.aw1,n,n,n)],o)
if(w.length!==0)D.c.v(q,A.a([D.e_,A.d(w,n,2,D.x,n,n,C.e4O,n,n,n)],o))
q.push(D.a6)
q.push(C.dI6)
return A.bA(n,!0,n,A.aX(!1,D.H,!0,v,A.aA(!1,n,!0,A.r(n,A.x(A.a([new Af.j_(1.7777777777777777,new A.aN(D.V,n,D.c0,D.v,p,n),n),new A.B(BA.qI,A.x(q,D.n,n,D.d,D.e,0,D.i),n)],o),D.n,n,D.d,D.e,0,D.i),D.h,n,n,new A.u(n,n,s,t,n,n,D.k),n,n,n,n,n,n,n,n),n,!0,n,n,n,n,new A.z("videoaula-artigo-"+u,x.O),n,n,n,n,n,n,new B.ds1(this,d),n,n,n,n,n,n,n),D.a1,D.y,0,n,n,n,n,n,D.R),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,n,n,"Assistir videoaula "+m+": "+l,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,D.a7,n)},
bom(){var w=null
return new A.B(C.b2L,A.x(A.a([C.br0,D.K,A.d(this.e instanceof B.aea?y.l:"N\xe3o consegui buscar as videoaulas agora. Confira a conex\xe3o e tente de novo.",w,w,w,w,w,C.dXw,D.I,w,w),D.bJ,U.d_(Ap.iK,C.f9A,D.cP,new B.ds5(this),A.bP(D.o,w,w,w,w,D.f,w,w,C.b4Y,w,w,w,w,w))],x.p),D.j,w,D.d,D.e,0,D.i),w)},
A(d){var w,v,u,t,s=this,r=null,q=s.d,p=I.dZ(d)?64:r,o=I.dZ(d)?A.fc(r,new B.ds6(d)):r,n=x.p
p=A.eX(A.a([A.b5(r,r,r,r,Ap.iK,r,r,s.f?r:new B.ds7(s),r,r,r,"Atualizar videoaulas",r)],n),D.L,r,r,0,D.f,r,o,p,r,C.ei2,r)
o=s.a
o=A.a([A.d(o.e+" \xb7 "+o.c,r,r,r,r,r,C.e2G,r,r,r),D.ah,A.d(s.gbSw(),r,r,r,r,r,C.dXM,r,r,r),D.M,C.ei0],n)
w=q!=null
if(w){v=q.c==="youtube_api"
u=v?C.Of:C.boO
u=A.a([D.a6,A.cs(D.az,A.a([s.aN7(u,v?"Busca no YouTube":"Cat\xe1logo de Videoaulas"),s.aN7(C.bmM,""+q.a.length+" op\xe7\xf5es")],n),D.aM,r,8,8)],n)
v=q.d
if(v.length!==0)D.c.v(u,A.a([D.X,A.d(v,r,r,r,r,r,AY.awN,r,r,r)],n))
D.c.v(o,u)}o=A.a([A.x(o,D.n,r,D.d,D.e,0,D.i),D.d_],n)
if(s.f)o.push(C.deR)
else if(s.e!=null)o.push(s.bom())
else if(w)for(w=q.a,t=0;t<w.length;++t){v=A.a([s.bh5(w[t],t)],n)
if(t<w.length-1)v.push(D.K)
D.c.v(o,v)}return A.by(p,D.L,A.ch(!0,A.aR(new A.b2(D.j3,Bj.PU(A.bn(!0,r,o,r,r,C.b3R,D.fY,r,D.B,!1),D.o,new B.ds8(s)),r),r,r,r),D.W,!1),r,r,C.f6Q)}}
B.Bt.prototype={
K(){return new B.aly(this.$ti.i("aly<Bt.T,Bt.S>"))}}
B.aly.prototype={
a2(){var w,v=this
v.a7()
w=v.a
w.toString
w=A.dYY(w.$ti.c)
v.e=w
v.ND()},
b2(d){var w,v=this
v.be(d)
if(d.c!==v.a.c){if(v.d!=null){v.aw5()
v.a.toString
w=v.e
w===$&&A.f()
v.e=new A.fG(D.LG,w.b,w.c,w.d,w.$ti)}v.ND()}},
A(d){var w,v=this.a
v.toString
w=this.e
w===$&&A.f()
return v.ty(d,w)},
p(){this.aw5()
this.a5()},
ND(){var w,v=this
v.d=v.a.c.hb(new B.cD6(v),new B.cD7(v),new B.cD8(v))
v.a.toString
w=v.e
w===$&&A.f()
v.e=new A.fG(D.uc,w.b,w.c,w.d,w.$ti)},
aw5(){var w=this.d
if(w!=null){w.T(0)
this.d=null}}}
B.acT.prototype={
ty(d,e){return this.e.$2(d,e)}}
B.cgh.prototype={
gCf(){var w,v=this,u=v.go
if(u===$){w=A.az(v.fr)
v.go!==$&&A.ba()
u=v.go=w.ax}return u},
ghO(){var w,v,u,t=this,s=t.id
if(s===$){w=A.az(t.fr)
t.id!==$&&A.ba()
s=t.id=w.ok}w=s.as
if(w==null)w=null
else{v=t.gCf()
u=v.rx
v=u==null?v.k3:u
v=w.cj(v)
w=v}return w},
gdh(d){return new A.bR(new B.cgi(this),x.hR)},
gc5(d){return D.J},
gcd(){return D.J},
gw_(){var w=this.gCf(),v=w.rx
w=v==null?w.k3:v
return w},
gw6(){var w=this.gCf(),v=w.rx
w=v==null?w.k3:v
return w},
geS(){var w=this.gCf(),v=w.to
if(v==null){v=w.I
w=v==null?w.k3:v}else w=v
w=new A.as(w,1,D.D,-1)
return w},
gic(){var w=null,v=this.gCf(),u=v.rx
v=u==null?v.k3:u
return new A.hY(18,w,w,w,w,v,w,w,w)},
gcC(d){return D.dN},
gwt(){var w=this.ghO(),v=w==null?null:w.r
if(v==null)v=14
w=A.cw(this.fr,D.bt)
w=w==null?null:w.gbY()
w=A.vG(D.fM,D.cw,A.aC((w==null?D.aR:w).aU(0,v)/14-1,0,1))
w.toString
return w}}
B.axb.prototype={
A(d){var w=null
A.az(d)
A.az(d)
return Bk.aAx(!1,w,D.b1,w,w,w,w,D.h,w,new B.cgh(d,!0,!1,w,w,w,w,w,w,w,w,w,!0,w,w,w,w,D.f2,w,w,w,0,w,w,w,w),w,C0.a3c,w,w,w,w,w,w,!0,this.d,w,w,w,w,this.z,w,w,w,w,!1,w,w,w,w,w,w,w,!0,w,w)}}
B.E0.prototype={
u(d,e){if(e==null)return!1
return e instanceof B.E0&&this.a===e.a&&A.fm(this.b,e.b)},
gG(d){return A.aP(this.a,C.bZI.j2(0,this.b),D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
n(d){return"PdfDocumentRefKey("+this.a+")"}}
B.qL.prototype={
F3(){return $.dNZ().bm(0,this,new B.bt3(this))}}
B.azw.prototype={
u3(d){var w=0,v=A.l(x.x),u,t=this
var $async$u3=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=3
return A.b(B.a3x(),$async$u3)
case 3:w=4
return A.b($.b_J().Ld(t.c,!0,t.r,t.d,t.f,d,t.x,t.y,!1),$async$u3)
case 4:u=f
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$u3,v)}}
B.azv.prototype={
u3(d){var w=0,v=A.l(x.x),u,t=this
var $async$u3=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=3
return A.b(B.a3x(),$async$u3)
case 3:w=4
return A.b($.b_J().aUl(t.c,!0,t.d,!0),$async$u3)
case 4:u=f
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$u3,v)}}
B.IU.prototype={
a8n(d,e){return this.c4j(0,e)},
lZ(d){return this.a8n(0,!1)},
c4j(d,e){var w=0,v=A.l(x.ld),u,t=this,s,r
var $async$a8n=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:if(!e)s=t.c!=null||t.d!=null
else s=!1
if(s){u=null
w=1
break}r=new A.yr()
$.zC()
r.jW(0)
w=3
return A.b(B.aE0(t,new B.bt0(t,e,r),x.ld),$async$a8n)
case 3:u=g
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$a8n,v)},
af(d,e){this.b.E(0,e)
return new B.bsZ(this,e)},
W(d,e){this.b.H(0,e)
this.RD()},
RD(){var w,v,u=this
if(u.b.a===0&&u.x===0){w=$.dNZ()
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
Wu(d,e,f,g){return this.cbC(d,e,!0,g,g.i("0?"))},
cbC(d,e,f,g,h){var w=0,v=A.l(h),u,t=2,s=[],r=[],q=this,p
var $async$Wu=A.h(function(i,j){if(i===1){s.push(j)
w=t}for(;;)switch(w){case 0:t=3;++q.x
p=A.a([q.lZ(0)],x.en)
w=6
return A.b(A.dQl(p,x.z),$async$Wu)
case 6:p=q.c
w=p!=null?7:9
break
case 7:p=d.$1(p)
w=10
return A.b(g.i("a9<0>").b(p)?p:A.db(p,g),$async$Wu)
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
q.RD()
w=r.pop()
break
case 5:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Wu,v)},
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
amu(d){return new B.IV(this.a,this.b,d)},
gG(d){return D.m.gG(this.a)^D.m.gG(this.b)^D.m.gG(this.c.a)}}
B.csB.prototype={}
B.btR.prototype={
Eu(){var w=0,v=A.l(x.H),u,t=this
var $async$Eu=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:if(t.a){w=1
break}w=3
return A.b(B.aE0(t,new B.btU(t),x.P),$async$Eu)
case 3:case 1:return A.j(u,v)}})
return A.k($async$Eu,v)},
aUl(d,e,f,g){return this.Ct(new B.btV(d,g),!0,null,f,"file%"+d,g)},
Ld(d,e,f,g,h,i,j,k,l){return this.c6S(d,!0,f,g,h,i,j,k,!1)},
c6S(d,e,f,g,h,i,j,k,a0){var w=0,v=A.l(x.x),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$Ld=A.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:m={}
m.a=null
q=new B.btW(m)
t=4
w=i!=null?7:8
break
case 7:w=9
return A.b(r.Eu(),$async$Ld)
case 9:p=A.dz9(new B.btX(i))
o=b.G
m.a=new B.csB(o.PdfiumWasmCommunicator.registerCallback(p),o.PdfiumWasmCommunicator)
case 8:w=10
return A.b(r.Ct(new B.btY(m,d,k,h,f,!1),!0,q,g,"uri%"+d.n(0),k),$async$Ld)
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
return A.k($async$Ld,v)},
Ct(d,e,f,g,h,i){return this.bF4(d,!0,f,g,h,i)},
bF4(d,e,f,g,h,i){var w=0,v=A.l(x.x),u,t=this,s,r,q,p,o,n,m,l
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
if(q==null)throw A.y(C.aMS)
case 8:w=11
return A.b(d.$1(q),$async$Ct)
case 11:o=k
p=J.P(o)
n=A.c7(p.h(o,"errorCode"))
m=n==null?null:D.l.a8(n)
if(m!=null){if(m===4){w=5
break}throw A.y(A.aS("Failed to open document: "+A.n(p.h(o,"errorCodeStr"))+" ("+A.n(m)+")"))}s=A.D_(null,null,x.bU)
n=new B.aOc(o,f,s,B.ezK(o))
n.Q=B.dSE(n,x.j.a(p.h(o,"pages")))
n.Wo(p.h(o,"missingFonts"))
if(!i)if(!n.d&&!n.f){n.f=!0
p=new B.Pq()
if(s.c)A.aF(A.aS(y.r))
l=s.b
if((l.c&4)===0)s.wE(p)
if(!l.gnc())A.aF(l.n_())
l.lC(p)}u=n
w=1
break
case 5:++r
w=4
break
case 6:case 1:return A.j(u,v)}})
return A.k($async$Ct,v)}}
B.aOc.prototype={
gSF(){var w="docHandle",v="documentId",u=A.H(x.N,x.z),t=this.b,s=J.P(t)
u.m(0,w,s.h(t,w))
if(s.h(t,v)!=null)u.m(0,v,s.h(t,v))
return u},
RP(d,e,f){return this.bLk(d,e,f,f.i("0?"))},
a3l(d,e){return this.RP(d,null,e)},
bLk(d,e,f,g){var w=0,v=A.l(g),u,t=2,s=[],r=this,q,p,o
var $async$RP=A.h(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:if(r.d){u=null
w=1
break}t=4
w=7
return A.b(d.$0(),$async$RP)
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
return A.k($async$RP,v)},
p(){var w=this.e
return w==null?this.e=this.a2i():w},
a2i(){var w=0,v=A.l(x.H),u=1,t=[],s=[],r=this,q
var $async$a2i=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:r.d=!0
r.y.aI(0)
u=2
w=5
return A.b(B.zh("closeDocument",r.b),$async$a2i)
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
return A.k($async$a2i,v)},
a8p(){var w=0,v=A.l(x.fA),u,t=this,s,r
var $async$a8p=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=3
return A.b(t.a3l(new B.cpY(t),x.Y),$async$a8p)
case 3:r=e
if(r==null){u=A.a([],x.hs)
w=1
break}s=J.bB(x.j.a(J.w(r,"outline")),new B.cpZ(),x.eZ)
s=A.G(s,s.$ti.i("at.E"))
u=s
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$a8p,v)},
a8q(d,e,f){return this.c4r(d,e,f)},
c4q(d,e,f){return this.a8q(d,e,f,x.z)},
c4r(d,e,f){var w=0,v=A.l(x.H),u,t=this
var $async$a8q=A.h(function(g,h){if(g===1)return A.i(h,v)
for(;;)switch(w){case 0:if(t.d){w=1
break}w=3
return A.b(B.aE0(t,new B.cq2(t,f,D.hm,e,d),x.P),$async$a8q)
case 3:case 1:return A.j(u,v)}})
return A.k($async$a8q,v)},
a2V(d,e){return this.bJq(d,e)},
bJq(d,e){var w=0,v=A.l(x.H),u,t=this,s
var $async$a2V=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:if(t.d){w=1
break}if(d==null)s=null
else s=J.xL(d.slice(0),A.a0(d).c)
w=3
return A.b(B.aE0(t,new B.cpV(t,e,s),x.P),$async$a2V)
case 3:case 1:return A.j(u,v)}})
return A.k($async$a2V,v)},
aJS(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.Q
g===$&&A.f()
w=g.length
v=A.a([],x.G)
u=A.H(x.S,x.ni)
t=A.G7(new B.cpW(h))
for(g=d.length,s=!e,r=x.oh,q=0;q<d.length;d.length===g||(0,A.I)(d),++q){p=d[q]
o=v.length
n=h.Q
if(o<n.length)if(p===n[o]){v.push(p)
continue}if(B.btk(p,r)==null)throw A.y(A.d1("Unsupported PdfPage instances found at ["+o+"]","newPages"))
m=o+1
l=B.esJ(p,m)
v.push(l)
k=J.w(t.hx(),p)
if(k==null)k=-1
if(k!==-1)u.m(0,m,new B.aab(l,k+1))
else{o=!0
if(s){n=h.Q
if(m<=n.length){j=B.btk(n[m-1],r)
i=B.btk(l,r)
o=!(j!=null&&i!=null&&j.a===i.a&&j.c===i.c)}}u.m(0,m,new B.XZ(l,o))}}h.Q=A.fH(v,x.jy)
if(u.a!==0||v.length!==w){h.f=!1
if(!h.d)h.y.E(0,new B.wb(h,u))}},
Wo(d){var w,v,u,t,s,r,q,p,o
if(this.d||d==null||J.bF(d))return
w=A.a([],x.nS)
for(v=J.dl(d),v=v.gS(v),u=x.Y;v.t();){t=u.a(v.gC(v).b)
s=J.P(t)
r=A.bd(s.h(t,"face"))
q=D.l.a8(A.hI(s.h(t,"weight")))
p=A.kk(s.h(t,"italic"))
o=D.l.a8(A.hI(s.h(t,"charset")))
o=$.egs().h(0,o)
o.toString
w.push(new B.azy(r,q,p,o,D.l.a8(A.hI(s.h(t,"pitchFamily")))))}this.y.E(0,new B.azu(w))}}
B.aOe.prototype={
T(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o
var $async$T=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:if(r.a){w=1
break}r.a=!0
q=r.b
if(q.a===0){w=1
break}t=4
q=A.G(q,A.N(q).c)
w=7
return A.b(B.zh("cancelRender",A.a5(["renderIds",q],x.X,x.z)),$async$T)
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
a6a(){return new B.aOe(A.au(x.S))},
L0(){var w=0,v=A.l(x.cq),u,t=this,s,r,q,p,o
var $async$L0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:o=t.a
if(o.d||!t.r){u=null
w=1
break}w=3
return A.b(o.a3l(new B.cqj(t),x.Y),$async$L0)
case 3:s=e
if(s==null){u=null
w=1
break}r=J.P(s)
q=J.bB(x.j.a(r.h(s,"charRects")),new B.cqk(t),x.jP)
p=A.G(q,q.$ti.i("at.E"))
o.Wo(r.h(s,"missingFonts"))
u=new B.Ps(A.bd(r.h(s,"fullText")),p)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$L0,v)},
Ly(d,e,f,g,h,i,j,k,l,m,n,o){return this.c9N(d,e,f,g,h,i,j,k,l,m,n,o)},
c9N(a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6){var w=0,v=A.l(x.ds),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$Ly=A.h(function(b8,b9){if(b8===1){s.push(b9)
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
if((a8&65536)!==0&&!o){e=$.b9.h(0,C.f2W)
a0=e==null?$.egr():e}else a0=null
n=a0
if(a6==null){e=n
e=e==null?null:(e.cba(255,255,255)|4278190080)>>>0
a1=e}else a1=a6
if(a1==null)a1=o?4278190080:4294967295
m=a1
a2=J.A($.b9.h(0,C.dQM),!0)
if(b2==null)a4.e=a2?C.GX:C.Rt
l=b.G.PdfiumWasmCommunicator.allocateRenderId()
e=p
if(e!=null)e.b.E(0,l)
t=3
w=6
return A.b(f.RP(new B.cql(a4,q,l,b5,b6,o,m,n,a8,b3,a5),new B.cqm(),x.kg),$async$Ly)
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
break}try{f.Wo(J.w(j,"missingFonts"))
g=x.go.a(J.w(j,"imageData"))
if(g==null){if(i==null){a4=A.aS("The PDFium worker returned no rendered image.")
throw A.y(a4)}f=a4.a
a4=a4.b
e=i
u=new B.aa9(f,a4,null,e)
r=[1]
w=4
break}f=a4.a
a4=a4.b
e=J.nA(g,0,null)
d=i
u=new B.aa9(f,a4,e,d)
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
return A.k($async$Ly,v)},
ga6B(d){return this.a},
gc_(){return this.c},
gde(d){return this.d},
gbd(d){return this.e},
gm3(){return this.f},
giQ(){return this.r}}
B.aa9.prototype={}
B.aWV.prototype={}
B.a8r.prototype={
K(){var w=null,v=x.C
return new B.WT(new A.c8(w,v),new A.c8(w,v),w,w)}}
B.WT.prototype={
geT(){var w=this.e
if(w===$){w=this.a.fr
this.e=w}return w},
gQ2(){var w,v=$.aJ.aR$.x.h(0,this.f).gav()
v.toString
w=x.r.a(v).gM(0)
return this.a.f.zM(new A.ae(0,0,0+w.a,0+w.b))},
gQ5(){var w=$.aJ.aR$.x.h(0,this.r).gav()
w.toString
w=x.r.a(w).gM(0)
return new A.ae(0,0,0+w.a,0+w.b)},
HR(a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this
if(a4.u(0,D.N)||!isFinite(a4.a)||!isFinite(a4.b)){w=new A.cX(new Float64Array(16))
w.bR(a3)
return w}w=a2.as
if(w!=null&&a2.cx===C.wM){switch(a2.a.e.a){case 0:w=B.dTj(a4,D.E)
break
case 1:w=B.dTj(a4,D.B)
break
case 2:w=B.dTj(a4,w)
break
case 3:w=a4
break
default:w=null}v=w}else v=a4
u=new A.cX(new Float64Array(16))
u.bR(a3)
u.dQ(v.a,v.b,0,1)
t=B.eaD(u,a2.gQ5())
if(a2.gQ2().ga85(0))return u
a2.a.toString
w=a2.gQ2()
s=a2.CW
r=A.iO()
q=w.c
p=w.a
o=q-p
n=w.d
w=w.b
m=n-w
r.dQ(o/2,m/2,0,1)
r.Ah(s)
r.dQ(-o/2,-m/2,0,1)
s=new A.dF(new Float64Array(3))
s.ef(p,w,0)
s=r.kQ(s)
o=new A.dF(new Float64Array(3))
o.ef(q,w,0)
o=r.kQ(o)
w=new A.dF(new Float64Array(3))
w.ef(q,n,0)
w=r.kQ(w)
q=new A.dF(new Float64Array(3))
q.ef(p,n,0)
q=r.kQ(q)
p=new Float64Array(3)
new A.dF(p).bR(s)
s=new Float64Array(3)
new A.dF(s).bR(o)
o=new Float64Array(3)
new A.dF(o).bR(w)
w=new Float64Array(3)
new A.dF(w).bR(q)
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
w=new A.dF(new Float64Array(3))
w.ef(k,j,0)
s=new A.dF(new Float64Array(3))
s.ef(i,j,0)
q=new A.dF(new Float64Array(3))
q.ef(i,h,0)
p=new A.dF(new Float64Array(3))
p.ef(k,h,0)
o=new A.dF(new Float64Array(3))
o.bR(w)
w=new A.dF(new Float64Array(3))
w.bR(s)
s=new A.dF(new Float64Array(3))
s.bR(q)
q=new A.dF(new Float64Array(3))
q.bR(p)
g=new A9.PP(o,w,s,q)
f=B.e8P(g,t)
if(f.u(0,D.N))return u
e=B.e92(u)
d=a3.nJ()
w=e.a-f.a*d
s=e.b-f.b*d
a0=new A.cX(new Float64Array(16))
a0.bR(a3)
q=new A.dF(new Float64Array(3))
q.ef(w,s,0)
a0.MB(q)
a1=B.e8P(g,B.eaD(a0,a2.gQ5()))
if(a1.u(0,D.N))return a0
q=a1.a===0
if(!q&&a1.b!==0){w=new A.cX(new Float64Array(16))
w.bR(a3)
return w}w=q?w:0
s=a1.b===0?s:0
q=new A.cX(new Float64Array(16))
q.bR(a3)
p=new A.dF(new Float64Array(3))
p.ef(w,s,0)
q.MB(p)
return q},
mm(d){var w,v,u
try{w=this.geT().a.a6r()
if(J.A(w,0)||!isFinite(w))return d
v=this.geT().mN(d)
return v}catch(u){if(A.a1(u) instanceof A.nG)return d
else throw u}},
agW(d,e){var w,v,u,t,s,r,q,p,o=this
if(e===1){w=new A.cX(new Float64Array(16))
w.bR(d)
return w}if(e<=0||!isFinite(e)){w=new A.cX(new Float64Array(16))
w.bR(d)
return w}o.a.toString
v=o.geT().a.nJ()
if(v<=0||!isFinite(v)){w=new A.cX(new Float64Array(16))
w.bR(d)
return w}w=o.gQ2()
u=w.c-w.a
w=o.gQ2()
t=w.d-w.b
if(u>0&&t>0){w=o.gQ5()
s=o.gQ5()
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
w.dQ(u,t,0,1)
w.Ah(-e)
w.dQ(-u,-t,0,1)
return w},
a1a(d){var w
A:{w=!0
if(C.azx===d){w=!1
break A}if(C.B_===d){this.a.toString
break A}if(C.wM===d||d==null){this.a.toString
break A}w=null}return w},
aDV(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return C.B_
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
if(w!=null)w.a.W(0,s.gQ3())
s.w=null}w=s.Q
w===$&&A.f()
v=w.r
if(v!=null&&v.a!=null){w.aX(0)
w=s.Q
w.sB(0,w.a)
w=s.x
if(w!=null)w.a.W(0,s.gQ4())
s.x=null}s.as=s.cx=null
u=s.geT().a.nJ()
s.ay=u>0&&isFinite(u)?u:1
s.fr=1
w=d.b
s.at=s.mm(w)
v=s.geT().a
t=new A.cX(new Float64Array(16))
t.bR(v)
s.ax=t
s.dy=w
s.ch=s.CW},
byt(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=a0.d,d=isFinite(e)
if(!d||e<=0)return
f.bIH()
w=f.geT().a.nJ()
v=f.y=a0.c
u=f.mm(v)
t=f.cx
if(t===C.wM)t=f.cx=f.aDV(a0)
else if(t==null){t=f.aDV(a0)
f.cx=t}if(!f.a1a(t)){f.a.dy.$1(a0)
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
if(m>0&&isFinite(m)&&m!==1)f.geT().sB(0,f.agW(f.geT().a,m))
l=f.mm(v)
k=f.at
if(k==null)k=l
f.geT().sB(0,f.HR(f.geT().a,l.am(0,k)))
j=f.mm(v)
d=f.at
if(d==null||!new A.v(B.Dk(d.a),B.Dk(d.b)).u(0,new A.v(B.Dk(j.a),B.Dk(j.b))))f.at=j
break
case 2:d=a0.r
if(d===0||!isFinite(d)){f.a.dy.$1(a0)
return}t=f.ch
i=(t==null?0:t)+d
f.geT().sB(0,f.byn(f.geT().a,f.CW-i,v))
f.CW=i
break
case 0:h=f.at
if(h==null)h=u
if(e!==1){f.a.dy.$1(a0)
return}if(f.as==null)f.as=B.eF5(h,u)
g=u.am(0,h)
f.geT().sB(0,f.HR(f.geT().a,g))
f.at=f.mm(v)
break}d=f.geT().a
v=new A.cX(new Float64Array(16))
v.bR(d)
f.ax=v
f.a.dy.$1(a0)},
bIH(){var w,v,u=this,t=u.at,s=u.ax
if(t==null||s==null||s.u(0,u.geT().a))return
u.at=u.mm(A.dY(s,t))
w=u.geT().a
v=new A.cX(new Float64Array(16))
v.bR(w)
u.ax=v},
byp(d){var w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.db.$1(d)
l.ax=l.at=l.ch=null
w=l.w
if(w!=null)w.a.W(0,l.gQ3())
w=l.x
if(w!=null)w.a.W(0,l.gQ4())
w=l.z
w===$&&A.f()
w.sB(0,w.a)
w=l.Q
w===$&&A.f()
w.sB(0,w.a)
w=l.cx
if(!l.a1a(w)){l.as=null
return}switch(w){case C.wM:l.a.toString
w=d.a.a
if(w.ge7()<50){l.as=null
return}v=l.geT().a.AH().a
u=v[0]
v=v[1]
t=A.Wz(l.a.cy,u,w.a,0)
s=A.Wz(l.a.cy,v,w.b,0)
r=B.e90(w.ge7(),l.a.cy,0.5)
w=t.gzF()
q=s.gzF()
p=x.e
o=A.dn(D.n_,l.z,null)
l.w=new A.b1(o,new A.aZ(new A.v(u,v),new A.v(w,q),p),p.i("b1<bu.T>"))
l.z.e=A.cy(0,0,D.l.ac(r*1000),0,0)
o.af(0,l.gQ3())
l.z.cg(0)
break
case C.B_:l.a.toString
w=d.b
v=Math.abs(w)
if(v<0.1){l.as=null
return}n=l.geT().a.nJ()
m=A.Wz(l.a.cy*200,n,w/10,0)
r=B.e90(v,l.a.cy,0.1)
w=m.jb(0,r)
v=l.a
u=v.cx
q=v.CW
w=B.eqq(u,v.ch,q,w,n)
q=x._
v=A.dn(D.n_,l.Q,null)
l.x=new A.b1(v,new A.aZ(n,w,q),q.i("b1<bu.T>"))
l.Q.e=A.cy(0,0,D.l.ac(r*1000),0,0)
v.af(0,l.gQ4())
l.Q.cg(0)
break
case C.azx:case null:case void 0:break}},
bE5(d){if(x.mI.b(d)){if(this.bxD(d))return
$.n3.cu$.aq3(0,d,this.gbyu())}else this.aDW(d)},
bxD(d){var w=d.gdw(d)===D.fT
if(w)this.a.toString
if(w)return!1
w=this.a
if(w.fx!=null){w=w.fy.$1(d)
return w==null?!1:w}return d.giV().b===0},
aDW(d){var w,v,u,t,s,r,q,p=this,o=null,n=d.geI(),m=d.gbj(d),l=null
if(x.mI.b(d)){u=d.gdw(d)===D.fT
if(u)p.a.toString
if(u){u=p.a.w.$1(d)
if(J.A(u,!0))return
u=p.a.dx
t=m
s=n
u.$1(new A.yk(t,s==null?t:s,0,o))
u=J.b_Y(m,d.giV())
t=d.giV()
r=A.J_(d.gdZ(d),o,t,u)
if(!p.a1a(C.wM)){p.a.dy.$1(A.aBM(J.Uj(m,d.giV()),new A.v(-r.a,-r.b),1,J.Uj(n,d.giV()),0,0,1,o,1))
p.a.db.$1(new A.t2(D.jA,0,0))
return}w=p.mm(n)
q=p.mm(J.Uj(n,r))
p.geT().sB(0,p.aFc(p.HR(p.geT().a,q.am(0,w))))
p.a.dy.$1(A.aBM(J.Uj(m,d.giV()),new A.v(-r.a,-r.b),1,J.Uj(n,r),0,0,1,o,1))
p.a.db.$1(new A.t2(D.jA,0,0))
return}u=p.a.fx
if(u!=null){u.$1(d)
return}if(d.giV().b===0)return
u=d.giV()
p.a.toString
l=Math.exp(-u.b/200)}else if(x.ec.b(d)){p.a.go.$1(d)
return}else return
u=p.a.dx
t=m
s=n
u.$1(new A.yk(t,s==null?t:s,0,o))
if(!p.a1a(C.B_)){p.a.dy.$1(A.aBM(m,D.N,1,n,0,0,l,o,1))
p.a.db.$1(new A.t2(D.jA,0,0))
return}p.cx=C.B_
try{w=p.mm(n)
p.geT().sB(0,p.agW(p.geT().a,l))
v=p.mm(n)
p.geT().sB(0,p.aFc(p.HR(p.geT().a,J.Uj(v,w))))
p.a.dy.$1(A.aBM(m,D.N,1,n,0,0,l,o,1))
p.a.db.$1(new A.t2(D.jA,0,0))}finally{p.cx=null}},
byk(){var w,v,u,t=this,s=t.z
s===$&&A.f()
s=s.r
if(!(s!=null&&s.a!=null)){t.a.toString
s=t.w
if(s!=null)s.a.W(0,t.gQ3())
t.w=null
t.as=null
s=t.z
s.sB(0,s.a)
return}s=t.geT().a.AH().a
w=t.mm(new A.v(s[0],s[1]))
t.a.toString
s=t.w
v=s.b
s=s.a
u=t.mm(v.ar(0,s.gB(s))).am(0,w)
t.geT().sB(0,t.HR(t.geT().a,u))},
bj0(){var w=$.aJ.aR$.x.h(0,this.f).gav()
w.toString
return x.r.a(w).gM(0)},
bk_(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
if(j.gQ2().ga85(0))return C.dFP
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
return B.e7f(new A.ae(n,l,m,p?l:w+r))}w=j.bj0()
k=d.zM(new A.ae(0,0,0+w.a,0+w.b))
t=(k.c-k.a)*f-g.a
r=(k.d-k.b)*f-g.b
w=t<-0.1
q=w?Math.abs(t)*(j.a.k4.a+1)/2:0
u=r<-0.1
o=u?Math.abs(r)*(j.a.k4.b+1)/2:0
n=-(d.a*f+q)
m=w?n:n+t
l=-(d.b*f+o)
return B.e7f(new A.ae(n,l,m,u?l:-(d.d*f+o)+r))},
aFc(d){var w,v,u,t,s,r,q,p=B.e92(d),o=d.nJ(),n=this.gQ5(),m=this.bk_(this.a.f,!1,o,new A.ao(n.c-n.a,n.d-n.b))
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
w=new A.dF(new Float64Array(3))
w.ef(r,q,0)
n.MB(w)
return n},
bE3(d){this.a.toString},
gc29(){var w,v=this.z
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
if(u!=null)u.a.W(0,v.gQ3())
v.w=null}u=v.Q
u===$&&A.f()
w=u.r
if(w!=null&&w.a!=null){u.aX(0)
u=v.Q
u.sB(0,u.a)
u=v.x
if(u!=null)u.a.W(0,v.gQ4())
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
if(r!=null)r.a.W(0,s.gQ4())
s.x=null
r=s.Q
r.sB(0,r.a)
return}r=s.x
w=r.b
r=r.a
v=w.ar(0,r.gB(r))
r=s.geT().a.nJ()
w=s.y
w===$&&A.f()
u=s.mm(w)
s.geT().sB(0,s.agW(s.geT().a,v/r))
t=s.mm(s.y)
s.geT().sB(0,s.HR(s.geT().a,t.am(0,u)))},
bym(){this.l(new B.bk_())},
a2(){var w=this,v=null
w.a7()
w.z=A.cu(v,v,v,1,v,w)
w.Q=A.cu(v,v,v,1,v,w)
w.cy=A.cu(v,D.hm,v,1,v,w)
w.geT().af(0,w.gagV())},
b2(d){var w,v,u,t=this
t.be(d)
w=t.a
v=w.f
if(!v.u(0,d.f))t.d=v
u=w.fr
if(u===d.fr)return
w=t.gagV()
t.geT().W(0,w)
t.e=u
t.geT().af(0,w)},
p(){var w=this,v=w.z
v===$&&A.f()
v.p()
v=w.Q
v===$&&A.f()
v.p()
v=w.cy
v===$&&A.f()
v.p()
w.geT().W(0,w.gagV())
w.a.toString
w.b48()},
A(d){var w,v,u,t=this,s=null
t.a.toString
w=t.geT().a
v=t.a.y
u=new B.aMi(v,t.f,D.v,!1,w,s,s)
return A.w0(D.iI,A.cK(D.ck,u,D.G,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,t.gbyo(),t.gbyq(),t.gbys(),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,!1,new A.v(0,-0.005)),t.r,s,t.gbE2(),s,s,s,t.gbE4(),s)}}
B.aMi.prototype={
A(d){var w=this,v=A.brC(D.aO,A.Lb(w.w,new A.h6(w.c,w.d),null,null,w.r,!0),1/0,1/0,0,0)
return A.pl(v,w.e,null)}}
B.ahy.prototype={
R(){return"_GestureType."+this.b}}
B.ai0.prototype={
bg(){this.bU()
this.bT()
this.fU()},
p(){var w=this,v=w.bP$
if(v!=null)v.W(0,w.gfL())
w.bP$=null
w.a5()}}
B.aKk.prototype={
a89(d){return!0},
eX(d,e){return new A.iR(D.WE,x.cF)},
XK(d){return!1}}
B.brO.prototype={
b7q(d){var w,v,u=d.length
if(u===0)u=null
else{w=J.iw(u,x.S)
for(v=0;v<u;++v)w[v]=v
u=this.ai8(w)}this.b!==$&&A.c_()
this.b=u},
aoS(d,e){var w,v=this.a
if(e.length!==v.length)return!1
for(w=0;w<e.length;++w)if(!e[w].u(0,v[w]))return!1
return!0},
KM(d){return this.c.bm(0,d,new B.brT(this,d))},
c3i(d,e){var w=A.a([],x.t),v=this.b
v===$&&A.f()
if(v!=null)new B.brS(this,new B.brR(e,d),w).$1(v)
D.c.ew(w)
return w},
ami(d){var w=A.a([],x.t),v=this.b
v===$&&A.f()
if(v!=null)new B.brQ(this,d,w).$1(v)
D.c.ew(w)
return w},
aTT(d){var w,v={}
v.a=null
v.b=1/0
w=this.b
w===$&&A.f()
if(w!=null)new B.brW(v,this,new B.brV(d)).$1(w)
return v.a},
ai8(d){var w,v,u,t,s=this,r=null,q=s.a,p=q[D.c.gN(d)]
for(w=A.c3(d,1,r,A.a0(d).c),v=w.$ti,w=new A.bi(w,w.gD(0),v.i("bi<at.E>")),v=v.i("at.E");w.t();){u=w.d
p=p.jM(q[u==null?v.a(u):u])}if(d.length<=8)return new B.a1z(p,r,r,d)
D.c.b9(d,new B.brP(s,p.c-p.a>p.d-p.b))
t=d.length/2|0
return new B.a1z(p,s.ai8(D.c.dV(d,0,t)),s.ai8(D.c.ff(d,t)),r)}}
B.a1z.prototype={}
B.brX.prototype={
caj(d){var w=this,v=w.b
v.a6(0)
v.SK(v,new A.aa(d,new B.brY(),A.a0(d).i("aa<1,aV<o,fN>>")))
v=w.c
v.cY(v,new B.brZ(w))
v=w.d
v.cY(v,new B.bs_(w))}}
B.uw.prototype={
u(d,e){var w=this
if(e==null)return!1
return e instanceof B.uw&&w.a.u(0,e.a)&&w.b.u(0,e.b)&&w.c===e.c&&w.d===e.d&&w.e===e.e&&w.f===e.f&&w.r===e.r},
gG(d){var w=this
return A.aP(w.a,w.b,w.c,w.d,w.e,w.f,w.r,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.ahw.prototype={
K(){return new B.ahx(A.a([],x.hV))},
ty(d,e){return this.c.$2(d,e)}}
B.ahx.prototype={
p(){var w,v,u
for(w=this.d,v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u)w[u].p()
this.a5()},
bBo(d){this.d.push(d)
return d},
A(d){return this.a.ty(d,this.gbBn())}}
B.aae.prototype={
K(){return new B.aOg(A.au(x.ik))},
c69(d,e,f){return this.c.$3(d,e,f)}}
B.aOg.prototype={
A(d){var w=null,v=new A.e5(new B.cqu(this),w),u=this.a
return A.vK(!1,!0,v,w,w,w,w,!0,w,u.d,w,new B.cqv(this),w,w)}}
B.a_f.prototype={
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
e.d=s}r=e.e=D.m.jX(w+s-1,s)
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
w=new B.bRv(s,d,e)
v=t.d
if(v===0||!isFinite(e.a)||!isFinite(e.b)){w.$2(0,d.length)
return s.b}u=new B.bRu(t,e)
new B.bRw(s,t,w,u).$4(1,0,v*t.e,u.$1(1))
return s.b},
c5m(d,e){return this.aTU(d,e,1/0)},
c5n(d,e){var w,v=d.length
if(v===0)return null
w=e.b
if(w>this.b)return 0
if(w<this.c)return v-1
v=this.c5m(d,e)
return v==null?0:v}}
B.bRs.prototype={
gD(d){return this.c.length},
aRA(d){var w,v,u,t,s,r,q,p,o=this
for(w=o.c,v=w.length-1,u=d.c,t=d.a;v>=0;--v){s=w[v]
r=s.c.a.deref()
if(r===d&&s.a.a===u.length){D.c.iE(w,v)
w.push(s)
return s.a}if(r==null||s.b===t)o.d=o.d-(128+D.c.iE(w,v).a.f.byteLength)}q=new Float64Array(0)
p=new B.a_f(u.length,q)
p.b7E(u,131072)
u=p.f.byteLength
if(128+u>262144)return p
for(;;){if(!(w.length>=4||o.d+(128+p.f.byteLength)>262144))break
o.d=o.d-(128+D.c.iE(w,0).a.f.byteLength)}w.push(new A.aQA(p,t,new A.o9(new ($.GU())(d),x.gT)))
o.d=o.d+(128+p.f.byteLength)
return p},
Ez(d){D.c.cY(this.c,new B.bRt(this,d))}}
B.btF.prototype={
c47(d,e){var w,v,u,t,s,r,q=this,p=q.c,o=p.H(0,e)
if(o!=null){p.m(0,e,o)
return o}w=q.aAF(e)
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
c3j(d){var w=this.c
w.cY(w,new B.btG(this,d))},
aAF(d){return new A.ja(this.bo2(d),x.kK)},
bo2(d){return function(){var w=d
var v=0,u=1,t=[],s,r,q,p,o,n,m,l
return function $async$aAF(e,f,g){if(f===1){t.push(g)
v=u}for(;;)switch(v){case 0:s=w.b,r=s.length,q=w.c,p=0,o=0
case 2:if(!(o<=r)){v=4
break}if(o<r&&s.charCodeAt(o)!==10){v=3
break}v=p<o?5:6
break
case 5:n=D.b.q(D.b.Z(s,p,o))
v=n.length!==0?7:8
break
case 7:m=B.Y0(q,o,p)
l=w.arz(p)
l=l==null?null:l.f
v=9
return e.b=new A.aQn(m,l==null?C.mC:l,n),1
case 9:case 8:case 6:p=o+1
case 3:++o
v=2
break
case 4:return 0
case 1:return e.c=t.at(-1),3}}}}}
B.Ll.prototype={
K(){return new B.aWd()}}
B.aWd.prototype={
A(d){$.aJ.p1$.push(new B.dwj(this,d))
return new A.IO(this.d==null,this.a.c,null)}}
B.a7R.prototype={
aaA(d){var w=d.gav(),v=this.a
v=A.wk(w.fe(new A.v(v.a,v.b)),w.fe(new A.v(v.c,v.d)))
return v}}
B.aa5.prototype={
R(){return"PdfFitMode."+this.b}}
B.btg.prototype={}
B.btf.prototype={}
B.XY.prototype={
gD(d){return this.b-this.a+1},
gc73(){return A.dQA(this.b-this.a+1,new B.btl(this),x.S)},
u(d,e){var w
if(e==null)return!1
if(this!==e)w=e instanceof B.XY&&e.a===this.a&&e.b===this.b
else w=!0
return w},
gG(d){return A.aP(this.a,this.b,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
n(d){var w=this.a,v=this.b,u=""+w
return"PdfPageRange("+(w===v?u:u+"-"+v)+")"}}
B.bsU.prototype={
R(){return"PdfCrossAxisAlignment."+this.b}}
B.aCE.prototype={
aj(b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=b1.d,a0=b1.a,a1=b1.b,a2=e.a,a3=a2===D.B,a4=new B.bEW(a3),a5=new B.bEX(a3),a6=e.c,a7=e.bzq(a0,e.aGe(a0,a1,a4,a5,C.zq,a6)),a8=a6*a7,a9=e.b*a7,b0=e.aGe(a0,a1,a4,a5,C.zq,a8)
a6=A.a([],x.fh)
for(w=0;w<a0.length;++w){v=a0[w]
v=v.gde(v)
u=b0[w]
t=a0[w]
a6.push(new A.ao(v*u,t.gbd(t)*b0[w]))}for(v=a6.length,s=0,r=0;r<a6.length;a6.length===v||(0,A.I)(a6),++r){q=a6[r]
s=Math.max(s,A.mi(a4.$2(q.a,q.b)))}v=a1.a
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
m.push(a3?new A.ae(i,f,i+u,f+t):new A.ae(f,i,f+u,i+t))
if(d)l+=g
else{l+=h
if(w<a6.length-1)l+=a9}}if(!d)l+=a8
a6=s+v
return new B.XX(m,a3?new A.ao(a6,l):new A.ao(l,a6),a8,C.zq,a2)},
bzq(d,e){var w,v,u,t,s,r
for(w=1,v=-1,u=0;u<d.length;++u){t=d[u]
t=t.gde(t)
s=d[u]
r=t*s.gbd(s)
if(r>v){w=e[u]
v=r}}return w},
aGe(d,e,f,g,h,i){var w,v,u,t,s,r,q
switch(h.a){case 3:case 2:return A.di(d.length,1,!1,x.i)
case 1:w=f.$2(e.a,e.b)-i*2
if(w<=0)return A.di(d.length,1,!1,x.i)
v=A.a([],x.u)
for(u=d.length,t=0;t<d.length;d.length===u||(0,A.I)(d),++t){s=d[t]
v.push(w/f.$2(s.gde(s),s.gbd(s)))}return v
case 0:v=e.a
u=e.b
r=i*2
w=f.$2(v,u)-r
q=g.$2(v,u)-r
if(w<=0||q<=0)return A.di(d.length,1,!1,x.i)
v=A.a([],x.u)
for(u=d.length,t=0;t<d.length;d.length===u||(0,A.I)(d),++t){s=d[t]
v.push(Math.min(w/f.$2(s.gde(s),s.gbd(s)),q/g.$2(s.gde(s),s.gbd(s))))}return v}},
u(d,e){var w,v=this
if(e==null)return!1
if(v!==e){w=!1
if(e instanceof B.aCE)if(e.a===v.a)if(e.b===v.b)w=e.c===v.c}else w=!0
return w},
gG(d){return A.aP(this.a,this.b,this.c,C.zq,C.dnR,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.aa6.prototype={
aWh(d,e,f){var w,v=this,u=null
if(v.y)return u
if(d<0)throw A.y(A.he(d,"bytes",u))
w=!e
if(w&&d>v.aam(f))return u
v.aAO(d,f)
if(v.y)return u
if(w&&v.b+v.e+d>v.a)return u
v.e+=d
if(f)v.f+=d
v.aHA()
return new B.bt5(v,f,d)},
cbh(d,e){return this.aWh(d,e,!1)},
aam(d){var w=this,v=w.b,u=w.c,t=d?w.d:0
return Math.max(0,w.a-(v+w.e)+(v-u-t))},
ca1(){return this.aam(!1)},
YC(d,e){if(d.c)this.c+=e
else if(d.d)this.d+=e},
aAO(d,e){var w,v,u,t,s,r,q,p,o,n=this,m=n.a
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
v.push(o)}n.bCC(v)},
boC(d){return this.aAO(d,!1)},
bCC(d){var w,v,u,t,s,r,q,p=null,o=null
for(t=d.length,s=0;s<d.length;d.length===t||(0,A.I)(d),++s){w=d[s]
try{w.bDw()}catch(r){v=A.a1(r)
u=A.ak(r)
if(p==null)p=v
if(o==null)o=u}}if(p!=null){t=p
q=o
q.toString
A.m3(t,q)}},
aHA(){var w=this,v=w.b+w.e
if(v>w.r)w.r=v},
ajm(){var w=this
if(w.x||w.y)return
w.x=!0
A.jF(new B.bt4(w))},
p(){this.y=!0
this.ex()}}
B.bt5.prototype={
bWr(d,e,f,g,h){var w,v
if(h<0||h>this.c)throw A.y(A.he(h,"retainedBytes",null))
w=this.a
if(w==null)throw A.y(A.aS("Image reservation has already been released"))
this.p()
if(!f&&w.b+w.e+h>w.a)return null
v=new B.aa7(w,g,f,!0,h)
w.w.E(0,v)
w.b+=h
w.YC(v,h)
w.aHA()
return v},
p(){var w,v=this,u=v.a
if(u==null)return
v.a=null
w=v.c
u.e=u.e-w
if(v.b)u.f-=w
u.ajm()}}
B.aa7.prototype={
aaD(d,e){var w,v,u,t=this,s=t.a
if(s==null)return
w=e==null?t.c:e
v=t.c
if(w!==v||d!==t.d){if(!(v&&!w))u=t.d&&!d&&!w
else u=!0
v=t.e
s.YC(t,-v)
t.c=w
t.d=d
s.YC(t,v)
if(u)s.ajm()}v=s.w
v.H(0,t)
v.E(0,t)
if(e===!1)s.boC(0)},
cb6(d){return this.aaD(d,null)},
p(){var w,v=this,u=v.a
if(u==null)return
v.a=null
u.w.H(0,v)
w=v.e
u.b=u.b-w
u.YC(v,-w)
u.ajm()},
bDw(){return this.b.$0()}}
B.azE.prototype={}
B.z8.prototype={
an(){var w,v,u,t,s=this.a
B.ecs(s.gmB()?s:null)
s=this.k2
w=A.G(s,x.cj)
v=w.length
u=0
for(;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u]
if(D.c.k(s,t))t.$0()}},
asW(d,e,f,g,h){var w,v,u,t=this
if(t.ax)return
t.aHJ()
w=t.e
if(w!=null)w.T(0)
t.y=null
v=t.x
w=!1
if(t.fx==null)if(v!=null)w=B.eFH(v.a,d)
if(w){t.as=h
w=new B.aS1(v.a,!0,v.c,h,g)
t.x=w
if(t.z!=null)t.z=w
return}u=new B.aS1(d,!0,f,h,g)
t.y=u
t.e=A.cB(D.jI,new B.cqs(t,u))},
b0Q(d,e){return this.asW(d,!0,!0,null,e)},
bei(d){var w,v=this
v.bgG()
v.z=v.y=null
v.x=d
v.fx=null
v.dy=!1
v.r=new B.wK(0,null,P.rl,A.N(v).i("wK<z8.T>"))
v.w=C.PZ
v.Q=0
v.as=d.d
v.id.a6(0)
v.ch=v.ay=null
if(B.ezI(d.a)){v.a34()
return}w=v.f
v.a3M(d,w,!1).bZ(new B.cqn(v,w))},
aj_(d,e){var w=this,v=!d
w.axv(v)
w.r=new B.wK(0,null,P.rl,A.N(w).i("wK<z8.T>"))
w.w=C.PZ
w.id.a6(0)
w.ch=w.ay=null
w.dy=w.cy=!1
w.x=w.fx=null
if(v)w.y=null
w.z=null
w.Q=0
if(e)w.an()},
aI7(d){return this.aj_(!1,d)},
bJS(d){return this.aj_(d,!0)},
a34(){return this.aj_(!1,!0)},
axv(d){var w,v=this
if(d){w=v.e
if(w!=null)w.T(0)}v.k1.dL(0)
v.k1=new A.bC(new A.aT($.b9,x.D),x.h);++v.f},
bgG(){return this.axv(!0)},
a3M(d,e,f){return this.bOr(d,e,!1)},
bOr(d,e,f){var w=0,v=A.l(x.H),u=this,t
var $async$a3M=A.h(function(g,h){if(g===1)return A.i(h,v)
for(;;)switch(w){case 0:t=u.a
u.cy=(t.gmB()?t:null)!=null
t=t.gmB()?t:null
t=t==null?null:t.aWw(new B.cqp(u,e,!1,d),x.P)
w=2
return A.b(x.mj.b(t)?t:A.db(t,x.P),$async$a3M)
case 2:return A.j(null,v)}})
return A.k($async$a3M,v)},
aFu(d){var w,v,u,t=d.length,s=this.w
if(t!==s.length){this.aIq()
return null}w=this.as-1
if(w<0||w>=t)w=0
for(v=0;v<t;++v){u=D.m.a4(w+v,t)
if(!s[u])return d[u]}return null},
aHJ(){var w,v=this,u=v.a
u=u.gmB()?u:null
if(u==null)w=null
else{u=u.a.w
u.toString
w=u}u=v.go
if(w==u)return
if(u!=null)v.aI7(!1)
u=v.fy
if(u!=null)u.T(0)
v.go=w
if(w==null)u=null
else{u=w.y
u=new A.dW(u,u.$ti.i("dW<1>")).cP(new B.cqo(v))}v.fy=u},
aIq(){var w,v,u,t,s=this
if(s.y!=null){s.bJS(!0)
return}w=s.x
s.a34()
if(w!=null){v=w.a
u=w.c
t=w.d
s.asW(v,!0,u,w.e,t)}},
a8r(d){return this.c4u(d)},
c4u(d){var w=0,v=A.l(x.Q),u,t=this,s,r,q
var $async$a8r=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:s=t.k1
r=t.f
q=t.a
q=q.gmB()?q:null
s=q==null?null:q.aWw(new B.cqr(t,r,d,s.a),x.Q)
w=3
return A.b(x.hh.b(s)?s:A.db(s,x.Q),$async$a8r)
case 3:u=f
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$a8r,v)},
Mp(){var w=0,v=A.l(x.S),u,t=this,s
var $async$Mp=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=t.ay
w=s==null?3:4
break
case 3:w=5
return A.b(t.xg(t.r.gD(0)-1),$async$Mp)
case 5:u=e
w=1
break
case 4:w=s>0?6:7
break
case 6:--s
t.ay=s
w=8
return A.b(t.xg(s),$async$Mp)
case 8:u=e
w=1
break
case 7:u=-1
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$Mp,v)},
Fz(){var w=0,v=A.l(x.S),u,t=this,s
var $async$Fz=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=t.ay
w=s==null?3:4
break
case 3:w=5
return A.b(t.xg(0),$async$Fz)
case 5:u=e
w=1
break
case 4:++s
w=s<t.r.gD(0)?6:7
break
case 6:t.ay=s
w=8
return A.b(t.xg(s),$async$Fz)
case 8:u=e
w=1
break
case 7:u=-1
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$Fz,v)},
X5(d){var w=0,v=A.l(x.H),u=this
var $async$X5=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=2
return A.b(u.a2_(d),$async$X5)
case 2:return A.j(null,v)}})
return A.k($async$X5,v)},
a2_(d){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o,n,m,l,k
var $async$a2_=A.h(function(e,f){if(e===1)return A.i(f,v)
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
return A.b(B.ezQ(q,B.Y_(r,o,new A.ao(n.c-s,n.d-p)).nH(0,s,p),D.H,50),$async$a2_)
case 5:case 4:s=!0
if(!t.ax)if(m===t.f){s=t.ch
s=s==null?d!=null:s!==d}if(s){w=1
break}s=l.gmB()?l:null
if(s!=null){r=d.a
s.a.ajB(r.a)}B.ecs(l.gmB()?l:null)
t.an()
case 1:return A.j(u,v)}})
return A.k($async$a2_,v)},
aYh(d){var w,v,u,t,s
if(d<1||d>this.w.length)return null
w=d-1
v=this.r.aF0(w)
u=v.a
t=v.b
if(d>=1){s=this.w
w=d<=s.length&&s[w]}else w=!1
if(!w&&t.length===0)return null
return new A.ajM(u+t.length,u)},
xg(d){return this.aYN(d)},
aYN(d){var w=0,v=A.l(x.S),u,t=this
var $async$xg=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:if(d<0||d>=t.r.gD(0)){u=-1
w=1
break}t.ay=d
w=3
return A.b(t.X5(t.r.h(0,d)),$async$xg)
case 3:u=d
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$xg,v)},
c75(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.aYh(f.gc_())
if(h==null||h.b===h.a)return
w=j.a
v=w.gmB()?w:i
if(v==null)u=i
else{v=v.a.a
v.toString
v=v.f.ch
u=v}if(u==null)u=A.bI(127,C.Gz.J()>>>16&255,C.Gz.J()>>>8&255,C.Gz.J()&255)
w=w.gmB()?w:i
if(w==null)t=i
else{w=w.a.a
w.toString
w=w.f.CW
t=w}if(t==null)t=A.bI(127,C.QL.J()>>>16&255,C.QL.J()>>>8&255,C.QL.J()&255)
for(w=j.r.AF(0,h.b,h.a),v=w.$ti,w=new A.bi(w,w.gD(0),v.i("bi<at.E>")),s=e.a,r=e.c-s,q=e.b,p=e.d-q,v=v.i("at.E");w.t();){o=w.d
if(o==null)o=v.a(o)
for(n=o.a,m=o.b,m=[B.Y0(n.c,o.c,m)],l=0;l<1;++l){n=B.Y_(m[l],f,new A.ao(r,p))
$.aH()
k=new A.dd(D.b3,D.aX,D.b9,D.ba,D.b7)
k.r=(o.u(0,j.ch)?t:u).gB(0)
d.di(new A.ae(n.a+s,n.b+q,n.c+s,n.d+q),k)}}},
af(d,e){this.k2.push(e)
return new B.cqq(this,e)},
W(d,e){return D.c.H(this.k2,e)}}
B.wK.prototype={
agT(d,e,f,g,h){var w,v,u,t=this,s=null
if(f-e===1)return new B.SQ(h,h.length,s,s,t.$ti.i("SQ<1>"))
w=D.m.ah(e+f,2)
if(g<w){v=d==null
u=t.agT(v?s:d.c,e,w,g,h)
v=v?s:d.d
return B.e6H(u,v,t.$ti.c)}v=d==null
u=v?s:d.c
return B.e6H(u,t.agT(v?s:d.d,w,f,g,h),t.$ti.c)},
aF0(d){var w,v,u,t,s=this,r=s.b,q=s.a,p=0,o=0
for(;;){w=r==null
if(!(!w&&q-p>1))break
v=D.m.ah(p+q,2)
u=r.c
if(d<v){q=v
r=u}else{w=u==null?null:u.b
o+=w==null?0:w
r=r.d
p=v}}t=w?null:r.a
if(t==null)t=P.rl
if(t.length!==0){s.c=t
s.d=o}return new A.aQh(o,t)},
gD(d){var w=this.b
w=w==null?null:w.b
return w==null?0:w},
sD(d,e){A.aF(A.bM("Search results are read-only."))},
h(d,e){var w,v,u,t,s,r=this,q=e-r.d
if(q>=0&&q<r.c.length)return r.c[q]
w=r.gD(0)
A.ax7(e,w,r,null,null)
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
return A.c3(v,u,t,A.a0(v).c)}return w.b1V(w,e,f)},
gS(d){return new A.o8(this.ah1().a())},
ah1(){return new A.ja(this.bzg(),this.$ti.i("ja<1>"))},
bzg(){var w=this
return function(){var v=0,u=2,t=[],s,r,q,p,o,n
return function $async$ah1(d,e,f){if(e===1){t.push(f)
v=u}for(;;)switch(v){case 0:n=w.b
if(n==null){v=1
break}s=A.a([n],w.$ti.i("q<SQ<1>>"))
case 3:if(!(s.length!==0)){v=4
break}r=s.pop()
q=r.a
v=q!=null?5:7
break
case 5:v=8
return d.vG(q)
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
hQ(d,e){var w=this.ah1(),v=w.$ti.i("J.E")
if(e)w=A.G(w,v)
else{w=A.G(w,v)
w.$flags=1
w=w}return w},
bo(d){return this.hQ(0,!0)},
m(d,e,f){return A.aF(A.bM("Search results are read-only."))}}
B.SQ.prototype={
gmt(d){return this.b}}
B.aS1.prototype={}
B.E2.prototype={
R(){return"PdfVisibleRenderState."+this.b}}
B.aOq.prototype={
af(d,e){var w=this
if(w.Y$<=0)w.b=w.a.$0()
w.at7(0,e)},
eR(d){var w,v,u=this
if(u.Y$<=0)return
w=$.ey
if(w.p4$===D.mG){if(u.c)return
u.c=!0
w.p1$.push(new B.csA(u))
return}v=u.a.$0()
if(v===u.b)return
u.b=v
u.an()}}
B.B2.prototype={
gDi(){var w=this.c
return w===$?this.c=new B.aOq(new B.btH(this),C.Rv,$.aD()):w},
aGI(d){var w=this,v=w.a
if(v!=null)v.ge6().W(0,w.gaGJ())
w.a=d
if(d!=null)d.ge6().af(0,w.gaGJ())
w.gDi().eR(0)},
bGe(){var w,v,u
for(w=this.b,v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u)w[u].$0()},
gmB(){var w=this.a,v=null
if(w==null)w=v
else{w=w.w
if(w==null)w=v
else{w=w.Q
w===$&&A.f()}}return w!=null},
aWw(d,e){return this.a.a.c.F3().Wu(d,null,!0,e)},
af(d,e){return this.b.push(e)},
W(d,e){return D.c.H(this.b,e)},
uD(d){var w=this.a
w.toString
return B.Gd(w,null,D.H,d)},
aWO(){var w=this.a
w.toString
return B.e6T(w,D.H,!1,null)},
aWN(){var w=this.a
w.toString
return B.e6S(w,D.H,!1,null)},
ab2(d,e,f){return this.cc_(d,e,f)},
cc_(d,e,f){var w=0,v=A.l(x.H),u=this,t,s,r,q,p
var $async$ab2=A.h(function(g,h){if(g===1)return A.i(h,v)
for(;;)switch(w){case 0:q=u.a
p=q.as.l9(D.N).am(0,e).fq(0,f)
q=q.d
t=q.a
t.toString
t=B.cqB(t,e)
t.toString
q=q.a
q.toString
s=B.LQ(q,t)
t=s.a
q=s.b
r=u.a
r.toString
w=2
return A.b(B.cqG(r,new A.v(t+p.a,q+p.b),f,d),$async$ab2)
case 2:return A.j(null,v)}})
return A.k($async$ab2,v)}}
B.cq5.prototype={
a5F(d){var w=this.x.H(0,d)
if(w!=null)w.p()
w=this.y.H(0,d)
if(w!=null)w.p()},
am1(){var w,v,u,t
for(w=this.x,v=new A.fa(w,w.r,w.e);v.t();){u=v.d.b
if(u!=null)u.T(0)}for(v=this.y,u=new A.fa(v,v.r,v.e);u.t();){t=u.d.b
if(t!=null)t.T(0)}w.a6(0)
v.a6(0)},
gapw(){var w,v,u=this,t=u.d
t=A.ck(new A.bs(t,A.N(t).i("bs<1>")),x.S)
w=u.f
t.v(0,new A.bs(w,A.N(w).i("bs<1>")))
w=u.w
t.v(0,new A.bs(w,A.N(w).i("bs<1>")))
w=u.x
v=A.N(w).i("bt<1,2>")
t.v(0,new A.eL(new A.R(new A.bt(w,v),new B.cq8(),v.i("R<J.E>")),new B.cq9(),v.i("eL<J.E,o>")))
v=u.y
w=A.N(v).i("bt<1,2>")
t.v(0,new A.eL(new A.R(new A.bt(v,w),new B.cqa(),w.i("R<J.E>")),new B.cqb(),w.i("eL<J.E,o>")))
return t},
bTM(d,e){J.be(this.f.bm(0,d,new B.cq6()),e)},
bVa(d,e,f){var w=this.r
if(w.V(0,d))return!1
w.m(0,d,new A.aQf(f,e))
return!0},
Ab(){var w,v,u,t,s=this
s.Tc()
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
s.am1()},
aVi(d){return this.aHR(new B.cqc(d))},
aHR(d){var w,v,u,t,s=this,r=s.c,q=A.ck(new A.bs(r,A.N(r).i("bs<1>")),x.S),p=s.e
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
s.Td(v)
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
if(w!=null){for(t=J.cV(w),v=t.gS(w);v.t();)v.gC(v).T(0)
t.a6(w)}},
Td(d){return this.aOI(d,!0)},
Tc(){var w,v,u,t=this
t.a=!1
w=t.gapw()
w=A.G(w,A.N(w).c)
v=w.length
u=0
for(;u<w.length;w.length===v||(0,A.I)(w),++u)t.Td(w[u])
t.f.a6(0)},
cai(d){var w,v,u,t=this
t.Tc()
t.am1()
t.aHR(new B.cqh(t,d,new B.cqi()))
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
return}v=new B.cq7(A.n(e.gde(e))+"x"+A.n(e.gbd(e))+"/"+e.gm3().a)
u=s.c.h(0,d)
if(u!=null&&!v.$1(u))u.e=!0
t=s.e.h(0,d)
if(t!=null&&!v.$1(t))t.e=!0
s.a5F(d)},
c9u(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m
D.c.b9(d,new B.cqd(g))
w=new B.cqg()
v=this.c
u=this.e
t=new A.bp(v,A.N(v).i("bp<2>")).cf(0,0,new B.cqe(w))+new A.bp(u,A.N(u).i("bp<2>")).cf(0,0,new B.cqf(w))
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
B.akB.prototype={
gao9(){var w=this.b
w=w==null?null:w.b!=null
return w===!0},
c90(d){var w=this.b
if(w!=null)w.T(0)
w=++this.a
if(w<3&&d!=null)this.b=A.cB(A.cy(0,0,w===1?250:1000,0,0),d)},
p(){var w=this.b
return w==null?null:w.T(0)}}
B.aOf.prototype={}
B.a2J.prototype={
R(){return"_VisiblePageImageKind."+this.b}}
B.SV.prototype={}
B.cpH.prototype={}
B.q5.prototype={
p(){var w=this.c
if(w!=null)w.p()
this.a.p()}}
B.LO.prototype={}
B.c2x.prototype={
aP1(){var w=this.b
this.b=null
if(w!=null)w.dL(0)},
bW7(){var w,v,u
for(w=this.d,v=new A.fa(w,w.r,w.e);v.t();){u=v.d.b
if(u!=null)u.T(0)}w.a6(0)}}
B.bt6.prototype={}
B.cq4.prototype={
aSh(d){return new A.ja(this.c2t(d),x.mr)},
c2t(d){var w=this
return function(){var v=d
var u=0,t=1,s=[],r,q,p
return function $async$aSh(e,f,g){if(f===1){s.push(g)
u=t}for(;;)switch(u){case 0:q=w.a
p=A.N(q).i("bp<2>")
q=A.G(new A.bp(q,p),p.i("J.E"))
p=A.a0(q).i("ee<1>")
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
B.aOd.prototype={
dF(d){return this.f!==d.f}}
B.a0z.prototype={
aL(d,e){return this.b.$2(d,e)},
cJ(d){return!0},
KF(d){var w=this.c
if(w==null)return!1
return w.$1(d)}}
B.bXP.prototype={
gahi(){var w,v=this.b
if(v===$){w=x.S
v=this.b=new B.brX(new B.bXQ(this),A.H(w,x.jy),A.H(w,x.jM),A.H(w,x.ll))}return v},
ca2(){var w,v=this
v.c=D.a3
v.e=v.d=null
w=v.gahi()
w.b.a6(0)
w.c.a6(0)
w.d.a6(0)}}
B.aOp.prototype={
sB(d,e){this.cc(0,B.z9(this.ax,e,null,!1))},
an(){if(this.ay){this.ch=!0
return}this.ac2()},
aVV(d){var w=this
w.ay=!0
try{d.$0()}finally{w.ay=!1}if(!w.ch)return
w.ch=!1
A.I6(new B.csz(w),x.P)}}
B.a2x.prototype={
R(){return"_TextSelectionPart."+this.b}}
B.a2d.prototype={
R(){return"_SelectedTextVisitResult."+this.b}}
B.IX.prototype={
u(d,e){if(e==null)return!1
if(this===e)return!0
if(!(e instanceof B.IX))return!1
return this.a.u(0,e.a)&&this.b===e.b},
as1(d,e){var w=this.a.a,v=e.a.a
if(w!==v)return w<v
return this.b<e.b},
as0(d,e){var w=this.a.a,v=e.a.a
if(w!==v)return w<v
return this.b<=e.b},
gG(d){return this.a.gG(0)^D.m.gG(this.b)},
n(d){return C.f2Z.n(0)+"(text: "+this.a.n(0)+", index: "+this.b+")"}}
B.ne.prototype={
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
if(!(e instanceof B.ne))return!1
return w.a.u(0,e.a)&&w.b===e.b&&w.c===e.c&&w.d.u(0,e.d)&&w.e===e.e},
gG(d){var w=this,v=w.a
return(A.aP(v.a,v.b,v.c,v.d,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)^A.h_(w.b)^A.h_(w.c)^w.d.gG(0)^D.m.gG(w.e))>>>0}}
B.azF.prototype={
R(){return"PdfTextSelectionAnchorType."+this.b}}
B.XX.prototype={
gaQC(){return this.e},
gasT(){var w,v=this,u=v.r
if(u===$){w=v.bgn()
v.r!==$&&A.ba()
v.r=w
u=w}return u},
bgn(){var w,v,u,t,s,r=this.gaQC()===D.B,q=A.a([],x.bG)
for(w=this.a,v=null,u=0;u<w.length;++u){t=w[u]
if(v!=null)if(r)s=t.b<v.d&&t.d>v.b
else s=t.a<v.c&&t.c>v.a
else s=!1
if(s){q[q.length-1]=new B.XY(D.c.gal(q).a,u+1)
v=v.jM(t)
continue}s=u+1
q.push(new B.XY(s,s))
v=t}return q},
gb0H(){var w,v,u,t,s,r=this,q=r.w
if(q===$){w=A.a([],x.oR)
for(v=r.gasT(),u=v.length,t=x.mW,s=0;s<v.length;v.length===u||(0,A.I)(v),++s)w.push(v[s].gc73().dJ(0,new B.bth(r),t).j9(0,new B.bti()))
r.w!==$&&A.ba()
r.w=w
q=w}return q},
b0I(d){var w,v,u,t,s
if(d<1||d>this.a.length)return-1
w=this.gasT()
v=w.length-1
for(u=0;u<=v;){t=D.m.hX(u+v,1)
s=w[t]
if(d<s.a)v=t-1
else if(d>s.b)u=t+1
else return t}return-1},
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
if(!(e instanceof B.XX))return!1
return A.fm(w.a,e.a)&&w.b.u(0,e.b)&&w.c===e.c&&w.d===e.d&&w.e===e.e&&A.fm(null,null)},
gG(d){var w=this,v=A.e1(w.a)
return A.aP(v,w.b,w.c,w.d,w.e,null,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.azA.prototype={
u(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof B.azA&&e.a===this.a&&e.b.u(0,this.b)},
gG(d){var w=this.b
return(A.h_(this.a)^D.l.gG(w.a)^D.l.gG(w.b))>>>0}}
B.Y1.prototype={
K(){var w=null,v=x.S
return new B.aj9(new B.c2x(A.au(v),A.H(v,x.eb)),new A.c8(w,x.at),C.c_s,B.e6P(),B.e6P(),A.D_(w,w,x.md),new B.bRs(A.a([],x.m0)),new B.btF(new A.qC(x.fO)),A.H(v,x.hh),A.au(x.ez),D.Z,C.l1,C.l1,C.amR,D.N,D.W,new B.cq4(A.H(x.K,x.m8)),D.N,C.l1,w,w)}}
B.aj9.prototype={
ge6(){var w,v,u=this,t=u.e
if(t===$){w=A.iO()
v=$.aD()
u.e!==$&&A.ba()
t=u.e=new B.aOp(u,w,v)}return t},
gahj(){var w=this.k2
return w===$?this.k2=B.e2m(9007199254740991):w},
gkr(){var w=this.a.f.y1
return w==null?this.gahj():w},
gGK(){var w=this.ok
return w===$?this.ok=new B.bXP(this,D.a3):w},
a2(){var w,v=this,u=null
v.a7()
v.k3=v.gkr().a
v.gkr().af(0,B.cre(v))
$.yl.gte().af(0,v.gaG0())
w=$.e6Z+1
$.e6Z=w
v.pC!==$&&A.c_()
v.pC=w
B.a3x()
w=A.cu(u,D.H,u,1,u,v)
v.f!==$&&A.c_()
v.f=w
v.SD(u)
v.bRt()
v.aMM()
v.bS9()
v.aiH()},
gai7(){this.a.toString
return 4294967295},
b2(d){var w,v,u,t=this
t.be(d)
if(!t.z){w=t.a.f.c.u(0,d.f.c)
w=!w}else w=!0
t.z=w
w=t.a
v=d.f
u=v.y1
if(w.f.y1!=u){w=u==null?t.gahj():u
w.W(0,B.cre(t))
t.k3=t.gkr().a
t.k4=!1
t.gkr().af(0,B.cre(t))
t.id.Ab()
t.k1.Ab()}t.a.toString
t.SD(d)
w=t.a
if(!J.A(w.f.Y,v.Y))t.aMM()
t.a.toString
w=t.d
if(w!=null)w.gDi().eR(0)},
bRt(){var w,v=this,u=v.a1
if(u!=null)u.a=null
v.a.toString
u=new B.cri()
v.a1=u
w=v.d
if(w!=null)u.a=w},
aMM(){var w,v=this,u=v.bb
if(u!=null)u.a=null
u=v.a.f.Y
if(u==null)u=C.dox
u=new B.btL(u.a,0.1,!0,null,u.d)
v.bb=u
w=v.d
if(w!=null)u.a=w},
bS9(){this.a.toString
this.b_=new B.btN()},
SD(d){return this.bTa(d)},
bTa(d){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o
var $async$SD=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:o=t.a
if(o.u(0,d)){w=1
break}s=d==null
r=s?null:d.c.b
w=J.A(r,o.c.b)?3:5
break
case 3:o=t.a.f
r=s?null:d.f
q=!0
if(r!=null)if(r.b.u(0,o.b))if(r.c.u(0,o.c))if(r.f===o.f)if(r.at===o.at)if(J.A(r.ch,o.ch))if(J.A(r.CW,o.CW))if(C.tD.u(0,C.tD))if(r.k1===o.k1)if(r.rx===o.rx)if(r.x2===o.x2)if(r.y2===o.y2)if(r.bv===o.bv){o=J.A(r.Y,o.Y)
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
o=s?null:C.vN
if(C.vN!==o){t.id.Ab()
t.k1.Ab()}}w=1
break
w=4
break
case 5:if(!s){o=d.c.F3()
o.b.H(0,t.gai_())
o.RD()}p=t.a.c
w=6
return A.b(B.a3x(),$async$SD)
case 6:if(t.c==null||!p.b.u(0,t.a.c.b)){w=1
break}o=t.a.c.F3()
o.af(0,t.gai_())
o.lZ(0)
case 4:t.a23()
case 1:return A.j(u,v)}})
return A.k($async$SD,v)},
a23(){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o,n,m
var $async$a23=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:n=t.a.c.F3().c
m=t.w
if(m!=null&&n===m){if(!J.A(t.ib,t.a.c.b)){t.ib=t.a.c.b
m=t.d
if(m!=null)m.gDi().eR(0)}w=1
break}++t.cy
s=!1
if(n!=null)if(t.ax!=null){if(J.A(t.ib,t.a.c.b))if(t.w!=null){m=x.l6.a($.b9.h(0,$.eij()))
m=m==null?null:m.a.deref()
r=t.w
r=m==null?r==null:m===r
m=r}else m=s
else m=s
s=m}if(s){m=t.ax
m.toString
q=t.GU(n,m)}else q=null
t.aL2(!1,n)
t.ay=q
p=t.a.c.F3()
o=p.c
if(o==null){if(t.c!=null)t.l(new B.cru())
t.aFE()
if(p.d!=null)t.Ik(!1)
w=1
break}t.w=o
t.ib=t.a.c.b
m=B.e2p(o)
t.p4=m
t.R8=new B.btn(m,A.au(x.S))
m=t.d
if(m==null){m=t.a.d
t.d=m}m.aGI(t)
t.ge6().af(0,t.gaFV())
m=o.y
t.dy=new A.dW(m,m.$ti.i("dW<1>")).cP(t.gbDj())
m=t.a1
if(m!=null){r=t.d
r.toString
m.a=r}m=t.bb
if(m!=null){r=t.d
r.toString
m.a=r}t.bRj()
if(t.c!=null)t.l(new B.crv())
t.aFE()
t.vb()
case 1:return A.j(u,v)}})
return A.k($async$a23,v)},
aL2(d,e){var w,v,u,t=this
t.y=t.x=null
t.z=!0
w=t.dy
if(w!=null)w.T(0)
t.dy=null
t.bje()
w=t.ry
if(w!=null)w.T(0)
t.ry=null
t.bIq()
if(d){w=t.id
w.Tc()
v=t.k1
v.Tc()
w.Ab()
v.Ab()}else t.bJp(e)
t.es=null
t.gGK().ca2()
w=t.R8
if(w!=null){u=w.a
w.a=null
if(u!=null)u.aI1(w.b,D.asO)
w.b=A.au(x.S)}t.p4=t.RG=t.R8=null
w=t.p3
w.c.a6(0)
w.d=0
w=t.p2
D.c.a6(w.c)
w.d=0
t.rx.a6(0)
if(d){t.xr=null
t.y1.a6(0)}else B.cs0(t,!1)
w=t.CW
w.c.a6(0)
w.bW7()
w.aP1()
w.a=!1
t.P=t.ax=t.ay=null
t.ch=!1
t.ge6().W(0,t.gaFV())
w=t.d
if(w!=null)w.aGI(null)
t.w=null},
bP1(d){return this.aL2(d,null)},
bJp(d){var w,v,u,t=this
t.k1.Ab()
w=t.w
v=!0
if(d!=null)if(w!=null)if(J.A(t.ib,t.a.c.b)){v=d.Q
v===$&&A.f()
v=v.length
u=w.Q
u===$&&A.f()
u=v!==u.length
v=u}if(v){t.id.Ab()
return}t.id.cai(d)},
vb(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g
var $async$vb=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:i=r.w
h=new B.crq(r,r.cx,i)
if(i==null||!h.$0()){w=1
break}o=i.Q
o===$&&A.f()
w=o.length!==0?3:4
break
case 3:w=5
return A.b($.aJ.gU8(),$async$vb)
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
m=o.i("R<J.E>")
l=A.G(new A.R(new A.R(A.a([n-1,n,n+1],x.t),new B.crm(i),o),new B.crn(i),m),m.i("J.E"))
q=l
w=J.aq(q)!==0?7:8
break
case 7:t=10
w=13
return A.b(B.bt1(i,q),$async$vb)
case 13:t=2
w=12
break
case 10:t=9
g=s.pop()
p=A.a1(g)
A.GM().$1("PdfViewer: Priority page loading failed: "+A.n(p))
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
j.jW(0)
o=r.ay
if(o==null)o=r.a.r
n=r.GU(i,o)
w=15
return A.b(i.c4q(r.w,new B.cro(h,j),n),$async$vb)
case 15:if(!h.$0()){w=1
break}h=i.Q
h===$&&A.f()
w=D.c.cG(h,new B.crp())?16:17
break
case 16:w=18
return A.b(r.Ik(!0),$async$vb)
case 18:case 17:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$vb,v)},
aFE(){if(this.a.f.k4!=null)A.I6(new B.crt(this),x.H)},
p(){var w,v=this
v.gkr().W(0,B.cre(v))
$.yl.gte().W(0,v.gaG0())
$.dyX.H(0,v)
w=v.a.c.F3()
w.b.H(0,v.gai_())
w.RD()
v.bP1(!0)
w=v.gahj()
w.y=!0
w.ex()
w=v.bN
if(w!=null){w.x.el$.H(0,w)
w.acm()}w=v.a1
if(w!=null)w.a=null
w=v.bb
if(w!=null)w.a=null
w=v.f
w===$&&A.f()
w.p()
w=v.ge6()
w.a1$=$.aD()
w.Y$=0
v.b6_()},
bEi(){return B.jT(this,!1)},
bDT(){var w=this
B.dSP(w)
if(w.cX)B.e6R(w)
w.a.toString
B.jT(w,!1)},
bRj(){this.a.toString
return},
bje(){var w=this.fr
if(w!=null){w=w.b
if(w!=null)w.T(0)}this.fx=this.fr=null},
bDk(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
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
m.Td(k)
n.Td(k)
j=l.b
i=j instanceof B.XZ&&!j.b
m.aTD(k,i?j.a:null)
n.aTD(k,i?j.a:null)
h=d.gGK()
g=h.gahi()
g.c.H(0,k)
g.d.H(0,k)
g=h.e
if((g==null?null:g.gc_())===k){h.d=h.e=null
h.c=D.a3}h=d.p4
if(h!=null)h.Ez(k)
p.Ez(k)
o.c3j(k)}q=d.x1
if(q!=null&&d.x2!=null){q=q.a.a
p=d.x2.a.a
f=Math.min(q,p)
e=Math.max(q,p)
if(!(e>w.Q.length)?new A.bs(s,r.i("bs<1>")).aO(0,new B.crw(f,e)):v)B.cs0(d,!1)}B.jT(d,!1)}else if(a0 instanceof B.Pq)d.Ik(!0)},
Ik(d){return this.bCB(d)},
bCB(d){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o,n,m,l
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
case 3:w=!t.aE9()&&!t.gaDT()?5:6
break
case 5:m=s.b
w=7
return A.b((m==null?s.b=new A.bC(new A.aT($.b9,x.D),x.h):m).a,$async$Ik)
case 7:case 6:if(t.c!=null?q!==t.w:r){w=1
break}if(t.gaDT())l.a=!1
case 4:A.I6(new B.crs(l,t,q,p,o.b),x.P)
case 1:return A.j(u,v)}})
return A.k($async$Ik,v)},
aE9(){var w,v=this,u=v.w
if(u==null)return!1
w=v.ay
w=v.id.c.h(0,v.GU(u,w==null?v.a.r:w))
w=(w==null?null:w.e)===!1
if(!w)v.a.toString
return w},
gaDT(){var w,v=this,u=v.w,t=!0
if(B.eAh(v))if(u!=null){t=u.Q
t===$&&A.f()
t=t.length===0}if(t)return!1
t=v.ay
w=v.GU(u,t==null?v.a.r:t)
t=u.Q
t===$&&A.f()
if(!t[w-1].giQ()){t=v.CW.d.h(0,w)
t=(t==null?null:t.a>=3)===!0}else t=!1
return t},
ayJ(){var w=this.CW
if(w.b==null||!this.aE9())return
w.aP1()},
A(d){var w,v,u,t=this,s=null,r=t.a.c.F3(),q=r.d
if(q!=null){w=t.a
v=w.f
u=v.ap
if(u==null)u=B.ePw()
return A.r(s,u.$4(d,q,r.e,w.c),D.h,v.b,s,s,s,s,s,s,s,s,s,s)}if(t.w==null){q=t.a.f
w=q.ae
w=w==null?s:w.$3(d,r.r,r.w)
return A.r(s,w,D.h,q.b,s,s,s,s,s,s,s,s,s,s)}q=t.a.f
return A.r(s,new B.aae(B.eA0(t),new B.crR(t),C.BA,new B.acT(new B.crS(t),t.p1,s,x.p6),s),D.h,q.b,s,s,s,s,s,s,s,s,s,s)},
bgl(d,e){var w,v,u,t,s,r,q,p,o,n=this,m=n.Y
if(B.dPP(m))return D.N
w=n.x
w.toString
v=B.B1(d,e,0)
u=-m.a
w=w.b
t=w.a+m.c
s=-m.b
r=w.b+m.d
if(n.ez!=null)n.a.toString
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
adO(d,e,f){var w,v=this.as
v.toString
this.av1(v,d.a[0],e)
w=this.bgl(d,f)
if(w.u(0,D.N))return d
v=new A.cX(new Float64Array(16))
v.bR(d)
v.dQ(-w.a,-w.b,0,1)
return v},
adN(d,e){return this.adO(d,null,e)},
bRu(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this
if(d.b<=0)return
w=k.cy
v=k.bsf()
u=k.as
if(u==null)u=D.b_
t=k.x
s=k.at
s===$&&A.f()
r=new B.aag(u,t,s.a,s.c,s.d)
if(k.ch){u=k.ge6().a
s=k.as
s.toString
q=B.B1(u,s,0)}else q=D.cz
p=k.as
u=J.A(p,d)
o=!u
k.as=d
if(o)k.z=!0
n=k.bJo()
if(k.cH!=null){t=t==null?null:t.a.length
s=k.x
t=t!=(s==null?null:s.a.length)}else t=!1
if(t){t=k.f
t===$&&A.f()
t.aX(0)
k.cH=null}k.aiH()
k.go=k.b_.arr(k.at)
t=k.at
s=k.ge6()
k.YB(d,Math.max(t.a,s.a.a[0]))
t=k.x
m=k.at
l=new B.aag(d,t,m.a,m.c,m.d)
m=new B.crA(k,o,d,p)
if(!k.ch&&t!=null){k.ch=!0
s.aVV(new B.crB(k,d))
A.I6(new B.crC(k,w,m),x.P)}else if(n&&u)s.aVV(new B.crD(k,r,l,q,v))
else if(n||o)A.I6(new B.crE(k,w,r,l,q,v,n,o,m),x.P)
else if(v!=null&&k.ax!==v)k.ajB(v)},
axL(d){var w=this.x
if(d!=null)if(w!=null)this.a.toString
return},
ak2(){var w=this.fy,v=w.gaB()
if((v==null?null:v.gc29())===!0){w=w.gaB()
if(w!=null)w.b0X()}},
bK5(){var w,v,u,t,s,r=this,q=r.ay
if(q!=null)return q
w=null
try{u=r.a
t=u.r
w=t}catch(s){v=A.a1(s)
A.GM().$1("PdfViewer: Initial page calculation failed: "+A.n(v))
w=r.a.r}u=r.w
u.toString
return r.ay=r.GU(u,w)},
GU(d,e){var w=d.Q
w===$&&A.f()
w=w.length
return w===0?e:D.m.U(e,1,w)},
br8(d,e,f){var w,v,u,t,s,r,q,p
for(w=[d,d-1,d+1],v=w.length,u=e.a,t=f.a,s=f.b,r=0;r<v;++r){q=w[r]
if(q>=1&&q<=u.length){p=this.bCP(new A.v(t,s),e,q)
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
return new B.azA(u,B.bru(f.am(0,new A.v(r,t)),u,new A.ao(v.c-r,v.d-t)))}else return s},
bCP(d,e,f){var w,v,u,t,s=1/this.ge6().a.a[0]
for(w=d,v=D.N,u=0;u<500;++u){t=this.bxn(e,f,w)
if(t!=null)return new A.aQ3(t,v)
v=new A.v(v.a+s,v.b+0)
w=new A.v(w.a+s,w.b+0)}return null},
aii(){var w=this,v=w.b1
if(v!=null)v.T(0)
w.b1=null
w.bJ=!0
v=w.cu
if(v!=null)v.T(0)
w.a.toString
w.cX=!1},
bIq(){var w,v,u=this
B.aOn(u)
B.aja(u,!1)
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
ak1(){var w=this,v=w.b1
if(v!=null)v.T(0)
if(w.c==null)return
w.b1=A.cB(D.cM,new B.crz(w))},
ajB(d){var w=this,v=w.ax
if(v!==d){w.ax=d
if(w.a.f.R8!=null)A.I6(new B.cry(w),x.H)}},
bgm(d,e,f){var w,v,u,t,s,r,q,p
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
w=a5.ge6().a
v=a5.as
v.toString
u=B.B1(w,v,0)
t=a5.x
v=t.b
w=v.a
v=v.b
s=w>v
r=a5.Q
q=A.H(x.S,x.i)
for(p=a5.y.c3i(u,s),o=p.length,n=t.a,m=0;m<p.length;p.length===o||(0,A.I)(p),++m){l=p[m]
k=a5.bgm(n[l],u,s)
if(k>0)q.m(0,l+1,k)}if(q.a===0){w=a5.ax
return w==null?1:w}j=a5.ax
p=q.$ti
o=p.i("bt<1,2>")
i=o.i("eL<J.E,o>")
h=A.G(new A.eL(new A.R(new A.bt(q,o),new B.crj(),o.i("R<J.E>")),new B.crk(),i),i.i("J.E"))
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
return D.m.U(D.l.eN(d*n.length)+1,1,n.length)}if(j!=null){a0=q.h(0,j)
if((a0==null?0:a0)>=1){if(D.c.k(h,1)&&j!==1)return 1
if(D.c.k(h,n.length)&&j!==n.length)return n.length
return j}a1=new A.bs(q,p.i("bs<1>")).gN(0)
for(w=new A.bt(q,o).gS(0),a2=0;w.t();){a3=w.d
a4=a3.b
if(!(a4>a2))v=a4===a2&&Math.abs(j-a3.a)<Math.abs(j-a1)
else v=!0
if(v){a1=a3.a
a2=a4}}return a1}return new A.bt(q,o).j9(0,new B.crl()).a},
bz2(d,e){var w,v,u,t=d.length
if(t<=1)return!0
for(--t,w=0;w<t;){v=d[w];++w
u=d[w]
if(e){if(u.a<v.c-1)return!1}else if(u.b<v.d-1)return!1}return!0},
bJo(){var w,v,u,t,s,r=this,q=null,p=r.w
if(p==null){r.y=r.x=null
return!1}if(!r.z&&r.x!=null)return!1
w=r.a.f
p=p.Q
p===$&&A.f()
v=r.as
if(v==null)v=D.b_
u=w.c.aj(new B.btf(p,v,!1))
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
p=(p==null?q:p.aoS(0,u.a))===!0}else p=v}else p=v}else p=v}else p=v
if(p)return!1
r.x=u
p=u.a
v=x.mW
v=new B.brO(A.fH(p,v),A.H(v,x.f4))
v.b7q(p)
r.y=v
r.eo=null
r.eA=!1
r.Q=r.bz2(p,w.a>w.b)
return!0},
aiH(){var w,v,u,t,s=this,r=s.ax
if(r==null)r=s.P
w=s.bb
w.toString
v=s.as
if(v==null)v=D.b_
u=s.x
t=B.e6U(s)
s.a.toString
s.at=w.bVy(null,u,t,r,v)},
aBk(d,e,f){var w,v,u,t,s
if(f){for(w=this.go,v=w.length,u=0;u<v;++u){t=w[u]
if(t>d&&!(Math.abs(t-d)<0.01))return t}w=D.c.gal(w)
return w}else{for(w=this.go,s=w.length-1;s>=0;--s){t=w[s]
if(t<d&&!(Math.abs(t-d)<0.01))return t}w=D.c.gN(w)
return w}},
av1(d,e,f){var w,v,u,t,s,r,q,p,o,n=this
n.a.toString
if(B.dPP(D.W)){n.Y=D.W
return}w=D.W.aSy(n.x.b)
v=w.a*e
u=w.b*e
t=d.a
s=v<t?(t-v)/e:0
t=d.b
r=u<t?(t-u)/e:0
q=f==null?null:f
p=n.aKy(s,q)
o=n.aKz(r,q)
n.Y=D.W.ag(0,new A.O(p.a,o.a,p.b,o.b))},
YB(d,e){return this.av1(d,e,null)},
aKy(d,e){var w
A:{if(C.dof===e||C.amN===e||C.doj===e||C.amL===e){w=0
break A}if(C.doh===e||C.amO===e||C.dol===e||C.amM===e){w=1
break A}w=0.5
break A}return new A.X(d*w,d*(1-w))},
aKz(d,e){var w
A:{if(C.Rs===e||C.amN===e||C.doi===e||C.amO===e){w=0
break A}if(C.GW===e||C.amL===e||C.dog===e||C.amM===e){w=1
break A}w=0.5
break A}return new A.X(d*w,d*(1-w))},
bfp(d){var w,v,u=this,t=d.gav(),s=x.p,r=A.a([],s),q=A.a([],s),p=B.e6W(u)
u.a.toString
for(s=J.aj(u.y.KM(p));s.t();){w=s.gC(s)
v=u.x.a[w]
u.w.Q===$&&A.f()
if(B.aOk(u,v,t)!=null)u.a.toString}s=A.G(r,x.l9)
D.c.v(s,q)
return s},
bfq(b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=null,b0=b1.gav()
A.eB(b1,C.f30,x.kz)
w=x.p
v=A.a([],w)
u=a8.ge6().a
t=a8.as
t.toString
s=B.B1(u,t,0)
for(u=J.aj(a8.y.KM(s)),t=x.O,r=a8.p3;u.t();){q=u.gC(u)
p=a8.x.a[q]
o=a8.w.Q
o===$&&A.f()
n=o[q]
m=B.aOk(a8,p,b0)
if(m==null||m.a>=m.c||m.b>=m.d)continue
l=A.a([],w)
k=B.aj8(a8,n.gc_(),!0,a9)
if(k!=null&&k.b.length!==0&&k.c.length!==0)for(q=J.aj(r.c47(0,k)),o=-m.a,j=-m.b,i=p.a,h=p.c-i,g=p.b,f=p.d-g,e=0;q.t();){d=q.gC(q)
a0=B.Y_(d.a,n,new A.ao(h,f))
a1=B.aOk(a8,new A.ae(a0.a+i,a0.b+g,a0.c+i,a0.d+g),b0)
if(a1==null||a1.a>=a1.c||a1.b>=a1.d)continue
a0=n.gc_()
a2=a1.a
a3=a1.b
a4=a1.c
a5=a1.d
a6=d.c
a7=a8.bPT(d.b)
l.push(A.dRg(new A.u7(a9,new A.lh(new A.t7(a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,!0,!0,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a6,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a7,new A.xW(e,a9),a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,D.a7,a9,a9,a9,a9),!1,!1,a9,!1,!1,D.kT,a9),a9,!1,a9,a9,a9,!1,a9,a9,a9,!0,a9,a9),new A.z("#__pageTextSemantics__:"+a0+":"+e,t),new A.ae(a2+o,a3+j,a4+o,a5+j)));++e}a8.a.toString
if(l.length===0)continue
q=n.gc_()
o=n.gc_()
j=n.gc_()
v.push(A.dRg(new A.lh(new A.t7(a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,"Page "+o,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,new A.xW(j,a9),a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,a9,D.a7,a9,a9,a9,a9),!0,!0,a9,!1,!1,new A.aN(D.V,a9,D.c0,D.v,l,a9),a9),new A.z("#__pageSemantics__:"+q,t),m))}return v},
bPT(d){var w
A:{if(C.GY===d){w=D.dR
break A}if(C.mC===d||C.zr===d||C.GZ===d){w=D.bE
break A}w=null}return w},
aG_(){var w,v=this
B.dSO(v,!0,!0)
w=v.ry
if(w!=null)w.T(0)
v.ry=A.cB(D.cM,new B.crx(v))},
aBX(){var w=this.cO
if(w==null||w.e==null)return null
return A.avV(w,!0,!1)},
a2h(){var w=this.aBX()
if(w!=null)w.fP()},
a2g(d,e,f){var w=this
w.bG=e
if(w.bf!==f){w.bf=f
B.jT(w,!1)}},
bEW(d){var w,v,u=B.a1E(this,d)
if(u!=null){w=this.x1
if(w!=null){v=this.x2
w=v!=null&&w.as0(0,u)&&u.as0(0,v)}else w=!1
if(w)return C.amP
return C.amQ}return C.amR},
a0M(d,e){var w,v,u,t=this
if(t.buY(d,e))return
w=B.LQ(t,d)
w.toString
v=t.bEW(w)
t.a2h()
t.a.toString
switch(e.a){case 0:B.cs0(t,!0)
break
case 2:u=v===C.amQ
if(u)t.gV2()
if(u)t.Xh(w,t.bf)
else B.e76(t,w,v)
break
case 3:B.e76(t,w,v)
break}},
buY(d,e){var w,v,u,t,s
for(w=new A.o8(this.bn.aSh(d).a()),v=d.a,u=d.b;w.t();){t=w.b
s=t.b
t=t.a
if(s.ccy(new B.bt6(e,new A.v(v-t.a,u-t.b))))return!0}return!1},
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
if(s===d)return new B.pD(v,u.b,v.c.length)
if(q===d)return new B.pD(r,0,t.b+1)
if(s<d&&d<q){p=B.aj8(o,d,!0,new B.crr(o))
if(p==null)return null
return new B.pD(p,0,p.b.length)}return null},
a4v(d,e,f){return this.bSI(d,e,f)},
bSI(a0,a1,a2){var w=0,v=A.l(x.fv),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$a4v=A.h(function(a3,a4){if(a3===1){s.push(a4)
w=t}for(;;)switch(w){case 0:f={}
e=q.w
d=q.cy
if(e==null){u=C.B8
w=1
break}i=a0.a
h=i.a<a1.a.a
p=h?a0:a1
o=h?a1:a0
f.a=!1
n=!0
m=new B.crF(f,o,e,p)
g=q.y1
g.E(0,m)
l=new B.crH(f,q,d,o,e)
t=3
w=p.a.a===o.a.a?6:8
break
case 6:a2.$1(i.Fv(a0.b,a1.b))
w=7
break
case 8:a2.$1(p.a.Fv(p.b,p.a.c.length-1))
k=p.a.a+1
case 9:if(!(k<o.a.a)){w=11
break}if(!l.$0()){u=C.B8
r=[1]
w=4
break}w=12
return A.b(B.aOl(q,k,!0,null),$async$a4v)
case 12:j=a4
if(!l.$0()){u=C.B8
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
case 7:if(!l.$0()){u=C.B8
r=[1]
w=4
break}i=n?C.azU:C.fmF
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
WZ(){var w=0,v=A.l(x.N),u,t=this,s,r,q,p,o,n,m
var $async$WZ=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:B.dSO(t,!0,!0)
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
return A.b(t.a4v(s,r,new B.crT(o)),$async$WZ)
case 3:n=e
if(n===C.B8){u=""
w=1
break}m=D.c.hN(o)
if(n===C.azU&&p===t.cy&&s.u(0,t.x1)&&r.u(0,t.x2))t.xr=new A.aQi(s,r,m)
u=m
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$WZ,v)},
gV2(){this.a.toString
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
return A.b(B.aOl(t,r,!1,null),$async$FE)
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
return A.b(B.aOl(t,r,!1,null),$async$FE)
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
t.x1=B.a1E(t,B.e2q(m,o[n],t.x.a[n]))
n=D.c.gal(p.c).gbl()
o=t.w.Q
o===$&&A.f()
m=p.a-1
t.x2=B.a1E(t,B.e2q(n,o[m],t.x.a[m]))}else t.x1=t.x2=null
t.ba=t.aa=t.ae=null
t.ao=C.l1
t.aC=!0
B.LR(t,!0)
case 1:return A.j(u,v)}})
return A.k($async$FE,v)},
Xh(d,e){return this.aZB(d,e)},
aZB(d,a0){var w=0,v=A.l(x.H),u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$Xh=A.h(function(a1,a2){if(a1===1)return A.i(a2,v)
for(;;)switch(w){case 0:t=u.y.ami(d),s=t.length,r=d.a,q=d.b,p=0
case 2:if(!(p<t.length)){w=4
break}o=t[p]
n=u.x.a[o]
if(!n.k(0,d)){w=3
break}w=5
return A.b(B.aOl(u,o+1,!1,null),$async$Xh)
case 5:m=a2
if(m==null||m.b.length===0){w=3
break}l=u.w.Q
l===$&&A.f()
k=l[o]
l=n.a
j=n.b
i=n.c-l
h=n.d-j
g=B.bru(new A.v(r+-l,q+-j),k,new A.ao(i,h))
f=A.OL(m.d,new B.crU(g))
if(f==null){w=3
break}t=f.b
h=B.Y_(f.d,k,new A.ao(i,h))
e=new A.ae(h.a+l,h.b+j,h.c+l,h.d+j)
u.x1=new B.IX(m,t)
u.x2=new B.IX(m,t+f.c-1)
t=m.arz(t)
t=t==null?null:t.f
if(t==null)t=C.mC
u.aa=new B.ne(e,t,C.vO,m,u.x1.b)
s=u.x2.b
u.ae=new B.ne(e,t,C.Ru,m,s)
t=u.ge6().a.a
s=t[12]
r=t[0]
u.y2=new A.v(s/r,t[13]/r)
w=4
break
case 3:t.length===s||(0,A.I)(t),++p
w=2
break
case 4:u.ap=C.l1
u.ao=C.i_
u.aC=!1
u.aT=a0
u.ba=null
u.aK=!0
u.aG_()
B.jT(u,!1)
return A.j(null,v)}})
return A.k($async$Xh,v)},
OS(){var w=0,v=A.l(x.y),u,t=this,s,r,q
var $async$OS=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:q=t.w
if(q!=null){s=q.z
s=(s==null?null:(s.a&16)!==0)===!1}else s=!0
if(s){u=!1
w=1
break}w=3
return A.b(t.WZ(),$async$OS)
case 3:r=e
if(t.c==null||q!==t.w||r.length===0){u=!1
w=1
break}b.G.window.navigator.clipboard.writeText(r)
u=!0
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$OS,v)},
a5T(){var w=0,v=A.l(x.y),u,t=this,s,r,q
var $async$a5T=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=t.x1
r=t.x2
w=3
return A.b(t.OS(),$async$a5T)
case 3:q=e
if(q&&t.c!=null&&J.A(s,t.x1)&&J.A(r,t.x2))B.cs0(t,!0)
u=q
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$a5T,v)},
aU3(d,e){var w,v
if(e==null)return null
w=x.gx.a(d.gav())
if(w==null)return null
v=B.cqB(this,B.dSH(this,e))
if(v==null)return null
return w.fe(v)},
c5y(d,e){var w=d.gav()
return B.LQ(this,A.dY(w.bQ(0,null),e))}}
B.ap3.prototype={
bg(){this.bU()
this.bT()
this.fU()},
p(){var w=this,v=w.bP$
if(v!=null)v.W(0,w.gfL())
w.bP$=null
w.a5()}}
B.btI.prototype={}
B.btJ.prototype={
u(d,e){var w,v,u,t=this
if(e==null)return!1
if(t===e)return!0
w=!1
if(e.y1==t.y1)if(e.xr===t.xr)if(e.b.u(0,t.b))if(e.c.u(0,t.c))if(e.f===t.f)if(e.at===t.at)if(J.A(e.ch,t.ch))if(J.A(e.CW,t.CW))if(C.tD.u(0,C.tD))if(e.k1===t.k1)if(J.A(e.k4,t.k4))if(J.A(e.ok,t.ok))if(J.A(e.R8,t.R8))if(J.A(e.RG,t.RG))if(e.rx===t.rx)if(e.x2===t.x2)if(e.y2===t.y2)if(e.bv===t.bv)if(J.A(e.ae,t.ae))if(J.A(e.ap,t.ap)){v=e.aC
u=t.aC
if(v==null?u==null:v===u)if(C.BA.u(0,C.BA))if(e.cu.u(0,t.cu))w=J.A(e.Y,t.Y)}return w},
gG(d6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1=this,d2=null,d3=J.aK(d1.y1),d4=D.m.gG(d1.xr),d5=d1.b
d5=d5.gG(d5)
w=d1.c.gG(0)
v=D.cy.gG(d2)
u=A.h_(d1.f)
t=D.cy.gG(d2)
s=A.h_(C.vN)
r=D.cy.gG(d2)
q=A.h_(C.Rs)
p=D.cy.gG(d2)
o=A.h_(C.GW)
n=D.l.gG(d1.at)
m=D.cy.gG(d2)
l=J.aK(d1.ch)
k=J.aK(d1.CW)
j=C.tD.gG(0)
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
a4=J.aK(d1.k4)
a5=J.aK(d1.ok)
a6=D.cy.gG(d2)
a7=D.cy.gG(d2)
a8=D.cy.gG(d2)
a9=D.cy.gG(d2)
b0=J.aK(d1.R8)
b1=J.aK(d1.RG)
b2=D.l.gG(d1.rx)
b3=D.m.gG(1)
b4=D.m.gG(d1.x2)
b5=D.l.gG(d1.y2)
b6=D.l.gG(d1.bv)
b7=D.cy.gG(d2)
b8=D.cy.gG(d2)
b9=D.cy.gG(d2)
c0=J.aK(d1.ae)
c1=J.aK(d1.ap)
c2=D.cy.gG(d2)
c3=J.aK(d1.aC)
c4=D.cy.gG(d2)
c5=D.cy.gG(d2)
c6=D.cy.gG(d2)
c7=D.cy.gG(d2)
c8=D.cy.gG(d2)
c9=C.BA.gG(0)
d0=d1.cu.gG(0)
return(d3^d4^519018^d5^w^v^u^t^s^r^519018^q^p^o^n^m^218159^l^k^j^i^519018^519018^h^g^f^e^d^a0^a1^a2^a3^a4^a5^a6^a7^a8^a9^b0^b1^b2^b3^218159^519018^b4^b5^b6^b7^b8^b9^c0^c1^c2^c3^c4^c5^c6^c7^c8^c9^d0^218159^D.cy.gG(d2)^D.cy.gG(d2)^A.h_(A.ax(C.aMT))^J.aK(d1.Y)^A.h_(A.ax(C.aMU)))>>>0}}
B.aad.prototype={}
B.Pu.prototype={
R(){return"PdfViewerPart."+this.b}}
B.Pv.prototype={
R(){return"PdfViewerTextSelectionAnchorHandleState."+this.b}}
B.B3.prototype={
u(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof B.B3},
gG(d){var w=null
return D.cy.gG(w)^D.m.gG(72)^D.cy.gG(w)^D.cy.gG(w)^D.cy.gG(w)^D.m.gG(262144)^D.cy.gG(w)^D.cy.gG(w)^D.m.gG(1e5)}}
B.qM.prototype={
R(){return"PdfPageAnchor."+this.b}}
B.aaf.prototype={
u(d,e){if(e==null)return!1
if(this===e)return!0
return!0},
gG(d){return 218159^D.cy.gG(null)^D.cy.gG(null)}}
B.Y2.prototype={
R(){return"PdfViewerGeneralTapType."+this.b}}
B.azG.prototype={
u(d,e){var w,v,u=this
if(e==null)return!1
if(u===e)return!0
w=!1
if(e instanceof B.azG){v=e.a
if(v.a===u.a.a){v=e.e
if(v.a===u.e.a)w=e.f.a===u.f.a}}return w},
gG(d){var w=D.m.gG(this.a.a),v=D.m.gG(this.e.a),u=D.m.gG(this.f.a)
return w^519018^v^u^218159^218159}}
B.btK.prototype={}
B.azH.prototype={
u(d,e){if(e==null)return!1
return e instanceof B.azH},
gG(d){return A.h_(A.ax(this))}}
B.cri.prototype={
c7c(d,e,f){var w,v,u,t,s=this.a
if(s==null||!s.gmB())return
w=s.a.ge6().a
v=new A.cX(new Float64Array(16))
v.bR(w)
v.dQ(e.a,e.b,0,1)
w=s.a
w.toString
w=B.z9(w,v,null,!0)
u=s.a.ge6()
t=s.a
t.toString
u.cc(0,B.z9(u.ax,B.z9(t,w,null,!0),null,!1))},
aWM(d,e,f,g){var w,v,u=this.a
if(u==null||!u.gmB())return
w=u.a.ge6().a.a[0]
v=D.l.U(w*e,g.a,g.b)
if(Math.abs(v-w)<0.0001)return
u.ab2(D.Z,f,v)}}
B.btM.prototype={}
B.aag.prototype={
u(d,e){var w,v=this
if(e==null)return!1
if(v!==e)w=e instanceof B.aag&&v.a.u(0,e.a)&&J.A(v.b,e.b)&&v.c===e.c&&v.d===e.d&&v.e==e.e
else w=!0
return w},
gG(d){var w=this
return A.aP(w.a,w.b,w.c,w.d,w.e,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.aah.prototype={
u(d,e){var w
if(e==null)return!1
if(this!==e){w=!1
if(e instanceof B.aah)if(this.a===e.a)w=this.d===e.d}else w=!0
return w},
gG(d){return A.aP(this.a,0.1,!0,this.d,null,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.btL.prototype={
bVy(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n=null,m=e==null
if(!m){w=e.b
v=h.a/(w.a+0)
u=h.b/(w.b+0)
t=Math.max(v,u)
w=e.d
if(w===C.do0||w===C.do_)t=e.gaQC()===D.B?v:u}else t=1
if(g!=null&&g>=1&&g<=e.a.length){s=e.b0I(g)
r=s>=0?e.gb0H()[s]:e.a[g-1]
q=f*2
p=Math.min(h.a/(r.c-r.a+0+q),h.b/(r.d-r.b+0+q))
if(p<=0)p=n}else p=n
m=m?n:e.d
switch((m==null?C.zq:m).a){case 1:case 2:o=t
break
case 0:m=p==null?t:p
o=Math.min(m,t)
break
case 3:o=p==null?t:Math.min(t,p)
break
default:o=n}m=this.b
return new B.btI(Math.min(A.mi(o),m),m,t,p)},
aUc(d,a0,a1,a2,a3,a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=this.a
if(e==null)return
w=a4.b
if(B.eSy(a4,a3))v=a3.d
else{u=a3.c
v=a0<u||a0===a4.c?u:a0}if(a1){if(!a2&&w!=null&&B.eMk(e,w))return
if(w!=null&&d!=null){t=e.a.br8(d,w,a5)
s=t==null?f:t.a.gc_()
if(s==null)s=d
u=s-1
r=w.a[u]
q=a3.b.a[u]
u=r.a
p=r.b
o=new A.v(a5.a,a5.b).am(0,new A.v(u,p))
n=q.a
m=q.b
l=e.a
l.toString
B.cqA(l,new A.v(n+o.a/(r.c-u)*(q.c-n),m+o.b/(r.d-p)*(q.d-m)),D.Z,v)}return}u=e.a
if(v!==a0){k=v/a0
u=u.ge6().a.a
p=u[12]
u=u[0]
n=e.a.ge6().a.a
m=n[13]
n=n[0]
l=new Float64Array(3)
j=new A.dF(l)
j.ef(p/u,m/n,0)
i=A.iO()
i.dQ(l[0],l[1],l[2],1)
i.mU(k,k,k,1)
u=new Float64Array(3)
p=new A.dF(u)
p.bR(j)
u[2]=-u[2]
u[1]=-u[1]
u[0]=-u[0]
p=p.oH(1/k).a
i.dQ(p[0],p[1],p[2],1)
p=e.a.ge6().a
h=i.L4(p)
g=e.a.adN(h,a3.a)
e.a.ak2()
u=e.a.ge6()
p=e.a
p.toString
u.cc(0,B.z9(u.ax,B.z9(p,g,f,!0),f,!1))}else{u=u.ge6().a
g=e.a.adN(u,a3.a)
e.a.ak2()
u=e.a.ge6()
p=e.a
p.toString
u.cc(0,B.z9(u.ax,B.z9(p,g,f,!0),f,!1))}}}
B.btO.prototype={}
B.azI.prototype={
u(d,e){if(e==null)return!1
return e instanceof B.azI},
gG(d){return A.h_(A.ax(this))}}
B.btN.prototype={
arr(d){var w,v=A.a([],x.u),u=d.d,t=d.c,s=d.a,r=d.b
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
B.btQ.prototype={
aqK(){throw A.y(A.eU("PdfrxEntryFunctions.instance is not initialized. Please call pdfrxInitialize()/pdfrxFlutterInitialize() or explicitly set PdfrxEntryFunctions.instance."))},
Eu(){return this.aqK()},
aUl(d,e,f,g){return this.aqK()},
Ld(d,e,f,g,h,i,j,k,l){return this.aqK()}}
B.bHS.prototype={
pX(d,e){var w=this.a
this.a=w+e},
gD(d){return this.a.length},
n(d){return this.a}}
B.aa4.prototype={
gG(d){var w,v=this,u=v.b
if(u===$){w=A.e1(v.a)
v.b!==$&&A.ba()
v.b=w
u=w}return u},
u(d,e){var w,v,u,t
if(e==null)return!1
if(this===e)return!0
if(!(e instanceof B.aa4)||this.gG(0)!==e.gG(0))return!1
for(w=this.a,v=w.length,u=e.a,t=0;t<v;++t)if(w[t]!==u[t])return!1
return!0},
cba(d,e,f){var w=Math.min(d,Math.min(e,f))+Math.max(d,Math.max(e,f)),v=this.a[w],u=Math.min(w,510-w),t=new B.bsW(v,w,u===0?0:Math.min(v,510-v)/u)
return(t.$1(d)<<16|t.$1(e)<<8|t.$1(f))>>>0}}
B.azt.prototype={
n(d){return"PdfDest{pageNumber: "+this.a+", command: "+this.b.n(0)+", params: "+A.n(this.c)+"}"},
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e instanceof B.azt&&e.a===w.a&&e.b===w.b&&B.aqD(e.c,w.c)},
gG(d){return(D.m.gG(this.a)^A.h_(this.b)^A.h_(this.c))>>>0}}
B.pC.prototype={
R(){return"PdfDestCommand."+this.b},
gbK(d){return this.c}}
B.rW.prototype={}
B.Pq.prototype={$iy1:1}
B.wb.prototype={$iy1:1}
B.azu.prototype={$iy1:1}
B.azx.prototype={
n(d){return"PdfException: No password supplied by PasswordProvider."},
$ibv:1}
B.azC.prototype={}
B.azy.prototype={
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
return e instanceof B.y2&&e.a===w.a&&J.A(e.b,w.b)&&B.aqD(e.c,w.c)},
gG(d){return(D.b.gG(this.a)^J.aK(this.b)^A.h_(this.c))>>>0}}
B.fN.prototype={}
B.btj.prototype={}
B.Pt.prototype={
R(){return"PdfPageRotation."+this.b}}
B.bsT.prototype={
R(){return"PdfAnnotationRenderingMode."+this.b}}
B.E1.prototype={}
B.aaa.prototype={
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
giQ(){return this.a.giQ()},
L0(){return this.a.L0()},
Ly(d,e,f,g,h,i,j,k,l,m,n,o){return this.a.Ly(d,e,f,g,h,i,j,k,l,m,n,o)},
$ifN:1,
$idR9:1,
gc_(){return this.b}}
B.y3.prototype={}
B.aab.prototype={
gG(d){return D.m.gG(this.b)},
u(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof B.aab&&e.b===this.b},
n(d){return"PdfPageStatusMoved(oldPageNumber: "+this.b+")"},
glm(d){return this.a}}
B.XZ.prototype={
gG(d){return this.b?519018:218159},
u(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof B.XZ&&e.b===this.b},
n(d){return"PdfPageStatusModified(isContentChanged: "+this.b+")"},
glm(d){return this.a}}
B.azB.prototype={
gD(d){return this.c.a},
fR(d,e){var w,v,u=this,t=new A.X(!1,!1)
if(!u.w.u(0,t)){u.a6(0)
u.w=t}w=u.c
v=w.H(0,e)
if(v!=null){w.m(0,e,v)
w=u.f
if(w.H(0,e))w.E(0,e)}return v},
eX(d,e){var w,v,u,t,s,r,q=this,p=q.fR(0,e.gc_())
if(p!=null)return A.dt(p,x.a)
w=q.d
v=w.h(0,e.gc_())
if(v!=null)return v
u=q.w
t=A.eh()
s=x.a
t.sf9(A.dQk(new B.bts(e),s).cZ(new B.btt(q,e,t,u),new B.btu(q,e,t),s))
s=e.gc_()
r=t.bk()
w.m(0,s,r)
return r},
Ez(d){var w=this,v=w.c.H(0,d)
w.f.H(0,d)
if(v!=null)w.r=w.r-B.e2o(v)
w.d.H(0,d)},
q(d){var w,v=this,u=v.f,t=v.c
for(;;){if(!((t.a>16||v.r>8388608)&&u.a!==0))break
w=u.e
if(w==null)A.aF(A.aS("No elements"))
v.Ez(w.a)}},
aI1(d,e){var w,v,u,t,s,r,q=this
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
w.v(0,new A.R(new A.bs(v,t),new B.btp(q),t.i("R<J.E>")))
q.q(0)},
aOU(d,e){var w,v,u,t=this
if(e){w=t.f
w=A.G(w,A.N(w).c)
v=w.length
u=0
for(;u<w.length;w.length===v||(0,A.I)(w),++u)t.Ez(w[u])
w=t.d
w.cY(w,new B.btq(t))
return}t.c.a6(0)
t.f.a6(0)
t.d.a6(0)
t.r=0},
a6(d){return this.aOU(0,!1)},
bCT(d,e){var w={},v=e.Q
v===$&&A.f()
w.a=v.length
v=e.y
new A.dW(v,v.$ti.i("dW<1>")).EJ(new B.bto(w,this),this.gzj(this))}}
B.btn.prototype={
cbp(d){var w,v=this.a
if(v==null)return
w=d.dc(0)
v.aI1(this.b,w)
this.b=w}}
B.azD.prototype={
u(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof B.azD&&e.a===this.a&&e.b===this.b},
gG(d){return D.m.gG(this.a)^D.m.gG(this.b)}}
B.y4.prototype={
aQl(d){var w=new A.ra(new Float64Array(2))
w.asF(d.a-this.a,d.b-this.b)
return w},
n(d){return"PdfOffset("+A.n(this.a)+", "+A.n(this.b)+")"},
u(d,e){if(e==null)return!1
if(this===e)return!0
return e instanceof B.y4&&e.a===this.a&&e.b===this.b},
gG(d){return D.l.gG(this.a)^D.l.gG(this.b)},
aqp(d,e,f){var w=this,v=(f.gm3().a&1)===1,u=v?f.gbd(f):f.gde(f),t=v?f.gde(f):f.gbd(f)
switch(e&3){case 0:return w
case 1:return new B.y4(w.b,u-w.a)
case 2:return new B.y4(u-w.a,t-w.b)
case 3:return new B.y4(t-w.b,w.a)}},
cav(d,e){var w=this,v=(e.gm3().a&1)===1,u=v?e.gbd(e):e.gde(e),t=v?e.gde(e):e.gbd(e)
switch(d&3){case 0:return w
case 1:return new B.y4(u-w.b,w.a)
case 2:return new B.y4(u-w.a,t-w.b)
case 3:return new B.y4(w.b,t-w.a)}}}
B.j3.prototype={
gbl(){var w=this
return new B.y4((w.a+w.c)/2,(w.b+w.d)/2)},
aPc(d,e,f){var w=this
return d>=w.a-f&&d<=w.c+f&&e>=w.d-f&&e<=w.b+f},
c_E(d){var w,v,u=this,t=d.a,s=d.b
if(u.aPc(t,s,0))return 0
w=D.l.U(t,u.a,u.c)-t
v=D.l.U(s,u.d,u.b)-s
return w*w+v*v},
aqp(d,e,f){var w=this,v=(f.gm3().a&1)===1,u=v?f.gbd(f):f.gde(f),t=v?f.gde(f):f.gbd(f)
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
return e instanceof B.Ps&&e.a===this.a&&B.aqD(e.b,this.b)},
gG(d){return A.aP(this.a,this.b.length,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.k1.prototype={
Ma(d){var w,v,u,t,s,r=this
if(d===r.b.length)return J.aq(r.d.a)
w=r.d
v=B.eOs(w,A.dIJ(B.eTy(),x.mq),new B.btv(),new B.qN(r,d,0,C.doq,C.ac5,C.GZ))
u=w.a
t=J.P(u)
if(v>t.gD(u))return-1
if(v===t.gD(u)){if(w.gD(0)===0)return-1
s=w.gal(w)
if(d>=s.b+s.c)return-1
return v-1}if(d<t.cM(u,v).b)return v-1
return v},
arz(d){var w=this.Ma(d)
if(w<0||w>=J.aq(this.d.a))return null
return J.oc(this.d.a,w)},
a5_(d,e,f){return this.bU6(0,e,!0)},
bU6(d,e,f){var $async$a5_=A.h(function(g,h){switch(g){case 2:r=u
w=r.pop()
break
case 1:s.push(h)
w=t}for(;;)switch(w){case 0:e=e.toLowerCase()
p=q.b.toLowerCase()
o=D.b.iu(e,p)
n=new A.aT5(o.a,o.b,o.c)
case 3:if(!n.t()){w=4
break}m=n.d
l=m.a
k=l+m.c.length
if(l===k){w=3
break}w=5
u=[1]
return A.id(A.v_(new B.pD(q,l,k)),$async$a5_,v)
case 5:w=3
break
case 4:case 1:return A.id(null,0,v)
case 2:return A.id(s.at(-1),1,v)}})
var w=0,v=A.aYw($async$a5_,x.pc),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k
return A.aYM(v)},
Fv(d,e){var w=d<e,v=w?d:e,u=w?e:d
if(v<0||u>this.b.length)throw A.y(A.k2("Indices out of range: "+v+", "+u+" for fullText length "+this.b.length+"."))
return new B.pD(this,v,u+1)},
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e instanceof B.k1&&e.a===w.a&&e.b===w.b&&B.aqD(e.c,w.c)&&B.aqD(e.d,w.d)},
gG(d){var w=this
return A.aP(w.a,w.b,w.c.length,J.aq(w.d.a),D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)}}
B.lF.prototype={
R(){return"PdfTextDirection."+this.b}}
B.qN.prototype={
gd0(d){var w=this.b
return D.b.Z(this.a.b,w,w+this.c)},
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e.b===w.b&&e.d.u(0,w.d)&&B.aqD(e.e,w.e)&&e.gd0(0)===w.gd0(0)},
gG(d){return D.m.gG(this.b)^this.d.gG(0)^D.b.gG(this.gd0(0))},
gD(d){return this.c}}
B.pD.prototype={
gzh(d){return B.Y0(this.a.c,this.c,this.b)},
gaRj(){var w=this.a,v=w.Ma(this.b)
if(v<0||v>=J.aq(w.d.a))return null
return J.oc(w.d.a,v)},
gaTl(){var w=this.a,v=w.Ma(this.c-1)
if(v<0||v>=J.aq(w.d.a))return null
return J.oc(w.d.a,v)},
aQM(){return new A.ja(this.c04(),x.be)},
c04(){var w=this
return function(){var v=0,u=1,t=[],s,r,q,p,o,n,m,l,k,j
return function $async$aQM(d,e,f){if(e===1){t.push(f)
v=u}for(;;)switch(v){case 0:n=w.a
m=w.b
l=n.Ma(m)
k=w.c
j=n.Ma(k-1)
n=n.d.a,s=J.cV(n),r=l
case 2:if(!(r<=j)){v=4
break}q=s.cM(n,r)
p=q.b
o=q.c
if(p+o<=m||k<=p){v=3
break}v=5
return d.b=new B.aac(q,Math.max(m-p,0),Math.min(k-p,o)),1
case 5:case 3:++r
v=2
break
case 4:return 0
case 1:return d.c=t.at(-1),3}}}},
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e instanceof B.pD&&e.a.u(0,w.a)&&e.b===w.b&&e.c===w.c},
gG(d){return this.a.gG(0)^D.m.gG(this.b)^D.m.gG(this.c)}}
B.aac.prototype={
u(d,e){var w=this
if(e==null)return!1
if(w===e)return!0
return e instanceof B.aac&&e.a.u(0,w.a)&&e.b===w.b&&e.c===w.c},
gG(d){return this.a.gG(0)^D.m.gG(this.b)^D.m.gG(this.c)}}
B.btP.prototype={}
B.ae1.prototype={
sD(d,e){A.aF(A.bM("Cannot modify the length of an unmodifiable list"))},
h(d,e){return this.a[e+this.b]},
m(d,e,f){return A.aF(A.bM("Cannot modify an unmodifiable list"))},
gS(d){var w=this.a,v=this.b,u=v+this.c
A.im(v,u,w.length,null,null)
w=A.c3(w,v,u,A.a0(w).c)
return new A.bi(w,w.gD(0),w.$ti.i("bi<at.E>"))},
gD(d){return this.c}}
var z=a.updateTypes(["~()","C(kg)","a9<~>()","bK(a7R)","C(fN)","~(a1z)","C(Po)","~(y1)","~(c)","~(y7)","a9<zO>()","U(D,fN,B2,U)","y2(@)","~(mE)","C(mJ)","Kr()","R5()","o(kg)","~(L<y2>,o)","Op(D,cd<U>,cd<U>)","~(rW?)","~(qL,C)","Lt(D,o,o?)","cU(D,Q,dv?,qL)","hU(D)","a9<~>(L<+fim,inicio,linha,trecho(o,o,o,c)>)","~(o,o,o,c)","QN(D)","Rl(D)","Rh(D)","ZT(D)","ZX(D)","QM(D)","o(kg,kg)","C(I9)","~(I9)","c(kg)","mJ()","o(aV<o,mJ>,aV<o,mJ>)","a9<HF?>()","a9<L<mJ>>(oi)","Rm(D)","E0(qL)","IU()","a9<IV?>()","a9<Pr?>()","o(o,hv)","~(y8)","V<fN,o>()","LP(@)","j3(@)","~(yk)","~(Eq)","~(t2)","~(y9)","~(y6)","aV<o,fN>(fN)","C(o,+autoDetect,links,page(C,L<e2n>,fN))","C(o,e6F)","Qe(D,hs(hs))","hs(hs)","C(+index,pageNumber,text(a_f,o,C2<k1>))","C(k1,L<+bounds,direction,text(j3,lF,c)>)","~(Hr,ae,fN)","a9<bK>(rW)","L<kg>(o,o,o,o)","a9<k1?>(rW)","E2()","C(aV<o,rf<U>>)","o(aV<o,rf<U>>)","C(aV<o,rf<uw>>)","o(aV<o,rf<uw>>)","L<E1>()","C(q5?,fN)","C(q5)","o(o,q5)","h1(h1,LO)","0^(0^)<Q?>","~(XX)","o(aV<o,q5>,aV<o,q5>)","o(+page,rect,scale(fN,ae,U),+page,rect,scale(fN,ae,U))","C(+page,rect,scale(fN,ae,U))","a9<k1?>()","C(uw)","m?(v?,v?,Pu)","v?(ao?,ae,ae?,ne?,v{margin:U,marginOnBottom:U?,marginOnTop:U?})","C(bc)","C(ne,B2,B3)","m?(D,ne,Pv)","ae(ne,B3,v)","m(D,ne,B3,m,ao,v,v)","m?(D,aad)","C(o,o,rW?)","~(wb)","~(pD)","C(qN)","C(pC)","pC()","C(y1)","y3(y1)","~(fN?)","~(y3)","~({keepPinned:C})","a9<k1>()","k1(k1)","C(o,a9<k1>)","o(o,qN)","o(qN,qN)","lF(ra)","lF(o,o)","~(o,o,lF,j3{isNewLine:C,isSpace:C})","o(o,o,lF,j3)","L<+dir,end,start(lF,o,o)>(o,o)","a9<@>()","c(c)","m(D,Q,dv?,qL)","C(aaf,an,C)"])
B.b7S.prototype={
$1(d){return x.f.b(d)?A.bQ(d,x.N,x.z):D.bH},
$S:472}
B.b7V.prototype={
$1(d){return d.c.length!==0||J.cf(d.a)},
$S:1195}
B.b7W.prototype={
$1(d){return d.b.length!==0||d.a.length!==0},
$S:1196}
B.b7U.prototype={
$1(d){return J.aq(d)===this.a.length},
$S:187}
B.dER.prototype={
$0(){var w=0,v=A.l(x.o),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i
var $async$$0=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
l=q.a
k=q.b
w=7
return A.b(A.D7("artigo_estudo_conteudo/"+l+"/"+k),$async$$0)
case 7:p=e
if(x.f.b(p)){o=B.dPk(A.bQ(p,x.N,x.z))
if(o.gnF()){$.dTo.m(0,q.c,o)
B.apH(l,k)
u=o
r=[1]
w=5
break}}w=8
return A.b(B.apH(l,k),$async$$0)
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
n=A.a1(i)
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
$.e82.H(0,q.c)
w=r.pop()
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$0,v)},
$S:z+39}
B.csC.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=A.cw(d,D.bt)
k=k==null?l:k.gbY()
w=(k==null?D.aR:k).aU(0,1)
k=e.b
v=k>=560&&w<=1.15
u=A.a([],x.mo)
for(t=this.a,s=t.c.f,r=s.length,t=t.d,q=0;q<s.length;s.length===r||(0,A.I)(s),++q){p=s[q]
o=new A.ap(20,20)
n=new A.as(D.f.j(0.09),1,D.D,-1)
u.push(A.r(l,E.jo(p,l,l,new A.t(!0,K.ki,l,l,l,l,t,D.q,l,l,l,l,1.5,l,l,l,l,l,l,l,l,l,l,l,l,l),l),D.h,l,l,new A.u(D.y,l,new A.br(n,n,n,n),new A.aB(o,o,o,o),l,l,D.k),l,l,l,l,D.el,l,l,l))}if(!v){k=x.p
t=A.a([],k)
for(m=0;m<u.length;++m){s=A.a([],k)
if(m>0)s.push(D.z)
s.push(u[m])
D.c.v(t,s)}return A.x(t,D.av,l,D.d,D.e,0,D.i)}t=A.a([],x.p)
for(s=u.length,k=(k-12)/2,q=0;q<u.length;u.length===s||(0,A.I)(u),++q)t.push(new A.ac(k,l,u[q],l))
return A.cs(D.az,t,D.aM,l,12,12)},
$S:473}
B.bjE.prototype={
$2(d,e){var w,v,u=null,t=e.b,s=D.l.U(t*0.74,220,360),r=this.a,q=r.gPZ(),p=x.O,o=this.b
if(o.length===0){r=r.gPZ()
r=A.aR(A.x(A.a([C.a37,D.z,A.d("Imagem do exemplo ainda n\xe3o gerada para esta lei.",u,u,u,u,u,C.e2W,D.I,u,u)],x.p),D.j,u,D.d,D.F,0,D.i),u,new A.z("exemplo-sem-imagem-"+r,p),u)}else{w=r.gPZ()
w=new B.aez(new A.nS(o,D.cQ,D.w,D.m.U(D.l.ac(t*2),480,1080),D.jd,"Cena que representa o exemplo do "+r.gaII(),u,C.Xp,u),new A.z("zoom-cena-exemplo-"+w,p))
r=w}o=D.n7.j(0.88)
w=A.p(999)
v=x.p
return new A.ac(u,s,new A.aN(D.V,u,D.c0,D.v,A.a([new A.fX(D.f,!0,u,new A.z("exemplo-fundo-branco-"+q,p)),new A.B(C.b2Z,r,u),A.bf(u,new B.qo(A.r(u,A.M(A.a([new B.Yt(A.al(A4.md,D.f,u,u,u,15),u),new A.ac(6,u,u,u),A.d("CENA DO EXEMPLO",u,u,u,u,u,A.af(u,u,D.f,u,u,u,u,u,u,u,u,11,u,u,D.Y,u,1,!0,u,0.7,u,u,u,u,u,u),u,u,u)],v),D.j,u,D.d,D.F,0,u,u),D.h,u,u,new A.u(o,u,u,w,u,u,D.k),u,u,u,u,AJ.h4,u,u,u),0,u),u,u,14,u,14,u)],v),u),u)},
$S:291}
B.bUe.prototype={
$3(d,e,f){return A.hQ(D.w,f,null,e,null,null)},
$S:176}
B.bf8.prototype={
$2(d,e){return d+e.d.length},
$S:z+46}
B.bf9.prototype={
$2(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=a2.b>=720,i=this.a,h=i.goS(),g=i.gvx(),f=x.O,e=j?30:18,d=j?30:18,a0=A.p(6)
a0=A.de(D.a8,A.r(k,A.d(i.d.toUpperCase(),k,1,k,k,!1,C.awH,k,k,k),D.h,k,k,new A.u(D.qg,k,k,a0,k,k,D.k),k,k,k,k,D.fL,k,k,k),D.h,D.aN)
w=i.goS()
v=i.gvx()
u=A.p(18)
t=x.V
s=A.a([new A.bw(0,D.ap,D.o.j(0.22),D.rE,22)],t)
r=x.p
v=A.a([new A.bV(D.a8,k,k,a0,k),D.a6,new B.qo(A.r(k,A.d(i.e,k,k,k,k,k,A.af(k,k,D.f,k,k,k,k,k,k,k,k,j?25:21,k,k,D.q,k,1.28,!0,k,k,k,k,k,k,k,k),k,k,k),D.h,k,k,new A.u(D.o,k,k,u,s,k,D.k),k,k,new A.z("titulo-central-folha-"+w+"-"+v,f),k,C.b4B,k,k,1/0),0,k)],r)
a0=i.f
if(a0.length!==0)D.c.v(v,A.a([D.a6,A.d(a0,k,k,k,k,k,A.af(k,k,C.Cr,k,k,k,k,k,k,k,k,D.l.U(i.w,14,17),k,k,D.q,k,1.5,!0,k,k,k,k,k,k,k,k),k,k,k)],r))
v.push(D.z)
a0=i.Q
v.push(A.cs(D.az,A.a([A.d(a0,k,k,k,k,k,A.af(k,k,C.Cr,k,k,k,k,k,k,k,k,12.5,k,k,D.q,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),C.bvL,A.d(i.gaw0(),k,k,k,k,k,C.dYd,k,k,k)],r),D.fm,k,2,2))
if(i.z){w=i.goS()
u=i.gvx()
s=A.p(24)
q=A.ah(D.c5.j(0.48),1.2)
t=A.a([new A.bw(0,D.ap,D.C.j(0.34),D.h9,26),new A.bw(0,D.ap,D.o.j(0.13),D.ha,30)],t)
p=A.p(17)
o=i.gaw0()
if(i.gaw2().length===0)n=A.r(D.w,C.aXU,D.h,k,k,k,k,k,new A.z("personagem-sem-imagem-"+i.goS(),f),k,k,k,k,k)
else{n=i.goS()
m=i.gvx()
m=new B.aez(new A.nS(i.gaw2(),D.cQ,D.w,960,D.jd,k,k,C.Xp,new A.z("personagem-folha-"+i.goS(),f)),new A.z("zoom-foto-folha-"+n+"-"+m,f))
n=m}a0=A.dE(p,new Af.j_(1.3333333333333333,new A.fX(D.f,!0,A.bA(k,k,k,n,!1,k,k,k,!1,k,!1,k,k,k,k,k,k,k,k,k,k,k,"Personagem do mapa: cena do "+o+" de "+a0,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,D.a7,k),k),k),D.a1,k)
o=i.goS()
n=A.p(999)
p=A.ah(D.qg,1.6)
m=i.at
D.c.v(v,A.a([D.bJ,new B.qo(A.r(k,A.x(A.a([a0,new A.B(H.a0z,A.M(A.a([C.bwk,D.iS,C.b8t,D.ae,new B.Yt(A.r(D.w,A.d(m==null?""+i.c+"\xba":m,k,k,k,k,k,C.TJ,D.I,k,k),D.h,k,C.aHB,new A.u(H.jF,k,p,n,k,k,D.k),k,k,new A.z("selo-folha-"+o,f),k,A0.ks,k,k,k),k)],r),D.j,k,D.d,D.e,0,k,k),k)],r),D.av,k,D.d,D.e,0,D.i),D.h,k,k,new A.u(A_.oH,k,q,s,t,k,D.k),k,k,new A.z("moldura-foto-folha-"+w+"-"+u,f),k,D.dN,k,k,k),1,k)],r))}a0=i.y
if(a0!=null)D.c.v(v,A.a([D.bJ,a0],r))
v.push(D.aI)
v.push(new B.qo(i.bKA(),1,k))
v.push(D.bJ)
a0=A.bf(14,A.eO(k,k,k,new B.aK2(k),D.b_),k,k,10,k,14,2)
w=A.a([],r)
for(u=i.r,l=0;l<u.length;){t=A.a([],r)
if(l>0)t.push(D.aI)
s=i.bIx(l)
q=D.m.a4(l,6);++l
t.push(new A.aN(D.V,k,D.a_,D.h,A.a([new A.B(H.a0v,new B.qo(s,q,k),k),new A.dU(0,8,k,k,k,k,new A.aU(D.E,D.d,D.e,D.j,k,D.i,k,0,A.a([new B.qo(A.r(D.w,A.d(""+l,k,k,k,k,k,C.TJ,k,k,k),D.h,k,k,H.tC,k,22,k,k,k,k,k,22),q,k),new A.Ac(new B.aSu(k),k,H.atp,k,k)],r),k),k)],r),k))
D.c.v(w,t)}v.push(new A.aN(D.V,k,D.a_,D.v,A.a([a0,A.x(w,D.av,k,D.d,D.e,0,D.i)],r),k))
i=i.x
if(i!=null)D.c.v(v,A.a([D.d_,i],r))
return A.r(k,A.x(v,D.av,k,D.d,D.e,0,D.i),D.h,k,k,C.aJ3,k,k,new A.z("folha-mapa-artigo-"+h+"-"+g,f),k,new A.O(e,20,d,24),k,k,1/0)},
$S:225}
B.bf6.prototype={
$2(d,e){var w=null
return A.M(A.a([A.al(d,D.c5,w,w,w,15),AU.iR,A.d(e,w,1,w,w,!1,C.dUu,w,w,w)],x.p),D.j,w,D.d,D.F,0,w,w)},
$S:287}
B.bf7.prototype={
$2$cabecalho(d,e){var w=null,v=e?D.f:D.a4,u=D.l.U(this.a.w,14,17)
return new A.B(C5.a_w,A.d(d,w,w,w,w,w,A.af(w,w,v,w,w,w,w,w,w,w,w,u-2,w,w,D.q,w,1.4,!0,w,w,w,w,w,w,w,w),w,w,w),w)},
$1(d){return this.$2$cabecalho(d,!1)},
$S:309}
B.dxi.prototype={
$1(d){return d.a.length!==0},
$S:z+86}
B.bl9.prototype={
$0(){var w=this.a
return w.d.$1(w.c[this.b])},
$S:0}
B.dCY.prototype={
$1(d){var w=null,v=x.p,u=A.M(A.a([C.b7O,A.b5(w,w,w,w,AQ.ea,w,C.f9b,new B.dCX(d),w,w,w,"Fechar",w)],v),D.j,w,D.d,D.e,0,w,w),t=this.a,s=t.b,r=A.cs(D.az,A.a([B.aYJ(B.bS5(s),B.adK(s)),B.aYJ("Import\xe2ncia "+B.dQw(t.c).toLowerCase(),D.f)],v),D.aM,w,7,7),q=B.adK(s).j(0.18),p=A.p(16)
s=A.ah(B.adK(s).j(0.55),1)
return A.ch(!0,A.dz(new A.B(C.b4Z,A.x(A.a([u,r,D.a6,A.r(w,A.d(t.a,w,w,w,w,w,C.e4F,w,w,w),D.h,w,w,new A.u(q,w,s,p,w,w,D.k),w,w,w,w,D.hM,w,w,1/0),D.a6,A.d(t.d,w,w,w,w,w,A.af(w,w,D.f.j(0.86),w,w,w,w,w,w,w,w,15.5,w,w,w,w,1.6,!0,w,w,w,w,w,w,w,w),w,w,w),D.a6,A.d("Este grifo j\xe1 vem pronto e n\xe3o altera os grifos que voc\xea fez com a canetinha.",w,w,w,w,w,A.af(w,w,D.f.j(0.58),w,w,w,w,w,w,w,w,12.5,w,w,w,w,1.45,!0,w,w,w,w,w,w,w,w),w,w,w)],v),D.n,w,D.d,D.F,0,D.i),w),w,D.G,w,w,w,w,!1,D.B),D.W,!1)},
$S:46}
B.dCX.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
B.bcw.prototype={
$3(d,e,f){var w=null
return A.fC(A.hz(A.hQ(D.aO,f,w,0.985+0.015*e,w,w),new A.v(0,14*(1-e))),w,e)},
$S:74}
B.cvl.prototype={
$2(d,e){var w=this.a.gqd().x
w===$&&A.f()
return A.hQ(D.w,e,null,1+0.06*D.f9.ar(0,w),null,null)},
$S:95}
B.cfc.prototype={
$2(d,e){var w,v,u,t,s,r,q=null,p=A.cw(d,D.bt)
p=p==null?q:p.gbY()
w=(p==null?D.aR:p).aU(0,1)
p=e.b
if(!(p>=560&&w<=1.15)){p=x.p
v=A.a([],p)
for(u=this.a.c,t=0;t<u.length;++t){s=A.a([],p)
if(t>0)s.push(D.z)
s.push(u[t])
D.c.v(v,s)}return A.x(v,D.av,q,D.d,D.e,0,D.i)}v=A.a([],x.p)
for(u=this.a.c,s=u.length,p=(p-12)/2,r=0;r<u.length;u.length===s||(0,A.I)(u),++r)v.push(new A.ac(p,q,u[r],q))
return A.cs(D.az,v,D.aM,q,12,12)},
$S:473}
B.c3d.prototype={
$3(d,e,f){return A.fC(A.hz(f,new A.v(0,10*(1-e))),null,e)},
$S:74}
B.bZs.prototype={
$2(d,e){var w,v,u,t,s,r=null
if(!(e.b<560)){w=A.cw(d,D.bt)
w=w==null?r:w.gbY()
v=(w==null?D.aR:w).aU(0,1)>1.3}else v=!0
w=this.a
u=w.c
t=new B.ai7(u,w.e,w.f,w.r,r)
s=new B.ai7(u,w.w,w.x,w.y,r)
if(v)return A.x(A.a([t,C.deA,s],x.p),D.av,r,D.d,D.e,0,D.i)
return A.M(A.a([A.Z(t,1),C.dg3,A.Z(s,1)],x.p),D.n,r,D.d,D.e,0,r,r)},
$S:121}
B.cfj.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=A.cw(d,D.bt)
o=o==null?p:o.gbY()
w=(o==null?D.aR:o).aU(0,1)>1.3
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
s.push(new A.aU(D.E,D.d,D.e,D.n,p,D.i,p,0,A.a([new A.aO(1,D.P,r,p),D.U,new A.aO(1,D.P,q,p)],o),p))
D.c.v(v,s)}return A.x(v,D.j,p,D.d,D.e,0,D.i)},
$S:99}
B.c3e.prototype={
$3(d,e,f){return A.fC(A.hz(f,new A.v(0,10*(1-e))),null,e)},
$S:74}
B.do3.prototype={
$0(){return A.ad(this.a,!1).d7()},
$S:0}
B.do4.prototype={
$2(d,e){var w=x.e
return new A.e6(e,!1,A.hP(d,new A.b1(e,new A.aZ(C.ddf,D.N,w),w.i("b1<bu.T>")),null,!0),null)},
$S:88}
B.do2.prototype={
$0(){var w=this.a
return w.l(new B.do1(w,this.b))},
$S:0}
B.do1.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.cyJ.prototype={
$2(d,e){var w,v,u,t=null,s=e.b>=560,r=x.p,q=A.a([A.Z(C.e8k,s?4:1)],r)
if(s)D.c.v(q,A.a([Ao.rV,C.b79],r))
q=A.a([A.M(q,D.j,t,D.d,D.e,0,t,t),D.X],r)
for(w=this.a.c.f,v=0;v<w.length;v=u){u=v+1
D.c.v(q,A.a([new B.aMI(u,w[v],s,t),D.z],r))}return A.x(q,D.j,t,D.d,D.e,0,D.i)},
$S:99}
B.dDV.prototype={
$1(d){return D.b.q(d)},
$S:7}
B.dDW.prototype={
$1(d){return d.length!==0},
$S:1}
B.dDX.prototype={
$1(d){return!S.eaj(d)},
$S:1}
B.bi_.prototype={
$1(d){var w=this.a,v=w.h(0,"color")
w=v==null?w.h(0,"cor"):v
return d.b===A.n(w==null?"":w)},
$S:307}
B.bi0.prototype={
$0(){var w=this.a,v=w.h(0,"color")
w=v==null?w.h(0,"cor"):v
w=C.cTJ.h(0,A.n(w==null?"":w))
if(w==null)w="amarelo"
return new A.aV(w,"",x.gc)},
$S:1205}
B.bi1.prototype={
$1(d){var w,v,u,t,s
for(w=A.n(d).split(","),v=w.length,u=this.a,t=0;t<v;++t){s=D.b.q(w[t])
if(s.length!==0&&!D.c.k(u,s))u.push(s)}},
$S:20}
B.dD2.prototype={
$3(d,e,f){return new B.Op(this.a,null)},
$C:"$3",
$R:3,
$S:z+19}
B.dD3.prototype={
$4(d,e,f,g){var w=x.e
return A.hP(g,new A.b1(A.dn(D.aC,e,null),new A.aZ(D.kP,D.N,w),w.i("b1<bu.T>")),null,!0)},
$S:105}
B.ceO.prototype={
$1(d){return d.toLowerCase()===this.a.toLowerCase()},
$S:1}
B.ceP.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.ceT.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
B.ceU.prototype={
$0(){var w=this.a
return w.l(new B.ceS(w,this.b))},
$S:0}
B.ceS.prototype={
$0(){return this.a.f=this.b.a},
$S:0}
B.ceV.prototype={
$0(){var w=this.a
return w.l(new B.ceR(w,this.b))},
$S:0}
B.ceR.prototype={
$0(){var w=this.a,v=w.gJd(),u=A.a0(v).i("R<1>")
v=A.G(new A.R(v,new B.ceQ(this.b),u),u.i("J.E"))
return w.r=v},
$S:0}
B.ceQ.prototype={
$1(d){return d!==this.a},
$S:1}
B.ceW.prototype={
$0(){var w=this.a
return w.a1n(w.e.a.a)},
$S:0}
B.ceX.prototype={
$1(d){return d.toLowerCase()===this.a.toLowerCase()},
$S:1}
B.ceY.prototype={
$0(){return this.a.a1n(this.b)},
$S:0}
B.ceZ.prototype={
$0(){var w=this.a.gaAl()
A.ad(this.b,!1).aH(new B.abC(C.Vl,w))
return null},
$S:0}
B.cf_.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
B.cf0.prototype={
$0(){var w=this.a,v=w.e.a.a
if(D.b.q(v).length!==0)w.a1n(v)
w=w.gaAl()
A.ad(this.b,!1).aH(new B.abC(C.aAq,w))},
$S:0}
B.dJT.prototype={
$4(d,e,f,g){var w,v,u,t,s,r,q=A.a([],x.Z)
for(w=this.b,v=this.a,u=d;u<=f;++u){t=u===d?e:0
s=u===f?g:w[u].length
if(s>t){r=v.a
if(r==null)r="amarelo"
q.push(new B.kg(u,t,s,r,D.b.Z(w[u],t,s),"voz","",D.t))}}return q},
$S:z+65}
B.dJR.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=d.length
if(i===0)return j
for(w=this.a,v=0;v<w.length;++v){u=B.dBh(w[v])
t=D.b.cl(u.b,d)
if(t>=0){w=u.a
s=w[t]
return new A.ak3([w[t+i-1]+1,s,v,v])}}r=B.dBh(D.c.a3(w," "))
q=D.b.cl(r.b,d)
if(q<0)return j
s=r.a
p=s[q]
o=s[q+i-1]+1
for(n=j,m=0,l=0,v=0;v<w.length;++v){i=w[v].length
k=m+i
if(n==null&&p<=k){l=D.m.U(p-m,0,i)
n=v}if(o<=k){n.toString
return new A.ak3([D.m.U(o-m,0,w[v].length),l,n,v])}m=k+1}return j},
$S:1206}
B.dJS.prototype={
$1(d){return d.length!==0},
$S:1}
B.dNu.prototype={
$1(d){var w=d.b
return w==null?"":w},
$S:481}
B.dN9.prototype={
$1(d){var w=d.b
return w==null?"":w},
$S:481}
B.dNa.prototype={
$1(d){var w=d.c,v=d.b
return w>v&&v<this.a.length&&w>0},
$S:z+1}
B.dNb.prototype={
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
return A.af(s,e,r,s,s,s,s,s,s,s,s,s,s,s,q,s,s,!0,s,s,s,s,s,s,s,s)},
$S:1208}
B.dNc.prototype={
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
B.dJp.prototype={
$2(d,e){return d+e},
$S:57}
B.dtX.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
B.dtY.prototype={
$1(d){var w=A.T("[A-Za-z\xc0-\xff0-9\xa7]",!0,!1,!1,!1)
return w.b.test(d)},
$S:1}
B.dtN.prototype={
$0(){var w=this.a,v=this.b
w.x=v.gcn()
w.y=v.gbj(v)
w.z=!1
w.w=w.r=this.c},
$S:0}
B.dtO.prototype={
$0(){var w,v=this
if(v.b)v.a.z=!0
w=v.c
if(w!=null)v.a.w=w},
$S:0}
B.dtQ.prototype={
$0(){var w=this.a
w.at=this.b
w.as=this.c},
$S:0}
B.dtR.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new B.dtP(w))},
$S:0}
B.dtP.prototype={
$0(){return this.a.as=-1},
$S:0}
B.dtM.prototype={
$2(d,e){return D.aL},
$S:11}
B.dtL.prototype={
$2(d,e){var w,v=this,u=null,t=e===v.a.a,s=A.p(999),r=v.b,q=r.a.w?u:new B.dtK(r,e,v.c),p=t?D.o:D.f.j(0.07),o=A.p(999),n=A.ah(t?D.o:D.f.j(0.1),1),m=v.c[e]
if(t)r=D.f
else{w=D.f.j(r.a.w?0.35:0.68)
r=w}return A.aA(!1,s,!0,A.iF(D.w,A.d(m.b,u,u,u,u,u,A.af(u,u,r,u,u,u,u,u,u,u,u,12,u,u,D.q,u,1,!0,u,u,u,u,u,u,u,u),u,u,u),u,D.d9,new A.u(p,u,n,o,u,u,D.k),A1.e5,u,u,u,u,D.qH,u,u),u,!0,u,u,u,u,new A.z("parte-artigo-"+e,x.O),u,u,u,u,u,u,q,u,u,u,u,u,u,u)},
$S:208}
B.dtK.prototype={
$0(){var w=this.b
return this.a.a1c(w,this.c[w].a)},
$S:0}
B.du2.prototype={
$1(d){var w,v=this
if(v.a[d].c)return v.b.bZ4(D.bV.j(0.2),As.or,v.c-1,D.bx)
w=v.d
if(w>=0&&d!==w)return v.b.cj(D.f.j(0.48))
return v.b},
$S:1209}
B.du1.prototype={
$1(d){var w,v,u,t=this,s=null,r=t.b,q=t.c,p=r.$1(q),o=x.k,n=A.a([],o),m=q===0
if(m)D.c.v(n,A.a([A.bz(s,s,s,s,s,s,s,s,s,C.Ts,t.d),A.bz(s,s,s,s,s,s,s,s,s,A.af(s,s,D.f.j(0.6),s,s,s,s,s,s,s,s,s,s,s,D.q,s,s,!0,s,s,s,s,s,s,s,s)," \u2014 ")],o))
o=t.e[q]
w=t.f
w=A.G(new A.R(w,new B.dtZ(q),A.a0(w).i("R<1>")),x.dm)
v=t.r
D.c.v(w,new A.R(v,new B.du_(q),A.a0(v).i("R<1>")))
v=t.a.a.at
D.c.v(w,new A.R(v,new B.du0(q),A.a0(v).i("R<1>")))
D.c.v(n,B.dWA(o.a,D.bP,w))
u=A.bz(n,s,s,s,s,s,s,s,s,p,s)
p=m?C.fdA:s
return A.eG(u,p,s,s,r.$1(q),s)},
$S:1210}
B.dtZ.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.du_.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.du0.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.dtW.prototype={
$2(d,e){var w=this,v=null,u=w.a
return A.w0(D.jf,w.r,v,v,new B.dtT(u),v,v,v,v,new B.dtU(u,w.b,w.c,w.d,w.e,w.f,d,e))},
$S:1211}
B.dtT.prototype={
$1(d){var w=this.a
w.b=d.geI()
w.a=new A.aL(Date.now(),0,!1)},
$S:85}
B.dtU.prototype={
$1(a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.a,d=e.b,a0=e.a
e.a=e.b=null
if(d==null||a0==null)return
if(a1.geI().am(0,d).ge7()>14)return
if(D.m.ah(new A.aL(Date.now(),0,!1).d1(a0).a,1000)>450)return
e=g.c
w=B.a3H(e)
v=g.d
u=v==null
t=u?0:v.length+3
s=x.k
r=A.a([],s)
if(!u)D.c.v(r,A.a([A.bz(f,f,f,f,f,f,f,f,f,C.Ts,v),C.auX],s))
v=g.b
u=v.a.r
s=g.f
q=A.a0(u).i("R<1>")
u=A.G(new A.R(u,new B.dtS(s),q),q.i("J.E"))
D.c.v(r,B.dWA(e,D.bP,u))
e=A.bz(r,f,f,f,f,f,f,f,f,g.e,f)
u=g.r
r=u.a_(x.in).w
u=A.cw(u,D.bt)
u=u==null?f:u.gbY()
p=A.o1(f,D.cl,f,f,f,e,D.ag,r,f,u==null?D.aR:u,D.bN)
p.Va(g.w.b)
e=w.length
o=D.m.U(p.fI(a1.geI()).a-t,0,e)
if(o===e&&o>0)--o
if(e===0)return
n=new B.dtV()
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
$S:161}
B.dtS.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.dtV.prototype={
$1(d){var w=A.T("[A-Za-z\xc0-\xff0-9\xa7]",!0,!1,!1,!1)
return w.b.test(d)},
$S:1}
B.csK.prototype={
$4(d,e,f,g){return this.a.b7(A.d2(new A.ae(d,e,d+f,e+g),D.RK),this.b)},
$S:1212}
B.b3g.prototype={
$1(d){return d.gnF()},
$S:z+6}
B.dA6.prototype={
$1(d){return d.gnF()},
$S:z+6}
B.dA7.prototype={
$1(d){return d.gnF()},
$S:z+6}
B.dEM.prototype={
$0(){var w=0,v=A.l(x.T),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h
var $async$$0=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
k=q.a
j=q.b
w=7
return A.b(A.D7("aulas_artigo/"+k+"/"+j),$async$$0)
case 7:p=e
o=B.aYq(p,"cache",D.cx,"")
if(o.gnF()){$.dxH.m(0,q.c,o)
B.TK(k,j)
u=o
r=[1]
w=5
break}w=8
return A.b(B.TK(k,j),$async$$0)
case 8:n=e
if(n.gnF()){u=n
r=[1]
w=5
break}w=9
return A.b(B.aY5(k,q.d),$async$$0)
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
m=A.a1(h)
l=A.ak(h)
k=B.aY5(q.a,q.d)
u=k
r=[1]
w=5
break
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
$.e81.H(0,q.c)
w=r.pop()
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$0,v)},
$S:z+10}
B.cN9.prototype={
$0(){var w=this.a.a,v=w.d
return B.eJC(w.e,w.r,v)},
$S:z+10}
B.cNa.prototype={
$0(){var w=this.b
w.e=this.a.a
w.f=!1},
$S:0}
B.cNb.prototype={
$1(d){var w=null,v=A.p(16)
return A.r(w,w,D.h,w,w,new A.u(D.y,w,A.ah(D.a0,1),v,w,w,D.k),w,d,w,w,w,w,w,w)},
$S:1213}
B.cNc.prototype={
$0(){return this.a.bFh(this.b)},
$S:0}
B.cNd.prototype={
$0(){var w=this.a
return w.aE4(w.r-1)},
$S:0}
B.cNe.prototype={
$0(){var w=this.a.c
w.toString
return A.dp(w)},
$S:0}
B.cNf.prototype={
$0(){var w=this.a
return w.aE4(w.r+1)},
$S:0}
B.cNh.prototype={
$0(){return A.dp(this.a)},
$S:0}
B.cNj.prototype={
$1(d){var w=this.a
return w.l(new B.cNg(w,d))},
$S:28}
B.cNg.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.cNi.prototype={
$2(d,e){return this.a.bdL(this.b.b[e],e,this.c)},
$S:23}
B.dsT.prototype={
$0(){return A.dp(this.a)},
$S:0}
B.dsU.prototype={
$0(){var w=this.a.a
return Ca.Ql(w.d+"\nhttps://www.youtube.com/watch?v="+w.c,null)},
$S:0}
B.dJm.prototype={
$1(d){return d.c>d.b&&d.f!=="ia"},
$S:z+1}
B.dy2.prototype={
$1(d){return A.n(d.dA(1))+A.n(d.dA(2))},
$S:15}
B.dy1.prototype={
$1(d){return A.n(d.dA(1))+A.n(d.dA(2))},
$S:15}
B.bMH.prototype={
$0(){A.cl("jurisprudencia_profunda")
var w=this.a
return Bg.ewz(w.w,w.r,w.e,w.d,w.f,w.c)},
$S:z+15}
B.bNY.prototype={
$0(){A.cl("artigo_praticar_cp")
return BR.ex1(this.a.c)},
$S:z+16}
B.df_.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new B.deZ(w))},
$S:25}
B.deZ.prototype={
$0(){return this.a.at=!0},
$S:0}
B.def.prototype={
$0(){return null},
$S:12}
B.deg.prototype={
$1(d){return null},
$S:16}
B.de3.prototype={
$0(){var w,v,u=this.a
if(u.c==null||this.b!==u.as)return
w=this.b
v=w.Q
v===$&&A.f()
if(v.length<=80)u.bsd()
u.ZG(w)},
$S:12}
B.dec.prototype={
$2(d,e){var w,v,u,t,s,r,q=this
for(u=J.aj(d),t=e+1;u.t();){w=u.gC(u)
s=w.b
r=s==null?null:s.a
v=r==null?0:r
if(D.b.q(w.a).length!==0&&v>=1)q.a.push(new A.aQD(e,v,D.b.q(w.a)))
q.$2(w.c,t)}},
$S:z+18}
B.ded.prototype={
$0(){return this.a.dy=this.b},
$S:0}
B.dee.prototype={
$0(){return this.a.dy=C.ac4},
$S:0}
B.de5.prototype={
$0(){},
$S:0}
B.de4.prototype={
$0(){return this.a.dx=this.b},
$S:0}
B.dew.prototype={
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
p=D.l.ac(384*J.ekt(q)/J.ekz(q))
w=7
return A.b(B.XW(q,C.vN,null,null,null,0,null,null,p,null,384,0,0),$async$$0)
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
$S:1214}
B.deE.prototype={
$0(){var w=this.a
w.z=!0
w.y=!1},
$S:0}
B.det.prototype={
$4(d,e,f,g){var w=e.gde(e)
return B.eLN(e.gbd(e),g,w)},
$C:"$4",
$R:4,
$S:z+11}
B.des.prototype={
$1(d){var w=this.a
if(w.c!=null&&d!=null){w.l(new B.den(w,d))
if(!w.y){w.x=d
A.bl().b3(new B.deo(w,d),x.y)}}},
$S:267}
B.den.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.deo.prototype={
$1(d){return d.aQ("Int","pdf_pagina_"+this.a.a.d,this.b)},
$S:482}
B.deq.prototype={
$1(d){var w,v,u,t=this.a
if(t.c==null||d==null||d===t.as)return
t.as=d
t.ax=!1
w=t.x
v=d.Q
v===$&&A.f()
if(!B.ebH(w,v.length)){t.y=!1
u=t.Q
if(u!=null&&(u.a.a&30)===0)u.cL(0,!1)}t.l(new B.dep(t,d))},
$S:z+20}
B.dep.prototype={
$0(){var w=this.b.Q
w===$&&A.f()
return this.a.r=w.length},
$S:0}
B.der.prototype={
$2(d,e){if(e)this.a.bb6()},
$S:z+21}
B.deu.prototype={
$3(d,e,f){return new B.Lt(null)},
$C:"$3",
$R:3,
$S:z+22}
B.dev.prototype={
$4(d,e,f,g){var w=null
return A.aR(new A.B(D.cb,A.x(A.a([C.bqe,D.a6,C.ejo,D.M,C.e7Q,D.K,A.cp(D.cP,w,new B.dem(this.a),w)],x.p),D.j,w,D.d,D.F,0,D.i),w),w,w,w)},
$C:"$4",
$R:4,
$S:z+23}
B.dem.prototype={
$0(){var w=this.a
return w.l(new B.del(w))},
$S:0}
B.del.prototype={
$0(){return this.a.CW++},
$S:0}
B.dek.prototype={
$1(d){var w=null,v=this.b,u=this.a.r
u=A.cT(w,D.t,!0,w,!0,D.v,w,A.cW(),v,w,w,w,w,w,2,A.eb(w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,u>0?"1 a "+u:"N\xfamero da p\xe1gina",w,w,w,w,w,w,w,w,w,w,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w),D.G,!0,w,w,!0,w,!1,w,D.aH,w,w,w,w,w,D.iq,w,w,w,1,w,w,!1,"\u2022",w,w,w,new B.deh(d),w,!1,w,w,!1,w,!0,w,D.ak,w,w,w,w,w,w,w,w,w,w,w,w,!0,D.ag,w,D.aQ,w,w,w,w)
return B4.nC(A.a([A.dq(B5.o_,w,w,w,new B.dei(d),w,w),A.cp(C.edD,w,new B.dej(d,v),w)],x.p),w,u,w,w,C.edY)},
$S:z+24}
B.deh.prototype={
$1(d){var w=A.b7(d,null)
A.ad(this.a,!1).aH(w)
return null},
$S:3}
B.dei.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
B.dej.prototype={
$0(){var w=A.b7(this.b.a.a,null)
A.ad(this.a,!1).aH(w)
return null},
$S:0}
B.deB.prototype={
$1(d){var w=this.a
return w.l(new B.deA(w,d))},
$S:1216}
B.deA.prototype={
$0(){var w=this.b
return this.a.cy=w.gN(w)},
$S:0}
B.deC.prototype={
$2(d,e){var w=null,v=this.a,u=v.dy[e],t=e===this.b,s=""+u.b,r=D.o.j(0.16),q=t?D.f:D.b6
return A.hZ(!1,new A.O(16+u.a*16,0,12,0),!0,w,!0,w,w,w,!0,w,new A.z("pdf-capitulo-"+s+"-"+e,x.O),w,w,w,w,w,new B.dez(v,u),t,w,r,w,w,w,w,w,A.d(u.c,w,2,D.x,w,w,A.af(w,w,q,w,w,w,w,w,w,w,w,13,w,w,D.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),A.d(s,w,w,w,w,w,BV.av5,w,w,w),w)},
$S:218}
B.dez.prototype={
$0(){return this.a.d.uD(this.b.b)},
$S:0}
B.deD.prototype={
$2(d,e){var w=null,v=e+1,u=this.a,t=v===u.f,s=""+v,r=A.p(8),q=t?D.o:B9.ex
q=A.ah(q,t?3:1)
r=A.r(w,A.rN(new B.dex(),u.bPi(v),x.cw),D.a1,w,C.aHA,new A.u(D.f,w,q,r,w,w,D.k),w,w,w,w,w,w,w,160)
q=t?D.f:D.nb
return new A.B(D.fK,A.cK(w,A.x(A.a([r,D.ah,A.d("P\xe1gina "+s,w,w,w,w,w,A.af(w,w,q,w,w,w,w,w,w,w,w,12,w,w,D.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),D.j,w,D.d,D.e,0,D.i),D.G,!1,new A.z("pdf-miniatura-"+s,x.O),w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new B.dey(u,v),w,w,w,w,w,w,w,w,w,w,!1,D.aJ),w)},
$S:86}
B.dey.prototype={
$0(){return this.a.d.uD(this.b)},
$S:0}
B.dex.prototype={
$2(d,e){var w=null,v=e.b
if(v==null)return C.dOz
return A.e2T(D.w,w,w,w,w,D.jd,D.cQ,w,v,!1,!1,!1,w,D.mj,1,w)},
$S:1218}
B.de7.prototype={
$1(d){var w=D.b.q(d),v=this.a
if(w.length===0)v.grG().a34()
else v.grG().b0Q(w,v.f)},
$S:3}
B.de8.prototype={
$1(d){return this.a.grG().Fz()},
$S:3}
B.de9.prototype={
$0(){return this.a.grG().Mp()},
$S:0}
B.dea.prototype={
$0(){return this.a.grG().Fz()},
$S:0}
B.deb.prototype={
$0(){var w=this.a
return w.l(new B.de6(w))},
$S:0}
B.de6.prototype={
$0(){var w=this.a
w.db=!1
w.fx.cc(0,D.bL)
w.grG().a34()},
$S:0}
B.deJ.prototype={
$0(){return A.dp(this.a)},
$S:0}
B.deK.prototype={
$0(){var w=this.a
return w.l(new B.deI(w))},
$S:0}
B.deI.prototype={
$0(){var w=this.a
return w.cx=!w.cx},
$S:0}
B.deL.prototype={
$0(){var w=this.a
return w.l(new B.deH(w))},
$S:0}
B.deH.prototype={
$0(){var w=this.a
return w.db=!w.db},
$S:0}
B.deR.prototype={
$0(){return this.a.d.aWN()},
$S:0}
B.deS.prototype={
$0(){return this.a.d.aWO()},
$S:0}
B.deT.prototype={
$1(d){var w=this.a
return w.l(new B.deG(w,d))},
$S:484}
B.deG.prototype={
$0(){var w=this.b
return this.a.e=w.gN(w)},
$S:0}
B.deU.prototype={
$0(){var w=this.a
return w.d.uD(w.f-1)},
$S:0}
B.deV.prototype={
$0(){var w=this.a
return w.d.uD(w.f+1)},
$S:0}
B.deW.prototype={
$0(){return this.a.CM(!1)},
$S:0}
B.deX.prototype={
$0(){return this.a.CM(!0)},
$S:0}
B.deY.prototype={
$0(){var w=this.a
return w.d.uD(w.f-1)},
$S:0}
B.deM.prototype={
$0(){var w=0,v=A.l(x.H),u=this,t,s,r,q
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=u.a
r=s.w
q=s.f
if(r===q)q=0
s.l(new B.deF(s,q))
w=2
return A.b(A.bl(),$async$$0)
case 2:t=e
s=s.a
w=q===0?3:5
break
case 3:w=6
return A.b(t.H(0,"pdf_marcador_"+s.d),$async$$0)
case 6:w=4
break
case 5:w=7
return A.b(t.aQ("Int","pdf_marcador_"+s.d,q),$async$$0)
case 7:case 4:return A.j(null,v)}})
return A.k($async$$0,v)},
$S:2}
B.deF.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.deN.prototype={
$0(){var w=this.a
return w.d.uD(w.w)},
$S:0}
B.deO.prototype={
$0(){return this.a.d.aWN()},
$S:0}
B.deP.prototype={
$0(){return this.a.d.aWO()},
$S:0}
B.deQ.prototype={
$0(){var w=this.a
return w.d.uD(w.f+1)},
$S:0}
B.cHp.prototype={
$1(d){return d===this.a.gcB()},
$S:70}
B.cHq.prototype={
$1(d){return d.a==="Art. 250"},
$S:70}
B.cH6.prototype={
$0(){return this.a.p1=-1},
$S:0}
B.cH7.prototype={
$0(){return this.a.p1=this.b},
$S:0}
B.cH8.prototype={
$1(d){var w=this.a,v=$.aJ.aR$.x.h(0,w.p4)
if(v!=null&&w.c!=null)A.qX(v,0.32,D.iP,D.d9,D.dv)},
$S:5}
B.cHd.prototype={
$1(d){var w=A.T("[^a-z0-9]",!0,!1,!1,!1)
return A.a6(d.toLowerCase(),w,"")},
$S:7}
B.cGU.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.cGa.prototype={
$0(){var w=this.a
w.fx=!0
w.fr=!1
w.w="Artigo"},
$S:0}
B.cGb.prototype={
$1(d){var w=this.a
if(w.c!=null)w.go.fP()},
$S:5}
B.cHr.prototype={
$0(){var w=this.a
w.fx=!1
w.fy.cc(0,D.bL)
w.k1=C.PQ
w.k2=-1},
$S:0}
B.cHc.prototype={
$0(){var w=this.a,v=this.b
w.k1=v
w.k2=v.length===0?-1:0},
$S:0}
B.cHv.prototype={
$0(){var w=this.a
w.k2=D.m.a4(w.k2+this.b,w.k1.length)},
$S:0}
B.cHy.prototype={
$1(d){var w=this.a,v=$.aJ.aR$.x.h(0,w.id)
if(v==null||w.c==null)return
w=w.c
w.toString
A.qX(v,0.3,D.iP,D.aC,A.ab(w,D.aw,x.w).w.ax?D.Z:D.dv)},
$S:5}
B.cGV.prototype={
$0(){var w=this.a,v=this.b
w.dy=v
if(v){w.w="Artigo"
w.ax=w.at=!1
w.as=null
w.cy=C.lx
w.cx=""}},
$S:0}
B.cGW.prototype={
$0(){return this.a.ay=!1},
$S:0}
B.cHX.prototype={
$0(){var w=this.a,v=w.ok
if(v.f.length!==0){v=v.gbj(0).at
v.toString
v=v>600}else v=!1
w.k4.sB(0,v)},
$S:0}
B.cHb.prototype={
$0(){var w=this.a
w.x=this.b
w.y=!1},
$S:0}
B.cHg.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new B.cHf())},
$S:25}
B.cHf.prototype={
$0(){},
$S:0}
B.cHh.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m=this.a
m.e=this.b
r=this.c.a
q=J.P(r)
p=A.ri(q.h(r,"fonte_leitura"))
m.f=p==null?17:p
p=A.bh(q.h(r,m.gae3()))
m.r=p==null?"":p
p=A.iV(q.h(r,"grifo_pronto_ativo"))
m.dy=p===!0
p=A.iV(q.h(r,"grifo_"+m.a.c.r+"_"+m.gcB().a))
if(p===!0)m.z=A.dT([m.gcB().a],x.N)
w=A.bh(q.h(r,"grifos_trechos_"+m.a.c.r+"_"+m.gcB().a))
if(w!=null&&w.length!==0)try{v=A.a([],x.Z)
for(r=J.aj(x.j.a(D.S.bx(0,w,null))),q=x.f,p=x.N,o=x.z;r.t();){u=r.gC(r)
if(q.b(u))J.be(v,B.e0F(A.bQ(u,p,o)))}v=v
r=A.a0(v).i("R<1>")
v=A.G(new A.R(v,new B.cHe(),r),r.i("J.E"))
m.Q=v
if(D.c.gbz(v))m.z=A.dT([m.gcB().a],p)}catch(n){t=A.a1(n)
s=A.ak(n)}},
$S:0}
B.cHe.prototype={
$1(d){return d.c>d.b},
$S:z+1}
B.cHi.prototype={
$0(){var w,v,u=this,t=u.b
if(t===!0){w=u.a
v=A.ck(w.e,x.N)
v.E(0,w.a.c.a+"-"+w.gcB().a)
w.e=v}if(t===!1){t=u.a
w=A.ck(t.e,x.N)
w.H(0,t.a.c.a+"-"+t.gcB().a)
t.e=w}t=u.c
if(t===!0){w=u.a
w.z=A.dT([w.gcB().a],x.N)}if(t===!1)u.a.z=A.au(x.N)},
$S:0}
B.cHj.prototype={
$0(){var w,v=this.a,u=this.b
v.Q=u
w=x.N
v.z=J.bF(u)?A.au(w):A.dT([v.gcB().a],w)},
$S:0}
B.cHk.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.cHn.prototype={
$1(d){var w=null,v=A.ab(d,D.fo,x.w).w,u=this.b,t=A.a([C.ek0,D.z,A.cT(w,D.t,!0,w,!0,D.v,w,A.cW(),u,w,w,w,w,w,2,C.byN,D.G,!0,w,w,!0,w,!1,w,D.aH,w,w,w,w,w,w,w,w,w,8,4,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,D.ak,w,w,w,w,w,w,w,w,w,w,w,w,!0,D.ag,w,D.aQ,w,w,w,w),D.z,A.cp(C6.axi,w,new B.cHl(d),w)],x.p)
if(this.a.r.length!==0)t.push(A.dq(C.e9t,w,w,w,new B.cHm(u,d),w,w))
return new A.B(new A.O(16,16,16,v.f.d+16),A.x(t,D.j,w,D.d,D.F,0,D.i),w)},
$S:156}
B.cHl.prototype={
$0(){A.ad(this.a,!1).aH(!0)
return null},
$S:0}
B.cHm.prototype={
$0(){this.a.cc(0,D.bL)
A.ad(this.b,!1).aH(!0)},
$S:0}
B.cHo.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.cGt.prototype={
$1(d){var w=null,v=this.a,u=x.p,t=A.a([A.aR(A.r(w,w,D.h,w,w,new A.u(D.f.j(0.22),w,w,A.p(999),w,w,D.k),w,4,w,D.fK,w,w,w,40),w,w,w),A.M(A.a([A.Z(A.x(A.a([C.enY,A.d(F.l2(v.gcB().a)+" \xb7 "+v.a.c.a,w,w,w,w,w,D.mK,w,w,w)],u),D.n,w,D.d,D.e,0,D.i),1),A.b5(w,w,w,w,C.a30,w,w,new B.cGj(d),w,w,w,"Fechar fun\xe7\xf5es",w)],u),D.j,w,D.d,D.e,0,w,w),D.K],u),s=this.b
if(s!=null)D.c.v(t,A.a([v.n9(D.dO,"Escutar p\xedlula do artigo","\xc1udio do artigo no player",D.o,new B.cGk(v,d,s)),D.X],u))
t.push(v.n9(D.ch,"Fazer aula","Aula guiada em p\xe1ginas deste artigo",D.aj,new B.cGl(v,d)))
t.push(D.X)
t.push(v.n9(C.Of,"Videoaula","3 v\xeddeos do tema para voc\xea escolher",D.o,new B.cGm(v,d)))
t.push(D.X)
t.push(v.n9(D.fu,"Mapa Mental","Mapa principal deste artigo, abre direto",D.bV,new B.cGn(v,d)))
t.push(D.X)
t.push(v.n9(D.v0,"Resumo","Conceitual, Feynman e Cornell",D.ai,new B.cGo(v,d)))
t.push(D.X)
t.push(v.n9(D.fN,"Perguntar","Tire d\xfavidas com a IA",D.bV,new B.cGp(v,d)))
t.push(D.X)
t.push(v.n9(D.c9,"Jurisprud\xeancia","S\xfamulas, temas e ac\xf3rd\xe3os do STF/STJ",C.aSl,new B.cGq(v,d)))
t.push(D.X)
t.push(v.n9(D.fP,"Grafo de conex\xf5es","Ver rela\xe7\xf5es do artigo",D.aj,new B.cGr(v,d)))
t.push(D.X)
t.push(v.n9(Bh.lq,"Copiar artigo","Texto para a \xe1rea de transfer\xeancia",D.cG,new B.cGs(v,d)))
return A.ua(D.w,A.r(w,A.ch(!0,A.bn(!0,w,t,w,w,AE.Dl,w,w,D.B,!1),D.W,!1),D.h,w,w,C.Ww,w,w,C.fa9,w,w,w,w,w),0.9,w)},
$S:202}
B.cGj.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
B.cGk.prototype={
$0(){var w,v,u
A.ad(this.b,!1).aH(null)
w=this.a
v=w.c
v.toString
u=this.c
AG.TX(v,AH.dPY(null,D.o,D.uY,null,u.d,u.e,"P\xedlula do artigo \xb7 "+w.a.c.a,u.a+" \xb7 "+u.b,u.c))},
$S:0}
B.cGl.prototype={
$0(){var w,v
A.ad(this.b,!1).aH(null)
w=this.a
v=w.c
v.toString
w=A.bk(new B.cGi(w),null,x.z)
A.ad(v,!1).ai(w)},
$S:0}
B.cGi.prototype={
$1(d){var w=this.a,v=w.a.c,u=w.gcB()
w.gcB()
return new B.QN(v.a,v.d,u.a,w.gP8(),null)},
$S:z+27}
B.cGm.prototype={
$0(){var w,v
A.ad(this.b,!1).aH(null)
w=this.a
v=w.c
v.toString
w=A.bk(new B.cGh(w),null,x.z)
A.ad(v,!1).ai(w)},
$S:0}
B.cGh.prototype={
$1(d){var w=this.a,v=w.a.c
return new B.Rl(v.a,v.e,w.gcB().a,w.gcB().b,w.gcB().d,w.gcB().c,null)},
$S:z+28}
B.cGn.prototype={
$0(){var w=0,v=A.l(x.H),u=this,t,s
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:A.ad(u.b,!1).aH(null)
t=u.a
s=t.c
s.toString
w=2
return A.b(A.aZ_(s,t.a.c.d,t.gcB().a),$async$$0)
case 2:if(!e&&t.c!=null)t.c.a_(x.q).f.aJ(A.cI(null,null,null,null,null,D.v,null,A.d("Mapa mental deste artigo ainda n\xe3o est\xe1 pronto.",null,null,null,null,null,null,null,null,null),null,D.a9,null,null,null,null,null,null,null,null,null,null))
return A.j(null,v)}})
return A.k($async$$0,v)},
$S:2}
B.cGo.prototype={
$0(){var w,v
A.ad(this.b,!1).aH(null)
w=this.a
v=w.c
v.toString
w=A.bk(new B.cGg(w),null,x.z)
A.ad(v,!1).ai(w)},
$S:0}
B.cGg.prototype={
$1(d){var w=this.a,v=w.a.c
return new B.Rh(v.a,v.e,w.gcB().a,w.gcB().b,w.gcB().d,w.gcB().c,null)},
$S:z+29}
B.cGp.prototype={
$0(){var w,v
A.ad(this.b,!1).aH(null)
w=this.a
v=w.c
v.toString
A.tB(v,new B.cGf(w),"")},
$S:0}
B.cGf.prototype={
$0(){var w=this.a.c
w.toString
return A.ad(w,!1).ai(A.bk(new B.cGc(),null,x.z))},
$S:0}
B.cGc.prototype={
$1(d){return D.fV},
$S:50}
B.cGq.prototype={
$0(){var w,v
A.ad(this.b,!1).aH(null)
w=this.a
v=w.c
v.toString
w=A.bk(new B.cGe(w),null,x.z)
A.ad(v,!1).ai(w)},
$S:0}
B.cGe.prototype={
$1(d){var w=this.a,v=w.a.c,u=w.gcB()
w=w.a.c
return new B.ZT(v.r,u.a,w.a,w.e,w.d,A.GG(w),null)},
$S:z+30}
B.cGr.prototype={
$0(){var w,v
A.ad(this.b,!1).aH(null)
w=this.a
v=w.c
v.toString
w=A.bk(new B.cGd(w),null,x.z)
A.ad(v,!1).ai(w)},
$S:0}
B.cGd.prototype={
$1(d){var w,v,u,t=this.a,s=t.a.c,r=s.e
r=r.length!==0?r:s.d
w=t.gcB()
v=A.a([],x.ka)
t=t.a.e
t=J.aj(t)
while(t.t()){u=t.gC(t)
v.push(new A.aQc(u.a,u.c))}return new A.BH(r,s.r,s.a,w.a,v,null)},
$S:486}
B.cGs.prototype={
$0(){A.ad(this.b,!1).aH(null)
var w=this.a
w.ON(w.gcB().a+" "+w.gcB().c,"Artigo copiado.")},
$S:0}
B.cGS.prototype={
$1(d){return new B.ZX(this.a,null)},
$S:z+31}
B.cGT.prototype={
$1(d){var w=null,v=this.a,u=x.p
return A.ua(D.w,A.r(w,A.ch(!0,A.bn(!0,w,A.a([A.aR(A.r(w,w,D.h,w,w,new A.u(D.f.j(0.22),w,w,A.p(999),w,w,D.k),w,4,w,D.fK,w,w,w,40),w,w,w),A.M(A.a([A.Z(A.x(A.a([C.ebL,A.d(F.l2(v.gcB().a)+" \xb7 "+v.a.c.a,w,w,w,w,w,D.mK,w,w,w)],u),D.n,w,D.d,D.e,0,D.i),1),A.b5(w,w,w,w,C.a30,w,w,new B.cGO(d),w,w,w,"Fechar praticar",w)],u),D.j,w,D.d,D.e,0,w,w),D.K,v.n9(D.nx,"Quest\xf5es","Treine com quest\xf5es deste tema",D.o,new B.cGP(v,d)),D.X,v.n9(D.mh,"Flashcards","Memorize com revis\xe3o r\xe1pida",L.cp,new B.cGQ(v,d)),D.X,v.n9(D.ch,"Li\xe7\xf5es","Estude a aula guiada do artigo",D.aj,new B.cGR(v,d))],u),w,w,AE.Dl,w,w,D.B,!1),D.W,!1),D.h,w,w,C.Ww,w,w,w,w,w,w,w,w),0.9,w)},
$S:202}
B.cGO.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
B.cGP.prototype={
$0(){var w,v
A.ad(this.b,!1).aH(null)
w=this.a.c
w.toString
v=A.bk(new B.cGN(),null,x.z)
A.ad(w,!1).ai(v)},
$S:0}
B.cGN.prototype={
$1(d){return D.auL},
$S:487}
B.cGQ.prototype={
$0(){var w,v
A.ad(this.b,!1).aH(null)
w=this.a.c
w.toString
v=A.bk(new B.cGM(),null,x.z)
A.ad(w,!1).ai(v)},
$S:0}
B.cGM.prototype={
$1(d){return D.I0},
$S:488}
B.cGR.prototype={
$0(){var w,v
A.ad(this.b,!1).aH(null)
w=this.a
v=w.c
v.toString
w=A.bk(new B.cGL(w),null,x.z)
A.ad(v,!1).ai(w)},
$S:0}
B.cGL.prototype={
$1(d){var w=this.a
return new B.QM(w.a.c,w.gcB(),null)},
$S:z+32}
B.cHw.prototype={
$0(){return this.a.w="Artigo"},
$S:0}
B.cHz.prototype={
$0(){var w,v=this.a,u=this.b
v.Q=u
w=x.N
v.z=u.length===0?A.au(w):A.dT([v.gcB().a],w)
v.as=null},
$S:0}
B.cGu.prototype={
$1(d){return!this.a.bBP(d,this.b.b)},
$S:z+1}
B.cGv.prototype={
$0(){return this.a.CW=this.b.b.d},
$S:0}
B.cHt.prototype={
$1(d){var w=this.a
return d.a===w.a&&w.b<d.c&&d.b<w.c},
$S:z+1}
B.cHu.prototype={
$2(d,e){var w=d.a,v=e.a
return w!==v?D.m.ab(w,v):D.m.ab(d.b,e.b)},
$S:z+33}
B.cH9.prototype={
$1(d){return d.a===this.a&&this.b<d.c&&d.b<this.c},
$S:z+1}
B.cHa.prototype={
$1(d){var w=d.b
return w.a===this.a&&this.b<w.c&&w.b<this.c},
$S:z+34}
B.cH_.prototype={
$0(){return this.a.ay=!1},
$S:0}
B.cH0.prototype={
$0(){var w=this.a
w.ay=w.ax=w.at=!0
w.cx=""
w.cy=C.lx},
$S:0}
B.cH3.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new B.cGX(w,d))},
$S:3}
B.cGX.prototype={
$0(){return this.a.cx=this.b},
$S:0}
B.cH2.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.l(new B.cGY(w,d))
w.bHM(d)},
$S:3}
B.cGY.prototype={
$0(){var w=this.a
w.ay=!1
w.cx=this.b},
$S:0}
B.cH1.prototype={
$1(d){var w=null,v=this.a
if(v.c==null)return
v.l(new B.cGZ(v))
v.c.a_(x.q).f.aJ(A.cI(w,w,w,w,w,D.v,w,A.d(d+". Confira a permissao do microfone.",w,w,w,w,w,w,w,w,w),w,D.a9,w,w,w,w,w,w,w,w,w,w))},
$S:3}
B.cGZ.prototype={
$0(){return this.a.ay=!1},
$S:0}
B.cH4.prototype={
$0(){return this.a.ay=!1},
$S:0}
B.cH5.prototype={
$0(){return this.a.ay=!1},
$S:0}
B.cHx.prototype={
$0(){return this.a.cy=this.b.a},
$S:0}
B.cHs.prototype={
$0(){var w=this.a
w.ay=w.ax=w.at=!1
w.as=null
w.cy=C.lx
w.cx=""},
$S:0}
B.cGK.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=null,n=A.ab(d,D.T,x.w).w,m=this.a,l=x.p,k=A.a([C.ee9,D.a6,m.n9(D.nv,"Grifo manual","Passe a canetinha sobre o trecho, sem menu de sele\xe7\xe3o",D.h0,new B.cGB(m,d)),D.X,m.n9(BN.uZ,"Grifar por voz","Fale o trecho e a cor, por exemplo: grifa de amarelo...",D.ai,new B.cGC(m,d))],l),j=this.b
if(j.length!==0)D.c.v(k,A.a([D.bJ,new B.axQ(j,new B.cGD(d,this.c),o)],l))
if(J.cf(m.Q)){j=A.d("Grifos deste artigo ("+J.aq(m.Q)+")",o,o,o,o,o,D.bi,o,o,o)
w=A.a([],l)
for(v=J.aj(m.Q),u=x.s;v.t();){t=v.gC(v)
s=C.mx.h(0,t.d)
s=A.r(o,o,D.h,o,o,new A.u(s==null?o:s.j(0.95),o,o,o,o,o,D.ad),o,22,o,o,o,o,o,22)
r=t.e
r=A.d(r.length===0?"Trecho grifado":r,o,2,D.x,o,o,o,o,o,o)
q=A.a([t.f==="voz"?"Por voz":"Manual"],u)
p=t.r
if(p.length!==0)q.push(p)
p=t.w
if(p.length!==0)q.push(new A.aa(p,new B.cGE(),A.a0(p).i("aa<1,c>")).a3(0," "))
w.push(A.hZ(!1,o,!0,o,!0,o,o,o,!0,o,o,s,o,o,o,o,new B.cGF(m,d,t),!1,o,o,o,o,o,A.d(D.c.a3(q," \xb7 "),o,2,D.x,o,o,o,o,o,o),o,r,A.b5(o,o,o,o,C.a3P,o,o,new B.cGG(m,d,t),o,o,o,"Remover este grifo",o),o))}w=A.bn(!0,o,w,o,o,o,o,o,D.B,!0)
v=A.a([],l)
for(u=J.bB(m.Q,new B.cGH(),x.N).dc(0),u=A.dc(u,u.r,A.N(u).c),t=u.$ti.c;u.t();){s=u.d
if(s==null)s=t.a(s)
v.push(A.dq(A.d("Apagar "+s,o,o,o,o,o,o,o,o,o),o,o,o,new B.cGI(m,d,s),o,o))}v.push(A.dq(C.eiS,o,o,o,new B.cGJ(m,d),o,o))
D.c.v(k,A.a([D.K,new A.bV(D.a8,o,o,j,o),D.M,new A.b2(C.aHw,w,o),A.cs(D.az,v,D.aM,o,0,8)],l))}return A.ch(!0,new A.b2(new A.ay(0,1/0,0,n.a.b*0.86),A.dz(new A.B(C.b42,A.x(k,D.j,o,D.d,D.F,0,D.i),o),o,D.G,o,o,o,o,!1,D.B),o),D.W,!0)},
$S:46}
B.cGB.prototype={
$0(){A.ad(this.b,!1).aH(null)
var w=this.a
w.l(new B.cGA(w))},
$S:0}
B.cGA.prototype={
$0(){var w=this.a
w.at=!0
w.ax=!1},
$S:0}
B.cGC.prototype={
$0(){A.ad(this.b,!1).aH(null)
this.a.Gn()},
$S:0}
B.cGD.prototype={
$1(d){A.ad(this.a,!1).aH(null)
A.I6(new B.cGz(this.b,d),x.P)},
$S:z+35}
B.cGz.prototype={
$0(){var w=this.a
if(w.e!=null)B.eaK(w,this.b)},
$S:12}
B.cGE.prototype={
$1(d){return"#"+d},
$S:7}
B.cGF.prototype={
$0(){A.ad(this.b,!1).aH(null)
A.I6(new B.cGy(this.a,this.c),x.H)},
$S:0}
B.cGy.prototype={
$0(){return this.a.uO(this.b)},
$S:2}
B.cGG.prototype={
$0(){var w,v
A.ad(this.b,!1).aH(null)
w=this.a
v=J.bO(w.Q,new B.cGx(this.c))
v=A.G(v,v.$ti.i("J.E"))
w.RW(v,"Grifo removido")},
$S:0}
B.cGx.prototype={
$1(d){return d!==this.a},
$S:z+1}
B.cGH.prototype={
$1(d){return d.d},
$S:z+36}
B.cGI.prototype={
$0(){var w,v,u
A.ad(this.b,!1).aH(null)
w=this.a
v=this.c
u=J.bO(w.Q,new B.cGw(v))
u=A.G(u,u.$ti.i("J.E"))
w.RW(u,"Grifos "+v+" apagados")},
$S:0}
B.cGw.prototype={
$1(d){return d.d!==this.a},
$S:z+1}
B.cGJ.prototype={
$0(){A.ad(this.b,!1).aH(null)
this.a.RW(C.lx,"Grifos apagados")},
$S:0}
B.cHI.prototype={
$0(){var w=0,v=A.l(x.H),u=this,t,s
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.b(B.a7n(t.a.c.a+"-"+t.gcB().a),$async$$0)
case 2:s=e
if(t.c!=null)t.l(new B.cHH(t,s))
w=3
return A.b(B.b_n(t.a.c,t.gcB(),s.k(0,t.a.c.a+"-"+t.gcB().a)),$async$$0)
case 3:return A.j(null,v)}})
return A.k($async$$0,v)},
$S:2}
B.cHH.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.cHJ.prototype={
$0(){var w=this.a
return w.l(new B.cHG(w))},
$S:0}
B.cHG.prototype={
$0(){var w=this.a
return w.dx=!w.dx},
$S:0}
B.cHK.prototype={
$0(){var w=this.a
return w.ON(w.a.c.w,"Endere\xe7o oficial copiado.")},
$S:0}
B.cHP.prototype={
$0(){var w,v=this,u=v.b
if(u!=="Artigo"&&v.a.at)v.a.aB0()
w=v.a
w.l(new B.cHF(w,u))},
$S:0}
B.cHF.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.cHQ.prototype={
$2(d,e){var w,v,u=$.cE(),t=u.gf0(),s=!1
if(t!=null){w=t.a
v=this.a
if(w===v.gHM()||w===v.gQ_()){w=u.r||u.w
s=w}}e.toString
return new A.DV(e,s,D.o,72,null)},
$S:1224}
B.cHR.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
B.cHS.prototype={
$2(d,e){var w=$.cE().gf0(),v=this.a,u=!0
if(!v.gml())if(w!=null){u=w.a
u=u!==v.gHM()&&u!==v.gQ_()}if(u)return D.b5
return A.dQS(new B.cHE(v),null,null,!0,null)},
$S:75}
B.cHE.prototype={
$0(){var w=$.aJ.aR$.x.h(0,this.a.p4)
if(w!=null)A.qX(w,0.32,D.iP,D.d9,D.dv)},
$S:0}
B.cHW.prototype={
$3(d,e,f){var w,v=null
if(e){w=D.bP.j(0.55)
w=A.x(A.a([A.aX(!1,D.H,!0,v,A.b5(v,v,v,v,C.bsg,v,v,new B.cHD(this.a),v,v,v,"Voltar ao topo",v),D.h,D.y,6,v,v,new A.hf(0,new A.as(w,1,D.D,-1)),v,v,D.R),D.X],x.p),D.d3,v,D.d,D.F,0,D.i)}else w=D.b5
return w},
$S:1225}
B.cHD.prototype={
$0(){return this.a.ok.eK(0,D.d9,D.dv)},
$S:0}
B.cHT.prototype={
$1(d){return this.a.ahJ(1)},
$S:3}
B.cHU.prototype={
$0(){return this.a.ahJ(-1)},
$S:0}
B.cHV.prototype={
$0(){return this.a.ahJ(1)},
$S:0}
B.cHL.prototype={
$0(){return this.a.Gi(1)},
$S:0}
B.cHM.prototype={
$0(){return this.a.Gi(-1)},
$S:0}
B.cHN.prototype={
$0(){var w=this.a
return w.l(new B.cHC(w))},
$S:0}
B.cHC.prototype={
$0(){var w=this.a
return w.fr=!w.fr},
$S:0}
B.cHO.prototype={
$0(){var w,v=this.a,u=this.b
v.l(new B.cHA(v,u))
w=v.cy
if(w.length!==0){v.l(new B.cHB(v))
v.Gq(w,u.a)}else if(v.as!=null&&!v.ax)v.bcL(u.a)},
$S:0}
B.cHA.prototype={
$0(){var w=this.a
w.CW=this.b.a
w.ch=!0},
$S:0}
B.cHB.prototype={
$0(){return this.a.cy=C.lx},
$S:0}
B.cNk.prototype={
$0(){return A.dp(this.a)},
$S:0}
B.cNl.prototype={
$0(){var w=this.c
return AG.TX(this.b,AH.dPY(null,D.o,D.uY,null,w.d,w.e,"P\xedlula do artigo \xb7 "+this.a.a.c.a,w.a+" \xb7 "+w.b,w.c))},
$S:0}
B.dKS.prototype={
$2(d,e){var w=this.a,v=w.a
return w.a=A.a6(v,d,e)},
$S:30}
B.dMO.prototype={
$0(){return this.a},
$S:z+37}
B.dMP.prototype={
$2(d,e){var w=this,v=w.a,u=w.b,t=w.c,s=w.d,r=w.e,q=B.dWa(d.b,v,t,u,s,r),p=D.m.ab(B.dWa(e.b,v,t,u,s,r),q)
return p!==0?p:D.m.ab(d.a,e.a)},
$S:z+38}
B.dCz.prototype={
$1(d){return d.a.length!==0},
$S:z+14}
B.dxx.prototype={
$1(d){return d.length>=4},
$S:1}
B.dxy.prototype={
$1(d){return"titulo.ilike.%"+d+"%"},
$S:7}
B.dxz.prototype={
aXw(d){var w=0,v=A.l(x.L),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$$1=A.h(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:g=d.a
f=A.a(["id","video_id","titulo","sobre_aula","duracao_segundos","ordem",g==="areas"?"thumb":"thumbnail"],x.s)
if(d.r)f.push("area")
q=D.c.a3(f,",")
t=4
w=7
return A.b(r.a.a0(d.d).aD(0,q).jO(r.b).bB(120).aF(0,D.bf),$async$$1)
case 7:p=a1
o=A.a([],x.R)
for(f=J.aj(p),k=x.N,j=x.z;f.t();){n=f.gC(f)
i=V.b3h(g,A.bQ(n,k,j))
J.be(o,new B.mJ(i.c,i.d,i.r,i.f,i.z,null,0))}u=o
w=1
break
t=2
w=6
break
case 4:t=3
e=s.pop()
m=A.a1(e)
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
B.ds2.prototype={
$0(){var w=this.a
w.f=!0
w.e=null},
$S:0}
B.ds3.prototype={
$0(){var w=this.a
w.d=this.b
w.f=!1},
$S:0}
B.ds4.prototype={
$0(){var w=this.a
w.e=this.b
w.f=!1},
$S:0}
B.ds_.prototype={
$1(d){var w=this.a
return new B.Rm(w.a,w.b,null)},
$S:z+41}
B.ds1.prototype={
$0(){return this.a.bdl(this.b)},
$S:0}
B.ds0.prototype={
$3(d,e,f){return C.aXC},
$S:66}
B.ds5.prototype={
$0(){return this.a.Df(!0)},
$S:0}
B.ds6.prototype={
$0(){return A.dp(this.a)},
$S:0}
B.ds7.prototype={
$0(){return this.a.Df(!0)},
$S:0}
B.ds8.prototype={
$0(){return this.a.Df(!0)},
$S:2}
B.cD6.prototype={
$1(d){var w=this.a
w.l(new B.cD5(w,d))},
$S(){return this.a.$ti.i("~(1)")}}
B.cD5.prototype={
$0(){var w=this.a,v=w.a
v.toString
w.e===$&&A.f()
w.e=new A.fG(C.Zv,this.b,null,null,v.$ti.i("fG<1>"))},
$S:0}
B.cD8.prototype={
$2(d,e){var w=this.a
w.l(new B.cD3(w,d,e))},
$S:21}
B.cD3.prototype={
$0(){var w=this.a,v=w.a
v.toString
w.e===$&&A.f()
w.e=new A.fG(C.Zv,null,this.b,this.c,v.$ti.i("fG<1>"))},
$S:0}
B.cD7.prototype={
$0(){var w=this.a
w.l(new B.cD4(w))},
$S:0}
B.cD4.prototype={
$0(){var w,v=this.a
v.a.toString
w=v.e
w===$&&A.f()
v.e=new A.fG(D.nf,w.b,w.c,w.d,w.$ti)},
$S:0}
B.cgi.prototype={
$1(d){var w,v
if(d.k(0,D.ay)&&d.k(0,D.ax)){w=this.a.gCf().k3
return A.bI(31,w.J()>>>16&255,w.J()>>>8&255,w.J()&255)}if(d.k(0,D.ax))return null
if(d.k(0,D.ay)){w=this.a.gCf()
v=w.Q
return v==null?w.y:v}return null},
$S:27}
B.bt2.prototype={
$1(d){return d.b},
$S:z+42}
B.bt3.prototype={
$0(){return new B.IU(this.a,A.au(x.cj))},
$S:z+43}
B.bt0.prototype={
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
return A.b(m.u3(new B.bt_(j,n,l)),$async$$0)
case 7:q=e
A.GM().$1("PdfDocument initial load: "+m.b.n(0)+" ("+l.gzx()+" ms)")
t=2
w=6
break
case 4:t=3
i=s.pop()
p=A.a1(i)
o=A.ak(i)
n=r.a
n.d=p
n.e=o
m=n.c
if(m!=null)m.p()
n.c=null;++n.f
n.an()
j=j.a
j=j==null?null:j.amu(A.cy(0,r.c.gE2(),0,0,0))
u=j
w=1
break
w=6
break
case 3:w=2
break
case 6:n=r.a
w=$.dNZ().h(0,n.a)!==n?8:9
break
case 8:w=10
return A.b(q.p(),$async$$0)
case 10:j=j.a
u=j==null?null:j.amu(A.cy(0,r.c.gE2(),0,0,0))
w=1
break
case 9:n.b_2(q)
j=j.a
u=j==null?null:j.amu(A.cy(0,r.c.gE2(),0,0,0))
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$0,v)},
$S:z+44}
B.bt_.prototype={
$2(d,e){var w=this.b
w.r=d
w.w=e
w.an()
this.a.a=new B.IV(d,e,A.cy(0,this.c.gE2(),0,0,0))},
$1(d){return this.$2(d,null)},
$S:1226}
B.bsZ.prototype={
$0(){var w=this.a
w.b.H(0,this.b)
w.RD()
return null},
$S:0}
B.dLu.prototype={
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
$S:1227}
B.bte.prototype={
$0(){var w=this,v=w.a.a,u=w.Q?1073741824:0
return w.b.Ly(w.z,w.x,w.as,v&3221225471|u,w.w,w.r,w.f,w.at,w.y,w.e,w.c,w.d)},
$S:z+45}
B.dLz.prototype={
$1(d){if($.dyX.a!==0){A.GM().$1("pdfrx: Context menu event prevented because PdfViewer has focus.")
d.preventDefault()}else A.GM().$1("pdfrx: Context menu event allowed.")},
$S:13}
B.btU.prototype={
$0(){var w=0,v=A.l(x.P),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$$0=A.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:d=q.a
if(d.a){w=1
break}if($.dRc==null){k=b.G.document.querySelector('meta[name="pdfium-wasm-module-url"]')
$.dRc=k==null?null:k.content}j=b.G
i=B.dRa("pdfium_worker.js")
h=B.dRa("pdfium.wasm")
g=new j.Blob(x.dM.a(A.bG(A.a(['const pdfiumWasmUrl="'+h+'";importScripts("'+i+'");'],x.s))),{type:"application/javascript"})
j.pdfiumWasmWorkerUrl=j.URL.createObjectURL(g)
f=j.document.createElement("script")
f.type="text/javascript"
f.charset="utf-8"
f.async=!0
f.type="module"
f.src=B.dRa("pdfium_client.js")
p=f
j.document.querySelector("head").appendChild(p)
o=new A.bC(new A.aT($.b9,x.j_),x.jk)
j=x.gX.c
n=A.G2(p,"load",new B.btS(o),!1,j)
m=A.G2(p,"error",new B.btT(o),!1,j)
t=4
w=7
return A.b(o.a,$async$$0)
case 7:r.push(6)
w=5
break
case 4:t=3
a0=s.pop()
l=A.a1(a0)
j=A.aS("Failed to load pdfium_client.js from "+A.n(A.aW(p,"src"))+": "+A.n(l))
throw A.y(j)
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
w=8
return A.b(J.a3T(n),$async$$0)
case 8:w=9
return A.b(J.a3T(m),$async$$0)
case 9:w=r.pop()
break
case 6:j=A.H(x.X,x.z)
j.m(0,"withCredentials",!1)
w=10
return A.b(B.zh("init",j),$async$$0)
case 10:d.a=!0
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$0,v)},
$S:29}
B.btS.prototype={
$1(d){return this.a.dL(0)},
$S:8}
B.btT.prototype={
$1(d){return this.a.i8(d)},
$S:8}
B.btV.prototype={
$1(d){return B.zh("loadDocumentFromUrl",A.a5(["url",this.a,"password",d,"useProgressiveLoading",this.b],x.X,x.z))},
$S:489}
B.btW.prototype={
$0(){var w=this.a.a
if(w!=null)w.b.unregisterCallback(w.a)
return null},
$S:0}
B.btX.prototype={
$2(d,e){return this.a.$2(d,e)},
$S:137}
B.btY.prototype={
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
return B.zh("loadDocumentFromUrl",s)},
$S:489}
B.cpY.prototype={
$0(){return B.zh("loadOutline",this.a.gSF())},
$S:231}
B.cpZ.prototype={
$1(d){return B.e6O(d)},
$S:z+12}
B.cpR.prototype={
$1(d){return B.e6O(d)},
$S:z+12}
B.cq2.prototype={
$0(){var w=0,v=A.l(x.P),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7
var $async$$0=A.h(function(a8,a9){if(a8===1)return A.i(a9,v)
for(;;)switch(w){case 0:s=t.d,r=s!=null,q=t.a,p=x.j,o=t.c,n=x.Y,m=x.t,l=t.b,k=x.g5,j=x.g6,i=t.e
case 3:if(q.d){w=1
break}h=q.Q
h===$&&A.f()
g=B.ezJ(h,l)
if(g.length===0){if(!q.d&&!q.f){q.f=!0
s=q.y
r=new B.Pq()
if(s.c)A.aF(A.aS(y.r))
q=s.b
if((q.c&4)===0)s.wE(r)
if(!q.gnc())A.aF(q.n_())
q.lC(r)}w=1
break}h=q.Q
f=D.c.j9(g,C.aLP)
e=A.a([],m)
for(d=f+1;d<h.length;++d)if(h[d].giQ())e.push(d)
w=5
return A.b(q.a3l(new B.cq_(q,f,e,g,o),n),$async$$0)
case 5:a0=a9
if(a0==null){w=1
break}e=J.P(a0)
a1=B.dSE(q,p.a(e.h(a0,"pages")))
a2=q.Q
a2=A.a(a2.slice(0),A.a0(a2))
a2.$flags=1
a3=a2
for(a2=a1.length,a4=0;a4<a1.length;a1.length===a2||(0,A.I)(a1),++a4){a5=a1[a4]
a6=a5.gc_()-1
if(a6<a3.length&&a6<h.length&&a3[a6]===h[a6])a3[a6]=a5}q.aJS(a3,!1)
q.Wo(e.h(a0,"missingFonts"))
if(a1.length===0){w=1
break}h=q.Q
a7=new A.R(h,new B.cq0(),A.a0(h).i("R<1>")).gD(0)
w=r?6:7
break
case 6:h=s.$3(a7,q.Q.length,i)
if(!j.b(h)){e=new A.aT($.b9,k)
e.a=8
e.c=h
h=e}w=8
return A.b(h,$async$$0)
case 8:if(!a9){if(D.c.cG(q.Q,new B.cq1()))if(!q.d&&!q.f){q.f=!0
s=q.y
r=new B.Pq()
if(s.c)A.aF(A.aS(y.r))
q=s.b
if((q.c&4)===0)s.wE(r)
if(!q.gnc())A.aF(q.n_())
q.lC(r)}w=1
break}case 7:w=3
break
case 4:case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:29}
B.cq_.prototype={
$0(){var w=this,v=A.c9(w.a.gSF(),x.X,x.z)
v.m(0,"firstPageIndex",w.b)
v.m(0,"loadedPageIndices",w.c)
v.m(0,"pageIndices",w.d)
v.m(0,"loadUnitDuration",D.m.ah(w.e.a,1000))
return B.zh("loadPagesProgressively",v)},
$S:231}
B.cq0.prototype={
$1(d){return d.giQ()},
$S:z+4}
B.cq1.prototype={
$1(d){return d.giQ()},
$S:z+4}
B.cpX.prototype={
$1(d){if(d>=0&&d<this.a&&!this.b[d].giQ())this.c.push(d)},
$S:28}
B.cpV.prototype={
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
else{p=A.a0(q)
o=p.i("eL<1,o>")
o=A.ck(new A.eL(new A.R(q,new B.cpS(r,s),p.i("R<1>")),new B.cpT(),o),o.i("J.E"))
l=A.G(o,A.N(o).c)}if(r&&l.length===0){w=1
break}w=3
return A.b(f.a3l(new B.cpU(f,l),x.Y),$async$$0)
case 3:k=e
if(k==null){w=1
break}q=J.P(k)
j=B.dSE(f,x.j.a(q.h(k,"pages")))
p=f.Q
i=A.a(p.slice(0),A.a0(p))
for(p=j.length,n=0;n<j.length;j.length===p||(0,A.I)(j),++n){h=j[n]
g=h.gc_()-1
if(r)o=g>=i.length||g>=s.length||i[g]!==s[g]
else o=!1
if(o)continue
if(g<i.length)i[g]=h
else i.push(h)}f.aJS(i,!r)
f.Wo(q.h(k,"missingFonts"))
case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:29}
B.cpS.prototype={
$1(d){return!this.a||!this.b[d-1].giQ()},
$S:38}
B.cpT.prototype={
$1(d){return d-1},
$S:59}
B.cpU.prototype={
$0(){var w=this.a,v=A.c9(w.gSF(),x.X,x.z),u=this.b
if(u!=null)v.m(0,"pageIndices",u)
w=w.Q
w===$&&A.f()
v.m(0,"currentPagesCount",w.length)
return B.zh("reloadPages",v)},
$S:231}
B.cpW.prototype={
$0(){var w,v=new A.qC(x.eM),u=A.a([],x.nD),t=this.a,s=x.bF,r=0
for(;;){w=t.Q
w===$&&A.f()
if(!(r<w.length))break
u.push(new A.aV(w[r],r,s));++r}v.SK(v,u)
return v},
$S:z+48}
B.cq3.prototype={
$1(d){var w=J.P(d),v=D.l.a8(A.hI(w.h(d,"pageIndex"))),u=w.h(d,"width"),t=w.h(d,"height"),s=D.l.a8(A.hI(w.h(d,"rotation"))),r=A.iV(w.h(d,"isLoaded")),q=A.hI(w.h(d,"bbLeft"))
w=A.hI(w.h(d,"bbBottom"))
return new B.LP(this.a,v+1,u,t,C.cpC[s],r===!0,q,w)},
$S:z+49}
B.cqj.prototype={
$0(){var w=this.a,v=A.c9(w.a.gSF(),x.X,x.z)
v.m(0,"pageIndex",w.c-1)
return B.zh("loadText",v)},
$S:231}
B.cqk.prototype={
$1(d){var w,v,u
x.j.a(d)
w=J.P(d)
v=this.a
u=v.w
v=v.x
return new B.j3(A.fb(w.h(d,0))-u,A.fb(w.h(d,1))-v,A.fb(w.h(d,2))-u,A.fb(w.h(d,3))-v)},
$S:z+50}
B.cql.prototype={
$0(){var w,v=this,u="formHandle",t=v.b,s=t.a,r=A.c9(s.gSF(),x.X,x.z)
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
return B.dBR("renderPage","imageBitmap",r,x.bp)},
$S:1230}
B.cqm.prototype={
$1(d){var w=d.b
return w==null?null:w.close()},
$S:1231}
B.dBp.prototype={
$1(d){return A.fb(d)},
$S:468}
B.bk_.prototype={
$0(){},
$S:0}
B.brT.prototype={
$0(){var w,v=this.a,u=v.c
if(u.a>=4)u.H(0,new A.bs(u,A.N(u).i("bs<1>")).gN(0))
w=A.a([],x.t)
u=v.b
u===$&&A.f()
if(u!=null)new B.brU(v,this.b,w).$1(u)
D.c.ew(w)
return A.fH(w,x.S)},
$S:1232}
B.brU.prototype={
$1(d){var w,v,u,t,s,r,q,p=this,o=p.b
if(!d.a.ih(o))return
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
B.brR.prototype={
$1(d){var w
if(this.a){w=this.b
w=d.c>w.a&&d.a<w.c}else{w=this.b
w=d.d>w.b&&d.b<w.d}return w},
$S:332}
B.brS.prototype={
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
B.brQ.prototype={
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
B.brV.prototype={
$1(d){var w,v=this.a,u=v.a,t=Math.max(Math.max(d.a-u,u-d.c),0)
v=v.b
w=Math.max(Math.max(d.b-v,v-d.d),0)
return t*t+w*w},
$S:491}
B.brW.prototype={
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
B.brP.prototype={
$2(d,e){var w,v=this.a.a,u=v[d].gbl(),t=v[e].gbl()
v=this.b
w=v?u.a:u.b
return D.l.ab(w,v?t.a:t.b)},
$S:57}
B.brY.prototype={
$1(d){return new A.aV(d.gc_(),d,x.p4)},
$S:z+56}
B.brZ.prototype={
$2(d,e){return this.a.b.h(0,d)!==e.c},
$S:z+57}
B.bs_.prototype={
$2(d,e){return this.a.b.h(0,d)!==e.a},
$S:z+58}
B.dLg.prototype={
$1(d){var w=this
return(Math.min(w.a,w.b+d)-Math.max(0,w.c-d))*(Math.min(w.d,w.e+d)-Math.max(0,w.f-d))},
$S:59}
B.dLj.prototype={
$2(d,e){var w=null,v=A.a([C.ff1,A.bz(w,w,w,w,w,w,w,w,w,D.bz," "+A.n(this.a)+"\n\n")],x.k),u=this.b
if(u!=null)v.push(A.bz(w,w,w,w,w,w,w,w,w,D.t6,u.n(0)))
u=A.Bx(A.p8(),w,-1,-1,w)
u.ae=new B.dLi()
v.push(A.bz(w,w,w,w,w,e.$1(u),w,w,w,w,"\n\nTo replace the error banner, set PdfViewerParams.errorBannerBuilder."))
return B1.dRw(A.eG(A.bz(v,w,w,w,w,w,w,w,w,w,w),w,w,w,C.e5O,w))},
$S:z+59}
B.dLi.prototype={
$0(){B.dVN("https://pub.dev/documentation/pdfrx/latest/pdfrx/PdfViewerParams/errorBannerBuilder.html")},
$S:0}
B.cqu.prototype={
$1(d){var w=A.avV(d,!0,!1)
if(w==null)return this.a.a.f
return new A.pB(new B.cqt(this.a),null,w,null)},
$S:22}
B.cqt.prototype={
$2(d,e){return this.a.a.f},
$S:75}
B.cqv.prototype={
$2(d,e){var w,v,u,t=e instanceof A.vU
if(t||e instanceof A.AK){w=this.a
v=w.a
u=e.b
if(v.c69(v.e,u,t)){w.d.E(0,u)
return D.p7}}else if(e instanceof A.It)if(this.a.d.H(0,e.b))return D.p7
return D.p8},
$S:273}
B.bRv.prototype={
$2(d,e){var w,v,u,t,s,r,q
for(w=this.a,v=this.b,u=this.c,t=d;t<e;++t){s=v[t].c_E(u)
r=w.a
if(!(s<r)){q=!1
if(s===r)if(isFinite(s)){r=w.b
r=r==null||t<r}else r=q
else r=q}else r=!0
if(r){w.b=t
w.a=s}if(s===0)break}},
$S:137}
B.bRu.prototype={
$1(d){var w,v=d*4,u=this.a.f,t=this.b,s=t.a,r=Math.max(Math.max(u[v]-s,s-u[v+2]),0)
t=t.b
w=Math.max(Math.max(u[v+3]-t,t-u[v+1]),0)
return r*r+w*w},
$S:232}
B.bRw.prototype={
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
$S:1235}
B.bRt.prototype={
$1(d){var w
if(d.b!==this.b)return!1
w=this.a
w.d=w.d-(128+d.a.f.byteLength)
return!0},
$S:z+61}
B.btG.prototype={
$2(d,e){var w
if(d.a!==this.b)return!1
w=this.a
w.d=w.d-d.b.length
return!0},
$S:z+62}
B.dwj.prototype={
$1(d){return this.aXu(d)},
aXu(d){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o,n
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:n=t.a
if(n.c==null){w=1
break}s=t.b.gav()
if(!(s instanceof A.av)){w=1
break}r=A.dY(s.bQ(0,null),D.N)
q=s.gM(0)
p=s.gM(0)
o=A.wk(r,A.dY(s.bQ(0,null),new A.v(q.a,p.b)))
w=!J.A(n.d,o)?3:4
break
case 3:n.d=o
r=n.a.d.$1(new B.a7R(o))
w=5
return A.b(x.p8.b(r)?r:A.db(r,x.H),$async$$1)
case 5:if(n.c!=null)n.l(new B.dwi())
case 4:case 1:return A.j(u,v)}})
return A.k($async$$1,v)},
$S:493}
B.dwi.prototype={
$0(){},
$S:0}
B.btl.prototype={
$1(d){return this.a.a+d},
$S:59}
B.bEW.prototype={
$2(d,e){return this.a?d:e},
$S:87}
B.bEX.prototype={
$2(d,e){return this.a?e:d},
$S:87}
B.bt4.prototype={
$0(){var w=this.a
w.x=!1
if(!w.y)w.an()},
$S:0}
B.cqs.prototype={
$0(){return this.a.bei(this.b)},
$S:0}
B.cqn.prototype={
$1(d){var w=this.a
if(w.ax||this.b!==w.f)return
w.fx=d
w.cy=!1
w.an()},
$S:35}
B.cqp.prototype={
$1(d){return this.aXk(d)},
aXk(b1){var w=0,v=A.l(x.P),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
var $async$$1=A.h(function(b2,b3){if(b2===1){s.push(b3)
w=t}for(;;)switch(w){case 0:a9=q.b
b0=q.a
if(a9!==b0.f){w=1
break}k=!q.c
j=new A.yr()
$.zC()
j.jW(0)
b0.cy=!0
i=b1.Q
i===$&&A.f()
h=b0.cx=i.length
if(b0.w.length!==h){b0.r=new B.wK(h,null,P.rl,A.N(b0).i("wK<z8.T>"))
b0.w=A.di(h,!1,!1,x.y)
b0.dy=!1
b0.Q=0
b0.id.a6(0)
b0.ch=b0.ay=null}if(h===0){b0.cy=!1
b0.an()
w=1
break}g=b0.aFu(b1.Q),i=b0.id,f=A.N(b0).i("q<z8.T>"),e=q.d,d=e.e,a0=x.H,a1=e.a,a2=b0.b.a,e=e.c
case 3:if(!(g!=null)){w=5
break}g.gc_()
b0.as=g.gc_()
if(a9!==b0.f){w=1
break}if(g.giQ())i.E(0,g.gc_())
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
case 7:a4=B.eCQ(p,a1,!0)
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
if(J.aq(o)!==0){a7=b0.r.aF0(a6).a
a8=b0.ay
if(a8!=null&&a8>=a7)b0.ay=a8+J.aq(o)
a4=b0.r
a5=a4.a
b0.r=new B.wK(a5,a4.agT(a4.b,0,a5,a6,o),P.rl,a4.$ti)}else a7=0
if(!n){a4=b0.w
a4.$flags&2&&A.bL(a4)
a4[a6]=!0;++b0.Q}a4=!n&&b0.Q<h
b0.cy=a4
a5=!0
if(b0.Q!==1)if(a4){a4=g.gc_()
a5=b0.x
a4=a4===(a5==null?null:a5.d)||j.gE2()>=a2}else a4=a5
else a4=a5
if(a4){b0.an()
a4=j.b
j.a=a4==null?$.aaD.$0():a4}if(a9!==b0.f){w=1
break}if(J.aq(o)!==0&&k){if(e){b0.ay=a7
b0.ch=null
b0.xg(a7)}k=!1}if(n){w=1
break}case 4:g=b0.aFu(b1.Q)
w=3
break
case 5:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$1,v)},
$S:z+64}
B.cqo.prototype={
$1(d){var w,v,u,t
if(!(d instanceof B.wb)||this.a.x==null)return
w=this.a
v=w.cx
if(v!=null){u=d.a.Q
u===$&&A.f()
t=u.length!==v}else t=!1
if(!t){v=d.b
u=w.id
u=new A.bs(v,A.N(v).i("bs<1>")).aO(0,u.gdM(u))
v=u}else v=!0
if(v)w.aIq()},
$S:z+7}
B.cqr.prototype={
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
w=q.giQ()?3:5
break
case 3:f=q
w=4
break
case 5:w=6
return A.b(B.azz(q,t.d),$async$$1)
case 6:case 4:p=f
if(p==null||o!==n.f){u=null
w=1
break}if(n.x!=null)n.id.E(0,r)
u=B.e2p(d).eX(0,p)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$$1,v)},
$S:z+66}
B.cqq.prototype={
$0(){return D.c.H(this.a.k2,this.b)},
$S:0}
B.csA.prototype={
$1(d){var w=this.a
w.c=!1
w.eR(0)},
$S:5}
B.btH.prototype={
$0(){var w=this.a.a
w=w==null?null:B.eA7(w)
return w==null?C.Rv:w},
$S:z+67}
B.cq8.prototype={
$1(d){return d.b.gao9()},
$S:z+68}
B.cq9.prototype={
$1(d){return d.a},
$S:z+69}
B.cqa.prototype={
$1(d){return d.b.gao9()},
$S:z+70}
B.cqb.prototype={
$1(d){return d.a},
$S:z+71}
B.cq6.prototype={
$0(){return A.a([],x.nN)},
$S:z+72}
B.cqc.prototype={
$1(d){return d>this.a},
$S:38}
B.cqi.prototype={
$2(d,e){return d==null||!e.giQ()||d.d===A.n(e.gde(e))+"x"+A.n(e.gbd(e))+"/"+e.gm3().a},
$S:z+73}
B.cqh.prototype={
$1(d){var w,v,u=this.b.Q
u===$&&A.f()
if(d>u.length)return!0
w=u[d-1]
u=this.c
v=this.a
return!u.$2(v.c.h(0,d),w)||!u.$2(v.e.h(0,d),w)},
$S:38}
B.cq7.prototype={
$1(d){return d.d===this.a},
$S:z+74}
B.cqd.prototype={
$2(d,e){var w=this.a
return J.qe(w.$1(e),w.$1(d))},
$S:57}
B.cqg.prototype={
$1(d){var w=D.m.a8(d.c*d.d*4)
return w},
$S:1237}
B.cqe.prototype={
$2(d,e){return d+this.a.$1(e.a)},
$S:z+75}
B.cqf.prototype={
$2(d,e){return d+this.a.$1(e.a)},
$S:z+76}
B.cqK.prototype={
$1(d){this.a.a.toString
return null},
$S:465}
B.cqN.prototype={
$1(d){var w=d.giV()
return B.e6Q(this.a,new A.v(-w.a,-w.b),!0)},
$S:494}
B.cqI.prototype={
$1(d){var w=this.a
w.a.toString
B.ezV(w,d)
w.eA=w.eo!=null&&d.c>0
w.ak1()
w.a.toString
return null},
$S:1239}
B.cqJ.prototype={
$1(d){var w,v,u,t=this.a
t.aii()
if(!t.eA){w=t.ge6().a.a[0]
v=t.at
v===$&&A.f()
v=!(w<v.a*0.999)
w=v}else w=!1
if(w)t.eo=null
if(t.as!=null){w=t.ge6()
v=w.a
u=t.as
u.toString
t.en=B.B1(v,u,0)
t.da=w.a.a[0]
B.ezW(t)}w=t.aBX()
if((w==null?null:w.gd2())!==!0)t.a2h()
t.a.toString
return null},
$S:464}
B.cqL.prototype={
$3(d,e,f){return B.ezS(this.a,d,e,f)},
$S:z+116}
B.cqC.prototype={
$1(d){return d.dQ(0,-this.a.a.f.x2,0,1)},
$S:184}
B.cqD.prototype={
$1(d){return d.dQ(0,this.a.a.f.x2,0,1)},
$S:184}
B.cqE.prototype={
$1(d){return d.dQ(this.a.a.f.x2,0,0,1)},
$S:184}
B.cqF.prototype={
$1(d){return d.dQ(-this.a.a.f.x2,0,0,1)},
$S:184}
B.cqH.prototype={
$1(d){var w,v=$.h9.da$
v===$&&A.f()
v=v.a
w=A.N(v).i("bp<2>")
if(new A.bp(v,w).k(0,D.kM)||new A.bp(v,w).k(0,D.lA))this.a.a.toString
return!1},
$S:494}
B.cqO.prototype={
$1(d){return B.ezU(this.a,d)},
$S:1241}
B.cqM.prototype={
$1(d){return B.ezT(this.a,d)},
$S:1242}
B.cqy.prototype={
$0(){var w,v,u=this.b
if(u.r!==0)return
u=u.ge6()
w=this.a.a
v=w.b
w=w.a
u.cc(0,v.ar(0,w.gB(w)))},
$S:0}
B.cqw.prototype={
$1(d){var w,v,u,t=this,s=t.b,r=new B.cqx(d,s),q=t.c,p=q.a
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
return}q.b=B.z9(s,w,t.r,!0)
s=s.ge6()
q=t.a.a
p=q.b
q=q.a
s.cc(0,p.ar(0,q.gB(q)))},
$S:z+78}
B.cqx.prototype={
$2(d,e){var w,v,u
if(e==null||e<1||e>this.a.a.length)return d
v=e-1
u=this.b.x.a[v]
v=this.a.a[v]
w=new A.v(u.a,u.b).am(0,new A.v(v.a,v.b))
v=new A.cX(new Float64Array(16))
v.bR(d)
v.dQ(-w.a,-w.b,0,1)
return v},
$S:1243}
B.cqz.prototype={
$0(){var w,v=this.b,u=this.a,t=u.b
t=B.dSJ(v,B.ezN(v,u.a,t,this.c),u.b)
t.toString
w=v.as
w.toString
return v.adO(t,u.a,w)},
$S:1244}
B.bXQ.prototype={
$0(){var w=this.a.a
if(w.c!=null)w.a.toString},
$S:0}
B.crg.prototype={
$2(d,e){return B.eA9(this.a,d,e)},
$S:303}
B.crf.prototype={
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
B.cqX.prototype={
$1(d){return d+1},
$S:59}
B.cqY.prototype={
$2(d,e){var w=this.a.x.a[e-1].fZ(this.b)
return d+Math.max(0,w.c-w.a)*Math.max(0,w.d-w.b)},
$S:1246}
B.cqZ.prototype={
$1(d){return d+1},
$S:59}
B.cr6.prototype={
$1(d){var w=d.gbl().am(0,this.a.gbl()),v=this.b.mv
return w.a*v.a+w.b*v.b>0},
$S:332}
B.cr7.prototype={
$1(d){var w=d.fZ(this.a)
return Math.max(0,w.c-w.a)*Math.max(0,w.d-w.b)},
$S:491}
B.cqW.prototype={
$2(d,e){var w,v,u,t=this.a,s=d.ih(t)
if(s!==e.ih(t))return s?-1:1
if(s){w=this.b
v=J.qe(w.$1(e),w.$1(d))
if(v!==0)return v}w=this.c
u=w.$1(d)
if(u!==w.$1(e))return u?-1:1
return D.l.ab(B.e6V(d,t),B.e6V(e,t))},
$S:1247}
B.cr_.prototype={
$2(d,e){var w=this.b.x.a
return this.a.$2(w[e.a-1],w[d.a-1])},
$S:z+79}
B.cr0.prototype={
$1(d){return!this.a.k(0,d)},
$S:38}
B.cr1.prototype={
$4(d,e,f,g){var w=this.a.a.f.at
if(e.gde(e)>w||e.gbd(e)>w)return Math.min(w/e.gde(e),w/e.gbd(e))
return g},
$S:z+11}
B.cr2.prototype={
$0(){if(this.a.b.k(0,this.b))B.jT(this.c,!1)},
$S:0}
B.cr3.prototype={
$2(d,e){return this.a.$2(d.b,e.b)},
$S:z+80}
B.cr4.prototype={
$1(d){return this.a.b.k(0,d.a.gc_())},
$S:z+81}
B.cr5.prototype={
$1(d){var w=this.a.x.a
return w[d-1].gbl().am(0,w[this.b.gc_()-1].gbl()).gpx()},
$S:232}
B.cqV.prototype={
$0(){var w=this,v=w.a,u=!1
if(v.c!=null)if(w.b==v.w)if(!w.c){v.a.toString
v=w.d===v.db}else v=!0
else v=u
else v=u
return v},
$S:43}
B.cqT.prototype={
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
if(!m.giQ()){u=null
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
B.cqU.prototype={
$0(){var w=this.a.rx,v=this.b,u=w.h(0,v),t=this.c.bk()
if(u==null?t==null:u===t)w.H(0,v)},
$S:12}
B.crc.prototype={
$1(d){return B.eA8(this.a,d)},
$S:497}
B.crd.prototype={
$1$relayout(d){return B.jT(this.a,!1)},
$0(){return this.$1$relayout(!1)},
$S:1249}
B.crb.prototype={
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
B.cr8.prototype={
$0(){var w=this
return B.aOj(w.a,w.b,w.c,w.d,w.e,w.f)},
$S:0}
B.cqP.prototype={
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
a2=a1===C.GX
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
if(a3!=null)a3.cb6(!1)}}}a3=b0.gkr()
a4=o
l=a3.aWh(a4,f.b.k(0,d.gc_())&&b0.gkr().e<=b0.gkr().f,a2)
if(l==null){f.a=!0
w=1
break}k=null
t=4
a2=a0.a
a3=a0.b
a4=b0.gai7()
b0.a.toString
a7=q.c
w=7
return A.b(B.XW(d,C.vN,a4,a7,null,512,a3,a2,null,a1,null,0,0),$async$$0)
case 7:k=b3
a1=!0
if(k!=null)if(b0.c!=null){b0.a.toString
a1=a7.a}if(a1){e=!1
if(k==null)if(b0.c!=null){b0.a.toString
e=!a7.a}if(e)B.dSN(b0,f.x,d.gc_(),q.w,x.i)
e=q.d
if(e!=null){if(k==null)a8="pdfium returned no image"
else a8=b0.c==null?"viewer gone":"cancelled mid-render"
j=a8
b0.pC===$&&A.f()
d.gc_()
A.n(j)
e.gzx()}r=[1]
w=5
break}i=new B.q5(k,a0.c,A.n(d.gde(d))+"x"+A.n(d.gbd(d))+"/"+d.gm3().a)
k=null
if(b0.c!=null){b0.a.toString
a1=a7.a}else a1=!0
if(a1){i.p()
r=[1]
w=5
break}if(!B.e6Y(b0,f,d.gc_(),i,l,!1)){r=[1]
w=5
break}a1=e.h(0,d.gc_())
if(a1!=null)a1.p()
e.m(0,d.gc_(),i)
e=f.x.H(0,d.gc_())
if(e!=null)e.p()
if(f===b0.id)b0.ayJ()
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
g=A.a1(b1)
if(b0.c!=null){b0.a.toString
e=!q.c.a}else e=!1
if(e)B.dSN(b0,f.x,d.gc_(),q.w,x.i)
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
B.cra.prototype={
$1(d){var w,v,u=this,t=!1
if(d.f*d.r<=u.b){w=u.d
v=u.a.a
if(d.a.u(0,u.c))if(d.c===v){t=d.b
t=t.a<=w.a&&t.b<=w.b&&t.c>=w.c&&t.d>=w.d}}return t},
$S:z+83}
B.cr9.prototype={
$0(){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i
var $async$$0=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:n=q.a
m=n.w
l=q.b
k=m.h(0,l.gc_())
j=q.c
i=j.bk()
if(k==null?i!=null:k!==i){w=1
break}t=3
k=q.d
if(!B.a1D(k,n)||q.e.a){r=[1]
w=4
break}w=6
return A.b(B.cqQ(k,n,l,q.f,q.e),$async$$0)
case 6:p=e
if(p!=null){i=m.h(0,l.gc_())
o=j.bk()
o=i==null?o==null:i===o
i=o}else i=!1
if(i){i=n.e
o=i.H(0,l.gc_())
if(o!=null)o.p()
i.m(0,l.gc_(),p)
i=n.y.H(0,l.gc_())
if(i!=null)i.p()
if(n===k.id)k.ayJ()
B.jT(k,!1)}else{k=p
if(k!=null)k.p()}r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
k=m.h(0,l.gc_())
j=j.bk()
if(k==null?j==null:k===j){m.H(0,l.gc_())
m=q.d
if(m.c!=null&&n===m.id){n=m.d
if(n!=null)n.gDi().eR(0)}}w=r.pop()
break
case 5:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$0,v)},
$S:2}
B.cqR.prototype={
$0(){var w,v=this,u=v.a,t=!1
if(B.a1D(u,v.b))if(!v.c.a){t=v.d
w=t.gc_()
u=u.x.a
u=w<=u.length&&u[t.gc_()-1].u(0,v.e.a)}else u=t
else u=t
return u},
$S:43}
B.cqS.prototype={
$0(){var w,v=this,u=v.a
if(u.c!=null){u.a.toString
w=!v.b.a}else w=!1
if(w)B.dSN(u,v.c.y,v.d.gc_(),v.e,x.ay)},
$S:0}
B.crh.prototype={
$0(){var w=this.a,v=w.c!=null
if(v)w.a.toString
if(v)B.jT(w,!1)
return null},
$S:0}
B.csv.prototype={
$1(d){return B.eAn(this.a,d)},
$S:63}
B.csw.prototype={
$1(d){var w=this.a
B.e74(w,B.LQ(w,d.a))
w.aT=w.bf
return null},
$S:39}
B.csu.prototype={
$1(d){var w=this.a
B.e74(w,B.LQ(w,d.a))
w.ap=C.l1
w.aC=!1
B.jT(w,!1)
return null},
$S:47}
B.cs1.prototype={
$0(){return B.LR(this.a,!0)},
$S:0}
B.csk.prototype={
$3(d,e,f){var w,v
if(d==null)return null
w=this.a
w.a.toString
v=B.eAq(w)
w.gV2()
return v.$2(this.b,new B.aad(!0,d,e,w))},
$S:z+84}
B.csj.prototype={
$0(){var w=this.b,v=this.a.$3(w.aU3(this.c,w.ba),null,w.aY)
w=A.a([],x.p)
if(v!=null)w.push(v)
return w},
$S:1250}
B.csl.prototype={
$1(d){var w=d instanceof A.dU||d instanceof A.bV
return w},
$S:1251}
B.csm.prototype={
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
$S:1252}
B.cs2.prototype={
$8$margin$marginOnBottom$marginOnTop(d,e,f,g,h,i,j,k){var w,v,u,t,s,r,q,p,o,n=this
if(d==null||g==null)return null
w=A.eh()
v=A.eh()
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
if(w.bk()<i)w.b=i
else{o=n.a.a
if(w.bk()+t+i>o)w.b=o-t-i}t=d.b
o=k==null?i:k
v.b=s-t-o
if(v.bk()<i)v.b=r+(j==null?i:j)
break
case 2:if(g.c===C.vO){w.b=p+i
t=w.bk()
o=d.a
if(t+o+i>n.a.a)w.b=q-o-i}else{w.b=q-d.a-i
if(w.bk()<i)w.b=p+i}t=d.b
v.b=u.b-t/2
if(v.bk()<i)v.b=i
else{o=n.a.b
if(v.bk()+t+i>o)v.b=o-t-i}break}return n.b.$3$margin(new A.v(w.bk(),v.bk()),d,i)},
$5(d,e,f,g,h){return this.$8$margin$marginOnBottom$marginOnTop(d,e,f,g,h,8,null,null)},
$S:z+85}
B.cs3.prototype={
$1(d){var w=this.a
w.lV=d.aaA(this.b)
B.jT(w,!1)},
$S:z+3}
B.cs4.prototype={
$1(d){var w=this.a
w.zE=d.aaA(this.b)
B.jT(w,!1)},
$S:z+3}
B.cse.prototype={
$1(d){var w=this.a
w.hA=C.hB
B.jT(w,!1)
return null},
$S:54}
B.csf.prototype={
$1(d){var w=this.a
w.hA=C.l1
B.jT(w,!1)
return null},
$S:52}
B.csg.prototype={
$1(d){var w=this.a
w.hA=C.hB
B.jT(w,!1)
return null},
$S:235}
B.csc.prototype={
$1(d){return B.e71(this.a,C.hB,d)},
$S:63}
B.csd.prototype={
$1(d){return B.e72(this.a,C.hB,d)},
$S:39}
B.csb.prototype={
$1(d){return B.e70(this.a,C.hB,d)},
$S:47}
B.cs5.prototype={
$1(d){var w=this.a
w.hK=d.aaA(this.b)
B.jT(w,!1)},
$S:z+3}
B.cs8.prototype={
$1(d){var w=this.a
w.hA=C.i_
B.jT(w,!1)
return null},
$S:54}
B.cs9.prototype={
$1(d){var w=this.a
w.hA=C.l1
B.jT(w,!1)
return null},
$S:52}
B.csa.prototype={
$1(d){var w=this.a
w.hA=C.i_
B.jT(w,!1)
return null},
$S:235}
B.cs6.prototype={
$1(d){return B.e71(this.a,C.i_,d)},
$S:63}
B.cs7.prototype={
$1(d){return B.e72(this.a,C.i_,d)},
$S:39}
B.csi.prototype={
$1(d){return B.e70(this.a,C.i_,d)},
$S:47}
B.csh.prototype={
$1(d){var w=this.a
w.jr=d.aaA(this.b)
B.jT(w,!1)},
$S:z+3}
B.csy.prototype={
$3(d,e,f){var w=d.a,v=d.b===C.zr?w.c-w.a:w.d-w.b
return v*this.a.ge6().a.a[0]<72},
$S:z+87}
B.crX.prototype={
$2(d,e){var w,v=this.a
if(v.a)d.a6H(this.b,D.C,4,!0)
$.aH()
w=A.b4()
w.r=v.b.gB(0)
w.b=D.aX
d.bu(this.b,w)},
$S:303}
B.crY.prototype={
$1(d){var w=d.a,v=!1
if(w>=0)if(w<=30){w=d.b
w=w>=0&&w<=30}else w=v
else w=v
return w},
$S:497}
B.csq.prototype={
$3(d,e,f){return B.eAj(this.a,d,e,f)},
$S:z+88}
B.cst.prototype={
$3(d,e,f){return B.eAm(this.a,d,e,f)},
$S:z+89}
B.cs_.prototype={
$2(d,e){var w=null
return A.pl(A.eO(w,w,w,new B.a0z(new B.crZ(this.a,this.b,d),w,w),new A.ao(e.b,e.d)),D.a1,w)},
$S:1253}
B.crZ.prototype={
$2(d,e){var w=this.a,v=w.a,u=w.b,t=Math.max(e.a/(w.c-v),e.b/(w.d-u)),s=d.c
J.bH(s.save())
d.aU(0,t)
s.translate(-v,-u)
u=this.b
u.a.toString
B.e6X(u,d,u.k1,null,!0,D.qS,262144,t*A.ab(this.c,null,x.w).w.b,w)
s.restore()},
$S:303}
B.csr.prototype={
$7(d,e,f,g,h,i,j){var w=null,v=h.a,u=h.b,t=80/Math.min(v,u),s=A.p(30),r=A.a([new A.bw(2,D.ap,B0.KZ,D.N,8)],x.V)
return A.r(w,A.dE(A.p(30),new A.ac(v*t,u*t,g,w),D.a1,w),D.h,w,w,new A.u(w,w,w,s,r,w,D.k),w,w,w,w,w,w,w,w)},
$S:z+90}
B.csp.prototype={
$2(d,e){return B.eAi(this.a,d,e)},
$S:z+91}
B.crV.prototype={
$0(){return this.a.f.a5T()},
$S:0}
B.crW.prototype={
$0(){return this.a.f.FE()},
$S:0}
B.css.prototype={
$0(){var w=this.a
B.aOn(w)
B.LR(w,!0)
return null},
$S:0}
B.csx.prototype={
$1(d){return B.eAp(this.a,d)},
$S:5}
B.cso.prototype={
$2(d,e){var w=Math.min(48,e/2)
if(w<=0)return 0
if(d<w)return-600*D.l.U((w-d)/w,0,1)
if(d>e-w)return 600*D.l.U((d-e+w)/w,0,1)
return 0},
$S:87}
B.csn.prototype={
$1(d){var w=this.a,v=this.b.ge6().a.a[0]
return d.dQ(-w.a/v,-w.b/v,0,1)},
$S:184}
B.csz.prototype={
$0(){var w=this.a
if(w.ax.c!=null)w.an()},
$S:12}
B.bth.prototype={
$1(d){return this.a.a[d-1]},
$S:1254}
B.bti.prototype={
$2(d,e){return d.jM(e)},
$S:1255}
B.cru.prototype={
$0(){},
$S:0}
B.crv.prototype={
$0(){},
$S:0}
B.crq.prototype={
$0(){var w=this.a
if(w.c!=null){w.a.toString
w=this.b===w.cx&&this.c==w.w}else w=!1
return w},
$S:43}
B.crm.prototype={
$1(d){var w
if(d>=1){w=this.a.Q
w===$&&A.f()
w=d<=w.length}else w=!1
return w},
$S:38}
B.crn.prototype={
$1(d){var w=this.a.Q
w===$&&A.f()
return!w[d-1].giQ()},
$S:38}
B.cro.prototype={
$3(d,e,f){if(this.a.$0()){A.GM().$1("PdfViewer: Loaded "+d+" of "+e+" pages in "+this.b.gzx()+" ms")
return!0}return!1},
$S:z+92}
B.crp.prototype={
$1(d){return d.giQ()},
$S:z+4}
B.crt.prototype={
$0(){var w=this.a,v=w.a.f.k4
return v==null?null:v.$1(w.w)},
$S:0}
B.crw.prototype={
$1(d){return d>=this.a&&d<=this.b},
$S:38}
B.crs.prototype={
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
$S:29}
B.crR.prototype={
$1(d){var w=this.a
if(d)$.dyX.E(0,w)
else $.dyX.H(0,w)
return null},
$S:6}
B.crS.prototype={
$2(d,e){var w=this.a
w.cO=d
return A.dh(new B.crQ(w))},
$S:1256}
B.crQ.prototype={
$2(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=this.a,a0=d.w.z
a0=a0==null?e:(a0.a&16)!==0
w=new A.ao(a2.b,a2.d)
d.a.toString
v=$.yl.gte().a
v=v
d.bRu(w)
if(d.x==null)return D.b5
d.a.toString
u=d.ge6()
t=d.a
t.toString
s=B.eA2(d)
r=d.at
r===$&&A.f()
t=t.f
q=B.ezY(d)
p=B.ezZ(d)
o=B.eA_(d)
n=B.eA3(d)
m=B.ezX(d)
l=B.eA1(d)
if(A.cg()!==D.e0)if(A.cg()!==D.fA)A.cg()
k=d.aKy(2,e)
j=d.aKz(2,e)
d.gV2()
i=B.aOo(d)?e:B.eAv(d)
h=B.aOo(d)?e:B.eAw(d)
g=B.aOo(d)?e:B.eAu(d)
f=A.dT([D.fR,D.fS],x.hm)
d.a.toString
f.E(0,D.ju)
i=A.kt(A.cK(e,A.eO(e,e,e,new B.a0z(B.eAf(d),B.eAd(d),e),d.x.b),D.qD,!1,e,e,e,e,e,e,e,e,e,e,e,e,g,i,h,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,f,!1,D.aJ),D.HX,D.iI,e,e,e,e,!0)
j=A.a([new A.fp(v,new B.a8r(t.f,C.b6t,e,s,A.cK(D.ck,A.cK(D.jf,i,D.G,!1,e,e,e,e,e,e,e,e,e,new B.crI(d),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B2.asL,!1,D.aJ),D.G,!1,e,e,new B.crJ(d),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new B.crK(d),e,e,e,new B.crL(d),e,e,e,e,e,e,e,!1,D.aJ),!1,!0,!0,1,r.b,r.a,e,t.k1,q,p,o,u,n,m,l,e,e,!0,!1,new A.f1(k.a-1,j.a-1),d.fy),e)],x.p)
if(d.ch&&v)D.c.v(j,d.bfq(a1))
if(d.ch)d.gGK().a.a.toString
if(d.ch)D.c.v(j,d.bfp(a1))
if(d.ch)d.gGK().a.a.toString
u=d.ch
if(u)d.a.toString
if(u)D.c.v(j,B.eAo(d,a1,w,a0!==!1))
return A.w0(D.iI,new B.aOd(d.bn,new A.aN(D.V,e,D.a_,D.v,j,e),e),e,e,new B.crM(d),new B.crN(d),new B.crO(d),e,e,new B.crP(d))},
$S:302}
B.crM.prototype={
$1(d){return this.a.a2g(d,d.geI(),d.gdw(d))},
$S:85}
B.crO.prototype={
$1(d){return this.a.a2g(d,d.geI(),d.gdw(d))},
$S:499}
B.crP.prototype={
$1(d){return this.a.a2g(d,d.geI(),d.gdw(d))},
$S:161}
B.crN.prototype={
$1(d){return this.a.a2g(d,d.geI(),d.gdw(d))},
$S:235}
B.crL.prototype={
$1(d){return this.a.a0M(d.a,C.dos)},
$S:83}
B.crJ.prototype={
$1(d){return this.a.a0M(d.a,C.dot)},
$S:65}
B.crK.prototype={
$1(d){return this.a.a0M(d.a,C.dov)},
$S:83}
B.crI.prototype={
$1(d){return this.a.a0M(d.a,C.dou)},
$S:354}
B.crA.prototype={
$0(){if(this.b){var w=this.a
if(w.d!=null)w.a.toString}},
$S:0}
B.crB.prototype={
$0(){var w,v,u,t=this.a
t.ax=t.P=t.bK5()
t.aiH()
w=t.b_
w.toString
v=t.at
v===$&&A.f()
t.go=w.arr(v)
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
B.cqG(u,D.N,v,D.Z)}t.YB(this.b,Math.max(t.at.a,t.ge6().a.a[0]))
w=t.ax
w.toString
if(w<=t.x.a.length)B.Gd(t,null,D.Z,w)},
$S:0}
B.crC.prototype={
$0(){var w=this.a,v=!0
if(w.c!=null)if(this.b===w.cy){v=w.d
v=(v==null?null:v.gmB())!==!0}if(v)return
w.a.toString
this.c.$0()},
$S:12}
B.crD.prototype={
$0(){var w=this,v=w.a,u=v.bb
if(u!=null)u.aUc(w.e,v.ge6().a.a[0],!0,!1,w.c,w.b,w.d)
if(v.cH==null)v.axL(w.e)},
$S:0}
B.crE.prototype={
$0(){var w=this,v=w.a,u=!0
if(v.c!=null)if(w.b===v.cy){u=v.d
u=(u==null?null:u.gmB())!==!0}if(u)return
u=v.bb
if(u!=null)u.aUc(w.f,v.ge6().a.a[0],w.r,w.w,w.d,w.c,w.e)
v.axL(w.f)
u=!0
if(v.c!=null)if(w.b===v.cy){v=v.d
v=(v==null?null:v.gmB())!==!0}else v=u
else v=u
if(v)return
if(w.w)w.x.$0()},
$S:12}
B.crz.prototype={
$0(){var w=this.a
w.bJ=!1
if(w.cX)B.e6R(w)
B.jT(w,!1)},
$S:0}
B.cry.prototype={
$0(){var w=this.a,v=w.a.f.R8
return v==null?null:v.$1(w.ax)},
$S:0}
B.crj.prototype={
$1(d){return d.b>=1},
$S:1258}
B.crk.prototype={
$1(d){return d.a},
$S:1259}
B.crl.prototype={
$2(d,e){return d.b>e.b?d:e},
$S:1260}
B.crx.prototype={
$0(){var w=this.a
if(w.c==null)return
w.a.toString},
$S:0}
B.crr.prototype={
$0(){return B.jT(this.a,!1)},
$S:0}
B.crF.prototype={
$1(d){var w=this,v=w.b,u=w.c.Q
u===$&&A.f()
if(v.a.a<=u.length){u=d.b
v=new A.bs(u,A.N(u).i("bs<1>")).aO(0,new B.crG(w.d,v))}else v=!0
if(v)w.a.a=!0},
$S:z+93}
B.crG.prototype={
$1(d){return d>=this.a.a.a&&d<=this.b.a.a},
$S:38}
B.crH.prototype={
$0(){var w=this,v=w.b,u=!1
if(v.c!=null)if(w.c===v.cy)if(!w.a.a){v=w.e.Q
v===$&&A.f()
v=w.d.a.a<=v.length}else v=u
else v=u
else v=u
return v},
$S:43}
B.crT.prototype={
$1(d){return this.a.push(D.b.Z(d.a.b,d.b,d.c))},
$S:z+94}
B.crU.prototype={
$1(d){var w=this.a
return d.d.aPc(w.a,w.b,0)},
$S:z+95}
B.bsV.prototype={
$1(d){return 1-d},
$S:4}
B.bsW.prototype={
$1(d){return D.m.U(D.l.ac((this.a+(2*d-this.b)*this.c)/2),0,255)},
$S:59}
B.bsX.prototype={
$1(d){return d.c===this.a},
$S:z+96}
B.bsY.prototype={
$0(){return C.amK},
$S:z+97}
B.bt8.prototype={
$1(d){return d instanceof B.wb&&d.b.V(0,this.a.gc_())},
$S:z+98}
B.bt7.prototype={
$1(d){var w=x.gk.a(d).b.h(0,this.a.gc_())
w.toString
return w},
$S:z+99}
B.btc.prototype={
$1(d){var w=this.a
if((w.a.a&30)===0)w.cL(0,d)},
$S:z+100}
B.btd.prototype={
$2(d,e){var w=this.a
if((w.a.a&30)===0)w.iM(d,e)},
$S:31}
B.bt9.prototype={
$1(d){if(d.glm(d).giQ())this.a.$1(d.glm(d))},
$S:z+101}
B.bta.prototype={
$0(){return this.a.$1(null)},
$S:0}
B.btb.prototype={
$1(d){return this.a.$1(null)},
$S:138}
B.btm.prototype={
$1(d){return!(d instanceof B.IW)},
$S:z+4}
B.bts.prototype={
$0(){return B.dR8(this.a,!1)},
$S:z+103}
B.btt.prototype={
$1(d){var w=this,v=w.a,u=v.d,t=w.b,s=u.h(0,t.gc_()),r=w.c.bk()
if(s==null?r==null:s===r){u.H(0,t.gc_())
if(t.giQ()&&w.d.u(0,new A.X(!1,!1))){v.c.m(0,t.gc_(),d)
if(!v.e.V(0,t.gc_()))v.f.E(0,t.gc_())
v.r=v.r+B.e2o(d)
v.q(0)}}return d},
$S:z+104}
B.btu.prototype={
$2(d,e){var w=this.a.d,v=this.b,u=w.h(0,v.gc_()),t=this.c.bk()
if(u==null?t==null:u===t)w.H(0,v.gc_())
A.m3(d,e)},
$S:191}
B.btp.prototype={
$1(d){return!this.a.e.V(0,d)},
$S:38}
B.btq.prototype={
$2(d,e){return!this.a.e.V(0,d)},
$S:z+105}
B.btr.prototype={
$2(d,e){return d+96+J.aq(e.e)*8},
$S:z+106}
B.bto.prototype={
$1(d){var w,v,u,t,s,r
if(d instanceof B.wb){w=d.a.Q
w===$&&A.f()
v=w.length
w=this.a
if(v<w.a)for(u=this.b,t=u.c,t=A.ck(new A.bs(t,A.N(t).i("bs<1>")),x.S),s=u.d,t.v(0,new A.bs(s,A.N(s).i("bs<1>"))),t=A.dc(t,t.r,A.N(t).c),s=t.$ti.c;t.t();){r=t.d
if(r==null)r=s.a(r)
if(r>v)u.Ez(r)}w.a=v
for(w=d.b,w=new A.ik(w,w.r,w.e),u=this.b;w.t();)u.Ez(w.d)}},
$S:z+7}
B.btv.prototype={
$2(d,e){return d.b-e.b},
$S:z+107}
B.btD.prototype={
$1(d){var w=d.a,v=w[0]
if(Math.abs(v)>Math.abs(w[1]))return v>0?C.mC:C.GY
else return C.zr},
$S:z+108}
B.btA.prototype={
$2(d,e){var w
if(d===e||d+1===e)return C.GZ
w=this.b
return this.a.$1(w[d].gbl().aQl(w[e-1].gbl()))},
$S:z+109}
B.btx.prototype={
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
if(w>v)g.f.push(new A.aQ_(f,w-v))}},
$4(d,e,f,g){return this.$6$isNewLine$isSpace(d,e,f,g,!1,!1)},
$5$isNewLine(d,e,f,g,h){return this.$6$isNewLine$isSpace(d,e,f,g,h,!1)},
$5$isSpace(d,e,f,g,h){return this.$6$isNewLine$isSpace(d,e,f,g,!1,h)},
$S:z+110}
B.bty.prototype={
$4(d,e,f,g){var w,v,u,t,s,r,q,p,o=this.a,n=o.length,m=$.egu().iu(0,D.b.Z(this.b,d,e))
for(w=new A.o4(m.a,m.b,m.c),v=this.c,u=x.F,t=d;w.t();){s=w.d
r=(s==null?u.a(s):s).b
q=r.index
p=d+q
v.$4(t,p,f,g)
t=d+(q+r[0].length)
v.$5$isSpace(p,t,f,g,!0)}v.$4(t,e,f,g)
return o.length-n},
$S:z+111}
B.btz.prototype={
$2(d,e){var w,v=d+1,u=this.a
if(v>=u.length)return e
w=u[v]
if(w.a>=w.c||w.b<=w.d)return e
return u[d].gbl().aQl(w.gbl())},
$S:1261}
B.btC.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o=A.a([],x.o3),n=e-1,m=this.a,l=new A.ra(new Float64Array(2))
l.asF(1,0)
w=m.$2(d,l)
for(v=d+1,l=this.b,u=d;v<n;){t=m.$2(v,w)
if(w.bUr(t)>1.5){s=v+1
o.push(new A.ajY(l.$1(w),s,u))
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
w=q}if(u<e)o.push(new A.ajY(l.$1(w),e,u))
return o},
$S:z+112}
B.btB.prototype={
$3$newLineEnd(d,e,f){var w,v,u,t,s,r,q,p,o=this,n=o.a.$2(d,e),m=o.b.$2(d,e),l=m.slice(0),k=A.a(l,A.a0(m))
if(k.length>=2)for(m=o.c,l=o.d,w=f!=null,v=o.e,u=0;u<k.length;){t=k[u]
s=t.c
r=t.b
q=B.Y0(m,r,s)
p=t.a
l.$4(s,r,p,q);++u
if(u===k.length&&w)v.$5$isNewLine(r,f,p,q,!0)}else{q=B.Y0(o.c,e,d)
o.d.$4(d,e,n,q)
if(f!=null)o.e.$5$isNewLine(e,f,n,q,!0)}},
$2(d,e){return this.$3$newLineEnd(d,e,null)},
$S:1262}
B.dKY.prototype={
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
$S(){return this.b.i("a9<0>()")}};(function aliases(){var w=B.apa.prototype
w.b66=w.p
w=B.aok.prototype
w.b5g=w.p
w=B.ai0.prototype
w.b48=w.p
w=B.ap3.prototype
w.b6_=w.p})();(function installTearOffs(){var w=a._instance_1u,v=a._instance_0u,u=a._static_0,t=a.installInstanceTearOff,s=a._static_1,r=a.installStaticTearOff
w(B.aht.prototype,"gbzj","a1n",8)
var q
v(q=B.ane.prototype,"gaED","bAc",0)
w(q,"gbgJ","bgK",9)
w(q,"gbgL","bgM",47)
w(q,"gbgN","bgO",54)
w(q,"gbgH","bgI",55)
v(B.alT.prototype,"gbFf","bFg",0)
u(B,"eRt","eBF",113)
v(q=B.amF.prototype,"gavD","bcg",0)
v(q,"gavn","YQ",2)
v(q,"gbPh","Sc",2)
v(q=B.alN.prototype,"gavH","avI",0)
v(q,"gb8A","b8B",0)
v(q,"gbpk","bpl",0)
w(q,"gbg2","bg3",8)
v(q,"gbL0","aIF",0)
v(q,"gbbJ","Gl",2)
v(q,"gaAm","BS",2)
v(q,"gb9e","b9f",0)
v(q,"gb9M","b9N",0)
v(q,"gbFb","bFc",0)
w(q,"gbcN","YV",25)
t(q,"gbcx",0,4,null,["$4"],["bcy"],26,0,0)
v(q,"gbbU","Gn",2)
v(q,"gbpn","aB0",0)
v(q,"gauw","b9j",0)
s(B,"eTG","eI_",114)
w(q=B.WT.prototype,"gbyq","byr",51)
w(q,"gbys","byt",52)
w(q,"gbyo","byp",53)
w(q,"gbE4","bE5",13)
w(q,"gbyu","aDW",13)
v(q,"gQ3","byk",0)
w(q,"gbE2","bE3",9)
v(q,"gQ4","byl",0)
v(q,"gagV","bym",0)
w(B.ahx.prototype,"gbBn","bBo",60)
v(B.aa6.prototype,"geg","p",0)
t(B.z8.prototype,"gc74",0,3,null,["$3"],["c75"],63,0,0)
r(B,"ePw",4,null,["$4"],["eE8"],115,0)
v(B.B2.prototype,"gaGJ","bGe",0)
v(q=B.aj9.prototype,"gai_","a23",0)
v(q,"gaG0","bEi",0)
v(q,"gaFV","bDT",0)
w(q,"gbDj","bDk",7)
t(B.azB.prototype,"gzj",1,0,function(){return{keepPinned:!1}},["$1$keepPinned","$0"],["aOU","a6"],102,0,0)
r(B,"eTy",1,null,["$1$1","$1"],["ecn",function(d){return B.ecn(d,x.z)}],77,0)})();(function inheritance(){var w=a.mixinHard,v=a.mixin,u=a.inheritMany,t=a.inherit
u(A.fk,[B.buu,B.FH,B.ax6,B.a_n,B.arr,B.ahy,B.aa5,B.bsU,B.E2,B.a2J,B.a2x,B.a2d,B.azF,B.Pu,B.Pv,B.qM,B.Y2,B.pC,B.nV,B.Pt,B.bsT,B.aaa,B.lF])
u(A.Q,[B.bjr,B.HF,B.hv,B.bK8,B.bc,B.I9,B.lp,B.kg,B.abC,B.Eo,B.ayN,B.Po,B.zO,B.I5,B.B6,B.mJ,B.Q5,B.aea,B.E0,B.qL,B.IV,B.csB,B.btP,B.rW,B.E1,B.fN,B.Pr,B.brO,B.a1z,B.brX,B.uw,B.a_f,B.bRs,B.btF,B.a7R,B.btg,B.btf,B.XY,B.bt5,B.aa7,B.SQ,B.aS1,B.cq5,B.akB,B.aOf,B.SV,B.cpH,B.q5,B.c2x,B.bt6,B.cq4,B.bXP,B.IX,B.ne,B.XX,B.azA,B.btI,B.btJ,B.aad,B.B3,B.aaf,B.azG,B.btK,B.cri,B.btM,B.aag,B.btL,B.btO,B.btN,B.btQ,B.bHS,B.aa4,B.azt,B.Pq,B.wb,B.azu,B.azx,B.azy,B.y2,B.btj,B.IW,B.y3,B.azB,B.btn,B.azD,B.y4,B.j3,B.Ps,B.k1,B.qN,B.pD,B.aac])
u(A.c0,[B.b7S,B.b7V,B.b7W,B.b7U,B.bUe,B.bf7,B.dxi,B.dCY,B.bcw,B.c3d,B.c3e,B.dDV,B.dDW,B.dDX,B.bi_,B.bi1,B.dD2,B.dD3,B.ceO,B.ceQ,B.ceX,B.dJT,B.dJR,B.dJS,B.dNu,B.dN9,B.dNa,B.dNc,B.dtX,B.dtY,B.du2,B.du1,B.dtZ,B.du_,B.du0,B.dtT,B.dtU,B.dtS,B.dtV,B.csK,B.b3g,B.dA6,B.dA7,B.cNb,B.cNj,B.dJm,B.dy2,B.dy1,B.df_,B.deg,B.det,B.des,B.deo,B.deq,B.deu,B.dev,B.dek,B.deh,B.deB,B.de7,B.de8,B.deT,B.cHp,B.cHq,B.cH8,B.cHd,B.cGb,B.cHy,B.cHg,B.cHe,B.cHn,B.cGt,B.cGi,B.cGh,B.cGg,B.cGc,B.cGe,B.cGd,B.cGS,B.cGT,B.cGN,B.cGM,B.cGL,B.cGu,B.cHt,B.cH9,B.cHa,B.cH3,B.cH2,B.cH1,B.cGK,B.cGD,B.cGE,B.cGx,B.cGH,B.cGw,B.cHW,B.cHT,B.dCz,B.dxx,B.dxy,B.dxz,B.ds_,B.ds0,B.cD6,B.cgi,B.bt2,B.bt_,B.dLu,B.dLz,B.btS,B.btT,B.btV,B.btY,B.cpZ,B.cpR,B.cq0,B.cq1,B.cpX,B.cpS,B.cpT,B.cq3,B.cqk,B.cqm,B.dBp,B.brU,B.brR,B.brS,B.brQ,B.brV,B.brW,B.brY,B.dLg,B.cqu,B.bRu,B.bRw,B.bRt,B.dwj,B.btl,B.cqn,B.cqp,B.cqo,B.cqr,B.csA,B.cq8,B.cq9,B.cqa,B.cqb,B.cqc,B.cqh,B.cq7,B.cqg,B.cqK,B.cqN,B.cqI,B.cqJ,B.cqL,B.cqC,B.cqD,B.cqE,B.cqF,B.cqH,B.cqO,B.cqM,B.cqw,B.cqX,B.cqZ,B.cr6,B.cr7,B.cr0,B.cr1,B.cr4,B.cr5,B.crc,B.crd,B.cra,B.csv,B.csw,B.csu,B.csk,B.csl,B.csm,B.cs2,B.cs3,B.cs4,B.cse,B.csf,B.csg,B.csc,B.csd,B.csb,B.cs5,B.cs8,B.cs9,B.csa,B.cs6,B.cs7,B.csi,B.csh,B.csy,B.crY,B.csq,B.cst,B.csr,B.csx,B.csn,B.bth,B.crm,B.crn,B.cro,B.crp,B.crw,B.crR,B.crM,B.crO,B.crP,B.crN,B.crL,B.crJ,B.crK,B.crI,B.crj,B.crk,B.crF,B.crG,B.crT,B.crU,B.bsV,B.bsW,B.bsX,B.bt8,B.bt7,B.btc,B.bt9,B.btb,B.btm,B.btt,B.btp,B.bto,B.btD,B.btx,B.bty,B.btB])
u(A.cm,[B.dER,B.bl9,B.dCX,B.do3,B.do2,B.do1,B.bi0,B.ceP,B.ceT,B.ceU,B.ceS,B.ceV,B.ceR,B.ceW,B.ceY,B.ceZ,B.cf_,B.cf0,B.dtN,B.dtO,B.dtQ,B.dtR,B.dtP,B.dtK,B.dEM,B.cN9,B.cNa,B.cNc,B.cNd,B.cNe,B.cNf,B.cNh,B.cNg,B.dsT,B.dsU,B.bMH,B.bNY,B.deZ,B.def,B.de3,B.ded,B.dee,B.de5,B.de4,B.dew,B.deE,B.den,B.dep,B.dem,B.del,B.dei,B.dej,B.deA,B.dez,B.dey,B.de9,B.dea,B.deb,B.de6,B.deJ,B.deK,B.deI,B.deL,B.deH,B.deR,B.deS,B.deG,B.deU,B.deV,B.deW,B.deX,B.deY,B.deM,B.deF,B.deN,B.deO,B.deP,B.deQ,B.cH6,B.cH7,B.cGU,B.cGa,B.cHr,B.cHc,B.cHv,B.cGV,B.cGW,B.cHX,B.cHb,B.cHf,B.cHh,B.cHi,B.cHj,B.cHk,B.cHl,B.cHm,B.cHo,B.cGj,B.cGk,B.cGl,B.cGm,B.cGn,B.cGo,B.cGp,B.cGf,B.cGq,B.cGr,B.cGs,B.cGO,B.cGP,B.cGQ,B.cGR,B.cHw,B.cHz,B.cGv,B.cH_,B.cH0,B.cGX,B.cGY,B.cGZ,B.cH4,B.cH5,B.cHx,B.cHs,B.cGB,B.cGA,B.cGC,B.cGz,B.cGF,B.cGy,B.cGG,B.cGI,B.cGJ,B.cHI,B.cHH,B.cHJ,B.cHG,B.cHK,B.cHP,B.cHF,B.cHR,B.cHE,B.cHD,B.cHU,B.cHV,B.cHL,B.cHM,B.cHN,B.cHC,B.cHO,B.cHA,B.cHB,B.cNk,B.cNl,B.dMO,B.ds2,B.ds3,B.ds4,B.ds1,B.ds5,B.ds6,B.ds7,B.ds8,B.cD5,B.cD3,B.cD7,B.cD4,B.bt3,B.bt0,B.bsZ,B.bte,B.btU,B.btW,B.cpY,B.cq2,B.cq_,B.cpV,B.cpU,B.cpW,B.cqj,B.cql,B.bk_,B.brT,B.dLi,B.dwi,B.bt4,B.cqs,B.cqq,B.btH,B.cq6,B.cqy,B.cqz,B.bXQ,B.crf,B.cr2,B.cqV,B.cqT,B.cqU,B.crb,B.cr8,B.cqP,B.cr9,B.cqR,B.cqS,B.crh,B.cs1,B.csj,B.crV,B.crW,B.css,B.csz,B.cru,B.crv,B.crq,B.crt,B.crs,B.crA,B.crB,B.crC,B.crD,B.crE,B.crz,B.cry,B.crx,B.crr,B.crH,B.bsY,B.bta,B.bts,B.dKY])
u(A.a_,[B.atF,B.a4T,B.aLT,B.aJY,B.aKa,B.aOr,B.OF,B.aez,B.avW,B.axf,B.axQ,B.qo,B.atI,B.aLS,B.aHg,B.agK,B.aK9,B.aMR,B.aJg,B.aHU,B.afg,B.ahC,B.afm,B.aJZ,B.atG,B.atH,B.aLV,B.agM,B.aKc,B.an4,B.aJi,B.aOt,B.aLU,B.afn,B.agL,B.aKb,B.aOs,B.an3,B.aJh,B.aHV,B.ai7,B.aW6,B.Lr,B.SG,B.aHh,B.agB,B.aRz,B.aRB,B.aRA,B.aMI,B.M9,B.aeT,B.a0m,B.a8b,B.ZT,B.ZX,B.aw0,B.axb,B.aMi])
u(A.cM,[B.csC,B.bjE,B.bf8,B.bf9,B.bf6,B.cvl,B.cfc,B.bZs,B.cfj,B.do4,B.cyJ,B.dNb,B.dJp,B.dtM,B.dtL,B.dtW,B.cNi,B.dec,B.der,B.deC,B.deD,B.dex,B.cHu,B.cHQ,B.cHS,B.dKS,B.dMP,B.cD8,B.btX,B.brP,B.brZ,B.bs_,B.dLj,B.cqt,B.cqv,B.bRv,B.btG,B.bEW,B.bEX,B.cqi,B.cqd,B.cqe,B.cqf,B.cqx,B.crg,B.cqY,B.cqW,B.cr_,B.cr3,B.crX,B.cs_,B.crZ,B.csp,B.cso,B.bti,B.crS,B.crQ,B.crl,B.btd,B.btu,B.btq,B.btr,B.btv,B.btA,B.btz,B.btC])
u(A.kp,[B.aK2,B.aSu,B.aOz,B.a0z])
u(A.Y,[B.Yt,B.Rh,B.Op,B.adA,B.QN,B.Rm,B.Lt,B.KM,B.K0,B.QM,B.Rl,B.Bt,B.a8r,B.ahw,B.aae,B.Ll,B.Y1])
u(A.a7,[B.apa,B.aUz,B.aht,B.ane,B.alT,B.aUJ,B.aok,B.amF,B.alN,B.aTP,B.aUI,B.aly,B.ai0,B.ahx,B.aOg,B.aWd,B.ap3])
t(B.aPy,B.apa)
t(B.aHk,B.aok)
t(B.acT,B.Bt)
t(B.cgh,A.A3)
u(B.qL,[B.azw,B.azv])
u(A.b6,[B.IU,B.z8])
t(B.btR,B.btP)
t(B.aOc,B.rW)
t(B.aOe,B.E1)
t(B.aWV,B.fN)
t(B.LP,B.aWV)
t(B.aa9,B.Pr)
t(B.WT,B.ai0)
t(B.aKk,A.mA)
t(B.aCE,B.btg)
u(A.mv,[B.aa6,B.aOq])
t(B.azE,B.z8)
u(A.b0,[B.wK,B.ae1])
t(B.B2,A.ae8)
t(B.rf,B.akB)
t(B.LO,B.q5)
t(B.aOd,A.cN)
t(B.aOp,A9.adW)
t(B.aj9,B.ap3)
t(B.azH,B.btK)
t(B.aah,B.btM)
t(B.azI,B.btO)
t(B.azC,B.azx)
u(B.y3,[B.aab,B.XZ])
w(B.apa,A.er)
w(B.aok,A.er)
v(B.aWV,B.btj)
w(B.ai0,A.iq)
w(B.ap3,A.iq)})()
A.bE(b.typeUniverse,JSON.parse('{"atF":{"a_":[],"m":[]},"a4T":{"a_":[],"m":[]},"aLT":{"a_":[],"m":[]},"aJY":{"a_":[],"m":[]},"aKa":{"a_":[],"m":[]},"aOr":{"a_":[],"m":[]},"OF":{"a_":[],"m":[]},"aez":{"a_":[],"m":[]},"avW":{"a_":[],"m":[]},"aK2":{"b6":[]},"aSu":{"b6":[]},"axf":{"a_":[],"m":[]},"axQ":{"a_":[],"m":[]},"Yt":{"Y":[],"m":[]},"qo":{"a_":[],"m":[]},"aPy":{"a7":["Yt"]},"atI":{"a_":[],"m":[]},"aLS":{"a_":[],"m":[]},"aHg":{"a_":[],"m":[]},"agK":{"a_":[],"m":[]},"aK9":{"a_":[],"m":[]},"aMR":{"a_":[],"m":[]},"aJg":{"a_":[],"m":[]},"aHU":{"a_":[],"m":[]},"afg":{"a_":[],"m":[]},"ahC":{"a_":[],"m":[]},"afm":{"a_":[],"m":[]},"aJZ":{"a_":[],"m":[]},"atG":{"a_":[],"m":[]},"atH":{"a_":[],"m":[]},"aLV":{"a_":[],"m":[]},"agM":{"a_":[],"m":[]},"aKc":{"a_":[],"m":[]},"an4":{"a_":[],"m":[]},"aJi":{"a_":[],"m":[]},"aOt":{"a_":[],"m":[]},"aLU":{"a_":[],"m":[]},"afn":{"a_":[],"m":[]},"agL":{"a_":[],"m":[]},"aKb":{"a_":[],"m":[]},"aOs":{"a_":[],"m":[]},"an3":{"a_":[],"m":[]},"aJh":{"a_":[],"m":[]},"aHV":{"a_":[],"m":[]},"ai7":{"a_":[],"m":[]},"aW6":{"a_":[],"m":[]},"Lr":{"a_":[],"m":[]},"SG":{"a_":[],"m":[]},"aHh":{"a_":[],"m":[]},"agB":{"a_":[],"m":[]},"Rh":{"Y":[],"m":[]},"aUz":{"a7":["Rh"]},"aRz":{"a_":[],"m":[]},"aRB":{"a_":[],"m":[]},"aRA":{"a_":[],"m":[]},"aMI":{"a_":[],"m":[]},"M9":{"a_":[],"m":[]},"aeT":{"a_":[],"m":[]},"a0m":{"a_":[],"m":[]},"Op":{"Y":[],"m":[]},"adA":{"Y":[],"m":[]},"aht":{"a7":["Op"]},"ane":{"a7":["adA"]},"a8b":{"a_":[],"m":[]},"aOz":{"b6":[]},"QN":{"Y":[],"m":[]},"alT":{"a7":["QN"]},"Rm":{"Y":[],"m":[]},"aUJ":{"a7":["Rm"]},"ZT":{"a_":[],"m":[]},"ZX":{"a_":[],"m":[]},"Lt":{"Y":[],"m":[]},"QM":{"Y":[],"m":[]},"aHk":{"a7":["Lt"]},"KM":{"Y":[],"m":[]},"amF":{"a7":["KM"]},"K0":{"Y":[],"m":[]},"alN":{"a7":["K0"]},"aTP":{"a7":["QM"]},"aw0":{"a_":[],"m":[]},"Rl":{"Y":[],"m":[]},"aea":{"bv":[]},"aUI":{"a7":["Rl"]},"Bt":{"Y":[],"m":[]},"aly":{"a7":["Bt<1,2>"]},"acT":{"Bt":["1","fG<1>"],"Y":[],"m":[],"Bt.T":"1","Bt.S":"fG<1>"},"axb":{"a_":[],"m":[]},"IU":{"b6":[]},"azw":{"qL":[]},"azv":{"qL":[]},"LP":{"fN":[]},"aOc":{"rW":[]},"aOe":{"E1":[]},"aa9":{"Pr":[]},"a8r":{"Y":[],"m":[]},"WT":{"a7":["a8r"]},"aMi":{"a_":[],"m":[]},"aKk":{"mA":["mB"],"mA.T":"mB"},"ahw":{"Y":[],"m":[]},"ahx":{"a7":["ahw"]},"aae":{"Y":[],"m":[]},"aOg":{"a7":["aae"]},"Ll":{"Y":[],"m":[]},"aWd":{"a7":["Ll"]},"aa6":{"b6":[]},"azE":{"z8":["pD"],"b6":[],"z8.T":"pD"},"z8":{"b6":[]},"wK":{"b0":["1"],"L":["1"],"ca":["1"],"J":["1"],"b0.E":"1","J.E":"1"},"B2":{"b6":[]},"rf":{"akB":[]},"LO":{"q5":[]},"Y1":{"Y":[],"m":[]},"aOq":{"b6":[]},"aOd":{"cN":[],"cO":[],"m":[]},"a0z":{"b6":[]},"aOp":{"eg":["cX"],"b6":[]},"aj9":{"a7":["Y1"]},"wb":{"y1":[]},"Pq":{"y1":[]},"azu":{"y1":[]},"azx":{"bv":[]},"azC":{"bv":[]},"IW":{"dR9":[],"fN":[]},"esK":{"dR9":[],"fN":[]},"aab":{"y3":[]},"XZ":{"y3":[]},"ae1":{"b0":["1"],"L":["1"],"ca":["1"],"J":["1"],"b0.E":"1","J.E":"1"}}'))
var y={d:"CAP\xcdTULO I \u203a DAS NORMAS FUNDAMENTAIS DO PROCESSO CIVIL",g:"CAP\xcdTULO II \u203a DA APLICA\xc7\xc3O DAS NORMAS PROCESSUAIS",p:"LIVRO II \u203a DA FUN\xc7\xc3O JURISDICIONAL \u203a T\xcdTULO I \u203a DA JURISDI\xc7\xc3O E DA A\xc7\xc3O",k:"LIVRO II \u203a DA FUN\xc7\xc3O JURISDICIONAL \u203a T\xcdTULO II \u203a CAP\xcdTULO II \u203a DA COOPERA\xc7\xc3O INTERNACIONAL \u203a SE\xc7\xc3O I \u203a DISPOSI\xc7\xd5ES GERAIS",o:"LIVRO II \u203a DA FUN\xc7\xc3O JURISDICIONAL \u203a T\xcdTULO II \u203a DOS LIMITES DA JURISDI\xc7\xc3O NACIONAL",l:"N\xe3o encontrei videoaula deste tema agora. Confira a conex\xe3o e toque em tentar de novo.",j:"Os termos que aparecem no artigo ou s\xe3o necess\xe1rios para entender a frase dele sem trocar o sentido.",r:"You cannot add items while items are being added from addStream",B:"mapas/personagem-codigo-penal-art1-legalidade.jpg",f:"mapas/personagem-codigo-penal-art2-tempo.jpg"}
var x=(function rtii(){var w=A.K
return{T:w("zO"),fg:w("oh<C>"),jS:w("oh<o>"),gS:w("jI"),b6:w("tV"),M:w("a2<c,Q>"),l:w("a2<c,c>"),b:w("c5<c>"),bE:w("Ae"),in:w("kM"),mj:w("a9<bK>"),gE:w("a9<k1>"),g6:w("a9<C>"),g7:w("a9<@>"),c4:w("a9<pu?>"),hh:w("a9<k1?>"),p8:w("a9<~>"),g4:w("dy<o,F>"),mv:w("dy<o,L<bc>>"),dm:w("kg"),B:w("pu"),V:w("q<bw>"),W:w("q<F>"),mo:w("q<kL>"),lu:w("q<iH>"),I:w("q<j0>"),lE:w("q<a9<L<mJ>>>"),en:w("q<a9<@>>"),hV:w("q<hs>"),fR:w("q<iL<a7<Y>>>"),gA:w("q<I9>"),Z:w("q<kg>"),k:w("q<fT>"),E:w("q<L<c>>"),mN:w("q<L<c?>>"),nD:w("q<aV<fN,o>>"),J:w("q<V<c,Q>>"),c:w("q<V<c,@>>"),n:w("q<bc>"),oG:w("q<ayN>"),A:w("q<Po>"),eV:w("q<ar>"),v:w("q<fj>"),nS:w("q<azy>"),jz:w("q<aa7>"),hs:w("q<y2>"),G:w("q<fN>"),bG:w("q<XY>"),nN:w("q<E1>"),jf:w("q<qN>"),d:w("q<j3>"),U:w("q<hv>"),jn:w("q<+direction,length(lF,o)>"),ka:w("q<+numero,texto(c,c)>"),oP:w("q<+texto,titulo(c,c)>"),gC:w("q<+fim,inicio(U,U)>"),if:w("q<+itens,nota,titulo(L<c>,c,c)>"),jm:w("q<+page,rect,scale(fN,ae,U)>"),o3:w("q<+dir,end,start(lF,o,o)>"),m0:w("q<+index,pageNumber,text(a_f,o,C2<k1>)>"),db:w("q<+fim,inicio,palavra(o,o,c)>"),bR:w("q<+nivel,pagina,titulo(o,o,c)>"),aF:w("q<+fim,inicio,linha,trecho(o,o,o,c)>"),oR:w("q<ae>"),fh:w("q<ao>"),s:w("q<c>"),cI:w("q<k3>"),mH:w("q<bm>"),dg:w("q<t>"),lg:w("q<FH>"),R:w("q<mJ>"),p:w("q<m>"),u:w("q<U>"),t:w("q<o>"),dM:w("q<Q?>"),mf:w("q<c?>"),f7:w("q<~()>"),i5:w("q<~(Hr,ae,fN)>"),bp:w("aQ"),eM:w("qC<fN,o>"),fO:w("qC<k1,L<+bounds,direction,text(j3,lF,c)>>"),at:w("c8<WT>"),C:w("c8<a7<Y>>"),oJ:w("L<bc>"),fA:w("L<y2>"),kV:w("L<E1>"),L:w("L<mJ>"),j:w("L<@>"),f4:w("L<o>"),ik:w("an"),bF:w("aV<fN,o>"),gc:w("aV<c,c>"),p4:w("aV<o,fN>"),ea:w("V<c,@>"),f:w("V<@,@>"),Y:w("V<Q?,@>"),gQ:w("aa<c,c>"),aD:w("mB"),md:w("cX"),w:w("d7"),P:w("bK"),K:w("Q"),ay:w("uw"),x:w("rW"),bU:w("y1"),gk:w("wb"),cl:w("aa7"),eZ:w("y2"),jy:w("fN"),g0:w("dR9"),ni:w("y3"),a:w("k1"),mq:w("qN"),pc:w("pD"),jP:w("j3"),kz:w("esP"),hm:w("nf"),ec:w("B9"),mI:w("uz"),kg:w("+(V<Q?,@>,aQ?)"),lf:w("+priority,token(aaa,E1)"),jM:w("+autoDetect,links,page(C,L<e2n>,fN)"),mW:w("ae"),F:w("qV"),r:w("av"),pe:w("abC"),ip:w("Q5"),gi:w("cj<c>"),p6:w("acT<cX>"),N:w("c"),cF:w("iR<mB>"),hU:w("adJ"),e:w("aZ<v>"),_:w("aZ<U>"),ev:w("ia"),b4:w("lM<qN>"),hO:w("ae1<j3>"),O:w("z<c>"),hy:w("z<a_n>"),eu:w("f5<C>"),eg:w("mJ"),bm:w("R<L<c>>"),ad:w("R<bc>"),iE:w("R<Po>"),kq:w("R<+texto,titulo(c,c)>"),m1:w("R<+itens,nota,titulo(L<c>,c,c)>"),nn:w("R<c>"),ci:w("R<mJ>"),fT:w("R<o>"),l9:w("m"),jV:w("bC<C>"),jk:w("bC<@>"),ck:w("bC<fN?>"),h:w("bC<~>"),gX:w("agA<aQ>"),g5:w("aT<C>"),j_:w("aT<@>"),oj:w("aT<fN?>"),aq:w("aT<c?>"),D:w("aT<~>"),ll:w("e6F"),jp:w("wK<pD>"),fL:w("SV"),dd:w("rf<uw>"),n5:w("rf<U>"),m:w("q5"),cu:w("LO"),m8:w("ezL"),oh:w("LP"),gd:w("aOf"),eb:w("akB"),q:w("ff"),fv:w("a2d"),be:w("ja<aac>"),kK:w("ja<+bounds,direction,text(j3,lF,c)>"),mr:w("ja<ezL>"),gT:w("o9<k1>"),hR:w("bR<F?>"),y:w("C"),i:w("U"),z:w("@"),S:w("o"),go:w("xm?"),o:w("HF?"),cw:w("pu?"),iq:w("L<kg>?"),g:w("L<@>?"),X:w("Q?"),ld:w("IV?"),ds:w("Pr?"),jK:w("fN?"),cq:w("Ps?"),Q:w("k1?"),gx:w("av?"),ju:w("Q5?"),jv:w("c?"),l6:w("C2<rW>?"),eG:w("LO?"),fU:w("C?"),H:w("~"),cj:w("~()"),ez:w("~(wb)")}})();(function constants(){var w=a.makeConstList
C.aAq=new B.arr(0,"salvar")
C.Vl=new B.arr(1,"remover")
C.aB5=new A.fo(0.07,A.K("fo<U>"))
C.ctJ=w([],x.A)
C.lT=new B.zO("",C.ctJ,"")
C.aGu=new A.aB(A6.w0,D.aA,A6.w0,D.aA)
C.aHw=new A.ay(0,1/0,0,220)
C.aHA=new A.ay(0,1/0,200,1/0)
C.aHB=new A.ay(36,1/0,29,1/0)
C.aHK=new A.ay(19,1/0,19,1/0)
C.aIf=new A.u(D.y,null,null,Bi.tw,null,null,D.k)
C.JZ=new A.as(D.L,1,D.D,-1)
C.aHf=new A.br(C.JZ,D.A,C.JZ,D.A)
C.aJ3=new A.u(D.L,null,C.aHf,null,null,null,D.k)
C.aH8=new A.br(C.JZ,D.A,D.A,D.A)
C.aJy=new A.u(D.L,null,C.aH8,null,null,null,D.k)
C.aJJ=new A.u(D.qg,null,null,null,null,null,D.k)
C.aX3=new A.F(1,0.058823529411764705,0.058823529411764705,0.07450980392156863,D.p)
C.Ww=new A.u(C.aX3,null,null,D.jC,null,null,D.k)
C.aK0=new A.u(A_.oH,null,null,null,null,null,D.k)
C.aKd=new A.u(D.y,null,Cd.W1,null,null,null,D.k)
C.dbf=new A.v(2,2)
C.tD=new A.bw(2,D.ap,D.cK,C.dbf,4)
C.aLP=new A.rQ(A.eOH(),A.K("rQ<o>"))
C.aMS=new B.azC()
C.BA=new B.aaf()
C.aMT=new B.azH()
C.BB=new B.B3()
C.aMU=new B.azI()
C.aNm=new B.aea()
C.a37=new A.a4(A4.md,54,D.a5,null,null,null)
C.Xp=new A.cU(D.w,null,null,C.a37,null)
C.bxQ=new B.a8b("volume",32,D.f,null)
C.aQq=new A.cU(D.w,null,null,C.bxQ,null)
C.aS7=new A.F(0.8,0.06666666666666667,0.06666666666666667,0.0784313725490196,D.p)
C.aSl=new A.F(1,0.8313725490196079,0.6862745098039216,0.21568627450980393,D.p)
C.aUc=new A.F(0.4,1,0.7568627450980392,0.027450980392156862,D.p)
C.YC=new A.F(1,0.22745098039215686,0.1803921568627451,0.0196078431372549,D.p)
C.aVK=new A.F(1,0.1607843137254902,0.1450980392156863,0.1411764705882353,D.p)
C.aW8=new A.F(1,0.10588235294117647,0.10588235294117647,0.12549019607843137,D.p)
C.Cr=new A.F(1,0.8431372549019608,0.8627450980392157,0.9019607843137255,D.p)
C.Lw=new A.F(0.30196078431372547,0.9921568627450981,0.9019607843137255,0.5411764705882353,D.p)
C.aXu=new A.fX(D.ot,!0,null,null)
C.Of=new A.ag(62374,"MaterialIcons",!1)
C.bwq=new A.a4(C.Of,44,D.lc,null,null,null)
C.aPq=new A.cU(D.w,null,null,C.bwq,null)
C.aXC=new A.fX(A_.oH,!0,C.aPq,null)
C.brt=new A.a4(A4.md,44,D.a5,null,null,null)
C.eiT=new A.E("Imagem ainda n\xe3o gerada para este artigo.",null,AD.TT,D.I,null,null,null,null,null,null,null)
C.cAn=w([C.brt,D.X,C.eiT],x.p)
C.aXU=new A.ea(D.B,D.d,D.F,D.j,null,D.i,null,0,C.cAn,null)
C.Zv=new A.VG(2,"active")
C.b1H=new A.b3(19e5)
C.b2L=new A.O(0,42,0,42)
C.b2M=new A.O(0,4,0,36)
C.b2Z=new A.O(10,10,10,6)
C.b38=new A.O(12,10,14,10)
C.b3f=new A.O(12,6,4,6)
C.b3g=new A.O(12,7,8,7)
C.b3z=new A.O(14,9,16,9)
C.b3H=new A.O(16,10,16,12)
C.b3R=new A.O(16,12,16,36)
C.b42=new A.O(16,16,16,20)
C.b4b=new A.O(16,24,16,28)
C.a_Z=new A.O(16,4,16,36)
C.b4q=new A.O(16,8,16,110)
C.b4u=new A.O(16,8,8,8)
C.b4v=new A.O(16,9,16,9)
C.b4z=new A.O(18,13,18,16)
C.b4B=new A.O(18,14,18,14)
C.MD=new A.O(18,20,18,20)
C.b4Y=new A.O(20,14,20,14)
C.b4Z=new A.O(20,14,20,22)
C.b51=new A.O(20,16,10,8)
C.b5h=new A.O(20,8,16,12)
C.b5X=new A.O(32,0,0,0)
C.b61=new A.O(46,20,18,24)
C.b6k=new A.O(8,2,8,4)
C.a0C=new A.O(8,8,16,4)
C.MV=new A.O(9,5,9,5)
C.b6t=new A.O(1/0,1/0,1/0,1/0)
C.wB=new A.t(!0,D.bP,null,null,null,null,12,D.Y,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ekn=new A.E("IDEIA CENTRAL",null,C.wB,null,null,null,null,null,null,null,null)
C.b7_=new A.aO(1,D.P,C.ekn,null)
C.avE=new A.t(!0,A5.cT,null,null,null,null,11,D.Y,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e8w=new A.E("ANOTA\xc7\xd5ES",null,C.avE,null,null,null,null,null,null,null,null)
C.b79=new A.aO(8,D.P,C.e8w,null)
C.enF=new A.E("Anota\xe7\xe3o do grifo",null,Ab.wx,null,null,null,null,null,null,null,null)
C.aTn=new A.F(1,0.7215686274509804,0.7215686274509804,0.7529411764705882,D.p)
C.dVf=new A.t(!0,C.aTn,null,null,null,null,12.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.efV=new A.E("Salva junto do trecho, na sua conta.",null,C.dVf,null,null,null,null,null,null,null,null)
C.chZ=w([C.enF,C.efV],x.p)
C.aYl=new A.ea(D.B,D.d,D.e,D.n,null,D.i,null,0,C.chZ,null)
C.b7j=new A.aO(1,D.P,C.aYl,null)
C.e05=new A.t(!0,D.bs,null,null,null,null,13,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.egs=new A.E("Grifo pronto",null,C.e05,null,null,null,null,null,null,null,null)
C.b7O=new A.aO(1,D.P,C.egs,null)
C.e_D=new A.t(!0,C.Cr,null,null,null,null,12.5,D.q,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ene=new A.E("Cena ilustrativa do artigo",null,C.e_D,null,null,null,null,null,null,null,null)
C.b8t=new A.aO(1,D.P,C.ene,null)
C.ee1=new A.E("PEGADINHAS DO ARTIGO",null,C.wB,null,null,null,null,null,null,null,null)
C.b8x=new A.aO(1,D.P,C.ee1,null)
C.bmM=new A.ag(58041,"MaterialIcons",!1)
C.a1K=new A.ag(58128,"MaterialIcons",!1)
C.bng=new A.ag(58887,"MaterialIcons",!1)
C.a2a=new A.ag(61378,"MaterialIcons",!1)
C.bnN=new A.ag(61487,"MaterialIcons",!1)
C.bnQ=new A.ag(61572,"MaterialIcons",!0)
C.bo0=new A.ag(61713,"MaterialIcons",!1)
C.bob=new A.ag(61877,"MaterialIcons",!1)
C.a2m=new A.ag(62080,"MaterialIcons",!1)
C.bou=new A.ag(62163,"MaterialIcons",!1)
C.a2s=new A.ag(62472,"MaterialIcons",!1)
C.boO=new A.ag(62600,"MaterialIcons",!1)
C.Em=new A.ag(984862,"MaterialIcons",!1)
C.bpp=new A.a4(Cq.NW,20,D.f,null,null,null)
C.bpw=new A.a4(D.dw,21,D.bP,null,null,null)
C.bpC=new A.a4(Br.lo,null,null,null,null,null)
C.bmP=new A.ag(58060,"MaterialIcons",!1)
C.bpM=new A.a4(C.bmP,null,null,null,null,null)
C.bq4=new A.a4(D.ky,20,D.bP,null,null,null)
C.bqe=new A.a4(Aq.v_,56,D.o,null,null,null)
C.bnq=new A.ag(61153,"MaterialIcons",!1)
C.bql=new A.a4(C.bnq,null,null,null,null,null)
C.br0=new A.a4(D.lp,46,D.bP,null,null,null)
C.br6=new A.a4(AK.p1,null,A8.BY,null,null,null)
C.bo1=new A.ag(61737,"MaterialIcons",!0)
C.br8=new A.a4(C.bo1,null,null,null,null,null)
C.bre=new A.a4(C.Em,23,D.bP,null,null,null)
C.a30=new A.a4(D.cN,26,null,null,null,null)
C.boV=new A.ag(62686,"MaterialIcons",!1)
C.a39=new A.a4(C.boV,null,null,null,null,null)
C.bsg=new A.a4(D.qV,20,D.bP,null,null,null)
C.bsY=new A.a4(At.dq,20,A8.BY,null,null,null)
C.bsZ=new A.a4(Bb.qW,22,D.f,null,null,null)
C.btx=new A.a4(D.ch,44,D.a5,null,null,null)
C.btQ=new A.a4(D.cX,20,D.bP,null,null,null)
C.btZ=new A.a4(C.a1K,20,D.bs,null,null,null)
C.bua=new A.a4(D.dO,34,D.f,null,null,null)
C.boU=new A.ag(62684,"MaterialIcons",!1)
C.a3v=new A.a4(C.boU,null,null,null,null,null)
C.a3x=new A.a4(D.uN,null,null,null,null,null)
C.bv7=new A.a4(BL.nr,20,D.f,null,null,null)
C.bvs=new A.a4(At.dq,18,A8.BY,null,null,null)
C.bvF=new A.a4(C4.Od,null,null,null,null,null)
C.bvG=new A.a4(D.a2u,null,null,null,null,null)
C.bvL=new A.a4(D.bY,15,D.c5,null,null,null)
C.bwk=new A.a4(A4.md,17,D.c5,null,null,null)
C.bws=new A.a4(AZ.yE,52,D.o,null,null,null)
C.bmO=new A.ag(58059,"MaterialIcons",!1)
C.bwY=new A.a4(C.bmO,null,null,null,null,null)
C.a3P=new A.a4(BZ.jN,null,D.dL,null,null,null)
C.bxg=new A.a4(AK.p1,null,L.cp,null,null,null)
C.byg=new B.OF(1,"A lei precisa existir antes da conduta",null,null,null,null)
C.byh=new B.OF(7,"Crime fora do Brasil, lei brasileira alcan\xe7ando",null,null,null,null)
C.ar=new B.ax6(0,"essencial")
C.bD=new B.ax6(1,"alta")
C.byy=new A.fM(null,null,null,null,null,null,null,null,null,null,null,"Buscar neste artigo",null,D.cd,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,D.m6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,D.lS,!0,null,null,null,null,null)
C.byN=new A.fM(null,null,null,null,null,null,null,null,null,null,null,"Escreva sua anota\xe7\xe3o sobre este artigo...",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
C.byY=new A.fM(null,null,null,null,null,null,null,null,null,null,null,"Buscar no livro",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,D.kC,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,Ba.vM,!0,null,null,null,null,null)
C.c32=w([D.tV,G.l9],x.W)
C.bY5=new A.aY(D.aO,D.b2,D.Q,C.c32,null,null)
C.aU6=new A.F(1,0.7019607843137254,0.058823529411764705,0.19215686274509805,D.p)
C.cif=w([D.lZ,D.o,C.aU6],x.W)
C.bYy=new A.aY(D.aO,D.b2,D.Q,C.cif,null,null)
C.bZI=new A.OT(D.q6,A.K("OT<@>"))
C.ck9=w(["Janeiro: a pessoa vende o produto X, ainda sem lei definindo isso como crime.","Fevereiro: a lei nova \xe9 publicada e entra em vigor, definindo a conduta como crime, com pena prevista.","Depois: tentam punir o fato de janeiro, mas n\xe3o pode, porque a lei de fevereiro n\xe3o \xe9 anterior ao fato."],x.s)
C.boJ=new A.ag(62532,"MaterialIcons",!1)
C.dsY=new B.hv("Linha do tempo","Janeiro, fevereiro e depois","A data do fato decide qual lei pode alcan\xe7ar a conduta.",C.ck9,C.boJ,D.t,null,D.t)
C.bnM=new A.ag(61485,"MaterialIcons",!1)
C.dsX=new B.hv("Fato em janeiro","N\xe3o pode ser punido pela lei de fevereiro","Quando a pessoa agiu, ainda n\xe3o havia lei anterior definindo a conduta como crime.",D.t,C.bnM,D.t,null,D.t)
C.dt1=new B.hv("Fato depois da lei","A\xed sim pode responder","Se a pessoa pratica a conduta depois que a lei j\xe1 est\xe1 vigente, pode responder pelo crime e pela pena previstos nela.",D.t,Ck.E6,D.t,null,D.t)
C.dt4=new B.hv("Pena que aumenta depois","E se s\xf3 a pena aumentar depois?","A pena maior nova n\xe3o alcan\xe7a o fato antigo para prejudicar a pessoa. Vale a previs\xe3o que j\xe1 existia quando a conduta foi praticada, salvo lei posterior mais favor\xe1vel, na regra do art. 2\xba.",D.t,N.Oi,D.t,null,D.t)
C.bZU=w([C.dsY,C.dsX,C.dt1,C.dt4],x.U)
C.c_s=w([1],x.u)
C.flZ=new B.lp("Caput","Ficam sujeitos \xe0 lei brasileira, embora cometidos no estrangeiro:","Crime cometido fora do Brasil ainda pode ser punido pela lei brasileira.","\xc9 a ideia central: o lugar \xe9 fora, mas a lei que alcan\xe7a pode ser a daqui.","O caput abre a porta da extraterritorialidade. Ele n\xe3o lista crime nenhum: s\xf3 avisa que os casos seguintes, mesmo praticados no estrangeiro, ficam sujeitos \xe0 lei brasileira. Quem entra nessa porta \xe9 definido pelos incisos I e II e pelo par\xe1grafo 3\xba.","Caput \xe9 a regra geral, os incisos dizem quais crimes entram.","Fun\xe7\xe3o: anunciar a exce\xe7\xe3o \xe0 territorialidade. Sem os incisos, o caput sozinho n\xe3o alcan\xe7a crime nenhum.")
C.flW=new B.lp("Inciso I","I - os crimes:","Estes crimes l\xe1 fora respondem aqui de forma direta, sem condi\xe7\xe3o.","\xc9 o grupo forte do artigo: a lei brasileira alcan\xe7a e pronto.","O inciso I re\xfane os crimes que atingem o Brasil de forma mais grave. Para eles n\xe3o se pedem as cinco condi\xe7\xf5es do par\xe1grafo 2\xba, e o par\xe1grafo 1\xba ainda manda punir mesmo que a pessoa j\xe1 tenha sido absolvida ou condenada no estrangeiro.","Inciso I \xe9 direto, sem lista de condi\xe7\xf5es.","Fun\xe7\xe3o: separar o grupo incondicionado. As al\xedneas a a d dizem quais s\xe3o esses crimes.")
C.flO=new B.lp("Inciso I, Al\xednea a","a) contra a vida ou a liberdade do Presidente da Rep\xfablica;","Atentar contra o Presidente l\xe1 fora \xe9 responder pela lei brasileira.","Vale para a vida e para a liberdade do Presidente, onde quer que o fato aconte\xe7a.","A prote\xe7\xe3o \xe9 \xe0 pessoa do Presidente da Rep\xfablica, contra crime contra a vida ou contra a liberdade. Como est\xe1 no inciso I, n\xe3o depende de condi\xe7\xe3o nenhuma e vale mesmo com absolvi\xe7\xe3o ou condena\xe7\xe3o no estrangeiro, pelo par\xe1grafo 1\xba.","Presidente atingido l\xe1 fora, lei brasileira direta.","Quem entra: quem pratica crime contra a vida ou a liberdade do Presidente. Efeito: puni\xe7\xe3o pela lei brasileira sem condi\xe7\xf5es.")
C.flN=new B.lp("Inciso I, Al\xednea b","b) contra o patrim\xf4nio ou a f\xe9 p\xfablica da Uni\xe3o, do Distrito Federal, de Estado, de Territ\xf3rio, de Munic\xedpio, de empresa p\xfablica, sociedade de economia mista, autarquia ou funda\xe7\xe3o institu\xedda pelo Poder P\xfablico;","Mexeu com o dinheiro ou a f\xe9 p\xfablica do Poder P\xfablico l\xe1 fora, responde aqui.","Uni\xe3o, Estados, Munic\xedpios e as entidades p\xfablicas entram nessa prote\xe7\xe3o.","A al\xednea protege o patrim\xf4nio e a f\xe9 p\xfablica de todos os entes e entidades do Poder P\xfablico listados. Crime praticado no estrangeiro contra esse patrim\xf4nio ou essa f\xe9 p\xfablica fica sujeito \xe0 lei brasileira de forma direta, sem as condi\xe7\xf5es do par\xe1grafo 2\xba.","Patrim\xf4nio e f\xe9 p\xfablica protegidos em qualquer pa\xeds.","Quem entra: quem atinge patrim\xf4nio ou f\xe9 p\xfablica dos entes listados. Efeito: alcance direto da lei brasileira.")
C.flX=new B.lp("Inciso I, Al\xednea c","c) contra a administra\xe7\xe3o p\xfablica, por quem est\xe1 a seu servi\xe7o;","Quem serve \xe0 administra\xe7\xe3o e delinque contra ela l\xe1 fora responde aqui.","O detalhe \xe9 o autor: precisa estar a servi\xe7o da administra\xe7\xe3o p\xfablica.","N\xe3o \xe9 qualquer crime contra a administra\xe7\xe3o p\xfablica no estrangeiro: a al\xednea exige que o autor esteja a servi\xe7o dela. Cumprido isso, o alcance \xe9 direto, como todo o inciso I.","Servidor a servi\xe7o da administra\xe7\xe3o, crime l\xe1 fora, lei daqui.","Quem entra: a pessoa a servi\xe7o da administra\xe7\xe3o p\xfablica. Sem esse v\xednculo, a al\xednea n\xe3o se aplica.")
C.flV=new B.lp("Inciso I, Al\xednea d","d) de genoc\xeddio, quando o agente for brasileiro ou domiciliado no Brasil;","Genoc\xeddio por brasileiro ou domiciliado no Brasil responde pela lei brasileira.","O v\xednculo que importa aqui \xe9 o do agente com o Brasil.","O genoc\xeddio entra no grupo direto quando o agente \xe9 brasileiro ou domiciliado no Brasil, mesmo com o fato praticado no estrangeiro. N\xe3o se pedem as condi\xe7\xf5es do par\xe1grafo 2\xba.","Genoc\xeddio com agente ligado ao Brasil, alcance direto.","Quem entra: brasileiro ou domiciliado no Brasil que pratica genoc\xeddio. Efeito: lei brasileira sem condi\xe7\xf5es.")
C.fm4=new B.lp("Inciso II","II - os crimes:","Estes crimes l\xe1 fora s\xf3 respondem aqui se as condi\xe7\xf5es se juntarem.","\xc9 o grupo condicionado: a porta existe, mas tem fechadura.","O inciso II tamb\xe9m alcan\xe7a crime praticado no estrangeiro, mas a aplica\xe7\xe3o da lei brasileira depende das cinco condi\xe7\xf5es cumulativas do par\xe1grafo 2\xba. Faltando uma, a lei brasileira n\xe3o se aplica por este caminho.","Inciso II s\xf3 com as cinco condi\xe7\xf5es do par\xe1grafo 2\xba.","Fun\xe7\xe3o: separar o grupo condicionado. As al\xedneas a a c dizem quais crimes, o par\xe1grafo 2\xba diz quando.")
C.flT=new B.lp("Inciso II, Al\xednea a","a) que, por tratado ou conven\xe7\xe3o, o Brasil se obrigou a reprimir;","Crime que o Brasil prometeu reprimir por tratado pode responder aqui.","A promessa internacional abre a porta, as condi\xe7\xf5es decidem.","Se um tratado ou conven\xe7\xe3o obriga o Brasil a reprimir aquele crime, ele entra no inciso II. Mas continua sendo grupo condicionado: a lei brasileira s\xf3 se aplica com as cinco condi\xe7\xf5es do par\xe1grafo 2\xba.","Tratado obriga a reprimir, condi\xe7\xf5es do par\xe1grafo 2\xba decidem.","Quem entra: crime coberto por tratado ou conven\xe7\xe3o assumido pelo Brasil. Efeito: alcance condicionado.")
C.fm_=new B.lp("Inciso II, Al\xednea b","b) praticados por brasileiro;","Brasileiro que delinque l\xe1 fora pode responder aqui, com condi\xe7\xf5es.","Ser brasileiro abre a porta, mas n\xe3o dispensa as cinco condi\xe7\xf5es.","O crime praticado por brasileiro no estrangeiro entra no inciso II. Para a lei brasileira se aplicar, ainda precisam se juntar as condi\xe7\xf5es do par\xe1grafo 2\xba, como entrar no Brasil e o fato ser pun\xedvel tamb\xe9m l\xe1 fora.","Autor brasileiro, alcance condicionado ao par\xe1grafo 2\xba.","Quem entra: brasileiro que pratica crime no estrangeiro. Efeito: s\xf3 responde aqui com as cinco condi\xe7\xf5es.")
C.fm3=new B.lp("Inciso II, Al\xednea c","c) praticados em aeronaves ou embarca\xe7\xf5es brasileiras, mercantes ou de propriedade privada, quando em territ\xf3rio estrangeiro e a\xed n\xe3o sejam julgados.","Crime em avi\xe3o ou navio brasileiro l\xe1 fora, sem julgamento l\xe1, pode vir para c\xe1.","Vale para aeronave e embarca\xe7\xe3o mercante ou privada, em territ\xf3rio estrangeiro.","A al\xednea cobre crime praticado em aeronave ou embarca\xe7\xe3o brasileira mercante ou de propriedade privada, quando estiver em territ\xf3rio estrangeiro e l\xe1 n\xe3o for julgado. Mesmo assim, \xe9 inciso II: valem as condi\xe7\xf5es do par\xe1grafo 2\xba.","Aeronave ou embarca\xe7\xe3o brasileira sem julgamento l\xe1, com condi\xe7\xf5es.","Quem entra: crime a bordo, em territ\xf3rio estrangeiro e sem julgamento l\xe1. Se j\xe1 houve julgamento l\xe1, a al\xednea n\xe3o abre.")
C.fm2=new B.lp("Par\xe1grafo 1\xba","\xa7 1\xba Nos casos do inciso I, o agente \xe9 punido segundo a lei brasileira, ainda que absolvido ou condenado no estrangeiro.","No inciso I, nem absolvi\xe7\xe3o l\xe1 fora impede a puni\xe7\xe3o aqui.","Condenado l\xe1 tamb\xe9m n\xe3o impede: a lei brasileira pune de qualquer forma.","O par\xe1grafo 1\xba d\xe1 for\xe7a total ao inciso I. Mesmo que o agente j\xe1 tenha sido absolvido ou condenado no estrangeiro pelo mesmo fato, ele \xe9 punido segundo a lei brasileira. \xc9 o contr\xe1rio do inciso II, onde a absolvi\xe7\xe3o l\xe1 fora bloqueia.","Inciso I pune mesmo com absolvi\xe7\xe3o ou condena\xe7\xe3o l\xe1 fora.","Fun\xe7\xe3o: refor\xe7ar o inciso I e afastar o efeito do julgamento estrangeiro nesses casos.")
C.flU=new B.lp("Par\xe1grafo 2\xba","\xa7 2\xba Nos casos do inciso II, a aplica\xe7\xe3o da lei brasileira depende do concurso das seguintes condi\xe7\xf5es:","No inciso II, a lei brasileira s\xf3 entra com todas as condi\xe7\xf5es juntas.","S\xe3o cinco condi\xe7\xf5es cumulativas: faltou uma, n\xe3o se aplica.","O par\xe1grafo 2\xba \xe9 a fechadura do inciso II. As al\xedneas a a e listam cinco condi\xe7\xf5es que precisam concorrer ao mesmo tempo. \xc9 aqui que a maioria dos casos do inciso II trava.","Par\xe1grafo 2\xba: cinco condi\xe7\xf5es juntas ou nada.","Fun\xe7\xe3o: condicionar o inciso II. Cada al\xednea \xe9 uma condi\xe7\xe3o, todas obrigat\xf3rias.")
C.flS=new B.lp("Par\xe1grafo 2\xba, Al\xednea a","a) entrar o agente no territ\xf3rio nacional;","Primeira condi\xe7\xe3o: a pessoa precisa entrar no Brasil.","Sem entrar no territ\xf3rio nacional, a lei brasileira n\xe3o se aplica pelo inciso II.","A entrada do agente no territ\xf3rio nacional \xe9 a condi\xe7\xe3o de abertura do par\xe1grafo 2\xba. Enquanto ele estiver fora, o inciso II n\xe3o produz efeito por este caminho.","Condi\xe7\xe3o 1: entrar no Brasil.","O que pede: presen\xe7a do agente no territ\xf3rio nacional. Sem isso, as outras condi\xe7\xf5es nem s\xe3o examinadas.")
C.flY=new B.lp("Par\xe1grafo 2\xba, Al\xednea b","b) ser o fato pun\xedvel tamb\xe9m no pa\xeds em que foi praticado;","Segunda condi\xe7\xe3o: o fato tamb\xe9m precisa ser crime l\xe1 fora.","Se no pa\xeds do fato aquilo \xe9 permitido, a lei brasileira n\xe3o alcan\xe7a pelo inciso II.","\xc9 a dupla punibilidade: o fato precisa ser pun\xedvel no Brasil e tamb\xe9m no pa\xeds onde foi praticado. Faltando a punibilidade l\xe1 fora, a condi\xe7\xe3o falha e o inciso II n\xe3o se aplica.","Condi\xe7\xe3o 2: pun\xedvel aqui e l\xe1 fora.","O que pede: crime nos dois pa\xedses. Efeito de faltar: fecha a porta do inciso II.")
C.flQ=new B.lp("Par\xe1grafo 2\xba, Al\xednea c","c) estar o crime inclu\xeddo entre aqueles pelos quais a lei brasileira autoriza a extradi\xe7\xe3o;","Terceira condi\xe7\xe3o: precisa ser crime que admite extradi\xe7\xe3o em tese.","Crime pequeno, que n\xe3o autoriza extradi\xe7\xe3o, fica fora do inciso II.","O crime precisa estar entre aqueles pelos quais a lei brasileira autoriza a extradi\xe7\xe3o. \xc9 um filtro de gravidade: fato leve demais n\xe3o justifica alcan\xe7ar o crime praticado no estrangeiro por este caminho.","Condi\xe7\xe3o 3: crime extradit\xe1vel em tese.","O que pede: crime no rol que autoriza extradi\xe7\xe3o. Sem isso, inciso II n\xe3o se aplica.")
C.flP=new B.lp("Par\xe1grafo 2\xba, Al\xednea d","d) n\xe3o ter sido o agente absolvido no estrangeiro ou n\xe3o ter a\xed cumprido a pena;","Quarta condi\xe7\xe3o: nada de absolvi\xe7\xe3o ou pena j\xe1 cumprida l\xe1 fora.","Aqui \xe9 o contr\xe1rio do inciso I: julgamento l\xe1 fora bloqueia.","Se o agente j\xe1 foi absolvido no estrangeiro ou j\xe1 cumpriu a pena l\xe1, a condi\xe7\xe3o falha e a lei brasileira n\xe3o se aplica pelo inciso II. Compare com o par\xe1grafo 1\xba, onde isso n\xe3o impede nada.","Condi\xe7\xe3o 4: sem absolvi\xe7\xe3o nem pena cumprida l\xe1.","O que pede: fato ainda n\xe3o resolvido l\xe1 fora. Absolvido ou pena cumprida fecha a porta.")
C.flM=new B.lp("Par\xe1grafo 2\xba, Al\xednea e","e) n\xe3o ter sido o agente perdoado no estrangeiro ou, por outro motivo, n\xe3o estar extinta a punibilidade, segundo a lei mais favor\xe1vel.","Quinta condi\xe7\xe3o: punibilidade ainda viva, sem perd\xe3o l\xe1 fora.","Perd\xe3o no estrangeiro ou punibilidade extinta encerram o caminho do inciso II.","A \xfaltima condi\xe7\xe3o olha se a punibilidade continua existindo: o agente n\xe3o pode ter sido perdoado no estrangeiro nem estar extinta a punibilidade por outro motivo, segundo a lei mais favor\xe1vel.","Condi\xe7\xe3o 5: punibilidade n\xe3o extinta.","O que pede: punibilidade viva pela lei mais favor\xe1vel. Extinta, o inciso II n\xe3o alcan\xe7a.")
C.fm0=new B.lp("Par\xe1grafo 3\xba","\xa7 3\xba A lei brasileira aplica-se tamb\xe9m ao crime cometido por estrangeiro contra brasileiro fora do Brasil, se, reunidas as condi\xe7\xf5es previstas no par\xe1grafo anterior:","Estrangeiro que atinge brasileiro l\xe1 fora tamb\xe9m pode responder aqui.","Aqui quem liga o caso ao Brasil \xe9 a v\xedtima brasileira.","O par\xe1grafo 3\xba protege a v\xedtima brasileira: crime de estrangeiro contra brasileiro fora do Brasil tamb\xe9m fica sujeito \xe0 lei brasileira, desde que reunidas as condi\xe7\xf5es do par\xe1grafo 2\xba e mais as duas exig\xeancias das al\xedneas a e b.","V\xedtima brasileira l\xe1 fora, com condi\xe7\xf5es e requisi\xe7\xe3o.","Fun\xe7\xe3o: alcan\xe7ar o autor estrangeiro pela v\xedtima brasileira. Sem as condi\xe7\xf5es, n\xe3o se aplica.")
C.flR=new B.lp("Par\xe1grafo 3\xba, Al\xednea a","a) n\xe3o foi pedida ou foi negada a extradi\xe7\xe3o;","Primeira exig\xeancia: extradi\xe7\xe3o n\xe3o pedida ou negada.","Se a extradi\xe7\xe3o foi pedida e concedida, este caminho n\xe3o \xe9 o usado.","Para o par\xe1grafo 3\xba valer, a extradi\xe7\xe3o do estrangeiro n\xe3o pode ter sido pedida, ou, se pedida, precisa ter sido negada. \xc9 o que justifica julgar aqui em vez de trazer a pessoa para c\xe1 por extradi\xe7\xe3o.","Exig\xeancia 1: extradi\xe7\xe3o n\xe3o pedida ou negada.","O que pede: caminho da extradi\xe7\xe3o fechado ou nem tentado. Sem isso, par\xe1grafo 3\xba n\xe3o abre.")
C.fm1=new B.lp("Par\xe1grafo 3\xba, Al\xednea b","b) houve requisi\xe7\xe3o do Ministro da Justi\xe7a.","Segunda exig\xeancia: o Ministro da Justi\xe7a precisa requisitar.","Sem a requisi\xe7\xe3o, o par\xe1grafo 3\xba n\xe3o se aplica, mesmo com v\xedtima brasileira.","A requisi\xe7\xe3o do Ministro da Justi\xe7a \xe9 a chave final do par\xe1grafo 3\xba. Somada \xe0s condi\xe7\xf5es do par\xe1grafo 2\xba e \xe0 extradi\xe7\xe3o n\xe3o pedida ou negada, ela autoriza aplicar a lei brasileira ao estrangeiro que atingiu brasileiro fora do Brasil.","Exig\xeancia 2: requisi\xe7\xe3o do Ministro da Justi\xe7a.","O que pede: ato do Ministro da Justi\xe7a. \xc9 condi\xe7\xe3o obrigat\xf3ria, n\xe3o detalhe.")
C.a5u=w([C.flZ,C.flW,C.flO,C.flN,C.flX,C.flV,C.fm4,C.flT,C.fm_,C.fm3,C.fm2,C.flU,C.flS,C.flY,C.flQ,C.flP,C.flM,C.fm0,C.flR,C.fm1],A.K("q<lp>"))
C.bmL=new A.ag(58040,"MaterialIcons",!0)
C.brm=new A.a4(C.bmL,16,null,null,null,null)
C.elB=new A.E("Cap\xedtulos",null,null,null,null,null,null,null,null,null,null)
C.aLF=new Q.oh(0,C.brm,C.elB,x.jS)
C.bub=new A.a4(B8.E7,16,null,null,null,null)
C.e7T=new A.E("Miniaturas",null,null,null,null,null,null,null,null,null,null)
C.aLH=new Q.oh(1,C.bub,C.e7T,x.jS)
C.c42=w([C.aLF,C.aLH],A.K("q<oh<o>>"))
C.aNB=new B.aKk()
C.c5Q=w([C.aNB],A.K("q<mA<@>>"))
C.cPU=w(["N\xe3o h\xe1 crime: resultado proibido sem a base legal exigida.","Sem lei anterior: a lei precisa existir antes do fato.","Que o defina: a lei precisa descrever a conduta como crime."],x.s)
C.dt8=new B.hv("Primeira trava","Sem lei anterior, sem crime","A conduta s\xf3 pode ser tratada como crime se uma lei anterior ao fato j\xe1 a definia como crime. Lei nova n\xe3o volta no tempo para prejudicar.",C.cPU,AM.a24,D.t,null,D.t)
C.cuS=w(["N\xe3o h\xe1 pena: sem base legal pr\xe9via, n\xe3o h\xe1 puni\xe7\xe3o penal.","Sem pr\xe9via comina\xe7\xe3o legal: a pena precisa estar prevista em lei antes do fato."],x.s)
C.dt_=new B.hv("Segunda trava","Sem previs\xe3o anterior, sem pena","N\xe3o basta a conduta ser crime. A pena aplic\xe1vel tamb\xe9m precisa estar prevista em lei antes do fato, com seus limites.",C.cuS,D.c_,D.t,null,D.t)
C.cf3=w(["Quando o fato aconteceu: marque a data da a\xe7\xe3o ou da omiss\xe3o.","A lei j\xe1 definia aquilo como crime: se a defini\xe7\xe3o veio depois, o fato anterior n\xe3o vira crime por essa lei nova.","A pena j\xe1 estava prevista: confira a pena e os limites que existiam na data do fato.","S\xf3 ent\xe3o o juiz aplica: o juiz interpreta e aplica a lei ao caso concreto, sem criar crime nem pena."],x.s)
C.dtb=new B.hv("Como conferir um caso","Data, defini\xe7\xe3o, pena e aplica\xe7\xe3o","A confer\xeancia segue a ordem do tempo, sem pular etapa.",C.cf3,D.kA,D.t,null,D.t)
C.csO=w(["O que precisa existir antes: lei definindo o crime e prevendo a pena.","Antes de qu\xea: antes da a\xe7\xe3o ou da omiss\xe3o da pessoa.","Lei nova mais grave alcan\xe7a fato antigo: n\xe3o, isso violaria a anterioridade do art. 1\xba.","Lei nova mais favor\xe1vel pode alcan\xe7ar: pode, pela regra do art. 2\xba do C\xf3digo Penal."],x.s)
C.dta=new B.hv("Pergunta e resposta","Quem define crime e pena?","A lei. O juiz aplica, n\xe3o cria.",C.csO,D.uO,D.t,null,D.t)
C.bo_=new A.ag(61698,"MaterialIcons",!1)
C.dt3=new B.hv("Lei nova favor\xe1vel","E se a lei nova ajudar a pessoa?","A\xed entra o art. 2\xba do C\xf3digo Penal: lei posterior que descriminaliza a conduta ou favorece a pessoa pode alcan\xe7ar fatos anteriores. O art. 1\xba impede a volta prejudicial, n\xe3o o benef\xedcio legal.",D.t,C.bo_,D.t,null,D.t)
C.dt2=new B.hv("Liga\xe7\xf5es diretas","Constitui\xe7\xe3o e artigos vizinhos","Constitui\xe7\xe3o, art. 5\xba, XXXIX, repete a legalidade penal. C\xf3digo Penal, art. 2\xba, trata da lei posterior favor\xe1vel. O art. 3\xba cuida da lei excepcional ou tempor\xe1ria.",D.t,AN.Ea,D.t,null,D.t)
C.c9J=w([C.dt8,C.dt_,C.dtb,C.dta,C.dt3,C.dt2],x.U)
C.eiP=new A.E("Folhear",null,null,null,null,null,null,null,null,null,null)
C.aLI=new Q.oh(!0,null,C.eiP,x.fg)
C.e8E=new A.E("Rolar",null,null,null,null,null,null,null,null,null,null)
C.aLK=new Q.oh(!1,null,C.e8E,x.fg)
C.cb3=w([C.aLI,C.aLK],A.K("q<oh<C>>"))
C.amK=new B.pC("unknown",0,"unknown")
C.dnZ=new B.pC("xyz",1,"xyz")
C.dnS=new B.pC("fit",2,"fit")
C.dnW=new B.pC("fith",3,"fitH")
C.dnY=new B.pC("fitv",4,"fitV")
C.dnX=new B.pC("fitr",5,"fitR")
C.dnT=new B.pC("fitb",6,"fitB")
C.dnU=new B.pC("fitbh",7,"fitBH")
C.dnV=new B.pC("fitbv",8,"fitBV")
C.ci8=w([C.amK,C.dnZ,C.dnS,C.dnW,C.dnY,C.dnX,C.dnT,C.dnU,C.dnV],A.K("q<pC>"))
C.bnR=new A.ag(61574,"MaterialIcons",!0)
C.dsZ=new B.hv("Cena 1","Brasileiro furta no exterior e volta","Cai no inciso II, al\xednea b. Se o furto tamb\xe9m \xe9 pun\xedvel l\xe1, o crime \xe9 extradit\xe1vel em tese, ele n\xe3o foi absolvido nem cumpriu pena l\xe1 e a punibilidade n\xe3o est\xe1 extinta, a lei brasileira alcan\xe7a o fato.",D.t,C.bnR,D.t,null,D.t)
C.dt9=new B.hv("Cena 2","Atentado contra o Presidente, l\xe1 fora","Cai no inciso I, al\xednea a. A lei brasileira alcan\xe7a direto, e pelo par\xe1grafo 1\xba mesmo que haja absolvi\xe7\xe3o ou condena\xe7\xe3o no estrangeiro.",D.t,D.en,D.t,null,D.t)
C.dt0=new B.hv("Cena 3","Estrangeiro atinge brasileiro, l\xe1 fora","Cai no par\xe1grafo 3\xba. Precisa das condi\xe7\xf5es do par\xe1grafo 2\xba, de a extradi\xe7\xe3o n\xe3o ter sido pedida ou ter sido negada e da requisi\xe7\xe3o do Ministro da Justi\xe7a.",D.t,C.a2m,D.t,null,D.t)
C.dt7=new B.hv("Cena 4","Crime em navio brasileiro privado","Embarca\xe7\xe3o brasileira mercante ou privada, em territ\xf3rio estrangeiro e sem julgamento l\xe1: inciso II, al\xednea c, ainda dependendo das condi\xe7\xf5es do par\xe1grafo 2\xba.",D.t,C.a2a,D.t,null,D.t)
C.bnn=new A.ag(61041,"MaterialIcons",!1)
C.dt6=new B.hv("A pergunta que decide","Localize a cena antes de responder","\xc9 inciso I, inciso II ou par\xe1grafo 3\xba? S\xf3 depois confira se as condi\xe7\xf5es daquele grupo est\xe3o completas.",D.t,C.bnn,D.t,null,D.t)
C.cj6=w([C.dsZ,C.dt9,C.dt0,C.dt7,C.dt6],x.U)
C.aKw=new A.bw(0,D.ap,D.xN,D.h9,32)
C.aah=w([C.aKw],x.V)
C.cpb=w(["Importante","Revisar","Prova","D\xfavida"],x.s)
C.dom=new B.Pt(0,"none")
C.don=new B.Pt(1,"clockwise90")
C.doo=new B.Pt(2,"clockwise180")
C.dop=new B.Pt(3,"clockwise270")
C.cpC=w([C.dom,C.don,C.doo,C.dop],A.K("q<Pt>"))
C.cqN=w(["cpc","cp"],x.s)
C.abW=w([],x.gA)
C.lx=w([],x.Z)
C.FD=w([],x.n)
C.PQ=w([],x.oG)
C.cue=w([],x.G)
C.ac5=w([],x.d)
C.ctS=w([],x.dg)
C.pj=w([],x.R)
C.PZ=w([],A.K("q<C>"))
C.ctR=w([],x.gC)
C.ac4=w([],x.bR)
C.ctT=w([],x.aF)
C.cuO=w(["codigo-penal","cp"],x.s)
C.cxt=w(["high","medium","default"],x.s)
C.do1=new B.nV(0,0,"ansi")
C.doa=new B.nV(1,1,"default_")
C.doe=new B.nV(2,2,"symbol")
C.do2=new B.nV(128,3,"shiftJis")
C.do3=new B.nV(129,4,"hangul")
C.do4=new B.nV(134,5,"gb2312")
C.do5=new B.nV(136,6,"chineseBig5")
C.do6=new B.nV(161,7,"greek")
C.do7=new B.nV(163,8,"vietnamese")
C.do8=new B.nV(177,9,"hebrew")
C.do9=new B.nV(178,10,"arabic")
C.dob=new B.nV(204,11,"cyrillic")
C.doc=new B.nV(222,12,"thai")
C.dod=new B.nV(238,13,"easternEuropean")
C.cxB=w([C.do1,C.doa,C.doe,C.do2,C.do3,C.do4,C.do5,C.do6,C.do7,C.do8,C.do9,C.dob,C.doc,C.dod],A.K("q<nV>"))
C.cDm=w(["cp","codigo-penal"],x.s)
C.dr_=new B.B6("Art. 1","Anterioridade da lei","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-1.mp3","Pode haver crime sem lei anterior?","Nao. Crime e pena exigem lei anterior.")
C.dqY=new B.B6("Art. 4","Tempo do crime","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-4.mp3","Qual momento conta como tempo do crime?","O momento da acao ou da omissao.")
C.dqW=new B.B6("Art. 5","Territorialidade","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-5.mp3","Qual lei vale para crime no Brasil?","A lei brasileira, respeitados tratados internacionais.")
C.dqV=new B.B6("Art. 6","Lugar do crime","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-6.mp3","Onde o crime e considerado praticado?","Onde ocorreu a acao ou omissao e onde se produziu o resultado.")
C.dqZ=new B.B6("Art. 14","Crime consumado e tentado","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-14.mp3","Quando o crime e tentado?","Quando a execucao comeca e nao se consuma por circunstancias alheias a vontade do agente.")
C.dqX=new B.B6("Art. 121","Homic\xeddio","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-121.mp3","Qual e a pena base do homicidio simples?","Reclusao de seis a vinte anos.")
C.dr0=new B.B6("Art. 155","Furto","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-155.mp3","O que e furto?","Subtrair coisa alheia movel, para si ou para outrem.")
C.aei=w([C.dr_,C.dqY,C.dqW,C.dqV,C.dqZ,C.dqX,C.dr0],A.K("q<B6>"))
C.aKN=new A.bw(0,D.ap,D.la,D.h9,24)
C.cNy=w([C.aKN],x.V)
C.d6g={"rgba(234, 179, 8, 0.55)":0,"rgba(34, 197, 94, 0.55)":1,"rgba(59, 130, 246, 0.55)":2,"rgba(236, 72, 153, 0.55)":3,"rgba(249, 115, 22, 0.55)":4}
C.cTJ=new A.a2(C.d6g,["amarelo","verde","azul","rosa","laranja"],x.l)
C.c2=new B.FH(1,"regra")
C.d2R=new B.bc("processo civil ser\xe1 ordenado, disciplinado e interpretado",C.c2,C.ar,"Os tr\xeas verbos mandam no artigo inteiro: o processo \xe9 organizado, disciplinado e interpretado seguindo a Constitui\xe7\xe3o, nunca solto dela.")
C.ci=new B.FH(2,"condicao")
C.d3y=new B.bc("conforme os valores e as normas fundamentais",C.ci,C.ar,"Conforme \xe9 a condi\xe7\xe3o de leitura: regra do CPC que fere valor ou norma fundamental da Constitui\xe7\xe3o n\xe3o se aplica daquele jeito.")
C.ct=new B.FH(0,"termoChave")
C.d3u=new B.bc("normas fundamentais",C.ct,C.bD,"S\xe3o as normas da base da Constitui\xe7\xe3o que sustentam o processo, como ser ouvido, se defender e ser tratado com igualdade.")
C.d2H=new B.bc("Constitui\xe7\xe3o da Rep\xfablica Federativa do Brasil",C.ct,C.ar,"A Constitui\xe7\xe3o \xe9 a r\xe9gua maior. O CPC n\xe3o manda sozinho, ele \xe9 lido debaixo dela.")
C.es=new B.FH(5,"alcance")
C.d3S=new B.bc("observando-se as disposi\xe7\xf5es deste C\xf3digo",C.es,C.bD,"Constitui\xe7\xe3o primeiro, sem apagar o CPC: as regras do pr\xf3prio C\xf3digo continuam valendo dentro da r\xe9gua constitucional.")
C.c8t=w([C.d2R,C.d3y,C.d3u,C.d2H,C.d3S],x.n)
C.d34=new B.bc("processo come\xe7a",C.c2,C.ar,"A primeira metade da regra diz quem d\xe1 o primeiro passo para o processo nascer.")
C.d2_=new B.bc("iniciativa da parte",C.ct,C.ar,"Quem quer o processo \xe9 que entra com a a\xe7\xe3o. O juiz n\xe3o inventa processo por conta pr\xf3pria.")
C.lO=new B.FH(4,"efeito")
C.d40=new B.bc("se desenvolve",C.lO,C.bD,"Depois de nascer, o processo anda etapa por etapa at\xe9 a decis\xe3o, sem ficar parado esperando pedido a cada movimento.")
C.d1q=new B.bc("impulso oficial",C.ct,C.ar,"Impulso oficial \xe9 o juiz tocando o processo aberto: manda citar, marca audi\xeancia, organiza prazos e decide dentro do pedido.")
C.eQ=new B.FH(3,"excecao")
C.d1m=new B.bc("salvo as exce\xe7\xf5es previstas em lei",C.eQ,C.ar,"Salvo abre a exce\xe7\xe3o: s\xf3 nos casos que a pr\xf3pria lei autoriza \xe9 que o juiz pode come\xe7ar ou agir sem pedido da parte.")
C.d1v=new B.bc("exce\xe7\xf5es previstas em lei",C.ci,C.bD,"A exce\xe7\xe3o precisa estar escrita em lei. Sem previs\xe3o legal, vale a regra: parte come\xe7a, juiz toca.")
C.cE5=w([C.d34,C.d2_,C.d40,C.d1q,C.d1m,C.d1v],x.n)
C.d1N=new B.bc("N\xe3o se excluir\xe1",C.c2,C.ar,"A regra fecha a porta da recusa: direito amea\xe7ado ou machucado n\xe3o fica sem juiz para olhar.")
C.d2K=new B.bc("aprecia\xe7\xe3o jurisdicional",C.ct,C.ar,"Aprecia\xe7\xe3o jurisdicional \xe9 o juiz examinar o caso. \xc9 o nome t\xe9cnico da porta aberta do Judici\xe1rio.")
C.d1x=new B.bc("amea\xe7a ou les\xe3o a direito",C.ci,C.ar,"Amea\xe7a j\xe1 basta, n\xe3o precisa esperar o preju\xedzo acontecer. Les\xe3o \xe9 o direito j\xe1 atingido, amea\xe7a \xe9 o risco dele ser atingido.")
C.d2C=new B.bc("permitida a arbitragem",C.c2,C.bD,"Arbitragem \xe9 caminho oficial fora do juiz: as partes escolhem um \xe1rbitro para decidir, nos casos que a lei permite.")
C.d3r=new B.bc("na forma da lei",C.ci,C.bD,"A arbitragem n\xe3o vale de qualquer jeito. Ela precisa seguir a forma e os limites da lei dela.")
C.d1O=new B.bc("Estado promover\xe1",C.c2,C.bD,"O Estado tem o dever de empurrar a solu\xe7\xe3o conversada, n\xe3o s\xf3 de julgar briga pronta.")
C.d3a=new B.bc("sempre que poss\xedvel",C.ci,C.bD,"Acordo \xe9 o caminho preferido quando cabe no caso. Quando n\xe3o \xe9 poss\xedvel, o processo segue para a decis\xe3o do juiz.")
C.d3F=new B.bc("solu\xe7\xe3o consensual dos conflitos",C.ct,C.ar,"Consensual \xe9 resolvido em acordo entre as partes, com ajuda de conciliador ou mediador, e o acordo vale como decis\xe3o cobr\xe1vel.")
C.d1r=new B.bc("concilia\xe7\xe3o, a media\xe7\xe3o e outros m\xe9todos de solu\xe7\xe3o consensual de conflitos",C.ct,C.bD,"Concilia\xe7\xe3o e media\xe7\xe3o s\xe3o os dois m\xe9todos nomeados, e a lei deixa a porta aberta para outros m\xe9todos de acordo.")
C.d0X=new B.bc("dever\xe3o ser estimulados",C.c2,C.bD,"N\xe3o \xe9 favor: ju\xedzes, advogados, defensores e Minist\xe9rio P\xfablico devem estimular o acordo de verdade.")
C.d1R=new B.bc("inclusive no curso do processo judicial",C.es,C.ar,"O alcance vai at\xe9 dentro do processo j\xe1 aberto: mesmo com a a\xe7\xe3o andando, o acordo continua sendo estimulado.")
C.crd=w([C.d1N,C.d2K,C.d1x,C.d2C,C.d3r,C.d1O,C.d3a,C.d3F,C.d1r,C.d0X,C.d1R],x.n)
C.d3W=new B.bc("partes t\xeam o direito de obter",C.c2,C.ar,"N\xe3o \xe9 favor do Judici\xe1rio: obter a solu\xe7\xe3o completa \xe9 direito das partes, dos dois lados.")
C.d2i=new B.bc("prazo razo\xe1vel",C.ct,C.ar,"Tempo justo, sem pressa que atropela a defesa e sem eternidade que faz o direito perder o sentido.")
C.d1e=new B.bc("solu\xe7\xe3o integral do m\xe9rito",C.ct,C.ar,"Integral \xe9 o pedido inteiro decidido, sem deixar peda\xe7o do m\xe9rito para depois sem resposta.")
C.d2z=new B.bc("inclu\xedda a atividade satisfativa",C.lO,C.ar,"Ganhar no papel n\xe3o basta: a solu\xe7\xe3o inclui receber de verdade, com a atividade que entrega o bem da vida.")
C.d3v=new B.bc("atividade satisfativa",C.ci,C.bD,"Satisfativa \xe9 a etapa que satisfaz o direito na pr\xe1tica, como entregar a casa, pagar o valor ou cumprir a obriga\xe7\xe3o.")
C.chg=w([C.d3W,C.d2i,C.d1e,C.d2z,C.d3v],x.n)
C.d3_=new B.bc("Aquele que de qualquer forma participa do processo",C.es,C.ar,"O alcance \xe9 total: autor, r\xe9u, advogado, testemunha, perito e juiz. De qualquer forma participa, de qualquer forma deve boa-f\xe9.")
C.d2I=new B.bc("deve comportar-se",C.c2,C.ar,"N\xe3o \xe9 conselho, \xe9 dever. O comportamento dentro do processo \xe9 obrigado a seguir a boa-f\xe9 do come\xe7o ao fim.")
C.d1y=new B.bc("de acordo com a boa-f\xe9",C.ct,C.ar,"Boa-f\xe9 aqui \xe9 honestidade e lealdade na conduta: sem mentira, sem documento escondido, sem atraso de prop\xf3sito e sem voltar atr\xe1s depois de criar confian\xe7a.")
C.d3O=new B.bc("boa-f\xe9",C.lO,C.bD,"Quem quebra a boa-f\xe9 pode ter o ato anulado, pagar multa por litig\xe2ncia de m\xe1-f\xe9 e indenizar o preju\xedzo causado.")
C.c4x=w([C.d3_,C.d2I,C.d1y,C.d3O],x.n)
C.d10=new B.bc("Todos os sujeitos do processo",C.es,C.ar,"Todos mesmo: juiz, autor, r\xe9u, advogados, Minist\xe9rio P\xfablico e auxiliares da Justi\xe7a. Ningu\xe9m assiste de camarote.")
C.d1j=new B.bc("devem cooperar entre si",C.c2,C.ar,"Cooperar \xe9 dever, n\xe3o favor. Cada um faz a sua parte para o caso andar direito, sem abrir m\xe3o da pr\xf3pria defesa.")
C.d1Z=new B.bc("tempo razo\xe1vel",C.ci,C.ar,"A decis\xe3o precisa chegar em dura\xe7\xe3o justa: sem pressa que atropela a defesa e sem demora que faz o direito perder o sentido.")
C.d3I=new B.bc("decis\xe3o de m\xe9rito",C.ct,C.ar,"M\xe9rito \xe9 o fundo do pedido, quem tem raz\xe3o na briga de verdade. A coopera\xe7\xe3o existe para o juiz decidir isso, e n\xe3o s\xf3 quest\xf5es de forma.")
C.d39=new B.bc("justa e efetiva",C.lO,C.ar,"Justa no caso concreto e efetiva na vida real: pagamento, entrega ou cumprimento acontecendo de verdade, n\xe3o s\xf3 no papel.")
C.cHe=w([C.d10,C.d1j,C.d1Z,C.d3I,C.d39],x.n)
C.d3N=new B.bc("\xc9 assegurada \xe0s partes",C.c2,C.ar,"Paridade \xe9 direito assegurado aos dois lados, n\xe3o favor do juiz. Autor e r\xe9u jogam com as mesmas chances.")
C.d1A=new B.bc("paridade de tratamento",C.ct,C.ar,"Igualdade de oportunidades ao longo de todo o processo, sem privil\xe9gio criado pelo juiz para um dos lados.")
C.d1c=new B.bc("exerc\xedcio de direitos e faculdades processuais",C.es,C.bD,"Pedir prova, juntar documento, recorrer e ser ouvido s\xe3o oportunidades dos dois lados, nas mesmas condi\xe7\xf5es.")
C.d2F=new B.bc("meios de defesa",C.es,C.ar,"Cada parte conhece os argumentos e as provas do outro e tem prazo real para responder antes da decis\xe3o.")
C.d3e=new B.bc("\xf4nus, aos deveres e \xe0 aplica\xe7\xe3o de san\xe7\xf5es processuais",C.es,C.bD,"A mesma r\xe9gua vale para quem deve provar, cumprir prazo ou pagar multa. Diferen\xe7a s\xf3 quando a pr\xf3pria lei prev\xea para equilibrar for\xe7as desiguais.")
C.d2Y=new B.bc("competindo ao juiz zelar",C.c2,C.ar,"Zelar \xe9 tarefa ativa do juiz: ele garante a paridade e impede a decis\xe3o de surpresa.")
C.d2M=new B.bc("efetivo contradit\xf3rio",C.ct,C.ar,"Contradit\xf3rio de verdade: saber o que o outro lado apresentou e poder responder antes de o juiz decidir.")
C.cmK=w([C.d3N,C.d1A,C.d1c,C.d2F,C.d3e,C.d2Y,C.d2M],x.n)
C.d3P=new B.bc("Ao aplicar o ordenamento jur\xeddico",C.ci,C.bD,"O juiz aplica o conjunto das leis ao caso concreto. O art. 8 orienta esse momento, n\xe3o cria regra fora da lei.")
C.d1f=new B.bc("o juiz atender\xe1",C.c2,C.ar,"Atender\xe1 \xe9 dever: fins sociais, bem comum e dignidade entram obrigatoriamente na decis\xe3o.")
C.d2U=new B.bc("fins sociais",C.ct,C.ar,"A decis\xe3o olha o efeito na sociedade, al\xe9m da briga dos dois lados, sem premiar abuso nem criar injusti\xe7a coletiva.")
C.d1k=new B.bc("exig\xeancias do bem comum",C.ct,C.bD,"O interesse de todos pesa na aplica\xe7\xe3o da lei, junto com o interesse das partes do processo.")
C.d24=new B.bc("resguardando e promovendo a dignidade da pessoa humana",C.c2,C.ar,"Nenhuma decis\xe3o esmaga a pessoa: o m\xednimo para viver com dignidade, como moradia, alimenta\xe7\xe3o e sal\xe1rio de subsist\xeancia, fica protegido.")
C.d2r=new B.bc("proporcionalidade",C.ci,C.ar,"A medida do juiz cabe no tamanho do problema: nem fraca a ponto de n\xe3o resolver, nem pesada a ponto de punir al\xe9m do necess\xe1rio.")
C.d1g=new B.bc("razoabilidade",C.ci,C.bD,"Bom senso no caso concreto, fugindo da decis\xe3o absurda que a letra fria produziria sem olhar as circunst\xe2ncias reais.")
C.d3b=new B.bc("legalidade",C.ci,C.ar,"O juiz continua preso \xe0 lei. Fins sociais e dignidade orientam a aplica\xe7\xe3o, nunca substituem a lei pela vontade do juiz.")
C.d3i=new B.bc("publicidade",C.ci,C.bD,"Decis\xe3o \xe0s claras, fundamentada e acess\xedvel \xe0s partes, ressalvados os casos de segredo de justi\xe7a previstos em lei.")
C.d2c=new B.bc("efici\xeancia",C.lO,C.bD,"Resolver sem desperd\xedcio de tempo, dinheiro e atos in\xfateis, mantendo defesa e contradit\xf3rio.")
C.ckj=w([C.d3P,C.d1f,C.d2U,C.d1k,C.d24,C.d2r,C.d1g,C.d3b,C.d3i,C.d2c],x.n)
C.d22=new B.bc("N\xe3o se proferir\xe1 decis\xe3o contra uma das partes",C.c2,C.ar,"A proibi\xe7\xe3o mira a decis\xe3o que prejudica uma das partes. \xc9 contra ela que a oitiva pr\xe9via protege.")
C.d2L=new B.bc("sem que ela seja previamente ouvida",C.ci,C.ar,"Previamente \xe9 antes da decis\xe3o, com chance real de responder e provar. Ouvir depois n\xe3o cumpre a regra, fora das exce\xe7\xf5es.")
C.d1o=new B.bc("O disposto no caput n\xe3o se aplica",C.eQ,C.ar,"Aqui abre a lista fechada de tr\xeas situa\xe7\xf5es em que a decis\xe3o pode sair antes da oitiva.")
C.d2W=new B.bc("\xe0 tutela provis\xf3ria de urg\xeancia",C.eQ,C.ar,"Quando esperar a resposta pode causar dano grave, o juiz decide na hora e ouve a outra parte logo depois.")
C.d1a=new B.bc("\xe0s hip\xf3teses de tutela da evid\xeancia previstas no art. 311, incisos II e III",C.eQ,C.ar,"S\xf3 dois incisos do art. 311: abuso de defesa ou prop\xf3sito protelat\xf3rio, e devolu\xe7\xe3o de bem com prova documental de dep\xf3sito. As outras hip\xf3teses de evid\xeancia exigem oitiva pr\xe9via.")
C.d1Q=new B.bc("\xe0 decis\xe3o prevista no art. 701",C.eQ,C.ar,"\xc9 o mandado inicial da a\xe7\xe3o monit\xf3ria, de pagamento, entrega ou cumprimento. O r\xe9u se defende depois, por embargos.")
C.c_i=w([C.d22,C.d2L,C.d1o,C.d2W,C.d1a,C.d1Q],x.n)
C.d1s=new B.bc("O juiz n\xe3o pode decidir",C.c2,C.ar,"Proibi\xe7\xe3o direta ao julgador: fundamento n\xe3o debatido n\xe3o sustenta decis\xe3o.")
C.d2g=new B.bc("em grau algum de jurisdi\xe7\xe3o",C.es,C.ar,"Vale no primeiro grau, na apela\xe7\xe3o e nos tribunais superiores. Nenhum julgador pode surpreender as partes.")
C.d30=new B.bc("com base em fundamento",C.ct,C.ar,"Fundamento \xe9 a raz\xe3o de decidir, fato, prova, lei ou interpreta\xe7\xe3o que sustenta o resultado.")
C.d1W=new B.bc("n\xe3o se tenha dado \xe0s partes oportunidade de se manifestar",C.ci,C.ar,"A oportunidade precisa ser sobre aquele fundamento espec\xedfico, com prazo e meio reais para falar antes da decis\xe3o.")
C.d1E=new B.bc("ainda que se trate de mat\xe9ria sobre a qual deva decidir de of\xedcio",C.es,C.ar,"Mesmo a quest\xe3o que o juiz conhece sozinho, sem pedido, n\xe3o pode entrar de surpresa na decis\xe3o. Conhecer de of\xedcio pode, surpreender n\xe3o.")
C.c9b=w([C.d1s,C.d2g,C.d30,C.d1W,C.d1E],x.n)
C.d1n=new B.bc("Todos os julgamentos dos \xf3rg\xe3os do Poder Judici\xe1rio ser\xe3o p\xfablicos",C.c2,C.ar,"Porta aberta \xe9 a regra: qualquer pessoa pode assistir ao julgamento e fiscalizar a Justi\xe7a trabalhando.")
C.d36=new B.bc("fundamentadas todas as decis\xf5es",C.c2,C.ar,"Toda decis\xe3o escreve os motivos de fato e de direito, enfrentando os argumentos capazes de mudar a conclus\xe3o.")
C.d3s=new B.bc("sob pena de nulidade",C.lO,C.ar,"Decis\xe3o sem fundamento cai. N\xe3o \xe9 detalhe de estilo, \xe9 defeito grave que obriga a refazer.")
C.d2j=new B.bc("Nos casos de segredo de justi\xe7a",C.eQ,C.ar,"A exce\xe7\xe3o protege intimidade, como em muitos casos de fam\xedlia. Fecha a porta para o p\xfablico, sem dispensar o fundamento.")
C.d23=new B.bc("pode ser autorizada a presen\xe7a somente das partes, de seus advogados, de defensores p\xfablicos ou do Minist\xe9rio P\xfablico",C.es,C.bD,"A lista de quem pode estar na sala \xe9 fechada: partes, advogados, defensores p\xfablicos e Minist\xe9rio P\xfablico. P\xfablico em geral fica de fora.")
C.cBS=w([C.d1n,C.d36,C.d3s,C.d2j,C.d23],x.n)
C.d1F=new B.bc("atender\xe3o, preferencialmente, \xe0 ordem cronol\xf3gica de conclus\xe3o",C.c2,C.ar,"A fila conta da conclus\xe3o, quando o processo ficou pronto para decis\xe3o. Preferencialmente mostra que existem exclus\xf5es escritas na pr\xf3pria regra.")
C.d3g=new B.bc("para proferir senten\xe7a ou ac\xf3rd\xe3o",C.es,C.bD,"A ordem vale para a senten\xe7a do juiz e para o ac\xf3rd\xe3o do tribunal.")
C.d3K=new B.bc("A lista de processos aptos a julgamento dever\xe1 estar permanentemente \xe0 disposi\xe7\xe3o para consulta p\xfablica em cart\xf3rio e na rede mundial de computadores",C.c2,C.ar,"A fila \xe9 p\xfablica e permanente: qualquer pessoa consulta em cart\xf3rio e na internet e confere o lugar do processo.")
C.d3j=new B.bc("Est\xe3o exclu\xeddos da regra do caput",C.eQ,C.ar,"Aqui abre a lista dos nove grupos que podem ser julgados fora da ordem cronol\xf3gica.")
C.d21=new B.bc("as senten\xe7as proferidas em audi\xeancia, homologat\xf3rias de acordo ou de improced\xeancia liminar do pedido",C.eQ,C.bD,"Decis\xf5es que nascem prontas: senten\xe7a na audi\xeancia, acordo homologado e pedido manifestamente improcedente julgado de in\xedcio.")
C.d15=new B.bc("o julgamento de processos em bloco para aplica\xe7\xe3o de tese jur\xeddica firmada em julgamento de casos repetitivos",C.eQ,C.bD,"Definida a tese dos repetitivos, muitos processos iguais s\xe3o decididos de uma vez, fora da fila individual.")
C.d3U=new B.bc("o julgamento de recursos repetitivos ou de incidente de resolu\xe7\xe3o de demandas repetitivas",C.eQ,C.bD,"O julgamento que firma a tese para muitos casos iguais tamb\xe9m fica fora da ordem comum.")
C.d2b=new B.bc("as decis\xf5es proferidas com base nos arts. 485 e 932",C.eQ,C.bD,"Decis\xf5es de extin\xe7\xe3o sem m\xe9rito e decis\xf5es do relator nos tribunais n\xe3o esperam a fila da senten\xe7a ou do ac\xf3rd\xe3o.")
C.d1C=new B.bc("o julgamento de embargos de declara\xe7\xe3o",C.eQ,C.bD,"Embargos que pedem esclarecimento de obscuridade, contradi\xe7\xe3o ou omiss\xe3o s\xe3o julgados fora da ordem.")
C.d20=new B.bc("o julgamento de agravo interno",C.eQ,C.bD,"O recurso contra decis\xe3o do relator, julgado pelo colegiado, tamb\xe9m fica fora da fila.")
C.d2d=new B.bc("as prefer\xeancias legais e as metas estabelecidas pelo Conselho Nacional de Justi\xe7a",C.eQ,C.ar,"Prioridade que a lei d\xe1 a certas pessoas ou causas, e metas do CNJ, passam na frente da ordem comum.")
C.d2D=new B.bc("os processos criminais, nos \xf3rg\xe3os jurisdicionais que tenham compet\xeancia penal",C.eQ,C.bD,"Na vara ou \xf3rg\xe3o que tamb\xe9m julga crime, o processo criminal n\xe3o segue a fila civil do caput.")
C.d2O=new B.bc("a causa que exija urg\xeancia no julgamento, assim reconhecida por decis\xe3o fundamentada",C.eQ,C.ar,"Urg\xeancia fura a fila, mas precisa ser reconhecida em decis\xe3o com motivos escritos. Pressa alegada sem fundamento n\xe3o basta.")
C.d2J=new B.bc("respeitar-se-\xe1 a ordem cronol\xf3gica das conclus\xf5es entre as prefer\xeancias legais",C.c2,C.bD,"Entre os preferenciais tamb\xe9m h\xe1 fila: lista pr\xf3pria, respeitando a cronologia das conclus\xf5es de cada um.")
C.d2T=new B.bc("o requerimento formulado pela parte n\xe3o altera a ordem cronol\xf3gica para a decis\xe3o",C.c2,C.ar,"Pedido de pressa n\xe3o compra lugar. Depois de entrar na lista, a posi\xe7\xe3o fica protegida.")
C.d2V=new B.bc("exceto quando implicar a reabertura da instru\xe7\xe3o ou a convers\xe3o do julgamento em dilig\xeancia",C.eQ,C.bD,"S\xf3 sai da fila o processo que precisa voltar a produzir prova ou cumprir dilig\xeancia antes de decidir.")
C.d2N=new B.bc("o processo retornar\xe1 \xe0 mesma posi\xe7\xe3o em que anteriormente se encontrava na lista",C.lO,C.ar,"Depois da dilig\xeancia ou da instru\xe7\xe3o reaberta, o processo volta exatamente ao lugar que ocupava. N\xe3o vai para o fim.")
C.d3Y=new B.bc("Ocupar\xe1 o primeiro lugar na lista",C.lO,C.ar,"Primeiro lugar \xe9 o pr\xeamio de quem j\xe1 esperou e teve a decis\xe3o anulada, ou volta para reexame na hip\xf3tese do art. 1.040, inciso II.")
C.d3X=new B.bc("tiver sua senten\xe7a ou ac\xf3rd\xe3o anulado, salvo quando houver necessidade de realiza\xe7\xe3o de dilig\xeancia ou de complementa\xe7\xe3o da instru\xe7\xe3o",C.ci,C.bD,"Senten\xe7a ou ac\xf3rd\xe3o anulado volta ao primeiro lugar, a menos que precise de dilig\xeancia ou de completar a prova antes.")
C.d1X=new B.bc("se enquadrar na hip\xf3tese do art. 1.040, inciso II",C.ci,C.bD,"\xc9 o reexame pelo tribunal de origem depois da tese firmada em recurso repetitivo. Tamb\xe9m ocupa o primeiro lugar.")
C.c_Z=w([C.d1F,C.d3g,C.d3K,C.d3j,C.d21,C.d15,C.d3U,C.d2b,C.d1C,C.d20,C.d2d,C.d2D,C.d2O,C.d2J,C.d2T,C.d2V,C.d2N,C.d3Y,C.d3X,C.d1X],x.n)
C.d19=new B.bc("A jurisdi\xe7\xe3o civil ser\xe1 regida",C.c2,C.ar,"A regra de condu\xe7\xe3o do processo civil julgado no Brasil \xe9 a brasileira.")
C.d41=new B.bc("pelas normas processuais brasileiras",C.ct,C.ar,"Cita\xe7\xe3o, prazos, provas e recursos seguem o CPC e as leis processuais do Brasil.")
C.d31=new B.bc("ressalvadas as disposi\xe7\xf5es espec\xedficas",C.eQ,C.ar,"A exce\xe7\xe3o \xe9 estreita: s\xf3 a disposi\xe7\xe3o espec\xedfica, sobre aquele ponto do processo.")
C.d1G=new B.bc("previstas em tratados, conven\xe7\xf5es ou acordos internacionais",C.ci,C.bD,"A disposi\xe7\xe3o precisa estar em compromisso internacional, n\xe3o em contrato ou costume estrangeiro.")
C.d2B=new B.bc("de que o Brasil seja parte",C.ci,C.ar,"Sem o Brasil ser parte do tratado, a exce\xe7\xe3o n\xe3o existe e vale a regra brasileira inteira.")
C.cng=w([C.d19,C.d41,C.d31,C.d1G,C.d2B],x.n)
C.d1d=new B.bc("A norma processual n\xe3o retroagir\xe1",C.c2,C.ar,"A regra nova n\xe3o volta no tempo para desfazer ato j\xe1 praticado e v\xe1lido.")
C.d2X=new B.bc("ser\xe1 aplic\xe1vel imediatamente aos processos em curso",C.c2,C.ar,"Processo em curso n\xe3o congela: os atos seguintes j\xe1 seguem a norma nova.")
C.d3d=new B.bc("respeitados os atos processuais praticados",C.ci,C.ar,"Cita\xe7\xe3o, audi\xeancia e prova feitos sob a lei antiga continuam valendo.")
C.d13=new B.bc("as situa\xe7\xf5es jur\xeddicas consolidadas",C.ct,C.bD,"Posi\xe7\xe3o j\xe1 fechada, como prazo encerrado, fica protegida contra a mudan\xe7a.")
C.d0Y=new B.bc("sob a vig\xeancia da norma revogada",C.es,C.bD,"O respeito vale para o que se consolidou enquanto a norma antiga vigorava.")
C.c_T=w([C.d1d,C.d2X,C.d3d,C.d13,C.d0Y],x.n)
C.d3o=new B.bc("Na aus\xeancia de normas",C.ci,C.ar,"A porta de entrada do CPC \xe9 o sil\xeancio da lei pr\xf3pria sobre aquele ponto.")
C.d1b=new B.bc("que regulem processos eleitorais, trabalhistas ou administrativos",C.es,C.ar,"S\xe3o os tr\xeas territ\xf3rios que podem receber a ajuda do CPC.")
C.d1Y=new B.bc("as disposi\xe7\xf5es deste C\xf3digo lhes ser\xe3o aplicadas",C.c2,C.bD,"\xc9 o CPC que empresta a regra que falta no processo especial.")
C.d2f=new B.bc("supletiva e subsidiariamente",C.ct,C.ar,"Supletiva completa o que falta, subsidi\xe1ria ajuda a interpretar o que existe.")
C.cke=w([C.d3o,C.d1b,C.d1Y,C.d2f],x.n)
C.d1h=new B.bc("A jurisdi\xe7\xe3o civil \xe9 exercida",C.c2,C.ar,"Jurisdi\xe7\xe3o \xe9 o poder de julgar a briga civil e mandar cumprir a decis\xe3o.")
C.d3h=new B.bc("pelos ju\xedzes e pelos tribunais",C.ct,C.ar,"Ju\xedzes em primeiro grau e tribunais nos recursos e causas pr\xf3prias.")
C.d3M=new B.bc("em todo o territ\xf3rio nacional",C.es,C.ar,"O poder de julgar cobre o pa\xeds inteiro, sem buraco de jurisdi\xe7\xe3o.")
C.d25=new B.bc("conforme as disposi\xe7\xf5es deste C\xf3digo",C.ci,C.bD,"O exerc\xedcio segue compet\xeancia, procedimento e limites do CPC, n\xe3o vontade solta.")
C.c_O=w([C.d1h,C.d3h,C.d3M,C.d25],x.n)
C.d3x=new B.bc("Para postular em ju\xedzo",C.c2,C.ar,"Postular \xe9 pedir ao juiz. A porta do processo tem dois requisitos escritos no artigo.")
C.d28=new B.bc("\xe9 necess\xe1rio ter interesse",C.ct,C.ar,"Interesse \xe9 necessidade e utilidade da decis\xe3o para proteger o direito.")
C.d1w=new B.bc("e legitimidade",C.ct,C.ar,"Legitimidade \xe9 ser a pessoa certa para pedir, titular do direito ou autorizado pela lei.")
C.cHr=w([C.d3x,C.d28,C.d1w],x.n)
C.d2Q=new B.bc("Ningu\xe9m poder\xe1 pleitear direito alheio em nome pr\xf3prio",C.c2,C.ar,"A regra protege o dono do direito: s\xf3 ele pleiteia, em nome pr\xf3prio.")
C.d2t=new B.bc("salvo quando autorizado pelo ordenamento jur\xeddico",C.eQ,C.ar,"A exce\xe7\xe3o \xe9 a substitui\xe7\xe3o processual, e a autoriza\xe7\xe3o vem da lei, n\xe3o da amizade.")
C.d1J=new B.bc("Havendo substitui\xe7\xe3o processual",C.ci,C.ar,"Substituto defende em nome pr\xf3prio o direito do substitu\xeddo, com autoriza\xe7\xe3o legal.")
C.d1D=new B.bc("o substitu\xeddo poder\xe1 intervir como assistente litisconsorcial",C.es,C.bD,"O dono do direito pode entrar ao lado do substituto e acompanhar a defesa.")
C.cMW=w([C.d2Q,C.d2t,C.d1J,C.d1D],x.n)
C.d2E=new B.bc("O interesse do autor pode limitar-se \xe0 declara\xe7\xe3o",C.c2,C.ar,"Pedir s\xf3 a declara\xe7\xe3o j\xe1 \xe9 interesse suficiente, sem dinheiro junto.")
C.d2A=new B.bc("da exist\xeancia, da inexist\xeancia ou do modo de ser de uma rela\xe7\xe3o jur\xeddica",C.ct,C.ar,"O juiz declara se a rela\xe7\xe3o existe, n\xe3o existe ou como ela \xe9.")
C.d2h=new B.bc("da autenticidade ou da falsidade de documento",C.ct,C.ar,"Documento verdadeiro ou falso tamb\xe9m \xe9 declarado pelo juiz.")
C.c9Y=w([C.d2E,C.d2A,C.d2h],x.n)
C.d3Z=new B.bc("\xc9 admiss\xedvel a a\xe7\xe3o meramente declarat\xf3ria",C.c2,C.ar,"A a\xe7\xe3o que pede s\xf3 a declara\xe7\xe3o est\xe1 aberta, sem condena\xe7\xe3o obrigat\xf3ria.")
C.d33=new B.bc("ainda que tenha ocorrido a viola\xe7\xe3o do direito",C.es,C.ar,"O dano j\xe1 acontecido n\xe3o fecha a porta da declara\xe7\xe3o.")
C.cOn=w([C.d3Z,C.d33],x.n)
C.d26=new B.bc("Compete \xe0 autoridade judici\xe1ria brasileira",C.c2,C.ar,"\xc9 o juiz brasileiro quem processa e julga quando existe uma das liga\xe7\xf5es do artigo.")
C.d2p=new B.bc("o r\xe9u, qualquer que seja a sua nacionalidade, estiver domiciliado no Brasil",C.ci,C.ar,"Nacionalidade n\xe3o importa: r\xe9u domiciliado no Brasil responde aqui.")
C.d38=new B.bc("no Brasil tiver de ser cumprida a obriga\xe7\xe3o",C.ci,C.ar,"Entrega, pagamento ou servi\xe7o a cumprir no Brasil traz a causa para c\xe1.")
C.d37=new B.bc("o fundamento seja fato ocorrido ou ato praticado no Brasil",C.ci,C.ar,"Fato ou ato acontecido no Brasil fundamenta a a\xe7\xe3o perante o juiz brasileiro.")
C.d2G=new B.bc("considera-se domiciliada no Brasil a pessoa jur\xeddica estrangeira",C.c2,C.bD,"Empresa estrangeira instalada aqui \xe9 tratada como domiciliada no Brasil.")
C.d3L=new B.bc("ag\xeancia, filial ou sucursal",C.ct,C.bD,"S\xe3o as formas de instala\xe7\xe3o da empresa estrangeira que contam como domic\xedlio aqui.")
C.c5i=w([C.d26,C.d2p,C.d38,C.d37,C.d2G,C.d3L],x.n)
C.d3G=new B.bc("Compete, ainda, \xe0 autoridade judici\xe1ria brasileira",C.c2,C.ar,"O ainda mostra que s\xe3o portas a mais, somadas \xe0s do art. 21.")
C.d0W=new B.bc("de alimentos",C.ct,C.ar,"A\xe7\xf5es de alimentos t\xeam portas pr\xf3prias de compet\xeancia brasileira.")
C.d1M=new B.bc("o credor tiver domic\xedlio ou resid\xeancia no Brasil",C.ci,C.ar,"Quem deve receber os alimentos morando aqui pode pedir aqui.")
C.d1B=new B.bc("o r\xe9u mantiver v\xednculos no Brasil",C.ci,C.bD,"Bens, renda ou benef\xedcios econ\xf4micos do r\xe9u no Brasil abrem a porta.")
C.d12=new B.bc("decorrentes de rela\xe7\xf5es de consumo",C.ct,C.ar,"Compra e servi\xe7o de consumo entram na compet\xeancia brasileira pela condi\xe7\xe3o seguinte.")
C.d3D=new B.bc("o consumidor tiver domic\xedlio ou resid\xeancia no Brasil",C.ci,C.ar,"Consumidor morando aqui processa aqui, mesmo contra fornecedor de fora.")
C.d2n=new B.bc("expressa ou tacitamente, se submeterem \xe0 jurisdi\xe7\xe3o nacional",C.ci,C.bD,"Partes que aceitam o juiz brasileiro, por escrito ou pelo comportamento, respondem aqui.")
C.cDX=w([C.d3G,C.d0W,C.d1M,C.d1B,C.d12,C.d3D,C.d2n],x.n)
C.d11=new B.bc("Compete \xe0 autoridade judici\xe1ria brasileira, com exclus\xe3o de qualquer outra",C.c2,C.ar,"Compet\xeancia exclusiva: nenhum juiz estrangeiro decide no lugar do brasileiro.")
C.d1L=new B.bc("a\xe7\xf5es relativas a im\xf3veis situados no Brasil",C.ct,C.ar,"Im\xf3vel situado aqui \xe9 discutido perante a autoridade brasileira.")
C.d1S=new B.bc("em mat\xe9ria de sucess\xe3o heredit\xe1ria",C.ct,C.bD,"Heran\xe7a com bens no Brasil entra na compet\xeancia exclusiva.")
C.d3H=new B.bc("invent\xe1rio e \xe0 partilha de bens situados no Brasil",C.c2,C.ar,"Levantar e dividir os bens daqui \xe9 tarefa do juiz brasileiro.")
C.d3J=new B.bc("em div\xf3rcio, separa\xe7\xe3o judicial ou dissolu\xe7\xe3o de uni\xe3o est\xe1vel",C.ci,C.bD,"O fim do casamento ou da uni\xe3o atrai a partilha dos bens daqui.")
C.d3p=new B.bc("ainda que o titular seja de nacionalidade estrangeira",C.es,C.bD,"Titular estrangeiro ou morando fora n\xe3o tira a partilha daqui.")
C.czh=w([C.d11,C.d1L,C.d1S,C.d3H,C.d3J,C.d3p],x.n)
C.d3B=new B.bc("A a\xe7\xe3o proposta perante tribunal estrangeiro n\xe3o induz litispend\xeancia",C.c2,C.ar,"Processo l\xe1 fora n\xe3o trava a mesma causa no Brasil por litispend\xeancia.")
C.d3n=new B.bc("n\xe3o obsta a que a autoridade judici\xe1ria brasileira conhe\xe7a da mesma causa",C.c2,C.ar,"O juiz brasileiro pode conhecer da mesma causa e das conexas.")
C.d1i=new B.bc("ressalvadas as disposi\xe7\xf5es em contr\xe1rio de tratados internacionais e acordos bilaterais",C.eQ,C.ar,"Tratado ou acordo em vigor no Brasil pode trazer regra diferente.")
C.d1_=new B.bc("A pend\xeancia de causa perante a jurisdi\xe7\xe3o brasileira n\xe3o impede a homologa\xe7\xe3o de senten\xe7a judicial estrangeira",C.es,C.bD,"Causa andando aqui n\xe3o impede homologar a senten\xe7a de fora exigida para efeitos no Brasil.")
C.chm=w([C.d3B,C.d3n,C.d1i,C.d1_],x.n)
C.d27=new B.bc("N\xe3o compete \xe0 autoridade judici\xe1ria brasileira",C.c2,C.ar,"Com a cl\xe1usula v\xe1lida e arguida, o juiz brasileiro n\xe3o processa nem julga a a\xe7\xe3o.")
C.d3c=new B.bc("cl\xe1usula de elei\xe7\xe3o de foro exclusivo estrangeiro",C.ct,C.ar,"As partes escolheram s\xf3 o foro de outro pa\xeds para as brigas do contrato.")
C.d2l=new B.bc("em contrato internacional",C.ci,C.ar,"A regra \xe9 para contrato que atravessa fronteiras.")
C.d0V=new B.bc("arguida pelo r\xe9u na contesta\xe7\xe3o",C.ci,C.ar,"O r\xe9u precisa levantar a cl\xe1usula na defesa, no momento pr\xf3prio.")
C.d3Q=new B.bc("N\xe3o se aplica o disposto no caput \xe0s hip\xf3teses de compet\xeancia internacional exclusiva",C.eQ,C.ar,"Im\xf3vel, heran\xe7a e partilha de bens no Brasil continuam s\xf3 com juiz brasileiro.")
C.cj3=w([C.d27,C.d3c,C.d2l,C.d0V,C.d3Q],x.n)
C.d3T=new B.bc("coopera\xe7\xe3o jur\xeddica internacional ser\xe1 regida por tratado",C.c2,C.ar,"O tratado de que o Brasil faz parte \xe9 a base que rege a coopera\xe7\xe3o.")
C.d2e=new B.bc("respeito \xe0s garantias do devido processo legal",C.ct,C.ar,"Cooperar n\xe3o pode atropelar as garantias do processo.")
C.d1l=new B.bc("igualdade de tratamento entre nacionais e estrangeiros",C.ct,C.ar,"Nacionais e estrangeiros, residentes ou n\xe3o, t\xeam o mesmo acesso \xe0 justi\xe7a.")
C.d3R=new B.bc("assist\xeancia judici\xe1ria aos necessitados",C.es,C.bD,"Quem n\xe3o pode pagar n\xe3o fica sem assist\xeancia na coopera\xe7\xe3o.")
C.d1V=new B.bc("publicidade processual",C.c2,C.bD,"A regra \xe9 publicidade, com exce\xe7\xe3o do sigilo previsto em lei.")
C.d1K=new B.bc("exist\xeancia de autoridade central",C.ct,C.ar,"Existe canal oficial para recep\xe7\xe3o e transmiss\xe3o dos pedidos.")
C.d3m=new B.bc("poder\xe1 realizar-se com base em reciprocidade",C.ci,C.bD,"Sem tratado, a coopera\xe7\xe3o pode se apoiar em reciprocidade diplom\xe1tica.")
C.d14=new B.bc("Minist\xe9rio da Justi\xe7a exercer\xe1 as fun\xe7\xf5es de autoridade central",C.c2,C.bD,"Sem designa\xe7\xe3o espec\xedfica, o Minist\xe9rio da Justi\xe7a assume a autoridade central.")
C.cvZ=w([C.d3T,C.d2e,C.d1l,C.d3R,C.d1V,C.d1K,C.d3m,C.d14],x.n)
C.d2v=new B.bc("cita\xe7\xe3o, intima\xe7\xe3o e notifica\xe7\xe3o judicial e extrajudicial",C.c2,C.ar,"Comunicar oficialmente a pessoa \xe9 o primeiro objeto da coopera\xe7\xe3o.")
C.d2x=new B.bc("colheita de provas e obten\xe7\xe3o de informa\xe7\xf5es",C.c2,C.ar,"Ouvir testemunha, juntar documento e buscar informa\xe7\xe3o entram na coopera\xe7\xe3o.")
C.d0Z=new B.bc("homologa\xe7\xe3o e cumprimento de decis\xe3o",C.ct,C.ar,"Decis\xe3o estrangeira pode ser homologada e cumprida com a coopera\xe7\xe3o.")
C.d2Z=new B.bc("concess\xe3o de medida judicial de urg\xeancia",C.ct,C.ar,"Prote\xe7\xe3o urgente tamb\xe9m \xe9 objeto da coopera\xe7\xe3o internacional.")
C.d2a=new B.bc("assist\xeancia jur\xeddica internacional",C.es,C.bD,"Apoio jur\xeddico entre pa\xedses faz parte do objeto.")
C.d2w=new B.bc("qualquer outra medida judicial ou extrajudicial n\xe3o proibida pela lei brasileira",C.es,C.ar,"A lista fecha com outra medida cab\xedvel, nunca proibida pela lei brasileira.")
C.cg6=w([C.d2v,C.d2x,C.d0Z,C.d2Z,C.d2a,C.d2w],x.n)
C.d1z=new B.bc("Cabe aux\xedlio direto",C.c2,C.ar,"Sem decis\xe3o estrangeira a delibar, a via \xe9 o aux\xedlio direto.")
C.d29=new B.bc("quando a medida n\xe3o decorrer diretamente de decis\xe3o de autoridade jurisdicional estrangeira",C.ci,C.ar,"O pedido n\xe3o nasce de senten\xe7a ou decis\xe3o de juiz de fora.")
C.d3E=new B.bc("a ser submetida a ju\xedzo de deliba\xe7\xe3o no Brasil",C.ct,C.ar,"Deliba\xe7\xe3o \xe9 o exame da decis\xe3o estrangeira para valer aqui.")
C.d1p=new B.bc("ju\xedzo de deliba\xe7\xe3o",C.ct,C.bD,"Se houvesse decis\xe3o a delibar, o caminho seria homologa\xe7\xe3o, n\xe3o aux\xedlio direto.")
C.c6a=w([C.d1z,C.d29,C.d3E,C.d1p],x.n)
C.cTN=new A.dy([1,C.c8t,2,C.cE5,3,C.crd,4,C.chg,5,C.c4x,6,C.cHe,7,C.cmK,8,C.ckj,9,C.c_i,10,C.c9b,11,C.cBS,12,C.c_Z,13,C.cng,14,C.c_T,15,C.cke,16,C.c_O,17,C.cHr,18,C.cMW,19,C.c9Y,20,C.cOn,21,C.c5i,22,C.cDX,23,C.czh,24,C.chm,25,C.cj3,26,C.cvZ,27,C.cg6,28,C.c6a],x.mv)
C.d9q={cflor:0,cflor_codigo_florestal:1,cflorestal:2,emus:3,emus_estatuto_museus:4,emig:5,emig_estatuto_migracao:6,"estatuto-migracao":7,lmp:8,lmp_maria_penha:9,"lei-maria-penha":10,ld:11,ld_lei_drogas:12,"lei-drogas":13,loc:14,loc_organizacao_criminosa:15,"lei-organizacoes-criminosas":16,lia:17,lia_improbidade_administrativa:18,"lei-improbidade":19,nll:20,nll_licitacoes:21,"lei-licitacoes":22,lms:23,lms_mandado_seguranca:24,"lei-mandado-seguranca":25,lacp:26,lacp_acao_civil_publica:27,"lei-acao-civil-publica":28,lje:29,lje_juizados_especiais:30,"lei-juizados-especiais":31,lgpd:32,lgpd_protecao_dados:33,"lei-lgpd":34,mci:35,mci_marco_civil_internet:36,"lei-marco-civil":37,lf:38,lf_falencias:39,"lei-falencia":40,la:41,la_arbitragem:42,"lei-arbitragem":43,li:44,li_inquilinato:45,"lei-inquilinato":46,lrp:47,lrp_registros_publicos:48,"lei-registros-publicos":49,loman:50,loman_lei_organica_magistratura:51,"lc-loman":52,lat:53,lat_antiterrorismo:54,"lei-antiterrorismo":55,lindb:56,lindb_introducao_normas:57,"lei-lindb":58,ltort:59,ltort_tortura:60,"lei-tortura":61,lrac:62,lrac_racismo:63,llav:64,llav_lavagem_dinheiro:65,"lei-lavagem-dinheiro":66,lrf:67,lrf_responsabilidade_fiscal:68,"lei-lrf":69,lai:70,lai_acesso_informacao:71,"lei-acesso-informacao":72,lap:73,lap_acao_popular:74,"lei-acao-popular":75,lcp:76,lcp_contravencoes_penais:77,"lei-contravencoes":78,lomp:79,lomp_organica_mp:80,lsa:81,lsa_sociedades_acoes:82,"lei-sa":83,lcsf:84,lcsf_crimes_sistema_financeiro:85,"lei-crimes-financeiro":86,lppp:87,lppp_parcerias_publico_privadas:88,"lei-ppp":89,lhd:90,lhd_habeas_data:91,"lei-habeas-data":92,lalp:93,lalp_alienacao_parental:94,lalim:95,lalim_alimentos:96,lcade:97,lcade_antitruste:98,lci:99,lci_crimes_informaticos:100,lotcu:101,lotcu_organica_tcu:102,lbps:103,lbps_beneficios_previdencia:104,"lei-beneficios":105,lcss:106,lcss_custeio_seguridade:107,"lei-custeio":108,loas:109,loas_assistencia_social:110,"lei-mediacao":111,"lei-prisao-temporaria":112,"lei-pacote-anticrime":113,ca:114,cbt:115,cpi:116,cba:117,cba_codigo_brasileiro_aeronautica:118,lep:119,lep_execucao_penal:120,laa:121,laa_abuso_autoridade:122,lit:123,lit_interceptacao_telefonica:124,lch:125,lch_crimes_hediondos:126,lca:127,lca_crimes_ambientais:128,lpaf:129,lpaf_processo_administrativo:130,ldb:131,ldb_diretrizes_educacao:132,lda:133,lda_direitos_autorais:134,lace:135,lace_anticorrupcao:136,lcon:137,lcon_concessoes:138,lmi:139,lmi_mandado_injuncao:140,lpp:141,lpp_partidos_politicos:142,lele:143,lele_eleicoes:144,lfl:145,lfl_ficha_limpa:146,lsus:147,lsus_sistema_unico_saude:148,lle:149,lle_liberdade_economica:150,lmls:151,lmls_marco_legal_startups:152,"lei-crimes-tributario":153,"lei-execucao-fiscal":154}
C.cTO=new A.a2(C.d9q,["cflorestal","cflorestal","cflorestal","emus","emus","estatuto-migracao","estatuto-migracao","estatuto-migracao","lei-maria-penha","lei-maria-penha","lei-maria-penha","lei-drogas","lei-drogas","lei-drogas","lei-organizacoes-criminosas","lei-organizacoes-criminosas","lei-organizacoes-criminosas","lei-improbidade","lei-improbidade","lei-improbidade","lei-licitacoes","lei-licitacoes","lei-licitacoes","lei-mandado-seguranca","lei-mandado-seguranca","lei-mandado-seguranca","lei-acao-civil-publica","lei-acao-civil-publica","lei-acao-civil-publica","lei-juizados-especiais","lei-juizados-especiais","lei-juizados-especiais","lei-lgpd","lei-lgpd","lei-lgpd","lei-marco-civil","lei-marco-civil","lei-marco-civil","lei-falencia","lei-falencia","lei-falencia","lei-arbitragem","lei-arbitragem","lei-arbitragem","lei-inquilinato","lei-inquilinato","lei-inquilinato","lei-registros-publicos","lei-registros-publicos","lei-registros-publicos","lc-loman","lc-loman","lc-loman","lei-antiterrorismo","lei-antiterrorismo","lei-antiterrorismo","lei-lindb","lei-lindb","lei-lindb","lei-tortura","lei-tortura","lei-tortura","lrac","lrac","lei-lavagem-dinheiro","lei-lavagem-dinheiro","lei-lavagem-dinheiro","lei-lrf","lei-lrf","lei-lrf","lei-acesso-informacao","lei-acesso-informacao","lei-acesso-informacao","lei-acao-popular","lei-acao-popular","lei-acao-popular","lei-contravencoes","lei-contravencoes","lei-contravencoes","lomp","lomp","lei-sa","lei-sa","lei-sa","lei-crimes-financeiro","lei-crimes-financeiro","lei-crimes-financeiro","lei-ppp","lei-ppp","lei-ppp","lei-habeas-data","lei-habeas-data","lei-habeas-data","lalp","lalp","lalim","lalim","lcade","lcade","lci","lci","lotcu","lotcu","lei-beneficios","lei-beneficios","lei-beneficios","lei-custeio","lei-custeio","lei-custeio","loas","loas","lei-mediacao","lei-prisao-temporaria","lei-pacote-anticrime","ca","cbt","cpi","cba","cba","lei-lep","lei-lep","lei-abuso-autoridade","lei-abuso-autoridade","lei-interceptacao-telefonica","lei-interceptacao-telefonica","lei-crimes-hediondos","lei-crimes-hediondos","lei-crimes-ambientais","lei-crimes-ambientais","lei-processo-administrativo","lei-processo-administrativo","ldb","ldb","lda","lda","lei-anticorrupcao","lei-anticorrupcao","lei-concessoes","lei-concessoes","lmi","lmi","lei-partidos","lei-partidos","lei-eleicoes","lei-eleicoes","lei-ficha-limpa","lei-ficha-limpa","lsus","lsus","lle","lle","lmls","lmls","lei-crimes-tributario","lei-execucao-fiscal"],x.l)
C.d7F={"\xe1":0,"\xe0":1,"\xe2":2,"\xe3":3,"\xe4":4,"\xe9":5,"\xe8":6,"\xea":7,"\xeb":8,"\xed":9,"\xec":10,"\xee":11,"\xef":12,"\xf3":13,"\xf2":14,"\xf4":15,"\xf5":16,"\xf6":17,"\xfa":18,"\xf9":19,"\xfb":20,"\xfc":21,"\xe7":22,"\xf1":23,"\xba":24,"\xb0":25}
C.cU_=new A.a2(C.d7F,["a","a","a","a","a","e","e","e","e","i","i","i","i","o","o","o","o","o","u","u","u","u","c","n","",""],x.l)
C.d7T={cp:0,cp_codigo_penal:1,"codigo-penal":2,cpp:3,cpp_codigo_processo_penal:4,"codigo-processo-penal":5,cc:6,cc_codigo_civil:7,"codigo-civil":8,cpc:9,cpc_codigo_processo_civil:10,"codigo-processo-civil":11,clt:12,clt_consolidacao_leis_trabalho:13,ctb:14,ctb_codigo_transito_brasileiro:15,cdc:16,cdc_codigo_defesa_consumidor:17,"codigo-defesa-consumidor":18,ce:19,ce_codigo_eleitoral:20,"codigo-eleitoral":21,cpm:22,cpm_codigo_penal_militar:23,"codigo-penal-militar":24,cppm:25,cppm_codigo_processo_penal_militar:26,"codigo-processo-penal-militar":27,ctn:28,ctn_codigo_tributario_nacional:29,"codigo-tributario-nacional":30}
C.cUU=new A.a2(C.d7T,["cp","cp","cp","cpp","cpp","cpp","cc","cc","cc","cpc","cpc","cpc","clt","clt","ctb","ctb","cdc","cdc","cdc","ce","ce","ce","cpm","cpm","cpm","cppm","cppm","cppm","ctn","ctn","ctn"],x.l)
C.d5S={"\xe1":0,"\xe0":1,"\xe2":2,"\xe3":3,"\xe4":4,"\xe9":5,"\xe8":6,"\xea":7,"\xeb":8,"\xed":9,"\xec":10,"\xee":11,"\xf3":12,"\xf2":13,"\xf4":14,"\xf5":15,"\xf6":16,"\xfa":17,"\xf9":18,"\xfb":19,"\xe7":20,"\xf1":21}
C.cVr=new A.a2(C.d5S,["a","a","a","a","a","e","e","e","e","i","i","i","o","o","o","o","o","u","u","u","c","n"],x.l)
C.d62={amarelo:0,verde:1,azul:2,rosa:3,laranja:4,busca:5,"busca-atual":6}
C.aV2=new A.F(0.30196078431372547,0.5254901960784314,0.9372549019607843,0.6745098039215687,D.p)
C.aTf=new A.F(0.30196078431372547,0.5764705882352941,0.7725490196078432,0.9921568627450981,D.p)
C.aT2=new A.F(0.30196078431372547,0.9764705882352941,0.6588235294117647,0.8313725490196079,D.p)
C.aSo=new A.F(0.30196078431372547,0.9921568627450981,0.7294117647058823,0.4549019607843137,D.p)
C.aRY=new A.F(0.4,0.2196078431372549,0.7411764705882353,0.9725490196078431,D.p)
C.aVP=new A.F(0.8,0.9607843137254902,0.6196078431372549,0.043137254901960784,D.p)
C.mx=new A.a2(C.d62,[C.Lw,C.aV2,C.aTf,C.aT2,C.aSo,C.aRY,C.aVP],A.K("a2<c,F>"))
C.d7t={"\xe1":0,"\xe0":1,"\xe2":2,"\xe3":3,"\xe4":4,"\xe9":5,"\xe8":6,"\xea":7,"\xeb":8,"\xed":9,"\xec":10,"\xee":11,"\xef":12,"\xf3":13,"\xf2":14,"\xf4":15,"\xf5":16,"\xf6":17,"\xfa":18,"\xf9":19,"\xfb":20,"\xfc":21,"\xe7":22,"\xf1":23,"\xba":24,"\xaa":25}
C.cXV=new A.a2(C.d7t,["a","a","a","a","a","e","e","e","e","i","i","i","i","o","o","o","o","o","u","u","u","u","c","n","o","a"],x.l)
C.ba6=new B.I5("Lei anterior + conduta definida = crime\nLei anterior + pena prevista = pena","Se falta uma das duas, a conta n\xe3o fecha e n\xe3o h\xe1 puni\xe7\xe3o. As duas travas precisam estar de p\xe9 ao mesmo tempo.",Y.a5s)
C.ba7=new B.I5("Crime apagado = puni\xe7\xe3o encerrada\nLei nova melhor + fato anterior = regra melhor","Se a lei nova ajuda, ela alcan\xe7a o fato anterior. Senten\xe7a final n\xe3o bloqueia quem \xe9 favorecido.",Y.ael)
C.ba5=new B.I5("Lei tempor\xe1ria ou excepcional + fato na vig\xeancia = lei se aplica\nFato depois do fim = lei n\xe3o alcan\xe7a","A lei tempor\xe1ria ou excepcional continua valendo para o fato praticado enquanto ela existia, mesmo com julgamento depois do fim.",Y.acr)
C.ba8=new B.I5("A\xe7\xe3o ou omiss\xe3o = tempo do crime\nResultado depois \u2260 tempo do crime","Quem decide o tempo do crime \xe9 a conduta. O efeito pode vir depois, sem trocar o dia que a lei considera.",Y.aeE)
C.ba9=new B.I5("Territ\xf3rio nacional + crime = lei brasileira\nExtens\xe3o brasileira + crime = lei brasileira\nEstrangeiro privado aqui + crime = lei brasileira","S\xe3o tr\xeas portas de entrada para a lei brasileira. Basta uma delas estar aberta para este artigo chamar a lei brasileira.",Y.a4Z)
C.akT=new A.dy([1,C.ba6,2,C.ba7,3,C.ba5,4,C.ba8,5,C.ba9],A.K("dy<o,I5>"))
C.d1T=new B.bc("N\xe3o h\xe1 crime",C.c2,C.ar,"Sem lei anterior definindo a conduta, ela n\xe3o vira crime. \xc9 a primeira trava do artigo.")
C.d1t=new B.bc("lei anterior",C.ct,C.ar,"A lei precisa existir antes do fato. Anterior \xe9 a palavra que d\xe1 nome ao princ\xedpio da anterioridade.")
C.d2q=new B.bc("que o defina",C.ci,C.bD,"N\xe3o basta existir uma lei qualquer. Ela precisa definir aquela conduta como crime.")
C.d32=new B.bc("N\xe3o h\xe1 pena",C.c2,C.ar,"A segunda trava protege a pena: ningu\xe9m recebe pena que n\xe3o estava prevista antes.")
C.d3V=new B.bc("pr\xe9via comina\xe7\xe3o legal",C.ct,C.ar,"Comina\xe7\xe3o \xe9 a previs\xe3o da pena na lei. Pr\xe9via quer dizer antes do fato, nunca criada depois para punir.")
C.c55=w([C.d1T,C.d1t,C.d2q,C.d32,C.d3V],x.n)
C.d1u=new B.bc("Ningu\xe9m pode ser punido",C.c2,C.ar,"A regra abre proibindo a puni\xe7\xe3o quando a lei nova descriminaliza o fato.")
C.d2s=new B.bc("lei posterior",C.ct,C.ar,"Posterior \xe9 a lei que vem depois do fato. Aqui ela s\xf3 entra para beneficiar, nunca para prejudicar.")
C.d35=new B.bc("deixa de considerar crime",C.ci,C.ar,"\xc9 a descriminaliza\xe7\xe3o: o fato continua tendo acontecido, mas a lei nova tira dele o car\xe1ter de crime.")
C.d3f=new B.bc("cessando",C.lO,C.bD,"Cessando quer dizer parando. A execu\xe7\xe3o da pena n\xe3o continua depois da descriminaliza\xe7\xe3o.")
C.d2y=new B.bc("execu\xe7\xe3o e os efeitos penais da senten\xe7a condenat\xf3ria",C.lO,C.ar,"N\xe3o para s\xf3 a pena em curso. Os efeitos penais da condena\xe7\xe3o tamb\xe9m cessam.")
C.d3k=new B.bc("de qualquer modo favorecer o agente",C.ci,C.ar,"\xc9 a lei penal mais ben\xe9fica. Se a lei posterior favorece a pessoa, ela volta para alcan\xe7ar o fato anterior.")
C.d42=new B.bc("aplica-se aos fatos anteriores",C.c2,C.ar,"Esta \xe9 a retroatividade ben\xe9fica: a lei nova anda para tr\xe1s no tempo porque ajuda o agente.")
C.d2u=new B.bc("ainda que decididos por senten\xe7a condenat\xf3ria transitada em julgado",C.es,C.ar,"Mesmo com o processo encerrado e a senten\xe7a definitiva, a lei mais ben\xe9fica ainda alcan\xe7a a pessoa.")
C.c2D=w([C.d1u,C.d2s,C.d35,C.d3f,C.d2y,C.d3k,C.d42,C.d2u],x.n)
C.d1H=new B.bc("lei excepcional ou tempor\xe1ria",C.ct,C.ar,"Lei tempor\xe1ria tem prazo marcado. Lei excepcional nasce para uma situa\xe7\xe3o anormal e vale enquanto ela durar.")
C.d3z=new B.bc("embora decorrido o per\xedodo de sua dura\xe7\xe3o",C.ci,C.bD,"O prazo acabou, mas isso n\xe3o apaga o crime praticado enquanto a lei tempor\xe1ria estava valendo.")
C.d2o=new B.bc("cessadas as circunst\xe2ncias que a determinaram",C.ci,C.bD,"A situa\xe7\xe3o excepcional terminou, mas a lei dela continua alcan\xe7ando o fato daquele per\xedodo.")
C.d2P=new B.bc("aplica-se ao fato praticado durante sua vig\xeancia",C.c2,C.ar,"\xc9 a ultratividade: a lei continua produzindo efeito depois de sair de cena, s\xf3 para o fato do tempo dela.")
C.d1U=new B.bc("durante sua vig\xeancia",C.es,C.ar,"O limite da ultratividade est\xe1 aqui. Fato fora do per\xedodo de vig\xeancia n\xe3o entra nesta regra.")
C.caP=w([C.d1H,C.d3z,C.d2o,C.d2P,C.d1U],x.n)
C.d2m=new B.bc("Considera-se praticado o crime",C.c2,C.ar,"O artigo n\xe3o pergunta quando o dano apareceu. Ele manda considerar o crime praticado num momento certo.")
C.d4_=new B.bc("momento da a\xe7\xe3o ou omiss\xe3o",C.ct,C.ar,"\xc9 a teoria da atividade: vale quando a pessoa agiu ou deixou de agir, e \xe9 essa data que escolhe a lei do tempo do crime.")
C.d3C=new B.bc("ainda que outro seja o momento do resultado",C.eQ,C.ar,"Resultado depois n\xe3o muda o tempo do crime. A banca troca a\xe7\xe3o por resultado para confundir, e este trecho fecha essa troca.")
C.cBX=w([C.d2m,C.d4_,C.d3C],x.n)
C.d1P=new B.bc("Aplica-se a lei brasileira",C.c2,C.ar,"\xc9 a territorialidade: crime no Brasil, em regra, responde pela lei brasileira.")
C.d17=new B.bc("sem preju\xedzo de conven\xe7\xf5es, tratados e regras de direito internacional",C.eQ,C.bD,"A regra brasileira n\xe3o apaga compromisso internacional. Tratado e regra de direito internacional continuam valendo ao lado dela.")
C.d3A=new B.bc("crime cometido no territ\xf3rio nacional",C.ci,C.ar,"A condi\xe7\xe3o do caput \xe9 o lugar: o crime foi cometido dentro do territ\xf3rio nacional.")
C.d2S=new B.bc("extens\xe3o do territ\xf3rio nacional",C.ct,C.ar,"O par\xe1grafo primeiro finge, para o Direito Penal, que certos navios e aeronaves s\xe3o peda\xe7o do Brasil.")
C.d1I=new B.bc("embarca\xe7\xf5es e aeronaves brasileiras, de natureza p\xfablica ou a servi\xe7o do governo brasileiro",C.ci,C.bD,"Navio ou aeronave brasileira p\xfablica, ou trabalhando para o governo brasileiro, entra na extens\xe3o sem depender do lugar.")
C.d2k=new B.bc("onde quer que se encontrem",C.es,C.ar,"Este \xe9 o alcance mais largo do artigo: estando a servi\xe7o p\xfablico brasileiro, o lugar do mundo n\xe3o tira a lei brasileira.")
C.d3l=new B.bc("mercantes ou de propriedade privada",C.ci,C.bD,"Sendo brasileira particular, a extens\xe3o fica mais curta e depende de onde a aeronave ou a embarca\xe7\xe3o est\xe1.")
C.d3q=new B.bc("espa\xe7o a\xe9reo correspondente ou em alto-mar",C.ci,C.ar,"A leitura \xe9 respectivamente: aeronave no espa\xe7o a\xe9reo correspondente e embarca\xe7\xe3o em alto-mar.")
C.d3w=new B.bc("tamb\xe9m aplic\xe1vel a lei brasileira",C.c2,C.bD,"O par\xe1grafo segundo amplia de novo: at\xe9 navio e aeronave estrangeiros particulares podem cair na lei brasileira.")
C.d18=new B.bc("aeronaves ou embarca\xe7\xf5es estrangeiras de propriedade privada",C.ci,C.ar,"Aqui o bem \xe9 estrangeiro e particular. O que traz a lei brasileira \xe9 ele estar dentro do espa\xe7o do Brasil.")
C.d16=new B.bc("pouso no territ\xf3rio nacional ou em v\xf4o no espa\xe7o a\xe9reo correspondente",C.ci,C.bD,"Para a aeronave estrangeira particular, vale pousada no Brasil ou voando no espa\xe7o a\xe9reo brasileiro.")
C.d3t=new B.bc("porto ou mar territorial do Brasil",C.ci,C.bD,"Para a embarca\xe7\xe3o estrangeira particular, vale porto brasileiro ou mar territorial do Brasil.")
C.c5E=w([C.d1P,C.d17,C.d3A,C.d2S,C.d1I,C.d2k,C.d3l,C.d3q,C.d3w,C.d18,C.d16,C.d3t],x.n)
C.cYa=new A.dy([1,C.c55,2,C.c2D,3,C.caP,4,C.cBX,5,C.c5E],x.mv)
C.d70={lei_slug:0,lei_nome:1,artigo_numero:2,titulo:3,ideia_central:4,complemento:5,explicacao:6,exemplo:7,pegadinhas:8,fonte:9}
C.GL={titulo:0,resumo:1,passos:2,partes:3,contexto:4,termos:5,destaques:6,fluxo:7,tabela:8,ramos:9}
C.c1F=w(["Primeiro passo \xe9 da parte: quem se sente prejudicado entra com a a\xe7\xe3o e diz o que quer. Sem esse pedido, n\xe3o existe processo.","O juiz n\xe3o come\xe7a por conta pr\xf3pria: ele n\xe3o pode abrir uma cobran\xe7a, um div\xf3rcio ou uma indeniza\xe7\xe3o s\xf3 porque soube do problema.","Processo aberto, o juiz toca: ele manda citar a outra parte, organiza os prazos, marca audi\xeancia e decide, sem esperar a parte pedir cada etapa.","Impulso oficial n\xe3o \xe9 o juiz advogar: ele faz o processo andar, mas n\xe3o inventa pedido novo nem decide al\xe9m do que foi pedido.","Exce\xe7\xe3o s\xf3 com lei autorizando: em casos previstos em lei, o juiz pode agir de of\xedcio, por exemplo determinar as provas que faltam para decidir e extinguir o processo abandonado pela parte.","Se a parte abandona: quem come\xe7ou e some por mais de 30 dias, sem dar andamento, pode ver o processo extinto, depois de intimado pessoalmente."],x.s)
C.c98=w(["Art. 2\xba. O processo come\xe7a por iniciativa da parte e se desenvolve por impulso oficial, salvo as exce\xe7\xf5es previstas em lei."],x.s)
C.c57=w(["iniciativa da parte: o primeiro passo de quem entra com a a\xe7\xe3o e diz ao juiz o que quer.","impulso oficial: o juiz fazendo o processo j\xe1 aberto andar etapa por etapa, sem esperar pedido a cada movimento.","de of\xedcio: o juiz agindo por iniciativa pr\xf3pria, sem pedido da parte, s\xf3 quando a lei permite.","cita\xe7\xe3o: o chamado oficial para a outra parte saber do processo e se defender."],x.s)
C.crD=w(["iniciativa da parte","impulso oficial","exce\xe7\xe3o s\xf3 com lei"],x.s)
C.ciy=w(["A parte entra com a a\xe7\xe3o e diz o que quer","O juiz manda citar a outra parte","Audi\xeancia, provas e prazos andam por impulso oficial","O juiz decide dentro do que foi pedido"],x.s)
C.bZ={titulo:0,colunas:1,linhas:2}
C.cML=w(["Momento","Quem age"],x.s)
C.cBe=w(["Come\xe7o do processo","A parte, com o pedido"],x.s)
C.cuC=w(["Andamento das etapas","O juiz, por impulso oficial"],x.s)
C.chP=w(["Agir sem pedido","S\xf3 com lei autorizando"],x.s)
C.cd_=w([C.cBe,C.cuC,C.chP],x.E)
C.cYs=new A.a2(C.bZ,["Quem faz o qu\xea",C.cML,C.cd_],x.M)
C.bI={titulo:0,itens:1,nota:2}
C.cwt=w(["A parte prejudicada entra com a a\xe7\xe3o.","Ela diz quem deve, o que aconteceu e o que quer."],x.s)
C.cX7=new A.a2(C.bI,["Quem come\xe7a",C.cwt,"Sem pedido, sem processo."],x.M)
C.cyX=w(["O juiz manda citar e organiza as etapas.","Audi\xeancia, provas e decis\xe3o andam por impulso oficial."],x.s)
C.cWz=new A.a2(C.bI,["Quem toca",C.cyX,"A parte n\xe3o precisa pedir cada movimento."],x.M)
C.coJ=w(["S\xf3 quando a lei autoriza o juiz age de of\xedcio.","Exemplo: determinar prova que falta e extinguir processo abandonado."],x.s)
C.cWx=new A.a2(C.bI,["Exce\xe7\xe3o da lei",C.coJ,"Exce\xe7\xe3o n\xe3o vira regra."],x.M)
C.cyb=w([C.cX7,C.cWz,C.cWx],x.J)
C.d_s=new A.a2(C.GL,["Entenda o art. 2: quem pede come\xe7a, o juiz toca o processo","O processo s\xf3 nasce quando a parte pede. Depois de nascer, quem faz ele andar \xe9 o juiz, por impulso oficial, salvo as exce\xe7\xf5es que a lei prev\xea.",C.c1F,C.c98,y.d,C.c57,C.crD,C.ciy,C.cYs,C.cyb],x.M)
C.GN={titulo:0,texto:1,destaques:2,fluxo:3,tabela:4}
C.clc=w(["Marina d\xe1 o primeiro passo","juiz toca as etapas","decis\xe3o dentro do pedido"],x.s)
C.ceY=w(["Marina entra com a a\xe7\xe3o pedindo R$ 8.400","O juiz manda citar Paulo","Audi\xeancia e provas andam sem ela pedir cada etapa","Decis\xe3o dentro do pedido, ou extin\xe7\xe3o se ela abandonar"],x.s)
C.cQg=w(["Parte","Papel no caso"],x.s)
C.cfA=w(["Marina","Come\xe7a o processo com o pedido"],x.s)
C.cdN=w(["Paulo","Se defende depois da cita\xe7\xe3o"],x.s)
C.ch8=w(["Juiz","Toca as etapas e decide"],x.s)
C.cuu=w([C.cfA,C.cdN,C.ch8],x.E)
C.cYl=new A.a2(C.bZ,["No caso da Marina",C.cQg,C.cuu],x.M)
C.cZy=new A.a2(C.GN,["Marina cobra o conserto do carro","Marina pagou R$ 8.400 para a oficina de Paulo consertar o carro, o carro voltou com o mesmo defeito e Paulo se recusou a refazer o servi\xe7o ou devolver o dinheiro. Marina entra com a a\xe7\xe3o pedindo os R$ 8.400 de volta. \xc9 ela quem d\xe1 o primeiro passo: o juiz n\xe3o poderia abrir essa cobran\xe7a sozinho s\xf3 porque ouviu falar do caso. Com o processo aberto, o juiz manda citar Paulo, marca a audi\xeancia e organiza as provas sem Marina precisar pedir cada etapa. No fim, ele decide dentro do que Marina pediu. Se Marina sumisse por mais de 30 dias sem dar andamento, depois de intimada pessoalmente, o juiz poderia extinguir o processo por abandono, uma das exce\xe7\xf5es previstas em lei.",C.clc,C.ceY,C.cYl],x.M)
C.cJx=w(["Pergunta: o juiz pode abrir um processo sozinho porque soube de uma injusti\xe7a? Resposta: n\xe3o. Quem come\xe7a \xe9 a parte. Exce\xe7\xe3o s\xf3 quando a lei autoriza expressamente.","Pergunta: impulso oficial quer dizer que o juiz advoga para um lado? Resposta: n\xe3o. Ele faz o processo andar, mas continua imparcial e decide s\xf3 dentro do que foi pedido.","Pergunta: depois de entrar com a a\xe7\xe3o, a parte precisa pedir cada etapa? Resposta: n\xe3o. O processo se desenvolve por impulso oficial, o juiz toca as etapas.","Pergunta: se a parte abandonar o processo, ele fica parado para sempre? Resposta: n\xe3o. Abandono por mais de 30 dias, com intima\xe7\xe3o pessoal, pode levar \xe0 extin\xe7\xe3o do processo.","Pergunta: a exce\xe7\xe3o prevista em lei deixa o juiz fazer qualquer coisa de of\xedcio? Resposta: n\xe3o. S\xf3 o ato que a lei autoriza, como determinar prova necess\xe1ria e extinguir processo abandonado."],x.s)
C.cZb=new A.a2(C.d70,["cpc","C\xf3digo de Processo Civil","2","Quem pede come\xe7a, o juiz toca o processo","Quem quer o processo \xe9 que d\xe1 o primeiro passo. Depois que ele nasce, o juiz faz o processo andar sozinho, etapa por etapa.","O juiz n\xe3o inventa processo por conta pr\xf3pria para cobrar, separar ou punir algu\xe9m. Mas, com o processo j\xe1 aberto, ele n\xe3o fica esperando a parte pedir cada movimento: ele manda citar, marca audi\xeancia, decide os pedidos e empurra o caso at\xe9 o fim. S\xf3 nos casos em que a pr\xf3pria lei autoriza \xe9 que o juiz pode come\xe7ar ou agir sem pedido da parte.",C.d_s,C.cZy,C.cJx,"metodo_leigo_piloto_cpc_art2_mason_2026_12_20"],x.M)
C.d61={amarelo:0,verde:1,azul:2,rosa:3,laranja:4}
C.QH=new A.a2(C.d61,["rgba(253, 230, 138, 0.30)","rgba(134, 239, 172, 0.30)","rgba(147, 197, 253, 0.30)","rgba(249, 168, 212, 0.30)","rgba(253, 186, 116, 0.30)"],x.l)
C.dZ={titulo:0,ideia_central:1,complemento:2,explicacao:3,exemplo:4,pegadinhas:5,fonte:6}
C.fQ={titulo:0,resumo:1,passos:2,partes:3,contexto:4,termos:5,ramos:6,destaques:7,fluxo:8,tabela:9}
C.cjM=w(["Jurisdi\xe7\xe3o \xe9 poder de julgar: dizer quem tem raz\xe3o na briga civil e mandar cumprir o que foi decidido.","Ju\xedzes exercem em primeiro grau: \xe9 o juiz da vara que recebe a a\xe7\xe3o, ouve as partes, colhe a prova e sentencia.","Tribunais tamb\xe9m exercem: julgam recursos contra as decis\xf5es dos ju\xedzes e as causas que a lei entrega direto a eles.","Em todo o territ\xf3rio nacional: o poder de julgar cobre o pa\xeds inteiro, sem buraco onde a jurisdi\xe7\xe3o civil n\xe3o chegue.","Conforme o CPC: o exerc\xedcio segue as disposi\xe7\xf5es do C\xf3digo, compet\xeancia de cada ju\xedzo, procedimento e limites da decis\xe3o.","N\xe3o \xe9 poder solto: juiz e tribunal julgam dentro das regras, e a decis\xe3o fora delas pode ser corrigida pelo recurso."],x.s)
C.ch1=w(["Art. 16. A jurisdi\xe7\xe3o civil \xe9 exercida pelos ju\xedzes e pelos tribunais em todo o territ\xf3rio nacional, conforme as disposi\xe7\xf5es deste C\xf3digo."],x.s)
C.c25=w(["jurisdi\xe7\xe3o: o poder de julgar e mandar cumprir a decis\xe3o no caso concreto.","juiz: o julgador de primeiro grau, que recebe a a\xe7\xe3o e sentencia na vara.","tribunal: o \xf3rg\xe3o colegiado que julga recursos e causas pr\xf3prias, como o tribunal de justi\xe7a do estado.","territ\xf3rio nacional: todo o espa\xe7o do pa\xeds, onde a jurisdi\xe7\xe3o civil brasileira alcan\xe7a."],x.s)
C.cEu=w(["Ju\xedzes, em primeiro grau.","Tribunais, nos recursos e causas pr\xf3prias.","Sempre conforme o CPC."],x.s)
C.cWL=new A.a2(C.bI,["Quem exerce",C.cEu,"Dois andares do mesmo poder de julgar."],x.M)
C.c7_=w(["Em todo o territ\xf3rio nacional.","Capital e cidade pequena do interior.","Sem buraco de jurisdi\xe7\xe3o."],x.s)
C.cWw=new A.a2(C.bI,["Onde exerce",C.c7_,"O pa\xeds inteiro coberto."],x.M)
C.cfc=w(["Compet\xeancia de cada ju\xedzo respeitada.","Procedimento do C\xf3digo seguido.","Decis\xe3o fora da regra cabe recurso."],x.s)
C.cWO=new A.a2(C.bI,["Como exerce",C.cfc,"Poder com regra, n\xe3o vontade solta."],x.M)
C.chz=w([C.cWL,C.cWw,C.cWO],x.J)
C.cDA=w(["ju\xedzes e tribunais","todo o territ\xf3rio nacional","conforme o CPC"],x.s)
C.cHF=w(["Surge uma briga civil em qualquer cidade","O juiz local exerce a jurisdi\xe7\xe3o","Quem perde pode recorrer ao tribunal","A decis\xe3o \xe9 cumprida no territ\xf3rio nacional"],x.s)
C.cjB=w(["Quem","O que faz"],x.s)
C.cL4=w(["Juiz","Recebe a a\xe7\xe3o e sentencia"],x.s)
C.cKH=w(["Tribunal","Julga recursos e causas pr\xf3prias"],x.s)
C.cvW=w(["Os dois","Exercem conforme o CPC"],x.s)
C.ca7=w([C.cL4,C.cKH,C.cvW],x.E)
C.cYU=new A.a2(C.bZ,["Juiz e tribunal",C.cjB,C.ca7],x.M)
C.cUg=new A.a2(C.fQ,["Entenda o art. 16: jurisdi\xe7\xe3o civil em todo o territ\xf3rio","A jurisdi\xe7\xe3o civil \xe9 exercida pelos ju\xedzes e pelos tribunais em todo o territ\xf3rio nacional, conforme as disposi\xe7\xf5es deste C\xf3digo.",C.cjM,C.ch1,y.p,C.c25,C.chz,C.cDA,C.cHF,C.cYU],x.M)
C.eH={texto:0,titulo:1,destaques:2,fluxo:3,tabela:4}
C.czD=w(["fiado de R$ 26.000","juiz da comarca sentencia","tribunal mant\xe9m a condena\xe7\xe3o"],x.s)
C.cfE=w(["O fazendeiro para de pagar o fiado da mercearia","Seu Ant\xf4nio processa no f\xf3rum da comarca","O juiz condena e o tribunal mant\xe9m no recurso","A penhora alcan\xe7a os bens na fazenda"],x.s)
C.c7R=w(["Etapa","Quem exerceu"],x.s)
C.cl8=w(["A\xe7\xe3o e senten\xe7a","Juiz da comarca"],x.s)
C.c0k=w(["Recurso","Tribunal de justi\xe7a"],x.s)
C.cRe=w(["Penhora na fazenda","Jurisdi\xe7\xe3o cumprindo a decis\xe3o"],x.s)
C.crP=w([C.cl8,C.c0k,C.cRe],x.E)
C.cYT=new A.a2(C.bZ,["No caso do seu Ant\xf4nio",C.c7R,C.crP],x.M)
C.cVk=new A.a2(C.eH,["Seu Ant\xf4nio tem uma mercearia numa cidade pequena do interior e vendeu fiado para um fazendeiro da regi\xe3o, que acumulou R$ 26.000 em compras e parou de pagar. Seu Ant\xf4nio entrou com a a\xe7\xe3o de cobran\xe7a no f\xf3rum da pr\xf3pria comarca, e o juiz local citou o fazendeiro, ouviu as testemunhas da mercearia e sentenciou condenando ao pagamento. O fazendeiro recorreu, e o tribunal de justi\xe7a do estado revisou o caso e manteve a condena\xe7\xe3o. Quando ele tentou dizer que, por morar em fazenda longe da capital, nenhuma decis\xe3o alcan\xe7aria os bens dele, o oficial de justi\xe7a penhorou gado e equipamentos na propriedade para garantir o pagamento. Da cidade pequena ao tribunal, a jurisdi\xe7\xe3o civil foi exercida em todo o territ\xf3rio, conforme o CPC, como o art. 16 estabelece.","Seu Ant\xf4nio cobra o fiado da mercearia",C.czD,C.cfE,C.cYT],x.M)
C.caM=w(["Pergunta: jurisdi\xe7\xe3o civil \xe9 exercida s\xf3 pelos tribunais? Resposta: n\xe3o. Pelos ju\xedzes e pelos tribunais, conforme o CPC.","Pergunta: cidade pequena do interior fica fora da jurisdi\xe7\xe3o civil? Resposta: n\xe3o. Ela \xe9 exercida em todo o territ\xf3rio nacional.","Pergunta: juiz exerce jurisdi\xe7\xe3o do jeito que quiser? Resposta: n\xe3o. Conforme as disposi\xe7\xf5es do CPC, compet\xeancia, procedimento e limites do C\xf3digo.","Pergunta: tribunal s\xf3 revisa decis\xe3o de juiz? Resposta: n\xe3o s\xf3. Ele julga recursos e tamb\xe9m as causas que a lei entrega direto a ele.","Pergunta: jurisdi\xe7\xe3o \xe9 s\xf3 declarar quem tem raz\xe3o? Resposta: n\xe3o. Inclui mandar cumprir a decis\xe3o, com penhora e execu\xe7\xe3o se precisar."],x.s)
C.d_J=new A.a2(C.dZ,["Ju\xedzes e tribunais julgam em todo o Brasil","A jurisdi\xe7\xe3o civil \xe9 exercida pelos ju\xedzes e pelos tribunais em todo o territ\xf3rio nacional, conforme as disposi\xe7\xf5es do CPC.","Jurisdi\xe7\xe3o \xe9 o poder de dizer o direito no caso concreto, julgar a briga e mandar cumprir a decis\xe3o. No civil, esse poder mora nos ju\xedzes, que decidem em primeiro grau, e nos tribunais, que revisam e julgam os recursos e as causas pr\xf3prias. E ele cobre o pa\xeds inteiro: n\xe3o existe peda\xe7o do territ\xf3rio nacional sem jurisdi\xe7\xe3o civil, da capital \xe0 cidade pequena do interior. Conforme o CPC quer dizer que esse exerc\xedcio segue as regras do C\xf3digo, compet\xeancia, procedimento e limites desenhados nele, e n\xe3o a vontade solta de cada julgador.",C.cUg,C.cVk,C.caM,"metodo_leigo_cpc_lote_013_016_2026_12_20"],x.M)
C.ceh=w(["Com exclus\xe3o de qualquer outra: \xe9 compet\xeancia exclusiva, juiz estrangeiro n\xe3o substitui o brasileiro.","Im\xf3veis situados no Brasil: a\xe7\xf5es relativas a esses im\xf3veis s\xe3o conhecidas aqui.","Sucess\xe3o heredit\xe1ria: confirma\xe7\xe3o de testamento particular e invent\xe1rio e partilha de bens situados no Brasil.","Estrangeiro ou morando fora n\xe3o muda: autor da heran\xe7a estrangeiro ou domiciliado fora continua com invent\xe1rio aqui dos bens daqui.","Fim do casamento ou da uni\xe3o: div\xf3rcio, separa\xe7\xe3o judicial ou dissolu\xe7\xe3o de uni\xe3o est\xe1vel partilham os bens do Brasil aqui.","Titular estrangeiro tamb\xe9m n\xe3o muda: a partilha dos bens situados no Brasil \xe9 feita pela autoridade brasileira."],x.s)
C.cnt=w(["Art. 23. Compete \xe0 autoridade judici\xe1ria brasileira, com exclus\xe3o de qualquer outra:","I - conhecer de a\xe7\xf5es relativas a im\xf3veis situados no Brasil;","II - em mat\xe9ria de sucess\xe3o heredit\xe1ria, proceder \xe0 confirma\xe7\xe3o de testamento particular e ao invent\xe1rio e \xe0 partilha de bens situados no Brasil, ainda que o autor da heran\xe7a seja de nacionalidade estrangeira ou tenha domic\xedlio fora do territ\xf3rio nacional;","III - em div\xf3rcio, separa\xe7\xe3o judicial ou dissolu\xe7\xe3o de uni\xe3o est\xe1vel, proceder \xe0 partilha de bens situados no Brasil, ainda que o titular seja de nacionalidade estrangeira ou tenha domic\xedlio fora do territ\xf3rio nacional."],x.s)
C.caY=w(["compet\xeancia exclusiva: s\xf3 aquele juiz pode decidir, com exclus\xe3o de qualquer outro.","sucess\xe3o heredit\xe1ria: a transmiss\xe3o dos bens de quem morreu para os herdeiros.","invent\xe1rio e partilha: levantar os bens da heran\xe7a e dividir entre os herdeiros.","autor da heran\xe7a: a pessoa que morreu e deixou os bens."],x.s)
C.cMc=w(["A\xe7\xe3o sobre im\xf3vel no Brasil.","Conhecimento pelo juiz daqui.","Exclus\xe3o de qualquer outro."],x.s)
C.cWQ=new A.a2(C.bI,["Im\xf3vel aqui",C.cMc,"A terra manda no foro."],x.M)
C.ceD=w(["Testamento particular confirmado aqui.","Invent\xe1rio e partilha dos bens daqui.","Mesmo com autor estrangeiro."],x.s)
C.cWG=new A.a2(C.bI,["Heran\xe7a aqui",C.ceD,"Bens no Brasil, invent\xe1rio no Brasil."],x.M)
C.c0o=w(["Div\xf3rcio, separa\xe7\xe3o ou dissolu\xe7\xe3o.","Bens situados no Brasil.","Mesmo com titular de fora."],x.s)
C.cWA=new A.a2(C.bI,["Partilha aqui",C.c0o,"A divis\xe3o dos bens daqui \xe9 daqui."],x.M)
C.cHO=w([C.cWQ,C.cWG,C.cWA],x.J)
C.cx8=w(["exclus\xe3o de qualquer outra","im\xf3veis situados no Brasil","invent\xe1rio e partilha aqui"],x.s)
C.cHI=w(["Existe im\xf3vel, heran\xe7a ou partilha no Brasil","A mat\xe9ria \xe9 das exclusivas do art. 23","Nenhum juiz estrangeiro decide no lugar","A autoridade brasileira julga e partilha"],x.s)
C.bZX=w(["Mat\xe9ria","Regra"],x.s)
C.cHo=w(["Im\xf3vel no Brasil","A\xe7\xe3o conhecida aqui"],x.s)
C.cPD=w(["Sucess\xe3o com bens aqui","Invent\xe1rio e partilha aqui"],x.s)
C.c5o=w(["Div\xf3rcio ou dissolu\xe7\xe3o","Partilha dos bens daqui aqui"],x.s)
C.c0m=w([C.cHo,C.cPD,C.c5o],x.E)
C.cYv=new A.a2(C.bZ,["Compet\xeancia exclusiva do art. 23",C.bZX,C.c0m],x.M)
C.cUd=new A.a2(C.fQ,["Entenda o art. 23: compet\xeancia exclusiva, sem juiz estrangeiro","Im\xf3vel no Brasil, invent\xe1rio e partilha de bens aqui e partilha no fim do casamento ou da uni\xe3o: s\xf3 a autoridade judici\xe1ria brasileira.",C.ceh,C.cnt,y.o,C.caY,C.cHO,C.cx8,C.cHI,C.cYv],x.M)
C.c6o=w(["pai morava no Canad\xe1","casa em Curitiba","invent\xe1rio s\xf3 no Brasil"],x.s)
C.cCw=w(["O pai morre morando no Canad\xe1","Ele deixa casa e bens no Brasil","O invent\xe1rio dos bens daqui abre aqui","A partilha entrega a casa aos irm\xe3os"],x.s)
C.ab8=w(["Fato","Consequ\xeancia"],x.s)
C.cBP=w(["Pai domiciliado fora","N\xe3o tira a compet\xeancia brasileira"],x.s)
C.c_Q=w(["Casa situada no Brasil","Invent\xe1rio e partilha aqui"],x.s)
C.cP9=w(["Juiz estrangeiro","Exclu\xeddo dessa partilha"],x.s)
C.c5d=w([C.cBP,C.c_Q,C.cP9],x.E)
C.cYG=new A.a2(C.bZ,["No caso da Beatriz",C.ab8,C.c5d],x.M)
C.cVe=new A.a2(C.eH,["Beatriz e o irm\xe3o Rafael perderam o pai, que morava no Canad\xe1 havia vinte anos, mas mantinha uma casa em Curitiba e uma conta com investimentos no Brasil. Um primo sugeriu fazer todo o invent\xe1rio no Canad\xe1, onde o pai morava. Beatriz procurou um advogado e soube que a casa e os bens situados no Brasil entram em invent\xe1rio e partilha perante a autoridade judici\xe1ria brasileira, com exclus\xe3o de qualquer outra, mesmo o pai tendo domic\xedlio fora do pa\xeds. O invent\xe1rio brasileiro levantou a casa de Curitiba, pagou as d\xedvidas e partilhou o restante entre Beatriz e Rafael, sem depender de decis\xe3o canadense sobre os bens daqui.","Beatriz faz o invent\xe1rio da casa de Curitiba",C.c6o,C.cCw,C.cYG],x.M)
C.csL=w(["Pergunta: juiz estrangeiro pode decidir sobre im\xf3vel situado no Brasil? Resposta: n\xe3o. \xc9 compet\xeancia exclusiva da autoridade judici\xe1ria brasileira.","Pergunta: autor da heran\xe7a morando fora leva o invent\xe1rio dos bens do Brasil para fora? Resposta: n\xe3o. Invent\xe1rio e partilha de bens situados aqui s\xe3o feitos aqui.","Pergunta: testamento particular de bens no Brasil \xe9 confirmado onde? Resposta: no Brasil, em mat\xe9ria de sucess\xe3o heredit\xe1ria do inciso II.","Pergunta: div\xf3rcio feito fora partilha os bens situados no Brasil? Resposta: a partilha dos bens daqui compete \xe0 autoridade brasileira, com exclus\xe3o de qualquer outra.","Pergunta: titular estrangeiro muda a partilha dos bens do Brasil? Resposta: n\xe3o. Ainda que estrangeiro ou domiciliado fora, a partilha dos bens daqui \xe9 brasileira."],x.s)
C.d_K=new A.a2(C.dZ,["Im\xf3vel, heran\xe7a e partilha no Brasil: s\xf3 juiz brasileiro","Compete \xe0 autoridade judici\xe1ria brasileira, com exclus\xe3o de qualquer outra, julgar a\xe7\xf5es relativas a im\xf3veis no Brasil, invent\xe1rio e partilha de bens situados aqui e partilha de bens no Brasil em div\xf3rcio, separa\xe7\xe3o ou dissolu\xe7\xe3o de uni\xe3o est\xe1vel.","Exclus\xe3o de qualquer outra \xe9 a for\xe7a do art. 23: nessas mat\xe9rias, nenhum juiz estrangeiro decide no lugar do brasileiro. Im\xf3vel situado no Brasil \xe9 discutido aqui. Sucess\xe3o heredit\xe1ria com bens aqui tem confirma\xe7\xe3o de testamento particular, invent\xe1rio e partilha no Brasil, mesmo que o autor da heran\xe7a seja estrangeiro ou more fora. Div\xf3rcio, separa\xe7\xe3o judicial ou dissolu\xe7\xe3o de uni\xe3o est\xe1vel com bens no Brasil tamb\xe9m tem a partilha feita aqui, ainda que o titular seja estrangeiro ou domiciliado fora.",C.cUd,C.cVe,C.csL,"metodo_leigo_cpc_lote_021_024_2026_12_20"],x.M)
C.GM={contexto:0,partes:1,passos:2,ramos:3,resumo:4,termos:5,titulo:6,destaques:7,fluxo:8,tabela:9}
C.czi=w(["Art. 10. O juiz n\xe3o pode decidir, em grau algum de jurisdi\xe7\xe3o, com base em fundamento a respeito do qual n\xe3o se tenha dado \xe0s partes oportunidade de se manifestar, ainda que se trate de mat\xe9ria sobre a qual deva decidir de of\xedcio."],x.s)
C.cx5=w(["O problema que a regra evita: a pessoa prepara a defesa inteira sobre um assunto e perde por outro motivo, que nunca foi discutido no processo.","Fundamento \xe9 a raz\xe3o de decidir: pode ser um fato, uma prova, uma lei ou uma interpreta\xe7\xe3o que sustenta o resultado da decis\xe3o.","Se o fundamento \xe9 novo, abre a palavra: antes de decidir com base nele, o juiz intima as partes para se manifestarem sobre aquele ponto espec\xedfico.","Mesmo mat\xe9ria de of\xedcio entra na regra: ainda que o juiz possa conhecer da quest\xe3o sozinho, sem pedido, ele n\xe3o pode us\xe1-la de surpresa para decidir.","Vale em qualquer grau: primeiro grau, apela\xe7\xe3o, recurso especial e extraordin\xe1rio, nenhum julgador pode surpreender as partes com fundamento n\xe3o debatido.","Decis\xe3o de surpresa cai: quem perdeu por fundamento nunca discutido pode recorrer e pedir a anula\xe7\xe3o, para o debate acontecer antes da nova decis\xe3o."],x.s)
C.eI={itens:0,nota:1,titulo:2}
C.cPa=w(["Decidir por fundamento nunca debatido.","Surpreender quem preparou outra defesa."],x.s)
C.cXz=new A.a2(C.eI,[C.cPa,"Surpresa n\xe3o \xe9 fundamento v\xe1lido.","O que \xe9 proibido"],x.M)
C.cLT=w(["Mostra o ponto novo \xe0s partes.","Abre prazo para os dois lados falarem.","S\xf3 depois decide usando aquele fundamento."],x.s)
C.cXO=new A.a2(C.eI,[C.cLT,"Debate antes, decis\xe3o depois.","O que o juiz faz"],x.M)
C.chn=w(["Em qualquer grau de jurisdi\xe7\xe3o.","Tamb\xe9m em mat\xe9ria que ele conhece de of\xedcio."],x.s)
C.cXv=new A.a2(C.eI,[C.chn,"Nem tribunal, nem of\xedcio, escapam da regra.","Onde vale"],x.M)
C.c5R=w([C.cXz,C.cXO,C.cXv],x.J)
C.cpD=w(["decis\xe3o de surpresa: decis\xe3o apoiada em fundamento que as partes nunca tiveram chance de discutir.","fundamento: a raz\xe3o que sustenta a decis\xe3o, seja fato, prova, lei ou interpreta\xe7\xe3o.","oportunidade de se manifestar: prazo e meio reais para falar sobre o ponto antes da decis\xe3o.","mat\xe9ria de of\xedcio: quest\xe3o que o juiz pode examinar por iniciativa pr\xf3pria, sem pedido das partes.","grau de jurisdi\xe7\xe3o: cada n\xedvel de julgamento, do juiz de primeiro grau aos tribunais superiores."],x.s)
C.ciR=w(["nada de surpresa","fundamento novo abre a palavra","vale em qualquer grau"],x.s)
C.c3u=w(["O juiz enxerga um fundamento novo","Intima os dois lados sobre esse ponto","As partes se manifestam e provam","S\xf3 depois ele decide com esse fundamento"],x.s)
C.a90=w(["Ponto","Regra"],x.s)
C.c3l=w(["Fundamento nunca debatido","N\xe3o pode sustentar a decis\xe3o"],x.s)
C.cIx=w(["Mat\xe9ria de of\xedcio","Tamb\xe9m exige debate antes"],x.s)
C.c7M=w(["Tribunal em recurso","Preso \xe0 mesma proibi\xe7\xe3o"],x.s)
C.cbf=w([C.c3l,C.cIx,C.c7M],x.E)
C.cZ3=new A.a2(C.bZ,["Surpresa proibida",C.a90,C.cbf],x.M)
C.cUY=new A.a2(C.GM,[y.d,C.czi,C.cx5,C.c5R,"Em grau algum de jurisdi\xe7\xe3o o juiz decide com base em fundamento sobre o qual as partes n\xe3o tiveram oportunidade de se manifestar, ainda que seja mat\xe9ria de of\xedcio.",C.cpD,"Entenda o art. 10: fundamento novo, palavra aberta antes",C.ciR,C.c3u,C.cZ3],x.M)
C.cb0=w(["prescri\xe7\xe3o levantada pela ju\xedza","cobran\xe7as por escrito","parcela prescrita separada"],x.s)
C.cae=w(["Roberto e S\xe9rgio discutem os R$ 54.000","A ju\xedza percebe poss\xedvel prescri\xe7\xe3o","Os dois se manifestam sobre o prazo","A senten\xe7a usa a prescri\xe7\xe3o s\xf3 na parcela velha"],x.s)
C.cne=w(["Momento","O que aconteceu"],x.s)
C.cap=w(["Discuss\xe3o inicial","Valores, contrato e recibos"],x.s)
C.cgp=w(["Ponto novo da ju\xedza","Prescri\xe7\xe3o aberta ao debate"],x.s)
C.c5s=w(["Senten\xe7a","Decis\xe3o sem surpresa para ningu\xe9m"],x.s)
C.cNT=w([C.cap,C.cgp,C.c5s],x.E)
C.cYz=new A.a2(C.bZ,["No sal\xe3o do Roberto",C.cne,C.cNT],x.M)
C.cVj=new A.a2(C.eH,["Roberto alugou um sal\xe3o comercial para o inquilino S\xe9rgio e, depois de anos de alugu\xe9is atrasados, entrou com a a\xe7\xe3o cobrando R$ 54.000. Os dois lados discutiram o processo inteiro em torno dos valores: Roberto juntou o contrato e as planilhas, S\xe9rgio apresentou recibos e alegou que parte j\xe1 tinha sido paga em dinheiro. Ao estudar o caso para sentenciar, a ju\xedza percebeu um ponto que ningu\xe9m tinha levantado: parte da d\xedvida era muito antiga e podia estar prescrita, ou seja, velha demais para ser cobrada. Em vez de negar metade do pedido de surpresa na senten\xe7a, ela intimou Roberto e S\xe9rgio para se manifestarem sobre a prescri\xe7\xe3o. Roberto mostrou que tinha cobrado por escrito v\xe1rias vezes, interrompendo o prazo, e S\xe9rgio respondeu com os seus argumentos. S\xf3 depois desse debate a ju\xedza sentenciou, usando a prescri\xe7\xe3o apenas sobre a parcela que de fato estava prescrita. Se o caso subir em apela\xe7\xe3o e o tribunal enxergar outro fundamento novo, ter\xe1 de abrir a palavra aos dois do mesmo jeito, porque a proibi\xe7\xe3o da surpresa vale em qualquer grau.","Roberto responde sobre a prescri\xe7\xe3o antes da senten\xe7a",C.cb0,C.cae,C.cYz],x.M)
C.c2i=w(["Pergunta: se a mat\xe9ria \xe9 de ordem p\xfablica e o juiz pode conhec\xea-la de of\xedcio, ele pode decidir com base nela sem ouvir as partes? Resposta: n\xe3o. A regra alcan\xe7a expressamente a mat\xe9ria sobre a qual o juiz deva decidir de of\xedcio. Conhecer sozinho pode, surpreender n\xe3o.","Pergunta: a proibi\xe7\xe3o vale s\xf3 para o juiz de primeiro grau? Resposta: n\xe3o. Vale em grau algum de jurisdi\xe7\xe3o, incluindo tribunal de apela\xe7\xe3o e tribunais superiores.","Pergunta: basta a parte ter falado genericamente no processo para qualquer fundamento estar liberado? Resposta: n\xe3o. A oportunidade precisa ser sobre aquele fundamento espec\xedfico que vai sustentar a decis\xe3o.","Pergunta: o juiz pode usar fundamento novo se ele beneficiar a parte que n\xe3o foi ouvida? Resposta: a regra manda dar oportunidade de manifesta\xe7\xe3o \xe0s partes sobre o fundamento antes da decis\xe3o, sem transformar a surpresa em caminho normal de julgamento.","Pergunta: decis\xe3o de surpresa \xe9 s\xf3 um defeito pequeno, sem consequ\xeancia? Resposta: n\xe3o. Ela fere o contradit\xf3rio e pode ser anulada, para as partes debaterem o fundamento antes de nova decis\xe3o."],x.s)
C.d_L=new A.a2(C.dZ,["Nada de decis\xe3o de surpresa","O juiz n\xe3o pode decidir usando um fundamento que nenhuma das partes teve chance de discutir. Se ele enxerga um ponto novo no caso, precisa abrir a palavra aos dois lados antes de decidir com base nele.","Vale para qualquer fundamento, inclusive aqueles que o juiz poderia levantar sozinho, sem pedido de ningu\xe9m, como prescri\xe7\xe3o ou falta de uma condi\xe7\xe3o da a\xe7\xe3o. Vale tamb\xe9m em qualquer inst\xe2ncia: juiz de primeiro grau, tribunal e tribunais superiores est\xe3o presos \xe0 mesma proibi\xe7\xe3o. Quem foi pego de surpresa por um fundamento nunca debatido pode pedir a anula\xe7\xe3o da decis\xe3o.",C.cUY,C.cVj,C.c2i,"metodo_leigo_cpc_lote_009_012_2026_12_20"],x.M)
C.cdU=w(["Postular \xe9 pedir ao juiz: entrar com a a\xe7\xe3o, recorrer ou pedir uma provid\xeancia no processo.","Interesse \xe9 precisar do processo: a decis\xe3o tem de ser necess\xe1ria e \xfatil para proteger o direito.","Legitimidade \xe9 ser a pessoa certa: quem pede \xe9 o titular do direito ou quem a lei autoriza, e contra quem deve responder.","Os dois juntos: interesse sem legitimidade n\xe3o basta, e legitimidade sem interesse tamb\xe9m n\xe3o.","Curiosidade n\xe3o \xe9 interesse: querer saber da briga alheia ou fiscalizar por conta pr\xf3pria n\xe3o abre processo.","Sem um dos dois, o processo pode acabar sem m\xe9rito: o juiz reconhece a falta e extingue, sem dizer quem tinha raz\xe3o no fundo."],x.s)
C.cfx=w(["Art. 17. Para postular em ju\xedzo \xe9 necess\xe1rio ter interesse e legitimidade."],x.s)
C.cF_=w(["postular em ju\xedzo: pedir ao Poder Judici\xe1rio, como autor, r\xe9u que se defende ou recorrente.","interesse processual: a necessidade e a utilidade da decis\xe3o para proteger o direito.","legitimidade: ser a pessoa certa da rela\xe7\xe3o, titular do direito ou autorizado pela lei.","m\xe9rito: o fundo da briga, quem tem raz\xe3o sobre o direito discutido."],x.s)
C.cjk=w(["Necessidade da decis\xe3o.","Utilidade do pedido.","Direito travado ou amea\xe7ado."],x.s)
C.cXb=new A.a2(C.bI,["Interesse",C.cjk,"Processo precisa servir para alguma coisa."],x.M)
C.cHR=w(["Pessoa certa para pedir.","Contra a pessoa certa.","Titular ou autorizado pela lei."],x.s)
C.cXn=new A.a2(C.bI,["Legitimidade",C.cHR,"N\xe3o \xe9 qualquer um que entra."],x.M)
C.crs=w(["Curiosidade n\xe3o abre processo.","Briga alheia fica com o dono.","Extin\xe7\xe3o sem julgar o m\xe9rito."],x.s)
C.cWM=new A.a2(C.bI,["Sem um dos dois",C.crs,"A porta fecha na entrada."],x.M)
C.cms=w([C.cXb,C.cXn,C.cWM],x.J)
C.cDM=w(["interesse real","pessoa certa","os dois juntos"],x.s)
C.chR=w(["Surge um direito travado ou amea\xe7ado","A pessoa certa percebe a necessidade","Ela postula em ju\xedzo com interesse","O juiz examina o m\xe9rito da briga"],x.s)
C.cKS=w(["Requisito","Pergunta que responde"],x.s)
C.c94=w(["Interesse","Preciso mesmo do juiz para resolver?"],x.s)
C.c0L=w(["Legitimidade","Sou a pessoa certa para pedir?"],x.s)
C.cA5=w(["Faltando um","Processo pode acabar sem m\xe9rito"],x.s)
C.ce3=w([C.c94,C.c0L,C.cA5],x.E)
C.cYK=new A.a2(C.bZ,["Interesse e legitimidade",C.cKS,C.ce3],x.M)
C.cU9=new A.a2(C.fQ,["Entenda o art. 17: interesse e legitimidade, os dois juntos","Para postular em ju\xedzo \xe9 necess\xe1rio ter interesse e legitimidade.",C.cdU,C.cfx,y.p,C.cF_,C.cms,C.cDM,C.chR,C.cYK],x.M)
C.cip=w(["carro amassado na feira","preju\xedzo de R$ 4.700","vizinho sem legitimidade"],x.s)
C.clY=w(["O motorista bate no carro de Renata e foge","Ele se recusa a pagar o conserto","Renata, dona do carro, entra com a a\xe7\xe3o","O juiz condena o motorista a pagar"],x.s)
C.c4b=w(["Pessoa","Situa\xe7\xe3o"],x.s)
C.c_z=w(["Renata","Interesse e legitimidade, pode postular"],x.s)
C.cQt=w(["Vizinho indignado","Sem legitimidade, n\xe3o pode"],x.s)
C.cBy=w(["Motorista que bateu","R\xe9u certo da cobran\xe7a"],x.s)
C.cxp=w([C.c_z,C.cQt,C.cBy],x.E)
C.cYP=new A.a2(C.bZ,["No caso da Renata",C.c4b,C.cxp],x.M)
C.cVf=new A.a2(C.eH,["Renata estacionou o carro na rua da feira e, ao voltar, encontrou a lateral amassada e um bilhete do motorista que bateu e fugiu, com a placa anotada por um feirante. O conserto ficou em R$ 4.700 e o motorista se recusou a pagar, dizendo que a culpa era do tr\xe2nsito. Renata entrou com a a\xe7\xe3o cobrando o conserto: ela tem interesse, porque sem a decis\xe3o do juiz o preju\xedzo fica no bolso dela, e tem legitimidade, porque o carro amassado \xe9 dela e quem bateu \xe9 o r\xe9u certo. O vizinho de Renata, que achou o caso um absurdo e queria processar o motorista por conta pr\xf3pria, n\xe3o poderia: o dano n\xe3o \xe9 dele, falta legitimidade, por maior que seja a indigna\xe7\xe3o. O juiz julgou o pedido de Renata e condenou o motorista a pagar o conserto, exatamente porque quem postulou tinha interesse e legitimidade, como o art. 17 exige.","Renata cobra o conserto do carro amassado",C.cip,C.clY,C.cYP],x.M)
C.cdl=w(["Pergunta: basta ter interesse para postular em ju\xedzo? Resposta: n\xe3o. O art. 17 exige interesse e legitimidade, os dois juntos.","Pergunta: posso processar quem prejudicou meu vizinho porque achei injusto? Resposta: n\xe3o. Sem ser o titular do direito ou autorizado pela lei, falta legitimidade.","Pergunta: interesse \xe9 s\xf3 vontade de entrar com processo? Resposta: n\xe3o. \xc9 necessidade e utilidade da decis\xe3o para proteger o direito.","Pergunta: faltando legitimidade, o juiz julga o m\xe9rito mesmo assim? Resposta: n\xe3o. O processo pode ser extinto sem resolu\xe7\xe3o do m\xe9rito.","Pergunta: legitimidade vale s\xf3 para o autor? Resposta: n\xe3o. O r\xe9u tamb\xe9m precisa ser a pessoa certa para responder pela rela\xe7\xe3o discutida."],x.s)
C.d_M=new A.a2(C.dZ,["Para entrar no processo, precisa ser o seu caso","Para postular em ju\xedzo \xe9 necess\xe1rio ter interesse e legitimidade: a pessoa precisa de um motivo real para o processo e ser a pessoa certa para pedir aquele direito.","Interesse \xe9 a necessidade e a utilidade do processo: sem a decis\xe3o do juiz, o direito fica travado ou amea\xe7ado, e a decis\xe3o pedida precisa servir para resolver. Legitimidade \xe9 ser o dono da rela\xe7\xe3o discutida: quem sofreu o dano cobra, quem deve responde. Curiosidade, vontade de ajudar sem autoriza\xe7\xe3o ou briga dos outros n\xe3o abrem a porta do processo. Faltando interesse ou legitimidade, o juiz pode extinguir o processo sem julgar o m\xe9rito, porque a a\xe7\xe3o nasceu com a pessoa errada ou sem necessidade.",C.cU9,C.cVf,C.cdl,"metodo_leigo_cpc_lote_017_020_2026_12_20"],x.M)
C.cxj=w(["Tratado como base: a coopera\xe7\xe3o segue o tratado internacional de que o Brasil faz parte.","Devido processo no Estado requerente: o pedido precisa respeitar as garantias de quem pede e de quem \xe9 atingido.","Igualdade de tratamento: nacionais e estrangeiros, residentes ou n\xe3o, acessam a justi\xe7a em igualdade, com assist\xeancia aos necessitados.","Publicidade com sigilo protegido: o processo \xe9 p\xfablico, salvo sigilo previsto na lei brasileira ou na do Estado requerente.","Autoridade central e informa\xe7\xf5es: existe canal oficial para receber e transmitir pedidos, inclusive com transmiss\xe3o espont\xe2nea de informa\xe7\xf5es.","Sem tratado, reciprocidade diplom\xe1tica: a coopera\xe7\xe3o pode se apoiar em reciprocidade, sem exigi-la para homologar senten\xe7a estrangeira e sem ferir normas fundamentais brasileiras."],x.s)
C.cwn=w(["Art. 26. A coopera\xe7\xe3o jur\xeddica internacional ser\xe1 regida por tratado de que o Brasil faz parte e observar\xe1:","I - o respeito \xe0s garantias do devido processo legal no Estado requerente;","II - a igualdade de tratamento entre nacionais e estrangeiros, residentes ou n\xe3o no Brasil, em rela\xe7\xe3o ao acesso \xe0 justi\xe7a e \xe0 tramita\xe7\xe3o dos processos, assegurando-se assist\xeancia judici\xe1ria aos necessitados;","III - a publicidade processual, exceto nas hip\xf3teses de sigilo previstas na legisla\xe7\xe3o brasileira ou na do Estado requerente;","IV - a exist\xeancia de autoridade central para recep\xe7\xe3o e transmiss\xe3o dos pedidos de coopera\xe7\xe3o;","V - a espontaneidade na transmiss\xe3o de informa\xe7\xf5es a autoridades estrangeiras.","\xa7 1\xba Na aus\xeancia de tratado, a coopera\xe7\xe3o jur\xeddica internacional poder\xe1 realizar-se com base em reciprocidade, manifestada por via diplom\xe1tica.","\xa7 2\xba N\xe3o se exigir\xe1 a reciprocidade referida no \xa7 1\xba para homologa\xe7\xe3o de senten\xe7a estrangeira.","\xa7 3\xba Na coopera\xe7\xe3o jur\xeddica internacional n\xe3o ser\xe1 admitida a pr\xe1tica de atos que contrariem ou que produzam resultados incompat\xedveis com as normas fundamentais que regem o Estado brasileiro.","\xa7 4\xba O Minist\xe9rio da Justi\xe7a exercer\xe1 as fun\xe7\xf5es de autoridade central na aus\xeancia de designa\xe7\xe3o espec\xedfica."],x.s)
C.c9D=w(["Estado requerente: o pa\xeds que pede a coopera\xe7\xe3o.","autoridade central: o \xf3rg\xe3o oficial que recebe e transmite os pedidos entre pa\xedses.","reciprocidade: cooperar porque o outro pa\xeds tamb\xe9m coopera em situa\xe7\xe3o parecida.","homologa\xe7\xe3o: reconhecimento de senten\xe7a estrangeira para produzir efeitos no Brasil."],x.s)
C.c4W=w(["Devido processo legal.","Igualdade de tratamento.","Assist\xeancia aos necessitados."],x.s)
C.cWK=new A.a2(C.bI,["As garantias",C.c4W,"Cooperar n\xe3o atropela direitos."],x.M)
C.cmY=w(["Autoridade central recebe.","Autoridade central transmite.","Informa\xe7\xf5es podem ir espontaneamente."],x.s)
C.cX0=new A.a2(C.bI,["O canal",C.cmY,"Pedido tem caminho oficial."],x.M)
C.cQ6=w(["Sem tratado, reciprocidade diplom\xe1tica.","Homologa\xe7\xe3o dispensa reciprocidade.","Normas fundamentais brasileiras travam o ato."],x.s)
C.cWX=new A.a2(C.bI,["Os limites",C.cQ6,"A ponte tem regras e fronteira."],x.M)
C.cHj=w([C.cWK,C.cX0,C.cWX],x.J)
C.cKb=w(["tratado rege a coopera\xe7\xe3o","igualdade de tratamento","autoridade central"],x.s)
C.c0B=w(["Um pa\xeds precisa de ajuda jur\xeddica do Brasil","O tratado ou a reciprocidade abre o caminho","A autoridade central recebe e transmite o pedido","O ato acontece com garantias e limites"],x.s)
C.cOD=w(["Base","Como funciona"],x.s)
C.cia=w(["Com tratado","O tratado de que o Brasil faz parte rege"],x.s)
C.cJC=w(["Sem tratado","Reciprocidade por via diplom\xe1tica"],x.s)
C.cPR=w(["Sem autoridade designada","Minist\xe9rio da Justi\xe7a exerce a fun\xe7\xe3o"],x.s)
C.cjU=w([C.cia,C.cJC,C.cPR],x.E)
C.cYf=new A.a2(C.bZ,["As bases do art. 26",C.cOD,C.cjU],x.M)
C.cUa=new A.a2(C.fQ,["Entenda o art. 26: as regras da ponte jur\xeddica entre pa\xedses","Tratado manda na coopera\xe7\xe3o, com garantias do devido processo, igualdade, publicidade, autoridade central e limite nas normas fundamentais brasileiras.",C.cxj,C.cwn,y.k,C.c9D,C.cHj,C.cKb,C.c0B,C.cYf],x.M)
C.c8f=w(["testemunha mora no Brasil","pedido pela autoridade central","assist\xeancia judici\xe1ria garantida"],x.s)
C.ciS=w(["O processo estrangeiro precisa de testemunha aqui","O pedido chega pela autoridade central","Paulo recebe assist\xeancia e igualdade","A testemunha \xe9 ouvida com garantias"],x.s)
C.cy_=w(["Garantia","Onde aparece"],x.s)
C.c96=w(["Autoridade central","Recebe e transmite o pedido"],x.s)
C.cdG=w(["Igualdade","Brasileiro e estrangeiro no mesmo acesso"],x.s)
C.cMD=w(["Assist\xeancia judici\xe1ria","Paulo necessitado n\xe3o fica sem defesa"],x.s)
C.c0y=w([C.c96,C.cdG,C.cMD],x.E)
C.cYA=new A.a2(C.bZ,["No caso do Paulo",C.cy_,C.c0y],x.M)
C.cVc=new A.a2(C.eH,["Paulo \xe9 brasileiro e responde a um processo no exterior em que uma testemunha importante mora no Brasil. A autoridade estrangeira enviou pedido de coopera\xe7\xe3o para ouvir essa testemunha, e o pedido chegou pela autoridade central brasileira. Paulo, que n\xe3o tinha dinheiro para advogado no Brasil, recebeu assist\xeancia judici\xe1ria e foi tratado em igualdade com um estrangeiro na mesma situa\xe7\xe3o. A audi\xeancia respeitou o devido processo e a publicidade cab\xedvel, sem expor dado protegido por sigilo. A coopera\xe7\xe3o andou pelo canal oficial, exatamente como o art. 26 organiza a ponte entre os pa\xedses.","Paulo recebe assist\xeancia na coopera\xe7\xe3o",C.c8f,C.ciS,C.cYA],x.M)
C.cl_=w(["Pergunta: coopera\xe7\xe3o internacional s\xf3 existe com tratado? Resposta: n\xe3o. Sem tratado, pode se basear em reciprocidade manifestada por via diplom\xe1tica.","Pergunta: homologa\xe7\xe3o de senten\xe7a estrangeira exige reciprocidade? Resposta: n\xe3o. O par\xe1grafo 2\xba dispensa essa exig\xeancia.","Pergunta: estrangeiro n\xe3o residente pode ser tratado pior no acesso \xe0 justi\xe7a? Resposta: n\xe3o. O artigo manda igualdade entre nacionais e estrangeiros, residentes ou n\xe3o.","Pergunta: publicidade da coopera\xe7\xe3o \xe9 absoluta? Resposta: n\xe3o. H\xe1 exce\xe7\xe3o para sigilo previsto na lei brasileira ou na do Estado requerente.","Pergunta: quem \xe9 a autoridade central se ningu\xe9m foi designado? Resposta: o Minist\xe9rio da Justi\xe7a exerce as fun\xe7\xf5es na aus\xeancia de designa\xe7\xe3o espec\xedfica."],x.s)
C.d_N=new A.a2(C.dZ,["Coopera\xe7\xe3o entre pa\xedses com tratado, igualdade e autoridade central","A coopera\xe7\xe3o jur\xeddica internacional \xe9 regida por tratado de que o Brasil faz parte e observa devido processo legal, igualdade de tratamento, publicidade, autoridade central e transmiss\xe3o espont\xe2nea de informa\xe7\xf5es.","Sem tratado, a coopera\xe7\xe3o pode acontecer com base em reciprocidade manifestada por via diplom\xe1tica, mas reciprocidade n\xe3o \xe9 exigida para homologa\xe7\xe3o de senten\xe7a estrangeira. Nenhum ato pode contrariar ou produzir resultado incompat\xedvel com as normas fundamentais do Estado brasileiro. Se n\xe3o houver designa\xe7\xe3o espec\xedfica, o Minist\xe9rio da Justi\xe7a exerce as fun\xe7\xf5es de autoridade central, que recebe e transmite os pedidos.",C.cUa,C.cVc,C.cl_,"metodo_leigo_cpc_lote_025_028_2026_12_20"],x.M)
C.cQO=w(["Regra: direito alheio em nome pr\xf3prio, n\xe3o. Quem pleiteia \xe9 o dono do direito.","Exce\xe7\xe3o autorizada: quando o ordenamento jur\xeddico permite, outra pessoa defende o direito em nome pr\xf3prio.","Isso \xe9 substitui\xe7\xe3o processual: o substituto entra como parte, mas o direito defendido \xe9 do substitu\xeddo.","Exemplos cl\xe1ssicos: sindicato pela categoria e associa\xe7\xe3o pelos associados, nos casos que a lei prev\xea.","O substitu\xeddo pode entrar junto: como assistente litisconsorcial, acompanhando a defesa do direito dele.","Boa inten\xe7\xe3o n\xe3o autoriza: amizade, parentesco ou indigna\xe7\xe3o, sem previs\xe3o no ordenamento, n\xe3o bastam."],x.s)
C.cAb=w(["Art. 18. Ningu\xe9m poder\xe1 pleitear direito alheio em nome pr\xf3prio, salvo quando autorizado pelo ordenamento jur\xeddico.","Par\xe1grafo \xfanico. Havendo substitui\xe7\xe3o processual, o substitu\xeddo poder\xe1 intervir como assistente litisconsorcial."],x.s)
C.bZO=w(["direito alheio: o direito que pertence a outra pessoa.","substitui\xe7\xe3o processual: defender em nome pr\xf3prio, com autoriza\xe7\xe3o da lei, o direito de outra pessoa.","substitu\xeddo: o dono do direito defendido pelo substituto.","assistente litisconsorcial: o substitu\xeddo que entra no processo ao lado do substituto para ajudar na defesa."],x.s)
C.cj2=w(["Direito alheio, dono pleiteia.","Em nome pr\xf3prio, s\xf3 o titular.","Boa inten\xe7\xe3o n\xe3o autoriza."],x.s)
C.cWI=new A.a2(C.bI,["Regra",C.cj2,"O dono decide pelo direito dele."],x.M)
C.cEn=w(["Autoriza\xe7\xe3o do ordenamento jur\xeddico.","Substitui\xe7\xe3o processual.","Sindicato e associa\xe7\xe3o nos casos da lei."],x.s)
C.cX9=new A.a2(C.bI,["Exce\xe7\xe3o",C.cEn,"Exce\xe7\xe3o escrita na lei."],x.M)
C.c_n=w(["Direito continua sendo dele.","Pode intervir no processo.","Entra como assistente litisconsorcial."],x.s)
C.cXi=new A.a2(C.bI,["Substitu\xeddo",C.c_n,"Ele acompanha a pr\xf3pria defesa."],x.M)
C.cvH=w([C.cWI,C.cX9,C.cXi],x.J)
C.cPX=w(["direito alheio n\xe3o","exce\xe7\xe3o com autoriza\xe7\xe3o","substitu\xeddo pode entrar"],x.s)
C.cgx=w(["O direito pertence a outra pessoa","A lei autoriza algu\xe9m a defend\xea-lo","O substituto pleiteia em nome pr\xf3prio","O substitu\xeddo pode entrar como assistente"],x.s)
C.cdb=w(["Situa\xe7\xe3o","Pode pleitear?"],x.s)
C.c48=w(["Amigo indignado, sem lei","N\xe3o, direito alheio"],x.s)
C.ck2=w(["Sindicato pela categoria","Sim, substitui\xe7\xe3o autorizada"],x.s)
C.c2x=w(["Trabalhador substitu\xeddo","Pode entrar como assistente"],x.s)
C.cmm=w([C.c48,C.ck2,C.c2x],x.E)
C.cZ1=new A.a2(C.bZ,["Regra e exce\xe7\xe3o",C.cdb,C.cmm],x.M)
C.cU8=new A.a2(C.fQ,["Entenda o art. 18: direito alheio s\xf3 com autoriza\xe7\xe3o","Ningu\xe9m poder\xe1 pleitear direito alheio em nome pr\xf3prio, salvo quando autorizado pelo ordenamento jur\xeddico. Havendo substitui\xe7\xe3o processual, o substitu\xeddo poder\xe1 intervir como assistente litisconsorcial.",C.cQO,C.cAb,y.p,C.bZO,C.cvH,C.cPX,C.cgx,C.cZ1],x.M)
C.cfY=w(["horas extras cortadas","sindicato autorizado pela lei","Jorge entra como assistente"],x.s)
C.c9S=w(["A f\xe1brica corta as horas extras da categoria","Os trabalhadores t\xeam medo de processar sozinhos","O sindicato pleiteia em nome pr\xf3prio","Jorge interv\xe9m como assistente litisconsorcial"],x.s)
C.c8M=w(["Quem","Papel no processo"],x.s)
C.c2t=w(["Sindicato","Substituto, pleiteia em nome pr\xf3prio"],x.s)
C.cNJ=w(["Jorge e colegas","Substitu\xeddos, donos do direito"],x.s)
C.cqR=w(["Colega sem autoriza\xe7\xe3o","N\xe3o pode pleitear direito alheio"],x.s)
C.cI9=w([C.c2t,C.cNJ,C.cqR],x.E)
C.cYp=new A.a2(C.bZ,["No caso do Jorge",C.c8M,C.cI9],x.M)
C.cVi=new A.a2(C.eH,["A f\xe1brica onde Jorge trabalha cortou as horas extras de toda a categoria sem pagar o que j\xe1 tinha sido trabalhado, e muitos colegas tinham medo de processar sozinhos e perder o emprego. O sindicato da categoria entrou com a a\xe7\xe3o em nome pr\xf3prio cobrando as horas extras de todos os trabalhadores, porque a Constitui\xe7\xe3o e a lei autorizam o sindicato a defender os direitos da categoria: \xe9 substitui\xe7\xe3o processual, o direito \xe9 dos trabalhadores, mas quem pleiteia \xe9 o sindicato. Jorge, um dos substitu\xeddos, pediu para intervir no processo como assistente litisconsorcial, juntando os cart\xf5es de ponto dele e acompanhando as audi\xeancias ao lado do sindicato. Quando um colega de outra f\xe1brica, sem autoriza\xe7\xe3o nenhuma, tentou cobrar em nome pr\xf3prio o direito dos vizinhos de bairro, o juiz n\xe3o aceitou: direito alheio em nome pr\xf3prio s\xf3 com autoriza\xe7\xe3o do ordenamento jur\xeddico, como o art. 18 estabelece.","O sindicato cobra as horas extras da categoria",C.cfY,C.c9S,C.cYp],x.M)
C.cQm=w(["Pergunta: posso pleitear o direito do meu amigo em nome pr\xf3prio porque ele autorizou de boca? Resposta: n\xe3o. A autoriza\xe7\xe3o precisa vir do ordenamento jur\xeddico, n\xe3o da amizade.","Pergunta: na substitui\xe7\xe3o processual, o direito passa a ser do substituto? Resposta: n\xe3o. O direito continua do substitu\xeddo, o substituto s\xf3 defende em nome pr\xf3prio.","Pergunta: o substitu\xeddo fica de fora do processo? Resposta: n\xe3o precisa. Ele pode intervir como assistente litisconsorcial.","Pergunta: sindicato defendendo a categoria \xe9 exemplo de substitui\xe7\xe3o processual? Resposta: sim, \xe9 um dos exemplos cl\xe1ssicos autorizados pelo ordenamento.","Pergunta: assistente litisconsorcial \xe9 o mesmo que testemunha? Resposta: n\xe3o. Ele \xe9 parte ao lado do substituto, defendendo o pr\xf3prio direito, n\xe3o s\xf3 contando o que viu."],x.s)
C.d_O=new A.a2(C.dZ,["Direito dos outros, s\xf3 com autoriza\xe7\xe3o da lei","Ningu\xe9m pode pleitear direito alheio em nome pr\xf3prio, salvo quando autorizado pelo ordenamento jur\xeddico. Havendo substitui\xe7\xe3o processual, o substitu\xeddo pode intervir como assistente litisconsorcial.","A regra protege o dono do direito: s\xf3 ele decide se processa, quando e como. A exce\xe7\xe3o \xe9 a substitui\xe7\xe3o processual, quando a lei autoriza algu\xe9m a defender em nome pr\xf3prio o direito de outra pessoa, como o sindicato defendendo a categoria e a associa\xe7\xe3o defendendo os associados nos casos previstos. Quem substitui \xe9 parte no processo, mas o direito continua sendo do substitu\xeddo, que pode entrar ao lado dele como assistente litisconsorcial para acompanhar e ajudar na defesa do pr\xf3prio direito. Autoriza\xe7\xe3o de boca, amizade ou boa inten\xe7\xe3o n\xe3o substituem a autoriza\xe7\xe3o do ordenamento jur\xeddico.",C.cU8,C.cVi,C.cQm,"metodo_leigo_cpc_lote_017_020_2026_12_20"],x.M)
C.c46=w(["Tr\xeas territ\xf3rios: processos eleitorais, trabalhistas e administrativos podem receber a ajuda do CPC.","Na aus\xeancia de norma: o CPC s\xf3 entra onde a lei pr\xf3pria n\xe3o regulou aquele ponto. Sil\xeancio da lei especial \xe9 a porta de entrada.","Supletiva completa: falta a regra do ponto, o CPC empresta a dele para o processo andar.","Subsidi\xe1ria ajuda: a regra pr\xf3pria existe, mas n\xe3o resolve sozinha, e o CPC ajuda a interpretar e aplicar.","N\xe3o atropela a lei especial: onde a CLT, a lei eleitoral ou a lei administrativa t\xeam regra pr\xf3pria, \xe9 ela que manda.","Reserva, n\xe3o substituto: o CPC \xe9 o plano B do sistema, para nenhum processo ficar sem caminho por falta de regra."],x.s)
C.c9Q=w(["Art. 15. Na aus\xeancia de normas que regulem processos eleitorais, trabalhistas ou administrativos, as disposi\xe7\xf5es deste C\xf3digo lhes ser\xe3o aplicadas supletiva e subsidiariamente."],x.s)
C.cA9=w(["aplica\xe7\xe3o supletiva: completar o que falta na lei pr\xf3pria com a regra do CPC.","aplica\xe7\xe3o subsidi\xe1ria: usar o CPC para ajudar a interpretar e aplicar a regra especial existente.","processo administrativo: o procedimento dentro da Administra\xe7\xe3o P\xfablica, como um recurso contra multa ou benef\xedcio negado.","lei especial: a norma pr\xf3pria daquele processo, como a CLT no trabalhista e o C\xf3digo Eleitoral no eleitoral."],x.s)
C.cen=w(["Processo eleitoral sem regra do ponto.","Processo trabalhista com buraco na CLT.","Processo administrativo sem forma prevista."],x.s)
C.cWH=new A.a2(C.bI,["Onde entra",C.cen,"S\xf3 na aus\xeancia de norma pr\xf3pria."],x.M)
C.cjs=w(["Supletiva, completando o que falta.","Subsidi\xe1ria, ajudando a interpretar.","Sem atropelar a lei especial."],x.s)
C.cWC=new A.a2(C.bI,["Como entra",C.cjs,"Reserva que completa, n\xe3o substitui."],x.M)
C.c33=w(["Regra pr\xf3pria existente continua mandando.","CPC n\xe3o muda prazo da CLT por vontade.","Compatibilidade com o processo especial."],x.s)
C.cWB=new A.a2(C.bI,["Limite",C.c33,"Ajuda s\xf3 onde cabe."],x.M)
C.cjq=w([C.cWH,C.cWC,C.cWB],x.J)
C.clX=w(["na aus\xeancia de regra","supletiva e subsidi\xe1ria","n\xe3o atropela a lei especial"],x.s)
C.ccZ=w(["O processo especial silencia num ponto","N\xe3o h\xe1 norma pr\xf3pria para aquilo","O CPC empresta a regra dele","O processo anda sem atropelar a lei especial"],x.s)
C.c4V=w(["Jeito","O que faz"],x.s)
C.caw=w(["Supletiva","Completa a regra que falta"],x.s)
C.cxx=w(["Subsidi\xe1ria","Ajuda a interpretar a que existe"],x.s)
C.cOA=w(["Lei especial com regra","\xc9 ela que vale, CPC n\xe3o entra"],x.s)
C.cll=w([C.caw,C.cxx,C.cOA],x.E)
C.cYk=new A.a2(C.bZ,["Supletiva e subsidi\xe1ria",C.c4V,C.cll],x.M)
C.cUe=new A.a2(C.fQ,["Entenda o art. 15: o CPC como reserva dos outros processos","Na aus\xeancia de normas que regulem processos eleitorais, trabalhistas ou administrativos, o CPC se aplica supletiva e subsidiariamente.",C.c46,C.c9Q,y.g,C.cA9,C.cjq,C.clX,C.ccZ,C.cYk],x.M)
C.cws=w(["multa da prefeitura","lei municipal sem intima\xe7\xe3o","CPC completando o buraco"],x.s)
C.cfa=w(["S\xf4nia recorre da multa no processo administrativo","A lei municipal n\xe3o regula a intima\xe7\xe3o","A servidora aplica a intima\xe7\xe3o do CPC supletivamente","S\xf4nia se defende a tempo e a multa cai"],x.s)
C.aeP=w(["Ponto","Regra aplicada"],x.s)
C.csk=w(["Prazo do recurso","Lei municipal, regra pr\xf3pria"],x.s)
C.caE=w(["Forma da intima\xe7\xe3o","CPC, de forma supletiva"],x.s)
C.cEN=w(["Resultado","Defesa a tempo, multa anulada"],x.s)
C.cfs=w([C.csk,C.caE,C.cEN],x.E)
C.cYE=new A.a2(C.bZ,["No caso da S\xf4nia",C.aeP,C.cfs],x.M)
C.cV4=new A.a2(C.eH,["S\xf4nia recebeu uma multa da prefeitura por uma placa na fachada da sua papelaria e entrou com recurso no processo administrativo municipal. A lei do munic\xedpio regulava o recurso e o prazo, mas n\xe3o dizia nada sobre como ela seria intimada da decis\xe3o nem sobre o que acontecia se a intima\xe7\xe3o fosse feita para endere\xe7o errado. A servidora que cuidava do caso aplicou, nesse buraco, as regras de intima\xe7\xe3o do CPC, de forma supletiva: intima\xe7\xe3o no endere\xe7o certo, com prazo contado do jeito do C\xf3digo. S\xf4nia foi intimada corretamente, apresentou a defesa a tempo e a multa caiu porque a placa estava regular. O prazo do recurso continuou sendo o da lei municipal, porque ali havia regra pr\xf3pria. O CPC s\xf3 emprestou a regra onde a lei do processo administrativo silenciava, como o art. 15 permite.","S\xf4nia, a multa da placa e a regra emprestada",C.cws,C.cfa,C.cYE],x.M)
C.cp5=w(["Pergunta: o CPC substitui a CLT no processo trabalhista? Resposta: n\xe3o. Ele s\xf3 entra na aus\xeancia de norma trabalhista, de forma supletiva e subsidi\xe1ria.","Pergunta: supletiva e subsidi\xe1ria s\xe3o a mesma coisa? Resposta: n\xe3o. Supletiva completa a regra que falta, subsidi\xe1ria ajuda a interpretar a que existe.","Pergunta: onde a lei eleitoral tem regra pr\xf3pria, o CPC pode trocar por outra? Resposta: n\xe3o. Havendo norma pr\xf3pria, \xe9 ela que vale e o CPC n\xe3o atropela.","Pergunta: processo administrativo tamb\xe9m pode receber regra do CPC? Resposta: sim. O art. 15 cita eleitorais, trabalhistas e administrativos.","Pergunta: o CPC entra mesmo havendo regra especial clara sobre o ponto? Resposta: n\xe3o. A porta de entrada \xe9 a aus\xeancia de norma que regule aquele ponto."],x.s)
C.d_P=new A.a2(C.dZ,["Onde falta regra, o CPC empresta a dele","Na aus\xeancia de normas que regulem processos eleitorais, trabalhistas ou administrativos, as disposi\xe7\xf5es do CPC se aplicam de forma supletiva e subsidi\xe1ria.","Supletiva \xe9 completar o que falta: a lei pr\xf3pria existe, mas n\xe3o cuidou de um ponto, e o CPC preenche o buraco. Subsidi\xe1ria \xe9 ajudar a interpretar e aplicar a regra que existe, quando ela n\xe3o resolve sozinha. O CPC n\xe3o atropela a lei eleitoral, a CLT ou a lei do processo administrativo: onde elas t\xeam regra pr\xf3pria, \xe9 ela que vale. Ele entra como reserva, para o processo n\xe3o ficar sem caminho quando a norma especial silencia, como numa intima\xe7\xe3o, num prazo ou numa forma de prova n\xe3o previstos.",C.cUe,C.cV4,C.cp5,"metodo_leigo_cpc_lote_013_016_2026_12_20"],x.M)
C.c10=w(["Regra da casa: processo civil julgado no Brasil anda pelas normas processuais brasileiras, do primeiro ato at\xe9 o recurso.","Vale com estrangeiro no meio: empresa de outro pa\xeds, contrato assinado fora ou bem no exterior n\xe3o mudam, sozinhos, a regra do processo daqui.","Exce\xe7\xe3o tem endere\xe7o certo: s\xf3 disposi\xe7\xe3o espec\xedfica de tratado, conven\xe7\xe3o ou acordo internacional de que o Brasil seja parte afasta a regra brasileira.","Espec\xedfica quer dizer sobre aquele ponto: o tratado pode cuidar da cita\xe7\xe3o no exterior ou da prova colhida fora, e o resto do processo continua pelo CPC.","Cl\xe1usula do contrato n\xe3o \xe9 tratado: as partes podem escolher muita coisa no neg\xf3cio, mas n\xe3o trocam a lei processual do juiz brasileiro por vontade pr\xf3pria.","Se n\xe3o h\xe1 tratado sobre o ponto, aplica o CPC inteiro, sem importar prazo, forma ou recurso de outro pa\xeds."],x.s)
C.c8m=w(["Art. 13. A jurisdi\xe7\xe3o civil ser\xe1 regida pelas normas processuais brasileiras, ressalvadas as disposi\xe7\xf5es espec\xedficas previstas em tratados, conven\xe7\xf5es ou acordos internacionais de que o Brasil seja parte."],x.s)
C.cBO=w(["jurisdi\xe7\xe3o civil: o poder de julgar as causas civis, exercido pelos ju\xedzes e tribunais brasileiros.","normas processuais brasileiras: as regras de como o processo anda aqui, CPC e leis processuais do Brasil.","tratado, conven\xe7\xe3o ou acordo internacional: compromisso firmado entre pa\xedses, que o Brasil assinou e incorporou.","disposi\xe7\xe3o espec\xedfica: a regra do tratado sobre aquele ponto exato do processo, n\xe3o uma autoriza\xe7\xe3o geral para usar lei estrangeira."],x.s)
C.cz2=w(["Cita\xe7\xe3o, prazos e provas pelo CPC.","Audi\xeancia e recursos pela lei brasileira.","Vale com parte estrangeira no processo."],x.s)
C.cXe=new A.a2(C.bI,["Regra geral",C.cz2,"Quem julga aqui, conduz pela regra daqui."],x.M)
C.clU=w(["Tratado, conven\xe7\xe3o ou acordo internacional.","Brasil precisa ser parte do compromisso.","S\xf3 no ponto espec\xedfico que ele regula."],x.s)
C.cWF=new A.a2(C.bI,["Exce\xe7\xe3o",C.clU,"Exce\xe7\xe3o assinada entre pa\xedses, n\xe3o inventada."],x.M)
C.cn6=w(["Costume ou prazo de outro pa\xeds.","Cl\xe1usula solta escolhendo lei processual estrangeira.","Vontade de uma das partes."],x.s)
C.cXd=new A.a2(C.bI,["N\xe3o afasta",C.cn6,"Contrato n\xe3o vira tratado."],x.M)
C.cfz=w([C.cXe,C.cWF,C.cXd],x.J)
C.c_S=w(["regra brasileira","tratado espec\xedfico afasta","cl\xe1usula n\xe3o \xe9 tratado"],x.s)
C.cam=w(["A causa \xe9 julgada no Brasil","O processo anda pelas normas brasileiras","H\xe1 tratado espec\xedfico sobre um ponto","S\xf3 esse ponto segue o tratado"],x.s)
C.cON=w(["Situa\xe7\xe3o","O que vale"],x.s)
C.c8h=w(["Processo civil no Brasil","Normas processuais brasileiras"],x.s)
C.ceC=w(["Tratado espec\xedfico do Brasil","A disposi\xe7\xe3o do tratado naquele ponto"],x.s)
C.cjp=w(["Cl\xe1usula do contrato","N\xe3o troca a lei do processo"],x.s)
C.cb8=w([C.c8h,C.ceC,C.cjp],x.E)
C.cYM=new A.a2(C.bZ,["Regra e exce\xe7\xe3o",C.cON,C.cb8],x.M)
C.cU0=new A.a2(C.fQ,["Entenda o art. 13: a regra do processo \xe9 a brasileira","A jurisdi\xe7\xe3o civil ser\xe1 regida pelas normas processuais brasileiras, ressalvadas as disposi\xe7\xf5es espec\xedficas de tratados, conven\xe7\xf5es ou acordos internacionais de que o Brasil seja parte.",C.c10,C.c8m,y.g,C.cBO,C.cfz,C.c_S,C.cam,C.cYM],x.M)
C.cNp=w(["m\xe1quinas que n\xe3o chegaram","prazo alem\xe3o recusado","cita\xe7\xe3o por conven\xe7\xe3o"],x.s)
C.c7u=w(["Beatriz paga metade e as m\xe1quinas n\xe3o chegam","Ela processa a fornecedora alem\xe3 no Brasil","A empresa pede a lei processual alem\xe3","O juiz aplica o CPC e cita pela conven\xe7\xe3o"],x.s)
C.coF=w(["Prazos e provas","Normas brasileiras"],x.s)
C.cro=w(["Cita\xe7\xe3o na Alemanha","Conven\xe7\xe3o internacional"],x.s)
C.cou=w(["Contrato assinado fora","N\xe3o muda a regra do processo"],x.s)
C.cEY=w([C.coF,C.cro,C.cou],x.E)
C.cYq=new A.a2(C.bZ,["No caso da Beatriz",C.aeP,C.cEY],x.M)
C.cVd=new A.a2(C.eH,["Beatriz tem uma importadora em S\xe3o Paulo e comprou m\xe1quinas de uma fornecedora alem\xe3, pagando metade adiantada. As m\xe1quinas nunca chegaram e Beatriz processou a empresa alem\xe3 no Brasil, pedindo o dinheiro de volta e o preju\xedzo dos pedidos parados. A fornecedora respondeu dizendo que, como o contrato foi assinado na Alemanha, o processo deveria seguir os prazos e as formas da lei alem\xe3. O juiz n\xe3o aceitou: a causa est\xe1 sendo julgada pela jurisdi\xe7\xe3o civil brasileira, ent\xe3o cita\xe7\xe3o, prazos, provas e recursos seguem as normas processuais brasileiras. Para citar a empresa l\xe1 na Alemanha, o juiz usou o caminho de coopera\xe7\xe3o previsto em conven\xe7\xe3o internacional de que o Brasil \xe9 parte, porque nesse ponto espec\xedfico existe disposi\xe7\xe3o de tratado. O resto do processo inteiro continuou andando pelo CPC, como manda o art. 13.","Beatriz cobra a fornecedora alem\xe3 no Brasil",C.cNp,C.c7u,C.cYq],x.M)
C.cN0=w(["Pergunta: contrato assinado em outro pa\xeds faz o processo brasileiro seguir a lei processual de l\xe1? Resposta: n\xe3o. A jurisdi\xe7\xe3o civil \xe9 regida pelas normas processuais brasileiras.","Pergunta: qualquer tratado afasta o CPC inteiro? Resposta: n\xe3o. S\xf3 a disposi\xe7\xe3o espec\xedfica do tratado sobre aquele ponto, e o Brasil precisa ser parte dele.","Pergunta: as partes podem escolher no contrato a lei processual estrangeira para o juiz brasileiro? Resposta: n\xe3o. Cl\xe1usula do contrato n\xe3o \xe9 tratado e n\xe3o troca a regra do processo daqui.","Pergunta: empresa estrangeira r\xe9 no Brasil recebe prazos diferentes dos da parte brasileira? Resposta: n\xe3o. O processo anda pelas mesmas normas brasileiras para os dois lados.","Pergunta: citar pessoa que mora fora pode seguir conven\xe7\xe3o internacional? Resposta: sim. \xc9 o exemplo cl\xe1ssico da exce\xe7\xe3o do art. 13, disposi\xe7\xe3o espec\xedfica de tratado de que o Brasil \xe9 parte."],x.s)
C.d_Q=new A.a2(C.dZ,["Processo no Brasil segue a regra brasileira","A jurisdi\xe7\xe3o civil brasileira \xe9 regida pelas normas processuais do Brasil. S\xf3 foge disso a disposi\xe7\xe3o espec\xedfica de tratado, conven\xe7\xe3o ou acordo internacional de que o Brasil seja parte.","Isso vale mesmo quando a briga envolve empresa ou pessoa de outro pa\xeds, contrato assinado fora ou dinheiro vindo do exterior. Quem julga aqui dentro conduz o processo pelo CPC e pelas leis processuais brasileiras: cita\xe7\xe3o, prazos, provas, audi\xeancia e recursos seguem a regra da casa. A exce\xe7\xe3o n\xe3o \xe9 qualquer costume estrangeiro nem cl\xe1usula solta do contrato. \xc9 preciso um tratado, conven\xe7\xe3o ou acordo internacional assinado pelo Brasil tratando daquele ponto espec\xedfico, como acontece com a cita\xe7\xe3o de pessoa que mora fora ou com a coopera\xe7\xe3o entre pa\xedses.",C.cU0,C.cVd,C.cN0,"metodo_leigo_cpc_lote_013_016_2026_12_20"],x.M)
C.cy9=w(["Alimentos, primeira porta: o credor, quem deve receber, tem domic\xedlio ou resid\xeancia no Brasil.","Alimentos, segunda porta: o r\xe9u mant\xe9m v\xednculos no Brasil, como bens, renda ou benef\xedcios econ\xf4micos.","Consumo: rela\xe7\xe3o de consumo com consumidor domiciliado ou residente no Brasil \xe9 julgada aqui.","Submiss\xe3o expressa: as partes escrevem no contrato que aceitam a jurisdi\xe7\xe3o brasileira.","Submiss\xe3o t\xe1cita: as partes aceitam pelo comportamento, sem escrever, como o r\xe9u que se defende sem contestar a jurisdi\xe7\xe3o.","O art. 22 soma ao art. 21: s\xe3o portas a mais, n\xe3o substituem as tr\xeas liga\xe7\xf5es anteriores."],x.s)
C.ci6=w(["Art. 22. Compete, ainda, \xe0 autoridade judici\xe1ria brasileira processar e julgar as a\xe7\xf5es:","I - de alimentos, quando:","a) o credor tiver domic\xedlio ou resid\xeancia no Brasil;","b) o r\xe9u mantiver v\xednculos no Brasil, tais como posse ou propriedade de bens, recebimento de renda ou obten\xe7\xe3o de benef\xedcios econ\xf4micos;","II - decorrentes de rela\xe7\xf5es de consumo, quando o consumidor tiver domic\xedlio ou resid\xeancia no Brasil;","III - em que as partes, expressa ou tacitamente, se submeterem \xe0 jurisdi\xe7\xe3o nacional."],x.s)
C.cmW=w(["credor de alimentos: quem tem direito de receber a pens\xe3o, como o filho ou o ex-c\xf4njuge necessitado.","v\xednculos no Brasil: bens, renda ou benef\xedcios econ\xf4micos que o r\xe9u mant\xe9m aqui.","rela\xe7\xe3o de consumo: compra ou servi\xe7o entre consumidor e fornecedor.","submiss\xe3o t\xe1cita: aceita\xe7\xe3o da jurisdi\xe7\xe3o pelo comportamento, sem declara\xe7\xe3o escrita."],x.s)
C.c53=w(["Credor no Brasil.","Ou r\xe9u com v\xednculos aqui.","Bens, renda ou benef\xedcios."],x.s)
C.cWU=new A.a2(C.bI,["Alimentos",C.c53,"Quem precisa receber fica protegido."],x.M)
C.cEo=w(["Consumidor no Brasil.","Domic\xedlio ou resid\xeancia aqui.","Fornecedor pode ser de fora."],x.s)
C.cX5=new A.a2(C.bI,["Consumo",C.cEo,"O consumidor n\xe3o precisa viajar para processar."],x.M)
C.cC5=w(["Expressa, escrita no contrato.","T\xe1cita, pelo comportamento.","Partes aceitam o juiz daqui."],x.s)
C.cWP=new A.a2(C.bI,["Submiss\xe3o",C.cC5,"Quem aceita, responde aqui."],x.M)
C.cIw=w([C.cWU,C.cX5,C.cWP],x.J)
C.cgi=w(["credor de alimentos no Brasil","consumidor no Brasil","submiss\xe3o \xe0 jurisdi\xe7\xe3o nacional"],x.s)
C.cuG=w(["Surge alimentos, consumo ou aceita\xe7\xe3o das partes","O credor ou o consumidor est\xe1 no Brasil","Ou o r\xe9u mant\xe9m v\xednculos e aceita a jurisdi\xe7\xe3o","O juiz brasileiro processa e julga"],x.s)
C.cEt=w(["Frente","Liga\xe7\xe3o com o Brasil"],x.s)
C.cAd=w(["Alimentos","Credor aqui ou r\xe9u com v\xednculos aqui"],x.s)
C.c2E=w(["Consumo","Consumidor domiciliado ou residente aqui"],x.s)
C.c79=w(["Submiss\xe3o","Partes aceitam, expressa ou tacitamente"],x.s)
C.c_o=w([C.cAd,C.c2E,C.c79],x.E)
C.cYF=new A.a2(C.bZ,["As tr\xeas frentes do art. 22",C.cEt,C.c_o],x.M)
C.cUf=new A.a2(C.fQ,["Entenda o art. 22: alimentos, consumo e aceita\xe7\xe3o das partes","Alimentos com credor no Brasil ou r\xe9u com v\xednculos aqui, consumo com consumidor no Brasil e submiss\xe3o das partes trazem o caso para c\xe1.",C.cy9,C.ci6,y.o,C.cmW,C.cIw,C.cgi,C.cuG,C.cYF],x.M)
C.chh=w(["filho de sete anos","pai morando em Portugal","apartamento alugado aqui"],x.s)
C.cGK=w(["O pai para de pagar a pens\xe3o do filho","Juliana e o filho moram em Belo Horizonte","O pai mant\xe9m renda de aluguel no Brasil","O juiz brasileiro fixa e cobra a pens\xe3o"],x.s)
C.cpc=w(["Porta do art. 22","Como se abre"],x.s)
C.cm3=w(["Credor no Brasil","Juliana e o filho moram aqui"],x.s)
C.cb5=w(["V\xednculo do r\xe9u","Renda do apartamento alugado"],x.s)
C.cKN=w(["Resultado","Alimentos julgados no Brasil"],x.s)
C.ckZ=w([C.cm3,C.cb5,C.cKN],x.E)
C.cYZ=new A.a2(C.bZ,["No caso da Juliana",C.cpc,C.ckZ],x.M)
C.cV9=new A.a2(C.eH,["Juliana mora em Belo Horizonte com o filho de sete anos, e o pai da crian\xe7a foi morar em Portugal depois da separa\xe7\xe3o, parando de pagar a pens\xe3o combinada. Ele mant\xe9m um apartamento alugado em Belo Horizonte, de onde recebe renda todo m\xeas. Juliana entrou com a a\xe7\xe3o de alimentos no Brasil: ela e o filho, credores dos alimentos, t\xeam domic\xedlio aqui, e o pai ainda mant\xe9m v\xednculo econ\xf4mico no pa\xeds com o aluguel do apartamento. O juiz brasileiro fixou a pens\xe3o e determinou o desconto sobre a renda do im\xf3vel, exatamente pelas duas portas do inciso I do art. 22, sem Juliana precisar processar em Portugal.","Juliana pede alimentos do pai que mora fora",C.chh,C.cGK,C.cYZ],x.M)
C.c3E=w(["Pergunta: pai morando fora s\xf3 pode ser cobrado alimentos no pa\xeds dele? Resposta: n\xe3o. Credor com domic\xedlio ou resid\xeancia no Brasil pode pedir aqui.","Pergunta: r\xe9u sem morar aqui, mas com bens e renda no Brasil, responde por alimentos aqui? Resposta: sim. V\xednculos como posse de bens e recebimento de renda abrem a porta.","Pergunta: consumidor no Brasil precisa processar fornecedor estrangeiro fora do pa\xeds? Resposta: n\xe3o. Rela\xe7\xe3o de consumo com consumidor domiciliado ou residente aqui \xe9 julgada no Brasil.","Pergunta: submiss\xe3o \xe0 jurisdi\xe7\xe3o nacional precisa ser escrita? Resposta: n\xe3o. Pode ser expressa ou t\xe1cita, pelo comportamento das partes.","Pergunta: o art. 22 substitui as hip\xf3teses do art. 21? Resposta: n\xe3o. Ele acrescenta portas novas, como diz o compete, ainda."],x.s)
C.d_R=new A.a2(C.dZ,["Alimentos, consumo e submiss\xe3o tamb\xe9m v\xeam para o Brasil","Compete ainda \xe0 autoridade judici\xe1ria brasileira julgar alimentos quando o credor tiver domic\xedlio ou resid\xeancia no Brasil ou o r\xe9u mantiver v\xednculos aqui, rela\xe7\xf5es de consumo com consumidor no Brasil e causas em que as partes se submeterem \xe0 jurisdi\xe7\xe3o nacional.","O art. 22 amplia o art. 21 em tr\xeas frentes. Nos alimentos, protege quem precisa receber: credor morando no Brasil pode pedir aqui, e r\xe9u com bens, renda ou benef\xedcios no Brasil tamb\xe9m responde aqui. No consumo, o consumidor domiciliado ou residente no Brasil processa aqui, mesmo contra fornecedor de fora. E se as partes se submeterem \xe0 jurisdi\xe7\xe3o nacional, expressa ou tacitamente, o juiz brasileiro julga porque elas aceitaram.",C.cUf,C.cV9,C.c3E,"metodo_leigo_cpc_lote_021_024_2026_12_20"],x.M)
C.c8F=w(["Vale para todo mundo: autor, r\xe9u, advogado, testemunha, perito, oficial de justi\xe7a e juiz. Ningu\xe9m fica de fora da regra.","Falar a verdade dos fatos: inventar hist\xf3ria, alterar documento ou afirmar o que sabe ser falso quebra a boa-f\xe9.","N\xe3o esconder o jogo: omitir documento decisivo, esconder endere\xe7o da outra parte ou segurar informa\xe7\xe3o para surpreender no fim \xe9 jogo sujo.","N\xe3o contradizer a pr\xf3pria conduta: quem aceitou um acordo, recebeu o dinheiro ou criou uma confian\xe7a n\xe3o pode voltar atr\xe1s s\xf3 para prejudicar o outro lado.","N\xe3o usar o processo como arma: entrar com a\xe7\xe3o ou recurso s\xf3 para atrasar, cansar ou chantagear a outra parte \xe9 abuso do direito de processar.","Quem quebra paga: o juiz pode anular o ato feito de m\xe1-f\xe9, aplicar multa, condenar a indenizar o preju\xedzo e at\xe9 desconsiderar a prova obtida com truque."],x.s)
C.cuT=w(["Art. 5\xba. Aquele que de qualquer forma participa do processo deve comportar-se de acordo com a boa-f\xe9."],x.s)
C.csg=w(["boa-f\xe9 processual: honestidade e lealdade na conduta dentro do processo, mesmo quando a pessoa est\xe1 defendendo o pr\xf3prio interesse.","litig\xe2ncia de m\xe1-f\xe9: o uso desonesto do processo, como mentir, esconder prova ou recorrer s\xf3 para atrasar, punido com multa e indeniza\xe7\xe3o.","comportamento contradit\xf3rio: dizer ou fazer uma coisa, criar confian\xe7a no outro lado e depois agir ao contr\xe1rio para tirar vantagem.","abuso processual: usar um direito que existe, como recorrer, com a finalidade escondida de prejudicar ou atrasar."],x.s)
C.cLH=w(["Autor e r\xe9u, com seus advogados.","Testemunha, perito e oficial de justi\xe7a.","O juiz tamb\xe9m age com lealdade."],x.s)
C.cXG=new A.a2(C.eI,[C.cLH,"De qualquer forma participa, de qualquer forma deve boa-f\xe9.","Quem deve"],x.M)
C.cKO=w(["Mentir, falsificar e esconder documento decisivo.","Criar tumulto, atrasar e chantagear com o processo.","Voltar atr\xe1s depois de criar confian\xe7a no outro lado."],x.s)
C.cXI=new A.a2(C.eI,[C.cKO,"Defender o pr\xf3prio lado pode, jogar sujo n\xe3o.","O que pro\xedbe"],x.M)
C.cmH=w(["O ato feito com truque pode ser anulado.","Multa e indeniza\xe7\xe3o pelo preju\xedzo causado.","A prova obtida de m\xe1-f\xe9 perde a for\xe7a."],x.s)
C.cXy=new A.a2(C.eI,[C.cmH,"A desonestidade sai mais cara que a derrota honesta.","Se quebrar"],x.M)
C.c4t=w([C.cXG,C.cXI,C.cXy],x.J)
C.cbV=w(["boa-f\xe9 de todos","nada de mentir ou esconder","quem quebra paga"],x.s)
C.c4D=w(["A pessoa participa do processo","Age com honestidade e lealdade","Sem mentira, truque ou abuso","Ato desonesto pode ser punido"],x.s)
C.c7x=w(["Conduta","Resultado"],x.s)
C.c3a=w(["Defender o pr\xf3prio lado","Permitido, com firmeza"],x.s)
C.c7D=w(["Mentir e esconder documento","Quebra a boa-f\xe9"],x.s)
C.c9P=w(["Litig\xe2ncia de m\xe1-f\xe9","Multa e indeniza\xe7\xe3o"],x.s)
C.c5C=w([C.c3a,C.c7D,C.c9P],x.E)
C.cYj=new A.a2(C.bZ,["Jogo limpo e jogo sujo",C.c7x,C.c5C],x.M)
C.cU4=new A.a2(C.fQ,["Entenda o art. 5: honestidade de todos, o tempo todo","Toda pessoa que participa do processo, de qualquer forma, deve se comportar de acordo com a boa-f\xe9, sem truque, sem mentira e sem abuso.",C.c8F,C.cuT,y.d,C.csg,C.c4t,C.cbV,C.c4D,C.cYj],x.M)
C.cQZ=w(["recibo escondido","cobran\xe7a em dobro","multa por m\xe1-f\xe9"],x.s)
C.cc5=w(["Renata recebe o notebook e assina o recibo","Ela cobra os mesmos R$ 1.900 escondendo o recibo","Felipe mostra o recibo e a conversa de agradecimento","O juiz nega o pedido e pune a m\xe1-f\xe9"],x.s)
C.chp=w(["Pe\xe7a","O que provou"],x.s)
C.cmf=w(["Recibo assinado","Notebook entregue funcionando"],x.s)
C.c4E=w(["Ordem de servi\xe7o sozinha","Hist\xf3ria incompleta e enganosa"],x.s)
C.cBZ=w(["Senten\xe7a","Pedido negado, multa e custas"],x.s)
C.chB=w([C.cmf,C.c4E,C.cBZ],x.E)
C.cYQ=new A.a2(C.bZ,["No caso da Renata",C.chp,C.chB],x.M)
C.cVl=new A.a2(C.eH,["Renata levou o notebook para a assist\xeancia de Felipe, pagou R$ 1.900 pelo conserto e recebeu o aparelho funcionando, com recibo assinado pelos dois. Meses depois, brigada com Felipe por outro motivo, Renata entrou com uma a\xe7\xe3o cobrando os mesmos R$ 1.900, dizendo que nunca tinha recebido o notebook de volta, e juntou s\xf3 a ordem de servi\xe7o, escondendo o recibo de entrega. Felipe apresentou o recibo assinado por ela e a conversa em que Renata agradece pelo conserto. O juiz negou o pedido, reconheceu que Renata alterou a verdade dos fatos e escondeu documento decisivo, e a condenou por litig\xe2ncia de m\xe1-f\xe9, com multa e pagamento das custas. Renata podia ter cobrado qualquer direito verdadeiro que tivesse contra Felipe. O que o art. 5 pro\xedbe \xe9 usar o processo com mentira e documento escondido para tentar receber duas vezes.","Renata cobra duas vezes o mesmo conserto",C.cQZ,C.cc5,C.cYQ],x.M)
C.csp=w(["Pergunta: a boa-f\xe9 do art. 5 vale s\xf3 para autor e r\xe9u? Resposta: n\xe3o. Vale para aquele que de qualquer forma participa do processo, incluindo advogado, testemunha, perito e juiz.","Pergunta: defender o pr\xf3prio interesse com firmeza quebra a boa-f\xe9? Resposta: n\xe3o. Cada lado pode argumentar, provar e recorrer. O que quebra \xe9 mentir, esconder, atrasar de prop\xf3sito e abusar.","Pergunta: esconder um documento que prejudica o pr\xf3prio caso \xe9 permitido? Resposta: n\xe3o, quando o documento \xe9 decisivo e a omiss\xe3o serve para enganar o juiz e a outra parte, h\xe1 quebra da boa-f\xe9.","Pergunta: boa-f\xe9 processual \xe9 s\xf3 uma recomenda\xe7\xe3o moral, sem puni\xe7\xe3o? Resposta: n\xe3o. A quebra pode gerar anula\xe7\xe3o do ato, multa por litig\xe2ncia de m\xe1-f\xe9 e indeniza\xe7\xe3o do preju\xedzo.","Pergunta: quem aceitou um acordo e recebeu o dinheiro pode depois cobrar de novo alegando que mudou de ideia? Resposta: n\xe3o. Voltar atr\xe1s depois de criar confian\xe7a no outro lado \xe9 comportamento contradit\xf3rio e fere a boa-f\xe9."],x.s)
C.d_S=new A.a2(C.dZ,["No processo, ningu\xe9m pode jogar sujo","Quem entra num processo tem que agir com honestidade e lealdade do come\xe7o ao fim. Vale para quem cobra, para quem se defende, para o advogado, para a testemunha e tamb\xe9m para o juiz.","Boa-f\xe9 aqui n\xe3o \xe9 s\xf3 n\xe3o mentir na cara dura. \xc9 tamb\xe9m n\xe3o esconder documento que muda o caso, n\xe3o inventar endere\xe7o para a outra parte n\xe3o se defender, n\xe3o pedir de novo o que j\xe1 recebeu e n\xe3o mudar de posi\xe7\xe3o s\xf3 para atrapalhar depois de ter criado uma confian\xe7a no outro lado. Quem quebra essa regra pode ter o ato anulado, pagar multa e indenizar o preju\xedzo que causou, como acontece na litig\xe2ncia de m\xe1-f\xe9.",C.cU4,C.cVl,C.csp,"metodo_leigo_cpc_lote_005_008_2026_12_20"],x.M)
C.c5I=w(["Contrato internacional: a rela\xe7\xe3o atravessa fronteiras, como empresa brasileira comprando de fornecedor estrangeiro.","Cl\xe1usula de elei\xe7\xe3o de foro: as partes escrevem onde as brigas do contrato ser\xe3o julgadas.","Foro exclusivo estrangeiro: o contrato aponta s\xf3 o tribunal de outro pa\xeds, sem alternativa brasileira.","R\xe9u argui na contesta\xe7\xe3o: ele precisa levantar a cl\xe1usula na defesa, no momento pr\xf3prio.","Exce\xe7\xe3o da compet\xeancia exclusiva: im\xf3vel, heran\xe7a e partilha de bens no Brasil continuam s\xf3 com juiz brasileiro.","Regras do art. 63: a cl\xe1usula tamb\xe9m precisa respeitar os par\xe1grafos 1\xba a 4\xba daquele artigo."],x.s)
C.bZR=w(["Art. 25. N\xe3o compete \xe0 autoridade judici\xe1ria brasileira o processamento e o julgamento da a\xe7\xe3o quando houver cl\xe1usula de elei\xe7\xe3o de foro exclusivo estrangeiro em contrato internacional, arguida pelo r\xe9u na contesta\xe7\xe3o.","\xa7 1\xba N\xe3o se aplica o disposto no caput \xe0s hip\xf3teses de compet\xeancia internacional exclusiva previstas neste Cap\xedtulo.","\xa7 2\xba Aplica-se \xe0 hip\xf3tese do caput o art. 63, \xa7\xa7 1\xba a 4\xba."],x.s)
C.c8X=w(["foro: o lugar e o tribunal onde a causa deve ser julgada.","cl\xe1usula de elei\xe7\xe3o de foro: a parte do contrato em que as partes escolhem onde processar.","contesta\xe7\xe3o: a defesa apresentada pelo r\xe9u no processo.","compet\xeancia internacional exclusiva: mat\xe9ria que s\xf3 o juiz brasileiro pode julgar."],x.s)
C.coH=w(["Contrato internacional.","Foro estrangeiro exclusivo.","Escolha escrita pelas partes."],x.s)
C.cWN=new A.a2(C.bI,["A cl\xe1usula",C.coH,"O combinado aponta para fora."],x.M)
C.cl5=w(["R\xe9u argui a cl\xe1usula.","Argui\xe7\xe3o na contesta\xe7\xe3o.","Sem argui\xe7\xe3o, a trava n\xe3o opera igual."],x.s)
C.cXl=new A.a2(C.bI,["O momento",C.cl5,"A defesa precisa levantar o ponto."],x.M)
C.cO7=w(["Compet\xeancia exclusiva fica no Brasil.","Im\xf3vel e partilha daqui n\xe3o saem.","Art. 63 tamb\xe9m se aplica."],x.s)
C.cWv=new A.a2(C.bI,["O limite",C.cO7,"Nem toda causa pode ser exportada."],x.M)
C.cMj=w([C.cWN,C.cXl,C.cWv],x.J)
C.cbU=w(["foro exclusivo estrangeiro","r\xe9u argui na contesta\xe7\xe3o","compet\xeancia exclusiva fica"],x.s)
C.c4N=w(["As partes assinam contrato internacional","O contrato elege foro estrangeiro exclusivo","O r\xe9u argui a cl\xe1usula na contesta\xe7\xe3o","O juiz brasileiro reconhece a incompet\xeancia"],x.s)
C.chH=w(["Requisito","Efeito"],x.s)
C.c_P=w(["Cl\xe1usula exclusiva estrangeira","Foro combinado fica fora"],x.s)
C.czA=w(["Argui\xe7\xe3o na contesta\xe7\xe3o","R\xe9u levanta a cl\xe1usula a tempo"],x.s)
C.cdm=w(["Compet\xeancia exclusiva brasileira","Cl\xe1usula n\xe3o afasta o juiz daqui"],x.s)
C.cIW=w([C.c_P,C.czA,C.cdm],x.E)
C.cYY=new A.a2(C.bZ,["Quando o Brasil sai da causa",C.chH,C.cIW],x.M)
C.cUb=new A.a2(C.fQ,["Entenda o art. 25: a escolha do foro estrangeiro afasta o juiz brasileiro","Cl\xe1usula exclusiva estrangeira em contrato internacional, arguida pelo r\xe9u na contesta\xe7\xe3o, retira a causa da autoridade judici\xe1ria brasileira.",C.c5I,C.bZR,y.o,C.c8X,C.cMj,C.cbU,C.c4N,C.cYY],x.M)
C.cgk=w(["contrato internacional","foro exclusivo estrangeiro","cl\xe1usula arguida na contesta\xe7\xe3o"],x.s)
C.c8H=w(["Helena compra m\xe1quinas de fornecedor europeu","O contrato escolhe Amsterd\xe3 como foro exclusivo","Ela processa no Brasil e o r\xe9u contesta","O juiz brasileiro afasta a causa daqui"],x.s)
C.ca9=w(["Cl\xe1usula em contrato internacional","Foro estrangeiro escolhido"],x.s)
C.c9T=w(["R\xe9u argui na contesta\xe7\xe3o","Requisito do art. 25 cumprido"],x.s)
C.c6G=w(["Sem compet\xeancia exclusiva","A\xe7\xe3o segue no foro escolhido"],x.s)
C.cpJ=w([C.ca9,C.c9T,C.c6G],x.E)
C.cYc=new A.a2(C.bZ,["No caso da Helena",C.ab8,C.cpJ],x.M)
C.cVh=new A.a2(C.eH,["Helena dirige uma importadora em S\xe3o Paulo e assinou contrato internacional com um fornecedor europeu para comprar m\xe1quinas, com cl\xe1usula expressa de elei\xe7\xe3o de foro exclusivo em Amsterd\xe3. As m\xe1quinas chegaram com defeito e Helena entrou com a a\xe7\xe3o no Brasil pedindo indeniza\xe7\xe3o. O fornecedor apresentou contesta\xe7\xe3o arguindo a cl\xe1usula e mostrando que as duas empresas tinham negociado aquela escolha. Como n\xe3o era mat\xe9ria de compet\xeancia internacional exclusiva brasileira, o juiz reconheceu que n\xe3o competia \xe0 autoridade judici\xe1ria brasileira processar e julgar a a\xe7\xe3o, e Helena precisou cobrar no foro estrangeiro escolhido no contrato.","Helena assina foro exclusivo em Amsterd\xe3",C.cgk,C.c8H,C.cYc],x.M)
C.cHA=w(["Pergunta: qualquer cl\xe1usula de foro estrangeiro afasta o juiz brasileiro? Resposta: n\xe3o. Precisa ser foro exclusivo estrangeiro em contrato internacional e o r\xe9u precisa arguir na contesta\xe7\xe3o.","Pergunta: o juiz pode afastar a causa mesmo se o r\xe9u n\xe3o arguir a cl\xe1usula? Resposta: o artigo exige a argui\xe7\xe3o pelo r\xe9u na contesta\xe7\xe3o para a regra operar.","Pergunta: cl\xe1usula estrangeira tira do Brasil a\xe7\xe3o sobre im\xf3vel situado aqui? Resposta: n\xe3o. Nas hip\xf3teses de compet\xeancia internacional exclusiva, o caput n\xe3o se aplica.","Pergunta: basta escrever foro estrangeiro de qualquer jeito? Resposta: n\xe3o. Aplica-se tamb\xe9m o art. 63, par\xe1grafos 1\xba a 4\xba.","Pergunta: contrato s\xf3 brasileiro entra no art. 25? Resposta: n\xe3o. O artigo fala de cl\xe1usula em contrato internacional."],x.s)
C.d_T=new A.a2(C.dZ,["Contrato escolheu foro estrangeiro exclusivo: o Brasil sai da causa","N\xe3o compete ao juiz brasileiro processar e julgar a a\xe7\xe3o quando o contrato internacional tem cl\xe1usula de elei\xe7\xe3o de foro exclusivo estrangeiro e o r\xe9u argui essa cl\xe1usula na contesta\xe7\xe3o.","A cl\xe1usula precisa estar em contrato internacional, eleger foro estrangeiro exclusivo e ser arguida pelo r\xe9u na contesta\xe7\xe3o. Cumpridos esses requisitos, o juiz brasileiro reconhece que a causa foi combinada para outro pa\xeds. A regra n\xe3o vale nas hip\xf3teses de compet\xeancia internacional exclusiva do Cap\xedtulo, como im\xf3vel, invent\xe1rio e partilha de bens no Brasil. Tamb\xe9m se aplicam as exig\xeancias do art. 63, par\xe1grafos 1\xba a 4\xba, sobre a cl\xe1usula de elei\xe7\xe3o de foro.",C.cUb,C.cVh,C.cHA,"metodo_leigo_cpc_lote_025_028_2026_12_20"],x.M)
C.c3f=w(["R\xe9u domiciliado no Brasil: qualquer que seja a nacionalidade dele, o processo pode correr aqui.","Empresa estrangeira com ag\xeancia, filial ou sucursal no Brasil \xe9 considerada domiciliada no Brasil.","Obriga\xe7\xe3o a cumprir no Brasil: entrega, pagamento ou servi\xe7o que devia acontecer aqui tamb\xe9m traz o caso.","Fato ocorrido no Brasil: acidente, dano ou acontecimento que fundamenta o pedido e aconteceu aqui.","Ato praticado no Brasil: contrato assinado ou executado aqui serve de liga\xe7\xe3o com a jurisdi\xe7\xe3o brasileira.","Basta uma liga\xe7\xe3o: preenchido um dos incisos, a autoridade judici\xe1ria brasileira \xe9 competente."],x.s)
C.cmU=w(["Art. 21. Compete \xe0 autoridade judici\xe1ria brasileira processar e julgar as a\xe7\xf5es em que:","I - o r\xe9u, qualquer que seja a sua nacionalidade, estiver domiciliado no Brasil;","II - no Brasil tiver de ser cumprida a obriga\xe7\xe3o;","III - o fundamento seja fato ocorrido ou ato praticado no Brasil.","Par\xe1grafo \xfanico. Para o fim do disposto no inciso I, considera-se domiciliada no Brasil a pessoa jur\xeddica estrangeira que nele tiver ag\xeancia, filial ou sucursal."],x.s)
C.c_G=w(["domiciliado: quem tem domic\xedlio, a sede jur\xeddica da vida ou da empresa, no lugar.","autoridade judici\xe1ria brasileira: o juiz brasileiro, com poder de processar e julgar a causa.","obriga\xe7\xe3o: o dever de entregar, pagar ou fazer alguma coisa assumido no contrato.","filial ou sucursal: a unidade da empresa estrangeira instalada e funcionando no Brasil."],x.s)
C.cdF=w(["Domiciliado no Brasil.","Nacionalidade n\xe3o importa.","Filial conta como domic\xedlio."],x.s)
C.cXc=new A.a2(C.bI,["R\xe9u aqui",C.cdF,"A pessoa responde onde mora ou se instala."],x.M)
C.cmo=w(["Entrega no Brasil.","Pagamento no Brasil.","Servi\xe7o no Brasil."],x.s)
C.cXq=new A.a2(C.bI,["Obriga\xe7\xe3o aqui",C.cmo,"O cumprimento puxa o processo."],x.M)
C.cyO=w(["Fato ocorrido no Brasil.","Ato praticado no Brasil.","Fundamento ligado ao pa\xeds."],x.s)
C.cWT=new A.a2(C.bI,["Fato ou ato aqui",C.cyO,"O acontecimento cria a liga\xe7\xe3o."],x.M)
C.cHb=w([C.cXc,C.cXq,C.cWT],x.J)
C.cgE=w(["r\xe9u domiciliado no Brasil","obriga\xe7\xe3o cumprida aqui","fato ou ato no Brasil"],x.s)
C.cG2=w(["Surge uma liga\xe7\xe3o do caso com o Brasil","O r\xe9u mora aqui, a obriga\xe7\xe3o \xe9 aqui ou o fato foi aqui","A a\xe7\xe3o \xe9 proposta perante juiz brasileiro","O juiz processa e julga a causa"],x.s)
C.cAC=w(["Liga\xe7\xe3o","Exemplo"],x.s)
C.ceb=w(["R\xe9u domiciliado","Estrangeiro que mora no Brasil"],x.s)
C.c0c=w(["Obriga\xe7\xe3o no Brasil","Entrega combinada em S\xe3o Paulo"],x.s)
C.ceq=w(["Fato ou ato no Brasil","Acidente ou contrato executado aqui"],x.s)
C.cn0=w([C.ceb,C.c0c,C.ceq],x.E)
C.cYb=new A.a2(C.bZ,["As tr\xeas liga\xe7\xf5es do art. 21",C.cAC,C.cn0],x.M)
C.cU3=new A.a2(C.fQ,["Entenda o art. 21: tr\xeas liga\xe7\xf5es que trazem o caso para o Brasil","R\xe9u domiciliado no Brasil, obriga\xe7\xe3o a cumprir no Brasil ou fato e ato no Brasil: a autoridade judici\xe1ria brasileira processa e julga.",C.c3f,C.cmU,y.o,C.c_G,C.cHb,C.cgE,C.cG2,C.cYb],x.M)
C.c8I=w(["equipamentos de R$ 60.000","filial em S\xe3o Paulo","entrega na loja dela"],x.s)
C.c_p=w(["Camila compra equipamentos da empresa alem\xe3","A entrega defeituosa acontece em S\xe3o Paulo","A filial se recusa a trocar os equipamentos","O juiz brasileiro julga e condena a empresa"],x.s)
C.cGJ=w(["Liga\xe7\xe3o","Onde aparece"],x.s)
C.cyk=w(["Filial no Brasil","Empresa considerada domiciliada aqui"],x.s)
C.cuJ=w(["Obriga\xe7\xe3o no Brasil","Entrega combinada na loja em S\xe3o Paulo"],x.s)
C.cM8=w(["Resultado","Juiz brasileiro processa e julga"],x.s)
C.c77=w([C.cyk,C.cuJ,C.cM8],x.E)
C.cYu=new A.a2(C.bZ,["No caso da Camila",C.cGJ,C.c77],x.M)
C.cVa=new A.a2(C.eH,["Camila tem uma loja de cosm\xe9ticos em S\xe3o Paulo e comprou R$ 60.000 em equipamentos de uma empresa alem\xe3 que mant\xe9m filial na capital paulista, com entrega combinada na loja dela. Os equipamentos chegaram com defeito grave e a filial se recusou a trocar, dizendo que a matriz ficava na Alemanha e que Camila deveria processar l\xe1. Camila entrou com a a\xe7\xe3o no Brasil: a empresa estrangeira tem filial aqui, ent\xe3o \xe9 considerada domiciliada no Brasil, e a obriga\xe7\xe3o de entregar os equipamentos devia ser cumprida em S\xe3o Paulo. Duas liga\xe7\xf5es do art. 21 estavam presentes, e o juiz brasileiro processou, julgou e condenou a empresa a trocar os equipamentos e indenizar o preju\xedzo da loja.","Camila processa a empresa estrangeira com filial aqui",C.c8I,C.c_p,C.cYu],x.M)
C.c7l=w(["Pergunta: r\xe9u estrangeiro s\xf3 pode ser processado no pa\xeds dele? Resposta: n\xe3o. Domiciliado no Brasil, qualquer que seja a nacionalidade, ele responde perante a autoridade judici\xe1ria brasileira.","Pergunta: empresa estrangeira sem sede, mas com filial no Brasil, escapa do juiz brasileiro? Resposta: n\xe3o. Com ag\xeancia, filial ou sucursal aqui, ela \xe9 considerada domiciliada no Brasil.","Pergunta: obriga\xe7\xe3o que devia ser cumprida no Brasil pode ser cobrada aqui mesmo com r\xe9u fora? Resposta: sim. O inciso II abre essa porta.","Pergunta: fato ocorrido no Brasil fundamenta a\xe7\xe3o aqui? Resposta: sim. Fato ocorrido ou ato praticado no Brasil \xe9 a terceira liga\xe7\xe3o do artigo.","Pergunta: precisam existir as tr\xeas liga\xe7\xf5es juntas? Resposta: n\xe3o. Basta uma delas para a compet\xeancia brasileira."],x.s)
C.d_U=new A.a2(C.dZ,["R\xe9u no Brasil, obriga\xe7\xe3o ou fato aqui: juiz brasileiro julga","Compete \xe0 autoridade judici\xe1ria brasileira processar e julgar quando o r\xe9u estiver domiciliado no Brasil, quando a obriga\xe7\xe3o tiver de ser cumprida no Brasil ou quando o fundamento for fato ocorrido ou ato praticado no Brasil.","A nacionalidade do r\xe9u n\xe3o importa: estrangeiro domiciliado no Brasil responde aqui. Empresa estrangeira com ag\xeancia, filial ou sucursal no Brasil \xe9 considerada domiciliada aqui para esse fim. Tamb\xe9m abre a porta brasileira a obriga\xe7\xe3o que devia ser cumprida no Brasil, como entregar mercadoria em S\xe3o Paulo, e o fato ou ato acontecido no Brasil, como um acidente ou um contrato executado aqui. Basta uma dessas liga\xe7\xf5es com o Brasil.",C.cU3,C.cVa,C.c7l,"metodo_leigo_cpc_lote_021_024_2026_12_20"],x.M)
C.czW=w(["A\xe7\xe3o meramente declarat\xf3ria: pede s\xf3 a declara\xe7\xe3o, sem condena\xe7\xe3o junto.","Admiss\xedvel sempre: a porta continua aberta mesmo depois do problema acontecer.","Ainda que tenha ocorrido a viola\xe7\xe3o: o direito j\xe1 foi desrespeitado, e mesmo assim declarar cabe.","Viola\xe7\xe3o n\xe3o apaga o interesse: a incerteza continua travando e a declara\xe7\xe3o continua \xfatil.","Declarar pode resolver tudo: d\xedvida inexistente declarada encerra cobran\xe7a e negativa\xe7\xe3o.","Tamb\xe9m pode ser o primeiro passo: situa\xe7\xe3o certa primeiro, cobran\xe7a ou cumprimento depois, se precisar."],x.s)
C.cdu=w(["Art. 20. \xc9 admiss\xedvel a a\xe7\xe3o meramente declarat\xf3ria, ainda que tenha ocorrido a viola\xe7\xe3o do direito."],x.s)
C.cj7=w(["a\xe7\xe3o meramente declarat\xf3ria: a a\xe7\xe3o que pede s\xf3 a declara\xe7\xe3o do juiz, sem condena\xe7\xe3o.","viola\xe7\xe3o do direito: o desrespeito j\xe1 acontecido, como cobran\xe7a indevida ou negativa\xe7\xe3o.","admiss\xedvel: aceita pelo juiz, o caminho processual est\xe1 aberto.","interesse declarat\xf3rio: a utilidade de tirar a incerteza com a senten\xe7a."],x.s)
C.cl9=w(["Declarat\xf3ria \xe9 admiss\xedvel.","Mesmo ap\xf3s a viola\xe7\xe3o.","Sem precisar condenar junto."],x.s)
C.cXj=new A.a2(C.bI,["Regra",C.cl9,"A porta n\xe3o fecha com o dano."],x.M)
C.cKx=w(["Tira a incerteza que trava.","Encerra cobran\xe7a indevida.","Prepara acordo ou cobran\xe7a."],x.s)
C.cWR=new A.a2(C.bI,["Utilidade",C.cKx,"Declarar continua servindo."],x.M)
C.cJH=w(["N\xe3o \xe9 pr\xeamio de consola\xe7\xe3o.","N\xe3o exige pedido de dinheiro.","N\xe3o perde for\xe7a por ser s\xf3 declara\xe7\xe3o."],x.s)
C.cXh=new A.a2(C.bI,["N\xe3o confunda",C.cJH,"Senten\xe7a declarat\xf3ria vale."],x.M)
C.cwY=w([C.cXj,C.cWR,C.cXh],x.J)
C.cpH=w(["declarar continua cabendo","mesmo depois da viola\xe7\xe3o","incerteza tirada"],x.s)
C.cQM=w(["O direito \xe9 violado e a incerteza fica","A pessoa pede s\xf3 a declara\xe7\xe3o","O juiz declara a situa\xe7\xe3o real","A cobran\xe7a indevida perde o ch\xe3o"],x.s)
C.c6X=w(["Momento","Declarat\xf3ria cabe?"],x.s)
C.c65=w(["Antes da viola\xe7\xe3o","Sim, para tirar a incerteza"],x.s)
C.cRc=w(["Depois da viola\xe7\xe3o","Sim, o art. 20 garante"],x.s)
C.coR=w(["Com pedido de dinheiro","Pode, mas n\xe3o \xe9 obrigat\xf3rio"],x.s)
C.cQl=w([C.c65,C.cRc,C.coR],x.E)
C.cZ_=new A.a2(C.bZ,["Antes e depois da viola\xe7\xe3o",C.c6X,C.cQl],x.M)
C.cU2=new A.a2(C.fQ,["Entenda o art. 20: viola\xe7\xe3o n\xe3o fecha a porta da declara\xe7\xe3o","\xc9 admiss\xedvel a a\xe7\xe3o meramente declarat\xf3ria, ainda que tenha ocorrido a viola\xe7\xe3o do direito.",C.czW,C.cdu,y.p,C.cj7,C.cwY,C.cpH,C.cQM,C.cZ_],x.M)
C.cc_=w(["celular pago \xe0 vista","cobran\xe7a e nome negativado","declara\xe7\xe3o mesmo ap\xf3s a viola\xe7\xe3o"],x.s)
C.cic=w(["Thiago paga o celular \xe0 vista e guarda o recibo","A financeira cobra d\xedvida que n\xe3o existe e negativa","Ele pede s\xf3 a declara\xe7\xe3o de inexist\xeancia","A senten\xe7a declara e a negativa\xe7\xe3o \xe9 retirada"],x.s)
C.c9r=w(["Fato","Efeito"],x.s)
C.cQf=w(["Viola\xe7\xe3o j\xe1 ocorrida","N\xe3o fecha a declarat\xf3ria"],x.s)
C.cJB=w(["Senten\xe7a declarat\xf3ria","D\xedvida inexistente declarada"],x.s)
C.cHM=w(["Depois da declara\xe7\xe3o","Indeniza\xe7\xe3o cobrada com seguran\xe7a"],x.s)
C.c5N=w([C.cQf,C.cJB,C.cHM],x.E)
C.cYS=new A.a2(C.bZ,["No caso do Thiago",C.c9r,C.c5N],x.M)
C.cV6=new A.a2(C.eH,["Thiago pagou \xe0 vista um celular numa loja de bairro e guardou o recibo, mas dois meses depois come\xe7ou a receber liga\xe7\xf5es e cartas de cobran\xe7a de uma financeira, dizendo que ele devia as parcelas de um financiamento que nunca fez, e o nome dele foi negativado. O direito de Thiago j\xe1 tinha sido violado pela cobran\xe7a e pela negativa\xe7\xe3o, e mesmo assim ele entrou com a\xe7\xe3o meramente declarat\xf3ria pedindo a declara\xe7\xe3o de inexist\xeancia da d\xedvida. A financeira tentou dizer que, depois da viola\xe7\xe3o, ele deveria ter pedido indeniza\xe7\xe3o, mas o juiz aplicou o art. 20: a declarat\xf3ria \xe9 admiss\xedvel ainda que tenha ocorrido a viola\xe7\xe3o. A senten\xe7a declarou que a d\xedvida n\xe3o existia, a financeira retirou a negativa\xe7\xe3o e Thiago, com a situa\xe7\xe3o certa, cobrou depois a indeniza\xe7\xe3o pelo nome sujo.","Thiago declara que a d\xedvida n\xe3o existe",C.cc_,C.cic,C.cYS],x.M)
C.csD=w(["Pergunta: depois da viola\xe7\xe3o do direito, a\xe7\xe3o s\xf3 declarat\xf3ria ainda cabe? Resposta: sim. O art. 20 diz que ela \xe9 admiss\xedvel ainda que tenha ocorrido a viola\xe7\xe3o.","Pergunta: quem sofreu negativa\xe7\xe3o indevida \xe9 obrigado a pedir indeniza\xe7\xe3o junto? Resposta: n\xe3o. Pode pedir s\xf3 a declara\xe7\xe3o de inexist\xeancia da d\xedvida.","Pergunta: a\xe7\xe3o meramente declarat\xf3ria pede condena\xe7\xe3o? Resposta: n\xe3o. Meramente declarat\xf3ria pede s\xf3 a declara\xe7\xe3o do juiz.","Pergunta: declarar d\xedvida inexistente depois da cobran\xe7a resolve alguma coisa? Resposta: sim. Tira o ch\xe3o da cobran\xe7a e da negativa\xe7\xe3o entre as partes.","Pergunta: a viola\xe7\xe3o apaga o interesse de declarar? Resposta: n\xe3o. A incerteza continua e a declara\xe7\xe3o continua \xfatil, por isso o art. 20 a mant\xe9m admiss\xedvel."],x.s)
C.d_V=new A.a2(C.dZ,["Declarar continua cabendo, mesmo depois da viola\xe7\xe3o","\xc9 admiss\xedvel a a\xe7\xe3o meramente declarat\xf3ria, ainda que tenha ocorrido a viola\xe7\xe3o do direito. A pessoa n\xe3o perde o caminho da declara\xe7\xe3o s\xf3 porque o dano j\xe1 aconteceu.","Muita gente pensa que, depois da viola\xe7\xe3o, s\xf3 cabe cobrar indeniza\xe7\xe3o ou exigir cumprimento. O art. 20 diz o contr\xe1rio: mesmo com o direito j\xe1 violado, a a\xe7\xe3o s\xf3 de declara\xe7\xe3o continua admiss\xedvel. \xc0s vezes declarar que a d\xedvida n\xe3o existe, que o contrato acabou ou que o documento \xe9 falso resolve o problema inteiro, sem precisar de pedido condenat\xf3rio junto. A viola\xe7\xe3o n\xe3o apaga o interesse de tirar a incerteza, e a declara\xe7\xe3o pode ser o passo que destrava acordo, limpa o nome ou prepara a cobran\xe7a seguinte com a situa\xe7\xe3o j\xe1 certa.",C.cU2,C.cV6,C.csD,"metodo_leigo_cpc_lote_017_020_2026_12_20"],x.M)
C.cLE=w(["Cita\xe7\xe3o, intima\xe7\xe3o e notifica\xe7\xe3o: avisar oficialmente a pessoa no outro pa\xeds, em ato judicial ou extrajudicial.","Colheita de provas: ouvir testemunha, juntar documento e obter informa\xe7\xf5es para o processo estrangeiro ou brasileiro.","Homologa\xe7\xe3o e cumprimento de decis\xe3o: fazer a decis\xe3o estrangeira valer e ser executada no Brasil.","Medida judicial de urg\xeancia: conceder prote\xe7\xe3o r\xe1pida quando esperar causaria dano dif\xedcil de reparar.","Assist\xeancia jur\xeddica internacional: apoiar juridicamente quem precisa dentro da coopera\xe7\xe3o entre pa\xedses.","Outra medida n\xe3o proibida: qualquer medida judicial ou extrajudicial que a lei brasileira n\xe3o pro\xedba tamb\xe9m pode ser objeto."],x.s)
C.ciq=w(["Art. 27. A coopera\xe7\xe3o jur\xeddica internacional ter\xe1 por objeto:","I - cita\xe7\xe3o, intima\xe7\xe3o e notifica\xe7\xe3o judicial e extrajudicial;","II - colheita de provas e obten\xe7\xe3o de informa\xe7\xf5es;","III - homologa\xe7\xe3o e cumprimento de decis\xe3o;","IV - concess\xe3o de medida judicial de urg\xeancia;","V - assist\xeancia jur\xeddica internacional;","VI - qualquer outra medida judicial ou extrajudicial n\xe3o proibida pela lei brasileira."],x.s)
C.csM=w(["cita\xe7\xe3o: o chamado oficial para a pessoa entrar no processo e se defender.","colheita de provas: produzir e reunir prova, como ouvir testemunha e obter documento.","medida de urg\xeancia: prote\xe7\xe3o r\xe1pida do juiz antes da decis\xe3o final.","assist\xeancia jur\xeddica internacional: apoio jur\xeddico prestado na coopera\xe7\xe3o entre pa\xedses."],x.s)
C.c3e=w(["Cita\xe7\xe3o e intima\xe7\xe3o.","Notifica\xe7\xe3o judicial e extrajudicial.","Provas e informa\xe7\xf5es."],x.s)
C.cXm=new A.a2(C.bI,["Comunicar e provar",C.c3e,"A pessoa \xe9 avisada e a prova anda."],x.M)
C.c_k=w(["Homologa\xe7\xe3o de decis\xe3o.","Cumprimento no Brasil.","Medida de urg\xeancia."],x.s)
C.cXa=new A.a2(C.bI,["Decidir e cumprir",C.c_k,"Decis\xe3o de fora ganha efeito aqui."],x.M)
C.cBR=w(["Assist\xeancia jur\xeddica internacional.","Outra medida cab\xedvel.","Nada proibido pela lei brasileira."],x.s)
C.cWS=new A.a2(C.bI,["Apoiar e completar",C.cBR,"A lista fecha sem abrir para o proibido."],x.M)
C.cNH=w([C.cXm,C.cXa,C.cWS],x.J)
C.cKC=w(["cita\xe7\xe3o e intima\xe7\xe3o","colheita de provas","medida de urg\xeancia"],x.s)
C.cxr=w(["Surge uma necessidade em outro pa\xeds","O pedido entra na coopera\xe7\xe3o internacional","A medida \xe9 citada, provada ou homologada","O processo estrangeiro ou brasileiro avan\xe7a"],x.s)
C.cft=w(["Objeto","Exemplo"],x.s)
C.cFD=w(["Comunica\xe7\xe3o","Citar pessoa que mora no Brasil"],x.s)
C.c9z=w(["Prova","Ouvir testemunha e obter informa\xe7\xe3o"],x.s)
C.cn3=w(["Decis\xe3o e urg\xeancia","Homologar decis\xe3o e proteger bem"],x.s)
C.ceE=w([C.cFD,C.c9z,C.cn3],x.E)
C.cYx=new A.a2(C.bZ,["Os objetos do art. 27",C.cft,C.ceE],x.M)
C.cUh=new A.a2(C.fQ,["Entenda o art. 27: para que serve a coopera\xe7\xe3o internacional","Cita\xe7\xe3o, prova, homologa\xe7\xe3o, urg\xeancia, assist\xeancia e outra medida n\xe3o proibida pela lei brasileira s\xe3o os objetos da coopera\xe7\xe3o.",C.cLE,C.ciq,y.k,C.csM,C.cNH,C.cKC,C.cxr,C.cYx],x.M)
C.ciH=w(["cita\xe7\xe3o por coopera\xe7\xe3o","contador ouvido no Brasil","defesa desde o in\xedcio"],x.s)
C.c5J=w(["O processo corre no exterior","L\xedvia \xe9 citada em Recife pela coopera\xe7\xe3o","O contador presta prova no Brasil","A prova \xe9 transmitida ao juiz estrangeiro"],x.s)
C.cmX=w(["Objeto","Como aparece"],x.s)
C.cmy=w(["Cita\xe7\xe3o","Envelope oficial entregue em casa"],x.s)
C.cKF=w(["Colheita de provas","Contador ouvido no Brasil"],x.s)
C.c8V=w(["Informa\xe7\xf5es","Extratos obtidos e transmitidos"],x.s)
C.cjY=w([C.cmy,C.cKF,C.c8V],x.E)
C.cYo=new A.a2(C.bZ,["No caso da L\xedvia",C.cmX,C.cjY],x.M)
C.cV5=new A.a2(C.eH,["L\xedvia mora em Recife e foi citada para responder a um processo que corre no exterior sobre uma sociedade que ela tinha com um s\xf3cio estrangeiro. A cita\xe7\xe3o chegou por coopera\xe7\xe3o jur\xeddica internacional, com o envelope oficial entregue na casa dela. Depois, o juiz estrangeiro pediu a colheita de prova de um contador que tamb\xe9m mora no Brasil e a obten\xe7\xe3o de extratos da sociedade. L\xedvia conseguiu se defender sabendo do processo desde o in\xedcio, e a prova produzida aqui foi transmitida pelo canal da coopera\xe7\xe3o, nos objetos dos incisos I e II do art. 27.","L\xedvia \xe9 citada em Recife para processo de fora",C.ciH,C.c5J,C.cYo],x.M)
C.cLM=w(["Pergunta: coopera\xe7\xe3o internacional serve s\xf3 para cita\xe7\xe3o? Resposta: n\xe3o. Ela tamb\xe9m alcan\xe7a prova, homologa\xe7\xe3o, urg\xeancia, assist\xeancia e outra medida n\xe3o proibida.","Pergunta: notifica\xe7\xe3o extrajudicial entra no objeto? Resposta: sim. O inciso I fala de cita\xe7\xe3o, intima\xe7\xe3o e notifica\xe7\xe3o judicial e extrajudicial.","Pergunta: decis\xe3o estrangeira pode ser homologada e cumprida pela coopera\xe7\xe3o? Resposta: sim. Homologa\xe7\xe3o e cumprimento de decis\xe3o est\xe3o no inciso III.","Pergunta: medida urgente precisa esperar o fim do processo estrangeiro? Resposta: n\xe3o. Concess\xe3o de medida judicial de urg\xeancia \xe9 objeto pr\xf3prio do inciso IV.","Pergunta: qualquer medida imagin\xe1vel entra no inciso VI? Resposta: n\xe3o. S\xf3 medida judicial ou extrajudicial n\xe3o proibida pela lei brasileira."],x.s)
C.d_W=new A.a2(C.dZ,["Citar, provar, homologar e socorrer: o objeto da coopera\xe7\xe3o","A coopera\xe7\xe3o jur\xeddica internacional tem por objeto cita\xe7\xe3o, intima\xe7\xe3o e notifica\xe7\xe3o, colheita de provas e informa\xe7\xf5es, homologa\xe7\xe3o e cumprimento de decis\xe3o, medida de urg\xeancia, assist\xeancia jur\xeddica e outra medida n\xe3o proibida pela lei brasileira.","A lista mostra para que a ponte entre pa\xedses serve. Ela alcan\xe7a atos judiciais e extrajudiciais de comunica\xe7\xe3o, busca de prova e informa\xe7\xe3o, decis\xe3o estrangeira que precisa valer e ser cumprida, urg\xeancia que n\xe3o pode esperar, assist\xeancia jur\xeddica internacional e qualquer outra medida judicial ou extrajudicial que a lei brasileira n\xe3o pro\xedba.",C.cUh,C.cV5,C.cLM,"metodo_leigo_cpc_lote_025_028_2026_12_20"],x.M)
C.cDI=w(["N\xe3o retroage: a regra nova n\xe3o alcan\xe7a o passado para desfazer o que j\xe1 foi praticado e valeu.","Aplica imediatamente: processo em curso n\xe3o espera acabar. Os atos seguintes j\xe1 seguem a norma nova.","Ato praticado fica: cita\xe7\xe3o feita, audi\xeancia realizada e prova colhida sob a lei antiga continuam v\xe1lidos.","Situa\xe7\xe3o consolidada fica: prazo encerrado, preclus\xe3o consumada e posi\xe7\xe3o processual j\xe1 adquirida n\xe3o s\xe3o reabertos pela regra nova.","Cada ato no seu tempo: \xe9 o isolamento dos atos processuais, o passado pela lei antiga e o futuro pela lei nova.","Prazo correndo pede cuidado: a contagem segue a regra que protege o ato j\xe1 iniciado, sem encurtar de surpresa o tempo de quem j\xe1 estava contando."],x.s)
C.cgq=w(["Art. 14. A norma processual n\xe3o retroagir\xe1 e ser\xe1 aplic\xe1vel imediatamente aos processos em curso, respeitados os atos processuais praticados e as situa\xe7\xf5es jur\xeddicas consolidadas sob a vig\xeancia da norma revogada."],x.s)
C.c6z=w(["retroagir: voltar no tempo para atingir ato j\xe1 praticado, o que a norma processual nova n\xe3o faz.","aplica\xe7\xe3o imediata: a regra nova passa a valer j\xe1 nos processos em curso, para os atos seguintes.","ato processual praticado: o que j\xe1 foi feito no processo, como cita\xe7\xe3o, audi\xeancia e juntada de prova.","situa\xe7\xe3o jur\xeddica consolidada: posi\xe7\xe3o j\xe1 fechada sob a lei antiga, como prazo encerrado ou direito processual adquirido."],x.s)
C.c3v=w(["Atos praticados continuam v\xe1lidos.","Situa\xe7\xf5es consolidadas ficam protegidas.","Ningu\xe9m refaz o que j\xe1 valeu."],x.s)
C.cX2=new A.a2(C.bI,["Passado",C.c3v,"A regra nova n\xe3o apaga a hist\xf3ria."],x.M)
C.c6N=w(["Atos seguintes seguem a norma nova.","Vale j\xe1 nos processos em curso.","N\xe3o espera o processo acabar."],x.s)
C.cWE=new A.a2(C.bI,["Futuro",C.c6N,"Processo velho, regra nova daqui para frente."],x.M)
C.ca1=w(["Prazo em curso n\xe3o encurta de surpresa.","Preclus\xe3o consumada n\xe3o reabre.","Cada ato obedece \xe0 regra do seu tempo."],x.s)
C.cXo=new A.a2(C.bI,["Cuidado",C.ca1,"Isolamento dos atos processuais."],x.M)
C.co1=w([C.cX2,C.cWE,C.cXo],x.J)
C.cge=w(["n\xe3o retroage","vale imediatamente","ato feito fica"],x.s)
C.cRl=w(["A norma processual nova entra em vigor","Atos j\xe1 praticados continuam valendo","Situa\xe7\xf5es consolidadas ficam protegidas","Atos seguintes seguem a regra nova"],x.s)
C.cgr=w(["Momento","Regra que vale"],x.s)
C.cNB=w(["Ato j\xe1 praticado","A lei antiga, ato respeitado"],x.s)
C.cB2=w(["Situa\xe7\xe3o consolidada","Protegida, n\xe3o reabre"],x.s)
C.cQv=w(["Ato seguinte no processo","A norma nova, imediatamente"],x.s)
C.ca4=w([C.cNB,C.cB2,C.cQv],x.E)
C.cYL=new A.a2(C.bZ,["Antes e depois da regra nova",C.cgr,C.ca4],x.M)
C.cUc=new A.a2(C.fQ,["Entenda o art. 14: vale j\xe1, sem voltar no tempo","A norma processual n\xe3o retroagir\xe1 e ser\xe1 aplic\xe1vel imediatamente aos processos em curso, respeitados os atos praticados e as situa\xe7\xf5es consolidadas sob a norma revogada.",C.cDI,C.cgq,y.g,C.c6z,C.co1,C.cge,C.cRl,C.cYL],x.M)
C.c0D=w(["cita\xe7\xe3o j\xe1 feita","audi\xeancia respeitada","pr\xf3ximo ato na regra nova"],x.s)
C.c7h=w(["O processo de Andr\xe9 anda com cita\xe7\xe3o e audi\xeancia feitas","Entra em vigor uma norma processual nova","A construtora pede para anular os atos antigos","O juiz mant\xe9m o passado e aplica a regra nova daqui para frente"],x.s)
C.c6i=w(["Ato","Destino"],x.s)
C.cDx=w(["Cita\xe7\xe3o e audi\xeancia antigas","V\xe1lidas, sem refazer"],x.s)
C.ce4=w(["Pedido de anula\xe7\xe3o","Negado, regra n\xe3o retroage"],x.s)
C.cIP=w(["Intima\xe7\xf5es seguintes","J\xe1 na norma nova"],x.s)
C.cna=w([C.cDx,C.ce4,C.cIP],x.E)
C.cYi=new A.a2(C.bZ,["No caso do Andr\xe9",C.c6i,C.cna],x.M)
C.cVb=new A.a2(C.eH,["O escrit\xf3rio do advogado Andr\xe9 cuidava da cobran\xe7a de um cliente contra uma construtora, e o processo j\xe1 tinha cita\xe7\xe3o feita, contesta\xe7\xe3o apresentada e audi\xeancia de concilia\xe7\xe3o realizada quando entrou em vigor uma norma processual nova mudando a forma de intima\xe7\xe3o das partes e o jeito de apresentar certa prova. A construtora pediu para anular a cita\xe7\xe3o e a audi\xeancia, dizendo que elas n\xe3o seguiam a forma nova. O juiz negou: aqueles atos foram praticados e valeram sob a norma da \xe9poca, e a regra nova n\xe3o retroage para desfaz\xea-los. Ao mesmo tempo, o juiz avisou que as intima\xe7\xf5es seguintes e a prova ainda n\xe3o apresentada j\xe1 seguiriam a norma nova, porque ela se aplica imediatamente ao processo em curso. Andr\xe9 n\xe3o precisou refazer nada do passado, mas precisou se adaptar j\xe1 para o pr\xf3ximo ato, exatamente como o art. 14 desenha.","Andr\xe9 e a regra que mudou no meio do processo",C.c0D,C.c7h,C.cYi],x.M)
C.ciw=w(["Pergunta: norma processual nova s\xf3 vale para processo que come\xe7ar depois dela? Resposta: n\xe3o. Ela se aplica imediatamente aos processos em curso, para os atos seguintes.","Pergunta: ato praticado sob a lei antiga precisa ser refeito na forma nova? Resposta: n\xe3o. Os atos praticados s\xe3o respeitados, a regra nova n\xe3o retroage.","Pergunta: situa\xe7\xe3o consolidada, como prazo j\xe1 encerrado, pode ser reaberta pela lei nova? Resposta: n\xe3o. As situa\xe7\xf5es consolidadas sob a norma revogada ficam protegidas.","Pergunta: o processo em curso fica congelado na lei antiga at\xe9 terminar? Resposta: n\xe3o. S\xf3 o passado fica na lei antiga. O futuro do processo j\xe1 segue a norma nova.","Pergunta: cada ato obedece \xe0 regra do seu tempo tem nome? Resposta: sim, isolamento dos atos processuais, que \xe9 o sistema adotado pelo art. 14."],x.s)
C.d_X=new A.a2(C.dZ,["Regra nova vale j\xe1, mas n\xe3o apaga o que j\xe1 foi feito","A norma processual nova n\xe3o retroage: ela se aplica imediatamente aos processos em curso, respeitados os atos j\xe1 praticados e as situa\xe7\xf5es consolidadas sob a lei revogada.","\xc9 o sistema de isolamento dos atos: cada ato do processo obedece \xe0 regra do seu tempo. O que j\xe1 foi feito e valeu continua valendo, ningu\xe9m refaz cita\xe7\xe3o, audi\xeancia ou prova s\xf3 porque a regra mudou depois. Mas o processo n\xe3o congela na lei antiga at\xe9 acabar: os atos seguintes, ainda n\xe3o praticados, j\xe1 nascem sob a norma nova, mesmo num processo que come\xe7ou anos antes. E situa\xe7\xe3o consolidada, como prazo j\xe1 encerrado ou direito processual j\xe1 adquirido, fica protegida contra a mudan\xe7a.",C.cUc,C.cVb,C.ciw,"metodo_leigo_cpc_lote_013_016_2026_12_20"],x.M)
C.c69=w(["Todos os sujeitos: a coopera\xe7\xe3o \xe9 dever do juiz, das partes, dos advogados, do Minist\xe9rio P\xfablico e dos auxiliares da Justi\xe7a.","O juiz coopera ativamente: ele esclarece d\xfavidas, pede os documentos que faltam, organiza os pontos controvertidos e avisa as partes antes de decidir algo novo.","As partes cooperam com a verdade do caso: entregam os documentos que possuem, indicam onde est\xe1 a prova e cumprem os prazos sem manobra de atraso.","O alvo \xe9 a decis\xe3o de m\xe9rito: cooperar serve para o juiz julgar o pedido de verdade, quem tem raz\xe3o na cobran\xe7a, no contrato ou no dano, e n\xe3o s\xf3 quest\xf5es de forma.","Justa e efetiva: a decis\xe3o precisa acertar o caso concreto e produzir efeito pr\xe1tico, com o pagamento, a entrega ou o cumprimento acontecendo de verdade.","Em tempo razo\xe1vel: coopera\xe7\xe3o tamb\xe9m \xe9 ritmo. Processo que demora demais perde o sentido, e quem atrasa sem motivo trabalha contra a regra."],x.s)
C.ciI=w(["Art. 6\xba. Todos os sujeitos do processo devem cooperar entre si para que se obtenha, em tempo razo\xe1vel, decis\xe3o de m\xe9rito justa e efetiva."],x.s)
C.cH4=w(["coopera\xe7\xe3o processual: o dever de todos ajudarem o processo a andar direito, cada um fazendo a sua parte com lealdade.","decis\xe3o de m\xe9rito: a decis\xe3o sobre o pedido de verdade, quem tem raz\xe3o no fundo da briga, e n\xe3o s\xf3 sobre forma ou prazo.","tempo razo\xe1vel: dura\xe7\xe3o justa do processo, sem pressa que atropela a defesa e sem demora que esvazia o direito.","decis\xe3o efetiva: decis\xe3o que produz resultado na vida real, com cumprimento, pagamento ou entrega de verdade.","pontos controvertidos: os fatos e quest\xf5es em que os dois lados discordam e que precisam de prova e decis\xe3o."],x.s)
C.c0T=w(["Juiz, autor, r\xe9u e advogados.","Minist\xe9rio P\xfablico e auxiliares da Justi\xe7a.","Ningu\xe9m assiste de camarote."],x.s)
C.cXE=new A.a2(C.eI,[C.c0T,"Todos os sujeitos, sem exce\xe7\xe3o.","Quem coopera"],x.M)
C.caZ=w(["Juiz esclarece, organiza e avisa antes de decidir.","Partes entregam documentos e indicam as provas.","Prazos cumpridos, sem atraso de prop\xf3sito."],x.s)
C.cXM=new A.a2(C.eI,[C.caZ,"Cooperar n\xe3o \xe9 concordar com o outro lado.","Como coopera"],x.M)
C.cdr=w(["Decis\xe3o de m\xe9rito, sobre o pedido de verdade.","Justa no caso concreto e efetiva na pr\xe1tica.","Em tempo razo\xe1vel, sem eternidade."],x.s)
C.cXN=new A.a2(C.eI,[C.cdr,"O processo existe para resolver, n\xe3o para durar.","Para qu\xea"],x.M)
C.cxV=w([C.cXE,C.cXM,C.cXN],x.J)
C.cP2=w(["todos cooperam","decis\xe3o de m\xe9rito","tempo razo\xe1vel"],x.s)
C.cJZ=w(["Juiz organiza os pontos da briga","Partes entregam documentos e provas","Per\xedcia esclarece o fato decisivo","Decis\xe3o justa, efetiva e a tempo"],x.s)
C.ckv=w(["Quem","Como coopera"],x.s)
C.c0H=w(["Juiz","Esclarece e organiza os pontos"],x.s)
C.cg5=w(["Partes","Entregam documentos e indicam provas"],x.s)
C.csV=w(["Advogados","Cumprem prazos sem atraso in\xfatil"],x.s)
C.c9p=w([C.c0H,C.cg5,C.csV],x.E)
C.cYD=new A.a2(C.bZ,["Cada um faz a sua parte",C.ckv,C.c9p],x.M)
C.cU6=new A.a2(C.fQ,["Entenda o art. 6: coopera\xe7\xe3o para decidir o m\xe9rito, sem eternidade","Todos os sujeitos do processo cooperam entre si para obter, em tempo razo\xe1vel, decis\xe3o de m\xe9rito justa e efetiva.",C.c69,C.ciI,y.d,C.cH4,C.cxV,C.cP2,C.cJZ,C.cYD],x.M)
C.cjL=w(["motor queimado","per\xedcia na m\xe1quina","defeito de fabrica\xe7\xe3o"],x.s)
C.c6D=w(["A m\xe1quina de Paula para e a produ\xe7\xe3o atrasa","A ju\xedza organiza os dois pontos controvertidos","Paula e Jorge entregam documentos e a per\xedcia acontece","Jorge conserta a m\xe1quina e paga o preju\xedzo"],x.s)
C.cvn=w(["Lado","O que entregou"],x.s)
C.chU=w(["Paula","Notas dos pedidos e manuten\xe7\xe3o"],x.s)
C.c8J=w(["Jorge","Manual, laudo interno e t\xe9cnico"],x.s)
C.cii=w(["Ju\xedza","Pontos claros e decis\xe3o de m\xe9rito"],x.s)
C.cHk=w([C.chU,C.c8J,C.cii],x.E)
C.cZ2=new A.a2(C.bZ,["No caso da Paula",C.cvn,C.cHk],x.M)
C.cVo=new A.a2(C.eH,["Paula comprou uma m\xe1quina de costura industrial da f\xe1brica de Jorge para a sua confec\xe7\xe3o e, com tr\xeas meses de uso, o motor queimou e a produ\xe7\xe3o parou por duas semanas. Paula processou Jorge pedindo o conserto e o preju\xedzo dos pedidos atrasados, e Jorge respondeu que a m\xe1quina queimou por uso errado da equipe dela. Em vez de deixar a briga solta, a ju\xedza chamou os dois advogados, organizou os pontos controvertidos em duas perguntas claras, se o defeito era de fabrica\xe7\xe3o e qual foi o preju\xedzo real, e determinou uma per\xedcia na m\xe1quina. Paula entregou as notas dos pedidos cancelados e o registro de manuten\xe7\xe3o, Jorge entregou o manual, o laudo interno da f\xe1brica e liberou o t\xe9cnico para acompanhar a per\xedcia. Com o laudo mostrando defeito de fabrica\xe7\xe3o, a ju\xedza decidiu o m\xe9rito em poucos meses, condenando Jorge a consertar a m\xe1quina e pagar o preju\xedzo comprovado. Cada lado defendeu o seu interesse at\xe9 o fim, mas todos cooperaram para a decis\xe3o sair justa, efetiva e em tempo razo\xe1vel.","Paula, a f\xe1brica e a m\xe1quina que parou",C.cjL,C.c6D,C.cZ2],x.M)
C.cqi=w(["Pergunta: cooperar significa abrir m\xe3o da pr\xf3pria defesa para ajudar o outro lado? Resposta: n\xe3o. Cada parte continua defendendo o seu interesse. Cooperar \xe9 n\xe3o atrapalhar, entregar o que tem e ajudar o caso a ser bem decidido.","Pergunta: a coopera\xe7\xe3o \xe9 dever s\xf3 das partes? Resposta: n\xe3o. Todos os sujeitos do processo devem cooperar, e o juiz tem papel ativo de esclarecer, organizar e avisar as partes.","Pergunta: decis\xe3o de m\xe9rito \xe9 qualquer decis\xe3o do juiz? Resposta: n\xe3o. M\xe9rito \xe9 o fundo do pedido, quem tem raz\xe3o na briga. Decis\xe3o s\xf3 sobre forma ou prazo n\xe3o resolve o m\xe9rito.","Pergunta: tempo razo\xe1vel quer dizer processo o mais r\xe1pido poss\xedvel, mesmo atropelando a defesa? Resposta: n\xe3o. Razo\xe1vel \xe9 o equil\xedbrio, sem pressa que cala um lado e sem demora que faz o direito perder o sentido.","Pergunta: se uma parte esconde documento e atrasa de prop\xf3sito, ela fere s\xf3 a boa-f\xe9? Resposta: fere a boa-f\xe9 do art. 5 e tamb\xe9m o dever de coopera\xe7\xe3o do art. 6, pois trabalha contra a decis\xe3o justa e a tempo."],x.s)
C.d_Y=new A.a2(C.dZ,["Todos remam juntos para a decis\xe3o sair justa e a tempo","Juiz, autor, r\xe9u, advogados e auxiliares devem cooperar entre si para o processo chegar, em tempo razo\xe1vel, a uma decis\xe3o de m\xe9rito justa e que funcione na vida real.","Cooperar n\xe3o \xe9 abrir m\xe3o da pr\xf3pria defesa nem concordar com o outro lado. \xc9 cada um fazer a sua parte para o caso andar direito: o juiz esclarece o que est\xe1 confuso e organiza os pontos da briga, as partes entregam os documentos que t\xeam, indicam as provas de verdade e n\xe3o criam atraso in\xfatil. Quando todos cooperam, o juiz decide sobre o m\xe9rito, que \xe9 o pedido de verdade, em vez de o processo morrer em discuss\xf5es de forma e prazo.",C.cU6,C.cVo,C.cqi,"metodo_leigo_cpc_lote_005_008_2026_12_20"],x.M)
C.c4U=w(["A Constitui\xe7\xe3o vem primeiro: ela \xe9 a lei maior e nenhuma regra do processo pode passar por cima dela.","O CPC organiza o caminho: prazos, audi\xeancias, provas e decis\xf5es seguem o C\xf3digo, sempre lidos com a Constitui\xe7\xe3o ao lado.","Ser ouvido \xe9 direito: ningu\xe9m perde uma causa sem ter chance de falar, apresentar prova e se defender.","Igualdade entre os lados: o juiz trata autor e r\xe9u com as mesmas oportunidades, sem favorecer um deles.","Decis\xe3o precisa de motivo: o juiz explica por que decidiu, para a parte entender e poder recorrer.","Se o processo fere a Constitui\xe7\xe3o: a decis\xe3o pode ser anulada e o ato refeito do jeito certo."],x.s)
C.c6h=w(["Art. 1\xba. O processo civil ser\xe1 ordenado, disciplinado e interpretado conforme os valores e as normas fundamentais estabelecidos na Constitui\xe7\xe3o da Rep\xfablica Federativa do Brasil, observando-se as disposi\xe7\xf5es deste C\xf3digo."],x.s)
C.cdJ=w(["valores e normas fundamentais: as garantias grandes da Constitui\xe7\xe3o, como igualdade, defesa e devido processo legal.","devido processo legal: ningu\xe9m perde direito sem um processo justo, com chance de se defender.","contradit\xf3rio: o direito de saber o que o outro lado disse e responder antes da decis\xe3o.","ampla defesa: poder usar os meios legais para se defender, com advogado, provas e recursos."],x.s)
C.cQh=w(["Constitui\xe7\xe3o primeiro","ser ouvido","se defender","igualdade"],x.s)
C.cvX=w(["A Constitui\xe7\xe3o fixa as garantias","O CPC organiza o caminho do processo","Cada regra \xe9 lida conforme a Constitui\xe7\xe3o","Ato que fere a garantia pode ser anulado"],x.s)
C.cgf=w(["Pe\xe7a","Papel"],x.s)
C.cml=w(["Constitui\xe7\xe3o","Fixa os direitos e mede o processo"],x.s)
C.crj=w(["CPC","Organiza prazos, audi\xeancia e provas"],x.s)
C.cjN=w(["Juiz","Aplica os dois juntos, ouvindo os lados"],x.s)
C.c3Q=w([C.cml,C.crj,C.cjN],x.E)
C.cYd=new A.a2(C.bZ,["A r\xe9gua e o caminho",C.cgf,C.c3Q],x.M)
C.cLb=w(["A Constitui\xe7\xe3o mede o processo inteiro.","Regra do CPC se l\xea conforme ela."],x.s)
C.cWV=new A.a2(C.bI,["A r\xe9gua",C.cLb,"Constitui\xe7\xe3o primeiro, C\xf3digo depois."],x.M)
C.c0C=w(["Ser ouvido e se defender.","Igualdade de oportunidades entre os lados."],x.s)
C.cX3=new A.a2(C.bI,["Direitos no caminho",C.c0C,"Ningu\xe9m \xe9 calado no processo."],x.M)
C.cd5=w(["Ato contr\xe1rio \xe0 Constitui\xe7\xe3o pode cair.","A decis\xe3o pode ser anulada e refeita."],x.s)
C.cXk=new A.a2(C.bI,["Se ferir",C.cd5,"Processo injusto n\xe3o se sustenta."],x.M)
C.cOY=w([C.cWV,C.cX3,C.cXk],x.J)
C.d_t=new A.a2(C.GL,["Entenda o art. 1: a Constitui\xe7\xe3o manda no processo","Ordenar, disciplinar e interpretar o processo civil sempre passa pelos valores e pelas normas fundamentais da Constitui\xe7\xe3o.",C.c4U,C.c6h,y.d,C.cdJ,C.cQh,C.cvX,C.cYd,C.cOY],x.M)
C.cc2=w(["ser ouvida","mostrar os comprovantes","igualdade entre os lados"],x.s)
C.c2G=w(["O fornecedor cobra a d\xedvida na Justi\xe7a","Na audi\xeancia, L\xfacia \xe9 cortada toda vez que tenta falar","A garantia de ser ouvida \xe9 ferida","L\xfacia recorre e o ato pode ser anulado e refeito"],x.s)
C.cdj=w(["Lado","Direito"],x.s)
C.c59=w(["Fornecedor","Ser ouvido e apresentar a cobran\xe7a"],x.s)
C.cj9=w(["L\xfacia","Ser ouvida e mostrar os comprovantes"],x.s)
C.c7r=w(["Juiz","Ouvir os dois com igualdade"],x.s)
C.cJd=w([C.c59,C.cj9,C.c7r],x.E)
C.cYI=new A.a2(C.bZ,["Na audi\xeancia da L\xfacia",C.cdj,C.cJd],x.M)
C.cZz=new A.a2(C.GN,["L\xfacia quer ser ouvida na sua causa","L\xfacia tem uma lojinha e foi processada por um fornecedor que cobra uma d\xedvida que ela diz j\xe1 ter pago. Na audi\xeancia, o juiz ouve o fornecedor com calma, mas corta L\xfacia toda vez que ela tenta mostrar os comprovantes de pagamento e encerra sem deixar ela falar. Isso fere o art. 1: o processo precisa respeitar a Constitui\xe7\xe3o, que garante a L\xfacia ser ouvida, se defender e ser tratada com igualdade. L\xfacia pode recorrer mostrando que foi calada, e a decis\xe3o tomada sem ouvir o lado dela pode ser anulada para o ato ser refeito ouvindo os dois lados.",C.cc2,C.c2G,C.cYI],x.M)
C.cqy=w(["Pergunta: o CPC manda sozinho, sem olhar a Constitui\xe7\xe3o? Resposta: n\xe3o. Ele \xe9 ordenado, disciplinado e interpretado conforme a Constitui\xe7\xe3o.","Pergunta: o juiz pode decidir sem ouvir um dos lados para andar mais r\xe1pido? Resposta: n\xe3o. Ser ouvido e se defender \xe9 garantia constitucional.","Pergunta: igualdade no processo \xe9 tratar os dois lados sempre id\xeantico? Resposta: \xe9 dar oportunidades iguais, corrigindo desigualdade real quando a lei manda.","Pergunta: decis\xe3o sem motivo vale se o juiz tiver certeza? Resposta: n\xe3o. A decis\xe3o precisa ser fundamentada para a parte entender e recorrer.","Pergunta: ato do processo que fere a Constitui\xe7\xe3o fica valendo? Resposta: pode ser anulado, porque a Constitui\xe7\xe3o \xe9 a lei maior."],x.s)
C.d_Z=new A.a2(C.dZ,["O processo segue a Constitui\xe7\xe3o, do come\xe7o ao fim","O C\xf3digo de Processo Civil n\xe3o manda sozinho. Ele \xe9 lido e aplicado conforme a Constitui\xe7\xe3o, respeitando direitos como ser ouvido, se defender e ser tratado com igualdade.","Se uma regra do processo for aplicada de um jeito que cala uma das partes, impede a defesa ou trata os dois lados de forma desigual sem motivo, esse jeito est\xe1 errado. A Constitui\xe7\xe3o \xe9 a r\xe9gua que mede o processo inteiro.",C.d_t,C.cZz,C.cqy,"metodo_leigo_piloto_cpc_art1_mason_2026_12_20"],x.M)
C.c58=w(["Art. 12. Os ju\xedzes e os tribunais atender\xe3o, preferencialmente, \xe0 ordem cronol\xf3gica de conclus\xe3o para proferir senten\xe7a ou ac\xf3rd\xe3o.","\xa7 1\xba A lista de processos aptos a julgamento dever\xe1 estar permanentemente \xe0 disposi\xe7\xe3o para consulta p\xfablica em cart\xf3rio e na rede mundial de computadores.","\xa7 2\xba Est\xe3o exclu\xeddos da regra do caput :","I - as senten\xe7as proferidas em audi\xeancia, homologat\xf3rias de acordo ou de improced\xeancia liminar do pedido;","II - o julgamento de processos em bloco para aplica\xe7\xe3o de tese jur\xeddica firmada em julgamento de casos repetitivos;","III - o julgamento de recursos repetitivos ou de incidente de resolu\xe7\xe3o de demandas repetitivas;","IV - as decis\xf5es proferidas com base nos arts. 485 e 932;","V - o julgamento de embargos de declara\xe7\xe3o;","VI - o julgamento de agravo interno;","VII - as prefer\xeancias legais e as metas estabelecidas pelo Conselho Nacional de Justi\xe7a;","VIII - os processos criminais, nos \xf3rg\xe3os jurisdicionais que tenham compet\xeancia penal;","IX - a causa que exija urg\xeancia no julgamento, assim reconhecida por decis\xe3o fundamentada.","\xa7 3\xba Ap\xf3s elabora\xe7\xe3o de lista pr\xf3pria, respeitar-se-\xe1 a ordem cronol\xf3gica das conclus\xf5es entre as prefer\xeancias legais.","\xa7 4\xba Ap\xf3s a inclus\xe3o do processo na lista de que trata o \xa7 1\xba, o requerimento formulado pela parte n\xe3o altera a ordem cronol\xf3gica para a decis\xe3o, exceto quando implicar a reabertura da instru\xe7\xe3o ou a convers\xe3o do julgamento em dilig\xeancia.","\xa7 5\xba Decidido o requerimento previsto no \xa7 4\xba, o processo retornar\xe1 \xe0 mesma posi\xe7\xe3o em que anteriormente se encontrava na lista.","\xa7 6\xba Ocupar\xe1 o primeiro lugar na lista prevista no \xa7 1\xba ou, conforme o caso, no \xa7 3\xba, o processo que:","I - tiver sua senten\xe7a ou ac\xf3rd\xe3o anulado, salvo quando houver necessidade de realiza\xe7\xe3o de dilig\xeancia ou de complementa\xe7\xe3o da instru\xe7\xe3o;","II - se enquadrar na hip\xf3tese do art. 1.040, inciso II."],x.s)
C.cHB=w(["A fila \xe9 pela conclus\xe3o: ju\xedzes e tribunais atendem preferencialmente \xe0 ordem cronol\xf3gica em que os processos ficaram prontos para senten\xe7a ou ac\xf3rd\xe3o, e a lista dos aptos a julgamento fica permanentemente dispon\xedvel para consulta p\xfablica em cart\xf3rio e na rede mundial de computadores.","Nove exclus\xf5es podem passar na frente: senten\xe7as em audi\xeancia, homologat\xf3rias de acordo ou de improced\xeancia liminar do pedido; julgamento em bloco para aplicar tese de casos repetitivos; recursos repetitivos e incidente de resolu\xe7\xe3o de demandas repetitivas; decis\xf5es dos arts. 485 e 932; embargos de declara\xe7\xe3o; agravo interno; prefer\xeancias legais e metas do Conselho Nacional de Justi\xe7a; processos criminais nos \xf3rg\xe3os com compet\xeancia penal; e causa urgente assim reconhecida por decis\xe3o fundamentada.","Prefer\xeancia legal tem fila pr\xf3pria: depois de elaborada a lista pr\xf3pria das prefer\xeancias, respeita-se a ordem cronol\xf3gica das conclus\xf5es tamb\xe9m entre elas, para um preferencial n\xe3o furar o outro sem crit\xe9rio.","Pedido novo n\xe3o compra lugar: depois que o processo entra na lista, requerimento da parte n\xe3o altera a ordem cronol\xf3gica, exceto quando implicar reabertura da instru\xe7\xe3o ou convers\xe3o do julgamento em dilig\xeancia.","Quem sai para dilig\xeancia volta ao mesmo lugar: decidido o requerimento que reabriu a instru\xe7\xe3o ou converteu o julgamento em dilig\xeancia, o processo retorna \xe0 mesma posi\xe7\xe3o que ocupava antes na lista.","Primeiro lugar em dois casos: ocupa o primeiro lugar da lista o processo com senten\xe7a ou ac\xf3rd\xe3o anulado, salvo se precisar de dilig\xeancia ou complementa\xe7\xe3o da instru\xe7\xe3o, e tamb\xe9m o processo enquadrado no art. 1.040, inciso II, o reexame pelo tribunal de origem depois da tese firmada em recurso repetitivo."],x.s)
C.cvG=w(["Ordem cronol\xf3gica de conclus\xe3o para senten\xe7a ou ac\xf3rd\xe3o.","Lista p\xfablica em cart\xf3rio e na internet."],x.s)
C.cXx=new A.a2(C.eI,[C.cvG,"Quem ficou pronto primeiro, julga primeiro.","A fila"],x.M)
C.cy3=w(["Acordo homologado, improced\xeancia liminar e senten\xe7a em audi\xeancia.","Repetitivos, embargos de declara\xe7\xe3o e agravo interno.","Prefer\xeancias legais, metas do CNJ, criminais e urg\xeancia fundamentada."],x.s)
C.cXD=new A.a2(C.eI,[C.cy3,"S\xf3 as exclus\xf5es escritas furam a fila.","Quem passa na frente"],x.M)
C.cEj=w(["Pedido novo n\xe3o muda a posi\xe7\xe3o, salvo reabertura da instru\xe7\xe3o ou dilig\xeancia.","Depois da dilig\xeancia, volta \xe0 mesma posi\xe7\xe3o.","Senten\xe7a anulada e hip\xf3tese do art. 1.040, inciso II, v\xe3o ao primeiro lugar."],x.s)
C.cXR=new A.a2(C.eI,[C.cEj,"Ningu\xe9m perde o lugar por pedir.","Lugar protegido"],x.M)
C.cls=w([C.cXx,C.cXD,C.cXR],x.J)
C.cGU=w(["conclus\xe3o: o momento em que o processo, j\xe1 pronto, chega ao juiz ou relator para senten\xe7a ou ac\xf3rd\xe3o. \xc9 dessa data que a fila conta.","ordem cronol\xf3gica: julgar na sequ\xeancia do tempo, quem ficou pronto primeiro \xe9 decidido primeiro, de prefer\xeancia.","lista de processos aptos a julgamento: a fila p\xfablica dos processos prontos para decis\xe3o, consult\xe1vel em cart\xf3rio e na internet.","prefer\xeancias legais: prioridades que a lei d\xe1 a certas pessoas ou causas, organizadas em lista pr\xf3pria com ordem cronol\xf3gica entre elas.","convers\xe3o do julgamento em dilig\xeancia: pausa no julgamento para colher uma prova ou esclarecer um ponto antes de decidir.","casos repetitivos: muitos processos iguais sobre a mesma quest\xe3o, julgados com uma tese \xfanica que depois \xe9 aplicada em bloco."],x.s)
C.cwJ=w(["ordem cronol\xf3gica de conclus\xe3o","lista p\xfablica","exclus\xf5es escritas na lei"],x.s)
C.cyo=w(["O processo fica concluso para senten\xe7a","Entra na lista p\xfablica de julgamento","Exclus\xf5es da lei podem passar na frente","Senten\xe7a sai na ordem da fila"],x.s)
C.caI=w(["Situa\xe7\xe3o","Lugar"],x.s)
C.c0q=w(["Processo concluso","Na ordem cronol\xf3gica da lista"],x.s)
C.cNo=w(["Acordo, urg\xeancia e prefer\xeancias","Exclu\xeddos da fila comum"],x.s)
C.c7g=w(["Senten\xe7a anulada","Primeiro lugar da lista"],x.s)
C.c6Q=w([C.c0q,C.cNo,C.c7g],x.E)
C.cYe=new A.a2(C.bZ,["A fila da senten\xe7a",C.caI,C.c6Q],x.M)
C.cUX=new A.a2(C.GM,[y.d,C.c58,C.cHB,C.cls,"Ordem cronol\xf3gica de conclus\xe3o para senten\xe7a ou ac\xf3rd\xe3o, com lista p\xfablica, exclus\xf5es expressas, prefer\xeancias em lista pr\xf3pria e retorno ao primeiro lugar nas hip\xf3teses previstas.",C.cGU,"Entenda o art. 12: fila p\xfablica para sentenciar",C.cwJ,C.cyo,C.cYe],x.M)
C.c3o=w(["lista consultada pela internet","dilig\xeancia sem perder o lugar","senten\xe7a anulada volta ao topo"],x.s)
C.c3c=w(["O processo de Carlos fica concluso","Ele acompanha a lista p\xfablica","A dilig\xeancia pausa e ele volta \xe0 mesma posi\xe7\xe3o","Anulada a senten\xe7a, ele vai ao primeiro lugar"],x.s)
C.cDQ=w(["Momento","Posi\xe7\xe3o"],x.s)
C.c5W=w(["Conclus\xe3o para senten\xe7a","Entra na lista p\xfablica"],x.s)
C.c9a=w(["Pedido de pressa","N\xe3o muda o lugar"],x.s)
C.cAg=w(["Senten\xe7a anulada","Primeiro lugar para nova decis\xe3o"],x.s)
C.cvJ=w([C.c5W,C.c9a,C.cAg],x.E)
C.cYy=new A.a2(C.bZ,["Na fila do Carlos",C.cDQ,C.cvJ],x.M)
C.cV8=new A.a2(C.eH,["Carlos processou a construtora que atrasou a entrega do apartamento dele e, depois da audi\xeancia e das provas, o processo ficou concluso para senten\xe7a, entrando na lista p\xfablica que ele passou a consultar pela internet. Carlos viu outros casos serem decididos antes do dele sem que isso fosse furo de fila: uma vizinha fechou acordo em audi\xeancia e teve a senten\xe7a homologat\xf3ria na hora, um pedido sem fundamento foi julgado improcedente liminarmente, dezenas de processos iguais sobre a mesma taxa foram decididos em bloco com a tese dos casos repetitivos, um recurso repetitivo e um incidente de resolu\xe7\xe3o de demandas repetitivas foram julgados pelo tribunal, decis\xf5es de extin\xe7\xe3o e decis\xf5es do relator sa\xedram pelos arts. 485 e 932, embargos de declara\xe7\xe3o e um agravo interno foram resolvidos fora da fila, uma idosa com prefer\xeancia legal e uma meta do Conselho Nacional de Justi\xe7a avan\xe7aram, um processo criminal da mesma vara com compet\xeancia penal foi julgado antes e um caso de urg\xeancia, reconhecida em decis\xe3o fundamentada, passou na frente. Entre os preferenciais, Carlos percebeu que tamb\xe9m havia ordem: a lista pr\xf3pria respeitava a cronologia das conclus\xf5es. Ele apresentou um requerimento pedindo pressa e o lugar dele n\xe3o mudou, porque pedido da parte n\xe3o altera a ordem. Quando o juiz converteu o julgamento em dilig\xeancia para ouvir uma testemunha que faltava, o processo saiu da fila por um tempo e, decidida a dilig\xeancia, voltou exatamente \xe0 mesma posi\xe7\xe3o. No fim, a senten\xe7a saiu, a construtora recorreu e o tribunal anulou a decis\xe3o por falta de fundamenta\xe7\xe3o: sem necessidade de nova prova, o processo de Carlos ocupou o primeiro lugar da lista para a nova senten\xe7a, do mesmo jeito que aconteceria com um caso enquadrado no art. 1.040, inciso II, voltando para reexame depois de tese firmada em recurso repetitivo.","Carlos acompanha o lugar dele na lista",C.c3o,C.c3c,C.cYy],x.M)
C.cdH=w(["Pergunta: a ordem cronol\xf3gica \xe9 absoluta, sem nenhuma exce\xe7\xe3o? Resposta: n\xe3o. Ela \xe9 preferencial e o \xa7 2\xba exclui nove grupos, como acordo homologado, embargos de declara\xe7\xe3o, prefer\xeancias legais e urg\xeancia fundamentada.","Pergunta: a fila conta da data em que a a\xe7\xe3o foi protocolada? Resposta: n\xe3o. Conta da conclus\xe3o, quando o processo ficou pronto para senten\xe7a ou ac\xf3rd\xe3o nas m\xe3os do juiz ou do relator.","Pergunta: apresentar um requerimento pedindo pressa faz o processo andar na lista? Resposta: n\xe3o. Depois da inclus\xe3o na lista, o requerimento n\xe3o altera a ordem, exceto se implicar reabertura da instru\xe7\xe3o ou convers\xe3o do julgamento em dilig\xeancia, e nesse caso o processo depois retorna \xe0 mesma posi\xe7\xe3o.","Pergunta: quem tem prefer\xeancia legal fura at\xe9 os outros preferenciais mais antigos? Resposta: n\xe3o. Elaborada a lista pr\xf3pria, respeita-se a ordem cronol\xf3gica das conclus\xf5es entre as prefer\xeancias legais.","Pergunta: senten\xe7a anulada volta para o fim da fila? Resposta: n\xe3o. O processo ocupa o primeiro lugar da lista, salvo se houver necessidade de dilig\xeancia ou complementa\xe7\xe3o da instru\xe7\xe3o. O mesmo primeiro lugar vale para a hip\xf3tese do art. 1.040, inciso II."],x.s)
C.d0_=new A.a2(C.dZ,["Senten\xe7a na ordem da fila, sem furar sem motivo","Ju\xedzes e tribunais devem sentenciar e julgar seguindo, de prefer\xeancia, a ordem cronol\xf3gica em que os processos ficaram prontos para decis\xe3o. A lista de espera \xe9 p\xfablica, e s\xf3 os casos que a pr\xf3pria regra exclui podem passar na frente.","A fila conta da conclus\xe3o, o momento em que o processo chega pronto \xe0s m\xe3os do juiz ou do relator para senten\xe7a ou ac\xf3rd\xe3o. Quem concluiu primeiro, em regra, \xe9 julgado primeiro, e qualquer pessoa pode consultar a lista no cart\xf3rio e na internet. As exclus\xf5es cobrem decis\xf5es que nascem prontas ou urgentes, como acordo homologado, embargos de declara\xe7\xe3o, prefer\xeancias legais, metas do Conselho Nacional de Justi\xe7a e urg\xeancia reconhecida em decis\xe3o fundamentada. Pedido novo da parte n\xe3o muda o lugar na fila, salvo se reabrir a instru\xe7\xe3o ou virar dilig\xeancia, e processo com senten\xe7a anulada ou na hip\xf3tese do art. 1.040, inciso II, volta para o primeiro lugar.",C.cUX,C.cV8,C.cdH,"metodo_leigo_cpc_lote_009_012_2026_12_20"],x.M)
C.c5n=w(["Art. 11. Todos os julgamentos dos \xf3rg\xe3os do Poder Judici\xe1rio ser\xe3o p\xfablicos, e fundamentadas todas as decis\xf5es, sob pena de nulidade.","Par\xe1grafo \xfanico. Nos casos de segredo de justi\xe7a, pode ser autorizada a presen\xe7a somente das partes, de seus advogados, de defensores p\xfablicos ou do Minist\xe9rio P\xfablico."],x.s)
C.c2I=w(["Julgamento p\xfablico \xe9 a regra: qualquer pessoa pode entrar na sala, assistir \xe0 sess\xe3o e acompanhar o que os julgadores decidem.","Publicidade protege todo mundo: com a porta aberta, a sociedade fiscaliza a Justi\xe7a e as partes sabem que nada foi combinado escondido.","Toda decis\xe3o tem fundamento: o juiz escreve os motivos de fato e de direito que levaram \xe0quele resultado, enfrentando os argumentos capazes de mudar a conclus\xe3o.","Sem fundamento, a decis\xe3o \xe9 nula: a falta de explica\xe7\xe3o n\xe3o \xe9 detalhe de estilo, \xe9 defeito grave que derruba a decis\xe3o.","Segredo de justi\xe7a fecha a porta: nos casos que a lei protege, como muitos de fam\xedlia e de intimidade, pode ser autorizada s\xf3 a presen\xe7a das partes, dos advogados, dos defensores p\xfablicos e do Minist\xe9rio P\xfablico.","Segredo n\xe3o dispensa fundamento: mesmo com a sala fechada, a decis\xe3o continua precisando explicar os motivos para quem tem acesso ao processo."],x.s)
C.cx2=w(["Qualquer pessoa assiste ao julgamento.","A sociedade fiscaliza a Justi\xe7a trabalhando."],x.s)
C.cXH=new A.a2(C.eI,[C.cx2,"Justi\xe7a escondida n\xe3o \xe9 a regra.","Porta aberta"],x.M)
C.cr8=w(["Toda decis\xe3o explica o porqu\xea.","Sem fundamento, a decis\xe3o \xe9 nula."],x.s)
C.cXL=new A.a2(C.eI,[C.cr8,"Decidir sem explicar n\xe3o vale.","Motivo escrito"],x.M)
C.cd3=w(["S\xf3 partes, advogados, defensores p\xfablicos e Minist\xe9rio P\xfablico podem estar presentes.","O fundamento continua obrigat\xf3rio."],x.s)
C.cXB=new A.a2(C.eI,[C.cd3,"Fecha a porta, n\xe3o apaga o motivo.","Segredo de justi\xe7a"],x.M)
C.csI=w([C.cXH,C.cXL,C.cXB],x.J)
C.ca8=w(["julgamento p\xfablico: sess\xe3o aberta, que qualquer pessoa pode assistir e acompanhar.","decis\xe3o fundamentada: decis\xe3o que escreve os motivos de fato e de direito do resultado.","nulidade: defeito grave que faz a decis\xe3o cair e precisar ser refeita.","segredo de justi\xe7a: prote\xe7\xe3o que restringe o acesso ao processo e \xe0 sala de julgamento nos casos previstos em lei.","\xf3rg\xe3os do Poder Judici\xe1rio: ju\xedzes, tribunais e demais \xf3rg\xe3os que julgam causas."],x.s)
C.c0r=w(["julgamento p\xfablico","decis\xe3o fundamentada","sem fundamento \xe9 nula"],x.s)
C.czl=w(["A sess\xe3o acontece de porta aberta","Advogados e partes s\xe3o ouvidos","O juiz decide escrevendo os motivos","Quem perde entende e pode recorrer"],x.s)
C.chG=w(["Regra","Efeito"],x.s)
C.cpe=w(["Publicidade","Qualquer pessoa assiste ao julgamento"],x.s)
C.cfn=w(["Fundamenta\xe7\xe3o","Motivos de fato e de direito escritos"],x.s)
C.c7T=w(["Segredo de justi\xe7a","Sala restrita, fundamento continua"],x.s)
C.c8g=w([C.cpe,C.cfn,C.c7T],x.E)
C.cYO=new A.a2(C.bZ,["Porta e motivo",C.chG,C.c8g],x.M)
C.cUZ=new A.a2(C.GM,[y.d,C.c5n,C.c2I,C.csI,"Julgamentos p\xfablicos e decis\xf5es fundamentadas, sob pena de nulidade, com presen\xe7a restrita apenas nos casos de segredo de justi\xe7a.",C.ca8,"Entenda o art. 11: porta aberta e motivo escrito",C.c0r,C.czl,C.cYO],x.M)
C.cLh=w(["porta aberta no f\xf3rum","motivos escritos na senten\xe7a","guarda em segredo de justi\xe7a"],x.s)
C.c_e=w(["Fernanda entra e assiste ao julgamento","A ju\xedza explica provas, laudo e lei","Quem perdeu l\xea os motivos e recorre","Na guarda da prima, a sala fecha e o fundamento fica"],x.s)
C.cpq=w(["Caso","Como foi"],x.s)
C.cB4=w(["Indeniza\xe7\xe3o","P\xfablico, com Fernanda na plateia"],x.s)
C.ccv=w(["Guarda dos filhos","Segredo, s\xf3 pessoas autorizadas"],x.s)
C.cnh=w(["As duas decis\xf5es","Fundamentadas, sob pena de nulidade"],x.s)
C.cRg=w([C.cB4,C.ccv,C.cnh],x.E)
C.cYm=new A.a2(C.bZ,["Nos dois julgamentos",C.cpq,C.cRg],x.M)
C.cVm=new A.a2(C.eH,["Fernanda \xe9 estudante de Direito e foi assistir, como qualquer pessoa do p\xfablico, ao julgamento de uma a\xe7\xe3o de indeniza\xe7\xe3o no f\xf3rum da cidade dela. A porta da sala estava aberta, ela sentou nos bancos do fundo e acompanhou os advogados falando e a ju\xedza decidindo. Na senten\xe7a, a ju\xedza n\xe3o escreveu s\xf3 o resultado: explicou quais provas convenceram, por que um laudo valeu mais que o outro e qual lei sustentava a condena\xe7\xe3o, de modo que quem perdeu entendeu os motivos e p\xf4de recorrer apontando onde discordava. Meses depois, Fernanda acompanhou a prima num processo de guarda dos filhos que tramitava em segredo de justi\xe7a. Dessa vez, a porta ficou fechada para o p\xfablico e s\xf3 entraram as partes, os advogados e o promotor de justi\xe7a, para proteger a intimidade das crian\xe7as. Mesmo assim, a decis\xe3o sobre a guarda veio escrita com todos os motivos, porque segredo fecha a sala, mas n\xe3o dispensa o fundamento. Se a ju\xedza tivesse decidido qualquer um dos dois casos sem explicar o porqu\xea, a decis\xe3o seria nula.","Fernanda assiste ao julgamento e l\xea os motivos",C.cLh,C.c_e,C.cYm],x.M)
C.ceX=w(["Pergunta: julgamento p\xfablico quer dizer que todo processo pode ser exposto sem limite? Resposta: n\xe3o. Nos casos de segredo de justi\xe7a, a presen\xe7a pode ficar restrita \xe0s partes, advogados, defensores p\xfablicos e Minist\xe9rio P\xfablico.","Pergunta: decis\xe3o sem fundamento vale se o resultado estiver certo? Resposta: n\xe3o. Todas as decis\xf5es devem ser fundamentadas, sob pena de nulidade, mesmo quando o julgador tem certeza do resultado.","Pergunta: no segredo de justi\xe7a, o juiz pode decidir sem explicar os motivos? Resposta: n\xe3o. O segredo restringe quem assiste e quem acessa, mas a fundamenta\xe7\xe3o continua obrigat\xf3ria.","Pergunta: quem pode estar presente num julgamento em segredo de justi\xe7a? Resposta: somente as partes, seus advogados, defensores p\xfablicos ou o Minist\xe9rio P\xfablico, quando autorizada essa presen\xe7a restrita.","Pergunta: fundamentar \xe9 repetir o texto da lei na decis\xe3o? Resposta: n\xe3o. \xc9 explicar os motivos do caso concreto, ligando os fatos e as provas \xe0 conclus\xe3o, enfrentando os argumentos importantes das partes."],x.s)
C.d00=new A.a2(C.dZ,["Julgamento \xe0s claras e decis\xe3o explicada","Todo julgamento do Poder Judici\xe1rio \xe9 p\xfablico e toda decis\xe3o precisa ser fundamentada, com os motivos escritos. Decis\xe3o sem fundamento \xe9 nula. S\xf3 nos casos de segredo de justi\xe7a a presen\xe7a na sala pode ficar restrita \xe0s pessoas autorizadas.","Publicidade quer dizer que qualquer pessoa pode assistir ao julgamento e saber o que foi decidido, para a Justi\xe7a n\xe3o trabalhar escondida. Fundamenta\xe7\xe3o quer dizer que o juiz explica por que decidiu daquele jeito, enfrentando os argumentos importantes das partes. No segredo de justi\xe7a, como em muitos casos de fam\xedlia, a porta fecha para o p\xfablico, mas a decis\xe3o continua precisando de fundamento do mesmo jeito.",C.cUZ,C.cVm,C.ceX,"metodo_leigo_cpc_lote_009_012_2026_12_20"],x.M)
C.cH3=w(["Art. 9\xba. N\xe3o se proferir\xe1 decis\xe3o contra uma das partes sem que ela seja previamente ouvida.","Par\xe1grafo \xfanico. O disposto no caput n\xe3o se aplica:","I - \xe0 tutela provis\xf3ria de urg\xeancia;","II - \xe0s hip\xf3teses de tutela da evid\xeancia previstas no art. 311, incisos II e III;","III - \xe0 decis\xe3o prevista no art. 701."],x.s)
C.c9O=w(["A regra \xe9 ouvir antes: se a decis\xe3o vai prejudicar uma das partes, ela precisa ter sido chamada a falar antes de a decis\xe3o sair.","Oitiva de verdade, n\xe3o de faz de conta: a pessoa precisa saber do que est\xe1 sendo acusada ou cobrada e ter prazo e meio para responder e apresentar prova.","Primeira exce\xe7\xe3o, a urg\xeancia: na tutela provis\xf3ria de urg\xeancia, quando esperar pode causar dano grave ou fazer o direito desaparecer, o juiz pode decidir na hora e ouvir a outra parte logo depois.","Segunda exce\xe7\xe3o, a evid\xeancia dos incisos II e III do art. 311: cabe decidir antes quando fica caracterizado abuso do direito de defesa ou prop\xf3sito de enrolar, e tamb\xe9m no pedido de devolu\xe7\xe3o de bem fundado em prova documental de contrato de dep\xf3sito, com ordem de entrega do objeto guardado sob pena de multa.","Terceira exce\xe7\xe3o, a monit\xf3ria do art. 701: havendo prova escrita sem for\xe7a de t\xedtulo executivo, o juiz expede de in\xedcio o mandado de pagamento, de entrega de coisa ou de cumprimento de obriga\xe7\xe3o de fazer ou n\xe3o fazer, e o r\xe9u se defende depois, por embargos.","Fora dessas tr\xeas, n\xe3o tem atalho: decis\xe3o contra quem nunca foi ouvido fere o contradit\xf3rio e pode ser anulada, para o ato ser refeito com a oitiva que faltou."],x.s)
C.cAR=w(["Decis\xe3o contra uma parte s\xf3 depois de ouvi-la.","Ela conhece o pedido e pode responder e provar."],x.s)
C.cXC=new A.a2(C.eI,[C.cAR,"Primeiro ouve, depois decide.","A regra"],x.M)
C.ch_=w(["Urg\xeancia que n\xe3o pode esperar a resposta.","Evid\xeancia dos incisos II e III do art. 311.","Mandado inicial da monit\xf3ria, do art. 701."],x.s)
C.cXF=new A.a2(C.eI,[C.ch_,"Exce\xe7\xe3o fechada, n\xe3o \xe9 carta branca.","As tr\xeas exce\xe7\xf5es"],x.M)
C.cnD=w(["A parte atingida \xe9 ouvida logo em seguida.","Na monit\xf3ria, a defesa vem por embargos."],x.s)
C.cXA=new A.a2(C.eI,[C.cnD,"A oitiva atrasa na exce\xe7\xe3o, n\xe3o desaparece.","Depois da exce\xe7\xe3o"],x.M)
C.cdT=w([C.cXC,C.cXF,C.cXA],x.J)
C.ckm=w(["previamente ouvida: chamada a se manifestar antes da decis\xe3o, com chance real de responder e provar.","contradit\xf3rio pr\xe9vio: saber o que o outro lado pediu e poder responder antes de o juiz decidir contra voc\xea.","tutela provis\xf3ria de urg\xeancia: decis\xe3o r\xe1pida e tempor\xe1ria para evitar dano grave enquanto o processo n\xe3o termina.","tutela da evid\xeancia: decis\xe3o antecipada quando o direito de quem pede aparece muito claro nas provas, nas hip\xf3teses que a lei lista.","a\xe7\xe3o monit\xf3ria: cobran\xe7a ou pedido de entrega com prova escrita sem for\xe7a de t\xedtulo executivo, que come\xe7a com um mandado do juiz e admite defesa por embargos."],x.s)
C.c60=w(["ouvir antes de decidir contra","tr\xeas exce\xe7\xf5es fechadas","oitiva depois, n\xe3o some"],x.s)
C.c5K=w(["Pedido contra uma das partes chega","A regra manda ouvir essa parte antes","Na exce\xe7\xe3o, decide e ouve logo depois","Fora das tr\xeas, decis\xe3o sem oitiva cai"],x.s)
C.cHL=w(["Situa\xe7\xe3o","Oitiva"],x.s)
C.cDE=w(["Caso comum","Antes da decis\xe3o contra"],x.s)
C.cvr=w(["Urg\xeancia e evid\xeancia dos incisos II e III","Depois da decis\xe3o r\xe1pida"],x.s)
C.cnC=w(["Monit\xf3ria do art. 701","Defesa por embargos"],x.s)
C.c6p=w([C.cDE,C.cvr,C.cnC],x.E)
C.cYw=new A.a2(C.bZ,["Regra e exce\xe7\xf5es",C.cHL,C.c6p],x.M)
C.cUW=new A.a2(C.GM,[y.d,C.cH3,C.c9O,C.cdT,"Decis\xe3o contra uma das partes exige oitiva pr\xe9via dela, salvo tutela provis\xf3ria de urg\xeancia, tutela da evid\xeancia dos incisos II e III do art. 311 e a decis\xe3o do art. 701.",C.ckm,"Entenda o art. 9: primeiro ouve, depois decide contra",C.c60,C.c5K,C.cYw],x.M)
C.cNi=w(["comprovantes de Pix","cirurgia urgente da m\xe3e","cheque prescrito de R$ 6.400"],x.s)
C.cKt=w(["O fornecedor cobra R$ 18.700 e pede bloqueio","Camila \xe9 citada e mostra os Pix pagos","S\xf3 faltam R$ 2.300 da entrega com defeito","Na urg\xeancia da m\xe3e, a decis\xe3o sai no mesmo dia"],x.s)
C.cFq=w(["Caso","Ordem da oitiva"],x.s)
C.cDq=w(["Cobran\xe7a da farinha","Camila ouvida antes do bloqueio"],x.s)
C.cyI=w(["Cirurgia negada pelo plano","Urg\xeancia decidida e plano ouvido depois"],x.s)
C.cB3=w(["Cheque na monit\xf3ria","Mandado inicial e defesa por embargos"],x.s)
C.c2y=w([C.cDq,C.cyI,C.cB3],x.E)
C.cYW=new A.a2(C.bZ,["Na semana da Camila",C.cFq,C.c2y],x.M)
C.cVp=new A.a2(C.eH,["Camila tem uma padaria de bairro e foi processada pelo fornecedor de farinha, que cobrou R$ 18.700 e pediu o bloqueio imediato da conta da padaria, dizendo que ela nunca pagou nenhuma entrega. Camila tinha pago quase tudo por Pix e guardava os comprovantes. O juiz n\xe3o bloqueou nada de surpresa: mandou citar Camila, ela apresentou os comprovantes e mostrou que s\xf3 faltavam R$ 2.300 de uma entrega com defeito, e a decis\xe3o saiu depois de ouvir os dois lados. Na mesma semana, a m\xe3e de Camila precisou de uma cirurgia urgente negada pelo plano de sa\xfade, e a\xed o juiz concedeu a tutela de urg\xeancia no mesmo dia, antes de ouvir o plano, porque esperar a resposta colocaria a vida dela em risco, e o plano se manifestou logo depois. Camila tamb\xe9m viu o contr\xe1rio acontecer com o irm\xe3o, que guardava o carro de um amigo por contrato de dep\xf3sito e se recusava a devolver: com o contrato assinado nas m\xe3os do dono, o juiz ordenou a entrega do carro em tutela da evid\xeancia, sem ouvir o irm\xe3o antes, sob pena de multa. E quando Camila cobrou de um cliente um cheque prescrito de R$ 6.400 pela a\xe7\xe3o monit\xf3ria, o juiz expediu de in\xedcio o mandado de pagamento, e o cliente, citado, p\xf4de se defender por embargos. Fora dessas situa\xe7\xf5es, ningu\xe9m foi condenado sem antes falar.","Camila mostra os recibos antes de qualquer bloqueio",C.cNi,C.cKt,C.cYW],x.M)
C.c9s=w(["Pergunta: o juiz pode decidir contra uma parte sem ouvi-la para o processo andar mais r\xe1pido? Resposta: n\xe3o. Rapidez n\xe3o \xe9 exce\xe7\xe3o. S\xf3 urg\xeancia, evid\xeancia dos incisos II e III do art. 311 e a decis\xe3o monit\xf3ria do art. 701 permitem decidir antes da oitiva.","Pergunta: toda tutela da evid\xeancia dispensa ouvir a outra parte antes? Resposta: n\xe3o. S\xf3 as hip\xf3teses dos incisos II e III do art. 311, abuso de defesa ou prop\xf3sito protelat\xf3rio e pedido de devolu\xe7\xe3o de bem com prova documental de dep\xf3sito. As demais hip\xf3teses do art. 311 exigem a oitiva pr\xe9via.","Pergunta: na urg\xeancia, a parte atingida nunca \xe9 ouvida? Resposta: \xe9 ouvida depois. A exce\xe7\xe3o s\xf3 muda a ordem, porque esperar colocaria o direito em risco. A defesa continua existindo e pode derrubar a medida.","Pergunta: na monit\xf3ria, o mandado inicial j\xe1 \xe9 condena\xe7\xe3o definitiva sem defesa? Resposta: n\xe3o. O r\xe9u \xe9 citado e pode embargar. Se embargar, o caso segue como processo comum e o juiz decide depois de ouvir os dois lados.","Pergunta: ouvir a parte \xe9 s\xf3 mandar uma intima\xe7\xe3o qualquer, mesmo sem prazo real para responder? Resposta: n\xe3o. A oitiva precisa ser pr\xe9via e efetiva, com conhecimento do pedido e oportunidade concreta de se manifestar e provar."],x.s)
C.d01=new A.a2(C.dZ,["Ningu\xe9m perde sem antes poder falar","Antes de decidir contra uma pessoa, o juiz precisa dar a ela a chance de se manifestar. S\xf3 em tr\xeas situa\xe7\xf5es bem espec\xedficas a decis\xe3o pode sair antes dessa oitiva: urg\xeancia, certas hip\xf3teses de tutela da evid\xeancia e a ordem inicial da a\xe7\xe3o monit\xf3ria.","Ser ouvida antes n\xe3o \xe9 favor, \xe9 a regra que protege quem pode sair prejudicado da decis\xe3o. A pessoa precisa conhecer o pedido e ter oportunidade real de responder, juntar documento e mostrar a sua vers\xe3o. As exce\xe7\xf5es existem porque, em alguns casos, esperar a resposta faria o direito perder o sentido, ou porque a lei criou um caminho r\xe1pido em que a defesa vem logo depois, como nos embargos da monit\xf3ria.",C.cUW,C.cVp,C.c9s,"metodo_leigo_cpc_lote_009_012_2026_12_20"],x.M)
C.cxY=w(["Medida pedida por outro pa\xeds: localizar pessoa, obter informa\xe7\xe3o ou praticar ato de coopera\xe7\xe3o no Brasil.","Sem decis\xe3o judicial estrangeira direta: o pedido n\xe3o nasce de senten\xe7a ou decis\xe3o de juiz de fora.","Sem ju\xedzo de deliba\xe7\xe3o: n\xe3o h\xe1 decis\xe3o estrangeira para o Brasil examinar e homologar antes.","Aux\xedlio direto \xe9 o caminho: a autoridade brasileira coopera diretamente na medida pedida.","Com decis\xe3o estrangeira a homologar, muda a via: senten\xe7a de fora que precisa valer aqui segue homologa\xe7\xe3o, n\xe3o aux\xedlio direto.","A pergunta que decide a via: a medida decorre diretamente de decis\xe3o jurisdicional estrangeira submetida a deliba\xe7\xe3o? Se n\xe3o, aux\xedlio direto."],x.s)
C.cLF=w(["Art. 28. Cabe aux\xedlio direto quando a medida n\xe3o decorrer diretamente de decis\xe3o de autoridade jurisdicional estrangeira a ser submetida a ju\xedzo de deliba\xe7\xe3o no Brasil."],x.s)
C.cAa=w(["aux\xedlio direto: coopera\xe7\xe3o prestada diretamente, sem homologar decis\xe3o estrangeira.","deliba\xe7\xe3o: exame da decis\xe3o estrangeira para ela produzir efeitos no Brasil.","autoridade jurisdicional estrangeira: o juiz ou tribunal do outro pa\xeds.","medida: o ato concreto pedido na coopera\xe7\xe3o, como localizar pessoa ou obter informa\xe7\xe3o."],x.s)
C.cxm=w(["Medida de coopera\xe7\xe3o.","Ajuda pedida ao Brasil.","Ato concreto a praticar aqui."],x.s)
C.cX_=new A.a2(C.bI,["O pedido",C.cxm,"O pedido \xe9 de ajuda, n\xe3o de senten\xe7a."],x.M)
C.coP=w(["Sem decis\xe3o judicial estrangeira direta.","Sem senten\xe7a para homologar.","Sem ju\xedzo de deliba\xe7\xe3o."],x.s)
C.cWY=new A.a2(C.bI,["O que n\xe3o existe",C.coP,"Falta a pe\xe7a que exigiria homologa\xe7\xe3o."],x.M)
C.cdh=w(["Aux\xedlio direto cabe.","Autoridade brasileira ajuda.","Coopera\xe7\xe3o anda sem deliba\xe7\xe3o."],x.s)
C.cXr=new A.a2(C.bI,["O caminho",C.cdh,"Direto porque n\xe3o h\xe1 decis\xe3o a examinar."],x.M)
C.cRh=w([C.cX_,C.cWY,C.cXr],x.J)
C.c50=w(["aux\xedlio direto","sem decis\xe3o estrangeira","sem ju\xedzo de deliba\xe7\xe3o"],x.s)
C.c2R=w(["Um pa\xeds pede ajuda ao Brasil","A medida n\xe3o nasce de decis\xe3o judicial estrangeira","N\xe3o h\xe1 senten\xe7a para passar por deliba\xe7\xe3o","O Brasil coopera por aux\xedlio direto"],x.s)
C.c3q=w(["Situa\xe7\xe3o","Via"],x.s)
C.cjz=w(["Localizar testemunha no Brasil","Aux\xedlio direto"],x.s)
C.ciu=w(["Obter informa\xe7\xe3o sem senten\xe7a de fora","Aux\xedlio direto"],x.s)
C.cA6=w(["Fazer senten\xe7a estrangeira valer aqui","Homologa\xe7\xe3o, com deliba\xe7\xe3o"],x.s)
C.cpu=w([C.cjz,C.ciu,C.cA6],x.E)
C.cYR=new A.a2(C.bZ,["Aux\xedlio direto ou homologa\xe7\xe3o",C.c3q,C.cpu],x.M)
C.cU7=new A.a2(C.fQ,["Entenda o art. 28: quando a ajuda \xe9 direta, sem deliba\xe7\xe3o","Sem decis\xe3o jurisdicional estrangeira para passar pelo ju\xedzo de deliba\xe7\xe3o no Brasil, a medida segue por aux\xedlio direto.",C.cxY,C.cLF,"LIVRO II \u203a DA FUN\xc7\xc3O JURISDICIONAL \u203a T\xcdTULO II \u203a CAP\xcdTULO II \u203a DA COOPERA\xc7\xc3O INTERNACIONAL \u203a SE\xc7\xc3O II \u203a DO AUX\xcdLIO DIRETO",C.cAa,C.cRh,C.c50,C.c2R,C.cYR],x.M)
C.ciF=w(["testemunha mudou para o Brasil","endere\xe7o confirmado aqui","sem senten\xe7a para homologar"],x.s)
C.clN=w(["A investiga\xe7\xe3o estrangeira perde a testemunha","O pedido de ajuda chega ao Brasil","A autoridade brasileira localiza a pessoa","As informa\xe7\xf5es voltam pelo canal oficial"],x.s)
C.cah=w(["Elemento","Consequ\xeancia"],x.s)
C.cvD=w(["Sem decis\xe3o judicial estrangeira","Nada para homologar"],x.s)
C.cer=w(["Sem ju\xedzo de deliba\xe7\xe3o","Via direta aberta"],x.s)
C.cj_=w(["Medida de localiza\xe7\xe3o","Aux\xedlio direto do art. 28"],x.s)
C.cMs=w([C.cvD,C.cer,C.cj_],x.E)
C.cYH=new A.a2(C.bZ,["No caso da testemunha",C.cah,C.cMs],x.M)
C.cVn=new A.a2(C.eH,["Uma autoridade estrangeira investigava um desvio e precisava localizar uma testemunha que tinha se mudado para o Brasil, al\xe9m de confirmar o endere\xe7o atual dela. N\xe3o havia senten\xe7a nem decis\xe3o de juiz estrangeiro para produzir efeitos aqui, s\xf3 um pedido de ajuda para encontrar a pessoa e obter informa\xe7\xf5es. O pedido seguiu por aux\xedlio direto: a autoridade brasileira localizou a testemunha, confirmou o endere\xe7o e transmitiu as informa\xe7\xf5es pelo canal da coopera\xe7\xe3o, sem ju\xedzo de deliba\xe7\xe3o, porque nenhuma decis\xe3o jurisdicional estrangeira precisava ser homologada.","Testemunha localizada por aux\xedlio direto",C.ciF,C.clN,C.cYH],x.M)
C.cvE=w(["Pergunta: aux\xedlio direto serve para fazer senten\xe7a estrangeira valer no Brasil? Resposta: n\xe3o. Senten\xe7a estrangeira que precisa produzir efeitos aqui segue homologa\xe7\xe3o, com deliba\xe7\xe3o.","Pergunta: o que \xe9 ju\xedzo de deliba\xe7\xe3o? Resposta: o exame da decis\xe3o estrangeira antes de ela produzir efeitos no Brasil.","Pergunta: localizar testemunha no Brasil sem decis\xe3o judicial estrangeira cabe em aux\xedlio direto? Resposta: sim. A medida n\xe3o decorre diretamente de decis\xe3o a ser submetida a deliba\xe7\xe3o.","Pergunta: basta o pedido vir de outro pa\xeds para ser aux\xedlio direto? Resposta: n\xe3o. O crit\xe9rio \xe9 a medida n\xe3o decorrer diretamente de decis\xe3o jurisdicional estrangeira a delibar.","Pergunta: aux\xedlio direto dispensa qualquer regra da coopera\xe7\xe3o? Resposta: n\xe3o. Ele \xe9 uma via da coopera\xe7\xe3o internacional e segue as regras dela."],x.s)
C.d02=new A.a2(C.dZ,["Aux\xedlio direto: ajuda sem decis\xe3o estrangeira para homologar","Cabe aux\xedlio direto quando a medida n\xe3o decorre diretamente de decis\xe3o de autoridade jurisdicional estrangeira a ser submetida a ju\xedzo de deliba\xe7\xe3o no Brasil.","Deliba\xe7\xe3o \xe9 o exame que o Brasil faz de uma decis\xe3o estrangeira antes de ela produzir efeitos aqui, como na homologa\xe7\xe3o. Se a medida pedida n\xe3o nasce diretamente de uma decis\xe3o judicial estrangeira desse tipo, o caminho \xe9 o aux\xedlio direto: a autoridade brasileira ajuda de forma direta, sem transformar o pedido em julgamento sobre uma senten\xe7a de fora. Localizar pessoa, obter informa\xe7\xe3o e praticar ato de coopera\xe7\xe3o sem decis\xe3o estrangeira a homologar s\xe3o o terreno t\xedpico do aux\xedlio direto.",C.cU7,C.cVn,C.cvE,"metodo_leigo_cpc_lote_025_028_2026_12_20"],x.M)
C.cgy=w(["Solu\xe7\xe3o integral: o juiz resolve o caso inteiro, o m\xe9rito, e n\xe3o s\xf3 um peda\xe7o da briga.","Prazo razo\xe1vel: o processo precisa andar em tempo justo, sem ficar parado anos numa gaveta.","Razo\xe1vel n\xe3o \xe9 instant\xe2neo: prova, audi\xeancia e defesa levam tempo, mas demora sem motivo n\xe3o \xe9 aceita.","Atividade satisfativa: depois da decis\xe3o, vem a etapa de cumprir, pagar, entregar, desocupar, fazer acontecer.","Ganhar e n\xe3o receber n\xe3o resolve: senten\xe7a sem cumprimento deixa o direito s\xf3 no papel.","As partes tamb\xe9m ajudam: quem atrasa de prop\xf3sito, esconde bem ou some prejudica o prazo de todos."],x.s)
C.cQ3=w(["Art. 4\xba. As partes t\xeam o direito de obter em prazo razo\xe1vel a solu\xe7\xe3o integral do m\xe9rito, inclu\xedda a atividade satisfativa."],x.s)
C.cxW=w(["m\xe9rito: o cora\xe7\xe3o da briga, quem tem raz\xe3o no pedido principal.","prazo razo\xe1vel: tempo justo para o processo andar, sem pressa que atropela e sem demora que eterniza.","atividade satisfativa: a etapa que entrega o resultado, pagamento, entrega do bem, cumprimento da ordem.","solu\xe7\xe3o integral: resolver o caso por completo, n\xe3o deixar peda\xe7o pendurado."],x.s)
C.cAi=w(["solu\xe7\xe3o integral","prazo razo\xe1vel","atividade satisfativa"],x.s)
C.cOG=w(["O caso \xe9 resolvido por completo","Em prazo razo\xe1vel, sem eternidade","Vem a atividade satisfativa","O direito \xe9 entregue na vida real"],x.s)
C.cjc=w(["Etapa","O que entrega"],x.s)
C.cQi=w(["Senten\xe7a","Quem tem raz\xe3o no papel"],x.s)
C.c90=w(["Cumprimento","Pagamento, entrega ou desocupa\xe7\xe3o"],x.s)
C.cN1=w(["Prazo razo\xe1vel","Tempo justo em todas as etapas"],x.s)
C.c5v=w([C.cQi,C.c90,C.cN1],x.E)
C.cYh=new A.a2(C.bZ,["Ganhar de verdade",C.cjc,C.c5v],x.M)
C.caA=w(["O m\xe9rito inteiro resolvido.","Nada de peda\xe7o pendurado."],x.s)
C.cWD=new A.a2(C.bI,["Completa",C.caA,"Solu\xe7\xe3o integral, n\xe3o meia solu\xe7\xe3o."],x.M)
C.c5_=w(["Prazo razo\xe1vel para andar.","Demora sem motivo fere o direito."],x.s)
C.cX1=new A.a2(C.bI,["No tempo justo",C.c5_,"Nem atropelo, nem eternidade."],x.M)
C.cef=w(["Atividade satisfativa entrega o resultado.","Papel sem cumprimento n\xe3o basta."],x.s)
C.cX4=new A.a2(C.bI,["De verdade",C.cef,"Ganhar \xe9 receber."],x.M)
C.crY=w([C.cWD,C.cX1,C.cX4],x.J)
C.d_u=new A.a2(C.GL,["Entenda o art. 4: solu\xe7\xe3o completa, sem eternidade","Solu\xe7\xe3o integral do m\xe9rito em prazo razo\xe1vel, incluindo a atividade que satisfaz o direito de verdade.",C.cgy,C.cQ3,y.d,C.cxW,C.cAi,C.cOG,C.cYh,C.crY],x.M)
C.cbl=w(["senten\xe7a n\xe3o basta","chaves na m\xe3o","prazo razo\xe1vel"],x.s)
C.c_a=w(["Dona Cleusa entra com a a\xe7\xe3o","O juiz ouve os dois e decide a favor dela","Vem a atividade satisfativa, desocupar a casa","Ela recebe as chaves e volta para casa"],x.s)
C.c8R=w(["Etapa","Resultado"],x.s)
C.ckS=w(["Senten\xe7a","Direito reconhecido no papel"],x.s)
C.cpx=w(["Desocupa\xe7\xe3o","Casa vazia de verdade"],x.s)
C.cA0=w(["Chaves entregues","Solu\xe7\xe3o completa"],x.s)
C.cjJ=w([C.ckS,C.cpx,C.cA0],x.E)
C.cYr=new A.a2(C.bZ,["No caso da dona Cleusa",C.c8R,C.cjJ],x.M)
C.cZx=new A.a2(C.GN,["Dona Cleusa recebe a casa de volta","Dona Cleusa alugou a casinha dela para um inquilino que parou de pagar e se recusou a sair. Ela entrou com a a\xe7\xe3o, o juiz ouviu os dois lados e decidiu a favor dela, mandando desocupar o im\xf3vel. Pelo art. 4, o direito de dona Cleusa n\xe3o termina nessa senten\xe7a: ela tem direito \xe0 solu\xe7\xe3o completa em prazo razo\xe1vel, incluindo a atividade satisfativa, que \xe9 a entrega real das chaves e da casa vazia. Se o inquilino enrolasse por anos depois da decis\xe3o, o processo estaria ferindo esse direito, porque ganhar no papel sem voltar para a pr\xf3pria casa n\xe3o resolve a vida de ningu\xe9m.",C.cbl,C.c_a,C.cYr],x.M)
C.c3M=w(["Pergunta: prazo razo\xe1vel quer dizer decis\xe3o imediata? Resposta: n\xe3o. \xc9 tempo justo, com prova e defesa, sem demora sem motivo.","Pergunta: solu\xe7\xe3o integral \xe9 s\xf3 a senten\xe7a? Resposta: n\xe3o. Inclui a atividade satisfativa, o cumprimento de verdade.","Pergunta: ganhou a causa e nunca recebeu, est\xe1 tudo certo? Resposta: n\xe3o. O direito \xe9 \xe0 solu\xe7\xe3o completa, incluindo receber.","Pergunta: o art. 4 protege s\xf3 quem entra com a a\xe7\xe3o? Resposta: as partes t\xeam esse direito, autor e r\xe9u.","Pergunta: processo parado anos numa gaveta \xe9 normal e aceito? Resposta: n\xe3o. Fere o direito ao prazo razo\xe1vel."],x.s)
C.d03=new A.a2(C.dZ,["Ganhar no papel n\xe3o basta, tem que receber de verdade","Voc\xea tem direito a uma solu\xe7\xe3o completa do seu caso, em prazo razo\xe1vel. E solu\xe7\xe3o completa inclui a parte que faz a decis\xe3o acontecer de verdade, n\xe3o s\xf3 a senten\xe7a bonita no papel.","Processo que demora anos sem andar fere esse direito. E ganhar a causa sem nunca receber o dinheiro, a casa ou o bem tamb\xe9m n\xe3o resolve: a atividade satisfativa \xe9 a etapa que entrega o resultado na vida real.",C.d_u,C.cZx,C.c3M,"metodo_leigo_piloto_cpc_art4_mason_2026_12_20"],x.M)
C.crh=w(["Paridade \xe9 igualdade de chances: o que um lado pode fazer no processo, o outro tamb\xe9m pode, nas mesmas condi\xe7\xf5es.","Vale para direitos e faculdades: pedir prova, juntar documento, recorrer e ser ouvido s\xe3o oportunidades dos dois lados.","Vale para a defesa: cada parte conhece os argumentos e as provas do outro e tem prazo real para responder antes da decis\xe3o.","Vale para \xf4nus, deveres e san\xe7\xf5es: quem tem o dever de provar, cumprir prazo ou pagar multa \xe9 tratado pela mesma r\xe9gua, sem privil\xe9gio inventado.","Diferen\xe7a prevista em lei n\xe3o \xe9 privil\xe9gio: prazo em dobro para a Fazenda e invers\xe3o do \xf4nus da prova do consumidor existem para equilibrar for\xe7as desiguais.","O juiz zela pelo contradit\xf3rio efetivo: ele n\xe3o decide de surpresa, com base em fato ou documento que uma das partes n\xe3o teve chance de enfrentar."],x.s)
C.c8U=w(["Art. 7\xba. \xc9 assegurada \xe0s partes paridade de tratamento em rela\xe7\xe3o ao exerc\xedcio de direitos e faculdades processuais, aos meios de defesa, aos \xf4nus, aos deveres e \xe0 aplica\xe7\xe3o de san\xe7\xf5es processuais, competindo ao juiz zelar pelo efetivo contradit\xf3rio."],x.s)
C.cDR=w(["paridade de tratamento: igualdade de oportunidades entre autor e r\xe9u ao longo de todo o processo.","contradit\xf3rio efetivo: o direito real de saber o que o outro lado apresentou e responder antes de o juiz decidir, sem decis\xe3o de surpresa.","faculdades processuais: as possibilidades que a parte pode exercer se quiser, como recorrer, pedir prova ou desistir de um pedido.","\xf4nus processual: o encargo de fazer algo para n\xe3o sofrer a consequ\xeancia, como o \xf4nus de provar o que se alega.","san\xe7\xf5es processuais: puni\xe7\xf5es dentro do processo, como multa por m\xe1-f\xe9 ou por ato atentat\xf3rio \xe0 dignidade da Justi\xe7a."],x.s)
C.cja=w(["Direitos, faculdades e meios de defesa para os dois lados.","\xd4nus, deveres e san\xe7\xf5es pela mesma r\xe9gua.","Sem privil\xe9gio criado pelo juiz."],x.s)
C.cXu=new A.a2(C.eI,[C.cja,"Paridade \xe9 a regra do jogo limpo.","Mesmas chances"],x.M)
C.cab=w(["Prazo maior da Fazenda P\xfablica, previsto em lei.","Invers\xe3o do \xf4nus da prova em favor do consumidor.","Diferen\xe7a que equilibra for\xe7a desigual."],x.s)
C.cXw=new A.a2(C.eI,[C.cab,"Tratar desigual os desiguais tamb\xe9m \xe9 igualdade.","Diferen\xe7a da lei"],x.M)
C.cEl=w(["Nada de decis\xe3o de surpresa.","Documento novo, prazo para o outro lado responder.","Contradit\xf3rio de verdade, n\xe3o s\xf3 no papel."],x.s)
C.cXJ=new A.a2(C.eI,[C.cEl,"Quem n\xe3o p\xf4de responder n\xe3o foi ouvido.","Juiz zelando"],x.M)
C.cEq=w([C.cXu,C.cXw,C.cXJ],x.J)
C.cdK=w(["paridade de tratamento","contradit\xf3rio efetivo","sem decis\xe3o de surpresa"],x.s)
C.csY=w(["Um lado apresenta prova ou argumento","O outro lado conhece o material","Prazo real para responder","S\xf3 ent\xe3o o juiz decide"],x.s)
C.c1P=w(["Direitos e defesa","Oportunidades iguais aos dois lados"],x.s)
C.chw=w(["\xd4nus, deveres e san\xe7\xf5es","Mesma r\xe9gua, sem privil\xe9gio inventado"],x.s)
C.c5w=w(["Diferen\xe7a prevista em lei","Equilibra for\xe7as desiguais"],x.s)
C.cEZ=w([C.c1P,C.chw,C.c5w],x.E)
C.cYV=new A.a2(C.bZ,["Mesmas chances",C.a90,C.cEZ],x.M)
C.cU1=new A.a2(C.fQ,["Entenda o art. 7: paridade de tratamento e contradit\xf3rio de verdade","\xc9 assegurada \xe0s partes paridade de tratamento nos direitos, na defesa, nos \xf4nus, nos deveres e nas san\xe7\xf5es, cabendo ao juiz zelar pelo efetivo contradit\xf3rio.",C.crh,C.c8U,y.d,C.cDR,C.cEq,C.cdK,C.csY,C.cYV],x.M)
C.cau=w(["planilha nova do banco","prazo para responder","encargo cobrado em dobro"],x.s)
C.cez=w(["O banco junta planilha nova de R$ 14.600","A ju\xedza manda entregar c\xf3pia a S\xf4nia","S\xf4nia aponta o encargo repetido e o banco responde","A d\xedvida cai para o valor correto"],x.s)
C.cIV=w(["Momento","Direito garantido"],x.s)
C.clu=w(["Planilha nova no processo","Conhecer o documento"],x.s)
C.cGi=w(["Prazo aberto pela ju\xedza","Responder antes da decis\xe3o"],x.s)
C.cQr=w(["Senten\xe7a","Valor corrigido com os dois ouvidos"],x.s)
C.c8d=w([C.clu,C.cGi,C.cQr],x.E)
C.cYN=new A.a2(C.bZ,["Na causa da S\xf4nia",C.cIV,C.c8d],x.M)
C.cV2=new A.a2(C.eH,["S\xf4nia foi processada pelo banco por uma d\xedvida de cart\xe3o de cr\xe9dito de R$ 14.600 e se defendeu dizendo que parte do valor era juros cobrados acima do contrato. Depois da defesa dela, o banco juntou uma planilha nova, com uma coluna de encargos que nunca tinha aparecido no processo, e pediu a condena\xe7\xe3o imediata de S\xf4nia. A ju\xedza n\xe3o decidiu na hora. Ela mandou entregar c\xf3pia da planilha a S\xf4nia e abriu prazo para ela se manifestar, do mesmo jeito que o banco teve prazo para responder \xe0 defesa dela. S\xf4nia apontou que a coluna nova repetia encargos j\xe1 cobrados em outra coluna, o banco foi ouvido de novo e s\xf3 ent\xe3o a ju\xedza decidiu, reduzindo a d\xedvida ao valor correto. Os dois lados tiveram as mesmas chances de apresentar prova, responder e ser ouvidos, e ningu\xe9m foi condenado com base em documento que n\xe3o p\xf4de enfrentar.","S\xf4nia responde \xe0 planilha nova do banco",C.cau,C.cez,C.cYN],x.M)
C.c5Z=w(["Pergunta: paridade de tratamento obriga prazos e regras id\xeanticos para todo mundo, sempre? Resposta: n\xe3o. Diferen\xe7as previstas em lei para equilibrar for\xe7as desiguais, como o prazo da Fazenda P\xfablica, convivem com a paridade.","Pergunta: o juiz pode decidir com base em documento que s\xf3 um lado viu? Resposta: n\xe3o. Zelar pelo efetivo contradit\xf3rio impede a decis\xe3o de surpresa, sem chance de resposta da outra parte.","Pergunta: paridade vale s\xf3 para a defesa? Resposta: n\xe3o. Vale para direitos e faculdades, meios de defesa, \xf4nus, deveres e aplica\xe7\xe3o de san\xe7\xf5es processuais.","Pergunta: dar prazo para a parte responder a uma prova nova \xe9 favor do juiz? Resposta: n\xe3o. \xc9 dever dele, pois a paridade e o contradit\xf3rio efetivo s\xe3o assegurados \xe0s partes pelo art. 7.","Pergunta: a invers\xe3o do \xf4nus da prova em favor do consumidor quebra a paridade? Resposta: n\xe3o. Ela equilibra a desigualdade de for\xe7as entre consumidor e empresa, servindo \xe0 igualdade real entre os lados."],x.s)
C.d04=new A.a2(C.dZ,["Os dois lados jogam com as mesmas chances","Autor e r\xe9u t\xeam paridade de tratamento: as mesmas oportunidades para exercer direitos, se defender, cumprir \xf4nus e deveres e sofrer san\xe7\xf5es. E \xe9 o juiz quem zela para que o contradit\xf3rio seja de verdade, com cada lado sabendo o que o outro disse e podendo responder antes da decis\xe3o.","Paridade n\xe3o significa tratar todo mundo de forma id\xeantica em qualquer situa\xe7\xe3o. Quando a lei prev\xea uma diferen\xe7a para equilibrar for\xe7as desiguais, como prazo maior para a Fazenda P\xfablica ou a invers\xe3o do \xf4nus da prova em favor do consumidor, isso tamb\xe9m serve \xe0 igualdade real. O que a regra pro\xedbe \xe9 o juiz dar chance a um lado e negar ao outro sem motivo legal, ou decidir com base em documento e argumento que a parte contr\xe1ria nunca viu e n\xe3o p\xf4de responder.",C.cU1,C.cV2,C.c5Z,"metodo_leigo_cpc_lote_005_008_2026_12_20"],x.M)
C.c_c=w(["Amea\xe7a j\xe1 conta: se algu\xe9m est\xe1 prestes a invadir seu terreno ou cortar seu servi\xe7o sem direito, voc\xea n\xe3o precisa esperar o estrago.","Les\xe3o tamb\xe9m: se o preju\xedzo j\xe1 aconteceu, a porta do Judici\xe1rio continua aberta para reparar.","Arbitragem \xe9 permitida: se as partes combinaram em contrato, um \xe1rbitro escolhido pode decidir no lugar do juiz.","Acordo \xe9 caminho oficial: o Estado promove a solu\xe7\xe3o consensual dos conflitos sempre que poss\xedvel.","Concilia\xe7\xe3o e media\xe7\xe3o estimuladas: ju\xedzes, advogados, defensores p\xfablicos e Minist\xe9rio P\xfablico devem incentivar, inclusive com o processo j\xe1 aberto.","Acordo feito vale: o que fica combinado na concilia\xe7\xe3o ou media\xe7\xe3o \xe9 levado a s\xe9rio e pode ser cobrado."],x.s)
C.cfk=w(["Art. 3\xba. N\xe3o se excluir\xe1 da aprecia\xe7\xe3o jurisdicional amea\xe7a ou les\xe3o a direito.","\xa7 1\xba. \xc9 permitida a arbitragem, na forma da lei.","\xa7 2\xba. O Estado promover\xe1, sempre que poss\xedvel, a solu\xe7\xe3o consensual dos conflitos.","\xa7 3\xba. A concilia\xe7\xe3o, a media\xe7\xe3o e outros m\xe9todos de solu\xe7\xe3o consensual de conflitos dever\xe3o ser estimulados por ju\xedzes, advogados, defensores p\xfablicos e membros do Minist\xe9rio P\xfablico, inclusive no curso do processo judicial."],x.s)
C.cQF=w(["aprecia\xe7\xe3o jurisdicional: o juiz olhar o caso e decidir, ningu\xe9m pode fechar essa porta.","amea\xe7a a direito: o preju\xedzo ainda n\xe3o aconteceu, mas est\xe1 a caminho.","arbitragem: as partes combinam que um \xe1rbitro, fora do Judici\xe1rio, vai decidir a disputa.","concilia\xe7\xe3o e media\xe7\xe3o: conversa guiada por um terceiro neutro para os lados chegarem a um acordo."],x.s)
C.cjx=w(["amea\xe7a j\xe1 basta","porta aberta","acordo estimulado"],x.s)
C.cAX=w(["Amea\xe7a ou les\xe3o a direito aparece","A pessoa pode procurar o Judici\xe1rio","Concilia\xe7\xe3o e media\xe7\xe3o s\xe3o estimuladas","Acordo ou decis\xe3o resolve o conflito"],x.s)
C.cjC=w(["Caminho","Como funciona"],x.s)
C.cI0=w(["Judici\xe1rio","O juiz aprecia amea\xe7a ou les\xe3o"],x.s)
C.cIq=w(["Media\xe7\xe3o e concilia\xe7\xe3o","Conversa guiada at\xe9 o acordo"],x.s)
C.c_7=w(["Arbitragem","\xc1rbitro escolhido pelas partes decide"],x.s)
C.c5x=w([C.cI0,C.cIq,C.c_7],x.E)
C.cYX=new A.a2(C.bZ,["Caminhos de solu\xe7\xe3o",C.cjC,C.c5x],x.M)
C.coX=w(["Amea\xe7a ou les\xe3o, os dois podem ir ao juiz.","N\xe3o precisa esperar o preju\xedzo."],x.s)
C.cX6=new A.a2(C.bI,["Porta aberta",C.coX,"Ningu\xe9m fica sem onde reclamar."],x.M)
C.cGT=w(["Concilia\xe7\xe3o e media\xe7\xe3o estimuladas pela lei.","Acordo pode nascer dentro do processo."],x.s)
C.cWZ=new A.a2(C.bI,["Sem briga",C.cGT,"Conversar tamb\xe9m \xe9 Justi\xe7a."],x.M)
C.cn8=w(["Vale quando as partes combinaram.","O \xe1rbitro decide na forma da lei."],x.s)
C.cWy=new A.a2(C.bI,["Arbitragem",C.cn8,"Escolha das partes, n\xe3o imposi\xe7\xe3o."],x.M)
C.cP_=w([C.cX6,C.cWZ,C.cWy],x.J)
C.d_v=new A.a2(C.GL,["Entenda o art. 3: ningu\xe9m fica sem porta para reclamar","Amea\xe7a ou les\xe3o a direito pode ir ao Judici\xe1rio, e os caminhos de acordo s\xe3o estimulados pela pr\xf3pria lei.",C.c_c,C.cfk,y.d,C.cQF,C.cjx,C.cAX,C.cYX,C.cP_],x.M)
C.ciZ=w(["amea\xe7a j\xe1 abre a porta","media\xe7\xe3o","acordo cobr\xe1vel"],x.s)
C.c49=w(["O muro avan\xe7a meio metro no quintal de Rafael","A amea\xe7a j\xe1 permite reclamar, sem esperar o muro pronto","Na media\xe7\xe3o, a medida do terreno \xe9 conferida","Carlos recua o muro no prazo do acordo"],x.s)
C.cNF=w(["Momento","O que vale"],x.s)
C.cOB=w(["Muro come\xe7ando","Amea\xe7a j\xe1 conta"],x.s)
C.cE7=w(["Media\xe7\xe3o","Conversa guiada resolve"],x.s)
C.cO5=w(["Acordo assinado","Pode ser cobrado se descumprir"],x.s)
C.c3K=w([C.cOB,C.cE7,C.cO5],x.E)
C.cZ0=new A.a2(C.bZ,["No caso do muro",C.cNF,C.c3K],x.M)
C.cZw=new A.a2(C.GN,["Rafael e o vizinho resolvem o muro conversando","Rafael percebeu que o vizinho Carlos come\xe7ou a construir um muro avan\xe7ando meio metro para dentro do quintal dele. Rafael n\xe3o precisava esperar o muro ficar pronto para reclamar, porque a amea\xe7a ao direito dele j\xe1 abre a porta da Justi\xe7a. Antes da briga crescer, os dois foram chamados para uma media\xe7\xe3o: com a ajuda da mediadora, conferiram a medida do terreno, Carlos reconheceu o avan\xe7o e combinou recuar o muro para a divisa certa, com prazo escrito no acordo. O conflito se resolveu conversando, do jeito que o art. 3 estimula, e se Carlos n\xe3o cumprisse o combinado, Rafael poderia cobrar o acordo na Justi\xe7a.",C.ciZ,C.c49,C.cZ0],x.M)
C.c3g=w(["Pergunta: s\xf3 pode ir \xe0 Justi\xe7a depois que o preju\xedzo acontecer? Resposta: n\xe3o. Amea\xe7a a direito tamb\xe9m pode ser levada ao Judici\xe1rio.","Pergunta: alguma lei pode fechar a porta do Judici\xe1rio para um tipo de reclama\xe7\xe3o? Resposta: n\xe3o. Amea\xe7a ou les\xe3o a direito n\xe3o se exclui da aprecia\xe7\xe3o jurisdicional.","Pergunta: arbitragem \xe9 o juiz obrigando as partes? Resposta: n\xe3o. \xc9 permitida na forma da lei e nasce da escolha das partes.","Pergunta: depois que o processo abre, n\xe3o pode mais fazer acordo? Resposta: pode. Concilia\xe7\xe3o e media\xe7\xe3o devem ser estimuladas inclusive no curso do processo.","Pergunta: acordo em media\xe7\xe3o \xe9 s\xf3 conversa, sem valor? Resposta: tem valor e pode ser cobrado se n\xe3o for cumprido."],x.s)
C.d05=new A.a2(C.dZ,["Direito amea\xe7ado ou machucado tem porta aberta na Justi\xe7a","Se um direito seu est\xe1 sendo amea\xe7ado ou j\xe1 foi prejudicado, voc\xea pode pedir ajuda ao Poder Judici\xe1rio. E nem sempre precisa de briga: acordo, concilia\xe7\xe3o, media\xe7\xe3o e arbitragem tamb\xe9m resolvem.","N\xe3o \xe9 preciso esperar o preju\xedzo acontecer para procurar a Justi\xe7a, a amea\xe7a j\xe1 basta. Ao mesmo tempo, a lei incentiva resolver conversando: o Estado promove a solu\xe7\xe3o consensual e ju\xedzes, advogados, defensores e Minist\xe9rio P\xfablico devem estimular concilia\xe7\xe3o e media\xe7\xe3o, inclusive dentro do processo.",C.d_v,C.cZw,C.c3g,"metodo_leigo_piloto_cpc_art3_mason_2026_12_20"],x.M)
C.ciV=w(["Interesse pode ser s\xf3 declarar: o autor n\xe3o precisa pedir dinheiro nem obriga\xe7\xe3o junto.","Rela\xe7\xe3o jur\xeddica: o juiz declara se ela existe, se n\xe3o existe ou qual \xe9 o modo de ser dela.","Documento: o juiz declara se ele \xe9 aut\xeantico ou falso, como assinatura contestada.","Incerteza que trava: sem saber se deve, se \xe9 dono ou se assinou, a pessoa n\xe3o consegue seguir a vida.","A declara\xe7\xe3o resolve: com a senten\xe7a, a situa\xe7\xe3o fica certa entre as partes e a incerteza acaba.","N\xe3o \xe9 opini\xe3o do juiz: \xe9 senten\xe7a declarat\xf3ria, com for\xe7a de coisa julgada sobre aquele ponto."],x.s)
C.cMJ=w(["Art. 19. O interesse do autor pode limitar-se \xe0 declara\xe7\xe3o:","I - da exist\xeancia, da inexist\xeancia ou do modo de ser de uma rela\xe7\xe3o jur\xeddica;","II - da autenticidade ou da falsidade de documento."],x.s)
C.crX=w(["rela\xe7\xe3o jur\xeddica: o v\xednculo de direitos e deveres entre pessoas, como contrato, d\xedvida ou sociedade.","modo de ser: como a rela\xe7\xe3o \xe9 de verdade, seus contornos, limites e conte\xfado.","autenticidade: o documento ser verdadeiro, de quem parece ter assinado.","falsidade: o documento n\xe3o ser verdadeiro, como assinatura forjada."],x.s)
C.cDp=w(["Exist\xeancia da rela\xe7\xe3o.","Inexist\xeancia da rela\xe7\xe3o.","Modo de ser da rela\xe7\xe3o."],x.s)
C.cXg=new A.a2(C.bI,["Rela\xe7\xe3o jur\xeddica",C.cDp,"O juiz diz como as coisas s\xe3o."],x.M)
C.cC9=w(["Autenticidade do documento.","Falsidade do documento.","Assinatura contestada resolvida."],x.s)
C.cX8=new A.a2(C.bI,["Documento",C.cC9,"Verdadeiro ou falso, declarado."],x.M)
C.c_E=w(["Incerteza que travava acaba.","Senten\xe7a com for\xe7a entre as partes.","Vida destravada com seguran\xe7a."],x.s)
C.cXp=new A.a2(C.bI,["Efeito",C.c_E,"Declarar j\xe1 resolve."],x.M)
C.cFF=w([C.cXg,C.cX8,C.cXp],x.J)
C.coK=w(["s\xf3 a declara\xe7\xe3o basta","rela\xe7\xe3o ou documento","incerteza resolvida"],x.s)
C.cyx=w(["A incerteza trava a vida da pessoa","Ela pede s\xf3 a declara\xe7\xe3o ao juiz","O juiz examina rela\xe7\xe3o ou documento","A senten\xe7a declara como as coisas s\xe3o"],x.s)
C.cjO=w(["Objeto","Declara\xe7\xe3o poss\xedvel"],x.s)
C.cH2=w(["Rela\xe7\xe3o jur\xeddica","Existe, n\xe3o existe ou modo de ser"],x.s)
C.cDW=w(["Documento","Aut\xeantico ou falso"],x.s)
C.cqh=w(["Pedido","S\xf3 a declara\xe7\xe3o, sem dinheiro junto"],x.s)
C.c81=w([C.cH2,C.cDW,C.cqh],x.E)
C.cYt=new A.a2(C.bZ,["O que pode ser declarado",C.cjO,C.c81],x.M)
C.cUj=new A.a2(C.fQ,["Entenda o art. 19: pedir s\xf3 a declara\xe7\xe3o","O interesse do autor pode limitar-se \xe0 declara\xe7\xe3o da exist\xeancia, da inexist\xeancia ou do modo de ser de uma rela\xe7\xe3o jur\xeddica, ou da autenticidade ou da falsidade de documento.",C.ciV,C.cMJ,y.p,C.crX,C.cFF,C.coK,C.cyx,C.cYt],x.M)
C.c8W=w(["cobran\xe7a de R$ 18.000","assinatura que n\xe3o \xe9 dela","per\xedcia confirma a falsidade"],x.s)
C.cxv=w(["A financeira cobra um empr\xe9stimo que Camila n\xe3o fez","A assinatura do contrato n\xe3o \xe9 dela","Camila pede s\xf3 a declara\xe7\xe3o de falsidade","A senten\xe7a declara o documento falso e a cobran\xe7a cai"],x.s)
C.cgb=w(["Pedido","Resultado"],x.s)
C.ck3=w(["Falsidade do documento","Declarada ap\xf3s a per\xedcia"],x.s)
C.c3P=w(["Inexist\xeancia do empr\xe9stimo","Declarada na senten\xe7a"],x.s)
C.cf2=w(["Dinheiro no processo","N\xe3o pediu, a declara\xe7\xe3o bastou"],x.s)
C.cpF=w([C.ck3,C.c3P,C.cf2],x.E)
C.cYn=new A.a2(C.bZ,["No caso da Camila",C.cgb,C.cpF],x.M)
C.cV7=new A.a2(C.eH,["Camila recebeu uma cobran\xe7a de uma financeira dizendo que ela tinha assinado um empr\xe9stimo de R$ 18.000, mas Camila nunca assinou contrato nenhum com aquela empresa e a assinatura do documento apresentado n\xe3o era dela. Antes que a cobran\xe7a virasse negativa\xe7\xe3o, Camila entrou com a\xe7\xe3o pedindo s\xf3 a declara\xe7\xe3o de falsidade do documento e de inexist\xeancia da rela\xe7\xe3o de empr\xe9stimo entre ela e a financeira. O juiz mandou fazer per\xedcia grafot\xe9cnica, o perito confirmou que a assinatura era forjada e a senten\xe7a declarou o documento falso e inexistente o contrato. Camila n\xe3o pediu dinheiro nenhum naquele processo: a declara\xe7\xe3o bastou para a financeira retirar a cobran\xe7a e para ela limpar o nome com seguran\xe7a, exatamente o interesse que o art. 19 reconhece.","Camila pede a declara\xe7\xe3o da assinatura falsa",C.c8W,C.cxv,C.cYn],x.M)
C.cof=w(["Pergunta: a\xe7\xe3o declarat\xf3ria precisa pedir dinheiro junto? Resposta: n\xe3o. O interesse pode limitar-se \xe0 declara\xe7\xe3o, como diz o art. 19.","Pergunta: o juiz pode declarar que uma rela\xe7\xe3o jur\xeddica n\xe3o existe? Resposta: sim. Exist\xeancia, inexist\xeancia e modo de ser s\xe3o declarados pelo inciso I.","Pergunta: documento com assinatura falsa pode ser objeto de declara\xe7\xe3o? Resposta: sim. Autenticidade ou falsidade de documento \xe9 o inciso II.","Pergunta: senten\xe7a declarat\xf3ria \xe9 s\xf3 uma opini\xe3o sem for\xe7a? Resposta: n\xe3o. Ela faz coisa julgada entre as partes sobre o ponto declarado.","Pergunta: modo de ser da rela\xe7\xe3o tamb\xe9m pode ser declarado? Resposta: sim. N\xe3o \xe9 s\xf3 existe ou n\xe3o existe, o juiz declara como a rela\xe7\xe3o \xe9."],x.s)
C.d06=new A.a2(C.dZ,["\xc0s vezes, s\xf3 a declara\xe7\xe3o j\xe1 resolve","O interesse do autor pode limitar-se \xe0 declara\xe7\xe3o da exist\xeancia, da inexist\xeancia ou do modo de ser de uma rela\xe7\xe3o jur\xeddica, ou da autenticidade ou da falsidade de um documento.","Nem todo processo pede dinheiro ou obriga\xe7\xe3o de fazer. \xc0s vezes a pessoa s\xf3 precisa que o juiz declare como as coisas s\xe3o: que um contrato existe ou n\xe3o existe, que uma rela\xe7\xe3o terminou, qual \xe9 o modo de ser dela, ou que a assinatura de um documento \xe9 aut\xeantica ou falsa. Essa declara\xe7\xe3o tira a incerteza que trava a vida da pessoa, permite negociar, vender, contratar e se defender com seguran\xe7a. O pedido \xe9 s\xf3 declarat\xf3rio, mas a senten\xe7a tem for\xe7a: depois dela, ningu\xe9m rediscute aquela exist\xeancia, inexist\xeancia ou autenticidade entre as partes.",C.cUj,C.cV7,C.cof,"metodo_leigo_cpc_lote_017_020_2026_12_20"],x.M)
C.cnn=w(["Tribunal estrangeiro primeiro: a a\xe7\xe3o proposta l\xe1 fora n\xe3o induz litispend\xeancia no Brasil.","Mesma causa aqui: a autoridade brasileira pode conhecer da mesma causa, mesmo com processo l\xe1 fora.","Causas conexas tamb\xe9m: as causas ligadas \xe0 principal podem ser conhecidas pelo juiz brasileiro.","Ressalva dos tratados: tratados internacionais e acordos bilaterais em vigor no Brasil podem dizer o contr\xe1rio.","Homologa\xe7\xe3o continua poss\xedvel: causa pendente no Brasil n\xe3o impede homologar senten\xe7a estrangeira exigida para efeitos aqui.","Senten\xe7a estrangeira com efeitos no Brasil: quando a homologa\xe7\xe3o \xe9 exigida, ela segue o caminho pr\xf3prio dela."],x.s)
C.cck=w(["Art. 24. A a\xe7\xe3o proposta perante tribunal estrangeiro n\xe3o induz litispend\xeancia e n\xe3o obsta a que a autoridade judici\xe1ria brasileira conhe\xe7a da mesma causa e das que lhe s\xe3o conexas, ressalvadas as disposi\xe7\xf5es em contr\xe1rio de tratados internacionais e acordos bilaterais em vigor no Brasil.","Par\xe1grafo \xfanico. A pend\xeancia de causa perante a jurisdi\xe7\xe3o brasileira n\xe3o impede a homologa\xe7\xe3o de senten\xe7a judicial estrangeira quando exigida para produzir efeitos no Brasil."],x.s)
C.cP4=w(["litispend\xeancia: a mesma causa j\xe1 pendente em outro ju\xedzo, que em regra trava a a\xe7\xe3o repetida.","causas conexas: causas ligadas entre si pelo pedido ou pela causa de pedir.","homologa\xe7\xe3o: o reconhecimento no Brasil de uma senten\xe7a estrangeira para ela produzir efeitos aqui.","tratado internacional: acordo entre pa\xedses, que pode trazer regra diferente para o caso."],x.s)
C.cGV=w(["N\xe3o induz litispend\xeancia.","N\xe3o obsta o juiz brasileiro.","Mesma causa pode andar aqui."],x.s)
C.cXf=new A.a2(C.bI,["Processo l\xe1 fora",C.cGV,"L\xe1 fora n\xe3o trava aqui."],x.M)
C.cFs=w(["Tratados internacionais.","Acordos bilaterais em vigor.","Disposi\xe7\xe3o em contr\xe1rio vale."],x.s)
C.cWW=new A.a2(C.bI,["Ressalva",C.cFs,"O tratado pode mudar a regra."],x.M)
C.cla=w(["Causa pendente no Brasil.","N\xe3o impede homologar senten\xe7a de fora.","Quando exigida para efeitos aqui."],x.s)
C.cWJ=new A.a2(C.bI,["Homologa\xe7\xe3o",C.cla,"Os dois caminhos coexistem."],x.M)
C.ckr=w([C.cXf,C.cWW,C.cWJ],x.J)
C.ci1=w(["n\xe3o induz litispend\xeancia","n\xe3o obsta o juiz brasileiro","ressalva dos tratados"],x.s)
C.cR5=w(["Uma a\xe7\xe3o \xe9 proposta em tribunal estrangeiro","A mesma causa \xe9 proposta no Brasil","Sem tratado em contr\xe1rio, o juiz daqui conhece","Os dois processos seguem seus caminhos"],x.s)
C.cQE=w(["Situa\xe7\xe3o","Efeito"],x.s)
C.cOE=w(["A\xe7\xe3o no tribunal estrangeiro","N\xe3o induz litispend\xeancia aqui"],x.s)
C.cz_=w(["Mesma causa no Brasil","Juiz brasileiro pode conhecer"],x.s)
C.cBY=w(["Tratado em contr\xe1rio","A ressalva pode travar"],x.s)
C.c6f=w([C.cOE,C.cz_,C.cBY],x.E)
C.cYB=new A.a2(C.bZ,["Processo fora e processo aqui",C.cQE,C.c6f],x.M)
C.cUi=new A.a2(C.fQ,["Entenda o art. 24: dois processos podem andar, um l\xe1 e um aqui","A\xe7\xe3o em tribunal estrangeiro n\xe3o induz litispend\xeancia nem obsta o juiz brasileiro, salvo tratado ou acordo em contr\xe1rio.",C.cnn,C.cck,y.o,C.cP4,C.ckr,C.ci1,C.cR5,C.cYB],x.M)
C.c0l=w(["pe\xe7as defeituosas na f\xe1brica","a\xe7\xe3o primeiro l\xe1 fora","litispend\xeancia afastada"],x.s)
C.c8b=w(["O fornecedor entrega pe\xe7as defeituosas","Ele processa Ricardo no pa\xeds dele","Ricardo entra com a a\xe7\xe3o no Brasil","O juiz brasileiro conhece da causa"],x.s)
C.c5h=w(["Alega\xe7\xe3o","Resposta do art. 24"],x.s)
C.chf=w(["J\xe1 tem processo l\xe1 fora","N\xe3o induz litispend\xeancia aqui"],x.s)
C.ccz=w(["Mesma causa n\xe3o pode andar","N\xe3o obsta o juiz brasileiro"],x.s)
C.c1M=w(["Sem tratado em contr\xe1rio","Processo daqui segue"],x.s)
C.cQe=w([C.chf,C.ccz,C.c1M],x.E)
C.cYJ=new A.a2(C.bZ,["No caso do Ricardo",C.c5h,C.cQe],x.M)
C.cV3=new A.a2(C.eH,["Ricardo importa pe\xe7as para a f\xe1brica dele em Campinas e assinou contrato com um fornecedor estrangeiro, que entregou pe\xe7as defeituosas e ainda cobrou o pre\xe7o cheio. O fornecedor entrou primeiro com a\xe7\xe3o no tribunal do pa\xeds dele cobrando a fatura. Ricardo, que teve a linha de produ\xe7\xe3o parada por causa das pe\xe7as, entrou com a\xe7\xe3o no Brasil pedindo indeniza\xe7\xe3o e a declara\xe7\xe3o de que n\xe3o devia o valor cobrado. O fornecedor alegou litispend\xeancia, dizendo que a causa j\xe1 estava l\xe1 fora. O juiz brasileiro afastou a alega\xe7\xe3o: a\xe7\xe3o perante tribunal estrangeiro n\xe3o induz litispend\xeancia nem obsta o conhecimento da mesma causa e das conexas aqui, sem tratado em contr\xe1rio entre os pa\xedses, e o processo de Ricardo seguiu no Brasil.","Ricardo processa aqui mesmo com a\xe7\xe3o l\xe1 fora",C.c0l,C.c8b,C.cYJ],x.M)
C.cn5=w(["Pergunta: a\xe7\xe3o em tribunal estrangeiro induz litispend\xeancia no Brasil? Resposta: n\xe3o. O art. 24 diz expressamente que n\xe3o induz.","Pergunta: processo l\xe1 fora impede o juiz brasileiro de conhecer da mesma causa? Resposta: n\xe3o obsta, nem da mesma causa nem das conexas.","Pergunta: tratado internacional pode mudar essa regra? Resposta: sim. Ficam ressalvadas as disposi\xe7\xf5es em contr\xe1rio de tratados e acordos bilaterais em vigor.","Pergunta: causa pendente no Brasil impede homologar senten\xe7a estrangeira? Resposta: n\xe3o impede, quando a homologa\xe7\xe3o \xe9 exigida para produzir efeitos no Brasil.","Pergunta: litispend\xeancia entre dois processos brasileiros segue a mesma regra do art. 24? Resposta: n\xe3o. O artigo trata de tribunal estrangeiro, dentro do Brasil a litispend\xeancia tem regra pr\xf3pria."],x.s)
C.d07=new A.a2(C.dZ,["Processo l\xe1 fora n\xe3o trava o processo no Brasil","A a\xe7\xe3o proposta perante tribunal estrangeiro n\xe3o induz litispend\xeancia e n\xe3o obsta a que a autoridade judici\xe1ria brasileira conhe\xe7a da mesma causa e das conexas, ressalvados tratados internacionais e acordos bilaterais em vigor no Brasil.","Litispend\xeancia \xe9 a mesma causa j\xe1 pendente em outro ju\xedzo, que normalmente trava a segunda a\xe7\xe3o. Com tribunal estrangeiro, a regra muda: o processo l\xe1 fora n\xe3o induz litispend\xeancia aqui e n\xe3o impede o juiz brasileiro de conhecer da mesma causa e das que lhe s\xe3o conexas. A ressalva s\xe3o os tratados internacionais e acordos bilaterais em vigor no Brasil que digam o contr\xe1rio. E a pend\xeancia de causa no Brasil n\xe3o impede a homologa\xe7\xe3o de senten\xe7a estrangeira quando ela for exigida para produzir efeitos aqui.",C.cUi,C.cV3,C.cn5,"metodo_leigo_cpc_lote_021_024_2026_12_20"],x.M)
C.cCv=w(["Fins sociais e bem comum: a decis\xe3o olha al\xe9m da briga dos dois lados e considera o efeito dela na sociedade, sem premiar abuso nem criar injusti\xe7a coletiva.","Dignidade da pessoa humana: nenhuma decis\xe3o pode esmagar a pessoa, tirando o m\xednimo para viver com dignidade, como moradia, alimenta\xe7\xe3o e sal\xe1rio de subsist\xeancia.","Proporcionalidade: a medida do juiz precisa caber no tamanho do problema, nem fraca a ponto de n\xe3o resolver, nem pesada a ponto de punir al\xe9m do necess\xe1rio.","Razoabilidade: bom senso no caso concreto, evitando decis\xe3o absurda que a letra fria produziria sem olhar as circunst\xe2ncias reais.","Legalidade: o juiz continua preso \xe0 lei. Fins sociais e dignidade orientam a aplica\xe7\xe3o da lei, n\xe3o substituem a lei pela vontade do juiz.","Publicidade e efici\xeancia: decis\xe3o \xe0s claras, fundamentada e acess\xedvel \xe0s partes, com o processo andando sem desperd\xedcio de tempo, dinheiro e atos in\xfateis."],x.s)
C.c8n=w(["Art. 8\xba. Ao aplicar o ordenamento jur\xeddico, o juiz atender\xe1 aos fins sociais e \xe0s exig\xeancias do bem comum, resguardando e promovendo a dignidade da pessoa humana e observando a proporcionalidade, a razoabilidade, a legalidade, a publicidade e a efici\xeancia."],x.s)
C.cBH=w(["ordenamento jur\xeddico: o conjunto das leis e normas do pa\xeds, que o juiz aplica ao caso concreto.","fins sociais e bem comum: o efeito da decis\xe3o na sociedade e no interesse de todos, al\xe9m do interesse dos dois lados da briga.","dignidade da pessoa humana: o valor que impede a pessoa de ser tratada como coisa e protege o m\xednimo para uma vida digna.","proporcionalidade: equil\xedbrio entre a medida adotada e o problema, sem excesso e sem falta.","razoabilidade: bom senso aplicado ao caso concreto, fugindo da decis\xe3o absurda.","legalidade, publicidade e efici\xeancia: decidir conforme a lei, \xe0s claras e sem desperd\xedcio de tempo e de recursos."],x.s)
C.cac=w(["Fins sociais da lei aplicada.","Exig\xeancias do bem comum.","Efeito da decis\xe3o al\xe9m dos dois lados."],x.s)
C.cXQ=new A.a2(C.eI,[C.cac,"A briga \xe9 de dois, o efeito \xe9 de todos.","Olhar amplo"],x.M)
C.cxz=w(["Dignidade resguardada e promovida.","M\xednimo para viver protegido.","Medida proporcional e razo\xe1vel."],x.s)
C.cXK=new A.a2(C.eI,[C.cxz,"Ningu\xe9m vira n\xfamero no processo.","Pessoa no centro"],x.M)
C.cka=w(["Legalidade: preso \xe0 lei, sem inventar regra.","Publicidade: decis\xe3o \xe0s claras e fundamentada.","Efici\xeancia: sem desperd\xedcio de tempo e atos."],x.s)
C.cXP=new A.a2(C.eI,[C.cka,"Justi\xe7a humana, mas dentro da lei.","Jeito de decidir"],x.M)
C.ct_=w([C.cXQ,C.cXK,C.cXP],x.J)
C.csF=w(["fins sociais e bem comum","dignidade da pessoa","medida proporcional"],x.s)
C.cDs=w(["O juiz aplica a lei ao caso concreto","Olha o efeito na vida da pessoa","Escolhe medida proporcional e razo\xe1vel","Decide \xe0s claras, sem desperd\xedcio"],x.s)
C.c4O=w(["Cuidado","O que manda"],x.s)
C.cg3=w(["Dignidade","Proteger o m\xednimo para viver"],x.s)
C.cDF=w(["Proporcionalidade","Medida do tamanho do problema"],x.s)
C.ckX=w(["Legalidade","Decidir dentro da lei, sem inventar"],x.s)
C.cAA=w([C.cg3,C.cDF,C.ckX],x.E)
C.cYg=new A.a2(C.bZ,["Os cuidados do juiz",C.c4O,C.cAA],x.M)
C.cU5=new A.a2(C.fQ,["Entenda o art. 8: fins sociais, dignidade e os cinco cuidados do juiz","O juiz aplica o ordenamento jur\xeddico atendendo aos fins sociais e ao bem comum, promovendo a dignidade da pessoa humana, com proporcionalidade, razoabilidade, legalidade, publicidade e efici\xeancia.",C.cCv,C.c8n,y.d,C.cBH,C.ct_,C.csF,C.cDs,C.cYg],x.M)
C.cfT=w(["d\xedvida de R$ 22.000","desconto limitado","aluguel e mercado preservados"],x.s)
C.c43=w(["Andr\xe9 deve R$ 22.000 e fica sem o carro","A financeira pede bloqueio de toda a renda","O juiz limita o desconto mensal","A d\xedvida \xe9 paga sem tirar moradia e comida"],x.s)
C.cg8=w(["Parte","Resultado"],x.s)
C.c7p=w(["Financeira","Recebe m\xeas a m\xeas at\xe9 quitar"],x.s)
C.cje=w(["Andr\xe9","Continua trabalhando e pagando"],x.s)
C.cQb=w(["Filha de seis anos","Moradia e alimenta\xe7\xe3o preservadas"],x.s)
C.cgo=w([C.c7p,C.cje,C.cQb],x.E)
C.cYC=new A.a2(C.bZ,["No caso do Andr\xe9",C.cg8,C.cgo],x.M)
C.cVg=new A.a2(C.eH,["Andr\xe9, motorista de aplicativo, devia R$ 22.000 a uma financeira e n\xe3o conseguiu pagar depois que o carro ficou dois meses na oficina. A financeira pediu o bloqueio de todo o dinheiro que ca\xeda na conta dele, inclusive o valor do trabalho do m\xeas, que pagava o aluguel da casa onde Andr\xe9 mora com a filha de seis anos e a compra do mercado. O juiz reconheceu a d\xedvida e manteve a cobran\xe7a, mas limitou o desconto mensal a uma parte da renda de Andr\xe9, preservando o valor necess\xe1rio para moradia e alimenta\xe7\xe3o da fam\xedlia, e explicou os motivos na decis\xe3o p\xfablica do processo. A financeira continuou recebendo, m\xeas a m\xeas, at\xe9 quitar o d\xe9bito, e Andr\xe9 continuou trabalhando e sustentando a filha. O juiz aplicou a lei da cobran\xe7a sem esmagar a dignidade de Andr\xe9, com medida proporcional ao problema e eficiente para os dois lados.","O sal\xe1rio de Andr\xe9 n\xe3o some inteiro na d\xedvida",C.cfT,C.c43,C.cYC],x.M)
C.c_l=w(["Pergunta: o art. 8 permite ao juiz decidir contra a lei em nome do bem comum? Resposta: n\xe3o. A legalidade est\xe1 na lista do pr\xf3prio artigo. Fins sociais e dignidade orientam a aplica\xe7\xe3o da lei, n\xe3o autorizam ignor\xe1-la.","Pergunta: proporcionalidade e razoabilidade s\xe3o a mesma coisa? Resposta: s\xe3o primas, n\xe3o g\xeameas. Proporcionalidade mede o tamanho da medida diante do problema, razoabilidade \xe9 o bom senso no caso concreto.","Pergunta: proteger a dignidade do devedor significa apagar a d\xedvida? Resposta: n\xe3o. A cobran\xe7a continua, mas sem tirar o m\xednimo para a pessoa viver, como moradia, alimenta\xe7\xe3o e sal\xe1rio de subsist\xeancia.","Pergunta: publicidade no art. 8 \xe9 o juiz divulgar o processo na imprensa? Resposta: n\xe3o. \xc9 decidir \xe0s claras, com fundamenta\xe7\xe3o acess\xedvel \xe0s partes, ressalvados os casos de segredo de justi\xe7a previstos em lei.","Pergunta: efici\xeancia \xe9 decidir r\xe1pido de qualquer jeito? Resposta: n\xe3o. \xc9 resolver sem desperd\xedcio de tempo e de atos, mantendo defesa, contradit\xf3rio e qualidade da decis\xe3o."],x.s)
C.d08=new A.a2(C.dZ,["O juiz decide olhando a vida real, sem sair da lei","Ao aplicar a lei, o juiz deve buscar os fins sociais e o bem comum, proteger e promover a dignidade da pessoa humana e observar proporcionalidade, razoabilidade, legalidade, publicidade e efici\xeancia.","Isso n\xe3o autoriza o juiz a decidir pelo cora\xe7\xe3o ou inventar regra pr\xf3pria. A legalidade continua mandando: a decis\xe3o nasce da lei. O art. 8 manda olhar o efeito da decis\xe3o na vida das pessoas e na sociedade, escolher a medida proporcional ao problema, agir com bom senso, decidir \xe0s claras e sem desperd\xedcio de tempo e de recursos. \xc9 o equil\xedbrio entre a letra da lei e a consequ\xeancia humana da decis\xe3o.",C.cU5,C.cVg,C.c_l,"metodo_leigo_cpc_lote_005_008_2026_12_20"],x.M)
C.d7D={cf88:0,cf:1,"cf88-adct":2}
C.ali=new A.a2(C.d7D,["cf88","cf88","cf88-adct"],x.l)
C.d8x={eca:0,"estatuto-eca":1,eca_estatuto_crianca_adolescente:2,ei:3,"estatuto-idoso":4,ei_estatuto_idoso:5,eoab:6,"estatuto-oab":7,eoab_estatuto_oab:8,ec:9,"estatuto-cidade":10,ec_estatuto_cidade:11,ed:12,"estatuto-desarmamento":13,ed_estatuto_desarmamento:14,epd:15,"estatuto-pessoa-deficiencia":16,epd_estatuto_pessoa_deficiencia:17,eir:18,"estatuto-igualdade-racial":19,eir_estatuto_igualdade_racial:20,ej:21,"estatuto-juventude":22,ej_estatuto_juventude:23,emet:24,"estatuto-metropole":25,emet_estatuto_metropole:26,em:27,"estatuto-militares":28,em_estatuto_militares:29,eind:30,"estatuto-indio":31,eind_estatuto_indio:32,eref:33,"estatuto-refugiado":34,eref_estatuto_refugiado:35,eterra:36,"estatuto-terra":37,eterra_estatuto_terra:38,et:39,"estatuto-torcedor":40,et_estatuto_torcedor:41,epc:42,"estatuto-cancer":43,"estatuto-pessoa-cancer":44,epc_estatuto_pessoa_cancer:45,eme:46,"estatuto-mpe":47,"estatuto-microempresa":48,eme_estatuto_microempresa:49,"lc-simples-nacional":50,l8112:51,"lei-servidor":52}
C.d0S=new A.a2(C.d8x,["estatuto-eca","estatuto-eca","estatuto-eca","estatuto-idoso","estatuto-idoso","estatuto-idoso","estatuto-oab","estatuto-oab","estatuto-oab","estatuto-cidade","estatuto-cidade","estatuto-cidade","estatuto-desarmamento","estatuto-desarmamento","estatuto-desarmamento","estatuto-pessoa-deficiencia","estatuto-pessoa-deficiencia","estatuto-pessoa-deficiencia","estatuto-igualdade-racial","estatuto-igualdade-racial","estatuto-igualdade-racial","estatuto-juventude","estatuto-juventude","estatuto-juventude","estatuto-metropole","estatuto-metropole","estatuto-metropole","estatuto-militares","estatuto-militares","estatuto-militares","estatuto-indio","estatuto-indio","estatuto-indio","estatuto-refugiado","estatuto-refugiado","estatuto-refugiado","estatuto-terra","estatuto-terra","estatuto-terra","estatuto-torcedor","estatuto-torcedor","estatuto-torcedor","estatuto-cancer","estatuto-cancer","estatuto-cancer","estatuto-cancer","estatuto-mpe","estatuto-mpe","estatuto-mpe","estatuto-mpe","estatuto-mpe","lei-servidor","lei-servidor"],x.l)
C.aTp=new A.F(1,1,0.9529411764705882,0.8784313725490196,D.p)
C.aVS=new A.F(1,1,0.8784313725490196,0.6980392156862745,D.p)
C.aXq=new A.F(1,1,0.8,0.5019607843137255,D.p)
C.aRO=new A.F(1,1,0.7176470588235294,0.30196078431372547,D.p)
C.aUm=new A.F(1,1,0.6549019607843137,0.14901960784313725,D.p)
C.aVx=new A.F(1,1,0.596078431372549,0,D.p)
C.aWc=new A.F(1,0.984313725490196,0.5490196078431373,0,D.p)
C.aTX=new A.F(1,0.9607843137254902,0.48627450980392156,0,D.p)
C.aW7=new A.F(1,0.9372549019607843,0.4235294117647059,0,D.p)
C.aSq=new A.F(1,0.9019607843137255,0.3176470588235294,0,D.p)
C.d0i=new A.dy([50,C.aTp,100,C.aVS,200,C.aXq,300,C.aRO,400,C.aUm,500,C.aVx,600,C.aWc,700,C.aTX,800,C.aW7,900,C.aSq],x.g4)
C.QL=new A.Xk(C.d0i,1,1,0.596078431372549,0,D.p)
C.aUa=new A.F(1,1,0.9921568627450981,0.9058823529411765,D.p)
C.aXo=new A.F(1,1,0.9764705882352941,0.7686274509803922,D.p)
C.aVe=new A.F(1,1,0.9607843137254902,0.615686274509804,D.p)
C.aWj=new A.F(1,1,0.9450980392156862,0.4627450980392157,D.p)
C.aXk=new A.F(1,1,0.9333333333333333,0.34509803921568627,D.p)
C.aRF=new A.F(1,1,0.9215686274509803,0.23137254901960785,D.p)
C.aWz=new A.F(1,0.9921568627450981,0.8470588235294118,0.20784313725490197,D.p)
C.aUS=new A.F(1,0.984313725490196,0.7529411764705882,0.17647058823529413,D.p)
C.aUN=new A.F(1,0.9764705882352941,0.6588235294117647,0.1450980392156863,D.p)
C.aTU=new A.F(1,0.9607843137254902,0.4980392156862745,0.09019607843137255,D.p)
C.d0h=new A.dy([50,C.aUa,100,C.aXo,200,C.aVe,300,C.aWj,400,C.aXk,500,C.aRF,600,C.aWz,700,C.aUS,800,C.aUN,900,C.aTU],x.g4)
C.Gz=new A.Xk(C.d0h,1,1,0.9215686274509803,0.23137254901960785,D.p)
C.dd2=new A.v(11.75,3.75)
C.ddf=new A.v(0,0.025)
C.aA4=new B.aW6(null)
C.aPL=new A.cU(D.w,null,null,C.aA4,null)
C.deA=new A.B(BG.jL,C.aPL,null)
C.emd=new A.E("Buscando tr\xeas videoaulas deste tema...",null,D.U5,D.I,null,null,null,null,null,null,null)
C.dXj=new A.t(!0,D.c6,null,null,null,null,13.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ejJ=new A.E("A primeira busca pode levar alguns segundos.",null,C.dXj,D.I,null,null,null,null,null,null,null)
C.cRf=w([D.tP,D.bJ,C.emd,D.ah,C.ejJ],x.p)
C.aXR=new A.ea(D.B,D.d,D.e,D.j,null,D.i,null,0,C.cRf,null)
C.deR=new A.B(BM.a_p,C.aXR,null)
C.btD=new A.a4(Bt.yo,6,D.c5,null,null,null)
C.df_=new A.B(N.no,C.btD,null)
C.d55=new BB.DN(D.ai,"Ouvindo o grifo por voz",null)
C.dfa=new A.B(D.bS,C.d55,null)
C.emi=new A.E("Este PDF n\xe3o traz cap\xedtulos marcados. Use as miniaturas para navegar pelas p\xe1ginas.",null,D.iW,null,null,null,null,null,null,null,null)
C.dfn=new A.B(D.ak,C.emi,null)
C.bsq=new A.a4(By.qU,20,D.c5,null,null,null)
C.dfW=new A.B(BH.Mg,C.bsq,null)
C.b30=new A.O(10,18,10,0)
C.dg3=new A.B(C.b30,C.aA4,null)
C.vN=new B.bsT(2,"annotationAndForms")
C.dnR=new B.bsU(1,"center")
C.do_=new B.aa5(0,"fit")
C.do0=new B.aa5(1,"fill")
C.zq=new B.aa5(3,"none")
C.Rs=new B.qM(0,"top")
C.dof=new B.qM(1,"left")
C.amL=new B.qM(10,"bottomLeft")
C.dog=new B.qM(11,"bottomCenter")
C.amM=new B.qM(12,"bottomRight")
C.doh=new B.qM(2,"right")
C.GW=new B.qM(3,"bottom")
C.amN=new B.qM(4,"topLeft")
C.doi=new B.qM(5,"topCenter")
C.amO=new B.qM(6,"topRight")
C.doj=new B.qM(7,"centerLeft")
C.dok=new B.qM(8,"center")
C.dol=new B.qM(9,"centerRight")
C.Rt=new B.aaa(0,"high")
C.GX=new B.aaa(2,"low")
C.doq=new B.j3(0,0,0,0)
C.mC=new B.lF(0,"ltr")
C.GY=new B.lF(1,"rtl")
C.zr=new B.lF(2,"vrtl")
C.GZ=new B.lF(3,"unknown")
C.vO=new B.azF(0,"a")
C.Ru=new B.azF(1,"b")
C.b22=new A.b3(6e4)
C.dor=new B.azG(D.iD,D.CS,C.b22)
C.dos=new B.Y2(0,"tap")
C.dot=new B.Y2(1,"doubleTap")
C.dou=new B.Y2(2,"longPress")
C.dov=new B.Y2(3,"secondaryTap")
C.amP=new B.Pu(0,"selectedText")
C.amQ=new B.Pu(1,"nonSelectedText")
C.amR=new B.Pu(2,"background")
C.dow=new B.aah(12,2.5)
C.dox=new B.aah(8,2.7777777777777777)
C.amS=new B.Pv(0,"normal")
C.amT=new B.Pv(1,"hover")
C.amU=new B.Pv(2,"dragging")
C.Rv=new B.E2(0,"detached")
C.doy=new B.E2(2,"noVisiblePages")
C.rH=new B.E2(3,"pending")
C.doz=new B.E2(4,"failed")
C.doA=new B.E2(5,"ready")
C.dr1=new B.buu(1,"bgra8888")
C.e0F=new A.t(!0,D.o,null,null,null,null,11,D.q,null,null,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e8p=new A.E("Ouvir",null,C.e0F,null,null,null,null,null,null,null,null)
C.ds8=new A.dU(null,null,null,0,null,null,C.e8p,null)
C.dt5=new B.hv("Liga\xe7\xf5es diretas","Territorialidade, lugar do crime e pena cumprida","O art. 5\xba \xe9 a regra geral da territorialidade, crime no Brasil sob lei brasileira. O art. 6\xba diz onde o crime se considera praticado. O art. 8\xba manda atenuar ou computar a pena j\xe1 cumprida no estrangeiro pelo mesmo crime.",D.t,AN.Ea,D.t,null,D.t)
C.dFz=new A.ae(11,5,22,19)
C.dFA=new A.ae(11,9,17,15)
C.dFP=new A.ae(-17976931348623157e292,-17976931348623157e292,17976931348623157e292,17976931348623157e292)
C.dGn=new B.Eo(C.lx,null)
C.aGz=new A.aB(A6.w0,A6.w0,D.aA,D.aA)
C.dHh=new A.bg(C.aGz,D.A)
C.bt7=new A.a4(D.dw,20,D.bP,null,null,null)
C.dWD=new A.t(!0,D.bP,null,null,null,null,14.5,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.emE=new A.E("Assistir agora",null,C.dWD,null,null,null,null,null,null,null,null)
C.ckM=w([C.bt7,D.iS,C.emE],x.p)
C.dI6=new A.aU(D.E,D.d,D.e,D.j,null,D.i,null,0,C.ckM,null)
C.btf=new A.a4(D.ky,22,D.bb,null,null,null)
C.eaI=new A.E("Um exemplo para testar se entendeu",null,D.is,null,null,null,null,null,null,null,null)
C.b82=new A.aO(1,D.P,C.eaI,null)
C.c5u=w([C.btf,D.O,C.b82],x.p)
C.dIc=new A.aU(D.E,D.d,D.e,D.j,null,D.i,null,0,C.c5u,null)
C.bwv=new A.a4(AO.hp,16,D.f,null,null,null)
C.edE=new A.E("Ver no Planalto",null,D.hU,null,null,null,null,null,null,null,null)
C.c7E=w([C.bwv,D.O,C.edE],x.p)
C.dIr=new A.aU(D.E,D.d,D.F,D.j,null,D.i,null,0,C.c7E,null)
C.d8G={CP:0,CC:1,CPP:2,CLT:3,CDC:4,CTN:5,CTB:6,CE:7,CPM:8,CPPM:9,CCOM:10,CFLOR:11,CMIN:12,CAGUA:13,CTEL:14,CF88:15}
C.dKz=new A.c5(C.d8G,16,x.b)
C.d6G={Ideia:0,Entenda:1,Exemplo:2,Pegadinhas:3}
C.dKC=new A.c5(C.d6G,4,x.b)
C.d6O={a:0,ao:1,aos:2,as:3,com:4,da:5,das:6,de:7,do:8,dos:9,e:10,em:11,na:12,nas:13,no:14,nos:15,o:16,os:17,para:18,pela:19,pelas:20,pelo:21,pelos:22,por:23,que:24,se:25,um:26,uma:27,art:28,artigo:29,lei:30,codigo:31,direito:32,videoaula:33,aula:34}
C.dL0=new A.c5(C.d6O,35,x.b)
C.d7k={cp:0,cc:1,cpc:2,eoab:3,ei:4}
C.dLQ=new A.c5(C.d7k,5,x.b)
C.d6w={Entenda:0,Exemplo:1}
C.dLR=new A.c5(C.d6w,2,x.b)
C.dO6=new A.ac(44,44,null,null)
C.aGG=new A.aB(D.mE,D.mE,D.mE,D.mE)
C.bZh=new A.oC(4,C.aGG,null,null,D.o,null,null,null,null)
C.dOl=new A.ac(180,null,C.bZh,null)
C.bw1=new A.a4(D.cX,21,D.bP,null,null,null)
C.dOv=new A.ac(44,44,C.bw1,null)
C.aQI=new A.hJ(2.4,null,null,null,null,D.o,null,null,null,null)
C.dOx=new A.ac(22,22,C.aQI,null)
C.bpD=new A.a4(Aq.v_,null,D.YX,null,null,null)
C.aQ2=new A.cU(D.w,null,null,C.bpD,null)
C.dOz=new A.ac(null,200,C.aQ2,null)
C.eiH=new A.E("T",null,D.ave,null,null,null,null,null,null,null,null)
C.aQd=new A.cU(D.w,null,null,C.eiH,null)
C.dOB=new A.ac(44,44,C.aQd,null)
C.fd9=new A.z("rodape-artigo-oculto",x.O)
C.dOF=new A.ac(0,0,null,C.fd9)
C.bx_=new A.a4(D.cN,22,D.f,null,null,null)
C.dP3=new A.ac(44,44,C.bx_,null)
C.dQM=new A.m7("pdfrx.backgroundWork")
C.au3=new A.wt("move")
C.au4=new A.wt("none")
C.dSz=new A.a_8(1,"sentences")
C.auX=new A.bm(" \u2014 ",null,null,D.a3,null,null,null,null,null,null,null)
C.dUu=new A.t(!0,C.Cr,null,null,null,null,11.5,D.q,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dUz=new A.t(!0,null,null,null,null,null,17,null,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dV_=new A.t(!0,D.o,null,null,null,null,20,D.ao,null,0.4,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dV6=new A.t(!0,D.a5,null,null,null,null,16,null,null,null,null,null,1.52,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dVj=new A.t(!0,D.f,null,null,null,null,19,D.ao,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.Ts=new A.t(!0,D.bP,null,"Barlow",null,null,null,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dW4=new A.t(!0,D.a4,null,null,null,null,18,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dWk=new A.t(!0,D.f,null,"PlusJakartaSans",null,null,30,D.fe,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.Tu=new A.t(!0,D.f,null,null,null,null,23,D.ao,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.avg=new A.t(!0,K.ki,null,null,null,null,15.5,D.q,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dWN=new A.t(!0,D.a4,null,null,null,null,15.5,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dWW=new A.t(!0,D.f,null,null,null,null,19,D.ao,null,null,null,null,1.38,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dX0=new A.t(!0,D.f,null,null,null,null,16.5,D.q,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dXh=new A.t(!0,D.bs,null,null,null,null,16,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dXw=new A.t(!0,D.f,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.aU0=new A.F(1,0.09019607843137255,0.1450980392156863,0.32941176470588235,D.p)
C.dXF=new A.t(!0,C.aU0,null,null,null,null,12,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dXH=new A.t(!0,D.a4,null,null,null,null,19,D.ao,null,null,null,null,1.42,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dXM=new A.t(!0,D.f,null,null,null,null,26,D.ao,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dYd=new A.t(!0,D.c5,null,null,null,null,12.5,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dYm=new A.t(!0,D.a4,null,null,null,null,19,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dYE=new A.t(!0,D.f,null,null,null,null,16,D.q,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dZ7=new A.t(!0,D.f,null,null,null,null,15,D.q,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.avC=new A.t(!0,D.f,null,null,null,null,16.5,D.q,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dZD=new A.t(!0,A5.cT,null,null,null,null,12.5,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dZN=new A.t(!0,D.a4,null,null,null,null,16,D.q,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dZQ=new A.t(!0,D.f,null,null,null,null,18,D.ao,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.TJ=new A.t(!0,D.qg,null,null,null,null,12,D.q,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e_e=new A.t(!0,D.f,null,null,null,null,28,D.Y,null,null,null,null,1.08,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e0a=new A.t(!0,D.a4,null,null,null,null,16,D.q,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e0h=new A.t(!0,D.j4,null,null,null,null,13,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e0y=new A.t(!0,D.a4,null,null,null,null,27,D.Y,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e0K=new A.t(!0,D.a4,null,null,null,null,14.5,null,null,null,null,null,1.48,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.aw1=new A.t(!0,D.f,null,null,null,null,17,D.ao,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e1t=new A.t(!0,C.YC,null,null,null,null,10.5,D.q,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e2G=new A.t(!0,D.bP,null,null,null,null,13,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e2H=new A.t(!0,D.a4,null,null,null,null,24,D.q,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e2U=new A.t(!0,D.na,null,null,null,null,13,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e2W=new A.t(!0,D.a5,null,null,null,null,14,D.q,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e3n=new A.t(!0,D.o,null,null,null,null,20,D.ao,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e4F=new A.t(!0,D.f,null,null,null,null,18,D.ao,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e4O=new A.t(!0,D.c6,null,null,null,null,13.5,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.awH=new A.t(!0,D.f,null,null,null,null,11,D.Y,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e5A=new A.t(!0,As.or,null,null,null,null,12,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e5L=new A.t(!0,D.f,null,null,null,null,14,D.q,null,null,null,null,1.05,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e5O=new A.t(!0,D.f,null,null,null,null,20,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e5T=new A.t(!0,D.a4,null,null,null,null,17,D.q,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e6J=new A.t(!0,D.hH,null,null,null,null,14.5,D.q,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e7Q=new A.E("Confira sua conex\xe3o e toque em tentar de novo.",null,null,D.I,null,null,null,null,null,null,null)
C.e7Z=new A.E("Ouvir esta p\xe1gina",null,null,null,null,null,null,null,null,null,null)
C.e8c=new A.E("Preparando as primeiras p\xe1ginas",null,D.t6,null,null,null,null,null,null,null,null)
C.e8k=new A.E("PERGUNTAS E PISTAS",null,C.avE,null,null,null,null,null,null,null,null)
C.dWs=new A.t(!0,D.f,null,null,null,null,26,D.Y,null,null,null,null,1.05,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e9r=new A.E("Resumo",null,C.dWs,null,null,null,null,null,null,null,null)
C.avR=new A.t(!0,D.dL,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e9t=new A.E("Apagar anota\xe7\xe3o",null,C.avR,null,null,null,null,null,null,null,null)
C.eac=new A.E("Tags",null,D.bi,null,null,null,null,null,null,null,null)
C.e49=new A.t(!0,A5.cT,null,null,null,null,11,D.Y,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ear=new A.E("RESUMO DO RODAP\xc9",null,C.e49,null,null,null,null,null,null,null,null)
C.ebL=new A.E("Praticar",null,Ad.IJ,null,null,null,null,null,null,null,null)
C.e7q=new A.t(!0,D.na,null,null,null,null,11,D.Y,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ebN=new A.E("RESUMO CONCEITUAL",null,C.e7q,null,null,null,null,null,null,null,null)
C.ebV=new A.E("Escutar p\xedlula do artigo",null,null,null,null,null,null,null,null,null,null)
C.ect=new A.E("Remover",null,null,null,null,null,null,null,null,null,null)
C.ecU=new A.E("Anterior",null,null,null,null,null,null,null,null,null,null)
C.ecY=new A.E("Onde a banca tenta confundir",null,C.Tu,null,null,null,null,null,null,null,null)
C.edD=new A.E("Ir",null,null,null,null,null,null,null,null,null,null)
C.edY=new A.E("Ir para p\xe1gina",null,null,null,null,null,null,null,null,null,null)
C.ee0=new A.E("Ouvir a aula inteira",null,null,null,null,null,null,null,null,null,null)
C.ee9=new A.E("Grifar",null,D.hf,null,null,null,null,null,null,null,null)
C.eeN=new A.E("Come\xe7ar do in\xedcio",null,null,null,null,null,null,null,null,null,null)
C.e_R=new A.t(!0,D.bs,null,null,null,null,15,D.q,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.eft=new A.E("Feche a tela e explique em voz alta, sem ler. Se travar numa parte, volte s\xf3 nela. \xc9 ali que o estudo precisa continuar.",null,C.e_R,null,null,null,null,null,null,null,null)
C.e37=new A.t(!0,D.f,null,null,null,null,11,D.Y,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.egz=new A.E("M\xc9TODO FEYNMAN",null,C.e37,null,null,null,null,null,null,null,null)
C.e67=new A.t(!0,D.a5,null,null,null,null,15,D.q,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ehf=new A.E("Esta aula ainda n\xe3o entrou no acervo. Volte em breve, o conte\xfado aparece aqui assim que for publicado.",null,C.e67,D.I,null,null,null,null,null,null,null)
C.ehm=new A.E("Cor do grifo",null,D.bi,null,null,null,null,null,null,null,null)
C.dVL=new A.t(!0,D.c6,null,null,null,null,15,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ei0=new A.E("Tr\xeas videoaulas sobre este tema. Escolha a que combina com o seu jeito de estudar.",null,C.dVL,null,null,null,null,null,null,null,null)
C.ei2=new A.E("Videoaula",null,D.bi,null,null,null,null,null,null,null,null)
C.eiS=new A.E("Apagar todos",null,C.avR,null,null,null,null,null,null,null,null)
C.ejj=new A.E("M\xc9TODO CORNELL",null,C.awH,null,null,null,null,null,null,null,null)
C.ejo=new A.E("N\xe3o foi poss\xedvel abrir este PDF agora.",null,N.U4,D.I,null,null,null,null,null,null,null)
C.axh=new A.E("Sua anota\xe7\xe3o",null,D.bi,null,null,null,null,null,null,null,null)
C.ek0=new A.E("Anota\xe7\xe3o do artigo",null,D.hf,null,null,null,null,null,null,null,null)
C.e7l=new A.t(!0,D.f,null,null,null,null,18,D.ao,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.el2=new A.E("\xd7",null,C.e7l,null,null,null,null,null,null,null,null)
C.elE=new A.E("Abrindo o livro",null,Ab.wx,null,null,null,null,null,null,null,null)
C.emB=new A.E("A cena do caso, antes da decis\xe3o.",null,AD.TT,null,null,null,null,null,null,null,null)
C.enb=new A.E("Voc\xea parou nessa p\xe1gina na \xfaltima leitura.",null,Bc.avM,null,null,null,null,null,null,null,null)
C.e2j=new A.t(!0,K.ki,null,null,null,null,15.5,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.enW=new A.E("As trocas mais comuns em prova, guardadas s\xf3 nesta aba, sem repetir o Entenda.",null,C.e2j,null,null,null,null,null,null,null,null)
C.enY=new A.E("Fun\xe7\xf5es",null,Ad.IJ,null,null,null,null,null,null,null,null)
C.axJ=new B.a_n(0,"conceitual")
C.eoG=new B.a_n(1,"feynman")
C.eoH=new B.a_n(2,"cornell")
C.f2W=A.cJ("aa4")
C.f2X=A.cJ("IW")
C.f2Y=A.cJ("esK")
C.f2Z=A.cJ("IX")
C.f3_=A.cJ("B2")
C.f30=A.cJ("esP")
C.f3Z=new A.z("busca-artigo-proxima",x.O)
C.f49=new A.z("contagem-busca-artigo",x.O)
C.f4i=new A.z("aula-artigo-paginas",x.O)
C.f4J=new A.z("remover-grifo-gaveta",x.O)
C.f4N=new A.z("campo-anotacao-grifo",x.O)
C.f50=new A.z("aula-artigo-ouvir-inteira",x.O)
C.f5B=new A.z("ideia-conteudo-estudo-tabela",x.O)
C.f5D=new A.z("campo-busca-artigo",x.O)
C.f6_=new A.z("resumo-artigo-cornell",x.O)
C.f62=new A.z("ideia-brilho-painel-inicio",x.O)
C.f6j=new A.z("ideia-card-unico-vermelho",x.O)
C.f6s=new A.z("ideia-brilho-painel-inicio-art7",x.O)
C.f6t=new A.z("caneta-grifo-artigo",x.O)
C.f6A=new A.z("fonte-mais",x.O)
C.f6K=new A.z("menu-rodape-artigo",x.O)
C.f6L=new A.z("adicionar-tag-grifo",x.O)
C.f6Q=new A.z("videoaula-artigo-tela",x.O)
C.f6X=new A.z("busca-artigo-fechar",x.O)
C.f78=new A.z("selo-grifar-quantidade",x.O)
C.f7c=new A.z("alternancia-partes-artigo",x.O)
C.f7h=new A.z("resumo-artigo-conceitual",x.O)
C.f7m=new A.z("botao-busca-artigo",x.O)
C.f7z=new A.z("salvar-grifo-gaveta",x.O)
C.f7Q=new A.z("pdf-botao-busca",x.O)
C.f7S=new A.z("brasao-fixo-artigo",x.O)
C.f8e=new A.z("chavinha-grifo-pronto",x.O)
C.f8l=new A.z("aula-artigo-proxima",x.O)
C.f8n=new A.z("interruptor-grifo-pronto",x.O)
C.f8V=new A.z("pegadinhas-piloto-cp-art1",x.O)
C.f8U=new A.z("pegadinhas-piloto-cp-art7",x.O)
C.f96=new A.z("botao-fechar-artigo-flutuante",x.O)
C.f9b=new A.z("fechar-detalhe-grifo-pronto",x.O)
C.f9z=new A.z("aula-artigo-anterior",x.O)
C.f9A=new A.z("videoaula-artigo-tentar-de-novo",x.O)
C.f9I=new A.z("campo-tag-grifo",x.O)
C.f9R=new A.z("pdf-painel-esquerdo",x.O)
C.fa9=new A.z("funcoes-artigo-tela-toda",x.O)
C.faQ=new A.z("pdf-barra-busca",x.O)
C.faZ=new A.z("pdf-botao-painel",x.O)
C.fb4=new A.z("aula-artigo-vazia",x.O)
C.fbe=new A.z("botao-fonte-artigo",x.O)
C.fbn=new A.z("ideia-card-unico-vermelho-art7",x.O)
C.fbA=new A.z("pdf-botao-tela-cheia",x.O)
C.fbF=new A.z("fonte-menos",x.O)
C.fbV=new A.z("pegadinhas-conteudo-estudo-tabela",x.O)
C.fbZ=new A.z("resumo-artigo-cornell-folha-escura",x.O)
C.fcz=new A.z("termos-piloto-cp-art1",x.O)
C.fcy=new A.z("termos-piloto-cp-art7",x.O)
C.fcB=new A.z("gaveta-anotacao-grifo",x.O)
C.fcC=new A.z("pdfrxAnchorAPositioned",x.O)
C.fcD=new A.z("pdfrxAnchorBPositioned",x.O)
C.fcE=new A.z("pdfrxContextMenuPositioned",x.O)
C.fcF=new A.z("pdfrxMagnifierPositioned",x.O)
C.fcN=new A.z("busca-artigo-anterior",x.O)
C.fcO=new A.z("barra-busca-artigo",x.O)
C.fd1=new A.z("pdf-sair-tela-cheia",x.O)
C.fdh=new A.z("lista-grifo-pronto",x.O)
C.fdA=new A.z("texto-artigo",x.O)
C.fdJ=new A.z("formula-vade-mecum-cp1a5",x.O)
C.fe_=new A.z("diferencas-piloto-cp-art1",x.O)
C.fdZ=new A.z("diferencas-piloto-cp-art7",x.O)
C.fe0=new A.z("resumo-artigo-feynman",x.O)
C.feo=new A.z("aula-artigo-carregando",x.O)
C.bmJ=new A.ag(57911,"MaterialIcons",!1)
C.bxP=new A.a4(C.bmJ,50,C.Gz,null,null,null)
C.ff1=new A.uV(C.bxP,D.Rx,null,null)
C.a29=new A.ag(61296,"MaterialIcons",!1)
C.fgU=new B.afg(C.a29,"DIFEREN\xc7AS DO ARTIGO","Conceitos parecidos, separados","Cada comparativo mostra o crit\xe9rio que separa os dois lados e fecha com a conclus\xe3o curta.",null)
C.az7=new B.Lr(C.a29,"DIFEREN\xc7AS DO ARTIGO","Parecidos, mas n\xe3o iguais","Compare pelo crit\xe9rio que separa cada par. \xc9 essa fronteira que a quest\xe3o costuma trocar.",null)
C.fgZ=new B.Lr(C.Em,"PEGADINHAS DO ARTIGO","Onde a banca tenta confundir","As trocas mais comuns em prova: anterioridade n\xe3o \xe9 impunidade, semelhan\xe7a n\xe3o \xe9 lei e lei favor\xe1vel n\xe3o \xe9 lei grave voltando no tempo.",null)
C.fh_=new B.Lr(T.ls,"TERMOS DO ARTIGO","As palavras, sem juridiqu\xeas","Cada termo abaixo aparece no art. 7\xba ou \xe9 necess\xe1rio para entender quando a lei brasileira alcan\xe7a o crime cometido l\xe1 fora.",null)
C.fh0=new B.Lr(T.ls,"TERMOS DO ARTIGO","As palavras, sem juridiqu\xeas","Cada termo abaixo aparece no art. 1\xba ou \xe9 necess\xe1rio para entender a frase dele sem trocar o sentido.",null)
C.fh1=new B.Lr(C.Em,"PEGADINHAS DO ARTIGO","Onde a banca tenta confundir","As trocas mais comuns em prova: tratar o inciso II como direto, esquecer uma condi\xe7\xe3o e ampliar hip\xf3tese que o texto fechou.",null)
C.fh7=new B.Lt(null)
C.wM=new B.ahy(0,"pan")
C.B_=new B.ahy(1,"scale")
C.azx=new B.ahy(2,"rotate")
C.B8=new B.a2d(0,"invalid")
C.fmF=new B.a2d(1,"incomplete")
C.azU=new B.a2d(2,"complete")
C.l1=new B.a2x(0,"none")
C.Jx=new B.a2x(1,"free")
C.hB=new B.a2x(2,"a")
C.i_=new B.a2x(3,"b")
C.bpn=new A.ag(985265,"MaterialIcons",!1)
C.fnh=new B.M9(C.bpn,"Onde a explica\xe7\xe3o costuma travar",D.ai,null)
C.fni=new B.M9(D.ic,"O conceito, parte por parte",D.cG,null)
C.fnj=new B.M9(T.ls,"Palavras que sustentam o conceito",D.cG,null)
C.fnk=new B.M9(D.me,"Agora conte em passos simples",D.ai,null)
C.fnl=new B.M9(Al.nz,"N\xe3o confunda",D.ai,null)
C.fnH=new B.a2J(0,"none")
C.fnI=new B.a2J(1,"unmeasured")
C.fnJ=new B.a2J(2,"preview")
C.fnK=new B.a2J(3,"partial")})();(function staticFields(){$.dTo=A.H(x.N,A.K("HF"))
$.e82=A.H(x.N,A.K("a9<HF?>"))
$.dUf=A.H(x.N,A.K("V<c,L<bc>>"))
$.e93=A.au(x.N)
$.dxH=A.H(x.N,x.T)
$.e81=A.H(x.N,A.K("a9<zO>"))
$.e9g=!1
$.dyX=A.au(x.K)
$.e6Z=0
$.ea3=0
$.dRc=null
$.e2r=null
$.dUX=A.H(x.K,A.K("Hl"))})();(function lazyInitializers(){var w=a.lazyFinal,v=a.lazy
w($,"eXb","dNZ",()=>new A.f8(new B.bt2(),A.H(A.K("E0"),A.K("aV<qL,IU>")),A.K("f8<E0,qL,IU>")))
w($,"f_o","eig",()=>new B.btR())
w($,"f_r","eij",()=>new A.Q())
w($,"eXa","egr",()=>B.esC(new B.bsV()))
w($,"eXc","egs",()=>{var u,t,s=A.H(x.S,A.K("nV"))
for(u=0;u<14;++u){t=C.cxB[u]
s.m(0,t.c,t)}return s})
w($,"eXd","egt",()=>A.lb(null))
w($,"eXf","egu",()=>A.T("(\\s+)",!0,!1,!1,!0))
w($,"eXe","dXj",()=>A.T("\\r?\\n",!0,!1,!1,!0))
v($,"esO","b_J",()=>new B.btQ())})()};
(a=>{a["oRYAfJ1buiClSJjQrJINLIOUnYg="]=a.current})($__dart_deferred_initializers__);