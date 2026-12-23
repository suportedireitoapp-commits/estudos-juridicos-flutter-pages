((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,O,A1,A2,A3,A4,A5,A6,A7,A8,U,B={
qQ(d){var w=d==null?null:C.b.u(J.a7(d))
return w==null?"":w},
eot(d){var w,v,u,t,s,r,q,p,o=null,n=x.f,m=n.b(d)?J.x(d,"frases"):o
if(!x.j.b(m))return C.f0
w=A.a([],x.t)
for(v=J.aj(m);v.q();){u=v.gC(v)
if(n.b(u)){t=J.R(u)
s=t.h(u,"paragrafo")
if(typeof s=="number")s=C.l.a9(s)
else{s=s==null?o:C.b.u(J.a7(s))
s=A.bg(s==null?"":s,o)}if(s==null)s=0
r=A.cc(t.h(u,"inicio"))
if(r==null)r=o
if(r==null)r=0
q=A.cc(t.h(u,"fim"))
if(q==null)q=o
if(q==null)q=0
p=t.h(u,"texto")
p=p==null?o:C.b.u(J.a7(p))
if(p==null)p=""
t=t.h(u,"formato")
t=t==null?o:C.b.u(J.a7(t))
switch(t==null?"":t){case"titulo":t=G.aY
break
case"topico":t=G.ep
break
case"citacao":t=X.iN
break
case"destaque":t=G.bZ
break
default:t=F.t
break}w.push(new E.Q(s,r,q,p,t,o))}}return w},
erD(d){var w,v,u,t,s,r,q=x.f,p=q.b(d)?J.x(d,"tabela"):null
if(!q.b(p))return C.eN
q=J.R(p)
w=q.h(p,"paragrafo")
v=typeof w=="number"?C.l.a9(w):A.bg(B.qQ(w),null)
if(v==null)v=5
u=new B.do2()
w=B.qQ(q.h(p,"titulo"))
t=u.$1(q.h(p,"cabecalho"))
s=A.a([],x.E)
r=x.j
if(r.b(q.h(p,"linhas")))for(q=J.aj(r.a(q.h(p,"linhas")));q.q();)s.push(u.$1(q.gC(q)))
return A.a4([v,new K.oo(w,t,s)],x.S,x.D)},
dFw(d){var w,v,u,t
if(x.j.b(d)){w=A.a([],x.s)
for(v=J.aj(d);v.q();){u=v.gC(v)
t=u==null?null:C.b.u(J.a7(u))
w.push(t==null?"":t)}}else w=C.u
return w},
eoc(d){var w,v,u,t="audio_resumo_cornell",s="audio_formula",r="audio_termos",q="explicacao",p=J.R(d),o=B.qQ(p.h(d,"audio_ideia_central")),n=x.f,m=n.b(p.h(d,t))?A.c5(n.a(p.h(d,t)),x.N,x.z):C.c_,l=n.b(p.h(d,s))?A.c5(n.a(p.h(d,s)),x.N,x.z):C.c_,k=A.a([],x.k),j=x.j
if(j.b(p.h(d,r)))for(p=J.aj(j.a(p.h(d,r)));p.q();){w=p.gC(p)
if(n.b(w)){j=J.R(w)
v=j.h(w,"termo")
v=v==null?null:C.b.u(J.a7(v))
if(v==null)v=""
j=j.h(w,q)
j=j==null?null:C.b.u(J.a7(j))
k.push(new K.hL(v,j==null?"":j))}}u=new K.Ch("",o,"",B.dFw(m.h(0,"perguntas")),B.dFw(m.h(0,"anotacoes")),B.qQ(m.h(0,"sintese")),B.qQ(l.h(0,"frase")),B.qQ(l.h(0,q)),B.dFw(l.h(0,"passos")),k,"","")
return u.gpP()?null:u},
ekO(d){return B.cwl(d)},
cwl(d){var w,v,u,t,s,r,q="audio_transcricao",p=J.R(d),o=B.qQ(p.h(d,"tipo")),n=B.qQ(p.h(d,"tribunal")),m=p.h(d,"numero"),l=typeof m=="number"?C.l.a9(m):A.bg(B.qQ(m),null)
m=p.h(d,"numero_proposta")
w=typeof m=="number"?C.l.a9(m):A.bg(B.qQ(m),null)
switch(o){case"vinculante":m=C.b.u("S\xfamula Vinculante "+A.n(l==null?"":l))
break
case"proposta_vinculante":m=C.b.u("PSV "+A.n(w==null?"":w)+", proposta aprovada")
break
default:m=C.b.u("S\xfamula "+A.n(l==null?"":l)+" do "+n)
break}v=B.qQ(p.h(d,"enunciado"))
u=B.qQ(p.h(d,"situacao"))
t=B.qQ(p.h(d,"ramo"))
s=B.qQ(p.h(d,"audio_url"))
A.cc(p.h(d,"audio_duracao_segundos"))
r=p.h(d,"peso_cobranca")
r=typeof r=="number"?C.l.a9(r):A.bg(B.qQ(r),null)
r=C.m.Z(r==null?1:r,1,3)
return new B.t1(m,v,u,t,o,l,n,w,s,B.eot(p.h(d,q)),B.erD(p.h(d,q)),B.qQ(p.h(d,"audio_roteiro")),B.eoc(d),r)},
dFy(d){var w,v,u,t,s=A.a(d.split("-"),x.s)
if(s.length<3)return d
w=s[0]
v=s[1]
u=C.c.a3(C.c.fn(s,2),"-")
switch(v){case"vinculante":t="S\xfamula Vinculante "+u
break
case"proposta_vinculante":t="PSV "+u+", proposta aprovada"
break
default:t="S\xfamula "+u+" do "+w
break}return t},
aVn(d){var w,v,u=d.split("-")
if(u.length<3)return null
for(w=0;w<6;++w){v=D.E0[w]
if(v.d===u[0]&&C.c.k(v.e,u[1]))return v}return null},
dkq(){var w=0,v=A.l(x.v),u,t=2,s=[],r,q,p
var $async$dkq=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
r=$.bb().b
r===$&&A.f()
w=7
return A.b(r.a1("sumulas").kA(0,C.kJ).wg("audio_url","is",null).Uc("audio_url","").aJ(0,C.bk),$async$dkq)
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
return A.k($async$dkq,v)},
eh2(){return new B.Jy(null)},
r_:function r_(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
do2:function do2(){},
t1:function t1(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
Jy:function Jy(d){this.a=d},
al3:function al3(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.r=""
_.c=_.a=_.ax=_.at=_.as=_.Q=_.z=_.y=_.x=null},
ddf:function ddf(d,e){this.a=d
this.b=e},
dde:function dde(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dda:function dda(d,e){this.a=d
this.b=e},
ddb:function ddb(d){this.a=d},
ddc:function ddc(d){this.a=d},
ddd:function ddd(d,e){this.a=d
this.b=e},
dd8:function dd8(d,e){this.a=d
this.b=e},
dd9:function dd9(d){this.a=d},
ddt:function ddt(d){this.a=d},
ddu:function ddu(d){this.a=d},
ddv:function ddv(d){this.a=d},
ddw:function ddw(d){this.a=d},
ddx:function ddx(d){this.a=d},
ddy:function ddy(d,e){this.a=d
this.b=e},
ddz:function ddz(d,e){this.a=d
this.b=e},
ddA:function ddA(d,e){this.a=d
this.b=e},
ddB:function ddB(d){this.a=d},
ddg:function ddg(d){this.a=d},
dd7:function dd7(d,e){this.a=d
this.b=e},
dd6:function dd6(d,e,f){this.a=d
this.b=e
this.c=f},
dd4:function dd4(d){this.a=d},
dd5:function dd5(d,e,f){this.a=d
this.b=e
this.c=f},
dd3:function dd3(d){this.a=d},
ddh:function ddh(){},
ddi:function ddi(){},
ddj:function ddj(){},
ddl:function ddl(){},
ddm:function ddm(d){this.a=d},
ddn:function ddn(d,e){this.a=d
this.b=e},
ddo:function ddo(){},
ddp:function ddp(d,e){this.a=d
this.b=e},
ddq:function ddq(){},
ddr:function ddr(){},
dds:function dds(d,e){this.a=d
this.b=e},
ddk:function ddk(d,e){this.a=d
this.b=e},
agn:function agn(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
cc3:function cc3(d,e){this.a=d
this.b=e},
cc1:function cc1(d){this.a=d},
RZ:function RZ(d,e){this.c=d
this.a=e},
aky:function aky(d,e,f,g,h,i){var _=this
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
cVY:function cVY(d){this.a=d},
cVT:function cVT(d,e,f){this.a=d
this.b=e
this.c=f},
cVS:function cVS(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cVQ:function cVQ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cW3:function cW3(d,e){this.a=d
this.b=e},
cVU:function cVU(d){this.a=d},
cVV:function cVV(d){this.a=d},
cVW:function cVW(d,e){this.a=d
this.b=e},
cVX:function cVX(d){this.a=d},
cVR:function cVR(d,e){this.a=d
this.b=e},
cVP:function cVP(d,e){this.a=d
this.b=e},
cVO:function cVO(d,e,f){this.a=d
this.b=e
this.c=f},
cW4:function cW4(d){this.a=d},
cW5:function cW5(d){this.a=d},
cW0:function cW0(d){this.a=d},
cW2:function cW2(){},
cW1:function cW1(d,e){this.a=d
this.b=e},
cW_:function cW_(d,e){this.a=d
this.b=e},
cVZ:function cVZ(d,e){this.a=d
this.b=e}},D,K,A9,E,F,Aa,L,Ab,Ac,P,Ad,Ae,Af,Ag,Ah,Ai,M,V,N,W,Aj,Ak,Q,Al,R,Am,G,X,I,An,Ao,Y,Z,Ap,H,A_,Aq,Ar,S,T,As,At,Au,A0
J=c[1]
A=c[0]
C=c[2]
O=c[162]
A1=c[350]
A2=c[856]
A3=c[368]
A4=c[606]
A5=c[598]
A6=c[762]
A7=c[746]
A8=c[755]
U=c[876]
B=a.updateHolder(c[13],B)
D=c[888]
K=c[99]
A9=c[756]
E=c[126]
F=c[747]
Aa=c[102]
L=c[875]
Ab=c[749]
Ac=c[577]
P=c[272]
Ad=c[750]
Ae=c[405]
Af=c[718]
Ag=c[348]
Ah=c[713]
Ai=c[568]
M=c[707]
V=c[191]
N=c[233]
W=c[183]
Aj=c[172]
Ak=c[473]
Q=c[197]
Al=c[242]
R=c[858]
Am=c[284]
G=c[759]
X=c[760]
I=c[174]
An=c[393]
Ao=c[486]
Y=c[343]
Z=c[748]
Ap=c[889]
H=c[196]
A_=c[592]
Aq=c[190]
Ar=c[432]
S=c[222]
T=c[378]
As=c[753]
At=c[472]
Au=c[180]
A0=c[396]
B.r_.prototype={}
B.t1.prototype={
giV(){var w=this,v=w.f
if(v==null)v=w.w
return w.r+"-"+w.e+"-"+A.n(v==null?w.a:v)},
gaQ1(){var w=this.f
return this.e+"-"+A.n(w==null?this.a:w)},
gaTu(){if(this.x.length===0)var w=this.e==="vinculante"&&this.f===14
else w=!0
return w}}
B.Jy.prototype={
M(){var w=null,v=$.aF()
return new B.al3(new A.cR(C.bj,v),A.kf(!0,w,!0,!0,w,w,!1),new A.eF(0,!0,w,w,w,A.a([],x.F),v))}}
B.al3.prototype={
gai8(){var w=this.y
return w==null?this.y=D.Op:w},
gjf(){var w=this.Q
return w==null?this.Q=A.I(x.N,x.T):w},
a0(){var w=this
w.a6()
$.cB().af(0,w.gatT())
w.ax=!0
w.R5()},
R5(){var w=0,v=A.l(x.H),u=this,t
var $async$R5=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=2
return A.b(I.qo("sumulas"),$async$R5)
case 2:t=e
if(u.c!=null)u.l(new B.ddf(u,t))
return A.j(null,v)}})
return A.k($async$R5,v)},
b9h(){var w,v,u,t,s,r,q,p=this,o=null,n=$.cB(),m=n.gf_()
if(m==null||!C.b.S(m.a,"sumula-audio-"))return
w=C.b.aK(m.a,13)
v=n.at
u=v==null?o:C.m.ai(v.a,1000)
if(u==null)u=0
if(u<=0)return
t=C.m.Z(C.l.ab(C.m.ai(n.as.a,1000)/u*100),0,100)
s=J.x(p.gjf(),w)
v=s==null
r=v?o:s.b
q=r===!0||t>=95
if((v?o:s.a)===t){r=(v?o:s.b)!==q
v=r}else v=!0
if(v)if(p.c!=null)p.l(new B.dde(p,w,t,q,s))
p.bGW()},
aGy(d){var w,v,u,t,s=this,r=$.cB(),q=r.gf_()
if(q==null||!C.b.S(q.a,"sumula-audio-"))return
w=C.b.aK(q.a,13)
v=J.x(s.gjf(),w)
if(v==null)return
u=s.at
t=!1
if(!d)if(s.as===w)if(u!=null)if(r.r)if(Math.abs(v.a-u)<5)t=!(v.b&&u<95)
if(t)return
s.as=w
t=v.a
s.at=t
I.ja("sumulas",w,!1,v.b,null,t)},
bGW(){return this.aGy(!1)},
p(){var w,v=this
v.aGy(!0)
w=v.ax
if(w===!0)$.cB().V(0,v.gatT())
w=v.x
if(w!=null)w.T(0)
w=v.d
w.a5$=$.aF()
w.a_$=0
v.e.p()
v.f.p()
v.a7()},
ai7(d){var w,v=this
v.l(new B.dda(v,d))
w=v.x
if(w!=null)w.T(0)
if(C.b.u(d).length<2){v.l(new B.ddb(v))
return}v.l(new B.ddc(v))
v.x=A.cw(C.dS,new B.ddd(v,d))},
Im(d,e){return this.bLs(d,e)},
bLr(d){return this.Im(d,!0)},
bLs(d,e){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o,n
var $async$Im=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:if(!d.gaTu()){w=1
break}if(e)I.ja("sumulas",d.giV(),!0,null,null,null)
s=$.cB()
r=d.giV()
q=d.x
q=q.length!==0?q:y.e
p=d.as
p=p.length!==0?p:d.b
o=A.a([],x.s)
n=C.b.u(d.d)
if(n.length!==0)o.push(n)
n=C.b.u(d.c)
if(n.length!==0)o.push(n)
w=3
return A.b(s.m1(A.a([S.rb(null,null,null,C.o,T.fh,d.at,C.c.a3(o," \xb7 "),!1,d.b,"S\xfamula",R.qQ,"sumula-audio-"+r,null,null,null,"Audioaula \xb7 S\xfamulas",d.Q,d.a,d.z,p,q)],x.I)),$async$Im)
case 3:s=t.c
w=s!=null?4:5
break
case 4:w=6
return A.b(A.Fk(s,null,null,null),$async$Im)
case 6:case 5:case 1:return A.j(u,v)}})
return A.k($async$Im,v)},
A(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i="sumulas-audio",h="Buscar n\xfamero, tema ou tribunal",g=C.b.u(k.r).toLowerCase(),f=x.u,e=A.G(new A.Y(D.E0,new B.ddt(g),f),f.i("M.E"))
f=k.f
w=Aq.Wg(A.a([new A.d5([C.es,"Desempenho",new B.ddu(k),!1]),new A.d5([C.cy,"Favoritos",new B.ddv(k),!1]),new A.d5([C.d0,"Recentes",new B.ddw(k),!1]),new A.d5([C.d1,"Em Alta",new B.ddx(k),!1])],x.R),k.d,k.e,h,"Busca s\xf3 das S\xfamulas, resultado toca play direto",i,C.o,C.xv,"Ou\xe7a cada s\xfamula explicada, da mais importante para a menos cobrada.","assets/images/sumulas-painel.webp",k.gai6(),j,"S\xfamulas","em \xe1udio")
v=x.p
u=A.a([],v)
if(g.length!==0){t=A.a([],v)
s=k.z
if(s===!0)t.push(D.dat)
if(k.gai8().length!==0){s=A.a([D.ayR,C.Y],v)
for(r=k.gai8(),q=r.length,p=x.O,o=0;o<r.length;r.length===q||(0,A.J)(r),++o){n=r[o]
m=new A.ao(16,16)
l=new A.ao(16,16)
C.c.v(s,A.a([new A.fn(A.au(!1,new A.az(l,l,l,l),!0,new A.B(C.bc,new A.aV(C.G,C.d,C.e,C.j,j,C.i,j,0,A.a([D.br7,C.S,new A.aN(1,C.P,A.w(A.a([A.d(n.a,j,j,j,j,j,A0.rP,j,j,j),C.cd,A.d(n.b,j,2,C.v,j,j,Z.pt,j,j,j)],v),C.n,j,C.d,C.e,0,C.i),j)],v),j),j),j,!0,j,j,j,j,new A.F("sumulas-busca-"+n.e+"-"+A.n(n.f),p),j,j,j,j,j,j,new B.ddy(k,n),j,j,j,j,j,j,j),C.O,!1,0,C.w,j,j,j,j,!0,C.h,C.D,new A.az(m,m,m,m),j),C.Y],v))}C.c.v(t,s)}s=k.z
if(s!==!0&&k.gai8().length===0&&e.length===0)t.push(D.dah)
for(s=e.length,o=0;o<e.length;e.length===s||(0,A.J)(e),++o){n=e[o]
C.c.v(t,A.a([new B.agn(n,k.acA(n),new B.ddz(k,n),j),C.Y],v))}C.c.v(u,t)}else for(t=e.length,o=0;o<e.length;e.length===t||(0,A.J)(e),++o){n=e[o]
C.c.v(u,A.a([new B.agn(n,k.acA(n),new B.ddA(k,n),j),C.Y],v))}return A.bP(j,C.R,new A.aO(C.U,j,C.a1,C.r,A.a([A.bv(!0,j,A.a([w,new A.B(A7.Cw,A.w(u,C.j,j,C.d,C.e,0,C.i),j)],v),f,j,F.L_,j,j,C.C,!1),W.FL(i,C.o,320,new B.ddB(k),j,h,f)],v),j),j,j,j)},
acA(d){var w=J.dj(this.gjf())
w=w.er(w,new B.ddg(d))
return w.gD(w)},
Ye(d){return this.bcI(d)},
bcI(d){var w=0,v=A.l(x.G),u,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$Ye=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:i=x.A
h=A.a([],i)
t=x.f,s=x.N,r=x.z,q=d.e,p=q.length===1,o=d.d,n=0
case 3:m=$.bb().b
m===$&&A.f()
l=m.a1("sumulas").aI(0,"tribunal,tipo,numero,numero_proposta,enunciado,situacao,ramo,audio_url").ac("tribunal",o)
if(p)l=l.ac("tipo",C.c.gP(q))
else{m=l.hL(l.hQ("tipo","in.("+l.B1(q)+")"))
l=new A.p7(m.a,m.b,A.it("supabase.postgrest"),l.$ti)}w=5
return A.b(l.pH(0,"numero",!0,!1).pH(0,"numero_proposta",!0,!1).mC(n,n+999).aJ(0,C.hg),$async$Ye)
case 5:k=f
m=A.a([],i)
for(j=J.aj(k);j.q();)m.push(B.cwl(A.c5(t.a(j.gC(j)),s,r)))
C.c.v(h,m)
if(m.length<1000){w=4
break}n+=1000
w=3
break
case 4:u=h
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$Ye,v)},
Fn(d){return this.b6i(d)},
b6i(d){var w=0,v=A.l(x.H),u=this,t
var $async$Fn=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return A.b(A.d6(C.H,null,new B.dd7(u,d),null,t,!0,!0,!0,null,null,!1,!1,x.H),$async$Fn)
case 2:u.R5()
return A.j(null,v)}})
return A.k($async$Fn,v)},
Il(d,e){return this.bLq(d,e)},
aiv(d){return this.Il(d,!0)},
bLq(d,e){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Il=A.h(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:g=A.a(d.split("-"),x.s)
if(g.length<3){w=1
break}q=g[0]
p=g[1]
o=A.bg(C.c.a3(C.c.fn(g,2),"-"),null)
t=4
k=$.bb().b
k===$&&A.f()
n=k.a1("sumulas").aI(0,y.a).ac("tribunal",q).ac("tipo",p)
if(J.z(p,"proposta_vinculante")){k=n
j=o
i=k.ac("numero_proposta",j==null?-1:j)}else{k=n
j=o
i=k.ac("numero",j==null?-1:j)}n=i
w=7
return A.b(n.bR(1).aJ(0,C.bk),$async$Il)
case 7:m=a1
if(r.c==null){w=1
break}if(J.bD(m)){r.c.X(x.q).f.ap(D.dKC)
w=1
break}l=B.cwl(A.c5(J.f6(m),x.N,x.z))
if(!l.gaTu()){r.c.X(x.q).f.ap(D.dKF)
w=1
break}w=8
return A.b(r.Im(l,e),$async$Il)
case 8:t=2
w=6
break
case 4:t=3
f=s.pop()
k=r.c
if(k!=null)k.X(x.q).f.ap(D.dL3)
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Il,v)},
o3(d){return this.bmw(d)},
bmw(a4){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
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
return A.b(B.dkq(),$async$o3)
case 9:s=a6
if(t.c==null){w=1
break}r=J.cm(J.im(t.gjf()),new B.ddh())
q=r.gD(r)
r=J.cm(J.im(t.gjf()),new B.ddi())
p=r.gD(r)
o=J.nN(J.im(t.gjf()),0,new B.ddj())
n=C.c.cq(D.E0,0,new B.ddl())
r=t.c
r.toString
m=s==null?"\xc1udios prontos: contagem indispon\xedvel agora":A.n(s)+" de "+n+" s\xfamulas com audioaula pronta"
l=q===0?"Ou\xe7a uma audioaula at\xe9 95% para concluir a primeira.":"Conclu\xedda \xe9 audioaula ouvida at\xe9 95% ou mais."
l=A.a([new H.eD(m,"O restante entra conforme o \xe1udio for produzido, sem n\xfamero inventado.",C.db,null,null),new H.eD(""+q+" s\xfamulas conclu\xeddas",l,A1.ik,null,null),new H.eD(""+p+" em andamento","Continue pelos Recentes.",Y.eZ,null,new B.ddm(t)),new H.eD(A.n(o)+" aberturas registradas","Plays das audioaulas salvos na sua conta.",C.dv,null,null)],x.Y)
for(k=0;k<6;++k){j=D.E0[k]
l.push(new H.eD(j.b+" \xb7 "+t.acA(j)+" de "+j.f+" conclu\xeddas",j.c,j.x,j.w,new B.ddn(t,j)))}w=10
return A.b(H.jL(r,"sumulas-desempenho",C.o,"Seu avan\xe7o nas S\xfamulas, salvo na sua conta.",C.es,l,"","Desempenho"),$async$o3)
case 10:w=4
break
case 6:r=J.dj(t.gjf())
i=r.er(r,new B.ddo()).bu(0)
r=t.c
r.toString
m=A.a([],x.Y)
for(l=i.length,k=0;k<i.length;i.length===l||(0,A.J)(i),++k){h=i[k]
g=h.a
f=B.dFy(g)
e=h.b
if(e.b)e="Conclu\xedda"
else{e=e.a
e=e>0?""+e+"% ouvido":"Guardada para ouvir"}g=B.aVn(g)
g=g==null?null:g.w
m.push(new H.eD(f,e,Ae.hH,g,new B.ddp(t,h)))}w=11
return A.b(H.jL(r,"sumulas-favoritos",C.o,"S\xfamulas que voc\xea guardou, toque para ouvir.",C.cy,m,"Nenhum favorito ainda. Favorite uma s\xfamula e ela aparece aqui.","Favoritos"),$async$o3)
case 11:w=4
break
case 7:r=J.dj(t.gjf())
d=r.er(r,new B.ddq()).bu(0)
C.c.by(d,new B.ddr())
r=t.c
r.toString
m=A.a([],x.Y)
for(l=A.ce(d,0,A.cS(25,"count",x.S),A.a0(d).c),g=l.$ti,l=new A.b_(l,l.gD(0),g.i("b_<as.E>")),g=g.i("as.E");l.q();){f=l.d
if(f==null)f=g.a(f)
e=f.a
a0=B.dFy(e)
a1=f.b
if(a1.b)a2=" \xb7 conclu\xedda"
else{a2=a1.a
a2=a2>0?" \xb7 "+a2+"% ouvido":""}e=B.aVn(e)
e=e==null?null:e.w
m.push(new H.eD(a0,""+a1.d+" aberturas suas"+a2,Y.eZ,e,new B.dds(t,f)))}w=12
return A.b(H.jL(r,"sumulas-recentes",C.o,"S\xfamulas que voc\xea j\xe1 abriu, toque para continuar.",C.d0,m,"Nada ouvido ainda. Comece por uma categoria.","Recentes"),$async$o3)
case 12:w=4
break
case 8:w=13
return A.b(O.OU("sumulas"),$async$o3)
case 13:a3=a6
r=t.c
if(r==null){w=1
break}m=A.a([],x.Y)
for(l=J.aj(a3);l.q();){g=l.gC(l)
f=J.R(g)
e=B.dFy(A.n(f.h(g,"chave")))
a0=A.n(f.h(g,"aberturas"))
a1=A.n(f.h(g,"pessoas"))
f=B.aVn(A.n(f.h(g,"chave")))
f=f==null?null:f.w
m.push(new H.eD(e,a0+" aberturas \xb7 "+a1+" alunos",C.d1,f,new B.ddk(t,g)))}w=14
return A.b(H.jL(r,"sumulas-em-alta",C.o,"As s\xfamulas mais ouvidas por todos os alunos.",C.d1,m,"Ainda sem s\xfamulas ouvidas registradas. O ranking nasce das ouvidas de verdade.","Em Alta"),$async$o3)
case 14:w=4
break
case 4:case 1:return A.j(u,v)}})
return A.k($async$o3,v)}}
B.agn.prototype={
A(d){var w,v=this,u=null,t=A.p(16),s=v.c,r=s.a,q=x.O,p=A.p(16),o=s.w,n=A.al(s.x,o,u,u,u,26),m=A.d(s.b,u,u,u,u,u,F.RX,u,u,u),l=A.d(s.c,u,u,u,u,u,A4.we,u,u,u),k=s.f,j=""+k,i=x.p
s=A.K(A.a([A.d(j+" s\xfamulas",u,u,u,u,u,A.ad(u,u,o,u,u,u,u,u,u,u,u,12,u,u,C.I,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),C.Q,new E.DC(s.r,u)],i),C.j,u,C.d,C.e,0,u,u)
w=A.p(999)
k=k===0?0:v.d/k
return A.aR(!1,C.D,!0,t,A.au(!1,p,!0,new A.B(C.bc,A.K(A.a([new A.ac(48,48,n,u),C.S,A.Z(A.w(A.a([m,C.aK,l,C.af,s,C.N,A.cF(w,A.eI(C.f.j(0.12),u,u,new A.F("sumulas-audio-progresso-"+r,q),5,u,u,k,new A.fx(o,x.c)),C.V,u),C.af,A.d(""+v.d+" de "+j+" conclu\xeddas",u,u,u,u,u,Af.hZ,u,u,u)],i),C.n,u,C.d,C.e,0,C.i),1),A.aW(u,C.hx,u,u,D.bpo,u,new A.F("sumulas-audio-lista-"+r,q),new B.cc3(v,d),u,u,u,"Lista por peso de cobran\xe7a",u),Ai.iQ],i),C.j,u,C.d,C.e,0,u,u),u),u,!0,u,u,u,u,new A.F("sumulas-audio-categoria-"+r,q),u,u,u,u,u,u,v.e,u,u,u,u,u,u,u),C.h,C.w,0,u,u,u,u,u,C.O)}}
B.RZ.prototype={
M(){var w=null,v=A.a([],x.F),u=$.aF()
return new B.aky(new A.eF(0,!0,w,w,w,v,u),new A.cR(C.bj,u),A.kf(!0,w,!0,!0,w,w,!1),A.a([],x.A),L.PX,A.ay(x.N))}}
B.aky.prototype={
gjf(){var w=this.ay
return w==null?this.ay=A.I(x.N,x.T):w},
adj(d){var w=!0
if(!this.at.k(0,d.giV()))if(!this.at.k(0,d.gaQ1())){w=J.x(this.gjf(),d.giV())
w=w==null?null:w.c
w=w===!0}return w},
gax2(){var w=J.dj(this.gjf())
w=w.er(w,new B.cVY(this))
return w.gD(w)},
a0(){var w=this
w.a6()
w.d.af(0,w.gbJW())
$.cB().af(0,w.gatO())
w.ch=!0
w.Np()
w.yB(!0)},
Np(){var w=0,v=A.l(x.H),u,t=this,s,r
var $async$Np=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=3
return A.b(E.UP("sumulas"),$async$Np)
case 3:s=e
w=4
return A.b(I.qo("sumulas"),$async$Np)
case 4:r=e
if(t.c==null){w=1
break}t.l(new B.cVT(t,r,s))
case 1:return A.j(u,v)}})
return A.k($async$Np,v)},
b9e(){var w,v,u,t,s,r=this,q=$.cB(),p=q.gf_()
if(p==null||!C.b.S(p.a,"sumula-audio-"))return
w=C.b.aK(p.a,13)
v=q.at
u=v==null?null:C.m.ai(v.a,1000)
if(u==null)u=0
if(u<=0||r.c==null)return
t=C.m.Z(C.l.ab(C.m.ai(q.as.a,1000)/u*100),0,100)
s=J.x(r.gjf(),w)
if((s==null?null:s.a)===t)return
r.l(new B.cVS(r,w,t,s))},
p(){var w=this,v=w.ch
if(v===!0)$.cB().V(0,w.gatO())
v=w.ax
if(v!=null)v.T(0)
v=w.e
v.a5$=$.aF()
v.a_$=0
w.f.p()
w.d.p()
w.a7()},
bJX(){var w,v=this,u=v.d.f
if(u.length===0||v.y||v.Q)return
w=C.c.gd2(u).at
w.toString
u=C.c.gd2(u).Q
u.toString
if(w>u-600)v.bJY()},
R4(d){return this.b8I(d)},
b8I(d){var w=0,v=A.l(x.H),u=this,t,s,r,q,p
var $async$R4=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:s={}
r=u.adj(d)
q=A.cz(u.at,x.N)
q.H(0,d.gaQ1())
p=s
w=2
return A.b(E.MC("sumulas",d.giV(),q),$async$R4)
case 2:t=p.a=f
w=r&&t.k(0,d.giV())?3:4
break
case 3:p=s
w=5
return A.b(E.MC("sumulas",d.giV(),t),$async$R4)
case 5:p.a=f
case 4:if(u.c!=null)u.l(new B.cVQ(s,u,d,r))
I.ja("sumulas",d.giV(),!1,null,!r,null)
return A.j(null,v)}})
return A.k($async$R4,v)},
by5(d){var w=this
if(d===w.as)return
w.l(new B.cW3(w,d))
if(d!==L.vq)w.yB(!0)},
yB(d){return this.bdO(d)},
bJY(){return this.yB(!1)},
bdO(a0){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$yB=A.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:if(a0)r.l(new B.cVU(r))
else r.l(new B.cVV(r))
t=4
q=r.a.c
h=$.bb().b
h===$&&A.f()
p=h.a1("sumulas").aI(0,y.a).ac("tribunal",q.d)
p=q.e.length===1?p.ac("tipo",C.c.gP(q.e)):p.jJ("tipo",q.e)
o=C.b.u(r.w)
if(J.at(o)!==0){n=A.bg(o,null)
if(n!=null)p=p.jt("numero.eq."+A.n(n)+",numero_proposta.eq."+A.n(n))
else{h=A.W("[%(),*]",!0,!1,!1,!1)
m=C.b.u(A.aa(o,h," "))
if(J.at(m)!==0)p=p.jt("enunciado.ilike.%"+A.n(m)+"%,ramo.ilike.%"+A.n(m)+"%")}}l=r.r.length
k=r.as===L.akG?J.dzp(p,"peso_cobranca",!1):p
w=7
return A.b(J.e4w(k,"numero",!0,!1).pH(0,"numero_proposta",!0,!1).mC(l,l+50-1).aJ(0,C.eo),$async$yB)
case 7:j=a2
h=J.dp(j,x.P)
g=A.N(h).i("a8<aU.E,t1>")
f=A.G(new A.a8(h,B.eBP(),g),g.i("as.E"))
i=f
if(r.c==null){w=1
break}r.l(new B.cVW(r,i))
t=2
w=6
break
case 4:t=3
d=s.pop()
if(r.c==null){w=1
break}r.l(new B.cVX(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$yB,v)},
ai7(d){var w=this.ax
if(w!=null)w.T(0)
this.ax=A.cw(C.dS,new B.cVR(this,d))},
Rc(d){return this.bLh(d)},
bLh(d){var w=0,v=A.l(x.H),u=this,t,s,r,q,p,o
var $async$Rc=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:I.ja("sumulas",d.giV(),!0,null,null,null)
t=$.cB()
s=d.giV()
r=u.a.c
q=d.as
q=q.length!==0?q:d.b
p=A.a([],x.s)
o=C.b.u(d.d)
if(o.length!==0)p.push(o)
o=C.b.u(d.c)
if(o.length!==0)p.push(o)
w=2
return A.b(t.m1(A.a([S.rb(null,null,null,r.w,T.fh,d.at,C.c.a3(p," \xb7 "),!1,d.b,"S\xfamula",R.qQ,"sumula-audio-"+s,null,null,null,"Audioaula \xb7 "+r.b,d.Q,d.a,d.z,q,d.x)],x.I)),$async$Rc)
case 2:t=u.c
w=t!=null?3:4
break
case 3:w=5
return A.b(A.Fk(t,null,null,null),$async$Rc)
case 5:case 4:return A.j(null,v)}})
return A.k($async$Rc,v)},
bJV(d){var w=this.c
w.toString
A.d6(Ab.or,null,new B.cVP(this,d),null,w,!0,!0,!1,Ag.dp,null,!1,!1,x.H)},
A(d){var w=this,v=null,u="Buscar n\xfamero ou tema",t=w.a.c,s=A.af(d,C.bz,x.w).w,r=w.d,q=x.p,p=A.K(A.a([A.aW(v,C.hx,v,v,Ao.oQ,v,v,new B.cW4(d),v,v,v,"Voltar",v),A.Z(A.d(t.b+" em \xe1udio",v,1,C.v,v,v,C.w2,v,v,v),1)],q),C.j,v,C.d,C.e,0,v,v),o=A.cU(v,C.u,!1,v,!0,C.r,v,A.cX(),w.e,v,v,v,v,v,2,A.ef(v,new A.cd(4,A.p(14),C.z),v,v,v,v,v,v,!0,v,v,v,v,v,v,C.w,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,C.bK,u,v,v,v,v,v,v,v,v,v,v,!0,!0,!1,v,Ak.uM,v,v,v,v,v,v,v,v,v,v,v,v,v),C.E,!0,v,v,!0,v,!1,w.f,C.aL,v,v,v,D.f7m,v,v,v,v,v,1,v,v,!1,"\u2022",v,w.gai6(),v,v,v,!1,v,v,!1,v,!0,v,C.aq,v,v,v,v,v,v,v,v,v,v,v,C.bD,!0,C.ah,v,C.aU,v,v,v,v),n=A.p(999),m=t.f,l=m===0?0:w.gax2()/m,k=t.w
return A.bP(v,C.R,new A.aO(C.U,v,C.a1,C.r,A.a([N.nW(v,C.r,r,C.E,C.bM,v,v,!1,v,v,C.C,A.a([new N.di(new A.B(new A.O(8,s.r.b+8,16,0),p,v),v),new N.di(new A.B(At.Ll,o,v),v),new N.di(new A.B(U.Cs,A.w(A.a([A.cF(n,A.eI(C.f.j(0.12),v,v,new A.F("sumulas-audio-lista-progresso-"+t.a,x.O),6,v,v,l,new A.fx(k,x.c)),C.V,v),Am.eO,A.d(""+w.gax2()+" de "+m+" conclu\xeddas nesta categoria",v,v,v,v,v,C.bt,v,v,v)],q),C.n,v,C.d,C.e,0,C.i),v),v),new N.di(new A.B(U.Cs,new Aa.a3l(w.as,w.gby4(),k,"sumulas-audio",v),v),v),w.bJZ()],q)),W.FL("sumulas-audio-lista",k,180,new B.cW5(w),v,u,r),Aj.a3y(D.f1i,k,24,r)],q),v),v,v,v)},
bJZ(){var w,v,u,t=this,s=null
if(t.x)return D.dK_
if(t.z)return Q.Ij(A.aZ(A.w(A.a([C.Dq,C.y,D.egY,C.ag,A.cr(C.cV,s,new B.cW0(t),s)],x.p),C.j,s,C.d,C.J,0,C.i),s,s,s),!1)
w=t.r
if(t.as===L.vq){v=A.a0(w).i("Y<1>")
w=A.G(new A.Y(w,t.gbk0(),v),v.i("M.E"))}v=w.length
if(v===0)return Q.Ij(A.aZ(A.d(t.as===L.vq?"Nenhum favorito ainda. Toque no marcador de uma s\xfamula para ela aparecer aqui.":"Nenhuma s\xfamula encontrada.",s,s,s,s,s,C.bK,C.K,s,s),s,s,s),!1)
u=t.y?1:0
return new A.iT(F.Le,Au.Ik(new B.cW1(t,w),v+u,s,new B.cW2()),s)}}
var z=a.updateTypes(["A(aX<c,fi>)","~()","~(c)","A(t1)","A(fi)","A(r_)","zE<L<t1>>(E)","m(E,fP<L<t1>>)","~(kv)","t(t,fi)","t(t,r_)","t(aX<c,fi>,aX<c,fi>)","RZ(E)","~(CP)","t1(U<c,@>)"])
B.do2.prototype={
$1(d){var w,v,u,t
if(x.j.b(d)){w=A.a([],x.s)
for(v=J.aj(d);v.q();){u=v.gC(v)
t=u==null?null:C.b.u(J.a7(u))
w.push(t==null?"":t)}}else w=C.u
return w},
$S:329}
B.ddf.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.dde.prototype={
$0(){var w=this,v=w.a,u=A.ca(v.gjf(),x.N,x.T),t=w.e,s=t==null,r=s?null:t.c
t=s?null:t.d
if(t==null)t=0
u.m(0,w.b,new I.fi(w.c,w.d,r===!0,t))
return v.Q=u},
$S:0}
B.dda.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.ddb.prototype={
$0(){var w=this.a
w.y=D.Op
w.z=!1},
$S:0}
B.ddc.prototype={
$0(){return this.a.z=!0},
$S:0}
B.ddd.prototype={
$0(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$$0=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
m=$.bb().b
m===$&&A.f()
q=m.a1("sumulas").aI(0,y.a).wg("audio_url","is",null).Uc("audio_url","")
m=r.b
l=C.b.u(m)
k=A.W("[%(),*]",!0,!1,!1,!1)
p=C.b.u(A.aa(l,k," "))
o=A.bg(p,null)
q=o!=null?q.jt("numero.eq."+A.n(o)+",numero_proposta.eq."+A.n(o)):q.jt("enunciado.ilike.%"+A.n(p)+"%,ramo.ilike.%"+A.n(p)+"%,tribunal.ilike.%"+A.n(p)+"%")
w=7
return A.b(J.dzp(q,"peso_cobranca",!1).bR(30).aJ(0,C.bk),$async$$0)
case 7:n=e
l=r.a
if(l.c==null||l.r!==m){w=1
break}l.l(new B.dd8(l,n))
t=2
w=6
break
case 4:t=3
i=s.pop()
m=r.a
if(m.c!=null&&m.r===r.b)m.l(new B.dd9(m))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$0,v)},
$S:4}
B.dd8.prototype={
$0(){var w,v,u,t,s,r=this.a,q=A.a([],x.A)
for(v=J.aj(this.b),u=x.f,t=x.N,s=x.z;v.q();){w=v.gC(v)
J.bc(q,B.cwl(A.c5(u.a(w),t,s)))}r.y=q
r.z=!1},
$S:0}
B.dd9.prototype={
$0(){var w=this.a
w.y=D.Op
w.z=!1},
$S:0}
B.ddt.prototype={
$1(d){var w=this.a
return w.length===0||C.b.k(d.b.toLowerCase(),w)||C.b.k(d.c.toLowerCase(),w)},
$S:z+5}
B.ddu.prototype={
$0(){return this.a.o3("desempenho")},
$S:0}
B.ddv.prototype={
$0(){return this.a.o3("favoritos")},
$S:0}
B.ddw.prototype={
$0(){return this.a.o3("recentes")},
$S:0}
B.ddx.prototype={
$0(){return this.a.o3("alta")},
$S:0}
B.ddy.prototype={
$0(){return this.a.bLr(this.b)},
$S:0}
B.ddz.prototype={
$0(){return this.a.Fn(this.b)},
$S:0}
B.ddA.prototype={
$0(){return this.a.Fn(this.b)},
$S:0}
B.ddB.prototype={
$0(){var w=this.a
return V.yH(w.f,w.e)},
$S:0}
B.ddg.prototype={
$1(d){var w
if(d.b.b){w=B.aVn(d.a)
w=w==null?null:w.a
w=w===this.a.a}else w=!1
return w},
$S:z+0}
B.dd7.prototype={
$1(d){var w=this.a,v=this.b
return A.v5(new B.dd6(w,v,d),w.Ye(v),x.G)},
$S:z+6}
B.dd6.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=this,m=null
if(e.a!==C.n6){w=n.b
return A.q(m,A.w(A.a([A.d(w.b+" em \xe1udio",m,m,m,m,m,A3.nI,m,m,m),P.bH,A.M4(m,w.w,m,m,m,m,m,m,m,m),C.y,D.eb6],x.p),C.j,m,C.d,C.J,0,C.i),C.h,m,m,A_.tr,m,m,m,m,D.a_6,m,m,m)}if(e.c!=null||e.b==null)return A.q(m,A.w(A.a([D.eg_,C.ag,A.cr(Ac.Ah,m,new B.dd4(n.c),m)],x.p),C.j,m,C.d,C.J,0,C.i),C.h,m,m,A_.tr,m,m,m,m,D.a_6,m,m,m)
w=e.b
w.toString
v=A.a([],x.n)
for(u=J.aj(w),t=x.s;u.q();){s=u.gC(u)
r=s.giV()
q=s.a
p=A.a([],t)
o=s.d
if(o.length!==0)p.push(o)
o=s.c
if(o.length!==0)p.push(o)
p=C.c.a3(p," \xb7 ")
if(s.x.length===0)s=s.e==="vinculante"&&s.f===14
else s=!0
v.push(new O.kv(r,q,p,s))}return new O.v4(n.b.b+" em \xe1udio","sumulas",v,new B.dd5(n.a,n.c,w),m)},
$S:z+7}
B.dd4.prototype={
$0(){return A.ai(this.a,!1).c5()},
$S:0}
B.dd5.prototype={
$1(d){A.ai(this.b,!1).c5()
this.a.Il(J.dJ8(this.c,new B.dd3(d)).giV(),!1)},
$S:z+8}
B.dd3.prototype={
$1(d){return d.giV()===this.a.b},
$S:z+3}
B.ddh.prototype={
$1(d){return d.b},
$S:z+4}
B.ddi.prototype={
$1(d){return!d.b&&d.a>0},
$S:z+4}
B.ddj.prototype={
$2(d,e){return d+e.d},
$S:z+9}
B.ddl.prototype={
$2(d,e){return d+e.f},
$S:z+10}
B.ddm.prototype={
$0(){return this.a.o3("recentes")},
$S:0}
B.ddn.prototype={
$0(){return this.a.Fn(this.b)},
$S:0}
B.ddo.prototype={
$1(d){return d.b.c},
$S:z+0}
B.ddp.prototype={
$0(){return this.a.aiv(this.b.a)},
$S:0}
B.ddq.prototype={
$1(d){return d.b.d>0},
$S:z+0}
B.ddr.prototype={
$2(d,e){return C.m.ag(e.b.d,d.b.d)},
$S:z+11}
B.dds.prototype={
$0(){return this.a.aiv(this.b.a)},
$S:0}
B.ddk.prototype={
$0(){return this.a.aiv(A.n(J.x(this.b,"chave")))},
$S:0}
B.cc3.prototype={
$0(){return A.ai(this.b,!1).aq(A.bs(new B.cc1(this.a),null,x.z))},
$S:0}
B.cc1.prototype={
$1(d){return new B.RZ(this.a.c,null)},
$S:z+12}
B.cVY.prototype={
$1(d){var w
if(d.b.b){w=B.aVn(d.a)
w=w==null?null:w.a
w=w===this.a.a.c.a}else w=!1
return w},
$S:z+0}
B.cVT.prototype={
$0(){var w,v,u=this.a,t=this.b
u.ay=t
w=A.cz(this.c,x.N)
for(t=J.dj(t),t=t.gR(t);t.q();){v=t.gC(t)
if(v.b.c)w.E(0,v.a)}u.at=w},
$S:0}
B.cVS.prototype={
$0(){var w,v=this,u=v.a,t=A.ca(u.gjf(),x.N,x.T),s=v.c,r=v.d,q=r==null,p=q?null:r.b
p=p===!0||s>=95
w=q?null:r.c
r=q?null:r.d
if(r==null)r=0
t.m(0,v.b,new I.fi(s,p,w===!0,r))
return u.ay=t},
$S:0}
B.cVQ.prototype={
$0(){var w,v,u,t,s,r,q=this,p=q.b
p.at=q.a.a
w=q.c
v=J.x(p.gjf(),w.giV())
u=A.ca(p.gjf(),x.N,x.T)
w=w.giV()
t=v==null
s=t?null:v.a
if(s==null)s=0
r=t?null:v.b
t=t?null:v.d
if(t==null)t=0
u.m(0,w,new I.fi(s,r===!0,!q.d,t))
p.ay=u},
$S:0}
B.cW3.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.cVU.prototype={
$0(){var w=this.a
w.x=!0
w.Q=w.z=!1
C.c.a4(w.r)},
$S:0}
B.cVV.prototype={
$0(){return this.a.y=!0},
$S:0}
B.cVW.prototype={
$0(){var w=this.a,v=this.b
C.c.v(w.r,v)
w.Q=v.length<50
w.y=w.x=!1},
$S:0}
B.cVX.prototype={
$0(){var w=this.a
w.z=w.r.length===0
w.y=w.x=!1},
$S:0}
B.cVR.prototype={
$0(){var w=this.a
w.w=this.b
w.yB(!0)},
$S:0}
B.cVP.prototype={
$1(d){var w,v=this,u=null,t=v.b,s=x.p,r=A.a([A.aZ(A.q(u,u,C.h,u,u,new A.u(Ad.dP,u,u,A.p(999),u,u,C.k),u,5,u,u,u,u,u,44),u,u,u),C.L,A.d(t.a,u,u,u,u,u,Ar.nH,u,u,u)],s),q=t.d
if(q.length!==0)C.c.v(r,A.a([C.af,A.d(q,u,u,u,u,u,A.ad(u,u,v.a.a.c.w,u,u,u,u,u,u,u,u,12.5,u,u,C.I,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)],s))
r.push(C.y)
r.push(new A.bQ(1,C.am,A.dE(A.d(t.b,u,u,u,u,u,F.SA,u,u,u),u,C.E,u,u,u,u,!1,C.C),u))
q=t.x.length===0
if(q)w=t.e==="vinculante"&&t.f===14
else w=!0
if(w){w=v.a
C.c.v(r,A.a([P.bH,Al.d3(L.a21,D.f0i,D.egB,new B.cVO(w,t,d),A.bW(w.a.c.w,u,u,u,u,u,u,As.vT,u,u,new A.bh(A.p(14),C.z),u,u,u))],s))}if(q)t=!(t.e==="vinculante"&&t.f===14)
else t=!1
if(t){t=v.a
q=t.a.c.w.j(0.14)
w=A.p(14)
C.c.v(r,A.a([P.bH,A.q(u,A.K(A.a([A.al(C.db,t.a.c.w,u,u,u,20),C.ai,D.b5W],s),C.j,u,C.d,C.e,0,u,u),C.h,u,u,new A.u(q,u,u,w,u,u,C.k),u,u,u,u,C.ig,u,u,u)],s))}return A.cj(!0,new A.B(F.Lu,A.w(r,C.n,u,C.d,C.J,0,C.i),u),C.W,!0)},
$S:39}
B.cVO.prototype={
$0(){var w=0,v=A.l(x.H),u=this,t,s,r,q,p,o,n,m,l,k,j,i
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:l=u.b
k=l.e==="vinculante"&&l.f===14
j=u.c
i=A.ai(j,!0).c
i.toString
A.ai(j,!1).c5()
I.ja("sumulas",l.giV(),!0,null,null,null)
j=$.cB()
t=l.giV()
s=u.a.a.c
r=l.x
r=r.length!==0?r:y.e
q=l.z
if(!(q.length!==0))q=k?D.c52:C.f0
p=l.Q
if(!p.gbt(p))p=k?D.cQt:C.eN
o=l.as
o=o.length!==0?o:l.b
n=A.a([],x.s)
m=C.b.u(l.d)
if(m.length!==0)n.push(m)
m=C.b.u(l.c)
if(m.length!==0)n.push(m)
w=2
return A.b(j.m1(A.a([S.rb(null,null,null,s.w,T.fh,l.at,C.c.a3(n," \xb7 "),!1,l.b,"S\xfamula",R.qQ,"sumula-audio-"+t,null,null,null,"Audioaula \xb7 "+s.b,p,l.a,q,o,r)],x.I)),$async$$0)
case 2:w=i.e!=null?3:4
break
case 3:w=5
return A.b(A.Fk(i,null,null,null),$async$$0)
case 5:case 4:return A.j(null,v)}})
return A.k($async$$0,v)},
$S:4}
B.cW4.prototype={
$0(){return A.ai(this.a,!1).e1()},
$S:0}
B.cW5.prototype={
$0(){var w=this.a
return V.yH(w.d,w.f)},
$S:0}
B.cW0.prototype={
$0(){return this.a.yB(!0)},
$S:0}
B.cW2.prototype={
$2(d,e){return C.Y},
$S:12}
B.cW1.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o=null,n=this.b
if(e>=n.length)return Ap.akP
w=n[e]
n=A.p(16)
v=A.p(16)
u=this.a
t=u.a.c.w.j(0.16)
t=A.q(o,A.al(An.jx,u.a.c.w,o,o,o,24),C.h,o,o,new A.u(t,o,o,o,o,o,C.ad),o,44,o,o,o,o,o,44)
s=x.p
r=A.a([A.d(w.a,o,o,o,o,o,A0.rP,o,o,o)],s)
q=w.d
if(q.length!==0)C.c.v(r,A.a([C.aK,A.d(q,o,o,o,o,o,A.ad(o,o,u.a.c.w,o,o,o,o,o,o,o,o,11.5,o,o,C.I,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)],s))
r.push(C.cd)
r.push(A.d(w.b,o,2,C.v,o,o,Z.pt,o,o,o))
r.push(C.al)
q=A.a([new E.DC(w.ax,o)],s)
p=J.x(u.gjf(),w.giV())
p=p==null?o:p.a
if((p==null?0:p)>0)q.push(A.d(J.x(u.gjf(),w.giV()).b?"Conclu\xedda":""+J.x(u.gjf(),w.giV()).a+"% ouvido",o,o,o,o,o,D.dRE,o,o,o))
r.push(A.cs(C.aA,q,C.ht,o,4,8))
q=J.x(u.gjf(),w.giV())
q=q==null?o:q.a
if((q==null?0:q)>0){q=A.p(999)
p=J.x(u.gjf(),w.giV()).a
C.c.v(r,A.a([C.dW,A.cF(q,A.eI(C.f.j(0.12),o,o,o,4,o,o,p/100,new A.fx(u.a.c.w,x.c)),C.V,o)],s))}return A.aR(!1,C.D,!0,n,A.au(!1,v,!0,new A.B(C.bc,A.K(A.a([t,C.S,A.Z(A.w(r,C.n,o,C.d,C.e,0,C.i),1),new E.To(u.adj(w),new B.cVZ(u,w),u.a.c.w,o)],s),C.n,o,C.d,C.e,0,o,o),o),o,!0,o,o,o,o,o,o,o,o,o,o,o,new B.cW_(u,w),o,o,o,o,o,o,o),C.h,C.w,0,o,o,o,o,o,C.O)},
$S:24}
B.cW_.prototype={
$0(){var w=this.b,v=this.a
return w.x.length===0?v.bJV(w):v.Rc(w)},
$S:0}
B.cVZ.prototype={
$0(){return this.a.R4(this.b)},
$S:0};(function installTearOffs(){var w=a._static_1,v=a._instance_0u,u=a._instance_1u
w(B,"eBP","ekO",14)
var t
v(t=B.al3.prototype,"gatT","b9h",1)
u(t,"gai6","ai7",2)
u(t=B.aky.prototype,"gbk0","adj",3)
v(t,"gatO","b9e",1)
v(t,"gbJW","bJX",1)
u(t,"gby4","by5",13)
u(t,"gai6","ai7",2)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.P,[B.r_,B.t1])
w(A.bV,[B.do2,B.ddt,B.ddg,B.dd7,B.dd5,B.dd3,B.ddh,B.ddi,B.ddo,B.ddq,B.cc1,B.cVY,B.cVP])
w(A.X,[B.Jy,B.RZ])
w(A.a6,[B.al3,B.aky])
w(A.cg,[B.ddf,B.dde,B.dda,B.ddb,B.ddc,B.ddd,B.dd8,B.dd9,B.ddu,B.ddv,B.ddw,B.ddx,B.ddy,B.ddz,B.ddA,B.ddB,B.dd4,B.ddm,B.ddn,B.ddp,B.dds,B.ddk,B.cc3,B.cVT,B.cVS,B.cVQ,B.cW3,B.cVU,B.cVV,B.cVW,B.cVX,B.cVR,B.cVO,B.cW4,B.cW5,B.cW0,B.cW_,B.cVZ])
w(A.cG,[B.dd6,B.ddj,B.ddl,B.ddr,B.cW2,B.cW1])
v(B.agn,A.a2)})()
A.bH(b.typeUniverse,JSON.parse('{"RZ":{"X":[],"m":[]},"Jy":{"X":[],"m":[]},"al3":{"a6":["Jy"]},"agn":{"a2":[],"m":[]},"aky":{"a6":["RZ"]}}'))
var y={e:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/sumulas/sv-14-droll-barge.mp3",a:"tribunal,tipo,numero,numero_proposta,enunciado,situacao,ramo,audio_url,audio_duracao_segundos,peso_cobranca,audio_transcricao,audio_roteiro,audio_ideia_central,audio_resumo_cornell,audio_formula,audio_termos"}
var x=(function rtii(){var w=A.H
return{c:w("fx<C?>"),I:w("r<iM>"),t:w("r<Q>"),n:w("r<kv>"),Y:w("r<eD>"),E:w("r<L<c>>"),R:w("r<+(ag,c,~()?,A)>"),F:w("r<fY>"),s:w("r<c>"),k:w("r<hL>"),p:w("r<m>"),A:w("r<t1>"),G:w("L<t1>"),j:w("L<@>"),P:w("U<c,@>"),f:w("U<@,@>"),w:w("d7"),T:w("fi"),N:w("c"),D:w("oo"),O:w("F<c>"),u:w("Y<r_>"),q:w("f5"),z:w("@"),S:w("t"),v:w("t?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.eeJ=new A.D("S\xfamulas com \xe1udio, toque para ouvir",null,A8.wb,null,null,null,null,null,null,null,null)
D.ayR=new A.c_(C.ac,null,null,D.eeJ,null)
D.a_6=new A.O(20,28,20,40)
D.e6a=new A.D("Audioaula desta s\xfamula em produ\xe7\xe3o. Ela aparece aqui assim que o \xe1udio ficar pronto.",null,A9.avl,null,null,null,null,null,null,null,null)
D.b5W=new A.aN(1,C.P,D.e6a,null)
D.bpo=new A.a3(A2.MX,null,C.a0,null,null,null)
D.br7=new A.a3(C.kW,34,C.o,null,null,null)
D.baP=new E.Q(0,0,1.08,"A \xc1gora apresenta.",G.bZ,null)
D.b8O=new E.Q(0,1.08,5.8,"O inqu\xe9rito sigiloso que n\xe3o pode esconder a prova da defesa.",G.aY,null)
D.bbt=new E.Q(0,6.1,9.1,"S\xfamula Vinculante quatorze do Supremo Tribunal Federal.",G.bZ,null)
D.b9M=new E.Q(1,9.88,10.66,"Imagine a cena.",G.aY,null)
D.bfP=new E.Q(1,11.06,14.7,"O advogado chega \xe0 delegacia para defender o cliente investigado.",F.t,null)
D.bhr=new E.Q(1,15.14,16.5,"Ele pede para ver o inqu\xe9rito.",F.t,null)
D.b9I=new E.Q(1,16.96,18.18,"A resposta vem seca.",F.t,null)
D.biQ=new E.Q(1,18.66,19.82,"Est\xe1 em sigilo, doutor.",F.t,null)
D.b8d=new E.Q(1,20.2,21.16,"N\xe3o pode ver nada.",F.t,null)
D.bid=new E.Q(1,21.9,25.46,"Essa frase, dita assim, de forma gen\xe9rica, est\xe1 errada.",F.t,null)
D.baQ=new E.Q(1,25.72,30.58,"E \xe9 exatamente esse erro que a S\xfamula Vinculante quatorze corrige.",F.t,null)
D.beY=new E.Q(2,31.22,32.72,"Primeiro, o texto oficial.",G.aY,null)
D.b94=new E.Q(2,33.54,50.54,"\xc9 direito do defensor, no interesse do representado, ter acesso amplo aos elementos de prova que, j\xe1 documentados em procedimento investigat\xf3rio realizado por \xf3rg\xe3o com compet\xeancia de pol\xedcia judici\xe1ria, digam respeito ao exerc\xedcio do direito de defesa.",X.iN,null)
D.bh4=new E.Q(2,51.24,54.56,"Guarde tr\xeas palavras, porque a prova mora nelas.",F.t,null)
D.bcF=new E.Q(2,55,55.64,"Defensor.",G.ep,null)
D.bdK=new E.Q(2,56.2,57.48,"J\xe1 documentados.",G.ep,null)
D.b8Y=new E.Q(2,57.86,58.56,"Defesa.",G.ep,null)
D.bjD=new E.Q(3,59.22,61.26,"Segundo, o que a s\xfamula protege.",G.aY,null)
D.bdu=new E.Q(3,61.86,65.44,"Ela protege o direito de defesa de verdade, n\xe3o no papel.",F.t,null)
D.b99=new E.Q(3,66.04,67.84,"Ningu\xe9m se defende no escuro.",F.t,null)
D.bcr=new E.Q(3,68.34,83.92,"Se a pol\xedcia j\xe1 ouviu testemunha, j\xe1 juntou laudo, j\xe1 documentou uma prova contra o investigado, o defensor precisa conhecer esse material para orientar o cliente, pedir dilig\xeancia, impugnar ilegalidade e preparar a estrat\xe9gia.",F.t,null)
D.bhq=new E.Q(3,84.38,89.32,"Sem acesso, a ampla defesa vira frase bonita na Constitui\xe7\xe3o.",F.t,null)
D.bd6=new E.Q(4,90,92.46,"Terceiro, o ponto que mais cai em prova.",G.aY,null)
D.b9A=new E.Q(4,93.16,94.28,"J\xe1 documentados.",F.t,null)
D.bdX=new E.Q(4,94.78,97.82,"A s\xfamula n\xe3o entrega o futuro da investiga\xe7\xe3o.",F.t,null)
D.bch=new E.Q(4,98.38,107.22,"Dilig\xeancia em andamento, ainda n\xe3o documentada, pode continuar sigilosa quando revelar comprometeria a efici\xeancia da apura\xe7\xe3o.",F.t,null)
D.bfB=new E.Q(4,107.72,107.98,"Exemplo simples.",F.t,null)
D.be3=new E.Q(4,108.28,111,"A intercepta\xe7\xe3o autorizada ainda est\xe1 acontecendo.",F.t,null)
D.bfu=new E.Q(4,111.48,114.1,"A defesa n\xe3o tem direito de acompanhar ao vivo.",F.t,null)
D.bab=new E.Q(4,114.62,120.82,"Mas, depois que o resultado entra nos autos e vira elemento documentado, o acesso passa a ser a regra.",F.t,null)
D.b8q=new E.Q(5,121.54,124.7,"Quarto, sigilo n\xe3o \xe9 senha para negar tudo.",G.aY,null)
D.bfM=new E.Q(5,125.28,132.16,"O inqu\xe9rito pode ser sigiloso para o p\xfablico e, mesmo assim, aberto ao defensor na parte j\xe1 documentada.",F.t,null)
D.bgL=new E.Q(5,132.16,137,"Sigilo protege a investiga\xe7\xe3o de terceiros e das dilig\xeancias futuras.",F.t,null)
D.bfA=new E.Q(5,137.38,142.18,"N\xe3o transforma prova j\xe1 juntada em segredo contra o pr\xf3prio investigado.",F.t,null)
D.bi4=new E.Q(5,142.68,148.42,"Na quest\xe3o de prova, desconfie de alternativa que diz sigilo, logo acesso negado.",F.t,null)
D.baB=new E.Q(5,148.9,150.4,"Quase sempre \xe9 pegadinha.",F.t,null)
D.bcb=new E.Q(6,151.1,153.76,"Quinto, o Estatuto da OAB anda junto.",G.aY,null)
D.bdO=new E.Q(6,154.36,167.5,"O artigo s\xe9timo, inciso quatorze, garante ao advogado examinar autos de flagrante e de investiga\xe7\xf5es de qualquer natureza, findos ou em andamento, podendo copiar pe\xe7as e tomar apontamentos.",F.t,null)
D.bdM=new E.Q(6,168.1,172.96,"Se os autos est\xe3o sujeitos a sigilo, o par\xe1grafo dez exige procura\xe7\xe3o.",F.t,null)
D.bi8=new E.Q(6,173.36,183.64,"E o par\xe1grafo onze permite delimitar s\xf3 os elementos ligados a dilig\xeancias em andamento e ainda n\xe3o documentados, quando houver risco para a apura\xe7\xe3o.",F.t,null)
D.b9z=new E.Q(6,184.14,185.22,"Perceba a harmonia.",F.t,null)
D.bgB=new E.Q(6,185.22,190.12,"A lei e a s\xfamula dizem a mesma coisa, com a mesma fronteira.",F.t,null)
D.bfj=new E.Q(7,191.4,192.22,"Sexto, exemplo de prova.",G.aY,null)
D.ba0=new E.Q(7,192.9,202.18,"Delegado nega ao advogado, com procura\xe7\xe3o, c\xf3pia de depoimentos e laudos j\xe1 juntados ao inqu\xe9rito sigiloso, alegando apenas o sigilo.",F.t,null)
D.bih=new E.Q(7,202.8,205.14,"Isso viola a S\xfamula Vinculante quatorze.",F.t,null)
D.bj2=new E.Q(7,205.9,206.96,"Agora troque o fato.",F.t,null)
D.bfo=new E.Q(7,207.54,213.26,"O advogado quer saber qual ser\xe1 a pr\xf3xima busca e apreens\xe3o, ainda n\xe3o realizada.",F.t,null)
D.b9R=new E.Q(7,213.26,220,"A\xed a negativa \xe9 leg\xedtima, porque n\xe3o existe elemento j\xe1 documentado, existe dilig\xeancia futura.",F.t,null)
D.bha=new E.Q(8,220.72,223.06,"S\xe9timo, e se negarem mesmo assim.",G.aY,null)
D.be9=new E.Q(8,223.64,232.02,"A defesa pode buscar o juiz competente e, contra ato que contrarie s\xfamula vinculante, cabe reclama\xe7\xe3o ao Supremo Tribunal Federal.",F.t,null)
D.bbp=new E.Q(8,232.52,244.4,"Negar acesso com inten\xe7\xe3o de prejudicar a defesa ainda pode gerar responsabiliza\xe7\xe3o por abuso de autoridade, nos termos do Estatuto da OAB e da Lei de Abuso de Autoridade.",F.t,null)
D.beC=new E.Q(8,245.08,249.78,"Em prova, a via cl\xe1ssica cobrada \xe9 a reclama\xe7\xe3o constitucional.",F.t,null)
D.biA=new E.Q(9,250.42,253.02,"Para fechar, a frase que resolve a quest\xe3o.",G.aY,null)
D.bbQ=new E.Q(9,253.8,256.56,"Prova j\xe1 documentada, defesa enxerga.",F.t,null)
D.bbO=new E.Q(9,257.08,261.54,"Dilig\xeancia em andamento e n\xe3o documentada, sigilo pode proteger.",G.bZ,null)
D.bak=new E.Q(9,262.04,262.66,"Repita comigo.",G.bZ,null)
D.baE=new E.Q(9,263.28,265.46,"Documentou, abriu para a defesa.",G.bZ,null)
D.bdz=new E.Q(9,266.02,269.2,"N\xe3o documentou e est\xe1 em andamento, pode delimitar.",F.t,null)
D.biR=new E.Q(9,269.2,281.72,"Essa \xe9 a S\xfamula Vinculante quatorze, uma das mais cobradas em OAB e concursos, porque junta Constitui\xe7\xe3o, processo penal e prerrogativa da advocacia numa regra s\xf3.",F.t,null)
D.c52=w([D.baP,D.b8O,D.bbt,D.b9M,D.bfP,D.bhr,D.b9I,D.biQ,D.b8d,D.bid,D.baQ,D.beY,D.b94,D.bh4,D.bcF,D.bdK,D.b8Y,D.bjD,D.bdu,D.b99,D.bcr,D.bhq,D.bd6,D.b9A,D.bdX,D.bch,D.bfB,D.be3,D.bfu,D.bab,D.b8q,D.bfM,D.bgL,D.bfA,D.bi4,D.baB,D.bcb,D.bdO,D.bdM,D.bi8,D.b9z,D.bgB,D.bfj,D.ba0,D.bih,D.bj2,D.bfo,D.b9R,D.bha,D.be9,D.bbp,D.beC,D.biA,D.bbQ,D.bbO,D.bak,D.baE,D.bdz,D.biR],x.t)
D.aNy=new B.r_("vinculantes","Vinculantes","As que obrigam todo o Judici\xe1rio e a Administra\xe7\xe3o","STF",M.ads,64,3,C.o,C.eb)
D.aNx=new B.r_("stf","STF","Supremo Tribunal Federal, mat\xe9ria constitucional","STF",M.mm,736,2,C.ap,C.er)
D.aNz=new B.r_("stj","STJ","Superior Tribunal de Justi\xe7a, lei federal","STJ",M.mm,676,2,C.aE,C.c7)
D.aNw=new B.r_("tst","TST","Tribunal Superior do Trabalho","TST",M.mm,463,1,C.eQ,C.ij)
D.aNB=new B.r_("tse","TSE","Tribunal Superior Eleitoral","TSE",M.mm,73,1,C.jU,C.nl)
D.aNA=new B.r_("stm","STM","Superior Tribunal Militar","STM",M.mm,18,1,C.xf,C.MZ)
D.E0=w([D.aNy,D.aNx,D.aNz,D.aNw,D.aNB,D.aNA],A.H("r<r_>"))
D.Op=w([],x.A)
D.ccc=w(["Situa\xe7\xe3o","Defesa acessa?"],x.s)
D.cx5=w(["Prova j\xe1 documentada nos autos","Sim, acesso amplo"],x.s)
D.cio=w(["Dilig\xeancia em andamento, n\xe3o documentada","Pode ficar sigilosa"],x.s)
D.c2E=w(["Resultado da dilig\xeancia juntado aos autos","Sim, virou documentado"],x.s)
D.cjP=w([D.cx5,D.cio,D.c2E],x.E)
D.dLT=new K.oo("A fronteira da SV 14",D.ccc,D.cjP)
D.c5a=w(["Dispositivo","Regra"],x.s)
D.c5F=w(["Inciso XIV","Examinar autos, copiar pe\xe7as e tomar apontamentos"],x.s)
D.c9g=w(["\xa7 10","Autos sigilosos exigem procura\xe7\xe3o"],x.s)
D.cjr=w(["\xa7 11","Delimitar s\xf3 dilig\xeancia em andamento n\xe3o documentada"],x.s)
D.c2U=w([D.c5F,D.c9g,D.cjr],x.E)
D.dLU=new K.oo("Estatuto da OAB, art. 7\xba",D.c5a,D.c2U)
D.cL8=w(["Documentou?","Resultado"],x.s)
D.c5e=w(["Documentou","Abriu para a defesa"],x.s)
D.cwN=w(["N\xe3o documentou, em andamento","Pode delimitar"],x.s)
D.cwS=w([D.c5e,D.cwN],x.E)
D.dLS=new K.oo("Para fechar",D.cL8,D.cwS)
D.cQt=new A.dv([4,D.dLT,6,D.dLU,9,D.dLS],A.H("dv<t,oo>"))
D.e5n=new A.D("Nenhuma s\xfamula com \xe1udio com esse nome.",null,Ah.rR,C.K,null,null,null,null,null,null,null)
D.dah=new A.B(A6.k5,D.e5n,null)
D.dat=new A.B(C.oz,C.eF,null)
D.dK_=new Q.P1(C.eF,!1,null)
D.ebu=new A.D("S\xfamula n\xe3o encontrada agora.",null,null,null,null,null,null,null,null,null,null)
D.dKC=new A.eh(D.ebu,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.r,null)
D.efx=new A.D("Audioaula desta s\xfamula ainda em produ\xe7\xe3o.",null,null,null,null,null,null,null,null,null,null)
D.dKF=new A.eh(D.efx,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.r,null)
D.eem=new A.D("N\xe3o foi poss\xedvel abrir esta s\xfamula agora.",null,null,null,null,null,null,null,null,null,null)
D.dL3=new A.eh(D.eem,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.r,null)
D.dRE=new A.o(!0,C.a0,null,null,null,null,11.5,C.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eb6=new A.D("Carregando as s\xfamulas da categoria\u2026",null,C.bK,null,null,null,null,null,null,null,null)
D.dQS=new A.o(!0,C.f,null,null,null,null,null,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eg_=new A.D("N\xe3o foi poss\xedvel carregar as s\xfamulas agora.",null,D.dQS,C.K,null,null,null,null,null,null,null)
D.egB=new A.D("Ouvir audioaula",null,A5.rM,null,null,null,null,null,null,null,null)
D.egY=new A.D("N\xe3o foi poss\xedvel carregar as s\xfamulas.",null,C.bD,null,null,null,null,null,null,null,null)
D.f0i=new A.F("sumulas-audio-ouvir",x.O)
D.f1i=new A.F("voltar-topo-sumulas-audio",x.O)
D.f7m=new A.F("sumulas-audio-busca",x.O)})()};
(a=>{a["VkcNda6Zi5403bogvPRydR20Sz4="]=a.current})($__dart_deferred_initializers__);