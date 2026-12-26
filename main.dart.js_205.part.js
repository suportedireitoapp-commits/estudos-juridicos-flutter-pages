((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,I,K,L,C={
jd(d){var x=d==null?null:B.b.q(J.a0(d))
return x==null?"":x},
auU(d){if(!isFinite(d)||d<0)return"--:--"
return""+B.m.ai(d,60)+":"+B.b.aP(B.m.p(B.m.a6(B.m.a2(d,60))),2,"0")},
eLE(d){var x,w,v="imagem_url",u="audio_url",t=J.S(d),s=A.c9(t.h(d,"slide_index"))
s=s==null?null:B.k.aa(s)
if(s==null)s=0
x=C.jd(t.h(d,v)).length===0?null:C.jd(t.h(d,v))
w=C.jd(t.h(d,u)).length===0?null:C.jd(t.h(d,u))
if(C.jd(t.h(d,"roteiro")).length!==0)C.jd(t.h(d,"roteiro"))
return new C.RA(s,x,w)},
eDd(d){return C.eeW(d)},
eeW(d){var x=J.S(d)
C.jd(x.h(d,"id"))
return new C.Oy(C.jd(x.h(d,"texto")),C.jd(x.h(d,"created_at")))},
Nq(d){return C.f_X(d)},
f_X(b3){var x=0,w=A.m(y.I),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2
var $async$Nq=A.i(function(b4,b5){if(b4===1){t.push(b5)
x=u}for(;;)switch(x){case 0:a9=$.b5().b
a9===$&&A.e()
s=a9
a9=s.gaO().e.a
r=a9==null?null:a9.r
x=3
return A.b(s.a3("apresentacoes_narradas").aB(0,"id, titulo, descricao, total_slides, livro_tabela, livro_id").ab("id",b3).ev().aH(0,B.dq),$async$Nq)
case 3:d=b5
if(d==null){v=null
x=1
break}x=4
return A.b(s.a3("apresentacao_slides").aB(0,"slide_index, imagem_url, audio_url, roteiro").ab("apresentacao_id",b3).Aw(0,"slide_index").aH(0,B.dq),$async$Nq)
case 4:a0=b5
q=0
p=!1
o=!1
n=A.a([],y.G)
u=6
x=9
return A.b(s.a3("apresentacao_likes").m4(0,B.nw).ab("apresentacao_id",b3).aH(0,B.bf),$async$Nq)
case 9:q=b5
u=2
x=8
break
case 6:u=5
b0=t.pop()
m=A.a3(b0)
l=A.al(b0)
x=8
break
case 5:x=2
break
case 8:u=11
x=14
return A.b(s.a3("apresentacao_comentarios").aB(0,"id, texto, created_at").ab("apresentacao_id",b3).cl(0,"created_at",!1).aH(0,B.bf),$async$Nq)
case 14:k=b5
a9=J.dB(k,y.P)
a2=A.N(a9).i("ab<b7.E,Oy>")
a3=A.I(new A.ab(a9,C.f3C(),a2),a2.i("at.E"))
n=a3
u=2
x=13
break
case 11:u=10
b1=t.pop()
j=A.a3(b1)
i=A.al(b1)
x=13
break
case 10:x=2
break
case 13:x=r!=null?15:16
break
case 15:u=18
x=21
return A.b(s.a3("apresentacao_likes").aB(0,"id").ab("apresentacao_id",b3).ab("user_id",r.a).ev(),$async$Nq)
case 21:h=b5
p=h!=null
x=22
return A.b(s.a3("apresentacao_favoritos").aB(0,"id").ab("apresentacao_id",b3).ab("user_id",r.a).ev(),$async$Nq)
case 22:g=b5
o=g!=null
u=2
x=20
break
case 18:u=17
b2=t.pop()
f=A.a3(b2)
e=A.al(b2)
x=20
break
case 17:x=2
break
case 20:case 16:a9=J.S(d)
C.jd(a9.h(d,"id"))
a2=C.jd(a9.h(d,"titulo"))
if(C.jd(a9.h(d,"descricao")).length!==0)C.jd(a9.h(d,"descricao"))
a9=J.dB(a0,y.P)
a4=A.N(a9).i("ab<b7.E,RA>")
a9=A.I(new A.ab(a9,C.f3D(),a4),a4.i("at.E"))
a4=q
a5=p
a6=o
a7=n
a8=r
v=new C.ayM(a2,a9,a4,a5,a6,a7,a8==null?null:a8.a)
x=1
break
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Nq,w)},
eMp(d){return new C.zd(d,null)},
RA:function RA(d,e,f){this.a=d
this.b=e
this.c=f},
Oy:function Oy(d,e){this.b=d
this.c=e},
ayM:function ayM(d,e,f,g,h,i,j){var _=this
_.b=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j},
zd:function zd(d,e){this.c=d
this.a=e},
apa:function apa(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.r=_.f=null
_.w=!0
_.x=0
_.at=_.as=_.Q=_.z=_.y=!1
_.ax=0
_.ay=f
_.ch=g
_.CW=h
_.c=_.a=null},
cT3:function cT3(d){this.a=d},
cT2:function cT2(d,e){this.a=d
this.b=e},
cT4:function cT4(d){this.a=d},
cT1:function cT1(d,e){this.a=d
this.b=e},
cSF:function cSF(d,e){this.a=d
this.b=e},
cSG:function cSG(){},
cSH:function cSH(d){this.a=d},
cSQ:function cSQ(d,e){this.a=d
this.b=e},
cSR:function cSR(d){this.a=d},
cSS:function cSS(d){this.a=d},
cSP:function cSP(d,e){this.a=d
this.b=e},
cSI:function cSI(d){this.a=d},
cSJ:function cSJ(d,e){this.a=d
this.b=e},
cSK:function cSK(d){this.a=d},
cSL:function cSL(d){this.a=d},
cSN:function cSN(d){this.a=d},
cSO:function cSO(d){this.a=d},
cSM:function cSM(d,e){this.a=d
this.b=e},
cSE:function cSE(d){this.a=d},
cSD:function cSD(d){this.a=d},
cSB:function cSB(){},
cSA:function cSA(d){this.a=d},
cSC:function cSC(d,e){this.a=d
this.b=e},
cSz:function cSz(){},
cSU:function cSU(d){this.a=d},
cSV:function cSV(){},
cSW:function cSW(){},
cSX:function cSX(d){this.a=d},
cSY:function cSY(d){this.a=d},
cST:function cST(d){this.a=d},
cSZ:function cSZ(){},
cT_:function cT_(d){this.a=d},
cT0:function cT0(d){this.a=d}},D,M,F,N,O,P,E,Q,R,G,S,T,U,V,W,X,H
J=c[1]
A=c[0]
B=c[2]
I=c[592]
K=c[932]
L=c[306]
C=a.updateHolder(c[49],C)
D=c[1049]
M=c[284]
F=c[247]
N=c[331]
O=c[814]
P=c[604]
E=c[641]
Q=c[1018]
R=c[419]
G=c[564]
S=c[590]
T=c[493]
U=c[1039]
V=c[594]
W=c[593]
X=c[669]
H=c[292]
C.RA.prototype={
gnL(){return this.a}}
C.Oy.prototype={}
C.ayM.prototype={
gaq(){return this.b}}
C.zd.prototype={
J(){var x=A.pM()
return new C.apa(x,new A.cq(B.aX,$.aA()),D.ado,D.cAW,B.Z)}}
C.apa.prototype={
gtJ(){var x=this.r
x=x==null?null:x.d
return x==null?D.cAX:x},
a1(){var x,w,v=this
v.a7()
x=v.d
w=x.ac
v.f=new A.e9(w,w.$ti.i("e9<1>")).cZ(new C.cT3(v))
x.gabr().cZ(new C.cT4(v))
v.pd()},
m(){var x=this,w=x.f
if(w!=null)w.V(0)
x.d.m()
w=x.e
w.a4$=$.aA()
w.Y$=0
x.Z()},
pd(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$pd=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
o=s.a
x=7
return A.b(C.Nq(o.c),$async$pd)
case 7:r=e
if(s.c==null){x=1
break}s.l(new C.cSF(s,r))
if(r!=null&&r.d.length!==0){for(o=r.d,n=o.length,m=0;m<o.length;o.length===n||(0,A.J)(o),++m){q=o[m]
p=q.b
if(p!=null&&s.c!=null){l=s.c
l.toString
A.a5e(new A.pe(p,1,null,B.cm),l,null).c4(new C.cSG())}}s.RJ(r.d)
s.a44(0)}u=2
x=6
break
case 4:u=3
j=t.pop()
if(s.c!=null)s.l(new C.cSH(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$pd,w)},
RJ(d){return this.bGH(d)},
bGH(d){var x=0,w=A.m(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$RJ=A.i(function(e,a0){if(e===1){u.push(a0)
x=v}for(;;)switch(x){case 0:h=A.pM()
g=A.a([],y.z)
v=2
m=d.length,l=y.o,k=0
case 5:if(!(k<d.length)){x=7
break}r=d[k]
q=B.Z
p=r.c
x=p!=null?8:9
break
case 8:v=11
x=14
return A.b(h.Bk(A.a([A.awt(A.dh(p,0,null),null,null)],l),null,null,!0).aH(0,B.f0),$async$RJ)
case 14:j=a0
q=j==null?B.Z:j
v=2
x=13
break
case 11:v=10
f=u.pop()
o=A.a3(f)
n=A.al(f)
x=13
break
case 10:x=2
break
case 13:case 9:J.bf(g,q)
if(s.c!=null){new C.cSQ(s,g).$0()
s.c.f1()}case 6:d.length===m||(0,A.J)(d),++k
x=5
break
case 7:t.push(4)
x=3
break
case 2:t=[1]
case 3:v=1
x=15
return A.b(h.m(),$async$RJ)
case 15:x=t.pop()
break
case 4:return A.k(null,w)
case 1:return A.j(u.at(-1),w)}})
return A.l($async$RJ,w)},
a44(d){return this.bMT(d)},
bMT(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$a44=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:o=s.gtJ()[d].c
if(o==null){x=1
break}u=4
x=7
return A.b(s.d.Nm(o),$async$a44)
case 7:u=2
x=6
break
case 4:u=3
n=t.pop()
r=A.a3(n)
q=A.al(n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$a44,w)},
zy(d,e){return this.bVN(d,e)},
bVN(d,e){var x=0,w=A.m(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n
var $async$zy=A.i(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:o=r.gtJ()[d].c
x=o==null?3:4
break
case 3:x=5
return A.b(r.d.aR(0),$async$zy)
case 5:if(e&&r.c!=null)r.c.a0(y.q).f.aQ(A.cZ(null,null,null,null,null,B.t,null,A.d("Este slide ainda n\xe3o tem narra\xe7\xe3o",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
x=1
break
case 4:u=7
r.l(new C.cSR(r))
q=r.d
x=10
return A.b(q.Nm(o),$async$zy)
case 10:x=e?11:12
break
case 11:x=13
return A.b(q.ej(0),$async$zy)
case 13:case 12:s.push(9)
x=8
break
case 7:u=6
n=t.pop()
q=r.c
if(q!=null)q.a0(y.q).f.aQ(A.cZ(null,null,null,null,null,B.t,null,A.d("N\xe3o foi poss\xedvel reproduzir o \xe1udio deste slide",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
s.push(9)
x=8
break
case 6:s=[2]
case 8:u=2
if(r.c!=null)r.l(new C.cSS(r))
x=s.pop()
break
case 9:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$zy,w)},
aGA(d){var x,w=this
if(d<0||d>=w.gtJ().length){w.d.dl(0)
return}x=w.y
w.l(new C.cSP(w,d))
w.zy(d,x)},
bpf(){var x=this,w=x.x+1
if(w>=x.gtJ().length){if(x.c!=null)x.l(new C.cSI(x))
return}x.l(new C.cSJ(x,w))
x.zy(w,!0)},
H2(){var x=0,w=A.m(y.H),v,u=this,t,s
var $async$H2=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:x=u.y?3:4
break
case 3:x=5
return A.b(u.d.dl(0),$async$H2)
case 5:x=1
break
case 4:t=u.d
if(A.eW(t.fr.d)!=null){s=t.k3
s=(s.e.b!==B.bh?s.gB(0):null).a.a===B.mQ}else s=!0
x=s?6:8
break
case 6:x=9
return A.b(u.zy(u.x,!0),$async$H2)
case 9:x=7
break
case 8:x=10
return A.b(t.ej(0),$async$H2)
case 10:case 7:case 1:return A.k(v,w)}})
return A.l($async$H2,w)},
PS(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$PS=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:p=s.r
o=p==null?null:p.x
if(o==null){s.c.a0(y.q).f.aQ(A.cZ(null,null,null,null,null,B.t,null,A.d("Entre para curtir",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
x=1
break}p=$.b5().b
p===$&&A.e()
r=p
u=4
x=s.as?7:9
break
case 7:x=10
return A.b(r.a3("apresentacao_likes").hv(0).ab("apresentacao_id",s.a.c).ab("user_id",o),$async$PS)
case 10:s.l(new C.cSK(s))
x=8
break
case 9:p=y.N
x=11
return A.b(r.a3("apresentacao_likes").eM(0,A.a6(["apresentacao_id",s.a.c,"user_id",o],p,p)),$async$PS)
case 11:s.l(new C.cSL(s))
case 8:u=2
x=6
break
case 4:u=3
n=t.pop()
s.c.a0(y.q).f.aQ(A.cZ(null,null,null,null,null,B.t,null,A.d("N\xe3o foi poss\xedvel curtir agora.",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$PS,w)},
Qk(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$Qk=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:p=s.r
o=p==null?null:p.x
if(o==null){s.c.a0(y.q).f.aQ(A.cZ(null,null,null,null,null,B.t,null,A.d("Entre para favoritar",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
x=1
break}p=$.b5().b
p===$&&A.e()
r=p
u=4
x=s.at?7:9
break
case 7:x=10
return A.b(r.a3("apresentacao_favoritos").hv(0).ab("apresentacao_id",s.a.c).ab("user_id",o),$async$Qk)
case 10:s.l(new C.cSN(s))
x=8
break
case 9:p=y.N
x=11
return A.b(r.a3("apresentacao_favoritos").eM(0,A.a6(["apresentacao_id",s.a.c,"user_id",o],p,p)),$async$Qk)
case 11:s.l(new C.cSO(s))
s.c.a0(y.q).f.aQ(A.cZ(null,null,null,null,null,B.t,null,A.d("Adicionada aos favoritos",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
case 8:u=2
x=6
break
case 4:u=3
n=t.pop()
s.c.a0(y.q).f.aQ(A.cZ(null,null,null,null,null,B.t,null,A.d("N\xe3o foi poss\xedvel favoritar agora.",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Qk,w)},
a0r(){var x=0,w=A.m(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m
var $async$a0r=A.i(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:n="https://vacatio.com.br/apresentacao/"+t.a.c
v=3
q=$.rY()
p=t.r
p=p==null?null:p.b
if(p==null)p="Apresenta\xe7\xe3o narrada"
x=6
return A.b(q.hE(0,M.tJ(null,null,p,n)),$async$a0r)
case 6:v=1
x=5
break
case 3:v=2
m=u.pop()
s=A.a3(m)
r=A.al(m)
x=5
break
case 2:x=1
break
case 5:return A.k(null,w)
case 1:return A.j(u.at(-1),w)}})
return A.l($async$a0r,w)},
a19(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$a19=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:o=B.b.q(s.e.a.a)
n=s.r
m=n==null?null:n.x
if(J.aq(o)===0){x=1
break}if(m==null){s.c.a0(y.q).f.aQ(A.cZ(null,null,null,null,null,B.t,null,A.d("Entre para comentar",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
x=1
break}u=4
n=$.b5().b
n===$&&A.e()
q=y.N
x=7
return A.b(n.a3("apresentacao_comentarios").eM(0,A.a6(["apresentacao_id",s.a.c,"user_id",m,"texto",o],q,q)).aB(0,"id, texto, created_at").Nu(0),$async$a19)
case 7:r=e
s.l(new C.cSM(s,r))
u=2
x=6
break
case 4:u=3
l=t.pop()
s.c.a0(y.q).f.aQ(A.cZ(null,null,null,null,null,B.t,null,A.d("N\xe3o foi poss\xedvel comentar",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$a19,w)},
bdd(){var x=null,w=this.c
w.toString
A.dI(B.y,x,new C.cSE(this),x,w,!0,!0,!0,N.pW,x,x,!1,!1,y.H)},
A(a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=null,a2=4279769113,a3=1000,a4=1e6,a5="sem narra\xe7\xe3o"
if(a0.w)return D.dRf
x=a0.r
if(x==null||a0.gtJ().length===0)return A.bD(a1,A.dA(a2),A.aP(A.x(A.a([D.ejO,B.J,A.cK(B.lR,a1,new C.cSU(a6),A.c_(B.f.j(0.1),a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1))],y.p),B.i,a1,B.d,B.F,0,B.j),a1,a1,a1),a1,a1,a1)
w=a0.gtJ()
v=a0.x
u=w[v]
w=a0.ch
t=v<w.length?w[v]:B.Z
s=B.c.c1(w,B.Z,new C.cSV())
w=a0.ch
v=w.length
r=a0.gtJ().length
q=A.bV(w,0,A.cu(a0.x,"count",y.S),A.a2(w).c).c1(0,B.Z,new C.cSW())
w=t.a
p=B.m.ai(w,a3)
o=p>0?B.k.K(B.m.ai(a0.CW.a,a3)/p,0,1):0
p=a0.CW.a
n=w>p?new A.aS(w-p):B.Z
m=s.a
l=B.m.ai(m,a3)
k=l>0?B.k.K(B.m.ai(q.a+p,a3)/l,0,1):(a0.x+1)/a0.gtJ().length
p=A.dA(a2)
l=A.d(x.b,a1,1,B.x,a1,a1,K.B0,a1,a1,a1)
j=a0.x
i=a0.gtJ().length
h=m>0
if(h){v=v===r?"":"~"
v=" \xb7 "+v+C.auU(B.m.ai(m,a4))+" no total"}else v=""
r=y.p
v=A.F(A.a([new A.dV(new C.cSX(a6),"Voltar",a1),B.U,A.a1(A.x(A.a([l,A.d("Slide "+(j+1)+" de "+i+v,a1,a1,a1,a1,a1,D.J7,a1,a1,a1)],r),B.n,a1,B.d,B.e,0,B.j),1),A.bd(a1,a1,a1,a1,D.bw6,a1,a1,new C.cSY(a0),a1,a1,A.ig(a1,B.f.j(0.1),a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1),"Girar tela",a1)],r),B.i,a1,B.d,B.e,0,a1)
i=A.fW(B.f.j(0.15),A.r(999),a1,a1,6,o,G.x3)
j=A.d("Slide "+(a0.x+1),a1,a1,a1,a1,a1,D.axB,a1,a1,a1)
l=w>0
j=A.x(A.a([i,B.aa,A.F(A.a([j,A.d(l?"-"+C.auU(B.m.ai(n.a,a4)):a5,a1,a1,a1,a1,a1,D.axB,a1,a1,a1)],r),B.i,a1,B.es,B.e,0,a1)],r),B.i,a1,B.d,B.e,0,B.j)
i=a0.Q
g=i?1.5708:0
i=i?0.72:1
f=u.b
if(f!=null){e=a0.x
e=A.dO(A.r(16),A.i_(f,B.v,1280,new C.cSZ(),B.cT,!1,a1,a1,a1,a1,a1,B.cm,a1),B.a0,new A.z(e,y.a))
f=e}else f=D.aFz
i=A.a1(A.aP(new A.B(B.e5,A.lC(B.v,g,A.eP(B.v,new A.fb(f,S.fQ,a1,B.ac,B.ac,A.oH(),A.hW(),a1),a1,i,a1,a1),a1),a1),a1,a1,a1),1)
f=A.fW(B.f.j(0.15),A.r(999),a1,a1,4,k,G.x3)
g=A.d(C.auU(B.m.ai(q.a+a0.CW.a,a4)),a1,a1,a1,a1,a1,D.J7,a1,a1,a1)
w=A.d(l?"slide "+C.auU(B.m.ai(a0.CW.a,a4))+" / "+C.auU(B.m.ai(w,a4)):a5,a1,a1,a1,a1,a1,D.J7,a1,a1,a1)
w=A.F(A.a([g,w,A.d(h?C.auU(B.m.ai(m,a4)):"--:--",a1,a1,a1,a1,a1,D.J7,a1,a1,a1)],r),B.i,a1,B.es,B.e,0,a1)
m=a0.x===0?a1:new C.cT_(a0)
m=A.bd(a1,a1,a1,a1,T.a4R,a1,a1,m,a1,a1,A.ig(a1,B.f.j(0.1),a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,E.wj,a1,a1,a1,a1,a1),"Slide anterior",a1)
l=a0.y
h=l?"Pausar":"Reproduzir"
if(a0.z)l=D.dWI
else{g=A.am(l?B.nO:B.ds,a1,a1,a1,a1,28)
l=g}h=F.yk(a1,l,D.flK,a0.gbgh(),A.ig(a1,B.o,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,D.dWf,a1,a1,a1,a1,a1),h)
l=a0.x===a0.gtJ().length-1?a1:new C.cT0(a0)
l=A.F(A.a([m,B.ew,h,B.ew,A.bd(a1,a1,a1,a1,U.Pk,a1,a1,l,a1,a1,A.ig(a1,B.f.j(0.1),a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,E.wj,a1,a1,a1,a1,a1),"Pr\xf3ximo slide",a1)],r),B.i,a1,B.aq,B.e,0,a1)
m=a0.as
h=m?B.dr:B.ci
h=a0.ZL(m,h,a0.gbq7(),""+a0.ax)
m=a0.ZL(!1,B.fU,a0.gbdc(),""+a0.ay.length)
g=a0.ZL(!1,V.mr,a0.gbob(),"Enviar")
e=a0.at
d=e?I.hU:W.jC
return A.bD(a1,p,A.cp(!0,A.x(A.a([new A.B(B.bc,v,a1),new A.B(R.yk,j,a1),i,new A.B(B.bc,A.x(A.a([f,B.M,w,B.z,l,B.M,A.F(A.a([h,m,g,a0.ZL(e,d,a0.gbtL(),"Salvar")],r),B.i,a1,B.GS,B.e,0,a1)],r),B.i,a1,B.d,B.e,0,B.j),a1)],r),B.i,a1,B.d,B.e,0,B.j),B.W,!0),a1,a1,a1)},
ZL(d,e,f,g){var x=null,w=A.r(12)
return A.aG(!1,w,!0,new A.B(B.fh,A.x(A.a([A.am(e,d?B.o:B.f,x,x,x,24),B.aa,A.d(g,x,x,x,x,x,X.tt,x,x,x)],y.p),B.i,x,B.d,B.F,0,B.j),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,x)}}
var z=a.updateTypes(["aa<~>()","~()","jj(A,T,dH?)","RA(X<c,@>)","Oy(X<c,@>)"])
C.cT3.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new C.cT2(x,d))
if(d.b===B.mQ)x.bpf()},
$S:182}
C.cT2.prototype={
$0(){return this.a.y=this.b.a},
$S:0}
C.cT4.prototype={
$1(d){var x=this.a
if(x.c!=null)x.l(new C.cT1(x,d))},
$S:4}
C.cT1.prototype={
$0(){return this.a.CW=this.b},
$S:0}
C.cSF.prototype={
$0(){var x,w,v=null,u=this.a,t=u.r=this.b
u.w=!1
x=t==null
w=x?v:t.f
u.as=w===!0
w=x?v:t.r
u.at=w===!0
w=x?v:t.e
u.ax=w==null?0:w
t=x?v:t.w
u.ay=t==null?D.ado:t},
$S:0}
C.cSG.prototype={
$1(d){},
$S:15}
C.cSH.prototype={
$0(){return this.a.w=!1},
$S:0}
C.cSQ.prototype={
$0(){var x=A.I(this.b,y.d)
return this.a.ch=x},
$S:0}
C.cSR.prototype={
$0(){return this.a.z=!0},
$S:0}
C.cSS.prototype={
$0(){return this.a.z=!1},
$S:0}
C.cSP.prototype={
$0(){var x=this.a
x.x=this.b
x.CW=B.Z},
$S:0}
C.cSI.prototype={
$0(){return this.a.y=!1},
$S:0}
C.cSJ.prototype={
$0(){var x=this.a
x.x=this.b
x.CW=B.Z},
$S:0}
C.cSK.prototype={
$0(){var x,w=this.a
w.as=!1
x=w.ax
w.ax=x>0?x-1:0},
$S:0}
C.cSL.prototype={
$0(){var x=this.a
x.as=!0;++x.ax},
$S:0}
C.cSN.prototype={
$0(){return this.a.at=!1},
$S:0}
C.cSO.prototype={
$0(){return this.a.at=!0},
$S:0}
C.cSM.prototype={
$0(){var x=this.a,w=A.a([C.eeW(this.b)],y.G)
J.em(w,x.ay)
x.ay=w
x.e.cm(0,B.bO)},
$S:0}
C.cSE.prototype={
$1(d){return new A.lB(new C.cSD(this.a),null)},
$S:78}
C.cSD.prototype={
$2(d,e){var x,w,v,u=null,t=y.w,s=A.ad(d,B.X,t).w
t=A.ad(d,B.fq,t).w
x=this.a
w=x.ay.length
v=y.p
return new A.a9(u,s.a.b*0.7,new A.B(new A.P(16,16,16,16+t.f.d),A.x(A.a([D.er0,B.z,A.a1(w===0?D.ehk:L.h2(!0,u,u,new C.cSA(x),w,u,u,u,u,B.B,new C.cSB(),!1),1),B.z,A.F(A.a([A.a1(A.d5(u,B.u,!1,u,!0,B.t,u,A.d7(),x.e,u,u,u,u,u,2,A.en(u,new A.cb(4,A.r(12),B.KB),u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,B.bQ,"Escreva um coment\xe1rio\u2026",u,u,u,u,u,u,u,u,u,u,!0,!0,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),B.E,!0,u,u,!0,u,!1,u,B.aT,u,u,u,u,u,u,u,u,u,1,u,u,!1,"\u2022",u,u,u,u,u,!1,u,u,!1,u,!0,u,B.ao,u,u,u,u,u,u,u,u,u,u,u,B.bu,!0,B.ag,u,B.b0,u,u,u,u),1),B.N,F.yk(u,D.bvH,u,new C.cSC(x,e),A.ig(u,B.o,u,u,u,u,u,u,u,u,u,u,u,u,E.wj,u,u,u,u,u),"Enviar coment\xe1rio")],v),B.i,u,B.d,B.e,0,u)],v),B.n,u,B.d,B.e,0,B.j),u),u)},
$S:630}
C.cSB.prototype={
$2(d,e){return B.z},
$S:11}
C.cSA.prototype={
$2(d,e){var x=null,w=this.a.ay[e],v=A.ej(w.c),u=A.ai(B.a1,1),t=A.r(12),s=y.p,r=A.a([A.d(w.b,x,x,x,x,x,B.l5,x,x,x)],s)
if(v!=null)B.c.v(r,A.a([B.aa,A.d(B.b.aP(B.m.p(A.dk(v)),2,"0")+"/"+B.b.aP(B.m.p(A.cO(v)),2,"0")+"/"+A.cW(v),x,x,x,x,x,B.dF,x,x,x)],s))
return A.v(x,A.x(r,B.n,x,B.d,B.e,0,B.j),B.h,x,x,new A.t(x,x,u,t,x,x,B.l),x,x,x,x,B.bc,x,x,x)},
$S:138}
C.cSC.prototype={
$0(){var x=0,w=A.m(y.H),v=this
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:x=2
return A.b(v.a.a19(),$async$$0)
case 2:v.b.$1(new C.cSz())
return A.k(null,w)}})
return A.l($async$$0,w)},
$S:3}
C.cSz.prototype={
$0(){},
$S:0}
C.cSU.prototype={
$0(){return A.dy(this.a)},
$S:0}
C.cSV.prototype={
$2(d,e){return new A.aS(d.a+e.a)},
$S:631}
C.cSW.prototype={
$2(d,e){return new A.aS(d.a+e.a)},
$S:631}
C.cSX.prototype={
$0(){return A.dy(this.a)},
$S:0}
C.cSY.prototype={
$0(){var x=this.a
return x.l(new C.cST(x))},
$S:0}
C.cST.prototype={
$0(){var x=this.a
return x.Q=!x.Q},
$S:0}
C.cSZ.prototype={
$3(d,e,f){return D.aFy},
$S:z+2}
C.cT_.prototype={
$0(){var x=this.a
return x.aGA(x.x-1)},
$S:0}
C.cT0.prototype={
$0(){var x=this.a
return x.aGA(x.x+1)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u
x(C,"f3D","eLE",3)
x(C,"f3C","eDd",4)
var v
w(v=C.apa.prototype,"gbgh","H2",0)
w(v,"gbq7","PS",0)
w(v,"gbtL","Qk",0)
w(v,"gbob","a0r",0)
w(v,"gbdc","bdd",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.T,[C.RA,C.Oy,C.ayM])
w(C.zd,A.Q)
w(C.apa,A.Z)
x(A.bA,[C.cT3,C.cT4,C.cSG,C.cSE,C.cSZ])
x(A.c7,[C.cT2,C.cT1,C.cSF,C.cSH,C.cSQ,C.cSR,C.cSS,C.cSP,C.cSI,C.cSJ,C.cSK,C.cSL,C.cSN,C.cSO,C.cSM,C.cSC,C.cSz,C.cSU,C.cSX,C.cSY,C.cST,C.cT_,C.cT0])
x(A.co,[C.cSD,C.cSB,C.cSA,C.cSV,C.cSW])})()
A.bm(b.typeUniverse,JSON.parse('{"zd":{"Q":[],"h":[]},"apa":{"Z":["zd"]}}'))
var y=(function rtii(){var x=A.G
return{d:x("aS"),o:x("o<me>"),G:x("o<Oy>"),z:x("o<aS>"),p:x("o<h>"),P:x("X<c,@>"),w:x("dc"),N:x("c"),O:x("z<c>"),a:x("z<p>"),q:x("fC"),S:x("p"),I:x("ayM?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.a0_=new A.fr(B.uk,!0,null,null)
D.aFy=new H.jj(1.7777777777777777,D.a0_,null)
D.fhW=new A.z("sem-imagem",y.O)
D.aFz=new H.jj(1.7777777777777777,D.a0_,D.fhW)
D.bvH=new A.a7(P.yO,18,null,null,null,null)
D.bqG=new A.ah(58688,"MaterialIcons",!1)
D.bw6=new A.a7(D.bqG,null,B.f,null,null,null)
D.ado=x([],y.G)
D.cAW=x([],y.z)
D.cAX=x([],A.G("o<RA>"))
D.aSB=new A.i3(null,null,null,null,null,B.b9,null,null,null,null)
D.egN=new A.H("Carregando slides\u2026",null,Q.awp,null,null,null,null,null,null,null,null)
D.c5u=x([D.aSB,B.z,D.egN],y.p)
D.b_O=new A.ee(B.B,B.d,B.F,B.i,null,B.j,null,0,D.c5u,null)
D.aRt=new A.cV(B.v,null,null,D.b_O,null)
D.dRf=new A.oq(null,D.aRt,null,B.L,null,null)
D.dWf=new A.ak(64,64)
D.dWI=new A.a9(28,28,B.oJ,null)
D.J7=new A.u(!0,B.nq,null,null,null,null,11,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axB=new A.u(!0,B.m5,null,null,null,null,10,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ehk=new A.H("Seja o primeiro a comentar.",null,B.fb,null,null,null,null,null,null,null,null)
D.ejO=new A.H("Apresenta\xe7\xe3o indispon\xedvel.",null,B.j7,null,null,null,null,null,null,null,null)
D.er0=new A.H("Coment\xe1rios",null,O.Jj,null,null,null,null,null,null,null,null)
D.flK=new A.z("apresentacao-play",y.O)})()};
(a=>{a["VjXqRPBj2WFZwbioJ7ghGxQ6vyY="]=a.current})($__dart_deferred_initializers__);