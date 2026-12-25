((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
eqg(d,e,f,g){var x=e.i("@<0>").cp(f).cp(g),w=new B.aT($.b9,x.i("aT<+(1,2,3)>")),v=new B.tk(d.a,e.i("tk<0>")),u=new B.tk(d.b,f.i("tk<0>")),t=new B.tk(d.c,g.i("tk<0>"))
B.e6T(B.a([v,u,t],y.a),new A.bgo(new B.v4(w,x.i("v4<+(1,2,3)>")),v,u,t))
return w},
bgo:function bgo(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Yc:function Yc(d,e,f){this.c=d
this.d=e
this.a=f},
ajm:function ajm(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
cuB:function cuB(){},
qc(d){var x=d==null?null:C.b.q(J.a2(d))
return x==null?"":x},
dW6(d){var x
if(typeof d=="number")x=C.l.a8(d)
else{x=B.b7(A.qc(d),null)
if(x==null)x=0}return x},
a3y(d){var x={}
x.a=d.toLowerCase()
F.mA.aU(0,new A.dL9(x))
return C.b.q(x.a)},
elS(d){var x=A.qc(d),w=B.R("\\s+",!0,!1,!1,!1),v=B.a6(x,w," ")
x=v.length
if(x===0)return""
if(C.c.aO(D.cFv,C.b.gdN(A.a3y(v))))return""
return x>900?C.b.q(C.b.Z(v,0,897))+"...":v},
elT(d,e,f){var x,w,v,u,t,s=C.b.q(f)
for(x=0;x<4;++x){w=C.b.cb(s,D.cDy[x])
if(w>12){v=C.b.q(C.b.Z(s,0,w))
s=v
break}}u=B.R("[.!?]+$",!0,!1,!1,!1)
s=B.a6(s,u,"")
if(s.length===0)s="o tema desta aula"
t=C.b.q(d)
if(t.length===0)t="Direito"
return(e==="iniciante"?"Nesta aula introdut\xf3ria de "+t+", voc\xea estuda "+s+" em linguagem direta, sem pressupor base anterior.":"Nesta aula de "+t+", voc\xea estuda "+s+" com foco no que precisa ser compreendido e aplicado.")+" O conte\xfado organiza o conceito, os elementos essenciais e a aplica\xe7\xe3o pr\xe1tica do tema, para revisar com seguran\xe7a e ligar a teoria aos casos e \xe0s quest\xf5es."},
b3q(d,e){var x,w,v,u,t,s,r,q,p="catalogo",o=A.qc(e.h(0,"video_id")),n=A.qc(e.h(0,"thumb")).length!==0?A.qc(e.h(0,"thumb")):A.qc(e.h(0,"thumbnail"))
if(n.length===0&&o.length!==0)n="https://i.ytimg.com/vi/"+o+"/hqdefault.jpg"
x=A.qc(e.h(0,p)).length===0?d:A.qc(e.h(0,p))
w=A.qc(e.h(0,"id")).length===0?o:A.qc(e.h(0,"id"))
v=A.qc(e.h(0,"titulo"))
u=A.qc(e.h(0,"area")).length===0?"Fundamentos do Direito":A.qc(e.h(0,"area"))
t=e.h(0,"ordem")
t=A.dW6(t==null?e.h(0,"numero"):t)
s=e.h(0,"duracao_segundos")
s=A.dW6(s==null?e.h(0,"duracao_seg"):s)
r=A.qc(e.h(0,"canal"))
q=C.b.q(A.elS(e.h(0,"sobre_aula")))
if(q.length===0)q=A.elT(u,x,v)
return new A.mr(x,w,o,v,u,n,r,q,A.a3y(v+" "+u+" "+r),t,s)},
dL9:function dL9(d){this.a=d},
oi:function oi(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.d=f
_.e=g
_.f=h
_.r=i},
mr:function mr(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
b3r:function b3r(d){this.a=d},
b3s:function b3s(){},
eaS(d){var x,w,v=B.a([],y.s)
for(x=d.length,w=0;w<x;++w)v.push(d[w].n(0))
return v},
aE6(d){var x=0,w=B.l(y.H)
var $async$aE6=B.h(function(e,f){if(e===1)return B.i(f,w)
for(;;)switch(x){case 0:x=2
return B.b(C.fh.eh("SystemChrome.setPreferredOrientations",A.eaS(d),y.H),$async$aE6)
case 2:return B.j(null,w)}})
return B.k($async$aE6,w)},
ad8(d){var x=0,w=B.l(y.H),v
var $async$ad8=B.h(function(e,f){if(e===1)return B.i(f,w)
for(;;)switch(x){case 0:v=y.H
x=d!==D.dR_?2:4
break
case 2:x=5
return B.b(C.fh.eh("SystemChrome.setEnabledSystemUIMode",d.R(),v),$async$ad8)
case 5:x=3
break
case 4:null.toString
x=6
return B.b(C.fh.eh("SystemChrome.setEnabledSystemUIOverlays",A.eaS(null),v),$async$ad8)
case 6:case 3:return B.j(null,w)}})
return B.k($async$ad8,w)},
adc:function adc(d,e){this.a=d
this.b=e},
aFG:function aFG(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
afI:function afI(){},
bvx:function bvx(d,e){this.a=d
this.b=e},
bwk:function bwk(d,e){this.a=d
this.b=e},
bUl:function bUl(d,e){this.b=d
this.x=e},
aez:function aez(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aeC:function aeC(d,e){this.a=d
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
aeB:function aeB(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
ao5:function ao5(d,e){var _=this
_.d=null
_.e=d
_.f=!1
_.r=null
_.j3$=e
_.c=_.a=null},
dwW:function dwW(d,e){this.a=d
this.b=e},
dwX:function dwX(d){this.a=d},
apE:function apE(){},
az8:function az8(d,e){this.a=d
this.b=e
this.c=null},
az9:function az9(d,e,f){this.f=d
this.b=e
this.a=f},
aFE:function aFE(d,e,f){this.f=d
this.b=e
this.a=f},
awa:function awa(d,e,f,g){var _=this
_.w=d
_.x=e
_.y=!1
_.a=f
_.Y$=0
_.a1$=g
_.b_$=_.bb$=0},
aeA:function aeA(d,e){this.c=d
this.a=e},
ao4:function ao4(d,e,f,g){var _=this
_.e=_.d=$
_.f=d
_.r=e
_.x=_.w=null
_.y=f
_.z=null
_.j3$=g
_.c=_.a=null},
dwY:function dwY(d){this.a=d},
apF:function apF(){},
oK:function oK(d){this.a=d},
bgf:function bgf(d,e){this.a=d
this.b=e},
bUj:function bUj(d,e,f,g,h,i,j){var _=this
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
D=c[904]
E=c[237]
F=c[381]
A.Yc.prototype={
K(){return new A.ajm()},
gaq(){return this.d}}
A.ajm.prototype={
a2(){var x,w,v,u,t,s=null
this.a7()
x=this.a.c
w=$.b9
v=y.G
u=y.Y
t=new A.aFG(D.ffp,s,s,s,x,new B.eX(s,s,y.t),new B.eX(s,s,y.v),new B.eX(s,s,y.n),new B.bC(new B.aT(w,v),u),new B.bC(new B.aT(w,v),u),B.a([],y.b),B.a([],y.r))
t.f=x
t.cy=!0
this.d=t
B.JB("youtube_interno",s)},
a0H(){var x=0,w=B.l(y.H),v=this,u
var $async$a0H=B.h(function(d,e){if(d===1)return B.i(e,w)
for(;;)switch(x){case 0:u=!v.e
v.e=u
x=2
return B.b(A.aE6(u?D.c0G:D.a70),$async$a0H)
case 2:if(v.c!=null)v.l(new A.cuB())
return B.j(null,w)}})
return B.k($async$a0H,w)},
p(){A.aE6(D.a70)
var x=this.d
if(x!=null)x.aI(0)
this.a5()},
A(d){var x,w,v,u=null,t=this.d
t.toString
x=C.C.j(0.62)
w=this.e
v=w?"Voltar a tela em p\xe9":"Girar a tela"
return new B.aN(C.V,u,C.a_,C.v,B.a([new A.aeA(t,u),B.bd(10,B.aX(!1,C.G,!0,u,B.b5(u,u,u,u,B.al(w?D.bow:D.box,C.f,u,u,u,u),u,D.f6s,this.gbrV(),u,u,u,v,u),C.h,x,0,u,u,C.b1,u,u,C.S),u,u,u,10,u,u)],y.p),D.f7M)}}
A.oi.prototype={
gaq(){return this.b}}
A.mr.prototype={
gvX(){return C.c.eC(D.pb,new A.b3r(this),new A.b3s())},
gfn(){var x,w,v,u=this.z
if(u<=0)return""
x=C.m.ah(u,3600)
w=C.m.ah(C.m.a4(u,3600),60)
v=C.m.a4(u,60)
return x>0?""+x+":"+C.b.aN(C.m.n(w),2,"0")+":"+C.b.aN(C.m.n(v),2,"0"):""+w+":"+C.b.aN(C.m.n(v),2,"0")},
gaq(){return this.d}}
A.adc.prototype={
R(){return"SystemUiMode."+this.b}}
A.aFG.prototype={
gmg(){var x=this.ay
return x===$?this.ay=new A.Lp(!1,C.H6,1,null,C.UU,null,!1,!1,!1,100,D.ffo):x},
bnV(){var x=this
if(x.go||x.cx)return
x.go=!0
x.a_o()},
a_o(){var x=0,w=B.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$a_o=B.h(function(d,a0){if(d===1){t.push(a0)
x=u}for(;;)switch(x){case 0:u=4
o=$.e6e
if(o==null)o=B.aF(B.bN("youtube_player has no implementation for this platform. Supported: Android, iOS, macOS, web, Windows, Linux."))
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
return B.b(o.a6b(new A.bUj(n,l,"https://www.youtube-nocookie.com",k,!1,m,B.cy(0,0,100,0,0))),$async$a_o)
case 7:r=a0
if(s.cx){r.p()
x=1
break}s.CW=r
o=s.gaDu().a!==0
if(o)s.bT6(r)
o=s.at
n=r.at
o.push(new B.e3(n,B.N(n).i("e3<1>")).cP(s.gbDw()))
o.push(B.aJB(null,y.D))
n=r.ax
o.push(new B.e3(n,B.N(n).i("e3<1>")).cP(s.gbDI()))
s.as.cL(0,r)
u=2
x=6
break
case 4:u=3
e=t.pop()
q=B.a0(e)
p=new B.aFF(B.n(q))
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
bDx(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null
A:{if(a0 instanceof B.aaZ){e.rP(e.gmg().bXV(!0))
x=e.Q
if((x.a.a&30)===0){w=e.CW
w.toString
for(v=e.ax,u=v.length,t=0;t<v.length;v.length===u||(0,B.I)(v),++t){s=v[t]
w.$2(s.a,s.b)}C.c.a6(v)
x.cL(0,w)}break A}x=a0 instanceof B.acV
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
n=n.bYR(m.c,w,x)}if(q!=null){x=q>0
l=q}else{l=d
x=!1}if(x){e.fx=l
n=n.aPn(B.cy(0,C.l.ac(l*1e6),0,0,0))}k=o===C.RH||o===C.RJ
x=e.gmg()
if(p==null)w=k?1:d
else w=p
v=o===C.vX
u=v?C.UU:d
e.rP(x.bZh(u,v?!1:d,n,w,o))
break A}x=a0 instanceof B.aaz
j=x?a0.a:d
if(x){e.rP(e.gmg().bYa(j))
break A}x=a0 instanceof B.aay
i=x?a0.a:d
if(x){e.rP(e.gmg().bY9(i))
break A}h=a0 instanceof B.a7e
if(h)g=a0.a
else g=d
if(h){e.rP(e.gmg().bXs(g))
break A}if(a0 instanceof B.a4W){e.rP(e.gmg().bXI(!0))
break A}if(a0 instanceof B.a4B){e.z.E(0,d)
break A}h=a0 instanceof B.a90
if(h)g=a0.a
else g=d
if(h){e.rP(e.gmg().aPr(g))
break A}if(a0 instanceof B.adI){x=e.y
if(x.d!=null)x.E(0,new A.aeC(B.cy(0,C.l.ac(a0.a*1e6),0,0,0),a0.b))
x=a0.c
f=x>0&&x!==e.fx
if(!f&&a0.e===e.gmg().x&&a0.d===e.gmg().y)return
n=e.gmg().z
if(f){e.fx=x
n=n.aPn(B.cy(0,C.l.ac(x*1e6),0,0,0))}e.rP(e.gmg().bZ1(a0.e,n,a0.d))}}},
gaDu(){var x,w,v=this.db
if(v==null){v=y.E
x=B.G(D.cfY,v)
C.c.v(x,D.dLm)
x=x.length
w=0
for(;w<x;++w);v=this.db=B.H(y.N,v)}return v},
bT6(d){var x=this.dx
if(x)return
this.dx=!0
B.GN().$1("youtube_player: hiding or intercepting player UI elements is not supported on this platform (web); ignoring.")},
bDJ(d){this.rP(this.gmg().bXM(d))},
bLj(d,e){var x,w=this
if(w.cx)return
if((w.Q.a.a&30)!==0){x=w.CW
if(x!=null)x.$2(d,e)}else w.ax.push(new B.Y(d,e))},
aIT(d){return this.bLj(d,C.kI)},
Rt(d){var x=C.kI
return this.bI9(d)},
bI9(d){var x=0,w=B.l(y.X),v,u=2,t=[],s=this,r,q,p,o,n
var $async$Rt=B.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:o=C.kI
if(s.cx){v=null
x=1
break}u=4
x=7
return B.b(s.Q.a,$async$Rt)
case 7:r=f
x=8
return B.b(J.el7(r,d,o),$async$Rt)
case 8:q=f
v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
q=B.a0(n)
if(q instanceof A.afI){v=null
x=1
break}else if(q instanceof B.iP){v=null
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
return B.k($async$Rt,w)},
b0M(){var x,w=this
if(!w.cy||w.cx)return
w.cy=!1
x=$.bUk
if(x!=null&&x!==w&&!x.cx)x.aIT(D.drB)
$.bUk=w
w.aIT(D.drA)},
a6R(){var x=0,w=B.l(y.x),v,u=this,t
var $async$a6R=B.h(function(d,e){if(d===1)return B.i(e,w)
for(;;)switch(x){case 0:t=J
x=3
return B.b(u.Rt(C.RG),$async$a6R)
case 3:v=t.A(e,!0)
x=1
break
case 1:return B.j(v,w)}})
return B.k($async$a6R,w)},
aI(d){var x,w,v,u=this
if(u.cx)return
u.cx=!0
C.c.a6(u.ax)
if($.bUk===u)$.bUk=null
x=u.Q
w=x.a
if((w.a&30)===0){B.Oo(w,y.y)
x.i9(D.X9)}x=u.as
w=x.a
if((w.a&30)===0){B.Oo(w,y.y)
x.i9(D.X9)}for(x=u.at,w=x.length,v=0;v<x.length;x.length===w||(0,B.I)(x),++v)x[v].T(0)
x=u.CW
if(x!=null)x.p()
x=y.B
A.eqg(new B.aG(u.x.aI(0),u.y.aI(0),u.z.aI(0)),x,x,x)}}
A.afI.prototype={$ibv:1}
A.bvx.prototype={
R(){return"PointerEvents."+this.b}}
A.bwk.prototype={
R(){return"ProgressBarColor."+this.b}}
A.bUl.prototype={}
A.aez.prototype={
aPJ(d,e,f,g){var x=this,w=g==null?x.a:g,v=f==null?x.b:f,u=d==null?x.c:d
return new A.aez(w,v,u,e==null?x.d:e)},
bYR(d,e,f){return this.aPJ(d,null,e,f)},
aPn(d){return this.aPJ(null,d,null,null)},
u(d,e){var x,w=this
if(e==null)return!1
x=!1
if(e instanceof A.aez)if(e.a===w.a)if(e.b===w.b)if(e.c===w.c)x=e.d.a===w.d.a
return x},
gG(d){var x=this
return B.aP(x.a,x.b,x.c,x.d,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)},
n(d){var x=this
return"YoutubeMetaData("+x.a+', "'+x.b+'" by '+x.c+", "+C.m.ah(x.d.a,1e6)+"s)"}}
A.aeC.prototype={
u(d,e){var x
if(e==null)return!1
if(e instanceof A.aeC){x=e.a
x=x.a===this.a.a&&e.b===this.b}else x=!1
return x},
gG(d){return B.aP(this.a,this.b,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)}}
A.Lp.prototype={
w2(d,e,f,g,h,i,j,k,l,m,a0){var x=this,w=f==null?x.a:f,v=m==null?x.b:m,u=l==null?x.c:l,t=k==null?x.d:k,s=d==null?x.e:d,r=i==null?x.f:i,q=e==null?x.r:e,p=h==null?x.w:h,o=g==null?x.x:g,n=a0==null?x.y:a0
return new A.Lp(w,v,u,t,s,r,q,p,o,n,j==null?x.z:j)},
aPr(d){var x=null
return this.w2(x,x,x,x,x,d,x,x,x,x,x)},
bXM(d){var x=null
return this.w2(x,x,d,x,x,x,x,x,x,x,x)},
bXV(d){var x=null
return this.w2(x,x,x,x,d,x,x,x,x,x,x)},
bZh(d,e,f,g,h){var x=null
return this.w2(d,e,x,x,x,x,f,x,g,h,x)},
bYa(d){var x=null
return this.w2(x,x,x,x,x,x,x,x,d,x,x)},
bY9(d){var x=null
return this.w2(x,x,x,x,x,x,x,d,x,x,x)},
bXs(d){var x=null
return this.w2(d,x,x,x,x,x,x,x,x,x,x)},
bXI(d){var x=null
return this.w2(x,d,x,x,x,x,x,x,x,x,x)},
bZ1(d,e,f){var x=null
return this.w2(x,x,x,d,x,x,e,x,x,x,f)},
u(d,e){var x=this
if(e==null)return!1
return e instanceof A.Lp&&e.a===x.a&&e.b===x.b&&e.c===x.c&&e.d==x.d&&e.e===x.e&&e.f==x.f&&e.r===x.r&&e.w===x.w&&e.x===x.x&&e.y===x.y&&e.z.u(0,x.z)},
gG(d){var x=this
return B.aP(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,x.x,x.y,x.z,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)},
n(d){var x=this
return"YoutubePlayerValue("+x.b.n(0)+", rate: "+B.n(x.c)+", fullscreen: "+x.a+", muted: "+x.x+", volume: "+x.y+", error: "+x.e.n(0)+", "+x.z.n(0)+")"}}
A.aeB.prototype={
K(){return new A.ao5(B.a([],y.F),null)}}
A.ao5.prototype={
gx3(){this.a.toString
return!1},
a2(){this.b6L()
this.SI(this.a.c)},
b2(d){var x,w,v,u=this
u.be(d)
x=d.c
w=u.a.c
if(x!==w){u.d=null
u.SI(w)}w=u.a
v=w.c
if(x!==v){u.aEW()
u.ajr()}else if(!d.f.u(0,w.f)){x=u.d
if(x!=null){w=u.a.f
x=x.e
x===$&&B.f()
x.style.backgroundColor=B.e8d(w)}}u.a.toString},
SI(d){return this.bdr(d)},
bdr(d){var x=0,w=B.l(y.H),v,u=this,t,s
var $async$SI=B.h(function(e,f){if(e===1)return B.i(f,w)
for(;;)switch(x){case 0:s=u.a
s.toString
d.id=!1
d.k1=s.f
d.bnV()
x=3
return B.b(d.as.a,$async$SI)
case 3:t=f
if(u.c==null||d!==u.a.c){x=1
break}u.l(new A.dwW(u,t))
case 1:return B.j(v,w)}})
return B.k($async$SI,w)},
b6(){this.bL()
this.aEW()
this.ajr()},
a3R(){var x,w,v,u,t=this
for(x=t.e,w=x.length,v=t.gajq(),u=0;u<x.length;x.length===w||(0,B.I)(x),++u)x[u].W(0,v)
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
for(x=t.e,v=t.gajq();w!=null;){u=w.d
u.af(0,v)
x.push(u)
u=w.c
u.toString
w=B.nk(u,null)}},
ajr(){var x=this,w=!0
if(x.c!=null)if(!x.f)w=!x.a.c.cy
if(w)return
x.f=!0
$.ey.p1$.push(new A.dwX(x))},
bSI(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.c
m.toString
if(!B.m8(m).a)return 0
x=o.c.gav()
if(!(x instanceof B.av)||x.y==null||x.fy==null)return 0
m=x.bP(0,n)
w=x.gM(0)
v=B.jM(m,new B.af(0,0,0+w.a,0+w.b))
u=(v.c-v.a)*(v.d-v.b)
if(u<=0)return 0
m=o.c
m.toString
m=B.nq(m).gA4()
w=$.jY()
t=w.d
m=m.fq(0,t==null?w.gf_():t)
s=v.fZ(new B.af(0,0,0+m.a,0+m.b))
m=o.c
m.toString
r=B.nk(m,n)
for(;;){if(r!=null)m=!(s.a>=s.c||s.b>=s.d)
else m=!1
if(!m)break
q=r.c.gav()
if(q instanceof B.av){m=q.fy!=null
p=q}else{p=n
m=!1}if(m){m=p.bP(0,n)
w=p.fy
if(w==null)w=B.aF(B.aS("RenderBox was not laid out: "+B.ax(p).n(0)+"#"+B.dt(p)))
s=s.fZ(B.jM(m,new B.af(0,0,0+w.a,0+w.b)))}m=r.c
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
v.push(new B.dI(B.a8a(B.a5(["id",x.a],y.N,y.S),C.rI,"np.com.sarbagyastha.youtube_player/web"),s))}u=t.a
return new E.iZ(u.d,new B.fX(w,!0,new B.aN(C.V,s,C.c0,C.v,v,s),s),s)}}
A.apE.prototype={
a2(){this.a7()
this.a.toString},
i0(){var x=this.j3$
if(x!=null){x.an()
x.ey()
this.j3$=null}this.q4()}}
A.az8.prototype={
lj(){var x=this.c
if(x!=null)x.T(0)
this.b.sB(0,!1)},
p(){var x=this.c
if(x!=null)x.T(0)
x=this.b
x.a1$=$.aD()
x.Y$=0}}
A.az9.prototype={
dG(d){return d.f!==this.f}}
A.aFE.prototype={}
A.awa.prototype={$ibUi:1}
A.aeA.prototype={
K(){var x=y.z
return new A.ao4(new B.c8(null,x),new B.c8(null,x),C.H6,null)}}
A.ao4.prototype={
ga2c(){var x=this.d
if(x===$){this.a.toString
x=this.d=new A.az8(C.xX,new B.eg(!0,$.aD()))}return x},
ga0n(){var x=this,w=x.e
return w===$?x.e=new A.awa(x.gbnW(),x.gboQ(),!1,$.aD()):w},
gx3(){this.a.toString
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
w.y=C.H6}w.a.toString},
b6(){var x,w,v,u=this
u.bL()
x=u.c
x.toString
w=B.ab(x,C.k4,y.w).w.gjv(0)
v=u.z
u.z=w
if(v!=null)if(v!==w)u.a.toString
return},
bE3(d){var x,w=this,v=d.a,u=w.ga0n(),t=u.a
if(v!==t){u.y=v
u.sB(0,v)
w.a.toString}x=d.b
A:{if(C.vX===x){if(w.y!==C.vX){$.dTC=w
v=w.ga2c()
u=v.c
if(u!=null)u.T(0)
v.c=B.cA(v.a,v.gc2p())}break A}if(C.aqq===x||C.RI===x||C.aqp===x){v=w.ga2c()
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
A:{break A}return new B.h5(new A.aFE(x,new A.az9(w,new A.aeB(u,e,C.asL,t.ax.k2,!1,!0,null,v.f),null),null),v.r)},
A(d){this.FX(d)
return new B.f6(this.ga0n(),new A.dwY(this),null,null,y.A)},
p(){var x=this,w=x.x
if(w!=null)w.T(0)
if($.dTC===x)$.dTC=null
w=x.ga0n()
w.a1$=$.aD()
w.Y$=0
x.ga2c().p()
x.a5()}}
A.apF.prototype={
a2(){this.a7()
this.a.toString},
i0(){var x=this.j3$
if(x!=null){x.an()
x.ey()
this.j3$=null}this.q4()}}
A.oK.prototype={
n(d){return"PlayerElement("+this.a+")"},
gbK(d){return this.a}}
A.bgf.prototype={
R(){return"FullscreenOrientation."+this.b}}
A.bUj.prototype={}
var z=a.updateTypes(["~()","a9<~>()","C(oi)","oi()","~(qP)","~(C)","~(Lp)","~({lock!C})"])
A.bgo.prototype={
$1(d){var x=this,w=x.a,v=x.b
if(d===0)w.cL(0,new B.aG(v.gB(0),x.c.gB(0),x.d.gB(0)))
else{v=v.c
if(v==null)v=x.c.c
w.i9(new B.XT(v==null?x.d.c:v,d))}},
$S:29}
A.cuB.prototype={
$0(){},
$S:0}
A.dL9.prototype={
$2(d,e){var x=this.a,w=x.a
return x.a=B.a6(w,d,e)},
$S:31}
A.b3r.prototype={
$1(d){return d.a===this.a.a},
$S:z+2}
A.b3s.prototype={
$0(){return C.c.gN(D.pb)},
$S:z+3}
A.dwW.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.dwX.prototype={
$1(d){var x,w=this.a
w.f=!1
if(w.c==null)return
if(!w.a.c.cy)w.a3R()
else if(w.bSI()>=0.5){w.a.c.b0M()
w.a3R()}else if(w.e.length===0){x=w.r
if(x!=null)x.T(0)
w.r=B.cA(C.hm,w.gajq())}},
$S:5}
A.dwY.prototype={
$3(d,e,f){var x=this.a
x.a.toString
x=x.bft(d,1.7777777777777777)
return x},
$S:1121};(function aliases(){var x=A.apE.prototype
x.b6L=x.a2
x=A.apF.prototype
x.b6M=x.a2})();(function installTearOffs(){var x=a._instance_0u,w=a._instance_1u,v=a.installInstanceTearOff
x(A.ajm.prototype,"gbrV","a0H",1)
var u
w(u=A.aFG.prototype,"gbDw","bDx",4)
w(u,"gbDI","bDJ",5)
x(A.ao5.prototype,"gajq","ajr",0)
x(A.az8.prototype,"gc2p","lj",0)
w(u=A.ao4.prototype,"gaFZ","bE3",6)
v(u,"gbnW",0,0,null,["$1$lock"],["bnX"],7,0,0)
x(u,"gboQ","boR",0)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(B.c0,[A.bgo,A.b3r,A.dwX,A.dwY])
w(B.X,[A.Yc,A.aeB,A.aeA])
w(B.a7,[A.ajm,A.apE,A.apF])
w(B.ck,[A.cuB,A.b3s,A.dwW])
v(A.dL9,B.cK)
w(B.Q,[A.oi,A.mr,A.aFG,A.afI,A.bUl,A.aez,A.aeC,A.Lp,A.az8,A.oK,A.bUj])
w(B.fk,[A.adc,A.bvx,A.bwk,A.bgf])
v(A.ao5,A.apE)
v(A.az9,B.cN)
v(A.aFE,B.qz)
v(A.awa,B.eg)
v(A.ao4,A.apF)
x(A.apE,B.zQ)
x(A.apF,B.zQ)})()
B.bF(b.typeUniverse,JSON.parse('{"Yc":{"X":[],"m":[]},"ajm":{"a7":["Yc"]},"afI":{"bv":[]},"aeB":{"X":[],"m":[]},"ao5":{"a7":["aeB"]},"az9":{"cN":[],"cO":[],"m":[]},"bUi":{"b6":[]},"aFE":{"qz":["bUi"],"cN":[],"cO":[],"m":[],"qz.T":"bUi"},"awa":{"eg":["C"],"bUi":[],"b6":[]},"aeA":{"X":[],"m":[]},"ao4":{"a7":["aeA"]}}'))
var y=(function rtii(){var x=B.K
return{P:x("q<HK>"),r:x("q<+(m3,L<Q?>)>"),F:x("q<nZ>"),b:x("q<nn<Q?>>"),s:x("q<c>"),p:x("q<m>"),a:x("q<tk<@>>"),z:x("c8<a7<X>>"),w:x("d5"),D:x("eXw"),K:x("Q"),E:x("oK"),N:x("c"),O:x("z<c>"),A:x("f6<C>"),y:x("aFH"),t:x("eX<Lp>"),v:x("eX<aeC>"),n:x("eX<~>"),Y:x("bC<aFH>"),G:x("aT<aFH>"),x:x("C"),B:x("@"),S:x("o"),X:x("Q?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.X9=new A.afI()
D.a0z=new B.O(5,2,5,2)
D.fol=new A.bgf(0,"landscape")
D.bow=new B.ag(62272,"MaterialIcons",!1)
D.box=new B.ag(62274,"MaterialIcons",!1)
D.c0G=x([C.CT,C.CU],y.P)
D.aOy=new A.oi("iniciante","Para Iniciantes","videoaulas_iniciante",C.bj,C.ch,!1)
D.aOx=new A.oi("areas","\xc1reas do Direito","videoaulas_areas_direito",C.o,C.e8,!0)
D.aOw=new A.oi("oab-primeira-fase","OAB 1\xaa Fase","videoaulas_oab_primeira_fase",C.cD,C.kA,!0)
D.aOz=new A.oi("oab-segunda-fase","OAB 2\xaa Fase","videoaulas_oab_segunda_fase",C.fJ,C.OA,!0)
D.pb=x([D.aOy,D.aOx,D.aOw,D.aOz],B.K("q<oi>"))
D.a70=x([C.xU],y.P)
D.drn=new A.oK("youtubeLogo")
D.drm=new A.oK("watchOnYoutube")
D.drk=new A.oK("title")
D.drc=new A.oK("channel")
D.drj=new A.oK("shareButton")
D.drl=new A.oK("watchLaterButton")
D.dre=new A.oK("copyLinkButton")
D.drh=new A.oK("moreVideos")
D.dri=new A.oK("relatedVideo")
D.drf=new A.oK("endScreen")
D.drg=new A.oK("infoCards")
D.drd=new A.oK("contextMenu")
D.cfY=x([D.drn,D.drm,D.drk,D.drc,D.drj,D.drl,D.dre,D.drh,D.dri,D.drf,D.drg,D.drd],B.K("q<oK>"))
D.cDy=x([" | "," \u2013 "," \u2014 "," - "],y.s)
D.cFv=x(["http://","https://","www.","inscreva","inscricoes","inscricao","adquira","compre","membros","instagram","telegram","whatsapp","cupom","desconto","link na descricao","primeiros passos no direito: o metodo","videos exclusivos","inclui resumos, mapa mental, flashcards e questoes comentadas"],y.s)
D.drA=new B.m3(6,"playVideo")
D.drB=new B.m3(7,"pauseVideo")
D.fow=new A.bvx(1,"initial")
D.foy=new A.bwk(1,"white")
D.dLm=new B.c5(C.cO,0,B.K("c5<oK>"))
D.dQZ=new A.adc(2,"immersiveSticky")
D.au4=new A.adc(3,"edgeToEdge")
D.dR_=new A.adc(4,"manual")
D.f6s=new B.z("videoaulas-girar-tela",y.O)
D.f7M=new B.z("videoaulas-player-inline",y.O)
D.ffo=new A.aez("","","",C.Z)
D.ffp=new A.bUl("pt","pt")})();(function staticFields(){$.bUk=null
$.dTC=null})()};
(a=>{a["OvGvVTK/J3hm5hxtdWkqFXiyylM="]=a.current})($__dart_deferred_initializers__);