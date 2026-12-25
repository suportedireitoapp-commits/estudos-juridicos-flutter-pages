((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,H,S,O,A5,A6,P,Q,G,T,I,A7,A8,A9,C={
jV(d){var x=d==null?null:B.b.q(J.a3(d))
return x==null?"":x},
aYq(d){var x
if(typeof d=="number")x=B.l.a8(d)
else{x=A.b7(C.jV(d),null)
if(x==null)x=0}return x},
eqA(d){var x,w,v,u,t=C.jV(d.h(0,"id")),s=C.jV(d.h(0,"titulo")),r=C.jV(d.h(0,"numero_processo")),q=C.jV(d.h(0,"conteudo")),p=A.a([],y.s),o=y.g.a(d.h(0,"teses"))
o=J.aj(o==null?B.da:o)
while(o.t()){x=o.gC(o)
w=x==null?null:B.b.q(J.a3(x))
p.push(w==null?"":w)}o=y.U
p=A.G(new A.R(p,new C.bko(),o),o.i("J.E"))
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
C.aYq(s.h(d,"ordem"))
return new C.ux(r,x,w,v,u,t)},
exp(d){var x,w,v,u=J.P(d)
C.jV(u.h(d,"id"))
C.jV(u.h(d,"tribunal"))
x=C.aYq(u.h(d,"edicao"))
w=C.jV(u.h(d,"titulo"))
v=C.jV(u.h(d,"ramo"))
C.jV(u.h(d,"data_publicacao"))
return new C.FC(x,w,v,C.aYq(u.h(d,"total_teses")))},
exq(d){var x=J.P(d)
C.jV(x.h(d,"id"))
C.aYq(x.h(d,"edicao"))
return new C.FD(C.aYq(x.h(d,"numero")),C.jV(x.h(d,"tese")),C.jV(x.h(d,"julgados")))},
ecX(d){var x,w,v,u,t,s,r,q
if(d.length===0)return""
if(!B.b.k(d,"_")){x=A.S("[a-z\xe0\xe1\xe2\xe3\xe9\xea\xed\xf3\xf4\xf5\xfa\xe7]",!0,!1,!1,!1)
x=x.b.test(d)}else x=!1
if(x)return d
x=y.s
w=y.U
v=A.G(new A.R(A.a(d.split("_"),x),new C.dKG(),w),w.i("J.E"))
if(v.length===0)return d
u=new C.dKH()
t=new C.dKI()
s=A.a([],x)
for(r=0;r<v.length;++r){q=v[r]
if(u.$1(q)&&r===0)s.push(q)
else if(D.dLr.k(0,q.toLowerCase()))s.push(q.toLowerCase())
else s.push(t.$1(q))}if(u.$1(B.c.gN(s))&&s.length>1)return B.c.gN(s)+", "+A.c3(s,1,null,y.N).a3(0," ")
return B.c.a3(s," ")},
aZb(d,e,f){var x=A.hH(1,B.b.q('"art. '+f+'" '+e),B.aU,!0)
switch(d){case"stf":return"https://jurisprudencia.stf.jus.br/pages/search?base=acordaos&sinonimo=true&plural=true&page=1&pageSize=10&queryString="+x+"&sort=_score&sortBy=desc"
case"stj":return"https://scon.stj.jus.br/SCON/pesquisar.jsp?b=ACOR&livre="+x
default:return"https://www.jusbrasil.com.br/jurisprudencia/busca?q="+x}},
eII(d){var x,w,v,u,t,s,r,q=A.H(y.N,y.Q)
for(x=d.length,w=0;w<d.length;d.length===x||(0,A.I)(d),++w){v=d[w]
J.bf(q.bm(0,v.c,new C.dDr()),v)}x=q.$ti.i("bs<1>")
u=A.G(new A.bs(q,x),x.i("J.E"))
B.c.ew(u)
x=A.a([],y.D)
for(t=u.length,w=0;w<u.length;u.length===t||(0,A.I)(u),++w){s=u[w]
r=q.h(0,s)
r.toString
x.push(new A.Y(s,r))}return x},
eek(d){return B.b.q(A.fX(d,A.S("\\*\\*([^*]+)\\*\\*",!0,!1,!1,!1),new C.dMQ(),null))},
eed(d){var x,w,v,u,t,s,r,q=d.Q
q=q.length!==0?q:d.w
x=B.b.q(q)
q=y.N
w=A.a5(["ementa","","tema","","tese",""],q,q)
if(x.length===0)return w
for(q=A.S("\\*\\*(Ementa|Tema|Tese)\\*\\*\\s*([\\s\\S]*?)(?=\\n\\s*\\*\\*(?:Ementa|Tema|Tese)\\*\\*|$)",!1,!1,!1,!1).i_(0,x),q=new A.o4(q.a,q.b,q.c),v=y.F,u=!1;q.t();u=!0){t=q.d
s=(t==null?v.a(t):t).b
r=s[1].toLowerCase()
s=s[2]
s.toString
w.m(0,r,C.eek(s))}if(!u)w.m(0,"ementa",C.eek(x))
return w},
eT8(d){var x,w,v,u,t=null,s=B.b.dt(d,A.S("(\\*\\*[^*]+\\*\\*)",!0,!1,!1,!1)),r=A.a([],y.n)
for(x=s.length,w=0;w<s.length;s.length===x||(0,A.I)(s),++w){v=s[w]
if(B.b.O(v,"**")&&B.b.cK(v,"**")&&v.length>4){u=B.b.Z(v,2,v.length-2)
r.push(new A.bl(u,t,t,B.a3,t,t,t,t,t,t,D.e5N))}else if(v.length!==0)r.push(new A.bl(v,t,t,B.a3,t,t,t,t,t,t,t))}return A.eF(A.bz(r,t,t,t,t,t,t,t,t,t,t),t,t,t,A.af(t,t,B.f.j(0.9),t,t,t,t,t,t,t,t,12.5,t,t,t,t,1.6,!0,t,t,t,t,t,t,t,t),t)},
ePv(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=new C.dLj(),k=new C.dLk(),j=A.a([new A.Y(e,16),D.dtG],y.m)
for(x=d.length,w=0;w<d.length;d.length===x||(0,A.I)(d),++w){v=d[w]
u=B.b.q(v.b)
if(u.length===0)continue
j.push(new A.Y(v.a.toUpperCase(),11))
for(v=k.$2(u,92),u=v.length,t=0;t<v.length;v.length===u||(0,A.I)(v),++t)j.push(new A.Y(v[t],11))
j.push(D.dv2)}s=A.a([],y.E)
for(r=0;x=j.length,r<x;r=q){q=r+46
s.push(B.c.dV(j,r,q>x?x:q))}if(s.length===0)s.push(D.ctV)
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
bko:function bko(){},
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
FC:function FC(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.r=g},
FD:function FD(d,e,f){this.c=d
this.d=e
this.e=f},
dKG:function dKG(){},
dKH:function dKH(){},
dKI:function dKI(){},
dKJ:function dKJ(){},
dDr:function dDr(){},
dMQ:function dMQ(){},
dLj:function dLj(){},
dLk:function dLk(){},
vb(d){var x=d==null?null:B.b.q(J.a3(d))
return x==null?"":x},
dU1(d){var x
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
return A.b(A.nL(new A.mv(e)),$async$apO)
case 2:if(d.e!=null)d.a_(y.q).f.aJ(A.cI(null,null,null,null,null,B.v,null,A.d("Copiado",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
return A.j(null,w)}})
return A.k($async$apO,w)},
GA(d){var x=0,w=A.l(y.I),v,u,t,s,r,q,p,o
var $async$GA=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:x=3
return A.b(d.aF(0,B.CV),$async$GA)
case 3:p=f
o=A.a([],y.Y)
for(u=J.aj(y.j.a(p)),t=y.f,s=y.N,r=y.z;u.t();){q=u.gC(u)
if(t.b(q))o.push(J.cY(q,s,r))}v=o
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$GA,w)},
dB0(d){var x,w,v,u,t=y.f
if(t.b(d))return J.cY(d,y.N,y.z)
if(typeof d=="string"&&d.length!==0)try{x=B.S.bx(0,d,null)
if(t.b(x)){t=J.cY(x,y.N,y.z)
return t}}catch(u){w=A.a1(u)
v=A.ak(u)}return B.bH},
U0(d,e,f,g,h,i,j){return C.eKa(d,e,f,g,h,i,j)},
eKa(b3,b4,b5,b6,b7,b8,b9){var x=0,w=A.l(y.Z),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2
var $async$U0=A.h(function(c0,c1){if(c0===1){t.push(c1)
x=u}for(;;)switch(x){case 0:a8=A.kF(b7,0,b7.length,B.aU,!1)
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
return A.b(C.GA(d.a0("jurisprudencia_leis_map").aD(0,"corpus_lei_id, nome_exibicao, ativo").j3("slug_local",a1)),$async$U0)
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
return A.b(C.GA(a0.a0("vade_mecum_leis").aD(0,"slug, nome, numero_lei, ano_lei").jO("slug.eq."+b9+",tabela_nome.eq."+b9).bB(1)),$async$U0)
case 11:p=c1
if(J.cf(p))q=J.eK(p)
a0=q
if(C.vb(a0==null?null:J.w(a0,"nome")).length!==0){a0=q
a3=C.vb(a0==null?null:J.w(a0,"nome"))}else a3=s
o=a3
a0=q
if(C.vb(a0==null?null:J.w(a0,"numero_lei")).length!==0){a0=q
a4=C.vb(a0==null?null:J.w(a0,"numero_lei"))}else{a0=A.S("\\d[\\d.]*",!0,!1,!1,!1).br(b3)
a4=a0==null?null:a0.b[0]}n=a4
d=d.b.ax
d===$&&A.f()
a0=q
a0=a0==null?null:J.w(a0,"ano_lei")
x=12
return A.b(d.qX("corpus927-descobrir",A.a5(["slug_local",b9,"nome",o,"numero_lei",n,"ano_lei",a0,"apply",!0],a8,y.z)).aF(0,B.lh),$async$U0)
case 12:m=c1
l=C.dB0(m.a)
k=J.w(l,"matched")
if(J.A(J.w(l,"confident"),!0)&&y.f.b(k)){r=C.dU1(J.w(k,"corpus_lei_id"))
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
r=C.dU1(d.h(a2,"corpus_lei_id"))
if(C.vb(d.h(a2,"nome_exibicao")).length!==0)s=C.vb(d.h(a2,"nome_exibicao"))
case 5:j=A.au(a8)
u=14
d=$.b_().b
d===$&&A.f()
x=17
return A.b(C.GA(d.a0("jurisprudencia_favoritos").aD(0,"corpus_item_id").a9("slug_local",b9).a9("numero_artigo",a9)),$async$U0)
case 17:i=c1
h=A.au(a8)
for(d=J.aj(i);d.t();){g=d.gC(d)
a0=J.w(g,"corpus_item_id")
a0=a0==null?null:B.b.q(J.a3(a0))
if(a0==null)a0=""
J.bf(h,a0)}j=h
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
case 16:if(J.A(r,-1)){v=new C.a8A(s,D.PZ,0,!0,j)
x=1
break}h=$.b_().b
h===$&&A.f()
h=h.ax
h===$&&A.f()
b2=C
x=18
return A.b(h.qX("corpus927-fetch",A.a5(["corpus_lei_id",r,"numero_artigo",a9,"force",b4],a8,y.K)).aF(0,As.a_0),$async$U0)
case 18:l=b2.dB0(c1.a)
if(C.vb(l.h(0,"error")).length!==0)throw A.y(A.aS(C.vb(l.h(0,"error"))))
h=A.a([],y.a)
d=y.g.a(l.h(0,"categorias"))
d=J.aj(d==null?B.da:d)
a0=y.f
a6=y.z
while(d.t()){a7=d.gC(d)
if(a0.b(a7))h.push(C.eqz(J.cY(a7,a8,a6)))}v=new C.a8A(s,h,C.dU1(l.h(0,"total_itens")),!1,j)
x=1
break
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$U0,w)},
dUy(d){var x=null,w=d==="STF"?B.bj:B.aj,v=w.j(0.18),u=A.p(6),t=A.ah(w.j(0.45),1)
return A.r(x,A.d(d,x,x,x,x,x,A.af(x,x,w,x,x,x,x,x,x,x,x,10,x,x,B.Y,x,x,!0,x,1,x,x,x,x,x,x),x,x,x),B.h,x,x,new A.u(v,x,t,u,x,x,B.k),x,x,x,x,B.h5,x,x,x)},
ewz(d,e,f,g,h,i){return new C.Kr(i,g,f,h,e,d,null)},
e9O(d,e,f,g,h,i,j,k,l){var x,w,v,u=null,t=A.ab(e,B.bv,y.w).w,s=y.p,r=A.a([new A.dL(new C.dBn(e),"Voltar",u),A.Z(A.x(A.a([A.d(f.toUpperCase(),u,u,u,u,u,A.af(u,u,B.f.j(0.7),u,u,u,u,u,u,u,u,10,u,u,u,u,u,!0,u,2.4,u,u,u,u,u,u),u,u,u),A.d(l.toUpperCase(),u,u,u,u,u,D.awn,u,u,u)],s),B.j,u,B.d,B.e,0,B.i),1)],s)
if(h!=null){x=i?u:h
w=B.C.j(0.25)
v=i?D.deL:D.bws
r.push(A.cL(u,A.r(u,v,B.h,u,u,new A.u(w,u,u,u,u,u,B.ad),u,44,u,u,u,u,u,44),B.H,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,u,u,u,u,u,u,u,u,!1,B.aJ))}else r.push(D.dO8)
r=A.M(r,B.j,u,B.d,B.e,0,u,u)
x=B.f.j(0.15)
w=A.p(16)
v=A.ah(B.f.j(0.25),1)
w=A.a([A.r(u,A.al(g,B.f,u,u,u,28),B.h,u,u,new A.u(x,u,v,w,u,u,B.k),u,56,u,u,u,u,u,56),B.z,A.d(k,u,u,u,u,u,A5.fk,B.I,u,u)],s)
if(j.length!==0)B.c.v(w,A.a([B.aa,A.d(j,u,u,u,u,u,A.af(u,u,B.f.j(0.85),u,u,u,u,u,u,u,u,14,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),B.I,u,u)],s))
if(d!=null)B.c.v(w,A.a([B.aI,new A.b4(A1.tB,d,u)],s))
return A.r(u,A.x(A.a([new A.B(new A.O(16,t.r.b+12,16,8),r,u),new A.B(D.a0s,A.x(w,B.j,u,B.d,B.e,0,B.i),u)],s),B.j,u,B.d,B.e,0,B.i),B.h,u,u,D.aIr,u,u,u,u,u,u,u,u)},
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
aUb:function aUb(d){var _=this
_.e=_.d=null
_.f=!0
_.r=!1
_.w="todos"
_.x=""
_.y=d
_.c=_.a=null},
d0b:function d0b(d,e){this.a=d
this.b=e},
d0c:function d0c(d,e){this.a=d
this.b=e},
d0d:function d0d(d,e){this.a=d
this.b=e},
d0y:function d0y(d){this.a=d},
d0z:function d0z(){},
d07:function d07(d,e){this.a=d
this.b=e},
d08:function d08(d,e){this.a=d
this.b=e},
d0a:function d0a(d){this.a=d},
d09:function d09(d){this.a=d},
d0p:function d0p(d){this.a=d},
d0o:function d0o(d,e){this.a=d
this.b=e},
d0q:function d0q(d){this.a=d},
d0r:function d0r(){},
d0s:function d0s(d){this.a=d},
d0t:function d0t(){},
d0u:function d0u(){},
d0v:function d0v(){},
d0x:function d0x(d,e){this.a=d
this.b=e},
d0w:function d0w(d,e){this.a=d
this.b=e},
d0e:function d0e(){},
d0f:function d0f(){},
d0g:function d0g(d,e){this.a=d
this.b=e},
d0i:function d0i(d){this.a=d},
d0h:function d0h(d){this.a=d},
d05:function d05(d,e){this.a=d
this.b=e},
d04:function d04(d,e){this.a=d
this.b=e},
d02:function d02(d){this.a=d},
d03:function d03(d){this.a=d},
d01:function d01(){},
d0k:function d0k(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d0l:function d0l(d,e,f){this.a=d
this.b=e
this.c=f},
d0m:function d0m(d,e,f){this.a=d
this.b=e
this.c=f},
d0n:function d0n(d,e){this.a=d
this.b=e},
d0j:function d0j(){},
d06:function d06(d,e,f,g){var _=this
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
c11:function c11(){},
c0Z:function c0Z(d){this.a=d},
c1_:function c1_(d,e){this.a=d
this.b=e},
c10:function c10(d){this.a=d},
c13:function c13(d){this.a=d},
c14:function c14(d){this.a=d},
c15:function c15(d,e,f){this.a=d
this.b=e
this.c=f},
c12:function c12(){},
dBn:function dBn(d){this.a=d},
KO:function KO(d,e){this.c=d
this.a=e},
aUr:function aUr(d){var _=this
_.d=null
_.e=""
_.f=d
_.c=_.a=null},
dfy:function dfy(d,e){this.a=d
this.b=e},
dfz:function dfz(d){this.a=d},
dfF:function dfF(d){this.a=d},
dfG:function dfG(d){this.a=d},
dfE:function dfE(d,e){this.a=d
this.b=e},
dfC:function dfC(d,e){this.a=d
this.b=e},
dfB:function dfB(d,e){this.a=d
this.b=e},
dfD:function dfD(d,e,f){this.a=d
this.b=e
this.c=f},
dfA:function dfA(d,e,f){this.a=d
this.b=e
this.c=f},
R3:function R3(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aUq:function aUq(){var _=this
_.d=null
_.e=!0
_.f=null
_.r=!1
_.c=_.a=_.w=null},
dfr:function dfr(d,e){this.a=d
this.b=e},
dfs:function dfs(d){this.a=d},
dfo:function dfo(d){this.a=d},
dfp:function dfp(d,e){this.a=d
this.b=e},
dfq:function dfq(d){this.a=d},
dfx:function dfx(d){this.a=d},
dft:function dft(d){this.a=d},
dfu:function dfu(d){this.a=d},
dfv:function dfv(d,e,f){this.a=d
this.b=e
this.c=f},
dfw:function dfw(d){this.a=d},
dfn:function dfn(d){this.a=d},
S6:function S6(d,e){this.c=d
this.a=e},
ag6:function ag6(){this.d=$
this.c=this.a=null},
c0k:function c0k(d){this.a=d},
c0l:function c0l(d){this.a=d},
c0j:function c0j(d,e,f){this.a=d
this.b=e
this.c=f},
c0i:function c0i(d,e,f){this.a=d
this.b=e
this.c=f},
c08:function c08(){},
c09:function c09(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
c0a:function c0a(){},
c0b:function c0b(d,e,f){this.a=d
this.b=e
this.c=f},
c07:function c07(d,e){this.a=d
this.b=e},
c0c:function c0c(d,e,f){this.a=d
this.b=e
this.c=f},
c06:function c06(d,e,f){this.a=d
this.b=e
this.c=f},
c0d:function c0d(){},
c0e:function c0e(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
c0f:function c0f(){},
c0g:function c0g(){},
c0h:function c0h(){},
c0m:function c0m(d){this.a=d},
c0n:function c0n(d){this.a=d},
L2:function L2(d,e){this.c=d
this.a=e},
aUI:function aUI(){var _=this
_.d=null
_.e=""
_.c=_.a=null},
dqX:function dqX(d,e){this.a=d
this.b=e},
dqY:function dqY(d){this.a=d},
dr0:function dr0(d){this.a=d},
dr1:function dr1(d){this.a=d},
dr2:function dr2(d){this.a=d},
dr_:function dr_(d,e){this.a=d
this.b=e},
dqZ:function dqZ(d,e){this.a=d
this.b=e},
dqW:function dqW(d,e){this.a=d
this.b=e},
St:function St(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aL8:function aL8(){var _=this
_.d=null
_.e=""
_.c=_.a=null},
cax:function cax(d,e){this.a=d
this.b=e},
cay:function cay(d){this.a=d},
caA:function caA(d){this.a=d},
caB:function caB(d){this.a=d},
caC:function caC(d){this.a=d},
caz:function caz(d,e){this.a=d
this.b=e},
afw:function afw(d,e,f){this.c=d
this.d=e
this.a=f},
aHD:function aHD(){var _=this
_.e=_.d=!1
_.c=_.a=null},
bYR:function bYR(d,e){this.a=d
this.b=e},
bYP:function bYP(d){this.a=d},
bYQ:function bYQ(d){this.a=d},
bYN:function bYN(d){this.a=d},
bYS:function bYS(d){this.a=d},
bYO:function bYO(d){this.a=d}},D,U,V,K,W,Aa,X,F,E,R,Ab,Ac,L,Ad,Ae,Af,Ag,M,Ah,Ai,Y,N,Aj,Ak,Al,Am,An,Z,A_,A0,Ao,Ap,Aq,A1,A2,Ar,As,At,Au,A3,Av,Aw,A4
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
T=c[737]
I=c[739]
A7=c[522]
A8=c[665]
A9=c[322]
C=a.updateHolder(c[9],C)
D=c[728]
U=c[720]
V=c[729]
K=c[487]
W=c[599]
Aa=c[736]
X=c[740]
F=c[735]
E=c[467]
R=c[741]
Ab=c[100]
Ac=c[697]
L=c[413]
Ad=c[489]
Ae=c[742]
Af=c[441]
Ag=c[743]
M=c[578]
Ah=c[369]
Ai=c[370]
Y=c[688]
N=c[731]
Aj=c[408]
Ak=c[744]
Al=c[423]
Am=c[745]
An=c[479]
Z=c[279]
A_=c[340]
A0=c[475]
Ao=c[178]
Ap=c[734]
Aq=c[738]
A1=c[652]
A2=c[217]
Ar=c[730]
As=c[746]
At=c[733]
Au=c[732]
A3=c[360]
Av=c[351]
Aw=c[231]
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
C.FC.prototype={
gaq(){return this.d}}
C.FD.prototype={}
C.Kr.prototype={
K(){return new C.aUb(A.au(y.N))}}
C.aUb.prototype={
gvg(){var x,w=this.d
w=w==null?null:w.a
if(w==null){w=this.a
x=w.e
w=x.length!==0?x:w.c}return w},
a2(){this.a7()
this.HY(!1)},
HY(d){return this.bhf(d)},
bhf(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$HY=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:s.l(new C.d0b(s,d))
u=4
p=s.a
o=p.c
n=p.d
m=p.e
l=p.f
k=p.r
x=7
return A.b(C.U0(p.w,d,k,m,n,l,o),$async$HY)
case 7:j=f
r=j
if(s.c==null){x=1
break}s.l(new C.d0c(s,r))
u=2
x=6
break
case 4:u=3
h=t.pop()
q=A.a1(h)
if(s.c==null){x=1
break}s.l(new C.d0d(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$HY,w)},
bpM(d){var x,w,v=B.b.q(this.x).toLowerCase()
if(v.length===0)return!0
x=!0
if(!B.b.k(d.b.toLowerCase(),v))if(!B.b.k(d.c.toLowerCase(),v)){w=d.d
if(!B.b.k(w.toLowerCase(),v))if(!B.b.k(d.grf().toLowerCase(),v)){x=d.r
x=x.length!==0?x:w
x=B.b.k(x.toLowerCase(),v)}}return x},
gbSI(){var x,w,v,u,t,s=this.d,r=s==null?null:s.b
if(r==null)r=D.PZ
s=A.a([],y.a)
for(x=r.length,w=0;w<r.length;r.length===x||(0,A.I)(r),++w){v=r[w]
u=this.w
if(u==="todos"||u==="favoritos"||v.c===u){u=v.d
t=A.a0(u).i("R<1>")
u=A.G(new A.R(u,new C.d0y(this),t),t.i("J.E"))
s.push(new C.vT(v.a,v.b,v.c,u))}}x=y.M
s=A.G(new A.R(s,new C.d0z(),x),x.i("J.E"))
return s},
gbQG(){var x,w,v,u,t,s=A.H(y.N,y.r),r=this.d
r=r==null?null:r.b
if(r==null)r=D.PZ
x=r.length
w=0
for(;w<r.length;r.length===x||(0,A.I)(r),++w){v=r[w]
u=v.c
t=s.h(0,u)
if(t==null)t=0
s.m(0,u,t+v.d.length)}return s},
Nt(d,e){return this.bbB(d,e)},
bbB(d,e){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$Nt=A.h(function(f,g){if(f===1){t.push(g)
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
return A.b(n.a9("corpus_item_id",p==null?m:p),$async$Nt)
case 10:s.l(new C.d07(s,e))
x=8
break
case 9:n=n.a0("jurisprudencia_favoritos")
m=s.a
p=m.c
m=m.d
m=A.kF(m,0,m.length,B.aU,!1)
x=11
return A.b(n.eu(0,A.a5(["user_id",r,"corpus_item_id",q,"categoria",d.b,"titulo",e.b,"conteudo",e.d,"url_origem",e.z,"slug_local",p,"numero_artigo",B.b.q(A.a6(m,"Art.",""))],y.N,y.X)),$async$Nt)
case 11:s.l(new C.d08(s,e))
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
return A.k($async$Nt,w)},
A(d){var x=null,w=A.ab(d,B.T,y.w).w.a.a>=1024?56:16,v=this.bg8()
return A.by(x,B.L,A.x(A.a([v,A.Z(this.f?D.aPT:A.bn(!0,x,A.a([A.aR(new A.b4(V.oh,this.bzk(),x),x,x,x)],y.p),x,x,new A.O(w,16,w,96),x,x,B.B,!1),1)],y.p),B.j,x,B.d,B.e,0,B.i),x,x,x)},
bg8(){var x,w,v,u,t=this,s=null,r=t.c
r.toString
r=A.ab(r,B.bv,y.w).w
x=C.ecX(t.gvg())
w=t.a.d
w=A.kF(w,0,w.length,B.aU,!1)
v=y.p
w=A.Z(A.x(A.a([D.eij,A.d(x+", Art. "+B.b.q(A.a6(w,"Art.","")),s,1,B.y,s,s,B.by,s,s,s)],v),B.j,s,B.al,B.e,0,B.i),1)
x=t.r
u=x?s:new C.d09(t)
return A.r(s,new A.b4(B.i2,A.M(A.a([B.eN,new A.dL(new C.d0a(t),"Voltar",s),w,A.b5(s,s,s,s,x?D.dOn:D.btH,s,s,u,s,s,s,"Atualizar cache",s),B.O],v),B.j,s,B.d,B.e,0,s,s),s),B.h,s,s,D.aJb,s,s,s,s,new A.O(0,r.r.b,0,0),s,s,s)},
bzk(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h="Art.",g="Buscar ac\xf3rd\xe3os sobre este artigo"
if(j.e!=null)return j.bhN()
x=j.d
if(x==null)return B.b7
if(x.d){w=A.p(16)
v=A.ah(E.jH,1)
u=j.gvg()
t=j.a.d
t=A.kF(t,0,t.length,B.aU,!1)
s=y.p
t=A.M(A.a([D.brw,B.O,A.Z(A.d(u+", Art. "+B.b.q(A.a6(t,h,"")),i,i,i,i,i,Q.bS,i,i,i),1)],s),B.j,i,B.d,B.e,0,i,i)
u=j.gvg()
r=j.a.d
r=A.kF(r,0,r.length,B.aU,!1)
u=j.Ok("STF",g,C.aZb("stf",u,B.b.q(A.a6(r,h,""))),B.bj)
r=j.gvg()
q=j.a.d
q=A.kF(q,0,q.length,B.aU,!1)
return A.r(i,A.x(A.a([t,B.z,D.emd,B.a6,u,B.X,j.Ok("STJ",g,C.aZb("stj",r,B.b.q(A.a6(q,h,""))),B.aj)],s),B.n,i,B.d,B.e,0,B.i),B.h,i,i,new A.u(B.x,i,v,w,i,i,B.k),i,i,i,i,B.ak,i,i,i)}p=j.gbSI()
o=j.gbQG()
w=x.c
v=""+w
u=A.bz(i,i,i,i,i,i,i,i,i,Q.bS,v+" ")
t=y.p
u=A.a([A.M(A.a([D.btp,B.aL,A.eF(A.bz(A.a([u,A.bz(i,i,i,i,i,i,i,i,i,B.bM,w===1?"resultado":"resultados")],y.R),i,i,i,i,i,i,i,i,i,i),i,i,i,i,i),B.bF,D.buW,B.bA,A.d(""+j.y.a,i,i,i,i,i,B.by,i,i,i)],t),B.j,i,B.d,B.e,0,i,i),B.z],t)
if(o.a!==0||j.y.a!==0){w=A.p(999)
s=A.ah(D.oD,1)
v=A.a([j.aJi("todos","Todos \xb7 "+v)],t)
for(r=new A.bt(o,A.N(o).i("bt<1,2>")).gS(0);r.t();){n=r.d
q=n.a
v.push(j.aJj(q,q+" \xb7 "+n.b,q))}v.push(j.aJi("favoritos","\u2665 "+j.y.a))
B.c.v(u,A.a([A.dJ(A.r(i,A.M(v,B.j,i,B.d,B.e,0,i,i),B.h,i,i,new A.u(B.x,i,s,w,i,i,B.k),i,i,i,i,B.fc,i,i,i),i,B.H,i,i,i,i,!1,B.F),B.z],t))}w=A.af(i,i,B.f.j(0.45),i,i,i,i,i,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i)
u.push(A.cT(i,B.t,!1,i,!0,B.v,i,A.cW(),i,i,i,i,i,i,2,A.eb(i,new A.cb(4,A.p(999),D.Bn),i,B.oN,i,i,i,i,!0,new A.cb(4,A.p(999),D.Bn),i,i,i,i,i,B.x,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,w,"Buscar por ementa, processo\u2026",i,i,i,i,i,i,i,i,i,i,!0,!0,!1,i,D.a3b,i,i,i,i,i,i,i,i,i,i,i,i,i),B.H,!0,i,i,!0,i,!1,i,B.aH,i,i,i,i,i,i,i,i,i,1,i,i,!1,"\u2022",i,new C.d0p(j),i,i,i,!1,i,i,!1,i,!0,i,B.ak,i,i,i,i,i,i,i,i,i,i,i,B.kY,!0,B.ag,i,B.aQ,i,i,i,i))
u.push(B.aI)
if(p.length===0){w=A.al(B.c_,B.a2.j(0.45),i,i,i,40)
u.push(new A.B(Ar.a_q,A.x(A.a([w,B.z,A.d(j.w==="favoritos"?"Nenhum favorito ainda.":"Nenhuma jurisprud\xeancia encontrada para este artigo.",i,i,i,i,i,N.wu,B.I,i,i)],t),B.j,i,B.d,B.e,0,B.i),i))}else for(w=j.bF5(p),v=w.length,s=A.a0(p).i("R<1>"),m=0;m<w.length;w.length===v||(0,A.I)(w),++m){l=w[m]
r=A.a([new A.aU(B.F,B.d,B.e,B.j,i,B.i,i,0,A.a([C.dUy(l),B.ae,D.a0S,B.ae,A.d(""+new A.R(p,new C.d0q(l),s).cg(0,0,new C.d0r())+" itens",i,i,i,i,i,B.dC,i,i,i)],t),i),B.X],t)
for(q=B.c.gS(p),k=new A.j8(q,new C.d0s(l));k.t();)B.c.v(r,A.a([j.bhL(q.gC(0)),B.M],t))
r.push(B.a6)
B.c.v(u,r)}return A.x(u,B.n,i,B.d,B.e,0,B.i)},
bF5(d){var x=new A.aa(d,new C.d0t(),A.a0(d).i("aa<1,c>")).dc(0),w=A.G(x,A.N(x).c)
B.c.b9(w,new C.d0u())
return w},
aJj(d,e,f){var x,w,v,u=null,t=this.w===d,s=f!=null
if(s)x=f==="STF"?B.bj:B.aj
else x=B.bT
w=t?x:B.J
v=A.p(999)
if(t)s=s?B.f:B.C
else s=B.a2
return A.cL(u,A.r(B.w,A.d(e,u,u,u,u,u,A.af(u,u,s,u,u,u,u,u,u,u,u,13,u,u,B.q,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),B.h,u,u,new A.u(w,u,u,v,u,u,B.k),u,36,u,u,B.qH,u,u,u),B.H,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.d0x(this,d),u,u,u,u,u,u,u,u,u,u,!1,B.aJ)},
aJi(d,e){return this.aJj(d,e,null)},
bhL(d){var x,w,v,u,t=null,s=d.d,r=new A.aa(s,new C.d0e(),A.a0(s).i("aa<1,c>")).bE(0,new C.d0f()),q=A.kD(r,4,r.$ti.i("J.E")).a3(0," \xb7 ")
r=A.p(16)
x=A.ah(E.jH,1)
w=y.p
v=A.a([A.d(d.b,t,1,B.y,t,t,L.ef,t,t,t)],w)
if(q.length!==0)B.c.v(v,A.a([B.aD,A.d(q,t,1,B.y,t,t,B.by,t,t,t)],w))
v=A.Z(A.x(v,B.n,t,B.d,B.e,0,B.i),1)
u=A.p(999)
return A.cL(t,A.r(t,A.M(A.a([v,B.ae,A.r(B.w,A.d(""+s.length,t,t,t,t,t,Au.avp,t,t,t),B.h,t,At.Wj,new A.u(B.bT,t,t,u,t,t,B.k),t,24,t,t,Ap.MS,t,t,t),B.bA,F.Eu],w),B.j,t,B.d,B.e,0,t,t),B.h,t,t,new A.u(B.x,t,x,r,t,t,B.k),t,t,t,t,B.bd,t,t,t),B.H,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new C.d0g(this,d),t,t,t,t,t,t,t,t,t,t,!1,B.aJ)},
Ok(d,e,f,g){var x=null,w=g.j(0.16),v=A.p(12),u=A.ah(g.j(0.45),1),t=y.p
return A.cL(x,A.r(x,A.M(A.a([A.Z(A.x(A.a([A.d(d,x,x,x,x,x,A.af(x,x,g,x,x,x,x,x,x,x,x,16,x,x,B.q,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),A.d(e,x,x,x,x,x,A.af(x,x,g.j(0.85),x,x,x,x,x,x,x,x,12,x,x,x,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],t),B.n,x,B.d,B.e,0,B.i),1),A.al(H.hq,g,x,x,x,18)],t),B.j,x,B.d,B.e,0,x,x),B.h,x,x,new A.u(w,x,u,v,x,x,B.k),x,x,x,x,B.ac,x,x,x),B.H,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.d0i(f),x,x,x,x,x,x,x,x,x,x,!1,B.aJ)},
bhN(){var x,w,v,u,t=this,s=null,r="Art.",q=B.m5.j(0.45),p=A.p(16),o=A.ah(B.ai.j(0.35),1),n=t.gvg(),m=t.a.d
m=A.kF(m,0,m.length,B.aU,!1)
x=y.p
m=A.M(A.a([D.bwl,B.O,A.Z(A.d(n+", Art. "+B.b.q(A.a6(m,r,"")),s,s,s,s,s,Q.bS,s,s,s),1),A.fi(D.bpV,s,Aa.Uq,new C.d0h(t),s)],x),B.j,s,B.d,B.e,0,s,s)
n=t.gvg()
w=t.a.d
w=A.kF(w,0,w.length,B.aU,!1)
n=t.Ok("STF","Pesquisar ac\xf3rd\xe3os no STF",C.aZb("stf",n,B.b.q(A.a6(w,r,""))),B.bj)
w=t.gvg()
v=t.a.d
v=A.kF(v,0,v.length,B.aU,!1)
w=t.Ok("STJ","Pesquisar ac\xf3rd\xe3os no STJ",C.aZb("stj",w,B.b.q(A.a6(v,r,""))),B.aj)
v=t.gvg()
u=t.a.d
u=A.kF(u,0,u.length,B.aU,!1)
return A.r(s,A.x(A.a([m,B.z,D.eeq,B.a6,n,B.X,w,B.X,t.Ok("Jusbrasil","Pesquisa unificada em todos os tribunais",C.aZb("jusbrasil",v,B.b.q(A.a6(u,r,""))),B.a2)],x),B.n,s,B.d,B.e,0,B.i),B.h,s,s,new A.u(q,s,o,p,s,s,B.k),s,s,s,s,B.ak,s,s,s)},
b8D(d){var x=null,w=this.c
w.toString
A.dl(B.L,x,new C.d05(this,d),x,w,!0,!0,!0,G.dG,x,x,!1,!1,y.H)},
bhS(d,e,f){var x,w,v,u=this,t=null,s=u.y.k(0,e.a),r=A.p(16),q=A.ah(E.jH,1),p=y.p,o=A.a([],p),n=e.b
if(n.length!==0)o.push(A.d(n,t,t,t,t,t,N.Iy,t,t,t))
n=e.x
if(n.length!==0){x=B.aj.j(0.15)
w=A.p(999)
v=A.ah(B.aj.j(0.35),1)
o.push(A.r(t,A.d(n.toUpperCase(),t,t,t,t,t,D.dWo,t,t,t),B.h,t,t,new A.u(x,t,v,w,t,t,B.k),t,t,t,t,B.Mp,t,t,t))}o=A.a([A.cs(B.az,o,B.aM,t,6,8)],p)
n=e.c
if(n.length!==0)B.c.v(o,A.a([B.aa,A.d(n,t,t,t,t,t,K.f3,t,t,t)],p))
o=A.Z(A.x(o,B.n,t,B.d,B.e,0,B.i),1)
n=s?"Remover favorito":"Favoritar"
x=s?B.df:B.c7
o=A.a([A.M(A.a([o,A.b5(t,t,t,t,A.al(x,s?B.cu:B.a2,t,t,t,t),t,t,new C.d0k(u,d,e,f),t,t,t,n,t)],p),B.n,t,B.d,B.e,0,t,t)],p)
if(e.gw7().length!==0)B.c.v(o,A.a([B.ah,A.d(e.gw7(),t,t,t,t,t,A.af(t,t,B.f.j(0.85),t,t,t,t,t,t,t,t,14,t,t,t,t,1.55,!0,t,t,t,t,t,t,t,t),t,t,t)],p))
o.push(B.z)
p=A.a([],p)
if(e.grf().length!==0)p.push(A.Z(u.awM("Ver tese",B.c_,B.bT,B.C,new C.d0l(u,d,e)),1))
if(e.grf().length!==0){n=e.r
n=(n.length!==0?n:e.d).length!==0}else n=!1
if(n)p.push(B.O)
n=e.r
if((n.length!==0?n:e.d).length!==0)p.push(A.Z(u.awM("Ver ementa",B.bW,D.oD,B.f,new C.d0m(u,d,e)),1))
p.push(B.O)
p.push(A.Z(u.awN("Copiar",M.lq,B.J,B.f,new C.d0n(u,e),!0),1))
o.push(A.M(p,B.j,t,B.d,B.e,0,t,t))
return A.r(t,A.x(o,B.n,t,B.d,B.e,0,B.i),B.h,t,t,new A.u(B.x,t,q,r,t,t,B.k),t,t,t,t,B.ac,t,t,t)},
awN(d,e,f,g,h,i){var x=null,w=A.p(999),v=i?A.ah(D.xs,1):x
return A.cL(x,A.r(B.w,A.M(A.a([A.al(e,g,x,x,x,16),B.aL,new A.bU(1,B.am,A.d(d,x,1,B.y,x,x,A.af(x,x,g,x,x,x,x,x,x,x,x,13,x,x,B.q,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),x)],y.p),B.j,x,B.d,B.E,0,x,x),B.h,x,x,new A.u(f,x,v,w,x,x,B.k),x,44,x,x,x,x,x,x),B.H,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,h,x,x,x,x,x,x,x,x,x,x,!1,B.aJ)},
awM(d,e,f,g,h){return this.awN(d,e,f,g,h,!1)},
aEj(d,e,f){var x=null,w=this.c
w.toString
A.dl(B.L,x,new C.d06(this,d,e,f),x,w,!0,!0,!0,G.dG,x,x,!1,!1,y.H)}}
C.S8.prototype={
K(){return new C.ag9()}}
C.ag9.prototype={
gQJ(){var x=this.a,w=x.e
return(w==="tese"||w==="ambos")&&x.d.grf().length!==0},
gQI(){var x,w=this.a,v=w.e
if(!(v==="ementa"||v==="ambos"))return!1
w=w.d
x=w.r
x=x.length!==0?x:w.d
if(x.length===0)return!1
w=new C.c11()
return!J.A(w.$1(x),w.$1(this.a.d.grf()))},
ga1q(){var x=this.a.e
if(x==="tese")x="Tese"
else x=x==="ementa"?"Ementa":"Inteiro teor"
return x},
a00(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$a00=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:s.l(new C.c0Z(s))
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
if(s.gQJ())J.bo(r,"tese",s.a.d.grf())
if(s.gQI()){n=s.a.d
m=n.r
n=m.length!==0?m:n.d
J.bo(r,"ementa",n)}J.bo(r,"descricao",s.a.d.gw7())
J.bo(r,"lei",s.a.f)
J.bo(r,"artigo","Art. "+s.a.r)
x=7
return A.b(o.qX("jurisprudencia-explicar",r).aF(0,B.nm),$async$a00)
case 7:q=e
p=C.dB0(q.a)
if(C.vb(J.w(p,"error")).length!==0){r=A.aS(C.vb(J.w(p,"error")))
throw A.y(r)}if(s.c==null){x=1
break}s.l(new C.c1_(s,p))
u=2
x=6
break
case 4:u=3
k=t.pop()
if(s.c==null){x=1
break}s.l(new C.c10(s))
s.c.a_(y.q).f.aJ(A.cI(null,null,null,null,null,B.v,null,A.d("Falha ao gerar explica\xe7\xe3o",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$a00,w)},
Zb(){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m,l
var $async$Zb=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
p=t.a
o=p.d.b
o=o.length===0?t.ga1q():o+", "+t.ga1q()
s=A.a([new A.Y("Lei",p.f+", Art. "+p.r)],y.L)
p=t.a.d.c
if(p.length!==0)J.bf(s,new A.Y("Processo",p))
if(t.a.d.gw7().length!==0)J.bf(s,new A.Y("Descri\xe7\xe3o",t.a.d.gw7()))
if(t.gQJ())J.bf(s,new A.Y("Tese",t.a.d.grf()))
if(t.gQI()){p=t.a.d
n=p.r
p=n.length!==0?n:p.d
J.bf(s,new A.Y("Ementa",p))}p=t.a.d.z
if(p.length!==0)J.bf(s,new A.Y("Fonte",p))
r=C.ePv(s,o)
s=t.a
p=s.f
s=s.r
o=A.S('[\\\\/:*?"<>|]',!0,!1,!1,!1)
s=A.a6("Jurisprud\xeancia - "+p+" - Art. "+s+".pdf",o," ")
p=A.S("\\s+",!0,!1,!1,!1)
q=A.a6(s,p," ")
s=$.rp()
p=A.a([Ao.RN(r,"application/pdf",q)],y.S)
o=A.a([q],y.s)
n=t.a
x=6
return A.b(s.hq(0,Aw.t8(o,p,null,"Jurisprud\xeancia, "+n.f+", Art. "+n.r)),$async$Zb)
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
return A.k($async$Zb,w)},
A(d){var x,w,v,u,t,s=this,r=null,q=s.a.d,p=A.ab(d,B.T,y.w).w,o=C.dUy(s.a.c.c),n=A.p(6),m=y.p
n=A.a([o,A.r(r,A.d(s.a.c.b,r,r,r,r,r,A4.t8,r,r,r),B.h,r,r,new A.u(B.x,r,r,n,r,r,B.k),r,r,r,r,B.h5,r,r,r)],m)
o=q.x
if(o.length!==0){x=B.aj.j(0.15)
w=A.p(999)
v=A.ah(B.aj.j(0.35),1)
n.push(A.r(r,A.d(o.toUpperCase(),r,r,r,r,r,D.e5u,r,r,r),B.h,r,r,new A.u(x,r,v,w,r,r,B.k),r,r,r,r,B.Mp,r,r,r))}o=A.cs(B.az,n,B.aM,r,6,6)
n=q.b
o=A.a([o,B.X,A.d(n.length===0?s.ga1q():n+", "+s.ga1q(),r,r,r,r,r,A3.IC,r,r,r)],m)
if(q.gw7().length!==0)B.c.v(o,A.a([B.ah,A.d(q.gw7(),r,r,r,r,r,A.af(r,r,B.f.j(0.8),r,r,r,r,r,r,r,r,14,r,r,r,r,1.5,!0,r,r,r,r,r,r,r,r),r,r,r)],m))
n=q.c
if(n.length!==0)B.c.v(o,A.a([B.ah,A.d(n,r,r,r,r,r,K.f3,r,r,r)],m))
o=A.M(A.a([A.Z(A.x(o,B.n,r,B.d,B.e,0,B.i),1),A.b5(r,r,r,r,P.ea,r,r,new C.c13(d),r,r,r,"Fechar",r)],m),B.n,r,B.d,B.e,0,r,r)
n=A.a([],m)
if(s.gQJ()){x=s.aIN("Tese")
w=A.p(12)
v=A.ah(E.jH,1)
B.c.v(n,A.a([x,A.r(r,A.d(q.grf(),r,r,r,r,r,A.af(r,r,B.f.j(0.9),r,r,r,r,r,r,r,r,15,r,r,r,r,1.65,!0,r,r,r,r,r,r,r,r),r,r,r),B.h,r,r,new A.u(B.x,r,v,w,r,r,B.k),r,r,r,r,B.ac,r,r,r),B.d_],m))}if(s.gQI()){x=s.aIN("Ementa")
w=q.r
w=w.length!==0?w:q.d
B.c.v(n,A.a([x,A.d(w,r,r,r,r,r,A.af(r,r,B.f.j(0.9),r,r,r,r,r,r,r,r,15,r,r,r,r,1.65,!0,r,r,r,r,r,r,r,r),r,r,r),B.d_],m))}if(!s.gQJ()&&!s.gQI())n.push(D.dfV)
if(s.e||s.d!=null){x=A.M(A.a([D.bqK,B.aL,D.ekg,B.ae,A.Z(A.Dl(B.ai.j(0.35),r,r),1)],m),B.j,r,B.d,B.e,0,r,r)
w=B.ai.j(0.06)
v=A.p(12)
u=A.ah(B.ai.j(0.35),1)
if(s.e&&s.d==null)t=D.dHZ
else{t=s.d
if(t==null)t=""
t=A.d(t,r,r,r,r,r,A.af(r,r,B.f.j(0.9),r,r,r,r,r,r,r,r,14,r,r,r,r,1.6,!0,r,r,r,r,r,r,r,r),r,r,r)}B.c.v(n,A.a([x,B.X,A.r(r,t,B.h,r,r,new A.u(w,r,u,v,r,r,B.k),r,r,r,r,B.ac,r,r,r)],m))}n=A.Z(A.bn(!0,r,n,r,r,D.b56,r,r,B.B,!1),1)
x=A.a([],m)
if(q.z.length!==0)x.push(s.acF("Abrir no site",H.hq,new C.c14(q)))
x.push(s.acF("Baixar PDF",Av.r1,s.gbe9()))
x.push(s.auP("Explicar",B.fu,s.e?r:s.gboV(),B.m5,B.bb))
x.push(s.acF("Copiar tudo",M.lq,new C.c15(s,q,d)))
return new A.ac(r,p.a.b*0.9,A.x(A.a([new A.B(D.a0d,o,r),E.oL,n,A.r(r,A.cs(B.az,x,B.aM,r,8,8),B.h,r,r,D.Wv,r,r,r,r,B.bc,r,r,r)],m),B.j,r,B.d,B.e,0,B.i),r)},
aIN(d){var x=null
return new A.B(B.bo,A.M(A.a([A.d(d.toUpperCase(),x,x,x,x,x,D.e_G,x,x,x),B.ae,D.a0S],y.p),B.j,x,B.d,B.e,0,x,x),x)},
auP(d,e,f,g,h){var x=null,w=h==null,v=w?B.J:h,u=A.p(10)
w=w?A.ah(D.xs,1):x
return A.cL(x,A.r(B.w,A.M(A.a([A.al(e,g,x,x,x,16),B.aL,A.d(d,x,x,x,x,x,A.af(x,x,g,x,x,x,x,x,x,x,x,13.5,x,x,B.q,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],y.p),B.j,x,B.d,B.E,0,x,x),B.h,x,D.aHS,new A.u(v,x,w,u,x,x,B.k),x,44,x,x,B.qH,x,x,x),B.H,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,x,x,x,x,!1,B.aJ)},
acF(d,e,f){return this.auP(d,e,f,B.f,null)}}
C.KO.prototype={
K(){return new C.aUr(A.au(y.N))}}
C.aUr.prototype={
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
return A.b(C.GA(r.a0("jurisprudencia_prontas").aD(0,"*").a9("tribunal",t.a.c.toUpperCase()).cc(0,"ramo",!0).cc(0,"assunto",!0).cc(0,"ordem",!0).cc(0,"titulo",!0)),$async$na)
case 6:r=n.bB(e,C.eO4(),y.k)
r=A.G(r,r.$ti.i("at.E"))
q=r
s=q
if(t.c!=null)t.l(new C.dfy(t,s))
v=1
x=5
break
case 3:v=2
o=u.pop()
if(t.c!=null)t.l(new C.dfz(t))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$na,w)},
A(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=A.ab(d,B.T,y.w).w.a.a>=1024?56:16,m=p.a.c.toUpperCase()==="STF"?D.dzq:D.dzO,l=B.b.q(p.e).toLowerCase(),k=p.d
if(k==null)k=D.cu9
k=J.bO(k,new C.dfF(l))
x=A.G(k,k.$ti.i("J.E"))
w=C.eII(x)
k=p.a.c
v=B.f.j(0.95)
u=A.p(999)
t=y.p
k=C.e9O(A.r(o,A.M(A.a([A.al(B.cX,B.n8.j(0.7),o,o,o,18),A.Z(A.cT(o,B.t,!1,o,!0,B.v,o,A.cW(),o,o,o,o,o,o,2,A.eb(o,B.lS,o,D.a_v,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.af(o,o,B.n8.j(0.5),o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),"Buscar tema ou ramo",o,o,o,o,o,o,o,o,o,o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.H,!0,o,o,!0,o,!1,o,B.aH,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,new C.dfG(p),o,o,o,!1,o,o,!1,o,!0,o,B.ak,o,o,o,o,o,o,o,o,o,o,o,D.dYf,!0,B.ag,o,B.aQ,o,o,o,o),1)],t),B.j,o,B.d,B.e,0,o,o),B.h,o,o,new A.u(v,o,o,u,o,o,B.k),o,o,o,o,B.cg,o,o,o),d,"Cole\xe7\xf5es",B.dP,o,!1,m.b,m.a.toUpperCase(),k.toUpperCase())
if(p.d==null)v=D.dfp
else if(w.length===0){v=A.p(16)
u=A.ah(D.xs,1)
v=A.r(o,A.x(A.a([D.eif,B.ah,A.d("A cole\xe7\xe3o de "+p.a.c.toUpperCase()+" ainda n\xe3o foi importada. Pe\xe7a ao administrador para rodar a importa\xe7\xe3o.",o,o,o,o,o,K.f3,B.I,o,o)],t),B.j,o,B.d,B.e,0,B.i),B.h,o,o,new A.u(o,o,u,v,o,o,B.k),o,o,o,o,B.cb,o,o,o)}else{v=A.a([],t)
for(u=w.length,s=l.length!==0,r=0;r<w.length;w.length===u||(0,A.I)(w),++r){q=w[r]
B.c.v(v,A.a([p.bs8(q.a,q.b,s),B.z],t))}v=A.x(v,B.j,o,B.d,B.e,0,B.i)}return A.by(o,B.L,A.bn(!0,o,A.a([k,new A.B(new A.O(n,24,n,0),A.aR(new A.b4(V.oh,v,o),o,o,o),o)],t),o,o,D.Mj,o,o,B.B,!1),o,o,o)},
bs8(d,e,f){var x,w,v,u=null,t=f||this.f.k(0,d),s=A.p(16),r=A.ah(E.jH,1),q=A.d(d,u,u,u,u,u,B.he,u,u,u),p=J.P(e),o=p.gD(e),n=p.gD(e)===1?"":"s",m=y.p
n=A.Z(A.x(A.a([q,B.aD,A.d(""+o+" tema"+n,u,u,u,u,u,T.mM,u,u,u)],m),B.n,u,B.d,B.e,0,B.i),1)
q=A.a([A.cL(u,new A.B(B.fr,A.M(A.a([n,A.al(t?Ah.NU:Ai.oV,B.a2,u,u,u,18)],m),B.j,u,B.d,B.e,0,u,u),u),B.H,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.dfC(this,d),u,u,u,u,u,u,u,u,u,u,!1,B.aJ)],m)
if(t){o=A.a([E.oL],m)
for(x=0;x<p.gD(e);++x){n=A.a([],m)
if(p.h(e,x).d.length!==0){w=p.h(e,x)
v=B.aj.j(0.85)
n.push(A.d(w.d.toUpperCase(),u,u,u,u,u,new A.t(!0,v,u,u,u,u,10.5,B.Y,u,0.8,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),u,u,u))}n.push(A.d(p.h(e,x).e,u,u,u,u,u,B.Iq,u,u,u))
n=A.a([A.cL(u,new A.B(B.ek,new A.aU(B.F,B.d,B.e,B.j,u,B.i,u,0,A.a([new A.aO(1,B.P,A.x(n,B.n,u,B.d,B.e,0,B.i),u),F.Eu],m),u),u),B.H,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.dfD(this,e,x),u,u,u,u,u,u,u,u,u,u,!1,B.aJ)],m)
if(x<p.gD(e)-1)n.push(D.b13)
B.c.v(o,n)}B.c.v(q,o)}return A.r(u,A.x(q,B.j,u,B.d,B.e,0,B.i),B.h,u,u,new A.u(B.x,u,r,s,u,u,B.k),u,u,u,u,u,u,u,u)}}
C.R3.prototype={
K(){return new C.aUq()}}
C.aUq.prototype={
a2(){var x=this
x.a7()
x.d=x.a.e
x.ZS()},
ZS(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$ZS=A.h(function(d,e){if(d===1){t.push(e)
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
return A.b(C.GA(p.a9("slug",A.kF(o,0,o.length,B.aU,!1)).bB(1)),$async$ZS)
case 7:n=e
r=n
if(J.cf(r))q.a=C.e2s(J.eK(r))
if(s.c==null){x=1
break}s.l(new C.dfr(q,s))
if(q.a!=null)s.Bv(!1)
u=2
x=6
break
case 4:u=3
l=t.pop()
if(s.c!=null)s.l(new C.dfs(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$ZS,w)},
Bv(d){return this.bhp(d)},
bhp(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$Bv=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=s.d
if(p==null){x=1
break}s.l(new C.dfo(s))
u=4
s.a.toString
x=7
return A.b(s.Yz(p,d),$async$Bv)
case 7:r=f
if(s.c==null){x=1
break}s.l(new C.dfp(s,r))
u=2
x=6
break
case 4:u=3
o=t.pop()
if(s.c==null){x=1
break}s.l(new C.dfq(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Bv,w)},
Yz(d,e){return this.baj(d,e)},
baj(a0,a1){var x=0,w=A.l(y.T),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$Yz=A.h(function(a2,a3){if(a2===1)return A.i(a3,w)
for(;;)switch(x){case 0:e=$.b_().b
e===$&&A.f()
e=e.ax
e===$&&A.f()
u=y.N
d=C
x=3
return A.b(e.qX("jurisprudencia-prontas-scrape",A.a5(["pesquisa_id",a0.a,"force",a1],u,y.K)).aF(0,B.nm),$async$Yz)
case 3:t=d.dB0(a3.a)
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
return A.k($async$Yz,w)},
A(d){var x,w,v=this,u=null,t=A.ab(d,B.T,y.w).w.a.a>=1024?56:16,s=v.d,r=v.a.c,q=s==null,p=q?u:s.e
if(p==null)p=""
if(q)x=""
else{x=s.c
w=s.d
x=(x+(w.length!==0?" \xb7 "+w:"")).toUpperCase()}q=q?u:new C.dfx(v)
return A.by(u,B.L,A.bn(!0,u,A.a([C.e9O(u,d,"Pesquisa Pronta",B.dP,q,v.r,x,p,r.toUpperCase()),new A.B(new A.O(t,24,t,0),A.aR(new A.b4(Aq.Wn,v.bzl(s),u),u,u,u),u)],y.p),u,u,D.Mj,u,u,B.B,!1),u,u,u)},
bzl(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null
if(m.e)return D.dfa
if(d==null){x=A.p(16)
return A.r(l,D.aXH,B.h,l,l,new A.u(l,l,A.ah(D.xs,1),x,l,l,B.k),l,l,l,l,B.cb,l,l,l)}w=m.f
x=d.c
v=d.d
u=y.p
v=A.a([D.brn,B.aL,A.Z(A.d(x+(v.length!==0?" \xb7 "+v:""),l,l,l,l,l,T.mM,l,l,l),1)],u)
x=w!=null
if(x){t=J.P(w)
s=t.gD(w)
t=t.gD(w)===1?"":"S"
v.push(A.d(""+s+" AC\xd3RD\xc3O"+t,l,l,l,l,l,D.TD,l,l,l))}v=A.a([A.M(v,B.j,l,B.d,B.e,0,l,l),B.a6],u)
if(x)x=m.r&&J.bF(w)
else x=!0
if(x)v.push(new A.B(S.uo,A.M(A.a([D.SS,B.ae,A.d("Buscando ac\xf3rd\xe3os no "+m.a.c.toUpperCase()+"\u2026",l,l,l,l,l,W.mL,l,l,l)],u),B.j,l,B.al,B.e,0,l,l),l))
else if(m.w!=null){x=B.cu.j(0.1)
t=A.p(16)
s=A.ah(B.cu.j(0.4),1)
r=m.w
r.toString
v.push(A.r(l,A.x(A.a([D.ecK,B.aa,A.d(r,l,l,l,l,l,B.by,l,l,l),B.z,m.awV("Tentar novamente",I.hr,new C.dft(m))],u),B.n,l,B.d,B.e,0,B.i),B.h,l,l,new A.u(x,l,s,t,l,l,B.k),l,l,l,l,B.ac,l,l,l))}else{x=J.P(w)
if(x.gad(w)){x=A.p(16)
t=A.ah(D.xs,1)
v.push(A.r(l,A.x(A.a([D.eal,B.ah,D.emP,B.a6,m.awV("Abrir no "+m.a.c.toUpperCase(),H.hq,new C.dfu(d))],u),B.j,l,B.d,B.e,0,B.i),B.h,l,l,new A.u(l,l,t,x,l,l,B.k),l,l,l,l,B.cb,l,l,l))}else{t=A.p(16)
s=A.ah(D.oD,1)
r=A.a([],u)
for(q=0;q<x.gD(w);++q){p=A.a([A.d(x.h(w,q).c,l,1,B.y,l,l,B.hU,l,l,l)],u)
if(x.h(w,q).e.length!==0||x.h(w,q).f.length!==0){o=A.a([],u)
if(x.h(w,q).e.length!==0){n=x.h(w,q)
o.push(new A.aU(B.F,B.d,B.E,B.j,l,B.i,l,0,A.a([A.al(B.jO,B.a2,l,l,l,11),B.bA,A.d(n.e,l,l,l,l,l,F.AA,l,l,l)],u),l))}if(x.h(w,q).f.length!==0){n=x.h(w,q)
o.push(new A.aU(B.F,B.d,B.E,B.j,l,B.i,l,0,A.a([A.al(X.r0,B.a2,l,l,l,11),B.bA,A.d(n.f,l,l,l,l,l,F.AA,l,l,l)],u),l))}B.c.v(p,A.a([B.aa,new A.pW(B.az,10,0,B.aM,o,l)],u))}p=A.a([A.cL(l,new A.B(B.hM,new A.aU(B.F,B.d,B.e,B.n,l,B.i,l,0,A.a([new A.aO(1,B.P,A.x(p,B.n,l,B.d,B.e,0,B.i),l),F.Eu],u),l),l),B.H,!1,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new C.dfv(m,w,q),l,l,l,l,l,l,l,l,l,l,!1,B.aJ)],u)
if(q<x.gD(w)-1)p.push(E.oL)
B.c.v(r,p)}x=A.r(l,A.x(r,B.j,l,B.d,B.e,0,B.i),B.h,l,l,new A.u(B.x,l,s,t,l,l,B.k),l,l,l,l,l,l,l,l)
t=A.p(16)
s=A.ah(D.oD,1)
B.c.v(v,A.a([x,B.z,A.cL(l,A.r(B.w,A.M(A.a([D.bsj,B.O,new A.bU(1,B.am,A.d("VER TUDO NO PORTAL OFICIAL DO "+m.a.c.toUpperCase(),l,1,B.y,l,l,R.TJ,l,l,l),l)],u),B.j,l,B.d,B.E,0,l,l),B.h,l,l,new A.u(l,l,s,t,l,l,B.k),l,l,l,l,B.fr,l,l,l),B.H,!1,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new C.dfw(d),l,l,l,l,l,l,l,l,l,l,!1,B.aJ)],u))}}return A.x(v,B.n,l,B.d,B.e,0,B.i)},
awV(d,e,f){var x=null,w=A.p(999)
return A.cL(x,A.r(x,A.M(A.a([A.al(e,B.f,x,x,x,13),B.aL,A.d(d.toUpperCase(),x,x,x,x,x,B.aw6,x,x,x)],y.p),B.j,x,B.d,B.E,0,x,x),B.h,x,x,new A.u(B.jb,x,x,w,x,x,B.k),x,x,x,x,B.us,x,x,x),B.H,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,x,x,x,x,!1,B.aJ)},
b8f(d){var x=null,w=this.c
w.toString
A.dl(B.L,x,new C.dfn(d),x,w,!0,!0,!0,G.dG,x,x,!1,!1,y.H)}}
C.S6.prototype={
K(){return new C.ag6()}}
C.ag6.prototype={
gacI(){var x=this.d
return x===$?this.d=this.a.c:x},
OQ(d){return this.bkQ(d)},
bkQ(d){var x=0,w=A.l(y.H),v,u=this,t,s,r
var $async$OQ=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:t=C.eed(u.gacI())
s=A.a0(d)
r=new A.eL(new A.R(d,new C.c0k(t),s.i("R<1>")),new C.c0l(t),s.i("eL<1,c>")).a3(0,"\n\n---\n\n")
if(r.length===0){u.c.a_(y.q).f.aJ(A.cI(null,null,null,null,null,B.v,null,A.d("Nada dispon\xedvel para copiar",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
x=1
break}s=u.c
s.toString
x=3
return A.b(C.apO(s,r),$async$OQ)
case 3:case 1:return A.j(v,w)}})
return A.k($async$OQ,w)},
b8P(){var x,w,v,u,t,s,r=null,q=C.eed(this.gacI()),p=y.N,o=y.v,n=A.H(p,o)
for(x=["ementa","tema","tese"],w=x.length,v=0;v<w;++v){u=x[v]
t=q.h(0,u)
n.m(0,u,(t==null?"":t).length!==0)}s=A.a5(["ementa",!1,"tema",!1,"tese",!1],p,o)
p=this.c
p.toString
A.dl(B.L,r,new C.c0j(this,n,s),r,p,!0,!0,!0,G.dG,r,r,!1,!1,y.H)},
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
if(n.length!==0)t.push(q.awy("Ementa",n,m?"Refinado por IA":p))
if(x.length!==0)B.c.v(t,A.a([B.a6,q.bes("Observa\xe7\xe3o",x)],u))
m=A.Z(A.bn(!0,p,t,p,p,D.b52,p,p,B.B,!1),1)
t=o.x
s=A.Z(q.acE("Inteiro teor",B.bW,B.jb,B.f,t.length===0?p:new C.c0m(o)),1)
r=o.z
return new A.ac(p,w.a.b*0.85,A.x(A.a([new A.B(Ae.ML,v,p),E.oL,m,A.r(p,A.M(A.a([s,B.O,A.Z(q.acE("Baixar PDF",Ag.Od,B.cu,B.f,(r.length!==0?r:t).length===0?p:new C.c0n(o)),1),B.O,A.Z(q.acE("Copiar",M.lq,B.ai,B.C,q.gb8O()),1)],u),B.j,p,B.d,B.e,0,p,p),B.h,p,p,D.Wv,p,p,p,p,B.m9,p,p,p)],u),B.j,p,B.d,B.e,0,B.i),p)},
ah4(d,e){var x=null
return A.M(A.a([A.al(d,B.a2,x,x,x,12),B.bA,A.d(e,x,x,x,x,x,B.dC,x,x,x)],y.p),B.j,x,B.d,B.E,0,x,x)},
awy(d,e,f){var x,w,v=null,u=A.p(16),t=A.ah(E.jH,1),s=y.p,r=A.a([A.d(d.toUpperCase(),v,v,v,v,v,D.TD,v,v,v),B.bF],s)
if(f!=null){x=B.aj.j(0.15)
w=A.p(999)
r.push(A.r(v,A.M(A.a([D.bva,B.bA,A.d(f.toUpperCase(),v,v,v,v,v,D.dVQ,v,v,v)],s),B.j,v,B.d,B.E,0,v,v),B.h,v,v,new A.u(x,v,v,w,v,v,B.k),v,v,v,v,B.h5,v,v,v))}return A.r(v,A.x(A.a([A.M(r,B.j,v,B.d,B.e,0,v,v),B.M,C.eT8(e)],s),B.n,v,B.d,B.e,0,B.i),B.h,v,v,new A.u(B.x,v,t,u,v,v,B.k),v,v,v,v,B.ac,v,v,v)},
bes(d,e){return this.awy(d,e,null)},
acE(d,e,f,g,h){var x=null,w=h==null,v=w?D.YX:f,u=A.p(16),t=A.al(e,w?B.a2:g,x,x,x,16)
return A.cL(x,A.r(x,A.x(A.a([t,B.aa,A.d(d.toUpperCase(),x,x,x,x,x,A.af(x,x,w?B.a2:g,x,x,x,x,x,x,x,x,10,x,x,B.Y,x,x,!0,x,0.8,x,x,x,x,x,x),x,x,x)],y.p),B.j,x,B.d,B.E,0,B.i),B.h,x,x,new A.u(v,x,x,u,x,x,B.k),x,x,x,x,B.m6,x,x,x),B.H,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,h,x,x,x,x,x,x,x,x,x,x,!1,B.aJ)}}
C.L2.prototype={
K(){return new C.aUI()}}
C.aUI.prototype={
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
return A.b(C.GA(r.a0("jurisprudencia_teses_edicoes").aD(0,"id, tribunal, edicao, titulo, ramo, data_publicacao, total_teses").a9("tribunal",t.a.c.toUpperCase()).cc(0,"edicao",!1)),$async$na)
case 6:r=n.bB(e,C.eO5(),y.y)
r=A.G(r,r.$ti.i("at.E"))
q=r
s=q
if(t.c!=null)t.l(new C.dqX(t,s))
v=1
x=5
break
case 3:v=2
o=u.pop()
if(t.c!=null)t.l(new C.dqY(t))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$na,w)},
A(d){var x,w,v,u,t,s,r,q=this,p=null,o=y.w,n=A.ab(d,B.T,o).w.a.a>=1024,m=n?56:16,l=B.b.q(q.e),k=q.d
if(k==null)k=D.cu6
l=J.bO(k,new C.dr0(l.toLowerCase()))
x=A.G(l,l.$ti.i("J.E"))
l=q.a.c.toUpperCase()==="STJ"?D.a5I:D.a8N
o=A.ab(d,B.bv,o).w
k=y.p
w=A.M(A.a([new A.dL(new C.dr1(d),"Voltar",p),A.Z(A.x(A.a([A.d("JURISPRUD\xcaNCIA",p,p,p,p,p,A.af(p,p,B.f.j(0.7),p,p,p,p,p,p,p,p,10,p,p,p,p,p,!0,p,2.4,p,p,p,p,p,p),p,p,p),A.d("TESES DO "+q.a.c.toUpperCase(),p,p,p,p,p,D.awn,p,p,p)],k),B.j,p,B.d,B.e,0,B.i),1),A9.nS],k),B.j,p,B.d,B.e,0,p,p)
v=B.f.j(0.15)
u=A.p(16)
t=A.ah(B.f.j(0.25),1)
s=q.a.c
v=A.r(p,A.al(s.toUpperCase()==="STJ"?B.c_:B.e8,B.f,p,p,p,32),B.h,p,p,new A.u(v,p,t,u,p,p,B.k),p,64,p,p,p,p,p,64)
u=s.toUpperCase()==="STJ"?"Superior Tribunal de Justi\xe7a, teses consolidadas por edi\xe7\xe3o":"Supremo Tribunal Federal, teses consolidadas por edi\xe7\xe3o"
u=A.d(u,p,p,p,p,p,A.af(p,p,B.f.j(0.85),p,p,p,p,p,p,p,p,14,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),B.I,p,p)
t=B.f.j(0.95)
s=A.p(999)
l=A.r(p,A.x(A.a([new A.B(new A.O(16,o.r.b+12,16,8),w,p),new A.B(D.a0s,A.x(A.a([v,B.K,D.edX,B.aa,u,B.aI,new A.b4(A1.tB,A.r(p,A.M(A.a([A.al(B.cX,B.C.j(0.6),p,p,p,18),A.Z(A.cT(p,B.t,!1,p,!0,B.v,p,A.cW(),p,p,p,p,p,p,2,A.eb(p,B.lS,p,D.a_v,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,A.af(p,p,B.C.j(0.5),p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),"Buscar edi\xe7\xe3o ou ramo do direito",p,p,p,p,p,p,p,p,p,p,!0,!0,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),B.H,!0,p,p,!0,p,!1,p,B.aH,p,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,new C.dr2(q),p,p,p,!1,p,p,!1,p,!0,p,B.ak,p,p,p,p,p,p,p,p,p,p,p,D.dUh,!0,B.ag,p,B.aQ,p,p,p,p),1)],k),B.j,p,B.d,B.e,0,p,p),B.h,p,p,new A.u(t,p,p,s,p,p,B.k),p,p,p,p,B.cg,p,p,p),p)],k),B.j,p,B.d,B.e,0,B.i),p)],k),B.j,p,B.d,B.e,0,B.i),B.h,p,p,new A.u(p,p,p,D.aGy,p,new A.aY(B.aO,B.b2,B.Q,l,B.dx,p),B.k),p,p,p,p,p,p,p,p)
if(q.d==null)o=D.dev
else if(x.length===0)o=D.dfl
else if(n){o=A.a([],k)
for(w=x.length,r=0;r<x.length;x.length===w||(0,A.I)(x),++r)o.push(q.axH(x[r]))
o=A2.uc(4.6,o,2,14,p,p,14,B.d5,!0)}else{o=A.a([],k)
for(w=x.length,r=0;r<x.length;x.length===w||(0,A.I)(x),++r)B.c.v(o,A.a([q.axH(x[r]),B.z],k))
o=A.x(o,B.j,p,B.d,B.e,0,B.i)}return A.by(p,B.L,A.bn(!0,p,A.a([l,new A.B(new A.O(m,24,m,0),A.aR(new A.b4(A8.Bt,o,p),p,p,p),p)],k),p,p,D.Mj,p,p,B.B,!1),p,p,p)},
axH(d){var x,w,v=null,u=A.p(16),t=A.ah(E.jH,1),s=this.a.c.toUpperCase()==="STJ"?D.a5I:D.a8N,r=B.C.j(0.6),q=A.p(4),p=y.p
s=A.r(v,new A.aN(B.V,v,B.Z,B.v,A.a([D.aQl,A.bd(6,A.r(v,A.d("n. "+d.c,v,v,v,v,v,B.auY,v,v,v),B.h,v,v,new A.u(r,v,v,q,v,v,B.k),v,v,v,v,B.qN,v,v,v),v,v,6,v,v,v)],p),v),B.h,v,v,new A.u(v,v,v,Aj.x_,v,new A.aY(B.aO,B.b2,B.Q,s,v,v),B.k),v,86,v,v,v,v,v,82)
q=A.d(d.d,v,2,B.y,v,v,D.dVN,v,v,v)
r=d.e
r=r.length!==0?r+" \xb7 ":""
x=d.r
w=x===1?"":"s"
return A.cL(v,A.r(v,A.M(A.a([s,A.Z(new A.B(Ak.Mu,A.x(A.a([q,B.aa,A.d(r+x+" tese"+w,v,1,B.y,v,v,B.by,v,v,v)],p),B.n,v,B.al,B.e,0,B.i),v),1),A.r(v,D.bwQ,B.h,v,v,new A.u(B.x,v,A.ah(D.oD,1),v,v,v,B.ad),v,36,v,A6.um,v,v,v,36)],p),B.j,v,B.d,B.e,0,v,v),B.h,v,v,new A.u(B.x,v,t,u,v,v,B.k),v,v,v,v,v,v,v,v),B.H,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,new C.dqZ(this,d),v,v,v,v,v,v,v,v,v,v,!1,B.aJ)},
b8W(d){var x=null,w=this.c
w.toString
A.dl(B.L,x,new C.dqW(this,d),x,w,!0,!0,!0,G.dG,x,x,!1,!1,y.H)}}
C.St.prototype={
K(){return new C.aL8()}}
C.aL8.prototype={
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
return A.b(C.GA(r.a0("jurisprudencia_teses_itens").aD(0,"id, edicao_id, edicao, numero, tese, julgados").a9("tribunal",t.a.c).a9("edicao",t.a.d.c).cc(0,"numero",!0)),$async$na)
case 6:r=n.bB(e,C.eO6(),y.W)
r=A.G(r,r.$ti.i("at.E"))
q=r
s=q
if(t.c!=null)t.l(new C.cax(t,s))
v=1
x=5
break
case 3:v=2
o=u.pop()
if(t.c!=null)t.l(new C.cay(t))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$na,w)},
A(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.a.d,n=B.b.q(q.e),m=q.d
if(m==null)m=D.cu7
n=J.bO(m,new C.caA(n.toLowerCase()))
x=A.G(n,n.$ti.i("J.E"))
n=A.ab(d,B.T,y.w).w
m=A.b5(p,p,p,p,P.ea,p,p,new C.caB(d),p,p,p,"Fechar",p)
w=o.e
w=w.length!==0?" \xb7 "+w.toUpperCase():""
v=y.p
w=A.Z(A.x(A.a([A.d("EDI\xc7\xc3O N. "+o.c+w,p,1,B.y,p,p,An.TG,p,p,p),A.d(o.d,p,1,B.y,p,p,L.ef,p,p,p)],v),B.n,p,B.d,B.e,0,B.i),1)
u=q.a.e.j(0.15)
t=A.p(999)
s=A.ah(q.a.e.j(0.4),1)
t=A.M(A.a([m,w,A.r(p,A.d(""+o.r+" teses",p,p,p,p,p,A.af(p,p,q.a.e,p,p,p,p,p,p,p,p,11,p,p,B.q,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),B.h,p,p,new A.u(u,p,s,t,p,p,B.k),p,p,p,p,B.fL,p,p,p)],v),B.j,p,B.d,B.e,0,p,p)
s=A.af(p,p,B.f.j(0.45),p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p)
s=A.x(A.a([t,B.z,A.cT(p,B.t,!1,p,!0,B.v,p,A.cW(),p,p,p,p,p,p,2,A.eb(p,new A.cb(4,A.p(999),D.Bn),p,B.m6,p,p,p,p,!0,new A.cb(4,A.p(999),D.Bn),p,p,p,p,p,B.x,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,s,"Buscar nesta edi\xe7\xe3o\u2026",p,p,p,p,p,p,p,p,p,p,!0,!0,!1,p,D.a3b,p,p,p,p,p,p,p,p,p,p,p,p,p),B.H,!0,p,p,!0,p,!1,p,B.aH,p,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,new C.caC(q),p,p,p,!1,p,p,!1,p,!0,p,B.ak,p,p,p,p,p,p,p,p,p,p,p,B.kY,!0,B.ag,p,B.aQ,p,p,p,p)],v),B.j,p,B.d,B.e,0,B.i)
if(q.d==null)m=D.Xs
else if(x.length===0)m=D.aPD
else{m=A.a([],v)
for(w=x.length,r=0;r<x.length;x.length===w||(0,A.I)(x),++r)B.c.v(m,A.a([new C.afw(x[r],q.a.e,p),B.M],v))
m=A.bn(!0,p,m,p,p,D.b36,p,p,B.B,!1)}return new A.ac(p,n.a.b*0.92,A.x(A.a([new A.B(Am.a_T,s,p),E.oL,A.Z(m,1)],v),B.j,p,B.d,B.e,0,B.i),p)}}
C.afw.prototype={
K(){return new C.aHD()}}
C.aHD.prototype={
A(d){var x,w,v,u,t=this,s=null,r=t.a,q=r.c,p=A.p(12),o=A.ah(E.jH,1)
r=A.d(B.b.aN(B.m.n(q.c),2,"0"),s,s,s,s,s,A.af(s,s,r.d,s,s,s,s,s,s,s,s,11,s,s,B.q,s,s,!0,s,s,s,s,s,s,s,s),s,s,s)
x=A.Z(A.d(q.d,s,s,s,s,s,D.dUf,s,s,s),1)
w=t.e
v=w?A0.dp:M.lq
u=y.p
v=A.a([A.M(A.a([new A.B(Al.iG,r,s),B.ae,x,B.aL,A.cL(s,A.r(s,A.al(v,w?B.aj:B.f,s,s,s,14),B.h,s,s,D.aJq,s,32,s,s,s,s,s,32),B.H,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new C.bYR(t,q),s,s,s,s,s,s,s,s,s,s,!1,B.aJ)],u),B.n,s,B.d,B.e,0,s,s)],u)
r=q.e
if(r.length!==0){x=t.d?"Ocultar julgados":"Ver julgados"
x=A.a([B.M,A.cL(s,A.d(x.toUpperCase(),s,s,s,s,s,R.pI,s,s,s),B.H,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new C.bYS(t),s,s,s,s,s,s,s,s,s,s,!1,B.aJ)],u)
if(t.d)B.c.v(x,A.a([B.M,E.oL,B.M,A.d(r,s,s,s,s,s,Ac.awB,s,s,s)],u))
B.c.v(v,x)}return A.r(s,A.x(v,B.n,s,B.d,B.e,0,B.i),B.h,s,s,new A.u(B.x,s,o,p,s,s,B.k),s,s,s,s,B.bc,s,s,s)}}
var z=a.updateTypes(["C(vT)","a9<~>()","L<ux>()","C(Is)","o(o,vT)","c(vT)","c(Is)","S8(D)","C(ux)","R3(D)","S6(D)","~()","C(FC)","St(D)","C(FD)","ux(V<c,@>)","FC(V<c,@>)","FD(V<c,@>)"])
C.bko.prototype={
$1(d){return d.length!==0},
$S:1}
C.dKG.prototype={
$1(d){return d.length!==0},
$S:1}
C.dKH.prototype={
$1(d){var x=A.S("^[A-Z0-9]{2,6}$",!0,!1,!1,!1)
return x.b.test(d)},
$S:1}
C.dKI.prototype={
$1(d){return A.fX(d.toLowerCase(),A.S("(^|\\s|-)([a-z\xe0-\xff])",!0,!1,!1,!1),new C.dKJ(),null)},
$S:7}
C.dKJ.prototype={
$1(d){return A.n(d.dr(1))+d.dr(2).toUpperCase()},
$S:14}
C.dDr.prototype={
$0(){return A.a([],y.B)},
$S:z+2}
C.dMQ.prototype={
$1(d){var x=d.dr(1)
x.toString
return x},
$S:14}
C.dLj.prototype={
$1(d){var x=A.a6(d,"\\","\\\\")
x=A.a6(x,"(","\\(")
return A.a6(x,")","\\)")},
$S:7}
C.dLk.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=A.a([],y.s)
for(x=d.split("\n"),w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){for(u=B.b.dt(x[v],A.S("\\s+",!0,!1,!1,!1)),t=u.length,s="",r=0;r<u.length;u.length===t||(0,A.I)(u),++r){q=u[r]
if(q.length===0)continue
if(s.length===0)s=q
else{p=s+" "+q
if(p.length<=e)s=p
else{o.push(s)
s=q}}}o.push(s)}return o},
$S:526}
C.d0b.prototype={
$0(){var x=this.a
if(this.b)x.r=!0
else x.f=!0
x.e=null},
$S:0}
C.d0c.prototype={
$0(){var x,w=this.a,v=this.b
w.d=v
x=A.cl(v.e,y.N)
w.y=x
w.r=w.f=!1},
$S:0}
C.d0d.prototype={
$0(){var x=this.a
x.e=this.b
x.r=x.f=!1},
$S:0}
C.d0y.prototype={
$1(d){var x=this.a
if(x.bpM(d))x=x.w!=="favoritos"||x.y.k(0,d.a)
else x=!1
return x},
$S:z+3}
C.d0z.prototype={
$1(d){return d.d.length!==0},
$S:z+0}
C.d07.prototype={
$0(){return this.a.y.H(0,this.b.a)},
$S:0}
C.d08.prototype={
$0(){return this.a.y.E(0,this.b.a)},
$S:0}
C.d0a.prototype={
$0(){var x=this.a.c
x.toString
return A.dp(x)},
$S:0}
C.d09.prototype={
$0(){return this.a.HY(!0)},
$S:0}
C.d0p.prototype={
$1(d){var x=this.a
return x.l(new C.d0o(x,d))},
$S:3}
C.d0o.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.d0q.prototype={
$1(d){return d.c===this.a},
$S:z+0}
C.d0r.prototype={
$2(d,e){return d+e.d.length},
$S:z+4}
C.d0s.prototype={
$1(d){return d.c===this.a},
$S:z+0}
C.d0t.prototype={
$1(d){return d.c},
$S:z+5}
C.d0u.prototype={
$2(d,e){var x=new C.d0v()
return J.qd(x.$1(d),x.$1(e))},
$S:64}
C.d0v.prototype={
$1(d){var x
if(d==="STF")x=0
else x=d==="STJ"?1:2
return x},
$S:92}
C.d0x.prototype={
$0(){var x=this.a
return x.l(new C.d0w(x,this.b))},
$S:0}
C.d0w.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.d0e.prototype={
$1(d){return B.b.q(d.b)},
$S:z+6}
C.d0f.prototype={
$1(d){return d.length!==0},
$S:1}
C.d0g.prototype={
$0(){return this.a.b8D(this.b)},
$S:0}
C.d0i.prototype={
$0(){return C.Mg(this.a)},
$S:0}
C.d0h.prototype={
$0(){return this.a.HY(!0)},
$S:0}
C.d05.prototype={
$1(d){return new A.jQ(new C.d04(this.a,this.b),null)},
$S:72}
C.d04.prototype={
$2(d,e){var x,w=null,v=A.ab(d,B.T,y.w).w,u=this.b,t=C.dUy(u.c),s=A.p(6),r=u.d,q=r.length,p=q===1?"item":"itens",o=y.p
s=A.M(A.a([A.Z(A.x(A.a([A.M(A.a([t,B.aL,A.r(w,A.d(""+q+" "+p,w,w,w,w,w,A4.t8,w,w,w),B.h,w,w,new A.u(B.x,w,w,s,w,w,B.k),w,w,w,w,B.h5,w,w,w)],o),B.j,w,B.d,B.e,0,w,w),B.X,A.d(u.b,w,w,w,w,w,A3.IC,w,w,w)],o),B.n,w,B.d,B.e,0,B.i),1),A.b5(w,w,w,w,P.ea,w,w,new C.d02(d),w,w,w,"Fechar",w)],o),B.n,w,B.d,B.e,0,w,w)
p=A.a([],o)
for(t=r.length,q=this.a,x=0;x<r.length;r.length===t||(0,A.I)(r),++x)B.c.v(p,A.a([q.bhS(u,r[x],new C.d03(e)),B.z],o))
return new A.ac(w,v.a.b*0.9,A.x(A.a([new A.B(D.a0d,s,w),E.oL,A.Z(A.bn(!0,w,p,w,w,D.b3W,w,w,B.B,!1),1)],o),B.j,w,B.d,B.e,0,B.i),w)},
$S:601}
C.d02.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.d03.prototype={
$0(){return this.a.$1(new C.d01())},
$S:0}
C.d01.prototype={
$0(){},
$S:0}
C.d0k.prototype={
$0(){var x=0,w=A.l(y.H),v=this
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:x=2
return A.b(v.a.Nt(v.b,v.c),$async$$0)
case 2:v.d.$0()
return A.j(null,w)}})
return A.k($async$$0,w)},
$S:2}
C.d0l.prototype={
$0(){return this.a.aEj(this.b,this.c,"tese")},
$S:0}
C.d0m.prototype={
$0(){return this.a.aEj(this.b,this.c,"ementa")},
$S:0}
C.d0n.prototype={
$0(){var x,w,v,u=this.b,t=A.a([u.b,u.x,u.c,u.gw7()],y.s)
if(u.grf().length!==0)t.push("TESE:\n"+u.grf())
x=u.r
w=x.length!==0
if((w?x:u.d).length!==0)t.push("EMENTA:\n"+(w?x:u.d))
v=new A.R(t,new C.d0j(),y.U).a3(0,"\n\n")
u=this.a.c
u.toString
C.apO(u,v)},
$S:0}
C.d0j.prototype={
$1(d){return d.length!==0},
$S:1}
C.d06.prototype={
$1(d){var x=this,w=x.a,v=C.ecX(w.gvg())
w=w.a.d
w=A.kF(w,0,w.length,B.aU,!1)
return new C.S8(x.b,x.c,x.d,v,B.b.q(A.a6(w,"Art.","")),null)},
$S:z+7}
C.c11.prototype={
$1(d){var x=A.S("\\s+",!0,!1,!1,!1)
return B.b.q(A.a6(d,x," ")).toLowerCase()},
$S:7}
C.c0Z.prototype={
$0(){var x=this.a
x.e=!0
x.d=null},
$S:0}
C.c1_.prototype={
$0(){var x="explicacao",w=this.a,v=this.b
w.d=C.vb(v.h(0,x)).length===0?"Sem explica\xe7\xe3o dispon\xedvel.":C.vb(v.h(0,x))
w.e=!1},
$S:0}
C.c10.prototype={
$0(){return this.a.e=!1},
$S:0}
C.c13.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.c14.prototype={
$0(){return C.Mg(this.a.z)},
$S:0}
C.c15.prototype={
$0(){var x=this.b,w=A.a([x.b,x.x,x.c,x.gw7()],y.s),v=this.a
if(v.gQJ())w.push("TESE:\n"+x.grf())
if(v.gQI()){v=x.r
w.push("EMENTA:\n"+(v.length!==0?v:x.d))}C.apO(this.c,new A.R(w,new C.c12(),y.U).a3(0,"\n\n"))},
$S:0}
C.c12.prototype={
$1(d){return d.length!==0},
$S:1}
C.dBn.prototype={
$0(){return A.dp(this.a)},
$S:0}
C.dfy.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.dfz.prototype={
$0(){return this.a.d=A.a([],y.B)},
$S:0}
C.dfF.prototype={
$1(d){var x=this.a
return x.length===0||B.b.k(d.e.toLowerCase(),x)||B.b.k(d.c.toLowerCase(),x)||B.b.k(d.d.toLowerCase(),x)},
$S:z+8}
C.dfG.prototype={
$1(d){var x=this.a
return x.l(new C.dfE(x,d))},
$S:3}
C.dfE.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.dfC.prototype={
$0(){var x=this.a
return x.l(new C.dfB(x,this.b))},
$S:0}
C.dfB.prototype={
$0(){var x=this.a.f,w=this.b
if(x.k(0,w))x.H(0,w)
else x.E(0,w)},
$S:0}
C.dfD.prototype={
$0(){var x=this.a,w=x.c
w.toString
x=A.bk(new C.dfA(x,this.b,this.c),null,y.z)
return A.ad(w,!1).ai(x)},
$S:0}
C.dfA.prototype={
$1(d){var x=this.a,w=x.a.c,v=this.b,u=this.c,t=J.P(v),s=t.h(v,u)
u=t.h(v,u)
x.a.toString
return new C.R3(w.toUpperCase(),s.f,u,null,null,null)},
$S:z+9}
C.dfr.prototype={
$0(){var x=this.b
x.d=this.a.a
x.e=!1},
$S:0}
C.dfs.prototype={
$0(){return this.a.e=!1},
$S:0}
C.dfo.prototype={
$0(){var x=this.a
x.r=!0
x.w=null},
$S:0}
C.dfp.prototype={
$0(){var x=this.a
x.f=this.b
x.r=!1},
$S:0}
C.dfq.prototype={
$0(){var x=this.a
x.w="Falha ao carregar ac\xf3rd\xe3os"
x.f=A.a([],y.C)
x.r=!1},
$S:0}
C.dfx.prototype={
$0(){return this.a.Bv(!0)},
$S:0}
C.dft.prototype={
$0(){return this.a.Bv(!0)},
$S:0}
C.dfu.prototype={
$0(){return C.Mg(this.a.r)},
$S:0}
C.dfv.prototype={
$0(){return this.a.b8f(J.w(this.b,this.c))},
$S:0}
C.dfw.prototype={
$0(){return C.Mg(this.a.r)},
$S:0}
C.dfn.prototype={
$1(d){return new C.S6(this.a,null)},
$S:z+10}
C.c0k.prototype={
$1(d){var x=this.a.h(0,d)
return(x==null?"":x).length!==0},
$S:1}
C.c0l.prototype={
$1(d){return A.n(D.cXT.h(0,d))+"\n\n"+A.n(this.a.h(0,d))},
$S:7}
C.c0j.prototype={
$1(d){return new A.jQ(new C.c0i(this.a,this.b,this.c),null)},
$S:72}
C.c0i.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=y.p,i=A.a([],j)
for(x=this.b,w=A.N(x).i("bp<2>"),v=this.a,u=0;u<4;++u){t={}
s=D.ckQ[u]
t.a=null
r=t.a=s.a
q=r==="all"
if(q)p=new A.bp(x,w).aO(0,new C.c08())
else{p=x.h(0,r)
p.toString}t=p?new C.c09(t,v,d,x):k
p=new A.ap(16,16)
o=new A.as(D.oD,1,B.D,-1)
if(q)q=new A.bp(x,w).aO(0,new C.c0a())
else{q=x.h(0,r)
q.toString}q=q?B.f:B.a2.j(0.45)
i.push(A.cL(k,A.r(B.w,A.d(s.b,k,k,k,k,k,new A.t(!0,q,k,k,k,k,10.5,B.Y,k,0.6,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),B.I,k,k),B.h,k,k,new A.u(B.x,k,new A.bq(o,o,o,o),new A.ay(p,p,p,p),k,k,B.k),k,k,k,k,B.fM,k,k,k),B.H,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,t,k,k,k,k,k,k,k,k,k,k,!1,B.aJ))}i=A.a([D.aAu,B.aa,D.aAz,B.K,A2.uc(3.4,i,2,8,k,k,8,B.d5,!0),B.K,D.aAx,B.M],j)
for(w=["ementa","tema","tese"],t=w.length,s=this.c,u=0;u<t;++u){n=w[u]
q=x.h(0,n)
q.toString
q=q?new C.c0b(e,s,n):k
p=new A.ap(16,16)
o=new A.as(D.oD,1,B.D,-1)
m=s.h(0,n)
l=x.h(0,n)
l.toString
m=Ab.dPd(B.aj,k,k,l?new C.c0c(e,s,n):k,k,!1,m,k)
l=x.h(0,n)
l.toString
l=l?B.f:B.a2.j(0.45)
m=A.a([m,A.d(n.toUpperCase(),k,k,k,k,k,new A.t(!0,l,k,k,k,k,11,B.Y,k,0.8,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k)],j)
l=x.h(0,n)
l.toString
if(!l)B.c.v(m,A.a([B.bF,D.ele],j))
B.c.v(i,A.a([A.cL(k,A.r(k,new A.aU(B.F,B.d,B.e,B.j,k,B.i,k,0,m,k),B.h,k,k,new A.u(B.x,k,new A.bq(o,o,o,o),new A.ay(p,p,p,p),k,k,B.k),k,k,k,k,A7.m8,k,k,k),B.H,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,q,k,k,k,k,k,k,k,k,k,k,!1,B.aJ),B.ah],j))}i.push(B.M)
w=A.N(s).i("bp<2>")
x=new A.bp(s,w).aO(0,new C.c0d())?new C.c0e(v,d,s,x):k
v=new A.bp(s,w).aO(0,new C.c0f())?B.jb:D.YX
t=A.p(16)
q=A.al(A0.dp,new A.bp(s,w).aO(0,new C.c0g())?B.f:B.a2,k,k,k,16)
i.push(A.cL(k,A.r(B.w,A.M(A.a([q,B.O,A.d("COPIAR SELE\xc7\xc3O",k,k,k,k,k,A.af(k,k,new A.bp(s,w).aO(0,new C.c0h())?B.f:B.a2,k,k,k,k,k,k,k,k,12,k,k,B.Y,k,k,!0,k,0.8,k,k,k,k,k,k),k,k,k)],j),B.j,k,B.d,B.E,0,k,k),B.h,k,k,new A.u(v,k,k,t,k,k,B.k),k,48,k,k,k,k,k,k),B.H,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,x,k,k,k,k,k,k,k,k,k,k,!1,B.aJ))
return new A.B(D.b57,A.x(i,B.j,k,B.d,B.E,0,B.i),k)},
$S:561}
C.c08.prototype={
$1(d){return d},
$S:68}
C.c09.prototype={
$0(){var x,w,v,u,t,s,r,q=this
A.ad(q.c,!1).aH(null)
x=q.a.a
w=y.s
if(x==="all"){x=A.a([],w)
for(w=["ementa","tema","tese"],v=w.length,u=q.d,t=0;t<v;++t){s=w[t]
r=u.h(0,s)
r.toString
if(r)x.push(s)}}else x=A.a([x],w)
q.b.OQ(x)},
$S:0}
C.c0a.prototype={
$1(d){return d},
$S:68}
C.c0b.prototype={
$0(){return this.a.$1(new C.c07(this.b,this.c))},
$S:0}
C.c07.prototype={
$0(){var x=this.a,w=this.b,v=x.h(0,w)
v.toString
v=!v
x.m(0,w,v)
return v},
$S:0}
C.c0c.prototype={
$1(d){return this.a.$1(new C.c06(d,this.b,this.c))},
$S:498}
C.c06.prototype={
$0(){var x=this.a===!0
this.b.m(0,this.c,x)
return x},
$S:0}
C.c0d.prototype={
$1(d){return d},
$S:68}
C.c0e.prototype={
$0(){var x,w,v,u,t,s,r,q,p=this
A.ad(p.b,!1).aH(null)
x=A.a([],y.s)
for(w=["ementa","tema","tese"],v=w.length,u=p.c,t=p.d,s=0;s<v;++s){r=w[s]
q=u.h(0,r)
q.toString
if(q){q=t.h(0,r)
q.toString}else q=!1
if(q)x.push(r)}p.a.OQ(x)},
$S:0}
C.c0f.prototype={
$1(d){return d},
$S:68}
C.c0g.prototype={
$1(d){return d},
$S:68}
C.c0h.prototype={
$1(d){return d},
$S:68}
C.c0m.prototype={
$0(){return C.Mg(this.a.x)},
$S:0}
C.c0n.prototype={
$0(){var x=this.a,w=x.z
return C.Mg(w.length!==0?w:x.x)},
$S:0}
C.dqX.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.dqY.prototype={
$0(){return this.a.d=A.a([],y.t)},
$S:0}
C.dr0.prototype={
$1(d){var x=this.a
return x.length===0||B.b.k(d.d.toLowerCase(),x)||B.b.k(d.e.toLowerCase(),x)||B.b.k(""+d.c,x)},
$S:z+12}
C.dr1.prototype={
$0(){return A.dp(this.a)},
$S:0}
C.dr2.prototype={
$1(d){var x=this.a
return x.l(new C.dr_(x,d))},
$S:3}
C.dr_.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.dqZ.prototype={
$0(){return this.a.b8W(this.b)},
$S:0}
C.dqW.prototype={
$1(d){var x=this.a.a.c,w=x.toUpperCase()==="STJ"?B.cD:B.jG
return new C.St(x.toUpperCase(),this.b,w,null,null)},
$S:z+13}
C.cax.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cay.prototype={
$0(){return this.a.d=A.a([],y.h)},
$S:0}
C.caA.prototype={
$1(d){var x=this.a
return x.length===0||B.b.k(d.d.toLowerCase(),x)||B.b.k(d.e.toLowerCase(),x)},
$S:z+14}
C.caB.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.caC.prototype={
$1(d){var x=this.a
return x.l(new C.caz(x,d))},
$S:3}
C.caz.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.bYR.prototype={
$0(){var x=0,w=A.l(y.H),v,u=this,t
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:t=u.b
x=3
return A.b(A.nL(new A.mv(""+t.c+". "+t.d)),$async$$0)
case 3:t=u.a
if(t.c==null){x=1
break}t.l(new C.bYP(t))
A.fK(B.qE,new C.bYQ(t),y.H)
case 1:return A.j(v,w)}})
return A.k($async$$0,w)},
$S:2}
C.bYP.prototype={
$0(){return this.a.e=!0},
$S:0}
C.bYQ.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new C.bYN(x))},
$S:11}
C.bYN.prototype={
$0(){return this.a.e=!1},
$S:0}
C.bYS.prototype={
$0(){var x=this.a
return x.l(new C.bYO(x))},
$S:0}
C.bYO.prototype={
$0(){var x=this.a
return x.d=!x.d},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u
x(C,"eO4","esQ",15)
x(C,"eO5","exp",16)
x(C,"eO6","exq",17)
var v
w(v=C.ag9.prototype,"gboV","a00",1)
w(v,"gbe9","Zb",1)
w(C.ag6.prototype,"gb8O","b8P",11)})();(function inheritance(){var x=a.inheritMany
x(A.Q,[C.Is,C.vT,C.a8A,C.ux,C.a48,C.FC,C.FD])
x(A.c0,[C.bko,C.dKG,C.dKH,C.dKI,C.dKJ,C.dMQ,C.dLj,C.d0y,C.d0z,C.d0p,C.d0q,C.d0s,C.d0t,C.d0v,C.d0e,C.d0f,C.d05,C.d0j,C.d06,C.c11,C.c12,C.dfF,C.dfG,C.dfA,C.dfn,C.c0k,C.c0l,C.c0j,C.c08,C.c0a,C.c0c,C.c0d,C.c0f,C.c0g,C.c0h,C.dr0,C.dr2,C.dqW,C.caA,C.caC])
x(A.ck,[C.dDr,C.d0b,C.d0c,C.d0d,C.d07,C.d08,C.d0a,C.d09,C.d0o,C.d0x,C.d0w,C.d0g,C.d0i,C.d0h,C.d02,C.d03,C.d01,C.d0k,C.d0l,C.d0m,C.d0n,C.c0Z,C.c1_,C.c10,C.c13,C.c14,C.c15,C.dBn,C.dfy,C.dfz,C.dfE,C.dfC,C.dfB,C.dfD,C.dfr,C.dfs,C.dfo,C.dfp,C.dfq,C.dfx,C.dft,C.dfu,C.dfv,C.dfw,C.c09,C.c0b,C.c07,C.c06,C.c0e,C.c0m,C.c0n,C.dqX,C.dqY,C.dr1,C.dr_,C.dqZ,C.cax,C.cay,C.caB,C.caz,C.bYR,C.bYP,C.bYQ,C.bYN,C.bYS,C.bYO])
x(A.cK,[C.dLk,C.d0r,C.d0u,C.d04,C.c0i])
x(A.X,[C.Kr,C.S8,C.KO,C.R3,C.S6,C.L2,C.St,C.afw])
x(A.a7,[C.aUb,C.ag9,C.aUr,C.aUq,C.ag6,C.aUI,C.aL8,C.aHD])})()
A.bE(b.typeUniverse,JSON.parse('{"S8":{"X":[],"m":[]},"R3":{"X":[],"m":[]},"S6":{"X":[],"m":[]},"St":{"X":[],"m":[]},"afw":{"X":[],"m":[]},"Kr":{"X":[],"m":[]},"aUb":{"a7":["Kr"]},"ag9":{"a7":["S8"]},"KO":{"X":[],"m":[]},"aUr":{"a7":["KO"]},"aUq":{"a7":["R3"]},"ag6":{"a7":["S6"]},"L2":{"X":[],"m":[]},"aUI":{"a7":["L2"]},"aL8":{"a7":["St"]},"aHD":{"a7":["afw"]}}'))
var y=(function rtii(){var x=A.K
return{C:x("q<a48>"),O:x("q<F>"),R:x("q<fM>"),a:x("q<vT>"),G:x("q<Is>"),E:x("q<L<+(c,o)>>"),Y:x("q<V<c,@>>"),B:x("q<ux>"),D:x("q<+(c,L<ux>)>"),L:x("q<+(c,c)>"),m:x("q<+(c,o)>"),s:x("q<c>"),t:x("q<FC>"),h:x("q<FD>"),n:x("q<bl>"),p:x("q<m>"),S:x("q<pX>"),_:x("q<o>"),Z:x("a8A"),T:x("L<a48>"),I:x("L<V<c,@>>"),Q:x("L<ux>"),j:x("L<@>"),f:x("V<@,@>"),w:x("d5"),K:x("Q"),k:x("ux"),F:x("qV"),N:x("c"),y:x("FC"),W:x("FD"),M:x("R<vT>"),U:x("R<c>"),q:x("ff"),v:x("C"),z:x("@"),r:x("o"),g:x("L<@>?"),X:x("Q?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.edz=new A.E("Copiar ac\xf3rd\xe3o",null,L.ef,null,null,null,null,null,null,null,null)
D.aAu=new A.bW(B.a8,null,null,D.edz,null)
D.TD=new A.t(!0,B.aj,null,null,null,null,10,B.Y,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.egF=new A.E("OU SELECIONE O QUE QUISER",null,D.TD,null,null,null,null,null,null,null,null)
D.aAx=new A.bW(B.a8,null,null,D.egF,null)
D.e91=new A.E("Escolha uma op\xe7\xe3o r\xe1pida ou marque as partes que deseja copiar.",null,B.by,null,null,null,null,null,null,null,null)
D.aAz=new A.bW(B.a8,null,null,D.e91,null)
D.aGy=new A.ay(B.aA,B.aA,Y.RR,Y.RR)
D.oD=new A.F(1,0.16470588235294117,0.16470588235294117,0.1803921568627451,B.p)
D.Bn=new A.as(D.oD,1,B.D,-1)
D.aHS=new A.az(120,1/0,0,1/0)
D.aSh=new A.F(1,0.054901960784313725,0.47843137254901963,0.3333333333333333,B.p)
D.aTa=new A.F(1,0.043137254901960784,0.3607843137254902,0.25098039215686274,B.p)
D.c00=x([D.aSh,D.aTa,U.Ys],y.O)
D.bZ2=new A.aY(B.aO,B.b2,B.Q,D.c00,B.dx,null)
D.aIr=new A.u(null,null,null,B.eS,null,D.bZ2,B.k)
D.VZ=new A.as(E.jH,1,B.D,-1)
D.aHe=new A.bq(D.VZ,B.A,B.A,B.A)
D.Wv=new A.u(null,null,D.aHe,null,null,null,B.k)
D.aHc=new A.bq(B.A,B.A,D.VZ,B.A)
D.aJb=new A.u(B.L,null,D.aHc,null,null,null,B.k)
D.aJq=new A.u(B.x,null,null,null,null,null,B.ad)
D.XA=new A.hJ(2.2,null,null,null,null,B.aj,null,null,null,null)
D.Xs=new A.cU(B.w,null,null,D.XA,null)
D.ehb=new A.E("Nenhuma tese encontrada.",null,N.wu,null,null,null,null,null,null,null,null)
D.aPD=new A.cU(B.w,null,null,D.ehb,null)
D.aQO=new A.hJ(2.4,null,null,null,null,B.aj,null,null,null,null)
D.dP7=new A.ac(22,22,D.aQO,null)
D.ens=new A.E("Consultando Corpus927\u2026",null,B.bM,null,null,null,null,null,null,null,null)
D.cpA=x([D.dP7,B.ae,D.ens],y.p)
D.dIG=new A.aU(B.F,B.d,B.E,B.j,null,B.i,null,0,D.cpA,null)
D.aPT=new A.cU(B.w,null,null,D.dIG,null)
D.buy=new A.a4(U.O9,32,B.f,null,null,null)
D.aQl=new A.cU(B.w,null,null,D.buy,null)
D.xs=new A.F(1,0.2,0.2,0.2196078431372549,B.p)
D.YX=new A.F(1,0.10196078431372549,0.10196078431372549,0.10980392156862745,B.p)
D.edE=new A.E("Tema n\xe3o encontrado",null,B.he,null,null,null,null,null,null,null,null)
D.eaB=new A.E("Talvez o link esteja quebrado ou a colet\xe2nea tenha sido reimportada.",null,K.f3,B.I,null,null,null,null,null,null,null)
D.cBa=x([D.edE,B.ah,D.eaB],y.p)
D.aXH=new A.ea(B.B,B.d,B.e,B.j,null,B.i,null,0,D.cBa,null)
D.aWc=new A.F(1,0.13333333333333333,0.13333333333333333,0.14901960784313725,B.p)
D.b13=new A.hV(1,null,null,null,D.aWc,null)
D.Mj=new A.O(0,0,0,96)
D.a_v=new A.O(10,14,10,14)
D.b36=new A.O(12,12,12,40)
D.b3W=new A.O(16,14,16,40)
D.a0d=new A.O(20,16,12,14)
D.b52=new A.O(20,16,20,20)
D.b56=new A.O(20,20,20,24)
D.b57=new A.O(20,20,20,32)
D.a0s=new A.O(24,8,24,32)
D.b12=new A.hV(null,null,null,null,E.jH,null)
D.a0S=new A.aO(1,B.P,D.b12,null)
D.bpV=new A.a4(I.hr,14,null,null,null,null)
D.bqK=new A.a4(B.fu,16,B.ai,null,null,null)
D.brn=new A.a4(B.c_,14,B.aj,null,null,null)
D.brw=new A.a4(B.c_,20,B.aj,null,null,null)
D.bsj=new A.a4(H.hq,14,B.a2,null,null,null)
D.a3b=new A.a4(B.cX,18,B.a2,null,null,null)
D.btp=new A.a4(B.c_,16,B.aj,null,null,null)
D.btH=new A.a4(I.hr,null,B.f,null,null,null)
D.buW=new A.a4(B.c7,14,B.a2,null,null,null)
D.bnm=new A.ag(61099,"MaterialIcons",!1)
D.bva=new A.a4(D.bnm,10,Z.bC,null,null,null)
D.bwl=new A.a4(B.c_,20,B.ai,null,null,null)
D.bws=new A.a4(I.hr,18,B.f,null,null,null)
D.bwQ=new A.a4(B.bY,18,B.f,null,null,null)
D.aRv=new A.F(1,0.1803921568627451,0.06274509803921569,0.396078431372549,B.p)
D.a5I=x([B.cD,B.xv,D.aRv],y.O)
D.aTT=new A.F(1,0.027450980392156862,0.34901960784313724,0.5215686274509804,B.p)
D.a8N=x([B.jG,D.aTT,B.YB],y.O)
D.dyS=new A.Y("ementa","S\xd3 A EMENTA")
D.dum=new A.Y("tema","S\xd3 O TEMA")
D.dvR=new A.Y("tese","S\xd3 A TESE")
D.dzm=new A.Y("all","OS TR\xcaS (EMENTA + TEMA + TESE)")
D.ckQ=x([D.dyS,D.dum,D.dvR,D.dzm],y.L)
D.PZ=x([],y.a)
D.cu9=x([],y.B)
D.cu6=x([],y.t)
D.cu7=x([],y.h)
D.ctV=x([],y.m)
D.d8c={ementa:0,tema:1,tese:2}
D.cXT=new A.a2(D.d8c,["EMENTA","TEMA","TESE"],A.K("a2<c,c>"))
D.dev=new A.B(O.oP,D.Xs,null)
D.deL=new A.B(B.bc,B.oo,null)
D.SS=new A.ac(20,20,D.XA,null)
D.emo=new A.E("Carregando tema\u2026",null,B.bM,null,null,null,null,null,null,null,null)
D.c_B=x([D.SS,B.ae,D.emo],y.p)
D.dI2=new A.aU(B.F,B.al,B.e,B.j,null,B.i,null,0,D.c_B,null)
D.dfa=new A.B(O.oP,D.dI2,null)
D.e9X=new A.E("Nenhuma edi\xe7\xe3o publicada ainda.",null,N.wu,B.I,null,null,null,null,null,null,null)
D.dfl=new A.B(R.a_n,D.e9X,null)
D.elU=new A.E("Carregando colet\xe2neas\u2026",null,B.bM,null,null,null,null,null,null,null,null)
D.cxH=x([D.SS,B.ae,D.elU],y.p)
D.dI8=new A.aU(B.F,B.al,B.e,B.j,null,B.i,null,0,D.cxH,null)
D.dfp=new A.B(O.oP,D.dI8,null)
D.e8f=new A.E("Sem conte\xfado detalhado dispon\xedvel.",null,B.bM,B.I,null,null,null,null,null,null,null)
D.dfV=new A.B(S.uo,D.e8f,null)
D.dtG=new A.Y("",12)
D.dv2=new A.Y("",11)
D.dzq=new A.Y("Pesquisas Prontas, STF","Temas organizados pelo Supremo Tribunal Federal")
D.dzO=new A.Y("Pesquisas Prontas, STJ","Colet\xe2neas tem\xe1ticas do Superior Tribunal de Justi\xe7a")
D.aQE=new A.hJ(2,null,null,null,null,B.ai,null,null,null,null)
D.dOk=new A.ac(16,16,D.aQE,null)
D.e9J=new A.E("A IA est\xe1 preparando a explica\xe7\xe3o\u2026",null,W.mL,null,null,null,null,null,null,null,null)
D.c9e=x([D.dOk,B.ae,D.e9J],y.p)
D.dHZ=new A.aU(B.F,B.d,B.e,B.j,null,B.i,null,0,D.c9e,null)
D.d6E={de:0,da:1,do:2,das:3,dos:4,e:5}
D.dLr=new A.c5(D.d6E,6,A.K("c5<c>"))
D.dO8=new A.ac(44,null,null,null)
D.aQR=new A.hJ(2.2,null,null,null,null,B.f,null,null,null,null)
D.dOn=new A.ac(20,20,D.aQR,null)
D.dUf=new A.t(!0,B.f,null,null,null,null,13.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dUh=new A.t(!0,B.C,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dVN=new A.t(!0,B.f,null,null,null,null,14,B.q,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dVQ=new A.t(!0,Z.bC,null,null,null,null,9,B.Y,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dWo=new A.t(!0,A_.fH,null,null,null,null,10.5,B.Y,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aUW=new A.F(1,0.00784313725490196,0.17254901960784313,0.13333333333333333,B.p)
D.dYf=new A.t(!0,D.aUW,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e_G=new A.t(!0,B.a2,null,null,null,null,11,B.Y,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.awn=new A.t(!0,B.f,null,null,null,null,18,B.ao,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5u=new A.t(!0,A_.fH,null,null,null,null,10.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5N=new A.t(!0,B.cu,null,null,null,null,null,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eal=new A.E("Nenhum ac\xf3rd\xe3o extra\xeddo",null,B.hU,null,null,null,null,null,null,null,null)
D.e4S=new A.t(!0,B.dL,null,null,null,null,13,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ecK=new A.E("Erro ao carregar ac\xf3rd\xe3os",null,D.e4S,null,null,null,null,null,null,null,null)
D.dZD=new A.t(!0,B.f,null,null,null,null,24,B.fe,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.edX=new A.E("JURISPRUD\xcaNCIA EM TESES",null,D.dZD,B.I,null,null,null,null,null,null,null)
D.eeq=new A.E("O portal oficial do Corpus927 (ENFAM/STJ) est\xe1 temporariamente inst\xe1vel ou fora do ar. Consulte as decis\xf5es e ac\xf3rd\xe3os para este artigo diretamente nos tribunais:",null,F.TS,null,null,null,null,null,null,null,null)
D.eif=new A.E("Nenhum tema dispon\xedvel ainda",null,B.he,null,null,null,null,null,null,null,null)
D.eij=new A.E("Jurisprud\xeancia",null,B.is,null,null,null,null,null,null,null,null)
D.dXK=new A.t(!0,B.bb,null,null,null,null,11,B.Y,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ekg=new A.E("EXPLICA\xc7\xc3O DA IA",null,D.dXK,null,null,null,null,null,null,null,null)
D.ele=new A.E("indispon\xedvel",null,Ad.pM,null,null,null,null,null,null,null,null)
D.emd=new A.E("A jurisprud\xeancia da Constitui\xe7\xe3o Federal (e de algumas leis) n\xe3o \xe9 indexada pelo Corpus927. Consulte diretamente os portais oficiais do STF e STJ para este artigo:",null,F.TS,null,null,null,null,null,null,null,null)
D.emP=new A.E("Voc\xea ainda pode consultar diretamente no portal oficial.",null,B.by,B.I,null,null,null,null,null,null,null)})()};
(a=>{a["CY6pmcSG3A90CzMhkC37Jj0vL50="]=a.current})($__dart_deferred_initializers__);