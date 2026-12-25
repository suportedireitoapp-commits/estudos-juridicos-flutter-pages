((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,I,F,C={
iV(d){var x=d==null?null:B.b.q(J.a2(d))
return x==null?"":x},
aqC(d){if(!isFinite(d)||d<0)return"--:--"
return""+B.m.ah(d,60)+":"+B.b.aN(B.m.n(B.m.ac(B.m.a4(d,60))),2,"0")},
evA(d){var x,w,v="imagem_url",u="audio_url",t=J.P(d),s=A.c7(t.h(d,"slide_index"))
s=s==null?null:B.l.a8(s)
if(s==null)s=0
x=C.iV(t.h(d,v)).length===0?null:C.iV(t.h(d,v))
w=C.iV(t.h(d,u)).length===0?null:C.iV(t.h(d,u))
if(C.iV(t.h(d,"roteiro")).length!==0)C.iV(t.h(d,"roteiro"))
return new C.Qr(s,x,w)},
eng(d){return C.e_p(d)},
e_p(d){var x=J.P(d)
C.iV(x.h(d,"id"))
return new C.Ny(C.iV(x.h(d,"texto")),C.iV(x.h(d,"created_at")))},
Mq(d){return C.eKv(d)},
eKv(b3){var x=0,w=A.l(y.I),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2
var $async$Mq=A.h(function(b4,b5){if(b4===1){t.push(b5)
x=u}for(;;)switch(x){case 0:a9=$.b_().b
a9===$&&A.f()
s=a9
a9=s.gaM().e.a
r=a9==null?null:a9.r
x=3
return A.b(s.a0("apresentacoes_narradas").aD(0,"id, titulo, descricao, total_slides, livro_tabela, livro_id").a9("id",b3).eE().aF(0,B.dX),$async$Mq)
case 3:d=b5
if(d==null){v=null
x=1
break}x=4
return A.b(s.a0("apresentacao_slides").aD(0,"slide_index, imagem_url, audio_url, roteiro").a9("apresentacao_id",b3).Lf(0,"slide_index").aF(0,B.dX),$async$Mq)
case 4:a0=b5
q=0
p=!1
o=!1
n=A.a([],y.G)
u=6
x=9
return A.b(s.a0("apresentacao_likes").lO(0,B.nh).a9("apresentacao_id",b3).aF(0,B.bf),$async$Mq)
case 9:q=b5
u=2
x=8
break
case 6:u=5
b0=t.pop()
m=A.a0(b0)
l=A.ak(b0)
x=8
break
case 5:x=2
break
case 8:u=11
x=14
return A.b(s.a0("apresentacao_comentarios").aD(0,"id, texto, created_at").a9("apresentacao_id",b3).cc(0,"created_at",!1).aF(0,B.bf),$async$Mq)
case 14:k=b5
a9=J.dx(k,y.P)
a2=A.N(a9).i("aa<b0.E,Ny>")
a3=A.G(new A.aa(a9,C.eO7(),a2),a2.i("at.E"))
n=a3
u=2
x=13
break
case 11:u=10
b1=t.pop()
j=A.a0(b1)
i=A.ak(b1)
x=13
break
case 10:x=2
break
case 13:x=r!=null?15:16
break
case 15:u=18
x=21
return A.b(s.a0("apresentacao_likes").aD(0,"id").a9("apresentacao_id",b3).a9("user_id",r.a).eE(),$async$Mq)
case 21:h=b5
p=h!=null
x=22
return A.b(s.a0("apresentacao_favoritos").aD(0,"id").a9("apresentacao_id",b3).a9("user_id",r.a).eE(),$async$Mq)
case 22:g=b5
o=g!=null
u=2
x=20
break
case 18:u=17
b2=t.pop()
f=A.a0(b2)
e=A.ak(b2)
x=20
break
case 17:x=2
break
case 20:case 16:a9=J.P(d)
C.iV(a9.h(d,"id"))
a2=C.iV(a9.h(d,"titulo"))
if(C.iV(a9.h(d,"descricao")).length!==0)C.iV(a9.h(d,"descricao"))
a9=J.dx(a0,y.P)
a4=A.N(a9).i("aa<b0.E,Qr>")
a9=A.G(new A.aa(a9,C.eO8(),a4),a4.i("at.E"))
a4=q
a5=p
a6=o
a7=n
a8=r
v=new C.au2(a2,a9,a4,a5,a6,a7,a8==null?null:a8.a)
x=1
break
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Mq,w)},
ewk(d){return new C.yz(d,null)},
Qr:function Qr(d,e,f){this.a=d
this.b=e
this.c=f},
Ny:function Ny(d,e){this.b=d
this.c=e},
au2:function au2(d,e,f,g,h,i,j){var _=this
_.b=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j},
yz:function yz(d,e){this.c=d
this.a=e},
alP:function alP(d,e,f,g,h){var _=this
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
cG0:function cG0(d){this.a=d},
cG_:function cG_(d,e){this.a=d
this.b=e},
cG1:function cG1(d){this.a=d},
cFZ:function cFZ(d,e){this.a=d
this.b=e},
cFC:function cFC(d,e){this.a=d
this.b=e},
cFD:function cFD(){},
cFE:function cFE(d){this.a=d},
cFN:function cFN(d,e){this.a=d
this.b=e},
cFO:function cFO(d){this.a=d},
cFP:function cFP(d){this.a=d},
cFM:function cFM(d,e){this.a=d
this.b=e},
cFF:function cFF(d){this.a=d},
cFG:function cFG(d,e){this.a=d
this.b=e},
cFH:function cFH(d){this.a=d},
cFI:function cFI(d){this.a=d},
cFK:function cFK(d){this.a=d},
cFL:function cFL(d){this.a=d},
cFJ:function cFJ(d,e){this.a=d
this.b=e},
cFB:function cFB(d){this.a=d},
cFA:function cFA(d){this.a=d},
cFy:function cFy(){},
cFx:function cFx(d){this.a=d},
cFz:function cFz(d,e){this.a=d
this.b=e},
cFw:function cFw(){},
cFR:function cFR(d){this.a=d},
cFS:function cFS(){},
cFT:function cFT(){},
cFU:function cFU(d){this.a=d},
cFV:function cFV(d){this.a=d},
cFQ:function cFQ(d){this.a=d},
cFW:function cFW(){},
cFX:function cFX(d){this.a=d},
cFY:function cFY(d){this.a=d}},D,K,L,G,M,N,O,E,P,Q,R,H,S,T,U,V,W,X
J=c[1]
A=c[0]
B=c[2]
I=c[502]
F=c[237]
C=a.updateHolder(c[50],C)
D=c[937]
K=c[231]
L=c[244]
G=c[214]
M=c[266]
N=c[709]
O=c[513]
E=c[549]
P=c[908]
Q=c[829]
R=c[348]
H=c[474]
S=c[498]
T=c[418]
U=c[928]
V=c[504]
W=c[503]
X=c[573]
C.Qr.prototype={
glX(){return this.a}}
C.Ny.prototype={}
C.au2.prototype={
gaq(){return this.b}}
C.yz.prototype={
K(){var x=A.pe()
return new C.alP(x,new A.ci(B.aS,$.aD()),D.abT,D.ctL,B.Z)}}
C.alP.prototype={
gtj(){var x=this.r
x=x==null?null:x.d
return x==null?D.ctM:x},
a2(){var x,w,v=this
v.a7()
x=v.d
w=x.aa
v.f=new A.dX(w,w.$ti.i("dX<1>")).cP(new C.cG0(v))
x.ga9A().cP(new C.cG1(v))
v.oQ()},
p(){var x=this,w=x.f
if(w!=null)w.T(0)
x.d.p()
w=x.e
w.a1$=$.aD()
w.Y$=0
x.a5()},
oQ(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$oQ=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
o=s.a
x=7
return A.b(C.Mq(o.c),$async$oQ)
case 7:r=e
if(s.c==null){x=1
break}s.l(new C.cFC(s,r))
if(r!=null&&r.d.length!==0){for(o=r.d,n=o.length,m=0;m<o.length;o.length===n||(0,A.I)(o),++m){q=o[m]
p=q.b
if(p!=null&&s.c!=null){l=s.c
l.toString
A.a3C(new A.oH(p,1,null,B.cj),l,null).bV(new C.cFD())}}s.QG(r.d)
s.a2z(0)}u=2
x=6
break
case 4:u=3
j=t.pop()
if(s.c!=null)s.l(new C.cFE(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$oQ,w)},
QG(d){return this.bBI(d)},
bBI(d){var x=0,w=A.l(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$QG=A.h(function(e,a0){if(e===1){u.push(a0)
x=v}for(;;)switch(x){case 0:h=A.pe()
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
return A.b(h.AS(A.a([A.as9(A.d6(p,0,null),null,null)],l),null,null,!0).aF(0,B.eY),$async$QG)
case 14:j=a0
q=j==null?B.Z:j
v=2
x=13
break
case 11:v=10
f=u.pop()
o=A.a0(f)
n=A.ak(f)
x=13
break
case 10:x=2
break
case 13:case 9:J.be(g,q)
if(s.c!=null){new C.cFN(s,g).$0()
s.c.eN()}case 6:d.length===m||(0,A.I)(d),++k
x=5
break
case 7:t.push(4)
x=3
break
case 2:t=[1]
case 3:v=1
x=15
return A.b(h.p(),$async$QG)
case 15:x=t.pop()
break
case 4:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$QG,w)},
a2z(d){return this.bHE(d)},
bHE(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$a2z=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:o=s.gtj()[d].c
if(o==null){x=1
break}u=4
x=7
return A.b(s.d.MD(o),$async$a2z)
case 7:u=2
x=6
break
case 4:u=3
n=t.pop()
r=A.a0(n)
q=A.ak(n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$a2z,w)},
z4(d,e){return this.bQe(d,e)},
bQe(d,e){var x=0,w=A.l(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n
var $async$z4=A.h(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:o=r.gtj()[d].c
x=o==null?3:4
break
case 3:x=5
return A.b(r.d.aX(0),$async$z4)
case 5:if(e&&r.c!=null)r.c.a_(y.q).f.aJ(A.cI(null,null,null,null,null,B.v,null,A.d("Este slide ainda n\xe3o tem narra\xe7\xe3o",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
x=1
break
case 4:u=7
r.l(new C.cFO(r))
q=r.d
x=10
return A.b(q.MD(o),$async$z4)
case 10:x=e?11:12
break
case 11:x=13
return A.b(q.e5(0),$async$z4)
case 13:case 12:s.push(9)
x=8
break
case 7:u=6
n=t.pop()
q=r.c
if(q!=null)q.a_(y.q).f.aJ(A.cI(null,null,null,null,null,B.v,null,A.d("N\xe3o foi poss\xedvel reproduzir o \xe1udio deste slide",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
s.push(9)
x=8
break
case 6:s=[2]
case 8:u=2
if(r.c!=null)r.l(new C.cFP(r))
x=s.pop()
break
case 9:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$z4,w)},
aE4(d){var x,w=this
if(d<0||d>=w.gtj().length){w.d.dg(0)
return}x=w.y
w.l(new C.cFM(w,d))
w.z4(d,x)},
bkF(){var x=this,w=x.x+1
if(w>=x.gtj().length){if(x.c!=null)x.l(new C.cFF(x))
return}x.l(new C.cFG(x,w))
x.z4(w,!0)},
Gm(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$Gm=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:x=u.y?3:4
break
case 3:x=5
return A.b(u.d.dg(0),$async$Gm)
case 5:x=1
break
case 4:t=u.d
if(A.eQ(t.fr.d)!=null){s=t.k3
s=(s.e.b!==B.bg?s.gB(0):null).a.a===B.mE}else s=!0
x=s?6:8
break
case 6:x=9
return A.b(u.z4(u.x,!0),$async$Gm)
case 9:x=7
break
case 8:x=10
return A.b(t.e5(0),$async$Gm)
case 10:case 7:case 1:return A.j(v,w)}})
return A.k($async$Gm,w)},
P_(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$P_=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:p=s.r
o=p==null?null:p.x
if(o==null){s.c.a_(y.q).f.aJ(A.cI(null,null,null,null,null,B.v,null,A.d("Entre para curtir",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
x=1
break}p=$.b_().b
p===$&&A.f()
r=p
u=4
x=s.as?7:9
break
case 7:x=10
return A.b(r.a0("apresentacao_likes").hj(0).a9("apresentacao_id",s.a.c).a9("user_id",o),$async$P_)
case 10:s.l(new C.cFH(s))
x=8
break
case 9:p=y.N
x=11
return A.b(r.a0("apresentacao_likes").ev(0,A.a5(["apresentacao_id",s.a.c,"user_id",o],p,p)),$async$P_)
case 11:s.l(new C.cFI(s))
case 8:u=2
x=6
break
case 4:u=3
n=t.pop()
s.c.a_(y.q).f.aJ(A.cI(null,null,null,null,null,B.v,null,A.d("N\xe3o foi poss\xedvel curtir agora.",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$P_,w)},
Pr(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$Pr=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:p=s.r
o=p==null?null:p.x
if(o==null){s.c.a_(y.q).f.aJ(A.cI(null,null,null,null,null,B.v,null,A.d("Entre para favoritar",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
x=1
break}p=$.b_().b
p===$&&A.f()
r=p
u=4
x=s.at?7:9
break
case 7:x=10
return A.b(r.a0("apresentacao_favoritos").hj(0).a9("apresentacao_id",s.a.c).a9("user_id",o),$async$Pr)
case 10:s.l(new C.cFK(s))
x=8
break
case 9:p=y.N
x=11
return A.b(r.a0("apresentacao_favoritos").ev(0,A.a5(["apresentacao_id",s.a.c,"user_id",o],p,p)),$async$Pr)
case 11:s.l(new C.cFL(s))
s.c.a_(y.q).f.aJ(A.cI(null,null,null,null,null,B.v,null,A.d("Adicionada aos favoritos",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
case 8:u=2
x=6
break
case 4:u=3
n=t.pop()
s.c.a_(y.q).f.aJ(A.cI(null,null,null,null,null,B.v,null,A.d("N\xe3o foi poss\xedvel favoritar agora.",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Pr,w)},
a_8(){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m
var $async$a_8=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:n="https://vacatio.com.br/apresentacao/"+t.a.c
v=3
q=$.rp()
p=t.r
p=p==null?null:p.b
if(p==null)p="Apresenta\xe7\xe3o narrada"
x=6
return A.b(q.hq(0,K.t8(null,null,p,n)),$async$a_8)
case 6:v=1
x=5
break
case 3:v=2
m=u.pop()
s=A.a0(m)
r=A.ak(m)
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$a_8,w)},
a_P(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$a_P=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:o=B.b.q(s.e.a.a)
n=s.r
m=n==null?null:n.x
if(J.aq(o)===0){x=1
break}if(m==null){s.c.a_(y.q).f.aJ(A.cI(null,null,null,null,null,B.v,null,A.d("Entre para comentar",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
x=1
break}u=4
n=$.b_().b
n===$&&A.f()
q=y.N
x=7
return A.b(n.a0("apresentacao_comentarios").ev(0,A.a5(["apresentacao_id",s.a.c,"user_id",m,"texto",o],q,q)).aD(0,"id, texto, created_at").MK(0),$async$a_P)
case 7:r=e
s.l(new C.cFJ(s,r))
u=2
x=6
break
case 4:u=3
l=t.pop()
s.c.a_(y.q).f.aJ(A.cI(null,null,null,null,null,B.v,null,A.d("N\xe3o foi poss\xedvel comentar",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$a_P,w)},
b8K(){var x=null,w=this.c
w.toString
A.dl(B.x,x,new C.cFB(this),x,w,!0,!0,!0,M.px,x,x,!1,!1,y.H)},
A(a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=null,a2=4279769113,a3=1000,a4=1e6,a5="sem narra\xe7\xe3o"
if(a0.w)return D.dJ_
x=a0.r
if(x==null||a0.gtj().length===0)return A.by(a1,A.d8(a2),A.aR(A.x(A.a([D.eaR,B.K,A.cp(B.o0,a1,new C.cFR(a6),A.bP(B.f.j(0.1),a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1))],y.p),B.j,a1,B.d,B.E,0,B.i),a1,a1,a1),a1,a1,a1)
w=a0.gtj()
v=a0.x
u=w[v]
w=a0.ch
t=v<w.length?w[v]:B.Z
s=B.c.cg(w,B.Z,new C.cFS())
w=a0.ch
v=w.length
r=a0.gtj().length
q=A.c3(w,0,A.cx(a0.x,"count",y.S),A.a3(w).c).cg(0,B.Z,new C.cFT())
w=t.a
p=B.m.ah(w,a3)
o=p>0?B.l.U(B.m.ah(a0.CW.a,a3)/p,0,1):0
p=a0.CW.a
n=w>p?new A.b2(w-p):B.Z
m=s.a
l=B.m.ah(m,a3)
k=l>0?B.l.U(B.m.ah(q.a+p,a3)/l,0,1):(a0.x+1)/a0.gtj().length
p=A.d8(a2)
l=A.d(x.b,a1,1,B.y,a1,a1,Q.AG,a1,a1,a1)
j=a0.x
i=a0.gtj().length
h=m>0
if(h){v=v===r?"":"~"
v=" \xb7 "+v+C.aqC(B.m.ah(m,a4))+" no total"}else v=""
r=y.p
v=A.M(A.a([new A.dL(new C.cFU(a6),"Voltar",a1),B.U,A.Z(A.x(A.a([l,A.d("Slide "+(j+1)+" de "+i+v,a1,a1,a1,a1,a1,D.IA,a1,a1,a1)],r),B.n,a1,B.d,B.e,0,B.i),1),A.b5(a1,a1,a1,a1,D.bsA,a1,a1,new C.cFV(a0),a1,a1,A.hM(a1,B.f.j(0.1),a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1),"Girar tela",a1)],r),B.j,a1,B.d,B.e,0,a1,a1)
i=A.fm(B.f.j(0.15),A.p(999),a1,a1,6,a1,a1,o,H.mV)
j=A.d("Slide "+(a0.x+1),a1,a1,a1,a1,a1,D.aw9,a1,a1,a1)
l=w>0
j=A.x(A.a([i,B.aa,A.M(A.a([j,A.d(l?"-"+C.aqC(B.m.ah(n.a,a4)):a5,a1,a1,a1,a1,a1,D.aw9,a1,a1,a1)],r),B.j,a1,B.eo,B.e,0,a1,a1)],r),B.j,a1,B.d,B.e,0,B.i)
i=a0.Q
g=i?1.5708:0
i=i?0.72:1
f=u.b
if(f!=null){e=a0.x
e=A.dD(A.p(16),A.hE(f,B.w,1280,new C.cFW(),B.cQ,!1,a1,a1,a1,a1,a1,B.cj,a1),B.a1,new A.z(e,y.a))
f=e}else f=D.aDY
i=A.Z(A.aR(new A.B(B.dG,A.mH(g,A.hQ(B.w,new A.hn(f,S.lh,a1,B.aF,B.aF,A.zl(),A.jD(),a1),a1,i,a1,a1)),a1),a1,a1,a1),1)
f=A.fm(B.f.j(0.15),A.p(999),a1,a1,4,a1,a1,k,H.mV)
g=A.d(C.aqC(B.m.ah(q.a+a0.CW.a,a4)),a1,a1,a1,a1,a1,D.IA,a1,a1,a1)
w=A.d(l?"slide "+C.aqC(B.m.ah(a0.CW.a,a4))+" / "+C.aqC(B.m.ah(w,a4)):a5,a1,a1,a1,a1,a1,D.IA,a1,a1,a1)
w=A.M(A.a([g,w,A.d(h?C.aqC(B.m.ah(m,a4)):"--:--",a1,a1,a1,a1,a1,D.IA,a1,a1,a1)],r),B.j,a1,B.eo,B.e,0,a1,a1)
m=a0.x===0?a1:new C.cFX(a0)
m=A.b5(a1,a1,a1,a1,T.a3q,a1,a1,m,a1,a1,A.hM(a1,B.f.j(0.1),a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,E.wc,a1,a1,a1,a1,a1),"Slide anterior",a1)
l=a0.y
h=l?"Pausar":"Reproduzir"
if(a0.z)l=D.dOg
else{g=A.al(l?B.nt:B.dw,a1,a1,a1,a1,28)
l=g}h=G.vO(a1,l,D.fce,a0.gbbP(),A.hM(a1,B.o,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,D.dNS,a1,a1,a1,a1,a1),h)
l=a0.x===a0.gtj().length-1?a1:new C.cFY(a0)
l=A.M(A.a([m,B.eN,h,B.eN,A.b5(a1,a1,a1,a1,U.OD,a1,a1,l,a1,a1,A.hM(a1,B.f.j(0.1),a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,E.wc,a1,a1,a1,a1,a1),"Pr\xf3ximo slide",a1)],r),B.j,a1,B.al,B.e,0,a1,a1)
m=a0.as
h=m?B.df:B.c3
h=a0.Yx(m,h,a0.gblx(),""+a0.ax)
m=a0.Yx(!1,B.fN,a0.gb8J(),""+a0.ay.length)
g=a0.Yx(!1,V.mh,a0.gbjA(),"Enviar")
e=a0.at
d=e?I.hN:W.jh
return A.by(a1,p,A.ch(!0,A.x(A.a([new A.B(B.bc,v,a1),new A.B(R.y2,j,a1),i,new A.B(B.bc,A.x(A.a([f,B.M,w,B.z,l,B.M,A.M(A.a([h,m,g,a0.Yx(e,d,a0.gbp8(),"Salvar")],r),B.j,a1,B.Gu,B.e,0,a1,a1)],r),B.j,a1,B.d,B.e,0,B.i),a1)],r),B.j,a1,B.d,B.e,0,B.i),B.W,!0),a1,a1,a1)},
Yx(d,e,f,g){var x=null,w=A.p(12)
return A.aA(!1,w,!0,new A.B(B.fb,A.x(A.a([A.al(e,d?B.o:B.f,x,x,x,24),B.aa,A.d(g,x,x,x,x,x,X.t7,x,x,x)],y.p),B.j,x,B.d,B.E,0,B.i),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,x)}}
var z=a.updateTypes(["a9<~>()","~()","iZ(D,Q,dw?)","Qr(U<c,@>)","Ny(U<c,@>)"])
C.cG0.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new C.cG_(x,d))
if(d.b===B.mE)x.bkF()},
$S:169}
C.cG_.prototype={
$0(){return this.a.y=this.b.a},
$S:0}
C.cG1.prototype={
$1(d){var x=this.a
if(x.c!=null)x.l(new C.cFZ(x,d))},
$S:5}
C.cFZ.prototype={
$0(){return this.a.CW=this.b},
$S:0}
C.cFC.prototype={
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
u.ay=t==null?D.abT:t},
$S:0}
C.cFD.prototype={
$1(d){},
$S:16}
C.cFE.prototype={
$0(){return this.a.w=!1},
$S:0}
C.cFN.prototype={
$0(){var x=A.G(this.b,y.d)
return this.a.ch=x},
$S:0}
C.cFO.prototype={
$0(){return this.a.z=!0},
$S:0}
C.cFP.prototype={
$0(){return this.a.z=!1},
$S:0}
C.cFM.prototype={
$0(){var x=this.a
x.x=this.b
x.CW=B.Z},
$S:0}
C.cFF.prototype={
$0(){return this.a.y=!1},
$S:0}
C.cFG.prototype={
$0(){var x=this.a
x.x=this.b
x.CW=B.Z},
$S:0}
C.cFH.prototype={
$0(){var x,w=this.a
w.as=!1
x=w.ax
w.ax=x>0?x-1:0},
$S:0}
C.cFI.prototype={
$0(){var x=this.a
x.as=!0;++x.ax},
$S:0}
C.cFK.prototype={
$0(){return this.a.at=!1},
$S:0}
C.cFL.prototype={
$0(){return this.a.at=!0},
$S:0}
C.cFJ.prototype={
$0(){var x=this.a,w=A.a([C.e_p(this.b)],y.G)
J.ei(w,x.ay)
x.ay=w
x.e.cd(0,B.bL)},
$S:0}
C.cFB.prototype={
$1(d){return new A.jQ(new C.cFA(this.a),null)},
$S:71}
C.cFA.prototype={
$2(d,e){var x,w,v,u=null,t=y.w,s=A.ab(d,B.T,t).w
t=A.ab(d,B.fo,t).w
x=this.a
w=x.ay.length
v=y.p
return new A.ac(u,s.a.b*0.7,new A.B(new A.O(16,16,16,16+t.f.d),A.x(A.a([D.ei0,B.z,A.Z(w===0?D.e8q:L.fU(!0,u,u,new C.cFx(x),w,u,u,u,u,B.B,new C.cFy(),!1),1),B.z,A.M(A.a([A.Z(A.cT(u,B.t,!1,u,!0,B.v,u,A.cW(),x.e,u,u,u,u,u,2,A.ea(u,new A.cb(4,A.p(12),B.K5),u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,B.bM,"Escreva um coment\xe1rio\u2026",u,u,u,u,u,u,u,u,u,u,!0,!0,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),B.H,!0,u,u,!0,u,!1,u,B.aH,u,u,u,u,u,u,u,u,u,1,u,u,!1,"\u2022",u,u,u,u,u,!1,u,u,!1,u,!0,u,B.ak,u,u,u,u,u,u,u,u,u,u,u,B.bA,!0,B.ag,u,B.aQ,u,u,u,u),1),B.O,G.vO(u,D.bs8,u,new C.cFz(x,e),A.hM(u,B.o,u,u,u,u,u,u,u,u,u,u,u,u,E.wc,u,u,u,u,u),"Enviar coment\xe1rio")],v),B.j,u,B.d,B.e,0,u,u)],v),B.n,u,B.d,B.e,0,B.i),u),u)},
$S:594}
C.cFy.prototype={
$2(d,e){return B.z},
$S:12}
C.cFx.prototype={
$2(d,e){var x=null,w=this.a.ay[e],v=A.en(w.c),u=A.ah(B.a0,1),t=A.p(12),s=y.p,r=A.a([A.d(w.b,x,x,x,x,x,B.kX,x,x,x)],s)
if(v!=null)B.c.v(r,A.a([B.aa,A.d(B.b.aN(B.m.n(A.d9(v)),2,"0")+"/"+B.b.aN(B.m.n(A.cB(v)),2,"0")+"/"+A.cH(v),x,x,x,x,x,B.dD,x,x,x)],s))
return A.r(x,A.x(r,B.n,x,B.d,B.e,0,B.i),B.h,x,x,new A.u(x,x,u,t,x,x,B.k),x,x,x,x,B.bc,x,x,x)},
$S:124}
C.cFz.prototype={
$0(){var x=0,w=A.l(y.H),v=this
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:x=2
return A.b(v.a.a_P(),$async$$0)
case 2:v.b.$1(new C.cFw())
return A.j(null,w)}})
return A.k($async$$0,w)},
$S:2}
C.cFw.prototype={
$0(){},
$S:0}
C.cFR.prototype={
$0(){return A.dq(this.a)},
$S:0}
C.cFS.prototype={
$2(d,e){return new A.b2(d.a+e.a)},
$S:595}
C.cFT.prototype={
$2(d,e){return new A.b2(d.a+e.a)},
$S:595}
C.cFU.prototype={
$0(){return A.dq(this.a)},
$S:0}
C.cFV.prototype={
$0(){var x=this.a
return x.l(new C.cFQ(x))},
$S:0}
C.cFQ.prototype={
$0(){var x=this.a
return x.Q=!x.Q},
$S:0}
C.cFW.prototype={
$3(d,e,f){return D.aDX},
$S:z+2}
C.cFX.prototype={
$0(){var x=this.a
return x.aE4(x.x-1)},
$S:0}
C.cFY.prototype={
$0(){var x=this.a
return x.aE4(x.x+1)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u
x(C,"eO8","evA",3)
x(C,"eO7","eng",4)
var v
w(v=C.alP.prototype,"gbbP","Gm",0)
w(v,"gblx","P_",0)
w(v,"gbp8","Pr",0)
w(v,"gbjA","a_8",0)
w(v,"gb8J","b8K",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.Q,[C.Qr,C.Ny,C.au2])
w(C.yz,A.X)
w(C.alP,A.a7)
x(A.c0,[C.cG0,C.cG1,C.cFD,C.cFB,C.cFW])
x(A.ck,[C.cG_,C.cFZ,C.cFC,C.cFE,C.cFN,C.cFO,C.cFP,C.cFM,C.cFF,C.cFG,C.cFH,C.cFI,C.cFK,C.cFL,C.cFJ,C.cFz,C.cFw,C.cFR,C.cFU,C.cFV,C.cFQ,C.cFX,C.cFY])
x(A.cK,[C.cFA,C.cFy,C.cFx,C.cFS,C.cFT])})()
A.bF(b.typeUniverse,JSON.parse('{"yz":{"X":[],"m":[]},"alP":{"a7":["yz"]}}'))
var y=(function rtii(){var x=A.K
return{d:x("b2"),o:x("q<lY>"),G:x("q<Ny>"),z:x("q<b2>"),p:x("q<m>"),P:x("U<c,@>"),w:x("d5"),N:x("c"),O:x("z<c>"),a:x("z<o>"),q:x("ff"),S:x("o"),I:x("au2?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Zx=new A.fX(B.u_,!0,null,null)
D.aDX=new F.iZ(1.7777777777777777,D.Zx,null)
D.f8t=new A.z("sem-imagem",y.O)
D.aDY=new F.iZ(1.7777777777777777,D.Zx,D.f8t)
D.bs8=new A.a4(O.uR,18,null,null,null,null)
D.bn7=new A.ag(58688,"MaterialIcons",!1)
D.bsA=new A.a4(D.bn7,null,B.f,null,null,null)
D.abT=x([],y.G)
D.ctL=x([],y.z)
D.ctM=x([],A.K("q<Qr>"))
D.aQN=new A.hJ(null,null,null,null,null,B.b5,null,null,null,null)
D.e7T=new A.E("Carregando slides\u2026",null,P.av3,null,null,null,null,null,null,null,null)
D.c_1=x([D.aQN,B.z,D.e7T],y.p)
D.aXV=new A.e9(B.B,B.d,B.E,B.j,null,B.i,null,0,D.c_1,null)
D.aPH=new A.cV(B.w,null,null,D.aXV,null)
D.dJ_=new A.nX(null,D.aPH,null,B.L,null,null)
D.dNS=new A.ao(64,64)
D.dOg=new A.ac(28,28,B.oo,null)
D.IA=new A.t(!0,B.nc,null,null,null,null,11,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aw9=new A.t(!0,B.lb,null,null,null,null,10,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8q=new A.E("Seja o primeiro a comentar.",null,B.eP,null,null,null,null,null,null,null,null)
D.eaR=new A.E("Apresenta\xe7\xe3o indispon\xedvel.",null,B.iW,null,null,null,null,null,null,null,null)
D.ei0=new A.E("Coment\xe1rios",null,N.IL,null,null,null,null,null,null,null,null)
D.fce=new A.z("apresentacao-play",y.O)})()};
(a=>{a["gshxiwNDmJo0XoooiJDP7paxqME="]=a.current})($__dart_deferred_initializers__);