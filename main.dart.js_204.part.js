((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,A9,H,T,N,U,Aa,C={
jJ(d){var x=d==null?null:B.b.u(J.a7(d))
return x==null?"":x},
aVB(d){var x
if(typeof d=="number")x=B.l.a9(d)
else{x=A.bg(C.jJ(d),null)
if(x==null)x=0}return x},
ean(d){var x,w,v,u,t=C.jJ(d.h(0,"id")),s=C.jJ(d.h(0,"titulo")),r=C.jJ(d.h(0,"numero_processo")),q=C.jJ(d.h(0,"conteudo")),p=A.a([],y.s),o=y.g.a(d.h(0,"teses"))
o=J.aj(o==null?B.dy:o)
while(o.q()){x=o.gC(o)
w=x==null?null:B.b.u(J.a7(x))
p.push(w==null?"":w)}o=y.U
p=A.G(new A.Y(p,new C.bgs(),o),o.i("M.E"))
o=C.jJ(d.h(0,"tese"))
w=C.jJ(d.h(0,"ementa"))
v=C.jJ(d.h(0,"descricao"))
u=C.jJ(d.h(0,"situacao"))
C.jJ(d.h(0,"data_publicacao"))
return new C.H3(t,s,r,q,p,o,w,v,u,C.jJ(d.h(0,"url_origem")))},
eam(d){var x,w,v,u,t=C.jJ(d.h(0,"codigo")),s=C.jJ(d.h(0,"label")),r=C.jJ(d.h(0,"tribunal")),q=A.a([],y.G),p=y.g.a(d.h(0,"itens"))
p=J.aj(p==null?B.dy:p)
x=y.f
w=y.N
v=y.z
while(p.q()){u=p.gC(p)
if(x.b(u))q.push(C.ean(J.cY(u,w,v)))}return new C.vd(t,s,r,q)},
ecA(d){return C.dO_(d)},
dO_(d){var x,w,v,u,t,s=J.R(d),r=C.jJ(s.h(d,"id"))
C.jJ(s.h(d,"tribunal"))
x=C.jJ(s.h(d,"ramo"))
w=C.jJ(s.h(d,"assunto"))
v=C.jJ(s.h(d,"titulo"))
u=C.jJ(s.h(d,"slug"))
t=C.jJ(s.h(d,"query_url"))
C.aVB(s.h(d,"ordem"))
return new C.tZ(r,x,w,v,u,t)},
ehb(d){var x,w,v,u=J.R(d)
C.jJ(u.h(d,"id"))
C.jJ(u.h(d,"tribunal"))
x=C.aVB(u.h(d,"edicao"))
w=C.jJ(u.h(d,"titulo"))
v=C.jJ(u.h(d,"ramo"))
C.jJ(u.h(d,"data_publicacao"))
return new C.Ep(x,w,v,C.aVB(u.h(d,"total_teses")))},
ehc(d){var x=J.R(d)
C.jJ(x.h(d,"id"))
C.aVB(x.h(d,"edicao"))
return new C.Eq(C.aVB(x.h(d,"numero")),C.jJ(x.h(d,"tese")),C.jJ(x.h(d,"julgados")))},
dY8(d){var x,w,v,u,t,s,r,q
if(d.length===0)return""
if(!B.b.k(d,"_")){x=A.W("[a-z\xe0\xe1\xe2\xe3\xe9\xea\xed\xf3\xf4\xf5\xfa\xe7]",!0,!1,!1,!1)
x=x.b.test(d)}else x=!1
if(x)return d
x=y.s
w=y.U
v=A.G(new A.Y(A.a(d.split("_"),x),new C.dvR(),w),w.i("M.E"))
if(v.length===0)return d
u=new C.dvS()
t=new C.dvT()
s=A.a([],x)
for(r=0;r<v.length;++r){q=v[r]
if(u.$1(q)&&r===0)s.push(q)
else if(D.dGk.k(0,q.toLowerCase()))s.push(q.toLowerCase())
else s.push(t.$1(q))}if(u.$1(B.c.gP(s))&&s.length>1)return B.c.gP(s)+", "+A.ce(s,1,null,y.N).a3(0," ")
return B.c.a3(s," ")},
aWc(d,e,f){var x=A.hO(1,B.b.u('"art. '+f+'" '+e),B.aR,!0)
switch(d){case"stf":return"https://jurisprudencia.stf.jus.br/pages/search?base=acordaos&sinonimo=true&plural=true&page=1&pageSize=10&queryString="+x+"&sort=_score&sortBy=desc"
case"stj":return"https://scon.stj.jus.br/SCON/pesquisar.jsp?b=ACOR&livre="+x
default:return"https://www.jusbrasil.com.br/jurisprudencia/busca?q="+x}},
esi(d){var x,w,v,u,t,s,r,q=A.I(y.N,y.Q)
for(x=d.length,w=0;w<d.length;d.length===x||(0,A.J)(d),++w){v=d[w]
J.bc(q.bm(0,v.c,new C.dpg()),v)}x=q.$ti.i("bp<1>")
u=A.G(new A.bp(q,x),x.i("M.E"))
B.c.eL(u)
x=A.a([],y.D)
for(t=u.length,w=0;w<u.length;u.length===t||(0,A.J)(u),++w){s=u[w]
r=q.h(0,s)
r.toString
x.push(new A.V(s,r))}return x},
dZj(d){return B.b.u(A.h1(d,A.W("\\*\\*([^*]+)\\*\\*",!0,!1,!1,!1),new C.dxS(),null))},
dZe(d){var x,w,v,u,t,s,r,q=d.Q
q=q.length!==0?q:d.w
x=B.b.u(q)
q=y.N
w=A.a4(["ementa","","tema","","tese",""],q,q)
if(x.length===0)return w
for(q=A.W("\\*\\*(Ementa|Tema|Tese)\\*\\*\\s*([\\s\\S]*?)(?=\\n\\s*\\*\\*(?:Ementa|Tema|Tese)\\*\\*|$)",!1,!1,!1,!1).iT(0,x),q=new A.ot(q.a,q.b,q.c),v=y.F,u=!1;q.q();u=!0){t=q.d
s=(t==null?v.a(t):t).b
r=s[1].toLowerCase()
s=s[2]
s.toString
w.m(0,r,C.dZj(s))}if(!u)w.m(0,"ementa",C.dZj(x))
return w},
eC1(d){var x,w,v,u,t=null,s=B.b.e_(d,A.W("(\\*\\*[^*]+\\*\\*)",!0,!1,!1,!1)),r=A.a([],y.n)
for(x=s.length,w=0;w<s.length;s.length===x||(0,A.J)(s),++w){v=s[w]
if(B.b.S(v,"**")&&B.b.cR(v,"**")&&v.length>4){u=B.b.Y(v,2,v.length-2)
r.push(new A.bl(u,t,t,B.a6,t,t,t,t,t,t,D.dZS))}else if(v.length!==0)r.push(new A.bl(v,t,t,B.a6,t,t,t,t,t,t,t))}return A.eK(A.bu(r,t,t,t,t,t,t,t,t,t,t),t,t,t,A.ad(t,t,B.f.j(0.9),t,t,t,t,t,t,t,t,12.5,t,t,t,t,1.6,!0,t,t,t,t,t,t,t,t),t)},
eyv(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=new C.dwq(),k=new C.dwr(),j=A.a([new A.V(e,16),D.dpF],y.m)
for(x=d.length,w=0;w<d.length;d.length===x||(0,A.J)(d),++w){v=d[w]
u=B.b.u(v.b)
if(u.length===0)continue
j.push(new A.V(v.a.toUpperCase(),11))
for(v=k.$2(u,92),u=v.length,t=0;t<v.length;v.length===u||(0,A.J)(v),++t)j.push(new A.V(v[t],11))
j.push(D.dqZ)}s=A.a([],y.E)
for(r=0;x=j.length,r<x;r=q){q=r+46
s.push(B.c.dN(j,r,q>x?x:q))}if(s.length===0)s.push(D.cqQ)
x=y.s
p=A.a([],x)
p.push("<< /Type /Catalog /Pages 2 0 R >>")
x=A.a([],x)
for(r=0;r<s.length;++r)x.push(""+(4+r*2)+" 0 R")
p.push("<< /Type /Pages /Kids ["+B.c.a3(x," ")+"] /Count "+s.length+" >>")
p.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>")
for(r=0;r<s.length;++r){p.push("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R >> >> /Contents "+(5+r*2)+" 0 R >>")
for(x=s[r],v=x.length,w=0,u="BT /F1 11 Tf 48 794 Td 15 TL\n";w<x.length;x.length===v||(0,A.J)(x),++w,u=o){o=x[w]
o=u+("/F1 "+o.b+" Tf ("+A.n(l.$1(o.a))+") Tj T*\n")}x=u+"ET"
n=x.charCodeAt(0)==0?x:x
p.push("<< /Length "+B.fd.bL(n).length+" >>\nstream\n"+n+"\nendstream")}m=A.a([],y._)
for(r=0,x="%PDF-1.4\n";r<p.length;r=q){m.push(B.fd.bL(x.charCodeAt(0)==0?x:x).length)
q=r+1
x+=""+q+" 0 obj\n"+p[r]+"\nendobj\n"}v=B.fd.bL(x.charCodeAt(0)==0?x:x)
u=""+(p.length+1)
x+="xref\n0 "+u+"\n0000000000 65535 f \n"
for(o=m.length,w=0;w<o;++w)x+=B.b.aR(B.m.n(m[w]),10,"0")+" 00000 n \n"
x+="trailer\n<< /Size "+u+" /Root 1 0 R >>\nstartxref\n"+v.length+"\n%%EOF"
return new Uint8Array(A.jb(B.fd.bL(x.charCodeAt(0)==0?x:x)))},
H3:function H3(d,e,f,g,h,i,j,k,l,m){var _=this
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
bgs:function bgs(){},
vd:function vd(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a6P:function a6P(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
tZ:function tZ(d,e,f,g,h,i){var _=this
_.a=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i},
FM:function FM(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
Ep:function Ep(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.r=g},
Eq:function Eq(d,e,f){this.c=d
this.d=e
this.e=f},
dvR:function dvR(){},
dvS:function dvS(){},
dvT:function dvT(){},
dvU:function dvU(){},
dpg:function dpg(){},
dxS:function dxS(){},
dwq:function dwq(){},
dwr:function dwr(){},
qP(d){var x=d==null?null:B.b.u(J.a7(d))
return x==null?"":x},
dEY(d){var x
if(typeof d=="number")x=B.l.a9(d)
else{x=A.bg(C.qP(d),null)
if(x==null)x=0}return x},
KJ(d){var x=0,w=A.l(y.H),v,u
var $async$KJ=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:u=A.jY(d)
if(u==null){x=1
break}x=3
return A.b(A.i0(u,B.dU,null),$async$KJ)
case 3:case 1:return A.j(v,w)}})
return A.k($async$KJ,w)},
anR(d,e){var x=0,w=A.l(y.H)
var $async$anR=A.h(function(f,g){if(f===1)return A.i(g,w)
for(;;)switch(x){case 0:x=2
return A.b(A.no(new A.m7(e)),$async$anR)
case 2:if(d.e!=null)d.X(y.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d("Copiado",null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))
return A.j(null,w)}})
return A.k($async$anR,w)},
Fi(d){var x=0,w=A.l(y.I),v,u,t,s,r,q,p,o
var $async$Fi=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:x=3
return A.b(d.aJ(0,B.C2),$async$Fi)
case 3:p=f
o=A.a([],y.Y)
for(u=J.aj(y.j.a(p)),t=y.f,s=y.N,r=y.z;u.q();){q=u.gC(u)
if(t.b(q))o.push(J.cY(q,s,r))}v=o
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$Fi,w)},
aVJ(d){var x,w,v,u,t=y.f
if(t.b(d))return J.cY(d,y.N,y.z)
if(typeof d=="string"&&d.length!==0)try{x=B.X.bz(0,d,null)
if(t.b(x)){t=J.cY(x,y.N,y.z)
return t}}catch(u){w=A.a1(u)
v=A.an(u)}return B.c_},
Sr(d,e,f,g,h,i,j){return C.etB(d,e,f,g,h,i,j)},
etB(b3,b4,b5,b6,b7,b8,b9){var x=0,w=A.l(y.Z),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2
var $async$Sr=A.h(function(c0,c1){if(c0===1){t.push(c1)
x=u}for(;;)switch(x){case 0:a8=A.km(b7,0,b7.length,B.aR,!1)
a9=B.b.u(A.aa(a8,"Art.",""))
a8=y.N
d=A.e1([b9,b9.toLowerCase()],a8)
a0=b5.length!==0
if(a0)d.E(0,b5)
if(b8.length!==0)d.E(0,b8)
if(a0)d.E(0,"estatuto-"+b5)
if(a0)d.E(0,"lei-"+b5)
if(a0)d.E(0,"codigo-"+b5)
a1=A.G(d,d.$ti.c)
d=$.bb().b
d===$&&A.f()
b2=J
x=3
return A.b(C.Fi(d.a1("jurisprudencia_leis_map").aI(0,"corpus_lei_id, nome_exibicao, ativo").jJ("slug_local",a1)),$async$Sr)
case 3:d=b2.aj(c1)
for(;;){if(!d.q()){a2=null
break}a2=d.gC(d)
if(J.z(J.x(a2,"ativo"),!0))break}s=b6.length!==0?b6:b9
r=null
x=a2==null?4:6
break
case 4:r=-1
u=8
q=null
d=$.bb()
a0=d.b
a0===$&&A.f()
x=11
return A.b(C.Fi(a0.a1("vade_mecum_leis").aI(0,"slug, nome, numero_lei, ano_lei").jt("slug.eq."+b9+",tabela_nome.eq."+b9).bR(1)),$async$Sr)
case 11:p=c1
if(J.ct(p))q=J.f6(p)
a0=q
if(C.qP(a0==null?null:J.x(a0,"nome")).length!==0){a0=q
a3=C.qP(a0==null?null:J.x(a0,"nome"))}else a3=s
o=a3
a0=q
if(C.qP(a0==null?null:J.x(a0,"numero_lei")).length!==0){a0=q
a4=C.qP(a0==null?null:J.x(a0,"numero_lei"))}else{a0=A.W("\\d[\\d.]*",!0,!1,!1,!1).bD(b3)
a4=a0==null?null:a0.b[0]}n=a4
d=d.b.ax
d===$&&A.f()
a0=q
a0=a0==null?null:J.x(a0,"ano_lei")
x=12
return A.b(d.qY("corpus927-descobrir",A.a4(["slug_local",b9,"nome",o,"numero_lei",n,"ano_lei",a0,"apply",!0],a8,y.z)).aJ(0,B.lX),$async$Sr)
case 12:m=c1
l=C.aVJ(m.a)
k=J.x(l,"matched")
if(J.z(J.x(l,"confident"),!0)&&y.f.b(k)){r=C.dEY(J.x(k,"corpus_lei_id"))
s=J.at(o)!==0?o:C.qP(J.x(k,"nome"))}else s=o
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
case 6:d=J.R(a2)
r=C.dEY(d.h(a2,"corpus_lei_id"))
if(C.qP(d.h(a2,"nome_exibicao")).length!==0)s=C.qP(d.h(a2,"nome_exibicao"))
case 5:j=A.ay(a8)
u=14
d=$.bb().b
d===$&&A.f()
x=17
return A.b(C.Fi(d.a1("jurisprudencia_favoritos").aI(0,"corpus_item_id").ac("slug_local",b9).ac("numero_artigo",a9)),$async$Sr)
case 17:i=c1
h=A.ay(a8)
for(d=J.aj(i);d.q();){g=d.gC(d)
a0=J.x(g,"corpus_item_id")
a0=a0==null?null:B.b.u(J.a7(a0))
if(a0==null)a0=""
J.bc(h,a0)}j=h
u=2
x=16
break
case 14:u=13
b1=t.pop()
f=A.a1(b1)
e=A.an(b1)
x=16
break
case 13:x=2
break
case 16:if(J.z(r,-1)){v=new C.a6P(s,D.OB,0,!0,j)
x=1
break}h=$.bb().b
h===$&&A.f()
h=h.ax
h===$&&A.f()
b2=C
x=18
return A.b(h.qY("corpus927-fetch",A.a4(["corpus_lei_id",r,"numero_artigo",a9,"force",b4],a8,y.K)).aJ(0,Ay.YR),$async$Sr)
case 18:l=b2.aVJ(c1.a)
if(C.qP(l.h(0,"error")).length!==0)throw A.y(A.aT(C.qP(l.h(0,"error"))))
h=A.a([],y.a)
d=y.g.a(l.h(0,"categorias"))
d=J.aj(d==null?B.dy:d)
a0=y.f
a6=y.z
while(d.q()){a7=d.gC(d)
if(a0.b(a7))h.push(C.eam(J.cY(a7,a8,a6)))}v=new C.a6P(s,h,C.dEY(l.h(0,"total_itens")),!1,j)
x=1
break
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Sr,w)},
dFs(d){var x=null,w=d==="STF"?B.aE:B.ap,v=w.j(0.18),u=A.p(6),t=A.ab(w.j(0.45),1)
return A.q(x,A.d(d,x,x,x,x,x,A.ad(x,x,w,x,x,x,x,x,x,x,x,10,x,x,B.I,x,x,!0,x,1,x,x,x,x,x,x),x,x,x),B.h,x,x,new A.u(v,x,t,u,x,x,B.k),x,x,x,x,M.hi,x,x,x)},
egl(d,e,f,g,h,i){return new C.IY(i,g,f,h,e,d,null)},
dV0(d,e,f,g,h,i,j,k,l){var x,w,v,u=null,t=A.af(e,B.bz,y.w).w,s=y.p,r=A.a([A.cx(u,A.q(u,A7.im,B.h,u,u,new A.u(B.B.j(0.4),u,A.ab(B.f.j(0.25),1),u,u,u,B.ad),u,48,u,u,u,u,u,48),B.E,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.dnf(e),u,u,u,u,u,u,u,u,u,u,!1,B.aF),A.Z(A.w(A.a([A.d(f.toUpperCase(),u,u,u,u,u,A.ad(u,u,B.f.j(0.7),u,u,u,u,u,u,u,u,10,u,u,u,u,u,!0,u,2.4,u,u,u,u,u,u),u,u,u),A.d(l.toUpperCase(),u,u,u,u,u,D.aud,u,u,u)],s),B.j,u,B.d,B.e,0,B.i),1)],s)
if(h!=null){x=i?u:h
w=B.B.j(0.25)
v=i?D.daE:D.btW
r.push(A.cx(u,A.q(u,v,B.h,u,u,new A.u(w,u,u,u,u,u,B.ad),u,44,u,u,u,u,u,44),B.E,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,u,u,u,u,u,u,u,u,!1,B.aF))}else r.push(Ab.arF)
r=A.K(r,B.j,u,B.d,B.e,0,u,u)
x=B.f.j(0.15)
w=A.p(16)
v=A.ab(B.f.j(0.25),1)
w=A.a([A.q(u,A.al(g,B.f,u,u,u,28),B.h,u,u,new A.u(x,u,v,w,u,u,B.k),u,56,u,u,u,u,u,56),B.y,A.d(k,u,u,u,u,u,Ac.rQ,B.K,u,u)],s)
if(j.length!==0)B.c.v(w,A.a([B.af,A.d(j,u,u,u,u,u,A.ad(u,u,B.f.j(0.85),u,u,u,u,u,u,u,u,14,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),B.K,u,u)],s))
if(d!=null)B.c.v(w,A.a([B.aG,new A.bd(A5.to,d,u)],s))
return A.q(u,A.w(A.a([new A.B(new A.O(16,t.r.b+12,16,8),r,u),new A.B(D.a_h,A.w(w,B.j,u,B.d,B.e,0,B.i),u)],s),B.j,u,B.d,B.e,0,B.i),B.h,u,u,D.aGJ,u,u,u,u,u,u,u,u)},
egL(d){return new C.Jm(d,null)},
eh4(d){return new C.PW(d,null)},
IY:function IY(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aRq:function aRq(d){var _=this
_.e=_.d=null
_.f=!0
_.r=!1
_.w="todos"
_.x=""
_.y=d
_.c=_.a=null},
cQH:function cQH(d,e){this.a=d
this.b=e},
cQI:function cQI(d,e){this.a=d
this.b=e},
cQJ:function cQJ(d,e){this.a=d
this.b=e},
cR3:function cR3(d){this.a=d},
cR4:function cR4(){},
cQD:function cQD(d,e){this.a=d
this.b=e},
cQE:function cQE(d,e){this.a=d
this.b=e},
cQF:function cQF(d){this.a=d},
cQG:function cQG(d){this.a=d},
cQV:function cQV(d){this.a=d},
cQU:function cQU(d,e){this.a=d
this.b=e},
cQW:function cQW(d){this.a=d},
cQX:function cQX(){},
cQY:function cQY(d){this.a=d},
cQZ:function cQZ(){},
cR_:function cR_(){},
cR0:function cR0(){},
cR2:function cR2(d,e){this.a=d
this.b=e},
cR1:function cR1(d,e){this.a=d
this.b=e},
cQK:function cQK(){},
cQL:function cQL(){},
cQM:function cQM(d,e){this.a=d
this.b=e},
cQO:function cQO(d){this.a=d},
cQN:function cQN(d){this.a=d},
cQB:function cQB(d,e){this.a=d
this.b=e},
cQA:function cQA(d,e){this.a=d
this.b=e},
cQy:function cQy(d){this.a=d},
cQz:function cQz(d){this.a=d},
cQx:function cQx(){},
cQQ:function cQQ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cQR:function cQR(d,e,f){this.a=d
this.b=e
this.c=f},
cQS:function cQS(d,e,f){this.a=d
this.b=e
this.c=f},
cQT:function cQT(d,e){this.a=d
this.b=e},
cQP:function cQP(){},
cQC:function cQC(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
QL:function QL(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aei:function aei(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
bWR:function bWR(){},
bWO:function bWO(d){this.a=d},
bWP:function bWP(d,e){this.a=d
this.b=e},
bWQ:function bWQ(d){this.a=d},
bWT:function bWT(d){this.a=d},
bWU:function bWU(d){this.a=d},
bWV:function bWV(d,e,f){this.a=d
this.b=e
this.c=f},
bWS:function bWS(){},
dnf:function dnf(d){this.a=d},
Jm:function Jm(d,e){this.c=d
this.a=e},
aRG:function aRG(d){var _=this
_.d=null
_.e=""
_.f=d
_.c=_.a=null},
d3b:function d3b(d,e){this.a=d
this.b=e},
d3c:function d3c(d){this.a=d},
d3i:function d3i(d){this.a=d},
d3j:function d3j(d){this.a=d},
d3h:function d3h(d,e){this.a=d
this.b=e},
d3f:function d3f(d,e){this.a=d
this.b=e},
d3e:function d3e(d,e){this.a=d
this.b=e},
d3g:function d3g(d,e,f){this.a=d
this.b=e
this.c=f},
d3d:function d3d(d,e,f){this.a=d
this.b=e
this.c=f},
PG:function PG(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aRF:function aRF(){var _=this
_.d=null
_.e=!0
_.f=null
_.r=!1
_.c=_.a=_.w=null},
d34:function d34(d,e){this.a=d
this.b=e},
d35:function d35(d){this.a=d},
d31:function d31(d){this.a=d},
d32:function d32(d,e){this.a=d
this.b=e},
d33:function d33(d){this.a=d},
d3a:function d3a(d){this.a=d},
d36:function d36(d){this.a=d},
d37:function d37(d){this.a=d},
d38:function d38(d,e,f){this.a=d
this.b=e
this.c=f},
d39:function d39(d){this.a=d},
d30:function d30(d,e){this.a=d
this.b=e},
d3_:function d3_(d){this.a=d},
d2Z:function d2Z(d,e){this.a=d
this.b=e},
QJ:function QJ(d,e,f){this.c=d
this.d=e
this.a=f},
aef:function aef(){var _=this
_.d=$
_.e=!1
_.c=_.a=_.f=null},
bW8:function bW8(d){this.a=d},
bW9:function bW9(d,e){this.a=d
this.b=e},
bWa:function bWa(d){this.a=d},
bW6:function bW6(d){this.a=d},
bW7:function bW7(d){this.a=d},
bW5:function bW5(d,e,f){this.a=d
this.b=e
this.c=f},
bW4:function bW4(d,e,f){this.a=d
this.b=e
this.c=f},
bVV:function bVV(){},
bVW:function bVW(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bVX:function bVX(){},
bVY:function bVY(d,e,f){this.a=d
this.b=e
this.c=f},
bVU:function bVU(d,e){this.a=d
this.b=e},
bVZ:function bVZ(d,e,f){this.a=d
this.b=e
this.c=f},
bVT:function bVT(d,e,f){this.a=d
this.b=e
this.c=f},
bW_:function bW_(){},
bW0:function bW0(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bW1:function bW1(){},
bW2:function bW2(){},
bW3:function bW3(){},
bWb:function bWb(d){this.a=d},
bWc:function bWc(d){this.a=d},
PW:function PW(d,e){this.c=d
this.a=e},
aRV:function aRV(){var _=this
_.d=null
_.e=""
_.c=_.a=null},
ddF:function ddF(d,e){this.a=d
this.b=e},
ddG:function ddG(d){this.a=d},
ddJ:function ddJ(d){this.a=d},
ddK:function ddK(d){this.a=d},
ddL:function ddL(d){this.a=d},
ddI:function ddI(d,e){this.a=d
this.b=e},
ddH:function ddH(d,e){this.a=d
this.b=e},
ddE:function ddE(d,e){this.a=d
this.b=e},
R4:function R4(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aIA:function aIA(){var _=this
_.d=null
_.e=""
_.c=_.a=null},
c58:function c58(d,e){this.a=d
this.b=e},
c59:function c59(d){this.a=d},
c5b:function c5b(d){this.a=d},
c5c:function c5c(d){this.a=d},
c5d:function c5d(d){this.a=d},
c5a:function c5a(d,e){this.a=d
this.b=e},
adD:function adD(d,e,f){this.c=d
this.d=e
this.a=f},
aFe:function aFe(){var _=this
_.e=_.d=!1
_.c=_.a=null},
bTN:function bTN(d,e){this.a=d
this.b=e},
bTL:function bTL(d){this.a=d},
bTM:function bTM(d){this.a=d},
bTJ:function bTJ(d){this.a=d},
bTO:function bTO(d){this.a=d},
bTK:function bTK(d){this.a=d}},D,V,I,Ab,Ac,W,O,K,X,Y,Ad,Z,A_,F,E,A0,Ae,Af,G,Ag,P,Ah,Ai,Aj,Ak,Al,Am,L,An,M,Ao,Ap,A1,Q,Aq,Ar,As,At,R,Au,A2,S,A3,A4,Av,Aw,A5,Ax,Ay,Az,AA,AB,AC,AD,AE,A6,AF,A7,A8
J=c[1]
A=c[0]
B=c[2]
A9=c[254]
H=c[639]
T=c[506]
N=c[550]
U=c[280]
Aa=c[423]
C=a.updateHolder(c[78],C)
D=c[709]
V=c[699]
I=c[310]
Ab=c[728]
Ac=c[649]
W=c[710]
O=c[717]
K=c[479]
X=c[718]
Y=c[571]
Ad=c[716]
Z=c[346]
A_=c[720]
F=c[715]
E=c[469]
A0=c[721]
Ae=c[97]
Af=c[675]
G=c[348]
Ag=c[641]
P=c[705]
Ah=c[399]
Ai=c[480]
Aj=c[722]
Ak=c[442]
Al=c[724]
Am=c[723]
L=c[548]
An=c[323]
M=c[488]
Ao=c[372]
Ap=c[373]
A1=c[664]
Q=c[713]
Aq=c[411]
Ar=c[725]
As=c[424]
At=c[726]
R=c[366]
Au=c[370]
A2=c[342]
S=c[446]
A3=c[361]
A4=c[549]
Av=c[173]
Aw=c[719]
A5=c[627]
Ax=c[712]
Ay=c[727]
Az=c[711]
AA=c[408]
AB=c[358]
AC=c[714]
AD=c[351]
AE=c[524]
A6=c[216]
AF=c[229]
A7=c[313]
A8=c[543]
C.H3.prototype={
grb(){var x=this.f
if(!(x.length!==0)){x=this.e
x=x.length===0?"":B.c.gP(x)}return x},
gvO(){var x=this.w
if(!(x.length!==0)){x=this.e
x=x.length>1?x[1]:""}return x}}
C.vd.prototype={}
C.a6P.prototype={}
C.tZ.prototype={}
C.FM.prototype={}
C.Ep.prototype={}
C.Eq.prototype={}
C.IY.prototype={
M(){return new C.aRq(A.ay(y.N))}}
C.aRq.prototype={
guZ(){var x,w=this.d
w=w==null?null:w.a
if(w==null){w=this.a
x=w.e
w=x.length!==0?x:w.c}return w},
a0(){this.a6()
this.H2(!1)},
H2(d){return this.bdM(d)},
bdM(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$H2=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:s.l(new C.cQH(s,d))
u=4
p=s.a
o=p.c
n=p.d
m=p.e
l=p.f
k=p.r
x=7
return A.b(C.Sr(p.w,d,k,m,n,l,o),$async$H2)
case 7:j=f
r=j
if(s.c==null){x=1
break}s.l(new C.cQI(s,r))
u=2
x=6
break
case 4:u=3
h=t.pop()
q=A.a1(h)
if(s.c==null){x=1
break}s.l(new C.cQJ(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$H2,w)},
blQ(d){var x,w,v=B.b.u(this.x).toLowerCase()
if(v.length===0)return!0
x=!0
if(!B.b.k(d.b.toLowerCase(),v))if(!B.b.k(d.c.toLowerCase(),v)){w=d.d
if(!B.b.k(w.toLowerCase(),v))if(!B.b.k(d.grb().toLowerCase(),v)){x=d.r
x=x.length!==0?x:w
x=B.b.k(x.toLowerCase(),v)}}return x},
gbNS(){var x,w,v,u,t,s=this.d,r=s==null?null:s.b
if(r==null)r=D.OB
s=A.a([],y.a)
for(x=r.length,w=0;w<r.length;r.length===x||(0,A.J)(r),++w){v=r[w]
u=this.w
if(u==="todos"||u==="favoritos"||v.c===u){u=v.d
t=A.a0(u).i("Y<1>")
u=A.G(new A.Y(u,new C.cR3(this),t),t.i("M.E"))
s.push(new C.vd(v.a,v.b,v.c,u))}}x=y.M
s=A.G(new A.Y(s,new C.cR4(),x),x.i("M.E"))
return s},
gbLU(){var x,w,v,u,t,s=A.I(y.N,y.r),r=this.d
r=r==null?null:r.b
if(r==null)r=D.OB
x=r.length
w=0
for(;w<r.length;r.length===x||(0,A.J)(r),++w){v=r[w]
u=v.c
t=s.h(0,u)
if(t==null)t=0
s.m(0,u,t+v.d.length)}return s},
MB(d,e){return this.b8G(d,e)},
b8G(d,e){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$MB=A.h(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:n=$.bb()
m=n.b
m===$&&A.f()
p=m.gaL().e.a
p=(p==null?null:p.r)==null
if(p){s.c.X(y.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d("Fa\xe7a login para favoritar",null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))
x=1
break}m=m.gaL().e.a
r=(m==null?null:m.r).a
m=e.a
q=A.bg(m,null)
u=4
p=s.y.k(0,m)
n=n.b
x=p?7:9
break
case 7:n=n.a1("jurisprudencia_favoritos").he(0).ac("user_id",r)
p=q
x=10
return A.b(n.ac("corpus_item_id",p==null?m:p),$async$MB)
case 10:s.l(new C.cQD(s,e))
x=8
break
case 9:n=n.a1("jurisprudencia_favoritos")
m=s.a
p=m.c
m=m.d
m=A.km(m,0,m.length,B.aR,!1)
x=11
return A.b(n.ez(0,A.a4(["user_id",r,"corpus_item_id",q,"categoria",d.b,"titulo",e.b,"conteudo",e.d,"url_origem",e.z,"slug_local",p,"numero_artigo",B.b.u(A.aa(m,"Art.",""))],y.N,y.X)),$async$MB)
case 11:s.l(new C.cQE(s,e))
n=s.c
if(n!=null)n.X(y.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d("Adicionado aos favoritos",null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))
case 8:u=2
x=6
break
case 4:u=3
l=t.pop()
n=s.c
if(n!=null)n.X(y.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d("N\xe3o foi poss\xedvel favoritar agora",null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$MB,w)},
A(d){var x=null,w=A.af(d,B.Z,y.w).w.a.a>=1024?56:16,v=this.bcP()
return A.bP(x,B.R,A.w(A.a([v,A.Z(this.f?D.aO6:A.bv(!0,x,A.a([A.aZ(new A.bd(W.pQ,this.bvf(),x),x,x,x)],y.p),x,x,new A.O(w,16,w,96),x,x,B.C,!1),1)],y.p),B.j,x,B.d,B.e,0,B.i),x,x,x)},
bcP(){var x,w,v,u,t,s=this,r=null,q=s.c
q.toString
q=A.af(q,B.bz,y.w).w
x=A.aR(!1,B.D,!0,r,A.au(!1,r,!0,Az.Rm,B.au,!0,r,r,r,r,r,r,r,r,r,r,r,new C.cQF(s),r,r,r,r,r,r,r),B.h,B.w,0,r,r,B.au,r,r,B.O)
w=C.dY8(s.guZ())
v=s.a.d
v=A.km(v,0,v.length,B.aR,!1)
u=y.p
v=A.Z(A.w(A.a([D.ejd,A.d(w+", Art. "+B.b.u(A.aa(v,"Art.","")),r,1,B.v,r,r,B.bt,r,r,r)],u),B.j,r,B.ak,B.e,0,B.i),1)
w=s.r
t=w?r:new C.cQG(s)
return A.q(r,new A.bd(B.hy,A.K(A.a([B.eg,x,v,A.aW(r,r,r,r,w?D.dJd:D.brk,r,r,t,r,r,r,"Atualizar cache",r),B.Q],u),B.j,r,B.d,B.e,0,r,r),r),B.h,r,r,D.aHq,r,r,r,r,new A.O(0,q.r.b,0,0),r,r,r)},
bvf(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h="Art.",g="Buscar ac\xf3rd\xe3os sobre este artigo"
if(j.e!=null)return j.beh()
x=j.d
if(x==null)return B.bg
if(x.d){w=A.p(16)
v=A.ab(E.jl,1)
u=j.guZ()
t=j.a.d
t=A.km(t,0,t.length,B.aR,!1)
s=y.p
t=A.K(A.a([D.bp8,B.Q,A.Z(A.d(u+", Art. "+B.b.u(A.aa(t,h,"")),i,i,i,i,i,A3.fU,i,i,i),1)],s),B.j,i,B.d,B.e,0,i,i)
u=j.guZ()
r=j.a.d
r=A.km(r,0,r.length,B.aR,!1)
u=j.Nt("STF",g,C.aWc("stf",u,B.b.u(A.aa(r,h,""))),B.aE)
r=j.guZ()
q=j.a.d
q=A.km(q,0,q.length,B.aR,!1)
return A.q(i,A.w(A.a([t,B.y,D.ehW,B.ag,u,B.Y,j.Nt("STJ",g,C.aWc("stj",r,B.b.u(A.aa(q,h,""))),B.ap)],s),B.n,i,B.d,B.e,0,B.i),B.h,i,i,new A.u(B.w,i,v,w,i,i,B.k),i,i,i,i,B.aq,i,i,i)}p=j.gbNS()
o=j.gbLU()
w=x.c
v=""+w
u=A.bu(i,i,i,i,i,i,i,i,i,AB.dY,v+" ")
t=y.p
u=A.a([A.K(A.a([D.br3,B.aQ,A.eK(A.bu(A.a([u,A.bu(i,i,i,i,i,i,i,i,i,B.bK,w===1?"resultado":"resultados")],y.R),i,i,i,i,i,i,i,i,i,i),i,i,i,i,i),B.bB,D.bsy,B.bG,A.d(""+j.y.a,i,i,i,i,i,B.bt,i,i,i)],t),B.j,i,B.d,B.e,0,i,i),B.y],t)
if(o.a!==0||j.y.a!==0){w=A.p(999)
s=A.ab(D.on,1)
v=A.a([j.aGU("todos","Todos \xb7 "+v)],t)
for(r=new A.bz(o,A.N(o).i("bz<1,2>")).gR(0);r.q();){n=r.d
q=n.a
v.push(j.aGV(q,q+" \xb7 "+n.b,q))}v.push(j.aGU("favoritos","\u2665 "+j.y.a))
B.c.v(u,A.a([A.dE(A.q(i,A.K(v,B.j,i,B.d,B.e,0,i,i),B.h,i,i,new A.u(B.w,i,s,w,i,i,B.k),i,i,i,i,B.eX,i,i,i),i,B.E,i,i,i,i,!1,B.G),B.y],t))}w=A.ad(i,i,B.f.j(0.45),i,i,i,i,i,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i)
u.push(A.cU(i,B.u,!1,i,!0,B.r,i,A.cX(),i,i,i,i,i,i,2,A.ef(i,new A.cd(4,A.p(999),D.AP),i,B.oy,i,i,i,i,!0,new A.cd(4,A.p(999),D.AP),i,i,i,i,i,B.w,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,w,"Buscar por ementa, processo\u2026",i,i,i,i,i,i,i,i,i,i,!0,!0,!1,i,D.a2_,i,i,i,i,i,i,i,i,i,i,i,i,i),B.E,!0,i,i,!0,i,!1,i,B.aL,i,i,i,i,i,i,i,i,i,1,i,i,!1,"\u2022",i,new C.cQV(j),i,i,i,!1,i,i,!1,i,!0,i,B.aq,i,i,i,i,i,i,i,i,i,i,i,B.ks,!0,B.ah,i,B.aU,i,i,i,i))
u.push(B.aG)
if(p.length===0){w=A.al(B.c7,B.a0.j(0.45),i,i,i,40)
u.push(new A.B(Ax.Zd,A.w(A.a([w,B.y,A.d(j.w==="favoritos"?"Nenhum favorito ainda.":"Nenhuma jurisprud\xeancia encontrada para este artigo.",i,i,i,i,i,Q.rR,B.K,i,i)],t),B.j,i,B.d,B.e,0,B.i),i))}else for(w=j.bAX(p),v=w.length,s=A.a0(p).i("Y<1>"),m=0;m<w.length;w.length===v||(0,A.J)(w),++m){l=w[m]
r=A.a([new A.aV(B.G,B.d,B.e,B.j,i,B.i,i,0,A.a([C.dFs(l),B.ai,D.a_H,B.ai,A.d(""+new A.Y(p,new C.cQW(l),s).cq(0,0,new C.cQX())+" itens",i,i,i,i,i,B.dg,i,i,i)],t),i),B.Y],t)
for(q=B.c.gR(p),k=new A.jn(q,new C.cQY(l));k.q();)B.c.v(r,A.a([j.bef(q.gC(0)),B.N],t))
r.push(B.ag)
B.c.v(u,r)}return A.w(u,B.n,i,B.d,B.e,0,B.i)},
bAX(d){var x=new A.a8(d,new C.cQZ(),A.a0(d).i("a8<1,c>")).dc(0),w=A.G(x,A.N(x).c)
B.c.by(w,new C.cR_())
return w},
aGV(d,e,f){var x,w,v,u=null,t=this.w===d,s=f!=null
if(s)x=f==="STF"?B.aE:B.ap
else x=B.br
w=t?x:B.H
v=A.p(999)
if(t)s=s?B.f:B.B
else s=B.a0
return A.cx(u,A.q(B.x,A.d(e,u,u,u,u,u,A.ad(u,u,s,u,u,u,u,u,u,u,u,13,u,u,B.a_,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),B.h,u,u,new A.u(w,u,u,v,u,u,B.k),u,36,u,u,B.qp,u,u,u),B.E,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.cR2(this,d),u,u,u,u,u,u,u,u,u,u,!1,B.aF)},
aGU(d,e){return this.aGV(d,e,null)},
bef(d){var x,w,v,u,t=null,s=d.d,r=new A.a8(s,new C.cQK(),A.a0(s).i("a8<1,c>")).bC(0,new C.cQL()),q=A.k8(r,4,r.$ti.i("M.E")).a3(0," \xb7 ")
r=A.p(16)
x=A.ab(E.jl,1)
w=y.p
v=A.a([A.d(d.b,t,1,B.v,t,t,Au.mE,t,t,t)],w)
if(q.length!==0)B.c.v(v,A.a([B.aK,A.d(q,t,1,B.v,t,t,B.bt,t,t,t)],w))
v=A.Z(A.w(v,B.n,t,B.d,B.e,0,B.i),1)
u=A.p(999)
return A.cx(t,A.q(t,A.K(A.a([v,B.ai,A.q(B.x,A.d(""+s.length,t,t,t,t,t,D.dZc,t,t,t),B.h,t,AC.UR,new A.u(B.br,t,t,u,t,t,B.k),t,24,t,t,F.a_q,t,t,t),B.bG,F.Dv],w),B.j,t,B.d,B.e,0,t,t),B.h,t,t,new A.u(B.w,t,x,r,t,t,B.k),t,t,t,t,B.bc,t,t,t),B.E,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new C.cQM(this,d),t,t,t,t,t,t,t,t,t,t,!1,B.aF)},
Nt(d,e,f,g){var x=null,w=g.j(0.16),v=A.p(12),u=A.ab(g.j(0.45),1),t=y.p
return A.cx(x,A.q(x,A.K(A.a([A.Z(A.w(A.a([A.d(d,x,x,x,x,x,A.ad(x,x,g,x,x,x,x,x,x,x,x,16,x,x,B.I,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),A.d(e,x,x,x,x,x,A.ad(x,x,g.j(0.85),x,x,x,x,x,x,x,x,12,x,x,x,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],t),B.n,x,B.d,B.e,0,B.i),1),A.al(H.hj,g,x,x,x,18)],t),B.j,x,B.d,B.e,0,x,x),B.h,x,x,new A.u(w,x,u,v,x,x,B.k),x,x,x,x,B.ae,x,x,x),B.E,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cQO(f),x,x,x,x,x,x,x,x,x,x,!1,B.aF)},
beh(){var x,w,v,u,t=this,s=null,r="Art.",q=B.lS.j(0.45),p=A.p(16),o=A.ab(B.an.j(0.35),1),n=t.guZ(),m=t.a.d
m=A.km(m,0,m.length,B.aR,!1)
x=y.p
m=A.K(A.a([D.btO,B.Q,A.Z(A.d(n+", Art. "+B.b.u(A.aa(m,r,"")),s,s,s,s,s,A3.fU,s,s,s),1),A.f7(D.bnD,s,Ad.T2,new C.cQN(t),s)],x),B.j,s,B.d,B.e,0,s,s)
n=t.guZ()
w=t.a.d
w=A.km(w,0,w.length,B.aR,!1)
n=t.Nt("STF","Pesquisar ac\xf3rd\xe3os no STF",C.aWc("stf",n,B.b.u(A.aa(w,r,""))),B.aE)
w=t.guZ()
v=t.a.d
v=A.km(v,0,v.length,B.aR,!1)
w=t.Nt("STJ","Pesquisar ac\xf3rd\xe3os no STJ",C.aWc("stj",w,B.b.u(A.aa(v,r,""))),B.ap)
v=t.guZ()
u=t.a.d
u=A.km(u,0,u.length,B.aR,!1)
return A.q(s,A.w(A.a([m,B.y,D.eac,B.ag,n,B.Y,w,B.Y,t.Nt("Jusbrasil","Pesquisa unificada em todos os tribunais",C.aWc("jusbrasil",v,B.b.u(A.aa(u,r,""))),B.a0)],x),B.n,s,B.d,B.e,0,B.i),B.h,s,s,new A.u(q,s,o,p,s,s,B.k),s,s,s,s,B.aq,s,s,s)},
b5T(d){var x=this.c
x.toString
A.d6(B.R,null,new C.cQB(this,d),null,x,!0,!0,!0,G.dp,null,!1,!1,y.H)},
bel(d,e,f){var x,w,v,u=this,t=null,s=u.y.k(0,e.a),r=A.p(16),q=A.ab(E.jl,1),p=y.p,o=A.a([],p),n=e.b
if(n.length!==0)o.push(A.d(n,t,t,t,t,t,D.e1H,t,t,t))
n=e.x
if(n.length!==0){x=B.ap.j(0.15)
w=A.p(999)
v=A.ab(B.ap.j(0.35),1)
o.push(A.q(t,A.d(n.toUpperCase(),t,t,t,t,t,D.dOZ,t,t,t),B.h,t,t,new A.u(x,t,v,w,t,t,B.k),t,t,t,t,B.L8,t,t,t))}o=A.a([A.cs(B.aA,o,B.aM,t,6,8)],p)
n=e.c
if(n.length!==0)B.c.v(o,A.a([B.af,A.d(n,t,t,t,t,t,K.f3,t,t,t)],p))
o=A.Z(A.w(o,B.n,t,B.d,B.e,0,B.i),1)
n=s?"Remover favorito":"Favoritar"
x=s?B.cW:B.ca
o=A.a([A.K(A.a([o,A.aW(t,t,t,t,A.al(x,s?B.cx:B.a0,t,t,t,t),t,t,new C.cQQ(u,d,e,f),t,t,t,n,t)],p),B.n,t,B.d,B.e,0,t,t)],p)
if(e.gvO().length!==0)B.c.v(o,A.a([B.al,A.d(e.gvO(),t,t,t,t,t,A.ad(t,t,B.f.j(0.85),t,t,t,t,t,t,t,t,14,t,t,t,t,1.55,!0,t,t,t,t,t,t,t,t),t,t,t)],p))
o.push(B.y)
p=A.a([],p)
if(e.grb().length!==0)p.push(A.Z(u.auU("Ver tese",B.c7,B.br,B.B,new C.cQR(u,d,e)),1))
if(e.grb().length!==0){n=e.r
n=(n.length!==0?n:e.d).length!==0}else n=!1
if(n)p.push(B.Q)
n=e.r
if((n.length!==0?n:e.d).length!==0)p.push(A.Z(u.auU("Ver ementa",B.bX,D.on,B.f,new C.cQS(u,d,e)),1))
p.push(B.Q)
p.push(A.Z(u.auV("Copiar",L.kZ,B.H,B.f,new C.cQT(u,e),!0),1))
o.push(A.K(p,B.j,t,B.d,B.e,0,t,t))
return A.q(t,A.w(o,B.n,t,B.d,B.e,0,B.i),B.h,t,t,new A.u(B.w,t,q,r,t,t,B.k),t,t,t,t,B.ae,t,t,t)},
auV(d,e,f,g,h,i){var x=null,w=A.p(999),v=i?A.ab(D.x8,1):x
return A.cx(x,A.q(B.x,A.K(A.a([A.al(e,g,x,x,x,16),B.aQ,new A.bQ(1,B.am,A.d(d,x,1,B.v,x,x,A.ad(x,x,g,x,x,x,x,x,x,x,x,13,x,x,B.a_,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),x)],y.p),B.j,x,B.d,B.J,0,x,x),B.h,x,x,new A.u(f,x,v,w,x,x,B.k),x,44,x,x,x,x,x,x),B.E,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,h,x,x,x,x,x,x,x,x,x,x,!1,B.aF)},
auU(d,e,f,g,h){return this.auV(d,e,f,g,h,!1)},
aCb(d,e,f){var x=this.c
x.toString
A.d6(B.R,null,new C.cQC(this,d,e,f),null,x,!0,!0,!0,G.dp,null,!1,!1,y.H)}}
C.QL.prototype={
M(){return new C.aei()}}
C.aei.prototype={
gPR(){var x=this.a,w=x.e
return(w==="tese"||w==="ambos")&&x.d.grb().length!==0},
gPQ(){var x,w=this.a,v=w.e
if(!(v==="ementa"||v==="ambos"))return!1
w=w.d
x=w.r
x=x.length!==0?x:w.d
if(x.length===0)return!1
w=new C.bWR()
return!J.z(w.$1(x),w.$1(this.a.d.grb()))},
ga_S(){var x=this.a.e
if(x==="tese")x="Tese"
else x=x==="ementa"?"Ementa":"Inteiro teor"
return x},
ZD(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$ZD=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:s.l(new C.bWO(s))
u=4
o=$.bb().b
o===$&&A.f()
o=o.ax
o===$&&A.f()
n=y.N
r=A.I(n,n)
J.bq(r,"titulo",s.a.d.b)
J.bq(r,"categoria",s.a.c.b)
J.bq(r,"tribunal",s.a.c.c)
J.bq(r,"numero_processo",s.a.d.c)
J.bq(r,"situacao",s.a.d.x)
if(s.gPR())J.bq(r,"tese",s.a.d.grb())
if(s.gPQ()){n=s.a.d
m=n.r
n=m.length!==0?m:n.d
J.bq(r,"ementa",n)}J.bq(r,"descricao",s.a.d.gvO())
J.bq(r,"lei",s.a.f)
J.bq(r,"artigo","Art. "+s.a.r)
x=7
return A.b(o.qY("jurisprudencia-explicar",r).aJ(0,B.lZ),$async$ZD)
case 7:q=e
p=C.aVJ(q.a)
if(C.qP(J.x(p,"error")).length!==0){r=A.aT(C.qP(J.x(p,"error")))
throw A.y(r)}if(s.c==null){x=1
break}s.l(new C.bWP(s,p))
u=2
x=6
break
case 4:u=3
k=t.pop()
if(s.c==null){x=1
break}s.l(new C.bWQ(s))
s.c.X(y.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d("Falha ao gerar explica\xe7\xe3o",null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$ZD,w)},
XT(){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m,l
var $async$XT=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
p=t.a
o=p.d.b
o=o.length===0?t.ga_S():o+", "+t.ga_S()
s=A.a([new A.V("Lei",p.f+", Art. "+p.r)],y.L)
p=t.a.d.c
if(p.length!==0)J.bc(s,new A.V("Processo",p))
if(t.a.d.gvO().length!==0)J.bc(s,new A.V("Descri\xe7\xe3o",t.a.d.gvO()))
if(t.gPR())J.bc(s,new A.V("Tese",t.a.d.grb()))
if(t.gPQ()){p=t.a.d
n=p.r
p=n.length!==0?n:p.d
J.bc(s,new A.V("Ementa",p))}p=t.a.d.z
if(p.length!==0)J.bc(s,new A.V("Fonte",p))
r=C.eyv(s,o)
s=t.a
p=s.f
s=s.r
o=A.W('[\\\\/:*?"<>|]',!0,!1,!1,!1)
s=A.aa("Jurisprud\xeancia - "+p+" - Art. "+s+".pdf",o," ")
p=A.W("\\s+",!0,!1,!1,!1)
q=A.aa(s,p," ")
s=$.qS()
p=A.a([Av.Qp(r,"application/pdf",q)],y.S)
o=A.a([q],y.s)
n=t.a
x=6
return A.b(s.hk(0,AF.rG(o,p,null,"Jurisprud\xeancia, "+n.f+", Art. "+n.r)),$async$XT)
case 6:v=1
x=5
break
case 3:v=2
l=u.pop()
s=t.c
if(s!=null)s.X(y.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d("Falha ao gerar PDF",null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$XT,w)},
A(d){var x,w,v,u,t,s=this,r=null,q=s.a.d,p=A.af(d,B.Z,y.w).w,o=C.dFs(s.a.c.c),n=A.p(6),m=y.p
n=A.a([o,A.q(r,A.d(s.a.c.b,r,r,r,r,r,A8.Af,r,r,r),B.h,r,r,new A.u(B.w,r,r,n,r,r,B.k),r,r,r,r,M.hi,r,r,r)],m)
o=q.x
if(o.length!==0){x=B.ap.j(0.15)
w=A.p(999)
v=A.ab(B.ap.j(0.35),1)
n.push(A.q(r,A.d(o.toUpperCase(),r,r,r,r,r,D.dWC,r,r,r),B.h,r,r,new A.u(x,r,v,w,r,r,B.k),r,r,r,r,B.L8,r,r,r))}o=A.cs(B.aA,n,B.aM,r,6,6)
n=q.b
o=A.a([o,B.Y,A.d(n.length===0?s.ga_S():n+", "+s.ga_S(),r,r,r,r,r,D.atY,r,r,r)],m)
if(q.gvO().length!==0)B.c.v(o,A.a([B.al,A.d(q.gvO(),r,r,r,r,r,A.ad(r,r,B.f.j(0.8),r,r,r,r,r,r,r,r,14,r,r,r,r,1.5,!0,r,r,r,r,r,r,r,r),r,r,r)],m))
n=q.c
if(n.length!==0)B.c.v(o,A.a([B.al,A.d(n,r,r,r,r,r,K.f3,r,r,r)],m))
o=A.K(A.a([A.Z(A.w(o,B.n,r,B.d,B.e,0,B.i),1),A.aW(r,r,r,r,R.eM,r,r,new C.bWT(d),r,r,r,"Fechar",r)],m),B.n,r,B.d,B.e,0,r,r)
n=A.a([],m)
if(s.gPR()){x=s.aGp("Tese")
w=A.p(12)
v=A.ab(E.jl,1)
B.c.v(n,A.a([x,A.q(r,A.d(q.grb(),r,r,r,r,r,A.ad(r,r,B.f.j(0.9),r,r,r,r,r,r,r,r,15,r,r,r,r,1.65,!0,r,r,r,r,r,r,r,r),r,r,r),B.h,r,r,new A.u(B.w,r,v,w,r,r,B.k),r,r,r,r,B.ae,r,r,r),U.cT],m))}if(s.gPQ()){x=s.aGp("Ementa")
w=q.r
w=w.length!==0?w:q.d
B.c.v(n,A.a([x,A.d(w,r,r,r,r,r,A.ad(r,r,B.f.j(0.9),r,r,r,r,r,r,r,r,15,r,r,r,r,1.65,!0,r,r,r,r,r,r,r,r),r,r,r),U.cT],m))}if(!s.gPR()&&!s.gPQ())n.push(D.dbO)
if(s.e||s.d!=null){x=A.K(A.a([D.bow,B.aQ,D.ejE,B.ai,A.Z(A.Ca(B.an.j(0.35),r,r),1)],m),B.j,r,B.d,B.e,0,r,r)
w=B.an.j(0.06)
v=A.p(12)
u=A.ab(B.an.j(0.35),1)
if(s.e&&s.d==null)t=D.dD3
else{t=s.d
if(t==null)t=""
t=A.d(t,r,r,r,r,r,A.ad(r,r,B.f.j(0.9),r,r,r,r,r,r,r,r,14,r,r,r,r,1.6,!0,r,r,r,r,r,r,r,r),r,r,r)}B.c.v(n,A.a([x,B.Y,A.q(r,t,B.h,r,r,new A.u(w,r,u,v,r,r,B.k),r,r,r,r,B.ae,r,r,r)],m))}n=A.Z(A.bv(!0,r,n,r,r,D.b30,r,r,B.C,!1),1)
x=A.a([],m)
if(q.z.length!==0)x.push(s.aaV("Abrir no site",H.hj,new C.bWU(q)))
x.push(s.aaV("Baixar PDF",AD.qI,s.gbaX()))
x.push(s.asV("Explicar",B.fN,s.e?r:s.gbl6(),B.lS,B.bs))
x.push(s.aaV("Copiar tudo",L.kZ,new C.bWV(s,q,d)))
return new A.ac(r,p.a.b*0.9,A.w(A.a([new A.B(D.a_1,o,r),E.ow,n,A.q(r,A.cs(B.aA,x,B.aM,r,8,8),B.h,r,r,D.V5,r,r,r,r,B.b5,r,r,r)],m),B.j,r,B.d,B.e,0,B.i),r)},
aGp(d){var x=null
return new A.B(A9.bp,A.K(A.a([A.d(d.toUpperCase(),x,x,x,x,x,D.dQN,x,x,x),B.ai,D.a_H],y.p),B.j,x,B.d,B.e,0,x,x),x)},
asV(d,e,f,g,h){var x=null,w=h==null,v=w?B.H:h,u=A.p(10)
w=w?A.ab(D.x8,1):x
return A.cx(x,A.q(B.x,A.K(A.a([A.al(e,g,x,x,x,16),B.aQ,A.d(d,x,x,x,x,x,A.ad(x,x,g,x,x,x,x,x,x,x,x,13.5,x,x,B.a_,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],y.p),B.j,x,B.d,B.J,0,x,x),B.h,x,D.aG7,new A.u(v,x,w,u,x,x,B.k),x,44,x,x,B.qp,x,x,x),B.E,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,x,x,x,x,!1,B.aF)},
aaV(d,e,f){return this.asV(d,e,f,B.f,null)}}
C.Jm.prototype={
M(){return new C.aRG(A.ay(y.N))}}
C.aRG.prototype={
a0(){this.a6()
this.n4()},
n4(){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q,p,o,n
var $async$n4=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
t.a.toString
r=$.bb().b
r===$&&A.f()
n=J
x=6
return A.b(C.Fi(r.a1("jurisprudencia_prontas").aI(0,"*").ac("tribunal",t.a.c.toUpperCase()).cf(0,"ramo",!0).cf(0,"assunto",!0).cf(0,"ordem",!0).cf(0,"titulo",!0)),$async$n4)
case 6:r=n.bC(e,C.ex9(),y.k)
r=A.G(r,r.$ti.i("as.E"))
q=r
s=q
if(t.c!=null)t.l(new C.d3b(t,s))
v=1
x=5
break
case 3:v=2
o=u.pop()
if(t.c!=null)t.l(new C.d3c(t))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$n4,w)},
A(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=A.af(d,B.Z,y.w).w.a.a>=1024?56:16,m=p.a.c.toUpperCase()==="STF"?D.dvc:D.dvy,l=B.b.u(p.e).toLowerCase(),k=p.d
if(k==null)k=D.cr1
k=J.cm(k,new C.d3i(l))
x=A.G(k,k.$ti.i("M.E"))
w=C.esi(x)
k=p.a.c
v=B.f.j(0.95)
u=A.p(999)
t=y.p
k=C.dV0(A.q(o,A.K(A.a([A.al(B.dl,B.oi.j(0.7),o,o,o,18),A.Z(A.cU(o,B.u,!1,o,!0,B.r,o,A.cX(),o,o,o,o,o,o,2,A.ef(o,B.mL,o,D.Zk,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.ad(o,o,B.oi.j(0.5),o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),"Buscar tema ou ramo",o,o,o,o,o,o,o,o,o,o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.E,!0,o,o,!0,o,!1,o,B.aL,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,new C.d3j(p),o,o,o,!1,o,o,!1,o,!0,o,B.aq,o,o,o,o,o,o,o,o,o,o,o,D.dTO,!0,B.ah,o,B.aU,o,o,o,o),1)],t),B.j,o,B.d,B.e,0,o,o),B.h,o,o,new A.u(v,o,o,u,o,o,B.k),o,o,o,o,B.cn,o,o,o),d,"Cole\xe7\xf5es",B.dw,o,!1,m.b,m.a.toUpperCase(),k.toUpperCase())
if(p.d==null)v=D.dbb
else if(w.length===0){v=A.p(16)
u=A.ab(D.x8,1)
v=A.q(o,A.w(A.a([D.e5h,B.al,A.d("A cole\xe7\xe3o de "+p.a.c.toUpperCase()+" ainda n\xe3o foi importada. Pe\xe7a ao administrador para rodar a importa\xe7\xe3o.",o,o,o,o,o,K.f3,B.K,o,o)],t),B.j,o,B.d,B.e,0,B.i),B.h,o,o,new A.u(o,o,u,v,o,o,B.k),o,o,o,o,B.cj,o,o,o)}else{v=A.a([],t)
for(u=w.length,s=l.length!==0,r=0;r<w.length;w.length===u||(0,A.J)(w),++r){q=w[r]
B.c.v(v,A.a([p.bof(q.a,q.b,s),B.y],t))}v=A.w(v,B.j,o,B.d,B.e,0,B.i)}return A.bP(o,B.R,A.bv(!0,o,A.a([k,new A.B(new A.O(n,24,n,0),A.aZ(new A.bd(W.pQ,v,o),o,o,o),o)],t),o,o,D.L2,o,o,B.C,!1),o,o,o)},
bof(d,e,f){var x,w,v,u=null,t=f||this.f.k(0,d),s=A.p(16),r=A.ab(E.jl,1),q=A.d(d,u,u,u,u,u,O.A0,u,u,u),p=J.R(e),o=p.gD(e),n=p.gD(e)===1?"":"s",m=y.p
n=A.Z(A.w(A.a([q,B.aK,A.d(""+o+" tema"+n,u,u,u,u,u,X.hZ,u,u,u)],m),B.n,u,B.d,B.e,0,B.i),1)
q=A.a([A.cx(u,new A.B(B.ih,A.K(A.a([n,A.al(t?Ao.MA:Ap.qE,B.a0,u,u,u,18)],m),B.j,u,B.d,B.e,0,u,u),u),B.E,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.d3f(this,d),u,u,u,u,u,u,u,u,u,u,!1,B.aF)],m)
if(t){o=A.a([E.ow],m)
for(x=0;x<p.gD(e);++x){n=A.a([],m)
if(p.h(e,x).d.length!==0){w=p.h(e,x)
v=B.ap.j(0.85)
n.push(A.d(w.d.toUpperCase(),u,u,u,u,u,new A.o(!0,v,u,u,u,u,10.5,B.F,u,0.8,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),u,u,u))}n.push(A.d(p.h(e,x).e,u,u,u,u,u,B.H8,u,u,u))
n=A.a([A.cx(u,new A.B(B.eJ,new A.aV(B.G,B.d,B.e,B.j,u,B.i,u,0,A.a([new A.aN(1,B.P,A.w(n,B.n,u,B.d,B.e,0,B.i),u),F.Dv],m),u),u),B.E,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.d3g(this,e,x),u,u,u,u,u,u,u,u,u,u,!1,B.aF)],m)
if(x<p.gD(e)-1)n.push(D.b_i)
B.c.v(o,n)}B.c.v(q,o)}return A.q(u,A.w(q,B.j,u,B.d,B.e,0,B.i),B.h,u,u,new A.u(B.w,u,r,s,u,u,B.k),u,u,u,u,u,u,u,u)}}
C.PG.prototype={
M(){return new C.aRF()}}
C.aRF.prototype={
a0(){var x=this
x.a6()
x.d=x.a.e
x.Yz()},
Yz(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$Yz=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.d!=null){s.e=!1
s.AZ(!1)
x=1
break}u=4
q={}
q.a=null
s.a.toString
p=$.bb().b
p===$&&A.f()
p=p.a1("jurisprudencia_prontas").aI(0,"*")
o=s.a.d
x=7
return A.b(C.Fi(p.ac("slug",A.km(o,0,o.length,B.aR,!1)).bR(1)),$async$Yz)
case 7:n=e
r=n
if(J.ct(r))q.a=C.dO_(J.f6(r))
if(s.c==null){x=1
break}s.l(new C.d34(q,s))
if(q.a!=null)s.AZ(!1)
u=2
x=6
break
case 4:u=3
l=t.pop()
if(s.c!=null)s.l(new C.d35(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Yz,w)},
AZ(d){return this.bdV(d)},
bdV(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$AZ=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=s.d
if(p==null){x=1
break}s.l(new C.d31(s))
u=4
s.a.toString
x=7
return A.b(s.Xh(p,d),$async$AZ)
case 7:r=f
if(s.c==null){x=1
break}s.l(new C.d32(s,r))
u=2
x=6
break
case 4:u=3
o=t.pop()
if(s.c==null){x=1
break}s.l(new C.d33(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$AZ,w)},
Xh(d,e){return this.b7i(d,e)},
b7i(a3,a4){var x=0,w=A.l(y.T),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$Xh=A.h(function(a5,a6){if(a5===1)return A.i(a6,w)
for(;;)switch(x){case 0:a1=$.bb().b
a1===$&&A.f()
a1=a1.ax
a1===$&&A.f()
u=y.N
a2=C
x=3
return A.b(a1.qY("jurisprudencia-prontas-scrape",A.a4(["pesquisa_id",a3.a,"force",a4],u,y.K)).aJ(0,B.lZ),$async$Xh)
case 3:t=a2.aVJ(a6.a)
a1=A.a([],y.C)
s=y.g.a(t.h(0,"acordaos"))
s=J.aj(s==null?B.dy:s)
r=y.f
q=y.z
while(s.q()){p=s.gC(s)
if(r.b(p)){o=J.cY(p,u,q)
n=o.h(0,"id")
n=n==null?null:B.b.u(J.a7(n))
if(n==null)n=""
m=o.h(0,"ordem")
if(typeof m=="number")m=B.l.a9(m)
else{m=m==null?null:B.b.u(J.a7(m))
m=A.bg(m==null?"":m,null)
if(m==null)m=0}l=o.h(0,"titulo")
l=l==null?null:B.b.u(J.a7(l))
if(l==null)l=""
k=o.h(0,"orgao")
k=k==null?null:B.b.u(J.a7(k))
if(k==null)k=""
j=o.h(0,"relator")
j=j==null?null:B.b.u(J.a7(j))
if(j==null)j=""
i=o.h(0,"data_julgamento")
i=i==null?null:B.b.u(J.a7(i))
if(i==null)i=""
h=o.h(0,"data_publicacao")
h=h==null?null:B.b.u(J.a7(h))
if(h==null)h=""
g=o.h(0,"ementa")
g=g==null?null:B.b.u(J.a7(g))
if(g==null)g=""
f=o.h(0,"url_inteiro_teor")
f=f==null?null:B.b.u(J.a7(f))
if(f==null)f=""
e=o.h(0,"observacao")
e=e==null?null:B.b.u(J.a7(e))
if(e==null)e=""
d=o.h(0,"url_pdf")
d=d==null?null:B.b.u(J.a7(d))
if(d==null)d=""
a0=o.h(0,"ementa_refinada")
a0=a0==null?null:B.b.u(J.a7(a0))
if(a0==null)a0=""
o=o.h(0,"observacao_refinada")
o=o==null?null:B.b.u(J.a7(o))
a1.push(new C.FM(n,m,l,k,j,i,h,g,f,e,d,a0,o==null?"":o))}}v=a1
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$Xh,w)},
A(d){var x,w,v=this,u=null,t=A.af(d,B.Z,y.w).w.a.a>=1024?56:16,s=v.d,r=v.a.c,q=s==null,p=q?u:s.e
if(p==null)p=""
if(q)x=""
else{x=s.c
w=s.d
x=(x+(w.length!==0?" \xb7 "+w:"")).toUpperCase()}q=q?u:new C.d3a(v)
return A.bP(u,B.R,A.bv(!0,u,A.a([C.dV0(u,d,"Pesquisa Pronta",B.dw,q,v.r,x,p,r.toUpperCase()),new A.B(new A.O(t,24,t,0),A.aZ(new A.bd(Aw.UV,v.bvg(s),u),u,u,u),u)],y.p),u,u,D.L2,u,u,B.C,!1),u,u,u)},
bvg(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null
if(m.e)return D.daX
if(d==null){x=A.p(16)
return A.q(l,D.aWu,B.h,l,l,new A.u(l,l,A.ab(D.x8,1),x,l,l,B.k),l,l,l,l,B.cj,l,l,l)}w=m.f
x=d.c
v=d.d
u=y.p
v=A.a([D.bp0,B.aQ,A.Z(A.d(x+(v.length!==0?" \xb7 "+v:""),l,l,l,l,l,X.hZ,l,l,l),1)],u)
x=w!=null
if(x){t=J.R(w)
s=t.gD(w)
t=t.gD(w)===1?"":"S"
v.push(A.d(""+s+" AC\xd3RD\xc3O"+t,l,l,l,l,l,D.S2,l,l,l))}v=A.a([A.K(v,B.j,l,B.d,B.e,0,l,l),B.ag],u)
if(x)x=m.r&&J.bD(w)
else x=!0
if(x)v.push(new A.B(T.qn,A.K(A.a([D.Ro,B.ai,A.d("Buscando ac\xf3rd\xe3os no "+m.a.c.toUpperCase()+"\u2026",l,l,l,l,l,Y.lt,l,l,l)],u),B.j,l,B.ak,B.e,0,l,l),l))
else if(m.w!=null){x=B.cx.j(0.1)
t=A.p(16)
s=A.ab(B.cx.j(0.4),1)
r=m.w
r.toString
v.push(A.q(l,A.w(A.a([D.ege,B.af,A.d(r,l,l,l,l,l,B.bt,l,l,l),B.y,m.av2("Tentar novamente",I.hk,new C.d36(m))],u),B.n,l,B.d,B.e,0,B.i),B.h,l,l,new A.u(x,l,s,t,l,l,B.k),l,l,l,l,B.ae,l,l,l))}else{x=J.R(w)
if(x.gae(w)){x=A.p(16)
t=A.ab(D.x8,1)
v.push(A.q(l,A.w(A.a([D.e4h,B.al,D.eiy,B.ag,m.av2("Abrir no "+m.a.c.toUpperCase(),H.hj,new C.d37(d))],u),B.j,l,B.d,B.e,0,B.i),B.h,l,l,new A.u(l,l,t,x,l,l,B.k),l,l,l,l,B.cj,l,l,l))}else{t=A.p(16)
s=A.ab(D.on,1)
r=A.a([],u)
for(q=0;q<x.gD(w);++q){p=A.a([A.d(x.h(w,q).c,l,1,B.v,l,l,Z.rW,l,l,l)],u)
if(x.h(w,q).e.length!==0||x.h(w,q).f.length!==0){o=A.a([],u)
if(x.h(w,q).e.length!==0){n=x.h(w,q)
o.push(new A.aV(B.G,B.d,B.J,B.j,l,B.i,l,0,A.a([A.al(B.iP,B.a0,l,l,l,11),B.bG,A.d(n.e,l,l,l,l,l,F.A8,l,l,l)],u),l))}if(x.h(w,q).f.length!==0){n=x.h(w,q)
o.push(new A.aV(B.G,B.d,B.J,B.j,l,B.i,l,0,A.a([A.al(A_.yd,B.a0,l,l,l,11),B.bG,A.d(n.f,l,l,l,l,l,F.A8,l,l,l)],u),l))}B.c.v(p,A.a([B.af,new A.pn(B.aA,10,0,B.aM,o,l)],u))}p=A.a([A.cx(l,new A.B(B.ig,new A.aV(B.G,B.d,B.e,B.n,l,B.i,l,0,A.a([new A.aN(1,B.P,A.w(p,B.n,l,B.d,B.e,0,B.i),l),F.Dv],u),l),l),B.E,!1,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new C.d38(m,w,q),l,l,l,l,l,l,l,l,l,l,!1,B.aF)],u)
if(q<x.gD(w)-1)p.push(E.ow)
B.c.v(r,p)}x=A.q(l,A.w(r,B.j,l,B.d,B.e,0,B.i),B.h,l,l,new A.u(B.w,l,s,t,l,l,B.k),l,l,l,l,l,l,l,l)
t=A.p(16)
s=A.ab(D.on,1)
B.c.v(v,A.a([x,B.y,A.cx(l,A.q(B.x,A.K(A.a([D.bpV,B.Q,new A.bQ(1,B.am,A.d("VER TUDO NO PORTAL OFICIAL DO "+m.a.c.toUpperCase(),l,1,B.v,l,l,A0.Sh,l,l,l),l)],u),B.j,l,B.d,B.J,0,l,l),B.h,l,l,new A.u(l,l,s,t,l,l,B.k),l,l,l,l,B.ih,l,l,l),B.E,!1,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new C.d39(d),l,l,l,l,l,l,l,l,l,l,!1,B.aF)],u))}}return A.w(v,B.n,l,B.d,B.e,0,B.i)},
av2(d,e,f){var x=null,w=A.p(999)
return A.cx(x,A.q(x,A.K(A.a([A.al(e,B.f,x,x,x,13),B.aQ,A.d(d.toUpperCase(),x,x,x,x,x,D.dYT,x,x,x)],y.p),B.j,x,B.d,B.J,0,x,x),B.h,x,x,new A.u(B.jn,x,x,w,x,x,B.k),x,x,x,x,B.qq,x,x,x),B.E,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,x,x,x,x,!1,B.aF)},
b5F(d){var x=this.c
x.toString
A.d6(B.R,null,new C.d30(this,d),null,x,!0,!0,!0,G.dp,null,!1,!1,y.H)}}
C.QJ.prototype={
M(){return new C.aef()},
c1c(d){return this.d.$1(d)}}
C.aef.prototype={
gAO(){var x=this.d
return x===$?this.d=this.a.c:x},
a0(){this.a6()
this.a1g()},
a1g(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$a1g=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.gAO().a.length===0||s.gAO().Q.length!==0){x=1
break}s.l(new C.bW8(s))
u=4
o=$.bb().b
o===$&&A.f()
o=o.ax
o===$&&A.f()
n=y.N
x=7
return A.b(o.qY("jurisprudencia-refinar",A.a4(["resultado_id",s.gAO().a],n,n)).aJ(0,B.lZ),$async$a1g)
case 7:r=e
q=C.aVJ(r.a)
if(s.c==null){x=1
break}o=s.gAO()
n=C.qP(J.x(q,"ementa_refinada"))
m=C.qP(J.x(q,"observacao_refinada"))
n=n.length!==0?n:o.Q
m=m.length!==0?m:o.as
p=new C.FM(o.a,o.b,o.c,o.d,o.e,o.f,o.r,o.w,o.x,o.y,o.z,n,m)
s.l(new C.bW9(s,p))
s.a.c1c(p)
u=2
x=6
break
case 4:u=3
k=t.pop()
if(s.c==null){x=1
break}s.l(new C.bWa(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$a1g,w)},
O_(d){return this.bh9(d)},
bh9(d){var x=0,w=A.l(y.H),v,u=this,t,s,r
var $async$O_=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:t=C.dZe(u.gAO())
s=A.a0(d)
r=new A.f_(new A.Y(d,new C.bW6(t),s.i("Y<1>")),new C.bW7(t),s.i("f_<1,c>")).a3(0,"\n\n---\n\n")
if(r.length===0){u.c.X(y.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d("Nada dispon\xedvel para copiar",null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))
x=1
break}s=u.c
s.toString
x=3
return A.b(C.anR(s,r),$async$O_)
case 3:case 1:return A.j(v,w)}})
return A.k($async$O_,w)},
b63(){var x,w,v,u,t,s,r=C.dZe(this.gAO()),q=y.N,p=y.v,o=A.I(q,p)
for(x=["ementa","tema","tese"],w=x.length,v=0;v<w;++v){u=x[v]
t=r.h(0,u)
o.m(0,u,(t==null?"":t).length!==0)}s=A.a4(["ementa",!1,"tema",!1,"tese",!1],q,p)
q=this.c
q.toString
A.d6(B.R,null,new C.bW5(this,o,s),null,q,!0,!0,!0,G.dp,null,!1,!1,y.H)},
A(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=p.gAO(),m=n.Q,l=m.length===0,k=!l
m=k?m:n.w
x=n.as
x=x.length!==0?x:n.y
w=A.af(d,B.Z,y.w).w
v=A.d(n.c,o,o,o,o,o,P.nM,o,o,o)
u=y.p
t=A.a([],u)
s=n.d
if(s.length!==0)t.push(p.afh(Ak.nk,s))
s=n.e
if(s.length!==0)t.push(p.afh(B.iP,s))
s=n.f
if(s.length!==0)t.push(p.afh(A_.yd,s))
v=A.w(A.a([v,B.N,A.cs(B.aA,t,B.aM,o,4,12)],u),B.n,o,B.d,B.e,0,B.i)
t=A.a([],u)
if(p.e&&l){l=B.ap.j(0.1)
s=A.p(16)
t.push(A.q(o,D.dDl,B.h,o,o,new A.u(l,o,A.ab(B.ap.j(0.35),1),s,o,o,B.k),o,o,o,B.eT,B.eJ,o,o,o))}if(p.f!=null){l=B.cx.j(0.1)
s=A.p(16)
r=A.ab(B.cx.j(0.4),1)
q=p.f
q.toString
t.push(A.q(o,A.d(q,o,o,o,o,o,D.dXw,o,o,o),B.h,o,o,new A.u(l,o,r,s,o,o,B.k),o,o,o,B.eT,AE.iM,o,o,o))}if(m.length!==0)t.push(p.auF("Ementa",m,k?"Refinado por IA":o))
if(x.length!==0)B.c.v(t,A.a([B.ag,p.bbd("Observa\xe7\xe3o",x)],u))
l=A.Z(A.bv(!0,o,t,o,o,D.b2W,o,o,B.C,!1),1)
k=n.x
t=A.Z(p.aaU("Inteiro teor",B.bX,B.jn,B.f,k.length===0?o:new C.bWb(n)),1)
s=n.z
return new A.ac(o,w.a.b*0.85,A.w(A.a([new A.B(Aj.Lv,v,o),E.ow,l,A.q(o,A.K(A.a([t,B.Q,A.Z(p.aaU("Baixar PDF",Am.MV,B.cx,B.f,(s.length!==0?s:k).length===0?o:new C.bWc(n)),1),B.Q,A.Z(p.aaU("Copiar",L.kZ,B.an,B.B,p.gb62()),1)],u),B.j,o,B.d,B.e,0,o,o),B.h,o,o,D.V5,o,o,o,o,Al.ne,o,o,o)],u),B.j,o,B.d,B.e,0,B.i),o)},
afh(d,e){var x=null
return A.K(A.a([A.al(d,B.a0,x,x,x,12),B.bG,A.d(e,x,x,x,x,x,B.dg,x,x,x)],y.p),B.j,x,B.d,B.J,0,x,x)},
auF(d,e,f){var x,w,v=null,u=A.p(16),t=A.ab(E.jl,1),s=y.p,r=A.a([A.d(d.toUpperCase(),v,v,v,v,v,D.S2,v,v,v),B.bB],s)
if(f!=null){x=B.ap.j(0.15)
w=A.p(999)
r.push(A.q(v,A.K(A.a([D.bsL,B.bG,A.d(f.toUpperCase(),v,v,v,v,v,D.dTh,v,v,v)],s),B.j,v,B.d,B.J,0,v,v),B.h,v,v,new A.u(x,v,v,w,v,v,B.k),v,v,v,v,M.hi,v,v,v))}return A.q(v,A.w(A.a([A.K(r,B.j,v,B.d,B.e,0,v,v),B.N,C.eC1(e)],s),B.n,v,B.d,B.e,0,B.i),B.h,v,v,new A.u(B.w,v,t,u,v,v,B.k),v,v,v,v,B.ae,v,v,v)},
bbd(d,e){return this.auF(d,e,null)},
aaU(d,e,f,g,h){var x=null,w=h==null,v=w?D.XJ:f,u=A.p(16),t=A.al(e,w?B.a0:g,x,x,x,16)
return A.cx(x,A.q(x,A.w(A.a([t,B.af,A.d(d.toUpperCase(),x,x,x,x,x,A.ad(x,x,w?B.a0:g,x,x,x,x,x,x,x,x,10,x,x,B.I,x,x,!0,x,0.8,x,x,x,x,x,x),x,x,x)],y.p),B.j,x,B.d,B.J,0,B.i),B.h,x,x,new A.u(v,x,x,u,x,x,B.k),x,x,x,x,B.kM,x,x,x),B.E,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,h,x,x,x,x,x,x,x,x,x,x,!1,B.aF)}}
C.PW.prototype={
M(){return new C.aRV()}}
C.aRV.prototype={
a0(){this.a6()
this.n4()},
n4(){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q,p,o,n
var $async$n4=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
t.a.toString
r=$.bb().b
r===$&&A.f()
n=J
x=6
return A.b(C.Fi(r.a1("jurisprudencia_teses_edicoes").aI(0,"id, tribunal, edicao, titulo, ramo, data_publicacao, total_teses").ac("tribunal",t.a.c.toUpperCase()).cf(0,"edicao",!1)),$async$n4)
case 6:r=n.bC(e,C.exa(),y.y)
r=A.G(r,r.$ti.i("as.E"))
q=r
s=q
if(t.c!=null)t.l(new C.ddF(t,s))
v=1
x=5
break
case 3:v=2
o=u.pop()
if(t.c!=null)t.l(new C.ddG(t))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$n4,w)},
A(d){var x,w,v,u,t,s,r,q=this,p=null,o=y.w,n=A.af(d,B.Z,o).w.a.a>=1024,m=n?56:16,l=B.b.u(q.e),k=q.d
if(k==null)k=D.cr_
l=J.cm(k,new C.ddJ(l.toLowerCase()))
x=A.G(l,l.$ti.i("M.E"))
l=q.a.c.toUpperCase()==="STJ"?D.a4p:D.a7r
o=A.af(d,B.bz,o).w
k=y.p
w=A.K(A.a([A.cx(p,A.q(p,A7.im,B.h,p,p,new A.u(B.B.j(0.4),p,A.ab(B.f.j(0.25),1),p,p,p,B.ad),p,48,p,p,p,p,p,48),B.E,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,new C.ddK(d),p,p,p,p,p,p,p,p,p,p,!1,B.aF),A.Z(A.w(A.a([A.d("JURISPRUD\xcaNCIA",p,p,p,p,p,A.ad(p,p,B.f.j(0.7),p,p,p,p,p,p,p,p,10,p,p,p,p,p,!0,p,2.4,p,p,p,p,p,p),p,p,p),A.d("TESES DO "+q.a.c.toUpperCase(),p,p,p,p,p,D.aud,p,p,p)],k),B.j,p,B.d,B.e,0,B.i),1),An.mB],k),B.j,p,B.d,B.e,0,p,p)
v=B.f.j(0.15)
u=A.p(16)
t=A.ab(B.f.j(0.25),1)
s=q.a.c
v=A.q(p,A.al(s.toUpperCase()==="STJ"?B.c7:B.er,B.f,p,p,p,32),B.h,p,p,new A.u(v,p,t,u,p,p,B.k),p,64,p,p,p,p,p,64)
u=s.toUpperCase()==="STJ"?"Superior Tribunal de Justi\xe7a, teses consolidadas por edi\xe7\xe3o":"Supremo Tribunal Federal, teses consolidadas por edi\xe7\xe3o"
u=A.d(u,p,p,p,p,p,A.ad(p,p,B.f.j(0.85),p,p,p,p,p,p,p,p,14,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),B.K,p,p)
t=B.f.j(0.95)
s=A.p(999)
l=A.q(p,A.w(A.a([new A.B(new A.O(16,o.r.b+12,16,8),w,p),new A.B(D.a_h,A.w(A.a([v,B.L,D.e9N,B.af,u,B.aG,new A.bd(A5.to,A.q(p,A.K(A.a([A.al(B.dl,B.B.j(0.6),p,p,p,18),A.Z(A.cU(p,B.u,!1,p,!0,B.r,p,A.cX(),p,p,p,p,p,p,2,A.ef(p,B.mL,p,D.Zk,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,A.ad(p,p,B.B.j(0.5),p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),"Buscar edi\xe7\xe3o ou ramo do direito",p,p,p,p,p,p,p,p,p,p,!0,!0,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),B.E,!0,p,p,!0,p,!1,p,B.aL,p,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,new C.ddL(q),p,p,p,!1,p,p,!1,p,!0,p,B.aq,p,p,p,p,p,p,p,p,p,p,p,D.dP_,!0,B.ah,p,B.aU,p,p,p,p),1)],k),B.j,p,B.d,B.e,0,p,p),B.h,p,p,new A.u(t,p,p,s,p,p,B.k),p,p,p,p,B.cn,p,p,p),p)],k),B.j,p,B.d,B.e,0,B.i),p)],k),B.j,p,B.d,B.e,0,B.i),B.h,p,p,new A.u(p,p,p,D.aEL,p,new A.b1(B.aX,B.ba,B.T,l,B.dx,p),B.k),p,p,p,p,p,p,p,p)
if(q.d==null)o=D.dap
else if(x.length===0)o=D.db6
else if(n){o=A.a([],k)
for(w=x.length,r=0;r<x.length;x.length===w||(0,A.J)(x),++r)o.push(q.avP(x[r]))
o=A6.pT(4.6,o,2,14,p,p,14,B.cX,!0)}else{o=A.a([],k)
for(w=x.length,r=0;r<x.length;x.length===w||(0,A.J)(x),++r)B.c.v(o,A.a([q.avP(x[r]),B.y],k))
o=A.w(o,B.j,p,B.d,B.e,0,B.i)}return A.bP(p,B.R,A.bv(!0,p,A.a([l,new A.B(new A.O(m,24,m,0),A.aZ(new A.bd(Ag.AV,o,p),p,p,p),p)],k),p,p,D.L2,p,p,B.C,!1),p,p,p)},
avP(d){var x,w,v=null,u=A.p(16),t=A.ab(E.jl,1),s=this.a.c.toUpperCase()==="STJ"?D.a4p:D.a7r,r=B.B.j(0.6),q=A.p(4),p=y.p
s=A.q(v,new A.aO(B.U,v,B.a1,B.r,A.a([D.aOz,A.bj(6,A.q(v,A.d("n. "+d.c,v,v,v,v,v,D.dZX,v,v,v),B.h,v,v,new A.u(r,v,v,q,v,v,B.k),v,v,v,v,B.qw,v,v,v),v,v,6,v,v,v)],p),v),B.h,v,v,new A.u(v,v,v,Aq.tj,v,new A.b1(B.aX,B.ba,B.T,s,v,v),B.k),v,86,v,v,v,v,v,82)
q=A.d(d.d,v,2,B.v,v,v,D.dVv,v,v,v)
r=d.e
r=r.length!==0?r+" \xb7 ":""
x=d.r
w=x===1?"":"s"
return A.cx(v,A.q(v,A.K(A.a([s,A.Z(new A.B(Ar.Lb,A.w(A.a([q,B.af,A.d(r+x+" tese"+w,v,1,B.v,v,v,B.bt,v,v,v)],p),B.n,v,B.ak,B.e,0,B.i),v),1),A.q(v,D.bul,B.h,v,v,new A.u(B.w,v,A.ab(D.on,1),v,v,v,B.ad),v,36,v,Aa.xQ,v,v,v,36)],p),B.j,v,B.d,B.e,0,v,v),B.h,v,v,new A.u(B.w,v,t,u,v,v,B.k),v,v,v,v,v,v,v,v),B.E,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,new C.ddH(this,d),v,v,v,v,v,v,v,v,v,v,!1,B.aF)},
b68(d){var x=this.c
x.toString
A.d6(B.R,null,new C.ddE(this,d),null,x,!0,!0,!0,G.dp,null,!1,!1,y.H)}}
C.R4.prototype={
M(){return new C.aIA()}}
C.aIA.prototype={
a0(){this.a6()
this.n4()},
n4(){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q,p,o,n
var $async$n4=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
t.a.toString
r=$.bb().b
r===$&&A.f()
n=J
x=6
return A.b(C.Fi(r.a1("jurisprudencia_teses_itens").aI(0,"id, edicao_id, edicao, numero, tese, julgados").ac("tribunal",t.a.c).ac("edicao",t.a.d.c).cf(0,"numero",!0)),$async$n4)
case 6:r=n.bC(e,C.exb(),y.W)
r=A.G(r,r.$ti.i("as.E"))
q=r
s=q
if(t.c!=null)t.l(new C.c58(t,s))
v=1
x=5
break
case 3:v=2
o=u.pop()
if(t.c!=null)t.l(new C.c59(t))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$n4,w)},
A(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.a.d,n=B.b.u(q.e),m=q.d
if(m==null)m=D.cr0
n=J.cm(m,new C.c5b(n.toLowerCase()))
x=A.G(n,n.$ti.i("M.E"))
n=A.af(d,B.Z,y.w).w
m=A.aW(p,p,p,p,R.eM,p,p,new C.c5c(d),p,p,p,"Fechar",p)
w=o.e
w=w.length!==0?" \xb7 "+w.toUpperCase():""
v=y.p
w=A.Z(A.w(A.a([A.d("EDI\xc7\xc3O N. "+o.c+w,p,1,B.v,p,p,D.e_f,p,p,p),A.d(o.d,p,1,B.v,p,p,P.nM,p,p,p)],v),B.n,p,B.d,B.e,0,B.i),1)
u=q.a.e.j(0.15)
t=A.p(999)
s=A.ab(q.a.e.j(0.4),1)
t=A.K(A.a([m,w,A.q(p,A.d(""+o.r+" teses",p,p,p,p,p,A.ad(p,p,q.a.e,p,p,p,p,p,p,p,p,11,p,p,B.I,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),B.h,p,p,new A.u(u,p,s,t,p,p,B.k),p,p,p,p,B.eV,p,p,p)],v),B.j,p,B.d,B.e,0,p,p)
s=A.ad(p,p,B.f.j(0.45),p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p)
s=A.w(A.a([t,B.y,A.cU(p,B.u,!1,p,!0,B.r,p,A.cX(),p,p,p,p,p,p,2,A.ef(p,new A.cd(4,A.p(999),D.AP),p,B.kM,p,p,p,p,!0,new A.cd(4,A.p(999),D.AP),p,p,p,p,p,B.w,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,s,"Buscar nesta edi\xe7\xe3o\u2026",p,p,p,p,p,p,p,p,p,p,!0,!0,!1,p,D.a2_,p,p,p,p,p,p,p,p,p,p,p,p,p),B.E,!0,p,p,!0,p,!1,p,B.aL,p,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,new C.c5d(q),p,p,p,!1,p,p,!1,p,!0,p,B.aq,p,p,p,p,p,p,p,p,p,p,p,B.ks,!0,B.ah,p,B.aU,p,p,p,p)],v),B.j,p,B.d,B.e,0,B.i)
if(q.d==null)m=D.W8
else if(x.length===0)m=D.aNT
else{m=A.a([],v)
for(w=x.length,r=0;r<x.length;x.length===w||(0,A.J)(x),++r)B.c.v(m,A.a([new C.adD(x[r],q.a.e,p),B.N],v))
m=A.bv(!0,p,m,p,p,D.b18,p,p,B.C,!1)}return new A.ac(p,n.a.b*0.92,A.w(A.a([new A.B(At.ZG,s,p),E.ow,A.Z(m,1)],v),B.j,p,B.d,B.e,0,B.i),p)}}
C.adD.prototype={
M(){return new C.aFe()}}
C.aFe.prototype={
A(d){var x,w,v,u,t=this,s=null,r=t.a,q=r.c,p=A.p(12),o=A.ab(E.jl,1)
r=A.d(B.b.aR(B.m.n(q.c),2,"0"),s,s,s,s,s,A.ad(s,s,r.d,s,s,s,s,s,s,s,s,11,s,s,B.I,s,s,!0,s,s,s,s,s,s,s,s),s,s,s)
x=A.Z(A.d(q.d,s,s,s,s,s,D.dOX,s,s,s),1)
w=t.e
v=w?A4.du:L.kZ
u=y.p
v=A.a([A.K(A.a([new A.B(As.iK,r,s),B.ai,x,B.aQ,A.cx(s,A.q(s,A.al(v,w?B.ap:B.f,s,s,s,14),B.h,s,s,D.aHH,s,32,s,s,s,s,s,32),B.E,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new C.bTN(t,q),s,s,s,s,s,s,s,s,s,s,!1,B.aF)],u),B.n,s,B.d,B.e,0,s,s)],u)
r=q.e
if(r.length!==0){x=t.d?"Ocultar julgados":"Ver julgados"
x=A.a([B.N,A.cx(s,A.d(x.toUpperCase(),s,s,s,s,s,D.dRQ,s,s,s),B.E,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new C.bTO(t),s,s,s,s,s,s,s,s,s,s,!1,B.aF)],u)
if(t.d)B.c.v(x,A.a([B.N,E.ow,B.N,A.d(r,s,s,s,s,s,Af.auY,s,s,s)],u))
B.c.v(v,x)}return A.q(s,A.w(v,B.n,s,B.d,B.e,0,B.i),B.h,s,s,new A.u(B.w,s,o,p,s,s,B.k),s,s,s,s,B.b5,s,s,s)}}
var z=a.updateTypes(["A(vd)","a9<~>()","L<tZ>()","A(H3)","t(t,vd)","c(vd)","c(H3)","QL(E)","A(tZ)","PG(E)","QJ(E)","~(FM)","~()","A(Ep)","R4(E)","A(Eq)","tZ(U<c,@>)","Ep(U<c,@>)","Eq(U<c,@>)"])
C.bgs.prototype={
$1(d){return d.length!==0},
$S:1}
C.dvR.prototype={
$1(d){return d.length!==0},
$S:1}
C.dvS.prototype={
$1(d){var x=A.W("^[A-Z0-9]{2,6}$",!0,!1,!1,!1)
return x.b.test(d)},
$S:1}
C.dvT.prototype={
$1(d){return A.h1(d.toLowerCase(),A.W("(^|\\s|-)([a-z\xe0-\xff])",!0,!1,!1,!1),new C.dvU(),null)},
$S:7}
C.dvU.prototype={
$1(d){return A.n(d.dE(1))+d.dE(2).toUpperCase()},
$S:14}
C.dpg.prototype={
$0(){return A.a([],y.B)},
$S:z+2}
C.dxS.prototype={
$1(d){var x=d.dE(1)
x.toString
return x},
$S:14}
C.dwq.prototype={
$1(d){var x=A.aa(d,"\\","\\\\")
x=A.aa(x,"(","\\(")
return A.aa(x,")","\\)")},
$S:7}
C.dwr.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=A.a([],y.s)
for(x=d.split("\n"),w=x.length,v=0;v<x.length;x.length===w||(0,A.J)(x),++v){for(u=B.b.e_(x[v],A.W("\\s+",!0,!1,!1,!1)),t=u.length,s="",r=0;r<u.length;u.length===t||(0,A.J)(u),++r){q=u[r]
if(q.length===0)continue
if(s.length===0)s=q
else{p=s+" "+q
if(p.length<=e)s=p
else{o.push(s)
s=q}}}o.push(s)}return o},
$S:500}
C.cQH.prototype={
$0(){var x=this.a
if(this.b)x.r=!0
else x.f=!0
x.e=null},
$S:0}
C.cQI.prototype={
$0(){var x,w=this.a,v=this.b
w.d=v
x=A.cz(v.e,y.N)
w.y=x
w.r=w.f=!1},
$S:0}
C.cQJ.prototype={
$0(){var x=this.a
x.e=this.b
x.r=x.f=!1},
$S:0}
C.cR3.prototype={
$1(d){var x=this.a
if(x.blQ(d))x=x.w!=="favoritos"||x.y.k(0,d.a)
else x=!1
return x},
$S:z+3}
C.cR4.prototype={
$1(d){return d.d.length!==0},
$S:z+0}
C.cQD.prototype={
$0(){return this.a.y.H(0,this.b.a)},
$S:0}
C.cQE.prototype={
$0(){return this.a.y.E(0,this.b.a)},
$S:0}
C.cQF.prototype={
$0(){var x=this.a.c
x.toString
return A.hi(x)},
$S:0}
C.cQG.prototype={
$0(){return this.a.H2(!0)},
$S:0}
C.cQV.prototype={
$1(d){var x=this.a
return x.l(new C.cQU(x,d))},
$S:2}
C.cQU.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.cQW.prototype={
$1(d){return d.c===this.a},
$S:z+0}
C.cQX.prototype={
$2(d,e){return d+e.d.length},
$S:z+4}
C.cQY.prototype={
$1(d){return d.c===this.a},
$S:z+0}
C.cQZ.prototype={
$1(d){return d.c},
$S:z+5}
C.cR_.prototype={
$2(d,e){var x=new C.cR0()
return J.wt(x.$1(d),x.$1(e))},
$S:81}
C.cR0.prototype={
$1(d){var x
if(d==="STF")x=0
else x=d==="STJ"?1:2
return x},
$S:110}
C.cR2.prototype={
$0(){var x=this.a
return x.l(new C.cR1(x,this.b))},
$S:0}
C.cR1.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.cQK.prototype={
$1(d){return B.b.u(d.b)},
$S:z+6}
C.cQL.prototype={
$1(d){return d.length!==0},
$S:1}
C.cQM.prototype={
$0(){return this.a.b5T(this.b)},
$S:0}
C.cQO.prototype={
$0(){return C.KJ(this.a)},
$S:0}
C.cQN.prototype={
$0(){return this.a.H2(!0)},
$S:0}
C.cQB.prototype={
$1(d){return new A.jV(new C.cQA(this.a,this.b),null)},
$S:84}
C.cQA.prototype={
$2(d,e){var x,w=null,v=A.af(d,B.Z,y.w).w,u=this.b,t=C.dFs(u.c),s=A.p(6),r=u.d,q=r.length,p=q===1?"item":"itens",o=y.p
s=A.K(A.a([A.Z(A.w(A.a([A.K(A.a([t,B.aQ,A.q(w,A.d(""+q+" "+p,w,w,w,w,w,A8.Af,w,w,w),B.h,w,w,new A.u(B.w,w,w,s,w,w,B.k),w,w,w,w,M.hi,w,w,w)],o),B.j,w,B.d,B.e,0,w,w),B.Y,A.d(u.b,w,w,w,w,w,D.atY,w,w,w)],o),B.n,w,B.d,B.e,0,B.i),1),A.aW(w,w,w,w,R.eM,w,w,new C.cQy(d),w,w,w,"Fechar",w)],o),B.n,w,B.d,B.e,0,w,w)
p=A.a([],o)
for(t=r.length,q=this.a,x=0;x<r.length;r.length===t||(0,A.J)(r),++x)B.c.v(p,A.a([q.bel(u,r[x],new C.cQz(e)),B.y],o))
return new A.ac(w,v.a.b*0.9,A.w(A.a([new A.B(D.a_1,s,w),E.ow,A.Z(A.bv(!0,w,p,w,w,D.b1R,w,w,B.C,!1),1)],o),B.j,w,B.d,B.e,0,B.i),w)},
$S:575}
C.cQy.prototype={
$0(){A.ai(this.a,!1).aG(null)
return null},
$S:0}
C.cQz.prototype={
$0(){return this.a.$1(new C.cQx())},
$S:0}
C.cQx.prototype={
$0(){},
$S:0}
C.cQQ.prototype={
$0(){var x=0,w=A.l(y.H),v=this
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:x=2
return A.b(v.a.MB(v.b,v.c),$async$$0)
case 2:v.d.$0()
return A.j(null,w)}})
return A.k($async$$0,w)},
$S:4}
C.cQR.prototype={
$0(){return this.a.aCb(this.b,this.c,"tese")},
$S:0}
C.cQS.prototype={
$0(){return this.a.aCb(this.b,this.c,"ementa")},
$S:0}
C.cQT.prototype={
$0(){var x,w,v,u=this.b,t=A.a([u.b,u.x,u.c,u.gvO()],y.s)
if(u.grb().length!==0)t.push("TESE:\n"+u.grb())
x=u.r
w=x.length!==0
if((w?x:u.d).length!==0)t.push("EMENTA:\n"+(w?x:u.d))
v=new A.Y(t,new C.cQP(),y.U).a3(0,"\n\n")
u=this.a.c
u.toString
C.anR(u,v)},
$S:0}
C.cQP.prototype={
$1(d){return d.length!==0},
$S:1}
C.cQC.prototype={
$1(d){var x=this,w=x.a,v=C.dY8(w.guZ())
w=w.a.d
w=A.km(w,0,w.length,B.aR,!1)
return new C.QL(x.b,x.c,x.d,v,B.b.u(A.aa(w,"Art.","")),null)},
$S:z+7}
C.bWR.prototype={
$1(d){var x=A.W("\\s+",!0,!1,!1,!1)
return B.b.u(A.aa(d,x," ")).toLowerCase()},
$S:7}
C.bWO.prototype={
$0(){var x=this.a
x.e=!0
x.d=null},
$S:0}
C.bWP.prototype={
$0(){var x="explicacao",w=this.a,v=this.b
w.d=C.qP(v.h(0,x)).length===0?"Sem explica\xe7\xe3o dispon\xedvel.":C.qP(v.h(0,x))
w.e=!1},
$S:0}
C.bWQ.prototype={
$0(){return this.a.e=!1},
$S:0}
C.bWT.prototype={
$0(){A.ai(this.a,!1).aG(null)
return null},
$S:0}
C.bWU.prototype={
$0(){return C.KJ(this.a.z)},
$S:0}
C.bWV.prototype={
$0(){var x=this.b,w=A.a([x.b,x.x,x.c,x.gvO()],y.s),v=this.a
if(v.gPR())w.push("TESE:\n"+x.grb())
if(v.gPQ()){v=x.r
w.push("EMENTA:\n"+(v.length!==0?v:x.d))}C.anR(this.c,new A.Y(w,new C.bWS(),y.U).a3(0,"\n\n"))},
$S:0}
C.bWS.prototype={
$1(d){return d.length!==0},
$S:1}
C.dnf.prototype={
$0(){return A.hi(this.a)},
$S:0}
C.d3b.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.d3c.prototype={
$0(){return this.a.d=A.a([],y.B)},
$S:0}
C.d3i.prototype={
$1(d){var x=this.a
return x.length===0||B.b.k(d.e.toLowerCase(),x)||B.b.k(d.c.toLowerCase(),x)||B.b.k(d.d.toLowerCase(),x)},
$S:z+8}
C.d3j.prototype={
$1(d){var x=this.a
return x.l(new C.d3h(x,d))},
$S:2}
C.d3h.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.d3f.prototype={
$0(){var x=this.a
return x.l(new C.d3e(x,this.b))},
$S:0}
C.d3e.prototype={
$0(){var x=this.a.f,w=this.b
if(x.k(0,w))x.H(0,w)
else x.E(0,w)},
$S:0}
C.d3g.prototype={
$0(){var x=this.a,w=x.c
w.toString
x=A.bs(new C.d3d(x,this.b,this.c),null,y.z)
return A.ai(w,!1).aq(x)},
$S:0}
C.d3d.prototype={
$1(d){var x=this.a,w=x.a.c,v=this.b,u=this.c,t=J.R(v),s=t.h(v,u)
u=t.h(v,u)
x.a.toString
return new C.PG(w.toUpperCase(),s.f,u,null,null,null)},
$S:z+9}
C.d34.prototype={
$0(){var x=this.b
x.d=this.a.a
x.e=!1},
$S:0}
C.d35.prototype={
$0(){return this.a.e=!1},
$S:0}
C.d31.prototype={
$0(){var x=this.a
x.r=!0
x.w=null},
$S:0}
C.d32.prototype={
$0(){var x=this.a
x.f=this.b
x.r=!1},
$S:0}
C.d33.prototype={
$0(){var x=this.a
x.w="Falha ao carregar ac\xf3rd\xe3os"
x.f=A.a([],y.C)
x.r=!1},
$S:0}
C.d3a.prototype={
$0(){return this.a.AZ(!0)},
$S:0}
C.d36.prototype={
$0(){return this.a.AZ(!0)},
$S:0}
C.d37.prototype={
$0(){return C.KJ(this.a.r)},
$S:0}
C.d38.prototype={
$0(){return this.a.b5F(J.x(this.b,this.c))},
$S:0}
C.d39.prototype={
$0(){return C.KJ(this.a.r)},
$S:0}
C.d30.prototype={
$1(d){return new C.QJ(this.b,new C.d3_(this.a),null)},
$S:z+10}
C.d3_.prototype={
$1(d){var x=this.a
x.l(new C.d2Z(x,d))},
$S:z+11}
C.d2Z.prototype={
$0(){var x,w,v,u=this.a,t=A.a([],y.C),s=u.f
s=J.aj(s==null?D.cr2:s)
x=this.b
w=x.a
while(s.q()){v=s.gC(s)
if(v.a===w)t.push(x)
else t.push(v)}u.f=t},
$S:0}
C.bW8.prototype={
$0(){return this.a.e=!0},
$S:0}
C.bW9.prototype={
$0(){var x=this.a
x.d=this.b
x.e=!1},
$S:0}
C.bWa.prototype={
$0(){var x=this.a
x.e=!1
x.f="Falha ao refinar"},
$S:0}
C.bW6.prototype={
$1(d){var x=this.a.h(0,d)
return(x==null?"":x).length!==0},
$S:1}
C.bW7.prototype={
$1(d){return A.n(D.cUs.h(0,d))+"\n\n"+A.n(this.a.h(0,d))},
$S:7}
C.bW5.prototype={
$1(d){return new A.jV(new C.bW4(this.a,this.b,this.c),null)},
$S:84}
C.bW4.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=y.p,i=A.a([],j)
for(x=this.b,w=A.N(x).i("bo<2>"),v=this.a,u=0;u<4;++u){t={}
s=D.chW[u]
t.a=null
r=t.a=s.a
q=r==="all"
if(q)p=new A.bo(x,w).aT(0,new C.bVV())
else{p=x.h(0,r)
p.toString}t=p?new C.bVW(t,v,d,x):k
p=new A.ao(16,16)
o=new A.ar(D.on,1,B.A,-1)
if(q)q=new A.bo(x,w).aT(0,new C.bVX())
else{q=x.h(0,r)
q.toString}q=q?B.f:B.a0.j(0.45)
i.push(A.cx(k,A.q(B.x,A.d(s.b,k,k,k,k,k,new A.o(!0,q,k,k,k,k,10.5,B.I,k,0.6,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),B.K,k,k),B.h,k,k,new A.u(B.w,k,new A.bi(o,o,o,o),new A.az(p,p,p,p),k,k,B.k),k,k,k,k,B.eK,k,k,k),B.E,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,t,k,k,k,k,k,k,k,k,k,k,!1,B.aF))}i=A.a([D.ayU,B.af,D.ayO,B.L,A6.pT(3.4,i,2,8,k,k,8,B.cX,!0),B.L,D.ayM,B.N],j)
for(w=["ementa","tema","tese"],t=w.length,s=this.c,u=0;u<t;++u){n=w[u]
q=x.h(0,n)
q.toString
q=q?new C.bVY(e,s,n):k
p=new A.ao(16,16)
o=new A.ar(D.on,1,B.A,-1)
m=s.h(0,n)
l=x.h(0,n)
l.toString
m=Ae.dA7(B.ap,k,k,l?new C.bVZ(e,s,n):k,k,!1,m,k)
l=x.h(0,n)
l.toString
l=l?B.f:B.a0.j(0.45)
m=A.a([m,A.d(n.toUpperCase(),k,k,k,k,k,new A.o(!0,l,k,k,k,k,11,B.I,k,0.8,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k)],j)
l=x.h(0,n)
l.toString
if(!l)B.c.v(m,A.a([B.bB,D.eh_],j))
B.c.v(i,A.a([A.cx(k,A.q(k,new A.aV(B.G,B.d,B.e,B.j,k,B.i,k,0,m,k),B.h,k,k,new A.u(B.w,k,new A.bi(o,o,o,o),new A.az(p,p,p,p),k,k,B.k),k,k,k,k,Ah.oB,k,k,k),B.E,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,q,k,k,k,k,k,k,k,k,k,k,!1,B.aF),B.al],j))}i.push(B.N)
w=A.N(s).i("bo<2>")
x=new A.bo(s,w).aT(0,new C.bW_())?new C.bW0(v,d,s,x):k
v=new A.bo(s,w).aT(0,new C.bW1())?B.jn:D.XJ
t=A.p(16)
q=A.al(A4.du,new A.bo(s,w).aT(0,new C.bW2())?B.f:B.a0,k,k,k,16)
i.push(A.cx(k,A.q(B.x,A.K(A.a([q,B.Q,A.d("COPIAR SELE\xc7\xc3O",k,k,k,k,k,A.ad(k,k,new A.bo(s,w).aT(0,new C.bW3())?B.f:B.a0,k,k,k,k,k,k,k,k,12,k,k,B.I,k,k,!0,k,0.8,k,k,k,k,k,k),k,k,k)],j),B.j,k,B.d,B.J,0,k,k),B.h,k,k,new A.u(v,k,k,t,k,k,B.k),k,48,k,k,k,k,k,k),B.E,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,x,k,k,k,k,k,k,k,k,k,k,!1,B.aF))
return new A.B(D.b31,A.w(i,B.j,k,B.d,B.J,0,B.i),k)},
$S:539}
C.bVV.prototype={
$1(d){return d},
$S:60}
C.bVW.prototype={
$0(){var x,w,v,u,t,s,r,q=this
A.ai(q.c,!1).aG(null)
x=q.a.a
w=y.s
if(x==="all"){x=A.a([],w)
for(w=["ementa","tema","tese"],v=w.length,u=q.d,t=0;t<v;++t){s=w[t]
r=u.h(0,s)
r.toString
if(r)x.push(s)}}else x=A.a([x],w)
q.b.O_(x)},
$S:0}
C.bVX.prototype={
$1(d){return d},
$S:60}
C.bVY.prototype={
$0(){return this.a.$1(new C.bVU(this.b,this.c))},
$S:0}
C.bVU.prototype={
$0(){var x=this.a,w=this.b,v=x.h(0,w)
v.toString
v=!v
x.m(0,w,v)
return v},
$S:0}
C.bVZ.prototype={
$1(d){return this.a.$1(new C.bVT(d,this.b,this.c))},
$S:475}
C.bVT.prototype={
$0(){var x=this.a===!0
this.b.m(0,this.c,x)
return x},
$S:0}
C.bW_.prototype={
$1(d){return d},
$S:60}
C.bW0.prototype={
$0(){var x,w,v,u,t,s,r,q,p=this
A.ai(p.b,!1).aG(null)
x=A.a([],y.s)
for(w=["ementa","tema","tese"],v=w.length,u=p.c,t=p.d,s=0;s<v;++s){r=w[s]
q=u.h(0,r)
q.toString
if(q){q=t.h(0,r)
q.toString}else q=!1
if(q)x.push(r)}p.a.O_(x)},
$S:0}
C.bW1.prototype={
$1(d){return d},
$S:60}
C.bW2.prototype={
$1(d){return d},
$S:60}
C.bW3.prototype={
$1(d){return d},
$S:60}
C.bWb.prototype={
$0(){return C.KJ(this.a.x)},
$S:0}
C.bWc.prototype={
$0(){var x=this.a,w=x.z
return C.KJ(w.length!==0?w:x.x)},
$S:0}
C.ddF.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.ddG.prototype={
$0(){return this.a.d=A.a([],y.t)},
$S:0}
C.ddJ.prototype={
$1(d){var x=this.a
return x.length===0||B.b.k(d.d.toLowerCase(),x)||B.b.k(d.e.toLowerCase(),x)||B.b.k(""+d.c,x)},
$S:z+13}
C.ddK.prototype={
$0(){return A.hi(this.a)},
$S:0}
C.ddL.prototype={
$1(d){var x=this.a
return x.l(new C.ddI(x,d))},
$S:2}
C.ddI.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.ddH.prototype={
$0(){return this.a.b68(this.b)},
$S:0}
C.ddE.prototype={
$1(d){var x=this.a.a.c,w=x.toUpperCase()==="STJ"?B.cm:B.ji
return new C.R4(x.toUpperCase(),this.b,w,null,null)},
$S:z+14}
C.c58.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.c59.prototype={
$0(){return this.a.d=A.a([],y.h)},
$S:0}
C.c5b.prototype={
$1(d){var x=this.a
return x.length===0||B.b.k(d.d.toLowerCase(),x)||B.b.k(d.e.toLowerCase(),x)},
$S:z+15}
C.c5c.prototype={
$0(){A.ai(this.a,!1).aG(null)
return null},
$S:0}
C.c5d.prototype={
$1(d){var x=this.a
return x.l(new C.c5a(x,d))},
$S:2}
C.c5a.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.bTN.prototype={
$0(){var x=0,w=A.l(y.H),v,u=this,t
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:t=u.b
x=3
return A.b(A.no(new A.m7(""+t.c+". "+t.d)),$async$$0)
case 3:t=u.a
if(t.c==null){x=1
break}t.l(new C.bTL(t))
A.fS(B.u5,new C.bTM(t),y.H)
case 1:return A.j(v,w)}})
return A.k($async$$0,w)},
$S:4}
C.bTL.prototype={
$0(){return this.a.e=!0},
$S:0}
C.bTM.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new C.bTJ(x))},
$S:11}
C.bTJ.prototype={
$0(){return this.a.e=!1},
$S:0}
C.bTO.prototype={
$0(){var x=this.a
return x.l(new C.bTK(x))},
$S:0}
C.bTK.prototype={
$0(){var x=this.a
return x.d=!x.d},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u
x(C,"ex9","ecA",16)
x(C,"exa","ehb",17)
x(C,"exb","ehc",18)
var v
w(v=C.aei.prototype,"gbl6","ZD",1)
w(v,"gbaX","XT",1)
w(C.aef.prototype,"gb62","b63",12)})();(function inheritance(){var x=a.inheritMany
x(A.P,[C.H3,C.vd,C.a6P,C.tZ,C.FM,C.Ep,C.Eq])
x(A.bV,[C.bgs,C.dvR,C.dvS,C.dvT,C.dvU,C.dxS,C.dwq,C.cR3,C.cR4,C.cQV,C.cQW,C.cQY,C.cQZ,C.cR0,C.cQK,C.cQL,C.cQB,C.cQP,C.cQC,C.bWR,C.bWS,C.d3i,C.d3j,C.d3d,C.d30,C.d3_,C.bW6,C.bW7,C.bW5,C.bVV,C.bVX,C.bVZ,C.bW_,C.bW1,C.bW2,C.bW3,C.ddJ,C.ddL,C.ddE,C.c5b,C.c5d])
x(A.cg,[C.dpg,C.cQH,C.cQI,C.cQJ,C.cQD,C.cQE,C.cQF,C.cQG,C.cQU,C.cR2,C.cR1,C.cQM,C.cQO,C.cQN,C.cQy,C.cQz,C.cQx,C.cQQ,C.cQR,C.cQS,C.cQT,C.bWO,C.bWP,C.bWQ,C.bWT,C.bWU,C.bWV,C.dnf,C.d3b,C.d3c,C.d3h,C.d3f,C.d3e,C.d3g,C.d34,C.d35,C.d31,C.d32,C.d33,C.d3a,C.d36,C.d37,C.d38,C.d39,C.d2Z,C.bW8,C.bW9,C.bWa,C.bVW,C.bVY,C.bVU,C.bVT,C.bW0,C.bWb,C.bWc,C.ddF,C.ddG,C.ddK,C.ddI,C.ddH,C.c58,C.c59,C.c5c,C.c5a,C.bTN,C.bTL,C.bTM,C.bTJ,C.bTO,C.bTK])
x(A.cG,[C.dwr,C.cQX,C.cR_,C.cQA,C.bW4])
x(A.X,[C.IY,C.QL,C.Jm,C.PG,C.QJ,C.PW,C.R4,C.adD])
x(A.a6,[C.aRq,C.aei,C.aRG,C.aRF,C.aef,C.aRV,C.aIA,C.aFe])})()
A.bH(b.typeUniverse,JSON.parse('{"QL":{"X":[],"m":[]},"PG":{"X":[],"m":[]},"QJ":{"X":[],"m":[]},"R4":{"X":[],"m":[]},"adD":{"X":[],"m":[]},"IY":{"X":[],"m":[]},"aRq":{"a6":["IY"]},"aei":{"a6":["QL"]},"Jm":{"X":[],"m":[]},"aRG":{"a6":["Jm"]},"aRF":{"a6":["PG"]},"aef":{"a6":["QJ"]},"PW":{"X":[],"m":[]},"aRV":{"a6":["PW"]},"aIA":{"a6":["R4"]},"aFe":{"a6":["adD"]}}'))
var y=(function rtii(){var x=A.H
return{C:x("r<FM>"),O:x("r<C>"),R:x("r<fH>"),a:x("r<vd>"),G:x("r<H3>"),E:x("r<L<+(c,t)>>"),Y:x("r<U<c,@>>"),B:x("r<tZ>"),D:x("r<+(c,L<tZ>)>"),L:x("r<+(c,c)>"),m:x("r<+(c,t)>"),s:x("r<c>"),t:x("r<Ep>"),h:x("r<Eq>"),n:x("r<bl>"),p:x("r<m>"),S:x("r<po>"),_:x("r<t>"),Z:x("a6P"),T:x("L<FM>"),I:x("L<U<c,@>>"),Q:x("L<tZ>"),j:x("L<@>"),f:x("U<@,@>"),w:x("d7"),K:x("P"),k:x("tZ"),F:x("qi"),N:x("c"),y:x("Ep"),W:x("Eq"),M:x("Y<vd>"),U:x("Y<c>"),q:x("f5"),v:x("A"),z:x("@"),r:x("t"),g:x("L<@>?"),X:x("P?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.S2=new A.o(!0,B.ap,null,null,null,null,10,B.I,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ebI=new A.D("OU SELECIONE O QUE QUISER",null,D.S2,null,null,null,null,null,null,null,null)
D.ayM=new A.c_(B.ac,null,null,D.ebI,null)
D.e5d=new A.D("Escolha uma op\xe7\xe3o r\xe1pida ou marque as partes que deseja copiar.",null,B.bt,null,null,null,null,null,null,null,null)
D.ayO=new A.c_(B.ac,null,null,D.e5d,null)
D.e9e=new A.D("Copiar ac\xf3rd\xe3o",null,P.nM,null,null,null,null,null,null,null,null)
D.ayU=new A.c_(B.ac,null,null,D.e9e,null)
D.aEL=new A.az(B.ay,B.ay,A1.Qj,A1.Qj)
D.on=new A.C(1,0.16470588235294117,0.16470588235294117,0.1803921568627451,B.p)
D.AP=new A.ar(D.on,1,B.A,-1)
D.aG7=new A.aB(120,1/0,0,1/0)
D.aQG=new A.C(1,0.054901960784313725,0.47843137254901963,0.3333333333333333,B.p)
D.aRx=new A.C(1,0.043137254901960784,0.3607843137254902,0.25098039215686274,B.p)
D.bYe=x([D.aQG,D.aRx,V.Xe],y.O)
D.bWg=new A.b1(B.aX,B.ba,B.T,D.bYe,B.dx,null)
D.aGJ=new A.u(null,null,null,B.e4,null,D.bWg,B.k)
D.UA=new A.ar(E.jl,1,B.A,-1)
D.aFu=new A.bi(D.UA,B.z,B.z,B.z)
D.V5=new A.u(null,null,D.aFu,null,null,null,B.k)
D.aFs=new A.bi(B.z,B.z,D.UA,B.z)
D.aHq=new A.u(B.R,null,D.aFs,null,null,null,B.k)
D.aHH=new A.u(B.w,null,null,null,null,null,B.ad)
D.Wf=new A.ht(2.2,null,null,null,null,B.ap,null,null,null,null)
D.W8=new A.cP(B.x,null,null,D.Wf,null)
D.ecT=new A.D("Nenhuma tese encontrada.",null,Q.rR,null,null,null,null,null,null,null,null)
D.aNT=new A.cP(B.x,null,null,D.ecT,null)
D.aOZ=new A.ht(2.4,null,null,null,null,B.ap,null,null,null,null)
D.dJW=new A.ac(22,22,D.aOZ,null)
D.ejj=new A.D("Consultando Corpus927\u2026",null,B.bK,null,null,null,null,null,null,null,null)
D.cmy=x([D.dJW,B.ai,D.ejj],y.p)
D.dDR=new A.aV(B.G,B.d,B.J,B.j,null,B.i,null,0,D.cmy,null)
D.aO6=new A.cP(B.x,null,null,D.dDR,null)
D.bsa=new A.a3(V.MR,32,B.f,null,null,null)
D.aOz=new A.cP(B.x,null,null,D.bsa,null)
D.x8=new A.C(1,0.2,0.2,0.2196078431372549,B.p)
D.XJ=new A.C(1,0.10196078431372549,0.10196078431372549,0.10980392156862745,B.p)
D.e6G=new A.D("Tema n\xe3o encontrado",null,O.A0,null,null,null,null,null,null,null,null)
D.e6O=new A.D("Talvez o link esteja quebrado ou a colet\xe2nea tenha sido reimportada.",null,K.f3,B.K,null,null,null,null,null,null,null)
D.cjd=x([D.e6G,B.al,D.e6O],y.p)
D.aWu=new A.e8(B.C,B.d,B.e,B.j,null,B.i,null,0,D.cjd,null)
D.aUz=new A.C(1,0.13333333333333333,0.13333333333333333,0.14901960784313725,B.p)
D.b_i=new A.hu(1,null,null,null,D.aUz,null)
D.L2=new A.O(0,0,0,96)
D.Zk=new A.O(10,14,10,14)
D.b18=new A.O(12,12,12,40)
D.b1R=new A.O(16,14,16,40)
D.a_1=new A.O(20,16,12,14)
D.b2W=new A.O(20,16,20,20)
D.b30=new A.O(20,20,20,24)
D.b31=new A.O(20,20,20,32)
D.a_h=new A.O(24,8,24,32)
D.b_h=new A.hu(null,null,null,null,E.jl,null)
D.a_H=new A.aN(1,B.P,D.b_h,null)
D.bnD=new A.a3(I.hk,14,null,null,null,null)
D.bow=new A.a3(B.fN,16,B.an,null,null,null)
D.bp0=new A.a3(B.c7,14,B.ap,null,null,null)
D.bp8=new A.a3(B.c7,20,B.ap,null,null,null)
D.bpV=new A.a3(H.hj,14,B.a0,null,null,null)
D.a2_=new A.a3(B.dl,18,B.a0,null,null,null)
D.br3=new A.a3(B.c7,16,B.ap,null,null,null)
D.brk=new A.a3(I.hk,null,B.f,null,null,null)
D.bsy=new A.a3(B.ca,14,B.a0,null,null,null)
D.bl7=new A.ag(61099,"MaterialIcons",!1)
D.bsL=new A.a3(D.bl7,10,S.bE,null,null,null)
D.btO=new A.a3(B.c7,20,B.an,null,null,null)
D.btW=new A.a3(I.hk,18,B.f,null,null,null)
D.bul=new A.a3(B.c0,18,B.f,null,null,null)
D.aPK=new A.C(1,0.1803921568627451,0.06274509803921569,0.396078431372549,B.p)
D.a4p=x([B.cm,B.JR,D.aPK],y.O)
D.a7r=x([B.ji,B.X7,B.Xo],y.O)
D.duH=new A.V("ementa","S\xd3 A EMENTA")
D.dqk=new A.V("tema","S\xd3 O TEMA")
D.drK=new A.V("tese","S\xd3 A TESE")
D.dv8=new A.V("all","OS TR\xcaS (EMENTA + TEMA + TESE)")
D.chW=x([D.duH,D.dqk,D.drK,D.dv8],y.L)
D.cr2=x([],y.C)
D.OB=x([],y.a)
D.cr1=x([],y.B)
D.cr_=x([],y.t)
D.cr0=x([],y.h)
D.cqQ=x([],y.m)
D.d4j={ementa:0,tema:1,tese:2}
D.cUs=new A.a_(D.d4j,["EMENTA","TEMA","TESE"],A.H("a_<c,c>"))
D.dap=new A.B(N.m1,D.W8,null)
D.daE=new A.B(B.b5,B.o8,null)
D.Ro=new A.ac(20,20,D.Wf,null)
D.ei9=new A.D("Carregando tema\u2026",null,B.bK,null,null,null,null,null,null,null,null)
D.bXP=x([D.Ro,B.ai,D.ei9],y.p)
D.dD4=new A.aV(B.G,B.ak,B.e,B.j,null,B.i,null,0,D.bXP,null)
D.daX=new A.B(N.m1,D.dD4,null)
D.e6e=new A.D("Nenhuma edi\xe7\xe3o publicada ainda.",null,Q.rR,B.K,null,null,null,null,null,null,null)
D.db6=new A.B(A0.Zc,D.e6e,null)
D.ehA=new A.D("Carregando colet\xe2neas\u2026",null,B.bK,null,null,null,null,null,null,null,null)
D.cuE=x([D.Ro,B.ai,D.ehA],y.p)
D.dDb=new A.aV(B.G,B.ak,B.e,B.j,null,B.i,null,0,D.cuE,null)
D.dbb=new A.B(N.m1,D.dDb,null)
D.e4s=new A.D("Sem conte\xfado detalhado dispon\xedvel.",null,B.bK,B.K,null,null,null,null,null,null,null)
D.dbO=new A.B(T.qn,D.e4s,null)
D.dpF=new A.V("",12)
D.dqZ=new A.V("",11)
D.dvc=new A.V("Pesquisas Prontas, STF","Temas organizados pelo Supremo Tribunal Federal")
D.dvy=new A.V("Pesquisas Prontas, STJ","Colet\xe2neas tem\xe1ticas do Superior Tribunal de Justi\xe7a")
D.aOQ=new A.ht(2,null,null,null,null,B.an,null,null,null,null)
D.dJa=new A.ac(16,16,D.aOQ,null)
D.e67=new A.D("A IA est\xe1 preparando a explica\xe7\xe3o\u2026",null,Y.lt,null,null,null,null,null,null,null,null)
D.c6p=x([D.dJa,B.ai,D.e67],y.p)
D.dD3=new A.aV(B.G,B.d,B.e,B.j,null,B.i,null,0,D.c6p,null)
D.aP0=new A.ht(2,null,null,null,null,S.bE,null,null,null,null)
D.dJT=new A.ac(16,16,D.aP0,null)
D.aV9=new A.C(1,0.6549019607843137,0.9529411764705882,0.8156862745098039,B.p)
D.dQF=new A.o(!0,D.aV9,null,null,null,null,12.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eaL=new A.D("Refinando com IA para melhor leitura\u2026",null,D.dQF,null,null,null,null,null,null,null,null)
D.c1n=x([D.dJT,B.ai,D.eaL],y.p)
D.dDl=new A.aV(B.G,B.d,B.e,B.j,null,B.i,null,0,D.c1n,null)
D.d2R={de:0,da:1,do:2,das:3,dos:4,e:5}
D.dGk=new A.c9(D.d2R,6,A.H("c9<c>"))
D.aP2=new A.ht(2.2,null,null,null,null,B.f,null,null,null,null)
D.dJd=new A.ac(20,20,D.aP2,null)
D.dOX=new A.o(!0,B.f,null,null,null,null,13.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dOZ=new A.o(!0,A2.ft,null,null,null,null,10.5,B.F,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dP_=new A.o(!0,B.B,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dQN=new A.o(!0,B.a0,null,null,null,null,11,B.I,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dRQ=new A.o(!0,B.a0,null,null,null,null,11,B.F,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dTh=new A.o(!0,S.bE,null,null,null,null,9,B.I,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aTh=new A.C(1,0.00784313725490196,0.17254901960784313,0.13333333333333333,B.p)
D.dTO=new A.o(!0,D.aTh,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dVv=new A.o(!0,B.f,null,null,null,null,14,B.I,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.atY=new A.o(!0,B.f,null,null,null,null,21,B.I,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dWC=new A.o(!0,A2.ft,null,null,null,null,10.5,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aud=new A.o(!0,B.f,null,null,null,null,18,B.I,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dXw=new A.o(!0,B.eG,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dYT=new A.o(!0,B.f,null,null,null,null,11,B.I,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dZc=new A.o(!0,B.B,null,null,null,null,11,B.I,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dZS=new A.o(!0,B.cx,null,null,null,null,null,B.I,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dZX=new A.o(!0,B.f,null,null,null,null,9,B.I,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e_f=new A.o(!0,B.a0,null,null,null,null,10,B.F,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1H=new A.o(!0,B.f,null,null,null,null,16.5,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e4h=new A.D("Nenhum ac\xf3rd\xe3o extra\xeddo",null,Z.rW,null,null,null,null,null,null,null,null)
D.e5h=new A.D("Nenhum tema dispon\xedvel ainda",null,O.A0,null,null,null,null,null,null,null,null)
D.dVd=new A.o(!0,B.f,null,null,null,null,24,B.I,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e9N=new A.D("JURISPRUD\xcaNCIA EM TESES",null,D.dVd,B.K,null,null,null,null,null,null,null)
D.eac=new A.D("O portal oficial do Corpus927 (ENFAM/STJ) est\xe1 temporariamente inst\xe1vel ou fora do ar. Consulte as decis\xf5es e ac\xf3rd\xe3os para este artigo diretamente nos tribunais:",null,F.Sx,null,null,null,null,null,null,null,null)
D.dV3=new A.o(!0,B.eG,null,null,null,null,13,B.I,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ege=new A.D("Erro ao carregar ac\xf3rd\xe3os",null,D.dV3,null,null,null,null,null,null,null,null)
D.eh_=new A.D("indispon\xedvel",null,Ai.pv,null,null,null,null,null,null,null,null)
D.ehW=new A.D("A jurisprud\xeancia da Constitui\xe7\xe3o Federal (e de algumas leis) n\xe3o \xe9 indexada pelo Corpus927. Consulte diretamente os portais oficiais do STF e STJ para este artigo:",null,F.Sx,null,null,null,null,null,null,null,null)
D.eiy=new A.D("Voc\xea ainda pode consultar diretamente no portal oficial.",null,B.bt,B.K,null,null,null,null,null,null,null)
D.ejd=new A.D("Jurisprud\xeancia",null,AA.rX,null,null,null,null,null,null,null,null)
D.dTi=new A.o(!0,B.bs,null,null,null,null,11,B.I,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ejE=new A.D("EXPLICA\xc7\xc3O DA IA",null,D.dTi,null,null,null,null,null,null,null,null)})()};
(a=>{a["pJ+nFxvearlr2sV1r1aPfO1ixoQ="]=a.current})($__dart_deferred_initializers__);