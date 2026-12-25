((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
epS(d,e,f,g){var x=e.i("@<0>").cp(f).cp(g),w=new B.aT($.b9,x.i("aT<+(1,2,3)>")),v=new B.tk(d.a,e.i("tk<0>")),u=new B.tk(d.b,f.i("tk<0>")),t=new B.tk(d.c,g.i("tk<0>"))
B.e6v(B.a([v,u,t],y.a),new A.bge(new B.v4(w,x.i("v4<+(1,2,3)>")),v,u,t))
return w},
bge:function bge(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Y9:function Y9(d,e,f){this.c=d
this.d=e
this.a=f},
ajj:function ajj(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
cuo:function cuo(){},
qd(d){var x=d==null?null:C.b.q(J.a3(d))
return x==null?"":x},
dVK(d){var x
if(typeof d=="number")x=C.l.a8(d)
else{x=B.b7(A.qd(d),null)
if(x==null)x=0}return x},
a3v(d){var x={}
x.a=d.toLowerCase()
F.mz.aV(0,new A.dKR(x))
return C.b.q(x.a)},
elt(d){var x=A.qd(d),w=B.T("\\s+",!0,!1,!1,!1),v=B.a6(x,w," ")
x=v.length
if(x===0)return""
if(C.c.aO(D.cFv,C.b.gdM(A.a3v(v))))return""
return x>900?C.b.q(C.b.Z(v,0,897))+"...":v},
elu(d,e,f){var x,w,v,u,t,s=C.b.q(f)
for(x=0;x<4;++x){w=C.b.cl(s,D.cDy[x])
if(w>12){v=C.b.q(C.b.Z(s,0,w))
s=v
break}}u=B.T("[.!?]+$",!0,!1,!1,!1)
s=B.a6(s,u,"")
if(s.length===0)s="o tema desta aula"
t=C.b.q(d)
if(t.length===0)t="Direito"
return(e==="iniciante"?"Nesta aula introdut\xf3ria de "+t+", voc\xea estuda "+s+" em linguagem direta, sem pressupor base anterior.":"Nesta aula de "+t+", voc\xea estuda "+s+" com foco no que precisa ser compreendido e aplicado.")+" O conte\xfado organiza o conceito, os elementos essenciais e a aplica\xe7\xe3o pr\xe1tica do tema, para revisar com seguran\xe7a e ligar a teoria aos casos e \xe0s quest\xf5es."},
b3h(d,e){var x,w,v,u,t,s,r,q,p="catalogo",o=A.qd(e.h(0,"video_id")),n=A.qd(e.h(0,"thumb")).length!==0?A.qd(e.h(0,"thumb")):A.qd(e.h(0,"thumbnail"))
if(n.length===0&&o.length!==0)n="https://i.ytimg.com/vi/"+o+"/hqdefault.jpg"
x=A.qd(e.h(0,p)).length===0?d:A.qd(e.h(0,p))
w=A.qd(e.h(0,"id")).length===0?o:A.qd(e.h(0,"id"))
v=A.qd(e.h(0,"titulo"))
u=A.qd(e.h(0,"area")).length===0?"Fundamentos do Direito":A.qd(e.h(0,"area"))
t=e.h(0,"ordem")
t=A.dVK(t==null?e.h(0,"numero"):t)
s=e.h(0,"duracao_segundos")
s=A.dVK(s==null?e.h(0,"duracao_seg"):s)
r=A.qd(e.h(0,"canal"))
q=C.b.q(A.elt(e.h(0,"sobre_aula")))
if(q.length===0)q=A.elu(u,x,v)
return new A.ms(x,w,o,v,u,n,r,q,A.a3v(v+" "+u+" "+r),t,s)},
dKR:function dKR(d){this.a=d},
oi:function oi(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.d=f
_.e=g
_.f=h
_.r=i},
ms:function ms(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
_.z=n},
b3i:function b3i(d){this.a=d},
b3j:function b3j(){},
eas(d){var x,w,v=B.a([],y.s)
for(x=d.length,w=0;w<x;++w)v.push(d[w].n(0))
return v},
aE1(d){var x=0,w=B.l(y.H)
var $async$aE1=B.h(function(e,f){if(e===1)return B.i(f,w)
for(;;)switch(x){case 0:x=2
return B.b(C.fh.eh("SystemChrome.setPreferredOrientations",A.eas(d),y.H),$async$aE1)
case 2:return B.j(null,w)}})
return B.k($async$aE1,w)},
ad4(d){var x=0,w=B.l(y.H),v
var $async$ad4=B.h(function(e,f){if(e===1)return B.i(f,w)
for(;;)switch(x){case 0:v=y.H
x=d!==D.dQX?2:4
break
case 2:x=5
return B.b(C.fh.eh("SystemChrome.setEnabledSystemUIMode",d.R(),v),$async$ad4)
case 5:x=3
break
case 4:null.toString
x=6
return B.b(C.fh.eh("SystemChrome.setEnabledSystemUIOverlays",A.eas(null),v),$async$ad4)
case 6:case 3:return B.j(null,w)}})
return B.k($async$ad4,w)},
ad8:function ad8(d,e){this.a=d
this.b=e},
aFB:function aFB(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.w=_.r=_.f=null
_.x=i
_.y=j
_.z=k
_.Q=l
_.as=m
_.at=n
_.ax=o
_.ay=$
_.CW=null
_.cy=_.cx=!1
_.db=null
_.dx=!1
_.fx=0
_.id=_.go=!1
_.k1=null},
afE:function afE(){},
bvn:function bvn(d,e){this.a=d
this.b=e},
bwa:function bwa(d,e){this.a=d
this.b=e},
bU7:function bU7(d,e){this.b=d
this.x=e},
aev:function aev(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aey:function aey(d,e){this.a=d
this.b=e},
Lp:function Lp(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
_.z=n},
aex:function aex(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
ao2:function ao2(d,e){var _=this
_.d=null
_.e=d
_.f=!1
_.r=null
_.j1$=e
_.c=_.a=null},
dwE:function dwE(d,e){this.a=d
this.b=e},
dwF:function dwF(d){this.a=d},
apB:function apB(){},
az3:function az3(d,e){this.a=d
this.b=e
this.c=null},
az4:function az4(d,e,f){this.f=d
this.b=e
this.a=f},
aFz:function aFz(d,e,f){this.f=d
this.b=e
this.a=f},
aw5:function aw5(d,e,f,g){var _=this
_.w=d
_.x=e
_.y=!1
_.a=f
_.Y$=0
_.a1$=g
_.b_$=_.bb$=0},
aew:function aew(d,e){this.c=d
this.a=e},
ao1:function ao1(d,e,f,g){var _=this
_.e=_.d=$
_.f=d
_.r=e
_.x=_.w=null
_.y=f
_.z=null
_.j1$=g
_.c=_.a=null},
dwG:function dwG(d){this.a=d},
apC:function apC(){},
oK:function oK(d){this.a=d},
bg5:function bg5(d,e){this.a=d
this.b=e},
bU5:function bU5(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.f=g
_.w=h
_.y=i
_.z=j}},D,E,F
J=c[1]
B=c[0]
C=c[2]
A=a.updateHolder(c[113],A)
D=c[903]
E=c[236]
F=c[381]
A.Y9.prototype={
K(){return new A.ajj()},
gaq(){return this.d}}
A.ajj.prototype={
a2(){var x,w,v,u,t,s=null
this.a7()
x=this.a.c
w=$.b9
v=y.G
u=y.Y
t=new A.aFB(D.ffk,s,s,s,x,new B.eV(s,s,y.t),new B.eV(s,s,y.v),new B.eV(s,s,y.n),new B.bC(new B.aT(w,v),u),new B.bC(new B.aT(w,v),u),B.a([],y.b),B.a([],y.r))
t.f=x
t.cy=!0
this.d=t
B.JB("youtube_interno",s)},
a0G(){var x=0,w=B.l(y.H),v=this,u
var $async$a0G=B.h(function(d,e){if(d===1)return B.i(e,w)
for(;;)switch(x){case 0:u=!v.e
v.e=u
x=2
return B.b(A.aE1(u?D.c0J:D.a7_),$async$a0G)
case 2:if(v.c!=null)v.l(new A.cuo())
return B.j(null,w)}})
return B.k($async$a0G,w)},
p(){A.aE1(D.a7_)
var x=this.d
if(x!=null)x.aI(0)
this.a5()},
A(d){var x,w,v,u=null,t=this.d
t.toString
x=C.C.j(0.62)
w=this.e
v=w?"Voltar a tela em p\xe9":"Girar a tela"
return new B.aN(C.V,u,C.a_,C.v,B.a([new A.aew(t,u),B.bf(10,B.aX(!1,C.H,!0,u,B.b5(u,u,u,u,B.al(w?D.boz:D.boA,C.f,u,u,u,u),u,D.f6o,this.gbrV(),u,u,u,v,u),C.h,x,0,u,u,C.b1,u,u,C.R),u,u,u,10,u,u)],y.p),D.f7I)}}
A.oi.prototype={
gaq(){return this.b}}
A.ms.prototype={
gvY(){return C.c.eB(D.pb,new A.b3i(this),new A.b3j())},
gfn(){var x,w,v,u=this.z
if(u<=0)return""
x=C.m.ah(u,3600)
w=C.m.ah(C.m.a4(u,3600),60)
v=C.m.a4(u,60)
return x>0?""+x+":"+C.b.aN(C.m.n(w),2,"0")+":"+C.b.aN(C.m.n(v),2,"0"):""+w+":"+C.b.aN(C.m.n(v),2,"0")},
gaq(){return this.d}}
A.ad8.prototype={
R(){return"SystemUiMode."+this.b}}
A.aFB.prototype={
gmg(){var x=this.ay
return x===$?this.ay=new A.Lp(!1,C.H1,1,null,C.UO,null,!1,!1,!1,100,D.ffj):x},
bnW(){var x=this
if(x.go||x.cx)return
x.go=!0
x.a_n()},
a_n(){var x=0,w=B.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$a_n=B.h(function(d,a0){if(d===1){t.push(a0)
x=u}for(;;)switch(x){case 0:u=4
o=$.e5R
if(o==null)o=B.aF(B.bM("youtube_player has no implementation for this platform. Supported: Android, iOS, macOS, web, Windows, Linux."))
n=s.a
m=s.gaDt()
l=B.N(m).i("bp<2>")
B.ck(new B.bp(m,l),l.i("J.E"))
l=s.f
m=s.id
k=s.k1
j=y.N
i=y.K
h=B.H(j,i)
h.m(0,"autoplay",0)
h.m(0,"mute",0)
h.m(0,"cc_lang_pref",n.b)
h.m(0,"cc_load_policy",1)
h.m(0,"color","white")
g=!m
h.m(0,"controls",g?1:0)
h.m(0,"disablekb",m?1:0)
h.m(0,"fs",g?1:0)
h.m(0,"hl",n.x)
h.m(0,"iv_load_policy",1)
h.m(0,"loop",0)
h.m(0,"playsinline",1)
h.m(0,"rel",1)
n=B.c9(h,j,i)
m=m?"none":"initial"
x=7
return B.b(o.a6b(new A.bU5(n,l,"https://www.youtube-nocookie.com",k,!1,m,B.cy(0,0,100,0,0))),$async$a_n)
case 7:r=a0
if(s.cx){r.p()
x=1
break}s.CW=r
o=s.gaDt().a!==0
if(o)s.bT4(r)
o=s.at
n=r.at
o.push(new B.e3(n,B.N(n).i("e3<1>")).cP(s.gbDu()))
o.push(B.aJw(null,y.D))
n=r.ax
o.push(new B.e3(n,B.N(n).i("e3<1>")).cP(s.gbDG()))
s.as.cL(0,r)
u=2
x=6
break
case 4:u=3
e=t.pop()
q=B.a1(e)
p=new B.aFA(B.n(q))
s.rP(s.gmg().aPr(p))
x=6
break
case 3:x=2
break
case 6:case 1:return B.j(v,w)
case 2:return B.i(t.at(-1),w)}})
return B.k($async$a_n,w)},
rP(d){var x=this
if(x.cx||d.u(0,x.gmg()))return
x.ay=d
x.x.E(0,d)},
bDv(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null
A:{if(a0 instanceof B.aaV){e.rP(e.gmg().bXT(!0))
x=e.Q
if((x.a.a&30)===0){w=e.CW
w.toString
for(v=e.ax,u=v.length,t=0;t<v.length;v.length===u||(0,B.I)(v),++t){s=v[t]
w.$2(s.a,s.b)}C.c.a6(v)
x.cL(0,w)}break A}x=a0 instanceof B.acR
r=d
q=d
p=d
if(x){o=a0.a
r=a0.b
q=a0.c
p=a0.d}else o=d
if(x){n=e.gmg().z
if(r!=null){x=r.a.length!==0
m=r}else{m=d
x=!1}if(x){x=m.a
w=m.b
n=n.bYP(m.c,w,x)}if(q!=null){x=q>0
l=q}else{l=d
x=!1}if(x){e.fx=l
n=n.aPn(B.cy(0,C.l.ac(l*1e6),0,0,0))}k=o===C.RA||o===C.RC
x=e.gmg()
if(p==null)w=k?1:d
else w=p
v=o===C.vW
u=v?C.UO:d
e.rP(x.bZf(u,v?!1:d,n,w,o))
break A}x=a0 instanceof B.aav
j=x?a0.a:d
if(x){e.rP(e.gmg().bY8(j))
break A}x=a0 instanceof B.aau
i=x?a0.a:d
if(x){e.rP(e.gmg().bY7(i))
break A}h=a0 instanceof B.a7a
if(h)g=a0.a
else g=d
if(h){e.rP(e.gmg().bXq(g))
break A}if(a0 instanceof B.a4S){e.rP(e.gmg().bXG(!0))
break A}if(a0 instanceof B.a4y){e.z.E(0,d)
break A}h=a0 instanceof B.a8X
if(h)g=a0.a
else g=d
if(h){e.rP(e.gmg().aPr(g))
break A}if(a0 instanceof B.adE){x=e.y
if(x.d!=null)x.E(0,new A.aey(B.cy(0,C.l.ac(a0.a*1e6),0,0,0),a0.b))
x=a0.c
f=x>0&&x!==e.fx
if(!f&&a0.e===e.gmg().x&&a0.d===e.gmg().y)return
n=e.gmg().z
if(f){e.fx=x
n=n.aPn(B.cy(0,C.l.ac(x*1e6),0,0,0))}e.rP(e.gmg().bZ_(a0.e,n,a0.d))}}},
gaDt(){var x,w,v=this.db
if(v==null){v=y.E
x=B.G(D.cfZ,v)
C.c.v(x,D.dLj)
x=x.length
w=0
for(;w<x;++w);v=this.db=B.H(y.N,v)}return v},
bT4(d){var x=this.dx
if(x)return
this.dx=!0
B.GM().$1("youtube_player: hiding or intercepting player UI elements is not supported on this platform (web); ignoring.")},
bDH(d){this.rP(this.gmg().bXK(d))},
bLh(d,e){var x,w=this
if(w.cx)return
if((w.Q.a.a&30)!==0){x=w.CW
if(x!=null)x.$2(d,e)}else w.ax.push(new B.X(d,e))},
aIS(d){return this.bLh(d,C.kI)},
Rr(d){var x=C.kI
return this.bI7(d)},
bI7(d){var x=0,w=B.l(y.X),v,u=2,t=[],s=this,r,q,p,o,n
var $async$Rr=B.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:o=C.kI
if(s.cx){v=null
x=1
break}u=4
x=7
return B.b(s.Q.a,$async$Rr)
case 7:r=f
x=8
return B.b(J.ekJ(r,d,o),$async$Rr)
case 8:q=f
v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
q=B.a1(n)
if(q instanceof A.afE){v=null
x=1
break}else if(q instanceof B.iQ){v=null
x=1
break}else if(q instanceof B.yV){v=null
x=1
break}else throw n
x=6
break
case 3:x=2
break
case 6:case 1:return B.j(v,w)
case 2:return B.i(t.at(-1),w)}})
return B.k($async$Rr,w)},
b0M(){var x,w=this
if(!w.cy||w.cx)return
w.cy=!1
x=$.bU6
if(x!=null&&x!==w&&!x.cx)x.aIS(D.dry)
$.bU6=w
w.aIS(D.drx)},
a6R(){var x=0,w=B.l(y.x),v,u=this,t
var $async$a6R=B.h(function(d,e){if(d===1)return B.i(e,w)
for(;;)switch(x){case 0:t=J
x=3
return B.b(u.Rr(C.Rz),$async$a6R)
case 3:v=t.A(e,!0)
x=1
break
case 1:return B.j(v,w)}})
return B.k($async$a6R,w)},
aI(d){var x,w,v,u=this
if(u.cx)return
u.cx=!0
C.c.a6(u.ax)
if($.bU6===u)$.bU6=null
x=u.Q
w=x.a
if((w.a&30)===0){B.Oo(w,y.y)
x.i8(D.X2)}x=u.as
w=x.a
if((w.a&30)===0){B.Oo(w,y.y)
x.i8(D.X2)}for(x=u.at,w=x.length,v=0;v<x.length;x.length===w||(0,B.I)(x),++v)x[v].T(0)
x=u.CW
if(x!=null)x.p()
x=y.B
A.epS(new B.aG(u.x.aI(0),u.y.aI(0),u.z.aI(0)),x,x,x)}}
A.afE.prototype={$ibv:1}
A.bvn.prototype={
R(){return"PointerEvents."+this.b}}
A.bwa.prototype={
R(){return"ProgressBarColor."+this.b}}
A.bU7.prototype={}
A.aev.prototype={
aPJ(d,e,f,g){var x=this,w=g==null?x.a:g,v=f==null?x.b:f,u=d==null?x.c:d
return new A.aev(w,v,u,e==null?x.d:e)},
bYP(d,e,f){return this.aPJ(d,null,e,f)},
aPn(d){return this.aPJ(null,d,null,null)},
u(d,e){var x,w=this
if(e==null)return!1
x=!1
if(e instanceof A.aev)if(e.a===w.a)if(e.b===w.b)if(e.c===w.c)x=e.d.a===w.d.a
return x},
gG(d){var x=this
return B.aP(x.a,x.b,x.c,x.d,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)},
n(d){var x=this
return"YoutubeMetaData("+x.a+', "'+x.b+'" by '+x.c+", "+C.m.ah(x.d.a,1e6)+"s)"}}
A.aey.prototype={
u(d,e){var x
if(e==null)return!1
if(e instanceof A.aey){x=e.a
x=x.a===this.a.a&&e.b===this.b}else x=!1
return x},
gG(d){return B.aP(this.a,this.b,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)}}
A.Lp.prototype={
w3(d,e,f,g,h,i,j,k,l,m,a0){var x=this,w=f==null?x.a:f,v=m==null?x.b:m,u=l==null?x.c:l,t=k==null?x.d:k,s=d==null?x.e:d,r=i==null?x.f:i,q=e==null?x.r:e,p=h==null?x.w:h,o=g==null?x.x:g,n=a0==null?x.y:a0
return new A.Lp(w,v,u,t,s,r,q,p,o,n,j==null?x.z:j)},
aPr(d){var x=null
return this.w3(x,x,x,x,x,d,x,x,x,x,x)},
bXK(d){var x=null
return this.w3(x,x,d,x,x,x,x,x,x,x,x)},
bXT(d){var x=null
return this.w3(x,x,x,x,d,x,x,x,x,x,x)},
bZf(d,e,f,g,h){var x=null
return this.w3(d,e,x,x,x,x,f,x,g,h,x)},
bY8(d){var x=null
return this.w3(x,x,x,x,x,x,x,x,d,x,x)},
bY7(d){var x=null
return this.w3(x,x,x,x,x,x,x,d,x,x,x)},
bXq(d){var x=null
return this.w3(d,x,x,x,x,x,x,x,x,x,x)},
bXG(d){var x=null
return this.w3(x,d,x,x,x,x,x,x,x,x,x)},
bZ_(d,e,f){var x=null
return this.w3(x,x,x,d,x,x,e,x,x,x,f)},
u(d,e){var x=this
if(e==null)return!1
return e instanceof A.Lp&&e.a===x.a&&e.b===x.b&&e.c===x.c&&e.d==x.d&&e.e===x.e&&e.f==x.f&&e.r===x.r&&e.w===x.w&&e.x===x.x&&e.y===x.y&&e.z.u(0,x.z)},
gG(d){var x=this
return B.aP(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,x.x,x.y,x.z,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)},
n(d){var x=this
return"YoutubePlayerValue("+x.b.n(0)+", rate: "+B.n(x.c)+", fullscreen: "+x.a+", muted: "+x.x+", volume: "+x.y+", error: "+x.e.n(0)+", "+x.z.n(0)+")"}}
A.aex.prototype={
K(){return new A.ao2(B.a([],y.F),null)}}
A.ao2.prototype={
gx4(){this.a.toString
return!1},
a2(){this.b6L()
this.SG(this.a.c)},
b2(d){var x,w,v,u=this
u.be(d)
x=d.c
w=u.a.c
if(x!==w){u.d=null
u.SG(w)}w=u.a
v=w.c
if(x!==v){u.aEV()
u.ajq()}else if(!d.f.u(0,w.f)){x=u.d
if(x!=null){w=u.a.f
x=x.e
x===$&&B.f()
x.style.backgroundColor=B.e7O(w)}}u.a.toString},
SG(d){return this.bds(d)},
bds(d){var x=0,w=B.l(y.H),v,u=this,t,s
var $async$SG=B.h(function(e,f){if(e===1)return B.i(f,w)
for(;;)switch(x){case 0:s=u.a
s.toString
d.id=!1
d.k1=s.f
d.bnW()
x=3
return B.b(d.as.a,$async$SG)
case 3:t=f
if(u.c==null||d!==u.a.c){x=1
break}u.l(new A.dwE(u,t))
case 1:return B.j(v,w)}})
return B.k($async$SG,w)},
b6(){this.bL()
this.aEV()
this.ajq()},
a3R(){var x,w,v,u,t=this
for(x=t.e,w=x.length,v=t.gajp(),u=0;u<x.length;x.length===w||(0,B.I)(x),++u)x[u].W(0,v)
C.c.a6(x)
x=t.r
if(x!=null)x.T(0)
t.r=null},
aEV(){var x,w,v,u,t=this
t.a3R()
x=t.a.c.cy
if(!x)return
x=t.c
x.toString
w=B.nk(x,null)
for(x=t.e,v=t.gajp();w!=null;){u=w.d
u.af(0,v)
x.push(u)
u=w.c
u.toString
w=B.nk(u,null)}},
ajq(){var x=this,w=!0
if(x.c!=null)if(!x.f)w=!x.a.c.cy
if(w)return
x.f=!0
$.ey.p1$.push(new A.dwF(x))},
bSG(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.c
m.toString
if(!B.m9(m).a)return 0
x=o.c.gav()
if(!(x instanceof B.av)||x.y==null||x.fy==null)return 0
m=x.bQ(0,n)
w=x.gM(0)
v=B.jM(m,new B.ae(0,0,0+w.a,0+w.b))
u=(v.c-v.a)*(v.d-v.b)
if(u<=0)return 0
m=o.c
m.toString
m=B.nq(m).gA4()
w=$.jY()
t=w.d
m=m.fq(0,t==null?w.gf_():t)
s=v.fZ(new B.ae(0,0,0+m.a,0+m.b))
m=o.c
m.toString
r=B.nk(m,n)
for(;;){if(r!=null)m=!(s.a>=s.c||s.b>=s.d)
else m=!1
if(!m)break
q=r.c.gav()
if(q instanceof B.av){m=q.fy!=null
p=q}else{p=n
m=!1}if(m){m=p.bQ(0,n)
w=p.fy
if(w==null)w=B.aF(B.aS("RenderBox was not laid out: "+B.ax(p).n(0)+"#"+B.dA(p)))
s=s.fZ(B.jM(m,new B.ae(0,0,0+w.a,0+w.b)))}m=r.c
m.toString
r=B.nk(m,n)}if(s.gad(0))return 0
return(s.c-s.a)*(s.d-s.b)/u},
p(){this.a3R()
this.a5()},
A(d){var x,w,v,u,t=this,s=null
t.FX(d)
x=t.d
w=t.a.f
v=B.a([],y.p)
if(x!=null){t.a.toString
v.push(new B.dJ(B.a86(B.a5(["id",x.a],y.N,y.S),C.rJ,"np.com.sarbagyastha.youtube_player/web"),s))}u=t.a
return new E.j_(u.d,new B.fX(w,!0,new B.aN(C.V,s,C.c0,C.v,v,s),s),s)}}
A.apB.prototype={
a2(){this.a7()
this.a.toString},
i_(){var x=this.j1$
if(x!=null){x.an()
x.ex()
this.j1$=null}this.q4()}}
A.az3.prototype={
lj(){var x=this.c
if(x!=null)x.T(0)
this.b.sB(0,!1)},
p(){var x=this.c
if(x!=null)x.T(0)
x=this.b
x.a1$=$.aD()
x.Y$=0}}
A.az4.prototype={
dF(d){return d.f!==this.f}}
A.aFz.prototype={}
A.aw5.prototype={$ibU4:1}
A.aew.prototype={
K(){var x=y.z
return new A.ao1(new B.c8(null,x),new B.c8(null,x),C.H1,null)}}
A.ao1.prototype={
ga2b(){var x=this.d
if(x===$){this.a.toString
x=this.d=new A.az3(C.xY,new B.eg(!0,$.aD()))}return x},
ga0m(){var x=this,w=x.e
return w===$?x.e=new A.aw5(x.gbnX(),x.gboR(),!1,$.aD()):w},
gx4(){this.a.toString
return!1},
a2(){var x,w=this
w.b6M()
x=w.a.c.x
w.x=new B.e3(x,B.N(x).i("e3<1>")).cP(w.gaFY())},
b2(d){var x,w=this
w.be(d)
if(d.c!==w.a.c){x=w.x
if(x!=null)x.T(0)
x=w.a.c.x
w.x=new B.e3(x,B.N(x).i("e3<1>")).cP(w.gaFY())
w.y=C.H1}w.a.toString},
b6(){var x,w,v,u=this
u.bL()
x=u.c
x.toString
w=B.ab(x,C.k4,y.w).w.gjv(0)
v=u.z
u.z=w
if(v!=null)if(v!==w)u.a.toString
return},
bE1(d){var x,w=this,v=d.a,u=w.ga0m(),t=u.a
if(v!==t){u.y=v
u.sB(0,v)
w.a.toString}x=d.b
A:{if(C.vW===x){if(w.y!==C.vW){$.dTg=w
v=w.ga2b()
u=v.c
if(u!=null)u.T(0)
v.c=B.cB(v.a,v.gc2n())}break A}if(C.aqs===x||C.RB===x||C.aqr===x){v=w.ga2b()
u=v.c
if(u!=null)u.T(0)
v.b.sB(0,!0)
break A}break A}w.y=x},
bnY(d){this.a.c.a6R()
return},
boS(){var x=this.a.c
if(!x.cx){x=x.CW
if(x!=null)x.aQT(0)}return null},
bfu(d,e){var x,w,v=this,u=v.a.c,t=B.az(d)
v.a.toString
x=v.ga0m()
w=v.ga2b()
v.a.toString
A:{break A}return new B.h6(new A.aFz(x,new A.az4(w,new A.aex(u,e,C.asN,t.ax.k2,!1,!0,null,v.f),null),null),v.r)},
A(d){this.FX(d)
return new B.f5(this.ga0m(),new A.dwG(this),null,null,y.A)},
p(){var x=this,w=x.x
if(w!=null)w.T(0)
if($.dTg===x)$.dTg=null
w=x.ga0m()
w.a1$=$.aD()
w.Y$=0
x.ga2b().p()
x.a5()}}
A.apC.prototype={
a2(){this.a7()
this.a.toString},
i_(){var x=this.j1$
if(x!=null){x.an()
x.ex()
this.j1$=null}this.q4()}}
A.oK.prototype={
n(d){return"PlayerElement("+this.a+")"},
gbK(d){return this.a}}
A.bg5.prototype={
R(){return"FullscreenOrientation."+this.b}}
A.bU5.prototype={}
var z=a.updateTypes(["~()","a9<~>()","C(oi)","oi()","~(qP)","~(C)","~(Lp)","~({lock!C})"])
A.bge.prototype={
$1(d){var x=this,w=x.a,v=x.b
if(d===0)w.cL(0,new B.aG(v.gB(0),x.c.gB(0),x.d.gB(0)))
else{v=v.c
if(v==null)v=x.c.c
w.i8(new B.XQ(v==null?x.d.c:v,d))}},
$S:28}
A.cuo.prototype={
$0(){},
$S:0}
A.dKR.prototype={
$2(d,e){var x=this.a,w=x.a
return x.a=B.a6(w,d,e)},
$S:30}
A.b3i.prototype={
$1(d){return d.a===this.a.a},
$S:z+2}
A.b3j.prototype={
$0(){return C.c.gN(D.pb)},
$S:z+3}
A.dwE.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.dwF.prototype={
$1(d){var x,w=this.a
w.f=!1
if(w.c==null)return
if(!w.a.c.cy)w.a3R()
else if(w.bSG()>=0.5){w.a.c.b0M()
w.a3R()}else if(w.e.length===0){x=w.r
if(x!=null)x.T(0)
w.r=B.cB(C.hm,w.gajp())}},
$S:5}
A.dwG.prototype={
$3(d,e,f){var x=this.a
x.a.toString
x=x.bfu(d,1.7777777777777777)
return x},
$S:1118};(function aliases(){var x=A.apB.prototype
x.b6L=x.a2
x=A.apC.prototype
x.b6M=x.a2})();(function installTearOffs(){var x=a._instance_0u,w=a._instance_1u,v=a.installInstanceTearOff
x(A.ajj.prototype,"gbrV","a0G",1)
var u
w(u=A.aFB.prototype,"gbDu","bDv",4)
w(u,"gbDG","bDH",5)
x(A.ao2.prototype,"gajp","ajq",0)
x(A.az3.prototype,"gc2n","lj",0)
w(u=A.ao1.prototype,"gaFY","bE1",6)
v(u,"gbnX",0,0,null,["$1$lock"],["bnY"],7,0,0)
x(u,"gboR","boS",0)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(B.c0,[A.bge,A.b3i,A.dwF,A.dwG])
w(B.Y,[A.Y9,A.aex,A.aew])
w(B.a7,[A.ajj,A.apB,A.apC])
w(B.cm,[A.cuo,A.b3j,A.dwE])
v(A.dKR,B.cM)
w(B.Q,[A.oi,A.ms,A.aFB,A.afE,A.bU7,A.aev,A.aey,A.Lp,A.az3,A.oK,A.bU5])
w(B.fk,[A.ad8,A.bvn,A.bwa,A.bg5])
v(A.ao2,A.apB)
v(A.az4,B.cN)
v(A.aFz,B.qA)
v(A.aw5,B.eg)
v(A.ao1,A.apC)
x(A.apB,B.zP)
x(A.apC,B.zP)})()
B.bE(b.typeUniverse,JSON.parse('{"Y9":{"Y":[],"m":[]},"ajj":{"a7":["Y9"]},"afE":{"bv":[]},"aex":{"Y":[],"m":[]},"ao2":{"a7":["aex"]},"az4":{"cN":[],"cO":[],"m":[]},"bU4":{"b6":[]},"aFz":{"qA":["bU4"],"cN":[],"cO":[],"m":[],"qA.T":"bU4"},"aw5":{"eg":["C"],"bU4":[],"b6":[]},"aew":{"Y":[],"m":[]},"ao1":{"a7":["aew"]}}'))
var y=(function rtii(){var x=B.K
return{P:x("q<HK>"),r:x("q<+(m4,L<Q?>)>"),F:x("q<nZ>"),b:x("q<nn<Q?>>"),s:x("q<c>"),p:x("q<m>"),a:x("q<tk<@>>"),z:x("c8<a7<Y>>"),w:x("d7"),D:x("eX1"),K:x("Q"),E:x("oK"),N:x("c"),O:x("z<c>"),A:x("f5<C>"),y:x("aFC"),t:x("eV<Lp>"),v:x("eV<aey>"),n:x("eV<~>"),Y:x("bC<aFC>"),G:x("aT<aFC>"),x:x("C"),B:x("@"),S:x("o"),X:x("Q?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.X2=new A.afE()
D.a0x=new B.O(5,2,5,2)
D.foe=new A.bg5(0,"landscape")
D.boz=new B.ag(62272,"MaterialIcons",!1)
D.boA=new B.ag(62274,"MaterialIcons",!1)
D.c0J=x([C.CO,C.CP],y.P)
D.aOD=new A.oi("iniciante","Para Iniciantes","videoaulas_iniciante",C.bj,C.ch,!1)
D.aOC=new A.oi("areas","\xc1reas do Direito","videoaulas_areas_direito",C.o,C.e8,!0)
D.aOB=new A.oi("oab-primeira-fase","OAB 1\xaa Fase","videoaulas_oab_primeira_fase",C.cD,C.kA,!0)
D.aOE=new A.oi("oab-segunda-fase","OAB 2\xaa Fase","videoaulas_oab_segunda_fase",C.fJ,C.Os,!0)
D.pb=x([D.aOD,D.aOC,D.aOB,D.aOE],B.K("q<oi>"))
D.a7_=x([C.xV],y.P)
D.drk=new A.oK("youtubeLogo")
D.drj=new A.oK("watchOnYoutube")
D.drh=new A.oK("title")
D.dr9=new A.oK("channel")
D.drg=new A.oK("shareButton")
D.dri=new A.oK("watchLaterButton")
D.drb=new A.oK("copyLinkButton")
D.dre=new A.oK("moreVideos")
D.drf=new A.oK("relatedVideo")
D.drc=new A.oK("endScreen")
D.drd=new A.oK("infoCards")
D.dra=new A.oK("contextMenu")
D.cfZ=x([D.drk,D.drj,D.drh,D.dr9,D.drg,D.dri,D.drb,D.dre,D.drf,D.drc,D.drd,D.dra],B.K("q<oK>"))
D.cDy=x([" | "," \u2013 "," \u2014 "," - "],y.s)
D.cFv=x(["http://","https://","www.","inscreva","inscricoes","inscricao","adquira","compre","membros","instagram","telegram","whatsapp","cupom","desconto","link na descricao","primeiros passos no direito: o metodo","videos exclusivos","inclui resumos, mapa mental, flashcards e questoes comentadas"],y.s)
D.drx=new B.m4(6,"playVideo")
D.dry=new B.m4(7,"pauseVideo")
D.foo=new A.bvn(1,"initial")
D.foq=new A.bwa(1,"white")
D.dLj=new B.c5(C.cO,0,B.K("c5<oK>"))
D.dQW=new A.ad8(2,"immersiveSticky")
D.au6=new A.ad8(3,"edgeToEdge")
D.dQX=new A.ad8(4,"manual")
D.f6o=new B.z("videoaulas-girar-tela",y.O)
D.f7I=new B.z("videoaulas-player-inline",y.O)
D.ffj=new A.aev("","","",C.Z)
D.ffk=new A.bU7("pt","pt")})();(function staticFields(){$.bU6=null
$.dTg=null})()};
(a=>{a["THBRoIcWovQuJNMFQToREi6D3ls="]=a.current})($__dart_deferred_initializers__);