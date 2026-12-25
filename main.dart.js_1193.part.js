((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
eya(d){var x=null,w=y.N,v=A.H(w,w),u=A.fW(d,A.R("^[ \\t]*\\[([^\\]]+)\\]:[ \\t]*<?(https?://[^\\s>]+)>?[^\\n]*$",!0,!1,!0,!1),new B.bRX(v),x)
if(v.a!==0)u=A.fW(u,A.R("\\[([^\\]]*)\\]\\[([^\\]]*)\\]",!0,!1,!1,!1),new B.bRY(v),x)
return A.fW(A.fW(A.fW(u,A.R("\\[([^\\]]*)\\]\\s*\\(\\s*([^)]*?)\\s*\\)",!0,!1,!1,!1),new B.bRZ(),x),A.R("(\\*\\*|__|\\*|_)(\\[[^\\]]+\\]\\(https?://[^)\\s]+\\))\\1",!0,!1,!1,!1),new B.bS_(),x),A.R("<(https?://[^\\s>]+)>",!0,!1,!1,!1),new B.bS0(),x)},
eyb(d){var x,w=A.a6(d,"\r\n","\n")
w=A.fW(A.fW(A.fW(A.a6(w,"\r","\n"),A.R("<(strong|b)>([\\s\\S]*?)</\\1>",!1,!1,!1,!1),new B.bS7(),null),A.R("<(em|i)>([\\s\\S]*?)</\\1>",!1,!1,!1,!1),new B.bS8(),null),A.R('<a[^>]+href=["\\x27]([^"\\x27]+)["\\x27][^>]*>([\\s\\S]*?)</a>',!1,!1,!1,!1),new B.bS9(),null)
x=A.R("<br\\s*/?>",!1,!1,!1,!1)
w=A.a6(w,x,"\n")
x=A.R("</(p|div|section|article|li)>",!1,!1,!1,!1)
w=A.a6(w,x,"\n\n")
x=A.R("<[^>]*>",!0,!1,!1,!1)
w=A.a6(w,x," ")
x=A.R("!\\[[^\\]]*\\]\\([^)]*\\)",!0,!1,!1,!1)
w=A.a6(w,x,"")
w=A.a6(w,"&nbsp;"," ")
w=A.a6(w,"&amp;","&")
x=A.R("[ \\t]+",!0,!1,!1,!1)
w=A.a6(w,x," ")
x=A.R(" *\\n *",!0,!1,!1,!1)
w=A.a6(w,x,"\n")
x=A.R("\\n{3,}",!0,!1,!1,!1)
w=B.eya(C.b.q(A.a6(w,x,"\n\n")))
x=A.R("\\n{3,}",!0,!1,!1,!1)
return C.b.q(A.a6(w,x,"\n\n"))},
adF:function adF(d,e,f){this.c=d
this.d=e
this.a=f},
bRX:function bRX(d){this.a=d},
bRY:function bRY(d){this.a=d},
bRZ:function bRZ(){},
bS_:function bS_(){},
bS0:function bS0(){},
bS7:function bS7(){},
bS8:function bS8(){},
bS9:function bS9(){},
bS3:function bS3(d,e,f){this.a=d
this.b=e
this.c=f},
bS1:function bS1(d,e,f){this.a=d
this.b=e
this.c=f},
bS2:function bS2(d,e,f){this.a=d
this.b=e
this.c=f},
bS4:function bS4(){},
bS5:function bS5(){},
bS6:function bS6(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
va(d){var x=d==null?null:C.b.q(J.a2(d))
return x==null?"":x},
eEv(d){var x=A.a6(d,"&amp;","&")
x=A.a6(x,"&quot;",'"')
x=A.a6(x,"&apos;","'")
x=A.a6(x,"&lt;","<")
return A.fW(A.a6(x,"&gt;",">"),A.R("&#(\\d+);",!0,!1,!1,!1),new B.dyR(),null)},
eDr(d,e){var x,w=A.jA(C.b.q(d))
if(w!=null&&w.gkH(w).length!==0)return w
x=D.cXp.h(0,C.b.q(e))
return x==null?null:A.d6(x+"/",0,null)},
GM(d,e,f){var x,w,v,u,t,s,r,q,p=null
if(y.j.b(d)){for(x=J.aj(d);x.t();){w=B.GM(x.gC(x),e,f)
if(w!=null)return w}return p}if(y.f.b(d)){for(x=J.P(d),v=0;v<11;++v){w=B.GM(x.h(d,D.c5N[v]),e,f)
if(w!=null)return w}return p}u=C.b.q(B.eEv(B.va(d)))
x=u.length
if(x>=2)if(!(C.b.O(u,'"')&&C.b.cK(u,'"')))t=C.b.O(u,"'")&&C.b.cK(u,"'")
else t=!0
else t=!1
if(t)u=C.b.q(C.b.Z(u,1,x-1))
s=u.toLowerCase()
if(u.length===0||s==="null"||s==="undefined"||C.b.O(s,"data:")||C.b.O(s,"javascript:"))return p
u=A.a6(u,"\\","/")
x=A.R("\\s+\\d+[wx](,|$)",!0,!1,!1,!1)
if(x.b.test(u))u=C.c.gN(C.b.dt(u,A.R("\\s+",!0,!1,!1,!1)))
u=A.a6(u," ","%20")
if(C.b.O(u,"//"))u="https:"+u
else if(C.b.O(s,"http://"))u="https://"+C.b.az(u,7)
else if(!C.b.O(s,"https://")){x=A.R("^[a-zA-Z0-9-]+(\\.[a-zA-Z0-9-]+)+(/|$)",!0,!1,!1,!1)
if(x.b.test(u))u="https://"+u
else{r=B.eDr(f,e)
if(r==null)return p
u=r.aj(u).n(0)}}q=A.jA(u)
if(q==null||q.gee()!=="https"||!C.b.k(q.gkH(q),"."))return p
return u},
ebz(d){var x,w,v,u,t,s,r,q,p,o,n,m=J.P(d),l=m.h(d,"link")
if(l==null)l=m.h(d,"url")
x=B.va(l==null?m.h(d,"permalink"):l)
l=m.h(d,"fonte")
w=B.va(l==null?m.h(d,"source"):l)
for(v=0;v<22;++v){u=B.GM(m.h(d,D.cIg[v]),w,x)
if(u!=null)return u}t=A.R('!\\[[^\\]]*\\]\\(([^)\\s]+)[^)]*\\)|<img[^>]+src=["\\x27]([^"\\x27]+)',!0,!1,!1,!1)
for(l=y.F,v=0;v<6;++v){s=m.h(d,D.c4z[v])
r=s==null?null:C.b.q(J.a2(s))
if(r==null)r=""
if(r.length===0)continue
for(s=t.i_(0,r),s=new A.o4(s.a,s.b,s.c);s.t();){q=s.d
p=(q==null?l.a(q):q).b
o=p[1]
u=B.GM(o==null?p[2]:o,w,x)
if(u!=null){n=u.toLowerCase()
p=!0
if(!A.dp(n,"whatsapp",0))if(!A.dp(n,"emoji",0))if(!A.dp(n,"gravatar",0))if(!A.dp(n,"/avatar",0))if(!A.dp(n,"spacer",0))if(!A.dp(n,"pixel.gif",0))if(!A.dp(n,"logo-",0))p=A.dp(n,"/logo",0)
p=!p}else p=!1
if(p)return u}}return null},
dIN(d,e,f){var x=null
if(d==null||d.length===0)return f
return A.hE(d,C.w,e,new B.dIO(f),C.aV,!1,x,x,new B.dIP(f),x,x,C.UR,x)},
x7(d){return""+d.gdV()+"-"+C.b.aN(C.m.n(d.ge4()),2,"0")+"-"+C.b.aN(C.m.n(d.gek()),2,"0")},
esv(d){return B.e2q(d)},
e2q(d){var x="fonte",w="migalhas",v="categoria",u=J.P(d),t=B.va(u.h(d,x)).length===0?w:B.va(u.h(d,x)),s=B.va(u.h(d,"id")),r=B.va(u.h(d,"titulo")),q=B.va(u.h(d,"resumo")),p=B.ebz(d),o=B.va(u.h(d,v)).length===0?"Not\xedcia Jur\xeddica":B.va(u.h(d,v)),n=B.va(u.h(d,"link")),m=B.va(u.h(d,x)).length===0?w:B.va(u.h(d,x))
u=A.en(B.va(u.h(d,"data_publicacao")))
u=u==null?null:u.hS()
if(u==null)u=new A.aK(Date.now(),0,!1)
return new B.hN(t+":"+s,r,q,p,o,n,m,u)},
arV(d){var x
switch(d.a){case 0:x="Todas"
break
case 1:x="Jur\xeddicas"
break
case 2:x="Concursos"
break
case 3:x="OAB"
break
default:x=null}return x},
dZj(d){var x=null
switch(d.a){case 0:break
case 1:x="migalhas"
break
case 2:x="gran_concursos"
break
case 3:x="gran_oab"
break}return x},
b1s(d){return new B.b1t(d)},
edv(d){var x,w,v,u,t,s,r,q,p=new B.dLs(),o=y.p,n=A.a5(["migalhas",A.a([],o),"gran_concursos",A.a([],o),"gran_oab",A.a([],o)],y.N,y.P)
for(x=J.cU(d),w=x.gS(d);w.t();){v=w.gC(w)
u=v.r
n.h(0,n.V(0,u)?u:"migalhas").push(v)}for(w=new A.fa(n,n.r,n.e);w.t();)J.tJ(w.d,p)
t=A.a([],o)
s=x.gD(d)
while(s>0)for(r=0;r<4;++r){q=n.h(0,D.c3u[r])
if(q.length===0)continue
t.push(C.c.iF(q,0));--s}return t},
dyR:function dyR(){},
dIP:function dIP(d){this.a=d},
dIO:function dIO(d){this.a=d},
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
b1t:function b1t(d){this.a=d},
dLs:function dLs(){}},D,F,G,H,I
J=c[1]
A=c[0]
C=c[2]
E=c[505]
B=a.updateHolder(c[128],B)
D=c[651]
F=c[421]
G=c[176]
H=c[562]
I=c[445]
B.adF.prototype={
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
return A.b(A.iW(p,C.eb,null),$async$Nc)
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
case 7:case 3:if(!o&&d.e!=null)d.a_(y.q).f.aJ(E.atN)
return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$Nc,w)},
a4c(d,e,f){var x,w,v,u,t,s,r,q,p,o=null,n=C.b.k(e,"**")||C.b.k(e,"__"),m=A.a([],y.R),l=new B.bS3(n,m,f)
for(x=e;x.length!==0;){w=$.ehf().br(x)
if(w==null){l.$1(x)
break}v=w.b
u=v.index
if(u>0)l.$1(C.b.Z(x,0,u))
t=v[1]
if(t!=null){s=v[2]
s.toString
t=t
t.toString
m.push(new A.uV(A.cL(o,A.d(t,o,o,o,o,o,f.aPE(C.o,C.ab,C.q),o,o,o),C.H,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new B.bS1(this,d,s),o,o,o,o,o,o,o,o,o,o,!1,C.aJ),C.vV,C.bo,o))}else{t=v[3]
if(t!=null||v[4]!=null){t=t
if(t==null)t=v[4]
s=f.a5X(C.q)
m.push(new A.bm(t,o,o,C.a3,o,o,o,o,o,o,s))}else{t=v[5]
if(t!=null||v[6]!=null){t=t
if(t==null)t=v[6]
s=f.JZ(C.bx)
m.push(new A.bm(t,o,o,C.a3,o,o,o,o,o,o,s))}else{t=v[7]
if(t!=null){s=f.bXA("monospace")
m.push(new A.bm(t,o,o,C.a3,o,o,o,o,o,o,s))}else{t=v[8]
if(t!=null){r={}
t=t
t.toString
t=r.a=t
q=""
for(;;){s=t.length
if(s!==0){t=t[s-1]
t=A.dp(".,;:",t,0)}else t=!1
if(!t)break
t=r.a
s=t.length-1
q=t[s]+q
p=C.b.Z(t,0,s)
r.a=p
t=p}m.push(new A.uV(A.cL(o,A.d(r.a,o,o,o,o,o,f.aPE(C.o,C.ab,C.q),o,o,o),C.H,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new B.bS2(r,this,d),o,o,o,o,o,o,o,o,o,o,!1,C.aJ),C.vV,C.bo,o))
if(q.length!==0)m.push(new A.bm(q,o,o,C.a3,o,o,o,o,o,o,f))}}}}}x=C.b.az(x,u+v[0].length)}return m},
A(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.d,g=A.ae(i,i,C.a4.j(0.9),i,i,i,i,i,i,i,i,h,i,i,C.q,i,1.6,!0,i,i,i,i,i,i,i,i),f=y.D,e=A.a([],f),d=B.eyb(j.c).split("\n\n")
for(x=d.length,h+=4,w=y.s,v=y.e,u=0;u<d.length;d.length===x||(0,A.I)(d),++u){t=new A.aa(A.a(d[u].split("\n"),w),new B.bS4(),v).bE(0,new B.bS5())
s=A.a([],w)
r=new B.bS6(j,s,e,a0,g)
for(q=J.aj(t.a),p=new A.j8(q,t.b);p.t();){o=q.gC(q)
n=$.ek8().br(o)
m=$.eiV().br(o)
l=$.ejA().br(o)
if(n!=null){r.$0()
o=n.b[2]
o.toString
k=g.bZg(C.f,"PlusJakartaSans",h,C.q,1.3)
o=j.a4c(a0,o,k)
e.push(new A.B(F.a_u,A.eF(new A.bm(i,o,i,C.a3,i,i,i,i,i,i,i),i,i,i,k,i),i))}else{k=m==null
if(!k||l!=null){r.$0()
o=!k?"\u2022":A.n(l.b[1])+"."
o=A.d(o,i,i,i,i,i,g.pq(C.o,C.q),i,i,i)
k=k?i:m.b[1]
if(k==null){k=l.b[2]
k.toString}k=j.a4c(a0,k,g)
e.push(new A.B(D.b6d,new A.aU(C.F,C.d,C.e,C.n,i,C.i,i,0,A.a([new A.ac(26,i,o,i),new A.aO(1,C.P,A.eF(new A.bm(i,k,i,C.a3,i,i,i,i,i,i,i),i,i,i,g,i),i)],f),i),i))}else if(C.b.O(o,"> ")){r.$0()
o=j.a4c(a0,C.b.az(o,2),g)
e.push(A.r(i,A.eF(new A.bm(i,o,i,C.a3,i,i,i,i,i,i,i),i,i,i,g,i),C.h,i,i,D.aJT,i,i,i,C.ce,C.fb,i,i,i))}else s.push(o)}}r.$0()}if(e.length===0)return A.d("Conte\xfado n\xe3o dispon\xedvel.",i,i,i,i,i,g,i,i,i)
return G.dRS(A.x(e,C.n,i,C.d,C.e,0,C.i))}}
B.hN.prototype={
gUQ(){var x=this.a
return C.b.k(x,":")?C.c.gam(x.split(":")):x},
gaVO(){switch(this.r){case"gran_oab":var x="OAB"
break
case"gran_concursos":x="Concursos"
break
default:x="Jur\xeddica"
break}return x},
gaq(){return this.b}}
B.MU.prototype={
R(){return"AreaNoticiaFeed."+this.b}}
var z=a.updateTypes(["C(hN)","o(hN,hN)","hN(U<c,@>)"])
B.bRX.prototype={
$1(d){var x,w=d.dr(1)
w.toString
w=C.b.q(w)
x=d.dr(2)
x.toString
this.a.m(0,w.toLowerCase(),x)
return""},
$S:14}
B.bRY.prototype={
$1(d){var x,w
if(d.dr(2).length===0){x=d.dr(1)
x.toString}else{x=d.dr(2)
x.toString}w=this.a.h(0,C.b.q(x).toLowerCase())
if(w==null){x=d.dr(0)
x.toString}else x="["+A.n(d.dr(1))+"]("+w+")"
return x},
$S:14}
B.bRZ.prototype={
$1(d){var x,w,v,u=d.dr(2)
u.toString
x=C.b.q(u)
u=A.R("\\s+[\"'][^\"']*[\"']\\s*$",!0,!1,!1,!1)
u=A.a6(x,u,"")
w=A.R("\\s+",!0,!1,!1,!1)
u=A.a6(u,w,"")
w=A.R("^<|>$",!0,!1,!1,!1)
x=A.a6(u,w,"")
if(!C.b.O(x,"http://")&&!C.b.O(x,"https://")){u=d.dr(0)
u.toString
return u}u=d.dr(1)
u.toString
w=A.R("\\s+",!0,!1,!1,!1)
u=A.a6(u,w," ")
w=A.R("^\\*\\*|\\*\\*$",!0,!1,!1,!1)
u=A.a6(u,w,"")
w=A.R("^__|^_|__$|_$",!0,!1,!1,!1)
v=C.b.q(A.a6(u,w,""))
u=A.R("[A-Za-z0-9\xc0-\xff]",!0,!1,!1,!1)
return"["+(!u.b.test(v)?"Abrir link":v)+"]("+x+")"},
$S:14}
B.bS_.prototype={
$1(d){var x=d.dr(2)
x.toString
return x},
$S:14}
B.bS0.prototype={
$1(d){return"["+A.n(d.dr(1))+"]("+A.n(d.dr(1))+")"},
$S:14}
B.bS7.prototype={
$1(d){var x=d.dr(2)
x.toString
return"**"+C.b.q(x)+"**"},
$S:14}
B.bS8.prototype={
$1(d){var x=d.dr(2)
x.toString
return"*"+C.b.q(x)+"*"},
$S:14}
B.bS9.prototype={
$1(d){var x=d.dr(2)
x.toString
return"["+C.b.q(x)+"]("+A.n(d.dr(1))+")"},
$S:14}
B.bS3.prototype={
$1(d){var x,w,v,u,t,s,r,q=this,p=null
if(d.length===0)return
if(q.a){q.b.push(A.bz(p,p,p,p,p,p,p,p,p,q.c,d))
return}for(x=q.b,w=q.c,v=d;v.length!==0;){u=$.ehe().br(v)
if(u==null){x.push(new A.bm(v,p,p,C.a3,p,p,p,p,p,p,w))
break}t=u.b
s=t.index
if(s>0){r=C.b.Z(v,0,s)
x.push(new A.bm(r,p,p,C.a3,p,p,p,p,p,p,w))}r=t[0]
x.push(new A.bm(r,p,p,C.a3,p,p,p,p,p,p,w))
v=C.b.az(v,s+t[0].length)}},
$S:3}
B.bS1.prototype={
$0(){return this.a.Nc(this.b,this.c)},
$S:0}
B.bS2.prototype={
$0(){return this.b.Nc(this.c,this.a.a)},
$S:0}
B.bS4.prototype={
$1(d){return C.b.q(d)},
$S:7}
B.bS5.prototype={
$1(d){return d.length!==0},
$S:1}
B.bS6.prototype={
$0(){var x,w=this,v=null,u=w.b
if(u.length===0)return
x=w.e
w.c.push(new A.B(C.ce,A.eF(A.bz(w.a.a4c(w.d,C.c.a3(u," "),x),v,v,v,v,v,v,v,v,v,v),v,v,v,x,v),v))
C.c.a6(u)},
$S:0}
B.dyR.prototype={
$1(d){var x=d.dr(1),w=A.b7(x==null?"":x,null)
if(w==null){x=d.dr(0)
x.toString}else x=A.f5(w)
return x},
$S:14}
B.dIP.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:107}
B.dIO.prototype={
$3(d,e,f){return this.a},
$S:114}
B.b1t.prototype={
$1(d){var x=this.a
return B.dZj(x)==null||d.r===B.dZj(x)},
$S:z+0}
B.dLs.prototype={
$2(d,e){var x=e.w.ab(0,d.w)
return x!==0?x:C.b.ab(e.a,d.a)},
$S:z+1};(function installTearOffs(){var x=a._static_1
x(B,"eci","esv",2)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.adF,A.a_)
w(A.c0,[B.bRX,B.bRY,B.bRZ,B.bS_,B.bS0,B.bS7,B.bS8,B.bS9,B.bS3,B.bS4,B.bS5,B.dyR,B.dIP,B.dIO,B.b1t])
w(A.ck,[B.bS1,B.bS2,B.bS6])
x(B.hN,A.Q)
x(B.MU,A.fk)
x(B.dLs,A.cK)})()
A.bF(b.typeUniverse,JSON.parse('{"adF":{"a_":[],"m":[]}}'))
var y=(function rtii(){var x=A.K
return{R:x("q<fM>"),p:x("q<hN>"),s:x("q<c>"),D:x("q<m>"),P:x("L<hN>"),j:x("L<@>"),f:x("U<@,@>"),e:x("aa<c,c>"),F:x("qV"),N:x("c"),q:x("ff"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.mW=new B.MU(0,"todas")
D.Wv=new A.u(I.cU,null,null,null,null,null,C.ae)
D.aJT=new A.u(null,null,H.W6,null,null,null,C.k)
D.a0s=new A.O(24,40,24,40)
D.b6d=new A.O(8,0,0,8)
D.c3u=x(["migalhas","migalhas","gran_concursos","gran_oab"],y.s)
D.c4z=x(["resumo","descricao","description","conteudo_md","conteudo","content"],y.s)
D.c5N=x(["url","src","href","@url","link","content","medium","imagem_url","capa_url","thumbnail","og_image"],y.s)
D.aCq=new B.MU(1,"juridicas")
D.aCr=new B.MU(2,"concursos")
D.aCs=new B.MU(3,"oab")
D.a78=x([D.mW,D.aCq,D.aCr,D.aCs],A.K("q<MU>"))
D.FL=x([],y.p)
D.adv=x(["migalhas","gran_concursos","gran_oab"],y.s)
D.cIg=x(["imagem_url","imagemUrl","imagem","capa_url","capaUrl","capa","thumbnail_url","thumbnail","thumb_url","thumb","og_image","ogImage","image_url","imageUrl","image","foto_url","foto","media_url","media","enclosure","featured_image","featured_media"],y.s)
D.d7L={migalhas:0,gran_oab:1,gran_concursos:2}
D.cXp=new A.a1(D.d7L,["https://www.migalhas.com.br","https://oab.grancursosonline.com.br","https://blog.grancursosonline.com.br"],A.K("a1<c,c>"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"f29","ek8",()=>A.R("^(#{1,6})\\s+(.*)$",!0,!1,!1,!1))
x($,"f0e","eiV",()=>A.R("^[-*\u2022]\\s+(.*)$",!0,!1,!1,!1))
x($,"f1c","ejA",()=>A.R("^(\\d+)[.)]\\s+(.*)$",!0,!1,!1,!1))
x($,"eYM","ehe",()=>A.R("(R\\$\\s?[\\d.]+(?:,\\d{2})?|\\d{1,2}/\\d{1,2}(?:/\\d{2,4})?|\\d{1,2} de (?:janeiro|fevereiro|mar\xe7o|marco|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro)(?: de \\d{4})?|\\d[\\d.]*\\s+vagas?|[Ee]dital\\s+(?:n[\xbao.]?\\s*)?[\\d./-]+|inscri\xe7\xf5es at\xe9 [^,.;]+|prazo (?:final )?at\xe9 [^,.;]+)",!0,!1,!1,!1))
x($,"eYN","ehf",()=>A.R("\\[([^\\]]+)\\]\\((https?://(?:[^\\s()]|\\([^\\s()]*\\))+)\\)|\\*\\*([^*]+)\\*\\*|__([^_]+)__|\\*([^*\\n]+)\\*|_([^_\\n]+)_|`([^`\\n]+)`|(https?://(?:[^\\s()]|\\([^\\s()]*\\))+)",!0,!1,!1,!1))})()};
(a=>{a["NJdMv8Pj3xxmnbHAASovoOhZyig="]=a.current})($__dart_deferred_initializers__);