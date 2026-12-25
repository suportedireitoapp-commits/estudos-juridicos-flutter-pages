((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
epS(d,e,f,g){var x=e.i("@<0>").cp(f).cp(g),w=new B.aT($.b9,x.i("aT<+(1,2,3)>")),v=new B.tk(d.a,e.i("tk<0>")),u=new B.tk(d.b,f.i("tk<0>")),t=new B.tk(d.c,g.i("tk<0>"))
B.e6v(B.a([v,u,t],y.a),new A.bgi(new B.v4(w,x.i("v4<+(1,2,3)>")),v,u,t))
return w},
bgi:function bgi(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Ya:function Ya(d,e,f){this.c=d
this.d=e
this.a=f},
ajj:function ajj(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
cur:function cur(){},
qc(d){var x=d==null?null:C.b.q(J.a3(d))
return x==null?"":x},
dVK(d){var x
if(typeof d=="number")x=C.l.a8(d)
else{x=B.b7(A.qc(d),null)
if(x==null)x=0}return x},
a3v(d){var x={}
x.a=d.toLowerCase()
F.mz.aV(0,new A.dKQ(x))
return C.b.q(x.a)},
elt(d){var x=A.qc(d),w=B.S("\\s+",!0,!1,!1,!1),v=B.a6(x,w," ")
x=v.length
if(x===0)return""
if(C.c.aO(D.cFu,C.b.gdM(A.a3v(v))))return""
return x>900?C.b.q(C.b.Z(v,0,897))+"...":v},
elu(d,e,f){var x,w,v,u,t,s=C.b.q(f)
for(x=0;x<4;++x){w=C.b.cb(s,D.cDx[x])
if(w>12){v=C.b.q(C.b.Z(s,0,w))
s=v
break}}u=B.S("[.!?]+$",!0,!1,!1,!1)
s=B.a6(s,u,"")
if(s.length===0)s="o tema desta aula"
t=C.b.q(d)
if(t.length===0)t="Direito"
return(e==="iniciante"?"Nesta aula introdut\xf3ria de "+t+", voc\xea estuda "+s+" em linguagem direta, sem pressupor base anterior.":"Nesta aula de "+t+", voc\xea estuda "+s+" com foco no que precisa ser compreendido e aplicado.")+" O conte\xfado organiza o conceito, os elementos essenciais e a aplica\xe7\xe3o pr\xe1tica do tema, para revisar com seguran\xe7a e ligar a teoria aos casos e \xe0s quest\xf5es."},
b3l(d,e){var x,w,v,u,t,s,r,q,p="catalogo",o=A.qc(e.h(0,"video_id")),n=A.qc(e.h(0,"thumb")).length!==0?A.qc(e.h(0,"thumb")):A.qc(e.h(0,"thumbnail"))
if(n.length===0&&o.length!==0)n="https://i.ytimg.com/vi/"+o+"/hqdefault.jpg"
x=A.qc(e.h(0,p)).length===0?d:A.qc(e.h(0,p))
w=A.qc(e.h(0,"id")).length===0?o:A.qc(e.h(0,"id"))
v=A.qc(e.h(0,"titulo"))
u=A.qc(e.h(0,"area")).length===0?"Fundamentos do Direito":A.qc(e.h(0,"area"))
t=e.h(0,"ordem")
t=A.dVK(t==null?e.h(0,"numero"):t)
s=e.h(0,"duracao_segundos")
s=A.dVK(s==null?e.h(0,"duracao_seg"):s)
r=A.qc(e.h(0,"canal"))
q=C.b.q(A.elt(e.h(0,"sobre_aula")))
if(q.length===0)q=A.elu(u,x,v)
return new A.ms(x,w,o,v,u,n,r,q,A.a3v(v+" "+u+" "+r),t,s)},
dKQ:function dKQ(d){this.a=d},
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
b3m:function b3m(d){this.a=d},
b3n:function b3n(){},
eas(d){var x,w,v=B.a([],y.s)
for(x=d.length,w=0;w<x;++w)v.push(d[w].n(0))
return v},
aE3(d){var x=0,w=B.l(y.H)
var $async$aE3=B.h(function(e,f){if(e===1)return B.i(f,w)
for(;;)switch(x){case 0:x=2
return B.b(C.fh.eh("SystemChrome.setPreferredOrientations",A.eas(d),y.H),$async$aE3)
case 2:return B.j(null,w)}})
return B.k($async$aE3,w)},
ad4(d){var x=0,w=B.l(y.H),v
var $async$ad4=B.h(function(e,f){if(e===1)return B.i(f,w)
for(;;)switch(x){case 0:v=y.H
x=d!==D.dQY?2:4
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
aFD:function aFD(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
bvr:function bvr(d,e){this.a=d
this.b=e},
bwe:function bwe(d,e){this.a=d
this.b=e},
bUb:function bUb(d,e){this.b=d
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
dwF:function dwF(d,e){this.a=d
this.b=e},
dwG:function dwG(d){this.a=d},
apB:function apB(){},
az5:function az5(d,e){this.a=d
this.b=e
this.c=null},
az6:function az6(d,e,f){this.f=d
this.b=e
this.a=f},
aFB:function aFB(d,e,f){this.f=d
this.b=e
this.a=f},
aw7:function aw7(d,e,f,g){var _=this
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
dwH:function dwH(d){this.a=d},
apC:function apC(){},
oK:function oK(d){this.a=d},
bg9:function bg9(d,e){this.a=d
this.b=e},
bU9:function bU9(d,e,f,g,h,i,j){var _=this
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
E=c[237]
F=c[381]
A.Ya.prototype={
K(){return new A.ajj()},
gaq(){return this.d}}
A.ajj.prototype={
a2(){var x,w,v,u,t,s=null
this.a7()
x=this.a.c
w=$.b9
v=y.G
u=y.Y
t=new A.aFD(D.ffn,s,s,s,x,new B.eW(s,s,y.t),new B.eW(s,s,y.v),new B.eW(s,s,y.n),new B.bC(new B.aT(w,v),u),new B.bC(new B.aT(w,v),u),B.a([],y.b),B.a([],y.r))
t.f=x
t.cy=!0
this.d=t
B.JB("youtube_interno",s)},
a0H(){var x=0,w=B.l(y.H),v=this,u
var $async$a0H=B.h(function(d,e){if(d===1)return B.i(e,w)
for(;;)switch(x){case 0:u=!v.e
v.e=u
x=2
return B.b(A.aE3(u?D.c0I:D.a6Y),$async$a0H)
case 2:if(v.c!=null)v.l(new A.cur())
return B.j(null,w)}})
return B.k($async$a0H,w)},
p(){A.aE3(D.a6Y)
var x=this.d
if(x!=null)x.aI(0)
this.a5()},
A(d){var x,w,v,u=null,t=this.d
t.toString
x=C.C.j(0.62)
w=this.e
v=w?"Voltar a tela em p\xe9":"Girar a tela"
return new B.aN(C.V,u,C.Z,C.v,B.a([new A.aew(t,u),B.bd(10,B.aX(!1,C.G,!0,u,B.b5(u,u,u,u,B.al(w?D.box:D.boy,C.f,u,u,u,u),u,D.f6r,this.gbrU(),u,u,u,v,u),C.h,x,0,u,u,C.b1,u,u,C.R),u,u,u,10,u,u)],y.p),D.f7L)}}
A.oi.prototype={
gaq(){return this.b}}
A.ms.prototype={
gvY(){return C.c.eB(D.pb,new A.b3m(this),new A.b3n())},
gfn(){var x,w,v,u=this.z
if(u<=0)return""
x=C.m.ah(u,3600)
w=C.m.ah(C.m.a4(u,3600),60)
v=C.m.a4(u,60)
return x>0?""+x+":"+C.b.aN(C.m.n(w),2,"0")+":"+C.b.aN(C.m.n(v),2,"0"):""+w+":"+C.b.aN(C.m.n(v),2,"0")},
gaq(){return this.d}}
A.ad8.prototype={
R(){return"SystemUiMode."+this.b}}
A.aFD.prototype={
gmg(){var x=this.ay
return x===$?this.ay=new A.Lp(!1,C.H2,1,null,C.UT,null,!1,!1,!1,100,D.ffm):x},
bnV(){var x=this
if(x.go||x.cx)return
x.go=!0
x.a_o()},
a_o(){var x=0,w=B.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$a_o=B.h(function(d,a0){if(d===1){t.push(a0)
x=u}for(;;)switch(x){case 0:u=4
o=$.e5R
if(o==null)o=B.aF(B.bM("youtube_player has no implementation for this platform. Supported: Android, iOS, macOS, web, Windows, Linux."))
n=s.a
m=s.gaDu()
l=B.N(m).i("bp<2>")
B.cl(new B.bp(m,l),l.i("J.E"))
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
return B.b(o.a6b(new A.bU9(n,l,"https://www.youtube-nocookie.com",k,!1,m,B.cy(0,0,100,0,0))),$async$a_o)
case 7:r=a0
if(s.cx){r.p()
x=1
break}s.CW=r
o=s.gaDu().a!==0
if(o)s.bT3(r)
o=s.at
n=r.at
o.push(new B.e3(n,B.N(n).i("e3<1>")).cP(s.gbDt()))
o.push(B.aJy(null,y.D))
n=r.ax
o.push(new B.e3(n,B.N(n).i("e3<1>")).cP(s.gbDF()))
s.as.cL(0,r)
u=2
x=6
break
case 4:u=3
e=t.pop()
q=B.a1(e)
p=new B.aFC(B.n(q))
s.rP(s.gmg().aPr(p))
x=6
break
case 3:x=2
break
case 6:case 1:return B.j(v,w)
case 2:return B.i(t.at(-1),w)}})
return B.k($async$a_o,w)},
rP(d){var x=this
if(x.cx||d.u(0,x.gmg()))return
x.ay=d
x.x.E(0,d)},
bDu(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null
A:{if(a0 instanceof B.aaV){e.rP(e.gmg().bXS(!0))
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
n=n.bYO(m.c,w,x)}if(q!=null){x=q>0
l=q}else{l=d
x=!1}if(x){e.fx=l
n=n.aPn(B.cy(0,C.l.ac(l*1e6),0,0,0))}k=o===C.RG||o===C.RI
x=e.gmg()
if(p==null)w=k?1:d
else w=p
v=o===C.vX
u=v?C.UT:d
e.rP(x.bZe(u,v?!1:d,n,w,o))
break A}x=a0 instanceof B.aav
j=x?a0.a:d
if(x){e.rP(e.gmg().bY7(j))
break A}x=a0 instanceof B.aau
i=x?a0.a:d
if(x){e.rP(e.gmg().bY6(i))
break A}h=a0 instanceof B.a7a
if(h)g=a0.a
else g=d
if(h){e.rP(e.gmg().bXp(g))
break A}if(a0 instanceof B.a4S){e.rP(e.gmg().bXF(!0))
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
n=n.aPn(B.cy(0,C.l.ac(x*1e6),0,0,0))}e.rP(e.gmg().bYZ(a0.e,n,a0.d))}}},
gaDu(){var x,w,v=this.db
if(v==null){v=y.E
x=B.G(D.cfY,v)
C.c.v(x,D.dLk)
x=x.length
w=0
for(;w<x;++w);v=this.db=B.H(y.N,v)}return v},
bT3(d){var x=this.dx
if(x)return
this.dx=!0
B.GN().$1("youtube_player: hiding or intercepting player UI elements is not supported on this platform (web); ignoring.")},
bDG(d){this.rP(this.gmg().bXJ(d))},
bLg(d,e){var x,w=this
if(w.cx)return
if((w.Q.a.a&30)!==0){x=w.CW
if(x!=null)x.$2(d,e)}else w.ax.push(new B.Y(d,e))},
aIT(d){return this.bLg(d,C.kI)},
Rs(d){var x=C.kI
return this.bI6(d)},
bI6(d){var x=0,w=B.l(y.X),v,u=2,t=[],s=this,r,q,p,o,n
var $async$Rs=B.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:o=C.kI
if(s.cx){v=null
x=1
break}u=4
x=7
return B.b(s.Q.a,$async$Rs)
case 7:r=f
x=8
return B.b(J.ekJ(r,d,o),$async$Rs)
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
break}else if(q instanceof B.yW){v=null
x=1
break}else throw n
x=6
break
case 3:x=2
break
case 6:case 1:return B.j(v,w)
case 2:return B.i(t.at(-1),w)}})
return B.k($async$Rs,w)},
b0M(){var x,w=this
if(!w.cy||w.cx)return
w.cy=!1
x=$.bUa
if(x!=null&&x!==w&&!x.cx)x.aIT(D.drz)
$.bUa=w
w.aIT(D.dry)},
a6R(){var x=0,w=B.l(y.x),v,u=this,t
var $async$a6R=B.h(function(d,e){if(d===1)return B.i(e,w)
for(;;)switch(x){case 0:t=J
x=3
return B.b(u.Rs(C.RF),$async$a6R)
case 3:v=t.A(e,!0)
x=1
break
case 1:return B.j(v,w)}})
return B.k($async$a6R,w)},
aI(d){var x,w,v,u=this
if(u.cx)return
u.cx=!0
C.c.a6(u.ax)
if($.bUa===u)$.bUa=null
x=u.Q
w=x.a
if((w.a&30)===0){B.Oo(w,y.y)
x.i9(D.X7)}x=u.as
w=x.a
if((w.a&30)===0){B.Oo(w,y.y)
x.i9(D.X7)}for(x=u.at,w=x.length,v=0;v<x.length;x.length===w||(0,B.I)(x),++v)x[v].T(0)
x=u.CW
if(x!=null)x.p()
x=y.B
A.epS(new B.aG(u.x.aI(0),u.y.aI(0),u.z.aI(0)),x,x,x)}}
A.afE.prototype={$ibv:1}
A.bvr.prototype={
R(){return"PointerEvents."+this.b}}
A.bwe.prototype={
R(){return"ProgressBarColor."+this.b}}
A.bUb.prototype={}
A.aev.prototype={
aPJ(d,e,f,g){var x=this,w=g==null?x.a:g,v=f==null?x.b:f,u=d==null?x.c:d
return new A.aev(w,v,u,e==null?x.d:e)},
bYO(d,e,f){return this.aPJ(d,null,e,f)},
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
bXJ(d){var x=null
return this.w3(x,x,d,x,x,x,x,x,x,x,x)},
bXS(d){var x=null
return this.w3(x,x,x,x,d,x,x,x,x,x,x)},
bZe(d,e,f,g,h){var x=null
return this.w3(d,e,x,x,x,x,f,x,g,h,x)},
bY7(d){var x=null
return this.w3(x,x,x,x,x,x,x,x,d,x,x)},
bY6(d){var x=null
return this.w3(x,x,x,x,x,x,x,d,x,x,x)},
bXp(d){var x=null
return this.w3(d,x,x,x,x,x,x,x,x,x,x)},
bXF(d){var x=null
return this.w3(x,d,x,x,x,x,x,x,x,x,x)},
bYZ(d,e,f){var x=null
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
this.SH(this.a.c)},
b2(d){var x,w,v,u=this
u.be(d)
x=d.c
w=u.a.c
if(x!==w){u.d=null
u.SH(w)}w=u.a
v=w.c
if(x!==v){u.aEW()
u.ajq()}else if(!d.f.u(0,w.f)){x=u.d
if(x!=null){w=u.a.f
x=x.e
x===$&&B.f()
x.style.backgroundColor=B.e7O(w)}}u.a.toString},
SH(d){return this.bdr(d)},
bdr(d){var x=0,w=B.l(y.H),v,u=this,t,s
var $async$SH=B.h(function(e,f){if(e===1)return B.i(f,w)
for(;;)switch(x){case 0:s=u.a
s.toString
d.id=!1
d.k1=s.f
d.bnV()
x=3
return B.b(d.as.a,$async$SH)
case 3:t=f
if(u.c==null||d!==u.a.c){x=1
break}u.l(new A.dwF(u,t))
case 1:return B.j(v,w)}})
return B.k($async$SH,w)},
b6(){this.bL()
this.aEW()
this.ajq()},
a3R(){var x,w,v,u,t=this
for(x=t.e,w=x.length,v=t.gajp(),u=0;u<x.length;x.length===w||(0,B.I)(x),++u)x[u].W(0,v)
C.c.a6(x)
x=t.r
if(x!=null)x.T(0)
t.r=null},
aEW(){var x,w,v,u,t=this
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
$.ey.p1$.push(new A.dwG(x))},
bSF(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.c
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
if(w==null)w=B.aF(B.aS("RenderBox was not laid out: "+B.ax(p).n(0)+"#"+B.dz(p)))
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
v.push(new B.dI(B.a86(B.a5(["id",x.a],y.N,y.S),C.rJ,"np.com.sarbagyastha.youtube_player/web"),s))}u=t.a
return new E.j_(u.d,new B.fY(w,!0,new B.aN(C.V,s,C.c0,C.v,v,s),s),s)}}
A.apB.prototype={
a2(){this.a7()
this.a.toString},
i0(){var x=this.j1$
if(x!=null){x.an()
x.ex()
this.j1$=null}this.q4()}}
A.az5.prototype={
lj(){var x=this.c
if(x!=null)x.T(0)
this.b.sB(0,!1)},
p(){var x=this.c
if(x!=null)x.T(0)
x=this.b
x.a1$=$.aD()
x.Y$=0}}
A.az6.prototype={
dF(d){return d.f!==this.f}}
A.aFB.prototype={}
A.aw7.prototype={$ibU8:1}
A.aew.prototype={
K(){var x=y.z
return new A.ao1(new B.c8(null,x),new B.c8(null,x),C.H2,null)}}
A.ao1.prototype={
ga2c(){var x=this.d
if(x===$){this.a.toString
x=this.d=new A.az5(C.xX,new B.eg(!0,$.aD()))}return x},
ga0n(){var x=this,w=x.e
return w===$?x.e=new A.aw7(x.gbnW(),x.gboQ(),!1,$.aD()):w},
gx4(){this.a.toString
return!1},
a2(){var x,w=this
w.b6M()
x=w.a.c.x
w.x=new B.e3(x,B.N(x).i("e3<1>")).cP(w.gaFZ())},
b2(d){var x,w=this
w.be(d)
if(d.c!==w.a.c){x=w.x
if(x!=null)x.T(0)
x=w.a.c.x
w.x=new B.e3(x,B.N(x).i("e3<1>")).cP(w.gaFZ())
w.y=C.H2}w.a.toString},
b6(){var x,w,v,u=this
u.bL()
x=u.c
x.toString
w=B.ab(x,C.k4,y.w).w.gjv(0)
v=u.z
u.z=w
if(v!=null)if(v!==w)u.a.toString
return},
bE0(d){var x,w=this,v=d.a,u=w.ga0n(),t=u.a
if(v!==t){u.y=v
u.sB(0,v)
w.a.toString}x=d.b
A:{if(C.vX===x){if(w.y!==C.vX){$.dTf=w
v=w.ga2c()
u=v.c
if(u!=null)u.T(0)
v.c=B.cB(v.a,v.gc2m())}break A}if(C.aqq===x||C.RH===x||C.aqp===x){v=w.ga2c()
u=v.c
if(u!=null)u.T(0)
v.b.sB(0,!0)
break A}break A}w.y=x},
bnX(d){this.a.c.a6R()
return},
boR(){var x=this.a.c
if(!x.cx){x=x.CW
if(x!=null)x.aQT(0)}return null},
bft(d,e){var x,w,v=this,u=v.a.c,t=B.aB(d)
v.a.toString
x=v.ga0n()
w=v.ga2c()
v.a.toString
A:{break A}return new B.h6(new A.aFB(x,new A.az6(w,new A.aex(u,e,C.asL,t.ax.k2,!1,!0,null,v.f),null),null),v.r)},
A(d){this.FX(d)
return new B.f5(this.ga0n(),new A.dwH(this),null,null,y.A)},
p(){var x=this,w=x.x
if(w!=null)w.T(0)
if($.dTf===x)$.dTf=null
w=x.ga0n()
w.a1$=$.aD()
w.Y$=0
x.ga2c().p()
x.a5()}}
A.apC.prototype={
a2(){this.a7()
this.a.toString},
i0(){var x=this.j1$
if(x!=null){x.an()
x.ex()
this.j1$=null}this.q4()}}
A.oK.prototype={
n(d){return"PlayerElement("+this.a+")"},
gbK(d){return this.a}}
A.bg9.prototype={
R(){return"FullscreenOrientation."+this.b}}
A.bU9.prototype={}
var z=a.updateTypes(["~()","a9<~>()","C(oi)","oi()","~(qP)","~(C)","~(Lp)","~({lock!C})"])
A.bgi.prototype={
$1(d){var x=this,w=x.a,v=x.b
if(d===0)w.cL(0,new B.aG(v.gB(0),x.c.gB(0),x.d.gB(0)))
else{v=v.c
if(v==null)v=x.c.c
w.i9(new B.XR(v==null?x.d.c:v,d))}},
$S:29}
A.cur.prototype={
$0(){},
$S:0}
A.dKQ.prototype={
$2(d,e){var x=this.a,w=x.a
return x.a=B.a6(w,d,e)},
$S:31}
A.b3m.prototype={
$1(d){return d.a===this.a.a},
$S:z+2}
A.b3n.prototype={
$0(){return C.c.gN(D.pb)},
$S:z+3}
A.dwF.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.dwG.prototype={
$1(d){var x,w=this.a
w.f=!1
if(w.c==null)return
if(!w.a.c.cy)w.a3R()
else if(w.bSF()>=0.5){w.a.c.b0M()
w.a3R()}else if(w.e.length===0){x=w.r
if(x!=null)x.T(0)
w.r=B.cB(C.hm,w.gajp())}},
$S:5}
A.dwH.prototype={
$3(d,e,f){var x=this.a
x.a.toString
x=x.bft(d,1.7777777777777777)
return x},
$S:1118};(function aliases(){var x=A.apB.prototype
x.b6L=x.a2
x=A.apC.prototype
x.b6M=x.a2})();(function installTearOffs(){var x=a._instance_0u,w=a._instance_1u,v=a.installInstanceTearOff
x(A.ajj.prototype,"gbrU","a0H",1)
var u
w(u=A.aFD.prototype,"gbDt","bDu",4)
w(u,"gbDF","bDG",5)
x(A.ao2.prototype,"gajp","ajq",0)
x(A.az5.prototype,"gc2m","lj",0)
w(u=A.ao1.prototype,"gaFZ","bE0",6)
v(u,"gbnW",0,0,null,["$1$lock"],["bnX"],7,0,0)
x(u,"gboQ","boR",0)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(B.c0,[A.bgi,A.b3m,A.dwG,A.dwH])
w(B.X,[A.Ya,A.aex,A.aew])
w(B.a7,[A.ajj,A.apB,A.apC])
w(B.ck,[A.cur,A.b3n,A.dwF])
v(A.dKQ,B.cK)
w(B.Q,[A.oi,A.ms,A.aFD,A.afE,A.bUb,A.aev,A.aey,A.Lp,A.az5,A.oK,A.bU9])
w(B.fk,[A.ad8,A.bvr,A.bwe,A.bg9])
v(A.ao2,A.apB)
v(A.az6,B.cN)
v(A.aFB,B.qz)
v(A.aw7,B.eg)
v(A.ao1,A.apC)
x(A.apB,B.zQ)
x(A.apC,B.zQ)})()
B.bE(b.typeUniverse,JSON.parse('{"Ya":{"X":[],"m":[]},"ajj":{"a7":["Ya"]},"afE":{"bv":[]},"aex":{"X":[],"m":[]},"ao2":{"a7":["aex"]},"az6":{"cN":[],"cO":[],"m":[]},"bU8":{"b6":[]},"aFB":{"qz":["bU8"],"cN":[],"cO":[],"m":[],"qz.T":"bU8"},"aw7":{"eg":["C"],"bU8":[],"b6":[]},"aew":{"X":[],"m":[]},"ao1":{"a7":["aew"]}}'))
var y=(function rtii(){var x=B.K
return{P:x("q<HK>"),r:x("q<+(m4,L<Q?>)>"),F:x("q<nZ>"),b:x("q<nn<Q?>>"),s:x("q<c>"),p:x("q<m>"),a:x("q<tk<@>>"),z:x("c8<a7<X>>"),w:x("d5"),D:x("eX2"),K:x("Q"),E:x("oK"),N:x("c"),O:x("z<c>"),A:x("f5<C>"),y:x("aFE"),t:x("eW<Lp>"),v:x("eW<aey>"),n:x("eW<~>"),Y:x("bC<aFE>"),G:x("aT<aFE>"),x:x("C"),B:x("@"),S:x("o"),X:x("Q?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.X7=new A.afE()
D.a0x=new B.O(5,2,5,2)
D.foh=new A.bg9(0,"landscape")
D.box=new B.ag(62272,"MaterialIcons",!1)
D.boy=new B.ag(62274,"MaterialIcons",!1)
D.c0I=x([C.CQ,C.CR],y.P)
D.aOA=new A.oi("iniciante","Para Iniciantes","videoaulas_iniciante",C.bj,C.ch,!1)
D.aOz=new A.oi("areas","\xc1reas do Direito","videoaulas_areas_direito",C.o,C.e8,!0)
D.aOy=new A.oi("oab-primeira-fase","OAB 1\xaa Fase","videoaulas_oab_primeira_fase",C.cD,C.kA,!0)
D.aOB=new A.oi("oab-segunda-fase","OAB 2\xaa Fase","videoaulas_oab_segunda_fase",C.fJ,C.Ox,!0)
D.pb=x([D.aOA,D.aOz,D.aOy,D.aOB],B.K("q<oi>"))
D.a6Y=x([C.xU],y.P)
D.drl=new A.oK("youtubeLogo")
D.drk=new A.oK("watchOnYoutube")
D.dri=new A.oK("title")
D.dra=new A.oK("channel")
D.drh=new A.oK("shareButton")
D.drj=new A.oK("watchLaterButton")
D.drc=new A.oK("copyLinkButton")
D.drf=new A.oK("moreVideos")
D.drg=new A.oK("relatedVideo")
D.drd=new A.oK("endScreen")
D.dre=new A.oK("infoCards")
D.drb=new A.oK("contextMenu")
D.cfY=x([D.drl,D.drk,D.dri,D.dra,D.drh,D.drj,D.drc,D.drf,D.drg,D.drd,D.dre,D.drb],B.K("q<oK>"))
D.cDx=x([" | "," \u2013 "," \u2014 "," - "],y.s)
D.cFu=x(["http://","https://","www.","inscreva","inscricoes","inscricao","adquira","compre","membros","instagram","telegram","whatsapp","cupom","desconto","link na descricao","primeiros passos no direito: o metodo","videos exclusivos","inclui resumos, mapa mental, flashcards e questoes comentadas"],y.s)
D.dry=new B.m4(6,"playVideo")
D.drz=new B.m4(7,"pauseVideo")
D.fos=new A.bvr(1,"initial")
D.fou=new A.bwe(1,"white")
D.dLk=new B.c5(C.cO,0,B.K("c5<oK>"))
D.dQX=new A.ad8(2,"immersiveSticky")
D.au4=new A.ad8(3,"edgeToEdge")
D.dQY=new A.ad8(4,"manual")
D.f6r=new B.z("videoaulas-girar-tela",y.O)
D.f7L=new B.z("videoaulas-player-inline",y.O)
D.ffm=new A.aev("","","",C.a_)
D.ffn=new A.bUb("pt","pt")})();(function staticFields(){$.bUa=null
$.dTf=null})()};
(a=>{a["K1sw/b4saImAr3jD5Tpj5+ZnupM="]=a.current})($__dart_deferred_initializers__);