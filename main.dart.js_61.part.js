((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,I,F,C={
iW(d){var x=d==null?null:B.b.q(J.a3(d))
return x==null?"":x},
aqz(d){if(!isFinite(d)||d<0)return"--:--"
return""+B.m.ah(d,60)+":"+B.b.aN(B.m.n(B.m.ac(B.m.a4(d,60))),2,"0")},
ev9(d){var x,w,v="imagem_url",u="audio_url",t=J.P(d),s=A.c7(t.h(d,"slide_index"))
s=s==null?null:B.l.a8(s)
if(s==null)s=0
x=C.iW(t.h(d,v)).length===0?null:C.iW(t.h(d,v))
w=C.iW(t.h(d,u)).length===0?null:C.iW(t.h(d,u))
if(C.iW(t.h(d,"roteiro")).length!==0)C.iW(t.h(d,"roteiro"))
return new C.Qq(s,x,w)},
emS(d){return C.e_1(d)},
e_1(d){var x=J.P(d)
C.iW(x.h(d,"id"))
return new C.Ny(C.iW(x.h(d,"texto")),C.iW(x.h(d,"created_at")))},
Mq(d){return C.eK4(d)},
eK4(b3){var x=0,w=A.l(y.I),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2
var $async$Mq=A.h(function(b4,b5){if(b4===1){t.push(b5)
x=u}for(;;)switch(x){case 0:a9=$.b_().b
a9===$&&A.f()
s=a9
a9=s.gaM().e.a
r=a9==null?null:a9.r
x=3
return A.b(s.a0("apresentacoes_narradas").aD(0,"id, titulo, descricao, total_slides, livro_tabela, livro_id").a9("id",b3).eD().aF(0,B.dX),$async$Mq)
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
return A.b(s.a0("apresentacao_likes").lO(0,B.ng).a9("apresentacao_id",b3).aF(0,B.bf),$async$Mq)
case 9:q=b5
u=2
x=8
break
case 6:u=5
b0=t.pop()
m=A.a1(b0)
l=A.ak(b0)
x=8
break
case 5:x=2
break
case 8:u=11
x=14
return A.b(s.a0("apresentacao_comentarios").aD(0,"id, texto, created_at").a9("apresentacao_id",b3).cc(0,"created_at",!1).aF(0,B.bf),$async$Mq)
case 14:k=b5
a9=J.dw(k,y.P)
a2=A.N(a9).i("aa<b0.E,Ny>")
a3=A.G(new A.aa(a9,C.eNG(),a2),a2.i("at.E"))
n=a3
u=2
x=13
break
case 11:u=10
b1=t.pop()
j=A.a1(b1)
i=A.ak(b1)
x=13
break
case 10:x=2
break
case 13:x=r!=null?15:16
break
case 15:u=18
x=21
return A.b(s.a0("apresentacao_likes").aD(0,"id").a9("apresentacao_id",b3).a9("user_id",r.a).eD(),$async$Mq)
case 21:h=b5
p=h!=null
x=22
return A.b(s.a0("apresentacao_favoritos").aD(0,"id").a9("apresentacao_id",b3).a9("user_id",r.a).eD(),$async$Mq)
case 22:g=b5
o=g!=null
u=2
x=20
break
case 18:u=17
b2=t.pop()
f=A.a1(b2)
e=A.ak(b2)
x=20
break
case 17:x=2
break
case 20:case 16:a9=J.P(d)
C.iW(a9.h(d,"id"))
a2=C.iW(a9.h(d,"titulo"))
if(C.iW(a9.h(d,"descricao")).length!==0)C.iW(a9.h(d,"descricao"))
a9=J.dw(a0,y.P)
a4=A.N(a9).i("aa<b0.E,Qq>")
a9=A.G(new A.aa(a9,C.eNH(),a4),a4.i("at.E"))
a4=q
a5=p
a6=o
a7=n
a8=r
v=new C.au_(a2,a9,a4,a5,a6,a7,a8==null?null:a8.a)
x=1
break
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Mq,w)},
evU(d){return new C.yz(d,null)},
Qq:function Qq(d,e,f){this.a=d
this.b=e
this.c=f},
Ny:function Ny(d,e){this.b=d
this.c=e},
au_:function au_(d,e,f,g,h,i,j){var _=this
_.b=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j},
yz:function yz(d,e){this.c=d
this.a=e},
alM:function alM(d,e,f,g,h){var _=this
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
cFR:function cFR(d){this.a=d},
cFQ:function cFQ(d,e){this.a=d
this.b=e},
cFS:function cFS(d){this.a=d},
cFP:function cFP(d,e){this.a=d
this.b=e},
cFs:function cFs(d,e){this.a=d
this.b=e},
cFt:function cFt(){},
cFu:function cFu(d){this.a=d},
cFD:function cFD(d,e){this.a=d
this.b=e},
cFE:function cFE(d){this.a=d},
cFF:function cFF(d){this.a=d},
cFC:function cFC(d,e){this.a=d
this.b=e},
cFv:function cFv(d){this.a=d},
cFw:function cFw(d,e){this.a=d
this.b=e},
cFx:function cFx(d){this.a=d},
cFy:function cFy(d){this.a=d},
cFA:function cFA(d){this.a=d},
cFB:function cFB(d){this.a=d},
cFz:function cFz(d,e){this.a=d
this.b=e},
cFr:function cFr(d){this.a=d},
cFq:function cFq(d){this.a=d},
cFo:function cFo(){},
cFn:function cFn(d){this.a=d},
cFp:function cFp(d,e){this.a=d
this.b=e},
cFm:function cFm(){},
cFH:function cFH(d){this.a=d},
cFI:function cFI(){},
cFJ:function cFJ(){},
cFK:function cFK(d){this.a=d},
cFL:function cFL(d){this.a=d},
cFG:function cFG(d){this.a=d},
cFM:function cFM(){},
cFN:function cFN(d){this.a=d},
cFO:function cFO(d){this.a=d}},D,K,L,G,M,N,O,E,P,Q,R,H,S,T,U,V,W,X
J=c[1]
A=c[0]
B=c[2]
I=c[502]
F=c[237]
C=a.updateHolder(c[50],C)
D=c[936]
K=c[231]
L=c[244]
G=c[214]
M=c[266]
N=c[708]
O=c[513]
E=c[548]
P=c[907]
Q=c[828]
R=c[348]
H=c[474]
S=c[498]
T=c[418]
U=c[927]
V=c[504]
W=c[503]
X=c[572]
C.Qq.prototype={
glX(){return this.a}}
C.Ny.prototype={}
C.au_.prototype={
gaq(){return this.b}}
C.yz.prototype={
K(){var x=A.pe()
return new C.alM(x,new A.ci(B.aS,$.aD()),D.abQ,D.ctL,B.a_)}}
C.alM.prototype={
gti(){var x=this.r
x=x==null?null:x.d
return x==null?D.ctM:x},
a2(){var x,w,v=this
v.a7()
x=v.d
w=x.aa
v.f=new A.dW(w,w.$ti.i("dW<1>")).cP(new C.cFR(v))
x.ga9A().cP(new C.cFS(v))
v.oR()},
p(){var x=this,w=x.f
if(w!=null)w.T(0)
x.d.p()
w=x.e
w.a1$=$.aD()
w.Y$=0
x.a5()},
oR(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$oR=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
o=s.a
x=7
return A.b(C.Mq(o.c),$async$oR)
case 7:r=e
if(s.c==null){x=1
break}s.l(new C.cFs(s,r))
if(r!=null&&r.d.length!==0){for(o=r.d,n=o.length,m=0;m<o.length;o.length===n||(0,A.I)(o),++m){q=o[m]
p=q.b
if(p!=null&&s.c!=null){l=s.c
l.toString
A.a3z(new A.oH(p,1,null,B.cj),l,null).bZ(new C.cFt())}}s.QF(r.d)
s.a2z(0)}u=2
x=6
break
case 4:u=3
j=t.pop()
if(s.c!=null)s.l(new C.cFu(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$oR,w)},
QF(d){return this.bBG(d)},
bBG(d){var x=0,w=A.l(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$QF=A.h(function(e,a0){if(e===1){u.push(a0)
x=v}for(;;)switch(x){case 0:h=A.pe()
g=A.a([],y.z)
v=2
m=d.length,l=y.o,k=0
case 5:if(!(k<d.length)){x=7
break}r=d[k]
q=B.a_
p=r.c
x=p!=null?8:9
break
case 8:v=11
x=14
return A.b(h.AS(A.a([A.as6(A.d6(p,0,null),null,null)],l),null,null,!0).aF(0,B.eZ),$async$QF)
case 14:j=a0
q=j==null?B.a_:j
v=2
x=13
break
case 11:v=10
f=u.pop()
o=A.a1(f)
n=A.ak(f)
x=13
break
case 10:x=2
break
case 13:case 9:J.bf(g,q)
if(s.c!=null){new C.cFD(s,g).$0()
s.c.eP()}case 6:d.length===m||(0,A.I)(d),++k
x=5
break
case 7:t.push(4)
x=3
break
case 2:t=[1]
case 3:v=1
x=15
return A.b(h.p(),$async$QF)
case 15:x=t.pop()
break
case 4:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$QF,w)},
a2z(d){return this.bHB(d)},
bHB(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$a2z=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:o=s.gti()[d].c
if(o==null){x=1
break}u=4
x=7
return A.b(s.d.MD(o),$async$a2z)
case 7:u=2
x=6
break
case 4:u=3
n=t.pop()
r=A.a1(n)
q=A.ak(n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$a2z,w)},
z4(d,e){return this.bQb(d,e)},
bQb(d,e){var x=0,w=A.l(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n
var $async$z4=A.h(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:o=r.gti()[d].c
x=o==null?3:4
break
case 3:x=5
return A.b(r.d.aX(0),$async$z4)
case 5:if(e&&r.c!=null)r.c.a_(y.q).f.aJ(A.cI(null,null,null,null,null,B.v,null,A.d("Este slide ainda n\xe3o tem narra\xe7\xe3o",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
x=1
break
case 4:u=7
r.l(new C.cFE(r))
q=r.d
x=10
return A.b(q.MD(o),$async$z4)
case 10:x=e?11:12
break
case 11:x=13
return A.b(q.e4(0),$async$z4)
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
if(r.c!=null)r.l(new C.cFF(r))
x=s.pop()
break
case 9:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$z4,w)},
aE4(d){var x,w=this
if(d<0||d>=w.gti().length){w.d.dg(0)
return}x=w.y
w.l(new C.cFC(w,d))
w.z4(d,x)},
bkF(){var x=this,w=x.x+1
if(w>=x.gti().length){if(x.c!=null)x.l(new C.cFv(x))
return}x.l(new C.cFw(x,w))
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
s=(s.e.b!==B.bg?s.gB(0):null).a.a===B.mD}else s=!0
x=s?6:8
break
case 6:x=9
return A.b(u.z4(u.x,!0),$async$Gm)
case 9:x=7
break
case 8:x=10
return A.b(t.e4(0),$async$Gm)
case 10:case 7:case 1:return A.j(v,w)}})
return A.k($async$Gm,w)},
OZ(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$OZ=A.h(function(d,e){if(d===1){t.push(e)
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
return A.b(r.a0("apresentacao_likes").hj(0).a9("apresentacao_id",s.a.c).a9("user_id",o),$async$OZ)
case 10:s.l(new C.cFx(s))
x=8
break
case 9:p=y.N
x=11
return A.b(r.a0("apresentacao_likes").eu(0,A.a5(["apresentacao_id",s.a.c,"user_id",o],p,p)),$async$OZ)
case 11:s.l(new C.cFy(s))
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
return A.k($async$OZ,w)},
Pq(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$Pq=A.h(function(d,e){if(d===1){t.push(e)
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
return A.b(r.a0("apresentacao_favoritos").hj(0).a9("apresentacao_id",s.a.c).a9("user_id",o),$async$Pq)
case 10:s.l(new C.cFA(s))
x=8
break
case 9:p=y.N
x=11
return A.b(r.a0("apresentacao_favoritos").eu(0,A.a5(["apresentacao_id",s.a.c,"user_id",o],p,p)),$async$Pq)
case 11:s.l(new C.cFB(s))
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
return A.k($async$Pq,w)},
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
s=A.a1(m)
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
return A.b(n.a0("apresentacao_comentarios").eu(0,A.a5(["apresentacao_id",s.a.c,"user_id",m,"texto",o],q,q)).aD(0,"id, texto, created_at").MK(0),$async$a_P)
case 7:r=e
s.l(new C.cFz(s,r))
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
A.dl(B.x,x,new C.cFr(this),x,w,!0,!0,!0,M.px,x,x,!1,!1,y.H)},
A(a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=null,a2=4279769113,a3=1000,a4=1e6,a5="sem narra\xe7\xe3o"
if(a0.w)return D.dIY
x=a0.r
if(x==null||a0.gti().length===0)return A.by(a1,A.d8(a2),A.aR(A.x(A.a([D.eaQ,B.K,A.cp(B.o0,a1,new C.cFH(a6),A.bP(B.f.j(0.1),a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1))],y.p),B.j,a1,B.d,B.E,0,B.i),a1,a1,a1),a1,a1,a1)
w=a0.gti()
v=a0.x
u=w[v]
w=a0.ch
t=v<w.length?w[v]:B.a_
s=B.c.cg(w,B.a_,new C.cFI())
w=a0.ch
v=w.length
r=a0.gti().length
q=A.c3(w,0,A.cx(a0.x,"count",y.S),A.a0(w).c).cg(0,B.a_,new C.cFJ())
w=t.a
p=B.m.ah(w,a3)
o=p>0?B.l.U(B.m.ah(a0.CW.a,a3)/p,0,1):0
p=a0.CW.a
n=w>p?new A.b2(w-p):B.a_
m=s.a
l=B.m.ah(m,a3)
k=l>0?B.l.U(B.m.ah(q.a+p,a3)/l,0,1):(a0.x+1)/a0.gti().length
p=A.d8(a2)
l=A.d(x.b,a1,1,B.y,a1,a1,Q.AD,a1,a1,a1)
j=a0.x
i=a0.gti().length
h=m>0
if(h){v=v===r?"":"~"
v=" \xb7 "+v+C.aqz(B.m.ah(m,a4))+" no total"}else v=""
r=y.p
v=A.M(A.a([new A.dL(new C.cFK(a6),"Voltar",a1),B.U,A.Z(A.x(A.a([l,A.d("Slide "+(j+1)+" de "+i+v,a1,a1,a1,a1,a1,D.Iw,a1,a1,a1)],r),B.n,a1,B.d,B.e,0,B.i),1),A.b5(a1,a1,a1,a1,D.bsC,a1,a1,new C.cFL(a0),a1,a1,A.hM(a1,B.f.j(0.1),a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1),"Girar tela",a1)],r),B.j,a1,B.d,B.e,0,a1,a1)
i=A.fl(B.f.j(0.15),A.p(999),a1,a1,6,a1,a1,o,H.mU)
j=A.d("Slide "+(a0.x+1),a1,a1,a1,a1,a1,D.aw9,a1,a1,a1)
l=w>0
j=A.x(A.a([i,B.aa,A.M(A.a([j,A.d(l?"-"+C.aqz(B.m.ah(n.a,a4)):a5,a1,a1,a1,a1,a1,D.aw9,a1,a1,a1)],r),B.j,a1,B.eo,B.e,0,a1,a1)],r),B.j,a1,B.d,B.e,0,B.i)
i=a0.Q
g=i?1.5708:0
i=i?0.72:1
f=u.b
if(f!=null){e=a0.x
e=A.dD(A.p(16),A.hF(f,B.w,1280,new C.cFM(),B.cQ,!1,a1,a1,a1,a1,a1,B.cj,a1),B.a1,new A.z(e,y.a))
f=e}else f=D.aDY
i=A.Z(A.aR(new A.B(B.dE,A.lm(g,A.hQ(B.w,new A.hn(f,S.li,a1,B.aF,B.aF,A.zl(),A.jD(),a1),a1,i,a1,a1)),a1),a1,a1,a1),1)
f=A.fl(B.f.j(0.15),A.p(999),a1,a1,4,a1,a1,k,H.mU)
g=A.d(C.aqz(B.m.ah(q.a+a0.CW.a,a4)),a1,a1,a1,a1,a1,D.Iw,a1,a1,a1)
w=A.d(l?"slide "+C.aqz(B.m.ah(a0.CW.a,a4))+" / "+C.aqz(B.m.ah(w,a4)):a5,a1,a1,a1,a1,a1,D.Iw,a1,a1,a1)
w=A.M(A.a([g,w,A.d(h?C.aqz(B.m.ah(m,a4)):"--:--",a1,a1,a1,a1,a1,D.Iw,a1,a1,a1)],r),B.j,a1,B.eo,B.e,0,a1,a1)
m=a0.x===0?a1:new C.cFN(a0)
m=A.b5(a1,a1,a1,a1,T.a3n,a1,a1,m,a1,a1,A.hM(a1,B.f.j(0.1),a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,E.wc,a1,a1,a1,a1,a1),"Slide anterior",a1)
l=a0.y
h=l?"Pausar":"Reproduzir"
if(a0.z)l=D.dOe
else{g=A.al(l?B.nt:B.dO,a1,a1,a1,a1,28)
l=g}h=G.vO(a1,l,D.fcd,a0.gbbP(),A.hM(a1,B.o,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,D.dNQ,a1,a1,a1,a1,a1),h)
l=a0.x===a0.gti().length-1?a1:new C.cFO(a0)
l=A.M(A.a([m,B.eN,h,B.eN,A.b5(a1,a1,a1,a1,U.OA,a1,a1,l,a1,a1,A.hM(a1,B.f.j(0.1),a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,E.wc,a1,a1,a1,a1,a1),"Pr\xf3ximo slide",a1)],r),B.j,a1,B.al,B.e,0,a1,a1)
m=a0.as
h=m?B.df:B.c7
h=a0.Yw(m,h,a0.gblx(),""+a0.ax)
m=a0.Yw(!1,B.fN,a0.gb8J(),""+a0.ay.length)
g=a0.Yw(!1,V.mg,a0.gbjA(),"Enviar")
e=a0.at
d=e?I.hN:W.jh
return A.by(a1,p,A.ch(!0,A.x(A.a([new A.B(B.bc,v,a1),new A.B(R.y2,j,a1),i,new A.B(B.bc,A.x(A.a([f,B.M,w,B.z,l,B.M,A.M(A.a([h,m,g,a0.Yw(e,d,a0.gbp7(),"Salvar")],r),B.j,a1,B.Gq,B.e,0,a1,a1)],r),B.j,a1,B.d,B.e,0,B.i),a1)],r),B.j,a1,B.d,B.e,0,B.i),B.W,!0),a1,a1,a1)},
Yw(d,e,f,g){var x=null,w=A.p(12)
return A.aA(!1,w,!0,new A.B(B.fb,A.x(A.a([A.al(e,d?B.o:B.f,x,x,x,24),B.aa,A.d(g,x,x,x,x,x,X.t8,x,x,x)],y.p),B.j,x,B.d,B.E,0,B.i),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,x)}}
var z=a.updateTypes(["a9<~>()","~()","j_(D,Q,dv?)","Qq(V<c,@>)","Ny(V<c,@>)"])
C.cFR.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new C.cFQ(x,d))
if(d.b===B.mD)x.bkF()},
$S:168}
C.cFQ.prototype={
$0(){return this.a.y=this.b.a},
$S:0}
C.cFS.prototype={
$1(d){var x=this.a
if(x.c!=null)x.l(new C.cFP(x,d))},
$S:5}
C.cFP.prototype={
$0(){return this.a.CW=this.b},
$S:0}
C.cFs.prototype={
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
u.ay=t==null?D.abQ:t},
$S:0}
C.cFt.prototype={
$1(d){},
$S:17}
C.cFu.prototype={
$0(){return this.a.w=!1},
$S:0}
C.cFD.prototype={
$0(){var x=A.G(this.b,y.d)
return this.a.ch=x},
$S:0}
C.cFE.prototype={
$0(){return this.a.z=!0},
$S:0}
C.cFF.prototype={
$0(){return this.a.z=!1},
$S:0}
C.cFC.prototype={
$0(){var x=this.a
x.x=this.b
x.CW=B.a_},
$S:0}
C.cFv.prototype={
$0(){return this.a.y=!1},
$S:0}
C.cFw.prototype={
$0(){var x=this.a
x.x=this.b
x.CW=B.a_},
$S:0}
C.cFx.prototype={
$0(){var x,w=this.a
w.as=!1
x=w.ax
w.ax=x>0?x-1:0},
$S:0}
C.cFy.prototype={
$0(){var x=this.a
x.as=!0;++x.ax},
$S:0}
C.cFA.prototype={
$0(){return this.a.at=!1},
$S:0}
C.cFB.prototype={
$0(){return this.a.at=!0},
$S:0}
C.cFz.prototype={
$0(){var x=this.a,w=A.a([C.e_1(this.b)],y.G)
J.e9(w,x.ay)
x.ay=w
x.e.cd(0,B.bL)},
$S:0}
C.cFr.prototype={
$1(d){return new A.jQ(new C.cFq(this.a),null)},
$S:72}
C.cFq.prototype={
$2(d,e){var x,w,v,u=null,t=y.w,s=A.ab(d,B.T,t).w
t=A.ab(d,B.fo,t).w
x=this.a
w=x.ay.length
v=y.p
return new A.ac(u,s.a.b*0.7,new A.B(new A.O(16,16,16,16+t.f.d),A.x(A.a([D.ei_,B.z,A.Z(w===0?D.e8o:L.fU(!0,u,u,new C.cFn(x),w,u,u,u,u,B.B,new C.cFo(),!1),1),B.z,A.M(A.a([A.Z(A.cT(u,B.t,!1,u,!0,B.v,u,A.cW(),x.e,u,u,u,u,u,2,A.eb(u,new A.cb(4,A.p(12),B.K1),u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,B.bM,"Escreva um coment\xe1rio\u2026",u,u,u,u,u,u,u,u,u,u,!0,!0,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),B.H,!0,u,u,!0,u,!1,u,B.aH,u,u,u,u,u,u,u,u,u,1,u,u,!1,"\u2022",u,u,u,u,u,!1,u,u,!1,u,!0,u,B.ak,u,u,u,u,u,u,u,u,u,u,u,B.bz,!0,B.ag,u,B.aQ,u,u,u,u),1),B.O,G.vO(u,D.bsa,u,new C.cFp(x,e),A.hM(u,B.o,u,u,u,u,u,u,u,u,u,u,u,u,E.wc,u,u,u,u,u),"Enviar coment\xe1rio")],v),B.j,u,B.d,B.e,0,u,u)],v),B.n,u,B.d,B.e,0,B.i),u),u)},
$S:601}
C.cFo.prototype={
$2(d,e){return B.z},
$S:12}
C.cFn.prototype={
$2(d,e){var x=null,w=this.a.ay[e],v=A.en(w.c),u=A.ah(B.a0,1),t=A.p(12),s=y.p,r=A.a([A.d(w.b,x,x,x,x,x,B.kY,x,x,x)],s)
if(v!=null)B.c.v(r,A.a([B.aa,A.d(B.b.aN(B.m.n(A.d9(v)),2,"0")+"/"+B.b.aN(B.m.n(A.cA(v)),2,"0")+"/"+A.cH(v),x,x,x,x,x,B.dC,x,x,x)],s))
return A.r(x,A.x(r,B.n,x,B.d,B.e,0,B.i),B.h,x,x,new A.u(x,x,u,t,x,x,B.k),x,x,x,x,B.bc,x,x,x)},
$S:156}
C.cFp.prototype={
$0(){var x=0,w=A.l(y.H),v=this
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:x=2
return A.b(v.a.a_P(),$async$$0)
case 2:v.b.$1(new C.cFm())
return A.j(null,w)}})
return A.k($async$$0,w)},
$S:2}
C.cFm.prototype={
$0(){},
$S:0}
C.cFH.prototype={
$0(){return A.dp(this.a)},
$S:0}
C.cFI.prototype={
$2(d,e){return new A.b2(d.a+e.a)},
$S:602}
C.cFJ.prototype={
$2(d,e){return new A.b2(d.a+e.a)},
$S:602}
C.cFK.prototype={
$0(){return A.dp(this.a)},
$S:0}
C.cFL.prototype={
$0(){var x=this.a
return x.l(new C.cFG(x))},
$S:0}
C.cFG.prototype={
$0(){var x=this.a
return x.Q=!x.Q},
$S:0}
C.cFM.prototype={
$3(d,e,f){return D.aDX},
$S:z+2}
C.cFN.prototype={
$0(){var x=this.a
return x.aE4(x.x-1)},
$S:0}
C.cFO.prototype={
$0(){var x=this.a
return x.aE4(x.x+1)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u
x(C,"eNH","ev9",3)
x(C,"eNG","emS",4)
var v
w(v=C.alM.prototype,"gbbP","Gm",0)
w(v,"gblx","OZ",0)
w(v,"gbp7","Pq",0)
w(v,"gbjA","a_8",0)
w(v,"gb8J","b8K",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.Q,[C.Qq,C.Ny,C.au_])
w(C.yz,A.X)
w(C.alM,A.a7)
x(A.c0,[C.cFR,C.cFS,C.cFt,C.cFr,C.cFM])
x(A.ck,[C.cFQ,C.cFP,C.cFs,C.cFu,C.cFD,C.cFE,C.cFF,C.cFC,C.cFv,C.cFw,C.cFx,C.cFy,C.cFA,C.cFB,C.cFz,C.cFp,C.cFm,C.cFH,C.cFK,C.cFL,C.cFG,C.cFN,C.cFO])
x(A.cK,[C.cFq,C.cFo,C.cFn,C.cFI,C.cFJ])})()
A.bE(b.typeUniverse,JSON.parse('{"yz":{"X":[],"m":[]},"alM":{"a7":["yz"]}}'))
var y=(function rtii(){var x=A.K
return{d:x("b2"),o:x("q<lZ>"),G:x("q<Ny>"),z:x("q<b2>"),p:x("q<m>"),P:x("V<c,@>"),w:x("d5"),N:x("c"),O:x("z<c>"),a:x("z<o>"),q:x("ff"),S:x("o"),I:x("au_?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Zv=new A.fY(B.qq,!0,null,null)
D.aDX=new F.j_(1.7777777777777777,D.Zv,null)
D.f8s=new A.z("sem-imagem",y.O)
D.aDY=new F.j_(1.7777777777777777,D.Zv,D.f8s)
D.bsa=new A.a4(O.uR,18,null,null,null,null)
D.bn8=new A.ag(58688,"MaterialIcons",!1)
D.bsC=new A.a4(D.bn8,null,B.f,null,null,null)
D.abQ=x([],y.G)
D.ctL=x([],y.z)
D.ctM=x([],A.K("q<Qq>"))
D.aQP=new A.hJ(null,null,null,null,null,B.b5,null,null,null,null)
D.e7R=new A.E("Carregando slides\u2026",null,P.av3,null,null,null,null,null,null,null,null)
D.c_2=x([D.aQP,B.z,D.e7R],y.p)
D.aXX=new A.ea(B.B,B.d,B.E,B.j,null,B.i,null,0,D.c_2,null)
D.aPJ=new A.cU(B.w,null,null,D.aXX,null)
D.dIY=new A.nX(null,D.aPJ,null,B.L,null,null)
D.dNQ=new A.ao(64,64)
D.dOe=new A.ac(28,28,B.oo,null)
D.Iw=new A.t(!0,B.nb,null,null,null,null,11,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aw9=new A.t(!0,B.lc,null,null,null,null,10,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8o=new A.E("Seja o primeiro a comentar.",null,B.eP,null,null,null,null,null,null,null,null)
D.eaQ=new A.E("Apresenta\xe7\xe3o indispon\xedvel.",null,B.iW,null,null,null,null,null,null,null,null)
D.ei_=new A.E("Coment\xe1rios",null,N.IH,null,null,null,null,null,null,null,null)
D.fcd=new A.z("apresentacao-play",y.O)})()};
(a=>{a["1OYBfX7c2oaz/ht/WGilTfqwdxk="]=a.current})($__dart_deferred_initializers__);