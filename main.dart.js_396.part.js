((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,H,S,G,A5,O,I,A6,K,A7,A8,A9,T,U,P,Aa,V,Q,W,Ab,X,C={
jU(d){var x=d==null?null:B.b.q(J.a1(d))
return x==null?"":x},
aYG(d){var x
if(typeof d=="number")x=B.l.a8(d)
else{x=A.b8(C.jU(d),null)
if(x==null)x=0}return x},
eri(d){var x,w,v,u,t=C.jU(d.h(0,"id")),s=C.jU(d.h(0,"titulo")),r=C.jU(d.h(0,"numero_processo")),q=C.jU(d.h(0,"conteudo")),p=A.a([],y.s),o=y.g.a(d.h(0,"teses"))
o=J.aj(o==null?B.da:o)
while(o.t()){x=o.gC(o)
w=x==null?null:B.b.q(J.a1(x))
p.push(w==null?"":w)}o=y.U
p=A.G(new A.R(p,new C.bkJ(),o),o.i("J.E"))
o=C.jU(d.h(0,"tese"))
w=C.jU(d.h(0,"ementa"))
v=C.jU(d.h(0,"descricao"))
u=C.jU(d.h(0,"situacao"))
C.jU(d.h(0,"data_publicacao"))
return new C.Is(t,s,r,q,p,o,w,v,u,C.jU(d.h(0,"url_origem")))},
erh(d){var x,w,v,u,t=C.jU(d.h(0,"codigo")),s=C.jU(d.h(0,"label")),r=C.jU(d.h(0,"tribunal")),q=A.a([],y.G),p=y.g.a(d.h(0,"itens"))
p=J.aj(p==null?B.da:p)
x=y.f
w=y.N
v=y.z
while(p.t()){u=p.gC(p)
if(x.b(u))q.push(C.eri(J.cZ(u,w,v)))}return new C.vS(t,s,r,q)},
ety(d){return C.e35(d)},
e35(d){var x,w,v,u,t,s=J.P(d),r=C.jU(s.h(d,"id"))
C.jU(s.h(d,"tribunal"))
x=C.jU(s.h(d,"ramo"))
w=C.jU(s.h(d,"assunto"))
v=C.jU(s.h(d,"titulo"))
u=C.jU(s.h(d,"slug"))
t=C.jU(s.h(d,"query_url"))
C.aYG(s.h(d,"ordem"))
return new C.ux(r,x,w,v,u,t)},
eya(d){var x,w,v,u=J.P(d)
C.jU(u.h(d,"id"))
C.jU(u.h(d,"tribunal"))
x=C.aYG(u.h(d,"edicao"))
w=C.jU(u.h(d,"titulo"))
v=C.jU(u.h(d,"ramo"))
C.jU(u.h(d,"data_publicacao"))
return new C.FA(x,w,v,C.aYG(u.h(d,"total_teses")))},
eyb(d){var x=J.P(d)
C.jU(x.h(d,"id"))
C.aYG(x.h(d,"edicao"))
return new C.FB(C.aYG(x.h(d,"numero")),C.jU(x.h(d,"tese")),C.jU(x.h(d,"julgados")))},
edG(d){var x,w,v,u,t,s,r,q
if(d.length===0)return""
if(!B.b.k(d,"_")){x=A.S("[a-z\xe0\xe1\xe2\xe3\xe9\xea\xed\xf3\xf4\xf5\xfa\xe7]",!0,!1,!1,!1)
x=x.b.test(d)}else x=!1
if(x)return d
x=y.s
w=y.U
v=A.G(new A.R(A.a(d.split("_"),x),new C.dLe(),w),w.i("J.E"))
if(v.length===0)return d
u=new C.dLf()
t=new C.dLg()
s=A.a([],x)
for(r=0;r<v.length;++r){q=v[r]
if(u.$1(q)&&r===0)s.push(q)
else if(D.dKS.k(0,q.toLowerCase()))s.push(q.toLowerCase())
else s.push(t.$1(q))}if(u.$1(B.c.gN(s))&&s.length>1)return B.c.gN(s)+", "+A.c3(s,1,null,y.N).a3(0," ")
return B.c.a3(s," ")},
aZs(d,e,f){var x=A.hH(1,B.b.q('"art. '+f+'" '+e),B.aU,!0)
switch(d){case"stf":return"https://jurisprudencia.stf.jus.br/pages/search?base=acordaos&sinonimo=true&plural=true&page=1&pageSize=10&queryString="+x+"&sort=_score&sortBy=desc"
case"stj":return"https://scon.stj.jus.br/SCON/pesquisar.jsp?b=ACOR&livre="+x
default:return"https://www.jusbrasil.com.br/jurisprudencia/busca?q="+x}},
eJx(d){var x,w,v,u,t,s,r,q=A.H(y.N,y.Q)
for(x=d.length,w=0;w<d.length;d.length===x||(0,A.I)(d),++w){v=d[w]
J.bh(q.bm(0,v.c,new C.dDS()),v)}x=q.$ti.i("bs<1>")
u=A.G(new A.bs(q,x),x.i("J.E"))
B.c.eg(u)
x=A.a([],y.D)
for(t=u.length,w=0;w<u.length;u.length===t||(0,A.I)(u),++w){s=u[w]
r=q.h(0,s)
r.toString
x.push(new A.Y(s,r))}return x},
ef1(d){return B.b.q(A.fW(d,A.S("\\*\\*([^*]+)\\*\\*",!0,!1,!1,!1),new C.dNp(),null))},
eeV(d){var x,w,v,u,t,s,r,q=d.Q
q=q.length!==0?q:d.w
x=B.b.q(q)
q=y.N
w=A.a5(["ementa","","tema","","tese",""],q,q)
if(x.length===0)return w
for(q=A.S("\\*\\*(Ementa|Tema|Tese)\\*\\*\\s*([\\s\\S]*?)(?=\\n\\s*\\*\\*(?:Ementa|Tema|Tese)\\*\\*|$)",!1,!1,!1,!1).hL(0,x),q=new A.o4(q.a,q.b,q.c),v=y.F,u=!1;q.t();u=!0){t=q.d
s=(t==null?v.a(t):t).b
r=s[1].toLowerCase()
s=s[2]
s.toString
w.m(0,r,C.ef1(s))}if(!u)w.m(0,"ementa",C.ef1(x))
return w},
eU2(d){var x,w,v,u,t=null,s=B.b.dt(d,A.S("(\\*\\*[^*]+\\*\\*)",!0,!1,!1,!1)),r=A.a([],y.n)
for(x=s.length,w=0;w<s.length;s.length===x||(0,A.I)(s),++w){v=s[w]
if(B.b.O(v,"**")&&B.b.cJ(v,"**")&&v.length>4){u=B.b.Z(v,2,v.length-2)
r.push(new A.bm(u,t,t,B.a3,t,t,t,t,t,t,D.e5k))}else if(v.length!==0)r.push(new A.bm(v,t,t,B.a3,t,t,t,t,t,t,t))}return A.eF(A.bA(r,t,t,t,t,t,t,t,t,t,t),t,t,t,A.ae(t,t,B.f.j(0.9),t,t,t,t,t,t,t,t,12.5,t,t,t,t,1.6,!0,t,t,t,t,t,t,t,t),t)},
eQo(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=new C.dLS(),k=new C.dLT(),j=A.a([new A.Y(e,16),D.dt7],y.m)
for(x=d.length,w=0;w<d.length;d.length===x||(0,A.I)(d),++w){v=d[w]
u=B.b.q(v.b)
if(u.length===0)continue
j.push(new A.Y(v.a.toUpperCase(),11))
for(v=k.$2(u,92),u=v.length,t=0;t<v.length;v.length===u||(0,A.I)(v),++t)j.push(new A.Y(v[t],11))
j.push(D.dut)}s=A.a([],y.E)
for(r=0;x=j.length,r<x;r=q){q=r+46
s.push(B.c.dW(j,r,q>x?x:q))}if(s.length===0)s.push(D.cth)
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
return new Uint8Array(A.jc(B.fv.bF(x.charCodeAt(0)==0?x:x)))},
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
bkJ:function bkJ(){},
vS:function vS(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a8K:function a8K(d,e,f,g,h){var _=this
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
a4h:function a4h(d,e,f,g,h,i,j,k,l,m){var _=this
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
FA:function FA(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.r=g},
FB:function FB(d,e,f){this.c=d
this.d=e
this.e=f},
dLe:function dLe(){},
dLf:function dLf(){},
dLg:function dLg(){},
dLh:function dLh(){},
dDS:function dDS(){},
dNp:function dNp(){},
dLS:function dLS(){},
dLT:function dLT(){},
vd(d){var x=d==null?null:B.b.q(J.a1(d))
return x==null?"":x},
dUE(d){var x
if(typeof d=="number")x=B.l.a8(d)
else{x=A.b8(C.vd(d),null)
if(x==null)x=0}return x},
Mi(d){var x=0,w=A.l(y.H),v,u
var $async$Mi=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:u=A.jA(d)
if(u==null){x=1
break}x=3
return A.b(A.iW(u,B.ec,null),$async$Mi)
case 3:case 1:return A.j(v,w)}})
return A.k($async$Mi,w)},
aq_(d,e){var x=0,w=A.l(y.H)
var $async$aq_=A.h(function(f,g){if(f===1)return A.i(g,w)
for(;;)switch(x){case 0:x=2
return A.b(A.nK(new A.mt(e)),$async$aq_)
case 2:if(d.e!=null)d.a_(y.q).f.aK(A.cI(null,null,null,null,null,B.v,null,A.d("Copiado",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
return A.j(null,w)}})
return A.k($async$aq_,w)},
Gy(d){var x=0,w=A.l(y.I),v,u,t,s,r,q,p,o
var $async$Gy=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:x=3
return A.b(d.aF(0,B.D2),$async$Gy)
case 3:p=f
o=A.a([],y.Y)
for(u=J.aj(y.j.a(p)),t=y.f,s=y.N,r=y.z;u.t();){q=u.gC(u)
if(t.b(q))o.push(J.cZ(q,s,r))}v=o
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$Gy,w)},
dBq(d){var x,w,v,u,t=y.f
if(t.b(d))return J.cZ(d,y.N,y.z)
if(typeof d=="string"&&d.length!==0)try{x=B.R.bu(0,d,null)
if(t.b(x)){t=J.cZ(x,y.N,y.z)
return t}}catch(u){w=A.a0(u)
v=A.ak(u)}return B.bI},
U2(d,e,f,g,h,i,j){return C.eL_(d,e,f,g,h,i,j)},
eL_(b3,b4,b5,b6,b7,b8,b9){var x=0,w=A.l(y.Z),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2
var $async$U2=A.h(function(c0,c1){if(c0===1){t.push(c1)
x=u}for(;;)switch(x){case 0:a8=A.kD(b7,0,b7.length,B.aU,!1)
a9=B.b.q(A.a6(a8,"Art.",""))
a8=y.N
d=A.dU([b9,b9.toLowerCase()],a8)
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
return A.b(C.Gy(d.a0("jurisprudencia_leis_map").az(0,"corpus_lei_id, nome_exibicao, ativo").ih("slug_local",a1)),$async$U2)
case 3:d=b2.aj(c1)
for(;;){if(!d.t()){a2=null
break}a2=d.gC(d)
if(J.B(J.w(a2,"ativo"),!0))break}s=b6.length!==0?b6:b9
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
return A.b(C.Gy(a0.a0("vade_mecum_leis").az(0,"slug, nome, numero_lei, ano_lei").jv("slug.eq."+b9+",tabela_nome.eq."+b9).bA(1)),$async$U2)
case 11:p=c1
if(J.cf(p))q=J.eK(p)
a0=q
if(C.vd(a0==null?null:J.w(a0,"nome")).length!==0){a0=q
a3=C.vd(a0==null?null:J.w(a0,"nome"))}else a3=s
o=a3
a0=q
if(C.vd(a0==null?null:J.w(a0,"numero_lei")).length!==0){a0=q
a4=C.vd(a0==null?null:J.w(a0,"numero_lei"))}else{a0=A.S("\\d[\\d.]*",!0,!1,!1,!1).bo(b3)
a4=a0==null?null:a0.b[0]}n=a4
d=d.b.ax
d===$&&A.f()
a0=q
a0=a0==null?null:J.w(a0,"ano_lei")
x=12
return A.b(d.qY("corpus927-descobrir",A.a5(["slug_local",b9,"nome",o,"numero_lei",n,"ano_lei",a0,"apply",!0],a8,y.z)).aF(0,B.lg),$async$U2)
case 12:m=c1
l=C.dBq(m.a)
k=J.w(l,"matched")
if(J.B(J.w(l,"confident"),!0)&&y.f.b(k)){r=C.dUE(J.w(k,"corpus_lei_id"))
s=J.aq(o)!==0?o:C.vd(J.w(k,"nome"))}else s=o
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
r=C.dUE(d.h(a2,"corpus_lei_id"))
if(C.vd(d.h(a2,"nome_exibicao")).length!==0)s=C.vd(d.h(a2,"nome_exibicao"))
case 5:j=A.au(a8)
u=14
d=$.b_().b
d===$&&A.f()
x=17
return A.b(C.Gy(d.a0("jurisprudencia_favoritos").az(0,"corpus_item_id").a9("slug_local",b9).a9("numero_artigo",a9)),$async$U2)
case 17:i=c1
h=A.au(a8)
for(d=J.aj(i);d.t();){g=d.gC(d)
a0=J.w(g,"corpus_item_id")
a0=a0==null?null:B.b.q(J.a1(a0))
if(a0==null)a0=""
J.bh(h,a0)}j=h
u=2
x=16
break
case 14:u=13
b1=t.pop()
f=A.a0(b1)
e=A.ak(b1)
x=16
break
case 13:x=2
break
case 16:if(J.B(r,-1)){v=new C.a8K(s,D.Q6,0,!0,j)
x=1
break}h=$.b_().b
h===$&&A.f()
h=h.ax
h===$&&A.f()
b2=C
x=18
return A.b(h.qY("corpus927-fetch",A.a5(["corpus_lei_id",r,"numero_artigo",a9,"force",b4],a8,y.K)).aF(0,As.a_6),$async$U2)
case 18:l=b2.dBq(c1.a)
if(C.vd(l.h(0,"error")).length!==0)throw A.y(A.aS(C.vd(l.h(0,"error"))))
h=A.a([],y.a)
d=y.g.a(l.h(0,"categorias"))
d=J.aj(d==null?B.da:d)
a0=y.f
a6=y.z
while(d.t()){a7=d.gC(d)
if(a0.b(a7))h.push(C.erh(J.cZ(a7,a8,a6)))}v=new C.a8K(s,h,C.dUE(l.h(0,"total_itens")),!1,j)
x=1
break
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$U2,w)},
dVa(d){var x=null,w=d==="STF"?B.bj:B.aj,v=w.j(0.18),u=A.p(6),t=A.ah(w.j(0.45),1)
return A.r(x,A.d(d,x,x,x,x,x,A.ae(x,x,w,x,x,x,x,x,x,x,x,10,x,x,B.Y,x,x,!0,x,1,x,x,x,x,x,x),x,x,x),B.h,x,x,new A.u(v,x,t,u,x,x,B.k),x,x,x,x,B.h4,x,x,x)},
exj(d,e,f,g,h,i){return new C.Ks(i,g,f,h,e,d,null)},
eav(d,e,f,g,h,i,j,k,l){var x,w,v,u=null,t=A.ac(e,B.bt,y.w).w,s=y.p,r=A.a([new A.dL(new C.dBN(e),"Voltar",u),A.Z(A.x(A.a([A.d(f.toUpperCase(),u,u,u,u,u,A.ae(u,u,B.f.j(0.7),u,u,u,u,u,u,u,u,10,u,u,u,u,u,!0,u,2.4,u,u,u,u,u,u),u,u,u),A.d(l.toUpperCase(),u,u,u,u,u,D.awi,u,u,u)],s),B.j,u,B.d,B.e,0,B.i),1)],s)
if(h!=null){x=i?u:h
w=B.C.j(0.25)
v=i?D.dea:D.bvU
r.push(A.cL(u,A.r(u,v,B.h,u,u,new A.u(w,u,u,u,u,u,B.af),u,44,u,u,u,u,u,44),B.G,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,u,u,u,u,u,u,u,u,!1,B.aJ))}else r.push(D.dNy)
r=A.M(r,B.j,u,B.d,B.e,0,u,u)
x=B.f.j(0.15)
w=A.p(16)
v=A.ah(B.f.j(0.25),1)
w=A.a([A.r(u,A.al(g,B.f,u,u,u,28),B.h,u,u,new A.u(x,u,v,w,u,u,B.k),u,56,u,u,u,u,u,56),B.z,A.d(k,u,u,u,u,u,Aa.fk,B.I,u,u)],s)
if(j.length!==0)B.c.v(w,A.a([B.aa,A.d(j,u,u,u,u,u,A.ae(u,u,B.f.j(0.85),u,u,u,u,u,u,u,u,14,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),B.I,u,u)],s))
if(d!=null)B.c.v(w,A.a([B.aE,new A.b4(A2.tD,d,u)],s))
return A.r(u,A.x(A.a([new A.C(new A.O(16,t.r.b+12,16,8),r,u),new A.C(D.a0x,A.x(w,B.j,u,B.d,B.e,0,B.i),u)],s),B.j,u,B.d,B.e,0,B.i),B.h,u,u,D.aIf,u,u,u,u,u,u,u,u)},
exJ(d){return new C.KP(d,null)},
ey3(d){return new C.L3(d,null)},
Ks:function Ks(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aUq:function aUq(d){var _=this
_.e=_.d=null
_.f=!0
_.r=!1
_.w="todos"
_.x=""
_.y=d
_.c=_.a=null},
d0V:function d0V(d,e){this.a=d
this.b=e},
d0W:function d0W(d,e){this.a=d
this.b=e},
d0X:function d0X(d,e){this.a=d
this.b=e},
d1h:function d1h(d){this.a=d},
d1i:function d1i(){},
d0R:function d0R(d,e){this.a=d
this.b=e},
d0S:function d0S(d,e){this.a=d
this.b=e},
d0U:function d0U(d){this.a=d},
d0T:function d0T(d){this.a=d},
d18:function d18(d){this.a=d},
d17:function d17(d,e){this.a=d
this.b=e},
d19:function d19(d){this.a=d},
d1a:function d1a(){},
d1b:function d1b(d){this.a=d},
d1c:function d1c(){},
d1d:function d1d(){},
d1e:function d1e(){},
d1g:function d1g(d,e){this.a=d
this.b=e},
d1f:function d1f(d,e){this.a=d
this.b=e},
d0Y:function d0Y(){},
d0Z:function d0Z(){},
d1_:function d1_(d,e){this.a=d
this.b=e},
d11:function d11(d){this.a=d},
d10:function d10(d){this.a=d},
d0P:function d0P(d,e){this.a=d
this.b=e},
d0O:function d0O(d,e){this.a=d
this.b=e},
d0M:function d0M(d){this.a=d},
d0N:function d0N(d){this.a=d},
d0L:function d0L(){},
d13:function d13(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d14:function d14(d,e,f){this.a=d
this.b=e
this.c=f},
d15:function d15(d,e,f){this.a=d
this.b=e
this.c=f},
d16:function d16(d,e){this.a=d
this.b=e},
d12:function d12(){},
d0Q:function d0Q(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Sb:function Sb(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
agk:function agk(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
c1K:function c1K(){},
c1H:function c1H(d){this.a=d},
c1I:function c1I(d,e){this.a=d
this.b=e},
c1J:function c1J(d){this.a=d},
c1M:function c1M(d){this.a=d},
c1N:function c1N(d){this.a=d},
c1O:function c1O(d,e,f){this.a=d
this.b=e
this.c=f},
c1L:function c1L(){},
dBN:function dBN(d){this.a=d},
KP:function KP(d,e){this.c=d
this.a=e},
aUG:function aUG(d){var _=this
_.d=null
_.e=""
_.f=d
_.c=_.a=null},
dgi:function dgi(d,e){this.a=d
this.b=e},
dgj:function dgj(d){this.a=d},
dgp:function dgp(d){this.a=d},
dgq:function dgq(d){this.a=d},
dgo:function dgo(d,e){this.a=d
this.b=e},
dgm:function dgm(d,e){this.a=d
this.b=e},
dgl:function dgl(d,e){this.a=d
this.b=e},
dgn:function dgn(d,e,f){this.a=d
this.b=e
this.c=f},
dgk:function dgk(d,e,f){this.a=d
this.b=e
this.c=f},
R6:function R6(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aUF:function aUF(){var _=this
_.d=null
_.e=!0
_.f=null
_.r=!1
_.c=_.a=_.w=null},
dgb:function dgb(d,e){this.a=d
this.b=e},
dgc:function dgc(d){this.a=d},
dg8:function dg8(d){this.a=d},
dg9:function dg9(d,e){this.a=d
this.b=e},
dga:function dga(d){this.a=d},
dgh:function dgh(d){this.a=d},
dgd:function dgd(d){this.a=d},
dge:function dge(d){this.a=d},
dgf:function dgf(d,e,f){this.a=d
this.b=e
this.c=f},
dgg:function dgg(d){this.a=d},
dg7:function dg7(d){this.a=d},
S9:function S9(d,e){this.c=d
this.a=e},
agh:function agh(){this.d=$
this.c=this.a=null},
c12:function c12(d){this.a=d},
c13:function c13(d){this.a=d},
c11:function c11(d,e,f){this.a=d
this.b=e
this.c=f},
c10:function c10(d,e,f){this.a=d
this.b=e
this.c=f},
c0R:function c0R(){},
c0S:function c0S(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
c0T:function c0T(){},
c0U:function c0U(d,e,f){this.a=d
this.b=e
this.c=f},
c0Q:function c0Q(d,e){this.a=d
this.b=e},
c0V:function c0V(d,e,f){this.a=d
this.b=e
this.c=f},
c0P:function c0P(d,e,f){this.a=d
this.b=e
this.c=f},
c0W:function c0W(){},
c0X:function c0X(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
c0Y:function c0Y(){},
c0Z:function c0Z(){},
c1_:function c1_(){},
c14:function c14(d){this.a=d},
c15:function c15(d){this.a=d},
L3:function L3(d,e){this.c=d
this.a=e},
aUX:function aUX(){var _=this
_.d=null
_.e=""
_.c=_.a=null},
drk:function drk(d,e){this.a=d
this.b=e},
drl:function drl(d){this.a=d},
dro:function dro(d){this.a=d},
drp:function drp(d){this.a=d},
drq:function drq(d){this.a=d},
drn:function drn(d,e){this.a=d
this.b=e},
drm:function drm(d,e){this.a=d
this.b=e},
drj:function drj(d,e){this.a=d
this.b=e},
Sw:function Sw(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aLm:function aLm(){var _=this
_.d=null
_.e=""
_.c=_.a=null},
cbi:function cbi(d,e){this.a=d
this.b=e},
cbj:function cbj(d){this.a=d},
cbl:function cbl(d){this.a=d},
cbm:function cbm(d){this.a=d},
cbn:function cbn(d){this.a=d},
cbk:function cbk(d,e){this.a=d
this.b=e},
afH:function afH(d,e,f){this.c=d
this.d=e
this.a=f},
aHR:function aHR(){var _=this
_.e=_.d=!1
_.c=_.a=null},
bZw:function bZw(d,e){this.a=d
this.b=e},
bZu:function bZu(d){this.a=d},
bZv:function bZv(d){this.a=d},
bZs:function bZs(d){this.a=d},
bZx:function bZx(d){this.a=d},
bZt:function bZt(d){this.a=d}},D,Y,Z,L,Ac,A_,F,E,R,Ad,Ae,M,Af,Ag,Ah,Ai,Aj,A0,N,Ak,Al,Am,An,Ao,A1,Ap,A2,Aq,Ar,A3,As,At,Au,Av,A4,Aw
J=c[1]
A=c[0]
B=c[2]
H=c[581]
S=c[602]
G=c[350]
A5=c[372]
O=c[361]
I=c[571]
A6=c[425]
K=c[742]
A7=c[669]
A8=c[230]
A9=c[323]
T=c[576]
U=c[517]
P=c[582]
Aa=c[368]
V=c[279]
Q=c[366]
W=c[740]
Ab=c[524]
X=c[477]
C=a.updateHolder(c[9],C)
D=c[732]
Y=c[724]
Z=c[733]
L=c[489]
Ac=c[739]
A_=c[743]
F=c[738]
E=c[471]
R=c[744]
Ad=c[99]
Ae=c[701]
M=c[415]
Af=c[491]
Ag=c[745]
Ah=c[444]
Ai=c[746]
Aj=c[371]
A0=c[692]
N=c[735]
Ak=c[410]
Al=c[747]
Am=c[426]
An=c[748]
Ao=c[481]
A1=c[341]
Ap=c[741]
A2=c[656]
Aq=c[309]
Ar=c[178]
A3=c[216]
As=c[749]
At=c[734]
Au=c[737]
Av=c[736]
A4=c[362]
Aw=c[352]
C.Is.prototype={
grg(){var x=this.f
if(!(x.length!==0)){x=this.e
x=x.length===0?"":B.c.gN(x)}return x},
gw6(){var x=this.w
if(!(x.length!==0)){x=this.e
x=x.length>1?x[1]:""}return x},
gaq(){return this.b}}
C.vS.prototype={}
C.a8K.prototype={}
C.ux.prototype={
gaq(){return this.e}}
C.a4h.prototype={
gaq(){return this.c}}
C.FA.prototype={
gaq(){return this.d}}
C.FB.prototype={}
C.Ks.prototype={
K(){return new C.aUq(A.au(y.N))}}
C.aUq.prototype={
gvg(){var x,w=this.d
w=w==null?null:w.a
if(w==null){w=this.a
x=w.e
w=x.length!==0?x:w.c}return w},
a2(){this.a7()
this.HY(!1)},
HY(d){return this.bh4(d)},
bh4(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$HY=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:s.l(new C.d0V(s,d))
u=4
p=s.a
o=p.c
n=p.d
m=p.e
l=p.f
k=p.r
x=7
return A.b(C.U2(p.w,d,k,m,n,l,o),$async$HY)
case 7:j=f
r=j
if(s.c==null){x=1
break}s.l(new C.d0W(s,r))
u=2
x=6
break
case 4:u=3
h=t.pop()
q=A.a0(h)
if(s.c==null){x=1
break}s.l(new C.d0X(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$HY,w)},
bpA(d){var x,w,v=B.b.q(this.x).toLowerCase()
if(v.length===0)return!0
x=!0
if(!B.b.k(d.b.toLowerCase(),v))if(!B.b.k(d.c.toLowerCase(),v)){w=d.d
if(!B.b.k(w.toLowerCase(),v))if(!B.b.k(d.grg().toLowerCase(),v)){x=d.r
x=x.length!==0?x:w
x=B.b.k(x.toLowerCase(),v)}}return x},
gbSw(){var x,w,v,u,t,s=this.d,r=s==null?null:s.b
if(r==null)r=D.Q6
s=A.a([],y.a)
for(x=r.length,w=0;w<r.length;r.length===x||(0,A.I)(r),++w){v=r[w]
u=this.w
if(u==="todos"||u==="favoritos"||v.c===u){u=v.d
t=A.a2(u).i("R<1>")
u=A.G(new A.R(u,new C.d1h(this),t),t.i("J.E"))
s.push(new C.vS(v.a,v.b,v.c,u))}}x=y.M
s=A.G(new A.R(s,new C.d1i(),x),x.i("J.E"))
return s},
gbQu(){var x,w,v,u,t,s=A.H(y.N,y.r),r=this.d
r=r==null?null:r.b
if(r==null)r=D.Q6
x=r.length
w=0
for(;w<r.length;r.length===x||(0,A.I)(r),++w){v=r[w]
u=v.c
t=s.h(0,u)
if(t==null)t=0
s.m(0,u,t+v.d.length)}return s},
Nq(d,e){return this.bbo(d,e)},
bbo(d,e){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$Nq=A.h(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:n=$.b_()
m=n.b
m===$&&A.f()
p=m.gaL().e.a
p=(p==null?null:p.r)==null
if(p){s.c.a_(y.q).f.aK(A.cI(null,null,null,null,null,B.v,null,A.d("Fa\xe7a login para favoritar",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
x=1
break}m=m.gaL().e.a
r=(m==null?null:m.r).a
m=e.a
q=A.b8(m,null)
u=4
p=s.y.k(0,m)
n=n.b
x=p?7:9
break
case 7:n=n.a0("jurisprudencia_favoritos").hj(0).a9("user_id",r)
p=q
x=10
return A.b(n.a9("corpus_item_id",p==null?m:p),$async$Nq)
case 10:s.l(new C.d0R(s,e))
x=8
break
case 9:n=n.a0("jurisprudencia_favoritos")
m=s.a
p=m.c
m=m.d
m=A.kD(m,0,m.length,B.aU,!1)
x=11
return A.b(n.ex(0,A.a5(["user_id",r,"corpus_item_id",q,"categoria",d.b,"titulo",e.b,"conteudo",e.d,"url_origem",e.z,"slug_local",p,"numero_artigo",B.b.q(A.a6(m,"Art.",""))],y.N,y.X)),$async$Nq)
case 11:s.l(new C.d0S(s,e))
n=s.c
if(n!=null)n.a_(y.q).f.aK(A.cI(null,null,null,null,null,B.v,null,A.d("Adicionado aos favoritos",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
case 8:u=2
x=6
break
case 4:u=3
l=t.pop()
n=s.c
if(n!=null)n.a_(y.q).f.aK(A.cI(null,null,null,null,null,B.v,null,A.d("N\xe3o foi poss\xedvel favoritar agora",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Nq,w)},
A(d){var x=null,w=A.ac(d,B.T,y.w).w.a.a>=1024?56:16,v=this.bfX()
return A.bx(x,B.L,A.x(A.a([v,A.Z(this.f?D.aPE:A.bo(!0,x,A.a([A.aR(new A.b4(Z.ol,this.bz8(),x),x,x,x)],y.p),x,x,new A.O(w,16,w,96),x,x,B.B,!1),1)],y.p),B.j,x,B.d,B.e,0,B.i),x,x,x)},
bfX(){var x,w,v,u,t=this,s=null,r=t.c
r.toString
r=A.ac(r,B.bt,y.w).w
x=C.edG(t.gvg())
w=t.a.d
w=A.kD(w,0,w.length,B.aU,!1)
v=y.p
w=A.Z(A.x(A.a([D.ehZ,A.d(x+", Art. "+B.b.q(A.a6(w,"Art.","")),s,1,B.w,s,s,B.bD,s,s,s)],v),B.j,s,B.am,B.e,0,B.i),1)
x=t.r
u=x?s:new C.d0T(t)
return A.r(s,new A.b4(B.i1,A.M(A.a([B.eM,new A.dL(new C.d0U(t),"Voltar",s),w,A.b5(s,s,s,s,x?D.dNN:D.bt9,s,s,u,s,s,s,"Atualizar cache",s),B.O],v),B.j,s,B.d,B.e,0,s,s),s),B.h,s,s,D.aIX,s,s,s,s,new A.O(0,r.r.b,0,0),s,s,s)},
bz8(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h="Art.",g="Buscar ac\xf3rd\xe3os sobre este artigo"
if(j.e!=null)return j.bhC()
x=j.d
if(x==null)return B.b5
if(x.d){w=A.p(16)
v=A.ah(E.jJ,1)
u=j.gvg()
t=j.a.d
t=A.kD(t,0,t.length,B.aU,!1)
s=y.p
t=A.M(A.a([D.bqY,B.O,A.Z(A.d(u+", Art. "+B.b.q(A.a6(t,h,"")),i,i,i,i,i,O.c_,i,i,i),1)],s),B.j,i,B.d,B.e,0,i,i)
u=j.gvg()
r=j.a.d
r=A.kD(r,0,r.length,B.aU,!1)
u=j.Oe("STF",g,C.aZs("stf",u,B.b.q(A.a6(r,h,""))),B.bj)
r=j.gvg()
q=j.a.d
q=A.kD(q,0,q.length,B.aU,!1)
return A.r(i,A.x(A.a([t,B.z,D.elT,B.a7,u,B.X,j.Oe("STJ",g,C.aZs("stj",r,B.b.q(A.a6(q,h,""))),B.aj)],s),B.n,i,B.d,B.e,0,B.i),B.h,i,i,new A.u(B.y,i,v,w,i,i,B.k),i,i,i,i,B.ak,i,i,i)}p=j.gbSw()
o=j.gbQu()
w=x.c
v=""+w
u=A.bA(i,i,i,i,i,i,i,i,i,O.c_,v+" ")
t=y.p
u=A.a([A.M(A.a([D.bsS,B.aS,A.eF(A.bA(A.a([u,A.bA(i,i,i,i,i,i,i,i,i,B.bM,w===1?"resultado":"resultados")],y.R),i,i,i,i,i,i,i,i,i,i),i,i,i,i,i),B.bE,D.bun,B.bx,A.d(""+j.y.a,i,i,i,i,i,B.bD,i,i,i)],t),B.j,i,B.d,B.e,0,i,i),B.z],t)
if(o.a!==0||j.y.a!==0){w=A.p(999)
s=A.ah(D.oG,1)
v=A.a([j.aJc("todos","Todos \xb7 "+v)],t)
for(r=new A.bt(o,A.N(o).i("bt<1,2>")).gS(0);r.t();){n=r.d
q=n.a
v.push(j.aJd(q,q+" \xb7 "+n.b,q))}v.push(j.aJc("favoritos","\u2665 "+j.y.a))
B.c.v(u,A.a([A.dF(A.r(i,A.M(v,B.j,i,B.d,B.e,0,i,i),B.h,i,i,new A.u(B.y,i,s,w,i,i,B.k),i,i,i,i,B.eX,i,i,i),i,B.G,i,i,i,i,!1,B.F),B.z],t))}w=A.ae(i,i,B.f.j(0.45),i,i,i,i,i,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i)
u.push(A.cT(i,B.t,!1,i,!0,B.v,i,A.cX(),i,i,i,i,i,i,2,A.eb(i,new A.cb(4,A.p(999),D.Bw),i,B.oQ,i,i,i,i,!0,new A.cb(4,A.p(999),D.Bw),i,i,i,i,i,B.y,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,w,"Buscar por ementa, processo\u2026",i,i,i,i,i,i,i,i,i,i,!0,!0,!1,i,D.a3g,i,i,i,i,i,i,i,i,i,i,i,i,i),B.G,!0,i,i,!0,i,!1,i,B.aI,i,i,i,i,i,i,i,i,i,1,i,i,!1,"\u2022",i,new C.d18(j),i,i,i,!1,i,i,!1,i,!0,i,B.ak,i,i,i,i,i,i,i,i,i,i,i,B.kX,!0,B.ag,i,B.aP,i,i,i,i))
u.push(B.aE)
if(p.length===0){w=A.al(B.c1,B.a2.j(0.45),i,i,i,40)
u.push(new A.C(At.a_w,A.x(A.a([w,B.z,A.d(j.w==="favoritos"?"Nenhum favorito ainda.":"Nenhuma jurisprud\xeancia encontrada para este artigo.",i,i,i,i,i,N.wx,B.I,i,i)],t),B.j,i,B.d,B.e,0,B.i),i))}else for(w=j.bEW(p),v=w.length,s=A.a2(p).i("R<1>"),m=0;m<w.length;w.length===v||(0,A.I)(w),++m){l=w[m]
r=A.a([new A.aV(B.F,B.d,B.e,B.j,i,B.i,i,0,A.a([C.dVa(l),B.ad,D.a0Y,B.ad,A.d(""+new A.R(p,new C.d19(l),s).ca(0,0,new C.d1a())+" itens",i,i,i,i,i,B.dC,i,i,i)],t),i),B.X],t)
for(q=B.c.gS(p),k=new A.j9(q,new C.d1b(l));k.t();)B.c.v(r,A.a([j.bhA(q.gC(0)),B.M],t))
r.push(B.a7)
B.c.v(u,r)}return A.x(u,B.n,i,B.d,B.e,0,B.i)},
bEW(d){var x=new A.ab(d,new C.d1c(),A.a2(d).i("ab<1,c>")).dd(0),w=A.G(x,A.N(x).c)
B.c.b9(w,new C.d1d())
return w},
aJd(d,e,f){var x,w,v,u=null,t=this.w===d,s=f!=null
if(s)x=f==="STF"?B.bj:B.aj
else x=B.bW
w=t?x:B.K
v=A.p(999)
if(t)s=s?B.f:B.C
else s=B.a2
return A.cL(u,A.r(B.x,A.d(e,u,u,u,u,u,A.ae(u,u,s,u,u,u,u,u,u,u,u,13,u,u,B.p,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),B.h,u,u,new A.u(w,u,u,v,u,u,B.k),u,36,u,u,B.qH,u,u,u),B.G,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.d1g(this,d),u,u,u,u,u,u,u,u,u,u,!1,B.aJ)},
aJc(d,e){return this.aJd(d,e,null)},
bhA(d){var x,w,v,u,t=null,s=d.d,r=new A.ab(s,new C.d0Y(),A.a2(s).i("ab<1,c>")).bE(0,new C.d0Z()),q=A.kB(r,4,r.$ti.i("J.E")).a3(0," \xb7 ")
r=A.p(16)
x=A.ah(E.jJ,1)
w=y.p
v=A.a([A.d(d.b,t,1,B.w,t,t,M.er,t,t,t)],w)
if(q.length!==0)B.c.v(v,A.a([B.aF,A.d(q,t,1,B.w,t,t,B.bD,t,t,t)],w))
v=A.Z(A.x(v,B.n,t,B.d,B.e,0,B.i),1)
u=A.p(999)
return A.cL(t,A.r(t,A.M(A.a([v,B.ad,A.r(B.x,A.d(""+s.length,t,t,t,t,t,Av.avl,t,t,t),B.h,t,Au.Wo,new A.u(B.bW,t,t,u,t,t,B.k),t,24,t,t,F.a0D,t,t,t),B.bx,F.EC],w),B.j,t,B.d,B.e,0,t,t),B.h,t,t,new A.u(B.y,t,x,r,t,t,B.k),t,t,t,t,B.bd,t,t,t),B.G,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new C.d1_(this,d),t,t,t,t,t,t,t,t,t,t,!1,B.aJ)},
Oe(d,e,f,g){var x=null,w=g.j(0.16),v=A.p(12),u=A.ah(g.j(0.45),1),t=y.p
return A.cL(x,A.r(x,A.M(A.a([A.Z(A.x(A.a([A.d(d,x,x,x,x,x,A.ae(x,x,g,x,x,x,x,x,x,x,x,16,x,x,B.p,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),A.d(e,x,x,x,x,x,A.ae(x,x,g.j(0.85),x,x,x,x,x,x,x,x,12,x,x,x,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],t),B.n,x,B.d,B.e,0,B.i),1),A.al(I.hr,g,x,x,x,18)],t),B.j,x,B.d,B.e,0,x,x),B.h,x,x,new A.u(w,x,u,v,x,x,B.k),x,x,x,x,B.ac,x,x,x),B.G,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.d11(f),x,x,x,x,x,x,x,x,x,x,!1,B.aJ)},
bhC(){var x,w,v,u,t=this,s=null,r="Art.",q=B.m5.j(0.45),p=A.p(16),o=A.ah(B.ai.j(0.35),1),n=t.gvg(),m=t.a.d
m=A.kD(m,0,m.length,B.aU,!1)
x=y.p
m=A.M(A.a([D.bvN,B.O,A.Z(A.d(n+", Art. "+B.b.q(A.a6(m,r,"")),s,s,s,s,s,O.c_,s,s,s),1),A.fj(D.bpn,s,Ac.Uv,new C.d10(t),s)],x),B.j,s,B.d,B.e,0,s,s)
n=t.gvg()
w=t.a.d
w=A.kD(w,0,w.length,B.aU,!1)
n=t.Oe("STF","Pesquisar ac\xf3rd\xe3os no STF",C.aZs("stf",n,B.b.q(A.a6(w,r,""))),B.bj)
w=t.gvg()
v=t.a.d
v=A.kD(v,0,v.length,B.aU,!1)
w=t.Oe("STJ","Pesquisar ac\xf3rd\xe3os no STJ",C.aZs("stj",w,B.b.q(A.a6(v,r,""))),B.aj)
v=t.gvg()
u=t.a.d
u=A.kD(u,0,u.length,B.aU,!1)
return A.r(s,A.x(A.a([m,B.z,D.ee4,B.a7,n,B.X,w,B.X,t.Oe("Jusbrasil","Pesquisa unificada em todos os tribunais",C.aZs("jusbrasil",v,B.b.q(A.a6(u,r,""))),B.a2)],x),B.n,s,B.d,B.e,0,B.i),B.h,s,s,new A.u(q,s,o,p,s,s,B.k),s,s,s,s,B.ak,s,s,s)},
b8u(d){var x=null,w=this.c
w.toString
A.dp(B.L,x,new C.d0P(this,d),x,w,!0,!0,!0,G.dH,x,x,!1,!1,y.H)},
bhG(d,e,f){var x,w,v,u=this,t=null,s=u.y.k(0,e.a),r=A.p(16),q=A.ah(E.jJ,1),p=y.p,o=A.a([],p),n=e.b
if(n.length!==0)o.push(A.d(n,t,t,t,t,t,N.IG,t,t,t))
n=e.x
if(n.length!==0){x=B.aj.j(0.15)
w=A.p(999)
v=A.ah(B.aj.j(0.35),1)
o.push(A.r(t,A.d(n.toUpperCase(),t,t,t,t,t,D.dVS,t,t,t),B.h,t,t,new A.u(x,t,v,w,t,t,B.k),t,t,t,t,B.Mw,t,t,t))}o=A.a([A.cv(B.az,o,B.aM,t,6,8)],p)
n=e.c
if(n.length!==0)B.c.v(o,A.a([B.aa,A.d(n,t,t,t,t,t,L.f1,t,t,t)],p))
o=A.Z(A.x(o,B.n,t,B.d,B.e,0,B.i),1)
n=s?"Remover favorito":"Favoritar"
x=s?B.df:B.c4
o=A.a([A.M(A.a([o,A.b5(t,t,t,t,A.al(x,s?B.cu:B.a2,t,t,t,t),t,t,new C.d13(u,d,e,f),t,t,t,n,t)],p),B.n,t,B.d,B.e,0,t,t)],p)
if(e.gw6().length!==0)B.c.v(o,A.a([B.ah,A.d(e.gw6(),t,t,t,t,t,A.ae(t,t,B.f.j(0.85),t,t,t,t,t,t,t,t,14,t,t,t,t,1.55,!0,t,t,t,t,t,t,t,t),t,t,t)],p))
o.push(B.z)
p=A.a([],p)
if(e.grg().length!==0)p.push(A.Z(u.awI("Ver tese",B.c1,B.bW,B.C,new C.d14(u,d,e)),1))
if(e.grg().length!==0){n=e.r
n=(n.length!==0?n:e.d).length!==0}else n=!1
if(n)p.push(B.O)
n=e.r
if((n.length!==0?n:e.d).length!==0)p.push(A.Z(u.awI("Ver ementa",B.bU,D.oG,B.f,new C.d15(u,d,e)),1))
p.push(B.O)
p.push(A.Z(u.awJ("Copiar",H.lp,B.K,B.f,new C.d16(u,e),!0),1))
o.push(A.M(p,B.j,t,B.d,B.e,0,t,t))
return A.r(t,A.x(o,B.n,t,B.d,B.e,0,B.i),B.h,t,t,new A.u(B.y,t,q,r,t,t,B.k),t,t,t,t,B.ac,t,t,t)},
awJ(d,e,f,g,h,i){var x=null,w=A.p(999),v=i?A.ah(D.xw,1):x
return A.cL(x,A.r(B.x,A.M(A.a([A.al(e,g,x,x,x,16),B.aS,new A.bO(1,B.al,A.d(d,x,1,B.w,x,x,A.ae(x,x,g,x,x,x,x,x,x,x,x,13,x,x,B.p,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),x)],y.p),B.j,x,B.d,B.E,0,x,x),B.h,x,x,new A.u(f,x,v,w,x,x,B.k),x,44,x,x,x,x,x,x),B.G,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,h,x,x,x,x,x,x,x,x,x,x,!1,B.aJ)},
awI(d,e,f,g,h){return this.awJ(d,e,f,g,h,!1)},
aEd(d,e,f){var x=null,w=this.c
w.toString
A.dp(B.L,x,new C.d0Q(this,d,e,f),x,w,!0,!0,!0,G.dH,x,x,!1,!1,y.H)}}
C.Sb.prototype={
K(){return new C.agk()}}
C.agk.prototype={
gQD(){var x=this.a,w=x.e
return(w==="tese"||w==="ambos")&&x.d.grg().length!==0},
gQC(){var x,w=this.a,v=w.e
if(!(v==="ementa"||v==="ambos"))return!1
w=w.d
x=w.r
x=x.length!==0?x:w.d
if(x.length===0)return!1
w=new C.c1K()
return!J.B(w.$1(x),w.$1(this.a.d.grg()))},
ga1f(){var x=this.a.e
if(x==="tese")x="Tese"
else x=x==="ementa"?"Ementa":"Inteiro teor"
return x},
a_R(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$a_R=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:s.l(new C.c1H(s))
u=4
o=$.b_().b
o===$&&A.f()
o=o.ax
o===$&&A.f()
n=y.N
r=A.H(n,n)
J.bn(r,"titulo",s.a.d.b)
J.bn(r,"categoria",s.a.c.b)
J.bn(r,"tribunal",s.a.c.c)
J.bn(r,"numero_processo",s.a.d.c)
J.bn(r,"situacao",s.a.d.x)
if(s.gQD())J.bn(r,"tese",s.a.d.grg())
if(s.gQC()){n=s.a.d
m=n.r
n=m.length!==0?m:n.d
J.bn(r,"ementa",n)}J.bn(r,"descricao",s.a.d.gw6())
J.bn(r,"lei",s.a.f)
J.bn(r,"artigo","Art. "+s.a.r)
x=7
return A.b(o.qY("jurisprudencia-explicar",r).aF(0,B.nq),$async$a_R)
case 7:q=e
p=C.dBq(q.a)
if(C.vd(J.w(p,"error")).length!==0){r=A.aS(C.vd(J.w(p,"error")))
throw A.y(r)}if(s.c==null){x=1
break}s.l(new C.c1I(s,p))
u=2
x=6
break
case 4:u=3
k=t.pop()
if(s.c==null){x=1
break}s.l(new C.c1J(s))
s.c.a_(y.q).f.aK(A.cI(null,null,null,null,null,B.v,null,A.d("Falha ao gerar explica\xe7\xe3o",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$a_R,w)},
Z2(){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m,l
var $async$Z2=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
p=t.a
o=p.d.b
o=o.length===0?t.ga1f():o+", "+t.ga1f()
s=A.a([new A.Y("Lei",p.f+", Art. "+p.r)],y.L)
p=t.a.d.c
if(p.length!==0)J.bh(s,new A.Y("Processo",p))
if(t.a.d.gw6().length!==0)J.bh(s,new A.Y("Descri\xe7\xe3o",t.a.d.gw6()))
if(t.gQD())J.bh(s,new A.Y("Tese",t.a.d.grg()))
if(t.gQC()){p=t.a.d
n=p.r
p=n.length!==0?n:p.d
J.bh(s,new A.Y("Ementa",p))}p=t.a.d.z
if(p.length!==0)J.bh(s,new A.Y("Fonte",p))
r=C.eQo(s,o)
s=t.a
p=s.f
s=s.r
o=A.S('[\\\\/:*?"<>|]',!0,!1,!1,!1)
s=A.a6("Jurisprud\xeancia - "+p+" - Art. "+s+".pdf",o," ")
p=A.S("\\s+",!0,!1,!1,!1)
q=A.a6(s,p," ")
s=$.ro()
p=A.a([Ar.RQ(r,"application/pdf",q)],y.S)
o=A.a([q],y.s)
n=t.a
x=6
return A.b(s.hr(0,A8.t9(o,p,null,"Jurisprud\xeancia, "+n.f+", Art. "+n.r)),$async$Z2)
case 6:v=1
x=5
break
case 3:v=2
l=u.pop()
s=t.c
if(s!=null)s.a_(y.q).f.aK(A.cI(null,null,null,null,null,B.v,null,A.d("Falha ao gerar PDF",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$Z2,w)},
A(d){var x,w,v,u,t,s=this,r=null,q=s.a.d,p=A.ac(d,B.T,y.w).w,o=C.dVa(s.a.c.c),n=A.p(6),m=y.p
n=A.a([o,A.r(r,A.d(s.a.c.b,r,r,r,r,r,T.t9,r,r,r),B.h,r,r,new A.u(B.y,r,r,n,r,r,B.k),r,r,r,r,B.h4,r,r,r)],m)
o=q.x
if(o.length!==0){x=B.aj.j(0.15)
w=A.p(999)
v=A.ah(B.aj.j(0.35),1)
n.push(A.r(r,A.d(o.toUpperCase(),r,r,r,r,r,D.e51,r,r,r),B.h,r,r,new A.u(x,r,v,w,r,r,B.k),r,r,r,r,B.Mw,r,r,r))}o=A.cv(B.az,n,B.aM,r,6,6)
n=q.b
o=A.a([o,B.X,A.d(n.length===0?s.ga1f():n+", "+s.ga1f(),r,r,r,r,r,A4.IK,r,r,r)],m)
if(q.gw6().length!==0)B.c.v(o,A.a([B.ah,A.d(q.gw6(),r,r,r,r,r,A.ae(r,r,B.f.j(0.8),r,r,r,r,r,r,r,r,14,r,r,r,r,1.5,!0,r,r,r,r,r,r,r,r),r,r,r)],m))
n=q.c
if(n.length!==0)B.c.v(o,A.a([B.ah,A.d(n,r,r,r,r,r,L.f1,r,r,r)],m))
o=A.M(A.a([A.Z(A.x(o,B.n,r,B.d,B.e,0,B.i),1),A.b5(r,r,r,r,Q.eb,r,r,new C.c1M(d),r,r,r,"Fechar",r)],m),B.n,r,B.d,B.e,0,r,r)
n=A.a([],m)
if(s.gQD()){x=s.aII("Tese")
w=A.p(12)
v=A.ah(E.jJ,1)
B.c.v(n,A.a([x,A.r(r,A.d(q.grg(),r,r,r,r,r,A.ae(r,r,B.f.j(0.9),r,r,r,r,r,r,r,r,15,r,r,r,r,1.65,!0,r,r,r,r,r,r,r,r),r,r,r),B.h,r,r,new A.u(B.y,r,v,w,r,r,B.k),r,r,r,r,B.ac,r,r,r),B.d1],m))}if(s.gQC()){x=s.aII("Ementa")
w=q.r
w=w.length!==0?w:q.d
B.c.v(n,A.a([x,A.d(w,r,r,r,r,r,A.ae(r,r,B.f.j(0.9),r,r,r,r,r,r,r,r,15,r,r,r,r,1.65,!0,r,r,r,r,r,r,r,r),r,r,r),B.d1],m))}if(!s.gQD()&&!s.gQC())n.push(D.dfm)
if(s.e||s.d!=null){x=A.M(A.a([D.bqb,B.aS,D.ejZ,B.ad,A.Z(A.Dj(B.ai.j(0.35),r,r),1)],m),B.j,r,B.d,B.e,0,r,r)
w=B.ai.j(0.06)
v=A.p(12)
u=A.ah(B.ai.j(0.35),1)
if(s.e&&s.d==null)t=D.dHr
else{t=s.d
if(t==null)t=""
t=A.d(t,r,r,r,r,r,A.ae(r,r,B.f.j(0.9),r,r,r,r,r,r,r,r,14,r,r,r,r,1.6,!0,r,r,r,r,r,r,r,r),r,r,r)}B.c.v(n,A.a([x,B.X,A.r(r,t,B.h,r,r,new A.u(w,r,u,v,r,r,B.k),r,r,r,r,B.ac,r,r,r)],m))}n=A.Z(A.bo(!0,r,n,r,r,D.b4y,r,r,B.B,!1),1)
x=A.a([],m)
if(q.z.length!==0)x.push(s.acB("Abrir no site",I.hr,new C.c1N(q)))
x.push(s.acB("Baixar PDF",Aw.r1,s.gbdY()))
x.push(s.auK("Explicar",B.fu,s.e?r:s.gboJ(),B.m5,B.bc))
x.push(s.acB("Copiar tudo",H.lp,new C.c1O(s,q,d)))
return new A.aa(r,p.a.b*0.9,A.x(A.a([new A.C(D.a0j,o,r),E.oO,n,A.r(r,A.cv(B.az,x,B.aM,r,8,8),B.h,r,r,D.WA,r,r,r,r,B.bb,r,r,r)],m),B.j,r,B.d,B.e,0,B.i),r)},
aII(d){var x=null
return new A.C(B.bk,A.M(A.a([A.d(d.toUpperCase(),x,x,x,x,x,D.e_8,x,x,x),B.ad,D.a0Y],y.p),B.j,x,B.d,B.e,0,x,x),x)},
auK(d,e,f,g,h){var x=null,w=h==null,v=w?B.K:h,u=A.p(10)
w=w?A.ah(D.xw,1):x
return A.cL(x,A.r(B.x,A.M(A.a([A.al(e,g,x,x,x,16),B.aS,A.d(d,x,x,x,x,x,A.ae(x,x,g,x,x,x,x,x,x,x,x,13.5,x,x,B.p,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],y.p),B.j,x,B.d,B.E,0,x,x),B.h,x,D.aHG,new A.u(v,x,w,u,x,x,B.k),x,44,x,x,B.qH,x,x,x),B.G,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,x,x,x,x,!1,B.aJ)},
acB(d,e,f){return this.auK(d,e,f,B.f,null)}}
C.KP.prototype={
K(){return new C.aUG(A.au(y.N))}}
C.aUG.prototype={
a2(){this.a7()
this.n9()},
n9(){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q,p,o,n
var $async$n9=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
t.a.toString
r=$.b_().b
r===$&&A.f()
n=J
x=6
return A.b(C.Gy(r.a0("jurisprudencia_prontas").az(0,"*").a9("tribunal",t.a.c.toUpperCase()).ce(0,"ramo",!0).ce(0,"assunto",!0).ce(0,"ordem",!0).ce(0,"titulo",!0)),$async$n9)
case 6:r=n.bB(e,C.eOW(),y.k)
r=A.G(r,r.$ti.i("at.E"))
q=r
s=q
if(t.c!=null)t.l(new C.dgi(t,s))
v=1
x=5
break
case 3:v=2
o=u.pop()
if(t.c!=null)t.l(new C.dgj(t))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$n9,w)},
A(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=A.ac(d,B.T,y.w).w.a.a>=1024?56:16,m=p.a.c.toUpperCase()==="STF"?D.dyR:D.dzf,l=B.b.q(p.e).toLowerCase(),k=p.d
if(k==null)k=D.ctw
k=J.bG(k,new C.dgp(l))
x=A.G(k,k.$ti.i("J.E"))
w=C.eJx(x)
k=p.a.c
v=B.f.j(0.95)
u=A.p(999)
t=y.p
k=C.eav(A.r(o,A.M(A.a([A.al(B.cS,B.ld.j(0.7),o,o,o,18),A.Z(A.cT(o,B.t,!1,o,!0,B.v,o,A.cX(),o,o,o,o,o,o,2,A.eb(o,B.lU,o,D.a_C,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.ae(o,o,B.ld.j(0.5),o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),"Buscar tema ou ramo",o,o,o,o,o,o,o,o,o,o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.G,!0,o,o,!0,o,!1,o,B.aI,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,new C.dgq(p),o,o,o,!1,o,o,!1,o,!0,o,B.ak,o,o,o,o,o,o,o,o,o,o,o,D.dXJ,!0,B.ag,o,B.aP,o,o,o,o),1)],t),B.j,o,B.d,B.e,0,o,o),B.h,o,o,new A.u(v,o,o,u,o,o,B.k),o,o,o,o,B.cc,o,o,o),d,"Cole\xe7\xf5es",B.dR,o,!1,m.b,m.a.toUpperCase(),k.toUpperCase())
if(p.d==null)v=D.deQ
else if(w.length===0){v=A.p(16)
u=A.ah(D.xw,1)
v=A.r(o,A.x(A.a([D.ehV,B.ah,A.d("A cole\xe7\xe3o de "+p.a.c.toUpperCase()+" ainda n\xe3o foi importada. Pe\xe7a ao administrador para rodar a importa\xe7\xe3o.",o,o,o,o,o,L.f1,B.I,o,o)],t),B.j,o,B.d,B.e,0,B.i),B.h,o,o,new A.u(o,o,u,v,o,o,B.k),o,o,o,o,B.c9,o,o,o)}else{v=A.a([],t)
for(u=w.length,s=l.length!==0,r=0;r<w.length;w.length===u||(0,A.I)(w),++r){q=w[r]
B.c.v(v,A.a([p.brX(q.a,q.b,s),B.z],t))}v=A.x(v,B.j,o,B.d,B.e,0,B.i)}return A.bx(o,B.L,A.bo(!0,o,A.a([k,new A.C(new A.O(n,24,n,0),A.aR(new A.b4(Z.ol,v,o),o,o,o),o)],t),o,o,D.Mr,o,o,B.B,!1),o,o,o)},
brX(d,e,f){var x,w,v,u=null,t=f||this.f.k(0,d),s=A.p(16),r=A.ah(E.jJ,1),q=A.d(d,u,u,u,u,u,B.hd,u,u,u),p=J.P(e),o=p.gD(e),n=p.gD(e)===1?"":"s",m=y.p
n=A.Z(A.x(A.a([q,B.aF,A.d(""+o+" tema"+n,u,u,u,u,u,W.mP,u,u,u)],m),B.n,u,B.d,B.e,0,B.i),1)
q=A.a([A.cL(u,new A.C(B.fr,A.M(A.a([n,A.al(t?Aj.O0:A5.oY,B.a2,u,u,u,18)],m),B.j,u,B.d,B.e,0,u,u),u),B.G,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.dgm(this,d),u,u,u,u,u,u,u,u,u,u,!1,B.aJ)],m)
if(t){o=A.a([E.oO],m)
for(x=0;x<p.gD(e);++x){n=A.a([],m)
if(p.h(e,x).d.length!==0){w=p.h(e,x)
v=B.aj.j(0.85)
n.push(A.d(w.d.toUpperCase(),u,u,u,u,u,new A.t(!0,v,u,u,u,u,10.5,B.Y,u,0.8,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),u,u,u))}n.push(A.d(p.h(e,x).e,u,u,u,u,u,B.Iz,u,u,u))
n=A.a([A.cL(u,new A.C(Aq.e5,new A.aV(B.F,B.d,B.e,B.j,u,B.i,u,0,A.a([new A.aO(1,B.P,A.x(n,B.n,u,B.d,B.e,0,B.i),u),F.EC],m),u),u),B.G,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.dgn(this,e,x),u,u,u,u,u,u,u,u,u,u,!1,B.aJ)],m)
if(x<p.gD(e)-1)n.push(D.b0w)
B.c.v(o,n)}B.c.v(q,o)}return A.r(u,A.x(q,B.j,u,B.d,B.e,0,B.i),B.h,u,u,new A.u(B.y,u,r,s,u,u,B.k),u,u,u,u,u,u,u,u)}}
C.R6.prototype={
K(){return new C.aUF()}}
C.aUF.prototype={
a2(){var x=this
x.a7()
x.d=x.a.e
x.ZI()},
ZI(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$ZI=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.d!=null){s.e=!1
s.Bu(!1)
x=1
break}u=4
q={}
q.a=null
s.a.toString
p=$.b_().b
p===$&&A.f()
p=p.a0("jurisprudencia_prontas").az(0,"*")
o=s.a.d
x=7
return A.b(C.Gy(p.a9("slug",A.kD(o,0,o.length,B.aU,!1)).bA(1)),$async$ZI)
case 7:n=e
r=n
if(J.cf(r))q.a=C.e35(J.eK(r))
if(s.c==null){x=1
break}s.l(new C.dgb(q,s))
if(q.a!=null)s.Bu(!1)
u=2
x=6
break
case 4:u=3
l=t.pop()
if(s.c!=null)s.l(new C.dgc(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$ZI,w)},
Bu(d){return this.bhe(d)},
bhe(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$Bu=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=s.d
if(p==null){x=1
break}s.l(new C.dg8(s))
u=4
s.a.toString
x=7
return A.b(s.Yq(p,d),$async$Bu)
case 7:r=f
if(s.c==null){x=1
break}s.l(new C.dg9(s,r))
u=2
x=6
break
case 4:u=3
o=t.pop()
if(s.c==null){x=1
break}s.l(new C.dga(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Bu,w)},
Yq(d,e){return this.ba7(d,e)},
ba7(a0,a1){var x=0,w=A.l(y.T),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$Yq=A.h(function(a2,a3){if(a2===1)return A.i(a3,w)
for(;;)switch(x){case 0:e=$.b_().b
e===$&&A.f()
e=e.ax
e===$&&A.f()
u=y.N
d=C
x=3
return A.b(e.qY("jurisprudencia-prontas-scrape",A.a5(["pesquisa_id",a0.a,"force",a1],u,y.K)).aF(0,B.nq),$async$Yq)
case 3:t=d.dBq(a3.a)
e=A.a([],y.C)
s=y.g.a(t.h(0,"acordaos"))
s=J.aj(s==null?B.da:s)
r=y.f
q=y.z
while(s.t()){p=s.gC(s)
if(r.b(p)){o=J.cZ(p,u,q)
n=o.h(0,"id")
if(n!=null)B.b.q(J.a1(n))
n=o.h(0,"ordem")
if(typeof n=="number")B.l.a8(n)
else{n=n==null?null:B.b.q(J.a1(n))
A.b8(n==null?"":n,null)}n=o.h(0,"titulo")
n=n==null?null:B.b.q(J.a1(n))
if(n==null)n=""
m=o.h(0,"orgao")
m=m==null?null:B.b.q(J.a1(m))
if(m==null)m=""
l=o.h(0,"relator")
l=l==null?null:B.b.q(J.a1(l))
if(l==null)l=""
k=o.h(0,"data_julgamento")
k=k==null?null:B.b.q(J.a1(k))
if(k==null)k=""
j=o.h(0,"data_publicacao")
if(j!=null)B.b.q(J.a1(j))
j=o.h(0,"ementa")
j=j==null?null:B.b.q(J.a1(j))
if(j==null)j=""
i=o.h(0,"url_inteiro_teor")
i=i==null?null:B.b.q(J.a1(i))
if(i==null)i=""
h=o.h(0,"observacao")
h=h==null?null:B.b.q(J.a1(h))
if(h==null)h=""
g=o.h(0,"url_pdf")
g=g==null?null:B.b.q(J.a1(g))
if(g==null)g=""
f=o.h(0,"ementa_refinada")
f=f==null?null:B.b.q(J.a1(f))
if(f==null)f=""
o=o.h(0,"observacao_refinada")
o=o==null?null:B.b.q(J.a1(o))
e.push(new C.a4h(n,m,l,k,j,i,h,g,f,o==null?"":o))}}v=e
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$Yq,w)},
A(d){var x,w,v=this,u=null,t=A.ac(d,B.T,y.w).w.a.a>=1024?56:16,s=v.d,r=v.a.c,q=s==null,p=q?u:s.e
if(p==null)p=""
if(q)x=""
else{x=s.c
w=s.d
x=(x+(w.length!==0?" \xb7 "+w:"")).toUpperCase()}q=q?u:new C.dgh(v)
return A.bx(u,B.L,A.bo(!0,u,A.a([C.eav(u,d,"Pesquisa Pronta",B.dR,q,v.r,x,p,r.toUpperCase()),new A.C(new A.O(t,24,t,0),A.aR(new A.b4(Ap.Ws,v.bz9(s),u),u,u,u),u)],y.p),u,u,D.Mr,u,u,B.B,!1),u,u,u)},
bz9(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null
if(m.e)return D.deA
if(d==null){x=A.p(16)
return A.r(l,D.aX9,B.h,l,l,new A.u(l,l,A.ah(D.xw,1),x,l,l,B.k),l,l,l,l,B.c9,l,l,l)}w=m.f
x=d.c
v=d.d
u=y.p
v=A.a([D.bqP,B.aS,A.Z(A.d(x+(v.length!==0?" \xb7 "+v:""),l,l,l,l,l,W.mP,l,l,l),1)],u)
x=w!=null
if(x){t=J.P(w)
s=t.gD(w)
t=t.gD(w)===1?"":"S"
v.push(A.d(""+s+" AC\xd3RD\xc3O"+t,l,l,l,l,l,D.TJ,l,l,l))}v=A.a([A.M(v,B.j,l,B.d,B.e,0,l,l),B.a7],u)
if(x)x=m.r&&J.bD(w)
else x=!0
if(x)v.push(new A.C(U.uq,A.M(A.a([D.T_,B.ad,A.d("Buscando ac\xf3rd\xe3os no "+m.a.c.toUpperCase()+"\u2026",l,l,l,l,l,S.mO,l,l,l)],u),B.j,l,B.am,B.e,0,l,l),l))
else if(m.w!=null){x=B.cu.j(0.1)
t=A.p(16)
s=A.ah(B.cu.j(0.4),1)
r=m.w
r.toString
v.push(A.r(l,A.x(A.a([D.ecn,B.aa,A.d(r,l,l,l,l,l,B.bD,l,l,l),B.z,m.awR("Tentar novamente",K.hs,new C.dgd(m))],u),B.n,l,B.d,B.e,0,B.i),B.h,l,l,new A.u(x,l,s,t,l,l,B.k),l,l,l,l,B.ac,l,l,l))}else{x=J.P(w)
if(x.gad(w)){x=A.p(16)
t=A.ah(D.xw,1)
v.push(A.r(l,A.x(A.a([D.e9V,B.ah,D.emu,B.a7,m.awR("Abrir no "+m.a.c.toUpperCase(),I.hr,new C.dge(d))],u),B.j,l,B.d,B.e,0,B.i),B.h,l,l,new A.u(l,l,t,x,l,l,B.k),l,l,l,l,B.c9,l,l,l))}else{t=A.p(16)
s=A.ah(D.oG,1)
r=A.a([],u)
for(q=0;q<x.gD(w);++q){p=A.a([A.d(x.h(w,q).c,l,1,B.w,l,l,B.hV,l,l,l)],u)
if(x.h(w,q).e.length!==0||x.h(w,q).f.length!==0){o=A.a([],u)
if(x.h(w,q).e.length!==0){n=x.h(w,q)
o.push(new A.aV(B.F,B.d,B.E,B.j,l,B.i,l,0,A.a([A.al(B.jR,B.a2,l,l,l,11),B.bx,A.d(n.e,l,l,l,l,l,F.AJ,l,l,l)],u),l))}if(x.h(w,q).f.length!==0){n=x.h(w,q)
o.push(new A.aV(B.F,B.d,B.E,B.j,l,B.i,l,0,A.a([A.al(A_.r0,B.a2,l,l,l,11),B.bx,A.d(n.f,l,l,l,l,l,F.AJ,l,l,l)],u),l))}B.c.v(p,A.a([B.aa,new A.pW(B.az,10,0,B.aM,o,l)],u))}p=A.a([A.cL(l,new A.C(B.hO,new A.aV(B.F,B.d,B.e,B.n,l,B.i,l,0,A.a([new A.aO(1,B.P,A.x(p,B.n,l,B.d,B.e,0,B.i),l),F.EC],u),l),l),B.G,!1,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new C.dgf(m,w,q),l,l,l,l,l,l,l,l,l,l,!1,B.aJ)],u)
if(q<x.gD(w)-1)p.push(E.oO)
B.c.v(r,p)}x=A.r(l,A.x(r,B.j,l,B.d,B.e,0,B.i),B.h,l,l,new A.u(B.y,l,s,t,l,l,B.k),l,l,l,l,l,l,l,l)
t=A.p(16)
s=A.ah(D.oG,1)
B.c.v(v,A.a([x,B.z,A.cL(l,A.r(B.x,A.M(A.a([D.brM,B.O,new A.bO(1,B.al,A.d("VER TUDO NO PORTAL OFICIAL DO "+m.a.c.toUpperCase(),l,1,B.w,l,l,R.TP,l,l,l),l)],u),B.j,l,B.d,B.E,0,l,l),B.h,l,l,new A.u(l,l,s,t,l,l,B.k),l,l,l,l,B.fr,l,l,l),B.G,!1,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new C.dgg(d),l,l,l,l,l,l,l,l,l,l,!1,B.aJ)],u))}}return A.x(v,B.n,l,B.d,B.e,0,B.i)},
awR(d,e,f){var x=null,w=A.p(999)
return A.cL(x,A.r(x,A.M(A.a([A.al(e,B.f,x,x,x,13),B.aS,A.d(d.toUpperCase(),x,x,x,x,x,B.aw2,x,x,x)],y.p),B.j,x,B.d,B.E,0,x,x),B.h,x,x,new A.u(B.jc,x,x,w,x,x,B.k),x,x,x,x,B.uu,x,x,x),B.G,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,x,x,x,x,!1,B.aJ)},
b87(d){var x=null,w=this.c
w.toString
A.dp(B.L,x,new C.dg7(d),x,w,!0,!0,!0,G.dH,x,x,!1,!1,y.H)}}
C.S9.prototype={
K(){return new C.agh()}}
C.agh.prototype={
gacE(){var x=this.d
return x===$?this.d=this.a.c:x},
OK(d){return this.bkE(d)},
bkE(d){var x=0,w=A.l(y.H),v,u=this,t,s,r
var $async$OK=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:t=C.eeV(u.gacE())
s=A.a2(d)
r=new A.eL(new A.R(d,new C.c12(t),s.i("R<1>")),new C.c13(t),s.i("eL<1,c>")).a3(0,"\n\n---\n\n")
if(r.length===0){u.c.a_(y.q).f.aK(A.cI(null,null,null,null,null,B.v,null,A.d("Nada dispon\xedvel para copiar",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
x=1
break}s=u.c
s.toString
x=3
return A.b(C.aq_(s,r),$async$OK)
case 3:case 1:return A.j(v,w)}})
return A.k($async$OK,w)},
b8G(){var x,w,v,u,t,s,r=null,q=C.eeV(this.gacE()),p=y.N,o=y.v,n=A.H(p,o)
for(x=["ementa","tema","tese"],w=x.length,v=0;v<w;++v){u=x[v]
t=q.h(0,u)
n.m(0,u,(t==null?"":t).length!==0)}s=A.a5(["ementa",!1,"tema",!1,"tese",!1],p,o)
p=this.c
p.toString
A.dp(B.L,r,new C.c11(this,n,s),r,p,!0,!0,!0,G.dH,r,r,!1,!1,y.H)},
A(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gacE(),n=o.Q,m=n.length!==0
n=m?n:o.w
x=o.as
x=x.length!==0?x:o.y
w=A.ac(d,B.T,y.w).w
v=A.d(o.c,p,p,p,p,p,M.er,p,p,p)
u=y.p
t=A.a([],u)
s=o.d
if(s.length!==0)t.push(q.ah1(Ah.ny,s))
s=o.e
if(s.length!==0)t.push(q.ah1(B.jR,s))
s=o.f
if(s.length!==0)t.push(q.ah1(A_.r0,s))
v=A.x(A.a([v,B.M,A.cv(B.az,t,B.aM,p,4,12)],u),B.n,p,B.d,B.e,0,B.i)
t=A.a([],u)
if(n.length!==0)t.push(q.awu("Ementa",n,m?"Refinado por IA":p))
if(x.length!==0)B.c.v(t,A.a([B.a7,q.beg("Observa\xe7\xe3o",x)],u))
m=A.Z(A.bo(!0,p,t,p,p,D.b4u,p,p,B.B,!1),1)
t=o.x
s=A.Z(q.acA("Inteiro teor",B.bU,B.jc,B.f,t.length===0?p:new C.c14(o)),1)
r=o.z
return new A.aa(p,w.a.b*0.85,A.x(A.a([new A.C(Ag.MT,v,p),E.oO,m,A.r(p,A.M(A.a([s,B.O,A.Z(q.acA("Baixar PDF",Ai.Om,B.cu,B.f,(r.length!==0?r:t).length===0?p:new C.c15(o)),1),B.O,A.Z(q.acA("Copiar",H.lp,B.ai,B.C,q.gb8F()),1)],u),B.j,p,B.d,B.e,0,p,p),B.h,p,p,D.WA,p,p,p,p,B.m8,p,p,p)],u),B.j,p,B.d,B.e,0,B.i),p)},
ah1(d,e){var x=null
return A.M(A.a([A.al(d,B.a2,x,x,x,12),B.bx,A.d(e,x,x,x,x,x,B.dC,x,x,x)],y.p),B.j,x,B.d,B.E,0,x,x)},
awu(d,e,f){var x,w,v=null,u=A.p(16),t=A.ah(E.jJ,1),s=y.p,r=A.a([A.d(d.toUpperCase(),v,v,v,v,v,D.TJ,v,v,v),B.bE],s)
if(f!=null){x=B.aj.j(0.15)
w=A.p(999)
r.push(A.r(v,A.M(A.a([D.buC,B.bx,A.d(f.toUpperCase(),v,v,v,v,v,D.dVj,v,v,v)],s),B.j,v,B.d,B.E,0,v,v),B.h,v,v,new A.u(x,v,v,w,v,v,B.k),v,v,v,v,B.h4,v,v,v))}return A.r(v,A.x(A.a([A.M(r,B.j,v,B.d,B.e,0,v,v),B.M,C.eU2(e)],s),B.n,v,B.d,B.e,0,B.i),B.h,v,v,new A.u(B.y,v,t,u,v,v,B.k),v,v,v,v,B.ac,v,v,v)},
beg(d,e){return this.awu(d,e,null)},
acA(d,e,f,g,h){var x=null,w=h==null,v=w?D.Z0:f,u=A.p(16),t=A.al(e,w?B.a2:g,x,x,x,16)
return A.cL(x,A.r(x,A.x(A.a([t,B.aa,A.d(d.toUpperCase(),x,x,x,x,x,A.ae(x,x,w?B.a2:g,x,x,x,x,x,x,x,x,10,x,x,B.Y,x,x,!0,x,0.8,x,x,x,x,x,x),x,x,x)],y.p),B.j,x,B.d,B.E,0,B.i),B.h,x,x,new A.u(v,x,x,u,x,x,B.k),x,x,x,x,B.m6,x,x,x),B.G,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,h,x,x,x,x,x,x,x,x,x,x,!1,B.aJ)}}
C.L3.prototype={
K(){return new C.aUX()}}
C.aUX.prototype={
a2(){this.a7()
this.n9()},
n9(){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q,p,o,n
var $async$n9=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
t.a.toString
r=$.b_().b
r===$&&A.f()
n=J
x=6
return A.b(C.Gy(r.a0("jurisprudencia_teses_edicoes").az(0,"id, tribunal, edicao, titulo, ramo, data_publicacao, total_teses").a9("tribunal",t.a.c.toUpperCase()).ce(0,"edicao",!1)),$async$n9)
case 6:r=n.bB(e,C.eOX(),y.y)
r=A.G(r,r.$ti.i("at.E"))
q=r
s=q
if(t.c!=null)t.l(new C.drk(t,s))
v=1
x=5
break
case 3:v=2
o=u.pop()
if(t.c!=null)t.l(new C.drl(t))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$n9,w)},
A(d){var x,w,v,u,t,s,r,q=this,p=null,o=y.w,n=A.ac(d,B.T,o).w.a.a>=1024,m=n?56:16,l=B.b.q(q.e),k=q.d
if(k==null)k=D.ctt
l=J.bG(k,new C.dro(l.toLowerCase()))
x=A.G(l,l.$ti.i("J.E"))
l=q.a.c.toUpperCase()==="STJ"?D.a5K:D.a8T
o=A.ac(d,B.bt,o).w
k=y.p
w=A.M(A.a([new A.dL(new C.drp(d),"Voltar",p),A.Z(A.x(A.a([A.d("JURISPRUD\xcaNCIA",p,p,p,p,p,A.ae(p,p,B.f.j(0.7),p,p,p,p,p,p,p,p,10,p,p,p,p,p,!0,p,2.4,p,p,p,p,p,p),p,p,p),A.d("TESES DO "+q.a.c.toUpperCase(),p,p,p,p,p,D.awi,p,p,p)],k),B.j,p,B.d,B.e,0,B.i),1),A9.nY],k),B.j,p,B.d,B.e,0,p,p)
v=B.f.j(0.15)
u=A.p(16)
t=A.ah(B.f.j(0.25),1)
s=q.a.c
v=A.r(p,A.al(s.toUpperCase()==="STJ"?B.c1:B.e9,B.f,p,p,p,32),B.h,p,p,new A.u(v,p,t,u,p,p,B.k),p,64,p,p,p,p,p,64)
u=s.toUpperCase()==="STJ"?"Superior Tribunal de Justi\xe7a, teses consolidadas por edi\xe7\xe3o":"Supremo Tribunal Federal, teses consolidadas por edi\xe7\xe3o"
u=A.d(u,p,p,p,p,p,A.ae(p,p,B.f.j(0.85),p,p,p,p,p,p,p,p,14,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),B.I,p,p)
t=B.f.j(0.95)
s=A.p(999)
l=A.r(p,A.x(A.a([new A.C(new A.O(16,o.r.b+12,16,8),w,p),new A.C(D.a0x,A.x(A.a([v,B.J,D.edA,B.aa,u,B.aE,new A.b4(A2.tD,A.r(p,A.M(A.a([A.al(B.cS,B.C.j(0.6),p,p,p,18),A.Z(A.cT(p,B.t,!1,p,!0,B.v,p,A.cX(),p,p,p,p,p,p,2,A.eb(p,B.lU,p,D.a_C,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,A.ae(p,p,B.C.j(0.5),p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),"Buscar edi\xe7\xe3o ou ramo do direito",p,p,p,p,p,p,p,p,p,p,!0,!0,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),B.G,!0,p,p,!0,p,!1,p,B.aI,p,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,new C.drq(q),p,p,p,!1,p,p,!1,p,!0,p,B.ak,p,p,p,p,p,p,p,p,p,p,p,D.dTI,!0,B.ag,p,B.aP,p,p,p,p),1)],k),B.j,p,B.d,B.e,0,p,p),B.h,p,p,new A.u(t,p,p,s,p,p,B.k),p,p,p,p,B.cc,p,p,p),p)],k),B.j,p,B.d,B.e,0,B.i),p)],k),B.j,p,B.d,B.e,0,B.i),B.h,p,p,new A.u(p,p,p,D.aGq,p,new A.aY(B.aN,B.b2,B.Q,l,B.dF,p),B.k),p,p,p,p,p,p,p,p)
if(q.d==null)o=D.ddV
else if(x.length===0)o=D.deM
else if(n){o=A.a([],k)
for(w=x.length,r=0;r<x.length;x.length===w||(0,A.I)(x),++r)o.push(q.axE(x[r]))
o=A3.uc(4.6,o,2,14,p,p,14,B.cZ,!0)}else{o=A.a([],k)
for(w=x.length,r=0;r<x.length;x.length===w||(0,A.I)(x),++r)B.c.v(o,A.a([q.axE(x[r]),B.z],k))
o=A.x(o,B.j,p,B.d,B.e,0,B.i)}return A.bx(p,B.L,A.bo(!0,p,A.a([l,new A.C(new A.O(m,24,m,0),A.aR(new A.b4(A7.BB,o,p),p,p,p),p)],k),p,p,D.Mr,p,p,B.B,!1),p,p,p)},
axE(d){var x,w,v=null,u=A.p(16),t=A.ah(E.jJ,1),s=this.a.c.toUpperCase()==="STJ"?D.a5K:D.a8T,r=B.C.j(0.6),q=A.p(4),p=y.p
s=A.r(v,new A.aN(B.U,v,B.Z,B.v,A.a([D.aQ6,A.be(6,A.r(v,A.d("n. "+d.c,v,v,v,v,v,B.auV,v,v,v),B.h,v,v,new A.u(r,v,v,q,v,v,B.k),v,v,v,v,B.qN,v,v,v),v,v,6,v,v,v)],p),v),B.h,v,v,new A.u(v,v,v,Ak.x3,v,new A.aY(B.aN,B.b2,B.Q,s,v,v),B.k),v,86,v,v,v,v,v,82)
q=A.d(d.d,v,2,B.w,v,v,D.dVg,v,v,v)
r=d.e
r=r.length!==0?r+" \xb7 ":""
x=d.r
w=x===1?"":"s"
return A.cL(v,A.r(v,A.M(A.a([s,A.Z(new A.C(Al.MB,A.x(A.a([q,B.aa,A.d(r+x+" tese"+w,v,1,B.w,v,v,B.bD,v,v,v)],p),B.n,v,B.am,B.e,0,B.i),v),1),A.r(v,D.bwg,B.h,v,v,new A.u(B.y,v,A.ah(D.oG,1),v,v,v,B.af),v,36,v,A6.uo,v,v,v,36)],p),B.j,v,B.d,B.e,0,v,v),B.h,v,v,new A.u(B.y,v,t,u,v,v,B.k),v,v,v,v,v,v,v,v),B.G,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,new C.drm(this,d),v,v,v,v,v,v,v,v,v,v,!1,B.aJ)},
b8M(d){var x=null,w=this.c
w.toString
A.dp(B.L,x,new C.drj(this,d),x,w,!0,!0,!0,G.dH,x,x,!1,!1,y.H)}}
C.Sw.prototype={
K(){return new C.aLm()}}
C.aLm.prototype={
a2(){this.a7()
this.n9()},
n9(){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q,p,o,n
var $async$n9=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
t.a.toString
r=$.b_().b
r===$&&A.f()
n=J
x=6
return A.b(C.Gy(r.a0("jurisprudencia_teses_itens").az(0,"id, edicao_id, edicao, numero, tese, julgados").a9("tribunal",t.a.c).a9("edicao",t.a.d.c).ce(0,"numero",!0)),$async$n9)
case 6:r=n.bB(e,C.eOY(),y.W)
r=A.G(r,r.$ti.i("at.E"))
q=r
s=q
if(t.c!=null)t.l(new C.cbi(t,s))
v=1
x=5
break
case 3:v=2
o=u.pop()
if(t.c!=null)t.l(new C.cbj(t))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$n9,w)},
A(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.a.d,n=B.b.q(q.e),m=q.d
if(m==null)m=D.ctu
n=J.bG(m,new C.cbl(n.toLowerCase()))
x=A.G(n,n.$ti.i("J.E"))
n=A.ac(d,B.T,y.w).w
m=A.b5(p,p,p,p,Q.eb,p,p,new C.cbm(d),p,p,p,"Fechar",p)
w=o.e
w=w.length!==0?" \xb7 "+w.toUpperCase():""
v=y.p
w=A.Z(A.x(A.a([A.d("EDI\xc7\xc3O N. "+o.c+w,p,1,B.w,p,p,Ao.TM,p,p,p),A.d(o.d,p,1,B.w,p,p,M.er,p,p,p)],v),B.n,p,B.d,B.e,0,B.i),1)
u=q.a.e.j(0.15)
t=A.p(999)
s=A.ah(q.a.e.j(0.4),1)
t=A.M(A.a([m,w,A.r(p,A.d(""+o.r+" teses",p,p,p,p,p,A.ae(p,p,q.a.e,p,p,p,p,p,p,p,p,11,p,p,B.p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),B.h,p,p,new A.u(u,p,s,t,p,p,B.k),p,p,p,p,B.fJ,p,p,p)],v),B.j,p,B.d,B.e,0,p,p)
s=A.ae(p,p,B.f.j(0.45),p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p)
s=A.x(A.a([t,B.z,A.cT(p,B.t,!1,p,!0,B.v,p,A.cX(),p,p,p,p,p,p,2,A.eb(p,new A.cb(4,A.p(999),D.Bw),p,B.m6,p,p,p,p,!0,new A.cb(4,A.p(999),D.Bw),p,p,p,p,p,B.y,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,s,"Buscar nesta edi\xe7\xe3o\u2026",p,p,p,p,p,p,p,p,p,p,!0,!0,!1,p,D.a3g,p,p,p,p,p,p,p,p,p,p,p,p,p),B.G,!0,p,p,!0,p,!1,p,B.aI,p,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,new C.cbn(q),p,p,p,!1,p,p,!1,p,!0,p,B.ak,p,p,p,p,p,p,p,p,p,p,p,B.kX,!0,B.ag,p,B.aP,p,p,p,p)],v),B.j,p,B.d,B.e,0,B.i)
if(q.d==null)m=D.Xy
else if(x.length===0)m=D.aPo
else{m=A.a([],v)
for(w=x.length,r=0;r<x.length;x.length===w||(0,A.I)(x),++r)B.c.v(m,A.a([new C.afH(x[r],q.a.e,p),B.M],v))
m=A.bo(!0,p,m,p,p,D.b2y,p,p,B.B,!1)}return new A.aa(p,n.a.b*0.92,A.x(A.a([new A.C(An.a0_,s,p),E.oO,A.Z(m,1)],v),B.j,p,B.d,B.e,0,B.i),p)}}
C.afH.prototype={
K(){return new C.aHR()}}
C.aHR.prototype={
A(d){var x,w,v,u,t=this,s=null,r=t.a,q=r.c,p=A.p(12),o=A.ah(E.jJ,1)
r=A.d(B.b.aN(B.m.n(q.c),2,"0"),s,s,s,s,s,A.ae(s,s,r.d,s,s,s,s,s,s,s,s,11,s,s,B.p,s,s,!0,s,s,s,s,s,s,s,s),s,s,s)
x=A.Z(A.d(q.d,s,s,s,s,s,D.dTG,s,s,s),1)
w=t.e
v=w?X.dp:H.lp
u=y.p
v=A.a([A.M(A.a([new A.C(Am.iH,r,s),B.ad,x,B.aS,A.cL(s,A.r(s,A.al(v,w?B.aj:B.f,s,s,s,14),B.h,s,s,B.WD,s,32,s,s,s,s,s,32),B.G,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new C.bZw(t,q),s,s,s,s,s,s,s,s,s,s,!1,B.aJ)],u),B.n,s,B.d,B.e,0,s,s)],u)
r=q.e
if(r.length!==0){x=t.d?"Ocultar julgados":"Ver julgados"
x=A.a([B.M,A.cL(s,A.d(x.toUpperCase(),s,s,s,s,s,R.pJ,s,s,s),B.G,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new C.bZx(t),s,s,s,s,s,s,s,s,s,s,!1,B.aJ)],u)
if(t.d)B.c.v(x,A.a([B.M,E.oO,B.M,A.d(r,s,s,s,s,s,Ae.awv,s,s,s)],u))
B.c.v(v,x)}return A.r(s,A.x(v,B.n,s,B.d,B.e,0,B.i),B.h,s,s,new A.u(B.y,s,o,p,s,s,B.k),s,s,s,s,B.bb,s,s,s)}}
var z=a.updateTypes(["A(vS)","a9<~>()","L<ux>()","A(Is)","o(o,vS)","c(vS)","c(Is)","Sb(D)","A(ux)","R6(D)","S9(D)","~()","A(FA)","Sw(D)","A(FB)","ux(V<c,@>)","FA(V<c,@>)","FB(V<c,@>)"])
C.bkJ.prototype={
$1(d){return d.length!==0},
$S:1}
C.dLe.prototype={
$1(d){return d.length!==0},
$S:1}
C.dLf.prototype={
$1(d){var x=A.S("^[A-Z0-9]{2,6}$",!0,!1,!1,!1)
return x.b.test(d)},
$S:1}
C.dLg.prototype={
$1(d){return A.fW(d.toLowerCase(),A.S("(^|\\s|-)([a-z\xe0-\xff])",!0,!1,!1,!1),new C.dLh(),null)},
$S:7}
C.dLh.prototype={
$1(d){return A.n(d.dr(1))+d.dr(2).toUpperCase()},
$S:14}
C.dDS.prototype={
$0(){return A.a([],y.B)},
$S:z+2}
C.dNp.prototype={
$1(d){var x=d.dr(1)
x.toString
return x},
$S:14}
C.dLS.prototype={
$1(d){var x=A.a6(d,"\\","\\\\")
x=A.a6(x,"(","\\(")
return A.a6(x,")","\\)")},
$S:7}
C.dLT.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=A.a([],y.s)
for(x=d.split("\n"),w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){for(u=B.b.dt(x[v],A.S("\\s+",!0,!1,!1,!1)),t=u.length,s="",r=0;r<u.length;u.length===t||(0,A.I)(u),++r){q=u[r]
if(q.length===0)continue
if(s.length===0)s=q
else{p=s+" "+q
if(p.length<=e)s=p
else{o.push(s)
s=q}}}o.push(s)}return o},
$S:434}
C.d0V.prototype={
$0(){var x=this.a
if(this.b)x.r=!0
else x.f=!0
x.e=null},
$S:0}
C.d0W.prototype={
$0(){var x,w=this.a,v=this.b
w.d=v
x=A.cl(v.e,y.N)
w.y=x
w.r=w.f=!1},
$S:0}
C.d0X.prototype={
$0(){var x=this.a
x.e=this.b
x.r=x.f=!1},
$S:0}
C.d1h.prototype={
$1(d){var x=this.a
if(x.bpA(d))x=x.w!=="favoritos"||x.y.k(0,d.a)
else x=!1
return x},
$S:z+3}
C.d1i.prototype={
$1(d){return d.d.length!==0},
$S:z+0}
C.d0R.prototype={
$0(){return this.a.y.H(0,this.b.a)},
$S:0}
C.d0S.prototype={
$0(){return this.a.y.E(0,this.b.a)},
$S:0}
C.d0U.prototype={
$0(){var x=this.a.c
x.toString
return A.dy(x)},
$S:0}
C.d0T.prototype={
$0(){return this.a.HY(!0)},
$S:0}
C.d18.prototype={
$1(d){var x=this.a
return x.l(new C.d17(x,d))},
$S:3}
C.d17.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.d19.prototype={
$1(d){return d.c===this.a},
$S:z+0}
C.d1a.prototype={
$2(d,e){return d+e.d.length},
$S:z+4}
C.d1b.prototype={
$1(d){return d.c===this.a},
$S:z+0}
C.d1c.prototype={
$1(d){return d.c},
$S:z+5}
C.d1d.prototype={
$2(d,e){var x=new C.d1e()
return J.qd(x.$1(d),x.$1(e))},
$S:63}
C.d1e.prototype={
$1(d){var x
if(d==="STF")x=0
else x=d==="STJ"?1:2
return x},
$S:88}
C.d1g.prototype={
$0(){var x=this.a
return x.l(new C.d1f(x,this.b))},
$S:0}
C.d1f.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.d0Y.prototype={
$1(d){return B.b.q(d.b)},
$S:z+6}
C.d0Z.prototype={
$1(d){return d.length!==0},
$S:1}
C.d1_.prototype={
$0(){return this.a.b8u(this.b)},
$S:0}
C.d11.prototype={
$0(){return C.Mi(this.a)},
$S:0}
C.d10.prototype={
$0(){return this.a.HY(!0)},
$S:0}
C.d0P.prototype={
$1(d){return new A.k2(new C.d0O(this.a,this.b),null)},
$S:77}
C.d0O.prototype={
$2(d,e){var x,w=null,v=A.ac(d,B.T,y.w).w,u=this.b,t=C.dVa(u.c),s=A.p(6),r=u.d,q=r.length,p=q===1?"item":"itens",o=y.p
s=A.M(A.a([A.Z(A.x(A.a([A.M(A.a([t,B.aS,A.r(w,A.d(""+q+" "+p,w,w,w,w,w,T.t9,w,w,w),B.h,w,w,new A.u(B.y,w,w,s,w,w,B.k),w,w,w,w,B.h4,w,w,w)],o),B.j,w,B.d,B.e,0,w,w),B.X,A.d(u.b,w,w,w,w,w,A4.IK,w,w,w)],o),B.n,w,B.d,B.e,0,B.i),1),A.b5(w,w,w,w,Q.eb,w,w,new C.d0M(d),w,w,w,"Fechar",w)],o),B.n,w,B.d,B.e,0,w,w)
p=A.a([],o)
for(t=r.length,q=this.a,x=0;x<r.length;r.length===t||(0,A.I)(r),++x)B.c.v(p,A.a([q.bhG(u,r[x],new C.d0N(e)),B.z],o))
return new A.aa(w,v.a.b*0.9,A.x(A.a([new A.C(D.a0j,s,w),E.oO,A.Z(A.bo(!0,w,p,w,w,D.b3m,w,w,B.B,!1),1)],o),B.j,w,B.d,B.e,0,B.i),w)},
$S:621}
C.d0M.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.d0N.prototype={
$0(){return this.a.$1(new C.d0L())},
$S:0}
C.d0L.prototype={
$0(){},
$S:0}
C.d13.prototype={
$0(){var x=0,w=A.l(y.H),v=this
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:x=2
return A.b(v.a.Nq(v.b,v.c),$async$$0)
case 2:v.d.$0()
return A.j(null,w)}})
return A.k($async$$0,w)},
$S:2}
C.d14.prototype={
$0(){return this.a.aEd(this.b,this.c,"tese")},
$S:0}
C.d15.prototype={
$0(){return this.a.aEd(this.b,this.c,"ementa")},
$S:0}
C.d16.prototype={
$0(){var x,w,v,u=this.b,t=A.a([u.b,u.x,u.c,u.gw6()],y.s)
if(u.grg().length!==0)t.push("TESE:\n"+u.grg())
x=u.r
w=x.length!==0
if((w?x:u.d).length!==0)t.push("EMENTA:\n"+(w?x:u.d))
v=new A.R(t,new C.d12(),y.U).a3(0,"\n\n")
u=this.a.c
u.toString
C.aq_(u,v)},
$S:0}
C.d12.prototype={
$1(d){return d.length!==0},
$S:1}
C.d0Q.prototype={
$1(d){var x=this,w=x.a,v=C.edG(w.gvg())
w=w.a.d
w=A.kD(w,0,w.length,B.aU,!1)
return new C.Sb(x.b,x.c,x.d,v,B.b.q(A.a6(w,"Art.","")),null)},
$S:z+7}
C.c1K.prototype={
$1(d){var x=A.S("\\s+",!0,!1,!1,!1)
return B.b.q(A.a6(d,x," ")).toLowerCase()},
$S:7}
C.c1H.prototype={
$0(){var x=this.a
x.e=!0
x.d=null},
$S:0}
C.c1I.prototype={
$0(){var x="explicacao",w=this.a,v=this.b
w.d=C.vd(v.h(0,x)).length===0?"Sem explica\xe7\xe3o dispon\xedvel.":C.vd(v.h(0,x))
w.e=!1},
$S:0}
C.c1J.prototype={
$0(){return this.a.e=!1},
$S:0}
C.c1M.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.c1N.prototype={
$0(){return C.Mi(this.a.z)},
$S:0}
C.c1O.prototype={
$0(){var x=this.b,w=A.a([x.b,x.x,x.c,x.gw6()],y.s),v=this.a
if(v.gQD())w.push("TESE:\n"+x.grg())
if(v.gQC()){v=x.r
w.push("EMENTA:\n"+(v.length!==0?v:x.d))}C.aq_(this.c,new A.R(w,new C.c1L(),y.U).a3(0,"\n\n"))},
$S:0}
C.c1L.prototype={
$1(d){return d.length!==0},
$S:1}
C.dBN.prototype={
$0(){return A.dy(this.a)},
$S:0}
C.dgi.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.dgj.prototype={
$0(){return this.a.d=A.a([],y.B)},
$S:0}
C.dgp.prototype={
$1(d){var x=this.a
return x.length===0||B.b.k(d.e.toLowerCase(),x)||B.b.k(d.c.toLowerCase(),x)||B.b.k(d.d.toLowerCase(),x)},
$S:z+8}
C.dgq.prototype={
$1(d){var x=this.a
return x.l(new C.dgo(x,d))},
$S:3}
C.dgo.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.dgm.prototype={
$0(){var x=this.a
return x.l(new C.dgl(x,this.b))},
$S:0}
C.dgl.prototype={
$0(){var x=this.a.f,w=this.b
if(x.k(0,w))x.H(0,w)
else x.E(0,w)},
$S:0}
C.dgn.prototype={
$0(){var x=this.a,w=x.c
w.toString
x=A.bi(new C.dgk(x,this.b,this.c),null,y.z)
return A.ad(w,!1).ai(x)},
$S:0}
C.dgk.prototype={
$1(d){var x=this.a,w=x.a.c,v=this.b,u=this.c,t=J.P(v),s=t.h(v,u)
u=t.h(v,u)
x.a.toString
return new C.R6(w.toUpperCase(),s.f,u,null,null,null)},
$S:z+9}
C.dgb.prototype={
$0(){var x=this.b
x.d=this.a.a
x.e=!1},
$S:0}
C.dgc.prototype={
$0(){return this.a.e=!1},
$S:0}
C.dg8.prototype={
$0(){var x=this.a
x.r=!0
x.w=null},
$S:0}
C.dg9.prototype={
$0(){var x=this.a
x.f=this.b
x.r=!1},
$S:0}
C.dga.prototype={
$0(){var x=this.a
x.w="Falha ao carregar ac\xf3rd\xe3os"
x.f=A.a([],y.C)
x.r=!1},
$S:0}
C.dgh.prototype={
$0(){return this.a.Bu(!0)},
$S:0}
C.dgd.prototype={
$0(){return this.a.Bu(!0)},
$S:0}
C.dge.prototype={
$0(){return C.Mi(this.a.r)},
$S:0}
C.dgf.prototype={
$0(){return this.a.b87(J.w(this.b,this.c))},
$S:0}
C.dgg.prototype={
$0(){return C.Mi(this.a.r)},
$S:0}
C.dg7.prototype={
$1(d){return new C.S9(this.a,null)},
$S:z+10}
C.c12.prototype={
$1(d){var x=this.a.h(0,d)
return(x==null?"":x).length!==0},
$S:1}
C.c13.prototype={
$1(d){return A.n(D.cXc.h(0,d))+"\n\n"+A.n(this.a.h(0,d))},
$S:7}
C.c11.prototype={
$1(d){return new A.k2(new C.c10(this.a,this.b,this.c),null)},
$S:77}
C.c10.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=y.p,i=A.a([],j)
for(x=this.b,w=A.N(x).i("bp<2>"),v=this.a,u=0;u<4;++u){t={}
s=D.ckc[u]
t.a=null
r=t.a=s.a
q=r==="all"
if(q)p=new A.bp(x,w).aO(0,new C.c0R())
else{p=x.h(0,r)
p.toString}t=p?new C.c0S(t,v,d,x):k
p=new A.ap(16,16)
o=new A.as(D.oG,1,B.D,-1)
if(q)q=new A.bp(x,w).aO(0,new C.c0T())
else{q=x.h(0,r)
q.toString}q=q?B.f:B.a2.j(0.45)
i.push(A.cL(k,A.r(B.x,A.d(s.b,k,k,k,k,k,new A.t(!0,q,k,k,k,k,10.5,B.Y,k,0.6,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),B.I,k,k),B.h,k,k,new A.u(B.y,k,new A.bq(o,o,o,o),new A.ay(p,p,p,p),k,k,B.k),k,k,k,k,B.fc,k,k,k),B.G,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,t,k,k,k,k,k,k,k,k,k,k,!1,B.aJ))}i=A.a([D.aAl,B.aa,D.aAq,B.J,A3.uc(3.4,i,2,8,k,k,8,B.cZ,!0),B.J,D.aAo,B.M],j)
for(w=["ementa","tema","tese"],t=w.length,s=this.c,u=0;u<t;++u){n=w[u]
q=x.h(0,n)
q.toString
q=q?new C.c0U(e,s,n):k
p=new A.ap(16,16)
o=new A.as(D.oG,1,B.D,-1)
m=s.h(0,n)
l=x.h(0,n)
l.toString
m=Ad.dPN(B.aj,k,k,l?new C.c0V(e,s,n):k,k,!1,m,k)
l=x.h(0,n)
l.toString
l=l?B.f:B.a2.j(0.45)
m=A.a([m,A.d(n.toUpperCase(),k,k,k,k,k,new A.t(!0,l,k,k,k,k,11,B.Y,k,0.8,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k)],j)
l=x.h(0,n)
l.toString
if(!l)B.c.v(m,A.a([B.bE,D.ekV],j))
B.c.v(i,A.a([A.cL(k,A.r(k,new A.aV(B.F,B.d,B.e,B.j,k,B.i,k,0,m,k),B.h,k,k,new A.u(B.y,k,new A.bq(o,o,o,o),new A.ay(p,p,p,p),k,k,B.k),k,k,k,k,Ab.nt,k,k,k),B.G,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,q,k,k,k,k,k,k,k,k,k,k,!1,B.aJ),B.ah],j))}i.push(B.M)
w=A.N(s).i("bp<2>")
x=new A.bp(s,w).aO(0,new C.c0W())?new C.c0X(v,d,s,x):k
v=new A.bp(s,w).aO(0,new C.c0Y())?B.jc:D.Z0
t=A.p(16)
q=A.al(X.dp,new A.bp(s,w).aO(0,new C.c0Z())?B.f:B.a2,k,k,k,16)
i.push(A.cL(k,A.r(B.x,A.M(A.a([q,B.O,A.d("COPIAR SELE\xc7\xc3O",k,k,k,k,k,A.ae(k,k,new A.bp(s,w).aO(0,new C.c1_())?B.f:B.a2,k,k,k,k,k,k,k,k,12,k,k,B.Y,k,k,!0,k,0.8,k,k,k,k,k,k),k,k,k)],j),B.j,k,B.d,B.E,0,k,k),B.h,k,k,new A.u(v,k,k,t,k,k,B.k),k,48,k,k,k,k,k,k),B.G,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,x,k,k,k,k,k,k,k,k,k,k,!1,B.aJ))
return new A.C(D.b4z,A.x(i,B.j,k,B.d,B.E,0,B.i),k)},
$S:503}
C.c0R.prototype={
$1(d){return d},
$S:66}
C.c0S.prototype={
$0(){var x,w,v,u,t,s,r,q=this
A.ad(q.c,!1).aH(null)
x=q.a.a
w=y.s
if(x==="all"){x=A.a([],w)
for(w=["ementa","tema","tese"],v=w.length,u=q.d,t=0;t<v;++t){s=w[t]
r=u.h(0,s)
r.toString
if(r)x.push(s)}}else x=A.a([x],w)
q.b.OK(x)},
$S:0}
C.c0T.prototype={
$1(d){return d},
$S:66}
C.c0U.prototype={
$0(){return this.a.$1(new C.c0Q(this.b,this.c))},
$S:0}
C.c0Q.prototype={
$0(){var x=this.a,w=this.b,v=x.h(0,w)
v.toString
v=!v
x.m(0,w,v)
return v},
$S:0}
C.c0V.prototype={
$1(d){return this.a.$1(new C.c0P(d,this.b,this.c))},
$S:476}
C.c0P.prototype={
$0(){var x=this.a===!0
this.b.m(0,this.c,x)
return x},
$S:0}
C.c0W.prototype={
$1(d){return d},
$S:66}
C.c0X.prototype={
$0(){var x,w,v,u,t,s,r,q,p=this
A.ad(p.b,!1).aH(null)
x=A.a([],y.s)
for(w=["ementa","tema","tese"],v=w.length,u=p.c,t=p.d,s=0;s<v;++s){r=w[s]
q=u.h(0,r)
q.toString
if(q){q=t.h(0,r)
q.toString}else q=!1
if(q)x.push(r)}p.a.OK(x)},
$S:0}
C.c0Y.prototype={
$1(d){return d},
$S:66}
C.c0Z.prototype={
$1(d){return d},
$S:66}
C.c1_.prototype={
$1(d){return d},
$S:66}
C.c14.prototype={
$0(){return C.Mi(this.a.x)},
$S:0}
C.c15.prototype={
$0(){var x=this.a,w=x.z
return C.Mi(w.length!==0?w:x.x)},
$S:0}
C.drk.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.drl.prototype={
$0(){return this.a.d=A.a([],y.t)},
$S:0}
C.dro.prototype={
$1(d){var x=this.a
return x.length===0||B.b.k(d.d.toLowerCase(),x)||B.b.k(d.e.toLowerCase(),x)||B.b.k(""+d.c,x)},
$S:z+12}
C.drp.prototype={
$0(){return A.dy(this.a)},
$S:0}
C.drq.prototype={
$1(d){var x=this.a
return x.l(new C.drn(x,d))},
$S:3}
C.drn.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.drm.prototype={
$0(){return this.a.b8M(this.b)},
$S:0}
C.drj.prototype={
$1(d){var x=this.a.a.c,w=x.toUpperCase()==="STJ"?B.cC:B.jI
return new C.Sw(x.toUpperCase(),this.b,w,null,null)},
$S:z+13}
C.cbi.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cbj.prototype={
$0(){return this.a.d=A.a([],y.h)},
$S:0}
C.cbl.prototype={
$1(d){var x=this.a
return x.length===0||B.b.k(d.d.toLowerCase(),x)||B.b.k(d.e.toLowerCase(),x)},
$S:z+14}
C.cbm.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.cbn.prototype={
$1(d){var x=this.a
return x.l(new C.cbk(x,d))},
$S:3}
C.cbk.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.bZw.prototype={
$0(){var x=0,w=A.l(y.H),v,u=this,t
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:t=u.b
x=3
return A.b(A.nK(new A.mt(""+t.c+". "+t.d)),$async$$0)
case 3:t=u.a
if(t.c==null){x=1
break}t.l(new C.bZu(t))
A.fK(B.qE,new C.bZv(t),y.H)
case 1:return A.j(v,w)}})
return A.k($async$$0,w)},
$S:2}
C.bZu.prototype={
$0(){return this.a.e=!0},
$S:0}
C.bZv.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new C.bZs(x))},
$S:12}
C.bZs.prototype={
$0(){return this.a.e=!1},
$S:0}
C.bZx.prototype={
$0(){var x=this.a
return x.l(new C.bZt(x))},
$S:0}
C.bZt.prototype={
$0(){var x=this.a
return x.d=!x.d},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u
x(C,"eOW","ety",15)
x(C,"eOX","eya",16)
x(C,"eOY","eyb",17)
var v
w(v=C.agk.prototype,"gboJ","a_R",1)
w(v,"gbdY","Z2",1)
w(C.agh.prototype,"gb8F","b8G",11)})();(function inheritance(){var x=a.inheritMany
x(A.Q,[C.Is,C.vS,C.a8K,C.ux,C.a4h,C.FA,C.FB])
x(A.bY,[C.bkJ,C.dLe,C.dLf,C.dLg,C.dLh,C.dNp,C.dLS,C.d1h,C.d1i,C.d18,C.d19,C.d1b,C.d1c,C.d1e,C.d0Y,C.d0Z,C.d0P,C.d12,C.d0Q,C.c1K,C.c1L,C.dgp,C.dgq,C.dgk,C.dg7,C.c12,C.c13,C.c11,C.c0R,C.c0T,C.c0V,C.c0W,C.c0Y,C.c0Z,C.c1_,C.dro,C.drq,C.drj,C.cbl,C.cbn])
x(A.ck,[C.dDS,C.d0V,C.d0W,C.d0X,C.d0R,C.d0S,C.d0U,C.d0T,C.d17,C.d1g,C.d1f,C.d1_,C.d11,C.d10,C.d0M,C.d0N,C.d0L,C.d13,C.d14,C.d15,C.d16,C.c1H,C.c1I,C.c1J,C.c1M,C.c1N,C.c1O,C.dBN,C.dgi,C.dgj,C.dgo,C.dgm,C.dgl,C.dgn,C.dgb,C.dgc,C.dg8,C.dg9,C.dga,C.dgh,C.dgd,C.dge,C.dgf,C.dgg,C.c0S,C.c0U,C.c0Q,C.c0P,C.c0X,C.c14,C.c15,C.drk,C.drl,C.drp,C.drn,C.drm,C.cbi,C.cbj,C.cbm,C.cbk,C.bZw,C.bZu,C.bZv,C.bZs,C.bZx,C.bZt])
x(A.cK,[C.dLT,C.d1a,C.d1d,C.d0O,C.c10])
x(A.X,[C.Ks,C.Sb,C.KP,C.R6,C.S9,C.L3,C.Sw,C.afH])
x(A.a7,[C.aUq,C.agk,C.aUG,C.aUF,C.agh,C.aUX,C.aLm,C.aHR])})()
A.bF(b.typeUniverse,JSON.parse('{"Sb":{"X":[],"m":[]},"R6":{"X":[],"m":[]},"S9":{"X":[],"m":[]},"Sw":{"X":[],"m":[]},"afH":{"X":[],"m":[]},"Ks":{"X":[],"m":[]},"aUq":{"a7":["Ks"]},"agk":{"a7":["Sb"]},"KP":{"X":[],"m":[]},"aUG":{"a7":["KP"]},"aUF":{"a7":["R6"]},"agh":{"a7":["S9"]},"L3":{"X":[],"m":[]},"aUX":{"a7":["L3"]},"aLm":{"a7":["Sw"]},"aHR":{"a7":["afH"]}}'))
var y=(function rtii(){var x=A.K
return{C:x("q<a4h>"),O:x("q<F>"),R:x("q<fM>"),a:x("q<vS>"),G:x("q<Is>"),E:x("q<L<+(c,o)>>"),Y:x("q<V<c,@>>"),B:x("q<ux>"),D:x("q<+(c,L<ux>)>"),L:x("q<+(c,c)>"),m:x("q<+(c,o)>"),s:x("q<c>"),t:x("q<FA>"),h:x("q<FB>"),n:x("q<bm>"),p:x("q<m>"),S:x("q<pX>"),_:x("q<o>"),Z:x("a8K"),T:x("L<a4h>"),I:x("L<V<c,@>>"),Q:x("L<ux>"),j:x("L<@>"),f:x("V<@,@>"),w:x("d5"),K:x("Q"),k:x("ux"),F:x("oM"),N:x("c"),y:x("FA"),W:x("FB"),M:x("R<vS>"),U:x("R<c>"),q:x("fl"),v:x("A"),z:x("@"),r:x("o"),g:x("L<@>?"),X:x("Q?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.edb=new A.E("Copiar ac\xf3rd\xe3o",null,M.er,null,null,null,null,null,null,null,null)
D.aAl=new A.bW(B.a8,null,null,D.edb,null)
D.TJ=new A.t(!0,B.aj,null,null,null,null,10,B.Y,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.egi=new A.E("OU SELECIONE O QUE QUISER",null,D.TJ,null,null,null,null,null,null,null,null)
D.aAo=new A.bW(B.a8,null,null,D.egi,null)
D.e8B=new A.E("Escolha uma op\xe7\xe3o r\xe1pida ou marque as partes que deseja copiar.",null,B.bD,null,null,null,null,null,null,null,null)
D.aAq=new A.bW(B.a8,null,null,D.e8B,null)
D.aGq=new A.ay(B.aB,B.aB,A0.RX,A0.RX)
D.oG=new A.F(1,0.16470588235294117,0.16470588235294117,0.1803921568627451,B.q)
D.Bw=new A.as(D.oG,1,B.D,-1)
D.aHG=new A.aC(120,1/0,0,1/0)
D.aS2=new A.F(1,0.054901960784313725,0.47843137254901963,0.3333333333333333,B.q)
D.aSV=new A.F(1,0.043137254901960784,0.3607843137254902,0.25098039215686274,B.q)
D.c_o=x([D.aS2,D.aSV,Y.Yx],y.O)
D.bYq=new A.aY(B.aN,B.b2,B.Q,D.c_o,B.dF,null)
D.aIf=new A.u(null,null,null,B.f3,null,D.bYq,B.k)
D.W3=new A.as(E.jJ,1,B.D,-1)
D.aH6=new A.bq(D.W3,B.A,B.A,B.A)
D.WA=new A.u(null,null,D.aH6,null,null,null,B.k)
D.aH4=new A.bq(B.A,B.A,D.W3,B.A)
D.aIX=new A.u(B.L,null,D.aH4,null,null,null,B.k)
D.XG=new A.hJ(2.2,null,null,null,null,B.aj,null,null,null,null)
D.Xy=new A.cV(B.x,null,null,D.XG,null)
D.egQ=new A.E("Nenhuma tese encontrada.",null,N.wx,null,null,null,null,null,null,null,null)
D.aPo=new A.cV(B.x,null,null,D.egQ,null)
D.aQz=new A.hJ(2.4,null,null,null,null,B.aj,null,null,null,null)
D.dOx=new A.aa(22,22,D.aQz,null)
D.en8=new A.E("Consultando Corpus927\u2026",null,B.bM,null,null,null,null,null,null,null,null)
D.coV=x([D.dOx,B.ad,D.en8],y.p)
D.dI6=new A.aV(B.F,B.d,B.E,B.j,null,B.i,null,0,D.coV,null)
D.aPE=new A.cV(B.x,null,null,D.dI6,null)
D.bu0=new A.a4(Y.Oh,32,B.f,null,null,null)
D.aQ6=new A.cV(B.x,null,null,D.bu0,null)
D.xw=new A.F(1,0.2,0.2,0.2196078431372549,B.q)
D.Z0=new A.F(1,0.10196078431372549,0.10196078431372549,0.10980392156862745,B.q)
D.edg=new A.E("Tema n\xe3o encontrado",null,B.hd,null,null,null,null,null,null,null,null)
D.eab=new A.E("Talvez o link esteja quebrado ou a colet\xe2nea tenha sido reimportada.",null,L.f1,B.I,null,null,null,null,null,null,null)
D.cAw=x([D.edg,B.ah,D.eab],y.p)
D.aX9=new A.ea(B.B,B.d,B.e,B.j,null,B.i,null,0,D.cAw,null)
D.aVN=new A.F(1,0.13333333333333333,0.13333333333333333,0.14901960784313725,B.q)
D.b0w=new A.hV(1,null,null,null,D.aVN,null)
D.Mr=new A.O(0,0,0,96)
D.a_C=new A.O(10,14,10,14)
D.b2y=new A.O(12,12,12,40)
D.b3m=new A.O(16,14,16,40)
D.a0j=new A.O(20,16,12,14)
D.b4u=new A.O(20,16,20,20)
D.b4y=new A.O(20,20,20,24)
D.b4z=new A.O(20,20,20,32)
D.a0x=new A.O(24,8,24,32)
D.b0v=new A.hV(null,null,null,null,E.jJ,null)
D.a0Y=new A.aO(1,B.P,D.b0v,null)
D.bpn=new A.a4(K.hs,14,null,null,null,null)
D.bqb=new A.a4(B.fu,16,B.ai,null,null,null)
D.bqP=new A.a4(B.c1,14,B.aj,null,null,null)
D.bqY=new A.a4(B.c1,20,B.aj,null,null,null)
D.brM=new A.a4(I.hr,14,B.a2,null,null,null)
D.a3g=new A.a4(B.cS,18,B.a2,null,null,null)
D.bsS=new A.a4(B.c1,16,B.aj,null,null,null)
D.bt9=new A.a4(K.hs,null,B.f,null,null,null)
D.bun=new A.a4(B.c4,14,B.a2,null,null,null)
D.bmP=new A.af(61099,"MaterialIcons",!1)
D.buC=new A.a4(D.bmP,10,V.bB,null,null,null)
D.bvN=new A.a4(B.c1,20,B.ai,null,null,null)
D.bvU=new A.a4(K.hs,18,B.f,null,null,null)
D.bwg=new A.a4(B.bX,18,B.f,null,null,null)
D.aRf=new A.F(1,0.1803921568627451,0.06274509803921569,0.396078431372549,B.q)
D.a5K=x([B.cC,B.u3,D.aRf],y.O)
D.aTz=new A.F(1,0.027450980392156862,0.34901960784313724,0.5215686274509804,B.q)
D.a8T=x([B.jI,D.aTz,B.YF],y.O)
D.dyi=new A.Y("ementa","S\xd3 A EMENTA")
D.dtO=new A.Y("tema","S\xd3 O TEMA")
D.dvh=new A.Y("tese","S\xd3 A TESE")
D.dyN=new A.Y("all","OS TR\xcaS (EMENTA + TEMA + TESE)")
D.ckc=x([D.dyi,D.dtO,D.dvh,D.dyN],y.L)
D.Q6=x([],y.a)
D.ctw=x([],y.B)
D.ctt=x([],y.t)
D.ctu=x([],y.h)
D.cth=x([],y.m)
D.d7x={ementa:0,tema:1,tese:2}
D.cXc=new A.a3(D.d7x,["EMENTA","TEMA","TESE"],A.K("a3<c,c>"))
D.ddV=new A.C(P.oS,D.Xy,null)
D.dea=new A.C(B.bb,B.os,null)
D.T_=new A.aa(20,20,D.XG,null)
D.em3=new A.E("Carregando tema\u2026",null,B.bM,null,null,null,null,null,null,null,null)
D.bZZ=x([D.T_,B.ad,D.em3],y.p)
D.dHv=new A.aV(B.F,B.am,B.e,B.j,null,B.i,null,0,D.bZZ,null)
D.deA=new A.C(P.oS,D.dHv,null)
D.e9x=new A.E("Nenhuma edi\xe7\xe3o publicada ainda.",null,N.wx,B.I,null,null,null,null,null,null,null)
D.deM=new A.C(R.a_t,D.e9x,null)
D.elz=new A.E("Carregando colet\xe2neas\u2026",null,B.bM,null,null,null,null,null,null,null,null)
D.cx5=x([D.T_,B.ad,D.elz],y.p)
D.dHA=new A.aV(B.F,B.am,B.e,B.j,null,B.i,null,0,D.cx5,null)
D.deQ=new A.C(P.oS,D.dHA,null)
D.e7P=new A.E("Sem conte\xfado detalhado dispon\xedvel.",null,B.bM,B.I,null,null,null,null,null,null,null)
D.dfm=new A.C(U.uq,D.e7P,null)
D.dt7=new A.Y("",12)
D.dut=new A.Y("",11)
D.dyR=new A.Y("Pesquisas Prontas, STF","Temas organizados pelo Supremo Tribunal Federal")
D.dzf=new A.Y("Pesquisas Prontas, STJ","Colet\xe2neas tem\xe1ticas do Superior Tribunal de Justi\xe7a")
D.aQp=new A.hJ(2,null,null,null,null,B.ai,null,null,null,null)
D.dNK=new A.aa(16,16,D.aQp,null)
D.e9j=new A.E("A IA est\xe1 preparando a explica\xe7\xe3o\u2026",null,S.mO,null,null,null,null,null,null,null,null)
D.c8D=x([D.dNK,B.ad,D.e9j],y.p)
D.dHr=new A.aV(B.F,B.d,B.e,B.j,null,B.i,null,0,D.c8D,null)
D.d5Z={de:0,da:1,do:2,das:3,dos:4,e:5}
D.dKS=new A.c5(D.d5Z,6,A.K("c5<c>"))
D.dNy=new A.aa(44,null,null,null)
D.aQC=new A.hJ(2.2,null,null,null,null,B.f,null,null,null,null)
D.dNN=new A.aa(20,20,D.aQC,null)
D.dTG=new A.t(!0,B.f,null,null,null,null,13.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dTI=new A.t(!0,B.C,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dVg=new A.t(!0,B.f,null,null,null,null,14,B.p,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dVj=new A.t(!0,V.bB,null,null,null,null,9,B.Y,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dVS=new A.t(!0,A1.fG,null,null,null,null,10.5,B.Y,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aUx=new A.F(1,0.00784313725490196,0.17254901960784313,0.13333333333333333,B.q)
D.dXJ=new A.t(!0,D.aUx,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e_8=new A.t(!0,B.a2,null,null,null,null,11,B.Y,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.awi=new A.t(!0,B.f,null,null,null,null,18,B.an,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e51=new A.t(!0,A1.fG,null,null,null,null,10.5,B.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5k=new A.t(!0,B.cu,null,null,null,null,null,B.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e9V=new A.E("Nenhum ac\xf3rd\xe3o extra\xeddo",null,B.hV,null,null,null,null,null,null,null,null)
D.e4p=new A.t(!0,B.dN,null,null,null,null,13,B.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ecn=new A.E("Erro ao carregar ac\xf3rd\xe3os",null,D.e4p,null,null,null,null,null,null,null,null)
D.dZ6=new A.t(!0,B.f,null,null,null,null,24,B.fe,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.edA=new A.E("JURISPRUD\xcaNCIA EM TESES",null,D.dZ6,B.I,null,null,null,null,null,null,null)
D.ee4=new A.E("O portal oficial do Corpus927 (ENFAM/STJ) est\xe1 temporariamente inst\xe1vel ou fora do ar. Consulte as decis\xf5es e ac\xf3rd\xe3os para este artigo diretamente nos tribunais:",null,F.TY,null,null,null,null,null,null,null,null)
D.ehV=new A.E("Nenhum tema dispon\xedvel ainda",null,B.hd,null,null,null,null,null,null,null,null)
D.ehZ=new A.E("Jurisprud\xeancia",null,B.it,null,null,null,null,null,null,null,null)
D.dXd=new A.t(!0,B.bc,null,null,null,null,11,B.Y,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ejZ=new A.E("EXPLICA\xc7\xc3O DA IA",null,D.dXd,null,null,null,null,null,null,null,null)
D.ekV=new A.E("indispon\xedvel",null,Af.pN,null,null,null,null,null,null,null,null)
D.elT=new A.E("A jurisprud\xeancia da Constitui\xe7\xe3o Federal (e de algumas leis) n\xe3o \xe9 indexada pelo Corpus927. Consulte diretamente os portais oficiais do STF e STJ para este artigo:",null,F.TY,null,null,null,null,null,null,null,null)
D.emu=new A.E("Voc\xea ainda pode consultar diretamente no portal oficial.",null,B.bD,B.I,null,null,null,null,null,null,null)})()};
(a=>{a["yMoC4JugJp03B/1FhsoDqkXi07o="]=a.current})($__dart_deferred_initializers__);