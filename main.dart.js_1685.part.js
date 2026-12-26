((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,Q,R,A3,U,A4,A5,A6,K,S,V,W,A7,A8,A9,Aa,Ab,Ac,L,P,Ad,Ae,Af,Ag,E,F,M,Ah,Ai,B={
rV(d){var w=d==null?null:C.b.q(J.a0(d))
return w==null?"":w},
eVv(d){var w,v,u,t,s,r,q,p,o=null,n=x.f,m=n.b(d)?J.w(d,"frases"):o
if(!x.j.b(m))return C.eO
w=A.a([],x.t)
for(v=J.ag(m);v.t();){u=v.gC(v)
if(n.b(u)){t=J.S(u)
s=t.h(u,"paragrafo")
if(typeof s=="number")s=C.k.aa(s)
else{s=s==null?o:C.b.q(J.a0(s))
s=A.bb(s==null?"":s,o)}if(s==null)s=0
r=A.c9(t.h(u,"inicio"))
if(r==null)r=o
if(r==null)r=0
q=A.c9(t.h(u,"fim"))
if(q==null)q=o
if(q==null)q=0
p=t.h(u,"texto")
p=p==null?o:C.b.q(J.a0(p))
if(p==null)p=""
t=t.h(u,"formato")
t=t==null?o:C.b.q(J.a0(t))
switch(t==null?"":t){case"titulo":t=G.b6
break
case"topico":t=G.eH
break
case"citacao":t=A1.jz
break
case"destaque":t=G.c2
break
default:t=F.w
break}w.push(new E.Y(s,r,q,p,t,o))}}return w},
eYP(d){var w,v,u,t,s,r,q=x.f,p=q.b(d)?J.w(d,"tabela"):null
if(!q.b(p))return C.et
q=J.S(p)
w=q.h(p,"paragrafo")
v=typeof w=="number"?C.k.aa(w):A.bb(B.rV(w),null)
if(v==null)v=5
u=new B.dRv()
w=B.rV(q.h(p,"titulo"))
t=u.$1(q.h(p,"cabecalho"))
s=A.a([],x.E)
r=x.j
if(r.b(q.h(p,"linhas")))for(q=J.ag(r.a(q.h(p,"linhas")));q.t();)s.push(u.$1(q.gC(q)))
return A.a6([v,new M.pu(w,t,s)],x.S,x.D)},
e9t(d){var w,v,u,t
if(x.j.b(d)){w=A.a([],x.s)
for(v=J.ag(d);v.t();){u=v.gC(v)
t=u==null?null:C.b.q(J.a0(u))
w.push(t==null?"":t)}}else w=C.u
return w},
eVb(d){var w,v,u,t="audio_resumo_cornell",s="audio_formula",r="audio_termos",q="explicacao",p=J.S(d),o=B.rV(p.h(d,"audio_ideia_central")),n=x.f,m=n.b(p.h(d,t))?A.bX(n.a(p.h(d,t)),x.N,x.z):C.bN,l=n.b(p.h(d,s))?A.bX(n.a(p.h(d,s)),x.N,x.z):C.bN,k=A.a([],x.R),j=x.j
if(j.b(p.h(d,r)))for(p=J.ag(j.a(p.h(d,r)));p.t();){w=p.gC(p)
if(n.b(w)){j=J.S(w)
v=j.h(w,"termo")
v=v==null?null:C.b.q(J.a0(v))
if(v==null)v=""
j=j.h(w,q)
j=j==null?null:C.b.q(J.a0(j))
k.push(new M.ij(v,j==null?"":j))}}u=new M.Eg("",o,"",B.e9t(m.h(0,"perguntas")),B.e9t(m.h(0,"anotacoes")),B.rV(m.h(0,"sintese")),B.rV(l.h(0,"frase")),B.rV(l.h(0,q)),B.e9t(l.h(0,"passos")),k,"","")
return u.gqf()?null:u},
eRG(d){return B.cQr(d)},
cQr(d){var w,v,u,t,s,r,q="audio_transcricao",p=J.S(d),o=B.rV(p.h(d,"tipo")),n=B.rV(p.h(d,"tribunal")),m=p.h(d,"numero"),l=typeof m=="number"?C.k.aa(m):A.bb(B.rV(m),null)
m=p.h(d,"numero_proposta")
w=typeof m=="number"?C.k.aa(m):A.bb(B.rV(m),null)
switch(o){case"vinculante":m=C.b.q("S\xfamula Vinculante "+A.n(l==null?"":l))
break
case"proposta_vinculante":m=C.b.q("PSV "+A.n(w==null?"":w)+", proposta aprovada")
break
default:m=C.b.q("S\xfamula "+A.n(l==null?"":l)+" do "+n)
break}v=B.rV(p.h(d,"enunciado"))
u=B.rV(p.h(d,"situacao"))
t=B.rV(p.h(d,"ramo"))
s=B.rV(p.h(d,"audio_url"))
A.c9(p.h(d,"audio_duracao_segundos"))
r=p.h(d,"peso_cobranca")
r=typeof r=="number"?C.k.aa(r):A.bb(B.rV(r),null)
r=C.m.K(r==null?1:r,1,3)
return new B.u3(m,v,u,t,o,l,n,w,s,B.eVv(p.h(d,q)),B.eYP(p.h(d,q)),B.rV(p.h(d,"audio_roteiro")),B.eVb(d),r)},
e9v(d){var w,v,u,t,s=A.a(d.split("-"),x.s)
if(s.length<3)return d
w=s[0]
v=s[1]
u=C.c.a5(C.c.ft(s,2),"-")
switch(v){case"vinculante":t="S\xfamula Vinculante "+u
break
case"proposta_vinculante":t="PSV "+u+", proposta aprovada"
break
default:t="S\xfamula "+u+" do "+w
break}return t},
au8(d){var w,v,u=d.split("-")
if(u.length<3)return null
for(w=0;w<6;++w){v=D.Fr[w]
if(v.d===u[0]&&C.c.k(v.e,u[1]))return v}return null},
dND(){var w=0,v=A.m(x.v),u,t=2,s=[],r,q,p
var $async$dND=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
r=$.b5().b
r===$&&A.e()
w=7
return A.b(r.a3("sumulas").m4(0,C.nw).rt("audio_url","is",null).WE("audio_url","").aH(0,C.bf),$async$dND)
case 7:r=e
u=r
w=1
break
t=2
w=6
break
case 4:t=3
p=s.pop()
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$dND,v)},
eNN(){return new B.M2(null)},
dMp(d,e,f,g,h,i,j,k){return A.af(d,!1).al(A.bn(new B.dMu(e,k,g,h,f,i,j),new A.fB("atalho-"+e,null),x.H))},
epZ(d){var w,v,u,t,s,r
for(w=d.toLowerCase().split(""),v=w.length,u=0,t="";u<v;++u){s=w[u]
r=C.o_.h(0,s)
t+=r==null?s:r}return t.charCodeAt(0)==0?t:t},
t8:function t8(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
dRv:function dRv(){},
u3:function u3(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.z=m
_.Q=n
_.as=o
_.at=p
_.ax=q},
M2:function M2(d){this.a=d},
aqn:function aqn(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.r=""
_.c=_.a=_.ax=_.at=_.as=_.Q=_.z=_.y=_.x=_.w=null},
dEv:function dEv(d,e,f){this.a=d
this.b=e
this.c=f},
dEn:function dEn(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dEu:function dEu(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dEq:function dEq(d,e){this.a=d
this.b=e},
dEr:function dEr(d){this.a=d},
dEs:function dEs(d){this.a=d},
dEt:function dEt(d,e){this.a=d
this.b=e},
dEo:function dEo(d,e){this.a=d
this.b=e},
dEp:function dEp(d){this.a=d},
dEx:function dEx(d){this.a=d},
dEz:function dEz(d){this.a=d},
dEA:function dEA(d){this.a=d},
dEB:function dEB(d){this.a=d},
dEy:function dEy(d){this.a=d},
dED:function dED(d,e){this.a=d
this.b=e},
dEC:function dEC(d,e){this.a=d
this.b=e},
dEE:function dEE(d,e){this.a=d
this.b=e},
dEF:function dEF(d){this.a=d},
dEw:function dEw(d){this.a=d},
dEm:function dEm(d,e,f){this.a=d
this.b=e
this.c=f},
dEl:function dEl(d,e,f){this.a=d
this.b=e
this.c=f},
dEj:function dEj(d){this.a=d},
dEk:function dEk(d,e,f){this.a=d
this.b=e
this.c=f},
dEi:function dEi(d){this.a=d},
dE6:function dE6(){},
dE7:function dE7(){},
dE8:function dE8(){},
dEa:function dEa(){},
dEb:function dEb(d){this.a=d},
dEc:function dEc(d,e){this.a=d
this.b=e},
dEd:function dEd(){},
dEe:function dEe(d,e){this.a=d
this.b=e},
dEf:function dEf(){},
dEg:function dEg(){},
dEh:function dEh(d,e){this.a=d
this.b=e},
dE9:function dE9(d,e){this.a=d
this.b=e},
aTj:function aTj(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
csW:function csW(d,e){this.a=d
this.b=e},
csU:function csU(d){this.a=d},
UR:function UR(d,e){this.c=d
this.a=e},
apR:function apR(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=""
_.x=!0
_.Q=_.z=_.y=!1
_.as=h
_.at=i
_.c=_.a=_.ch=_.ay=_.ax=null},
dkg:function dkg(d){this.a=d},
dkb:function dkb(d,e,f){this.a=d
this.b=e
this.c=f},
dka:function dka(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dk8:function dk8(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dkm:function dkm(d,e){this.a=d
this.b=e},
dkc:function dkc(d){this.a=d},
dkd:function dkd(d){this.a=d},
dke:function dke(d,e){this.a=d
this.b=e},
dkf:function dkf(d){this.a=d},
dk9:function dk9(d,e){this.a=d
this.b=e},
dk7:function dk7(d,e){this.a=d
this.b=e},
dk6:function dk6(d,e,f){this.a=d
this.b=e
this.c=f},
dkn:function dkn(d){this.a=d},
dko:function dko(d){this.a=d},
dkp:function dkp(d){this.a=d},
dkj:function dkj(d){this.a=d},
dkl:function dkl(){},
dkk:function dkk(d,e){this.a=d
this.b=e},
dkh:function dkh(d,e){this.a=d
this.b=e},
dki:function dki(d,e){this.a=d
this.b=e},
dMu:function dMu(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
UD:function UD(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b0b:function b0b(d){var _=this
_.d=d
_.e=""
_.c=_.a=null},
cVG:function cVG(d){this.a=d},
cVH:function cVH(d){this.a=d},
cVI:function cVI(d){this.a=d},
cVy:function cVy(d,e){this.a=d
this.b=e},
cVJ:function cVJ(d,e){this.a=d
this.b=e},
cVx:function cVx(d,e){this.a=d
this.b=e}},D,I,Aj,Ak,Al,Am,An,Ao,Ap,X,Y,N,Z,O,A_,Aq,A0,T,G,A1,H,Ar,A2,As
J=c[1]
A=c[0]
C=c[2]
Q=c[271]
R=c[449]
A3=c[870]
U=c[988]
A4=c[228]
A5=c[218]
A6=c[562]
K=c[254]
S=c[263]
V=c[175]
W=c[1000]
A7=c[872]
A8=c[245]
A9=c[262]
Aa=c[198]
Ab=c[219]
Ac=c[1001]
L=c[209]
P=c[434]
Ad=c[1002]
Ae=c[420]
Af=c[737]
Ag=c[871]
E=c[149]
F=c[869]
M=c[112]
Ah=c[874]
Ai=c[310]
B=a.updateHolder(c[17],B)
D=c[999]
I=c[987]
Aj=c[431]
Ak=c[820]
Al=c[444]
Am=c[706]
An=c[439]
Ao=c[454]
Ap=c[842]
X=c[837]
Y=c[696]
N=c[833]
Z=c[244]
O=c[280]
A_=c[235]
Aq=c[216]
A0=c[170]
T=c[622]
G=c[877]
A1=c[878]
H=c[220]
Ar=c[374]
A2=c[416]
As=c[421]
B.t8.prototype={
gaq(){return this.b}}
B.u3.prototype={
gfm(){var w=this,v=w.f
if(v==null)v=w.w
return w.r+"-"+w.e+"-"+A.n(v==null?w.a:v)},
ga9D(){var w=this.f
return this.e+"-"+A.n(w==null?this.a:w)},
gasJ(){if(this.x.length===0)var w=this.e==="vinculante"&&this.f===14
else w=!0
return w}}
B.M2.prototype={
J(){var w=null
return new B.aqn(new A.cq(C.aX,$.aA()),A.jE(!0,w,!0,!0,w,w,!1),A.ix(0,!0,w,w))}}
B.aqn.prototype={
gams(){var w=this.x
return w==null?this.x=D.QA:w},
gk0(){var w=this.z
return w==null?this.z=A.K(x.N,x.T):w},
gahs(){var w=this.Q
return w==null?this.Q=A.as(x.N):w},
a1(){var w=this
w.a7()
$.cR().aj(0,w.gay5())
w.ax=!0
w.JS()},
JS(){var w=0,v=A.m(x.H),u=this,t,s
var $async$JS=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=2
return A.b(H.rw("sumulas"),$async$JS)
case 2:t=e
w=3
return A.b(E.IR("sumulas"),$async$JS)
case 3:s=e
if(u.c!=null)u.l(new B.dEv(u,t,s))
return A.k(null,v)}})
return A.l($async$JS,v)},
aCS(d){var w=!0
if(!this.gahs().k(0,d.gfm()))if(!this.gahs().k(0,d.ga9D())){w=J.w(this.gk0(),d.gfm())
w=w==null?null:w.c
w=w===!0}return w},
Tq(d){return this.bg8(d)},
bg8(d){var w=0,v=A.m(x.H),u=this,t,s,r,q,p
var $async$Tq=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:s={}
r=u.aCS(d)
q=A.cw(u.gahs(),x.N)
q.I(0,d.ga9D())
p=s
w=2
return A.b(E.Bb("sumulas",d.gfm(),q),$async$Tq)
case 2:t=p.a=f
w=r&&t.k(0,d.gfm())?3:4
break
case 3:p=s
w=5
return A.b(E.Bb("sumulas",d.gfm(),t),$async$Tq)
case 5:p.a=f
case 4:if(u.c!=null)u.l(new B.dEn(s,u,d,r))
H.jv("sumulas",d.gfm(),!1,null,!r,null)
return A.k(null,v)}})
return A.l($async$Tq,v)},
bgO(){var w,v,u,t,s,r,q,p=this,o=null,n=$.cR(),m=n.gfe()
if(m==null||!C.b.S(m.a,"sumula-audio-"))return
w=C.b.aC(m.a,13)
v=n.at
u=v==null?o:C.m.ai(v.a,1000)
if(u==null)u=0
if(u<=0)return
t=C.m.K(C.k.a6(C.m.ai(n.as.a,1000)/u*100),0,100)
s=J.w(p.gk0(),w)
v=s==null
r=v?o:s.b
q=r===!0||t>=95
if((v?o:s.a)===t){r=(v?o:s.b)!==q
v=r}else v=!0
if(v)if(p.c!=null)p.l(new B.dEu(p,w,t,q,s))
p.bQV()},
aLC(d){var w,v,u,t,s=this,r=$.cR(),q=r.gfe()
if(q==null||!C.b.S(q.a,"sumula-audio-"))return
w=C.b.aC(q.a,13)
v=J.w(s.gk0(),w)
if(v==null)return
u=s.at
t=!1
if(!d)if(s.as===w)if(u!=null)if(r.r)if(Math.abs(v.a-u)<5)t=!(v.b&&u<95)
if(t)return
s.as=w
t=v.a
s.at=t
H.jv("sumulas",w,!1,v.b,null,t)},
bQV(){return this.aLC(!1)},
m(){var w,v=this
v.aLC(!0)
w=v.ax
if(w===!0)$.cR().T(0,v.gay5())
w=v.w
if(w!=null)w.V(0)
w=v.d
w.a4$=$.aA()
w.Y$=0
v.e.m()
v.f.m()
v.Z()},
amr(d){var w,v=this
v.l(new B.dEq(v,d))
w=v.w
if(w!=null)w.V(0)
if(C.b.q(d).length<2){v.l(new B.dEr(v))
return}v.l(new B.dEs(v))
v.w=A.cD(C.dH,new B.dEt(v,d))},
Ty(d,e){return this.bVM(d,e)},
bVL(d){return this.Ty(d,!0)},
bVM(d,e){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n
var $async$Ty=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:if(!d.gasJ()){w=1
break}if(e)H.jv("sumulas",d.gfm(),!0,null,null,null)
s=$.cR()
r=d.gfm()
q=d.x
q=q.length!==0?q:y.e
p=d.as
p=p.length!==0?p:d.b
o=A.a([],x.s)
n=C.b.q(d.d)
if(n.length!==0)o.push(n)
n=C.b.q(d.c)
if(n.length!==0)o.push(n)
s.kF(A.a([Q.oY(null,null,null,C.o,R.f8,d.at,C.c.a5(o," \xb7 "),!1,d.b,"S\xfamula",T.po,"sumula-audio-"+r,!1,!0,null,null,null,"Audioaula \xb7 S\xfamulas",d.Q,d.a,d.z,p,q)],x.I))
s=t.c
w=s!=null?3:4
break
case 3:w=5
return A.b(A.xA(s,null,null,null),$async$Ty)
case 5:case 4:case 1:return A.k(u,v)}})
return A.l($async$Ty,v)},
A(a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0="sumulas-audio",a1="Buscar n\xfamero, tema ou tribunal",a2=C.b.q(e.r).toLowerCase(),a3=x.u,a4=A.I(new A.V(D.Fr,new B.dEx(a2),a3),a3.i("L.E"))
a3=e.f
w=A9.JS(A8.a4P(new B.dEy(e),new B.dEz(e),new B.dEA(e),new B.dEB(e)),e.d,e.e,a1,"Busca s\xf3 das S\xfamulas, resultado toca play direto",a0,C.o,C.xZ,"Ou\xe7a cada s\xfamula explicada, da mais importante para a menos cobrada.","assets/images/sumulas-painel.webp",e.gamq(),d,!1,"S\xfamulas","em \xe1udio")
v=x.p
u=A.a([],v)
if(a2.length!==0){t=A.a([],v)
s=e.y
if(s===!0)C.c.v(t,A.a([D.b9R,C.a_],v))
if(e.gams().length!==0){s=A.a([D.eA3,C.z],v)
for(r=e.gams(),q=r.length,p=x.O,o=x.s,n=x.N,m=x.T,l=0;l<r.length;r.length===q||(0,A.J)(r),++l){k=r[l]
j=A.a([],o)
i=k.d
if(i.length!==0)j.push(i)
j.push(E.b73(k.ax).a)
i=e.z
if(i==null)i=e.z=A.K(n,m)
i=J.w(i,k.gfm())
i=i==null?d:i.a
if((i==null?0:i)>0){i=e.z
if(i==null)i=e.z=A.K(n,m)
if(J.w(i,k.gfm()).b)i="Conclu\xedda"
else{i=e.z
if(i==null)i=e.z=A.K(n,m)
i=""+J.w(i,k.gfm()).a+"% ouvido"}j.push(i)}j.push(k.b)
j=C.c.a5(j," \xb7 ")
i=B.au8(k.gfm())
i=i==null?d:i.w
if(i==null)i=C.o
if(k.x.length===0)h=k.e==="vinculante"&&k.f===14
else h=!0
g=e.z
if(g==null)g=e.z=A.K(n,m)
g=J.w(g,k.gfm())
g=g==null?d:g.b
f=e.z
if(f==null)f=e.z=A.K(n,m)
f=J.w(f,k.gfm())
f=f==null?d:f.a
if((f==null?0:f)>0){f=e.z
if(f==null)f=e.z=A.K(n,m)
f=J.w(f,k.gfm()).a/100}else f=d
C.c.v(s,A.a([new K.ny(k.a,j,i,h,g===!0,f,new B.dEC(e,k),e.aCS(k),new B.dED(e,k),d,d,d,new A.z("sumulas-busca-"+k.e+"-"+A.n(k.f),p),new A.z("sumulas-busca-favorito-"+k.gfm(),p),56,d),C.M],v))}s.push(C.a8)
C.c.v(t,s)}s=e.y
if(s!==!0&&e.gams().length===0&&a4.length===0)t.push(D.dm3)
C.c.v(u,t)}if(a4.length!==0){t=A.a([D.eA1,C.z],v)
for(s=a4.length,l=0;l<a4.length;a4.length===s||(0,A.J)(a4),++l){k=a4[l]
C.c.v(t,A.a([new B.aTj(k,e.aBl(k),new B.dEE(e,k),d),C.a_],v))}C.c.v(u,t)}return A.bD(d,C.L,new A.aK(C.Q,d,C.Y,C.t,A.a([A.bu(!0,d,A.a([w,new A.B(F.Nl,A.x(u,C.as,d,C.d,C.e,0,C.j),d)],v),a3,d,F.MV,d,d,C.B,!1),A_.HW(a0,C.o,320,new B.dEF(e),d,a1,a3)],v),d),d,d,d)},
aBl(d){var w=J.dw(this.gk0())
w=w.eo(w,new B.dEw(d))
return w.gD(w)},
a_N(d){return this.bkA(d)},
bkA(d){var w=0,v=A.m(x.F),u,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$a_N=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:i=x.A
h=A.a([],i)
t=x.f,s=x.N,r=x.z,q=d.e,p=q.length===1,o=d.d,n=0
case 3:m=$.b5().b
m===$&&A.e()
l=m.a3("sumulas").aB(0,"tribunal,tipo,numero,numero_proposta,enunciado,situacao,ramo,audio_url").ab("tribunal",o)
if(p)l=l.ab("tipo",C.c.gN(q))
else{m=l.f6(l.f9("tipo","in.("+l.ph(q)+")"))
l=new A.lu(m.a,m.b,A.hp("supabase.postgrest"),l.$ti)}w=5
return A.b(l.q5(0,"numero",!0,!1).q5(0,"numero_proposta",!0,!1).iV(n,n+999).aH(0,C.f1),$async$a_N)
case 5:k=f
m=A.a([],i)
for(j=J.ag(k);j.t();)m.push(B.cQr(A.bX(t.a(j.gC(j)),s,r)))
C.c.v(h,m)
if(m.length<1000){w=4
break}n+=1000
w=3
break
case 4:u=h
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$a_N,v)},
NU(d){return this.bdC(d)},
bdC(d){var w=0,v=A.m(x.H),u=this,t,s
var $async$NU=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:t=u.a_N(d)
s=u.c
s.toString
w=2
return A.b(A.dI(C.K,null,new B.dEm(u,t,d),null,s,!0,!0,!0,null,null,null,!1,!1,x.H),$async$NU)
case 2:u.JS()
return A.k(null,v)}})
return A.l($async$NU,v)},
JY(d,e){return this.bVK(d,e)},
amO(d){return this.JY(d,!0)},
bVK(d,e){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$JY=A.i(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:g=A.a(d.split("-"),x.s)
if(g.length<3){w=1
break}q=g[0]
p=g[1]
o=A.bb(C.c.a5(C.c.ft(g,2),"-"),null)
t=4
k=$.b5().b
k===$&&A.e()
n=k.a3("sumulas").aB(0,y.a).ab("tribunal",q).ab("tipo",p)
if(J.D(p,"proposta_vinculante")){k=n
j=o
i=k.ab("numero_proposta",j==null?-1:j)}else{k=n
j=o
i=k.ab("numero",j==null?-1:j)}n=i
w=7
return A.b(n.bH(1).aH(0,C.bf),$async$JY)
case 7:m=a1
if(r.c==null){w=1
break}if(J.bG(m)){r.c.a0(x.q).f.aQ(D.dYn)
w=1
break}l=B.cQr(A.bX(J.eL(m),x.N,x.z))
if(!l.gasJ()){r.c.a0(x.q).f.aQ(D.dYq)
w=1
break}w=8
return A.b(r.Ty(l,e),$async$JY)
case 8:t=2
w=6
break
case 4:t=3
f=s.pop()
k=r.c
if(k!=null)k.a0(x.q).f.aQ(D.dYO)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$JY,v)},
ol(d){return this.bcS(d)},
bcS(a4){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$ol=A.i(function(a5,a6){if(a5===1)return A.j(a6,v)
for(;;)switch(w){case 0:case 3:switch(a4){case"desempenho":w=5
break
case"favoritos":w=6
break
case"recentes":w=7
break
case"alta":w=8
break
default:w=4
break}break
case 5:w=9
return A.b(B.dND(),$async$ol)
case 9:s=a6
if(t.c==null){w=1
break}r=J.bM(J.hI(t.gk0()),new B.dE6())
q=r.gD(r)
r=J.bM(J.hI(t.gk0()),new B.dE7())
p=r.gD(r)
o=J.kI(J.hI(t.gk0()),0,new B.dE8())
n=C.c.c1(D.Fr,0,new B.dEa())
r=t.c
r.toString
m=s==null?"\xc1udios prontos: contagem indispon\xedvel agora":A.n(s)+" de "+n+" s\xfamulas com audioaula pronta"
l=q===0?"Ou\xe7a uma audioaula at\xe9 95% para concluir a primeira.":"Conclu\xedda \xe9 audioaula ouvida at\xe9 95% ou mais."
l=A.a([new L.eI(m,"O restante entra conforme o \xe1udio for produzido, sem n\xfamero inventado.",C.d1,null,null),new L.eI(""+q+" s\xfamulas conclu\xeddas",l,As.hV,null,null),new L.eI(""+p+" em andamento","Continue pelos Recentes.",A2.eJ,null,new B.dEb(t)),new L.eI(A.n(o)+" aberturas registradas","Plays das audioaulas salvos na sua conta.",C.dt,null,null)],x.Y)
for(k=0;k<6;++k){j=D.Fr[k]
l.push(new L.eI(j.b+" \xb7 "+t.aBl(j)+" de "+j.f+" conclu\xeddas",j.c,j.x,j.w,new B.dEc(t,j)))}w=10
return A.b(B.dMp(r,"sumulas-desempenho",C.o,"Seu avan\xe7o nas S\xfamulas, salvo na sua conta.",C.f6,l,"","Desempenho"),$async$ol)
case 10:w=4
break
case 6:r=J.dw(t.gk0())
i=r.eo(r,new B.dEd()).bv(0)
r=t.c
r.toString
m=A.a([],x.Y)
for(l=i.length,k=0;k<i.length;i.length===l||(0,A.J)(i),++k){h=i[k]
g=h.a
f=B.e9v(g)
e=h.b
if(e.b)e="Conclu\xedda"
else{e=e.a
e=e>0?""+e+"% ouvido":"Guardada para ouvir"}g=B.au8(g)
g=g==null?null:g.w
m.push(new L.eI(f,e,C.dr,g,new B.dEe(t,h)))}w=11
return A.b(B.dMp(r,"sumulas-favoritos",C.o,"S\xfamulas que voc\xea guardou, toque para ouvir.",C.ci,m,"Nenhum favorito ainda. Favorite uma s\xfamula e ela aparece aqui.","Favoritos"),$async$ol)
case 11:w=4
break
case 7:r=J.dw(t.gk0())
d=r.eo(r,new B.dEf()).bv(0)
C.c.bh(d,new B.dEg())
r=t.c
r.toString
m=A.a([],x.Y)
for(l=A.bV(d,0,A.cu(25,"count",x.S),A.a2(d).c),g=l.$ti,l=new A.b9(l,l.gD(0),g.i("b9<at.E>")),g=g.i("at.E");l.t();){f=l.d
if(f==null)f=g.a(f)
e=f.a
a0=B.e9v(e)
a1=f.b
if(a1.b)a2=" \xb7 conclu\xedda"
else{a2=a1.a
a2=a2>0?" \xb7 "+a2+"% ouvido":""}e=B.au8(e)
e=e==null?null:e.w
m.push(new L.eI(a0,""+a1.d+" aberturas suas"+a2,A2.eJ,e,new B.dEh(t,f)))}w=12
return A.b(B.dMp(r,"sumulas-recentes",C.o,"S\xfamulas que voc\xea j\xe1 abriu, toque para continuar.",C.e7,m,"Nada ouvido ainda. Comece por uma categoria.","Recentes"),$async$ol)
case 12:w=4
break
case 8:w=13
return A.b(Aa.Rs("sumulas"),$async$ol)
case 13:a3=a6
r=t.c
if(r==null){w=1
break}m=A.a([],x.Y)
for(l=J.ag(a3);l.t();){g=l.gC(l)
f=J.S(g)
e=B.e9v(A.n(f.h(g,"chave")))
a0=A.n(f.h(g,"aberturas"))
a1=A.n(f.h(g,"pessoas"))
f=B.au8(A.n(f.h(g,"chave")))
f=f==null?null:f.w
m.push(new L.eI(e,a0+" aberturas \xb7 "+a1+" alunos",C.dY,f,new B.dE9(t,g)))}w=14
return A.b(B.dMp(r,"sumulas-em-alta",C.o,"As s\xfamulas mais ouvidas por todos os alunos.",C.dY,m,"Ainda sem s\xfamulas ouvidas registradas. O ranking nasce das ouvidas de verdade.","Em Alta"),$async$ol)
case 14:w=4
break
case 4:case 1:return A.k(u,v)}})
return A.l($async$ol,v)}}
B.aTj.prototype={
A(d){var w=this,v=null,u=A.r(16),t=w.c,s=t.a,r=x.O,q=A.r(16),p=t.w,o=A.am(t.x,p,v,v,v,26),n=A.d(t.b,v,v,v,v,v,X.J9,v,v,v),m=A.d(t.c,v,v,v,v,v,Af.B4,v,v,v),l=t.f,k=""+l,j=x.p
t=A.F(A.a([A.d(k+" s\xfamulas",v,v,v,v,v,A.ae(v,v,p,v,v,v,v,v,v,v,v,12,v,v,C.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),C.N,new E.a0f(t.r,v)],j),C.i,v,C.d,C.e,0,v)
l=l===0?0:w.d/l
return A.b3(!1,C.H,!0,u,A.aG(!1,q,!0,new A.B(C.bb,A.F(A.a([new A.a9(48,48,o,v),C.U,A.a1(A.x(A.a([n,C.aO,m,C.aa,t,C.M,A.fW(C.f.j(0.12),A.r(999),v,new A.z("sumulas-audio-progresso-"+s,r),5,l,new A.fl(p,x.c)),C.aa,A.d(""+w.d+" de "+k+" conclu\xeddas",v,v,v,v,v,Ap.mY,v,v,v)],j),C.n,v,C.d,C.e,0,C.j),1),A.bd(v,C.la,v,v,D.bvj,v,new A.z("sumulas-audio-lista-"+s,r),new B.csW(w,d),v,v,v,"Lista por peso de cobran\xe7a",v),Y.iT],j),C.i,v,C.d,C.e,0,v),v),v,!0,v,v,v,v,new A.z("sumulas-audio-categoria-"+s,r),v,v,v,v,v,v,w.e,v,v,v,v,v,v,v),C.h,C.y,0,v,v,v,v,v,C.T)}}
B.UR.prototype={
J(){var w=null,v=A.ix(0,!0,w,w)
return new B.apR(v,new A.cq(C.aX,$.aA()),A.jE(!0,w,!0,!0,w,w,!1),A.a([],x.A),I.Sg,A.as(x.N))}}
B.apR.prototype={
gk0(){var w=this.ay
return w==null?this.ay=A.K(x.N,x.T):w},
ah9(d){var w=!0
if(!this.at.k(0,d.gfm()))if(!this.at.k(0,d.ga9D())){w=J.w(this.gk0(),d.gfm())
w=w==null?null:w.c
w=w===!0}return w},
gagp(){var w=J.dw(this.gk0())
w=w.eo(w,new B.dkg(this))
return w.gD(w)},
a1(){var w=this
w.a7()
w.d.aj(0,w.gbUc())
$.cR().aj(0,w.gay0())
w.ch=!0
w.P7()
w.zt(!0)},
P7(){var w=0,v=A.m(x.H),u,t=this,s,r
var $async$P7=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=3
return A.b(E.IR("sumulas"),$async$P7)
case 3:s=e
w=4
return A.b(H.rw("sumulas"),$async$P7)
case 4:r=e
if(t.c==null){w=1
break}t.l(new B.dkb(t,r,s))
case 1:return A.k(u,v)}})
return A.l($async$P7,v)},
bgL(){var w,v,u,t,s,r=this,q=$.cR(),p=q.gfe()
if(p==null||!C.b.S(p.a,"sumula-audio-"))return
w=C.b.aC(p.a,13)
v=q.at
u=v==null?null:C.m.ai(v.a,1000)
if(u==null)u=0
if(u<=0||r.c==null)return
t=C.m.K(C.k.a6(C.m.ai(q.as.a,1000)/u*100),0,100)
s=J.w(r.gk0(),w)
if((s==null?null:s.a)===t)return
r.l(new B.dka(r,w,t,s))},
m(){var w=this,v=w.ch
if(v===!0)$.cR().T(0,w.gay0())
v=w.ax
if(v!=null)v.V(0)
v=w.e
v.a4$=$.aA()
v.Y$=0
w.f.m()
w.d.m()
w.Z()},
bUd(){var w,v=this,u=v.d.f
if(u.length===0||v.y||v.Q)return
w=C.c.gd9(u).at
w.toString
u=C.c.gd9(u).Q
u.toString
if(w>u-600)v.bUe()},
Tp(d){return this.bg5(d)},
bg5(d){var w=0,v=A.m(x.H),u=this,t,s,r,q,p
var $async$Tp=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:s={}
r=u.ah9(d)
q=A.cw(u.at,x.N)
q.I(0,d.ga9D())
p=s
w=2
return A.b(E.Bb("sumulas",d.gfm(),q),$async$Tp)
case 2:t=p.a=f
w=r&&t.k(0,d.gfm())?3:4
break
case 3:p=s
w=5
return A.b(E.Bb("sumulas",d.gfm(),t),$async$Tp)
case 5:p.a=f
case 4:if(u.c!=null)u.l(new B.dk8(s,u,d,r))
H.jv("sumulas",d.gfm(),!1,null,!r,null)
return A.k(null,v)}})
return A.l($async$Tp,v)},
bHf(d){var w=this
if(d===w.as)return
w.l(new B.dkm(w,d))
if(d!==I.zN)w.zt(!0)},
zt(d){return this.blS(d)},
bUe(){return this.zt(!1)},
blS(a0){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$zt=A.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:if(a0)r.l(new B.dkc(r))
else r.l(new B.dkd(r))
t=4
q=r.a.c
h=$.b5().b
h===$&&A.e()
p=h.a3("sumulas").aB(0,y.a).ab("tribunal",q.d)
p=q.e.length===1?p.ab("tipo",C.c.gN(q.e)):p.iv("tipo",q.e)
o=C.b.q(r.w)
if(J.aq(o)!==0){n=A.bb(o,null)
if(n!=null)p=p.jr("numero.eq."+A.n(n)+",numero_proposta.eq."+A.n(n))
else{h=A.U("[%(),*]",!0,!1,!1,!1)
m=C.b.q(A.a5(o,h," "))
if(J.aq(m)!==0)p=p.jr("enunciado.ilike.%"+A.n(m)+"%,ramo.ilike.%"+A.n(m)+"%")}}l=r.r.length
k=r.as===I.anZ?J.e37(p,"peso_cobranca",!1):p
w=7
return A.b(J.eB1(k,"numero",!0,!1).q5(0,"numero_proposta",!0,!1).iV(l,l+50-1).aH(0,C.dq),$async$zt)
case 7:j=a2
h=J.dB(j,x.P)
g=A.N(h).i("ab<b7.E,u3>")
f=A.I(new A.ab(h,B.f8T(),g),g.i("at.E"))
i=f
if(r.c==null){w=1
break}r.l(new B.dke(r,i))
t=2
w=6
break
case 4:t=3
d=s.pop()
if(r.c==null){w=1
break}r.l(new B.dkf(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$zt,v)},
amr(d){var w=this.ax
if(w!=null)w.V(0)
this.ax=A.cD(C.dH,new B.dk9(this,d))},
a5M(d){return this.bVA(d)},
bVA(d){var w=0,v=A.m(x.H),u=this,t,s,r,q,p,o
var $async$a5M=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:H.jv("sumulas",d.gfm(),!0,null,null,null)
t=$.cR()
s=d.gfm()
r=u.a.c
q=d.as
q=q.length!==0?q:d.b
p=A.a([],x.s)
o=C.b.q(d.d)
if(o.length!==0)p.push(o)
o=C.b.q(d.c)
if(o.length!==0)p.push(o)
t.kF(A.a([Q.oY(null,null,null,r.w,R.f8,d.at,C.c.a5(p," \xb7 "),!1,d.b,"S\xfamula",T.po,"sumula-audio-"+s,!1,!0,null,null,null,"Audioaula \xb7 "+r.b,d.Q,d.a,d.z,q,d.x)],x.I))
t=u.c
w=t!=null?2:3
break
case 2:w=4
return A.b(A.xA(t,null,null,null),$async$a5M)
case 4:case 3:return A.k(null,v)}})
return A.l($async$a5M,v)},
bUb(d){var w=null,v=this.c
v.toString
A.dI(A3.nt,w,new B.dk7(this,d),w,v,!0,!0,!1,Ae.dL,w,w,!1,!1,x.H)},
A(d){var w=this,v=null,u="Buscar n\xfamero ou tema",t=w.a.c,s=A.ad(d,C.bw,x.w).w,r=w.d,q=t.w,p=x.p,o=A.F(A.a([new A.dV(new B.dkn(d),"Voltar",v),A.a1(new S.ox(t.b+" em \xe1udio",t.c,t.x,q,v),1)],p),C.i,v,C.d,C.e,0,v),n=w.gagp(),m=t.f,l=m===0,k=l?0:w.gagp()/m
l=l?0:C.k.a6(w.gagp()*100/m)
return A.bD(v,C.L,new A.aK(C.Q,v,C.Y,C.t,A.a([O.oc(v,r,v,v,A.a([new O.dm(new A.B(new A.P(8,s.r.b+8,16,0),o,v),v),new O.dm(new A.B(Ar.ed,Ab.ZS(new A.z("sumulas-audio-lista-progresso-"+t.a,x.O),q,k,v,l,""+n+" de "+m+" conclu\xeddas nesta categoria"),v),v),new O.dm(new A.B(U.DJ,K.ur(D.fnI,v,w.e,q,u,w.f,w.gamq(),v),v),v),new O.dm(new A.B(U.DJ,new A5.Em(w.as.b,q,new B.dko(w),I.aad,"sumulas-audio-ordenar",v),v),v),w.bUf()],p)),A_.HW("sumulas-audio-lista",q,180,new B.dkp(w),v,u,r),Aq.a72(D.ffT,q,24,r)],p),v),v,v,v)},
bUf(){var w,v,u,t=this,s=null
if(t.x)return D.dXJ
if(t.z)return A0.a_L(A.aP(A.x(A.a([C.ER,C.z,D.euh,C.a8,A.cK(C.cM,s,new B.dkj(t),s)],x.p),C.i,s,C.d,C.F,0,C.j),s,s,s),!1)
w=t.r
if(t.as===I.zN){v=A.a2(w).i("V<1>")
w=A.I(new A.V(w,t.gbsj(),v),v.i("L.E"))}v=w.length
if(v===0)return A0.a_L(A.aP(A.d(t.as===I.zN?"Nenhum favorito ainda. Toque no cora\xe7\xe3o de uma s\xfamula para ela aparecer aqui.":"Nenhuma s\xfamula encontrada.",s,s,s,s,s,C.bQ,C.I,s,s),s,s,s),!1)
u=t.y?1:0
return new A.iJ(F.uE,A4.KN(new B.dkk(t,w),v+u,s,new B.dkl()),s)}}
B.UD.prototype={
J(){return new B.b0b(new A.cq(C.aX,$.aA()))},
gaq(){return this.d}}
B.b0b.prototype={
m(){var w=this.d
w.a4$=$.aA()
w.Y$=0
this.Z()},
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=B.epZ(C.b.q(n.e)),k=n.a
if(l.length===0)w=k.w
else{k=k.w
v=A.a2(k).i("V<1>")
w=A.I(new A.V(k,new B.cVG(l),v),v.i("L.E"))}k=n.a
v=k.c
u=x.O
t=x.p
k=A.a([new A.dV(new B.cVH(d),"Voltar",new A.z("voltar-tela-atalho-"+v,u)),C.U,A.am(k.f,k.r,m,m,m,28),C.ah,A.a1(A.d(k.d,m,1,C.x,m,m,C.km,m,m,m),1)],t)
s=n.a.w.length
if(s!==0)k.push(A.d(""+w.length+" de "+s,m,m,m,m,m,F.UR,m,m,m))
k=A.F(k,C.i,m,C.d,C.e,0,m)
s=n.a
r=A.d(s.e,m,m,m,m,m,Ag.AP,m,m,m)
q=s.d
p=s.r
p=K.ur(new A.z("busca-tela-atalho-"+s.c,u),m,n.d,p,"Buscar em "+q,m,new B.cVI(n),m)
o=w.length
if(o===0){if(s.w.length===0){s=s.x
if(s.length===0)s="Nada aqui ainda."}else s='Nada encontrado para "'+C.b.q(n.e)+'" em '+q+". Limpe a busca para ver tudo."
s=new A.B(P.yu,A.d(s,m,m,m,m,m,A7.Jh,C.I,m,m),m)}else s=A.jO(!0,m,m,new B.cVJ(n,w),o,m,m,m,P.yt,m,m,C.B)
return A.bD(m,C.L,A.cp(!0,A.aP(new A.b6(C.i8,A.x(A.a([new A.B(P.uF,k,m),new A.B(P.uH,r,m),new A.B(P.uG,p,m),A.a1(s,1)],t),C.n,m,C.d,C.e,0,C.j),m),m,m,m),C.W,!0),m,m,new A.z("tela-atalho-aprenda-audio-"+v,u))}}
var z=a.updateTypes(["C(b2<c,fF>)","~()","~(c)","C(u3)","C(fF)","C(t8)","Bg<O<u3>>(A)","h(A,fV<O<u3>>)","~(ok)","p(p,fF)","p(p,t8)","p(b2<c,fF>,b2<c,fF>)","UR(A)","UD(A)","C(eI)","u3(X<c,@>)"])
B.dRv.prototype={
$1(d){var w,v,u,t
if(x.j.b(d)){w=A.a([],x.s)
for(v=J.ag(d);v.t();){u=v.gC(v)
t=u==null?null:C.b.q(J.a0(u))
w.push(t==null?"":t)}}else w=C.u
return w},
$S:365}
B.dEv.prototype={
$0(){var w=this.a
w.z=this.b
w.Q=this.c},
$S:0}
B.dEn.prototype={
$0(){var w,v,u,t,s,r,q=this,p=q.b
p.Q=q.a.a
w=q.c
v=J.w(p.gk0(),w.gfm())
u=A.ci(p.gk0(),x.N,x.T)
w=w.gfm()
t=v==null
s=t?null:v.a
if(s==null)s=0
r=t?null:v.b
t=t?null:v.d
if(t==null)t=0
u.n(0,w,new H.fF(s,r===!0,!q.d,t))
p.z=u},
$S:0}
B.dEu.prototype={
$0(){var w=this,v=w.a,u=A.ci(v.gk0(),x.N,x.T),t=w.e,s=t==null,r=s?null:t.c
t=s?null:t.d
if(t==null)t=0
u.n(0,w.b,new H.fF(w.c,w.d,r===!0,t))
return v.z=u},
$S:0}
B.dEq.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.dEr.prototype={
$0(){var w=this.a
w.x=D.QA
w.y=!1},
$S:0}
B.dEs.prototype={
$0(){return this.a.y=!0},
$S:0}
B.dEt.prototype={
$0(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$$0=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
m=$.b5().b
m===$&&A.e()
q=m.a3("sumulas").aB(0,y.a).rt("audio_url","is",null).WE("audio_url","")
m=r.b
l=C.b.q(m)
k=A.U("[%(),*]",!0,!1,!1,!1)
p=C.b.q(A.a5(l,k," "))
o=A.bb(p,null)
q=o!=null?q.jr("numero.eq."+A.n(o)+",numero_proposta.eq."+A.n(o)):q.jr("enunciado.ilike.%"+A.n(p)+"%,ramo.ilike.%"+A.n(p)+"%,tribunal.ilike.%"+A.n(p)+"%")
w=7
return A.b(J.e37(q,"peso_cobranca",!1).bH(30).aH(0,C.bf),$async$$0)
case 7:n=e
l=r.a
if(l.c==null||l.r!==m){w=1
break}l.l(new B.dEo(l,n))
t=2
w=6
break
case 4:t=3
i=s.pop()
m=r.a
if(m.c!=null&&m.r===r.b)m.l(new B.dEp(m))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$0,v)},
$S:3}
B.dEo.prototype={
$0(){var w,v,u,t,s,r=this.a,q=A.a([],x.A)
for(v=J.ag(this.b),u=x.f,t=x.N,s=x.z;v.t();){w=v.gC(v)
J.bf(q,B.cQr(A.bX(u.a(w),t,s)))}r.x=q
r.y=!1},
$S:0}
B.dEp.prototype={
$0(){var w=this.a
w.x=D.QA
w.y=!1},
$S:0}
B.dEx.prototype={
$1(d){var w=this.a
return w.length===0||C.b.k(d.b.toLowerCase(),w)||C.b.k(d.c.toLowerCase(),w)},
$S:z+5}
B.dEz.prototype={
$0(){return this.a.ol("alta")},
$S:0}
B.dEA.prototype={
$0(){return this.a.ol("favoritos")},
$S:0}
B.dEB.prototype={
$0(){return this.a.ol("recentes")},
$S:0}
B.dEy.prototype={
$0(){return this.a.ol("desempenho")},
$S:0}
B.dED.prototype={
$0(){return this.a.Tq(this.b)},
$S:0}
B.dEC.prototype={
$0(){return this.a.bVL(this.b)},
$S:0}
B.dEE.prototype={
$0(){return this.a.NU(this.b)},
$S:0}
B.dEF.prototype={
$0(){var w=this.a
return Z.Ae(w.f,w.e)},
$S:0}
B.dEw.prototype={
$1(d){var w
if(d.b.b){w=B.au8(d.a)
w=w==null?null:w.a
w=w===this.a.a}else w=!1
return w},
$S:z+0}
B.dEm.prototype={
$1(d){return A.tm(new B.dEl(this.a,this.c,d),this.b,x.F)},
$S:z+6}
B.dEl.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=this,m=null
if(e.a!==C.nv)return A.v(m,A.x(A.a([A.d(n.b.b+" em \xe1udio",m,m,m,m,m,An.fl,m,m,m),C.ai,D.eoi,C.J,D.b9U],x.p),C.as,m,C.d,C.F,0,C.j),C.h,m,m,W.KO,m,m,m,m,D.a1H,m,m,m)
if(e.c!=null||e.b==null)return A.v(m,A.x(A.a([D.etp,C.a8,A.cK(Am.B8,m,new B.dEj(n.c),m)],x.p),C.i,m,C.d,C.F,0,C.j),C.h,m,m,W.KO,m,m,m,m,D.a1H,m,m,m)
w=e.b
w.toString
v=A.a([],x.n)
for(u=J.ag(w),t=x.s;u.t();){s=u.gC(u)
r=s.gfm()
q=s.a
p=A.a([],t)
o=s.d
if(o.length!==0)p.push(o)
o=s.c
if(o.length!==0)p.push(o)
p=C.c.a5(p," \xb7 ")
if(s.x.length===0)s=s.e==="vinculante"&&s.f===14
else s=!0
v.push(new V.ok(r,q,p,s))}return new V.En(n.b.b+" em \xe1udio","sumulas",v,new B.dEk(n.a,n.c,w),m)},
$S:z+7}
B.dEj.prototype={
$0(){return A.af(this.a,!1).cb()},
$S:0}
B.dEk.prototype={
$1(d){A.af(this.b,!1).cb()
this.a.JY(J.edl(this.c,new B.dEi(d)).gfm(),!1)},
$S:z+8}
B.dEi.prototype={
$1(d){return d.gfm()===this.a.b},
$S:z+3}
B.dE6.prototype={
$1(d){return d.b},
$S:z+4}
B.dE7.prototype={
$1(d){return!d.b&&d.a>0},
$S:z+4}
B.dE8.prototype={
$2(d,e){return d+e.d},
$S:z+9}
B.dEa.prototype={
$2(d,e){return d+e.f},
$S:z+10}
B.dEb.prototype={
$0(){return this.a.ol("recentes")},
$S:0}
B.dEc.prototype={
$0(){return this.a.NU(this.b)},
$S:0}
B.dEd.prototype={
$1(d){return d.b.c},
$S:z+0}
B.dEe.prototype={
$0(){return this.a.amO(this.b.a)},
$S:0}
B.dEf.prototype={
$1(d){return d.b.d>0},
$S:z+0}
B.dEg.prototype={
$2(d,e){return C.m.ad(e.b.d,d.b.d)},
$S:z+11}
B.dEh.prototype={
$0(){return this.a.amO(this.b.a)},
$S:0}
B.dE9.prototype={
$0(){return this.a.amO(A.n(J.w(this.b,"chave")))},
$S:0}
B.csW.prototype={
$0(){return A.af(this.b,!1).al(A.bn(new B.csU(this.a),null,x.z))},
$S:0}
B.csU.prototype={
$1(d){return new B.UR(this.a.c,null)},
$S:z+12}
B.dkg.prototype={
$1(d){var w
if(d.b.b){w=B.au8(d.a)
w=w==null?null:w.a
w=w===this.a.a.c.a}else w=!1
return w},
$S:z+0}
B.dkb.prototype={
$0(){var w,v,u=this.a,t=this.b
u.ay=t
w=A.cw(this.c,x.N)
for(t=J.dw(t),t=t.gU(t);t.t();){v=t.gC(t)
if(v.b.c)w.E(0,v.a)}u.at=w},
$S:0}
B.dka.prototype={
$0(){var w,v=this,u=v.a,t=A.ci(u.gk0(),x.N,x.T),s=v.c,r=v.d,q=r==null,p=q?null:r.b
p=p===!0||s>=95
w=q?null:r.c
r=q?null:r.d
if(r==null)r=0
t.n(0,v.b,new H.fF(s,p,w===!0,r))
return u.ay=t},
$S:0}
B.dk8.prototype={
$0(){var w,v,u,t,s,r,q=this,p=q.b
p.at=q.a.a
w=q.c
v=J.w(p.gk0(),w.gfm())
u=A.ci(p.gk0(),x.N,x.T)
w=w.gfm()
t=v==null
s=t?null:v.a
if(s==null)s=0
r=t?null:v.b
t=t?null:v.d
if(t==null)t=0
u.n(0,w,new H.fF(s,r===!0,!q.d,t))
p.ay=u},
$S:0}
B.dkm.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.dkc.prototype={
$0(){var w=this.a
w.x=!0
w.Q=w.z=!1
C.c.a9(w.r)},
$S:0}
B.dkd.prototype={
$0(){return this.a.y=!0},
$S:0}
B.dke.prototype={
$0(){var w=this.a,v=this.b
C.c.v(w.r,v)
w.Q=v.length<50
w.y=w.x=!1},
$S:0}
B.dkf.prototype={
$0(){var w=this.a
w.z=w.r.length===0
w.y=w.x=!1},
$S:0}
B.dk9.prototype={
$0(){var w=this.a
w.w=this.b
w.zt(!0)},
$S:0}
B.dk7.prototype={
$1(d){var w,v=this,u=null,t=v.b,s=x.p,r=A.a([A.aP(A.v(u,u,C.h,u,u,new A.t(Ao.dT,u,u,A.r(999),u,u,C.l),u,5,u,u,u,u,u,44),u,u,u),C.J,A.d(t.a,u,u,u,u,u,Al.cJ,u,u,u)],s),q=t.d
if(q.length!==0)C.c.v(r,A.a([C.aa,A.d(q,u,u,u,u,u,A.ae(u,u,v.a.a.c.w,u,u,u,u,u,u,u,u,12.5,u,u,C.q,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)],s))
r.push(C.z)
r.push(new A.bR(1,C.ap,A.dp(A.d(t.b,u,u,u,u,u,F.UZ,u,u,u),u,C.E,u,u,u,u,!1,C.B),u))
q=t.x.length===0
if(q)w=t.e==="vinculante"&&t.f===14
else w=!0
if(w){w=v.a
C.c.v(r,A.a([C.by,Ai.dd(I.a4I,D.few,D.evl,new B.dk6(w,t,d),A.c_(w.a.c.w,u,u,u,u,u,u,A6.wl,u,u,new A.bl(A.r(14),C.A),u,u,u))],s))}if(q)t=!(t.e==="vinculante"&&t.f===14)
else t=!1
if(t){t=v.a
q=t.a.c.w.j(0.14)
w=A.r(14)
C.c.v(r,A.a([C.by,A.v(u,A.F(A.a([A.am(C.d1,t.a.c.w,u,u,u,20),C.ah,D.bbG],s),C.i,u,C.d,C.e,0,u),C.h,u,u,new A.t(q,u,u,w,u,u,C.l),u,u,u,u,C.hy,u,u,u)],s))}return A.cp(!0,new A.B(F.Nt,A.x(r,C.n,u,C.d,C.F,0,C.j),u),C.W,!0)},
$S:51}
B.dk6.prototype={
$0(){var w=0,v=A.m(x.H),u=this,t,s,r,q,p,o,n,m,l,k,j,i
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:l=u.b
k=l.e==="vinculante"&&l.f===14
j=u.c
i=A.af(j,!0).c
i.toString
A.af(j,!1).cb()
H.jv("sumulas",l.gfm(),!0,null,null,null)
j=$.cR()
t=l.gfm()
s=u.a.a.c
r=l.x
r=r.length!==0?r:y.e
q=l.z
if(!(q.length!==0))q=k?D.ceu:C.eO
p=l.Q
if(!p.gbE(p))p=k?D.d0J:C.et
o=l.as
o=o.length!==0?o:l.b
n=A.a([],x.s)
m=C.b.q(l.d)
if(m.length!==0)n.push(m)
m=C.b.q(l.c)
if(m.length!==0)n.push(m)
j.kF(A.a([Q.oY(null,null,null,s.w,R.f8,l.at,C.c.a5(n," \xb7 "),!1,l.b,"S\xfamula",T.po,"sumula-audio-"+t,!1,!0,null,null,null,"Audioaula \xb7 "+s.b,p,l.a,q,o,r)],x.I))
w=i.e!=null?2:3
break
case 2:w=4
return A.b(A.xA(i,null,null,null),$async$$0)
case 4:case 3:return A.k(null,v)}})
return A.l($async$$0,v)},
$S:3}
B.dkn.prototype={
$0(){return A.af(this.a,!1).dd()},
$S:0}
B.dko.prototype={
$1(d){return this.a.bHf(A.azS(I.a9I,d))},
$S:2}
B.dkp.prototype={
$0(){var w=this.a
return Z.Ae(w.d,w.f)},
$S:0}
B.dkj.prototype={
$0(){return this.a.zt(!0)},
$S:0}
B.dkl.prototype={
$2(d,e){return C.a_},
$S:11}
B.dkk.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=this.b
if(e>=l.length)return I.a2a
w=l[e]
l=this.a
v=J.w(l.gk0(),w.gfm())
u=A.a([],x.s)
t=w.d
if(t.length!==0)u.push(t)
u.push(E.b73(w.ax).a)
t=v==null
s=t?m:v.a
if((s==null?0:s)>0)u.push(v.b?"Conclu\xedda":""+v.a+"% ouvido")
u.push(w.b)
u=C.c.a5(u," \xb7 ")
s=l.a.c
r=w.gasJ()
q=t?m:v.b
t=t?m:v.a
t=(t==null?0:t)>0?v.a/100:m
p=l.ah9(w)
o=w.gfm()
n=x.O
return K.p5(56,new A.z("sumulas-audio-favorito-"+w.gfm(),n),new A.z("sumulas-audio-item-"+o,n),q===!0,s.w,r,p,m,new B.dkh(l,w),new B.dki(l,w),t,m,u,w.a,m)},
$S:329}
B.dkh.prototype={
$0(){return this.a.Tp(this.b)},
$S:0}
B.dki.prototype={
$0(){var w=this.b,v=this.a
return w.x.length===0?v.bUb(w):v.a5M(w)},
$S:0}
B.dMu.prototype={
$1(d){var w=this
return new B.UD(w.a,w.b,w.c,w.d,w.e,w.f,w.r,null)},
$S:z+13}
B.cVG.prototype={
$1(d){return C.b.k(B.epZ(d.a+" "+d.b),this.a)},
$S:z+14}
B.cVH.prototype={
$0(){return A.af(this.a,!1).dd()},
$S:0}
B.cVI.prototype={
$1(d){var w=this.a
return w.l(new B.cVy(w,d))},
$S:2}
B.cVy.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.cVJ.prototype={
$2(d,e){var w,v,u,t=null,s=this.b[e],r=s.d
if(r==null)r=this.a.a.r
w=s.e==null
v=w?C.ba:Y.iT
u=w?t:new B.cVx(d,s)
return new A.B(C.bM,K.p5(56,t,t,!1,r,!w,t,s.c,t,u,t,t,s.b,s.a,v),t)},
$S:85}
B.cVx.prototype={
$0(){A.af(this.a,!1).cb()
this.b.e.$0()},
$S:0};(function installTearOffs(){var w=a._static_1,v=a._instance_0u,u=a._instance_1u
w(B,"f8T","eRG",15)
var t
v(t=B.aqn.prototype,"gay5","bgO",1)
u(t,"gamq","amr",2)
u(t=B.apR.prototype,"gbsj","ah9",3)
v(t,"gay0","bgL",1)
v(t,"gbUc","bUd",1)
u(t,"gamq","amr",2)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.T,[B.t8,B.u3])
w(A.bA,[B.dRv,B.dEx,B.dEw,B.dEm,B.dEk,B.dEi,B.dE6,B.dE7,B.dEd,B.dEf,B.csU,B.dkg,B.dk7,B.dko,B.dMu,B.cVG,B.cVI])
w(A.Q,[B.M2,B.UR,B.UD])
w(A.Z,[B.aqn,B.apR,B.b0b])
w(A.c7,[B.dEv,B.dEn,B.dEu,B.dEq,B.dEr,B.dEs,B.dEt,B.dEo,B.dEp,B.dEz,B.dEA,B.dEB,B.dEy,B.dED,B.dEC,B.dEE,B.dEF,B.dEj,B.dEb,B.dEc,B.dEe,B.dEh,B.dE9,B.csW,B.dkb,B.dka,B.dk8,B.dkm,B.dkc,B.dkd,B.dke,B.dkf,B.dk9,B.dk6,B.dkn,B.dkp,B.dkj,B.dkh,B.dki,B.cVH,B.cVy,B.cVx])
w(A.co,[B.dEl,B.dE8,B.dEa,B.dEg,B.dkl,B.dkk,B.cVJ])
v(B.aTj,A.R)})()
A.bm(b.typeUniverse,JSON.parse('{"UR":{"Q":[],"h":[]},"UD":{"Q":[],"h":[]},"M2":{"Q":[],"h":[]},"aqn":{"Z":["M2"]},"aTj":{"R":[],"h":[]},"apR":{"Z":["UR"]},"b0b":{"Z":["UD"]}}'))
var y={e:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/sumulas/sv-14-droll-barge.mp3",a:"tribunal,tipo,numero,numero_proposta,enunciado,situacao,ramo,audio_url,audio_duracao_segundos,peso_cobranca,audio_transcricao,audio_roteiro,audio_ideia_central,audio_resumo_cornell,audio_formula,audio_termos"}
var x=(function rtii(){var w=A.G
return{c:w("fl<E?>"),I:w("o<jl>"),t:w("o<Y>"),n:w("o<ok>"),Y:w("o<eI>"),E:w("o<O<c>>"),s:w("o<c>"),R:w("o<ij>"),p:w("o<h>"),A:w("o<u3>"),F:w("O<u3>"),j:w("O<@>"),P:w("X<c,@>"),f:w("X<@,@>"),w:w("dc"),T:w("fF"),N:w("c"),D:w("pu"),O:w("z<c>"),u:w("V<t8>"),q:w("fC"),z:w("@"),S:w("p"),v:w("p?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.a1H=new A.P(20,28,20,40)
D.fiy=new A.z("sumulas-busca-esqueleto",x.O)
D.b9R=new K.qZ(8,D.fiy)
D.fn1=new A.z("sumulas-folha-esqueleto",x.O)
D.b9U=new K.qZ(5,D.fn1)
D.eiO=new A.H("Audioaula desta s\xfamula em produ\xe7\xe3o. Ela aparece aqui assim que o \xe1udio ficar pronto.",null,Ah.ayl,null,null,null,null,null,null,null,null)
D.bbG=new A.aQ(1,C.P,D.eiO,null)
D.bvj=new A.a7(Ac.brD,null,C.a4,null,null,null)
D.bgD=new E.Y(0,0,1.08,"A \xc1gora apresenta.",G.c2,null)
D.beC=new E.Y(0,1.08,5.8,"O inqu\xe9rito sigiloso que n\xe3o pode esconder a prova da defesa.",G.b6,null)
D.bhh=new E.Y(0,6.1,9.1,"S\xfamula Vinculante quatorze do Supremo Tribunal Federal.",G.c2,null)
D.bfA=new E.Y(1,9.88,10.66,"Imagine a cena.",G.b6,null)
D.blD=new E.Y(1,11.06,14.7,"O advogado chega \xe0 delegacia para defender o cliente investigado.",F.w,null)
D.bnf=new E.Y(1,15.14,16.5,"Ele pede para ver o inqu\xe9rito.",F.w,null)
D.bfw=new E.Y(1,16.96,18.18,"A resposta vem seca.",F.w,null)
D.boE=new E.Y(1,18.66,19.82,"Est\xe1 em sigilo, doutor.",F.w,null)
D.be1=new E.Y(1,20.2,21.16,"N\xe3o pode ver nada.",F.w,null)
D.bo1=new E.Y(1,21.9,25.46,"Essa frase, dita assim, de forma gen\xe9rica, est\xe1 errada.",F.w,null)
D.bgE=new E.Y(1,25.72,30.58,"E \xe9 exatamente esse erro que a S\xfamula Vinculante quatorze corrige.",F.w,null)
D.bkM=new E.Y(2,31.22,32.72,"Primeiro, o texto oficial.",G.b6,null)
D.beT=new E.Y(2,33.54,50.54,"\xc9 direito do defensor, no interesse do representado, ter acesso amplo aos elementos de prova que, j\xe1 documentados em procedimento investigat\xf3rio realizado por \xf3rg\xe3o com compet\xeancia de pol\xedcia judici\xe1ria, digam respeito ao exerc\xedcio do direito de defesa.",A1.jz,null)
D.bmT=new E.Y(2,51.24,54.56,"Guarde tr\xeas palavras, porque a prova mora nelas.",F.w,null)
D.bit=new E.Y(2,55,55.64,"Defensor.",G.eH,null)
D.bjy=new E.Y(2,56.2,57.48,"J\xe1 documentados.",G.eH,null)
D.beM=new E.Y(2,57.86,58.56,"Defesa.",G.eH,null)
D.bpr=new E.Y(3,59.22,61.26,"Segundo, o que a s\xfamula protege.",G.b6,null)
D.bji=new E.Y(3,61.86,65.44,"Ela protege o direito de defesa de verdade, n\xe3o no papel.",F.w,null)
D.beY=new E.Y(3,66.04,67.84,"Ningu\xe9m se defende no escuro.",F.w,null)
D.bif=new E.Y(3,68.34,83.92,"Se a pol\xedcia j\xe1 ouviu testemunha, j\xe1 juntou laudo, j\xe1 documentou uma prova contra o investigado, o defensor precisa conhecer esse material para orientar o cliente, pedir dilig\xeancia, impugnar ilegalidade e preparar a estrat\xe9gia.",F.w,null)
D.bne=new E.Y(3,84.38,89.32,"Sem acesso, a ampla defesa vira frase bonita na Constitui\xe7\xe3o.",F.w,null)
D.biV=new E.Y(4,90,92.46,"Terceiro, o ponto que mais cai em prova.",G.b6,null)
D.bfo=new E.Y(4,93.16,94.28,"J\xe1 documentados.",F.w,null)
D.bjL=new E.Y(4,94.78,97.82,"A s\xfamula n\xe3o entrega o futuro da investiga\xe7\xe3o.",F.w,null)
D.bi5=new E.Y(4,98.38,107.22,"Dilig\xeancia em andamento, ainda n\xe3o documentada, pode continuar sigilosa quando revelar comprometeria a efici\xeancia da apura\xe7\xe3o.",F.w,null)
D.blp=new E.Y(4,107.72,107.98,"Exemplo simples.",F.w,null)
D.bjS=new E.Y(4,108.28,111,"A intercepta\xe7\xe3o autorizada ainda est\xe1 acontecendo.",F.w,null)
D.bli=new E.Y(4,111.48,114.1,"A defesa n\xe3o tem direito de acompanhar ao vivo.",F.w,null)
D.bg_=new E.Y(4,114.62,120.82,"Mas, depois que o resultado entra nos autos e vira elemento documentado, o acesso passa a ser a regra.",F.w,null)
D.bee=new E.Y(5,121.54,124.7,"Quarto, sigilo n\xe3o \xe9 senha para negar tudo.",G.b6,null)
D.blA=new E.Y(5,125.28,132.16,"O inqu\xe9rito pode ser sigiloso para o p\xfablico e, mesmo assim, aberto ao defensor na parte j\xe1 documentada.",F.w,null)
D.bmz=new E.Y(5,132.16,137,"Sigilo protege a investiga\xe7\xe3o de terceiros e das dilig\xeancias futuras.",F.w,null)
D.blo=new E.Y(5,137.38,142.18,"N\xe3o transforma prova j\xe1 juntada em segredo contra o pr\xf3prio investigado.",F.w,null)
D.bnT=new E.Y(5,142.68,148.42,"Na quest\xe3o de prova, desconfie de alternativa que diz sigilo, logo acesso negado.",F.w,null)
D.bgp=new E.Y(5,148.9,150.4,"Quase sempre \xe9 pegadinha.",F.w,null)
D.bi_=new E.Y(6,151.1,153.76,"Quinto, o Estatuto da OAB anda junto.",G.b6,null)
D.bjC=new E.Y(6,154.36,167.5,"O artigo s\xe9timo, inciso quatorze, garante ao advogado examinar autos de flagrante e de investiga\xe7\xf5es de qualquer natureza, findos ou em andamento, podendo copiar pe\xe7as e tomar apontamentos.",F.w,null)
D.bjA=new E.Y(6,168.1,172.96,"Se os autos est\xe3o sujeitos a sigilo, o par\xe1grafo dez exige procura\xe7\xe3o.",F.w,null)
D.bnX=new E.Y(6,173.36,183.64,"E o par\xe1grafo onze permite delimitar s\xf3 os elementos ligados a dilig\xeancias em andamento e ainda n\xe3o documentados, quando houver risco para a apura\xe7\xe3o.",F.w,null)
D.bfn=new E.Y(6,184.14,185.22,"Perceba a harmonia.",F.w,null)
D.bmp=new E.Y(6,185.22,190.12,"A lei e a s\xfamula dizem a mesma coisa, com a mesma fronteira.",F.w,null)
D.bl7=new E.Y(7,191.4,192.22,"Sexto, exemplo de prova.",G.b6,null)
D.bfP=new E.Y(7,192.9,202.18,"Delegado nega ao advogado, com procura\xe7\xe3o, c\xf3pia de depoimentos e laudos j\xe1 juntados ao inqu\xe9rito sigiloso, alegando apenas o sigilo.",F.w,null)
D.bo5=new E.Y(7,202.8,205.14,"Isso viola a S\xfamula Vinculante quatorze.",F.w,null)
D.boR=new E.Y(7,205.9,206.96,"Agora troque o fato.",F.w,null)
D.blc=new E.Y(7,207.54,213.26,"O advogado quer saber qual ser\xe1 a pr\xf3xima busca e apreens\xe3o, ainda n\xe3o realizada.",F.w,null)
D.bfF=new E.Y(7,213.26,220,"A\xed a negativa \xe9 leg\xedtima, porque n\xe3o existe elemento j\xe1 documentado, existe dilig\xeancia futura.",F.w,null)
D.bmZ=new E.Y(8,220.72,223.06,"S\xe9timo, e se negarem mesmo assim.",G.b6,null)
D.bjY=new E.Y(8,223.64,232.02,"A defesa pode buscar o juiz competente e, contra ato que contrarie s\xfamula vinculante, cabe reclama\xe7\xe3o ao Supremo Tribunal Federal.",F.w,null)
D.bhd=new E.Y(8,232.52,244.4,"Negar acesso com inten\xe7\xe3o de prejudicar a defesa ainda pode gerar responsabiliza\xe7\xe3o por abuso de autoridade, nos termos do Estatuto da OAB e da Lei de Abuso de Autoridade.",F.w,null)
D.bkq=new E.Y(8,245.08,249.78,"Em prova, a via cl\xe1ssica cobrada \xe9 a reclama\xe7\xe3o constitucional.",F.w,null)
D.boo=new E.Y(9,250.42,253.02,"Para fechar, a frase que resolve a quest\xe3o.",G.b6,null)
D.bhE=new E.Y(9,253.8,256.56,"Prova j\xe1 documentada, defesa enxerga.",F.w,null)
D.bhC=new E.Y(9,257.08,261.54,"Dilig\xeancia em andamento e n\xe3o documentada, sigilo pode proteger.",G.c2,null)
D.bg8=new E.Y(9,262.04,262.66,"Repita comigo.",G.c2,null)
D.bgs=new E.Y(9,263.28,265.46,"Documentou, abriu para a defesa.",G.c2,null)
D.bjn=new E.Y(9,266.02,269.2,"N\xe3o documentou e est\xe1 em andamento, pode delimitar.",F.w,null)
D.boF=new E.Y(9,269.2,281.72,"Essa \xe9 a S\xfamula Vinculante quatorze, uma das mais cobradas em OAB e concursos, porque junta Constitui\xe7\xe3o, processo penal e prerrogativa da advocacia numa regra s\xf3.",F.w,null)
D.ceu=w([D.bgD,D.beC,D.bhh,D.bfA,D.blD,D.bnf,D.bfw,D.boE,D.be1,D.bo1,D.bgE,D.bkM,D.beT,D.bmT,D.bit,D.bjy,D.beM,D.bpr,D.bji,D.beY,D.bif,D.bne,D.biV,D.bfo,D.bjL,D.bi5,D.blp,D.bjS,D.bli,D.bg_,D.bee,D.blA,D.bmz,D.blo,D.bnT,D.bgp,D.bi_,D.bjC,D.bjA,D.bnX,D.bfn,D.bmp,D.bl7,D.bfP,D.bo5,D.boR,D.blc,D.bfF,D.bmZ,D.bjY,D.bhd,D.bkq,D.boo,D.bhE,D.bhC,D.bg8,D.bgs,D.bjn,D.boF],x.t)
D.aR1=new B.t8("vinculantes","Vinculantes","As que obrigam todo o Judici\xe1rio e a Administra\xe7\xe3o","STF",N.agt,64,3,C.o,C.er)
D.aR0=new B.t8("stf","STF","Supremo Tribunal Federal, mat\xe9ria constitucional","STF",N.mG,736,2,C.an,C.eg)
D.aR2=new B.t8("stj","STJ","Superior Tribunal de Justi\xe7a, lei federal","STJ",N.mG,676,2,C.bl,C.c8)
D.aR_=new B.t8("tst","TST","Tribunal Superior do Trabalho","TST",N.mG,463,1,C.fe,C.il)
D.aR4=new B.t8("tse","TSE","Tribunal Superior Eleitoral","TSE",N.mG,73,1,C.jY,C.nR)
D.aR3=new B.t8("stm","STM","Superior Tribunal Militar","STM",N.mG,18,1,C.xJ,C.P0)
D.Fr=w([D.aR1,D.aR0,D.aR2,D.aR_,D.aR4,D.aR3],A.G("o<t8>"))
D.QA=w([],x.A)
D.clU=w(["Situa\xe7\xe3o","Defesa acessa?"],x.s)
D.cHD=w(["Prova j\xe1 documentada nos autos","Sim, acesso amplo"],x.s)
D.csl=w(["Dilig\xeancia em andamento, n\xe3o documentada","Pode ficar sigilosa"],x.s)
D.cc0=w(["Resultado da dilig\xeancia juntado aos autos","Sim, virou documentado"],x.s)
D.ctO=w([D.cHD,D.csl,D.cc0],x.E)
D.dZJ=new M.pu("A fronteira da SV 14",D.clU,D.ctO)
D.ceD=w(["Dispositivo","Regra"],x.s)
D.cfc=w(["Inciso XIV","Examinar autos, copiar pe\xe7as e tomar apontamentos"],x.s)
D.ciQ=w(["\xa7 10","Autos sigilosos exigem procura\xe7\xe3o"],x.s)
D.ctp=w(["\xa7 11","Delimitar s\xf3 dilig\xeancia em andamento n\xe3o documentada"],x.s)
D.ccf=w([D.cfc,D.ciQ,D.ctp],x.E)
D.dZK=new M.pu("Estatuto da OAB, art. 7\xba",D.ceD,D.ccf)
D.cWj=w(["Documentou?","Resultado"],x.s)
D.ceH=w(["Documentou","Abriu para a defesa"],x.s)
D.cHk=w(["N\xe3o documentou, em andamento","Pode delimitar"],x.s)
D.cHp=w([D.ceH,D.cHk],x.E)
D.dZI=new M.pu("Para fechar",D.cWj,D.cHp)
D.d0J=new A.dx([4,D.dZJ,6,D.dZK,9,D.dZI],A.G("dx<p,pu>"))
D.ei8=new A.H("Nenhuma s\xfamula com \xe1udio com esse nome.",null,X.wC,C.I,null,null,null,null,null,null,null)
D.dm3=new A.B(Ak.ju,D.ei8,null)
D.fg4=new A.z("sumulas-audio-esqueleto-lista",x.O)
D.b9W=new K.qZ(8,D.fg4)
D.dXL=new O.dm(D.b9W,null)
D.dXJ=new A.iJ(F.uE,D.dXL,null)
D.eoA=new A.H("S\xfamula n\xe3o encontrada agora.",null,null,null,null,null,null,null,null,null,null)
D.dYn=new A.et(D.eoA,null,null,null,null,null,null,null,null,null,null,null,null,C.ab,!1,null,null,null,C.t,null)
D.esS=new A.H("Audioaula desta s\xfamula ainda em produ\xe7\xe3o.",null,null,null,null,null,null,null,null,null,null)
D.dYq=new A.et(D.esS,null,null,null,null,null,null,null,null,null,null,null,null,C.ab,!1,null,null,null,C.t,null)
D.erC=new A.H("N\xe3o foi poss\xedvel abrir esta s\xfamula agora.",null,null,null,null,null,null,null,null,null,null)
D.dYO=new A.et(D.erC,null,null,null,null,null,null,null,null,null,null,null,null,C.ab,!1,null,null,null,C.t,null)
D.eoi=new A.H("Carregando as s\xfamulas da categoria\u2026",null,C.bQ,null,null,null,null,null,null,null,null)
D.etp=new A.H("N\xe3o foi poss\xedvel carregar as s\xfamulas agora.",null,Ad.awr,C.I,null,null,null,null,null,null,null)
D.euh=new A.H("N\xe3o foi poss\xedvel carregar as s\xfamulas.",null,C.bu,null,null,null,null,null,null,null,null)
D.evl=new A.H("Ouvir audioaula",null,Aj.bY,null,null,null,null,null,null,null,null)
D.eA1=new S.ox("Categorias","Vinculantes primeiro, depois por tribunal",C.ck,C.o,null)
D.eA3=new S.ox("S\xfamulas com \xe1udio","Toque para ouvir",C.d1,C.o,null)
D.few=new A.z("sumulas-audio-ouvir",x.O)
D.ffT=new A.z("voltar-topo-sumulas-audio",x.O)
D.fnI=new A.z("sumulas-audio-busca",x.O)})()};
(a=>{a["ta7VQOFyV1hi79XCfultfo+lgE4="]=a.current})($__dart_deferred_initializers__);