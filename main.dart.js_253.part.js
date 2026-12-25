((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,H,S,O,A5,A6,P,Q,G,T,I,A7,A8,A9,C={
jV(d){var x=d==null?null:B.b.q(J.a3(d))
return x==null?"":x},
aYo(d){var x
if(typeof d=="number")x=B.l.a8(d)
else{x=A.b7(C.jV(d),null)
if(x==null)x=0}return x},
eqA(d){var x,w,v,u,t=C.jV(d.h(0,"id")),s=C.jV(d.h(0,"titulo")),r=C.jV(d.h(0,"numero_processo")),q=C.jV(d.h(0,"conteudo")),p=A.a([],y.s),o=y.g.a(d.h(0,"teses"))
o=J.aj(o==null?B.da:o)
while(o.t()){x=o.gC(o)
w=x==null?null:B.b.q(J.a3(x))
p.push(w==null?"":w)}o=y.U
p=A.G(new A.R(p,new C.bkk(),o),o.i("J.E"))
o=C.jV(d.h(0,"tese"))
w=C.jV(d.h(0,"ementa"))
v=C.jV(d.h(0,"descricao"))
u=C.jV(d.h(0,"situacao"))
C.jV(d.h(0,"data_publicacao"))
return new C.Is(t,s,r,q,p,o,w,v,u,C.jV(d.h(0,"url_origem")))},
eqz(d){var x,w,v,u,t=C.jV(d.h(0,"codigo")),s=C.jV(d.h(0,"label")),r=C.jV(d.h(0,"tribunal")),q=A.a([],y.G),p=y.g.a(d.h(0,"itens"))
p=J.aj(p==null?B.da:p)
x=y.f
w=y.N
v=y.z
while(p.t()){u=p.gC(p)
if(x.b(u))q.push(C.eqA(J.cY(u,w,v)))}return new C.vT(t,s,r,q)},
esQ(d){return C.e2s(d)},
e2s(d){var x,w,v,u,t,s=J.P(d),r=C.jV(s.h(d,"id"))
C.jV(s.h(d,"tribunal"))
x=C.jV(s.h(d,"ramo"))
w=C.jV(s.h(d,"assunto"))
v=C.jV(s.h(d,"titulo"))
u=C.jV(s.h(d,"slug"))
t=C.jV(s.h(d,"query_url"))
C.aYo(s.h(d,"ordem"))
return new C.ux(r,x,w,v,u,t)},
exp(d){var x,w,v,u=J.P(d)
C.jV(u.h(d,"id"))
C.jV(u.h(d,"tribunal"))
x=C.aYo(u.h(d,"edicao"))
w=C.jV(u.h(d,"titulo"))
v=C.jV(u.h(d,"ramo"))
C.jV(u.h(d,"data_publicacao"))
return new C.FB(x,w,v,C.aYo(u.h(d,"total_teses")))},
exq(d){var x=J.P(d)
C.jV(x.h(d,"id"))
C.aYo(x.h(d,"edicao"))
return new C.FC(C.aYo(x.h(d,"numero")),C.jV(x.h(d,"tese")),C.jV(x.h(d,"julgados")))},
ecX(d){var x,w,v,u,t,s,r,q
if(d.length===0)return""
if(!B.b.k(d,"_")){x=A.T("[a-z\xe0\xe1\xe2\xe3\xe9\xea\xed\xf3\xf4\xf5\xfa\xe7]",!0,!1,!1,!1)
x=x.b.test(d)}else x=!1
if(x)return d
x=y.s
w=y.U
v=A.G(new A.R(A.a(d.split("_"),x),new C.dKH(),w),w.i("J.E"))
if(v.length===0)return d
u=new C.dKI()
t=new C.dKJ()
s=A.a([],x)
for(r=0;r<v.length;++r){q=v[r]
if(u.$1(q)&&r===0)s.push(q)
else if(D.dLq.k(0,q.toLowerCase()))s.push(q.toLowerCase())
else s.push(t.$1(q))}if(u.$1(B.c.gN(s))&&s.length>1)return B.c.gN(s)+", "+A.c3(s,1,null,y.N).a3(0," ")
return B.c.a3(s," ")},
aZ8(d,e,f){var x=A.hH(1,B.b.q('"art. '+f+'" '+e),B.aU,!0)
switch(d){case"stf":return"https://jurisprudencia.stf.jus.br/pages/search?base=acordaos&sinonimo=true&plural=true&page=1&pageSize=10&queryString="+x+"&sort=_score&sortBy=desc"
case"stj":return"https://scon.stj.jus.br/SCON/pesquisar.jsp?b=ACOR&livre="+x
default:return"https://www.jusbrasil.com.br/jurisprudencia/busca?q="+x}},
eII(d){var x,w,v,u,t,s,r,q=A.H(y.N,y.Q)
for(x=d.length,w=0;w<d.length;d.length===x||(0,A.I)(d),++w){v=d[w]
J.be(q.bm(0,v.c,new C.dDq()),v)}x=q.$ti.i("bs<1>")
u=A.G(new A.bs(q,x),x.i("J.E"))
B.c.ew(u)
x=A.a([],y.D)
for(t=u.length,w=0;w<u.length;u.length===t||(0,A.I)(u),++w){s=u[w]
r=q.h(0,s)
r.toString
x.push(new A.X(s,r))}return x},
eek(d){return B.b.q(A.h2(d,A.T("\\*\\*([^*]+)\\*\\*",!0,!1,!1,!1),new C.dMQ(),null))},
eed(d){var x,w,v,u,t,s,r,q=d.Q
q=q.length!==0?q:d.w
x=B.b.q(q)
q=y.N
w=A.a5(["ementa","","tema","","tese",""],q,q)
if(x.length===0)return w
for(q=A.T("\\*\\*(Ementa|Tema|Tese)\\*\\*\\s*([\\s\\S]*?)(?=\\n\\s*\\*\\*(?:Ementa|Tema|Tese)\\*\\*|$)",!1,!1,!1,!1).iu(0,x),q=new A.o4(q.a,q.b,q.c),v=y.F,u=!1;q.t();u=!0){t=q.d
s=(t==null?v.a(t):t).b
r=s[1].toLowerCase()
s=s[2]
s.toString
w.m(0,r,C.eek(s))}if(!u)w.m(0,"ementa",C.eek(x))
return w},
eT7(d){var x,w,v,u,t=null,s=B.b.dl(d,A.T("(\\*\\*[^*]+\\*\\*)",!0,!1,!1,!1)),r=A.a([],y.n)
for(x=s.length,w=0;w<s.length;s.length===x||(0,A.I)(s),++w){v=s[w]
if(B.b.O(v,"**")&&B.b.cK(v,"**")&&v.length>4){u=B.b.Z(v,2,v.length-2)
r.push(new A.bm(u,t,t,B.a3,t,t,t,t,t,t,D.e5M))}else if(v.length!==0)r.push(new A.bm(v,t,t,B.a3,t,t,t,t,t,t,t))}return A.eG(A.bz(r,t,t,t,t,t,t,t,t,t,t),t,t,t,A.af(t,t,B.f.j(0.9),t,t,t,t,t,t,t,t,12.5,t,t,t,t,1.6,!0,t,t,t,t,t,t,t,t),t)},
ePu(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=new C.dLk(),k=new C.dLl(),j=A.a([new A.X(e,16),D.dtF],y.m)
for(x=d.length,w=0;w<d.length;d.length===x||(0,A.I)(d),++w){v=d[w]
u=B.b.q(v.b)
if(u.length===0)continue
j.push(new A.X(v.a.toUpperCase(),11))
for(v=k.$2(u,92),u=v.length,t=0;t<v.length;v.length===u||(0,A.I)(v),++t)j.push(new A.X(v[t],11))
j.push(D.dv1)}s=A.a([],y.E)
for(r=0;x=j.length,r<x;r=q){q=r+46
s.push(B.c.dV(j,r,q>x?x:q))}if(s.length===0)s.push(D.ctW)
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
p.push("<< /Length "+B.fv.bF(n).length+" >>\nstream\n"+n+"\nendstream")}m=A.a([],y._)
for(r=0,x="%PDF-1.4\n";r<p.length;r=q){m.push(B.fv.bF(x.charCodeAt(0)==0?x:x).length)
q=r+1
x+=""+q+" 0 obj\n"+p[r]+"\nendobj\n"}v=B.fv.bF(x.charCodeAt(0)==0?x:x)
u=""+(p.length+1)
x+="xref\n0 "+u+"\n0000000000 65535 f \n"
for(o=m.length,w=0;w<o;++w)x+=B.b.aN(B.m.n(m[w]),10,"0")+" 00000 n \n"
x+="trailer\n<< /Size "+u+" /Root 1 0 R >>\nstartxref\n"+v.length+"\n%%EOF"
return new Uint8Array(A.jb(B.fv.bF(x.charCodeAt(0)==0?x:x)))},
Is:function Is(d,e,f,g,h,i,j,k,l,m){var _=this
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
bkk:function bkk(){},
vT:function vT(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a8A:function a8A(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ux:function ux(d,e,f,g,h,i){var _=this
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
FB:function FB(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.r=g},
FC:function FC(d,e,f){this.c=d
this.d=e
this.e=f},
dKH:function dKH(){},
dKI:function dKI(){},
dKJ:function dKJ(){},
dKK:function dKK(){},
dDq:function dDq(){},
dMQ:function dMQ(){},
dLk:function dLk(){},
dLl:function dLl(){},
vb(d){var x=d==null?null:B.b.q(J.a3(d))
return x==null?"":x},
dU2(d){var x
if(typeof d=="number")x=B.l.a8(d)
else{x=A.b7(C.vb(d),null)
if(x==null)x=0}return x},
Mg(d){var x=0,w=A.l(y.H),v,u
var $async$Mg=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:u=A.jA(d)
if(u==null){x=1
break}x=3
return A.b(A.iX(u,B.eb,null),$async$Mg)
case 3:case 1:return A.j(v,w)}})
return A.k($async$Mg,w)},
apO(d,e){var x=0,w=A.l(y.H)
var $async$apO=A.h(function(f,g){if(f===1)return A.i(g,w)
for(;;)switch(x){case 0:x=2
return A.b(A.nL(new A.mw(e)),$async$apO)
case 2:if(d.e!=null)d.a_(y.q).f.aJ(A.cI(null,null,null,null,null,B.v,null,A.d("Copiado",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
return A.j(null,w)}})
return A.k($async$apO,w)},
Gz(d){var x=0,w=A.l(y.I),v,u,t,s,r,q,p,o
var $async$Gz=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:x=3
return A.b(d.aF(0,B.CT),$async$Gz)
case 3:p=f
o=A.a([],y.Y)
for(u=J.aj(y.j.a(p)),t=y.f,s=y.N,r=y.z;u.t();){q=u.gC(u)
if(t.b(q))o.push(J.cY(q,s,r))}v=o
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$Gz,w)},
dB_(d){var x,w,v,u,t=y.f
if(t.b(d))return J.cY(d,y.N,y.z)
if(typeof d=="string"&&d.length!==0)try{x=B.S.bx(0,d,null)
if(t.b(x)){t=J.cY(x,y.N,y.z)
return t}}catch(u){w=A.a1(u)
v=A.ak(u)}return B.bH},
U_(d,e,f,g,h,i,j){return C.eKa(d,e,f,g,h,i,j)},
eKa(b3,b4,b5,b6,b7,b8,b9){var x=0,w=A.l(y.Z),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2
var $async$U_=A.h(function(c0,c1){if(c0===1){t.push(c1)
x=u}for(;;)switch(x){case 0:a8=A.kE(b7,0,b7.length,B.aU,!1)
a9=B.b.q(A.a6(a8,"Art.",""))
a8=y.N
d=A.dT([b9,b9.toLowerCase()],a8)
a0=b5.length!==0
if(a0)d.E(0,b5)
if(b8.length!==0)d.E(0,b8)
if(a0)d.E(0,"estatuto-"+b5)
if(a0)d.E(0,"lei-"+b5)
if(a0)d.E(0,"codigo-"+b5)
a1=A.G(d,d.$ti.c)
d=$.b_().b
d===$&&A.f()
b2=J
x=3
return A.b(C.Gz(d.a0("jurisprudencia_leis_map").aD(0,"corpus_lei_id, nome_exibicao, ativo").j3("slug_local",a1)),$async$U_)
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
d=$.b_()
a0=d.b
a0===$&&A.f()
x=11
return A.b(C.Gz(a0.a0("vade_mecum_leis").aD(0,"slug, nome, numero_lei, ano_lei").jO("slug.eq."+b9+",tabela_nome.eq."+b9).bB(1)),$async$U_)
case 11:p=c1
if(J.cf(p))q=J.eK(p)
a0=q
if(C.vb(a0==null?null:J.w(a0,"nome")).length!==0){a0=q
a3=C.vb(a0==null?null:J.w(a0,"nome"))}else a3=s
o=a3
a0=q
if(C.vb(a0==null?null:J.w(a0,"numero_lei")).length!==0){a0=q
a4=C.vb(a0==null?null:J.w(a0,"numero_lei"))}else{a0=A.T("\\d[\\d.]*",!0,!1,!1,!1).br(b3)
a4=a0==null?null:a0.b[0]}n=a4
d=d.b.ax
d===$&&A.f()
a0=q
a0=a0==null?null:J.w(a0,"ano_lei")
x=12
return A.b(d.qX("corpus927-descobrir",A.a5(["slug_local",b9,"nome",o,"numero_lei",n,"ano_lei",a0,"apply",!0],a8,y.z)).aF(0,B.lh),$async$U_)
case 12:m=c1
l=C.dB_(m.a)
k=J.w(l,"matched")
if(J.A(J.w(l,"confident"),!0)&&y.f.b(k)){r=C.dU2(J.w(k,"corpus_lei_id"))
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
r=C.dU2(d.h(a2,"corpus_lei_id"))
if(C.vb(d.h(a2,"nome_exibicao")).length!==0)s=C.vb(d.h(a2,"nome_exibicao"))
case 5:j=A.au(a8)
u=14
d=$.b_().b
d===$&&A.f()
x=17
return A.b(C.Gz(d.a0("jurisprudencia_favoritos").aD(0,"corpus_item_id").a9("slug_local",b9).a9("numero_artigo",a9)),$async$U_)
case 17:i=c1
h=A.au(a8)
for(d=J.aj(i);d.t();){g=d.gC(d)
a0=J.w(g,"corpus_item_id")
a0=a0==null?null:B.b.q(J.a3(a0))
if(a0==null)a0=""
J.be(h,a0)}j=h
u=2
x=16
break
case 14:u=13
b1=t.pop()
f=A.a1(b1)
e=A.ak(b1)
x=16
break
case 13:x=2
break
case 16:if(J.A(r,-1)){v=new C.a8A(s,D.PU,0,!0,j)
x=1
break}h=$.b_().b
h===$&&A.f()
h=h.ax
h===$&&A.f()
b2=C
x=18
return A.b(h.qX("corpus927-fetch",A.a5(["corpus_lei_id",r,"numero_artigo",a9,"force",b4],a8,y.K)).aF(0,As.a__),$async$U_)
case 18:l=b2.dB_(c1.a)
if(C.vb(l.h(0,"error")).length!==0)throw A.y(A.aS(C.vb(l.h(0,"error"))))
h=A.a([],y.a)
d=y.g.a(l.h(0,"categorias"))
d=J.aj(d==null?B.da:d)
a0=y.f
a6=y.z
while(d.t()){a7=d.gC(d)
if(a0.b(a7))h.push(C.eqz(J.cY(a7,a8,a6)))}v=new C.a8A(s,h,C.dU2(l.h(0,"total_itens")),!1,j)
x=1
break
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$U_,w)},
dUz(d){var x=null,w=d==="STF"?B.bj:B.aj,v=w.j(0.18),u=A.p(6),t=A.ah(w.j(0.45),1)
return A.r(x,A.d(d,x,x,x,x,x,A.af(x,x,w,x,x,x,x,x,x,x,x,10,x,x,B.Y,x,x,!0,x,1,x,x,x,x,x,x),x,x,x),B.h,x,x,new A.u(v,x,t,u,x,x,B.k),x,x,x,x,B.h5,x,x,x)},
ewz(d,e,f,g,h,i){return new C.Kr(i,g,f,h,e,d,null)},
e9O(d,e,f,g,h,i,j,k,l){var x,w,v,u=null,t=A.ab(e,B.bv,y.w).w,s=y.p,r=A.a([new A.dL(new C.dBm(e),"Voltar",u),A.Z(A.x(A.a([A.d(f.toUpperCase(),u,u,u,u,u,A.af(u,u,B.f.j(0.7),u,u,u,u,u,u,u,u,10,u,u,u,u,u,!0,u,2.4,u,u,u,u,u,u),u,u,u),A.d(l.toUpperCase(),u,u,u,u,u,D.awp,u,u,u)],s),B.j,u,B.d,B.e,0,B.i),1)],s)
if(h!=null){x=i?u:h
w=B.C.j(0.25)
v=i?D.deK:D.bwu
r.push(A.cK(u,A.r(u,v,B.h,u,u,new A.u(w,u,u,u,u,u,B.ad),u,44,u,u,u,u,u,44),B.G,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,u,u,u,u,u,u,u,u,!1,B.aJ))}else r.push(D.dO7)
r=A.M(r,B.j,u,B.d,B.e,0,u,u)
x=B.f.j(0.15)
w=A.p(16)
v=A.ah(B.f.j(0.25),1)
w=A.a([A.r(u,A.al(g,B.f,u,u,u,28),B.h,u,u,new A.u(x,u,v,w,u,u,B.k),u,56,u,u,u,u,u,56),B.z,A.d(k,u,u,u,u,u,A5.fk,B.I,u,u)],s)
if(j.length!==0)B.c.v(w,A.a([B.aa,A.d(j,u,u,u,u,u,A.af(u,u,B.f.j(0.85),u,u,u,u,u,u,u,u,14,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),B.I,u,u)],s))
if(d!=null)B.c.v(w,A.a([B.aI,new A.b2(A1.tB,d,u)],s))
return A.r(u,A.x(A.a([new A.B(new A.O(16,t.r.b+12,16,8),r,u),new A.B(D.a0s,A.x(w,B.j,u,B.d,B.e,0,B.i),u)],s),B.j,u,B.d,B.e,0,B.i),B.h,u,u,D.aIt,u,u,u,u,u,u,u,u)},
ewZ(d){return new C.KO(d,null)},
exi(d){return new C.L2(d,null)},
Kr:function Kr(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aU9:function aU9(d){var _=this
_.e=_.d=null
_.f=!0
_.r=!1
_.w="todos"
_.x=""
_.y=d
_.c=_.a=null},
d08:function d08(d,e){this.a=d
this.b=e},
d09:function d09(d,e){this.a=d
this.b=e},
d0a:function d0a(d,e){this.a=d
this.b=e},
d0v:function d0v(d){this.a=d},
d0w:function d0w(){},
d04:function d04(d,e){this.a=d
this.b=e},
d05:function d05(d,e){this.a=d
this.b=e},
d07:function d07(d){this.a=d},
d06:function d06(d){this.a=d},
d0m:function d0m(d){this.a=d},
d0l:function d0l(d,e){this.a=d
this.b=e},
d0n:function d0n(d){this.a=d},
d0o:function d0o(){},
d0p:function d0p(d){this.a=d},
d0q:function d0q(){},
d0r:function d0r(){},
d0s:function d0s(){},
d0u:function d0u(d,e){this.a=d
this.b=e},
d0t:function d0t(d,e){this.a=d
this.b=e},
d0b:function d0b(){},
d0c:function d0c(){},
d0d:function d0d(d,e){this.a=d
this.b=e},
d0f:function d0f(d){this.a=d},
d0e:function d0e(d){this.a=d},
d02:function d02(d,e){this.a=d
this.b=e},
d01:function d01(d,e){this.a=d
this.b=e},
d0_:function d0_(d){this.a=d},
d00:function d00(d){this.a=d},
d_Z:function d_Z(){},
d0h:function d0h(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d0i:function d0i(d,e,f){this.a=d
this.b=e
this.c=f},
d0j:function d0j(d,e,f){this.a=d
this.b=e
this.c=f},
d0k:function d0k(d,e){this.a=d
this.b=e},
d0g:function d0g(){},
d03:function d03(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
S8:function S8(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
ag9:function ag9(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
c0Y:function c0Y(){},
c0V:function c0V(d){this.a=d},
c0W:function c0W(d,e){this.a=d
this.b=e},
c0X:function c0X(d){this.a=d},
c1_:function c1_(d){this.a=d},
c10:function c10(d){this.a=d},
c11:function c11(d,e,f){this.a=d
this.b=e
this.c=f},
c0Z:function c0Z(){},
dBm:function dBm(d){this.a=d},
KO:function KO(d,e){this.c=d
this.a=e},
aUp:function aUp(d){var _=this
_.d=null
_.e=""
_.f=d
_.c=_.a=null},
dfv:function dfv(d,e){this.a=d
this.b=e},
dfw:function dfw(d){this.a=d},
dfC:function dfC(d){this.a=d},
dfD:function dfD(d){this.a=d},
dfB:function dfB(d,e){this.a=d
this.b=e},
dfz:function dfz(d,e){this.a=d
this.b=e},
dfy:function dfy(d,e){this.a=d
this.b=e},
dfA:function dfA(d,e,f){this.a=d
this.b=e
this.c=f},
dfx:function dfx(d,e,f){this.a=d
this.b=e
this.c=f},
R3:function R3(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aUo:function aUo(){var _=this
_.d=null
_.e=!0
_.f=null
_.r=!1
_.c=_.a=_.w=null},
dfo:function dfo(d,e){this.a=d
this.b=e},
dfp:function dfp(d){this.a=d},
dfl:function dfl(d){this.a=d},
dfm:function dfm(d,e){this.a=d
this.b=e},
dfn:function dfn(d){this.a=d},
dfu:function dfu(d){this.a=d},
dfq:function dfq(d){this.a=d},
dfr:function dfr(d){this.a=d},
dfs:function dfs(d,e,f){this.a=d
this.b=e
this.c=f},
dft:function dft(d){this.a=d},
dfk:function dfk(d){this.a=d},
S6:function S6(d,e){this.c=d
this.a=e},
ag6:function ag6(){this.d=$
this.c=this.a=null},
c0g:function c0g(d){this.a=d},
c0h:function c0h(d){this.a=d},
c0f:function c0f(d,e,f){this.a=d
this.b=e
this.c=f},
c0e:function c0e(d,e,f){this.a=d
this.b=e
this.c=f},
c04:function c04(){},
c05:function c05(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
c06:function c06(){},
c07:function c07(d,e,f){this.a=d
this.b=e
this.c=f},
c03:function c03(d,e){this.a=d
this.b=e},
c08:function c08(d,e,f){this.a=d
this.b=e
this.c=f},
c02:function c02(d,e,f){this.a=d
this.b=e
this.c=f},
c09:function c09(){},
c0a:function c0a(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
c0b:function c0b(){},
c0c:function c0c(){},
c0d:function c0d(){},
c0i:function c0i(d){this.a=d},
c0j:function c0j(d){this.a=d},
L2:function L2(d,e){this.c=d
this.a=e},
aUG:function aUG(){var _=this
_.d=null
_.e=""
_.c=_.a=null},
dqW:function dqW(d,e){this.a=d
this.b=e},
dqX:function dqX(d){this.a=d},
dr_:function dr_(d){this.a=d},
dr0:function dr0(d){this.a=d},
dr1:function dr1(d){this.a=d},
dqZ:function dqZ(d,e){this.a=d
this.b=e},
dqY:function dqY(d,e){this.a=d
this.b=e},
dqV:function dqV(d,e){this.a=d
this.b=e},
St:function St(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aL6:function aL6(){var _=this
_.d=null
_.e=""
_.c=_.a=null},
cau:function cau(d,e){this.a=d
this.b=e},
cav:function cav(d){this.a=d},
cax:function cax(d){this.a=d},
cay:function cay(d){this.a=d},
caz:function caz(d){this.a=d},
caw:function caw(d,e){this.a=d
this.b=e},
afw:function afw(d,e,f){this.c=d
this.d=e
this.a=f},
aHB:function aHB(){var _=this
_.e=_.d=!1
_.c=_.a=null},
bYN:function bYN(d,e){this.a=d
this.b=e},
bYL:function bYL(d){this.a=d},
bYM:function bYM(d){this.a=d},
bYJ:function bYJ(d){this.a=d},
bYO:function bYO(d){this.a=d},
bYK:function bYK(d){this.a=d}},D,U,V,K,W,Aa,X,F,E,R,Ab,Ac,L,Ad,Ae,Af,Ag,M,Ah,Ai,Y,N,Aj,Ak,Al,Am,An,Z,A_,A0,Ao,Ap,Aq,A1,A2,Ar,As,At,Au,A3,Av,Aw,A4
J=c[1]
A=c[0]
B=c[2]
H=c[567]
S=c[515]
O=c[579]
A5=c[366]
A6=c[422]
P=c[364]
Q=c[359]
G=c[349]
T=c[738]
I=c[740]
A7=c[522]
A8=c[666]
A9=c[322]
C=a.updateHolder(c[9],C)
D=c[729]
U=c[721]
V=c[730]
K=c[487]
W=c[599]
Aa=c[737]
X=c[741]
F=c[736]
E=c[467]
R=c[742]
Ab=c[100]
Ac=c[698]
L=c[413]
Ad=c[489]
Ae=c[743]
Af=c[441]
Ag=c[744]
M=c[578]
Ah=c[369]
Ai=c[370]
Y=c[689]
N=c[732]
Aj=c[408]
Ak=c[745]
Al=c[423]
Am=c[746]
An=c[479]
Z=c[278]
A_=c[340]
A0=c[475]
Ao=c[177]
Ap=c[735]
Aq=c[739]
A1=c[653]
A2=c[216]
Ar=c[731]
As=c[747]
At=c[734]
Au=c[733]
A3=c[360]
Av=c[351]
Aw=c[230]
A4=c[572]
C.Is.prototype={
grf(){var x=this.f
if(!(x.length!==0)){x=this.e
x=x.length===0?"":B.c.gN(x)}return x},
gw7(){var x=this.w
if(!(x.length!==0)){x=this.e
x=x.length>1?x[1]:""}return x},
gaq(){return this.b}}
C.vT.prototype={}
C.a8A.prototype={}
C.ux.prototype={
gaq(){return this.e}}
C.a48.prototype={
gaq(){return this.c}}
C.FB.prototype={
gaq(){return this.d}}
C.FC.prototype={}
C.Kr.prototype={
K(){return new C.aU9(A.au(y.N))}}
C.aU9.prototype={
gvg(){var x,w=this.d
w=w==null?null:w.a
if(w==null){w=this.a
x=w.e
w=x.length!==0?x:w.c}return w},
a2(){this.a7()
this.HY(!1)},
HY(d){return this.bhg(d)},
bhg(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$HY=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:s.l(new C.d08(s,d))
u=4
p=s.a
o=p.c
n=p.d
m=p.e
l=p.f
k=p.r
x=7
return A.b(C.U_(p.w,d,k,m,n,l,o),$async$HY)
case 7:j=f
r=j
if(s.c==null){x=1
break}s.l(new C.d09(s,r))
u=2
x=6
break
case 4:u=3
h=t.pop()
q=A.a1(h)
if(s.c==null){x=1
break}s.l(new C.d0a(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$HY,w)},
bpN(d){var x,w,v=B.b.q(this.x).toLowerCase()
if(v.length===0)return!0
x=!0
if(!B.b.k(d.b.toLowerCase(),v))if(!B.b.k(d.c.toLowerCase(),v)){w=d.d
if(!B.b.k(w.toLowerCase(),v))if(!B.b.k(d.grf().toLowerCase(),v)){x=d.r
x=x.length!==0?x:w
x=B.b.k(x.toLowerCase(),v)}}return x},
gbSJ(){var x,w,v,u,t,s=this.d,r=s==null?null:s.b
if(r==null)r=D.PU
s=A.a([],y.a)
for(x=r.length,w=0;w<r.length;r.length===x||(0,A.I)(r),++w){v=r[w]
u=this.w
if(u==="todos"||u==="favoritos"||v.c===u){u=v.d
t=A.a0(u).i("R<1>")
u=A.G(new A.R(u,new C.d0v(this),t),t.i("J.E"))
s.push(new C.vT(v.a,v.b,v.c,u))}}x=y.M
s=A.G(new A.R(s,new C.d0w(),x),x.i("J.E"))
return s},
gbQH(){var x,w,v,u,t,s=A.H(y.N,y.r),r=this.d
r=r==null?null:r.b
if(r==null)r=D.PU
x=r.length
w=0
for(;w<r.length;r.length===x||(0,A.I)(r),++w){v=r[w]
u=v.c
t=s.h(0,u)
if(t==null)t=0
s.m(0,u,t+v.d.length)}return s},
Ns(d,e){return this.bbC(d,e)},
bbC(d,e){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$Ns=A.h(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:n=$.b_()
m=n.b
m===$&&A.f()
p=m.gaM().e.a
p=(p==null?null:p.r)==null
if(p){s.c.a_(y.q).f.aJ(A.cI(null,null,null,null,null,B.v,null,A.d("Fa\xe7a login para favoritar",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
x=1
break}m=m.gaM().e.a
r=(m==null?null:m.r).a
m=e.a
q=A.b7(m,null)
u=4
p=s.y.k(0,m)
n=n.b
x=p?7:9
break
case 7:n=n.a0("jurisprudencia_favoritos").hj(0).a9("user_id",r)
p=q
x=10
return A.b(n.a9("corpus_item_id",p==null?m:p),$async$Ns)
case 10:s.l(new C.d04(s,e))
x=8
break
case 9:n=n.a0("jurisprudencia_favoritos")
m=s.a
p=m.c
m=m.d
m=A.kE(m,0,m.length,B.aU,!1)
x=11
return A.b(n.eu(0,A.a5(["user_id",r,"corpus_item_id",q,"categoria",d.b,"titulo",e.b,"conteudo",e.d,"url_origem",e.z,"slug_local",p,"numero_artigo",B.b.q(A.a6(m,"Art.",""))],y.N,y.X)),$async$Ns)
case 11:s.l(new C.d05(s,e))
n=s.c
if(n!=null)n.a_(y.q).f.aJ(A.cI(null,null,null,null,null,B.v,null,A.d("Adicionado aos favoritos",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
case 8:u=2
x=6
break
case 4:u=3
l=t.pop()
n=s.c
if(n!=null)n.a_(y.q).f.aJ(A.cI(null,null,null,null,null,B.v,null,A.d("N\xe3o foi poss\xedvel favoritar agora",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Ns,w)},
A(d){var x=null,w=A.ab(d,B.T,y.w).w.a.a>=1024?56:16,v=this.bg9()
return A.by(x,B.L,A.x(A.a([v,A.Z(this.f?D.aPW:A.bn(!0,x,A.a([A.aR(new A.b2(V.oh,this.bzl(),x),x,x,x)],y.p),x,x,new A.O(w,16,w,96),x,x,B.B,!1),1)],y.p),B.j,x,B.d,B.e,0,B.i),x,x,x)},
bg9(){var x,w,v,u,t=this,s=null,r=t.c
r.toString
r=A.ab(r,B.bv,y.w).w
x=C.ecX(t.gvg())
w=t.a.d
w=A.kE(w,0,w.length,B.aU,!1)
v=y.p
w=A.Z(A.x(A.a([D.eig,A.d(x+", Art. "+B.b.q(A.a6(w,"Art.","")),s,1,B.x,s,s,B.by,s,s,s)],v),B.j,s,B.am,B.e,0,B.i),1)
x=t.r
u=x?s:new C.d06(t)
return A.r(s,new A.b2(B.i2,A.M(A.a([B.eN,new A.dL(new C.d07(t),"Voltar",s),w,A.b5(s,s,s,s,x?D.dOm:D.btJ,s,s,u,s,s,s,"Atualizar cache",s),B.O],v),B.j,s,B.d,B.e,0,s,s),s),B.h,s,s,D.aJd,s,s,s,s,new A.O(0,r.r.b,0,0),s,s,s)},
bzl(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h="Art.",g="Buscar ac\xf3rd\xe3os sobre este artigo"
if(j.e!=null)return j.bhO()
x=j.d
if(x==null)return B.b5
if(x.d){w=A.p(16)
v=A.ah(E.jH,1)
u=j.gvg()
t=j.a.d
t=A.kE(t,0,t.length,B.aU,!1)
s=y.p
t=A.M(A.a([D.bry,B.O,A.Z(A.d(u+", Art. "+B.b.q(A.a6(t,h,"")),i,i,i,i,i,Q.bT,i,i,i),1)],s),B.j,i,B.d,B.e,0,i,i)
u=j.gvg()
r=j.a.d
r=A.kE(r,0,r.length,B.aU,!1)
u=j.Oj("STF",g,C.aZ8("stf",u,B.b.q(A.a6(r,h,""))),B.bj)
r=j.gvg()
q=j.a.d
q=A.kE(q,0,q.length,B.aU,!1)
return A.r(i,A.x(A.a([t,B.z,D.ema,B.a6,u,B.X,j.Oj("STJ",g,C.aZ8("stj",r,B.b.q(A.a6(q,h,""))),B.aj)],s),B.n,i,B.d,B.e,0,B.i),B.h,i,i,new A.u(B.y,i,v,w,i,i,B.k),i,i,i,i,B.ak,i,i,i)}p=j.gbSJ()
o=j.gbQH()
w=x.c
v=""+w
u=A.bz(i,i,i,i,i,i,i,i,i,Q.bT,v+" ")
t=y.p
u=A.a([A.M(A.a([D.btr,B.aL,A.eG(A.bz(A.a([u,A.bz(i,i,i,i,i,i,i,i,i,B.bM,w===1?"resultado":"resultados")],y.R),i,i,i,i,i,i,i,i,i,i),i,i,i,i,i),B.bF,D.buY,B.bA,A.d(""+j.y.a,i,i,i,i,i,B.by,i,i,i)],t),B.j,i,B.d,B.e,0,i,i),B.z],t)
if(o.a!==0||j.y.a!==0){w=A.p(999)
s=A.ah(D.oD,1)
v=A.a([j.aJh("todos","Todos \xb7 "+v)],t)
for(r=new A.bt(o,A.N(o).i("bt<1,2>")).gS(0);r.t();){n=r.d
q=n.a
v.push(j.aJi(q,q+" \xb7 "+n.b,q))}v.push(j.aJh("favoritos","\u2665 "+j.y.a))
B.c.v(u,A.a([A.dz(A.r(i,A.M(v,B.j,i,B.d,B.e,0,i,i),B.h,i,i,new A.u(B.y,i,s,w,i,i,B.k),i,i,i,i,B.fc,i,i,i),i,B.G,i,i,i,i,!1,B.E),B.z],t))}w=A.af(i,i,B.f.j(0.45),i,i,i,i,i,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i)
u.push(A.cT(i,B.t,!1,i,!0,B.v,i,A.cW(),i,i,i,i,i,i,2,A.eb(i,new A.cb(4,A.p(999),D.Bl),i,B.oN,i,i,i,i,!0,new A.cb(4,A.p(999),D.Bl),i,i,i,i,i,B.y,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,w,"Buscar por ementa, processo\u2026",i,i,i,i,i,i,i,i,i,i,!0,!0,!1,i,D.a3b,i,i,i,i,i,i,i,i,i,i,i,i,i),B.G,!0,i,i,!0,i,!1,i,B.aH,i,i,i,i,i,i,i,i,i,1,i,i,!1,"\u2022",i,new C.d0m(j),i,i,i,!1,i,i,!1,i,!0,i,B.ak,i,i,i,i,i,i,i,i,i,i,i,B.kY,!0,B.ag,i,B.aQ,i,i,i,i))
u.push(B.aI)
if(p.length===0){w=A.al(B.c_,B.a2.j(0.45),i,i,i,40)
u.push(new A.B(Ar.a_p,A.x(A.a([w,B.z,A.d(j.w==="favoritos"?"Nenhum favorito ainda.":"Nenhuma jurisprud\xeancia encontrada para este artigo.",i,i,i,i,i,N.wu,B.I,i,i)],t),B.j,i,B.d,B.e,0,B.i),i))}else for(w=j.bF6(p),v=w.length,s=A.a0(p).i("R<1>"),m=0;m<w.length;w.length===v||(0,A.I)(w),++m){l=w[m]
r=A.a([new A.aU(B.E,B.d,B.e,B.j,i,B.i,i,0,A.a([C.dUz(l),B.ae,D.a0S,B.ae,A.d(""+new A.R(p,new C.d0n(l),s).cf(0,0,new C.d0o())+" itens",i,i,i,i,i,B.dD,i,i,i)],t),i),B.X],t)
for(q=B.c.gS(p),k=new A.j8(q,new C.d0p(l));k.t();)B.c.v(r,A.a([j.bhM(q.gC(0)),B.M],t))
r.push(B.a6)
B.c.v(u,r)}return A.x(u,B.n,i,B.d,B.e,0,B.i)},
bF6(d){var x=new A.aa(d,new C.d0q(),A.a0(d).i("aa<1,c>")).dc(0),w=A.G(x,A.N(x).c)
B.c.b9(w,new C.d0r())
return w},
aJi(d,e,f){var x,w,v,u=null,t=this.w===d,s=f!=null
if(s)x=f==="STF"?B.bj:B.aj
else x=B.bU
w=t?x:B.J
v=A.p(999)
if(t)s=s?B.f:B.C
else s=B.a2
return A.cK(u,A.r(B.w,A.d(e,u,u,u,u,u,A.af(u,u,s,u,u,u,u,u,u,u,u,13,u,u,B.q,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),B.h,u,u,new A.u(w,u,u,v,u,u,B.k),u,36,u,u,B.qH,u,u,u),B.G,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.d0u(this,d),u,u,u,u,u,u,u,u,u,u,!1,B.aJ)},
aJh(d,e){return this.aJi(d,e,null)},
bhM(d){var x,w,v,u,t=null,s=d.d,r=new A.aa(s,new C.d0b(),A.a0(s).i("aa<1,c>")).bE(0,new C.d0c()),q=A.kC(r,4,r.$ti.i("J.E")).a3(0," \xb7 ")
r=A.p(16)
x=A.ah(E.jH,1)
w=y.p
v=A.a([A.d(d.b,t,1,B.x,t,t,L.ef,t,t,t)],w)
if(q.length!==0)B.c.v(v,A.a([B.aD,A.d(q,t,1,B.x,t,t,B.by,t,t,t)],w))
v=A.Z(A.x(v,B.n,t,B.d,B.e,0,B.i),1)
u=A.p(999)
return A.cK(t,A.r(t,A.M(A.a([v,B.ae,A.r(B.w,A.d(""+s.length,t,t,t,t,t,Au.avr,t,t,t),B.h,t,At.We,new A.u(B.bU,t,t,u,t,t,B.k),t,24,t,t,Ap.MN,t,t,t),B.bA,F.Et],w),B.j,t,B.d,B.e,0,t,t),B.h,t,t,new A.u(B.y,t,x,r,t,t,B.k),t,t,t,t,B.bd,t,t,t),B.G,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new C.d0d(this,d),t,t,t,t,t,t,t,t,t,t,!1,B.aJ)},
Oj(d,e,f,g){var x=null,w=g.j(0.16),v=A.p(12),u=A.ah(g.j(0.45),1),t=y.p
return A.cK(x,A.r(x,A.M(A.a([A.Z(A.x(A.a([A.d(d,x,x,x,x,x,A.af(x,x,g,x,x,x,x,x,x,x,x,16,x,x,B.q,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),A.d(e,x,x,x,x,x,A.af(x,x,g.j(0.85),x,x,x,x,x,x,x,x,12,x,x,x,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],t),B.n,x,B.d,B.e,0,B.i),1),A.al(H.hp,g,x,x,x,18)],t),B.j,x,B.d,B.e,0,x,x),B.h,x,x,new A.u(w,x,u,v,x,x,B.k),x,x,x,x,B.ac,x,x,x),B.G,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.d0f(f),x,x,x,x,x,x,x,x,x,x,!1,B.aJ)},
bhO(){var x,w,v,u,t=this,s=null,r="Art.",q=B.m5.j(0.45),p=A.p(16),o=A.ah(B.ai.j(0.35),1),n=t.gvg(),m=t.a.d
m=A.kE(m,0,m.length,B.aU,!1)
x=y.p
m=A.M(A.a([D.bwn,B.O,A.Z(A.d(n+", Art. "+B.b.q(A.a6(m,r,"")),s,s,s,s,s,Q.bT,s,s,s),1),A.fi(D.bpX,s,Aa.Ul,new C.d0e(t),s)],x),B.j,s,B.d,B.e,0,s,s)
n=t.gvg()
w=t.a.d
w=A.kE(w,0,w.length,B.aU,!1)
n=t.Oj("STF","Pesquisar ac\xf3rd\xe3os no STF",C.aZ8("stf",n,B.b.q(A.a6(w,r,""))),B.bj)
w=t.gvg()
v=t.a.d
v=A.kE(v,0,v.length,B.aU,!1)
w=t.Oj("STJ","Pesquisar ac\xf3rd\xe3os no STJ",C.aZ8("stj",w,B.b.q(A.a6(v,r,""))),B.aj)
v=t.gvg()
u=t.a.d
u=A.kE(u,0,u.length,B.aU,!1)
return A.r(s,A.x(A.a([m,B.z,D.een,B.a6,n,B.X,w,B.X,t.Oj("Jusbrasil","Pesquisa unificada em todos os tribunais",C.aZ8("jusbrasil",v,B.b.q(A.a6(u,r,""))),B.a2)],x),B.n,s,B.d,B.e,0,B.i),B.h,s,s,new A.u(q,s,o,p,s,s,B.k),s,s,s,s,B.ak,s,s,s)},
b8E(d){var x=null,w=this.c
w.toString
A.dk(B.L,x,new C.d02(this,d),x,w,!0,!0,!0,G.dA,x,x,!1,!1,y.H)},
bhT(d,e,f){var x,w,v,u=this,t=null,s=u.y.k(0,e.a),r=A.p(16),q=A.ah(E.jH,1),p=y.p,o=A.a([],p),n=e.b
if(n.length!==0)o.push(A.d(n,t,t,t,t,t,N.Ix,t,t,t))
n=e.x
if(n.length!==0){x=B.aj.j(0.15)
w=A.p(999)
v=A.ah(B.aj.j(0.35),1)
o.push(A.r(t,A.d(n.toUpperCase(),t,t,t,t,t,D.dWn,t,t,t),B.h,t,t,new A.u(x,t,v,w,t,t,B.k),t,t,t,t,B.Mk,t,t,t))}o=A.a([A.cs(B.az,o,B.aM,t,6,8)],p)
n=e.c
if(n.length!==0)B.c.v(o,A.a([B.aa,A.d(n,t,t,t,t,t,K.f3,t,t,t)],p))
o=A.Z(A.x(o,B.n,t,B.d,B.e,0,B.i),1)
n=s?"Remover favorito":"Favoritar"
x=s?B.df:B.c7
o=A.a([A.M(A.a([o,A.b5(t,t,t,t,A.al(x,s?B.cu:B.a2,t,t,t,t),t,t,new C.d0h(u,d,e,f),t,t,t,n,t)],p),B.n,t,B.d,B.e,0,t,t)],p)
if(e.gw7().length!==0)B.c.v(o,A.a([B.ah,A.d(e.gw7(),t,t,t,t,t,A.af(t,t,B.f.j(0.85),t,t,t,t,t,t,t,t,14,t,t,t,t,1.55,!0,t,t,t,t,t,t,t,t),t,t,t)],p))
o.push(B.z)
p=A.a([],p)
if(e.grf().length!==0)p.push(A.Z(u.awL("Ver tese",B.c_,B.bU,B.C,new C.d0i(u,d,e)),1))
if(e.grf().length!==0){n=e.r
n=(n.length!==0?n:e.d).length!==0}else n=!1
if(n)p.push(B.O)
n=e.r
if((n.length!==0?n:e.d).length!==0)p.push(A.Z(u.awL("Ver ementa",B.bW,D.oD,B.f,new C.d0j(u,d,e)),1))
p.push(B.O)
p.push(A.Z(u.awM("Copiar",M.lq,B.J,B.f,new C.d0k(u,e),!0),1))
o.push(A.M(p,B.j,t,B.d,B.e,0,t,t))
return A.r(t,A.x(o,B.n,t,B.d,B.e,0,B.i),B.h,t,t,new A.u(B.y,t,q,r,t,t,B.k),t,t,t,t,B.ac,t,t,t)},
awM(d,e,f,g,h,i){var x=null,w=A.p(999),v=i?A.ah(D.xs,1):x
return A.cK(x,A.r(B.w,A.M(A.a([A.al(e,g,x,x,x,16),B.aL,new A.bU(1,B.al,A.d(d,x,1,B.x,x,x,A.af(x,x,g,x,x,x,x,x,x,x,x,13,x,x,B.q,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),x)],y.p),B.j,x,B.d,B.F,0,x,x),B.h,x,x,new A.u(f,x,v,w,x,x,B.k),x,44,x,x,x,x,x,x),B.G,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,h,x,x,x,x,x,x,x,x,x,x,!1,B.aJ)},
awL(d,e,f,g,h){return this.awM(d,e,f,g,h,!1)},
aEi(d,e,f){var x=null,w=this.c
w.toString
A.dk(B.L,x,new C.d03(this,d,e,f),x,w,!0,!0,!0,G.dA,x,x,!1,!1,y.H)}}
C.S8.prototype={
K(){return new C.ag9()}}
C.ag9.prototype={
gQI(){var x=this.a,w=x.e
return(w==="tese"||w==="ambos")&&x.d.grf().length!==0},
gQH(){var x,w=this.a,v=w.e
if(!(v==="ementa"||v==="ambos"))return!1
w=w.d
x=w.r
x=x.length!==0?x:w.d
if(x.length===0)return!1
w=new C.c0Y()
return!J.A(w.$1(x),w.$1(this.a.d.grf()))},
ga1p(){var x=this.a.e
if(x==="tese")x="Tese"
else x=x==="ementa"?"Ementa":"Inteiro teor"
return x},
a0_(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$a0_=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:s.l(new C.c0V(s))
u=4
o=$.b_().b
o===$&&A.f()
o=o.ax
o===$&&A.f()
n=y.N
r=A.H(n,n)
J.bo(r,"titulo",s.a.d.b)
J.bo(r,"categoria",s.a.c.b)
J.bo(r,"tribunal",s.a.c.c)
J.bo(r,"numero_processo",s.a.d.c)
J.bo(r,"situacao",s.a.d.x)
if(s.gQI())J.bo(r,"tese",s.a.d.grf())
if(s.gQH()){n=s.a.d
m=n.r
n=m.length!==0?m:n.d
J.bo(r,"ementa",n)}J.bo(r,"descricao",s.a.d.gw7())
J.bo(r,"lei",s.a.f)
J.bo(r,"artigo","Art. "+s.a.r)
x=7
return A.b(o.qX("jurisprudencia-explicar",r).aF(0,B.nm),$async$a0_)
case 7:q=e
p=C.dB_(q.a)
if(C.vb(J.w(p,"error")).length!==0){r=A.aS(C.vb(J.w(p,"error")))
throw A.y(r)}if(s.c==null){x=1
break}s.l(new C.c0W(s,p))
u=2
x=6
break
case 4:u=3
k=t.pop()
if(s.c==null){x=1
break}s.l(new C.c0X(s))
s.c.a_(y.q).f.aJ(A.cI(null,null,null,null,null,B.v,null,A.d("Falha ao gerar explica\xe7\xe3o",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$a0_,w)},
Za(){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m,l
var $async$Za=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
p=t.a
o=p.d.b
o=o.length===0?t.ga1p():o+", "+t.ga1p()
s=A.a([new A.X("Lei",p.f+", Art. "+p.r)],y.L)
p=t.a.d.c
if(p.length!==0)J.be(s,new A.X("Processo",p))
if(t.a.d.gw7().length!==0)J.be(s,new A.X("Descri\xe7\xe3o",t.a.d.gw7()))
if(t.gQI())J.be(s,new A.X("Tese",t.a.d.grf()))
if(t.gQH()){p=t.a.d
n=p.r
p=n.length!==0?n:p.d
J.be(s,new A.X("Ementa",p))}p=t.a.d.z
if(p.length!==0)J.be(s,new A.X("Fonte",p))
r=C.ePu(s,o)
s=t.a
p=s.f
s=s.r
o=A.T('[\\\\/:*?"<>|]',!0,!1,!1,!1)
s=A.a6("Jurisprud\xeancia - "+p+" - Art. "+s+".pdf",o," ")
p=A.T("\\s+",!0,!1,!1,!1)
q=A.a6(s,p," ")
s=$.rp()
p=A.a([Ao.RN(r,"application/pdf",q)],y.S)
o=A.a([q],y.s)
n=t.a
x=6
return A.b(s.hq(0,Aw.t8(o,p,null,"Jurisprud\xeancia, "+n.f+", Art. "+n.r)),$async$Za)
case 6:v=1
x=5
break
case 3:v=2
l=u.pop()
s=t.c
if(s!=null)s.a_(y.q).f.aJ(A.cI(null,null,null,null,null,B.v,null,A.d("Falha ao gerar PDF",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$Za,w)},
A(d){var x,w,v,u,t,s=this,r=null,q=s.a.d,p=A.ab(d,B.T,y.w).w,o=C.dUz(s.a.c.c),n=A.p(6),m=y.p
n=A.a([o,A.r(r,A.d(s.a.c.b,r,r,r,r,r,A4.t8,r,r,r),B.h,r,r,new A.u(B.y,r,r,n,r,r,B.k),r,r,r,r,B.h5,r,r,r)],m)
o=q.x
if(o.length!==0){x=B.aj.j(0.15)
w=A.p(999)
v=A.ah(B.aj.j(0.35),1)
n.push(A.r(r,A.d(o.toUpperCase(),r,r,r,r,r,D.e5t,r,r,r),B.h,r,r,new A.u(x,r,v,w,r,r,B.k),r,r,r,r,B.Mk,r,r,r))}o=A.cs(B.az,n,B.aM,r,6,6)
n=q.b
o=A.a([o,B.X,A.d(n.length===0?s.ga1p():n+", "+s.ga1p(),r,r,r,r,r,A3.IB,r,r,r)],m)
if(q.gw7().length!==0)B.c.v(o,A.a([B.ah,A.d(q.gw7(),r,r,r,r,r,A.af(r,r,B.f.j(0.8),r,r,r,r,r,r,r,r,14,r,r,r,r,1.5,!0,r,r,r,r,r,r,r,r),r,r,r)],m))
n=q.c
if(n.length!==0)B.c.v(o,A.a([B.ah,A.d(n,r,r,r,r,r,K.f3,r,r,r)],m))
o=A.M(A.a([A.Z(A.x(o,B.n,r,B.d,B.e,0,B.i),1),A.b5(r,r,r,r,P.ea,r,r,new C.c1_(d),r,r,r,"Fechar",r)],m),B.n,r,B.d,B.e,0,r,r)
n=A.a([],m)
if(s.gQI()){x=s.aIM("Tese")
w=A.p(12)
v=A.ah(E.jH,1)
B.c.v(n,A.a([x,A.r(r,A.d(q.grf(),r,r,r,r,r,A.af(r,r,B.f.j(0.9),r,r,r,r,r,r,r,r,15,r,r,r,r,1.65,!0,r,r,r,r,r,r,r,r),r,r,r),B.h,r,r,new A.u(B.y,r,v,w,r,r,B.k),r,r,r,r,B.ac,r,r,r),B.d_],m))}if(s.gQH()){x=s.aIM("Ementa")
w=q.r
w=w.length!==0?w:q.d
B.c.v(n,A.a([x,A.d(w,r,r,r,r,r,A.af(r,r,B.f.j(0.9),r,r,r,r,r,r,r,r,15,r,r,r,r,1.65,!0,r,r,r,r,r,r,r,r),r,r,r),B.d_],m))}if(!s.gQI()&&!s.gQH())n.push(D.dfU)
if(s.e||s.d!=null){x=A.M(A.a([D.bqM,B.aL,D.ekd,B.ae,A.Z(A.Dj(B.ai.j(0.35),r,r),1)],m),B.j,r,B.d,B.e,0,r,r)
w=B.ai.j(0.06)
v=A.p(12)
u=A.ah(B.ai.j(0.35),1)
if(s.e&&s.d==null)t=D.dHY
else{t=s.d
if(t==null)t=""
t=A.d(t,r,r,r,r,r,A.af(r,r,B.f.j(0.9),r,r,r,r,r,r,r,r,14,r,r,r,r,1.6,!0,r,r,r,r,r,r,r,r),r,r,r)}B.c.v(n,A.a([x,B.X,A.r(r,t,B.h,r,r,new A.u(w,r,u,v,r,r,B.k),r,r,r,r,B.ac,r,r,r)],m))}n=A.Z(A.bn(!0,r,n,r,r,D.b59,r,r,B.B,!1),1)
x=A.a([],m)
if(q.z.length!==0)x.push(s.acF("Abrir no site",H.hp,new C.c10(q)))
x.push(s.acF("Baixar PDF",Av.r1,s.gbea()))
x.push(s.auO("Explicar",B.fu,s.e?r:s.gboW(),B.m5,B.bb))
x.push(s.acF("Copiar tudo",M.lq,new C.c11(s,q,d)))
return new A.ac(r,p.a.b*0.9,A.x(A.a([new A.B(D.a0c,o,r),E.oL,n,A.r(r,A.cs(B.az,x,B.aM,r,8,8),B.h,r,r,D.Wq,r,r,r,r,B.bc,r,r,r)],m),B.j,r,B.d,B.e,0,B.i),r)},
aIM(d){var x=null
return new A.B(B.bo,A.M(A.a([A.d(d.toUpperCase(),x,x,x,x,x,D.e_E,x,x,x),B.ae,D.a0S],y.p),B.j,x,B.d,B.e,0,x,x),x)},
auO(d,e,f,g,h){var x=null,w=h==null,v=w?B.J:h,u=A.p(10)
w=w?A.ah(D.xs,1):x
return A.cK(x,A.r(B.w,A.M(A.a([A.al(e,g,x,x,x,16),B.aL,A.d(d,x,x,x,x,x,A.af(x,x,g,x,x,x,x,x,x,x,x,13.5,x,x,B.q,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],y.p),B.j,x,B.d,B.F,0,x,x),B.h,x,D.aHU,new A.u(v,x,w,u,x,x,B.k),x,44,x,x,B.qH,x,x,x),B.G,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,x,x,x,x,!1,B.aJ)},
acF(d,e,f){return this.auO(d,e,f,B.f,null)}}
C.KO.prototype={
K(){return new C.aUp(A.au(y.N))}}
C.aUp.prototype={
a2(){this.a7()
this.na()},
na(){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q,p,o,n
var $async$na=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
t.a.toString
r=$.b_().b
r===$&&A.f()
n=J
x=6
return A.b(C.Gz(r.a0("jurisprudencia_prontas").aD(0,"*").a9("tribunal",t.a.c.toUpperCase()).cb(0,"ramo",!0).cb(0,"assunto",!0).cb(0,"ordem",!0).cb(0,"titulo",!0)),$async$na)
case 6:r=n.bB(e,C.eO3(),y.k)
r=A.G(r,r.$ti.i("at.E"))
q=r
s=q
if(t.c!=null)t.l(new C.dfv(t,s))
v=1
x=5
break
case 3:v=2
o=u.pop()
if(t.c!=null)t.l(new C.dfw(t))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$na,w)},
A(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=A.ab(d,B.T,y.w).w.a.a>=1024?56:16,m=p.a.c.toUpperCase()==="STF"?D.dzp:D.dzN,l=B.b.q(p.e).toLowerCase(),k=p.d
if(k==null)k=D.cub
k=J.bO(k,new C.dfC(l))
x=A.G(k,k.$ti.i("J.E"))
w=C.eII(x)
k=p.a.c
v=B.f.j(0.95)
u=A.p(999)
t=y.p
k=C.e9O(A.r(o,A.M(A.a([A.al(B.cX,B.n8.j(0.7),o,o,o,18),A.Z(A.cT(o,B.t,!1,o,!0,B.v,o,A.cW(),o,o,o,o,o,o,2,A.eb(o,B.lS,o,D.a_u,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.af(o,o,B.n8.j(0.5),o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),"Buscar tema ou ramo",o,o,o,o,o,o,o,o,o,o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.G,!0,o,o,!0,o,!1,o,B.aH,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,new C.dfD(p),o,o,o,!1,o,o,!1,o,!0,o,B.ak,o,o,o,o,o,o,o,o,o,o,o,D.dYe,!0,B.ag,o,B.aQ,o,o,o,o),1)],t),B.j,o,B.d,B.e,0,o,o),B.h,o,o,new A.u(v,o,o,u,o,o,B.k),o,o,o,o,B.cg,o,o,o),d,"Cole\xe7\xf5es",B.dP,o,!1,m.b,m.a.toUpperCase(),k.toUpperCase())
if(p.d==null)v=D.dfo
else if(w.length===0){v=A.p(16)
u=A.ah(D.xs,1)
v=A.r(o,A.x(A.a([D.eic,B.ah,A.d("A cole\xe7\xe3o de "+p.a.c.toUpperCase()+" ainda n\xe3o foi importada. Pe\xe7a ao administrador para rodar a importa\xe7\xe3o.",o,o,o,o,o,K.f3,B.I,o,o)],t),B.j,o,B.d,B.e,0,B.i),B.h,o,o,new A.u(o,o,u,v,o,o,B.k),o,o,o,o,B.cb,o,o,o)}else{v=A.a([],t)
for(u=w.length,s=l.length!==0,r=0;r<w.length;w.length===u||(0,A.I)(w),++r){q=w[r]
B.c.v(v,A.a([p.bs9(q.a,q.b,s),B.z],t))}v=A.x(v,B.j,o,B.d,B.e,0,B.i)}return A.by(o,B.L,A.bn(!0,o,A.a([k,new A.B(new A.O(n,24,n,0),A.aR(new A.b2(V.oh,v,o),o,o,o),o)],t),o,o,D.Me,o,o,B.B,!1),o,o,o)},
bs9(d,e,f){var x,w,v,u=null,t=f||this.f.k(0,d),s=A.p(16),r=A.ah(E.jH,1),q=A.d(d,u,u,u,u,u,B.he,u,u,u),p=J.P(e),o=p.gD(e),n=p.gD(e)===1?"":"s",m=y.p
n=A.Z(A.x(A.a([q,B.aD,A.d(""+o+" tema"+n,u,u,u,u,u,T.mM,u,u,u)],m),B.n,u,B.d,B.e,0,B.i),1)
q=A.a([A.cK(u,new A.B(B.fr,A.M(A.a([n,A.al(t?Ah.NP:Ai.oV,B.a2,u,u,u,18)],m),B.j,u,B.d,B.e,0,u,u),u),B.G,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.dfz(this,d),u,u,u,u,u,u,u,u,u,u,!1,B.aJ)],m)
if(t){o=A.a([E.oL],m)
for(x=0;x<p.gD(e);++x){n=A.a([],m)
if(p.h(e,x).d.length!==0){w=p.h(e,x)
v=B.aj.j(0.85)
n.push(A.d(w.d.toUpperCase(),u,u,u,u,u,new A.t(!0,v,u,u,u,u,10.5,B.Y,u,0.8,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),u,u,u))}n.push(A.d(p.h(e,x).e,u,u,u,u,u,B.Io,u,u,u))
n=A.a([A.cK(u,new A.B(B.ek,new A.aU(B.E,B.d,B.e,B.j,u,B.i,u,0,A.a([new A.aO(1,B.P,A.x(n,B.n,u,B.d,B.e,0,B.i),u),F.Et],m),u),u),B.G,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.dfA(this,e,x),u,u,u,u,u,u,u,u,u,u,!1,B.aJ)],m)
if(x<p.gD(e)-1)n.push(D.b16)
B.c.v(o,n)}B.c.v(q,o)}return A.r(u,A.x(q,B.j,u,B.d,B.e,0,B.i),B.h,u,u,new A.u(B.y,u,r,s,u,u,B.k),u,u,u,u,u,u,u,u)}}
C.R3.prototype={
K(){return new C.aUo()}}
C.aUo.prototype={
a2(){var x=this
x.a7()
x.d=x.a.e
x.ZR()},
ZR(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$ZR=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.d!=null){s.e=!1
s.Bv(!1)
x=1
break}u=4
q={}
q.a=null
s.a.toString
p=$.b_().b
p===$&&A.f()
p=p.a0("jurisprudencia_prontas").aD(0,"*")
o=s.a.d
x=7
return A.b(C.Gz(p.a9("slug",A.kE(o,0,o.length,B.aU,!1)).bB(1)),$async$ZR)
case 7:n=e
r=n
if(J.cf(r))q.a=C.e2s(J.eK(r))
if(s.c==null){x=1
break}s.l(new C.dfo(q,s))
if(q.a!=null)s.Bv(!1)
u=2
x=6
break
case 4:u=3
l=t.pop()
if(s.c!=null)s.l(new C.dfp(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$ZR,w)},
Bv(d){return this.bhq(d)},
bhq(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$Bv=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=s.d
if(p==null){x=1
break}s.l(new C.dfl(s))
u=4
s.a.toString
x=7
return A.b(s.Yy(p,d),$async$Bv)
case 7:r=f
if(s.c==null){x=1
break}s.l(new C.dfm(s,r))
u=2
x=6
break
case 4:u=3
o=t.pop()
if(s.c==null){x=1
break}s.l(new C.dfn(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Bv,w)},
Yy(d,e){return this.bak(d,e)},
bak(a0,a1){var x=0,w=A.l(y.T),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$Yy=A.h(function(a2,a3){if(a2===1)return A.i(a3,w)
for(;;)switch(x){case 0:e=$.b_().b
e===$&&A.f()
e=e.ax
e===$&&A.f()
u=y.N
d=C
x=3
return A.b(e.qX("jurisprudencia-prontas-scrape",A.a5(["pesquisa_id",a0.a,"force",a1],u,y.K)).aF(0,B.nm),$async$Yy)
case 3:t=d.dB_(a3.a)
e=A.a([],y.C)
s=y.g.a(t.h(0,"acordaos"))
s=J.aj(s==null?B.da:s)
r=y.f
q=y.z
while(s.t()){p=s.gC(s)
if(r.b(p)){o=J.cY(p,u,q)
n=o.h(0,"id")
if(n!=null)B.b.q(J.a3(n))
n=o.h(0,"ordem")
if(typeof n=="number")B.l.a8(n)
else{n=n==null?null:B.b.q(J.a3(n))
A.b7(n==null?"":n,null)}n=o.h(0,"titulo")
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
return A.k($async$Yy,w)},
A(d){var x,w,v=this,u=null,t=A.ab(d,B.T,y.w).w.a.a>=1024?56:16,s=v.d,r=v.a.c,q=s==null,p=q?u:s.e
if(p==null)p=""
if(q)x=""
else{x=s.c
w=s.d
x=(x+(w.length!==0?" \xb7 "+w:"")).toUpperCase()}q=q?u:new C.dfu(v)
return A.by(u,B.L,A.bn(!0,u,A.a([C.e9O(u,d,"Pesquisa Pronta",B.dP,q,v.r,x,p,r.toUpperCase()),new A.B(new A.O(t,24,t,0),A.aR(new A.b2(Aq.Wi,v.bzm(s),u),u,u,u),u)],y.p),u,u,D.Me,u,u,B.B,!1),u,u,u)},
bzm(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null
if(m.e)return D.df9
if(d==null){x=A.p(16)
return A.r(l,D.aXK,B.h,l,l,new A.u(l,l,A.ah(D.xs,1),x,l,l,B.k),l,l,l,l,B.cb,l,l,l)}w=m.f
x=d.c
v=d.d
u=y.p
v=A.a([D.brp,B.aL,A.Z(A.d(x+(v.length!==0?" \xb7 "+v:""),l,l,l,l,l,T.mM,l,l,l),1)],u)
x=w!=null
if(x){t=J.P(w)
s=t.gD(w)
t=t.gD(w)===1?"":"S"
v.push(A.d(""+s+" AC\xd3RD\xc3O"+t,l,l,l,l,l,D.Ty,l,l,l))}v=A.a([A.M(v,B.j,l,B.d,B.e,0,l,l),B.a6],u)
if(x)x=m.r&&J.bF(w)
else x=!0
if(x)v.push(new A.B(S.un,A.M(A.a([D.SM,B.ae,A.d("Buscando ac\xf3rd\xe3os no "+m.a.c.toUpperCase()+"\u2026",l,l,l,l,l,W.mL,l,l,l)],u),B.j,l,B.am,B.e,0,l,l),l))
else if(m.w!=null){x=B.cu.j(0.1)
t=A.p(16)
s=A.ah(B.cu.j(0.4),1)
r=m.w
r.toString
v.push(A.r(l,A.x(A.a([D.ecH,B.aa,A.d(r,l,l,l,l,l,B.by,l,l,l),B.z,m.awU("Tentar novamente",I.hq,new C.dfq(m))],u),B.n,l,B.d,B.e,0,B.i),B.h,l,l,new A.u(x,l,s,t,l,l,B.k),l,l,l,l,B.ac,l,l,l))}else{x=J.P(w)
if(x.gad(w)){x=A.p(16)
t=A.ah(D.xs,1)
v.push(A.r(l,A.x(A.a([D.eaj,B.ah,D.emM,B.a6,m.awU("Abrir no "+m.a.c.toUpperCase(),H.hp,new C.dfr(d))],u),B.j,l,B.d,B.e,0,B.i),B.h,l,l,new A.u(l,l,t,x,l,l,B.k),l,l,l,l,B.cb,l,l,l))}else{t=A.p(16)
s=A.ah(D.oD,1)
r=A.a([],u)
for(q=0;q<x.gD(w);++q){p=A.a([A.d(x.h(w,q).c,l,1,B.x,l,l,B.hU,l,l,l)],u)
if(x.h(w,q).e.length!==0||x.h(w,q).f.length!==0){o=A.a([],u)
if(x.h(w,q).e.length!==0){n=x.h(w,q)
o.push(new A.aU(B.E,B.d,B.F,B.j,l,B.i,l,0,A.a([A.al(B.jO,B.a2,l,l,l,11),B.bA,A.d(n.e,l,l,l,l,l,F.Ay,l,l,l)],u),l))}if(x.h(w,q).f.length!==0){n=x.h(w,q)
o.push(new A.aU(B.E,B.d,B.F,B.j,l,B.i,l,0,A.a([A.al(X.r0,B.a2,l,l,l,11),B.bA,A.d(n.f,l,l,l,l,l,F.Ay,l,l,l)],u),l))}B.c.v(p,A.a([B.aa,new A.pX(B.az,10,0,B.aM,o,l)],u))}p=A.a([A.cK(l,new A.B(B.hM,new A.aU(B.E,B.d,B.e,B.n,l,B.i,l,0,A.a([new A.aO(1,B.P,A.x(p,B.n,l,B.d,B.e,0,B.i),l),F.Et],u),l),l),B.G,!1,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new C.dfs(m,w,q),l,l,l,l,l,l,l,l,l,l,!1,B.aJ)],u)
if(q<x.gD(w)-1)p.push(E.oL)
B.c.v(r,p)}x=A.r(l,A.x(r,B.j,l,B.d,B.e,0,B.i),B.h,l,l,new A.u(B.y,l,s,t,l,l,B.k),l,l,l,l,l,l,l,l)
t=A.p(16)
s=A.ah(D.oD,1)
B.c.v(v,A.a([x,B.z,A.cK(l,A.r(B.w,A.M(A.a([D.bsm,B.O,new A.bU(1,B.al,A.d("VER TUDO NO PORTAL OFICIAL DO "+m.a.c.toUpperCase(),l,1,B.x,l,l,R.TE,l,l,l),l)],u),B.j,l,B.d,B.F,0,l,l),B.h,l,l,new A.u(l,l,s,t,l,l,B.k),l,l,l,l,B.fr,l,l,l),B.G,!1,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new C.dft(d),l,l,l,l,l,l,l,l,l,l,!1,B.aJ)],u))}}return A.x(v,B.n,l,B.d,B.e,0,B.i)},
awU(d,e,f){var x=null,w=A.p(999)
return A.cK(x,A.r(x,A.M(A.a([A.al(e,B.f,x,x,x,13),B.aL,A.d(d.toUpperCase(),x,x,x,x,x,B.aw8,x,x,x)],y.p),B.j,x,B.d,B.F,0,x,x),B.h,x,x,new A.u(B.jb,x,x,w,x,x,B.k),x,x,x,x,B.ur,x,x,x),B.G,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,x,x,x,x,!1,B.aJ)},
b8f(d){var x=null,w=this.c
w.toString
A.dk(B.L,x,new C.dfk(d),x,w,!0,!0,!0,G.dA,x,x,!1,!1,y.H)}}
C.S6.prototype={
K(){return new C.ag6()}}
C.ag6.prototype={
gacI(){var x=this.d
return x===$?this.d=this.a.c:x},
OP(d){return this.bkR(d)},
bkR(d){var x=0,w=A.l(y.H),v,u=this,t,s,r
var $async$OP=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:t=C.eed(u.gacI())
s=A.a0(d)
r=new A.eL(new A.R(d,new C.c0g(t),s.i("R<1>")),new C.c0h(t),s.i("eL<1,c>")).a3(0,"\n\n---\n\n")
if(r.length===0){u.c.a_(y.q).f.aJ(A.cI(null,null,null,null,null,B.v,null,A.d("Nada dispon\xedvel para copiar",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
x=1
break}s=u.c
s.toString
x=3
return A.b(C.apO(s,r),$async$OP)
case 3:case 1:return A.j(v,w)}})
return A.k($async$OP,w)},
b8Q(){var x,w,v,u,t,s,r=null,q=C.eed(this.gacI()),p=y.N,o=y.v,n=A.H(p,o)
for(x=["ementa","tema","tese"],w=x.length,v=0;v<w;++v){u=x[v]
t=q.h(0,u)
n.m(0,u,(t==null?"":t).length!==0)}s=A.a5(["ementa",!1,"tema",!1,"tese",!1],p,o)
p=this.c
p.toString
A.dk(B.L,r,new C.c0f(this,n,s),r,p,!0,!0,!0,G.dA,r,r,!1,!1,y.H)},
A(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gacI(),n=o.Q,m=n.length!==0
n=m?n:o.w
x=o.as
x=x.length!==0?x:o.y
w=A.ab(d,B.T,y.w).w
v=A.d(o.c,p,p,p,p,p,L.ef,p,p,p)
u=y.p
t=A.a([],u)
s=o.d
if(s.length!==0)t.push(q.ah4(Af.nu,s))
s=o.e
if(s.length!==0)t.push(q.ah4(B.jO,s))
s=o.f
if(s.length!==0)t.push(q.ah4(X.r0,s))
v=A.x(A.a([v,B.M,A.cs(B.az,t,B.aM,p,4,12)],u),B.n,p,B.d,B.e,0,B.i)
t=A.a([],u)
if(n.length!==0)t.push(q.awx("Ementa",n,m?"Refinado por IA":p))
if(x.length!==0)B.c.v(t,A.a([B.a6,q.bet("Observa\xe7\xe3o",x)],u))
m=A.Z(A.bn(!0,p,t,p,p,D.b55,p,p,B.B,!1),1)
t=o.x
s=A.Z(q.acE("Inteiro teor",B.bW,B.jb,B.f,t.length===0?p:new C.c0i(o)),1)
r=o.z
return new A.ac(p,w.a.b*0.85,A.x(A.a([new A.B(Ae.MG,v,p),E.oL,m,A.r(p,A.M(A.a([s,B.O,A.Z(q.acE("Baixar PDF",Ag.O8,B.cu,B.f,(r.length!==0?r:t).length===0?p:new C.c0j(o)),1),B.O,A.Z(q.acE("Copiar",M.lq,B.ai,B.C,q.gb8P()),1)],u),B.j,p,B.d,B.e,0,p,p),B.h,p,p,D.Wq,p,p,p,p,B.m9,p,p,p)],u),B.j,p,B.d,B.e,0,B.i),p)},
ah4(d,e){var x=null
return A.M(A.a([A.al(d,B.a2,x,x,x,12),B.bA,A.d(e,x,x,x,x,x,B.dD,x,x,x)],y.p),B.j,x,B.d,B.F,0,x,x)},
awx(d,e,f){var x,w,v=null,u=A.p(16),t=A.ah(E.jH,1),s=y.p,r=A.a([A.d(d.toUpperCase(),v,v,v,v,v,D.Ty,v,v,v),B.bF],s)
if(f!=null){x=B.aj.j(0.15)
w=A.p(999)
r.push(A.r(v,A.M(A.a([D.bvc,B.bA,A.d(f.toUpperCase(),v,v,v,v,v,D.dVP,v,v,v)],s),B.j,v,B.d,B.F,0,v,v),B.h,v,v,new A.u(x,v,v,w,v,v,B.k),v,v,v,v,B.h5,v,v,v))}return A.r(v,A.x(A.a([A.M(r,B.j,v,B.d,B.e,0,v,v),B.M,C.eT7(e)],s),B.n,v,B.d,B.e,0,B.i),B.h,v,v,new A.u(B.y,v,t,u,v,v,B.k),v,v,v,v,B.ac,v,v,v)},
bet(d,e){return this.awx(d,e,null)},
acE(d,e,f,g,h){var x=null,w=h==null,v=w?D.YW:f,u=A.p(16),t=A.al(e,w?B.a2:g,x,x,x,16)
return A.cK(x,A.r(x,A.x(A.a([t,B.aa,A.d(d.toUpperCase(),x,x,x,x,x,A.af(x,x,w?B.a2:g,x,x,x,x,x,x,x,x,10,x,x,B.Y,x,x,!0,x,0.8,x,x,x,x,x,x),x,x,x)],y.p),B.j,x,B.d,B.F,0,B.i),B.h,x,x,new A.u(v,x,x,u,x,x,B.k),x,x,x,x,B.m6,x,x,x),B.G,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,h,x,x,x,x,x,x,x,x,x,x,!1,B.aJ)}}
C.L2.prototype={
K(){return new C.aUG()}}
C.aUG.prototype={
a2(){this.a7()
this.na()},
na(){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q,p,o,n
var $async$na=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
t.a.toString
r=$.b_().b
r===$&&A.f()
n=J
x=6
return A.b(C.Gz(r.a0("jurisprudencia_teses_edicoes").aD(0,"id, tribunal, edicao, titulo, ramo, data_publicacao, total_teses").a9("tribunal",t.a.c.toUpperCase()).cb(0,"edicao",!1)),$async$na)
case 6:r=n.bB(e,C.eO4(),y.y)
r=A.G(r,r.$ti.i("at.E"))
q=r
s=q
if(t.c!=null)t.l(new C.dqW(t,s))
v=1
x=5
break
case 3:v=2
o=u.pop()
if(t.c!=null)t.l(new C.dqX(t))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$na,w)},
A(d){var x,w,v,u,t,s,r,q=this,p=null,o=y.w,n=A.ab(d,B.T,o).w.a.a>=1024,m=n?56:16,l=B.b.q(q.e),k=q.d
if(k==null)k=D.cu8
l=J.bO(k,new C.dr_(l.toLowerCase()))
x=A.G(l,l.$ti.i("J.E"))
l=q.a.c.toUpperCase()==="STJ"?D.a5K:D.a8P
o=A.ab(d,B.bv,o).w
k=y.p
w=A.M(A.a([new A.dL(new C.dr0(d),"Voltar",p),A.Z(A.x(A.a([A.d("JURISPRUD\xcaNCIA",p,p,p,p,p,A.af(p,p,B.f.j(0.7),p,p,p,p,p,p,p,p,10,p,p,p,p,p,!0,p,2.4,p,p,p,p,p,p),p,p,p),A.d("TESES DO "+q.a.c.toUpperCase(),p,p,p,p,p,D.awp,p,p,p)],k),B.j,p,B.d,B.e,0,B.i),1),A9.nS],k),B.j,p,B.d,B.e,0,p,p)
v=B.f.j(0.15)
u=A.p(16)
t=A.ah(B.f.j(0.25),1)
s=q.a.c
v=A.r(p,A.al(s.toUpperCase()==="STJ"?B.c_:B.e8,B.f,p,p,p,32),B.h,p,p,new A.u(v,p,t,u,p,p,B.k),p,64,p,p,p,p,p,64)
u=s.toUpperCase()==="STJ"?"Superior Tribunal de Justi\xe7a, teses consolidadas por edi\xe7\xe3o":"Supremo Tribunal Federal, teses consolidadas por edi\xe7\xe3o"
u=A.d(u,p,p,p,p,p,A.af(p,p,B.f.j(0.85),p,p,p,p,p,p,p,p,14,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),B.I,p,p)
t=B.f.j(0.95)
s=A.p(999)
l=A.r(p,A.x(A.a([new A.B(new A.O(16,o.r.b+12,16,8),w,p),new A.B(D.a0s,A.x(A.a([v,B.K,D.edU,B.aa,u,B.aI,new A.b2(A1.tB,A.r(p,A.M(A.a([A.al(B.cX,B.C.j(0.6),p,p,p,18),A.Z(A.cT(p,B.t,!1,p,!0,B.v,p,A.cW(),p,p,p,p,p,p,2,A.eb(p,B.lS,p,D.a_u,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,A.af(p,p,B.C.j(0.5),p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),"Buscar edi\xe7\xe3o ou ramo do direito",p,p,p,p,p,p,p,p,p,p,!0,!0,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),B.G,!0,p,p,!0,p,!1,p,B.aH,p,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,new C.dr1(q),p,p,p,!1,p,p,!1,p,!0,p,B.ak,p,p,p,p,p,p,p,p,p,p,p,D.dUg,!0,B.ag,p,B.aQ,p,p,p,p),1)],k),B.j,p,B.d,B.e,0,p,p),B.h,p,p,new A.u(t,p,p,s,p,p,B.k),p,p,p,p,B.cg,p,p,p),p)],k),B.j,p,B.d,B.e,0,B.i),p)],k),B.j,p,B.d,B.e,0,B.i),B.h,p,p,new A.u(p,p,p,D.aGA,p,new A.aY(B.aO,B.b2,B.Q,l,B.dx,p),B.k),p,p,p,p,p,p,p,p)
if(q.d==null)o=D.deu
else if(x.length===0)o=D.dfk
else if(n){o=A.a([],k)
for(w=x.length,r=0;r<x.length;x.length===w||(0,A.I)(x),++r)o.push(q.axG(x[r]))
o=A2.uc(4.6,o,2,14,p,p,14,B.d5,!0)}else{o=A.a([],k)
for(w=x.length,r=0;r<x.length;x.length===w||(0,A.I)(x),++r)B.c.v(o,A.a([q.axG(x[r]),B.z],k))
o=A.x(o,B.j,p,B.d,B.e,0,B.i)}return A.by(p,B.L,A.bn(!0,p,A.a([l,new A.B(new A.O(m,24,m,0),A.aR(new A.b2(A8.Br,o,p),p,p,p),p)],k),p,p,D.Me,p,p,B.B,!1),p,p,p)},
axG(d){var x,w,v=null,u=A.p(16),t=A.ah(E.jH,1),s=this.a.c.toUpperCase()==="STJ"?D.a5K:D.a8P,r=B.C.j(0.6),q=A.p(4),p=y.p
s=A.r(v,new A.aN(B.V,v,B.a_,B.v,A.a([D.aQo,A.bf(6,A.r(v,A.d("n. "+d.c,v,v,v,v,v,B.av_,v,v,v),B.h,v,v,new A.u(r,v,v,q,v,v,B.k),v,v,v,v,B.qN,v,v,v),v,v,6,v,v,v)],p),v),B.h,v,v,new A.u(v,v,v,Aj.tw,v,new A.aY(B.aO,B.b2,B.Q,s,v,v),B.k),v,86,v,v,v,v,v,82)
q=A.d(d.d,v,2,B.x,v,v,D.dVM,v,v,v)
r=d.e
r=r.length!==0?r+" \xb7 ":""
x=d.r
w=x===1?"":"s"
return A.cK(v,A.r(v,A.M(A.a([s,A.Z(new A.B(Ak.Mp,A.x(A.a([q,B.aa,A.d(r+x+" tese"+w,v,1,B.x,v,v,B.by,v,v,v)],p),B.n,v,B.am,B.e,0,B.i),v),1),A.r(v,D.bwS,B.h,v,v,new A.u(B.y,v,A.ah(D.oD,1),v,v,v,B.ad),v,36,v,A6.ul,v,v,v,36)],p),B.j,v,B.d,B.e,0,v,v),B.h,v,v,new A.u(B.y,v,t,u,v,v,B.k),v,v,v,v,v,v,v,v),B.G,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,new C.dqY(this,d),v,v,v,v,v,v,v,v,v,v,!1,B.aJ)},
b8X(d){var x=null,w=this.c
w.toString
A.dk(B.L,x,new C.dqV(this,d),x,w,!0,!0,!0,G.dA,x,x,!1,!1,y.H)}}
C.St.prototype={
K(){return new C.aL6()}}
C.aL6.prototype={
a2(){this.a7()
this.na()},
na(){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q,p,o,n
var $async$na=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
t.a.toString
r=$.b_().b
r===$&&A.f()
n=J
x=6
return A.b(C.Gz(r.a0("jurisprudencia_teses_itens").aD(0,"id, edicao_id, edicao, numero, tese, julgados").a9("tribunal",t.a.c).a9("edicao",t.a.d.c).cb(0,"numero",!0)),$async$na)
case 6:r=n.bB(e,C.eO5(),y.W)
r=A.G(r,r.$ti.i("at.E"))
q=r
s=q
if(t.c!=null)t.l(new C.cau(t,s))
v=1
x=5
break
case 3:v=2
o=u.pop()
if(t.c!=null)t.l(new C.cav(t))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$na,w)},
A(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.a.d,n=B.b.q(q.e),m=q.d
if(m==null)m=D.cua
n=J.bO(m,new C.cax(n.toLowerCase()))
x=A.G(n,n.$ti.i("J.E"))
n=A.ab(d,B.T,y.w).w
m=A.b5(p,p,p,p,P.ea,p,p,new C.cay(d),p,p,p,"Fechar",p)
w=o.e
w=w.length!==0?" \xb7 "+w.toUpperCase():""
v=y.p
w=A.Z(A.x(A.a([A.d("EDI\xc7\xc3O N. "+o.c+w,p,1,B.x,p,p,An.TB,p,p,p),A.d(o.d,p,1,B.x,p,p,L.ef,p,p,p)],v),B.n,p,B.d,B.e,0,B.i),1)
u=q.a.e.j(0.15)
t=A.p(999)
s=A.ah(q.a.e.j(0.4),1)
t=A.M(A.a([m,w,A.r(p,A.d(""+o.r+" teses",p,p,p,p,p,A.af(p,p,q.a.e,p,p,p,p,p,p,p,p,11,p,p,B.q,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),B.h,p,p,new A.u(u,p,s,t,p,p,B.k),p,p,p,p,B.fL,p,p,p)],v),B.j,p,B.d,B.e,0,p,p)
s=A.af(p,p,B.f.j(0.45),p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p)
s=A.x(A.a([t,B.z,A.cT(p,B.t,!1,p,!0,B.v,p,A.cW(),p,p,p,p,p,p,2,A.eb(p,new A.cb(4,A.p(999),D.Bl),p,B.m6,p,p,p,p,!0,new A.cb(4,A.p(999),D.Bl),p,p,p,p,p,B.y,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,s,"Buscar nesta edi\xe7\xe3o\u2026",p,p,p,p,p,p,p,p,p,p,!0,!0,!1,p,D.a3b,p,p,p,p,p,p,p,p,p,p,p,p,p),B.G,!0,p,p,!0,p,!1,p,B.aH,p,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,new C.caz(q),p,p,p,!1,p,p,!1,p,!0,p,B.ak,p,p,p,p,p,p,p,p,p,p,p,B.kY,!0,B.ag,p,B.aQ,p,p,p,p)],v),B.j,p,B.d,B.e,0,B.i)
if(q.d==null)m=D.Xn
else if(x.length===0)m=D.aPG
else{m=A.a([],v)
for(w=x.length,r=0;r<x.length;x.length===w||(0,A.I)(x),++r)B.c.v(m,A.a([new C.afw(x[r],q.a.e,p),B.M],v))
m=A.bn(!0,p,m,p,p,D.b39,p,p,B.B,!1)}return new A.ac(p,n.a.b*0.92,A.x(A.a([new A.B(Am.a_S,s,p),E.oL,A.Z(m,1)],v),B.j,p,B.d,B.e,0,B.i),p)}}
C.afw.prototype={
K(){return new C.aHB()}}
C.aHB.prototype={
A(d){var x,w,v,u,t=this,s=null,r=t.a,q=r.c,p=A.p(12),o=A.ah(E.jH,1)
r=A.d(B.b.aN(B.m.n(q.c),2,"0"),s,s,s,s,s,A.af(s,s,r.d,s,s,s,s,s,s,s,s,11,s,s,B.q,s,s,!0,s,s,s,s,s,s,s,s),s,s,s)
x=A.Z(A.d(q.d,s,s,s,s,s,D.dUe,s,s,s),1)
w=t.e
v=w?A0.dq:M.lq
u=y.p
v=A.a([A.M(A.a([new A.B(Al.iG,r,s),B.ae,x,B.aL,A.cK(s,A.r(s,A.al(v,w?B.aj:B.f,s,s,s,14),B.h,s,s,D.aJs,s,32,s,s,s,s,s,32),B.G,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new C.bYN(t,q),s,s,s,s,s,s,s,s,s,s,!1,B.aJ)],u),B.n,s,B.d,B.e,0,s,s)],u)
r=q.e
if(r.length!==0){x=t.d?"Ocultar julgados":"Ver julgados"
x=A.a([B.M,A.cK(s,A.d(x.toUpperCase(),s,s,s,s,s,R.pI,s,s,s),B.G,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new C.bYO(t),s,s,s,s,s,s,s,s,s,s,!1,B.aJ)],u)
if(t.d)B.c.v(x,A.a([B.M,E.oL,B.M,A.d(r,s,s,s,s,s,Ac.awD,s,s,s)],u))
B.c.v(v,x)}return A.r(s,A.x(v,B.n,s,B.d,B.e,0,B.i),B.h,s,s,new A.u(B.y,s,o,p,s,s,B.k),s,s,s,s,B.bc,s,s,s)}}
var z=a.updateTypes(["C(vT)","a9<~>()","L<ux>()","C(Is)","o(o,vT)","c(vT)","c(Is)","S8(D)","C(ux)","R3(D)","S6(D)","~()","C(FB)","St(D)","C(FC)","ux(V<c,@>)","FB(V<c,@>)","FC(V<c,@>)"])
C.bkk.prototype={
$1(d){return d.length!==0},
$S:1}
C.dKH.prototype={
$1(d){return d.length!==0},
$S:1}
C.dKI.prototype={
$1(d){var x=A.T("^[A-Z0-9]{2,6}$",!0,!1,!1,!1)
return x.b.test(d)},
$S:1}
C.dKJ.prototype={
$1(d){return A.h2(d.toLowerCase(),A.T("(^|\\s|-)([a-z\xe0-\xff])",!0,!1,!1,!1),new C.dKK(),null)},
$S:7}
C.dKK.prototype={
$1(d){return A.n(d.dA(1))+d.dA(2).toUpperCase()},
$S:15}
C.dDq.prototype={
$0(){return A.a([],y.B)},
$S:z+2}
C.dMQ.prototype={
$1(d){var x=d.dA(1)
x.toString
return x},
$S:15}
C.dLk.prototype={
$1(d){var x=A.a6(d,"\\","\\\\")
x=A.a6(x,"(","\\(")
return A.a6(x,")","\\)")},
$S:7}
C.dLl.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=A.a([],y.s)
for(x=d.split("\n"),w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){for(u=B.b.dl(x[v],A.T("\\s+",!0,!1,!1,!1)),t=u.length,s="",r=0;r<u.length;u.length===t||(0,A.I)(u),++r){q=u[r]
if(q.length===0)continue
if(s.length===0)s=q
else{p=s+" "+q
if(p.length<=e)s=p
else{o.push(s)
s=q}}}o.push(s)}return o},
$S:470}
C.d08.prototype={
$0(){var x=this.a
if(this.b)x.r=!0
else x.f=!0
x.e=null},
$S:0}
C.d09.prototype={
$0(){var x,w=this.a,v=this.b
w.d=v
x=A.ck(v.e,y.N)
w.y=x
w.r=w.f=!1},
$S:0}
C.d0a.prototype={
$0(){var x=this.a
x.e=this.b
x.r=x.f=!1},
$S:0}
C.d0v.prototype={
$1(d){var x=this.a
if(x.bpN(d))x=x.w!=="favoritos"||x.y.k(0,d.a)
else x=!1
return x},
$S:z+3}
C.d0w.prototype={
$1(d){return d.d.length!==0},
$S:z+0}
C.d04.prototype={
$0(){return this.a.y.H(0,this.b.a)},
$S:0}
C.d05.prototype={
$0(){return this.a.y.E(0,this.b.a)},
$S:0}
C.d07.prototype={
$0(){var x=this.a.c
x.toString
return A.dp(x)},
$S:0}
C.d06.prototype={
$0(){return this.a.HY(!0)},
$S:0}
C.d0m.prototype={
$1(d){var x=this.a
return x.l(new C.d0l(x,d))},
$S:3}
C.d0l.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.d0n.prototype={
$1(d){return d.c===this.a},
$S:z+0}
C.d0o.prototype={
$2(d,e){return d+e.d.length},
$S:z+4}
C.d0p.prototype={
$1(d){return d.c===this.a},
$S:z+0}
C.d0q.prototype={
$1(d){return d.c},
$S:z+5}
C.d0r.prototype={
$2(d,e){var x=new C.d0s()
return J.qe(x.$1(d),x.$1(e))},
$S:61}
C.d0s.prototype={
$1(d){var x
if(d==="STF")x=0
else x=d==="STJ"?1:2
return x},
$S:93}
C.d0u.prototype={
$0(){var x=this.a
return x.l(new C.d0t(x,this.b))},
$S:0}
C.d0t.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.d0b.prototype={
$1(d){return B.b.q(d.b)},
$S:z+6}
C.d0c.prototype={
$1(d){return d.length!==0},
$S:1}
C.d0d.prototype={
$0(){return this.a.b8E(this.b)},
$S:0}
C.d0f.prototype={
$0(){return C.Mg(this.a)},
$S:0}
C.d0e.prototype={
$0(){return this.a.HY(!0)},
$S:0}
C.d02.prototype={
$1(d){return new A.jQ(new C.d01(this.a,this.b),null)},
$S:72}
C.d01.prototype={
$2(d,e){var x,w=null,v=A.ab(d,B.T,y.w).w,u=this.b,t=C.dUz(u.c),s=A.p(6),r=u.d,q=r.length,p=q===1?"item":"itens",o=y.p
s=A.M(A.a([A.Z(A.x(A.a([A.M(A.a([t,B.aL,A.r(w,A.d(""+q+" "+p,w,w,w,w,w,A4.t8,w,w,w),B.h,w,w,new A.u(B.y,w,w,s,w,w,B.k),w,w,w,w,B.h5,w,w,w)],o),B.j,w,B.d,B.e,0,w,w),B.X,A.d(u.b,w,w,w,w,w,A3.IB,w,w,w)],o),B.n,w,B.d,B.e,0,B.i),1),A.b5(w,w,w,w,P.ea,w,w,new C.d0_(d),w,w,w,"Fechar",w)],o),B.n,w,B.d,B.e,0,w,w)
p=A.a([],o)
for(t=r.length,q=this.a,x=0;x<r.length;r.length===t||(0,A.I)(r),++x)B.c.v(p,A.a([q.bhT(u,r[x],new C.d00(e)),B.z],o))
return new A.ac(w,v.a.b*0.9,A.x(A.a([new A.B(D.a0c,s,w),E.oL,A.Z(A.bn(!0,w,p,w,w,D.b3Z,w,w,B.B,!1),1)],o),B.j,w,B.d,B.e,0,B.i),w)},
$S:593}
C.d0_.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.d00.prototype={
$0(){return this.a.$1(new C.d_Z())},
$S:0}
C.d_Z.prototype={
$0(){},
$S:0}
C.d0h.prototype={
$0(){var x=0,w=A.l(y.H),v=this
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:x=2
return A.b(v.a.Ns(v.b,v.c),$async$$0)
case 2:v.d.$0()
return A.j(null,w)}})
return A.k($async$$0,w)},
$S:2}
C.d0i.prototype={
$0(){return this.a.aEi(this.b,this.c,"tese")},
$S:0}
C.d0j.prototype={
$0(){return this.a.aEi(this.b,this.c,"ementa")},
$S:0}
C.d0k.prototype={
$0(){var x,w,v,u=this.b,t=A.a([u.b,u.x,u.c,u.gw7()],y.s)
if(u.grf().length!==0)t.push("TESE:\n"+u.grf())
x=u.r
w=x.length!==0
if((w?x:u.d).length!==0)t.push("EMENTA:\n"+(w?x:u.d))
v=new A.R(t,new C.d0g(),y.U).a3(0,"\n\n")
u=this.a.c
u.toString
C.apO(u,v)},
$S:0}
C.d0g.prototype={
$1(d){return d.length!==0},
$S:1}
C.d03.prototype={
$1(d){var x=this,w=x.a,v=C.ecX(w.gvg())
w=w.a.d
w=A.kE(w,0,w.length,B.aU,!1)
return new C.S8(x.b,x.c,x.d,v,B.b.q(A.a6(w,"Art.","")),null)},
$S:z+7}
C.c0Y.prototype={
$1(d){var x=A.T("\\s+",!0,!1,!1,!1)
return B.b.q(A.a6(d,x," ")).toLowerCase()},
$S:7}
C.c0V.prototype={
$0(){var x=this.a
x.e=!0
x.d=null},
$S:0}
C.c0W.prototype={
$0(){var x="explicacao",w=this.a,v=this.b
w.d=C.vb(v.h(0,x)).length===0?"Sem explica\xe7\xe3o dispon\xedvel.":C.vb(v.h(0,x))
w.e=!1},
$S:0}
C.c0X.prototype={
$0(){return this.a.e=!1},
$S:0}
C.c1_.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.c10.prototype={
$0(){return C.Mg(this.a.z)},
$S:0}
C.c11.prototype={
$0(){var x=this.b,w=A.a([x.b,x.x,x.c,x.gw7()],y.s),v=this.a
if(v.gQI())w.push("TESE:\n"+x.grf())
if(v.gQH()){v=x.r
w.push("EMENTA:\n"+(v.length!==0?v:x.d))}C.apO(this.c,new A.R(w,new C.c0Z(),y.U).a3(0,"\n\n"))},
$S:0}
C.c0Z.prototype={
$1(d){return d.length!==0},
$S:1}
C.dBm.prototype={
$0(){return A.dp(this.a)},
$S:0}
C.dfv.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.dfw.prototype={
$0(){return this.a.d=A.a([],y.B)},
$S:0}
C.dfC.prototype={
$1(d){var x=this.a
return x.length===0||B.b.k(d.e.toLowerCase(),x)||B.b.k(d.c.toLowerCase(),x)||B.b.k(d.d.toLowerCase(),x)},
$S:z+8}
C.dfD.prototype={
$1(d){var x=this.a
return x.l(new C.dfB(x,d))},
$S:3}
C.dfB.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.dfz.prototype={
$0(){var x=this.a
return x.l(new C.dfy(x,this.b))},
$S:0}
C.dfy.prototype={
$0(){var x=this.a.f,w=this.b
if(x.k(0,w))x.H(0,w)
else x.E(0,w)},
$S:0}
C.dfA.prototype={
$0(){var x=this.a,w=x.c
w.toString
x=A.bk(new C.dfx(x,this.b,this.c),null,y.z)
return A.ad(w,!1).ai(x)},
$S:0}
C.dfx.prototype={
$1(d){var x=this.a,w=x.a.c,v=this.b,u=this.c,t=J.P(v),s=t.h(v,u)
u=t.h(v,u)
x.a.toString
return new C.R3(w.toUpperCase(),s.f,u,null,null,null)},
$S:z+9}
C.dfo.prototype={
$0(){var x=this.b
x.d=this.a.a
x.e=!1},
$S:0}
C.dfp.prototype={
$0(){return this.a.e=!1},
$S:0}
C.dfl.prototype={
$0(){var x=this.a
x.r=!0
x.w=null},
$S:0}
C.dfm.prototype={
$0(){var x=this.a
x.f=this.b
x.r=!1},
$S:0}
C.dfn.prototype={
$0(){var x=this.a
x.w="Falha ao carregar ac\xf3rd\xe3os"
x.f=A.a([],y.C)
x.r=!1},
$S:0}
C.dfu.prototype={
$0(){return this.a.Bv(!0)},
$S:0}
C.dfq.prototype={
$0(){return this.a.Bv(!0)},
$S:0}
C.dfr.prototype={
$0(){return C.Mg(this.a.r)},
$S:0}
C.dfs.prototype={
$0(){return this.a.b8f(J.w(this.b,this.c))},
$S:0}
C.dft.prototype={
$0(){return C.Mg(this.a.r)},
$S:0}
C.dfk.prototype={
$1(d){return new C.S6(this.a,null)},
$S:z+10}
C.c0g.prototype={
$1(d){var x=this.a.h(0,d)
return(x==null?"":x).length!==0},
$S:1}
C.c0h.prototype={
$1(d){return A.n(D.cXU.h(0,d))+"\n\n"+A.n(this.a.h(0,d))},
$S:7}
C.c0f.prototype={
$1(d){return new A.jQ(new C.c0e(this.a,this.b,this.c),null)},
$S:72}
C.c0e.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=y.p,i=A.a([],j)
for(x=this.b,w=A.N(x).i("bp<2>"),v=this.a,u=0;u<4;++u){t={}
s=D.ckR[u]
t.a=null
r=t.a=s.a
q=r==="all"
if(q)p=new A.bp(x,w).aO(0,new C.c04())
else{p=x.h(0,r)
p.toString}t=p?new C.c05(t,v,d,x):k
p=new A.ap(16,16)
o=new A.as(D.oD,1,B.D,-1)
if(q)q=new A.bp(x,w).aO(0,new C.c06())
else{q=x.h(0,r)
q.toString}q=q?B.f:B.a2.j(0.45)
i.push(A.cK(k,A.r(B.w,A.d(s.b,k,k,k,k,k,new A.t(!0,q,k,k,k,k,10.5,B.Y,k,0.6,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),B.I,k,k),B.h,k,k,new A.u(B.y,k,new A.br(o,o,o,o),new A.aB(p,p,p,p),k,k,B.k),k,k,k,k,B.fM,k,k,k),B.G,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,t,k,k,k,k,k,k,k,k,k,k,!1,B.aJ))}i=A.a([D.aAw,B.aa,D.aAB,B.K,A2.uc(3.4,i,2,8,k,k,8,B.d5,!0),B.K,D.aAz,B.M],j)
for(w=["ementa","tema","tese"],t=w.length,s=this.c,u=0;u<t;++u){n=w[u]
q=x.h(0,n)
q.toString
q=q?new C.c07(e,s,n):k
p=new A.ap(16,16)
o=new A.as(D.oD,1,B.D,-1)
m=s.h(0,n)
l=x.h(0,n)
l.toString
m=Ab.dPe(B.aj,k,k,l?new C.c08(e,s,n):k,k,!1,m,k)
l=x.h(0,n)
l.toString
l=l?B.f:B.a2.j(0.45)
m=A.a([m,A.d(n.toUpperCase(),k,k,k,k,k,new A.t(!0,l,k,k,k,k,11,B.Y,k,0.8,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k)],j)
l=x.h(0,n)
l.toString
if(!l)B.c.v(m,A.a([B.bF,D.ela],j))
B.c.v(i,A.a([A.cK(k,A.r(k,new A.aU(B.E,B.d,B.e,B.j,k,B.i,k,0,m,k),B.h,k,k,new A.u(B.y,k,new A.br(o,o,o,o),new A.aB(p,p,p,p),k,k,B.k),k,k,k,k,A7.m8,k,k,k),B.G,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,q,k,k,k,k,k,k,k,k,k,k,!1,B.aJ),B.ah],j))}i.push(B.M)
w=A.N(s).i("bp<2>")
x=new A.bp(s,w).aO(0,new C.c09())?new C.c0a(v,d,s,x):k
v=new A.bp(s,w).aO(0,new C.c0b())?B.jb:D.YW
t=A.p(16)
q=A.al(A0.dq,new A.bp(s,w).aO(0,new C.c0c())?B.f:B.a2,k,k,k,16)
i.push(A.cK(k,A.r(B.w,A.M(A.a([q,B.O,A.d("COPIAR SELE\xc7\xc3O",k,k,k,k,k,A.af(k,k,new A.bp(s,w).aO(0,new C.c0d())?B.f:B.a2,k,k,k,k,k,k,k,k,12,k,k,B.Y,k,k,!0,k,0.8,k,k,k,k,k,k),k,k,k)],j),B.j,k,B.d,B.F,0,k,k),B.h,k,k,new A.u(v,k,k,t,k,k,B.k),k,48,k,k,k,k,k,k),B.G,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,x,k,k,k,k,k,k,k,k,k,k,!1,B.aJ))
return new A.B(D.b5a,A.x(i,B.j,k,B.d,B.F,0,B.i),k)},
$S:401}
C.c04.prototype={
$1(d){return d},
$S:67}
C.c05.prototype={
$0(){var x,w,v,u,t,s,r,q=this
A.ad(q.c,!1).aH(null)
x=q.a.a
w=y.s
if(x==="all"){x=A.a([],w)
for(w=["ementa","tema","tese"],v=w.length,u=q.d,t=0;t<v;++t){s=w[t]
r=u.h(0,s)
r.toString
if(r)x.push(s)}}else x=A.a([x],w)
q.b.OP(x)},
$S:0}
C.c06.prototype={
$1(d){return d},
$S:67}
C.c07.prototype={
$0(){return this.a.$1(new C.c03(this.b,this.c))},
$S:0}
C.c03.prototype={
$0(){var x=this.a,w=this.b,v=x.h(0,w)
v.toString
v=!v
x.m(0,w,v)
return v},
$S:0}
C.c08.prototype={
$1(d){return this.a.$1(new C.c02(d,this.b,this.c))},
$S:422}
C.c02.prototype={
$0(){var x=this.a===!0
this.b.m(0,this.c,x)
return x},
$S:0}
C.c09.prototype={
$1(d){return d},
$S:67}
C.c0a.prototype={
$0(){var x,w,v,u,t,s,r,q,p=this
A.ad(p.b,!1).aH(null)
x=A.a([],y.s)
for(w=["ementa","tema","tese"],v=w.length,u=p.c,t=p.d,s=0;s<v;++s){r=w[s]
q=u.h(0,r)
q.toString
if(q){q=t.h(0,r)
q.toString}else q=!1
if(q)x.push(r)}p.a.OP(x)},
$S:0}
C.c0b.prototype={
$1(d){return d},
$S:67}
C.c0c.prototype={
$1(d){return d},
$S:67}
C.c0d.prototype={
$1(d){return d},
$S:67}
C.c0i.prototype={
$0(){return C.Mg(this.a.x)},
$S:0}
C.c0j.prototype={
$0(){var x=this.a,w=x.z
return C.Mg(w.length!==0?w:x.x)},
$S:0}
C.dqW.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.dqX.prototype={
$0(){return this.a.d=A.a([],y.t)},
$S:0}
C.dr_.prototype={
$1(d){var x=this.a
return x.length===0||B.b.k(d.d.toLowerCase(),x)||B.b.k(d.e.toLowerCase(),x)||B.b.k(""+d.c,x)},
$S:z+12}
C.dr0.prototype={
$0(){return A.dp(this.a)},
$S:0}
C.dr1.prototype={
$1(d){var x=this.a
return x.l(new C.dqZ(x,d))},
$S:3}
C.dqZ.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.dqY.prototype={
$0(){return this.a.b8X(this.b)},
$S:0}
C.dqV.prototype={
$1(d){var x=this.a.a.c,w=x.toUpperCase()==="STJ"?B.cD:B.jG
return new C.St(x.toUpperCase(),this.b,w,null,null)},
$S:z+13}
C.cau.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cav.prototype={
$0(){return this.a.d=A.a([],y.h)},
$S:0}
C.cax.prototype={
$1(d){var x=this.a
return x.length===0||B.b.k(d.d.toLowerCase(),x)||B.b.k(d.e.toLowerCase(),x)},
$S:z+14}
C.cay.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.caz.prototype={
$1(d){var x=this.a
return x.l(new C.caw(x,d))},
$S:3}
C.caw.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.bYN.prototype={
$0(){var x=0,w=A.l(y.H),v,u=this,t
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:t=u.b
x=3
return A.b(A.nL(new A.mw(""+t.c+". "+t.d)),$async$$0)
case 3:t=u.a
if(t.c==null){x=1
break}t.l(new C.bYL(t))
A.fK(B.qE,new C.bYM(t),y.H)
case 1:return A.j(v,w)}})
return A.k($async$$0,w)},
$S:2}
C.bYL.prototype={
$0(){return this.a.e=!0},
$S:0}
C.bYM.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new C.bYJ(x))},
$S:12}
C.bYJ.prototype={
$0(){return this.a.e=!1},
$S:0}
C.bYO.prototype={
$0(){var x=this.a
return x.l(new C.bYK(x))},
$S:0}
C.bYK.prototype={
$0(){var x=this.a
return x.d=!x.d},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u
x(C,"eO3","esQ",15)
x(C,"eO4","exp",16)
x(C,"eO5","exq",17)
var v
w(v=C.ag9.prototype,"gboW","a0_",1)
w(v,"gbea","Za",1)
w(C.ag6.prototype,"gb8P","b8Q",11)})();(function inheritance(){var x=a.inheritMany
x(A.Q,[C.Is,C.vT,C.a8A,C.ux,C.a48,C.FB,C.FC])
x(A.c0,[C.bkk,C.dKH,C.dKI,C.dKJ,C.dKK,C.dMQ,C.dLk,C.d0v,C.d0w,C.d0m,C.d0n,C.d0p,C.d0q,C.d0s,C.d0b,C.d0c,C.d02,C.d0g,C.d03,C.c0Y,C.c0Z,C.dfC,C.dfD,C.dfx,C.dfk,C.c0g,C.c0h,C.c0f,C.c04,C.c06,C.c08,C.c09,C.c0b,C.c0c,C.c0d,C.dr_,C.dr1,C.dqV,C.cax,C.caz])
x(A.cm,[C.dDq,C.d08,C.d09,C.d0a,C.d04,C.d05,C.d07,C.d06,C.d0l,C.d0u,C.d0t,C.d0d,C.d0f,C.d0e,C.d0_,C.d00,C.d_Z,C.d0h,C.d0i,C.d0j,C.d0k,C.c0V,C.c0W,C.c0X,C.c1_,C.c10,C.c11,C.dBm,C.dfv,C.dfw,C.dfB,C.dfz,C.dfy,C.dfA,C.dfo,C.dfp,C.dfl,C.dfm,C.dfn,C.dfu,C.dfq,C.dfr,C.dfs,C.dft,C.c05,C.c07,C.c03,C.c02,C.c0a,C.c0i,C.c0j,C.dqW,C.dqX,C.dr0,C.dqZ,C.dqY,C.cau,C.cav,C.cay,C.caw,C.bYN,C.bYL,C.bYM,C.bYJ,C.bYO,C.bYK])
x(A.cM,[C.dLl,C.d0o,C.d0r,C.d01,C.c0e])
x(A.Y,[C.Kr,C.S8,C.KO,C.R3,C.S6,C.L2,C.St,C.afw])
x(A.a7,[C.aU9,C.ag9,C.aUp,C.aUo,C.ag6,C.aUG,C.aL6,C.aHB])})()
A.bE(b.typeUniverse,JSON.parse('{"S8":{"Y":[],"m":[]},"R3":{"Y":[],"m":[]},"S6":{"Y":[],"m":[]},"St":{"Y":[],"m":[]},"afw":{"Y":[],"m":[]},"Kr":{"Y":[],"m":[]},"aU9":{"a7":["Kr"]},"ag9":{"a7":["S8"]},"KO":{"Y":[],"m":[]},"aUp":{"a7":["KO"]},"aUo":{"a7":["R3"]},"ag6":{"a7":["S6"]},"L2":{"Y":[],"m":[]},"aUG":{"a7":["L2"]},"aL6":{"a7":["St"]},"aHB":{"a7":["afw"]}}'))
var y=(function rtii(){var x=A.K
return{C:x("q<a48>"),O:x("q<F>"),R:x("q<fT>"),a:x("q<vT>"),G:x("q<Is>"),E:x("q<L<+(c,o)>>"),Y:x("q<V<c,@>>"),B:x("q<ux>"),D:x("q<+(c,L<ux>)>"),L:x("q<+(c,c)>"),m:x("q<+(c,o)>"),s:x("q<c>"),t:x("q<FB>"),h:x("q<FC>"),n:x("q<bm>"),p:x("q<m>"),S:x("q<pY>"),_:x("q<o>"),Z:x("a8A"),T:x("L<a48>"),I:x("L<V<c,@>>"),Q:x("L<ux>"),j:x("L<@>"),f:x("V<@,@>"),w:x("d7"),K:x("Q"),k:x("ux"),F:x("qV"),N:x("c"),y:x("FB"),W:x("FC"),M:x("R<vT>"),U:x("R<c>"),q:x("ff"),v:x("C"),z:x("@"),r:x("o"),g:x("L<@>?"),X:x("Q?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.edw=new A.E("Copiar ac\xf3rd\xe3o",null,L.ef,null,null,null,null,null,null,null,null)
D.aAw=new A.bV(B.a8,null,null,D.edw,null)
D.Ty=new A.t(!0,B.aj,null,null,null,null,10,B.Y,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.egC=new A.E("OU SELECIONE O QUE QUISER",null,D.Ty,null,null,null,null,null,null,null,null)
D.aAz=new A.bV(B.a8,null,null,D.egC,null)
D.e9_=new A.E("Escolha uma op\xe7\xe3o r\xe1pida ou marque as partes que deseja copiar.",null,B.by,null,null,null,null,null,null,null,null)
D.aAB=new A.bV(B.a8,null,null,D.e9_,null)
D.aGA=new A.aB(B.aA,B.aA,Y.RL,Y.RL)
D.oD=new A.F(1,0.16470588235294117,0.16470588235294117,0.1803921568627451,B.p)
D.Bl=new A.as(D.oD,1,B.D,-1)
D.aHU=new A.ay(120,1/0,0,1/0)
D.aSk=new A.F(1,0.054901960784313725,0.47843137254901963,0.3333333333333333,B.p)
D.aTd=new A.F(1,0.043137254901960784,0.3607843137254902,0.25098039215686274,B.p)
D.c01=x([D.aSk,D.aTd,U.Yo],y.O)
D.bZ3=new A.aY(B.aO,B.b2,B.Q,D.c01,B.dx,null)
D.aIt=new A.u(null,null,null,B.eS,null,D.bZ3,B.k)
D.VU=new A.as(E.jH,1,B.D,-1)
D.aHg=new A.br(D.VU,B.A,B.A,B.A)
D.Wq=new A.u(null,null,D.aHg,null,null,null,B.k)
D.aHe=new A.br(B.A,B.A,D.VU,B.A)
D.aJd=new A.u(B.L,null,D.aHe,null,null,null,B.k)
D.aJs=new A.u(B.y,null,null,null,null,null,B.ad)
D.Xv=new A.hJ(2.2,null,null,null,null,B.aj,null,null,null,null)
D.Xn=new A.cU(B.w,null,null,D.Xv,null)
D.eh8=new A.E("Nenhuma tese encontrada.",null,N.wu,null,null,null,null,null,null,null,null)
D.aPG=new A.cU(B.w,null,null,D.eh8,null)
D.aQR=new A.hJ(2.4,null,null,null,null,B.aj,null,null,null,null)
D.dP6=new A.ac(22,22,D.aQR,null)
D.enp=new A.E("Consultando Corpus927\u2026",null,B.bM,null,null,null,null,null,null,null,null)
D.cpB=x([D.dP6,B.ae,D.enp],y.p)
D.dIF=new A.aU(B.E,B.d,B.F,B.j,null,B.i,null,0,D.cpB,null)
D.aPW=new A.cU(B.w,null,null,D.dIF,null)
D.buA=new A.a4(U.O4,32,B.f,null,null,null)
D.aQo=new A.cU(B.w,null,null,D.buA,null)
D.xs=new A.F(1,0.2,0.2,0.2196078431372549,B.p)
D.YW=new A.F(1,0.10196078431372549,0.10196078431372549,0.10980392156862745,B.p)
D.edB=new A.E("Tema n\xe3o encontrado",null,B.he,null,null,null,null,null,null,null,null)
D.eaz=new A.E("Talvez o link esteja quebrado ou a colet\xe2nea tenha sido reimportada.",null,K.f3,B.I,null,null,null,null,null,null,null)
D.cBc=x([D.edB,B.ah,D.eaz],y.p)
D.aXK=new A.ea(B.B,B.d,B.e,B.j,null,B.i,null,0,D.cBc,null)
D.aWf=new A.F(1,0.13333333333333333,0.13333333333333333,0.14901960784313725,B.p)
D.b16=new A.hV(1,null,null,null,D.aWf,null)
D.Me=new A.O(0,0,0,96)
D.a_u=new A.O(10,14,10,14)
D.b39=new A.O(12,12,12,40)
D.b3Z=new A.O(16,14,16,40)
D.a0c=new A.O(20,16,12,14)
D.b55=new A.O(20,16,20,20)
D.b59=new A.O(20,20,20,24)
D.b5a=new A.O(20,20,20,32)
D.a0s=new A.O(24,8,24,32)
D.b15=new A.hV(null,null,null,null,E.jH,null)
D.a0S=new A.aO(1,B.P,D.b15,null)
D.bpX=new A.a4(I.hq,14,null,null,null,null)
D.bqM=new A.a4(B.fu,16,B.ai,null,null,null)
D.brp=new A.a4(B.c_,14,B.aj,null,null,null)
D.bry=new A.a4(B.c_,20,B.aj,null,null,null)
D.bsm=new A.a4(H.hp,14,B.a2,null,null,null)
D.a3b=new A.a4(B.cX,18,B.a2,null,null,null)
D.btr=new A.a4(B.c_,16,B.aj,null,null,null)
D.btJ=new A.a4(I.hq,null,B.f,null,null,null)
D.buY=new A.a4(B.c7,14,B.a2,null,null,null)
D.bno=new A.ag(61099,"MaterialIcons",!1)
D.bvc=new A.a4(D.bno,10,Z.bC,null,null,null)
D.bwn=new A.a4(B.c_,20,B.ai,null,null,null)
D.bwu=new A.a4(I.hq,18,B.f,null,null,null)
D.bwS=new A.a4(B.bY,18,B.f,null,null,null)
D.aRy=new A.F(1,0.1803921568627451,0.06274509803921569,0.396078431372549,B.p)
D.a5K=x([B.cD,B.xv,D.aRy],y.O)
D.aTW=new A.F(1,0.027450980392156862,0.34901960784313724,0.5215686274509804,B.p)
D.a8P=x([B.jG,D.aTW,B.Yy],y.O)
D.dyR=new A.X("ementa","S\xd3 A EMENTA")
D.dul=new A.X("tema","S\xd3 O TEMA")
D.dvQ=new A.X("tese","S\xd3 A TESE")
D.dzl=new A.X("all","OS TR\xcaS (EMENTA + TEMA + TESE)")
D.ckR=x([D.dyR,D.dul,D.dvQ,D.dzl],y.L)
D.PU=x([],y.a)
D.cub=x([],y.B)
D.cu8=x([],y.t)
D.cua=x([],y.h)
D.ctW=x([],y.m)
D.d8b={ementa:0,tema:1,tese:2}
D.cXU=new A.a2(D.d8b,["EMENTA","TEMA","TESE"],A.K("a2<c,c>"))
D.deu=new A.B(O.oP,D.Xn,null)
D.deK=new A.B(B.bc,B.oo,null)
D.SM=new A.ac(20,20,D.Xv,null)
D.eml=new A.E("Carregando tema\u2026",null,B.bM,null,null,null,null,null,null,null,null)
D.c_C=x([D.SM,B.ae,D.eml],y.p)
D.dI1=new A.aU(B.E,B.am,B.e,B.j,null,B.i,null,0,D.c_C,null)
D.df9=new A.B(O.oP,D.dI1,null)
D.e9V=new A.E("Nenhuma edi\xe7\xe3o publicada ainda.",null,N.wu,B.I,null,null,null,null,null,null,null)
D.dfk=new A.B(R.a_m,D.e9V,null)
D.elR=new A.E("Carregando colet\xe2neas\u2026",null,B.bM,null,null,null,null,null,null,null,null)
D.cxJ=x([D.SM,B.ae,D.elR],y.p)
D.dI7=new A.aU(B.E,B.am,B.e,B.j,null,B.i,null,0,D.cxJ,null)
D.dfo=new A.B(O.oP,D.dI7,null)
D.e8d=new A.E("Sem conte\xfado detalhado dispon\xedvel.",null,B.bM,B.I,null,null,null,null,null,null,null)
D.dfU=new A.B(S.un,D.e8d,null)
D.dtF=new A.X("",12)
D.dv1=new A.X("",11)
D.dzp=new A.X("Pesquisas Prontas, STF","Temas organizados pelo Supremo Tribunal Federal")
D.dzN=new A.X("Pesquisas Prontas, STJ","Colet\xe2neas tem\xe1ticas do Superior Tribunal de Justi\xe7a")
D.aQH=new A.hJ(2,null,null,null,null,B.ai,null,null,null,null)
D.dOj=new A.ac(16,16,D.aQH,null)
D.e9H=new A.E("A IA est\xe1 preparando a explica\xe7\xe3o\u2026",null,W.mL,null,null,null,null,null,null,null,null)
D.c9f=x([D.dOj,B.ae,D.e9H],y.p)
D.dHY=new A.aU(B.E,B.d,B.e,B.j,null,B.i,null,0,D.c9f,null)
D.d6D={de:0,da:1,do:2,das:3,dos:4,e:5}
D.dLq=new A.c5(D.d6D,6,A.K("c5<c>"))
D.dO7=new A.ac(44,null,null,null)
D.aQU=new A.hJ(2.2,null,null,null,null,B.f,null,null,null,null)
D.dOm=new A.ac(20,20,D.aQU,null)
D.dUe=new A.t(!0,B.f,null,null,null,null,13.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dUg=new A.t(!0,B.C,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dVM=new A.t(!0,B.f,null,null,null,null,14,B.q,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dVP=new A.t(!0,Z.bC,null,null,null,null,9,B.Y,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dWn=new A.t(!0,A_.fH,null,null,null,null,10.5,B.Y,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aUZ=new A.F(1,0.00784313725490196,0.17254901960784313,0.13333333333333333,B.p)
D.dYe=new A.t(!0,D.aUZ,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e_E=new A.t(!0,B.a2,null,null,null,null,11,B.Y,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.awp=new A.t(!0,B.f,null,null,null,null,18,B.ao,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5t=new A.t(!0,A_.fH,null,null,null,null,10.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5M=new A.t(!0,B.cu,null,null,null,null,null,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eaj=new A.E("Nenhum ac\xf3rd\xe3o extra\xeddo",null,B.hU,null,null,null,null,null,null,null,null)
D.e4Q=new A.t(!0,B.dL,null,null,null,null,13,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ecH=new A.E("Erro ao carregar ac\xf3rd\xe3os",null,D.e4Q,null,null,null,null,null,null,null,null)
D.dZB=new A.t(!0,B.f,null,null,null,null,24,B.fe,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.edU=new A.E("JURISPRUD\xcaNCIA EM TESES",null,D.dZB,B.I,null,null,null,null,null,null,null)
D.een=new A.E("O portal oficial do Corpus927 (ENFAM/STJ) est\xe1 temporariamente inst\xe1vel ou fora do ar. Consulte as decis\xf5es e ac\xf3rd\xe3os para este artigo diretamente nos tribunais:",null,F.TN,null,null,null,null,null,null,null,null)
D.eic=new A.E("Nenhum tema dispon\xedvel ainda",null,B.he,null,null,null,null,null,null,null,null)
D.eig=new A.E("Jurisprud\xeancia",null,B.is,null,null,null,null,null,null,null,null)
D.dXJ=new A.t(!0,B.bb,null,null,null,null,11,B.Y,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ekd=new A.E("EXPLICA\xc7\xc3O DA IA",null,D.dXJ,null,null,null,null,null,null,null,null)
D.ela=new A.E("indispon\xedvel",null,Ad.pM,null,null,null,null,null,null,null,null)
D.ema=new A.E("A jurisprud\xeancia da Constitui\xe7\xe3o Federal (e de algumas leis) n\xe3o \xe9 indexada pelo Corpus927. Consulte diretamente os portais oficiais do STF e STJ para este artigo:",null,F.TN,null,null,null,null,null,null,null,null)
D.emM=new A.E("Voc\xea ainda pode consultar diretamente no portal oficial.",null,B.by,B.I,null,null,null,null,null,null,null)})()};
(a=>{a["PaEdS7Vti9GObpT6+z9y2YsVpOE="]=a.current})($__dart_deferred_initializers__);