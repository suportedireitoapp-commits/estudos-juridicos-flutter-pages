((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,L,G,X,Y,Z,M,A_,N,A0,A1,O,Q,F,C={
ke(d){var x=d==null?null:B.b.q(J.a0(d))
return x==null?"":x},
e0R(d){var x
switch(d){case"vigente":x="Vigente"
break
case"cancelada":x="Cancelada"
break
case"alterada":x="Alterada e vigente"
break
case"superada":x="Superada"
break
case"parcialmente_cancelada":x="Parte cancelada"
break
case"pendente_publicacao":x="Pendente de publica\xe7\xe3o"
break
default:x=d.length===0?"Sem situa\xe7\xe3o":d
break}return x},
eoH(d){var x
switch(d){case"vigente":x=A_.bF
break
case"cancelada":x=B.dR
break
case"alterada":x=B.be
break
case"superada":x=A0.jn
break
case"parcialmente_cancelada":x=B.bZ
break
case"pendente_publicacao":x=B.cq
break
default:x=B.a4
break}return x},
eM3(d){return C.eM2(d)},
eM2(d){var x,w,v,u,t,s,r,q,p,o,n="situacao",m=J.S(d),l=m.h(d,"artigos_relacionados"),k=C.ke(m.h(d,"tribunal")),j=C.ke(m.h(d,"tipo")).length===0?"sumula":C.ke(m.h(d,"tipo")),i=m.h(d,"numero")
i=typeof i=="number"?B.k.aa(i):A.bb(C.ke(i),null)
x=m.h(d,"numero_proposta")
x=typeof x=="number"?B.k.aa(x):A.bb(C.ke(x),null)
w=C.ke(m.h(d,"titulo"))
v=C.ke(m.h(d,"enunciado"))
u=C.ke(m.h(d,n)).length===0?"vigente":C.ke(m.h(d,n))
t=C.ke(m.h(d,"observacao"))
s=C.ke(m.h(d,"data_publicacao"))
r=C.ke(m.h(d,"referencia"))
q=C.ke(m.h(d,"fonte_url"))
p=C.ke(m.h(d,"orgao"))
m=C.ke(m.h(d,"ramo"))
if(y.j.b(l)){o=J.bI(l,C.f4_(),y.N).bK(0,new C.bR3())
o=A.I(o,o.$ti.i("L.E"))}else o=B.u
return new C.Fv(k,j,i,x,w,v,u,t,s,r,q,p,m,o)},
e8G(d,e,f,g,h,i,j){var x,w,v,u,t,s,r=f.f
if(r==null)r=j
x=r.length!==0?d.ab("tribunal",r):d
w=i.length!==0?A.a([i],y.s):f.r
v=w.length
if(v===1)x=x.ab("tipo",B.c.gN(w))
else if(v>1)x=x.iv("tipo",w)
if(h.length!==0)x=x.ab("situacao",h)
if(g.length!==0)x=x.ab("ramo",g)
u=B.b.q(e)
if(u.length!==0){t=A.bb(u,null)
if(t!=null){v=A.n(t)
x=x.jr("numero.eq."+v+",numero_proposta.eq."+v)}else{v=A.a5(u,"%"," ")
v=A.a5(v,","," ")
v=A.a5(v,"("," ")
v=A.a5(v,")"," ")
s=B.b.q(A.a5(v,"*"," "))
if(s.length!==0)x=x.jr("enunciado.ilike.%"+s+"%,titulo.ilike.%"+s+"%,ramo.ilike.%"+s+"%,referencia.ilike.%"+s+"%,observacao.ilike.%"+s+"%,orgao.ilike.%"+s+"%")}}return x},
au5(d,e,f,g,h,i,j){var x=0,w=A.m(y.h),v,u,t,s,r,q,p
var $async$au5=A.i(function(k,l){if(k===1)return A.j(l,w)
for(;;)switch(x){case 0:r=$.b5().b
r===$&&A.e()
u=C.e8G(r.a3("sumulas").aB(0,"id"),d,e,g,h,i,j).m4(0,B.nw).aH(0,B.dq)
x=3
return A.b(u,$async$au5)
case 3:t=l
r=C.e8G(r.a3("sumulas").aB(0,"tribunal,tipo,numero,numero_proposta,titulo,enunciado,situacao,observacao,data_publicacao,referencia,fonte_url,orgao,ramo,artigos_relacionados"),d,e,g,h,i,j).cl(0,"tribunal",!0).cl(0,"tipo",!0).q5(0,"numero",!0,!1).q5(0,"numero_proposta",!0,!1).iV(f,f+50-1).aH(0,B.dq)
q=J
p=y.j
x=4
return A.b(r,$async$au5)
case 4:r=q.dB(p.a(l),y.P)
u=A.N(r).i("ab<b7.E,Fv>")
s=A.I(new A.ab(r,C.f3Z(),u),u.i("at.E"))
v=new A.aX7(s,A.ei(J.eAO(t)))
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$au5,w)},
dQW(d){var x=0,w=A.m(y.a),v,u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$dQW=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:k=$.b5().b
k===$&&A.e()
u=A.as(y.N)
t=y.j,s=y.P,r=0
case 3:q=r+1000
p=C.e8G(k.a3("sumulas").aB(0,"ramo"),"",d,"","","","").iV(r,q-1).aH(0,B.dq)
j=J
i=t
x=6
return A.b(p,$async$dQW)
case 6:o=j.dB(i.a(f),s)
for(p=A.N(o),n=new A.b9(o,o.gD(o),p.i("b9<b7.E>")),p=p.i("b7.E");n.t();){m=n.d
m=J.w(m==null?p.a(m):m,"ramo")
l=m==null?null:B.b.q(J.a0(m))
if(l==null)l=""
if(l.length!==0)u.E(0,l)}if(o.gD(o)<1000){x=5
break}case 4:r=q
x=3
break
case 5:k=A.I(u,u.$ti.c)
B.c.ek(k)
v=k
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$dQW,w)},
a4q(d){var x=0,w=A.m(y.l),v,u,t
var $async$a4q=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:u=$.b5().b
u===$&&A.e()
u=new C.dN5(u)
case 3:switch(d){case"PRONTAS_STF":x=5
break
case"PRONTAS_STJ":x=6
break
case"INFORMATIVOS_STF":x=7
break
case"INFORMATIVOS_STJ":x=8
break
case"TESES_STF":x=9
break
case"TESES_STJ":x=10
break
default:x=4
break}break
case 5:case 6:t=J
x=11
return A.b(u.$5$campoEq$ordem$valorEq("jurisprudencia_prontas","titulo, ramo, assunto, query_url","tribunal","ramo",B.b.cS(d,"STF")?"STF":"STJ"),$async$a4q)
case 11:u=t.bI(f,new C.dN2(),y.R)
u=A.I(u,u.$ti.i("at.E"))
v=u
x=1
break
case 7:case 8:t=J
x=12
return A.b(u.$4$ascendente$ordem(B.b.cS(d,"STF")?"informativos_stf":"informativos_stj","edicao, processo, tema, ramo_direito, destaque, inteiro_teor",!1,"edicao"),$async$a4q)
case 12:u=t.bI(f,new C.dN3(),y.R)
u=A.I(u,u.$ti.i("at.E"))
v=u
x=1
break
case 9:case 10:t=J
x=13
return A.b(u.$6$ascendente$campoEq$ordem$valorEq("jurisprudencia_teses_edicoes","edicao, titulo, ramo, total_teses",!1,"tribunal","edicao",B.b.cS(d,"STF")?"STF":"STJ"),$async$a4q)
case 13:u=t.bI(f,new C.dN4(),y.R)
u=A.I(u,u.$ti.i("at.E"))
v=u
x=1
break
case 4:v=A.a([],y.b)
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$a4q,w)},
e86(d,e){var x,w=e.a
A:{if("PRONTAS_STF"===w){x=D.e_t
break A}if("PRONTAS_STJ"===w){x=D.e_u
break A}if("TESES_STF"===w){x=B.Uk
break A}if("TESES_STJ"===w){x=B.Ul
break A}x=B.b.S(w,"SUMULAS")
if(x){x=new C.b17(e,"",null)
break A}x=new C.apv(e,"",null)
break A}x=A.bn(new C.dMd(x),null,y.z)
A.af(d,!1).al(x)},
eo6(d){var x=null,w=y.d,v=A.I(new A.V(D.a8x,new C.dMj(),w),w.i("L.E"))
A.dI(B.y,x,new C.dMk(v,d),x,d,!0,!0,!0,B.HR,x,x,!1,!1,y.H)},
epG(d,e){var x=null,w=B.y.j(0.7),v=A.r(16),u=A.ai(B.f.j(0.12),1),t=A.r(16),s=A.am(d.e,d.Q,x,x,x,26),r=A.d(d.b,x,1,B.x,x,x,F.ex,x,x,x),q=d.z,p=d.c,o=y.p
return A.v(x,A.aG(!1,t,!0,new A.B(B.hx,A.F(A.a([new A.a9(48,48,s,x),B.U,A.a1(A.x(A.a([r,B.cz,A.d(q>0?""+q+" s\xfamulas \xb7 "+p:p,x,2,B.x,x,x,Q.fa,x,x,x)],o),B.n,x,B.aq,B.e,0,B.j),1),B.N,S.iT],o),B.i,x,B.d,B.e,0,x),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,e,x,x,x,x,x,x,x),B.h,x,R.tV,new A.t(w,x,u,v,x,x,B.l),x,x,x,B.bM,x,x,x,x)},
eZs(d){var x=null
return A.dI(B.y,x,new C.dSB(d),x,d,!0,!0,!0,B.HR,x,x,!1,!1,y.H)},
eN3(){return new C.Sc(null)},
Fv:function Fv(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
bR3:function bR3(){},
tX:function tX(d,e,f){this.a=d
this.b=e
this.c=f},
na:function na(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=f
_.e=g
_.f=h
_.r=i
_.w=j
_.x=k
_.y=l
_.z=m
_.Q=n},
dN5:function dN5(d){this.a=d},
dN2:function dN2(){},
dN3:function dN3(){},
dN4:function dN4(){},
dMd:function dMd(d){this.a=d},
dMj:function dMj(){},
dMk:function dMk(d,e){this.a=d
this.b=e},
dMi:function dMi(d,e){this.a=d
this.b=e},
dMg:function dMg(d){this.a=d},
dMh:function dMh(d,e,f){this.a=d
this.b=e
this.c=f},
aiE:function aiE(d,e,f){this.c=d
this.d=e
this.a=f},
c7a:function c7a(){},
c7b:function c7b(d,e,f){this.a=d
this.b=e
this.c=f},
dSB:function dSB(d){this.a=d},
dSA:function dSA(d){this.a=d},
dSx:function dSx(d){this.a=d},
dSy:function dSy(d){this.a=d},
dSz:function dSz(d,e){this.a=d
this.b=e},
Sc:function Sc(d){this.a=d},
bVa:function bVa(d){this.a=d},
bVb:function bVb(d){this.a=d},
aUX:function aUX(d,e){this.c=d
this.a=e},
cAY:function cAY(d){this.a=d},
b17:function b17(d,e,f){this.c=d
this.d=e
this.a=f},
alA:function alA(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
alB:function alB(d,e,f,g){var _=this
_.d=d
_.e=$
_.f=e
_.r=null
_.w=f
_.x=g
_.y=0
_.z=!0
_.Q=!1
_.as=null
_.at=0
_.ay=_.ax=""
_.c=_.a=null},
ctI:function ctI(d){this.a=d},
ctp:function ctp(d,e){this.a=d
this.b=e},
ctA:function ctA(d){this.a=d},
ctB:function ctB(d,e){this.a=d
this.b=e},
ctC:function ctC(d,e){this.a=d
this.b=e},
ctx:function ctx(d){this.a=d},
cty:function cty(d,e){this.a=d
this.b=e},
ctz:function ctz(d,e){this.a=d
this.b=e},
ctw:function ctw(d){this.a=d},
cto:function cto(d){this.a=d},
ctn:function ctn(d){this.a=d},
cth:function cth(d,e){this.a=d
this.b=e},
ctg:function ctg(){},
cti:function cti(d){this.a=d},
ctj:function ctj(d,e){this.a=d
this.b=e},
cte:function cte(d){this.a=d},
ctf:function ctf(){},
ctk:function ctk(d,e,f){this.a=d
this.b=e
this.c=f},
ctc:function ctc(d,e){this.a=d
this.b=e},
ctd:function ctd(){},
ctl:function ctl(d,e){this.a=d
this.b=e},
cta:function cta(d){this.a=d},
ctb:function ctb(){},
ctm:function ctm(d,e,f){this.a=d
this.b=e
this.c=f},
ct8:function ct8(d,e){this.a=d
this.b=e},
ct9:function ct9(){},
ctE:function ctE(d){this.a=d},
ctF:function ctF(d){this.a=d},
ctD:function ctD(){},
ctG:function ctG(d){this.a=d},
ctH:function ctH(d){this.a=d},
ctr:function ctr(d){this.a=d},
cts:function cts(d){this.a=d},
ctq:function ctq(d,e){this.a=d
this.b=e},
ctv:function ctv(d,e){this.a=d
this.b=e},
ctt:function ctt(d,e){this.a=d
this.b=e},
ctu:function ctu(d){this.a=d},
apv:function apv(d,e,f){this.c=d
this.d=e
this.a=f},
b0q:function b0q(){var _=this
_.e=_.d=$
_.c=_.a=null},
d7A:function d7A(d){this.a=d},
d7B:function d7B(d){this.a=d},
d7z:function d7z(d,e){this.a=d
this.b=e},
d7C:function d7C(d){this.a=d},
d7w:function d7w(d){this.a=d},
d7v:function d7v(d){this.a=d},
d7x:function d7x(d){this.a=d},
d7y:function d7y(d){this.a=d},
d7u:function d7u(d,e){this.a=d
this.b=e},
d7t:function d7t(d){this.a=d},
axq:function axq(d){this.a=d},
ag7:function ag7(d,e){this.c=d
this.a=e},
bWh:function bWh(d){this.a=d},
aIB:function aIB(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g}},D,R,S,E,A2,A3,H,A4,A5,I,T,A6,A7,K,A8,A9,P,U,V,Aa,Ab,Ac,Ad,Ae,Af,Ag,W,Ah,Ai
J=c[1]
A=c[0]
B=c[2]
L=c[286]
G=c[300]
X=c[655]
Y=c[310]
Z=c[431]
M=c[439]
A_=c[343]
N=c[436]
A0=c[344]
A1=c[9]
O=c[826]
Q=c[578]
F=c[488]
C=a.updateHolder(c[8],C)
D=c[821]
R=c[339]
S=c[696]
E=c[833]
A2=c[244]
A3=c[110]
H=c[280]
A4=c[235]
A5=c[216]
I=c[544]
T=c[824]
A6=c[823]
A7=c[825]
K=c[411]
A8=c[302]
A9=c[430]
P=c[146]
U=c[827]
V=c[170]
Aa=c[196]
Ab=c[828]
Ac=c[829]
Ad=c[831]
Ae=c[832]
Af=c[799]
Ag=c[147]
W=c[822]
Ah=c[550]
Ai=c[830]
C.Fv.prototype={
geb(){var x,w=this
switch(w.b){case"vinculante":x=w.c
x=B.b.q("S\xfamula Vinculante "+A.n(x==null?"":x))
break
case"proposta_vinculante":x=w.d
x=B.b.q("PSV "+A.n(x==null?"":x)+", proposta aprovada")
break
default:x=w.c
x=B.b.q("S\xfamula "+A.n(x==null?"":x)+" do "+w.a)
break}return x},
gaq(){return this.e}}
C.tX.prototype={
gaq(){return this.a}}
C.na.prototype={}
C.aiE.prototype={
A(d){var x,w,v,u=null,t=A.ad(d,B.X,y.w).w.a.a>=1024?56:16,s=A.a([],y.p)
for(x=B.c.gU(D.a8x),w=new A.jw(x,new C.c7a());w.t();){v=x.gC(0)
s.push(C.epG(v,new C.c7b(this,v,d)))}return A.bu(!0,u,s,this.c,u,new A.P(t,12,t,32),u,u,B.B,!1)}}
C.Sc.prototype={
A(d){var x=null,w=G.dM(d)?64:x,v=G.dM(d)?A.f5(x,new C.bVa(d)):x
return A.bD(A.eS(A.a([A.bd(x,x,x,x,D.a4r,x,x,new C.bVb(d),x,x,x,"Mais cole\xe7\xf5es",x)],y.p),B.L,x,x,x,x,D.a4j,v,w,x,D.epV,64),B.L,D.fr8,x,x,x)}}
C.aUX.prototype={
A(d){var x=null,w=A.ad(d,B.X,y.w).w,v=A.Dc(d),u=this.c,t=u.Q,s=y.O,r=y.p
return A.v(x,new A.aK(B.Q,x,B.Y,B.t,A.a([A.cN(0,new Ag.a7k(u.y,w.a.a>=1024,x),x,0,0,0),A.cN(0,new A.c8(new A.t(x,x,x,x,x,new A.aZ(B.a2,B.aE,B.O,A.a([A.aH(t,B.C,0.62).j(0.94),A.aH(t,B.C,0.42).j(0.74),t.j(0.3)],s),x,x),B.l),B.ax,x,x),x,0,0,0),A.b8(0,new A.c8(new A.t(x,x,x,x,x,new A.aZ(B.aQ,B.aW,B.O,A.a([t.j(0),t.j(0.88)],s),x,x),B.l),B.ax,x,x),120,x,0,0,x,x),A.cp(!1,new A.B(W.a1y,A.x(A.a([A.F(A.a([new A.dV(new C.cAY(d),"Voltar",x)],r),B.i,x,B.d,B.e,0,x),B.bJ,new A.a9(260,x,A.x(A.a([A.d(u.x.toUpperCase(),x,x,x,x,x,W.axw,x,x,x),B.ai,A.d(u.w.toUpperCase(),x,x,x,x,x,A.ae(x,x,B.f.j(0.9),x,x,x,x,x,x,x,x,14,x,x,B.V,x,1.25,!0,x,0.6,x,x,x,x,x,x),x,x,x),B.ai,A.d(""+u.z+" s\xfamulas \xb7 "+u.c,x,2,B.x,x,x,A.ae(x,x,B.f.j(0.8),x,x,x,x,x,x,x,x,11,x,x,x,x,1.3,!0,x,x,x,x,x,x,x,x),x,x,x)],r),B.n,x,B.d,B.e,0,B.j),x)],r),B.n,x,B.d,B.e,0,B.j),x),B.W,!0)],r),x),B.a0,x,x,Ah.xg,x,v,x,x,x,x,x,x)}}
C.b17.prototype={
A(d){var x=null,w=this.c
return A.bD(x,B.L,new C.alA(w,this.d,new C.aUX(w,x),x),x,x,x)}}
C.alA.prototype={
J(){var x=null
return new C.alB(A.ix(0,!0,x,x),A.jE(!0,x,!0,!0,x,x,!1),A.a([],y.X),A.a([],y.s))}}
C.alB.prototype={
gBW(){var x,w=this.e
if(w===$){x=this.a.d
w=this.e=new A.cq(new A.eu(x,B.dE,B.cu),$.aA())}return w},
gaDB(){return B.b.q(this.gBW().a.a).length!==0||this.ax.length!==0||this.ay.length!==0},
a1(){var x=this
x.a7()
x.d.aj(0,new C.ctI(x))
x.po()
x.a07()},
m(){var x=this,w=x.r
if(w!=null)w.V(0)
x.d.m()
w=x.gBW()
w.a4$=$.aA()
w.Y$=0
x.f.m()
x.Z()},
a07(){var x=0,w=A.m(y.H),v=1,u=[],t=this,s,r,q
var $async$a07=A.i(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.b(C.dQW(t.a.c),$async$a07)
case 6:s=e
if(t.c!=null)t.l(new C.ctp(t,s))
v=1
x=5
break
case 3:v=2
q=u.pop()
x=5
break
case 2:x=1
break
case 5:return A.k(null,w)
case 1:return A.j(u.at(-1),w)}})
return A.l($async$a07,w)},
po(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$po=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:l=++s.at
s.l(new C.ctA(s))
u=4
p=s.a.c
o=s.gBW().a.a
n=s.ax
x=7
return A.b(C.au5(o,p,0,s.ay,n,"",""),$async$po)
case 7:r=e
if(s.c==null||!J.D(l,s.at)){x=1
break}s.l(new C.ctB(s,r))
u=2
x=6
break
case 4:u=3
k=t.pop()
q=A.a3(k)
if(s.c==null||!J.D(l,s.at)){x=1
break}s.l(new C.ctC(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$po,w)},
Rz(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$Rz=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.z||s.Q||J.aq(s.w)>=s.y||s.as!=null){x=1
break}r=s.at
s.l(new C.ctx(s))
u=4
o=s.a.c
n=J.aq(s.w)
m=s.gBW().a.a
l=s.ax
x=7
return A.b(C.au5(m,o,n,s.ay,l,"",""),$async$Rz)
case 7:q=e
if(s.c==null||!J.D(r,s.at)){x=1
break}s.l(new C.cty(s,q))
u=2
x=6
break
case 4:u=3
j=t.pop()
p=A.a3(j)
if(s.c==null||!J.D(r,s.at)){x=1
break}s.l(new C.ctz(s,p))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Rz,w)},
aGO(){var x=this
x.gBW().cm(0,B.bO)
x.l(new C.ctw(x))
x.po()},
bdx(){var x=null,w=this.c
w.toString
A.dI(B.y,x,new C.cto(this),x,w,!0,!0,!0,B.HR,x,x,!1,!1,y.H)},
A(d){var x,w,v,u=this,t=null,s="Buscar n\xfamero, tema, ramo ou artigo",r=A.ad(d,B.X,y.w).w.a.a>=1024?56:16,q=u.ax.length!==0||u.ay.length!==0,p=u.d,o=y.p,n=A.a([],o)
n.push(new H.dm(u.a.e,t))
x=u.gBW()
w=A.ae(t,t,B.f.j(0.5),t,t,t,t,t,t,t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t)
v=x.a.a.length===0?t:A.bd(t,t,t,t,A6.EW,t,t,new C.ctE(u),t,t,t,"Limpar busca",t)
v=A.a1(A.d5(t,B.u,!1,t,!0,B.t,t,A.d7(),x,t,t,t,t,t,2,A.en(t,new A.cb(4,A.r(999),B.A),t,t,t,t,t,t,!0,t,t,t,t,t,t,B.y,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,w,s,t,t,t,t,t,t,t,t,t,t,!0,!0,!1,t,T.Pn,t,t,t,t,t,t,v,t,t,t,t,t,t),B.E,!0,t,t,!0,t,!1,u.f,B.aT,t,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,new C.ctF(u),t,new C.ctG(u),t,!1,t,t,!1,t,!0,t,B.ao,t,t,t,t,t,t,t,t,t,t,t,B.bu,!0,B.ag,t,B.b0,t,B.kj,t,t),1)
x=q?B.an.j(0.28):B.y
w=A.ai(q?B.an:B.a1,1)
n.push(new H.dm(new A.B(new A.P(r,14,r,10),A.F(A.a([v,B.N,A.b4(t,!0,t,A.aG(!1,t,!0,A.v(t,A.am(A7.OL,q?K.fO:B.f,t,t,t,22),B.h,t,t,new A.t(x,t,w,t,t,t,B.af),t,48,t,t,t,t,t,48),B.b8,!0,t,t,t,t,t,t,t,t,t,t,t,u.gbdw(),t,t,t,t,t,t,t),!1,t,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,t,t,t,t,"Filtros de situa\xe7\xe3o e ramo",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.S,t)],o),B.i,t,B.d,B.e,0,t),t),t))
if(u.z)x="Carregando s\xfamulas..."
else{x=u.y
w=x===1?"s\xfamula":"s\xfamulas"
w=""+x+" "+w
x=w}x=A.a([A.a1(A.d(x,t,t,t,t,t,X.J8,t,t,t),1)],o)
if(u.gaDB())x.push(A.ds(D.ett,t,t,t,u.gbE5(),t,t))
n.push(new H.dm(new A.B(new A.P(r,4,r,8),A.F(x,B.i,t,B.d,B.e,0,t),t),t))
n.push(u.bpI(r))
n=A3.e3m(u.gaj6(),t,H.oc(t,p,B.fH,t,n))
x=u.a.c.Q
return new A.aK(B.Q,t,B.Y,B.t,A.a([n,A4.HW("sumulas-vade",x,320,new C.ctH(u),t,s,p),A5.a72(D.fn6,x,24,p)],o),t)},
a2N(d,e,f){var x=null,w=A.d(d,x,x,x,x,x,x,x,x,x)
return new A.B(A9.iO,A8.kk(B.y,x,w,x,A.ae(x,x,e?O.ZO:B.f,x,x,x,x,x,x,x,x,13,x,x,B.q,x,x,!0,x,x,x,x,x,x,x,x),new C.ctr(f),x,e,K.fO,new A.bl(A.r(999),B.A),!1,B.bk),x)},
bpI(d){var x,w,v,u=this,t=null
if(u.z){x=y.p
w=A.a([],x)
for(v=0;v<5;++v)w.push(D.dn7)
return new A.iJ(new A.P(d,0,d,0),new A.ry(A.aIG(A.a([P.eg0(!0,B.y,t,A.x(w,B.i,t,B.d,B.e,0,B.j),B.ba)],x),!0,!0,!0),t),t)}if(u.as!=null&&J.bG(u.w))return V.a_L(A.aP(new A.B(I.jx,A.x(A.a([D.byc,B.z,D.ewQ,B.M,D.etL,B.J,P.bc8(6,u.gaj6(),t,D.ekf,U.Nq,"Tentar de novo")],y.p),B.i,t,B.d,B.F,0,B.j),t),t,t,t),!1)
if(J.bG(u.w))return D.dXG
x=J.aq(u.w)
w=J.aq(u.w)<u.y||u.as!=null?1:0
return new A.iJ(new A.P(d,0,d,70),new A.ry(new A.po(new C.cts(u),x+w,!0,!0,!0,0,A.xI(),t),t),t)},
bmA(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=d.r,k=C.eoH(l),j=d.c
if(j==null)j=d.d
x=j==null?"PSV":A.n(j)
switch(d.b){case"vinculante":w="VINC"
break
case"proposta_vinculante":w="PSV"
break
default:w=d.a
break}v=d.geb()
u=C.e0R(l)
t=B.y.j(0.7)
s=A.r(16)
r=A.ai(B.f.j(0.12),1)
q=A.r(16)
p=A.r(12)
o=y.p
p=A.v(m,A.x(A.a([new A.cM(B.aV,B.v,B.h,new A.B(Ab.yw,A.d(x,m,1,m,m,m,D.eaY,m,m,m),m),m),B.aO,A.d(w,m,1,m,m,m,A.ae(m,m,B.f.j(0.85),m,m,m,m,m,m,m,m,8,m,m,B.V,m,1,!0,m,1.2,m,m,m,m,m,m),m,m,m)],o),B.i,m,B.aq,B.e,0,B.j),B.h,m,m,new A.t(m,m,m,p,m,D.c3C,B.l),m,48,m,m,m,m,m,48)
w=A.yY(B.c3,m,m,2,B.x,m,m,!0,m,A.bB(A.a([A.bB(m,m,m,m,m,m,m,m,m,Z.bY,d.geb()),Ac.IN,A.bB(m,m,m,m,m,m,m,m,m,m,d.f)],y.k),m,m,m,m,m,m,m,m,D.e3W,m),B.ag,m,m,B.aM,B.bE)
l=A.a([C.e0R(l)],y.s)
n=d.as
if(n.length!==0)l.push(n)
n=d.at
if(n.length!==0)l.push(B.c.gN(n))
return A.b4(m,!0,m,A.v(m,A.aG(!1,q,!0,new A.B(B.hx,A.F(A.a([p,B.U,A.a1(A.x(A.a([w,B.aa,A.d(B.c.a5(l," \xb7 "),m,1,B.x,m,m,A.ae(m,m,k,m,m,m,m,m,m,m,m,11.5,m,m,B.q,m,m,!0,m,m,m,m,m,m,m,m),m,m,m)],o),B.n,m,B.aq,B.e,0,B.j),1),B.N,S.iT],o),B.i,m,B.d,B.e,0,m),m),m,!0,m,m,m,m,m,m,m,m,m,m,m,new C.ctq(this,d),m,m,m,m,m,m,m),B.h,m,R.tV,new A.t(t,m,r,s,m,m,B.l),m,m,m,B.bM,m,m,m,m),!1,m,m,m,m,!1,m,!1,m,m,m,m,m,m,m,m,m,m,m,m,v+", "+u,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,B.S,m)},
aj7(d,e){var x=null,w=e.j(0.14),v=A.r(999)
return A.v(x,A.d(d,x,x,x,x,x,A.ae(x,x,e,x,x,x,x,x,x,x,x,11,x,x,B.q,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),B.h,x,x,new A.t(w,x,x,v,x,x,B.l),x,x,x,x,B.he,x,x,x)},
br3(d){var x=null,w=this.c
w.toString
A.dI(B.y,x,new C.ctv(this,d),x,w,!0,!0,!0,B.pV,x,x,!1,!1,y.H)},
a32(d,e){var x=null
return new A.B(B.fR,A.x(A.a([A.d(d.toUpperCase(),x,x,x,x,x,D.axo,x,x,x),B.aa,L.ju(e,x,x,A.ae(x,x,B.f.j(0.82),x,x,x,x,x,x,x,x,14,x,x,x,x,1.5,!0,x,x,x,x,x,x,x,x),x)],y.p),B.n,x,B.d,B.e,0,B.j),x)}}
C.apv.prototype={
J(){return new C.b0q()}}
C.b0q.prototype={
A(d){var x,w=this,v=null,u=G.dM(d)?64:v,t=G.dM(d)?A.f5(v,new C.d7A(d)):v
u=A.eS(v,B.L,v,v,v,v,D.a4j,t,u,v,A.d(w.a.c.b,v,1,B.x,v,v,Ai.ayc,v,v,v),64)
t=A.ae(v,v,B.f.j(0.5),v,v,v,v,v,v,v,v,v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v)
t=A.d5(v,B.u,!1,v,!0,B.t,v,A.d7(),v,v,v,v,v,v,2,A.en(v,new A.cb(4,A.r(999),B.A),v,v,v,v,v,v,!0,v,v,v,v,v,v,B.y,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,t,"Buscar nesta cole\xe7\xe3o",v,v,v,v,v,v,v,v,v,v,!0,!0,!1,v,T.Pn,v,v,v,v,v,v,v,v,v,v,v,v,v),B.E,!0,v,v,!0,v,!1,v,B.aT,v,v,v,v,v,v,v,v,v,1,v,v,!1,"\u2022",v,new C.d7B(w),v,v,v,!1,v,v,!1,v,!0,v,B.ao,v,v,v,v,v,v,v,v,v,v,v,B.bu,!0,B.ag,v,B.b0,v,v,v,v)
x=w.d
if(x===$)x=w.d=C.a4q(w.a.c.a)
return A.bD(u,B.L,A.x(A.a([new A.B(D.b8S,t,v),A.a1(A.tm(new C.d7C(w),x,y.l),1)],y.p),B.i,v,B.d,B.e,0,B.j),v,v,v)}}
C.axq.prototype={
A(d){return new C.aIB(1/0,84,18,null)}}
C.ag7.prototype={
A(d){return new A.cT("Pesquisas prontas "+this.c,A.ebe(),new C.bWh(this),null)}}
C.aIB.prototype={
A(d){var x=null
return A.v(x,x,B.h,x,x,new A.t(B.C,x,x,A.r(this.e),x,x,B.l),x,this.d,x,x,x,x,x,this.c)}}
var z=a.updateTypes(["tX(X<c,@>)","C(na)","aa<~>()","~()","~(na)","h(A,fV<O<tX>>)","C(tX)","LQ()","c(T?)","Fv(X<c,@>)"])
C.bR3.prototype={
$1(d){return d.length!==0},
$S:1}
C.dN5.prototype={
b_K(d,e,f,g,h,i){var x=0,w=A.m(y.D),v,u=this,t,s,r,q,p,o,n,m,l,k
var $async$$6$ascendente$campoEq$ordem$valorEq=A.i(function(j,a0){if(j===1)return A.j(a0,w)
for(;;)switch(x){case 0:l=A.a([],y.t)
t=y.P,s=g!=null,r=u.a,q=i!=null,p=0
case 3:o=r.a3(d).aB(0,e)
n=p+100
k=J
x=6
return A.b((s&&q?o.ab(g,i):o).cl(0,h,f).iV(p,n-1).aH(0,B.dq),$async$$6$ascendente$campoEq$ordem$valorEq)
case 6:m=k.dB(a0,t)
B.c.v(l,m)
if(m.gD(m)<100){x=5
break}case 4:p=n
x=3
break
case 5:v=l
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$$6$ascendente$campoEq$ordem$valorEq,w)},
$6$ascendente$campoEq$ordem$valorEq(d,e,f,g,h,i){return this.b_K(d,e,f,g,h,i)},
$5$campoEq$ordem$valorEq(d,e,f,g,h){return this.$6$ascendente$campoEq$ordem$valorEq(d,e,!0,f,g,h)},
$4$ascendente$ordem(d,e,f,g){return this.$6$ascendente$campoEq$ordem$valorEq(d,e,f,null,g,null)},
$S:1536}
C.dN2.prototype={
$1(d){var x=J.S(d),w=C.ke(x.h(d,"titulo")),v=C.ke(x.h(d,"assunto")).length===0?C.ke(x.h(d,"ramo")):C.ke(x.h(d,"assunto"))
return new C.tX(w,v,C.ke(x.h(d,"ramo")))},
$S:z+0}
C.dN3.prototype={
$1(d){var x="destaque",w=J.S(d),v=C.ke(w.h(d,"tema")).length===0?"Informativo "+A.n(w.h(d,"edicao")):C.ke(w.h(d,"tema")),u=C.ke(w.h(d,x)).length===0?C.ke(w.h(d,"inteiro_teor")):C.ke(w.h(d,x))
return new C.tX(v,u,"Edi\xe7\xe3o "+A.n(w.h(d,"edicao"))+" \xb7 "+C.ke(w.h(d,"ramo_direito")))},
$S:z+0}
C.dN4.prototype={
$1(d){var x=J.S(d),w=A.n(x.h(d,"edicao")),v=C.ke(x.h(d,"titulo")),u=x.h(d,"total_teses")
return new C.tX("Edi\xe7\xe3o "+w+", "+v,A.n(u==null?0:u)+" teses consolidadas nesta edi\xe7\xe3o.",C.ke(x.h(d,"ramo")))},
$S:z+0}
C.dMd.prototype={
$1(d){return this.a},
$S:23}
C.dMj.prototype={
$1(d){return!B.b.S(d.a,"SUMULAS")},
$S:z+1}
C.dMk.prototype={
$1(d){return A.Xs(new C.dMi(this.a,this.b),!1,0.82,null,0.96,0.25)},
$S:192}
C.dMi.prototype={
$2(d,e){var x,w,v,u,t,s=null,r=y.p
r=A.a([A.aP(A.v(s,s,B.h,s,s,new A.t(B.f.j(0.35),s,s,A.r(999),s,s,B.l),s,5,s,s,s,s,s,44),s,s,s),B.J,A.F(A.a([D.a4n,B.ah,D.bbx,A.bd(s,s,s,s,N.eK,s,s,new C.dMg(d),s,s,s,"Fechar",s)],r),B.i,s,B.d,B.e,0,s),B.z],r)
for(x=this.a,w=x.length,v=this.b,u=0;u<x.length;x.length===w||(0,A.J)(x),++u){t=x[u]
r.push(C.epG(t,new C.dMh(d,v,t)))}return A.bu(!0,s,r,e,s,B.pd,s,s,B.B,!1)},
$S:384}
C.dMg.prototype={
$0(){return A.af(this.a,!1).cb()},
$S:0}
C.dMh.prototype={
$0(){A.af(this.a,!1).cb()
C.e86(this.b,this.c)},
$S:0}
C.c7a.prototype={
$1(d){return B.b.S(d.a,"SUMULAS")},
$S:z+1}
C.c7b.prototype={
$0(){var x=this.a.d,w=this.b
return x!=null?x.$1(w):C.e86(this.c,w)},
$S:0}
C.dSB.prototype={
$1(d){return A.Xs(new C.dSA(this.a),!1,0.72,null,0.96,0.5)},
$S:192}
C.dSA.prototype={
$2(d,e){var x=null,w=y.p
return A.cp(!0,A.x(A.a([B.z,A.aP(A.v(x,x,B.h,x,x,new A.t(B.f.j(0.35),x,x,A.r(999),x,x,B.l),x,5,x,x,x,x,x,44),x,x,x),new A.B(D.b6M,A.F(A.a([D.a4n,B.ah,D.bau,A.bd(x,x,x,x,D.a4r,x,x,new C.dSx(d),x,x,x,"Mais cole\xe7\xf5es",x),A.bd(x,x,x,x,N.eK,x,x,new C.dSy(d),x,x,x,"Fechar",x)],w),B.i,x,B.d,B.e,0,x),x),A.a1(new C.aiE(e,new C.dSz(d,this.a),x),1)],w),B.i,x,B.d,B.e,0,B.j),B.W,!1)},
$S:1537}
C.dSx.prototype={
$0(){return C.eo6(this.a)},
$S:0}
C.dSy.prototype={
$0(){return A.af(this.a,!1).cb()},
$S:0}
C.dSz.prototype={
$1(d){A.af(this.a,!1).cb()
C.e86(this.b,d)},
$S:z+4}
C.bVa.prototype={
$0(){return A.dy(this.a)},
$S:0}
C.bVb.prototype={
$0(){return C.eo6(this.a)},
$S:0}
C.cAY.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
C.ctI.prototype={
$0(){var x=this.a,w=B.c.gd9(x.d.f)
if(Math.max(w.gnT()-w.giA(),0)<700)x.Rz()},
$S:0}
C.ctp.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.ctA.prototype={
$0(){var x=this.a
x.z=!0
x.as=null},
$S:0}
C.ctB.prototype={
$0(){var x=this.a,w=this.b
x.w=w.a
x.y=w.b
x.z=!1},
$S:0}
C.ctC.prototype={
$0(){var x=this.a
x.as=this.b
x.z=!1},
$S:0}
C.ctx.prototype={
$0(){return this.a.Q=!0},
$S:0}
C.cty.prototype={
$0(){var x=this.a,w=A.I(x.w,y._),v=w
w=this.b
J.em(v,w.a)
x.w=v
x.y=w.b
x.Q=!1},
$S:0}
C.ctz.prototype={
$0(){var x=this.a
x.as=this.b
x.Q=!1},
$S:0}
C.ctw.prototype={
$0(){var x=this.a
x.ay=x.ax=""},
$S:0}
C.cto.prototype={
$1(d){return new A.lB(new C.ctn(this.a),null)},
$S:78}
C.ctn.prototype={
$2(d,e){var x,w,v,u,t=null,s=A.aP(A.v(t,t,B.h,t,t,new A.t(B.f.j(0.35),t,t,A.r(999),t,t,B.l),t,5,t,t,t,t,t,44),t,t,t),r=y.p,q=A.a([D.bav],r),p=this.a
if(p.gaDB())q.push(A.ds(D.el5,t,t,t,new C.cth(p,e),t,t))
q.push(A.bd(t,t,t,t,N.eK,t,t,new C.cti(d),t,t,t,"Fechar",t))
q=A.F(q,B.i,t,B.d,B.e,0,t)
x=A.a([p.a2N("Todas",p.ax.length===0,new C.ctj(p,e))],r)
for(w=0;w<6;++w){v=D.cfj[w]
x.push(p.a2N(C.e0R(v),p.ax===v,new C.ctk(p,v,e)))}s=A.a([s,B.J,q,B.M,D.end,B.a_,A.cH(B.aH,x,B.b1,t,8,8)],r)
if(J.ch(p.x)){q=A.a([p.a2N("Todos",p.ay.length===0,new C.ctl(p,e))],r)
for(x=J.ag(p.x);x.t();){u=x.gC(x)
q.push(p.a2N(u,p.ay===u,new C.ctm(p,u,e)))}B.c.v(s,A.a([B.aR,D.eqc,B.a_,A.cH(B.aH,q,B.b1,t,8,8)],r))}return A.cp(!0,A.dp(A.x(s,B.n,t,B.d,B.e,0,B.j),t,B.E,t,B.pd,t,t,!1,B.B),B.W,!0)},
$S:197}
C.cth.prototype={
$0(){this.a.aGO()
this.b.$1(new C.ctg())},
$S:0}
C.ctg.prototype={
$0(){},
$S:0}
C.cti.prototype={
$0(){return A.af(this.a,!1).cb()},
$S:0}
C.ctj.prototype={
$0(){var x=this.a
x.l(new C.cte(x))
this.b.$1(new C.ctf())
x.po()},
$S:0}
C.cte.prototype={
$0(){return this.a.ax=""},
$S:0}
C.ctf.prototype={
$0(){},
$S:0}
C.ctk.prototype={
$0(){var x=this.a
x.l(new C.ctc(x,this.b))
this.c.$1(new C.ctd())
x.po()},
$S:0}
C.ctc.prototype={
$0(){return this.a.ax=this.b},
$S:0}
C.ctd.prototype={
$0(){},
$S:0}
C.ctl.prototype={
$0(){var x=this.a
x.l(new C.cta(x))
this.b.$1(new C.ctb())
x.po()},
$S:0}
C.cta.prototype={
$0(){return this.a.ay=""},
$S:0}
C.ctb.prototype={
$0(){},
$S:0}
C.ctm.prototype={
$0(){var x=this.a
x.l(new C.ct8(x,this.b))
this.c.$1(new C.ct9())
x.po()},
$S:0}
C.ct8.prototype={
$0(){return this.a.ay=this.b},
$S:0}
C.ct9.prototype={
$0(){},
$S:0}
C.ctE.prototype={
$0(){var x=this.a
x.gBW().cm(0,B.bO)
x.po()},
$S:0}
C.ctF.prototype={
$1(d){var x,w=this.a
w.l(new C.ctD())
x=w.r
if(x!=null)x.V(0)
w.r=A.cD(B.hT,w.gaj6())},
$S:2}
C.ctD.prototype={
$0(){},
$S:0}
C.ctG.prototype={
$1(d){return this.a.po()},
$S:2}
C.ctH.prototype={
$0(){var x=this.a
return A2.Ae(x.d,x.f)},
$S:0}
C.ctr.prototype={
$1(d){return this.a.$0()},
$S:6}
C.cts.prototype={
$2(d,e){var x=null,w=this.a
if(e===J.aq(w.w))return new A.B(B.yi,A.aP(w.as!=null?P.bc8(6,w.gbG3(),x,D.egX,U.Nq,"Tentar carregar mais"):D.aQ9,x,x,x),x)
return w.bmA(J.w(w.w,e))},
$S:27}
C.ctq.prototype={
$0(){return this.a.br3(this.b)},
$S:0}
C.ctv.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=A.ad(d,B.X,y.w).w,p=A.aP(A.v(r,r,B.h,r,r,new A.t(B.f.j(0.35),r,r,A.r(999),r,r,B.l),r,5,r,r,r,r,r,44),r,r,r),o=this.a,n=this.b,m=n.r,l=y.p
m=A.a([o.aj7(n.a,K.fO),o.aj7(C.e0R(m),C.eoH(m))],l)
x=n.as
if(x.length!==0)m.push(o.aj7(x,B.b9))
p=A.a([p,B.by,A.cH(B.aH,m,B.b1,r,6,6),B.z,A.d(n.geb(),r,r,r,r,r,D.e7k,r,r,r)],l)
m=n.e
if(m.length!==0)B.c.v(p,A.a([B.ai,A.d(m,r,r,r,r,r,D.e7G,r,r,r)],l))
p.push(B.by)
p.push(L.ju(n.f,r,r,A.ae(r,r,B.f.j(0.92),r,r,r,r,r,r,r,r,16,r,r,B.q,r,1.65,!0,r,r,r,r,r,r,r,r),r))
m=n.at
if(m.length!==0){x=A.a([],l)
for(w=m.length,v=0;v<m.length;m.length===w||(0,A.J)(m),++v){u=m[v]
t=B.bZ.j(0.14)
s=new A.ao(999,999)
x.push(A.v(r,A.d(u,r,r,r,r,r,new A.u(!0,B.bZ,r,r,r,r,11,B.q,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r),r,r,r),B.h,r,r,new A.t(t,r,r,new A.aD(s,s,s,s),r,r,B.l),r,r,r,r,B.he,r,r,r))}B.c.v(p,A.a([B.cS,D.eqI,B.M,A.cH(B.aH,x,B.b1,r,6,6)],l))}p.push(B.cS)
m=n.w
if(m.length!==0)p.push(o.a32("Situa\xe7\xe3o e observa\xe7\xe3o",m))
m=n.Q
if(m.length!==0)p.push(o.a32("\xd3rg\xe3o",m))
m=n.x
if(m.length!==0)p.push(o.a32("Publica\xe7\xe3o",m))
m=n.y
if(m.length!==0)p.push(o.a32("Refer\xeancia",m))
p.push(B.z)
o=A.a([Y.dd(Ad.Pm,r,Ae.ayp,new C.ctt(n,d),r)],l)
if(n.z.length!==0)o.push(A.fA(Af.EX,r,D.eis,new C.ctu(n),r))
p.push(A.cH(B.aH,o,B.b1,r,10,10))
return A.cp(!0,new A.a9(r,q.a.b*0.86,A.bu(!0,r,p,r,r,D.b8H,r,r,B.B,!1),r),B.W,!0)},
$S:51}
C.ctt.prototype={
$0(){var x=0,w=A.m(y.H),v=this,u
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(A.oa(new A.mP(u.geb()+"\n\n"+u.f)),$async$$0)
case 2:u=v.b
if(u.e!=null)u.a0(y.q).f.aQ(D.dYV)
return A.k(null,w)}})
return A.l($async$$0,w)},
$S:3}
C.ctu.prototype={
$0(){var x=0,w=A.m(y.H),v=this,u
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:u=A.jT(v.a.z)
x=u!=null?2:3
break
case 2:x=4
return A.b(A.je(u,B.ei,null),$async$$0)
case 4:case 3:return A.k(null,w)}})
return A.l($async$$0,w)},
$S:3}
C.d7A.prototype={
$0(){return A.dy(this.a)},
$S:0}
C.d7B.prototype={
$1(d){var x=this.a
return x.l(new C.d7z(x,d))},
$S:2}
C.d7z.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.d7C.prototype={
$2(d,e){var x,w,v,u,t,s=null
if(e.a===B.uv){x=A.a([],y.p)
for(w=0;w<5;++w){v=new A.ao(18,18)
x.push(A.v(s,s,B.h,s,s,new A.t(B.y,s,s,new A.aD(v,v,v,v),s,s,B.l),s,96,s,B.bm,s,s,s,s))}return A.bu(!0,s,x,s,s,B.lp,s,s,B.B,!1)}if(e.c!=null)return A.aP(new A.B(I.jx,A.x(A.a([D.epf,B.a8,A.cK(B.cM,s,new C.d7w(this.a),s)],y.p),B.i,s,B.d,B.F,0,B.j),s),s,s,s)
x=this.a
u=x.e
x=B.b.q(u===$?x.e=x.a.d:u)
v=e.b
if(v==null)v=A.a([],y.b)
x=J.bM(v,new C.d7x(x.toLowerCase()))
t=A.I(x,x.$ti.i("L.E"))
x=t.length
if(x===0)return D.aRl
return A.jO(!0,s,s,new C.d7y(t),x,s,s,s,D.b8y,s,s,B.B)},
$S:z+5}
C.d7w.prototype={
$0(){var x=this.a
return x.l(new C.d7v(x))},
$S:0}
C.d7v.prototype={
$0(){var x=this.a
return x.d=C.a4q(x.a.c.a)},
$S:0}
C.d7x.prototype={
$1(d){var x=this.a
return x.length===0||B.b.k(d.a.toLowerCase(),x)||B.b.k(d.b.toLowerCase(),x)||B.b.k(d.c.toLowerCase(),x)},
$S:z+6}
C.d7y.prototype={
$2(d,e){var x=null,w=this.a[e],v=A.r(18),u=A.r(18),t=A.ai(B.a1,1),s=y.p,r=A.a([A.d(w.a,x,x,x,x,x,F.ex,x,x,x)],s),q=w.c
if(q.length!==0)B.c.v(r,A.a([B.aa,A.d(q,x,x,x,x,x,D.e9H,x,x,x)],s))
r.push(B.M)
r.push(A.d(w.b,x,3,B.x,x,x,A.ae(x,x,B.f.j(0.65),x,x,x,x,x,x,x,x,13.5,x,x,B.q,x,1.5,!0,x,x,x,x,x,x,x,x),x,x,x))
return A.aG(!1,v,!0,A.v(x,A.x(r,B.n,x,B.d,B.e,0,B.j),B.h,x,x,new A.t(B.y,x,t,u,x,x,B.l),x,x,x,B.bm,B.ee,x,x,x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new C.d7u(d,w),x,x,x,x,x,x,x)},
$S:231}
C.d7u.prototype={
$0(){var x=null
return A.dI(B.y,x,new C.d7t(this.b),x,this.a,!0,!0,!0,B.pV,x,x,!1,!1,y.H)},
$S:0}
C.d7t.prototype={
$1(d){var x=null,w=this.a
return new A.a9(x,A.ad(d,B.X,y.w).w.a.b*0.82,A.bu(!0,x,A.a([A.d(w.c,x,x,x,x,x,D.axo,x,x,x),B.M,A.d(w.a,x,x,x,x,x,B.km,x,x,x),B.J,L.ju(w.b,x,x,A.ae(x,x,B.f.j(0.88),x,x,x,x,x,x,x,x,15.5,x,x,B.q,x,1.65,!0,x,x,x,x,x,x,x,x),x)],y.p),x,x,D.b8M,x,x,B.B,!1),x)},
$S:143}
C.bWh.prototype={
$0(){A.cx("jurisprudencia_profunda")
return A1.eNu(this.a.c)},
$S:z+7};(function installTearOffs(){var x=a._static_1,w=a._instance_0u
x(C,"f4_","ke",8)
x(C,"f3Z","eM3",9)
var v
w(v=C.alB.prototype,"gaj6","po",2)
w(v,"gbG3","Rz",2)
w(v,"gbE5","aGO",3)
w(v,"gbdw","bdx",3)})();(function inheritance(){var x=a.inheritMany
x(A.T,[C.Fv,C.tX,C.na])
x(A.bA,[C.bR3,C.dN5,C.dN2,C.dN3,C.dN4,C.dMd,C.dMj,C.dMk,C.c7a,C.dSB,C.dSz,C.cto,C.ctF,C.ctG,C.ctr,C.ctv,C.d7B,C.d7x,C.d7t])
x(A.co,[C.dMi,C.dSA,C.ctn,C.cts,C.d7C,C.d7y])
x(A.c7,[C.dMg,C.dMh,C.c7b,C.dSx,C.dSy,C.bVa,C.bVb,C.cAY,C.ctI,C.ctp,C.ctA,C.ctB,C.ctC,C.ctx,C.cty,C.ctz,C.ctw,C.cth,C.ctg,C.cti,C.ctj,C.cte,C.ctf,C.ctk,C.ctc,C.ctd,C.ctl,C.cta,C.ctb,C.ctm,C.ct8,C.ct9,C.ctE,C.ctD,C.ctH,C.ctq,C.ctt,C.ctu,C.d7A,C.d7z,C.d7w,C.d7v,C.d7u,C.bWh])
x(A.R,[C.aiE,C.Sc,C.aUX,C.b17,C.axq,C.ag7,C.aIB])
x(A.Q,[C.alA,C.apv])
x(A.Z,[C.alB,C.b0q])})()
A.bm(b.typeUniverse,JSON.parse('{"alA":{"Q":[],"h":[]},"apv":{"Q":[],"h":[]},"aiE":{"R":[],"h":[]},"Sc":{"R":[],"h":[]},"aUX":{"R":[],"h":[]},"b17":{"R":[],"h":[]},"alB":{"Z":["alA"]},"b0q":{"Z":["apv"]},"axq":{"R":[],"h":[]},"ag7":{"R":[],"h":[]},"aIB":{"R":[],"h":[]}}'))
var y=(function rtii(){var x=A.G
return{O:x("o<E>"),k:x("o<fQ>"),t:x("o<X<c,@>>"),s:x("o<c>"),X:x("o<Fv>"),p:x("o<h>"),b:x("o<tX>"),D:x("O<X<c,@>>"),a:x("O<c>"),l:x("O<tX>"),j:x("O<@>"),P:x("X<c,@>"),w:x("dc"),h:x("+itens,total(O<Fv>,p)"),N:x("c"),_:x("Fv"),d:x("V<na>"),R:x("tX"),q:x("fC"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aQ9=new Aa.WE(44,B.an,null)
D.elH=new A.H("Nenhum item retornou da base agora nesta cole\xe7\xe3o.",null,B.bQ,B.I,null,null,null,null,null,null,null)
D.dmC=new A.B(I.jx,D.elH,null)
D.aRl=new A.cV(B.v,null,null,D.dmC,null)
D.b6M=new A.P(16,10,8,0)
D.b8y=new A.P(24,0,24,60)
D.b8H=new A.P(24,18,24,40)
D.b8M=new A.P(24,24,24,40)
D.b8S=new A.P(24,8,24,14)
D.eke=new A.H("S\xfamulas",null,M.fl,null,null,null,null,null,null,null,null)
D.eqt=new A.H("Vinculantes, STF, STJ, TST, TSE e STM",null,Q.fa,null,null,null,B.x,null,1,null,null)
D.czG=x([D.eke,D.eqt],y.p)
D.b_U=new A.ee(B.B,B.d,B.e,B.n,null,B.j,null,0,D.czG,null)
D.bau=new A.aQ(1,B.P,D.b_U,null)
D.emS=new A.H("Filtros",null,M.fl,null,null,null,null,null,null,null,null)
D.bav=new A.aQ(1,B.P,D.emS,null)
D.evX=new A.H("Mais cole\xe7\xf5es",null,M.fl,null,null,null,null,null,null,null,null)
D.bbx=new A.aQ(1,B.P,D.evX,null)
D.a4j=new A.i7(24,null,null,null,null,B.f,null,null,null)
D.a4n=new A.a7(B.ck,24,B.an,null,null,null)
D.a4r=new A.a7(B.Eq,null,B.f,null,null,null)
D.byc=new A.a7(B.mm,40,B.a4,null,null,null)
D.cbu=x([B.nl,B.an],y.O)
D.c3C=new A.aZ(B.a2,B.aE,B.O,D.cbu,null,null)
D.frC=new C.na("SUMULAS_VINCULANTES","Vinculantes","Vinculantes para todo o Judici\xe1rio e Administra\xe7\xe3o P\xfablica",B.er,"STF",E.agt,"S\xfamulas Vinculantes","SV","cf88",64,B.o)
D.frx=new C.na("SUMULAS_STF","STF","Supremo Tribunal Federal, jurisprud\xeancia constitucional",B.eg,"STF",E.mG,"S\xfamulas do STF","STF","cf88",736,B.an)
D.frt=new C.na("SUMULAS_STJ","STJ","Superior Tribunal de Justi\xe7a, uniformiza\xe7\xe3o infraconstitucional",B.c8,"STJ",E.mG,"S\xfamulas do STJ","STJ","cpc",676,B.bl)
D.frw=new C.na("SUMULAS_TST","TST","Tribunal Superior do Trabalho, Direito e Processo do Trabalho",B.il,"TST",E.mG,"S\xfamulas do TST","TST","clt",463,B.fe)
D.frA=new C.na("SUMULAS_TSE","TSE","Tribunal Superior Eleitoral, Direito Eleitoral",B.nR,"TSE",E.mG,"S\xfamulas do TSE","TSE","ce",73,B.jY)
D.frB=new C.na("SUMULAS_STM","STM","Superior Tribunal Militar, Direito Penal e Processual Militar",B.P0,"STM",E.mG,"S\xfamulas do STM","STM","cpm",18,B.xJ)
D.fry=new C.na("PRONTAS_STF","Jurisprud\xeancias prontas, STF","Colet\xe2neas tem\xe1ticas do Supremo Tribunal Federal",B.ck,null,B.u,"","","default",0,B.an)
D.fru=new C.na("PRONTAS_STJ","Jurisprud\xeancias prontas, STJ","Colet\xe2neas tem\xe1ticas do Superior Tribunal de Justi\xe7a",B.ck,null,B.u,"","","default",0,B.an)
D.frz=new C.na("INFORMATIVOS_STJ","Informativos do STJ","Boletins peri\xf3dicos com os principais julgados do STJ",B.bW,null,B.u,"","","default",0,B.an)
D.frr=new C.na("INFORMATIVOS_STF","Informativos do STF","Boletins peri\xf3dicos com os principais julgados do STF",B.bW,null,B.u,"","","default",0,B.an)
D.frv=new C.na("TESES_STJ","Jurisprud\xeancia em Teses, STJ","Teses consolidadas do STJ organizadas por edi\xe7\xe3o e ramo do direito",O.OS,null,B.u,"","","default",0,B.an)
D.frs=new C.na("TESES_STF","Jurisprud\xeancia em Teses, STF","Teses consolidadas do STF organizadas por edi\xe7\xe3o e ramo do direito",O.OS,null,B.u,"","","default",0,B.an)
D.a8x=x([D.frC,D.frx,D.frt,D.frw,D.frA,D.frB,D.fry,D.fru,D.frz,D.frr,D.frv,D.frs],A.G("o<na>"))
D.cfj=x(["vigente","cancelada","alterada","superada","parcialmente_cancelada","pendente_publicacao"],y.s)
D.aPw=new C.axq(null)
D.dn7=new A.B(B.bM,D.aPw,null)
D.eww=new A.H("Nenhuma s\xfamula encontrada com esses filtros.",null,B.bQ,B.I,null,null,null,null,null,null,null)
D.dno=new A.B(I.jx,D.eww,null)
D.aRh=new A.cV(B.v,null,null,D.dno,null)
D.dXG=new V.afi(D.aRh,!1,null)
D.ehQ=new A.H("S\xfamula copiada",null,null,null,null,null,null,null,null,null,null)
D.dYV=new A.et(D.ehQ,null,null,null,null,null,null,null,null,null,null,null,null,B.ab,!1,null,null,null,B.t,null)
D.e_t=new C.ag7("STF",null)
D.e_u=new C.ag7("STJ",null)
D.e3W=new A.u(!0,B.a4,null,null,null,null,12.5,B.q,null,null,null,null,1.375,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7k=new A.u(!0,B.f,null,null,null,null,24,B.d3,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7G=new A.u(!0,B.an,null,null,null,null,15,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e9H=new A.u(!0,B.an,null,null,null,null,11.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axo=new A.u(!0,K.fO,null,null,null,null,11,B.V,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eaY=new A.u(!0,B.f,null,null,null,null,16,B.q,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.egX=new A.H("Tentar carregar mais",null,B.bu,null,null,null,null,null,null,null,null)
D.eis=new A.H("Fonte oficial",null,null,null,null,null,null,null,null,null,null)
D.ekf=new A.H("Tentar de novo",null,B.bu,null,null,null,null,null,null,null,null)
D.el5=new A.H("Limpar tudo",null,null,null,null,null,null,null,null,null,null)
D.end=new A.H("Situa\xe7\xe3o",null,F.ex,null,null,null,null,null,null,null,null)
D.epf=new A.H("Esta cole\xe7\xe3o ainda n\xe3o retornou da base.",null,B.bu,B.I,null,null,null,null,null,null,null)
D.epV=new A.H("S\xfamulas",null,B.iE,null,null,null,B.x,null,1,null,null)
D.eqc=new A.H("Ramo do Direito",null,F.ex,null,null,null,null,null,null,null,null)
D.eqI=new A.H("Artigos relacionados",null,F.ex,null,null,null,null,null,null,null,null)
D.ett=new A.H("Limpar filtros",null,null,null,null,null,null,null,null,null,null)
D.etL=new A.H("Confira a conex\xe3o e tente de novo.",null,B.bQ,B.I,null,null,null,null,null,null,null)
D.ewQ=new A.H("N\xe3o consegui carregar as s\xfamulas agora.",null,B.Ve,B.I,null,null,null,null,null,null,null)
D.fn6=new A.z("voltar-topo-sumulas",A.G("z<c>"))
D.fr8=new C.aiE(null,null,null)})()};
(a=>{a["GCLJ7rvyUUC65Y4Wo59ndhRijkQ="]=a.current})($__dart_deferred_initializers__);