((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
exK(d){var x=null,w=y.N,v=A.H(w,w),u=A.fX(d,A.S("^[ \\t]*\\[([^\\]]+)\\]:[ \\t]*<?(https?://[^\\s>]+)>?[^\\n]*$",!0,!1,!0,!1),new B.bRN(v),x)
if(v.a!==0)u=A.fX(u,A.S("\\[([^\\]]*)\\]\\[([^\\]]*)\\]",!0,!1,!1,!1),new B.bRO(v),x)
return A.fX(A.fX(A.fX(u,A.S("\\[([^\\]]*)\\]\\s*\\(\\s*([^)]*?)\\s*\\)",!0,!1,!1,!1),new B.bRP(),x),A.S("(\\*\\*|__|\\*|_)(\\[[^\\]]+\\]\\(https?://[^)\\s]+\\))\\1",!0,!1,!1,!1),new B.bRQ(),x),A.S("<(https?://[^\\s>]+)>",!0,!1,!1,!1),new B.bRR(),x)},
exL(d){var x,w=A.a6(d,"\r\n","\n")
w=A.fX(A.fX(A.fX(A.a6(w,"\r","\n"),A.S("<(strong|b)>([\\s\\S]*?)</\\1>",!1,!1,!1,!1),new B.bRY(),null),A.S("<(em|i)>([\\s\\S]*?)</\\1>",!1,!1,!1,!1),new B.bRZ(),null),A.S('<a[^>]+href=["\\x27]([^"\\x27]+)["\\x27][^>]*>([\\s\\S]*?)</a>',!1,!1,!1,!1),new B.bS_(),null)
x=A.S("<br\\s*/?>",!1,!1,!1,!1)
w=A.a6(w,x,"\n")
x=A.S("</(p|div|section|article|li)>",!1,!1,!1,!1)
w=A.a6(w,x,"\n\n")
x=A.S("<[^>]*>",!0,!1,!1,!1)
w=A.a6(w,x," ")
x=A.S("!\\[[^\\]]*\\]\\([^)]*\\)",!0,!1,!1,!1)
w=A.a6(w,x,"")
w=A.a6(w,"&nbsp;"," ")
w=A.a6(w,"&amp;","&")
x=A.S("[ \\t]+",!0,!1,!1,!1)
w=A.a6(w,x," ")
x=A.S(" *\\n *",!0,!1,!1,!1)
w=A.a6(w,x,"\n")
x=A.S("\\n{3,}",!0,!1,!1,!1)
w=B.exK(C.b.q(A.a6(w,x,"\n\n")))
x=A.S("\\n{3,}",!0,!1,!1,!1)
return C.b.q(A.a6(w,x,"\n\n"))},
adB:function adB(d,e,f){this.c=d
this.d=e
this.a=f},
bRN:function bRN(d){this.a=d},
bRO:function bRO(d){this.a=d},
bRP:function bRP(){},
bRQ:function bRQ(){},
bRR:function bRR(){},
bRY:function bRY(){},
bRZ:function bRZ(){},
bS_:function bS_(){},
bRU:function bRU(d,e,f){this.a=d
this.b=e
this.c=f},
bRS:function bRS(d,e,f){this.a=d
this.b=e
this.c=f},
bRT:function bRT(d,e,f){this.a=d
this.b=e
this.c=f},
bRV:function bRV(){},
bRW:function bRW(){},
bRX:function bRX(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
va(d){var x=d==null?null:C.b.q(J.a3(d))
return x==null?"":x},
eE4(d){var x=A.a6(d,"&amp;","&")
x=A.a6(x,"&quot;",'"')
x=A.a6(x,"&apos;","'")
x=A.a6(x,"&lt;","<")
return A.fX(A.a6(x,"&gt;",">"),A.S("&#(\\d+);",!0,!1,!1,!1),new B.dyA(),null)},
eD0(d,e){var x,w=A.jA(C.b.q(d))
if(w!=null&&w.gkH(w).length!==0)return w
x=D.cXr.h(0,C.b.q(e))
return x==null?null:A.d6(x+"/",0,null)},
GM(d,e,f){var x,w,v,u,t,s,r,q,p=null
if(y.j.b(d)){for(x=J.aj(d);x.t();){w=B.GM(x.gC(x),e,f)
if(w!=null)return w}return p}if(y.f.b(d)){for(x=J.P(d),v=0;v<11;++v){w=B.GM(x.h(d,D.c5O[v]),e,f)
if(w!=null)return w}return p}u=C.b.q(B.eE4(B.va(d)))
x=u.length
if(x>=2)if(!(C.b.O(u,'"')&&C.b.cK(u,'"')))t=C.b.O(u,"'")&&C.b.cK(u,"'")
else t=!0
else t=!1
if(t)u=C.b.q(C.b.Z(u,1,x-1))
s=u.toLowerCase()
if(u.length===0||s==="null"||s==="undefined"||C.b.O(s,"data:")||C.b.O(s,"javascript:"))return p
u=A.a6(u,"\\","/")
x=A.S("\\s+\\d+[wx](,|$)",!0,!1,!1,!1)
if(x.b.test(u))u=C.c.gN(C.b.dt(u,A.S("\\s+",!0,!1,!1,!1)))
u=A.a6(u," ","%20")
if(C.b.O(u,"//"))u="https:"+u
else if(C.b.O(s,"http://"))u="https://"+C.b.az(u,7)
else if(!C.b.O(s,"https://")){x=A.S("^[a-zA-Z0-9-]+(\\.[a-zA-Z0-9-]+)+(/|$)",!0,!1,!1,!1)
if(x.b.test(u))u="https://"+u
else{r=B.eD0(f,e)
if(r==null)return p
u=r.aj(u).n(0)}}q=A.jA(u)
if(q==null||q.gee()!=="https"||!C.b.k(q.gkH(q),"."))return p
return u},
eb9(d){var x,w,v,u,t,s,r,q,p,o,n,m=J.P(d),l=m.h(d,"link")
if(l==null)l=m.h(d,"url")
x=B.va(l==null?m.h(d,"permalink"):l)
l=m.h(d,"fonte")
w=B.va(l==null?m.h(d,"source"):l)
for(v=0;v<22;++v){u=B.GM(m.h(d,D.cIg[v]),w,x)
if(u!=null)return u}t=A.S('!\\[[^\\]]*\\]\\(([^)\\s]+)[^)]*\\)|<img[^>]+src=["\\x27]([^"\\x27]+)',!0,!1,!1,!1)
for(l=y.F,v=0;v<6;++v){s=m.h(d,D.c4B[v])
r=s==null?null:C.b.q(J.a3(s))
if(r==null)r=""
if(r.length===0)continue
for(s=t.i_(0,r),s=new A.o4(s.a,s.b,s.c);s.t();){q=s.d
p=(q==null?l.a(q):q).b
o=p[1]
u=B.GM(o==null?p[2]:o,w,x)
if(u!=null){n=u.toLowerCase()
p=!0
if(!A.ds(n,"whatsapp",0))if(!A.ds(n,"emoji",0))if(!A.ds(n,"gravatar",0))if(!A.ds(n,"/avatar",0))if(!A.ds(n,"spacer",0))if(!A.ds(n,"pixel.gif",0))if(!A.ds(n,"logo-",0))p=A.ds(n,"/logo",0)
p=!p}else p=!1
if(p)return u}}return null},
dIt(d,e,f){var x=null
if(d==null||d.length===0)return f
return A.hF(d,C.w,e,new B.dIu(f),C.aV,!1,x,x,new B.dIv(f),x,x,C.UQ,x)},
x7(d){return""+d.gdU()+"-"+C.b.aN(C.m.n(d.ge3()),2,"0")+"-"+C.b.aN(C.m.n(d.gek()),2,"0")},
es5(d){return B.e22(d)},
e22(d){var x="fonte",w="migalhas",v="categoria",u=J.P(d),t=B.va(u.h(d,x)).length===0?w:B.va(u.h(d,x)),s=B.va(u.h(d,"id")),r=B.va(u.h(d,"titulo")),q=B.va(u.h(d,"resumo")),p=B.eb9(d),o=B.va(u.h(d,v)).length===0?"Not\xedcia Jur\xeddica":B.va(u.h(d,v)),n=B.va(u.h(d,"link")),m=B.va(u.h(d,x)).length===0?w:B.va(u.h(d,x))
u=A.en(B.va(u.h(d,"data_publicacao")))
u=u==null?null:u.hR()
if(u==null)u=new A.aL(Date.now(),0,!1)
return new B.hN(t+":"+s,r,q,p,o,n,m,u)},
arS(d){var x
switch(d.a){case 0:x="Todas"
break
case 1:x="Jur\xeddicas"
break
case 2:x="Concursos"
break
case 3:x="OAB"
break
default:x=null}return x},
dYW(d){var x=null
switch(d.a){case 0:break
case 1:x="migalhas"
break
case 2:x="gran_concursos"
break
case 3:x="gran_oab"
break}return x},
b1n(d){return new B.b1o(d)},
ed5(d){var x,w,v,u,t,s,r,q,p=new B.dL8(),o=y.p,n=A.a5(["migalhas",A.a([],o),"gran_concursos",A.a([],o),"gran_oab",A.a([],o)],y.N,y.P)
for(x=J.cV(d),w=x.gS(d);w.t();){v=w.gC(w)
u=v.r
n.h(0,n.V(0,u)?u:"migalhas").push(v)}for(w=new A.fa(n,n.r,n.e);w.t();)J.tJ(w.d,p)
t=A.a([],o)
s=x.gD(d)
while(s>0)for(r=0;r<4;++r){q=n.h(0,D.c3v[r])
if(q.length===0)continue
t.push(C.c.iD(q,0));--s}return t},
dyA:function dyA(){},
dIv:function dIv(d){this.a=d},
dIu:function dIu(d){this.a=d},
hN:function hN(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
MU:function MU(d,e){this.a=d
this.b=e},
b1o:function b1o(d){this.a=d},
dL8:function dL8(){}},D,F,G,H,I
J=c[1]
A=c[0]
C=c[2]
E=c[505]
B=a.updateHolder(c[128],B)
D=c[650]
F=c[421]
G=c[176]
H=c[561]
I=c[445]
B.adB.prototype={
Nc(d,e){return this.b9t(d,e)},
b9t(d,e){var x=0,w=A.l(y.H),v=1,u=[],t,s,r,q,p,o,n
var $async$Nc=A.h(function(f,g){if(f===1){u.push(g)
x=v}for(;;)switch(x){case 0:p=A.jA(e)
o=!1
if(p!=null)r=p.gee()==="http"||p.gee()==="https"
else r=!1
x=r?2:3
break
case 2:v=5
x=8
return A.b(A.iX(p,C.eb,null),$async$Nc)
case 8:o=g
v=1
x=7
break
case 5:v=4
n=u.pop()
t=A.a1(n)
s=A.ak(n)
x=7
break
case 4:x=1
break
case 7:case 3:if(!o&&d.e!=null)d.a_(y.q).f.aJ(E.atN)
return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$Nc,w)},
a4c(d,e,f){var x,w,v,u,t,s,r,q,p,o=null,n=C.b.k(e,"**")||C.b.k(e,"__"),m=A.a([],y.R),l=new B.bRU(n,m,f)
for(x=e;x.length!==0;){w=$.egR().br(x)
if(w==null){l.$1(x)
break}v=w.b
u=v.index
if(u>0)l.$1(C.b.Z(x,0,u))
t=v[1]
if(t!=null){s=v[2]
s.toString
t=t
t.toString
m.push(new A.uV(A.cL(o,A.d(t,o,o,o,o,o,f.aPE(C.o,C.ab,C.q),o,o,o),C.H,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new B.bRS(this,d,s),o,o,o,o,o,o,o,o,o,o,!1,C.aJ),C.vV,C.bn,o))}else{t=v[3]
if(t!=null||v[4]!=null){t=t
if(t==null)t=v[4]
s=f.a5X(C.q)
m.push(new A.bl(t,o,o,C.a3,o,o,o,o,o,o,s))}else{t=v[5]
if(t!=null||v[6]!=null){t=t
if(t==null)t=v[6]
s=f.JZ(C.bx)
m.push(new A.bl(t,o,o,C.a3,o,o,o,o,o,o,s))}else{t=v[7]
if(t!=null){s=f.bXx("monospace")
m.push(new A.bl(t,o,o,C.a3,o,o,o,o,o,o,s))}else{t=v[8]
if(t!=null){r={}
t=t
t.toString
t=r.a=t
q=""
for(;;){s=t.length
if(s!==0){t=t[s-1]
t=A.ds(".,;:",t,0)}else t=!1
if(!t)break
t=r.a
s=t.length-1
q=t[s]+q
p=C.b.Z(t,0,s)
r.a=p
t=p}m.push(new A.uV(A.cL(o,A.d(r.a,o,o,o,o,o,f.aPE(C.o,C.ab,C.q),o,o,o),C.H,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new B.bRT(r,this,d),o,o,o,o,o,o,o,o,o,o,!1,C.aJ),C.vV,C.bn,o))
if(q.length!==0)m.push(new A.bl(q,o,o,C.a3,o,o,o,o,o,o,f))}}}}}x=C.b.az(x,u+v[0].length)}return m},
A(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.d,g=A.af(i,i,C.a4.j(0.9),i,i,i,i,i,i,i,i,h,i,i,C.q,i,1.6,!0,i,i,i,i,i,i,i,i),f=y.D,e=A.a([],f),d=B.exL(j.c).split("\n\n")
for(x=d.length,h+=4,w=y.s,v=y.e,u=0;u<d.length;d.length===x||(0,A.I)(d),++u){t=new A.aa(A.a(d[u].split("\n"),w),new B.bRV(),v).bE(0,new B.bRW())
s=A.a([],w)
r=new B.bRX(j,s,e,a0,g)
for(q=J.aj(t.a),p=new A.j8(q,t.b);p.t();){o=q.gC(q)
n=$.ejK().br(o)
m=$.eiw().br(o)
l=$.ejb().br(o)
if(n!=null){r.$0()
o=n.b[2]
o.toString
k=g.bZd(C.f,"PlusJakartaSans",h,C.q,1.3)
o=j.a4c(a0,o,k)
e.push(new A.B(F.a_s,A.eF(new A.bl(i,o,i,C.a3,i,i,i,i,i,i,i),i,i,i,k,i),i))}else{k=m==null
if(!k||l!=null){r.$0()
o=!k?"\u2022":A.n(l.b[1])+"."
o=A.d(o,i,i,i,i,i,g.pq(C.o,C.q),i,i,i)
k=k?i:m.b[1]
if(k==null){k=l.b[2]
k.toString}k=j.a4c(a0,k,g)
e.push(new A.B(D.b6e,new A.aU(C.F,C.d,C.e,C.n,i,C.i,i,0,A.a([new A.ac(26,i,o,i),new A.aO(1,C.P,A.eF(new A.bl(i,k,i,C.a3,i,i,i,i,i,i,i),i,i,i,g,i),i)],f),i),i))}else if(C.b.O(o,"> ")){r.$0()
o=j.a4c(a0,C.b.az(o,2),g)
e.push(A.r(i,A.eF(new A.bl(i,o,i,C.a3,i,i,i,i,i,i,i),i,i,i,g,i),C.h,i,i,D.aJV,i,i,i,C.ce,C.fb,i,i,i))}else s.push(o)}}r.$0()}if(e.length===0)return A.d("Conte\xfado n\xe3o dispon\xedvel.",i,i,i,i,i,g,i,i,i)
return G.dRv(A.x(e,C.n,i,C.d,C.e,0,C.i))}}
B.hN.prototype={
gUP(){var x=this.a
return C.b.k(x,":")?C.c.gal(x.split(":")):x},
gaVO(){switch(this.r){case"gran_oab":var x="OAB"
break
case"gran_concursos":x="Concursos"
break
default:x="Jur\xeddica"
break}return x},
gaq(){return this.b}}
B.MU.prototype={
R(){return"AreaNoticiaFeed."+this.b}}
var z=a.updateTypes(["C(hN)","o(hN,hN)","hN(V<c,@>)"])
B.bRN.prototype={
$1(d){var x,w=d.dr(1)
w.toString
w=C.b.q(w)
x=d.dr(2)
x.toString
this.a.m(0,w.toLowerCase(),x)
return""},
$S:14}
B.bRO.prototype={
$1(d){var x,w
if(d.dr(2).length===0){x=d.dr(1)
x.toString}else{x=d.dr(2)
x.toString}w=this.a.h(0,C.b.q(x).toLowerCase())
if(w==null){x=d.dr(0)
x.toString}else x="["+A.n(d.dr(1))+"]("+w+")"
return x},
$S:14}
B.bRP.prototype={
$1(d){var x,w,v,u=d.dr(2)
u.toString
x=C.b.q(u)
u=A.S("\\s+[\"'][^\"']*[\"']\\s*$",!0,!1,!1,!1)
u=A.a6(x,u,"")
w=A.S("\\s+",!0,!1,!1,!1)
u=A.a6(u,w,"")
w=A.S("^<|>$",!0,!1,!1,!1)
x=A.a6(u,w,"")
if(!C.b.O(x,"http://")&&!C.b.O(x,"https://")){u=d.dr(0)
u.toString
return u}u=d.dr(1)
u.toString
w=A.S("\\s+",!0,!1,!1,!1)
u=A.a6(u,w," ")
w=A.S("^\\*\\*|\\*\\*$",!0,!1,!1,!1)
u=A.a6(u,w,"")
w=A.S("^__|^_|__$|_$",!0,!1,!1,!1)
v=C.b.q(A.a6(u,w,""))
u=A.S("[A-Za-z0-9\xc0-\xff]",!0,!1,!1,!1)
return"["+(!u.b.test(v)?"Abrir link":v)+"]("+x+")"},
$S:14}
B.bRQ.prototype={
$1(d){var x=d.dr(2)
x.toString
return x},
$S:14}
B.bRR.prototype={
$1(d){return"["+A.n(d.dr(1))+"]("+A.n(d.dr(1))+")"},
$S:14}
B.bRY.prototype={
$1(d){var x=d.dr(2)
x.toString
return"**"+C.b.q(x)+"**"},
$S:14}
B.bRZ.prototype={
$1(d){var x=d.dr(2)
x.toString
return"*"+C.b.q(x)+"*"},
$S:14}
B.bS_.prototype={
$1(d){var x=d.dr(2)
x.toString
return"["+C.b.q(x)+"]("+A.n(d.dr(1))+")"},
$S:14}
B.bRU.prototype={
$1(d){var x,w,v,u,t,s,r,q=this,p=null
if(d.length===0)return
if(q.a){q.b.push(A.bz(p,p,p,p,p,p,p,p,p,q.c,d))
return}for(x=q.b,w=q.c,v=d;v.length!==0;){u=$.egQ().br(v)
if(u==null){x.push(new A.bl(v,p,p,C.a3,p,p,p,p,p,p,w))
break}t=u.b
s=t.index
if(s>0){r=C.b.Z(v,0,s)
x.push(new A.bl(r,p,p,C.a3,p,p,p,p,p,p,w))}r=t[0]
x.push(new A.bl(r,p,p,C.a3,p,p,p,p,p,p,w))
v=C.b.az(v,s+t[0].length)}},
$S:3}
B.bRS.prototype={
$0(){return this.a.Nc(this.b,this.c)},
$S:0}
B.bRT.prototype={
$0(){return this.b.Nc(this.c,this.a.a)},
$S:0}
B.bRV.prototype={
$1(d){return C.b.q(d)},
$S:7}
B.bRW.prototype={
$1(d){return d.length!==0},
$S:1}
B.bRX.prototype={
$0(){var x,w=this,v=null,u=w.b
if(u.length===0)return
x=w.e
w.c.push(new A.B(C.ce,A.eF(A.bz(w.a.a4c(w.d,C.c.a3(u," "),x),v,v,v,v,v,v,v,v,v,v),v,v,v,x,v),v))
C.c.a6(u)},
$S:0}
B.dyA.prototype={
$1(d){var x=d.dr(1),w=A.b7(x==null?"":x,null)
if(w==null){x=d.dr(0)
x.toString}else x=A.f4(w)
return x},
$S:14}
B.dIv.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:107}
B.dIu.prototype={
$3(d,e,f){return this.a},
$S:110}
B.b1o.prototype={
$1(d){var x=this.a
return B.dYW(x)==null||d.r===B.dYW(x)},
$S:z+0}
B.dL8.prototype={
$2(d,e){var x=e.w.ab(0,d.w)
return x!==0?x:C.b.ab(e.a,d.a)},
$S:z+1};(function installTearOffs(){var x=a._static_1
x(B,"ebT","es5",2)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.adB,A.a_)
w(A.c0,[B.bRN,B.bRO,B.bRP,B.bRQ,B.bRR,B.bRY,B.bRZ,B.bS_,B.bRU,B.bRV,B.bRW,B.dyA,B.dIv,B.dIu,B.b1o])
w(A.ck,[B.bRS,B.bRT,B.bRX])
x(B.hN,A.Q)
x(B.MU,A.fk)
x(B.dL8,A.cK)})()
A.bE(b.typeUniverse,JSON.parse('{"adB":{"a_":[],"m":[]}}'))
var y=(function rtii(){var x=A.K
return{R:x("q<fM>"),p:x("q<hN>"),s:x("q<c>"),D:x("q<m>"),P:x("L<hN>"),j:x("L<@>"),f:x("V<@,@>"),e:x("aa<c,c>"),F:x("qV"),N:x("c"),q:x("ff"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.mV=new B.MU(0,"todas")
D.Wt=new A.u(I.cT,null,null,null,null,null,C.ad)
D.aJV=new A.u(null,null,H.W5,null,null,null,C.k)
D.a0q=new A.O(24,40,24,40)
D.b6e=new A.O(8,0,0,8)
D.c3v=x(["migalhas","migalhas","gran_concursos","gran_oab"],y.s)
D.c4B=x(["resumo","descricao","description","conteudo_md","conteudo","content"],y.s)
D.c5O=x(["url","src","href","@url","link","content","medium","imagem_url","capa_url","thumbnail","og_image"],y.s)
D.aCq=new B.MU(1,"juridicas")
D.aCr=new B.MU(2,"concursos")
D.aCs=new B.MU(3,"oab")
D.a75=x([D.mV,D.aCq,D.aCr,D.aCs],A.K("q<MU>"))
D.FH=x([],y.p)
D.adt=x(["migalhas","gran_concursos","gran_oab"],y.s)
D.cIg=x(["imagem_url","imagemUrl","imagem","capa_url","capaUrl","capa","thumbnail_url","thumbnail","thumb_url","thumb","og_image","ogImage","image_url","imageUrl","image","foto_url","foto","media_url","media","enclosure","featured_image","featured_media"],y.s)
D.d7N={migalhas:0,gran_oab:1,gran_concursos:2}
D.cXr=new A.a2(D.d7N,["https://www.migalhas.com.br","https://oab.grancursosonline.com.br","https://blog.grancursosonline.com.br"],A.K("a2<c,c>"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"f1G","ejK",()=>A.S("^(#{1,6})\\s+(.*)$",!0,!1,!1,!1))
x($,"f_L","eiw",()=>A.S("^[-*\u2022]\\s+(.*)$",!0,!1,!1,!1))
x($,"f0J","ejb",()=>A.S("^(\\d+)[.)]\\s+(.*)$",!0,!1,!1,!1))
x($,"eYi","egQ",()=>A.S("(R\\$\\s?[\\d.]+(?:,\\d{2})?|\\d{1,2}/\\d{1,2}(?:/\\d{2,4})?|\\d{1,2} de (?:janeiro|fevereiro|mar\xe7o|marco|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro)(?: de \\d{4})?|\\d[\\d.]*\\s+vagas?|[Ee]dital\\s+(?:n[\xbao.]?\\s*)?[\\d./-]+|inscri\xe7\xf5es at\xe9 [^,.;]+|prazo (?:final )?at\xe9 [^,.;]+)",!0,!1,!1,!1))
x($,"eYj","egR",()=>A.S("\\[([^\\]]+)\\]\\((https?://(?:[^\\s()]|\\([^\\s()]*\\))+)\\)|\\*\\*([^*]+)\\*\\*|__([^_]+)__|\\*([^*\\n]+)\\*|_([^_\\n]+)_|`([^`\\n]+)`|(https?://(?:[^\\s()]|\\([^\\s()]*\\))+)",!0,!1,!1,!1))})()};
(a=>{a["6sP/u4Y/5BDcPDX1cz7bhufinBk="]=a.current})($__dart_deferred_initializers__);