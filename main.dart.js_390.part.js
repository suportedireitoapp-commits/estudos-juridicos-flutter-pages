((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,S,G,O,H,A4,A5,A6,T,A7,U,P,A8,V,Q,W,I,A9,C={
kd(d){var x=d==null?null:B.b.q(J.a0(d))
return x==null?"":x},
b58(d){var x
if(typeof d=="number")x=B.k.aa(d)
else{x=A.bb(C.kd(d),null)
if(x==null)x=0}return x},
eGY(d){var x,w,v,u,t=C.kd(d.h(0,"id")),s=C.kd(d.h(0,"titulo")),r=C.kd(d.h(0,"numero_processo")),q=C.kd(d.h(0,"conteudo")),p=A.a([],y.s),o=y.g.a(d.h(0,"teses"))
o=J.ag(o==null?B.d5:o)
while(o.t()){x=o.gC(o)
w=x==null?null:B.b.q(J.a0(x))
p.push(w==null?"":w)}o=y.U
p=A.I(new A.V(p,new C.bsn(),o),o.i("L.E"))
o=C.kd(d.h(0,"tese"))
w=C.kd(d.h(0,"ementa"))
v=C.kd(d.h(0,"descricao"))
u=C.kd(d.h(0,"situacao"))
C.kd(d.h(0,"data_publicacao"))
return new C.Jq(t,s,r,q,p,o,w,v,u,C.kd(d.h(0,"url_origem")))},
eGX(d){var x,w,v,u,t=C.kd(d.h(0,"codigo")),s=C.kd(d.h(0,"label")),r=C.kd(d.h(0,"tribunal")),q=A.a([],y.G),p=y.g.a(d.h(0,"itens"))
p=J.ag(p==null?B.d5:p)
x=y.f
w=y.N
v=y.z
while(p.t()){u=p.gC(p)
if(x.b(u))q.push(C.eGY(J.cL(u,w,v)))}return new C.wr(t,s,r,q)},
eJg(d){return C.eiv(d)},
eiv(d){var x,w,v,u,t,s=J.S(d),r=C.kd(s.h(d,"id"))
C.kd(s.h(d,"tribunal"))
x=C.kd(s.h(d,"ramo"))
w=C.kd(s.h(d,"assunto"))
v=C.kd(s.h(d,"titulo"))
u=C.kd(s.h(d,"slug"))
t=C.kd(s.h(d,"query_url"))
C.b58(s.h(d,"ordem"))
return new C.v5(r,x,w,v,u,t)},
eNW(d){var x,w,v,u=J.S(d)
C.kd(u.h(d,"id"))
C.kd(u.h(d,"tribunal"))
x=C.b58(u.h(d,"edicao"))
w=C.kd(u.h(d,"titulo"))
v=C.kd(u.h(d,"ramo"))
C.kd(u.h(d,"data_publicacao"))
return new C.Gr(x,w,v,C.b58(u.h(d,"total_teses")))},
eNX(d){var x=J.S(d)
C.kd(x.h(d,"id"))
C.b58(x.h(d,"edicao"))
return new C.Gs(C.b58(x.h(d,"numero")),C.kd(x.h(d,"tese")),C.kd(x.h(d,"julgados")))},
etg(d){var x,w,v,u,t,s,r,q
if(d.length===0)return""
if(!B.b.k(d,"_")){x=A.U("[a-z\xe0\xe1\xe2\xe3\xe9\xea\xed\xf3\xf4\xf5\xfa\xe7]",!0,!1,!1,!1)
x=x.b.test(d)}else x=!1
if(x)return d
x=y.s
w=y.U
v=A.I(new A.V(A.a(d.split("_"),x),new C.e_b(),w),w.i("L.E"))
if(v.length===0)return d
u=new C.e_c()
t=new C.e_d()
s=A.a([],x)
for(r=0;r<v.length;++r){q=v[r]
if(u.$1(q)&&r===0)s.push(q)
else if(D.dTM.k(0,q.toLowerCase()))s.push(q.toLowerCase())
else s.push(t.$1(q))}if(u.$1(B.c.gN(s))&&s.length>1)return B.c.gN(s)+", "+A.bV(s,1,null,y.N).a5(0," ")
return B.c.a5(s," ")},
b5V(d,e,f){var x=A.hV(1,B.b.q('"art. '+f+'" '+e),B.aY,!0)
switch(d){case"stf":return"https://jurisprudencia.stf.jus.br/pages/search?base=acordaos&sinonimo=true&plural=true&page=1&pageSize=10&queryString="+x+"&sort=_score&sortBy=desc"
case"stj":return"https://scon.stj.jus.br/SCON/pesquisar.jsp?b=ACOR&livre="+x
default:return"https://www.jusbrasil.com.br/jurisprudencia/busca?q="+x}},
eZA(d){var x,w,v,u,t,s,r,q=A.K(y.N,y.Q)
for(x=d.length,w=0;w<d.length;d.length===x||(0,A.J)(d),++w){v=d[w]
J.bf(q.bu(0,v.c,new C.dSL()),v)}x=q.$ti.i("bz<1>")
u=A.I(new A.bz(q,x),x.i("L.E"))
B.c.ek(u)
x=A.a([],y.D)
for(t=u.length,w=0;w<u.length;u.length===t||(0,A.J)(u),++w){s=u[w]
r=q.h(0,s)
r.toString
x.push(new A.W(s,r))}return x},
euG(d){return B.b.q(A.h5(d,A.U("\\*\\*([^*]+)\\*\\*",!0,!1,!1,!1),new C.e1n(),null))},
euz(d){var x,w,v,u,t,s,r,q=d.Q
q=q.length!==0?q:d.w
x=B.b.q(q)
q=y.N
w=A.a6(["ementa","","tema","","tese",""],q,q)
if(x.length===0)return w
for(q=A.U("\\*\\*(Ementa|Tema|Tese)\\*\\*\\s*([\\s\\S]*?)(?=\\n\\s*\\*\\*(?:Ementa|Tema|Tese)\\*\\*|$)",!1,!1,!1,!1).hd(0,x),q=new A.nT(q.a,q.b,q.c),v=y.F,u=!1;q.t();u=!0){t=q.d
s=(t==null?v.a(t):t).b
r=s[1].toLowerCase()
s=s[2]
s.toString
w.n(0,r,C.euG(s))}if(!u)w.n(0,"ementa",C.euG(x))
return w},
f99(d){var x,w,v,u,t=null,s=B.b.dv(d,A.U("(\\*\\*[^*]+\\*\\*)",!0,!1,!1,!1)),r=A.a([],y.n)
for(x=s.length,w=0;w<s.length;s.length===x||(0,A.J)(s),++w){v=s[w]
if(B.b.S(v,"**")&&B.b.cS(v,"**")&&v.length>4){u=B.b.a_(v,2,v.length-2)
r.push(new A.bo(u,t,t,B.a3,t,t,t,t,t,t,D.eeF))}else if(v.length!==0)r.push(new A.bo(v,t,t,B.a3,t,t,t,t,t,t,t))}return A.eO(A.bB(r,t,t,t,t,t,t,t,t,t,t),t,t,t,A.ae(t,t,B.f.j(0.9),t,t,t,t,t,t,t,t,12.5,t,t,t,t,1.6,!0,t,t,t,t,t,t,t,t),t)},
f5s(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=new C.e_P(),k=new C.e_Q(),j=A.a([new A.W(e,16),D.dBE],y.m)
for(x=d.length,w=0;w<d.length;d.length===x||(0,A.J)(d),++w){v=d[w]
u=B.b.q(v.b)
if(u.length===0)continue
j.push(new A.W(v.a.toUpperCase(),11))
for(v=k.$2(u,92),u=v.length,t=0;t<v.length;v.length===u||(0,A.J)(v),++t)j.push(new A.W(v[t],11))
j.push(D.dD1)}s=A.a([],y.E)
for(r=0;x=j.length,r<x;r=q){q=r+46
s.push(B.c.dY(j,r,q>x?x:q))}if(s.length===0)s.push(D.cB6)
x=y.s
p=A.a([],x)
p.push("<< /Type /Catalog /Pages 2 0 R >>")
x=A.a([],x)
for(r=0;r<s.length;++r)x.push(""+(4+r*2)+" 0 R")
p.push("<< /Type /Pages /Kids ["+B.c.a5(x," ")+"] /Count "+s.length+" >>")
p.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>")
for(r=0;r<s.length;++r){p.push("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R >> >> /Contents "+(5+r*2)+" 0 R >>")
for(x=s[r],v=x.length,w=0,u="BT /F1 11 Tf 48 794 Td 15 TL\n";w<x.length;x.length===v||(0,A.J)(x),++w,u=o){o=x[w]
o=u+("/F1 "+o.b+" Tf ("+A.n(l.$1(o.a))+") Tj T*\n")}x=u+"ET"
n=x.charCodeAt(0)==0?x:x
p.push("<< /Length "+B.fz.bL(n).length+" >>\nstream\n"+n+"\nendstream")}m=A.a([],y._)
for(r=0,x="%PDF-1.4\n";r<p.length;r=q){m.push(B.fz.bL(x.charCodeAt(0)==0?x:x).length)
q=r+1
x+=""+q+" 0 obj\n"+p[r]+"\nendobj\n"}v=B.fz.bL(x.charCodeAt(0)==0?x:x)
u=""+(p.length+1)
x+="xref\n0 "+u+"\n0000000000 65535 f \n"
for(o=m.length,w=0;w<o;++w)x+=B.b.aP(B.m.p(m[w]),10,"0")+" 00000 n \n"
x+="trailer\n<< /Size "+u+" /Root 1 0 R >>\nstartxref\n"+v.length+"\n%%EOF"
return new Uint8Array(A.jb(B.fz.bL(x.charCodeAt(0)==0?x:x)))},
Jq:function Jq(d,e,f,g,h,i,j,k,l,m){var _=this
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
bsn:function bsn(){},
wr:function wr(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aaJ:function aaJ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
v5:function v5(d,e,f,g,h,i){var _=this
_.a=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i},
a5O:function a5O(d,e,f,g,h,i,j,k,l,m){var _=this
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
Gr:function Gr(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.r=g},
Gs:function Gs(d,e,f){this.c=d
this.d=e
this.e=f},
e_b:function e_b(){},
e_c:function e_c(){},
e_d:function e_d(){},
e_e:function e_e(){},
dSL:function dSL(){},
e1n:function e1n(){},
e_P:function e_P(){},
e_Q:function e_Q(){},
vK(d){var x=d==null?null:B.b.q(J.a0(d))
return x==null?"":x},
e8S(d){var x
if(typeof d=="number")x=B.k.aa(d)
else{x=A.bb(C.vK(d),null)
if(x==null)x=0}return x},
Nh(d){var x=0,w=A.m(y.H),v,u
var $async$Nh=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:u=A.jT(d)
if(u==null){x=1
break}x=3
return A.b(A.je(u,B.ei,null),$async$Nh)
case 3:case 1:return A.k(v,w)}})
return A.l($async$Nh,w)},
aua(d,e){var x=0,w=A.m(y.H)
var $async$aua=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:x=2
return A.b(A.oa(new A.mP(e)),$async$aua)
case 2:if(d.e!=null)d.a0(y.q).f.aQ(A.cZ(null,null,null,null,null,B.t,null,A.d("Copiado",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
return A.k(null,w)}})
return A.l($async$aua,w)},
Hr(d){var x=0,w=A.m(y.I),v,u,t,s,r,q,p,o
var $async$Hr=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:x=3
return A.b(d.aH(0,B.Dh),$async$Hr)
case 3:p=f
o=A.a([],y.Y)
for(u=J.ag(y.j.a(p)),t=y.f,s=y.N,r=y.z;u.t();){q=u.gC(u)
if(t.b(q))o.push(J.cL(q,s,r))}v=o
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$Hr,w)},
dQg(d){var x,w,v,u,t=y.f
if(t.b(d))return J.cL(d,y.N,y.z)
if(typeof d=="string"&&d.length!==0)try{x=B.R.bx(0,d,null)
if(t.b(x)){t=J.cL(x,y.N,y.z)
return t}}catch(u){w=A.a3(u)
v=A.al(u)}return B.bN},
Vh(d,e,f,g,h,i,j){return C.f02(d,e,f,g,h,i,j)},
f02(b3,b4,b5,b6,b7,b8,b9){var x=0,w=A.m(y.Z),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2
var $async$Vh=A.i(function(c0,c1){if(c0===1){t.push(c1)
x=u}for(;;)switch(x){case 0:a8=A.kU(b7,0,b7.length,B.aY,!1)
a9=B.b.q(A.a5(a8,"Art.",""))
a8=y.N
d=A.dZ([b9,b9.toLowerCase()],a8)
a0=b5.length!==0
if(a0)d.E(0,b5)
if(b8.length!==0)d.E(0,b8)
if(a0)d.E(0,"estatuto-"+b5)
if(a0)d.E(0,"lei-"+b5)
if(a0)d.E(0,"codigo-"+b5)
a1=A.I(d,d.$ti.c)
d=$.b5().b
d===$&&A.e()
b2=J
x=3
return A.b(C.Hr(d.a3("jurisprudencia_leis_map").aB(0,"corpus_lei_id, nome_exibicao, ativo").iv("slug_local",a1)),$async$Vh)
case 3:d=b2.ag(c1)
for(;;){if(!d.t()){a2=null
break}a2=d.gC(d)
if(J.D(J.w(a2,"ativo"),!0))break}s=b6.length!==0?b6:b9
r=null
x=a2==null?4:6
break
case 4:r=-1
u=8
q=null
d=$.b5()
a0=d.b
a0===$&&A.e()
x=11
return A.b(C.Hr(a0.a3("vade_mecum_leis").aB(0,"slug, nome, numero_lei, ano_lei").jr("slug.eq."+b9+",tabela_nome.eq."+b9).bH(1)),$async$Vh)
case 11:p=c1
if(J.ch(p))q=J.eL(p)
a0=q
if(C.vK(a0==null?null:J.w(a0,"nome")).length!==0){a0=q
a3=C.vK(a0==null?null:J.w(a0,"nome"))}else a3=s
o=a3
a0=q
if(C.vK(a0==null?null:J.w(a0,"numero_lei")).length!==0){a0=q
a4=C.vK(a0==null?null:J.w(a0,"numero_lei"))}else{a0=A.U("\\d[\\d.]*",!0,!1,!1,!1).br(b3)
a4=a0==null?null:a0.b[0]}n=a4
d=d.b.ax
d===$&&A.e()
a0=q
a0=a0==null?null:J.w(a0,"ano_lei")
x=12
return A.b(d.rn("corpus927-descobrir",A.a6(["slug_local",b9,"nome",o,"numero_lei",n,"ano_lei",a0,"apply",!0],a8,y.z)).aH(0,B.lm),$async$Vh)
case 12:m=c1
l=C.dQg(m.a)
k=J.w(l,"matched")
if(J.D(J.w(l,"confident"),!0)&&y.f.b(k)){r=C.e8S(J.w(k,"corpus_lei_id"))
s=J.aq(o)!==0?o:C.vK(J.w(k,"nome"))}else s=o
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
case 6:d=J.S(a2)
r=C.e8S(d.h(a2,"corpus_lei_id"))
if(C.vK(d.h(a2,"nome_exibicao")).length!==0)s=C.vK(d.h(a2,"nome_exibicao"))
case 5:j=A.as(a8)
u=14
d=$.b5().b
d===$&&A.e()
x=17
return A.b(C.Hr(d.a3("jurisprudencia_favoritos").aB(0,"corpus_item_id").ab("slug_local",b9).ab("numero_artigo",a9)),$async$Vh)
case 17:i=c1
h=A.as(a8)
for(d=J.ag(i);d.t();){g=d.gC(d)
a0=J.w(g,"corpus_item_id")
a0=a0==null?null:B.b.q(J.a0(a0))
if(a0==null)a0=""
J.bf(h,a0)}j=h
u=2
x=16
break
case 14:u=13
b1=t.pop()
f=A.a3(b1)
e=A.al(b1)
x=16
break
case 13:x=2
break
case 16:if(J.D(r,-1)){v=new C.aaJ(s,D.QL,0,!0,j)
x=1
break}h=$.b5().b
h===$&&A.e()
h=h.ax
h===$&&A.e()
b2=C
x=18
return A.b(h.rn("corpus927-fetch",A.a6(["corpus_lei_id",r,"numero_artigo",a9,"force",b4],a8,y.K)).aH(0,Av.a0u),$async$Vh)
case 18:l=b2.dQg(c1.a)
if(C.vK(l.h(0,"error")).length!==0)throw A.y(A.aX(C.vK(l.h(0,"error"))))
h=A.a([],y.a)
d=y.g.a(l.h(0,"categorias"))
d=J.ag(d==null?B.d5:d)
a0=y.f
a6=y.z
while(d.t()){a7=d.gC(d)
if(a0.b(a7))h.push(C.eGX(J.cL(a7,a8,a6)))}v=new C.aaJ(s,h,C.e8S(l.h(0,"total_itens")),!1,j)
x=1
break
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Vh,w)},
e9o(d){var x=null,w=d==="STF"?B.bl:B.an,v=w.j(0.18),u=A.r(6),t=A.ai(w.j(0.45),1)
return A.v(x,A.d(d,x,x,x,x,x,A.ae(x,x,w,x,x,x,x,x,x,x,x,10,x,x,B.V,x,x,!0,x,1,x,x,x,x,x,x),x,x,x),B.h,x,x,new A.t(v,x,t,u,x,x,B.l),x,x,x,x,B.he,x,x,x)},
eN4(d,e,f,g,h,i){return new C.Lt(i,g,f,h,e,d,null)},
eq2(d,e,f,g,h,i,j,k,l){var x,w,v,u=null,t=A.ad(e,B.bw,y.w).w,s=y.p,r=A.a([new A.dV(new C.dQD(e),"Voltar",u),A.a1(A.x(A.a([A.d(f.toUpperCase(),u,u,u,u,u,A.ae(u,u,B.f.j(0.7),u,u,u,u,u,u,u,u,10,u,u,u,u,u,!0,u,2.4,u,u,u,u,u,u),u,u,u),A.d(l.toUpperCase(),u,u,u,u,u,D.axO,u,u,u)],s),B.i,u,B.d,B.e,0,B.j),1)],s)
if(h!=null){x=i?u:h
w=B.C.j(0.25)
v=i?D.dmv:D.bzV
r.push(A.ca(u,A.v(u,v,B.h,u,u,new A.t(w,u,u,u,u,u,B.af),u,44,u,u,u,u,u,44),B.E,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,u,u,u,u,u,u,u,u,u,!1,B.at))}else r.push(D.dWC)
r=A.F(r,B.i,u,B.d,B.e,0,u)
x=B.f.j(0.15)
w=A.r(16)
v=A.ai(B.f.j(0.25),1)
w=A.a([A.v(u,A.am(g,B.f,u,u,u,28),B.h,u,u,new A.t(x,u,v,w,u,u,B.l),u,56,u,u,u,u,u,56),B.z,A.d(k,u,u,u,u,u,A8.fl,B.I,u,u)],s)
if(j.length!==0)B.c.v(w,A.a([B.aa,A.d(j,u,u,u,u,u,A.ae(u,u,B.f.j(0.85),u,u,u,u,u,u,u,u,14,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),B.I,u,u)],s))
if(d!=null)B.c.v(w,A.a([B.aR,new A.b6(A1.tW,d,u)],s))
return A.v(u,A.x(A.a([new A.B(new A.P(16,t.r.b+12,16,8),r,u),new A.B(D.a1P,A.x(w,B.i,u,B.d,B.e,0,B.j),u)],s),B.i,u,B.d,B.e,0,B.j),B.h,u,u,D.aK_,u,u,u,u,u,u,u,u)},
eNu(d){return new C.LQ(d,null)},
eNP(d){return new C.M4(d,null)},
Lt:function Lt(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
b0D:function b0D(d){var _=this
_.e=_.d=null
_.f=!0
_.r=!1
_.w="todos"
_.x=""
_.y=d
_.c=_.a=null},
de7:function de7(d,e){this.a=d
this.b=e},
de8:function de8(d,e){this.a=d
this.b=e},
de9:function de9(d,e){this.a=d
this.b=e},
deu:function deu(d){this.a=d},
dev:function dev(){},
de3:function de3(d,e){this.a=d
this.b=e},
de4:function de4(d,e){this.a=d
this.b=e},
de6:function de6(d){this.a=d},
de5:function de5(d){this.a=d},
del:function del(d){this.a=d},
dek:function dek(d,e){this.a=d
this.b=e},
dem:function dem(d){this.a=d},
den:function den(){},
deo:function deo(d){this.a=d},
dep:function dep(){},
deq:function deq(){},
der:function der(){},
det:function det(d,e){this.a=d
this.b=e},
des:function des(d,e){this.a=d
this.b=e},
dea:function dea(){},
deb:function deb(){},
dec:function dec(d,e){this.a=d
this.b=e},
dee:function dee(d){this.a=d},
ded:function ded(d){this.a=d},
de1:function de1(d,e){this.a=d
this.b=e},
de0:function de0(d,e){this.a=d
this.b=e},
ddZ:function ddZ(d){this.a=d},
de_:function de_(d){this.a=d},
ddY:function ddY(){},
deg:function deg(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
deh:function deh(d,e,f){this.a=d
this.b=e
this.c=f},
dei:function dei(d,e,f){this.a=d
this.b=e
this.c=f},
dej:function dej(d,e){this.a=d
this.b=e},
def:function def(){},
de2:function de2(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Tp:function Tp(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aji:function aji(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
caz:function caz(){},
caw:function caw(d){this.a=d},
cax:function cax(d,e){this.a=d
this.b=e},
cay:function cay(d){this.a=d},
caB:function caB(d){this.a=d},
caC:function caC(d){this.a=d},
caD:function caD(d,e,f){this.a=d
this.b=e
this.c=f},
caA:function caA(){},
dQD:function dQD(d){this.a=d},
LQ:function LQ(d,e){this.c=d
this.a=e},
b0T:function b0T(d){var _=this
_.d=null
_.e=""
_.f=d
_.c=_.a=null},
dtC:function dtC(d,e){this.a=d
this.b=e},
dtD:function dtD(d){this.a=d},
dtJ:function dtJ(d){this.a=d},
dtK:function dtK(d){this.a=d},
dtI:function dtI(d,e){this.a=d
this.b=e},
dtG:function dtG(d,e){this.a=d
this.b=e},
dtF:function dtF(d,e){this.a=d
this.b=e},
dtH:function dtH(d,e,f){this.a=d
this.b=e
this.c=f},
dtE:function dtE(d,e,f){this.a=d
this.b=e
this.c=f},
Sf:function Sf(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
b0S:function b0S(){var _=this
_.d=null
_.e=!0
_.f=null
_.r=!1
_.c=_.a=_.w=null},
dtv:function dtv(d,e){this.a=d
this.b=e},
dtw:function dtw(d){this.a=d},
dts:function dts(d){this.a=d},
dtt:function dtt(d,e){this.a=d
this.b=e},
dtu:function dtu(d){this.a=d},
dtB:function dtB(d){this.a=d},
dtx:function dtx(d){this.a=d},
dty:function dty(d){this.a=d},
dtz:function dtz(d,e,f){this.a=d
this.b=e
this.c=f},
dtA:function dtA(d){this.a=d},
dtr:function dtr(d){this.a=d},
Tn:function Tn(d,e){this.c=d
this.a=e},
ajf:function ajf(){this.d=$
this.c=this.a=null},
c9S:function c9S(d){this.a=d},
c9T:function c9T(d){this.a=d},
c9R:function c9R(d,e,f){this.a=d
this.b=e
this.c=f},
c9Q:function c9Q(d,e,f){this.a=d
this.b=e
this.c=f},
c9G:function c9G(){},
c9H:function c9H(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
c9I:function c9I(){},
c9J:function c9J(d,e,f){this.a=d
this.b=e
this.c=f},
c9F:function c9F(d,e){this.a=d
this.b=e},
c9K:function c9K(d,e,f){this.a=d
this.b=e
this.c=f},
c9E:function c9E(d,e,f){this.a=d
this.b=e
this.c=f},
c9L:function c9L(){},
c9M:function c9M(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
c9N:function c9N(){},
c9O:function c9O(){},
c9P:function c9P(){},
c9U:function c9U(d){this.a=d},
c9V:function c9V(d){this.a=d},
M4:function M4(d,e){this.c=d
this.a=e},
b19:function b19(){var _=this
_.d=null
_.e=""
_.c=_.a=null},
dF8:function dF8(d,e){this.a=d
this.b=e},
dF9:function dF9(d){this.a=d},
dFc:function dFc(d){this.a=d},
dFd:function dFd(d){this.a=d},
dFe:function dFe(d){this.a=d},
dFb:function dFb(d,e){this.a=d
this.b=e},
dFa:function dFa(d,e){this.a=d
this.b=e},
dF7:function dF7(d,e){this.a=d
this.b=e},
TL:function TL(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aRt:function aRt(){var _=this
_.d=null
_.e=""
_.c=_.a=null},
ckg:function ckg(d,e){this.a=d
this.b=e},
ckh:function ckh(d){this.a=d},
ckj:function ckj(d){this.a=d},
ckk:function ckk(d){this.a=d},
ckl:function ckl(d){this.a=d},
cki:function cki(d,e){this.a=d
this.b=e},
aiB:function aiB(d,e,f){this.c=d
this.d=e
this.a=f},
aND:function aND(){var _=this
_.e=_.d=!1
_.c=_.a=null},
c6V:function c6V(d,e){this.a=d
this.b=e},
c6T:function c6T(d){this.a=d},
c6U:function c6U(d){this.a=d},
c6R:function c6R(d){this.a=d},
c6W:function c6W(d){this.a=d},
c6S:function c6S(d){this.a=d}},D,X,Y,K,Z,F,E,R,Aa,Ab,Ac,L,Ad,Ae,Af,Ag,M,Ah,Ai,A_,N,Aj,Ak,Al,Am,An,A0,Ao,Ap,A1,Aq,A2,Ar,As,At,A3,Au,Av
J=c[1]
A=c[0]
B=c[2]
S=c[700]
G=c[420]
O=c[431]
H=c[664]
A4=c[850]
A5=c[284]
A6=c[771]
T=c[669]
A7=c[388]
U=c[608]
P=c[675]
A8=c[439]
V=c[343]
Q=c[436]
W=c[842]
I=c[844]
A9=c[615]
C=a.updateHolder(c[9],C)
D=c[834]
X=c[826]
Y=c[835]
K=c[578]
Z=c[845]
F=c[840]
E=c[558]
R=c[846]
Aa=c[841]
Ab=c[107]
Ac=c[803]
L=c[488]
Ad=c[580]
Ae=c[847]
Af=c[528]
Ag=c[848]
M=c[674]
Ah=c[442]
Ai=c[443]
A_=c[794]
N=c[837]
Aj=c[483]
Ak=c[849]
Al=c[498]
Am=c[851]
An=c[568]
A0=c[411]
Ao=c[217]
Ap=c[843]
A1=c[758]
Aq=c[374]
A2=c[266]
Ar=c[836]
As=c[839]
At=c[838]
A3=c[432]
Au=c[422]
Av=c[852]
C.Jq.prototype={
grJ(){var x=this.f
if(!(x.length!==0)){x=this.e
x=x.length===0?"":B.c.gN(x)}return x},
gwA(){var x=this.w
if(!(x.length!==0)){x=this.e
x=x.length>1?x[1]:""}return x},
gaq(){return this.b}}
C.wr.prototype={}
C.aaJ.prototype={}
C.v5.prototype={
gaq(){return this.e}}
C.a5O.prototype={
gaq(){return this.c}}
C.Gr.prototype={
gaq(){return this.d}}
C.Gs.prototype={}
C.Lt.prototype={
J(){return new C.b0D(A.as(y.N))}}
C.b0D.prototype={
gvK(){var x,w=this.d
w=w==null?null:w.a
if(w==null){w=this.a
x=w.e
w=x.length!==0?x:w.c}return w},
a1(){this.a7()
this.IE(!1)},
IE(d){return this.blQ(d)},
blQ(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$IE=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:s.l(new C.de7(s,d))
u=4
p=s.a
o=p.c
n=p.d
m=p.e
l=p.f
k=p.r
x=7
return A.b(C.Vh(p.w,d,k,m,n,l,o),$async$IE)
case 7:j=f
r=j
if(s.c==null){x=1
break}s.l(new C.de8(s,r))
u=2
x=6
break
case 4:u=3
h=t.pop()
q=A.a3(h)
if(s.c==null){x=1
break}s.l(new C.de9(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$IE,w)},
bup(d){var x,w,v=B.b.q(this.x).toLowerCase()
if(v.length===0)return!0
x=!0
if(!B.b.k(d.b.toLowerCase(),v))if(!B.b.k(d.c.toLowerCase(),v)){w=d.d
if(!B.b.k(w.toLowerCase(),v))if(!B.b.k(d.grJ().toLowerCase(),v)){x=d.r
x=x.length!==0?x:w
x=B.b.k(x.toLowerCase(),v)}}return x},
gbYr(){var x,w,v,u,t,s=this.d,r=s==null?null:s.b
if(r==null)r=D.QL
s=A.a([],y.a)
for(x=r.length,w=0;w<r.length;r.length===x||(0,A.J)(r),++w){v=r[w]
u=this.w
if(u==="todos"||u==="favoritos"||v.c===u){u=v.d
t=A.a2(u).i("V<1>")
u=A.I(new A.V(u,new C.deu(this),t),t.i("L.E"))
s.push(new C.wr(v.a,v.b,v.c,u))}}x=y.M
s=A.I(new A.V(s,new C.dev(),x),x.i("L.E"))
return s},
gbWm(){var x,w,v,u,t,s=A.K(y.N,y.r),r=this.d
r=r==null?null:r.b
if(r==null)r=D.QL
x=r.length
w=0
for(;w<r.length;r.length===x||(0,A.J)(r),++w){v=r[w]
u=v.c
t=s.h(0,u)
if(t==null)t=0
s.n(0,u,t+v.d.length)}return s},
Og(d,e){return this.bg3(d,e)},
bg3(d,e){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$Og=A.i(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:n=$.b5()
m=n.b
m===$&&A.e()
p=m.gaO().e.a
p=(p==null?null:p.r)==null
if(p){s.c.a0(y.q).f.aQ(A.cZ(null,null,null,null,null,B.t,null,A.d("Fa\xe7a login para favoritar",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
x=1
break}m=m.gaO().e.a
r=(m==null?null:m.r).a
m=e.a
q=A.bb(m,null)
u=4
p=s.y.k(0,m)
n=n.b
x=p?7:9
break
case 7:n=n.a3("jurisprudencia_favoritos").hv(0).ab("user_id",r)
p=q
x=10
return A.b(n.ab("corpus_item_id",p==null?m:p),$async$Og)
case 10:s.l(new C.de3(s,e))
x=8
break
case 9:n=n.a3("jurisprudencia_favoritos")
m=s.a
p=m.c
m=m.d
m=A.kU(m,0,m.length,B.aY,!1)
x=11
return A.b(n.eM(0,A.a6(["user_id",r,"corpus_item_id",q,"categoria",d.b,"titulo",e.b,"conteudo",e.d,"url_origem",e.z,"slug_local",p,"numero_artigo",B.b.q(A.a5(m,"Art.",""))],y.N,y.X)),$async$Og)
case 11:s.l(new C.de4(s,e))
n=s.c
if(n!=null)n.a0(y.q).f.aQ(A.cZ(null,null,null,null,null,B.t,null,A.d("Adicionado aos favoritos",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
case 8:u=2
x=6
break
case 4:u=3
l=t.pop()
n=s.c
if(n!=null)n.a0(y.q).f.aQ(A.cZ(null,null,null,null,null,B.t,null,A.d("N\xe3o foi poss\xedvel favoritar agora",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Og,w)},
A(d){var x=null,w=A.ad(d,B.X,y.w).w.a.a>=1024?56:16,v=this.bkK()
return A.bD(x,B.L,A.x(A.a([v,A.a1(this.f?D.aRE:A.bu(!0,x,A.a([A.aP(new A.b6(Y.oC,this.bE6(),x),x,x,x)],y.p),x,x,new A.P(w,16,w,96),x,x,B.B,!1),1)],y.p),B.i,x,B.d,B.e,0,B.j),x,x,x)},
bkK(){var x,w,v,u,t=this,s=null,r=t.c
r.toString
r=A.ad(r,B.bw,y.w).w
x=C.etg(t.gvK())
w=t.a.d
w=A.kU(w,0,w.length,B.aY,!1)
v=y.p
w=A.a1(A.x(A.a([D.erk,A.d(x+", Art. "+B.b.q(A.a5(w,"Art.","")),s,1,B.x,s,s,B.bz,s,s,s)],v),B.i,s,B.aq,B.e,0,B.j),1)
x=t.r
u=x?s:new C.de5(t)
return A.v(s,new A.b6(B.i7,A.F(A.a([B.ew,new A.dV(new C.de6(t),"Voltar",s),w,A.bd(s,s,s,s,x?D.dWR:D.bxa,s,s,u,s,s,s,"Atualizar cache",s),B.N],v),B.i,s,B.d,B.e,0,s),s),B.h,s,s,D.aKJ,s,s,s,s,new A.P(0,r.r.b,0,0),s,s,s)},
bE6(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h="Art.",g="Buscar ac\xf3rd\xe3os sobre este artigo"
if(j.e!=null)return j.bmn()
x=j.d
if(x==null)return B.ba
if(x.d){w=A.r(16)
v=A.ai(E.k1,1)
u=j.gvK()
t=j.a.d
t=A.kU(t,0,t.length,B.aY,!1)
s=y.p
t=A.F(A.a([D.bv4,B.N,A.a1(A.d(u+", Art. "+B.b.q(A.a5(t,h,"")),i,i,i,i,i,O.bY,i,i,i),1)],s),B.i,i,B.d,B.e,0,i)
u=j.gvK()
r=j.a.d
r=A.kU(r,0,r.length,B.aY,!1)
u=j.Pb("STF",g,C.b5V("stf",u,B.b.q(A.a5(r,h,""))),B.bl)
r=j.gvK()
q=j.a.d
q=A.kU(q,0,q.length,B.aY,!1)
return A.v(i,A.x(A.a([t,B.z,D.evg,B.a8,u,B.a_,j.Pb("STJ",g,C.b5V("stj",r,B.b.q(A.a5(q,h,""))),B.an)],s),B.n,i,B.d,B.e,0,B.j),B.h,i,i,new A.t(B.y,i,v,w,i,i,B.l),i,i,i,i,B.ao,i,i,i)}p=j.gbYr()
o=j.gbWm()
w=x.c
v=""+w
u=A.bB(i,i,i,i,i,i,i,i,i,O.bY,v+" ")
t=y.p
u=A.a([A.F(A.a([D.bwT,B.b_,A.eO(A.bB(A.a([u,A.bB(i,i,i,i,i,i,i,i,i,B.bQ,w===1?"resultado":"resultados")],y.R),i,i,i,i,i,i,i,i,i,i),i,i,i,i,i),B.bJ,D.byp,B.bC,A.d(""+j.y.a,i,i,i,i,i,B.bz,i,i,i)],t),B.i,i,B.d,B.e,0,i),B.z],t)
if(o.a!==0||j.y.a!==0){w=A.r(999)
s=A.ai(D.oY,1)
v=A.a([j.aM1("todos","Todos \xb7 "+v)],t)
for(r=new A.by(o,A.N(o).i("by<1,2>")).gU(0);r.t();){n=r.d
q=n.a
v.push(j.aM2(q,q+" \xb7 "+n.b,q))}v.push(j.aM1("favoritos","\u2665 "+j.y.a))
B.c.v(u,A.a([A.dp(A.v(i,A.F(v,B.i,i,B.d,B.e,0,i),B.h,i,i,new A.t(B.y,i,s,w,i,i,B.l),i,i,i,i,B.f3,i,i,i),i,B.E,i,i,i,i,!1,B.a9),B.z],t))}w=A.ae(i,i,B.f.j(0.45),i,i,i,i,i,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i)
u.push(A.d5(i,B.u,!1,i,!0,B.t,i,A.d7(),i,i,i,i,i,i,2,A.en(i,new A.cb(4,A.r(999),D.BL),i,B.p9,i,i,i,i,!0,new A.cb(4,A.r(999),D.BL),i,i,i,i,i,B.y,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,w,"Buscar por ementa, processo\u2026",i,i,i,i,i,i,i,i,i,i,!0,!0,!1,i,D.a4G,i,i,i,i,i,i,i,i,i,i,i,i,i),B.E,!0,i,i,!0,i,!1,i,B.aT,i,i,i,i,i,i,i,i,i,1,i,i,!1,"\u2022",i,new C.del(j),i,i,i,!1,i,i,!1,i,!0,i,B.ao,i,i,i,i,i,i,i,i,i,i,i,B.l5,!0,B.ag,i,B.b0,i,i,i,i))
u.push(B.aR)
if(p.length===0){w=A.am(B.c8,B.a4.j(0.45),i,i,i,40)
u.push(new A.B(Ar.a0S,A.x(A.a([w,B.z,A.d(j.w==="favoritos"?"Nenhum favorito ainda.":"Nenhuma jurisprud\xeancia encontrada para este artigo.",i,i,i,i,i,N.wC,B.I,i,i)],t),B.i,i,B.d,B.e,0,B.j),i))}else for(w=j.bKf(p),v=w.length,s=A.a2(p).i("V<1>"),m=0;m<w.length;w.length===v||(0,A.J)(w),++m){l=w[m]
r=A.a([A.F(A.a([C.e9o(l),B.ah,D.a2m,B.ah,A.d(""+new A.V(p,new C.dem(l),s).c1(0,0,new C.den())+" itens",i,i,i,i,i,B.dF,i,i,i)],t),B.i,i,B.d,B.e,0,i),B.a_],t)
for(q=B.c.gU(p),k=new A.jw(q,new C.deo(l));k.t();)B.c.v(r,A.a([j.bml(q.gC(0)),B.M],t))
r.push(B.a8)
B.c.v(u,r)}return A.x(u,B.n,i,B.d,B.e,0,B.j)},
bKf(d){var x=new A.ab(d,new C.dep(),A.a2(d).i("ab<1,c>")).di(0),w=A.I(x,A.N(x).c)
B.c.bh(w,new C.deq())
return w},
aM2(d,e,f){var x,w,v,u=null,t=this.w===d,s=f!=null
if(s)x=f==="STF"?B.bl:B.an
else x=B.bZ
w=t?x:B.K
v=A.r(999)
if(t)s=s?B.f:B.C
else s=B.a4
return A.ca(u,A.v(B.v,A.d(e,u,u,u,u,u,A.ae(u,u,s,u,u,u,u,u,u,u,u,13,u,u,B.q,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),B.h,u,u,new A.t(w,u,u,v,u,u,B.l),u,36,u,u,B.nI,u,u,u),B.E,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.det(this,d),u,u,u,u,u,u,u,u,u,u,u,!1,B.at)},
aM1(d,e){return this.aM2(d,e,null)},
bml(d){var x,w,v,u,t=null,s=d.d,r=new A.ab(s,new C.dea(),A.a2(s).i("ab<1,c>")).bK(0,new C.deb()),q=A.k8(r,4,r.$ti.i("L.E")).a5(0," \xb7 ")
r=A.r(16)
x=A.ai(E.k1,1)
w=y.p
v=A.a([A.d(d.b,t,1,B.x,t,t,L.ex,t,t,t)],w)
if(q.length!==0)B.c.v(v,A.a([B.aO,A.d(q,t,1,B.x,t,t,B.bz,t,t,t)],w))
v=A.a1(A.x(v,B.n,t,B.d,B.e,0,B.j),1)
u=A.r(999)
return A.ca(t,A.v(t,A.F(A.a([v,B.ah,A.v(B.v,A.d(""+s.length,t,t,t,t,t,At.awO,t,t,t),B.h,t,As.Xw,new A.t(B.bZ,t,t,u,t,t,B.l),t,24,t,t,F.a1X,t,t,t),B.bC,F.EU],w),B.i,t,B.d,B.e,0,t),B.h,t,t,new A.t(B.y,t,x,r,t,t,B.l),t,t,t,t,B.bb,t,t,t),B.E,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new C.dec(this,d),t,t,t,t,t,t,t,t,t,t,t,!1,B.at)},
Pb(d,e,f,g){var x=null,w=g.j(0.16),v=A.r(12),u=A.ai(g.j(0.45),1),t=y.p
return A.ca(x,A.v(x,A.F(A.a([A.a1(A.x(A.a([A.d(d,x,x,x,x,x,A.ae(x,x,g,x,x,x,x,x,x,x,x,16,x,x,B.q,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),A.d(e,x,x,x,x,x,A.ae(x,x,g.j(0.85),x,x,x,x,x,x,x,x,12,x,x,x,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],t),B.n,x,B.d,B.e,0,B.j),1),A.am(H.hA,g,x,x,x,18)],t),B.i,x,B.d,B.e,0,x),B.h,x,x,new A.t(w,x,u,v,x,x,B.l),x,x,x,x,B.ad,x,x,x),B.E,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.dee(f),x,x,x,x,x,x,x,x,x,x,x,!1,B.at)},
bmn(){var x,w,v,u,t=this,s=null,r="Art.",q=B.ma.j(0.45),p=A.r(16),o=A.ai(B.ar.j(0.35),1),n=t.gvK(),m=t.a.d
m=A.kU(m,0,m.length,B.aY,!1)
x=y.p
m=A.F(A.a([D.bzO,B.N,A.a1(A.d(n+", Art. "+B.b.q(A.a5(m,r,"")),s,s,s,s,s,O.bY,s,s,s),1),A.fA(D.btu,s,Aa.ayB,new C.ded(t),s)],x),B.i,s,B.d,B.e,0,s)
n=t.gvK()
w=t.a.d
w=A.kU(w,0,w.length,B.aY,!1)
n=t.Pb("STF","Pesquisar ac\xf3rd\xe3os no STF",C.b5V("stf",n,B.b.q(A.a5(w,r,""))),B.bl)
w=t.gvK()
v=t.a.d
v=A.kU(v,0,v.length,B.aY,!1)
w=t.Pb("STJ","Pesquisar ac\xf3rd\xe3os no STJ",C.b5V("stj",w,B.b.q(A.a5(v,r,""))),B.an)
v=t.gvK()
u=t.a.d
u=A.kU(u,0,u.length,B.aY,!1)
return A.v(s,A.x(A.a([m,B.z,D.eno,B.a8,n,B.a_,w,B.a_,t.Pb("Jusbrasil","Pesquisa unificada em todos os tribunais",C.b5V("jusbrasil",v,B.b.q(A.a5(u,r,""))),B.a4)],x),B.n,s,B.d,B.e,0,B.j),B.h,s,s,new A.t(q,s,o,p,s,s,B.l),s,s,s,s,B.ao,s,s,s)},
bd6(d){var x=null,w=this.c
w.toString
A.dI(B.L,x,new C.de1(this,d),x,w,!0,!0,!0,G.dL,x,x,!1,!1,y.H)},
bmr(d,e,f){var x,w,v,u=this,t=null,s=u.y.k(0,e.a),r=A.r(16),q=A.ai(E.k1,1),p=y.p,o=A.a([],p),n=e.b
if(n.length!==0)o.push(A.d(n,t,t,t,t,t,N.J9,t,t,t))
n=e.x
if(n.length!==0){x=B.an.j(0.15)
w=A.r(999)
v=A.ai(B.an.j(0.35),1)
o.push(A.v(t,A.d(n.toUpperCase(),t,t,t,t,t,D.e45,t,t,t),B.h,t,t,new A.t(x,t,v,w,t,t,B.l),t,t,t,t,B.N5,t,t,t))}o=A.a([A.cH(B.aH,o,B.b1,t,6,8)],p)
n=e.c
if(n.length!==0)B.c.v(o,A.a([B.aa,A.d(n,t,t,t,t,t,K.fa,t,t,t)],p))
o=A.a1(A.x(o,B.n,t,B.d,B.e,0,B.j),1)
n=s?"Remover favorito":"Favoritar"
x=s?B.dr:B.ci
o=A.a([A.F(A.a([o,A.bd(t,t,t,t,A.am(x,s?B.cw:B.a4,t,t,t,t),t,t,new C.deg(u,d,e,f),t,t,t,n,t)],p),B.n,t,B.d,B.e,0,t)],p)
if(e.gwA().length!==0)B.c.v(o,A.a([B.ai,A.d(e.gwA(),t,t,t,t,t,A.ae(t,t,B.f.j(0.85),t,t,t,t,t,t,t,t,14,t,t,t,t,1.55,!0,t,t,t,t,t,t,t,t),t,t,t)],p))
o.push(B.z)
p=A.a([],p)
if(e.grJ().length!==0)p.push(A.a1(u.az7("Ver tese",B.c8,B.bZ,B.C,new C.deh(u,d,e)),1))
if(e.grJ().length!==0){n=e.r
n=(n.length!==0?n:e.d).length!==0}else n=!1
if(n)p.push(B.N)
n=e.r
if((n.length!==0?n:e.d).length!==0)p.push(A.a1(u.az7("Ver ementa",B.bW,D.oY,B.f,new C.dei(u,d,e)),1))
p.push(B.N)
p.push(A.a1(u.az8("Copiar",M.mn,B.K,B.f,new C.dej(u,e),!0),1))
o.push(A.F(p,B.i,t,B.d,B.e,0,t))
return A.v(t,A.x(o,B.n,t,B.d,B.e,0,B.j),B.h,t,t,new A.t(B.y,t,q,r,t,t,B.l),t,t,t,t,B.ad,t,t,t)},
az8(d,e,f,g,h,i){var x=null,w=A.r(999),v=i?A.ai(D.xF,1):x
return A.ca(x,A.v(B.v,A.F(A.a([A.am(e,g,x,x,x,16),B.b_,new A.bR(1,B.ap,A.d(d,x,1,B.x,x,x,A.ae(x,x,g,x,x,x,x,x,x,x,x,13,x,x,B.q,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),x)],y.p),B.i,x,B.d,B.F,0,x),B.h,x,x,new A.t(f,x,v,w,x,x,B.l),x,44,x,x,x,x,x,x),B.E,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,h,x,x,x,x,x,x,x,x,x,x,x,!1,B.at)},
az7(d,e,f,g,h){return this.az8(d,e,f,g,h,!1)},
aGP(d,e,f){var x=null,w=this.c
w.toString
A.dI(B.L,x,new C.de2(this,d,e,f),x,w,!0,!0,!0,G.dL,x,x,!1,!1,y.H)}}
C.Tp.prototype={
J(){return new C.aji()}}
C.aji.prototype={
gRN(){var x=this.a,w=x.e
return(w==="tese"||w==="ambos")&&x.d.grJ().length!==0},
gRM(){var x,w=this.a,v=w.e
if(!(v==="ementa"||v==="ambos"))return!1
w=w.d
x=w.r
x=x.length!==0?x:w.d
if(x.length===0)return!1
w=new C.caz()
return!J.D(w.$1(x),w.$1(this.a.d.grJ()))},
ga2O(){var x=this.a.e
if(x==="tese")x="Tese"
else x=x==="ementa"?"Ementa":"Inteiro teor"
return x},
a1l(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$a1l=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:s.l(new C.caw(s))
u=4
o=$.b5().b
o===$&&A.e()
o=o.ax
o===$&&A.e()
n=y.N
r=A.K(n,n)
J.bv(r,"titulo",s.a.d.b)
J.bv(r,"categoria",s.a.c.b)
J.bv(r,"tribunal",s.a.c.c)
J.bv(r,"numero_processo",s.a.d.c)
J.bv(r,"situacao",s.a.d.x)
if(s.gRN())J.bv(r,"tese",s.a.d.grJ())
if(s.gRM()){n=s.a.d
m=n.r
n=m.length!==0?m:n.d
J.bv(r,"ementa",n)}J.bv(r,"descricao",s.a.d.gwA())
J.bv(r,"lei",s.a.f)
J.bv(r,"artigo","Art. "+s.a.r)
x=7
return A.b(o.rn("jurisprudencia-explicar",r).aH(0,B.nE),$async$a1l)
case 7:q=e
p=C.dQg(q.a)
if(C.vK(J.w(p,"error")).length!==0){r=A.aX(C.vK(J.w(p,"error")))
throw A.y(r)}if(s.c==null){x=1
break}s.l(new C.cax(s,p))
u=2
x=6
break
case 4:u=3
k=t.pop()
if(s.c==null){x=1
break}s.l(new C.cay(s))
s.c.a0(y.q).f.aQ(A.cZ(null,null,null,null,null,B.t,null,A.d("Falha ao gerar explica\xe7\xe3o",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$a1l,w)},
a_r(){var x=0,w=A.m(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m,l
var $async$a_r=A.i(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
p=t.a
o=p.d.b
o=o.length===0?t.ga2O():o+", "+t.ga2O()
s=A.a([new A.W("Lei",p.f+", Art. "+p.r)],y.L)
p=t.a.d.c
if(p.length!==0)J.bf(s,new A.W("Processo",p))
if(t.a.d.gwA().length!==0)J.bf(s,new A.W("Descri\xe7\xe3o",t.a.d.gwA()))
if(t.gRN())J.bf(s,new A.W("Tese",t.a.d.grJ()))
if(t.gRM()){p=t.a.d
n=p.r
p=n.length!==0?n:p.d
J.bf(s,new A.W("Ementa",p))}p=t.a.d.z
if(p.length!==0)J.bf(s,new A.W("Fonte",p))
r=C.f5s(s,o)
s=t.a
p=s.f
s=s.r
o=A.U('[\\\\/:*?"<>|]',!0,!1,!1,!1)
s=A.a5("Jurisprud\xeancia - "+p+" - Art. "+s+".pdf",o," ")
p=A.U("\\s+",!0,!1,!1,!1)
q=A.a5(s,p," ")
s=$.rY()
p=A.a([Ao.T3(r,"application/pdf",q)],y.S)
o=A.a([q],y.s)
n=t.a
x=6
return A.b(s.hE(0,A5.tJ(o,p,null,"Jurisprud\xeancia, "+n.f+", Art. "+n.r)),$async$a_r)
case 6:v=1
x=5
break
case 3:v=2
l=u.pop()
s=t.c
if(s!=null)s.a0(y.q).f.aQ(A.cZ(null,null,null,null,null,B.t,null,A.d("Falha ao gerar PDF",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
x=5
break
case 2:x=1
break
case 5:return A.k(null,w)
case 1:return A.j(u.at(-1),w)}})
return A.l($async$a_r,w)},
A(d){var x,w,v,u,t,s=this,r=null,q=s.a.d,p=A.ad(d,B.X,y.w).w,o=C.e9o(s.a.c.c),n=A.r(6),m=y.p
n=A.a([o,A.v(r,A.d(s.a.c.b,r,r,r,r,r,T.tt,r,r,r),B.h,r,r,new A.t(B.y,r,r,n,r,r,B.l),r,r,r,r,B.he,r,r,r)],m)
o=q.x
if(o.length!==0){x=B.an.j(0.15)
w=A.r(999)
v=A.ai(B.an.j(0.35),1)
n.push(A.v(r,A.d(o.toUpperCase(),r,r,r,r,r,D.eel,r,r,r),B.h,r,r,new A.t(x,r,v,w,r,r,B.l),r,r,r,r,B.N5,r,r,r))}o=A.cH(B.aH,n,B.b1,r,6,6)
n=q.b
o=A.a([o,B.a_,A.d(n.length===0?s.ga2O():n+", "+s.ga2O(),r,r,r,r,r,A3.Je,r,r,r)],m)
if(q.gwA().length!==0)B.c.v(o,A.a([B.ai,A.d(q.gwA(),r,r,r,r,r,A.ae(r,r,B.f.j(0.8),r,r,r,r,r,r,r,r,14,r,r,r,r,1.5,!0,r,r,r,r,r,r,r,r),r,r,r)],m))
n=q.c
if(n.length!==0)B.c.v(o,A.a([B.ai,A.d(n,r,r,r,r,r,K.fa,r,r,r)],m))
o=A.F(A.a([A.a1(A.x(o,B.n,r,B.d,B.e,0,B.j),1),A.bd(r,r,r,r,Q.eK,r,r,new C.caB(d),r,r,r,"Fechar",r)],m),B.n,r,B.d,B.e,0,r)
n=A.a([],m)
if(s.gRN()){x=s.aLt("Tese")
w=A.r(12)
v=A.ai(E.k1,1)
B.c.v(n,A.a([x,A.v(r,A.d(q.grJ(),r,r,r,r,r,A.ae(r,r,B.f.j(0.9),r,r,r,r,r,r,r,r,15,r,r,r,r,1.65,!0,r,r,r,r,r,r,r,r),r,r,r),B.h,r,r,new A.t(B.y,r,v,w,r,r,B.l),r,r,r,r,B.ad,r,r,r),B.cS],m))}if(s.gRM()){x=s.aLt("Ementa")
w=q.r
w=w.length!==0?w:q.d
B.c.v(n,A.a([x,A.d(w,r,r,r,r,r,A.ae(r,r,B.f.j(0.9),r,r,r,r,r,r,r,r,15,r,r,r,r,1.65,!0,r,r,r,r,r,r,r,r),r,r,r),B.cS],m))}if(!s.gRN()&&!s.gRM())n.push(D.dnJ)
if(s.e||s.d!=null){x=A.F(A.a([D.bui,B.b_,D.etk,B.ah,A.a1(A.E9(B.ar.j(0.35),r,r),1)],m),B.i,r,B.d,B.e,0,r)
w=B.ar.j(0.06)
v=A.r(12)
u=A.ai(B.ar.j(0.35),1)
if(s.e&&s.d==null)t=D.dQg
else{t=s.d
if(t==null)t=""
t=A.d(t,r,r,r,r,r,A.ae(r,r,B.f.j(0.9),r,r,r,r,r,r,r,r,14,r,r,r,r,1.6,!0,r,r,r,r,r,r,r,r),r,r,r)}B.c.v(n,A.a([x,B.a_,A.v(r,t,B.h,r,r,new A.t(w,r,u,v,r,r,B.l),r,r,r,r,B.ad,r,r,r)],m))}n=A.a1(A.bu(!0,r,n,r,r,D.b8c,r,r,B.B,!1),1)
x=A.a([],m)
if(q.z.length!==0)x.push(s.aeA("Abrir no site",H.hA,new C.caC(q)))
x.push(s.aeA("Baixar PDF",Au.ri,s.gbiH()))
x.push(s.ax8("Explicar",B.fW,s.e?r:s.gbtx(),B.ma,B.be))
x.push(s.aeA("Copiar tudo",M.mn,new C.caD(s,q,d)))
return new A.a9(r,p.a.b*0.9,A.x(A.a([new A.B(D.a1B,o,r),E.p4,n,A.v(r,A.cH(B.aH,x,B.b1,r,8,8),B.h,r,r,D.XK,r,r,r,r,B.bc,r,r,r)],m),B.i,r,B.d,B.e,0,B.j),r)},
aLt(d){var x=null
return new A.B(B.bm,A.F(A.a([A.d(d.toUpperCase(),x,x,x,x,x,D.e8p,x,x,x),B.ah,D.a2m],y.p),B.i,x,B.d,B.e,0,x),x)},
ax8(d,e,f,g,h){var x=null,w=h==null,v=w?B.K:h,u=A.r(10)
w=w?A.ai(D.xF,1):x
return A.ca(x,A.v(B.v,A.F(A.a([A.am(e,g,x,x,x,16),B.b_,A.d(d,x,x,x,x,x,A.ae(x,x,g,x,x,x,x,x,x,x,x,13.5,x,x,B.q,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],y.p),B.i,x,B.d,B.F,0,x),B.h,x,D.aJr,new A.t(v,x,w,u,x,x,B.l),x,44,x,x,B.nI,x,x,x),B.E,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,x,x,x,x,x,!1,B.at)},
aeA(d,e,f){return this.ax8(d,e,f,B.f,null)}}
C.LQ.prototype={
J(){return new C.b0T(A.as(y.N))}}
C.b0T.prototype={
a1(){this.a7()
this.nr()},
nr(){var x=0,w=A.m(y.H),v=1,u=[],t=this,s,r,q,p,o,n
var $async$nr=A.i(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
t.a.toString
r=$.b5().b
r===$&&A.e()
n=J
x=6
return A.b(C.Hr(r.a3("jurisprudencia_prontas").aB(0,"*").ab("tribunal",t.a.c.toUpperCase()).cl(0,"ramo",!0).cl(0,"assunto",!0).cl(0,"ordem",!0).cl(0,"titulo",!0)),$async$nr)
case 6:r=n.bI(e,C.f40(),y.k)
r=A.I(r,r.$ti.i("at.E"))
q=r
s=q
if(t.c!=null)t.l(new C.dtC(t,s))
v=1
x=5
break
case 3:v=2
o=u.pop()
if(t.c!=null)t.l(new C.dtD(t))
x=5
break
case 2:x=1
break
case 5:return A.k(null,w)
case 1:return A.j(u.at(-1),w)}})
return A.l($async$nr,w)},
A(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=A.ad(d,B.X,y.w).w.a.a>=1024?56:16,m=p.a.c.toUpperCase()==="STF"?D.dHu:D.dHT,l=B.b.q(p.e).toLowerCase(),k=p.d
if(k==null)k=D.cBm
k=J.bM(k,new C.dtJ(l))
x=A.I(k,k.$ti.i("L.E"))
w=C.eZA(x)
k=p.a.c
v=B.f.j(0.95)
u=A.r(999)
t=y.p
k=C.eq2(A.v(o,A.F(A.a([A.am(B.cW,B.nl.j(0.7),o,o,o,18),A.a1(A.d5(o,B.u,!1,o,!0,B.t,o,A.d7(),o,o,o,o,o,o,2,A.en(o,B.jV,o,D.a0X,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.ae(o,o,B.nl.j(0.5),o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),"Buscar tema ou ramo",o,o,o,o,o,o,o,o,o,o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.E,!0,o,o,!0,o,!1,o,B.aT,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,new C.dtK(p),o,o,o,!1,o,o,!1,o,!0,o,B.ao,o,o,o,o,o,o,o,o,o,o,o,D.e6_,!0,B.ag,o,B.b0,o,o,o,o),1)],t),B.i,o,B.d,B.e,0,o),B.h,o,o,new A.t(v,o,o,u,o,o,B.l),o,o,o,o,B.cg,o,o,o),d,"Cole\xe7\xf5es",B.dX,o,!1,m.b,m.a.toUpperCase(),k.toUpperCase())
if(p.d==null)v=D.dnb
else if(w.length===0){v=A.r(16)
u=A.ai(D.xF,1)
v=A.v(o,A.x(A.a([D.erg,B.ai,A.d("A cole\xe7\xe3o de "+p.a.c.toUpperCase()+" ainda n\xe3o foi importada. Pe\xe7a ao administrador para rodar a importa\xe7\xe3o.",o,o,o,o,o,K.fa,B.I,o,o)],t),B.i,o,B.d,B.e,0,B.j),B.h,o,o,new A.t(o,o,u,v,o,o,B.l),o,o,o,o,B.c7,o,o,o)}else{v=A.a([],t)
for(u=w.length,s=l.length!==0,r=0;r<w.length;w.length===u||(0,A.J)(w),++r){q=w[r]
B.c.v(v,A.a([p.bwM(q.a,q.b,s),B.z],t))}v=A.x(v,B.i,o,B.d,B.e,0,B.j)}return A.bD(o,B.L,A.bu(!0,o,A.a([k,new A.B(new A.P(n,24,n,0),A.aP(new A.b6(Y.oC,v,o),o,o,o),o)],t),o,o,D.N_,o,o,B.B,!1),o,o,o)},
bwM(d,e,f){var x,w,v,u=null,t=f||this.f.k(0,d),s=A.r(16),r=A.ai(E.k1,1),q=A.d(d,u,u,u,u,u,B.h5,u,u,u),p=J.S(e),o=p.gD(e),n=p.gD(e)===1?"":"s",m=y.p
n=A.a1(A.x(A.a([q,B.aO,A.d(""+o+" tema"+n,u,u,u,u,u,W.mY,u,u,u)],m),B.n,u,B.d,B.e,0,B.j),1)
q=A.a([A.ca(u,new A.B(B.fT,A.F(A.a([n,A.am(t?Ah.OB:Ai.ph,B.a4,u,u,u,18)],m),B.i,u,B.d,B.e,0,u),u),B.E,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.dtG(this,d),u,u,u,u,u,u,u,u,u,u,u,!1,B.at)],m)
if(t){o=A.a([E.p4],m)
for(x=0;x<p.gD(e);++x){n=A.a([],m)
if(p.h(e,x).d.length!==0){w=p.h(e,x)
v=B.an.j(0.85)
n.push(A.d(w.d.toUpperCase(),u,u,u,u,u,new A.u(!0,v,u,u,u,u,10.5,B.V,u,0.8,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),u,u,u))}n.push(A.d(p.h(e,x).e,u,u,u,u,u,B.J1,u,u,u))
n=A.a([A.ca(u,new A.B(Aq.ed,A.F(A.a([new A.aQ(1,B.P,A.x(n,B.n,u,B.d,B.e,0,B.j),u),F.EU],m),B.i,u,B.d,B.e,0,u),u),B.E,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.dtH(this,e,x),u,u,u,u,u,u,u,u,u,u,u,!1,B.at)],m)
if(x<p.gD(e)-1)n.push(D.b42)
B.c.v(o,n)}B.c.v(q,o)}return A.v(u,A.x(q,B.i,u,B.d,B.e,0,B.j),B.h,u,u,new A.t(B.y,u,r,s,u,u,B.l),u,u,u,u,u,u,u,u)}}
C.Sf.prototype={
J(){return new C.b0S()}}
C.b0S.prototype={
a1(){var x=this
x.a7()
x.d=x.a.e
x.a08()},
a08(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$a08=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.d!=null){s.e=!1
s.BX(!1)
x=1
break}u=4
q={}
q.a=null
s.a.toString
p=$.b5().b
p===$&&A.e()
p=p.a3("jurisprudencia_prontas").aB(0,"*")
o=s.a.d
x=7
return A.b(C.Hr(p.ab("slug",A.kU(o,0,o.length,B.aY,!1)).bH(1)),$async$a08)
case 7:n=e
r=n
if(J.ch(r))q.a=C.eiv(J.eL(r))
if(s.c==null){x=1
break}s.l(new C.dtv(q,s))
if(q.a!=null)s.BX(!1)
u=2
x=6
break
case 4:u=3
l=t.pop()
if(s.c!=null)s.l(new C.dtw(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$a08,w)},
BX(d){return this.bm_(d)},
bm_(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$BX=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=s.d
if(p==null){x=1
break}s.l(new C.dts(s))
u=4
s.a.toString
x=7
return A.b(s.ZO(p,d),$async$BX)
case 7:r=f
if(s.c==null){x=1
break}s.l(new C.dtt(s,r))
u=2
x=6
break
case 4:u=3
o=t.pop()
if(s.c==null){x=1
break}s.l(new C.dtu(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$BX,w)},
ZO(d,e){return this.beL(d,e)},
beL(a0,a1){var x=0,w=A.m(y.T),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$ZO=A.i(function(a2,a3){if(a2===1)return A.j(a3,w)
for(;;)switch(x){case 0:e=$.b5().b
e===$&&A.e()
e=e.ax
e===$&&A.e()
u=y.N
d=C
x=3
return A.b(e.rn("jurisprudencia-prontas-scrape",A.a6(["pesquisa_id",a0.a,"force",a1],u,y.K)).aH(0,B.nE),$async$ZO)
case 3:t=d.dQg(a3.a)
e=A.a([],y.C)
s=y.g.a(t.h(0,"acordaos"))
s=J.ag(s==null?B.d5:s)
r=y.f
q=y.z
while(s.t()){p=s.gC(s)
if(r.b(p)){o=J.cL(p,u,q)
n=o.h(0,"id")
if(n!=null)B.b.q(J.a0(n))
n=o.h(0,"ordem")
if(typeof n=="number")B.k.aa(n)
else{n=n==null?null:B.b.q(J.a0(n))
A.bb(n==null?"":n,null)}n=o.h(0,"titulo")
n=n==null?null:B.b.q(J.a0(n))
if(n==null)n=""
m=o.h(0,"orgao")
m=m==null?null:B.b.q(J.a0(m))
if(m==null)m=""
l=o.h(0,"relator")
l=l==null?null:B.b.q(J.a0(l))
if(l==null)l=""
k=o.h(0,"data_julgamento")
k=k==null?null:B.b.q(J.a0(k))
if(k==null)k=""
j=o.h(0,"data_publicacao")
if(j!=null)B.b.q(J.a0(j))
j=o.h(0,"ementa")
j=j==null?null:B.b.q(J.a0(j))
if(j==null)j=""
i=o.h(0,"url_inteiro_teor")
i=i==null?null:B.b.q(J.a0(i))
if(i==null)i=""
h=o.h(0,"observacao")
h=h==null?null:B.b.q(J.a0(h))
if(h==null)h=""
g=o.h(0,"url_pdf")
g=g==null?null:B.b.q(J.a0(g))
if(g==null)g=""
f=o.h(0,"ementa_refinada")
f=f==null?null:B.b.q(J.a0(f))
if(f==null)f=""
o=o.h(0,"observacao_refinada")
o=o==null?null:B.b.q(J.a0(o))
e.push(new C.a5O(n,m,l,k,j,i,h,g,f,o==null?"":o))}}v=e
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$ZO,w)},
A(d){var x,w,v=this,u=null,t=A.ad(d,B.X,y.w).w.a.a>=1024?56:16,s=v.d,r=v.a.c,q=s==null,p=q?u:s.e
if(p==null)p=""
if(q)x=""
else{x=s.c
w=s.d
x=(x+(w.length!==0?" \xb7 "+w:"")).toUpperCase()}q=q?u:new C.dtB(v)
return A.bD(u,B.L,A.bu(!0,u,A.a([C.eq2(u,d,"Pesquisa Pronta",B.dX,q,v.r,x,p,r.toUpperCase()),new A.B(new A.P(t,24,t,0),A.aP(new A.b6(Ap.XB,v.bE7(s),u),u,u,u),u)],y.p),u,u,D.N_,u,u,B.B,!1),u,u,u)},
bE7(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null
if(m.e)return D.dmX
if(d==null){x=A.r(16)
return A.v(l,D.b_w,B.h,l,l,new A.t(l,l,A.ai(D.xF,1),x,l,l,B.l),l,l,l,l,B.c7,l,l,l)}w=m.f
x=d.c
v=d.d
u=y.p
v=A.a([D.buW,B.b_,A.a1(A.d(x+(v.length!==0?" \xb7 "+v:""),l,l,l,l,l,W.mY,l,l,l),1)],u)
x=w!=null
if(x){t=J.S(w)
s=t.gD(w)
t=t.gD(w)===1?"":"S"
v.push(A.d(""+s+" AC\xd3RD\xc3O"+t,l,l,l,l,l,D.UI,l,l,l))}v=A.a([A.F(v,B.i,l,B.d,B.e,0,l),B.a8],u)
if(x)x=m.r&&J.bG(w)
else x=!0
if(x)v.push(new A.B(U.qX,A.F(A.a([D.TS,B.ah,A.d("Buscando ac\xf3rd\xe3os no "+m.a.c.toUpperCase()+"\u2026",l,l,l,l,l,S.mX,l,l,l)],u),B.i,l,B.aq,B.e,0,l),l))
else if(m.w!=null){x=B.cw.j(0.1)
t=A.r(16)
s=A.ai(B.cw.j(0.4),1)
r=m.w
r.toString
v.push(A.v(l,A.x(A.a([D.elK,B.aa,A.d(r,l,l,l,l,l,B.bz,l,l,l),B.z,m.azg("Tentar novamente",I.hf,new C.dtx(m))],u),B.n,l,B.d,B.e,0,B.j),B.h,l,l,new A.t(x,l,s,t,l,l,B.l),l,l,l,l,B.ad,l,l,l))}else{x=J.S(w)
if(x.gae(w)){x=A.r(16)
t=A.ai(D.xF,1)
v.push(A.v(l,A.x(A.a([D.eji,B.ai,D.evS,B.a8,m.azg("Abrir no "+m.a.c.toUpperCase(),H.hA,new C.dty(d))],u),B.i,l,B.d,B.e,0,B.j),B.h,l,l,new A.t(l,l,t,x,l,l,B.l),l,l,l,l,B.c7,l,l,l))}else{t=A.r(16)
s=A.ai(D.oY,1)
r=A.a([],u)
for(q=0;q<x.gD(w);++q){p=A.a([A.d(x.h(w,q).c,l,1,B.x,l,l,B.iC,l,l,l)],u)
if(x.h(w,q).e.length!==0||x.h(w,q).f.length!==0){o=A.a([],u)
if(x.h(w,q).e.length!==0){n=x.h(w,q)
o.push(A.F(A.a([A.am(B.k7,B.a4,l,l,l,11),B.bC,A.d(n.e,l,l,l,l,l,F.AY,l,l,l)],u),B.i,l,B.d,B.F,0,l))}if(x.h(w,q).f.length!==0){n=x.h(w,q)
o.push(A.F(A.a([A.am(Z.rh,B.a4,l,l,l,11),B.bC,A.d(n.f,l,l,l,l,l,F.AY,l,l,l)],u),B.i,l,B.d,B.F,0,l))}B.c.v(p,A.a([B.aa,new A.nS(B.aH,10,0,B.b1,o,l)],u))}p=A.a([A.ca(l,new A.B(B.hy,A.F(A.a([new A.aQ(1,B.P,A.x(p,B.n,l,B.d,B.e,0,B.j),l),F.EU],u),B.n,l,B.d,B.e,0,l),l),B.E,!1,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new C.dtz(m,w,q),l,l,l,l,l,l,l,l,l,l,l,!1,B.at)],u)
if(q<x.gD(w)-1)p.push(E.p4)
B.c.v(r,p)}x=A.v(l,A.x(r,B.i,l,B.d,B.e,0,B.j),B.h,l,l,new A.t(B.y,l,s,t,l,l,B.l),l,l,l,l,l,l,l,l)
t=A.r(16)
s=A.ai(D.oY,1)
B.c.v(v,A.a([x,B.z,A.ca(l,A.v(B.v,A.F(A.a([D.bvP,B.N,new A.bR(1,B.ap,A.d("VER TUDO NO PORTAL OFICIAL DO "+m.a.c.toUpperCase(),l,1,B.x,l,l,R.UO,l,l,l),l)],u),B.i,l,B.d,B.F,0,l),B.h,l,l,new A.t(l,l,s,t,l,l,B.l),l,l,l,l,B.fT,l,l,l),B.E,!1,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new C.dtA(d),l,l,l,l,l,l,l,l,l,l,l,!1,B.at)],u))}}return A.x(v,B.n,l,B.d,B.e,0,B.j)},
azg(d,e,f){var x=null,w=A.r(999)
return A.ca(x,A.v(x,A.F(A.a([A.am(e,B.f,x,x,x,13),B.b_,A.d(d.toUpperCase(),x,x,x,x,x,B.axy,x,x,x)],y.p),B.i,x,B.d,B.F,0,x),B.h,x,x,new A.t(B.jq,x,x,w,x,x,B.l),x,x,x,x,B.qZ,x,x,x),B.E,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,x,x,x,x,x,!1,B.at)},
bcJ(d){var x=null,w=this.c
w.toString
A.dI(B.L,x,new C.dtr(d),x,w,!0,!0,!0,G.dL,x,x,!1,!1,y.H)}}
C.Tn.prototype={
J(){return new C.ajf()}}
C.ajf.prototype={
gaeD(){var x=this.d
return x===$?this.d=this.a.c:x},
PK(d){return this.bpq(d)},
bpq(d){var x=0,w=A.m(y.H),v,u=this,t,s,r
var $async$PK=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:t=C.euz(u.gaeD())
s=A.a2(d)
r=new A.eT(new A.V(d,new C.c9S(t),s.i("V<1>")),new C.c9T(t),s.i("eT<1,c>")).a5(0,"\n\n---\n\n")
if(r.length===0){u.c.a0(y.q).f.aQ(A.cZ(null,null,null,null,null,B.t,null,A.d("Nada dispon\xedvel para copiar",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
x=1
break}s=u.c
s.toString
x=3
return A.b(C.aua(s,r),$async$PK)
case 3:case 1:return A.k(v,w)}})
return A.l($async$PK,w)},
bdi(){var x,w,v,u,t,s,r=null,q=C.euz(this.gaeD()),p=y.N,o=y.v,n=A.K(p,o)
for(x=["ementa","tema","tese"],w=x.length,v=0;v<w;++v){u=x[v]
t=q.h(0,u)
n.n(0,u,(t==null?"":t).length!==0)}s=A.a6(["ementa",!1,"tema",!1,"tese",!1],p,o)
p=this.c
p.toString
A.dI(B.L,r,new C.c9R(this,n,s),r,p,!0,!0,!0,G.dL,r,r,!1,!1,y.H)},
A(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gaeD(),n=o.Q,m=n.length!==0
n=m?n:o.w
x=o.as
x=x.length!==0?x:o.y
w=A.ad(d,B.X,y.w).w
v=A.d(o.c,p,p,p,p,p,L.ex,p,p,p)
u=y.p
t=A.a([],u)
s=o.d
if(s.length!==0)t.push(q.aj8(Af.nP,s))
s=o.e
if(s.length!==0)t.push(q.aj8(B.k7,s))
s=o.f
if(s.length!==0)t.push(q.aj8(Z.rh,s))
v=A.x(A.a([v,B.M,A.cH(B.aH,t,B.b1,p,4,12)],u),B.n,p,B.d,B.e,0,B.j)
t=A.a([],u)
if(n.length!==0)t.push(q.ayU("Ementa",n,m?"Refinado por IA":p))
if(x.length!==0)B.c.v(t,A.a([B.a8,q.biZ("Observa\xe7\xe3o",x)],u))
m=A.a1(A.bu(!0,p,t,p,p,D.b88,p,p,B.B,!1),1)
t=o.x
s=A.a1(q.aez("Inteiro teor",B.bW,B.jq,B.f,t.length===0?p:new C.c9U(o)),1)
r=o.z
return new A.a9(p,w.a.b*0.85,A.x(A.a([new A.B(Ae.Nu,v,p),E.p4,m,A.v(p,A.F(A.a([s,B.N,A.a1(q.aez("Baixar PDF",Ag.OX,B.cw,B.f,(r.length!==0?r:t).length===0?p:new C.c9V(o)),1),B.N,A.a1(q.aez("Copiar",M.mn,B.ar,B.C,q.gbdh()),1)],u),B.i,p,B.d,B.e,0,p),B.h,p,p,D.XK,p,p,p,p,B.mi,p,p,p)],u),B.i,p,B.d,B.e,0,B.j),p)},
aj8(d,e){var x=null
return A.F(A.a([A.am(d,B.a4,x,x,x,12),B.bC,A.d(e,x,x,x,x,x,B.dF,x,x,x)],y.p),B.i,x,B.d,B.F,0,x)},
ayU(d,e,f){var x,w,v=null,u=A.r(16),t=A.ai(E.k1,1),s=y.p,r=A.a([A.d(d.toUpperCase(),v,v,v,v,v,D.UI,v,v,v),B.bJ],s)
if(f!=null){x=B.an.j(0.15)
w=A.r(999)
r.push(A.v(v,A.F(A.a([D.byE,B.bC,A.d(f.toUpperCase(),v,v,v,v,v,D.e3y,v,v,v)],s),B.i,v,B.d,B.F,0,v),B.h,v,v,new A.t(x,v,v,w,v,v,B.l),v,v,v,v,B.he,v,v,v))}return A.v(v,A.x(A.a([A.F(r,B.i,v,B.d,B.e,0,v),B.M,C.f99(e)],s),B.n,v,B.d,B.e,0,B.j),B.h,v,v,new A.t(B.y,v,t,u,v,v,B.l),v,v,v,v,B.ad,v,v,v)},
biZ(d,e){return this.ayU(d,e,null)},
aez(d,e,f,g,h){var x=null,w=h==null,v=w?D.a_k:f,u=A.r(16),t=A.am(e,w?B.a4:g,x,x,x,16)
return A.ca(x,A.v(x,A.x(A.a([t,B.aa,A.d(d.toUpperCase(),x,x,x,x,x,A.ae(x,x,w?B.a4:g,x,x,x,x,x,x,x,x,10,x,x,B.V,x,x,!0,x,0.8,x,x,x,x,x,x),x,x,x)],y.p),B.i,x,B.d,B.F,0,B.j),B.h,x,x,new A.t(v,x,x,u,x,x,B.l),x,x,x,x,B.mg,x,x,x),B.E,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,h,x,x,x,x,x,x,x,x,x,x,x,!1,B.at)}}
C.M4.prototype={
J(){return new C.b19()}}
C.b19.prototype={
a1(){this.a7()
this.nr()},
nr(){var x=0,w=A.m(y.H),v=1,u=[],t=this,s,r,q,p,o,n
var $async$nr=A.i(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
t.a.toString
r=$.b5().b
r===$&&A.e()
n=J
x=6
return A.b(C.Hr(r.a3("jurisprudencia_teses_edicoes").aB(0,"id, tribunal, edicao, titulo, ramo, data_publicacao, total_teses").ab("tribunal",t.a.c.toUpperCase()).cl(0,"edicao",!1)),$async$nr)
case 6:r=n.bI(e,C.f41(),y.y)
r=A.I(r,r.$ti.i("at.E"))
q=r
s=q
if(t.c!=null)t.l(new C.dF8(t,s))
v=1
x=5
break
case 3:v=2
o=u.pop()
if(t.c!=null)t.l(new C.dF9(t))
x=5
break
case 2:x=1
break
case 5:return A.k(null,w)
case 1:return A.j(u.at(-1),w)}})
return A.l($async$nr,w)},
A(d){var x,w,v,u,t,s,r,q=this,p=null,o=y.w,n=A.ad(d,B.X,o).w.a.a>=1024,m=n?56:16,l=B.b.q(q.e),k=q.d
if(k==null)k=D.cBj
l=J.bM(k,new C.dFc(l.toLowerCase()))
x=A.I(l,l.$ti.i("L.E"))
l=q.a.c.toUpperCase()==="STJ"?D.a7b:D.aah
o=A.ad(d,B.bw,o).w
k=y.p
w=A.F(A.a([new A.dV(new C.dFd(d),"Voltar",p),A.a1(A.x(A.a([A.d("JURISPRUD\xcaNCIA",p,p,p,p,p,A.ae(p,p,B.f.j(0.7),p,p,p,p,p,p,p,p,10,p,p,p,p,p,!0,p,2.4,p,p,p,p,p,p),p,p,p),A.d("TESES DO "+q.a.c.toUpperCase(),p,p,p,p,p,D.axO,p,p,p)],k),B.i,p,B.d,B.e,0,B.j),1),A7.od],k),B.i,p,B.d,B.e,0,p)
v=B.f.j(0.15)
u=A.r(16)
t=A.ai(B.f.j(0.25),1)
s=q.a.c
v=A.v(p,A.am(s.toUpperCase()==="STJ"?B.c8:B.eg,B.f,p,p,p,32),B.h,p,p,new A.t(v,p,t,u,p,p,B.l),p,64,p,p,p,p,p,64)
u=s.toUpperCase()==="STJ"?"Superior Tribunal de Justi\xe7a, teses consolidadas por edi\xe7\xe3o":"Supremo Tribunal Federal, teses consolidadas por edi\xe7\xe3o"
u=A.d(u,p,p,p,p,p,A.ae(p,p,B.f.j(0.85),p,p,p,p,p,p,p,p,14,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),B.I,p,p)
t=B.f.j(0.95)
s=A.r(999)
l=A.v(p,A.x(A.a([new A.B(new A.P(16,o.r.b+12,16,8),w,p),new A.B(D.a1P,A.x(A.a([v,B.J,D.emV,B.aa,u,B.aR,new A.b6(A1.tW,A.v(p,A.F(A.a([A.am(B.cW,B.C.j(0.6),p,p,p,18),A.a1(A.d5(p,B.u,!1,p,!0,B.t,p,A.d7(),p,p,p,p,p,p,2,A.en(p,B.jV,p,D.a0X,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,A.ae(p,p,B.C.j(0.5),p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),"Buscar edi\xe7\xe3o ou ramo do direito",p,p,p,p,p,p,p,p,p,p,!0,!0,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),B.E,!0,p,p,!0,p,!1,p,B.aT,p,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,new C.dFe(q),p,p,p,!1,p,p,!1,p,!0,p,B.ao,p,p,p,p,p,p,p,p,p,p,p,D.e1T,!0,B.ag,p,B.b0,p,p,p,p),1)],k),B.i,p,B.d,B.e,0,p),B.h,p,p,new A.t(t,p,p,s,p,p,B.l),p,p,p,p,B.cg,p,p,p),p)],k),B.i,p,B.d,B.e,0,B.j),p)],k),B.i,p,B.d,B.e,0,B.j),B.h,p,p,new A.t(p,p,p,D.aI9,p,new A.aZ(B.aI,B.b2,B.O,l,B.dJ,p),B.l),p,p,p,p,p,p,p,p)
if(q.d==null)o=D.dme
else if(x.length===0)o=D.dn6
else if(n){o=A.a([],k)
for(w=x.length,r=0;r<x.length;x.length===w||(0,A.J)(x),++r)o.push(q.aA4(x[r]))
o=A2.uL(4.6,o,2,14,p,p,14,B.d6,!0)}else{o=A.a([],k)
for(w=x.length,r=0;r<x.length;x.length===w||(0,A.J)(x),++r)B.c.v(o,A.a([q.aA4(x[r]),B.z],k))
o=A.x(o,B.i,p,B.d,B.e,0,B.j)}return A.bD(p,B.L,A.bu(!0,p,A.a([l,new A.B(new A.P(m,24,m,0),A.aP(new A.b6(A6.BQ,o,p),p,p,p),p)],k),p,p,D.N_,p,p,B.B,!1),p,p,p)},
aA4(d){var x,w,v=null,u=A.r(16),t=A.ai(E.k1,1),s=this.a.c.toUpperCase()==="STJ"?D.a7b:D.aah,r=B.C.j(0.6),q=A.r(4),p=y.p
s=A.v(v,new A.aK(B.Q,v,B.Y,B.t,A.a([D.aS6,A.b8(6,A.v(v,A.d("n. "+d.c,v,v,v,v,v,B.awj,v,v,v),B.h,v,v,new A.t(r,v,v,q,v,v,B.l),v,v,v,v,B.r3,v,v,v),v,v,6,v,v,v)],p),v),B.h,v,v,new A.t(v,v,v,Aj.xb,v,new A.aZ(B.aI,B.b2,B.O,s,v,v),B.l),v,86,v,v,v,v,v,82)
q=A.d(d.d,v,2,B.x,v,v,D.e3u,v,v,v)
r=d.e
r=r.length!==0?r+" \xb7 ":""
x=d.r
w=x===1?"":"s"
return A.ca(v,A.v(v,A.F(A.a([s,A.a1(new A.B(Ak.N9,A.x(A.a([q,B.aa,A.d(r+x+" tese"+w,v,1,B.x,v,v,B.bz,v,v,v)],p),B.n,v,B.aq,B.e,0,B.j),v),1),A.v(v,D.bAi,B.h,v,v,new A.t(B.y,v,A.ai(D.oY,1),v,v,v,B.af),v,36,v,A4.yg,v,v,v,36)],p),B.i,v,B.d,B.e,0,v),B.h,v,v,new A.t(B.y,v,t,u,v,v,B.l),v,v,v,v,v,v,v,v),B.E,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,new C.dFa(this,d),v,v,v,v,v,v,v,v,v,v,v,!1,B.at)},
bdo(d){var x=null,w=this.c
w.toString
A.dI(B.L,x,new C.dF7(this,d),x,w,!0,!0,!0,G.dL,x,x,!1,!1,y.H)}}
C.TL.prototype={
J(){return new C.aRt()}}
C.aRt.prototype={
a1(){this.a7()
this.nr()},
nr(){var x=0,w=A.m(y.H),v=1,u=[],t=this,s,r,q,p,o,n
var $async$nr=A.i(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
t.a.toString
r=$.b5().b
r===$&&A.e()
n=J
x=6
return A.b(C.Hr(r.a3("jurisprudencia_teses_itens").aB(0,"id, edicao_id, edicao, numero, tese, julgados").ab("tribunal",t.a.c).ab("edicao",t.a.d.c).cl(0,"numero",!0)),$async$nr)
case 6:r=n.bI(e,C.f42(),y.W)
r=A.I(r,r.$ti.i("at.E"))
q=r
s=q
if(t.c!=null)t.l(new C.ckg(t,s))
v=1
x=5
break
case 3:v=2
o=u.pop()
if(t.c!=null)t.l(new C.ckh(t))
x=5
break
case 2:x=1
break
case 5:return A.k(null,w)
case 1:return A.j(u.at(-1),w)}})
return A.l($async$nr,w)},
A(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.a.d,n=B.b.q(q.e),m=q.d
if(m==null)m=D.cBl
n=J.bM(m,new C.ckj(n.toLowerCase()))
x=A.I(n,n.$ti.i("L.E"))
n=A.ad(d,B.X,y.w).w
m=A.bd(p,p,p,p,Q.eK,p,p,new C.ckk(d),p,p,p,"Fechar",p)
w=o.e
w=w.length!==0?" \xb7 "+w.toUpperCase():""
v=y.p
w=A.a1(A.x(A.a([A.d("EDI\xc7\xc3O N. "+o.c+w,p,1,B.x,p,p,An.UL,p,p,p),A.d(o.d,p,1,B.x,p,p,L.ex,p,p,p)],v),B.n,p,B.d,B.e,0,B.j),1)
u=q.a.e.j(0.15)
t=A.r(999)
s=A.ai(q.a.e.j(0.4),1)
t=A.F(A.a([m,w,A.v(p,A.d(""+o.r+" teses",p,p,p,p,p,A.ae(p,p,q.a.e,p,p,p,p,p,p,p,p,11,p,p,B.q,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),B.h,p,p,new A.t(u,p,s,t,p,p,B.l),p,p,p,p,B.fS,p,p,p)],v),B.i,p,B.d,B.e,0,p)
s=A.ae(p,p,B.f.j(0.45),p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p)
s=A.x(A.a([t,B.z,A.d5(p,B.u,!1,p,!0,B.t,p,A.d7(),p,p,p,p,p,p,2,A.en(p,new A.cb(4,A.r(999),D.BL),p,B.mg,p,p,p,p,!0,new A.cb(4,A.r(999),D.BL),p,p,p,p,p,B.y,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,s,"Buscar nesta edi\xe7\xe3o\u2026",p,p,p,p,p,p,p,p,p,p,!0,!0,!1,p,D.a4G,p,p,p,p,p,p,p,p,p,p,p,p,p),B.E,!0,p,p,!0,p,!1,p,B.aT,p,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,new C.ckl(q),p,p,p,!1,p,p,!1,p,!0,p,B.ao,p,p,p,p,p,p,p,p,p,p,p,B.l5,!0,B.ag,p,B.b0,p,p,p,p)],v),B.i,p,B.d,B.e,0,B.j)
if(q.d==null)m=D.YL
else if(x.length===0)m=D.aRn
else{m=A.a([],v)
for(w=x.length,r=0;r<x.length;x.length===w||(0,A.J)(x),++r)B.c.v(m,A.a([new C.aiB(x[r],q.a.e,p),B.M],v))
m=A.bu(!0,p,m,p,p,D.b64,p,p,B.B,!1)}return new A.a9(p,n.a.b*0.92,A.x(A.a([new A.B(Am.a1j,s,p),E.p4,A.a1(m,1)],v),B.i,p,B.d,B.e,0,B.j),p)}}
C.aiB.prototype={
J(){return new C.aND()}}
C.aND.prototype={
A(d){var x,w,v,u,t=this,s=null,r=t.a,q=r.c,p=A.r(12),o=A.ai(E.k1,1)
r=A.d(B.b.aP(B.m.p(q.c),2,"0"),s,s,s,s,s,A.ae(s,s,r.d,s,s,s,s,s,s,s,s,11,s,s,B.q,s,s,!0,s,s,s,s,s,s,s,s),s,s,s)
x=A.a1(A.d(q.d,s,s,s,s,s,D.e1S,s,s,s),1)
w=t.e
v=w?B.dI:M.mn
u=y.p
v=A.a([A.F(A.a([new A.B(Al.iP,r,s),B.ah,x,B.b_,A.ca(s,A.v(s,A.am(v,w?B.an:B.f,s,s,s,14),B.h,s,s,B.XN,s,32,s,s,s,s,s,32),B.E,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new C.c6V(t,q),s,s,s,s,s,s,s,s,s,s,s,!1,B.at)],u),B.n,s,B.d,B.e,0,s)],u)
r=q.e
if(r.length!==0){x=t.d?"Ocultar julgados":"Ver julgados"
x=A.a([B.M,A.ca(s,A.d(x.toUpperCase(),s,s,s,s,s,R.q4,s,s,s),B.E,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new C.c6W(t),s,s,s,s,s,s,s,s,s,s,s,!1,B.at)],u)
if(t.d)B.c.v(x,A.a([B.M,E.p4,B.M,A.d(r,s,s,s,s,s,Ac.ay_,s,s,s)],u))
B.c.v(v,x)}return A.v(s,A.x(v,B.n,s,B.d,B.e,0,B.j),B.h,s,s,new A.t(B.y,s,o,p,s,s,B.l),s,s,s,s,B.bc,s,s,s)}}
var z=a.updateTypes(["C(wr)","aa<~>()","O<v5>()","C(Jq)","p(p,wr)","c(wr)","c(Jq)","Tp(A)","C(v5)","Sf(A)","Tn(A)","~()","C(Gr)","TL(A)","C(Gs)","v5(X<c,@>)","Gr(X<c,@>)","Gs(X<c,@>)"])
C.bsn.prototype={
$1(d){return d.length!==0},
$S:1}
C.e_b.prototype={
$1(d){return d.length!==0},
$S:1}
C.e_c.prototype={
$1(d){var x=A.U("^[A-Z0-9]{2,6}$",!0,!1,!1,!1)
return x.b.test(d)},
$S:1}
C.e_d.prototype={
$1(d){return A.h5(d.toLowerCase(),A.U("(^|\\s|-)([a-z\xe0-\xff])",!0,!1,!1,!1),new C.e_e(),null)},
$S:7}
C.e_e.prototype={
$1(d){return A.n(d.dB(1))+d.dB(2).toUpperCase()},
$S:13}
C.dSL.prototype={
$0(){return A.a([],y.B)},
$S:z+2}
C.e1n.prototype={
$1(d){var x=d.dB(1)
x.toString
return x},
$S:13}
C.e_P.prototype={
$1(d){var x=A.a5(d,"\\","\\\\")
x=A.a5(x,"(","\\(")
return A.a5(x,")","\\)")},
$S:7}
C.e_Q.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=A.a([],y.s)
for(x=d.split("\n"),w=x.length,v=0;v<x.length;x.length===w||(0,A.J)(x),++v){for(u=B.b.dv(x[v],A.U("\\s+",!0,!1,!1,!1)),t=u.length,s="",r=0;r<u.length;u.length===t||(0,A.J)(u),++r){q=u[r]
if(q.length===0)continue
if(s.length===0)s=q
else{p=s+" "+q
if(p.length<=e)s=p
else{o.push(s)
s=q}}}o.push(s)}return o},
$S:534}
C.de7.prototype={
$0(){var x=this.a
if(this.b)x.r=!0
else x.f=!0
x.e=null},
$S:0}
C.de8.prototype={
$0(){var x,w=this.a,v=this.b
w.d=v
x=A.cw(v.e,y.N)
w.y=x
w.r=w.f=!1},
$S:0}
C.de9.prototype={
$0(){var x=this.a
x.e=this.b
x.r=x.f=!1},
$S:0}
C.deu.prototype={
$1(d){var x=this.a
if(x.bup(d))x=x.w!=="favoritos"||x.y.k(0,d.a)
else x=!1
return x},
$S:z+3}
C.dev.prototype={
$1(d){return d.d.length!==0},
$S:z+0}
C.de3.prototype={
$0(){return this.a.y.I(0,this.b.a)},
$S:0}
C.de4.prototype={
$0(){return this.a.y.E(0,this.b.a)},
$S:0}
C.de6.prototype={
$0(){var x=this.a.c
x.toString
return A.dy(x)},
$S:0}
C.de5.prototype={
$0(){return this.a.IE(!0)},
$S:0}
C.del.prototype={
$1(d){var x=this.a
return x.l(new C.dek(x,d))},
$S:2}
C.dek.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.dem.prototype={
$1(d){return d.c===this.a},
$S:z+0}
C.den.prototype={
$2(d,e){return d+e.d.length},
$S:z+4}
C.deo.prototype={
$1(d){return d.c===this.a},
$S:z+0}
C.dep.prototype={
$1(d){return d.c},
$S:z+5}
C.deq.prototype={
$2(d,e){var x=new C.der()
return J.qN(x.$1(d),x.$1(e))},
$S:61}
C.der.prototype={
$1(d){var x
if(d==="STF")x=0
else x=d==="STJ"?1:2
return x},
$S:93}
C.det.prototype={
$0(){var x=this.a
return x.l(new C.des(x,this.b))},
$S:0}
C.des.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.dea.prototype={
$1(d){return B.b.q(d.b)},
$S:z+6}
C.deb.prototype={
$1(d){return d.length!==0},
$S:1}
C.dec.prototype={
$0(){return this.a.bd6(this.b)},
$S:0}
C.dee.prototype={
$0(){return C.Nh(this.a)},
$S:0}
C.ded.prototype={
$0(){return this.a.IE(!0)},
$S:0}
C.de1.prototype={
$1(d){return new A.lB(new C.de0(this.a,this.b),null)},
$S:78}
C.de0.prototype={
$2(d,e){var x,w=null,v=A.ad(d,B.X,y.w).w,u=this.b,t=C.e9o(u.c),s=A.r(6),r=u.d,q=r.length,p=q===1?"item":"itens",o=y.p
s=A.F(A.a([A.a1(A.x(A.a([A.F(A.a([t,B.b_,A.v(w,A.d(""+q+" "+p,w,w,w,w,w,T.tt,w,w,w),B.h,w,w,new A.t(B.y,w,w,s,w,w,B.l),w,w,w,w,B.he,w,w,w)],o),B.i,w,B.d,B.e,0,w),B.a_,A.d(u.b,w,w,w,w,w,A3.Je,w,w,w)],o),B.n,w,B.d,B.e,0,B.j),1),A.bd(w,w,w,w,Q.eK,w,w,new C.ddZ(d),w,w,w,"Fechar",w)],o),B.n,w,B.d,B.e,0,w)
p=A.a([],o)
for(t=r.length,q=this.a,x=0;x<r.length;r.length===t||(0,A.J)(r),++x)B.c.v(p,A.a([q.bmr(u,r[x],new C.de_(e)),B.z],o))
return new A.a9(w,v.a.b*0.9,A.x(A.a([new A.B(D.a1B,s,w),E.p4,A.a1(A.bu(!0,w,p,w,w,D.b6X,w,w,B.B,!1),1)],o),B.i,w,B.d,B.e,0,B.j),w)},
$S:630}
C.ddZ.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
C.de_.prototype={
$0(){return this.a.$1(new C.ddY())},
$S:0}
C.ddY.prototype={
$0(){},
$S:0}
C.deg.prototype={
$0(){var x=0,w=A.m(y.H),v=this
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:x=2
return A.b(v.a.Og(v.b,v.c),$async$$0)
case 2:v.d.$0()
return A.k(null,w)}})
return A.l($async$$0,w)},
$S:3}
C.deh.prototype={
$0(){return this.a.aGP(this.b,this.c,"tese")},
$S:0}
C.dei.prototype={
$0(){return this.a.aGP(this.b,this.c,"ementa")},
$S:0}
C.dej.prototype={
$0(){var x,w,v,u=this.b,t=A.a([u.b,u.x,u.c,u.gwA()],y.s)
if(u.grJ().length!==0)t.push("TESE:\n"+u.grJ())
x=u.r
w=x.length!==0
if((w?x:u.d).length!==0)t.push("EMENTA:\n"+(w?x:u.d))
v=new A.V(t,new C.def(),y.U).a5(0,"\n\n")
u=this.a.c
u.toString
C.aua(u,v)},
$S:0}
C.def.prototype={
$1(d){return d.length!==0},
$S:1}
C.de2.prototype={
$1(d){var x=this,w=x.a,v=C.etg(w.gvK())
w=w.a.d
w=A.kU(w,0,w.length,B.aY,!1)
return new C.Tp(x.b,x.c,x.d,v,B.b.q(A.a5(w,"Art.","")),null)},
$S:z+7}
C.caz.prototype={
$1(d){var x=A.U("\\s+",!0,!1,!1,!1)
return B.b.q(A.a5(d,x," ")).toLowerCase()},
$S:7}
C.caw.prototype={
$0(){var x=this.a
x.e=!0
x.d=null},
$S:0}
C.cax.prototype={
$0(){var x="explicacao",w=this.a,v=this.b
w.d=C.vK(v.h(0,x)).length===0?"Sem explica\xe7\xe3o dispon\xedvel.":C.vK(v.h(0,x))
w.e=!1},
$S:0}
C.cay.prototype={
$0(){return this.a.e=!1},
$S:0}
C.caB.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
C.caC.prototype={
$0(){return C.Nh(this.a.z)},
$S:0}
C.caD.prototype={
$0(){var x=this.b,w=A.a([x.b,x.x,x.c,x.gwA()],y.s),v=this.a
if(v.gRN())w.push("TESE:\n"+x.grJ())
if(v.gRM()){v=x.r
w.push("EMENTA:\n"+(v.length!==0?v:x.d))}C.aua(this.c,new A.V(w,new C.caA(),y.U).a5(0,"\n\n"))},
$S:0}
C.caA.prototype={
$1(d){return d.length!==0},
$S:1}
C.dQD.prototype={
$0(){return A.dy(this.a)},
$S:0}
C.dtC.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.dtD.prototype={
$0(){return this.a.d=A.a([],y.B)},
$S:0}
C.dtJ.prototype={
$1(d){var x=this.a
return x.length===0||B.b.k(d.e.toLowerCase(),x)||B.b.k(d.c.toLowerCase(),x)||B.b.k(d.d.toLowerCase(),x)},
$S:z+8}
C.dtK.prototype={
$1(d){var x=this.a
return x.l(new C.dtI(x,d))},
$S:2}
C.dtI.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.dtG.prototype={
$0(){var x=this.a
return x.l(new C.dtF(x,this.b))},
$S:0}
C.dtF.prototype={
$0(){var x=this.a.f,w=this.b
if(x.k(0,w))x.I(0,w)
else x.E(0,w)},
$S:0}
C.dtH.prototype={
$0(){var x=this.a,w=x.c
w.toString
x=A.bn(new C.dtE(x,this.b,this.c),null,y.z)
return A.af(w,!1).al(x)},
$S:0}
C.dtE.prototype={
$1(d){var x=this.a,w=x.a.c,v=this.b,u=this.c,t=J.S(v),s=t.h(v,u)
u=t.h(v,u)
x.a.toString
return new C.Sf(w.toUpperCase(),s.f,u,null,null,null)},
$S:z+9}
C.dtv.prototype={
$0(){var x=this.b
x.d=this.a.a
x.e=!1},
$S:0}
C.dtw.prototype={
$0(){return this.a.e=!1},
$S:0}
C.dts.prototype={
$0(){var x=this.a
x.r=!0
x.w=null},
$S:0}
C.dtt.prototype={
$0(){var x=this.a
x.f=this.b
x.r=!1},
$S:0}
C.dtu.prototype={
$0(){var x=this.a
x.w="Falha ao carregar ac\xf3rd\xe3os"
x.f=A.a([],y.C)
x.r=!1},
$S:0}
C.dtB.prototype={
$0(){return this.a.BX(!0)},
$S:0}
C.dtx.prototype={
$0(){return this.a.BX(!0)},
$S:0}
C.dty.prototype={
$0(){return C.Nh(this.a.r)},
$S:0}
C.dtz.prototype={
$0(){return this.a.bcJ(J.w(this.b,this.c))},
$S:0}
C.dtA.prototype={
$0(){return C.Nh(this.a.r)},
$S:0}
C.dtr.prototype={
$1(d){return new C.Tn(this.a,null)},
$S:z+10}
C.c9S.prototype={
$1(d){var x=this.a.h(0,d)
return(x==null?"":x).length!==0},
$S:1}
C.c9T.prototype={
$1(d){return A.n(D.d4J.h(0,d))+"\n\n"+A.n(this.a.h(0,d))},
$S:7}
C.c9R.prototype={
$1(d){return new A.lB(new C.c9Q(this.a,this.b,this.c),null)},
$S:78}
C.c9Q.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=y.p,i=A.a([],j)
for(x=this.b,w=A.N(x).i("bs<2>"),v=this.a,u=0;u<4;++u){t={}
s=D.crQ[u]
t.a=null
r=t.a=s.a
q=r==="all"
if(q)p=new A.bs(x,w).aN(0,new C.c9G())
else{p=x.h(0,r)
p.toString}t=p?new C.c9H(t,v,d,x):k
p=new A.ao(16,16)
o=new A.av(D.oY,1,B.D,-1)
if(q)q=new A.bs(x,w).aN(0,new C.c9I())
else{q=x.h(0,r)
q.toString}q=q?B.f:B.a4.j(0.45)
i.push(A.ca(k,A.v(B.v,A.d(s.b,k,k,k,k,k,new A.u(!0,q,k,k,k,k,10.5,B.V,k,0.6,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),B.I,k,k),B.h,k,k,new A.t(B.y,k,new A.br(o,o,o,o),new A.aD(p,p,p,p),k,k,B.l),k,k,k,k,B.f4,k,k,k),B.E,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,t,k,k,k,k,k,k,k,k,k,k,k,!1,B.at))}i=A.a([D.aBU,B.aa,D.aC0,B.J,A2.uL(3.4,i,2,8,k,k,8,B.d6,!0),B.J,D.aBX,B.M],j)
for(w=["ementa","tema","tese"],t=w.length,s=this.c,u=0;u<t;++u){n=w[u]
q=x.h(0,n)
q.toString
q=q?new C.c9J(e,s,n):k
p=new A.ao(16,16)
o=new A.av(D.oY,1,B.D,-1)
m=s.h(0,n)
l=x.h(0,n)
l.toString
m=Ab.e3T(B.an,k,k,l?new C.c9K(e,s,n):k,k,!1,m,k)
l=x.h(0,n)
l.toString
l=l?B.f:B.a4.j(0.45)
m=A.a([m,A.d(n.toUpperCase(),k,k,k,k,k,new A.u(!0,l,k,k,k,k,11,B.V,k,0.8,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k)],j)
l=x.h(0,n)
l.toString
if(!l)B.c.v(m,A.a([B.bJ,D.euj],j))
B.c.v(i,A.a([A.ca(k,A.v(k,A.F(m,B.i,k,B.d,B.e,0,k),B.h,k,k,new A.t(B.y,k,new A.br(o,o,o,o),new A.aD(p,p,p,p),k,k,B.l),k,k,k,k,A9.nJ,k,k,k),B.E,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,q,k,k,k,k,k,k,k,k,k,k,k,!1,B.at),B.ai],j))}i.push(B.M)
w=A.N(s).i("bs<2>")
x=new A.bs(s,w).aN(0,new C.c9L())?new C.c9M(v,d,s,x):k
v=new A.bs(s,w).aN(0,new C.c9N())?B.jq:D.a_k
t=A.r(16)
q=A.am(B.dI,new A.bs(s,w).aN(0,new C.c9O())?B.f:B.a4,k,k,k,16)
i.push(A.ca(k,A.v(B.v,A.F(A.a([q,B.N,A.d("COPIAR SELE\xc7\xc3O",k,k,k,k,k,A.ae(k,k,new A.bs(s,w).aN(0,new C.c9P())?B.f:B.a4,k,k,k,k,k,k,k,k,12,k,k,B.V,k,k,!0,k,0.8,k,k,k,k,k,k),k,k,k)],j),B.i,k,B.d,B.F,0,k),B.h,k,k,new A.t(v,k,k,t,k,k,B.l),k,48,k,k,k,k,k,k),B.E,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,x,k,k,k,k,k,k,k,k,k,k,k,!1,B.at))
return new A.B(D.b8d,A.x(i,B.i,k,B.d,B.F,0,B.j),k)},
$S:555}
C.c9G.prototype={
$1(d){return d},
$S:64}
C.c9H.prototype={
$0(){var x,w,v,u,t,s,r,q=this
A.af(q.c,!1).aK(null)
x=q.a.a
w=y.s
if(x==="all"){x=A.a([],w)
for(w=["ementa","tema","tese"],v=w.length,u=q.d,t=0;t<v;++t){s=w[t]
r=u.h(0,s)
r.toString
if(r)x.push(s)}}else x=A.a([x],w)
q.b.PK(x)},
$S:0}
C.c9I.prototype={
$1(d){return d},
$S:64}
C.c9J.prototype={
$0(){return this.a.$1(new C.c9F(this.b,this.c))},
$S:0}
C.c9F.prototype={
$0(){var x=this.a,w=this.b,v=x.h(0,w)
v.toString
v=!v
x.n(0,w,v)
return v},
$S:0}
C.c9K.prototype={
$1(d){return this.a.$1(new C.c9E(d,this.b,this.c))},
$S:508}
C.c9E.prototype={
$0(){var x=this.a===!0
this.b.n(0,this.c,x)
return x},
$S:0}
C.c9L.prototype={
$1(d){return d},
$S:64}
C.c9M.prototype={
$0(){var x,w,v,u,t,s,r,q,p=this
A.af(p.b,!1).aK(null)
x=A.a([],y.s)
for(w=["ementa","tema","tese"],v=w.length,u=p.c,t=p.d,s=0;s<v;++s){r=w[s]
q=u.h(0,r)
q.toString
if(q){q=t.h(0,r)
q.toString}else q=!1
if(q)x.push(r)}p.a.PK(x)},
$S:0}
C.c9N.prototype={
$1(d){return d},
$S:64}
C.c9O.prototype={
$1(d){return d},
$S:64}
C.c9P.prototype={
$1(d){return d},
$S:64}
C.c9U.prototype={
$0(){return C.Nh(this.a.x)},
$S:0}
C.c9V.prototype={
$0(){var x=this.a,w=x.z
return C.Nh(w.length!==0?w:x.x)},
$S:0}
C.dF8.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.dF9.prototype={
$0(){return this.a.d=A.a([],y.t)},
$S:0}
C.dFc.prototype={
$1(d){var x=this.a
return x.length===0||B.b.k(d.d.toLowerCase(),x)||B.b.k(d.e.toLowerCase(),x)||B.b.k(""+d.c,x)},
$S:z+12}
C.dFd.prototype={
$0(){return A.dy(this.a)},
$S:0}
C.dFe.prototype={
$1(d){var x=this.a
return x.l(new C.dFb(x,d))},
$S:2}
C.dFb.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.dFa.prototype={
$0(){return this.a.bdo(this.b)},
$S:0}
C.dF7.prototype={
$1(d){var x=this.a.a.c,w=x.toUpperCase()==="STJ"?B.cA:B.k0
return new C.TL(x.toUpperCase(),this.b,w,null,null)},
$S:z+13}
C.ckg.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.ckh.prototype={
$0(){return this.a.d=A.a([],y.h)},
$S:0}
C.ckj.prototype={
$1(d){var x=this.a
return x.length===0||B.b.k(d.d.toLowerCase(),x)||B.b.k(d.e.toLowerCase(),x)},
$S:z+14}
C.ckk.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
C.ckl.prototype={
$1(d){var x=this.a
return x.l(new C.cki(x,d))},
$S:2}
C.cki.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.c6V.prototype={
$0(){var x=0,w=A.m(y.H),v,u=this,t
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:t=u.b
x=3
return A.b(A.oa(new A.mP(""+t.c+". "+t.d)),$async$$0)
case 3:t=u.a
if(t.c==null){x=1
break}t.l(new C.c6T(t))
A.fO(B.ll,new C.c6U(t),y.H)
case 1:return A.k(v,w)}})
return A.l($async$$0,w)},
$S:3}
C.c6T.prototype={
$0(){return this.a.e=!0},
$S:0}
C.c6U.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new C.c6R(x))},
$S:12}
C.c6R.prototype={
$0(){return this.a.e=!1},
$S:0}
C.c6W.prototype={
$0(){var x=this.a
return x.l(new C.c6S(x))},
$S:0}
C.c6S.prototype={
$0(){var x=this.a
return x.d=!x.d},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u
x(C,"f40","eJg",15)
x(C,"f41","eNW",16)
x(C,"f42","eNX",17)
var v
w(v=C.aji.prototype,"gbtx","a1l",1)
w(v,"gbiH","a_r",1)
w(C.ajf.prototype,"gbdh","bdi",11)})();(function inheritance(){var x=a.inheritMany
x(A.T,[C.Jq,C.wr,C.aaJ,C.v5,C.a5O,C.Gr,C.Gs])
x(A.bA,[C.bsn,C.e_b,C.e_c,C.e_d,C.e_e,C.e1n,C.e_P,C.deu,C.dev,C.del,C.dem,C.deo,C.dep,C.der,C.dea,C.deb,C.de1,C.def,C.de2,C.caz,C.caA,C.dtJ,C.dtK,C.dtE,C.dtr,C.c9S,C.c9T,C.c9R,C.c9G,C.c9I,C.c9K,C.c9L,C.c9N,C.c9O,C.c9P,C.dFc,C.dFe,C.dF7,C.ckj,C.ckl])
x(A.c7,[C.dSL,C.de7,C.de8,C.de9,C.de3,C.de4,C.de6,C.de5,C.dek,C.det,C.des,C.dec,C.dee,C.ded,C.ddZ,C.de_,C.ddY,C.deg,C.deh,C.dei,C.dej,C.caw,C.cax,C.cay,C.caB,C.caC,C.caD,C.dQD,C.dtC,C.dtD,C.dtI,C.dtG,C.dtF,C.dtH,C.dtv,C.dtw,C.dts,C.dtt,C.dtu,C.dtB,C.dtx,C.dty,C.dtz,C.dtA,C.c9H,C.c9J,C.c9F,C.c9E,C.c9M,C.c9U,C.c9V,C.dF8,C.dF9,C.dFd,C.dFb,C.dFa,C.ckg,C.ckh,C.ckk,C.cki,C.c6V,C.c6T,C.c6U,C.c6R,C.c6W,C.c6S])
x(A.co,[C.e_Q,C.den,C.deq,C.de0,C.c9Q])
x(A.Q,[C.Lt,C.Tp,C.LQ,C.Sf,C.Tn,C.M4,C.TL,C.aiB])
x(A.Z,[C.b0D,C.aji,C.b0T,C.b0S,C.ajf,C.b19,C.aRt,C.aND])})()
A.bm(b.typeUniverse,JSON.parse('{"Tp":{"Q":[],"h":[]},"Sf":{"Q":[],"h":[]},"Tn":{"Q":[],"h":[]},"TL":{"Q":[],"h":[]},"aiB":{"Q":[],"h":[]},"Lt":{"Q":[],"h":[]},"b0D":{"Z":["Lt"]},"aji":{"Z":["Tp"]},"LQ":{"Q":[],"h":[]},"b0T":{"Z":["LQ"]},"b0S":{"Z":["Sf"]},"ajf":{"Z":["Tn"]},"M4":{"Q":[],"h":[]},"b19":{"Z":["M4"]},"aRt":{"Z":["TL"]},"aND":{"Z":["aiB"]}}'))
var y=(function rtii(){var x=A.G
return{C:x("o<a5O>"),O:x("o<E>"),R:x("o<fQ>"),a:x("o<wr>"),G:x("o<Jq>"),E:x("o<O<+(c,p)>>"),Y:x("o<X<c,@>>"),B:x("o<v5>"),D:x("o<+(c,O<v5>)>"),L:x("o<+(c,c)>"),m:x("o<+(c,p)>"),s:x("o<c>"),t:x("o<Gr>"),h:x("o<Gs>"),n:x("o<bo>"),p:x("o<h>"),S:x("o<qw>"),_:x("o<p>"),Z:x("aaJ"),T:x("O<a5O>"),I:x("O<X<c,@>>"),Q:x("O<v5>"),j:x("O<@>"),f:x("X<@,@>"),w:x("dc"),K:x("T"),k:x("v5"),F:x("oo"),N:x("c"),y:x("Gr"),W:x("Gs"),M:x("V<wr>"),U:x("V<c>"),q:x("fC"),v:x("C"),z:x("@"),r:x("p"),g:x("O<@>?"),X:x("T?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.emv=new A.H("Copiar ac\xf3rd\xe3o",null,L.ex,null,null,null,null,null,null,null,null)
D.aBU=new A.bK(B.a2,null,null,D.emv,null)
D.UI=new A.u(!0,B.an,null,null,null,null,10,B.V,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.epC=new A.H("OU SELECIONE O QUE QUISER",null,D.UI,null,null,null,null,null,null,null,null)
D.aBX=new A.bK(B.a2,null,null,D.epC,null)
D.ehY=new A.H("Escolha uma op\xe7\xe3o r\xe1pida ou marque as partes que deseja copiar.",null,B.bz,null,null,null,null,null,null,null,null)
D.aC0=new A.bK(B.a2,null,null,D.ehY,null)
D.aI9=new A.aD(B.aD,B.aD,A_.SI,A_.SI)
D.oY=new A.E(1,0.16470588235294117,0.16470588235294117,0.1803921568627451,B.p)
D.BL=new A.av(D.oY,1,B.D,-1)
D.aJr=new A.aE(120,1/0,0,1/0)
D.aUf=new A.E(1,0.054901960784313725,0.47843137254901963,0.3333333333333333,B.p)
D.aVh=new A.E(1,0.043137254901960784,0.3607843137254902,0.25098039215686274,B.p)
D.c6q=x([D.aUf,D.aVh,X.ZO],y.O)
D.c4u=new A.aZ(B.aI,B.b2,B.O,D.c6q,B.dJ,null)
D.aK_=new A.t(null,null,null,B.fd,null,D.c4u,B.l)
D.Xb=new A.av(E.k1,1,B.D,-1)
D.aIQ=new A.br(D.Xb,B.A,B.A,B.A)
D.XK=new A.t(null,null,D.aIQ,null,null,null,B.l)
D.aIO=new A.br(B.A,B.A,D.Xb,B.A)
D.aKJ=new A.t(B.L,null,D.aIO,null,null,null,B.l)
D.YV=new A.i3(2.2,null,null,null,null,B.an,null,null,null,null)
D.YL=new A.cV(B.v,null,null,D.YV,null)
D.eqa=new A.H("Nenhuma tese encontrada.",null,N.wC,null,null,null,null,null,null,null,null)
D.aRn=new A.cV(B.v,null,null,D.eqa,null)
D.aSA=new A.i3(2.4,null,null,null,null,B.an,null,null,null,null)
D.dXC=new A.a9(22,22,D.aSA,null)
D.ewx=new A.H("Consultando Corpus927\u2026",null,B.bQ,null,null,null,null,null,null,null,null)
D.cwE=x([D.dXC,B.ah,D.ewx],y.p)
D.dQY=new A.dl(B.a9,B.d,B.F,B.i,null,B.j,null,0,D.cwE,null)
D.aRE=new A.cV(B.v,null,null,D.dQY,null)
D.by2=new A.a7(X.OS,32,B.f,null,null,null)
D.aS6=new A.cV(B.v,null,null,D.by2,null)
D.xF=new A.E(1,0.2,0.2,0.2196078431372549,B.p)
D.a_k=new A.E(1,0.10196078431372549,0.10196078431372549,0.10980392156862745,B.p)
D.emA=new A.H("Tema n\xe3o encontrado",null,B.h5,null,null,null,null,null,null,null,null)
D.ejz=new A.H("Talvez o link esteja quebrado ou a colet\xe2nea tenha sido reimportada.",null,K.fa,B.I,null,null,null,null,null,null,null)
D.cIz=x([D.emA,B.ai,D.ejz],y.p)
D.b_w=new A.ee(B.B,B.d,B.e,B.i,null,B.j,null,0,D.cIz,null)
D.aYT=new A.E(1,0.13333333333333333,0.13333333333333333,0.14901960784313725,B.p)
D.b42=new A.ip(1,null,null,null,D.aYT,null)
D.N_=new A.P(0,0,0,96)
D.a0X=new A.P(10,14,10,14)
D.b64=new A.P(12,12,12,40)
D.b6X=new A.P(16,14,16,40)
D.a1B=new A.P(20,16,12,14)
D.b88=new A.P(20,16,20,20)
D.b8c=new A.P(20,20,20,24)
D.b8d=new A.P(20,20,20,32)
D.a1P=new A.P(24,8,24,32)
D.b41=new A.ip(null,null,null,null,E.k1,null)
D.a2m=new A.aQ(1,B.P,D.b41,null)
D.btu=new A.a7(I.hf,14,null,null,null,null)
D.bui=new A.a7(B.fW,16,B.ar,null,null,null)
D.buW=new A.a7(B.c8,14,B.an,null,null,null)
D.bv4=new A.a7(B.c8,20,B.an,null,null,null)
D.bvP=new A.a7(H.hA,14,B.a4,null,null,null)
D.a4G=new A.a7(B.cW,18,B.a4,null,null,null)
D.bwT=new A.a7(B.c8,16,B.an,null,null,null)
D.bxa=new A.a7(I.hf,null,B.f,null,null,null)
D.byp=new A.a7(B.ci,14,B.a4,null,null,null)
D.bqW=new A.ah(61099,"MaterialIcons",!1)
D.byE=new A.a7(D.bqW,10,V.bF,null,null,null)
D.bzO=new A.a7(B.c8,20,B.ar,null,null,null)
D.bzV=new A.a7(I.hf,18,B.f,null,null,null)
D.bAi=new A.a7(B.c1,18,B.f,null,null,null)
D.aTi=new A.E(1,0.1803921568627451,0.06274509803921569,0.396078431372549,B.p)
D.a7b=x([B.cA,B.LJ,D.aTi],y.O)
D.aW3=new A.E(1,0.027450980392156862,0.34901960784313724,0.5215686274509804,B.p)
D.aah=x([B.k0,D.aW3,B.ZV],y.O)
D.dGW=new A.W("ementa","S\xd3 A EMENTA")
D.dCm=new A.W("tema","S\xd3 O TEMA")
D.dDS=new A.W("tese","S\xd3 A TESE")
D.dHq=new A.W("all","OS TR\xcaS (EMENTA + TEMA + TESE)")
D.crQ=x([D.dGW,D.dCm,D.dDS,D.dHq],y.L)
D.QL=x([],y.a)
D.cBm=x([],y.B)
D.cBj=x([],y.t)
D.cBl=x([],y.h)
D.cB6=x([],y.m)
D.dgg={ementa:0,tema:1,tese:2}
D.d4J=new A.a4(D.dgg,["EMENTA","TEMA","TESE"],A.G("a4<c,c>"))
D.dme=new A.B(P.qY,D.YL,null)
D.dmv=new A.B(B.bc,B.oJ,null)
D.TS=new A.a9(20,20,D.YV,null)
D.evr=new A.H("Carregando tema\u2026",null,B.bQ,null,null,null,null,null,null,null,null)
D.c61=x([D.TS,B.ah,D.evr],y.p)
D.dQl=new A.dl(B.a9,B.aq,B.e,B.i,null,B.j,null,0,D.c61,null)
D.dmX=new A.B(P.qY,D.dQl,null)
D.eiV=new A.H("Nenhuma edi\xe7\xe3o publicada ainda.",null,N.wC,B.I,null,null,null,null,null,null,null)
D.dn6=new A.B(R.a0P,D.eiV,null)
D.euW=new A.H("Carregando colet\xe2neas\u2026",null,B.bQ,null,null,null,null,null,null,null,null)
D.cF_=x([D.TS,B.ah,D.euW],y.p)
D.dQr=new A.dl(B.a9,B.aq,B.e,B.i,null,B.j,null,0,D.cF_,null)
D.dnb=new A.B(P.qY,D.dQr,null)
D.ehc=new A.H("Sem conte\xfado detalhado dispon\xedvel.",null,B.bQ,B.I,null,null,null,null,null,null,null)
D.dnJ=new A.B(U.qX,D.ehc,null)
D.dBE=new A.W("",12)
D.dD1=new A.W("",11)
D.dHu=new A.W("Pesquisas Prontas, STF","Temas organizados pelo Supremo Tribunal Federal")
D.dHT=new A.W("Pesquisas Prontas, STJ","Colet\xe2neas tem\xe1ticas do Superior Tribunal de Justi\xe7a")
D.aSq=new A.i3(2,null,null,null,null,B.ar,null,null,null,null)
D.dWO=new A.a9(16,16,D.aSq,null)
D.eiG=new A.H("A IA est\xe1 preparando a explica\xe7\xe3o\u2026",null,S.mX,null,null,null,null,null,null,null,null)
D.cfU=x([D.dWO,B.ah,D.eiG],y.p)
D.dQg=new A.dl(B.a9,B.d,B.e,B.i,null,B.j,null,0,D.cfU,null)
D.deH={de:0,da:1,do:2,das:3,dos:4,e:5}
D.dTM=new A.c5(D.deH,6,A.G("c5<c>"))
D.dWC=new A.a9(44,null,null,null)
D.aSD=new A.i3(2.2,null,null,null,null,B.f,null,null,null,null)
D.dWR=new A.a9(20,20,D.aSD,null)
D.e1S=new A.u(!0,B.f,null,null,null,null,13.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1T=new A.u(!0,B.C,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3u=new A.u(!0,B.f,null,null,null,null,14,B.q,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3y=new A.u(!0,V.bF,null,null,null,null,9,B.V,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e45=new A.u(!0,A0.fO,null,null,null,null,10.5,B.V,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aXd=new A.E(1,0.00784313725490196,0.17254901960784313,0.13333333333333333,B.p)
D.e6_=new A.u(!0,D.aXd,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8p=new A.u(!0,B.a4,null,null,null,null,11,B.V,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axO=new A.u(!0,B.f,null,null,null,null,18,B.al,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eel=new A.u(!0,A0.fO,null,null,null,null,10.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eeF=new A.u(!0,B.cw,null,null,null,null,null,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eji=new A.H("Nenhum ac\xf3rd\xe3o extra\xeddo",null,B.iC,null,null,null,null,null,null,null,null)
D.edJ=new A.u(!0,B.dR,null,null,null,null,13,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.elK=new A.H("Erro ao carregar ac\xf3rd\xe3os",null,D.edJ,null,null,null,null,null,null,null,null)
D.e7l=new A.u(!0,B.f,null,null,null,null,24,B.d3,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.emV=new A.H("JURISPRUD\xcaNCIA EM TESES",null,D.e7l,B.I,null,null,null,null,null,null,null)
D.eno=new A.H("O portal oficial do Corpus927 (ENFAM/STJ) est\xe1 temporariamente inst\xe1vel ou fora do ar. Consulte as decis\xf5es e ac\xf3rd\xe3os para este artigo diretamente nos tribunais:",null,F.UY,null,null,null,null,null,null,null,null)
D.erg=new A.H("Nenhum tema dispon\xedvel ainda",null,B.h5,null,null,null,null,null,null,null,null)
D.erk=new A.H("Jurisprud\xeancia",null,B.iE,null,null,null,null,null,null,null,null)
D.e5s=new A.u(!0,B.be,null,null,null,null,11,B.V,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.etk=new A.H("EXPLICA\xc7\xc3O DA IA",null,D.e5s,null,null,null,null,null,null,null,null)
D.euj=new A.H("indispon\xedvel",null,Ad.q8,null,null,null,null,null,null,null,null)
D.evg=new A.H("A jurisprud\xeancia da Constitui\xe7\xe3o Federal (e de algumas leis) n\xe3o \xe9 indexada pelo Corpus927. Consulte diretamente os portais oficiais do STF e STJ para este artigo:",null,F.UY,null,null,null,null,null,null,null,null)
D.evS=new A.H("Voc\xea ainda pode consultar diretamente no portal oficial.",null,B.bz,B.I,null,null,null,null,null,null,null)})()};
(a=>{a["VC0BpeoKazqbCMeMNKQ7QP3Kv30="]=a.current})($__dart_deferred_initializers__);