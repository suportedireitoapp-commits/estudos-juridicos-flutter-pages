((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,A3,A4,A5,E,F,M,A6,A7,A8,A9,Aa,L,P,Ab,Ac,Ad,Ae,Af,Ag,U,B={
rk(d){var w=d==null?null:C.b.q(J.a3(d))
return w==null?"":w},
eDy(d){var w,v,u,t,s,r,q,p,o=null,n=x.f,m=n.b(d)?J.w(d,"frases"):o
if(!x.j.b(m))return C.f9
w=A.a([],x.t)
for(v=J.aj(m);v.t();){u=v.gC(v)
if(n.b(u)){t=J.P(u)
s=t.h(u,"paragrafo")
if(typeof s=="number")s=C.l.a8(s)
else{s=s==null?o:C.b.q(J.a3(s))
s=A.b9(s==null?"":s,o)}if(s==null)s=0
r=A.c8(t.h(u,"inicio"))
if(r==null)r=o
if(r==null)r=0
q=A.c8(t.h(u,"fim"))
if(q==null)q=o
if(q==null)q=0
p=t.h(u,"texto")
p=p==null?o:C.b.q(J.a3(p))
if(p==null)p=""
t=t.h(u,"formato")
t=t==null?o:C.b.q(J.a3(t))
switch(t==null?"":t){case"titulo":t=G.b2
break
case"topico":t=G.ew
break
case"citacao":t=A_.j7
break
case"destaque":t=G.c2
break
default:t=F.u
break}w.push(new E.S(s,r,q,p,t,o))}}return w},
eGJ(d){var w,v,u,t,s,r,q=x.f,p=q.b(d)?J.w(d,"tabela"):null
if(!q.b(p))return C.eW
q=J.P(p)
w=q.h(p,"paragrafo")
v=typeof w=="number"?C.l.a8(w):A.b9(B.rk(w),null)
if(v==null)v=5
u=new B.dB5()
w=B.rk(q.h(p,"titulo"))
t=u.$1(q.h(p,"cabecalho"))
s=A.a([],x.E)
r=x.j
if(r.b(q.h(p,"linhas")))for(q=J.aj(r.a(q.h(p,"linhas")));q.t();)s.push(u.$1(q.gC(q)))
return A.a5([v,new M.oS(w,t,s)],x.S,x.D)},
dTl(d){var w,v,u,t
if(x.j.b(d)){w=A.a([],x.s)
for(v=J.aj(d);v.t();){u=v.gC(v)
t=u==null?null:C.b.q(J.a3(u))
w.push(t==null?"":t)}}else w=C.r
return w},
eDh(d){var w,v,u,t="audio_resumo_cornell",s="audio_formula",r="audio_termos",q="explicacao",p=J.P(d),o=B.rk(p.h(d,"audio_ideia_central")),n=x.f,m=n.b(p.h(d,t))?A.bT(n.a(p.h(d,t)),x.N,x.z):C.bK,l=n.b(p.h(d,s))?A.bT(n.a(p.h(d,s)),x.N,x.z):C.bK,k=A.a([],x.R),j=x.j
if(j.b(p.h(d,r)))for(p=J.aj(j.a(p.h(d,r)));p.t();){w=p.gC(p)
if(n.b(w)){j=J.P(w)
v=j.h(w,"termo")
v=v==null?null:C.b.q(J.a3(v))
if(v==null)v=""
j=j.h(w,q)
j=j==null?null:C.b.q(J.a3(j))
k.push(new M.i1(v,j==null?"":j))}}u=new M.Dj("",o,"",B.dTl(m.h(0,"perguntas")),B.dTl(m.h(0,"anotacoes")),B.rk(m.h(0,"sintese")),B.rk(l.h(0,"frase")),B.rk(l.h(0,q)),B.dTl(l.h(0,"passos")),k,"","")
return u.gpX()?null:u},
ezQ(d){return B.cDe(d)},
cDe(d){var w,v,u,t,s,r,q="audio_transcricao",p=J.P(d),o=B.rk(p.h(d,"tipo")),n=B.rk(p.h(d,"tribunal")),m=p.h(d,"numero"),l=typeof m=="number"?C.l.a8(m):A.b9(B.rk(m),null)
m=p.h(d,"numero_proposta")
w=typeof m=="number"?C.l.a8(m):A.b9(B.rk(m),null)
switch(o){case"vinculante":m=C.b.q("S\xfamula Vinculante "+A.n(l==null?"":l))
break
case"proposta_vinculante":m=C.b.q("PSV "+A.n(w==null?"":w)+", proposta aprovada")
break
default:m=C.b.q("S\xfamula "+A.n(l==null?"":l)+" do "+n)
break}v=B.rk(p.h(d,"enunciado"))
u=B.rk(p.h(d,"situacao"))
t=B.rk(p.h(d,"ramo"))
s=B.rk(p.h(d,"audio_url"))
A.c8(p.h(d,"audio_duracao_segundos"))
r=p.h(d,"peso_cobranca")
r=typeof r=="number"?C.l.a8(r):A.b9(B.rk(r),null)
r=C.m.U(r==null?1:r,1,3)
return new B.tw(m,v,u,t,o,l,n,w,s,B.eDy(p.h(d,q)),B.eGJ(p.h(d,q)),B.rk(p.h(d,"audio_roteiro")),B.eDh(d),r)},
dTn(d){var w,v,u,t,s=A.a(d.split("-"),x.s)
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
apP(d){var w,v,u=d.split("-")
if(u.length<3)return null
for(w=0;w<6;++w){v=D.EK[w]
if(v.d===u[0]&&C.c.k(v.e,u[1]))return v}return null},
dxl(){var w=0,v=A.l(x.v),u,t=2,s=[],r,q,p
var $async$dxl=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
r=$.b1().b
r===$&&A.f()
w=7
return A.b(r.a0("sumulas").lT(0,C.n7).r7("audio_url","is",null).Vq("audio_url","").aL(0,C.bj),$async$dxl)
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
return A.k($async$dxl,v)},
ew4(){return new B.KV(null)},
dw8(d,e,f,g,h,i,j,k){return A.ad(d,!1).ai(A.bk(new B.dwd(e,k,g,h,f,i,j),new A.ft("atalho-"+e,null),x.H))},
e8u(d){var w,v,u,t,s,r
for(w=d.toLowerCase().split(""),v=w.length,u=0,t="";u<v;++u){s=w[u]
r=C.nw.h(0,s)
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
dB5:function dB5(){},
tw:function tw(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
KV:function KV(d){this.a=d},
an1:function an1(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.r=""
_.c=_.a=_.ax=_.at=_.as=_.Q=_.z=_.y=_.x=_.w=null},
dpg:function dpg(d,e,f){this.a=d
this.b=e
this.c=f},
dp8:function dp8(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dpf:function dpf(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dpb:function dpb(d,e){this.a=d
this.b=e},
dpc:function dpc(d){this.a=d},
dpd:function dpd(d){this.a=d},
dpe:function dpe(d,e){this.a=d
this.b=e},
dp9:function dp9(d,e){this.a=d
this.b=e},
dpa:function dpa(d){this.a=d},
dpi:function dpi(d){this.a=d},
dpk:function dpk(d){this.a=d},
dpl:function dpl(d){this.a=d},
dpm:function dpm(d){this.a=d},
dpj:function dpj(d){this.a=d},
dpo:function dpo(d,e){this.a=d
this.b=e},
dpn:function dpn(d,e){this.a=d
this.b=e},
dpp:function dpp(d,e){this.a=d
this.b=e},
dpq:function dpq(d){this.a=d},
dph:function dph(d){this.a=d},
dp7:function dp7(d,e){this.a=d
this.b=e},
dp6:function dp6(d,e,f){this.a=d
this.b=e
this.c=f},
dp4:function dp4(d){this.a=d},
dp5:function dp5(d,e,f){this.a=d
this.b=e
this.c=f},
dp3:function dp3(d){this.a=d},
doS:function doS(){},
doT:function doT(){},
doU:function doU(){},
doW:function doW(){},
doX:function doX(d){this.a=d},
doY:function doY(d,e){this.a=d
this.b=e},
doZ:function doZ(){},
dp_:function dp_(d,e){this.a=d
this.b=e},
dp0:function dp0(){},
dp1:function dp1(){},
dp2:function dp2(d,e){this.a=d
this.b=e},
doV:function doV(d,e){this.a=d
this.b=e},
aML:function aML(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
chH:function chH(d,e){this.a=d
this.b=e},
chF:function chF(d){this.a=d},
Tq:function Tq(d,e){this.c=d
this.a=e},
amv:function amv(d,e,f,g,h,i){var _=this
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
d5Z:function d5Z(d){this.a=d},
d5U:function d5U(d,e,f){this.a=d
this.b=e
this.c=f},
d5T:function d5T(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d5R:function d5R(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d64:function d64(d,e){this.a=d
this.b=e},
d5V:function d5V(d){this.a=d},
d5W:function d5W(d){this.a=d},
d5X:function d5X(d,e){this.a=d
this.b=e},
d5Y:function d5Y(d){this.a=d},
d5S:function d5S(d,e){this.a=d
this.b=e},
d5Q:function d5Q(d,e){this.a=d
this.b=e},
d5P:function d5P(d,e,f){this.a=d
this.b=e
this.c=f},
d65:function d65(d){this.a=d},
d66:function d66(d){this.a=d},
d67:function d67(d){this.a=d},
d61:function d61(d){this.a=d},
d63:function d63(){},
d62:function d62(d,e){this.a=d
this.b=e},
d6_:function d6_(d,e){this.a=d
this.b=e},
d60:function d60(d,e){this.a=d
this.b=e},
dwd:function dwd(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
Tc:function Tc(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aTN:function aTN(d){var _=this
_.d=d
_.e=""
_.c=_.a=null},
cI6:function cI6(d){this.a=d},
cI7:function cI7(d){this.a=d},
cI8:function cI8(d){this.a=d},
cHZ:function cHZ(d,e){this.a=d
this.b=e},
cI9:function cI9(d,e){this.a=d
this.b=e},
cHY:function cHY(d,e){this.a=d
this.b=e}},D,I,Ah,Ai,Aj,V,Ak,Al,W,N,X,O,Y,Am,Z,Q,G,A_,H,A0,An,A1,Ao,Ap,R,K,Aq,S,T,Ar,As,A2
J=c[1]
A=c[0]
C=c[2]
A3=c[190]
A4=c[914]
A5=c[180]
E=c[131]
F=c[777]
M=c[103]
A6=c[785]
A7=c[778]
A8=c[447]
A9=c[187]
Aa=c[642]
L=c[173]
P=c[375]
Ab=c[374]
Ac=c[781]
Ad=c[791]
Ae=c[380]
Af=c[634]
Ag=c[607]
U=c[903]
B=a.updateHolder(c[17],B)
D=c[912]
I=c[902]
Ah=c[362]
Ai=c[748]
Aj=c[251]
V=c[279]
Ak=c[779]
Al=c[743]
W=c[598]
N=c[739]
X=c[198]
O=c[241]
Y=c[189]
Am=c[178]
Z=c[210]
Q=c[528]
G=c[788]
A_=c[789]
H=c[181]
A0=c[357]
An=c[363]
A1=c[913]
Ao=c[216]
Ap=c[915]
R=c[163]
K=c[206]
Aq=c[782]
S=c[229]
T=c[390]
Ar=c[783]
As=c[200]
A2=c[199]
B.ry.prototype={
gaq(){return this.b}}
B.tw.prototype={
gf9(){var w=this,v=w.f
if(v==null)v=w.w
return w.r+"-"+w.e+"-"+A.n(v==null?w.a:v)},
ga7N(){var w=this.f
return this.e+"-"+A.n(w==null?this.a:w)},
gaqu(){if(this.x.length===0)var w=this.e==="vinculante"&&this.f===14
else w=!0
return w}}
B.KV.prototype={
K(){var w=null,v=$.ay()
return new B.an1(new A.cj(C.aW,v),A.kg(!0,w,!0,!0,w,w,!1),new A.e8(0,!0,w,w,w,A.a([],x.F),v))}}
B.an1.prototype={
gak7(){var w=this.x
return w==null?this.x=D.Pw:w},
gjK(){var w=this.z
return w==null?this.z=A.H(x.N,x.T):w},
gafs(){var w=this.Q
return w==null?this.Q=A.au(x.N):w},
a2(){var w=this
w.a7()
$.cF().af(0,w.gavS())
w.ax=!0
w.Ji()},
Ji(){var w=0,v=A.l(x.H),u=this,t,s
var $async$Ji=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=2
return A.b(H.qX("sumulas"),$async$Ji)
case 2:t=e
w=3
return A.b(E.HR("sumulas"),$async$Ji)
case 3:s=e
if(u.c!=null)u.l(new B.dpg(u,t,s))
return A.j(null,v)}})
return A.k($async$Ji,v)},
aAx(d){var w=!0
if(!this.gafs().k(0,d.gf9()))if(!this.gafs().k(0,d.ga7N())){w=J.w(this.gjK(),d.gf9())
w=w==null?null:w.c
w=w===!0}return w},
Sf(d){return this.bbI(d)},
bbI(d){var w=0,v=A.l(x.H),u=this,t,s,r,q,p
var $async$Sf=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:s={}
r=u.aAx(d)
q=A.cm(u.gafs(),x.N)
q.H(0,d.ga7N())
p=s
w=2
return A.b(E.Ar("sumulas",d.gf9(),q),$async$Sf)
case 2:t=p.a=f
w=r&&t.k(0,d.gf9())?3:4
break
case 3:p=s
w=5
return A.b(E.Ar("sumulas",d.gf9(),t),$async$Sf)
case 5:p.a=f
case 4:if(u.c!=null)u.l(new B.dp8(s,u,d,r))
H.j8("sumulas",d.gf9(),!1,null,!r,null)
return A.j(null,v)}})
return A.k($async$Sf,v)},
bcg(){var w,v,u,t,s,r,q,p=this,o=null,n=$.cF(),m=n.gfa()
if(m==null||!C.b.O(m.a,"sumula-audio-"))return
w=C.b.aC(m.a,13)
v=n.at
u=v==null?o:C.m.ah(v.a,1000)
if(u==null)u=0
if(u<=0)return
t=C.m.U(C.l.ac(C.m.ah(n.as.a,1000)/u*100),0,100)
s=J.w(p.gjK(),w)
v=s==null
r=v?o:s.b
q=r===!0||t>=95
if((v?o:s.a)===t){r=(v?o:s.b)!==q
v=r}else v=!0
if(v)if(p.c!=null)p.l(new B.dpf(p,w,t,q,s))
p.bLi()},
aJ_(d){var w,v,u,t,s=this,r=$.cF(),q=r.gfa()
if(q==null||!C.b.O(q.a,"sumula-audio-"))return
w=C.b.aC(q.a,13)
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
bLi(){return this.aJ_(!1)},
p(){var w,v=this
v.aJ_(!0)
w=v.ax
if(w===!0)$.cF().W(0,v.gavS())
w=v.w
if(w!=null)w.T(0)
w=v.d
w.a1$=$.ay()
w.Y$=0
v.e.p()
v.f.p()
v.a5()},
ak6(d){var w,v=this
v.l(new B.dpb(v,d))
w=v.w
if(w!=null)w.T(0)
if(C.b.q(d).length<2){v.l(new B.dpc(v))
return}v.l(new B.dpd(v))
v.w=A.cz(C.dt,new B.dpe(v,d))},
Sp(d,e){return this.bPX(d,e)},
bPW(d){return this.Sp(d,!0)},
bPX(d,e){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o,n
var $async$Sp=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:if(!d.gaqu()){w=1
break}if(e)H.j8("sumulas",d.gf9(),!0,null,null,null)
s=$.cF()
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
s.ly(A.a([S.qn(null,null,null,C.o,T.fp,d.at,C.c.a3(o," \xb7 "),!1,d.b,"S\xfamula",Q.oU,"sumula-audio-"+r,!0,null,null,null,"Audioaula \xb7 S\xfamulas",d.Q,d.a,d.z,p,q)],x.I))
s=t.c
w=s!=null?3:4
break
case 3:w=5
return A.b(A.wY(s,null,null,null),$async$Sp)
case 5:case 4:case 1:return A.j(u,v)}})
return A.k($async$Sp,v)},
A(a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0="sumulas-audio",a1="Buscar n\xfamero, tema ou tribunal",a2=C.b.q(e.r).toLowerCase(),a3=x.u,a4=A.G(new A.R(D.EK,new B.dpi(a2),a3),a3.i("K.E"))
a3=e.f
w=Ao.IM(As.a3d(new B.dpj(e),new B.dpk(e),new B.dpl(e),new B.dpm(e)),e.d,e.e,a1,"Busca s\xf3 das S\xfamulas, resultado toca play direto",a0,C.o,C.xD,"Ou\xe7a cada s\xfamula explicada, da mais importante para a menos cobrada.","assets/images/sumulas-painel.webp",e.gak5(),d,"S\xfamulas","em \xe1udio")
v=x.p
u=A.a([],v)
if(a2.length!==0){t=A.a([],v)
s=e.y
if(s===!0)C.c.v(t,A.a([D.b7k,C.Z],v))
if(e.gak7().length!==0){s=A.a([D.esF,C.y],v)
for(r=e.gak7(),q=r.length,p=x.O,o=x.s,n=x.N,m=x.T,l=0;l<r.length;r.length===q||(0,A.I)(r),++l){k=r[l]
j=A.a([],o)
i=k.d
if(i.length!==0)j.push(i)
j.push(E.b_j(k.ax).a)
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
C.c.v(s,A.a([new K.os(k.a,j,i,h,g===!0,f,new B.dpn(e,k),e.aAx(k),new B.dpo(e,k),d,d,d,new A.z("sumulas-busca-"+k.e+"-"+A.n(k.f),p),new A.z("sumulas-busca-favorito-"+k.gf9(),p),d),C.N],v))}s.push(C.aa)
C.c.v(t,s)}s=e.y
if(s!==!0&&e.gak7().length===0&&a4.length===0)t.push(D.deT)
C.c.v(u,t)}if(a4.length!==0){t=A.a([D.esD,C.y],v)
for(s=a4.length,l=0;l<a4.length;a4.length===s||(0,A.I)(a4),++l){k=a4[l]
C.c.v(t,A.a([new B.aML(k,e.az0(k),new B.dpp(e,k),d),C.Z],v))}C.c.v(u,t)}return A.by(d,C.M,new A.aN(C.V,d,C.a0,C.t,A.a([A.bo(!0,d,A.a([w,new A.B(F.Mm,A.x(u,C.ax,d,C.d,C.e,0,C.i),d)],v),a3,d,F.M_,d,d,C.A,!1),Y.GY(a0,C.o,320,new B.dpq(e),d,a1,a3)],v),d),d,d,d)},
az0(d){var w=J.dl(this.gjK())
w=w.ee(w,new B.dph(d))
return w.gD(w)},
Zy(d){return this.bfW(d)},
bfW(d){var w=0,v=A.l(x.G),u,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$Zy=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:i=x.A
h=A.a([],i)
t=x.f,s=x.N,r=x.z,q=d.e,p=q.length===1,o=d.d,n=0
case 3:m=$.b1().b
m===$&&A.f()
l=m.a0("sumulas").aD(0,"tribunal,tipo,numero,numero_proposta,enunciado,situacao,ramo,audio_url").aa("tribunal",o)
if(p)l=l.aa("tipo",C.c.gN(q))
else{m=l.eE(l.eF("tipo","in.("+l.n9(q)+")"))
l=new A.ku(m.a,m.b,A.fW("supabase.postgrest"),l.$ti)}w=5
return A.b(l.pP(0,"numero",!0,!1).pP(0,"numero_proposta",!0,!1).jy(n,n+999).aL(0,C.fA),$async$Zy)
case 5:k=f
m=A.a([],i)
for(j=J.aj(k);j.t();)m.push(B.cDe(A.bT(t.a(j.gC(j)),s,r)))
C.c.v(h,m)
if(m.length<1000){w=4
break}n+=1000
w=3
break
case 4:u=h
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$Zy,v)},
Ng(d){return this.b9d(d)},
b9d(d){var w=0,v=A.l(x.H),u=this,t
var $async$Ng=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return A.b(A.dk(C.J,null,new B.dp7(u,d),null,t,!0,!0,!0,null,null,null,!1,!1,x.H),$async$Ng)
case 2:u.Ji()
return A.j(null,v)}})
return A.k($async$Ng,v)},
Jo(d,e){return this.bPV(d,e)},
aku(d){return this.Jo(d,!0)},
bPV(d,e){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Jo=A.h(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:g=A.a(d.split("-"),x.s)
if(g.length<3){w=1
break}q=g[0]
p=g[1]
o=A.b9(C.c.a3(C.c.fg(g,2),"-"),null)
t=4
k=$.b1().b
k===$&&A.f()
n=k.a0("sumulas").aD(0,y.a).aa("tribunal",q).aa("tipo",p)
if(J.A(p,"proposta_vinculante")){k=n
j=o
i=k.aa("numero_proposta",j==null?-1:j)}else{k=n
j=o
i=k.aa("numero",j==null?-1:j)}n=i
w=7
return A.b(n.bD(1).aL(0,C.bj),$async$Jo)
case 7:m=a1
if(r.c==null){w=1
break}if(J.bG(m)){r.c.a_(x.q).f.aJ(D.dQ6)
w=1
break}l=B.cDe(A.bT(J.eK(m),x.N,x.z))
if(!l.gaqu()){r.c.a_(x.q).f.aJ(D.dQ9)
w=1
break}w=8
return A.b(r.Sp(l,e),$async$Jo)
case 8:t=2
w=6
break
case 4:t=3
f=s.pop()
k=r.c
if(k!=null)k.a_(x.q).f.aJ(D.dQy)
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Jo,v)},
o6(d){return this.b8r(d)},
b8r(a4){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$o6=A.h(function(a5,a6){if(a5===1)return A.i(a6,v)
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
return A.b(B.dxl(),$async$o6)
case 9:s=a6
if(t.c==null){w=1
break}r=J.bO(J.hp(t.gjK()),new B.doS())
q=r.gD(r)
r=J.bO(J.hp(t.gjK()),new B.doT())
p=r.gD(r)
o=J.kE(J.hp(t.gjK()),0,new B.doU())
n=C.c.cf(D.EK,0,new B.doW())
r=t.c
r.toString
m=s==null?"\xc1udios prontos: contagem indispon\xedvel agora":A.n(s)+" de "+n+" s\xfamulas com audioaula pronta"
l=q===0?"Ou\xe7a uma audioaula at\xe9 95% para concluir a primeira.":"Conclu\xedda \xe9 audioaula ouvida at\xe9 95% ou mais."
l=A.a([new L.eC(m,"O restante entra conforme o \xe1udio for produzido, sem n\xfamero inventado.",C.cV,null,null),new L.eC(""+q+" s\xfamulas conclu\xeddas",l,An.hB,null,null),new L.eC(""+p+" em andamento","Continue pelos Recentes.",A0.ey,null,new B.doX(t)),new L.eC(A.n(o)+" aberturas registradas","Plays das audioaulas salvos na sua conta.",C.du,null,null)],x.Y)
for(k=0;k<6;++k){j=D.EK[k]
l.push(new L.eC(j.b+" \xb7 "+t.az0(j)+" de "+j.f+" conclu\xeddas",j.c,j.x,j.w,new B.doY(t,j)))}w=10
return A.b(B.dw8(r,"sumulas-desempenho",C.o,"Seu avan\xe7o nas S\xfamulas, salvo na sua conta.",C.f8,l,"","Desempenho"),$async$o6)
case 10:w=4
break
case 6:r=J.dl(t.gjK())
i=r.ee(r,new B.doZ()).bm(0)
r=t.c
r.toString
m=A.a([],x.Y)
for(l=i.length,k=0;k<i.length;i.length===l||(0,A.I)(i),++k){h=i[k]
g=h.a
f=B.dTn(g)
e=h.b
if(e.b)e="Conclu\xedda"
else{e=e.a
e=e>0?""+e+"% ouvido":"Guardada para ouvir"}g=B.apP(g)
g=g==null?null:g.w
m.push(new L.eC(f,e,C.de,g,new B.dp_(t,h)))}w=11
return A.b(B.dw8(r,"sumulas-favoritos",C.o,"S\xfamulas que voc\xea guardou, toque para ouvir.",C.c8,m,"Nenhum favorito ainda. Favorite uma s\xfamula e ela aparece aqui.","Favoritos"),$async$o6)
case 11:w=4
break
case 7:r=J.dl(t.gjK())
d=r.ee(r,new B.dp0()).bm(0)
C.c.b9(d,new B.dp1())
r=t.c
r.toString
m=A.a([],x.Y)
for(l=A.c3(d,0,A.cw(25,"count",x.S),A.a_(d).c),g=l.$ti,l=new A.b0(l,l.gD(0),g.i("b0<at.E>")),g=g.i("at.E");l.t();){f=l.d
if(f==null)f=g.a(f)
e=f.a
a0=B.dTn(e)
a1=f.b
if(a1.b)a2=" \xb7 conclu\xedda"
else{a2=a1.a
a2=a2>0?" \xb7 "+a2+"% ouvido":""}e=B.apP(e)
e=e==null?null:e.w
m.push(new L.eC(a0,""+a1.d+" aberturas suas"+a2,A0.ey,e,new B.dp2(t,f)))}w=12
return A.b(B.dw8(r,"sumulas-recentes",C.o,"S\xfamulas que voc\xea j\xe1 abriu, toque para continuar.",C.dY,m,"Nada ouvido ainda. Comece por uma categoria.","Recentes"),$async$o6)
case 12:w=4
break
case 8:w=13
return A.b(R.Qf("sumulas"),$async$o6)
case 13:a3=a6
r=t.c
if(r==null){w=1
break}m=A.a([],x.Y)
for(l=J.aj(a3);l.t();){g=l.gC(l)
f=J.P(g)
e=B.dTn(A.n(f.h(g,"chave")))
a0=A.n(f.h(g,"aberturas"))
a1=A.n(f.h(g,"pessoas"))
f=B.apP(A.n(f.h(g,"chave")))
f=f==null?null:f.w
m.push(new L.eC(e,a0+" aberturas \xb7 "+a1+" alunos",C.dO,f,new B.doV(t,g)))}w=14
return A.b(B.dw8(r,"sumulas-em-alta",C.o,"As s\xfamulas mais ouvidas por todos os alunos.",C.dO,m,"Ainda sem s\xfamulas ouvidas registradas. O ranking nasce das ouvidas de verdade.","Em Alta"),$async$o6)
case 14:w=4
break
case 4:case 1:return A.j(u,v)}})
return A.k($async$o6,v)}}
B.aML.prototype={
A(d){var w=this,v=null,u=A.r(16),t=w.c,s=t.a,r=x.O,q=A.r(16),p=t.w,o=A.ak(t.x,p,v,v,v,26),n=A.d(t.b,v,v,v,v,v,F.Tb,v,v,v),m=A.d(t.c,v,v,v,v,v,Aa.Ax,v,v,v),l=t.f,k=""+l,j=x.p
t=A.M(A.a([A.d(k+" s\xfamulas",v,v,v,v,v,A.af(v,v,p,v,v,v,v,v,v,v,v,12,v,v,C.K,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),C.P,new E.ZF(t.r,v)],j),C.j,v,C.d,C.e,0,v,v)
l=l===0?0:w.d/l
return A.aY(!1,C.G,!0,u,A.aB(!1,q,!0,new A.B(C.bf,A.M(A.a([new A.ab(48,48,o,v),C.W,A.a0(A.x(A.a([n,C.aD,m,C.ad,t,C.N,A.fq(C.f.j(0.12),A.r(999),v,new A.z("sumulas-audio-progresso-"+s,r),5,v,v,l,new A.fh(p,x.c)),C.ad,A.d(""+w.d+" de "+k+" conclu\xeddas",v,v,v,v,v,Ai.mH,v,v,v)],j),C.n,v,C.d,C.e,0,C.i),1),A.b6(v,C.ju,v,v,D.bsp,v,new A.z("sumulas-audio-lista-"+s,r),new B.chH(w,d),v,v,v,"Lista por peso de cobran\xe7a",v),W.i3],j),C.j,v,C.d,C.e,0,v,v),v),v,!0,v,v,v,v,new A.z("sumulas-audio-categoria-"+s,r),v,v,v,v,v,v,w.e,v,v,v,v,v,v,v),C.h,C.x,0,v,v,v,v,v,C.T)}}
B.Tq.prototype={
K(){var w=null,v=A.a([],x.F),u=$.ay()
return new B.amv(new A.e8(0,!0,w,w,w,v,u),new A.cj(C.aW,u),A.kg(!0,w,!0,!0,w,w,!1),A.a([],x.A),I.Rc,A.au(x.N))}}
B.amv.prototype={
gjK(){var w=this.ay
return w==null?this.ay=A.H(x.N,x.T):w},
afa(d){var w=!0
if(!this.at.k(0,d.gf9()))if(!this.at.k(0,d.ga7N())){w=J.w(this.gjK(),d.gf9())
w=w==null?null:w.c
w=w===!0}return w},
gaes(){var w=J.dl(this.gjK())
w=w.ee(w,new B.d5Z(this))
return w.gD(w)},
a2(){var w=this
w.a7()
w.d.af(0,w.gbOp())
$.cF().af(0,w.gavN())
w.ch=!0
w.Op()
w.z_(!0)},
Op(){var w=0,v=A.l(x.H),u,t=this,s,r
var $async$Op=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=3
return A.b(E.HR("sumulas"),$async$Op)
case 3:s=e
w=4
return A.b(H.qX("sumulas"),$async$Op)
case 4:r=e
if(t.c==null){w=1
break}t.l(new B.d5U(t,r,s))
case 1:return A.j(u,v)}})
return A.k($async$Op,v)},
bcd(){var w,v,u,t,s,r=this,q=$.cF(),p=q.gfa()
if(p==null||!C.b.O(p.a,"sumula-audio-"))return
w=C.b.aC(p.a,13)
v=q.at
u=v==null?null:C.m.ah(v.a,1000)
if(u==null)u=0
if(u<=0||r.c==null)return
t=C.m.U(C.l.ac(C.m.ah(q.as.a,1000)/u*100),0,100)
s=J.w(r.gjK(),w)
if((s==null?null:s.a)===t)return
r.l(new B.d5T(r,w,t,s))},
p(){var w=this,v=w.ch
if(v===!0)$.cF().W(0,w.gavN())
v=w.ax
if(v!=null)v.T(0)
v=w.e
v.a1$=$.ay()
v.Y$=0
w.f.p()
w.d.p()
w.a5()},
bOq(){var w,v=this,u=v.d.f
if(u.length===0||v.y||v.Q)return
w=C.c.gd_(u).at
w.toString
u=C.c.gd_(u).Q
u.toString
if(w>u-600)v.bOr()},
Se(d){return this.bbF(d)},
bbF(d){var w=0,v=A.l(x.H),u=this,t,s,r,q,p
var $async$Se=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:s={}
r=u.afa(d)
q=A.cm(u.at,x.N)
q.H(0,d.ga7N())
p=s
w=2
return A.b(E.Ar("sumulas",d.gf9(),q),$async$Se)
case 2:t=p.a=f
w=r&&t.k(0,d.gf9())?3:4
break
case 3:p=s
w=5
return A.b(E.Ar("sumulas",d.gf9(),t),$async$Se)
case 5:p.a=f
case 4:if(u.c!=null)u.l(new B.d5R(s,u,d,r))
H.j8("sumulas",d.gf9(),!1,null,!r,null)
return A.j(null,v)}})
return A.k($async$Se,v)},
bC0(d){var w=this
if(d===w.as)return
w.l(new B.d64(w,d))
if(d!==I.ze)w.z_(!0)},
z_(d){return this.bh7(d)},
bOr(){return this.z_(!1)},
bh7(a0){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$z_=A.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:if(a0)r.l(new B.d5V(r))
else r.l(new B.d5W(r))
t=4
q=r.a.c
h=$.b1().b
h===$&&A.f()
p=h.a0("sumulas").aD(0,y.a).aa("tribunal",q.d)
p=q.e.length===1?p.aa("tipo",C.c.gN(q.e)):p.jR("tipo",q.e)
o=C.b.q(r.w)
if(J.aq(o)!==0){n=A.b9(o,null)
if(n!=null)p=p.jT("numero.eq."+A.n(n)+",numero_proposta.eq."+A.n(n))
else{h=A.V("[%(),*]",!0,!1,!1,!1)
m=C.b.q(A.a7(o,h," "))
if(J.aq(m)!==0)p=p.jT("enunciado.ilike.%"+A.n(m)+"%,ramo.ilike.%"+A.n(m)+"%")}}l=r.r.length
k=r.as===I.amL?J.dNg(p,"peso_cobranca",!1):p
w=7
return A.b(J.ejt(k,"numero",!0,!1).pP(0,"numero_proposta",!0,!1).jy(l,l+50-1).aL(0,C.dW),$async$z_)
case 7:j=a2
h=J.dt(j,x.P)
g=A.N(h).i("aa<aU.E,tw>")
f=A.G(new A.aa(h,B.eRA(),g),g.i("at.E"))
i=f
if(r.c==null){w=1
break}r.l(new B.d5X(r,i))
t=2
w=6
break
case 4:t=3
d=s.pop()
if(r.c==null){w=1
break}r.l(new B.d5Y(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$z_,v)},
ak6(d){var w=this.ax
if(w!=null)w.T(0)
this.ax=A.cz(C.dt,new B.d5S(this,d))},
a43(d){return this.bPL(d)},
bPL(d){var w=0,v=A.l(x.H),u=this,t,s,r,q,p,o
var $async$a43=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:H.j8("sumulas",d.gf9(),!0,null,null,null)
t=$.cF()
s=d.gf9()
r=u.a.c
q=d.as
q=q.length!==0?q:d.b
p=A.a([],x.s)
o=C.b.q(d.d)
if(o.length!==0)p.push(o)
o=C.b.q(d.c)
if(o.length!==0)p.push(o)
t.ly(A.a([S.qn(null,null,null,r.w,T.fp,d.at,C.c.a3(p," \xb7 "),!1,d.b,"S\xfamula",Q.oU,"sumula-audio-"+s,!0,null,null,null,"Audioaula \xb7 "+r.b,d.Q,d.a,d.z,q,d.x)],x.I))
t=u.c
w=t!=null?2:3
break
case 2:w=4
return A.b(A.wY(t,null,null,null),$async$a43)
case 4:case 3:return A.j(null,v)}})
return A.k($async$a43,v)},
bOo(d){var w=null,v=this.c
v.toString
A.dk(A7.ow,w,new B.d5Q(this,d),w,v,!0,!0,!1,Ah.dy,w,w,!1,!1,x.H)},
A(d){var w=this,v=null,u="Buscar n\xfamero ou tema",t=w.a.c,s=A.ac(d,C.by,x.w).w,r=w.d,q=t.w,p=x.p,o=A.M(A.a([new A.dK(new B.d65(d),"Voltar",v),A.a0(new K.oW(t.b+" em \xe1udio",t.c,t.x,q,v),1)],p),C.j,v,C.d,C.e,0,v,v),n=w.gaes(),m=t.f,l=m===0,k=l?0:w.gaes()/m
l=l?0:C.l.ac(w.gaes()*100/m)
return A.by(v,C.M,new A.aN(C.V,v,C.a0,C.t,A.a([O.nK(v,C.t,r,C.D,C.bC,v,v,!1,v,v,C.A,A.a([new O.da(new A.B(new A.O(8,s.r.b+8,16,0),o,v),v),new O.da(new A.B(C.eh,new A3.ya(""+n+" de "+m+" conclu\xeddas nesta categoria",k,q,l,v,v,v,new A.z("sumulas-audio-lista-progresso-"+t.a,x.O),v),v),v),new O.da(new A.B(U.D2,A2.vw(D.ffv,v,w.e,q,u,w.f,w.gak5(),v),v),v),new O.da(new A.B(U.D2,new A5.HT(w.as.b,q,new B.d66(w),I.a90,"sumulas-audio-ordenar",v),v),v),w.bOs()],p)),Y.GY("sumulas-audio-lista",q,180,new B.d67(w),v,u,r),Am.a5d(D.f81,q,24,r)],p),v),v,v,v)},
bOs(){var w,v,u,t=this,s=null
if(t.x)return D.dPs
if(t.z)return Z.Qn(A.aS(A.x(A.a([C.E8,C.y,D.emP,C.aa,A.ct(C.cQ,s,new B.d61(t),s)],x.p),C.j,s,C.d,C.H,0,C.i),s,s,s),!1)
w=t.r
if(t.as===I.ze){v=A.a_(w).i("R<1>")
w=A.G(new A.R(w,t.gbnx(),v),v.i("K.E"))}v=w.length
if(v===0)return Z.Qn(A.aS(A.d(t.as===I.ze?"Nenhum favorito ainda. Toque no cora\xe7\xe3o de uma s\xfamula para ela aparecer aqui.":"Nenhuma s\xfamula encontrada.",s,s,s,s,s,C.bN,C.I,s,s),s,s,s),!1)
u=t.y?1:0
return new A.iq(F.ul,A9.JG(new B.d62(t,w),v+u,s,new B.d63()),s)}}
B.Tc.prototype={
K(){return new B.aTN(new A.cj(C.aW,$.ay()))},
gaq(){return this.d}}
B.aTN.prototype={
p(){var w=this.d
w.a1$=$.ay()
w.Y$=0
this.a5()},
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=B.e8u(C.b.q(n.e)),k=n.a
if(l.length===0)w=k.w
else{k=k.w
v=A.a_(k).i("R<1>")
w=A.G(new A.R(k,new B.cI6(l),v),v.i("K.E"))}k=n.a
v=k.c
u=x.O
t=x.p
k=A.a([new A.dK(new B.cI7(d),"Voltar",new A.z("voltar-tela-atalho-"+v,u)),C.W,A.ak(k.f,k.r,m,m,m,28),C.ah,A.a0(A.d(k.d,m,1,C.w,m,m,Ab.pv,m,m,m),1)],t)
s=n.a.w.length
if(s!==0)k.push(A.d(""+w.length+" de "+s,m,m,m,m,m,F.U8,m,m,m))
k=A.M(k,C.j,m,C.d,C.e,0,m,m)
s=n.a
r=A.d(s.e,m,m,m,m,m,Ac.Ai,m,m,m)
q=s.d
p=s.r
p=A2.vw(new A.z("busca-tela-atalho-"+s.c,u),m,n.d,p,"Buscar em "+q,m,new B.cI8(n),m)
o=w.length
if(o===0){if(s.w.length===0){s=s.x
if(s.length===0)s="Nada aqui ainda."}else s='Nada encontrado para "'+C.b.q(n.e)+'" em '+q+". Limpe a busca para ver tudo."
s=new A.B(P.y4,A.d(s,m,m,m,m,m,Aq.Ii,C.I,m,m),m)}else s=A.jm(!0,m,m,new B.cI9(n,w),o,m,m,m,P.y3,m,m,C.A)
return A.by(m,C.M,A.cg(!0,A.aS(new A.b7(C.iV,A.x(A.a([new A.B(P.um,k,m),new A.B(P.uo,r,m),new A.B(P.un,p,m),A.a0(s,1)],t),C.n,m,C.d,C.e,0,C.i),m),m,m,m),C.X,!0),m,m,new A.z("tela-atalho-aprenda-audio-"+v,u))}}
var z=a.updateTypes(["C(aW<c,fr>)","~()","~(c)","C(tw)","C(fr)","C(ry)","Aw<L<tw>>(D)","m(D,fH<L<tw>>)","~(kN)","p(p,fr)","p(p,ry)","p(aW<c,fr>,aW<c,fr>)","Tq(D)","Tc(D)","C(eC)","tw(U<c,@>)"])
B.dB5.prototype={
$1(d){var w,v,u,t
if(x.j.b(d)){w=A.a([],x.s)
for(v=J.aj(d);v.t();){u=v.gC(v)
t=u==null?null:C.b.q(J.a3(u))
w.push(t==null?"":t)}}else w=C.r
return w},
$S:350}
B.dpg.prototype={
$0(){var w=this.a
w.z=this.b
w.Q=this.c},
$S:0}
B.dp8.prototype={
$0(){var w,v,u,t,s,r,q=this,p=q.b
p.Q=q.a.a
w=q.c
v=J.w(p.gjK(),w.gf9())
u=A.ca(p.gjK(),x.N,x.T)
w=w.gf9()
t=v==null
s=t?null:v.a
if(s==null)s=0
r=t?null:v.b
t=t?null:v.d
if(t==null)t=0
u.m(0,w,new H.fr(s,r===!0,!q.d,t))
p.z=u},
$S:0}
B.dpf.prototype={
$0(){var w=this,v=w.a,u=A.ca(v.gjK(),x.N,x.T),t=w.e,s=t==null,r=s?null:t.c
t=s?null:t.d
if(t==null)t=0
u.m(0,w.b,new H.fr(w.c,w.d,r===!0,t))
return v.z=u},
$S:0}
B.dpb.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.dpc.prototype={
$0(){var w=this.a
w.x=D.Pw
w.y=!1},
$S:0}
B.dpd.prototype={
$0(){return this.a.y=!0},
$S:0}
B.dpe.prototype={
$0(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$$0=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
m=$.b1().b
m===$&&A.f()
q=m.a0("sumulas").aD(0,y.a).r7("audio_url","is",null).Vq("audio_url","")
m=r.b
l=C.b.q(m)
k=A.V("[%(),*]",!0,!1,!1,!1)
p=C.b.q(A.a7(l,k," "))
o=A.b9(p,null)
q=o!=null?q.jT("numero.eq."+A.n(o)+",numero_proposta.eq."+A.n(o)):q.jT("enunciado.ilike.%"+A.n(p)+"%,ramo.ilike.%"+A.n(p)+"%,tribunal.ilike.%"+A.n(p)+"%")
w=7
return A.b(J.dNg(q,"peso_cobranca",!1).bD(30).aL(0,C.bj),$async$$0)
case 7:n=e
l=r.a
if(l.c==null||l.r!==m){w=1
break}l.l(new B.dp9(l,n))
t=2
w=6
break
case 4:t=3
i=s.pop()
m=r.a
if(m.c!=null&&m.r===r.b)m.l(new B.dpa(m))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$0,v)},
$S:3}
B.dp9.prototype={
$0(){var w,v,u,t,s,r=this.a,q=A.a([],x.A)
for(v=J.aj(this.b),u=x.f,t=x.N,s=x.z;v.t();){w=v.gC(v)
J.bi(q,B.cDe(A.bT(u.a(w),t,s)))}r.x=q
r.y=!1},
$S:0}
B.dpa.prototype={
$0(){var w=this.a
w.x=D.Pw
w.y=!1},
$S:0}
B.dpi.prototype={
$1(d){var w=this.a
return w.length===0||C.b.k(d.b.toLowerCase(),w)||C.b.k(d.c.toLowerCase(),w)},
$S:z+5}
B.dpk.prototype={
$0(){return this.a.o6("alta")},
$S:0}
B.dpl.prototype={
$0(){return this.a.o6("favoritos")},
$S:0}
B.dpm.prototype={
$0(){return this.a.o6("recentes")},
$S:0}
B.dpj.prototype={
$0(){return this.a.o6("desempenho")},
$S:0}
B.dpo.prototype={
$0(){return this.a.Sf(this.b)},
$S:0}
B.dpn.prototype={
$0(){return this.a.bPW(this.b)},
$S:0}
B.dpp.prototype={
$0(){return this.a.Ng(this.b)},
$S:0}
B.dpq.prototype={
$0(){var w=this.a
return X.zx(w.f,w.e)},
$S:0}
B.dph.prototype={
$1(d){var w
if(d.b.b){w=B.apP(d.a)
w=w==null?null:w.a
w=w===this.a.a}else w=!1
return w},
$S:z+0}
B.dp7.prototype={
$1(d){var w=this.a,v=this.b
return A.rN(new B.dp6(w,v,d),w.Zy(v),x.G)},
$S:z+6}
B.dp6.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=this,m=null
if(e.a!==C.n6)return A.t(m,A.x(A.a([A.d(n.b.b+" em \xe1udio",m,m,m,m,m,Ae.lA,m,m,m),C.ak,D.eh_,C.L,D.b7n],x.p),C.ax,m,C.d,C.H,0,C.i),C.h,m,m,A1.wU,m,m,m,m,D.a0A,m,m,m)
if(e.c!=null||e.b==null)return A.t(m,A.x(A.a([D.elZ,C.aa,A.ct(Ag.AB,m,new B.dp4(n.c),m)],x.p),C.j,m,C.d,C.H,0,C.i),C.h,m,m,A1.wU,m,m,m,m,D.a0A,m,m,m)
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
v.push(new R.kN(r,q,p,s))}return new R.vN(n.b.b+" em \xe1udio","sumulas",v,new B.dp5(n.a,n.c,w),m)},
$S:z+7}
B.dp4.prototype={
$0(){return A.ad(this.a,!1).bY()},
$S:0}
B.dp5.prototype={
$1(d){A.ad(this.b,!1).bY()
this.a.Jo(J.dX6(this.c,new B.dp3(d)).gf9(),!1)},
$S:z+8}
B.dp3.prototype={
$1(d){return d.gf9()===this.a.b},
$S:z+3}
B.doS.prototype={
$1(d){return d.b},
$S:z+4}
B.doT.prototype={
$1(d){return!d.b&&d.a>0},
$S:z+4}
B.doU.prototype={
$2(d,e){return d+e.d},
$S:z+9}
B.doW.prototype={
$2(d,e){return d+e.f},
$S:z+10}
B.doX.prototype={
$0(){return this.a.o6("recentes")},
$S:0}
B.doY.prototype={
$0(){return this.a.Ng(this.b)},
$S:0}
B.doZ.prototype={
$1(d){return d.b.c},
$S:z+0}
B.dp_.prototype={
$0(){return this.a.aku(this.b.a)},
$S:0}
B.dp0.prototype={
$1(d){return d.b.d>0},
$S:z+0}
B.dp1.prototype={
$2(d,e){return C.m.ab(e.b.d,d.b.d)},
$S:z+11}
B.dp2.prototype={
$0(){return this.a.aku(this.b.a)},
$S:0}
B.doV.prototype={
$0(){return this.a.aku(A.n(J.w(this.b,"chave")))},
$S:0}
B.chH.prototype={
$0(){return A.ad(this.b,!1).ai(A.bk(new B.chF(this.a),null,x.z))},
$S:0}
B.chF.prototype={
$1(d){return new B.Tq(this.a.c,null)},
$S:z+12}
B.d5Z.prototype={
$1(d){var w
if(d.b.b){w=B.apP(d.a)
w=w==null?null:w.a
w=w===this.a.a.c.a}else w=!1
return w},
$S:z+0}
B.d5U.prototype={
$0(){var w,v,u=this.a,t=this.b
u.ay=t
w=A.cm(this.c,x.N)
for(t=J.dl(t),t=t.gS(t);t.t();){v=t.gC(t)
if(v.b.c)w.E(0,v.a)}u.at=w},
$S:0}
B.d5T.prototype={
$0(){var w,v=this,u=v.a,t=A.ca(u.gjK(),x.N,x.T),s=v.c,r=v.d,q=r==null,p=q?null:r.b
p=p===!0||s>=95
w=q?null:r.c
r=q?null:r.d
if(r==null)r=0
t.m(0,v.b,new H.fr(s,p,w===!0,r))
return u.ay=t},
$S:0}
B.d5R.prototype={
$0(){var w,v,u,t,s,r,q=this,p=q.b
p.at=q.a.a
w=q.c
v=J.w(p.gjK(),w.gf9())
u=A.ca(p.gjK(),x.N,x.T)
w=w.gf9()
t=v==null
s=t?null:v.a
if(s==null)s=0
r=t?null:v.b
t=t?null:v.d
if(t==null)t=0
u.m(0,w,new H.fr(s,r===!0,!q.d,t))
p.ay=u},
$S:0}
B.d64.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.d5V.prototype={
$0(){var w=this.a
w.x=!0
w.Q=w.z=!1
C.c.a6(w.r)},
$S:0}
B.d5W.prototype={
$0(){return this.a.y=!0},
$S:0}
B.d5X.prototype={
$0(){var w=this.a,v=this.b
C.c.v(w.r,v)
w.Q=v.length<50
w.y=w.x=!1},
$S:0}
B.d5Y.prototype={
$0(){var w=this.a
w.z=w.r.length===0
w.y=w.x=!1},
$S:0}
B.d5S.prototype={
$0(){var w=this.a
w.w=this.b
w.z_(!0)},
$S:0}
B.d5Q.prototype={
$1(d){var w,v=this,u=null,t=v.b,s=x.p,r=A.a([A.aS(A.t(u,u,C.h,u,u,new A.u(Ak.ev,u,u,A.r(999),u,u,C.k),u,5,u,u,u,u,u,44),u,u,u),C.L,A.d(t.a,u,u,u,u,u,A8.nP,u,u,u)],s),q=t.d
if(q.length!==0)C.c.v(r,A.a([C.ad,A.d(q,u,u,u,u,u,A.af(u,u,v.a.a.c.w,u,u,u,u,u,u,u,u,12.5,u,u,C.K,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)],s))
r.push(C.y)
r.push(new A.bP(1,C.ao,A.dE(A.d(t.b,u,u,u,u,u,F.TQ,u,u,u),u,C.D,u,u,u,u,!1,C.A),u))
q=t.x.length===0
if(q)w=t.e==="vinculante"&&t.f===14
else w=!0
if(w){w=v.a
C.c.v(r,A.a([V.bQ,Aj.d1(I.a3v,D.f6M,D.emw,new B.d5P(w,t,d),A.bU(w.a.c.w,u,u,u,u,u,u,Ar.w4,u,u,new A.bf(A.r(14),C.z),u,u,u))],s))}if(q)t=!(t.e==="vinculante"&&t.f===14)
else t=!1
if(t){t=v.a
q=t.a.c.w.j(0.14)
w=A.r(14)
C.c.v(r,A.a([V.bQ,A.t(u,A.M(A.a([A.ak(C.cV,t.a.c.w,u,u,u,20),C.ah,D.b8U],s),C.j,u,C.d,C.e,0,u,u),C.h,u,u,new A.u(q,u,u,w,u,u,C.k),u,u,u,u,C.hz,u,u,u)],s))}return A.cg(!0,new A.B(F.Mt,A.x(r,C.n,u,C.d,C.H,0,C.i),u),C.X,!0)},
$S:45}
B.d5P.prototype={
$0(){var w=0,v=A.l(x.H),u=this,t,s,r,q,p,o,n,m,l,k,j,i
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:l=u.b
k=l.e==="vinculante"&&l.f===14
j=u.c
i=A.ad(j,!0).c
i.toString
A.ad(j,!1).bY()
H.j8("sumulas",l.gf9(),!0,null,null,null)
j=$.cF()
t=l.gf9()
s=u.a.a.c
r=l.x
r=r.length!==0?r:y.e
q=l.z
if(!(q.length!==0))q=k?D.c8p:C.f9
p=l.Q
if(!p.gby(p))p=k?D.cUs:C.eW
o=l.as
o=o.length!==0?o:l.b
n=A.a([],x.s)
m=C.b.q(l.d)
if(m.length!==0)n.push(m)
m=C.b.q(l.c)
if(m.length!==0)n.push(m)
j.ly(A.a([S.qn(null,null,null,s.w,T.fp,l.at,C.c.a3(n," \xb7 "),!1,l.b,"S\xfamula",Q.oU,"sumula-audio-"+t,!0,null,null,null,"Audioaula \xb7 "+s.b,p,l.a,q,o,r)],x.I))
w=i.e!=null?2:3
break
case 2:w=4
return A.b(A.wY(i,null,null,null),$async$$0)
case 4:case 3:return A.j(null,v)}})
return A.k($async$$0,v)},
$S:3}
B.d65.prototype={
$0(){return A.ad(this.a,!1).dc()},
$S:0}
B.d66.prototype={
$1(d){return this.a.bC0(A.av3(I.a8u,d))},
$S:2}
B.d67.prototype={
$0(){var w=this.a
return X.zx(w.d,w.f)},
$S:0}
B.d61.prototype={
$0(){return this.a.z_(!0)},
$S:0}
B.d63.prototype={
$2(d,e){return C.Z},
$S:11}
B.d62.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=this.b
if(e>=l.length)return I.a15
w=l[e]
l=this.a
v=J.w(l.gjK(),w.gf9())
u=A.a([],x.s)
t=w.d
if(t.length!==0)u.push(t)
u.push(E.b_j(w.ax).a)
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
return K.ot(new A.z("sumulas-audio-favorito-"+w.gf9(),n),new A.z("sumulas-audio-item-"+o,n),q===!0,s.w,r,p,m,new B.d6_(l,w),new B.d60(l,w),t,m,u,w.a,m)},
$S:260}
B.d6_.prototype={
$0(){return this.a.Se(this.b)},
$S:0}
B.d60.prototype={
$0(){var w=this.b,v=this.a
return w.x.length===0?v.bOo(w):v.a43(w)},
$S:0}
B.dwd.prototype={
$1(d){var w=this
return new B.Tc(w.a,w.b,w.c,w.d,w.e,w.f,w.r,null)},
$S:z+13}
B.cI6.prototype={
$1(d){return C.b.k(B.e8u(d.a+" "+d.b),this.a)},
$S:z+14}
B.cI7.prototype={
$0(){return A.ad(this.a,!1).dc()},
$S:0}
B.cI8.prototype={
$1(d){var w=this.a
return w.l(new B.cHZ(w,d))},
$S:2}
B.cHZ.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.cI9.prototype={
$2(d,e){var w,v,u,t=null,s=this.b[e],r=s.d
if(r==null)r=this.a.a.r
w=s.e==null
v=w?C.b9:W.i3
u=w?t:new B.cHY(d,s)
return new A.B(C.bU,K.ot(t,t,!1,r,!w,t,s.c,t,u,t,t,s.b,s.a,v),t)},
$S:80}
B.cHY.prototype={
$0(){A.ad(this.a,!1).bY()
this.b.e.$0()},
$S:0};(function installTearOffs(){var w=a._static_1,v=a._instance_0u,u=a._instance_1u
w(B,"eRA","ezQ",15)
var t
v(t=B.an1.prototype,"gavS","bcg",1)
u(t,"gak5","ak6",2)
u(t=B.amv.prototype,"gbnx","afa",3)
v(t,"gavN","bcd",1)
v(t,"gbOp","bOq",1)
u(t,"gak5","ak6",2)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.Q,[B.ry,B.tw])
w(A.bV,[B.dB5,B.dpi,B.dph,B.dp7,B.dp5,B.dp3,B.doS,B.doT,B.doZ,B.dp0,B.chF,B.d5Z,B.d5Q,B.d66,B.dwd,B.cI6,B.cI8])
w(A.Y,[B.KV,B.Tq,B.Tc])
w(A.a6,[B.an1,B.amv,B.aTN])
w(A.ci,[B.dpg,B.dp8,B.dpf,B.dpb,B.dpc,B.dpd,B.dpe,B.dp9,B.dpa,B.dpk,B.dpl,B.dpm,B.dpj,B.dpo,B.dpn,B.dpp,B.dpq,B.dp4,B.doX,B.doY,B.dp_,B.dp2,B.doV,B.chH,B.d5U,B.d5T,B.d5R,B.d64,B.d5V,B.d5W,B.d5X,B.d5Y,B.d5S,B.d5P,B.d65,B.d67,B.d61,B.d6_,B.d60,B.cI7,B.cHZ,B.cHY])
w(A.cI,[B.dp6,B.doU,B.doW,B.dp1,B.d63,B.d62,B.cI9])
v(B.aML,A.Z)})()
A.bE(b.typeUniverse,JSON.parse('{"Tq":{"Y":[],"m":[]},"Tc":{"Y":[],"m":[]},"KV":{"Y":[],"m":[]},"an1":{"a6":["KV"]},"aML":{"Z":[],"m":[]},"amv":{"a6":["Tq"]},"aTN":{"a6":["Tc"]}}'))
var y={e:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/sumulas/sv-14-droll-barge.mp3",a:"tribunal,tipo,numero,numero_proposta,enunciado,situacao,ramo,audio_url,audio_duracao_segundos,peso_cobranca,audio_transcricao,audio_roteiro,audio_ideia_central,audio_resumo_cornell,audio_formula,audio_termos"}
var x=(function rtii(){var w=A.J
return{c:w("fh<E?>"),I:w("q<iL>"),t:w("q<S>"),n:w("q<kN>"),Y:w("q<eC>"),E:w("q<L<c>>"),F:w("q<fO>"),s:w("q<c>"),R:w("q<i1>"),p:w("q<m>"),A:w("q<tw>"),G:w("L<tw>"),j:w("L<@>"),P:w("U<c,@>"),f:w("U<@,@>"),w:w("d4"),T:w("fr"),N:w("c"),D:w("oS"),O:w("z<c>"),u:w("R<ry>"),q:w("fl"),z:w("@"),S:w("p"),v:w("p?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.a0A=new A.O(20,28,20,40)
D.fay=new A.z("sumulas-busca-esqueleto",x.O)
D.b7k=new K.ql(8,D.fay)
D.feR=new A.z("sumulas-folha-esqueleto",x.O)
D.b7n=new K.ql(5,D.feR)
D.ebX=new A.F("Audioaula desta s\xfamula em produ\xe7\xe3o. Ela aparece aqui assim que o \xe1udio ficar pronto.",null,A6.axA,null,null,null,null,null,null,null,null)
D.b8U=new A.aO(1,C.Q,D.ebX,null)
D.bsp=new A.a4(A4.a2D,null,C.a2,null,null,null)
D.bdG=new E.S(0,0,1.08,"A \xc1gora apresenta.",G.c2,null)
D.bbF=new E.S(0,1.08,5.8,"O inqu\xe9rito sigiloso que n\xe3o pode esconder a prova da defesa.",G.b2,null)
D.bek=new E.S(0,6.1,9.1,"S\xfamula Vinculante quatorze do Supremo Tribunal Federal.",G.c2,null)
D.bcD=new E.S(1,9.88,10.66,"Imagine a cena.",G.b2,null)
D.biG=new E.S(1,11.06,14.7,"O advogado chega \xe0 delegacia para defender o cliente investigado.",F.u,null)
D.bki=new E.S(1,15.14,16.5,"Ele pede para ver o inqu\xe9rito.",F.u,null)
D.bcz=new E.S(1,16.96,18.18,"A resposta vem seca.",F.u,null)
D.blH=new E.S(1,18.66,19.82,"Est\xe1 em sigilo, doutor.",F.u,null)
D.bb4=new E.S(1,20.2,21.16,"N\xe3o pode ver nada.",F.u,null)
D.bl4=new E.S(1,21.9,25.46,"Essa frase, dita assim, de forma gen\xe9rica, est\xe1 errada.",F.u,null)
D.bdH=new E.S(1,25.72,30.58,"E \xe9 exatamente esse erro que a S\xfamula Vinculante quatorze corrige.",F.u,null)
D.bhP=new E.S(2,31.22,32.72,"Primeiro, o texto oficial.",G.b2,null)
D.bbW=new E.S(2,33.54,50.54,"\xc9 direito do defensor, no interesse do representado, ter acesso amplo aos elementos de prova que, j\xe1 documentados em procedimento investigat\xf3rio realizado por \xf3rg\xe3o com compet\xeancia de pol\xedcia judici\xe1ria, digam respeito ao exerc\xedcio do direito de defesa.",A_.j7,null)
D.bjW=new E.S(2,51.24,54.56,"Guarde tr\xeas palavras, porque a prova mora nelas.",F.u,null)
D.bfw=new E.S(2,55,55.64,"Defensor.",G.ew,null)
D.bgB=new E.S(2,56.2,57.48,"J\xe1 documentados.",G.ew,null)
D.bbP=new E.S(2,57.86,58.56,"Defesa.",G.ew,null)
D.bmu=new E.S(3,59.22,61.26,"Segundo, o que a s\xfamula protege.",G.b2,null)
D.bgl=new E.S(3,61.86,65.44,"Ela protege o direito de defesa de verdade, n\xe3o no papel.",F.u,null)
D.bc0=new E.S(3,66.04,67.84,"Ningu\xe9m se defende no escuro.",F.u,null)
D.bfi=new E.S(3,68.34,83.92,"Se a pol\xedcia j\xe1 ouviu testemunha, j\xe1 juntou laudo, j\xe1 documentou uma prova contra o investigado, o defensor precisa conhecer esse material para orientar o cliente, pedir dilig\xeancia, impugnar ilegalidade e preparar a estrat\xe9gia.",F.u,null)
D.bkh=new E.S(3,84.38,89.32,"Sem acesso, a ampla defesa vira frase bonita na Constitui\xe7\xe3o.",F.u,null)
D.bfY=new E.S(4,90,92.46,"Terceiro, o ponto que mais cai em prova.",G.b2,null)
D.bcr=new E.S(4,93.16,94.28,"J\xe1 documentados.",F.u,null)
D.bgO=new E.S(4,94.78,97.82,"A s\xfamula n\xe3o entrega o futuro da investiga\xe7\xe3o.",F.u,null)
D.bf8=new E.S(4,98.38,107.22,"Dilig\xeancia em andamento, ainda n\xe3o documentada, pode continuar sigilosa quando revelar comprometeria a efici\xeancia da apura\xe7\xe3o.",F.u,null)
D.bis=new E.S(4,107.72,107.98,"Exemplo simples.",F.u,null)
D.bgV=new E.S(4,108.28,111,"A intercepta\xe7\xe3o autorizada ainda est\xe1 acontecendo.",F.u,null)
D.bil=new E.S(4,111.48,114.1,"A defesa n\xe3o tem direito de acompanhar ao vivo.",F.u,null)
D.bd2=new E.S(4,114.62,120.82,"Mas, depois que o resultado entra nos autos e vira elemento documentado, o acesso passa a ser a regra.",F.u,null)
D.bbh=new E.S(5,121.54,124.7,"Quarto, sigilo n\xe3o \xe9 senha para negar tudo.",G.b2,null)
D.biD=new E.S(5,125.28,132.16,"O inqu\xe9rito pode ser sigiloso para o p\xfablico e, mesmo assim, aberto ao defensor na parte j\xe1 documentada.",F.u,null)
D.bjC=new E.S(5,132.16,137,"Sigilo protege a investiga\xe7\xe3o de terceiros e das dilig\xeancias futuras.",F.u,null)
D.bir=new E.S(5,137.38,142.18,"N\xe3o transforma prova j\xe1 juntada em segredo contra o pr\xf3prio investigado.",F.u,null)
D.bkW=new E.S(5,142.68,148.42,"Na quest\xe3o de prova, desconfie de alternativa que diz sigilo, logo acesso negado.",F.u,null)
D.bds=new E.S(5,148.9,150.4,"Quase sempre \xe9 pegadinha.",F.u,null)
D.bf2=new E.S(6,151.1,153.76,"Quinto, o Estatuto da OAB anda junto.",G.b2,null)
D.bgF=new E.S(6,154.36,167.5,"O artigo s\xe9timo, inciso quatorze, garante ao advogado examinar autos de flagrante e de investiga\xe7\xf5es de qualquer natureza, findos ou em andamento, podendo copiar pe\xe7as e tomar apontamentos.",F.u,null)
D.bgD=new E.S(6,168.1,172.96,"Se os autos est\xe3o sujeitos a sigilo, o par\xe1grafo dez exige procura\xe7\xe3o.",F.u,null)
D.bl_=new E.S(6,173.36,183.64,"E o par\xe1grafo onze permite delimitar s\xf3 os elementos ligados a dilig\xeancias em andamento e ainda n\xe3o documentados, quando houver risco para a apura\xe7\xe3o.",F.u,null)
D.bcq=new E.S(6,184.14,185.22,"Perceba a harmonia.",F.u,null)
D.bjs=new E.S(6,185.22,190.12,"A lei e a s\xfamula dizem a mesma coisa, com a mesma fronteira.",F.u,null)
D.bia=new E.S(7,191.4,192.22,"Sexto, exemplo de prova.",G.b2,null)
D.bcS=new E.S(7,192.9,202.18,"Delegado nega ao advogado, com procura\xe7\xe3o, c\xf3pia de depoimentos e laudos j\xe1 juntados ao inqu\xe9rito sigiloso, alegando apenas o sigilo.",F.u,null)
D.bl8=new E.S(7,202.8,205.14,"Isso viola a S\xfamula Vinculante quatorze.",F.u,null)
D.blU=new E.S(7,205.9,206.96,"Agora troque o fato.",F.u,null)
D.bif=new E.S(7,207.54,213.26,"O advogado quer saber qual ser\xe1 a pr\xf3xima busca e apreens\xe3o, ainda n\xe3o realizada.",F.u,null)
D.bcI=new E.S(7,213.26,220,"A\xed a negativa \xe9 leg\xedtima, porque n\xe3o existe elemento j\xe1 documentado, existe dilig\xeancia futura.",F.u,null)
D.bk1=new E.S(8,220.72,223.06,"S\xe9timo, e se negarem mesmo assim.",G.b2,null)
D.bh0=new E.S(8,223.64,232.02,"A defesa pode buscar o juiz competente e, contra ato que contrarie s\xfamula vinculante, cabe reclama\xe7\xe3o ao Supremo Tribunal Federal.",F.u,null)
D.beg=new E.S(8,232.52,244.4,"Negar acesso com inten\xe7\xe3o de prejudicar a defesa ainda pode gerar responsabiliza\xe7\xe3o por abuso de autoridade, nos termos do Estatuto da OAB e da Lei de Abuso de Autoridade.",F.u,null)
D.bht=new E.S(8,245.08,249.78,"Em prova, a via cl\xe1ssica cobrada \xe9 a reclama\xe7\xe3o constitucional.",F.u,null)
D.blr=new E.S(9,250.42,253.02,"Para fechar, a frase que resolve a quest\xe3o.",G.b2,null)
D.beH=new E.S(9,253.8,256.56,"Prova j\xe1 documentada, defesa enxerga.",F.u,null)
D.beF=new E.S(9,257.08,261.54,"Dilig\xeancia em andamento e n\xe3o documentada, sigilo pode proteger.",G.c2,null)
D.bdb=new E.S(9,262.04,262.66,"Repita comigo.",G.c2,null)
D.bdv=new E.S(9,263.28,265.46,"Documentou, abriu para a defesa.",G.c2,null)
D.bgq=new E.S(9,266.02,269.2,"N\xe3o documentou e est\xe1 em andamento, pode delimitar.",F.u,null)
D.blI=new E.S(9,269.2,281.72,"Essa \xe9 a S\xfamula Vinculante quatorze, uma das mais cobradas em OAB e concursos, porque junta Constitui\xe7\xe3o, processo penal e prerrogativa da advocacia numa regra s\xf3.",F.u,null)
D.c8p=w([D.bdG,D.bbF,D.bek,D.bcD,D.biG,D.bki,D.bcz,D.blH,D.bb4,D.bl4,D.bdH,D.bhP,D.bbW,D.bjW,D.bfw,D.bgB,D.bbP,D.bmu,D.bgl,D.bc0,D.bfi,D.bkh,D.bfY,D.bcr,D.bgO,D.bf8,D.bis,D.bgV,D.bil,D.bd2,D.bbh,D.biD,D.bjC,D.bir,D.bkW,D.bds,D.bf2,D.bgF,D.bgD,D.bl_,D.bcq,D.bjs,D.bia,D.bcS,D.bl8,D.blU,D.bif,D.bcI,D.bk1,D.bh0,D.beg,D.bht,D.blr,D.beH,D.beF,D.bdb,D.bdv,D.bgq,D.blI],x.t)
D.aQ6=new B.ry("vinculantes","Vinculantes","As que obrigam todo o Judici\xe1rio e a Administra\xe7\xe3o","STF",N.afe,64,3,C.o,C.ej)
D.aQ5=new B.ry("stf","STF","Supremo Tribunal Federal, mat\xe9ria constitucional","STF",N.mm,736,2,C.am,C.e6)
D.aQ7=new B.ry("stj","STJ","Superior Tribunal de Justi\xe7a, lei federal","STJ",N.mm,676,2,C.bb,C.c0)
D.aQ4=new B.ry("tst","TST","Tribunal Superior do Trabalho","TST",N.mm,463,1,C.eR,C.i0)
D.aQ9=new B.ry("tse","TSE","Tribunal Superior Eleitoral","TSE",N.mm,73,1,C.jv,C.no)
D.aQ8=new B.ry("stm","STM","Superior Tribunal Militar","STM",N.mm,18,1,C.xl,C.NX)
D.EK=w([D.aQ6,D.aQ5,D.aQ7,D.aQ4,D.aQ9,D.aQ8],A.J("q<ry>"))
D.Pw=w([],x.A)
D.cfN=w(["Situa\xe7\xe3o","Defesa acessa?"],x.s)
D.cAZ=w(["Prova j\xe1 documentada nos autos","Sim, acesso amplo"],x.s)
D.cm2=w(["Dilig\xeancia em andamento, n\xe3o documentada","Pode ficar sigilosa"],x.s)
D.c6_=w(["Resultado da dilig\xeancia juntado aos autos","Sim, virou documentado"],x.s)
D.cnx=w([D.cAZ,D.cm2,D.c6_],x.E)
D.dRo=new M.oS("A fronteira da SV 14",D.cfN,D.cnx)
D.c8x=w(["Dispositivo","Regra"],x.s)
D.c94=w(["Inciso XIV","Examinar autos, copiar pe\xe7as e tomar apontamentos"],x.s)
D.ccK=w(["\xa7 10","Autos sigilosos exigem procura\xe7\xe3o"],x.s)
D.cn9=w(["\xa7 11","Delimitar s\xf3 dilig\xeancia em andamento n\xe3o documentada"],x.s)
D.c6d=w([D.c94,D.ccK,D.cn9],x.E)
D.dRp=new M.oS("Estatuto da OAB, art. 7\xba",D.c8x,D.c6d)
D.cP8=w(["Documentou?","Resultado"],x.s)
D.c8B=w(["Documentou","Abriu para a defesa"],x.s)
D.cAG=w(["N\xe3o documentou, em andamento","Pode delimitar"],x.s)
D.cAL=w([D.c8B,D.cAG],x.E)
D.dRn=new M.oS("Para fechar",D.cP8,D.cAL)
D.cUs=new A.dD([4,D.dRo,6,D.dRp,9,D.dRn],A.J("dD<p,oS>"))
D.eb9=new A.F("Nenhuma s\xfamula com \xe1udio com esse nome.",null,Al.wi,C.I,null,null,null,null,null,null,null)
D.deT=new A.B(Ad.ke,D.eb9,null)
D.f8d=new A.z("sumulas-audio-esqueleto-lista",x.O)
D.b7p=new K.ql(8,D.f8d)
D.dPu=new O.da(D.b7p,null)
D.dPs=new A.iq(F.ul,D.dPu,null)
D.ehm=new A.F("S\xfamula n\xe3o encontrada agora.",null,null,null,null,null,null,null,null,null,null)
D.dQ6=new A.ef(D.ehm,null,null,null,null,null,null,null,null,null,null,null,null,C.ac,!1,null,null,null,C.t,null)
D.elu=new A.F("Audioaula desta s\xfamula ainda em produ\xe7\xe3o.",null,null,null,null,null,null,null,null,null,null)
D.dQ9=new A.ef(D.elu,null,null,null,null,null,null,null,null,null,null,null,null,C.ac,!1,null,null,null,C.t,null)
D.ekf=new A.F("N\xe3o foi poss\xedvel abrir esta s\xfamula agora.",null,null,null,null,null,null,null,null,null,null)
D.dQy=new A.ef(D.ekf,null,null,null,null,null,null,null,null,null,null,null,null,C.ac,!1,null,null,null,C.t,null)
D.eh_=new A.F("Carregando as s\xfamulas da categoria\u2026",null,C.bN,null,null,null,null,null,null,null,null)
D.elZ=new A.F("N\xe3o foi poss\xedvel carregar as s\xfamulas agora.",null,Ap.avm,C.I,null,null,null,null,null,null,null)
D.emw=new A.F("Ouvir audioaula",null,Af.Ab,null,null,null,null,null,null,null,null)
D.emP=new A.F("N\xe3o foi poss\xedvel carregar as s\xfamulas.",null,C.bB,null,null,null,null,null,null,null,null)
D.esD=new K.oW("Categorias","Vinculantes primeiro, depois por tribunal",C.cb,C.o,null)
D.esF=new K.oW("S\xfamulas com \xe1udio","Toque para ouvir",C.cV,C.o,null)
D.f6M=new A.z("sumulas-audio-ouvir",x.O)
D.f81=new A.z("voltar-topo-sumulas-audio",x.O)
D.ffv=new A.z("sumulas-audio-busca",x.O)})()};
(a=>{a["07Id9WYuy8TWpfksjkirXPVKa5A="]=a.current})($__dart_deferred_initializers__);