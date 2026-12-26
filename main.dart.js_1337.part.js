((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,D,C,T,U,N,V,W,H,X,Y,Z,A_,A0,A1,A2,A3,A4,O,B={axz:function axz(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},awC:function awC(d,e){this.c=d
this.a=e},bii:function bii(d,e){this.a=d
this.b=e},bih:function bih(d,e){this.a=d
this.b=e},axA:function axA(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},aEY:function aEY(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},bSi:function bSi(d){this.a=d},bSh:function bSh(){},bSg:function bSg(d){this.a=d},
Cu(d){var x,w,v=A.zl.h(0,d)
if(v==null)return null
for(x=0;x<13;++x){w=A.ad1[x]
if(w.a===v)return w}return null},
dWI(d){var x=y.k
x=D.G(new D.R(A.a8s,new B.dM3(d),x),x.i("J.E"))
C.c.b9(x,new B.dM4())
return x},
a3G(d,e){var x,w
for(x=0;x<100;++x){w=A.a8s[x]
if(w.a===d&&w.b===e)return w}return null},
aqU(d){var x,w={}
w.a=d.toLowerCase()
A.cSL.aU(0,new B.dLk(w))
w=w.a
x=D.S("[^a-z0-9]+",!0,!1,!1,!1)
return C.b.q(D.a6(w,x," "))},
eP0(d,e){var x,w=y.V,v=new D.R(D.a(B.aqU(e).split(" "),w),new B.dJz(),y.C)
if(!v.gS(0).t())return!0
w=D.a([d.b,d.c,d.d],w)
C.c.v(w,d.r)
x=B.aqU(C.c.a3(w," "))
return v.cG(0,new B.dJA(x,D.a6(x," ","")))},
eLe(d){var x,w,v=d.a
if(v==="cf88")return"codigos"
x=d.e
if(x==="constituicao")return"constituicoes-antigas"
if(x==="codigo")return"codigos"
if(x==="oab")return"oab"
if(x==="estatuto"||C.b.O(d.b,"Estatuto"))return"estatutos"
if(C.Sv.k(0,v))return"leis-penais"
w=d.d
x=D.S("^LC\\b|Lei Complementar",!1,!1,!1,!1)
if(x.b.test(w))return"complementares"
if(C.b.O(w,"Decreto-Lei"))return"decretos-leis"
x=D.S("^Decreto\\b",!0,!1,!1,!1)
if(x.b.test(w))return"decretos"
if(!C.b.k(w,"Medida Provis\xf3ria")){x=D.S("^MP\\b",!0,!1,!1,!1)
x=x.b.test(w)}else x=!0
if(x)return"medidas-provisorias"
if(C.Sw.k(0,v))return"leis-especiais"
return"ordinarias"},
a3z(d){var x=y.r,w=D.G(new D.R(A.a7i,new B.dJD(d),x),x.i("J.E"))
return w},
eEK(d){var x,w,v
if(d==null)x=null
else{w=J.a1(d)
w=D.a6(w,"#","")
x=w}if(x==null)x=""
v=D.b8(x,16)
if(v==null||x.length!==6)return M.Ly
return D.d9((v|4278190080)>>>0)},
dRL(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l="pilula_id"
if(!y.f.b(d))return m
x=new B.buF(d)
if(J.aq(x.$1(l))===0)return m
w=J.P(d)
v=w.h(d,"criado_em")
if(v==null)v=w.h(d,"ultimo_acesso_em")
u=x.$1(l)
t=x.$1("lei_id")
s=x.$1("lei_nome")
r=x.$1("artigo_numero")
q=x.$1("artigo_rotulo")
x=x.$1("titulo")
p=B.eEK(w.h(d,"cor"))
o=w.h(d,"duracao")
o=o==null?m:J.a1(o)
w=w.h(d,"audio_url")
w=w==null?m:J.a1(w)
n=v==null?m:J.a1(v)
return new B.lE(u,t,s,r,q,x,p,o,w,D.e6(n==null?"":n))},
exK(d){return new B.KQ(d,null)},
a09(d,e){var x,w
if(R.dHz(e,"",""))return null
for(x=0;x<138;++x){w=A.a7i[x]
if(w.a===e)return w}return null},
bVR(d){var x=0,w=D.l(y.H),v,u
var $async$bVR=D.h(function(e,f){if(e===1)return D.i(f,w)
for(;;)switch(x){case 0:x=3
return D.b(d.ga2c().h6(),$async$bVR)
case 3:u=f
if(d.c==null){x=1
break}d.l(new B.bVS(d,u))
case 1:return D.j(v,w)}})
return D.k($async$bVR,w)},
bVT(d){var x=0,w=D.l(y.H),v,u,t,s,r,q
var $async$bVT=D.h(function(e,f){if(e===1)return D.i(f,w)
for(;;)switch(x){case 0:x=3
return D.b(G.qY("pilulas"),$async$bVT)
case 3:q=f
if(d.c==null){x=1
break}d.l(new B.bVU(d,q))
for(u=J.aj(d.at),t=J.P(q);u.t();){s=u.gC(u).a
r=t.h(q,s)
if((r==null?null:r.c)!==!0)G.j8("pilulas",s,!1,null,!0,null)}case 1:return D.j(v,w)}})
return D.k($async$bVT,w)},
ezm(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=null
d.a.toString
x=$.cE()
w=x.gf0()
if(w==null)return
v=w.a
u=v.split(":")
if(u.length!==2)return
t=B.a09(d,u[0])
s=t==null
r=s?l:B.Cu(t.a)
q=D.b8(u[1],l)
if(s||r==null||q==null)return
if(B.a3G(r.a,q)==null)return
d.a.toString
s=x.at
p=s==null?l:C.m.ah(s.a,1000)
if(p==null)p=0
if(p<=0)return
o=C.m.U(C.l.ab(C.m.ah(x.as.a,1000)/p*100),0,100)
n=J.w(d.gqp(),v)
x=n==null
v=x?l:n.b
m=v===!0||o>=95
if((x?l:n.a)===o){v=(x?l:n.b)!==m
x=v}else x=!0
if(x)if(d.c!=null)d.l(new B.bVQ(d,w,o,m,n))
B.e6z(d,!1)},
e6A(d){return new B.bVW(d)},
e6z(d,e){var x,w,v,u,t,s,r
d.a.toString
x=$.cE()
w=x.gf0()
if(w==null)return
v=d.gqp()
u=w.a
t=J.w(v,u)
if(t==null)return
s=d.CW
v=d.ch
r=!1
if(!e)if(v===u)if(s!=null){d.a.toString
if(x.r)if(Math.abs(t.a-s)<5)x=!(t.b&&s<95)
else x=r
else x=r}else x=r
else x=r
else x=r
if(x)return
d.ch=u
x=t.a
d.CW=x
G.j8("pilulas",u,!1,t.b,null,x)},
dSU(d,e){return J.iX(d.at,new B.bVV(e))},
aeS(d,e){var x=0,w=D.l(y.H),v,u,t,s
var $async$aeS=D.h(function(f,g){if(f===1)return D.i(g,w)
for(;;)switch(x){case 0:s=d.ga2c()
x=2
return D.b(s.zc(e),$async$aeS)
case 2:x=3
return D.b(s.yp("pilulas_favoritos_v1"),$async$aeS)
case 3:v=g
u=J.iX(v,new B.bVO(e))
s=e.a
t=J.w(d.gqp(),s)
if(d.c!=null)d.l(new B.bVP(d,v,e,t,u))
G.j8("pilulas",s,!1,null,u,null)
return D.j(null,w)}})
return D.k($async$aeS,w)},
uZ(d,e){var x=0,w=D.l(y.H),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$uZ=D.h(function(f,a0){if(f===1)return D.i(a0,w)
for(;;)switch(x){case 0:case 3:switch(e){case"alta":x=5
break
case"favoritos":x=6
break
case"recentes":x=7
break
case"desempenho":x=8
break
default:x=4
break}break
case 5:x=9
return D.b(A2.Qn("pilulas"),$async$uZ)
case 9:u=a0
t=d.c
if(t==null){x=1
break}s=D.a([],y.Y)
for(r=J.aj(u);r.t();){q=r.gC(r)
p=J.P(q)
o=d.bGP(D.n(p.h(q,"chave")))
n={}
n.a=null
if(o!=null){n.a=o
m=o.c
l=m.b
k="Art. "+l
l=l<=9?k+"\xba":k
s.push(new F.eB(l+" \xb7 "+m.c,o.a.b+" \xb7 "+D.n(p.h(q,"aberturas"))+" aberturas \xb7 "+D.n(p.h(q,"pessoas"))+" alunos",C.dS,o.b.d,new B.bVB(n,d)))}}x=10
return D.b(B.dxz(t,"pilulas-em-alta",A.u9,"As p\xedlulas mais ouvidas por todos os alunos.",C.dS,s,"Ainda sem p\xedlulas ouvidas registradas. O ranking nasce das ouvidas de verdade.","Em Alta"),$async$uZ)
case 10:x=4
break
case 6:t=d.c
t.toString
s=D.a([],y.Y)
for(r=J.aj(d.at);r.t();){q=r.gC(r)
p=q.e
n=q.f
m=q.w
l=q.c
m=m==null?l:l+" \xb7 "+m
s.push(new F.eB(p+" \xb7 "+n,m,C.df,q.r,new B.bVC(d,q)))}x=11
return D.b(B.dxz(t,"pilulas-favoritos",A.u9,"P\xedlulas que voc\xea guardou com o cora\xe7\xe3o.",C.c4,s,"Nenhum favorito ainda. Toque no cora\xe7\xe3o de uma p\xedlula para guardar aqui.","Favoritos"),$async$uZ)
case 11:x=4
break
case 7:t=d.c
t.toString
s=D.a([],y.Y)
for(r=J.aj(d.ax);r.t();){q=r.gC(r)
p=q.e
n=q.f
m=q.w
l=q.c
m=m==null?l:l+" \xb7 "+m
s.push(new F.eB(p+" \xb7 "+n,m,I.eB,q.r,new B.bVD(d,q)))}x=12
return D.b(B.dxz(t,"pilulas-recentes",A.u9,"O que voc\xea ouviu por \xfaltimo nas P\xedlulas.",C.dZ,s,"Nada ouvido ainda. Comece pelos c\xf3digos principais ou pelo Em Alta.","Recentes"),$async$uZ)
case 12:x=4
break
case 8:j=C.c.ca(A.G4,0,new B.bVE())
t=J.bG(J.hn(d.gqp()),new B.bVF())
i=t.gD(t)
t=J.bG(J.hn(d.gqp()),new B.bVG())
h=t.gD(t)
g=J.kG(J.hn(d.gqp()),0,new B.bVH())
t=d.c
t.toString
s=i===0?"Ou\xe7a uma p\xedlula at\xe9 95% para concluir a primeira.":"Conclu\xedda \xe9 p\xedlula ouvida at\xe9 95% ou mais."
r=h===0?"P\xedlula come\xe7ada e n\xe3o conclu\xedda aparece aqui.":"Continue de onde parou pelos Recentes."
q=J.aq(d.at)
p=J.bD(d.at)?"Toque no cora\xe7\xe3o de uma p\xedlula para guardar.":"P\xedlulas guardadas para ouvir de novo."
n=J.aq(d.ax)
m=J.bD(d.ax)?"O que voc\xea ouvir aparece aqui.":"\xdaltimas p\xedlulas ouvidas."
x=13
return D.b(B.dxz(t,"pilulas-desempenho",A.u9,"Seu avan\xe7o nas P\xedlulas, salvo na sua conta.",C.eY,D.a([new F.eB(""+i+" de 100 p\xedlulas conclu\xeddas",s,Av.hQ,null,null),new F.eB(""+h+" em andamento",r,I.eB,null,new B.bVI(d)),new F.eB(D.n(g)+" aberturas registradas","Plays das p\xedlulas salvos na sua conta.",C.dx,null,null),new F.eB("100 p\xedlulas prontas","\xc1udio curto de um artigo por vez, nas leis com \xe1rea pronta.",I.eB,null,null),new F.eB(""+j+" leis no cat\xe1logo","C\xf3digos principais primeiro, depois o Explorar Cat\xe1logo.",C.aK,null,null),new F.eB(""+q+" favoritos",p,C.c4,null,new B.bVJ(d)),new F.eB(""+n+" recentes",m,C.dZ,null,new B.bVK(d))],y.Y),"","Desempenho"),$async$uZ)
case 13:x=4
break
case 4:case 1:return D.j(v,w)}})
return D.k($async$uZ,w)},
e6y(d,e,f){var x=d.c
x.toString
D.ad(x,!1).ai(D.bi(new B.bVN(e,f,d),null,y.z))},
dSV(d,e){var x=null,w=D.a([D.r(x,x,C.h,x,x,new D.u(C.o,x,x,D.p(999),x,x,C.k),x,20,x,x,x,x,x,4),C.O,new D.bO(1,C.al,D.d(e.toUpperCase(),x,x,x,x,x,A.dXD,x,x,x),x)],y.p)
return D.M(w,C.j,x,C.d,C.e,0,x,x)},
dxz(d,e,f,g,h,i,j,k){return D.ad(d,!1).ai(D.bi(new B.dxE(e,k,g,h,f,i,j),new D.fp("atalho-"+e,null),y.H))},
eIq(d){var x,w,v=D.S("\\d+",!0,!1,!1,!1).hL(0,d)
v=D.eQ(v,new B.dCf(),D.N(v).i("J.E"),y.S)
x=D.G(v,D.N(v).i("J.E"))
v=x.length
if(v===0)return 0
if(C.b.k(d,"h")){v=C.c.gN(x)
w=x.length>1?x[1]*60:0
return v*3600+w}if(v===1)return C.c.gN(x)
return C.c.gN(x)*60+x[1]},
TT(d){var x,w,v,u
if(d<60)return""+d+" s"
x=C.l.ab(d/60)
if(x<60)return""+x+" min"
w=C.m.ah(x,60)
v=C.m.a4(x,60)
u=""+w
return v===0?u+" h":u+" h "+C.b.aN(C.m.n(v),2,"0")+" min"},
eao(d){var x,w,v,u,t,s
for(x=d.toLowerCase().split(""),w=x.length,v=0,u="";v<w;++v){t=x[v]
s=C.nI.h(0,t)
u+=s==null?t:s}return u.charCodeAt(0)==0?u:u},
Tk:function Tk(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aTW:function aTW(d){var _=this
_.d=d
_.e=""
_.c=_.a=null},
cIO:function cIO(d){this.a=d},
cIP:function cIP(d){this.a=d},
cJ0:function cJ0(d){this.a=d},
cID:function cID(d,e){this.a=d
this.b=e},
cIQ:function cIQ(d){this.a=d},
cIE:function cIE(d){this.a=d},
cJ2:function cJ2(d,e){this.a=d
this.b=e},
cIC:function cIC(d,e){this.a=d
this.b=e},
bL:function bL(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
cu:function cu(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
of:function of(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cC:function cC(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dM3:function dM3(d){this.a=d},
dM4:function dM4(){},
dLk:function dLk(d){this.a=d},
dJz:function dJz(){},
dJA:function dJA(d,e){this.a=d
this.b=e},
dJD:function dJD(d){this.a=d},
ok:function ok(d,e){this.a=d
this.b=e},
lE:function lE(d,e,f,g,h,i,j,k,l,m){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m},
buF:function buF(d){this.a=d},
buG:function buG(){},
buK:function buK(d){this.a=d},
buH:function buH(){},
buI:function buI(d){this.a=d},
buJ:function buJ(d){this.a=d},
buL:function buL(d){this.a=d},
vr:function vr(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=g},
KQ:function KQ(d,e){this.e=d
this.a=e},
amT:function amT(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=$
_.w=""
_.x=null
_.y=""
_.z=60
_.Q=g
_.as=!1
_.at=h
_.ax=i
_.c=_.a=_.cx=_.CW=_.ch=_.ay=null},
dh1:function dh1(d){this.a=d},
dh2:function dh2(d){this.a=d},
dh0:function dh0(d,e){this.a=d
this.b=e},
dgx:function dgx(d){this.a=d},
dgw:function dgw(d,e){this.a=d
this.b=e},
dgr:function dgr(d,e,f){this.a=d
this.b=e
this.c=f},
dgs:function dgs(d,e){this.a=d
this.b=e},
dgB:function dgB(){},
dh3:function dh3(d){this.a=d},
dgy:function dgy(d,e){this.a=d
this.b=e},
dgz:function dgz(d,e){this.a=d
this.b=e},
dgA:function dgA(d){this.a=d},
dh4:function dh4(d){this.a=d},
dgY:function dgY(d){this.a=d},
dgZ:function dgZ(d){this.a=d},
dh_:function dh_(d){this.a=d},
dgX:function dgX(d){this.a=d},
dgK:function dgK(d){this.a=d},
dgL:function dgL(d){this.a=d},
dgM:function dgM(d){this.a=d},
dgN:function dgN(d){this.a=d},
dgO:function dgO(d,e){this.a=d
this.b=e},
dgP:function dgP(d){this.a=d},
dgQ:function dgQ(d,e){this.a=d
this.b=e},
dgS:function dgS(d){this.a=d},
dgI:function dgI(){},
dgR:function dgR(d){this.a=d},
dgJ:function dgJ(d){this.a=d},
dgU:function dgU(d,e,f){this.a=d
this.b=e
this.c=f},
dgT:function dgT(d,e,f){this.a=d
this.b=e
this.c=f},
dgE:function dgE(d,e){this.a=d
this.b=e},
dgF:function dgF(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dgG:function dgG(d,e){this.a=d
this.b=e},
dgD:function dgD(d,e){this.a=d
this.b=e},
dgH:function dgH(d){this.a=d},
dgC:function dgC(d){this.a=d},
dgt:function dgt(d){this.a=d},
dgu:function dgu(d,e){this.a=d
this.b=e},
dgv:function dgv(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dgV:function dgV(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dgW:function dgW(d,e){this.a=d
this.b=e},
a2D:function a2D(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
dbd:function dbd(){},
bVS:function bVS(d,e){this.a=d
this.b=e},
bVU:function bVU(d,e){this.a=d
this.b=e},
bVW:function bVW(d){this.a=d},
bVQ:function bVQ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bVV:function bVV(d){this.a=d},
bVO:function bVO(d){this.a=d},
bVP:function bVP(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bVB:function bVB(d,e){this.a=d
this.b=e},
bVC:function bVC(d,e){this.a=d
this.b=e},
bVD:function bVD(d,e){this.a=d
this.b=e},
bVE:function bVE(){},
bVF:function bVF(){},
bVG:function bVG(){},
bVH:function bVH(){},
bVI:function bVI(d){this.a=d},
bVJ:function bVJ(d){this.a=d},
bVK:function bVK(d){this.a=d},
bVN:function bVN(d,e,f){this.a=d
this.b=e
this.c=f},
bVL:function bVL(d){this.a=d},
bVM:function bVM(d,e){this.a=d
this.b=e},
dxE:function dxE(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dCf:function dCf(){}},A,A5,F,K,A6,A7,A8,A9,Aa,Ab,Ac,P,Ad,Ae,Af,Q,Ag,Ah,Ai,Aj,Ak,L,Al,Am,An,G,I,Ao,Ap,Aq,Ar,As,At,Au,Av,Aw,Ax,R,S,M,E,Ay
J=c[1]
D=c[0]
C=c[2]
T=c[382]
U=c[421]
N=c[85]
V=c[181]
W=c[246]
H=c[204]
X=c[790]
Y=c[300]
Z=c[198]
A_=c[211]
A0=c[380]
A1=c[397]
A2=c[163]
A3=c[617]
A4=c[190]
O=c[658]
B=a.updateHolder(c[23],B)
A=c[865]
A5=c[775]
F=c[172]
K=c[364]
A6=c[864]
A7=c[399]
A8=c[621]
A9=c[618]
Aa=c[417]
Ab=c[245]
Ac=c[780]
P=c[627]
Ad=c[373]
Ae=c[436]
Af=c[279]
Q=c[416]
Ag=c[835]
Ah=c[429]
Ai=c[524]
Aj=c[457]
Ak=c[197]
L=c[227]
Al=c[189]
Am=c[177]
An=c[147]
G=c[180]
I=c[347]
Ao=c[818]
Ap=c[565]
Aq=c[509]
Ar=c[278]
As=c[448]
At=c[226]
Au=c[218]
Av=c[351]
Aw=c[620]
Ax=c[483]
R=c[150]
S=c[221]
M=c[378]
E=c[116]
Ay=c[277]
B.axz.prototype={}
B.awC.prototype={
A(d){var x,w=D.ac(d,C.T,y.w).w.a.a
if(w>=1024)x=8
else x=w>=640?6:4
return D.dn(new B.bii(this,x))}}
B.axA.prototype={}
B.aEY.prototype={
A(d){return D.dn(new B.bSi(this))}}
B.Tk.prototype={
K(){return new B.aTW(new D.ci(C.aQ,$.aD()))},
gaq(){return this.d}}
B.aTW.prototype={
p(){var x=this.d
x.a1$=$.aD()
x.Y$=0
this.a5()},
A(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=B.eao(C.b.q(o.e)),l=o.a
if(m.length===0)x=l.w
else{l=l.w
w=D.a2(l).i("R<1>")
x=D.G(new D.R(l,new B.cIO(m),w),w.i("J.E"))}l=o.a
w=l.c
v=y.O
u=y.p
l=D.a([new D.dL(new B.cIP(d),"Voltar",new D.z("voltar-tela-atalho-"+w,v)),C.V,D.al(l.f,l.r,n,n,n,28),C.ad,D.Z(D.d(l.d,n,1,C.w,n,n,C.k2,n,n,n),1)],u)
t=o.a.w.length
if(t!==0)l.push(D.d(""+x.length+" de "+t,n,n,n,n,n,A6.Ua,n,n,n))
l=D.M(l,C.j,n,C.d,C.e,0,n,n)
t=o.a
s=D.d(t.e,n,n,n,n,n,A1.IJ,n,n,n)
r=t.c
t=t.d
q=o.e.length===0?n:D.b5(n,n,n,n,A.bqS,n,new D.z("limpar-busca-tela-atalho-"+r,v),new B.cIQ(o),n,n,n,"Limpar busca",n)
p=D.d9(4281217078)
r=D.cT(n,C.t,!1,n,!0,C.v,n,D.cX(),o.d,n,n,n,n,n,2,D.eb(n,new D.cb(4,D.p(16),C.A),n,n,n,n,n,n,!0,new D.cb(4,D.p(16),C.A),n,n,n,n,n,p,!0,n,n,n,n,new D.cb(4,D.p(16),new D.as(o.a.r,1,C.D,-1)),n,n,n,n,n,n,n,n,A3.mL,"Buscar em "+t,n,n,n,n,n,n,n,n,n,n,!0,!0,!1,n,A.bvt,n,n,n,n,n,n,q,n,n,n,n,n,n),C.G,!0,n,n,!0,n,!1,n,C.aI,n,n,n,new D.z("busca-tela-atalho-"+r,v),n,n,n,n,n,1,n,n,!1,"\u2022",n,new B.cJ0(o),n,n,n,!1,n,n,!1,n,!0,n,C.ak,n,n,n,n,n,n,n,n,n,n,n,C.bz,!0,C.ag,n,C.aP,n,C.k_,n,n)
t=x.length
if(t===0){t=o.a
if(t.w.length===0){t=t.x
if(t.length===0)t="Nada aqui ainda."}else t='Nada encontrado para "'+C.b.q(o.e)+'" em '+t.d+". Limpe a busca para ver tudo."
t=new D.C(K.yg,D.d(t,n,n,n,n,n,A7.wC,C.I,n,n),n)}else t=D.j2(!0,n,n,new B.cJ2(o,x),t,n,n,n,K.yf,n,n,C.B)
return D.bx(n,C.L,D.cg(!0,D.aR(new D.b4(C.j4,D.x(D.a([new D.C(K.uw,l,n),new D.C(K.uy,s,n),new D.C(K.ux,r,n),D.Z(t,1)],u),C.n,n,C.d,C.e,0,C.i),n),n,n,n),C.W,!0),n,n,new D.z("tela-atalho-aprenda-audio-"+w,v))}}
B.bL.prototype={}
B.cu.prototype={}
B.of.prototype={}
B.cC.prototype={
gbUy(){var x=this.b,w="Art. "+x
return x<=9?w+"\xba":w},
gaq(){return this.c},
gfo(){return this.d}}
B.ok.prototype={}
B.lE.prototype={
a5A(d){var x=this
return new B.lE(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,x.x,d)},
axo(){var x=this
return D.a5(["pilula_id",x.a,"lei_id",x.b,"lei_nome",x.c,"artigo_numero",x.d,"artigo_rotulo",x.e,"titulo",x.f,"cor","#"+C.b.aN(C.m.mN(x.r.J()&16777215,16),6,"0").toUpperCase(),"duracao",x.w,"audio_url",x.x],y.N,y.z)},
aqv(){var x=D.c9(this.axo(),y.N,y.z),w=this.y
x.m(0,"criado_em",(w==null?new D.aK(Date.now(),0,!1):w).cK().c4())
return x},
aqw(){var x=D.c9(this.axo(),y.N,y.z),w=this.y
x.m(0,"ultimo_acesso_em",(w==null?new D.aK(Date.now(),0,!1):w).cK().c4())
return x},
gaq(){return this.f},
gfo(){return this.w}}
B.buG.prototype={
yp(d){return this.bzK(d)},
bzK(d){var x=0,w=D.l(y.d),v,u=2,t=[],s,r,q,p,o
var $async$yp=D.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return D.b(N.aqO(d),$async$yp)
case 7:s=f
if(s==null||s.length===0){q=D.a([],y.s)
v=q
x=1
break}r=C.R.bu(0,s,null)
if(!y._.b(r)){q=D.a([],y.s)
v=q
x=1
break}q=y.K
q=D.G(new D.e2(J.bB(r,B.eQs(),y.X),q),q.i("J.E"))
v=q
x=1
break
u=2
x=6
break
case 4:u=3
o=t.pop()
q=D.a([],y.s)
v=q
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return D.j(v,w)
case 2:return D.i(t.at(-1),w)}})
return D.k($async$yp,w)},
C9(d,e,f){return this.brR(d,e,f)},
brR(d,e,f){var x=0,w=D.l(y.H),v=1,u=[],t,s,r,q,p,o,n
var $async$C9=D.h(function(g,h){if(g===1){u.push(h)
x=v}for(;;)switch(x){case 0:v=3
t=D.a([],y.t)
for(r=e.length,q=0;q<e.length;e.length===r||(0,D.I)(e),++q){s=e[q]
p=f?s.aqv():s.aqw()
J.bh(t,p)}x=6
return D.b(N.U9(d,C.R.bh(t,null)),$async$C9)
case 6:v=1
x=5
break
case 3:v=2
n=u.pop()
x=5
break
case 2:x=1
break
case 5:return D.j(null,w)
case 1:return D.i(u.at(-1),w)}})
return D.k($async$C9,w)},
gaeb(){var x,w
try{x=$.b_().b
x===$&&D.f()
return x}catch(w){return null}},
h6(){var x=0,w=D.l(y.G),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9
var $async$h6=D.h(function(c0,c1){if(c0===1){t.push(c1)
x=u}for(;;)switch(x){case 0:b9=J
x=3
return D.b(At.mO("pilulas_favoritos_excluidos_v1",null,null),$async$h6)
case 3:b2=b9.tK(c1)
b9=J
x=4
return D.b(s.yp("pilulas_favoritos_v1"),$async$h6)
case 4:b3=b9.bG(c1,new B.buK(b2))
b4=D.G(b3,b3.$ti.i("J.E"))
b5=b4
x=5
return D.b(s.yp("pilulas_recentes_v1"),$async$h6)
case 5:b6=c1
b7=s.gaeb()
b3=b7
if(b3==null)a5=null
else{b3=b3.gaL().e.a
a5=b3==null?null:b3.r}r=a5
if(b7==null||r==null){v=new D.a1W(b5,b6)
x=1
break}u=7
b3=b2,b3=D.dd(b3,b3.r,D.N(b3).c),a6=b3.$ti.c
case 10:if(!b3.t()){x=11
break}a7=b3.d
q=a7==null?a6.a(a7):a7
x=12
return D.b(b7.a0("pilulas_favoritos").hj(0).a9("user_id",r.a).a9("pilula_id",q),$async$h6)
case 12:x=10
break
case 11:x=J.aq(b5)!==0?13:14
break
case 13:b3=b7.a0("pilulas_favoritos")
p=D.a([],y.t)
for(a6=b5,a7=a6.length,a8=y.N,a9=y.z,b0=0;b0<a6.length;a6.length===a7||(0,D.I)(a6),++b0){o=a6[b0]
n=D.H(a8,a9)
J.bn(n,"user_id",r.a)
J.ej(n,o.aqv())
J.bh(p,n)}x=15
return D.b(b3.Fl(p,!0,"user_id,pilula_id"),$async$h6)
case 15:case 14:x=J.cf(b6)?16:17
break
case 16:p=b7.a0("pilulas_recentes")
m=D.a([],y.t)
for(n=J.aj(b6),b3=y.N,a6=y.z;n.t();){l=n.gC(n)
k=D.H(b3,a6)
J.bn(k,"user_id",r.a)
J.ej(k,l.aqw())
J.bh(m,k)}x=18
return D.b(p.Fl(m,!0,"user_id,pilula_id"),$async$h6)
case 18:case 17:x=19
return D.b(b7.a0("pilulas_favoritos").iJ(0).a9("user_id",r.a).ce(0,"created_at",!1).bA(200),$async$h6)
case 19:j=c1
x=20
return D.b(b7.a0("pilulas_recentes").iJ(0).a9("user_id",r.a).ce(0,"ultimo_acesso_em",!1).bA(30),$async$h6)
case 20:i=c1
p=y.s
h=D.a([],p)
for(n=J.aj(j);n.t();){g=n.gC(n)
f=B.dRL(s.bAd(g))
e=null
if(f!=null){e=f
if(!J.mi(b2,e.a))J.bh(h,e)}}d=s.aEb(b5,h)
a0=D.a([],p)
for(p=J.aj(i);p.t();){a1=p.gC(p)
a2=B.dRL(a1)
a3=null
if(a2!=null){a3=a2
J.bh(a0,a3)}}p=s.aEb(b6,a0)
a4=D.c3(p,0,D.cw(30,"count",y.S),D.a2(p).c).bp(0)
x=21
return D.b(s.C9("pilulas_favoritos_v1",d,!0),$async$h6)
case 21:x=22
return D.b(s.C9("pilulas_recentes_v1",a4,!1),$async$h6)
case 22:v=new D.a1W(d,a4)
x=1
break
u=2
x=9
break
case 7:u=6
b8=t.pop()
v=new D.a1W(b5,b6)
x=1
break
x=9
break
case 6:x=2
break
case 9:case 1:return D.j(v,w)
case 2:return D.i(t.at(-1),w)}})
return D.k($async$h6,w)},
bAd(d){var x,w,v,u="criado_em"
if(!y.f.b(d))return C.bI
x=y.N
w=y.z
v=J.cU(d)
w=D.c9(v.mt(d,x,w),x,w)
x=v.h(d,"created_at")
w.m(0,u,x==null?v.h(d,u):x)
return w},
aEb(d,e){var x,w,v,u,t,s,r,q,p,o=y.A,n=D.H(y.N,o)
o=D.G(d,o)
C.c.v(o,e)
x=o.length
w=0
for(;w<o.length;o.length===x||(0,D.I)(o),++w){v=o[w]
u=v.a
t=n.h(0,u)
s=!0
if(t!=null){r=v.y
if(r==null)r=D.dg(0,1,1,0,0,0)
q=t.y
if(q==null)q=D.dg(0,1,1,0,0,0)
p=r.a
if(p<=q.gdF())s=p===q.gdF()&&r.b>q.giD()}if(s)n.m(0,u,v)}o=n.$ti.i("bp<2>")
o=D.G(new D.bp(n,o),o.i("J.E"))
C.c.b9(o,new B.buH())
return o},
zc(d){return this.bU1(d)},
bU1(d){var x=0,w=D.l(y.y),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g
var $async$zc=D.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:x=3
return D.b(s.yp("pilulas_favoritos_v1"),$async$zc)
case 3:k=f
j=J.cU(k)
i=j.aO(k,new B.buI(d))
h=new D.aK(Date.now(),0,!1)
if(i){j=j.ed(k,new B.buJ(d))
o=D.G(j,j.$ti.i("J.E"))}else{j=D.a([d.a5A(h)],y.s)
C.c.v(j,k)
o=j}x=4
return D.b(s.C9("pilulas_favoritos_v1",o,!0),$async$zc)
case 4:j=d.a
x=5
return D.b(Au.MB("pilulas_favoritos_excluidos_v1",j,i),$async$zc)
case 5:r=s.gaeb()
n=r
if(n==null)m=null
else{n=n.gaL().e.a
m=n==null?null:n.r}q=m
x=r!=null&&q!=null?6:7
break
case 6:u=9
x=i?12:14
break
case 12:x=15
return D.b(r.a0("pilulas_favoritos").hj(0).a9("user_id",q.a).a9("pilula_id",j),$async$zc)
case 15:x=13
break
case 14:j=r.a0("pilulas_favoritos")
p=D.H(y.N,y.z)
J.bn(p,"user_id",q.a)
J.ej(p,d.a5A(h).aqv())
J.bn(p,"created_at",h.cK().c4())
x=16
return D.b(j.Fl(p,!0,"user_id,pilula_id"),$async$zc)
case 16:case 13:u=2
x=11
break
case 9:u=8
g=t.pop()
x=11
break
case 8:x=2
break
case 11:case 7:v=!i
x=1
break
case 1:return D.j(v,w)
case 2:return D.i(t.at(-1),w)}})
return D.k($async$zc,w)},
EZ(d){return this.c98(d)},
c98(d){var x=0,w=D.l(y.d),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g
var $async$EZ=D.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:l=new D.aK(Date.now(),0,!1)
k=D.a([d.a5A(l)],y.s)
i=C.c
h=k
g=J
x=3
return D.b(s.yp("pilulas_recentes_v1"),$async$EZ)
case 3:i.v(h,g.bG(f,new B.buL(d)))
o=D.c3(k,0,D.cw(30,"count",y.S),y.A).bp(0)
x=4
return D.b(s.C9("pilulas_recentes_v1",o,!1),$async$EZ)
case 4:r=s.gaeb()
k=r
if(k==null)n=null
else{k=k.gaL().e.a
n=k==null?null:k.r}q=n
x=r!=null&&q!=null?5:6
break
case 5:u=8
k=r.a0("pilulas_recentes")
p=D.H(y.N,y.z)
J.bn(p,"user_id",q.a)
J.ej(p,d.a5A(l).aqw())
x=11
return D.b(k.hc(p,"user_id,pilula_id"),$async$EZ)
case 11:u=2
x=10
break
case 8:u=7
j=t.pop()
x=10
break
case 7:x=2
break
case 10:case 6:v=o
x=1
break
case 1:return D.j(v,w)
case 2:return D.i(t.at(-1),w)}})
return D.k($async$EZ,w)}}
B.vr.prototype={
gpQ(){var x=this
return x.c.length===0&&x.b<=9?"Art. "+x.b+"\xba":"Art. "+x.a}}
B.KQ.prototype={
K(){var x=null,w=D.i9(0,!0,x,x)
return new B.amT(w,new D.ci(C.aQ,$.aD()),D.kf(!0,x,!0,!0,x,x,!1),A.FB,A.abC,A.abC)}}
B.amT.prototype={
ga2c(){var x=this.r
if(x===$){this.a.toString
x=this.r=new B.buG()}return x},
gqp(){var x=this.ay
return x==null?this.ay=D.H(y.N,y.T):x},
gaLn(){var x,w,v,u,t=this.x,s=t==null?null:B.Cu(t.a)
if(s==null||s.e.length===0)return null
for(t=s.e,x=t.length,w=this.y,v=0;v<x;++v){u=t[v]
if(u.a===w)return u}return C.c.gN(t)},
a2(){var x,w=this
w.a7()
w.a.toString
x=$.cE()
x.af(0,B.e6A(w))
w.cx=!0
B.bVR(w)
B.bVT(w)
w.a.toString},
p(){var x,w=this
B.e6z(w,!0)
x=w.cx
if(x===!0){w.a.toString
x=$.cE()
x.W(0,B.e6A(w))}w.d.p()
x=w.e
x.a1$=$.aD()
x.Y$=0
w.f.p()
w.a5()},
ajO(d,e,f){var x=d.a,w=""+e.b
return new B.lE(x+":"+w,x,d.b,w,e.gbUy(),e.c,f,e.d,e.e,null)},
bnv(d){return B.dSU(this,d.a)},
YH(d){return this.bbu(d)},
bbu(d){var x=0,w=D.l(y.H),v,u=this,t,s,r,q,p,o
var $async$YH=D.h(function(e,f){if(e===1)return D.i(f,w)
for(;;)switch(x){case 0:o=d.a.split(":")
if(o.length!==2){x=1
break}t=B.a09(u,o[0])
s=t==null
r=s?null:B.Cu(t.a)
q=D.b8(o[1],null)
if(s||r==null||q==null){x=1
break}p=B.a3G(r.a,q)
if(p==null){x=1
break}x=3
return D.b(B.aeS(u,u.ajO(t,p,t.f)),$async$YH)
case 3:case 1:return D.j(v,w)}})
return D.k($async$YH,w)},
z3(d,e,f){return this.bPW(d,e,f)},
bPW(d,a0,a1){var x=0,w=D.l(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$z3=D.h(function(a2,a3){if(a2===1)return D.i(a3,w)
for(;;)switch(x){case 0:f=d.a
e=f+":"
G.j8("pilulas",e+a1.b,!0,null,null,null)
t=B.dWI(a0.a)
s=C.c.kK(t,new B.dh1(a1))
r=d.f
u.ga2c().EZ(u.ajO(d,a1,r)).b3(new B.dh2(u),y.H)
u.a.toString
q=$.cE()
p=D.a([],y.I)
for(o=t.length,n=d.b+" \xb7 P\xedlulas",m=0;m<t.length;t.length===o||(0,D.I)(t),++m){l=t[m]
k=l.b
j=""+k
k=k<=9
i="Art. "+j
h=k?i+"\xba":i
g=C.GB.h(0,f)
if(g==null)g=I.eB
k=k?i+"\xba":i
p.push(new S.j0(e+j,h+" \xb7 "+l.c,n,l.e,r,g,k,l.f,l.r,null,null,null,C.eF,C.en,null,null,null,null,!1,null,null,!1,!0))}q.aW3(p,s<0?0:s)
f=u.c
if(f==null){x=1
break}u.a.toString
e=$.cE()
x=3
return D.b(D.wX(f,u.gacY(),u.gaf5(),e),$async$z3)
case 3:case 1:return D.j(v,w)}})
return D.k($async$z3,w)},
a20(){var x=0,w=D.l(y.H),v,u=this,t,s,r
var $async$a20=D.h(function(d,e){if(d===1)return D.i(e,w)
for(;;)switch(x){case 0:t=B.a09(u,"cp")
s=B.Cu("cp")
r=B.a3G("penal",5)
if(t==null||s==null||r==null){x=1
break}x=3
return D.b(u.z3(t,s,r),$async$a20)
case 3:case 1:return D.j(v,w)}})
return D.k($async$a20,w)},
xw(d){return this.b9v(d)},
b9v(d){var x=0,w=D.l(y.H),v,u=this,t,s,r,q,p,o,n,m,l
var $async$xw=D.h(function(e,f){if(e===1)return D.i(f,w)
for(;;)switch(x){case 0:l=B.a09(u,d.b)
if(l==null){x=1
break}t=l.a
s=B.Cu(t)
r=D.b8(d.d,null)
q=s!=null
p=q&&r!=null?B.a3G(s.a,r):null
x=q&&p!=null?3:4
break
case 3:x=5
return D.b(u.yB(l),$async$xw)
case 5:x=u.c!=null?6:7
break
case 6:x=8
return D.b(u.z3(l,s,p),$async$xw)
case 8:case 7:x=1
break
case 4:q=d.x
x=q!=null&&q.length!==0?9:10
break
case 9:o=d.a
G.j8("pilulas",o,!0,null,null,null)
u.ga2c().EZ(d).b3(new B.dgx(u),y.H)
u.a.toString
n=$.cE()
m=d.e
t=C.GB.h(0,t)
if(t==null)t=I.eB
n.kl(D.a([S.oq(null,null,null,d.r,M.f_,null,null,!1,null,null,t,o,!1,!0,null,null,m,d.c+" \xb7 P\xedlulas",C.en,m+" \xb7 "+d.f,C.eF,null,q)],y.I))
t=u.c
if(t==null){x=1
break}u.a.toString
x=11
return D.b(D.wX(t,u.gacY(),u.gaf5(),n),$async$xw)
case 11:x=1
break
case 10:x=12
return D.b(u.yB(l),$async$xw)
case 12:case 1:return D.j(v,w)}})
return D.k($async$xw,w)},
yB(d){return this.b9d(d)},
b9d(d){var x=0,w=D.l(y.H),v,u=this,t,s,r,q
var $async$yB=D.h(function(e,f){if(e===1)return D.i(f,w)
for(;;)switch(x){case 0:r=d.a
q=B.Cu(r)
u.l(new B.dgr(u,d,q))
if(q==null){x=1
break}x=3
return D.b(u.Zx(r),$async$yB)
case 3:t=f
if(u.c!=null){s=u.x
r=(s==null?null:s.a)!==r}else r=!0
if(r){x=1
break}u.l(new B.dgs(u,t))
case 1:return D.j(v,w)}})
return D.k($async$yB,w)},
Zx(d){return this.bhi(d)},
bhi(d){var x=0,w=D.l(y.F),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$Zx=D.h(function(a0,a1){if(a0===1){t.push(a1)
x=u}for(;;)switch(x){case 0:u=4
x=7
return D.b(D.Mp("",d,""),$async$Zx)
case 7:s=a1
r=D.H(y.N,y.D)
q=""
for(i=J.aj(s);i.t();){p=i.gC(i)
h=J.w(p,"numero")
o=C.b.q(D.n(h==null?"":h))
h=J.w(p,"texto")
n=C.b.q(D.n(h==null?"":h))
if(J.aq(o)===0||J.aq(n)===0)continue
h=J.w(p,"capitulo")
m=C.b.q(D.n(h==null?"":h))
if(J.aq(m)!==0)q=m
l=D.S("^(\\d+)(.*)$",!0,!1,!1,!1).bo(o)
if(l==null){q=C.c.a3(J.MK(n,"\n")," \xb7 ")
continue}h=l.b[1]
h.toString
h=D.eT(h,null,null)
g=l.b[2]
g.toString
k=new B.vr(o,h,C.b.q(g),q)
j=J.w(r,o)
if(j!=null)h=j.e.length===0&&J.aq(q)!==0
else h=!0
if(h)J.bn(r,o,k)}i=r
h=D.N(i).i("bp<2>")
i=D.G(new D.bp(i,h),h.i("J.E"))
C.c.b9(i,new B.dgB())
v=i
x=1
break
u=2
x=6
break
case 4:u=3
e=t.pop()
v=A.FB
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return D.j(v,w)
case 2:return D.i(t.at(-1),w)}})
return D.k($async$Zx,w)},
bGS(){var x,w=this
if(w.x!=null)w.l(new B.dh3(w))
else{x=w.c
x.toString
D.ad(x,!1).dc()}},
avv(d){this.l(new B.dgy(this,d))},
gbd5(){var x,w=this,v=w.x,u=v==null?null:B.Cu(v.a),t=w.gaLn()
if(u==null||t==null)return A.FB
x=B.aqU(w.w)
if(x.length!==0){v=J.bG(w.Q,new B.dgz(u,x))
v=D.G(v,v.$ti.i("J.E"))
return v}v=J.bG(w.Q,new B.dgA(t))
v=D.G(v,v.$ti.i("J.E"))
return v},
A(d){var x,w,v,u,t,s,r=this,q=null,p=D.ac(d,C.T,y.w).w.a.a
if(p>=1024)x=56
else x=p>=640?32:24
r.a.toString
w=$.cE()
v=r.d
u=r.bFm(d,x)
t=r.x==null?r.bko(d,x):r.bkn(d,x)
s=y.p
t=L.nN(q,v,q,q,D.a([new L.da(u,q),new L.da(D.aR(new D.b4(O.Kk,new D.C(new D.O(x,0,x,0),t,q),q),q,q,q),q),A.dOI],s))
u=Al.H1("pilulas",M.Ly,320,new B.dh4(r),r.ga2i(),"Digite lei, sigla, artigo ou tema\u2026",v)
v=Am.a5n(A.fde,M.Ly,96,v)
r.a.toString
return V.brM(D.bx(q,C.L,new D.aN(C.U,q,C.Z,C.v,D.a([t,u,v,D.be(10,D.cg(!0,D.dRq(q,r.gacY(),r.gaf5(),!0,w),C.W,!1),q,q,0,0,q,q)],s),q),q,q,q),w)},
bFm(d,e){var x,w,v,u,t,s,r=this,q=null,p="Digite o n\xfamero do artigo\u2026",o=r.x,n=o==null,m=n?q:B.Cu(o.a),l=n?q:o.f
if(l==null)l=A.u9
x=!n
if(x&&o.a==="cf88"&&m!=null){n=y.p
return D.aR(new D.b4(O.Kk,new D.C(new D.O(e,D.ac(d,C.bt,y.w).w.r.b+12,e,0),D.x(D.a([D.M(D.a([new D.dL(r.ga2i(),"Voltar",q),C.V,D.Z(D.x(D.a([D.d(o.b,q,1,C.w,q,q,A.dUz,q,q,q),D.d("P\xedlulas em \xe1udio \xb7 um artigo por vez",q,q,q,q,q,D.ae(q,q,C.f.j(0.6),q,q,q,q,q,q,q,q,12.5,q,q,C.p,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)],n),C.n,q,C.d,C.e,0,C.i),1)],n),C.j,q,C.d,C.e,0,q,q),C.a7,H.tT(q,q,r.e,l,p,r.f,r.gavu(),q)],n),C.av,q,C.d,C.e,0,C.i),q),q),q,q,q)}w=n?q:o.b
if(w==null)w="P\xedlulas"
v=x?o.d+" \xb7 P\xedlulas em \xe1udio, um artigo por vez":"Um artigo por vez, em \xe1udio curto, para entender hoje e lembrar amanh\xe3."
u=n?"assets/images/pilulas-painel.webp":"assets/capas-leis-mini/lei-cover-"+An.ebW(o.a)+".webp"
n=n?C.ne:l
t=x&&m!=null?p:"Digite lei, sigla, artigo ou tema\u2026"
s=x&&m!=null?"Artigos de "+o.b+" \xb7 busque pelo n\xfamero ou escolha um t\xedtulo":"Busca s\xf3 das P\xedlulas, p\xedlula pronta toca play direto"
x=x?A0.abD:Z.a3l(new B.dgX(r),new B.dgY(r),new B.dgZ(r),new B.dh_(r))
return A_.IR(x,r.e,r.f,t,s,"pilulas",l,n,v,u,r.gavu(),r.ga2i(),!1,w,"em \xe1udio")},
bGP(d){var x,w,v,u,t,s=null,r=d.split(":")
if(r.length!==2)return s
x=B.a09(this,r[0])
w=x==null
v=w?s:B.Cu(x.a)
u=D.b8(r[1],s)
if(w||v==null||u==null)return s
t=B.a3G(v.a,u)
if(t==null)return s
return new D.aG(x,v,t)},
bko(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null
if(C.b.q(f.w).length!==0){x=D.a([],y.J)
for(w=0;w<10;++w){v=B.a3z(A.G4[w].a)
C.c.v(x,new D.R(v,new B.dgK(f),D.a2(v).i("R<1>")))}v=D.a([],y.o)
for(w=0;w<13;++w){u=A.ad1[w]
for(t=B.dWI(u.a),s=t.length,r=u.c,q=u.b,p=0;p<t.length;t.length===s||(0,D.I)(t),++p){o=t[p]
n=o.b
m=""+n
l="Art. "+m
m=B.aqU((n<=9?l+"\xba":l)+" "+m+" "+o.c+" "+r+" "+q)
l=B.aqU(f.w)
if(D.dD(m,l,0)){n=A.zl.gbW(A.zl)
if(B.a09(f,n.h9(n,new B.dgL(u)).a)!=null){n=A.zl.gbW(A.zl)
n=B.a09(f,n.h9(n,new B.dgM(u)).a)
n.toString
v.push(new D.aG(n,u,o))}}}}if(x.length===0&&v.length===0){x=D.p(24)
return D.r(e,D.x(D.a([D.al(C.cS,C.f.j(0.4),e,e,e,36),C.z,A.el_,C.aa,D.d("Tente a sigla, o n\xfamero da lei ou outro tema.",e,e,e,e,e,D.ae(e,e,C.f.j(0.55),e,e,e,e,e,e,e,e,14,e,e,e,e,e,!0,e,e,e,e,e,e,e,e),e,e,e),C.J,D.fo(A.eff,e,new B.dgN(f),D.hj(e,e,e,e,e,e,e,e,e,C.f,e,U.nX,e,e,new D.bd(D.p(999),C.A),e,e,e,e,e))],y.p),C.j,e,C.d,C.e,0,C.i),C.h,e,e,new D.u(C.y,e,e,x,e,e,C.k),e,e,e,e,Aj.iI,e,e,e)}t=y.p
s=D.a([],t)
if(v.length!==0){r=D.a([B.dSV(f,"P\xedlulas prontas, toque para ouvir"),C.z],t)
for(q=v.length,n=y.O,w=0;w<v.length;v.length===q||(0,D.I)(v),++w){m={}
l=v[w]
m.a=m.b=m.c=null
k=m.c=l.a
m.b=l.b
o=m.a=l.c
l=o.b
j=""+l
i="Art. "+j
C.c.v(r,D.a([new H.oy((l<=9?i+"\xba":i)+" \xb7 "+o.c,k.b+" \xb7 "+o.d,k.f,!0,!1,e,new B.dgO(m,f),e,e,e,e,e,new D.z("pilulas-busca-"+k.a+"-"+j,n),e,64,e),C.X],t))}r.push(C.a7)
C.c.v(s,r)}if(x.length!==0)C.c.v(s,D.a([B.dSV(f,"Leis"),C.z,f.brO(d,x)],t))
return D.x(s,C.av,e,C.d,C.e,0,C.i)}x=D.a([],y.J)
for(w=0;w<9;++w){h=A.cfZ[w]
v=B.a3z("codigos")
C.c.v(x,new D.R(v,new B.dgP(h),D.a2(v).i("R<1>")))}v=B.dSV(f,"C\xf3digos principais")
t=D.a([],y.Z)
for(s=x.length,w=0;w<x.length;x.length===s||(0,D.I)(x),++w){k=x[w]
r=k.a
q=A.cYv.h(0,r)
if(q==null)q=k.b
t.push(new B.axz(k.c,q,k.f,new B.dgQ(f,k),r==="cp"))}x=D.a([],y.U)
for(w=0;w<10;++w){g=A.aai[w]
s=A.QW.h(0,g.a)
s.toString
if(B.a3z(s).length!==0)x.push(g)}s=D.H(y.N,y.S)
for(w=0;w<10;++w){r=A.aai[w].a
q=A.QW.h(0,r)
q.toString
s.m(0,r,B.a3z(q).length)}return D.x(D.a([v,C.J,new B.awC(t,e),C.jY,new D.HU(new B.dgR(f),new B.dgS(f),A.u9,s,x,e)],y.p),C.av,e,C.d,C.e,0,C.i)},
bjh(d,e,f,g){var x=D.ac(d,C.T,y.w).w.a.a
if(x>=1280)return g
if(x>=768)return f
return e},
aCs(d,e,f){var x=e.length
return D.nP(null,C.G,new D.kA(this.bjh(d,1,2,2),10,10,1,78),new B.dgU(this,e,f),x,null,null,C.cZ,!0)},
brO(d,e){return this.aCs(d,e,null)},
bkn(a9,b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null,a4={},a5=a2.x,a6=a5.a,a7=B.Cu(a6),a8=a2.gaLn()
if(a7==null||a8==null){a6=D.p(28)
x=y.p
return D.r(a3,D.x(D.a([A.bug,C.J,A.efN,C.M,new D.b4(C.on,D.d("As p\xedlulas de "+a5.b+" ("+a5.d+") est\xe3o em produ\xe7\xe3o, um artigo por vez. Enquanto isso, ou\xe7a o artigo 5\xba do C\xf3digo Penal.",a3,a3,a3,a3,a3,D.ae(a3,a3,C.f.j(0.6),a3,a3,a3,a3,a3,a3,a3,a3,14,a3,a3,a3,a3,1.55,!0,a3,a3,a3,a3,a3,a3,a3,a3),C.I,a3,a3),a3),C.bq,D.cv(C.o9,D.a([W.d_(A.bw0,a3,A.e9G,a2.gbF3(),D.bN(C.m0,a3,a3,a3,a3,C.f,a3,C.hU,a3,a3,new D.bd(D.p(999),C.A),a3,a3,C.c2)),D.fo(A.ekP,a3,a2.ga2i(),D.hj(a3,a3,a3,a3,a3,a3,a3,a3,a3,C.f,a3,C.hU,a3,a3,new D.bd(D.p(999),C.A),a3,a3,a3,C.c2,a3))],x),C.aM,a3,12,12)],x),C.j,a3,C.d,C.e,0,C.i),C.h,a3,a3,new D.u(C.ub,a3,a3,a6,a3,a3,C.k),a3,a3,a3,a3,T.yh,a3,a3,a3)}w=a2.gbd5()
v=D.c3(w,0,D.cw(a2.z,"count",y.S),D.a2(w).c).bp(0)
x=C.b.q(a2.w).length===0
u=B.dWI(a7.a)
t=new D.R(u,new B.dgE(a2,a5),D.a2(u).i("R<1>")).gD(0)
a4.a=a4.b=0
s=D.a([],y.n)
for(r=u.length,q=a6+":",p=y.N,o=y.T,n=0;m=u.length,n<m;u.length===r||(0,D.I)(u),++n){l=u[n]
k=B.eIq(l.d)
m=a2.ay
if(m==null)m=a2.ay=D.H(p,o)
m=J.w(m,q+l.b)
m=m==null?a3:m.a
j=C.m.U(m==null?0:m,0,100)
a4.b+=k
a4.a=a4.a+k*j/100
s.push(j/100)}r=a4.b
q=a4.a
i=C.l.ab(r-q)
r=a6==="cf88"
p=r?16:20
o=y.O
q=B.TT(C.l.ab(q))
h=B.TT(a4.b)
g=B.TT(i)
f=a4.b
e=f===0
d=e?0:a4.a/f
f=e?0:C.l.ab(a4.a/f*100)
e=a5.f
g=A4.PP(a3,new D.z("pilulas-metas-lei-"+a6,o),e,d,new D.z("pilulas-progresso-lei-"+a6,o),new B.dgF(a4,a2,a5,a7,u,t),f,"Ver metas",s,"Voc\xea ouviu "+t+" de "+m+" p\xedlulas \xb7 "+q+" escutados de "+h+" \xb7 faltam "+g+" para concluir")
h=D.a([],y.v)
for(a6=a7.e,q=a6.length,o=a8.a,n=0;n<q;++n){a0=a6[n]
m=a0.a===o&&x
h.push(new B.axA(a0.b,a0.d,m,new B.dgG(a2,a0)))}a6=y.p
r=D.a([new D.aa(a3,p,a3,a3),g,C.aE,new H.p0("T\xedtulos",a3,C.kB,e,a3),C.z,new B.aEY(h,e,b0,b0,r,a3),C.aE,D.d(!x?"Artigos encontrados":a8.b+" \xb7 "+a8.c,a3,a3,a3,a3,a3,Q.dI,a3,a3,a3),C.z],a6)
if(a2.as)r.push(A.b69)
else if(v.length===0){a6=D.p(16)
r.push(D.r(a3,D.d("Nenhum artigo com esse n\xfamero em "+a5.b+". Confira o n\xfamero e tente de novo.",a3,a3,a3,a3,a3,D.ae(a3,a3,C.f.j(0.6),a3,a3,a3,a3,a3,a3,a3,a3,14,a3,a3,a3,a3,a3,!0,a3,a3,a3,a3,a3,a3,a3,a3),a3,a3,a3),C.h,a3,a3,new D.u(C.y,a3,a3,a6,a3,a3,C.k),a3,a3,a3,a3,C.ak,a3,a3,a3))}else for(a1=0;a1<v.length;++a1)C.c.v(r,D.a([a2.bA9(a5,a7,v[a1]),C.M],a6))
if(a2.z<w.length)r.push(D.fo(A.ebO,a3,new B.dgH(a2),D.hj(a3,a3,C.f.j(0.05),a3,a3,a3,a3,a3,a3,C.f,a3,C.ha,a3,a3,new D.bd(D.p(16),C.A),a3,a3,a3,C.c2,a3)))
return D.x(r,C.av,a3,C.d,C.e,0,C.i)},
b9q(a7,a8,a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4="Ritmo para zerar",a5=a9.length,a6=a5-b0
for(x=a8.e,w=x.length,v=D.a2(a9).i("R<1>"),u=v.i("J.E"),t=0,s=0,r=0,q=0;q<w;++q){p=D.G(new D.R(a9,new B.dgt(x[q]),v),u)
if(p.length===0)continue
o=new D.R(p,new B.dgu(this,a7),D.a2(p).i("R<1>")).gD(0)
n=p.length
if(o===n)++r
if(s===0||o/n>t/s){s=n
t=o}}m=D.a([],y.B)
x=y.S
v=D.au(x)
for(u=[1,3,5,10,15,25,50,75,100],l=u.length,q=0;q<l;++q){k=u[q]
if(k<a5)v.E(0,k)}if(a5>0)v.E(0,a5)
j=D.G(v,v.$ti.c)
C.c.eg(j)
for(v=j.length,u=""+a5,l="Voc\xea concluiu "+b0+" de "+u+" p\xedlulas desta lei.",i="Escutar todas as "+u+" p\xedlulas",q=0;q<j.length;j.length===v||(0,D.I)(j),++q){k=j[q]
if(k===a5)h=i
else{h=k===1?"p\xedlula":"p\xedlulas"
h="Escutar "+k+" "+h}m.push(new D.dC(["P\xedlulas escutadas",h,l,C.m.U(b0,0,k),k]))}g=C.l.f9(b2/60)
v=D.au(x)
for(l=[5,10,15,20,30,45,60,90,120,180,240,360],i=l.length,q=0;q<i;++q){k=l[q]
if(k<g)v.E(0,k)}if(g>0)v.E(0,g)
f=D.G(v,v.$ti.c)
C.c.eg(f)
for(v=f.length,q=0;q<f.length;f.length===v||(0,D.I)(f),++q){k=f[q]
l=k===g
e=l?b2:k*60
l=l?"Escutar o tempo todo da lei, "+B.TT(b2):"Escutar "+k+" minutos"
m.push(new D.dC(["Minutos escutados",l,B.TT(b1)+" de "+B.TT(b2)+" j\xe1 escutados.",C.m.U(b1,0,e),e]))}x=D.au(x)
if(w>0)x.E(0,1)
if(w>2)x.E(0,C.l.f9(w/2))
if(w>1)x.E(0,w)
d=D.G(x,x.$ti.c)
C.c.eg(d)
for(x=d.length,v="Termine todas as p\xedlulas de um mesmo t\xedtulo. No t\xedtulo mais perto voc\xea fez "+t+" de "+s+".",l=r>0,i=""+w,h="Fechar todos os "+i+" t\xedtulos",i="Voc\xea j\xe1 fechou "+r+" de "+i+" t\xedtulos.",q=0;q<d.length;d.length===x||(0,D.I)(d),++q){k=d[q]
if(k===w&&k>1)a0=h
else{a0=k===1?"t\xedtulo":"t\xedtulos"
a0="Fechar "+k+" "+a0}a1=l?i:v
m.push(new D.dC(["T\xedtulos fechados",a0,a1,C.m.U(r,0,k),k]))}for(x=[30,14,7,3],w=x.length,v="Faltam "+a6+" p\xedlulas. Ouvindo ",l=a6===0,q=0;q<w;++q){a2=x[q]
a3=l?0:C.l.f9(a6/a2)
i=""+a2
h=l?"Lei zerada, nada faltando.":v+a3+" por dia, voc\xea zera em at\xe9 "+i+" dias."
m.push(new D.dC([a4,"Zerar em "+i+" dias",h,b0,a5]))}m.push(new D.dC([a4,"Zerar a lei","Concluir todas as "+u+" p\xedlulas de "+a7.b+".",b0,a5]))
x=this.c
x.toString
D.ad(x,!1).ai(D.bi(new B.dgv(a7,b0,a5,b1,b2,m),new D.fp("pilulas-metas-"+a7.a,null),y.H))},
bA9(d,e,f){var x,w,v,u,t=this,s=null,r=f.c.length===0?B.a3G(e.a,f.b):s,q=r!=null,p=q?t.ajO(d,r,d.f):s,o=p==null,n=o?s:J.w(t.gqp(),p.a),m=q?f.gpQ()+" \xb7 "+r.c:f.gpQ()
if(q){x=r.d
w=n==null
if((w?s:n.b)===!0)w=" \xb7 Conclu\xedda"
else{w=w?s:n.a
w=(w==null?0:w)>0?" \xb7 "+n.a+"% ouvido":""}w=x+" \xb7 S\xf3 escutar"+w
x=w}else x=""
w=n==null?s:n.a
w=(w==null?0:w)>0?n.a/100:s
v=q?new B.dgV(t,d,e,r):s
u=o?s:B.dSU(t,p.a)
o=o?s:new B.dgW(t,p)
return H.oz(64,s,s,!1,d.f,q,u,s,o,v,w,s,x,m,s)}}
B.a2D.prototype={
A(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=p.w,m=new D.R(n,new B.dbd(),D.a2(n).i("R<1>")).gD(0),l=D.eU(o,C.L,o,o,o,C.f,o,o,o,o,A.ehp,o),k=p.c,j=y.p,i=D.a([D.d(k.b,o,o,o,o,o,A.e6E,o,o,o),C.ah,D.d("Voc\xea ouviu "+p.d+" de "+p.e+" p\xedlulas \xb7 "+B.TT(p.f)+" escutados de "+B.TT(p.r)+" \xb7 "+m+" de "+n.length+" metas conclu\xeddas",o,o,o,o,o,D.ae(o,o,C.f.j(0.65),o,o,o,o,o,o,o,o,14,o,o,o,o,1.45,!0,o,o,o,o,o,o,o,o),o,o,o),C.aE],j)
for(k=k.f,x=y.c,w=0;w<n.length;++w){v=D.a([],j)
if(w===0||n[w].a[0]!==n[w-1].a[0]){u=D.a([],j)
if(w>0)u.push(C.M)
u.push(D.d(n[w].a[0],o,o,o,o,o,Ap.Un,o,o,o))
u.push(C.z)
C.c.v(v,u)}u=new D.ap(16,16)
t=n[w].a
s=t[4]
t=D.a([D.al(s>0&&t[3]>=s?Aa.e8:C.r3,k,o,o,o,22),C.ad,new D.aO(1,C.P,D.d(t[1],o,o,o,o,o,Q.dI,o,o,o),o)],j)
s=n[w].a
r=s[4]
if(r>0&&s[3]>=r)t.push(D.d("Conclu\xedda",o,o,o,o,o,new D.t(!0,k,o,o,o,o,13,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o))
s=n[w].a[2]
r=C.f.j(0.65)
s=D.d(s,o,o,o,o,o,new D.t(!0,r,o,o,o,o,14,o,o,o,o,o,1.45,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o)
r=n[w].a
q=r[4]
r=q===0?0:C.l.U(r[3]/q,0,1)
q=new D.ap(999,999)
v.push(D.r(o,D.x(D.a([new D.aV(C.F,C.d,C.e,C.j,o,C.i,o,0,t,o),C.M,s,C.z,new D.n7(7,new D.ay(q,q,q,q),r,C.f.j(0.12),o,new D.f4(k,x),o,o,o)],j),C.n,o,C.d,C.e,0,C.i),C.h,o,o,new D.u(C.y,o,o,new D.ay(u,u,u,u),o,o,C.k),o,o,o,o,C.ac,o,o,o))
v.push(C.z)
C.c.v(i,v)}return D.bx(l,C.L,D.bo(!0,o,i,o,o,X.MW,o,o,C.B,!1),o,o,o)}}
var z=a.updateTypes(["A(lE)","A(cC)","A(bL)","bH(L<lE>)","A(vr)","A(ft)","A(eB)","o(cC,cC)","o(lE,lE)","A(j0)","a9<~>(j0)","a9<~>()","a9<~>(bL)","~()","~(c)","o(vr,vr)","o(bL,bL)","A(ok)","a2D(D)","o(o,ok)","o(o,ft)","~(bL)","Tk(D)","lE?(Q?)"])
B.bii.prototype={
$2(d,e){var x=this.b,w=Math.min((e.b-12*(x-1))/x,74),v=this.a
return D.nP(null,C.G,new D.kA(x,12,12,1,w*1.04+36),new B.bih(v,w),v.c.length,null,null,C.cZ,!0)},
$S:143}
B.bih.prototype={
$2(d,e){var x,w,v=null,u=this.a.c[e],t=D.p(16),s=this.b,r=u.c,q=y.W
r=D.a([r,D.dY(r,-0.28)],q)
x=D.p(16)
w=y.p
q=D.a([D.be(v,D.r(v,v,C.h,v,v,new D.u(v,v,v,Y.K4,v,new D.aY(C.aR,C.b4,C.Q,D.a([C.f.j(0.2),C.K],q),v,v),C.k),v,v,v,v,v,v,v,v),s*0.52,v,0,0,0,v),D.aR(new D.C(C.cD,D.db(C.x,D.d(u.a,v,1,v,v,v,A.e4X,v,v,v),C.h,C.aL),v),v,v,v)],w)
if(u.e)q.push(D.be(6,D.r(v,A.bqo,C.h,v,v,Ag.BD,v,20,v,v,v,v,v,20),v,v,v,6,v,v))
return D.az(!1,t,!0,D.x(D.a([D.r(v,new D.aN(C.U,v,C.Z,C.v,q,v),C.h,v,v,new D.u(v,v,v,x,A.c6L,new D.aY(C.aN,C.b2,C.Q,r,v,v),C.k),v,s*1.04,v,v,v,v,v,s),C.ah,new D.aa(v,30,D.d(u.b,v,2,C.w,v,v,D.ae(v,v,C.f.j(0.8),v,v,v,v,v,v,v,v,11.5,v,v,C.p,v,1.2,!0,v,v,v,v,v,v,v,v),C.I,v,v),v)],w),C.j,v,C.d,C.e,0,C.i),v,!0,v,v,v,v,v,v,v,v,v,v,v,u.d,v,v,v,v,v,v,v)},
$S:207}
B.bSi.prototype={
$2(d,e){var x,w,v=null,u=e.b
if(isFinite(u)){x=this.a
u=u+x.e+x.f}x=this.a
w=x.e
return new D.aa(v,76,D.aa0(C.a8,D.hl(new D.aa(u,v,Ab.fO(!0,180,v,new B.bSg(x),x.c.length,v,new D.O(w,0,x.f,0),v,v,C.F,new B.bSh(),!1),v),new D.v(-w,0)),v,u,v,0),v)},
$S:178}
B.bSh.prototype={
$2(d,e){return C.ad},
$S:11}
B.bSg.prototype={
$2(d,e){var x,w,v,u,t,s=null,r=this.a,q=r.c[e],p=D.p(16),o=q.c
if(o){x=r.d
x=new D.aY(C.aN,C.b2,C.Q,D.a([H.b_3(x),D.dY(H.b_3(x),-0.28)],y.W),s,s)}else x=s
if(o)w=s
else w=C.f.j((e&1)===0?0.055:0.02)
v=D.p(16)
u=y.p
t=D.a([],u)
if(r.r&&o)t.push(D.cW(0,D.Hp(56,!0,!0,r.d,s,!1,!1),s,0,0,0))
t.push(new D.C(C.bb,D.x(D.a([D.Z(D.d(q.a,s,2,C.w,s,s,Ax.AN,s,s,s),1),D.d(q.b,s,1,C.w,s,s,D.ae(s,s,C.f.j(0.7),s,s,s,s,s,s,s,s,11,s,s,C.p,s,s,!0,s,s,s,s,s,s,s,s),s,s,s)],u),C.n,s,C.d,C.e,0,C.i),s))
return new D.aa(140,s,D.aX(!1,C.H,!0,s,D.az(!1,p,!0,D.r(s,new D.aN(C.U,s,C.Z,C.v,t,s),C.a1,s,s,new D.u(w,s,s,v,s,x,C.k),s,s,s,s,s,s,s,s),s,!0,s,s,s,s,s,s,s,s,s,s,s,q.d,s,s,s,s,s,s,s),C.h,C.K,0,s,s,s,s,s,C.S),s)},
$S:11}
B.cIO.prototype={
$1(d){return C.b.k(B.eao(d.a+" "+d.b),this.a)},
$S:z+6}
B.cIP.prototype={
$0(){return D.ad(this.a,!1).dc()},
$S:0}
B.cJ0.prototype={
$1(d){var x=this.a
return x.l(new B.cID(x,d))},
$S:3}
B.cID.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.cIQ.prototype={
$0(){var x=this.a
x.d.cb(0,C.bG)
x.l(new B.cIE(x))},
$S:0}
B.cIE.prototype={
$0(){return this.a.e=""},
$S:0}
B.cJ2.prototype={
$2(d,e){var x,w=null,v=this.b[e],u=D.d9(4281217078),t=D.p(16),s=D.p(16),r=v.e==null,q=r?w:new B.cIC(d,v),p=v.d
if(p==null)p=this.a.a.r
x=y.p
x=D.a([D.al(v.c,p,w,w,w,26),C.V,D.Z(D.x(D.a([D.d(v.a,w,w,w,w,w,Aw.t5,w,w,w),C.aF,D.d(v.b,w,w,w,w,w,A8.Ug,w,w,w)],x),C.n,w,C.d,C.e,0,C.i),1)],x)
if(!r)x.push(A9.yK)
return new D.C(C.bk,D.aX(!1,C.H,!0,t,D.az(!1,s,!0,new D.C(C.bd,D.M(x,C.j,w,C.d,C.e,0,w,w),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,q,w,w,w,w,w,w,w),C.h,u,0,w,w,w,w,w,C.S),w)},
$S:90}
B.cIC.prototype={
$0(){D.ad(this.a,!1).bZ()
this.b.e.$0()},
$S:0}
B.dM3.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.dM4.prototype={
$2(d,e){return C.m.ac(d.b,e.b)},
$S:z+7}
B.dLk.prototype={
$2(d,e){var x=this.a,w=x.a
return x.a=D.a6(w,d,e)},
$S:31}
B.dJz.prototype={
$1(d){return d.length!==0},
$S:1}
B.dJA.prototype={
$1(d){return C.b.k(this.a,d)||C.b.k(this.b,d)},
$S:1}
B.dJD.prototype={
$1(d){return!R.dHz(d.a,d.c,"")&&B.eLe(d)===this.a},
$S:z+2}
B.buF.prototype={
$1(d){var x=J.w(this.a,d)
x=x==null?null:J.a1(x)
return x==null?"":x},
$S:7}
B.buK.prototype={
$1(d){return!this.a.k(0,d.a)},
$S:z+0}
B.buH.prototype={
$2(d,e){var x,w=e.y
if(w==null)w=D.dg(0,1,1,0,0,0)
x=d.y
return w.ac(0,x==null?D.dg(0,1,1,0,0,0):x)},
$S:z+8}
B.buI.prototype={
$1(d){return d.a===this.a.a},
$S:z+0}
B.buJ.prototype={
$1(d){return d.a!==this.a.a},
$S:z+0}
B.buL.prototype={
$1(d){return d.a!==this.a.a},
$S:z+0}
B.dh1.prototype={
$1(d){return d.b===this.a.b},
$S:z+1}
B.dh2.prototype={
$1(d){var x=this.a
if(x.c!=null)x.l(new B.dh0(x,d))},
$S:z+3}
B.dh0.prototype={
$0(){return this.a.ax=this.b},
$S:0}
B.dgx.prototype={
$1(d){var x=this.a
if(x.c!=null)x.l(new B.dgw(x,d))},
$S:z+3}
B.dgw.prototype={
$0(){return this.a.ax=this.b},
$S:0}
B.dgr.prototype={
$0(){var x,w,v=this.a
v.x=this.b
x=this.c
w=x==null
if(w)x=null
else{x=D.eP(x.e)
x=x==null?null:x.a}v.y=x==null?"":x
v.z=60
v.w=""
v.e.cb(0,C.bG)
v.Q=A.FB
v.as=!w},
$S:0}
B.dgs.prototype={
$0(){var x=this.a
x.Q=this.b
x.as=!1},
$S:0}
B.dgB.prototype={
$2(d,e){var x=C.m.ac(d.b,e.b)
return!J.B(x,0)?x:C.b.ac(d.c,e.c)},
$S:z+15}
B.dh3.prototype={
$0(){var x=this.a
x.x=null
x.w=""
x.e.cb(0,C.bG)},
$S:0}
B.dgy.prototype={
$0(){var x,w=this.a,v=this.b
w.w=v
w.z=60
x=w.x
if(x!=null)v=B.Cu(x.a)==null&&C.b.q(v).length!==0
else v=!1
if(v)w.x=null},
$S:0}
B.dgz.prototype={
$1(d){var x=d.c.length===0?B.a3G(this.a.a,d.b):null,w=d.gpQ(),v=x==null?null:x.c
if(v==null)v=""
return C.b.k(B.aqU(w+" "+v),this.b)},
$S:z+4}
B.dgA.prototype={
$1(d){var x=d.b,w=this.a
return x>=w.e&&x<=w.f},
$S:z+4}
B.dh4.prototype={
$0(){var x=this.a
return Ak.zv(x.d,x.f)},
$S:0}
B.dgY.prototype={
$0(){return B.uZ(this.a,"alta")},
$S:0}
B.dgZ.prototype={
$0(){return B.uZ(this.a,"favoritos")},
$S:0}
B.dh_.prototype={
$0(){return B.uZ(this.a,"recentes")},
$S:0}
B.dgX.prototype={
$0(){return B.uZ(this.a,"desempenho")},
$S:0}
B.dgK.prototype={
$1(d){return B.eP0(d,this.a.w)},
$S:z+2}
B.dgL.prototype={
$1(d){return d.b===this.a.a},
$S:289}
B.dgM.prototype={
$1(d){return d.b===this.a.a},
$S:289}
B.dgN.prototype={
$0(){var x=this.a
x.e.cb(0,C.bG)
x.avv("")},
$S:0}
B.dgO.prototype={
$0(){var x=this.a
return this.b.z3(x.c,x.b,x.a)},
$S:0}
B.dgP.prototype={
$1(d){return d.a===this.a},
$S:z+2}
B.dgQ.prototype={
$0(){return this.a.yB(this.b)},
$S:0}
B.dgS.prototype={
$0(){var x,w=D.a([],y.J)
for(x=0;x<10;++x)C.c.v(w,B.a3z(A.G4[x].a))
C.c.b9(w,new B.dgI())
B.e6y(this.a,"Todas as leis",w)},
$S:0}
B.dgI.prototype={
$2(d,e){return C.b.ac(d.b,e.b)},
$S:z+16}
B.dgR.prototype={
$1(d){var x=C.c.h9(A.G4,new B.dgJ(d))
B.e6y(this.a,x.b,B.a3z(x.a))},
$S:206}
B.dgJ.prototype={
$1(d){return d.a===A.QW.h(0,this.a.a)},
$S:z+17}
B.dgU.prototype={
$2(d,e){var x=null,w=this.b[e],v=D.p(16),u=D.p(16),t=C.GB.h(0,w.a),s=y.p
return D.aX(!1,C.H,!0,x,D.az(!1,v,!0,D.r(x,D.M(D.a([D.al(t==null?C.kB:t,C.eU,x,x,x,24),C.V,D.Z(D.x(D.a([D.d(w.b,x,2,C.w,x,x,Ao.U5,x,x,x),D.d(w.d,x,1,C.w,x,x,D.ae(x,x,C.f.j(0.55),x,x,x,x,x,x,x,x,12,x,x,C.p,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],s),C.n,x,C.am,C.e,0,C.i),1),D.al(C.bX,C.f.j(0.35),x,x,x,18)],s),C.j,x,C.d,C.e,0,x,x),C.h,x,x,new D.u(C.y,x,x,u,x,x,C.k),x,x,x,x,Ai.nt,x,x,x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new B.dgT(this.a,this.c,w),x,x,x,x,x,x,x),C.h,C.K,0,x,x,x,x,x,C.S)},
$S:70}
B.dgT.prototype={
$0(){var x=this.b
if(x==null)x=this.a.gbGR()
return x.$1(this.c)},
$S:0}
B.dgE.prototype={
$1(d){var x=J.w(this.a.gqp(),this.b.a+":"+d.b)
x=x==null?null:x.b
return x===!0},
$S:z+1}
B.dgF.prototype={
$0(){var x=this,w=x.a
return x.b.b9q(x.c,x.d,x.e,x.f,C.l.ab(w.a),w.b)},
$S:0}
B.dgG.prototype={
$0(){var x=this.a
return x.l(new B.dgD(x,this.b))},
$S:0}
B.dgD.prototype={
$0(){var x=this.a
x.y=this.b.a
x.w=""
x.e.cb(0,C.bG)
x.z=60},
$S:0}
B.dgH.prototype={
$0(){var x=this.a
return x.l(new B.dgC(x))},
$S:0}
B.dgC.prototype={
$0(){return this.a.z+=60},
$S:0}
B.dgt.prototype={
$1(d){var x=d.b,w=this.a
return x>=w.e&&x<=w.f},
$S:z+1}
B.dgu.prototype={
$1(d){var x=J.w(this.a.gqp(),this.b.a+":"+d.b)
x=x==null?null:x.b
return x===!0},
$S:z+1}
B.dgv.prototype={
$1(d){var x=this
return new B.a2D(x.a,x.b,x.c,x.d,x.e,x.f,null)},
$S:z+18}
B.dgV.prototype={
$0(){var x=this
return x.a.z3(x.b,x.c,x.d)},
$S:0}
B.dgW.prototype={
$0(){return B.aeS(this.a,this.b)},
$S:0}
B.dbd.prototype={
$1(d){var x=d.a,w=x[4]
return w>0&&x[3]>=w},
$S:1439}
B.bVS.prototype={
$0(){var x=this.a,w=this.b
x.at=w.a
x.ax=w.b},
$S:0}
B.bVU.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.bVW.prototype={
$0(){return B.ezm(this.a)},
$S:0}
B.bVQ.prototype={
$0(){var x=this,w=x.a,v=D.c9(w.gqp(),y.N,y.T),u=x.b.a,t=x.e,s=t==null,r=s?null:t.c
if(r==null)r=B.dSU(w,u)
t=s?null:t.d
if(t==null)t=0
v.m(0,u,new G.ft(x.c,x.d,r,t))
return w.ay=v},
$S:0}
B.bVV.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.bVO.prototype={
$1(d){return d.a===this.a.a},
$S:z+0}
B.bVP.prototype={
$0(){var x,w,v,u,t,s=this,r=s.a
r.at=s.b
x=D.c9(r.gqp(),y.N,y.T)
w=s.d
v=w==null
u=v?null:w.a
if(u==null)u=0
t=v?null:w.b
w=v?null:w.d
if(w==null)w=0
x.m(0,s.c.a,new G.ft(u,t===!0,s.e,w))
r.ay=x},
$S:0}
B.bVB.prototype={
$0(){var x=this.a.a
return this.b.z3(x.a,x.b,x.c)},
$S:0}
B.bVC.prototype={
$0(){return this.a.xw(this.b)},
$S:0}
B.bVD.prototype={
$0(){return this.a.xw(this.b)},
$S:0}
B.bVE.prototype={
$2(d,e){return d+B.a3z(e.a).length},
$S:z+19}
B.bVF.prototype={
$1(d){return d.b},
$S:z+5}
B.bVG.prototype={
$1(d){return!d.b&&d.a>0},
$S:z+5}
B.bVH.prototype={
$2(d,e){return d+e.d},
$S:z+20}
B.bVI.prototype={
$0(){return B.uZ(this.a,"recentes")},
$S:0}
B.bVJ.prototype={
$0(){return B.uZ(this.a,"favoritos")},
$S:0}
B.bVK.prototype={
$0(){return B.uZ(this.a,"recentes")},
$S:0}
B.bVN.prototype={
$1(d){var x=null,w=D.ac(d,C.bt,y.w).w,v=D.Z(D.d(this.a,x,1,C.w,x,x,C.wu,x,x,x),1),u=this.b,t=u.length,s=t===1?"lei":"leis",r=y.p
r=D.a([D.M(D.a([new D.dL(new B.bVL(d),"Voltar",x),v,D.d(""+t+" "+s,x,x,x,x,x,D.ae(x,x,C.f.j(0.55),x,x,x,x,x,x,x,x,12.5,x,x,x,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],r),C.j,x,C.d,C.e,0,x,x),C.z],r)
if(u.length===0)r.push(new D.C(Ac.kt,D.d("Nenhuma lei nesta categoria no cat\xe1logo.",x,x,x,x,x,D.ae(x,x,C.f.j(0.55),x,x,x,x,x,x,x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x),C.I,x,x),x))
else{v=this.c
r.push(v.aCs(d,u,new B.bVM(d,v)))}return D.bx(x,C.L,D.bo(!0,x,r,x,x,new D.O(16,w.r.b+8,16,28),x,x,C.B,!1),x,x,x)},
$S:187}
B.bVL.prototype={
$0(){return D.ad(this.a,!1).dc()},
$S:0}
B.bVM.prototype={
$1(d){D.ad(this.a,!1).bZ()
this.b.yB(d)},
$S:z+21}
B.dxE.prototype={
$1(d){var x=this
return new B.Tk(x.a,x.b,x.c,x.d,x.e,x.f,x.r,null)},
$S:z+22}
B.dCf.prototype={
$1(d){var x=d.b[0]
x.toString
return D.eT(x,null,null)},
$S:1440};(function installTearOffs(){var x=a._static_1,w=a._instance_1u,v=a._instance_0u
x(B,"eQs","dRL",23)
var u
w(u=B.amT.prototype,"gaf5","bnv",9)
w(u,"gacY","YH",10)
v(u,"gbF3","a20",11)
w(u,"gbGR","yB",12)
v(u,"ga2i","bGS",13)
w(u,"gavu","avv",14)})();(function inheritance(){var x=a.inheritMany
x(D.Q,[B.axz,B.axA,B.bL,B.cu,B.of,B.cC,B.ok,B.lE,B.buG,B.vr])
x(D.a_,[B.awC,B.aEY,B.a2D])
x(D.cK,[B.bii,B.bih,B.bSi,B.bSh,B.bSg,B.cJ2,B.dM4,B.dLk,B.buH,B.dgB,B.dgI,B.dgU,B.bVE,B.bVH])
x(D.X,[B.Tk,B.KQ])
x(D.a7,[B.aTW,B.amT])
x(D.bY,[B.cIO,B.cJ0,B.dM3,B.dJz,B.dJA,B.dJD,B.buF,B.buK,B.buI,B.buJ,B.buL,B.dh1,B.dh2,B.dgx,B.dgz,B.dgA,B.dgK,B.dgL,B.dgM,B.dgP,B.dgR,B.dgJ,B.dgE,B.dgt,B.dgu,B.dgv,B.dbd,B.bVV,B.bVO,B.bVF,B.bVG,B.bVN,B.bVM,B.dxE,B.dCf])
x(D.ck,[B.cIP,B.cID,B.cIQ,B.cIE,B.cIC,B.dh0,B.dgw,B.dgr,B.dgs,B.dh3,B.dgy,B.dh4,B.dgY,B.dgZ,B.dh_,B.dgX,B.dgN,B.dgO,B.dgQ,B.dgS,B.dgT,B.dgF,B.dgG,B.dgD,B.dgH,B.dgC,B.dgV,B.dgW,B.bVS,B.bVU,B.bVW,B.bVQ,B.bVP,B.bVB,B.bVC,B.bVD,B.bVI,B.bVJ,B.bVK,B.bVL])})()
D.bF(b.typeUniverse,JSON.parse('{"awC":{"a_":[],"m":[]},"aEY":{"a_":[],"m":[]},"Tk":{"X":[],"m":[]},"a2D":{"a_":[],"m":[]},"aTW":{"a7":["Tk"]},"KQ":{"X":[],"m":[]},"amT":{"a7":["KQ"]}}'))
var y=(function rtii(){var x=D.K
return{c:x("f4<F?>"),D:x("vr"),l:x("a3<c,c>"),W:x("q<F>"),I:x("q<j0>"),U:x("q<ju>"),Z:x("q<axz>"),Y:x("q<eB>"),v:x("q<axA>"),J:x("q<bL>"),t:x("q<V<c,@>>"),j:x("q<ar>"),s:x("q<lE>"),o:x("q<+(bL,of,cC)>"),B:x("q<+(c,c,c,o,o)>"),V:x("q<c>"),E:x("q<cu>"),p:x("q<m>"),n:x("q<U>"),F:x("L<vr>"),d:x("L<lE>"),_:x("L<@>"),f:x("V<@,@>"),w:x("d5"),A:x("lE"),T:x("ft"),G:x("+favoritos,recentes(L<lE>,L<lE>)"),N:x("c"),O:x("z<c>"),r:x("R<bL>"),k:x("R<cC>"),C:x("R<c>"),K:x("e2<lE>"),y:x("A"),z:x("@"),S:x("o"),X:x("lE?"),H:x("~")}})();(function constants(){var x=a.makeConstList
A.u9=new D.F(1,0.5411764705882353,0.16862745098039217,0.8862745098039215,C.q)
A.fbf=new D.z("pilulas-esqueleto-artigos",y.O)
A.b69=new H.qo(8,A.fbf)
A.bqo=new D.a4(C.dw,13,C.xG,null,null,null)
A.bqS=new D.a4(C.cN,null,P.fZ,null,null,null)
A.bug=new D.a4(I.eB,44,C.bs,null,null,null)
A.bvt=new D.a4(C.cS,null,P.fZ,null,null,null)
A.bw0=new D.a4(C.dw,18,null,null,null,null)
A.aKR=new D.bv(0,C.ap,C.u4,C.fP,14)
A.c6L=x([A.aKR],D.K("q<bv>"))
A.bTE=new B.bL("cf88","Constitui\xe7\xe3o Federal de 1988","CF/88","Constitui\xe7\xe3o Cidad\xe3 de 1988","constituicao",C.aj,C.ab3)
A.bT_=new B.bL("cf1969","Constitui\xe7\xe3o de 1967 (EC 01/1969)","EC 01/69","Constitui\xe7\xe3o da Rep\xfablica com reda\xe7\xe3o da EC n\xba 1/1969","constituicao",C.fI,C.adG)
A.bTN=new B.bL("cf1967","Constitui\xe7\xe3o de 1967","CF/1967","Constitui\xe7\xe3o do Brasil de 1967","constituicao",C.fI,C.a8Y)
A.bTe=new B.bL("cf1946","Constitui\xe7\xe3o de 1946","CF/1946","Constitui\xe7\xe3o dos Estados Unidos do Brasil de 1946","constituicao",C.dE,C.a8I)
A.bSz=new B.bL("cf1937","Constitui\xe7\xe3o de 1937 (Polaca)","CF/1937","Constitui\xe7\xe3o de 1937 (Estado Novo / Get\xfalio Vargas)","constituicao",C.dE,C.adi)
A.bT5=new B.bL("cf1934","Constitui\xe7\xe3o de 1934","CF/1934","Constitui\xe7\xe3o dos Estados Unidos do Brasil de 1934","constituicao",C.hl,C.aaY)
A.bTg=new B.bL("cf1891","Constitui\xe7\xe3o de 1891","CF/1891","Primeira Constitui\xe7\xe3o Republicana do Brasil","constituicao",C.hl,C.aeZ)
A.bTt=new B.bL("cf1824","Constitui\xe7\xe3o Imperial de 1824","CF/1824","Constitui\xe7\xe3o Pol\xedtica do Imp\xe9rio do Brasil de 1824","constituicao",C.u2,C.a5y)
A.bTQ=new B.bL("cp","C\xf3digo Penal","CP","Decreto-Lei n\xba 2.848/1940","codigo",C.cu,C.a51)
A.bTC=new B.bL("cc","C\xf3digo Civil","CC","Lei n\xba 10.406/2002","codigo",C.ai,C.a8z)
A.bTP=new B.bL("cpc","C\xf3digo de Processo Civil","CPC","Lei n\xba 13.105/2015","codigo",C.d7,C.adg)
A.bTD=new B.bL("cpp","C\xf3digo de Processo Penal","CPP","Decreto-Lei n\xba 3.689/1941","codigo",C.h_,C.aeG)
A.bUd=new B.bL("ctn","C\xf3digo Tribut\xe1rio Nacional","CTN","Lei n\xba 5.172/1966","codigo",C.aj,C.a5O)
A.bUa=new B.bL("cdc","C\xf3digo de Defesa do Consumidor","CDC","Lei n\xba 8.078/1990","codigo",C.f6,C.aan)
A.bTu=new B.bL("clt","Consolida\xe7\xe3o das Leis do Trabalho","CLT","Decreto-Lei n\xba 5.452/1943","codigo",C.cG,C.a68)
A.bSJ=new B.bL("ctb","C\xf3digo de Tr\xe2nsito Brasileiro","CTB","Lei n\xba 9.503/1997","codigo",C.cq,C.aeq)
A.bSI=new B.bL("ce","C\xf3digo Eleitoral","CE","Lei n\xba 4.737/1965","codigo",C.ei,C.aat)
A.bSw=new B.bL("cpm","C\xf3digo Penal Militar","CPM","Decreto-Lei n\xba 1.001/1969","codigo",C.cV,C.a9e)
A.bTV=new B.bL("cppm","C\xf3digo de Processo Penal Militar","CPPM","Decreto-Lei n\xba 1.002/1969","codigo",C.eT,C.a6e)
A.bTR=new B.bL("cflor","C\xf3digo Florestal","CF/2012","Lei n\xba 12.651/2012","codigo",C.ei,C.a8b)
A.bTJ=new B.bL("ccom","C\xf3digo Comercial","CCom","Lei n\xba 556/1850","codigo",C.u5,C.aae)
A.bTo=new B.bL("cba","C\xf3digo Brasileiro de Aeron\xe1utica","CBA","Lei n\xba 7.565/1986","codigo",C.jI,C.aed)
A.bUB=new B.bL("cagua","C\xf3digo de \xc1guas","CAgua","Decreto n\xba 24.643/1934","codigo",C.fF,C.acx)
A.bSH=new B.bL("cmin","C\xf3digo de Minas","CMin","Decreto-Lei n\xba 227/1967","codigo",C.tU,C.aa8)
A.bSQ=new B.bL("ctel","C\xf3digo Brasileiro de Telecomunica\xe7\xf5es","CTel","Lei n\xba 4.117/1962","codigo",C.cC,C.a7X)
A.bUn=new B.bL("eca","Estatuto da Crian\xe7a e do Adolescente","ECA","Lei n\xba 8.069/1990","estatuto",C.dm,C.af0)
A.bT8=new B.bL("ei","Estatuto do Idoso","EI","Lei n\xba 10.741/2003","estatuto",C.cG,C.a5q)
A.bU0=new B.bL("epd","Estatuto da Pessoa com Defici\xeancia","PCD","Lei n\xba 13.146/2015","estatuto",C.oD,C.aff)
A.bSM=new B.bL("eir","Estatuto da Igualdade Racial","EIR","Lei n\xba 12.288/2010","estatuto",C.ai,C.afi)
A.bSN=new B.bL("ec","Estatuto da Cidade","EC","Lei n\xba 10.257/2001","estatuto",C.aj,C.a8E)
A.bUx=new B.bL("ed","Estatuto do Desarmamento","ED","Lei n\xba 10.826/2003","estatuto",C.cu,C.aeE)
A.bSA=new B.bL("eoab","Estatuto da OAB","EOAB","Estatuto da Advocacia e da OAB \xb7 Lei 8.906/94","estatuto",C.bj,C.ae5)
A.bSU=new B.bL("et","Estatuto do Torcedor","ET","Lei n\xba 10.671/2003","estatuto",C.ei,C.a7P)
A.bTy=new B.bL("ej","Estatuto da Juventude","EJ","Lei n\xba 12.852/2013","estatuto",C.Cn,C.aaX)
A.bTv=new B.bL("em","Estatuto dos Militares","EM","Lei n\xba 6.880/1980","estatuto",C.kc,C.adr)
A.bUg=new B.bL("eind","Estatuto do \xcdndio","EInd","Lei n\xba 6.001/1973","estatuto",C.dE,C.adP)
A.bTx=new B.bL("eterra","Estatuto da Terra","ETerra","Lei n\xba 4.504/1964","estatuto",C.dO,C.aeB)
A.bTa=new B.bL("emig","Estatuto da Migra\xe7\xe3o","EMig","Lei n\xba 13.445/2017","estatuto",C.fF,C.a6z)
A.bUb=new B.bL("eref","Estatuto do Refugiado","ERef","Lei n\xba 9.474/1997","estatuto",C.cC,C.a6K)
A.bUr=new B.bL("emet","Estatuto da Metr\xf3pole","EMet","Lei n\xba 13.089/2015","estatuto",C.ni,C.ad8)
A.bUw=new B.bL("emus","Estatuto dos Museus","EMus","Lei n\xba 11.904/2009","estatuto",C.bS,C.a9k)
A.bTp=new B.bL("eme","Estatuto Nacional da Microempresa","EME","LC n\xba 123/2006","estatuto",C.kf,C.afk)
A.bSO=new B.bL("epc","Estatuto da Pessoa com C\xe2ncer","EPC","Lei n\xba 14.238/2021","estatuto",C.cm,C.aco)
A.bUv=new B.bL("lep","Lei de Execu\xe7\xe3o Penal","LEP","Lei n\xba 7.210/1984","lei-especial",C.cV,C.acR)
A.bTH=new B.bL("lmp","Lei Maria da Penha","LMP","Lei n\xba 11.340/2006","lei-especial",C.cm,C.a4C)
A.bSY=new B.bL("ld","Lei de Drogas","LD","Lei n\xba 11.343/2006","lei-especial",C.eT,C.aa3)
A.bU9=new B.bL("loc","Lei de Organiza\xe7\xe3o Criminosa","LOC","Lei n\xba 12.850/2013","lei-especial",C.iC,C.a70)
A.bT2=new B.bL("laa","Lei de Abuso de Autoridade","LAA","Lei n\xba 13.869/2019","lei-especial",C.ox,C.afC)
A.bTF=new B.bL("lit","Lei de Intercepta\xe7\xe3o Telef\xf4nica","LIT","Lei n\xba 9.296/1996","lei-especial",C.cC,C.a84)
A.bSW=new B.bL("l8112","Estatuto dos Servidores Federais","L8112","Lei n\xba 8.112/1990","lei-especial",C.ai,C.a9x)
A.bUz=new B.bL("lia","Lei de Improbidade Administrativa","LIA","Lei n\xba 8.429/1992","lei-especial",C.ai,C.aaQ)
A.bUj=new B.bL("nll","Nova Lei de Licita\xe7\xf5es","NLL","Lei n\xba 14.133/2021","lei-especial",C.ai,C.aaz)
A.bTz=new B.bL("lms","Lei do Mandado de Seguran\xe7a","LMS","Lei n\xba 12.016/2009","lei-especial",C.f8,C.a9A)
A.bUu=new B.bL("lacp","Lei da A\xe7\xe3o Civil P\xfablica","LACP","Lei n\xba 7.347/1985","lei-especial",C.oF,C.a54)
A.bUq=new B.bL("lje","Lei dos Juizados Especiais","LJE","Lei n\xba 9.099/1995","lei-especial",C.jc,C.a7g)
A.bSB=new B.bL("lgpd","Lei Geral de Prote\xe7\xe3o de Dados","LGPD","Lei n\xba 13.709/2018","lei-especial",C.fF,C.aa6)
A.bUi=new B.bL("mci","Marco Civil da Internet","MCI","Lei n\xba 12.965/2014","lei-especial",C.qv,C.aeM)
A.bSR=new B.bL("lf","Lei de Fal\xeancias e Recupera\xe7\xe3o","LF","Lei n\xba 11.101/2005","lei-especial",C.u5,C.afw)
A.bU5=new B.bL("la","Lei de Arbitragem","LA","Lei n\xba 9.307/1996","lei-especial",C.oA,C.a7_)
A.bU3=new B.bL("li","Lei do Inquilinato","LI","Lei n\xba 8.245/1991","lei-especial",C.kf,C.a52)
A.bTs=new B.bL("lrp","Lei de Registros P\xfablicos","LRP","Lei n\xba 6.015/1973","lei-especial",C.tU,C.a5w)
A.bTS=new B.bL("loman","Lei Org\xe2nica da Magistratura","LOMAN","LC n\xba 35/1979","lei-especial",C.kc,C.a4S)
A.bUe=new B.bL("lat","Lei Antiterrorismo","LAT","Lei n\xba 13.260/2016","lei-especial",C.n9,C.aa0)
A.bTq=new B.bL("lindb","Lei de Introdu\xe7\xe3o \xe0s Normas do Direito Brasileiro","LINDB","Decreto-Lei n\xba 4.657/1942","lei-especial",C.f5,C.adm)
A.bTr=new B.bL("lch","Lei de Crimes Hediondos","LCH","Lei n\xba 8.072/1990","lei-especial",C.iC,C.a5p)
A.bU8=new B.bL("ltort","Lei de Tortura","LTort","Lei n\xba 9.455/1997","lei-especial",C.hk,C.a9h)
A.bT9=new B.bL("lca","Lei de Crimes Ambientais","LCA","Lei n\xba 9.605/1998","lei-especial",C.Lb,C.ad9)
A.bUl=new B.bL("lrac","Lei de Racismo","LRac","Lei n\xba 7.716/1989","lei-especial",C.hl,C.aei)
A.bUy=new B.bL("llav","Lei de Lavagem de Dinheiro","LLav","Lei n\xba 9.613/1998","lei-especial",C.j7,C.aek)
A.bTL=new B.bL("lpaf","Lei de Processo Administrativo Federal","LPAF","Lei n\xba 9.784/1999","lei-especial",C.ai,C.ad_)
A.bTm=new B.bL("lrf","Lei de Responsabilidade Fiscal","LRF","LC n\xba 101/2000","lei-especial",C.ld,C.a9Q)
A.bUA=new B.bL("lai","Lei de Acesso \xe0 Informa\xe7\xe3o","LAI","Lei n\xba 12.527/2011","lei-especial",C.qv,C.adV)
A.bT4=new B.bL("lap","Lei da A\xe7\xe3o Popular","LAP","Lei n\xba 4.717/1965","lei-especial",C.cC,C.acs)
A.bTi=new B.bL("lcp","Lei de Contraven\xe7\xf5es Penais","LCP","Decreto-Lei n\xba 3.688/1941","lei-especial",C.eT,C.acW)
A.bTk=new B.bL("ldb","Lei de Diretrizes e Bases da Educa\xe7\xe3o","LDB","Lei n\xba 9.394/1996","lei-especial",C.jK,C.aeU)
A.bTY=new B.bL("lomp","Lei Org\xe2nica do Minist\xe9rio P\xfablico","LOMP","Lei n\xba 8.625/1993","lei-especial",C.f8,C.adW)
A.bU4=new B.bL("lsa","Lei das Sociedades por A\xe7\xf5es","LSA","Lei n\xba 6.404/1976","lei-especial",C.u5,C.aab)
A.bTw=new B.bL("lpi","Lei de Propriedade Industrial","LPI","Lei n\xba 9.279/1996","lei-especial",C.oA,C.af7)
A.bTG=new B.bL("lda","Lei de Direitos Autorais","LDA","Lei n\xba 9.610/1998","lei-especial",C.fI,C.a7D)
A.bTT=new B.bL("lace","Lei Anticorrup\xe7\xe3o Empresarial","LACE","Lei n\xba 12.846/2013","lei-especial",C.cV,C.aaa)
A.bTO=new B.bL("lcon","Lei de Concess\xf5es","LCon","Lei n\xba 8.987/1995","lei-especial",C.jI,C.aax)
A.bTj=new B.bL("lppp","Lei de PPPs","LPPP","Lei n\xba 11.079/2004","lei-especial",C.jK,C.a82)
A.bTd=new B.bL("lhd","Lei do Habeas Data","LHD","Lei n\xba 9.507/1997","lei-especial",C.oF,C.abt)
A.bUp=new B.bL("lmi","Lei do Mandado de Injun\xe7\xe3o","LMI","Lei n\xba 13.300/2016","lei-especial",C.cC,C.a5k)
A.bU1=new B.bL("lpp","Lei dos Partidos Pol\xedticos","LPP","Lei n\xba 9.096/1995","lei-especial",C.f5,C.adv)
A.bTc=new B.bL("lele","Lei das Elei\xe7\xf5es","LEle","Lei n\xba 9.504/1997","lei-especial",C.qt,C.a6p)
A.bUc=new B.bL("lfl","Lei da Ficha Limpa","LFL","LC n\xba 135/2010","lei-especial",C.jc,C.a72)
A.bU2=new B.bL("lcsf","Lei de Crimes contra o Sistema Financeiro","LCSF","Lei n\xba 7.492/1986","lei-especial",C.dE,C.a5Y)
A.bSL=new B.bL("lpt","Lei de Prote\xe7\xe3o de Testemunhas","LPT","Lei n\xba 9.807/1999","lei-especial",C.kc,C.a55)
A.bUC=new B.bL("lpsu","Lei de Parcelamento do Solo Urbano","LPSU","Lei n\xba 6.766/1979","lei-especial",C.dO,C.abk)
A.bUf=new B.bL("lalp","Lei de Aliena\xe7\xe3o Parental","LAlP","Lei n\xba 12.318/2010","lei-especial",C.cm,C.aaq)
A.bTK=new B.bL("lalim","Lei de Alimentos","LAlim","Lei n\xba 5.478/1968","lei-especial",C.dm,C.acN)
A.bTX=new B.bL("lcade","Lei do CADE / Antitruste","LCADE","Lei n\xba 12.529/2011","lei-especial",C.jF,C.aeP)
A.bSK=new B.bL("lsus","Lei do SUS","LSUS","Lei n\xba 8.080/1990","lei-especial",C.j9,C.acu)
A.bT0=new B.bL("lbio","Lei de Biosseguran\xe7a","LBio","Lei n\xba 11.105/2005","lei-especial",C.qk,C.afu)
A.bTW=new B.bL("lci","Lei de Crimes Inform\xe1ticos","LCI","Lei n\xba 12.737/2012","lei-especial",C.qv,C.a5r)
A.bTf=new B.bL("line","Lei de Inelegibilidades","LIne","LC n\xba 64/1990","lei-especial",C.cC,C.acD)
A.bSF=new B.bL("lotcu","Lei Org\xe2nica do TCU","LOTCU","Lei n\xba 8.443/1992","lei-especial",C.ql,C.ae3)
A.bUH=new B.bL("lle","Lei de Liberdade Econ\xf4mica","LLE","Lei n\xba 13.874/2019","lei-especial",C.oA,C.a5a)
A.bT7=new B.bL("ces","C\xf3digo de \xc9tica do Servidor P\xfablico","CES","Decreto n\xba 1.171/1994","lei-especial",C.kc,C.a6n)
A.bUF=new B.bL("lmls","Marco Legal das Startups","LMLS","LC n\xba 182/2021","lei-especial",C.kf,C.a6v)
A.bSS=new B.bL("lrt","Reforma Tribut\xe1ria","LRT","LC n\xba 214/2025","lei-especial",C.ld,C.a4K)
A.bSV=new B.bL("lei-desapropriacao","Lei de Desapropria\xe7\xe3o","LDES","Decreto-Lei n\xba 3.365/1941","lei-especial",C.fI,C.a4R)
A.bSP=new B.bL("lei-identificacao-criminal","Lei de Identifica\xe7\xe3o Criminal","LIC","Lei n\xba 12.037/2009","lei-especial",C.qt,C.aaR)
A.bTl=new B.bL("lei-adpf","Lei da ADPF","ADPF","Lei n\xba 9.882/1999","lei-especial",C.bj,C.adx)
A.bSE=new B.bL("lei-adi-adc","Lei da ADI e ADC","ADI/ADC","Lei n\xba 9.868/1999","lei-especial",C.jF,C.a7A)
A.bTB=new B.bL("lei-juizados-fazenda","Juizados Especiais da Fazenda P\xfablica","JEFP","Lei n\xba 12.153/2009","lei-especial",C.jc,C.a5g)
A.bTn=new B.bL("lei-juizados-federais","Juizados Especiais Federais","JEF","Lei n\xba 10.259/2001","lei-especial",C.j9,C.af3)
A.bT3=new B.bL("lei-crimes-responsabilidade","Crimes de Responsabilidade","LCR","Lei n\xba 1.079/1950","lei-especial",C.eT,C.a8l)
A.bSG=new B.bL("lei-crimes-tributario","Crimes contra a Ordem Tribut\xe1ria","LCOT","Lei n\xba 8.137/1990","lei-especial",C.dE,C.ab7)
A.bSX=new B.bL("lei-defensoria","Lei Org\xe2nica da Defensoria P\xfablica","LODP","LC n\xba 80/1994","lei-especial",C.jK,C.a4Y)
A.bUo=new B.bL("lei-governo-digital","Lei do Governo Digital","LGD","Lei n\xba 14.129/2021","lei-especial",C.fF,C.a4H)
A.bTU=new B.bL("lei-residuos-solidos","Pol\xedtica Nacional de Res\xedduos S\xf3lidos","PNRS","Lei n\xba 12.305/2010","lei-especial",C.ei,C.a7H)
A.bUm=new B.bL("lei-superendividamento","Lei do Superendividamento","LSUPER","Lei n\xba 14.181/2021","lei-especial",C.f6,C.a67)
A.bSy=new B.bL("lei-greve","Lei de Greve","LGREV","Lei n\xba 7.783/1989","lei-especial",C.cV,C.a7w)
A.bUD=new B.bL("lei-prisao-temporaria","Lei de Pris\xe3o Tempor\xe1ria","LPTEMP","Lei n\xba 7.960/1989","lei-especial",C.iC,C.aey)
A.bUE=new B.bL("lei-pacote-anticrime","Pacote Anticrime","PAC","Lei n\xba 13.964/2019","lei-especial",C.hk,C.afx)
A.bT6=new B.bL("lei-meio-ambiente","Pol\xedtica Nacional do Meio Ambiente","PNMA","Lei n\xba 6.938/1981","lei-especial",C.qk,C.aaH)
A.bUs=new B.bL("lei-recursos-hidricos","Pol\xedtica Nacional de Recursos H\xeddricos","PNRH","Lei n\xba 9.433/1997","lei-especial",C.jI,C.a9d)
A.bUt=new B.bL("lei-mediacao","Lei de Media\xe7\xe3o","LMED","Lei n\xba 13.140/2015","lei-especial",C.f8,C.ab9)
A.bSZ=new B.bL("lei-execucao-fiscal","Lei de Execu\xe7\xe3o Fiscal","LEF","Lei n\xba 6.830/1980","lei-especial",C.xr,C.a5e)
A.bU_=new B.bL("lei-henry-borel","Lei Henry Borel","LHB","Lei n\xba 14.344/2022","lei-especial",C.cm,C.a5U)
A.bTb=new B.bL("lei-escuta-protegida","Lei da Escuta Protegida","LEPPROT","Lei n\xba 13.431/2017","lei-especial",C.n9,C.a9S)
A.bU6=new B.bL("lei-sinase","SINASE","SINASE","Lei n\xba 12.594/2012","lei-especial",C.cG,C.a6j)
A.bTh=new B.bL("lei-oscip","Lei das OSCIP","LOSCIP","Lei n\xba 9.790/1999","lei-especial",C.f5,C.abu)
A.bU7=new B.bL("lbps","Lei de Benef\xedcios da Previd\xeancia","LBPS","Lei n\xba 8.213/1991","previdenciario",C.j9,C.afa)
A.bTA=new B.bL("lcss","Lei do Custeio da Seguridade Social","LCSS","Lei n\xba 8.212/1991","previdenciario",C.jG,C.act)
A.bSC=new B.bL("lpc","Lei da Previd\xeancia Complementar","LPC","LC n\xba 109/2001","previdenciario",C.nb,C.a9i)
A.bSD=new B.bL("loas","Lei Org\xe2nica da Assist\xeancia Social","LOAS","Lei n\xba 8.742/1993","previdenciario",C.j9,C.a6q)
A.bUk=new B.bL("ced2015","C\xf3digo de \xc9tica e Disciplina da OAB","CED/2015","C\xf3digo de \xc9tica e Disciplina (Resolu\xe7\xe3o 02/2015)","oab",C.cu,C.a7N)
A.bT1=new B.bL("ced1995","C\xf3digo de \xc9tica Hist\xf3rico de 1995","CED/1995","C\xf3digo de \xc9tica e Disciplina da OAB (Hist\xf3rico 1995)","oab",C.cu,C.add)
A.bTZ=new B.bL("reg_oab","Regulamento Geral da OAB","RG/OAB","Regulamento Geral do Estatuto da Advocacia e da OAB","oab",C.aj,C.a5Z)
A.bUh=new B.bL("prov205","Marketing e Publicidade na Internet","PROV. 205/21","Marketing e Publicidade Jur\xeddica na Internet","oab",C.ai,C.acc)
A.bUG=new B.bL("prov188","Investiga\xe7\xe3o Defensiva do Advogado","PROV. 188/18","Regulamenta o Exerc\xedcio da Investiga\xe7\xe3o Defensiva","oab",C.ai,C.aaC)
A.bTM=new B.bL("prov112","Sociedades de Advogados","PROV. 112/06","Sociedades Simples e Unipessoais de Advocacia","oab",C.ai,C.abs)
A.bSx=new B.bL("prov144","Exame de Ordem Unificado","PROV. 144/11","Normas do Exame de Ordem Unificado Nacional","oab",C.ai,C.abe)
A.bST=new B.bL("res02","Aprova\xe7\xe3o do C\xf3digo de \xc9tica","RES. 02/15","Aprova o C\xf3digo de \xc9tica e Disciplina da OAB","oab",C.cG,C.a5L)
A.bTI=new B.bL("res01","Regimento Interno do CFOAB","RES. 01/11","Regimento Interno do Conselho Federal da OAB","oab",C.cG,C.a4F)
A.a7i=x([A.bTE,A.bT_,A.bTN,A.bTe,A.bSz,A.bT5,A.bTg,A.bTt,A.bTQ,A.bTC,A.bTP,A.bTD,A.bUd,A.bUa,A.bTu,A.bSJ,A.bSI,A.bSw,A.bTV,A.bTR,A.bTJ,A.bTo,A.bUB,A.bSH,A.bSQ,A.bUn,A.bT8,A.bU0,A.bSM,A.bSN,A.bUx,A.bSA,A.bSU,A.bTy,A.bTv,A.bUg,A.bTx,A.bTa,A.bUb,A.bUr,A.bUw,A.bTp,A.bSO,A.bUv,A.bTH,A.bSY,A.bU9,A.bT2,A.bTF,A.bSW,A.bUz,A.bUj,A.bTz,A.bUu,A.bUq,A.bSB,A.bUi,A.bSR,A.bU5,A.bU3,A.bTs,A.bTS,A.bUe,A.bTq,A.bTr,A.bU8,A.bT9,A.bUl,A.bUy,A.bTL,A.bTm,A.bUA,A.bT4,A.bTi,A.bTk,A.bTY,A.bU4,A.bTw,A.bTG,A.bTT,A.bTO,A.bTj,A.bTd,A.bUp,A.bU1,A.bTc,A.bUc,A.bU2,A.bSL,A.bUC,A.bUf,A.bTK,A.bTX,A.bSK,A.bT0,A.bTW,A.bTf,A.bSF,A.bUH,A.bT7,A.bUF,A.bSS,A.bSV,A.bSP,A.bTl,A.bSE,A.bTB,A.bTn,A.bT3,A.bSG,A.bSX,A.bUo,A.bTU,A.bUm,A.bSy,A.bUD,A.bUE,A.bT6,A.bUs,A.bUt,A.bSZ,A.bU_,A.bTb,A.bU6,A.bTh,A.bU7,A.bTA,A.bSC,A.bSD,A.bUk,A.bT1,A.bTZ,A.bUh,A.bUG,A.bTM,A.bSx,A.bST,A.bTI],y.J)
A.djt=new E.ar("Quando uma conduta \xe9 crime?","S\xf3 quando lei anterior j\xe1 definia aquela conduta como crime.")
A.dlb=new E.ar("E a pena, de onde vem?","Tamb\xe9m precisa estar cominada em lei anterior ao fato.")
A.dgW=new E.ar("Lei nova pode punir fato antigo?","N\xe3o. Sem lei anterior, n\xe3o h\xe1 crime nem pena para aquele fato.")
A.dlA=new E.ar("Como eu lembro amanh\xe3?","Primeiro a lei avisa, s\xf3 depois o Estado pode punir.")
A.ceB=x([A.djt,A.dlb,A.dgW,A.dlA],y.j)
A.doY=new B.cC("penal",1,"Legalidade","2 min 10 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-1.mp3",A.ceB,"Resumo em uma frase: sem lei anterior definindo o crime e a pena, ningu\xe9m pode ser punido.")
A.dip=new E.ar("Lei nova deixou de ser crime, e agora?","Ningu\xe9m pode ser punido e apagam-se os efeitos penais da condena\xe7\xe3o.")
A.di9=new E.ar("Lei nova diminuiu a pena?","Vale para fatos anteriores, mesmo com senten\xe7a transitada em julgado.")
A.dll=new E.ar("Lei nova aumentou a pena?","N\xe3o volta para prejudicar. S\xf3 vale para fatos depois dela.")
A.dii=new E.ar("Como eu lembro amanh\xe3?","Lei que ajuda volta no tempo. Lei que prejudica, n\xe3o.")
A.cmJ=x([A.dip,A.di9,A.dll,A.dii],y.j)
A.dpU=new B.cC("penal",2,"Lei penal no tempo","2 min 13 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-2.mp3",A.cmJ,"Resumo em uma frase: lei posterior mais leve beneficia a pessoa, lei mais grave n\xe3o retroage.")
A.dg8=new E.ar("O que \xe9 lei tempor\xe1ria?","Lei com prazo certo para acabar, feita para um per\xedodo determinado.")
A.dj0=new E.ar("E lei excepcional?","Lei para situa\xe7\xe3o fora do normal, dura enquanto durar a emerg\xeancia.")
A.dk1=new E.ar("Acabou a lei, escapa quem agiu nela?","N\xe3o. Aplica-se ao fato praticado durante a sua vig\xeancia.")
A.dlY=new E.ar("Como eu lembro amanh\xe3?","Nasceu para acabar, mas quem agiu enquanto valia continua respondendo.")
A.cz0=x([A.dg8,A.dj0,A.dk1,A.dlY],y.j)
A.dqc=new B.cC("penal",3,"Lei excepcional ou tempor\xe1ria","2 min 11 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-3.mp3",A.cz0,"Resumo em uma frase: o fim da lei tempor\xe1ria ou excepcional n\xe3o apaga o fato cometido durante a vig\xeancia.")
A.djw=new E.ar("Qual momento conta como tempo do crime?","O momento da a\xe7\xe3o ou da omiss\xe3o.")
A.diC=new E.ar("O resultado posterior muda a data do crime?","N\xe3o, ainda que o resultado ocorra em outro momento.")
A.djM=new E.ar("Por que a regra importa?","Ela ajuda a definir a lei aplic\xe1vel e circunst\xe2ncias ligadas \xe0 data da conduta.")
A.dh3=new E.ar("No envenenamento com morte dias depois, qual data vale?","A data em que a pessoa envenenou, pois foi o momento da a\xe7\xe3o.")
A.cQs=x([A.djw,A.diC,A.djM,A.dh3],y.j)
A.doR=new B.cC("penal",4,"Tempo do crime","2 min 21 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-4.mp3",A.cQs,"O crime \xe9 considerado praticado no momento da a\xe7\xe3o ou da omiss\xe3o, mesmo que o resultado aconte\xe7a depois.")
A.dkn=new E.ar("Qual \xe9 a regra principal do artigo 5\xba?","Crime cometido no territ\xf3rio brasileiro segue a lei brasileira. Isso \xe9 a territorialidade.")
A.dj1=new E.ar("E navio ou avi\xe3o brasileiro l\xe1 fora?","Continua sendo peda\xe7o do Brasil. Se for do governo, sempre. Se for particular, s\xf3 em alto-mar ou no espa\xe7o a\xe9reo correspondente.")
A.dmm=new E.ar("E navio ou avi\xe3o estrangeiro particular aqui dentro?","Responde pela lei brasileira quando est\xe1 em pouso no Brasil, em porto brasileiro ou no mar territorial.")
A.dlZ=new E.ar("Como eu lembro disso amanh\xe3?","Brasileiro l\xe1 fora carrega um peda\xe7o do Brasil. Estrangeiro aqui dentro responde pela lei daqui.")
A.cbu=x([A.dkn,A.dj1,A.dmm,A.dlZ],y.j)
A.dp2=new B.cC("penal",5,"Territorialidade","2 min 16 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-5.mp3",A.cbu,"Resumo em uma frase: dentro da casa, regra da casa. C\xf4modo brasileiro passeando continua sendo casa. Visita estrangeira dentro da casa segue a regra da casa.")
A.dgw=new E.ar("Onde o crime \xe9 considerado praticado?","Onde ocorreu a a\xe7\xe3o ou omiss\xe3o, no todo ou em parte, e onde se produziu ou deveria produzir-se o resultado.")
A.dm9=new E.ar("Pode haver mais de um lugar do crime?","Sim, o lugar da conduta e o lugar do resultado podem contar.")
A.djq=new E.ar("E se o resultado n\xe3o acontecer?","Conta o lugar onde ele deveria produzir-se.")
A.diS=new E.ar("No envio de explosivo entre cidades, quais lugares contam?","A cidade do envio e a cidade do resultado.")
A.cId=x([A.dgw,A.dm9,A.djq,A.diS],y.j)
A.dp7=new B.cC("penal",6,"Lugar do crime","2 min 18 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-6.mp3",A.cId,"O lugar do crime \xe9 onde ocorreu a conduta, no todo ou em parte, e onde se produziu ou deveria produzir-se o resultado.")
A.dic=new E.ar("O que \xe9 extraterritorialidade?","\xc9 a aplica\xe7\xe3o da lei brasileira a crime cometido fora do territ\xf3rio nacional, nos casos previstos.")
A.dh7=new E.ar("Cite um caso em que a lei brasileira sempre se aplica.","Crime contra a vida ou a liberdade do Presidente da Rep\xfablica, ou contra o patrim\xf4nio p\xfablico brasileiro.")
A.dly=new E.ar("Quais condi\xe7\xf5es existem nos outros casos?","Entre elas, entrar no Brasil, o fato ser crime no pa\xeds de origem e n\xe3o ter havido absolvi\xe7\xe3o ou pena cumprida no exterior.")
A.dia=new E.ar("Crime de brasileiro no exterior pode ser julgado aqui?","Sim, se as condi\xe7\xf5es do artigo s\xe9timo forem atendidas.")
A.ccv=x([A.dic,A.dh7,A.dly,A.dia],y.j)
A.dp6=new B.cC("penal",7,"Extraterritorialidade","2 min 26 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-7.mp3",A.ccv,"A lei brasileira alcan\xe7a certos crimes cometidos no exterior, sempre em casos graves contra o Brasil e, em outros, mediante condi\xe7\xf5es.")
A.dkZ=new E.ar("A pena cumprida no estrangeiro conta no Brasil?","Sim, ela atenua ou \xe9 computada na pena brasileira.")
A.dhP=new E.ar("Quando ela \xe9 computada?","Quando a pena estrangeira e a brasileira s\xe3o id\xeanticas.")
A.dm7=new E.ar("Quando ela apenas atenua?","Quando as penas s\xe3o diversas, de naturezas diferentes.")
A.djk=new E.ar("Se cumpriu dois anos fora e foi condenado a tr\xeas aqui, o que ocorre?","Os dois anos s\xe3o computados, restando em regra um ano.")
A.cmI=x([A.dkZ,A.dhP,A.dm7,A.djk],y.j)
A.dqm=new B.cC("penal",8,"Pena cumprida no estrangeiro","2 min 30 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-8.mp3",A.cmI,"A pena cumprida no estrangeiro pelo mesmo fato \xe9 computada na pena brasileira id\xeantica ou a atenua quando diversa.")
A.dlG=new E.ar("Senten\xe7a estrangeira vale automaticamente no Brasil?","N\xe3o, ela precisa ser homologada para produzir os efeitos previstos.")
A.di1=new E.ar("Para que serve a homologa\xe7\xe3o?","Para obrigar \xe0 repara\xe7\xe3o do dano, restitui\xe7\xf5es, outros efeitos civis e sujeitar a medida de seguran\xe7a.")
A.dgV=new E.ar("O que significa homologar?","Reconhecer oficialmente a decis\xe3o estrangeira para valer no Brasil.")
A.diX=new E.ar("Qual condi\xe7\xe3o pode ser exigida?","Tratado ou requisi\xe7\xe3o do Ministro da Justi\xe7a, quando a lei brasileira produz os mesmos efeitos.")
A.c_C=x([A.dlG,A.di1,A.dgV,A.diX],y.j)
A.dp9=new B.cC("penal",9,"Efic\xe1cia de senten\xe7a estrangeira","2 min 26 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-9.mp3",A.c_C,"A senten\xe7a estrangeira homologada no Brasil pode obrigar \xe0 repara\xe7\xe3o, restitui\xe7\xf5es e efeitos civis, e sujeitar o condenado a medida de seguran\xe7a.")
A.dlF=new E.ar("Como se conta o prazo penal?","O dia do come\xe7o \xe9 inclu\xeddo no c\xf4mputo.")
A.dli=new E.ar("Como contam dias, meses e anos?","Pelo calend\xe1rio comum.")
A.djZ=new E.ar("Prazo de cinco dias come\xe7ando no dia dez termina quando?","No dia quatorze, pois o dia dez j\xe1 conta como primeiro.")
A.djP=new E.ar("Essa regra \xe9 igual \xe0 de outras \xe1reas?","N\xe3o, no Direito Penal o dia do come\xe7o conta.")
A.cuk=x([A.dlF,A.dli,A.djZ,A.djP],y.j)
A.dpi=new B.cC("penal",10,"Contagem de prazo","2 min 20 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-10.mp3",A.cuk,"No prazo penal, o dia do come\xe7o \xe9 inclu\xeddo e dias, meses e anos seguem o calend\xe1rio comum.")
A.dkJ=new E.ar("Quem \xe9 capaz de direitos e deveres na ordem civil?","Toda pessoa.")
A.dgt=new E.ar("Uma crian\xe7a pode ter direitos?","Sim, pode ser titular de direitos, embora seja representada nos atos.")
A.dhE=new E.ar("Ter direitos \xe9 o mesmo que exercer atos sozinho?","N\xe3o, s\xe3o ideias diferentes tratadas nos artigos seguintes.")
A.dm8=new E.ar("Um beb\xea pode receber heran\xe7a?","Sim, pois toda pessoa \xe9 capaz de direitos.")
A.c6A=x([A.dkJ,A.dgt,A.dhE,A.dm8],y.j)
A.dpD=new B.cC("civil",1,"Capacidade de direitos e deveres","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-1.mp3",A.c6A,"Toda pessoa \xe9 capaz de direitos e deveres na ordem civil.")
A.dhN=new E.ar("Quando come\xe7a a personalidade civil?","Do nascimento com vida.")
A.dl4=new E.ar("Quem \xe9 o nascituro?","A crian\xe7a concebida e ainda n\xe3o nascida.")
A.dgj=new E.ar("Os direitos do nascituro s\xe3o protegidos desde quando?","Desde a concep\xe7\xe3o, a lei os p\xf5e a salvo.")
A.diB=new E.ar("Heran\xe7a pode ficar reservada para beb\xea n\xe3o nascido?","Sim, aguardando o nascimento com vida.")
A.c2M=x([A.dhN,A.dl4,A.dgj,A.diB],y.j)
A.dp8=new B.cC("civil",2,"Come\xe7o da personalidade civil","2 min 26 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-2.mp3",A.c2M,"A personalidade civil come\xe7a do nascimento com vida, e os direitos do nascituro s\xe3o protegidos desde a concep\xe7\xe3o.")
A.dhF=new E.ar("Quem \xe9 absolutamente incapaz hoje?","Os menores de dezesseis anos.")
A.djy=new E.ar("Isso significa que a crian\xe7a n\xe3o tem direitos?","N\xe3o, ela tem direitos, mas \xe9 representada nos atos.")
A.dg3=new E.ar("Quem age pelo menor de dezesseis anos?","O representante legal, em regra os pais ou o tutor.")
A.dgx=new E.ar("Contrato assinado sozinho por crian\xe7a de dez anos \xe9 v\xe1lido?","Em regra n\xe3o, pode ser nulo por falta de capacidade.")
A.cnN=x([A.dhF,A.djy,A.dg3,A.dgx],y.j)
A.dpx=new B.cC("civil",3,"Absolutamente incapazes","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-3.mp3",A.cnN,"Os menores de dezesseis anos s\xe3o absolutamente incapazes de exercer pessoalmente os atos da vida civil e s\xe3o representados.")
A.djQ=new E.ar("Quem s\xe3o os relativamente incapazes?","Maiores de dezesseis e menores de dezoito anos, \xe9brios habituais e viciados em t\xf3xico, quem n\xe3o pode exprimir vontade e os pr\xf3digos.")
A.diO=new E.ar("Qual a diferen\xe7a para o absolutamente incapaz?","O relativamente incapaz \xe9 assistido e participa do ato; o absolutamente \xe9 representado.")
A.dgd=new E.ar("Quem \xe9 o pr\xf3digo?","Quem gasta os bens de forma descontrolada, pondo em risco o patrim\xf4nio.")
A.dhj=new E.ar("Adolescente de dezessete anos precisa de assist\xeancia?","Sim, para certos atos da vida civil.")
A.cQi=x([A.djQ,A.diO,A.dgd,A.dhj],y.j)
A.dpa=new B.cC("civil",4,"Relativamente incapazes","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-4.mp3",A.cQi,"Relativamente incapazes participam dos atos da vida civil com assist\xeancia, como adolescentes de dezesseis a dezoito anos e pr\xf3digos.")
A.djK=new E.ar("Quando cessa a menoridade?","Aos dezoito anos completos.")
A.dhb=new E.ar("O que \xe9 emancipa\xe7\xe3o?","\xc9 a cessa\xe7\xe3o antecipada da incapacidade do menor, nos casos da lei.")
A.dhq=new E.ar("Cite um caso de emancipa\xe7\xe3o.","Casamento, concess\xe3o dos pais, emprego p\xfablico efetivo, formatura superior ou economia pr\xf3pria.")
A.dl1=new E.ar("Emancipa\xe7\xe3o vale para tudo?","Ela trata da capacidade civil; outras leis podem manter idades m\xednimas pr\xf3prias.")
A.cyP=x([A.djK,A.dhb,A.dhq,A.dl1],y.j)
A.dpb=new B.cC("civil",5,"Fim da menoridade e emancipa\xe7\xe3o","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-5.mp3",A.cyP,"A menoridade cessa aos dezoito anos, e antes disso a incapacidade pode cessar pela emancipa\xe7\xe3o nos casos previstos em lei.")
A.dk_=new E.ar("Quando termina a exist\xeancia da pessoa natural?","Com a morte.")
A.dgu=new E.ar("Quem \xe9 o ausente?","Quem desaparece do domic\xedlio sem not\xedcias nem representante.")
A.dml=new E.ar("Quando se presume a morte do ausente?","Nos casos em que a lei autoriza a abertura de sucess\xe3o definitiva.")
A.diG=new E.ar("O que acontece com os bens ap\xf3s a morte?","Abre se a sucess\xe3o para transmiss\xe3o aos herdeiros, conforme a lei.")
A.cL2=x([A.dk_,A.dgu,A.dml,A.diG],y.j)
A.doQ=new B.cC("civil",6,"Fim da exist\xeancia da pessoa natural","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-6.mp3",A.cL2,"A exist\xeancia da pessoa natural termina com a morte, presumida quanto ao ausente nos casos de sucess\xe3o definitiva.")
A.dle=new E.ar("Quando cabe morte presumida sem aus\xeancia?","Quando \xe9 extremamente prov\xe1vel a morte de quem estava em perigo de vida, ou desaparecido em guerra n\xe3o encontrado at\xe9 dois anos ap\xf3s seu t\xe9rmino.")
A.dkX=new E.ar("\xc9 preciso fazer buscas antes?","Sim, a declara\xe7\xe3o s\xf3 pode ser requerida depois de esgotadas buscas e investiga\xe7\xf5es.")
A.dgb=new E.ar("O que a senten\xe7a deve fixar?","A data prov\xe1vel do falecimento.")
A.dju=new E.ar("Qual a diferen\xe7a para o ausente do artigo sexto?","Aqui a declara\xe7\xe3o \xe9 direta, sem decreta\xe7\xe3o de aus\xeancia, pelas circunst\xe2ncias do caso.")
A.cst=x([A.dle,A.dkX,A.dgb,A.dju],y.j)
A.dql=new B.cC("civil",7,"Morte presumida","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-7.mp3",A.cst,"A morte presumida sem aus\xeancia cabe em perigo de vida com morte extremamente prov\xe1vel ou desaparecimento em guerra, ap\xf3s buscas esgotadas.")
A.dhx=new E.ar("O que presume o artigo oitavo?","Que morreram simultaneamente, se n\xe3o for poss\xedvel saber quem morreu primeiro.")
A.dmf=new E.ar("Como isso se chama?","Comori\xeancia, ou morte simult\xe2nea presumida.")
A.dkQ=new E.ar("Um herda do outro na morte simult\xe2nea?","N\xe3o, os bens de cada um v\xe3o aos respectivos herdeiros.")
A.dm6=new E.ar("E se houver prova da ordem das mortes?","Usa se a prova, e quem sobreviveu pode herdar de quem morreu antes.")
A.cfa=x([A.dhx,A.dmf,A.dkQ,A.dm6],y.j)
A.dp0=new B.cC("civil",8,"Morte simult\xe2nea","2 min 26 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-8.mp3",A.cfa,"Se pessoas morrem na mesma ocasi\xe3o sem prova da ordem, presumem-se simultaneamente mortas e uma n\xe3o herda da outra.")
A.die=new E.ar("Quais atos ser\xe3o registrados em registro p\xfablico?","Nascimentos, casamentos, \xf3bitos, emancipa\xe7\xe3o, interdi\xe7\xe3o e senten\xe7a declarat\xf3ria de aus\xeancia e morte presumida.")
A.dk7=new E.ar("Para que serve o registro p\xfablico?","Para dar publicidade e prova segura dos fatos da vida civil.")
A.dj_=new E.ar("Emancipa\xe7\xe3o precisa de registro?","Sim, por outorga dos pais ou por senten\xe7a do juiz.")
A.dhn=new E.ar("Por que registrar a interdi\xe7\xe3o?","Para proteger a pessoa e informar terceiros de que ela precisa de curador para certos atos.")
A.cp3=x([A.die,A.dk7,A.dj_,A.dhn],y.j)
A.dq0=new B.cC("civil",9,"Atos sujeitos a registro","2 min 17 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-9.mp3",A.cp3,"Nascimentos, casamentos, \xf3bitos, emancipa\xe7\xe3o, interdi\xe7\xe3o e senten\xe7a de aus\xeancia ou morte presumida s\xe3o registrados em registro p\xfablico.")
A.djo=new E.ar("O que \xe9 averba\xe7\xe3o?","\xc9 a anota\xe7\xe3o oficial de uma mudan\xe7a em registro j\xe1 existente.")
A.diZ=new E.ar("Quais senten\xe7as s\xe3o averbadas?","As que decretam nulidade ou anula\xe7\xe3o de casamento, div\xf3rcio, separa\xe7\xe3o judicial e restabelecimento da sociedade conjugal.")
A.djx=new E.ar("Reconhecimento de filia\xe7\xe3o \xe9 averbado?","Sim, atos judiciais ou extrajudiciais que declaram ou reconhecem a filia\xe7\xe3o.")
A.dhU=new E.ar("Ado\xe7\xe3o \xe9 averbada?","Sim, os atos judiciais ou extrajudiciais de ado\xe7\xe3o.")
A.cqW=x([A.djo,A.diZ,A.djx,A.dhU],y.j)
A.dqk=new B.cC("civil",10,"Atos sujeitos a averba\xe7\xe3o","2 min 22 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-10.mp3",A.cqW,"S\xe3o averbados div\xf3rcio e outras mudan\xe7as do casamento, reconhecimento de filia\xe7\xe3o e ado\xe7\xe3o, atualizando o registro p\xfablico.")
A.dlp=new E.ar("Quais s\xe3o os cinco fundamentos da Rep\xfablica?","Soberania, cidadania, dignidade da pessoa humana, valores sociais do trabalho e da livre iniciativa, e pluralismo pol\xedtico.")
A.dlX=new E.ar("O que significa soberania?","Que o Brasil manda em si mesmo, sem outro pa\xeds dando ordens aqui dentro.")
A.djm=new E.ar("De quem emana todo o poder?","Do povo, que o exerce por representantes eleitos ou diretamente, nos termos da Constitui\xe7\xe3o.")
A.djT=new E.ar("O que \xe9 pluralismo pol\xedtico?","A conviv\xeancia de ideias, partidos e opini\xf5es diferentes, sem uma \xfanica vis\xe3o obrigat\xf3ria.")
A.cAd=x([A.dlp,A.dlX,A.djm,A.djT],y.j)
A.dq4=new B.cC("constitucional",1,"Fundamentos da Rep\xfablica e poder do povo","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-1.mp3",A.cAd,"O Brasil \xe9 Estado Democr\xe1tico de Direito com cinco fundamentos, e todo o poder emana do povo.")
A.dh6=new E.ar("Quais s\xe3o os tr\xeas Poderes da Uni\xe3o?","Legislativo, Executivo e Judici\xe1rio.")
A.dlE=new E.ar("Qual \xe9 a fun\xe7\xe3o principal de cada Poder?","O Legislativo faz as leis, o Executivo administra e executa, e o Judici\xe1rio julga os conflitos.")
A.dgn=new E.ar("O que significa Poderes independentes e harm\xf4nicos?","Nenhum \xe9 empregado do outro, mas todos devem conviver em equil\xedbrio.")
A.dlP=new E.ar("O que s\xe3o freios e contrapesos?","Mecanismos de controle m\xfatuo, como o veto presidencial e o controle de constitucionalidade pelo Judici\xe1rio.")
A.c81=x([A.dh6,A.dlE,A.dgn,A.dlP],y.j)
A.dq6=new B.cC("constitucional",2,"Separa\xe7\xe3o dos Poderes","2 min 30 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-2.mp3",A.c81,"Legislativo, Executivo e Judici\xe1rio s\xe3o independentes e harm\xf4nicos entre si.")
A.dhi=new E.ar("Quais s\xe3o os quatro objetivos fundamentais?","Construir sociedade livre, justa e solid\xe1ria; garantir o desenvolvimento nacional; erradicar a pobreza e reduzir desigualdades; promover o bem de todos sem discrimina\xe7\xe3o.")
A.djb=new E.ar("Erradicar e reduzir s\xe3o a mesma coisa no artigo?","N\xe3o. A pobreza e a marginaliza\xe7\xe3o devem ser erradicadas, e as desigualdades sociais e regionais devem ser reduzidas.")
A.dj8=new E.ar("O que significa sociedade solid\xe1ria?","Aquela em que ningu\xe9m \xe9 abandonado \xe0 pr\xf3pria sorte.")
A.diP=new E.ar("A lista de preconceitos do artigo \xe9 fechada?","N\xe3o. Ele cita exemplos e pro\xedbe quaisquer outras formas de discrimina\xe7\xe3o.")
A.ckE=x([A.dhi,A.djb,A.dj8,A.diP],y.j)
A.dqf=new B.cC("constitucional",3,"Objetivos fundamentais da Rep\xfablica","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-3.mp3",A.ckE,"Quatro objetivos: sociedade livre, justa e solid\xe1ria, desenvolvimento, fim da pobreza e bem de todos sem discrimina\xe7\xe3o.")
A.djS=new E.ar("Quantos princ\xedpios regem as rela\xe7\xf5es internacionais do Brasil?","Dez princ\xedpios, listados nos incisos do artigo quarto.")
A.dlC=new E.ar("O que \xe9 n\xe3o interven\xe7\xe3o?","A regra de n\xe3o se meter nos assuntos internos de outro Estado.")
A.dlK=new E.ar("O que \xe9 autodetermina\xe7\xe3o dos povos?","O direito de cada povo escolher seu pr\xf3prio destino pol\xedtico.")
A.dkD=new E.ar("O que diz o par\xe1grafo \xfanico?","Que o Brasil buscar\xe1 a integra\xe7\xe3o econ\xf4mica, pol\xedtica, social e cultural dos povos da Am\xe9rica Latina.")
A.cxW=x([A.djS,A.dlC,A.dlK,A.dkD],y.j)
A.dq9=new B.cC("constitucional",4,"Princ\xedpios das rela\xe7\xf5es internacionais","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-4.mp3",A.cxW,"Nas rela\xe7\xf5es internacionais valem paz, direitos humanos, n\xe3o interven\xe7\xe3o, igualdade entre Estados e asilo pol\xedtico.")
A.dkI=new E.ar("Quais s\xe3o os cinco direitos do caput do artigo quinto?","Vida, liberdade, igualdade, seguran\xe7a e propriedade.")
A.dij=new E.ar("Para quem o artigo quinto garante esses direitos?","Para brasileiros e estrangeiros residentes no pa\xeds.")
A.dmc=new E.ar("O que significa igualdade perante a lei?","Que a regra vale para todos, sem distin\xe7\xe3o de qualquer natureza.")
A.dla=new E.ar("Quando algu\xe9m pode entrar na casa de outra pessoa sem consentimento?","Nas hip\xf3teses da Constitui\xe7\xe3o, como flagrante delito, desastre, socorro ou ordem judicial durante o dia.")
A.c8_=x([A.dkI,A.dij,A.dmc,A.dla],y.j)
A.dpV=new B.cC("constitucional",5,"Direitos e garantias fundamentais","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-5.mp3",A.c8_,"Todos s\xe3o iguais perante a lei, com garantia de vida, liberdade, igualdade, seguran\xe7a e propriedade.")
A.dg5=new E.ar("Quais s\xe3o os direitos sociais do artigo sexto?","Educa\xe7\xe3o, sa\xfade, alimenta\xe7\xe3o, trabalho, moradia, transporte, lazer, seguran\xe7a, previd\xeancia social, prote\xe7\xe3o \xe0 maternidade e \xe0 inf\xe2ncia e assist\xeancia aos desamparados.")
A.dlJ=new E.ar("Por que o transporte entrou na lista?","Porque sem se deslocar a pessoa n\xe3o chega ao emprego, \xe0 escola nem ao hospital.")
A.dlD=new E.ar("O que \xe9 assist\xeancia aos desamparados?","A rede de prote\xe7\xe3o para quem n\xe3o consegue se manter sozinho e n\xe3o tem quem o sustente.")
A.djh=new E.ar("Os direitos sociais dependem de qu\xea para sair do papel?","De pol\xedticas p\xfablicas, or\xe7amento e normas que detalham cada direito.")
A.cI4=x([A.dg5,A.dlJ,A.dlD,A.djh],y.j)
A.dpW=new B.cC("constitucional",6,"Direitos sociais","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-6.mp3",A.cI4,"Educa\xe7\xe3o, sa\xfade, alimenta\xe7\xe3o, trabalho, moradia, transporte, lazer e prote\xe7\xe3o social s\xe3o direitos sociais.")
A.dkV=new E.ar("Qual \xe9 a jornada normal m\xe1xima prevista?","Oito horas di\xe1rias e quarenta e quatro horas semanais.")
A.dil=new E.ar("Quanto a mais valem as f\xe9rias?","Pelo menos um ter\xe7o a mais do que o sal\xe1rio normal.")
A.dj7=new E.ar("Quanto vale a hora extra, no m\xednimo?","Pelo menos cinquenta por cento a mais que a remunera\xe7\xe3o normal.")
A.dm1=new E.ar("\xc9 permitido pagar menos por motivo de sexo ou cor?","N\xe3o. A Constitui\xe7\xe3o pro\xedbe diferen\xe7a de sal\xe1rios por sexo, idade, cor ou estado civil.")
A.cD1=x([A.dkV,A.dil,A.dj7,A.dm1],y.j)
A.dp_=new B.cC("constitucional",7,"Direitos dos trabalhadores urbanos e rurais","2 min 21 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-7.mp3",A.cD1,"Sal\xe1rio m\xednimo, jornada de oito horas, f\xe9rias com um ter\xe7o a mais, d\xe9cimo terceiro e FGTS protegem o trabalhador.")
A.dgK=new E.ar("O Estado pode autorizar ou proibir a funda\xe7\xe3o de um sindicato?","N\xe3o pode exigir autoriza\xe7\xe3o nem interferir, ressalvado o registro no \xf3rg\xe3o competente.")
A.dks=new E.ar("O que \xe9 unicidade sindical?","S\xf3 pode existir um sindicato por categoria na mesma base territorial, que n\xe3o pode ser menor que um munic\xedpio.")
A.dgh=new E.ar("Algu\xe9m pode ser obrigado a se filiar a sindicato?","N\xe3o. Ningu\xe9m \xe9 obrigado a se filiar ou a se manter filiado.")
A.did=new E.ar("O dirigente sindical tem alguma prote\xe7\xe3o?","Sim. N\xe3o pode ser dispensado do registro da candidatura at\xe9 um ano ap\xf3s o mandato, salvo falta grave.")
A.cAu=x([A.dgK,A.dks,A.dgh,A.did],y.j)
A.doW=new B.cC("constitucional",8,"Liberdade de associa\xe7\xe3o profissional e sindical","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-8.mp3",A.cAu,"Associa\xe7\xe3o sindical \xe9 livre, sem interfer\xeancia do Estado, com unicidade por categoria e filia\xe7\xe3o volunt\xe1ria.")
A.djf=new E.ar("Quem decide sobre a oportunidade e os interesses da greve?","Os pr\xf3prios trabalhadores.")
A.dhY=new E.ar("A greve \xe9 um direito absoluto?","N\xe3o. A lei define servi\xe7os essenciais e o atendimento das necessidades inadi\xe1veis da comunidade.")
A.dga=new E.ar("O que acontece em caso de abuso na greve?","Os respons\xe1veis ficam sujeitos \xe0s penas da lei.")
A.dhu=new E.ar("Por que a greve existe como direito?","Para equilibrar a rela\xe7\xe3o entre empregado e empregador na negocia\xe7\xe3o coletiva.")
A.cmj=x([A.djf,A.dhY,A.dga,A.dhu],y.j)
A.dq2=new B.cC("constitucional",9,"Direito de greve","2 min 30 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-9.mp3",A.cmj,"Greve \xe9 direito dos trabalhadores, com atendimento m\xednimo nos servi\xe7os essenciais e puni\xe7\xe3o para abusos.")
A.dgq=new E.ar("O que o artigo d\xe9cimo assegura?","A participa\xe7\xe3o de trabalhadores e empregadores nos colegiados de \xf3rg\xe3os p\xfablicos que tratam de seus interesses profissionais ou previdenci\xe1rios.")
A.dhX=new E.ar("O que \xe9 um colegiado?","Um grupo de pessoas que discute e decide junto, como um conselho.")
A.dlq=new E.ar("Quais interesses est\xe3o em jogo?","Interesses profissionais, ligados ao trabalho, e previdenci\xe1rios, ligados \xe0 previd\xeancia social.")
A.dhQ=new E.ar("Por que essa participa\xe7\xe3o importa?","Melhora a decis\xe3o e d\xe1 legitimidade, ouvindo quem vive o problema no dia a dia.")
A.c1M=x([A.dgq,A.dhX,A.dlq,A.dhQ],y.j)
A.dpv=new B.cC("constitucional",10,"Participa\xe7\xe3o nos colegiados de \xf3rg\xe3os p\xfablicos","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-10.mp3",A.c1M,"Trabalhadores e empregadores participam dos colegiados p\xfablicos sobre temas profissionais e previdenci\xe1rios.")
A.diV=new E.ar("Para quem vale a Lei 8.112?","Para os servidores p\xfablicos civis da Uni\xe3o, das autarquias e das funda\xe7\xf5es p\xfablicas federais.")
A.di_=new E.ar("Como se chama esse regime?","Regime estatut\xe1rio, porque as regras est\xe3o no estatuto, que \xe9 a pr\xf3pria lei.")
A.dgO=new E.ar("Servidor estadual segue essa lei?","N\xe3o. Segue o estatuto do seu estado. O municipal segue o do munic\xedpio.")
A.dhI=new E.ar("Empregado de empresa estatal segue esse estatuto?","Em regra n\xe3o. Segue a Consolida\xe7\xe3o das Leis do Trabalho.")
A.cqQ=x([A.diV,A.di_,A.dgO,A.dhI],y.j)
A.dpe=new B.cC("administrativo",1,"Regime jur\xeddico dos servidores federais","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-1.mp3",A.cqQ,"A Lei 8.112 rege os servidores civis da Uni\xe3o, autarquias e funda\xe7\xf5es p\xfablicas federais.")
A.dk0=new E.ar("Qual \xe9 a defini\xe7\xe3o de servidor na Lei 8.112?","A pessoa legalmente investida em cargo p\xfablico.")
A.dl5=new E.ar("Terceirizado que trabalha em \xf3rg\xe3o p\xfablico \xe9 servidor?","N\xe3o, porque n\xe3o foi investido em cargo p\xfablico.")
A.djr=new E.ar("Quando ocorre a investidura?","Com a posse, conforme o artigo s\xe9timo da lei.")
A.dlu=new E.ar("Estagi\xe1rio \xe9 servidor?","N\xe3o. Est\xe1gio segue regras pr\xf3prias e n\xe3o \xe9 investidura em cargo p\xfablico.")
A.cMc=x([A.dk0,A.dl5,A.djr,A.dlu],y.j)
A.dpJ=new B.cC("administrativo",2,"Quem \xe9 servidor p\xfablico","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-2.mp3",A.cMc,"Servidor \xe9 a pessoa legalmente investida em cargo p\xfablico.")
A.dik=new E.ar("O que \xe9 cargo p\xfablico?","O conjunto de atribui\xe7\xf5es e responsabilidades previstas na estrutura organizacional, cometidas a um servidor.")
A.dm_=new E.ar("Como um cargo p\xfablico \xe9 criado?","Por lei, com denomina\xe7\xe3o pr\xf3pria e vencimento pago pelos cofres p\xfablicos.")
A.diq=new E.ar("Quem pode ocupar um cargo p\xfablico?","Todos os brasileiros que preencham os requisitos estabelecidos em lei.")
A.djc=new E.ar("Cargo vago deixa de existir?","N\xe3o. Ele continua na estrutura at\xe9 ser provido ou extinto por lei.")
A.cf9=x([A.dik,A.dm_,A.diq,A.djc],y.j)
A.dpO=new B.cC("administrativo",3,"O que \xe9 cargo p\xfablico","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-3.mp3",A.cf9,"Cargo p\xfablico \xe9 criado por lei, tem nome pr\xf3prio e vencimento pago pelos cofres p\xfablicos.")
A.dgU=new E.ar("Qual \xe9 a regra do artigo quarto?","\xc9 proibida a presta\xe7\xe3o de servi\xe7os gratuitos, salvo os casos previstos em lei.")
A.dhr=new E.ar("Por que essa proibi\xe7\xe3o existe?","Para proteger o trabalhador, o interesse p\xfablico e evitar burla ao concurso p\xfablico.")
A.dig=new E.ar("Existe servi\xe7o volunt\xe1rio permitido?","Sim, nos casos previstos em lei, com regras pr\xf3prias e sem v\xednculo empregat\xedcio.")
A.dlf=new E.ar("Trabalhar de gra\xe7a num \xf3rg\xe3o para ganhar experi\xeancia \xe9 permitido?","N\xe3o, fora das hip\xf3teses previstas em lei.")
A.c_X=x([A.dgU,A.dhr,A.dig,A.dlf],y.j)
A.dpl=new B.cC("administrativo",4,"Proibi\xe7\xe3o de servi\xe7o gratuito","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-4.mp3",A.c_X,"Servi\xe7o gratuito \xe0 administra\xe7\xe3o \xe9 proibido, salvo os casos previstos em lei.")
A.dkW=new E.ar("Quais s\xe3o os seis requisitos b\xe1sicos de investidura?","Nacionalidade brasileira, gozo dos direitos pol\xedticos, quita\xe7\xe3o militar e eleitoral, escolaridade exigida, idade m\xednima de dezoito anos e aptid\xe3o f\xedsica e mental.")
A.dgZ=new E.ar("Estrangeiro pode ocupar cargo p\xfablico?","Nos casos previstos em lei, como professores e cientistas em universidades e institui\xe7\xf5es de pesquisa federais.")
A.dgE=new E.ar("Como se comprova a aptid\xe3o f\xedsica e mental?","Em inspe\xe7\xe3o m\xe9dica oficial.")
A.dho=new E.ar("Outros requisitos podem ser exigidos?","Sim, quando as atribui\xe7\xf5es do cargo justificarem e a lei estabelecer.")
A.cmm=x([A.dkW,A.dgZ,A.dgE,A.dho],y.j)
A.dpN=new B.cC("administrativo",5,"Requisitos para investidura em cargo p\xfablico","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-5.mp3",A.cmm,"Seis requisitos b\xe1sicos: nacionalidade, direitos pol\xedticos, quita\xe7\xe3o, escolaridade, dezoito anos e aptid\xe3o.")
A.dha=new E.ar("O que \xe9 provimento?","O ato de preencher um cargo p\xfablico vago, colocando uma pessoa nele.")
A.djI=new E.ar("Quem faz o provimento?","A autoridade competente de cada Poder, mediante ato formal.")
A.dm2=new E.ar("Cada Poder prov\xea os pr\xf3prios cargos?","Sim, respeitando a independ\xeancia entre os Poderes.")
A.dkb=new E.ar("Onde est\xe3o as formas de provimento?","No artigo oitavo da lei, como nomea\xe7\xe3o, promo\xe7\xe3o e reintegra\xe7\xe3o.")
A.czh=x([A.dha,A.djI,A.dm2,A.dkb],y.j)
A.doX=new B.cC("administrativo",6,"Provimento dos cargos p\xfablicos","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-6.mp3",A.czh,"Provimento \xe9 ato da autoridade competente de cada Poder para preencher cargo vago.")
A.djB=new E.ar("Quando ocorre a investidura em cargo p\xfablico?","Com a posse.")
A.djg=new E.ar("A aprova\xe7\xe3o no concurso j\xe1 investe a pessoa no cargo?","N\xe3o. Nem a aprova\xe7\xe3o nem a nomea\xe7\xe3o. A investidura \xe9 com a posse.")
A.dlB=new E.ar("O que acontece se o nomeado n\xe3o tomar posse no prazo?","A nomea\xe7\xe3o pode ser tornada sem efeito.")
A.dk8=new E.ar("Qual \xe9 a sequ\xeancia at\xe9 o exerc\xedcio?","Aprova\xe7\xe3o, nomea\xe7\xe3o, posse com investidura e exerc\xedcio.")
A.clM=x([A.djB,A.djg,A.dlB,A.dk8],y.j)
A.dpn=new B.cC("administrativo",7,"Investidura com a posse","2 min 19 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-7.mp3",A.clM,"A investidura em cargo p\xfablico ocorre com a posse.")
A.diH=new E.ar("Quais s\xe3o as sete formas de provimento?","Nomea\xe7\xe3o, promo\xe7\xe3o, readapta\xe7\xe3o, revers\xe3o, aproveitamento, reintegra\xe7\xe3o e recondu\xe7\xe3o.")
A.dhc=new E.ar("O que \xe9 reintegra\xe7\xe3o?","O retorno do servidor demitido quando a demiss\xe3o \xe9 anulada, com ressarcimento das vantagens.")
A.diF=new E.ar("O que \xe9 readapta\xe7\xe3o?","A coloca\xe7\xe3o do servidor com limita\xe7\xe3o f\xedsica ou mental em cargo compat\xedvel com sua condi\xe7\xe3o.")
A.dkC=new E.ar("O que \xe9 recondu\xe7\xe3o?","O retorno do servidor est\xe1vel ao cargo anteriormente ocupado, nas hip\xf3teses da lei.")
A.c8c=x([A.diH,A.dhc,A.diF,A.dkC],y.j)
A.doZ=new B.cC("administrativo",8,"Formas de provimento","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-8.mp3",A.c8c,"Sete formas de provimento: nomea\xe7\xe3o, promo\xe7\xe3o, readapta\xe7\xe3o, revers\xe3o, aproveitamento, reintegra\xe7\xe3o e recondu\xe7\xe3o.")
A.dim=new E.ar("Quais s\xe3o os dois tipos de nomea\xe7\xe3o do artigo nono?","Em car\xe1ter efetivo e em comiss\xe3o, inclusive na condi\xe7\xe3o de interino.")
A.dgf=new E.ar("Cargo efetivo exige o qu\xea?","Concurso p\xfablico de provas ou de provas e t\xedtulos.")
A.dkr=new E.ar("Cargo em comiss\xe3o \xe9 de que natureza?","De confian\xe7a, com livre nomea\xe7\xe3o e livre exonera\xe7\xe3o, para dire\xe7\xe3o, chefia e assessoramento.")
A.dke=new E.ar("O que o servidor efetivo adquire ap\xf3s o est\xe1gio probat\xf3rio?","Estabilidade, ap\xf3s avalia\xe7\xe3o de desempenho.")
A.cdP=x([A.dim,A.dgf,A.dkr,A.dke],y.j)
A.dpM=new B.cC("administrativo",9,"Nomea\xe7\xe3o para cargo efetivo e em comiss\xe3o","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-9.mp3",A.cdP,"Nomea\xe7\xe3o efetiva vem de concurso; nomea\xe7\xe3o em comiss\xe3o \xe9 cargo de confian\xe7a, livre nomea\xe7\xe3o e exonera\xe7\xe3o.")
A.dlz=new E.ar("A nomea\xe7\xe3o para cargo efetivo depende de qu\xea?","De pr\xe9via habilita\xe7\xe3o em concurso p\xfablico de provas ou de provas e t\xedtulos.")
A.djV=new E.ar("Qual \xe9 a validade do concurso?","At\xe9 dois anos, prorrog\xe1vel uma \xfanica vez por igual per\xedodo.")
A.dgT=new E.ar("Pode abrir novo concurso com aprovados aguardando?","N\xe3o, enquanto houver aprovado em concurso anterior com validade n\xe3o expirada.")
A.dhd=new E.ar("Qual \xe9 a reserva de vagas para pessoas com defici\xeancia?","At\xe9 vinte por cento das vagas oferecidas no edital.")
A.c7P=x([A.dlz,A.djV,A.dgT,A.dhd],y.j)
A.dpY=new B.cC("administrativo",10,"Concurso p\xfablico, validade e reserva de vagas","2 min 21 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-10.mp3",A.c7P,"Cargo efetivo exige concurso, respeitando classifica\xe7\xe3o, validade de at\xe9 dois anos prorrog\xe1vel uma vez e reserva de vagas.")
A.dmo=new E.ar("Qual \xe9 a regra central do artigo primeiro?","O processo civil segue a Constitui\xe7\xe3o e o C\xf3digo.")
A.dlV=new E.ar("O que significa ordenar e disciplinar o processo?","As etapas e os atos do processo devem respeitar direitos fundamentais.")
A.djW=new E.ar("Como o juiz deve interpretar uma regra com mais de uma leitura poss\xedvel?","Quando uma regra admite mais de uma leitura, vale a leitura compat\xedvel com a Constitui\xe7\xe3o.")
A.dkL=new E.ar("Qual exemplo mostra essa prote\xe7\xe3o na pr\xe1tica?","Uma cobran\xe7a n\xe3o pode atropelar o direito de defesa de quem \xe9 cobrado.")
A.cQ4=x([A.dmo,A.dlV,A.djW,A.dkL],y.j)
A.dpR=new B.cC("processo-civil",1,"A Constitui\xe7\xe3o manda no processo civil","2 min 22 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-1.mp3",A.cQ4,"O artigo primeiro manda organizar, disciplinar e interpretar o processo civil conforme os valores e as normas fundamentais da Constitui\xe7\xe3o, sem abandonar as regras do pr\xf3prio C\xf3digo de Processo Civil.")
A.dih=new E.ar("Quem come\xe7a o processo civil?","Quem tem interesse provoca o Judici\xe1rio.")
A.di2=new E.ar("Quem faz o processo andar depois do in\xedcio?","Depois do in\xedcio, o juiz faz o processo caminhar.")
A.dkS=new E.ar("Existem exce\xe7\xf5es a essa regra?","A lei pode prever situa\xe7\xf5es diferentes.")
A.dge=new E.ar("Como isso aparece em uma cobran\xe7a de aluguel?","A pessoa entra com a a\xe7\xe3o e o juiz determina os atos seguintes.")
A.cuD=x([A.dih,A.di2,A.dkS,A.dge],y.j)
A.dpd=new B.cC("processo-civil",2,"Quem come\xe7a o processo e quem faz ele andar","2 min 23 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-2.mp3",A.cuD,"O processo civil come\xe7a por iniciativa da parte interessada e depois se desenvolve por impulso oficial, salvo as exce\xe7\xf5es previstas em lei.")
A.dkm=new E.ar("Amea\xe7a ou les\xe3o a direito pode ficar fora do Judici\xe1rio?","Amea\xe7a ou les\xe3o a direito pode ser levada ao juiz.")
A.dhy=new E.ar("A arbitragem \xe9 permitida?","\xc9 permitida na forma da lei.")
A.dlw=new E.ar("O Estado deve promover solu\xe7\xe3o consensual?","O Estado deve promov\xea-la sempre que poss\xedvel.")
A.djd=new E.ar("Quem deve estimular concilia\xe7\xe3o e media\xe7\xe3o?","Ju\xedzes, advogados, defensores e Minist\xe9rio P\xfablico.")
A.cDH=x([A.dkm,A.dhy,A.dlw,A.djd],y.j)
A.dq5=new B.cC("processo-civil",3,"Nenhum direito fica sem porta no Judici\xe1rio","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-3.mp3",A.cDH,"Amea\xe7a ou les\xe3o a direito n\xe3o pode ser exclu\xedda da aprecia\xe7\xe3o do Judici\xe1rio, e o artigo tamb\xe9m estimula arbitragem, concilia\xe7\xe3o, media\xe7\xe3o e outros meios consensuais.")
A.dgs=new E.ar("O que \xe9 prazo razo\xe1vel no processo?","O processo n\xe3o pode demorar sem justificativa.")
A.dh_=new E.ar("O que significa solu\xe7\xe3o integral do m\xe9rito?","O juiz deve enfrentar o m\xe9rito do conflito.")
A.dlk=new E.ar("O que \xe9 atividade satisfativa?","O resultado precisa produzir efeito pr\xe1tico.")
A.dko=new E.ar("Qual exemplo mostra resultado de verdade?","Ganhar a cobran\xe7a e conseguir receber o valor.")
A.c5V=x([A.dgs,A.dh_,A.dlk,A.dko],y.j)
A.dpK=new B.cC("processo-civil",4,"Decis\xe3o em prazo razo\xe1vel e resultado de verdade","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-4.mp3",A.c5V,"As partes t\xeam direito a obter, em prazo razo\xe1vel, a solu\xe7\xe3o integral do m\xe9rito, incluindo a atividade que torna o resultado efetivo na vida real.")
A.dgr=new E.ar("Quem deve agir com boa f\xe9 no processo?","Todos que participam do processo.")
A.dl9=new E.ar("O que significa boa f\xe9 aqui?","Lealdade, honestidade e coer\xeancia.")
A.dgL=new E.ar("O que a boa f\xe9 pro\xedbe?","Mentira, manobra desleal e abuso de direito processual.")
A.dhD=new E.ar("Qual exemplo fere a boa f\xe9?","N\xe3o esconder documento decisivo nem inventar fato.")
A.cGI=x([A.dgr,A.dl9,A.dgL,A.dhD],y.j)
A.dpQ=new B.cC("processo-civil",5,"Boa f\xe9 para todo mundo no processo","2 min 22 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-5.mp3",A.cGI,"Toda pessoa que participa do processo, de qualquer forma, deve se comportar de acordo com a boa f\xe9, com lealdade, honestidade e respeito \xe0s regras.")
A.dm3=new E.ar("Quem tem dever de cooperar no processo?","Vale para todos os sujeitos do processo.")
A.dgB=new E.ar("Qual \xe9 o objetivo da coopera\xe7\xe3o?","Decis\xe3o de m\xe9rito justa e efetiva.")
A.dlv=new E.ar("A coopera\xe7\xe3o ajuda no tempo do processo?","A coopera\xe7\xe3o tamb\xe9m ajuda no prazo razo\xe1vel.")
A.dmj=new E.ar("Como cooperar na pr\xe1tica?","Entregar documentos e esclarecer pontos confusos.")
A.cEh=x([A.dm3,A.dgB,A.dlv,A.dmj],y.j)
A.dpr=new B.cC("processo-civil",6,"Coopera\xe7\xe3o para uma decis\xe3o justa e efetiva","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-6.mp3",A.cEh,"Todos os sujeitos do processo devem cooperar entre si para obter, em tempo razo\xe1vel, uma decis\xe3o de m\xe9rito justa e efetiva.")
A.dlo=new E.ar("O que \xe9 paridade de tratamento?","Tratamento equilibrado entre as partes.")
A.dhg=new E.ar("Em quais pontos a paridade deve valer?","Direitos, defesa, \xf4nus, deveres e san\xe7\xf5es.")
A.dkU=new E.ar("O que \xe9 contradit\xf3rio efetivo?","Chance real de falar e influenciar a decis\xe3o.")
A.diU=new E.ar("Qual \xe9 o papel do juiz nessa garantia?","Zelar para que o equil\xedbrio aconte\xe7a.")
A.c57=x([A.dlo,A.dhg,A.dkU,A.diU],y.j)
A.dpI=new B.cC("processo-civil",7,"Tratamento igual para os dois lados","2 min 23 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-7.mp3",A.c57,"As partes t\xeam paridade de tratamento em direitos, defesa, \xf4nus, deveres e san\xe7\xf5es, e o juiz deve zelar pelo contradit\xf3rio efetivo.")
A.dhp=new E.ar("O que s\xe3o fins sociais na decis\xe3o judicial?","A decis\xe3o deve servir \xe0 sociedade.")
A.diu=new E.ar("Por que o bem comum importa?","O interesse coletivo entra na aplica\xe7\xe3o da lei.")
A.dk4=new E.ar("Como a dignidade humana deve ser tratada?","Deve ser resguardada e promovida.")
A.diz=new E.ar("Quais crit\xe9rios o juiz deve observar?","Proporcionalidade, razoabilidade, legalidade, publicidade e efici\xeancia.")
A.cg5=x([A.dhp,A.diu,A.dk4,A.diz],y.j)
A.dpA=new B.cC("processo-civil",8,"O juiz decide olhando para a sociedade e para a dignidade","2 min 30 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-8.mp3",A.cg5,"Ao aplicar o ordenamento jur\xeddico, o juiz deve atender aos fins sociais e ao bem comum, proteger a dignidade humana e observar proporcionalidade, razoabilidade, legalidade, publicidade e efici\xeancia.")
A.dhC=new E.ar("Qual \xe9 a regra geral sobre ouvir a parte?","Ouvir antes de decidir contra algu\xe9m.")
A.dlr=new E.ar("Qual \xe9 a exce\xe7\xe3o de urg\xeancia?","Tutela provis\xf3ria de urg\xeancia.")
A.dht=new E.ar("Quais hip\xf3teses de tutela da evid\xeancia s\xe3o exce\xe7\xe3o?","Hip\xf3teses dos incisos dois e tr\xeas do artigo trezentos e onze.")
A.dkp=new E.ar("Qual \xe9 a outra exce\xe7\xe3o prevista?","Decis\xe3o prevista no artigo setecentos e um.")
A.c8A=x([A.dhC,A.dlr,A.dht,A.dkp],y.j)
A.dpX=new B.cC("processo-civil",9,"Ningu\xe9m perde sem ser ouvido antes","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-9.mp3",A.c8A,"Em regra, n\xe3o se profere decis\xe3o contra uma parte sem que ela seja previamente ouvida, com exce\xe7\xf5es legais para tutela de urg\xeancia, certas hip\xf3teses de tutela da evid\xeancia e a decis\xe3o do artigo setecentos e um.")
A.din=new E.ar("O que o artigo d\xe9cimo pro\xedbe?","Decis\xe3o surpresa sobre o fundamento.")
A.djA=new E.ar("A regra vale em quais graus de jurisdi\xe7\xe3o?","Primeira inst\xe2ncia e tribunais.")
A.djY=new E.ar("Vale mesmo em mat\xe9ria de of\xedcio?","A parte deve poder se manifestar.")
A.djG=new E.ar("Qual exemplo mostra a regra funcionando?","Juiz percebe prescri\xe7\xe3o e abre prazo para debate.")
A.cA2=x([A.din,A.djA,A.djY,A.djG],y.j)
A.dp4=new B.cC("processo-civil",10,"Nada de decis\xe3o surpresa sobre o fundamento","2 min 18 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-10.mp3",A.cA2,"O juiz n\xe3o pode decidir com base em fundamento sobre o qual as partes n\xe3o tiveram oportunidade de se manifestar, mesmo em mat\xe9ria que ele deva conhecer de of\xedcio.")
A.diR=new E.ar("Qual \xe9 a regra geral do artigo primeiro?","O C\xf3digo vale em todo o territ\xf3rio brasileiro.")
A.dlm=new E.ar("Quais tratados e regras s\xe3o ressalvados?","Tratados e regras de direito internacional.")
A.dir=new E.ar("O que s\xe3o as prerrogativas constitucionais citadas?","Presidente, ministros e ministros do Supremo em situa\xe7\xf5es constitucionais.")
A.dgH=new E.ar("Quais processos especiais o texto menciona?","Processos da Justi\xe7a Militar e hip\xf3teses especiais do texto.")
A.cPQ=x([A.diR,A.dlm,A.dir,A.dgH],y.j)
A.dp1=new B.cC("processo-penal",1,"Onde vale o C\xf3digo de Processo Penal","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-1.mp3",A.cPQ,"O processo penal \xe9 regido pelo C\xf3digo de Processo Penal em todo o territ\xf3rio brasileiro, com ressalvas para tratados, prerrogativas constitucionais, Justi\xe7a Militar e processos especiais indicados no texto.")
A.dh2=new E.ar("Quando a lei processual penal nova come\xe7a a valer?","A lei processual nova vale desde logo.")
A.dgJ=new E.ar("Os atos feitos sob a lei anterior continuam v\xe1lidos?","Continuam v\xe1lidos se foram feitos sob a lei antiga.")
A.di0=new E.ar("Qual \xe9 a ideia central do artigo?","N\xe3o refazer o passado s\xf3 porque a regra mudou.")
A.dgY=new E.ar("Como isso aparece em uma audi\xeancia futura?","Nova regra de audi\xeancia vale para audi\xeancias futuras.")
A.c80=x([A.dh2,A.dgJ,A.di0,A.dgY],y.j)
A.dps=new B.cC("processo-penal",2,"Lei processual nova vale desde logo","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-2.mp3",A.c80,"A lei processual penal se aplica desde logo aos atos futuros, sem prejudicar a validade dos atos j\xe1 realizados sob a lei anterior.")
A.dg6=new E.ar("O que \xe9 interpreta\xe7\xe3o extensiva?","Ampliar o alcance da regra dentro do seu sentido.")
A.diL=new E.ar("O que \xe9 aplica\xe7\xe3o anal\xf3gica?","Aplicar solu\xe7\xe3o de caso parecido a situa\xe7\xe3o sem regra pr\xf3pria.")
A.diT=new E.ar("Para que servem os princ\xedpios gerais de direito?","Ajudam a completar o sistema jur\xeddico.")
A.dh0=new E.ar("Qual \xe9 o limite dessas ferramentas?","N\xe3o criar crime nem pena por analogia prejudicial.")
A.clX=x([A.dg6,A.diL,A.diT,A.dh0],y.j)
A.dqj=new B.cC("processo-penal",3,"Quando a lei processual n\xe3o traz a resposta pronta","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-3.mp3",A.clX,"A lei processual penal admite interpreta\xe7\xe3o extensiva, aplica\xe7\xe3o anal\xf3gica e suplemento dos princ\xedpios gerais de direito para preencher lacunas e resolver d\xfavidas.")
A.dkK=new E.ar("Quem exerce a pol\xedcia judici\xe1ria?","Autoridades policiais em suas circunscri\xe7\xf5es.")
A.djs=new E.ar("Qual \xe9 a finalidade da pol\xedcia judici\xe1ria?","Apurar infra\xe7\xf5es penais e autoria.")
A.dl_=new E.ar("O que \xe9 circunscri\xe7\xe3o?","\xc1rea territorial de atua\xe7\xe3o da autoridade.")
A.djO=new E.ar("Autoridades administrativas podem ter fun\xe7\xe3o semelhante?","Autoridades administrativas podem ter fun\xe7\xe3o semelhante por lei.")
A.cIb=x([A.dkK,A.djs,A.dl_,A.djO],y.j)
A.dp5=new B.cC("processo-penal",4,"Pol\xedcia judici\xe1ria apura o fato e a autoria","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-4.mp3",A.cIb,"A pol\xedcia judici\xe1ria \xe9 exercida pelas autoridades policiais em suas circunscri\xe7\xf5es e tem por fim apurar infra\xe7\xf5es penais e sua autoria, sem excluir autoridades administrativas com a mesma fun\xe7\xe3o por lei.")
A.dif=new E.ar("Quando o inqu\xe9rito come\xe7a de of\xedcio?","A pr\xf3pria autoridade policial inicia nos crimes de a\xe7\xe3o p\xfablica.")
A.dgN=new E.ar("Quem pode requisitar ou requerer o inqu\xe9rito?","Juiz, Minist\xe9rio P\xfablico, ofendido ou representante.")
A.dhZ=new E.ar("Sem representa\xe7\xe3o, o inqu\xe9rito pode come\xe7ar?","Sem ela, certos inqu\xe9ritos n\xe3o come\xe7am.")
A.dgP=new E.ar("Como fica o crime de a\xe7\xe3o privada?","S\xf3 a requerimento de quem pode intent\xe1-la.")
A.cg4=x([A.dif,A.dgN,A.dhZ,A.dgP],y.j)
A.dpq=new B.cC("processo-penal",5,"Como o inqu\xe9rito policial come\xe7a","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-5.mp3",A.cg4,"Nos crimes de a\xe7\xe3o p\xfablica, o inqu\xe9rito pode come\xe7ar de of\xedcio, por requisi\xe7\xe3o judicial ou do Minist\xe9rio P\xfablico, ou a requerimento do ofendido ou de seu representante, com regras especiais para representa\xe7\xe3o e a\xe7\xe3o privada.")
A.dmn=new E.ar("O que fazer com o local do fato?","Preservar estado e conserva\xe7\xe3o at\xe9 os peritos.")
A.dib=new E.ar("Como tratar objetos e provas?","Apreender objetos e colher elementos de esclarecimento.")
A.diJ=new E.ar("Quem deve ser ouvido no in\xedcio?","Ouvir ofendido e indiciado com as garantias aplic\xe1veis.")
A.dlO=new E.ar("O que mais deve ser apurado sobre o indiciado e seus filhos?","Antecedentes, vida pregressa e informa\xe7\xf5es sobre filhos da pessoa presa.")
A.csw=x([A.dmn,A.dib,A.diJ,A.dlO],y.j)
A.dpC=new B.cC("processo-penal",6,"Primeiros cuidados da pol\xedcia ao saber do crime","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-6.mp3",A.csw,"Ao saber da infra\xe7\xe3o penal, a autoridade policial deve preservar o local, apreender objetos ligados ao fato ap\xf3s libera\xe7\xe3o pericial, colher provas, ouvir envolvidos e adotar as demais provid\xeancias listadas no artigo.")
A.dhh=new E.ar("Para que serve a reprodu\xe7\xe3o simulada?","Testar se o fato poderia ocorrer daquele modo.")
A.dgF=new E.ar("Quem pode realiz\xe1-la?","A autoridade policial.")
A.dmg=new E.ar("Qual \xe9 o limite expresso no artigo?","N\xe3o contrariar moralidade nem ordem p\xfablica.")
A.dgG=new E.ar("Qual exemplo mostra sua utilidade?","Simular trajeto, tempo e campo de vis\xe3o.")
A.cE9=x([A.dhh,A.dgF,A.dmg,A.dgG],y.j)
A.doO=new B.cC("processo-penal",7,"Reprodu\xe7\xe3o simulada dos fatos","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-7.mp3",A.cE9,"Para verificar se a infra\xe7\xe3o poderia ter sido praticada de determinado modo, a autoridade policial pode fazer a reprodu\xe7\xe3o simulada dos fatos, desde que n\xe3o contrarie a moralidade ou a ordem p\xfablica.")
A.dlL=new E.ar("Qual \xe9 a situa\xe7\xe3o tratada no artigo oitavo?","Pris\xe3o em flagrante.")
A.dm5=new E.ar("O que o artigo manda observar?","Observar o cap\xedtulo espec\xedfico do C\xf3digo.")
A.dk9=new E.ar("Para que servem essas regras pr\xf3prias?","Aplicar hip\xf3teses, formalidades e garantias pr\xf3prias.")
A.djH=new E.ar("Como isso aparece em uma deten\xe7\xe3o ap\xf3s furto?","Pessoa detida logo ap\xf3s o fato \xe9 levada \xe0 autoridade policial.")
A.c0v=x([A.dlL,A.dm5,A.dk9,A.djH],y.j)
A.dpS=new B.cC("processo-penal",8,"Pris\xe3o em flagrante segue regras pr\xf3prias","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-8.mp3",A.c0v,"Havendo pris\xe3o em flagrante, deve ser observado o cap\xedtulo do C\xf3digo que trata especificamente dessa pris\xe3o, com suas hip\xf3teses, formalidades e garantias.")
A.dkd=new E.ar("Como as pe\xe7as do inqu\xe9rito devem ficar?","As pe\xe7as do inqu\xe9rito ficam reunidas.")
A.dlg=new E.ar("Por que reduzir os atos a escrito?","Registro formal dos atos.")
A.dgQ=new E.ar("Para que serve a rubrica da autoridade?","A autoridade rubrica as pe\xe7as datilografadas.")
A.djU=new E.ar("Qual \xe9 a finalidade dessa organiza\xe7\xe3o?","Organiza\xe7\xe3o, controle e confiabilidade.")
A.cPN=x([A.dkd,A.dlg,A.dgQ,A.djU],y.j)
A.dqi=new B.cC("processo-penal",9,"Inqu\xe9rito organizado em um s\xf3 processado","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-9.mp3",A.cPN,"Todas as pe\xe7as do inqu\xe9rito policial devem ficar reunidas em um s\xf3 processado, reduzidas a escrito ou datilografadas e, nesse caso, rubricadas pela autoridade.")
A.dgy=new E.ar("Qual \xe9 o prazo do inqu\xe9rito com indiciado preso?","Prazo de dez dias.")
A.diE=new E.ar("Qual \xe9 o prazo com indiciado solto?","Prazo de trinta dias, com ou sem fian\xe7a.")
A.dhf=new E.ar("O que acontece no relat\xf3rio final?","A autoridade relata o apurado e envia ao juiz.")
A.dgD=new E.ar("E se o fato for dif\xedcil e o indiciado estiver solto?","Com indiciado solto, pode pedir devolu\xe7\xe3o para novas dilig\xeancias.")
A.cEt=x([A.dgy,A.diE,A.dhf,A.dgD],y.j)
A.dpy=new B.cC("processo-penal",10,"Prazos para terminar o inqu\xe9rito","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-10.mp3",A.cEt,"O inqu\xe9rito deve terminar em dez dias se o indiciado estiver preso em flagrante ou preventivamente, e em trinta dias se estiver solto, com relat\xf3rio final e possibilidade de novas dilig\xeancias quando o fato for dif\xedcil e o indiciado estiver solto.")
A.dgA=new E.ar("Para que serve a CLT?","Re\xfane as regras das rela\xe7\xf5es individuais e coletivas de trabalho.")
A.dlM=new E.ar("Rela\xe7\xf5es individuais s\xe3o o qu\xea?","As rela\xe7\xf5es entre um empregado e o seu empregador.")
A.dit=new E.ar("Rela\xe7\xf5es coletivas envolvem quem?","Grupos, como sindicatos e categorias de trabalhadores.")
A.dgR=new E.ar("Onde procurar a regra do trabalho?","Primeiro na CLT, o conjunto central dessas normas.")
A.cJV=x([A.dgA,A.dlM,A.dit,A.dgR],y.j)
A.dqd=new B.cC("trabalho",1,"O que \xe9 a CLT","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-1.mp3",A.cJV,"A CLT concentra as regras do trabalho no Brasil, para o empregado sozinho e para os trabalhadores em grupo.")
A.dkE=new E.ar("Quem \xe9 empregador?","A empresa que assume os riscos, admite, assalaria e dirige o trabalho pessoal.")
A.djR=new E.ar("Quem arca com o preju\xedzo do neg\xf3cio?","A empresa, nunca o empregado.")
A.diy=new E.ar("Quem se equipara a empregador?","Profissionais liberais e entidades sem fins lucrativos que contratam empregados.")
A.dg9=new E.ar("Mesmos s\xf3cios formam grupo de empresas?","N\xe3o sozinho. \xc9 preciso interesse integrado, comunh\xe3o de interesses e atua\xe7\xe3o conjunta.")
A.cIT=x([A.dkE,A.djR,A.diy,A.dg9],y.j)
A.dpf=new B.cC("trabalho",2,"Quem \xe9 o empregador","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-2.mp3",A.cIT,"Empregador \xe9 quem assume o risco, contrata, paga e comanda o trabalho.")
A.dh1=new E.ar("Quem \xe9 empregado?","Pessoa f\xedsica que presta servi\xe7o n\xe3o eventual, sob depend\xeancia e mediante sal\xe1rio.")
A.dg7=new E.ar("Empresa pode ser empregada?","N\xe3o. Empregado \xe9 sempre pessoa f\xedsica.")
A.dk5=new E.ar("O que \xe9 servi\xe7o n\xe3o eventual?","Trabalho cont\xednuo e regular, n\xe3o um bico isolado.")
A.djp=new E.ar("Trabalho manual vale menos?","N\xe3o. N\xe3o h\xe1 distin\xe7\xe3o entre trabalho intelectual, t\xe9cnico ou manual.")
A.cg8=x([A.dh1,A.dg7,A.dk5,A.djp],y.j)
A.dpu=new B.cC("trabalho",3,"Quem \xe9 o empregado","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-3.mp3",A.cg8,"Empregado \xe9 pessoa f\xedsica, com trabalho cont\xednuo, subordina\xe7\xe3o e sal\xe1rio.")
A.dgS=new E.ar("O que conta como servi\xe7o efetivo?","O per\xedodo \xe0 disposi\xe7\xe3o do empregador, executando ou aguardando ordens.")
A.di6=new E.ar("Esperar ordem conta?","Sim, porque o empregado n\xe3o est\xe1 livre nesse tempo.")
A.dkB=new E.ar("Existe exce\xe7\xe3o?","Sim, quando regra especial disser expressamente o contr\xe1rio.")
A.dlN=new E.ar("A empresa pode decidir sozinha?","N\xe3o. \xc9 preciso disposi\xe7\xe3o expressa na lei.")
A.cj3=x([A.dgS,A.di6,A.dkB,A.dlN],y.j)
A.dpw=new B.cC("trabalho",4,"Tempo de servi\xe7o efetivo","2 min 19 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-4.mp3",A.cj3,"Tempo \xe0 disposi\xe7\xe3o do empregador \xe9 tempo de servi\xe7o, mesmo aguardando ordens.")
A.dl2=new E.ar("Trabalho de igual valor pede o qu\xea?","Sal\xe1rio igual, sem distin\xe7\xe3o de sexo.")
A.dkj=new E.ar("O que define o sal\xe1rio?","O valor do trabalho, e n\xe3o quem o realiza.")
A.dkY=new E.ar("Igual valor \xe9 s\xf3 cargo id\xeantico?","N\xe3o. Olha-se a realidade do trabalho, a responsabilidade e a entrega.")
A.diM=new E.ar("Diferen\xe7a sem justificativa vale?","N\xe3o. Deve ser corrigida, com cobran\xe7a dos atrasados.")
A.cML=x([A.dl2,A.dkj,A.dkY,A.diM],y.j)
A.dph=new B.cC("trabalho",5,"Sal\xe1rio igual para trabalho igual","2 min 21 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-5.mp3",A.cML,"Sal\xe1rio se mede pelo valor do trabalho, nunca pelo sexo de quem trabalha.")
A.dlI=new E.ar("Trabalhar em casa muda os direitos?","N\xe3o, havendo rela\xe7\xe3o de emprego os direitos s\xe3o os mesmos.")
A.div=new E.ar("O que define o emprego?","Trabalho cont\xednuo, subordina\xe7\xe3o e sal\xe1rio, e n\xe3o o endere\xe7o.")
A.dhv=new E.ar("Ordem por aplicativo conta?","Sim. Meios telem\xe1ticos equivalem ao comando pessoal e direto.")
A.djX=new E.ar("Controle por sistema \xe9 subordina\xe7\xe3o?","Sim, do mesmo jeito que o chefe presente na sala.")
A.bZu=x([A.dlI,A.div,A.dhv,A.djX],y.j)
A.dpo=new B.cC("trabalho",6,"Trabalho em casa","2 min 26 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-6.mp3",A.bZu,"O lugar do trabalho n\xe3o muda o direito. Em casa ou na empresa, o v\xednculo \xe9 o mesmo.")
A.dma=new E.ar("A CLT vale para todos?","N\xe3o. Dom\xe9sticos, rurais e funcion\xe1rios p\xfablicos ficam fora, em regra.")
A.dhA=new E.ar("Quem \xe9 empregado dom\xe9stico?","Quem presta servi\xe7o n\xe3o econ\xf4mico a pessoa ou fam\xedlia, na resid\xeancia.")
A.dl0=new E.ar("Quem \xe9 trabalhador rural?","Quem exerce fun\xe7\xe3o ligada \xe0 agricultura e \xe0 pecu\xe1ria, sem car\xe1ter industrial ou comercial.")
A.dj3=new E.ar("Esses grupos est\xe3o desprotegidos?","N\xe3o. Seguem leis e regimes pr\xf3prios.")
A.csv=x([A.dma,A.dhA,A.dl0,A.dj3],y.j)
A.dpE=new B.cC("trabalho",7,"Quem fica fora da CLT","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-7.mp3",A.csv,"Dom\xe9sticos, rurais e servidores p\xfablicos t\xeam regimes pr\xf3prios, fora da CLT.")
A.dk3=new E.ar("Sem regra para o caso, decide como?","Por jurisprud\xeancia, analogia, equidade, princ\xedpios, usos e costumes e direito comparado.")
A.diw=new E.ar("O que \xe9 jurisprud\xeancia?","O conjunto de decis\xf5es dos tribunais em casos parecidos.")
A.dlU=new E.ar("O que \xe9 analogia?","Aplicar ao caso novo a solu\xe7\xe3o de caso semelhante j\xe1 regulado.")
A.djv=new E.ar("Qual \xe9 o limite da decis\xe3o?","Nenhum interesse particular ou de classe prevalece sobre o interesse p\xfablico.")
A.cr_=x([A.dk3,A.diw,A.dlU,A.djv],y.j)
A.dqe=new B.cC("trabalho",8,"Quando falta regra na lei","2 min 30 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-8.mp3",A.cr_,"Faltando lei, o juiz usa decis\xf5es anteriores, semelhan\xe7as, equidade e princ\xedpios, protegendo o interesse p\xfablico.")
A.dkT=new E.ar("Acordo para fugir da CLT vale?","N\xe3o. \xc9 nulo de pleno direito.")
A.dhO=new E.ar("Quais atos s\xe3o nulos?","Os praticados para desvirtuar, impedir ou fraudar a CLT.")
A.dld=new E.ar("Nulo de pleno direito significa o qu\xea?","N\xe3o vale, como se nunca tivesse existido, de forma autom\xe1tica.")
A.djl=new E.ar("O que vence, papel ou realidade?","A realidade dos fatos da rela\xe7\xe3o de trabalho.")
A.cvs=x([A.dkT,A.dhO,A.dld,A.djl],y.j)
A.dqn=new B.cC("trabalho",9,"Fraude \xe0 CLT \xe9 nula","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-9.mp3",A.cvs,"Truque para fugir da CLT n\xe3o vale. A realidade do trabalho fala mais alto que o papel.")
A.dhl=new E.ar("Empresa mudou de dono, e os direitos?","Continuam. Altera\xe7\xe3o na estrutura jur\xeddica n\xe3o afeta direitos adquiridos.")
A.dgp=new E.ar("O que \xe9 estrutura jur\xeddica?","A forma legal da empresa, s\xf3cios, tipo de sociedade e nome registrado.")
A.dix=new E.ar("O tempo de servi\xe7o zera?","N\xe3o. O contrato continua e o tempo segue contando.")
A.dki=new E.ar("Quem assume as obriga\xe7\xf5es?","O novo respons\xe1vel pela empresa.")
A.cCs=x([A.dhl,A.dgp,A.dix,A.dki],y.j)
A.doS=new B.cC("trabalho",10,"Mudan\xe7a na empresa","2 min 21 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-10.mp3",A.cCs,"A empresa pode mudar de dono e de forma. Os direitos j\xe1 adquiridos n\xe3o mudam junto.")
A.dhw=new E.ar("Para que serve o CTN?","Regula o sistema tribut\xe1rio e traz as normas gerais do direito tribut\xe1rio.")
A.dkf=new E.ar("Vale para quais entes?","Uni\xe3o, estados, Distrito Federal e munic\xedpios.")
A.djF=new E.ar("O CTN cria cada imposto?","N\xe3o. Ele traz as regras gerais de funcionamento do sistema.")
A.dh4=new E.ar("Qual \xe9 o fundamento dele?","A Constitui\xe7\xe3o Federal.")
A.cla=x([A.dhw,A.dkf,A.djF,A.dh4],y.j)
A.dpL=new B.cC("tributario",1,"Para que serve o CTN","2 min 23 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-1.mp3",A.cla,"O CTN \xe9 a lei geral que organiza o sistema tribut\xe1rio brasileiro para todos os entes.")
A.dkA=new E.ar("O que rege o sistema tribut\xe1rio?","Constitui\xe7\xe3o, leis complementares, resolu\xe7\xf5es do Senado e leis de cada ente.")
A.dkk=new E.ar("Quem desenha o mapa dos tributos?","A Constitui\xe7\xe3o, definindo a compet\xeancia de cada ente.")
A.dlW=new E.ar("Cada ente legisla onde?","S\xf3 dentro dos limites da sua compet\xeancia.")
A.diQ=new E.ar("Munic\xedpio pode criar imposto estadual?","N\xe3o. Seria invas\xe3o de compet\xeancia e cobran\xe7a inv\xe1lida.")
A.cDv=x([A.dkA,A.dkk,A.dlW,A.diQ],y.j)
A.dqa=new B.cC("tributario",2,"As regras do sistema tribut\xe1rio","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-2.mp3",A.cDv,"O sistema tribut\xe1rio \xe9 uma pir\xe2mide de regras, com a Constitui\xe7\xe3o no topo.")
A.diN=new E.ar("O que \xe9 tributo?","Presta\xe7\xe3o pecuni\xe1ria compuls\xf3ria, criada por lei, que n\xe3o \xe9 san\xe7\xe3o de ato il\xedcito.")
A.dhJ=new E.ar("Compuls\xf3ria significa o qu\xea?","Obrigat\xf3ria. N\xe3o \xe9 escolha nem doa\xe7\xe3o.")
A.dkh=new E.ar("Multa \xe9 tributo?","N\xe3o. Multa \xe9 puni\xe7\xe3o por infra\xe7\xe3o.")
A.dji=new E.ar("Como o tributo \xe9 cobrado?","Por atividade administrativa plenamente vinculada \xe0 lei.")
A.c95=x([A.diN,A.dhJ,A.dkh,A.dji],y.j)
A.dpc=new B.cC("tributario",3,"O que \xe9 tributo","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-3.mp3",A.c95,"Tributo \xe9 pagamento obrigat\xf3rio em dinheiro, criado por lei, sem ser castigo.")
A.djn=new E.ar("O que define a natureza do tributo?","O fato gerador da respectiva obriga\xe7\xe3o.")
A.dhR=new E.ar("O nome dado pela lei importa?","N\xe3o. Denomina\xe7\xe3o e caracter\xedsticas formais s\xe3o irrelevantes.")
A.dkP=new E.ar("O destino do dinheiro importa?","N\xe3o. A destina\xe7\xe3o da arrecada\xe7\xe3o tamb\xe9m \xe9 irrelevante.")
A.dj2=new E.ar("O que \xe9 fato gerador?","O acontecimento que faz nascer a obriga\xe7\xe3o de pagar.")
A.cEF=x([A.djn,A.dhR,A.dkP,A.dj2],y.j)
A.dpH=new B.cC("tributario",4,"Natureza do tributo e fato gerador","2 min 19 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-4.mp3",A.cEF,"Em tributo, o nome n\xe3o manda. Quem revela a natureza da cobran\xe7a \xe9 o fato gerador.")
A.dkg=new E.ar("Quais s\xe3o as esp\xe9cies de tributo?","Impostos, taxas e contribui\xe7\xf5es de melhoria.")
A.dkt=new E.ar("Imposto exige servi\xe7o em troca?","N\xe3o. Ele financia a m\xe1quina p\xfablica como um todo.")
A.djE=new E.ar("Taxa \xe9 cobrada por qu\xea?","Por servi\xe7o p\xfablico espec\xedfico ou pelo exerc\xedcio do poder de pol\xedcia.")
A.djL=new E.ar("Contribui\xe7\xe3o de melhoria cobra de quem?","De quem teve o im\xf3vel valorizado por obra p\xfablica.")
A.ctZ=x([A.dkg,A.dkt,A.djE,A.djL],y.j)
A.dpT=new B.cC("tributario",5,"Impostos, taxas e contribui\xe7\xf5es de melhoria","2 min 18 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-5.mp3",A.ctZ,"Imposto financia tudo, taxa paga servi\xe7o ou fiscaliza\xe7\xe3o e contribui\xe7\xe3o de melhoria cobra do valorizado pela obra.")
A.dg4=new E.ar("Compet\xeancia tribut\xe1ria inclui o qu\xea?","A compet\xeancia legislativa plena sobre o tributo atribu\xeddo.")
A.dlS=new E.ar("Plena significa ilimitada?","N\xe3o. Valem os limites da Constitui\xe7\xe3o e das normas gerais.")
A.diA=new E.ar("O ente precisa de autoriza\xe7\xe3o de outro?","N\xe3o. Dentro do seu campo, legisla por inteiro.")
A.dl3=new E.ar("Quais leis limitam estados e munic\xedpios?","Constitui\xe7\xf5es estaduais, leis org\xe2nicas e o pr\xf3prio CTN.")
A.cH2=x([A.dg4,A.dlS,A.diA,A.dl3],y.j)
A.dpz=new B.cC("tributario",6,"Compet\xeancia tribut\xe1ria plena","2 min 30 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-6.mp3",A.cH2,"Quem tem compet\xeancia legisla por completo sobre o seu tributo, dentro da moldura constitucional.")
A.dln=new E.ar("Pode delegar o poder de criar tributo?","N\xe3o. A compet\xeancia tribut\xe1ria \xe9 indeleg\xe1vel.")
A.dis=new E.ar("O que pode ser atribu\xeddo a outro ente?","Arrecadar, fiscalizar e executar atos em mat\xe9ria tribut\xe1ria.")
A.dhK=new E.ar("A atribui\xe7\xe3o pode ser revogada?","Sim, a qualquer tempo, por ato unilateral de quem a conferiu.")
A.diW=new E.ar("Banco que recebe guia \xe9 delega\xe7\xe3o?","N\xe3o. \xc9 s\xf3 tarefa operacional de arrecada\xe7\xe3o.")
A.cbD=x([A.dln,A.dis,A.dhK,A.diW],y.j)
A.doP=new B.cC("tributario",7,"Compet\xeancia n\xe3o se delega","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-7.mp3",A.cbD,"O poder de criar tributo n\xe3o se delega. S\xf3 o trabalho de arrecadar e fiscalizar muda de m\xe3os.")
A.dgX=new E.ar("Ente n\xe3o criou o tributo, outro pode?","N\xe3o. O n\xe3o exerc\xedcio n\xe3o transfere a compet\xeancia.")
A.dkN=new E.ar("A compet\xeancia se perde com o tempo?","N\xe3o. Continua com o ente que a Constitui\xe7\xe3o escolheu.")
A.dk6=new E.ar("Por que essa regra existe?","Para manter o equil\xedbrio da federa\xe7\xe3o e a seguran\xe7a do contribuinte.")
A.djJ=new E.ar("O ente pode criar depois?","Sim, pode exercer a compet\xeancia quando resolver.")
A.crw=x([A.dgX,A.dkN,A.dk6,A.djJ],y.j)
A.doT=new B.cC("tributario",8,"N\xe3o usar a compet\xeancia","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-8.mp3",A.crw,"Compet\xeancia tribut\xe1ria n\xe3o se perde por falta de uso e n\xe3o passa para outro ente.")
A.dlR=new E.ar("Pode criar tributo sem lei?","N\xe3o. \xc9 vedado instituir ou majorar tributo sem lei.")
A.dje=new E.ar("Pode cobrar sobre fato passado?","N\xe3o. Fato anterior \xe0 lei n\xe3o pode ser tributado por ela.")
A.dlh=new E.ar("Um ente cobra imposto do outro?","N\xe3o. Vale a imunidade rec\xedproca entre os entes.")
A.diK=new E.ar("Livro e templo pagam imposto?","N\xe3o. H\xe1 imunidade para templos, livros, jornais, peri\xf3dicos e papel de impress\xe3o.")
A.cKf=x([A.dlR,A.dje,A.dlh,A.diK],y.j)
A.dpP=new B.cC("tributario",9,"Limites ao poder de tributar","2 min 20 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-9.mp3",A.cKf,"O artigo nove re\xfane as cercas do poder de tributar e protege contribuinte, entes, religi\xe3o, educa\xe7\xe3o e cultura.")
A.dkx=new E.ar("Pode tributar para barrar o tr\xe1fego?","N\xe3o. \xc9 vedado limitar o tr\xe1fego de pessoas ou bens por tributos.")
A.dkc=new E.ar("Vale entre estados e munic\xedpios?","Sim, para tributos interestaduais e intermunicipais.")
A.dgI=new E.ar("Qual \xe9 a exce\xe7\xe3o?","O ped\xe1gio pelo uso de vias conservadas pelo poder p\xfablico.")
A.dmk=new E.ar("Por que o ped\xe1gio \xe9 permitido?","Porque paga a conserva\xe7\xe3o da via, e n\xe3o \xe9 barreira de circula\xe7\xe3o.")
A.ckF=x([A.dkx,A.dkc,A.dgI,A.dmk],y.j)
A.dq3=new B.cC("tributario",10,"Tributo n\xe3o pode barrar a circula\xe7\xe3o","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-10.mp3",A.ckF,"Tributo n\xe3o vira barreira entre estados e munic\xedpios. S\xf3 o ped\xe1gio pela via conservada fica fora da proibi\xe7\xe3o.")
A.dj5=new E.ar("O que o artigo primeiro estabelece?","Normas de prote\xe7\xe3o e defesa do consumidor.")
A.dhT=new E.ar("Essas normas s\xe3o de que natureza?","De ordem p\xfablica e de interesse social.")
A.dgl=new E.ar("Um contrato pode afastar essa prote\xe7\xe3o?","N\xe3o, a cl\xe1usula que retira direito do c\xf3digo pode ser inv\xe1lida.")
A.dj4=new E.ar("Por que o interesse \xe9 social?","Porque o problema repetido de muitos consumidores vira problema coletivo.")
A.c1B=x([A.dj5,A.dhT,A.dgl,A.dj4],y.j)
A.dq8=new B.cC("consumidor",1,"Prote\xe7\xe3o do consumidor \xe9 assunto de todos","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-1.mp3",A.c1B,"O C\xf3digo de Defesa do Consumidor protege quem compra por regra de ordem p\xfablica e de interesse social, que contrato nenhum pode afastar.")
A.dkv=new E.ar("Quem \xe9 consumidor?","Quem adquire ou utiliza produto ou servi\xe7o como destinat\xe1rio final.")
A.dhe=new E.ar("Empresa pode ser consumidora?","Sim, pessoa jur\xeddica tamb\xe9m pode ser consumidora.")
A.dm0=new E.ar("Quem usa sem ter comprado \xe9 consumidor?","Sim, a lei fala em adquire ou utiliza.")
A.dh9=new E.ar("A coletividade \xe9 protegida?","Sim, o par\xe1grafo \xfanico equipara a coletividade a consumidor.")
A.cpm=x([A.dkv,A.dhe,A.dm0,A.dh9],y.j)
A.dq_=new B.cC("consumidor",2,"Quem \xe9 consumidor","2 min 23 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-2.mp3",A.cpm,"Consumidor \xe9 pessoa f\xedsica, jur\xeddica ou coletividade que adquire ou utiliza produto ou servi\xe7o como destinat\xe1rio final.")
A.dhk=new E.ar("Quem \xe9 fornecedor?","Quem produz, distribui, comercializa produto ou presta servi\xe7o.")
A.dhz=new E.ar("\xd3rg\xe3o p\xfablico pode ser fornecedor?","Sim, pessoa jur\xeddica p\xfablica tamb\xe9m entra na defini\xe7\xe3o.")
A.dgo=new E.ar("O que \xe9 produto?","Qualquer bem m\xf3vel ou im\xf3vel, material ou imaterial.")
A.dgk=new E.ar("Banco e seguro s\xe3o servi\xe7o?","Sim, inclusive atividades banc\xe1rias, financeiras, de cr\xe9dito e securit\xe1rias.")
A.ceE=x([A.dhk,A.dhz,A.dgo,A.dgk],y.j)
A.dpt=new B.cC("consumidor",3,"Quem \xe9 fornecedor, produto e servi\xe7o","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-3.mp3",A.ceE,"Fornecedor \xe9 toda a cadeia que produz, importa, distribui, vende ou presta servi\xe7o, e produto e servi\xe7o t\xeam defini\xe7\xe3o ampla.")
A.dl6=new E.ar("Qual \xe9 o objetivo da pol\xedtica nacional?","Atender necessidades do consumidor com dignidade, sa\xfade, seguran\xe7a e harmonia.")
A.dkl=new E.ar("Qual \xe9 o primeiro princ\xedpio?","Reconhecer a vulnerabilidade do consumidor no mercado.")
A.dkR=new E.ar("A lei quer guerra com as empresas?","N\xe3o, quer harmoniza\xe7\xe3o de interesses com prote\xe7\xe3o do lado mais fraco.")
A.dlT=new E.ar("Educa\xe7\xe3o do consumidor entra onde?","\xc9 princ\xedpio expresso, junto com informa\xe7\xe3o sobre direitos e deveres.")
A.c2F=x([A.dl6,A.dkl,A.dkR,A.dlT],y.j)
A.dqh=new B.cC("consumidor",4,"A pol\xedtica nacional das rela\xe7\xf5es de consumo","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-4.mp3",A.c2F,"A pol\xedtica nacional protege o consumidor vulner\xe1vel com educa\xe7\xe3o, fiscaliza\xe7\xe3o e harmonia entre quem compra e quem vende.")
A.dja=new E.ar("Quem ajuda o consumidor carente?","A assist\xeancia jur\xeddica integral e gratuita.")
A.dl8=new E.ar("Quem cuida dos casos coletivos?","As promotorias de justi\xe7a de defesa do consumidor.")
A.dku=new E.ar("Onde resolver conflito de menor valor?","Nos juizados especiais de pequenas causas.")
A.dhM=new E.ar("Associa\xe7\xf5es t\xeam papel na lei?","Sim, o poder p\xfablico deve estimular sua cria\xe7\xe3o e desenvolvimento.")
A.cm8=x([A.dja,A.dl8,A.dku,A.dhM],y.j)
A.dq1=new B.cC("consumidor",5,"Os instrumentos de defesa do consumidor","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-5.mp3",A.cm8,"Assist\xeancia gratuita, promotorias, delegacias especializadas, juizados e associa\xe7\xf5es executam a defesa do consumidor.")
A.di8=new E.ar("Qual \xe9 o primeiro direito b\xe1sico?","Prote\xe7\xe3o da vida, da sa\xfade e da seguran\xe7a.")
A.dls=new E.ar("Informa\xe7\xe3o clara \xe9 direito b\xe1sico?","Sim, com quantidade, caracter\xedsticas, qualidade, pre\xe7o e riscos.")
A.dgM=new E.ar("Quando inverte o \xf4nus da prova?","Quando a alega\xe7\xe3o \xe9 veross\xedmil ou o consumidor \xe9 hipossuficiente.")
A.dkw=new E.ar("Dano moral entra na lista?","Sim, preven\xe7\xe3o e repara\xe7\xe3o de danos patrimoniais e morais.")
A.cwb=x([A.di8,A.dls,A.dgM,A.dkw],y.j)
A.dpG=new B.cC("consumidor",6,"Os direitos b\xe1sicos do consumidor","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-6.mp3",A.cwb,"O artigo sexto lista direitos b\xe1sicos como seguran\xe7a, informa\xe7\xe3o clara, prote\xe7\xe3o contra abusos e repara\xe7\xe3o de danos.")
A.dh5=new E.ar("O c\xf3digo exclui outros direitos?","N\xe3o, ele \xe9 piso de prote\xe7\xe3o, n\xe3o teto.")
A.dme=new E.ar("Que outras fontes valem?","Tratados, outras leis, regulamentos, princ\xedpios, analogia, costumes e equidade.")
A.dhH=new E.ar("O que \xe9 responder solidariamente?","Cada respons\xe1vel pode ser cobrado pela repara\xe7\xe3o inteira.")
A.dgm=new E.ar("Quem se acerta depois?","As empresas respons\xe1veis se acertam entre si.")
A.c3E=x([A.dh5,A.dme,A.dhH,A.dgm],y.j)
A.dpm=new B.cC("consumidor",7,"Outros direitos al\xe9m do c\xf3digo","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-7.mp3",A.c3E,"Direitos de outras leis, tratados e princ\xedpios somam ao c\xf3digo, e v\xe1rios autores da ofensa respondem solidariamente.")
A.dhm=new E.ar("Produto pode oferecer risco?","S\xf3 o risco normal e previs\xedvel pela natureza e frui\xe7\xe3o.")
A.dlH=new E.ar("Mesmo com risco normal, o que \xe9 obrigat\xf3rio?","Dar informa\xe7\xf5es necess\xe1rias e adequadas ao consumidor.")
A.dkq=new E.ar("Produto industrial informa como?","Por impressos apropriados que acompanham o produto.")
A.djN=new E.ar("O que a lei pro\xedbe de verdade?","O risco escondido, sem aviso ao consumidor.")
A.cCu=x([A.dhm,A.dlH,A.dkq,A.djN],y.j)
A.dpF=new B.cC("consumidor",8,"Produtos e servi\xe7os n\xe3o podem oferecer risco escondido","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-8.mp3",A.cCu,"Produtos e servi\xe7os n\xe3o podem trazer risco escondido, e risco normal exige informa\xe7\xe3o clara que acompanha o produto.")
A.diD=new E.ar("Produto perigoso pode ser vendido?","Pode, mas com informa\xe7\xe3o ostensiva e adequada sobre o perigo.")
A.dj6=new E.ar("O que \xe9 informa\xe7\xe3o ostensiva?","Aviso bem vis\xedvel, que chama aten\xe7\xe3o de quem pega o produto.")
A.dlj=new E.ar("Avisar \xe9 a \xfanica obriga\xe7\xe3o?","N\xe3o, outras medidas cab\xedveis podem ser exigidas em cada caso.")
A.dgc=new E.ar("Letra mi\xfada no verso basta?","N\xe3o, o aviso precisa ser ostensivo e compreens\xedvel.")
A.cmn=x([A.diD,A.dj6,A.dlj,A.dgc],y.j)
A.dpj=new B.cC("consumidor",9,"Aviso ostensivo para produto perigoso","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-9.mp3",A.cmn,"Produto potencialmente nocivo ou perigoso exige aviso ostensivo e adequado, sem preju\xedzo de outras medidas de prote\xe7\xe3o.")
A.diI=new E.ar("Produto de alto risco pode ser vendido?","N\xe3o, se o fornecedor sabe ou deveria saber do alto grau de perigo.")
A.dgi=new E.ar("E se o perigo aparece depois da venda?","Comunicar imediatamente autoridades e consumidores por an\xfancios.")
A.dkG=new E.ar("Quem paga os an\xfancios do chamamento?","O pr\xf3prio fornecedor, \xe0s suas expensas.")
A.dhS=new E.ar("O governo tamb\xe9m alerta?","Sim, Uni\xe3o, estados, Distrito Federal e munic\xedpios devem informar.")
A.chM=x([A.diI,A.dgi,A.dkG,A.dhS],y.j)
A.dpk=new B.cC("consumidor",10,"Produto de alto risco n\xe3o pode ir ao mercado","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-10.mp3",A.chM,"Produto de alto grau de perigo n\xe3o vai ao mercado, e perigo descoberto depois exige aviso imediato e chamamento.")
A.dm4=new E.ar("Sobre o que disp\xf5e o estatuto?","Sobre a prote\xe7\xe3o integral \xe0 crian\xe7a e ao adolescente.")
A.dkM=new E.ar("O que \xe9 prote\xe7\xe3o integral?","Garantir direitos em todas as \xe1reas da vida, sem peda\xe7os.")
A.dky=new E.ar("Crian\xe7a \xe9 sujeito de direitos?","Sim, \xe9 pessoa completa, n\xe3o apenas algu\xe9m sob ordens dos adultos.")
A.dhB=new E.ar("Quem divide a responsabilidade?","Fam\xedlia, comunidade, sociedade e poder p\xfablico.")
A.cwx=x([A.dm4,A.dkM,A.dky,A.dhB],y.j)
A.dq7=new B.cC("crianca-adolescente",1,"Prote\xe7\xe3o integral da crian\xe7a e do adolescente","2 min 22 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-1.mp3",A.cwx,"O estatuto garante prote\xe7\xe3o integral \xe0 crian\xe7a e ao adolescente, sujeitos de direitos em todas as \xe1reas da vida.")
A.djD=new E.ar("Quem \xe9 crian\xe7a para o estatuto?","A pessoa at\xe9 doze anos de idade incompletos.")
A.dmd=new E.ar("Quem \xe9 adolescente?","A pessoa entre doze e dezoito anos de idade.")
A.djC=new E.ar("Crian\xe7a responde como adolescente?","N\xe3o, para a crian\xe7a aplicam se medidas de prote\xe7\xe3o.")
A.dhG=new E.ar("O estatuto alcan\xe7a maiores de dezoito?","Excepcionalmente, nos casos expressos, at\xe9 vinte e um anos.")
A.cuI=x([A.djD,A.dmd,A.djC,A.dhG],y.j)
A.dpg=new B.cC("crianca-adolescente",2,"Quem \xe9 crian\xe7a e quem \xe9 adolescente","2 min 22 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-2.mp3",A.cuI,"Crian\xe7a tem at\xe9 doze anos incompletos, adolescente vai dos doze aos dezoito, com exce\xe7\xe3o expressa at\xe9 vinte e um.")
A.dmi=new E.ar("Crian\xe7a tem direitos fundamentais?","Sim, todos os inerentes \xe0 pessoa humana.")
A.dhW=new E.ar("A prote\xe7\xe3o integral substitui esses direitos?","N\xe3o, ela se soma, sem preju\xedzo dos direitos fundamentais.")
A.dlt=new E.ar("Que desenvolvimento a lei garante?","F\xedsico, mental, moral, espiritual e social.")
A.diY=new E.ar("Em que condi\xe7\xf5es?","Em condi\xe7\xf5es de liberdade e de dignidade.")
A.cJQ=x([A.dmi,A.dhW,A.dlt,A.diY],y.j)
A.dpB=new B.cC("crianca-adolescente",3,"Todos os direitos fundamentais, sem preju\xedzo da prote\xe7\xe3o integral","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-3.mp3",A.cJQ,"Crian\xe7a e adolescente t\xeam todos os direitos fundamentais, somados \xe0 prote\xe7\xe3o integral para se desenvolver com liberdade e dignidade.")
A.dgC=new E.ar("Quem tem o dever de assegurar os direitos?","Fam\xedlia, comunidade, sociedade em geral e poder p\xfablico.")
A.di7=new E.ar("O que \xe9 prioridade absoluta?","Crian\xe7a e adolescente v\xeam primeiro, com primazia e preced\xeancia.")
A.dkH=new E.ar("A prioridade vale no or\xe7amento?","Sim, destina\xe7\xe3o privilegiada de recursos p\xfablicos para inf\xe2ncia e juventude.")
A.dj9=new E.ar("Quais direitos entram na lista?","Vida, sa\xfade, alimenta\xe7\xe3o, educa\xe7\xe3o, esporte, lazer, cultura, dignidade e conviv\xeancia.")
A.c61=x([A.dgC,A.di7,A.dkH,A.dj9],y.j)
A.dpp=new B.cC("crianca-adolescente",4,"Prioridade absoluta \xe9 dever de todos","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-4.mp3",A.c61,"\xc9 dever de fam\xedlia, comunidade, sociedade e poder p\xfablico assegurar direitos da crian\xe7a e do adolescente com prioridade absoluta.")
A.dio=new E.ar("O que o artigo quinto pro\xedbe?","Neglig\xeancia, discrimina\xe7\xe3o, explora\xe7\xe3o, viol\xeancia, crueldade e opress\xe3o.")
A.di5=new E.ar("Omiss\xe3o tamb\xe9m \xe9 punida?","Sim, atentado por a\xe7\xe3o ou omiss\xe3o aos direitos fundamentais.")
A.dlx=new E.ar("O que \xe9 neglig\xeancia?","Descuido, deixar de cuidar, alimentar, tratar e proteger.")
A.dlc=new E.ar("Quem percebe sinais deve fazer o qu\xea?","Comunicar ao conselho tutelar ou \xe0s autoridades.")
A.c2J=x([A.dio,A.di5,A.dlx,A.dlc],y.j)
A.doU=new B.cC("crianca-adolescente",5,"Nenhuma crian\xe7a pode ser v\xedtima de viol\xeancia ou neglig\xeancia","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-5.mp3",A.c2J,"Nenhuma crian\xe7a ou adolescente pode sofrer neglig\xeancia, discrimina\xe7\xe3o, explora\xe7\xe3o ou viol\xeancia, e a omiss\xe3o tamb\xe9m \xe9 punida.")
A.dka=new E.ar("O que considerar ao interpretar o estatuto?","Fins sociais, bem comum, direitos e deveres e a condi\xe7\xe3o de pessoa em desenvolvimento.")
A.dgz=new E.ar("Crian\xe7a \xe9 adulto em miniatura?","N\xe3o, est\xe1 em desenvolvimento e precisa de prote\xe7\xe3o por fase.")
A.djz=new E.ar("A voz do adolescente conta?","Sim, com autonomia crescente, sem decidir sozinha.")
A.dgg=new E.ar("Qual \xe9 o cora\xe7\xe3o do artigo sexto?","A condi\xe7\xe3o peculiar de pessoa em desenvolvimento.")
A.c0G=x([A.dka,A.dgz,A.djz,A.dgg],y.j)
A.dpZ=new B.cC("crianca-adolescente",6,"Como interpretar o estatuto","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-6.mp3",A.c0G,"Interpretar o estatuto exige olhar fins sociais, bem comum e a condi\xe7\xe3o peculiar de pessoa em desenvolvimento.")
A.dkF=new E.ar("Qual direito o artigo s\xe9timo garante?","Prote\xe7\xe3o \xe0 vida e \xe0 sa\xfade da crian\xe7a e do adolescente.")
A.dkO=new E.ar("Por qual meio?","Mediante pol\xedticas sociais p\xfablicas efetivas.")
A.dmb=new E.ar("Sa\xfade \xe9 s\xf3 tratar doen\xe7a?","N\xe3o, \xe9 nascimento e desenvolvimento sadio e harmonioso.")
A.di4=new E.ar("Depende s\xf3 da fam\xedlia?","N\xe3o, o poder p\xfablico deve organizar servi\xe7os para todos.")
A.cg2=x([A.dkF,A.dkO,A.dmb,A.di4],y.j)
A.dp3=new B.cC("crianca-adolescente",7,"Direito \xe0 vida e \xe0 sa\xfade desde o nascimento","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-7.mp3",A.cg2,"Vida e sa\xfade s\xe3o protegidas por pol\xedticas p\xfablicas que permitem nascer e crescer de forma sadia, harmoniosa e digna.")
A.dhs=new E.ar("O que \xe9 assegurado \xe0 gestante?","Atendimento humanizado na gravidez, no parto e no p\xf3s parto pelo Sistema \xdanico de Sa\xfade.")
A.di3=new E.ar("Ela pode ter acompanhante?","Sim, acompanhante de sua prefer\xeancia no acompanhamento, no parto e no p\xf3s parto imediato.")
A.dhV=new E.ar("Existe apoio psicol\xf3gico?","Sim, na gravidez e depois do parto, inclusive no estado emocional do p\xf3s parto.")
A.dgv=new E.ar("E apoio alimentar?","Sim, \xe0 gestante e \xe0 m\xe3e que amamenta, quando necessitarem.")
A.c1g=x([A.dhs,A.di3,A.dhV,A.dgv],y.j)
A.doV=new B.cC("crianca-adolescente",8,"Atendimento humanizado \xe0 gestante","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-8.mp3",A.c1g,"A gestante tem atendimento humanizado no Sistema \xdanico de Sa\xfade, com acompanhante, v\xednculo ao local do parto e apoio psicol\xf3gico.")
A.dmh=new E.ar("Quem deve propiciar condi\xe7\xf5es ao aleitamento?","Poder p\xfablico, institui\xe7\xf5es e empregadores.")
A.dl7=new E.ar("Por que condi\xe7\xf5es adequadas importam?","Sem tempo e lugar apropriados, a amamenta\xe7\xe3o \xe9 interrompida cedo.")
A.dlQ=new E.ar("Filhos de m\xe3es presas est\xe3o inclu\xeddos?","Sim, inclusive aos filhos de m\xe3es em medida privativa de liberdade.")
A.dhL=new E.ar("Aleitamento \xe9 o qu\xea?","\xc9 a amamenta\xe7\xe3o, que protege o beb\xea e fortalece o v\xednculo.")
A.chE=x([A.dmh,A.dl7,A.dlQ,A.dhL],y.j)
A.dqb=new B.cC("crianca-adolescente",9,"Condi\xe7\xf5es para amamentar","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-9.mp3",A.chE,"Poder p\xfablico, institui\xe7\xf5es e empregadores devem garantir condi\xe7\xf5es adequadas ao aleitamento materno, inclusive para m\xe3es presas.")
A.dkz=new E.ar("Como o rec\xe9m nascido \xe9 identificado?","Pelo registro da impress\xe3o plantar e digital e da digital da m\xe3e.")
A.dk2=new E.ar("Por quanto tempo guardar o prontu\xe1rio?","Pelo prazo de dezoito anos, em prontu\xe1rios individuais.")
A.djj=new E.ar("Que documento o hospital fornece?","Declara\xe7\xe3o de nascimento com as intercorr\xeancias do parto e do desenvolvimento do beb\xea.")
A.dh8=new E.ar("O hospital apoia a amamenta\xe7\xe3o?","Sim, orientando sobre aleitamento, alojamento conjunto e bancos de leite.")
A.c1n=x([A.dkz,A.dk2,A.djj,A.dh8],y.j)
A.dqg=new B.cC("crianca-adolescente",10,"Obriga\xe7\xf5es dos hospitais com o rec\xe9m nascido","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-10.mp3",A.c1n,"Hospitais identificam o rec\xe9m nascido, guardam prontu\xe1rio por dezoito anos, d\xe3o declara\xe7\xe3o de nascimento e apoiam a amamenta\xe7\xe3o.")
A.a8s=x([A.doY,A.dpU,A.dqc,A.doR,A.dp2,A.dp7,A.dp6,A.dqm,A.dp9,A.dpi,A.dpD,A.dp8,A.dpx,A.dpa,A.dpb,A.doQ,A.dql,A.dp0,A.dq0,A.dqk,A.dq4,A.dq6,A.dqf,A.dq9,A.dpV,A.dpW,A.dp_,A.doW,A.dq2,A.dpv,A.dpe,A.dpJ,A.dpO,A.dpl,A.dpN,A.doX,A.dpn,A.doZ,A.dpM,A.dpY,A.dpR,A.dpd,A.dq5,A.dpK,A.dpQ,A.dpr,A.dpI,A.dpA,A.dpX,A.dp4,A.dp1,A.dps,A.dqj,A.dp5,A.dpq,A.dpC,A.doO,A.dpS,A.dqi,A.dpy,A.dqd,A.dpf,A.dpu,A.dpw,A.dph,A.dpo,A.dpE,A.dqe,A.dqn,A.doS,A.dpL,A.dqa,A.dpc,A.dpH,A.dpT,A.dpz,A.doP,A.doT,A.dpP,A.dq3,A.dq8,A.dq_,A.dpt,A.dqh,A.dq1,A.dpG,A.dpm,A.dpF,A.dpj,A.dpk,A.dq7,A.dpg,A.dpB,A.dpp,A.doU,A.dpZ,A.dp3,A.doV,A.dqb,A.dqg],D.K("q<cC>"))
A.cfZ=x(["cf88","cp","cc","cpc","cpp","clt","ctn","cdc","ctb"],y.V)
A.bN3=new D.ju("C\xf3digos",C.kB,C.bj)
A.bN0=new D.ju("Estatutos",C.Eb,C.fI)
A.bN_=new D.ju("Leis Penais",C.eA,C.cV)
A.bN2=new D.ju("OAB",C.dq,C.oH)
A.bMY=new D.ju("Ordin\xe1rias",C.yv,C.fF)
A.bMU=new D.ju("Complementares",C.yv,C.qt)
A.bMZ=new D.ju("Decretos",C.Eb,C.j9)
A.bMW=new D.ju("Decretos-Leis",C.Eb,C.kf)
A.bMV=new D.ju("Leis Especiais",Aq.lm,C.cm)
A.aai=x([A.bN3,A.bN0,A.bN_,A.bN2,A.bMY,A.bMU,A.bMZ,A.bMW,A.bMV,A5.a4f],y.U)
A.FB=x([],D.K("q<vr>"))
A.abC=x([],y.s)
A.eqc=new B.cu("pg-i","T\xedtulo I","Da aplica\xe7\xe3o da lei penal","Arts. 1\xba a 12",1,12)
A.epX=new B.cu("pg-ii","T\xedtulo II","Do crime","Arts. 13 a 25",13,25)
A.eoO=new B.cu("pg-iii","T\xedtulo III","Da imputabilidade penal","Arts. 26 a 28",26,28)
A.eqw=new B.cu("pg-iv","T\xedtulo IV","Do concurso de pessoas","Arts. 29 a 31",29,31)
A.eoL=new B.cu("pg-v","T\xedtulo V","Das penas","Arts. 32 a 95",32,95)
A.epD=new B.cu("pg-vi","T\xedtulo VI","Das medidas de seguran\xe7a","Arts. 96 a 99",96,99)
A.epq=new B.cu("pg-vii","T\xedtulo VII","Da a\xe7\xe3o penal","Arts. 100 a 106",100,106)
A.eqg=new B.cu("pg-viii","T\xedtulo VIII","Da extin\xe7\xe3o da punibilidade","Arts. 107 a 120",107,120)
A.eoR=new B.cu("pe-i","T\xedtulo I","Dos crimes contra a pessoa","Arts. 121 a 154-B",121,154)
A.eoZ=new B.cu("pe-ii","T\xedtulo II","Dos crimes contra o patrim\xf4nio","Arts. 155 a 183-A",155,183)
A.epx=new B.cu("pe-iii","T\xedtulo III","Dos crimes contra a propriedade imaterial","Arts. 184 a 196",184,196)
A.eqk=new B.cu("pe-iv","T\xedtulo IV","Dos crimes contra a organiza\xe7\xe3o do trabalho","Arts. 197 a 207",197,207)
A.ep_=new B.cu("pe-v","T\xedtulo V","Dos crimes contra o sentimento religioso e contra o respeito aos mortos","Arts. 208 a 212",208,212)
A.eoY=new B.cu("pe-vi","T\xedtulo VI","Dos crimes contra a dignidade sexual","Arts. 213 a 234-C",213,234)
A.ep0=new B.cu("pe-vii","T\xedtulo VII","Dos crimes contra a fam\xedlia","Arts. 235 a 249",235,249)
A.eqn=new B.cu("pe-viii","T\xedtulo VIII","Dos crimes contra a incolumidade p\xfablica","Arts. 250 a 285",250,285)
A.epy=new B.cu("pe-ix","T\xedtulo IX","Dos crimes contra a paz p\xfablica","Arts. 286 a 288-A",286,288)
A.epc=new B.cu("pe-x","T\xedtulo X","Dos crimes contra a f\xe9 p\xfablica","Arts. 289 a 311-A",289,311)
A.eqf=new B.cu("pe-xi","T\xedtulo XI","Dos crimes contra a administra\xe7\xe3o p\xfablica","Arts. 312 a 359-H",312,359)
A.eqp=new B.cu("pe-xii","T\xedtulo XII","Dos crimes contra o Estado Democr\xe1tico de Direito","Arts. 359-I a 359-U",359,359)
A.c1P=x([A.eqc,A.epX,A.eoO,A.eqw,A.eoL,A.epD,A.epq,A.eqg,A.eoR,A.eoZ,A.epx,A.eqk,A.ep_,A.eoY,A.ep0,A.eqn,A.epy,A.epc,A.eqf,A.eqp],y.E)
A.aCw=new B.of("penal","Direito Penal","C\xf3digo Penal",C.m0,A.c1P)
A.eq5=new B.cu("cc-i","T\xedtulo I","Das pessoas naturais","Arts. 1\xba a 39",1,39)
A.eqq=new B.cu("cc-ii","T\xedtulo II","Das pessoas jur\xeddicas","Arts. 40\xba a 69",40,69)
A.epb=new B.cu("cc-iii","T\xedtulo III","Do domic\xedlio","Arts. 70\xba a 78",70,78)
A.epC=new B.cu("cc-bens","T\xedtulo \xfanico","Das diferentes classes de bens","Arts. 79\xba a 103",79,103)
A.epr=new B.cu("cc-negocio","T\xedtulo I","Do neg\xf3cio jur\xeddico","Arts. 104\xba a 184",104,184)
A.eoP=new B.cu("cc-licitos","T\xedtulo II","Dos atos jur\xeddicos l\xedcitos","Art. 185\xba",185,185)
A.epz=new B.cu("cc-ilicitos","T\xedtulo III","Dos atos il\xedcitos","Arts. 186\xba a 188",186,188)
A.epd=new B.cu("cc-prescricao","T\xedtulo IV","Da prescri\xe7\xe3o e da decad\xeancia","Arts. 189\xba a 211",189,211)
A.epO=new B.cu("cc-prova","T\xedtulo V","Da prova","Arts. 212\xba a 232",212,232)
A.epi=new B.cu("cc-obrigacoes","T\xedtulo I","Das modalidades das obriga\xe7\xf5es","Arts. 233\xba a 285",233,285)
A.eoT=new B.cu("cc-transmissao","T\xedtulo II","Da transmiss\xe3o das obriga\xe7\xf5es","Arts. 286\xba a 303",286,303)
A.eqr=new B.cu("cc-adimplemento","T\xedtulo III","Do adimplemento e extin\xe7\xe3o das obriga\xe7\xf5es","Arts. 304\xba a 388",304,388)
A.epV=new B.cu("cc-inadimplemento","T\xedtulo IV","Do inadimplemento das obriga\xe7\xf5es","Arts. 389\xba a 420",389,420)
A.ep7=new B.cu("cc-contratos-geral","T\xedtulo V","Dos contratos em geral","Arts. 421\xba a 480",421,480)
A.epY=new B.cu("cc-contratos","T\xedtulo VI","Das v\xe1rias esp\xe9cies de contratos","Arts. 481\xba a 853",481,853)
A.eqi=new B.cu("cc-unilaterais","T\xedtulo VII","Dos atos unilaterais","Arts. 854\xba a 886",854,886)
A.epe=new B.cu("cc-credito","T\xedtulo VIII","Dos t\xedtulos de cr\xe9dito","Arts. 887\xba a 926",887,926)
A.eoM=new B.cu("cc-responsabilidade","T\xedtulo IX","Da responsabilidade civil","Arts. 927\xba a 954",927,954)
A.epj=new B.cu("cc-privilegios","T\xedtulo X","Das prefer\xeancias e privil\xe9gios credit\xf3rios","Arts. 955\xba a 965",955,965)
A.epf=new B.cu("cc-empresario","T\xedtulo I","Do empres\xe1rio","Arts. 966\xba a 980",966,980)
A.eql=new B.cu("cc-sociedade","T\xedtulo II","Da sociedade","Arts. 981\xba a 1141",981,1141)
A.epK=new B.cu("cc-estabelecimento","T\xedtulo III","Do estabelecimento","Arts. 1142\xba a 1149",1142,1149)
A.epp=new B.cu("cc-complementares","T\xedtulo IV","Dos institutos complementares","Arts. 1150\xba a 1195",1150,1195)
A.ep8=new B.cu("cc-posse","T\xedtulo I","Da posse","Arts. 1196\xba a 1224",1196,1224)
A.eq1=new B.cu("cc-direitos-reais","T\xedtulo II","Dos direitos reais","Arts. 1225\xba a 1227",1225,1227)
A.epN=new B.cu("cc-propriedade","T\xedtulo III","Da propriedade","Arts. 1228\xba a 1360",1228,1360)
A.eq8=new B.cu("cc-superficie","T\xedtulo IV","Da superf\xedcie","Arts. 1361\xba a 1377",1361,1377)
A.epo=new B.cu("cc-servidoes","T\xedtulo V","Das servid\xf5es","Arts. 1378\xba a 1389",1378,1389)
A.epw=new B.cu("cc-usufruto","T\xedtulo VI","Do usufruto","Arts. 1390\xba a 1411",1390,1411)
A.epG=new B.cu("cc-uso","T\xedtulo VII","Do uso","Arts. 1412\xba a 1416",1412,1416)
A.epE=new B.cu("cc-habitacao","T\xedtulo VIII","Da habita\xe7\xe3o","Arts. 1417\xba a 1418",1417,1418)
A.epA=new B.cu("cc-promitente","T\xedtulo IX","Do direito do promitente comprador","Arts. 1419\xba a 1422",1419,1422)
A.eoQ=new B.cu("cc-garantias","T\xedtulo X","Do penhor, da hipoteca e da anticrese","Arts. 1423\xba a 1510",1423,1510)
A.eqa=new B.cu("cc-familia-pessoal","T\xedtulo I","Do direito pessoal","Arts. 1511\xba a 1638",1511,1638)
A.ep2=new B.cu("cc-familia-patrimonial","T\xedtulo II","Do direito patrimonial","Arts. 1639\xba a 1722",1639,1722)
A.eq_=new B.cu("cc-uniao","T\xedtulo III","Da uni\xe3o est\xe1vel","Arts. 1723\xba a 1727",1723,1727)
A.eps=new B.cu("cc-tutela","T\xedtulo IV","Da tutela","Arts. 1728\xba a 1763",1728,1763)
A.eqm=new B.cu("cc-curatela","T\xedtulo V","Da curatela","Arts. 1764\xba a 1783",1764,1783)
A.epl=new B.cu("cc-sucessao-geral","T\xedtulo I","Da sucess\xe3o em geral","Arts. 1784\xba a 1856",1784,1856)
A.eqx=new B.cu("cc-sucessao-legitima","T\xedtulo II","Da sucess\xe3o leg\xedtima","Arts. 1857\xba a 1935",1857,1935)
A.epU=new B.cu("cc-sucessao-testamentaria","T\xedtulo III","Da sucess\xe3o testament\xe1ria","Arts. 1936\xba a 2027",1936,2027)
A.eoW=new B.cu("cc-inventario","T\xedtulo IV","Do invent\xe1rio e da partilha","Arts. 2028\xba a 2046",2028,2046)
A.col=x([A.eq5,A.eqq,A.epb,A.epC,A.epr,A.eoP,A.epz,A.epd,A.epO,A.epi,A.eoT,A.eqr,A.epV,A.ep7,A.epY,A.eqi,A.epe,A.eoM,A.epj,A.epf,A.eql,A.epK,A.epp,A.ep8,A.eq1,A.epN,A.eq8,A.epo,A.epw,A.epG,A.epE,A.epA,A.eoQ,A.eqa,A.ep2,A.eq_,A.eps,A.eqm,A.epl,A.eqx,A.epU,A.eoW],y.E)
A.aCp=new B.of("civil","Direito Civil","C\xf3digo Civil",C.d7,A.col)
A.epg=new B.cu("cf-i","T\xedtulo I","Dos princ\xedpios fundamentais","Arts. 1\xba a 4",1,4)
A.epn=new B.cu("cf-ii","T\xedtulo II","Dos direitos e garantias fundamentais","Arts. 5\xba a 17",5,17)
A.epF=new B.cu("cf-iii","T\xedtulo III","Da organiza\xe7\xe3o do Estado","Arts. 18\xba a 43",18,43)
A.eq2=new B.cu("cf-iv","T\xedtulo IV","Da organiza\xe7\xe3o dos Poderes","Arts. 44\xba a 135",44,135)
A.eqs=new B.cu("cf-v","T\xedtulo V","Da defesa do Estado e das institui\xe7\xf5es democr\xe1ticas","Arts. 136\xba a 144",136,144)
A.epR=new B.cu("cf-vi","T\xedtulo VI","Da tributa\xe7\xe3o e do or\xe7amento","Arts. 145\xba a 169",145,169)
A.epv=new B.cu("cf-vii","T\xedtulo VII","Da ordem econ\xf4mica e financeira","Arts. 170\xba a 192",170,192)
A.epS=new B.cu("cf-viii","T\xedtulo VIII","Da ordem social","Arts. 193\xba a 232",193,232)
A.epa=new B.cu("cf-ix","T\xedtulo IX","Das disposi\xe7\xf5es constitucionais gerais","Arts. 233\xba a 250",233,250)
A.c9L=x([A.epg,A.epn,A.epF,A.eq2,A.eqs,A.epR,A.epv,A.epS,A.epa],y.E)
A.aCx=new B.of("constitucional","Direito Constitucional","Constitui\xe7\xe3o Federal",C.aj,A.c9L)
A.eqo=new B.cu("adm-i","T\xedtulo I","Disposi\xe7\xf5es preliminares","Arts. 1\xba a 4",1,4)
A.eq7=new B.cu("adm-ii","T\xedtulo II","Do regime jur\xeddico","Arts. 5\xba a 142",5,142)
A.equ=new B.cu("adm-iii","T\xedtulo III","Do processo administrativo disciplinar","Arts. 143\xba a 182",143,182)
A.epZ=new B.cu("adm-iv","T\xedtulo IV","Da seguridade social do servidor","Arts. 183\xba a 230",183,230)
A.eqb=new B.cu("adm-v","T\xedtulo V","Das disposi\xe7\xf5es gerais e finais","Arts. 231\xba a 253",231,253)
A.c3h=x([A.eqo,A.eq7,A.equ,A.epZ,A.eqb],y.E)
A.aCr=new B.of("administrativo","Direito Administrativo","Lei 8.112 e licita\xe7\xf5es",C.ai,A.c3h)
A.epP=new B.cu("cpc-todos","T\xedtulo \xfanico","C\xf3digo de Processo Civil","Arts. 1\xba a 1095",1,1095)
A.co5=x([A.epP],y.E)
A.aCs=new B.of("processo-civil","Processo Civil","C\xf3digo de Processo Civil",Ay.cp,A.co5)
A.epm=new B.cu("cpp-todos","T\xedtulo \xfanico","C\xf3digo de Processo Penal","Arts. 1\xba a 811",1,811)
A.bZm=x([A.epm],y.E)
A.aCn=new B.of("processo-penal","Processo Penal","C\xf3digo de Processo Penal",C.qj,A.bZm)
A.epL=new B.cu("clt-i","T\xedtulo I","Introdu\xe7\xe3o","Arts. 1\xba a 12",1,12)
A.eoU=new B.cu("clt-ii","T\xedtulo II","Das normas gerais de tutela do trabalho","Arts. 13\xba a 223",13,223)
A.eqj=new B.cu("clt-iii","T\xedtulo III","Das normas especiais de tutela do trabalho","Arts. 224\xba a 441",224,441)
A.eqd=new B.cu("clt-iv","T\xedtulo IV","Do contrato individual do trabalho","Arts. 442\xba a 510",442,510)
A.epJ=new B.cu("clt-v","T\xedtulo V","Da organiza\xe7\xe3o sindical","Arts. 511\xba a 610",511,610)
A.eoV=new B.cu("clt-vi","T\xedtulo VI","Das conven\xe7\xf5es coletivas de trabalho","Arts. 611\xba a 625",611,625)
A.eph=new B.cu("clt-vii","T\xedtulo VII","Do processo de multas administrativas","Arts. 626\xba a 642",626,642)
A.eoX=new B.cu("clt-viii","T\xedtulo VIII","Da Justi\xe7a do Trabalho","Arts. 643\xba a 735",643,735)
A.ep6=new B.cu("clt-ix","T\xedtulo IX","Do Minist\xe9rio P\xfablico do Trabalho","Arts. 736\xba a 762",736,762)
A.eq3=new B.cu("clt-x","T\xedtulo X","Do processo judici\xe1rio do trabalho","Arts. 763\xba a 910",763,910)
A.eq4=new B.cu("clt-xi","T\xedtulo XI","Disposi\xe7\xf5es finais e transit\xf3rias","Arts. 911\xba a 922",911,922)
A.cLb=x([A.epL,A.eoU,A.eqj,A.eqd,A.epJ,A.eoV,A.eph,A.eoX,A.ep6,A.eq3,A.eq4],y.E)
A.aCl=new B.of("trabalho","Direito do Trabalho","CLT",C.nb,A.cLb)
A.ep3=new B.cu("ctn-sistema","T\xedtulo I","Do sistema tribut\xe1rio nacional","Arts. 1\xba a 95",1,95)
A.epH=new B.cu("ctn-legislacao","T\xedtulo I","Da legisla\xe7\xe3o tribut\xe1ria","Arts. 96\xba a 112",96,112)
A.epM=new B.cu("ctn-obrigacao","T\xedtulo II","Da obriga\xe7\xe3o tribut\xe1ria","Arts. 113\xba a 138",113,138)
A.eq6=new B.cu("ctn-credito","T\xedtulo III","Do cr\xe9dito tribut\xe1rio","Arts. 139\xba a 193",139,193)
A.epT=new B.cu("ctn-administracao","T\xedtulo IV","Da administra\xe7\xe3o tribut\xe1ria","Arts. 194\xba a 208",194,208)
A.ep9=new B.cu("ctn-finais","Disposi\xe7\xf5es finais","Disposi\xe7\xf5es finais e transit\xf3rias","Arts. 209\xba a 218",209,218)
A.cQ0=x([A.ep3,A.epH,A.epM,A.eq6,A.epT,A.ep9],y.E)
A.aCq=new B.of("tributario","Direito Tribut\xe1rio","C\xf3digo Tribut\xe1rio Nacional",C.bc,A.cQ0)
A.eqt=new B.cu("cdc-i","T\xedtulo I","Dos direitos do consumidor","Arts. 1\xba a 60",1,60)
A.ep5=new B.cu("cdc-ii","T\xedtulo II","Das infra\xe7\xf5es penais","Arts. 61\xba a 80",61,80)
A.epB=new B.cu("cdc-iii","T\xedtulo III","Da defesa do consumidor em ju\xedzo","Arts. 81\xba a 104",81,104)
A.ept=new B.cu("cdc-iv","T\xedtulo IV","Do Sistema Nacional de Defesa do Consumidor","Arts. 105\xba a 108",105,108)
A.epu=new B.cu("cdc-v","T\xedtulo V","Da conven\xe7\xe3o coletiva de consumo","Arts. 109\xba a 112",109,112)
A.eq9=new B.cu("cdc-vi","T\xedtulo VI","Disposi\xe7\xf5es finais","Arts. 113\xba a 119",113,119)
A.cvh=x([A.eqt,A.ep5,A.epB,A.ept,A.epu,A.eq9],y.E)
A.aCo=new B.of("consumidor","Direito do Consumidor","C\xf3digo de Defesa do Consumidor",As.cT,A.cvh)
A.eoN=new B.cu("emp-i","T\xedtulo I","Do empres\xe1rio","Arts. 966\xba a 980",966,980)
A.eqv=new B.cu("emp-ii","T\xedtulo II","Da sociedade","Arts. 981\xba a 1141",981,1141)
A.epQ=new B.cu("emp-iii","T\xedtulo III","Do estabelecimento","Arts. 1142\xba a 1149",1142,1149)
A.epW=new B.cu("emp-iv","T\xedtulo IV","Dos institutos complementares","Arts. 1150\xba a 1195",1150,1195)
A.cDy=x([A.eoN,A.eqv,A.epQ,A.epW],y.E)
A.aCv=new B.of("empresarial","Direito Empresarial","C\xf3digo Civil e Lei das S.A.",Ar.i3,A.cDy)
A.epI=new B.cu("prev-i","T\xedtulo I","Da finalidade e dos princ\xedpios b\xe1sicos da previd\xeancia social","Arts. 1\xba a 5",1,5)
A.epk=new B.cu("prev-ii","T\xedtulo II","Do plano de benef\xedcios da previd\xeancia social","Arts. 6\xba a 103",6,103)
A.eq0=new B.cu("prev-iii","T\xedtulo III","Da organiza\xe7\xe3o da previd\xeancia social","Arts. 104\xba a 124",104,124)
A.eoK=new B.cu("prev-iv","T\xedtulo IV","Das disposi\xe7\xf5es gerais e transit\xf3rias","Arts. 125\xba a 156",125,156)
A.cPZ=x([A.epI,A.epk,A.eq0,A.eoK],y.E)
A.aCu=new B.of("previdenciario","Direito Previdenci\xe1rio","Lei 8.213",Af.bB,A.cPZ)
A.eqh=new B.cu("amb-todos","T\xedtulo \xfanico","Lei 6.938, Pol\xedtica Nacional do Meio Ambiente","Arts. 1\xba a 21",1,21)
A.clY=x([A.eqh],y.E)
A.aCm=new B.of("ambiental","Direito Ambiental","Lei 6.938 e Lei 9.605",Ah.ki,A.clY)
A.ep4=new B.cu("eca-i","Livro I, T\xedtulo I","Disposi\xe7\xf5es preliminares","Arts. 1\xba a 6",1,6)
A.eqe=new B.cu("eca-ii","Livro I, T\xedtulo II","Dos direitos fundamentais","Arts. 7\xba a 69",7,69)
A.eoS=new B.cu("eca-iii","Livro I, T\xedtulo III","Da preven\xe7\xe3o","Arts. 70\xba a 85",70,85)
A.ep1=new B.cu("eca-iv","Livro II","Parte especial","Arts. 86\xba a 267",86,267)
A.cKv=x([A.ep4,A.eqe,A.eoS,A.ep1],y.E)
A.aCt=new B.of("crianca-adolescente","Crian\xe7a e Adolescente","Estatuto da Crian\xe7a e do Adolescente",C.dm,A.cKv)
A.ad1=x([A.aCw,A.aCp,A.aCx,A.aCr,A.aCs,A.aCn,A.aCl,A.aCq,A.aCo,A.aCv,A.aCu,A.aCm,A.aCt],D.K("q<of>"))
A.aOJ=new B.ok("codigos","C\xf3digos principais")
A.aON=new B.ok("estatutos","Estatutos")
A.aOH=new B.ok("leis-penais","Leis Penais")
A.aOO=new B.ok("leis-especiais","Leis Especiais")
A.aOK=new B.ok("ordinarias","Leis Ordin\xe1rias")
A.aOL=new B.ok("complementares","Leis Complementares")
A.aOQ=new B.ok("decretos-leis","Decretos-Leis")
A.aOM=new B.ok("decretos","Decretos")
A.aOI=new B.ok("medidas-provisorias","Medidas Provis\xf3rias")
A.aOP=new B.ok("oab","OAB")
A.G4=x([A.aOJ,A.aON,A.aOH,A.aOO,A.aOK,A.aOL,A.aOQ,A.aOM,A.aOI,A.aOP],D.K("q<ok>"))
A.d6s={"\xe1":0,"\xe0":1,"\xe2":2,"\xe3":3,"\xe4":4,"\xe9":5,"\xe8":6,"\xea":7,"\xeb":8,"\xed":9,"\xec":10,"\xee":11,"\xf3":12,"\xf2":13,"\xf4":14,"\xf5":15,"\xf6":16,"\xfa":17,"\xf9":18,"\xfb":19,"\xfc":20,"\xe7":21,"\xf1":22}
A.cSL=new D.a3(A.d6s,["a","a","a","a","a","e","e","e","e","i","i","i","o","o","o","o","o","u","u","u","u","c","n"],y.l)
A.d60={cf88:0,cp:1,cc:2,cpc:3,cpp:4,ctn:5,cdc:6,clt:7,ctb:8,ce:9,cpm:10,cppm:11,cflor:12,ccom:13,cba:14,cagua:15,cmin:16,ctel:17}
A.cYv=new D.a3(A.d60,["Constitui\xe7\xe3o","Penal","Civil","Processo Civil","Processo Penal","Tribut\xe1rio","Consumidor","Trabalho","Tr\xe2nsito","Eleitoral","Penal Militar","Processo Penal Militar","Florestal","Comercial","Aeron\xe1utica","\xc1guas","Minas","Telecomunica\xe7\xf5es"],y.l)
A.d5O={cp:0,cc:1,cf88:2,l8112:3,cpc:4,cpp:5,clt:6,ctn:7,cdc:8,eca:9,lbps:10,"lei-meio-ambiente":11}
A.zl=new D.a3(A.d5O,["penal","civil","constitucional","administrativo","processo-civil","processo-penal","trabalho","tributario","consumidor","crianca-adolescente","previdenciario","ambiental"],y.l)
A.d7F={"C\xf3digos":0,Estatutos:1,"Leis Penais":2,OAB:3,"Ordin\xe1rias":4,Complementares:5,Decretos:6,"Decretos-Leis":7,"Leis Especiais":8,"Medidas Provis\xf3rias":9}
A.QW=new D.a3(A.d7F,["codigos","estatutos","leis-penais","oab","ordinarias","complementares","decretos","decretos-leis","leis-especiais","medidas-provisorias"],y.l)
A.dOp=new D.aa(null,120,null,null)
A.dOI=new L.da(A.dOp,null)
A.dUz=new D.t(!0,C.f,null,null,null,null,19,C.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dXD=new D.t(!0,C.f,null,null,null,null,22,C.an,null,0.4,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dLL=new D.eI(C.cK,C.eI,4)
A.c3e=x([A.dLL],D.K("q<eI>"))
A.e4X=new D.t(!0,C.f,null,null,null,null,15,C.Y,null,-0.3,null,null,null,null,null,null,null,null,null,null,null,null,A.c3e,null,null,null)
A.e6E=new D.t(!0,C.f,null,null,null,null,22,C.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e9G=new D.E("Ouvir o art. 5\xba do C\xf3digo Penal",null,null,null,null,null,null,null,null,null,null)
A.ebO=new D.E("Mostrar mais artigos",null,null,null,null,null,null,null,null,null,null)
A.eff=new D.E("Limpar busca",null,null,null,null,null,null,null,null,null,null)
A.efN=new D.E("P\xedlulas em breve",null,Ae.wG,null,null,null,null,null,null,null,null)
A.ehp=new D.E("Metas",null,null,null,null,null,null,null,null,null,null)
A.ekP=new D.E("Todas as leis",null,null,null,null,null,null,null,null,null,null)
A.el_=new D.E("Nenhuma lei encontrada",null,Ad.cI,null,null,null,null,null,null,null,null)
A.fde=new D.z("voltar-topo-pilulas",y.O)})()};
(a=>{a["BwQt/Z2UEuuqENJxgHp9EwOmNO4="]=a.current})($__dart_deferred_initializers__);