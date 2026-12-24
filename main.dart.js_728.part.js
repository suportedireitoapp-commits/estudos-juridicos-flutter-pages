((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,F,B={
ewy(d){var x=null,w=y.w,v=A.H(w,w),u=A.h5(d,A.V("^[ \\t]*\\[([^\\]]+)\\]:[ \\t]*<?(https?://[^\\s>]+)>?[^\\n]*$",!0,!1,!0,!1),new B.bRB(v),x)
if(v.a!==0)u=A.h5(u,A.V("\\[([^\\]]*)\\]\\[([^\\]]*)\\]",!0,!1,!1,!1),new B.bRC(v),x)
return A.h5(A.h5(A.h5(u,A.V("\\[([^\\]]*)\\]\\s*\\(\\s*([^)]*?)\\s*\\)",!0,!1,!1,!1),new B.bRD(),x),A.V("(\\*\\*|__|\\*|_)(\\[[^\\]]+\\]\\(https?://[^)\\s]+\\))\\1",!0,!1,!1,!1),new B.bRE(),x),A.V("<(https?://[^\\s>]+)>",!0,!1,!1,!1),new B.bRF(),x)},
ewz(d){var x,w=A.a7(d,"\r\n","\n")
w=A.h5(A.h5(A.h5(A.a7(w,"\r","\n"),A.V("<(strong|b)>([\\s\\S]*?)</\\1>",!1,!1,!1,!1),new B.bRM(),null),A.V("<(em|i)>([\\s\\S]*?)</\\1>",!1,!1,!1,!1),new B.bRN(),null),A.V('<a[^>]+href=["\\x27]([^"\\x27]+)["\\x27][^>]*>([\\s\\S]*?)</a>',!1,!1,!1,!1),new B.bRO(),null)
x=A.V("<br\\s*/?>",!1,!1,!1,!1)
w=A.a7(w,x,"\n")
x=A.V("</(p|div|section|article|li)>",!1,!1,!1,!1)
w=A.a7(w,x,"\n\n")
x=A.V("<[^>]*>",!0,!1,!1,!1)
w=A.a7(w,x," ")
x=A.V("!\\[[^\\]]*\\]\\([^)]*\\)",!0,!1,!1,!1)
w=A.a7(w,x,"")
w=A.a7(w,"&nbsp;"," ")
w=A.a7(w,"&amp;","&")
x=A.V("[ \\t]+",!0,!1,!1,!1)
w=A.a7(w,x," ")
x=A.V(" *\\n *",!0,!1,!1,!1)
w=A.a7(w,x,"\n")
x=A.V("\\n{3,}",!0,!1,!1,!1)
w=B.ewy(C.b.q(A.a7(w,x,"\n\n")))
x=A.V("\\n{3,}",!0,!1,!1,!1)
return C.b.q(A.a7(w,x,"\n\n"))},
adB:function adB(d,e,f){this.c=d
this.d=e
this.a=f},
bRB:function bRB(d){this.a=d},
bRC:function bRC(d){this.a=d},
bRD:function bRD(){},
bRE:function bRE(){},
bRF:function bRF(){},
bRM:function bRM(){},
bRN:function bRN(){},
bRO:function bRO(){},
bRI:function bRI(d,e,f){this.a=d
this.b=e
this.c=f},
bRG:function bRG(d){this.a=d},
bRH:function bRH(d){this.a=d},
bRJ:function bRJ(){},
bRK:function bRK(){},
bRL:function bRL(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
va(d){var x=d==null?null:C.b.q(J.a3(d))
return x==null?"":x},
eCS(d){var x=A.a7(d,"&amp;","&")
x=A.a7(x,"&quot;",'"')
x=A.a7(x,"&apos;","'")
x=A.a7(x,"&lt;","<")
return A.h5(A.a7(x,"&gt;",">"),A.V("&#(\\d+);",!0,!1,!1,!1),new B.dxv(),null)},
eBO(d,e){var x,w=A.jQ(C.b.q(d))
if(w!=null&&w.glp(w).length!==0)return w
x=D.cY0.h(0,C.b.q(e))
return x==null?null:A.d3(x+"/",0,null)},
GF(d,e,f){var x,w,v,u,t,s,r,q,p=null
if(y.i.b(d)){for(x=J.aj(d);x.t();){w=B.GF(x.gC(x),e,f)
if(w!=null)return w}return p}if(y.B.b(d)){for(x=J.P(d),v=0;v<11;++v){w=B.GF(x.h(d,D.c6l[v]),e,f)
if(w!=null)return w}return p}u=C.b.q(B.eCS(B.va(d)))
x=u.length
if(x>=2)if(!(C.b.O(u,'"')&&C.b.cL(u,'"')))t=C.b.O(u,"'")&&C.b.cL(u,"'")
else t=!0
else t=!1
if(t)u=C.b.q(C.b.Z(u,1,x-1))
s=u.toLowerCase()
if(u.length===0||s==="null"||s==="undefined"||C.b.O(s,"data:")||C.b.O(s,"javascript:"))return p
u=A.a7(u,"\\","/")
x=A.V("\\s+\\d+[wx](,|$)",!0,!1,!1,!1)
if(x.b.test(u))u=C.c.gN(C.b.dB(u,A.V("\\s+",!0,!1,!1,!1)))
u=A.a7(u," ","%20")
if(C.b.O(u,"//"))u="https:"+u
else if(C.b.O(s,"http://"))u="https://"+C.b.aC(u,7)
else if(!C.b.O(s,"https://")){x=A.V("^[a-zA-Z0-9-]+(\\.[a-zA-Z0-9-]+)+(/|$)",!0,!1,!1,!1)
if(x.b.test(u))u="https://"+u
else{r=B.eBO(f,e)
if(r==null)return p
u=r.aj(u).n(0)}}q=A.jQ(u)
if(q==null||q.geT()!=="https"||!C.b.k(q.glp(q),"."))return p
return u},
e9U(d){var x,w,v,u,t,s,r,q,p,o,n,m=J.P(d),l=m.h(d,"link")
if(l==null)l=m.h(d,"url")
x=B.va(l==null?m.h(d,"permalink"):l)
l=m.h(d,"fonte")
w=B.va(l==null?m.h(d,"source"):l)
for(v=0;v<22;++v){u=B.GF(m.h(d,D.cIS[v]),w,x)
if(u!=null)return u}t=A.V('!\\[[^\\]]*\\]\\(([^)\\s]+)[^)]*\\)|<img[^>]+src=["\\x27]([^"\\x27]+)',!0,!1,!1,!1)
for(l=y.q,v=0;v<6;++v){s=m.h(d,D.c58[v])
r=s==null?null:C.b.q(J.a3(s))
if(r==null)r=""
if(r.length===0)continue
for(s=t.iu(0,r),s=new A.o0(s.a,s.b,s.c);s.t();){q=s.d
p=(q==null?l.a(q):q).b
o=p[1]
u=B.GF(o==null?p[2]:o,w,x)
if(u!=null){n=u.toLowerCase()
p=!0
if(!A.dp(n,"whatsapp",0))if(!A.dp(n,"emoji",0))if(!A.dp(n,"gravatar",0))if(!A.dp(n,"/avatar",0))if(!A.dp(n,"spacer",0))if(!A.dp(n,"pixel.gif",0))if(!A.dp(n,"logo-",0))p=A.dp(n,"/logo",0)
p=!p}else p=!1
if(p)return u}}return null},
dHh(d,e,f){var x=null
if(d==null||d.length===0)return f
return A.hH(d,C.v,e,new B.dHi(f),C.b_,!1,x,x,new B.dHj(f),x,x,C.UW,x)},
x6(d){return""+d.gdU()+"-"+C.b.aM(C.m.n(d.ge4()),2,"0")+"-"+C.b.aM(C.m.n(d.gek()),2,"0")},
eqS(d){return B.e0I(d)},
e0I(d){var x="fonte",w="migalhas",v="categoria",u=J.P(d),t=B.va(u.h(d,x)).length===0?w:B.va(u.h(d,x)),s=B.va(u.h(d,"id")),r=B.va(u.h(d,"titulo")),q=B.va(u.h(d,"resumo")),p=B.e9U(d),o=B.va(u.h(d,v)).length===0?"Not\xedcia Jur\xeddica":B.va(u.h(d,v)),n=B.va(u.h(d,"link")),m=B.va(u.h(d,x)).length===0?w:B.va(u.h(d,x))
u=A.ey(B.va(u.h(d,"data_publicacao")))
u=u==null?null:u.hU()
if(u==null)u=new A.aL(Date.now(),0,!1)
return new B.hP(t+":"+s,r,q,p,o,n,m,u)},
arW(d){var x
switch(d.a){case 0:x="Todas"
break
case 1:x="Jur\xeddicas"
break
case 2:x="Concursos"
break
case 3:x="OAB"
break
default:x=null}return x},
dXA(d){var x=null
switch(d.a){case 0:break
case 1:x="migalhas"
break
case 2:x="gran_concursos"
break
case 3:x="gran_oab"
break}return x},
b1j(d){return new B.b1k(d)},
ebS(d){var x,w,v,u,t,s,r,q,p=new B.dJZ(),o=y.d,n=A.a5(["migalhas",A.a([],o),"gran_concursos",A.a([],o),"gran_oab",A.a([],o)],y.w,y.h)
for(x=J.cX(d),w=x.gS(d);w.t();){v=w.gC(w)
u=v.r
n.h(0,n.V(0,u)?u:"migalhas").push(v)}for(w=new A.fb(n,n.r,n.e);w.t();)J.tL(w.d,p)
t=A.a([],o)
s=x.gD(d)
while(s>0)for(r=0;r<4;++r){q=n.h(0,D.c3Z[r])
if(q.length===0)continue
t.push(C.c.iE(q,0));--s}return t},
dxv:function dxv(){},
dHj:function dHj(d){this.a=d},
dHi:function dHi(d){this.a=d},
hP:function hP(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
MN:function MN(d,e){this.a=d
this.b=e},
b1k:function b1k(d){this.a=d},
dJZ:function dJZ(){}},D,G
J=c[1]
A=c[0]
C=c[2]
E=c[188]
F=c[563]
B=a.updateHolder(c[127],B)
D=c[661]
G=c[437]
B.adB.prototype={
a48(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=C.b.k(d,"**")||C.b.k(d,"__"),m=A.a([],y.F),l=new B.bRI(n,m,e)
for(x=d;x.length!==0;){w=$.efE().bp(x)
if(w==null){l.$1(x)
break}v=w.b
u=v.index
if(u>0)l.$1(C.b.Z(x,0,u))
t=v[1]
if(t!=null){s=v[2]
s.toString
t=t
t.toString
m.push(new A.uW(A.cN(o,A.d(t,o,o,o,o,o,e.aPL(C.o,C.ae,C.S),o,o,o),C.D,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new B.bRG(s),o,o,o,o,o,o,o,o,o,o,!1,C.aL),C.vM,C.bo,o))}else{t=v[3]
if(t!=null||v[4]!=null){t=t
if(t==null)t=v[4]
s=e.a5U(C.S)
m.push(new A.bq(t,o,o,C.a7,o,o,o,o,o,o,s))}else{t=v[5]
if(t!=null||v[6]!=null){t=t
if(t==null)t=v[6]
s=e.K7(C.bw)
m.push(new A.bq(t,o,o,C.a7,o,o,o,o,o,o,s))}else{t=v[7]
if(t!=null){s=e.bXh("monospace")
m.push(new A.bq(t,o,o,C.a7,o,o,o,o,o,o,s))}else{t=v[8]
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
t=p}m.push(new A.uW(A.cN(o,A.d(r.a,o,o,o,o,o,e.aPL(C.o,C.ae,C.S),o,o,o),C.D,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new B.bRH(r),o,o,o,o,o,o,o,o,o,o,!1,C.aL),C.vM,C.bo,o))
if(q.length!==0)m.push(new A.bq(q,o,o,C.a7,o,o,o,o,o,o,e))}}}}}x=C.b.aC(x,u+v[0].length)}return m},
A(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.d,g=A.af(i,i,C.a5.j(0.9),i,i,i,i,i,i,i,i,h,i,i,C.S,i,1.6,!0,i,i,i,i,i,i,i,i),f=y.u,e=A.a([],f),d=B.ewz(j.c).split("\n\n")
for(x=d.length,h+=4,w=y.x,v=y.e,u=0;u<d.length;d.length===x||(0,A.I)(d),++u){t=new A.aa(A.a(d[u].split("\n"),w),new B.bRJ(),v).bE(0,new B.bRK())
s=A.a([],w)
r=new B.bRL(j,s,e,g)
for(q=J.aj(t.a),p=new A.j9(q,t.b);p.t();){o=q.gC(q)
n=$.eix().bp(o)
m=$.ehj().bp(o)
l=$.ehZ().bp(o)
if(n!=null){r.$0()
o=n.b[2]
o.toString
k=g.bYZ(C.f,"PlusJakartaSans",h,C.E,1.3)
o=j.a48(o,k)
e.push(new A.B(G.a_J,A.eQ(new A.bq(i,o,i,C.a7,i,i,i,i,i,i,i),i,i,i,k,i),i))}else{k=m==null
if(!k||l!=null){r.$0()
o=!k?"\u2022":A.n(l.b[1])+"."
o=A.d(o,i,i,i,i,i,g.tM(C.o,C.S),i,i,i)
k=k?i:m.b[1]
if(k==null){k=l.b[2]
k.toString}k=j.a48(k,g)
e.push(new A.B(D.b6V,new A.aV(C.F,C.d,C.e,C.n,i,C.i,i,0,A.a([new A.ab(26,i,o,i),new A.aO(1,C.Q,A.eQ(new A.bq(i,k,i,C.a7,i,i,i,i,i,i,i),i,i,i,g,i),i)],f),i),i))}else if(C.b.O(o,"> ")){r.$0()
o=j.a48(C.b.aC(o,2),g)
e.push(A.t(i,A.eQ(new A.bq(i,o,i,C.a7,i,i,i,i,i,i,i),i,i,i,g,i),C.h,i,i,D.aKK,i,i,i,C.cf,C.f4,i,i,i))}else s.push(o)}}r.$0()}if(e.length===0)return A.d("Conte\xfado n\xe3o dispon\xedvel.",i,i,i,i,i,g,i,i,i)
return E.dQf(A.x(e,C.n,i,C.d,C.e,0,C.i))}}
B.hP.prototype={
gUP(){var x=this.a
return C.b.k(x,":")?C.c.gal(x.split(":")):x},
gaVU(){switch(this.r){case"gran_oab":var x="OAB"
break
case"gran_concursos":x="Concursos"
break
default:x="Jur\xeddica"
break}return x},
gaq(){return this.b}}
B.MN.prototype={
R(){return"AreaNoticiaFeed."+this.b}}
var z=a.updateTypes(["C(hP)","p(hP,hP)","hP(U<c,@>)"])
B.bRB.prototype={
$1(d){var x,w=d.dA(1)
w.toString
w=C.b.q(w)
x=d.dA(2)
x.toString
this.a.m(0,w.toLowerCase(),x)
return""},
$S:15}
B.bRC.prototype={
$1(d){var x,w
if(d.dA(2).length===0){x=d.dA(1)
x.toString}else{x=d.dA(2)
x.toString}w=this.a.h(0,C.b.q(x).toLowerCase())
if(w==null){x=d.dA(0)
x.toString}else x="["+A.n(d.dA(1))+"]("+w+")"
return x},
$S:15}
B.bRD.prototype={
$1(d){var x,w,v,u=d.dA(2)
u.toString
x=C.b.q(u)
u=A.V("\\s+[\"'][^\"']*[\"']\\s*$",!0,!1,!1,!1)
u=A.a7(x,u,"")
w=A.V("\\s+",!0,!1,!1,!1)
u=A.a7(u,w,"")
w=A.V("^<|>$",!0,!1,!1,!1)
x=A.a7(u,w,"")
if(!C.b.O(x,"http://")&&!C.b.O(x,"https://")){u=d.dA(0)
u.toString
return u}u=d.dA(1)
u.toString
w=A.V("\\s+",!0,!1,!1,!1)
u=A.a7(u,w," ")
w=A.V("^\\*\\*|\\*\\*$",!0,!1,!1,!1)
u=A.a7(u,w,"")
w=A.V("^__|^_|__$|_$",!0,!1,!1,!1)
v=C.b.q(A.a7(u,w,""))
u=A.V("[A-Za-z0-9\xc0-\xff]",!0,!1,!1,!1)
return"["+(!u.b.test(v)?"Abrir link":v)+"]("+x+")"},
$S:15}
B.bRE.prototype={
$1(d){var x=d.dA(2)
x.toString
return x},
$S:15}
B.bRF.prototype={
$1(d){return"["+A.n(d.dA(1))+"]("+A.n(d.dA(1))+")"},
$S:15}
B.bRM.prototype={
$1(d){var x=d.dA(2)
x.toString
return"**"+C.b.q(x)+"**"},
$S:15}
B.bRN.prototype={
$1(d){var x=d.dA(2)
x.toString
return"*"+C.b.q(x)+"*"},
$S:15}
B.bRO.prototype={
$1(d){var x=d.dA(2)
x.toString
return"["+C.b.q(x)+"]("+A.n(d.dA(1))+")"},
$S:15}
B.bRI.prototype={
$1(d){var x,w,v,u,t,s,r,q=this,p=null
if(d.length===0)return
if(q.a){q.b.push(A.bA(p,p,p,p,p,p,p,p,p,q.c,d))
return}for(x=q.b,w=q.c,v=d;v.length!==0;){u=$.efD().bp(v)
if(u==null){x.push(new A.bq(v,p,p,C.a7,p,p,p,p,p,p,w))
break}t=u.b
s=t.index
if(s>0){r=C.b.Z(v,0,s)
x.push(new A.bq(r,p,p,C.a7,p,p,p,p,p,p,w))}r=t[0]
x.push(new A.bq(r,p,p,C.a7,p,p,p,p,p,p,w))
v=C.b.aC(v,s+t[0].length)}},
$S:2}
B.bRG.prototype={
$0(){return A.iD(A.d3(this.a,0,null),C.dZ,null)},
$S:0}
B.bRH.prototype={
$0(){return A.iD(A.d3(this.a.a,0,null),C.dZ,null)},
$S:0}
B.bRJ.prototype={
$1(d){return C.b.q(d)},
$S:7}
B.bRK.prototype={
$1(d){return d.length!==0},
$S:1}
B.bRL.prototype={
$0(){var x,w=this,v=null,u=w.b
if(u.length===0)return
x=w.d
w.c.push(new A.B(C.cf,A.eQ(A.bA(w.a.a48(C.c.a3(u," "),x),v,v,v,v,v,v,v,v,v,v),v,v,v,x,v),v))
C.c.a6(u)},
$S:0}
B.dxv.prototype={
$1(d){var x=d.dA(1),w=A.b9(x==null?"":x,null)
if(w==null){x=d.dA(0)
x.toString}else x=A.f4(w)
return x},
$S:15}
B.dHj.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:119}
B.dHi.prototype={
$3(d,e,f){return this.a},
$S:107}
B.b1k.prototype={
$1(d){var x=this.a
return B.dXA(x)==null||d.r===B.dXA(x)},
$S:z+0}
B.dJZ.prototype={
$2(d,e){var x=e.w.ab(0,d.w)
return x!==0?x:C.b.ab(e.a,d.a)},
$S:z+1};(function installTearOffs(){var x=a._static_1
x(B,"eaE","eqS",2)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.adB,A.Z)
w(A.bV,[B.bRB,B.bRC,B.bRD,B.bRE,B.bRF,B.bRM,B.bRN,B.bRO,B.bRI,B.bRJ,B.bRK,B.dxv,B.dHj,B.dHi,B.b1k])
w(A.ci,[B.bRG,B.bRH,B.bRL])
x(B.hP,A.Q)
x(B.MN,A.f6)
x(B.dJZ,A.cI)})()
A.bE(b.typeUniverse,JSON.parse('{"adB":{"Z":[],"m":[]}}'))
var y=(function rtii(){var x=A.J
return{F:x("q<fU>"),d:x("q<hP>"),x:x("q<c>"),u:x("q<m>"),h:x("L<hP>"),i:x("L<@>"),B:x("U<@,@>"),e:x("aa<c,c>"),q:x("pG"),w:x("c")}})();(function constants(){var x=a.makeConstList
D.mP=new B.MN(0,"todas")
D.Wp=new A.aD(0,1/0,38,1/0)
D.Ww=new A.u(C.da,null,null,null,null,null,C.ag)
D.aKK=new A.u(null,null,F.W9,null,null,null,C.k)
D.a0I=new A.O(24,40,24,40)
D.b6V=new A.O(8,0,0,8)
D.c3Z=x(["migalhas","migalhas","gran_concursos","gran_oab"],y.x)
D.c58=x(["resumo","descricao","description","conteudo_md","conteudo","content"],y.x)
D.c6l=x(["url","src","href","@url","link","content","medium","imagem_url","capa_url","thumbnail","og_image"],y.x)
D.aDa=new B.MN(1,"juridicas")
D.aDb=new B.MN(2,"concursos")
D.aDc=new B.MN(3,"oab")
D.a7n=x([D.mP,D.aDa,D.aDb,D.aDc],A.J("q<MN>"))
D.Fo=x([],y.d)
D.adN=x(["migalhas","gran_concursos","gran_oab"],y.x)
D.cIS=x(["imagem_url","imagemUrl","imagem","capa_url","capaUrl","capa","thumbnail_url","thumbnail","thumb_url","thumb","og_image","ogImage","image_url","imageUrl","image","foto_url","foto","media_url","media","enclosure","featured_image","featured_media"],y.x)
D.d8j={migalhas:0,gran_oab:1,gran_concursos:2}
D.cY0=new A.a1(D.d8j,["https://www.migalhas.com.br","https://oab.grancursosonline.com.br","https://blog.grancursosonline.com.br"],A.J("a1<c,c>"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"f0l","eix",()=>A.V("^(#{1,6})\\s+(.*)$",!0,!1,!1,!1))
x($,"eZq","ehj",()=>A.V("^[-*\u2022]\\s+(.*)$",!0,!1,!1,!1))
x($,"f_o","ehZ",()=>A.V("^(\\d+)[.)]\\s+(.*)$",!0,!1,!1,!1))
x($,"eWY","efD",()=>A.V("(R\\$\\s?[\\d.]+(?:,\\d{2})?|\\d{1,2}/\\d{1,2}(?:/\\d{2,4})?|\\d{1,2} de (?:janeiro|fevereiro|mar\xe7o|marco|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro)(?: de \\d{4})?|\\d[\\d.]*\\s+vagas?|[Ee]dital\\s+(?:n[\xbao.]?\\s*)?[\\d./-]+|inscri\xe7\xf5es at\xe9 [^,.;]+|prazo (?:final )?at\xe9 [^,.;]+)",!0,!1,!1,!1))
x($,"eWZ","efE",()=>A.V("\\[([^\\]]+)\\]\\((https?://(?:[^\\s()]|\\([^\\s()]*\\))+)\\)|\\*\\*([^*]+)\\*\\*|__([^_]+)__|\\*([^*\\n]+)\\*|_([^_\\n]+)_|`([^`\\n]+)`|(https?://(?:[^\\s()]|\\([^\\s()]*\\))+)",!0,!1,!1,!1))})()};
(a=>{a["VYpsT1i62mcWiP8Bx6kBOthqHIs="]=a.current})($__dart_deferred_initializers__);