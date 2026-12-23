((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,A,C={
jb(d){var x=d==null?null:A.b.u(J.a1(d))
return x==null?"":x},
aT9(d){var x
if(typeof d=="number")x=A.l.ab(d)
else{x=B.bn(C.jb(d),null)
if(x==null)x=0}return x},
e1a(d){var x,w,v,u,t=C.jb(d.h(0,"id")),s=C.jb(d.h(0,"titulo")),r=C.jb(d.h(0,"numero_processo")),q=C.jb(d.h(0,"conteudo")),p=B.a([],y.s),o=y.g.a(d.h(0,"teses"))
o=J.ai(o==null?A.dN:o)
while(o.t()){x=o.gC(o)
w=x==null?null:A.b.u(J.a1(x))
p.push(w==null?"":w)}o=y.U
p=B.B(new B.S(p,new C.bdr(),o),o.i("G.E"))
o=C.jb(d.h(0,"tese"))
w=C.jb(d.h(0,"ementa"))
v=C.jb(d.h(0,"descricao"))
u=C.jb(d.h(0,"situacao"))
C.jb(d.h(0,"data_publicacao"))
return new C.FS(t,s,r,q,p,o,w,v,u,C.jb(d.h(0,"url_origem")))},
e19(d){var x,w,v,u,t=C.jb(d.h(0,"codigo")),s=C.jb(d.h(0,"label")),r=C.jb(d.h(0,"tribunal")),q=B.a([],y.G),p=y.g.a(d.h(0,"itens"))
p=J.ai(p==null?A.dN:p)
x=y.f
w=y.N
v=y.z
while(p.t()){u=p.gC(p)
if(x.b(u))q.push(C.e1a(J.cK(u,w,v)))}return new C.ut(t,s,r,q)},
e3n(d){return C.dFr(d)},
dFr(d){var x,w,v,u,t,s=J.O(d),r=C.jb(s.h(d,"id"))
C.jb(s.h(d,"tribunal"))
x=C.jb(s.h(d,"ramo"))
w=C.jb(s.h(d,"assunto"))
v=C.jb(s.h(d,"titulo"))
u=C.jb(s.h(d,"slug"))
t=C.jb(s.h(d,"query_url"))
C.aT9(s.h(d,"ordem"))
return new C.te(r,x,w,v,u,t)},
e6I(d){var x,w,v,u=J.O(d)
C.jb(u.h(d,"id"))
C.jb(u.h(d,"tribunal"))
x=C.aT9(u.h(d,"edicao"))
w=C.jb(u.h(d,"titulo"))
v=C.jb(u.h(d,"ramo"))
C.jb(u.h(d,"data_publicacao"))
return new C.Dh(x,w,v,C.aT9(u.h(d,"total_teses")))},
e6J(d){var x=J.O(d)
C.jb(x.h(d,"id"))
C.aT9(x.h(d,"edicao"))
return new C.Di(C.aT9(x.h(d,"numero")),C.jb(x.h(d,"tese")),C.jb(x.h(d,"julgados")))},
dPk(d){var x,w,v,u,t,s,r,q
if(d.length===0)return""
if(!A.b.k(d,"_")){x=B.Q("[a-z\xe0\xe1\xe2\xe3\xe9\xea\xed\xf3\xf4\xf5\xfa\xe7]",!0,!1,!1,!1)
x=x.b.test(d)}else x=!1
if(x)return d
x=y.s
w=y.U
v=B.B(new B.S(B.a(d.split("_"),x),new C.dnE(),w),w.i("G.E"))
if(v.length===0)return d
u=new C.dnF()
t=new C.dnG()
s=B.a([],x)
for(r=0;r<v.length;++r){q=v[r]
if(u.$1(q)&&r===0)s.push(q)
else if(D.dkF.k(0,q.toLowerCase()))s.push(q.toLowerCase())
else s.push(t.$1(q))}if(u.$1(A.c.gP(s))&&s.length>1)return A.c.gP(s)+", "+B.c5(s,1,null,y.N).a4(0," ")
return A.c.a4(s," ")},
aTE(d,e,f){var x=B.hy(1,A.b.u('"art. '+f+'" '+e),A.aT,!0)
switch(d){case"stf":return"https://jurisprudencia.stf.jus.br/pages/search?base=acordaos&sinonimo=true&plural=true&page=1&pageSize=10&queryString="+x+"&sort=_score&sortBy=desc"
case"stj":return"https://scon.stj.jus.br/SCON/pesquisar.jsp?b=ACOR&livre="+x
default:return"https://www.jusbrasil.com.br/jurisprudencia/busca?q="+x}},
egT(d){var x,w,v,u,t,s,r,q=B.D(y.N,y.Q)
for(x=d.length,w=0;w<d.length;d.length===x||(0,B.J)(d),++w){v=d[w]
J.bm(q.bn(0,v.c,new C.dhp()),v)}x=q.$ti.i("bl<1>")
u=B.B(new B.bl(q,x),x.i("G.E"))
A.c.eL(u)
x=B.a([],y.D)
for(t=u.length,w=0;w<u.length;u.length===t||(0,B.J)(u),++w){s=u[w]
r=q.h(0,s)
r.toString
x.push(new B.P(s,r))}return x},
dQ9(d){return A.b.u(B.fC(d,B.Q("\\*\\*([^*]+)\\*\\*",!0,!1,!1,!1),new C.dpA(),null))},
dQ4(d){var x,w,v,u,t,s,r,q=d.Q
q=q.length!==0?q:d.w
x=A.b.u(q)
q=y.N
w=B.Z(["ementa","","tema","","tese",""],q,q)
if(x.length===0)return w
for(q=B.Q("\\*\\*(Ementa|Tema|Tese)\\*\\*\\s*([\\s\\S]*?)(?=\\n\\s*\\*\\*(?:Ementa|Tema|Tese)\\*\\*|$)",!1,!1,!1,!1).iU(0,x),q=new B.nR(q.a,q.b,q.c),v=y.F,u=!1;q.t();u=!0){t=q.d
s=(t==null?v.a(t):t).b
r=s[1].toLowerCase()
s=s[2]
s.toString
w.m(0,r,C.dQ9(s))}if(!u)w.m(0,"ementa",C.dQ9(x))
return w},
epV(d){var x,w,v,u,t=null,s=A.b.ek(d,B.Q("(\\*\\*[^*]+\\*\\*)",!0,!1,!1,!1)),r=B.a([],y.n)
for(x=s.length,w=0;w<s.length;s.length===x||(0,B.J)(s),++w){v=s[w]
if(A.b.S(v,"**")&&A.b.cV(v,"**")&&v.length>4){u=A.b.Y(v,2,v.length-2)
r.push(new B.bi(u,t,t,A.a4,t,t,t,t,t,t,D.dDc))}else if(v.length!==0)r.push(new B.bi(v,t,t,A.a4,t,t,t,t,t,t,t))}return B.ey(B.bt(r,t,t,t,t,t,t,t,t,t,t),t,t,t,B.a5(t,t,A.f.j(0.9),t,t,t,t,t,t,t,t,12.5,t,t,t,t,1.6,!0,t,t,t,t,t,t,t,t),t)},
enq(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=new C.dod(),k=new C.doe(),j=B.a([new B.P(e,16),D.d4f],y.m)
for(x=d.length,w=0;w<d.length;d.length===x||(0,B.J)(d),++w){v=d[w]
u=A.b.u(v.b)
if(u.length===0)continue
j.push(new B.P(v.a.toUpperCase(),11))
for(v=k.$2(u,92),u=v.length,t=0;t<v.length;v.length===u||(0,B.J)(v),++t)j.push(new B.P(v[t],11))
j.push(D.d5y)}s=B.a([],y.E)
for(r=0;x=j.length,r<x;r=q){q=r+46
s.push(A.c.dP(j,r,q>x?x:q))}if(s.length===0)s.push(D.c6P)
x=y.s
p=B.a([],x)
p.push("<< /Type /Catalog /Pages 2 0 R >>")
x=B.a([],x)
for(r=0;r<s.length;++r)x.push(""+(4+r*2)+" 0 R")
p.push("<< /Type /Pages /Kids ["+A.c.a4(x," ")+"] /Count "+s.length+" >>")
p.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>")
for(r=0;r<s.length;++r){p.push("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R >> >> /Contents "+(5+r*2)+" 0 R >>")
for(x=s[r],v=x.length,w=0,u="BT /F1 11 Tf 48 794 Td 15 TL\n";w<x.length;x.length===v||(0,B.J)(x),++w,u=o){o=x[w]
o=u+("/F1 "+o.b+" Tf ("+B.m(l.$1(o.a))+") Tj T*\n")}x=u+"ET"
n=x.charCodeAt(0)==0?x:x
p.push("<< /Length "+A.fA.bR(n).length+" >>\nstream\n"+n+"\nendstream")}m=B.a([],y._)
for(r=0,x="%PDF-1.4\n";r<p.length;r=q){m.push(A.fA.bR(x.charCodeAt(0)==0?x:x).length)
q=r+1
x+=""+q+" 0 obj\n"+p[r]+"\nendobj\n"}v=A.fA.bR(x.charCodeAt(0)==0?x:x)
u=""+(p.length+1)
x+="xref\n0 "+u+"\n0000000000 65535 f \n"
for(o=m.length,w=0;w<o;++w)x+=A.b.aS(A.m.n(m[w]),10,"0")+" 00000 n \n"
x+="trailer\n<< /Size "+u+" /Root 1 0 R >>\nstartxref\n"+v.length+"\n%%EOF"
return new Uint8Array(B.iE(A.fA.bR(x.charCodeAt(0)==0?x:x)))},
FS:function FS(d,e,f,g,h,i,j,k,l,m){var _=this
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
bdr:function bdr(){},
ut:function ut(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a4x:function a4x(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
te:function te(d,e,f,g,h,i){var _=this
_.a=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i},
Ez:function Ez(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
Dh:function Dh(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.r=g},
Di:function Di(d,e,f){this.c=d
this.d=e
this.e=f},
dnE:function dnE(){},
dnF:function dnF(){},
dnG:function dnG(){},
dnH:function dnH(){},
dhp:function dhp(){},
dpA:function dpA(){},
dod:function dod(){},
doe:function doe(){},
qg(d){var x=d==null?null:A.b.u(J.a1(d))
return x==null?"":x},
dwB(d){var x
if(typeof d=="number")x=A.l.ab(d)
else{x=B.bn(C.qg(d),null)
if(x==null)x=0}return x},
IY(d){var x=0,w=B.k(y.H),v,u
var $async$IY=B.f(function(e,f){if(e===1)return B.h(f,w)
for(;;)switch(x){case 0:u=B.j5(d)
if(u==null){x=1
break}x=3
return B.b(B.hp(u,A.dE,null),$async$IY)
case 3:case 1:return B.i(v,w)}})
return B.j($async$IY,w)},
alv(d,e){var x=0,w=B.k(y.H)
var $async$alv=B.f(function(f,g){if(f===1)return B.h(g,w)
for(;;)switch(x){case 0:x=2
return B.b(B.mT(new B.lz(e)),$async$alv)
case 2:if(d.e!=null)d.X(y.q).f.ar(B.bW(null,null,null,null,null,A.r,null,B.c("Copiado",null,null,null,null,null,null,null,null,null),null,A.a3,null,null,null,null,null,null,null,null,null,null))
return B.i(null,w)}})
return B.j($async$alv,w)},
Ea(d){var x=0,w=B.k(y.I),v,u,t,s,r,q,p,o
var $async$Ea=B.f(function(e,f){if(e===1)return B.h(f,w)
for(;;)switch(x){case 0:x=3
return B.b(d.aT(0,A.BH),$async$Ea)
case 3:p=f
o=B.a([],y.Y)
for(u=J.ai(y.j.a(p)),t=y.f,s=y.N,r=y.z;u.t();){q=u.gC(u)
if(t.b(q))o.push(J.cK(q,s,r))}v=o
x=1
break
case 1:return B.i(v,w)}})
return B.j($async$Ea,w)},
aTf(d){var x,w,v,u,t=y.f
if(t.b(d))return J.cK(d,y.N,y.z)
if(typeof d=="string"&&d.length!==0)try{x=A.V.bB(0,d,null)
if(t.b(x)){t=J.cK(x,y.N,y.z)
return t}}catch(u){w=B.W(u)
v=B.al(u)}return A.bX},
Qt(d,e,f,g,h,i,j){return C.eic(d,e,f,g,h,i,j)},
eic(b3,b4,b5,b6,b7,b8,b9){var x=0,w=B.k(y.Z),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2
var $async$Qt=B.f(function(c0,c1){if(c0===1){t.push(c1)
x=u}for(;;)switch(x){case 0:a8=B.jS(b7,0,b7.length,A.aT,!1)
a9=A.b.u(B.a4(a8,"Art.",""))
a8=y.N
d=B.dN([b9,b9.toLowerCase()],a8)
a0=b5.length!==0
if(a0)d.E(0,b5)
if(b8.length!==0)d.E(0,b8)
if(a0)d.E(0,"estatuto-"+b5)
if(a0)d.E(0,"lei-"+b5)
if(a0)d.E(0,"codigo-"+b5)
a1=B.B(d,d.$ti.c)
d=$.be().b
d===$&&B.d()
b2=J
x=3
return B.b(C.Ea(d.a7("jurisprudencia_leis_map").aQ(0,"corpus_lei_id, nome_exibicao, ativo").jW("slug_local",a1)),$async$Qt)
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
d=$.be()
a0=d.b
a0===$&&B.d()
x=11
return B.b(C.Ea(a0.a7("vade_mecum_leis").aQ(0,"slug, nome, numero_lei, ano_lei").nn("slug.eq."+b9+",tabela_nome.eq."+b9).cb(1)),$async$Qt)
case 11:p=c1
if(J.cq(p))q=J.eP(p)
a0=q
if(C.qg(a0==null?null:J.w(a0,"nome")).length!==0){a0=q
a3=C.qg(a0==null?null:J.w(a0,"nome"))}else a3=s
o=a3
a0=q
if(C.qg(a0==null?null:J.w(a0,"numero_lei")).length!==0){a0=q
a4=C.qg(a0==null?null:J.w(a0,"numero_lei"))}else{a0=B.Q("\\d[\\d.]*",!0,!1,!1,!1).bI(b3)
a4=a0==null?null:a0.b[0]}n=a4
d=d.b.ax
d===$&&B.d()
a0=q
a0=a0==null?null:J.w(a0,"ano_lei")
x=12
return B.b(d.qJ("corpus927-descobrir",B.Z(["slug_local",b9,"nome",o,"numero_lei",n,"ano_lei",a0,"apply",!0],a8,y.z)).aT(0,A.lP),$async$Qt)
case 12:m=c1
l=C.aTf(m.a)
k=J.w(l,"matched")
if(J.x(J.w(l,"confident"),!0)&&y.f.b(k)){r=C.dwB(J.w(k,"corpus_lei_id"))
s=J.ap(o)!==0?o:C.qg(J.w(k,"nome"))}else s=o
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
r=C.dwB(d.h(a2,"corpus_lei_id"))
if(C.qg(d.h(a2,"nome_exibicao")).length!==0)s=C.qg(d.h(a2,"nome_exibicao"))
case 5:j=B.aw(a8)
u=14
d=$.be().b
d===$&&B.d()
x=17
return B.b(C.Ea(d.a7("jurisprudencia_favoritos").aQ(0,"corpus_item_id").ah("slug_local",b9).ah("numero_artigo",a9)),$async$Qt)
case 17:i=c1
h=B.aw(a8)
for(d=J.ai(i);d.t();){g=d.gC(d)
a0=J.w(g,"corpus_item_id")
a0=a0==null?null:A.b.u(J.a1(a0))
if(a0==null)a0=""
J.bm(h,a0)}j=h
u=2
x=16
break
case 14:u=13
b1=t.pop()
f=B.W(b1)
e=B.al(b1)
x=16
break
case 13:x=2
break
case 16:if(J.x(r,-1)){v=new C.a4x(s,D.O4,0,!0,j)
x=1
break}h=$.be().b
h===$&&B.d()
h=h.ax
h===$&&B.d()
b2=C
x=18
return B.b(h.qJ("corpus927-fetch",B.Z(["corpus_lei_id",r,"numero_artigo",a9,"force",b4],a8,y.K)).aT(0,A.Y6),$async$Qt)
case 18:l=b2.aTf(c1.a)
if(C.qg(l.h(0,"error")).length!==0)throw B.t(B.aO(C.qg(l.h(0,"error"))))
h=B.a([],y.a)
d=y.g.a(l.h(0,"categorias"))
d=J.ai(d==null?A.dN:d)
a0=y.f
a6=y.z
while(d.t()){a7=d.gC(d)
if(a0.b(a7))h.push(C.e19(J.cK(a7,a8,a6)))}v=new C.a4x(s,h,C.dwB(l.h(0,"total_itens")),!1,j)
x=1
break
case 1:return B.i(v,w)
case 2:return B.h(t.at(-1),w)}})
return B.j($async$Qt,w)},
dx5(d){var x=null,w=d==="STF"?A.aJ:A.an,v=w.j(0.18),u=B.o(6),t=B.a3(w.j(0.45),1)
return B.p(x,B.c(d,x,x,x,x,x,B.a5(x,x,w,x,x,x,x,x,x,x,x,10,x,x,A.J,x,x,!0,x,1,x,x,x,x,x,x),x,x,x),A.h,x,x,new B.q(v,x,t,u,x,x,A.k),x,x,x,x,A.hc,x,x,x)},
e6x(d,e,f,g,h,i){return new C.Hv(i,g,f,h,e,d,null)},
dMi(d,e,f,g,h,i,j,k,l){var x,w,v,u=null,t=B.a6(e,A.bm,y.w).w,s=y.p,r=B.a([B.ck(u,B.p(u,A.iK,A.h,u,u,new B.q(A.A.j(0.4),u,B.a3(A.f.j(0.25),1),u,u,u,A.ac),u,48,u,u,u,u,u,48),A.D,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.dfw(e),u,u,u,u,u,u,u,u,u,u,!1,A.aF),B.R(B.u(B.a([B.c(f.toUpperCase(),u,u,u,u,u,B.a5(u,u,A.f.j(0.7),u,u,u,u,u,u,u,u,10,u,u,u,u,u,!0,u,2.4,u,u,u,u,u,u),u,u,u),B.c(l.toUpperCase(),u,u,u,u,u,D.asY,u,u,u)],s),A.j,u,A.d,A.e,0,A.i),1)],s)
if(h!=null){x=i?u:h
w=A.A.j(0.25)
v=i?D.cQl:D.bjL
r.push(B.ck(u,B.p(u,v,A.h,u,u,new B.q(w,u,u,u,u,u,A.ac),u,44,u,u,u,u,u,44),A.D,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,u,u,u,u,u,u,u,u,!1,A.aF))}else r.push(A.aqm)
r=B.F(r,A.j,u,A.d,A.e,0,u,u)
x=A.f.j(0.15)
w=B.o(16)
v=B.a3(A.f.j(0.25),1)
w=B.a([B.p(u,B.ae(g,A.f,u,u,u,28),A.h,u,u,new B.q(x,u,v,w,u,u,A.k),u,56,u,u,u,u,u,56),A.y,B.c(k,u,u,u,u,u,A.pn,A.I,u,u)],s)
if(j.length!==0)A.c.v(w,B.a([A.af,B.c(j,u,u,u,u,u,B.a5(u,u,A.f.j(0.85),u,u,u,u,u,u,u,u,14,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),A.I,u,u)],s))
if(d!=null)A.c.v(w,B.a([A.aG,new B.b8(A.tj,d,u)],s))
return B.p(u,B.u(B.a([new B.y(new B.M(16,t.r.b+12,16,8),r,u),new B.y(D.Zx,B.u(w,A.j,u,A.d,A.e,0,A.i),u)],s),A.j,u,A.d,A.e,0,A.i),A.h,u,u,D.aFs,u,u,u,u,u,u,u,u)},
e6A(d){return new C.HD(d,null)},
e6D(d){return new C.HL(d,null)},
Hv:function Hv(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aOY:function aOY(d){var _=this
_.e=_.d=null
_.f=!0
_.r=!1
_.w="todos"
_.x=""
_.y=d
_.c=_.a=null},
cL3:function cL3(d,e){this.a=d
this.b=e},
cL4:function cL4(d,e){this.a=d
this.b=e},
cL5:function cL5(d,e){this.a=d
this.b=e},
cLq:function cLq(d){this.a=d},
cLr:function cLr(){},
cL_:function cL_(d,e){this.a=d
this.b=e},
cL0:function cL0(d,e){this.a=d
this.b=e},
cL1:function cL1(d){this.a=d},
cL2:function cL2(d){this.a=d},
cLh:function cLh(d){this.a=d},
cLg:function cLg(d,e){this.a=d
this.b=e},
cLi:function cLi(d){this.a=d},
cLj:function cLj(){},
cLk:function cLk(d){this.a=d},
cLl:function cLl(){},
cLm:function cLm(){},
cLn:function cLn(){},
cLp:function cLp(d,e){this.a=d
this.b=e},
cLo:function cLo(d,e){this.a=d
this.b=e},
cL6:function cL6(){},
cL7:function cL7(){},
cL8:function cL8(d,e){this.a=d
this.b=e},
cLa:function cLa(d){this.a=d},
cL9:function cL9(d){this.a=d},
cKY:function cKY(d,e){this.a=d
this.b=e},
cKX:function cKX(d,e){this.a=d
this.b=e},
cKV:function cKV(d){this.a=d},
cKW:function cKW(d){this.a=d},
cKU:function cKU(){},
cLc:function cLc(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cLd:function cLd(d,e,f){this.a=d
this.b=e
this.c=f},
cLe:function cLe(d,e,f){this.a=d
this.b=e
this.c=f},
cLf:function cLf(d,e){this.a=d
this.b=e},
cLb:function cLb(){},
cKZ:function cKZ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
OQ:function OQ(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
ac4:function ac4(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
bSm:function bSm(){},
bSj:function bSj(d){this.a=d},
bSk:function bSk(d,e){this.a=d
this.b=e},
bSl:function bSl(d){this.a=d},
bSo:function bSo(d){this.a=d},
bSp:function bSp(d){this.a=d},
bSq:function bSq(d,e,f){this.a=d
this.b=e
this.c=f},
bSn:function bSn(){},
dfw:function dfw(d){this.a=d},
HD:function HD(d,e){this.c=d
this.a=e},
aPe:function aPe(d){var _=this
_.d=null
_.e=""
_.f=d
_.c=_.a=null},
cXh:function cXh(d,e){this.a=d
this.b=e},
cXi:function cXi(d){this.a=d},
cXo:function cXo(d){this.a=d},
cXp:function cXp(d){this.a=d},
cXn:function cXn(d,e){this.a=d
this.b=e},
cXl:function cXl(d,e){this.a=d
this.b=e},
cXk:function cXk(d,e){this.a=d
this.b=e},
cXm:function cXm(d,e,f){this.a=d
this.b=e
this.c=f},
cXj:function cXj(d,e,f){this.a=d
this.b=e
this.c=f},
NN:function NN(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aPd:function aPd(){var _=this
_.d=null
_.e=!0
_.f=null
_.r=!1
_.c=_.a=_.w=null},
cXa:function cXa(d,e){this.a=d
this.b=e},
cXb:function cXb(d){this.a=d},
cX7:function cX7(d){this.a=d},
cX8:function cX8(d,e){this.a=d
this.b=e},
cX9:function cX9(d){this.a=d},
cXg:function cXg(d){this.a=d},
cXc:function cXc(d){this.a=d},
cXd:function cXd(d){this.a=d},
cXe:function cXe(d,e,f){this.a=d
this.b=e
this.c=f},
cXf:function cXf(d){this.a=d},
cX6:function cX6(d,e){this.a=d
this.b=e},
cX5:function cX5(d){this.a=d},
cX4:function cX4(d,e){this.a=d
this.b=e},
OO:function OO(d,e,f){this.c=d
this.d=e
this.a=f},
ac1:function ac1(){var _=this
_.d=$
_.e=!1
_.c=_.a=_.f=null},
bRE:function bRE(d){this.a=d},
bRF:function bRF(d,e){this.a=d
this.b=e},
bRG:function bRG(d){this.a=d},
bRC:function bRC(d){this.a=d},
bRD:function bRD(d){this.a=d},
bRB:function bRB(d,e,f){this.a=d
this.b=e
this.c=f},
bRA:function bRA(d,e,f){this.a=d
this.b=e
this.c=f},
bRq:function bRq(){},
bRr:function bRr(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bRs:function bRs(){},
bRt:function bRt(d,e,f){this.a=d
this.b=e
this.c=f},
bRp:function bRp(d,e){this.a=d
this.b=e},
bRu:function bRu(d,e,f){this.a=d
this.b=e
this.c=f},
bRo:function bRo(d,e,f){this.a=d
this.b=e
this.c=f},
bRv:function bRv(){},
bRw:function bRw(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bRx:function bRx(){},
bRy:function bRy(){},
bRz:function bRz(){},
bRH:function bRH(d){this.a=d},
bRI:function bRI(d){this.a=d},
HL:function HL(d,e){this.c=d
this.a=e},
aPv:function aPv(){var _=this
_.d=null
_.e=""
_.c=_.a=null},
d5O:function d5O(d,e){this.a=d
this.b=e},
d5P:function d5P(d){this.a=d},
d5S:function d5S(d){this.a=d},
d5T:function d5T(d){this.a=d},
d5U:function d5U(d){this.a=d},
d5R:function d5R(d,e){this.a=d
this.b=e},
d5Q:function d5Q(d,e){this.a=d
this.b=e},
d5N:function d5N(d,e){this.a=d
this.b=e},
Pa:function Pa(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aGa:function aGa(){var _=this
_.d=null
_.e=""
_.c=_.a=null},
c0h:function c0h(d,e){this.a=d
this.b=e},
c0i:function c0i(d){this.a=d},
c0k:function c0k(d){this.a=d},
c0l:function c0l(d){this.a=d},
c0m:function c0m(d){this.a=d},
c0j:function c0j(d,e){this.a=d
this.b=e},
abo:function abo(d,e,f){this.c=d
this.d=e
this.a=f},
aCQ:function aCQ(){var _=this
_.e=_.d=!1
_.c=_.a=null},
bPe:function bPe(d,e){this.a=d
this.b=e},
bPc:function bPc(d){this.a=d},
bPd:function bPd(d){this.a=d},
bPa:function bPa(d){this.a=d},
bPf:function bPf(d){this.a=d},
bPb:function bPb(d){this.a=d}},D,F,E,G,H,I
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
C.FS.prototype={
gqW(){var x=this.f
if(!(x.length!==0)){x=this.e
x=x.length===0?"":A.c.gP(x)}return x},
gvr(){var x=this.w
if(!(x.length!==0)){x=this.e
x=x.length>1?x[1]:""}return x}}
C.ut.prototype={}
C.a4x.prototype={}
C.te.prototype={}
C.Ez.prototype={}
C.Dh.prototype={}
C.Di.prototype={}
C.Hv.prototype={
M(){return new C.aOY(B.aw(y.N))}}
C.aOY.prototype={
gux(){var x,w=this.d
w=w==null?null:w.a
if(w==null){w=this.a
x=w.e
w=x.length!==0?x:w.c}return w},
a0(){this.a5()
this.Gt(!1)},
Gt(d){return this.bb9(d)},
bb9(d){var x=0,w=B.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$Gt=B.f(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:s.l(new C.cL3(s,d))
u=4
p=s.a
o=p.c
n=p.d
m=p.e
l=p.f
k=p.r
x=7
return B.b(C.Qt(p.w,d,k,m,n,l,o),$async$Gt)
case 7:j=f
r=j
if(s.c==null){x=1
break}s.l(new C.cL4(s,r))
u=2
x=6
break
case 4:u=3
h=t.pop()
q=B.W(h)
if(s.c==null){x=1
break}s.l(new C.cL5(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return B.i(v,w)
case 2:return B.h(t.at(-1),w)}})
return B.j($async$Gt,w)},
bjc(d){var x,w,v=A.b.u(this.x).toLowerCase()
if(v.length===0)return!0
x=!0
if(!A.b.k(d.b.toLowerCase(),v))if(!A.b.k(d.c.toLowerCase(),v)){w=d.d
if(!A.b.k(w.toLowerCase(),v))if(!A.b.k(d.gqW().toLowerCase(),v)){x=d.r
x=x.length!==0?x:w
x=A.b.k(x.toLowerCase(),v)}}return x},
gbKS(){var x,w,v,u,t,s=this.d,r=s==null?null:s.b
if(r==null)r=D.O4
s=B.a([],y.a)
for(x=r.length,w=0;w<r.length;r.length===x||(0,B.J)(r),++w){v=r[w]
u=this.w
if(u==="todos"||u==="favoritos"||v.c===u){u=v.d
t=B.T(u).i("S<1>")
u=B.B(new B.S(u,new C.cLq(this),t),t.i("G.E"))
s.push(new C.ut(v.a,v.b,v.c,u))}}x=y.M
s=B.B(new B.S(s,new C.cLr(),x),x.i("G.E"))
return s},
gbIT(){var x,w,v,u,t,s=B.D(y.N,y.r),r=this.d
r=r==null?null:r.b
if(r==null)r=D.O4
x=r.length
w=0
for(;w<r.length;r.length===x||(0,B.J)(r),++w){v=r[w]
u=v.c
t=s.h(0,u)
if(t==null)t=0
s.m(0,u,t+v.d.length)}return s},
LN(d,e){return this.b64(d,e)},
b64(d,e){var x=0,w=B.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$LN=B.f(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:n=$.be()
m=n.b
m===$&&B.d()
p=m.gaO().e.a
p=(p==null?null:p.r)==null
if(p){s.c.X(y.q).f.ar(B.bW(null,null,null,null,null,A.r,null,B.c("Fa\xe7a login para favoritar",null,null,null,null,null,null,null,null,null),null,A.a3,null,null,null,null,null,null,null,null,null,null))
x=1
break}m=m.gaO().e.a
r=(m==null?null:m.r).a
m=e.a
q=B.bn(m,null)
u=4
p=s.y.k(0,m)
n=n.b
x=p?7:9
break
case 7:n=n.a7("jurisprudencia_favoritos").hc(0).ah("user_id",r)
p=q
x=10
return B.b(n.ah("corpus_item_id",p==null?m:p),$async$LN)
case 10:s.l(new C.cL_(s,e))
x=8
break
case 9:n=n.a7("jurisprudencia_favoritos")
m=s.a
p=m.c
m=m.d
m=B.jS(m,0,m.length,A.aT,!1)
x=11
return B.b(n.ex(0,B.Z(["user_id",r,"corpus_item_id",q,"categoria",d.b,"titulo",e.b,"conteudo",e.d,"url_origem",e.z,"slug_local",p,"numero_artigo",A.b.u(B.a4(m,"Art.",""))],y.N,y.X)),$async$LN)
case 11:s.l(new C.cL0(s,e))
n=s.c
if(n!=null)n.X(y.q).f.ar(B.bW(null,null,null,null,null,A.r,null,B.c("Adicionado aos favoritos",null,null,null,null,null,null,null,null,null),null,A.a3,null,null,null,null,null,null,null,null,null,null))
case 8:u=2
x=6
break
case 4:u=3
l=t.pop()
n=s.c
if(n!=null)n.X(y.q).f.ar(B.bW(null,null,null,null,null,A.r,null,B.c("N\xe3o foi poss\xedvel favoritar agora",null,null,null,null,null,null,null,null,null),null,A.a3,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return B.i(v,w)
case 2:return B.h(t.at(-1),w)}})
return B.j($async$LN,w)},
B(d){var x=null,w=B.a6(d,A.X,y.w).w.a.a>=1024?56:16,v=this.bab()
return B.bM(x,A.Q,B.u(B.a([v,B.R(this.f?D.aMt:B.bw(!0,x,B.a([B.aT(new B.b8(A.pI,this.be5(),x),x,x,x)],y.p),x,x,new B.M(w,16,w,96),x,x,A.C,!1),1)],y.p),A.j,x,A.d,A.e,0,A.i),x,x,x,x)},
bab(){var x,w,v,u,t,s=this,r=null,q=s.c
q.toString
q=B.a6(q,A.bm,y.w).w
x=B.aL(!1,A.B,!0,r,B.ar(!1,r,!0,A.QJ,A.au,!0,r,r,r,r,r,r,r,r,r,r,r,new C.cL1(s),r,r,r,r,r,r,r),A.h,A.v,0,r,r,A.au,r,r,A.N)
w=C.dPk(s.gux())
v=s.a.d
v=B.jS(v,0,v.length,A.aT,!1)
u=y.p
v=B.R(B.u(B.a([D.dXf,B.c(w+", Art. "+A.b.u(B.a4(v,"Art.","")),r,1,A.u,r,r,A.bw,r,r,r)],u),A.j,r,A.aj,A.e,0,A.i),1)
w=s.r
t=w?r:new C.cL2(s)
return B.p(r,new B.b8(A.h7,B.F(B.a([A.du,x,v,B.aQ(r,r,r,r,w?D.dnu:D.bhc,r,r,t,r,r,r,"Atualizar cache",r),A.O],u),A.j,r,A.d,A.e,0,r,r),r),A.h,r,r,D.aFP,r,r,r,r,new B.M(0,q.r.b,0,0),r,r,r)},
be5(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h="Art.",g="Buscar ac\xf3rd\xe3os sobre este artigo"
if(j.e!=null)return j.bbE()
x=j.d
if(x==null)return A.bh
if(x.d){w=B.o(16)
v=B.a3(A.je,1)
u=j.gux()
t=j.a.d
t=B.jS(t,0,t.length,A.aT,!1)
s=y.p
t=B.F(B.a([D.bf3,A.O,B.R(B.c(u+", Art. "+A.b.u(B.a4(t,h,"")),i,i,i,i,i,A.fH,i,i,i),1)],s),A.j,i,A.d,A.e,0,i,i)
u=j.gux()
r=j.a.d
r=B.jS(r,0,r.length,A.aT,!1)
u=j.Mv("STF",g,C.aTE("stf",u,A.b.u(B.a4(r,h,""))),A.aJ)
r=j.gux()
q=j.a.d
q=B.jS(q,0,q.length,A.aT,!1)
return B.p(i,B.u(B.a([t,A.y,D.dVX,A.ak,u,A.a0,j.Mv("STJ",g,C.aTE("stj",r,A.b.u(B.a4(q,h,""))),A.an)],s),A.n,i,A.d,A.e,0,A.i),A.h,i,i,new B.q(A.v,i,v,w,i,i,A.k),i,i,i,i,A.as,i,i,i)}p=j.gbKS()
o=j.gbIT()
w=x.c
v=""+w
u=B.bt(i,i,i,i,i,i,i,i,i,A.ep,v+" ")
t=y.p
u=B.a([B.F(B.a([D.bgY,A.aS,B.ey(B.bt(B.a([u,B.bt(i,i,i,i,i,i,i,i,i,A.bO,w===1?"resultado":"resultados")],y.R),i,i,i,i,i,i,i,i,i,i),i,i,i,i,i),A.bv,D.bin,A.bM,B.c(""+j.y.a,i,i,i,i,i,A.bw,i,i,i)],t),A.j,i,A.d,A.e,0,i,i),A.y],t)
if(o.a!==0||j.y.a!==0){w=B.o(999)
s=B.a3(D.og,1)
v=B.a([j.aEu("todos","Todos \xb7 "+v)],t)
for(r=new B.bu(o,B.I(o).i("bu<1,2>")).gR(0);r.t();){n=r.d
q=n.a
v.push(j.aEv(q,q+" \xb7 "+n.b,q))}v.push(j.aEu("favoritos","\u2665 "+j.y.a))
A.c.v(u,B.a([B.dy(B.p(i,B.F(v,A.j,i,A.d,A.e,0,i,i),A.h,i,i,new B.q(A.v,i,s,w,i,i,A.k),i,i,i,i,A.ee,i,i,i),i,A.D,i,i,i,i,!1,A.F),A.y],t))}w=B.a5(i,i,A.f.j(0.45),i,i,i,i,i,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i)
u.push(B.cL(i,A.t,!1,i,!0,A.r,i,B.cP(),i,i,i,i,i,i,2,B.e7(i,new B.c2(4,B.o(999),D.Ay),i,A.oq,i,i,i,i,!0,new B.c2(4,B.o(999),D.Ay),i,i,i,i,i,A.v,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,w,"Buscar por ementa, processo\u2026",i,i,i,i,i,i,i,i,i,i,!0,!0,!1,i,D.a14,i,i,i,i,i,i,i,i,i,i,i,i,i),A.D,!0,i,i,!0,i,!1,i,A.aN,i,i,i,i,i,i,i,i,i,1,i,i,!1,"\u2022",i,new C.cLh(j),i,i,i,!1,i,i,!1,i,!0,i,A.as,i,i,i,i,i,i,i,i,i,i,i,A.im,!0,A.ah,i,A.aY,i,i,i,i))
u.push(A.aG)
if(p.length===0){w=B.ae(A.c7,A.a_.j(0.45),i,i,i,40)
u.push(new B.y(A.Yu,B.u(B.a([w,A.y,B.c(j.w==="favoritos"?"Nenhum favorito ainda.":"Nenhuma jurisprud\xeancia encontrada para este artigo.",i,i,i,i,i,A.rK,A.I,i,i)],t),A.j,i,A.d,A.e,0,A.i),i))}else for(w=j.byj(p),v=w.length,s=B.T(p).i("S<1>"),m=0;m<w.length;w.length===v||(0,B.J)(w),++m){l=w[m]
r=B.a([new B.aW(A.F,A.d,A.e,A.j,i,A.i,i,0,B.a([C.dx5(l),A.ag,D.ZW,A.ag,B.c(""+new B.S(p,new C.cLi(l),s).cO(0,0,new C.cLj())+" itens",i,i,i,i,i,A.db,i,i,i)],t),i),A.a0],t)
for(q=A.c.gR(p),k=new B.j7(q,new C.cLk(l));k.t();)A.c.v(r,B.a([j.bbC(q.gC(0)),A.M],t))
r.push(A.ak)
A.c.v(u,r)}return B.u(u,A.n,i,A.d,A.e,0,A.i)},
byj(d){var x=new B.a2(d,new C.cLl(),B.T(d).i("a2<1,e>")).dA(0),w=B.B(x,B.I(x).c)
A.c.bG(w,new C.cLm())
return w},
aEv(d,e,f){var x,w,v,u=null,t=this.w===d,s=f!=null
if(s)x=f==="STF"?A.aJ:A.an
else x=A.bQ
w=t?x:A.G
v=B.o(999)
if(t)s=s?A.f:A.A
else s=A.a_
return B.ck(u,B.p(A.w,B.c(e,u,u,u,u,u,B.a5(u,u,s,u,u,u,u,u,u,u,u,13,u,u,A.Y,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),A.h,u,u,new B.q(w,u,u,v,u,u,A.k),u,36,u,u,A.qp,u,u,u),A.D,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.cLp(this,d),u,u,u,u,u,u,u,u,u,u,!1,A.aF)},
aEu(d,e){return this.aEv(d,e,null)},
bbC(d){var x,w,v,u,t=null,s=d.d,r=new B.a2(s,new C.cL6(),B.T(s).i("a2<1,e>")).bH(0,new C.cL7()),q=B.jl(r,4,r.$ti.i("G.E")).a4(0," \xb7 ")
r=B.o(16)
x=B.a3(A.je,1)
w=y.p
v=B.a([B.c(d.b,t,1,A.u,t,t,A.mu,t,t,t)],w)
if(q.length!==0)A.c.v(v,B.a([A.aI,B.c(q,t,1,A.u,t,t,A.bw,t,t,t)],w))
v=B.R(B.u(v,A.n,t,A.d,A.e,0,A.i),1)
u=B.o(999)
return B.ck(t,B.p(t,B.F(B.a([v,A.ag,B.p(A.w,B.c(""+s.length,t,t,t,t,t,D.dCy,t,t,t),A.h,t,A.Uf,new B.q(A.bQ,t,t,u,t,t,A.k),t,24,t,t,E.ZH,t,t,t),A.bM,E.D9],w),A.j,t,A.d,A.e,0,t,t),A.h,t,t,new B.q(A.v,t,x,r,t,t,A.k),t,t,t,t,A.bu,t,t,t),A.D,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new C.cL8(this,d),t,t,t,t,t,t,t,t,t,t,!1,A.aF)},
Mv(d,e,f,g){var x=null,w=g.j(0.16),v=B.o(12),u=B.a3(g.j(0.45),1),t=y.p
return B.ck(x,B.p(x,B.F(B.a([B.R(B.u(B.a([B.c(d,x,x,x,x,x,B.a5(x,x,g,x,x,x,x,x,x,x,x,16,x,x,A.J,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),B.c(e,x,x,x,x,x,B.a5(x,x,g.j(0.85),x,x,x,x,x,x,x,x,12,x,x,x,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],t),A.n,x,A.d,A.e,0,A.i),1),B.ae(A.fU,g,x,x,x,18)],t),A.j,x,A.d,A.e,0,x,x),A.h,x,x,new B.q(w,x,u,v,x,x,A.k),x,x,x,x,A.ae,x,x,x),A.D,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cLa(f),x,x,x,x,x,x,x,x,x,x,!1,A.aF)},
bbE(){var x,w,v,u,t=this,s=null,r="Art.",q=A.lI.j(0.45),p=B.o(16),o=B.a3(A.ao.j(0.35),1),n=t.gux(),m=t.a.d
m=B.jS(m,0,m.length,A.aT,!1)
x=y.p
m=B.F(B.a([D.bjD,A.O,B.R(B.c(n+", Art. "+A.b.u(B.a4(m,r,"")),s,s,s,s,s,A.fH,s,s,s),1),B.eN(D.bdA,s,A.Sp,new C.cL9(t),s)],x),A.j,s,A.d,A.e,0,s,s)
n=t.gux()
w=t.a.d
w=B.jS(w,0,w.length,A.aT,!1)
n=t.Mv("STF","Pesquisar ac\xf3rd\xe3os no STF",C.aTE("stf",n,A.b.u(B.a4(w,r,""))),A.aJ)
w=t.gux()
v=t.a.d
v=B.jS(v,0,v.length,A.aT,!1)
w=t.Mv("STJ","Pesquisar ac\xf3rd\xe3os no STJ",C.aTE("stj",w,A.b.u(B.a4(v,r,""))),A.an)
v=t.gux()
u=t.a.d
u=B.jS(u,0,u.length,A.aT,!1)
return B.p(s,B.u(B.a([m,A.y,D.dOp,A.ak,n,A.a0,w,A.a0,t.Mv("Jusbrasil","Pesquisa unificada em todos os tribunais",C.aTE("jusbrasil",v,A.b.u(B.a4(u,r,""))),A.a_)],x),A.n,s,A.d,A.e,0,A.i),A.h,s,s,new B.q(q,s,o,p,s,s,A.k),s,s,s,s,A.as,s,s,s)},
b3u(d){var x=this.c
x.toString
B.d1(A.Q,null,new C.cKY(this,d),null,x,!0,!0,!0,A.d4,null,!1,!1,y.H)},
bbI(d,e,f){var x,w,v,u=this,t=null,s=u.y.k(0,e.a),r=B.o(16),q=B.a3(A.je,1),p=y.p,o=B.a([],p),n=e.b
if(n.length!==0)o.push(B.c(n,t,t,t,t,t,D.dG1,t,t,t))
n=e.x
if(n.length!==0){x=A.an.j(0.15)
w=B.o(999)
v=B.a3(A.an.j(0.35),1)
o.push(B.p(t,B.c(n.toUpperCase(),t,t,t,t,t,D.dsu,t,t,t),A.h,t,t,new B.q(x,t,v,w,t,t,A.k),t,t,t,t,A.KG,t,t,t))}o=B.a([B.cm(A.aB,o,A.aK,t,6,8)],p)
n=e.c
if(n.length!==0)A.c.v(o,B.a([A.af,B.c(n,t,t,t,t,t,A.hm,t,t,t)],p))
o=B.R(B.u(o,A.n,t,A.d,A.e,0,A.i),1)
n=s?"Remover favorito":"Favoritar"
x=s?A.cI:A.cg
o=B.a([B.F(B.a([o,B.aQ(t,t,t,t,B.ae(x,s?A.cv:A.a_,t,t,t,t),t,t,new C.cLc(u,d,e,f),t,t,t,n,t)],p),A.n,t,A.d,A.e,0,t,t)],p)
if(e.gvr().length!==0)A.c.v(o,B.a([A.ap,B.c(e.gvr(),t,t,t,t,t,B.a5(t,t,A.f.j(0.85),t,t,t,t,t,t,t,t,14,t,t,t,t,1.55,!0,t,t,t,t,t,t,t,t),t,t,t)],p))
o.push(A.y)
p=B.a([],p)
if(e.gqW().length!==0)p.push(B.R(u.asJ("Ver tese",A.c7,A.bQ,A.A,new C.cLd(u,d,e)),1))
if(e.gqW().length!==0){n=e.r
n=(n.length!==0?n:e.d).length!==0}else n=!1
if(n)p.push(A.O)
n=e.r
if((n.length!==0?n:e.d).length!==0)p.push(B.R(u.asJ("Ver ementa",A.bU,D.og,A.f,new C.cLe(u,d,e)),1))
p.push(A.O)
p.push(B.R(u.asK("Copiar",A.kL,A.G,A.f,new C.cLf(u,e),!0),1))
o.push(B.F(p,A.j,t,A.d,A.e,0,t,t))
return B.p(t,B.u(o,A.n,t,A.d,A.e,0,A.i),A.h,t,t,new B.q(A.v,t,q,r,t,t,A.k),t,t,t,t,A.ae,t,t,t)},
asK(d,e,f,g,h,i){var x=null,w=B.o(999),v=i?B.a3(D.wU,1):x
return B.ck(x,B.p(A.w,B.F(B.a([B.ae(e,g,x,x,x,16),A.aS,new B.bL(1,A.am,B.c(d,x,1,A.u,x,x,B.a5(x,x,g,x,x,x,x,x,x,x,x,13,x,x,A.Y,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),x)],y.p),A.j,x,A.d,A.H,0,x,x),A.h,x,x,new B.q(f,x,v,w,x,x,A.k),x,44,x,x,x,x,x,x),A.D,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,h,x,x,x,x,x,x,x,x,x,x,!1,A.aF)},
asJ(d,e,f,g,h){return this.asK(d,e,f,g,h,!1)},
azS(d,e,f){var x=this.c
x.toString
B.d1(A.Q,null,new C.cKZ(this,d,e,f),null,x,!0,!0,!0,A.d4,null,!1,!1,y.H)}}
C.OQ.prototype={
M(){return new C.ac4()}}
C.ac4.prototype={
gOW(){var x=this.a,w=x.e
return(w==="tese"||w==="ambos")&&x.d.gqW().length!==0},
gOV(){var x,w=this.a,v=w.e
if(!(v==="ementa"||v==="ambos"))return!1
w=w.d
x=w.r
x=x.length!==0?x:w.d
if(x.length===0)return!1
w=new C.bSm()
return!J.x(w.$1(x),w.$1(this.a.d.gqW()))},
gZz(){var x=this.a.e
if(x==="tese")x="Tese"
else x=x==="ementa"?"Ementa":"Inteiro teor"
return x},
Yk(){var x=0,w=B.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$Yk=B.f(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:s.l(new C.bSj(s))
u=4
o=$.be().b
o===$&&B.d()
o=o.ax
o===$&&B.d()
n=y.N
r=B.D(n,n)
J.br(r,"titulo",s.a.d.b)
J.br(r,"categoria",s.a.c.b)
J.br(r,"tribunal",s.a.c.c)
J.br(r,"numero_processo",s.a.d.c)
J.br(r,"situacao",s.a.d.x)
if(s.gOW())J.br(r,"tese",s.a.d.gqW())
if(s.gOV()){n=s.a.d
m=n.r
n=m.length!==0?m:n.d
J.br(r,"ementa",n)}J.br(r,"descricao",s.a.d.gvr())
J.br(r,"lei",s.a.f)
J.br(r,"artigo","Art. "+s.a.r)
x=7
return B.b(o.qJ("jurisprudencia-explicar",r).aT(0,A.lR),$async$Yk)
case 7:q=e
p=C.aTf(q.a)
if(C.qg(J.w(p,"error")).length!==0){r=B.aO(C.qg(J.w(p,"error")))
throw B.t(r)}if(s.c==null){x=1
break}s.l(new C.bSk(s,p))
u=2
x=6
break
case 4:u=3
k=t.pop()
if(s.c==null){x=1
break}s.l(new C.bSl(s))
s.c.X(y.q).f.ar(B.bW(null,null,null,null,null,A.r,null,B.c("Falha ao gerar explica\xe7\xe3o",null,null,null,null,null,null,null,null,null),null,A.a3,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return B.i(v,w)
case 2:return B.h(t.at(-1),w)}})
return B.j($async$Yk,w)},
WH(){var x=0,w=B.k(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m,l
var $async$WH=B.f(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
p=t.a
o=p.d.b
o=o.length===0?t.gZz():o+", "+t.gZz()
s=B.a([new B.P("Lei",p.f+", Art. "+p.r)],y.L)
p=t.a.d.c
if(p.length!==0)J.bm(s,new B.P("Processo",p))
if(t.a.d.gvr().length!==0)J.bm(s,new B.P("Descri\xe7\xe3o",t.a.d.gvr()))
if(t.gOW())J.bm(s,new B.P("Tese",t.a.d.gqW()))
if(t.gOV()){p=t.a.d
n=p.r
p=n.length!==0?n:p.d
J.bm(s,new B.P("Ementa",p))}p=t.a.d.z
if(p.length!==0)J.bm(s,new B.P("Fonte",p))
r=C.enq(s,o)
s=t.a
p=s.f
s=s.r
o=B.Q('[\\\\/:*?"<>|]',!0,!1,!1,!1)
s=B.a4("Jurisprud\xeancia - "+p+" - Art. "+s+".pdf",o," ")
p=B.Q("\\s+",!0,!1,!1,!1)
q=B.a4(s,p," ")
s=$.rw()
p=B.a([B.Xl(r,"application/pdf",q)],y.S)
o=B.a([q],y.s)
n=t.a
x=6
return B.b(s.hu(0,B.tq(o,p,null,"Jurisprud\xeancia, "+n.f+", Art. "+n.r)),$async$WH)
case 6:v=1
x=5
break
case 3:v=2
l=u.pop()
s=t.c
if(s!=null)s.X(y.q).f.ar(B.bW(null,null,null,null,null,A.r,null,B.c("Falha ao gerar PDF",null,null,null,null,null,null,null,null,null),null,A.a3,null,null,null,null,null,null,null,null,null,null))
x=5
break
case 2:x=1
break
case 5:return B.i(null,w)
case 1:return B.h(u.at(-1),w)}})
return B.j($async$WH,w)},
B(d){var x,w,v,u,t,s=this,r=null,q=s.a.d,p=B.a6(d,A.X,y.w).w,o=C.dx5(s.a.c.c),n=B.o(6),m=y.p
n=B.a([o,B.p(r,B.c(s.a.c.b,r,r,r,r,r,A.A0,r,r,r),A.h,r,r,new B.q(A.v,r,r,n,r,r,A.k),r,r,r,r,A.hc,r,r,r)],m)
o=q.x
if(o.length!==0){x=A.an.j(0.15)
w=B.o(999)
v=B.a3(A.an.j(0.35),1)
n.push(B.p(r,B.c(o.toUpperCase(),r,r,r,r,r,D.dA2,r,r,r),A.h,r,r,new B.q(x,r,v,w,r,r,A.k),r,r,r,r,A.KG,r,r,r))}o=B.cm(A.aB,n,A.aK,r,6,6)
n=q.b
o=B.a([o,A.a0,B.c(n.length===0?s.gZz():n+", "+s.gZz(),r,r,r,r,r,D.asI,r,r,r)],m)
if(q.gvr().length!==0)A.c.v(o,B.a([A.ap,B.c(q.gvr(),r,r,r,r,r,B.a5(r,r,A.f.j(0.8),r,r,r,r,r,r,r,r,14,r,r,r,r,1.5,!0,r,r,r,r,r,r,r,r),r,r,r)],m))
n=q.c
if(n.length!==0)A.c.v(o,B.a([A.ap,B.c(n,r,r,r,r,r,A.hm,r,r,r)],m))
o=B.F(B.a([B.R(B.u(o,A.n,r,A.d,A.e,0,A.i),1),B.aQ(r,r,r,r,A.eP,r,r,new C.bSo(d),r,r,r,"Fechar",r)],m),A.n,r,A.d,A.e,0,r,r)
n=B.a([],m)
if(s.gOW()){x=s.aE0("Tese")
w=B.o(12)
v=B.a3(A.je,1)
A.c.v(n,B.a([x,B.p(r,B.c(q.gqW(),r,r,r,r,r,B.a5(r,r,A.f.j(0.9),r,r,r,r,r,r,r,r,15,r,r,r,r,1.65,!0,r,r,r,r,r,r,r,r),r,r,r),A.h,r,r,new B.q(A.v,r,v,w,r,r,A.k),r,r,r,r,A.ae,r,r,r),A.cV],m))}if(s.gOV()){x=s.aE0("Ementa")
w=q.r
w=w.length!==0?w:q.d
A.c.v(n,B.a([x,B.c(w,r,r,r,r,r,B.a5(r,r,A.f.j(0.9),r,r,r,r,r,r,r,r,15,r,r,r,r,1.65,!0,r,r,r,r,r,r,r,r),r,r,r),A.cV],m))}if(!s.gOW()&&!s.gOV())n.push(D.cRo)
if(s.e||s.d!=null){x=B.F(B.a([D.ber,A.aS,D.dXG,A.ag,B.R(B.Br(A.ao.j(0.35),r,r),1)],m),A.j,r,A.d,A.e,0,r,r)
w=A.ao.j(0.06)
v=B.o(12)
u=B.a3(A.ao.j(0.35),1)
if(s.e&&s.d==null)t=D.dhr
else{t=s.d
if(t==null)t=""
t=B.c(t,r,r,r,r,r,B.a5(r,r,A.f.j(0.9),r,r,r,r,r,r,r,r,14,r,r,r,r,1.6,!0,r,r,r,r,r,r,r,r),r,r,r)}A.c.v(n,B.a([x,A.a0,B.p(r,t,A.h,r,r,new B.q(w,r,u,v,r,r,A.k),r,r,r,r,A.ae,r,r,r)],m))}n=B.R(B.bw(!0,r,n,r,r,D.b1n,r,r,A.C,!1),1)
x=B.a([],m)
if(q.z.length!==0)x.push(s.a9n("Abrir no site",A.fU,new C.bSp(q)))
x.push(s.a9n("Baixar PDF",A.qG,s.gb8h()))
x.push(s.aqY("Explicar",A.fz,s.e?r:s.gbir(),A.lI,A.bo))
x.push(s.a9n("Copiar tudo",A.kL,new C.bSq(s,q,d)))
return new B.a0(r,p.a.b*0.9,B.u(B.a([new B.y(D.Zh,o,r),A.op,n,B.p(r,B.cm(A.aB,x,A.aK,r,8,8),A.h,r,r,D.Ut,r,r,r,r,A.b5,r,r,r)],m),A.j,r,A.d,A.e,0,A.i),r)},
aE0(d){var x=null
return new B.y(A.bs,B.F(B.a([B.c(d.toUpperCase(),x,x,x,x,x,D.duh,x,x,x),A.ag,D.ZW],y.p),A.j,x,A.d,A.e,0,x,x),x)},
aqY(d,e,f,g,h){var x=null,w=h==null,v=w?A.G:h,u=B.o(10)
w=w?B.a3(D.wU,1):x
return B.ck(x,B.p(A.w,B.F(B.a([B.ae(e,g,x,x,x,16),A.aS,B.c(d,x,x,x,x,x,B.a5(x,x,g,x,x,x,x,x,x,x,x,13.5,x,x,A.Y,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],y.p),A.j,x,A.d,A.H,0,x,x),A.h,x,D.aEv,new B.q(v,x,w,u,x,x,A.k),x,44,x,x,A.qp,x,x,x),A.D,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,x,x,x,x,!1,A.aF)},
a9n(d,e,f){return this.aqY(d,e,f,A.f,null)}}
C.HD.prototype={
M(){return new C.aPe(B.aw(y.N))}}
C.aPe.prototype={
a0(){this.a5()
this.mW()},
mW(){var x=0,w=B.k(y.H),v=1,u=[],t=this,s,r,q,p,o,n
var $async$mW=B.f(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
t.a.toString
r=$.be().b
r===$&&B.d()
n=J
x=6
return B.b(C.Ea(r.a7("jurisprudencia_prontas").aQ(0,"*").ah("tribunal",t.a.c.toUpperCase()).cr(0,"ramo",!0).cr(0,"assunto",!0).cr(0,"ordem",!0).cr(0,"titulo",!0)),$async$mW)
case 6:r=n.by(e,C.elN(),y.k)
r=B.B(r,r.$ti.i("aq.E"))
q=r
s=q
if(t.c!=null)t.l(new C.cXh(t,s))
v=1
x=5
break
case 3:v=2
o=u.pop()
if(t.c!=null)t.l(new C.cXi(t))
x=5
break
case 2:x=1
break
case 5:return B.i(null,w)
case 1:return B.h(u.at(-1),w)}})
return B.j($async$mW,w)},
B(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=B.a6(d,A.X,y.w).w.a.a>=1024?56:16,m=p.a.c.toUpperCase()==="STF"?D.d9J:D.da4,l=A.b.u(p.e).toLowerCase(),k=p.d
if(k==null)k=D.c70
k=J.cC(k,new C.cXo(l))
x=B.B(k,k.$ti.i("G.E"))
w=C.egT(x)
k=p.a.c
v=A.f.j(0.95)
u=B.o(999)
t=y.p
k=C.dMi(B.p(o,B.F(B.a([B.ae(A.dM,A.oc.j(0.7),o,o,o,18),B.R(B.cL(o,A.t,!1,o,!0,A.r,o,B.cP(),o,o,o,o,o,o,2,B.e7(o,A.mB,o,D.YC,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.a5(o,o,A.oc.j(0.5),o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),"Buscar tema ou ramo",o,o,o,o,o,o,o,o,o,o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),A.D,!0,o,o,!0,o,!1,o,A.aN,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,new C.cXp(p),o,o,o,!1,o,o,!1,o,!0,o,A.as,o,o,o,o,o,o,o,o,o,o,o,D.dxe,!0,A.ah,o,A.aY,o,o,o,o),1)],t),A.j,o,A.d,A.e,0,o,o),A.h,o,o,new B.q(v,o,o,u,o,o,A.k),o,o,o,o,A.ce,o,o,o),d,"Cole\xe7\xf5es",A.ds,o,!1,m.b,m.a.toUpperCase(),k.toUpperCase())
if(p.d==null)v=D.cQR
else if(w.length===0){v=B.o(16)
u=B.a3(D.wU,1)
v=B.p(o,B.u(B.a([D.dJE,A.ap,B.c("A cole\xe7\xe3o de "+p.a.c.toUpperCase()+" ainda n\xe3o foi importada. Pe\xe7a ao administrador para rodar a importa\xe7\xe3o.",o,o,o,o,o,A.hm,A.I,o,o)],t),A.j,o,A.d,A.e,0,A.i),A.h,o,o,new B.q(o,o,u,v,o,o,A.k),o,o,o,o,A.cl,o,o,o)}else{v=B.a([],t)
for(u=w.length,s=l.length!==0,r=0;r<w.length;w.length===u||(0,B.J)(w),++r){q=w[r]
A.c.v(v,B.a([p.bls(q.a,q.b,s),A.y],t))}v=B.u(v,A.j,o,A.d,A.e,0,A.i)}return B.bM(o,A.Q,B.bw(!0,o,B.a([k,new B.y(new B.M(n,24,n,0),B.aT(new B.b8(A.pI,v,o),o,o,o),o)],t),o,o,D.KB,o,o,A.C,!1),o,o,o,o)},
bls(d,e,f){var x,w,v,u=null,t=f||this.f.k(0,d),s=B.o(16),r=B.a3(A.je,1),q=B.c(d,u,u,u,u,u,A.zN,u,u,u),p=J.O(e),o=p.gD(e),n=p.gD(e)===1?"":"s",m=y.p
n=B.R(B.u(B.a([q,A.aI,B.c(""+o+" tema"+n,u,u,u,u,u,A.kj,u,u,u)],m),A.n,u,A.d,A.e,0,A.i),1)
q=B.a([B.ck(u,new B.y(A.hE,B.F(B.a([n,B.ae(t?A.M5:A.qC,A.a_,u,u,u,18)],m),A.j,u,A.d,A.e,0,u,u),u),A.D,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.cXl(this,d),u,u,u,u,u,u,u,u,u,u,!1,A.aF)],m)
if(t){o=B.a([A.op],m)
for(x=0;x<p.gD(e);++x){n=B.a([],m)
if(p.h(e,x).d.length!==0){w=p.h(e,x)
v=A.an.j(0.85)
n.push(B.c(w.d.toUpperCase(),u,u,u,u,u,new B.n(!0,v,u,u,u,u,10.5,A.E,u,0.8,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),u,u,u))}n.push(B.c(p.h(e,x).e,u,u,u,u,u,A.GH,u,u,u))
n=B.a([B.ck(u,new B.y(A.ed,new B.aW(A.F,A.d,A.e,A.j,u,A.i,u,0,B.a([new B.aM(1,A.P,B.u(n,A.n,u,A.d,A.e,0,A.i),u),E.D9],m),u),u),A.D,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.cXm(this,e,x),u,u,u,u,u,u,u,u,u,u,!1,A.aF)],m)
if(x<p.gD(e)-1)n.push(D.aYP)
A.c.v(o,n)}A.c.v(q,o)}return B.p(u,B.u(q,A.j,u,A.d,A.e,0,A.i),A.h,u,u,new B.q(A.v,u,r,s,u,u,A.k),u,u,u,u,u,u,u,u)}}
C.NN.prototype={
M(){return new C.aPd()}}
C.aPd.prototype={
a0(){var x=this
x.a5()
x.d=x.a.e
x.Xl()},
Xl(){var x=0,w=B.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$Xl=B.f(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.d!=null){s.e=!1
s.AD(!1)
x=1
break}u=4
q={}
q.a=null
s.a.toString
p=$.be().b
p===$&&B.d()
p=p.a7("jurisprudencia_prontas").aQ(0,"*")
o=s.a.d
x=7
return B.b(C.Ea(p.ah("slug",B.jS(o,0,o.length,A.aT,!1)).cb(1)),$async$Xl)
case 7:n=e
r=n
if(J.cq(r))q.a=C.dFr(J.eP(r))
if(s.c==null){x=1
break}s.l(new C.cXa(q,s))
if(q.a!=null)s.AD(!1)
u=2
x=6
break
case 4:u=3
l=t.pop()
if(s.c!=null)s.l(new C.cXb(s))
x=6
break
case 3:x=2
break
case 6:case 1:return B.i(v,w)
case 2:return B.h(t.at(-1),w)}})
return B.j($async$Xl,w)},
AD(d){return this.bbi(d)},
bbi(d){var x=0,w=B.k(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$AD=B.f(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=s.d
if(p==null){x=1
break}s.l(new C.cX7(s))
u=4
s.a.toString
x=7
return B.b(s.W8(p,d),$async$AD)
case 7:r=f
if(s.c==null){x=1
break}s.l(new C.cX8(s,r))
u=2
x=6
break
case 4:u=3
o=t.pop()
if(s.c==null){x=1
break}s.l(new C.cX9(s))
x=6
break
case 3:x=2
break
case 6:case 1:return B.i(v,w)
case 2:return B.h(t.at(-1),w)}})
return B.j($async$AD,w)},
W8(d,e){return this.b4O(d,e)},
b4O(a3,a4){var x=0,w=B.k(y.T),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$W8=B.f(function(a5,a6){if(a5===1)return B.h(a6,w)
for(;;)switch(x){case 0:a1=$.be().b
a1===$&&B.d()
a1=a1.ax
a1===$&&B.d()
u=y.N
a2=C
x=3
return B.b(a1.qJ("jurisprudencia-prontas-scrape",B.Z(["pesquisa_id",a3.a,"force",a4],u,y.K)).aT(0,A.lR),$async$W8)
case 3:t=a2.aTf(a6.a)
a1=B.a([],y.C)
s=y.g.a(t.h(0,"acordaos"))
s=J.ai(s==null?A.dN:s)
r=y.f
q=y.z
while(s.t()){p=s.gC(s)
if(r.b(p)){o=J.cK(p,u,q)
n=o.h(0,"id")
n=n==null?null:A.b.u(J.a1(n))
if(n==null)n=""
m=o.h(0,"ordem")
if(typeof m=="number")m=A.l.ab(m)
else{m=m==null?null:A.b.u(J.a1(m))
m=B.bn(m==null?"":m,null)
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
a1.push(new C.Ez(n,m,l,k,j,i,h,g,f,e,d,a0,o==null?"":o))}}v=a1
x=1
break
case 1:return B.i(v,w)}})
return B.j($async$W8,w)},
B(d){var x,w,v=this,u=null,t=B.a6(d,A.X,y.w).w.a.a>=1024?56:16,s=v.d,r=v.a.c,q=s==null,p=q?u:s.e
if(p==null)p=""
if(q)x=""
else{x=s.c
w=s.d
x=(x+(w.length!==0?" \xb7 "+w:"")).toUpperCase()}q=q?u:new C.cXg(v)
return B.bM(u,A.Q,B.bw(!0,u,B.a([C.dMi(u,d,"Pesquisa Pronta",A.ds,q,v.r,x,p,r.toUpperCase()),new B.y(new B.M(t,24,t,0),B.aT(new B.b8(A.Uk,v.be6(s),u),u,u,u),u)],y.p),u,u,D.KB,u,u,A.C,!1),u,u,u,u)},
be6(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null
if(m.e)return D.cQE
if(d==null){x=B.o(16)
return B.p(l,D.aUZ,A.h,l,l,new B.q(l,l,B.a3(D.wU,1),x,l,l,A.k),l,l,l,l,A.cl,l,l,l)}w=m.f
x=d.c
v=d.d
u=y.p
v=B.a([D.beW,A.aS,B.R(B.c(x+(v.length!==0?" \xb7 "+v:""),l,l,l,l,l,A.kj,l,l,l),1)],u)
x=w!=null
if(x){t=J.O(w)
s=t.gD(w)
t=t.gD(w)===1?"":"S"
v.push(B.c(""+s+" AC\xd3RD\xc3O"+t,l,l,l,l,l,D.Rq,l,l,l))}v=B.a([B.F(v,A.j,l,A.d,A.e,0,l,l),A.ak],u)
if(x)x=m.r&&J.bK(w)
else x=!0
if(x)v.push(new B.y(A.qm,B.F(B.a([D.QL,A.ag,B.c("Buscando ac\xf3rd\xe3os no "+m.a.c.toUpperCase()+"\u2026",l,l,l,l,l,A.lk,l,l,l)],u),A.j,l,A.aj,A.e,0,l,l),l))
else if(m.w!=null){x=A.cv.j(0.1)
t=B.o(16)
s=B.a3(A.cv.j(0.4),1)
r=m.w
r.toString
v.push(B.p(l,B.u(B.a([D.dUi,A.af,B.c(r,l,l,l,l,l,A.bw,l,l,l),A.y,m.asU("Tentar novamente",A.he,new C.cXc(m))],u),A.n,l,A.d,A.e,0,A.i),A.h,l,l,new B.q(x,l,s,t,l,l,A.k),l,l,l,l,A.ae,l,l,l))}else{x=J.O(w)
if(x.gac(w)){x=B.o(16)
t=B.a3(D.wU,1)
v.push(B.p(l,B.u(B.a([D.dIB,A.ap,D.dWA,A.ak,m.asU("Abrir no "+m.a.c.toUpperCase(),A.fU,new C.cXd(d))],u),A.j,l,A.d,A.e,0,A.i),A.h,l,l,new B.q(l,l,t,x,l,l,A.k),l,l,l,l,A.cl,l,l,l))}else{t=B.o(16)
s=B.a3(D.og,1)
r=B.a([],u)
for(q=0;q<x.gD(w);++q){p=B.a([B.c(x.h(w,q).c,l,1,A.u,l,l,A.rQ,l,l,l)],u)
if(x.h(w,q).e.length!==0||x.h(w,q).f.length!==0){o=B.a([],u)
if(x.h(w,q).e.length!==0){n=x.h(w,q)
o.push(new B.aW(A.F,A.d,A.H,A.j,l,A.i,l,0,B.a([B.ae(A.iI,A.a_,l,l,l,11),A.bM,B.c(n.e,l,l,l,l,l,E.zW,l,l,l)],u),l))}if(x.h(w,q).f.length!==0){n=x.h(w,q)
o.push(new B.aW(A.F,A.d,A.H,A.j,l,A.i,l,0,B.a([B.ae(A.y0,A.a_,l,l,l,11),A.bM,B.c(n.f,l,l,l,l,l,E.zW,l,l,l)],u),l))}A.c.v(p,B.a([A.af,new B.oL(A.aB,10,0,A.aK,o,l)],u))}p=B.a([B.ck(l,new B.y(A.iG,new B.aW(A.F,A.d,A.e,A.n,l,A.i,l,0,B.a([new B.aM(1,A.P,B.u(p,A.n,l,A.d,A.e,0,A.i),l),E.D9],u),l),l),A.D,!1,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new C.cXe(m,w,q),l,l,l,l,l,l,l,l,l,l,!1,A.aF)],u)
if(q<x.gD(w)-1)p.push(A.op)
A.c.v(r,p)}x=B.p(l,B.u(r,A.j,l,A.d,A.e,0,A.i),A.h,l,l,new B.q(A.v,l,s,t,l,l,A.k),l,l,l,l,l,l,l,l)
t=B.o(16)
s=B.a3(D.og,1)
A.c.v(v,B.a([x,A.y,B.ck(l,B.p(A.w,B.F(B.a([D.bfO,A.O,new B.bL(1,A.am,B.c("VER TUDO NO PORTAL OFICIAL DO "+m.a.c.toUpperCase(),l,1,A.u,l,l,A.RF,l,l,l),l)],u),A.j,l,A.d,A.H,0,l,l),A.h,l,l,new B.q(l,l,s,t,l,l,A.k),l,l,l,l,A.hE,l,l,l),A.D,!1,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new C.cXf(d),l,l,l,l,l,l,l,l,l,l,!1,A.aF)],u))}}return B.u(v,A.n,l,A.d,A.e,0,A.i)},
asU(d,e,f){var x=null,w=B.o(999)
return B.ck(x,B.p(x,B.F(B.a([B.ae(e,A.f,x,x,x,13),A.aS,B.c(d.toUpperCase(),x,x,x,x,x,D.dCe,x,x,x)],y.p),A.j,x,A.d,A.H,0,x,x),A.h,x,x,new B.q(A.iy,x,x,w,x,x,A.k),x,x,x,x,A.qr,x,x,x),A.D,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,x,x,x,x,!1,A.aF)},
b3g(d){var x=this.c
x.toString
B.d1(A.Q,null,new C.cX6(this,d),null,x,!0,!0,!0,A.d4,null,!1,!1,y.H)}}
C.OO.prototype={
M(){return new C.ac1()},
bZ1(d){return this.d.$1(d)}}
C.ac1.prototype={
gAs(){var x=this.d
return x===$?this.d=this.a.c:x},
a0(){this.a5()
this.a_X()},
a_X(){var x=0,w=B.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$a_X=B.f(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.gAs().a.length===0||s.gAs().Q.length!==0){x=1
break}s.l(new C.bRE(s))
u=4
o=$.be().b
o===$&&B.d()
o=o.ax
o===$&&B.d()
n=y.N
x=7
return B.b(o.qJ("jurisprudencia-refinar",B.Z(["resultado_id",s.gAs().a],n,n)).aT(0,A.lR),$async$a_X)
case 7:r=e
q=C.aTf(r.a)
if(s.c==null){x=1
break}o=s.gAs()
n=C.qg(J.w(q,"ementa_refinada"))
m=C.qg(J.w(q,"observacao_refinada"))
n=n.length!==0?n:o.Q
m=m.length!==0?m:o.as
p=new C.Ez(o.a,o.b,o.c,o.d,o.e,o.f,o.r,o.w,o.x,o.y,o.z,n,m)
s.l(new C.bRF(s,p))
s.a.bZ1(p)
u=2
x=6
break
case 4:u=3
k=t.pop()
if(s.c==null){x=1
break}s.l(new C.bRG(s))
x=6
break
case 3:x=2
break
case 6:case 1:return B.i(v,w)
case 2:return B.h(t.at(-1),w)}})
return B.j($async$a_X,w)},
N3(d){return this.ben(d)},
ben(d){var x=0,w=B.k(y.H),v,u=this,t,s,r
var $async$N3=B.f(function(e,f){if(e===1)return B.h(f,w)
for(;;)switch(x){case 0:t=C.dQ4(u.gAs())
s=B.T(d)
r=new B.eA(new B.S(d,new C.bRC(t),s.i("S<1>")),new C.bRD(t),s.i("eA<1,e>")).a4(0,"\n\n---\n\n")
if(r.length===0){u.c.X(y.q).f.ar(B.bW(null,null,null,null,null,A.r,null,B.c("Nada dispon\xedvel para copiar",null,null,null,null,null,null,null,null,null),null,A.a3,null,null,null,null,null,null,null,null,null,null))
x=1
break}s=u.c
s.toString
x=3
return B.b(C.alv(s,r),$async$N3)
case 3:case 1:return B.i(v,w)}})
return B.j($async$N3,w)},
b3F(){var x,w,v,u,t,s,r=C.dQ4(this.gAs()),q=y.N,p=y.v,o=B.D(q,p)
for(x=["ementa","tema","tese"],w=x.length,v=0;v<w;++v){u=x[v]
t=r.h(0,u)
o.m(0,u,(t==null?"":t).length!==0)}s=B.Z(["ementa",!1,"tema",!1,"tese",!1],q,p)
q=this.c
q.toString
B.d1(A.Q,null,new C.bRB(this,o,s),null,q,!0,!0,!0,A.d4,null,!1,!1,y.H)},
B(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=p.gAs(),m=n.Q,l=m.length===0,k=!l
m=k?m:n.w
x=n.as
x=x.length!==0?x:n.y
w=B.a6(d,A.X,y.w).w
v=B.c(n.c,o,o,o,o,o,F.rP,o,o,o)
u=y.p
t=B.a([],u)
s=n.d
if(s.length!==0)t.push(p.adF(A.na,s))
s=n.e
if(s.length!==0)t.push(p.adF(A.iI,s))
s=n.f
if(s.length!==0)t.push(p.adF(A.y0,s))
v=B.u(B.a([v,A.M,B.cm(A.aB,t,A.aK,o,4,12)],u),A.n,o,A.d,A.e,0,A.i)
t=B.a([],u)
if(p.e&&l){l=A.an.j(0.1)
s=B.o(16)
t.push(B.p(o,D.dhJ,A.h,o,o,new B.q(l,o,B.a3(A.an.j(0.35),1),s,o,o,A.k),o,o,o,A.eZ,A.ed,o,o,o))}if(p.f!=null){l=A.cv.j(0.1)
s=B.o(16)
r=B.a3(A.cv.j(0.4),1)
q=p.f
q.toString
t.push(B.p(o,B.c(q,o,o,o,o,o,D.dAU,o,o,o),A.h,o,o,new B.q(l,o,r,s,o,o,A.k),o,o,o,A.eZ,A.i5,o,o,o))}if(m.length!==0)t.push(p.ast("Ementa",m,k?"Refinado por IA":o))
if(x.length!==0)A.c.v(t,B.a([A.ak,p.b8z("Observa\xe7\xe3o",x)],u))
l=B.R(B.bw(!0,o,t,o,o,A.Zi,o,o,A.C,!1),1)
k=n.x
t=B.R(p.a9m("Inteiro teor",A.bU,A.iy,A.f,k.length===0?o:new C.bRH(n)),1)
s=n.z
return new B.a0(o,w.a.b*0.85,B.u(B.a([new B.y(A.L0,v,o),A.op,l,B.p(o,B.F(B.a([t,A.O,B.R(p.a9m("Baixar PDF",A.Ms,A.cv,A.f,(s.length!==0?s:k).length===0?o:new C.bRI(n)),1),A.O,B.R(p.a9m("Copiar",A.kL,A.ao,A.A,p.gb3E()),1)],u),A.j,o,A.d,A.e,0,o,o),A.h,o,o,D.Ut,o,o,o,o,A.n2,o,o,o)],u),A.j,o,A.d,A.e,0,A.i),o)},
adF(d,e){var x=null
return B.F(B.a([B.ae(d,A.a_,x,x,x,12),A.bM,B.c(e,x,x,x,x,x,A.db,x,x,x)],y.p),A.j,x,A.d,A.H,0,x,x)},
ast(d,e,f){var x,w,v=null,u=B.o(16),t=B.a3(A.je,1),s=y.p,r=B.a([B.c(d.toUpperCase(),v,v,v,v,v,D.Rq,v,v,v),A.bv],s)
if(f!=null){x=A.an.j(0.15)
w=B.o(999)
r.push(B.p(v,B.F(B.a([D.biA,A.bM,B.c(f.toUpperCase(),v,v,v,v,v,D.dwI,v,v,v)],s),A.j,v,A.d,A.H,0,v,v),A.h,v,v,new B.q(x,v,v,w,v,v,A.k),v,v,v,v,A.hc,v,v,v))}return B.p(v,B.u(B.a([B.F(r,A.j,v,A.d,A.e,0,v,v),A.M,C.epV(e)],s),A.n,v,A.d,A.e,0,A.i),A.h,v,v,new B.q(A.v,v,t,u,v,v,A.k),v,v,v,v,A.ae,v,v,v)},
b8z(d,e){return this.ast(d,e,null)},
a9m(d,e,f,g,h){var x=null,w=h==null,v=w?D.X_:f,u=B.o(16),t=B.ae(e,w?A.a_:g,x,x,x,16)
return B.ck(x,B.p(x,B.u(B.a([t,A.af,B.c(d.toUpperCase(),x,x,x,x,x,B.a5(x,x,w?A.a_:g,x,x,x,x,x,x,x,x,10,x,x,A.J,x,x,!0,x,0.8,x,x,x,x,x,x),x,x,x)],y.p),A.j,x,A.d,A.H,0,A.i),A.h,x,x,new B.q(v,x,x,u,x,x,A.k),x,x,x,x,A.jh,x,x,x),A.D,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,h,x,x,x,x,x,x,x,x,x,x,!1,A.aF)}}
C.HL.prototype={
M(){return new C.aPv()}}
C.aPv.prototype={
a0(){this.a5()
this.mW()},
mW(){var x=0,w=B.k(y.H),v=1,u=[],t=this,s,r,q,p,o,n
var $async$mW=B.f(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
t.a.toString
r=$.be().b
r===$&&B.d()
n=J
x=6
return B.b(C.Ea(r.a7("jurisprudencia_teses_edicoes").aQ(0,"id, tribunal, edicao, titulo, ramo, data_publicacao, total_teses").ah("tribunal",t.a.c.toUpperCase()).cr(0,"edicao",!1)),$async$mW)
case 6:r=n.by(e,C.elO(),y.y)
r=B.B(r,r.$ti.i("aq.E"))
q=r
s=q
if(t.c!=null)t.l(new C.d5O(t,s))
v=1
x=5
break
case 3:v=2
o=u.pop()
if(t.c!=null)t.l(new C.d5P(t))
x=5
break
case 2:x=1
break
case 5:return B.i(null,w)
case 1:return B.h(u.at(-1),w)}})
return B.j($async$mW,w)},
B(d){var x,w,v,u,t,s,r,q=this,p=null,o=y.w,n=B.a6(d,A.X,o).w.a.a>=1024,m=n?56:16,l=A.b.u(q.e),k=q.d
if(k==null)k=D.c6Z
l=J.cC(k,new C.d5S(l.toLowerCase()))
x=B.B(l,l.$ti.i("G.E"))
l=q.a.c.toUpperCase()==="STJ"?D.a3h:D.a6j
o=B.a6(d,A.bm,o).w
k=y.p
w=B.F(B.a([B.ck(p,B.p(p,A.iK,A.h,p,p,new B.q(A.A.j(0.4),p,B.a3(A.f.j(0.25),1),p,p,p,A.ac),p,48,p,p,p,p,p,48),A.D,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,new C.d5T(d),p,p,p,p,p,p,p,p,p,p,!1,A.aF),B.R(B.u(B.a([B.c("JURISPRUD\xcaNCIA",p,p,p,p,p,B.a5(p,p,A.f.j(0.7),p,p,p,p,p,p,p,p,10,p,p,p,p,p,!0,p,2.4,p,p,p,p,p,p),p,p,p),B.c("TESES DO "+q.a.c.toUpperCase(),p,p,p,p,p,D.asY,p,p,p)],k),A.j,p,A.d,A.e,0,A.i),1),A.mp],k),A.j,p,A.d,A.e,0,p,p)
v=A.f.j(0.15)
u=B.o(16)
t=B.a3(A.f.j(0.25),1)
s=q.a.c
v=B.p(p,B.ae(s.toUpperCase()==="STJ"?A.c7:A.e2,A.f,p,p,p,32),A.h,p,p,new B.q(v,p,t,u,p,p,A.k),p,64,p,p,p,p,p,64)
u=s.toUpperCase()==="STJ"?"Superior Tribunal de Justi\xe7a, teses consolidadas por edi\xe7\xe3o":"Supremo Tribunal Federal, teses consolidadas por edi\xe7\xe3o"
u=B.c(u,p,p,p,p,p,B.a5(p,p,A.f.j(0.85),p,p,p,p,p,p,p,p,14,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),A.I,p,p)
t=A.f.j(0.95)
s=B.o(999)
l=B.p(p,B.u(B.a([new B.y(new B.M(16,o.r.b+12,16,8),w,p),new B.y(D.Zx,B.u(B.a([v,A.K,D.dO0,A.af,u,A.aG,new B.b8(A.tj,B.p(p,B.F(B.a([B.ae(A.dM,A.A.j(0.6),p,p,p,18),B.R(B.cL(p,A.t,!1,p,!0,A.r,p,B.cP(),p,p,p,p,p,p,2,B.e7(p,A.mB,p,D.YC,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.a5(p,p,A.A.j(0.5),p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),"Buscar edi\xe7\xe3o ou ramo do direito",p,p,p,p,p,p,p,p,p,p,!0,!0,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),A.D,!0,p,p,!0,p,!1,p,A.aN,p,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,new C.d5U(q),p,p,p,!1,p,p,!1,p,!0,p,A.as,p,p,p,p,p,p,p,p,p,p,p,D.dsv,!0,A.ah,p,A.aY,p,p,p,p),1)],k),A.j,p,A.d,A.e,0,p,p),A.h,p,p,new B.q(t,p,p,s,p,p,A.k),p,p,p,p,A.ce,p,p,p),p)],k),A.j,p,A.d,A.e,0,A.i),p)],k),A.j,p,A.d,A.e,0,A.i),A.h,p,p,new B.q(p,p,p,D.TX,p,new B.aZ(A.b1,A.b9,A.S,l,A.dh,p),A.k),p,p,p,p,p,p,p,p)
if(q.d==null)o=D.cQ8
else if(x.length===0)o=D.cQN
else if(n){o=B.a([],k)
for(w=x.length,r=0;r<x.length;x.length===w||(0,B.J)(x),++r)o.push(q.atG(x[r]))
o=B.pk(4.6,o,2,14,p,14,A.cP,!0)}else{o=B.a([],k)
for(w=x.length,r=0;r<x.length;x.length===w||(0,B.J)(x),++r)A.c.v(o,B.a([q.atG(x[r]),A.y],k))
o=B.u(o,A.j,p,A.d,A.e,0,A.i)}return B.bM(p,A.Q,B.bw(!0,p,B.a([l,new B.y(new B.M(m,24,m,0),B.aT(new B.b8(A.AE,o,p),p,p,p),p)],k),p,p,D.KB,p,p,A.C,!1),p,p,p,p)},
atG(d){var x,w,v=null,u=B.o(16),t=B.a3(A.je,1),s=this.a.c.toUpperCase()==="STJ"?D.a3h:D.a6j,r=A.A.j(0.6),q=B.o(4),p=y.p
s=B.p(v,new B.aH(A.R,v,A.Z,A.r,B.a([D.aMW,B.b9(6,B.p(v,B.c("n. "+d.c,v,v,v,v,v,D.dDh,v,v,v),A.h,v,v,new B.q(r,v,v,q,v,v,A.k),v,v,v,v,A.ou,v,v,v),v,v,6,v,v,v)],p),v),A.h,v,v,new B.q(v,v,v,A.te,v,new B.aZ(A.b1,A.b9,A.S,s,v,v),A.k),v,86,v,v,v,v,v,82)
q=B.c(d.d,v,2,A.u,v,v,D.dyW,v,v,v)
r=d.e
r=r.length!==0?r+" \xb7 ":""
x=d.r
w=x===1?"":"s"
return B.ck(v,B.p(v,B.F(B.a([s,B.R(new B.y(A.KJ,B.u(B.a([q,A.af,B.c(r+x+" tese"+w,v,1,A.u,v,v,A.bw,v,v,v)],p),A.n,v,A.aj,A.e,0,A.i),v),1),B.p(v,D.bka,A.h,v,v,new B.q(A.v,v,B.a3(D.og,1),v,v,v,A.ac),v,36,v,A.xC,v,v,v,36)],p),A.j,v,A.d,A.e,0,v,v),A.h,v,v,new B.q(A.v,v,t,u,v,v,A.k),v,v,v,v,v,v,v,v),A.D,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,new C.d5Q(this,d),v,v,v,v,v,v,v,v,v,v,!1,A.aF)},
b3K(d){var x=this.c
x.toString
B.d1(A.Q,null,new C.d5N(this,d),null,x,!0,!0,!0,A.d4,null,!1,!1,y.H)}}
C.Pa.prototype={
M(){return new C.aGa()}}
C.aGa.prototype={
a0(){this.a5()
this.mW()},
mW(){var x=0,w=B.k(y.H),v=1,u=[],t=this,s,r,q,p,o,n
var $async$mW=B.f(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
t.a.toString
r=$.be().b
r===$&&B.d()
n=J
x=6
return B.b(C.Ea(r.a7("jurisprudencia_teses_itens").aQ(0,"id, edicao_id, edicao, numero, tese, julgados").ah("tribunal",t.a.c).ah("edicao",t.a.d.c).cr(0,"numero",!0)),$async$mW)
case 6:r=n.by(e,C.elP(),y.W)
r=B.B(r,r.$ti.i("aq.E"))
q=r
s=q
if(t.c!=null)t.l(new C.c0h(t,s))
v=1
x=5
break
case 3:v=2
o=u.pop()
if(t.c!=null)t.l(new C.c0i(t))
x=5
break
case 2:x=1
break
case 5:return B.i(null,w)
case 1:return B.h(u.at(-1),w)}})
return B.j($async$mW,w)},
B(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.a.d,n=A.b.u(q.e),m=q.d
if(m==null)m=D.c7_
n=J.cC(m,new C.c0k(n.toLowerCase()))
x=B.B(n,n.$ti.i("G.E"))
n=B.a6(d,A.X,y.w).w
m=B.aQ(p,p,p,p,A.eP,p,p,new C.c0l(d),p,p,p,"Fechar",p)
w=o.e
w=w.length!==0?" \xb7 "+w.toUpperCase():""
v=y.p
w=B.R(B.u(B.a([B.c("EDI\xc7\xc3O N. "+o.c+w,p,1,A.u,p,p,D.dDA,p,p,p),B.c(o.d,p,1,A.u,p,p,F.rP,p,p,p)],v),A.n,p,A.d,A.e,0,A.i),1)
u=q.a.e.j(0.15)
t=B.o(999)
s=B.a3(q.a.e.j(0.4),1)
t=B.F(B.a([m,w,B.p(p,B.c(""+o.r+" teses",p,p,p,p,p,B.a5(p,p,q.a.e,p,p,p,p,p,p,p,p,11,p,p,A.J,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),A.h,p,p,new B.q(u,p,s,t,p,p,A.k),p,p,p,p,A.eM,p,p,p)],v),A.j,p,A.d,A.e,0,p,p)
s=B.a5(p,p,A.f.j(0.45),p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p)
s=B.u(B.a([t,A.y,B.cL(p,A.t,!1,p,!0,A.r,p,B.cP(),p,p,p,p,p,p,2,B.e7(p,new B.c2(4,B.o(999),D.Ay),p,A.jh,p,p,p,p,!0,new B.c2(4,B.o(999),D.Ay),p,p,p,p,p,A.v,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,s,"Buscar nesta edi\xe7\xe3o\u2026",p,p,p,p,p,p,p,p,p,p,!0,!0,!1,p,D.a14,p,p,p,p,p,p,p,p,p,p,p,p,p),A.D,!0,p,p,!0,p,!1,p,A.aN,p,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,new C.c0m(q),p,p,p,!1,p,p,!1,p,!0,p,A.as,p,p,p,p,p,p,p,p,p,p,p,A.im,!0,A.ah,p,A.aY,p,p,p,p)],v),A.j,p,A.d,A.e,0,A.i)
if(q.d==null)m=D.Vs
else if(x.length===0)m=D.aMg
else{m=B.a([],v)
for(w=x.length,r=0;r<x.length;x.length===w||(0,B.J)(x),++r)A.c.v(m,B.a([new C.abo(x[r],q.a.e,p),A.M],v))
m=B.bw(!0,p,m,p,p,D.b_y,p,p,A.C,!1)}return new B.a0(p,n.a.b*0.92,B.u(B.a([new B.y(A.YX,s,p),A.op,B.R(m,1)],v),A.j,p,A.d,A.e,0,A.i),p)}}
C.abo.prototype={
M(){return new C.aCQ()}}
C.aCQ.prototype={
B(d){var x,w,v,u,t=this,s=null,r=t.a,q=r.c,p=B.o(12),o=B.a3(A.je,1)
r=B.c(A.b.aS(A.m.n(q.c),2,"0"),s,s,s,s,s,B.a5(s,s,r.d,s,s,s,s,s,s,s,s,11,s,s,A.J,s,s,!0,s,s,s,s,s,s,s,s),s,s,s)
x=B.R(B.c(q.d,s,s,s,s,s,D.dss,s,s,s),1)
w=t.e
v=w?A.dq:A.kL
u=y.p
v=B.a([B.F(B.a([new B.y(A.ji,r,s),A.ag,x,A.aS,B.ck(s,B.p(s,B.ae(v,w?A.an:A.f,s,s,s,14),A.h,s,s,D.aG4,s,32,s,s,s,s,s,32),A.D,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new C.bPe(t,q),s,s,s,s,s,s,s,s,s,s,!1,A.aF)],u),A.n,s,A.d,A.e,0,s,s)],u)
r=q.e
if(r.length!==0){x=t.d?"Ocultar julgados":"Ver julgados"
x=B.a([A.M,B.ck(s,B.c(x.toUpperCase(),s,s,s,s,s,D.dvg,s,s,s),A.D,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new C.bPf(t),s,s,s,s,s,s,s,s,s,s,!1,A.aF)],u)
if(t.d)A.c.v(x,B.a([A.M,A.op,A.M,B.c(r,s,s,s,s,s,H.atF,s,s,s)],u))
A.c.v(v,x)}return B.p(s,B.u(v,A.n,s,A.d,A.e,0,A.i),A.h,s,s,new B.q(A.v,s,o,p,s,s,A.k),s,s,s,s,A.b5,s,s,s)}}
var z=a.updateTypes(["C(ut)","ac<~>()","L<te>()","C(FS)","v(v,ut)","e(ut)","e(FS)","OQ(E)","C(te)","NN(E)","OO(E)","~(Ez)","~()","C(Dh)","Pa(E)","C(Di)","te(a8<e,@>)","Dh(a8<e,@>)","Di(a8<e,@>)"])
C.bdr.prototype={
$1(d){return d.length!==0},
$S:2}
C.dnE.prototype={
$1(d){return d.length!==0},
$S:2}
C.dnF.prototype={
$1(d){var x=B.Q("^[A-Z0-9]{2,6}$",!0,!1,!1,!1)
return x.b.test(d)},
$S:2}
C.dnG.prototype={
$1(d){return B.fC(d.toLowerCase(),B.Q("(^|\\s|-)([a-z\xe0-\xff])",!0,!1,!1,!1),new C.dnH(),null)},
$S:6}
C.dnH.prototype={
$1(d){return B.m(d.dE(1))+d.dE(2).toUpperCase()},
$S:14}
C.dhp.prototype={
$0(){return B.a([],y.B)},
$S:z+2}
C.dpA.prototype={
$1(d){var x=d.dE(1)
x.toString
return x},
$S:14}
C.dod.prototype={
$1(d){var x=B.a4(d,"\\","\\\\")
x=B.a4(x,"(","\\(")
return B.a4(x,")","\\)")},
$S:6}
C.doe.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=B.a([],y.s)
for(x=d.split("\n"),w=x.length,v=0;v<x.length;x.length===w||(0,B.J)(x),++v){for(u=A.b.ek(x[v],B.Q("\\s+",!0,!1,!1,!1)),t=u.length,s="",r=0;r<u.length;u.length===t||(0,B.J)(u),++r){q=u[r]
if(q.length===0)continue
if(s.length===0)s=q
else{p=s+" "+q
if(p.length<=e)s=p
else{o.push(s)
s=q}}}o.push(s)}return o},
$S:451}
C.cL3.prototype={
$0(){var x=this.a
if(this.b)x.r=!0
else x.f=!0
x.e=null},
$S:0}
C.cL4.prototype={
$0(){var x,w=this.a,v=this.b
w.d=v
x=B.cw(v.e,y.N)
w.y=x
w.r=w.f=!1},
$S:0}
C.cL5.prototype={
$0(){var x=this.a
x.e=this.b
x.r=x.f=!1},
$S:0}
C.cLq.prototype={
$1(d){var x=this.a
if(x.bjc(d))x=x.w!=="favoritos"||x.y.k(0,d.a)
else x=!1
return x},
$S:z+3}
C.cLr.prototype={
$1(d){return d.d.length!==0},
$S:z+0}
C.cL_.prototype={
$0(){return this.a.y.H(0,this.b.a)},
$S:0}
C.cL0.prototype={
$0(){return this.a.y.E(0,this.b.a)},
$S:0}
C.cL1.prototype={
$0(){var x=this.a.c
x.toString
return B.fT(x)},
$S:0}
C.cL2.prototype={
$0(){return this.a.Gt(!0)},
$S:0}
C.cLh.prototype={
$1(d){var x=this.a
return x.l(new C.cLg(x,d))},
$S:4}
C.cLg.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.cLi.prototype={
$1(d){return d.c===this.a},
$S:z+0}
C.cLj.prototype={
$2(d,e){return d+e.d.length},
$S:z+4}
C.cLk.prototype={
$1(d){return d.c===this.a},
$S:z+0}
C.cLl.prototype={
$1(d){return d.c},
$S:z+5}
C.cLm.prototype={
$2(d,e){var x=new C.cLn()
return J.vO(x.$1(d),x.$1(e))},
$S:84}
C.cLn.prototype={
$1(d){var x
if(d==="STF")x=0
else x=d==="STJ"?1:2
return x},
$S:145}
C.cLp.prototype={
$0(){var x=this.a
return x.l(new C.cLo(x,this.b))},
$S:0}
C.cLo.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.cL6.prototype={
$1(d){return A.b.u(d.b)},
$S:z+6}
C.cL7.prototype={
$1(d){return d.length!==0},
$S:2}
C.cL8.prototype={
$0(){return this.a.b3u(this.b)},
$S:0}
C.cLa.prototype={
$0(){return C.IY(this.a)},
$S:0}
C.cL9.prototype={
$0(){return this.a.Gt(!0)},
$S:0}
C.cKY.prototype={
$1(d){return new B.kL(new C.cKX(this.a,this.b),null)},
$S:104}
C.cKX.prototype={
$2(d,e){var x,w=null,v=B.a6(d,A.X,y.w).w,u=this.b,t=C.dx5(u.c),s=B.o(6),r=u.d,q=r.length,p=q===1?"item":"itens",o=y.p
s=B.F(B.a([B.R(B.u(B.a([B.F(B.a([t,A.aS,B.p(w,B.c(""+q+" "+p,w,w,w,w,w,A.A0,w,w,w),A.h,w,w,new B.q(A.v,w,w,s,w,w,A.k),w,w,w,w,A.hc,w,w,w)],o),A.j,w,A.d,A.e,0,w,w),A.a0,B.c(u.b,w,w,w,w,w,D.asI,w,w,w)],o),A.n,w,A.d,A.e,0,A.i),1),B.aQ(w,w,w,w,A.eP,w,w,new C.cKV(d),w,w,w,"Fechar",w)],o),A.n,w,A.d,A.e,0,w,w)
p=B.a([],o)
for(t=r.length,q=this.a,x=0;x<r.length;r.length===t||(0,B.J)(r),++x)A.c.v(p,B.a([q.bbI(u,r[x],new C.cKW(e)),A.y],o))
return new B.a0(w,v.a.b*0.9,B.u(B.a([new B.y(D.Zh,s,w),A.op,B.R(B.bw(!0,w,p,w,w,D.b0e,w,w,A.C,!1),1)],o),A.j,w,A.d,A.e,0,A.i),w)},
$S:504}
C.cKV.prototype={
$0(){B.ag(this.a,!1).aH(null)
return null},
$S:0}
C.cKW.prototype={
$0(){return this.a.$1(new C.cKU())},
$S:0}
C.cKU.prototype={
$0(){},
$S:0}
C.cLc.prototype={
$0(){var x=0,w=B.k(y.H),v=this
var $async$$0=B.f(function(d,e){if(d===1)return B.h(e,w)
for(;;)switch(x){case 0:x=2
return B.b(v.a.LN(v.b,v.c),$async$$0)
case 2:v.d.$0()
return B.i(null,w)}})
return B.j($async$$0,w)},
$S:1}
C.cLd.prototype={
$0(){return this.a.azS(this.b,this.c,"tese")},
$S:0}
C.cLe.prototype={
$0(){return this.a.azS(this.b,this.c,"ementa")},
$S:0}
C.cLf.prototype={
$0(){var x,w,v,u=this.b,t=B.a([u.b,u.x,u.c,u.gvr()],y.s)
if(u.gqW().length!==0)t.push("TESE:\n"+u.gqW())
x=u.r
w=x.length!==0
if((w?x:u.d).length!==0)t.push("EMENTA:\n"+(w?x:u.d))
v=new B.S(t,new C.cLb(),y.U).a4(0,"\n\n")
u=this.a.c
u.toString
C.alv(u,v)},
$S:0}
C.cLb.prototype={
$1(d){return d.length!==0},
$S:2}
C.cKZ.prototype={
$1(d){var x=this,w=x.a,v=C.dPk(w.gux())
w=w.a.d
w=B.jS(w,0,w.length,A.aT,!1)
return new C.OQ(x.b,x.c,x.d,v,A.b.u(B.a4(w,"Art.","")),null)},
$S:z+7}
C.bSm.prototype={
$1(d){var x=B.Q("\\s+",!0,!1,!1,!1)
return A.b.u(B.a4(d,x," ")).toLowerCase()},
$S:6}
C.bSj.prototype={
$0(){var x=this.a
x.e=!0
x.d=null},
$S:0}
C.bSk.prototype={
$0(){var x="explicacao",w=this.a,v=this.b
w.d=C.qg(v.h(0,x)).length===0?"Sem explica\xe7\xe3o dispon\xedvel.":C.qg(v.h(0,x))
w.e=!1},
$S:0}
C.bSl.prototype={
$0(){return this.a.e=!1},
$S:0}
C.bSo.prototype={
$0(){B.ag(this.a,!1).aH(null)
return null},
$S:0}
C.bSp.prototype={
$0(){return C.IY(this.a.z)},
$S:0}
C.bSq.prototype={
$0(){var x=this.b,w=B.a([x.b,x.x,x.c,x.gvr()],y.s),v=this.a
if(v.gOW())w.push("TESE:\n"+x.gqW())
if(v.gOV()){v=x.r
w.push("EMENTA:\n"+(v.length!==0?v:x.d))}C.alv(this.c,new B.S(w,new C.bSn(),y.U).a4(0,"\n\n"))},
$S:0}
C.bSn.prototype={
$1(d){return d.length!==0},
$S:2}
C.dfw.prototype={
$0(){return B.fT(this.a)},
$S:0}
C.cXh.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cXi.prototype={
$0(){return this.a.d=B.a([],y.B)},
$S:0}
C.cXo.prototype={
$1(d){var x=this.a
return x.length===0||A.b.k(d.e.toLowerCase(),x)||A.b.k(d.c.toLowerCase(),x)||A.b.k(d.d.toLowerCase(),x)},
$S:z+8}
C.cXp.prototype={
$1(d){var x=this.a
return x.l(new C.cXn(x,d))},
$S:4}
C.cXn.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.cXl.prototype={
$0(){var x=this.a
return x.l(new C.cXk(x,this.b))},
$S:0}
C.cXk.prototype={
$0(){var x=this.a.f,w=this.b
if(x.k(0,w))x.H(0,w)
else x.E(0,w)},
$S:0}
C.cXm.prototype={
$0(){var x=this.a,w=x.c
w.toString
x=B.bx(new C.cXj(x,this.b,this.c),null,y.z)
return B.ag(w,!1).aB(x)},
$S:0}
C.cXj.prototype={
$1(d){var x=this.a,w=x.a.c,v=this.b,u=this.c,t=J.O(v),s=t.h(v,u)
u=t.h(v,u)
x.a.toString
return new C.NN(w.toUpperCase(),s.f,u,null,null,null)},
$S:z+9}
C.cXa.prototype={
$0(){var x=this.b
x.d=this.a.a
x.e=!1},
$S:0}
C.cXb.prototype={
$0(){return this.a.e=!1},
$S:0}
C.cX7.prototype={
$0(){var x=this.a
x.r=!0
x.w=null},
$S:0}
C.cX8.prototype={
$0(){var x=this.a
x.f=this.b
x.r=!1},
$S:0}
C.cX9.prototype={
$0(){var x=this.a
x.w="Falha ao carregar ac\xf3rd\xe3os"
x.f=B.a([],y.C)
x.r=!1},
$S:0}
C.cXg.prototype={
$0(){return this.a.AD(!0)},
$S:0}
C.cXc.prototype={
$0(){return this.a.AD(!0)},
$S:0}
C.cXd.prototype={
$0(){return C.IY(this.a.r)},
$S:0}
C.cXe.prototype={
$0(){return this.a.b3g(J.w(this.b,this.c))},
$S:0}
C.cXf.prototype={
$0(){return C.IY(this.a.r)},
$S:0}
C.cX6.prototype={
$1(d){return new C.OO(this.b,new C.cX5(this.a),null)},
$S:z+10}
C.cX5.prototype={
$1(d){var x=this.a
x.l(new C.cX4(x,d))},
$S:z+11}
C.cX4.prototype={
$0(){var x,w,v,u=this.a,t=B.a([],y.C),s=u.f
s=J.ai(s==null?D.c71:s)
x=this.b
w=x.a
while(s.t()){v=s.gC(s)
if(v.a===w)t.push(x)
else t.push(v)}u.f=t},
$S:0}
C.bRE.prototype={
$0(){return this.a.e=!0},
$S:0}
C.bRF.prototype={
$0(){var x=this.a
x.d=this.b
x.e=!1},
$S:0}
C.bRG.prototype={
$0(){var x=this.a
x.e=!1
x.f="Falha ao refinar"},
$S:0}
C.bRC.prototype={
$1(d){var x=this.a.h(0,d)
return(x==null?"":x).length!==0},
$S:2}
C.bRD.prototype={
$1(d){return B.m(D.czy.h(0,d))+"\n\n"+B.m(this.a.h(0,d))},
$S:6}
C.bRB.prototype={
$1(d){return new B.kL(new C.bRA(this.a,this.b,this.c),null)},
$S:104}
C.bRA.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=y.p,i=B.a([],j)
for(x=this.b,w=B.I(x).i("bg<2>"),v=this.a,u=0;u<4;++u){t={}
s=D.bZh[u]
t.a=null
r=t.a=s.a
q=r==="all"
if(q)p=new B.bg(x,w).aU(0,new C.bRq())
else{p=x.h(0,r)
p.toString}t=p?new C.bRr(t,v,d,x):k
p=new B.ak(16,16)
o=new B.an(D.og,1,A.z,-1)
if(q)q=new B.bg(x,w).aU(0,new C.bRs())
else{q=x.h(0,r)
q.toString}q=q?A.f:A.a_.j(0.45)
i.push(B.ck(k,B.p(A.w,B.c(s.b,k,k,k,k,k,new B.n(!0,q,k,k,k,k,10.5,A.J,k,0.6,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),A.I,k,k),A.h,k,k,new B.q(A.v,k,new B.bd(o,o,o,o),new B.ax(p,p,p,p),k,k,A.k),k,k,k,k,A.eC,k,k,k),A.D,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,t,k,k,k,k,k,k,k,k,k,k,!1,A.aF))}i=B.a([D.axw,A.af,D.axr,A.K,B.pk(3.4,i,2,8,k,8,A.cP,!0),A.K,D.axp,A.M],j)
for(w=["ementa","tema","tese"],t=w.length,s=this.c,u=0;u<t;++u){n=w[u]
q=x.h(0,n)
q.toString
q=q?new C.bRt(e,s,n):k
p=new B.ak(16,16)
o=new B.an(D.og,1,A.z,-1)
m=s.h(0,n)
l=x.h(0,n)
l.toString
m=G.drH(A.an,k,k,l?new C.bRu(e,s,n):k,k,!1,m,k)
l=x.h(0,n)
l.toString
l=l?A.f:A.a_.j(0.45)
m=B.a([m,B.c(n.toUpperCase(),k,k,k,k,k,new B.n(!0,l,k,k,k,k,11,A.J,k,0.8,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k)],j)
l=x.h(0,n)
l.toString
if(!l)A.c.v(m,B.a([A.bv,D.dV2],j))
A.c.v(i,B.a([B.ck(k,B.p(k,new B.aW(A.F,A.d,A.e,A.j,k,A.i,k,0,m,k),A.h,k,k,new B.q(A.v,k,new B.bd(o,o,o,o),new B.ax(p,p,p,p),k,k,A.k),k,k,k,k,A.qq,k,k,k),A.D,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,q,k,k,k,k,k,k,k,k,k,k,!1,A.aF),A.ap],j))}i.push(A.M)
w=B.I(s).i("bg<2>")
x=new B.bg(s,w).aU(0,new C.bRv())?new C.bRw(v,d,s,x):k
v=new B.bg(s,w).aU(0,new C.bRx())?A.iy:D.X_
t=B.o(16)
q=B.ae(A.dq,new B.bg(s,w).aU(0,new C.bRy())?A.f:A.a_,k,k,k,16)
i.push(B.ck(k,B.p(A.w,B.F(B.a([q,A.O,B.c("COPIAR SELE\xc7\xc3O",k,k,k,k,k,B.a5(k,k,new B.bg(s,w).aU(0,new C.bRz())?A.f:A.a_,k,k,k,k,k,k,k,k,12,k,k,A.J,k,k,!0,k,0.8,k,k,k,k,k,k),k,k,k)],j),A.j,k,A.d,A.H,0,k,k),A.h,k,k,new B.q(v,k,k,t,k,k,A.k),k,48,k,k,k,k,k,k),A.D,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,x,k,k,k,k,k,k,k,k,k,k,!1,A.aF))
return new B.y(I.Ca,B.u(i,A.j,k,A.d,A.H,0,A.i),k)},
$S:564}
C.bRq.prototype={
$1(d){return d},
$S:64}
C.bRr.prototype={
$0(){var x,w,v,u,t,s,r,q=this
B.ag(q.c,!1).aH(null)
x=q.a.a
w=y.s
if(x==="all"){x=B.a([],w)
for(w=["ementa","tema","tese"],v=w.length,u=q.d,t=0;t<v;++t){s=w[t]
r=u.h(0,s)
r.toString
if(r)x.push(s)}}else x=B.a([x],w)
q.b.N3(x)},
$S:0}
C.bRs.prototype={
$1(d){return d},
$S:64}
C.bRt.prototype={
$0(){return this.a.$1(new C.bRp(this.b,this.c))},
$S:0}
C.bRp.prototype={
$0(){var x=this.a,w=this.b,v=x.h(0,w)
v.toString
v=!v
x.m(0,w,v)
return v},
$S:0}
C.bRu.prototype={
$1(d){return this.a.$1(new C.bRo(d,this.b,this.c))},
$S:674}
C.bRo.prototype={
$0(){var x=this.a===!0
this.b.m(0,this.c,x)
return x},
$S:0}
C.bRv.prototype={
$1(d){return d},
$S:64}
C.bRw.prototype={
$0(){var x,w,v,u,t,s,r,q,p=this
B.ag(p.b,!1).aH(null)
x=B.a([],y.s)
for(w=["ementa","tema","tese"],v=w.length,u=p.c,t=p.d,s=0;s<v;++s){r=w[s]
q=u.h(0,r)
q.toString
if(q){q=t.h(0,r)
q.toString}else q=!1
if(q)x.push(r)}p.a.N3(x)},
$S:0}
C.bRx.prototype={
$1(d){return d},
$S:64}
C.bRy.prototype={
$1(d){return d},
$S:64}
C.bRz.prototype={
$1(d){return d},
$S:64}
C.bRH.prototype={
$0(){return C.IY(this.a.x)},
$S:0}
C.bRI.prototype={
$0(){var x=this.a,w=x.z
return C.IY(w.length!==0?w:x.x)},
$S:0}
C.d5O.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.d5P.prototype={
$0(){return this.a.d=B.a([],y.t)},
$S:0}
C.d5S.prototype={
$1(d){var x=this.a
return x.length===0||A.b.k(d.d.toLowerCase(),x)||A.b.k(d.e.toLowerCase(),x)||A.b.k(""+d.c,x)},
$S:z+13}
C.d5T.prototype={
$0(){return B.fT(this.a)},
$S:0}
C.d5U.prototype={
$1(d){var x=this.a
return x.l(new C.d5R(x,d))},
$S:4}
C.d5R.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.d5Q.prototype={
$0(){return this.a.b3K(this.b)},
$S:0}
C.d5N.prototype={
$1(d){var x=this.a.a.c,w=x.toUpperCase()==="STJ"?A.co:A.jb
return new C.Pa(x.toUpperCase(),this.b,w,null,null)},
$S:z+14}
C.c0h.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.c0i.prototype={
$0(){return this.a.d=B.a([],y.h)},
$S:0}
C.c0k.prototype={
$1(d){var x=this.a
return x.length===0||A.b.k(d.d.toLowerCase(),x)||A.b.k(d.e.toLowerCase(),x)},
$S:z+15}
C.c0l.prototype={
$0(){B.ag(this.a,!1).aH(null)
return null},
$S:0}
C.c0m.prototype={
$1(d){var x=this.a
return x.l(new C.c0j(x,d))},
$S:4}
C.c0j.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.bPe.prototype={
$0(){var x=0,w=B.k(y.H),v,u=this,t
var $async$$0=B.f(function(d,e){if(d===1)return B.h(e,w)
for(;;)switch(x){case 0:t=u.b
x=3
return B.b(B.mT(new B.lz(""+t.c+". "+t.d)),$async$$0)
case 3:t=u.a
if(t.c==null){x=1
break}t.l(new C.bPc(t))
B.fx(A.tV,new C.bPd(t),y.H)
case 1:return B.i(v,w)}})
return B.j($async$$0,w)},
$S:1}
C.bPc.prototype={
$0(){return this.a.e=!0},
$S:0}
C.bPd.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new C.bPa(x))},
$S:10}
C.bPa.prototype={
$0(){return this.a.e=!1},
$S:0}
C.bPf.prototype={
$0(){var x=this.a
return x.l(new C.bPb(x))},
$S:0}
C.bPb.prototype={
$0(){var x=this.a
return x.d=!x.d},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u
x(C,"elN","e3n",16)
x(C,"elO","e6I",17)
x(C,"elP","e6J",18)
var v
w(v=C.ac4.prototype,"gbir","Yk",1)
w(v,"gb8h","WH",1)
w(C.ac1.prototype,"gb3E","b3F",12)})();(function inheritance(){var x=a.inheritMany
x(B.a_,[C.FS,C.ut,C.a4x,C.te,C.Ez,C.Dh,C.Di])
x(B.iY,[C.bdr,C.dnE,C.dnF,C.dnG,C.dnH,C.dpA,C.dod,C.cLq,C.cLr,C.cLh,C.cLi,C.cLk,C.cLl,C.cLn,C.cL6,C.cL7,C.cKY,C.cLb,C.cKZ,C.bSm,C.bSn,C.cXo,C.cXp,C.cXj,C.cX6,C.cX5,C.bRC,C.bRD,C.bRB,C.bRq,C.bRs,C.bRu,C.bRv,C.bRx,C.bRy,C.bRz,C.d5S,C.d5U,C.d5N,C.c0k,C.c0m])
x(B.jF,[C.dhp,C.cL3,C.cL4,C.cL5,C.cL_,C.cL0,C.cL1,C.cL2,C.cLg,C.cLp,C.cLo,C.cL8,C.cLa,C.cL9,C.cKV,C.cKW,C.cKU,C.cLc,C.cLd,C.cLe,C.cLf,C.bSj,C.bSk,C.bSl,C.bSo,C.bSp,C.bSq,C.dfw,C.cXh,C.cXi,C.cXn,C.cXl,C.cXk,C.cXm,C.cXa,C.cXb,C.cX7,C.cX8,C.cX9,C.cXg,C.cXc,C.cXd,C.cXe,C.cXf,C.cX4,C.bRE,C.bRF,C.bRG,C.bRr,C.bRt,C.bRp,C.bRo,C.bRw,C.bRH,C.bRI,C.d5O,C.d5P,C.d5T,C.d5R,C.d5Q,C.c0h,C.c0i,C.c0l,C.c0j,C.bPe,C.bPc,C.bPd,C.bPa,C.bPf,C.bPb])
x(B.lA,[C.doe,C.cLj,C.cLm,C.cKX,C.bRA])
x(B.a9,[C.Hv,C.OQ,C.HD,C.NN,C.OO,C.HL,C.Pa,C.abo])
x(B.ab,[C.aOY,C.ac4,C.aPe,C.aPd,C.ac1,C.aPv,C.aGa,C.aCQ])})()
B.k4(b.typeUniverse,JSON.parse('{"OQ":{"a9":[],"l":[]},"NN":{"a9":[],"l":[]},"OO":{"a9":[],"l":[]},"Pa":{"a9":[],"l":[]},"abo":{"a9":[],"l":[]},"Hv":{"a9":[],"l":[]},"aOY":{"ab":["Hv"]},"ac4":{"ab":["OQ"]},"HD":{"a9":[],"l":[]},"aPe":{"ab":["HD"]},"aPd":{"ab":["NN"]},"ac1":{"ab":["OO"]},"HL":{"a9":[],"l":[]},"aPv":{"ab":["HL"]},"aGa":{"ab":["Pa"]},"aCQ":{"ab":["abo"]}}'))
var y=(function rtii(){var x=B.ao
return{C:x("H<Ez>"),O:x("H<A>"),R:x("H<jL>"),a:x("H<ut>"),G:x("H<FS>"),E:x("H<L<+(e,v)>>"),Y:x("H<a8<e,@>>"),B:x("H<te>"),D:x("H<+(e,L<te>)>"),L:x("H<+(e,e)>"),m:x("H<+(e,v)>"),s:x("H<e>"),t:x("H<Dh>"),h:x("H<Di>"),n:x("H<bi>"),p:x("H<l>"),S:x("H<tF>"),_:x("H<v>"),Z:x("a4x"),T:x("L<Ez>"),I:x("L<a8<e,@>>"),Q:x("L<te>"),j:x("L<@>"),f:x("a8<@,@>"),w:x("j2"),K:x("a_"),k:x("te"),F:x("CA"),N:x("e"),y:x("Dh"),W:x("Di"),M:x("S<ut>"),U:x("S<e>"),q:x("q9"),v:x("C"),z:x("@"),r:x("v"),g:x("L<@>?"),X:x("a_?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Rq=new B.n(!0,A.an,null,null,null,null,10,A.J,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dPT=new B.z("OU SELECIONE O QUE QUISER",null,D.Rq,null,null,null,null,null,null,null,null)
D.axp=new B.bZ(A.ad,null,null,D.dPT,null)
D.dJA=new B.z("Escolha uma op\xe7\xe3o r\xe1pida ou marque as partes que deseja copiar.",null,A.bw,null,null,null,null,null,null,null,null)
D.axr=new B.bZ(A.ad,null,null,D.dJA,null)
D.dNt=new B.z("Copiar ac\xf3rd\xe3o",null,F.rP,null,null,null,null,null,null,null,null)
D.axw=new B.bZ(A.ad,null,null,D.dNt,null)
D.TX=new B.ax(A.av,A.av,A.PJ,A.PJ)
D.og=new B.A(1,0.16470588235294117,0.16470588235294117,0.1803921568627451,A.p)
D.Ay=new B.an(D.og,1,A.z,-1)
D.aEv=new B.aA(120,1/0,0,1/0)
D.aP2=new B.A(1,0.054901960784313725,0.47843137254901963,0.3333333333333333,A.p)
D.aPX=new B.A(1,0.043137254901960784,0.3607843137254902,0.25098039215686274,A.p)
D.bFO=x([D.aP2,D.aPX,F.Ww],y.O)
D.bEf=new B.aZ(A.b1,A.b9,A.S,D.bFO,A.dh,null)
D.aFs=new B.q(null,null,null,D.TX,null,D.bEf,A.k)
D.TY=new B.an(A.je,1,A.z,-1)
D.aDS=new B.bd(D.TY,A.x,A.x,A.x)
D.Ut=new B.q(null,null,D.aDS,null,null,null,A.k)
D.aDQ=new B.bd(A.x,A.x,D.TY,A.x)
D.aFP=new B.q(A.Q,null,D.aDQ,null,null,null,A.k)
D.aG4=new B.q(A.v,null,null,null,null,null,A.ac)
D.VA=new B.hi(2.2,null,null,null,null,A.an,null,null,null,null)
D.Vs=new B.cI(A.w,null,null,D.VA,null)
D.dR1=new B.z("Nenhuma tese encontrada.",null,A.rK,null,null,null,null,null,null,null,null)
D.aMg=new B.cI(A.w,null,null,D.dR1,null)
D.aNl=new B.hi(2.4,null,null,null,null,A.an,null,null,null,null)
D.doc=new B.a0(22,22,D.aNl,null)
D.dXl=new B.z("Consultando Corpus927\u2026",null,A.bO,null,null,null,null,null,null,null,null)
D.c2N=x([D.doc,A.ag,D.dXl],y.p)
D.dif=new B.aW(A.F,A.d,A.H,A.j,null,A.i,null,0,D.c2N,null)
D.aMt=new B.cI(A.w,null,null,D.dif,null)
D.bi1=new B.U(F.Mo,32,A.f,null,null,null)
D.aMW=new B.cI(A.w,null,null,D.bi1,null)
D.wU=new B.A(1,0.2,0.2,0.2196078431372549,A.p)
D.X_=new B.A(1,0.10196078431372549,0.10196078431372549,0.10980392156862745,A.p)
D.dL0=new B.z("Tema n\xe3o encontrado",null,A.zN,null,null,null,null,null,null,null,null)
D.dL8=new B.z("Talvez o link esteja quebrado ou a colet\xe2nea tenha sido reimportada.",null,A.hm,A.I,null,null,null,null,null,null,null)
D.c_w=x([D.dL0,A.ap,D.dL8],y.p)
D.aUZ=new B.e4(A.C,A.d,A.e,A.j,null,A.i,null,0,D.c_w,null)
D.aT2=new B.A(1,0.13333333333333333,0.13333333333333333,0.14901960784313725,A.p)
D.aYP=new B.h7(1,null,null,null,D.aT2,null)
D.KB=new B.M(0,0,0,96)
D.YC=new B.M(10,14,10,14)
D.b_y=new B.M(12,12,12,40)
D.b0e=new B.M(16,14,16,40)
D.Zh=new B.M(20,16,12,14)
D.b1n=new B.M(20,20,20,24)
D.Zx=new B.M(24,8,24,32)
D.aYO=new B.h7(null,null,null,null,A.je,null)
D.ZW=new B.aM(1,A.P,D.aYO,null)
D.bdA=new B.U(A.he,14,null,null,null,null)
D.ber=new B.U(A.fz,16,A.ao,null,null,null)
D.beW=new B.U(A.c7,14,A.an,null,null,null)
D.bf3=new B.U(A.c7,20,A.an,null,null,null)
D.bfO=new B.U(A.fU,14,A.a_,null,null,null)
D.a14=new B.U(A.dM,18,A.a_,null,null,null)
D.bgY=new B.U(A.c7,16,A.an,null,null,null)
D.bhc=new B.U(A.he,null,A.f,null,null,null)
D.bin=new B.U(A.cg,14,A.a_,null,null,null)
D.bb7=new B.aa(61099,"MaterialIcons",!1)
D.biA=new B.U(D.bb7,10,A.bA,null,null,null)
D.bjD=new B.U(A.c7,20,A.ao,null,null,null)
D.bjL=new B.U(A.he,18,A.f,null,null,null)
D.bka=new B.U(A.bZ,18,A.f,null,null,null)
D.aO5=new B.A(1,0.1803921568627451,0.06274509803921569,0.396078431372549,A.p)
D.a3h=x([A.co,A.Jp,D.aO5],y.O)
D.a6j=x([A.jb,A.Wp,A.WE],y.O)
D.d9d=new B.P("ementa","S\xd3 A EMENTA")
D.d4U=new B.P("tema","S\xd3 O TEMA")
D.d6j=new B.P("tese","S\xd3 A TESE")
D.d9F=new B.P("all","OS TR\xcaS (EMENTA + TEMA + TESE)")
D.bZh=x([D.d9d,D.d4U,D.d6j,D.d9F],y.L)
D.c71=x([],y.C)
D.O4=x([],y.a)
D.c70=x([],y.B)
D.c6Z=x([],y.t)
D.c7_=x([],y.h)
D.c6P=x([],y.m)
D.cKb={ementa:0,tema:1,tese:2}
D.czy=new B.X(D.cKb,["EMENTA","TEMA","TESE"],B.ao("X<e,e>"))
D.cQ8=new B.y(A.kD,D.Vs,null)
D.cQl=new B.y(A.b5,A.o_,null)
D.QL=new B.a0(20,20,D.VA,null)
D.dWa=new B.z("Carregando tema\u2026",null,A.bO,null,null,null,null,null,null,null,null)
D.bFp=x([D.QL,A.ag,D.dWa],y.p)
D.dhs=new B.aW(A.F,A.aj,A.e,A.j,null,A.i,null,0,D.bFp,null)
D.cQE=new B.y(A.kD,D.dhs,null)
D.dKz=new B.z("Nenhuma edi\xe7\xe3o publicada ainda.",null,A.rK,A.I,null,null,null,null,null,null,null)
D.cQN=new B.y(A.Yt,D.dKz,null)
D.dVB=new B.z("Carregando colet\xe2neas\u2026",null,A.bO,null,null,null,null,null,null,null,null)
D.caw=x([D.QL,A.ag,D.dVB],y.p)
D.dhz=new B.aW(A.F,A.aj,A.e,A.j,null,A.i,null,0,D.caw,null)
D.cQR=new B.y(A.kD,D.dhz,null)
D.dIN=new B.z("Sem conte\xfado detalhado dispon\xedvel.",null,A.bO,A.I,null,null,null,null,null,null,null)
D.cRo=new B.y(A.qm,D.dIN,null)
D.d4f=new B.P("",12)
D.d5y=new B.P("",11)
D.d9J=new B.P("Pesquisas Prontas, STF","Temas organizados pelo Supremo Tribunal Federal")
D.da4=new B.P("Pesquisas Prontas, STJ","Colet\xe2neas tem\xe1ticas do Superior Tribunal de Justi\xe7a")
D.aNc=new B.hi(2,null,null,null,null,A.ao,null,null,null,null)
D.dnr=new B.a0(16,16,D.aNc,null)
D.dKs=new B.z("A IA est\xe1 preparando a explica\xe7\xe3o\u2026",null,A.lk,null,null,null,null,null,null,null,null)
D.bOs=x([D.dnr,A.ag,D.dKs],y.p)
D.dhr=new B.aW(A.F,A.d,A.e,A.j,null,A.i,null,0,D.bOs,null)
D.aNn=new B.hi(2,null,null,null,null,A.bA,null,null,null,null)
D.do9=new B.a0(16,16,D.aNn,null)
D.aTD=new B.A(1,0.6549019607843137,0.9529411764705882,0.8156862745098039,A.p)
D.dua=new B.n(!0,D.aTD,null,null,null,null,12.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dOX=new B.z("Refinando com IA para melhor leitura\u2026",null,D.dua,null,null,null,null,null,null,null,null)
D.bJH=x([D.do9,A.ag,D.dOX],y.p)
D.dhJ=new B.aW(A.F,A.d,A.e,A.j,null,A.i,null,0,D.bJH,null)
D.cIL={de:0,da:1,do:2,das:3,dos:4,e:5}
D.dkF=new B.cf(D.cIL,6,B.ao("cf<e>"))
D.aNp=new B.hi(2.2,null,null,null,null,A.f,null,null,null,null)
D.dnu=new B.a0(20,20,D.aNp,null)
D.dss=new B.n(!0,A.f,null,null,null,null,13.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dsu=new B.n(!0,A.fi,null,null,null,null,10.5,A.E,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dsv=new B.n(!0,A.A,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.duh=new B.n(!0,A.a_,null,null,null,null,11,A.J,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dvg=new B.n(!0,A.a_,null,null,null,null,11,A.E,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dwI=new B.n(!0,A.bA,null,null,null,null,9,A.J,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aRF=new B.A(1,0.00784313725490196,0.17254901960784313,0.13333333333333333,A.p)
D.dxe=new B.n(!0,D.aRF,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dyW=new B.n(!0,A.f,null,null,null,null,14,A.J,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.asI=new B.n(!0,A.f,null,null,null,null,21,A.J,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dA2=new B.n(!0,A.fi,null,null,null,null,10.5,A.E,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.asY=new B.n(!0,A.f,null,null,null,null,18,A.J,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dAU=new B.n(!0,A.eJ,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dCe=new B.n(!0,A.f,null,null,null,null,11,A.J,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dCy=new B.n(!0,A.A,null,null,null,null,11,A.J,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dDc=new B.n(!0,A.cv,null,null,null,null,null,A.J,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dDh=new B.n(!0,A.f,null,null,null,null,9,A.J,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dDA=new B.n(!0,A.a_,null,null,null,null,10,A.E,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dG1=new B.n(!0,A.f,null,null,null,null,16.5,A.E,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dIB=new B.z("Nenhum ac\xf3rd\xe3o extra\xeddo",null,A.rQ,null,null,null,null,null,null,null,null)
D.dJE=new B.z("Nenhum tema dispon\xedvel ainda",null,A.zN,null,null,null,null,null,null,null,null)
D.dyF=new B.n(!0,A.f,null,null,null,null,24,A.J,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dO0=new B.z("JURISPRUD\xcaNCIA EM TESES",null,D.dyF,A.I,null,null,null,null,null,null,null)
D.dOp=new B.z("O portal oficial do Corpus927 (ENFAM/STJ) est\xe1 temporariamente inst\xe1vel ou fora do ar. Consulte as decis\xf5es e ac\xf3rd\xe3os para este artigo diretamente nos tribunais:",null,E.RW,null,null,null,null,null,null,null,null)
D.dyv=new B.n(!0,A.eJ,null,null,null,null,13,A.J,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dUi=new B.z("Erro ao carregar ac\xf3rd\xe3os",null,D.dyv,null,null,null,null,null,null,null,null)
D.dV2=new B.z("indispon\xedvel",null,A.pm,null,null,null,null,null,null,null,null)
D.dVX=new B.z("A jurisprud\xeancia da Constitui\xe7\xe3o Federal (e de algumas leis) n\xe3o \xe9 indexada pelo Corpus927. Consulte diretamente os portais oficiais do STF e STJ para este artigo:",null,E.RW,null,null,null,null,null,null,null,null)
D.dWA=new B.z("Voc\xea ainda pode consultar diretamente no portal oficial.",null,A.bw,A.I,null,null,null,null,null,null,null)
D.dXf=new B.z("Jurisprud\xeancia",null,A.rR,null,null,null,null,null,null,null,null)
D.dwJ=new B.n(!0,A.bo,null,null,null,null,11,A.J,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dXG=new B.z("EXPLICA\xc7\xc3O DA IA",null,D.dwJ,null,null,null,null,null,null,null,null)})()};
(a=>{a["1TtcN0Rc/6XnBNrZfZ3d65zu27o="]=a.current})($__dart_deferred_initializers__);