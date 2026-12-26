((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,A2,T,A3,A4,A5,I,A6,U,V,A7,A8,A9,Aa,Ab,Ac,L,P,Ad,Ae,Af,Ag,E,F,M,Ah,B={
rl(d){var w=d==null?null:C.b.q(J.a1(d))
return w==null?"":w},
eFz(d){var w,v,u,t,s,r,q,p,o=null,n=x.f,m=n.b(d)?J.w(d,"frases"):o
if(!x.j.b(m))return C.eF
w=A.a([],x.t)
for(v=J.aj(m);v.t();){u=v.gC(v)
if(n.b(u)){t=J.P(u)
s=t.h(u,"paragrafo")
if(typeof s=="number")s=C.l.a8(s)
else{s=s==null?o:C.b.q(J.a1(s))
s=A.b8(s==null?"":s,o)}if(s==null)s=0
r=A.c7(t.h(u,"inicio"))
if(r==null)r=o
if(r==null)r=0
q=A.c7(t.h(u,"fim"))
if(q==null)q=o
if(q==null)q=0
p=t.h(u,"texto")
p=p==null?o:C.b.q(J.a1(p))
if(p==null)p=""
t=t.h(u,"formato")
t=t==null?o:C.b.q(J.a1(t))
switch(t==null?"":t){case"titulo":t=G.aZ
break
case"topico":t=G.ez
break
case"citacao":t=A0.je
break
case"destaque":t=G.c0
break
default:t=F.u
break}w.push(new E.T(s,r,q,p,t,o))}}return w},
eIM(d){var w,v,u,t,s,r,q=x.f,p=q.b(d)?J.w(d,"tabela"):null
if(!q.b(p))return C.en
q=J.P(p)
w=q.h(p,"paragrafo")
v=typeof w=="number"?C.l.a8(w):A.b8(B.rl(w),null)
if(v==null)v=5
u=new B.dCD()
w=B.rl(q.h(p,"titulo"))
t=u.$1(q.h(p,"cabecalho"))
s=A.a([],x.E)
r=x.j
if(r.b(q.h(p,"linhas")))for(q=J.aj(r.a(q.h(p,"linhas")));q.t();)s.push(u.$1(q.gC(q)))
return A.a5([v,new M.oY(w,t,s)],x.S,x.D)},
dVf(d){var w,v,u,t
if(x.j.b(d)){w=A.a([],x.s)
for(v=J.aj(d);v.t();){u=v.gC(v)
t=u==null?null:C.b.q(J.a1(u))
w.push(t==null?"":t)}}else w=C.t
return w},
eFi(d){var w,v,u,t="audio_resumo_cornell",s="audio_formula",r="audio_termos",q="explicacao",p=J.P(d),o=B.rl(p.h(d,"audio_ideia_central")),n=x.f,m=n.b(p.h(d,t))?A.bR(n.a(p.h(d,t)),x.N,x.z):C.bI,l=n.b(p.h(d,s))?A.bR(n.a(p.h(d,s)),x.N,x.z):C.bI,k=A.a([],x.R),j=x.j
if(j.b(p.h(d,r)))for(p=J.aj(j.a(p.h(d,r)));p.t();){w=p.gC(p)
if(n.b(w)){j=J.P(w)
v=j.h(w,"termo")
v=v==null?null:C.b.q(J.a1(v))
if(v==null)v=""
j=j.h(w,q)
j=j==null?null:C.b.q(J.a1(j))
k.push(new M.i0(v,j==null?"":j))}}u=new M.Dr("",o,"",B.dVf(m.h(0,"perguntas")),B.dVf(m.h(0,"anotacoes")),B.rl(m.h(0,"sintese")),B.rl(l.h(0,"frase")),B.rl(l.h(0,q)),B.dVf(l.h(0,"passos")),k,"","")
return u.gpT()?null:u},
eBQ(d){return B.cE_(d)},
cE_(d){var w,v,u,t,s,r,q="audio_transcricao",p=J.P(d),o=B.rl(p.h(d,"tipo")),n=B.rl(p.h(d,"tribunal")),m=p.h(d,"numero"),l=typeof m=="number"?C.l.a8(m):A.b8(B.rl(m),null)
m=p.h(d,"numero_proposta")
w=typeof m=="number"?C.l.a8(m):A.b8(B.rl(m),null)
switch(o){case"vinculante":m=C.b.q("S\xfamula Vinculante "+A.n(l==null?"":l))
break
case"proposta_vinculante":m=C.b.q("PSV "+A.n(w==null?"":w)+", proposta aprovada")
break
default:m=C.b.q("S\xfamula "+A.n(l==null?"":l)+" do "+n)
break}v=B.rl(p.h(d,"enunciado"))
u=B.rl(p.h(d,"situacao"))
t=B.rl(p.h(d,"ramo"))
s=B.rl(p.h(d,"audio_url"))
A.c7(p.h(d,"audio_duracao_segundos"))
r=p.h(d,"peso_cobranca")
r=typeof r=="number"?C.l.a8(r):A.b8(B.rl(r),null)
r=C.m.U(r==null?1:r,1,3)
return new B.tu(m,v,u,t,o,l,n,w,s,B.eFz(p.h(d,q)),B.eIM(p.h(d,q)),B.rl(p.h(d,"audio_roteiro")),B.eFi(d),r)},
dVh(d){var w,v,u,t,s=A.a(d.split("-"),x.s)
if(s.length<3)return d
w=s[0]
v=s[1]
u=C.c.a3(C.c.fg(s,2),"-")
switch(v){case"vinculante":t="S\xfamula Vinculante "+u
break
case"proposta_vinculante":t="PSV "+u+", proposta aprovada"
break
default:t="S\xfamula "+u+" do "+w
break}return t},
apY(d){var w,v,u=d.split("-")
if(u.length<3)return null
for(w=0;w<6;++w){v=D.Fa[w]
if(v.d===u[0]&&C.c.k(v.e,u[1]))return v}return null},
dyQ(){var w=0,v=A.l(x.v),u,t=2,s=[],r,q,p
var $async$dyQ=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
r=$.b_().b
r===$&&A.f()
w=7
return A.b(r.a0("sumulas").lO(0,C.nl).r2("audio_url","is",null).Vi("audio_url","").aF(0,C.bf),$async$dyQ)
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
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$dyQ,v)},
ey1(){return new B.L1(null)},
dxC(d,e,f,g,h,i,j,k){return A.ad(d,!1).ai(A.bi(new B.dxH(e,k,g,h,f,i,j),new A.fp("atalho-"+e,null),x.H))},
ear(d){var w,v,u,t,s,r
for(w=d.toLowerCase().split(""),v=w.length,u=0,t="";u<v;++u){s=w[u]
r=C.nI.h(0,s)
t+=r==null?s:r}return t.charCodeAt(0)==0?t:t},
rx:function rx(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
dCD:function dCD(){},
tu:function tu(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
L1:function L1(d){this.a=d},
an9:function an9(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.r=""
_.c=_.a=_.ax=_.at=_.as=_.Q=_.z=_.y=_.x=_.w=null},
dqH:function dqH(d,e,f){this.a=d
this.b=e
this.c=f},
dqz:function dqz(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dqG:function dqG(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dqC:function dqC(d,e){this.a=d
this.b=e},
dqD:function dqD(d){this.a=d},
dqE:function dqE(d){this.a=d},
dqF:function dqF(d,e){this.a=d
this.b=e},
dqA:function dqA(d,e){this.a=d
this.b=e},
dqB:function dqB(d){this.a=d},
dqJ:function dqJ(d){this.a=d},
dqL:function dqL(d){this.a=d},
dqM:function dqM(d){this.a=d},
dqN:function dqN(d){this.a=d},
dqK:function dqK(d){this.a=d},
dqP:function dqP(d,e){this.a=d
this.b=e},
dqO:function dqO(d,e){this.a=d
this.b=e},
dqQ:function dqQ(d,e){this.a=d
this.b=e},
dqR:function dqR(d){this.a=d},
dqI:function dqI(d){this.a=d},
dqy:function dqy(d,e,f){this.a=d
this.b=e
this.c=f},
dqx:function dqx(d,e,f){this.a=d
this.b=e
this.c=f},
dqv:function dqv(d){this.a=d},
dqw:function dqw(d,e,f){this.a=d
this.b=e
this.c=f},
dqu:function dqu(d){this.a=d},
dqi:function dqi(){},
dqj:function dqj(){},
dqk:function dqk(){},
dqm:function dqm(){},
dqn:function dqn(d){this.a=d},
dqo:function dqo(d,e){this.a=d
this.b=e},
dqp:function dqp(){},
dqq:function dqq(d,e){this.a=d
this.b=e},
dqr:function dqr(){},
dqs:function dqs(){},
dqt:function dqt(d,e){this.a=d
this.b=e},
dql:function dql(d,e){this.a=d
this.b=e},
aMY:function aMY(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ciI:function ciI(d,e){this.a=d
this.b=e},
ciG:function ciG(d){this.a=d},
TB:function TB(d,e){this.c=d
this.a=e},
amD:function amD(d,e,f,g,h,i){var _=this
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
d71:function d71(d){this.a=d},
d6X:function d6X(d,e,f){this.a=d
this.b=e
this.c=f},
d6W:function d6W(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d6U:function d6U(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d77:function d77(d,e){this.a=d
this.b=e},
d6Y:function d6Y(d){this.a=d},
d6Z:function d6Z(d){this.a=d},
d7_:function d7_(d,e){this.a=d
this.b=e},
d70:function d70(d){this.a=d},
d6V:function d6V(d,e){this.a=d
this.b=e},
d6T:function d6T(d,e){this.a=d
this.b=e},
d6S:function d6S(d,e,f){this.a=d
this.b=e
this.c=f},
d78:function d78(d){this.a=d},
d79:function d79(d){this.a=d},
d7a:function d7a(d){this.a=d},
d74:function d74(d){this.a=d},
d76:function d76(){},
d75:function d75(d,e){this.a=d
this.b=e},
d72:function d72(d,e){this.a=d
this.b=e},
d73:function d73(d,e){this.a=d
this.b=e},
dxH:function dxH(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
Tn:function Tn(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aTZ:function aTZ(d){var _=this
_.d=d
_.e=""
_.c=_.a=null},
cIU:function cIU(d){this.a=d},
cIV:function cIV(d){this.a=d},
cIW:function cIW(d){this.a=d},
cIM:function cIM(d,e){this.a=d
this.b=e},
cIX:function cIX(d,e){this.a=d
this.b=e},
cIL:function cIL(d,e){this.a=d
this.b=e}},D,K,Ai,Aj,Ak,Al,Am,An,W,X,N,Y,O,Z,Ao,A_,Q,G,A0,H,Ap,A1,Aq,R,S
J=c[1]
A=c[0]
C=c[2]
A2=c[768]
T=c[885]
A3=c[187]
A4=c[350]
A5=c[246]
I=c[204]
A6=c[179]
U=c[151]
V=c[897]
A7=c[772]
A8=c[198]
A9=c[211]
Aa=c[163]
Ab=c[190]
Ac=c[898]
L=c[172]
P=c[364]
Ad=c[899]
Ae=c[361]
Af=c[637]
Ag=c[771]
E=c[130]
F=c[767]
M=c[102]
Ah=c[774]
B=a.updateHolder(c[17],B)
D=c[896]
K=c[884]
Ai=c[780]
Aj=c[373]
Ak=c[607]
Al=c[368]
Am=c[740]
An=c[769]
W=c[735]
X=c[599]
N=c[731]
Y=c[197]
O=c[227]
Z=c[189]
Ao=c[177]
A_=c[146]
Q=c[532]
G=c[777]
A0=c[778]
H=c[180]
Ap=c[309]
A1=c[347]
Aq=c[351]
R=c[221]
S=c[378]
B.rx.prototype={
gaq(){return this.b}}
B.tu.prototype={
gfa(){var w=this,v=w.f
if(v==null)v=w.w
return w.r+"-"+w.e+"-"+A.n(v==null?w.a:v)},
ga7L(){var w=this.f
return this.e+"-"+A.n(w==null?this.a:w)},
gaql(){if(this.x.length===0)var w=this.e==="vinculante"&&this.f===14
else w=!0
return w}}
B.L1.prototype={
K(){var w=null
return new B.an9(new A.ci(C.aQ,$.aD()),A.kf(!0,w,!0,!0,w,w,!1),A.i9(0,!0,w,w))}}
B.an9.prototype={
gak3(){var w=this.x
return w==null?this.x=D.PV:w},
gjK(){var w=this.z
return w==null?this.z=A.H(x.N,x.T):w},
gafn(){var w=this.Q
return w==null?this.Q=A.au(x.N):w},
a2(){var w=this
w.a7()
$.cE().af(0,w.gavG())
w.ax=!0
w.GQ()},
GQ(){var w=0,v=A.l(x.H),u=this,t,s
var $async$GQ=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=2
return A.b(H.qY("sumulas"),$async$GQ)
case 2:t=e
w=3
return A.b(E.HW("sumulas"),$async$GQ)
case 3:s=e
if(u.c!=null)u.l(new B.dqH(u,t,s))
return A.j(null,v)}})
return A.k($async$GQ,v)},
aAq(d){var w=!0
if(!this.gafn().k(0,d.gfa()))if(!this.gafn().k(0,d.ga7L())){w=J.w(this.gjK(),d.gfa())
w=w==null?null:w.c
w=w===!0}return w},
S8(d){return this.bbt(d)},
bbt(d){var w=0,v=A.l(x.H),u=this,t,s,r,q,p
var $async$S8=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:s={}
r=u.aAq(d)
q=A.cl(u.gafn(),x.N)
q.H(0,d.ga7L())
p=s
w=2
return A.b(E.As("sumulas",d.gfa(),q),$async$S8)
case 2:t=p.a=f
w=r&&t.k(0,d.gfa())?3:4
break
case 3:p=s
w=5
return A.b(E.As("sumulas",d.gfa(),t),$async$S8)
case 5:p.a=f
case 4:if(u.c!=null)u.l(new B.dqz(s,u,d,r))
H.j8("sumulas",d.gfa(),!1,null,!r,null)
return A.j(null,v)}})
return A.k($async$S8,v)},
bc5(){var w,v,u,t,s,r,q,p=this,o=null,n=$.cE(),m=n.gf0()
if(m==null||!C.b.O(m.a,"sumula-audio-"))return
w=C.b.aA(m.a,13)
v=n.at
u=v==null?o:C.m.ah(v.a,1000)
if(u==null)u=0
if(u<=0)return
t=C.m.U(C.l.ab(C.m.ah(n.as.a,1000)/u*100),0,100)
s=J.w(p.gjK(),w)
v=s==null
r=v?o:s.b
q=r===!0||t>=95
if((v?o:s.a)===t){r=(v?o:s.b)!==q
v=r}else v=!0
if(v)if(p.c!=null)p.l(new B.dqG(p,w,t,q,s))
p.bLm()},
aIQ(d){var w,v,u,t,s=this,r=$.cE(),q=r.gf0()
if(q==null||!C.b.O(q.a,"sumula-audio-"))return
w=C.b.aA(q.a,13)
v=J.w(s.gjK(),w)
if(v==null)return
u=s.at
t=!1
if(!d)if(s.as===w)if(u!=null)if(r.r)if(Math.abs(v.a-u)<5)t=!(v.b&&u<95)
if(t)return
s.as=w
t=v.a
s.at=t
H.j8("sumulas",w,!1,v.b,null,t)},
bLm(){return this.aIQ(!1)},
p(){var w,v=this
v.aIQ(!0)
w=v.ax
if(w===!0)$.cE().W(0,v.gavG())
w=v.w
if(w!=null)w.T(0)
w=v.d
w.a1$=$.aD()
w.Y$=0
v.e.p()
v.f.p()
v.a5()},
ak2(d){var w,v=this
v.l(new B.dqC(v,d))
w=v.w
if(w!=null)w.T(0)
if(C.b.q(d).length<2){v.l(new B.dqD(v))
return}v.l(new B.dqE(v))
v.w=A.cx(C.dv,new B.dqF(v,d))},
Sg(d,e){return this.bPZ(d,e)},
bPY(d){return this.Sg(d,!0)},
bPZ(d,e){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o,n
var $async$Sg=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:if(!d.gaql()){w=1
break}if(e)H.j8("sumulas",d.gfa(),!0,null,null,null)
s=$.cE()
r=d.gfa()
q=d.x
q=q.length!==0?q:y.e
p=d.as
p=p.length!==0?p:d.b
o=A.a([],x.s)
n=C.b.q(d.d)
if(n.length!==0)o.push(n)
n=C.b.q(d.c)
if(n.length!==0)o.push(n)
s.kl(A.a([R.oq(null,null,null,C.o,S.f_,d.at,C.c.a3(o," \xb7 "),!1,d.b,"S\xfamula",Q.p4,"sumula-audio-"+r,!1,!0,null,null,null,"Audioaula \xb7 S\xfamulas",d.Q,d.a,d.z,p,q)],x.I))
s=t.c
w=s!=null?3:4
break
case 3:w=5
return A.b(A.wX(s,null,null,null),$async$Sg)
case 5:case 4:case 1:return A.j(u,v)}})
return A.k($async$Sg,v)},
A(a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0="sumulas-audio",a1="Buscar n\xfamero, tema ou tribunal",a2=C.b.q(e.r).toLowerCase(),a3=x.u,a4=A.G(new A.R(D.Fa,new B.dqJ(a2),a3),a3.i("J.E"))
a3=e.f
w=A9.IR(A8.a3l(new B.dqK(e),new B.dqL(e),new B.dqM(e),new B.dqN(e)),e.d,e.e,a1,"Busca s\xf3 das S\xfamulas, resultado toca play direto",a0,C.o,C.CH,"Ou\xe7a cada s\xfamula explicada, da mais importante para a menos cobrada.","assets/images/sumulas-painel.webp",e.gak1(),d,!1,"S\xfamulas","em \xe1udio")
v=x.p
u=A.a([],v)
if(a2.length!==0){t=A.a([],v)
s=e.y
if(s===!0)C.c.v(t,A.a([D.b67,C.X],v))
if(e.gak3().length!==0){s=A.a([D.eqC,C.z],v)
for(r=e.gak3(),q=r.length,p=x.O,o=x.s,n=x.N,m=x.T,l=0;l<r.length;r.length===q||(0,A.I)(r),++l){k=r[l]
j=A.a([],o)
i=k.d
if(i.length!==0)j.push(i)
j.push(E.b_E(k.ax).a)
i=e.z
if(i==null)i=e.z=A.H(n,m)
i=J.w(i,k.gfa())
i=i==null?d:i.a
if((i==null?0:i)>0){i=e.z
if(i==null)i=e.z=A.H(n,m)
if(J.w(i,k.gfa()).b)i="Conclu\xedda"
else{i=e.z
if(i==null)i=e.z=A.H(n,m)
i=""+J.w(i,k.gfa()).a+"% ouvido"}j.push(i)}j.push(k.b)
j=C.c.a3(j," \xb7 ")
i=B.apY(k.gfa())
i=i==null?d:i.w
if(i==null)i=C.o
if(k.x.length===0)h=k.e==="vinculante"&&k.f===14
else h=!0
g=e.z
if(g==null)g=e.z=A.H(n,m)
g=J.w(g,k.gfa())
g=g==null?d:g.b
f=e.z
if(f==null)f=e.z=A.H(n,m)
f=J.w(f,k.gfa())
f=f==null?d:f.a
if((f==null?0:f)>0){f=e.z
if(f==null)f=e.z=A.H(n,m)
f=J.w(f,k.gfa()).a/100}else f=d
C.c.v(s,A.a([new I.oy(k.a,j,i,h,g===!0,f,new B.dqO(e,k),e.aAq(k),new B.dqP(e,k),d,d,d,new A.z("sumulas-busca-"+k.e+"-"+A.n(k.f),p),new A.z("sumulas-busca-favorito-"+k.gfa(),p),56,d),C.M],v))}s.push(C.a7)
C.c.v(t,s)}s=e.y
if(s!==!0&&e.gak3().length===0&&a4.length===0)t.push(D.ddM)
C.c.v(u,t)}if(a4.length!==0){t=A.a([D.eqA,C.z],v)
for(s=a4.length,l=0;l<a4.length;a4.length===s||(0,A.I)(a4),++l){k=a4[l]
C.c.v(t,A.a([new B.aMY(k,e.ayT(k),new B.dqQ(e,k),d),C.X],v))}C.c.v(u,t)}return A.bx(d,C.L,new A.aN(C.U,d,C.Z,C.v,A.a([A.bo(!0,d,A.a([w,new A.C(F.MM,A.x(u,C.av,d,C.d,C.e,0,C.i),d)],v),a3,d,F.Mo,d,d,C.B,!1),Z.H1(a0,C.o,320,new B.dqR(e),d,a1,a3)],v),d),d,d,d)},
ayT(d){var w=J.dj(this.gjK())
w=w.ed(w,new B.dqI(d))
return w.gD(w)},
Zo(d){return this.bfN(d)},
bfN(d){var w=0,v=A.l(x.F),u,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$Zo=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:i=x.A
h=A.a([],i)
t=x.f,s=x.N,r=x.z,q=d.e,p=q.length===1,o=d.d,n=0
case 3:m=$.b_().b
m===$&&A.f()
l=m.a0("sumulas").az(0,"tribunal,tipo,numero,numero_proposta,enunciado,situacao,ramo,audio_url").a9("tribunal",o)
if(p)l=l.a9("tipo",C.c.gN(q))
else{m=l.eR(l.eU("tipo","in.("+l.oT(q)+")"))
l=new A.lc(m.a,m.b,A.h7("supabase.postgrest"),l.$ti)}w=5
return A.b(l.pK(0,"numero",!0,!1).pK(0,"numero_proposta",!0,!1).jx(n,n+999).aF(0,C.eW),$async$Zo)
case 5:k=f
m=A.a([],i)
for(j=J.aj(k);j.t();)m.push(B.cE_(A.bR(t.a(j.gC(j)),s,r)))
C.c.v(h,m)
if(m.length<1000){w=4
break}n+=1000
w=3
break
case 4:u=h
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$Zo,v)},
N5(d){return this.b9_(d)},
b9_(d){var w=0,v=A.l(x.H),u=this,t,s
var $async$N5=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:t=u.Zo(d)
s=u.c
s.toString
w=2
return A.b(A.dp(C.K,null,new B.dqy(u,t,d),null,s,!0,!0,!0,null,null,null,!1,!1,x.H),$async$N5)
case 2:u.GQ()
return A.j(null,v)}})
return A.k($async$N5,v)},
Je(d,e){return this.bPX(d,e)},
ako(d){return this.Je(d,!0)},
bPX(d,e){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Je=A.h(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:g=A.a(d.split("-"),x.s)
if(g.length<3){w=1
break}q=g[0]
p=g[1]
o=A.b8(C.c.a3(C.c.fg(g,2),"-"),null)
t=4
k=$.b_().b
k===$&&A.f()
n=k.a0("sumulas").az(0,y.a).a9("tribunal",q).a9("tipo",p)
if(J.B(p,"proposta_vinculante")){k=n
j=o
i=k.a9("numero_proposta",j==null?-1:j)}else{k=n
j=o
i=k.a9("numero",j==null?-1:j)}n=i
w=7
return A.b(n.bA(1).aF(0,C.bf),$async$Je)
case 7:m=a1
if(r.c==null){w=1
break}if(J.bD(m)){r.c.a_(x.q).f.aK(D.dPj)
w=1
break}l=B.cE_(A.bR(J.eK(m),x.N,x.z))
if(!l.gaql()){r.c.a_(x.q).f.aK(D.dPm)
w=1
break}w=8
return A.b(r.Sg(l,e),$async$Je)
case 8:t=2
w=6
break
case 4:t=3
f=s.pop()
k=r.c
if(k!=null)k.a_(x.q).f.aK(D.dPK)
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Je,v)},
o1(d){return this.b8e(d)},
b8e(a4){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$o1=A.h(function(a5,a6){if(a5===1)return A.i(a6,v)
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
return A.b(B.dyQ(),$async$o1)
case 9:s=a6
if(t.c==null){w=1
break}r=J.bG(J.hn(t.gjK()),new B.dqi())
q=r.gD(r)
r=J.bG(J.hn(t.gjK()),new B.dqj())
p=r.gD(r)
o=J.kG(J.hn(t.gjK()),0,new B.dqk())
n=C.c.ca(D.Fa,0,new B.dqm())
r=t.c
r.toString
m=s==null?"\xc1udios prontos: contagem indispon\xedvel agora":A.n(s)+" de "+n+" s\xfamulas com audioaula pronta"
l=q===0?"Ou\xe7a uma audioaula at\xe9 95% para concluir a primeira.":"Conclu\xedda \xe9 audioaula ouvida at\xe9 95% ou mais."
l=A.a([new L.eB(m,"O restante entra conforme o \xe1udio for produzido, sem n\xfamero inventado.",C.cY,null,null),new L.eB(""+q+" s\xfamulas conclu\xeddas",l,Aq.hQ,null,null),new L.eB(""+p+" em andamento","Continue pelos Recentes.",A1.eB,null,new B.dqn(t)),new L.eB(A.n(o)+" aberturas registradas","Plays das audioaulas salvos na sua conta.",C.dx,null,null)],x.Y)
for(k=0;k<6;++k){j=D.Fa[k]
l.push(new L.eB(j.b+" \xb7 "+t.ayT(j)+" de "+j.f+" conclu\xeddas",j.c,j.x,j.w,new B.dqo(t,j)))}w=10
return A.b(B.dxC(r,"sumulas-desempenho",C.o,"Seu avan\xe7o nas S\xfamulas, salvo na sua conta.",C.eY,l,"","Desempenho"),$async$o1)
case 10:w=4
break
case 6:r=J.dj(t.gjK())
i=r.ed(r,new B.dqp()).bp(0)
r=t.c
r.toString
m=A.a([],x.Y)
for(l=i.length,k=0;k<i.length;i.length===l||(0,A.I)(i),++k){h=i[k]
g=h.a
f=B.dVh(g)
e=h.b
if(e.b)e="Conclu\xedda"
else{e=e.a
e=e>0?""+e+"% ouvido":"Guardada para ouvir"}g=B.apY(g)
g=g==null?null:g.w
m.push(new L.eB(f,e,C.df,g,new B.dqq(t,h)))}w=11
return A.b(B.dxC(r,"sumulas-favoritos",C.o,"S\xfamulas que voc\xea guardou, toque para ouvir.",C.c4,m,"Nenhum favorito ainda. Favorite uma s\xfamula e ela aparece aqui.","Favoritos"),$async$o1)
case 11:w=4
break
case 7:r=J.dj(t.gjK())
d=r.ed(r,new B.dqr()).bp(0)
C.c.b9(d,new B.dqs())
r=t.c
r.toString
m=A.a([],x.Y)
for(l=A.c3(d,0,A.cw(25,"count",x.S),A.a2(d).c),g=l.$ti,l=new A.bk(l,l.gD(0),g.i("bk<at.E>")),g=g.i("at.E");l.t();){f=l.d
if(f==null)f=g.a(f)
e=f.a
a0=B.dVh(e)
a1=f.b
if(a1.b)a2=" \xb7 conclu\xedda"
else{a2=a1.a
a2=a2>0?" \xb7 "+a2+"% ouvido":""}e=B.apY(e)
e=e==null?null:e.w
m.push(new L.eB(a0,""+a1.d+" aberturas suas"+a2,A1.eB,e,new B.dqt(t,f)))}w=12
return A.b(B.dxC(r,"sumulas-recentes",C.o,"S\xfamulas que voc\xea j\xe1 abriu, toque para continuar.",C.dZ,m,"Nada ouvido ainda. Comece por uma categoria.","Recentes"),$async$o1)
case 12:w=4
break
case 8:w=13
return A.b(Aa.Qn("sumulas"),$async$o1)
case 13:a3=a6
r=t.c
if(r==null){w=1
break}m=A.a([],x.Y)
for(l=J.aj(a3);l.t();){g=l.gC(l)
f=J.P(g)
e=B.dVh(A.n(f.h(g,"chave")))
a0=A.n(f.h(g,"aberturas"))
a1=A.n(f.h(g,"pessoas"))
f=B.apY(A.n(f.h(g,"chave")))
f=f==null?null:f.w
m.push(new L.eB(e,a0+" aberturas \xb7 "+a1+" alunos",C.dS,f,new B.dql(t,g)))}w=14
return A.b(B.dxC(r,"sumulas-em-alta",C.o,"As s\xfamulas mais ouvidas por todos os alunos.",C.dS,m,"Ainda sem s\xfamulas ouvidas registradas. O ranking nasce das ouvidas de verdade.","Em Alta"),$async$o1)
case 14:w=4
break
case 4:case 1:return A.j(u,v)}})
return A.k($async$o1,v)}}
B.aMY.prototype={
A(d){var w=this,v=null,u=A.p(16),t=w.c,s=t.a,r=x.O,q=A.p(16),p=t.w,o=A.al(t.x,p,v,v,v,26),n=A.d(t.b,v,v,v,v,v,W.IG,v,v,v),m=A.d(t.c,v,v,v,v,v,Af.AP,v,v,v),l=t.f,k=""+l,j=x.p
t=A.M(A.a([A.d(k+" s\xfamulas",v,v,v,v,v,A.ae(v,v,p,v,v,v,v,v,v,v,v,12,v,v,C.p,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),C.O,new E.ZN(t.r,v)],j),C.j,v,C.d,C.e,0,v,v)
l=l===0?0:w.d/l
return A.aX(!1,C.H,!0,u,A.az(!1,q,!0,new A.C(C.bd,A.M(A.a([new A.aa(48,48,o,v),C.V,A.Z(A.x(A.a([n,C.aF,m,C.aa,t,C.M,A.fn(C.f.j(0.12),A.p(999),v,new A.z("sumulas-audio-progresso-"+s,r),5,v,v,l,new A.f4(p,x.c)),C.aa,A.d(""+w.d+" de "+k+" conclu\xeddas",v,v,v,v,v,Am.mP,v,v,v)],j),C.n,v,C.d,C.e,0,C.i),1),A.b5(v,C.jE,v,v,D.brd,v,new A.z("sumulas-audio-lista-"+s,r),new B.ciI(w,d),v,v,v,"Lista por peso de cobran\xe7a",v),X.id],j),C.j,v,C.d,C.e,0,v,v),v),v,!0,v,v,v,v,new A.z("sumulas-audio-categoria-"+s,r),v,v,v,v,v,v,w.e,v,v,v,v,v,v,v),C.h,C.y,0,v,v,v,v,v,C.S)}}
B.TB.prototype={
K(){var w=null,v=A.i9(0,!0,w,w)
return new B.amD(v,new A.ci(C.aQ,$.aD()),A.kf(!0,w,!0,!0,w,w,!1),A.a([],x.A),K.RB,A.au(x.N))}}
B.amD.prototype={
gjK(){var w=this.ay
return w==null?this.ay=A.H(x.N,x.T):w},
af6(d){var w=!0
if(!this.at.k(0,d.gfa()))if(!this.at.k(0,d.ga7L())){w=J.w(this.gjK(),d.gfa())
w=w==null?null:w.c
w=w===!0}return w},
gaep(){var w=J.dj(this.gjK())
w=w.ed(w,new B.d71(this))
return w.gD(w)},
a2(){var w=this
w.a7()
w.d.af(0,w.gbOu())
$.cE().af(0,w.gavC())
w.ch=!0
w.Oa()
w.z_(!0)},
Oa(){var w=0,v=A.l(x.H),u,t=this,s,r
var $async$Oa=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=3
return A.b(E.HW("sumulas"),$async$Oa)
case 3:s=e
w=4
return A.b(H.qY("sumulas"),$async$Oa)
case 4:r=e
if(t.c==null){w=1
break}t.l(new B.d6X(t,r,s))
case 1:return A.j(u,v)}})
return A.k($async$Oa,v)},
bc3(){var w,v,u,t,s,r=this,q=$.cE(),p=q.gf0()
if(p==null||!C.b.O(p.a,"sumula-audio-"))return
w=C.b.aA(p.a,13)
v=q.at
u=v==null?null:C.m.ah(v.a,1000)
if(u==null)u=0
if(u<=0||r.c==null)return
t=C.m.U(C.l.ab(C.m.ah(q.as.a,1000)/u*100),0,100)
s=J.w(r.gjK(),w)
if((s==null?null:s.a)===t)return
r.l(new B.d6W(r,w,t,s))},
p(){var w=this,v=w.ch
if(v===!0)$.cE().W(0,w.gavC())
v=w.ax
if(v!=null)v.T(0)
v=w.e
v.a1$=$.aD()
v.Y$=0
w.f.p()
w.d.p()
w.a5()},
bOv(){var w,v=this,u=v.d.f
if(u.length===0||v.y||v.Q)return
w=C.c.gd3(u).at
w.toString
u=C.c.gd3(u).Q
u.toString
if(w>u-600)v.bOw()},
S7(d){return this.bbq(d)},
bbq(d){var w=0,v=A.l(x.H),u=this,t,s,r,q,p
var $async$S7=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:s={}
r=u.af6(d)
q=A.cl(u.at,x.N)
q.H(0,d.ga7L())
p=s
w=2
return A.b(E.As("sumulas",d.gfa(),q),$async$S7)
case 2:t=p.a=f
w=r&&t.k(0,d.gfa())?3:4
break
case 3:p=s
w=5
return A.b(E.As("sumulas",d.gfa(),t),$async$S7)
case 5:p.a=f
case 4:if(u.c!=null)u.l(new B.d6U(s,u,d,r))
H.j8("sumulas",d.gfa(),!1,null,!r,null)
return A.j(null,v)}})
return A.k($async$S7,v)},
bC2(d){var w=this
if(d===w.as)return
w.l(new B.d77(w,d))
if(d!==K.zx)w.z_(!0)},
z_(d){return this.bh6(d)},
bOw(){return this.z_(!1)},
bh6(a0){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$z_=A.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:if(a0)r.l(new B.d6Y(r))
else r.l(new B.d6Z(r))
t=4
q=r.a.c
h=$.b_().b
h===$&&A.f()
p=h.a0("sumulas").az(0,y.a).a9("tribunal",q.d)
p=q.e.length===1?p.a9("tipo",C.c.gN(q.e)):p.ih("tipo",q.e)
o=C.b.q(r.w)
if(J.aq(o)!==0){n=A.b8(o,null)
if(n!=null)p=p.jv("numero.eq."+A.n(n)+",numero_proposta.eq."+A.n(n))
else{h=A.S("[%(),*]",!0,!1,!1,!1)
m=C.b.q(A.a6(o,h," "))
if(J.aq(m)!==0)p=p.jv("enunciado.ilike.%"+A.n(m)+"%,ramo.ilike.%"+A.n(m)+"%")}}l=r.r.length
k=r.as===K.ams?J.dP4(p,"peso_cobranca",!1):p
w=7
return A.b(J.eln(k,"numero",!0,!1).pK(0,"numero_proposta",!0,!1).jx(l,l+50-1).aF(0,C.dY),$async$z_)
case 7:j=a2
h=J.dv(j,x.P)
g=A.N(h).i("ab<b0.E,tu>")
f=A.G(new A.ab(h,B.eTN(),g),g.i("at.E"))
i=f
if(r.c==null){w=1
break}r.l(new B.d7_(r,i))
t=2
w=6
break
case 4:t=3
d=s.pop()
if(r.c==null){w=1
break}r.l(new B.d70(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$z_,v)},
ak2(d){var w=this.ax
if(w!=null)w.T(0)
this.ax=A.cx(C.dv,new B.d6V(this,d))},
a3Y(d){return this.bPN(d)},
bPN(d){var w=0,v=A.l(x.H),u=this,t,s,r,q,p,o
var $async$a3Y=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:H.j8("sumulas",d.gfa(),!0,null,null,null)
t=$.cE()
s=d.gfa()
r=u.a.c
q=d.as
q=q.length!==0?q:d.b
p=A.a([],x.s)
o=C.b.q(d.d)
if(o.length!==0)p.push(o)
o=C.b.q(d.c)
if(o.length!==0)p.push(o)
t.kl(A.a([R.oq(null,null,null,r.w,S.f_,d.at,C.c.a3(p," \xb7 "),!1,d.b,"S\xfamula",Q.p4,"sumula-audio-"+s,!1,!0,null,null,null,"Audioaula \xb7 "+r.b,d.Q,d.a,d.z,q,d.x)],x.I))
t=u.c
w=t!=null?2:3
break
case 2:w=4
return A.b(A.wX(t,null,null,null),$async$a3Y)
case 4:case 3:return A.j(null,v)}})
return A.k($async$a3Y,v)},
bOt(d){var w=null,v=this.c
v.toString
A.dp(A2.oK,w,new B.d6T(this,d),w,v,!0,!0,!1,A4.dH,w,w,!1,!1,x.H)},
A(d){var w=this,v=null,u="Buscar n\xfamero ou tema",t=w.a.c,s=A.ac(d,C.bt,x.w).w,r=w.d,q=t.w,p=x.p,o=A.M(A.a([new A.dL(new B.d78(d),"Voltar",v),A.Z(new I.p0(t.b+" em \xe1udio",t.c,t.x,q,v),1)],p),C.j,v,C.d,C.e,0,v,v),n=w.gaep(),m=t.f,l=m===0,k=l?0:w.gaep()/m
l=l?0:C.l.ab(w.gaep()*100/m)
return A.bx(v,C.L,new A.aN(C.U,v,C.Z,C.v,A.a([O.nN(v,r,v,v,A.a([new O.da(new A.C(new A.O(8,s.r.b+8,16,0),o,v),v),new O.da(new A.C(Ap.e5,Ab.PP(new A.z("sumulas-audio-lista-progresso-"+t.a,x.O),v,q,k,v,v,l,v,C.ms,""+n+" de "+m+" conclu\xeddas nesta categoria"),v),v),new O.da(new A.C(T.Dt,I.tT(D.fdR,v,w.e,q,u,w.f,w.gak1(),v),v),v),new O.da(new A.C(T.Dt,new A6.HY(w.as.b,q,new B.d79(w),K.a8P,"sumulas-audio-ordenar",v),v),v),w.bOx()],p)),Z.H1("sumulas-audio-lista",q,180,new B.d7a(w),v,u,r),Ao.a5n(D.f68,q,24,r)],p),v),v,v,v)},
bOx(){var w,v,u,t=this,s=null
if(t.x)return D.dOE
if(t.z)return A_.Zl(A.aR(A.x(A.a([C.Ex,C.z,D.ekT,C.a7,A.cp(C.cP,s,new B.d74(t),s)],x.p),C.j,s,C.d,C.E,0,C.i),s,s,s),!1)
w=t.r
if(t.as===K.zx){v=A.a2(w).i("R<1>")
w=A.G(new A.R(w,t.gbnw(),v),v.i("J.E"))}v=w.length
if(v===0)return A_.Zl(A.aR(A.d(t.as===K.zx?"Nenhum favorito ainda. Toque no cora\xe7\xe3o de uma s\xfamula para ela aparecer aqui.":"Nenhuma s\xfamula encontrada.",s,s,s,s,s,C.bM,C.I,s,s),s,s,s),!1)
u=t.y?1:0
return new A.ip(F.uv,A3.JM(new B.d75(t,w),v+u,s,new B.d76()),s)}}
B.Tn.prototype={
K(){return new B.aTZ(new A.ci(C.aQ,$.aD()))},
gaq(){return this.d}}
B.aTZ.prototype={
p(){var w=this.d
w.a1$=$.aD()
w.Y$=0
this.a5()},
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=B.ear(C.b.q(n.e)),k=n.a
if(l.length===0)w=k.w
else{k=k.w
v=A.a2(k).i("R<1>")
w=A.G(new A.R(k,new B.cIU(l),v),v.i("J.E"))}k=n.a
v=k.c
u=x.O
t=x.p
k=A.a([new A.dL(new B.cIV(d),"Voltar",new A.z("voltar-tela-atalho-"+v,u)),C.V,A.al(k.f,k.r,m,m,m,28),C.ad,A.Z(A.d(k.d,m,1,C.w,m,m,C.k2,m,m,m),1)],t)
s=n.a.w.length
if(s!==0)k.push(A.d(""+w.length+" de "+s,m,m,m,m,m,F.TT,m,m,m))
k=A.M(k,C.j,m,C.d,C.e,0,m,m)
s=n.a
r=A.d(s.e,m,m,m,m,m,Ag.AA,m,m,m)
q=s.d
p=s.r
p=I.tT(new A.z("busca-tela-atalho-"+s.c,u),m,n.d,p,"Buscar em "+q,m,new B.cIW(n),m)
o=w.length
if(o===0){if(s.w.length===0){s=s.x
if(s.length===0)s="Nada aqui ainda."}else s='Nada encontrado para "'+C.b.q(n.e)+'" em '+q+". Limpe a busca para ver tudo."
s=new A.C(P.yg,A.d(s,m,m,m,m,m,A7.IN,C.I,m,m),m)}else s=A.j2(!0,m,m,new B.cIX(n,w),o,m,m,m,P.yf,m,m,C.B)
return A.bx(m,C.L,A.cg(!0,A.aR(new A.b4(C.j4,A.x(A.a([new A.C(P.uw,k,m),new A.C(P.uy,r,m),new A.C(P.ux,p,m),A.Z(s,1)],t),C.n,m,C.d,C.e,0,C.i),m),m,m,m),C.W,!0),m,m,new A.z("tela-atalho-aprenda-audio-"+v,u))}}
var z=a.updateTypes(["A(aU<c,ft>)","~()","~(c)","A(tu)","A(ft)","A(rx)","Ax<L<tu>>(D)","m(D,fG<L<tu>>)","~(nS)","o(o,ft)","o(o,rx)","o(aU<c,ft>,aU<c,ft>)","TB(D)","Tn(D)","A(eB)","tu(V<c,@>)"])
B.dCD.prototype={
$1(d){var w,v,u,t
if(x.j.b(d)){w=A.a([],x.s)
for(v=J.aj(d);v.t();){u=v.gC(v)
t=u==null?null:C.b.q(J.a1(u))
w.push(t==null?"":t)}}else w=C.t
return w},
$S:359}
B.dqH.prototype={
$0(){var w=this.a
w.z=this.b
w.Q=this.c},
$S:0}
B.dqz.prototype={
$0(){var w,v,u,t,s,r,q=this,p=q.b
p.Q=q.a.a
w=q.c
v=J.w(p.gjK(),w.gfa())
u=A.c9(p.gjK(),x.N,x.T)
w=w.gfa()
t=v==null
s=t?null:v.a
if(s==null)s=0
r=t?null:v.b
t=t?null:v.d
if(t==null)t=0
u.m(0,w,new H.ft(s,r===!0,!q.d,t))
p.z=u},
$S:0}
B.dqG.prototype={
$0(){var w=this,v=w.a,u=A.c9(v.gjK(),x.N,x.T),t=w.e,s=t==null,r=s?null:t.c
t=s?null:t.d
if(t==null)t=0
u.m(0,w.b,new H.ft(w.c,w.d,r===!0,t))
return v.z=u},
$S:0}
B.dqC.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.dqD.prototype={
$0(){var w=this.a
w.x=D.PV
w.y=!1},
$S:0}
B.dqE.prototype={
$0(){return this.a.y=!0},
$S:0}
B.dqF.prototype={
$0(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$$0=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
m=$.b_().b
m===$&&A.f()
q=m.a0("sumulas").az(0,y.a).r2("audio_url","is",null).Vi("audio_url","")
m=r.b
l=C.b.q(m)
k=A.S("[%(),*]",!0,!1,!1,!1)
p=C.b.q(A.a6(l,k," "))
o=A.b8(p,null)
q=o!=null?q.jv("numero.eq."+A.n(o)+",numero_proposta.eq."+A.n(o)):q.jv("enunciado.ilike.%"+A.n(p)+"%,ramo.ilike.%"+A.n(p)+"%,tribunal.ilike.%"+A.n(p)+"%")
w=7
return A.b(J.dP4(q,"peso_cobranca",!1).bA(30).aF(0,C.bf),$async$$0)
case 7:n=e
l=r.a
if(l.c==null||l.r!==m){w=1
break}l.l(new B.dqA(l,n))
t=2
w=6
break
case 4:t=3
i=s.pop()
m=r.a
if(m.c!=null&&m.r===r.b)m.l(new B.dqB(m))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$0,v)},
$S:2}
B.dqA.prototype={
$0(){var w,v,u,t,s,r=this.a,q=A.a([],x.A)
for(v=J.aj(this.b),u=x.f,t=x.N,s=x.z;v.t();){w=v.gC(v)
J.bh(q,B.cE_(A.bR(u.a(w),t,s)))}r.x=q
r.y=!1},
$S:0}
B.dqB.prototype={
$0(){var w=this.a
w.x=D.PV
w.y=!1},
$S:0}
B.dqJ.prototype={
$1(d){var w=this.a
return w.length===0||C.b.k(d.b.toLowerCase(),w)||C.b.k(d.c.toLowerCase(),w)},
$S:z+5}
B.dqL.prototype={
$0(){return this.a.o1("alta")},
$S:0}
B.dqM.prototype={
$0(){return this.a.o1("favoritos")},
$S:0}
B.dqN.prototype={
$0(){return this.a.o1("recentes")},
$S:0}
B.dqK.prototype={
$0(){return this.a.o1("desempenho")},
$S:0}
B.dqP.prototype={
$0(){return this.a.S8(this.b)},
$S:0}
B.dqO.prototype={
$0(){return this.a.bPY(this.b)},
$S:0}
B.dqQ.prototype={
$0(){return this.a.N5(this.b)},
$S:0}
B.dqR.prototype={
$0(){var w=this.a
return Y.zv(w.f,w.e)},
$S:0}
B.dqI.prototype={
$1(d){var w
if(d.b.b){w=B.apY(d.a)
w=w==null?null:w.a
w=w===this.a.a}else w=!1
return w},
$S:z+0}
B.dqy.prototype={
$1(d){return A.rN(new B.dqx(this.a,this.c,d),this.b,x.F)},
$S:z+6}
B.dqx.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=this,m=null
if(e.a!==C.nk)return A.r(m,A.x(A.a([A.d(n.b.b+" em \xe1udio",m,m,m,m,m,Al.fk,m,m,m),C.ah,D.eeY,C.J,D.b6a],x.p),C.av,m,C.d,C.E,0,C.i),C.h,m,m,V.x8,m,m,m,m,D.a0p,m,m,m)
if(e.c!=null||e.b==null)return A.r(m,A.x(A.a([D.ek3,C.a7,A.cp(Ak.AT,m,new B.dqv(n.c),m)],x.p),C.j,m,C.d,C.E,0,C.i),C.h,m,m,V.x8,m,m,m,m,D.a0p,m,m,m)
w=e.b
w.toString
v=A.a([],x.n)
for(u=J.aj(w),t=x.s;u.t();){s=u.gC(u)
r=s.gfa()
q=s.a
p=A.a([],t)
o=s.d
if(o.length!==0)p.push(o)
o=s.c
if(o.length!==0)p.push(o)
p=C.c.a3(p," \xb7 ")
if(s.x.length===0)s=s.e==="vinculante"&&s.f===14
else s=!0
v.push(new U.nS(r,q,p,s))}return new U.Dx(n.b.b+" em \xe1udio","sumulas",v,new B.dqw(n.a,n.c,w),m)},
$S:z+7}
B.dqv.prototype={
$0(){return A.ad(this.a,!1).bZ()},
$S:0}
B.dqw.prototype={
$1(d){A.ad(this.b,!1).bZ()
this.a.Je(J.dZ4(this.c,new B.dqu(d)).gfa(),!1)},
$S:z+8}
B.dqu.prototype={
$1(d){return d.gfa()===this.a.b},
$S:z+3}
B.dqi.prototype={
$1(d){return d.b},
$S:z+4}
B.dqj.prototype={
$1(d){return!d.b&&d.a>0},
$S:z+4}
B.dqk.prototype={
$2(d,e){return d+e.d},
$S:z+9}
B.dqm.prototype={
$2(d,e){return d+e.f},
$S:z+10}
B.dqn.prototype={
$0(){return this.a.o1("recentes")},
$S:0}
B.dqo.prototype={
$0(){return this.a.N5(this.b)},
$S:0}
B.dqp.prototype={
$1(d){return d.b.c},
$S:z+0}
B.dqq.prototype={
$0(){return this.a.ako(this.b.a)},
$S:0}
B.dqr.prototype={
$1(d){return d.b.d>0},
$S:z+0}
B.dqs.prototype={
$2(d,e){return C.m.ac(e.b.d,d.b.d)},
$S:z+11}
B.dqt.prototype={
$0(){return this.a.ako(this.b.a)},
$S:0}
B.dql.prototype={
$0(){return this.a.ako(A.n(J.w(this.b,"chave")))},
$S:0}
B.ciI.prototype={
$0(){return A.ad(this.b,!1).ai(A.bi(new B.ciG(this.a),null,x.z))},
$S:0}
B.ciG.prototype={
$1(d){return new B.TB(this.a.c,null)},
$S:z+12}
B.d71.prototype={
$1(d){var w
if(d.b.b){w=B.apY(d.a)
w=w==null?null:w.a
w=w===this.a.a.c.a}else w=!1
return w},
$S:z+0}
B.d6X.prototype={
$0(){var w,v,u=this.a,t=this.b
u.ay=t
w=A.cl(this.c,x.N)
for(t=J.dj(t),t=t.gS(t);t.t();){v=t.gC(t)
if(v.b.c)w.E(0,v.a)}u.at=w},
$S:0}
B.d6W.prototype={
$0(){var w,v=this,u=v.a,t=A.c9(u.gjK(),x.N,x.T),s=v.c,r=v.d,q=r==null,p=q?null:r.b
p=p===!0||s>=95
w=q?null:r.c
r=q?null:r.d
if(r==null)r=0
t.m(0,v.b,new H.ft(s,p,w===!0,r))
return u.ay=t},
$S:0}
B.d6U.prototype={
$0(){var w,v,u,t,s,r,q=this,p=q.b
p.at=q.a.a
w=q.c
v=J.w(p.gjK(),w.gfa())
u=A.c9(p.gjK(),x.N,x.T)
w=w.gfa()
t=v==null
s=t?null:v.a
if(s==null)s=0
r=t?null:v.b
t=t?null:v.d
if(t==null)t=0
u.m(0,w,new H.ft(s,r===!0,!q.d,t))
p.ay=u},
$S:0}
B.d77.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.d6Y.prototype={
$0(){var w=this.a
w.x=!0
w.Q=w.z=!1
C.c.a6(w.r)},
$S:0}
B.d6Z.prototype={
$0(){return this.a.y=!0},
$S:0}
B.d7_.prototype={
$0(){var w=this.a,v=this.b
C.c.v(w.r,v)
w.Q=v.length<50
w.y=w.x=!1},
$S:0}
B.d70.prototype={
$0(){var w=this.a
w.z=w.r.length===0
w.y=w.x=!1},
$S:0}
B.d6V.prototype={
$0(){var w=this.a
w.w=this.b
w.z_(!0)},
$S:0}
B.d6T.prototype={
$1(d){var w,v=this,u=null,t=v.b,s=x.p,r=A.a([A.aR(A.r(u,u,C.h,u,u,new A.u(An.ex,u,u,A.p(999),u,u,C.k),u,5,u,u,u,u,u,44),u,u,u),C.J,A.d(t.a,u,u,u,u,u,Aj.cI,u,u,u)],s),q=t.d
if(q.length!==0)C.c.v(r,A.a([C.aa,A.d(q,u,u,u,u,u,A.ae(u,u,v.a.a.c.w,u,u,u,u,u,u,u,u,12.5,u,u,C.p,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)],s))
r.push(C.z)
r.push(new A.bO(1,C.al,A.dF(A.d(t.b,u,u,u,u,u,F.TZ,u,u,u),u,C.G,u,u,u,u,!1,C.B),u))
q=t.x.length===0
if(q)w=t.e==="vinculante"&&t.f===14
else w=!0
if(w){w=v.a
C.c.v(r,A.a([C.bK,A5.d_(K.a3i,D.f4P,D.elZ,new B.d6S(w,t,d),A.bN(w.a.c.w,u,u,u,u,u,u,C.rW,u,u,new A.bd(A.p(14),C.A),u,u,u))],s))}if(q)t=!(t.e==="vinculante"&&t.f===14)
else t=!1
if(t){t=v.a
q=t.a.c.w.j(0.14)
w=A.p(14)
C.c.v(r,A.a([C.bK,A.r(u,A.M(A.a([A.al(C.cY,t.a.c.w,u,u,u,20),C.ad,D.b7L],s),C.j,u,C.d,C.e,0,u,u),C.h,u,u,new A.u(q,u,u,w,u,u,C.k),u,u,u,u,C.hO,u,u,u)],s))}return A.cg(!0,new A.C(F.MS,A.x(r,C.n,u,C.d,C.E,0,C.i),u),C.W,!0)},
$S:46}
B.d6S.prototype={
$0(){var w=0,v=A.l(x.H),u=this,t,s,r,q,p,o,n,m,l,k,j,i
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:l=u.b
k=l.e==="vinculante"&&l.f===14
j=u.c
i=A.ad(j,!0).c
i.toString
A.ad(j,!1).bZ()
H.j8("sumulas",l.gfa(),!0,null,null,null)
j=$.cE()
t=l.gfa()
s=u.a.a.c
r=l.x
r=r.length!==0?r:y.e
q=l.z
if(!(q.length!==0))q=k?D.c7b:C.eF
p=l.Q
if(!p.gby(p))p=k?D.cTc:C.en
o=l.as
o=o.length!==0?o:l.b
n=A.a([],x.s)
m=C.b.q(l.d)
if(m.length!==0)n.push(m)
m=C.b.q(l.c)
if(m.length!==0)n.push(m)
j.kl(A.a([R.oq(null,null,null,s.w,S.f_,l.at,C.c.a3(n," \xb7 "),!1,l.b,"S\xfamula",Q.p4,"sumula-audio-"+t,!1,!0,null,null,null,"Audioaula \xb7 "+s.b,p,l.a,q,o,r)],x.I))
w=i.e!=null?2:3
break
case 2:w=4
return A.b(A.wX(i,null,null,null),$async$$0)
case 4:case 3:return A.j(null,v)}})
return A.k($async$$0,v)},
$S:2}
B.d78.prototype={
$0(){return A.ad(this.a,!1).dc()},
$S:0}
B.d79.prototype={
$1(d){return this.a.bC2(A.ave(K.a8i,d))},
$S:3}
B.d7a.prototype={
$0(){var w=this.a
return Y.zv(w.d,w.f)},
$S:0}
B.d74.prototype={
$0(){return this.a.z_(!0)},
$S:0}
B.d76.prototype={
$2(d,e){return C.X},
$S:11}
B.d75.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=this.b
if(e>=l.length)return K.a0R
w=l[e]
l=this.a
v=J.w(l.gjK(),w.gfa())
u=A.a([],x.s)
t=w.d
if(t.length!==0)u.push(t)
u.push(E.b_E(w.ax).a)
t=v==null
s=t?m:v.a
if((s==null?0:s)>0)u.push(v.b?"Conclu\xedda":""+v.a+"% ouvido")
u.push(w.b)
u=C.c.a3(u," \xb7 ")
s=l.a.c
r=w.gaql()
q=t?m:v.b
t=t?m:v.a
t=(t==null?0:t)>0?v.a/100:m
p=l.af6(w)
o=w.gfa()
n=x.O
return I.oz(56,new A.z("sumulas-audio-favorito-"+w.gfa(),n),new A.z("sumulas-audio-item-"+o,n),q===!0,s.w,r,p,m,new B.d72(l,w),new B.d73(l,w),t,m,u,w.a,m)},
$S:273}
B.d72.prototype={
$0(){return this.a.S7(this.b)},
$S:0}
B.d73.prototype={
$0(){var w=this.b,v=this.a
return w.x.length===0?v.bOt(w):v.a3Y(w)},
$S:0}
B.dxH.prototype={
$1(d){var w=this
return new B.Tn(w.a,w.b,w.c,w.d,w.e,w.f,w.r,null)},
$S:z+13}
B.cIU.prototype={
$1(d){return C.b.k(B.ear(d.a+" "+d.b),this.a)},
$S:z+14}
B.cIV.prototype={
$0(){return A.ad(this.a,!1).dc()},
$S:0}
B.cIW.prototype={
$1(d){var w=this.a
return w.l(new B.cIM(w,d))},
$S:3}
B.cIM.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.cIX.prototype={
$2(d,e){var w,v,u,t=null,s=this.b[e],r=s.d
if(r==null)r=this.a.a.r
w=s.e==null
v=w?C.b5:X.id
u=w?t:new B.cIL(d,s)
return new A.C(C.bO,I.oz(56,t,t,!1,r,!w,t,s.c,t,u,t,t,s.b,s.a,v),t)},
$S:90}
B.cIL.prototype={
$0(){A.ad(this.a,!1).bZ()
this.b.e.$0()},
$S:0};(function installTearOffs(){var w=a._static_1,v=a._instance_0u,u=a._instance_1u
w(B,"eTN","eBQ",15)
var t
v(t=B.an9.prototype,"gavG","bc5",1)
u(t,"gak1","ak2",2)
u(t=B.amD.prototype,"gbnw","af6",3)
v(t,"gavC","bc3",1)
v(t,"gbOu","bOv",1)
u(t,"gak1","ak2",2)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.Q,[B.rx,B.tu])
w(A.bY,[B.dCD,B.dqJ,B.dqI,B.dqy,B.dqw,B.dqu,B.dqi,B.dqj,B.dqp,B.dqr,B.ciG,B.d71,B.d6T,B.d79,B.dxH,B.cIU,B.cIW])
w(A.X,[B.L1,B.TB,B.Tn])
w(A.a7,[B.an9,B.amD,B.aTZ])
w(A.ck,[B.dqH,B.dqz,B.dqG,B.dqC,B.dqD,B.dqE,B.dqF,B.dqA,B.dqB,B.dqL,B.dqM,B.dqN,B.dqK,B.dqP,B.dqO,B.dqQ,B.dqR,B.dqv,B.dqn,B.dqo,B.dqq,B.dqt,B.dql,B.ciI,B.d6X,B.d6W,B.d6U,B.d77,B.d6Y,B.d6Z,B.d7_,B.d70,B.d6V,B.d6S,B.d78,B.d7a,B.d74,B.d72,B.d73,B.cIV,B.cIM,B.cIL])
w(A.cK,[B.dqx,B.dqk,B.dqm,B.dqs,B.d76,B.d75,B.cIX])
v(B.aMY,A.a_)})()
A.bF(b.typeUniverse,JSON.parse('{"TB":{"X":[],"m":[]},"Tn":{"X":[],"m":[]},"L1":{"X":[],"m":[]},"an9":{"a7":["L1"]},"aMY":{"a_":[],"m":[]},"amD":{"a7":["TB"]},"aTZ":{"a7":["Tn"]}}'))
var y={e:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/sumulas/sv-14-droll-barge.mp3",a:"tribunal,tipo,numero,numero_proposta,enunciado,situacao,ramo,audio_url,audio_duracao_segundos,peso_cobranca,audio_transcricao,audio_roteiro,audio_ideia_central,audio_resumo_cornell,audio_formula,audio_termos"}
var x=(function rtii(){var w=A.K
return{c:w("f4<F?>"),I:w("q<j0>"),t:w("q<T>"),n:w("q<nS>"),Y:w("q<eB>"),E:w("q<L<c>>"),s:w("q<c>"),R:w("q<i0>"),p:w("q<m>"),A:w("q<tu>"),F:w("L<tu>"),j:w("L<@>"),P:w("V<c,@>"),f:w("V<@,@>"),w:w("d5"),T:w("ft"),N:w("c"),D:w("oY"),O:w("z<c>"),u:w("R<rx>"),q:w("fl"),z:w("@"),S:w("o"),v:w("o?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.a0p=new A.O(20,28,20,40)
D.f8J=new A.z("sumulas-busca-esqueleto",x.O)
D.b67=new I.qo(8,D.f8J)
D.fdb=new A.z("sumulas-folha-esqueleto",x.O)
D.b6a=new I.qo(5,D.fdb)
D.e9p=new A.E("Audioaula desta s\xfamula em produ\xe7\xe3o. Ela aparece aqui assim que o \xe1udio ficar pronto.",null,Ah.awQ,null,null,null,null,null,null,null,null)
D.b7L=new A.aO(1,C.P,D.e9p,null)
D.brd=new A.a4(Ac.bnw,null,C.a2,null,null,null)
D.bcu=new E.T(0,0,1.08,"A \xc1gora apresenta.",G.c0,null)
D.bat=new E.T(0,1.08,5.8,"O inqu\xe9rito sigiloso que n\xe3o pode esconder a prova da defesa.",G.aZ,null)
D.bd8=new E.T(0,6.1,9.1,"S\xfamula Vinculante quatorze do Supremo Tribunal Federal.",G.c0,null)
D.bbr=new E.T(1,9.88,10.66,"Imagine a cena.",G.aZ,null)
D.bhu=new E.T(1,11.06,14.7,"O advogado chega \xe0 delegacia para defender o cliente investigado.",F.u,null)
D.bj6=new E.T(1,15.14,16.5,"Ele pede para ver o inqu\xe9rito.",F.u,null)
D.bbn=new E.T(1,16.96,18.18,"A resposta vem seca.",F.u,null)
D.bkv=new E.T(1,18.66,19.82,"Est\xe1 em sigilo, doutor.",F.u,null)
D.b9T=new E.T(1,20.2,21.16,"N\xe3o pode ver nada.",F.u,null)
D.bjT=new E.T(1,21.9,25.46,"Essa frase, dita assim, de forma gen\xe9rica, est\xe1 errada.",F.u,null)
D.bcv=new E.T(1,25.72,30.58,"E \xe9 exatamente esse erro que a S\xfamula Vinculante quatorze corrige.",F.u,null)
D.bgD=new E.T(2,31.22,32.72,"Primeiro, o texto oficial.",G.aZ,null)
D.baK=new E.T(2,33.54,50.54,"\xc9 direito do defensor, no interesse do representado, ter acesso amplo aos elementos de prova que, j\xe1 documentados em procedimento investigat\xf3rio realizado por \xf3rg\xe3o com compet\xeancia de pol\xedcia judici\xe1ria, digam respeito ao exerc\xedcio do direito de defesa.",A0.je,null)
D.biK=new E.T(2,51.24,54.56,"Guarde tr\xeas palavras, porque a prova mora nelas.",F.u,null)
D.bek=new E.T(2,55,55.64,"Defensor.",G.ez,null)
D.bfp=new E.T(2,56.2,57.48,"J\xe1 documentados.",G.ez,null)
D.baD=new E.T(2,57.86,58.56,"Defesa.",G.ez,null)
D.bli=new E.T(3,59.22,61.26,"Segundo, o que a s\xfamula protege.",G.aZ,null)
D.bf9=new E.T(3,61.86,65.44,"Ela protege o direito de defesa de verdade, n\xe3o no papel.",F.u,null)
D.baP=new E.T(3,66.04,67.84,"Ningu\xe9m se defende no escuro.",F.u,null)
D.be6=new E.T(3,68.34,83.92,"Se a pol\xedcia j\xe1 ouviu testemunha, j\xe1 juntou laudo, j\xe1 documentou uma prova contra o investigado, o defensor precisa conhecer esse material para orientar o cliente, pedir dilig\xeancia, impugnar ilegalidade e preparar a estrat\xe9gia.",F.u,null)
D.bj5=new E.T(3,84.38,89.32,"Sem acesso, a ampla defesa vira frase bonita na Constitui\xe7\xe3o.",F.u,null)
D.beM=new E.T(4,90,92.46,"Terceiro, o ponto que mais cai em prova.",G.aZ,null)
D.bbf=new E.T(4,93.16,94.28,"J\xe1 documentados.",F.u,null)
D.bfC=new E.T(4,94.78,97.82,"A s\xfamula n\xe3o entrega o futuro da investiga\xe7\xe3o.",F.u,null)
D.bdX=new E.T(4,98.38,107.22,"Dilig\xeancia em andamento, ainda n\xe3o documentada, pode continuar sigilosa quando revelar comprometeria a efici\xeancia da apura\xe7\xe3o.",F.u,null)
D.bhg=new E.T(4,107.72,107.98,"Exemplo simples.",F.u,null)
D.bfJ=new E.T(4,108.28,111,"A intercepta\xe7\xe3o autorizada ainda est\xe1 acontecendo.",F.u,null)
D.bh9=new E.T(4,111.48,114.1,"A defesa n\xe3o tem direito de acompanhar ao vivo.",F.u,null)
D.bbR=new E.T(4,114.62,120.82,"Mas, depois que o resultado entra nos autos e vira elemento documentado, o acesso passa a ser a regra.",F.u,null)
D.ba5=new E.T(5,121.54,124.7,"Quarto, sigilo n\xe3o \xe9 senha para negar tudo.",G.aZ,null)
D.bhr=new E.T(5,125.28,132.16,"O inqu\xe9rito pode ser sigiloso para o p\xfablico e, mesmo assim, aberto ao defensor na parte j\xe1 documentada.",F.u,null)
D.biq=new E.T(5,132.16,137,"Sigilo protege a investiga\xe7\xe3o de terceiros e das dilig\xeancias futuras.",F.u,null)
D.bhf=new E.T(5,137.38,142.18,"N\xe3o transforma prova j\xe1 juntada em segredo contra o pr\xf3prio investigado.",F.u,null)
D.bjK=new E.T(5,142.68,148.42,"Na quest\xe3o de prova, desconfie de alternativa que diz sigilo, logo acesso negado.",F.u,null)
D.bcg=new E.T(5,148.9,150.4,"Quase sempre \xe9 pegadinha.",F.u,null)
D.bdR=new E.T(6,151.1,153.76,"Quinto, o Estatuto da OAB anda junto.",G.aZ,null)
D.bft=new E.T(6,154.36,167.5,"O artigo s\xe9timo, inciso quatorze, garante ao advogado examinar autos de flagrante e de investiga\xe7\xf5es de qualquer natureza, findos ou em andamento, podendo copiar pe\xe7as e tomar apontamentos.",F.u,null)
D.bfr=new E.T(6,168.1,172.96,"Se os autos est\xe3o sujeitos a sigilo, o par\xe1grafo dez exige procura\xe7\xe3o.",F.u,null)
D.bjO=new E.T(6,173.36,183.64,"E o par\xe1grafo onze permite delimitar s\xf3 os elementos ligados a dilig\xeancias em andamento e ainda n\xe3o documentados, quando houver risco para a apura\xe7\xe3o.",F.u,null)
D.bbe=new E.T(6,184.14,185.22,"Perceba a harmonia.",F.u,null)
D.big=new E.T(6,185.22,190.12,"A lei e a s\xfamula dizem a mesma coisa, com a mesma fronteira.",F.u,null)
D.bgZ=new E.T(7,191.4,192.22,"Sexto, exemplo de prova.",G.aZ,null)
D.bbG=new E.T(7,192.9,202.18,"Delegado nega ao advogado, com procura\xe7\xe3o, c\xf3pia de depoimentos e laudos j\xe1 juntados ao inqu\xe9rito sigiloso, alegando apenas o sigilo.",F.u,null)
D.bjX=new E.T(7,202.8,205.14,"Isso viola a S\xfamula Vinculante quatorze.",F.u,null)
D.bkI=new E.T(7,205.9,206.96,"Agora troque o fato.",F.u,null)
D.bh3=new E.T(7,207.54,213.26,"O advogado quer saber qual ser\xe1 a pr\xf3xima busca e apreens\xe3o, ainda n\xe3o realizada.",F.u,null)
D.bbw=new E.T(7,213.26,220,"A\xed a negativa \xe9 leg\xedtima, porque n\xe3o existe elemento j\xe1 documentado, existe dilig\xeancia futura.",F.u,null)
D.biQ=new E.T(8,220.72,223.06,"S\xe9timo, e se negarem mesmo assim.",G.aZ,null)
D.bfP=new E.T(8,223.64,232.02,"A defesa pode buscar o juiz competente e, contra ato que contrarie s\xfamula vinculante, cabe reclama\xe7\xe3o ao Supremo Tribunal Federal.",F.u,null)
D.bd4=new E.T(8,232.52,244.4,"Negar acesso com inten\xe7\xe3o de prejudicar a defesa ainda pode gerar responsabiliza\xe7\xe3o por abuso de autoridade, nos termos do Estatuto da OAB e da Lei de Abuso de Autoridade.",F.u,null)
D.bgh=new E.T(8,245.08,249.78,"Em prova, a via cl\xe1ssica cobrada \xe9 a reclama\xe7\xe3o constitucional.",F.u,null)
D.bkf=new E.T(9,250.42,253.02,"Para fechar, a frase que resolve a quest\xe3o.",G.aZ,null)
D.bdv=new E.T(9,253.8,256.56,"Prova j\xe1 documentada, defesa enxerga.",F.u,null)
D.bdt=new E.T(9,257.08,261.54,"Dilig\xeancia em andamento e n\xe3o documentada, sigilo pode proteger.",G.c0,null)
D.bc_=new E.T(9,262.04,262.66,"Repita comigo.",G.c0,null)
D.bcj=new E.T(9,263.28,265.46,"Documentou, abriu para a defesa.",G.c0,null)
D.bfe=new E.T(9,266.02,269.2,"N\xe3o documentou e est\xe1 em andamento, pode delimitar.",F.u,null)
D.bkw=new E.T(9,269.2,281.72,"Essa \xe9 a S\xfamula Vinculante quatorze, uma das mais cobradas em OAB e concursos, porque junta Constitui\xe7\xe3o, processo penal e prerrogativa da advocacia numa regra s\xf3.",F.u,null)
D.c7b=w([D.bcu,D.bat,D.bd8,D.bbr,D.bhu,D.bj6,D.bbn,D.bkv,D.b9T,D.bjT,D.bcv,D.bgD,D.baK,D.biK,D.bek,D.bfp,D.baD,D.bli,D.bf9,D.baP,D.be6,D.bj5,D.beM,D.bbf,D.bfC,D.bdX,D.bhg,D.bfJ,D.bh9,D.bbR,D.ba5,D.bhr,D.biq,D.bhf,D.bjK,D.bcg,D.bdR,D.bft,D.bfr,D.bjO,D.bbe,D.big,D.bgZ,D.bbG,D.bjX,D.bkI,D.bh3,D.bbw,D.biQ,D.bfP,D.bd4,D.bgh,D.bkf,D.bdv,D.bdt,D.bc_,D.bcj,D.bfe,D.bkw],x.t)
D.aP3=new B.rx("vinculantes","Vinculantes","As que obrigam todo o Judici\xe1rio e a Administra\xe7\xe3o","STF",N.aeY,64,3,C.o,C.el)
D.aP2=new B.rx("stf","STF","Supremo Tribunal Federal, mat\xe9ria constitucional","STF",N.mv,736,2,C.aj,C.e9)
D.aP4=new B.rx("stj","STJ","Superior Tribunal de Justi\xe7a, lei federal","STJ",N.mv,676,2,C.bj,C.c1)
D.aP1=new B.rx("tst","TST","Tribunal Superior do Trabalho","TST",N.mv,463,1,C.f6,C.ia)
D.aP6=new B.rx("tse","TSE","Tribunal Superior Eleitoral","TSE",N.mv,73,1,C.jG,C.nA)
D.aP5=new B.rx("stm","STM","Superior Tribunal Militar","STM",N.mv,18,1,C.xz,C.Oq)
D.Fa=w([D.aP3,D.aP2,D.aP4,D.aP1,D.aP6,D.aP5],A.K("q<rx>"))
D.PV=w([],x.A)
D.cep=w(["Situa\xe7\xe3o","Defesa acessa?"],x.s)
D.czD=w(["Prova j\xe1 documentada nos autos","Sim, acesso amplo"],x.s)
D.ckH=w(["Dilig\xeancia em andamento, n\xe3o documentada","Pode ficar sigilosa"],x.s)
D.c4P=w(["Resultado da dilig\xeancia juntado aos autos","Sim, virou documentado"],x.s)
D.cma=w([D.czD,D.ckH,D.c4P],x.E)
D.dQA=new M.oY("A fronteira da SV 14",D.cep,D.cma)
D.c7j=w(["Dispositivo","Regra"],x.s)
D.c7V=w(["Inciso XIV","Examinar autos, copiar pe\xe7as e tomar apontamentos"],x.s)
D.cbt=w(["\xa7 10","Autos sigilosos exigem procura\xe7\xe3o"],x.s)
D.clL=w(["\xa7 11","Delimitar s\xf3 dilig\xeancia em andamento n\xe3o documentada"],x.s)
D.c53=w([D.c7V,D.cbt,D.clL],x.E)
D.dQB=new M.oY("Estatuto da OAB, art. 7\xba",D.c7j,D.c53)
D.cNM=w(["Documentou?","Resultado"],x.s)
D.c7n=w(["Documentou","Abriu para a defesa"],x.s)
D.czk=w(["N\xe3o documentou, em andamento","Pode delimitar"],x.s)
D.czp=w([D.c7n,D.czk],x.E)
D.dQz=new M.oY("Para fechar",D.cNM,D.czp)
D.cTc=new A.dx([4,D.dQA,6,D.dQB,9,D.dQz],A.K("dx<o,oY>"))
D.e8L=new A.E("Nenhuma s\xfamula com \xe1udio com esse nome.",null,W.wx,C.I,null,null,null,null,null,null,null)
D.ddM=new A.C(Ai.kt,D.e8L,null)
D.f6l=new A.z("sumulas-audio-esqueleto-lista",x.O)
D.b6c=new I.qo(8,D.f6l)
D.dOG=new O.da(D.b6c,null)
D.dOE=new A.ip(F.uv,D.dOG,null)
D.efg=new A.E("S\xfamula n\xe3o encontrada agora.",null,null,null,null,null,null,null,null,null,null)
D.dPj=new A.eg(D.efg,null,null,null,null,null,null,null,null,null,null,null,null,C.a9,!1,null,null,null,C.v,null)
D.ejw=new A.E("Audioaula desta s\xfamula ainda em produ\xe7\xe3o.",null,null,null,null,null,null,null,null,null,null)
D.dPm=new A.eg(D.ejw,null,null,null,null,null,null,null,null,null,null,null,null,C.a9,!1,null,null,null,C.v,null)
D.eig=new A.E("N\xe3o foi poss\xedvel abrir esta s\xfamula agora.",null,null,null,null,null,null,null,null,null,null)
D.dPK=new A.eg(D.eig,null,null,null,null,null,null,null,null,null,null,null,null,C.a9,!1,null,null,null,C.v,null)
D.eeY=new A.E("Carregando as s\xfamulas da categoria\u2026",null,C.bM,null,null,null,null,null,null,null,null)
D.ek3=new A.E("N\xe3o foi poss\xedvel carregar as s\xfamulas agora.",null,Ad.av2,C.I,null,null,null,null,null,null,null)
D.ekT=new A.E("N\xe3o foi poss\xedvel carregar as s\xfamulas.",null,C.bz,null,null,null,null,null,null,null,null)
D.elZ=new A.E("Ouvir audioaula",null,Ae.c_,null,null,null,null,null,null,null,null)
D.eqA=new I.p0("Categorias","Vinculantes primeiro, depois por tribunal",C.cd,C.o,null)
D.eqC=new I.p0("S\xfamulas com \xe1udio","Toque para ouvir",C.cY,C.o,null)
D.f4P=new A.z("sumulas-audio-ouvir",x.O)
D.f68=new A.z("voltar-topo-sumulas-audio",x.O)
D.fdR=new A.z("sumulas-audio-busca",x.O)})()};
(a=>{a["l+tkDVfr6qRDAMrmUFFd1zKh4lk="]=a.current})($__dart_deferred_initializers__);