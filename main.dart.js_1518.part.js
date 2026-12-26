((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,T,U,H,V,M,W,B={azQ:function azQ(d,e,f){this.a=d
this.b=e
this.c=f},aG1:function aG1(d,e){this.c=d
this.a=e},
kV(d){var x=d==null?null:C.b.q(J.a0(d))
return x==null?"":x},
qH(d){var x
if(typeof d=="number")x=C.k.aa(d)
else{x=A.bb(B.kV(d),null)
if(x==null)x=0}return x},
e8H(d){return A.h5(C.m.p(d),A.U("(\\d)(?=(\\d{3})+$)",!0,!1,!1,!1),new B.dO9(),null)},
b5j(d){var x=J.w(d,"exam")
if(y.f.b(x))return B.kV(J.w(x,"name"))
return""},
f1D(d){var x=J.S(d)
return!C.b.k((B.b5j(d)+" "+B.kV(x.h(d,"titulo"))+" "+B.kV(x.h(d,"origem_conteudo"))).toLowerCase(),"conceitu")},
b6b(d){var x=B.b5j(d),w=x.toLowerCase()
if(C.b.k(w,"oab")||C.b.k(w,"exame de ordem"))return"OAB"
if(C.b.k(w,"conceituais"))return""
return x},
b7d(d){var x,w,v,u,t,s=B.b6b(d),r=J.S(d),q=B.kV(r.h(d,"year")),p=C.b.q(C.b.cD(B.kV(r.h(d,"titulo")),A.U("^\\d+\\.\\s*",!0,!1,!1,!1),""))
if(p.length===0){x=B.kV(r.h(d,"prova_url"))
if(x.length!==0&&!C.b.S(x,"http")){r=C.b.dv(x,A.U("\\s*[-\u2013\u2014]\\s*",!0,!1,!1,!1))
w=A.a2(r).i("V<1>")
v=A.I(new A.V(r,new B.e26(),w),w.i("L.E"))
r=v.length
if(r>=3){r=A.bV(v,1,null,A.a2(v).c).bK(0,new B.e27(q))
u=A.I(r,r.$ti.i("L.E"))
if(u.length!==0)p=C.c.a5(u," \u2022 ")}else p=r===2&&C.c.gN(v).length<=12?C.b.q(v[1]):x}}if(p.length!==0){if(s.length===0)return p
if(C.b.S(p.toLowerCase(),s.toLowerCase()))return p
if(s==="OAB"){r=C.b.cD(p,A.U("\\bOAB\\b",!0,!1,!1,!1),"")
t=C.b.q(A.a5(r,"  "," "))}else t=p
return s+" \u2022 "+t}if(s.length!==0)return q.length===0?s:s+" ("+q+")"
return q.length===0?"Simulado Oficial":"Simulado Oficial ("+q+")"},
erW(d,e){var x,w=A.a([],y.s)
if(B.b5j(d).length!==0)w.push(B.b5j(d))
x=J.S(d)
if(B.kV(x.h(d,"year")).length!==0)w.push(B.kV(x.h(d,"year")))
if(e>0)w.push(B.e8H(e)+" quest\xf5es")
return C.c.a5(w," \u2022 ")},
erl(d){var x=J.S(d)
return(B.b7d(d)+" "+B.kV(x.h(d,"titulo"))+" "+B.b6b(d)+" "+B.b5j(d)+" "+B.kV(x.h(d,"year"))).toLowerCase()},
eZB(d){var x,w,v,u,t,s,r,q,p,o=J.bM(d,B.ebp())
d=A.I(o,o.$ti.i("L.E"))
o=y.N
x=y.D
w=A.K(o,x)
for(v=d.length,u=0;u<d.length;d.length===v||(0,A.J)(d),++u){t=d[u]
s=B.b6b(t)
r=s.length===0?"Outros simulados":s
J.bf(w.bu(0,r,new B.dSM()),t)}v=w.$ti.i("by<1,2>")
q=A.I(new A.by(w,v),v.i("L.E"))
C.c.bh(q,new B.dSN())
o=A.K(o,x)
for(x=q.length,u=0;u<q.length;q.length===x||(0,A.J)(q),++u){p=q[u]
o.n(0,p.a,p.b)}return o},
dO9:function dO9(){},
e26:function e26(){},
e27:function e27(d){this.a=d},
dSM:function dSM(){},
dSN:function dSN(){},
Gj:function Gj(d){this.a=d},
aoR:function aoR(d,e){var _=this
_.d=!0
_.e=!1
_.f=d
_.r=e
_.w=0
_.c=_.a=null},
cPf:function cPf(){},
cPg:function cPg(d,e){this.a=d
this.b=e},
cPe:function cPe(){},
cPh:function cPh(d){this.a=d},
cPd:function cPd(){},
cPi:function cPi(d,e){this.a=d
this.b=e},
cPc:function cPc(){},
cPj:function cPj(d,e){this.a=d
this.b=e},
cPb:function cPb(){},
cPB:function cPB(){},
cPa:function cPa(){},
cPk:function cPk(){},
cPs:function cPs(d){this.a=d},
cPt:function cPt(){},
cPu:function cPu(){},
cPv:function cPv(d){this.a=d},
cPr:function cPr(d){this.a=d},
cPw:function cPw(d,e,f){this.a=d
this.b=e
this.c=f},
cPx:function cPx(d){this.a=d},
cPn:function cPn(){},
cPo:function cPo(d){this.a=d},
cPp:function cPp(d){this.a=d},
cPq:function cPq(d){this.a=d},
cPm:function cPm(d,e){this.a=d
this.b=e},
cPl:function cPl(d){this.a=d},
cPz:function cPz(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cPy:function cPy(d){this.a=d},
cP9:function cP9(d,e){this.a=d
this.b=e},
cP6:function cP6(d){this.a=d},
cP7:function cP7(d){this.a=d},
cP8:function cP8(d,e,f){this.a=d
this.b=e
this.c=f},
cPA:function cPA(d){this.a=d},
cPC:function cPC(d,e,f){this.a=d
this.b=e
this.c=f},
cP5:function cP5(d,e){this.a=d
this.b=e},
cP2:function cP2(){},
cP3:function cP3(){},
cP4:function cP4(){},
cOZ:function cOZ(){},
cP_:function cP_(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cOM:function cOM(){},
cON:function cON(){},
cOO:function cOO(){},
cP1:function cP1(){},
cP0:function cP0(d){this.a=d},
cOL:function cOL(d,e,f){this.a=d
this.b=e
this.c=f},
cOK:function cOK(d,e){this.a=d
this.b=e},
cOR:function cOR(d){this.a=d},
cOS:function cOS(d){this.a=d},
cOT:function cOT(d){this.a=d},
cOU:function cOU(d){this.a=d},
cOV:function cOV(d){this.a=d},
cOW:function cOW(d){this.a=d},
cOX:function cOX(d){this.a=d},
cOY:function cOY(d){this.a=d},
cOP:function cOP(d){this.a=d},
cOQ:function cOQ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cOJ:function cOJ(d){this.a=d},
cPF:function cPF(d){this.a=d},
cPG:function cPG(d){this.a=d},
cPH:function cPH(d){this.a=d},
cPI:function cPI(d){this.a=d},
cPJ:function cPJ(d){this.a=d},
cPL:function cPL(d,e,f){this.a=d
this.b=e
this.c=f},
cPE:function cPE(d,e){this.a=d
this.b=e},
cPD:function cPD(d){this.a=d},
cPK:function cPK(d){this.a=d},
Sv:function Sv(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b15:function b15(){this.d=""
this.c=this.a=null},
dDX:function dDX(d){this.a=d},
dDY:function dDY(d){this.a=d},
dDZ:function dDZ(d){this.a=d},
dDW:function dDW(d,e){this.a=d
this.b=e},
dE_:function dE_(d,e){this.a=d
this.b=e},
dDV:function dDV(d,e){this.a=d
this.b=e},
crH(d){var x,w,v,u=y.Q,t=A.I(A.h1(d,0,y.A),u)
C.c.bh(t,new B.crI())
x=A.K(y.K,y.S)
for(u=A.h1(t,0,u),t=J.ag(u.a),u=u.b,w=new A.fP(t,u);w.t();){v=w.c
v=v>=0?new A.W(u+v,t.gC(t)):A.az(A.de())
x.n(0,v.b.b.a,v.a)}return x},
tq:function tq(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aaU:function aaU(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
aT2:function aT2(d){var _=this
_.d=$
_.e=d
_.c=_.a=null},
crI:function crI(){},
crK:function crK(d){this.a=d},
crJ:function crJ(d){this.a=d},
all:function all(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aT1:function aT1(d,e,f,g){var _=this
_.f=_.e=_.d=$
_.r=!1
_.b4$=d
_.b2$=e
_.bS$=f
_.b6$=g
_.c=_.a=null},
crG:function crG(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
asH:function asH(){}},D,X,Y,Z,I,A_,A0,A1,A2,A3,A4,A5,N,A6,A7,A8,O,P,A9,Q,R,Aa,Ab,K,Ac,S,Ad,F,L,G,E,Ae,Af,Ag
J=c[1]
A=c[0]
C=c[2]
T=c[1093]
U=c[303]
H=c[391]
V=c[295]
M=c[300]
W=c[881]
B=a.updateHolder(c[117],B)
D=c[1089]
X=c[317]
Y=c[232]
Z=c[420]
I=c[310]
A_=c[640]
A0=c[343]
A1=c[404]
A2=c[309]
A3=c[308]
A4=c[307]
A5=c[302]
N=c[319]
A6=c[857]
A7=c[924]
A8=c[333]
O=c[342]
P=c[458]
A9=c[653]
Q=c[239]
R=c[78]
Aa=c[226]
Ab=c[433]
K=c[311]
Ac=c[884]
S=c[399]
Ad=c[213]
F=c[1090]
L=c[1091]
G=c[325]
E=c[241]
Ae=c[1075]
Af=c[397]
Ag=c[1092]
B.azQ.prototype={}
B.aG1.prototype={
A(d){var x,w,v,u,t=null,s=A.a([],y.I)
for(x=this.c,w=x.length,v=0;v<x.length;x.length===w||(0,A.J)(x),++v){u=x[v]
s.push(new B.tq(u.a,u.b,u.c,t,!1))}return new B.aaU(s,62,6,18,t,t,t,P.dg,t)},
gdz(){return P.dg}}
B.Gj.prototype={
J(){return new B.aoR(K.bi,K.bi)}}
B.aoR.prototype={
gaMZ(){var x,w
try{x=$.b5().b
x===$&&A.e()
return x}catch(w){return null}},
a1(){this.a7()
this.Dz()},
Dz(){return this.blI()},
blI(){var x=0,w=A.m(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$Dz=A.i(function(a0,a1){if(a0===1)return A.j(a1,w)
for(;;)switch(x){case 0:f={}
x=3
return A.b(A.bj(),$async$Dz)
case 3:e=a1
if(J.bG(u.f)){t=A.bh(J.w(e.a,"simulados_catalogo_cache_v2_reais"))
if(t!=null&&t.length!==0)try{r=J.fx(y.j.a(C.R.bx(0,t,null)),y.f)
r=A.eU(r,new B.cPf(),r.$ti.i("L.E"),y.P)
q=A.N(r).i("V<L.E>")
p=A.I(new A.V(r,B.ebp(),q),q.i("L.E"))
s=p
if(J.aq(s)!==0&&u.c!=null)u.l(new B.cPg(u,s))}catch(d){}}n=u.gaMZ()
f.a=u.f
r=y.t
m=f.b=A.a([],r)
x=n!=null?4:6
break
case 4:q=n.gaO().e.a
q=q==null?null:q.r
l=q==null?null:q.a
x=7
return A.b(A.eG(A.a([new B.cPh(n).$0(),new B.cPi(l,n).$0()],y.G),!1,y.X),$async$Dz)
case 7:k=a1
q=J.S(k)
j=y.v
i=j.a(q.h(k,0))
x=i!=null&&J.ch(i)?8:9
break
case 8:f.a=i
x=10
return A.b(e.aW("String","simulados_catalogo_cache_v2_reais",C.R.bn(i,null)),$async$Dz)
case 10:case 9:h=j.a(q.h(k,1))
q=f.b=h==null?m:h
x=5
break
case 6:q=m
case 5:if(J.bG(q)){g=A.eE(J.w(e.a,"simulados_resolvidos_local"))
if(g==null)g=0
if(g>0)f.b=A.a([A.a6(["total_questoes",0,"acertos",0,"local",g],y.N,y.z)],r)}if(u.c==null){x=1
break}u.l(new B.cPj(f,u))
case 1:return A.k(v,w)}})
return A.l($async$Dz,w)},
bNs(d){return B.qH(J.w(d,"questoes_count"))},
gaL3(){return J.kI(this.r,0,new B.cPB())},
gam3(){return J.kI(this.r,0,new B.cPa())},
ga1s(){return J.kI(this.r,0,new B.cPk())},
qS(d,e,f){return this.bCt(d,e,f)},
am4(d){return this.qS(C.u,d,null)},
bCt(b6,b7,b8){var x=0,w=A.m(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$qS=A.i(function(b9,c0){if(b9===1){t.push(c0)
x=u}for(;;)switch(x){case 0:if(r.e){x=1
break}A.wm()
r.l(new B.cPs(r))
u=4
a1={}
a2=y.M
a1.a=A.a([],a2)
q=r.gaMZ()
x=q!=null&&b7!=null?7:8
break
case 7:a3=J.S(b7)
p=B.kV(a3.h(b7,"fonte_tipo"))==="questoes"
o=B.qH(a3.h(b7,"questoes_count"))
a4=b8==null
if(a4)a5=o>0?o:500
else a5=b8
n=a5
m=C.m.K(C.k.es(n/500),1,10)
l=A.a([],y.J)
for(k=0;k<m;++k)if(p){a6=q.a3("questoes").aB(0,"id, enunciado, alt_a, alt_b, alt_c, alt_d, alt_e, gabarito_oficial, gabarito_comentado, comentario_ia, disciplina, assunto, tema_central, ano, banca, cargo, prova, texto_associado, imagem_url").ab("ativo",!0)
a7=a6.f6(a6.f9("origem_conteudo","in.("+a6.ph(["concursos","policiais"])+")"))
a8=A.hp("supabase.postgrest")
a9=a3.h(b7,"prova_chave")
a9=a9==null?null:C.b.q(J.a0(a9))
if(a9==null)a9=""
a9=new A.lu(a7.a,a7.b,a8,a6.$ti).ab("prova",a9)
a6=a3.h(b7,"year")
if(typeof a6=="number")a6=C.k.aa(a6)
else{a6=a6==null?null:C.b.q(J.a0(a6))
a6=A.bb(a6==null?"":a6,null)
if(a6==null)a6=0}a6=a9.ab("ano",a6)
a9=a3.h(b7,"cargo_original")
a7=a9==null?null:C.b.q(J.a0(a9))
a6=a6.ab("cargo",a7==null?"":a7)
a7=a3.h(b7,"banca")
a7=a7==null?null:C.b.q(J.a0(a7))
J.bf(l,a6.ab("banca",a7==null?"":a7).cl(0,"id",!0).iV(k*500,k*500+499))}else J.bf(l,q.a3("simulado_questions").aB(0,"id, text, options, correct_comment, incorrect_comment, image_url, disciplina, assunto, gabarito, numero_questao, base_legal, topico").ab("simulado_id",a3.h(b7,"id")).cl(0,"numero_questao",!0).iV(k*500,k*500+499))
x=9
return A.b(A.eG(l,!1,y.D),$async$qS)
case 9:j=c0
i=A.a([],a2)
for(l=J.ag(j),a2=y.f,a3=y.Y;l.t();){h=l.gC(l)
a6=J.fx(h,a2)
a6=A.eU(a6,new B.cPt(),a6.$ti.i("L.E"),a3)
a7=A.N(a6).i("V<L.E>")
J.em(i,new A.V(new A.V(a6,new B.cPu(),a7),new B.cPv(b6),a7.i("V<L.E>")))}b0=i
a1.a=b0
if(!a4&&J.aq(b0)>b8)a1.a=J.oL(a1.a,b8).bv(0)
case 8:x=J.bG(a1.a)&&b7==null?10:11
break
case 10:r.a.toString
b5=a1
x=12
return A.b(new Q.KT().mX(R.yd(C.d4,null,null,C.u,C.u,b6,!0,null,null,null,C.u,"sortear",!1,b8==null?20:b8,!1,C.u,C.u)),$async$qS)
case 12:b5.a=c0
case 11:if(r.c==null){s=[1]
x=5
break}if(J.bG(a1.a)){r.c.a0(y.q).f.aQ(D.dYR)
s=[1]
x=5
break}x=13
return A.b(A.bj(),$async$qS)
case 13:g=c0
l=A.eE(J.w(g.a,"simulados_resolvidos_local"))
if(l==null)l=0
x=14
return A.b(g.aW("Int","simulados_resolvidos_local",l+1),$async$qS)
case 14:l=q
if(l==null)b1=null
else{l=l.gaO().e.a
l=l==null?null:l.r
b1=l==null?null:l.a}f=b1
x=q!=null&&f!=null?15:16
break
case 15:u=18
l=q.a3("user_simulados_historico")
i=b7==null
if(B.kV(i?null:J.w(b7,"fonte_tipo"))==="questoes")i=null
else i=i?null:J.w(b7,"id")
x=21
return A.b(l.eM(0,A.a6(["user_id",f,"simulado_id",i,"total_questoes",J.aq(a1.a),"acertos",0,"status","em_andamento","started_at",new A.aN(Date.now(),0,!1).cd()],y.N,y.z)),$async$qS)
case 21:u=4
x=20
break
case 18:u=17
b3=t.pop()
e=A.a3(b3)
d=A.al(b3)
x=20
break
case 17:x=4
break
case 20:case 16:l=r.c
if(l==null){s=[1]
x=5
break}x=22
return A.b(A.af(l,!1).al(A.bn(new B.cPw(a1,r,b7),null,y.z)),$async$qS)
case 22:x=23
return A.b(r.Dz(),$async$qS)
case 23:s.push(6)
x=5
break
case 4:u=3
b4=t.pop()
a0=A.a3(b4)
l=r.c
if(l!=null)l.a0(y.q).f.aQ(A.cZ(null,null,null,null,null,C.t,null,A.d("N\xe3o carregou o simulado agora. "+A.n(a0),null,null,null,null,null,null,null,null,null),null,C.ab,null,null,null,null,null,null,null,null,null,null))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.l(new B.cPx(r))
x=s.pop()
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$qS,w)},
amk(d,e,f){var x=null,w=y.p
return A.a1(A.aG(!1,x,!0,new A.B(C.p9,A.x(A.a([A.F(A.a([A.d(d,x,x,x,x,x,F.Va,x,x,x),F.Pl],w),C.i,x,C.aq,C.e,0,x),A.d(e,x,x,x,x,x,C.hn,x,x,x)],w),C.i,x,C.d,C.e,0,C.j),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,x),1)},
bT0(){var x=this,w=null,v=y.p,u=A.a([A.cN(0,new A.bK(C.aE,w,w,A.r4(C.v,A.dY("assets/images/praticar/praticar-simulados.webp",C.b2,w,w,w,w,new B.cPn(),!1,C.b5,C.cT,!0,w,w,w,w,w),w,0.44),w),w,0,0,0),new A.B(F.Nv,A.F(A.a([D.dWE,C.cd,D.bbh],v),C.i,w,C.d,C.e,0,w),w)],v),t=x.amk("SIMULADOS",""+J.aq(x.f),new B.cPo(x)),s=x.w
s=s===0?"\u2014":B.e8H(s)
return A.v(w,A.x(A.a([new A.aK(C.Q,w,C.Y,C.t,u,w),A.v(w,A.F(A.a([t,x.amk("QUEST\xd5ES",s,new B.cPp(x)),x.amk("RESOLVIDOS",""+x.gaL3(),new B.cPq(x))],v),C.i,w,C.d,C.e,0,w),C.h,w,w,F.KP,w,w,w,w,w,w,w,w)],v),C.i,w,C.d,C.e,0,C.j),C.h,w,w,D.aLN,w,w,w,w,w,w,w,w)},
a5g(d,e,f,g){return new Ad.W2(e,A.am(f,C.lj,null,null,null,28),g,new A.z("simulado-atalho-"+d,y.O))},
bT_(d,e){var x=null,w=this.c
w.toString
A.dI(D.aZ4,x,new B.cPm(e,d),x,w,!0,!0,!0,Z.dL,x,x,!1,!1,y.H)},
aN_(d,e,f,g){var x=this.c
x.toString
return A.af(x,!1).al(A.bn(new B.cPz(d,e,f,g),null,y.z))},
aev(){var x=this.f
this.aN_("PROVAS OFICIAIS","Buscar por cargo, t\xedtulo, \xf3rg\xe3o, banca ou ano","simulado-provas-busca",new B.cP9(this,x))},
aJS(d){return A.eW(J.bM(this.f,new B.cPA(d)))},
aOt(d){var x,w="total_questoes",v=this.aJS(d)
if(v!=null)return B.b7d(v)
x=J.S(d)
return B.qH(x.h(d,w))===0?"Simulado resolvido neste aparelho":""+B.qH(x.h(d,"acertos"))+" de "+B.qH(x.h(d,w))+" acertos"},
aNJ(d){var x,w="total_questoes",v=J.S(d)
if(B.kV(v.h(d,"status"))==="em_andamento")x="Em andamento, toque para retomar a edi\xe7\xe3o"
else x=B.kV(v.h(d,"status")).length===0?"Sess\xe3o salva":"Finalizado"
if(B.qH(v.h(d,w))===0)return x
return x+" \xb7 "+B.qH(v.h(d,"acertos"))+" de "+B.qH(v.h(d,w))+" acertos"},
bC2(d){var x,w,v,u,t=E.ia(d),s=A.a([],y.t)
for(x=J.ag(this.r),w=t.length!==0;x.t();){v=x.gC(x)
if(w){u=E.ia(this.aOt(v)+" "+this.aNJ(v))
u=A.dn(u,t,0)}else u=!0
if(u)s.push(v)}return s},
bVi(d,e){var x=null,w=A.r(18),v=C.f.j(0.04),u=A.d(this.aOt(d),x,x,x,x,x,C.bj,x,x,x)
return new A.B(C.bm,A.is(!1,x,x,x,!0,x,x,x,!0,x,x,D.bvF,x,x,x,x,new B.cPC(this,d,e),!1,x,x,new A.bl(w,C.bk),x,x,A.d(this.aNJ(d),x,x,x,x,x,x,x,x,x),v,u,C.kP,x),x)},
bY6(d,e){var x,w
if(J.ch(this.r))x="Nenhuma sess\xe3o encontrada para essa busca."
else switch(d){case"revisao":x="Nenhum simulado para revisar ainda. Inicie um simulado e ele aparece aqui para retomar."
break
case"desempenho":x="Nenhuma quest\xe3o de simulado respondida ainda. Seu desempenho aparece aqui depois do primeiro simulado."
break
default:x="Nenhuma sess\xe3o salva ainda. Inicie um simulado para ela aparecer aqui."
break}switch(d){case"revisao":w=A7.yU
break
case"desempenho":w=C.f6
break
default:w=C.e7
break}return new E.l9(x,w,null)},
a5f(d){var x
switch(d){case"desempenho":x=D.dLD
break
case"revisao":x=D.dKA
break
default:x=D.dK8
break}this.aN_(x.a,x.b,x.c,new B.cP5(this,d))},
bdv(){var x,w,v,u={},t=y.N,s=A.K(t,y.D)
for(x=J.ag(this.f);x.t();){w=x.gC(x)
v=B.b6b(w).length===0?"Geral":B.b6b(w)
J.bf(s.bu(0,v,new B.cOZ()),w)}u.a=s.a===0?"":new A.bz(s,s.$ti.i("bz<1>")).gN(0)
u.b=null
u.c=!1
u.d=null
this.bT_(new A.lB(new B.cP_(u,this,s,A.as(t)),null),"Filtro R\xe1pido de Simulados")},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=A.eS(Ae.Gh,C.L,j,!0,0,j,j,A.f5(j,new B.cPF(d)),64,j,D.epI,j)
if(k.d)x=A8.fM
else{x=k.bT0()
w=C.y.j(0.6)
v=A.r(24)
u=A.ai(C.a1,1)
t=y.p
s=A.F(A.a([A.v(j,j,C.h,j,j,new A.t(C.cA,j,j,A.r(99),j,j,C.l),j,22,j,j,j,j,j,4),C.ah,D.emk],t),C.i,j,C.d,C.e,0,j)
r=A.c_(C.cA,j,j,j,j,j,j,j,j,j,new A.bl(A.r(16),C.A),j,j,j)
q=k.e
p=q?j:k.gbdu()
w=A.a([A.v(j,A.x(A.a([s,C.ai,D.dmo,C.J,new A.a9(1/0,60,I.dd(L.a4y,D.flL,A.d(q?"Carregando":"Filtro R\xe1pido",j,j,j,j,j,S.jR,j,j,j),p,r),j)],t),C.n,j,C.d,C.e,0,C.j),C.h,j,j,new A.t(w,j,u,v,j,j,C.l),j,j,j,j,C.ao,j,j,j),C.J,A.F(A.a([k.a5g("historico","Hist\xf3rico",C.e7,new B.cPG(k)),k.a5g("provas","Provas Oficiais",C.pj,new B.cPH(k)),k.a5g("revisao","Revis\xe3o",C.yN,new B.cPI(k)),k.a5g("desempenho","Desempenho",L.a39,new B.cPJ(k))],t),C.i,j,C.d,C.e,0,j),C.iA,A.F(A.a([A.v(j,j,C.h,j,j,new A.t(C.cA,j,j,A.r(99),j,j,C.l),j,16,j,j,j,j,j,4),C.ah,D.ehG],t),C.i,j,C.d,C.e,0,j),C.z],t)
if(J.bG(k.f))w.push(D.ehR)
else for(v=B.eZB(k.f),v=new A.by(v,A.N(v).i("by<1,2>")).gU(0),u=y.O;v.t();){o=v.d
s=o.a
r=new A.ao(16,16)
q=new A.ao(16,16)
n=new A.av(C.a1,1,C.D,-1)
p=A.d(s,j,j,j,j,j,C.dx,j,j,j)
m=o.b
l=J.S(m)
w.push(new A.B(C.bm,A.aG(!1,new A.aD(r,r,r,r),!0,A.v(j,A.F(A.a([D.bym,C.cd,new A.aQ(1,C.P,A.x(A.a([p,C.cz,A.d(""+l.gD(m)+" simulados \u2022 "+B.e8H(l.c1(m,0,new B.cPK(k)))+" quest\xf5es",j,j,j,j,j,D.Jo,j,j,j)],t),C.n,j,C.d,C.e,0,C.j),j),D.ewK,C.lx],t),C.i,j,C.d,C.e,0,j),C.h,j,j,new A.t(C.y,j,new A.br(n,n,n,n),new A.aD(q,q,q,q),j,j,C.l),j,j,j,j,C.ad,j,j,j),j,!0,j,j,j,j,new A.z("simulado-cargo-card-"+s,u),j,j,j,j,j,j,new B.cPL(k,d,o),j,j,j,j,j,j,j),j))}x=A.bu(!0,j,A.a([x,new A.B(D.b6s,A.x(w,C.as,j,C.d,C.e,0,C.j),j)],t),j,j,C.W,j,j,C.B,!1)}return A.bD(i,C.L,A.aP(new A.b6(N.kq,x,j),j,j,j),j,j,j)}}
B.Sv.prototype={
J(){return new B.b15()},
cf1(d){return this.e.$1(d)},
c_o(d){return this.f.$1(d)}}
B.b15.prototype={
A(d){var x,w,v,u=this,t=null,s=u.d,r=u.a
if(s.length===0)x=r.d
else{s=J.bM(r.d,new B.dDX(u))
x=A.I(s,s.$ti.i("L.E"))}s=M.dM(d)?64:t
r=M.dM(d)?A.f5(t,new B.dDY(d)):t
s=A.eS(t,C.L,t,!0,0,t,t,r,s,t,A.d(u.a.c.toUpperCase(),t,t,t,t,t,D.efA,t,t,t),t)
r=C.f.j(0.05)
r=A.d5(t,C.u,!1,t,!0,C.t,t,A.d7(),t,t,t,t,t,t,2,A.en(t,new A.cb(4,A.r(14),C.bk),t,t,t,t,t,t,!0,new A.cb(4,A.r(14),C.bk),t,t,t,t,t,r,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,t,"Buscar simulado, edi\xe7\xe3o ou ano...",t,t,t,t,t,t,t,t,t,t,!0,!0,!1,t,Af.vd,t,t,t,t,t,t,t,t,t,t,t,t,t),C.E,!0,t,t,!0,t,!1,t,C.aT,t,t,t,D.fiw,t,t,t,t,t,1,t,t,!1,"\u2022",t,new B.dDZ(u),t,t,t,!1,t,t,!1,t,!0,t,C.ao,t,t,t,t,t,t,t,t,t,t,t,t,!0,C.ag,t,C.b0,t,t,t,t)
w=J.S(x)
v=A.d(""+w.gD(x)+" simulados de "+u.a.c,t,t,t,t,t,G.bg,t,t,t)
return A.bD(s,C.L,A.aP(new A.b6(N.kq,A.x(A.a([new A.B(D.b6o,r,t),new A.B(D.b6j,new A.bK(C.a2,t,t,v,t),t),A.a1(w.gae(x)?D.aRQ:A.jO(!0,t,t,new B.dE_(u,x),w.gD(x),t,t,t,D.b6t,t,t,C.B),1)],y.p),C.i,t,C.d,C.e,0,C.j),t),t,t,t),t,t,t)}}
B.tq.prototype={
gbI(d){return this.b}}
B.aaU.prototype={
J(){return new B.aT2(A.K(y.K,y.S))}}
B.aT2.prototype={
ga4m(){var x=this.d
return x===$?this.d=B.crH(this.a.c):x},
aI(d){var x,w,v,u,t,s,r,q=this
q.aS(d)
x=B.crH(q.a.c)
w=A.N(x).i("by<1,2>")
if(new A.by(x,w).cK(0,new B.crK(q))&&x.a===q.ga4m().a)return
v=A.K(y.K,y.S)
for(w=new A.by(x,w).gU(0);w.t();){u=w.d
t=u.a
s=q.d
r=(s===$?q.d=B.crH(q.a.c):s).h(0,t)
if(r==null)r=u.b
v.n(0,t,r-u.b)}q.e=v
q.d=x},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.a,j=k.d+k.e
k=A.I(k.c,y.A)
C.c.bh(k,new B.crJ(m))
x=m.a
x=Math.max(0,x.c.length*j-x.e)
w=A.a([],y.p)
for(v=k.length,u=y.E,t=0;t<k.length;k.length===v||(0,A.J)(k),++t){s=k[t]
r=s.a
q=m.a
p=q.d
o=m.d
q=(o===$?m.d=B.crH(q.c):o).h(0,r)
q.toString
n=m.a
n.toString
w.push(new A.dz(0,0,0,l,l,p,new B.all(s,q,j,n,l),new A.z(r,u)))}return new A.a9(l,x,new A.aK(C.Q,l,C.Y,C.h,w,l),l)}}
B.all.prototype={
J(){return new B.aT1(A.as(y.y),null,1,!1)}}
B.aT1.prototype={
ga3s(){var x,w=this,v=w.d
if(v===$){x=A.bH(null,w.a.f.y,null,1,1,w)
w.d!==$&&A.aW()
w.d=x
v=x}return v},
ga2R(){var x,w=this.e
if(w===$){x=this.a
w=this.e=x.d*x.e}return w},
gaIn(){var x=this.f
return x===$?this.f=this.a.c.c:x},
aI(d){var x,w,v,u,t=this
t.aS(d)
x=d.d
w=t.a
if(x===w.d&&d.c.c===w.c.c&&d.e===w.e)return
w=t.ga3s()
v=w.x
v===$&&A.e()
u=t.r?D.a5u:new A.cy(Math.min(0.42,0.14+0.07*x),1,H.dG)
t.e=t.ga2R()+(x*d.e-t.ga2R())*u.a8(0,v)
t.f=d.c.c
v=t.a
t.r=v.d<x
w.e=v.f.y
v=t.c
v.toString
V.om(v,w)},
m(){this.ga3s().m()
this.b9t()},
A(d){var x=null,w=A.aw(d).ax,v=this.a,u=v.f,t=v.c,s=w.k2
v=v.d
return A.b4(x,x,x,A.cS(this.ga3s(),new B.crG(this,t,s,u,w.k3),x,x),!1,x,x,x,x,!0,x,!1,x,x,x,x,x,x,x,x,x,x,x,x,""+(v+1)+". "+t.b,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,C.S,""+t.c+" points")}}
B.asH.prototype={
aT(){var x=this
x.ba()
x.dQ()
x.b4$.ar(0,x.gdR())},
ah(){var x,w,v,u,t=this
t.b5()
x=t.c
x.toString
t.bS$=A2.fo(x)
x=t.c
x.toString
w=A3.ft(x)
if(t.b6$&&!w)for(x=t.b4$,x=A.cd(x,x.r,A.N(x).c),v=x.$ti.c;x.t();){u=x.d;(u==null?v.a(u):u).as=!0}t.b6$=w},
m(){var x=this,w=x.b2$
if(w!=null)w.T(0,x.gdI())
x.b2$=null
x.Z()}}
var z=a.updateTypes(["C(hE)","p(X<c,@>)","~()","hE(X<@,@>)","ux(A)","nD(A)","Sv(A)","p(+(p,tq),+(p,tq))","p(tq,tq)","C(X<c,@>)"])
B.dO9.prototype={
$1(d){return A.n(d.h(0,1))+"."},
$S:13}
B.e26.prototype={
$1(d){return C.b.q(d).length!==0},
$S:1}
B.e27.prototype={
$1(d){return C.b.q(d)!==this.a},
$S:1}
B.dSM.prototype={
$0(){return A.a([],y.t)},
$S:645}
B.dSN.prototype={
$2(d,e){return C.m.ad(J.aq(e.b),J.aq(d.b))},
$S:1610}
B.cPf.prototype={
$1(d){return A.bX(d,y.N,y.z)},
$S:47}
B.cPg.prototype={
$0(){var x=this.a,w=this.b
x.f=w
x.w=C.c.c1(w,0,new B.cPe())
x.d=!1},
$S:0}
B.cPe.prototype={
$2(d,e){return d+B.qH(J.w(e,"questoes_count"))},
$S:92}
B.cPh.prototype={
$0(){var x=0,w=A.m(y.v),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$$0=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(s.a.AN("simulados_catalogo",y.z),$async$$0)
case 7:r=e
o=J.fx(y.j.a(r),y.f)
o=A.eU(o,new B.cPd(),o.$ti.i("L.E"),y.P)
o=A.I(o,A.N(o).i("L.E"))
v=o
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
q=A.a3(m)
p=A.al(m)
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$$0,w)},
$S:646}
B.cPd.prototype={
$1(d){return A.bX(d,y.N,y.z)},
$S:47}
B.cPi.prototype={
$0(){var x=0,w=A.m(y.v),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$$0=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:m=s.a
if(m==null){v=null
x=1
break}u=4
x=7
return A.b(s.b.a3("user_simulados_historico").aB(0,"simulado_id, total_questoes, acertos, status, started_at").ab("user_id",m).cl(0,"started_at",!1).bH(50),$async$$0)
case 7:r=e
m=J.fx(r,y.f)
m=A.eU(m,new B.cPc(),m.$ti.i("L.E"),y.P)
o=A.N(m).i("V<L.E>")
m=A.I(new A.V(m,B.ebp(),o),o.i("L.E"))
v=m
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
q=A.a3(l)
p=A.al(l)
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$$0,w)},
$S:646}
B.cPc.prototype={
$1(d){return A.bX(d,y.N,y.z)},
$S:47}
B.cPj.prototype={
$0(){var x=this.b,w=this.a,v=w.a
x.f=v
x.r=w.b
x.w=J.kI(v,0,new B.cPb())
x.d=!1},
$S:0}
B.cPb.prototype={
$2(d,e){return d+B.qH(J.w(e,"questoes_count"))},
$S:92}
B.cPB.prototype={
$2(d,e){var x=J.S(e)
return d+(B.qH(x.h(e,"local"))>0?B.qH(x.h(e,"local")):1)},
$S:92}
B.cPa.prototype={
$2(d,e){return d+B.qH(J.w(e,"acertos"))},
$S:92}
B.cPk.prototype={
$2(d,e){return d+B.qH(J.w(e,"total_questoes"))},
$S:92}
B.cPs.prototype={
$0(){return this.a.e=!0},
$S:0}
B.cPt.prototype={
$1(d){var x,w="gabarito_oficial",v=A.bX(d,y.N,y.z)
if(B.kV(J.w(v,"alt_a")).toLowerCase()==="certo"&&B.kV(J.w(v,"alt_b")).toLowerCase()==="errado"){x=B.kV(J.w(v,w)).toLowerCase()
if(J.D(x,"c"))J.bv(v,w,"a")
if(J.D(x,"e"))J.bv(v,w,"b")}return Q.e62(v)},
$S:z+3}
B.cPu.prototype={
$1(d){return d.gn6()&&d.c.W(0,d.d)},
$S:z+0}
B.cPv.prototype={
$1(d){var x=this.a
return x.length===0||C.c.aN(x,new B.cPr(d))},
$S:z+0}
B.cPr.prototype={
$1(d){return C.b.k(B.kV(this.a.e).toLowerCase(),C.b.cD(d.toLowerCase(),"direito ",""))},
$S:1}
B.cPw.prototype={
$1(d){var x="Simulado",w=this.c
w=w==null?x:B.b7d(w)
this.b.a.toString
return Aa.ayo(!1,C.cA,R.bWr(null,null,null,0,this.a.a,!1,!0,!0,C.cy,w),x)},
$S:z+4}
B.cPx.prototype={
$0(){return this.a.e=!1},
$S:0}
B.cPn.prototype={
$3(d,e,f){return C.ba},
$S:70}
B.cPo.prototype={
$0(){return this.a.aev()},
$S:0}
B.cPp.prototype={
$0(){return this.a.aev()},
$S:0}
B.cPq.prototype={
$0(){return this.a.a5f("historico")},
$S:0}
B.cPm.prototype={
$1(d){var x=null,w=y.p
return A.cp(!0,new A.b6(new A.aE(0,1/0,0,A.ad(d,C.X,y.w).w.a.b*0.9),A.x(A.a([new A.B(A9.a1C,A.F(A.a([A.v(x,x,C.h,x,x,new A.t(C.cA,x,x,A.r(99),x,x,C.l),x,18,x,x,x,x,x,4),C.ah,A.a1(A.d(this.a,x,x,x,x,x,S.jR,x,x,x),1),A.bd(x,x,x,x,C.hW,x,x,new B.cPl(d),x,x,x,"Fechar",x)],w),C.i,x,C.d,C.e,0,x),x),new A.bR(1,C.ap,this.b,x)],w),C.as,x,C.d,C.F,0,C.j),x),C.W,!0)},
$S:51}
B.cPl.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
B.cPz.prototype={
$1(d){var x=this
return new E.nD(x.a,x.b,new A.z(x.c,y.O),C.L,new B.cPy(x.d),null)},
$S:z+5}
B.cPy.prototype={
$3(d,e,f){return this.a.$2(e,f)},
$C:"$3",
$R:3,
$S:140}
B.cP9.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=this.b,k=J.d3(l),j=k.eo(l,new B.cP6(E.ia(d))),i=A.I(j,j.$ti.i("L.E"))
j=y.p
x=A.a([D.evK,C.a_,A.d("Mostrando "+i.length+" de "+k.gD(l)+" provas oficiais",m,m,m,m,m,X.kn,m,m,m),C.z],j)
w=i.length
if(w===0)x.push(new E.l9(k.gae(l)?"Nenhuma prova oficial cadastrada no banco novo ainda.":"Nenhuma prova encontrada para essa busca.",C.pj,m))
else for(l=this.a,k=y.O,v=0;v<i.length;i.length===w||(0,A.J)(i),++v){u=i[v]
t=C.f.j(0.04)
s=new A.ao(18,18)
r=new A.av(C.a1,1,C.D,-1)
q=J.S(u)
p=q.h(u,"questoes_count")
if(typeof p=="number")p=C.k.aa(p)
else{p=p==null?m:C.b.q(J.a0(p))
p=A.bb(p==null?"":p,m)
if(p==null)p=0}p=A.a([new A.aQ(1,C.P,A.x(A.a([A.d(B.erW(u,p),m,m,m,m,m,D.e9Y,m,m,m),C.aa,A.d(B.b7d(u),m,m,m,m,m,D.ebV,m,m,m)],j),C.n,m,C.d,C.e,0,C.j),m)],j)
o=q.h(u,"gabarito_url")
o=o==null?m:C.b.q(J.a0(o))
if(C.b.S(o==null?"":o,"http"))p.push(A.bd(m,m,m,m,D.bwV,m,m,new B.cP7(u),m,m,m,"Gabarito PDF",m))
q=A.n(q.h(u,"id"))
o=new A.ao(10,10)
o=A.c_(C.cA,m,m,m,m,m,m,m,m,m,new A.bl(new A.aD(o,o,o,o),C.A),m,m,m)
n=l.e?m:new B.cP8(l,u,e)
p.push(I.dd(D.bA7,new A.z("simulado-iniciar-"+q,k),D.ehJ,n,o))
x.push(new A.B(C.bm,A.v(m,A.F(p,C.i,m,C.d,C.e,0,m),C.h,m,m,new A.t(t,m,new A.br(r,r,r,r),new A.aD(s,s,s,s),m,m,C.l),m,m,m,m,C.bb,m,m,m),m))}return A.bu(!0,m,x,m,m,D.a1K,m,m,C.B,!1)},
$S:109}
B.cP6.prototype={
$1(d){var x=this.a
return x.length===0||C.b.k(E.ia(B.erl(d)),x)},
$S:16}
B.cP7.prototype={
$0(){return A.je(A.dh(B.kV(J.w(this.a,"gabarito_url")),0,null),C.ei,null)},
$S:0}
B.cP8.prototype={
$0(){var x=0,w=A.m(y.H),v=this,u,t
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:u=v.a.am4(v.b)
t=v.c
t.$0()
x=2
return A.b(u,$async$$0)
case 2:t.$0()
return A.k(null,w)}})
return A.l($async$$0,w)},
$S:3}
B.cPA.prototype={
$1(d){return B.kV(J.w(d,"id"))===B.kV(J.w(this.a,"simulado_id"))},
$S:16}
B.cPC.prototype={
$0(){var x=0,w=A.m(y.H),v,u=this,t,s,r
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:s=u.a
r=s.aJS(u.b)
if(r==null){x=1
break}t=s.am4(r)
s=u.c
s.$0()
x=3
return A.b(t,$async$$0)
case 3:s.$0()
case 1:return A.k(v,w)}})
return A.l($async$$0,w)},
$S:3}
B.cP5.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n=null,m="simulado_id",l=this.a,k=l.bC2(d),j=this.b,i=j==="revisao"
if(i){x=A.a2(k).i("V<1>")
w=A.I(new A.V(k,new B.cP2(),x),y.P)
C.c.v(w,new A.V(k,new B.cP3(),x))
k=w}x=y.p
w=A.a([],x)
if(j==="desempenho"){i=A.r(24)
v=A.d(""+(l.ga1s()===0?0:C.k.a6(l.gam3()*100/l.ga1s()))+"%",n,n,n,n,n,D.e2o,n,n,n)
i=A.a([A.v(n,A.x(A.a([Ag.ayI,v,C.ai,A.d(l.ga1s()===0?"Nenhuma quest\xe3o de simulado respondida ainda.":""+l.gam3()+" acertos em "+l.ga1s()+" quest\xf5es, em "+l.gaL3()+" simulados.",n,n,n,n,n,C.j7,n,n,n)],x),C.n,n,C.d,C.e,0,C.j),C.h,n,n,new A.t(n,n,n,i,n,D.c44,C.l),n,n,n,n,C.ao,n,n,n),C.by,Y.awQ(l.gam3(),50)],x)
if(J.ch(l.r)){v=A.a([],y.F)
u=A.I(l.r,y.P)
C.c.bh(u,new B.cP4())
u=A.bV(u,0,A.cu(5,"count",y.S),A.a2(u).c)
t=u.$ti
u=new A.b9(u,u.gD(0),t.i("b9<at.E>"))
t=t.i("at.E")
while(u.t()){s=u.d
if(s==null)s=t.a(s)
r=J.S(s)
q=A.n(r.h(s,m))
p=A.n(r.h(s,m))
s=r.h(s,"acertos")
if(typeof s=="number")s=C.k.aa(s)
else{s=s==null?n:C.b.q(J.a0(s))
s=A.bb(s==null?"":s,n)
if(s==null)s=0}v.push(new B.azQ(q,p,s))}C.c.v(i,A.a([C.by,new B.aG1(v,n)],x))}i.push(C.by)
i.push(D.ekH)
i.push(C.z)
C.c.v(w,i)}else if(i)C.c.v(w,A.a([D.ews,C.a8],x))
else C.c.v(w,A.a([D.eqx,C.a8],x))
i=k.length
if(i===0)w.push(l.bY6(j,d))
else for(o=0;o<k.length;k.length===i||(0,A.J)(k),++o)w.push(l.bVi(k[o],e))
return A.bu(!0,n,w,n,n,D.a1K,n,n,C.B,!1)},
$S:109}
B.cP2.prototype={
$1(d){return B.kV(J.w(d,"status"))==="em_andamento"},
$S:16}
B.cP3.prototype={
$1(d){return B.kV(J.w(d,"status"))!=="em_andamento"},
$S:16}
B.cP4.prototype={
$2(d,e){return C.m.ad(B.qH(J.w(e,"acertos")),B.qH(J.w(d,"acertos")))},
$S:101}
B.cOZ.prototype={
$0(){return A.a([],y.t)},
$S:645}
B.cP_.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p=this,o=null,n="Mais Recente (Recomendado)",m=p.c,l=p.a,k=m.h(0,l.a)
if(k==null)k=K.bi
x=J.d3(k)
w=x.e1(k,new B.cOM(),y.N).bK(0,new B.cON())
w=A.cw(w,w.$ti.i("L.E"))
v=A.I(w,A.N(w).c)
C.c.bh(v,new B.cOO())
w=new B.cP1()
u=new B.cP0(e)
t=l.a
x=t.length===0?"Nenhuma prova cadastrada ainda":t+", "+x.gD(k)+" provas oficiais"
t=A.N(m).i("bz<1>")
m=A.I(new A.bz(m,t),t.i("L.E"))
m=w.$4(1,"Escolher Cargo",x,u.$3(m,new B.cOR(l),new B.cOS(l)))
x=l.b
if(x==null)x=n
t=A.a([n],y.s)
C.c.v(t,v)
t=w.$4(2,"Edi\xe7\xe3o / Ano da Prova",x,u.$3(t,new B.cOT(l),new B.cOU(l)))
x=p.d
s=x.a
s=s===0?"Todas as mat\xe9rias oficiais":""+s+" mat\xe9ria(s) selecionada(s)"
s=w.$4(3,"Disciplinas",s,u.$3(D.cm2,x.gdZ(x),new B.cOV(x)))
r=l.c?"Modo Estudo (Coment\xe1rios R\xe1pidos)":"Simulado Real (Tempo Oficial 5h)"
r=w.$4(4,"Modo de Prova",r,u.$3(D.cmm,new B.cOW(l),new B.cOX(l)))
q=l.d
q=q==null?"Prova completa da edi\xe7\xe3o":A.n(q)+" quest\xf5es"
u=w.$4(5,"Quantidade",q,u.$3(D.ceA,new B.cOY(l),new B.cOP(l)))
q=A.c_(C.cA,o,o,o,o,o,o,o,o,o,new A.bl(A.r(16),C.A),o,o,o)
w=p.b
return A.bu(!0,o,A.a([D.ejS,C.a8,m,t,s,r,u,new A.a9(o,56,I.dd(Ab.k9,D.flG,D.etQ,w.e?o:new B.cOQ(l,w,k,d,x),q),o)],y.p),o,o,D.b8l,o,o,C.B,!0)},
$S:647}
B.cOM.prototype={
$1(d){return B.kV(J.w(d,"year"))},
$S:73}
B.cON.prototype={
$1(d){return d.length!==0},
$S:1}
B.cOO.prototype={
$2(d,e){return C.b.ad(e,d)},
$S:61}
B.cP1.prototype={
$4(d,e,f,g){var x=null,w=C.f.j(0.04),v=A.r(18),u=A.ai(C.a1,1),t=y.p
return A.v(x,A.x(A.a([A.F(A.a([A.v(C.v,A.d(""+d,x,x,x,x,x,C.lP,x,x,x),C.h,x,x,D.aKY,x,28,x,x,x,x,x,28),C.ah,A.a1(A.x(A.a([A.d(e,x,x,x,x,x,C.bj,x,x,x),A.d(f,x,x,x,x,x,G.bg,x,x,x)],t),C.n,x,C.d,C.e,0,C.j),1)],t),C.i,x,C.d,C.e,0,x),C.z,g],t),C.n,x,C.d,C.e,0,C.j),C.h,x,x,new A.t(w,x,u,v,x,x,C.l),x,x,x,C.cn,C.bb,x,x,x)},
$S:1613}
B.cP0.prototype={
$3(d,e,f){var x,w,v,u,t=null,s=A.a([],y.p)
for(x=d.length,w=this.a,v=0;v<d.length;d.length===x||(0,A.J)(d),++v){u=d[v]
s.push(A5.kk(t,t,A.d(u,t,t,t,t,t,t,t,t,t),t,t,new B.cOL(w,f,u),t,e.$1(u),C.cA,t,t,t))}return A.cH(C.aH,s,C.b1,t,8,8)},
$S:1614}
B.cOL.prototype={
$1(d){return this.a.$1(new B.cOK(this.b,this.c))},
$S:6}
B.cOK.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
B.cOR.prototype={
$1(d){return d===this.a.a},
$S:1}
B.cOS.prototype={
$1(d){var x=this.a
x.a=d
x.b=null},
$S:2}
B.cOT.prototype={
$1(d){var x=this.a.b
return d===(x==null?"Mais Recente (Recomendado)":x)},
$S:1}
B.cOU.prototype={
$1(d){var x=C.b.S(d,"Mais")?null:d
return this.a.b=x},
$S:2}
B.cOV.prototype={
$1(d){var x=this.a
return x.k(0,d)?x.I(0,d):x.E(0,d)},
$S:2}
B.cOW.prototype={
$1(d){return d==="Estudo"===this.a.c},
$S:1}
B.cOX.prototype={
$1(d){return this.a.c=d==="Estudo"},
$S:2}
B.cOY.prototype={
$1(d){var x=this.a.d
x=x==null?null:C.m.p(x)
return d===(x==null?"Completa":x)},
$S:1}
B.cOP.prototype={
$1(d){return this.a.d=A.bb(d,null)},
$S:2}
B.cOQ.prototype={
$0(){var x=this,w=x.c,v=x.a,u=A.eW(J.bM(w,new B.cOJ(v)))
if(u==null)u=A.eW(w)
A.af(x.d,!1).aK(null)
w=x.e
w=A.I(w,A.N(w).c)
x.b.qS(w,u,v.d)},
$S:0}
B.cOJ.prototype={
$1(d){var x=this.a
return x.b==null||B.kV(J.w(d,"year"))===x.b},
$S:16}
B.cPF.prototype={
$0(){return A.af(this.a,!1).dd()},
$S:0}
B.cPG.prototype={
$0(){return this.a.a5f("historico")},
$S:0}
B.cPH.prototype={
$0(){return this.a.aev()},
$S:0}
B.cPI.prototype={
$0(){return this.a.a5f("revisao")},
$S:0}
B.cPJ.prototype={
$0(){return this.a.a5f("desempenho")},
$S:0}
B.cPL.prototype={
$0(){return A.af(this.b,!1).al(A.bn(new B.cPE(this.a,this.c),null,y.z))},
$S:0}
B.cPE.prototype={
$1(d){var x=this.b,w=this.a
return new B.Sv(x.a,x.b,w.gbNr(),new B.cPD(w),null)},
$S:z+6}
B.cPD.prototype={
$1(d){return this.a.am4(d)},
$S:244}
B.cPK.prototype={
$2(d,e){return d+B.qH(J.w(e,"questoes_count"))},
$S:92}
B.dDX.prototype={
$1(d){return C.b.k(B.erl(d),this.a.d.toLowerCase())},
$S:16}
B.dDY.prototype={
$0(){return A.dy(this.a)},
$S:0}
B.dDZ.prototype={
$1(d){var x=this.a
return x.l(new B.dDW(x,d))},
$S:2}
B.dDW.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.dE_.prototype={
$2(d,e){var x=null,w=J.w(this.b,e),v=A.n(J.w(w,"id")),u=A.r(16),t=this.a,s=A.r(16),r=A.ai(C.a1,1),q=y.p
return new A.B(C.bm,A.aG(!1,u,!0,A.v(x,A.F(A.a([D.bzo,C.cd,A.a1(A.x(A.a([A.d(""+(e+1)+". "+B.b7d(w),x,x,x,x,x,Ac.iD,x,x,x),C.cz,A.d(B.erW(w,t.a.cf1(w)),x,x,x,x,x,D.Jo,x,x,x)],q),C.n,x,C.d,C.e,0,C.j),1),D.eml,C.lx],q),C.i,x,C.d,C.e,0,x),C.h,x,x,new A.t(C.y,x,r,s,x,x,C.l),x,x,x,x,C.ad,x,x,x),x,!0,x,x,x,x,new A.z("simulado-cargo-item-"+v,y.O),x,x,x,x,x,x,new B.dDV(t,w),x,x,x,x,x,x,x),x)},
$S:85}
B.dDV.prototype={
$0(){return this.a.a.c_o(this.b)},
$S:0}
B.crI.prototype={
$2(d,e){var x=C.m.ad(e.b.c,d.b.c)
return x!==0?x:C.m.ad(d.a,e.a)},
$S:z+7}
B.crK.prototype={
$1(d){return this.a.ga4m().h(0,d.a)===d.b},
$S:1615}
B.crJ.prototype={
$2(d,e){var x,w,v,u=this.a,t=d.a,s=u.e.h(0,t)
if(s==null)s=0
x=e.a
w=u.e.h(0,x)
v=C.m.ad(s,w==null?0:w)
if(v!==0)u=v
else{s=u.ga4m().h(0,x)
s.toString
t=u.ga4m().h(0,t)
t.toString
t=C.m.ad(s,t)
u=t}return u},
$S:z+8}
B.crG.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.a,j=k.ga3s(),i=j.x
i===$&&A.e()
x=k.r?Math.sin(Math.min(1,i/0.92)*3.141592653589793):0
w=m.b
v=C.k.a6(k.gaIn()+(w.c-k.gaIn())*D.bDx.a8(0,i))
u=k.r?D.a5u:new A.cy(Math.min(0.42,0.14+0.07*k.a.d),1,H.dG)
i=k.ga2R()
t=k.a
s=t.d
t=t.e
r=k.ga2R()
j=u.a8(0,j.x)
q=m.d
p=A.r(q.f)
o=x>0.01?A.a([new A.bt(0,C.am,C.C.j(0.35*x),new A.q(0,9*x),22*x)],y.V):l
n=A.ae(l,l,m.e,l,l,l,l,l,l,l,l,16.5,l,l,C.V,l,1.2,!0,l,l,l,l,l,l,l,l)
q=U.ih(d,new A.aS(C.k.a6(q.y.a*0.5)))
k=k.a.d
q=A.a([new A.a9(26,l,new A.fb(A.d(""+(k+1),new A.z(k,y.a),l,l,l,l,D.edn,l,l,C.aM),q,l,C.PH,C.PE,A.oH(),A.hW(),l),l)],y.p)
q.push(A.a1(A.d(w.b,l,1,C.x,l,l,l,l,l,l),1))
q.push(A.d(""+v,l,l,l,l,l,D.efS,l,l,l))
return A.f_(A.eP(C.v,new A.c8(new A.t(m.c,l,l,p,o,l,C.l),C.ax,new A.B(C.nI,A.efo(A.F(q,C.i,l,C.d,C.e,0,l),n,l),l),l),l,1+0.035*x,l,l),new A.q(0,i+(s*t-r)*j))},
$S:62};(function aliases(){var x=B.asH.prototype
x.b9t=x.m})();(function installTearOffs(){var x=a._static_1,w=a._instance_1u,v=a._instance_0u
x(B,"ebp","f1D",9)
var u
w(u=B.aoR.prototype,"gbNr","bNs",1)
v(u,"gbdu","bdv",2)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.T,[B.azQ,B.tq])
v(B.aG1,A.R)
w(A.bA,[B.dO9,B.e26,B.e27,B.cPf,B.cPd,B.cPc,B.cPt,B.cPu,B.cPv,B.cPr,B.cPw,B.cPn,B.cPm,B.cPz,B.cPy,B.cP6,B.cPA,B.cP2,B.cP3,B.cOM,B.cON,B.cP1,B.cP0,B.cOL,B.cOR,B.cOS,B.cOT,B.cOU,B.cOV,B.cOW,B.cOX,B.cOY,B.cOP,B.cOJ,B.cPE,B.cPD,B.dDX,B.dDZ,B.crK])
w(A.c7,[B.dSM,B.cPg,B.cPh,B.cPi,B.cPj,B.cPs,B.cPx,B.cPo,B.cPp,B.cPq,B.cPl,B.cP7,B.cP8,B.cPC,B.cOZ,B.cOK,B.cOQ,B.cPF,B.cPG,B.cPH,B.cPI,B.cPJ,B.cPL,B.dDY,B.dDW,B.dDV])
w(A.co,[B.dSN,B.cPe,B.cPb,B.cPB,B.cPa,B.cPk,B.cP9,B.cP5,B.cP4,B.cP_,B.cOO,B.cPK,B.dE_,B.crI,B.crJ,B.crG])
w(A.Q,[B.Gj,B.Sv,B.aaU,B.all])
w(A.Z,[B.aoR,B.b15,B.aT2,B.asH])
v(B.aT1,B.asH)
x(B.asH,A4.f6)})()
A.bm(b.typeUniverse,JSON.parse('{"aG1":{"R":[],"h":[]},"Sv":{"Q":[],"h":[]},"Gj":{"Q":[],"h":[]},"aoR":{"Z":["Gj"]},"b15":{"Z":["Sv"]},"aaU":{"Q":[],"h":[]},"all":{"Q":[],"h":[]},"aT2":{"Z":["aaU"]},"aT1":{"Z":["all"]}}'))
var y=(function rtii(){var x=A.G
return{V:x("o<bt>"),F:x("o<azQ>"),G:x("o<aa<T?>>"),I:x("o<tq>"),t:x("o<X<c,@>>"),J:x("o<BY<O<X<c,@>>>>"),M:x("o<hE>"),s:x("o<c>"),p:x("o<h>"),A:x("tq"),D:x("O<X<c,@>>"),j:x("O<@>"),P:x("X<c,@>"),f:x("X<@,@>"),w:x("dc"),K:x("T"),Y:x("hE"),Q:x("+(p,tq)"),N:x("c"),E:x("z<T>"),O:x("z<c>"),a:x("z<p>"),q:x("fC"),y:x("hw"),z:x("@"),S:x("p"),v:x("O<X<c,@>>?"),X:x("T?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aKY=new A.t(C.cA,null,null,null,null,null,C.af)
D.acu=x([C.cA,C.mb,C.oQ],A.G("o<E>"))
D.c4o=new A.aZ(C.aI,C.b2,C.O,D.acu,null,null)
D.aLN=new A.t(null,null,null,C.fd,null,D.c4o,C.l)
D.evC=new A.H("Nenhum simulado encontrado.",null,C.cj,null,null,null,null,null,null,null,null)
D.aRQ=new A.cV(C.v,null,null,D.evC,null)
D.aZ4=new A.E(1,0.06274509803921569,0.06274509803921569,0.07058823529411765,C.p)
D.b6j=new A.P(14,0,14,8)
D.b6o=new A.P(14,12,14,10)
D.b6s=new A.P(14,20,14,110)
D.b6t=new A.P(14,4,14,110)
D.a1K=new A.P(20,4,20,24)
D.b8l=new A.P(20,8,20,24)
D.e0B=new A.bo("SIMULADOS ",null,null,C.a3,null,null,null,null,null,null,T.ay5)
D.Z1=new A.E(1,0.9137254901960784,0.8352941176470589,1,C.p)
D.ebb=new A.u(!0,D.Z1,null,null,null,null,20,C.uU,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e0U=new A.bo("TREINO REAL",null,null,C.a3,null,null,null,null,null,null,D.ebb)
D.cnX=x([D.e0B,D.e0U],A.G("o<fQ>"))
D.e0V=new A.bo(null,D.cnX,null,C.a3,null,null,null,null,null,null,null)
D.eiB=new A.H(null,D.e0V,null,null,null,null,null,null,null,null,null)
D.ete=new A.H("Resolva no tempo real da prova e revise cada erro.",null,A_.mU,null,null,null,C.x,null,1,null,null)
D.cNi=x([D.eiB,D.ete],y.p)
D.b_M=new A.ee(C.B,C.d,C.e,C.n,null,C.j,null,0,D.cNi,null)
D.dn_=new A.B(A6.DE,D.b_M,null)
D.bbh=new A.aQ(1,C.P,D.dn_,null)
D.bvF=new A.a7(C.nT,null,O.ib,null,null,null)
D.bwV=new A.a7(C.bW,null,A0.bF,null,null,null)
D.bym=new A.a7(C.il,30,C.lj,null,null,null)
D.bzo=new A.a7(C.nT,30,C.lj,null,null,null)
D.bA7=new A.a7(C.dt,17,null,null,null,null)
D.a5u=new A.cy(0,0.85,H.dG)
D.bDx=new A.cy(0,0.6,C.aw)
D.c44=new A.aZ(C.a2,C.aE,C.O,D.acu,null,null)
D.ceA=x(["Completa","20","50","80"],y.s)
D.cm2=x(["\xc9tica Profissional","Direito Constitucional","Direito Civil","Direito Processual Civil","Direito Penal","Direito Processual Penal","Direito Administrativo","Direito Tribut\xe1rio","Direito do Trabalho","Direito Processual do Trabalho","Direito Empresarial","Direitos Humanos","Direito Internacional","Direito Ambiental","Direito da Crian\xe7a e do Adolescente","Direito do Consumidor","Direito Financeiro","Direito Previdenci\xe1rio","Direito Eleitoral","L\xedngua Portuguesa","Racioc\xednio L\xf3gico","Inform\xe1tica","Legisla\xe7\xe3o Especial","Legisla\xe7\xe3o de Tr\xe2nsito"],y.s)
D.cmm=x(["Oficial","Estudo"],y.s)
D.etT=new A.H("Escolha filtros personalizados e comece sua rotina de resolu\xe7\xe3o.",null,G.bg,null,null,null,null,null,null,null,null)
D.dmo=new A.B(L.a19,D.etT,null)
D.dK8=new A.aJ("HIST\xd3RICO","Buscar no hist\xf3rico","simulados-historico-busca")
D.dKA=new A.aJ("REVIS\xc3O","Buscar para revisar","simulados-revisao-busca")
D.dLD=new A.aJ("DESEMPENHO","Buscar no desempenho","simulados-desempenho-busca")
D.bvQ=new A.a7(C.nT,28,null,null,null,null)
D.e91=new A.u(!0,D.Z1,null,null,null,null,9,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eiY=new A.H("OFICIAL",null,D.e91,null,null,null,null,null,null,null,null)
D.co9=x([D.bvQ,D.eiY],y.p)
D.b_W=new A.ee(C.B,C.aq,C.e,C.i,null,C.j,null,0,D.co9,null)
D.dWE=new A.a9(72,72,D.b_W,null)
D.ewA=new A.H("As quest\xf5es desta edi\xe7\xe3o ainda est\xe3o sendo sincronizadas na base de dados.",null,null,null,null,null,null,null,null,null,null)
D.dYR=new A.et(D.ewA,null,null,null,null,null,null,null,null,null,null,null,null,C.ab,!1,null,null,null,C.t,null)
D.e2o=new A.u(!0,C.f,null,null,null,null,40,C.e6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e9Y=new A.u(!0,O.ib,null,null,null,null,11.5,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ebV=new A.u(!0,null,null,null,null,null,14,C.q,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.edn=new A.u(!0,null,null,null,null,null,null,C.d3,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.efA=new A.u(!0,null,null,null,null,null,16,C.V,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.efS=new A.u(!0,null,null,null,null,null,null,C.d3,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,W.my,null,null)
D.Jo=new A.u(!0,C.lj,null,null,null,null,12,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.efK=new A.u(!0,C.a6,null,null,null,null,11,C.V,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ehG=new A.H("SIMULADOS POR CARGO",null,D.efK,null,null,null,null,null,null,null,null)
D.ehJ=new A.H("Iniciar",null,null,null,null,null,null,null,null,null,null)
D.efv=new A.u(!0,C.a6,null,null,null,null,null,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ehR=new A.H("Nenhuma prova cadastrada no banco novo ainda. O Filtro R\xe1pido usa o banco de quest\xf5es.",null,D.efv,null,null,null,null,null,null,null,null)
D.ejS=new A.H("Escolha cargo, edi\xe7\xe3o e disciplinas para come\xe7ar.",null,C.hL,null,null,null,null,null,null,null,null)
D.ekH=new A.H("Sess\xf5es",null,C.hn,null,null,null,null,null,null,null,null)
D.emk=new A.H("Praticar Simulados",null,A1.wF,null,null,null,null,null,null,null,null)
D.eml=new A.H("Iniciar",null,D.Jo,null,null,null,null,null,null,null,null)
D.epI=new A.H("SIMULADOS",null,F.Vp,null,null,null,null,null,null,null,null)
D.eqx=new A.H("Suas sess\xf5es salvas, toque para retomar a edi\xe7\xe3o.",null,C.j8,null,null,null,null,null,null,null,null)
D.etQ=new A.H("Iniciar Simulado",null,C.dx,null,null,null,null,null,null,null,null)
D.evK=new A.H("Escolha uma edi\xe7\xe3o oficial para resolver no app ou ver gabarito.",null,G.bg,null,null,null,null,null,null,null,null)
D.ews=new A.H("Retome o simulado em andamento ou refa\xe7a uma edi\xe7\xe3o j\xe1 resolvida.",null,C.j8,null,null,null,null,null,null,null,null)
D.ewK=new A.H("Ver simulados",null,D.Jo,null,null,null,null,null,null,null,null)
D.fiw=new A.z("simulado-cargo-busca",y.O)
D.flG=new A.z("simulado-filtro-iniciar",y.O)
D.flL=new A.z("simulado-iniciar",y.O)})()};
(a=>{a["rmyznWkmz8yh2xvtKCU97pW5FKc="]=a.current})($__dart_deferred_initializers__);