((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
eGe(d,e,f,g){var x=e.i("@<0>").cw(f).cw(g),w=new B.b1($.bc,x.i("b1<+(1,2,3)>")),v=new B.tV(d.a,e.i("tV<0>")),u=new B.tV(d.b,f.i("tV<0>")),t=new B.tV(d.c,g.i("tV<0>"))
B.emE(B.a([v,u,t],y.a),new A.boc(new B.vD(w,x.i("vD<+(1,2,3)>")),v,u,t))
return w},
boc:function boc(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Zx:function Zx(d,e,f){this.c=d
this.d=e
this.a=f},
amE:function amE(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
cG1:function cG1(){},
qM(d){var x=d==null?null:C.b.q(J.a0(d))
return x==null?"":x},
eaA(d){var x
if(typeof d=="number")x=C.k.aa(d)
else{x=B.bb(A.qM(d),null)
if(x==null)x=0}return x},
a58(d){var x={}
x.a=d.toLowerCase()
F.mL.ar(0,new A.e_l(x))
return C.b.q(x.a)},
eBQ(d){var x=A.qM(d),w=B.U("\\s+",!0,!1,!1,!1),v=B.a5(x,w," ")
x=v.length
if(x===0)return""
if(C.c.aN(D.cN1,C.b.gdZ(A.a58(v))))return""
return x>900?C.b.q(C.b.a_(v,0,897))+"...":v},
eBR(d,e,f){var x,w,v,u,t,s=C.b.q(f)
for(x=0;x<4;++x){w=C.b.cc(s,D.cL1[x])
if(w>12){v=C.b.q(C.b.a_(s,0,w))
s=v
break}}u=B.U("[.!?]+$",!0,!1,!1,!1)
s=B.a5(s,u,"")
if(s.length===0)s="o tema desta aula"
t=C.b.q(d)
if(t.length===0)t="Direito"
return(e==="iniciante"?"Nesta aula introdut\xf3ria de "+t+", voc\xea estuda "+s+" em linguagem direta, sem pressupor base anterior.":"Nesta aula de "+t+", voc\xea estuda "+s+" com foco no que precisa ser compreendido e aplicado.")+" O conte\xfado organiza o conceito, os elementos essenciais e a aplica\xe7\xe3o pr\xe1tica do tema, para revisar com seguran\xe7a e ligar a teoria aos casos e \xe0s quest\xf5es."},
bb5(d,e){var x,w,v,u,t,s,r,q,p="catalogo",o=A.qM(e.h(0,"video_id")),n=A.qM(e.h(0,"thumb")).length!==0?A.qM(e.h(0,"thumb")):A.qM(e.h(0,"thumbnail"))
if(n.length===0&&o.length!==0)n="https://i.ytimg.com/vi/"+o+"/hqdefault.jpg"
x=A.qM(e.h(0,p)).length===0?d:A.qM(e.h(0,p))
w=A.qM(e.h(0,"id")).length===0?o:A.qM(e.h(0,"id"))
v=A.qM(e.h(0,"titulo"))
u=A.qM(e.h(0,"area")).length===0?"Fundamentos do Direito":A.qM(e.h(0,"area"))
t=e.h(0,"ordem")
t=A.eaA(t==null?e.h(0,"numero"):t)
s=e.h(0,"duracao_segundos")
s=A.eaA(s==null?e.h(0,"duracao_seg"):s)
r=A.qM(e.h(0,"canal"))
q=C.b.q(A.eBQ(e.h(0,"sobre_aula")))
if(q.length===0)q=A.eBR(u,x,v)
return new A.mM(x,w,o,v,u,n,r,q,A.a58(v+" "+u+" "+r),t,s)},
e_l:function e_l(d){this.a=d},
oQ:function oQ(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.d=f
_.e=g
_.f=h
_.r=i},
mM:function mM(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
bb6:function bb6(d){this.a=d},
bb7:function bb7(){},
eqH(d){var x,w,v=B.a([],y.s)
for(x=d.length,w=0;w<x;++w)v.push(d[w].p(0))
return v},
aJE(d){var x=0,w=B.m(y.H)
var $async$aJE=B.i(function(e,f){if(e===1)return B.j(f,w)
for(;;)switch(x){case 0:x=2
return B.b(C.fj.ez("SystemChrome.setPreferredOrientations",A.eqH(d),y.H),$async$aJE)
case 2:return B.k(null,w)}})
return B.l($async$aJE,w)},
afT(d){var x=0,w=B.m(y.H),v
var $async$afT=B.i(function(e,f){if(e===1)return B.j(f,w)
for(;;)switch(x){case 0:v=y.H
x=d!==D.dZy?2:4
break
case 2:x=5
return B.b(C.fj.ez("SystemChrome.setEnabledSystemUIMode",d.P(),v),$async$afT)
case 5:x=3
break
case 4:null.toString
x=6
return B.b(C.fj.ez("SystemChrome.setEnabledSystemUIOverlays",A.eqH(null),v),$async$afT)
case 6:case 3:return B.k(null,w)}})
return B.l($async$afT,w)},
afX:function afX(d,e){this.a=d
this.b=e},
aLl:function aLl(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
aiM:function aiM(){},
bDB:function bDB(d,e){this.a=d
this.b=e},
bEr:function bEr(d,e){this.a=d
this.b=e},
c1s:function c1s(d,e){this.b=d
this.x=e},
ahz:function ahz(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ahC:function ahC(d,e){this.a=d
this.b=e},
Mr:function Mr(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
ahB:function ahB(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
arB:function arB(d,e){var _=this
_.d=null
_.e=d
_.f=!1
_.r=null
_.jl$=e
_.c=_.a=null},
dLS:function dLS(d,e){this.a=d
this.b=e},
dLT:function dLT(d){this.a=d},
atY:function atY(){},
aEv:function aEv(d,e){this.a=d
this.b=e
this.c=null},
aEw:function aEw(d,e,f){this.f=d
this.b=e
this.a=f},
aLj:function aLj(d,e,f){this.f=d
this.b=e
this.a=f},
aBe:function aBe(d,e,f,g){var _=this
_.w=d
_.x=e
_.y=!1
_.a=f
_.Y$=0
_.a4$=g
_.bc$=_.bm$=0},
ahA:function ahA(d,e){this.c=d
this.a=e},
arA:function arA(d,e,f,g){var _=this
_.e=_.d=$
_.f=d
_.r=e
_.x=_.w=null
_.y=f
_.z=null
_.jl$=g
_.c=_.a=null},
dLU:function dLU(d){this.a=d},
atZ:function atZ(){},
ph:function ph(d){this.a=d},
bo3:function bo3(d,e){this.a=d
this.b=e},
c1q:function c1q(d,e,f,g,h,i,j){var _=this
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
A=a.updateHolder(c[121],A)
D=c[1014]
E=c[292]
F=c[456]
A.Zx.prototype={
J(){return new A.amE()},
gaq(){return this.d}}
A.amE.prototype={
a1(){var x,w,v,u,t,s=null
this.a7()
x=this.a.c
w=$.bc
v=y.G
u=y.Y
t=new A.aLl(D.foZ,s,s,s,x,new B.fa(s,s,y.t),new B.fa(s,s,y.v),new B.fa(s,s,y.n),new B.bJ(new B.b1(w,v),u),new B.bJ(new B.b1(w,v),u),B.a([],y.b),B.a([],y.r))
t.f=x
t.cy=!0
this.d=t
B.KD("youtube_interno",s)},
a21(){var x=0,w=B.m(y.H),v=this,u
var $async$a21=B.i(function(d,e){if(d===1)return B.j(e,w)
for(;;)switch(x){case 0:u=!v.e
v.e=u
x=2
return B.b(A.aJE(u?D.c79:D.a8s),$async$a21)
case 2:if(v.c!=null)v.l(new A.cG1())
return B.k(null,w)}})
return B.l($async$a21,w)},
m(){A.aJE(D.a8s)
var x=this.d
if(x!=null)x.aM(0)
this.Z()},
A(d){var x,w,v,u=null,t=this.d
t.toString
x=C.C.j(0.62)
w=this.e
v=w?"Voltar a tela em p\xe9":"Girar a tela"
return new B.aK(C.Q,u,C.Y,C.t,B.a([new A.ahA(t,u),B.b8(10,B.b3(!1,C.H,!0,u,B.bd(u,u,u,u,B.am(w?D.bs7:D.bs8,C.f,u,u,u,u),u,D.ffS,this.gbwx(),u,u,u,v,u),C.h,x,0,u,u,C.b8,u,u,C.T),u,u,u,10,u,u)],y.p),D.fhc)}}
A.oQ.prototype={
gaq(){return this.b}}
A.mM.prototype={
gwp(){return C.c.eT(D.px,new A.bb6(this),new A.bb7())},
gdz(){var x,w,v,u=this.z
if(u<=0)return""
x=C.m.ai(u,3600)
w=C.m.ai(C.m.a2(u,3600),60)
v=C.m.a2(u,60)
return x>0?""+x+":"+C.b.aP(C.m.p(w),2,"0")+":"+C.b.aP(C.m.p(v),2,"0"):""+w+":"+C.b.aP(C.m.p(v),2,"0")},
gaq(){return this.d}}
A.afX.prototype={
P(){return"SystemUiMode."+this.b}}
A.aLl.prototype={
gmw(){var x=this.ay
return x===$?this.ay=new A.Mr(!1,C.Hz,1,null,C.W4,null,!1,!1,!1,100,D.foY):x},
bsw(){var x=this
if(x.go||x.cx)return
x.go=!0
x.a0H()},
a0H(){var x=0,w=B.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$a0H=B.i(function(d,a0){if(d===1){t.push(a0)
x=u}for(;;)switch(x){case 0:u=4
o=$.elZ
if(o==null)o=B.az(B.bU("youtube_player has no implementation for this platform. Supported: Android, iOS, macOS, web, Windows, Linux."))
n=s.a
m=s.gaFX()
l=B.N(m).i("bs<2>")
B.cw(new B.bs(m,l),l.i("L.E"))
l=s.f
m=s.id
k=s.k1
j=y.N
i=y.K
h=B.K(j,i)
h.n(0,"autoplay",0)
h.n(0,"mute",0)
h.n(0,"cc_lang_pref",n.b)
h.n(0,"cc_load_policy",1)
h.n(0,"color","white")
g=!m
h.n(0,"controls",g?1:0)
h.n(0,"disablekb",m?1:0)
h.n(0,"fs",g?1:0)
h.n(0,"hl",n.x)
h.n(0,"iv_load_policy",1)
h.n(0,"loop",0)
h.n(0,"playsinline",1)
h.n(0,"rel",1)
n=B.ci(h,j,i)
m=m?"none":"initial"
x=7
return B.b(o.a7X(new A.c1q(n,l,"https://www.youtube-nocookie.com",k,!1,m,B.cI(0,0,100,0,0))),$async$a0H)
case 7:r=a0
if(s.cx){r.m()
x=1
break}s.CW=r
o=s.gaFX().a!==0
if(o)s.bYQ(r)
o=s.at
n=r.at
o.push(new B.ef(n,B.N(n).i("ef<1>")).cZ(s.gbIB()))
o.push(B.aPE(null,y.D))
n=r.ax
o.push(new B.ef(n,B.N(n).i("ef<1>")).cZ(s.gbIM()))
s.as.cV(0,r)
u=2
x=6
break
case 4:u=3
e=t.pop()
q=B.a3(e)
p=new B.aLk(B.n(q))
s.tg(s.gmw().aSx(p))
x=6
break
case 3:x=2
break
case 6:case 1:return B.k(v,w)
case 2:return B.j(t.at(-1),w)}})
return B.l($async$a0H,w)},
tg(d){var x=this
if(x.cx||d.u(0,x.gmw()))return
x.ay=d
x.x.E(0,d)},
bIC(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null
A:{if(a0 instanceof B.ado){e.tg(e.gmw().c2O(!0))
x=e.Q
if((x.a.a&30)===0){w=e.CW
w.toString
for(v=e.ax,u=v.length,t=0;t<v.length;v.length===u||(0,B.J)(v),++t){s=v[t]
w.$2(s.a,s.b)}C.c.a9(v)
x.cV(0,w)}break A}x=a0 instanceof B.afz
r=d
q=d
p=d
if(x){o=a0.a
r=a0.b
q=a0.c
p=a0.d}else o=d
if(x){n=e.gmw().z
if(r!=null){x=r.a.length!==0
m=r}else{m=d
x=!1}if(x){x=m.a
w=m.b
n=n.c3N(m.c,w,x)}if(q!=null){x=q>0
l=q}else{l=d
x=!1}if(x){e.fx=l
n=n.aSt(B.cI(0,C.k.a6(l*1e6),0,0,0))}k=o===C.Ss||o===C.Su
x=e.gmw()
if(p==null)w=k?1:d
else w=p
v=o===C.w3
u=v?C.W4:d
e.tg(x.c4g(u,v?!1:d,n,w,o))
break A}x=a0 instanceof B.acT
j=x?a0.a:d
if(x){e.tg(e.gmw().c33(j))
break A}x=a0 instanceof B.acS
i=x?a0.a:d
if(x){e.tg(e.gmw().c32(i))
break A}h=a0 instanceof B.a93
if(h)g=a0.a
else g=d
if(h){e.tg(e.gmw().c2k(g))
break A}if(a0 instanceof B.a6y){e.tg(e.gmw().c2B(!0))
break A}if(a0 instanceof B.a6e){e.z.E(0,d)
break A}h=a0 instanceof B.abc
if(h)g=a0.a
else g=d
if(h){e.tg(e.gmw().aSx(g))
break A}if(a0 instanceof B.agt){x=e.y
if(x.d!=null)x.E(0,new A.ahC(B.cI(0,C.k.a6(a0.a*1e6),0,0,0),a0.b))
x=a0.c
f=x>0&&x!==e.fx
if(!f&&a0.e===e.gmw().x&&a0.d===e.gmw().y)return
n=e.gmw().z
if(f){e.fx=x
n=n.aSt(B.cI(0,C.k.a6(x*1e6),0,0,0))}e.tg(e.gmw().c3Z(a0.e,n,a0.d))}}},
gaFX(){var x,w,v=this.db
if(v==null){v=y.E
x=B.I(D.cmN,v)
C.c.v(x,D.dTE)
x=x.length
w=0
for(;w<x;++w);v=this.db=B.K(y.N,v)}return v},
bYQ(d){var x=this.dx
if(x)return
this.dx=!0
B.HF().$1("youtube_player: hiding or intercepting player UI elements is not supported on this platform (web); ignoring.")},
bIN(d){this.tg(this.gmw().c2F(d))},
bQE(d,e){var x,w=this
if(w.cx)return
if((w.Q.a.a&30)!==0){x=w.CW
if(x!=null)x.$2(d,e)}else w.ax.push(new B.W(d,e))},
aLz(d){return this.bQE(d,C.kT)},
SA(d){var x=C.kT
return this.bNo(d)},
bNo(d){var x=0,w=B.m(y.X),v,u=2,t=[],s=this,r,q,p,o,n
var $async$SA=B.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:o=C.kT
if(s.cx){v=null
x=1
break}u=4
x=7
return B.b(s.Q.a,$async$SA)
case 7:r=f
x=8
return B.b(J.eB4(r,d,o),$async$SA)
case 8:q=f
v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
q=B.a3(n)
if(q instanceof A.aiM){v=null
x=1
break}else if(q instanceof B.j5){v=null
x=1
break}else if(q instanceof B.zC){v=null
x=1
break}else throw n
x=6
break
case 3:x=2
break
case 6:case 1:return B.k(v,w)
case 2:return B.j(t.at(-1),w)}})
return B.l($async$SA,w)},
b4_(){var x,w=this
if(!w.cy||w.cx)return
w.cy=!1
x=$.c1r
if(x!=null&&x!==w&&!x.cx)x.aLz(D.dzp)
$.c1r=w
w.aLz(D.dzo)},
a8E(){var x=0,w=B.m(y.x),v,u=this,t
var $async$a8E=B.i(function(d,e){if(d===1)return B.j(e,w)
for(;;)switch(x){case 0:t=J
x=3
return B.b(u.SA(C.Sr),$async$a8E)
case 3:v=t.D(e,!0)
x=1
break
case 1:return B.k(v,w)}})
return B.l($async$a8E,w)},
aM(d){var x,w,v,u=this
if(u.cx)return
u.cx=!0
C.c.a9(u.ax)
if($.c1r===u)$.c1r=null
x=u.Q
w=x.a
if((w.a&30)===0){B.Pt(w,y.y)
x.ir(D.Yo)}x=u.as
w=x.a
if((w.a&30)===0){B.Pt(w,y.y)
x.ir(D.Yo)}for(x=u.at,w=x.length,v=0;v<x.length;x.length===w||(0,B.J)(x),++v)x[v].V(0)
x=u.CW
if(x!=null)x.m()
x=y.B
A.eGe(new B.aJ(u.x.aM(0),u.y.aM(0),u.z.aM(0)),x,x,x)}}
A.aiM.prototype={$ibE:1}
A.bDB.prototype={
P(){return"PointerEvents."+this.b}}
A.bEr.prototype={
P(){return"ProgressBarColor."+this.b}}
A.c1s.prototype={}
A.ahz.prototype={
aSP(d,e,f,g){var x=this,w=g==null?x.a:g,v=f==null?x.b:f,u=d==null?x.c:d
return new A.ahz(w,v,u,e==null?x.d:e)},
c3N(d,e,f){return this.aSP(d,null,e,f)},
aSt(d){return this.aSP(null,d,null,null)},
u(d,e){var x,w=this
if(e==null)return!1
x=!1
if(e instanceof A.ahz)if(e.a===w.a)if(e.b===w.b)if(e.c===w.c)x=e.d.a===w.d.a
return x},
gG(d){var x=this
return B.aU(x.a,x.b,x.c,x.d,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)},
p(d){var x=this
return"YoutubeMetaData("+x.a+', "'+x.b+'" by '+x.c+", "+C.m.ai(x.d.a,1e6)+"s)"}}
A.ahC.prototype={
u(d,e){var x
if(e==null)return!1
if(e instanceof A.ahC){x=e.a
x=x.a===this.a.a&&e.b===this.b}else x=!1
return x},
gG(d){return B.aU(this.a,this.b,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)}}
A.Mr.prototype={
wv(d,e,f,g,h,i,j,k,l,m,a0){var x=this,w=f==null?x.a:f,v=m==null?x.b:m,u=l==null?x.c:l,t=k==null?x.d:k,s=d==null?x.e:d,r=i==null?x.f:i,q=e==null?x.r:e,p=h==null?x.w:h,o=g==null?x.x:g,n=a0==null?x.y:a0
return new A.Mr(w,v,u,t,s,r,q,p,o,n,j==null?x.z:j)},
aSx(d){var x=null
return this.wv(x,x,x,x,x,d,x,x,x,x,x)},
c2F(d){var x=null
return this.wv(x,x,d,x,x,x,x,x,x,x,x)},
c2O(d){var x=null
return this.wv(x,x,x,x,d,x,x,x,x,x,x)},
c4g(d,e,f,g,h){var x=null
return this.wv(d,e,x,x,x,x,f,x,g,h,x)},
c33(d){var x=null
return this.wv(x,x,x,x,x,x,x,x,d,x,x)},
c32(d){var x=null
return this.wv(x,x,x,x,x,x,x,d,x,x,x)},
c2k(d){var x=null
return this.wv(d,x,x,x,x,x,x,x,x,x,x)},
c2B(d){var x=null
return this.wv(x,d,x,x,x,x,x,x,x,x,x)},
c3Z(d,e,f){var x=null
return this.wv(x,x,x,d,x,x,e,x,x,x,f)},
u(d,e){var x=this
if(e==null)return!1
return e instanceof A.Mr&&e.a===x.a&&e.b===x.b&&e.c===x.c&&e.d==x.d&&e.e===x.e&&e.f==x.f&&e.r===x.r&&e.w===x.w&&e.x===x.x&&e.y===x.y&&e.z.u(0,x.z)},
gG(d){var x=this
return B.aU(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,x.x,x.y,x.z,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)},
p(d){var x=this
return"YoutubePlayerValue("+x.b.p(0)+", rate: "+B.n(x.c)+", fullscreen: "+x.a+", muted: "+x.x+", volume: "+x.y+", error: "+x.e.p(0)+", "+x.z.p(0)+")"}}
A.ahB.prototype={
J(){return new A.arB(B.a([],y.F),null)}}
A.arB.prototype={
gxv(){this.a.toString
return!1},
a1(){this.bbd()
this.TW(this.a.c)},
aI(d){var x,w,v,u=this
u.aS(d)
x=d.c
w=u.a.c
if(x!==w){u.d=null
u.TW(w)}w=u.a
v=w.c
if(x!==v){u.aHt()
u.alH()}else if(!d.f.u(0,w.f)){x=u.d
if(x!=null){w=u.a.f
x=x.e
x===$&&B.e()
x.style.backgroundColor=B.eo1(w)}}u.a.toString},
TW(d){return this.bi_(d)},
bi_(d){var x=0,w=B.m(y.H),v,u=this,t,s
var $async$TW=B.i(function(e,f){if(e===1)return B.j(f,w)
for(;;)switch(x){case 0:s=u.a
s.toString
d.id=!1
d.k1=s.f
d.bsw()
x=3
return B.b(d.as.a,$async$TW)
case 3:t=f
if(u.c==null||d!==u.a.c){x=1
break}u.l(new A.dLS(u,t))
case 1:return B.k(v,w)}})
return B.l($async$TW,w)},
ah(){this.b5()
this.aHt()
this.alH()},
a5u(){var x,w,v,u,t=this
for(x=t.e,w=x.length,v=t.galG(),u=0;u<x.length;x.length===w||(0,B.J)(x),++u)x[u].T(0,v)
C.c.a9(x)
x=t.r
if(x!=null)x.V(0)
t.r=null},
aHt(){var x,w,v,u,t=this
t.a5u()
x=t.a.c.cy
if(!x)return
x=t.c
x.toString
w=B.n_(x,null)
for(x=t.e,v=t.galG();w!=null;){u=w.d
u.aj(0,v)
x.push(u)
u=w.c
u.toString
w=B.n_(u,null)}},
alH(){var x=this,w=!0
if(x.c!=null)if(!x.f)w=!x.a.c.cy
if(w)return
x.f=!0
$.eD.p1$.push(new A.dLT(x))},
bYo(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.c
m.toString
if(!B.n5(m).a)return 0
x=o.c.gaA()
if(!(x instanceof B.ax)||x.y==null||x.fy==null)return 0
m=x.bV(0,n)
w=x.gO(0)
v=B.k4(m,new B.ac(0,0,0+w.a,0+w.b))
u=(v.c-v.a)*(v.d-v.b)
if(u<=0)return 0
m=o.c
m.toString
m=B.nP(m).gAA()
w=$.ki()
t=w.d
m=m.fA(0,t==null?w.gfd():t)
s=v.h5(new B.ac(0,0,0+m.a,0+m.b))
m=o.c
m.toString
r=B.n_(m,n)
for(;;){if(r!=null)m=!(s.a>=s.c||s.b>=s.d)
else m=!1
if(!m)break
q=r.c.gaA()
if(q instanceof B.ax){m=q.fy!=null
p=q}else{p=n
m=!1}if(m){m=p.bV(0,n)
w=p.fy
if(w==null)w=B.az(B.aX("RenderBox was not laid out: "+B.aB(p).p(0)+"#"+B.dE(p)))
s=s.h5(B.k4(m,new B.ac(0,0,0+w.a,0+w.b)))}m=r.c
m.toString
r=B.n_(m,n)}if(s.gae(0))return 0
return(s.c-s.a)*(s.d-s.b)/u},
m(){this.a5u()
this.Z()},
A(d){var x,w,v,u,t=this,s=null
t.GD(d)
x=t.d
w=t.a.f
v=B.a([],y.p)
if(x!=null){t.a.toString
v.push(new B.da(B.aad(B.a6(["id",x.a],y.N,y.S),C.t4,"np.com.sarbagyastha.youtube_player/web"),s))}u=t.a
return new E.jj(u.d,new B.fr(w,!0,new B.aK(C.Q,s,C.bK,C.t,v,s),s),s)}}
A.atY.prototype={
a1(){this.a7()
this.a.toString},
ie(){var x=this.jl$
if(x!=null){x.au()
x.eO()
this.jl$=null}this.qq()}}
A.aEv.prototype={
k9(){var x=this.c
if(x!=null)x.V(0)
this.b.sB(0,!1)},
m(){var x=this.c
if(x!=null)x.V(0)
x=this.b
x.a4$=$.aA()
x.Y$=0}}
A.aEw.prototype={
dM(d){return d.f!==this.f}}
A.aLj.prototype={}
A.aBe.prototype={$ic1p:1}
A.ahA.prototype={
J(){var x=y.z
return new A.arA(new B.cg(null,x),new B.cg(null,x),C.Hz,null)}}
A.arA.prototype={
ga3H(){var x=this.d
if(x===$){this.a.toString
x=this.d=new A.aEv(C.p6,new B.dR(!0,$.aA()))}return x},
ga1I(){var x=this,w=x.e
return w===$?x.e=new A.aBe(x.gbsx(),x.gbts(),!1,$.aA()):w},
gxv(){this.a.toString
return!1},
a1(){var x,w=this
w.bbe()
x=w.a.c.x
w.x=new B.ef(x,B.N(x).i("ef<1>")).cZ(w.gaIB())},
aI(d){var x,w=this
w.aS(d)
if(d.c!==w.a.c){x=w.x
if(x!=null)x.V(0)
x=w.a.c.x
w.x=new B.ef(x,B.N(x).i("ef<1>")).cZ(w.gaIB())
w.y=C.Hz}w.a.toString},
ah(){var x,w,v,u=this
u.b5()
x=u.c
x.toString
w=B.ad(x,C.kp,y.w).w.gjQ(0)
v=u.z
u.z=w
if(v!=null)if(v!==w)u.a.toString
return},
bJ7(d){var x,w=this,v=d.a,u=w.ga1I(),t=u.a
if(v!==t){u.y=v
u.sB(0,v)
w.a.toString}x=d.b
A:{if(C.w3===x){if(w.y!==C.w3){$.e84=w
v=w.ga3H()
u=v.c
if(u!=null)u.V(0)
v.c=B.cD(v.a,v.gc8s())}break A}if(C.arS===x||C.St===x||C.arR===x){v=w.ga3H()
u=v.c
if(u!=null)u.V(0)
v.b.sB(0,!0)
break A}break A}w.y=x},
bsy(d){this.a.c.a8E()
return},
btt(){var x=this.a.c
if(!x.cx){x=x.CW
if(x!=null)x.aU0(0)}return null},
bk3(d,e){var x,w,v=this,u=v.a.c,t=B.aw(d)
v.a.toString
x=v.ga1I()
w=v.ga3H()
v.a.toString
A:{break A}return new B.hh(new A.aLj(x,new A.aEw(w,new A.ahB(u,e,C.aub,t.ax.k2,!1,!0,null,v.f),null),null),v.r)},
A(d){this.GD(d)
return new B.fe(this.ga1I(),new A.dLU(this),null,null,y.A)},
m(){var x=this,w=x.x
if(w!=null)w.V(0)
if($.e84===x)$.e84=null
w=x.ga1I()
w.a4$=$.aA()
w.Y$=0
x.ga3H().m()
x.Z()}}
A.atZ.prototype={
a1(){this.a7()
this.a.toString},
ie(){var x=this.jl$
if(x!=null){x.au()
x.eO()
this.jl$=null}this.qq()}}
A.ph.prototype={
p(d){return"PlayerElement("+this.a+")"},
gbI(d){return this.a}}
A.bo3.prototype={
P(){return"FullscreenOrientation."+this.b}}
A.c1q.prototype={}
var z=a.updateTypes(["~()","aa<~>()","C(oQ)","oQ()","~(ro)","~(C)","~(Mr)","~({lock!C})"])
A.boc.prototype={
$1(d){var x=this,w=x.a,v=x.b
if(d===0)w.cV(0,new B.aJ(v.gB(0),x.c.gB(0),x.d.gB(0)))
else{v=v.c
if(v==null)v=x.c.c
w.ir(new B.Ze(v==null?x.d.c:v,d))}},
$S:26}
A.cG1.prototype={
$0(){},
$S:0}
A.e_l.prototype={
$2(d,e){var x=this.a,w=x.a
return x.a=B.a5(w,d,e)},
$S:33}
A.bb6.prototype={
$1(d){return d.a===this.a.a},
$S:z+2}
A.bb7.prototype={
$0(){return C.c.gN(D.px)},
$S:z+3}
A.dLS.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.dLT.prototype={
$1(d){var x,w=this.a
w.f=!1
if(w.c==null)return
if(!w.a.c.cy)w.a5u()
else if(w.bYo()>=0.5){w.a.c.b4_()
w.a5u()}else if(w.e.length===0){x=w.r
if(x!=null)x.V(0)
w.r=B.cD(C.hc,w.galG())}},
$S:4}
A.dLU.prototype={
$3(d,e,f){var x=this.a
x.a.toString
x=x.bk3(d,1.7777777777777777)
return x},
$S:1117};(function aliases(){var x=A.atY.prototype
x.bbd=x.a1
x=A.atZ.prototype
x.bbe=x.a1})();(function installTearOffs(){var x=a._instance_0u,w=a._instance_1u,v=a.installInstanceTearOff
x(A.amE.prototype,"gbwx","a21",1)
var u
w(u=A.aLl.prototype,"gbIB","bIC",4)
w(u,"gbIM","bIN",5)
x(A.arB.prototype,"galG","alH",0)
x(A.aEv.prototype,"gc8s","k9",0)
w(u=A.arA.prototype,"gaIB","bJ7",6)
v(u,"gbsx",0,0,null,["$1$lock"],["bsy"],7,0,0)
x(u,"gbts","btt",0)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(B.bA,[A.boc,A.bb6,A.dLT,A.dLU])
w(B.Q,[A.Zx,A.ahB,A.ahA])
w(B.Z,[A.amE,A.atY,A.atZ])
w(B.c7,[A.cG1,A.bb7,A.dLS])
v(A.e_l,B.co)
w(B.T,[A.oQ,A.mM,A.aLl,A.aiM,A.c1s,A.ahz,A.ahC,A.Mr,A.aEv,A.ph,A.c1q])
w(B.eQ,[A.afX,A.bDB,A.bEr,A.bo3])
v(A.arB,A.atY)
v(A.aEw,B.cX)
v(A.aLj,B.r9)
v(A.aBe,B.dR)
v(A.arA,A.atZ)
x(A.atY,B.Ax)
x(A.atZ,B.Ax)})()
B.bm(b.typeUniverse,JSON.parse('{"Zx":{"Q":[],"h":[]},"amE":{"Z":["Zx"]},"aiM":{"bE":[]},"ahB":{"Q":[],"h":[]},"arB":{"Z":["ahB"]},"aEw":{"cX":[],"d0":[],"h":[]},"c1p":{"aO":[]},"aLj":{"r9":["c1p"],"cX":[],"d0":[],"h":[],"r9.T":"c1p"},"aBe":{"dR":["C"],"c1p":[],"aO":[]},"ahA":{"Q":[],"h":[]},"arA":{"Z":["ahA"]}}'))
var y=(function rtii(){var x=B.G
return{P:x("o<IE>"),r:x("o<+(mn,O<T?>)>"),F:x("o<os>"),b:x("o<nK<T?>>"),s:x("o<c>"),p:x("o<h>"),a:x("o<tV<@>>"),z:x("cg<Z<Q>>"),w:x("dc"),D:x("fd8"),K:x("T"),E:x("ph"),N:x("c"),O:x("z<c>"),A:x("fe<C>"),y:x("aLm"),t:x("fa<Mr>"),v:x("fa<ahC>"),n:x("fa<~>"),Y:x("bJ<aLm>"),G:x("b1<aLm>"),x:x("C"),B:x("@"),S:x("p"),X:x("T?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Yo=new A.aiM()
D.a1V=new B.P(5,2,5,2)
D.fxX=new A.bo3(0,"landscape")
D.bs7=new B.ah(62272,"MaterialIcons",!1)
D.bs8=new B.ah(62274,"MaterialIcons",!1)
D.c79=x([C.Dc,C.Dd],y.P)
D.aQj=new A.oQ("iniciante","Para Iniciantes","videoaulas_iniciante",C.bl,C.co,!1)
D.aQi=new A.oQ("areas","\xc1reas do Direito","videoaulas_areas_direito",C.o,C.eg,!0)
D.aQh=new A.oQ("oab-primeira-fase","OAB 1\xaa Fase","videoaulas_oab_primeira_fase",C.cA,C.k8,!0)
D.aQk=new A.oQ("oab-segunda-fase","OAB 2\xaa Fase","videoaulas_oab_segunda_fase",C.hv,C.Ph,!0)
D.px=x([D.aQj,D.aQi,D.aQh,D.aQk],B.G("o<oQ>"))
D.a8s=x([C.y9],y.P)
D.dzb=new A.ph("youtubeLogo")
D.dza=new A.ph("watchOnYoutube")
D.dz8=new A.ph("title")
D.dz0=new A.ph("channel")
D.dz7=new A.ph("shareButton")
D.dz9=new A.ph("watchLaterButton")
D.dz2=new A.ph("copyLinkButton")
D.dz5=new A.ph("moreVideos")
D.dz6=new A.ph("relatedVideo")
D.dz3=new A.ph("endScreen")
D.dz4=new A.ph("infoCards")
D.dz1=new A.ph("contextMenu")
D.cmN=x([D.dzb,D.dza,D.dz8,D.dz0,D.dz7,D.dz9,D.dz2,D.dz5,D.dz6,D.dz3,D.dz4,D.dz1],B.G("o<ph>"))
D.cL1=x([" | "," \u2013 "," \u2014 "," - "],y.s)
D.cN1=x(["http://","https://","www.","inscreva","inscricoes","inscricao","adquira","compre","membros","instagram","telegram","whatsapp","cupom","desconto","link na descricao","primeiros passos no direito: o metodo","videos exclusivos","inclui resumos, mapa mental, flashcards e questoes comentadas"],y.s)
D.dzo=new B.mn(6,"playVideo")
D.dzp=new B.mn(7,"pauseVideo")
D.fy7=new A.bDB(1,"initial")
D.fy9=new A.bEr(1,"white")
D.dTE=new B.c5(C.cQ,0,B.G("c5<ph>"))
D.dZx=new A.afX(2,"immersiveSticky")
D.avq=new A.afX(3,"edgeToEdge")
D.dZy=new A.afX(4,"manual")
D.ffS=new B.z("videoaulas-girar-tela",y.O)
D.fhc=new B.z("videoaulas-player-inline",y.O)
D.foY=new A.ahz("","","",C.Z)
D.foZ=new A.c1s("pt","pt")})();(function staticFields(){$.c1r=null
$.e84=null})()};
(a=>{a["TaoLZPGJoDkE+lUiFnxj+aPCL1U="]=a.current})($__dart_deferred_initializers__);