((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,U,A3,A4,A5,A6,V,I,Q,W,A7,A8,A9,Aa,Ab,Ac,L,P,Ad,Ae,Af,Ag,Ah,E,F,M,Ai,B={
rm(d){var w=d==null?null:C.b.q(J.a2(d))
return w==null?"":w},
eFb(d){var w,v,u,t,s,r,q,p,o=null,n=x.f,m=n.b(d)?J.w(d,"frases"):o
if(!x.j.b(m))return C.eF
w=A.a([],x.t)
for(v=J.aj(m);v.t();){u=v.gC(v)
if(n.b(u)){t=J.P(u)
s=t.h(u,"paragrafo")
if(typeof s=="number")s=C.l.a8(s)
else{s=s==null?o:C.b.q(J.a2(s))
s=A.b7(s==null?"":s,o)}if(s==null)s=0
r=A.c7(t.h(u,"inicio"))
if(r==null)r=o
if(r==null)r=0
q=A.c7(t.h(u,"fim"))
if(q==null)q=o
if(q==null)q=0
p=t.h(u,"texto")
p=p==null?o:C.b.q(J.a2(p))
if(p==null)p=""
t=t.h(u,"formato")
t=t==null?o:C.b.q(J.a2(t))
switch(t==null?"":t){case"titulo":t=G.aZ
break
case"topico":t=G.ez
break
case"citacao":t=A1.je
break
case"destaque":t=G.c1
break
default:t=F.u
break}w.push(new E.T(s,r,q,p,t,o))}}return w},
eIn(d){var w,v,u,t,s,r,q=x.f,p=q.b(d)?J.w(d,"tabela"):null
if(!q.b(p))return C.ep
q=J.P(p)
w=q.h(p,"paragrafo")
v=typeof w=="number"?C.l.a8(w):A.b7(B.rm(w),null)
if(v==null)v=5
u=new B.dCt()
w=B.rm(q.h(p,"titulo"))
t=u.$1(q.h(p,"cabecalho"))
s=A.a([],x.E)
r=x.j
if(r.b(q.h(p,"linhas")))for(q=J.aj(r.a(q.h(p,"linhas")));q.t();)s.push(u.$1(q.gC(q)))
return A.a5([v,new M.oX(w,t,s)],x.S,x.D)},
dV_(d){var w,v,u,t
if(x.j.b(d)){w=A.a([],x.s)
for(v=J.aj(d);v.t();){u=v.gC(v)
t=u==null?null:C.b.q(J.a2(u))
w.push(t==null?"":t)}}else w=C.t
return w},
eEV(d){var w,v,u,t="audio_resumo_cornell",s="audio_formula",r="audio_termos",q="explicacao",p=J.P(d),o=B.rm(p.h(d,"audio_ideia_central")),n=x.f,m=n.b(p.h(d,t))?A.bQ(n.a(p.h(d,t)),x.N,x.z):C.bH,l=n.b(p.h(d,s))?A.bQ(n.a(p.h(d,s)),x.N,x.z):C.bH,k=A.a([],x.R),j=x.j
if(j.b(p.h(d,r)))for(p=J.aj(j.a(p.h(d,r)));p.t();){w=p.gC(p)
if(n.b(w)){j=J.P(w)
v=j.h(w,"termo")
v=v==null?null:C.b.q(J.a2(v))
if(v==null)v=""
j=j.h(w,q)
j=j==null?null:C.b.q(J.a2(j))
k.push(new M.i0(v,j==null?"":j))}}u=new M.Dt("",o,"",B.dV_(m.h(0,"perguntas")),B.dV_(m.h(0,"anotacoes")),B.rm(m.h(0,"sintese")),B.rm(l.h(0,"frase")),B.rm(l.h(0,q)),B.dV_(l.h(0,"passos")),k,"","")
return u.gpT()?null:u},
eBs(d){return B.cDy(d)},
cDy(d){var w,v,u,t,s,r,q="audio_transcricao",p=J.P(d),o=B.rm(p.h(d,"tipo")),n=B.rm(p.h(d,"tribunal")),m=p.h(d,"numero"),l=typeof m=="number"?C.l.a8(m):A.b7(B.rm(m),null)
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
return new B.tu(m,v,u,t,o,l,n,w,s,B.eFb(p.h(d,q)),B.eIn(p.h(d,q)),B.rm(p.h(d,"audio_roteiro")),B.eEV(d),r)},
dV1(d){var w,v,u,t,s=A.a(d.split("-"),x.s)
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
apP(d){var w,v,u=d.split("-")
if(u.length<3)return null
for(w=0;w<6;++w){v=D.F6[w]
if(v.d===u[0]&&C.c.k(v.e,u[1]))return v}return null},
dyH(){var w=0,v=A.l(x.v),u,t=2,s=[],r,q,p
var $async$dyH=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
r=$.b_().b
r===$&&A.f()
w=7
return A.b(r.a0("sumulas").lO(0,C.nh).r1("audio_url","is",null).Vq("audio_url","").aF(0,C.bf),$async$dyH)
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
return A.k($async$dyH,v)},
exH(){return new B.L0(null)},
dxt(d,e,f,g,h,i,j,k){return A.ad(d,!1).ai(A.bl(new B.dxy(e,k,g,h,f,i,j),new A.fu("atalho-"+e,null),x.H))},
ea9(d){var w,v,u,t,s,r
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
dCt:function dCt(){},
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
an0:function an0(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.r=""
_.c=_.a=_.ax=_.at=_.as=_.Q=_.z=_.y=_.x=_.w=null},
dqx:function dqx(d,e,f){this.a=d
this.b=e
this.c=f},
dqp:function dqp(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dqw:function dqw(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dqs:function dqs(d,e){this.a=d
this.b=e},
dqt:function dqt(d){this.a=d},
dqu:function dqu(d){this.a=d},
dqv:function dqv(d,e){this.a=d
this.b=e},
dqq:function dqq(d,e){this.a=d
this.b=e},
dqr:function dqr(d){this.a=d},
dqz:function dqz(d){this.a=d},
dqB:function dqB(d){this.a=d},
dqC:function dqC(d){this.a=d},
dqD:function dqD(d){this.a=d},
dqA:function dqA(d){this.a=d},
dqF:function dqF(d,e){this.a=d
this.b=e},
dqE:function dqE(d,e){this.a=d
this.b=e},
dqG:function dqG(d,e){this.a=d
this.b=e},
dqH:function dqH(d){this.a=d},
dqy:function dqy(d){this.a=d},
dqo:function dqo(d,e,f){this.a=d
this.b=e
this.c=f},
dqn:function dqn(d,e,f){this.a=d
this.b=e
this.c=f},
dql:function dql(d){this.a=d},
dqm:function dqm(d,e,f){this.a=d
this.b=e
this.c=f},
dqk:function dqk(d){this.a=d},
dq8:function dq8(){},
dq9:function dq9(){},
dqa:function dqa(){},
dqc:function dqc(){},
dqd:function dqd(d){this.a=d},
dqe:function dqe(d,e){this.a=d
this.b=e},
dqf:function dqf(){},
dqg:function dqg(d,e){this.a=d
this.b=e},
dqh:function dqh(){},
dqi:function dqi(){},
dqj:function dqj(d,e){this.a=d
this.b=e},
dqb:function dqb(d,e){this.a=d
this.b=e},
aMN:function aMN(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ci7:function ci7(d,e){this.a=d
this.b=e},
ci5:function ci5(d){this.a=d},
TA:function TA(d,e){this.c=d
this.a=e},
amu:function amu(d,e,f,g,h,i){var _=this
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
d6w:function d6w(d){this.a=d},
d6r:function d6r(d,e,f){this.a=d
this.b=e
this.c=f},
d6q:function d6q(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d6o:function d6o(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d6C:function d6C(d,e){this.a=d
this.b=e},
d6s:function d6s(d){this.a=d},
d6t:function d6t(d){this.a=d},
d6u:function d6u(d,e){this.a=d
this.b=e},
d6v:function d6v(d){this.a=d},
d6p:function d6p(d,e){this.a=d
this.b=e},
d6n:function d6n(d,e){this.a=d
this.b=e},
d6m:function d6m(d,e,f){this.a=d
this.b=e
this.c=f},
d6D:function d6D(d){this.a=d},
d6E:function d6E(d){this.a=d},
d6F:function d6F(d){this.a=d},
d6z:function d6z(d){this.a=d},
d6B:function d6B(){},
d6A:function d6A(d,e){this.a=d
this.b=e},
d6x:function d6x(d,e){this.a=d
this.b=e},
d6y:function d6y(d,e){this.a=d
this.b=e},
dxy:function dxy(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
Tm:function Tm(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aTO:function aTO(d){var _=this
_.d=d
_.e=""
_.c=_.a=null},
cIs:function cIs(d){this.a=d},
cIt:function cIt(d){this.a=d},
cIu:function cIu(d){this.a=d},
cIk:function cIk(d,e){this.a=d
this.b=e},
cIv:function cIv(d,e){this.a=d
this.b=e},
cIj:function cIj(d,e){this.a=d
this.b=e}},D,K,Aj,Ak,Al,Am,An,X,Y,N,Z,O,A_,Ao,A0,R,G,A1,H,A2,Ap,S,T,Aq
J=c[1]
A=c[0]
C=c[2]
U=c[879]
A3=c[778]
A4=c[187]
A5=c[179]
A6=c[471]
V=c[197]
I=c[206]
Q=c[163]
W=c[891]
A7=c[770]
A8=c[198]
A9=c[212]
Aa=c[371]
Ab=c[189]
Ac=c[892]
L=c[172]
P=c[362]
Ad=c[893]
Ae=c[605]
Af=c[634]
Ag=c[769]
Ah=c[366]
E=c[131]
F=c[765]
M=c[103]
Ai=c[772]
B=a.updateHolder(c[17],B)
D=c[890]
K=c[878]
Aj=c[359]
Ak=c[349]
Al=c[738]
Am=c[246]
An=c[767]
X=c[732]
Y=c[597]
N=c[728]
Z=c[196]
O=c[228]
A_=c[188]
Ao=c[177]
A0=c[148]
R=c[530]
G=c[775]
A1=c[776]
H=c[180]
A2=c[346]
Ap=c[350]
S=c[222]
T=c[376]
Aq=c[766]
B.ry.prototype={
gaq(){return this.b}}
B.tu.prototype={
gf9(){var w=this,v=w.f
if(v==null)v=w.w
return w.r+"-"+w.e+"-"+A.n(v==null?w.a:v)},
ga7Q(){var w=this.f
return this.e+"-"+A.n(w==null?this.a:w)},
gaqu(){if(this.x.length===0)var w=this.e==="vinculante"&&this.f===14
else w=!0
return w}}
B.L0.prototype={
K(){var w=null
return new B.an0(new A.ci(C.aS,$.aD()),A.kf(!0,w,!0,!0,w,w,!1),A.i9(0,!0,w,w))}}
B.an0.prototype={
gak8(){var w=this.x
return w==null?this.x=D.PP:w},
gjJ(){var w=this.z
return w==null?this.z=A.H(x.N,x.T):w},
gafr(){var w=this.Q
return w==null?this.Q=A.au(x.N):w},
a2(){var w=this
w.a7()
$.cE().af(0,w.gavM())
w.ax=!0
w.Jb()},
Jb(){var w=0,v=A.l(x.H),u=this,t,s
var $async$Jb=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=2
return A.b(H.qZ("sumulas"),$async$Jb)
case 2:t=e
w=3
return A.b(E.HX("sumulas"),$async$Jb)
case 3:s=e
if(u.c!=null)u.l(new B.dqx(u,t,s))
return A.j(null,v)}})
return A.k($async$Jb,v)},
aAu(d){var w=!0
if(!this.gafr().k(0,d.gf9()))if(!this.gafr().k(0,d.ga7Q())){w=J.w(this.gjJ(),d.gf9())
w=w==null?null:w.c
w=w===!0}return w},
Sd(d){return this.bbG(d)},
bbG(d){var w=0,v=A.l(x.H),u=this,t,s,r,q,p
var $async$Sd=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:s={}
r=u.aAu(d)
q=A.cl(u.gafr(),x.N)
q.H(0,d.ga7Q())
p=s
w=2
return A.b(E.As("sumulas",d.gf9(),q),$async$Sd)
case 2:t=p.a=f
w=r&&t.k(0,d.gf9())?3:4
break
case 3:p=s
w=5
return A.b(E.As("sumulas",d.gf9(),t),$async$Sd)
case 5:p.a=f
case 4:if(u.c!=null)u.l(new B.dqp(s,u,d,r))
H.j7("sumulas",d.gf9(),!1,null,!r,null)
return A.j(null,v)}})
return A.k($async$Sd,v)},
bck(){var w,v,u,t,s,r,q,p=this,o=null,n=$.cE(),m=n.gf0()
if(m==null||!C.b.O(m.a,"sumula-audio-"))return
w=C.b.az(m.a,13)
v=n.at
u=v==null?o:C.m.ah(v.a,1000)
if(u==null)u=0
if(u<=0)return
t=C.m.U(C.l.ac(C.m.ah(n.as.a,1000)/u*100),0,100)
s=J.w(p.gjJ(),w)
v=s==null
r=v?o:s.b
q=r===!0||t>=95
if((v?o:s.a)===t){r=(v?o:s.b)!==q
v=r}else v=!0
if(v)if(p.c!=null)p.l(new B.dqw(p,w,t,q,s))
p.bLA()},
aIW(d){var w,v,u,t,s=this,r=$.cE(),q=r.gf0()
if(q==null||!C.b.O(q.a,"sumula-audio-"))return
w=C.b.az(q.a,13)
v=J.w(s.gjJ(),w)
if(v==null)return
u=s.at
t=!1
if(!d)if(s.as===w)if(u!=null)if(r.r)if(Math.abs(v.a-u)<5)t=!(v.b&&u<95)
if(t)return
s.as=w
t=v.a
s.at=t
H.j7("sumulas",w,!1,v.b,null,t)},
bLA(){return this.aIW(!1)},
p(){var w,v=this
v.aIW(!0)
w=v.ax
if(w===!0)$.cE().W(0,v.gavM())
w=v.w
if(w!=null)w.T(0)
w=v.d
w.a1$=$.aD()
w.Y$=0
v.e.p()
v.f.p()
v.a5()},
ak7(d){var w,v=this
v.l(new B.dqs(v,d))
w=v.w
if(w!=null)w.T(0)
if(C.b.q(d).length<2){v.l(new B.dqt(v))
return}v.l(new B.dqu(v))
v.w=A.cA(C.dv,new B.dqv(v,d))},
Sn(d,e){return this.bQd(d,e)},
bQc(d){return this.Sn(d,!0)},
bQd(d,e){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o,n
var $async$Sn=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:if(!d.gaqu()){w=1
break}if(e)H.j7("sumulas",d.gf9(),!0,null,null,null)
s=$.cE()
r=d.gf9()
q=d.x
q=q.length!==0?q:y.e
p=d.as
p=p.length!==0?p:d.b
o=A.a([],x.s)
n=C.b.q(d.d)
if(n.length!==0)o.push(n)
n=C.b.q(d.c)
if(n.length!==0)o.push(n)
s.kk(A.a([S.op(null,null,null,C.o,T.f0,d.at,C.c.a3(o," \xb7 "),!1,d.b,"S\xfamula",R.p2,"sumula-audio-"+r,!0,null,null,null,"Audioaula \xb7 S\xfamulas",d.Q,d.a,d.z,p,q)],x.I))
s=t.c
w=s!=null?3:4
break
case 3:w=5
return A.b(A.wY(s,null,null,null),$async$Sn)
case 5:case 4:case 1:return A.j(u,v)}})
return A.k($async$Sn,v)},
A(a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0="sumulas-audio",a1="Buscar n\xfamero, tema ou tribunal",a2=C.b.q(e.r).toLowerCase(),a3=x.u,a4=A.G(new A.S(D.F6,new B.dqz(a2),a3),a3.i("J.E"))
a3=e.f
w=A9.IQ(A8.a3g(new B.dqA(e),new B.dqB(e),new B.dqC(e),new B.dqD(e)),e.d,e.e,a1,"Busca s\xf3 das S\xfamulas, resultado toca play direto",a0,C.o,C.CD,"Ou\xe7a cada s\xfamula explicada, da mais importante para a menos cobrada.","assets/images/sumulas-painel.webp",e.gak6(),d,"S\xfamulas","em \xe1udio")
v=x.p
u=A.a([],v)
if(a2.length!==0){t=A.a([],v)
s=e.y
if(s===!0)C.c.v(t,A.a([D.b6E,C.X],v))
if(e.gak8().length!==0){s=A.a([D.eqY,C.z],v)
for(r=e.gak8(),q=r.length,p=x.O,o=x.s,n=x.N,m=x.T,l=0;l<r.length;r.length===q||(0,A.I)(r),++l){k=r[l]
j=A.a([],o)
i=k.d
if(i.length!==0)j.push(i)
j.push(E.b_q(k.ax).a)
i=e.z
if(i==null)i=e.z=A.H(n,m)
i=J.w(i,k.gf9())
i=i==null?d:i.a
if((i==null?0:i)>0){i=e.z
if(i==null)i=e.z=A.H(n,m)
if(J.w(i,k.gf9()).b)i="Conclu\xedda"
else{i=e.z
if(i==null)i=e.z=A.H(n,m)
i=""+J.w(i,k.gf9()).a+"% ouvido"}j.push(i)}j.push(k.b)
j=C.c.a3(j," \xb7 ")
i=B.apP(k.gf9())
i=i==null?d:i.w
if(i==null)i=C.o
if(k.x.length===0)h=k.e==="vinculante"&&k.f===14
else h=!0
g=e.z
if(g==null)g=e.z=A.H(n,m)
g=J.w(g,k.gf9())
g=g==null?d:g.b
f=e.z
if(f==null)f=e.z=A.H(n,m)
f=J.w(f,k.gf9())
f=f==null?d:f.a
if((f==null?0:f)>0){f=e.z
if(f==null)f=e.z=A.H(n,m)
f=J.w(f,k.gf9()).a/100}else f=d
C.c.v(s,A.a([new I.ox(k.a,j,i,h,g===!0,f,new B.dqE(e,k),e.aAu(k),new B.dqF(e,k),d,d,d,new A.z("sumulas-busca-"+k.e+"-"+A.n(k.f),p),new A.z("sumulas-busca-favorito-"+k.gf9(),p),d),C.M],v))}s.push(C.a6)
C.c.v(t,s)}s=e.y
if(s!==!0&&e.gak8().length===0&&a4.length===0)t.push(D.deo)
C.c.v(u,t)}if(a4.length!==0){t=A.a([D.eqW,C.z],v)
for(s=a4.length,l=0;l<a4.length;a4.length===s||(0,A.I)(a4),++l){k=a4[l]
C.c.v(t,A.a([new B.aMN(k,e.ayX(k),new B.dqG(e,k),d),C.X],v))}C.c.v(u,t)}return A.by(d,C.L,new A.aN(C.V,d,C.a_,C.v,A.a([A.bn(!0,d,A.a([w,new A.B(F.MH,A.x(u,C.av,d,C.d,C.e,0,C.i),d)],v),a3,d,F.Mk,d,d,C.B,!1),A_.H3(a0,C.o,320,new B.dqH(e),d,a1,a3)],v),d),d,d,d)},
ayX(d){var w=J.dj(this.gjJ())
w=w.ed(w,new B.dqy(d))
return w.gD(w)},
Zx(d){return this.bfZ(d)},
bfZ(d){var w=0,v=A.l(x.F),u,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$Zx=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:i=x.A
h=A.a([],i)
t=x.f,s=x.N,r=x.z,q=d.e,p=q.length===1,o=d.d,n=0
case 3:m=$.b_().b
m===$&&A.f()
l=m.a0("sumulas").aD(0,"tribunal,tipo,numero,numero_proposta,enunciado,situacao,ramo,audio_url").a9("tribunal",o)
if(p)l=l.a9("tipo",C.c.gN(q))
else{m=l.eR(l.eU("tipo","in.("+l.oU(q)+")"))
l=new A.lg(m.a,m.b,A.h7("supabase.postgrest"),l.$ti)}w=5
return A.b(l.pL(0,"numero",!0,!1).pL(0,"numero_proposta",!0,!1).jw(n,n+999).aF(0,C.eZ),$async$Zx)
case 5:k=f
m=A.a([],i)
for(j=J.aj(k);j.t();)m.push(B.cDy(A.bQ(t.a(j.gC(j)),s,r)))
C.c.v(h,m)
if(m.length<1000){w=4
break}n+=1000
w=3
break
case 4:u=h
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$Zx,v)},
N8(d){return this.b99(d)},
b99(d){var w=0,v=A.l(x.H),u=this,t,s
var $async$N8=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:t=u.Zx(d)
s=u.c
s.toString
w=2
return A.b(A.dl(C.J,null,new B.dqo(u,t,d),null,s,!0,!0,!0,null,null,null,!1,!1,x.H),$async$N8)
case 2:u.Jb()
return A.j(null,v)}})
return A.k($async$N8,v)},
Jh(d,e){return this.bQb(d,e)},
akv(d){return this.Jh(d,!0)},
bQb(d,e){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Jh=A.h(function(a0,a1){if(a0===1){s.push(a1)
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
return A.b(n.bB(1).aF(0,C.bf),$async$Jh)
case 7:m=a1
if(r.c==null){w=1
break}if(J.bE(m)){r.c.a_(x.q).f.aJ(D.dPV)
w=1
break}l=B.cDy(A.bQ(J.eK(m),x.N,x.z))
if(!l.gaqu()){r.c.a_(x.q).f.aJ(D.dPY)
w=1
break}w=8
return A.b(r.Sn(l,e),$async$Jh)
case 8:t=2
w=6
break
case 4:t=3
f=s.pop()
k=r.c
if(k!=null)k.a_(x.q).f.aJ(D.dQl)
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Jh,v)},
o2(d){return this.b8n(d)},
b8n(a4){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$o2=A.h(function(a5,a6){if(a5===1)return A.i(a6,v)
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
return A.b(B.dyH(),$async$o2)
case 9:s=a6
if(t.c==null){w=1
break}r=J.bG(J.hm(t.gjJ()),new B.dq8())
q=r.gD(r)
r=J.bG(J.hm(t.gjJ()),new B.dq9())
p=r.gD(r)
o=J.kH(J.hm(t.gjJ()),0,new B.dqa())
n=C.c.cg(D.F6,0,new B.dqc())
r=t.c
r.toString
m=s==null?"\xc1udios prontos: contagem indispon\xedvel agora":A.n(s)+" de "+n+" s\xfamulas com audioaula pronta"
l=q===0?"Ou\xe7a uma audioaula at\xe9 95% para concluir a primeira.":"Conclu\xedda \xe9 audioaula ouvida at\xe9 95% ou mais."
l=A.a([new L.eB(m,"O restante entra conforme o \xe1udio for produzido, sem n\xfamero inventado.",C.cT,null,null),new L.eB(""+q+" s\xfamulas conclu\xeddas",l,Ap.hO,null,null),new L.eB(""+p+" em andamento","Continue pelos Recentes.",A2.eB,null,new B.dqd(t)),new L.eB(A.n(o)+" aberturas registradas","Plays das audioaulas salvos na sua conta.",C.dx,null,null)],x.Y)
for(k=0;k<6;++k){j=D.F6[k]
l.push(new L.eB(j.b+" \xb7 "+t.ayX(j)+" de "+j.f+" conclu\xeddas",j.c,j.x,j.w,new B.dqe(t,j)))}w=10
return A.b(B.dxt(r,"sumulas-desempenho",C.o,"Seu avan\xe7o nas S\xfamulas, salvo na sua conta.",C.fg,l,"","Desempenho"),$async$o2)
case 10:w=4
break
case 6:r=J.dj(t.gjJ())
i=r.ed(r,new B.dqf()).bo(0)
r=t.c
r.toString
m=A.a([],x.Y)
for(l=i.length,k=0;k<i.length;i.length===l||(0,A.I)(i),++k){h=i[k]
g=h.a
f=B.dV1(g)
e=h.b
if(e.b)e="Conclu\xedda"
else{e=e.a
e=e>0?""+e+"% ouvido":"Guardada para ouvir"}g=B.apP(g)
g=g==null?null:g.w
m.push(new L.eB(f,e,C.df,g,new B.dqg(t,h)))}w=11
return A.b(B.dxt(r,"sumulas-favoritos",C.o,"S\xfamulas que voc\xea guardou, toque para ouvir.",C.c3,m,"Nenhum favorito ainda. Favorite uma s\xfamula e ela aparece aqui.","Favoritos"),$async$o2)
case 11:w=4
break
case 7:r=J.dj(t.gjJ())
d=r.ed(r,new B.dqh()).bo(0)
C.c.b9(d,new B.dqi())
r=t.c
r.toString
m=A.a([],x.Y)
for(l=A.c3(d,0,A.cx(25,"count",x.S),A.a3(d).c),g=l.$ti,l=new A.bi(l,l.gD(0),g.i("bi<at.E>")),g=g.i("at.E");l.t();){f=l.d
if(f==null)f=g.a(f)
e=f.a
a0=B.dV1(e)
a1=f.b
if(a1.b)a2=" \xb7 conclu\xedda"
else{a2=a1.a
a2=a2>0?" \xb7 "+a2+"% ouvido":""}e=B.apP(e)
e=e==null?null:e.w
m.push(new L.eB(a0,""+a1.d+" aberturas suas"+a2,A2.eB,e,new B.dqj(t,f)))}w=12
return A.b(B.dxt(r,"sumulas-recentes",C.o,"S\xfamulas que voc\xea j\xe1 abriu, toque para continuar.",C.dY,m,"Nada ouvido ainda. Comece por uma categoria.","Recentes"),$async$o2)
case 12:w=4
break
case 8:w=13
return A.b(Q.Ql("sumulas"),$async$o2)
case 13:a3=a6
r=t.c
if(r==null){w=1
break}m=A.a([],x.Y)
for(l=J.aj(a3);l.t();){g=l.gC(l)
f=J.P(g)
e=B.dV1(A.n(f.h(g,"chave")))
a0=A.n(f.h(g,"aberturas"))
a1=A.n(f.h(g,"pessoas"))
f=B.apP(A.n(f.h(g,"chave")))
f=f==null?null:f.w
m.push(new L.eB(e,a0+" aberturas \xb7 "+a1+" alunos",C.dR,f,new B.dqb(t,g)))}w=14
return A.b(B.dxt(r,"sumulas-em-alta",C.o,"As s\xfamulas mais ouvidas por todos os alunos.",C.dR,m,"Ainda sem s\xfamulas ouvidas registradas. O ranking nasce das ouvidas de verdade.","Em Alta"),$async$o2)
case 14:w=4
break
case 4:case 1:return A.j(u,v)}})
return A.k($async$o2,v)}}
B.aMN.prototype={
A(d){var w=this,v=null,u=A.p(16),t=w.c,s=t.a,r=x.O,q=A.p(16),p=t.w,o=A.al(t.x,p,v,v,v,26),n=A.d(t.b,v,v,v,v,v,X.IC,v,v,v),m=A.d(t.c,v,v,v,v,v,Af.AJ,v,v,v),l=t.f,k=""+l,j=x.p
t=A.M(A.a([A.d(k+" s\xfamulas",v,v,v,v,v,A.ae(v,v,p,v,v,v,v,v,v,v,v,12,v,v,C.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),C.O,new E.ZL(t.r,v)],j),C.j,v,C.d,C.e,0,v,v)
l=l===0?0:w.d/l
return A.aX(!1,C.G,!0,u,A.aA(!1,q,!0,new A.B(C.bd,A.M(A.a([new A.ac(48,48,o,v),C.U,A.Z(A.x(A.a([n,C.aD,m,C.aa,t,C.M,A.fm(C.f.j(0.12),A.p(999),v,new A.z("sumulas-audio-progresso-"+s,r),5,v,v,l,new A.fo(p,x.c)),C.aa,A.d(""+w.d+" de "+k+" conclu\xeddas",v,v,v,v,v,Al.mN,v,v,v)],j),C.n,v,C.d,C.e,0,C.i),1),A.b5(v,C.jD,v,v,D.brK,v,new A.z("sumulas-audio-lista-"+s,r),new B.ci7(w,d),v,v,v,"Lista por peso de cobran\xe7a",v),Y.ie],j),C.j,v,C.d,C.e,0,v,v),v),v,!0,v,v,v,v,new A.z("sumulas-audio-categoria-"+s,r),v,v,v,v,v,v,w.e,v,v,v,v,v,v,v),C.h,C.x,0,v,v,v,v,v,C.S)}}
B.TA.prototype={
K(){var w=null,v=A.i9(0,!0,w,w)
return new B.amu(v,new A.ci(C.aS,$.aD()),A.kf(!0,w,!0,!0,w,w,!1),A.a([],x.A),K.Rw,A.au(x.N))}}
B.amu.prototype={
gjJ(){var w=this.ay
return w==null?this.ay=A.H(x.N,x.T):w},
afa(d){var w=!0
if(!this.at.k(0,d.gf9()))if(!this.at.k(0,d.ga7Q())){w=J.w(this.gjJ(),d.gf9())
w=w==null?null:w.c
w=w===!0}return w},
gaes(){var w=J.dj(this.gjJ())
w=w.ed(w,new B.d6w(this))
return w.gD(w)},
a2(){var w=this
w.a7()
w.d.af(0,w.gbOH())
$.cE().af(0,w.gavH())
w.ch=!0
w.Oh()
w.z0(!0)},
Oh(){var w=0,v=A.l(x.H),u,t=this,s,r
var $async$Oh=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=3
return A.b(E.HX("sumulas"),$async$Oh)
case 3:s=e
w=4
return A.b(H.qZ("sumulas"),$async$Oh)
case 4:r=e
if(t.c==null){w=1
break}t.l(new B.d6r(t,r,s))
case 1:return A.j(u,v)}})
return A.k($async$Oh,v)},
bch(){var w,v,u,t,s,r=this,q=$.cE(),p=q.gf0()
if(p==null||!C.b.O(p.a,"sumula-audio-"))return
w=C.b.az(p.a,13)
v=q.at
u=v==null?null:C.m.ah(v.a,1000)
if(u==null)u=0
if(u<=0||r.c==null)return
t=C.m.U(C.l.ac(C.m.ah(q.as.a,1000)/u*100),0,100)
s=J.w(r.gjJ(),w)
if((s==null?null:s.a)===t)return
r.l(new B.d6q(r,w,t,s))},
p(){var w=this,v=w.ch
if(v===!0)$.cE().W(0,w.gavH())
v=w.ax
if(v!=null)v.T(0)
v=w.e
v.a1$=$.aD()
v.Y$=0
w.f.p()
w.d.p()
w.a5()},
bOI(){var w,v=this,u=v.d.f
if(u.length===0||v.y||v.Q)return
w=C.c.gd3(u).at
w.toString
u=C.c.gd3(u).Q
u.toString
if(w>u-600)v.bOJ()},
Sc(d){return this.bbD(d)},
bbD(d){var w=0,v=A.l(x.H),u=this,t,s,r,q,p
var $async$Sc=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:s={}
r=u.afa(d)
q=A.cl(u.at,x.N)
q.H(0,d.ga7Q())
p=s
w=2
return A.b(E.As("sumulas",d.gf9(),q),$async$Sc)
case 2:t=p.a=f
w=r&&t.k(0,d.gf9())?3:4
break
case 3:p=s
w=5
return A.b(E.As("sumulas",d.gf9(),t),$async$Sc)
case 5:p.a=f
case 4:if(u.c!=null)u.l(new B.d6o(s,u,d,r))
H.j7("sumulas",d.gf9(),!1,null,!r,null)
return A.j(null,v)}})
return A.k($async$Sc,v)},
bCe(d){var w=this
if(d===w.as)return
w.l(new B.d6C(w,d))
if(d!==K.zs)w.z0(!0)},
z0(d){return this.bhh(d)},
bOJ(){return this.z0(!1)},
bhh(a0){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$z0=A.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:if(a0)r.l(new B.d6s(r))
else r.l(new B.d6t(r))
t=4
q=r.a.c
h=$.b_().b
h===$&&A.f()
p=h.a0("sumulas").aD(0,y.a).a9("tribunal",q.d)
p=q.e.length===1?p.a9("tipo",C.c.gN(q.e)):p.iB("tipo",q.e)
o=C.b.q(r.w)
if(J.aq(o)!==0){n=A.b7(o,null)
if(n!=null)p=p.jP("numero.eq."+A.n(n)+",numero_proposta.eq."+A.n(n))
else{h=A.R("[%(),*]",!0,!1,!1,!1)
m=C.b.q(A.a6(o,h," "))
if(J.aq(m)!==0)p=p.jP("enunciado.ilike.%"+A.n(m)+"%,ramo.ilike.%"+A.n(m)+"%")}}l=r.r.length
k=r.as===K.amt?J.dOP(p,"peso_cobranca",!1):p
w=7
return A.b(J.el4(k,"numero",!0,!1).pL(0,"numero_proposta",!0,!1).jw(l,l+50-1).aF(0,C.dX),$async$z0)
case 7:j=a2
h=J.dx(j,x.P)
g=A.N(h).i("aa<b0.E,tu>")
f=A.G(new A.aa(h,B.eTm(),g),g.i("at.E"))
i=f
if(r.c==null){w=1
break}r.l(new B.d6u(r,i))
t=2
w=6
break
case 4:t=3
d=s.pop()
if(r.c==null){w=1
break}r.l(new B.d6v(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$z0,v)},
ak7(d){var w=this.ax
if(w!=null)w.T(0)
this.ax=A.cA(C.dv,new B.d6p(this,d))},
a46(d){return this.bQ1(d)},
bQ1(d){var w=0,v=A.l(x.H),u=this,t,s,r,q,p,o
var $async$a46=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:H.j7("sumulas",d.gf9(),!0,null,null,null)
t=$.cE()
s=d.gf9()
r=u.a.c
q=d.as
q=q.length!==0?q:d.b
p=A.a([],x.s)
o=C.b.q(d.d)
if(o.length!==0)p.push(o)
o=C.b.q(d.c)
if(o.length!==0)p.push(o)
t.kk(A.a([S.op(null,null,null,r.w,T.f0,d.at,C.c.a3(p," \xb7 "),!1,d.b,"S\xfamula",R.p2,"sumula-audio-"+s,!0,null,null,null,"Audioaula \xb7 "+r.b,d.Q,d.a,d.z,q,d.x)],x.I))
t=u.c
w=t!=null?2:3
break
case 2:w=4
return A.b(A.wY(t,null,null,null),$async$a46)
case 4:case 3:return A.j(null,v)}})
return A.k($async$a46,v)},
bOG(d){var w=null,v=this.c
v.toString
A.dl(Aq.oH,w,new B.d6n(this,d),w,v,!0,!0,!1,Ak.dI,w,w,!1,!1,x.H)},
A(d){var w=this,v=null,u="Buscar n\xfamero ou tema",t=w.a.c,s=A.ab(d,C.bv,x.w).w,r=w.d,q=t.w,p=x.p,o=A.M(A.a([new A.dL(new B.d6D(d),"Voltar",v),A.Z(new I.p_(t.b+" em \xe1udio",t.c,t.x,q,v),1)],p),C.j,v,C.d,C.e,0,v,v),n=w.gaes(),m=t.f,l=m===0,k=l?0:w.gaes()/m
l=l?0:C.l.ac(w.gaes()*100/m)
return A.by(v,C.L,new A.aN(C.V,v,C.a_,C.v,A.a([O.nO(v,r,v,v,A.a([new O.da(new A.B(new A.O(8,s.r.b+8,16,0),o,v),v),new O.da(new A.B(C.ek,new Ab.yb(""+n+" de "+m+" conclu\xeddas nesta categoria",k,q,l,v,v,v,new A.z("sumulas-audio-lista-progresso-"+t.a,x.O),v),v),v),new O.da(new A.B(U.Dp,V.vv(D.fea,v,w.e,q,u,w.f,w.gak6(),v),v),v),new O.da(new A.B(U.Dp,new A5.HZ(w.as.b,q,new B.d6E(w),K.a8M,"sumulas-audio-ordenar",v),v),v),w.bOK()],p)),A_.H3("sumulas-audio-lista",q,180,new B.d6F(w),v,u,r),Ao.a5h(D.f6t,q,24,r)],p),v),v,v,v)},
bOK(){var w,v,u,t=this,s=null
if(t.x)return D.dPg
if(t.z)return A0.Zj(A.aR(A.x(A.a([C.Et,C.z,D.elc,C.a6,A.cp(C.cP,s,new B.d6z(t),s)],x.p),C.j,s,C.d,C.E,0,C.i),s,s,s),!1)
w=t.r
if(t.as===K.zs){v=A.a3(w).i("S<1>")
w=A.G(new A.S(w,t.gbnJ(),v),v.i("J.E"))}v=w.length
if(v===0)return A0.Zj(A.aR(A.d(t.as===K.zs?"Nenhum favorito ainda. Toque no cora\xe7\xe3o de uma s\xfamula para ela aparecer aqui.":"Nenhuma s\xfamula encontrada.",s,s,s,s,s,C.bM,C.I,s,s),s,s,s),!1)
u=t.y?1:0
return new A.ip(F.uu,A4.JL(new B.d6A(t,w),v+u,s,new B.d6B()),s)}}
B.Tm.prototype={
K(){return new B.aTO(new A.ci(C.aS,$.aD()))},
gaq(){return this.d}}
B.aTO.prototype={
p(){var w=this.d
w.a1$=$.aD()
w.Y$=0
this.a5()},
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=B.ea9(C.b.q(n.e)),k=n.a
if(l.length===0)w=k.w
else{k=k.w
v=A.a3(k).i("S<1>")
w=A.G(new A.S(k,new B.cIs(l),v),v.i("J.E"))}k=n.a
v=k.c
u=x.O
t=x.p
k=A.a([new A.dL(new B.cIt(d),"Voltar",new A.z("voltar-tela-atalho-"+v,u)),C.U,A.al(k.f,k.r,m,m,m,28),C.ad,A.Z(A.d(k.d,m,1,C.y,m,m,C.k1,m,m,m),1)],t)
s=n.a.w.length
if(s!==0)k.push(A.d(""+w.length+" de "+s,m,m,m,m,m,F.TO,m,m,m))
k=A.M(k,C.j,m,C.d,C.e,0,m,m)
s=n.a
r=A.d(s.e,m,m,m,m,m,Ag.Av,m,m,m)
q=s.d
p=s.r
p=V.vv(new A.z("busca-tela-atalho-"+s.c,u),m,n.d,p,"Buscar em "+q,m,new B.cIu(n),m)
o=w.length
if(o===0){if(s.w.length===0){s=s.x
if(s.length===0)s="Nada aqui ainda."}else s='Nada encontrado para "'+C.b.q(n.e)+'" em '+q+". Limpe a busca para ver tudo."
s=new A.B(P.ya,A.d(s,m,m,m,m,m,A7.IJ,C.I,m,m),m)}else s=A.j1(!0,m,m,new B.cIv(n,w),o,m,m,m,P.y9,m,m,C.B)
return A.by(m,C.L,A.ch(!0,A.aR(new A.b4(C.j3,A.x(A.a([new A.B(P.uv,k,m),new A.B(P.ux,r,m),new A.B(P.uw,p,m),A.Z(s,1)],t),C.n,m,C.d,C.e,0,C.i),m),m,m,m),C.W,!0),m,m,new A.z("tela-atalho-aprenda-audio-"+v,u))}}
var z=a.updateTypes(["C(aV<c,fs>)","~()","~(c)","C(tu)","C(fs)","C(ry)","Ax<L<tu>>(D)","m(D,fG<L<tu>>)","~(kR)","o(o,fs)","o(o,ry)","o(aV<c,fs>,aV<c,fs>)","TA(D)","Tm(D)","C(eB)","tu(U<c,@>)"])
B.dCt.prototype={
$1(d){var w,v,u,t
if(x.j.b(d)){w=A.a([],x.s)
for(v=J.aj(d);v.t();){u=v.gC(v)
t=u==null?null:C.b.q(J.a2(u))
w.push(t==null?"":t)}}else w=C.t
return w},
$S:348}
B.dqx.prototype={
$0(){var w=this.a
w.z=this.b
w.Q=this.c},
$S:0}
B.dqp.prototype={
$0(){var w,v,u,t,s,r,q=this,p=q.b
p.Q=q.a.a
w=q.c
v=J.w(p.gjJ(),w.gf9())
u=A.c9(p.gjJ(),x.N,x.T)
w=w.gf9()
t=v==null
s=t?null:v.a
if(s==null)s=0
r=t?null:v.b
t=t?null:v.d
if(t==null)t=0
u.m(0,w,new H.fs(s,r===!0,!q.d,t))
p.z=u},
$S:0}
B.dqw.prototype={
$0(){var w=this,v=w.a,u=A.c9(v.gjJ(),x.N,x.T),t=w.e,s=t==null,r=s?null:t.c
t=s?null:t.d
if(t==null)t=0
u.m(0,w.b,new H.fs(w.c,w.d,r===!0,t))
return v.z=u},
$S:0}
B.dqs.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.dqt.prototype={
$0(){var w=this.a
w.x=D.PP
w.y=!1},
$S:0}
B.dqu.prototype={
$0(){return this.a.y=!0},
$S:0}
B.dqv.prototype={
$0(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$$0=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
m=$.b_().b
m===$&&A.f()
q=m.a0("sumulas").aD(0,y.a).r1("audio_url","is",null).Vq("audio_url","")
m=r.b
l=C.b.q(m)
k=A.R("[%(),*]",!0,!1,!1,!1)
p=C.b.q(A.a6(l,k," "))
o=A.b7(p,null)
q=o!=null?q.jP("numero.eq."+A.n(o)+",numero_proposta.eq."+A.n(o)):q.jP("enunciado.ilike.%"+A.n(p)+"%,ramo.ilike.%"+A.n(p)+"%,tribunal.ilike.%"+A.n(p)+"%")
w=7
return A.b(J.dOP(q,"peso_cobranca",!1).bB(30).aF(0,C.bf),$async$$0)
case 7:n=e
l=r.a
if(l.c==null||l.r!==m){w=1
break}l.l(new B.dqq(l,n))
t=2
w=6
break
case 4:t=3
i=s.pop()
m=r.a
if(m.c!=null&&m.r===r.b)m.l(new B.dqr(m))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$0,v)},
$S:2}
B.dqq.prototype={
$0(){var w,v,u,t,s,r=this.a,q=A.a([],x.A)
for(v=J.aj(this.b),u=x.f,t=x.N,s=x.z;v.t();){w=v.gC(v)
J.be(q,B.cDy(A.bQ(u.a(w),t,s)))}r.x=q
r.y=!1},
$S:0}
B.dqr.prototype={
$0(){var w=this.a
w.x=D.PP
w.y=!1},
$S:0}
B.dqz.prototype={
$1(d){var w=this.a
return w.length===0||C.b.k(d.b.toLowerCase(),w)||C.b.k(d.c.toLowerCase(),w)},
$S:z+5}
B.dqB.prototype={
$0(){return this.a.o2("alta")},
$S:0}
B.dqC.prototype={
$0(){return this.a.o2("favoritos")},
$S:0}
B.dqD.prototype={
$0(){return this.a.o2("recentes")},
$S:0}
B.dqA.prototype={
$0(){return this.a.o2("desempenho")},
$S:0}
B.dqF.prototype={
$0(){return this.a.Sd(this.b)},
$S:0}
B.dqE.prototype={
$0(){return this.a.bQc(this.b)},
$S:0}
B.dqG.prototype={
$0(){return this.a.N8(this.b)},
$S:0}
B.dqH.prototype={
$0(){var w=this.a
return Z.zw(w.f,w.e)},
$S:0}
B.dqy.prototype={
$1(d){var w
if(d.b.b){w=B.apP(d.a)
w=w==null?null:w.a
w=w===this.a.a}else w=!1
return w},
$S:z+0}
B.dqo.prototype={
$1(d){return A.rN(new B.dqn(this.a,this.c,d),this.b,x.F)},
$S:z+6}
B.dqn.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=this,m=null
if(e.a!==C.ng)return A.r(m,A.x(A.a([A.d(n.b.b+" em \xe1udio",m,m,m,m,m,Ah.fk,m,m,m),C.ah,D.efk,C.K,D.b6H],x.p),C.av,m,C.d,C.E,0,C.i),C.h,m,m,W.x3,m,m,m,m,D.a0l,m,m,m)
if(e.c!=null||e.b==null)return A.r(m,A.x(A.a([D.ekm,C.a6,A.cp(Ae.AO,m,new B.dql(n.c),m)],x.p),C.j,m,C.d,C.E,0,C.i),C.h,m,m,W.x3,m,m,m,m,D.a0l,m,m,m)
w=e.b
w.toString
v=A.a([],x.n)
for(u=J.aj(w),t=x.s;u.t();){s=u.gC(u)
r=s.gf9()
q=s.a
p=A.a([],t)
o=s.d
if(o.length!==0)p.push(o)
o=s.c
if(o.length!==0)p.push(o)
p=C.c.a3(p," \xb7 ")
if(s.x.length===0)s=s.e==="vinculante"&&s.f===14
else s=!0
v.push(new Q.kR(r,q,p,s))}return new Q.vL(n.b.b+" em \xe1udio","sumulas",v,new B.dqm(n.a,n.c,w),m)},
$S:z+7}
B.dql.prototype={
$0(){return A.ad(this.a,!1).bY()},
$S:0}
B.dqm.prototype={
$1(d){A.ad(this.b,!1).bY()
this.a.Jh(J.dYQ(this.c,new B.dqk(d)).gf9(),!1)},
$S:z+8}
B.dqk.prototype={
$1(d){return d.gf9()===this.a.b},
$S:z+3}
B.dq8.prototype={
$1(d){return d.b},
$S:z+4}
B.dq9.prototype={
$1(d){return!d.b&&d.a>0},
$S:z+4}
B.dqa.prototype={
$2(d,e){return d+e.d},
$S:z+9}
B.dqc.prototype={
$2(d,e){return d+e.f},
$S:z+10}
B.dqd.prototype={
$0(){return this.a.o2("recentes")},
$S:0}
B.dqe.prototype={
$0(){return this.a.N8(this.b)},
$S:0}
B.dqf.prototype={
$1(d){return d.b.c},
$S:z+0}
B.dqg.prototype={
$0(){return this.a.akv(this.b.a)},
$S:0}
B.dqh.prototype={
$1(d){return d.b.d>0},
$S:z+0}
B.dqi.prototype={
$2(d,e){return C.m.ab(e.b.d,d.b.d)},
$S:z+11}
B.dqj.prototype={
$0(){return this.a.akv(this.b.a)},
$S:0}
B.dqb.prototype={
$0(){return this.a.akv(A.n(J.w(this.b,"chave")))},
$S:0}
B.ci7.prototype={
$0(){return A.ad(this.b,!1).ai(A.bl(new B.ci5(this.a),null,x.z))},
$S:0}
B.ci5.prototype={
$1(d){return new B.TA(this.a.c,null)},
$S:z+12}
B.d6w.prototype={
$1(d){var w
if(d.b.b){w=B.apP(d.a)
w=w==null?null:w.a
w=w===this.a.a.c.a}else w=!1
return w},
$S:z+0}
B.d6r.prototype={
$0(){var w,v,u=this.a,t=this.b
u.ay=t
w=A.cl(this.c,x.N)
for(t=J.dj(t),t=t.gS(t);t.t();){v=t.gC(t)
if(v.b.c)w.E(0,v.a)}u.at=w},
$S:0}
B.d6q.prototype={
$0(){var w,v=this,u=v.a,t=A.c9(u.gjJ(),x.N,x.T),s=v.c,r=v.d,q=r==null,p=q?null:r.b
p=p===!0||s>=95
w=q?null:r.c
r=q?null:r.d
if(r==null)r=0
t.m(0,v.b,new H.fs(s,p,w===!0,r))
return u.ay=t},
$S:0}
B.d6o.prototype={
$0(){var w,v,u,t,s,r,q=this,p=q.b
p.at=q.a.a
w=q.c
v=J.w(p.gjJ(),w.gf9())
u=A.c9(p.gjJ(),x.N,x.T)
w=w.gf9()
t=v==null
s=t?null:v.a
if(s==null)s=0
r=t?null:v.b
t=t?null:v.d
if(t==null)t=0
u.m(0,w,new H.fs(s,r===!0,!q.d,t))
p.ay=u},
$S:0}
B.d6C.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.d6s.prototype={
$0(){var w=this.a
w.x=!0
w.Q=w.z=!1
C.c.a6(w.r)},
$S:0}
B.d6t.prototype={
$0(){return this.a.y=!0},
$S:0}
B.d6u.prototype={
$0(){var w=this.a,v=this.b
C.c.v(w.r,v)
w.Q=v.length<50
w.y=w.x=!1},
$S:0}
B.d6v.prototype={
$0(){var w=this.a
w.z=w.r.length===0
w.y=w.x=!1},
$S:0}
B.d6p.prototype={
$0(){var w=this.a
w.w=this.b
w.z0(!0)},
$S:0}
B.d6n.prototype={
$1(d){var w,v=this,u=null,t=v.b,s=x.p,r=A.a([A.aR(A.r(u,u,C.h,u,u,new A.u(An.ex,u,u,A.p(999),u,u,C.k),u,5,u,u,u,u,u,44),u,u,u),C.K,A.d(t.a,u,u,u,u,u,Aa.cI,u,u,u)],s),q=t.d
if(q.length!==0)C.c.v(r,A.a([C.aa,A.d(q,u,u,u,u,u,A.ae(u,u,v.a.a.c.w,u,u,u,u,u,u,u,u,12.5,u,u,C.q,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)],s))
r.push(C.z)
r.push(new A.bU(1,C.am,A.dJ(A.d(t.b,u,u,u,u,u,F.TU,u,u,u),u,C.H,u,u,u,u,!1,C.B),u))
q=t.x.length===0
if(q)w=t.e==="vinculante"&&t.f===14
else w=!0
if(w){w=v.a
C.c.v(r,A.a([C.bJ,Am.d_(K.a3g,D.f5a,D.emj,new B.d6m(w,t,d),A.bP(w.a.c.w,u,u,u,u,u,u,A6.we,u,u,new A.bh(A.p(14),C.A),u,u,u))],s))}if(q)t=!(t.e==="vinculante"&&t.f===14)
else t=!1
if(t){t=v.a
q=t.a.c.w.j(0.14)
w=A.p(14)
C.c.v(r,A.a([C.bJ,A.r(u,A.M(A.a([A.al(C.cT,t.a.c.w,u,u,u,20),C.ad,D.b8j],s),C.j,u,C.d,C.e,0,u,u),C.h,u,u,new A.u(q,u,u,w,u,u,C.k),u,u,u,u,C.hM,u,u,u)],s))}return A.ch(!0,new A.B(F.MN,A.x(r,C.n,u,C.d,C.E,0,C.i),u),C.W,!0)},
$S:46}
B.d6m.prototype={
$0(){var w=0,v=A.l(x.H),u=this,t,s,r,q,p,o,n,m,l,k,j,i
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:l=u.b
k=l.e==="vinculante"&&l.f===14
j=u.c
i=A.ad(j,!0).c
i.toString
A.ad(j,!1).bY()
H.j7("sumulas",l.gf9(),!0,null,null,null)
j=$.cE()
t=l.gf9()
s=u.a.a.c
r=l.x
r=r.length!==0?r:y.e
q=l.z
if(!(q.length!==0))q=k?D.c7P:C.eF
p=l.Q
if(!p.gbz(p))p=k?D.cTR:C.ep
o=l.as
o=o.length!==0?o:l.b
n=A.a([],x.s)
m=C.b.q(l.d)
if(m.length!==0)n.push(m)
m=C.b.q(l.c)
if(m.length!==0)n.push(m)
j.kk(A.a([S.op(null,null,null,s.w,T.f0,l.at,C.c.a3(n," \xb7 "),!1,l.b,"S\xfamula",R.p2,"sumula-audio-"+t,!0,null,null,null,"Audioaula \xb7 "+s.b,p,l.a,q,o,r)],x.I))
w=i.e!=null?2:3
break
case 2:w=4
return A.b(A.wY(i,null,null,null),$async$$0)
case 4:case 3:return A.j(null,v)}})
return A.k($async$$0,v)},
$S:2}
B.d6D.prototype={
$0(){return A.ad(this.a,!1).d8()},
$S:0}
B.d6E.prototype={
$1(d){return this.a.bCe(A.av4(K.a8f,d))},
$S:3}
B.d6F.prototype={
$0(){var w=this.a
return Z.zw(w.d,w.f)},
$S:0}
B.d6z.prototype={
$0(){return this.a.z0(!0)},
$S:0}
B.d6B.prototype={
$2(d,e){return C.X},
$S:12}
B.d6A.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=this.b
if(e>=l.length)return K.a0N
w=l[e]
l=this.a
v=J.w(l.gjJ(),w.gf9())
u=A.a([],x.s)
t=w.d
if(t.length!==0)u.push(t)
u.push(E.b_q(w.ax).a)
t=v==null
s=t?m:v.a
if((s==null?0:s)>0)u.push(v.b?"Conclu\xedda":""+v.a+"% ouvido")
u.push(w.b)
u=C.c.a3(u," \xb7 ")
s=l.a.c
r=w.gaqu()
q=t?m:v.b
t=t?m:v.a
t=(t==null?0:t)>0?v.a/100:m
p=l.afa(w)
o=w.gf9()
n=x.O
return I.oy(new A.z("sumulas-audio-favorito-"+w.gf9(),n),new A.z("sumulas-audio-item-"+o,n),q===!0,s.w,r,p,m,new B.d6x(l,w),new B.d6y(l,w),t,m,u,w.a,m)},
$S:322}
B.d6x.prototype={
$0(){return this.a.Sc(this.b)},
$S:0}
B.d6y.prototype={
$0(){var w=this.b,v=this.a
return w.x.length===0?v.bOG(w):v.a46(w)},
$S:0}
B.dxy.prototype={
$1(d){var w=this
return new B.Tm(w.a,w.b,w.c,w.d,w.e,w.f,w.r,null)},
$S:z+13}
B.cIs.prototype={
$1(d){return C.b.k(B.ea9(d.a+" "+d.b),this.a)},
$S:z+14}
B.cIt.prototype={
$0(){return A.ad(this.a,!1).d8()},
$S:0}
B.cIu.prototype={
$1(d){var w=this.a
return w.l(new B.cIk(w,d))},
$S:3}
B.cIk.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.cIv.prototype={
$2(d,e){var w,v,u,t=null,s=this.b[e],r=s.d
if(r==null)r=this.a.a.r
w=s.e==null
v=w?C.b7:Y.ie
u=w?t:new B.cIj(d,s)
return new A.B(C.bP,I.oy(t,t,!1,r,!w,t,s.c,t,u,t,t,s.b,s.a,v),t)},
$S:91}
B.cIj.prototype={
$0(){A.ad(this.a,!1).bY()
this.b.e.$0()},
$S:0};(function installTearOffs(){var w=a._static_1,v=a._instance_0u,u=a._instance_1u
w(B,"eTm","eBs",15)
var t
v(t=B.an0.prototype,"gavM","bck",1)
u(t,"gak6","ak7",2)
u(t=B.amu.prototype,"gbnJ","afa",3)
v(t,"gavH","bch",1)
v(t,"gbOH","bOI",1)
u(t,"gak6","ak7",2)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.Q,[B.ry,B.tu])
w(A.c0,[B.dCt,B.dqz,B.dqy,B.dqo,B.dqm,B.dqk,B.dq8,B.dq9,B.dqf,B.dqh,B.ci5,B.d6w,B.d6n,B.d6E,B.dxy,B.cIs,B.cIu])
w(A.X,[B.L0,B.TA,B.Tm])
w(A.a7,[B.an0,B.amu,B.aTO])
w(A.ck,[B.dqx,B.dqp,B.dqw,B.dqs,B.dqt,B.dqu,B.dqv,B.dqq,B.dqr,B.dqB,B.dqC,B.dqD,B.dqA,B.dqF,B.dqE,B.dqG,B.dqH,B.dql,B.dqd,B.dqe,B.dqg,B.dqj,B.dqb,B.ci7,B.d6r,B.d6q,B.d6o,B.d6C,B.d6s,B.d6t,B.d6u,B.d6v,B.d6p,B.d6m,B.d6D,B.d6F,B.d6z,B.d6x,B.d6y,B.cIt,B.cIk,B.cIj])
w(A.cK,[B.dqn,B.dqa,B.dqc,B.dqi,B.d6B,B.d6A,B.cIv])
v(B.aMN,A.a_)})()
A.bF(b.typeUniverse,JSON.parse('{"TA":{"X":[],"m":[]},"Tm":{"X":[],"m":[]},"L0":{"X":[],"m":[]},"an0":{"a7":["L0"]},"aMN":{"a_":[],"m":[]},"amu":{"a7":["TA"]},"aTO":{"a7":["Tm"]}}'))
var y={e:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/sumulas/sv-14-droll-barge.mp3",a:"tribunal,tipo,numero,numero_proposta,enunciado,situacao,ramo,audio_url,audio_duracao_segundos,peso_cobranca,audio_transcricao,audio_roteiro,audio_ideia_central,audio_resumo_cornell,audio_formula,audio_termos"}
var x=(function rtii(){var w=A.K
return{c:w("fo<F?>"),I:w("q<j_>"),t:w("q<T>"),n:w("q<kR>"),Y:w("q<eB>"),E:w("q<L<c>>"),s:w("q<c>"),R:w("q<i0>"),p:w("q<m>"),A:w("q<tu>"),F:w("L<tu>"),j:w("L<@>"),P:w("U<c,@>"),f:w("U<@,@>"),w:w("d5"),T:w("fs"),N:w("c"),D:w("oX"),O:w("z<c>"),u:w("S<ry>"),q:w("ff"),z:w("@"),S:w("o"),v:w("o?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.a0l=new A.O(20,28,20,40)
D.f93=new A.z("sumulas-busca-esqueleto",x.O)
D.b6E=new I.qo(8,D.f93)
D.fdv=new A.z("sumulas-folha-esqueleto",x.O)
D.b6H=new I.qo(5,D.fdv)
D.e9R=new A.E("Audioaula desta s\xfamula em produ\xe7\xe3o. Ela aparece aqui assim que o \xe1udio ficar pronto.",null,Ai.awX,null,null,null,null,null,null,null,null)
D.b8j=new A.aO(1,C.P,D.e9R,null)
D.brK=new A.a4(Ac.a2k,null,C.a2,null,null,null)
D.bd2=new E.T(0,0,1.08,"A \xc1gora apresenta.",G.c1,null)
D.bb1=new E.T(0,1.08,5.8,"O inqu\xe9rito sigiloso que n\xe3o pode esconder a prova da defesa.",G.aZ,null)
D.bdH=new E.T(0,6.1,9.1,"S\xfamula Vinculante quatorze do Supremo Tribunal Federal.",G.c1,null)
D.bc_=new E.T(1,9.88,10.66,"Imagine a cena.",G.aZ,null)
D.bi2=new E.T(1,11.06,14.7,"O advogado chega \xe0 delegacia para defender o cliente investigado.",F.u,null)
D.bjF=new E.T(1,15.14,16.5,"Ele pede para ver o inqu\xe9rito.",F.u,null)
D.bbW=new E.T(1,16.96,18.18,"A resposta vem seca.",F.u,null)
D.bl3=new E.T(1,18.66,19.82,"Est\xe1 em sigilo, doutor.",F.u,null)
D.bar=new E.T(1,20.2,21.16,"N\xe3o pode ver nada.",F.u,null)
D.bkr=new E.T(1,21.9,25.46,"Essa frase, dita assim, de forma gen\xe9rica, est\xe1 errada.",F.u,null)
D.bd3=new E.T(1,25.72,30.58,"E \xe9 exatamente esse erro que a S\xfamula Vinculante quatorze corrige.",F.u,null)
D.bhb=new E.T(2,31.22,32.72,"Primeiro, o texto oficial.",G.aZ,null)
D.bbi=new E.T(2,33.54,50.54,"\xc9 direito do defensor, no interesse do representado, ter acesso amplo aos elementos de prova que, j\xe1 documentados em procedimento investigat\xf3rio realizado por \xf3rg\xe3o com compet\xeancia de pol\xedcia judici\xe1ria, digam respeito ao exerc\xedcio do direito de defesa.",A1.je,null)
D.bji=new E.T(2,51.24,54.56,"Guarde tr\xeas palavras, porque a prova mora nelas.",F.u,null)
D.beT=new E.T(2,55,55.64,"Defensor.",G.ez,null)
D.bfY=new E.T(2,56.2,57.48,"J\xe1 documentados.",G.ez,null)
D.bbb=new E.T(2,57.86,58.56,"Defesa.",G.ez,null)
D.blR=new E.T(3,59.22,61.26,"Segundo, o que a s\xfamula protege.",G.aZ,null)
D.bfI=new E.T(3,61.86,65.44,"Ela protege o direito de defesa de verdade, n\xe3o no papel.",F.u,null)
D.bbn=new E.T(3,66.04,67.84,"Ningu\xe9m se defende no escuro.",F.u,null)
D.beF=new E.T(3,68.34,83.92,"Se a pol\xedcia j\xe1 ouviu testemunha, j\xe1 juntou laudo, j\xe1 documentou uma prova contra o investigado, o defensor precisa conhecer esse material para orientar o cliente, pedir dilig\xeancia, impugnar ilegalidade e preparar a estrat\xe9gia.",F.u,null)
D.bjE=new E.T(3,84.38,89.32,"Sem acesso, a ampla defesa vira frase bonita na Constitui\xe7\xe3o.",F.u,null)
D.bfk=new E.T(4,90,92.46,"Terceiro, o ponto que mais cai em prova.",G.aZ,null)
D.bbO=new E.T(4,93.16,94.28,"J\xe1 documentados.",F.u,null)
D.bga=new E.T(4,94.78,97.82,"A s\xfamula n\xe3o entrega o futuro da investiga\xe7\xe3o.",F.u,null)
D.bev=new E.T(4,98.38,107.22,"Dilig\xeancia em andamento, ainda n\xe3o documentada, pode continuar sigilosa quando revelar comprometeria a efici\xeancia da apura\xe7\xe3o.",F.u,null)
D.bhP=new E.T(4,107.72,107.98,"Exemplo simples.",F.u,null)
D.bgh=new E.T(4,108.28,111,"A intercepta\xe7\xe3o autorizada ainda est\xe1 acontecendo.",F.u,null)
D.bhI=new E.T(4,111.48,114.1,"A defesa n\xe3o tem direito de acompanhar ao vivo.",F.u,null)
D.bcp=new E.T(4,114.62,120.82,"Mas, depois que o resultado entra nos autos e vira elemento documentado, o acesso passa a ser a regra.",F.u,null)
D.baE=new E.T(5,121.54,124.7,"Quarto, sigilo n\xe3o \xe9 senha para negar tudo.",G.aZ,null)
D.bi_=new E.T(5,125.28,132.16,"O inqu\xe9rito pode ser sigiloso para o p\xfablico e, mesmo assim, aberto ao defensor na parte j\xe1 documentada.",F.u,null)
D.biZ=new E.T(5,132.16,137,"Sigilo protege a investiga\xe7\xe3o de terceiros e das dilig\xeancias futuras.",F.u,null)
D.bhO=new E.T(5,137.38,142.18,"N\xe3o transforma prova j\xe1 juntada em segredo contra o pr\xf3prio investigado.",F.u,null)
D.bki=new E.T(5,142.68,148.42,"Na quest\xe3o de prova, desconfie de alternativa que diz sigilo, logo acesso negado.",F.u,null)
D.bcP=new E.T(5,148.9,150.4,"Quase sempre \xe9 pegadinha.",F.u,null)
D.bep=new E.T(6,151.1,153.76,"Quinto, o Estatuto da OAB anda junto.",G.aZ,null)
D.bg1=new E.T(6,154.36,167.5,"O artigo s\xe9timo, inciso quatorze, garante ao advogado examinar autos de flagrante e de investiga\xe7\xf5es de qualquer natureza, findos ou em andamento, podendo copiar pe\xe7as e tomar apontamentos.",F.u,null)
D.bg_=new E.T(6,168.1,172.96,"Se os autos est\xe3o sujeitos a sigilo, o par\xe1grafo dez exige procura\xe7\xe3o.",F.u,null)
D.bkm=new E.T(6,173.36,183.64,"E o par\xe1grafo onze permite delimitar s\xf3 os elementos ligados a dilig\xeancias em andamento e ainda n\xe3o documentados, quando houver risco para a apura\xe7\xe3o.",F.u,null)
D.bbN=new E.T(6,184.14,185.22,"Perceba a harmonia.",F.u,null)
D.biP=new E.T(6,185.22,190.12,"A lei e a s\xfamula dizem a mesma coisa, com a mesma fronteira.",F.u,null)
D.bhx=new E.T(7,191.4,192.22,"Sexto, exemplo de prova.",G.aZ,null)
D.bce=new E.T(7,192.9,202.18,"Delegado nega ao advogado, com procura\xe7\xe3o, c\xf3pia de depoimentos e laudos j\xe1 juntados ao inqu\xe9rito sigiloso, alegando apenas o sigilo.",F.u,null)
D.bkv=new E.T(7,202.8,205.14,"Isso viola a S\xfamula Vinculante quatorze.",F.u,null)
D.blg=new E.T(7,205.9,206.96,"Agora troque o fato.",F.u,null)
D.bhC=new E.T(7,207.54,213.26,"O advogado quer saber qual ser\xe1 a pr\xf3xima busca e apreens\xe3o, ainda n\xe3o realizada.",F.u,null)
D.bc4=new E.T(7,213.26,220,"A\xed a negativa \xe9 leg\xedtima, porque n\xe3o existe elemento j\xe1 documentado, existe dilig\xeancia futura.",F.u,null)
D.bjo=new E.T(8,220.72,223.06,"S\xe9timo, e se negarem mesmo assim.",G.aZ,null)
D.bgn=new E.T(8,223.64,232.02,"A defesa pode buscar o juiz competente e, contra ato que contrarie s\xfamula vinculante, cabe reclama\xe7\xe3o ao Supremo Tribunal Federal.",F.u,null)
D.bdD=new E.T(8,232.52,244.4,"Negar acesso com inten\xe7\xe3o de prejudicar a defesa ainda pode gerar responsabiliza\xe7\xe3o por abuso de autoridade, nos termos do Estatuto da OAB e da Lei de Abuso de Autoridade.",F.u,null)
D.bgQ=new E.T(8,245.08,249.78,"Em prova, a via cl\xe1ssica cobrada \xe9 a reclama\xe7\xe3o constitucional.",F.u,null)
D.bkO=new E.T(9,250.42,253.02,"Para fechar, a frase que resolve a quest\xe3o.",G.aZ,null)
D.be3=new E.T(9,253.8,256.56,"Prova j\xe1 documentada, defesa enxerga.",F.u,null)
D.be1=new E.T(9,257.08,261.54,"Dilig\xeancia em andamento e n\xe3o documentada, sigilo pode proteger.",G.c1,null)
D.bcy=new E.T(9,262.04,262.66,"Repita comigo.",G.c1,null)
D.bcS=new E.T(9,263.28,265.46,"Documentou, abriu para a defesa.",G.c1,null)
D.bfN=new E.T(9,266.02,269.2,"N\xe3o documentou e est\xe1 em andamento, pode delimitar.",F.u,null)
D.bl4=new E.T(9,269.2,281.72,"Essa \xe9 a S\xfamula Vinculante quatorze, uma das mais cobradas em OAB e concursos, porque junta Constitui\xe7\xe3o, processo penal e prerrogativa da advocacia numa regra s\xf3.",F.u,null)
D.c7P=w([D.bd2,D.bb1,D.bdH,D.bc_,D.bi2,D.bjF,D.bbW,D.bl3,D.bar,D.bkr,D.bd3,D.bhb,D.bbi,D.bji,D.beT,D.bfY,D.bbb,D.blR,D.bfI,D.bbn,D.beF,D.bjE,D.bfk,D.bbO,D.bga,D.bev,D.bhP,D.bgh,D.bhI,D.bcp,D.baE,D.bi_,D.biZ,D.bhO,D.bki,D.bcP,D.bep,D.bg1,D.bg_,D.bkm,D.bbN,D.biP,D.bhx,D.bce,D.bkv,D.blg,D.bhC,D.bc4,D.bjo,D.bgn,D.bdD,D.bgQ,D.bkO,D.be3,D.be1,D.bcy,D.bcS,D.bfN,D.bl4],x.t)
D.aPg=new B.ry("vinculantes","Vinculantes","As que obrigam todo o Judici\xe1rio e a Administra\xe7\xe3o","STF",N.aeY,64,3,C.o,C.en)
D.aPf=new B.ry("stf","STF","Supremo Tribunal Federal, mat\xe9ria constitucional","STF",N.mv,736,2,C.aj,C.e8)
D.aPh=new B.ry("stj","STJ","Superior Tribunal de Justi\xe7a, lei federal","STJ",N.mv,676,2,C.bj,C.c_)
D.aPe=new B.ry("tst","TST","Tribunal Superior do Trabalho","TST",N.mv,463,1,C.f6,C.ib)
D.aPj=new B.ry("tse","TSE","Tribunal Superior Eleitoral","TSE",N.mv,73,1,C.jE,C.nw)
D.aPi=new B.ry("stm","STM","Superior Tribunal Militar","STM",N.mv,18,1,C.xw,C.Oj)
D.F6=w([D.aPg,D.aPf,D.aPh,D.aPe,D.aPj,D.aPi],A.K("q<ry>"))
D.PP=w([],x.A)
D.cf4=w(["Situa\xe7\xe3o","Defesa acessa?"],x.s)
D.cAg=w(["Prova j\xe1 documentada nos autos","Sim, acesso amplo"],x.s)
D.clm=w(["Dilig\xeancia em andamento, n\xe3o documentada","Pode ficar sigilosa"],x.s)
D.c5q=w(["Resultado da dilig\xeancia juntado aos autos","Sim, virou documentado"],x.s)
D.cmQ=w([D.cAg,D.clm,D.c5q],x.E)
D.dRb=new M.oX("A fronteira da SV 14",D.cf4,D.cmQ)
D.c7X=w(["Dispositivo","Regra"],x.s)
D.c8x=w(["Inciso XIV","Examinar autos, copiar pe\xe7as e tomar apontamentos"],x.s)
D.cc7=w(["\xa7 10","Autos sigilosos exigem procura\xe7\xe3o"],x.s)
D.cmq=w(["\xa7 11","Delimitar s\xf3 dilig\xeancia em andamento n\xe3o documentada"],x.s)
D.c5F=w([D.c8x,D.cc7,D.cmq],x.E)
D.dRc=new M.oX("Estatuto da OAB, art. 7\xba",D.c7X,D.c5F)
D.cOr=w(["Documentou?","Resultado"],x.s)
D.c80=w(["Documentou","Abriu para a defesa"],x.s)
D.czZ=w(["N\xe3o documentou, em andamento","Pode delimitar"],x.s)
D.cA3=w([D.c80,D.czZ],x.E)
D.dRa=new M.oX("Para fechar",D.cOr,D.cA3)
D.cTR=new A.dz([4,D.dRb,6,D.dRc,9,D.dRa],A.K("dz<o,oX>"))
D.e9d=new A.E("Nenhuma s\xfamula com \xe1udio com esse nome.",null,X.wu,C.I,null,null,null,null,null,null,null)
D.deo=new A.B(A3.kq,D.e9d,null)
D.f6G=new A.z("sumulas-audio-esqueleto-lista",x.O)
D.b6J=new I.qo(8,D.f6G)
D.dPi=new O.da(D.b6J,null)
D.dPg=new A.ip(F.uu,D.dPi,null)
D.efD=new A.E("S\xfamula n\xe3o encontrada agora.",null,null,null,null,null,null,null,null,null,null)
D.dPV=new A.ef(D.efD,null,null,null,null,null,null,null,null,null,null,null,null,C.a9,!1,null,null,null,C.v,null)
D.ejQ=new A.E("Audioaula desta s\xfamula ainda em produ\xe7\xe3o.",null,null,null,null,null,null,null,null,null,null)
D.dPY=new A.ef(D.ejQ,null,null,null,null,null,null,null,null,null,null,null,null,C.a9,!1,null,null,null,C.v,null)
D.eiC=new A.E("N\xe3o foi poss\xedvel abrir esta s\xfamula agora.",null,null,null,null,null,null,null,null,null,null)
D.dQl=new A.ef(D.eiC,null,null,null,null,null,null,null,null,null,null,null,null,C.a9,!1,null,null,null,C.v,null)
D.efk=new A.E("Carregando as s\xfamulas da categoria\u2026",null,C.bM,null,null,null,null,null,null,null,null)
D.ekm=new A.E("N\xe3o foi poss\xedvel carregar as s\xfamulas agora.",null,Ad.av5,C.I,null,null,null,null,null,null,null)
D.elc=new A.E("N\xe3o foi poss\xedvel carregar as s\xfamulas.",null,C.bA,null,null,null,null,null,null,null,null)
D.emj=new A.E("Ouvir audioaula",null,Aj.bS,null,null,null,null,null,null,null,null)
D.eqW=new I.p_("Categorias","Vinculantes primeiro, depois por tribunal",C.c9,C.o,null)
D.eqY=new I.p_("S\xfamulas com \xe1udio","Toque para ouvir",C.cT,C.o,null)
D.f5a=new A.z("sumulas-audio-ouvir",x.O)
D.f6t=new A.z("voltar-topo-sumulas-audio",x.O)
D.fea=new A.z("sumulas-audio-busca",x.O)})()};
(a=>{a["RhmLKVB3RWy3DxjRWLlQmm9fBDM="]=a.current})($__dart_deferred_initializers__);