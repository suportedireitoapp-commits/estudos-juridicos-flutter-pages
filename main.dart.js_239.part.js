((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,I,K,L,F,M,C={
iV(d){var x=d==null?null:B.b.q(J.a1(d))
return x==null?"":x},
aqK(d){if(!isFinite(d)||d<0)return"--:--"
return""+B.m.ah(d,60)+":"+B.b.aN(B.m.n(B.m.ab(B.m.a4(d,60))),2,"0")},
evU(d){var x,w,v="imagem_url",u="audio_url",t=J.P(d),s=A.c7(t.h(d,"slide_index"))
s=s==null?null:B.l.a8(s)
if(s==null)s=0
x=C.iV(t.h(d,v)).length===0?null:C.iV(t.h(d,v))
w=C.iV(t.h(d,u)).length===0?null:C.iV(t.h(d,u))
if(C.iV(t.h(d,"roteiro")).length!==0)C.iV(t.h(d,"roteiro"))
return new C.Qt(s,x,w)},
enz(d){return C.e_E(d)},
e_E(d){var x=J.P(d)
C.iV(x.h(d,"id"))
return new C.Ny(C.iV(x.h(d,"texto")),C.iV(x.h(d,"created_at")))},
Ms(d){return C.eKU(d)},
eKU(b3){var x=0,w=A.l(y.I),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2
var $async$Ms=A.h(function(b4,b5){if(b4===1){t.push(b5)
x=u}for(;;)switch(x){case 0:a9=$.b_().b
a9===$&&A.f()
s=a9
a9=s.gaL().e.a
r=a9==null?null:a9.r
x=3
return A.b(s.a0("apresentacoes_narradas").az(0,"id, titulo, descricao, total_slides, livro_tabela, livro_id").a9("id",b3).eq().aF(0,B.dY),$async$Ms)
case 3:d=b5
if(d==null){v=null
x=1
break}x=4
return A.b(s.a0("apresentacao_slides").az(0,"slide_index, imagem_url, audio_url, roteiro").a9("apresentacao_id",b3).Lc(0,"slide_index").aF(0,B.dY),$async$Ms)
case 4:a0=b5
q=0
p=!1
o=!1
n=A.a([],y.G)
u=6
x=9
return A.b(s.a0("apresentacao_likes").lO(0,B.nl).a9("apresentacao_id",b3).aF(0,B.bf),$async$Ms)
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
return A.b(s.a0("apresentacao_comentarios").az(0,"id, texto, created_at").a9("apresentacao_id",b3).ce(0,"created_at",!1).aF(0,B.bf),$async$Ms)
case 14:k=b5
a9=J.dv(k,y.P)
a2=A.N(a9).i("ab<b0.E,Ny>")
a3=A.G(new A.ab(a9,C.eOx(),a2),a2.i("at.E"))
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
return A.b(s.a0("apresentacao_likes").az(0,"id").a9("apresentacao_id",b3).a9("user_id",r.a).eq(),$async$Ms)
case 21:h=b5
p=h!=null
x=22
return A.b(s.a0("apresentacao_favoritos").az(0,"id").a9("apresentacao_id",b3).a9("user_id",r.a).eq(),$async$Ms)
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
a9=J.dv(a0,y.P)
a4=A.N(a9).i("ab<b0.E,Qt>")
a9=A.G(new A.ab(a9,C.eOy(),a4),a4.i("at.E"))
a4=q
a5=p
a6=o
a7=n
a8=r
v=new C.auc(a2,a9,a4,a5,a6,a7,a8==null?null:a8.a)
x=1
break
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Ms,w)},
ewE(d){return new C.yy(d,null)},
Qt:function Qt(d,e,f){this.a=d
this.b=e
this.c=f},
Ny:function Ny(d,e){this.b=d
this.c=e},
auc:function auc(d,e,f,g,h,i,j){var _=this
_.b=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j},
yy:function yy(d,e){this.c=d
this.a=e},
alY:function alY(d,e,f,g,h){var _=this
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
cGs:function cGs(d){this.a=d},
cGr:function cGr(d,e){this.a=d
this.b=e},
cGt:function cGt(d){this.a=d},
cGq:function cGq(d,e){this.a=d
this.b=e},
cG3:function cG3(d,e){this.a=d
this.b=e},
cG4:function cG4(){},
cG5:function cG5(d){this.a=d},
cGe:function cGe(d,e){this.a=d
this.b=e},
cGf:function cGf(d){this.a=d},
cGg:function cGg(d){this.a=d},
cGd:function cGd(d,e){this.a=d
this.b=e},
cG6:function cG6(d){this.a=d},
cG7:function cG7(d,e){this.a=d
this.b=e},
cG8:function cG8(d){this.a=d},
cG9:function cG9(d){this.a=d},
cGb:function cGb(d){this.a=d},
cGc:function cGc(d){this.a=d},
cGa:function cGa(d,e){this.a=d
this.b=e},
cG2:function cG2(d){this.a=d},
cG1:function cG1(d){this.a=d},
cG_:function cG_(){},
cFZ:function cFZ(d){this.a=d},
cG0:function cG0(d,e){this.a=d
this.b=e},
cFY:function cFY(){},
cGi:function cGi(d){this.a=d},
cGj:function cGj(){},
cGk:function cGk(){},
cGl:function cGl(d){this.a=d},
cGm:function cGm(d){this.a=d},
cGh:function cGh(d){this.a=d},
cGn:function cGn(){},
cGo:function cGo(d){this.a=d},
cGp:function cGp(d){this.a=d}},D,N,O,P,E,Q,R,G,S,T,U,V,W,X,H
J=c[1]
A=c[0]
B=c[2]
I=c[834]
K=c[505]
L=c[245]
F=c[213]
M=c[515]
C=a.updateHolder(c[49],C)
D=c[943]
N=c[230]
O=c[266]
P=c[712]
E=c[551]
Q=c[914]
R=c[349]
G=c[476]
S=c[501]
T=c[420]
U=c[934]
V=c[507]
W=c[506]
X=c[576]
H=c[236]
C.Qt.prototype={
glX(){return this.a}}
C.Ny.prototype={}
C.auc.prototype={
gaq(){return this.b}}
C.yy.prototype={
K(){var x=A.pe()
return new C.alY(x,new A.ci(B.aQ,$.aD()),D.abU,D.ct6,B.a_)}}
C.alY.prototype={
gti(){var x=this.r
x=x==null?null:x.d
return x==null?D.ct7:x},
a2(){var x,w,v=this
v.a7()
x=v.d
w=x.aa
v.f=new A.dW(w,w.$ti.i("dW<1>")).cQ(new C.cGs(v))
x.ga9w().cQ(new C.cGt(v))
v.oP()},
p(){var x=this,w=x.f
if(w!=null)w.T(0)
x.d.p()
w=x.e
w.a1$=$.aD()
w.Y$=0
x.a5()},
oP(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$oP=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
o=s.a
x=7
return A.b(C.Ms(o.c),$async$oP)
case 7:r=e
if(s.c==null){x=1
break}s.l(new C.cG3(s,r))
if(r!=null&&r.d.length!==0){for(o=r.d,n=o.length,m=0;m<o.length;o.length===n||(0,A.I)(o),++m){q=o[m]
p=q.b
if(p!=null&&s.c!=null){l=s.c
l.toString
A.a3I(new A.oH(p,1,null,B.ci),l,null).bU(new C.cG4())}}s.Qz(r.d)
s.a2p(0)}u=2
x=6
break
case 4:u=3
j=t.pop()
if(s.c!=null)s.l(new C.cG5(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$oP,w)},
Qz(d){return this.bBu(d)},
bBu(d){var x=0,w=A.l(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Qz=A.h(function(e,a0){if(e===1){u.push(a0)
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
return A.b(h.AS(A.a([A.asi(A.d6(p,0,null),null,null)],l),null,null,!0).aF(0,B.eV),$async$Qz)
case 14:j=a0
q=j==null?B.a_:j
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
case 13:case 9:J.bh(g,q)
if(s.c!=null){new C.cGe(s,g).$0()
s.c.eN()}case 6:d.length===m||(0,A.I)(d),++k
x=5
break
case 7:t.push(4)
x=3
break
case 2:t=[1]
case 3:v=1
x=15
return A.b(h.p(),$async$Qz)
case 15:x=t.pop()
break
case 4:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$Qz,w)},
a2p(d){return this.bHr(d)},
bHr(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$a2p=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:o=s.gti()[d].c
if(o==null){x=1
break}u=4
x=7
return A.b(s.d.MA(o),$async$a2p)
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
return A.k($async$a2p,w)},
z4(d,e){return this.bQ_(d,e)},
bQ_(d,e){var x=0,w=A.l(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n
var $async$z4=A.h(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:o=r.gti()[d].c
x=o==null?3:4
break
case 3:x=5
return A.b(r.d.aX(0),$async$z4)
case 5:if(e&&r.c!=null)r.c.a_(y.q).f.aK(A.cI(null,null,null,null,null,B.v,null,A.d("Este slide ainda n\xe3o tem narra\xe7\xe3o",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
x=1
break
case 4:u=7
r.l(new C.cGf(r))
q=r.d
x=10
return A.b(q.MA(o),$async$z4)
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
if(q!=null)q.a_(y.q).f.aK(A.cI(null,null,null,null,null,B.v,null,A.d("N\xe3o foi poss\xedvel reproduzir o \xe1udio deste slide",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
s.push(9)
x=8
break
case 6:s=[2]
case 8:u=2
if(r.c!=null)r.l(new C.cGg(r))
x=s.pop()
break
case 9:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$z4,w)},
aDZ(d){var x,w=this
if(d<0||d>=w.gti().length){w.d.dg(0)
return}x=w.y
w.l(new C.cGd(w,d))
w.z4(d,x)},
bkt(){var x=this,w=x.x+1
if(w>=x.gti().length){if(x.c!=null)x.l(new C.cG6(x))
return}x.l(new C.cG7(x,w))
x.z4(w,!0)},
Gl(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$Gl=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:x=u.y?3:4
break
case 3:x=5
return A.b(u.d.dg(0),$async$Gl)
case 5:x=1
break
case 4:t=u.d
if(A.eP(t.fr.d)!=null){s=t.k3
s=(s.e.b!==B.bg?s.gB(0):null).a.a===B.mE}else s=!0
x=s?6:8
break
case 6:x=9
return A.b(u.z4(u.x,!0),$async$Gl)
case 9:x=7
break
case 8:x=10
return A.b(t.e5(0),$async$Gl)
case 10:case 7:case 1:return A.j(v,w)}})
return A.k($async$Gl,w)},
OT(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$OT=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:p=s.r
o=p==null?null:p.x
if(o==null){s.c.a_(y.q).f.aK(A.cI(null,null,null,null,null,B.v,null,A.d("Entre para curtir",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
x=1
break}p=$.b_().b
p===$&&A.f()
r=p
u=4
x=s.as?7:9
break
case 7:x=10
return A.b(r.a0("apresentacao_likes").hj(0).a9("apresentacao_id",s.a.c).a9("user_id",o),$async$OT)
case 10:s.l(new C.cG8(s))
x=8
break
case 9:p=y.N
x=11
return A.b(r.a0("apresentacao_likes").ex(0,A.a5(["apresentacao_id",s.a.c,"user_id",o],p,p)),$async$OT)
case 11:s.l(new C.cG9(s))
case 8:u=2
x=6
break
case 4:u=3
n=t.pop()
s.c.a_(y.q).f.aK(A.cI(null,null,null,null,null,B.v,null,A.d("N\xe3o foi poss\xedvel curtir agora.",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$OT,w)},
Pk(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$Pk=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:p=s.r
o=p==null?null:p.x
if(o==null){s.c.a_(y.q).f.aK(A.cI(null,null,null,null,null,B.v,null,A.d("Entre para favoritar",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
x=1
break}p=$.b_().b
p===$&&A.f()
r=p
u=4
x=s.at?7:9
break
case 7:x=10
return A.b(r.a0("apresentacao_favoritos").hj(0).a9("apresentacao_id",s.a.c).a9("user_id",o),$async$Pk)
case 10:s.l(new C.cGb(s))
x=8
break
case 9:p=y.N
x=11
return A.b(r.a0("apresentacao_favoritos").ex(0,A.a5(["apresentacao_id",s.a.c,"user_id",o],p,p)),$async$Pk)
case 11:s.l(new C.cGc(s))
s.c.a_(y.q).f.aK(A.cI(null,null,null,null,null,B.v,null,A.d("Adicionada aos favoritos",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
case 8:u=2
x=6
break
case 4:u=3
n=t.pop()
s.c.a_(y.q).f.aK(A.cI(null,null,null,null,null,B.v,null,A.d("N\xe3o foi poss\xedvel favoritar agora.",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Pk,w)},
ZZ(){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m
var $async$ZZ=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:n="https://vacatio.com.br/apresentacao/"+t.a.c
v=3
q=$.ro()
p=t.r
p=p==null?null:p.b
if(p==null)p="Apresenta\xe7\xe3o narrada"
x=6
return A.b(q.hr(0,N.t9(null,null,p,n)),$async$ZZ)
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
return A.k($async$ZZ,w)},
a_F(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$a_F=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:o=B.b.q(s.e.a.a)
n=s.r
m=n==null?null:n.x
if(J.aq(o)===0){x=1
break}if(m==null){s.c.a_(y.q).f.aK(A.cI(null,null,null,null,null,B.v,null,A.d("Entre para comentar",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
x=1
break}u=4
n=$.b_().b
n===$&&A.f()
q=y.N
x=7
return A.b(n.a0("apresentacao_comentarios").ex(0,A.a5(["apresentacao_id",s.a.c,"user_id",m,"texto",o],q,q)).az(0,"id, texto, created_at").MH(0),$async$a_F)
case 7:r=e
s.l(new C.cGa(s,r))
u=2
x=6
break
case 4:u=3
l=t.pop()
s.c.a_(y.q).f.aK(A.cI(null,null,null,null,null,B.v,null,A.d("N\xe3o foi poss\xedvel comentar",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$a_F,w)},
b8B(){var x=null,w=this.c
w.toString
A.dp(B.y,x,new C.cG2(this),x,w,!0,!0,!0,O.pz,x,x,!1,!1,y.H)},
A(a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=null,a2=4279769113,a3=1000,a4=1e6,a5="sem narra\xe7\xe3o"
if(a0.w)return D.dIo
x=a0.r
if(x==null||a0.gti().length===0)return A.bx(a1,A.d9(a2),A.aR(A.x(A.a([D.eaq,B.J,A.cp(B.o4,a1,new C.cGi(a6),A.bN(B.f.j(0.1),a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1))],y.p),B.j,a1,B.d,B.E,0,B.i),a1,a1,a1),a1,a1,a1)
w=a0.gti()
v=a0.x
u=w[v]
w=a0.ch
t=v<w.length?w[v]:B.a_
s=B.c.ca(w,B.a_,new C.cGj())
w=a0.ch
v=w.length
r=a0.gti().length
q=A.c3(w,0,A.cw(a0.x,"count",y.S),A.a2(w).c).ca(0,B.a_,new C.cGk())
w=t.a
p=B.m.ah(w,a3)
o=p>0?B.l.U(B.m.ah(a0.CW.a,a3)/p,0,1):0
p=a0.CW.a
n=w>p?new A.b2(w-p):B.a_
m=s.a
l=B.m.ah(m,a3)
k=l>0?B.l.U(B.m.ah(q.a+p,a3)/l,0,1):(a0.x+1)/a0.gti().length
p=A.d9(a2)
l=A.d(x.b,a1,1,B.w,a1,a1,I.AM,a1,a1,a1)
j=a0.x
i=a0.gti().length
h=m>0
if(h){v=v===r?"":"~"
v=" \xb7 "+v+C.aqK(B.m.ah(m,a4))+" no total"}else v=""
r=y.p
v=A.M(A.a([new A.dL(new C.cGl(a6),"Voltar",a1),B.V,A.Z(A.x(A.a([l,A.d("Slide "+(j+1)+" de "+i+v,a1,a1,a1,a1,a1,D.IE,a1,a1,a1)],r),B.n,a1,B.d,B.e,0,B.i),1),A.b5(a1,a1,a1,a1,D.bs4,a1,a1,new C.cGm(a0),a1,a1,A.hM(a1,B.f.j(0.1),a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1),"Girar tela",a1)],r),B.j,a1,B.d,B.e,0,a1,a1)
i=A.fn(B.f.j(0.15),A.p(999),a1,a1,6,a1,a1,o,G.mW)
j=A.d("Slide "+(a0.x+1),a1,a1,a1,a1,a1,D.aw5,a1,a1,a1)
l=w>0
j=A.x(A.a([i,B.aa,A.M(A.a([j,A.d(l?"-"+C.aqK(B.m.ah(n.a,a4)):a5,a1,a1,a1,a1,a1,D.aw5,a1,a1,a1)],r),B.j,a1,B.em,B.e,0,a1,a1)],r),B.j,a1,B.d,B.e,0,B.i)
i=a0.Q
g=i?1.5708:0
i=i?0.72:1
f=u.b
if(f!=null){e=a0.x
e=A.dE(A.p(16),A.hG(f,B.x,1280,new C.cGn(),B.cQ,!1,a1,a1,a1,a1,a1,B.ci,a1),B.a1,new A.z(e,y.a))
f=e}else f=D.aDQ
i=A.Z(A.aR(new A.C(B.dP,A.mF(g,A.hQ(B.x,new A.ho(f,S.lh,a1,B.aG,B.aG,A.zk(),A.jD(),a1),a1,i,a1,a1)),a1),a1,a1,a1),1)
f=A.fn(B.f.j(0.15),A.p(999),a1,a1,4,a1,a1,k,G.mW)
g=A.d(C.aqK(B.m.ah(q.a+a0.CW.a,a4)),a1,a1,a1,a1,a1,D.IE,a1,a1,a1)
w=A.d(l?"slide "+C.aqK(B.m.ah(a0.CW.a,a4))+" / "+C.aqK(B.m.ah(w,a4)):a5,a1,a1,a1,a1,a1,D.IE,a1,a1,a1)
w=A.M(A.a([g,w,A.d(h?C.aqK(B.m.ah(m,a4)):"--:--",a1,a1,a1,a1,a1,D.IE,a1,a1,a1)],r),B.j,a1,B.em,B.e,0,a1,a1)
m=a0.x===0?a1:new C.cGo(a0)
m=A.b5(a1,a1,a1,a1,T.a3r,a1,a1,m,a1,a1,A.hM(a1,B.f.j(0.1),a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,E.wf,a1,a1,a1,a1,a1),"Slide anterior",a1)
l=a0.y
h=l?"Pausar":"Reproduzir"
if(a0.z)l=D.dNE
else{g=A.al(l?B.nx:B.dw,a1,a1,a1,a1,28)
l=g}h=F.vO(a1,l,D.fbW,a0.gbbC(),A.hM(a1,B.o,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,D.dNf,a1,a1,a1,a1,a1),h)
l=a0.x===a0.gti().length-1?a1:new C.cGp(a0)
l=A.M(A.a([m,B.eM,h,B.eM,A.b5(a1,a1,a1,a1,U.OK,a1,a1,l,a1,a1,A.hM(a1,B.f.j(0.1),a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,E.wf,a1,a1,a1,a1,a1),"Pr\xf3ximo slide",a1)],r),B.j,a1,B.am,B.e,0,a1,a1)
m=a0.as
h=m?B.df:B.c4
h=a0.Yo(m,h,a0.gbll(),""+a0.ax)
m=a0.Yo(!1,B.fK,a0.gb8A(),""+a0.ay.length)
g=a0.Yo(!1,V.mg,a0.gbjo(),"Enviar")
e=a0.at
d=e?K.hP:W.jh
return A.bx(a1,p,A.cg(!0,A.x(A.a([new A.C(B.bb,v,a1),new A.C(R.y7,j,a1),i,new A.C(B.bb,A.x(A.a([f,B.M,w,B.z,l,B.M,A.M(A.a([h,m,g,a0.Yo(e,d,a0.gboW(),"Salvar")],r),B.j,a1,B.Gz,B.e,0,a1,a1)],r),B.j,a1,B.d,B.e,0,B.i),a1)],r),B.j,a1,B.d,B.e,0,B.i),B.W,!0),a1,a1,a1)},
Yo(d,e,f,g){var x=null,w=A.p(12)
return A.az(!1,w,!0,new A.C(B.fb,A.x(A.a([A.al(e,d?B.o:B.f,x,x,x,24),B.aa,A.d(g,x,x,x,x,x,X.t9,x,x,x)],y.p),B.j,x,B.d,B.E,0,B.i),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,x)}}
var z=a.updateTypes(["a9<~>()","~()","j_(D,Q,du?)","Qt(V<c,@>)","Ny(V<c,@>)"])
C.cGs.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new C.cGr(x,d))
if(d.b===B.mE)x.bkt()},
$S:172}
C.cGr.prototype={
$0(){return this.a.y=this.b.a},
$S:0}
C.cGt.prototype={
$1(d){var x=this.a
if(x.c!=null)x.l(new C.cGq(x,d))},
$S:5}
C.cGq.prototype={
$0(){return this.a.CW=this.b},
$S:0}
C.cG3.prototype={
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
u.ay=t==null?D.abU:t},
$S:0}
C.cG4.prototype={
$1(d){},
$S:16}
C.cG5.prototype={
$0(){return this.a.w=!1},
$S:0}
C.cGe.prototype={
$0(){var x=A.G(this.b,y.d)
return this.a.ch=x},
$S:0}
C.cGf.prototype={
$0(){return this.a.z=!0},
$S:0}
C.cGg.prototype={
$0(){return this.a.z=!1},
$S:0}
C.cGd.prototype={
$0(){var x=this.a
x.x=this.b
x.CW=B.a_},
$S:0}
C.cG6.prototype={
$0(){return this.a.y=!1},
$S:0}
C.cG7.prototype={
$0(){var x=this.a
x.x=this.b
x.CW=B.a_},
$S:0}
C.cG8.prototype={
$0(){var x,w=this.a
w.as=!1
x=w.ax
w.ax=x>0?x-1:0},
$S:0}
C.cG9.prototype={
$0(){var x=this.a
x.as=!0;++x.ax},
$S:0}
C.cGb.prototype={
$0(){return this.a.at=!1},
$S:0}
C.cGc.prototype={
$0(){return this.a.at=!0},
$S:0}
C.cGa.prototype={
$0(){var x=this.a,w=A.a([C.e_E(this.b)],y.G)
J.ej(w,x.ay)
x.ay=w
x.e.cb(0,B.bG)},
$S:0}
C.cG2.prototype={
$1(d){return new A.k2(new C.cG1(this.a),null)},
$S:77}
C.cG1.prototype={
$2(d,e){var x,w,v,u=null,t=y.w,s=A.ac(d,B.T,t).w
t=A.ac(d,B.fo,t).w
x=this.a
w=x.ay.length
v=y.p
return new A.aa(u,s.a.b*0.7,new A.C(new A.O(16,16,16,16+t.f.d),A.x(A.a([D.ehF,B.z,A.Z(w===0?D.e7Y:L.fO(!0,u,u,new C.cFZ(x),w,u,u,u,u,B.B,new C.cG_(),!1),1),B.z,A.M(A.a([A.Z(A.cT(u,B.t,!1,u,!0,B.v,u,A.cX(),x.e,u,u,u,u,u,2,A.eb(u,new A.cb(4,A.p(12),B.K9),u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,B.bM,"Escreva um coment\xe1rio\u2026",u,u,u,u,u,u,u,u,u,u,!0,!0,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),B.G,!0,u,u,!0,u,!1,u,B.aI,u,u,u,u,u,u,u,u,u,1,u,u,!1,"\u2022",u,u,u,u,u,!1,u,u,!1,u,!0,u,B.ak,u,u,u,u,u,u,u,u,u,u,u,B.bz,!0,B.ag,u,B.aP,u,u,u,u),1),B.O,F.vO(u,D.brD,u,new C.cG0(x,e),A.hM(u,B.o,u,u,u,u,u,u,u,u,u,u,u,u,E.wf,u,u,u,u,u),"Enviar coment\xe1rio")],v),B.j,u,B.d,B.e,0,u,u)],v),B.n,u,B.d,B.e,0,B.i),u),u)},
$S:621}
C.cG_.prototype={
$2(d,e){return B.z},
$S:11}
C.cFZ.prototype={
$2(d,e){var x=null,w=this.a.ay[e],v=A.e6(w.c),u=A.ah(B.a0,1),t=A.p(12),s=y.p,r=A.a([A.d(w.b,x,x,x,x,x,B.kX,x,x,x)],s)
if(v!=null)B.c.v(r,A.a([B.aa,A.d(B.b.aN(B.m.n(A.d8(v)),2,"0")+"/"+B.b.aN(B.m.n(A.cB(v)),2,"0")+"/"+A.cH(v),x,x,x,x,x,B.dC,x,x,x)],s))
return A.r(x,A.x(r,B.n,x,B.d,B.e,0,B.i),B.h,x,x,new A.u(x,x,u,t,x,x,B.k),x,x,x,x,B.bb,x,x,x)},
$S:128}
C.cG0.prototype={
$0(){var x=0,w=A.l(y.H),v=this
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:x=2
return A.b(v.a.a_F(),$async$$0)
case 2:v.b.$1(new C.cFY())
return A.j(null,w)}})
return A.k($async$$0,w)},
$S:2}
C.cFY.prototype={
$0(){},
$S:0}
C.cGi.prototype={
$0(){return A.dy(this.a)},
$S:0}
C.cGj.prototype={
$2(d,e){return new A.b2(d.a+e.a)},
$S:586}
C.cGk.prototype={
$2(d,e){return new A.b2(d.a+e.a)},
$S:586}
C.cGl.prototype={
$0(){return A.dy(this.a)},
$S:0}
C.cGm.prototype={
$0(){var x=this.a
return x.l(new C.cGh(x))},
$S:0}
C.cGh.prototype={
$0(){var x=this.a
return x.Q=!x.Q},
$S:0}
C.cGn.prototype={
$3(d,e,f){return D.aDP},
$S:z+2}
C.cGo.prototype={
$0(){var x=this.a
return x.aDZ(x.x-1)},
$S:0}
C.cGp.prototype={
$0(){var x=this.a
return x.aDZ(x.x+1)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u
x(C,"eOy","evU",3)
x(C,"eOx","enz",4)
var v
w(v=C.alY.prototype,"gbbC","Gl",0)
w(v,"gbll","OT",0)
w(v,"gboW","Pk",0)
w(v,"gbjo","ZZ",0)
w(v,"gb8A","b8B",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.Q,[C.Qt,C.Ny,C.auc])
w(C.yy,A.X)
w(C.alY,A.a7)
x(A.bY,[C.cGs,C.cGt,C.cG4,C.cG2,C.cGn])
x(A.ck,[C.cGr,C.cGq,C.cG3,C.cG5,C.cGe,C.cGf,C.cGg,C.cGd,C.cG6,C.cG7,C.cG8,C.cG9,C.cGb,C.cGc,C.cGa,C.cG0,C.cFY,C.cGi,C.cGl,C.cGm,C.cGh,C.cGo,C.cGp])
x(A.cK,[C.cG1,C.cG_,C.cFZ,C.cGj,C.cGk])})()
A.bF(b.typeUniverse,JSON.parse('{"yy":{"X":[],"m":[]},"alY":{"a7":["yy"]}}'))
var y=(function rtii(){var x=A.K
return{d:x("b2"),o:x("q<lX>"),G:x("q<Ny>"),z:x("q<b2>"),p:x("q<m>"),P:x("V<c,@>"),w:x("d5"),N:x("c"),O:x("z<c>"),a:x("z<o>"),q:x("fl"),S:x("o"),I:x("auc?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.ZB=new A.fX(B.u0,!0,null,null)
D.aDP=new H.j_(1.7777777777777777,D.ZB,null)
D.f87=new A.z("sem-imagem",y.O)
D.aDQ=new H.j_(1.7777777777777777,D.ZB,D.f87)
D.brD=new A.a4(M.uS,18,null,null,null,null)
D.bmA=new A.af(58688,"MaterialIcons",!1)
D.bs4=new A.a4(D.bmA,null,B.f,null,null,null)
D.abU=x([],y.G)
D.ct6=x([],y.z)
D.ct7=x([],A.K("q<Qt>"))
D.aQA=new A.hJ(null,null,null,null,null,B.b6,null,null,null,null)
D.e7p=new A.E("Carregando slides\u2026",null,Q.av0,null,null,null,null,null,null,null,null)
D.bZr=x([D.aQA,B.z,D.e7p],y.p)
D.aXp=new A.ea(B.B,B.d,B.E,B.j,null,B.i,null,0,D.bZr,null)
D.aPu=new A.cV(B.x,null,null,D.aXp,null)
D.dIo=new A.nX(null,D.aPu,null,B.L,null,null)
D.dNf=new A.ao(64,64)
D.dNE=new A.aa(28,28,B.os,null)
D.IE=new A.t(!0,B.nf,null,null,null,null,11,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aw5=new A.t(!0,B.la,null,null,null,null,10,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7Y=new A.E("Seja o primeiro a comentar.",null,B.eN,null,null,null,null,null,null,null,null)
D.eaq=new A.E("Apresenta\xe7\xe3o indispon\xedvel.",null,B.iX,null,null,null,null,null,null,null,null)
D.ehF=new A.E("Coment\xe1rios",null,P.IQ,null,null,null,null,null,null,null,null)
D.fbW=new A.z("apresentacao-play",y.O)})()};
(a=>{a["h/7Zx6/y0tUM/lDOox3A+H0qFjQ="]=a.current})($__dart_deferred_initializers__);