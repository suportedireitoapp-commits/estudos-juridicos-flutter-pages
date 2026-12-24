((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,I,F,C={
j_(d){var x=d==null?null:B.b.q(J.a3(d))
return x==null?"":x},
aqC(d){if(!isFinite(d)||d<0)return"--:--"
return""+B.m.ah(d,60)+":"+B.b.aM(B.m.n(B.m.ac(B.m.a4(d,60))),2,"0")},
etY(d){var x,w,v="imagem_url",u="audio_url",t=J.P(d),s=A.c8(t.h(d,"slide_index"))
s=s==null?null:B.l.a8(s)
if(s==null)s=0
x=C.j_(t.h(d,v)).length===0?null:C.j_(t.h(d,v))
w=C.j_(t.h(d,u)).length===0?null:C.j_(t.h(d,u))
if(C.j_(t.h(d,"roteiro")).length!==0)C.j_(t.h(d,"roteiro"))
return new C.Ql(s,x,w)},
elF(d){return C.dYI(d)},
dYI(d){var x=J.P(d)
C.j_(x.h(d,"id"))
return new C.Nu(C.j_(x.h(d,"texto")),C.j_(x.h(d,"created_at")))},
Mj(d){return C.eIN(d)},
eIN(b3){var x=0,w=A.l(y.I),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2
var $async$Mj=A.h(function(b4,b5){if(b4===1){t.push(b5)
x=u}for(;;)switch(x){case 0:a9=$.b1().b
a9===$&&A.f()
s=a9
a9=s.gaN().e.a
r=a9==null?null:a9.r
x=3
return A.b(s.a0("apresentacoes_narradas").aD(0,"id, titulo, descricao, total_slides, livro_tabela, livro_id").aa("id",b3).f_().aL(0,B.dW),$async$Mj)
case 3:d=b5
if(d==null){v=null
x=1
break}x=4
return A.b(s.a0("apresentacao_slides").aD(0,"slide_index, imagem_url, audio_url, roteiro").aa("apresentacao_id",b3).Lp(0,"slide_index").aL(0,B.dW),$async$Mj)
case 4:a0=b5
q=0
p=!1
o=!1
n=A.a([],y.G)
u=6
x=9
return A.b(s.a0("apresentacao_likes").lT(0,B.n7).aa("apresentacao_id",b3).aL(0,B.bj),$async$Mj)
case 9:q=b5
u=2
x=8
break
case 6:u=5
b0=t.pop()
m=A.a2(b0)
l=A.am(b0)
x=8
break
case 5:x=2
break
case 8:u=11
x=14
return A.b(s.a0("apresentacao_comentarios").aD(0,"id, texto, created_at").aa("apresentacao_id",b3).cb(0,"created_at",!1).aL(0,B.bj),$async$Mj)
case 14:k=b5
a9=J.dt(k,y.P)
a2=A.N(a9).i("aa<aU.E,Nu>")
a3=A.G(new A.aa(a9,C.eMl(),a2),a2.i("at.E"))
n=a3
u=2
x=13
break
case 11:u=10
b1=t.pop()
j=A.a2(b1)
i=A.am(b1)
x=13
break
case 10:x=2
break
case 13:x=r!=null?15:16
break
case 15:u=18
x=21
return A.b(s.a0("apresentacao_likes").aD(0,"id").aa("apresentacao_id",b3).aa("user_id",r.a).f_(),$async$Mj)
case 21:h=b5
p=h!=null
x=22
return A.b(s.a0("apresentacao_favoritos").aD(0,"id").aa("apresentacao_id",b3).aa("user_id",r.a).f_(),$async$Mj)
case 22:g=b5
o=g!=null
u=2
x=20
break
case 18:u=17
b2=t.pop()
f=A.a2(b2)
e=A.am(b2)
x=20
break
case 17:x=2
break
case 20:case 16:a9=J.P(d)
C.j_(a9.h(d,"id"))
a2=C.j_(a9.h(d,"titulo"))
if(C.j_(a9.h(d,"descricao")).length!==0)C.j_(a9.h(d,"descricao"))
a9=J.dt(a0,y.P)
a4=A.N(a9).i("aa<aU.E,Ql>")
a9=A.G(new A.aa(a9,C.eMm(),a4),a4.i("at.E"))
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
return A.k($async$Mj,w)},
euI(d){return new C.yy(d,null)},
Ql:function Ql(d,e,f){this.a=d
this.b=e
this.c=f},
Nu:function Nu(d,e){this.b=d
this.c=e},
au2:function au2(d,e,f,g,h,i,j){var _=this
_.b=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j},
yy:function yy(d,e){this.c=d
this.a=e},
alR:function alR(d,e,f,g,h){var _=this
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
cFH:function cFH(d){this.a=d},
cFG:function cFG(d,e){this.a=d
this.b=e},
cFI:function cFI(d){this.a=d},
cFF:function cFF(d,e){this.a=d
this.b=e},
cFi:function cFi(d,e){this.a=d
this.b=e},
cFj:function cFj(){},
cFk:function cFk(d){this.a=d},
cFt:function cFt(d,e){this.a=d
this.b=e},
cFu:function cFu(d){this.a=d},
cFv:function cFv(d){this.a=d},
cFs:function cFs(d,e){this.a=d
this.b=e},
cFl:function cFl(d){this.a=d},
cFm:function cFm(d,e){this.a=d
this.b=e},
cFn:function cFn(d){this.a=d},
cFo:function cFo(d){this.a=d},
cFq:function cFq(d){this.a=d},
cFr:function cFr(d){this.a=d},
cFp:function cFp(d,e){this.a=d
this.b=e},
cFh:function cFh(d){this.a=d},
cFg:function cFg(d){this.a=d},
cFe:function cFe(){},
cFd:function cFd(d){this.a=d},
cFf:function cFf(d,e){this.a=d
this.b=e},
cFc:function cFc(){},
cFx:function cFx(d){this.a=d},
cFy:function cFy(){},
cFz:function cFz(){},
cFA:function cFA(d){this.a=d},
cFB:function cFB(d){this.a=d},
cFw:function cFw(d){this.a=d},
cFC:function cFC(){},
cFD:function cFD(d){this.a=d},
cFE:function cFE(d){this.a=d}},D,K,L,G,M,N,O,E,P,Q,R,H,S,T,U,V,W,X
J=c[1]
A=c[0]
B=c[2]
I=c[502]
F=c[242]
C=a.updateHolder(c[50],C)
D=c[1025]
K=c[236]
L=c[249]
G=c[222]
M=c[275]
N=c[719]
O=c[513]
E=c[548]
P=c[1007]
Q=c[846]
R=c[361]
H=c[644]
S=c[498]
T=c[434]
U=c[951]
V=c[504]
W=c[503]
X=c[573]
C.Ql.prototype={
gm0(){return this.a}}
C.Nu.prototype={}
C.au2.prototype={
gaq(){return this.b}}
C.yy.prototype={
K(){var x=A.pa()
return new C.alR(x,new A.cj(B.aW,$.ay()),D.ac9,D.cuv,B.a1)}}
C.alR.prototype={
gtk(){var x=this.r
x=x==null?null:x.d
return x==null?D.cuw:x},
a2(){var x,w,v=this
v.a7()
x=v.d
w=x.a9
v.f=new A.dY(w,w.$ti.i("dY<1>")).cQ(new C.cFH(v))
x.ga9x().cQ(new C.cFI(v))
v.oV()},
p(){var x=this,w=x.f
if(w!=null)w.T(0)
x.d.p()
w=x.e
w.a1$=$.ay()
w.Y$=0
x.a5()},
oV(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$oV=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
o=s.a
x=7
return A.b(C.Mj(o.c),$async$oV)
case 7:r=e
if(s.c==null){x=1
break}s.l(new C.cFi(s,r))
if(r!=null&&r.d.length!==0){for(o=r.d,n=o.length,m=0;m<o.length;o.length===n||(0,A.I)(o),++m){q=o[m]
p=q.b
if(p!=null&&s.c!=null){l=s.c
l.toString
A.a3A(new A.oB(p,1,null,B.ck),l,null).bZ(new C.cFj())}}s.QL(r.d)
s.a2w(0)}u=2
x=6
break
case 4:u=3
j=t.pop()
if(s.c!=null)s.l(new C.cFk(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$oV,w)},
QL(d){return this.bBu(d)},
bBu(d){var x=0,w=A.l(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$QL=A.h(function(e,a0){if(e===1){u.push(a0)
x=v}for(;;)switch(x){case 0:h=A.pa()
g=A.a([],y.z)
v=2
m=d.length,l=y.o,k=0
case 5:if(!(k<d.length)){x=7
break}r=d[k]
q=B.a1
p=r.c
x=p!=null?8:9
break
case 8:v=11
x=14
return A.b(h.AR(A.a([A.asa(A.d3(p,0,null),null,null)],l),null,null,!0).aL(0,B.eU),$async$QL)
case 14:j=a0
q=j==null?B.a1:j
v=2
x=13
break
case 11:v=10
f=u.pop()
o=A.a2(f)
n=A.am(f)
x=13
break
case 10:x=2
break
case 13:case 9:J.bi(g,q)
if(s.c!=null){new C.cFt(s,g).$0()
s.c.eQ()}case 6:d.length===m||(0,A.I)(d),++k
x=5
break
case 7:t.push(4)
x=3
break
case 2:t=[1]
case 3:v=1
x=15
return A.b(h.p(),$async$QL)
case 15:x=t.pop()
break
case 4:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$QL,w)},
a2w(d){return this.bHn(d)},
bHn(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$a2w=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:o=s.gtk()[d].c
if(o==null){x=1
break}u=4
x=7
return A.b(s.d.MM(o),$async$a2w)
case 7:u=2
x=6
break
case 4:u=3
n=t.pop()
r=A.a2(n)
q=A.am(n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$a2w,w)},
z3(d,e){return this.bPY(d,e)},
bPY(d,e){var x=0,w=A.l(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n
var $async$z3=A.h(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:o=r.gtk()[d].c
x=o==null?3:4
break
case 3:x=5
return A.b(r.d.b_(0),$async$z3)
case 5:if(e&&r.c!=null)r.c.a_(y.q).f.aJ(A.cK(null,null,null,null,null,B.t,null,A.d("Este slide ainda n\xe3o tem narra\xe7\xe3o",null,null,null,null,null,null,null,null,null),null,B.ac,null,null,null,null,null,null,null,null,null,null))
x=1
break
case 4:u=7
r.l(new C.cFu(r))
q=r.d
x=10
return A.b(q.MM(o),$async$z3)
case 10:x=e?11:12
break
case 11:x=13
return A.b(q.e5(0),$async$z3)
case 13:case 12:s.push(9)
x=8
break
case 7:u=6
n=t.pop()
q=r.c
if(q!=null)q.a_(y.q).f.aJ(A.cK(null,null,null,null,null,B.t,null,A.d("N\xe3o foi poss\xedvel reproduzir o \xe1udio deste slide",null,null,null,null,null,null,null,null,null),null,B.ac,null,null,null,null,null,null,null,null,null,null))
s.push(9)
x=8
break
case 6:s=[2]
case 8:u=2
if(r.c!=null)r.l(new C.cFv(r))
x=s.pop()
break
case 9:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$z3,w)},
aEa(d){var x,w=this
if(d<0||d>=w.gtk().length){w.d.dh(0)
return}x=w.y
w.l(new C.cFs(w,d))
w.z3(d,x)},
bkt(){var x=this,w=x.x+1
if(w>=x.gtk().length){if(x.c!=null)x.l(new C.cFl(x))
return}x.l(new C.cFm(x,w))
x.z3(w,!0)},
Gt(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$Gt=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:x=u.y?3:4
break
case 3:x=5
return A.b(u.d.dh(0),$async$Gt)
case 5:x=1
break
case 4:t=u.d
if(A.fn(t.fr.d)!=null){s=t.k3
s=(s.e.b!==B.bi?s.gB(0):null).a.a===B.mv}else s=!0
x=s?6:8
break
case 6:x=9
return A.b(u.z3(u.x,!0),$async$Gt)
case 9:x=7
break
case 8:x=10
return A.b(t.e5(0),$async$Gt)
case 10:case 7:case 1:return A.j(v,w)}})
return A.k($async$Gt,w)},
P7(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$P7=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:p=s.r
o=p==null?null:p.x
if(o==null){s.c.a_(y.q).f.aJ(A.cK(null,null,null,null,null,B.t,null,A.d("Entre para curtir",null,null,null,null,null,null,null,null,null),null,B.ac,null,null,null,null,null,null,null,null,null,null))
x=1
break}p=$.b1().b
p===$&&A.f()
r=p
u=4
x=s.as?7:9
break
case 7:x=10
return A.b(r.a0("apresentacao_likes").hm(0).aa("apresentacao_id",s.a.c).aa("user_id",o),$async$P7)
case 10:s.l(new C.cFn(s))
x=8
break
case 9:p=y.N
x=11
return A.b(r.a0("apresentacao_likes").eC(0,A.a5(["apresentacao_id",s.a.c,"user_id",o],p,p)),$async$P7)
case 11:s.l(new C.cFo(s))
case 8:u=2
x=6
break
case 4:u=3
n=t.pop()
s.c.a_(y.q).f.aJ(A.cK(null,null,null,null,null,B.t,null,A.d("N\xe3o foi poss\xedvel curtir agora.",null,null,null,null,null,null,null,null,null),null,B.ac,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$P7,w)},
Py(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$Py=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:p=s.r
o=p==null?null:p.x
if(o==null){s.c.a_(y.q).f.aJ(A.cK(null,null,null,null,null,B.t,null,A.d("Entre para favoritar",null,null,null,null,null,null,null,null,null),null,B.ac,null,null,null,null,null,null,null,null,null,null))
x=1
break}p=$.b1().b
p===$&&A.f()
r=p
u=4
x=s.at?7:9
break
case 7:x=10
return A.b(r.a0("apresentacao_favoritos").hm(0).aa("apresentacao_id",s.a.c).aa("user_id",o),$async$Py)
case 10:s.l(new C.cFq(s))
x=8
break
case 9:p=y.N
x=11
return A.b(r.a0("apresentacao_favoritos").eC(0,A.a5(["apresentacao_id",s.a.c,"user_id",o],p,p)),$async$Py)
case 11:s.l(new C.cFr(s))
s.c.a_(y.q).f.aJ(A.cK(null,null,null,null,null,B.t,null,A.d("Adicionada aos favoritos",null,null,null,null,null,null,null,null,null),null,B.ac,null,null,null,null,null,null,null,null,null,null))
case 8:u=2
x=6
break
case 4:u=3
n=t.pop()
s.c.a_(y.q).f.aJ(A.cK(null,null,null,null,null,B.t,null,A.d("N\xe3o foi poss\xedvel favoritar agora.",null,null,null,null,null,null,null,null,null),null,B.ac,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Py,w)},
a_8(){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m
var $async$a_8=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:n="https://vacatio.com.br/apresentacao/"+t.a.c
v=3
q=$.ro()
p=t.r
p=p==null?null:p.b
if(p==null)p="Apresenta\xe7\xe3o narrada"
x=6
return A.b(q.ht(0,K.ta(null,null,p,n)),$async$a_8)
case 6:v=1
x=5
break
case 3:v=2
m=u.pop()
s=A.a2(m)
r=A.am(m)
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$a_8,w)},
a_O(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$a_O=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:o=B.b.q(s.e.a.a)
n=s.r
m=n==null?null:n.x
if(J.aq(o)===0){x=1
break}if(m==null){s.c.a_(y.q).f.aJ(A.cK(null,null,null,null,null,B.t,null,A.d("Entre para comentar",null,null,null,null,null,null,null,null,null),null,B.ac,null,null,null,null,null,null,null,null,null,null))
x=1
break}u=4
n=$.b1().b
n===$&&A.f()
q=y.N
x=7
return A.b(n.a0("apresentacao_comentarios").eC(0,A.a5(["apresentacao_id",s.a.c,"user_id",m,"texto",o],q,q)).aD(0,"id, texto, created_at").MT(0),$async$a_O)
case 7:r=e
s.l(new C.cFp(s,r))
u=2
x=6
break
case 4:u=3
l=t.pop()
s.c.a_(y.q).f.aJ(A.cK(null,null,null,null,null,B.t,null,A.d("N\xe3o foi poss\xedvel comentar",null,null,null,null,null,null,null,null,null),null,B.ac,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$a_O,w)},
b8O(){var x=null,w=this.c
w.toString
A.dk(B.x,x,new C.cFh(this),x,w,!0,!0,!0,M.po,x,x,!1,!1,y.H)},
A(a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=null,a2=4279769113,a3=1000,a4=1e6,a5="sem narra\xe7\xe3o"
if(a0.w)return D.dJd
x=a0.r
if(x==null||a0.gtk().length===0)return A.by(a1,A.db(a2),A.aS(A.x(A.a([D.ecN,B.L,A.ct(B.nT,a1,new C.cFx(a6),A.bU(B.f.j(0.1),a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1))],y.p),B.j,a1,B.d,B.H,0,B.i),a1,a1,a1),a1,a1,a1)
w=a0.gtk()
v=a0.x
u=w[v]
w=a0.ch
t=v<w.length?w[v]:B.a1
s=B.c.cf(w,B.a1,new C.cFy())
w=a0.ch
v=w.length
r=a0.gtk().length
q=A.c3(w,0,A.cw(a0.x,"count",y.S),A.a_(w).c).cf(0,B.a1,new C.cFz())
w=t.a
p=B.m.ah(w,a3)
o=p>0?B.l.U(B.m.ah(a0.CW.a,a3)/p,0,1):0
p=a0.CW.a
n=w>p?new A.b4(w-p):B.a1
m=s.a
l=B.m.ah(m,a3)
k=l>0?B.l.U(B.m.ah(q.a+p,a3)/l,0,1):(a0.x+1)/a0.gtk().length
p=A.db(a2)
l=A.d(x.b,a1,1,B.w,a1,a1,Q.aw3,a1,a1,a1)
j=a0.x
i=a0.gtk().length
h=m>0
if(h){v=v===r?"":"~"
v=" \xb7 "+v+C.aqC(B.m.ah(m,a4))+" no total"}else v=""
r=y.p
v=A.M(A.a([new A.dK(new C.cFA(a6),"Voltar",a1),B.W,A.a0(A.x(A.a([l,A.d("Slide "+(j+1)+" de "+i+v,a1,a1,a1,a1,a1,D.Id,a1,a1,a1)],r),B.n,a1,B.d,B.e,0,B.i),1),A.b6(a1,a1,a1,a1,D.btf,a1,a1,new C.cFB(a0),a1,a1,A.hO(a1,B.f.j(0.1),a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1),"Girar tela",a1)],r),B.j,a1,B.d,B.e,0,a1,a1)
i=A.fq(B.f.j(0.15),A.r(999),a1,a1,6,a1,a1,o,H.mO)
j=A.d("Slide "+(a0.x+1),a1,a1,a1,a1,a1,D.awy,a1,a1,a1)
l=w>0
j=A.x(A.a([i,B.ad,A.M(A.a([j,A.d(l?"-"+C.aqC(B.m.ah(n.a,a4)):a5,a1,a1,a1,a1,a1,D.awy,a1,a1,a1)],r),B.j,a1,B.ek,B.e,0,a1,a1)],r),B.j,a1,B.d,B.e,0,B.i)
i=a0.Q
g=i?1.5708:0
i=i?0.72:1
f=u.b
if(f!=null){e=a0.x
e=A.dL(A.r(16),A.hH(f,B.v,1280,new C.cFC(),B.cR,!1,a1,a1,a1,a1,a1,B.ck,a1),B.a3,new A.z(e,y.a))
f=e}else f=D.aEJ
i=A.a0(A.aS(new A.B(B.dX,A.lj(g,A.hR(B.v,new A.hD(f,S.l3,a1,B.aH,B.aH,A.zm(),A.jX(),a1),a1,i,a1,a1)),a1),a1,a1,a1),1)
f=A.fq(B.f.j(0.15),A.r(999),a1,a1,4,a1,a1,k,H.mO)
g=A.d(C.aqC(B.m.ah(q.a+a0.CW.a,a4)),a1,a1,a1,a1,a1,D.Id,a1,a1,a1)
w=A.d(l?"slide "+C.aqC(B.m.ah(a0.CW.a,a4))+" / "+C.aqC(B.m.ah(w,a4)):a5,a1,a1,a1,a1,a1,D.Id,a1,a1,a1)
w=A.M(A.a([g,w,A.d(h?C.aqC(B.m.ah(m,a4)):"--:--",a1,a1,a1,a1,a1,D.Id,a1,a1,a1)],r),B.j,a1,B.ek,B.e,0,a1,a1)
m=a0.x===0?a1:new C.cFD(a0)
m=A.b6(a1,a1,a1,a1,T.a3G,a1,a1,m,a1,a1,A.hO(a1,B.f.j(0.1),a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,E.w2,a1,a1,a1,a1,a1),"Slide anterior",a1)
l=a0.y
h=l?"Pausar":"Reproduzir"
if(a0.z)l=D.dOr
else{g=A.ak(l?B.nl:B.dM,a1,a1,a1,a1,28)
l=g}h=G.vQ(a1,l,D.fdD,a0.gbbR(),A.hO(a1,B.o,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,D.dO3,a1,a1,a1,a1,a1),h)
l=a0.x===a0.gtk().length-1?a1:new C.cFE(a0)
l=A.M(A.a([m,B.eI,h,B.eI,A.b6(a1,a1,a1,a1,U.Oh,a1,a1,l,a1,a1,A.hO(a1,B.f.j(0.1),a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,E.w2,a1,a1,a1,a1,a1),"Pr\xf3ximo slide",a1)],r),B.j,a1,B.ap,B.e,0,a1,a1)
m=a0.as
h=m?B.de:B.c8
h=a0.Yy(m,h,a0.gbll(),""+a0.ax)
m=a0.Yy(!1,B.fE,a0.gb8N(),""+a0.ay.length)
g=a0.Yy(!1,V.m8,a0.gbjn(),"Enviar")
e=a0.at
d=e?I.hA:W.ja
return A.by(a1,p,A.cg(!0,A.x(A.a([new A.B(B.bg,v,a1),new A.B(R.xW,j,a1),i,new A.B(B.bg,A.x(A.a([f,B.N,w,B.y,l,B.N,A.M(A.a([h,m,g,a0.Yy(e,d,a0.gboW(),"Salvar")],r),B.j,a1,B.G6,B.e,0,a1,a1)],r),B.j,a1,B.d,B.e,0,B.i),a1)],r),B.j,a1,B.d,B.e,0,B.i),B.X,!0),a1,a1,a1)},
Yy(d,e,f,g){var x=null,w=A.r(12)
return A.aB(!1,w,!0,new A.B(B.f4,A.x(A.a([A.ak(e,d?B.o:B.f,x,x,x,24),B.ad,A.d(g,x,x,x,x,x,X.t2,x,x,x)],y.p),B.j,x,B.d,B.H,0,B.i),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,x)}}
var z=a.updateTypes(["a9<~>()","~()","jg(D,Q,dB?)","Ql(U<c,@>)","Nu(U<c,@>)"])
C.cFH.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new C.cFG(x,d))
if(d.b===B.mv)x.bkt()},
$S:168}
C.cFG.prototype={
$0(){return this.a.y=this.b.a},
$S:0}
C.cFI.prototype={
$1(d){var x=this.a
if(x.c!=null)x.l(new C.cFF(x,d))},
$S:5}
C.cFF.prototype={
$0(){return this.a.CW=this.b},
$S:0}
C.cFi.prototype={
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
u.ay=t==null?D.ac9:t},
$S:0}
C.cFj.prototype={
$1(d){},
$S:16}
C.cFk.prototype={
$0(){return this.a.w=!1},
$S:0}
C.cFt.prototype={
$0(){var x=A.G(this.b,y.d)
return this.a.ch=x},
$S:0}
C.cFu.prototype={
$0(){return this.a.z=!0},
$S:0}
C.cFv.prototype={
$0(){return this.a.z=!1},
$S:0}
C.cFs.prototype={
$0(){var x=this.a
x.x=this.b
x.CW=B.a1},
$S:0}
C.cFl.prototype={
$0(){return this.a.y=!1},
$S:0}
C.cFm.prototype={
$0(){var x=this.a
x.x=this.b
x.CW=B.a1},
$S:0}
C.cFn.prototype={
$0(){var x,w=this.a
w.as=!1
x=w.ax
w.ax=x>0?x-1:0},
$S:0}
C.cFo.prototype={
$0(){var x=this.a
x.as=!0;++x.ax},
$S:0}
C.cFq.prototype={
$0(){return this.a.at=!1},
$S:0}
C.cFr.prototype={
$0(){return this.a.at=!0},
$S:0}
C.cFp.prototype={
$0(){var x=this.a,w=A.a([C.dYI(this.b)],y.G)
J.e4(w,x.ay)
x.ay=w
x.e.co(0,B.c3)},
$S:0}
C.cFh.prototype={
$1(d){return new A.jP(new C.cFg(this.a),null)},
$S:69}
C.cFg.prototype={
$2(d,e){var x,w,v,u=null,t=y.w,s=A.ac(d,B.Y,t).w
t=A.ac(d,B.ft,t).w
x=this.a
w=x.ay.length
v=y.p
return new A.ab(u,s.a.b*0.7,new A.B(new A.O(16,16,16,16+t.f.d),A.x(A.a([D.ejE,B.y,A.a0(w===0?D.eao:L.fV(!0,u,u,new C.cFd(x),w,u,u,u,u,B.A,new C.cFe(),!1),1),B.y,A.M(A.a([A.a0(A.cT(u,B.r,!1,u,!0,B.t,u,A.cV(),x.e,u,u,u,u,u,2,A.ed(u,new A.cb(4,A.r(12),B.JF),u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,B.bN,"Escreva um coment\xe1rio\u2026",u,u,u,u,u,u,u,u,u,u,!0,!0,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),B.D,!0,u,u,!0,u,!1,u,B.aJ,u,u,u,u,u,u,u,u,u,1,u,u,!1,"\u2022",u,u,u,u,u,!1,u,u,!1,u,!0,u,B.an,u,u,u,u,u,u,u,u,u,u,u,B.bB,!0,B.ai,u,B.aR,u,u,u,u),1),B.P,G.vQ(u,D.bsO,u,new C.cFf(x,e),A.hO(u,B.o,u,u,u,u,u,u,u,u,u,u,u,u,E.w2,u,u,u,u,u),"Enviar coment\xe1rio")],v),B.j,u,B.d,B.e,0,u,u)],v),B.n,u,B.d,B.e,0,B.i),u),u)},
$S:591}
C.cFe.prototype={
$2(d,e){return B.y},
$S:11}
C.cFd.prototype={
$2(d,e){var x=null,w=this.a.ay[e],v=A.ey(w.c),u=A.ah(B.a6,1),t=A.r(12),s=y.p,r=A.a([A.d(w.b,x,x,x,x,x,B.kM,x,x,x)],s)
if(v!=null)B.c.v(r,A.a([B.ad,A.d(B.b.aM(B.m.n(A.d9(v)),2,"0")+"/"+B.b.aM(B.m.n(A.cB(v)),2,"0")+"/"+A.cH(v),x,x,x,x,x,B.dC,x,x,x)],s))
return A.t(x,A.x(r,B.n,x,B.d,B.e,0,B.i),B.h,x,x,new A.u(x,x,u,t,x,x,B.k),x,x,x,x,B.bg,x,x,x)},
$S:135}
C.cFf.prototype={
$0(){var x=0,w=A.l(y.H),v=this
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:x=2
return A.b(v.a.a_O(),$async$$0)
case 2:v.b.$1(new C.cFc())
return A.j(null,w)}})
return A.k($async$$0,w)},
$S:3}
C.cFc.prototype={
$0(){},
$S:0}
C.cFx.prototype={
$0(){return A.dv(this.a)},
$S:0}
C.cFy.prototype={
$2(d,e){return new A.b4(d.a+e.a)},
$S:592}
C.cFz.prototype={
$2(d,e){return new A.b4(d.a+e.a)},
$S:592}
C.cFA.prototype={
$0(){return A.dv(this.a)},
$S:0}
C.cFB.prototype={
$0(){var x=this.a
return x.l(new C.cFw(x))},
$S:0}
C.cFw.prototype={
$0(){var x=this.a
return x.Q=!x.Q},
$S:0}
C.cFC.prototype={
$3(d,e,f){return D.aEI},
$S:z+2}
C.cFD.prototype={
$0(){var x=this.a
return x.aEa(x.x-1)},
$S:0}
C.cFE.prototype={
$0(){var x=this.a
return x.aEa(x.x+1)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u
x(C,"eMm","etY",3)
x(C,"eMl","elF",4)
var v
w(v=C.alR.prototype,"gbbR","Gt",0)
w(v,"gbll","P7",0)
w(v,"gboW","Py",0)
w(v,"gbjn","a_8",0)
w(v,"gb8N","b8O",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.Q,[C.Ql,C.Nu,C.au2])
w(C.yy,A.Y)
w(C.alR,A.a6)
x(A.bV,[C.cFH,C.cFI,C.cFj,C.cFh,C.cFC])
x(A.ci,[C.cFG,C.cFF,C.cFi,C.cFk,C.cFt,C.cFu,C.cFv,C.cFs,C.cFl,C.cFm,C.cFn,C.cFo,C.cFq,C.cFr,C.cFp,C.cFf,C.cFc,C.cFx,C.cFA,C.cFB,C.cFw,C.cFD,C.cFE])
x(A.cI,[C.cFg,C.cFe,C.cFd,C.cFy,C.cFz])})()
A.bE(b.typeUniverse,JSON.parse('{"yy":{"Y":[],"m":[]},"alR":{"a6":["yy"]}}'))
var y=(function rtii(){var x=A.J
return{d:x("b4"),o:x("q<lZ>"),G:x("q<Nu>"),z:x("q<b4>"),p:x("q<m>"),P:x("U<c,@>"),w:x("d4"),N:x("c"),O:x("z<c>"),a:x("z<p>"),q:x("fl"),S:x("p"),I:x("au2?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.ZL=new A.fY(B.tT,!0,null,null)
D.aEI=new F.jg(1.7777777777777777,D.ZL,null)
D.f9Y=new A.z("sem-imagem",y.O)
D.aEJ=new F.jg(1.7777777777777777,D.ZL,D.f9Y)
D.bsO=new A.a4(O.uH,18,null,null,null,null)
D.bnL=new A.ag(58688,"MaterialIcons",!1)
D.btf=new A.a4(D.bnL,null,B.f,null,null,null)
D.ac9=x([],y.G)
D.cuv=x([],y.z)
D.cuw=x([],A.J("q<Ql>"))
D.aRD=new A.hK(null,null,null,null,null,B.b8,null,null,null,null)
D.e9M=new A.F("Carregando slides\u2026",null,P.avk,null,null,null,null,null,null,null,null)
D.c_B=x([D.aRD,B.y,D.e9M],y.p)
D.aYE=new A.eb(B.A,B.d,B.H,B.j,null,B.i,null,0,D.c_B,null)
D.aQz=new A.cU(B.v,null,null,D.aYE,null)
D.dJd=new A.nT(null,D.aQz,null,B.M,null,null)
D.dO3=new A.ao(64,64)
D.dOr=new A.ab(28,28,B.og,null)
D.Id=new A.o(!0,B.n2,null,null,null,null,11,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.awy=new A.o(!0,B.l_,null,null,null,null,10,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eao=new A.F("Seja o primeiro a comentar.",null,B.eJ,null,null,null,null,null,null,null,null)
D.ecN=new A.F("Apresenta\xe7\xe3o indispon\xedvel.",null,B.iN,null,null,null,null,null,null,null,null)
D.ejE=new A.F("Coment\xe1rios",null,N.Ik,null,null,null,null,null,null,null,null)
D.fdD=new A.z("apresentacao-play",y.O)})()};
(a=>{a["JeWsYlEwshROLap4Z6+F1T2iI14="]=a.current})($__dart_deferred_initializers__);