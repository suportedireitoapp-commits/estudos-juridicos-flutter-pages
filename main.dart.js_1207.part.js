((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,L,M,N,O,P,Q,R,S,G,C={
e5K(d,e,f,g,h,i,j,k,l){var x=C.aYT(e),w=C.aYT(e),v=A.S("[^a-z0-9]+",!0,!1,!1,!1)
w=A.a6(w,v,"-")
v=A.S("^-+|-+$",!0,!1,!1,!1)
return new C.k4(d,e,f,g,i,j,l,k,h,x,A.a6(w,v,""),C.aYT(e+" "+f+" "+g+" "+l+" "+C.dMM(i)))},
ey9(d){var x,w,v,u,t,s,r,q,p=null,o=J.P(d),n=o.h(d,"palavra"),m=n==null?p:J.a1(n)
if(m==null)m=""
n=o.h(d,"significado")
x=n==null?p:J.a1(n)
if(x==null)x=""
n=o.h(d,"categoria")
w=n==null?p:J.a1(n)
if(w==null)w=""
v=o.h(d,"latim")
n=J.fF(v)
if(!n.u(v,!0))u=(v==null?p:n.n(v).toLowerCase())==="true"||B.b.O(x,"Express\xe3o latina")
else u=!0
n=o.h(d,"letra")
n=n==null?p:J.a1(n)
if(n==null)n=""
t=o.h(d,"exemplo_pratico")
t=t==null?p:J.a1(t)
if(t==null)t=""
s=D.dKn.k(0,w)?w:C.eEj(x)
r=o.h(d,"traducao_latim")
r=r==null?p:J.a1(r)
if(r==null)r=""
q=o.h(d,"popularidade")
q=q==null?p:J.a1(q)
q=A.b8(q==null?"":q,p)
if(q==null)q=0
o=o.h(d,"audio_url")
return C.e5K(n,m,x,t,A.lq(o==null?p:J.a1(o)),s,u,q,r)},
aYT(d){var x,w=A.S("[\xe1\xe0\xe2\xe3\xe4]",!0,!1,!1,!1)
w=A.a6(d.toLowerCase(),w,"a")
x=A.S("[\xe9\xe8\xea\xeb]",!0,!1,!1,!1)
w=A.a6(w,x,"e")
x=A.S("[\xed\xec\xee\xef]",!0,!1,!1,!1)
w=A.a6(w,x,"i")
x=A.S("[\xf3\xf2\xf4\xf5\xf6]",!0,!1,!1,!1)
w=A.a6(w,x,"o")
x=A.S("[\xfa\xf9\xfb\xfc]",!0,!1,!1,!1)
w=A.a6(w,x,"u")
return A.a6(w,"\xe7","c")},
dMM(d){return B.c.eD(D.EU,new C.dMN(d),new C.dMO(d)).b},
eEj(d){var x=C.aYT(d)
if(B.b.k(x,"direito constitucional"))return"constitucional"
if(B.b.k(x,"direito penal"))return"penal"
if(B.b.k(x,"direito processual"))return"processual-civil"
if(B.b.k(x,"direito do trabalho"))return"trabalhista"
if(B.b.k(x,"direito tributario"))return"tributario"
if(B.b.k(x,"direito administrativo"))return"administrativo"
if(B.b.k(x,"direito empresarial"))return"empresarial"
if(B.b.k(x,"direito do consumidor"))return"consumidor"
if(B.b.k(x,"direito ambiental"))return"ambiental"
return"civil"},
eHk(d,e){if(e==="todas"||e==="em-alta")return!0
if(e==="latim")return d.f
return d.e===e},
eEV(d){var x=J.dv(y.j.a(B.R.bu(0,d,null)),y.a)
x=new A.ab(x,C.ecr(),A.N(x).i("ab<b0.E,k4>")).bE(0,new C.dz1())
x=A.G(x,x.$ti.i("J.E"))
return x},
eEU(d){var x=J.dv(d,y.a)
x=new A.ab(x,C.ecr(),A.N(x).i("ab<b0.E,k4>")).bE(0,new C.dz0())
x=A.G(x,x.$ti.i("J.E"))
return x},
eEt(d){var x=J.bB(d,new C.dyz(),y.a)
x=A.G(x,x.$ti.i("at.E"))
return B.R.bh(x,null)},
eL9(d){var x,w=$.e8O
if(w!=null){x=w.length
d.$2(x,x)
return A.ds(w,y.y)}x=$.dU5
return x==null?$.dU5=C.apW(d):x},
apW(d){return C.eEg(d)},
eEg(d){var x=0,w=A.l(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h
var $async$apW=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
s=A.a([],y.P)
r=5000
q=0,n=y.N,m=y.t,l=y.H
case 7:if(!(q<20)){x=9
break}x=10
return A.b($.p9().wv(D.ck5[q]),$async$apW)
case 10:p=f
i=J
h=s
x=11
return A.b(A.aqD(C.ecs(),p,null,n,m),$async$apW)
case 11:i.ej(h,f)
d.$2(J.aq(s),r)
x=q+1<20?12:13
break
case 12:x=14
return A.b(A.fK(B.a_,null,l),$async$apW)
case 14:case 13:case 8:++q
x=7
break
case 9:o=A.fH(s,y.b)
$.e8O=o
v=o
x=1
break
u=2
x=6
break
case 4:u=3
j=t.pop()
$.dU5=null
throw j
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$apW,w)},
eBT(){var x,w=A.a([],y.P),v=y.N,u=y.S,t=A.H(v,u)
for(x=0;x<18;++x)t.m(0,D.EU[x].a,0)
return new C.amo(w,A.H(v,u),t)},
k4:function k4(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
_.Q=o},
dMN:function dMN(d){this.a=d},
dMO:function dMO(d){this.a=d},
dz1:function dz1(){},
dz0:function dz0(){},
dyz:function dyz(){},
yH:function yH(d,e){this.c=d
this.a=e},
amo:function amo(d,e,f){var _=this
_.d=d
_.e=!0
_.f=!1
_.r=$
_.w="em-alta"
_.x=24
_.y=e
_.Q=_.z=$
_.as=!1
_.at=f
_.ay=_.ax=null
_.cx=_.CW=_.ch=0
_.db=_.cy=!1
_.c=_.a=_.dy=_.dx=null},
cX2:function cX2(d){this.a=d},
cWY:function cWY(d,e){this.a=d
this.b=e},
cX1:function cX1(d){this.a=d},
cWZ:function cWZ(d,e){this.a=d
this.b=e},
cX0:function cX0(d){this.a=d},
cX_:function cX_(d){this.a=d},
cX3:function cX3(d){this.a=d},
cX4:function cX4(d){this.a=d},
cXn:function cXn(d){this.a=d},
cWT:function cWT(d){this.a=d},
cWS:function cWS(d,e){this.a=d
this.b=e},
cWU:function cWU(d,e){this.a=d
this.b=e},
cWV:function cWV(d){this.a=d},
cWW:function cWW(d){this.a=d},
cWX:function cWX(d,e){this.a=d
this.b=e},
cX5:function cX5(d){this.a=d},
cX6:function cX6(d,e){this.a=d
this.b=e},
cX7:function cX7(d){this.a=d},
cXe:function cXe(){},
cXc:function cXc(d,e){this.a=d
this.b=e},
cXd:function cXd(d){this.a=d},
cWO:function cWO(d){this.a=d},
cWP:function cWP(){},
cWQ:function cWQ(){},
cWR:function cWR(d,e){this.a=d
this.b=e},
cWN:function cWN(d){this.a=d},
cXj:function cXj(d){this.a=d},
cXk:function cXk(d,e){this.a=d
this.b=e},
cXi:function cXi(d,e){this.a=d
this.b=e},
cXl:function cXl(){},
cXm:function cXm(d,e){this.a=d
this.b=e},
cXg:function cXg(d){this.a=d},
cXf:function cXf(d){this.a=d},
cXh:function cXh(d,e){this.a=d
this.b=e},
cXa:function cXa(d){this.a=d},
cX9:function cX9(d,e){this.a=d
this.b=e},
cXb:function cXb(d){this.a=d},
cX8:function cX8(d){this.a=d},
M3:function M3(d,e){this.c=d
this.a=e},
aVo:function aVo(d){this.a=d},
a12:function a12(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
cep:function cep(d){this.a=d},
ceq:function ceq(d,e){this.a=d
this.b=e},
cer:function cer(d){this.a=d},
ces:function ces(d,e){this.a=d
this.b=e},
aSC:function aSC(d,e){this.c=d
this.a=e},
aOi:function aOi(d,e){this.c=d
this.a=e},
clJ:function clJ(d,e,f){this.a=d
this.b=e
this.c=f},
clI:function clI(){},
clH:function clH(d,e){this.a=d
this.b=e}},D,T,U,V,W,X,Y,Z,E,A_,A0,H,A1,F,A2,I,A3,K,A4,A5,A6
J=c[1]
A=c[0]
B=c[2]
L=c[453]
M=c[912]
N=c[678]
O=c[382]
P=c[949]
Q=c[602]
R=c[408]
S=c[374]
G=c[499]
C=a.updateHolder(c[90],C)
D=c[953]
T=c[181]
U=c[246]
V=c[756]
W=c[955]
X=c[416]
Y=c[366]
Z=c[138]
E=c[227]
A_=c[360]
A0=c[820]
H=c[170]
A1=c[202]
F=c[448]
A2=c[568]
I=c[504]
A3=c[363]
K=c[954]
A4=c[221]
A5=c[378]
A6=c[277]
C.k4.prototype={
aE(){var x=this
return A.a5(["letra",x.a,"palavra",x.b,"significado",x.c,"exemplo_pratico",x.d,"categoria",x.e,"latim",x.f,"traducao_latim",x.r,"popularidade",x.w,"audio_url",x.x],y.N,y.z)}}
C.yH.prototype={
K(){return C.eBT()}}
C.amo.prototype={
gaxa(){var x=this.r
return x===$?this.r=this.a.c:x},
gOS(){var x,w=this.z
if(w===$){x=this.a.c
w=this.z=new A.ci(new A.em(x,B.dB,B.cs),$.aD())}return w},
gaeR(){var x,w,v=this.Q
if(v===$){this.a.toString
x=$.b07()
w=new H.W5(x)
v=this.Q=w}return v},
p(){var x=this,w=x.dx
if(w!=null)w.T(0)
w=x.dy
if(w!=null)w.ek(x.gad5())
x.gaeR().hT()
w=x.gOS()
w.a1$=$.aD()
w.Y$=0
x.a5()},
YJ(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$YJ=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(s.gaeR().vL(new C.cX0(s),new C.cX1(s),new C.cX2(s)),$async$YJ)
case 7:if(s.c!=null)s.l(new C.cX3(s))
u=2
x=6
break
case 4:u=3
o=t.pop()
p=A.a0(o)
if(p instanceof H.RN){r=p
if(s.c==null){x=1
break}s.l(new C.cX4(s))
p=s.c.a_(y.q).f
r.toString
p.aK(A.cI(null,null,null,null,null,B.v,null,A.d("Permiss\xe3o de microfone negada ou indispon\xedvel",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))}else throw o
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$YJ,w)},
b6(){var x,w,v=this
v.bL()
if(v.cy)return
v.cy=!0
x=v.c
x.toString
x=A.oF(x,null,y.X)
w=x==null?null:x.p3
v.dy=w
if(w==null||w.gbt(0)===B.co)$.aJ.p1$.push(new C.cXn(v))
else{w.cF()
x=w.eK$
x.b=!0
x.a.push(v.gad5())
v.dx=A.cx(A0.D6,v.gbxz())}},
bc9(d){if(d===B.co)this.agK()},
agK(){var x,w=this
if(w.c==null||w.db)return
w.db=!0
x=w.dx
if(x!=null)x.T(0)
x=w.dy
if(x!=null)x.ek(w.gad5())
w.BL()},
azy(d){var x,w,v,u,t,s,r=this
r.d=d;++r.ch
r.ay=r.ax=null
x=A.H(y.N,y.S)
for(w=0;w<18;++w)x.m(0,D.EU[w].a,0)
v=J.P(d)
x.m(0,"todas",v.gD(d))
x.m(0,"em-alta",v.gD(d)<200?v.gD(d):200)
for(v=v.gS(d);v.t();){u=v.gC(v)
t=u.e
s=x.h(0,t)
x.m(0,t,(s==null?0:s)+1)
if(u.f){u=x.h(0,"latim")
x.m(0,"latim",(u==null?0:u)+1)}}r.at=x},
BL(){return this.b83()},
b83(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$BL=A.h(function(a1,a2){if(a1===1){t.push(a2)
x=u}for(;;)switch(x){case 0:f={}
f.a=D.ctl
u=4
x=7
return A.b(A.bj(),$async$BL)
case 7:r=a2
q=A.bg(J.w(r.a,"dicionario_juridico_cliques_v1"))
if(q!=null&&q.length!==0){p=y.a.a(B.R.bu(0,q,null))
o=A.H(y.N,y.S)
for(j=J.dj(p),j=j.gS(j);j.t();){n=j.gC(j)
i=n.a
h=A.b8(J.a1(n.b),null)
if(h==null)h=0
J.bn(o,i,h)}s.y=o}J.l2(r,"dicionario_juridico_v2_5000")
d=f
x=8
return A.b(C.eL9(new C.cWT(s)),$async$BL)
case 8:d.a=a2
m=A.bg(J.w(r.a,"dicionario_juridico_delta_v3"))
x=m!=null&&m.length!==0?9:10
break
case 9:d=f
a0=f.a
x=11
return A.b(A.dVR(C.ecs(),m,null,y.N,y.y),$async$BL)
case 11:d.a=s.aFh(a0,a2)
case 10:if(s.c!=null&&J.cf(f.a))s.l(new C.cWU(f,s))
u=2
x=6
break
case 4:u=3
e=t.pop()
l=A.a0(e)
k=A.ak(e)
if(s.c!=null)s.l(new C.cWV(s))
x=1
break
x=6
break
case 3:x=2
break
case 6:o=J.bD(f.a)
if(o){if(s.c!=null)s.l(new C.cWW(s))
x=1
break}A.fK(B.uj,new C.cWX(f,s),y.H)
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$BL,w)},
rF(d){return this.bdl(d)},
bdl(b0){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$rF=A.h(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:if(s.c==null){x=1
break}u=4
r=A.a([],y.P)
q=0,d=y.H,a0=y.j,a1=y.y
case 7:if(!(q<1e4)){x=9
break}p=null
u=11
a2=$.b_().b
a2===$&&A.f()
x=14
return A.b(a2.a0("dicionario_juridico").az(0,"letra,palavra,significado,exemplo_pratico,categoria,latim,traducao_latim,popularidade,audio_url").ce(0,"palavra",!0).jx(q,q+999).aF(0,B.bf),$async$rF)
case 14:p=b2
u=4
x=13
break
case 11:u=10
a6=t.pop()
o=A.a0(a6)
n=A.ak(a6)
a2=$.b_().b
a2===$&&A.f()
x=15
return A.b(a2.a0("dicionario_juridico").az(0,"letra,palavra,significado,exemplo_pratico").ce(0,"palavra",!0).jx(q,q+999).aF(0,B.bf),$async$rF)
case 15:a4=b2
p=a4
x=13
break
case 10:x=4
break
case 13:x=16
return A.b(A.aqD(C.eMu(),p,null,a0,a1),$async$rF)
case 16:m=b2
J.ej(r,m)
if(J.aq(m)<1000){x=9
break}x=17
return A.b(A.fK(B.a_,null,d),$async$rF)
case 17:case 8:q+=1000
x=7
break
case 9:if(J.aq(r)===0||s.c==null){x=1
break}d=J.bD(s.d)?b0:s.d
l=s.aFh(d,r)
d=y.N
k=A.H(d,y.b)
for(a0=J.aj(b0);a0.t();){j=a0.gC(a0)
J.bn(k,j.y,j)}i=k
k=r
a0=A.a2(k).i("R<1>")
a5=A.G(new A.R(k,new C.cX5(i),a0),a0.i("J.E"))
h=a5
x=18
return A.b(A.bj(),$async$rF)
case 18:g=b2
a8=g
a9="dicionario_juridico_delta_v3"
x=20
return A.b(A.dVR(C.eMt(),h,null,a1,d),$async$rF)
case 20:x=19
return A.b(a8.aP("String",a9,b2),$async$rF)
case 19:if(s.c!=null)s.l(new C.cX6(s,l))
u=2
x=6
break
case 4:u=3
a7=t.pop()
f=A.a0(a7)
e=A.ak(a7)
if(s.c!=null&&J.bD(s.d))s.l(new C.cX7(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$rF,w)},
aFh(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=A.H(y.N,y.b)
for(x=J.aj(d);x.t();){w=x.gC(x)
m.m(0,w.y,w)}for(x=J.aj(e);x.t();){w=x.gC(x)
v=w.y
u=m.h(0,v)
if(!(u==null||w.x.length!==0)){t=w.a
s=w.b
r=w.c
w=w.d
q=u.e
p=u.f
o=u.r
n=u.w
o=C.e5K(t,s,r,w,u.x,q,p,n,o)
w=o}m.m(0,v,w)}x=m.$ti.i("bp<2>")
m=A.G(new A.bp(m,x),x.i("J.E"))
B.c.b9(m,new C.cXe())
return m},
gbmv(){var x,w,v,u=this,t=C.aYT(B.b.q(u.gaxa())),s=""+u.ch+"|"+u.w+"|"+t+"|"+u.CW,r=u.ax
if(r!=null&&u.ay===s)return r
x=J.bG(u.d,new C.cXc(u,t))
w=A.G(x,x.$ti.i("J.E"))
if(u.w==="em-alta"&&t.length===0){B.c.b9(w,new C.cXd(u))
v=A.c3(w,0,A.cw(200,"count",y.S),A.a2(w).c).bp(0)
u.ax=v
u.ay=s
return v}u.ax=w
u.ay=s
return w},
auG(d){var x=this,w=null,v=x.y,u=d.z,t=v.h(0,u)
v.m(0,u,(t==null?0:t)+1);++x.CW
A.bj().b3(new C.cWO(x),y.v)
v=$.b_().b
v===$&&A.f()
u=y.z
v.h_("increment_dicionario_click",A.a5(["p_palavra",d.b],y.N,u),u).d_(new C.cWP(),new C.cWQ(),y.c)
u=x.c
u.toString
A.dp(B.y,w,new C.cWR(x,d),w,u,!0,!0,!0,B.py,w,w,!1,!1,y.H)},
A(d){var x,w,v,u=this,t=null,s="PlayfairDisplay",r=A.ac(d,B.T,y.w).w.a.a>=1024,q=r?32:20,p=u.gbmv(),o=u.at,n=A.Ct(d),m=A.be(t,A.r(t,t,B.h,t,t,new A.u(t,t,A.ah(B.f.j(0.1),34),t,t,t,B.af),t,256,t,t,t,t,t,256),t,t,t,-64,-64,t),l=A.be(t,A.al(B.dq,B.f.j(0.07),t,t,t,80),t,t,t,32,28,t),k=A.by(t,!0,t,new A.dL(new C.cXj(d),"Voltar",t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,t,t,t,"Voltar",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a6,t),j=A.db(B.a8,A.d("Dicion\xe1rio Jur\xeddico",t,1,t,t,t,A.ae(t,t,B.f,t,t,t,t,t,s,t,t,r?34:26,B.bA,t,B.p,t,1.05,!0,t,t,t,t,t,t,t,t),t,t,t),B.h,B.aL),i=A.r(t,t,B.h,t,t,new A.u(B.f.j(0.7),t,t,A.p(999),t,t,B.k),t,36,t,t,t,t,t,2),h=J.cf(u.d)?""+J.aq(u.d)+" termos do Direito explicados em linguagem simples, com exemplo pr\xe1tico.":"Termos do Direito explicados em linguagem simples, com exemplo pr\xe1tico.",g=y.p
n=A.r(t,new A.aN(B.U,t,B.Z,B.v,A.a([m,l,D.drH,R.w0,new A.C(new A.O(q,20,q,36),A.x(A.a([k,B.bE,D.bta,B.M,j,B.z,A.M(A.a([i,B.ad,A.Z(A.d(h,t,2,B.w,t,t,A.ae(t,t,B.f.j(0.85),t,t,t,t,t,s,t,t,14,B.bA,t,t,t,1.4,!0,t,t,t,t,t,t,t,t),t,t,t),1)],g),B.j,t,B.d,B.e,0,t,t)],g),B.n,t,B.d,B.e,0,B.i),t)],g),t),B.a1,t,t,D.aIW,t,n,t,t,t,t,t,t)
m=r?A.M(A.a([D.b72,new A.aa(560,t,u.axn(),t)],g),B.j,t,B.d,B.e,0,t,t):A.x(A.a([D.azP,B.J,u.axn()],g),B.n,t,B.d,B.e,0,B.i)
m=A.r(t,m,B.h,B.C,t,t,t,t,t,B.W,new A.O(q,20,q,20),t,t,t)
l=A.a([],g)
for(x=0;x<18;++x){w=D.EU[x]
k=w.a
j=u.w===k?B.bj:B.C
i=new A.ap(999,999)
v=new A.as(B.f.j(0.1),1,B.D,-1)
h=o.h(0,k)
if(h==null)h=0
k=u.w===k?B.f:B.a2
l.push(new A.C(A_.iG,A.cL(t,A.r(t,A.d(w.b+" "+h,t,t,t,t,t,new A.t(!0,k,t,t,t,t,12.5,B.p,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t),t,t,t),B.h,t,t,new A.u(j,t,new A.bq(v,v,v,v),new A.ay(i,i,i,i),t,t,B.k),t,t,t,t,G.ya,t,t,t),B.G,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new C.cXk(u,w),t,t,t,t,t,t,t,t,t,t,!1,B.aJ),t))}l=A.dF(A.M(l,B.j,t,B.d,B.e,0,t,t),t,B.G,D.fdw,t,B.eh,t,!1,B.F)
if(u.e&&J.bD(u.d))k="Carregando termos em lotes... "+u.cx+" de 5000"
else{k=p.length
j=k===1?"termo":"termos"
j=""+k+" "+j
k=j}k=A.a([new E.da(n,t),new E.da(m,t),new E.da(new A.C(new A.O(q,24,0,0),A.x(A.a([l,B.J,A.d(k,t,t,t,t,t,A.ae(t,t,B.f.j(0.45),t,t,t,t,t,t,t,t,11,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t),B.z],g),B.n,t,B.d,B.e,0,B.i),t),t)],g)
if(u.e&&J.bD(u.d))k.push(new A.ip(new A.O(q,0,q,110),new A.r_(new A.oS(new C.cXl(),4,!0,!0,!0,0,A.x4(),t),t),t))
else if(u.f&&J.bD(u.d))k.push(new E.da(Z.e0G(u.gbmu()),t))
else{n=p.length
if(n===0){n=A.p(28)
m=A.ah(B.f.j(0.1),1)
l=J.bD(u.d)?"Os termos est\xe3o sendo preparados. Volte daqui a pouco.":"Nenhum termo encontrado para essa busca."
k.push(new A.ip(new A.O(q,0,q,110),new E.da(A.r(t,A.x(A.a([D.boW,B.z,A.d(l,t,t,t,t,t,A.ae(t,t,B.f.j(0.6),t,t,t,t,t,t,t,t,14,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),B.I,t,t)],g),B.j,t,B.d,B.e,0,B.i),B.h,t,t,new A.u(B.y,t,m,n,t,t,B.k),t,t,t,t,O.yh,t,t,1/0),t),t))}else{m=u.x
l=n>m
if(l)n=m
m=l?1:0
k.push(new A.ip(new A.O(q,0,q,110),new A.r_(new A.oS(new C.cXm(u,p),n+m,!1,!0,!0,0,A.x4(),t),t),t))}}return A.r(t,E.nN(t,t,t,B.pX,k),B.h,B.L,t,t,t,t,t,t,t,t,t,t)},
axn(){var x=this,w=null,v=A.p(999),u=A.ah(B.f.j(0.15),1),t=A.r(w,N.v8,B.h,w,w,D.aJ2,w,40,w,D.b2k,w,w,w,40),s=x.gOS(),r=x.as?"Ouvindo...":"Ex.: usucapi\xe3o, habeas corpus, dolo",q=y.p
r=A.a([t,A.Z(A.cT(w,B.t,!1,w,!0,B.v,w,A.cX(),s,w,w,w,w,w,2,A.eb(w,B.lU,w,B.dP,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,A.ae(w,w,B.f.j(0.65),w,w,w,w,w,w,w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),r,w,w,w,w,w,w,w,w,w,w,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w),B.G,!0,w,w,!0,w,!1,w,B.aI,w,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,new C.cXa(x),w,w,w,!1,w,w,!1,w,!0,w,B.ak,w,w,w,w,w,w,w,w,w,w,w,B.kX,!0,B.ag,w,B.aP,w,w,w,w),1)],q)
if(x.gaxa().length!==0)r.push(A.b5(w,w,w,w,D.bwY,w,w,new C.cXb(x),w,w,w,"Limpar busca",w))
v=A.a([A.Z(A.r(w,A.M(r,B.j,w,B.d,B.e,0,w,w),B.h,w,w,new A.u(B.C,w,u,v,w,w,B.k),w,54,w,w,w,w,w,w),1)],q)
if(x.as)B.c.v(v,A.a([B.O,D.d4o],q))
v.push(B.O)
u=x.as
t=u?B.cV:B.bj
v.push(A.cL(w,A.r(w,A.al(u?P.a1X:A2.oZ,B.f,w,w,w,22),B.h,w,w,new A.u(t,w,w,w,w,w,B.af),w,54,w,w,w,w,w,54),B.G,!1,D.fa_,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,x.gbbF(),w,w,w,w,w,w,w,w,w,w,!1,B.aJ))
return A.M(v,B.j,w,B.d,B.e,0,w,w)}}
C.M3.prototype={
A(d){var x=null,w=B.bj.j(0.14),v=A.p(999),u=A.ah(B.bj.j(0.28),1)
return A.r(x,A.d(this.c,x,x,x,x,x,D.auU,x,x,x),B.h,x,x,new A.u(w,x,u,v,x,x,B.k),x,x,x,x,B.nv,x,x,x)}}
C.aVo.prototype={
A(d){var x=null
return A.x(A.a([A.d("Buscar termo",x,x,x,x,x,A.ae(x,x,B.f.j(0.95),x,x,x,x,x,x,x,x,16,x,x,B.p,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),B.aF,A.d("Digite a palavra ou fale, a gente explica sem juridiqu\xeas",x,x,x,x,x,A.ae(x,x,B.f.j(0.5),x,x,x,x,x,x,x,x,12.5,x,x,x,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],y.p),B.n,x,B.d,B.e,0,B.i)}}
C.a12.prototype={
A(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=J.bG(m.d,new C.cep(m))
k=A.kB(k,6,k.$ti.i("J.E"))
x=A.G(k,A.N(k).i("J.E"))
k=A.ac(d,B.T,y.w).w
w=m.c
v=y.p
u=A.r(l,A.M(A.a([A.Z(A.x(A.a([D.ecP,B.ah,A.d(w.b,l,l,l,l,l,M.auY,l,l,l)],v),B.n,l,B.d,B.e,0,B.i),1),A.b5(l,l,l,l,D.bvn,l,l,new C.ceq(m,d),l,l,l,"Copiar termo",l),A.b5(l,l,l,l,Y.eb,l,l,new C.cer(d),l,l,l,"Fechar",l)],v),B.j,l,B.d,B.e,0,l,l),B.h,l,l,D.aIe,l,l,l,l,D.b54,l,l,1/0)
t=A.a([new C.M3(C.dMM(w.e),l)],v)
if(w.f)t.push(D.azM)
s=w.x.length!==0
if(s)t.push(D.fmu)
t=A.a([A.cv(B.az,t,B.aM,l,6,6)],v)
r=w.r
if(r.length!==0)B.c.v(t,A.a([B.a7,A.d("Tradu\xe7\xe3o: "+r,l,l,l,l,l,A.ae(l,l,B.f.j(0.82),l,l,l,l,l,l,l,l,15,B.bA,l,l,l,l,!0,l,l,l,l,l,l,l,l),l,l,l)],v))
t.push(B.J)
if(s)t.push(new C.aOi(w,l))
else t.push(D.eca)
t.push(B.bq)
t.push(D.ef4)
t.push(B.X)
t.push(A.d(w.c,l,l,l,l,l,A.ae(l,l,B.f.j(0.9),l,l,l,l,l,l,l,l,16,l,l,l,l,1.65,!0,l,l,l,l,l,l,l,l),l,l,l))
w=w.d
if(w.length!==0){s=B.bj.j(0.1)
r=A.p(18)
q=A.ah(B.bj.j(0.25),1)
B.c.v(t,A.a([I.iU,D.efC,B.X,A.r(l,A.d(w,l,l,l,l,l,A.ae(l,l,B.f.j(0.88),l,l,l,l,l,l,l,l,15,l,l,l,l,1.6,!0,l,l,l,l,l,l,l,l),l,l,l),B.h,l,l,new A.u(s,l,q,r,l,l,B.k),l,l,l,l,B.ek,l,l,l)],v))}if(x.length!==0){w=A.a([],v)
for(s=x.length,p=0;p<x.length;x.length===s||(0,A.I)(x),++p){o=x[p]
r=new A.ap(999,999)
n=new A.as(B.f.j(0.1),1,B.D,-1)
w.push(A.cL(l,A.r(l,A.d(o.b,l,l,l,l,l,B.hV,l,l,l),B.h,l,l,new A.u(B.C,l,new A.bq(n,n,n,n),new A.ay(r,r,r,r),l,l,B.k),l,l,l,l,G.ya,l,l,l),B.G,!1,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new C.ces(m,o),l,l,l,l,l,l,l,l,l,l,!1,B.aJ))}B.c.v(t,A.a([I.iU,D.eiJ,B.z,A.cv(B.az,w,B.aM,l,8,8)],v))}return new C.aSC(new A.aa(l,k.a.b*0.88,A.x(A.a([u,A.Z(A.bo(!0,l,t,l,l,D.b55,l,l,B.B,!1),1)],v),B.j,l,B.d,B.e,0,B.i),l),l)}}
C.aSC.prototype={
A(d){return T.brM(this.c,null)}}
C.aOi.prototype={
A(d){var x=$.cE()
return new A.pA(new C.clJ(this,x,A.ac(d,B.aw,y.w).w.ax),null,x,null)}}
var z=a.updateTypes(["A(k4)","a9<~>()","o(k4,k4)","V<c,@>(k4)","~(nD)","~()","a12(D)","~(k4)","k4(V<c,@>)","L<k4>(c)","L<k4>(L<@>)","c(L<k4>)"])
C.dMN.prototype={
$1(d){return d.a===this.a},
$S:296}
C.dMO.prototype={
$0(){return new A.Y(this.a,"Direito")},
$S:1442}
C.dz1.prototype={
$1(d){return d.b.length!==0},
$S:z+0}
C.dz0.prototype={
$1(d){return d.b.length!==0},
$S:z+0}
C.dyz.prototype={
$1(d){return d.aE()},
$S:z+3}
C.cX2.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new C.cWY(x,d))},
$S:3}
C.cWY.prototype={
$0(){var x,w=this.a
w.as=!0
x=this.b
w.r=x
w.gOS().sd1(0,x)},
$S:0}
C.cX1.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new C.cWZ(x,d))},
$S:3}
C.cWZ.prototype={
$0(){var x,w=this.a
w.as=!1
x=this.b
w.r=x
w.gOS().sd1(0,x)},
$S:0}
C.cX0.prototype={
$1(d){var x=null,w=this.a
if(w.c==null)return
w.l(new C.cX_(w))
w.c.a_(y.q).f.aK(A.cI(x,x,x,x,x,B.v,x,A.d(d,x,x,x,x,x,x,x,x,x),x,B.a9,x,x,x,x,x,x,x,x,x,x))},
$S:3}
C.cX_.prototype={
$0(){return this.a.as=!1},
$S:0}
C.cX3.prototype={
$0(){var x=this.a
return x.as=x.gaeR().b},
$S:0}
C.cX4.prototype={
$0(){return this.a.as=!1},
$S:0}
C.cXn.prototype={
$1(d){return this.a.agK()},
$S:5}
C.cWT.prototype={
$2(d,e){var x=this.a
if(x.c==null)return
if(d===e||B.m.a4(d,1000)===0)x.l(new C.cWS(x,d))},
$S:136}
C.cWS.prototype={
$0(){return this.a.cx=this.b},
$S:0}
C.cWU.prototype={
$0(){var x=this.b,w=this.a
x.azy(w.a)
x.cx=J.aq(w.a)
x.f=x.e=!1},
$S:0}
C.cWV.prototype={
$0(){var x=this.a
x.e=!1
x.f=J.bD(x.d)},
$S:0}
C.cWW.prototype={
$0(){return this.a.e=!1},
$S:0}
C.cWX.prototype={
$0(){return this.b.rF(this.a.a)},
$S:2}
C.cX5.prototype={
$1(d){var x=this.a.h(0,d.y)
return x==null||x.c!==d.c||x.d!==d.d||x.x!==d.x},
$S:z+0}
C.cX6.prototype={
$0(){var x=this.a
x.azy(this.b)
x.e=!1},
$S:0}
C.cX7.prototype={
$0(){var x=this.a
x.e=!1
x.f=!0},
$S:0}
C.cXe.prototype={
$2(d,e){return B.b.ac(d.y,e.y)},
$S:z+2}
C.cXc.prototype={
$1(d){var x
if(!C.eHk(d,this.a.w))return!1
x=this.b
if(x.length===0)return!0
return B.b.k(d.Q,x)},
$S:z+0}
C.cXd.prototype={
$2(d,e){var x,w=this.a,v=w.y.h(0,d.z)
if(v==null)v=0
w=w.y.h(0,e.z)
x=B.m.ac((w==null?0:w)*1000+e.w,v*1000+d.w)
return x!==0?x:B.b.ac(d.y,e.y)},
$S:z+2}
C.cWO.prototype={
$1(d){return d.aP("String","dicionario_juridico_cliques_v1",B.R.bh(this.a.y,null))},
$S:420}
C.cWP.prototype={
$1(d){},
$S:16}
C.cWQ.prototype={
$1(d){},
$S:16}
C.cWR.prototype={
$1(d){var x=this.a
return new C.a12(this.b,x.d,new C.cWN(x),null)},
$S:z+6}
C.cWN.prototype={
$1(d){var x=this.a,w=x.c
w.toString
A.ad(w,!1).aH(null)
x.auG(d)},
$S:z+7}
C.cXj.prototype={
$0(){return A.dy(this.a)},
$S:0}
C.cXk.prototype={
$0(){var x=this.a
return x.l(new C.cXi(x,this.b))},
$S:0}
C.cXi.prototype={
$0(){var x=this.a
x.w=this.b.a
x.x=24},
$S:0}
C.cXl.prototype={
$2(d,e){var x=null
return A.r(x,x,B.h,x,x,new A.u(B.f.j(0.06),x,x,A.p(20),x,x,B.k),x,86,x,B.bk,x,x,x,x)},
$S:128}
C.cXm.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null,p=this.a,o=p.x
if(e>=o)return new A.C(V.Mn,A.fo(A.d("Mostrar mais termos ("+(this.b.length-o)+" restantes)",q,q,q,q,q,q,q,q,q),q,new C.cXg(p),q),q)
x=this.b[e]
o=A.p(20)
w=A.ah(B.f.j(0.08),1)
v=y.p
u=A.a([A.Z(A.d(x.b,q,q,q,q,q,X.dI,q,q,q),1)],v)
t=x.a
if(t.length!==0){s=B.bj.j(0.18)
r=A.p(999)
u.push(A.r(q,A.d(t.toUpperCase(),q,q,q,q,q,D.auU,q,q,q),B.h,q,q,new A.u(s,q,q,r,q,q,B.k),q,q,q,q,B.h4,q,q,q))}u=A.M(u,B.j,q,B.d,B.e,0,q,q)
t=A.d(x.c,q,2,B.w,q,q,A.ae(q,q,B.f.j(0.65),q,q,q,q,q,q,q,q,13.5,q,q,q,q,1.45,!0,q,q,q,q,q,q,q,q),q,q,q)
s=A.a([new C.M3(C.dMM(x.e),q)],v)
if(x.f)s.push(D.azM)
if(x.x.length!==0)s.push(D.fmt)
return new A.dM(A.cL(q,A.r(q,A.x(A.a([u,B.ah,t,B.X,A.cv(B.az,s,B.aM,q,6,6)],v),B.n,q,B.d,B.e,0,B.i),B.h,q,q,new A.u(B.y,q,w,o,q,q,B.k),q,q,q,B.bk,B.ek,q,q,1/0),B.G,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new C.cXh(p,x),q,q,q,q,q,q,q,q,q,q,!1,B.aJ),q)},
$S:281}
C.cXg.prototype={
$0(){var x=this.a
return x.l(new C.cXf(x))},
$S:0}
C.cXf.prototype={
$0(){return this.a.x+=24},
$S:0}
C.cXh.prototype={
$0(){return this.a.auG(this.b)},
$S:0}
C.cXa.prototype={
$1(d){var x=this.a
return x.l(new C.cX9(x,d))},
$S:3}
C.cX9.prototype={
$0(){var x=this.a
x.r=this.b
x.x=24},
$S:0}
C.cXb.prototype={
$0(){var x=this.a
return x.l(new C.cX8(x))},
$S:0}
C.cX8.prototype={
$0(){var x=this.a
x.r=""
x.gOS().cb(0,B.bG)},
$S:0}
C.cep.prototype={
$1(d){var x=this.a.c
if(d.b!==x.b)if(d.e!==x.e)x=x.f&&d.f
else x=!0
else x=!1
return x},
$S:z+0}
C.ceq.prototype={
$0(){var x=0,w=A.l(y.H),v=this,u
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:u=v.a.c
x=2
return A.b(A.nK(new A.mt(u.b+"\n\n"+u.c)),$async$$0)
case 2:u=v.b
if(u.e!=null)u.a_(y.q).f.aK(D.dPA)
return A.j(null,w)}})
return A.k($async$$0,w)},
$S:2}
C.cer.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.ces.prototype={
$0(){return this.a.e.$1(this.b)},
$S:0}
C.clJ.prototype={
$2(d,e){var x,w,v=null,u=this.b,t=u.gf0()
t=t==null?v:t.a
x=this.a
w=this.c?B.a_:B.h2
u=t==="dicionario:"+x.c.z?D.d4L:new A.aa(1/0,56,U.d_(A3.jk,D.f9R,D.eiV,new C.clH(x,u),A.bN(v,v,v,v,v,v,v,B.A0,v,v,v,v,v,v)),D.fe5)
return new A.ho(u,w,v,B.aA,B.hL,new C.clI(),A.jD(),v)},
$S:423}
C.clI.prototype={
$2(d,e){var x=y.Y
return new A.e7(e,!1,A.oP(B.x,d,null,new A.b1(e,new A.aZ(0.96,1,x),x.i("b1<bu.T>"))),null)},
$S:83}
C.clH.prototype={
$0(){var x=null,w=this.a.c
return this.b.kl(A.a([A4.oq(x,x,x,B.bj,A5.f_,x,x,!1,x,x,L.lr,"dicionario:"+w.z,!1,!0,x,w.c,x,"Dicion\xe1rio Jur\xeddico, "+C.dMM(w.e),B.en,w.b,B.eF,x,w.x)],y.I))},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"ecr","ey9",8)
x(C,"ecs","eEV",9)
x(C,"eMu","eEU",10)
x(C,"eMt","eEt",11)
var u
w(u=C.amo.prototype,"gbbF","YJ",1)
v(u,"gad5","bc9",4)
w(u,"gbxz","agK",5)
w(u,"gbmu","BL",1)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.k4,A.Q)
w(A.bY,[C.dMN,C.dz1,C.dz0,C.dyz,C.cX2,C.cX1,C.cX0,C.cXn,C.cX5,C.cXc,C.cWO,C.cWP,C.cWQ,C.cWR,C.cWN,C.cXa,C.cep])
w(A.ck,[C.dMO,C.cWY,C.cWZ,C.cX_,C.cX3,C.cX4,C.cWS,C.cWU,C.cWV,C.cWW,C.cWX,C.cX6,C.cX7,C.cXj,C.cXk,C.cXi,C.cXg,C.cXf,C.cXh,C.cX9,C.cXb,C.cX8,C.ceq,C.cer,C.ces,C.clH])
x(C.yH,A.X)
x(C.amo,A.a7)
w(A.cK,[C.cWT,C.cXe,C.cXd,C.cXl,C.cXm,C.clJ,C.clI])
w(A.a_,[C.M3,C.aVo,C.a12,C.aSC,C.aOi])})()
A.bF(b.typeUniverse,JSON.parse('{"a12":{"a_":[],"m":[]},"yH":{"X":[],"m":[]},"amo":{"a7":["yH"]},"M3":{"a_":[],"m":[]},"aVo":{"a_":[],"m":[]},"aSC":{"a_":[],"m":[]},"aOi":{"a_":[],"m":[]}}'))
var y=(function rtii(){var x=A.K
return{t:x("J<k4>"),I:x("q<j0>"),P:x("q<k4>"),p:x("q<m>"),y:x("L<k4>"),j:x("L<@>"),a:x("V<c,@>"),w:x("d5"),c:x("bH"),N:x("c"),b:x("k4"),Y:x("aZ<U>"),O:x("z<c>"),q:x("fl"),v:x("A"),z:x("@"),S:x("o"),X:x("Q?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aTr=new A.F(1,0.043137254901960784,0.10588235294117647,0.22745098039215686,B.q)
D.a8o=x([B.ql,B.bj,D.aTr],A.K("q<F>"))
D.bXB=new A.aY(B.a8,B.aD,B.Q,D.a8o,null,null)
D.aIe=new A.u(null,null,null,B.jD,null,D.bXB,B.k)
D.bYx=new A.aY(B.aN,B.b2,B.Q,D.a8o,B.dF,null)
D.aIW=new A.u(null,null,null,B.f3,null,D.bYx,B.k)
D.aJ2=new A.u(B.bj,null,null,null,null,null,B.af)
D.b2k=new A.O(10,0,0,0)
D.b54=new A.O(24,22,24,22)
D.b55=new A.O(24,22,24,40)
D.azP=new C.aVo(null)
D.b72=new A.aO(1,B.P,D.azP,null)
D.boW=new A.a4(B.aK,44,F.cT,null,null,null)
D.bta=new A.a4(B.aK,30,K.Cd,null,null,null)
D.bvn=new A.a4(W.a1O,null,B.f,null,null,null)
D.bwY=new A.a4(B.cN,18,B.b6,null,null,null)
D.dxu=new A.Y("em-alta","Em alta")
D.dxX=new A.Y("latim","Latim")
D.dwW=new A.Y("constitucional","Constitucional")
D.dwU=new A.Y("civil","Civil")
D.dyv=new A.Y("penal","Penal")
D.dws=new A.Y("processual-civil","Processual Civil")
D.dum=new A.Y("processual-penal","Processual Penal")
D.dz5=new A.Y("trabalhista","Trabalhista")
D.dy5=new A.Y("tributario","Tribut\xe1rio")
D.dwv=new A.Y("administrativo","Administrativo")
D.dxf=new A.Y("empresarial","Empresarial")
D.dwX=new A.Y("consumidor","Consumidor")
D.dww=new A.Y("ambiental","Ambiental")
D.dvn=new A.Y("previdenciario","Previdenci\xe1rio")
D.dxe=new A.Y("eleitoral","Eleitoral")
D.dxF=new A.Y("internacional","Internacional")
D.dx4=new A.Y("digital","Digital")
D.EU=x([D.dxu,S.S1,D.dxX,D.dwW,D.dwU,D.dyv,D.dws,D.dum,D.dz5,D.dy5,D.dwv,D.dxf,D.dwX,D.dww,D.dvn,D.dxe,D.dxF,D.dx4],A.K("q<+(c,c)>"))
D.ck5=x(["assets/dicionario/termos-01.json","assets/dicionario/termos-02.json","assets/dicionario/termos-03.json","assets/dicionario/termos-04.json","assets/dicionario/termos-05.json","assets/dicionario/termos-06.json","assets/dicionario/termos-07.json","assets/dicionario/termos-08.json","assets/dicionario/termos-09.json","assets/dicionario/termos-10.json","assets/dicionario/termos-11.json","assets/dicionario/termos-12.json","assets/dicionario/termos-13.json","assets/dicionario/termos-14.json","assets/dicionario/termos-15.json","assets/dicionario/termos-16.json","assets/dicionario/termos-17.json","assets/dicionario/termos-18.json","assets/dicionario/termos-19.json","assets/dicionario/termos-20.json"],A.K("q<c>"))
D.ctl=x([],y.P)
D.d4o=new A1.DO(A6.cp,"Ouvindo no Dicion\xe1rio",null)
D.f7k=new A.z("dicionario-player-termo",y.O)
D.d4L=new A.a9s(null,null,null,null,!0,0,D.f7k)
D.aLd=new A.pg(!1,!1,B.bj,!0,90,!0,!0,null)
D.drH=new A.e0(0,0,0,0,null,null,D.aLd,null)
D.d5M={constitucional:0,civil:1,penal:2,"processual-civil":3,"processual-penal":4,trabalhista:5,tributario:6,administrativo:7,empresarial:8,consumidor:9,ambiental:10,previdenciario:11,eleitoral:12,internacional:13,digital:14}
D.dKn=new A.c5(D.d5M,15,A.K("c5<c>"))
D.eb3=new A.E("Copiado",null,null,null,null,null,null,null,null,null,null)
D.dPA=new A.eg(D.eb3,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.auU=new A.t(!0,F.cT,null,null,null,null,11,B.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eca=new A.E("Narra\xe7\xe3o deste termo em produ\xe7\xe3o.",null,Q.mO,null,null,null,null,null,null,null,null)
D.dUw=new A.t(!0,K.Cd,null,null,null,null,10,B.Y,null,2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ecP=new A.E("DICION\xc1RIO JUR\xcdDICO",null,D.dUw,null,null,null,null,null,null,null,null)
D.TW=new A.t(!0,F.cT,null,null,null,null,13,B.Y,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ef4=new A.E("Defini\xe7\xe3o",null,D.TW,null,null,null,null,null,null,null,null)
D.efC=new A.E("Exemplo pr\xe1tico",null,D.TW,null,null,null,null,null,null,null,null)
D.eiJ=new A.E("Termos relacionados",null,D.TW,null,null,null,null,null,null,null,null)
D.eiV=new A.E("Ouvir termo",null,null,null,null,null,null,null,null,null,null)
D.f9R=new A.z("dicionario-ouvir-termo",y.O)
D.fa_=new A.z("dicionario-busca-voz",y.O)
D.fdw=new A.z("dicionario-alternancia-infinita",y.O)
D.fe5=new A.z("dicionario-botao-ouvir",y.O)
D.azM=new C.M3("Latim",null)
D.fmt=new C.M3("Com narra\xe7\xe3o",null)
D.fmu=new C.M3("Narra\xe7\xe3o Placid Sandbar",null)})();(function staticFields(){$.e8O=null
$.dU5=null})()};
(a=>{a["sr7Su40h+155qGZHFrRtUJzwXzg="]=a.current})($__dart_deferred_initializers__);