((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
eOg(d){var x=null,w=y.N,v=A.K(w,w),u=A.h5(d,A.U("^[ \\t]*\\[([^\\]]+)\\]:[ \\t]*<?(https?://[^\\s>]+)>?[^\\n]*$",!0,!1,!0,!1),new B.c_2(v),x)
if(v.a!==0)u=A.h5(u,A.U("\\[([^\\]]*)\\]\\[([^\\]]*)\\]",!0,!1,!1,!1),new B.c_3(v),x)
return A.h5(A.h5(A.h5(u,A.U("\\[([^\\]]*)\\]\\s*\\(\\s*([^)]*?)\\s*\\)",!0,!1,!1,!1),new B.c_4(),x),A.U("(\\*\\*|__|\\*|_)(\\[[^\\]]+\\]\\(https?://[^)\\s]+\\))\\1",!0,!1,!1,!1),new B.c_5(),x),A.U("<(https?://[^\\s>]+)>",!0,!1,!1,!1),new B.c_6(),x)},
eOh(d){var x,w=A.a5(d,"\r\n","\n")
w=A.h5(A.h5(A.h5(A.a5(w,"\r","\n"),A.U("<(strong|b)>([\\s\\S]*?)</\\1>",!1,!1,!1,!1),new B.c_d(),null),A.U("<(em|i)>([\\s\\S]*?)</\\1>",!1,!1,!1,!1),new B.c_e(),null),A.U('<a[^>]+href=["\\x27]([^"\\x27]+)["\\x27][^>]*>([\\s\\S]*?)</a>',!1,!1,!1,!1),new B.c_f(),null)
x=A.U("<br\\s*/?>",!1,!1,!1,!1)
w=A.a5(w,x,"\n")
x=A.U("</(p|div|section|article|li)>",!1,!1,!1,!1)
w=A.a5(w,x,"\n\n")
x=A.U("<[^>]*>",!0,!1,!1,!1)
w=A.a5(w,x," ")
x=A.U("!\\[[^\\]]*\\]\\([^)]*\\)",!0,!1,!1,!1)
w=A.a5(w,x,"")
w=A.a5(w,"&nbsp;"," ")
w=A.a5(w,"&amp;","&")
x=A.U("[ \\t]+",!0,!1,!1,!1)
w=A.a5(w,x," ")
x=A.U(" *\\n *",!0,!1,!1,!1)
w=A.a5(w,x,"\n")
x=A.U("\\n{3,}",!0,!1,!1,!1)
w=B.eOg(C.b.q(A.a5(w,x,"\n\n")))
x=A.U("\\n{3,}",!0,!1,!1,!1)
return C.b.q(A.a5(w,x,"\n\n"))},
agq:function agq(d,e,f){this.c=d
this.d=e
this.a=f},
c_2:function c_2(d){this.a=d},
c_3:function c_3(d){this.a=d},
c_4:function c_4(){},
c_5:function c_5(){},
c_6:function c_6(){},
c_d:function c_d(){},
c_e:function c_e(){},
c_f:function c_f(){},
c_9:function c_9(d,e,f){this.a=d
this.b=e
this.c=f},
c_7:function c_7(d,e,f){this.a=d
this.b=e
this.c=f},
c_8:function c_8(d,e,f){this.a=d
this.b=e
this.c=f},
c_a:function c_a(){},
c_b:function c_b(){},
c_c:function c_c(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
vJ(d){var x=d==null?null:C.b.q(J.a0(d))
return x==null?"":x},
eUK(d){var x=A.a5(d,"&amp;","&")
x=A.a5(x,"&quot;",'"')
x=A.a5(x,"&apos;","'")
x=A.a5(x,"&lt;","<")
return A.h5(A.a5(x,"&gt;",">"),A.U("&#(\\d+);",!0,!1,!1,!1),new B.dNN(),null)},
eTG(d,e){var x,w=A.jT(C.b.q(d))
if(w!=null&&w.gl2(w).length!==0)return w
x=D.d4h.h(0,C.b.q(e))
return x==null?null:A.dh(x+"/",0,null)},
HE(d,e,f){var x,w,v,u,t,s,r,q,p=null
if(y.j.b(d)){for(x=J.ag(d);x.t();){w=B.HE(x.gC(x),e,f)
if(w!=null)return w}return p}if(y.f.b(d)){for(x=J.S(d),v=0;v<11;++v){w=B.HE(x.h(d,D.ccn[v]),e,f)
if(w!=null)return w}return p}u=C.b.q(B.eUK(B.vJ(d)))
x=u.length
if(x>=2)if(!(C.b.S(u,'"')&&C.b.cS(u,'"')))t=C.b.S(u,"'")&&C.b.cS(u,"'")
else t=!0
else t=!1
if(t)u=C.b.q(C.b.a_(u,1,x-1))
s=u.toLowerCase()
if(u.length===0||s==="null"||s==="undefined"||C.b.S(s,"data:")||C.b.S(s,"javascript:"))return p
u=A.a5(u,"\\","/")
x=A.U("\\s+\\d+[wx](,|$)",!0,!1,!1,!1)
if(x.b.test(u))u=C.c.gN(C.b.dv(u,A.U("\\s+",!0,!1,!1,!1)))
u=A.a5(u," ","%20")
if(C.b.S(u,"//"))u="https:"+u
else if(C.b.S(s,"http://"))u="https://"+C.b.aC(u,7)
else if(!C.b.S(s,"https://")){x=A.U("^[a-zA-Z0-9-]+(\\.[a-zA-Z0-9-]+)+(/|$)",!0,!1,!1,!1)
if(x.b.test(u))u="https://"+u
else{r=B.eTG(f,e)
if(r==null)return p
u=r.ao(u).p(0)}}q=A.jT(u)
if(q==null||q.gew()!=="https"||!C.b.k(q.gl2(q),"."))return p
return u},
ero(d){var x,w,v,u,t,s,r,q,p,o,n,m=J.S(d),l=m.h(d,"link")
if(l==null)l=m.h(d,"url")
x=B.vJ(l==null?m.h(d,"permalink"):l)
l=m.h(d,"fonte")
w=B.vJ(l==null?m.h(d,"source"):l)
for(v=0;v<22;++v){u=B.HE(m.h(d,D.cQ_[v]),w,x)
if(u!=null)return u}t=A.U('!\\[[^\\]]*\\]\\(([^)\\s]+)[^)]*\\)|<img[^>]+src=["\\x27]([^"\\x27]+)',!0,!1,!1,!1)
for(l=y.F,v=0;v<6;++v){s=m.h(d,D.cb8[v])
r=s==null?null:C.b.q(J.a0(s))
if(r==null)r=""
if(r.length===0)continue
for(s=t.hd(0,r),s=new A.nT(s.a,s.b,s.c);s.t();){q=s.d
p=(q==null?l.a(q):q).b
o=p[1]
u=B.HE(o==null?p[2]:o,w,x)
if(u!=null){n=u.toLowerCase()
p=!0
if(!A.dn(n,"whatsapp",0))if(!A.dn(n,"emoji",0))if(!A.dn(n,"gravatar",0))if(!A.dn(n,"/avatar",0))if(!A.dn(n,"spacer",0))if(!A.dn(n,"pixel.gif",0))if(!A.dn(n,"logo-",0))p=A.dn(n,"/logo",0)
p=!p}else p=!1
if(p)return u}}return null},
dXV(d,e,f){var x=null
if(d==null||d.length===0)return f
return A.i_(d,C.v,e,new B.dXW(f),C.b3,!1,x,x,new B.dXX(f),x,x,C.W_,x)},
xJ(d){return""+d.ge8()+"-"+C.b.aP(C.m.p(d.gei()),2,"0")+"-"+C.b.aP(C.m.p(d.geC()),2,"0")},
eIv(d){return B.ei4(d)},
ei4(d){var x="fonte",w="migalhas",v="categoria",u=J.S(d),t=B.vJ(u.h(d,x)).length===0?w:B.vJ(u.h(d,x)),s=B.vJ(u.h(d,"id")),r=B.vJ(u.h(d,"titulo")),q=B.vJ(u.h(d,"resumo")),p=B.ero(d),o=B.vJ(u.h(d,v)).length===0?"Not\xedcia Jur\xeddica":B.vJ(u.h(d,v)),n=B.vJ(u.h(d,"link")),m=B.vJ(u.h(d,x)).length===0?w:B.vJ(u.h(d,x))
u=A.ej(B.vJ(u.h(d,"data_publicacao")))
u=u==null?null:u.hS()
if(u==null)u=new A.aN(Date.now(),0,!1)
return new B.i8(t+":"+s,r,q,p,o,n,m,u)},
awd(d){var x
switch(d.a){case 0:x="Todas"
break
case 1:x="Jur\xeddicas"
break
case 2:x="Concursos"
break
case 3:x="OAB"
break
default:x=null}return x},
edP(d){var x=null
switch(d.a){case 0:break
case 1:x="migalhas"
break
case 2:x="gran_concursos"
break
case 3:x="gran_oab"
break}return x},
b97(d){return new B.b98(d)},
etr(d){var x,w,v,u,t,s,r,q,p=new B.e_E(),o=y.p,n=A.a6(["migalhas",A.a([],o),"gran_concursos",A.a([],o),"gran_oab",A.a([],o)],y.N,y.P)
for(x=J.d3(d),w=x.gU(d);w.t();){v=w.gC(w)
u=v.r
n.h(0,n.W(0,u)?u:"migalhas").push(v)}for(w=new A.fi(n,n.r,n.e);w.t();)J.ug(w.d,p)
t=A.a([],o)
s=x.gD(d)
while(s>0)for(r=0;r<4;++r){q=n.h(0,D.ca1[r])
if(q.length===0)continue
t.push(C.c.iC(q,0));--s}return t},
dNN:function dNN(){},
dXX:function dXX(d){this.a=d},
dXW:function dXW(d){this.a=d},
i8:function i8(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
NX:function NX(d,e){this.a=d
this.b=e},
b98:function b98(d){this.a=d},
e_E:function e_E(){}},D,F,G
J=c[1]
A=c[0]
C=c[2]
E=c[1111]
B=a.updateHolder(c[143],B)
D=c[756]
F=c[214]
G=c[657]
B.agq.prototype={
NX(d,e){return this.bdV(d,e)},
bdV(d,e){var x=0,w=A.m(y.H),v=1,u=[],t,s,r,q,p,o,n
var $async$NX=A.i(function(f,g){if(f===1){u.push(g)
x=v}for(;;)switch(x){case 0:p=A.jT(e)
o=!1
if(p!=null)r=p.gew()==="http"||p.gew()==="https"
else r=!1
x=r?2:3
break
case 2:v=5
x=8
return A.b(A.je(p,C.ei,null),$async$NX)
case 8:o=g
v=1
x=7
break
case 5:v=4
n=u.pop()
t=A.a3(n)
s=A.al(n)
x=7
break
case 4:x=1
break
case 7:case 3:if(!o&&d.e!=null)d.a0(y.q).f.aQ(E.dYi)
return A.k(null,w)
case 1:return A.j(u.at(-1),w)}})
return A.l($async$NX,w)},
a5T(d,e,f){var x,w,v,u,t,s,r,q,p,o=null,n=C.b.k(e,"**")||C.b.k(e,"__"),m=A.a([],y.R),l=new B.c_9(n,m,f)
for(x=e;x.length!==0;){w=$.exc().br(x)
if(w==null){l.$1(x)
break}v=w.b
u=v.index
if(u>0)l.$1(C.b.a_(x,0,u))
t=v[1]
if(t!=null){s=v[2]
s.toString
t=t
t.toString
m.push(new A.tT(A.ca(o,A.d(t,o,o,o,o,o,f.aSL(C.o,C.ae,C.q),o,o,o),C.E,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new B.c_7(this,d,s),o,o,o,o,o,o,o,o,o,o,o,!1,C.at),C.w1,C.br,o))}else{t=v[3]
if(t!=null||v[4]!=null){t=t
if(t==null)t=v[4]
s=f.UG(C.q)
m.push(new A.bo(t,o,o,C.a3,o,o,o,o,o,o,s))}else{t=v[5]
if(t!=null||v[6]!=null){t=t
if(t==null)t=v[6]
s=f.KJ(C.bG)
m.push(new A.bo(t,o,o,C.a3,o,o,o,o,o,o,s))}else{t=v[7]
if(t!=null){s=f.c2r("monospace")
m.push(new A.bo(t,o,o,C.a3,o,o,o,o,o,o,s))}else{t=v[8]
if(t!=null){r={}
t=t
t.toString
t=r.a=t
q=""
for(;;){s=t.length
if(s!==0){t=t[s-1]
t=A.dn(".,;:",t,0)}else t=!1
if(!t)break
t=r.a
s=t.length-1
q=t[s]+q
p=C.b.a_(t,0,s)
r.a=p
t=p}m.push(new A.tT(A.ca(o,A.d(r.a,o,o,o,o,o,f.aSL(C.o,C.ae,C.q),o,o,o),C.E,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new B.c_8(r,this,d),o,o,o,o,o,o,o,o,o,o,o,!1,C.at),C.w1,C.br,o))
if(q.length!==0)m.push(new A.bo(q,o,o,C.a3,o,o,o,o,o,o,f))}}}}}x=C.b.aC(x,u+v[0].length)}return m},
A(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.d,g=A.ae(i,i,C.a5.j(0.9),i,i,i,i,i,i,i,i,h,i,i,C.q,i,1.6,!0,i,i,i,i,i,i,i,i),f=y.D,e=A.a([],f),d=B.eOh(j.c).split("\n\n")
for(x=d.length,h+=4,w=y.s,v=y.e,u=0;u<d.length;d.length===x||(0,A.J)(d),++u){t=new A.ab(A.a(d[u].split("\n"),w),new B.c_a(),v).bK(0,new B.c_b())
s=A.a([],w)
r=new B.c_c(j,s,e,a0,g)
for(q=J.ag(t.a),p=new A.jw(q,t.b);p.t();){o=q.gC(q)
n=$.eA7().br(o)
m=$.eyS().br(o)
l=$.ezx().br(o)
if(n!=null){r.$0()
o=n.b[2]
o.toString
k=g.c4e(C.f,"PlusJakartaSans",h,C.q,1.3)
o=j.a5T(a0,o,k)
e.push(new A.B(D.b5Q,A.eO(new A.bo(i,o,i,C.a3,i,i,i,i,i,i,i),i,i,i,k,i),i))}else{k=m==null
if(!k||l!=null){r.$0()
o=!k?"\u2022":A.n(l.b[1])+"."
o=A.d(o,i,i,i,i,i,g.pM(C.o,C.q),i,i,i)
k=k?i:m.b[1]
if(k==null){k=l.b[2]
k.toString}k=j.a5T(a0,k,g)
e.push(new A.B(D.b9m,A.F(A.a([new A.a9(26,i,o,i),new A.aQ(1,C.P,A.eO(new A.bo(i,k,i,C.a3,i,i,i,i,i,i,i),i,i,i,g,i),i)],f),C.n,i,C.d,C.e,0,i),i))}else if(C.b.S(o,"> ")){r.$0()
o=j.a5T(a0,C.b.aC(o,2),g)
e.push(A.v(i,A.eO(new A.bo(i,o,i,C.a3,i,i,i,i,i,i,i),i,i,i,g,i),C.h,i,i,D.aLr,i,i,i,C.cn,C.fh,i,i,i))}else s.push(o)}}r.$0()}if(e.length===0)return A.d("Conte\xfado n\xe3o dispon\xedvel.",i,i,i,i,i,g,i,i,i)
return F.e6g(A.x(e,C.n,i,C.d,C.e,0,C.j))}}
B.i8.prototype={
gW4(){var x=this.a
return C.b.k(x,":")?C.c.gam(x.split(":")):x},
gaYV(){switch(this.r){case"gran_oab":var x="OAB"
break
case"gran_concursos":x="Concursos"
break
default:x="Jur\xeddica"
break}return x},
gaq(){return this.b}}
B.NX.prototype={
P(){return"AreaNoticiaFeed."+this.b}}
var z=a.updateTypes(["C(i8)","p(i8,i8)","i8(X<c,@>)"])
B.c_2.prototype={
$1(d){var x,w=d.dB(1)
w.toString
w=C.b.q(w)
x=d.dB(2)
x.toString
this.a.n(0,w.toLowerCase(),x)
return""},
$S:13}
B.c_3.prototype={
$1(d){var x,w
if(d.dB(2).length===0){x=d.dB(1)
x.toString}else{x=d.dB(2)
x.toString}w=this.a.h(0,C.b.q(x).toLowerCase())
if(w==null){x=d.dB(0)
x.toString}else x="["+A.n(d.dB(1))+"]("+w+")"
return x},
$S:13}
B.c_4.prototype={
$1(d){var x,w,v,u=d.dB(2)
u.toString
x=C.b.q(u)
u=A.U("\\s+[\"'][^\"']*[\"']\\s*$",!0,!1,!1,!1)
u=A.a5(x,u,"")
w=A.U("\\s+",!0,!1,!1,!1)
u=A.a5(u,w,"")
w=A.U("^<|>$",!0,!1,!1,!1)
x=A.a5(u,w,"")
if(!C.b.S(x,"http://")&&!C.b.S(x,"https://")){u=d.dB(0)
u.toString
return u}u=d.dB(1)
u.toString
w=A.U("\\s+",!0,!1,!1,!1)
u=A.a5(u,w," ")
w=A.U("^\\*\\*|\\*\\*$",!0,!1,!1,!1)
u=A.a5(u,w,"")
w=A.U("^__|^_|__$|_$",!0,!1,!1,!1)
v=C.b.q(A.a5(u,w,""))
u=A.U("[A-Za-z0-9\xc0-\xff]",!0,!1,!1,!1)
return"["+(!u.b.test(v)?"Abrir link":v)+"]("+x+")"},
$S:13}
B.c_5.prototype={
$1(d){var x=d.dB(2)
x.toString
return x},
$S:13}
B.c_6.prototype={
$1(d){return"["+A.n(d.dB(1))+"]("+A.n(d.dB(1))+")"},
$S:13}
B.c_d.prototype={
$1(d){var x=d.dB(2)
x.toString
return"**"+C.b.q(x)+"**"},
$S:13}
B.c_e.prototype={
$1(d){var x=d.dB(2)
x.toString
return"*"+C.b.q(x)+"*"},
$S:13}
B.c_f.prototype={
$1(d){var x=d.dB(2)
x.toString
return"["+C.b.q(x)+"]("+A.n(d.dB(1))+")"},
$S:13}
B.c_9.prototype={
$1(d){var x,w,v,u,t,s,r,q=this,p=null
if(d.length===0)return
if(q.a){q.b.push(A.bB(p,p,p,p,p,p,p,p,p,q.c,d))
return}for(x=q.b,w=q.c,v=d;v.length!==0;){u=$.exb().br(v)
if(u==null){x.push(new A.bo(v,p,p,C.a3,p,p,p,p,p,p,w))
break}t=u.b
s=t.index
if(s>0){r=C.b.a_(v,0,s)
x.push(new A.bo(r,p,p,C.a3,p,p,p,p,p,p,w))}r=t[0]
x.push(new A.bo(r,p,p,C.a3,p,p,p,p,p,p,w))
v=C.b.aC(v,s+t[0].length)}},
$S:2}
B.c_7.prototype={
$0(){return this.a.NX(this.b,this.c)},
$S:0}
B.c_8.prototype={
$0(){return this.b.NX(this.c,this.a.a)},
$S:0}
B.c_a.prototype={
$1(d){return C.b.q(d)},
$S:7}
B.c_b.prototype={
$1(d){return d.length!==0},
$S:1}
B.c_c.prototype={
$0(){var x,w=this,v=null,u=w.b
if(u.length===0)return
x=w.e
w.c.push(new A.B(C.cn,A.eO(A.bB(w.a.a5T(w.d,C.c.a5(u," "),x),v,v,v,v,v,v,v,v,v,v),v,v,v,x,v),v))
C.c.a9(u)},
$S:0}
B.dNN.prototype={
$1(d){var x=d.dB(1),w=A.bb(x==null?"":x,null)
if(w==null){x=d.dB(0)
x.toString}else x=A.fd(w)
return x},
$S:13}
B.dXX.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:123}
B.dXW.prototype={
$3(d,e,f){return this.a},
$S:126}
B.b98.prototype={
$1(d){var x=this.a
return B.edP(x)==null||d.r===B.edP(x)},
$S:z+0}
B.e_E.prototype={
$2(d,e){var x=e.w.ad(0,d.w)
return x!==0?x:C.b.ad(e.a,d.a)},
$S:z+1};(function installTearOffs(){var x=a._static_1
x(B,"esa","eIv",2)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.agq,A.R)
w(A.bA,[B.c_2,B.c_3,B.c_4,B.c_5,B.c_6,B.c_d,B.c_e,B.c_f,B.c_9,B.c_a,B.c_b,B.dNN,B.dXX,B.dXW,B.b98])
w(A.c7,[B.c_7,B.c_8,B.c_c])
x(B.i8,A.T)
x(B.NX,A.eQ)
x(B.e_E,A.co)})()
A.bm(b.typeUniverse,JSON.parse('{"agq":{"R":[],"h":[]}}'))
var y=(function rtii(){var x=A.G
return{R:x("o<fQ>"),p:x("o<i8>"),s:x("o<c>"),D:x("o<h>"),P:x("O<i8>"),j:x("O<@>"),f:x("X<@,@>"),e:x("ab<c,c>"),F:x("oo"),N:x("c"),q:x("fC"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.n5=new B.NX(0,"todas")
D.XI=new A.t(C.cN,null,null,null,null,null,C.af)
D.aLr=new A.t(null,null,G.Xi,null,null,null,C.l)
D.b5Q=new A.P(0,8,0,12)
D.a1N=new A.P(24,40,24,40)
D.b9m=new A.P(8,0,0,8)
D.ca1=x(["migalhas","migalhas","gran_concursos","gran_oab"],y.s)
D.cb8=x(["resumo","descricao","description","conteudo_md","conteudo","content"],y.s)
D.ccn=x(["url","src","href","@url","link","content","medium","imagem_url","capa_url","thumbnail","og_image"],y.s)
D.aE1=new B.NX(1,"juridicas")
D.aE2=new B.NX(2,"concursos")
D.aE3=new B.NX(3,"oab")
D.a8A=x([D.n5,D.aE1,D.aE2,D.aE3],A.G("o<NX>"))
D.Ga=x([],y.p)
D.af0=x(["migalhas","gran_concursos","gran_oab"],y.s)
D.cQ_=x(["imagem_url","imagemUrl","imagem","capa_url","capaUrl","capa","thumbnail_url","thumbnail","thumb_url","thumb","og_image","ogImage","image_url","imageUrl","image","foto_url","foto","media_url","media","enclosure","featured_image","featured_media"],y.s)
D.dfR={migalhas:0,gran_oab:1,gran_concursos:2}
D.d4h=new A.a4(D.dfR,["https://www.migalhas.com.br","https://oab.grancursosonline.com.br","https://blog.grancursosonline.com.br"],A.G("a4<c,c>"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"fiR","eA7",()=>A.U("^(#{1,6})\\s+(.*)$",!0,!1,!1,!1))
x($,"fgU","eyS",()=>A.U("^[-*\u2022]\\s+(.*)$",!0,!1,!1,!1))
x($,"fhS","ezx",()=>A.U("^(\\d+)[.)]\\s+(.*)$",!0,!1,!1,!1))
x($,"feo","exb",()=>A.U("(R\\$\\s?[\\d.]+(?:,\\d{2})?|\\d{1,2}/\\d{1,2}(?:/\\d{2,4})?|\\d{1,2} de (?:janeiro|fevereiro|mar\xe7o|marco|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro)(?: de \\d{4})?|\\d[\\d.]*\\s+vagas?|[Ee]dital\\s+(?:n[\xbao.]?\\s*)?[\\d./-]+|inscri\xe7\xf5es at\xe9 [^,.;]+|prazo (?:final )?at\xe9 [^,.;]+)",!0,!1,!1,!1))
x($,"fep","exc",()=>A.U("\\[([^\\]]+)\\]\\((https?://(?:[^\\s()]|\\([^\\s()]*\\))+)\\)|\\*\\*([^*]+)\\*\\*|__([^_]+)__|\\*([^*\\n]+)\\*|_([^_\\n]+)_|`([^`\\n]+)`|(https?://(?:[^\\s()]|\\([^\\s()]*\\))+)",!0,!1,!1,!1))})()};
(a=>{a["56gMoa5h6Du0vA3RjbxACT+sr+I="]=a.current})($__dart_deferred_initializers__);