((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
eqz(d,e,f,g){var x=e.i("@<0>").cp(f).cp(g),w=new B.aT($.b9,x.i("aT<+(1,2,3)>")),v=new B.tk(d.a,e.i("tk<0>")),u=new B.tk(d.b,f.i("tk<0>")),t=new B.tk(d.c,g.i("tk<0>"))
B.e7a(B.a([v,u,t],y.a),new A.bgD(new B.v6(w,x.i("v6<+(1,2,3)>")),v,u,t))
return w},
bgD:function bgD(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Ye:function Ye(d,e,f){this.c=d
this.d=e
this.a=f},
ajt:function ajt(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
cv_:function cv_(){},
qc(d){var x=d==null?null:C.b.q(J.a1(d))
return x==null?"":x},
dWl(d){var x
if(typeof d=="number")x=C.l.a8(d)
else{x=B.b8(A.qc(d),null)
if(x==null)x=0}return x},
a3D(d){var x={}
x.a=d.toLowerCase()
F.mA.aU(0,new A.dLo(x))
return C.b.q(x.a)},
ema(d){var x=A.qc(d),w=B.S("\\s+",!0,!1,!1,!1),v=B.a6(x,w," ")
x=v.length
if(x===0)return""
if(C.c.aO(D.cEQ,C.b.gdN(A.a3D(v))))return""
return x>900?C.b.q(C.b.Z(v,0,897))+"...":v},
emb(d,e,f){var x,w,v,u,t,s=C.b.q(f)
for(x=0;x<4;++x){w=C.b.cd(s,D.cCT[x])
if(w>12){v=C.b.q(C.b.Z(s,0,w))
s=v
break}}u=B.S("[.!?]+$",!0,!1,!1,!1)
s=B.a6(s,u,"")
if(s.length===0)s="o tema desta aula"
t=C.b.q(d)
if(t.length===0)t="Direito"
return(e==="iniciante"?"Nesta aula introdut\xf3ria de "+t+", voc\xea estuda "+s+" em linguagem direta, sem pressupor base anterior.":"Nesta aula de "+t+", voc\xea estuda "+s+" com foco no que precisa ser compreendido e aplicado.")+" O conte\xfado organiza o conceito, os elementos essenciais e a aplica\xe7\xe3o pr\xe1tica do tema, para revisar com seguran\xe7a e ligar a teoria aos casos e \xe0s quest\xf5es."},
b3G(d,e){var x,w,v,u,t,s,r,q,p="catalogo",o=A.qc(e.h(0,"video_id")),n=A.qc(e.h(0,"thumb")).length!==0?A.qc(e.h(0,"thumb")):A.qc(e.h(0,"thumbnail"))
if(n.length===0&&o.length!==0)n="https://i.ytimg.com/vi/"+o+"/hqdefault.jpg"
x=A.qc(e.h(0,p)).length===0?d:A.qc(e.h(0,p))
w=A.qc(e.h(0,"id")).length===0?o:A.qc(e.h(0,"id"))
v=A.qc(e.h(0,"titulo"))
u=A.qc(e.h(0,"area")).length===0?"Fundamentos do Direito":A.qc(e.h(0,"area"))
t=e.h(0,"ordem")
t=A.dWl(t==null?e.h(0,"numero"):t)
s=e.h(0,"duracao_segundos")
s=A.dWl(s==null?e.h(0,"duracao_seg"):s)
r=A.qc(e.h(0,"canal"))
q=C.b.q(A.ema(e.h(0,"sobre_aula")))
if(q.length===0)q=A.emb(u,x,v)
return new A.mq(x,w,o,v,u,n,r,q,A.a3D(v+" "+u+" "+r),t,s)},
dLo:function dLo(d){this.a=d},
oj:function oj(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.d=f
_.e=g
_.f=h
_.r=i},
mq:function mq(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
b3H:function b3H(d){this.a=d},
b3I:function b3I(){},
eb9(d){var x,w,v=B.a([],y.s)
for(x=d.length,w=0;w<x;++w)v.push(d[w].n(0))
return v},
aEi(d){var x=0,w=B.l(y.H)
var $async$aEi=B.h(function(e,f){if(e===1)return B.i(f,w)
for(;;)switch(x){case 0:x=2
return B.b(C.fg.ei("SystemChrome.setPreferredOrientations",A.eb9(d),y.H),$async$aEi)
case 2:return B.j(null,w)}})
return B.k($async$aEi,w)},
ade(d){var x=0,w=B.l(y.H),v
var $async$ade=B.h(function(e,f){if(e===1)return B.i(f,w)
for(;;)switch(x){case 0:v=y.H
x=d!==D.dQo?2:4
break
case 2:x=5
return B.b(C.fg.ei("SystemChrome.setEnabledSystemUIMode",d.R(),v),$async$ade)
case 5:x=3
break
case 4:null.toString
x=6
return B.b(C.fg.ei("SystemChrome.setEnabledSystemUIOverlays",A.eb9(null),v),$async$ade)
case 6:case 3:return B.j(null,w)}})
return B.k($async$ade,w)},
adi:function adi(d,e){this.a=d
this.b=e},
aFS:function aFS(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
afP:function afP(){},
bvL:function bvL(d,e){this.a=d
this.b=e},
bwy:function bwy(d,e){this.a=d
this.b=e},
bUi:function bUi(d,e){this.b=d
this.x=e},
aeF:function aeF(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aeI:function aeI(d,e){this.a=d
this.b=e},
Lq:function Lq(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
aeH:function aeH(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aoe:function aoe(d,e){var _=this
_.d=null
_.e=d
_.f=!1
_.r=null
_.j3$=e
_.c=_.a=null},
dx4:function dx4(d,e){this.a=d
this.b=e},
dx5:function dx5(d){this.a=d},
apN:function apN(){},
azj:function azj(d,e){this.a=d
this.b=e
this.c=null},
azk:function azk(d,e,f){this.f=d
this.b=e
this.a=f},
aFQ:function aFQ(d,e,f){this.f=d
this.b=e
this.a=f},
awk:function awk(d,e,f,g){var _=this
_.w=d
_.x=e
_.y=!1
_.a=f
_.Y$=0
_.a1$=g
_.b_$=_.bb$=0},
aeG:function aeG(d,e){this.c=d
this.a=e},
aod:function aod(d,e,f,g){var _=this
_.e=_.d=$
_.f=d
_.r=e
_.x=_.w=null
_.y=f
_.z=null
_.j3$=g
_.c=_.a=null},
dx6:function dx6(d){this.a=d},
apO:function apO(){},
oK:function oK(d){this.a=d},
bgu:function bgu(d,e){this.a=d
this.b=e},
bUg:function bUg(d,e,f,g,h,i,j){var _=this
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
A=a.updateHolder(c[112],A)
D=c[910]
E=c[236]
F=c[383]
A.Ye.prototype={
K(){return new A.ajt()},
gaq(){return this.d}}
A.ajt.prototype={
a2(){var x,w,v,u,t,s=null
this.a7()
x=this.a.c
w=$.b9
v=y.G
u=y.Y
t=new A.aFS(D.ff5,s,s,s,x,new B.eZ(s,s,y.t),new B.eZ(s,s,y.v),new B.eZ(s,s,y.n),new B.bC(new B.aT(w,v),u),new B.bC(new B.aT(w,v),u),B.a([],y.b),B.a([],y.r))
t.f=x
t.cy=!0
this.d=t
B.JC("youtube_interno",s)},
a0w(){var x=0,w=B.l(y.H),v=this,u
var $async$a0w=B.h(function(d,e){if(d===1)return B.i(e,w)
for(;;)switch(x){case 0:u=!v.e
v.e=u
x=2
return B.b(A.aEi(u?D.c05:D.a71),$async$a0w)
case 2:if(v.c!=null)v.l(new A.cv_())
return B.j(null,w)}})
return B.k($async$a0w,w)},
p(){A.aEi(D.a71)
var x=this.d
if(x!=null)x.aI(0)
this.a5()},
A(d){var x,w,v,u=null,t=this.d
t.toString
x=C.C.j(0.62)
w=this.e
v=w?"Voltar a tela em p\xe9":"Girar a tela"
return new B.aN(C.U,u,C.Z,C.v,B.a([new A.aeG(t,u),B.be(10,B.aX(!1,C.H,!0,u,B.b5(u,u,u,u,B.al(w?D.bo0:D.bo1,C.f,u,u,u,u),u,D.f67,this.gbrI(),u,u,u,v,u),C.h,x,0,u,u,C.b1,u,u,C.S),u,u,u,10,u,u)],y.p),D.f7q)}}
A.oj.prototype={
gaq(){return this.b}}
A.mq.prototype={
gvX(){return C.c.eD(D.pc,new A.b3H(this),new A.b3I())},
gfo(){var x,w,v,u=this.z
if(u<=0)return""
x=C.m.ah(u,3600)
w=C.m.ah(C.m.a4(u,3600),60)
v=C.m.a4(u,60)
return x>0?""+x+":"+C.b.aN(C.m.n(w),2,"0")+":"+C.b.aN(C.m.n(v),2,"0"):""+w+":"+C.b.aN(C.m.n(v),2,"0")},
gaq(){return this.d}}
A.adi.prototype={
R(){return"SystemUiMode."+this.b}}
A.aFS.prototype={
gmh(){var x=this.ay
return x===$?this.ay=new A.Lq(!1,C.Hb,1,null,C.UY,null,!1,!1,!1,100,D.ff4):x},
bnI(){var x=this
if(x.go||x.cx)return
x.go=!0
x.a_e()},
a_e(){var x=0,w=B.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$a_e=B.h(function(d,a0){if(d===1){t.push(a0)
x=u}for(;;)switch(x){case 0:u=4
o=$.e6t
if(o==null)o=B.aF(B.bP("youtube_player has no implementation for this platform. Supported: Android, iOS, macOS, web, Windows, Linux."))
n=s.a
m=s.gaDo()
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
return B.b(o.a62(new A.bUg(n,l,"https://www.youtube-nocookie.com",k,!1,m,B.cy(0,0,100,0,0))),$async$a_e)
case 7:r=a0
if(s.cx){r.p()
x=1
break}s.CW=r
o=s.gaDo().a!==0
if(o)s.bSS(r)
o=s.at
n=r.at
o.push(new B.e3(n,B.N(n).i("e3<1>")).cQ(s.gbDk()))
o.push(B.aJM(null,y.D))
n=r.ax
o.push(new B.e3(n,B.N(n).i("e3<1>")).cQ(s.gbDw()))
s.as.cM(0,r)
u=2
x=6
break
case 4:u=3
e=t.pop()
q=B.a0(e)
p=new B.aFR(B.n(q))
s.rR(s.gmh().aPl(p))
x=6
break
case 3:x=2
break
case 6:case 1:return B.j(v,w)
case 2:return B.i(t.at(-1),w)}})
return B.k($async$a_e,w)},
rR(d){var x=this
if(x.cx||d.u(0,x.gmh()))return
x.ay=d
x.x.E(0,d)},
bDl(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null
A:{if(a0 instanceof B.ab4){e.rR(e.gmh().bXI(!0))
x=e.Q
if((x.a.a&30)===0){w=e.CW
w.toString
for(v=e.ax,u=v.length,t=0;t<v.length;v.length===u||(0,B.I)(v),++t){s=v[t]
w.$2(s.a,s.b)}C.c.a6(v)
x.cM(0,w)}break A}x=a0 instanceof B.ad0
r=d
q=d
p=d
if(x){o=a0.a
r=a0.b
q=a0.c
p=a0.d}else o=d
if(x){n=e.gmh().z
if(r!=null){x=r.a.length!==0
m=r}else{m=d
x=!1}if(x){x=m.a
w=m.b
n=n.bYE(m.c,w,x)}if(q!=null){x=q>0
l=q}else{l=d
x=!1}if(x){e.fx=l
n=n.aPh(B.cy(0,C.l.ab(l*1e6),0,0,0))}k=o===C.RM||o===C.RO
x=e.gmh()
if(p==null)w=k?1:d
else w=p
v=o===C.w_
u=v?C.UY:d
e.rR(x.bZ4(u,v?!1:d,n,w,o))
break A}x=a0 instanceof B.aaF
j=x?a0.a:d
if(x){e.rR(e.gmh().bXY(j))
break A}x=a0 instanceof B.aaE
i=x?a0.a:d
if(x){e.rR(e.gmh().bXX(i))
break A}h=a0 instanceof B.a7k
if(h)g=a0.a
else g=d
if(h){e.rR(e.gmh().bXf(g))
break A}if(a0 instanceof B.a52){e.rR(e.gmh().bXv(!0))
break A}if(a0 instanceof B.a4I){e.z.E(0,d)
break A}h=a0 instanceof B.a95
if(h)g=a0.a
else g=d
if(h){e.rR(e.gmh().aPl(g))
break A}if(a0 instanceof B.adO){x=e.y
if(x.d!=null)x.E(0,new A.aeI(B.cy(0,C.l.ab(a0.a*1e6),0,0,0),a0.b))
x=a0.c
f=x>0&&x!==e.fx
if(!f&&a0.e===e.gmh().x&&a0.d===e.gmh().y)return
n=e.gmh().z
if(f){e.fx=x
n=n.aPh(B.cy(0,C.l.ab(x*1e6),0,0,0))}e.rR(e.gmh().bYP(a0.e,n,a0.d))}}},
gaDo(){var x,w,v=this.db
if(v==null){v=y.E
x=B.G(D.cfi,v)
C.c.v(x,D.dKL)
x=x.length
w=0
for(;w<x;++w);v=this.db=B.H(y.N,v)}return v},
bSS(d){var x=this.dx
if(x)return
this.dx=!0
B.GL().$1("youtube_player: hiding or intercepting player UI elements is not supported on this platform (web); ignoring.")},
bDx(d){this.rR(this.gmh().bXz(d))},
bL6(d,e){var x,w=this
if(w.cx)return
if((w.Q.a.a&30)!==0){x=w.CW
if(x!=null)x.$2(d,e)}else w.ax.push(new B.Y(d,e))},
aIO(d){return this.bL6(d,C.kJ)},
Rm(d){var x=C.kJ
return this.bHX(d)},
bHX(d){var x=0,w=B.l(y.X),v,u=2,t=[],s=this,r,q,p,o,n
var $async$Rm=B.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:o=C.kJ
if(s.cx){v=null
x=1
break}u=4
x=7
return B.b(s.Q.a,$async$Rm)
case 7:r=f
x=8
return B.b(J.elq(r,d,o),$async$Rm)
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
if(q instanceof A.afP){v=null
x=1
break}else if(q instanceof B.iP){v=null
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
return B.k($async$Rm,w)},
b0G(){var x,w=this
if(!w.cy||w.cx)return
w.cy=!1
x=$.bUh
if(x!=null&&x!==w&&!x.cx)x.aIO(D.dr1)
$.bUh=w
w.aIO(D.dr0)},
a6L(){var x=0,w=B.l(y.x),v,u=this,t
var $async$a6L=B.h(function(d,e){if(d===1)return B.i(e,w)
for(;;)switch(x){case 0:t=J
x=3
return B.b(u.Rm(C.RL),$async$a6L)
case 3:v=t.B(e,!0)
x=1
break
case 1:return B.j(v,w)}})
return B.k($async$a6L,w)},
aI(d){var x,w,v,u=this
if(u.cx)return
u.cx=!0
C.c.a6(u.ax)
if($.bUh===u)$.bUh=null
x=u.Q
w=x.a
if((w.a&30)===0){B.Op(w,y.y)
x.ia(D.Xd)}x=u.as
w=x.a
if((w.a&30)===0){B.Op(w,y.y)
x.ia(D.Xd)}for(x=u.at,w=x.length,v=0;v<x.length;x.length===w||(0,B.I)(x),++v)x[v].T(0)
x=u.CW
if(x!=null)x.p()
x=y.B
A.eqz(new B.aG(u.x.aI(0),u.y.aI(0),u.z.aI(0)),x,x,x)}}
A.afP.prototype={$ibw:1}
A.bvL.prototype={
R(){return"PointerEvents."+this.b}}
A.bwy.prototype={
R(){return"ProgressBarColor."+this.b}}
A.bUi.prototype={}
A.aeF.prototype={
aPD(d,e,f,g){var x=this,w=g==null?x.a:g,v=f==null?x.b:f,u=d==null?x.c:d
return new A.aeF(w,v,u,e==null?x.d:e)},
bYE(d,e,f){return this.aPD(d,null,e,f)},
aPh(d){return this.aPD(null,d,null,null)},
u(d,e){var x,w=this
if(e==null)return!1
x=!1
if(e instanceof A.aeF)if(e.a===w.a)if(e.b===w.b)if(e.c===w.c)x=e.d.a===w.d.a
return x},
gG(d){var x=this
return B.aP(x.a,x.b,x.c,x.d,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)},
n(d){var x=this
return"YoutubeMetaData("+x.a+', "'+x.b+'" by '+x.c+", "+C.m.ah(x.d.a,1e6)+"s)"}}
A.aeI.prototype={
u(d,e){var x
if(e==null)return!1
if(e instanceof A.aeI){x=e.a
x=x.a===this.a.a&&e.b===this.b}else x=!1
return x},
gG(d){return B.aP(this.a,this.b,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)}}
A.Lq.prototype={
w2(d,e,f,g,h,i,j,k,l,m,a0){var x=this,w=f==null?x.a:f,v=m==null?x.b:m,u=l==null?x.c:l,t=k==null?x.d:k,s=d==null?x.e:d,r=i==null?x.f:i,q=e==null?x.r:e,p=h==null?x.w:h,o=g==null?x.x:g,n=a0==null?x.y:a0
return new A.Lq(w,v,u,t,s,r,q,p,o,n,j==null?x.z:j)},
aPl(d){var x=null
return this.w2(x,x,x,x,x,d,x,x,x,x,x)},
bXz(d){var x=null
return this.w2(x,x,d,x,x,x,x,x,x,x,x)},
bXI(d){var x=null
return this.w2(x,x,x,x,d,x,x,x,x,x,x)},
bZ4(d,e,f,g,h){var x=null
return this.w2(d,e,x,x,x,x,f,x,g,h,x)},
bXY(d){var x=null
return this.w2(x,x,x,x,x,x,x,x,d,x,x)},
bXX(d){var x=null
return this.w2(x,x,x,x,x,x,x,d,x,x,x)},
bXf(d){var x=null
return this.w2(d,x,x,x,x,x,x,x,x,x,x)},
bXv(d){var x=null
return this.w2(x,d,x,x,x,x,x,x,x,x,x)},
bYP(d,e,f){var x=null
return this.w2(x,x,x,d,x,x,e,x,x,x,f)},
u(d,e){var x=this
if(e==null)return!1
return e instanceof A.Lq&&e.a===x.a&&e.b===x.b&&e.c===x.c&&e.d==x.d&&e.e===x.e&&e.f==x.f&&e.r===x.r&&e.w===x.w&&e.x===x.x&&e.y===x.y&&e.z.u(0,x.z)},
gG(d){var x=this
return B.aP(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,x.x,x.y,x.z,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)},
n(d){var x=this
return"YoutubePlayerValue("+x.b.n(0)+", rate: "+B.n(x.c)+", fullscreen: "+x.a+", muted: "+x.x+", volume: "+x.y+", error: "+x.e.n(0)+", "+x.z.n(0)+")"}}
A.aeH.prototype={
K(){return new A.aoe(B.a([],y.F),null)}}
A.aoe.prototype={
gx3(){this.a.toString
return!1},
a2(){this.b6D()
this.SB(this.a.c)},
b2(d){var x,w,v,u=this
u.be(d)
x=d.c
w=u.a.c
if(x!==w){u.d=null
u.SB(w)}w=u.a
v=w.c
if(x!==v){u.aEQ()
u.ajl()}else if(!d.f.u(0,w.f)){x=u.d
if(x!=null){w=u.a.f
x=x.e
x===$&&B.f()
x.style.backgroundColor=B.e8v(w)}}u.a.toString},
SB(d){return this.bdf(d)},
bdf(d){var x=0,w=B.l(y.H),v,u=this,t,s
var $async$SB=B.h(function(e,f){if(e===1)return B.i(f,w)
for(;;)switch(x){case 0:s=u.a
s.toString
d.id=!1
d.k1=s.f
d.bnI()
x=3
return B.b(d.as.a,$async$SB)
case 3:t=f
if(u.c==null||d!==u.a.c){x=1
break}u.l(new A.dx4(u,t))
case 1:return B.j(v,w)}})
return B.k($async$SB,w)},
b6(){this.bL()
this.aEQ()
this.ajl()},
a3I(){var x,w,v,u,t=this
for(x=t.e,w=x.length,v=t.gajk(),u=0;u<x.length;x.length===w||(0,B.I)(x),++u)x[u].W(0,v)
C.c.a6(x)
x=t.r
if(x!=null)x.T(0)
t.r=null},
aEQ(){var x,w,v,u,t=this
t.a3I()
x=t.a.c.cy
if(!x)return
x=t.c
x.toString
w=B.nj(x,null)
for(x=t.e,v=t.gajk();w!=null;){u=w.d
u.af(0,v)
x.push(u)
u=w.c
u.toString
w=B.nj(u,null)}},
ajl(){var x=this,w=!0
if(x.c!=null)if(!x.f)w=!x.a.c.cy
if(w)return
x.f=!0
$.ez.p1$.push(new A.dx5(x))},
bSt(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.c
m.toString
if(!B.m7(m).a)return 0
x=o.c.gav()
if(!(x instanceof B.av)||x.y==null||x.fy==null)return 0
m=x.bP(0,n)
w=x.gM(0)
v=B.jM(m,new B.ag(0,0,0+w.a,0+w.b))
u=(v.c-v.a)*(v.d-v.b)
if(u<=0)return 0
m=o.c
m.toString
m=B.nq(m).gA4()
w=$.jX()
t=w.d
m=m.fs(0,t==null?w.gf_():t)
s=v.fX(new B.ag(0,0,0+m.a,0+m.b))
m=o.c
m.toString
r=B.nj(m,n)
for(;;){if(r!=null)m=!(s.a>=s.c||s.b>=s.d)
else m=!1
if(!m)break
q=r.c.gav()
if(q instanceof B.av){m=q.fy!=null
p=q}else{p=n
m=!1}if(m){m=p.bP(0,n)
w=p.fy
if(w==null)w=B.aF(B.aS("RenderBox was not laid out: "+B.ax(p).n(0)+"#"+B.dr(p)))
s=s.fX(B.jM(m,new B.ag(0,0,0+w.a,0+w.b)))}m=r.c
m.toString
r=B.nj(m,n)}if(s.gad(0))return 0
return(s.c-s.a)*(s.d-s.b)/u},
p(){this.a3I()
this.a5()},
A(d){var x,w,v,u,t=this,s=null
t.FW(d)
x=t.d
w=t.a.f
v=B.a([],y.p)
if(x!=null){t.a.toString
v.push(new B.dM(B.a8g(B.a5(["id",x.a],y.N,y.S),C.rK,"np.com.sarbagyastha.youtube_player/web"),s))}u=t.a
return new E.j_(u.d,new B.fX(w,!0,new B.aN(C.U,s,C.bZ,C.v,v,s),s),s)}}
A.apN.prototype={
a2(){this.a7()
this.a.toString},
i1(){var x=this.j3$
if(x!=null){x.an()
x.ez()
this.j3$=null}this.q4()}}
A.azj.prototype={
lj(){var x=this.c
if(x!=null)x.T(0)
this.b.sB(0,!1)},
p(){var x=this.c
if(x!=null)x.T(0)
x=this.b
x.a1$=$.aD()
x.Y$=0}}
A.azk.prototype={
dG(d){return d.f!==this.f}}
A.aFQ.prototype={}
A.awk.prototype={$ibUf:1}
A.aeG.prototype={
K(){var x=y.z
return new A.aod(new B.c8(null,x),new B.c8(null,x),C.Hb,null)}}
A.aod.prototype={
ga21(){var x=this.d
if(x===$){this.a.toString
x=this.d=new A.azj(C.y0,new B.eh(!0,$.aD()))}return x},
ga0c(){var x=this,w=x.e
return w===$?x.e=new A.awk(x.gbnJ(),x.gboE(),!1,$.aD()):w},
gx3(){this.a.toString
return!1},
a2(){var x,w=this
w.b6E()
x=w.a.c.x
w.x=new B.e3(x,B.N(x).i("e3<1>")).cQ(w.gaFT())},
b2(d){var x,w=this
w.be(d)
if(d.c!==w.a.c){x=w.x
if(x!=null)x.T(0)
x=w.a.c.x
w.x=new B.e3(x,B.N(x).i("e3<1>")).cQ(w.gaFT())
w.y=C.Hb}w.a.toString},
b6(){var x,w,v,u=this
u.bL()
x=u.c
x.toString
w=B.ac(x,C.k5,y.w).w.gjw(0)
v=u.z
u.z=w
if(v!=null)if(v!==w)u.a.toString
return},
bDS(d){var x,w=this,v=d.a,u=w.ga0c(),t=u.a
if(v!==t){u.y=v
u.sB(0,v)
w.a.toString}x=d.b
A:{if(C.w_===x){if(w.y!==C.w_){$.dTS=w
v=w.ga21()
u=v.c
if(u!=null)u.T(0)
v.c=B.cx(v.a,v.gc2c())}break A}if(C.aqo===x||C.RN===x||C.aqn===x){v=w.ga21()
u=v.c
if(u!=null)u.T(0)
v.b.sB(0,!0)
break A}break A}w.y=x},
bnK(d){this.a.c.a6L()
return},
boF(){var x=this.a.c
if(!x.cx){x=x.CW
if(x!=null)x.aQN(0)}return null},
bfh(d,e){var x,w,v=this,u=v.a.c,t=B.aA(d)
v.a.toString
x=v.ga0c()
w=v.ga21()
v.a.toString
A:{break A}return new B.h5(new A.aFQ(x,new A.azk(w,new A.aeH(u,e,C.asJ,t.ax.k2,!1,!0,null,v.f),null),null),v.r)},
A(d){this.FW(d)
return new B.f6(this.ga0c(),new A.dx6(this),null,null,y.A)},
p(){var x=this,w=x.x
if(w!=null)w.T(0)
if($.dTS===x)$.dTS=null
w=x.ga0c()
w.a1$=$.aD()
w.Y$=0
x.ga21().p()
x.a5()}}
A.apO.prototype={
a2(){this.a7()
this.a.toString},
i1(){var x=this.j3$
if(x!=null){x.an()
x.ez()
this.j3$=null}this.q4()}}
A.oK.prototype={
n(d){return"PlayerElement("+this.a+")"},
gbK(d){return this.a}}
A.bgu.prototype={
R(){return"FullscreenOrientation."+this.b}}
A.bUg.prototype={}
var z=a.updateTypes(["~()","a9<~>()","A(oj)","oj()","~(qP)","~(A)","~(Lq)","~({lock!A})"])
A.bgD.prototype={
$1(d){var x=this,w=x.a,v=x.b
if(d===0)w.cM(0,new B.aG(v.gB(0),x.c.gB(0),x.d.gB(0)))
else{v=v.c
if(v==null)v=x.c.c
w.ia(new B.XV(v==null?x.d.c:v,d))}},
$S:29}
A.cv_.prototype={
$0(){},
$S:0}
A.dLo.prototype={
$2(d,e){var x=this.a,w=x.a
return x.a=B.a6(w,d,e)},
$S:31}
A.b3H.prototype={
$1(d){return d.a===this.a.a},
$S:z+2}
A.b3I.prototype={
$0(){return C.c.gN(D.pc)},
$S:z+3}
A.dx4.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.dx5.prototype={
$1(d){var x,w=this.a
w.f=!1
if(w.c==null)return
if(!w.a.c.cy)w.a3I()
else if(w.bSt()>=0.5){w.a.c.b0G()
w.a3I()}else if(w.e.length===0){x=w.r
if(x!=null)x.T(0)
w.r=B.cx(C.hm,w.gajk())}},
$S:5}
A.dx6.prototype={
$3(d,e,f){var x=this.a
x.a.toString
x=x.bfh(d,1.7777777777777777)
return x},
$S:1125};(function aliases(){var x=A.apN.prototype
x.b6D=x.a2
x=A.apO.prototype
x.b6E=x.a2})();(function installTearOffs(){var x=a._instance_0u,w=a._instance_1u,v=a.installInstanceTearOff
x(A.ajt.prototype,"gbrI","a0w",1)
var u
w(u=A.aFS.prototype,"gbDk","bDl",4)
w(u,"gbDw","bDx",5)
x(A.aoe.prototype,"gajk","ajl",0)
x(A.azj.prototype,"gc2c","lj",0)
w(u=A.aod.prototype,"gaFT","bDS",6)
v(u,"gbnJ",0,0,null,["$1$lock"],["bnK"],7,0,0)
x(u,"gboE","boF",0)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(B.bY,[A.bgD,A.b3H,A.dx5,A.dx6])
w(B.X,[A.Ye,A.aeH,A.aeG])
w(B.a7,[A.ajt,A.apN,A.apO])
w(B.ck,[A.cv_,A.b3I,A.dx4])
v(A.dLo,B.cK)
w(B.Q,[A.oj,A.mq,A.aFS,A.afP,A.bUi,A.aeF,A.aeI,A.Lq,A.azj,A.oK,A.bUg])
w(B.fg,[A.adi,A.bvL,A.bwy,A.bgu])
v(A.aoe,A.apN)
v(A.azk,B.cN)
v(A.aFQ,B.qz)
v(A.awk,B.eh)
v(A.aod,A.apO)
x(A.apN,B.zQ)
x(A.apO,B.zQ)})()
B.bF(b.typeUniverse,JSON.parse('{"Ye":{"X":[],"m":[]},"ajt":{"a7":["Ye"]},"afP":{"bw":[]},"aeH":{"X":[],"m":[]},"aoe":{"a7":["aeH"]},"azk":{"cN":[],"cO":[],"m":[]},"bUf":{"b7":[]},"aFQ":{"qz":["bUf"],"cN":[],"cO":[],"m":[],"qz.T":"bUf"},"awk":{"eh":["A"],"bUf":[],"b7":[]},"aeG":{"X":[],"m":[]},"aod":{"a7":["aeG"]}}'))
var y=(function rtii(){var x=B.K
return{P:x("q<HJ>"),r:x("q<+(m2,L<Q?>)>"),F:x("q<nZ>"),b:x("q<nm<Q?>>"),s:x("q<c>"),p:x("q<m>"),a:x("q<tk<@>>"),z:x("c8<a7<X>>"),w:x("d5"),D:x("eXX"),K:x("Q"),E:x("oK"),N:x("c"),O:x("z<c>"),A:x("f6<A>"),y:x("aFT"),t:x("eZ<Lq>"),v:x("eZ<aeI>"),n:x("eZ<~>"),Y:x("bC<aFT>"),G:x("aT<aFT>"),x:x("A"),B:x("@"),S:x("o"),X:x("Q?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Xd=new A.afP()
D.a0C=new B.O(5,2,5,2)
D.fnW=new A.bgu(0,"landscape")
D.bo0=new B.af(62272,"MaterialIcons",!1)
D.bo1=new B.af(62274,"MaterialIcons",!1)
D.c05=x([C.CY,C.CZ],y.P)
D.aOl=new A.oj("iniciante","Para Iniciantes","videoaulas_iniciante",C.bj,C.ck,!1)
D.aOk=new A.oj("areas","\xc1reas do Direito","videoaulas_areas_direito",C.o,C.e9,!0)
D.aOj=new A.oj("oab-primeira-fase","OAB 1\xaa Fase","videoaulas_oab_primeira_fase",C.cC,C.kC,!0)
D.aOm=new A.oj("oab-segunda-fase","OAB 2\xaa Fase","videoaulas_oab_segunda_fase",C.fI,C.OH,!0)
D.pc=x([D.aOl,D.aOk,D.aOj,D.aOm],B.K("q<oj>"))
D.a71=x([C.xY],y.P)
D.dqO=new A.oK("youtubeLogo")
D.dqN=new A.oK("watchOnYoutube")
D.dqL=new A.oK("title")
D.dqD=new A.oK("channel")
D.dqK=new A.oK("shareButton")
D.dqM=new A.oK("watchLaterButton")
D.dqF=new A.oK("copyLinkButton")
D.dqI=new A.oK("moreVideos")
D.dqJ=new A.oK("relatedVideo")
D.dqG=new A.oK("endScreen")
D.dqH=new A.oK("infoCards")
D.dqE=new A.oK("contextMenu")
D.cfi=x([D.dqO,D.dqN,D.dqL,D.dqD,D.dqK,D.dqM,D.dqF,D.dqI,D.dqJ,D.dqG,D.dqH,D.dqE],B.K("q<oK>"))
D.cCT=x([" | "," \u2013 "," \u2014 "," - "],y.s)
D.cEQ=x(["http://","https://","www.","inscreva","inscricoes","inscricao","adquira","compre","membros","instagram","telegram","whatsapp","cupom","desconto","link na descricao","primeiros passos no direito: o metodo","videos exclusivos","inclui resumos, mapa mental, flashcards e questoes comentadas"],y.s)
D.dr0=new B.m2(6,"playVideo")
D.dr1=new B.m2(7,"pauseVideo")
D.fo5=new A.bvL(1,"initial")
D.fo7=new A.bwy(1,"white")
D.dKL=new B.c5(C.cO,0,B.K("c5<oK>"))
D.dQn=new A.adi(2,"immersiveSticky")
D.au0=new A.adi(3,"edgeToEdge")
D.dQo=new A.adi(4,"manual")
D.f67=new B.z("videoaulas-girar-tela",y.O)
D.f7q=new B.z("videoaulas-player-inline",y.O)
D.ff4=new A.aeF("","","",C.a_)
D.ff5=new A.bUi("pt","pt")})();(function staticFields(){$.bUh=null
$.dTS=null})()};
(a=>{a["vycvxgtA8YQzgMEg2s9XVxtY2W8="]=a.current})($__dart_deferred_initializers__);