((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,U,A3,A4,A5,A6,V,I,Q,W,A7,A8,A9,Aa,Ab,Ac,L,P,Ad,Ae,Af,Ag,Ah,E,F,M,Ai,B={
rm(d){var w=d==null?null:C.b.q(J.a3(d))
return w==null?"":w},
eEL(d){var w,v,u,t,s,r,q,p,o=null,n=x.f,m=n.b(d)?J.w(d,"frases"):o
if(!x.j.b(m))return C.eF
w=A.a([],x.t)
for(v=J.aj(m);v.t();){u=v.gC(v)
if(n.b(u)){t=J.P(u)
s=t.h(u,"paragrafo")
if(typeof s=="number")s=C.l.a8(s)
else{s=s==null?o:C.b.q(J.a3(s))
s=A.b7(s==null?"":s,o)}if(s==null)s=0
r=A.c7(t.h(u,"inicio"))
if(r==null)r=o
if(r==null)r=0
q=A.c7(t.h(u,"fim"))
if(q==null)q=o
if(q==null)q=0
p=t.h(u,"texto")
p=p==null?o:C.b.q(J.a3(p))
if(p==null)p=""
t=t.h(u,"formato")
t=t==null?o:C.b.q(J.a3(t))
switch(t==null?"":t){case"titulo":t=G.aZ
break
case"topico":t=G.ez
break
case"citacao":t=A1.je
break
case"destaque":t=G.c1
break
default:t=F.u
break}w.push(new E.S(s,r,q,p,t,o))}}return w},
eHX(d){var w,v,u,t,s,r,q=x.f,p=q.b(d)?J.w(d,"tabela"):null
if(!q.b(p))return C.ep
q=J.P(p)
w=q.h(p,"paragrafo")
v=typeof w=="number"?C.l.a8(w):A.b7(B.rm(w),null)
if(v==null)v=5
u=new B.dCb()
w=B.rm(q.h(p,"titulo"))
t=u.$1(q.h(p,"cabecalho"))
s=A.a([],x.E)
r=x.j
if(r.b(q.h(p,"linhas")))for(q=J.aj(r.a(q.h(p,"linhas")));q.t();)s.push(u.$1(q.gC(q)))
return A.a5([v,new M.oX(w,t,s)],x.S,x.D)},
dUE(d){var w,v,u,t
if(x.j.b(d)){w=A.a([],x.s)
for(v=J.aj(d);v.t();){u=v.gC(v)
t=u==null?null:C.b.q(J.a3(u))
w.push(t==null?"":t)}}else w=C.t
return w},
eEu(d){var w,v,u,t="audio_resumo_cornell",s="audio_formula",r="audio_termos",q="explicacao",p=J.P(d),o=B.rm(p.h(d,"audio_ideia_central")),n=x.f,m=n.b(p.h(d,t))?A.bQ(n.a(p.h(d,t)),x.N,x.z):C.bH,l=n.b(p.h(d,s))?A.bQ(n.a(p.h(d,s)),x.N,x.z):C.bH,k=A.a([],x.R),j=x.j
if(j.b(p.h(d,r)))for(p=J.aj(j.a(p.h(d,r)));p.t();){w=p.gC(p)
if(n.b(w)){j=J.P(w)
v=j.h(w,"termo")
v=v==null?null:C.b.q(J.a3(v))
if(v==null)v=""
j=j.h(w,q)
j=j==null?null:C.b.q(J.a3(j))
k.push(new M.i0(v,j==null?"":j))}}u=new M.Dr("",o,"",B.dUE(m.h(0,"perguntas")),B.dUE(m.h(0,"anotacoes")),B.rm(m.h(0,"sintese")),B.rm(l.h(0,"frase")),B.rm(l.h(0,q)),B.dUE(l.h(0,"passos")),k,"","")
return u.gpT()?null:u},
eB1(d){return B.cDl(d)},
cDl(d){var w,v,u,t,s,r,q="audio_transcricao",p=J.P(d),o=B.rm(p.h(d,"tipo")),n=B.rm(p.h(d,"tribunal")),m=p.h(d,"numero"),l=typeof m=="number"?C.l.a8(m):A.b7(B.rm(m),null)
m=p.h(d,"numero_proposta")
w=typeof m=="number"?C.l.a8(m):A.b7(B.rm(m),null)
switch(o){case"vinculante":m=C.b.q("S\xfamula Vinculante "+A.n(l==null?"":l))
break
case"proposta_vinculante":m=C.b.q("PSV "+A.n(w==null?"":w)+", proposta aprovada")
break
default:m=C.b.q("S\xfamula "+A.n(l==null?"":l)+" do "+n)
break}v=B.rm(p.h(d,"enunciado"))
u=B.rm(p.h(d,"situacao"))
t=B.rm(p.h(d,"ramo"))
s=B.rm(p.h(d,"audio_url"))
A.c7(p.h(d,"audio_duracao_segundos"))
r=p.h(d,"peso_cobranca")
r=typeof r=="number"?C.l.a8(r):A.b7(B.rm(r),null)
r=C.m.U(r==null?1:r,1,3)
return new B.tu(m,v,u,t,o,l,n,w,s,B.eEL(p.h(d,q)),B.eHX(p.h(d,q)),B.rm(p.h(d,"audio_roteiro")),B.eEu(d),r)},
dUG(d){var w,v,u,t,s=A.a(d.split("-"),x.s)
if(s.length<3)return d
w=s[0]
v=s[1]
u=C.c.a3(C.c.ff(s,2),"-")
switch(v){case"vinculante":t="S\xfamula Vinculante "+u
break
case"proposta_vinculante":t="PSV "+u+", proposta aprovada"
break
default:t="S\xfamula "+u+" do "+w
break}return t},
apM(d){var w,v,u=d.split("-")
if(u.length<3)return null
for(w=0;w<6;++w){v=D.F1[w]
if(v.d===u[0]&&C.c.k(v.e,u[1]))return v}return null},
dyp(){var w=0,v=A.l(x.v),u,t=2,s=[],r,q,p
var $async$dyp=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
r=$.b_().b
r===$&&A.f()
w=7
return A.b(r.a0("sumulas").lO(0,C.ng).r1("audio_url","is",null).Vo("audio_url","").aF(0,C.bf),$async$dyp)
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
return A.k($async$dyp,v)},
exg(){return new B.L0(null)},
dxb(d,e,f,g,h,i,j,k){return A.ad(d,!1).ai(A.bk(new B.dxg(e,k,g,h,f,i,j),new A.fu("atalho-"+e,null),x.H))},
e9K(d){var w,v,u,t,s,r
for(w=d.toLowerCase().split(""),v=w.length,u=0,t="";u<v;++u){s=w[u]
r=C.nE.h(0,s)
t+=r==null?s:r}return t.charCodeAt(0)==0?t:t},
ry:function ry(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
dCb:function dCb(){},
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
L0:function L0(d){this.a=d},
amY:function amY(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.r=""
_.c=_.a=_.ax=_.at=_.as=_.Q=_.z=_.y=_.x=_.w=null},
dqi:function dqi(d,e,f){this.a=d
this.b=e
this.c=f},
dqa:function dqa(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dqh:function dqh(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dqd:function dqd(d,e){this.a=d
this.b=e},
dqe:function dqe(d){this.a=d},
dqf:function dqf(d){this.a=d},
dqg:function dqg(d,e){this.a=d
this.b=e},
dqb:function dqb(d,e){this.a=d
this.b=e},
dqc:function dqc(d){this.a=d},
dqk:function dqk(d){this.a=d},
dqm:function dqm(d){this.a=d},
dqn:function dqn(d){this.a=d},
dqo:function dqo(d){this.a=d},
dql:function dql(d){this.a=d},
dqq:function dqq(d,e){this.a=d
this.b=e},
dqp:function dqp(d,e){this.a=d
this.b=e},
dqr:function dqr(d,e){this.a=d
this.b=e},
dqs:function dqs(d){this.a=d},
dqj:function dqj(d){this.a=d},
dq9:function dq9(d,e,f){this.a=d
this.b=e
this.c=f},
dq8:function dq8(d,e,f){this.a=d
this.b=e
this.c=f},
dq6:function dq6(d){this.a=d},
dq7:function dq7(d,e,f){this.a=d
this.b=e
this.c=f},
dq5:function dq5(d){this.a=d},
dpU:function dpU(){},
dpV:function dpV(){},
dpW:function dpW(){},
dpY:function dpY(){},
dpZ:function dpZ(d){this.a=d},
dq_:function dq_(d,e){this.a=d
this.b=e},
dq0:function dq0(){},
dq1:function dq1(d,e){this.a=d
this.b=e},
dq2:function dq2(){},
dq3:function dq3(){},
dq4:function dq4(d,e){this.a=d
this.b=e},
dpX:function dpX(d,e){this.a=d
this.b=e},
aMH:function aMH(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
chV:function chV(d,e){this.a=d
this.b=e},
chT:function chT(d){this.a=d},
Tz:function Tz(d,e){this.c=d
this.a=e},
amr:function amr(d,e,f,g,h,i){var _=this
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
d6f:function d6f(d){this.a=d},
d6a:function d6a(d,e,f){this.a=d
this.b=e
this.c=f},
d69:function d69(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d67:function d67(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d6l:function d6l(d,e){this.a=d
this.b=e},
d6b:function d6b(d){this.a=d},
d6c:function d6c(d){this.a=d},
d6d:function d6d(d,e){this.a=d
this.b=e},
d6e:function d6e(d){this.a=d},
d68:function d68(d,e){this.a=d
this.b=e},
d66:function d66(d,e){this.a=d
this.b=e},
d65:function d65(d,e,f){this.a=d
this.b=e
this.c=f},
d6m:function d6m(d){this.a=d},
d6n:function d6n(d){this.a=d},
d6o:function d6o(d){this.a=d},
d6i:function d6i(d){this.a=d},
d6k:function d6k(){},
d6j:function d6j(d,e){this.a=d
this.b=e},
d6g:function d6g(d,e){this.a=d
this.b=e},
d6h:function d6h(d,e){this.a=d
this.b=e},
dxg:function dxg(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
Tl:function Tl(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aTI:function aTI(d){var _=this
_.d=d
_.e=""
_.c=_.a=null},
cIf:function cIf(d){this.a=d},
cIg:function cIg(d){this.a=d},
cIh:function cIh(d){this.a=d},
cI7:function cI7(d,e){this.a=d
this.b=e},
cIi:function cIi(d,e){this.a=d
this.b=e},
cI6:function cI6(d,e){this.a=d
this.b=e}},D,K,Aj,Ak,Al,Am,An,X,Y,N,Z,O,A_,Ao,A0,R,G,A1,H,A2,Ap,S,T,Aq
J=c[1]
A=c[0]
C=c[2]
U=c[879]
A3=c[778]
A4=c[186]
A5=c[178]
A6=c[471]
V=c[197]
I=c[205]
Q=c[162]
W=c[890]
A7=c[770]
A8=c[198]
A9=c[211]
Aa=c[188]
Ab=c[891]
Ac=c[371]
L=c[171]
P=c[362]
Ad=c[892]
Ae=c[633]
Af=c[769]
Ag=c[604]
Ah=c[366]
E=c[131]
F=c[765]
M=c[103]
Ai=c[772]
B=a.updateHolder(c[17],B)
D=c[889]
K=c[878]
Aj=c[359]
Ak=c[349]
Al=c[738]
Am=c[245]
An=c[767]
X=c[732]
Y=c[596]
N=c[728]
Z=c[196]
O=c[227]
A_=c[187]
Ao=c[176]
A0=c[147]
R=c[529]
G=c[775]
A1=c[776]
H=c[179]
A2=c[346]
Ap=c[350]
S=c[221]
T=c[376]
Aq=c[766]
B.ry.prototype={
gaq(){return this.b}}
B.tu.prototype={
gf8(){var w=this,v=w.f
if(v==null)v=w.w
return w.r+"-"+w.e+"-"+A.n(v==null?w.a:v)},
ga7Q(){var w=this.f
return this.e+"-"+A.n(w==null?this.a:w)},
gaqs(){if(this.x.length===0)var w=this.e==="vinculante"&&this.f===14
else w=!0
return w}}
B.L0.prototype={
K(){var w=null
return new B.amY(new A.ci(C.aS,$.aD()),A.kf(!0,w,!0,!0,w,w,!1),A.i9(0,!0,w,w))}}
B.amY.prototype={
gak7(){var w=this.x
return w==null?this.x=D.PH:w},
gjI(){var w=this.z
return w==null?this.z=A.H(x.N,x.T):w},
gafq(){var w=this.Q
return w==null?this.Q=A.au(x.N):w},
a2(){var w=this
w.a7()
$.cE().af(0,w.gavK())
w.ax=!0
w.Ja()},
Ja(){var w=0,v=A.l(x.H),u=this,t,s
var $async$Ja=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=2
return A.b(H.qZ("sumulas"),$async$Ja)
case 2:t=e
w=3
return A.b(E.HX("sumulas"),$async$Ja)
case 3:s=e
if(u.c!=null)u.l(new B.dqi(u,t,s))
return A.j(null,v)}})
return A.k($async$Ja,v)},
aAs(d){var w=!0
if(!this.gafq().k(0,d.gf8()))if(!this.gafq().k(0,d.ga7Q())){w=J.w(this.gjI(),d.gf8())
w=w==null?null:w.c
w=w===!0}return w},
Sb(d){return this.bbH(d)},
bbH(d){var w=0,v=A.l(x.H),u=this,t,s,r,q,p
var $async$Sb=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:s={}
r=u.aAs(d)
q=A.ck(u.gafq(),x.N)
q.H(0,d.ga7Q())
p=s
w=2
return A.b(E.Ar("sumulas",d.gf8(),q),$async$Sb)
case 2:t=p.a=f
w=r&&t.k(0,d.gf8())?3:4
break
case 3:p=s
w=5
return A.b(E.Ar("sumulas",d.gf8(),t),$async$Sb)
case 5:p.a=f
case 4:if(u.c!=null)u.l(new B.dqa(s,u,d,r))
H.j7("sumulas",d.gf8(),!1,null,!r,null)
return A.j(null,v)}})
return A.k($async$Sb,v)},
bcl(){var w,v,u,t,s,r,q,p=this,o=null,n=$.cE(),m=n.gf0()
if(m==null||!C.b.O(m.a,"sumula-audio-"))return
w=C.b.aA(m.a,13)
v=n.at
u=v==null?o:C.m.ah(v.a,1000)
if(u==null)u=0
if(u<=0)return
t=C.m.U(C.l.ac(C.m.ah(n.as.a,1000)/u*100),0,100)
s=J.w(p.gjI(),w)
v=s==null
r=v?o:s.b
q=r===!0||t>=95
if((v?o:s.a)===t){r=(v?o:s.b)!==q
v=r}else v=!0
if(v)if(p.c!=null)p.l(new B.dqh(p,w,t,q,s))
p.bLy()},
aIV(d){var w,v,u,t,s=this,r=$.cE(),q=r.gf0()
if(q==null||!C.b.O(q.a,"sumula-audio-"))return
w=C.b.aA(q.a,13)
v=J.w(s.gjI(),w)
if(v==null)return
u=s.at
t=!1
if(!d)if(s.as===w)if(u!=null)if(r.r)if(Math.abs(v.a-u)<5)t=!(v.b&&u<95)
if(t)return
s.as=w
t=v.a
s.at=t
H.j7("sumulas",w,!1,v.b,null,t)},
bLy(){return this.aIV(!1)},
p(){var w,v=this
v.aIV(!0)
w=v.ax
if(w===!0)$.cE().W(0,v.gavK())
w=v.w
if(w!=null)w.T(0)
w=v.d
w.a1$=$.aD()
w.Y$=0
v.e.p()
v.f.p()
v.a5()},
ak6(d){var w,v=this
v.l(new B.dqd(v,d))
w=v.w
if(w!=null)w.T(0)
if(C.b.q(d).length<2){v.l(new B.dqe(v))
return}v.l(new B.dqf(v))
v.w=A.cB(C.dv,new B.dqg(v,d))},
Sl(d,e){return this.bQc(d,e)},
bQb(d){return this.Sl(d,!0)},
bQc(d,e){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o,n
var $async$Sl=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:if(!d.gaqs()){w=1
break}if(e)H.j7("sumulas",d.gf8(),!0,null,null,null)
s=$.cE()
r=d.gf8()
q=d.x
q=q.length!==0?q:y.e
p=d.as
p=p.length!==0?p:d.b
o=A.a([],x.s)
n=C.b.q(d.d)
if(n.length!==0)o.push(n)
n=C.b.q(d.c)
if(n.length!==0)o.push(n)
s.kk(A.a([S.op(null,null,null,C.o,T.f1,d.at,C.c.a3(o," \xb7 "),!1,d.b,"S\xfamula",R.p2,"sumula-audio-"+r,!0,null,null,null,"Audioaula \xb7 S\xfamulas",d.Q,d.a,d.z,p,q)],x.I))
s=t.c
w=s!=null?3:4
break
case 3:w=5
return A.b(A.wY(s,null,null,null),$async$Sl)
case 5:case 4:case 1:return A.j(u,v)}})
return A.k($async$Sl,v)},
A(a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0="sumulas-audio",a1="Buscar n\xfamero, tema ou tribunal",a2=C.b.q(e.r).toLowerCase(),a3=x.u,a4=A.G(new A.R(D.F1,new B.dqk(a2),a3),a3.i("J.E"))
a3=e.f
w=A9.IQ(A8.a3d(new B.dql(e),new B.dqm(e),new B.dqn(e),new B.dqo(e)),e.d,e.e,a1,"Busca s\xf3 das S\xfamulas, resultado toca play direto",a0,C.o,C.Cy,"Ou\xe7a cada s\xfamula explicada, da mais importante para a menos cobrada.","assets/images/sumulas-painel.webp",e.gak5(),d,"S\xfamulas","em \xe1udio")
v=x.p
u=A.a([],v)
if(a2.length!==0){t=A.a([],v)
s=e.y
if(s===!0)C.c.v(t,A.a([D.b6H,C.X],v))
if(e.gak7().length!==0){s=A.a([D.eqU,C.z],v)
for(r=e.gak7(),q=r.length,p=x.O,o=x.s,n=x.N,m=x.T,l=0;l<r.length;r.length===q||(0,A.I)(r),++l){k=r[l]
j=A.a([],o)
i=k.d
if(i.length!==0)j.push(i)
j.push(E.b_i(k.ax).a)
i=e.z
if(i==null)i=e.z=A.H(n,m)
i=J.w(i,k.gf8())
i=i==null?d:i.a
if((i==null?0:i)>0){i=e.z
if(i==null)i=e.z=A.H(n,m)
if(J.w(i,k.gf8()).b)i="Conclu\xedda"
else{i=e.z
if(i==null)i=e.z=A.H(n,m)
i=""+J.w(i,k.gf8()).a+"% ouvido"}j.push(i)}j.push(k.b)
j=C.c.a3(j," \xb7 ")
i=B.apM(k.gf8())
i=i==null?d:i.w
if(i==null)i=C.o
if(k.x.length===0)h=k.e==="vinculante"&&k.f===14
else h=!0
g=e.z
if(g==null)g=e.z=A.H(n,m)
g=J.w(g,k.gf8())
g=g==null?d:g.b
f=e.z
if(f==null)f=e.z=A.H(n,m)
f=J.w(f,k.gf8())
f=f==null?d:f.a
if((f==null?0:f)>0){f=e.z
if(f==null)f=e.z=A.H(n,m)
f=J.w(f,k.gf8()).a/100}else f=d
C.c.v(s,A.a([new I.ox(k.a,j,i,h,g===!0,f,new B.dqp(e,k),e.aAs(k),new B.dqq(e,k),d,d,d,new A.z("sumulas-busca-"+k.e+"-"+A.n(k.f),p),new A.z("sumulas-busca-favorito-"+k.gf8(),p),d),C.M],v))}s.push(C.a6)
C.c.v(t,s)}s=e.y
if(s!==!0&&e.gak7().length===0&&a4.length===0)t.push(D.del)
C.c.v(u,t)}if(a4.length!==0){t=A.a([D.eqS,C.z],v)
for(s=a4.length,l=0;l<a4.length;a4.length===s||(0,A.I)(a4),++l){k=a4[l]
C.c.v(t,A.a([new B.aMH(k,e.ayV(k),new B.dqr(e,k),d),C.X],v))}C.c.v(u,t)}return A.by(d,C.L,new A.aN(C.V,d,C.a_,C.v,A.a([A.bn(!0,d,A.a([w,new A.B(F.My,A.x(u,C.av,d,C.d,C.e,0,C.i),d)],v),a3,d,F.Mb,d,d,C.B,!1),A_.H2(a0,C.o,320,new B.dqs(e),d,a1,a3)],v),d),d,d,d)},
ayV(d){var w=J.dl(this.gjI())
w=w.ed(w,new B.dqj(d))
return w.gD(w)},
Zw(d){return this.bg_(d)},
bg_(d){var w=0,v=A.l(x.F),u,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$Zw=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:i=x.A
h=A.a([],i)
t=x.f,s=x.N,r=x.z,q=d.e,p=q.length===1,o=d.d,n=0
case 3:m=$.b_().b
m===$&&A.f()
l=m.a0("sumulas").aD(0,"tribunal,tipo,numero,numero_proposta,enunciado,situacao,ramo,audio_url").a9("tribunal",o)
if(p)l=l.a9("tipo",C.c.gN(q))
else{m=l.eF(l.eG("tipo","in.("+l.n5(q)+")"))
l=new A.kv(m.a,m.b,A.fV("supabase.postgrest"),l.$ti)}w=5
return A.b(l.pL(0,"numero",!0,!1).pL(0,"numero_proposta",!0,!1).jw(n,n+999).aF(0,C.f_),$async$Zw)
case 5:k=f
m=A.a([],i)
for(j=J.aj(k);j.t();)m.push(B.cDl(A.bQ(t.a(j.gC(j)),s,r)))
C.c.v(h,m)
if(m.length<1000){w=4
break}n+=1000
w=3
break
case 4:u=h
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$Zw,v)},
N7(d){return this.b9a(d)},
b9a(d){var w=0,v=A.l(x.H),u=this,t,s
var $async$N7=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:t=u.Zw(d)
s=u.c
s.toString
w=2
return A.b(A.dk(C.J,null,new B.dq9(u,t,d),null,s,!0,!0,!0,null,null,null,!1,!1,x.H),$async$N7)
case 2:u.Ja()
return A.j(null,v)}})
return A.k($async$N7,v)},
Jg(d,e){return this.bQa(d,e)},
aku(d){return this.Jg(d,!0)},
bQa(d,e){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Jg=A.h(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:g=A.a(d.split("-"),x.s)
if(g.length<3){w=1
break}q=g[0]
p=g[1]
o=A.b7(C.c.a3(C.c.ff(g,2),"-"),null)
t=4
k=$.b_().b
k===$&&A.f()
n=k.a0("sumulas").aD(0,y.a).a9("tribunal",q).a9("tipo",p)
if(J.A(p,"proposta_vinculante")){k=n
j=o
i=k.a9("numero_proposta",j==null?-1:j)}else{k=n
j=o
i=k.a9("numero",j==null?-1:j)}n=i
w=7
return A.b(n.bB(1).aF(0,C.bf),$async$Jg)
case 7:m=a1
if(r.c==null){w=1
break}if(J.bF(m)){r.c.a_(x.q).f.aJ(D.dPS)
w=1
break}l=B.cDl(A.bQ(J.eK(m),x.N,x.z))
if(!l.gaqs()){r.c.a_(x.q).f.aJ(D.dPV)
w=1
break}w=8
return A.b(r.Sl(l,e),$async$Jg)
case 8:t=2
w=6
break
case 4:t=3
f=s.pop()
k=r.c
if(k!=null)k.a_(x.q).f.aJ(D.dQi)
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Jg,v)},
o3(d){return this.b8o(d)},
b8o(a4){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$o3=A.h(function(a5,a6){if(a5===1)return A.i(a6,v)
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
return A.b(B.dyp(),$async$o3)
case 9:s=a6
if(t.c==null){w=1
break}r=J.bO(J.hm(t.gjI()),new B.dpU())
q=r.gD(r)
r=J.bO(J.hm(t.gjI()),new B.dpV())
p=r.gD(r)
o=J.kG(J.hm(t.gjI()),0,new B.dpW())
n=C.c.cf(D.F1,0,new B.dpY())
r=t.c
r.toString
m=s==null?"\xc1udios prontos: contagem indispon\xedvel agora":A.n(s)+" de "+n+" s\xfamulas com audioaula pronta"
l=q===0?"Ou\xe7a uma audioaula at\xe9 95% para concluir a primeira.":"Conclu\xedda \xe9 audioaula ouvida at\xe9 95% ou mais."
l=A.a([new L.eA(m,"O restante entra conforme o \xe1udio for produzido, sem n\xfamero inventado.",C.cS,null,null),new L.eA(""+q+" s\xfamulas conclu\xeddas",l,Ap.hO,null,null),new L.eA(""+p+" em andamento","Continue pelos Recentes.",A2.eB,null,new B.dpZ(t)),new L.eA(A.n(o)+" aberturas registradas","Plays das audioaulas salvos na sua conta.",C.dw,null,null)],x.Y)
for(k=0;k<6;++k){j=D.F1[k]
l.push(new L.eA(j.b+" \xb7 "+t.ayV(j)+" de "+j.f+" conclu\xeddas",j.c,j.x,j.w,new B.dq_(t,j)))}w=10
return A.b(B.dxb(r,"sumulas-desempenho",C.o,"Seu avan\xe7o nas S\xfamulas, salvo na sua conta.",C.fg,l,"","Desempenho"),$async$o3)
case 10:w=4
break
case 6:r=J.dl(t.gjI())
i=r.ed(r,new B.dq0()).bo(0)
r=t.c
r.toString
m=A.a([],x.Y)
for(l=i.length,k=0;k<i.length;i.length===l||(0,A.I)(i),++k){h=i[k]
g=h.a
f=B.dUG(g)
e=h.b
if(e.b)e="Conclu\xedda"
else{e=e.a
e=e>0?""+e+"% ouvido":"Guardada para ouvir"}g=B.apM(g)
g=g==null?null:g.w
m.push(new L.eA(f,e,C.df,g,new B.dq1(t,h)))}w=11
return A.b(B.dxb(r,"sumulas-favoritos",C.o,"S\xfamulas que voc\xea guardou, toque para ouvir.",C.c7,m,"Nenhum favorito ainda. Favorite uma s\xfamula e ela aparece aqui.","Favoritos"),$async$o3)
case 11:w=4
break
case 7:r=J.dl(t.gjI())
d=r.ed(r,new B.dq2()).bo(0)
C.c.b9(d,new B.dq3())
r=t.c
r.toString
m=A.a([],x.Y)
for(l=A.c3(d,0,A.cx(25,"count",x.S),A.a0(d).c),g=l.$ti,l=new A.bi(l,l.gD(0),g.i("bi<at.E>")),g=g.i("at.E");l.t();){f=l.d
if(f==null)f=g.a(f)
e=f.a
a0=B.dUG(e)
a1=f.b
if(a1.b)a2=" \xb7 conclu\xedda"
else{a2=a1.a
a2=a2>0?" \xb7 "+a2+"% ouvido":""}e=B.apM(e)
e=e==null?null:e.w
m.push(new L.eA(a0,""+a1.d+" aberturas suas"+a2,A2.eB,e,new B.dq4(t,f)))}w=12
return A.b(B.dxb(r,"sumulas-recentes",C.o,"S\xfamulas que voc\xea j\xe1 abriu, toque para continuar.",C.dY,m,"Nada ouvido ainda. Comece por uma categoria.","Recentes"),$async$o3)
case 12:w=4
break
case 8:w=13
return A.b(Q.Qk("sumulas"),$async$o3)
case 13:a3=a6
r=t.c
if(r==null){w=1
break}m=A.a([],x.Y)
for(l=J.aj(a3);l.t();){g=l.gC(l)
f=J.P(g)
e=B.dUG(A.n(f.h(g,"chave")))
a0=A.n(f.h(g,"aberturas"))
a1=A.n(f.h(g,"pessoas"))
f=B.apM(A.n(f.h(g,"chave")))
f=f==null?null:f.w
m.push(new L.eA(e,a0+" aberturas \xb7 "+a1+" alunos",C.dQ,f,new B.dpX(t,g)))}w=14
return A.b(B.dxb(r,"sumulas-em-alta",C.o,"As s\xfamulas mais ouvidas por todos os alunos.",C.dQ,m,"Ainda sem s\xfamulas ouvidas registradas. O ranking nasce das ouvidas de verdade.","Em Alta"),$async$o3)
case 14:w=4
break
case 4:case 1:return A.j(u,v)}})
return A.k($async$o3,v)}}
B.aMH.prototype={
A(d){var w=this,v=null,u=A.p(16),t=w.c,s=t.a,r=x.O,q=A.p(16),p=t.w,o=A.al(t.x,p,v,v,v,26),n=A.d(t.b,v,v,v,v,v,X.Ix,v,v,v),m=A.d(t.c,v,v,v,v,v,Ae.AE,v,v,v),l=t.f,k=""+l,j=x.p
t=A.M(A.a([A.d(k+" s\xfamulas",v,v,v,v,v,A.af(v,v,p,v,v,v,v,v,v,v,v,12,v,v,C.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),C.O,new E.ZI(t.r,v)],j),C.j,v,C.d,C.e,0,v,v)
l=l===0?0:w.d/l
return A.aX(!1,C.H,!0,u,A.aA(!1,q,!0,new A.B(C.bd,A.M(A.a([new A.ac(48,48,o,v),C.U,A.Z(A.x(A.a([n,C.aD,m,C.aa,t,C.M,A.fl(C.f.j(0.12),A.p(999),v,new A.z("sumulas-audio-progresso-"+s,r),5,v,v,l,new A.fo(p,x.c)),C.aa,A.d(""+w.d+" de "+k+" conclu\xeddas",v,v,v,v,v,Al.mM,v,v,v)],j),C.n,v,C.d,C.e,0,C.i),1),A.b5(v,C.jD,v,v,D.brP,v,new A.z("sumulas-audio-lista-"+s,r),new B.chV(w,d),v,v,v,"Lista por peso de cobran\xe7a",v),Y.ie],j),C.j,v,C.d,C.e,0,v,v),v),v,!0,v,v,v,v,new A.z("sumulas-audio-categoria-"+s,r),v,v,v,v,v,v,w.e,v,v,v,v,v,v,v),C.h,C.y,0,v,v,v,v,v,C.R)}}
B.Tz.prototype={
K(){var w=null,v=A.i9(0,!0,w,w)
return new B.amr(v,new A.ci(C.aS,$.aD()),A.kf(!0,w,!0,!0,w,w,!1),A.a([],x.A),K.Rp,A.au(x.N))}}
B.amr.prototype={
gjI(){var w=this.ay
return w==null?this.ay=A.H(x.N,x.T):w},
af9(d){var w=!0
if(!this.at.k(0,d.gf8()))if(!this.at.k(0,d.ga7Q())){w=J.w(this.gjI(),d.gf8())
w=w==null?null:w.c
w=w===!0}return w},
gaer(){var w=J.dl(this.gjI())
w=w.ed(w,new B.d6f(this))
return w.gD(w)},
a2(){var w=this
w.a7()
w.d.af(0,w.gbOF())
$.cE().af(0,w.gavF())
w.ch=!0
w.Of()
w.z0(!0)},
Of(){var w=0,v=A.l(x.H),u,t=this,s,r
var $async$Of=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=3
return A.b(E.HX("sumulas"),$async$Of)
case 3:s=e
w=4
return A.b(H.qZ("sumulas"),$async$Of)
case 4:r=e
if(t.c==null){w=1
break}t.l(new B.d6a(t,r,s))
case 1:return A.j(u,v)}})
return A.k($async$Of,v)},
bci(){var w,v,u,t,s,r=this,q=$.cE(),p=q.gf0()
if(p==null||!C.b.O(p.a,"sumula-audio-"))return
w=C.b.aA(p.a,13)
v=q.at
u=v==null?null:C.m.ah(v.a,1000)
if(u==null)u=0
if(u<=0||r.c==null)return
t=C.m.U(C.l.ac(C.m.ah(q.as.a,1000)/u*100),0,100)
s=J.w(r.gjI(),w)
if((s==null?null:s.a)===t)return
r.l(new B.d69(r,w,t,s))},
p(){var w=this,v=w.ch
if(v===!0)$.cE().W(0,w.gavF())
v=w.ax
if(v!=null)v.T(0)
v=w.e
v.a1$=$.aD()
v.Y$=0
w.f.p()
w.d.p()
w.a5()},
bOG(){var w,v=this,u=v.d.f
if(u.length===0||v.y||v.Q)return
w=C.c.gd3(u).at
w.toString
u=C.c.gd3(u).Q
u.toString
if(w>u-600)v.bOH()},
Sa(d){return this.bbE(d)},
bbE(d){var w=0,v=A.l(x.H),u=this,t,s,r,q,p
var $async$Sa=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:s={}
r=u.af9(d)
q=A.ck(u.at,x.N)
q.H(0,d.ga7Q())
p=s
w=2
return A.b(E.Ar("sumulas",d.gf8(),q),$async$Sa)
case 2:t=p.a=f
w=r&&t.k(0,d.gf8())?3:4
break
case 3:p=s
w=5
return A.b(E.Ar("sumulas",d.gf8(),t),$async$Sa)
case 5:p.a=f
case 4:if(u.c!=null)u.l(new B.d67(s,u,d,r))
H.j7("sumulas",d.gf8(),!1,null,!r,null)
return A.j(null,v)}})
return A.k($async$Sa,v)},
bCd(d){var w=this
if(d===w.as)return
w.l(new B.d6l(w,d))
if(d!==K.zp)w.z0(!0)},
z0(d){return this.bhi(d)},
bOH(){return this.z0(!1)},
bhi(a0){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$z0=A.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:if(a0)r.l(new B.d6b(r))
else r.l(new B.d6c(r))
t=4
q=r.a.c
h=$.b_().b
h===$&&A.f()
p=h.a0("sumulas").aD(0,y.a).a9("tribunal",q.d)
p=q.e.length===1?p.a9("tipo",C.c.gN(q.e)):p.j3("tipo",q.e)
o=C.b.q(r.w)
if(J.aq(o)!==0){n=A.b7(o,null)
if(n!=null)p=p.jO("numero.eq."+A.n(n)+",numero_proposta.eq."+A.n(n))
else{h=A.T("[%(),*]",!0,!1,!1,!1)
m=C.b.q(A.a6(o,h," "))
if(J.aq(m)!==0)p=p.jO("enunciado.ilike.%"+A.n(m)+"%,ramo.ilike.%"+A.n(m)+"%")}}l=r.r.length
k=r.as===K.amv?J.dOv(p,"peso_cobranca",!1):p
w=7
return A.b(J.ekG(k,"numero",!0,!1).pL(0,"numero_proposta",!0,!1).jw(l,l+50-1).aF(0,C.dX),$async$z0)
case 7:j=a2
h=J.dw(j,x.P)
g=A.N(h).i("aa<b0.E,tu>")
f=A.G(new A.aa(h,B.eST(),g),g.i("at.E"))
i=f
if(r.c==null){w=1
break}r.l(new B.d6d(r,i))
t=2
w=6
break
case 4:t=3
d=s.pop()
if(r.c==null){w=1
break}r.l(new B.d6e(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$z0,v)},
ak6(d){var w=this.ax
if(w!=null)w.T(0)
this.ax=A.cB(C.dv,new B.d68(this,d))},
a46(d){return this.bQ0(d)},
bQ0(d){var w=0,v=A.l(x.H),u=this,t,s,r,q,p,o
var $async$a46=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:H.j7("sumulas",d.gf8(),!0,null,null,null)
t=$.cE()
s=d.gf8()
r=u.a.c
q=d.as
q=q.length!==0?q:d.b
p=A.a([],x.s)
o=C.b.q(d.d)
if(o.length!==0)p.push(o)
o=C.b.q(d.c)
if(o.length!==0)p.push(o)
t.kk(A.a([S.op(null,null,null,r.w,T.f1,d.at,C.c.a3(p," \xb7 "),!1,d.b,"S\xfamula",R.p2,"sumula-audio-"+s,!0,null,null,null,"Audioaula \xb7 "+r.b,d.Q,d.a,d.z,q,d.x)],x.I))
t=u.c
w=t!=null?2:3
break
case 2:w=4
return A.b(A.wY(t,null,null,null),$async$a46)
case 4:case 3:return A.j(null,v)}})
return A.k($async$a46,v)},
bOE(d){var w=null,v=this.c
v.toString
A.dk(Aq.oH,w,new B.d66(this,d),w,v,!0,!0,!1,Ak.dA,w,w,!1,!1,x.H)},
A(d){var w=this,v=null,u="Buscar n\xfamero ou tema",t=w.a.c,s=A.ab(d,C.bv,x.w).w,r=w.d,q=t.w,p=x.p,o=A.M(A.a([new A.dL(new B.d6m(d),"Voltar",v),A.Z(new I.p_(t.b+" em \xe1udio",t.c,t.x,q,v),1)],p),C.j,v,C.d,C.e,0,v,v),n=w.gaer(),m=t.f,l=m===0,k=l?0:w.gaer()/m
l=l?0:C.l.ac(w.gaer()*100/m)
return A.by(v,C.L,new A.aN(C.V,v,C.a_,C.v,A.a([O.nO(v,r,v,v,A.a([new O.da(new A.B(new A.O(8,s.r.b+8,16,0),o,v),v),new O.da(new A.B(C.ek,new Aa.yb(""+n+" de "+m+" conclu\xeddas nesta categoria",k,q,l,v,v,v,new A.z("sumulas-audio-lista-progresso-"+t.a,x.O),v),v),v),new O.da(new A.B(U.Dk,V.vv(D.fe5,v,w.e,q,u,w.f,w.gak5(),v),v),v),new O.da(new A.B(U.Dk,new A5.HZ(w.as.b,q,new B.d6n(w),K.a8L,"sumulas-audio-ordenar",v),v),v),w.bOI()],p)),A_.H2("sumulas-audio-lista",q,180,new B.d6o(w),v,u,r),Ao.a5d(D.f6p,q,24,r)],p),v),v,v,v)},
bOI(){var w,v,u,t=this,s=null
if(t.x)return D.dPd
if(t.z)return A0.Zg(A.aR(A.x(A.a([C.Eo,C.z,D.el8,C.a6,A.cp(C.cP,s,new B.d6i(t),s)],x.p),C.j,s,C.d,C.F,0,C.i),s,s,s),!1)
w=t.r
if(t.as===K.zp){v=A.a0(w).i("R<1>")
w=A.G(new A.R(w,t.gbnK(),v),v.i("J.E"))}v=w.length
if(v===0)return A0.Zg(A.aR(A.d(t.as===K.zp?"Nenhum favorito ainda. Toque no cora\xe7\xe3o de uma s\xfamula para ela aparecer aqui.":"Nenhuma s\xfamula encontrada.",s,s,s,s,s,C.bM,C.I,s,s),s,s,s),!1)
u=t.y?1:0
return new A.ip(F.ut,A4.JL(new B.d6j(t,w),v+u,s,new B.d6k()),s)}}
B.Tl.prototype={
K(){return new B.aTI(new A.ci(C.aS,$.aD()))},
gaq(){return this.d}}
B.aTI.prototype={
p(){var w=this.d
w.a1$=$.aD()
w.Y$=0
this.a5()},
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=B.e9K(C.b.q(n.e)),k=n.a
if(l.length===0)w=k.w
else{k=k.w
v=A.a0(k).i("R<1>")
w=A.G(new A.R(k,new B.cIf(l),v),v.i("J.E"))}k=n.a
v=k.c
u=x.O
t=x.p
k=A.a([new A.dL(new B.cIg(d),"Voltar",new A.z("voltar-tela-atalho-"+v,u)),C.U,A.al(k.f,k.r,m,m,m,28),C.ae,A.Z(A.d(k.d,m,1,C.x,m,m,C.k1,m,m,m),1)],t)
s=n.a.w.length
if(s!==0)k.push(A.d(""+w.length+" de "+s,m,m,m,m,m,F.TI,m,m,m))
k=A.M(k,C.j,m,C.d,C.e,0,m,m)
s=n.a
r=A.d(s.e,m,m,m,m,m,Af.Ar,m,m,m)
q=s.d
p=s.r
p=V.vv(new A.z("busca-tela-atalho-"+s.c,u),m,n.d,p,"Buscar em "+q,m,new B.cIh(n),m)
o=w.length
if(o===0){if(s.w.length===0){s=s.x
if(s.length===0)s="Nada aqui ainda."}else s='Nada encontrado para "'+C.b.q(n.e)+'" em '+q+". Limpe a busca para ver tudo."
s=new A.B(P.yb,A.d(s,m,m,m,m,m,A7.IE,C.I,m,m),m)}else s=A.jl(!0,m,m,new B.cIi(n,w),o,m,m,m,P.ya,m,m,C.B)
return A.by(m,C.L,A.ch(!0,A.aR(new A.b2(C.j3,A.x(A.a([new A.B(P.uu,k,m),new A.B(P.uw,r,m),new A.B(P.uv,p,m),A.Z(s,1)],t),C.n,m,C.d,C.e,0,C.i),m),m,m,m),C.W,!0),m,m,new A.z("tela-atalho-aprenda-audio-"+v,u))}}
var z=a.updateTypes(["C(aV<c,fs>)","~()","~(c)","C(tu)","C(fs)","C(ry)","Aw<L<tu>>(D)","m(D,fG<L<tu>>)","~(kQ)","o(o,fs)","o(o,ry)","o(aV<c,fs>,aV<c,fs>)","Tz(D)","Tl(D)","C(eA)","tu(V<c,@>)"])
B.dCb.prototype={
$1(d){var w,v,u,t
if(x.j.b(d)){w=A.a([],x.s)
for(v=J.aj(d);v.t();){u=v.gC(v)
t=u==null?null:C.b.q(J.a3(u))
w.push(t==null?"":t)}}else w=C.t
return w},
$S:298}
B.dqi.prototype={
$0(){var w=this.a
w.z=this.b
w.Q=this.c},
$S:0}
B.dqa.prototype={
$0(){var w,v,u,t,s,r,q=this,p=q.b
p.Q=q.a.a
w=q.c
v=J.w(p.gjI(),w.gf8())
u=A.c9(p.gjI(),x.N,x.T)
w=w.gf8()
t=v==null
s=t?null:v.a
if(s==null)s=0
r=t?null:v.b
t=t?null:v.d
if(t==null)t=0
u.m(0,w,new H.fs(s,r===!0,!q.d,t))
p.z=u},
$S:0}
B.dqh.prototype={
$0(){var w=this,v=w.a,u=A.c9(v.gjI(),x.N,x.T),t=w.e,s=t==null,r=s?null:t.c
t=s?null:t.d
if(t==null)t=0
u.m(0,w.b,new H.fs(w.c,w.d,r===!0,t))
return v.z=u},
$S:0}
B.dqd.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.dqe.prototype={
$0(){var w=this.a
w.x=D.PH
w.y=!1},
$S:0}
B.dqf.prototype={
$0(){return this.a.y=!0},
$S:0}
B.dqg.prototype={
$0(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$$0=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
m=$.b_().b
m===$&&A.f()
q=m.a0("sumulas").aD(0,y.a).r1("audio_url","is",null).Vo("audio_url","")
m=r.b
l=C.b.q(m)
k=A.T("[%(),*]",!0,!1,!1,!1)
p=C.b.q(A.a6(l,k," "))
o=A.b7(p,null)
q=o!=null?q.jO("numero.eq."+A.n(o)+",numero_proposta.eq."+A.n(o)):q.jO("enunciado.ilike.%"+A.n(p)+"%,ramo.ilike.%"+A.n(p)+"%,tribunal.ilike.%"+A.n(p)+"%")
w=7
return A.b(J.dOv(q,"peso_cobranca",!1).bB(30).aF(0,C.bf),$async$$0)
case 7:n=e
l=r.a
if(l.c==null||l.r!==m){w=1
break}l.l(new B.dqb(l,n))
t=2
w=6
break
case 4:t=3
i=s.pop()
m=r.a
if(m.c!=null&&m.r===r.b)m.l(new B.dqc(m))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$0,v)},
$S:2}
B.dqb.prototype={
$0(){var w,v,u,t,s,r=this.a,q=A.a([],x.A)
for(v=J.aj(this.b),u=x.f,t=x.N,s=x.z;v.t();){w=v.gC(v)
J.be(q,B.cDl(A.bQ(u.a(w),t,s)))}r.x=q
r.y=!1},
$S:0}
B.dqc.prototype={
$0(){var w=this.a
w.x=D.PH
w.y=!1},
$S:0}
B.dqk.prototype={
$1(d){var w=this.a
return w.length===0||C.b.k(d.b.toLowerCase(),w)||C.b.k(d.c.toLowerCase(),w)},
$S:z+5}
B.dqm.prototype={
$0(){return this.a.o3("alta")},
$S:0}
B.dqn.prototype={
$0(){return this.a.o3("favoritos")},
$S:0}
B.dqo.prototype={
$0(){return this.a.o3("recentes")},
$S:0}
B.dql.prototype={
$0(){return this.a.o3("desempenho")},
$S:0}
B.dqq.prototype={
$0(){return this.a.Sb(this.b)},
$S:0}
B.dqp.prototype={
$0(){return this.a.bQb(this.b)},
$S:0}
B.dqr.prototype={
$0(){return this.a.N7(this.b)},
$S:0}
B.dqs.prototype={
$0(){var w=this.a
return Z.zv(w.f,w.e)},
$S:0}
B.dqj.prototype={
$1(d){var w
if(d.b.b){w=B.apM(d.a)
w=w==null?null:w.a
w=w===this.a.a}else w=!1
return w},
$S:z+0}
B.dq9.prototype={
$1(d){return A.rN(new B.dq8(this.a,this.c,d),this.b,x.F)},
$S:z+6}
B.dq8.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=this,m=null
if(e.a!==C.nf)return A.r(m,A.x(A.a([A.d(n.b.b+" em \xe1udio",m,m,m,m,m,Ah.fk,m,m,m),C.ah,D.efg,C.K,D.b6K],x.p),C.av,m,C.d,C.F,0,C.i),C.h,m,m,W.x3,m,m,m,m,D.a0i,m,m,m)
if(e.c!=null||e.b==null)return A.r(m,A.x(A.a([D.eki,C.a6,A.cp(Ag.AJ,m,new B.dq6(n.c),m)],x.p),C.j,m,C.d,C.F,0,C.i),C.h,m,m,W.x3,m,m,m,m,D.a0i,m,m,m)
w=e.b
w.toString
v=A.a([],x.n)
for(u=J.aj(w),t=x.s;u.t();){s=u.gC(u)
r=s.gf8()
q=s.a
p=A.a([],t)
o=s.d
if(o.length!==0)p.push(o)
o=s.c
if(o.length!==0)p.push(o)
p=C.c.a3(p," \xb7 ")
if(s.x.length===0)s=s.e==="vinculante"&&s.f===14
else s=!0
v.push(new Q.kQ(r,q,p,s))}return new Q.vL(n.b.b+" em \xe1udio","sumulas",v,new B.dq7(n.a,n.c,w),m)},
$S:z+7}
B.dq6.prototype={
$0(){return A.ad(this.a,!1).bX()},
$S:0}
B.dq7.prototype={
$1(d){A.ad(this.b,!1).bX()
this.a.Jg(J.dYs(this.c,new B.dq5(d)).gf8(),!1)},
$S:z+8}
B.dq5.prototype={
$1(d){return d.gf8()===this.a.b},
$S:z+3}
B.dpU.prototype={
$1(d){return d.b},
$S:z+4}
B.dpV.prototype={
$1(d){return!d.b&&d.a>0},
$S:z+4}
B.dpW.prototype={
$2(d,e){return d+e.d},
$S:z+9}
B.dpY.prototype={
$2(d,e){return d+e.f},
$S:z+10}
B.dpZ.prototype={
$0(){return this.a.o3("recentes")},
$S:0}
B.dq_.prototype={
$0(){return this.a.N7(this.b)},
$S:0}
B.dq0.prototype={
$1(d){return d.b.c},
$S:z+0}
B.dq1.prototype={
$0(){return this.a.aku(this.b.a)},
$S:0}
B.dq2.prototype={
$1(d){return d.b.d>0},
$S:z+0}
B.dq3.prototype={
$2(d,e){return C.m.ab(e.b.d,d.b.d)},
$S:z+11}
B.dq4.prototype={
$0(){return this.a.aku(this.b.a)},
$S:0}
B.dpX.prototype={
$0(){return this.a.aku(A.n(J.w(this.b,"chave")))},
$S:0}
B.chV.prototype={
$0(){return A.ad(this.b,!1).ai(A.bk(new B.chT(this.a),null,x.z))},
$S:0}
B.chT.prototype={
$1(d){return new B.Tz(this.a.c,null)},
$S:z+12}
B.d6f.prototype={
$1(d){var w
if(d.b.b){w=B.apM(d.a)
w=w==null?null:w.a
w=w===this.a.a.c.a}else w=!1
return w},
$S:z+0}
B.d6a.prototype={
$0(){var w,v,u=this.a,t=this.b
u.ay=t
w=A.ck(this.c,x.N)
for(t=J.dl(t),t=t.gS(t);t.t();){v=t.gC(t)
if(v.b.c)w.E(0,v.a)}u.at=w},
$S:0}
B.d69.prototype={
$0(){var w,v=this,u=v.a,t=A.c9(u.gjI(),x.N,x.T),s=v.c,r=v.d,q=r==null,p=q?null:r.b
p=p===!0||s>=95
w=q?null:r.c
r=q?null:r.d
if(r==null)r=0
t.m(0,v.b,new H.fs(s,p,w===!0,r))
return u.ay=t},
$S:0}
B.d67.prototype={
$0(){var w,v,u,t,s,r,q=this,p=q.b
p.at=q.a.a
w=q.c
v=J.w(p.gjI(),w.gf8())
u=A.c9(p.gjI(),x.N,x.T)
w=w.gf8()
t=v==null
s=t?null:v.a
if(s==null)s=0
r=t?null:v.b
t=t?null:v.d
if(t==null)t=0
u.m(0,w,new H.fs(s,r===!0,!q.d,t))
p.ay=u},
$S:0}
B.d6l.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.d6b.prototype={
$0(){var w=this.a
w.x=!0
w.Q=w.z=!1
C.c.a6(w.r)},
$S:0}
B.d6c.prototype={
$0(){return this.a.y=!0},
$S:0}
B.d6d.prototype={
$0(){var w=this.a,v=this.b
C.c.v(w.r,v)
w.Q=v.length<50
w.y=w.x=!1},
$S:0}
B.d6e.prototype={
$0(){var w=this.a
w.z=w.r.length===0
w.y=w.x=!1},
$S:0}
B.d68.prototype={
$0(){var w=this.a
w.w=this.b
w.z0(!0)},
$S:0}
B.d66.prototype={
$1(d){var w,v=this,u=null,t=v.b,s=x.p,r=A.a([A.aR(A.r(u,u,C.h,u,u,new A.u(An.ex,u,u,A.p(999),u,u,C.k),u,5,u,u,u,u,u,44),u,u,u),C.K,A.d(t.a,u,u,u,u,u,Ac.cI,u,u,u)],s),q=t.d
if(q.length!==0)C.c.v(r,A.a([C.aa,A.d(q,u,u,u,u,u,A.af(u,u,v.a.a.c.w,u,u,u,u,u,u,u,u,12.5,u,u,C.q,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)],s))
r.push(C.z)
r.push(new A.bU(1,C.al,A.dz(A.d(t.b,u,u,u,u,u,F.TO,u,u,u),u,C.G,u,u,u,u,!1,C.B),u))
q=t.x.length===0
if(q)w=t.e==="vinculante"&&t.f===14
else w=!0
if(w){w=v.a
C.c.v(r,A.a([C.bJ,Am.d_(K.a3d,D.f56,D.emg,new B.d65(w,t,d),A.bP(w.a.c.w,u,u,u,u,u,u,A6.wd,u,u,new A.bg(A.p(14),C.A),u,u,u))],s))}if(q)t=!(t.e==="vinculante"&&t.f===14)
else t=!1
if(t){t=v.a
q=t.a.c.w.j(0.14)
w=A.p(14)
C.c.v(r,A.a([C.bJ,A.r(u,A.M(A.a([A.al(C.cS,t.a.c.w,u,u,u,20),C.ae,D.b8m],s),C.j,u,C.d,C.e,0,u,u),C.h,u,u,new A.u(q,u,u,w,u,u,C.k),u,u,u,u,C.hM,u,u,u)],s))}return A.ch(!0,new A.B(F.MF,A.x(r,C.n,u,C.d,C.F,0,C.i),u),C.W,!0)},
$S:46}
B.d65.prototype={
$0(){var w=0,v=A.l(x.H),u=this,t,s,r,q,p,o,n,m,l,k,j,i
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:l=u.b
k=l.e==="vinculante"&&l.f===14
j=u.c
i=A.ad(j,!0).c
i.toString
A.ad(j,!1).bX()
H.j7("sumulas",l.gf8(),!0,null,null,null)
j=$.cE()
t=l.gf8()
s=u.a.a.c
r=l.x
r=r.length!==0?r:y.e
q=l.z
if(!(q.length!==0))q=k?D.c7P:C.eF
p=l.Q
if(!p.gbz(p))p=k?D.cTU:C.ep
o=l.as
o=o.length!==0?o:l.b
n=A.a([],x.s)
m=C.b.q(l.d)
if(m.length!==0)n.push(m)
m=C.b.q(l.c)
if(m.length!==0)n.push(m)
j.kk(A.a([S.op(null,null,null,s.w,T.f1,l.at,C.c.a3(n," \xb7 "),!1,l.b,"S\xfamula",R.p2,"sumula-audio-"+t,!0,null,null,null,"Audioaula \xb7 "+s.b,p,l.a,q,o,r)],x.I))
w=i.e!=null?2:3
break
case 2:w=4
return A.b(A.wY(i,null,null,null),$async$$0)
case 4:case 3:return A.j(null,v)}})
return A.k($async$$0,v)},
$S:2}
B.d6m.prototype={
$0(){return A.ad(this.a,!1).d7()},
$S:0}
B.d6n.prototype={
$1(d){return this.a.bCd(A.av_(K.a8e,d))},
$S:3}
B.d6o.prototype={
$0(){var w=this.a
return Z.zv(w.d,w.f)},
$S:0}
B.d6i.prototype={
$0(){return this.a.z0(!0)},
$S:0}
B.d6k.prototype={
$2(d,e){return C.X},
$S:11}
B.d6j.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=this.b
if(e>=l.length)return K.a0L
w=l[e]
l=this.a
v=J.w(l.gjI(),w.gf8())
u=A.a([],x.s)
t=w.d
if(t.length!==0)u.push(t)
u.push(E.b_i(w.ax).a)
t=v==null
s=t?m:v.a
if((s==null?0:s)>0)u.push(v.b?"Conclu\xedda":""+v.a+"% ouvido")
u.push(w.b)
u=C.c.a3(u," \xb7 ")
s=l.a.c
r=w.gaqs()
q=t?m:v.b
t=t?m:v.a
t=(t==null?0:t)>0?v.a/100:m
p=l.af9(w)
o=w.gf8()
n=x.O
return I.oy(new A.z("sumulas-audio-favorito-"+w.gf8(),n),new A.z("sumulas-audio-item-"+o,n),q===!0,s.w,r,p,m,new B.d6g(l,w),new B.d6h(l,w),t,m,u,w.a,m)},
$S:292}
B.d6g.prototype={
$0(){return this.a.Sa(this.b)},
$S:0}
B.d6h.prototype={
$0(){var w=this.b,v=this.a
return w.x.length===0?v.bOE(w):v.a46(w)},
$S:0}
B.dxg.prototype={
$1(d){var w=this
return new B.Tl(w.a,w.b,w.c,w.d,w.e,w.f,w.r,null)},
$S:z+13}
B.cIf.prototype={
$1(d){return C.b.k(B.e9K(d.a+" "+d.b),this.a)},
$S:z+14}
B.cIg.prototype={
$0(){return A.ad(this.a,!1).d7()},
$S:0}
B.cIh.prototype={
$1(d){var w=this.a
return w.l(new B.cI7(w,d))},
$S:3}
B.cI7.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.cIi.prototype={
$2(d,e){var w,v,u,t=null,s=this.b[e],r=s.d
if(r==null)r=this.a.a.r
w=s.e==null
v=w?C.b5:Y.ie
u=w?t:new B.cI6(d,s)
return new A.B(C.bS,I.oy(t,t,!1,r,!w,t,s.c,t,u,t,t,s.b,s.a,v),t)},
$S:86}
B.cI6.prototype={
$0(){A.ad(this.a,!1).bX()
this.b.e.$0()},
$S:0};(function installTearOffs(){var w=a._static_1,v=a._instance_0u,u=a._instance_1u
w(B,"eST","eB1",15)
var t
v(t=B.amY.prototype,"gavK","bcl",1)
u(t,"gak5","ak6",2)
u(t=B.amr.prototype,"gbnK","af9",3)
v(t,"gavF","bci",1)
v(t,"gbOF","bOG",1)
u(t,"gak5","ak6",2)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.Q,[B.ry,B.tu])
w(A.c0,[B.dCb,B.dqk,B.dqj,B.dq9,B.dq7,B.dq5,B.dpU,B.dpV,B.dq0,B.dq2,B.chT,B.d6f,B.d66,B.d6n,B.dxg,B.cIf,B.cIh])
w(A.Y,[B.L0,B.Tz,B.Tl])
w(A.a7,[B.amY,B.amr,B.aTI])
w(A.cm,[B.dqi,B.dqa,B.dqh,B.dqd,B.dqe,B.dqf,B.dqg,B.dqb,B.dqc,B.dqm,B.dqn,B.dqo,B.dql,B.dqq,B.dqp,B.dqr,B.dqs,B.dq6,B.dpZ,B.dq_,B.dq1,B.dq4,B.dpX,B.chV,B.d6a,B.d69,B.d67,B.d6l,B.d6b,B.d6c,B.d6d,B.d6e,B.d68,B.d65,B.d6m,B.d6o,B.d6i,B.d6g,B.d6h,B.cIg,B.cI7,B.cI6])
w(A.cM,[B.dq8,B.dpW,B.dpY,B.dq3,B.d6k,B.d6j,B.cIi])
v(B.aMH,A.a_)})()
A.bE(b.typeUniverse,JSON.parse('{"Tz":{"Y":[],"m":[]},"Tl":{"Y":[],"m":[]},"L0":{"Y":[],"m":[]},"amY":{"a7":["L0"]},"aMH":{"a_":[],"m":[]},"amr":{"a7":["Tz"]},"aTI":{"a7":["Tl"]}}'))
var y={e:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/sumulas/sv-14-droll-barge.mp3",a:"tribunal,tipo,numero,numero_proposta,enunciado,situacao,ramo,audio_url,audio_duracao_segundos,peso_cobranca,audio_transcricao,audio_roteiro,audio_ideia_central,audio_resumo_cornell,audio_formula,audio_termos"}
var x=(function rtii(){var w=A.K
return{c:w("fo<F?>"),I:w("q<j0>"),t:w("q<S>"),n:w("q<kQ>"),Y:w("q<eA>"),E:w("q<L<c>>"),s:w("q<c>"),R:w("q<i0>"),p:w("q<m>"),A:w("q<tu>"),F:w("L<tu>"),j:w("L<@>"),P:w("V<c,@>"),f:w("V<@,@>"),w:w("d7"),T:w("fs"),N:w("c"),D:w("oX"),O:w("z<c>"),u:w("R<ry>"),q:w("ff"),z:w("@"),S:w("o"),v:w("o?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.a0i=new A.O(20,28,20,40)
D.f9_=new A.z("sumulas-busca-esqueleto",x.O)
D.b6H=new I.qp(8,D.f9_)
D.fdq=new A.z("sumulas-folha-esqueleto",x.O)
D.b6K=new I.qp(5,D.fdq)
D.e9N=new A.E("Audioaula desta s\xfamula em produ\xe7\xe3o. Ela aparece aqui assim que o \xe1udio ficar pronto.",null,Ai.awZ,null,null,null,null,null,null,null,null)
D.b8m=new A.aO(1,C.P,D.e9N,null)
D.brP=new A.a4(Ab.a2i,null,C.a2,null,null,null)
D.bd5=new E.S(0,0,1.08,"A \xc1gora apresenta.",G.c1,null)
D.bb4=new E.S(0,1.08,5.8,"O inqu\xe9rito sigiloso que n\xe3o pode esconder a prova da defesa.",G.aZ,null)
D.bdK=new E.S(0,6.1,9.1,"S\xfamula Vinculante quatorze do Supremo Tribunal Federal.",G.c1,null)
D.bc2=new E.S(1,9.88,10.66,"Imagine a cena.",G.aZ,null)
D.bi5=new E.S(1,11.06,14.7,"O advogado chega \xe0 delegacia para defender o cliente investigado.",F.u,null)
D.bjI=new E.S(1,15.14,16.5,"Ele pede para ver o inqu\xe9rito.",F.u,null)
D.bbZ=new E.S(1,16.96,18.18,"A resposta vem seca.",F.u,null)
D.bl6=new E.S(1,18.66,19.82,"Est\xe1 em sigilo, doutor.",F.u,null)
D.bau=new E.S(1,20.2,21.16,"N\xe3o pode ver nada.",F.u,null)
D.bku=new E.S(1,21.9,25.46,"Essa frase, dita assim, de forma gen\xe9rica, est\xe1 errada.",F.u,null)
D.bd6=new E.S(1,25.72,30.58,"E \xe9 exatamente esse erro que a S\xfamula Vinculante quatorze corrige.",F.u,null)
D.bhe=new E.S(2,31.22,32.72,"Primeiro, o texto oficial.",G.aZ,null)
D.bbl=new E.S(2,33.54,50.54,"\xc9 direito do defensor, no interesse do representado, ter acesso amplo aos elementos de prova que, j\xe1 documentados em procedimento investigat\xf3rio realizado por \xf3rg\xe3o com compet\xeancia de pol\xedcia judici\xe1ria, digam respeito ao exerc\xedcio do direito de defesa.",A1.je,null)
D.bjl=new E.S(2,51.24,54.56,"Guarde tr\xeas palavras, porque a prova mora nelas.",F.u,null)
D.beW=new E.S(2,55,55.64,"Defensor.",G.ez,null)
D.bg0=new E.S(2,56.2,57.48,"J\xe1 documentados.",G.ez,null)
D.bbe=new E.S(2,57.86,58.56,"Defesa.",G.ez,null)
D.blU=new E.S(3,59.22,61.26,"Segundo, o que a s\xfamula protege.",G.aZ,null)
D.bfL=new E.S(3,61.86,65.44,"Ela protege o direito de defesa de verdade, n\xe3o no papel.",F.u,null)
D.bbq=new E.S(3,66.04,67.84,"Ningu\xe9m se defende no escuro.",F.u,null)
D.beI=new E.S(3,68.34,83.92,"Se a pol\xedcia j\xe1 ouviu testemunha, j\xe1 juntou laudo, j\xe1 documentou uma prova contra o investigado, o defensor precisa conhecer esse material para orientar o cliente, pedir dilig\xeancia, impugnar ilegalidade e preparar a estrat\xe9gia.",F.u,null)
D.bjH=new E.S(3,84.38,89.32,"Sem acesso, a ampla defesa vira frase bonita na Constitui\xe7\xe3o.",F.u,null)
D.bfn=new E.S(4,90,92.46,"Terceiro, o ponto que mais cai em prova.",G.aZ,null)
D.bbR=new E.S(4,93.16,94.28,"J\xe1 documentados.",F.u,null)
D.bgd=new E.S(4,94.78,97.82,"A s\xfamula n\xe3o entrega o futuro da investiga\xe7\xe3o.",F.u,null)
D.bey=new E.S(4,98.38,107.22,"Dilig\xeancia em andamento, ainda n\xe3o documentada, pode continuar sigilosa quando revelar comprometeria a efici\xeancia da apura\xe7\xe3o.",F.u,null)
D.bhS=new E.S(4,107.72,107.98,"Exemplo simples.",F.u,null)
D.bgk=new E.S(4,108.28,111,"A intercepta\xe7\xe3o autorizada ainda est\xe1 acontecendo.",F.u,null)
D.bhL=new E.S(4,111.48,114.1,"A defesa n\xe3o tem direito de acompanhar ao vivo.",F.u,null)
D.bcs=new E.S(4,114.62,120.82,"Mas, depois que o resultado entra nos autos e vira elemento documentado, o acesso passa a ser a regra.",F.u,null)
D.baH=new E.S(5,121.54,124.7,"Quarto, sigilo n\xe3o \xe9 senha para negar tudo.",G.aZ,null)
D.bi2=new E.S(5,125.28,132.16,"O inqu\xe9rito pode ser sigiloso para o p\xfablico e, mesmo assim, aberto ao defensor na parte j\xe1 documentada.",F.u,null)
D.bj1=new E.S(5,132.16,137,"Sigilo protege a investiga\xe7\xe3o de terceiros e das dilig\xeancias futuras.",F.u,null)
D.bhR=new E.S(5,137.38,142.18,"N\xe3o transforma prova j\xe1 juntada em segredo contra o pr\xf3prio investigado.",F.u,null)
D.bkl=new E.S(5,142.68,148.42,"Na quest\xe3o de prova, desconfie de alternativa que diz sigilo, logo acesso negado.",F.u,null)
D.bcS=new E.S(5,148.9,150.4,"Quase sempre \xe9 pegadinha.",F.u,null)
D.bes=new E.S(6,151.1,153.76,"Quinto, o Estatuto da OAB anda junto.",G.aZ,null)
D.bg4=new E.S(6,154.36,167.5,"O artigo s\xe9timo, inciso quatorze, garante ao advogado examinar autos de flagrante e de investiga\xe7\xf5es de qualquer natureza, findos ou em andamento, podendo copiar pe\xe7as e tomar apontamentos.",F.u,null)
D.bg2=new E.S(6,168.1,172.96,"Se os autos est\xe3o sujeitos a sigilo, o par\xe1grafo dez exige procura\xe7\xe3o.",F.u,null)
D.bkp=new E.S(6,173.36,183.64,"E o par\xe1grafo onze permite delimitar s\xf3 os elementos ligados a dilig\xeancias em andamento e ainda n\xe3o documentados, quando houver risco para a apura\xe7\xe3o.",F.u,null)
D.bbQ=new E.S(6,184.14,185.22,"Perceba a harmonia.",F.u,null)
D.biS=new E.S(6,185.22,190.12,"A lei e a s\xfamula dizem a mesma coisa, com a mesma fronteira.",F.u,null)
D.bhA=new E.S(7,191.4,192.22,"Sexto, exemplo de prova.",G.aZ,null)
D.bch=new E.S(7,192.9,202.18,"Delegado nega ao advogado, com procura\xe7\xe3o, c\xf3pia de depoimentos e laudos j\xe1 juntados ao inqu\xe9rito sigiloso, alegando apenas o sigilo.",F.u,null)
D.bky=new E.S(7,202.8,205.14,"Isso viola a S\xfamula Vinculante quatorze.",F.u,null)
D.blj=new E.S(7,205.9,206.96,"Agora troque o fato.",F.u,null)
D.bhF=new E.S(7,207.54,213.26,"O advogado quer saber qual ser\xe1 a pr\xf3xima busca e apreens\xe3o, ainda n\xe3o realizada.",F.u,null)
D.bc7=new E.S(7,213.26,220,"A\xed a negativa \xe9 leg\xedtima, porque n\xe3o existe elemento j\xe1 documentado, existe dilig\xeancia futura.",F.u,null)
D.bjr=new E.S(8,220.72,223.06,"S\xe9timo, e se negarem mesmo assim.",G.aZ,null)
D.bgq=new E.S(8,223.64,232.02,"A defesa pode buscar o juiz competente e, contra ato que contrarie s\xfamula vinculante, cabe reclama\xe7\xe3o ao Supremo Tribunal Federal.",F.u,null)
D.bdG=new E.S(8,232.52,244.4,"Negar acesso com inten\xe7\xe3o de prejudicar a defesa ainda pode gerar responsabiliza\xe7\xe3o por abuso de autoridade, nos termos do Estatuto da OAB e da Lei de Abuso de Autoridade.",F.u,null)
D.bgT=new E.S(8,245.08,249.78,"Em prova, a via cl\xe1ssica cobrada \xe9 a reclama\xe7\xe3o constitucional.",F.u,null)
D.bkR=new E.S(9,250.42,253.02,"Para fechar, a frase que resolve a quest\xe3o.",G.aZ,null)
D.be6=new E.S(9,253.8,256.56,"Prova j\xe1 documentada, defesa enxerga.",F.u,null)
D.be4=new E.S(9,257.08,261.54,"Dilig\xeancia em andamento e n\xe3o documentada, sigilo pode proteger.",G.c1,null)
D.bcB=new E.S(9,262.04,262.66,"Repita comigo.",G.c1,null)
D.bcV=new E.S(9,263.28,265.46,"Documentou, abriu para a defesa.",G.c1,null)
D.bfQ=new E.S(9,266.02,269.2,"N\xe3o documentou e est\xe1 em andamento, pode delimitar.",F.u,null)
D.bl7=new E.S(9,269.2,281.72,"Essa \xe9 a S\xfamula Vinculante quatorze, uma das mais cobradas em OAB e concursos, porque junta Constitui\xe7\xe3o, processo penal e prerrogativa da advocacia numa regra s\xf3.",F.u,null)
D.c7P=w([D.bd5,D.bb4,D.bdK,D.bc2,D.bi5,D.bjI,D.bbZ,D.bl6,D.bau,D.bku,D.bd6,D.bhe,D.bbl,D.bjl,D.beW,D.bg0,D.bbe,D.blU,D.bfL,D.bbq,D.beI,D.bjH,D.bfn,D.bbR,D.bgd,D.bey,D.bhS,D.bgk,D.bhL,D.bcs,D.baH,D.bi2,D.bj1,D.bhR,D.bkl,D.bcS,D.bes,D.bg4,D.bg2,D.bkp,D.bbQ,D.biS,D.bhA,D.bch,D.bky,D.blj,D.bhF,D.bc7,D.bjr,D.bgq,D.bdG,D.bgT,D.bkR,D.be6,D.be4,D.bcB,D.bcV,D.bfQ,D.bl7],x.t)
D.aPl=new B.ry("vinculantes","Vinculantes","As que obrigam todo o Judici\xe1rio e a Administra\xe7\xe3o","STF",N.aeY,64,3,C.o,C.en)
D.aPk=new B.ry("stf","STF","Supremo Tribunal Federal, mat\xe9ria constitucional","STF",N.mu,736,2,C.aj,C.e8)
D.aPm=new B.ry("stj","STJ","Superior Tribunal de Justi\xe7a, lei federal","STJ",N.mu,676,2,C.bj,C.c_)
D.aPj=new B.ry("tst","TST","Tribunal Superior do Trabalho","TST",N.mu,463,1,C.f6,C.ib)
D.aPo=new B.ry("tse","TSE","Tribunal Superior Eleitoral","TSE",N.mu,73,1,C.jE,C.nw)
D.aPn=new B.ry("stm","STM","Superior Tribunal Militar","STM",N.mu,18,1,C.xw,C.Ob)
D.F1=w([D.aPl,D.aPk,D.aPm,D.aPj,D.aPo,D.aPn],A.K("q<ry>"))
D.PH=w([],x.A)
D.cf5=w(["Situa\xe7\xe3o","Defesa acessa?"],x.s)
D.cAh=w(["Prova j\xe1 documentada nos autos","Sim, acesso amplo"],x.s)
D.clk=w(["Dilig\xeancia em andamento, n\xe3o documentada","Pode ficar sigilosa"],x.s)
D.c5t=w(["Resultado da dilig\xeancia juntado aos autos","Sim, virou documentado"],x.s)
D.cmQ=w([D.cAh,D.clk,D.c5t],x.E)
D.dR8=new M.oX("A fronteira da SV 14",D.cf5,D.cmQ)
D.c7X=w(["Dispositivo","Regra"],x.s)
D.c8w=w(["Inciso XIV","Examinar autos, copiar pe\xe7as e tomar apontamentos"],x.s)
D.cc6=w(["\xa7 10","Autos sigilosos exigem procura\xe7\xe3o"],x.s)
D.cmq=w(["\xa7 11","Delimitar s\xf3 dilig\xeancia em andamento n\xe3o documentada"],x.s)
D.c5H=w([D.c8w,D.cc6,D.cmq],x.E)
D.dR9=new M.oX("Estatuto da OAB, art. 7\xba",D.c7X,D.c5H)
D.cOu=w(["Documentou?","Resultado"],x.s)
D.c80=w(["Documentou","Abriu para a defesa"],x.s)
D.cA_=w(["N\xe3o documentou, em andamento","Pode delimitar"],x.s)
D.cA4=w([D.c80,D.cA_],x.E)
D.dR7=new M.oX("Para fechar",D.cOu,D.cA4)
D.cTU=new A.dy([4,D.dR8,6,D.dR9,9,D.dR7],A.K("dy<o,oX>"))
D.e99=new A.E("Nenhuma s\xfamula com \xe1udio com esse nome.",null,X.wu,C.I,null,null,null,null,null,null,null)
D.del=new A.B(A3.kq,D.e99,null)
D.f6C=new A.z("sumulas-audio-esqueleto-lista",x.O)
D.b6M=new I.qp(8,D.f6C)
D.dPf=new O.da(D.b6M,null)
D.dPd=new A.ip(F.ut,D.dPf,null)
D.efz=new A.E("S\xfamula n\xe3o encontrada agora.",null,null,null,null,null,null,null,null,null,null)
D.dPS=new A.ef(D.efz,null,null,null,null,null,null,null,null,null,null,null,null,C.a9,!1,null,null,null,C.v,null)
D.ejM=new A.E("Audioaula desta s\xfamula ainda em produ\xe7\xe3o.",null,null,null,null,null,null,null,null,null,null)
D.dPV=new A.ef(D.ejM,null,null,null,null,null,null,null,null,null,null,null,null,C.a9,!1,null,null,null,C.v,null)
D.eiy=new A.E("N\xe3o foi poss\xedvel abrir esta s\xfamula agora.",null,null,null,null,null,null,null,null,null,null)
D.dQi=new A.ef(D.eiy,null,null,null,null,null,null,null,null,null,null,null,null,C.a9,!1,null,null,null,C.v,null)
D.efg=new A.E("Carregando as s\xfamulas da categoria\u2026",null,C.bM,null,null,null,null,null,null,null,null)
D.eki=new A.E("N\xe3o foi poss\xedvel carregar as s\xfamulas agora.",null,Ad.av7,C.I,null,null,null,null,null,null,null)
D.el8=new A.E("N\xe3o foi poss\xedvel carregar as s\xfamulas.",null,C.bz,null,null,null,null,null,null,null,null)
D.emg=new A.E("Ouvir audioaula",null,Aj.bT,null,null,null,null,null,null,null,null)
D.eqS=new I.p_("Categorias","Vinculantes primeiro, depois por tribunal",C.c9,C.o,null)
D.eqU=new I.p_("S\xfamulas com \xe1udio","Toque para ouvir",C.cS,C.o,null)
D.f56=new A.z("sumulas-audio-ouvir",x.O)
D.f6p=new A.z("voltar-topo-sumulas-audio",x.O)
D.fe5=new A.z("sumulas-audio-busca",x.O)})()};
(a=>{a["BH2kAK2sd+DWdQxB8if1V+LLdyo="]=a.current})($__dart_deferred_initializers__);