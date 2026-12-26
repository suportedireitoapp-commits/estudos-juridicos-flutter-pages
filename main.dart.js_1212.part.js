((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
eyv(d){var x=null,w=y.N,v=A.H(w,w),u=A.fW(d,A.S("^[ \\t]*\\[([^\\]]+)\\]:[ \\t]*<?(https?://[^\\s>]+)>?[^\\n]*$",!0,!1,!0,!1),new B.bRT(v),x)
if(v.a!==0)u=A.fW(u,A.S("\\[([^\\]]*)\\]\\[([^\\]]*)\\]",!0,!1,!1,!1),new B.bRU(v),x)
return A.fW(A.fW(A.fW(u,A.S("\\[([^\\]]*)\\]\\s*\\(\\s*([^)]*?)\\s*\\)",!0,!1,!1,!1),new B.bRV(),x),A.S("(\\*\\*|__|\\*|_)(\\[[^\\]]+\\]\\(https?://[^)\\s]+\\))\\1",!0,!1,!1,!1),new B.bRW(),x),A.S("<(https?://[^\\s>]+)>",!0,!1,!1,!1),new B.bRX(),x)},
eyw(d){var x,w=A.a6(d,"\r\n","\n")
w=A.fW(A.fW(A.fW(A.a6(w,"\r","\n"),A.S("<(strong|b)>([\\s\\S]*?)</\\1>",!1,!1,!1,!1),new B.bS3(),null),A.S("<(em|i)>([\\s\\S]*?)</\\1>",!1,!1,!1,!1),new B.bS4(),null),A.S('<a[^>]+href=["\\x27]([^"\\x27]+)["\\x27][^>]*>([\\s\\S]*?)</a>',!1,!1,!1,!1),new B.bS5(),null)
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
w=B.eyv(C.b.q(A.a6(w,x,"\n\n")))
x=A.S("\\n{3,}",!0,!1,!1,!1)
return C.b.q(A.a6(w,x,"\n\n"))},
adL:function adL(d,e,f){this.c=d
this.d=e
this.a=f},
bRT:function bRT(d){this.a=d},
bRU:function bRU(d){this.a=d},
bRV:function bRV(){},
bRW:function bRW(){},
bRX:function bRX(){},
bS3:function bS3(){},
bS4:function bS4(){},
bS5:function bS5(){},
bS_:function bS_(d,e,f){this.a=d
this.b=e
this.c=f},
bRY:function bRY(d,e,f){this.a=d
this.b=e
this.c=f},
bRZ:function bRZ(d,e,f){this.a=d
this.b=e
this.c=f},
bS0:function bS0(){},
bS1:function bS1(){},
bS2:function bS2(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
vc(d){var x=d==null?null:C.b.q(J.a1(d))
return x==null?"":x},
eET(d){var x=A.a6(d,"&amp;","&")
x=A.a6(x,"&quot;",'"')
x=A.a6(x,"&apos;","'")
x=A.a6(x,"&lt;","<")
return A.fW(A.a6(x,"&gt;",">"),A.S("&#(\\d+);",!0,!1,!1,!1),new B.dz_(),null)},
eDP(d,e){var x,w=A.jA(C.b.q(d))
if(w!=null&&w.gkI(w).length!==0)return w
x=D.cWL.h(0,C.b.q(e))
return x==null?null:A.d6(x+"/",0,null)},
GK(d,e,f){var x,w,v,u,t,s,r,q,p=null
if(y.j.b(d)){for(x=J.aj(d);x.t();){w=B.GK(x.gC(x),e,f)
if(w!=null)return w}return p}if(y.f.b(d)){for(x=J.P(d),v=0;v<11;++v){w=B.GK(x.h(d,D.c5b[v]),e,f)
if(w!=null)return w}return p}u=C.b.q(B.eET(B.vc(d)))
x=u.length
if(x>=2)if(!(C.b.O(u,'"')&&C.b.cJ(u,'"')))t=C.b.O(u,"'")&&C.b.cJ(u,"'")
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
else if(C.b.O(s,"http://"))u="https://"+C.b.aA(u,7)
else if(!C.b.O(s,"https://")){x=A.S("^[a-zA-Z0-9-]+(\\.[a-zA-Z0-9-]+)+(/|$)",!0,!1,!1,!1)
if(x.b.test(u))u="https://"+u
else{r=B.eDP(f,e)
if(r==null)return p
u=r.aj(u).n(0)}}q=A.jA(u)
if(q==null||q.gee()!=="https"||!C.b.k(q.gkI(q),"."))return p
return u},
ebR(d){var x,w,v,u,t,s,r,q,p,o,n,m=J.P(d),l=m.h(d,"link")
if(l==null)l=m.h(d,"url")
x=B.vc(l==null?m.h(d,"permalink"):l)
l=m.h(d,"fonte")
w=B.vc(l==null?m.h(d,"source"):l)
for(v=0;v<22;++v){u=B.GK(m.h(d,D.cHB[v]),w,x)
if(u!=null)return u}t=A.S('!\\[[^\\]]*\\]\\(([^)\\s]+)[^)]*\\)|<img[^>]+src=["\\x27]([^"\\x27]+)',!0,!1,!1,!1)
for(l=y.F,v=0;v<6;++v){s=m.h(d,D.c3Y[v])
r=s==null?null:C.b.q(J.a1(s))
if(r==null)r=""
if(r.length===0)continue
for(s=t.hL(0,r),s=new A.o4(s.a,s.b,s.c);s.t();){q=s.d
p=(q==null?l.a(q):q).b
o=p[1]
u=B.GK(o==null?p[2]:o,w,x)
if(u!=null){n=u.toLowerCase()
p=!0
if(!A.dD(n,"whatsapp",0))if(!A.dD(n,"emoji",0))if(!A.dD(n,"gravatar",0))if(!A.dD(n,"/avatar",0))if(!A.dD(n,"spacer",0))if(!A.dD(n,"pixel.gif",0))if(!A.dD(n,"logo-",0))p=A.dD(n,"/logo",0)
p=!p}else p=!1
if(p)return u}}return null},
dJ1(d,e,f){var x=null
if(d==null||d.length===0)return f
return A.hG(d,C.x,e,new B.dJ2(f),C.aV,!1,x,x,new B.dJ3(f),x,x,C.UV,x)},
x6(d){return""+d.gdV()+"-"+C.b.aN(C.m.n(d.ge4()),2,"0")+"-"+C.b.aN(C.m.n(d.gel()),2,"0")},
esO(d){return B.e2G(d)},
e2G(d){var x="fonte",w="migalhas",v="categoria",u=J.P(d),t=B.vc(u.h(d,x)).length===0?w:B.vc(u.h(d,x)),s=B.vc(u.h(d,"id")),r=B.vc(u.h(d,"titulo")),q=B.vc(u.h(d,"resumo")),p=B.ebR(d),o=B.vc(u.h(d,v)).length===0?"Not\xedcia Jur\xeddica":B.vc(u.h(d,v)),n=B.vc(u.h(d,"link")),m=B.vc(u.h(d,x)).length===0?w:B.vc(u.h(d,x))
u=A.e6(B.vc(u.h(d,"data_publicacao")))
u=u==null?null:u.hF()
if(u==null)u=new A.aK(Date.now(),0,!1)
return new B.hN(t+":"+s,r,q,p,o,n,m,u)},
as3(d){var x
switch(d.a){case 0:x="Todas"
break
case 1:x="Jur\xeddicas"
break
case 2:x="Concursos"
break
case 3:x="OAB"
break
default:x=null}return x},
dZy(d){var x=null
switch(d.a){case 0:break
case 1:x="migalhas"
break
case 2:x="gran_concursos"
break
case 3:x="gran_oab"
break}return x},
b1I(d){return new B.b1J(d)},
edP(d){var x,w,v,u,t,s,r,q,p=new B.dLH(),o=y.p,n=A.a5(["migalhas",A.a([],o),"gran_concursos",A.a([],o),"gran_oab",A.a([],o)],y.N,y.P)
for(x=J.cU(d),w=x.gS(d);w.t();){v=w.gC(w)
u=v.r
n.h(0,n.V(0,u)?u:"migalhas").push(v)}for(w=new A.fa(n,n.r,n.e);w.t();)J.tJ(w.d,p)
t=A.a([],o)
s=x.gD(d)
while(s>0)for(r=0;r<4;++r){q=n.h(0,D.c2T[r])
if(q.length===0)continue
t.push(C.c.iF(q,0));--s}return t},
dz_:function dz_(){},
dJ3:function dJ3(d){this.a=d},
dJ2:function dJ2(d){this.a=d},
hN:function hN(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
MV:function MV(d,e){this.a=d
this.b=e},
b1J:function b1J(d){this.a=d},
dLH:function dLH(){}},D,F,G,H,I
J=c[1]
A=c[0]
C=c[2]
E=c[1000]
B=a.updateHolder(c[127],B)
D=c[654]
F=c[424]
G=c[176]
H=c[564]
I=c[448]
B.adL.prototype={
N8(d,e){return this.b9h(d,e)},
b9h(d,e){var x=0,w=A.l(y.H),v=1,u=[],t,s,r,q,p,o,n
var $async$N8=A.h(function(f,g){if(f===1){u.push(g)
x=v}for(;;)switch(x){case 0:p=A.jA(e)
o=!1
if(p!=null)r=p.gee()==="http"||p.gee()==="https"
else r=!1
x=r?2:3
break
case 2:v=5
x=8
return A.b(A.iW(p,C.ec,null),$async$N8)
case 8:o=g
v=1
x=7
break
case 5:v=4
n=u.pop()
t=A.a0(n)
s=A.ak(n)
x=7
break
case 4:x=1
break
case 7:case 3:if(!o&&d.e!=null)d.a_(y.q).f.aK(E.dPd)
return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$N8,w)},
a43(d,e,f){var x,w,v,u,t,s,r,q,p,o=null,n=C.b.k(e,"**")||C.b.k(e,"__"),m=A.a([],y.R),l=new B.bS_(n,m,f)
for(x=e;x.length!==0;){w=$.ehy().bo(x)
if(w==null){l.$1(x)
break}v=w.b
u=v.index
if(u>0)l.$1(C.b.Z(x,0,u))
t=v[1]
if(t!=null){s=v[2]
s.toString
t=t
t.toString
m.push(new A.uX(A.cL(o,A.d(t,o,o,o,o,o,f.aPy(C.o,C.ab,C.p),o,o,o),C.G,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new B.bRY(this,d,s),o,o,o,o,o,o,o,o,o,o,!1,C.aJ),C.vY,C.bp,o))}else{t=v[3]
if(t!=null||v[4]!=null){t=t
if(t==null)t=v[4]
s=f.a5O(C.p)
m.push(new A.bm(t,o,o,C.a3,o,o,o,o,o,o,s))}else{t=v[5]
if(t!=null||v[6]!=null){t=t
if(t==null)t=v[6]
s=f.JW(C.bA)
m.push(new A.bm(t,o,o,C.a3,o,o,o,o,o,o,s))}else{t=v[7]
if(t!=null){s=f.bXn("monospace")
m.push(new A.bm(t,o,o,C.a3,o,o,o,o,o,o,s))}else{t=v[8]
if(t!=null){r={}
t=t
t.toString
t=r.a=t
q=""
for(;;){s=t.length
if(s!==0){t=t[s-1]
t=A.dD(".,;:",t,0)}else t=!1
if(!t)break
t=r.a
s=t.length-1
q=t[s]+q
p=C.b.Z(t,0,s)
r.a=p
t=p}m.push(new A.uX(A.cL(o,A.d(r.a,o,o,o,o,o,f.aPy(C.o,C.ab,C.p),o,o,o),C.G,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new B.bRZ(r,this,d),o,o,o,o,o,o,o,o,o,o,!1,C.aJ),C.vY,C.bp,o))
if(q.length!==0)m.push(new A.bm(q,o,o,C.a3,o,o,o,o,o,o,f))}}}}}x=C.b.aA(x,u+v[0].length)}return m},
A(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.d,g=A.ae(i,i,C.a5.j(0.9),i,i,i,i,i,i,i,i,h,i,i,C.p,i,1.6,!0,i,i,i,i,i,i,i,i),f=y.D,e=A.a([],f),d=B.eyw(j.c).split("\n\n")
for(x=d.length,h+=4,w=y.s,v=y.e,u=0;u<d.length;d.length===x||(0,A.I)(d),++u){t=new A.ab(A.a(d[u].split("\n"),w),new B.bS0(),v).bE(0,new B.bS1())
s=A.a([],w)
r=new B.bS2(j,s,e,a0,g)
for(q=J.aj(t.a),p=new A.j9(q,t.b);p.t();){o=q.gC(q)
n=$.ekr().bo(o)
m=$.ejd().bo(o)
l=$.ejT().bo(o)
if(n!=null){r.$0()
o=n.b[2]
o.toString
k=g.bZ3(C.f,"PlusJakartaSans",h,C.p,1.3)
o=j.a43(a0,o,k)
e.push(new A.C(F.a_y,A.eF(new A.bm(i,o,i,C.a3,i,i,i,i,i,i,i),i,i,i,k,i),i))}else{k=m==null
if(!k||l!=null){r.$0()
o=!k?"\u2022":A.n(l.b[1])+"."
o=A.d(o,i,i,i,i,i,g.pq(C.o,C.p),i,i,i)
k=k?i:m.b[1]
if(k==null){k=l.b[2]
k.toString}k=j.a43(a0,k,g)
e.push(new A.C(D.b5H,new A.aV(C.F,C.d,C.e,C.n,i,C.i,i,0,A.a([new A.aa(26,i,o,i),new A.aO(1,C.P,A.eF(new A.bm(i,k,i,C.a3,i,i,i,i,i,i,i),i,i,i,g,i),i)],f),i),i))}else if(C.b.O(o,"> ")){r.$0()
o=j.a43(a0,C.b.aA(o,2),g)
e.push(A.r(i,A.eF(new A.bm(i,o,i,C.a3,i,i,i,i,i,i,i),i,i,i,g,i),C.h,i,i,D.aJF,i,i,i,C.cg,C.fb,i,i,i))}else s.push(o)}}r.$0()}if(e.length===0)return A.d("Conte\xfado n\xe3o dispon\xedvel.",i,i,i,i,i,g,i,i,i)
return G.dS5(A.x(e,C.n,i,C.d,C.e,0,C.i))}}
B.hN.prototype={
gUI(){var x=this.a
return C.b.k(x,":")?C.c.gam(x.split(":")):x},
gaVH(){switch(this.r){case"gran_oab":var x="OAB"
break
case"gran_concursos":x="Concursos"
break
default:x="Jur\xeddica"
break}return x},
gaq(){return this.b}}
B.MV.prototype={
R(){return"AreaNoticiaFeed."+this.b}}
var z=a.updateTypes(["A(hN)","o(hN,hN)","hN(V<c,@>)"])
B.bRT.prototype={
$1(d){var x,w=d.dr(1)
w.toString
w=C.b.q(w)
x=d.dr(2)
x.toString
this.a.m(0,w.toLowerCase(),x)
return""},
$S:14}
B.bRU.prototype={
$1(d){var x,w
if(d.dr(2).length===0){x=d.dr(1)
x.toString}else{x=d.dr(2)
x.toString}w=this.a.h(0,C.b.q(x).toLowerCase())
if(w==null){x=d.dr(0)
x.toString}else x="["+A.n(d.dr(1))+"]("+w+")"
return x},
$S:14}
B.bRV.prototype={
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
B.bRW.prototype={
$1(d){var x=d.dr(2)
x.toString
return x},
$S:14}
B.bRX.prototype={
$1(d){return"["+A.n(d.dr(1))+"]("+A.n(d.dr(1))+")"},
$S:14}
B.bS3.prototype={
$1(d){var x=d.dr(2)
x.toString
return"**"+C.b.q(x)+"**"},
$S:14}
B.bS4.prototype={
$1(d){var x=d.dr(2)
x.toString
return"*"+C.b.q(x)+"*"},
$S:14}
B.bS5.prototype={
$1(d){var x=d.dr(2)
x.toString
return"["+C.b.q(x)+"]("+A.n(d.dr(1))+")"},
$S:14}
B.bS_.prototype={
$1(d){var x,w,v,u,t,s,r,q=this,p=null
if(d.length===0)return
if(q.a){q.b.push(A.bA(p,p,p,p,p,p,p,p,p,q.c,d))
return}for(x=q.b,w=q.c,v=d;v.length!==0;){u=$.ehx().bo(v)
if(u==null){x.push(new A.bm(v,p,p,C.a3,p,p,p,p,p,p,w))
break}t=u.b
s=t.index
if(s>0){r=C.b.Z(v,0,s)
x.push(new A.bm(r,p,p,C.a3,p,p,p,p,p,p,w))}r=t[0]
x.push(new A.bm(r,p,p,C.a3,p,p,p,p,p,p,w))
v=C.b.aA(v,s+t[0].length)}},
$S:3}
B.bRY.prototype={
$0(){return this.a.N8(this.b,this.c)},
$S:0}
B.bRZ.prototype={
$0(){return this.b.N8(this.c,this.a.a)},
$S:0}
B.bS0.prototype={
$1(d){return C.b.q(d)},
$S:7}
B.bS1.prototype={
$1(d){return d.length!==0},
$S:1}
B.bS2.prototype={
$0(){var x,w=this,v=null,u=w.b
if(u.length===0)return
x=w.e
w.c.push(new A.C(C.cg,A.eF(A.bA(w.a.a43(w.d,C.c.a3(u," "),x),v,v,v,v,v,v,v,v,v,v),v,v,v,x,v),v))
C.c.a6(u)},
$S:0}
B.dz_.prototype={
$1(d){var x=d.dr(1),w=A.b8(x==null?"":x,null)
if(w==null){x=d.dr(0)
x.toString}else x=A.fb(w)
return x},
$S:14}
B.dJ3.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:114}
B.dJ2.prototype={
$3(d,e,f){return this.a},
$S:106}
B.b1J.prototype={
$1(d){var x=this.a
return B.dZy(x)==null||d.r===B.dZy(x)},
$S:z+0}
B.dLH.prototype={
$2(d,e){var x=e.w.ac(0,d.w)
return x!==0?x:C.b.ac(e.a,d.a)},
$S:z+1};(function installTearOffs(){var x=a._static_1
x(B,"ecC","esO",2)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.adL,A.a_)
w(A.bY,[B.bRT,B.bRU,B.bRV,B.bRW,B.bRX,B.bS3,B.bS4,B.bS5,B.bS_,B.bS0,B.bS1,B.dz_,B.dJ3,B.dJ2,B.b1J])
w(A.ck,[B.bRY,B.bRZ,B.bS2])
x(B.hN,A.Q)
x(B.MV,A.fg)
x(B.dLH,A.cK)})()
A.bF(b.typeUniverse,JSON.parse('{"adL":{"a_":[],"m":[]}}'))
var y=(function rtii(){var x=A.K
return{R:x("q<fM>"),p:x("q<hN>"),s:x("q<c>"),D:x("q<m>"),P:x("L<hN>"),j:x("L<@>"),f:x("V<@,@>"),e:x("ab<c,c>"),F:x("oM"),N:x("c"),q:x("fl"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.mX=new B.MV(0,"todas")
D.Wy=new A.u(I.cT,null,null,null,null,null,C.af)
D.aJF=new A.u(null,null,H.Wa,null,null,null,C.k)
D.a0v=new A.O(24,40,24,40)
D.b5H=new A.O(8,0,0,8)
D.c2T=x(["migalhas","migalhas","gran_concursos","gran_oab"],y.s)
D.c3Y=x(["resumo","descricao","description","conteudo_md","conteudo","content"],y.s)
D.c5b=x(["url","src","href","@url","link","content","medium","imagem_url","capa_url","thumbnail","og_image"],y.s)
D.aCi=new B.MV(1,"juridicas")
D.aCj=new B.MV(2,"concursos")
D.aCk=new B.MV(3,"oab")
D.a79=x([D.mX,D.aCi,D.aCj,D.aCk],A.K("q<MV>"))
D.FR=x([],y.p)
D.adw=x(["migalhas","gran_concursos","gran_oab"],y.s)
D.cHB=x(["imagem_url","imagemUrl","imagem","capa_url","capaUrl","capa","thumbnail_url","thumbnail","thumb_url","thumb","og_image","ogImage","image_url","imageUrl","image","foto_url","foto","media_url","media","enclosure","featured_image","featured_media"],y.s)
D.d77={migalhas:0,gran_oab:1,gran_concursos:2}
D.cWL=new A.a3(D.d77,["https://www.migalhas.com.br","https://oab.grancursosonline.com.br","https://blog.grancursosonline.com.br"],A.K("a3<c,c>"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"f2A","ekr",()=>A.S("^(#{1,6})\\s+(.*)$",!0,!1,!1,!1))
x($,"f0F","ejd",()=>A.S("^[-*\u2022]\\s+(.*)$",!0,!1,!1,!1))
x($,"f1D","ejT",()=>A.S("^(\\d+)[.)]\\s+(.*)$",!0,!1,!1,!1))
x($,"eZc","ehx",()=>A.S("(R\\$\\s?[\\d.]+(?:,\\d{2})?|\\d{1,2}/\\d{1,2}(?:/\\d{2,4})?|\\d{1,2} de (?:janeiro|fevereiro|mar\xe7o|marco|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro)(?: de \\d{4})?|\\d[\\d.]*\\s+vagas?|[Ee]dital\\s+(?:n[\xbao.]?\\s*)?[\\d./-]+|inscri\xe7\xf5es at\xe9 [^,.;]+|prazo (?:final )?at\xe9 [^,.;]+)",!0,!1,!1,!1))
x($,"eZd","ehy",()=>A.S("\\[([^\\]]+)\\]\\((https?://(?:[^\\s()]|\\([^\\s()]*\\))+)\\)|\\*\\*([^*]+)\\*\\*|__([^_]+)__|\\*([^*\\n]+)\\*|_([^_\\n]+)_|`([^`\\n]+)`|(https?://(?:[^\\s()]|\\([^\\s()]*\\))+)",!0,!1,!1,!1))})()};
(a=>{a["geixvcDOFPphq/uOPFYHCfqZrHA="]=a.current})($__dart_deferred_initializers__);