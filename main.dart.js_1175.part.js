((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
exK(d){var x=null,w=y.N,v=A.H(w,w),u=A.h2(d,A.T("^[ \\t]*\\[([^\\]]+)\\]:[ \\t]*<?(https?://[^\\s>]+)>?[^\\n]*$",!0,!1,!0,!1),new B.bRJ(v),x)
if(v.a!==0)u=A.h2(u,A.T("\\[([^\\]]*)\\]\\[([^\\]]*)\\]",!0,!1,!1,!1),new B.bRK(v),x)
return A.h2(A.h2(A.h2(u,A.T("\\[([^\\]]*)\\]\\s*\\(\\s*([^)]*?)\\s*\\)",!0,!1,!1,!1),new B.bRL(),x),A.T("(\\*\\*|__|\\*|_)(\\[[^\\]]+\\]\\(https?://[^)\\s]+\\))\\1",!0,!1,!1,!1),new B.bRM(),x),A.T("<(https?://[^\\s>]+)>",!0,!1,!1,!1),new B.bRN(),x)},
exL(d){var x,w=A.a6(d,"\r\n","\n")
w=A.h2(A.h2(A.h2(A.a6(w,"\r","\n"),A.T("<(strong|b)>([\\s\\S]*?)</\\1>",!1,!1,!1,!1),new B.bRU(),null),A.T("<(em|i)>([\\s\\S]*?)</\\1>",!1,!1,!1,!1),new B.bRV(),null),A.T('<a[^>]+href=["\\x27]([^"\\x27]+)["\\x27][^>]*>([\\s\\S]*?)</a>',!1,!1,!1,!1),new B.bRW(),null)
x=A.T("<br\\s*/?>",!1,!1,!1,!1)
w=A.a6(w,x,"\n")
x=A.T("</(p|div|section|article|li)>",!1,!1,!1,!1)
w=A.a6(w,x,"\n\n")
x=A.T("<[^>]*>",!0,!1,!1,!1)
w=A.a6(w,x," ")
x=A.T("!\\[[^\\]]*\\]\\([^)]*\\)",!0,!1,!1,!1)
w=A.a6(w,x,"")
w=A.a6(w,"&nbsp;"," ")
w=A.a6(w,"&amp;","&")
x=A.T("[ \\t]+",!0,!1,!1,!1)
w=A.a6(w,x," ")
x=A.T(" *\\n *",!0,!1,!1,!1)
w=A.a6(w,x,"\n")
x=A.T("\\n{3,}",!0,!1,!1,!1)
w=B.exK(C.b.q(A.a6(w,x,"\n\n")))
x=A.T("\\n{3,}",!0,!1,!1,!1)
return C.b.q(A.a6(w,x,"\n\n"))},
adB:function adB(d,e,f){this.c=d
this.d=e
this.a=f},
bRJ:function bRJ(d){this.a=d},
bRK:function bRK(d){this.a=d},
bRL:function bRL(){},
bRM:function bRM(){},
bRN:function bRN(){},
bRU:function bRU(){},
bRV:function bRV(){},
bRW:function bRW(){},
bRQ:function bRQ(d,e,f){this.a=d
this.b=e
this.c=f},
bRO:function bRO(d,e,f){this.a=d
this.b=e
this.c=f},
bRP:function bRP(d,e,f){this.a=d
this.b=e
this.c=f},
bRR:function bRR(){},
bRS:function bRS(){},
bRT:function bRT(d,e,f,g,h){var _=this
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
return A.h2(A.a6(x,"&gt;",">"),A.T("&#(\\d+);",!0,!1,!1,!1),new B.dyz(),null)},
eD0(d,e){var x,w=A.jA(C.b.q(d))
if(w!=null&&w.gkH(w).length!==0)return w
x=D.cXs.h(0,C.b.q(e))
return x==null?null:A.d5(x+"/",0,null)},
GL(d,e,f){var x,w,v,u,t,s,r,q,p=null
if(y.j.b(d)){for(x=J.aj(d);x.t();){w=B.GL(x.gC(x),e,f)
if(w!=null)return w}return p}if(y.f.b(d)){for(x=J.P(d),v=0;v<11;++v){w=B.GL(x.h(d,D.c5P[v]),e,f)
if(w!=null)return w}return p}u=C.b.q(B.eE4(B.va(d)))
x=u.length
if(x>=2)if(!(C.b.O(u,'"')&&C.b.cK(u,'"')))t=C.b.O(u,"'")&&C.b.cK(u,"'")
else t=!0
else t=!1
if(t)u=C.b.q(C.b.Z(u,1,x-1))
s=u.toLowerCase()
if(u.length===0||s==="null"||s==="undefined"||C.b.O(s,"data:")||C.b.O(s,"javascript:"))return p
u=A.a6(u,"\\","/")
x=A.T("\\s+\\d+[wx](,|$)",!0,!1,!1,!1)
if(x.b.test(u))u=C.c.gN(C.b.dl(u,A.T("\\s+",!0,!1,!1,!1)))
u=A.a6(u," ","%20")
if(C.b.O(u,"//"))u="https:"+u
else if(C.b.O(s,"http://"))u="https://"+C.b.aA(u,7)
else if(!C.b.O(s,"https://")){x=A.T("^[a-zA-Z0-9-]+(\\.[a-zA-Z0-9-]+)+(/|$)",!0,!1,!1,!1)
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
for(v=0;v<22;++v){u=B.GL(m.h(d,D.cIh[v]),w,x)
if(u!=null)return u}t=A.T('!\\[[^\\]]*\\]\\(([^)\\s]+)[^)]*\\)|<img[^>]+src=["\\x27]([^"\\x27]+)',!0,!1,!1,!1)
for(l=y.F,v=0;v<6;++v){s=m.h(d,D.c4C[v])
r=s==null?null:C.b.q(J.a3(s))
if(r==null)r=""
if(r.length===0)continue
for(s=t.iu(0,r),s=new A.o4(s.a,s.b,s.c);s.t();){q=s.d
p=(q==null?l.a(q):q).b
o=p[1]
u=B.GL(o==null?p[2]:o,w,x)
if(u!=null){n=u.toLowerCase()
p=!0
if(!A.ds(n,"whatsapp",0))if(!A.ds(n,"emoji",0))if(!A.ds(n,"gravatar",0))if(!A.ds(n,"/avatar",0))if(!A.ds(n,"spacer",0))if(!A.ds(n,"pixel.gif",0))if(!A.ds(n,"logo-",0))p=A.ds(n,"/logo",0)
p=!p}else p=!1
if(p)return u}}return null},
dIt(d,e,f){var x=null
if(d==null||d.length===0)return f
return A.hF(d,C.w,e,new B.dIu(f),C.aV,!1,x,x,new B.dIv(f),x,x,C.UL,x)},
x7(d){return""+d.gdU()+"-"+C.b.aN(C.m.n(d.ge3()),2,"0")+"-"+C.b.aN(C.m.n(d.gek()),2,"0")},
es5(d){return B.e22(d)},
e22(d){var x="fonte",w="migalhas",v="categoria",u=J.P(d),t=B.va(u.h(d,x)).length===0?w:B.va(u.h(d,x)),s=B.va(u.h(d,"id")),r=B.va(u.h(d,"titulo")),q=B.va(u.h(d,"resumo")),p=B.eb9(d),o=B.va(u.h(d,v)).length===0?"Not\xedcia Jur\xeddica":B.va(u.h(d,v)),n=B.va(u.h(d,"link")),m=B.va(u.h(d,x)).length===0?w:B.va(u.h(d,x))
u=A.en(B.va(u.h(d,"data_publicacao")))
u=u==null?null:u.hR()
if(u==null)u=new A.aL(Date.now(),0,!1)
return new B.hN(t+":"+s,r,q,p,o,n,m,u)},
arQ(d){var x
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
b1j(d){return new B.b1k(d)},
ed5(d){var x,w,v,u,t,s,r,q,p=new B.dL9(),o=y.p,n=A.a5(["migalhas",A.a([],o),"gran_concursos",A.a([],o),"gran_oab",A.a([],o)],y.N,y.P)
for(x=J.cV(d),w=x.gS(d);w.t();){v=w.gC(w)
u=v.r
n.h(0,n.V(0,u)?u:"migalhas").push(v)}for(w=new A.fa(n,n.r,n.e);w.t();)J.tJ(w.d,p)
t=A.a([],o)
s=x.gD(d)
while(s>0)for(r=0;r<4;++r){q=n.h(0,D.c3w[r])
if(q.length===0)continue
t.push(C.c.iE(q,0));--s}return t},
dyz:function dyz(){},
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
b1k:function b1k(d){this.a=d},
dL9:function dL9(){}},D,F,G,H,I
J=c[1]
A=c[0]
C=c[2]
E=c[505]
B=a.updateHolder(c[128],B)
D=c[651]
F=c[421]
G=c[175]
H=c[445]
I=c[561]
B.adB.prototype={
Nb(d,e){return this.b9u(d,e)},
b9u(d,e){var x=0,w=A.l(y.H),v=1,u=[],t,s,r,q,p,o,n
var $async$Nb=A.h(function(f,g){if(f===1){u.push(g)
x=v}for(;;)switch(x){case 0:p=A.jA(e)
o=!1
if(p!=null)r=p.gee()==="http"||p.gee()==="https"
else r=!1
x=r?2:3
break
case 2:v=5
x=8
return A.b(A.iX(p,C.eb,null),$async$Nb)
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
case 7:case 3:if(!o&&d.e!=null)d.a_(y.q).f.aJ(E.atP)
return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$Nb,w)},
a4c(d,e,f){var x,w,v,u,t,s,r,q,p,o=null,n=C.b.k(e,"**")||C.b.k(e,"__"),m=A.a([],y.R),l=new B.bRQ(n,m,f)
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
m.push(new A.uV(A.cK(o,A.d(t,o,o,o,o,o,f.aPE(C.o,C.ab,C.q),o,o,o),C.G,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new B.bRO(this,d,s),o,o,o,o,o,o,o,o,o,o,!1,C.aJ),C.vU,C.bn,o))}else{t=v[3]
if(t!=null||v[4]!=null){t=t
if(t==null)t=v[4]
s=f.a5X(C.q)
m.push(new A.bm(t,o,o,C.a3,o,o,o,o,o,o,s))}else{t=v[5]
if(t!=null||v[6]!=null){t=t
if(t==null)t=v[6]
s=f.JY(C.bx)
m.push(new A.bm(t,o,o,C.a3,o,o,o,o,o,o,s))}else{t=v[7]
if(t!=null){s=f.bXy("monospace")
m.push(new A.bm(t,o,o,C.a3,o,o,o,o,o,o,s))}else{t=v[8]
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
t=p}m.push(new A.uV(A.cK(o,A.d(r.a,o,o,o,o,o,f.aPE(C.o,C.ab,C.q),o,o,o),C.G,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new B.bRP(r,this,d),o,o,o,o,o,o,o,o,o,o,!1,C.aJ),C.vU,C.bn,o))
if(q.length!==0)m.push(new A.bm(q,o,o,C.a3,o,o,o,o,o,o,f))}}}}}x=C.b.aA(x,u+v[0].length)}return m},
A(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.d,g=A.af(i,i,C.a4.j(0.9),i,i,i,i,i,i,i,i,h,i,i,C.q,i,1.6,!0,i,i,i,i,i,i,i,i),f=y.D,e=A.a([],f),d=B.exL(j.c).split("\n\n")
for(x=d.length,h+=4,w=y.s,v=y.e,u=0;u<d.length;d.length===x||(0,A.I)(d),++u){t=new A.aa(A.a(d[u].split("\n"),w),new B.bRR(),v).bE(0,new B.bRS())
s=A.a([],w)
r=new B.bRT(j,s,e,a0,g)
for(q=J.aj(t.a),p=new A.j8(q,t.b);p.t();){o=q.gC(q)
n=$.ejK().br(o)
m=$.eiw().br(o)
l=$.ejb().br(o)
if(n!=null){r.$0()
o=n.b[2]
o.toString
k=g.bZe(C.f,"PlusJakartaSans",h,C.q,1.3)
o=j.a4c(a0,o,k)
e.push(new A.B(F.a_r,A.eG(new A.bm(i,o,i,C.a3,i,i,i,i,i,i,i),i,i,i,k,i),i))}else{k=m==null
if(!k||l!=null){r.$0()
o=!k?"\u2022":A.n(l.b[1])+"."
o=A.d(o,i,i,i,i,i,g.pq(C.o,C.q),i,i,i)
k=k?i:m.b[1]
if(k==null){k=l.b[2]
k.toString}k=j.a4c(a0,k,g)
e.push(new A.B(D.b6g,new A.aU(C.E,C.d,C.e,C.n,i,C.i,i,0,A.a([new A.ac(26,i,o,i),new A.aO(1,C.P,A.eG(new A.bm(i,k,i,C.a3,i,i,i,i,i,i,i),i,i,i,g,i),i)],f),i),i))}else if(C.b.O(o,"> ")){r.$0()
o=j.a4c(a0,C.b.aA(o,2),g)
e.push(A.r(i,A.eG(new A.bm(i,o,i,C.a3,i,i,i,i,i,i,i),i,i,i,g,i),C.h,i,i,D.aJY,i,i,i,C.ce,C.fb,i,i,i))}else s.push(o)}}r.$0()}if(e.length===0)return A.d("Conte\xfado n\xe3o dispon\xedvel.",i,i,i,i,i,g,i,i,i)
return G.dRw(A.x(e,C.n,i,C.d,C.e,0,C.i))}}
B.hN.prototype={
gUO(){var x=this.a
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
B.bRJ.prototype={
$1(d){var x,w=d.dA(1)
w.toString
w=C.b.q(w)
x=d.dA(2)
x.toString
this.a.m(0,w.toLowerCase(),x)
return""},
$S:15}
B.bRK.prototype={
$1(d){var x,w
if(d.dA(2).length===0){x=d.dA(1)
x.toString}else{x=d.dA(2)
x.toString}w=this.a.h(0,C.b.q(x).toLowerCase())
if(w==null){x=d.dA(0)
x.toString}else x="["+A.n(d.dA(1))+"]("+w+")"
return x},
$S:15}
B.bRL.prototype={
$1(d){var x,w,v,u=d.dA(2)
u.toString
x=C.b.q(u)
u=A.T("\\s+[\"'][^\"']*[\"']\\s*$",!0,!1,!1,!1)
u=A.a6(x,u,"")
w=A.T("\\s+",!0,!1,!1,!1)
u=A.a6(u,w,"")
w=A.T("^<|>$",!0,!1,!1,!1)
x=A.a6(u,w,"")
if(!C.b.O(x,"http://")&&!C.b.O(x,"https://")){u=d.dA(0)
u.toString
return u}u=d.dA(1)
u.toString
w=A.T("\\s+",!0,!1,!1,!1)
u=A.a6(u,w," ")
w=A.T("^\\*\\*|\\*\\*$",!0,!1,!1,!1)
u=A.a6(u,w,"")
w=A.T("^__|^_|__$|_$",!0,!1,!1,!1)
v=C.b.q(A.a6(u,w,""))
u=A.T("[A-Za-z0-9\xc0-\xff]",!0,!1,!1,!1)
return"["+(!u.b.test(v)?"Abrir link":v)+"]("+x+")"},
$S:15}
B.bRM.prototype={
$1(d){var x=d.dA(2)
x.toString
return x},
$S:15}
B.bRN.prototype={
$1(d){return"["+A.n(d.dA(1))+"]("+A.n(d.dA(1))+")"},
$S:15}
B.bRU.prototype={
$1(d){var x=d.dA(2)
x.toString
return"**"+C.b.q(x)+"**"},
$S:15}
B.bRV.prototype={
$1(d){var x=d.dA(2)
x.toString
return"*"+C.b.q(x)+"*"},
$S:15}
B.bRW.prototype={
$1(d){var x=d.dA(2)
x.toString
return"["+C.b.q(x)+"]("+A.n(d.dA(1))+")"},
$S:15}
B.bRQ.prototype={
$1(d){var x,w,v,u,t,s,r,q=this,p=null
if(d.length===0)return
if(q.a){q.b.push(A.bz(p,p,p,p,p,p,p,p,p,q.c,d))
return}for(x=q.b,w=q.c,v=d;v.length!==0;){u=$.egQ().br(v)
if(u==null){x.push(new A.bm(v,p,p,C.a3,p,p,p,p,p,p,w))
break}t=u.b
s=t.index
if(s>0){r=C.b.Z(v,0,s)
x.push(new A.bm(r,p,p,C.a3,p,p,p,p,p,p,w))}r=t[0]
x.push(new A.bm(r,p,p,C.a3,p,p,p,p,p,p,w))
v=C.b.aA(v,s+t[0].length)}},
$S:3}
B.bRO.prototype={
$0(){return this.a.Nb(this.b,this.c)},
$S:0}
B.bRP.prototype={
$0(){return this.b.Nb(this.c,this.a.a)},
$S:0}
B.bRR.prototype={
$1(d){return C.b.q(d)},
$S:7}
B.bRS.prototype={
$1(d){return d.length!==0},
$S:1}
B.bRT.prototype={
$0(){var x,w=this,v=null,u=w.b
if(u.length===0)return
x=w.e
w.c.push(new A.B(C.ce,A.eG(A.bz(w.a.a4c(w.d,C.c.a3(u," "),x),v,v,v,v,v,v,v,v,v,v),v,v,v,x,v),v))
C.c.a6(u)},
$S:0}
B.dyz.prototype={
$1(d){var x=d.dA(1),w=A.b7(x==null?"":x,null)
if(w==null){x=d.dA(0)
x.toString}else x=A.f4(w)
return x},
$S:15}
B.dIv.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:109}
B.dIu.prototype={
$3(d,e,f){return this.a},
$S:119}
B.b1k.prototype={
$1(d){var x=this.a
return B.dYW(x)==null||d.r===B.dYW(x)},
$S:z+0}
B.dL9.prototype={
$2(d,e){var x=e.w.ab(0,d.w)
return x!==0?x:C.b.ab(e.a,d.a)},
$S:z+1};(function installTearOffs(){var x=a._static_1
x(B,"ebT","es5",2)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.adB,A.a_)
w(A.c0,[B.bRJ,B.bRK,B.bRL,B.bRM,B.bRN,B.bRU,B.bRV,B.bRW,B.bRQ,B.bRR,B.bRS,B.dyz,B.dIv,B.dIu,B.b1k])
w(A.cm,[B.bRO,B.bRP,B.bRT])
x(B.hN,A.Q)
x(B.MU,A.fk)
x(B.dL9,A.cM)})()
A.bE(b.typeUniverse,JSON.parse('{"adB":{"a_":[],"m":[]}}'))
var y=(function rtii(){var x=A.K
return{R:x("q<fT>"),p:x("q<hN>"),s:x("q<c>"),D:x("q<m>"),P:x("L<hN>"),j:x("L<@>"),f:x("V<@,@>"),e:x("aa<c,c>"),F:x("qV"),N:x("c"),q:x("ff"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.mV=new B.MU(0,"todas")
D.Wo=new A.u(H.cT,null,null,null,null,null,C.ad)
D.aJY=new A.u(null,null,I.W0,null,null,null,C.k)
D.a0q=new A.O(24,40,24,40)
D.b6g=new A.O(8,0,0,8)
D.c3w=x(["migalhas","migalhas","gran_concursos","gran_oab"],y.s)
D.c4C=x(["resumo","descricao","description","conteudo_md","conteudo","content"],y.s)
D.c5P=x(["url","src","href","@url","link","content","medium","imagem_url","capa_url","thumbnail","og_image"],y.s)
D.aCs=new B.MU(1,"juridicas")
D.aCt=new B.MU(2,"concursos")
D.aCu=new B.MU(3,"oab")
D.a77=x([D.mV,D.aCs,D.aCt,D.aCu],A.K("q<MU>"))
D.FG=x([],y.p)
D.adv=x(["migalhas","gran_concursos","gran_oab"],y.s)
D.cIh=x(["imagem_url","imagemUrl","imagem","capa_url","capaUrl","capa","thumbnail_url","thumbnail","thumb_url","thumb","og_image","ogImage","image_url","imageUrl","image","foto_url","foto","media_url","media","enclosure","featured_image","featured_media"],y.s)
D.d7M={migalhas:0,gran_oab:1,gran_concursos:2}
D.cXs=new A.a2(D.d7M,["https://www.migalhas.com.br","https://oab.grancursosonline.com.br","https://blog.grancursosonline.com.br"],A.K("a2<c,c>"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"f1F","ejK",()=>A.T("^(#{1,6})\\s+(.*)$",!0,!1,!1,!1))
x($,"f_K","eiw",()=>A.T("^[-*\u2022]\\s+(.*)$",!0,!1,!1,!1))
x($,"f0I","ejb",()=>A.T("^(\\d+)[.)]\\s+(.*)$",!0,!1,!1,!1))
x($,"eYh","egQ",()=>A.T("(R\\$\\s?[\\d.]+(?:,\\d{2})?|\\d{1,2}/\\d{1,2}(?:/\\d{2,4})?|\\d{1,2} de (?:janeiro|fevereiro|mar\xe7o|marco|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro)(?: de \\d{4})?|\\d[\\d.]*\\s+vagas?|[Ee]dital\\s+(?:n[\xbao.]?\\s*)?[\\d./-]+|inscri\xe7\xf5es at\xe9 [^,.;]+|prazo (?:final )?at\xe9 [^,.;]+)",!0,!1,!1,!1))
x($,"eYi","egR",()=>A.T("\\[([^\\]]+)\\]\\((https?://(?:[^\\s()]|\\([^\\s()]*\\))+)\\)|\\*\\*([^*]+)\\*\\*|__([^_]+)__|\\*([^*\\n]+)\\*|_([^_\\n]+)_|`([^`\\n]+)`|(https?://(?:[^\\s()]|\\([^\\s()]*\\))+)",!0,!1,!1,!1))})()};
(a=>{a["tqot5fgDvp64TJp+Zsnb7+/ncj0="]=a.current})($__dart_deferred_initializers__);