((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,F,B={
ehw(d){var x=null,w=y.w,v=A.I(w,w),u=A.h1(d,A.W("^[ \\t]*\\[([^\\]]+)\\]:[ \\t]*<?(https?://[^\\s>]+)>?[^\\n]*$",!0,!1,!0,!1),new B.bN0(v),x)
if(v.a!==0)u=A.h1(u,A.W("\\[([^\\]]*)\\]\\[([^\\]]*)\\]",!0,!1,!1,!1),new B.bN1(v),x)
return A.h1(A.h1(A.h1(u,A.W("\\[([^\\]]*)\\]\\s*\\(\\s*([^)]*?)\\s*\\)",!0,!1,!1,!1),new B.bN2(),x),A.W("(\\*\\*|__|\\*|_)(\\[[^\\]]+\\]\\(https?://[^)\\s]+\\))\\1",!0,!1,!1,!1),new B.bN3(),x),A.W("<(https?://[^\\s>]+)>",!0,!1,!1,!1),new B.bN4(),x)},
ehx(d){var x,w=A.aa(d,"\r\n","\n")
w=A.h1(A.h1(A.h1(A.aa(w,"\r","\n"),A.W("<(strong|b)>([\\s\\S]*?)</\\1>",!1,!1,!1,!1),new B.bNb(),null),A.W("<(em|i)>([\\s\\S]*?)</\\1>",!1,!1,!1,!1),new B.bNc(),null),A.W('<a[^>]+href=["\\x27]([^"\\x27]+)["\\x27][^>]*>([\\s\\S]*?)</a>',!1,!1,!1,!1),new B.bNd(),null)
x=A.W("<br\\s*/?>",!1,!1,!1,!1)
w=A.aa(w,x,"\n")
x=A.W("</(p|div|section|article|li)>",!1,!1,!1,!1)
w=A.aa(w,x,"\n\n")
x=A.W("<[^>]*>",!0,!1,!1,!1)
w=A.aa(w,x," ")
x=A.W("!\\[[^\\]]*\\]\\([^)]*\\)",!0,!1,!1,!1)
w=A.aa(w,x,"")
w=A.aa(w,"&nbsp;"," ")
w=A.aa(w,"&amp;","&")
x=A.W("[ \\t]+",!0,!1,!1,!1)
w=A.aa(w,x," ")
x=A.W(" *\\n *",!0,!1,!1,!1)
w=A.aa(w,x,"\n")
x=A.W("\\n{3,}",!0,!1,!1,!1)
w=B.ehw(C.b.u(A.aa(w,x,"\n\n")))
x=A.W("\\n{3,}",!0,!1,!1,!1)
return C.b.u(A.aa(w,x,"\n\n"))},
abI:function abI(d,e,f){this.c=d
this.d=e
this.a=f},
bN0:function bN0(d){this.a=d},
bN1:function bN1(d){this.a=d},
bN2:function bN2(){},
bN3:function bN3(){},
bN4:function bN4(){},
bNb:function bNb(){},
bNc:function bNc(){},
bNd:function bNd(){},
bN7:function bN7(d,e,f){this.a=d
this.b=e
this.c=f},
bN5:function bN5(d){this.a=d},
bN6:function bN6(d){this.a=d},
bN8:function bN8(){},
bN9:function bN9(){},
bNa:function bNa(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
uA(d){var x=d==null?null:C.b.u(J.a7(d))
return x==null?"":x},
enN(d){var x=A.aa(d,"&amp;","&")
x=A.aa(x,"&quot;",'"')
x=A.aa(x,"&apos;","'")
x=A.aa(x,"&lt;","<")
return A.h1(A.aa(x,"&gt;",">"),A.W("&#(\\d+);",!0,!1,!1,!1),new B.dkz(),null)},
emK(d,e){var x,w=A.jY(C.b.u(d))
if(w!=null&&w.glj(w).length!==0)return w
x=D.cU0.h(0,C.b.u(e))
return x==null?null:A.d4(x+"/",0,null)},
Fv(d,e,f){var x,w,v,u,t,s,r,q,p=null
if(y.i.b(d)){for(x=J.aj(d);x.q();){w=B.Fv(x.gC(x),e,f)
if(w!=null)return w}return p}if(y.B.b(d)){for(x=J.R(d),v=0;v<11;++v){w=B.Fv(x.h(d,D.c31[v]),e,f)
if(w!=null)return w}return p}u=C.b.u(B.enN(B.uA(d)))
x=u.length
if(x>=2)if(!(C.b.S(u,'"')&&C.b.cR(u,'"')))t=C.b.S(u,"'")&&C.b.cR(u,"'")
else t=!0
else t=!1
if(t)u=C.b.u(C.b.Y(u,1,x-1))
s=u.toLowerCase()
if(u.length===0||s==="null"||s==="undefined"||C.b.S(s,"data:")||C.b.S(s,"javascript:"))return p
u=A.aa(u,"\\","/")
x=A.W("\\s+\\d+[wx](,|$)",!0,!1,!1,!1)
if(x.b.test(u))u=C.c.gP(C.b.e_(u,A.W("\\s+",!0,!1,!1,!1)))
u=A.aa(u," ","%20")
if(C.b.S(u,"//"))u="https:"+u
else if(C.b.S(s,"http://"))u="https://"+C.b.aK(u,7)
else if(!C.b.S(s,"https://")){x=A.W("^[a-zA-Z0-9-]+(\\.[a-zA-Z0-9-]+)+(/|$)",!0,!1,!1,!1)
if(x.b.test(u))u="https://"+u
else{r=B.emK(f,e)
if(r==null)return p
u=r.ah(u).n(0)}}q=A.jY(u)
if(q==null||q.geJ()!=="https"||!C.b.k(q.glj(q),"."))return p
return u},
dWi(d){var x,w,v,u,t,s,r,q,p,o,n,m=J.R(d),l=m.h(d,"link")
if(l==null)l=m.h(d,"url")
x=B.uA(l==null?m.h(d,"permalink"):l)
l=m.h(d,"fonte")
w=B.uA(l==null?m.h(d,"source"):l)
for(v=0;v<22;++v){u=B.Fv(m.h(d,D.cEU[v]),w,x)
if(u!=null)return u}t=A.W('!\\[[^\\]]*\\]\\(([^)\\s]+)[^)]*\\)|<img[^>]+src=["\\x27]([^"\\x27]+)',!0,!1,!1,!1)
for(l=y.q,v=0;v<6;++v){s=m.h(d,D.c1O[v])
r=s==null?null:C.b.u(J.a7(s))
if(r==null)r=""
if(r.length===0)continue
for(s=t.iT(0,r),s=new A.ot(s.a,s.b,s.c);s.q();){q=s.d
p=(q==null?l.a(q):q).b
o=p[1]
u=B.Fv(o==null?p[2]:o,w,x)
if(u!=null){n=u.toLowerCase()
p=!0
if(!A.fu(n,"whatsapp",0))if(!A.fu(n,"emoji",0))if(!A.fu(n,"gravatar",0))if(!A.fu(n,"/avatar",0))if(!A.fu(n,"spacer",0))if(!A.fu(n,"pixel.gif",0))if(!A.fu(n,"logo-",0))p=A.fu(n,"/logo",0)
p=!p}else p=!1
if(p)return u}}return null},
dtN(d,e,f){var x=null
if(d==null||d.length===0)return f
return A.hv(d,C.x,e,new B.dtO(f),C.b0,!1,x,x,new B.dtP(f),x,x,C.f8a,x)},
wq(d){return""+d.gdQ()+"-"+C.b.aR(C.m.n(d.ge2()),2,"0")+"-"+C.b.aR(C.m.n(d.geo()),2,"0")},
ebQ(d){return B.dNz(d)},
dNz(d){var x="fonte",w="migalhas",v="categoria",u=J.R(d),t=B.uA(u.h(d,x)).length===0?w:B.uA(u.h(d,x)),s=B.uA(u.h(d,"id")),r=B.uA(u.h(d,"titulo")),q=B.uA(u.h(d,"resumo")),p=B.dWi(d),o=B.uA(u.h(d,v)).length===0?"Not\xedcia Jur\xeddica":B.uA(u.h(d,v)),n=B.uA(u.h(d,"link")),m=B.uA(u.h(d,x)).length===0?w:B.uA(u.h(d,x))
u=A.eX(B.uA(u.h(d,"data_publicacao")))
u=u==null?null:u.iv()
if(u==null)u=new A.aQ(Date.now(),0,!1)
return new B.iv(t+":"+s,r,q,p,o,n,m,u)},
apZ(d){var x
switch(d.a){case 0:x="Todas"
break
case 1:x="Jur\xeddicas"
break
case 2:x="Concursos"
break
case 3:x="OAB"
break
default:x=null}return x},
dJy(d){var x=null
switch(d.a){case 0:break
case 1:x="migalhas"
break
case 2:x="gran_concursos"
break
case 3:x="gran_oab"
break}return x},
aZ4(d){return new B.aZ5(d)},
dkz:function dkz(){},
dtP:function dtP(d){this.a=d},
dtO:function dtO(d){this.a=d},
iv:function iv(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
Ls:function Ls(d,e){this.a=d
this.b=e},
aZ5:function aZ5(d){this.a=d}},D,G
J=c[1]
A=c[0]
C=c[2]
E=c[182]
F=c[536]
B=a.updateHolder(c[121],B)
D=c[625]
G=c[422]
B.abI.prototype={
a2B(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=C.b.k(d,"**")||C.b.k(d,"__"),m=A.a([],y.F),l=new B.bN7(n,m,e)
for(x=d;x.length!==0;){w=$.e0O().bD(x)
if(w==null){l.$1(x)
break}v=w.b
u=v.index
if(u>0)l.$1(C.b.Y(x,0,u))
t=v[1]
if(t!=null){s=v[2]
s.toString
t=t
t.toString
m.push(new A.un(A.cx(o,A.d(t,o,o,o,o,o,e.aNg(C.o,C.ab,C.a9),o,o,o),C.E,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new B.bN5(s),o,o,o,o,o,o,o,o,o,o,!1,C.aF),C.vy,C.bn,o))}else{t=v[3]
if(t!=null||v[4]!=null){t=t
if(t==null)t=v[4]
s=e.a4h(C.a9)
m.push(new A.bl(t,o,o,C.a6,o,o,o,o,o,o,s))}else{t=v[5]
if(t!=null||v[6]!=null){t=t
if(t==null)t=v[6]
s=e.J7(C.bw)
m.push(new A.bl(t,o,o,C.a6,o,o,o,o,o,o,s))}else{t=v[7]
if(t!=null){s=e.bSv("monospace")
m.push(new A.bl(t,o,o,C.a6,o,o,o,o,o,o,s))}else{t=v[8]
if(t!=null){r={}
t=t
t.toString
t=r.a=t
q=""
for(;;){s=t.length
if(s!==0){t=t[s-1]
t=A.fu(".,;:",t,0)}else t=!1
if(!t)break
t=r.a
s=t.length-1
q=t[s]+q
p=C.b.Y(t,0,s)
r.a=p
t=p}m.push(new A.un(A.cx(o,A.d(r.a,o,o,o,o,o,e.aNg(C.o,C.ab,C.a9),o,o,o),C.E,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new B.bN6(r),o,o,o,o,o,o,o,o,o,o,!1,C.aF),C.vy,C.bn,o))
if(q.length!==0)m.push(new A.bl(q,o,o,C.a6,o,o,o,o,o,o,e))}}}}}x=C.b.aK(x,u+v[0].length)}return m},
A(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.d,g=A.ad(i,i,C.a7.j(0.9),i,i,i,i,i,i,i,i,h,i,i,C.a9,i,1.6,!0,i,i,i,i,i,i,i,i),f=y.u,e=A.a([],f),d=B.ehx(j.c).split("\n\n")
for(x=d.length,h+=4,w=y.x,v=y.e,u=0;u<d.length;d.length===x||(0,A.J)(d),++u){t=new A.a8(A.a(d[u].split("\n"),w),new B.bN8(),v).bC(0,new B.bN9())
s=A.a([],w)
r=new B.bNa(j,s,e,g)
for(q=J.aj(t.a),p=new A.jn(q,t.b);p.q();){o=q.gC(q)
n=A.W("^(#{1,6})\\s+(.*)$",!0,!1,!1,!1).bD(o)
m=A.W("^[-*\u2022]\\s+(.*)$",!0,!1,!1,!1).bD(o)
l=A.W("^(\\d+)[.)]\\s+(.*)$",!0,!1,!1,!1).bD(o)
if(n!=null){r.$0()
o=n.b[2]
o.toString
k=g.bUd(C.f,"PlusJakartaSans",h,C.F,1.3)
o=j.a2B(o,k)
e.push(new A.B(G.Zg,A.eK(new A.bl(i,o,i,C.a6,i,i,i,i,i,i,i),i,i,i,k,i),i))}else{k=m==null
if(!k||l!=null){r.$0()
o=!k?"\u2022":A.n(l.b[1])+"."
o=A.d(o,i,i,i,i,i,g.qM(C.o,C.a9),i,i,i)
k=k?i:m.b[1]
if(k==null){k=l.b[2]
k.toString}k=j.a2B(k,g)
e.push(new A.B(D.b49,new A.aV(C.G,C.d,C.e,C.n,i,C.i,i,0,A.a([new A.ac(26,i,o,i),new A.aN(1,C.P,A.eK(new A.bl(i,k,i,C.a6,i,i,i,i,i,i,i),i,i,i,g,i),i)],f),i),i))}else if(C.b.S(o,"> ")){r.$0()
o=j.a2B(C.b.aK(o,2),g)
e.push(A.q(i,A.eK(new A.bl(i,o,i,C.a6,i,i,i,i,i,i,i),i,i,i,g,i),C.h,i,i,D.aIe,i,i,i,C.cI,C.eW,i,i,i))}else s.push(o)}}r.$0()}if(e.length===0)return A.d("Conte\xfado n\xe3o dispon\xedvel.",i,i,i,i,i,g,i,i,i)
return E.dCx(A.w(e,C.n,i,C.d,C.e,0,C.i))}}
B.iv.prototype={
gTD(){var x=this.a
return C.b.k(x,":")?C.c.gal(x.split(":")):x},
gaTn(){switch(this.r){case"gran_oab":var x="OAB"
break
case"gran_concursos":x="Concursos"
break
default:x="Jur\xeddica"
break}return x}}
B.Ls.prototype={
N(){return"AreaNoticiaFeed."+this.b}}
var z=a.updateTypes(["A(iv)","iv(U<c,@>)"])
B.bN0.prototype={
$1(d){var x,w=d.dE(1)
w.toString
w=C.b.u(w)
x=d.dE(2)
x.toString
this.a.m(0,w.toLowerCase(),x)
return""},
$S:14}
B.bN1.prototype={
$1(d){var x,w
if(d.dE(2).length===0){x=d.dE(1)
x.toString}else{x=d.dE(2)
x.toString}w=this.a.h(0,C.b.u(x).toLowerCase())
if(w==null){x=d.dE(0)
x.toString}else x="["+A.n(d.dE(1))+"]("+w+")"
return x},
$S:14}
B.bN2.prototype={
$1(d){var x,w,v,u=d.dE(2)
u.toString
x=C.b.u(u)
u=A.W("\\s+[\"'][^\"']*[\"']\\s*$",!0,!1,!1,!1)
u=A.aa(x,u,"")
w=A.W("\\s+",!0,!1,!1,!1)
u=A.aa(u,w,"")
w=A.W("^<|>$",!0,!1,!1,!1)
x=A.aa(u,w,"")
if(!C.b.S(x,"http://")&&!C.b.S(x,"https://")){u=d.dE(0)
u.toString
return u}u=d.dE(1)
u.toString
w=A.W("\\s+",!0,!1,!1,!1)
u=A.aa(u,w," ")
w=A.W("^\\*\\*|\\*\\*$",!0,!1,!1,!1)
u=A.aa(u,w,"")
w=A.W("^__|^_|__$|_$",!0,!1,!1,!1)
v=C.b.u(A.aa(u,w,""))
u=A.W("[A-Za-z0-9\xc0-\xff]",!0,!1,!1,!1)
return"["+(!u.b.test(v)?"Abrir link":v)+"]("+x+")"},
$S:14}
B.bN3.prototype={
$1(d){var x=d.dE(2)
x.toString
return x},
$S:14}
B.bN4.prototype={
$1(d){return"["+A.n(d.dE(1))+"]("+A.n(d.dE(1))+")"},
$S:14}
B.bNb.prototype={
$1(d){var x=d.dE(2)
x.toString
return"**"+C.b.u(x)+"**"},
$S:14}
B.bNc.prototype={
$1(d){var x=d.dE(2)
x.toString
return"*"+C.b.u(x)+"*"},
$S:14}
B.bNd.prototype={
$1(d){var x=d.dE(2)
x.toString
return"["+C.b.u(x)+"]("+A.n(d.dE(1))+")"},
$S:14}
B.bN7.prototype={
$1(d){var x,w,v,u,t,s,r,q=this,p=null
if(d.length===0)return
if(q.a){q.b.push(A.bu(p,p,p,p,p,p,p,p,p,q.c,d))
return}for(x=q.b,w=q.c,v=d;v.length!==0;){u=$.e0N().bD(v)
if(u==null){x.push(new A.bl(v,p,p,C.a6,p,p,p,p,p,p,w))
break}t=u.b
s=t.index
if(s>0){r=C.b.Y(v,0,s)
x.push(new A.bl(r,p,p,C.a6,p,p,p,p,p,p,w))}r=t[0]
x.push(new A.bl(r,p,p,C.a6,p,p,p,p,p,p,w))
v=C.b.aK(v,s+t[0].length)}},
$S:2}
B.bN5.prototype={
$0(){return A.i0(A.d4(this.a,0,null),C.dU,null)},
$S:0}
B.bN6.prototype={
$0(){return A.i0(A.d4(this.a.a,0,null),C.dU,null)},
$S:0}
B.bN8.prototype={
$1(d){return C.b.u(d)},
$S:7}
B.bN9.prototype={
$1(d){return d.length!==0},
$S:1}
B.bNa.prototype={
$0(){var x,w=this,v=null,u=w.b
if(u.length===0)return
x=w.d
w.c.push(new A.B(C.cI,A.eK(A.bu(w.a.a2B(C.c.a3(u," "),x),v,v,v,v,v,v,v,v,v,v),v,v,v,x,v),v))
C.c.a4(u)},
$S:0}
B.dkz.prototype={
$1(d){var x=d.dE(1),w=A.bg(x==null?"":x,null)
if(w==null){x=d.dE(0)
x.toString}else x=A.f8(w)
return x},
$S:14}
B.dtP.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:113}
B.dtO.prototype={
$3(d,e,f){return this.a},
$S:120}
B.aZ5.prototype={
$1(d){var x=this.a
return B.dJy(x)==null||d.r===B.dJy(x)},
$S:z+0};(function installTearOffs(){var x=a._static_1
x(B,"dX3","ebQ",1)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.abI,A.a2)
w(A.bV,[B.bN0,B.bN1,B.bN2,B.bN3,B.bN4,B.bNb,B.bNc,B.bNd,B.bN7,B.bN8,B.bN9,B.dkz,B.dtP,B.dtO,B.aZ5])
w(A.cg,[B.bN5,B.bN6,B.bNa])
x(B.iv,A.P)
x(B.Ls,A.eQ)})()
A.bH(b.typeUniverse,JSON.parse('{"abI":{"a2":[],"m":[]}}'))
var y={F:A.H("r<fH>"),x:A.H("r<c>"),u:A.H("r<m>"),i:A.H("L<@>"),B:A.H("U<@,@>"),e:A.H("a8<c,c>"),q:A.H("qi"),w:A.H("c")};(function constants(){var x=a.makeConstList
D.pM=new B.Ls(0,"todas")
D.UU=new A.aB(0,1/0,38,1/0)
D.V3=new A.u(C.cL,null,null,null,null,null,C.ad)
D.aIe=new A.u(null,null,F.UG,null,null,null,C.k)
D.a_f=new A.O(24,40,24,40)
D.b49=new A.O(8,0,0,8)
D.c1O=x(["resumo","descricao","description","conteudo_md","conteudo","content"],y.x)
D.c31=x(["url","src","href","@url","link","content","medium","imagem_url","capa_url","thumbnail","og_image"],y.x)
D.aAC=new B.Ls(1,"juridicas")
D.aAD=new B.Ls(2,"concursos")
D.aAE=new B.Ls(3,"oab")
D.a5O=x([D.pM,D.aAC,D.aAD,D.aAE],A.H("r<Ls>"))
D.EC=x([],A.H("r<iv>"))
D.ac1=x(["migalhas","gran_concursos","gran_oab"],y.x)
D.cEU=x(["imagem_url","imagemUrl","imagem","capa_url","capaUrl","capa","thumbnail_url","thumbnail","thumb_url","thumb","og_image","ogImage","image_url","imageUrl","image","foto_url","foto","media_url","media","enclosure","featured_image","featured_media"],y.x)
D.d3V={migalhas:0,gran_oab:1,gran_concursos:2}
D.cU0=new A.a_(D.d3V,["https://www.migalhas.com.br","https://oab.grancursosonline.com.br","https://blog.grancursosonline.com.br"],A.H("a_<c,c>"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"eHa","e0N",()=>A.W("(R\\$\\s?[\\d.]+(?:,\\d{2})?|\\d{1,2}/\\d{1,2}(?:/\\d{2,4})?|\\d{1,2} de (?:janeiro|fevereiro|mar\xe7o|marco|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro)(?: de \\d{4})?|\\d[\\d.]*\\s+vagas?|[Ee]dital\\s+(?:n[\xbao.]?\\s*)?[\\d./-]+|inscri\xe7\xf5es at\xe9 [^,.;]+|prazo (?:final )?at\xe9 [^,.;]+)",!0,!1,!1,!1))
x($,"eHb","e0O",()=>A.W("\\[([^\\]]+)\\]\\((https?://(?:[^\\s()]|\\([^\\s()]*\\))+)\\)|\\*\\*([^*]+)\\*\\*|__([^_]+)__|\\*([^*\\n]+)\\*|_([^_\\n]+)_|`([^`\\n]+)`|(https?://(?:[^\\s()]|\\([^\\s()]*\\))+)",!0,!1,!1,!1))})()};
(a=>{a["8Dtip7BirPPj5IJ2iYgjD0FGS90="]=a.current})($__dart_deferred_initializers__);