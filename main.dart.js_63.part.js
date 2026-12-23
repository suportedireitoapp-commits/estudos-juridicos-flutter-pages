((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,H,E,C={
iH(d){var x=d==null?null:B.b.u(J.a7(d))
return x==null?"":x},
aoA(d){if(!isFinite(d)||d<0)return"--:--"
return""+B.m.ai(d,60)+":"+B.b.aR(B.m.n(B.m.ab(B.m.a2(d,60))),2,"0")},
eeX(d){var x,w="imagem_url",v="audio_url",u=J.R(d),t=A.cc(u.h(d,"slide_index"))
if(t!=null)B.l.a9(t)
t=C.iH(u.h(d,w)).length===0?null:C.iH(u.h(d,w))
x=C.iH(u.h(d,v)).length===0?null:C.iH(u.h(d,v))
if(C.iH(u.h(d,"roteiro")).length!==0)C.iH(u.h(d,"roteiro"))
return new C.P_(t,x)},
e6K(d){return C.dKD(d)},
dKD(d){var x=J.R(d)
C.iH(x.h(d,"id"))
return new C.Ma(C.iH(x.h(d,"texto")),C.iH(x.h(d,"created_at")))},
KT(d){return C.etv(d)},
etv(b3){var x=0,w=A.l(y.I),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2
var $async$KT=A.h(function(b4,b5){if(b4===1){t.push(b5)
x=u}for(;;)switch(x){case 0:a9=$.bb().b
a9===$&&A.f()
s=a9
a9=s.gaL().e.a
r=a9==null?null:a9.r
x=3
return A.b(s.a1("apresentacoes_narradas").aI(0,"id, titulo, descricao, total_slides, livro_tabela, livro_id").ac("id",b3).f9().aJ(0,B.eo),$async$KT)
case 3:d=b5
if(d==null){v=null
x=1
break}x=4
return A.b(s.a1("apresentacao_slides").aI(0,"slide_index, imagem_url, audio_url, roteiro").ac("apresentacao_id",b3).Uv(0,"slide_index").aJ(0,B.eo),$async$KT)
case 4:a0=b5
q=0
p=!1
o=!1
n=A.a([],y.G)
u=6
x=9
return A.b(s.a1("apresentacao_likes").kA(0,B.kJ).ac("apresentacao_id",b3).aJ(0,B.bk),$async$KT)
case 9:q=b5
u=2
x=8
break
case 6:u=5
b0=t.pop()
m=A.a1(b0)
l=A.an(b0)
x=8
break
case 5:x=2
break
case 8:u=11
x=14
return A.b(s.a1("apresentacao_comentarios").aI(0,"id, texto, created_at").ac("apresentacao_id",b3).cf(0,"created_at",!1).aJ(0,B.bk),$async$KT)
case 14:k=b5
a9=J.dp(k,y.P)
a2=A.N(a9).i("a8<aU.E,Ma>")
a3=A.G(new A.a8(a9,C.ewM(),a2),a2.i("as.E"))
n=a3
u=2
x=13
break
case 11:u=10
b1=t.pop()
j=A.a1(b1)
i=A.an(b1)
x=13
break
case 10:x=2
break
case 13:x=r!=null?15:16
break
case 15:u=18
x=21
return A.b(s.a1("apresentacao_likes").aI(0,"id").ac("apresentacao_id",b3).ac("user_id",r.a).f9(),$async$KT)
case 21:h=b5
p=h!=null
x=22
return A.b(s.a1("apresentacao_favoritos").aI(0,"id").ac("apresentacao_id",b3).ac("user_id",r.a).f9(),$async$KT)
case 22:g=b5
o=g!=null
u=2
x=20
break
case 18:u=17
b2=t.pop()
f=A.a1(b2)
e=A.an(b2)
x=20
break
case 17:x=2
break
case 20:case 16:a9=J.R(d)
C.iH(a9.h(d,"id"))
a2=C.iH(a9.h(d,"titulo"))
if(C.iH(a9.h(d,"descricao")).length!==0)C.iH(a9.h(d,"descricao"))
a9=J.dp(a0,y.P)
a4=A.N(a9).i("a8<aU.E,P_>")
a9=A.G(new A.a8(a9,C.ewN(),a4),a4.i("as.E"))
a4=q
a5=p
a6=o
a7=n
a8=r
v=new C.as2(a2,a9,a4,a5,a6,a7,a8==null?null:a8.a)
x=1
break
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$KT,w)},
efI(d){return new C.xV(d,null)},
P_:function P_(d,e){this.b=d
this.c=e},
Ma:function Ma(d,e){this.b=d
this.c=e},
as2:function as2(d,e,f,g,h,i,j){var _=this
_.b=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j},
xV:function xV(d,e){this.c=d
this.a=e},
ajX:function ajX(d,e,f,g,h){var _=this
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
cyN:function cyN(d){this.a=d},
cyM:function cyM(d,e){this.a=d
this.b=e},
cyO:function cyO(d){this.a=d},
cyL:function cyL(d,e){this.a=d
this.b=e},
cyo:function cyo(d,e){this.a=d
this.b=e},
cyp:function cyp(){},
cyq:function cyq(d){this.a=d},
cyz:function cyz(d,e){this.a=d
this.b=e},
cyA:function cyA(d){this.a=d},
cyB:function cyB(d){this.a=d},
cyy:function cyy(d,e){this.a=d
this.b=e},
cyr:function cyr(d){this.a=d},
cys:function cys(d,e){this.a=d
this.b=e},
cyt:function cyt(d){this.a=d},
cyu:function cyu(d){this.a=d},
cyw:function cyw(d){this.a=d},
cyx:function cyx(d){this.a=d},
cyv:function cyv(d,e){this.a=d
this.b=e},
cyn:function cyn(d){this.a=d},
cym:function cym(d){this.a=d},
cyk:function cyk(){},
cyj:function cyj(d){this.a=d},
cyl:function cyl(d,e){this.a=d
this.b=e},
cyi:function cyi(){},
cyD:function cyD(d){this.a=d},
cyE:function cyE(){},
cyF:function cyF(){},
cyG:function cyG(d){this.a=d},
cyH:function cyH(d){this.a=d},
cyC:function cyC(d){this.a=d},
cyI:function cyI(){},
cyJ:function cyJ(d){this.a=d},
cyK:function cyK(d){this.a=d}},D,I,K,F,L,M,N,O,P,Q,R,G,S,T,U,V,W,X
J=c[1]
A=c[0]
B=c[2]
H=c[493]
E=c[235]
C=a.updateHolder(c[46],C)
D=c[985]
I=c[229]
K=c[239]
F=c[199]
L=c[268]
M=c[686]
N=c[504]
O=c[970]
P=c[794]
Q=c[814]
R=c[347]
G=c[608]
S=c[419]
T=c[984]
U=c[926]
V=c[495]
W=c[494]
X=c[543]
C.P_.prototype={}
C.Ma.prototype={}
C.as2.prototype={}
C.xV.prototype={
M(){var x=A.oH()
return new C.ajX(x,new A.cR(B.bj,$.aF()),D.aao,D.cqF,B.a5)}}
C.ajX.prototype={
gt6(){var x=this.r
x=x==null?null:x.d
return x==null?D.cqH:x},
a0(){var x,w,v=this
v.a6()
x=v.d
w=x.a8
v.f=new A.dP(w,w.$ti.i("dP<1>")).cM(new C.cyN(v))
x.ga7P().cM(new C.cyO(v))
v.oR()},
p(){var x=this,w=x.f
if(w!=null)w.T(0)
x.d.p()
w=x.e
w.a5$=$.aF()
w.a_$=0
x.a7()},
oR(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$oR=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
o=s.a
x=7
return A.b(C.KT(o.c),$async$oR)
case 7:r=e
if(s.c==null){x=1
break}s.l(new C.cyo(s,r))
if(r!=null&&r.d.length!==0){for(o=r.d,n=o.length,m=0;m<o.length;o.length===n||(0,A.J)(o),++m){q=o[m]
p=q.b
if(p!=null&&s.c!=null){l=s.c
l.toString
A.aoL(new A.oc(p,1,null,B.cc),l,null).bZ(new C.cyp())}}s.PN(r.d)
s.a10(0)}u=2
x=6
break
case 4:u=3
j=t.pop()
if(s.c!=null)s.l(new C.cyq(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$oR,w)},
PN(d){return this.bxv(d)},
bxv(d){var x=0,w=A.l(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$PN=A.h(function(e,a0){if(e===1){u.push(a0)
x=v}for(;;)switch(x){case 0:h=A.oH()
g=A.a([],y.z)
v=2
m=d.length,l=y.o,k=0
case 5:if(!(k<d.length)){x=7
break}r=d[k]
q=B.a5
p=r.c
x=p!=null?8:9
break
case 8:v=11
x=14
return A.b(h.Ar(A.a([A.aqd(A.d4(p,0,null),null,null)],l),null,null,!0).aJ(0,B.eS),$async$PN)
case 14:j=a0
q=j==null?B.a5:j
v=2
x=13
break
case 11:v=10
f=u.pop()
o=A.a1(f)
n=A.an(f)
x=13
break
case 10:x=2
break
case 13:case 9:J.bc(g,q)
if(s.c!=null){new C.cyz(s,g).$0()
s.c.eG()}case 6:d.length===m||(0,A.J)(d),++k
x=5
break
case 7:t.push(4)
x=3
break
case 2:t=[1]
case 3:v=1
x=15
return A.b(h.p(),$async$PN)
case 15:x=t.pop()
break
case 4:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$PN,w)},
a10(d){return this.bDk(d)},
bDk(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$a10=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:o=s.gt6()[d].c
if(o==null){x=1
break}u=4
x=7
return A.b(s.d.LN(o),$async$a10)
case 7:u=2
x=6
break
case 4:u=3
n=t.pop()
r=A.a1(n)
q=A.an(n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$a10,w)},
yF(d,e){return this.bLt(d,e)},
bLt(d,e){var x=0,w=A.l(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n
var $async$yF=A.h(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:o=r.gt6()[d].c
x=o==null?3:4
break
case 3:x=5
return A.b(r.d.b0(0),$async$yF)
case 5:if(e&&r.c!=null)r.c.X(y.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d("Este slide ainda n\xe3o tem narra\xe7\xe3o",null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))
x=1
break
case 4:u=7
r.l(new C.cyA(r))
q=r.d
x=10
return A.b(q.LN(o),$async$yF)
case 10:x=e?11:12
break
case 11:x=13
return A.b(q.dX(0),$async$yF)
case 13:case 12:s.push(9)
x=8
break
case 7:u=6
n=t.pop()
q=r.c
if(q!=null)q.X(y.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d("N\xe3o foi poss\xedvel reproduzir o \xe1udio deste slide",null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))
s.push(9)
x=8
break
case 6:s=[2]
case 8:u=2
if(r.c!=null)r.l(new C.cyB(r))
x=s.pop()
break
case 9:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$yF,w)},
aBY(d){var x,w=this
if(d<0||d>=w.gt6().length){w.d.da(0)
return}x=w.y
w.l(new C.cyy(w,d))
w.yF(d,x)},
bgZ(){var x=this,w=x.x+1
if(w>=x.gt6().length){if(x.c!=null)x.l(new C.cyr(x))
return}x.l(new C.cys(x,w))
x.yF(w,!0)},
FG(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$FG=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:x=u.y?3:4
break
case 3:x=5
return A.b(u.d.da(0),$async$FG)
case 5:x=1
break
case 4:t=u.d
if(A.h7(t.fr.d)!=null){s=t.k3
s=(s.e.b!==B.bf?s.gB(0):null).a.a===B.mu}else s=!0
x=s?6:8
break
case 6:x=9
return A.b(u.yF(u.x,!0),$async$FG)
case 9:x=7
break
case 8:x=10
return A.b(t.dX(0),$async$FG)
case 10:case 7:case 1:return A.j(v,w)}})
return A.k($async$FG,w)},
O8(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$O8=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:p=s.r
o=p==null?null:p.x
if(o==null){s.c.X(y.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d("Entre para curtir",null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))
x=1
break}p=$.bb().b
p===$&&A.f()
r=p
u=4
x=s.as?7:9
break
case 7:x=10
return A.b(r.a1("apresentacao_likes").he(0).ac("apresentacao_id",s.a.c).ac("user_id",o),$async$O8)
case 10:s.l(new C.cyt(s))
x=8
break
case 9:p=y.N
x=11
return A.b(r.a1("apresentacao_likes").ez(0,A.a4(["apresentacao_id",s.a.c,"user_id",o],p,p)),$async$O8)
case 11:s.l(new C.cyu(s))
case 8:u=2
x=6
break
case 4:u=3
n=t.pop()
s.c.X(y.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d("N\xe3o foi poss\xedvel curtir agora.",null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$O8,w)},
OC(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$OC=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:p=s.r
o=p==null?null:p.x
if(o==null){s.c.X(y.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d("Entre para favoritar",null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))
x=1
break}p=$.bb().b
p===$&&A.f()
r=p
u=4
x=s.at?7:9
break
case 7:x=10
return A.b(r.a1("apresentacao_favoritos").he(0).ac("apresentacao_id",s.a.c).ac("user_id",o),$async$OC)
case 10:s.l(new C.cyw(s))
x=8
break
case 9:p=y.N
x=11
return A.b(r.a1("apresentacao_favoritos").ez(0,A.a4(["apresentacao_id",s.a.c,"user_id",o],p,p)),$async$OC)
case 11:s.l(new C.cyx(s))
s.c.X(y.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d("Adicionada aos favoritos",null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))
case 8:u=2
x=6
break
case 4:u=3
n=t.pop()
s.c.X(y.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d("N\xe3o foi poss\xedvel favoritar agora.",null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$OC,w)},
YP(){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m
var $async$YP=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:n="https://vacatio.com.br/apresentacao/"+t.a.c
v=3
q=$.qS()
p=t.r
p=p==null?null:p.b
if(p==null)p="Apresenta\xe7\xe3o narrada"
x=6
return A.b(q.hk(0,I.rG(null,null,p,n)),$async$YP)
case 6:v=1
x=5
break
case 3:v=2
m=u.pop()
s=A.a1(m)
r=A.an(m)
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$YP,w)},
Zs(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$Zs=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:o=B.b.u(s.e.a.a)
n=s.r
m=n==null?null:n.x
if(J.at(o)===0){x=1
break}if(m==null){s.c.X(y.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d("Entre para comentar",null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))
x=1
break}u=4
n=$.bb().b
n===$&&A.f()
q=y.N
x=7
return A.b(n.a1("apresentacao_comentarios").ez(0,A.a4(["apresentacao_id",s.a.c,"user_id",m,"texto",o],q,q)).aI(0,"id, texto, created_at").LU(0),$async$Zs)
case 7:r=e
s.l(new C.cyv(s,r))
u=2
x=6
break
case 4:u=3
l=t.pop()
s.c.X(y.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d("N\xe3o foi poss\xedvel comentar",null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Zs,w)},
b6_(){var x=this.c
x.toString
A.d6(B.w,null,new C.cyn(this),null,x,!0,!0,!0,L.vL,null,!1,!1,y.H)},
A(a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=null,a2=4279769113,a3=1000,a4=1e6,a5="sem narra\xe7\xe3o"
if(a0.w)return D.dE7
x=a0.r
if(x==null||a0.gt6().length===0)return A.bP(a1,A.d9(a2),A.aZ(A.w(A.a([D.e6Z,B.L,A.cr(B.py,a1,new C.cyD(a6),A.bW(B.f.j(0.1),a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1))],y.p),B.j,a1,B.d,B.J,0,B.i),a1,a1,a1),a1,a1,a1)
w=a0.gt6()
v=a0.x
u=w[v]
w=a0.ch
t=v<w.length?w[v]:B.a5
s=B.c.cq(w,B.a5,new C.cyE())
w=a0.ch
v=w.length
r=a0.gt6().length
q=A.ce(w,0,A.cS(a0.x,"count",y.S),A.a0(w).c).cq(0,B.a5,new C.cyF())
w=t.a
p=B.m.ai(w,a3)
o=p>0?B.l.Z(B.m.ai(a0.CW.a,a3)/p,0,1):0
p=a0.CW.a
n=w>p?new A.b6(w-p):B.a5
m=s.a
l=B.m.ai(m,a3)
k=l>0?B.l.Z(B.m.ai(q.a+p,a3)/l,0,1):(a0.x+1)/a0.gt6().length
p=A.d9(a2)
l=B.B.j(0.4)
j=B.f.j(0.25)
j=A.aR(!1,B.D,!0,a1,A.au(!1,a1,!0,P.arM,B.au,!0,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,new C.cyG(a6),a1,a1,a1,a1,a1,a1,a1),B.h,l,0,a1,a1,new A.fE(0,new A.ar(j,1,B.A,-1)),a1,a1,B.O)
l=A.d(x.b,a1,1,B.v,a1,a1,Q.atW,a1,a1,a1)
i=a0.x
h=a0.gt6().length
g=m>0
if(g){v=v===r?"":"~"
v=" \xb7 "+v+C.aoA(B.m.ai(m,a4))+" no total"}else v=""
r=y.p
v=A.K(A.a([j,B.S,A.Z(A.w(A.a([l,A.d("Slide "+(i+1)+" de "+h+v,a1,a1,a1,a1,a1,D.Hi,a1,a1,a1)],r),B.n,a1,B.d,B.e,0,B.i),1),A.aW(a1,a1,a1,a1,D.bqe,a1,a1,new C.cyH(a0),a1,a1,A.fA(a1,B.f.j(0.1),a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1),"Girar tela",a1)],r),B.j,a1,B.d,B.e,0,a1,a1)
h=A.cF(A.p(999),A.eI(B.f.j(0.15),a1,a1,a1,6,a1,a1,o,G.mO),B.V,a1)
i=A.d("Slide "+(a0.x+1),a1,a1,a1,a1,a1,D.aun,a1,a1,a1)
l=w>0
j=A.w(A.a([h,B.af,A.K(A.a([i,A.d(l?"-"+C.aoA(B.m.ai(n.a,a4)):a5,a1,a1,a1,a1,a1,D.aun,a1,a1,a1)],r),B.j,a1,B.ec,B.e,0,a1,a1)],r),B.j,a1,B.d,B.e,0,B.i)
i=a0.Q
h=i?1.5708:0
i=i?0.72:1
f=u.b
if(f!=null){e=a0.x
e=A.cF(A.p(16),A.hv(f,B.x,1280,new C.cyI(),B.cE,!1,a1,a1,a1,a1,a1,B.cc,a1),B.V,new A.F(e,y.a))
f=e}else f=D.aCa
i=A.Z(A.aZ(new A.B(B.e9,A.mm(h,A.hM(B.x,new A.hQ(f,B.lY,a1,B.aJ,B.aJ,A.Bo(),A.k_(),a1),a1,i,a1,a1)),a1),a1,a1,a1),1)
f=A.cF(A.p(999),A.eI(B.f.j(0.15),a1,a1,a1,4,a1,a1,k,G.mO),B.V,a1)
h=A.d(C.aoA(B.m.ai(q.a+a0.CW.a,a4)),a1,a1,a1,a1,a1,D.Hi,a1,a1,a1)
w=A.d(l?"slide "+C.aoA(B.m.ai(a0.CW.a,a4))+" / "+C.aoA(B.m.ai(w,a4)):a5,a1,a1,a1,a1,a1,D.Hi,a1,a1,a1)
w=A.K(A.a([h,w,A.d(g?C.aoA(B.m.ai(m,a4)):"--:--",a1,a1,a1,a1,a1,D.Hi,a1,a1,a1)],r),B.j,a1,B.ec,B.e,0,a1,a1)
m=a0.x===0?a1:new C.cyJ(a0)
m=A.aW(a1,a1,a1,a1,S.a2c,a1,a1,m,a1,a1,A.fA(a1,B.f.j(0.1),a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,B.pn,a1,a1,a1,a1,a1),"Slide anterior",a1)
l=a0.y
h=l?"Pausar":"Reproduzir"
if(a0.z)l=D.dJ2
else{g=A.al(l?B.nj:B.dT,a1,a1,a1,a1,28)
l=g}h=F.x0(a1,l,D.f5V,a0.gb8S(),A.fA(a1,B.o,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,T.arA,a1,a1,a1,a1,a1),h)
l=a0.x===a0.gt6().length-1?a1:new C.cyK(a0)
l=A.K(A.a([m,B.eg,h,B.eg,A.aW(a1,a1,a1,a1,U.a1O,a1,a1,l,a1,a1,A.fA(a1,B.f.j(0.1),a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,B.pn,a1,a1,a1,a1,a1),"Pr\xf3ximo slide",a1)],r),B.j,a1,B.ak,B.e,0,a1,a1)
m=a0.as
h=m?B.cW:B.ca
h=a0.Xf(m,h,a0.gbhR(),""+a0.ax)
m=a0.Xf(!1,B.fc,a0.gb5Z(),""+a0.ay.length)
g=a0.Xf(!1,V.m7,a0.gbfX(),"Enviar")
e=a0.at
d=e?H.hJ:W.ju
return A.bP(a1,p,A.cj(!0,A.w(A.a([new A.B(B.b5,v,a1),new A.B(R.Zn,j,a1),i,new A.B(B.b5,A.w(A.a([f,B.N,w,B.y,l,B.N,A.K(A.a([h,m,g,a0.Xf(e,d,a0.gblk(),"Salvar")],r),B.j,a1,B.Fh,B.e,0,a1,a1)],r),B.j,a1,B.d,B.e,0,B.i),a1)],r),B.j,a1,B.d,B.e,0,B.i),B.W,!0),a1,a1,a1)},
Xf(d,e,f,g){var x=null,w=A.p(12)
return A.au(!1,w,!0,new A.B(B.eW,A.w(A.a([A.al(e,d?B.o:B.f,x,x,x,24),B.af,A.d(g,x,x,x,x,x,X.Af,x,x,x)],y.p),B.j,x,B.d,B.J,0,B.i),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,x)}}
var z=a.updateTypes(["a9<~>()","~()","iL(E,P,du?)","P_(U<c,@>)","Ma(U<c,@>)"])
C.cyN.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new C.cyM(x,d))
if(d.b===B.mu)x.bgZ()},
$S:156}
C.cyM.prototype={
$0(){return this.a.y=this.b.a},
$S:0}
C.cyO.prototype={
$1(d){var x=this.a
if(x.c!=null)x.l(new C.cyL(x,d))},
$S:5}
C.cyL.prototype={
$0(){return this.a.CW=this.b},
$S:0}
C.cyo.prototype={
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
u.ay=t==null?D.aao:t},
$S:0}
C.cyp.prototype={
$1(d){},
$S:19}
C.cyq.prototype={
$0(){return this.a.w=!1},
$S:0}
C.cyz.prototype={
$0(){var x=A.G(this.b,y.d)
return this.a.ch=x},
$S:0}
C.cyA.prototype={
$0(){return this.a.z=!0},
$S:0}
C.cyB.prototype={
$0(){return this.a.z=!1},
$S:0}
C.cyy.prototype={
$0(){var x=this.a
x.x=this.b
x.CW=B.a5},
$S:0}
C.cyr.prototype={
$0(){return this.a.y=!1},
$S:0}
C.cys.prototype={
$0(){var x=this.a
x.x=this.b
x.CW=B.a5},
$S:0}
C.cyt.prototype={
$0(){var x,w=this.a
w.as=!1
x=w.ax
w.ax=x>0?x-1:0},
$S:0}
C.cyu.prototype={
$0(){var x=this.a
x.as=!0;++x.ax},
$S:0}
C.cyw.prototype={
$0(){return this.a.at=!1},
$S:0}
C.cyx.prototype={
$0(){return this.a.at=!0},
$S:0}
C.cyv.prototype={
$0(){var x=this.a,w=A.a([C.dKD(this.b)],y.G)
J.ev(w,x.ay)
x.ay=w
x.e.cA(0,B.ch)},
$S:0}
C.cyn.prototype={
$1(d){return new A.jV(new C.cym(this.a),null)},
$S:84}
C.cym.prototype={
$2(d,e){var x,w,v,u=null,t=y.w,s=A.af(d,B.Z,t).w
t=A.af(d,u,t).w
x=this.a
w=x.ay.length
v=y.p
return new A.ac(u,s.a.b*0.7,new A.B(new A.O(16,16,16,16+t.f.d),A.w(A.a([D.edL,B.y,A.Z(w===0?D.e4B:K.hh(!0,u,u,new C.cyj(x),w,u,u,u,u,B.C,new C.cyk(),!1),1),B.y,A.K(A.a([A.Z(A.cU(u,B.u,!1,u,!0,B.r,u,A.cX(),x.e,u,u,u,u,u,2,A.ef(u,new A.cd(4,A.p(12),B.IJ),u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,B.bK,"Escreva um coment\xe1rio\u2026",u,u,u,u,u,u,u,u,u,u,!0,!0,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),B.E,!0,u,u,!0,u,!1,u,B.aL,u,u,u,u,u,u,u,u,u,1,u,u,!1,"\u2022",u,u,u,u,u,!1,u,u,!1,u,!0,u,B.aq,u,u,u,u,u,u,u,u,u,u,u,B.bD,!0,B.ah,u,B.aU,u,u,u,u),1),B.Q,F.x0(u,D.bpN,u,new C.cyl(x,e),A.fA(u,B.o,u,u,u,u,u,u,u,u,u,u,u,u,B.pn,u,u,u,u,u),"Enviar coment\xe1rio")],v),B.j,u,B.d,B.e,0,u,u)],v),B.n,u,B.d,B.e,0,B.i),u),u)},
$S:575}
C.cyk.prototype={
$2(d,e){return B.y},
$S:12}
C.cyj.prototype={
$2(d,e){var x=null,w=this.a.ay[e],v=A.eX(w.c),u=A.ab(B.a2,1),t=A.p(12),s=y.p,r=A.a([A.d(w.b,x,x,x,x,x,B.ks,x,x,x)],s)
if(v!=null)B.c.v(r,A.a([B.af,A.d(B.b.aR(B.m.n(A.ea(v)),2,"0")+"/"+B.b.aR(B.m.n(A.da(v)),2,"0")+"/"+A.dd(v),x,x,x,x,x,B.dg,x,x,x)],s))
return A.q(x,A.w(r,B.n,x,B.d,B.e,0,B.i),B.h,x,x,new A.u(x,x,u,t,x,x,B.k),x,x,x,x,B.b5,x,x,x)},
$S:126}
C.cyl.prototype={
$0(){var x=0,w=A.l(y.H),v=this
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:x=2
return A.b(v.a.Zs(),$async$$0)
case 2:v.b.$1(new C.cyi())
return A.j(null,w)}})
return A.k($async$$0,w)},
$S:4}
C.cyi.prototype={
$0(){},
$S:0}
C.cyD.prototype={
$0(){return A.hi(this.a)},
$S:0}
C.cyE.prototype={
$2(d,e){return new A.b6(d.a+e.a)},
$S:576}
C.cyF.prototype={
$2(d,e){return new A.b6(d.a+e.a)},
$S:576}
C.cyG.prototype={
$0(){return A.hi(this.a)},
$S:0}
C.cyH.prototype={
$0(){var x=this.a
return x.l(new C.cyC(x))},
$S:0}
C.cyC.prototype={
$0(){var x=this.a
return x.Q=!x.Q},
$S:0}
C.cyI.prototype={
$3(d,e,f){return D.aC9},
$S:z+2}
C.cyJ.prototype={
$0(){var x=this.a
return x.aBY(x.x-1)},
$S:0}
C.cyK.prototype={
$0(){var x=this.a
return x.aBY(x.x+1)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u
x(C,"ewN","eeX",3)
x(C,"ewM","e6K",4)
var v
w(v=C.ajX.prototype,"gb8S","FG",0)
w(v,"gbhR","O8",0)
w(v,"gblk","OC",0)
w(v,"gbfX","YP",0)
w(v,"gb5Z","b6_",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.P,[C.P_,C.Ma,C.as2])
w(C.xV,A.X)
w(C.ajX,A.a6)
x(A.bV,[C.cyN,C.cyO,C.cyp,C.cyn,C.cyI])
x(A.cg,[C.cyM,C.cyL,C.cyo,C.cyq,C.cyz,C.cyA,C.cyB,C.cyy,C.cyr,C.cys,C.cyt,C.cyu,C.cyw,C.cyx,C.cyv,C.cyl,C.cyi,C.cyD,C.cyG,C.cyH,C.cyC,C.cyJ,C.cyK])
x(A.cG,[C.cym,C.cyk,C.cyj,C.cyE,C.cyF])})()
A.bH(b.typeUniverse,JSON.parse('{"xV":{"X":[],"m":[]},"ajX":{"a6":["xV"]}}'))
var y=(function rtii(){var x=A.H
return{d:x("b6"),o:x("r<ly>"),G:x("r<Ma>"),z:x("r<b6>"),p:x("r<m>"),P:x("U<c,@>"),w:x("d7"),N:x("c"),O:x("F<c>"),a:x("F<t>"),q:x("f5"),S:x("t"),I:x("as2?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Yf=new A.h3(B.n1,!0,null,null)
D.aC9=new E.iL(1.7777777777777777,D.Yf,null)
D.f2X=new A.F("sem-imagem",y.O)
D.aCa=new E.iL(1.7777777777777777,D.Yf,D.f2X)
D.bpN=new A.a3(N.uz,18,null,null,null,null)
D.bkU=new A.ag(58688,"MaterialIcons",!1)
D.bqe=new A.a3(D.bkU,null,B.f,null,null,null)
D.aao=x([],y.G)
D.cqF=x([],y.z)
D.cqH=x([],A.H("r<P_>"))
D.aP_=new A.ht(null,null,null,null,null,B.be,null,null,null,null)
D.e3Z=new A.D("Carregando slides\u2026",null,O.atg,null,null,null,null,null,null,null,null)
D.bXj=x([D.aP_,B.y,D.e3Z],y.p)
D.aWf=new A.e8(B.C,B.d,B.J,B.j,null,B.i,null,0,D.bXj,null)
D.aNZ=new A.cP(B.x,null,null,D.aWf,null)
D.dE7=new A.rz(null,D.aNZ,null,B.R,null,null)
D.dJ2=new A.ac(28,28,B.o8,null)
D.Hi=new A.o(!0,B.ol,null,null,null,null,11,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aun=new A.o(!0,B.lL,null,null,null,null,10,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e4B=new A.D("Seja o primeiro a comentar.",null,B.eP,null,null,null,null,null,null,null,null)
D.e6Z=new A.D("Apresenta\xe7\xe3o indispon\xedvel.",null,B.kq,null,null,null,null,null,null,null,null)
D.edL=new A.D("Coment\xe1rios",null,M.Hm,null,null,null,null,null,null,null,null)
D.f5V=new A.F("apresentacao-play",y.O)})()};
(a=>{a["dP0BNjcNAr7e/H2sv6w3iGSNCI4="]=a.current})($__dart_deferred_initializers__);