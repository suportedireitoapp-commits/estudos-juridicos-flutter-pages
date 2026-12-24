((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,A8,H,S,N,T,O,U,G,A9,V,I,Aa,Ab,Ac,C={
jV(d){var x=d==null?null:B.b.q(J.a3(d))
return x==null?"":x},
aYs(d){var x
if(typeof d=="number")x=B.l.a8(d)
else{x=A.b9(C.jV(d),null)
if(x==null)x=0}return x},
epn(d){var x,w,v,u,t=C.jV(d.h(0,"id")),s=C.jV(d.h(0,"titulo")),r=C.jV(d.h(0,"numero_processo")),q=C.jV(d.h(0,"conteudo")),p=A.a([],y.s),o=y.g.a(d.h(0,"teses"))
o=J.aj(o==null?B.d6:o)
while(o.t()){x=o.gC(o)
w=x==null?null:B.b.q(J.a3(x))
p.push(w==null?"":w)}o=y.U
p=A.G(new A.R(p,new C.bkh(),o),o.i("K.E"))
o=C.jV(d.h(0,"tese"))
w=C.jV(d.h(0,"ementa"))
v=C.jV(d.h(0,"descricao"))
u=C.jV(d.h(0,"situacao"))
C.jV(d.h(0,"data_publicacao"))
return new C.In(t,s,r,q,p,o,w,v,u,C.jV(d.h(0,"url_origem")))},
epm(d){var x,w,v,u,t=C.jV(d.h(0,"codigo")),s=C.jV(d.h(0,"label")),r=C.jV(d.h(0,"tribunal")),q=A.a([],y.G),p=y.g.a(d.h(0,"itens"))
p=J.aj(p==null?B.d6:p)
x=y.f
w=y.N
v=y.z
while(p.t()){u=p.gC(p)
if(x.b(u))q.push(C.epn(J.cZ(u,w,v)))}return new C.vV(t,s,r,q)},
erC(d){return C.e18(d)},
e18(d){var x,w,v,u,t,s=J.P(d),r=C.jV(s.h(d,"id"))
C.jV(s.h(d,"tribunal"))
x=C.jV(s.h(d,"ramo"))
w=C.jV(s.h(d,"assunto"))
v=C.jV(s.h(d,"titulo"))
u=C.jV(s.h(d,"slug"))
t=C.jV(s.h(d,"query_url"))
C.aYs(s.h(d,"ordem"))
return new C.uy(r,x,w,v,u,t)},
ewd(d){var x,w,v,u=J.P(d)
C.jV(u.h(d,"id"))
C.jV(u.h(d,"tribunal"))
x=C.aYs(u.h(d,"edicao"))
w=C.jV(u.h(d,"titulo"))
v=C.jV(u.h(d,"ramo"))
C.jV(u.h(d,"data_publicacao"))
return new C.Fx(x,w,v,C.aYs(u.h(d,"total_teses")))},
ewe(d){var x=J.P(d)
C.jV(x.h(d,"id"))
C.aYs(x.h(d,"edicao"))
return new C.Fy(C.aYs(x.h(d,"numero")),C.jV(x.h(d,"tese")),C.jV(x.h(d,"julgados")))},
ebJ(d){var x,w,v,u,t,s,r,q
if(d.length===0)return""
if(!B.b.k(d,"_")){x=A.V("[a-z\xe0\xe1\xe2\xe3\xe9\xea\xed\xf3\xf4\xf5\xfa\xe7]",!0,!1,!1,!1)
x=x.b.test(d)}else x=!1
if(x)return d
x=y.s
w=y.U
v=A.G(new A.R(A.a(d.split("_"),x),new C.dJw(),w),w.i("K.E"))
if(v.length===0)return d
u=new C.dJx()
t=new C.dJy()
s=A.a([],x)
for(r=0;r<v.length;++r){q=v[r]
if(u.$1(q)&&r===0)s.push(q)
else if(D.dLF.k(0,q.toLowerCase()))s.push(q.toLowerCase())
else s.push(t.$1(q))}if(u.$1(B.c.gN(s))&&s.length>1)return B.c.gN(s)+", "+A.c3(s,1,null,y.N).a3(0," ")
return B.c.a3(s," ")},
aZb(d,e,f){var x=A.hI(1,B.b.q('"art. '+f+'" '+e),B.aV,!0)
switch(d){case"stf":return"https://jurisprudencia.stf.jus.br/pages/search?base=acordaos&sinonimo=true&plural=true&page=1&pageSize=10&queryString="+x+"&sort=_score&sortBy=desc"
case"stj":return"https://scon.stj.jus.br/SCON/pesquisar.jsp?b=ACOR&livre="+x
default:return"https://www.jusbrasil.com.br/jurisprudencia/busca?q="+x}},
eHs(d){var x,w,v,u,t,s,r,q=A.H(y.N,y.Q)
for(x=d.length,w=0;w<d.length;d.length===x||(0,A.I)(d),++w){v=d[w]
J.bi(q.bo(0,v.c,new C.dCf()),v)}x=q.$ti.i("bs<1>")
u=A.G(new A.bs(q,x),x.i("K.E"))
B.c.ew(u)
x=A.a([],y.D)
for(t=u.length,w=0;w<u.length;u.length===t||(0,A.I)(u),++w){s=u[w]
r=q.h(0,s)
r.toString
x.push(new A.X(s,r))}return x},
ed5(d){return B.b.q(A.h5(d,A.V("\\*\\*([^*]+)\\*\\*",!0,!1,!1,!1),new C.dLF(),null))},
ecZ(d){var x,w,v,u,t,s,r,q=d.Q
q=q.length!==0?q:d.w
x=B.b.q(q)
q=y.N
w=A.a5(["ementa","","tema","","tese",""],q,q)
if(x.length===0)return w
for(q=A.V("\\*\\*(Ementa|Tema|Tese)\\*\\*\\s*([\\s\\S]*?)(?=\\n\\s*\\*\\*(?:Ementa|Tema|Tese)\\*\\*|$)",!1,!1,!1,!1).iu(0,x),q=new A.o0(q.a,q.b,q.c),v=y.F,u=!1;q.t();u=!0){t=q.d
s=(t==null?v.a(t):t).b
r=s[1].toLowerCase()
s=s[2]
s.toString
w.m(0,r,C.ed5(s))}if(!u)w.m(0,"ementa",C.ed5(x))
return w},
eRP(d){var x,w,v,u,t=null,s=B.b.dB(d,A.V("(\\*\\*[^*]+\\*\\*)",!0,!1,!1,!1)),r=A.a([],y.n)
for(x=s.length,w=0;w<s.length;s.length===x||(0,A.I)(s),++w){v=s[w]
if(B.b.O(v,"**")&&B.b.cL(v,"**")&&v.length>4){u=B.b.Z(v,2,v.length-2)
r.push(new A.bq(u,t,t,B.a7,t,t,t,t,t,t,D.e4B))}else if(v.length!==0)r.push(new A.bq(v,t,t,B.a7,t,t,t,t,t,t,t))}return A.eQ(A.bA(r,t,t,t,t,t,t,t,t,t,t),t,t,t,A.af(t,t,B.f.j(0.9),t,t,t,t,t,t,t,t,12.5,t,t,t,t,1.6,!0,t,t,t,t,t,t,t,t),t)},
eOa(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=new C.dK9(),k=new C.dKa(),j=A.a([new A.X(e,16),D.dua],y.m)
for(x=d.length,w=0;w<d.length;d.length===x||(0,A.I)(d),++w){v=d[w]
u=B.b.q(v.b)
if(u.length===0)continue
j.push(new A.X(v.a.toUpperCase(),11))
for(v=k.$2(u,92),u=v.length,t=0;t<v.length;v.length===u||(0,A.I)(v),++t)j.push(new A.X(v[t],11))
j.push(D.dvx)}s=A.a([],y.E)
for(r=0;x=j.length,r<x;r=q){q=r+46
s.push(B.c.dV(j,r,q>x?x:q))}if(s.length===0)s.push(D.cuF)
x=y.s
p=A.a([],x)
p.push("<< /Type /Catalog /Pages 2 0 R >>")
x=A.a([],x)
for(r=0;r<s.length;++r)x.push(""+(4+r*2)+" 0 R")
p.push("<< /Type /Pages /Kids ["+B.c.a3(x," ")+"] /Count "+s.length+" >>")
p.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>")
for(r=0;r<s.length;++r){p.push("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R >> >> /Contents "+(5+r*2)+" 0 R >>")
for(x=s[r],v=x.length,w=0,u="BT /F1 11 Tf 48 794 Td 15 TL\n";w<x.length;x.length===v||(0,A.I)(x),++w,u=o){o=x[w]
o=u+("/F1 "+o.b+" Tf ("+A.n(l.$1(o.a))+") Tj T*\n")}x=u+"ET"
n=x.charCodeAt(0)==0?x:x
p.push("<< /Length "+B.fm.bF(n).length+" >>\nstream\n"+n+"\nendstream")}m=A.a([],y._)
for(r=0,x="%PDF-1.4\n";r<p.length;r=q){m.push(B.fm.bF(x.charCodeAt(0)==0?x:x).length)
q=r+1
x+=""+q+" 0 obj\n"+p[r]+"\nendobj\n"}v=B.fm.bF(x.charCodeAt(0)==0?x:x)
u=""+(p.length+1)
x+="xref\n0 "+u+"\n0000000000 65535 f \n"
for(o=m.length,w=0;w<o;++w)x+=B.b.aM(B.m.n(m[w]),10,"0")+" 00000 n \n"
x+="trailer\n<< /Size "+u+" /Root 1 0 R >>\nstartxref\n"+v.length+"\n%%EOF"
return new Uint8Array(A.jc(B.fm.bF(x.charCodeAt(0)==0?x:x)))},
In:function In(d,e,f,g,h,i,j,k,l,m){var _=this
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
bkh:function bkh(){},
vV:function vV(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a8B:function a8B(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
uy:function uy(d,e,f,g,h,i){var _=this
_.a=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i},
a48:function a48(d,e,f,g,h,i,j,k,l,m){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.w=h
_.x=i
_.y=j
_.z=k
_.Q=l
_.as=m},
Fx:function Fx(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.r=g},
Fy:function Fy(d,e,f){this.c=d
this.d=e
this.e=f},
dJw:function dJw(){},
dJx:function dJx(){},
dJy:function dJy(){},
dJz:function dJz(){},
dCf:function dCf(){},
dLF:function dLF(){},
dK9:function dK9(){},
dKa:function dKa(){},
vb(d){var x=d==null?null:B.b.q(J.a3(d))
return x==null?"":x},
dSL(d){var x
if(typeof d=="number")x=B.l.a8(d)
else{x=A.b9(C.vb(d),null)
if(x==null)x=0}return x},
Ma(d){var x=0,w=A.l(y.H),v,u
var $async$Ma=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:u=A.jQ(d)
if(u==null){x=1
break}x=3
return A.b(A.iD(u,B.dZ,null),$async$Ma)
case 3:case 1:return A.j(v,w)}})
return A.k($async$Ma,w)},
apR(d,e){var x=0,w=A.l(y.H)
var $async$apR=A.h(function(f,g){if(f===1)return A.i(g,w)
for(;;)switch(x){case 0:x=2
return A.b(A.nH(new A.mv(e)),$async$apR)
case 2:if(d.e!=null)d.a_(y.q).f.aJ(A.cK(null,null,null,null,null,B.t,null,A.d("Copiado",null,null,null,null,null,null,null,null,null),null,B.ac,null,null,null,null,null,null,null,null,null,null))
return A.j(null,w)}})
return A.k($async$apR,w)},
Gu(d){var x=0,w=A.l(y.I),v,u,t,s,r,q,p,o
var $async$Gu=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:x=3
return A.b(d.aL(0,B.CA),$async$Gu)
case 3:p=f
o=A.a([],y.Y)
for(u=J.aj(y.j.a(p)),t=y.f,s=y.N,r=y.z;u.t();){q=u.gC(u)
if(t.b(q))o.push(J.cZ(q,s,r))}v=o
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$Gu,w)},
dzU(d){var x,w,v,u,t=y.f
if(t.b(d))return J.cZ(d,y.N,y.z)
if(typeof d=="string"&&d.length!==0)try{x=B.U.bA(0,d,null)
if(t.b(x)){t=J.cZ(x,y.N,y.z)
return t}}catch(u){w=A.a2(u)
v=A.am(u)}return B.bK},
TR(d,e,f,g,h,i,j){return C.eIT(d,e,f,g,h,i,j)},
eIT(b3,b4,b5,b6,b7,b8,b9){var x=0,w=A.l(y.Z),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2
var $async$TR=A.h(function(c0,c1){if(c0===1){t.push(c1)
x=u}for(;;)switch(x){case 0:a8=A.kC(b7,0,b7.length,B.aV,!1)
a9=B.b.q(A.a7(a8,"Art.",""))
a8=y.N
d=A.dU([b9,b9.toLowerCase()],a8)
a0=b5.length!==0
if(a0)d.E(0,b5)
if(b8.length!==0)d.E(0,b8)
if(a0)d.E(0,"estatuto-"+b5)
if(a0)d.E(0,"lei-"+b5)
if(a0)d.E(0,"codigo-"+b5)
a1=A.G(d,d.$ti.c)
d=$.b1().b
d===$&&A.f()
b2=J
x=3
return A.b(C.Gu(d.a0("jurisprudencia_leis_map").aD(0,"corpus_lei_id, nome_exibicao, ativo").jR("slug_local",a1)),$async$TR)
case 3:d=b2.aj(c1)
for(;;){if(!d.t()){a2=null
break}a2=d.gC(d)
if(J.A(J.w(a2,"ativo"),!0))break}s=b6.length!==0?b6:b9
r=null
x=a2==null?4:6
break
case 4:r=-1
u=8
q=null
d=$.b1()
a0=d.b
a0===$&&A.f()
x=11
return A.b(C.Gu(a0.a0("vade_mecum_leis").aD(0,"slug, nome, numero_lei, ano_lei").jT("slug.eq."+b9+",tabela_nome.eq."+b9).bD(1)),$async$TR)
case 11:p=c1
if(J.ch(p))q=J.eK(p)
a0=q
if(C.vb(a0==null?null:J.w(a0,"nome")).length!==0){a0=q
a3=C.vb(a0==null?null:J.w(a0,"nome"))}else a3=s
o=a3
a0=q
if(C.vb(a0==null?null:J.w(a0,"numero_lei")).length!==0){a0=q
a4=C.vb(a0==null?null:J.w(a0,"numero_lei"))}else{a0=A.V("\\d[\\d.]*",!0,!1,!1,!1).bp(b3)
a4=a0==null?null:a0.b[0]}n=a4
d=d.b.ax
d===$&&A.f()
a0=q
a0=a0==null?null:J.w(a0,"ano_lei")
x=12
return A.b(d.r2("corpus927-descobrir",A.a5(["slug_local",b9,"nome",o,"numero_lei",n,"ano_lei",a0,"apply",!0],a8,y.z)).aL(0,B.l2),$async$TR)
case 12:m=c1
l=C.dzU(m.a)
k=J.w(l,"matched")
if(J.A(J.w(l,"confident"),!0)&&y.f.b(k)){r=C.dSL(J.w(k,"corpus_lei_id"))
s=J.aq(o)!==0?o:C.vb(J.w(k,"nome"))}else s=o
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
case 6:d=J.P(a2)
r=C.dSL(d.h(a2,"corpus_lei_id"))
if(C.vb(d.h(a2,"nome_exibicao")).length!==0)s=C.vb(d.h(a2,"nome_exibicao"))
case 5:j=A.au(a8)
u=14
d=$.b1().b
d===$&&A.f()
x=17
return A.b(C.Gu(d.a0("jurisprudencia_favoritos").aD(0,"corpus_item_id").aa("slug_local",b9).aa("numero_artigo",a9)),$async$TR)
case 17:i=c1
h=A.au(a8)
for(d=J.aj(i);d.t();){g=d.gC(d)
a0=J.w(g,"corpus_item_id")
a0=a0==null?null:B.b.q(J.a3(a0))
if(a0==null)a0=""
J.bi(h,a0)}j=h
u=2
x=16
break
case 14:u=13
b1=t.pop()
f=A.a2(b1)
e=A.am(b1)
x=16
break
case 13:x=2
break
case 16:if(J.A(r,-1)){v=new C.a8B(s,D.PK,0,!0,j)
x=1
break}h=$.b1().b
h===$&&A.f()
h=h.ax
h===$&&A.f()
b2=C
x=18
return A.b(h.r2("corpus927-fetch",A.a5(["corpus_lei_id",r,"numero_artigo",a9,"force",b4],a8,y.K)).aL(0,Av.a_i),$async$TR)
case 18:l=b2.dzU(c1.a)
if(C.vb(l.h(0,"error")).length!==0)throw A.y(A.aR(C.vb(l.h(0,"error"))))
h=A.a([],y.a)
d=y.g.a(l.h(0,"categorias"))
d=J.aj(d==null?B.d6:d)
a0=y.f
a6=y.z
while(d.t()){a7=d.gC(d)
if(a0.b(a7))h.push(C.epm(J.cZ(a7,a8,a6)))}v=new C.a8B(s,h,C.dSL(l.h(0,"total_itens")),!1,j)
x=1
break
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$TR,w)},
dTg(d){var x=null,w=d==="STF"?B.bb:B.am,v=w.j(0.18),u=A.r(6),t=A.ah(w.j(0.45),1)
return A.t(x,A.d(d,x,x,x,x,x,A.af(x,x,w,x,x,x,x,x,x,x,x,10,x,x,B.K,x,x,!0,x,1,x,x,x,x,x,x),x,x,x),B.h,x,x,new A.u(v,x,t,u,x,x,B.k),x,x,x,x,M.he,x,x,x)},
evn(d,e,f,g,h,i){return new C.Km(i,g,f,h,e,d,null)},
e8y(d,e,f,g,h,i,j,k,l){var x,w,v,u=null,t=A.ac(e,B.by,y.w).w,s=y.p,r=A.a([new A.dK(new C.dAg(e),"Voltar",u),A.a0(A.x(A.a([A.d(f.toUpperCase(),u,u,u,u,u,A.af(u,u,B.f.j(0.7),u,u,u,u,u,u,u,u,10,u,u,u,u,u,!0,u,2.4,u,u,u,u,u,u),u,u,u),A.d(l.toUpperCase(),u,u,u,u,u,D.awo,u,u,u)],s),B.j,u,B.d,B.e,0,B.i),1)],s)
if(h!=null){x=i?u:h
w=B.B.j(0.25)
v=i?D.dfc:D.bx3
r.push(A.cN(u,A.t(u,v,B.h,u,u,new A.u(w,u,u,u,u,u,B.ag),u,44,u,u,u,u,u,44),B.D,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,u,u,u,u,u,u,u,u,!1,B.aL))}else r.push(D.dOm)
r=A.M(r,B.j,u,B.d,B.e,0,u,u)
x=B.f.j(0.15)
w=A.r(16)
v=A.ah(B.f.j(0.25),1)
w=A.a([A.t(u,A.ak(g,B.f,u,u,u,28),B.h,u,u,new A.u(x,u,v,w,u,u,B.k),u,56,u,u,u,u,u,56),B.y,A.d(k,u,u,u,u,u,Ad.pz,B.I,u,u)],s)
if(j.length!==0)B.c.v(w,A.a([B.ad,A.d(j,u,u,u,u,u,A.af(u,u,B.f.j(0.85),u,u,u,u,u,u,u,u,14,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),B.I,u,u)],s))
if(d!=null)B.c.v(w,A.a([B.aK,new A.b7(A5.tu,d,u)],s))
return A.t(u,A.x(A.a([new A.B(new A.O(16,t.r.b+12,16,8),r,u),new A.B(D.a0K,A.x(w,B.j,u,B.d,B.e,0,B.i),u)],s),B.j,u,B.d,B.e,0,B.i),B.h,u,u,D.aJd,u,u,u,u,u,u,u,u)},
evN(d){return new C.KI(d,null)},
ew6(d){return new C.KX(d,null)},
Km:function Km(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aUe:function aUe(d){var _=this
_.e=_.d=null
_.f=!0
_.r=!1
_.w="todos"
_.x=""
_.y=d
_.c=_.a=null},
d_S:function d_S(d,e){this.a=d
this.b=e},
d_T:function d_T(d,e){this.a=d
this.b=e},
d_U:function d_U(d,e){this.a=d
this.b=e},
d0e:function d0e(d){this.a=d},
d0f:function d0f(){},
d_O:function d_O(d,e){this.a=d
this.b=e},
d_P:function d_P(d,e){this.a=d
this.b=e},
d_R:function d_R(d){this.a=d},
d_Q:function d_Q(d){this.a=d},
d05:function d05(d){this.a=d},
d04:function d04(d,e){this.a=d
this.b=e},
d06:function d06(d){this.a=d},
d07:function d07(){},
d08:function d08(d){this.a=d},
d09:function d09(){},
d0a:function d0a(){},
d0b:function d0b(){},
d0d:function d0d(d,e){this.a=d
this.b=e},
d0c:function d0c(d,e){this.a=d
this.b=e},
d_V:function d_V(){},
d_W:function d_W(){},
d_X:function d_X(d,e){this.a=d
this.b=e},
d_Z:function d_Z(d){this.a=d},
d_Y:function d_Y(d){this.a=d},
d_M:function d_M(d,e){this.a=d
this.b=e},
d_L:function d_L(d,e){this.a=d
this.b=e},
d_J:function d_J(d){this.a=d},
d_K:function d_K(d){this.a=d},
d_I:function d_I(){},
d00:function d00(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d01:function d01(d,e,f){this.a=d
this.b=e
this.c=f},
d02:function d02(d,e,f){this.a=d
this.b=e
this.c=f},
d03:function d03(d,e){this.a=d
this.b=e},
d0_:function d0_(){},
d_N:function d_N(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
S0:function S0(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
agb:function agb(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
c0Q:function c0Q(){},
c0N:function c0N(d){this.a=d},
c0O:function c0O(d,e){this.a=d
this.b=e},
c0P:function c0P(d){this.a=d},
c0S:function c0S(d){this.a=d},
c0T:function c0T(d){this.a=d},
c0U:function c0U(d,e,f){this.a=d
this.b=e
this.c=f},
c0R:function c0R(){},
dAg:function dAg(d){this.a=d},
KI:function KI(d,e){this.c=d
this.a=e},
aUu:function aUu(d){var _=this
_.d=null
_.e=""
_.f=d
_.c=_.a=null},
deu:function deu(d,e){this.a=d
this.b=e},
dev:function dev(d){this.a=d},
deB:function deB(d){this.a=d},
deC:function deC(d){this.a=d},
deA:function deA(d,e){this.a=d
this.b=e},
dey:function dey(d,e){this.a=d
this.b=e},
dex:function dex(d,e){this.a=d
this.b=e},
dez:function dez(d,e,f){this.a=d
this.b=e
this.c=f},
dew:function dew(d,e,f){this.a=d
this.b=e
this.c=f},
QZ:function QZ(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aUt:function aUt(){var _=this
_.d=null
_.e=!0
_.f=null
_.r=!1
_.c=_.a=_.w=null},
den:function den(d,e){this.a=d
this.b=e},
deo:function deo(d){this.a=d},
dek:function dek(d){this.a=d},
del:function del(d,e){this.a=d
this.b=e},
dem:function dem(d){this.a=d},
det:function det(d){this.a=d},
dep:function dep(d){this.a=d},
deq:function deq(d){this.a=d},
der:function der(d,e,f){this.a=d
this.b=e
this.c=f},
des:function des(d){this.a=d},
dej:function dej(d){this.a=d},
RZ:function RZ(d,e){this.c=d
this.a=e},
ag8:function ag8(){this.d=$
this.c=this.a=null},
c08:function c08(d){this.a=d},
c09:function c09(d){this.a=d},
c07:function c07(d,e,f){this.a=d
this.b=e
this.c=f},
c06:function c06(d,e,f){this.a=d
this.b=e
this.c=f},
c_X:function c_X(){},
c_Y:function c_Y(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
c_Z:function c_Z(){},
c0_:function c0_(d,e,f){this.a=d
this.b=e
this.c=f},
c_W:function c_W(d,e){this.a=d
this.b=e},
c00:function c00(d,e,f){this.a=d
this.b=e
this.c=f},
c_V:function c_V(d,e,f){this.a=d
this.b=e
this.c=f},
c01:function c01(){},
c02:function c02(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
c03:function c03(){},
c04:function c04(){},
c05:function c05(){},
c0a:function c0a(d){this.a=d},
c0b:function c0b(d){this.a=d},
KX:function KX(d,e){this.c=d
this.a=e},
aUL:function aUL(){var _=this
_.d=null
_.e=""
_.c=_.a=null},
dpU:function dpU(d,e){this.a=d
this.b=e},
dpV:function dpV(d){this.a=d},
dpY:function dpY(d){this.a=d},
dpZ:function dpZ(d){this.a=d},
dq_:function dq_(d){this.a=d},
dpX:function dpX(d,e){this.a=d
this.b=e},
dpW:function dpW(d,e){this.a=d
this.b=e},
dpT:function dpT(d,e){this.a=d
this.b=e},
Sl:function Sl(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aLa:function aLa(){var _=this
_.d=null
_.e=""
_.c=_.a=null},
cah:function cah(d,e){this.a=d
this.b=e},
cai:function cai(d){this.a=d},
cak:function cak(d){this.a=d},
cal:function cal(d){this.a=d},
cam:function cam(d){this.a=d},
caj:function caj(d,e){this.a=d
this.b=e},
afy:function afy(d,e,f){this.c=d
this.d=e
this.a=f},
aHF:function aHF(){var _=this
_.e=_.d=!1
_.c=_.a=null},
bYF:function bYF(d,e){this.a=d
this.b=e},
bYD:function bYD(d){this.a=d},
bYE:function bYE(d){this.a=d},
bYB:function bYB(d){this.a=d},
bYG:function bYG(d){this.a=d},
bYC:function bYC(d){this.a=d}},D,W,Ad,X,P,K,Y,Ae,Z,A_,F,E,A0,Af,Ag,Q,Ah,Ai,Aj,Ak,L,M,Al,Am,A1,R,An,Ao,A2,Ap,Aq,Ar,A3,A4,As,At,A5,Au,Av,Aw,Ax,Ay,A6,Az,AA,A7
J=c[1]
A=c[0]
B=c[2]
A8=c[261]
H=c[568]
S=c[515]
N=c[581]
T=c[286]
O=c[377]
U=c[431]
G=c[362]
A9=c[438]
V=c[748]
I=c[750]
Aa=c[522]
Ab=c[674]
Ac=c[332]
C=a.updateHolder(c[9],C)
D=c[740]
W=c[731]
Ad=c[682]
X=c[741]
P=c[747]
K=c[489]
Y=c[601]
Ae=c[746]
Z=c[360]
A_=c[751]
F=c[745]
E=c[483]
A0=c[752]
Af=c[101]
Ag=c[708]
Q=c[737]
Ah=c[490]
Ai=c[753]
Aj=c[458]
Ak=c[754]
L=c[579]
M=c[497]
Al=c[383]
Am=c[384]
A1=c[699]
R=c[743]
An=c[425]
Ao=c[755]
A2=c[290]
Ap=c[439]
Aq=c[756]
Ar=c[429]
A3=c[351]
A4=c[580]
As=c[179]
At=c[749]
A5=c[663]
Au=c[742]
Av=c[757]
Aw=c[529]
Ax=c[368]
Ay=c[744]
A6=c[221]
Az=c[364]
AA=c[236]
A7=c[573]
C.In.prototype={
grj(){var x=this.f
if(!(x.length!==0)){x=this.e
x=x.length===0?"":B.c.gN(x)}return x},
gwb(){var x=this.w
if(!(x.length!==0)){x=this.e
x=x.length>1?x[1]:""}return x},
gaq(){return this.b}}
C.vV.prototype={}
C.a8B.prototype={}
C.uy.prototype={
gaq(){return this.e}}
C.a48.prototype={
gaq(){return this.c}}
C.Fx.prototype={
gaq(){return this.d}}
C.Fy.prototype={}
C.Km.prototype={
K(){return new C.aUe(A.au(y.N))}}
C.aUe.prototype={
gvk(){var x,w=this.d
w=w==null?null:w.a
if(w==null){w=this.a
x=w.e
w=x.length!==0?x:w.c}return w},
a2(){this.a7()
this.I3(!1)},
I3(d){return this.bh5(d)},
bh5(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$I3=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:s.l(new C.d_S(s,d))
u=4
p=s.a
o=p.c
n=p.d
m=p.e
l=p.f
k=p.r
x=7
return A.b(C.TR(p.w,d,k,m,n,l,o),$async$I3)
case 7:j=f
r=j
if(s.c==null){x=1
break}s.l(new C.d_T(s,r))
u=2
x=6
break
case 4:u=3
h=t.pop()
q=A.a2(h)
if(s.c==null){x=1
break}s.l(new C.d_U(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$I3,w)},
bpz(d){var x,w,v=B.b.q(this.x).toLowerCase()
if(v.length===0)return!0
x=!0
if(!B.b.k(d.b.toLowerCase(),v))if(!B.b.k(d.c.toLowerCase(),v)){w=d.d
if(!B.b.k(w.toLowerCase(),v))if(!B.b.k(d.grj().toLowerCase(),v)){x=d.r
x=x.length!==0?x:w
x=B.b.k(x.toLowerCase(),v)}}return x},
gbSs(){var x,w,v,u,t,s=this.d,r=s==null?null:s.b
if(r==null)r=D.PK
s=A.a([],y.a)
for(x=r.length,w=0;w<r.length;r.length===x||(0,A.I)(r),++w){v=r[w]
u=this.w
if(u==="todos"||u==="favoritos"||v.c===u){u=v.d
t=A.a_(u).i("R<1>")
u=A.G(new A.R(u,new C.d0e(this),t),t.i("K.E"))
s.push(new C.vV(v.a,v.b,v.c,u))}}x=y.M
s=A.G(new A.R(s,new C.d0f(),x),x.i("K.E"))
return s},
gbQq(){var x,w,v,u,t,s=A.H(y.N,y.r),r=this.d
r=r==null?null:r.b
if(r==null)r=D.PK
x=r.length
w=0
for(;w<r.length;r.length===x||(0,A.I)(r),++w){v=r[w]
u=v.c
t=s.h(0,u)
if(t==null)t=0
s.m(0,u,t+v.d.length)}return s},
NA(d,e){return this.bbD(d,e)},
bbD(d,e){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$NA=A.h(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:n=$.b1()
m=n.b
m===$&&A.f()
p=m.gaN().e.a
p=(p==null?null:p.r)==null
if(p){s.c.a_(y.q).f.aJ(A.cK(null,null,null,null,null,B.t,null,A.d("Fa\xe7a login para favoritar",null,null,null,null,null,null,null,null,null),null,B.ac,null,null,null,null,null,null,null,null,null,null))
x=1
break}m=m.gaN().e.a
r=(m==null?null:m.r).a
m=e.a
q=A.b9(m,null)
u=4
p=s.y.k(0,m)
n=n.b
x=p?7:9
break
case 7:n=n.a0("jurisprudencia_favoritos").hm(0).aa("user_id",r)
p=q
x=10
return A.b(n.aa("corpus_item_id",p==null?m:p),$async$NA)
case 10:s.l(new C.d_O(s,e))
x=8
break
case 9:n=n.a0("jurisprudencia_favoritos")
m=s.a
p=m.c
m=m.d
m=A.kC(m,0,m.length,B.aV,!1)
x=11
return A.b(n.eC(0,A.a5(["user_id",r,"corpus_item_id",q,"categoria",d.b,"titulo",e.b,"conteudo",e.d,"url_origem",e.z,"slug_local",p,"numero_artigo",B.b.q(A.a7(m,"Art.",""))],y.N,y.X)),$async$NA)
case 11:s.l(new C.d_P(s,e))
n=s.c
if(n!=null)n.a_(y.q).f.aJ(A.cK(null,null,null,null,null,B.t,null,A.d("Adicionado aos favoritos",null,null,null,null,null,null,null,null,null),null,B.ac,null,null,null,null,null,null,null,null,null,null))
case 8:u=2
x=6
break
case 4:u=3
l=t.pop()
n=s.c
if(n!=null)n.a_(y.q).f.aJ(A.cK(null,null,null,null,null,B.t,null,A.d("N\xe3o foi poss\xedvel favoritar agora",null,null,null,null,null,null,null,null,null),null,B.ac,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$NA,w)},
A(d){var x=null,w=A.ac(d,B.Y,y.w).w.a.a>=1024?56:16,v=this.bg3()
return A.by(x,B.M,A.x(A.a([v,A.a0(this.f?D.aQI:A.bo(!0,x,A.a([A.aS(new A.b7(X.o9,this.bz6(),x),x,x,x)],y.p),x,x,new A.O(w,16,w,96),x,x,B.A,!1),1)],y.p),B.j,x,B.d,B.e,0,B.i),x,x,x)},
bg3(){var x,w,v,u,t=this,s=null,r=t.c
r.toString
r=A.ac(r,B.by,y.w).w
x=C.ebJ(t.gvk())
w=t.a.d
w=A.kC(w,0,w.length,B.aV,!1)
v=y.p
w=A.a0(A.x(A.a([D.ep9,A.d(x+", Art. "+B.b.q(A.a7(w,"Art.","")),s,1,B.w,s,s,B.bA,s,s,s)],v),B.j,s,B.ap,B.e,0,B.i),1)
x=t.r
u=x?s:new C.d_Q(t)
return A.t(s,new A.b7(B.hR,A.M(A.a([B.eI,new A.dK(new C.d_R(t),"Voltar",s),w,A.b6(s,s,s,s,x?D.dOB:D.bui,s,s,u,s,s,s,"Atualizar cache",s),B.P],v),B.j,s,B.d,B.e,0,s,s),s),B.h,s,s,D.aJX,s,s,s,s,new A.O(0,r.r.b,0,0),s,s,s)},
bz6(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h="Art.",g="Buscar ac\xf3rd\xe3os sobre este artigo"
if(j.e!=null)return j.bhC()
x=j.d
if(x==null)return B.b9
if(x.d){w=A.r(16)
v=A.ah(E.jy,1)
u=j.gvk()
t=j.a.d
t=A.kC(t,0,t.length,B.aV,!1)
s=y.p
t=A.M(A.a([D.bs8,B.P,A.a0(A.d(u+", Art. "+B.b.q(A.a7(t,h,"")),i,i,i,i,i,U.hJ,i,i,i),1)],s),B.j,i,B.d,B.e,0,i,i)
u=j.gvk()
r=j.a.d
r=A.kC(r,0,r.length,B.aV,!1)
u=j.Ot("STF",g,C.aZb("stf",u,B.b.q(A.a7(r,h,""))),B.bb)
r=j.gvk()
q=j.a.d
q=A.kC(q,0,q.length,B.aV,!1)
return A.t(i,A.x(A.a([t,B.y,D.enM,B.aa,u,B.Z,j.Ot("STJ",g,C.aZb("stj",r,B.b.q(A.a7(q,h,""))),B.am)],s),B.n,i,B.d,B.e,0,B.i),B.h,i,i,new A.u(B.x,i,v,w,i,i,B.k),i,i,i,i,B.an,i,i,i)}p=j.gbSs()
o=j.gbQq()
w=x.c
v=""+w
u=A.bA(i,i,i,i,i,i,i,i,i,Ax.ed,v+" ")
t=y.p
u=A.a([A.M(A.a([D.bu1,B.aS,A.eQ(A.bA(A.a([u,A.bA(i,i,i,i,i,i,i,i,i,B.bN,w===1?"resultado":"resultados")],y.R),i,i,i,i,i,i,i,i,i,i),i,i,i,i,i),B.bH,D.bvx,B.bD,A.d(""+j.y.a,i,i,i,i,i,B.bA,i,i,i)],t),B.j,i,B.d,B.e,0,i,i),B.y],t)
if(o.a!==0||j.y.a!==0){w=A.r(999)
s=A.ah(D.ot,1)
v=A.a([j.aJl("todos","Todos \xb7 "+v)],t)
for(r=new A.bw(o,A.N(o).i("bw<1,2>")).gS(0);r.t();){n=r.d
q=n.a
v.push(j.aJm(q,q+" \xb7 "+n.b,q))}v.push(j.aJl("favoritos","\u2665 "+j.y.a))
B.c.v(u,A.a([A.dE(A.t(i,A.M(v,B.j,i,B.d,B.e,0,i,i),B.h,i,i,new A.u(B.x,i,s,w,i,i,B.k),i,i,i,i,B.f5,i,i,i),i,B.D,i,i,i,i,!1,B.F),B.y],t))}w=A.af(i,i,B.f.j(0.45),i,i,i,i,i,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i)
u.push(A.cT(i,B.r,!1,i,!0,B.t,i,A.cV(),i,i,i,i,i,i,2,A.ed(i,new A.cb(4,A.r(999),D.Bf),i,B.oD,i,i,i,i,!0,new A.cb(4,A.r(999),D.Bf),i,i,i,i,i,B.x,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,w,"Buscar por ementa, processo\u2026",i,i,i,i,i,i,i,i,i,i,!0,!0,!1,i,D.a3t,i,i,i,i,i,i,i,i,i,i,i,i,i),B.D,!0,i,i,!0,i,!1,i,B.aJ,i,i,i,i,i,i,i,i,i,1,i,i,!1,"\u2022",i,new C.d05(j),i,i,i,!1,i,i,!1,i,!0,i,B.an,i,i,i,i,i,i,i,i,i,i,i,B.kM,!0,B.ai,i,B.aR,i,i,i,i))
u.push(B.aK)
if(p.length===0){w=A.ak(B.c0,B.a2.j(0.45),i,i,i,40)
u.push(new A.B(Au.a_H,A.x(A.a([w,B.y,A.d(j.w==="favoritos"?"Nenhum favorito ainda.":"Nenhuma jurisprud\xeancia encontrada para este artigo.",i,i,i,i,i,R.wi,B.I,i,i)],t),B.j,i,B.d,B.e,0,B.i),i))}else for(w=j.bEV(p),v=w.length,s=A.a_(p).i("R<1>"),m=0;m<w.length;w.length===v||(0,A.I)(w),++m){l=w[m]
r=A.a([new A.aV(B.F,B.d,B.e,B.j,i,B.i,i,0,A.a([C.dTg(l),B.ah,D.a1c,B.ah,A.d(""+new A.R(p,new C.d06(l),s).cf(0,0,new C.d07())+" itens",i,i,i,i,i,B.dC,i,i,i)],t),i),B.Z],t)
for(q=B.c.gS(p),k=new A.j9(q,new C.d08(l));k.t();)B.c.v(r,A.a([j.bhA(q.gC(0)),B.N],t))
r.push(B.aa)
B.c.v(u,r)}return A.x(u,B.n,i,B.d,B.e,0,B.i)},
bEV(d){var x=new A.aa(d,new C.d09(),A.a_(d).i("aa<1,c>")).dd(0),w=A.G(x,A.N(x).c)
B.c.b9(w,new C.d0a())
return w},
aJm(d,e,f){var x,w,v,u=null,t=this.w===d,s=f!=null
if(s)x=f==="STF"?B.bb:B.am
else x=B.bV
w=t?x:B.J
v=A.r(999)
if(t)s=s?B.f:B.B
else s=B.a2
return A.cN(u,A.t(B.v,A.d(e,u,u,u,u,u,A.af(u,u,s,u,u,u,u,u,u,u,u,13,u,u,B.a_,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),B.h,u,u,new A.u(w,u,u,v,u,u,B.k),u,36,u,u,B.qB,u,u,u),B.D,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.d0d(this,d),u,u,u,u,u,u,u,u,u,u,!1,B.aL)},
aJl(d,e){return this.aJm(d,e,null)},
bhA(d){var x,w,v,u,t=null,s=d.d,r=new A.aa(s,new C.d_V(),A.a_(s).i("aa<1,c>")).bE(0,new C.d_W()),q=A.kj(r,4,r.$ti.i("K.E")).a3(0," \xb7 ")
r=A.r(16)
x=A.ah(E.jy,1)
w=y.p
v=A.a([A.d(d.b,t,1,B.w,t,t,Ar.px,t,t,t)],w)
if(q.length!==0)B.c.v(v,A.a([B.aD,A.d(q,t,1,B.w,t,t,B.bA,t,t,t)],w))
v=A.a0(A.x(v,B.n,t,B.d,B.e,0,B.i),1)
u=A.r(999)
return A.cN(t,A.t(t,A.M(A.a([v,B.ah,A.t(B.v,A.d(""+s.length,t,t,t,t,t,D.e3R,t,t,t),B.h,t,Ay.Wm,new A.u(B.bV,t,t,u,t,t,B.k),t,24,t,t,F.a0R,t,t,t),B.bD,F.Ed],w),B.j,t,B.d,B.e,0,t,t),B.h,t,t,new A.u(B.x,t,x,r,t,t,B.k),t,t,t,t,B.bf,t,t,t),B.D,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new C.d_X(this,d),t,t,t,t,t,t,t,t,t,t,!1,B.aL)},
Ot(d,e,f,g){var x=null,w=g.j(0.16),v=A.r(12),u=A.ah(g.j(0.45),1),t=y.p
return A.cN(x,A.t(x,A.M(A.a([A.a0(A.x(A.a([A.d(d,x,x,x,x,x,A.af(x,x,g,x,x,x,x,x,x,x,x,16,x,x,B.K,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),A.d(e,x,x,x,x,x,A.af(x,x,g.j(0.85),x,x,x,x,x,x,x,x,12,x,x,x,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],t),B.n,x,B.d,B.e,0,B.i),1),A.ak(H.hf,g,x,x,x,18)],t),B.j,x,B.d,B.e,0,x,x),B.h,x,x,new A.u(w,x,u,v,x,x,B.k),x,x,x,x,B.af,x,x,x),B.D,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.d_Z(f),x,x,x,x,x,x,x,x,x,x,!1,B.aL)},
bhC(){var x,w,v,u,t=this,s=null,r="Art.",q=B.lZ.j(0.45),p=A.r(16),o=A.ah(B.al.j(0.35),1),n=t.gvk(),m=t.a.d
m=A.kC(m,0,m.length,B.aV,!1)
x=y.p
m=A.M(A.a([D.bwX,B.P,A.a0(A.d(n+", Art. "+B.b.q(A.a7(m,r,"")),s,s,s,s,s,U.hJ,s,s,s),1),A.fk(D.bqx,s,Ae.Uv,new C.d_Y(t),s)],x),B.j,s,B.d,B.e,0,s,s)
n=t.gvk()
w=t.a.d
w=A.kC(w,0,w.length,B.aV,!1)
n=t.Ot("STF","Pesquisar ac\xf3rd\xe3os no STF",C.aZb("stf",n,B.b.q(A.a7(w,r,""))),B.bb)
w=t.gvk()
v=t.a.d
v=A.kC(v,0,v.length,B.aV,!1)
w=t.Ot("STJ","Pesquisar ac\xf3rd\xe3os no STJ",C.aZb("stj",w,B.b.q(A.a7(v,r,""))),B.am)
v=t.gvk()
u=t.a.d
u=A.kC(u,0,u.length,B.aV,!1)
return A.t(s,A.x(A.a([m,B.y,D.eg8,B.aa,n,B.Z,w,B.Z,t.Ot("Jusbrasil","Pesquisa unificada em todos os tribunais",C.aZb("jusbrasil",v,B.b.q(A.a7(u,r,""))),B.a2)],x),B.n,s,B.d,B.e,0,B.i),B.h,s,s,new A.u(q,s,o,p,s,s,B.k),s,s,s,s,B.an,s,s,s)},
b8H(d){var x=null,w=this.c
w.toString
A.dk(B.M,x,new C.d_M(this,d),x,w,!0,!0,!0,G.dy,x,x,!1,!1,y.H)},
bhH(d,e,f){var x,w,v,u=this,t=null,s=u.y.k(0,e.a),r=A.r(16),q=A.ah(E.jy,1),p=y.p,o=A.a([],p),n=e.b
if(n.length!==0)o.push(A.d(n,t,t,t,t,t,D.e7t,t,t,t))
n=e.x
if(n.length!==0){x=B.am.j(0.15)
w=A.r(999)
v=A.ah(B.am.j(0.35),1)
o.push(A.t(t,A.d(n.toUpperCase(),t,t,t,t,t,D.dUt,t,t,t),B.h,t,t,new A.u(x,t,v,w,t,t,B.k),t,t,t,t,B.M8,t,t,t))}o=A.a([A.cv(B.aA,o,B.aM,t,6,8)],p)
n=e.c
if(n.length!==0)B.c.v(o,A.a([B.ad,A.d(n,t,t,t,t,t,K.eY,t,t,t)],p))
o=A.a0(A.x(o,B.n,t,B.d,B.e,0,B.i),1)
n=s?"Remover favorito":"Favoritar"
x=s?B.de:B.c8
o=A.a([A.M(A.a([o,A.b6(t,t,t,t,A.ak(x,s?B.ct:B.a2,t,t,t,t),t,t,new C.d00(u,d,e,f),t,t,t,n,t)],p),B.n,t,B.d,B.e,0,t,t)],p)
if(e.gwb().length!==0)B.c.v(o,A.a([B.ak,A.d(e.gwb(),t,t,t,t,t,A.af(t,t,B.f.j(0.85),t,t,t,t,t,t,t,t,14,t,t,t,t,1.55,!0,t,t,t,t,t,t,t,t),t,t,t)],p))
o.push(B.y)
p=A.a([],p)
if(e.grj().length!==0)p.push(A.a0(u.awT("Ver tese",B.c0,B.bV,B.B,new C.d01(u,d,e)),1))
if(e.grj().length!==0){n=e.r
n=(n.length!==0?n:e.d).length!==0}else n=!1
if(n)p.push(B.P)
n=e.r
if((n.length!==0?n:e.d).length!==0)p.push(A.a0(u.awT("Ver ementa",B.bY,D.ot,B.f,new C.d02(u,d,e)),1))
p.push(B.P)
p.push(A.a0(u.awU("Copiar",L.lb,B.J,B.f,new C.d03(u,e),!0),1))
o.push(A.M(p,B.j,t,B.d,B.e,0,t,t))
return A.t(t,A.x(o,B.n,t,B.d,B.e,0,B.i),B.h,t,t,new A.u(B.x,t,q,r,t,t,B.k),t,t,t,t,B.af,t,t,t)},
awU(d,e,f,g,h,i){var x=null,w=A.r(999),v=i?A.ah(D.xi,1):x
return A.cN(x,A.t(B.v,A.M(A.a([A.ak(e,g,x,x,x,16),B.aS,new A.bP(1,B.ao,A.d(d,x,1,B.w,x,x,A.af(x,x,g,x,x,x,x,x,x,x,x,13,x,x,B.a_,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),x)],y.p),B.j,x,B.d,B.H,0,x,x),B.h,x,x,new A.u(f,x,v,w,x,x,B.k),x,44,x,x,x,x,x,x),B.D,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,h,x,x,x,x,x,x,x,x,x,x,!1,B.aL)},
awT(d,e,f,g,h){return this.awU(d,e,f,g,h,!1)},
aEp(d,e,f){var x=null,w=this.c
w.toString
A.dk(B.M,x,new C.d_N(this,d,e,f),x,w,!0,!0,!0,G.dy,x,x,!1,!1,y.H)}}
C.S0.prototype={
K(){return new C.agb()}}
C.agb.prototype={
gQP(){var x=this.a,w=x.e
return(w==="tese"||w==="ambos")&&x.d.grj().length!==0},
gQO(){var x,w=this.a,v=w.e
if(!(v==="ementa"||v==="ambos"))return!1
w=w.d
x=w.r
x=x.length!==0?x:w.d
if(x.length===0)return!1
w=new C.c0Q()
return!J.A(w.$1(x),w.$1(this.a.d.grj()))},
ga1k(){var x=this.a.e
if(x==="tese")x="Tese"
else x=x==="ementa"?"Ementa":"Inteiro teor"
return x},
a_Y(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$a_Y=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:s.l(new C.c0N(s))
u=4
o=$.b1().b
o===$&&A.f()
o=o.ax
o===$&&A.f()
n=y.N
r=A.H(n,n)
J.bm(r,"titulo",s.a.d.b)
J.bm(r,"categoria",s.a.c.b)
J.bm(r,"tribunal",s.a.c.c)
J.bm(r,"numero_processo",s.a.d.c)
J.bm(r,"situacao",s.a.d.x)
if(s.gQP())J.bm(r,"tese",s.a.d.grj())
if(s.gQO()){n=s.a.d
m=n.r
n=m.length!==0?m:n.d
J.bm(r,"ementa",n)}J.bm(r,"descricao",s.a.d.gwb())
J.bm(r,"lei",s.a.f)
J.bm(r,"artigo","Art. "+s.a.r)
x=7
return A.b(o.r2("jurisprudencia-explicar",r).aL(0,B.nd),$async$a_Y)
case 7:q=e
p=C.dzU(q.a)
if(C.vb(J.w(p,"error")).length!==0){r=A.aR(C.vb(J.w(p,"error")))
throw A.y(r)}if(s.c==null){x=1
break}s.l(new C.c0O(s,p))
u=2
x=6
break
case 4:u=3
k=t.pop()
if(s.c==null){x=1
break}s.l(new C.c0P(s))
s.c.a_(y.q).f.aJ(A.cK(null,null,null,null,null,B.t,null,A.d("Falha ao gerar explica\xe7\xe3o",null,null,null,null,null,null,null,null,null),null,B.ac,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$a_Y,w)},
Zb(){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m,l
var $async$Zb=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
p=t.a
o=p.d.b
o=o.length===0?t.ga1k():o+", "+t.ga1k()
s=A.a([new A.X("Lei",p.f+", Art. "+p.r)],y.L)
p=t.a.d.c
if(p.length!==0)J.bi(s,new A.X("Processo",p))
if(t.a.d.gwb().length!==0)J.bi(s,new A.X("Descri\xe7\xe3o",t.a.d.gwb()))
if(t.gQP())J.bi(s,new A.X("Tese",t.a.d.grj()))
if(t.gQO()){p=t.a.d
n=p.r
p=n.length!==0?n:p.d
J.bi(s,new A.X("Ementa",p))}p=t.a.d.z
if(p.length!==0)J.bi(s,new A.X("Fonte",p))
r=C.eOa(s,o)
s=t.a
p=s.f
s=s.r
o=A.V('[\\\\/:*?"<>|]',!0,!1,!1,!1)
s=A.a7("Jurisprud\xeancia - "+p+" - Art. "+s+".pdf",o," ")
p=A.V("\\s+",!0,!1,!1,!1)
q=A.a7(s,p," ")
s=$.ro()
p=A.a([As.RF(r,"application/pdf",q)],y.S)
o=A.a([q],y.s)
n=t.a
x=6
return A.b(s.ht(0,AA.ta(o,p,null,"Jurisprud\xeancia, "+n.f+", Art. "+n.r)),$async$Zb)
case 6:v=1
x=5
break
case 3:v=2
l=u.pop()
s=t.c
if(s!=null)s.a_(y.q).f.aJ(A.cK(null,null,null,null,null,B.t,null,A.d("Falha ao gerar PDF",null,null,null,null,null,null,null,null,null),null,B.ac,null,null,null,null,null,null,null,null,null,null))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$Zb,w)},
A(d){var x,w,v,u,t,s=this,r=null,q=s.a.d,p=A.ac(d,B.Y,y.w).w,o=C.dTg(s.a.c.c),n=A.r(6),m=y.p
n=A.a([o,A.t(r,A.d(s.a.c.b,r,r,r,r,r,A7.t2,r,r,r),B.h,r,r,new A.u(B.x,r,r,n,r,r,B.k),r,r,r,r,M.he,r,r,r)],m)
o=q.x
if(o.length!==0){x=B.am.j(0.15)
w=A.r(999)
v=A.ah(B.am.j(0.35),1)
n.push(A.t(r,A.d(o.toUpperCase(),r,r,r,r,r,D.e1e,r,r,r),B.h,r,r,new A.u(x,r,v,w,r,r,B.k),r,r,r,r,B.M8,r,r,r))}o=A.cv(B.aA,n,B.aM,r,6,6)
n=q.b
o=A.a([o,B.Z,A.d(n.length===0?s.ga1k():n+", "+s.ga1k(),r,r,r,r,r,D.aw5,r,r,r)],m)
if(q.gwb().length!==0)B.c.v(o,A.a([B.ak,A.d(q.gwb(),r,r,r,r,r,A.af(r,r,B.f.j(0.8),r,r,r,r,r,r,r,r,14,r,r,r,r,1.5,!0,r,r,r,r,r,r,r,r),r,r,r)],m))
n=q.c
if(n.length!==0)B.c.v(o,A.a([B.ak,A.d(n,r,r,r,r,r,K.eY,r,r,r)],m))
o=A.M(A.a([A.a0(A.x(o,B.n,r,B.d,B.e,0,B.i),1),A.b6(r,r,r,r,O.e8,r,r,new C.c0S(d),r,r,r,"Fechar",r)],m),B.n,r,B.d,B.e,0,r,r)
n=A.a([],m)
if(s.gQP()){x=s.aIR("Tese")
w=A.r(12)
v=A.ah(E.jy,1)
B.c.v(n,A.a([x,A.t(r,A.d(q.grj(),r,r,r,r,r,A.af(r,r,B.f.j(0.9),r,r,r,r,r,r,r,r,15,r,r,r,r,1.65,!0,r,r,r,r,r,r,r,r),r,r,r),B.h,r,r,new A.u(B.x,r,v,w,r,r,B.k),r,r,r,r,B.af,r,r,r),T.d7],m))}if(s.gQO()){x=s.aIR("Ementa")
w=q.r
w=w.length!==0?w:q.d
B.c.v(n,A.a([x,A.d(w,r,r,r,r,r,A.af(r,r,B.f.j(0.9),r,r,r,r,r,r,r,r,15,r,r,r,r,1.65,!0,r,r,r,r,r,r,r,r),r,r,r),T.d7],m))}if(!s.gQP()&&!s.gQO())n.push(D.dgo)
if(s.e||s.d!=null){x=A.M(A.a([D.brm,B.aS,D.epC,B.ah,A.a0(A.Db(B.al.j(0.35),r,r),1)],m),B.j,r,B.d,B.e,0,r,r)
w=B.al.j(0.06)
v=A.r(12)
u=A.ah(B.al.j(0.35),1)
if(s.e&&s.d==null)t=D.dI9
else{t=s.d
if(t==null)t=""
t=A.d(t,r,r,r,r,r,A.af(r,r,B.f.j(0.9),r,r,r,r,r,r,r,r,14,r,r,r,r,1.6,!0,r,r,r,r,r,r,r,r),r,r,r)}B.c.v(n,A.a([x,B.Z,A.t(r,t,B.h,r,r,new A.u(w,r,u,v,r,r,B.k),r,r,r,r,B.af,r,r,r)],m))}n=A.a0(A.bo(!0,r,n,r,r,D.b5M,r,r,B.A,!1),1)
x=A.a([],m)
if(q.z.length!==0)x.push(s.acE("Abrir no site",H.hf,new C.c0T(q)))
x.push(s.acE("Baixar PDF",Az.qV,s.gbe3()))
x.push(s.auX("Explicar",B.fG,s.e?r:s.gboJ(),B.lZ,B.bs))
x.push(s.acE("Copiar tudo",L.lb,new C.c0U(s,q,d)))
return new A.ab(r,p.a.b*0.9,A.x(A.a([new A.B(D.a0u,o,r),E.oB,n,A.t(r,A.cv(B.aA,x,B.aM,r,8,8),B.h,r,r,D.Wy,r,r,r,r,B.bg,r,r,r)],m),B.j,r,B.d,B.e,0,B.i),r)},
aIR(d){var x=null
return new A.B(A8.bt,A.M(A.a([A.d(d.toUpperCase(),x,x,x,x,x,D.dWf,x,x,x),B.ah,D.a1c],y.p),B.j,x,B.d,B.e,0,x,x),x)},
auX(d,e,f,g,h){var x=null,w=h==null,v=w?B.J:h,u=A.r(10)
w=w?A.ah(D.xi,1):x
return A.cN(x,A.t(B.v,A.M(A.a([A.ak(e,g,x,x,x,16),B.aS,A.d(d,x,x,x,x,x,A.af(x,x,g,x,x,x,x,x,x,x,x,13.5,x,x,B.a_,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],y.p),B.j,x,B.d,B.H,0,x,x),B.h,x,D.aIF,new A.u(v,x,w,u,x,x,B.k),x,44,x,x,B.qB,x,x,x),B.D,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,x,x,x,x,!1,B.aL)},
acE(d,e,f){return this.auX(d,e,f,B.f,null)}}
C.KI.prototype={
K(){return new C.aUu(A.au(y.N))}}
C.aUu.prototype={
a2(){this.a7()
this.nd()},
nd(){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q,p,o,n
var $async$nd=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
t.a.toString
r=$.b1().b
r===$&&A.f()
n=J
x=6
return A.b(C.Gu(r.a0("jurisprudencia_prontas").aD(0,"*").aa("tribunal",t.a.c.toUpperCase()).cb(0,"ramo",!0).cb(0,"assunto",!0).cb(0,"ordem",!0).cb(0,"titulo",!0)),$async$nd)
case 6:r=n.bC(e,C.eMK(),y.k)
r=A.G(r,r.$ti.i("at.E"))
q=r
s=q
if(t.c!=null)t.l(new C.deu(t,s))
v=1
x=5
break
case 3:v=2
o=u.pop()
if(t.c!=null)t.l(new C.dev(t))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$nd,w)},
A(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=A.ac(d,B.Y,y.w).w.a.a>=1024?56:16,m=p.a.c.toUpperCase()==="STF"?D.dzW:D.dAj,l=B.b.q(p.e).toLowerCase(),k=p.d
if(k==null)k=D.cuV
k=J.bO(k,new C.deB(l))
x=A.G(k,k.$ti.i("K.E"))
w=C.eHs(x)
k=p.a.c
v=B.f.j(0.95)
u=A.r(999)
t=y.p
k=C.e8y(A.t(o,A.M(A.a([A.ak(B.cU,B.n0.j(0.7),o,o,o,18),A.a0(A.cT(o,B.r,!1,o,!0,B.t,o,A.cV(),o,o,o,o,o,o,2,A.ed(o,B.lK,o,D.a_M,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.af(o,o,B.n0.j(0.5),o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),"Buscar tema ou ramo",o,o,o,o,o,o,o,o,o,o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.D,!0,o,o,!0,o,!1,o,B.aJ,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,new C.deC(p),o,o,o,!1,o,o,!1,o,!0,o,B.an,o,o,o,o,o,o,o,o,o,o,o,D.dZb,!0,B.ai,o,B.aR,o,o,o,o),1)],t),B.j,o,B.d,B.e,0,o,o),B.h,o,o,new A.u(v,o,o,u,o,o,B.k),o,o,o,o,B.ch,o,o,o),d,"Cole\xe7\xf5es",B.dN,o,!1,m.b,m.a.toUpperCase(),k.toUpperCase())
if(p.d==null)v=D.dfM
else if(w.length===0){v=A.r(16)
u=A.ah(D.xi,1)
v=A.t(o,A.x(A.a([D.eb3,B.ak,A.d("A cole\xe7\xe3o de "+p.a.c.toUpperCase()+" ainda n\xe3o foi importada. Pe\xe7a ao administrador para rodar a importa\xe7\xe3o.",o,o,o,o,o,K.eY,B.I,o,o)],t),B.j,o,B.d,B.e,0,B.i),B.h,o,o,new A.u(o,o,u,v,o,o,B.k),o,o,o,o,B.cd,o,o,o)}else{v=A.a([],t)
for(u=w.length,s=l.length!==0,r=0;r<w.length;w.length===u||(0,A.I)(w),++r){q=w[r]
B.c.v(v,A.a([p.brX(q.a,q.b,s),B.y],t))}v=A.x(v,B.j,o,B.d,B.e,0,B.i)}return A.by(o,B.M,A.bo(!0,o,A.a([k,new A.B(new A.O(n,24,n,0),A.aS(new A.b7(X.o9,v,o),o,o,o),o)],t),o,o,D.M2,o,o,B.A,!1),o,o,o)},
brX(d,e,f){var x,w,v,u=null,t=f||this.f.k(0,d),s=A.r(16),r=A.ah(E.jy,1),q=A.d(d,u,u,u,u,u,P.Ad,u,u,u),p=J.P(e),o=p.gD(e),n=p.gD(e)===1?"":"s",m=y.p
n=A.a0(A.x(A.a([q,B.aD,A.d(""+o+" tema"+n,u,u,u,u,u,V.mH,u,u,u)],m),B.n,u,B.d,B.e,0,B.i),1)
q=A.a([A.cN(u,new A.B(B.fX,A.M(A.a([n,A.ak(t?Al.NA:Am.oL,B.a2,u,u,u,18)],m),B.j,u,B.d,B.e,0,u,u),u),B.D,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.dey(this,d),u,u,u,u,u,u,u,u,u,u,!1,B.aL)],m)
if(t){o=A.a([E.oB],m)
for(x=0;x<p.gD(e);++x){n=A.a([],m)
if(p.h(e,x).d.length!==0){w=p.h(e,x)
v=B.am.j(0.85)
n.push(A.d(w.d.toUpperCase(),u,u,u,u,u,new A.o(!0,v,u,u,u,u,10.5,B.E,u,0.8,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),u,u,u))}n.push(A.d(p.h(e,x).e,u,u,u,u,u,B.I5,u,u,u))
n=A.a([A.cN(u,new A.B(B.eh,new A.aV(B.F,B.d,B.e,B.j,u,B.i,u,0,A.a([new A.aO(1,B.Q,A.x(n,B.n,u,B.d,B.e,0,B.i),u),F.Ed],m),u),u),B.D,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.dez(this,e,x),u,u,u,u,u,u,u,u,u,u,!1,B.aL)],m)
if(x<p.gD(e)-1)n.push(D.b1K)
B.c.v(o,n)}B.c.v(q,o)}return A.t(u,A.x(q,B.j,u,B.d,B.e,0,B.i),B.h,u,u,new A.u(B.x,u,r,s,u,u,B.k),u,u,u,u,u,u,u,u)}}
C.QZ.prototype={
K(){return new C.aUt()}}
C.aUt.prototype={
a2(){var x=this
x.a7()
x.d=x.a.e
x.ZT()},
ZT(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$ZT=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.d!=null){s.e=!1
s.Bu(!1)
x=1
break}u=4
q={}
q.a=null
s.a.toString
p=$.b1().b
p===$&&A.f()
p=p.a0("jurisprudencia_prontas").aD(0,"*")
o=s.a.d
x=7
return A.b(C.Gu(p.aa("slug",A.kC(o,0,o.length,B.aV,!1)).bD(1)),$async$ZT)
case 7:n=e
r=n
if(J.ch(r))q.a=C.e18(J.eK(r))
if(s.c==null){x=1
break}s.l(new C.den(q,s))
if(q.a!=null)s.Bu(!1)
u=2
x=6
break
case 4:u=3
l=t.pop()
if(s.c!=null)s.l(new C.deo(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$ZT,w)},
Bu(d){return this.bhf(d)},
bhf(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$Bu=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=s.d
if(p==null){x=1
break}s.l(new C.dek(s))
u=4
s.a.toString
x=7
return A.b(s.YB(p,d),$async$Bu)
case 7:r=f
if(s.c==null){x=1
break}s.l(new C.del(s,r))
u=2
x=6
break
case 4:u=3
o=t.pop()
if(s.c==null){x=1
break}s.l(new C.dem(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Bu,w)},
YB(d,e){return this.bal(d,e)},
bal(a0,a1){var x=0,w=A.l(y.T),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$YB=A.h(function(a2,a3){if(a2===1)return A.i(a3,w)
for(;;)switch(x){case 0:e=$.b1().b
e===$&&A.f()
e=e.ax
e===$&&A.f()
u=y.N
d=C
x=3
return A.b(e.r2("jurisprudencia-prontas-scrape",A.a5(["pesquisa_id",a0.a,"force",a1],u,y.K)).aL(0,B.nd),$async$YB)
case 3:t=d.dzU(a3.a)
e=A.a([],y.C)
s=y.g.a(t.h(0,"acordaos"))
s=J.aj(s==null?B.d6:s)
r=y.f
q=y.z
while(s.t()){p=s.gC(s)
if(r.b(p)){o=J.cZ(p,u,q)
n=o.h(0,"id")
if(n!=null)B.b.q(J.a3(n))
n=o.h(0,"ordem")
if(typeof n=="number")B.l.a8(n)
else{n=n==null?null:B.b.q(J.a3(n))
A.b9(n==null?"":n,null)}n=o.h(0,"titulo")
n=n==null?null:B.b.q(J.a3(n))
if(n==null)n=""
m=o.h(0,"orgao")
m=m==null?null:B.b.q(J.a3(m))
if(m==null)m=""
l=o.h(0,"relator")
l=l==null?null:B.b.q(J.a3(l))
if(l==null)l=""
k=o.h(0,"data_julgamento")
k=k==null?null:B.b.q(J.a3(k))
if(k==null)k=""
j=o.h(0,"data_publicacao")
if(j!=null)B.b.q(J.a3(j))
j=o.h(0,"ementa")
j=j==null?null:B.b.q(J.a3(j))
if(j==null)j=""
i=o.h(0,"url_inteiro_teor")
i=i==null?null:B.b.q(J.a3(i))
if(i==null)i=""
h=o.h(0,"observacao")
h=h==null?null:B.b.q(J.a3(h))
if(h==null)h=""
g=o.h(0,"url_pdf")
g=g==null?null:B.b.q(J.a3(g))
if(g==null)g=""
f=o.h(0,"ementa_refinada")
f=f==null?null:B.b.q(J.a3(f))
if(f==null)f=""
o=o.h(0,"observacao_refinada")
o=o==null?null:B.b.q(J.a3(o))
e.push(new C.a48(n,m,l,k,j,i,h,g,f,o==null?"":o))}}v=e
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$YB,w)},
A(d){var x,w,v=this,u=null,t=A.ac(d,B.Y,y.w).w.a.a>=1024?56:16,s=v.d,r=v.a.c,q=s==null,p=q?u:s.e
if(p==null)p=""
if(q)x=""
else{x=s.c
w=s.d
x=(x+(w.length!==0?" \xb7 "+w:"")).toUpperCase()}q=q?u:new C.det(v)
return A.by(u,B.M,A.bo(!0,u,A.a([C.e8y(u,d,"Pesquisa Pronta",B.dN,q,v.r,x,p,r.toUpperCase()),new A.B(new A.O(t,24,t,0),A.aS(new A.b7(At.Wq,v.bz7(s),u),u,u,u),u)],y.p),u,u,D.M2,u,u,B.A,!1),u,u,u)},
bz7(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null
if(m.e)return D.dfv
if(d==null){x=A.r(16)
return A.t(l,D.aYU,B.h,l,l,new A.u(l,l,A.ah(D.xi,1),x,l,l,B.k),l,l,l,l,B.cd,l,l,l)}w=m.f
x=d.c
v=d.d
u=y.p
v=A.a([D.bs_,B.aS,A.a0(A.d(x+(v.length!==0?" \xb7 "+v:""),l,l,l,l,l,V.mH,l,l,l),1)],u)
x=w!=null
if(x){t=J.P(w)
s=t.gD(w)
t=t.gD(w)===1?"":"S"
v.push(A.d(""+s+" AC\xd3RD\xc3O"+t,l,l,l,l,l,D.Th,l,l,l))}v=A.a([A.M(v,B.j,l,B.d,B.e,0,l,l),B.aa],u)
if(x)x=m.r&&J.bG(w)
else x=!0
if(x)v.push(new A.B(S.uf,A.M(A.a([D.Sz,B.ah,A.d("Buscando ac\xf3rd\xe3os no "+m.a.c.toUpperCase()+"\u2026",l,l,l,l,l,Y.mG,l,l,l)],u),B.j,l,B.ap,B.e,0,l,l),l))
else if(m.w!=null){x=B.ct.j(0.1)
t=A.r(16)
s=A.ah(B.ct.j(0.4),1)
r=m.w
r.toString
v.push(A.t(l,A.x(A.a([D.emc,B.ad,A.d(r,l,l,l,l,l,B.bA,l,l,l),B.y,m.ax1("Tentar novamente",I.hg,new C.dep(m))],u),B.n,l,B.d,B.e,0,B.i),B.h,l,l,new A.u(x,l,s,t,l,l,B.k),l,l,l,l,B.af,l,l,l))}else{x=J.P(w)
if(x.gae(w)){x=A.r(16)
t=A.ah(D.xi,1)
v.push(A.t(l,A.x(A.a([D.ea3,B.ak,D.eos,B.aa,m.ax1("Abrir no "+m.a.c.toUpperCase(),H.hf,new C.deq(d))],u),B.j,l,B.d,B.e,0,B.i),B.h,l,l,new A.u(l,l,t,x,l,l,B.k),l,l,l,l,B.cd,l,l,l))}else{t=A.r(16)
s=A.ah(D.ot,1)
r=A.a([],u)
for(q=0;q<x.gD(w);++q){p=A.a([A.d(x.h(w,q).c,l,1,B.w,l,l,Z.t1,l,l,l)],u)
if(x.h(w,q).e.length!==0||x.h(w,q).f.length!==0){o=A.a([],u)
if(x.h(w,q).e.length!==0){n=x.h(w,q)
o.push(new A.aV(B.F,B.d,B.H,B.j,l,B.i,l,0,A.a([A.ak(B.ko,B.a2,l,l,l,11),B.bD,A.d(n.e,l,l,l,l,l,F.Ar,l,l,l)],u),l))}if(x.h(w,q).f.length!==0){n=x.h(w,q)
o.push(new A.aV(B.F,B.d,B.H,B.j,l,B.i,l,0,A.a([A.ak(A_.qU,B.a2,l,l,l,11),B.bD,A.d(n.f,l,l,l,l,l,F.Ar,l,l,l)],u),l))}B.c.v(p,A.a([B.ad,new A.pT(B.aA,10,0,B.aM,o,l)],u))}p=A.a([A.cN(l,new A.B(B.hz,new A.aV(B.F,B.d,B.e,B.n,l,B.i,l,0,A.a([new A.aO(1,B.Q,A.x(p,B.n,l,B.d,B.e,0,B.i),l),F.Ed],u),l),l),B.D,!1,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new C.der(m,w,q),l,l,l,l,l,l,l,l,l,l,!1,B.aL)],u)
if(q<x.gD(w)-1)p.push(E.oB)
B.c.v(r,p)}x=A.t(l,A.x(r,B.j,l,B.d,B.e,0,B.i),B.h,l,l,new A.u(B.x,l,s,t,l,l,B.k),l,l,l,l,l,l,l,l)
t=A.r(16)
s=A.ah(D.ot,1)
B.c.v(v,A.a([x,B.y,A.cN(l,A.t(B.v,A.M(A.a([D.bsX,B.P,new A.bP(1,B.ao,A.d("VER TUDO NO PORTAL OFICIAL DO "+m.a.c.toUpperCase(),l,1,B.w,l,l,A0.Tv,l,l,l),l)],u),B.j,l,B.d,B.H,0,l,l),B.h,l,l,new A.u(l,l,s,t,l,l,B.k),l,l,l,l,B.fX,l,l,l),B.D,!1,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new C.des(d),l,l,l,l,l,l,l,l,l,l,!1,B.aL)],u))}}return A.x(v,B.n,l,B.d,B.e,0,B.i)},
ax1(d,e,f){var x=null,w=A.r(999)
return A.cN(x,A.t(x,A.M(A.a([A.ak(e,B.f,x,x,x,13),B.aS,A.d(d.toUpperCase(),x,x,x,x,x,D.e3u,x,x,x)],y.p),B.j,x,B.d,B.H,0,x,x),B.h,x,x,new A.u(B.j1,x,x,w,x,x,B.k),x,x,x,x,B.uj,x,x,x),B.D,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,x,x,x,x,!1,B.aL)},
b8i(d){var x=null,w=this.c
w.toString
A.dk(B.M,x,new C.dej(d),x,w,!0,!0,!0,G.dy,x,x,!1,!1,y.H)}}
C.RZ.prototype={
K(){return new C.ag8()}}
C.ag8.prototype={
gacH(){var x=this.d
return x===$?this.d=this.a.c:x},
OZ(d){return this.bkE(d)},
bkE(d){var x=0,w=A.l(y.H),v,u=this,t,s,r
var $async$OZ=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:t=C.ecZ(u.gacH())
s=A.a_(d)
r=new A.eL(new A.R(d,new C.c08(t),s.i("R<1>")),new C.c09(t),s.i("eL<1,c>")).a3(0,"\n\n---\n\n")
if(r.length===0){u.c.a_(y.q).f.aJ(A.cK(null,null,null,null,null,B.t,null,A.d("Nada dispon\xedvel para copiar",null,null,null,null,null,null,null,null,null),null,B.ac,null,null,null,null,null,null,null,null,null,null))
x=1
break}s=u.c
s.toString
x=3
return A.b(C.apR(s,r),$async$OZ)
case 3:case 1:return A.j(v,w)}})
return A.k($async$OZ,w)},
b8T(){var x,w,v,u,t,s,r=null,q=C.ecZ(this.gacH()),p=y.N,o=y.v,n=A.H(p,o)
for(x=["ementa","tema","tese"],w=x.length,v=0;v<w;++v){u=x[v]
t=q.h(0,u)
n.m(0,u,(t==null?"":t).length!==0)}s=A.a5(["ementa",!1,"tema",!1,"tese",!1],p,o)
p=this.c
p.toString
A.dk(B.M,r,new C.c07(this,n,s),r,p,!0,!0,!0,G.dy,r,r,!1,!1,y.H)},
A(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gacH(),n=o.Q,m=n.length!==0
n=m?n:o.w
x=o.as
x=x.length!==0?x:o.y
w=A.ac(d,B.Y,y.w).w
v=A.d(o.c,p,p,p,p,p,Q.pD,p,p,p)
u=y.p
t=A.a([],u)
s=o.d
if(s.length!==0)t.push(q.ah6(Aj.nm,s))
s=o.e
if(s.length!==0)t.push(q.ah6(B.ko,s))
s=o.f
if(s.length!==0)t.push(q.ah6(A_.qU,s))
v=A.x(A.a([v,B.N,A.cv(B.aA,t,B.aM,p,4,12)],u),B.n,p,B.d,B.e,0,B.i)
t=A.a([],u)
if(n.length!==0)t.push(q.awF("Ementa",n,m?"Refinado por IA":p))
if(x.length!==0)B.c.v(t,A.a([B.aa,q.bem("Observa\xe7\xe3o",x)],u))
m=A.a0(A.bo(!0,p,t,p,p,D.b5I,p,p,B.A,!1),1)
t=o.x
s=A.a0(q.acD("Inteiro teor",B.bY,B.j1,B.f,t.length===0?p:new C.c0a(o)),1)
r=o.z
return new A.ab(p,w.a.b*0.85,A.x(A.a([new A.B(Ai.Mu,v,p),E.oB,m,A.t(p,A.M(A.a([s,B.P,A.a0(q.acD("Baixar PDF",Ak.NU,B.ct,B.f,(r.length!==0?r:t).length===0?p:new C.c0b(o)),1),B.P,A.a0(q.acD("Copiar",L.lb,B.al,B.B,q.gb8S()),1)],u),B.j,p,B.d,B.e,0,p,p),B.h,p,p,D.Wy,p,p,p,p,B.m3,p,p,p)],u),B.j,p,B.d,B.e,0,B.i),p)},
ah6(d,e){var x=null
return A.M(A.a([A.ak(d,B.a2,x,x,x,12),B.bD,A.d(e,x,x,x,x,x,B.dC,x,x,x)],y.p),B.j,x,B.d,B.H,0,x,x)},
awF(d,e,f){var x,w,v=null,u=A.r(16),t=A.ah(E.jy,1),s=y.p,r=A.a([A.d(d.toUpperCase(),v,v,v,v,v,D.Th,v,v,v),B.bH],s)
if(f!=null){x=B.am.j(0.15)
w=A.r(999)
r.push(A.t(v,A.M(A.a([D.bvM,B.bD,A.d(f.toUpperCase(),v,v,v,v,v,D.dYE,v,v,v)],s),B.j,v,B.d,B.H,0,v,v),B.h,v,v,new A.u(x,v,v,w,v,v,B.k),v,v,v,v,M.he,v,v,v))}return A.t(v,A.x(A.a([A.M(r,B.j,v,B.d,B.e,0,v,v),B.N,C.eRP(e)],s),B.n,v,B.d,B.e,0,B.i),B.h,v,v,new A.u(B.x,v,t,u,v,v,B.k),v,v,v,v,B.af,v,v,v)},
bem(d,e){return this.awF(d,e,null)},
acD(d,e,f,g,h){var x=null,w=h==null,v=w?D.Za:f,u=A.r(16),t=A.ak(e,w?B.a2:g,x,x,x,16)
return A.cN(x,A.t(x,A.x(A.a([t,B.ad,A.d(d.toUpperCase(),x,x,x,x,x,A.af(x,x,w?B.a2:g,x,x,x,x,x,x,x,x,10,x,x,B.K,x,x,!0,x,0.8,x,x,x,x,x,x),x,x,x)],y.p),B.j,x,B.d,B.H,0,B.i),B.h,x,x,new A.u(v,x,x,u,x,x,B.k),x,x,x,x,B.m0,x,x,x),B.D,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,h,x,x,x,x,x,x,x,x,x,x,!1,B.aL)}}
C.KX.prototype={
K(){return new C.aUL()}}
C.aUL.prototype={
a2(){this.a7()
this.nd()},
nd(){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q,p,o,n
var $async$nd=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
t.a.toString
r=$.b1().b
r===$&&A.f()
n=J
x=6
return A.b(C.Gu(r.a0("jurisprudencia_teses_edicoes").aD(0,"id, tribunal, edicao, titulo, ramo, data_publicacao, total_teses").aa("tribunal",t.a.c.toUpperCase()).cb(0,"edicao",!1)),$async$nd)
case 6:r=n.bC(e,C.eML(),y.y)
r=A.G(r,r.$ti.i("at.E"))
q=r
s=q
if(t.c!=null)t.l(new C.dpU(t,s))
v=1
x=5
break
case 3:v=2
o=u.pop()
if(t.c!=null)t.l(new C.dpV(t))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$nd,w)},
A(d){var x,w,v,u,t,s,r,q=this,p=null,o=y.w,n=A.ac(d,B.Y,o).w.a.a>=1024,m=n?56:16,l=B.b.q(q.e),k=q.d
if(k==null)k=D.cuS
l=J.bO(k,new C.dpY(l.toLowerCase()))
x=A.G(l,l.$ti.i("K.E"))
l=q.a.c.toUpperCase()==="STJ"?D.a60:D.a94
o=A.ac(d,B.by,o).w
k=y.p
w=A.M(A.a([new A.dK(new C.dpZ(d),"Voltar",p),A.a0(A.x(A.a([A.d("JURISPRUD\xcaNCIA",p,p,p,p,p,A.af(p,p,B.f.j(0.7),p,p,p,p,p,p,p,p,10,p,p,p,p,p,!0,p,2.4,p,p,p,p,p,p),p,p,p),A.d("TESES DO "+q.a.c.toUpperCase(),p,p,p,p,p,D.awo,p,p,p)],k),B.j,p,B.d,B.e,0,B.i),1),Ac.nL],k),B.j,p,B.d,B.e,0,p,p)
v=B.f.j(0.15)
u=A.r(16)
t=A.ah(B.f.j(0.25),1)
s=q.a.c
v=A.t(p,A.ak(s.toUpperCase()==="STJ"?B.c0:B.e6,B.f,p,p,p,32),B.h,p,p,new A.u(v,p,t,u,p,p,B.k),p,64,p,p,p,p,p,64)
u=s.toUpperCase()==="STJ"?"Superior Tribunal de Justi\xe7a, teses consolidadas por edi\xe7\xe3o":"Supremo Tribunal Federal, teses consolidadas por edi\xe7\xe3o"
u=A.d(u,p,p,p,p,p,A.af(p,p,B.f.j(0.85),p,p,p,p,p,p,p,p,14,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),B.I,p,p)
t=B.f.j(0.95)
s=A.r(999)
l=A.t(p,A.x(A.a([new A.B(new A.O(16,o.r.b+12,16,8),w,p),new A.B(D.a0K,A.x(A.a([v,B.L,D.efI,B.ad,u,B.aK,new A.b7(A5.tu,A.t(p,A.M(A.a([A.ak(B.cU,B.B.j(0.6),p,p,p,18),A.a0(A.cT(p,B.r,!1,p,!0,B.t,p,A.cV(),p,p,p,p,p,p,2,A.ed(p,B.lK,p,D.a_M,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,A.af(p,p,B.B.j(0.5),p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),"Buscar edi\xe7\xe3o ou ramo do direito",p,p,p,p,p,p,p,p,p,p,!0,!0,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),B.D,!0,p,p,!0,p,!1,p,B.aJ,p,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,new C.dq_(q),p,p,p,!1,p,p,!1,p,!0,p,B.an,p,p,p,p,p,p,p,p,p,p,p,D.dUu,!0,B.ai,p,B.aR,p,p,p,p),1)],k),B.j,p,B.d,B.e,0,p,p),B.h,p,p,new A.u(t,p,p,s,p,p,B.k),p,p,p,p,B.ch,p,p,p),p)],k),B.j,p,B.d,B.e,0,B.i),p)],k),B.j,p,B.d,B.e,0,B.i),B.h,p,p,new A.u(p,p,p,D.aHj,p,new A.aZ(B.aP,B.b5,B.R,l,B.dv,p),B.k),p,p,p,p,p,p,p,p)
if(q.d==null)o=D.df0
else if(x.length===0)o=D.dfI
else if(n){o=A.a([],k)
for(w=x.length,r=0;r<x.length;x.length===w||(0,A.I)(x),++r)o.push(q.axM(x[r]))
o=A6.ud(4.6,o,2,14,p,p,14,B.d2,!0)}else{o=A.a([],k)
for(w=x.length,r=0;r<x.length;x.length===w||(0,A.I)(x),++r)B.c.v(o,A.a([q.axM(x[r]),B.y],k))
o=A.x(o,B.j,p,B.d,B.e,0,B.i)}return A.by(p,B.M,A.bo(!0,p,A.a([l,new A.B(new A.O(m,24,m,0),A.aS(new A.b7(Ab.Bl,o,p),p,p,p),p)],k),p,p,D.M2,p,p,B.A,!1),p,p,p)},
axM(d){var x,w,v=null,u=A.r(16),t=A.ah(E.jy,1),s=this.a.c.toUpperCase()==="STJ"?D.a60:D.a94,r=B.B.j(0.6),q=A.r(4),p=y.p
s=A.t(v,new A.aN(B.V,v,B.a0,B.t,A.a([D.aR9,A.bh(6,A.t(v,A.d("n. "+d.c,v,v,v,v,v,D.e4G,v,v,v),B.h,v,v,new A.u(r,v,v,q,v,v,B.k),v,v,v,v,B.qG,v,v,v),v,v,6,v,v,v)],p),v),B.h,v,v,new A.u(v,v,v,An.tp,v,new A.aZ(B.aP,B.b5,B.R,s,v,v),B.k),v,86,v,v,v,v,v,82)
q=A.d(d.d,v,2,B.w,v,v,D.e03,v,v,v)
r=d.e
r=r.length!==0?r+" \xb7 ":""
x=d.r
w=x===1?"":"s"
return A.cN(v,A.t(v,A.M(A.a([s,A.a0(new A.B(Ao.Md,A.x(A.a([q,B.ad,A.d(r+x+" tese"+w,v,1,B.w,v,v,B.bA,v,v,v)],p),B.n,v,B.ap,B.e,0,B.i),v),1),A.t(v,D.bxr,B.h,v,v,new A.u(B.x,v,A.ah(D.ot,1),v,v,v,B.ag),v,36,v,A9.ud,v,v,v,36)],p),B.j,v,B.d,B.e,0,v,v),B.h,v,v,new A.u(B.x,v,t,u,v,v,B.k),v,v,v,v,v,v,v,v),B.D,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,new C.dpW(this,d),v,v,v,v,v,v,v,v,v,v,!1,B.aL)},
b9_(d){var x=null,w=this.c
w.toString
A.dk(B.M,x,new C.dpT(this,d),x,w,!0,!0,!0,G.dy,x,x,!1,!1,y.H)}}
C.Sl.prototype={
K(){return new C.aLa()}}
C.aLa.prototype={
a2(){this.a7()
this.nd()},
nd(){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q,p,o,n
var $async$nd=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
t.a.toString
r=$.b1().b
r===$&&A.f()
n=J
x=6
return A.b(C.Gu(r.a0("jurisprudencia_teses_itens").aD(0,"id, edicao_id, edicao, numero, tese, julgados").aa("tribunal",t.a.c).aa("edicao",t.a.d.c).cb(0,"numero",!0)),$async$nd)
case 6:r=n.bC(e,C.eMM(),y.W)
r=A.G(r,r.$ti.i("at.E"))
q=r
s=q
if(t.c!=null)t.l(new C.cah(t,s))
v=1
x=5
break
case 3:v=2
o=u.pop()
if(t.c!=null)t.l(new C.cai(t))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$nd,w)},
A(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.a.d,n=B.b.q(q.e),m=q.d
if(m==null)m=D.cuU
n=J.bO(m,new C.cak(n.toLowerCase()))
x=A.G(n,n.$ti.i("K.E"))
n=A.ac(d,B.Y,y.w).w
m=A.b6(p,p,p,p,O.e8,p,p,new C.cal(d),p,p,p,"Fechar",p)
w=o.e
w=w.length!==0?" \xb7 "+w.toUpperCase():""
v=y.p
w=A.a0(A.x(A.a([A.d("EDI\xc7\xc3O N. "+o.c+w,p,1,B.w,p,p,D.e50,p,p,p),A.d(o.d,p,1,B.w,p,p,Q.pD,p,p,p)],v),B.n,p,B.d,B.e,0,B.i),1)
u=q.a.e.j(0.15)
t=A.r(999)
s=A.ah(q.a.e.j(0.4),1)
t=A.M(A.a([m,w,A.t(p,A.d(""+o.r+" teses",p,p,p,p,p,A.af(p,p,q.a.e,p,p,p,p,p,p,p,p,11,p,p,B.K,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),B.h,p,p,new A.u(u,p,s,t,p,p,B.k),p,p,p,p,B.fD,p,p,p)],v),B.j,p,B.d,B.e,0,p,p)
s=A.af(p,p,B.f.j(0.45),p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p)
s=A.x(A.a([t,B.y,A.cT(p,B.r,!1,p,!0,B.t,p,A.cV(),p,p,p,p,p,p,2,A.ed(p,new A.cb(4,A.r(999),D.Bf),p,B.m0,p,p,p,p,!0,new A.cb(4,A.r(999),D.Bf),p,p,p,p,p,B.x,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,s,"Buscar nesta edi\xe7\xe3o\u2026",p,p,p,p,p,p,p,p,p,p,!0,!0,!1,p,D.a3t,p,p,p,p,p,p,p,p,p,p,p,p,p),B.D,!0,p,p,!0,p,!1,p,B.aJ,p,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,new C.cam(q),p,p,p,!1,p,p,!1,p,!0,p,B.an,p,p,p,p,p,p,p,p,p,p,p,B.kM,!0,B.ai,p,B.aR,p,p,p,p)],v),B.j,p,B.d,B.e,0,B.i)
if(q.d==null)m=D.Xw
else if(x.length===0)m=D.aQt
else{m=A.a([],v)
for(w=x.length,r=0;r<x.length;x.length===w||(0,A.I)(x),++r)B.c.v(m,A.a([new C.afy(x[r],q.a.e,p),B.N],v))
m=A.bo(!0,p,m,p,p,D.b3M,p,p,B.A,!1)}return new A.ab(p,n.a.b*0.92,A.x(A.a([new A.B(Aq.a09,s,p),E.oB,A.a0(m,1)],v),B.j,p,B.d,B.e,0,B.i),p)}}
C.afy.prototype={
K(){return new C.aHF()}}
C.aHF.prototype={
A(d){var x,w,v,u,t=this,s=null,r=t.a,q=r.c,p=A.r(12),o=A.ah(E.jy,1)
r=A.d(B.b.aM(B.m.n(q.c),2,"0"),s,s,s,s,s,A.af(s,s,r.d,s,s,s,s,s,s,s,s,11,s,s,B.K,s,s,!0,s,s,s,s,s,s,s,s),s,s,s)
x=A.a0(A.d(q.d,s,s,s,s,s,D.dUr,s,s,s),1)
w=t.e
v=w?A4.dn:L.lb
u=y.p
v=A.a([A.M(A.a([new A.B(Ap.iv,r,s),B.ah,x,B.aS,A.cN(s,A.t(s,A.ak(v,w?B.am:B.f,s,s,s,14),B.h,s,s,D.aKc,s,32,s,s,s,s,s,32),B.D,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new C.bYF(t,q),s,s,s,s,s,s,s,s,s,s,!1,B.aL)],u),B.n,s,B.d,B.e,0,s,s)],u)
r=q.e
if(r.length!==0){x=t.d?"Ocultar julgados":"Ver julgados"
x=A.a([B.N,A.cN(s,A.d(x.toUpperCase(),s,s,s,s,s,D.dXg,s,s,s),B.D,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new C.bYG(t),s,s,s,s,s,s,s,s,s,s,!1,B.aL)],u)
if(t.d)B.c.v(x,A.a([B.N,E.oB,B.N,A.d(r,s,s,s,s,s,Ag.axb,s,s,s)],u))
B.c.v(v,x)}return A.t(s,A.x(v,B.n,s,B.d,B.e,0,B.i),B.h,s,s,new A.u(B.x,s,o,p,s,s,B.k),s,s,s,s,B.bg,s,s,s)}}
var z=a.updateTypes(["C(vV)","a9<~>()","L<uy>()","C(In)","p(p,vV)","c(vV)","c(In)","S0(D)","C(uy)","QZ(D)","RZ(D)","~()","C(Fx)","Sl(D)","C(Fy)","uy(U<c,@>)","Fx(U<c,@>)","Fy(U<c,@>)"])
C.bkh.prototype={
$1(d){return d.length!==0},
$S:1}
C.dJw.prototype={
$1(d){return d.length!==0},
$S:1}
C.dJx.prototype={
$1(d){var x=A.V("^[A-Z0-9]{2,6}$",!0,!1,!1,!1)
return x.b.test(d)},
$S:1}
C.dJy.prototype={
$1(d){return A.h5(d.toLowerCase(),A.V("(^|\\s|-)([a-z\xe0-\xff])",!0,!1,!1,!1),new C.dJz(),null)},
$S:7}
C.dJz.prototype={
$1(d){return A.n(d.dA(1))+d.dA(2).toUpperCase()},
$S:15}
C.dCf.prototype={
$0(){return A.a([],y.B)},
$S:z+2}
C.dLF.prototype={
$1(d){var x=d.dA(1)
x.toString
return x},
$S:15}
C.dK9.prototype={
$1(d){var x=A.a7(d,"\\","\\\\")
x=A.a7(x,"(","\\(")
return A.a7(x,")","\\)")},
$S:7}
C.dKa.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=A.a([],y.s)
for(x=d.split("\n"),w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){for(u=B.b.dB(x[v],A.V("\\s+",!0,!1,!1,!1)),t=u.length,s="",r=0;r<u.length;u.length===t||(0,A.I)(u),++r){q=u[r]
if(q.length===0)continue
if(s.length===0)s=q
else{p=s+" "+q
if(p.length<=e)s=p
else{o.push(s)
s=q}}}o.push(s)}return o},
$S:466}
C.d_S.prototype={
$0(){var x=this.a
if(this.b)x.r=!0
else x.f=!0
x.e=null},
$S:0}
C.d_T.prototype={
$0(){var x,w=this.a,v=this.b
w.d=v
x=A.cm(v.e,y.N)
w.y=x
w.r=w.f=!1},
$S:0}
C.d_U.prototype={
$0(){var x=this.a
x.e=this.b
x.r=x.f=!1},
$S:0}
C.d0e.prototype={
$1(d){var x=this.a
if(x.bpz(d))x=x.w!=="favoritos"||x.y.k(0,d.a)
else x=!1
return x},
$S:z+3}
C.d0f.prototype={
$1(d){return d.d.length!==0},
$S:z+0}
C.d_O.prototype={
$0(){return this.a.y.H(0,this.b.a)},
$S:0}
C.d_P.prototype={
$0(){return this.a.y.E(0,this.b.a)},
$S:0}
C.d_R.prototype={
$0(){var x=this.a.c
x.toString
return A.dv(x)},
$S:0}
C.d_Q.prototype={
$0(){return this.a.I3(!0)},
$S:0}
C.d05.prototype={
$1(d){var x=this.a
return x.l(new C.d04(x,d))},
$S:2}
C.d04.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.d06.prototype={
$1(d){return d.c===this.a},
$S:z+0}
C.d07.prototype={
$2(d,e){return d+e.d.length},
$S:z+4}
C.d08.prototype={
$1(d){return d.c===this.a},
$S:z+0}
C.d09.prototype={
$1(d){return d.c},
$S:z+5}
C.d0a.prototype={
$2(d,e){var x=new C.d0b()
return J.qa(x.$1(d),x.$1(e))},
$S:66}
C.d0b.prototype={
$1(d){var x
if(d==="STF")x=0
else x=d==="STJ"?1:2
return x},
$S:89}
C.d0d.prototype={
$0(){var x=this.a
return x.l(new C.d0c(x,this.b))},
$S:0}
C.d0c.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.d_V.prototype={
$1(d){return B.b.q(d.b)},
$S:z+6}
C.d_W.prototype={
$1(d){return d.length!==0},
$S:1}
C.d_X.prototype={
$0(){return this.a.b8H(this.b)},
$S:0}
C.d_Z.prototype={
$0(){return C.Ma(this.a)},
$S:0}
C.d_Y.prototype={
$0(){return this.a.I3(!0)},
$S:0}
C.d_M.prototype={
$1(d){return new A.jP(new C.d_L(this.a,this.b),null)},
$S:69}
C.d_L.prototype={
$2(d,e){var x,w=null,v=A.ac(d,B.Y,y.w).w,u=this.b,t=C.dTg(u.c),s=A.r(6),r=u.d,q=r.length,p=q===1?"item":"itens",o=y.p
s=A.M(A.a([A.a0(A.x(A.a([A.M(A.a([t,B.aS,A.t(w,A.d(""+q+" "+p,w,w,w,w,w,A7.t2,w,w,w),B.h,w,w,new A.u(B.x,w,w,s,w,w,B.k),w,w,w,w,M.he,w,w,w)],o),B.j,w,B.d,B.e,0,w,w),B.Z,A.d(u.b,w,w,w,w,w,D.aw5,w,w,w)],o),B.n,w,B.d,B.e,0,B.i),1),A.b6(w,w,w,w,O.e8,w,w,new C.d_J(d),w,w,w,"Fechar",w)],o),B.n,w,B.d,B.e,0,w,w)
p=A.a([],o)
for(t=r.length,q=this.a,x=0;x<r.length;r.length===t||(0,A.I)(r),++x)B.c.v(p,A.a([q.bhH(u,r[x],new C.d_K(e)),B.y],o))
return new A.ab(w,v.a.b*0.9,A.x(A.a([new A.B(D.a0u,s,w),E.oB,A.a0(A.bo(!0,w,p,w,w,D.b4B,w,w,B.A,!1),1)],o),B.j,w,B.d,B.e,0,B.i),w)},
$S:591}
C.d_J.prototype={
$0(){A.ad(this.a,!1).aG(null)
return null},
$S:0}
C.d_K.prototype={
$0(){return this.a.$1(new C.d_I())},
$S:0}
C.d_I.prototype={
$0(){},
$S:0}
C.d00.prototype={
$0(){var x=0,w=A.l(y.H),v=this
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:x=2
return A.b(v.a.NA(v.b,v.c),$async$$0)
case 2:v.d.$0()
return A.j(null,w)}})
return A.k($async$$0,w)},
$S:3}
C.d01.prototype={
$0(){return this.a.aEp(this.b,this.c,"tese")},
$S:0}
C.d02.prototype={
$0(){return this.a.aEp(this.b,this.c,"ementa")},
$S:0}
C.d03.prototype={
$0(){var x,w,v,u=this.b,t=A.a([u.b,u.x,u.c,u.gwb()],y.s)
if(u.grj().length!==0)t.push("TESE:\n"+u.grj())
x=u.r
w=x.length!==0
if((w?x:u.d).length!==0)t.push("EMENTA:\n"+(w?x:u.d))
v=new A.R(t,new C.d0_(),y.U).a3(0,"\n\n")
u=this.a.c
u.toString
C.apR(u,v)},
$S:0}
C.d0_.prototype={
$1(d){return d.length!==0},
$S:1}
C.d_N.prototype={
$1(d){var x=this,w=x.a,v=C.ebJ(w.gvk())
w=w.a.d
w=A.kC(w,0,w.length,B.aV,!1)
return new C.S0(x.b,x.c,x.d,v,B.b.q(A.a7(w,"Art.","")),null)},
$S:z+7}
C.c0Q.prototype={
$1(d){var x=A.V("\\s+",!0,!1,!1,!1)
return B.b.q(A.a7(d,x," ")).toLowerCase()},
$S:7}
C.c0N.prototype={
$0(){var x=this.a
x.e=!0
x.d=null},
$S:0}
C.c0O.prototype={
$0(){var x="explicacao",w=this.a,v=this.b
w.d=C.vb(v.h(0,x)).length===0?"Sem explica\xe7\xe3o dispon\xedvel.":C.vb(v.h(0,x))
w.e=!1},
$S:0}
C.c0P.prototype={
$0(){return this.a.e=!1},
$S:0}
C.c0S.prototype={
$0(){A.ad(this.a,!1).aG(null)
return null},
$S:0}
C.c0T.prototype={
$0(){return C.Ma(this.a.z)},
$S:0}
C.c0U.prototype={
$0(){var x=this.b,w=A.a([x.b,x.x,x.c,x.gwb()],y.s),v=this.a
if(v.gQP())w.push("TESE:\n"+x.grj())
if(v.gQO()){v=x.r
w.push("EMENTA:\n"+(v.length!==0?v:x.d))}C.apR(this.c,new A.R(w,new C.c0R(),y.U).a3(0,"\n\n"))},
$S:0}
C.c0R.prototype={
$1(d){return d.length!==0},
$S:1}
C.dAg.prototype={
$0(){return A.dv(this.a)},
$S:0}
C.deu.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.dev.prototype={
$0(){return this.a.d=A.a([],y.B)},
$S:0}
C.deB.prototype={
$1(d){var x=this.a
return x.length===0||B.b.k(d.e.toLowerCase(),x)||B.b.k(d.c.toLowerCase(),x)||B.b.k(d.d.toLowerCase(),x)},
$S:z+8}
C.deC.prototype={
$1(d){var x=this.a
return x.l(new C.deA(x,d))},
$S:2}
C.deA.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.dey.prototype={
$0(){var x=this.a
return x.l(new C.dex(x,this.b))},
$S:0}
C.dex.prototype={
$0(){var x=this.a.f,w=this.b
if(x.k(0,w))x.H(0,w)
else x.E(0,w)},
$S:0}
C.dez.prototype={
$0(){var x=this.a,w=x.c
w.toString
x=A.bk(new C.dew(x,this.b,this.c),null,y.z)
return A.ad(w,!1).ai(x)},
$S:0}
C.dew.prototype={
$1(d){var x=this.a,w=x.a.c,v=this.b,u=this.c,t=J.P(v),s=t.h(v,u)
u=t.h(v,u)
x.a.toString
return new C.QZ(w.toUpperCase(),s.f,u,null,null,null)},
$S:z+9}
C.den.prototype={
$0(){var x=this.b
x.d=this.a.a
x.e=!1},
$S:0}
C.deo.prototype={
$0(){return this.a.e=!1},
$S:0}
C.dek.prototype={
$0(){var x=this.a
x.r=!0
x.w=null},
$S:0}
C.del.prototype={
$0(){var x=this.a
x.f=this.b
x.r=!1},
$S:0}
C.dem.prototype={
$0(){var x=this.a
x.w="Falha ao carregar ac\xf3rd\xe3os"
x.f=A.a([],y.C)
x.r=!1},
$S:0}
C.det.prototype={
$0(){return this.a.Bu(!0)},
$S:0}
C.dep.prototype={
$0(){return this.a.Bu(!0)},
$S:0}
C.deq.prototype={
$0(){return C.Ma(this.a.r)},
$S:0}
C.der.prototype={
$0(){return this.a.b8i(J.w(this.b,this.c))},
$S:0}
C.des.prototype={
$0(){return C.Ma(this.a.r)},
$S:0}
C.dej.prototype={
$1(d){return new C.RZ(this.a,null)},
$S:z+10}
C.c08.prototype={
$1(d){var x=this.a.h(0,d)
return(x==null?"":x).length!==0},
$S:1}
C.c09.prototype={
$1(d){return A.n(D.cYs.h(0,d))+"\n\n"+A.n(this.a.h(0,d))},
$S:7}
C.c07.prototype={
$1(d){return new A.jP(new C.c06(this.a,this.b,this.c),null)},
$S:69}
C.c06.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=y.p,i=A.a([],j)
for(x=this.b,w=A.N(x).i("bn<2>"),v=this.a,u=0;u<4;++u){t={}
s=D.clB[u]
t.a=null
r=t.a=s.a
q=r==="all"
if(q)p=new A.bn(x,w).aP(0,new C.c_X())
else{p=x.h(0,r)
p.toString}t=p?new C.c_Y(t,v,d,x):k
p=new A.ap(16,16)
o=new A.as(D.ot,1,B.C,-1)
if(q)q=new A.bn(x,w).aP(0,new C.c_Z())
else{q=x.h(0,r)
q.toString}q=q?B.f:B.a2.j(0.45)
i.push(A.cN(k,A.t(B.v,A.d(s.b,k,k,k,k,k,new A.o(!0,q,k,k,k,k,10.5,B.K,k,0.6,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),B.I,k,k),B.h,k,k,new A.u(B.x,k,new A.br(o,o,o,o),new A.aC(p,p,p,p),k,k,B.k),k,k,k,k,B.fj,k,k,k),B.D,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,t,k,k,k,k,k,k,k,k,k,k,!1,B.aL))}i=A.a([D.aBm,B.ad,D.aBh,B.L,A6.ud(3.4,i,2,8,k,k,8,B.d2,!0),B.L,D.aBg,B.N],j)
for(w=["ementa","tema","tese"],t=w.length,s=this.c,u=0;u<t;++u){n=w[u]
q=x.h(0,n)
q.toString
q=q?new C.c0_(e,s,n):k
p=new A.ap(16,16)
o=new A.as(D.ot,1,B.C,-1)
m=s.h(0,n)
l=x.h(0,n)
l.toString
m=Af.dNZ(B.am,k,k,l?new C.c00(e,s,n):k,k,!1,m,k)
l=x.h(0,n)
l.toString
l=l?B.f:B.a2.j(0.45)
m=A.a([m,A.d(n.toUpperCase(),k,k,k,k,k,new A.o(!0,l,k,k,k,k,11,B.K,k,0.8,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k)],j)
l=x.h(0,n)
l.toString
if(!l)B.c.v(m,A.a([B.bH,D.emR],j))
B.c.v(i,A.a([A.cN(k,A.t(k,new A.aV(B.F,B.d,B.e,B.j,k,B.i,k,0,m,k),B.h,k,k,new A.u(B.x,k,new A.br(o,o,o,o),new A.aC(p,p,p,p),k,k,B.k),k,k,k,k,Aa.m2,k,k,k),B.D,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,q,k,k,k,k,k,k,k,k,k,k,!1,B.aL),B.ak],j))}i.push(B.N)
w=A.N(s).i("bn<2>")
x=new A.bn(s,w).aP(0,new C.c01())?new C.c02(v,d,s,x):k
v=new A.bn(s,w).aP(0,new C.c03())?B.j1:D.Za
t=A.r(16)
q=A.ak(A4.dn,new A.bn(s,w).aP(0,new C.c04())?B.f:B.a2,k,k,k,16)
i.push(A.cN(k,A.t(B.v,A.M(A.a([q,B.P,A.d("COPIAR SELE\xc7\xc3O",k,k,k,k,k,A.af(k,k,new A.bn(s,w).aP(0,new C.c05())?B.f:B.a2,k,k,k,k,k,k,k,k,12,k,k,B.K,k,k,!0,k,0.8,k,k,k,k,k,k),k,k,k)],j),B.j,k,B.d,B.H,0,k,k),B.h,k,k,new A.u(v,k,k,t,k,k,B.k),k,48,k,k,k,k,k,k),B.D,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,x,k,k,k,k,k,k,k,k,k,k,!1,B.aL))
return new A.B(D.b5N,A.x(i,B.j,k,B.d,B.H,0,B.i),k)},
$S:583}
C.c_X.prototype={
$1(d){return d},
$S:71}
C.c_Y.prototype={
$0(){var x,w,v,u,t,s,r,q=this
A.ad(q.c,!1).aG(null)
x=q.a.a
w=y.s
if(x==="all"){x=A.a([],w)
for(w=["ementa","tema","tese"],v=w.length,u=q.d,t=0;t<v;++t){s=w[t]
r=u.h(0,s)
r.toString
if(r)x.push(s)}}else x=A.a([x],w)
q.b.OZ(x)},
$S:0}
C.c_Z.prototype={
$1(d){return d},
$S:71}
C.c0_.prototype={
$0(){return this.a.$1(new C.c_W(this.b,this.c))},
$S:0}
C.c_W.prototype={
$0(){var x=this.a,w=this.b,v=x.h(0,w)
v.toString
v=!v
x.m(0,w,v)
return v},
$S:0}
C.c00.prototype={
$1(d){return this.a.$1(new C.c_V(d,this.b,this.c))},
$S:417}
C.c_V.prototype={
$0(){var x=this.a===!0
this.b.m(0,this.c,x)
return x},
$S:0}
C.c01.prototype={
$1(d){return d},
$S:71}
C.c02.prototype={
$0(){var x,w,v,u,t,s,r,q,p=this
A.ad(p.b,!1).aG(null)
x=A.a([],y.s)
for(w=["ementa","tema","tese"],v=w.length,u=p.c,t=p.d,s=0;s<v;++s){r=w[s]
q=u.h(0,r)
q.toString
if(q){q=t.h(0,r)
q.toString}else q=!1
if(q)x.push(r)}p.a.OZ(x)},
$S:0}
C.c03.prototype={
$1(d){return d},
$S:71}
C.c04.prototype={
$1(d){return d},
$S:71}
C.c05.prototype={
$1(d){return d},
$S:71}
C.c0a.prototype={
$0(){return C.Ma(this.a.x)},
$S:0}
C.c0b.prototype={
$0(){var x=this.a,w=x.z
return C.Ma(w.length!==0?w:x.x)},
$S:0}
C.dpU.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.dpV.prototype={
$0(){return this.a.d=A.a([],y.t)},
$S:0}
C.dpY.prototype={
$1(d){var x=this.a
return x.length===0||B.b.k(d.d.toLowerCase(),x)||B.b.k(d.e.toLowerCase(),x)||B.b.k(""+d.c,x)},
$S:z+12}
C.dpZ.prototype={
$0(){return A.dv(this.a)},
$S:0}
C.dq_.prototype={
$1(d){var x=this.a
return x.l(new C.dpX(x,d))},
$S:2}
C.dpX.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.dpW.prototype={
$0(){return this.a.b9_(this.b)},
$S:0}
C.dpT.prototype={
$1(d){var x=this.a.a.c,w=x.toUpperCase()==="STJ"?B.cx:B.iX
return new C.Sl(x.toUpperCase(),this.b,w,null,null)},
$S:z+13}
C.cah.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cai.prototype={
$0(){return this.a.d=A.a([],y.h)},
$S:0}
C.cak.prototype={
$1(d){var x=this.a
return x.length===0||B.b.k(d.d.toLowerCase(),x)||B.b.k(d.e.toLowerCase(),x)},
$S:z+14}
C.cal.prototype={
$0(){A.ad(this.a,!1).aG(null)
return null},
$S:0}
C.cam.prototype={
$1(d){var x=this.a
return x.l(new C.caj(x,d))},
$S:2}
C.caj.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.bYF.prototype={
$0(){var x=0,w=A.l(y.H),v,u=this,t
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:t=u.b
x=3
return A.b(A.nH(new A.mv(""+t.c+". "+t.d)),$async$$0)
case 3:t=u.a
if(t.c==null){x=1
break}t.l(new C.bYD(t))
A.fT(B.qy,new C.bYE(t),y.H)
case 1:return A.j(v,w)}})
return A.k($async$$0,w)},
$S:3}
C.bYD.prototype={
$0(){return this.a.e=!0},
$S:0}
C.bYE.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new C.bYB(x))},
$S:12}
C.bYB.prototype={
$0(){return this.a.e=!1},
$S:0}
C.bYG.prototype={
$0(){var x=this.a
return x.l(new C.bYC(x))},
$S:0}
C.bYC.prototype={
$0(){var x=this.a
return x.d=!x.d},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u
x(C,"eMK","erC",15)
x(C,"eML","ewd",16)
x(C,"eMM","ewe",17)
var v
w(v=C.agb.prototype,"gboJ","a_Y",1)
w(v,"gbe3","Zb",1)
w(C.ag8.prototype,"gb8S","b8T",11)})();(function inheritance(){var x=a.inheritMany
x(A.Q,[C.In,C.vV,C.a8B,C.uy,C.a48,C.Fx,C.Fy])
x(A.bV,[C.bkh,C.dJw,C.dJx,C.dJy,C.dJz,C.dLF,C.dK9,C.d0e,C.d0f,C.d05,C.d06,C.d08,C.d09,C.d0b,C.d_V,C.d_W,C.d_M,C.d0_,C.d_N,C.c0Q,C.c0R,C.deB,C.deC,C.dew,C.dej,C.c08,C.c09,C.c07,C.c_X,C.c_Z,C.c00,C.c01,C.c03,C.c04,C.c05,C.dpY,C.dq_,C.dpT,C.cak,C.cam])
x(A.ci,[C.dCf,C.d_S,C.d_T,C.d_U,C.d_O,C.d_P,C.d_R,C.d_Q,C.d04,C.d0d,C.d0c,C.d_X,C.d_Z,C.d_Y,C.d_J,C.d_K,C.d_I,C.d00,C.d01,C.d02,C.d03,C.c0N,C.c0O,C.c0P,C.c0S,C.c0T,C.c0U,C.dAg,C.deu,C.dev,C.deA,C.dey,C.dex,C.dez,C.den,C.deo,C.dek,C.del,C.dem,C.det,C.dep,C.deq,C.der,C.des,C.c_Y,C.c0_,C.c_W,C.c_V,C.c02,C.c0a,C.c0b,C.dpU,C.dpV,C.dpZ,C.dpX,C.dpW,C.cah,C.cai,C.cal,C.caj,C.bYF,C.bYD,C.bYE,C.bYB,C.bYG,C.bYC])
x(A.cI,[C.dKa,C.d07,C.d0a,C.d_L,C.c06])
x(A.Y,[C.Km,C.S0,C.KI,C.QZ,C.RZ,C.KX,C.Sl,C.afy])
x(A.a6,[C.aUe,C.agb,C.aUu,C.aUt,C.ag8,C.aUL,C.aLa,C.aHF])})()
A.bE(b.typeUniverse,JSON.parse('{"S0":{"Y":[],"m":[]},"QZ":{"Y":[],"m":[]},"RZ":{"Y":[],"m":[]},"Sl":{"Y":[],"m":[]},"afy":{"Y":[],"m":[]},"Km":{"Y":[],"m":[]},"aUe":{"a6":["Km"]},"agb":{"a6":["S0"]},"KI":{"Y":[],"m":[]},"aUu":{"a6":["KI"]},"aUt":{"a6":["QZ"]},"ag8":{"a6":["RZ"]},"KX":{"Y":[],"m":[]},"aUL":{"a6":["KX"]},"aLa":{"a6":["Sl"]},"aHF":{"a6":["afy"]}}'))
var y=(function rtii(){var x=A.J
return{C:x("q<a48>"),O:x("q<E>"),R:x("q<fU>"),a:x("q<vV>"),G:x("q<In>"),E:x("q<L<+(c,p)>>"),Y:x("q<U<c,@>>"),B:x("q<uy>"),D:x("q<+(c,L<uy>)>"),L:x("q<+(c,c)>"),m:x("q<+(c,p)>"),s:x("q<c>"),t:x("q<Fx>"),h:x("q<Fy>"),n:x("q<bq>"),p:x("q<m>"),S:x("q<pU>"),_:x("q<p>"),Z:x("a8B"),T:x("L<a48>"),I:x("L<U<c,@>>"),Q:x("L<uy>"),j:x("L<@>"),f:x("U<@,@>"),w:x("d4"),K:x("Q"),k:x("uy"),F:x("pG"),N:x("c"),y:x("Fx"),W:x("Fy"),M:x("R<vV>"),U:x("R<c>"),q:x("fl"),v:x("C"),z:x("@"),r:x("p"),g:x("L<@>?"),X:x("Q?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Th=new A.o(!0,B.am,null,null,null,null,10,B.K,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ehA=new A.F("OU SELECIONE O QUE QUISER",null,D.Th,null,null,null,null,null,null,null,null)
D.aBg=new A.bZ(B.ab,null,null,D.ehA,null)
D.eaZ=new A.F("Escolha uma op\xe7\xe3o r\xe1pida ou marque as partes que deseja copiar.",null,B.bA,null,null,null,null,null,null,null,null)
D.aBh=new A.bZ(B.ab,null,null,D.eaZ,null)
D.ef7=new A.F("Copiar ac\xf3rd\xe3o",null,Q.pD,null,null,null,null,null,null,null,null)
D.aBm=new A.bZ(B.ab,null,null,D.ef7,null)
D.aHj=new A.aC(B.aC,B.aC,A1.Ry,A1.Ry)
D.ot=new A.E(1,0.16470588235294117,0.16470588235294117,0.1803921568627451,B.p)
D.Bf=new A.as(D.ot,1,B.C,-1)
D.aIF=new A.aD(120,1/0,0,1/0)
D.aTb=new A.E(1,0.054901960784313725,0.47843137254901963,0.3333333333333333,B.p)
D.aU3=new A.E(1,0.043137254901960784,0.3607843137254902,0.25098039215686274,B.p)
D.c0y=x([D.aTb,D.aU3,W.YC],y.O)
D.bZB=new A.aZ(B.aP,B.b5,B.R,D.c0y,B.dv,null)
D.aJd=new A.u(null,null,null,B.eM,null,D.bZB,B.k)
D.W1=new A.as(E.jy,1,B.C,-1)
D.aI2=new A.br(D.W1,B.z,B.z,B.z)
D.Wy=new A.u(null,null,D.aI2,null,null,null,B.k)
D.aI0=new A.br(B.z,B.z,D.W1,B.z)
D.aJX=new A.u(B.M,null,D.aI0,null,null,null,B.k)
D.aKc=new A.u(B.x,null,null,null,null,null,B.ag)
D.XE=new A.hK(2.2,null,null,null,null,B.am,null,null,null,null)
D.Xw=new A.cU(B.v,null,null,D.XE,null)
D.eiN=new A.F("Nenhuma tese encontrada.",null,R.wi,null,null,null,null,null,null,null,null)
D.aQt=new A.cU(B.v,null,null,D.eiN,null)
D.aRC=new A.hK(2.4,null,null,null,null,B.am,null,null,null,null)
D.dPl=new A.ab(22,22,D.aRC,null)
D.epg=new A.F("Consultando Corpus927\u2026",null,B.bN,null,null,null,null,null,null,null,null)
D.cqm=x([D.dPl,B.ah,D.epg],y.p)
D.dIY=new A.aV(B.F,B.d,B.H,B.j,null,B.i,null,0,D.cqm,null)
D.aQI=new A.cU(B.v,null,null,D.dIY,null)
D.bv9=new A.a4(W.NQ,32,B.f,null,null,null)
D.aR9=new A.cU(B.v,null,null,D.bv9,null)
D.xi=new A.E(1,0.2,0.2,0.2196078431372549,B.p)
D.Za=new A.E(1,0.10196078431372549,0.10196078431372549,0.10980392156862745,B.p)
D.ecs=new A.F("Tema n\xe3o encontrado",null,P.Ad,null,null,null,null,null,null,null,null)
D.ecA=new A.F("Talvez o link esteja quebrado ou a colet\xe2nea tenha sido reimportada.",null,K.eY,B.I,null,null,null,null,null,null,null)
D.cmU=x([D.ecs,B.ak,D.ecA],y.p)
D.aYU=new A.eb(B.A,B.d,B.e,B.j,null,B.i,null,0,D.cmU,null)
D.aWZ=new A.E(1,0.13333333333333333,0.13333333333333333,0.14901960784313725,B.p)
D.b1K=new A.hL(1,null,null,null,D.aWZ,null)
D.M2=new A.O(0,0,0,96)
D.a_M=new A.O(10,14,10,14)
D.b3M=new A.O(12,12,12,40)
D.b4B=new A.O(16,14,16,40)
D.a0u=new A.O(20,16,12,14)
D.b5I=new A.O(20,16,20,20)
D.b5M=new A.O(20,20,20,24)
D.b5N=new A.O(20,20,20,32)
D.a0K=new A.O(24,8,24,32)
D.b1J=new A.hL(null,null,null,null,E.jy,null)
D.a1c=new A.aO(1,B.Q,D.b1J,null)
D.bqx=new A.a4(I.hg,14,null,null,null,null)
D.brm=new A.a4(B.fG,16,B.al,null,null,null)
D.bs_=new A.a4(B.c0,14,B.am,null,null,null)
D.bs8=new A.a4(B.c0,20,B.am,null,null,null)
D.bsX=new A.a4(H.hf,14,B.a2,null,null,null)
D.a3t=new A.a4(B.cU,18,B.a2,null,null,null)
D.bu1=new A.a4(B.c0,16,B.am,null,null,null)
D.bui=new A.a4(I.hg,null,B.f,null,null,null)
D.bvx=new A.a4(B.c8,14,B.a2,null,null,null)
D.bnZ=new A.ag(61099,"MaterialIcons",!1)
D.bvM=new A.a4(D.bnZ,10,A2.bE,null,null,null)
D.bwX=new A.a4(B.c0,20,B.al,null,null,null)
D.bx3=new A.a4(I.hg,18,B.f,null,null,null)
D.bxr=new A.a4(B.bX,18,B.f,null,null,null)
D.aSj=new A.E(1,0.1803921568627451,0.06274509803921569,0.396078431372549,B.p)
D.a60=x([B.cx,B.KN,D.aSj],y.O)
D.a94=x([B.iX,B.Yw,B.YN],y.O)
D.dzn=new A.X("ementa","S\xd3 A EMENTA")
D.duR=new A.X("tema","S\xd3 O TEMA")
D.dwl=new A.X("tese","S\xd3 A TESE")
D.dzS=new A.X("all","OS TR\xcaS (EMENTA + TEMA + TESE)")
D.clB=x([D.dzn,D.duR,D.dwl,D.dzS],y.L)
D.PK=x([],y.a)
D.cuV=x([],y.B)
D.cuS=x([],y.t)
D.cuU=x([],y.h)
D.cuF=x([],y.m)
D.d8J={ementa:0,tema:1,tese:2}
D.cYs=new A.a1(D.d8J,["EMENTA","TEMA","TESE"],A.J("a1<c,c>"))
D.df0=new A.B(N.oF,D.Xw,null)
D.dfc=new A.B(B.bg,B.og,null)
D.Sz=new A.ab(20,20,D.XE,null)
D.eo_=new A.F("Carregando tema\u2026",null,B.bN,null,null,null,null,null,null,null,null)
D.c08=x([D.Sz,B.ah,D.eo_],y.p)
D.dIb=new A.aV(B.F,B.ap,B.e,B.j,null,B.i,null,0,D.c08,null)
D.dfv=new A.B(N.oF,D.dIb,null)
D.ec0=new A.F("Nenhuma edi\xe7\xe3o publicada ainda.",null,R.wi,B.I,null,null,null,null,null,null,null)
D.dfI=new A.B(A0.a_F,D.ec0,null)
D.enr=new A.F("Carregando colet\xe2neas\u2026",null,B.bN,null,null,null,null,null,null,null,null)
D.cyw=x([D.Sz,B.ah,D.enr],y.p)
D.dIi=new A.aV(B.F,B.ap,B.e,B.j,null,B.i,null,0,D.cyw,null)
D.dfM=new A.B(N.oF,D.dIi,null)
D.eaf=new A.F("Sem conte\xfado detalhado dispon\xedvel.",null,B.bN,B.I,null,null,null,null,null,null,null)
D.dgo=new A.B(S.uf,D.eaf,null)
D.dua=new A.X("",12)
D.dvx=new A.X("",11)
D.dzW=new A.X("Pesquisas Prontas, STF","Temas organizados pelo Supremo Tribunal Federal")
D.dAj=new A.X("Pesquisas Prontas, STJ","Colet\xe2neas tem\xe1ticas do Superior Tribunal de Justi\xe7a")
D.aRs=new A.hK(2,null,null,null,null,B.al,null,null,null,null)
D.dOy=new A.ab(16,16,D.aRs,null)
D.ebU=new A.F("A IA est\xe1 preparando a explica\xe7\xe3o\u2026",null,Y.mG,null,null,null,null,null,null,null,null)
D.c9P=x([D.dOy,B.ah,D.ebU],y.p)
D.dI9=new A.aV(B.F,B.d,B.e,B.j,null,B.i,null,0,D.c9P,null)
D.d7b={de:0,da:1,do:2,das:3,dos:4,e:5}
D.dLF=new A.c6(D.d7b,6,A.J("c6<c>"))
D.dOm=new A.ab(44,null,null,null)
D.aRF=new A.hK(2.2,null,null,null,null,B.f,null,null,null,null)
D.dOB=new A.ab(20,20,D.aRF,null)
D.dUr=new A.o(!0,B.f,null,null,null,null,13.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dUt=new A.o(!0,A3.fx,null,null,null,null,10.5,B.E,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dUu=new A.o(!0,B.B,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dWf=new A.o(!0,B.a2,null,null,null,null,11,B.K,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dXg=new A.o(!0,B.a2,null,null,null,null,11,B.E,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dYE=new A.o(!0,A2.bE,null,null,null,null,9,B.K,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aVG=new A.E(1,0.00784313725490196,0.17254901960784313,0.13333333333333333,B.p)
D.dZb=new A.o(!0,D.aVG,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e03=new A.o(!0,B.f,null,null,null,null,14,B.K,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aw5=new A.o(!0,B.f,null,null,null,null,21,B.K,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1e=new A.o(!0,A3.fx,null,null,null,null,10.5,B.E,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.awo=new A.o(!0,B.f,null,null,null,null,18,B.K,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3u=new A.o(!0,B.f,null,null,null,null,11,B.K,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3R=new A.o(!0,B.B,null,null,null,null,11,B.K,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e4B=new A.o(!0,B.ct,null,null,null,null,null,B.K,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e4G=new A.o(!0,B.f,null,null,null,null,9,B.K,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e50=new A.o(!0,B.a2,null,null,null,null,10,B.E,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7t=new A.o(!0,B.f,null,null,null,null,16.5,B.E,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ea3=new A.F("Nenhum ac\xf3rd\xe3o extra\xeddo",null,Z.t1,null,null,null,null,null,null,null,null)
D.eb3=new A.F("Nenhum tema dispon\xedvel ainda",null,P.Ad,null,null,null,null,null,null,null,null)
D.e_L=new A.o(!0,B.f,null,null,null,null,24,B.K,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.efI=new A.F("JURISPRUD\xcaNCIA EM TESES",null,D.e_L,B.I,null,null,null,null,null,null,null)
D.eg8=new A.F("O portal oficial do Corpus927 (ENFAM/STJ) est\xe1 temporariamente inst\xe1vel ou fora do ar. Consulte as decis\xf5es e ac\xf3rd\xe3os para este artigo diretamente nos tribunais:",null,F.TO,null,null,null,null,null,null,null,null)
D.e_A=new A.o(!0,B.f_,null,null,null,null,13,B.K,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.emc=new A.F("Erro ao carregar ac\xf3rd\xe3os",null,D.e_A,null,null,null,null,null,null,null,null)
D.emR=new A.F("indispon\xedvel",null,Ah.py,null,null,null,null,null,null,null,null)
D.enM=new A.F("A jurisprud\xeancia da Constitui\xe7\xe3o Federal (e de algumas leis) n\xe3o \xe9 indexada pelo Corpus927. Consulte diretamente os portais oficiais do STF e STJ para este artigo:",null,F.TO,null,null,null,null,null,null,null,null)
D.eos=new A.F("Voc\xea ainda pode consultar diretamente no portal oficial.",null,B.bA,B.I,null,null,null,null,null,null,null)
D.ep9=new A.F("Jurisprud\xeancia",null,Aw.wp,null,null,null,null,null,null,null,null)
D.dYF=new A.o(!0,B.bs,null,null,null,null,11,B.K,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.epC=new A.F("EXPLICA\xc7\xc3O DA IA",null,D.dYF,null,null,null,null,null,null,null,null)})()};
(a=>{a["qPuxJBA2moV7QDasonocO1M0Gso="]=a.current})($__dart_deferred_initializers__);