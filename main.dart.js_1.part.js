((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,A,C={
jb(d){var x=d==null?null:A.b.u(J.a1(d))
return x==null?"":x},
aSS(d){var x
if(typeof d=="number")x=A.l.ab(d)
else{x=B.bm(C.jb(d),null)
if(x==null)x=0}return x},
e0c(d){var x,w,v,u,t=C.jb(d.h(0,"id")),s=C.jb(d.h(0,"titulo")),r=C.jb(d.h(0,"numero_processo")),q=C.jb(d.h(0,"conteudo")),p=B.a([],y.s),o=y.g.a(d.h(0,"teses"))
o=J.ai(o==null?A.dM:o)
while(o.t()){x=o.gC(o)
w=x==null?null:A.b.u(J.a1(x))
p.push(w==null?"":w)}o=y.U
p=B.B(new B.S(p,new C.bd6(),o),o.i("G.E"))
o=C.jb(d.h(0,"tese"))
w=C.jb(d.h(0,"ementa"))
v=C.jb(d.h(0,"descricao"))
u=C.jb(d.h(0,"situacao"))
C.jb(d.h(0,"data_publicacao"))
return new C.FL(t,s,r,q,p,o,w,v,u,C.jb(d.h(0,"url_origem")))},
e0b(d){var x,w,v,u,t=C.jb(d.h(0,"codigo")),s=C.jb(d.h(0,"label")),r=C.jb(d.h(0,"tribunal")),q=B.a([],y.G),p=y.g.a(d.h(0,"itens"))
p=J.ai(p==null?A.dM:p)
x=y.f
w=y.N
v=y.z
while(p.t()){u=p.gC(p)
if(x.b(u))q.push(C.e0c(J.cJ(u,w,v)))}return new C.up(t,s,r,q)},
e2p(d){return C.dEv(d)},
dEv(d){var x,w,v,u,t,s=J.O(d),r=C.jb(s.h(d,"id"))
C.jb(s.h(d,"tribunal"))
x=C.jb(s.h(d,"ramo"))
w=C.jb(s.h(d,"assunto"))
v=C.jb(s.h(d,"titulo"))
u=C.jb(s.h(d,"slug"))
t=C.jb(s.h(d,"query_url"))
C.aSS(s.h(d,"ordem"))
return new C.t9(r,x,w,v,u,t)},
e5K(d){var x,w,v,u=J.O(d)
C.jb(u.h(d,"id"))
C.jb(u.h(d,"tribunal"))
x=C.aSS(u.h(d,"edicao"))
w=C.jb(u.h(d,"titulo"))
v=C.jb(u.h(d,"ramo"))
C.jb(u.h(d,"data_publicacao"))
return new C.Dd(x,w,v,C.aSS(u.h(d,"total_teses")))},
e5L(d){var x=J.O(d)
C.jb(x.h(d,"id"))
C.aSS(x.h(d,"edicao"))
return new C.De(C.aSS(x.h(d,"numero")),C.jb(x.h(d,"tese")),C.jb(x.h(d,"julgados")))},
dOl(d){var x,w,v,u,t,s,r,q
if(d.length===0)return""
if(!A.b.k(d,"_")){x=B.Q("[a-z\xe0\xe1\xe2\xe3\xe9\xea\xed\xf3\xf4\xf5\xfa\xe7]",!0,!1,!1,!1)
x=x.b.test(d)}else x=!1
if(x)return d
x=y.s
w=y.U
v=B.B(new B.S(B.a(d.split("_"),x),new C.dmL(),w),w.i("G.E"))
if(v.length===0)return d
u=new C.dmM()
t=new C.dmN()
s=B.a([],x)
for(r=0;r<v.length;++r){q=v[r]
if(u.$1(q)&&r===0)s.push(q)
else if(D.dgJ.k(0,q.toLowerCase()))s.push(q.toLowerCase())
else s.push(t.$1(q))}if(u.$1(A.c.gP(s))&&s.length>1)return A.c.gP(s)+", "+B.c3(s,1,null,y.N).a5(0," ")
return A.c.a5(s," ")},
aTm(d,e,f){var x=B.hy(1,A.b.u('"art. '+f+'" '+e),A.aS,!0)
switch(d){case"stf":return"https://jurisprudencia.stf.jus.br/pages/search?base=acordaos&sinonimo=true&plural=true&page=1&pageSize=10&queryString="+x+"&sort=_score&sortBy=desc"
case"stj":return"https://scon.stj.jus.br/SCON/pesquisar.jsp?b=ACOR&livre="+x
default:return"https://www.jusbrasil.com.br/jurisprudencia/busca?q="+x}},
efS(d){var x,w,v,u,t,s,r,q=B.C(y.N,y.Q)
for(x=d.length,w=0;w<d.length;d.length===x||(0,B.J)(d),++w){v=d[w]
J.bl(q.bp(0,v.c,new C.dgJ()),v)}x=q.$ti.i("bk<1>")
u=B.B(new B.bk(q,x),x.i("G.E"))
A.c.eK(u)
x=B.a([],y.D)
for(t=u.length,w=0;w<u.length;u.length===t||(0,B.J)(u),++w){s=u[w]
r=q.h(0,s)
r.toString
x.push(new B.P(s,r))}return x},
dP9(d){return A.b.u(B.fB(d,B.Q("\\*\\*([^*]+)\\*\\*",!0,!1,!1,!1),new C.doH(),null))},
dP4(d){var x,w,v,u,t,s,r,q=d.Q
q=q.length!==0?q:d.w
x=A.b.u(q)
q=y.N
w=B.Z(["ementa","","tema","","tese",""],q,q)
if(x.length===0)return w
for(q=B.Q("\\*\\*(Ementa|Tema|Tese)\\*\\*\\s*([\\s\\S]*?)(?=\\n\\s*\\*\\*(?:Ementa|Tema|Tese)\\*\\*|$)",!1,!1,!1,!1).iU(0,x),q=new B.nQ(q.a,q.b,q.c),v=y.F,u=!1;q.t();u=!0){t=q.d
s=(t==null?v.a(t):t).b
r=s[1].toLowerCase()
s=s[2]
s.toString
w.m(0,r,C.dP9(s))}if(!u)w.m(0,"ementa",C.dP9(x))
return w},
eoP(d){var x,w,v,u,t=null,s=A.b.eC(d,B.Q("(\\*\\*[^*]+\\*\\*)",!0,!1,!1,!1)),r=B.a([],y.n)
for(x=s.length,w=0;w<s.length;s.length===x||(0,B.J)(s),++w){v=s[w]
if(A.b.S(v,"**")&&A.b.cU(v,"**")&&v.length>4){u=A.b.Y(v,2,v.length-2)
r.push(new B.bg(u,t,t,A.a3,t,t,t,t,t,t,D.dz1))}else if(v.length!==0)r.push(new B.bg(v,t,t,A.a3,t,t,t,t,t,t,t))}return B.eA(B.bs(r,t,t,t,t,t,t,t,t,t,t),t,t,t,B.a7(t,t,A.f.j(0.9),t,t,t,t,t,t,t,t,12.5,t,t,t,t,1.6,!0,t,t,t,t,t,t,t,t),t)},
emk(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=new C.dnk(),k=new C.dnl(),j=B.a([new B.P(e,16),D.d0l],y.m)
for(x=d.length,w=0;w<d.length;d.length===x||(0,B.J)(d),++w){v=d[w]
u=A.b.u(v.b)
if(u.length===0)continue
j.push(new B.P(v.a.toUpperCase(),11))
for(v=k.$2(u,92),u=v.length,t=0;t<v.length;v.length===u||(0,B.J)(v),++t)j.push(new B.P(v[t],11))
j.push(D.d1G)}s=B.a([],y.E)
for(r=0;x=j.length,r<x;r=q){q=r+46
s.push(A.c.dP(j,r,q>x?x:q))}if(s.length===0)s.push(D.c38)
x=y.s
p=B.a([],x)
p.push("<< /Type /Catalog /Pages 2 0 R >>")
x=B.a([],x)
for(r=0;r<s.length;++r)x.push(""+(4+r*2)+" 0 R")
p.push("<< /Type /Pages /Kids ["+A.c.a5(x," ")+"] /Count "+s.length+" >>")
p.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>")
for(r=0;r<s.length;++r){p.push("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R >> >> /Contents "+(5+r*2)+" 0 R >>")
for(x=s[r],v=x.length,w=0,u="BT /F1 11 Tf 48 794 Td 15 TL\n";w<x.length;x.length===v||(0,B.J)(x),++w,u=o){o=x[w]
o=u+("/F1 "+o.b+" Tf ("+B.m(l.$1(o.a))+") Tj T*\n")}x=u+"ET"
n=x.charCodeAt(0)==0?x:x
p.push("<< /Length "+A.jm.bY(n).length+" >>\nstream\n"+n+"\nendstream")}m=B.a([],y._)
for(r=0,x="%PDF-1.4\n";r<p.length;r=q){m.push(A.jm.bY(x.charCodeAt(0)==0?x:x).length)
q=r+1
x+=""+q+" 0 obj\n"+p[r]+"\nendobj\n"}v=A.jm.bY(x.charCodeAt(0)==0?x:x)
u=""+(p.length+1)
x+="xref\n0 "+u+"\n0000000000 65535 f \n"
for(o=m.length,w=0;w<o;++w)x+=A.b.aX(A.m.n(m[w]),10,"0")+" 00000 n \n"
x+="trailer\n<< /Size "+u+" /Root 1 0 R >>\nstartxref\n"+v.length+"\n%%EOF"
return new Uint8Array(B.iF(A.jm.bY(x.charCodeAt(0)==0?x:x)))},
FL:function FL(d,e,f,g,h,i,j,k,l,m){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.z=m},
bd6:function bd6(){},
up:function up(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a4l:function a4l(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
t9:function t9(d,e,f,g,h,i){var _=this
_.a=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i},
Ev:function Ev(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
_.z=n
_.Q=o
_.as=p},
Dd:function Dd(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.r=g},
De:function De(d,e,f){this.c=d
this.d=e
this.e=f},
dmL:function dmL(){},
dmM:function dmM(){},
dmN:function dmN(){},
dmO:function dmO(){},
dgJ:function dgJ(){},
doH:function doH(){},
dnk:function dnk(){},
dnl:function dnl(){},
qd(d){var x=d==null?null:A.b.u(J.a1(d))
return x==null?"":x},
dvI(d){var x
if(typeof d=="number")x=A.l.ab(d)
else{x=B.bm(C.qd(d),null)
if(x==null)x=0}return x},
IQ(d){var x=0,w=B.k(y.H),v,u
var $async$IQ=B.f(function(e,f){if(e===1)return B.h(f,w)
for(;;)switch(x){case 0:u=B.j5(d)
if(u==null){x=1
break}x=3
return B.b(B.hp(u,A.dD,null),$async$IQ)
case 3:case 1:return B.i(v,w)}})
return B.j($async$IQ,w)},
alh(d,e){var x=0,w=B.k(y.H)
var $async$alh=B.f(function(f,g){if(f===1)return B.h(g,w)
for(;;)switch(x){case 0:x=2
return B.b(B.mT(new B.lx(e)),$async$alh)
case 2:if(d.e!=null)d.X(y.q).f.aA(B.bU(null,null,null,null,null,A.r,null,B.c("Copiado",null,null,null,null,null,null,null,null,null),null,A.a2,null,null,null,null,null,null,null,null,null,null))
return B.i(null,w)}})
return B.j($async$alh,w)},
E6(d){var x=0,w=B.k(y.I),v,u,t,s,r,q,p,o
var $async$E6=B.f(function(e,f){if(e===1)return B.h(f,w)
for(;;)switch(x){case 0:x=3
return B.b(d.aS(0,A.Bx),$async$E6)
case 3:p=f
o=B.a([],y.Y)
for(u=J.ai(y.j.a(p)),t=y.f,s=y.N,r=y.z;u.t();){q=u.gC(u)
if(t.b(q))o.push(J.cJ(q,s,r))}v=o
x=1
break
case 1:return B.i(v,w)}})
return B.j($async$E6,w)},
aSY(d){var x,w,v,u,t=y.f
if(t.b(d))return J.cJ(d,y.N,y.z)
if(typeof d=="string"&&d.length!==0)try{x=A.T.bB(0,d,null)
if(t.b(x)){t=J.cJ(x,y.N,y.z)
return t}}catch(u){w=B.W(u)
v=B.ak(u)}return A.c1},
Qh(d,e,f,g,h,i,j){return C.eha(d,e,f,g,h,i,j)},
eha(b3,b4,b5,b6,b7,b8,b9){var x=0,w=B.k(y.Z),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2
var $async$Qh=B.f(function(c0,c1){if(c0===1){t.push(c1)
x=u}for(;;)switch(x){case 0:a8=B.jS(b7,0,b7.length,A.aS,!1)
a9=A.b.u(B.a8(a8,"Art.",""))
a8=y.N
d=B.dN([b9,b9.toLowerCase()],a8)
a0=b5.length!==0
if(a0)d.E(0,b5)
if(b8.length!==0)d.E(0,b8)
if(a0)d.E(0,"estatuto-"+b5)
if(a0)d.E(0,"lei-"+b5)
if(a0)d.E(0,"codigo-"+b5)
a1=B.B(d,d.$ti.c)
d=$.bb().b
d===$&&B.d()
b2=J
x=3
return B.b(C.E6(d.a6("jurisprudencia_leis_map").aQ(0,"corpus_lei_id, nome_exibicao, ativo").jW("slug_local",a1)),$async$Qh)
case 3:d=b2.ai(c1)
for(;;){if(!d.t()){a2=null
break}a2=d.gC(d)
if(J.x(J.w(a2,"ativo"),!0))break}s=b6.length!==0?b6:b9
r=null
x=a2==null?4:6
break
case 4:r=-1
u=8
q=null
d=$.bb()
a0=d.b
a0===$&&B.d()
x=11
return B.b(C.E6(a0.a6("vade_mecum_leis").aQ(0,"slug, nome, numero_lei, ano_lei").nn("slug.eq."+b9+",tabela_nome.eq."+b9).ca(1)),$async$Qh)
case 11:p=c1
if(J.cq(p))q=J.eO(p)
a0=q
if(C.qd(a0==null?null:J.w(a0,"nome")).length!==0){a0=q
a3=C.qd(a0==null?null:J.w(a0,"nome"))}else a3=s
o=a3
a0=q
if(C.qd(a0==null?null:J.w(a0,"numero_lei")).length!==0){a0=q
a4=C.qd(a0==null?null:J.w(a0,"numero_lei"))}else{a0=B.Q("\\d[\\d.]*",!0,!1,!1,!1).bJ(b3)
a4=a0==null?null:a0.b[0]}n=a4
d=d.b.ax
d===$&&B.d()
a0=q
a0=a0==null?null:J.w(a0,"ano_lei")
x=12
return B.b(d.qK("corpus927-descobrir",B.Z(["slug_local",b9,"nome",o,"numero_lei",n,"ano_lei",a0,"apply",!0],a8,y.z)).aS(0,A.lH),$async$Qh)
case 12:m=c1
l=C.aSY(m.a)
k=J.w(l,"matched")
if(J.x(J.w(l,"confident"),!0)&&y.f.b(k)){r=C.dvI(J.w(k,"corpus_lei_id"))
s=J.ap(o)!==0?o:C.qd(J.w(k,"nome"))}else s=o
u=2
x=10
break
case 8:u=7
b0=t.pop()
r=-1
x=10
break
case 7:x=2
break
case 10:x=5
break
case 6:d=J.O(a2)
r=C.dvI(d.h(a2,"corpus_lei_id"))
if(C.qd(d.h(a2,"nome_exibicao")).length!==0)s=C.qd(d.h(a2,"nome_exibicao"))
case 5:j=B.aw(a8)
u=14
d=$.bb().b
d===$&&B.d()
x=17
return B.b(C.E6(d.a6("jurisprudencia_favoritos").aQ(0,"corpus_item_id").ah("slug_local",b9).ah("numero_artigo",a9)),$async$Qh)
case 17:i=c1
h=B.aw(a8)
for(d=J.ai(i);d.t();){g=d.gC(d)
a0=J.w(g,"corpus_item_id")
a0=a0==null?null:A.b.u(J.a1(a0))
if(a0==null)a0=""
J.bl(h,a0)}j=h
u=2
x=16
break
case 14:u=13
b1=t.pop()
f=B.W(b1)
e=B.ak(b1)
x=16
break
case 13:x=2
break
case 16:if(J.x(r,-1)){v=new C.a4l(s,D.NF,0,!0,j)
x=1
break}h=$.bb().b
h===$&&B.d()
h=h.ax
h===$&&B.d()
b2=C
x=18
return B.b(h.qK("corpus927-fetch",B.Z(["corpus_lei_id",r,"numero_artigo",a9,"force",b4],a8,y.K)).aS(0,A.XC),$async$Qh)
case 18:l=b2.aSY(c1.a)
if(C.qd(l.h(0,"error")).length!==0)throw B.t(B.aN(C.qd(l.h(0,"error"))))
h=B.a([],y.a)
d=y.g.a(l.h(0,"categorias"))
d=J.ai(d==null?A.dM:d)
a0=y.f
a6=y.z
while(d.t()){a7=d.gC(d)
if(a0.b(a7))h.push(C.e0b(J.cJ(a7,a8,a6)))}v=new C.a4l(s,h,C.dvI(l.h(0,"total_itens")),!1,j)
x=1
break
case 1:return B.i(v,w)
case 2:return B.h(t.at(-1),w)}})
return B.j($async$Qh,w)},
dwc(d){var x=null,w=d==="STF"?A.aP:A.am,v=w.j(0.18),u=B.o(6),t=B.a3(w.j(0.45),1)
return B.p(x,B.c(d,x,x,x,x,x,B.a7(x,x,w,x,x,x,x,x,x,x,x,10,x,x,A.K,x,x,!0,x,1,x,x,x,x,x,x),x,x,x),A.h,x,x,new B.q(v,x,t,u,x,x,A.k),x,x,x,x,A.h8,x,x,x)},
e5z(d,e,f,g,h,i){return new C.Ho(i,g,f,h,e,d,null)},
dLj(d,e,f,g,h,i,j,k,l){var x,w,v,u=null,t=B.a5(e,A.bi,y.w).w,s=y.p,r=B.a([B.co(u,B.p(u,A.iF,A.h,u,u,new B.q(A.z.j(0.4),u,B.a3(A.f.j(0.25),1),u,u,u,A.ac),u,48,u,u,u,u,u,48),A.E,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.deP(e),u,u,u,u,u,u,u,u,u,u,!1,A.aE),B.R(B.u(B.a([B.c(f.toUpperCase(),u,u,u,u,u,B.a7(u,u,A.f.j(0.7),u,u,u,u,u,u,u,u,10,u,u,u,u,u,!0,u,2.4,u,u,u,u,u,u),u,u,u),B.c(l.toUpperCase(),u,u,u,u,u,D.aso,u,u,u)],s),A.j,u,A.d,A.e,0,A.i),1)],s)
if(h!=null){x=i?u:h
w=A.z.j(0.25)
v=i?D.cMF:D.bgG
r.push(B.co(u,B.p(u,v,A.h,u,u,new B.q(w,u,u,u,u,u,A.ac),u,44,u,u,u,u,u,44),A.E,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,u,u,u,u,u,u,u,u,!1,A.aE))}else r.push(A.apP)
r=B.F(r,A.j,u,A.d,A.e,0,u,u)
x=A.f.j(0.15)
w=B.o(16)
v=B.a3(A.f.j(0.25),1)
w=B.a([B.p(u,B.ae(g,A.f,u,u,u,28),A.h,u,u,new B.q(x,u,v,w,u,u,A.k),u,56,u,u,u,u,u,56),A.y,B.c(k,u,u,u,u,u,A.pk,A.H,u,u)],s)
if(j.length!==0)A.c.v(w,B.a([A.ad,B.c(j,u,u,u,u,u,B.a7(u,u,A.f.j(0.85),u,u,u,u,u,u,u,u,14,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),A.H,u,u)],s))
if(d!=null)A.c.v(w,B.a([A.aF,new B.b9(A.tb,d,u)],s))
return B.p(u,B.u(B.a([new B.y(new B.M(16,t.r.b+12,16,8),r,u),new B.y(D.Z2,B.u(w,A.j,u,A.d,A.e,0,A.i),u)],s),A.j,u,A.d,A.e,0,A.i),A.h,u,u,D.aEt,u,u,u,u,u,u,u,u)},
e5C(d){return new C.Hw(d,null)},
e5F(d){return new C.HE(d,null)},
Ho:function Ho(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aOG:function aOG(d){var _=this
_.e=_.d=null
_.f=!0
_.r=!1
_.w="todos"
_.x=""
_.y=d
_.c=_.a=null},
cKm:function cKm(d,e){this.a=d
this.b=e},
cKn:function cKn(d,e){this.a=d
this.b=e},
cKo:function cKo(d,e){this.a=d
this.b=e},
cKJ:function cKJ(d){this.a=d},
cKK:function cKK(){},
cKi:function cKi(d,e){this.a=d
this.b=e},
cKj:function cKj(d,e){this.a=d
this.b=e},
cKk:function cKk(d){this.a=d},
cKl:function cKl(d){this.a=d},
cKA:function cKA(d){this.a=d},
cKz:function cKz(d,e){this.a=d
this.b=e},
cKB:function cKB(d){this.a=d},
cKC:function cKC(){},
cKD:function cKD(d){this.a=d},
cKE:function cKE(){},
cKF:function cKF(){},
cKG:function cKG(){},
cKI:function cKI(d,e){this.a=d
this.b=e},
cKH:function cKH(d,e){this.a=d
this.b=e},
cKp:function cKp(){},
cKq:function cKq(){},
cKr:function cKr(d,e){this.a=d
this.b=e},
cKt:function cKt(d){this.a=d},
cKs:function cKs(d){this.a=d},
cKg:function cKg(d,e){this.a=d
this.b=e},
cKf:function cKf(d,e){this.a=d
this.b=e},
cKd:function cKd(d){this.a=d},
cKe:function cKe(d){this.a=d},
cKc:function cKc(){},
cKv:function cKv(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cKw:function cKw(d,e,f){this.a=d
this.b=e
this.c=f},
cKx:function cKx(d,e,f){this.a=d
this.b=e
this.c=f},
cKy:function cKy(d,e){this.a=d
this.b=e},
cKu:function cKu(){},
cKh:function cKh(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
OE:function OE(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
abT:function abT(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
bRW:function bRW(){},
bRT:function bRT(d){this.a=d},
bRU:function bRU(d,e){this.a=d
this.b=e},
bRV:function bRV(d){this.a=d},
bRY:function bRY(d){this.a=d},
bRZ:function bRZ(d){this.a=d},
bS_:function bS_(d,e,f){this.a=d
this.b=e
this.c=f},
bRX:function bRX(){},
deP:function deP(d){this.a=d},
Hw:function Hw(d,e){this.c=d
this.a=e},
aOX:function aOX(d){var _=this
_.d=null
_.e=""
_.f=d
_.c=_.a=null},
cWA:function cWA(d,e){this.a=d
this.b=e},
cWB:function cWB(d){this.a=d},
cWH:function cWH(d){this.a=d},
cWI:function cWI(d){this.a=d},
cWG:function cWG(d,e){this.a=d
this.b=e},
cWE:function cWE(d,e){this.a=d
this.b=e},
cWD:function cWD(d,e){this.a=d
this.b=e},
cWF:function cWF(d,e,f){this.a=d
this.b=e
this.c=f},
cWC:function cWC(d,e,f){this.a=d
this.b=e
this.c=f},
NC:function NC(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aOW:function aOW(){var _=this
_.d=null
_.e=!0
_.f=null
_.r=!1
_.c=_.a=_.w=null},
cWt:function cWt(d,e){this.a=d
this.b=e},
cWu:function cWu(d){this.a=d},
cWq:function cWq(d){this.a=d},
cWr:function cWr(d,e){this.a=d
this.b=e},
cWs:function cWs(d){this.a=d},
cWz:function cWz(d){this.a=d},
cWv:function cWv(d){this.a=d},
cWw:function cWw(d){this.a=d},
cWx:function cWx(d,e,f){this.a=d
this.b=e
this.c=f},
cWy:function cWy(d){this.a=d},
cWp:function cWp(d,e){this.a=d
this.b=e},
cWo:function cWo(d){this.a=d},
cWn:function cWn(d,e){this.a=d
this.b=e},
OC:function OC(d,e,f){this.c=d
this.d=e
this.a=f},
abQ:function abQ(){var _=this
_.d=$
_.e=!1
_.c=_.a=_.f=null},
bRd:function bRd(d){this.a=d},
bRe:function bRe(d,e){this.a=d
this.b=e},
bRf:function bRf(d){this.a=d},
bRb:function bRb(d){this.a=d},
bRc:function bRc(d){this.a=d},
bRa:function bRa(d,e,f){this.a=d
this.b=e
this.c=f},
bR9:function bR9(d,e,f){this.a=d
this.b=e
this.c=f},
bR_:function bR_(){},
bR0:function bR0(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bR1:function bR1(){},
bR2:function bR2(d,e,f){this.a=d
this.b=e
this.c=f},
bQZ:function bQZ(d,e){this.a=d
this.b=e},
bR3:function bR3(d,e,f){this.a=d
this.b=e
this.c=f},
bQY:function bQY(d,e,f){this.a=d
this.b=e
this.c=f},
bR4:function bR4(){},
bR5:function bR5(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bR6:function bR6(){},
bR7:function bR7(){},
bR8:function bR8(){},
bRg:function bRg(d){this.a=d},
bRh:function bRh(d){this.a=d},
HE:function HE(d,e){this.c=d
this.a=e},
aPd:function aPd(){var _=this
_.d=null
_.e=""
_.c=_.a=null},
d56:function d56(d,e){this.a=d
this.b=e},
d57:function d57(d){this.a=d},
d5a:function d5a(d){this.a=d},
d5b:function d5b(d){this.a=d},
d5c:function d5c(d){this.a=d},
d59:function d59(d,e){this.a=d
this.b=e},
d58:function d58(d,e){this.a=d
this.b=e},
d55:function d55(d,e){this.a=d
this.b=e},
OZ:function OZ(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aFW:function aFW(){var _=this
_.d=null
_.e=""
_.c=_.a=null},
c_M:function c_M(d,e){this.a=d
this.b=e},
c_N:function c_N(d){this.a=d},
c_P:function c_P(d){this.a=d},
c_Q:function c_Q(d){this.a=d},
c_R:function c_R(d){this.a=d},
c_O:function c_O(d,e){this.a=d
this.b=e},
abc:function abc(d,e,f){this.c=d
this.d=e
this.a=f},
aCC:function aCC(){var _=this
_.e=_.d=!1
_.c=_.a=null},
bOO:function bOO(d,e){this.a=d
this.b=e},
bOM:function bOM(d){this.a=d},
bON:function bON(d){this.a=d},
bOK:function bOK(d){this.a=d},
bOP:function bOP(d){this.a=d},
bOL:function bOL(d){this.a=d}},D,F,E,G,H,I
J=c[1]
B=c[0]
A=c[2]
C=a.updateHolder(c[10],C)
D=c[54]
F=c[52]
E=c[55]
G=c[25]
H=c[50]
I=c[56]
C.FL.prototype={
gqW(){var x=this.f
if(!(x.length!==0)){x=this.e
x=x.length===0?"":A.c.gP(x)}return x},
gvq(){var x=this.w
if(!(x.length!==0)){x=this.e
x=x.length>1?x[1]:""}return x}}
C.up.prototype={}
C.a4l.prototype={}
C.t9.prototype={}
C.Ev.prototype={}
C.Dd.prototype={}
C.De.prototype={}
C.Ho.prototype={
M(){return new C.aOG(B.aw(y.N))}}
C.aOG.prototype={
guw(){var x,w=this.d
w=w==null?null:w.a
if(w==null){w=this.a
x=w.e
w=x.length!==0?x:w.c}return w},
a0(){this.a4()
this.Gs(!1)},
Gs(d){return this.baT(d)},
baT(d){var x=0,w=B.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$Gs=B.f(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:s.l(new C.cKm(s,d))
u=4
p=s.a
o=p.c
n=p.d
m=p.e
l=p.f
k=p.r
x=7
return B.b(C.Qh(p.w,d,k,m,n,l,o),$async$Gs)
case 7:j=f
r=j
if(s.c==null){x=1
break}s.l(new C.cKn(s,r))
u=2
x=6
break
case 4:u=3
h=t.pop()
q=B.W(h)
if(s.c==null){x=1
break}s.l(new C.cKo(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return B.i(v,w)
case 2:return B.h(t.at(-1),w)}})
return B.j($async$Gs,w)},
biS(d){var x,w,v=A.b.u(this.x).toLowerCase()
if(v.length===0)return!0
x=!0
if(!A.b.k(d.b.toLowerCase(),v))if(!A.b.k(d.c.toLowerCase(),v)){w=d.d
if(!A.b.k(w.toLowerCase(),v))if(!A.b.k(d.gqW().toLowerCase(),v)){x=d.r
x=x.length!==0?x:w
x=A.b.k(x.toLowerCase(),v)}}return x},
gbKu(){var x,w,v,u,t,s=this.d,r=s==null?null:s.b
if(r==null)r=D.NF
s=B.a([],y.a)
for(x=r.length,w=0;w<r.length;r.length===x||(0,B.J)(r),++w){v=r[w]
u=this.w
if(u==="todos"||u==="favoritos"||v.c===u){u=v.d
t=B.T(u).i("S<1>")
u=B.B(new B.S(u,new C.cKJ(this),t),t.i("G.E"))
s.push(new C.up(v.a,v.b,v.c,u))}}x=y.M
s=B.B(new B.S(s,new C.cKK(),x),x.i("G.E"))
return s},
gbIv(){var x,w,v,u,t,s=B.C(y.N,y.r),r=this.d
r=r==null?null:r.b
if(r==null)r=D.NF
x=r.length
w=0
for(;w<r.length;r.length===x||(0,B.J)(r),++w){v=r[w]
u=v.c
t=s.h(0,u)
if(t==null)t=0
s.m(0,u,t+v.d.length)}return s},
LM(d,e){return this.b5P(d,e)},
b5P(d,e){var x=0,w=B.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$LM=B.f(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:n=$.bb()
m=n.b
m===$&&B.d()
p=m.gaN().e.a
p=(p==null?null:p.r)==null
if(p){s.c.X(y.q).f.aA(B.bU(null,null,null,null,null,A.r,null,B.c("Fa\xe7a login para favoritar",null,null,null,null,null,null,null,null,null),null,A.a2,null,null,null,null,null,null,null,null,null,null))
x=1
break}m=m.gaN().e.a
r=(m==null?null:m.r).a
m=e.a
q=B.bm(m,null)
u=4
p=s.y.k(0,m)
n=n.b
x=p?7:9
break
case 7:n=n.a6("jurisprudencia_favoritos").hc(0).ah("user_id",r)
p=q
x=10
return B.b(n.ah("corpus_item_id",p==null?m:p),$async$LM)
case 10:s.l(new C.cKi(s,e))
x=8
break
case 9:n=n.a6("jurisprudencia_favoritos")
m=s.a
p=m.c
m=m.d
m=B.jS(m,0,m.length,A.aS,!1)
x=11
return B.b(n.ew(0,B.Z(["user_id",r,"corpus_item_id",q,"categoria",d.b,"titulo",e.b,"conteudo",e.d,"url_origem",e.z,"slug_local",p,"numero_artigo",A.b.u(B.a8(m,"Art.",""))],y.N,y.X)),$async$LM)
case 11:s.l(new C.cKj(s,e))
n=s.c
if(n!=null)n.X(y.q).f.aA(B.bU(null,null,null,null,null,A.r,null,B.c("Adicionado aos favoritos",null,null,null,null,null,null,null,null,null),null,A.a2,null,null,null,null,null,null,null,null,null,null))
case 8:u=2
x=6
break
case 4:u=3
l=t.pop()
n=s.c
if(n!=null)n.X(y.q).f.aA(B.bU(null,null,null,null,null,A.r,null,B.c("N\xe3o foi poss\xedvel favoritar agora",null,null,null,null,null,null,null,null,null),null,A.a2,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return B.i(v,w)
case 2:return B.h(t.at(-1),w)}})
return B.j($async$LM,w)},
B(d){var x=null,w=B.a5(d,A.X,y.w).w.a.a>=1024?56:16,v=this.b9W()
return B.bO(x,A.P,B.u(B.a([v,B.R(this.f?D.aLv:B.bw(!0,x,B.a([B.aT(new B.b9(A.pE,this.bdL(),x),x,x,x)],y.p),x,x,new B.M(w,16,w,96),x,x,A.C,!1),1)],y.p),A.j,x,A.d,A.e,0,A.i),x,x,x,x)},
b9W(){var x,w,v,u,t,s=this,r=null,q=s.c
q.toString
q=B.a5(q,A.bi,y.w).w
x=B.aL(!1,A.B,!0,r,B.ar(!1,r,!0,A.Ql,A.ap,!0,r,r,r,r,r,r,r,r,r,r,r,new C.cKk(s),r,r,r,r,r,r,r),A.h,A.v,0,r,r,A.ap,r,r,A.N)
w=C.dOl(s.guw())
v=s.a.d
v=B.jS(v,0,v.length,A.aS,!1)
u=y.p
v=B.R(B.u(B.a([D.dST,B.c(w+", Art. "+A.b.u(B.a8(v,"Art.","")),r,1,A.u,r,r,A.bs,r,r,r)],u),A.j,r,A.ah,A.e,0,A.i),1)
w=s.r
t=w?r:new C.cKl(s)
return B.p(r,new B.b9(A.h4,B.F(B.a([A.du,x,v,B.aS(r,r,r,r,w?D.djy:D.be7,r,r,t,r,r,r,"Atualizar cache",r),A.O],u),A.j,r,A.d,A.e,0,r,r),r),A.h,r,r,D.aEQ,r,r,r,r,new B.M(0,q.r.b,0,0),r,r,r)},
bdL(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h="Art.",g="Buscar ac\xf3rd\xe3os sobre este artigo"
if(j.e!=null)return j.bbm()
x=j.d
if(x==null)return A.bg
if(x.d){w=B.o(16)
v=B.a3(A.j9,1)
u=j.guw()
t=j.a.d
t=B.jS(t,0,t.length,A.aS,!1)
s=y.p
t=B.F(B.a([D.bc_,A.O,B.R(B.c(u+", Art. "+A.b.u(B.a8(t,h,"")),i,i,i,i,i,A.h_,i,i,i),1)],s),A.j,i,A.d,A.e,0,i,i)
u=j.guw()
r=j.a.d
r=B.jS(r,0,r.length,A.aS,!1)
u=j.Mu("STF",g,C.aTm("stf",u,A.b.u(B.a8(r,h,""))),A.aP)
r=j.guw()
q=j.a.d
q=B.jS(q,0,q.length,A.aS,!1)
return B.p(i,B.u(B.a([t,A.y,D.dRA,A.ar,u,A.a1,j.Mu("STJ",g,C.aTm("stj",r,A.b.u(B.a8(q,h,""))),A.am)],s),A.n,i,A.d,A.e,0,A.i),A.h,i,i,new B.q(A.v,i,v,w,i,i,A.k),i,i,i,i,A.au,i,i,i)}p=j.gbKu()
o=j.gbIv()
w=x.c
v=""+w
u=B.bs(i,i,i,i,i,i,i,i,i,A.ep,v+" ")
t=y.p
u=B.a([B.F(B.a([D.bdT,A.aR,B.eA(B.bs(B.a([u,B.bs(i,i,i,i,i,i,i,i,i,A.bN,w===1?"resultado":"resultados")],y.R),i,i,i,i,i,i,i,i,i,i),i,i,i,i,i),A.br,D.bfi,A.bM,B.c(""+j.y.a,i,i,i,i,i,A.bs,i,i,i)],t),A.j,i,A.d,A.e,0,i,i),A.y],t)
if(o.a!==0||j.y.a!==0){w=B.o(999)
s=B.a3(D.oc,1)
v=B.a([j.aEg("todos","Todos \xb7 "+v)],t)
for(r=new B.bt(o,B.H(o).i("bt<1,2>")).gR(0);r.t();){n=r.d
q=n.a
v.push(j.aEh(q,q+" \xb7 "+n.b,q))}v.push(j.aEg("favoritos","\u2665 "+j.y.a))
A.c.v(u,B.a([B.dI(B.p(i,B.F(v,A.j,i,A.d,A.e,0,i,i),A.h,i,i,new B.q(A.v,i,s,w,i,i,A.k),i,i,i,i,A.ed,i,i,i),i,A.E,i,i,i,i,!1,A.I),A.y],t))}w=B.a7(i,i,A.f.j(0.45),i,i,i,i,i,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i)
u.push(B.cL(i,A.t,!1,i,!0,A.r,i,B.cP(),i,i,i,i,i,i,2,B.e7(i,new B.c1(4,B.o(999),D.Al),i,A.om,i,i,i,i,!0,new B.c1(4,B.o(999),D.Al),i,i,i,i,i,A.v,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,w,"Buscar por ementa, processo\u2026",i,i,i,i,i,i,i,i,i,i,!0,!0,!1,i,D.a0A,i,i,i,i,i,i,i,i,i,i,i,i,i),A.E,!0,i,i,!0,i,!1,i,A.aJ,i,i,i,i,i,i,i,i,i,1,i,i,!1,"\u2022",i,new C.cKA(j),i,i,i,!1,i,i,!1,i,!0,i,A.au,i,i,i,i,i,i,i,i,i,i,i,A.ih,!0,A.af,i,A.aW,i,i,i,i))
u.push(A.aF)
if(p.length===0){w=B.ae(A.c5,A.a_.j(0.45),i,i,i,40)
u.push(new B.y(A.Y_,B.u(B.a([w,A.y,B.c(j.w==="favoritos"?"Nenhum favorito ainda.":"Nenhuma jurisprud\xeancia encontrada para este artigo.",i,i,i,i,i,A.rC,A.H,i,i)],t),A.j,i,A.d,A.e,0,A.i),i))}else for(w=j.bxZ(p),v=w.length,s=B.T(p).i("S<1>"),m=0;m<w.length;w.length===v||(0,B.J)(w),++m){l=w[m]
r=B.a([new B.aW(A.I,A.d,A.e,A.j,i,A.i,i,0,B.a([C.dwc(l),A.ai,D.Zr,A.ai,B.c(""+new B.S(p,new C.cKB(l),s).cL(0,0,new C.cKC())+" itens",i,i,i,i,i,A.da,i,i,i)],t),i),A.a1],t)
for(q=A.c.gR(p),k=new B.j7(q,new C.cKD(l));k.t();)A.c.v(r,B.a([j.bbl(q.gC(0)),A.M],t))
r.push(A.ar)
A.c.v(u,r)}return B.u(u,A.n,i,A.d,A.e,0,A.i)},
bxZ(d){var x=new B.a2(d,new C.cKE(),B.T(d).i("a2<1,e>")).dA(0),w=B.B(x,B.H(x).c)
A.c.bF(w,new C.cKF())
return w},
aEh(d,e,f){var x,w,v,u=null,t=this.w===d,s=f!=null
if(s)x=f==="STF"?A.aP:A.am
else x=A.bP
w=t?x:A.F
v=B.o(999)
if(t)s=s?A.f:A.z
else s=A.a_
return B.co(u,B.p(A.w,B.c(e,u,u,u,u,u,B.a7(u,u,s,u,u,u,u,u,u,u,u,13,u,u,A.W,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),A.h,u,u,new B.q(w,u,u,v,u,u,A.k),u,36,u,u,A.qj,u,u,u),A.E,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.cKI(this,d),u,u,u,u,u,u,u,u,u,u,!1,A.aE)},
aEg(d,e){return this.aEh(d,e,null)},
bbl(d){var x,w,v,u,t=null,s=d.d,r=new B.a2(s,new C.cKp(),B.T(s).i("a2<1,e>")).bG(0,new C.cKq()),q=B.jl(r,4,r.$ti.i("G.E")).a5(0," \xb7 ")
r=B.o(16)
x=B.a3(A.j9,1)
w=y.p
v=B.a([B.c(d.b,t,1,A.u,t,t,A.mm,t,t,t)],w)
if(q.length!==0)A.c.v(v,B.a([A.aM,B.c(q,t,1,A.u,t,t,A.bs,t,t,t)],w))
v=B.R(B.u(v,A.n,t,A.d,A.e,0,A.i),1)
u=B.o(999)
return B.co(t,B.p(t,B.F(B.a([v,A.ai,B.p(A.w,B.c(""+s.length,t,t,t,t,t,D.dyn,t,t,t),A.h,t,A.TN,new B.q(A.bP,t,t,u,t,t,A.k),t,24,t,t,E.Zc,t,t,t),A.bM,E.CY],w),A.j,t,A.d,A.e,0,t,t),A.h,t,t,new B.q(A.v,t,x,r,t,t,A.k),t,t,t,t,A.bA,t,t,t),A.E,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new C.cKr(this,d),t,t,t,t,t,t,t,t,t,t,!1,A.aE)},
Mu(d,e,f,g){var x=null,w=g.j(0.16),v=B.o(12),u=B.a3(g.j(0.45),1),t=y.p
return B.co(x,B.p(x,B.F(B.a([B.R(B.u(B.a([B.c(d,x,x,x,x,x,B.a7(x,x,g,x,x,x,x,x,x,x,x,16,x,x,A.K,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),B.c(e,x,x,x,x,x,B.a7(x,x,g.j(0.85),x,x,x,x,x,x,x,x,12,x,x,x,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],t),A.n,x,A.d,A.e,0,A.i),1),B.ae(A.fO,g,x,x,x,18)],t),A.j,x,A.d,A.e,0,x,x),A.h,x,x,new B.q(w,x,u,v,x,x,A.k),x,x,x,x,A.ae,x,x,x),A.E,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cKt(f),x,x,x,x,x,x,x,x,x,x,!1,A.aE)},
bbm(){var x,w,v,u,t=this,s=null,r="Art.",q=A.mK.j(0.45),p=B.o(16),o=B.a3(A.aq.j(0.35),1),n=t.guw(),m=t.a.d
m=B.jS(m,0,m.length,A.aS,!1)
x=y.p
m=B.F(B.a([D.bgy,A.O,B.R(B.c(n+", Art. "+A.b.u(B.a8(m,r,"")),s,s,s,s,s,A.h_,s,s,s),1),B.eQ(D.baw,s,A.RY,new C.cKs(t),s)],x),A.j,s,A.d,A.e,0,s,s)
n=t.guw()
w=t.a.d
w=B.jS(w,0,w.length,A.aS,!1)
n=t.Mu("STF","Pesquisar ac\xf3rd\xe3os no STF",C.aTm("stf",n,A.b.u(B.a8(w,r,""))),A.aP)
w=t.guw()
v=t.a.d
v=B.jS(v,0,v.length,A.aS,!1)
w=t.Mu("STJ","Pesquisar ac\xf3rd\xe3os no STJ",C.aTm("stj",w,A.b.u(B.a8(v,r,""))),A.am)
v=t.guw()
u=t.a.d
u=B.jS(u,0,u.length,A.aS,!1)
return B.p(s,B.u(B.a([m,A.y,D.dK8,A.ar,n,A.a1,w,A.a1,t.Mu("Jusbrasil","Pesquisa unificada em todos os tribunais",C.aTm("jusbrasil",v,A.b.u(B.a8(u,r,""))),A.a_)],x),A.n,s,A.d,A.e,0,A.i),A.h,s,s,new B.q(q,s,o,p,s,s,A.k),s,s,s,s,A.au,s,s,s)},
b3e(d){var x=this.c
x.toString
B.d0(A.P,null,new C.cKg(this,d),null,x,!0,!0,!0,A.d3,null,!1,!1,y.H)},
bbo(d,e,f){var x,w,v,u=this,t=null,s=u.y.k(0,e.a),r=B.o(16),q=B.a3(A.j9,1),p=y.p,o=B.a([],p),n=e.b
if(n.length!==0)o.push(B.c(n,t,t,t,t,t,D.dBP,t,t,t))
n=e.x
if(n.length!==0){x=A.am.j(0.15)
w=B.o(999)
v=B.a3(A.am.j(0.35),1)
o.push(B.p(t,B.c(n.toUpperCase(),t,t,t,t,t,D.dos,t,t,t),A.h,t,t,new B.q(x,t,v,w,t,t,A.k),t,t,t,t,A.Kg,t,t,t))}o=B.a([B.ck(A.aB,o,A.aL,t,6,8)],p)
n=e.c
if(n.length!==0)A.c.v(o,B.a([A.ad,B.c(n,t,t,t,t,t,A.hg,t,t,t)],p))
o=B.R(B.u(o,A.n,t,A.d,A.e,0,A.i),1)
n=s?"Remover favorito":"Favoritar"
x=s?A.cH:A.ch
o=B.a([B.F(B.a([o,B.aS(t,t,t,t,B.ae(x,s?A.cw:A.a_,t,t,t,t),t,t,new C.cKv(u,d,e,f),t,t,t,n,t)],p),A.n,t,A.d,A.e,0,t,t)],p)
if(e.gvq().length!==0)A.c.v(o,B.a([A.at,B.c(e.gvq(),t,t,t,t,t,B.a7(t,t,A.f.j(0.85),t,t,t,t,t,t,t,t,14,t,t,t,t,1.55,!0,t,t,t,t,t,t,t,t),t,t,t)],p))
o.push(A.y)
p=B.a([],p)
if(e.gqW().length!==0)p.push(B.R(u.asB("Ver tese",A.c5,A.bP,A.z,new C.cKw(u,d,e)),1))
if(e.gqW().length!==0){n=e.r
n=(n.length!==0?n:e.d).length!==0}else n=!1
if(n)p.push(A.O)
n=e.r
if((n.length!==0?n:e.d).length!==0)p.push(B.R(u.asB("Ver ementa",A.bT,D.oc,A.f,new C.cKx(u,d,e)),1))
p.push(A.O)
p.push(B.R(u.asC("Copiar",A.kG,A.F,A.f,new C.cKy(u,e),!0),1))
o.push(B.F(p,A.j,t,A.d,A.e,0,t,t))
return B.p(t,B.u(o,A.n,t,A.d,A.e,0,A.i),A.h,t,t,new B.q(A.v,t,q,r,t,t,A.k),t,t,t,t,A.ae,t,t,t)},
asC(d,e,f,g,h,i){var x=null,w=B.o(999),v=i?B.a3(D.wM,1):x
return B.co(x,B.p(A.w,B.F(B.a([B.ae(e,g,x,x,x,16),A.aR,new B.bK(1,A.ak,B.c(d,x,1,A.u,x,x,B.a7(x,x,g,x,x,x,x,x,x,x,x,13,x,x,A.W,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),x)],y.p),A.j,x,A.d,A.G,0,x,x),A.h,x,x,new B.q(f,x,v,w,x,x,A.k),x,44,x,x,x,x,x,x),A.E,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,h,x,x,x,x,x,x,x,x,x,x,!1,A.aE)},
asB(d,e,f,g,h){return this.asC(d,e,f,g,h,!1)},
azH(d,e,f){var x=this.c
x.toString
B.d0(A.P,null,new C.cKh(this,d,e,f),null,x,!0,!0,!0,A.d3,null,!1,!1,y.H)}}
C.OE.prototype={
M(){return new C.abT()}}
C.abT.prototype={
gOU(){var x=this.a,w=x.e
return(w==="tese"||w==="ambos")&&x.d.gqW().length!==0},
gOT(){var x,w=this.a,v=w.e
if(!(v==="ementa"||v==="ambos"))return!1
w=w.d
x=w.r
x=x.length!==0?x:w.d
if(x.length===0)return!1
w=new C.bRW()
return!J.x(w.$1(x),w.$1(this.a.d.gqW()))},
gZx(){var x=this.a.e
if(x==="tese")x="Tese"
else x=x==="ementa"?"Ementa":"Inteiro teor"
return x},
Yi(){var x=0,w=B.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$Yi=B.f(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:s.l(new C.bRT(s))
u=4
o=$.bb().b
o===$&&B.d()
o=o.ax
o===$&&B.d()
n=y.N
r=B.C(n,n)
J.bq(r,"titulo",s.a.d.b)
J.bq(r,"categoria",s.a.c.b)
J.bq(r,"tribunal",s.a.c.c)
J.bq(r,"numero_processo",s.a.d.c)
J.bq(r,"situacao",s.a.d.x)
if(s.gOU())J.bq(r,"tese",s.a.d.gqW())
if(s.gOT()){n=s.a.d
m=n.r
n=m.length!==0?m:n.d
J.bq(r,"ementa",n)}J.bq(r,"descricao",s.a.d.gvq())
J.bq(r,"lei",s.a.f)
J.bq(r,"artigo","Art. "+s.a.r)
x=7
return B.b(o.qK("jurisprudencia-explicar",r).aS(0,A.lJ),$async$Yi)
case 7:q=e
p=C.aSY(q.a)
if(C.qd(J.w(p,"error")).length!==0){r=B.aN(C.qd(J.w(p,"error")))
throw B.t(r)}if(s.c==null){x=1
break}s.l(new C.bRU(s,p))
u=2
x=6
break
case 4:u=3
k=t.pop()
if(s.c==null){x=1
break}s.l(new C.bRV(s))
s.c.X(y.q).f.aA(B.bU(null,null,null,null,null,A.r,null,B.c("Falha ao gerar explica\xe7\xe3o",null,null,null,null,null,null,null,null,null),null,A.a2,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return B.i(v,w)
case 2:return B.h(t.at(-1),w)}})
return B.j($async$Yi,w)},
WF(){var x=0,w=B.k(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m,l
var $async$WF=B.f(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
p=t.a
o=p.d.b
o=o.length===0?t.gZx():o+", "+t.gZx()
s=B.a([new B.P("Lei",p.f+", Art. "+p.r)],y.L)
p=t.a.d.c
if(p.length!==0)J.bl(s,new B.P("Processo",p))
if(t.a.d.gvq().length!==0)J.bl(s,new B.P("Descri\xe7\xe3o",t.a.d.gvq()))
if(t.gOU())J.bl(s,new B.P("Tese",t.a.d.gqW()))
if(t.gOT()){p=t.a.d
n=p.r
p=n.length!==0?n:p.d
J.bl(s,new B.P("Ementa",p))}p=t.a.d.z
if(p.length!==0)J.bl(s,new B.P("Fonte",p))
r=C.emk(s,o)
s=t.a
p=s.f
s=s.r
o=B.Q('[\\\\/:*?"<>|]',!0,!1,!1,!1)
s=B.a8("Jurisprud\xeancia - "+p+" - Art. "+s+".pdf",o," ")
p=B.Q("\\s+",!0,!1,!1,!1)
q=B.a8(s,p," ")
s=$.xH()
p=B.a([B.bK8(r,"application/pdf",q)],y.S)
o=B.a([q],y.s)
n=t.a
x=6
return B.b(s.ii(0,B.zh(o,p,null,"Jurisprud\xeancia, "+n.f+", Art. "+n.r)),$async$WF)
case 6:v=1
x=5
break
case 3:v=2
l=u.pop()
s=t.c
if(s!=null)s.X(y.q).f.aA(B.bU(null,null,null,null,null,A.r,null,B.c("Falha ao gerar PDF",null,null,null,null,null,null,null,null,null),null,A.a2,null,null,null,null,null,null,null,null,null,null))
x=5
break
case 2:x=1
break
case 5:return B.i(null,w)
case 1:return B.h(u.at(-1),w)}})
return B.j($async$WF,w)},
B(d){var x,w,v,u,t,s=this,r=null,q=s.a.d,p=B.a5(d,A.X,y.w).w,o=C.dwc(s.a.c.c),n=B.o(6),m=y.p
n=B.a([o,B.p(r,B.c(s.a.c.b,r,r,r,r,r,A.zO,r,r,r),A.h,r,r,new B.q(A.v,r,r,n,r,r,A.k),r,r,r,r,A.h8,r,r,r)],m)
o=q.x
if(o.length!==0){x=A.am.j(0.15)
w=B.o(999)
v=B.a3(A.am.j(0.35),1)
n.push(B.p(r,B.c(o.toUpperCase(),r,r,r,r,r,D.dvS,r,r,r),A.h,r,r,new B.q(x,r,v,w,r,r,A.k),r,r,r,r,A.Kg,r,r,r))}o=B.ck(A.aB,n,A.aL,r,6,6)
n=q.b
o=B.a([o,A.a1,B.c(n.length===0?s.gZx():n+", "+s.gZx(),r,r,r,r,r,D.as8,r,r,r)],m)
if(q.gvq().length!==0)A.c.v(o,B.a([A.at,B.c(q.gvq(),r,r,r,r,r,B.a7(r,r,A.f.j(0.8),r,r,r,r,r,r,r,r,14,r,r,r,r,1.5,!0,r,r,r,r,r,r,r,r),r,r,r)],m))
n=q.c
if(n.length!==0)A.c.v(o,B.a([A.at,B.c(n,r,r,r,r,r,A.hg,r,r,r)],m))
o=B.F(B.a([B.R(B.u(o,A.n,r,A.d,A.e,0,A.i),1),B.aS(r,r,r,r,A.eN,r,r,new C.bRY(d),r,r,r,"Fechar",r)],m),A.n,r,A.d,A.e,0,r,r)
n=B.a([],m)
if(s.gOU()){x=s.aDN("Tese")
w=B.o(12)
v=B.a3(A.j9,1)
A.c.v(n,B.a([x,B.p(r,B.c(q.gqW(),r,r,r,r,r,B.a7(r,r,A.f.j(0.9),r,r,r,r,r,r,r,r,15,r,r,r,r,1.65,!0,r,r,r,r,r,r,r,r),r,r,r),A.h,r,r,new B.q(A.v,r,v,w,r,r,A.k),r,r,r,r,A.ae,r,r,r),A.cU],m))}if(s.gOT()){x=s.aDN("Ementa")
w=q.r
w=w.length!==0?w:q.d
A.c.v(n,B.a([x,B.c(w,r,r,r,r,r,B.a7(r,r,A.f.j(0.9),r,r,r,r,r,r,r,r,15,r,r,r,r,1.65,!0,r,r,r,r,r,r,r,r),r,r,r),A.cU],m))}if(!s.gOU()&&!s.gOT())n.push(D.cNF)
if(s.e||s.d!=null){x=B.F(B.a([D.bbn,A.aR,D.dTi,A.ai,B.R(B.Bm(A.aq.j(0.35),r,r),1)],m),A.j,r,A.d,A.e,0,r,r)
w=A.aq.j(0.06)
v=B.o(12)
u=B.a3(A.aq.j(0.35),1)
if(s.e&&s.d==null)t=D.ddy
else{t=s.d
if(t==null)t=""
t=B.c(t,r,r,r,r,r,B.a7(r,r,A.f.j(0.9),r,r,r,r,r,r,r,r,14,r,r,r,r,1.6,!0,r,r,r,r,r,r,r,r),r,r,r)}A.c.v(n,B.a([x,A.a1,B.p(r,t,A.h,r,r,new B.q(w,r,u,v,r,r,A.k),r,r,r,r,A.ae,r,r,r)],m))}n=B.R(B.bw(!0,r,n,r,r,D.b0q,r,r,A.C,!1),1)
x=B.a([],m)
if(q.z.length!==0)x.push(s.a9l("Abrir no site",A.fO,new C.bRZ(q)))
x.push(s.a9l("Baixar PDF",A.qz,s.gb81()))
x.push(s.aqR("Explicar",A.fv,s.e?r:s.gbi5(),A.mK,A.bj))
x.push(s.a9l("Copiar tudo",A.kG,new C.bS_(s,q,d)))
return new B.a0(r,p.a.b*0.9,B.u(B.a([new B.y(D.YN,o,r),A.ol,n,B.p(r,B.ck(A.aB,x,A.aL,r,8,8),A.h,r,r,D.U0,r,r,r,r,A.b4,r,r,r)],m),A.j,r,A.d,A.e,0,A.i),r)},
aDN(d){var x=null
return new B.y(A.bw,B.F(B.a([B.c(d.toUpperCase(),x,x,x,x,x,D.dqe,x,x,x),A.ai,D.Zr],y.p),A.j,x,A.d,A.e,0,x,x),x)},
aqR(d,e,f,g,h){var x=null,w=h==null,v=w?A.F:h,u=B.o(10)
w=w?B.a3(D.wM,1):x
return B.co(x,B.p(A.w,B.F(B.a([B.ae(e,g,x,x,x,16),A.aR,B.c(d,x,x,x,x,x,B.a7(x,x,g,x,x,x,x,x,x,x,x,13.5,x,x,A.W,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],y.p),A.j,x,A.d,A.G,0,x,x),A.h,x,D.aDw,new B.q(v,x,w,u,x,x,A.k),x,44,x,x,A.qj,x,x,x),A.E,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,x,x,x,x,!1,A.aE)},
a9l(d,e,f){return this.aqR(d,e,f,A.f,null)}}
C.Hw.prototype={
M(){return new C.aOX(B.aw(y.N))}}
C.aOX.prototype={
a0(){this.a4()
this.mX()},
mX(){var x=0,w=B.k(y.H),v=1,u=[],t=this,s,r,q,p,o,n
var $async$mX=B.f(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
t.a.toString
r=$.bb().b
r===$&&B.d()
n=J
x=6
return B.b(C.E6(r.a6("jurisprudencia_prontas").aQ(0,"*").ah("tribunal",t.a.c.toUpperCase()).cr(0,"ramo",!0).cr(0,"assunto",!0).cr(0,"ordem",!0).cr(0,"titulo",!0)),$async$mX)
case 6:r=n.bv(e,C.ekF(),y.k)
r=B.B(r,r.$ti.i("aq.E"))
q=r
s=q
if(t.c!=null)t.l(new C.cWA(t,s))
v=1
x=5
break
case 3:v=2
o=u.pop()
if(t.c!=null)t.l(new C.cWB(t))
x=5
break
case 2:x=1
break
case 5:return B.i(null,w)
case 1:return B.h(u.at(-1),w)}})
return B.j($async$mX,w)},
B(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=B.a5(d,A.X,y.w).w.a.a>=1024?56:16,m=p.a.c.toUpperCase()==="STF"?D.d5T:D.d6e,l=A.b.u(p.e).toLowerCase(),k=p.d
if(k==null)k=D.c3k
k=J.cC(k,new C.cWH(l))
x=B.B(k,k.$ti.i("G.E"))
w=C.efS(x)
k=p.a.c
v=A.f.j(0.95)
u=B.o(999)
t=y.p
k=C.dLj(B.p(o,B.F(B.a([B.ae(A.dL,A.o8.j(0.7),o,o,o,18),B.R(B.cL(o,A.t,!1,o,!0,A.r,o,B.cP(),o,o,o,o,o,o,2,B.e7(o,A.mt,o,D.Y8,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.a7(o,o,A.o8.j(0.5),o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),"Buscar tema ou ramo",o,o,o,o,o,o,o,o,o,o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),A.E,!0,o,o,!0,o,!1,o,A.aJ,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,new C.cWI(p),o,o,o,!1,o,o,!1,o,!0,o,A.au,o,o,o,o,o,o,o,o,o,o,o,D.dt6,!0,A.af,o,A.aW,o,o,o,o),1)],t),A.j,o,A.d,A.e,0,o,o),A.h,o,o,new B.q(v,o,o,u,o,o,A.k),o,o,o,o,A.cf,o,o,o),d,"Cole\xe7\xf5es",A.ds,o,!1,m.b,m.a.toUpperCase(),k.toUpperCase())
if(p.d==null)v=D.cNa
else if(w.length===0){v=B.o(16)
u=B.a3(D.wM,1)
v=B.p(o,B.u(B.a([D.dFo,A.at,B.c("A cole\xe7\xe3o de "+p.a.c.toUpperCase()+" ainda n\xe3o foi importada. Pe\xe7a ao administrador para rodar a importa\xe7\xe3o.",o,o,o,o,o,A.hg,A.H,o,o)],t),A.j,o,A.d,A.e,0,A.i),A.h,o,o,new B.q(o,o,u,v,o,o,A.k),o,o,o,o,A.cm,o,o,o)}else{v=B.a([],t)
for(u=w.length,s=l.length!==0,r=0;r<w.length;w.length===u||(0,B.J)(w),++r){q=w[r]
A.c.v(v,B.a([p.bl7(q.a,q.b,s),A.y],t))}v=B.u(v,A.j,o,A.d,A.e,0,A.i)}return B.bO(o,A.P,B.bw(!0,o,B.a([k,new B.y(new B.M(n,24,n,0),B.aT(new B.b9(A.pE,v,o),o,o,o),o)],t),o,o,D.Ka,o,o,A.C,!1),o,o,o,o)},
bl7(d,e,f){var x,w,v,u=null,t=f||this.f.k(0,d),s=B.o(16),r=B.a3(A.j9,1),q=B.c(d,u,u,u,u,u,A.zB,u,u,u),p=J.O(e),o=p.gD(e),n=p.gD(e)===1?"":"s",m=y.p
n=B.R(B.u(B.a([q,A.aM,B.c(""+o+" tema"+n,u,u,u,u,u,A.ke,u,u,u)],m),A.n,u,A.d,A.e,0,A.i),1)
q=B.a([B.co(u,new B.y(A.hz,B.F(B.a([n,B.ae(t?A.LF:A.qv,A.a_,u,u,u,18)],m),A.j,u,A.d,A.e,0,u,u),u),A.E,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.cWE(this,d),u,u,u,u,u,u,u,u,u,u,!1,A.aE)],m)
if(t){o=B.a([A.ol],m)
for(x=0;x<p.gD(e);++x){n=B.a([],m)
if(p.h(e,x).d.length!==0){w=p.h(e,x)
v=A.am.j(0.85)
n.push(B.c(w.d.toUpperCase(),u,u,u,u,u,new B.n(!0,v,u,u,u,u,10.5,A.D,u,0.8,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),u,u,u))}n.push(B.c(p.h(e,x).e,u,u,u,u,u,A.Gt,u,u,u))
n=B.a([B.co(u,new B.y(A.ec,new B.aW(A.I,A.d,A.e,A.j,u,A.i,u,0,B.a([new B.aP(1,A.Q,B.u(n,A.n,u,A.d,A.e,0,A.i),u),E.CY],m),u),u),A.E,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.cWF(this,e,x),u,u,u,u,u,u,u,u,u,u,!1,A.aE)],m)
if(x<p.gD(e)-1)n.push(D.aXQ)
A.c.v(o,n)}A.c.v(q,o)}return B.p(u,B.u(q,A.j,u,A.d,A.e,0,A.i),A.h,u,u,new B.q(A.v,u,r,s,u,u,A.k),u,u,u,u,u,u,u,u)}}
C.NC.prototype={
M(){return new C.aOW()}}
C.aOW.prototype={
a0(){var x=this
x.a4()
x.d=x.a.e
x.Xk()},
Xk(){var x=0,w=B.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$Xk=B.f(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.d!=null){s.e=!1
s.AD(!1)
x=1
break}u=4
q={}
q.a=null
s.a.toString
p=$.bb().b
p===$&&B.d()
p=p.a6("jurisprudencia_prontas").aQ(0,"*")
o=s.a.d
x=7
return B.b(C.E6(p.ah("slug",B.jS(o,0,o.length,A.aS,!1)).ca(1)),$async$Xk)
case 7:n=e
r=n
if(J.cq(r))q.a=C.dEv(J.eO(r))
if(s.c==null){x=1
break}s.l(new C.cWt(q,s))
if(q.a!=null)s.AD(!1)
u=2
x=6
break
case 4:u=3
l=t.pop()
if(s.c!=null)s.l(new C.cWu(s))
x=6
break
case 3:x=2
break
case 6:case 1:return B.i(v,w)
case 2:return B.h(t.at(-1),w)}})
return B.j($async$Xk,w)},
AD(d){return this.bb1(d)},
bb1(d){var x=0,w=B.k(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$AD=B.f(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=s.d
if(p==null){x=1
break}s.l(new C.cWq(s))
u=4
s.a.toString
x=7
return B.b(s.W6(p,d),$async$AD)
case 7:r=f
if(s.c==null){x=1
break}s.l(new C.cWr(s,r))
u=2
x=6
break
case 4:u=3
o=t.pop()
if(s.c==null){x=1
break}s.l(new C.cWs(s))
x=6
break
case 3:x=2
break
case 6:case 1:return B.i(v,w)
case 2:return B.h(t.at(-1),w)}})
return B.j($async$AD,w)},
W6(d,e){return this.b4y(d,e)},
b4y(a3,a4){var x=0,w=B.k(y.T),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$W6=B.f(function(a5,a6){if(a5===1)return B.h(a6,w)
for(;;)switch(x){case 0:a1=$.bb().b
a1===$&&B.d()
a1=a1.ax
a1===$&&B.d()
u=y.N
a2=C
x=3
return B.b(a1.qK("jurisprudencia-prontas-scrape",B.Z(["pesquisa_id",a3.a,"force",a4],u,y.K)).aS(0,A.lJ),$async$W6)
case 3:t=a2.aSY(a6.a)
a1=B.a([],y.C)
s=y.g.a(t.h(0,"acordaos"))
s=J.ai(s==null?A.dM:s)
r=y.f
q=y.z
while(s.t()){p=s.gC(s)
if(r.b(p)){o=J.cJ(p,u,q)
n=o.h(0,"id")
n=n==null?null:A.b.u(J.a1(n))
if(n==null)n=""
m=o.h(0,"ordem")
if(typeof m=="number")m=A.l.ab(m)
else{m=m==null?null:A.b.u(J.a1(m))
m=B.bm(m==null?"":m,null)
if(m==null)m=0}l=o.h(0,"titulo")
l=l==null?null:A.b.u(J.a1(l))
if(l==null)l=""
k=o.h(0,"orgao")
k=k==null?null:A.b.u(J.a1(k))
if(k==null)k=""
j=o.h(0,"relator")
j=j==null?null:A.b.u(J.a1(j))
if(j==null)j=""
i=o.h(0,"data_julgamento")
i=i==null?null:A.b.u(J.a1(i))
if(i==null)i=""
h=o.h(0,"data_publicacao")
h=h==null?null:A.b.u(J.a1(h))
if(h==null)h=""
g=o.h(0,"ementa")
g=g==null?null:A.b.u(J.a1(g))
if(g==null)g=""
f=o.h(0,"url_inteiro_teor")
f=f==null?null:A.b.u(J.a1(f))
if(f==null)f=""
e=o.h(0,"observacao")
e=e==null?null:A.b.u(J.a1(e))
if(e==null)e=""
d=o.h(0,"url_pdf")
d=d==null?null:A.b.u(J.a1(d))
if(d==null)d=""
a0=o.h(0,"ementa_refinada")
a0=a0==null?null:A.b.u(J.a1(a0))
if(a0==null)a0=""
o=o.h(0,"observacao_refinada")
o=o==null?null:A.b.u(J.a1(o))
a1.push(new C.Ev(n,m,l,k,j,i,h,g,f,e,d,a0,o==null?"":o))}}v=a1
x=1
break
case 1:return B.i(v,w)}})
return B.j($async$W6,w)},
B(d){var x,w,v=this,u=null,t=B.a5(d,A.X,y.w).w.a.a>=1024?56:16,s=v.d,r=v.a.c,q=s==null,p=q?u:s.e
if(p==null)p=""
if(q)x=""
else{x=s.c
w=s.d
x=(x+(w.length!==0?" \xb7 "+w:"")).toUpperCase()}q=q?u:new C.cWz(v)
return B.bO(u,A.P,B.bw(!0,u,B.a([C.dLj(u,d,"Pesquisa Pronta",A.ds,q,v.r,x,p,r.toUpperCase()),new B.y(new B.M(t,24,t,0),B.aT(new B.b9(A.TS,v.bdM(s),u),u,u,u),u)],y.p),u,u,D.Ka,u,u,A.C,!1),u,u,u,u)},
bdM(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null
if(m.e)return D.cMY
if(d==null){x=B.o(16)
return B.p(l,D.aU0,A.h,l,l,new B.q(l,l,B.a3(D.wM,1),x,l,l,A.k),l,l,l,l,A.cm,l,l,l)}w=m.f
x=d.c
v=d.d
u=y.p
v=B.a([D.bbS,A.aR,B.R(B.c(x+(v.length!==0?" \xb7 "+v:""),l,l,l,l,l,A.ke,l,l,l),1)],u)
x=w!=null
if(x){t=J.O(w)
s=t.gD(w)
t=t.gD(w)===1?"":"S"
v.push(B.c(""+s+" AC\xd3RD\xc3O"+t,l,l,l,l,l,D.R0,l,l,l))}v=B.a([B.F(v,A.j,l,A.d,A.e,0,l,l),A.ar],u)
if(x)x=m.r&&J.bJ(w)
else x=!0
if(x)v.push(new B.y(A.qh,B.F(B.a([D.Qn,A.ai,B.c("Buscando ac\xf3rd\xe3os no "+m.a.c.toUpperCase()+"\u2026",l,l,l,l,l,A.lf,l,l,l)],u),A.j,l,A.ah,A.e,0,l,l),l))
else if(m.w!=null){x=A.cw.j(0.1)
t=B.o(16)
s=B.a3(A.cw.j(0.4),1)
r=m.w
r.toString
v.push(B.p(l,B.u(B.a([D.dPX,A.ad,B.c(r,l,l,l,l,l,A.bs,l,l,l),A.y,m.asM("Tentar novamente",A.ha,new C.cWv(m))],u),A.n,l,A.d,A.e,0,A.i),A.h,l,l,new B.q(x,l,s,t,l,l,A.k),l,l,l,l,A.ae,l,l,l))}else{x=J.O(w)
if(x.gac(w)){x=B.o(16)
t=B.a3(D.wM,1)
v.push(B.p(l,B.u(B.a([D.dEm,A.at,D.dSd,A.ar,m.asM("Abrir no "+m.a.c.toUpperCase(),A.fO,new C.cWw(d))],u),A.j,l,A.d,A.e,0,A.i),A.h,l,l,new B.q(l,l,t,x,l,l,A.k),l,l,l,l,A.cm,l,l,l))}else{t=B.o(16)
s=B.a3(D.oc,1)
r=B.a([],u)
for(q=0;q<x.gD(w);++q){p=B.a([B.c(x.h(w,q).c,l,1,A.u,l,l,A.rI,l,l,l)],u)
if(x.h(w,q).e.length!==0||x.h(w,q).f.length!==0){o=B.a([],u)
if(x.h(w,q).e.length!==0){n=x.h(w,q)
o.push(new B.aW(A.I,A.d,A.G,A.j,l,A.i,l,0,B.a([B.ae(A.iD,A.a_,l,l,l,11),A.bM,B.c(n.e,l,l,l,l,l,E.zK,l,l,l)],u),l))}if(x.h(w,q).f.length!==0){n=x.h(w,q)
o.push(new B.aW(A.I,A.d,A.G,A.j,l,A.i,l,0,B.a([B.ae(A.xR,A.a_,l,l,l,11),A.bM,B.c(n.f,l,l,l,l,l,E.zK,l,l,l)],u),l))}A.c.v(p,B.a([A.ad,new B.oL(A.aB,10,0,A.aL,o,l)],u))}p=B.a([B.co(l,new B.y(A.iB,new B.aW(A.I,A.d,A.e,A.n,l,A.i,l,0,B.a([new B.aP(1,A.Q,B.u(p,A.n,l,A.d,A.e,0,A.i),l),E.CY],u),l),l),A.E,!1,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new C.cWx(m,w,q),l,l,l,l,l,l,l,l,l,l,!1,A.aE)],u)
if(q<x.gD(w)-1)p.push(A.ol)
A.c.v(r,p)}x=B.p(l,B.u(r,A.j,l,A.d,A.e,0,A.i),A.h,l,l,new B.q(A.v,l,s,t,l,l,A.k),l,l,l,l,l,l,l,l)
t=B.o(16)
s=B.a3(D.oc,1)
A.c.v(v,B.a([x,A.y,B.co(l,B.p(A.w,B.F(B.a([D.bcJ,A.O,new B.bK(1,A.ak,B.c("VER TUDO NO PORTAL OFICIAL DO "+m.a.c.toUpperCase(),l,1,A.u,l,l,A.Re,l,l,l),l)],u),A.j,l,A.d,A.G,0,l,l),A.h,l,l,new B.q(l,l,s,t,l,l,A.k),l,l,l,l,A.hz,l,l,l),A.E,!1,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new C.cWy(d),l,l,l,l,l,l,l,l,l,l,!1,A.aE)],u))}}return B.u(v,A.n,l,A.d,A.e,0,A.i)},
asM(d,e,f){var x=null,w=B.o(999)
return B.co(x,B.p(x,B.F(B.a([B.ae(e,A.f,x,x,x,13),A.aR,B.c(d.toUpperCase(),x,x,x,x,x,D.dy3,x,x,x)],y.p),A.j,x,A.d,A.G,0,x,x),A.h,x,x,new B.q(A.it,x,x,w,x,x,A.k),x,x,x,x,A.ql,x,x,x),A.E,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,x,x,x,x,!1,A.aE)},
b30(d){var x=this.c
x.toString
B.d0(A.P,null,new C.cWp(this,d),null,x,!0,!0,!0,A.d3,null,!1,!1,y.H)}}
C.OC.prototype={
M(){return new C.abQ()},
bYF(d){return this.d.$1(d)}}
C.abQ.prototype={
gAs(){var x=this.d
return x===$?this.d=this.a.c:x},
a0(){this.a4()
this.a_V()},
a_V(){var x=0,w=B.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$a_V=B.f(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.gAs().a.length===0||s.gAs().Q.length!==0){x=1
break}s.l(new C.bRd(s))
u=4
o=$.bb().b
o===$&&B.d()
o=o.ax
o===$&&B.d()
n=y.N
x=7
return B.b(o.qK("jurisprudencia-refinar",B.Z(["resultado_id",s.gAs().a],n,n)).aS(0,A.lJ),$async$a_V)
case 7:r=e
q=C.aSY(r.a)
if(s.c==null){x=1
break}o=s.gAs()
n=C.qd(J.w(q,"ementa_refinada"))
m=C.qd(J.w(q,"observacao_refinada"))
n=n.length!==0?n:o.Q
m=m.length!==0?m:o.as
p=new C.Ev(o.a,o.b,o.c,o.d,o.e,o.f,o.r,o.w,o.x,o.y,o.z,n,m)
s.l(new C.bRe(s,p))
s.a.bYF(p)
u=2
x=6
break
case 4:u=3
k=t.pop()
if(s.c==null){x=1
break}s.l(new C.bRf(s))
x=6
break
case 3:x=2
break
case 6:case 1:return B.i(v,w)
case 2:return B.h(t.at(-1),w)}})
return B.j($async$a_V,w)},
N1(d){return this.be2(d)},
be2(d){var x=0,w=B.k(y.H),v,u=this,t,s,r
var $async$N1=B.f(function(e,f){if(e===1)return B.h(f,w)
for(;;)switch(x){case 0:t=C.dP4(u.gAs())
s=B.T(d)
r=new B.ez(new B.S(d,new C.bRb(t),s.i("S<1>")),new C.bRc(t),s.i("ez<1,e>")).a5(0,"\n\n---\n\n")
if(r.length===0){u.c.X(y.q).f.aA(B.bU(null,null,null,null,null,A.r,null,B.c("Nada dispon\xedvel para copiar",null,null,null,null,null,null,null,null,null),null,A.a2,null,null,null,null,null,null,null,null,null,null))
x=1
break}s=u.c
s.toString
x=3
return B.b(C.alh(s,r),$async$N1)
case 3:case 1:return B.i(v,w)}})
return B.j($async$N1,w)},
b3p(){var x,w,v,u,t,s,r=C.dP4(this.gAs()),q=y.N,p=y.v,o=B.C(q,p)
for(x=["ementa","tema","tese"],w=x.length,v=0;v<w;++v){u=x[v]
t=r.h(0,u)
o.m(0,u,(t==null?"":t).length!==0)}s=B.Z(["ementa",!1,"tema",!1,"tese",!1],q,p)
q=this.c
q.toString
B.d0(A.P,null,new C.bRa(this,o,s),null,q,!0,!0,!0,A.d3,null,!1,!1,y.H)},
B(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=p.gAs(),m=n.Q,l=m.length===0,k=!l
m=k?m:n.w
x=n.as
x=x.length!==0?x:n.y
w=B.a5(d,A.X,y.w).w
v=B.c(n.c,o,o,o,o,o,F.rH,o,o,o)
u=y.p
t=B.a([],u)
s=n.d
if(s.length!==0)t.push(p.adA(A.n4,s))
s=n.e
if(s.length!==0)t.push(p.adA(A.iD,s))
s=n.f
if(s.length!==0)t.push(p.adA(A.xR,s))
v=B.u(B.a([v,A.M,B.ck(A.aB,t,A.aL,o,4,12)],u),A.n,o,A.d,A.e,0,A.i)
t=B.a([],u)
if(p.e&&l){l=A.am.j(0.1)
s=B.o(16)
t.push(B.p(o,D.ddQ,A.h,o,o,new B.q(l,o,B.a3(A.am.j(0.35),1),s,o,o,A.k),o,o,o,A.eW,A.ec,o,o,o))}if(p.f!=null){l=A.cw.j(0.1)
s=B.o(16)
r=B.a3(A.cw.j(0.4),1)
q=p.f
q.toString
t.push(B.p(o,B.c(q,o,o,o,o,o,D.dwK,o,o,o),A.h,o,o,new B.q(l,o,r,s,o,o,A.k),o,o,o,A.eW,A.i1,o,o,o))}if(m.length!==0)t.push(p.asl("Ementa",m,k?"Refinado por IA":o))
if(x.length!==0)A.c.v(t,B.a([A.ar,p.b8j("Observa\xe7\xe3o",x)],u))
l=B.R(B.bw(!0,o,t,o,o,A.YO,o,o,A.C,!1),1)
k=n.x
t=B.R(p.a9k("Inteiro teor",A.bT,A.it,A.f,k.length===0?o:new C.bRg(n)),1)
s=n.z
return new B.a0(o,w.a.b*0.85,B.u(B.a([new B.y(A.KB,v,o),A.ol,l,B.p(o,B.F(B.a([t,A.O,B.R(p.a9k("Baixar PDF",A.M1,A.cw,A.f,(s.length!==0?s:k).length===0?o:new C.bRh(n)),1),A.O,B.R(p.a9k("Copiar",A.kG,A.aq,A.z,p.gb3o()),1)],u),A.j,o,A.d,A.e,0,o,o),A.h,o,o,D.U0,o,o,o,o,A.mW,o,o,o)],u),A.j,o,A.d,A.e,0,A.i),o)},
adA(d,e){var x=null
return B.F(B.a([B.ae(d,A.a_,x,x,x,12),A.bM,B.c(e,x,x,x,x,x,A.da,x,x,x)],y.p),A.j,x,A.d,A.G,0,x,x)},
asl(d,e,f){var x,w,v=null,u=B.o(16),t=B.a3(A.j9,1),s=y.p,r=B.a([B.c(d.toUpperCase(),v,v,v,v,v,D.R0,v,v,v),A.br],s)
if(f!=null){x=A.am.j(0.15)
w=B.o(999)
r.push(B.p(v,B.F(B.a([D.bfv,A.bM,B.c(f.toUpperCase(),v,v,v,v,v,D.dsA,v,v,v)],s),A.j,v,A.d,A.G,0,v,v),A.h,v,v,new B.q(x,v,v,w,v,v,A.k),v,v,v,v,A.h8,v,v,v))}return B.p(v,B.u(B.a([B.F(r,A.j,v,A.d,A.e,0,v,v),A.M,C.eoP(e)],s),A.n,v,A.d,A.e,0,A.i),A.h,v,v,new B.q(A.v,v,t,u,v,v,A.k),v,v,v,v,A.ae,v,v,v)},
b8j(d,e){return this.asl(d,e,null)},
a9k(d,e,f,g,h){var x=null,w=h==null,v=w?D.Wx:f,u=B.o(16),t=B.ae(e,w?A.a_:g,x,x,x,16)
return B.co(x,B.p(x,B.u(B.a([t,A.ad,B.c(d.toUpperCase(),x,x,x,x,x,B.a7(x,x,w?A.a_:g,x,x,x,x,x,x,x,x,10,x,x,A.K,x,x,!0,x,0.8,x,x,x,x,x,x),x,x,x)],y.p),A.j,x,A.d,A.G,0,A.i),A.h,x,x,new B.q(v,x,x,u,x,x,A.k),x,x,x,x,A.jc,x,x,x),A.E,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,h,x,x,x,x,x,x,x,x,x,x,!1,A.aE)}}
C.HE.prototype={
M(){return new C.aPd()}}
C.aPd.prototype={
a0(){this.a4()
this.mX()},
mX(){var x=0,w=B.k(y.H),v=1,u=[],t=this,s,r,q,p,o,n
var $async$mX=B.f(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
t.a.toString
r=$.bb().b
r===$&&B.d()
n=J
x=6
return B.b(C.E6(r.a6("jurisprudencia_teses_edicoes").aQ(0,"id, tribunal, edicao, titulo, ramo, data_publicacao, total_teses").ah("tribunal",t.a.c.toUpperCase()).cr(0,"edicao",!1)),$async$mX)
case 6:r=n.bv(e,C.ekG(),y.y)
r=B.B(r,r.$ti.i("aq.E"))
q=r
s=q
if(t.c!=null)t.l(new C.d56(t,s))
v=1
x=5
break
case 3:v=2
o=u.pop()
if(t.c!=null)t.l(new C.d57(t))
x=5
break
case 2:x=1
break
case 5:return B.i(null,w)
case 1:return B.h(u.at(-1),w)}})
return B.j($async$mX,w)},
B(d){var x,w,v,u,t,s,r,q=this,p=null,o=y.w,n=B.a5(d,A.X,o).w.a.a>=1024,m=n?56:16,l=A.b.u(q.e),k=q.d
if(k==null)k=D.c3i
l=J.cC(k,new C.d5a(l.toLowerCase()))
x=B.B(l,l.$ti.i("G.E"))
l=q.a.c.toUpperCase()==="STJ"?D.a2N:D.a5O
o=B.a5(d,A.bi,o).w
k=y.p
w=B.F(B.a([B.co(p,B.p(p,A.iF,A.h,p,p,new B.q(A.z.j(0.4),p,B.a3(A.f.j(0.25),1),p,p,p,A.ac),p,48,p,p,p,p,p,48),A.E,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,new C.d5b(d),p,p,p,p,p,p,p,p,p,p,!1,A.aE),B.R(B.u(B.a([B.c("JURISPRUD\xcaNCIA",p,p,p,p,p,B.a7(p,p,A.f.j(0.7),p,p,p,p,p,p,p,p,10,p,p,p,p,p,!0,p,2.4,p,p,p,p,p,p),p,p,p),B.c("TESES DO "+q.a.c.toUpperCase(),p,p,p,p,p,D.aso,p,p,p)],k),A.j,p,A.d,A.e,0,A.i),1),A.mi],k),A.j,p,A.d,A.e,0,p,p)
v=A.f.j(0.15)
u=B.o(16)
t=B.a3(A.f.j(0.25),1)
s=q.a.c
v=B.p(p,B.ae(s.toUpperCase()==="STJ"?A.c5:A.e2,A.f,p,p,p,32),A.h,p,p,new B.q(v,p,t,u,p,p,A.k),p,64,p,p,p,p,p,64)
u=s.toUpperCase()==="STJ"?"Superior Tribunal de Justi\xe7a, teses consolidadas por edi\xe7\xe3o":"Supremo Tribunal Federal, teses consolidadas por edi\xe7\xe3o"
u=B.c(u,p,p,p,p,p,B.a7(p,p,A.f.j(0.85),p,p,p,p,p,p,p,p,14,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),A.H,p,p)
t=A.f.j(0.95)
s=B.o(999)
l=B.p(p,B.u(B.a([new B.y(new B.M(16,o.r.b+12,16,8),w,p),new B.y(D.Z2,B.u(B.a([v,A.J,D.dJJ,A.ad,u,A.aF,new B.b9(A.tb,B.p(p,B.F(B.a([B.ae(A.dL,A.z.j(0.6),p,p,p,18),B.R(B.cL(p,A.t,!1,p,!0,A.r,p,B.cP(),p,p,p,p,p,p,2,B.e7(p,A.mt,p,D.Y8,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.a7(p,p,A.z.j(0.5),p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),"Buscar edi\xe7\xe3o ou ramo do direito",p,p,p,p,p,p,p,p,p,p,!0,!0,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),A.E,!0,p,p,!0,p,!1,p,A.aJ,p,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,new C.d5c(q),p,p,p,!1,p,p,!1,p,!0,p,A.au,p,p,p,p,p,p,p,p,p,p,p,D.dot,!0,A.af,p,A.aW,p,p,p,p),1)],k),A.j,p,A.d,A.e,0,p,p),A.h,p,p,new B.q(t,p,p,s,p,p,A.k),p,p,p,p,A.cf,p,p,p),p)],k),A.j,p,A.d,A.e,0,A.i),p)],k),A.j,p,A.d,A.e,0,A.i),A.h,p,p,new B.q(p,p,p,D.Tu,p,new B.aX(A.aY,A.b7,A.S,l,A.dg,p),A.k),p,p,p,p,p,p,p,p)
if(q.d==null)o=D.cMs
else if(x.length===0)o=D.cN6
else if(n){o=B.a([],k)
for(w=x.length,r=0;r<x.length;x.length===w||(0,B.J)(x),++r)o.push(q.atw(x[r]))
o=B.pi(4.6,o,2,14,p,14,A.cP,!0)}else{o=B.a([],k)
for(w=x.length,r=0;r<x.length;x.length===w||(0,B.J)(x),++r)A.c.v(o,B.a([q.atw(x[r]),A.y],k))
o=B.u(o,A.j,p,A.d,A.e,0,A.i)}return B.bO(p,A.P,B.bw(!0,p,B.a([l,new B.y(new B.M(m,24,m,0),B.aT(new B.b9(A.Ar,o,p),p,p,p),p)],k),p,p,D.Ka,p,p,A.C,!1),p,p,p,p)},
atw(d){var x,w,v=null,u=B.o(16),t=B.a3(A.j9,1),s=this.a.c.toUpperCase()==="STJ"?D.a2N:D.a5O,r=A.z.j(0.6),q=B.o(4),p=y.p
s=B.p(v,new B.aH(A.R,v,A.Z,A.r,B.a([D.aLY,B.b7(6,B.p(v,B.c("n. "+d.c,v,v,v,v,v,D.dz6,v,v,v),A.h,v,v,new B.q(r,v,v,q,v,v,A.k),v,v,v,v,A.oq,v,v,v),v,v,6,v,v,v)],p),v),A.h,v,v,new B.q(v,v,v,A.t6,v,new B.aX(A.aY,A.b7,A.S,s,v,v),A.k),v,86,v,v,v,v,v,82)
q=B.c(d.d,v,2,A.u,v,v,D.duN,v,v,v)
r=d.e
r=r.length!==0?r+" \xb7 ":""
x=d.r
w=x===1?"":"s"
return B.co(v,B.p(v,B.F(B.a([s,B.R(new B.y(A.Kj,B.u(B.a([q,A.ad,B.c(r+x+" tese"+w,v,1,A.u,v,v,A.bs,v,v,v)],p),A.n,v,A.ah,A.e,0,A.i),v),1),B.p(v,A.a14,A.h,v,v,new B.q(A.v,v,B.a3(D.oc,1),v,v,v,A.ac),v,36,v,A.xs,v,v,v,36)],p),A.j,v,A.d,A.e,0,v,v),A.h,v,v,new B.q(A.v,v,t,u,v,v,A.k),v,v,v,v,v,v,v,v),A.E,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,new C.d58(this,d),v,v,v,v,v,v,v,v,v,v,!1,A.aE)},
b3u(d){var x=this.c
x.toString
B.d0(A.P,null,new C.d55(this,d),null,x,!0,!0,!0,A.d3,null,!1,!1,y.H)}}
C.OZ.prototype={
M(){return new C.aFW()}}
C.aFW.prototype={
a0(){this.a4()
this.mX()},
mX(){var x=0,w=B.k(y.H),v=1,u=[],t=this,s,r,q,p,o,n
var $async$mX=B.f(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
t.a.toString
r=$.bb().b
r===$&&B.d()
n=J
x=6
return B.b(C.E6(r.a6("jurisprudencia_teses_itens").aQ(0,"id, edicao_id, edicao, numero, tese, julgados").ah("tribunal",t.a.c).ah("edicao",t.a.d.c).cr(0,"numero",!0)),$async$mX)
case 6:r=n.bv(e,C.ekH(),y.W)
r=B.B(r,r.$ti.i("aq.E"))
q=r
s=q
if(t.c!=null)t.l(new C.c_M(t,s))
v=1
x=5
break
case 3:v=2
o=u.pop()
if(t.c!=null)t.l(new C.c_N(t))
x=5
break
case 2:x=1
break
case 5:return B.i(null,w)
case 1:return B.h(u.at(-1),w)}})
return B.j($async$mX,w)},
B(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.a.d,n=A.b.u(q.e),m=q.d
if(m==null)m=D.c3j
n=J.cC(m,new C.c_P(n.toLowerCase()))
x=B.B(n,n.$ti.i("G.E"))
n=B.a5(d,A.X,y.w).w
m=B.aS(p,p,p,p,A.eN,p,p,new C.c_Q(d),p,p,p,"Fechar",p)
w=o.e
w=w.length!==0?" \xb7 "+w.toUpperCase():""
v=y.p
w=B.R(B.u(B.a([B.c("EDI\xc7\xc3O N. "+o.c+w,p,1,A.u,p,p,D.dzp,p,p,p),B.c(o.d,p,1,A.u,p,p,F.rH,p,p,p)],v),A.n,p,A.d,A.e,0,A.i),1)
u=q.a.e.j(0.15)
t=B.o(999)
s=B.a3(q.a.e.j(0.4),1)
t=B.F(B.a([m,w,B.p(p,B.c(""+o.r+" teses",p,p,p,p,p,B.a7(p,p,q.a.e,p,p,p,p,p,p,p,p,11,p,p,A.K,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),A.h,p,p,new B.q(u,p,s,t,p,p,A.k),p,p,p,p,A.eK,p,p,p)],v),A.j,p,A.d,A.e,0,p,p)
s=B.a7(p,p,A.f.j(0.45),p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p)
s=B.u(B.a([t,A.y,B.cL(p,A.t,!1,p,!0,A.r,p,B.cP(),p,p,p,p,p,p,2,B.e7(p,new B.c1(4,B.o(999),D.Al),p,A.jc,p,p,p,p,!0,new B.c1(4,B.o(999),D.Al),p,p,p,p,p,A.v,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,s,"Buscar nesta edi\xe7\xe3o\u2026",p,p,p,p,p,p,p,p,p,p,!0,!0,!1,p,D.a0A,p,p,p,p,p,p,p,p,p,p,p,p,p),A.E,!0,p,p,!0,p,!1,p,A.aJ,p,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,new C.c_R(q),p,p,p,!1,p,p,!1,p,!0,p,A.au,p,p,p,p,p,p,p,p,p,p,p,A.ih,!0,A.af,p,A.aW,p,p,p,p)],v),A.j,p,A.d,A.e,0,A.i)
if(q.d==null)m=D.V_
else if(x.length===0)m=D.aLi
else{m=B.a([],v)
for(w=x.length,r=0;r<x.length;x.length===w||(0,B.J)(x),++r)A.c.v(m,B.a([new C.abc(x[r],q.a.e,p),A.M],v))
m=B.bw(!0,p,m,p,p,D.aZA,p,p,A.C,!1)}return new B.a0(p,n.a.b*0.92,B.u(B.a([new B.y(A.Yt,s,p),A.ol,B.R(m,1)],v),A.j,p,A.d,A.e,0,A.i),p)}}
C.abc.prototype={
M(){return new C.aCC()}}
C.aCC.prototype={
B(d){var x,w,v,u,t=this,s=null,r=t.a,q=r.c,p=B.o(12),o=B.a3(A.j9,1)
r=B.c(A.b.aX(A.m.n(q.c),2,"0"),s,s,s,s,s,B.a7(s,s,r.d,s,s,s,s,s,s,s,s,11,s,s,A.K,s,s,!0,s,s,s,s,s,s,s,s),s,s,s)
x=B.R(B.c(q.d,s,s,s,s,s,D.doq,s,s,s),1)
w=t.e
v=w?A.dq:A.kG
u=y.p
v=B.a([B.F(B.a([new B.y(A.jd,r,s),A.ai,x,A.aR,B.co(s,B.p(s,B.ae(v,w?A.am:A.f,s,s,s,14),A.h,s,s,D.aF5,s,32,s,s,s,s,s,32),A.E,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new C.bOO(t,q),s,s,s,s,s,s,s,s,s,s,!1,A.aE)],u),A.n,s,A.d,A.e,0,s,s)],u)
r=q.e
if(r.length!==0){x=t.d?"Ocultar julgados":"Ver julgados"
x=B.a([A.M,B.co(s,B.c(x.toUpperCase(),s,s,s,s,s,D.drb,s,s,s),A.E,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new C.bOP(t),s,s,s,s,s,s,s,s,s,s,!1,A.aE)],u)
if(t.d)A.c.v(x,B.a([A.M,A.ol,A.M,B.c(r,s,s,s,s,s,H.at3,s,s,s)],u))
A.c.v(v,x)}return B.p(s,B.u(v,A.n,s,A.d,A.e,0,A.i),A.h,s,s,new B.q(A.v,s,o,p,s,s,A.k),s,s,s,s,A.b4,s,s,s)}}
var z=a.updateTypes(["D(up)","ac<~>()","L<t9>()","D(FL)","v(v,up)","e(up)","e(FL)","OE(E)","D(t9)","NC(E)","OC(E)","~(Ev)","~()","D(Dd)","OZ(E)","D(De)","t9(a6<e,@>)","Dd(a6<e,@>)","De(a6<e,@>)"])
C.bd6.prototype={
$1(d){return d.length!==0},
$S:2}
C.dmL.prototype={
$1(d){return d.length!==0},
$S:2}
C.dmM.prototype={
$1(d){var x=B.Q("^[A-Z0-9]{2,6}$",!0,!1,!1,!1)
return x.b.test(d)},
$S:2}
C.dmN.prototype={
$1(d){return B.fB(d.toLowerCase(),B.Q("(^|\\s|-)([a-z\xe0-\xff])",!0,!1,!1,!1),new C.dmO(),null)},
$S:6}
C.dmO.prototype={
$1(d){return B.m(d.dE(1))+d.dE(2).toUpperCase()},
$S:14}
C.dgJ.prototype={
$0(){return B.a([],y.B)},
$S:z+2}
C.doH.prototype={
$1(d){var x=d.dE(1)
x.toString
return x},
$S:14}
C.dnk.prototype={
$1(d){var x=B.a8(d,"\\","\\\\")
x=B.a8(x,"(","\\(")
return B.a8(x,")","\\)")},
$S:6}
C.dnl.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=B.a([],y.s)
for(x=d.split("\n"),w=x.length,v=0;v<x.length;x.length===w||(0,B.J)(x),++v){for(u=A.b.eC(x[v],B.Q("\\s+",!0,!1,!1,!1)),t=u.length,s="",r=0;r<u.length;u.length===t||(0,B.J)(u),++r){q=u[r]
if(q.length===0)continue
if(s.length===0)s=q
else{p=s+" "+q
if(p.length<=e)s=p
else{o.push(s)
s=q}}}o.push(s)}return o},
$S:451}
C.cKm.prototype={
$0(){var x=this.a
if(this.b)x.r=!0
else x.f=!0
x.e=null},
$S:0}
C.cKn.prototype={
$0(){var x,w=this.a,v=this.b
w.d=v
x=B.cw(v.e,y.N)
w.y=x
w.r=w.f=!1},
$S:0}
C.cKo.prototype={
$0(){var x=this.a
x.e=this.b
x.r=x.f=!1},
$S:0}
C.cKJ.prototype={
$1(d){var x=this.a
if(x.biS(d))x=x.w!=="favoritos"||x.y.k(0,d.a)
else x=!1
return x},
$S:z+3}
C.cKK.prototype={
$1(d){return d.d.length!==0},
$S:z+0}
C.cKi.prototype={
$0(){return this.a.y.H(0,this.b.a)},
$S:0}
C.cKj.prototype={
$0(){return this.a.y.E(0,this.b.a)},
$S:0}
C.cKk.prototype={
$0(){var x=this.a.c
x.toString
return B.fR(x)},
$S:0}
C.cKl.prototype={
$0(){return this.a.Gs(!0)},
$S:0}
C.cKA.prototype={
$1(d){var x=this.a
return x.l(new C.cKz(x,d))},
$S:4}
C.cKz.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.cKB.prototype={
$1(d){return d.c===this.a},
$S:z+0}
C.cKC.prototype={
$2(d,e){return d+e.d.length},
$S:z+4}
C.cKD.prototype={
$1(d){return d.c===this.a},
$S:z+0}
C.cKE.prototype={
$1(d){return d.c},
$S:z+5}
C.cKF.prototype={
$2(d,e){var x=new C.cKG()
return J.AL(x.$1(d),x.$1(e))},
$S:83}
C.cKG.prototype={
$1(d){var x
if(d==="STF")x=0
else x=d==="STJ"?1:2
return x},
$S:203}
C.cKI.prototype={
$0(){var x=this.a
return x.l(new C.cKH(x,this.b))},
$S:0}
C.cKH.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.cKp.prototype={
$1(d){return A.b.u(d.b)},
$S:z+6}
C.cKq.prototype={
$1(d){return d.length!==0},
$S:2}
C.cKr.prototype={
$0(){return this.a.b3e(this.b)},
$S:0}
C.cKt.prototype={
$0(){return C.IQ(this.a)},
$S:0}
C.cKs.prototype={
$0(){return this.a.Gs(!0)},
$S:0}
C.cKg.prototype={
$1(d){return new B.kL(new C.cKf(this.a,this.b),null)},
$S:103}
C.cKf.prototype={
$2(d,e){var x,w=null,v=B.a5(d,A.X,y.w).w,u=this.b,t=C.dwc(u.c),s=B.o(6),r=u.d,q=r.length,p=q===1?"item":"itens",o=y.p
s=B.F(B.a([B.R(B.u(B.a([B.F(B.a([t,A.aR,B.p(w,B.c(""+q+" "+p,w,w,w,w,w,A.zO,w,w,w),A.h,w,w,new B.q(A.v,w,w,s,w,w,A.k),w,w,w,w,A.h8,w,w,w)],o),A.j,w,A.d,A.e,0,w,w),A.a1,B.c(u.b,w,w,w,w,w,D.as8,w,w,w)],o),A.n,w,A.d,A.e,0,A.i),1),B.aS(w,w,w,w,A.eN,w,w,new C.cKd(d),w,w,w,"Fechar",w)],o),A.n,w,A.d,A.e,0,w,w)
p=B.a([],o)
for(t=r.length,q=this.a,x=0;x<r.length;r.length===t||(0,B.J)(r),++x)A.c.v(p,B.a([q.bbo(u,r[x],new C.cKe(e)),A.y],o))
return new B.a0(w,v.a.b*0.9,B.u(B.a([new B.y(D.YN,s,w),A.ol,B.R(B.bw(!0,w,p,w,w,D.b_g,w,w,A.C,!1),1)],o),A.j,w,A.d,A.e,0,A.i),w)},
$S:566}
C.cKd.prototype={
$0(){B.ag(this.a,!1).aH(null)
return null},
$S:0}
C.cKe.prototype={
$0(){return this.a.$1(new C.cKc())},
$S:0}
C.cKc.prototype={
$0(){},
$S:0}
C.cKv.prototype={
$0(){var x=0,w=B.k(y.H),v=this
var $async$$0=B.f(function(d,e){if(d===1)return B.h(e,w)
for(;;)switch(x){case 0:x=2
return B.b(v.a.LM(v.b,v.c),$async$$0)
case 2:v.d.$0()
return B.i(null,w)}})
return B.j($async$$0,w)},
$S:1}
C.cKw.prototype={
$0(){return this.a.azH(this.b,this.c,"tese")},
$S:0}
C.cKx.prototype={
$0(){return this.a.azH(this.b,this.c,"ementa")},
$S:0}
C.cKy.prototype={
$0(){var x,w,v,u=this.b,t=B.a([u.b,u.x,u.c,u.gvq()],y.s)
if(u.gqW().length!==0)t.push("TESE:\n"+u.gqW())
x=u.r
w=x.length!==0
if((w?x:u.d).length!==0)t.push("EMENTA:\n"+(w?x:u.d))
v=new B.S(t,new C.cKu(),y.U).a5(0,"\n\n")
u=this.a.c
u.toString
C.alh(u,v)},
$S:0}
C.cKu.prototype={
$1(d){return d.length!==0},
$S:2}
C.cKh.prototype={
$1(d){var x=this,w=x.a,v=C.dOl(w.guw())
w=w.a.d
w=B.jS(w,0,w.length,A.aS,!1)
return new C.OE(x.b,x.c,x.d,v,A.b.u(B.a8(w,"Art.","")),null)},
$S:z+7}
C.bRW.prototype={
$1(d){var x=B.Q("\\s+",!0,!1,!1,!1)
return A.b.u(B.a8(d,x," ")).toLowerCase()},
$S:6}
C.bRT.prototype={
$0(){var x=this.a
x.e=!0
x.d=null},
$S:0}
C.bRU.prototype={
$0(){var x="explicacao",w=this.a,v=this.b
w.d=C.qd(v.h(0,x)).length===0?"Sem explica\xe7\xe3o dispon\xedvel.":C.qd(v.h(0,x))
w.e=!1},
$S:0}
C.bRV.prototype={
$0(){return this.a.e=!1},
$S:0}
C.bRY.prototype={
$0(){B.ag(this.a,!1).aH(null)
return null},
$S:0}
C.bRZ.prototype={
$0(){return C.IQ(this.a.z)},
$S:0}
C.bS_.prototype={
$0(){var x=this.b,w=B.a([x.b,x.x,x.c,x.gvq()],y.s),v=this.a
if(v.gOU())w.push("TESE:\n"+x.gqW())
if(v.gOT()){v=x.r
w.push("EMENTA:\n"+(v.length!==0?v:x.d))}C.alh(this.c,new B.S(w,new C.bRX(),y.U).a5(0,"\n\n"))},
$S:0}
C.bRX.prototype={
$1(d){return d.length!==0},
$S:2}
C.deP.prototype={
$0(){return B.fR(this.a)},
$S:0}
C.cWA.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cWB.prototype={
$0(){return this.a.d=B.a([],y.B)},
$S:0}
C.cWH.prototype={
$1(d){var x=this.a
return x.length===0||A.b.k(d.e.toLowerCase(),x)||A.b.k(d.c.toLowerCase(),x)||A.b.k(d.d.toLowerCase(),x)},
$S:z+8}
C.cWI.prototype={
$1(d){var x=this.a
return x.l(new C.cWG(x,d))},
$S:4}
C.cWG.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.cWE.prototype={
$0(){var x=this.a
return x.l(new C.cWD(x,this.b))},
$S:0}
C.cWD.prototype={
$0(){var x=this.a.f,w=this.b
if(x.k(0,w))x.H(0,w)
else x.E(0,w)},
$S:0}
C.cWF.prototype={
$0(){var x=this.a,w=x.c
w.toString
x=B.bx(new C.cWC(x,this.b,this.c),null,y.z)
return B.ag(w,!1).aD(x)},
$S:0}
C.cWC.prototype={
$1(d){var x=this.a,w=x.a.c,v=this.b,u=this.c,t=J.O(v),s=t.h(v,u)
u=t.h(v,u)
x.a.toString
return new C.NC(w.toUpperCase(),s.f,u,null,null,null)},
$S:z+9}
C.cWt.prototype={
$0(){var x=this.b
x.d=this.a.a
x.e=!1},
$S:0}
C.cWu.prototype={
$0(){return this.a.e=!1},
$S:0}
C.cWq.prototype={
$0(){var x=this.a
x.r=!0
x.w=null},
$S:0}
C.cWr.prototype={
$0(){var x=this.a
x.f=this.b
x.r=!1},
$S:0}
C.cWs.prototype={
$0(){var x=this.a
x.w="Falha ao carregar ac\xf3rd\xe3os"
x.f=B.a([],y.C)
x.r=!1},
$S:0}
C.cWz.prototype={
$0(){return this.a.AD(!0)},
$S:0}
C.cWv.prototype={
$0(){return this.a.AD(!0)},
$S:0}
C.cWw.prototype={
$0(){return C.IQ(this.a.r)},
$S:0}
C.cWx.prototype={
$0(){return this.a.b30(J.w(this.b,this.c))},
$S:0}
C.cWy.prototype={
$0(){return C.IQ(this.a.r)},
$S:0}
C.cWp.prototype={
$1(d){return new C.OC(this.b,new C.cWo(this.a),null)},
$S:z+10}
C.cWo.prototype={
$1(d){var x=this.a
x.l(new C.cWn(x,d))},
$S:z+11}
C.cWn.prototype={
$0(){var x,w,v,u=this.a,t=B.a([],y.C),s=u.f
s=J.ai(s==null?D.c3l:s)
x=this.b
w=x.a
while(s.t()){v=s.gC(s)
if(v.a===w)t.push(x)
else t.push(v)}u.f=t},
$S:0}
C.bRd.prototype={
$0(){return this.a.e=!0},
$S:0}
C.bRe.prototype={
$0(){var x=this.a
x.d=this.b
x.e=!1},
$S:0}
C.bRf.prototype={
$0(){var x=this.a
x.e=!1
x.f="Falha ao refinar"},
$S:0}
C.bRb.prototype={
$1(d){var x=this.a.h(0,d)
return(x==null?"":x).length!==0},
$S:2}
C.bRc.prototype={
$1(d){return B.m(D.cvK.h(0,d))+"\n\n"+B.m(this.a.h(0,d))},
$S:6}
C.bRa.prototype={
$1(d){return new B.kL(new C.bR9(this.a,this.b,this.c),null)},
$S:103}
C.bR9.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=y.p,i=B.a([],j)
for(x=this.b,w=B.H(x).i("bj<2>"),v=this.a,u=0;u<4;++u){t={}
s=D.bVG[u]
t.a=null
r=t.a=s.a
q=r==="all"
if(q)p=new B.bj(x,w).aT(0,new C.bR_())
else{p=x.h(0,r)
p.toString}t=p?new C.bR0(t,v,d,x):k
p=new B.am(16,16)
o=new B.an(D.oc,1,A.A,-1)
if(q)q=new B.bj(x,w).aT(0,new C.bR1())
else{q=x.h(0,r)
q.toString}q=q?A.f:A.a_.j(0.45)
i.push(B.co(k,B.p(A.w,B.c(s.b,k,k,k,k,k,new B.n(!0,q,k,k,k,k,10.5,A.K,k,0.6,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),A.H,k,k),A.h,k,k,new B.q(A.v,k,new B.be(o,o,o,o),new B.az(p,p,p,p),k,k,A.k),k,k,k,k,A.eB,k,k,k),A.E,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,t,k,k,k,k,k,k,k,k,k,k,!1,A.aE))}i=B.a([D.awW,A.ad,D.awR,A.J,B.pi(3.4,i,2,8,k,8,A.cP,!0),A.J,D.awP,A.M],j)
for(w=["ementa","tema","tese"],t=w.length,s=this.c,u=0;u<t;++u){n=w[u]
q=x.h(0,n)
q.toString
q=q?new C.bR2(e,s,n):k
p=new B.am(16,16)
o=new B.an(D.oc,1,A.A,-1)
m=s.h(0,n)
l=x.h(0,n)
l.toString
m=G.dqO(A.am,k,k,l?new C.bR3(e,s,n):k,k,!1,m,k)
l=x.h(0,n)
l.toString
l=l?A.f:A.a_.j(0.45)
m=B.a([m,B.c(n.toUpperCase(),k,k,k,k,k,new B.n(!0,l,k,k,k,k,11,A.K,k,0.8,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k)],j)
l=x.h(0,n)
l.toString
if(!l)A.c.v(m,B.a([A.br,D.dQH],j))
A.c.v(i,B.a([B.co(k,B.p(k,new B.aW(A.I,A.d,A.e,A.j,k,A.i,k,0,m,k),A.h,k,k,new B.q(A.v,k,new B.be(o,o,o,o),new B.az(p,p,p,p),k,k,A.k),k,k,k,k,A.qk,k,k,k),A.E,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,q,k,k,k,k,k,k,k,k,k,k,!1,A.aE),A.at],j))}i.push(A.M)
w=B.H(s).i("bj<2>")
x=new B.bj(s,w).aT(0,new C.bR4())?new C.bR5(v,d,s,x):k
v=new B.bj(s,w).aT(0,new C.bR6())?A.it:D.Wx
t=B.o(16)
q=B.ae(A.dq,new B.bj(s,w).aT(0,new C.bR7())?A.f:A.a_,k,k,k,16)
i.push(B.co(k,B.p(A.w,B.F(B.a([q,A.O,B.c("COPIAR SELE\xc7\xc3O",k,k,k,k,k,B.a7(k,k,new B.bj(s,w).aT(0,new C.bR8())?A.f:A.a_,k,k,k,k,k,k,k,k,12,k,k,A.K,k,k,!0,k,0.8,k,k,k,k,k,k),k,k,k)],j),A.j,k,A.d,A.G,0,k,k),A.h,k,k,new B.q(v,k,k,t,k,k,A.k),k,48,k,k,k,k,k,k),A.E,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,x,k,k,k,k,k,k,k,k,k,k,!1,A.aE))
return new B.y(I.C_,B.u(i,A.j,k,A.d,A.G,0,A.i),k)},
$S:577}
C.bR_.prototype={
$1(d){return d},
$S:66}
C.bR0.prototype={
$0(){var x,w,v,u,t,s,r,q=this
B.ag(q.c,!1).aH(null)
x=q.a.a
w=y.s
if(x==="all"){x=B.a([],w)
for(w=["ementa","tema","tese"],v=w.length,u=q.d,t=0;t<v;++t){s=w[t]
r=u.h(0,s)
r.toString
if(r)x.push(s)}}else x=B.a([x],w)
q.b.N1(x)},
$S:0}
C.bR1.prototype={
$1(d){return d},
$S:66}
C.bR2.prototype={
$0(){return this.a.$1(new C.bQZ(this.b,this.c))},
$S:0}
C.bQZ.prototype={
$0(){var x=this.a,w=this.b,v=x.h(0,w)
v.toString
v=!v
x.m(0,w,v)
return v},
$S:0}
C.bR3.prototype={
$1(d){return this.a.$1(new C.bQY(d,this.b,this.c))},
$S:673}
C.bQY.prototype={
$0(){var x=this.a===!0
this.b.m(0,this.c,x)
return x},
$S:0}
C.bR4.prototype={
$1(d){return d},
$S:66}
C.bR5.prototype={
$0(){var x,w,v,u,t,s,r,q,p=this
B.ag(p.b,!1).aH(null)
x=B.a([],y.s)
for(w=["ementa","tema","tese"],v=w.length,u=p.c,t=p.d,s=0;s<v;++s){r=w[s]
q=u.h(0,r)
q.toString
if(q){q=t.h(0,r)
q.toString}else q=!1
if(q)x.push(r)}p.a.N1(x)},
$S:0}
C.bR6.prototype={
$1(d){return d},
$S:66}
C.bR7.prototype={
$1(d){return d},
$S:66}
C.bR8.prototype={
$1(d){return d},
$S:66}
C.bRg.prototype={
$0(){return C.IQ(this.a.x)},
$S:0}
C.bRh.prototype={
$0(){var x=this.a,w=x.z
return C.IQ(w.length!==0?w:x.x)},
$S:0}
C.d56.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.d57.prototype={
$0(){return this.a.d=B.a([],y.t)},
$S:0}
C.d5a.prototype={
$1(d){var x=this.a
return x.length===0||A.b.k(d.d.toLowerCase(),x)||A.b.k(d.e.toLowerCase(),x)||A.b.k(""+d.c,x)},
$S:z+13}
C.d5b.prototype={
$0(){return B.fR(this.a)},
$S:0}
C.d5c.prototype={
$1(d){var x=this.a
return x.l(new C.d59(x,d))},
$S:4}
C.d59.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.d58.prototype={
$0(){return this.a.b3u(this.b)},
$S:0}
C.d55.prototype={
$1(d){var x=this.a.a.c,w=x.toUpperCase()==="STJ"?A.ce:A.j5
return new C.OZ(x.toUpperCase(),this.b,w,null,null)},
$S:z+14}
C.c_M.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.c_N.prototype={
$0(){return this.a.d=B.a([],y.h)},
$S:0}
C.c_P.prototype={
$1(d){var x=this.a
return x.length===0||A.b.k(d.d.toLowerCase(),x)||A.b.k(d.e.toLowerCase(),x)},
$S:z+15}
C.c_Q.prototype={
$0(){B.ag(this.a,!1).aH(null)
return null},
$S:0}
C.c_R.prototype={
$1(d){var x=this.a
return x.l(new C.c_O(x,d))},
$S:4}
C.c_O.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.bOO.prototype={
$0(){var x=0,w=B.k(y.H),v,u=this,t
var $async$$0=B.f(function(d,e){if(d===1)return B.h(e,w)
for(;;)switch(x){case 0:t=u.b
x=3
return B.b(B.mT(new B.lx(""+t.c+". "+t.d)),$async$$0)
case 3:t=u.a
if(t.c==null){x=1
break}t.l(new C.bOM(t))
B.fw(A.tO,new C.bON(t),y.H)
case 1:return B.i(v,w)}})
return B.j($async$$0,w)},
$S:1}
C.bOM.prototype={
$0(){return this.a.e=!0},
$S:0}
C.bON.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new C.bOK(x))},
$S:10}
C.bOK.prototype={
$0(){return this.a.e=!1},
$S:0}
C.bOP.prototype={
$0(){var x=this.a
return x.l(new C.bOL(x))},
$S:0}
C.bOL.prototype={
$0(){var x=this.a
return x.d=!x.d},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u
x(C,"ekF","e2p",16)
x(C,"ekG","e5K",17)
x(C,"ekH","e5L",18)
var v
w(v=C.abT.prototype,"gbi5","Yi",1)
w(v,"gb81","WF",1)
w(C.abQ.prototype,"gb3o","b3p",12)})();(function inheritance(){var x=a.inheritMany
x(B.a_,[C.FL,C.up,C.a4l,C.t9,C.Ev,C.Dd,C.De])
x(B.iZ,[C.bd6,C.dmL,C.dmM,C.dmN,C.dmO,C.doH,C.dnk,C.cKJ,C.cKK,C.cKA,C.cKB,C.cKD,C.cKE,C.cKG,C.cKp,C.cKq,C.cKg,C.cKu,C.cKh,C.bRW,C.bRX,C.cWH,C.cWI,C.cWC,C.cWp,C.cWo,C.bRb,C.bRc,C.bRa,C.bR_,C.bR1,C.bR3,C.bR4,C.bR6,C.bR7,C.bR8,C.d5a,C.d5c,C.d55,C.c_P,C.c_R])
x(B.jF,[C.dgJ,C.cKm,C.cKn,C.cKo,C.cKi,C.cKj,C.cKk,C.cKl,C.cKz,C.cKI,C.cKH,C.cKr,C.cKt,C.cKs,C.cKd,C.cKe,C.cKc,C.cKv,C.cKw,C.cKx,C.cKy,C.bRT,C.bRU,C.bRV,C.bRY,C.bRZ,C.bS_,C.deP,C.cWA,C.cWB,C.cWG,C.cWE,C.cWD,C.cWF,C.cWt,C.cWu,C.cWq,C.cWr,C.cWs,C.cWz,C.cWv,C.cWw,C.cWx,C.cWy,C.cWn,C.bRd,C.bRe,C.bRf,C.bR0,C.bR2,C.bQZ,C.bQY,C.bR5,C.bRg,C.bRh,C.d56,C.d57,C.d5b,C.d59,C.d58,C.c_M,C.c_N,C.c_Q,C.c_O,C.bOO,C.bOM,C.bON,C.bOK,C.bOP,C.bOL])
x(B.ly,[C.dnl,C.cKC,C.cKF,C.cKf,C.bR9])
x(B.a9,[C.Ho,C.OE,C.Hw,C.NC,C.OC,C.HE,C.OZ,C.abc])
x(B.ab,[C.aOG,C.abT,C.aOX,C.aOW,C.abQ,C.aPd,C.aFW,C.aCC])})()
B.k4(b.typeUniverse,JSON.parse('{"OE":{"a9":[],"l":[]},"NC":{"a9":[],"l":[]},"OC":{"a9":[],"l":[]},"OZ":{"a9":[],"l":[]},"abc":{"a9":[],"l":[]},"Ho":{"a9":[],"l":[]},"aOG":{"ab":["Ho"]},"abT":{"ab":["OE"]},"Hw":{"a9":[],"l":[]},"aOX":{"ab":["Hw"]},"aOW":{"ab":["NC"]},"abQ":{"ab":["OC"]},"HE":{"a9":[],"l":[]},"aPd":{"ab":["HE"]},"aFW":{"ab":["OZ"]},"aCC":{"ab":["abc"]}}'))
var y=(function rtii(){var x=B.ao
return{C:x("I<Ev>"),O:x("I<A>"),R:x("I<jL>"),a:x("I<up>"),G:x("I<FL>"),E:x("I<L<+(e,v)>>"),Y:x("I<a6<e,@>>"),B:x("I<t9>"),D:x("I<+(e,L<t9>)>"),L:x("I<+(e,e)>"),m:x("I<+(e,v)>"),s:x("I<e>"),t:x("I<Dd>"),h:x("I<De>"),n:x("I<bg>"),p:x("I<l>"),S:x("I<tz>"),_:x("I<v>"),Z:x("a4l"),T:x("L<Ev>"),I:x("L<a6<e,@>>"),Q:x("L<t9>"),j:x("L<@>"),f:x("a6<@,@>"),w:x("iA"),K:x("a_"),k:x("t9"),F:x("Cv"),N:x("e"),y:x("Dd"),W:x("De"),M:x("S<up>"),U:x("S<e>"),q:x("q6"),v:x("D"),z:x("@"),r:x("v"),g:x("L<@>?"),X:x("a_?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.R0=new B.n(!0,A.am,null,null,null,null,10,A.K,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dLA=new B.z("OU SELECIONE O QUE QUISER",null,D.R0,null,null,null,null,null,null,null,null)
D.awP=new B.bX(A.ab,null,null,D.dLA,null)
D.dFl=new B.z("Escolha uma op\xe7\xe3o r\xe1pida ou marque as partes que deseja copiar.",null,A.bs,null,null,null,null,null,null,null,null)
D.awR=new B.bX(A.ab,null,null,D.dFl,null)
D.dJb=new B.z("Copiar ac\xf3rd\xe3o",null,F.rH,null,null,null,null,null,null,null,null)
D.awW=new B.bX(A.ab,null,null,D.dJb,null)
D.Tu=new B.az(A.al,A.al,A.Pl,A.Pl)
D.oc=new B.A(1,0.16470588235294117,0.16470588235294117,0.1803921568627451,A.p)
D.Al=new B.an(D.oc,1,A.A,-1)
D.aDw=new B.aA(120,1/0,0,1/0)
D.aO3=new B.A(1,0.054901960784313725,0.47843137254901963,0.3333333333333333,A.p)
D.aOY=new B.A(1,0.043137254901960784,0.3607843137254902,0.25098039215686274,A.p)
D.bCF=x([D.aO3,D.aOY,F.W4],y.O)
D.bB8=new B.aX(A.aY,A.b7,A.S,D.bCF,A.dg,null)
D.aEt=new B.q(null,null,null,D.Tu,null,D.bB8,A.k)
D.Tv=new B.an(A.j9,1,A.A,-1)
D.aCT=new B.be(D.Tv,A.x,A.x,A.x)
D.U0=new B.q(null,null,D.aCT,null,null,null,A.k)
D.aCR=new B.be(A.x,A.x,D.Tv,A.x)
D.aEQ=new B.q(A.P,null,D.aCR,null,null,null,A.k)
D.aF5=new B.q(A.v,null,null,null,null,null,A.ac)
D.V7=new B.hf(2.2,null,null,null,null,A.am,null,null,null,null)
D.V_=new B.cK(A.w,null,null,D.V7,null)
D.dMI=new B.z("Nenhuma tese encontrada.",null,A.rC,null,null,null,null,null,null,null,null)
D.aLi=new B.cK(A.w,null,null,D.dMI,null)
D.aMn=new B.hf(2.4,null,null,null,null,A.am,null,null,null,null)
D.dkg=new B.a0(22,22,D.aMn,null)
D.dSZ=new B.z("Consultando Corpus927\u2026",null,A.bN,null,null,null,null,null,null,null,null)
D.c_8=x([D.dkg,A.ai,D.dSZ],y.p)
D.dem=new B.aW(A.I,A.d,A.G,A.j,null,A.i,null,0,D.c_8,null)
D.aLv=new B.cK(A.w,null,null,D.dem,null)
D.beX=new B.U(F.LY,32,A.f,null,null,null)
D.aLY=new B.cK(A.w,null,null,D.beX,null)
D.wM=new B.A(1,0.2,0.2,0.2196078431372549,A.p)
D.Wx=new B.A(1,0.10196078431372549,0.10196078431372549,0.10980392156862745,A.p)
D.dGK=new B.z("Tema n\xe3o encontrado",null,A.zB,null,null,null,null,null,null,null,null)
D.dGS=new B.z("Talvez o link esteja quebrado ou a colet\xe2nea tenha sido reimportada.",null,A.hg,A.H,null,null,null,null,null,null,null)
D.bWU=x([D.dGK,A.at,D.dGS],y.p)
D.aU0=new B.e4(A.C,A.d,A.e,A.j,null,A.i,null,0,D.bWU,null)
D.aS3=new B.A(1,0.13333333333333333,0.13333333333333333,0.14901960784313725,A.p)
D.aXQ=new B.hg(1,null,null,null,D.aS3,null)
D.Ka=new B.M(0,0,0,96)
D.Y8=new B.M(10,14,10,14)
D.aZA=new B.M(12,12,12,40)
D.b_g=new B.M(16,14,16,40)
D.YN=new B.M(20,16,12,14)
D.b0q=new B.M(20,20,20,24)
D.Z2=new B.M(24,8,24,32)
D.aXP=new B.hg(null,null,null,null,A.j9,null)
D.Zr=new B.aP(1,A.Q,D.aXP,null)
D.baw=new B.U(A.ha,14,null,null,null,null)
D.bbn=new B.U(A.fv,16,A.aq,null,null,null)
D.bbS=new B.U(A.c5,14,A.am,null,null,null)
D.bc_=new B.U(A.c5,20,A.am,null,null,null)
D.bcJ=new B.U(A.fO,14,A.a_,null,null,null)
D.a0A=new B.U(A.dL,18,A.a_,null,null,null)
D.bdT=new B.U(A.c5,16,A.am,null,null,null)
D.be7=new B.U(A.ha,null,A.f,null,null,null)
D.bfi=new B.U(A.ch,14,A.a_,null,null,null)
D.b83=new B.aa(61099,"MaterialIcons",!1)
D.bfv=new B.U(D.b83,10,A.bz,null,null,null)
D.bgy=new B.U(A.c5,20,A.aq,null,null,null)
D.bgG=new B.U(A.ha,18,A.f,null,null,null)
D.aN7=new B.A(1,0.1803921568627451,0.06274509803921569,0.396078431372549,A.p)
D.a2N=x([A.ce,A.AV,D.aN7],y.O)
D.a5O=x([A.j5,A.VY,A.Wc],y.O)
D.d5n=new B.P("ementa","S\xd3 A EMENTA")
D.d10=new B.P("tema","S\xd3 O TEMA")
D.d2r=new B.P("tese","S\xd3 A TESE")
D.d5P=new B.P("all","OS TR\xcaS (EMENTA + TEMA + TESE)")
D.bVG=x([D.d5n,D.d10,D.d2r,D.d5P],y.L)
D.c3l=x([],y.C)
D.NF=x([],y.a)
D.c3k=x([],y.B)
D.c3i=x([],y.t)
D.c3j=x([],y.h)
D.c38=x([],y.m)
D.cGm={ementa:0,tema:1,tese:2}
D.cvK=new B.X(D.cGm,["EMENTA","TEMA","TESE"],B.ao("X<e,e>"))
D.cMs=new B.y(A.ky,D.V_,null)
D.cMF=new B.y(A.b4,A.nW,null)
D.Qn=new B.a0(20,20,D.V7,null)
D.dRO=new B.z("Carregando tema\u2026",null,A.bN,null,null,null,null,null,null,null,null)
D.bCh=x([D.Qn,A.ai,D.dRO],y.p)
D.ddz=new B.aW(A.I,A.ah,A.e,A.j,null,A.i,null,0,D.bCh,null)
D.cMY=new B.y(A.ky,D.ddz,null)
D.dGi=new B.z("Nenhuma edi\xe7\xe3o publicada ainda.",null,A.rC,A.H,null,null,null,null,null,null,null)
D.cN6=new B.y(A.XZ,D.dGi,null)
D.dRf=new B.z("Carregando colet\xe2neas\u2026",null,A.bN,null,null,null,null,null,null,null,null)
D.c6O=x([D.Qn,A.ai,D.dRf],y.p)
D.ddG=new B.aW(A.I,A.ah,A.e,A.j,null,A.i,null,0,D.c6O,null)
D.cNa=new B.y(A.ky,D.ddG,null)
D.dEy=new B.z("Sem conte\xfado detalhado dispon\xedvel.",null,A.bN,A.H,null,null,null,null,null,null,null)
D.cNF=new B.y(A.qh,D.dEy,null)
D.d0l=new B.P("",12)
D.d1G=new B.P("",11)
D.d5T=new B.P("Pesquisas Prontas, STF","Temas organizados pelo Supremo Tribunal Federal")
D.d6e=new B.P("Pesquisas Prontas, STJ","Colet\xe2neas tem\xe1ticas do Superior Tribunal de Justi\xe7a")
D.aMe=new B.hf(2,null,null,null,null,A.aq,null,null,null,null)
D.djv=new B.a0(16,16,D.aMe,null)
D.dGb=new B.z("A IA est\xe1 preparando a explica\xe7\xe3o\u2026",null,A.lf,null,null,null,null,null,null,null,null)
D.bL4=x([D.djv,A.ai,D.dGb],y.p)
D.ddy=new B.aW(A.I,A.d,A.e,A.j,null,A.i,null,0,D.bL4,null)
D.aMp=new B.hf(2,null,null,null,null,A.bz,null,null,null,null)
D.dkd=new B.a0(16,16,D.aMp,null)
D.aSE=new B.A(1,0.6549019607843137,0.9529411764705882,0.8156862745098039,A.p)
D.dq7=new B.n(!0,D.aSE,null,null,null,null,12.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dKG=new B.z("Refinando com IA para melhor leitura\u2026",null,D.dq7,null,null,null,null,null,null,null,null)
D.bGs=x([D.dkd,A.ai,D.dKG],y.p)
D.ddQ=new B.aW(A.I,A.d,A.e,A.j,null,A.i,null,0,D.bGs,null)
D.cEW={de:0,da:1,do:2,das:3,dos:4,e:5}
D.dgJ=new B.cd(D.cEW,6,B.ao("cd<e>"))
D.aMr=new B.hf(2.2,null,null,null,null,A.f,null,null,null,null)
D.djy=new B.a0(20,20,D.aMr,null)
D.doq=new B.n(!0,A.f,null,null,null,null,13.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dos=new B.n(!0,A.fe,null,null,null,null,10.5,A.D,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dot=new B.n(!0,A.z,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dqe=new B.n(!0,A.a_,null,null,null,null,11,A.K,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.drb=new B.n(!0,A.a_,null,null,null,null,11,A.D,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dsA=new B.n(!0,A.bz,null,null,null,null,9,A.K,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aQF=new B.A(1,0.00784313725490196,0.17254901960784313,0.13333333333333333,A.p)
D.dt6=new B.n(!0,D.aQF,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.duN=new B.n(!0,A.f,null,null,null,null,14,A.K,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.as8=new B.n(!0,A.f,null,null,null,null,21,A.K,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dvS=new B.n(!0,A.fe,null,null,null,null,10.5,A.D,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aso=new B.n(!0,A.f,null,null,null,null,18,A.K,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dwK=new B.n(!0,A.eH,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dy3=new B.n(!0,A.f,null,null,null,null,11,A.K,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dyn=new B.n(!0,A.z,null,null,null,null,11,A.K,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dz1=new B.n(!0,A.cw,null,null,null,null,null,A.K,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dz6=new B.n(!0,A.f,null,null,null,null,9,A.K,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dzp=new B.n(!0,A.a_,null,null,null,null,10,A.D,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dBP=new B.n(!0,A.f,null,null,null,null,16.5,A.D,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dEm=new B.z("Nenhum ac\xf3rd\xe3o extra\xeddo",null,A.rI,null,null,null,null,null,null,null,null)
D.dFo=new B.z("Nenhum tema dispon\xedvel ainda",null,A.zB,null,null,null,null,null,null,null,null)
D.duw=new B.n(!0,A.f,null,null,null,null,24,A.K,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dJJ=new B.z("JURISPRUD\xcaNCIA EM TESES",null,D.duw,A.H,null,null,null,null,null,null,null)
D.dK8=new B.z("O portal oficial do Corpus927 (ENFAM/STJ) est\xe1 temporariamente inst\xe1vel ou fora do ar. Consulte as decis\xf5es e ac\xf3rd\xe3os para este artigo diretamente nos tribunais:",null,E.Ru,null,null,null,null,null,null,null,null)
D.dun=new B.n(!0,A.eH,null,null,null,null,13,A.K,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dPX=new B.z("Erro ao carregar ac\xf3rd\xe3os",null,D.dun,null,null,null,null,null,null,null,null)
D.dQH=new B.z("indispon\xedvel",null,A.pj,null,null,null,null,null,null,null,null)
D.dRA=new B.z("A jurisprud\xeancia da Constitui\xe7\xe3o Federal (e de algumas leis) n\xe3o \xe9 indexada pelo Corpus927. Consulte diretamente os portais oficiais do STF e STJ para este artigo:",null,E.Ru,null,null,null,null,null,null,null,null)
D.dSd=new B.z("Voc\xea ainda pode consultar diretamente no portal oficial.",null,A.bs,A.H,null,null,null,null,null,null,null)
D.dST=new B.z("Jurisprud\xeancia",null,A.rJ,null,null,null,null,null,null,null,null)
D.dsB=new B.n(!0,A.bj,null,null,null,null,11,A.K,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dTi=new B.z("EXPLICA\xc7\xc3O DA IA",null,D.dsB,null,null,null,null,null,null,null,null)})()};
(a=>{a["+R17QKmB2jjpFoPCJNHubNxGQLw="]=a.current})($__dart_deferred_initializers__);