((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,A,G,H,E,C={
j8(d){var x=d==null?null:A.b.u(J.a1(d))
return x==null?"":x},
aSf(d){var x
if(typeof d=="number")x=A.l.aa(d)
else{x=B.bm(C.j8(d),null)
if(x==null)x=0}return x},
dZz(d){var x,w,v,u,t=C.j8(d.h(0,"id")),s=C.j8(d.h(0,"titulo")),r=C.j8(d.h(0,"numero_processo")),q=C.j8(d.h(0,"conteudo")),p=B.a([],y.s),o=y.g.a(d.h(0,"teses"))
o=J.ah(o==null?A.dJ:o)
while(o.t()){x=o.gC(o)
w=x==null?null:A.b.u(J.a1(x))
p.push(w==null?"":w)}o=y.U
p=B.B(new B.S(p,new C.bcw(),o),o.i("G.E"))
o=C.j8(d.h(0,"tese"))
w=C.j8(d.h(0,"ementa"))
v=C.j8(d.h(0,"descricao"))
u=C.j8(d.h(0,"situacao"))
C.j8(d.h(0,"data_publicacao"))
return new C.FE(t,s,r,q,p,o,w,v,u,C.j8(d.h(0,"url_origem")))},
dZy(d){var x,w,v,u,t=C.j8(d.h(0,"codigo")),s=C.j8(d.h(0,"label")),r=C.j8(d.h(0,"tribunal")),q=B.a([],y.G),p=y.g.a(d.h(0,"itens"))
p=J.ah(p==null?A.dJ:p)
x=y.f
w=y.N
v=y.z
while(p.t()){u=p.gC(p)
if(x.b(u))q.push(C.dZz(J.cH(u,w,v)))}return new C.un(t,s,r,q)},
e0M(d){return C.dCT(d)},
dCT(d){var x,w,v,u,t,s=J.O(d),r=C.j8(s.h(d,"id"))
C.j8(s.h(d,"tribunal"))
x=C.j8(s.h(d,"ramo"))
w=C.j8(s.h(d,"assunto"))
v=C.j8(s.h(d,"titulo"))
u=C.j8(s.h(d,"slug"))
t=C.j8(s.h(d,"query_url"))
C.aSf(s.h(d,"ordem"))
return new C.t5(r,x,w,v,u,t)},
e42(d){var x,w,v,u=J.O(d)
C.j8(u.h(d,"id"))
C.j8(u.h(d,"tribunal"))
x=C.aSf(u.h(d,"edicao"))
w=C.j8(u.h(d,"titulo"))
v=C.j8(u.h(d,"ramo"))
C.j8(u.h(d,"data_publicacao"))
return new C.D9(x,w,v,C.aSf(u.h(d,"total_teses")))},
e43(d){var x=J.O(d)
C.j8(x.h(d,"id"))
C.aSf(x.h(d,"edicao"))
return new C.Da(C.aSf(x.h(d,"numero")),C.j8(x.h(d,"tese")),C.j8(x.h(d,"julgados")))},
dMI(d){var x,w,v,u,t,s,r,q
if(d.length===0)return""
if(!A.b.k(d,"_")){x=B.Q("[a-z\xe0\xe1\xe2\xe3\xe9\xea\xed\xf3\xf4\xf5\xfa\xe7]",!0,!1,!1,!1)
x=x.b.test(d)}else x=!1
if(x)return d
x=y.s
w=y.U
v=B.B(new B.S(B.a(d.split("_"),x),new C.dl8(),w),w.i("G.E"))
if(v.length===0)return d
u=new C.dl9()
t=new C.dla()
s=B.a([],x)
for(r=0;r<v.length;++r){q=v[r]
if(u.$1(q)&&r===0)s.push(q)
else if(D.deY.k(0,q.toLowerCase()))s.push(q.toLowerCase())
else s.push(t.$1(q))}if(u.$1(A.c.gP(s))&&s.length>1)return A.c.gP(s)+", "+B.c3(s,1,null,y.N).a5(0," ")
return A.c.a5(s," ")},
aSM(d,e,f){var x=B.hx(1,A.b.u('"art. '+f+'" '+e),A.aR,!0)
switch(d){case"stf":return"https://jurisprudencia.stf.jus.br/pages/search?base=acordaos&sinonimo=true&plural=true&page=1&pageSize=10&queryString="+x+"&sort=_score&sortBy=desc"
case"stj":return"https://scon.stj.jus.br/SCON/pesquisar.jsp?b=ACOR&livre="+x
default:return"https://www.jusbrasil.com.br/jurisprudencia/busca?q="+x}},
ee7(d){var x,w,v,u,t,s,r,q=B.C(y.N,y.Q)
for(x=d.length,w=0;w<d.length;d.length===x||(0,B.J)(d),++w){v=d[w]
J.bl(q.bn(0,v.c,new C.df8()),v)}x=q.$ti.i("bk<1>")
u=B.B(new B.bk(q,x),x.i("G.E"))
A.c.eK(u)
x=B.a([],y.D)
for(t=u.length,w=0;w<u.length;u.length===t||(0,B.J)(u),++w){s=u[w]
r=q.h(0,s)
r.toString
x.push(new B.P(s,r))}return x},
dNv(d){return A.b.u(B.fB(d,B.Q("\\*\\*([^*]+)\\*\\*",!0,!1,!1,!1),new C.dn4(),null))},
dNq(d){var x,w,v,u,t,s,r,q=d.Q
q=q.length!==0?q:d.w
x=A.b.u(q)
q=y.N
w=B.Z(["ementa","","tema","","tese",""],q,q)
if(x.length===0)return w
for(q=B.Q("\\*\\*(Ementa|Tema|Tese)\\*\\*\\s*([\\s\\S]*?)(?=\\n\\s*\\*\\*(?:Ementa|Tema|Tese)\\*\\*|$)",!1,!1,!1,!1).iT(0,x),q=new B.nL(q.a,q.b,q.c),v=y.F,u=!1;q.t();u=!0){t=q.d
s=(t==null?v.a(t):t).b
r=s[1].toLowerCase()
s=s[2]
s.toString
w.m(0,r,C.dNv(s))}if(!u)w.m(0,"ementa",C.dNv(x))
return w},
en1(d){var x,w,v,u,t=null,s=A.b.eC(d,B.Q("(\\*\\*[^*]+\\*\\*)",!0,!1,!1,!1)),r=B.a([],y.n)
for(x=s.length,w=0;w<s.length;s.length===x||(0,B.J)(s),++w){v=s[w]
if(A.b.S(v,"**")&&A.b.cT(v,"**")&&v.length>4){u=A.b.Y(v,2,v.length-2)
r.push(new B.bg(u,t,t,A.a2,t,t,t,t,t,t,D.dxe))}else if(v.length!==0)r.push(new B.bg(v,t,t,A.a2,t,t,t,t,t,t,t))}return B.eA(B.bu(r,t,t,t,t,t,t,t,t,t,t),t,t,t,B.a6(t,t,A.f.j(0.9),t,t,t,t,t,t,t,t,12.5,t,t,t,t,1.6,!0,t,t,t,t,t,t,t,t),t)},
ekA(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=new C.dlI(),k=new C.dlJ(),j=B.a([new B.P(e,16),D.cZR],y.m)
for(x=d.length,w=0;w<d.length;d.length===x||(0,B.J)(d),++w){v=d[w]
u=A.b.u(v.b)
if(u.length===0)continue
j.push(new B.P(v.a.toUpperCase(),11))
for(v=k.$2(u,92),u=v.length,t=0;t<v.length;v.length===u||(0,B.J)(v),++t)j.push(new B.P(v[t],11))
j.push(D.d0a)}s=B.a([],y.E)
for(r=0;x=j.length,r<x;r=q){q=r+46
s.push(A.c.dO(j,r,q>x?x:q))}if(s.length===0)s.push(D.c2d)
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
p.push("<< /Length "+A.jf.bX(n).length+" >>\nstream\n"+n+"\nendstream")}m=B.a([],y._)
for(r=0,x="%PDF-1.4\n";r<p.length;r=q){m.push(A.jf.bX(x.charCodeAt(0)==0?x:x).length)
q=r+1
x+=""+q+" 0 obj\n"+p[r]+"\nendobj\n"}v=A.jf.bX(x.charCodeAt(0)==0?x:x)
u=""+(p.length+1)
x+="xref\n0 "+u+"\n0000000000 65535 f \n"
for(o=m.length,w=0;w<o;++w)x+=A.b.aV(A.m.n(m[w]),10,"0")+" 00000 n \n"
x+="trailer\n<< /Size "+u+" /Root 1 0 R >>\nstartxref\n"+v.length+"\n%%EOF"
return new Uint8Array(B.iC(A.jf.bX(x.charCodeAt(0)==0?x:x)))},
FE:function FE(d,e,f,g,h,i,j,k,l,m){var _=this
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
bcw:function bcw(){},
un:function un(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a3Y:function a3Y(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
t5:function t5(d,e,f,g,h,i){var _=this
_.a=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i},
Eo:function Eo(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
D9:function D9(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.r=g},
Da:function Da(d,e,f){this.c=d
this.d=e
this.e=f},
dl8:function dl8(){},
dl9:function dl9(){},
dla:function dla(){},
dlb:function dlb(){},
df8:function df8(){},
dn4:function dn4(){},
dlI:function dlI(){},
dlJ:function dlJ(){},
q8(d){var x=d==null?null:A.b.u(J.a1(d))
return x==null?"":x},
du5(d){var x
if(typeof d=="number")x=A.l.aa(d)
else{x=B.bm(C.q8(d),null)
if(x==null)x=0}return x},
ID(d){var x=0,w=B.k(y.H),v,u
var $async$ID=B.f(function(e,f){if(e===1)return B.h(f,w)
for(;;)switch(x){case 0:u=B.j2(d)
if(u==null){x=1
break}x=3
return B.b(B.hp(u,A.dA,null),$async$ID)
case 3:case 1:return B.i(v,w)}})
return B.j($async$ID,w)},
akU(d,e){var x=0,w=B.k(y.H)
var $async$akU=B.f(function(f,g){if(f===1)return B.h(g,w)
for(;;)switch(x){case 0:x=2
return B.b(B.mR(new B.lu(e)),$async$akU)
case 2:if(d.e!=null)d.X(y.q).f.aA(B.bV(null,null,null,null,null,A.r,null,B.c("Copiado",null,null,null,null,null,null,null,null,null),null,A.a3,null,null,null,null,null,null,null,null,null,null))
return B.i(null,w)}})
return B.j($async$akU,w)},
E0(d){var x=0,w=B.k(y.I),v,u,t,s,r,q,p,o
var $async$E0=B.f(function(e,f){if(e===1)return B.h(f,w)
for(;;)switch(x){case 0:x=3
return B.b(d.aQ(0,A.Bi),$async$E0)
case 3:p=f
o=B.a([],y.Y)
for(u=J.ah(y.j.a(p)),t=y.f,s=y.N,r=y.z;u.t();){q=u.gC(u)
if(t.b(q))o.push(J.cH(q,s,r))}v=o
x=1
break
case 1:return B.i(v,w)}})
return B.j($async$E0,w)},
aSl(d){var x,w,v,u,t=y.f
if(t.b(d))return J.cH(d,y.N,y.z)
if(typeof d=="string"&&d.length!==0)try{x=A.T.bA(0,d,null)
if(t.b(x)){t=J.cH(x,y.N,y.z)
return t}}catch(u){w=B.V(u)
v=B.ak(u)}return A.c_},
Q0(d,e,f,g,h,i,j){return C.efq(d,e,f,g,h,i,j)},
efq(b3,b4,b5,b6,b7,b8,b9){var x=0,w=B.k(y.Z),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2
var $async$Q0=B.f(function(c0,c1){if(c0===1){t.push(c1)
x=u}for(;;)switch(x){case 0:a8=B.jM(b7,0,b7.length,A.aR,!1)
a9=A.b.u(B.a8(a8,"Art.",""))
a8=y.N
d=B.dL([b9,b9.toLowerCase()],a8)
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
return B.b(C.E0(d.a6("jurisprudencia_leis_map").aO(0,"corpus_lei_id, nome_exibicao, ativo").jU("slug_local",a1)),$async$Q0)
case 3:d=b2.ah(c1)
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
return B.b(C.E0(a0.a6("vade_mecum_leis").aO(0,"slug, nome, numero_lei, ano_lei").nl("slug.eq."+b9+",tabela_nome.eq."+b9).c9(1)),$async$Q0)
case 11:p=c1
if(J.cp(p))q=J.eO(p)
a0=q
if(C.q8(a0==null?null:J.w(a0,"nome")).length!==0){a0=q
a3=C.q8(a0==null?null:J.w(a0,"nome"))}else a3=s
o=a3
a0=q
if(C.q8(a0==null?null:J.w(a0,"numero_lei")).length!==0){a0=q
a4=C.q8(a0==null?null:J.w(a0,"numero_lei"))}else{a0=B.Q("\\d[\\d.]*",!0,!1,!1,!1).bH(b3)
a4=a0==null?null:a0.b[0]}n=a4
d=d.b.ax
d===$&&B.d()
a0=q
a0=a0==null?null:J.w(a0,"ano_lei")
x=12
return B.b(d.qH("corpus927-descobrir",B.Z(["slug_local",b9,"nome",o,"numero_lei",n,"ano_lei",a0,"apply",!0],a8,y.z)).aQ(0,A.lA),$async$Q0)
case 12:m=c1
l=C.aSl(m.a)
k=J.w(l,"matched")
if(J.x(J.w(l,"confident"),!0)&&y.f.b(k)){r=C.du5(J.w(k,"corpus_lei_id"))
s=J.ao(o)!==0?o:C.q8(J.w(k,"nome"))}else s=o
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
r=C.du5(d.h(a2,"corpus_lei_id"))
if(C.q8(d.h(a2,"nome_exibicao")).length!==0)s=C.q8(d.h(a2,"nome_exibicao"))
case 5:j=B.aw(a8)
u=14
d=$.bb().b
d===$&&B.d()
x=17
return B.b(C.E0(d.a6("jurisprudencia_favoritos").aO(0,"corpus_item_id").ah("slug_local",b9).ah("numero_artigo",a9)),$async$Q0)
case 17:i=c1
h=B.aw(a8)
for(d=J.ah(i);d.t();){g=d.gC(d)
a0=J.w(g,"corpus_item_id")
a0=a0==null?null:A.b.u(J.a1(a0))
if(a0==null)a0=""
J.bl(h,a0)}j=h
u=2
x=16
break
case 14:u=13
b1=t.pop()
f=B.V(b1)
e=B.ak(b1)
x=16
break
case 13:x=2
break
case 16:if(J.x(r,-1)){v=new C.a3Y(s,D.Nn,0,!0,j)
x=1
break}h=$.bb().b
h===$&&B.d()
h=h.ax
h===$&&B.d()
b2=C
x=18
return B.b(h.qH("corpus927-fetch",B.Z(["corpus_lei_id",r,"numero_artigo",a9,"force",b4],a8,y.K)).aQ(0,A.Xf),$async$Q0)
case 18:l=b2.aSl(c1.a)
if(C.q8(l.h(0,"error")).length!==0)throw B.t(B.aN(C.q8(l.h(0,"error"))))
h=B.a([],y.a)
d=y.g.a(l.h(0,"categorias"))
d=J.ah(d==null?A.dJ:d)
a0=y.f
a6=y.z
while(d.t()){a7=d.gC(d)
if(a0.b(a7))h.push(C.dZy(J.cH(a7,a8,a6)))}v=new C.a3Y(s,h,C.du5(l.h(0,"total_itens")),!1,j)
x=1
break
case 1:return B.i(v,w)
case 2:return B.h(t.at(-1),w)}})
return B.j($async$Q0,w)},
duA(d){var x=null,w=d==="STF"?A.aZ:A.aj,v=w.j(0.18),u=B.o(6),t=B.a3(w.j(0.45),1)
return B.p(x,B.c(d,x,x,x,x,x,B.a6(x,x,w,x,x,x,x,x,x,x,x,10,x,x,A.K,x,x,!0,x,1,x,x,x,x,x,x),x,x,x),A.h,x,x,new B.q(v,x,t,u,x,x,A.k),x,x,x,x,A.h6,x,x,x)},
e3S(d,e,f,g,h,i){return new C.Ha(i,g,f,h,e,d,null)},
dJG(d,e,f,g,h,i,j,k,l){var x,w,v,u=null,t=B.a5(e,A.bj,y.w).w,s=y.p,r=B.a([B.cn(u,B.p(u,A.kC,A.h,u,u,new B.q(A.A.j(0.4),u,B.a3(A.f.j(0.25),1),u,u,u,A.ac),u,48,u,u,u,u,u,48),A.E,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.ddg(e),u,u,u,u,u,u,u,u,u,u,!1,A.aE),B.R(B.u(B.a([B.c(f.toUpperCase(),u,u,u,u,u,B.a6(u,u,A.f.j(0.7),u,u,u,u,u,u,u,u,10,u,u,u,u,u,!0,u,2.4,u,u,u,u,u,u),u,u,u),B.c(l.toUpperCase(),u,u,u,u,u,D.arO,u,u,u)],s),A.j,u,A.d,A.e,0,A.i),1)],s)
if(h!=null){x=i?u:h
w=A.A.j(0.25)
v=i?D.cL9:D.bfU
r.push(B.cn(u,B.p(u,v,A.h,u,u,new B.q(w,u,u,u,u,u,A.ac),u,44,u,u,u,u,u,44),A.E,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,u,u,u,u,u,u,u,u,!1,A.aE))}else r.push(A.api)
r=B.F(r,A.j,u,A.d,A.e,0,u,u)
x=A.f.j(0.15)
w=B.o(16)
v=B.a3(A.f.j(0.25),1)
w=B.a([B.p(u,B.af(g,A.f,u,u,u,28),A.h,u,u,new B.q(x,u,v,w,u,u,A.k),u,56,u,u,u,u,u,56),A.y,B.c(k,u,u,u,u,u,A.p9,A.I,u,u)],s)
if(j.length!==0)A.c.v(w,B.a([A.ad,B.c(j,u,u,u,u,u,B.a6(u,u,A.f.j(0.85),u,u,u,u,u,u,u,u,14,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),A.I,u,u)],s))
if(d!=null)A.c.v(w,B.a([A.aF,new B.b8(A.t1,d,u)],s))
return B.p(u,B.u(B.a([new B.y(new B.M(16,t.r.b+12,16,8),r,u),new B.y(D.YG,B.u(w,A.j,u,A.d,A.e,0,A.i),u)],s),A.j,u,A.d,A.e,0,A.i),A.h,u,u,D.aDx,u,u,u,u,u,u,u,u)},
e3V(d){return new C.Hi(d,null)},
e3Y(d){return new C.Hp(d,null)},
Ha:function Ha(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aO4:function aO4(d){var _=this
_.e=_.d=null
_.f=!0
_.r=!1
_.w="todos"
_.x=""
_.y=d
_.c=_.a=null},
cIY:function cIY(d,e){this.a=d
this.b=e},
cIZ:function cIZ(d,e){this.a=d
this.b=e},
cJ_:function cJ_(d,e){this.a=d
this.b=e},
cJk:function cJk(d){this.a=d},
cJl:function cJl(){},
cIU:function cIU(d,e){this.a=d
this.b=e},
cIV:function cIV(d,e){this.a=d
this.b=e},
cIW:function cIW(d){this.a=d},
cIX:function cIX(d){this.a=d},
cJb:function cJb(d){this.a=d},
cJa:function cJa(d,e){this.a=d
this.b=e},
cJc:function cJc(d){this.a=d},
cJd:function cJd(){},
cJe:function cJe(d){this.a=d},
cJf:function cJf(){},
cJg:function cJg(){},
cJh:function cJh(){},
cJj:function cJj(d,e){this.a=d
this.b=e},
cJi:function cJi(d,e){this.a=d
this.b=e},
cJ0:function cJ0(){},
cJ1:function cJ1(){},
cJ2:function cJ2(d,e){this.a=d
this.b=e},
cJ4:function cJ4(d){this.a=d},
cJ3:function cJ3(d){this.a=d},
cIS:function cIS(d,e){this.a=d
this.b=e},
cIR:function cIR(d,e){this.a=d
this.b=e},
cIP:function cIP(d){this.a=d},
cIQ:function cIQ(d){this.a=d},
cIO:function cIO(){},
cJ6:function cJ6(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cJ7:function cJ7(d,e,f){this.a=d
this.b=e
this.c=f},
cJ8:function cJ8(d,e,f){this.a=d
this.b=e
this.c=f},
cJ9:function cJ9(d,e){this.a=d
this.b=e},
cJ5:function cJ5(){},
cIT:function cIT(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Oq:function Oq(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
abv:function abv(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
bR_:function bR_(){},
bQX:function bQX(d){this.a=d},
bQY:function bQY(d,e){this.a=d
this.b=e},
bQZ:function bQZ(d){this.a=d},
bR1:function bR1(d){this.a=d},
bR2:function bR2(d){this.a=d},
bR3:function bR3(d,e,f){this.a=d
this.b=e
this.c=f},
bR0:function bR0(){},
ddg:function ddg(d){this.a=d},
Hi:function Hi(d,e){this.c=d
this.a=e},
aOk:function aOk(d){var _=this
_.d=null
_.e=""
_.f=d
_.c=_.a=null},
cV6:function cV6(d,e){this.a=d
this.b=e},
cV7:function cV7(d){this.a=d},
cVd:function cVd(d){this.a=d},
cVe:function cVe(d){this.a=d},
cVc:function cVc(d,e){this.a=d
this.b=e},
cVa:function cVa(d,e){this.a=d
this.b=e},
cV9:function cV9(d,e){this.a=d
this.b=e},
cVb:function cVb(d,e,f){this.a=d
this.b=e
this.c=f},
cV8:function cV8(d,e,f){this.a=d
this.b=e
this.c=f},
No:function No(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aOj:function aOj(){var _=this
_.d=null
_.e=!0
_.f=null
_.r=!1
_.c=_.a=_.w=null},
cV_:function cV_(d,e){this.a=d
this.b=e},
cV0:function cV0(d){this.a=d},
cUX:function cUX(d){this.a=d},
cUY:function cUY(d,e){this.a=d
this.b=e},
cUZ:function cUZ(d){this.a=d},
cV5:function cV5(d){this.a=d},
cV1:function cV1(d){this.a=d},
cV2:function cV2(d){this.a=d},
cV3:function cV3(d,e,f){this.a=d
this.b=e
this.c=f},
cV4:function cV4(d){this.a=d},
cUW:function cUW(d,e){this.a=d
this.b=e},
cUV:function cUV(d){this.a=d},
cUU:function cUU(d,e){this.a=d
this.b=e},
Oo:function Oo(d,e,f){this.c=d
this.d=e
this.a=f},
abs:function abs(){var _=this
_.d=$
_.e=!1
_.c=_.a=_.f=null},
bQh:function bQh(d){this.a=d},
bQi:function bQi(d,e){this.a=d
this.b=e},
bQj:function bQj(d){this.a=d},
bQf:function bQf(d){this.a=d},
bQg:function bQg(d){this.a=d},
bQe:function bQe(d,e,f){this.a=d
this.b=e
this.c=f},
bQd:function bQd(d,e,f){this.a=d
this.b=e
this.c=f},
bQ3:function bQ3(){},
bQ4:function bQ4(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bQ5:function bQ5(){},
bQ6:function bQ6(d,e,f){this.a=d
this.b=e
this.c=f},
bQ2:function bQ2(d,e){this.a=d
this.b=e},
bQ7:function bQ7(d,e,f){this.a=d
this.b=e
this.c=f},
bQ1:function bQ1(d,e,f){this.a=d
this.b=e
this.c=f},
bQ8:function bQ8(){},
bQ9:function bQ9(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bQa:function bQa(){},
bQb:function bQb(){},
bQc:function bQc(){},
bQk:function bQk(d){this.a=d},
bQl:function bQl(d){this.a=d},
Hp:function Hp(d,e){this.c=d
this.a=e},
aOB:function aOB(){var _=this
_.d=null
_.e=""
_.c=_.a=null},
d3y:function d3y(d,e){this.a=d
this.b=e},
d3z:function d3z(d){this.a=d},
d3C:function d3C(d){this.a=d},
d3D:function d3D(d){this.a=d},
d3E:function d3E(d){this.a=d},
d3B:function d3B(d,e){this.a=d
this.b=e},
d3A:function d3A(d,e){this.a=d
this.b=e},
d3x:function d3x(d,e){this.a=d
this.b=e},
OL:function OL(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aFn:function aFn(){var _=this
_.d=null
_.e=""
_.c=_.a=null},
bZO:function bZO(d,e){this.a=d
this.b=e},
bZP:function bZP(d){this.a=d},
bZR:function bZR(d){this.a=d},
bZS:function bZS(d){this.a=d},
bZT:function bZT(d){this.a=d},
bZQ:function bZQ(d,e){this.a=d
this.b=e},
aaP:function aaP(d,e,f){this.c=d
this.d=e
this.a=f},
aC3:function aC3(){var _=this
_.e=_.d=!1
_.c=_.a=null},
bNT:function bNT(d,e){this.a=d
this.b=e},
bNR:function bNR(d){this.a=d},
bNS:function bNS(d){this.a=d},
bNP:function bNP(d){this.a=d},
bNU:function bNU(d){this.a=d},
bNQ:function bNQ(d){this.a=d}},D,F,I
J=c[1]
B=c[0]
A=c[2]
G=c[20]
H=c[40]
E=c[45]
C=a.updateHolder(c[10],C)
D=c[44]
F=c[42]
I=c[46]
C.FE.prototype={
gqT(){var x=this.f
if(!(x.length!==0)){x=this.e
x=x.length===0?"":A.c.gP(x)}return x},
gvm(){var x=this.w
if(!(x.length!==0)){x=this.e
x=x.length>1?x[1]:""}return x}}
C.un.prototype={}
C.a3Y.prototype={}
C.t5.prototype={}
C.Eo.prototype={}
C.D9.prototype={}
C.Da.prototype={}
C.Ha.prototype={
N(){return new C.aO4(B.aw(y.N))}}
C.aO4.prototype={
gut(){var x,w=this.d
w=w==null?null:w.a
if(w==null){w=this.a
x=w.e
w=x.length!==0?x:w.c}return w},
a0(){this.a4()
this.Go(!1)},
Go(d){return this.baM(d)},
baM(d){var x=0,w=B.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$Go=B.f(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:s.l(new C.cIY(s,d))
u=4
p=s.a
o=p.c
n=p.d
m=p.e
l=p.f
k=p.r
x=7
return B.b(C.Q0(p.w,d,k,m,n,l,o),$async$Go)
case 7:j=f
r=j
if(s.c==null){x=1
break}s.l(new C.cIZ(s,r))
u=2
x=6
break
case 4:u=3
h=t.pop()
q=B.V(h)
if(s.c==null){x=1
break}s.l(new C.cJ_(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return B.i(v,w)
case 2:return B.h(t.at(-1),w)}})
return B.j($async$Go,w)},
biL(d){var x,w,v=A.b.u(this.x).toLowerCase()
if(v.length===0)return!0
x=!0
if(!A.b.k(d.b.toLowerCase(),v))if(!A.b.k(d.c.toLowerCase(),v)){w=d.d
if(!A.b.k(w.toLowerCase(),v))if(!A.b.k(d.gqT().toLowerCase(),v)){x=d.r
x=x.length!==0?x:w
x=A.b.k(x.toLowerCase(),v)}}return x},
gbKm(){var x,w,v,u,t,s=this.d,r=s==null?null:s.b
if(r==null)r=D.Nn
s=B.a([],y.a)
for(x=r.length,w=0;w<r.length;r.length===x||(0,B.J)(r),++w){v=r[w]
u=this.w
if(u==="todos"||u==="favoritos"||v.c===u){u=v.d
t=B.T(u).i("S<1>")
u=B.B(new B.S(u,new C.cJk(this),t),t.i("G.E"))
s.push(new C.un(v.a,v.b,v.c,u))}}x=y.M
s=B.B(new B.S(s,new C.cJl(),x),x.i("G.E"))
return s},
gbIn(){var x,w,v,u,t,s=B.C(y.N,y.r),r=this.d
r=r==null?null:r.b
if(r==null)r=D.Nn
x=r.length
w=0
for(;w<r.length;r.length===x||(0,B.J)(r),++w){v=r[w]
u=v.c
t=s.h(0,u)
if(t==null)t=0
s.m(0,u,t+v.d.length)}return s},
LJ(d,e){return this.b5K(d,e)},
b5K(d,e){var x=0,w=B.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$LJ=B.f(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:n=$.bb()
m=n.b
m===$&&B.d()
p=m.gaN().e.a
p=(p==null?null:p.r)==null
if(p){s.c.X(y.q).f.aA(B.bV(null,null,null,null,null,A.r,null,B.c("Fa\xe7a login para favoritar",null,null,null,null,null,null,null,null,null),null,A.a3,null,null,null,null,null,null,null,null,null,null))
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
case 7:n=n.a6("jurisprudencia_favoritos").hb(0).ah("user_id",r)
p=q
x=10
return B.b(n.ah("corpus_item_id",p==null?m:p),$async$LJ)
case 10:s.l(new C.cIU(s,e))
x=8
break
case 9:n=n.a6("jurisprudencia_favoritos")
m=s.a
p=m.c
m=m.d
m=B.jM(m,0,m.length,A.aR,!1)
x=11
return B.b(n.ev(0,B.Z(["user_id",r,"corpus_item_id",q,"categoria",d.b,"titulo",e.b,"conteudo",e.d,"url_origem",e.z,"slug_local",p,"numero_artigo",A.b.u(B.a8(m,"Art.",""))],y.N,y.X)),$async$LJ)
case 11:s.l(new C.cIV(s,e))
n=s.c
if(n!=null)n.X(y.q).f.aA(B.bV(null,null,null,null,null,A.r,null,B.c("Adicionado aos favoritos",null,null,null,null,null,null,null,null,null),null,A.a3,null,null,null,null,null,null,null,null,null,null))
case 8:u=2
x=6
break
case 4:u=3
l=t.pop()
n=s.c
if(n!=null)n.X(y.q).f.aA(B.bV(null,null,null,null,null,A.r,null,B.c("N\xe3o foi poss\xedvel favoritar agora",null,null,null,null,null,null,null,null,null),null,A.a3,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return B.i(v,w)
case 2:return B.h(t.at(-1),w)}})
return B.j($async$LJ,w)},
B(d){var x=null,w=B.a5(d,A.Y,y.w).w.a.a>=1024?56:16,v=this.b9R()
return B.bT(x,A.Q,B.u(B.a([v,B.R(this.f?D.aKw:B.bw(!0,x,B.a([B.aU(new B.b8(A.pt,this.bdE(),x),x,x,x)],y.p),x,x,new B.M(w,16,w,96),x,x,A.C,!1),1)],y.p),A.j,x,A.d,A.e,0,A.i),x,x,x,x)},
b9R(){var x,w,v,u,t,s=this,r=null,q=s.c
q.toString
q=B.a5(q,A.bj,y.w).w
x=B.aK(!1,A.B,!0,r,B.ar(!1,r,!0,A.Q0,A.aq,!0,r,r,r,r,r,r,r,r,r,r,r,new C.cIW(s),r,r,r,r,r,r,r),A.h,A.v,0,r,r,A.aq,r,r,A.N)
w=C.dMI(s.gut())
v=s.a.d
v=B.jM(v,0,v.length,A.aR,!1)
u=y.p
v=B.R(B.u(B.a([D.dR4,B.c(w+", Art. "+A.b.u(B.a8(v,"Art.","")),r,1,A.u,r,r,A.bt,r,r,r)],u),A.j,r,A.ah,A.e,0,A.i),1)
w=s.r
t=w?r:new C.cIX(s)
return B.p(r,new B.b8(A.h2,B.F(B.a([A.dV,x,v,B.aS(r,r,r,r,w?D.dhP:D.bdk,r,r,t,r,r,r,"Atualizar cache",r),A.O],u),A.j,r,A.d,A.e,0,r,r),r),A.h,r,r,D.aDU,r,r,r,r,new B.M(0,q.r.b,0,0),r,r,r)},
bdE(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h="Art.",g="Buscar ac\xf3rd\xe3os sobre este artigo"
if(j.e!=null)return j.bbf()
x=j.d
if(x==null)return A.bf
if(x.d){w=B.o(16)
v=B.a3(A.j2,1)
u=j.gut()
t=j.a.d
t=B.jM(t,0,t.length,A.aR,!1)
s=y.p
t=B.F(B.a([D.bbc,A.O,B.R(B.c(u+", Art. "+A.b.u(B.a8(t,h,"")),i,i,i,i,i,A.fY,i,i,i),1)],s),A.j,i,A.d,A.e,0,i,i)
u=j.gut()
r=j.a.d
r=B.jM(r,0,r.length,A.aR,!1)
u=j.Mr("STF",g,C.aSM("stf",u,A.b.u(B.a8(r,h,""))),A.aZ)
r=j.gut()
q=j.a.d
q=B.jM(q,0,q.length,A.aR,!1)
return B.p(i,B.u(B.a([t,A.y,D.dPN,A.an,u,A.a0,j.Mr("STJ",g,C.aSM("stj",r,A.b.u(B.a8(q,h,""))),A.aj)],s),A.n,i,A.d,A.e,0,A.i),A.h,i,i,new B.q(A.v,i,v,w,i,i,A.k),i,i,i,i,A.ar,i,i,i)}p=j.gbKm()
o=j.gbIn()
w=x.c
v=""+w
u=B.bu(i,i,i,i,i,i,i,i,i,A.ej,v+" ")
t=y.p
u=B.a([B.F(B.a([D.bd5,A.aO,B.eA(B.bu(B.a([u,B.bu(i,i,i,i,i,i,i,i,i,A.bN,w===1?"resultado":"resultados")],y.R),i,i,i,i,i,i,i,i,i,i),i,i,i,i,i),A.bs,D.bev,A.bM,B.c(""+j.y.a,i,i,i,i,i,A.bt,i,i,i)],t),A.j,i,A.d,A.e,0,i,i),A.y],t)
if(o.a!==0||j.y.a!==0){w=B.o(999)
s=B.a3(D.o1,1)
v=B.a([j.aEd("todos","Todos \xb7 "+v)],t)
for(r=new B.bs(o,B.H(o).i("bs<1,2>")).gR(0);r.t();){n=r.d
q=n.a
v.push(j.aEe(q,q+" \xb7 "+n.b,q))}v.push(j.aEd("favoritos","\u2665 "+j.y.a))
A.c.v(u,B.a([B.dG(B.p(i,B.F(v,A.j,i,A.d,A.e,0,i,i),A.h,i,i,new B.q(A.v,i,s,w,i,i,A.k),i,i,i,i,A.e8,i,i,i),i,A.E,i,i,i,i,!1,A.H),A.y],t))}w=B.a6(i,i,A.f.j(0.45),i,i,i,i,i,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i)
u.push(B.cK(i,A.t,!1,i,!0,A.r,i,B.cO(),i,i,i,i,i,i,2,B.e5(i,new B.c1(4,B.o(999),D.A7),i,A.ob,i,i,i,i,!0,new B.c1(4,B.o(999),D.A7),i,i,i,i,i,A.v,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,w,"Buscar por ementa, processo\u2026",i,i,i,i,i,i,i,i,i,i,!0,!0,!1,i,D.a0d,i,i,i,i,i,i,i,i,i,i,i,i,i),A.E,!0,i,i,!0,i,!1,i,A.aJ,i,i,i,i,i,i,i,i,i,1,i,i,!1,"\u2022",i,new C.cJb(j),i,i,i,!1,i,i,!1,i,!0,i,A.ar,i,i,i,i,i,i,i,i,i,i,i,A.id,!0,A.af,i,A.aU,i,i,i,i))
u.push(A.aF)
if(p.length===0){w=B.af(A.ca,A.a_.j(0.45),i,i,i,40)
u.push(new B.y(A.XD,B.u(B.a([w,A.y,B.c(j.w==="favoritos"?"Nenhum favorito ainda.":"Nenhuma jurisprud\xeancia encontrada para este artigo.",i,i,i,i,i,A.rs,A.I,i,i)],t),A.j,i,A.d,A.e,0,A.i),i))}else for(w=j.bxQ(p),v=w.length,s=B.T(p).i("S<1>"),m=0;m<w.length;w.length===v||(0,B.J)(w),++m){l=w[m]
r=B.a([new B.aW(A.H,A.d,A.e,A.j,i,A.i,i,0,B.a([C.duA(l),A.ai,D.Z4,A.ai,B.c(""+new B.S(p,new C.cJc(l),s).cX(0,0,new C.cJd())+" itens",i,i,i,i,i,A.d9,i,i,i)],t),i),A.a0],t)
for(q=A.c.gR(p),k=new B.j4(q,new C.cJe(l));k.t();)A.c.v(r,B.a([j.bbe(q.gC(0)),A.M],t))
r.push(A.an)
A.c.v(u,r)}return B.u(u,A.n,i,A.d,A.e,0,A.i)},
bxQ(d){var x=new B.a2(d,new C.cJf(),B.T(d).i("a2<1,e>")).dw(0),w=B.B(x,B.H(x).c)
A.c.bE(w,new C.cJg())
return w},
aEe(d,e,f){var x,w,v,u=null,t=this.w===d,s=f!=null
if(s)x=f==="STF"?A.aZ:A.aj
else x=A.bV
w=t?x:A.G
v=B.o(999)
if(t)s=s?A.f:A.A
else s=A.a_
return B.cn(u,B.p(A.w,B.c(e,u,u,u,u,u,B.a6(u,u,s,u,u,u,u,u,u,u,u,13,u,u,A.W,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),A.h,u,u,new B.q(w,u,u,v,u,u,A.k),u,36,u,u,A.od,u,u,u),A.E,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.cJj(this,d),u,u,u,u,u,u,u,u,u,u,!1,A.aE)},
aEd(d,e){return this.aEe(d,e,null)},
bbe(d){var x,w,v,u,t=null,s=d.d,r=new B.a2(s,new C.cJ0(),B.T(s).i("a2<1,e>")).bF(0,new C.cJ1()),q=B.jj(r,4,r.$ti.i("G.E")).a5(0," \xb7 ")
r=B.o(16)
x=B.a3(A.j2,1)
w=y.p
v=B.a([B.c(d.b,t,1,A.u,t,t,A.mi,t,t,t)],w)
if(q.length!==0)A.c.v(v,B.a([A.aN,B.c(q,t,1,A.u,t,t,A.bt,t,t,t)],w))
v=B.R(B.u(v,A.n,t,A.d,A.e,0,A.i),1)
u=B.o(999)
return B.cn(t,B.p(t,B.F(B.a([v,A.ai,B.p(A.w,B.c(""+s.length,t,t,t,t,t,D.dwC,t,t,t),A.h,t,A.Ts,new B.q(A.bV,t,t,u,t,t,A.k),t,24,t,t,E.YQ,t,t,t),A.bM,E.CL],w),A.j,t,A.d,A.e,0,t,t),A.h,t,t,new B.q(A.v,t,x,r,t,t,A.k),t,t,t,t,A.bC,t,t,t),A.E,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new C.cJ2(this,d),t,t,t,t,t,t,t,t,t,t,!1,A.aE)},
Mr(d,e,f,g){var x=null,w=g.j(0.16),v=B.o(12),u=B.a3(g.j(0.45),1),t=y.p
return B.cn(x,B.p(x,B.F(B.a([B.R(B.u(B.a([B.c(d,x,x,x,x,x,B.a6(x,x,g,x,x,x,x,x,x,x,x,16,x,x,A.K,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),B.c(e,x,x,x,x,x,B.a6(x,x,g.j(0.85),x,x,x,x,x,x,x,x,12,x,x,x,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],t),A.n,x,A.d,A.e,0,A.i),1),B.af(A.fJ,g,x,x,x,18)],t),A.j,x,A.d,A.e,0,x,x),A.h,x,x,new B.q(w,x,u,v,x,x,A.k),x,x,x,x,A.ae,x,x,x),A.E,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cJ4(f),x,x,x,x,x,x,x,x,x,x,!1,A.aE)},
bbf(){var x,w,v,u,t=this,s=null,r="Art.",q=A.mF.j(0.45),p=B.o(16),o=B.a3(A.au.j(0.35),1),n=t.gut(),m=t.a.d
m=B.jM(m,0,m.length,A.aR,!1)
x=y.p
m=B.F(B.a([D.bfM,A.O,B.R(B.c(n+", Art. "+A.b.u(B.a8(m,r,"")),s,s,s,s,s,A.fY,s,s,s),1),B.eQ(D.b9J,s,A.RC,new C.cJ3(t),s)],x),A.j,s,A.d,A.e,0,s,s)
n=t.gut()
w=t.a.d
w=B.jM(w,0,w.length,A.aR,!1)
n=t.Mr("STF","Pesquisar ac\xf3rd\xe3os no STF",C.aSM("stf",n,A.b.u(B.a8(w,r,""))),A.aZ)
w=t.gut()
v=t.a.d
v=B.jM(v,0,v.length,A.aR,!1)
w=t.Mr("STJ","Pesquisar ac\xf3rd\xe3os no STJ",C.aSM("stj",w,A.b.u(B.a8(v,r,""))),A.aj)
v=t.gut()
u=t.a.d
u=B.jM(u,0,u.length,A.aR,!1)
return B.p(s,B.u(B.a([m,A.y,D.dIk,A.an,n,A.a0,w,A.a0,t.Mr("Jusbrasil","Pesquisa unificada em todos os tribunais",C.aSM("jusbrasil",v,A.b.u(B.a8(u,r,""))),A.a_)],x),A.n,s,A.d,A.e,0,A.i),A.h,s,s,new B.q(q,s,o,p,s,s,A.k),s,s,s,s,A.ar,s,s,s)},
b39(d){var x=this.c
x.toString
B.d_(A.Q,null,new C.cIS(this,d),null,x,!0,!0,!0,A.d3,null,!1,!1,y.H)},
bbh(d,e,f){var x,w,v,u=this,t=null,s=u.y.k(0,e.a),r=B.o(16),q=B.a3(A.j2,1),p=y.p,o=B.a([],p),n=e.b
if(n.length!==0)o.push(B.c(n,t,t,t,t,t,D.dA0,t,t,t))
n=e.x
if(n.length!==0){x=A.aj.j(0.15)
w=B.o(999)
v=B.a3(A.aj.j(0.35),1)
o.push(B.p(t,B.c(n.toUpperCase(),t,t,t,t,t,D.dmH,t,t,t),A.h,t,t,new B.q(x,t,v,w,t,t,A.k),t,t,t,t,A.K2,t,t,t))}o=B.a([B.ck(A.aB,o,A.aL,t,6,8)],p)
n=e.c
if(n.length!==0)A.c.v(o,B.a([A.ad,B.c(n,t,t,t,t,t,A.fX,t,t,t)],p))
o=B.R(B.u(o,A.n,t,A.d,A.e,0,A.i),1)
n=s?"Remover favorito":"Favoritar"
x=s?A.cH:A.cg
o=B.a([B.F(B.a([o,B.aS(t,t,t,t,B.af(x,s?A.cx:A.a_,t,t,t,t),t,t,new C.cJ6(u,d,e,f),t,t,t,n,t)],p),A.n,t,A.d,A.e,0,t,t)],p)
if(e.gvm().length!==0)A.c.v(o,B.a([A.as,B.c(e.gvm(),t,t,t,t,t,B.a6(t,t,A.f.j(0.85),t,t,t,t,t,t,t,t,14,t,t,t,t,1.55,!0,t,t,t,t,t,t,t,t),t,t,t)],p))
o.push(A.y)
p=B.a([],p)
if(e.gqT().length!==0)p.push(B.R(u.asx("Ver tese",A.ca,A.bV,A.A,new C.cJ7(u,d,e)),1))
if(e.gqT().length!==0){n=e.r
n=(n.length!==0?n:e.d).length!==0}else n=!1
if(n)p.push(A.O)
n=e.r
if((n.length!==0?n:e.d).length!==0)p.push(B.R(u.asx("Ver ementa",A.bU,D.o1,A.f,new C.cJ8(u,d,e)),1))
p.push(A.O)
p.push(B.R(u.asy("Copiar",A.kx,A.G,A.f,new C.cJ9(u,e),!0),1))
o.push(B.F(p,A.j,t,A.d,A.e,0,t,t))
return B.p(t,B.u(o,A.n,t,A.d,A.e,0,A.i),A.h,t,t,new B.q(A.v,t,q,r,t,t,A.k),t,t,t,t,A.ae,t,t,t)},
asy(d,e,f,g,h,i){var x=null,w=B.o(999),v=i?B.a3(D.wx,1):x
return B.cn(x,B.p(A.w,B.F(B.a([B.af(e,g,x,x,x,16),A.aO,new B.bK(1,A.ak,B.c(d,x,1,A.u,x,x,B.a6(x,x,g,x,x,x,x,x,x,x,x,13,x,x,A.W,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),x)],y.p),A.j,x,A.d,A.F,0,x,x),A.h,x,x,new B.q(f,x,v,w,x,x,A.k),x,44,x,x,x,x,x,x),A.E,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,h,x,x,x,x,x,x,x,x,x,x,!1,A.aE)},
asx(d,e,f,g,h){return this.asy(d,e,f,g,h,!1)},
azE(d,e,f){var x=this.c
x.toString
B.d_(A.Q,null,new C.cIT(this,d,e,f),null,x,!0,!0,!0,A.d3,null,!1,!1,y.H)}}
C.Oq.prototype={
N(){return new C.abv()}}
C.abv.prototype={
gOR(){var x=this.a,w=x.e
return(w==="tese"||w==="ambos")&&x.d.gqT().length!==0},
gOQ(){var x,w=this.a,v=w.e
if(!(v==="ementa"||v==="ambos"))return!1
w=w.d
x=w.r
x=x.length!==0?x:w.d
if(x.length===0)return!1
w=new C.bR_()
return!J.x(w.$1(x),w.$1(this.a.d.gqT()))},
gZv(){var x=this.a.e
if(x==="tese")x="Tese"
else x=x==="ementa"?"Ementa":"Inteiro teor"
return x},
Yg(){var x=0,w=B.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$Yg=B.f(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:s.l(new C.bQX(s))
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
if(s.gOR())J.bq(r,"tese",s.a.d.gqT())
if(s.gOQ()){n=s.a.d
m=n.r
n=m.length!==0?m:n.d
J.bq(r,"ementa",n)}J.bq(r,"descricao",s.a.d.gvm())
J.bq(r,"lei",s.a.f)
J.bq(r,"artigo","Art. "+s.a.r)
x=7
return B.b(o.qH("jurisprudencia-explicar",r).aQ(0,A.lC),$async$Yg)
case 7:q=e
p=C.aSl(q.a)
if(C.q8(J.w(p,"error")).length!==0){r=B.aN(C.q8(J.w(p,"error")))
throw B.t(r)}if(s.c==null){x=1
break}s.l(new C.bQY(s,p))
u=2
x=6
break
case 4:u=3
k=t.pop()
if(s.c==null){x=1
break}s.l(new C.bQZ(s))
s.c.X(y.q).f.aA(B.bV(null,null,null,null,null,A.r,null,B.c("Falha ao gerar explica\xe7\xe3o",null,null,null,null,null,null,null,null,null),null,A.a3,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return B.i(v,w)
case 2:return B.h(t.at(-1),w)}})
return B.j($async$Yg,w)},
WD(){var x=0,w=B.k(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m,l
var $async$WD=B.f(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
p=t.a
o=p.d.b
o=o.length===0?t.gZv():o+", "+t.gZv()
s=B.a([new B.P("Lei",p.f+", Art. "+p.r)],y.L)
p=t.a.d.c
if(p.length!==0)J.bl(s,new B.P("Processo",p))
if(t.a.d.gvm().length!==0)J.bl(s,new B.P("Descri\xe7\xe3o",t.a.d.gvm()))
if(t.gOR())J.bl(s,new B.P("Tese",t.a.d.gqT()))
if(t.gOQ()){p=t.a.d
n=p.r
p=n.length!==0?n:p.d
J.bl(s,new B.P("Ementa",p))}p=t.a.d.z
if(p.length!==0)J.bl(s,new B.P("Fonte",p))
r=C.ekA(s,o)
s=t.a
p=s.f
s=s.r
o=B.Q('[\\\\/:*?"<>|]',!0,!1,!1,!1)
s=B.a8("Jurisprud\xeancia - "+p+" - Art. "+s+".pdf",o," ")
p=B.Q("\\s+",!0,!1,!1,!1)
q=B.a8(s,p," ")
s=$.xF()
p=B.a([B.bJd(r,"application/pdf",q)],y.S)
o=B.a([q],y.s)
n=t.a
x=6
return B.b(s.ih(0,B.zf(o,p,null,"Jurisprud\xeancia, "+n.f+", Art. "+n.r)),$async$WD)
case 6:v=1
x=5
break
case 3:v=2
l=u.pop()
s=t.c
if(s!=null)s.X(y.q).f.aA(B.bV(null,null,null,null,null,A.r,null,B.c("Falha ao gerar PDF",null,null,null,null,null,null,null,null,null),null,A.a3,null,null,null,null,null,null,null,null,null,null))
x=5
break
case 2:x=1
break
case 5:return B.i(null,w)
case 1:return B.h(u.at(-1),w)}})
return B.j($async$WD,w)},
B(d){var x,w,v,u,t,s=this,r=null,q=s.a.d,p=B.a5(d,A.Y,y.w).w,o=C.duA(s.a.c.c),n=B.o(6),m=y.p
n=B.a([o,B.p(r,B.c(s.a.c.b,r,r,r,r,r,A.zA,r,r,r),A.h,r,r,new B.q(A.v,r,r,n,r,r,A.k),r,r,r,r,A.h6,r,r,r)],m)
o=q.x
if(o.length!==0){x=A.aj.j(0.15)
w=B.o(999)
v=B.a3(A.aj.j(0.35),1)
n.push(B.p(r,B.c(o.toUpperCase(),r,r,r,r,r,D.du6,r,r,r),A.h,r,r,new B.q(x,r,v,w,r,r,A.k),r,r,r,r,A.K2,r,r,r))}o=B.ck(A.aB,n,A.aL,r,6,6)
n=q.b
o=B.a([o,A.a0,B.c(n.length===0?s.gZv():n+", "+s.gZv(),r,r,r,r,r,D.ary,r,r,r)],m)
if(q.gvm().length!==0)A.c.v(o,B.a([A.as,B.c(q.gvm(),r,r,r,r,r,B.a6(r,r,A.f.j(0.8),r,r,r,r,r,r,r,r,14,r,r,r,r,1.5,!0,r,r,r,r,r,r,r,r),r,r,r)],m))
n=q.c
if(n.length!==0)A.c.v(o,B.a([A.as,B.c(n,r,r,r,r,r,A.fX,r,r,r)],m))
o=B.F(B.a([B.R(B.u(o,A.n,r,A.d,A.e,0,A.i),1),B.aS(r,r,r,r,A.eL,r,r,new C.bR1(d),r,r,r,"Fechar",r)],m),A.n,r,A.d,A.e,0,r,r)
n=B.a([],m)
if(s.gOR()){x=s.aDK("Tese")
w=B.o(12)
v=B.a3(A.j2,1)
A.c.v(n,B.a([x,B.p(r,B.c(q.gqT(),r,r,r,r,r,B.a6(r,r,A.f.j(0.9),r,r,r,r,r,r,r,r,15,r,r,r,r,1.65,!0,r,r,r,r,r,r,r,r),r,r,r),A.h,r,r,new B.q(A.v,r,v,w,r,r,A.k),r,r,r,r,A.ae,r,r,r),A.cT],m))}if(s.gOQ()){x=s.aDK("Ementa")
w=q.r
w=w.length!==0?w:q.d
A.c.v(n,B.a([x,B.c(w,r,r,r,r,r,B.a6(r,r,A.f.j(0.9),r,r,r,r,r,r,r,r,15,r,r,r,r,1.65,!0,r,r,r,r,r,r,r,r),r,r,r),A.cT],m))}if(!s.gOR()&&!s.gOQ())n.push(D.cM9)
if(s.e||s.d!=null){x=B.F(B.a([D.baA,A.aO,D.dRu,A.ai,B.R(B.Bk(A.au.j(0.35),r,r),1)],m),A.j,r,A.d,A.e,0,r,r)
w=A.au.j(0.06)
v=B.o(12)
u=B.a3(A.au.j(0.35),1)
if(s.e&&s.d==null)t=D.dbN
else{t=s.d
if(t==null)t=""
t=B.c(t,r,r,r,r,r,B.a6(r,r,A.f.j(0.9),r,r,r,r,r,r,r,r,14,r,r,r,r,1.6,!0,r,r,r,r,r,r,r,r),r,r,r)}A.c.v(n,B.a([x,A.a0,B.p(r,t,A.h,r,r,new B.q(w,r,u,v,r,r,A.k),r,r,r,r,A.ae,r,r,r)],m))}n=B.R(B.bw(!0,r,n,r,r,D.b_B,r,r,A.C,!1),1)
x=B.a([],m)
if(q.z.length!==0)x.push(s.a9j("Abrir no site",A.fJ,new C.bR2(q)))
x.push(s.a9j("Baixar PDF",A.qp,s.gb7X()))
x.push(s.aqO("Explicar",A.fK,s.e?r:s.gbhZ(),A.mF,A.bm))
x.push(s.a9j("Copiar tudo",A.kx,new C.bR3(s,q,d)))
return new B.a0(r,p.a.b*0.9,B.u(B.a([new B.y(D.Yq,o,r),A.oa,n,B.p(r,B.ck(A.aB,x,A.aL,r,8,8),A.h,r,r,D.TG,r,r,r,r,A.b3,r,r,r)],m),A.j,r,A.d,A.e,0,A.i),r)},
aDK(d){var x=null
return new B.y(A.bx,B.F(B.a([B.c(d.toUpperCase(),x,x,x,x,x,D.dot,x,x,x),A.ai,D.Z4],y.p),A.j,x,A.d,A.e,0,x,x),x)},
aqO(d,e,f,g,h){var x=null,w=h==null,v=w?A.G:h,u=B.o(10)
w=w?B.a3(D.wx,1):x
return B.cn(x,B.p(A.w,B.F(B.a([B.af(e,g,x,x,x,16),A.aO,B.c(d,x,x,x,x,x,B.a6(x,x,g,x,x,x,x,x,x,x,x,13.5,x,x,A.W,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],y.p),A.j,x,A.d,A.F,0,x,x),A.h,x,D.aCA,new B.q(v,x,w,u,x,x,A.k),x,44,x,x,A.od,x,x,x),A.E,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,x,x,x,x,!1,A.aE)},
a9j(d,e,f){return this.aqO(d,e,f,A.f,null)}}
C.Hi.prototype={
N(){return new C.aOk(B.aw(y.N))}}
C.aOk.prototype={
a0(){this.a4()
this.mV()},
mV(){var x=0,w=B.k(y.H),v=1,u=[],t=this,s,r,q,p,o,n
var $async$mV=B.f(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
t.a.toString
r=$.bb().b
r===$&&B.d()
n=J
x=6
return B.b(C.E0(r.a6("jurisprudencia_prontas").aO(0,"*").ah("tribunal",t.a.c.toUpperCase()).cq(0,"ramo",!0).cq(0,"assunto",!0).cq(0,"ordem",!0).cq(0,"titulo",!0)),$async$mV)
case 6:r=n.bv(e,C.eiV(),y.k)
r=B.B(r,r.$ti.i("ap.E"))
q=r
s=q
if(t.c!=null)t.l(new C.cV6(t,s))
v=1
x=5
break
case 3:v=2
o=u.pop()
if(t.c!=null)t.l(new C.cV7(t))
x=5
break
case 2:x=1
break
case 5:return B.i(null,w)
case 1:return B.h(u.at(-1),w)}})
return B.j($async$mV,w)},
B(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=B.a5(d,A.Y,y.w).w.a.a>=1024?56:16,m=p.a.c.toUpperCase()==="STF"?D.d4l:D.d4H,l=A.b.u(p.e).toLowerCase(),k=p.d
if(k==null)k=D.c2p
k=J.cB(k,new C.cVd(l))
x=B.B(k,k.$ti.i("G.E"))
w=C.ee7(x)
k=p.a.c
v=A.f.j(0.95)
u=B.o(999)
t=y.p
k=C.dJG(B.p(o,B.F(B.a([B.af(A.dP,A.nY.j(0.7),o,o,o,18),B.R(B.cK(o,A.t,!1,o,!0,A.r,o,B.cO(),o,o,o,o,o,o,2,B.e5(o,A.mp,o,D.XM,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.a6(o,o,A.nY.j(0.5),o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),"Buscar tema ou ramo",o,o,o,o,o,o,o,o,o,o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),A.E,!0,o,o,!0,o,!1,o,A.aJ,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,new C.cVe(p),o,o,o,!1,o,o,!1,o,!0,o,A.ar,o,o,o,o,o,o,o,o,o,o,o,D.drl,!0,A.af,o,A.aU,o,o,o,o),1)],t),A.j,o,A.d,A.e,0,o,o),A.h,o,o,new B.q(v,o,o,u,o,o,A.k),o,o,o,o,A.ce,o,o,o),d,"Cole\xe7\xf5es",A.ds,o,!1,m.b,m.a.toUpperCase(),k.toUpperCase())
if(p.d==null)v=D.cLF
else if(w.length===0){v=B.o(16)
u=B.a3(D.wx,1)
v=B.p(o,B.u(B.a([D.dDC,A.as,B.c("A cole\xe7\xe3o de "+p.a.c.toUpperCase()+" ainda n\xe3o foi importada. Pe\xe7a ao administrador para rodar a importa\xe7\xe3o.",o,o,o,o,o,A.fX,A.I,o,o)],t),A.j,o,A.d,A.e,0,A.i),A.h,o,o,new B.q(o,o,u,v,o,o,A.k),o,o,o,o,A.cm,o,o,o)}else{v=B.a([],t)
for(u=w.length,s=l.length!==0,r=0;r<w.length;w.length===u||(0,B.J)(w),++r){q=w[r]
A.c.v(v,B.a([p.bl0(q.a,q.b,s),A.y],t))}v=B.u(v,A.j,o,A.d,A.e,0,A.i)}return B.bT(o,A.Q,B.bw(!0,o,B.a([k,new B.y(new B.M(n,24,n,0),B.aU(new B.b8(A.pt,v,o),o,o,o),o)],t),o,o,D.JX,o,o,A.C,!1),o,o,o,o)},
bl0(d,e,f){var x,w,v,u=null,t=f||this.f.k(0,d),s=B.o(16),r=B.a3(A.j2,1),q=B.c(d,u,u,u,u,u,A.zo,u,u,u),p=J.O(e),o=p.gD(e),n=p.gD(e)===1?"":"s",m=y.p
n=B.R(B.u(B.a([q,A.aN,B.c(""+o+" tema"+n,u,u,u,u,u,A.k7,u,u,u)],m),A.n,u,A.d,A.e,0,A.i),1)
q=B.a([B.cn(u,new B.y(A.hu,B.F(B.a([n,B.af(t?A.Lq:A.qk,A.a_,u,u,u,18)],m),A.j,u,A.d,A.e,0,u,u),u),A.E,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.cVa(this,d),u,u,u,u,u,u,u,u,u,u,!1,A.aE)],m)
if(t){o=B.a([A.oa],m)
for(x=0;x<p.gD(e);++x){n=B.a([],m)
if(p.h(e,x).d.length!==0){w=p.h(e,x)
v=A.aj.j(0.85)
n.push(B.c(w.d.toUpperCase(),u,u,u,u,u,new B.n(!0,v,u,u,u,u,10.5,A.D,u,0.8,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),u,u,u))}n.push(B.c(p.h(e,x).e,u,u,u,u,u,A.Ge,u,u,u))
n=B.a([B.cn(u,new B.y(A.e7,new B.aW(A.H,A.d,A.e,A.j,u,A.i,u,0,B.a([new B.aP(1,A.P,B.u(n,A.n,u,A.d,A.e,0,A.i),u),E.CL],m),u),u),A.E,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.cVb(this,e,x),u,u,u,u,u,u,u,u,u,u,!1,A.aE)],m)
if(x<p.gD(e)-1)n.push(D.aX0)
A.c.v(o,n)}A.c.v(q,o)}return B.p(u,B.u(q,A.j,u,A.d,A.e,0,A.i),A.h,u,u,new B.q(A.v,u,r,s,u,u,A.k),u,u,u,u,u,u,u,u)}}
C.No.prototype={
N(){return new C.aOj()}}
C.aOj.prototype={
a0(){var x=this
x.a4()
x.d=x.a.e
x.Xi()},
Xi(){var x=0,w=B.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$Xi=B.f(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.d!=null){s.e=!1
s.Ay(!1)
x=1
break}u=4
q={}
q.a=null
s.a.toString
p=$.bb().b
p===$&&B.d()
p=p.a6("jurisprudencia_prontas").aO(0,"*")
o=s.a.d
x=7
return B.b(C.E0(p.ah("slug",B.jM(o,0,o.length,A.aR,!1)).c9(1)),$async$Xi)
case 7:n=e
r=n
if(J.cp(r))q.a=C.dCT(J.eO(r))
if(s.c==null){x=1
break}s.l(new C.cV_(q,s))
if(q.a!=null)s.Ay(!1)
u=2
x=6
break
case 4:u=3
l=t.pop()
if(s.c!=null)s.l(new C.cV0(s))
x=6
break
case 3:x=2
break
case 6:case 1:return B.i(v,w)
case 2:return B.h(t.at(-1),w)}})
return B.j($async$Xi,w)},
Ay(d){return this.baV(d)},
baV(d){var x=0,w=B.k(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$Ay=B.f(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=s.d
if(p==null){x=1
break}s.l(new C.cUX(s))
u=4
s.a.toString
x=7
return B.b(s.W4(p,d),$async$Ay)
case 7:r=f
if(s.c==null){x=1
break}s.l(new C.cUY(s,r))
u=2
x=6
break
case 4:u=3
o=t.pop()
if(s.c==null){x=1
break}s.l(new C.cUZ(s))
x=6
break
case 3:x=2
break
case 6:case 1:return B.i(v,w)
case 2:return B.h(t.at(-1),w)}})
return B.j($async$Ay,w)},
W4(d,e){return this.b4t(d,e)},
b4t(a3,a4){var x=0,w=B.k(y.T),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$W4=B.f(function(a5,a6){if(a5===1)return B.h(a6,w)
for(;;)switch(x){case 0:a1=$.bb().b
a1===$&&B.d()
a1=a1.ax
a1===$&&B.d()
u=y.N
a2=C
x=3
return B.b(a1.qH("jurisprudencia-prontas-scrape",B.Z(["pesquisa_id",a3.a,"force",a4],u,y.K)).aQ(0,A.lC),$async$W4)
case 3:t=a2.aSl(a6.a)
a1=B.a([],y.C)
s=y.g.a(t.h(0,"acordaos"))
s=J.ah(s==null?A.dJ:s)
r=y.f
q=y.z
while(s.t()){p=s.gC(s)
if(r.b(p)){o=J.cH(p,u,q)
n=o.h(0,"id")
n=n==null?null:A.b.u(J.a1(n))
if(n==null)n=""
m=o.h(0,"ordem")
if(typeof m=="number")m=A.l.aa(m)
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
a1.push(new C.Eo(n,m,l,k,j,i,h,g,f,e,d,a0,o==null?"":o))}}v=a1
x=1
break
case 1:return B.i(v,w)}})
return B.j($async$W4,w)},
B(d){var x,w,v=this,u=null,t=B.a5(d,A.Y,y.w).w.a.a>=1024?56:16,s=v.d,r=v.a.c,q=s==null,p=q?u:s.e
if(p==null)p=""
if(q)x=""
else{x=s.c
w=s.d
x=(x+(w.length!==0?" \xb7 "+w:"")).toUpperCase()}q=q?u:new C.cV5(v)
return B.bT(u,A.Q,B.bw(!0,u,B.a([C.dJG(u,d,"Pesquisa Pronta",A.ds,q,v.r,x,p,r.toUpperCase()),new B.y(new B.M(t,24,t,0),B.aU(new B.b8(A.Tx,v.bdF(s),u),u,u,u),u)],y.p),u,u,D.JX,u,u,A.C,!1),u,u,u,u)},
bdF(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null
if(m.e)return D.cLr
if(d==null){x=B.o(16)
return B.p(l,D.aTc,A.h,l,l,new B.q(l,l,B.a3(D.wx,1),x,l,l,A.k),l,l,l,l,A.cm,l,l,l)}w=m.f
x=d.c
v=d.d
u=y.p
v=B.a([D.bb4,A.aO,B.R(B.c(x+(v.length!==0?" \xb7 "+v:""),l,l,l,l,l,A.k7,l,l,l),1)],u)
x=w!=null
if(x){t=J.O(w)
s=t.gD(w)
t=t.gD(w)===1?"":"S"
v.push(B.c(""+s+" AC\xd3RD\xc3O"+t,l,l,l,l,l,D.QF,l,l,l))}v=B.a([B.F(v,A.j,l,A.d,A.e,0,l,l),A.an],u)
if(x)x=m.r&&J.bG(w)
else x=!0
if(x)v.push(new B.y(A.q7,B.F(B.a([D.Q2,A.ai,B.c("Buscando ac\xf3rd\xe3os no "+m.a.c.toUpperCase()+"\u2026",l,l,l,l,l,A.l5,l,l,l)],u),A.j,l,A.ah,A.e,0,l,l),l))
else if(m.w!=null){x=A.cx.j(0.1)
t=B.o(16)
s=B.a3(A.cx.j(0.4),1)
r=m.w
r.toString
v.push(B.p(l,B.u(B.a([D.dO9,A.ad,B.c(r,l,l,l,l,l,A.bt,l,l,l),A.y,m.asI("Tentar novamente",A.h8,new C.cV1(m))],u),A.n,l,A.d,A.e,0,A.i),A.h,l,l,new B.q(x,l,s,t,l,l,A.k),l,l,l,l,A.ae,l,l,l))}else{x=J.O(w)
if(x.gab(w)){x=B.o(16)
t=B.a3(D.wx,1)
v.push(B.p(l,B.u(B.a([D.dCz,A.as,D.dQp,A.an,m.asI("Abrir no "+m.a.c.toUpperCase(),A.fJ,new C.cV2(d))],u),A.j,l,A.d,A.e,0,A.i),A.h,l,l,new B.q(l,l,t,x,l,l,A.k),l,l,l,l,A.cm,l,l,l))}else{t=B.o(16)
s=B.a3(D.o1,1)
r=B.a([],u)
for(q=0;q<x.gD(w);++q){p=B.a([B.c(x.h(w,q).c,l,1,A.u,l,l,A.ry,l,l,l)],u)
if(x.h(w,q).e.length!==0||x.h(w,q).f.length!==0){o=B.a([],u)
if(x.h(w,q).e.length!==0){n=x.h(w,q)
o.push(new B.aW(A.H,A.d,A.F,A.j,l,A.i,l,0,B.a([B.af(A.iB,A.a_,l,l,l,11),A.bM,B.c(n.e,l,l,l,l,l,E.zw,l,l,l)],u),l))}if(x.h(w,q).f.length!==0){n=x.h(w,q)
o.push(new B.aW(A.H,A.d,A.F,A.j,l,A.i,l,0,B.a([B.af(A.xC,A.a_,l,l,l,11),A.bM,B.c(n.f,l,l,l,l,l,E.zw,l,l,l)],u),l))}A.c.v(p,B.a([A.ad,new B.oH(A.aB,10,0,A.aL,o,l)],u))}p=B.a([B.cn(l,new B.y(A.iz,new B.aW(A.H,A.d,A.e,A.n,l,A.i,l,0,B.a([new B.aP(1,A.P,B.u(p,A.n,l,A.d,A.e,0,A.i),l),E.CL],u),l),l),A.E,!1,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new C.cV3(m,w,q),l,l,l,l,l,l,l,l,l,l,!1,A.aE)],u)
if(q<x.gD(w)-1)p.push(A.oa)
A.c.v(r,p)}x=B.p(l,B.u(r,A.j,l,A.d,A.e,0,A.i),A.h,l,l,new B.q(A.v,l,s,t,l,l,A.k),l,l,l,l,l,l,l,l)
t=B.o(16)
s=B.a3(D.o1,1)
A.c.v(v,B.a([x,A.y,B.cn(l,B.p(A.w,B.F(B.a([D.bbX,A.O,new B.bK(1,A.ak,B.c("VER TUDO NO PORTAL OFICIAL DO "+m.a.c.toUpperCase(),l,1,A.u,l,l,A.QS,l,l,l),l)],u),A.j,l,A.d,A.F,0,l,l),A.h,l,l,new B.q(l,l,s,t,l,l,A.k),l,l,l,l,A.hu,l,l,l),A.E,!1,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new C.cV4(d),l,l,l,l,l,l,l,l,l,l,!1,A.aE)],u))}}return B.u(v,A.n,l,A.d,A.e,0,A.i)},
asI(d,e,f){var x=null,w=B.o(999)
return B.cn(x,B.p(x,B.F(B.a([B.af(e,A.f,x,x,x,13),A.aO,B.c(d.toUpperCase(),x,x,x,x,x,D.dwi,x,x,x)],y.p),A.j,x,A.d,A.F,0,x,x),A.h,x,x,new B.q(A.ir,x,x,w,x,x,A.k),x,x,x,x,A.qa,x,x,x),A.E,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,x,x,x,x,!1,A.aE)},
b2W(d){var x=this.c
x.toString
B.d_(A.Q,null,new C.cUW(this,d),null,x,!0,!0,!0,A.d3,null,!1,!1,y.H)}}
C.Oo.prototype={
N(){return new C.abs()},
bYx(d){return this.d.$1(d)}}
C.abs.prototype={
gAn(){var x=this.d
return x===$?this.d=this.a.c:x},
a0(){this.a4()
this.a_T()},
a_T(){var x=0,w=B.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$a_T=B.f(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.gAn().a.length===0||s.gAn().Q.length!==0){x=1
break}s.l(new C.bQh(s))
u=4
o=$.bb().b
o===$&&B.d()
o=o.ax
o===$&&B.d()
n=y.N
x=7
return B.b(o.qH("jurisprudencia-refinar",B.Z(["resultado_id",s.gAn().a],n,n)).aQ(0,A.lC),$async$a_T)
case 7:r=e
q=C.aSl(r.a)
if(s.c==null){x=1
break}o=s.gAn()
n=C.q8(J.w(q,"ementa_refinada"))
m=C.q8(J.w(q,"observacao_refinada"))
n=n.length!==0?n:o.Q
m=m.length!==0?m:o.as
p=new C.Eo(o.a,o.b,o.c,o.d,o.e,o.f,o.r,o.w,o.x,o.y,o.z,n,m)
s.l(new C.bQi(s,p))
s.a.bYx(p)
u=2
x=6
break
case 4:u=3
k=t.pop()
if(s.c==null){x=1
break}s.l(new C.bQj(s))
x=6
break
case 3:x=2
break
case 6:case 1:return B.i(v,w)
case 2:return B.h(t.at(-1),w)}})
return B.j($async$a_T,w)},
MZ(d){return this.bdW(d)},
bdW(d){var x=0,w=B.k(y.H),v,u=this,t,s,r
var $async$MZ=B.f(function(e,f){if(e===1)return B.h(f,w)
for(;;)switch(x){case 0:t=C.dNq(u.gAn())
s=B.T(d)
r=new B.ez(new B.S(d,new C.bQf(t),s.i("S<1>")),new C.bQg(t),s.i("ez<1,e>")).a5(0,"\n\n---\n\n")
if(r.length===0){u.c.X(y.q).f.aA(B.bV(null,null,null,null,null,A.r,null,B.c("Nada dispon\xedvel para copiar",null,null,null,null,null,null,null,null,null),null,A.a3,null,null,null,null,null,null,null,null,null,null))
x=1
break}s=u.c
s.toString
x=3
return B.b(C.akU(s,r),$async$MZ)
case 3:case 1:return B.i(v,w)}})
return B.j($async$MZ,w)},
b3k(){var x,w,v,u,t,s,r=C.dNq(this.gAn()),q=y.N,p=y.v,o=B.C(q,p)
for(x=["ementa","tema","tese"],w=x.length,v=0;v<w;++v){u=x[v]
t=r.h(0,u)
o.m(0,u,(t==null?"":t).length!==0)}s=B.Z(["ementa",!1,"tema",!1,"tese",!1],q,p)
q=this.c
q.toString
B.d_(A.Q,null,new C.bQe(this,o,s),null,q,!0,!0,!0,A.d3,null,!1,!1,y.H)},
B(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=p.gAn(),m=n.Q,l=m.length===0,k=!l
m=k?m:n.w
x=n.as
x=x.length!==0?x:n.y
w=B.a5(d,A.Y,y.w).w
v=B.c(n.c,o,o,o,o,o,F.rx,o,o,o)
u=y.p
t=B.a([],u)
s=n.d
if(s.length!==0)t.push(p.ady(A.om,s))
s=n.e
if(s.length!==0)t.push(p.ady(A.iB,s))
s=n.f
if(s.length!==0)t.push(p.ady(A.xC,s))
v=B.u(B.a([v,A.M,B.ck(A.aB,t,A.aL,o,4,12)],u),A.n,o,A.d,A.e,0,A.i)
t=B.a([],u)
if(p.e&&l){l=A.aj.j(0.1)
s=B.o(16)
t.push(B.p(o,D.dc4,A.h,o,o,new B.q(l,o,B.a3(A.aj.j(0.35),1),s,o,o,A.k),o,o,o,A.eW,A.e7,o,o,o))}if(p.f!=null){l=A.cx.j(0.1)
s=B.o(16)
r=B.a3(A.cx.j(0.4),1)
q=p.f
q.toString
t.push(B.p(o,B.c(q,o,o,o,o,o,D.duZ,o,o,o),A.h,o,o,new B.q(l,o,r,s,o,o,A.k),o,o,o,A.eW,A.hV,o,o,o))}if(m.length!==0)t.push(p.ash("Ementa",m,k?"Refinado por IA":o))
if(x.length!==0)A.c.v(t,B.a([A.an,p.b8e("Observa\xe7\xe3o",x)],u))
l=B.R(B.bw(!0,o,t,o,o,A.Yr,o,o,A.C,!1),1)
k=n.x
t=B.R(p.a9i("Inteiro teor",A.bU,A.ir,A.f,k.length===0?o:new C.bQk(n)),1)
s=n.z
return new B.a0(o,w.a.b*0.85,B.u(B.a([new B.y(A.Kn,v,o),A.oa,l,B.p(o,B.F(B.a([t,A.O,B.R(p.a9i("Baixar PDF",A.LM,A.cx,A.f,(s.length!==0?s:k).length===0?o:new C.bQl(n)),1),A.O,B.R(p.a9i("Copiar",A.kx,A.au,A.A,p.gb3j()),1)],u),A.j,o,A.d,A.e,0,o,o),A.h,o,o,D.TG,o,o,o,o,A.mS,o,o,o)],u),A.j,o,A.d,A.e,0,A.i),o)},
ady(d,e){var x=null
return B.F(B.a([B.af(d,A.a_,x,x,x,12),A.bM,B.c(e,x,x,x,x,x,A.d9,x,x,x)],y.p),A.j,x,A.d,A.F,0,x,x)},
ash(d,e,f){var x,w,v=null,u=B.o(16),t=B.a3(A.j2,1),s=y.p,r=B.a([B.c(d.toUpperCase(),v,v,v,v,v,D.QF,v,v,v),A.bs],s)
if(f!=null){x=A.aj.j(0.15)
w=B.o(999)
r.push(B.p(v,B.F(B.a([D.beJ,A.bM,B.c(f.toUpperCase(),v,v,v,v,v,D.dqP,v,v,v)],s),A.j,v,A.d,A.F,0,v,v),A.h,v,v,new B.q(x,v,v,w,v,v,A.k),v,v,v,v,A.h6,v,v,v))}return B.p(v,B.u(B.a([B.F(r,A.j,v,A.d,A.e,0,v,v),A.M,C.en1(e)],s),A.n,v,A.d,A.e,0,A.i),A.h,v,v,new B.q(A.v,v,t,u,v,v,A.k),v,v,v,v,A.ae,v,v,v)},
b8e(d,e){return this.ash(d,e,null)},
a9i(d,e,f,g,h){var x=null,w=h==null,v=w?D.Wa:f,u=B.o(16),t=B.af(e,w?A.a_:g,x,x,x,16)
return B.cn(x,B.p(x,B.u(B.a([t,A.ad,B.c(d.toUpperCase(),x,x,x,x,x,B.a6(x,x,w?A.a_:g,x,x,x,x,x,x,x,x,10,x,x,A.K,x,x,!0,x,0.8,x,x,x,x,x,x),x,x,x)],y.p),A.j,x,A.d,A.F,0,A.i),A.h,x,x,new B.q(v,x,x,u,x,x,A.k),x,x,x,x,A.j4,x,x,x),A.E,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,h,x,x,x,x,x,x,x,x,x,x,!1,A.aE)}}
C.Hp.prototype={
N(){return new C.aOB()}}
C.aOB.prototype={
a0(){this.a4()
this.mV()},
mV(){var x=0,w=B.k(y.H),v=1,u=[],t=this,s,r,q,p,o,n
var $async$mV=B.f(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
t.a.toString
r=$.bb().b
r===$&&B.d()
n=J
x=6
return B.b(C.E0(r.a6("jurisprudencia_teses_edicoes").aO(0,"id, tribunal, edicao, titulo, ramo, data_publicacao, total_teses").ah("tribunal",t.a.c.toUpperCase()).cq(0,"edicao",!1)),$async$mV)
case 6:r=n.bv(e,C.eiW(),y.y)
r=B.B(r,r.$ti.i("ap.E"))
q=r
s=q
if(t.c!=null)t.l(new C.d3y(t,s))
v=1
x=5
break
case 3:v=2
o=u.pop()
if(t.c!=null)t.l(new C.d3z(t))
x=5
break
case 2:x=1
break
case 5:return B.i(null,w)
case 1:return B.h(u.at(-1),w)}})
return B.j($async$mV,w)},
B(d){var x,w,v,u,t,s,r,q=this,p=null,o=y.w,n=B.a5(d,A.Y,o).w.a.a>=1024,m=n?56:16,l=A.b.u(q.e),k=q.d
if(k==null)k=D.c2n
l=J.cB(k,new C.d3C(l.toLowerCase()))
x=B.B(l,l.$ti.i("G.E"))
l=q.a.c.toUpperCase()==="STJ"?D.a2o:D.a5o
o=B.a5(d,A.bj,o).w
k=y.p
w=B.F(B.a([B.cn(p,B.p(p,A.kC,A.h,p,p,new B.q(A.A.j(0.4),p,B.a3(A.f.j(0.25),1),p,p,p,A.ac),p,48,p,p,p,p,p,48),A.E,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,new C.d3D(d),p,p,p,p,p,p,p,p,p,p,!1,A.aE),B.R(B.u(B.a([B.c("JURISPRUD\xcaNCIA",p,p,p,p,p,B.a6(p,p,A.f.j(0.7),p,p,p,p,p,p,p,p,10,p,p,p,p,p,!0,p,2.4,p,p,p,p,p,p),p,p,p),B.c("TESES DO "+q.a.c.toUpperCase(),p,p,p,p,p,D.arO,p,p,p)],k),A.j,p,A.d,A.e,0,A.i),1),A.me],k),A.j,p,A.d,A.e,0,p,p)
v=A.f.j(0.15)
u=B.o(16)
t=B.a3(A.f.j(0.25),1)
s=q.a.c
v=B.p(p,B.af(s.toUpperCase()==="STJ"?A.ca:A.e9,A.f,p,p,p,32),A.h,p,p,new B.q(v,p,t,u,p,p,A.k),p,64,p,p,p,p,p,64)
u=s.toUpperCase()==="STJ"?"Superior Tribunal de Justi\xe7a, teses consolidadas por edi\xe7\xe3o":"Supremo Tribunal Federal, teses consolidadas por edi\xe7\xe3o"
u=B.c(u,p,p,p,p,p,B.a6(p,p,A.f.j(0.85),p,p,p,p,p,p,p,p,14,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),A.I,p,p)
t=A.f.j(0.95)
s=B.o(999)
l=B.p(p,B.u(B.a([new B.y(new B.M(16,o.r.b+12,16,8),w,p),new B.y(D.YG,B.u(B.a([v,A.J,D.dHV,A.ad,u,A.aF,new B.b8(A.t1,B.p(p,B.F(B.a([B.af(A.dP,A.A.j(0.6),p,p,p,18),B.R(B.cK(p,A.t,!1,p,!0,A.r,p,B.cO(),p,p,p,p,p,p,2,B.e5(p,A.mp,p,D.XM,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.a6(p,p,A.A.j(0.5),p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),"Buscar edi\xe7\xe3o ou ramo do direito",p,p,p,p,p,p,p,p,p,p,!0,!0,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),A.E,!0,p,p,!0,p,!1,p,A.aJ,p,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,new C.d3E(q),p,p,p,!1,p,p,!1,p,!0,p,A.ar,p,p,p,p,p,p,p,p,p,p,p,D.dmI,!0,A.af,p,A.aU,p,p,p,p),1)],k),A.j,p,A.d,A.e,0,p,p),A.h,p,p,new B.q(t,p,p,s,p,p,A.k),p,p,p,p,A.ce,p,p,p),p)],k),A.j,p,A.d,A.e,0,A.i),p)],k),A.j,p,A.d,A.e,0,A.i),A.h,p,p,new B.q(p,p,p,D.T9,p,new B.aX(A.b_,A.b8,A.S,l,A.de,p),A.k),p,p,p,p,p,p,p,p)
if(q.d==null)o=D.cKX
else if(x.length===0)o=D.cLB
else if(n){o=B.a([],k)
for(w=x.length,r=0;r<x.length;x.length===w||(0,B.J)(x),++r)o.push(q.att(x[r]))
o=B.pe(4.6,o,2,14,p,14,A.cM,!0)}else{o=B.a([],k)
for(w=x.length,r=0;r<x.length;x.length===w||(0,B.J)(x),++r)A.c.v(o,B.a([q.att(x[r]),A.y],k))
o=B.u(o,A.j,p,A.d,A.e,0,A.i)}return B.bT(p,A.Q,B.bw(!0,p,B.a([l,new B.y(new B.M(m,24,m,0),B.aU(new B.b8(A.Ad,o,p),p,p,p),p)],k),p,p,D.JX,p,p,A.C,!1),p,p,p,p)},
att(d){var x,w,v=null,u=B.o(16),t=B.a3(A.j2,1),s=this.a.c.toUpperCase()==="STJ"?D.a2o:D.a5o,r=A.A.j(0.6),q=B.o(4),p=y.p
s=B.p(v,new B.aI(A.R,v,A.Z,A.r,B.a([D.aKY,B.b7(6,B.p(v,B.c("n. "+d.c,v,v,v,v,v,D.dxj,v,v,v),A.h,v,v,new B.q(r,v,v,q,v,v,A.k),v,v,v,v,A.og,v,v,v),v,v,6,v,v,v)],p),v),A.h,v,v,new B.q(v,v,v,A.rX,v,new B.aX(A.b_,A.b8,A.S,s,v,v),A.k),v,86,v,v,v,v,v,82)
q=B.c(d.d,v,2,A.u,v,v,D.dt0,v,v,v)
r=d.e
r=r.length!==0?r+" \xb7 ":""
x=d.r
w=x===1?"":"s"
return B.cn(v,B.p(v,B.F(B.a([s,B.R(new B.y(A.K5,B.u(B.a([q,A.ad,B.c(r+x+" tese"+w,v,1,A.u,v,v,A.bt,v,v,v)],p),A.n,v,A.ah,A.e,0,A.i),v),1),B.p(v,A.a0I,A.h,v,v,new B.q(A.v,v,B.a3(D.o1,1),v,v,v,A.ac),v,36,v,A.xa,v,v,v,36)],p),A.j,v,A.d,A.e,0,v,v),A.h,v,v,new B.q(A.v,v,t,u,v,v,A.k),v,v,v,v,v,v,v,v),A.E,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,new C.d3A(this,d),v,v,v,v,v,v,v,v,v,v,!1,A.aE)},
b3p(d){var x=this.c
x.toString
B.d_(A.Q,null,new C.d3x(this,d),null,x,!0,!0,!0,A.d3,null,!1,!1,y.H)}}
C.OL.prototype={
N(){return new C.aFn()}}
C.aFn.prototype={
a0(){this.a4()
this.mV()},
mV(){var x=0,w=B.k(y.H),v=1,u=[],t=this,s,r,q,p,o,n
var $async$mV=B.f(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
t.a.toString
r=$.bb().b
r===$&&B.d()
n=J
x=6
return B.b(C.E0(r.a6("jurisprudencia_teses_itens").aO(0,"id, edicao_id, edicao, numero, tese, julgados").ah("tribunal",t.a.c).ah("edicao",t.a.d.c).cq(0,"numero",!0)),$async$mV)
case 6:r=n.bv(e,C.eiX(),y.W)
r=B.B(r,r.$ti.i("ap.E"))
q=r
s=q
if(t.c!=null)t.l(new C.bZO(t,s))
v=1
x=5
break
case 3:v=2
o=u.pop()
if(t.c!=null)t.l(new C.bZP(t))
x=5
break
case 2:x=1
break
case 5:return B.i(null,w)
case 1:return B.h(u.at(-1),w)}})
return B.j($async$mV,w)},
B(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.a.d,n=A.b.u(q.e),m=q.d
if(m==null)m=D.c2o
n=J.cB(m,new C.bZR(n.toLowerCase()))
x=B.B(n,n.$ti.i("G.E"))
n=B.a5(d,A.Y,y.w).w
m=B.aS(p,p,p,p,A.eL,p,p,new C.bZS(d),p,p,p,"Fechar",p)
w=o.e
w=w.length!==0?" \xb7 "+w.toUpperCase():""
v=y.p
w=B.R(B.u(B.a([B.c("EDI\xc7\xc3O N. "+o.c+w,p,1,A.u,p,p,D.dxC,p,p,p),B.c(o.d,p,1,A.u,p,p,F.rx,p,p,p)],v),A.n,p,A.d,A.e,0,A.i),1)
u=q.a.e.j(0.15)
t=B.o(999)
s=B.a3(q.a.e.j(0.4),1)
t=B.F(B.a([m,w,B.p(p,B.c(""+o.r+" teses",p,p,p,p,p,B.a6(p,p,q.a.e,p,p,p,p,p,p,p,p,11,p,p,A.K,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),A.h,p,p,new B.q(u,p,s,t,p,p,A.k),p,p,p,p,A.eH,p,p,p)],v),A.j,p,A.d,A.e,0,p,p)
s=B.a6(p,p,A.f.j(0.45),p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p)
s=B.u(B.a([t,A.y,B.cK(p,A.t,!1,p,!0,A.r,p,B.cO(),p,p,p,p,p,p,2,B.e5(p,new B.c1(4,B.o(999),D.A7),p,A.j4,p,p,p,p,!0,new B.c1(4,B.o(999),D.A7),p,p,p,p,p,A.v,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,s,"Buscar nesta edi\xe7\xe3o\u2026",p,p,p,p,p,p,p,p,p,p,!0,!0,!1,p,D.a0d,p,p,p,p,p,p,p,p,p,p,p,p,p),A.E,!0,p,p,!0,p,!1,p,A.aJ,p,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,new C.bZT(q),p,p,p,!1,p,p,!1,p,!0,p,A.ar,p,p,p,p,p,p,p,p,p,p,p,A.id,!0,A.af,p,A.aU,p,p,p,p)],v),A.j,p,A.d,A.e,0,A.i)
if(q.d==null)m=D.UG
else if(x.length===0)m=D.aKj
else{m=B.a([],v)
for(w=x.length,r=0;r<x.length;x.length===w||(0,B.J)(x),++r)A.c.v(m,B.a([new C.aaP(x[r],q.a.e,p),A.M],v))
m=B.bw(!0,p,m,p,p,D.aYL,p,p,A.C,!1)}return new B.a0(p,n.a.b*0.92,B.u(B.a([new B.y(A.Y6,s,p),A.oa,B.R(m,1)],v),A.j,p,A.d,A.e,0,A.i),p)}}
C.aaP.prototype={
N(){return new C.aC3()}}
C.aC3.prototype={
B(d){var x,w,v,u,t=this,s=null,r=t.a,q=r.c,p=B.o(12),o=B.a3(A.j2,1)
r=B.c(A.b.aV(A.m.n(q.c),2,"0"),s,s,s,s,s,B.a6(s,s,r.d,s,s,s,s,s,s,s,s,11,s,s,A.K,s,s,!0,s,s,s,s,s,s,s,s),s,s,s)
x=B.R(B.c(q.d,s,s,s,s,s,D.dmF,s,s,s),1)
w=t.e
v=w?A.dq:A.kx
u=y.p
v=B.a([B.F(B.a([new B.y(A.j5,r,s),A.ai,x,A.aO,B.cn(s,B.p(s,B.af(v,w?A.aj:A.f,s,s,s,14),A.h,s,s,D.aE9,s,32,s,s,s,s,s,32),A.E,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new C.bNT(t,q),s,s,s,s,s,s,s,s,s,s,!1,A.aE)],u),A.n,s,A.d,A.e,0,s,s)],u)
r=q.e
if(r.length!==0){x=t.d?"Ocultar julgados":"Ver julgados"
x=B.a([A.M,B.cn(s,B.c(x.toUpperCase(),s,s,s,s,s,D.dpr,s,s,s),A.E,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new C.bNU(t),s,s,s,s,s,s,s,s,s,s,!1,A.aE)],u)
if(t.d)A.c.v(x,B.a([A.M,A.oa,A.M,B.c(r,s,s,s,s,s,H.asu,s,s,s)],u))
A.c.v(v,x)}return B.p(s,B.u(v,A.n,s,A.d,A.e,0,A.i),A.h,s,s,new B.q(A.v,s,o,p,s,s,A.k),s,s,s,s,A.b3,s,s,s)}}
var z=a.updateTypes(["D(un)","ac<~>()","K<t5>()","D(FE)","v(v,un)","e(un)","e(FE)","Oq(E)","D(t5)","No(E)","Oo(E)","~(Eo)","~()","D(D9)","OL(E)","D(Da)","t5(a4<e,@>)","D9(a4<e,@>)","Da(a4<e,@>)"])
C.bcw.prototype={
$1(d){return d.length!==0},
$S:2}
C.dl8.prototype={
$1(d){return d.length!==0},
$S:2}
C.dl9.prototype={
$1(d){var x=B.Q("^[A-Z0-9]{2,6}$",!0,!1,!1,!1)
return x.b.test(d)},
$S:2}
C.dla.prototype={
$1(d){return B.fB(d.toLowerCase(),B.Q("(^|\\s|-)([a-z\xe0-\xff])",!0,!1,!1,!1),new C.dlb(),null)},
$S:6}
C.dlb.prototype={
$1(d){return B.m(d.dC(1))+d.dC(2).toUpperCase()},
$S:14}
C.df8.prototype={
$0(){return B.a([],y.B)},
$S:z+2}
C.dn4.prototype={
$1(d){var x=d.dC(1)
x.toString
return x},
$S:14}
C.dlI.prototype={
$1(d){var x=B.a8(d,"\\","\\\\")
x=B.a8(x,"(","\\(")
return B.a8(x,")","\\)")},
$S:6}
C.dlJ.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=B.a([],y.s)
for(x=d.split("\n"),w=x.length,v=0;v<x.length;x.length===w||(0,B.J)(x),++v){for(u=A.b.eC(x[v],B.Q("\\s+",!0,!1,!1,!1)),t=u.length,s="",r=0;r<u.length;u.length===t||(0,B.J)(u),++r){q=u[r]
if(q.length===0)continue
if(s.length===0)s=q
else{p=s+" "+q
if(p.length<=e)s=p
else{o.push(s)
s=q}}}o.push(s)}return o},
$S:546}
C.cIY.prototype={
$0(){var x=this.a
if(this.b)x.r=!0
else x.f=!0
x.e=null},
$S:0}
C.cIZ.prototype={
$0(){var x,w=this.a,v=this.b
w.d=v
x=B.cv(v.e,y.N)
w.y=x
w.r=w.f=!1},
$S:0}
C.cJ_.prototype={
$0(){var x=this.a
x.e=this.b
x.r=x.f=!1},
$S:0}
C.cJk.prototype={
$1(d){var x=this.a
if(x.biL(d))x=x.w!=="favoritos"||x.y.k(0,d.a)
else x=!1
return x},
$S:z+3}
C.cJl.prototype={
$1(d){return d.d.length!==0},
$S:z+0}
C.cIU.prototype={
$0(){return this.a.y.H(0,this.b.a)},
$S:0}
C.cIV.prototype={
$0(){return this.a.y.E(0,this.b.a)},
$S:0}
C.cIW.prototype={
$0(){var x=this.a.c
x.toString
return B.fR(x)},
$S:0}
C.cIX.prototype={
$0(){return this.a.Go(!0)},
$S:0}
C.cJb.prototype={
$1(d){var x=this.a
return x.l(new C.cJa(x,d))},
$S:4}
C.cJa.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.cJc.prototype={
$1(d){return d.c===this.a},
$S:z+0}
C.cJd.prototype={
$2(d,e){return d+e.d.length},
$S:z+4}
C.cJe.prototype={
$1(d){return d.c===this.a},
$S:z+0}
C.cJf.prototype={
$1(d){return d.c},
$S:z+5}
C.cJg.prototype={
$2(d,e){var x=new C.cJh()
return J.AJ(x.$1(d),x.$1(e))},
$S:80}
C.cJh.prototype={
$1(d){var x
if(d==="STF")x=0
else x=d==="STJ"?1:2
return x},
$S:184}
C.cJj.prototype={
$0(){var x=this.a
return x.l(new C.cJi(x,this.b))},
$S:0}
C.cJi.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.cJ0.prototype={
$1(d){return A.b.u(d.b)},
$S:z+6}
C.cJ1.prototype={
$1(d){return d.length!==0},
$S:2}
C.cJ2.prototype={
$0(){return this.a.b39(this.b)},
$S:0}
C.cJ4.prototype={
$0(){return C.ID(this.a)},
$S:0}
C.cJ3.prototype={
$0(){return this.a.Go(!0)},
$S:0}
C.cIS.prototype={
$1(d){return new B.kE(new C.cIR(this.a,this.b),null)},
$S:102}
C.cIR.prototype={
$2(d,e){var x,w=null,v=B.a5(d,A.Y,y.w).w,u=this.b,t=C.duA(u.c),s=B.o(6),r=u.d,q=r.length,p=q===1?"item":"itens",o=y.p
s=B.F(B.a([B.R(B.u(B.a([B.F(B.a([t,A.aO,B.p(w,B.c(""+q+" "+p,w,w,w,w,w,A.zA,w,w,w),A.h,w,w,new B.q(A.v,w,w,s,w,w,A.k),w,w,w,w,A.h6,w,w,w)],o),A.j,w,A.d,A.e,0,w,w),A.a0,B.c(u.b,w,w,w,w,w,D.ary,w,w,w)],o),A.n,w,A.d,A.e,0,A.i),1),B.aS(w,w,w,w,A.eL,w,w,new C.cIP(d),w,w,w,"Fechar",w)],o),A.n,w,A.d,A.e,0,w,w)
p=B.a([],o)
for(t=r.length,q=this.a,x=0;x<r.length;r.length===t||(0,B.J)(r),++x)A.c.v(p,B.a([q.bbh(u,r[x],new C.cIQ(e)),A.y],o))
return new B.a0(w,v.a.b*0.9,B.u(B.a([new B.y(D.Yq,s,w),A.oa,B.R(B.bw(!0,w,p,w,w,D.aZr,w,w,A.C,!1),1)],o),A.j,w,A.d,A.e,0,A.i),w)},
$S:479}
C.cIP.prototype={
$0(){B.ag(this.a,!1).aG(null)
return null},
$S:0}
C.cIQ.prototype={
$0(){return this.a.$1(new C.cIO())},
$S:0}
C.cIO.prototype={
$0(){},
$S:0}
C.cJ6.prototype={
$0(){var x=0,w=B.k(y.H),v=this
var $async$$0=B.f(function(d,e){if(d===1)return B.h(e,w)
for(;;)switch(x){case 0:x=2
return B.b(v.a.LJ(v.b,v.c),$async$$0)
case 2:v.d.$0()
return B.i(null,w)}})
return B.j($async$$0,w)},
$S:1}
C.cJ7.prototype={
$0(){return this.a.azE(this.b,this.c,"tese")},
$S:0}
C.cJ8.prototype={
$0(){return this.a.azE(this.b,this.c,"ementa")},
$S:0}
C.cJ9.prototype={
$0(){var x,w,v,u=this.b,t=B.a([u.b,u.x,u.c,u.gvm()],y.s)
if(u.gqT().length!==0)t.push("TESE:\n"+u.gqT())
x=u.r
w=x.length!==0
if((w?x:u.d).length!==0)t.push("EMENTA:\n"+(w?x:u.d))
v=new B.S(t,new C.cJ5(),y.U).a5(0,"\n\n")
u=this.a.c
u.toString
C.akU(u,v)},
$S:0}
C.cJ5.prototype={
$1(d){return d.length!==0},
$S:2}
C.cIT.prototype={
$1(d){var x=this,w=x.a,v=C.dMI(w.gut())
w=w.a.d
w=B.jM(w,0,w.length,A.aR,!1)
return new C.Oq(x.b,x.c,x.d,v,A.b.u(B.a8(w,"Art.","")),null)},
$S:z+7}
C.bR_.prototype={
$1(d){var x=B.Q("\\s+",!0,!1,!1,!1)
return A.b.u(B.a8(d,x," ")).toLowerCase()},
$S:6}
C.bQX.prototype={
$0(){var x=this.a
x.e=!0
x.d=null},
$S:0}
C.bQY.prototype={
$0(){var x="explicacao",w=this.a,v=this.b
w.d=C.q8(v.h(0,x)).length===0?"Sem explica\xe7\xe3o dispon\xedvel.":C.q8(v.h(0,x))
w.e=!1},
$S:0}
C.bQZ.prototype={
$0(){return this.a.e=!1},
$S:0}
C.bR1.prototype={
$0(){B.ag(this.a,!1).aG(null)
return null},
$S:0}
C.bR2.prototype={
$0(){return C.ID(this.a.z)},
$S:0}
C.bR3.prototype={
$0(){var x=this.b,w=B.a([x.b,x.x,x.c,x.gvm()],y.s),v=this.a
if(v.gOR())w.push("TESE:\n"+x.gqT())
if(v.gOQ()){v=x.r
w.push("EMENTA:\n"+(v.length!==0?v:x.d))}C.akU(this.c,new B.S(w,new C.bR0(),y.U).a5(0,"\n\n"))},
$S:0}
C.bR0.prototype={
$1(d){return d.length!==0},
$S:2}
C.ddg.prototype={
$0(){return B.fR(this.a)},
$S:0}
C.cV6.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cV7.prototype={
$0(){return this.a.d=B.a([],y.B)},
$S:0}
C.cVd.prototype={
$1(d){var x=this.a
return x.length===0||A.b.k(d.e.toLowerCase(),x)||A.b.k(d.c.toLowerCase(),x)||A.b.k(d.d.toLowerCase(),x)},
$S:z+8}
C.cVe.prototype={
$1(d){var x=this.a
return x.l(new C.cVc(x,d))},
$S:4}
C.cVc.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.cVa.prototype={
$0(){var x=this.a
return x.l(new C.cV9(x,this.b))},
$S:0}
C.cV9.prototype={
$0(){var x=this.a.f,w=this.b
if(x.k(0,w))x.H(0,w)
else x.E(0,w)},
$S:0}
C.cVb.prototype={
$0(){var x=this.a,w=x.c
w.toString
x=B.bC(new C.cV8(x,this.b,this.c),null,y.z)
return B.ag(w,!1).aF(x)},
$S:0}
C.cV8.prototype={
$1(d){var x=this.a,w=x.a.c,v=this.b,u=this.c,t=J.O(v),s=t.h(v,u)
u=t.h(v,u)
x.a.toString
return new C.No(w.toUpperCase(),s.f,u,null,null,null)},
$S:z+9}
C.cV_.prototype={
$0(){var x=this.b
x.d=this.a.a
x.e=!1},
$S:0}
C.cV0.prototype={
$0(){return this.a.e=!1},
$S:0}
C.cUX.prototype={
$0(){var x=this.a
x.r=!0
x.w=null},
$S:0}
C.cUY.prototype={
$0(){var x=this.a
x.f=this.b
x.r=!1},
$S:0}
C.cUZ.prototype={
$0(){var x=this.a
x.w="Falha ao carregar ac\xf3rd\xe3os"
x.f=B.a([],y.C)
x.r=!1},
$S:0}
C.cV5.prototype={
$0(){return this.a.Ay(!0)},
$S:0}
C.cV1.prototype={
$0(){return this.a.Ay(!0)},
$S:0}
C.cV2.prototype={
$0(){return C.ID(this.a.r)},
$S:0}
C.cV3.prototype={
$0(){return this.a.b2W(J.w(this.b,this.c))},
$S:0}
C.cV4.prototype={
$0(){return C.ID(this.a.r)},
$S:0}
C.cUW.prototype={
$1(d){return new C.Oo(this.b,new C.cUV(this.a),null)},
$S:z+10}
C.cUV.prototype={
$1(d){var x=this.a
x.l(new C.cUU(x,d))},
$S:z+11}
C.cUU.prototype={
$0(){var x,w,v,u=this.a,t=B.a([],y.C),s=u.f
s=J.ah(s==null?D.c2q:s)
x=this.b
w=x.a
while(s.t()){v=s.gC(s)
if(v.a===w)t.push(x)
else t.push(v)}u.f=t},
$S:0}
C.bQh.prototype={
$0(){return this.a.e=!0},
$S:0}
C.bQi.prototype={
$0(){var x=this.a
x.d=this.b
x.e=!1},
$S:0}
C.bQj.prototype={
$0(){var x=this.a
x.e=!1
x.f="Falha ao refinar"},
$S:0}
C.bQf.prototype={
$1(d){var x=this.a.h(0,d)
return(x==null?"":x).length!==0},
$S:2}
C.bQg.prototype={
$1(d){return B.m(D.cuL.h(0,d))+"\n\n"+B.m(this.a.h(0,d))},
$S:6}
C.bQe.prototype={
$1(d){return new B.kE(new C.bQd(this.a,this.b,this.c),null)},
$S:102}
C.bQd.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=y.p,i=B.a([],j)
for(x=this.b,w=B.H(x).i("bj<2>"),v=this.a,u=0;u<4;++u){t={}
s=D.bUO[u]
t.a=null
r=t.a=s.a
q=r==="all"
if(q)p=new B.bj(x,w).aR(0,new C.bQ3())
else{p=x.h(0,r)
p.toString}t=p?new C.bQ4(t,v,d,x):k
p=new B.am(16,16)
o=new B.an(D.o1,1,A.z,-1)
if(q)q=new B.bj(x,w).aR(0,new C.bQ5())
else{q=x.h(0,r)
q.toString}q=q?A.f:A.a_.j(0.45)
i.push(B.cn(k,B.p(A.w,B.c(s.b,k,k,k,k,k,new B.n(!0,q,k,k,k,k,10.5,A.K,k,0.6,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),A.I,k,k),A.h,k,k,new B.q(A.v,k,new B.be(o,o,o,o),new B.az(p,p,p,p),k,k,A.k),k,k,k,k,A.ew,k,k,k),A.E,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,t,k,k,k,k,k,k,k,k,k,k,!1,A.aE))}i=B.a([D.awm,A.ad,D.awh,A.J,B.pe(3.4,i,2,8,k,8,A.cM,!0),A.J,D.awf,A.M],j)
for(w=["ementa","tema","tese"],t=w.length,s=this.c,u=0;u<t;++u){n=w[u]
q=x.h(0,n)
q.toString
q=q?new C.bQ6(e,s,n):k
p=new B.am(16,16)
o=new B.an(D.o1,1,A.z,-1)
m=s.h(0,n)
l=x.h(0,n)
l.toString
m=G.dpb(A.aj,k,k,l?new C.bQ7(e,s,n):k,k,!1,m,k)
l=x.h(0,n)
l.toString
l=l?A.f:A.a_.j(0.45)
m=B.a([m,B.c(n.toUpperCase(),k,k,k,k,k,new B.n(!0,l,k,k,k,k,11,A.K,k,0.8,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k)],j)
l=x.h(0,n)
l.toString
if(!l)A.c.v(m,B.a([A.bs,D.dOU],j))
A.c.v(i,B.a([B.cn(k,B.p(k,new B.aW(A.H,A.d,A.e,A.j,k,A.i,k,0,m,k),A.h,k,k,new B.q(A.v,k,new B.be(o,o,o,o),new B.az(p,p,p,p),k,k,A.k),k,k,k,k,A.q9,k,k,k),A.E,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,q,k,k,k,k,k,k,k,k,k,k,!1,A.aE),A.as],j))}i.push(A.M)
w=B.H(s).i("bj<2>")
x=new B.bj(s,w).aR(0,new C.bQ8())?new C.bQ9(v,d,s,x):k
v=new B.bj(s,w).aR(0,new C.bQa())?A.ir:D.Wa
t=B.o(16)
q=B.af(A.dq,new B.bj(s,w).aR(0,new C.bQb())?A.f:A.a_,k,k,k,16)
i.push(B.cn(k,B.p(A.w,B.F(B.a([q,A.O,B.c("COPIAR SELE\xc7\xc3O",k,k,k,k,k,B.a6(k,k,new B.bj(s,w).aR(0,new C.bQc())?A.f:A.a_,k,k,k,k,k,k,k,k,12,k,k,A.K,k,k,!0,k,0.8,k,k,k,k,k,k),k,k,k)],j),A.j,k,A.d,A.F,0,k,k),A.h,k,k,new B.q(v,k,k,t,k,k,A.k),k,48,k,k,k,k,k,k),A.E,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,x,k,k,k,k,k,k,k,k,k,k,!1,A.aE))
return new B.y(I.BL,B.u(i,A.j,k,A.d,A.F,0,A.i),k)},
$S:482}
C.bQ3.prototype={
$1(d){return d},
$S:66}
C.bQ4.prototype={
$0(){var x,w,v,u,t,s,r,q=this
B.ag(q.c,!1).aG(null)
x=q.a.a
w=y.s
if(x==="all"){x=B.a([],w)
for(w=["ementa","tema","tese"],v=w.length,u=q.d,t=0;t<v;++t){s=w[t]
r=u.h(0,s)
r.toString
if(r)x.push(s)}}else x=B.a([x],w)
q.b.MZ(x)},
$S:0}
C.bQ5.prototype={
$1(d){return d},
$S:66}
C.bQ6.prototype={
$0(){return this.a.$1(new C.bQ2(this.b,this.c))},
$S:0}
C.bQ2.prototype={
$0(){var x=this.a,w=this.b,v=x.h(0,w)
v.toString
v=!v
x.m(0,w,v)
return v},
$S:0}
C.bQ7.prototype={
$1(d){return this.a.$1(new C.bQ1(d,this.b,this.c))},
$S:689}
C.bQ1.prototype={
$0(){var x=this.a===!0
this.b.m(0,this.c,x)
return x},
$S:0}
C.bQ8.prototype={
$1(d){return d},
$S:66}
C.bQ9.prototype={
$0(){var x,w,v,u,t,s,r,q,p=this
B.ag(p.b,!1).aG(null)
x=B.a([],y.s)
for(w=["ementa","tema","tese"],v=w.length,u=p.c,t=p.d,s=0;s<v;++s){r=w[s]
q=u.h(0,r)
q.toString
if(q){q=t.h(0,r)
q.toString}else q=!1
if(q)x.push(r)}p.a.MZ(x)},
$S:0}
C.bQa.prototype={
$1(d){return d},
$S:66}
C.bQb.prototype={
$1(d){return d},
$S:66}
C.bQc.prototype={
$1(d){return d},
$S:66}
C.bQk.prototype={
$0(){return C.ID(this.a.x)},
$S:0}
C.bQl.prototype={
$0(){var x=this.a,w=x.z
return C.ID(w.length!==0?w:x.x)},
$S:0}
C.d3y.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.d3z.prototype={
$0(){return this.a.d=B.a([],y.t)},
$S:0}
C.d3C.prototype={
$1(d){var x=this.a
return x.length===0||A.b.k(d.d.toLowerCase(),x)||A.b.k(d.e.toLowerCase(),x)||A.b.k(""+d.c,x)},
$S:z+13}
C.d3D.prototype={
$0(){return B.fR(this.a)},
$S:0}
C.d3E.prototype={
$1(d){var x=this.a
return x.l(new C.d3B(x,d))},
$S:4}
C.d3B.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.d3A.prototype={
$0(){return this.a.b3p(this.b)},
$S:0}
C.d3x.prototype={
$1(d){var x=this.a.a.c,w=x.toUpperCase()==="STJ"?A.co:A.j_
return new C.OL(x.toUpperCase(),this.b,w,null,null)},
$S:z+14}
C.bZO.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.bZP.prototype={
$0(){return this.a.d=B.a([],y.h)},
$S:0}
C.bZR.prototype={
$1(d){var x=this.a
return x.length===0||A.b.k(d.d.toLowerCase(),x)||A.b.k(d.e.toLowerCase(),x)},
$S:z+15}
C.bZS.prototype={
$0(){B.ag(this.a,!1).aG(null)
return null},
$S:0}
C.bZT.prototype={
$1(d){var x=this.a
return x.l(new C.bZQ(x,d))},
$S:4}
C.bZQ.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.bNT.prototype={
$0(){var x=0,w=B.k(y.H),v,u=this,t
var $async$$0=B.f(function(d,e){if(d===1)return B.h(e,w)
for(;;)switch(x){case 0:t=u.b
x=3
return B.b(B.mR(new B.lu(""+t.c+". "+t.d)),$async$$0)
case 3:t=u.a
if(t.c==null){x=1
break}t.l(new C.bNR(t))
B.fw(A.tD,new C.bNS(t),y.H)
case 1:return B.i(v,w)}})
return B.j($async$$0,w)},
$S:1}
C.bNR.prototype={
$0(){return this.a.e=!0},
$S:0}
C.bNS.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new C.bNP(x))},
$S:10}
C.bNP.prototype={
$0(){return this.a.e=!1},
$S:0}
C.bNU.prototype={
$0(){var x=this.a
return x.l(new C.bNQ(x))},
$S:0}
C.bNQ.prototype={
$0(){var x=this.a
return x.d=!x.d},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u
x(C,"eiV","e0M",16)
x(C,"eiW","e42",17)
x(C,"eiX","e43",18)
var v
w(v=C.abv.prototype,"gbhZ","Yg",1)
w(v,"gb7X","WD",1)
w(C.abs.prototype,"gb3j","b3k",12)})();(function inheritance(){var x=a.inheritMany
x(B.a_,[C.FE,C.un,C.a3Y,C.t5,C.Eo,C.D9,C.Da])
x(B.js,[C.bcw,C.dl8,C.dl9,C.dla,C.dlb,C.dn4,C.dlI,C.cJk,C.cJl,C.cJb,C.cJc,C.cJe,C.cJf,C.cJh,C.cJ0,C.cJ1,C.cIS,C.cJ5,C.cIT,C.bR_,C.bR0,C.cVd,C.cVe,C.cV8,C.cUW,C.cUV,C.bQf,C.bQg,C.bQe,C.bQ3,C.bQ5,C.bQ7,C.bQ8,C.bQa,C.bQb,C.bQc,C.d3C,C.d3E,C.d3x,C.bZR,C.bZT])
x(B.kS,[C.df8,C.cIY,C.cIZ,C.cJ_,C.cIU,C.cIV,C.cIW,C.cIX,C.cJa,C.cJj,C.cJi,C.cJ2,C.cJ4,C.cJ3,C.cIP,C.cIQ,C.cIO,C.cJ6,C.cJ7,C.cJ8,C.cJ9,C.bQX,C.bQY,C.bQZ,C.bR1,C.bR2,C.bR3,C.ddg,C.cV6,C.cV7,C.cVc,C.cVa,C.cV9,C.cVb,C.cV_,C.cV0,C.cUX,C.cUY,C.cUZ,C.cV5,C.cV1,C.cV2,C.cV3,C.cV4,C.cUU,C.bQh,C.bQi,C.bQj,C.bQ4,C.bQ6,C.bQ2,C.bQ1,C.bQ9,C.bQk,C.bQl,C.d3y,C.d3z,C.d3D,C.d3B,C.d3A,C.bZO,C.bZP,C.bZS,C.bZQ,C.bNT,C.bNR,C.bNS,C.bNP,C.bNU,C.bNQ])
x(B.m6,[C.dlJ,C.cJd,C.cJg,C.cIR,C.bQd])
x(B.a9,[C.Ha,C.Oq,C.Hi,C.No,C.Oo,C.Hp,C.OL,C.aaP])
x(B.ab,[C.aO4,C.abv,C.aOk,C.aOj,C.abs,C.aOB,C.aFn,C.aC3])})()
B.lR(b.typeUniverse,JSON.parse('{"Oq":{"a9":[],"l":[]},"No":{"a9":[],"l":[]},"Oo":{"a9":[],"l":[]},"OL":{"a9":[],"l":[]},"aaP":{"a9":[],"l":[]},"Ha":{"a9":[],"l":[]},"aO4":{"ab":["Ha"]},"abv":{"ab":["Oq"]},"Hi":{"a9":[],"l":[]},"aOk":{"ab":["Hi"]},"aOj":{"ab":["No"]},"abs":{"ab":["Oo"]},"Hp":{"a9":[],"l":[]},"aOB":{"ab":["Hp"]},"aFn":{"ab":["OL"]},"aC3":{"ab":["aaP"]}}'))
var y=(function rtii(){var x=B.aq
return{C:x("I<Eo>"),O:x("I<A>"),R:x("I<jG>"),a:x("I<un>"),G:x("I<FE>"),E:x("I<K<+(e,v)>>"),Y:x("I<a4<e,@>>"),B:x("I<t5>"),D:x("I<+(e,K<t5>)>"),L:x("I<+(e,e)>"),m:x("I<+(e,v)>"),s:x("I<e>"),t:x("I<D9>"),h:x("I<Da>"),n:x("I<bg>"),p:x("I<l>"),S:x("I<tw>"),_:x("I<v>"),Z:x("a3Y"),T:x("K<Eo>"),I:x("K<a4<e,@>>"),Q:x("K<t5>"),j:x("K<@>"),f:x("a4<@,@>"),w:x("jd"),K:x("a_"),k:x("t5"),F:x("Cu"),N:x("e"),y:x("D9"),W:x("Da"),M:x("S<un>"),U:x("S<e>"),q:x("rd"),v:x("D"),z:x("@"),r:x("v"),g:x("K<@>?"),X:x("a_?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.QF=new B.n(!0,A.aj,null,null,null,null,10,A.K,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dJN=new B.z("OU SELECIONE O QUE QUISER",null,D.QF,null,null,null,null,null,null,null,null)
D.awf=new B.bX(A.ab,null,null,D.dJN,null)
D.dDz=new B.z("Escolha uma op\xe7\xe3o r\xe1pida ou marque as partes que deseja copiar.",null,A.bt,null,null,null,null,null,null,null,null)
D.awh=new B.bX(A.ab,null,null,D.dDz,null)
D.dHn=new B.z("Copiar ac\xf3rd\xe3o",null,F.rx,null,null,null,null,null,null,null,null)
D.awm=new B.bX(A.ab,null,null,D.dHn,null)
D.T9=new B.az(A.av,A.av,A.P0,A.P0)
D.o1=new B.A(1,0.16470588235294117,0.16470588235294117,0.1803921568627451,A.p)
D.A7=new B.an(D.o1,1,A.z,-1)
D.aCA=new B.aA(120,1/0,0,1/0)
D.aN5=new B.A(1,0.054901960784313725,0.47843137254901963,0.3333333333333333,A.p)
D.aNZ=new B.A(1,0.043137254901960784,0.3607843137254902,0.25098039215686274,A.p)
D.bBT=x([D.aN5,D.aNZ,F.VK],y.O)
D.bAn=new B.aX(A.b_,A.b8,A.S,D.bBT,A.de,null)
D.aDx=new B.q(null,null,null,D.T9,null,D.bAn,A.k)
D.Ta=new B.an(A.j2,1,A.z,-1)
D.aBX=new B.be(D.Ta,A.x,A.x,A.x)
D.TG=new B.q(null,null,D.aBX,null,null,null,A.k)
D.aBV=new B.be(A.x,A.x,D.Ta,A.x)
D.aDU=new B.q(A.Q,null,D.aBV,null,null,null,A.k)
D.aE9=new B.q(A.v,null,null,null,null,null,A.ac)
D.UO=new B.hf(2.2,null,null,null,null,A.aj,null,null,null,null)
D.UG=new B.cL(A.w,null,null,D.UO,null)
D.dKV=new B.z("Nenhuma tese encontrada.",null,A.rs,null,null,null,null,null,null,null,null)
D.aKj=new B.cL(A.w,null,null,D.dKV,null)
D.aLn=new B.hf(2.4,null,null,null,null,A.aj,null,null,null,null)
D.dix=new B.a0(22,22,D.aLn,null)
D.dRa=new B.z("Consultando Corpus927\u2026",null,A.bN,null,null,null,null,null,null,null,null)
D.bZe=x([D.dix,A.ai,D.dRa],y.p)
D.dcB=new B.aW(A.H,A.d,A.F,A.j,null,A.i,null,0,D.bZe,null)
D.aKw=new B.cL(A.w,null,null,D.dcB,null)
D.be9=new B.U(F.LI,32,A.f,null,null,null)
D.aKY=new B.cL(A.w,null,null,D.be9,null)
D.wx=new B.A(1,0.2,0.2,0.2196078431372549,A.p)
D.Wa=new B.A(1,0.10196078431372549,0.10196078431372549,0.10980392156862745,A.p)
D.dEX=new B.z("Tema n\xe3o encontrado",null,A.zo,null,null,null,null,null,null,null,null)
D.dF4=new B.z("Talvez o link esteja quebrado ou a colet\xe2nea tenha sido reimportada.",null,A.fX,A.I,null,null,null,null,null,null,null)
D.bW1=x([D.dEX,A.as,D.dF4],y.p)
D.aTc=new B.e2(A.C,A.d,A.e,A.j,null,A.i,null,0,D.bW1,null)
D.aRd=new B.A(1,0.13333333333333333,0.13333333333333333,0.14901960784313725,A.p)
D.aX0=new B.hg(1,null,null,null,D.aRd,null)
D.JX=new B.M(0,0,0,96)
D.XM=new B.M(10,14,10,14)
D.aYL=new B.M(12,12,12,40)
D.aZr=new B.M(16,14,16,40)
D.Yq=new B.M(20,16,12,14)
D.b_B=new B.M(20,20,20,24)
D.YG=new B.M(24,8,24,32)
D.aX_=new B.hg(null,null,null,null,A.j2,null)
D.Z4=new B.aP(1,A.P,D.aX_,null)
D.b9J=new B.U(A.h8,14,null,null,null,null)
D.baA=new B.U(A.fK,16,A.au,null,null,null)
D.bb4=new B.U(A.ca,14,A.aj,null,null,null)
D.bbc=new B.U(A.ca,20,A.aj,null,null,null)
D.bbX=new B.U(A.fJ,14,A.a_,null,null,null)
D.a0d=new B.U(A.dP,18,A.a_,null,null,null)
D.bd5=new B.U(A.ca,16,A.aj,null,null,null)
D.bdk=new B.U(A.h8,null,A.f,null,null,null)
D.bev=new B.U(A.cg,14,A.a_,null,null,null)
D.b7e=new B.aa(61099,"MaterialIcons",!1)
D.beJ=new B.U(D.b7e,10,A.bp,null,null,null)
D.bfM=new B.U(A.ca,20,A.au,null,null,null)
D.bfU=new B.U(A.h8,18,A.f,null,null,null)
D.aM7=new B.A(1,0.1803921568627451,0.06274509803921569,0.396078431372549,A.p)
D.a2o=x([A.co,A.IN,D.aM7],y.O)
D.a5o=x([A.j_,A.VD,A.VR],y.O)
D.d3Q=new B.P("ementa","S\xd3 A EMENTA")
D.d_v=new B.P("tema","S\xd3 O TEMA")
D.d0W=new B.P("tese","S\xd3 A TESE")
D.d4h=new B.P("all","OS TR\xcaS (EMENTA + TEMA + TESE)")
D.bUO=x([D.d3Q,D.d_v,D.d0W,D.d4h],y.L)
D.c2q=x([],y.C)
D.Nn=x([],y.a)
D.c2p=x([],y.B)
D.c2n=x([],y.t)
D.c2o=x([],y.h)
D.c2d=x([],y.m)
D.cFm={ementa:0,tema:1,tese:2}
D.cuL=new B.W(D.cFm,["EMENTA","TEMA","TESE"],B.aq("W<e,e>"))
D.cKX=new B.y(A.lG,D.UG,null)
D.cL9=new B.y(A.b3,A.nN,null)
D.Q2=new B.a0(20,20,D.UO,null)
D.dQ0=new B.z("Carregando tema\u2026",null,A.bN,null,null,null,null,null,null,null,null)
D.bBv=x([D.Q2,A.ai,D.dQ0],y.p)
D.dbO=new B.aW(A.H,A.ah,A.e,A.j,null,A.i,null,0,D.bBv,null)
D.cLr=new B.y(A.lG,D.dbO,null)
D.dEw=new B.z("Nenhuma edi\xe7\xe3o publicada ainda.",null,A.rs,A.I,null,null,null,null,null,null,null)
D.cLB=new B.y(A.XC,D.dEw,null)
D.dPs=new B.z("Carregando colet\xe2neas\u2026",null,A.bN,null,null,null,null,null,null,null,null)
D.c5R=x([D.Q2,A.ai,D.dPs],y.p)
D.dbV=new B.aW(A.H,A.ah,A.e,A.j,null,A.i,null,0,D.c5R,null)
D.cLF=new B.y(A.lG,D.dbV,null)
D.dCL=new B.z("Sem conte\xfado detalhado dispon\xedvel.",null,A.bN,A.I,null,null,null,null,null,null,null)
D.cM9=new B.y(A.q7,D.dCL,null)
D.cZR=new B.P("",12)
D.d0a=new B.P("",11)
D.d4l=new B.P("Pesquisas Prontas, STF","Temas organizados pelo Supremo Tribunal Federal")
D.d4H=new B.P("Pesquisas Prontas, STJ","Colet\xe2neas tem\xe1ticas do Superior Tribunal de Justi\xe7a")
D.aLe=new B.hf(2,null,null,null,null,A.au,null,null,null,null)
D.dhM=new B.a0(16,16,D.aLe,null)
D.dEp=new B.z("A IA est\xe1 preparando a explica\xe7\xe3o\u2026",null,A.l5,null,null,null,null,null,null,null,null)
D.bKg=x([D.dhM,A.ai,D.dEp],y.p)
D.dbN=new B.aW(A.H,A.d,A.e,A.j,null,A.i,null,0,D.bKg,null)
D.aLp=new B.hf(2,null,null,null,null,A.bp,null,null,null,null)
D.diu=new B.a0(16,16,D.aLp,null)
D.aRO=new B.A(1,0.6549019607843137,0.9529411764705882,0.8156862745098039,A.p)
D.dom=new B.n(!0,D.aRO,null,null,null,null,12.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dIS=new B.z("Refinando com IA para melhor leitura\u2026",null,D.dom,null,null,null,null,null,null,null,null)
D.bFF=x([D.diu,A.ai,D.dIS],y.p)
D.dc4=new B.aW(A.H,A.d,A.e,A.j,null,A.i,null,0,D.bFF,null)
D.cDX={de:0,da:1,do:2,das:3,dos:4,e:5}
D.deY=new B.cg(D.cDX,6,B.aq("cg<e>"))
D.aLr=new B.hf(2.2,null,null,null,null,A.f,null,null,null,null)
D.dhP=new B.a0(20,20,D.aLr,null)
D.dmF=new B.n(!0,A.f,null,null,null,null,13.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dmH=new B.n(!0,A.eT,null,null,null,null,10.5,A.D,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dmI=new B.n(!0,A.A,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dot=new B.n(!0,A.a_,null,null,null,null,11,A.K,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dpr=new B.n(!0,A.a_,null,null,null,null,11,A.D,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dqP=new B.n(!0,A.bp,null,null,null,null,9,A.K,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aPL=new B.A(1,0.00784313725490196,0.17254901960784313,0.13333333333333333,A.p)
D.drl=new B.n(!0,D.aPL,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dt0=new B.n(!0,A.f,null,null,null,null,14,A.K,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ary=new B.n(!0,A.f,null,null,null,null,21,A.K,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.du6=new B.n(!0,A.eT,null,null,null,null,10.5,A.D,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.arO=new B.n(!0,A.f,null,null,null,null,18,A.K,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.duZ=new B.n(!0,A.eE,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dwi=new B.n(!0,A.f,null,null,null,null,11,A.K,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dwC=new B.n(!0,A.A,null,null,null,null,11,A.K,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dxe=new B.n(!0,A.cx,null,null,null,null,null,A.K,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dxj=new B.n(!0,A.f,null,null,null,null,9,A.K,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dxC=new B.n(!0,A.a_,null,null,null,null,10,A.D,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dA0=new B.n(!0,A.f,null,null,null,null,16.5,A.D,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dCz=new B.z("Nenhum ac\xf3rd\xe3o extra\xeddo",null,A.ry,null,null,null,null,null,null,null,null)
D.dDC=new B.z("Nenhum tema dispon\xedvel ainda",null,A.zo,null,null,null,null,null,null,null,null)
D.dsK=new B.n(!0,A.f,null,null,null,null,24,A.K,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dHV=new B.z("JURISPRUD\xcaNCIA EM TESES",null,D.dsK,A.I,null,null,null,null,null,null,null)
D.dIk=new B.z("O portal oficial do Corpus927 (ENFAM/STJ) est\xe1 temporariamente inst\xe1vel ou fora do ar. Consulte as decis\xf5es e ac\xf3rd\xe3os para este artigo diretamente nos tribunais:",null,E.R8,null,null,null,null,null,null,null,null)
D.dsB=new B.n(!0,A.eE,null,null,null,null,13,A.K,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dO9=new B.z("Erro ao carregar ac\xf3rd\xe3os",null,D.dsB,null,null,null,null,null,null,null,null)
D.dOU=new B.z("indispon\xedvel",null,A.p8,null,null,null,null,null,null,null,null)
D.dPN=new B.z("A jurisprud\xeancia da Constitui\xe7\xe3o Federal (e de algumas leis) n\xe3o \xe9 indexada pelo Corpus927. Consulte diretamente os portais oficiais do STF e STJ para este artigo:",null,E.R8,null,null,null,null,null,null,null,null)
D.dQp=new B.z("Voc\xea ainda pode consultar diretamente no portal oficial.",null,A.bt,A.I,null,null,null,null,null,null,null)
D.dR4=new B.z("Jurisprud\xeancia",null,A.rz,null,null,null,null,null,null,null,null)
D.dqQ=new B.n(!0,A.bm,null,null,null,null,11,A.K,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dRu=new B.z("EXPLICA\xc7\xc3O DA IA",null,D.dqQ,null,null,null,null,null,null,null,null)})()};
(a=>{a["FtXjUbQFJrZHzcs1lFFBY8cAA3w="]=a.current})($__dart_deferred_initializers__);