((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,A,F,G,E,C={
iX(d){var x=d==null?null:A.b.u(J.a0(d))
return x==null?"":x},
aPI(d){var x
if(typeof d=="number")x=A.l.ab(d)
else{x=B.bp(C.iX(d),null)
if(x==null)x=0}return x},
dQk(d){var x,w,v,u,t=C.iX(d.h(0,"id")),s=C.iX(d.h(0,"titulo")),r=C.iX(d.h(0,"numero_processo")),q=C.iX(d.h(0,"conteudo")),p=B.a([],y.s),o=y.g.a(d.h(0,"teses"))
o=J.ag(o==null?A.dD:o)
while(o.t()){x=o.gC(o)
w=x==null?null:A.b.u(J.a0(x))
p.push(w==null?"":w)}o=y.U
p=B.B(new B.T(p,new C.b9H(),o),o.i("D.E"))
o=C.iX(d.h(0,"tese"))
w=C.iX(d.h(0,"ementa"))
v=C.iX(d.h(0,"descricao"))
u=C.iX(d.h(0,"situacao"))
C.iX(d.h(0,"data_publicacao"))
return new C.EW(t,s,r,q,p,o,w,v,u,C.iX(d.h(0,"url_origem")))},
dQj(d){var x,w,v,u,t=C.iX(d.h(0,"codigo")),s=C.iX(d.h(0,"label")),r=C.iX(d.h(0,"tribunal")),q=B.a([],y.G),p=y.g.a(d.h(0,"itens"))
p=J.ag(p==null?A.dD:p)
x=y.f
w=y.N
v=y.z
while(p.t()){u=p.gC(p)
if(x.b(u))q.push(C.dQk(J.cD(u,w,v)))}return new C.tW(t,s,r,q)},
dSB(d){return C.du3(d)},
du3(d){var x,w,v,u,t,s=J.O(d),r=C.iX(s.h(d,"id"))
C.iX(s.h(d,"tribunal"))
x=C.iX(s.h(d,"ramo"))
w=C.iX(s.h(d,"assunto"))
v=C.iX(s.h(d,"titulo"))
u=C.iX(s.h(d,"slug"))
t=C.iX(s.h(d,"query_url"))
C.aPI(s.h(d,"ordem"))
return new C.rI(r,x,w,v,u,t)},
dVO(d){var x,w,v,u=J.O(d)
C.iX(u.h(d,"id"))
C.iX(u.h(d,"tribunal"))
x=C.aPI(u.h(d,"edicao"))
w=C.iX(u.h(d,"titulo"))
v=C.iX(u.h(d,"ramo"))
C.iX(u.h(d,"data_publicacao"))
return new C.Cv(x,w,v,C.aPI(u.h(d,"total_teses")))},
dVP(d){var x=J.O(d)
C.iX(x.h(d,"id"))
C.aPI(x.h(d,"edicao"))
return new C.Cw(C.aPI(x.h(d,"numero")),C.iX(x.h(d,"tese")),C.iX(x.h(d,"julgados")))},
dDt(d){var x,w,v,u,t,s,r,q
if(d.length===0)return""
if(!A.b.k(d,"_")){x=B.P("[a-z\xe0\xe1\xe2\xe3\xe9\xea\xed\xf3\xf4\xf5\xfa\xe7]",!0,!1,!1,!1)
x=x.b.test(d)}else x=!1
if(x)return d
x=y.s
w=y.U
v=B.B(new B.T(B.a(d.split("_"),x),new C.dcN(),w),w.i("D.E"))
if(v.length===0)return d
u=new C.dcO()
t=new C.dcP()
s=B.a([],x)
for(r=0;r<v.length;++r){q=v[r]
if(u.$1(q)&&r===0)s.push(q)
else if(D.d7L.k(0,q.toLowerCase()))s.push(q.toLowerCase())
else s.push(t.$1(q))}if(u.$1(A.c.gN(s))&&s.length>1)return A.c.gN(s)+", "+B.c3(s,1,null,y.N).a4(0," ")
return A.c.a4(s," ")},
aQd(d,e,f){var x=B.hi(1,A.b.u('"art. '+f+'" '+e),A.aJ,!0)
switch(d){case"stf":return"https://jurisprudencia.stf.jus.br/pages/search?base=acordaos&sinonimo=true&plural=true&page=1&pageSize=10&queryString="+x+"&sort=_score&sortBy=desc"
case"stj":return"https://scon.stj.jus.br/SCON/pesquisar.jsp?b=ACOR&livre="+x
default:return"https://www.jusbrasil.com.br/jurisprudencia/busca?q="+x}},
e3W(d){var x,w,v,u,t,s,r,q=B.C(y.N,y.Q)
for(x=d.length,w=0;w<d.length;d.length===x||(0,B.I)(d),++w){v=d[w]
J.bh(q.bl(0,v.c,new C.d6Q()),v)}x=q.$ti.i("bk<1>")
u=B.B(new B.bk(q,x),x.i("D.E"))
A.c.eO(u)
x=B.a([],y.D)
for(t=u.length,w=0;w<u.length;u.length===t||(0,B.I)(u),++w){s=u[w]
r=q.h(0,s)
r.toString
x.push(new B.Y(s,r))}return x},
dEh(d){return A.b.u(B.fo(d,B.P("\\*\\*([^*]+)\\*\\*",!0,!1,!1,!1),new C.deG(),null))},
dEc(d){var x,w,v,u,t,s,r,q=d.Q
q=q.length!==0?q:d.w
x=A.b.u(q)
q=y.N
w=B.W(["ementa","","tema","","tese",""],q,q)
if(x.length===0)return w
for(q=B.P("\\*\\*(Ementa|Tema|Tese)\\*\\*\\s*([\\s\\S]*?)(?=\\n\\s*\\*\\*(?:Ementa|Tema|Tese)\\*\\*|$)",!1,!1,!1,!1).iS(0,x),q=new B.nr(q.a,q.b,q.c),v=y.F,u=!1;q.t();u=!0){t=q.d
s=(t==null?v.a(t):t).b
r=s[1].toLowerCase()
s=s[2]
s.toString
w.m(0,r,C.dEh(s))}if(!u)w.m(0,"ementa",C.dEh(x))
return w},
ecD(d){var x,w,v,u,t=null,s=A.b.ey(d,B.P("(\\*\\*[^*]+\\*\\*)",!0,!1,!1,!1)),r=B.a([],y.n)
for(x=s.length,w=0;w<s.length;s.length===x||(0,B.I)(s),++w){v=s[w]
if(A.b.R(v,"**")&&A.b.cU(v,"**")&&v.length>4){u=A.b.Y(v,2,v.length-2)
r.push(new B.bj(u,t,t,A.a5,t,t,t,t,t,t,D.dpU))}else if(v.length!==0)r.push(new B.bj(v,t,t,A.a5,t,t,t,t,t,t,t))}return B.f8(B.bZ(r,t,t,t,t,t,t,t,t,t,t),t,t,t,B.ae(t,t,A.f.j(0.9),t,t,t,t,t,t,t,t,12.5,t,t,t,t,1.6,!0,t,t,t,t,t,t,t,t),t)},
eak(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=new C.ddl(),k=new C.ddm(),j=B.a([new B.Y(e,16),D.cUK],y.m)
for(x=d.length,w=0;w<d.length;d.length===x||(0,B.I)(d),++w){v=d[w]
u=A.b.u(v.b)
if(u.length===0)continue
j.push(new B.Y(v.a.toUpperCase(),11))
for(v=k.$2(u,92),u=v.length,t=0;t<v.length;v.length===u||(0,B.I)(v),++t)j.push(new B.Y(v[t],11))
j.push(D.cVE)}s=B.a([],y.E)
for(r=0;x=j.length,r<x;r=q){q=r+46
s.push(A.c.dE(j,r,q>x?x:q))}if(s.length===0)s.push(D.bZ7)
x=y.s
p=B.a([],x)
p.push("<< /Type /Catalog /Pages 2 0 R >>")
x=B.a([],x)
for(r=0;r<s.length;++r)x.push(""+(4+r*2)+" 0 R")
p.push("<< /Type /Pages /Kids ["+A.c.a4(x," ")+"] /Count "+s.length+" >>")
p.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>")
for(r=0;r<s.length;++r){p.push("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R >> >> /Contents "+(5+r*2)+" 0 R >>")
for(x=s[r],v=x.length,w=0,u="BT /F1 11 Tf 48 794 Td 15 TL\n";w<x.length;x.length===v||(0,B.I)(x),++w,u=o){o=x[w]
o=u+("/F1 "+o.b+" Tf ("+B.l(l.$1(o.a))+") Tj T*\n")}x=u+"ET"
n=x.charCodeAt(0)==0?x:x
p.push("<< /Length "+A.iT.bV(n).length+" >>\nstream\n"+n+"\nendstream")}m=B.a([],y._)
for(r=0,x="%PDF-1.4\n";r<p.length;r=q){m.push(A.iT.bV(x.charCodeAt(0)==0?x:x).length)
q=r+1
x+=""+q+" 0 obj\n"+p[r]+"\nendobj\n"}v=A.iT.bV(x.charCodeAt(0)==0?x:x)
u=""+(p.length+1)
x+="xref\n0 "+u+"\n0000000000 65535 f \n"
for(o=m.length,w=0;w<o;++w)x+=A.b.aT(A.m.n(m[w]),10,"0")+" 00000 n \n"
x+="trailer\n<< /Size "+u+" /Root 1 0 R >>\nstartxref\n"+v.length+"\n%%EOF"
return new Uint8Array(B.iv(A.iT.bV(x.charCodeAt(0)==0?x:x)))},
EW:function EW(d,e,f,g,h,i,j,k,l,m){var _=this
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
b9H:function b9H(){},
tW:function tW(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a2J:function a2J(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
rI:function rI(d,e,f,g,h,i){var _=this
_.a=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i},
DG:function DG(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
Cv:function Cv(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.r=g},
Cw:function Cw(d,e,f){this.c=d
this.d=e
this.e=f},
dcN:function dcN(){},
dcO:function dcO(){},
dcP:function dcP(){},
dcQ:function dcQ(){},
d6Q:function d6Q(){},
deG:function deG(){},
ddl:function ddl(){},
ddm:function ddm(){},
pI(d){var x=d==null?null:A.b.u(J.a0(d))
return x==null?"":x},
dli(d){var x
if(typeof d=="number")x=A.l.ab(d)
else{x=B.bp(C.pI(d),null)
if(x==null)x=0}return x},
HP(d){var x=0,w=B.k(y.H),v,u
var $async$HP=B.f(function(e,f){if(e===1)return B.h(f,w)
for(;;)switch(x){case 0:u=B.iT(d)
if(u==null){x=1
break}x=3
return B.b(B.hl(u,A.dC,null),$async$HP)
case 3:case 1:return B.i(v,w)}})
return B.j($async$HP,w)},
ajf(d,e){var x=0,w=B.k(y.H)
var $async$ajf=B.f(function(f,g){if(f===1)return B.h(g,w)
for(;;)switch(x){case 0:x=2
return B.b(B.mY(new B.lL(e)),$async$ajf)
case 2:if(d.e!=null)d.W(y.q).f.aw(B.bQ(null,null,null,null,null,A.r,null,B.d("Copiado",null,null,null,null,null,null,null,null,null),null,A.Z,null,null,null,null,null,null,null,null,null,null))
return B.i(null,w)}})
return B.j($async$ajf,w)},
Dj(d){var x=0,w=B.k(y.I),v,u,t,s,r,q,p,o
var $async$Dj=B.f(function(e,f){if(e===1)return B.h(f,w)
for(;;)switch(x){case 0:x=3
return B.b(d.aV(0,A.Az),$async$Dj)
case 3:p=f
o=B.a([],y.Y)
for(u=J.ag(y.j.a(p)),t=y.f,s=y.N,r=y.z;u.t();){q=u.gC(u)
if(t.b(q))o.push(J.cD(q,s,r))}v=o
x=1
break
case 1:return B.i(v,w)}})
return B.j($async$Dj,w)},
aPO(d){var x,w,v,u,t=y.f
if(t.b(d))return J.cD(d,y.N,y.z)
if(typeof d=="string"&&d.length!==0)try{x=A.Q.br(0,d,null)
if(t.b(x)){t=J.cD(x,y.N,y.z)
return t}}catch(u){w=B.U(u)
v=B.aj(u)}return A.bU},
P7(d,e,f,g,h,i,j){return C.e5d(d,e,f,g,h,i,j)},
e5d(b3,b4,b5,b6,b7,b8,b9){var x=0,w=B.k(y.Z),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2
var $async$P7=B.f(function(c0,c1){if(c0===1){t.push(c1)
x=u}for(;;)switch(x){case 0:a8=B.jx(b7,0,b7.length,A.aJ,!1)
a9=A.b.u(B.a6(a8,"Art.",""))
a8=y.N
d=B.dz([b9,b9.toLowerCase()],a8)
a0=b5.length!==0
if(a0)d.E(0,b5)
if(b8.length!==0)d.E(0,b8)
if(a0)d.E(0,"estatuto-"+b5)
if(a0)d.E(0,"lei-"+b5)
if(a0)d.E(0,"codigo-"+b5)
a1=B.B(d,d.$ti.c)
d=$.ba().b
d===$&&B.c()
b2=J
x=3
return B.b(C.Dj(d.a2("jurisprudencia_leis_map").aQ(0,"corpus_lei_id, nome_exibicao, ativo").l8("slug_local",a1)),$async$P7)
case 3:d=b2.ag(c1)
for(;;){if(!d.t()){a2=null
break}a2=d.gC(d)
if(J.x(J.w(a2,"ativo"),!0))break}s=b6.length!==0?b6:b9
r=null
x=a2==null?4:6
break
case 4:r=-1
u=8
q=null
d=$.ba()
a0=d.b
a0===$&&B.c()
x=11
return B.b(C.Dj(a0.a2("vade_mecum_leis").aQ(0,"slug, nome, numero_lei, ano_lei").yM("slug.eq."+b9+",tabela_nome.eq."+b9).bX(1)),$async$P7)
case 11:p=c1
if(J.co(p))q=J.eS(p)
a0=q
if(C.pI(a0==null?null:J.w(a0,"nome")).length!==0){a0=q
a3=C.pI(a0==null?null:J.w(a0,"nome"))}else a3=s
o=a3
a0=q
if(C.pI(a0==null?null:J.w(a0,"numero_lei")).length!==0){a0=q
a4=C.pI(a0==null?null:J.w(a0,"numero_lei"))}else{a0=B.P("\\d[\\d.]*",!0,!1,!1,!1).bJ(b3)
a4=a0==null?null:a0.b[0]}n=a4
d=d.b.ax
d===$&&B.c()
a0=q
a0=a0==null?null:J.w(a0,"ano_lei")
x=12
return B.b(d.qx("corpus927-descobrir",B.W(["slug_local",b9,"nome",o,"numero_lei",n,"ano_lei",a0,"apply",!0],a8,y.z)).aV(0,A.l7),$async$P7)
case 12:m=c1
l=C.aPO(m.a)
k=J.w(l,"matched")
if(J.x(J.w(l,"confident"),!0)&&y.f.b(k)){r=C.dli(J.w(k,"corpus_lei_id"))
s=J.ap(o)!==0?o:C.pI(J.w(k,"nome"))}else s=o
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
r=C.dli(d.h(a2,"corpus_lei_id"))
if(C.pI(d.h(a2,"nome_exibicao")).length!==0)s=C.pI(d.h(a2,"nome_exibicao"))
case 5:j=B.ax(a8)
u=14
d=$.ba().b
d===$&&B.c()
x=17
return B.b(C.Dj(d.a2("jurisprudencia_favoritos").aQ(0,"corpus_item_id").ag("slug_local",b9).ag("numero_artigo",a9)),$async$P7)
case 17:i=c1
h=B.ax(a8)
for(d=J.ag(i);d.t();){g=d.gC(d)
a0=J.w(g,"corpus_item_id")
a0=a0==null?null:A.b.u(J.a0(a0))
if(a0==null)a0=""
J.bh(h,a0)}j=h
u=2
x=16
break
case 14:u=13
b1=t.pop()
f=B.U(b1)
e=B.aj(b1)
x=16
break
case 13:x=2
break
case 16:if(J.x(r,-1)){v=new C.a2J(s,D.MC,0,!0,j)
x=1
break}h=$.ba().b
h===$&&B.c()
h=h.ax
h===$&&B.c()
b2=C
x=18
return B.b(h.qx("corpus927-fetch",B.W(["corpus_lei_id",r,"numero_artigo",a9,"force",b4],a8,y.K)).aV(0,A.W8),$async$P7)
case 18:l=b2.aPO(c1.a)
if(C.pI(l.h(0,"error")).length!==0)throw B.r(B.aK(C.pI(l.h(0,"error"))))
h=B.a([],y.a)
d=y.g.a(l.h(0,"categorias"))
d=J.ag(d==null?A.dD:d)
a0=y.f
a6=y.z
while(d.t()){a7=d.gC(d)
if(a0.b(a7))h.push(C.dQj(J.cD(a7,a8,a6)))}v=new C.a2J(s,h,C.dli(l.h(0,"total_itens")),!1,j)
x=1
break
case 1:return B.i(v,w)
case 2:return B.h(t.at(-1),w)}})
return B.j($async$P7,w)},
dlN(d){var x=null,w=d==="STF"?A.aL:A.af,v=w.j(0.18),u=B.p(6),t=B.a3(w.j(0.45),1)
return B.o(x,B.d(d,x,x,x,x,x,B.ae(x,x,w,x,x,x,x,x,x,x,x,10,x,x,A.J,x,x,!0,x,1,x,x,x,x,x,x),x,x,x),A.h,x,x,new B.q(v,x,t,u,x,x,A.k),x,x,x,x,A.i8,x,x,x)},
dVG(d,e,f,g,h,i){return new C.Gy(i,g,f,h,e,d,null)},
dAv(d,e,f,g,h,i,j,k,l){var x,w,v,u=null,t=B.a7(e,A.bp,y.w).w,s=y.p,r=B.a([B.cq(u,B.o(u,A.lo,A.h,u,u,new B.q(A.A.j(0.4),u,B.a3(A.f.j(0.25),1),u,u,u,A.ab),u,48,u,u,u,u,u,48),A.E,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.d55(e),u,u,u,u,u,u,u,u,u,u,!1,A.aG),B.Q(B.u(B.a([B.d(f.toUpperCase(),u,u,u,u,u,B.ae(u,u,A.f.j(0.7),u,u,u,u,u,u,u,u,10,u,u,u,u,u,!0,u,2.4,u,u,u,u,u,u),u,u,u),B.d(l.toUpperCase(),u,u,u,u,u,D.aqk,u,u,u)],s),A.j,u,A.d,A.e,0,A.i),1)],s)
if(h!=null){x=i?u:h
w=A.A.j(0.25)
v=i?D.cGr:D.bcJ
r.push(B.cq(u,B.o(u,v,A.h,u,u,new B.q(w,u,u,u,u,u,A.ab),u,44,u,u,u,u,u,44),A.E,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,u,u,u,u,u,u,u,u,!1,A.aG))}else r.push(A.P8)
r=B.H(r,A.j,u,A.d,A.e,0,u,u)
x=A.f.j(0.15)
w=B.p(16)
v=B.a3(A.f.j(0.25),1)
w=B.a([B.o(u,B.af(g,A.f,u,u,u,28),A.h,u,u,new B.q(x,u,v,w,u,u,A.k),u,56,u,u,u,u,u,56),A.y,B.d(k,u,u,u,u,u,A.yR,A.L,u,u)],s)
if(j.length!==0)A.c.v(w,B.a([A.ad,B.d(j,u,u,u,u,u,B.ae(u,u,A.f.j(0.85),u,u,u,u,u,u,u,u,14,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),A.L,u,u)],s))
if(d!=null)A.c.v(w,B.a([A.aD,new B.b8(A.vs,d,u)],s))
return B.o(u,B.u(B.a([new B.z(new B.L(16,t.r.b+12,16,8),r,u),new B.z(D.Xt,B.u(w,A.j,u,A.d,A.e,0,A.i),u)],s),A.j,u,A.d,A.e,0,A.i),A.h,u,u,D.aBT,u,u,u,u,u,u,u,u)},
dVI(d){return new C.GD(d,null)},
dVJ(d){return new C.GG(d,null)},
Gy:function Gy(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aLA:function aLA(d){var _=this
_.e=_.d=null
_.f=!0
_.r=!1
_.w="todos"
_.x=""
_.y=d
_.c=_.a=null},
cCB:function cCB(d,e){this.a=d
this.b=e},
cCC:function cCC(d,e){this.a=d
this.b=e},
cCD:function cCD(d,e){this.a=d
this.b=e},
cCY:function cCY(d){this.a=d},
cCZ:function cCZ(){},
cCx:function cCx(d,e){this.a=d
this.b=e},
cCy:function cCy(d,e){this.a=d
this.b=e},
cCz:function cCz(d){this.a=d},
cCA:function cCA(d){this.a=d},
cCP:function cCP(d){this.a=d},
cCO:function cCO(d,e){this.a=d
this.b=e},
cCQ:function cCQ(d){this.a=d},
cCR:function cCR(){},
cCS:function cCS(d){this.a=d},
cCT:function cCT(){},
cCU:function cCU(){},
cCV:function cCV(){},
cCX:function cCX(d,e){this.a=d
this.b=e},
cCW:function cCW(d,e){this.a=d
this.b=e},
cCE:function cCE(){},
cCF:function cCF(){},
cCG:function cCG(d,e){this.a=d
this.b=e},
cCI:function cCI(d){this.a=d},
cCH:function cCH(d){this.a=d},
cCv:function cCv(d,e){this.a=d
this.b=e},
cCu:function cCu(d,e){this.a=d
this.b=e},
cCs:function cCs(d){this.a=d},
cCt:function cCt(d){this.a=d},
cCr:function cCr(){},
cCK:function cCK(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cCL:function cCL(d,e,f){this.a=d
this.b=e
this.c=f},
cCM:function cCM(d,e,f){this.a=d
this.b=e
this.c=f},
cCN:function cCN(d,e){this.a=d
this.b=e},
cCJ:function cCJ(){},
cCw:function cCw(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Nx:function Nx(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aae:function aae(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
bMZ:function bMZ(){},
bMW:function bMW(d){this.a=d},
bMX:function bMX(d,e){this.a=d
this.b=e},
bMY:function bMY(d){this.a=d},
bN0:function bN0(d){this.a=d},
bN1:function bN1(d){this.a=d},
bN2:function bN2(d,e,f){this.a=d
this.b=e
this.c=f},
bN_:function bN_(){},
d55:function d55(d){this.a=d},
GD:function GD(d,e){this.c=d
this.a=e},
aLP:function aLP(d){var _=this
_.d=null
_.e=""
_.f=d
_.c=_.a=null},
cNP:function cNP(d,e){this.a=d
this.b=e},
cNQ:function cNQ(d){this.a=d},
cNW:function cNW(d){this.a=d},
cNX:function cNX(d){this.a=d},
cNV:function cNV(d,e){this.a=d
this.b=e},
cNT:function cNT(d,e){this.a=d
this.b=e},
cNS:function cNS(d,e){this.a=d
this.b=e},
cNU:function cNU(d,e,f){this.a=d
this.b=e
this.c=f},
cNR:function cNR(d,e,f){this.a=d
this.b=e
this.c=f},
Mu:function Mu(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aLO:function aLO(){var _=this
_.d=null
_.e=!0
_.f=null
_.r=!1
_.c=_.a=_.w=null},
cNI:function cNI(d,e){this.a=d
this.b=e},
cNJ:function cNJ(d){this.a=d},
cNF:function cNF(d){this.a=d},
cNG:function cNG(d,e){this.a=d
this.b=e},
cNH:function cNH(d){this.a=d},
cNO:function cNO(d){this.a=d},
cNK:function cNK(d){this.a=d},
cNL:function cNL(d){this.a=d},
cNM:function cNM(d,e,f){this.a=d
this.b=e
this.c=f},
cNN:function cNN(d){this.a=d},
cNE:function cNE(d,e){this.a=d
this.b=e},
cND:function cND(d){this.a=d},
cNC:function cNC(d,e){this.a=d
this.b=e},
Nv:function Nv(d,e,f){this.c=d
this.d=e
this.a=f},
aab:function aab(){var _=this
_.d=$
_.e=!1
_.c=_.a=_.f=null},
bMg:function bMg(d){this.a=d},
bMh:function bMh(d,e){this.a=d
this.b=e},
bMi:function bMi(d){this.a=d},
bMe:function bMe(d){this.a=d},
bMf:function bMf(d){this.a=d},
bMd:function bMd(d,e,f){this.a=d
this.b=e
this.c=f},
bMc:function bMc(d,e,f){this.a=d
this.b=e
this.c=f},
bM2:function bM2(){},
bM3:function bM3(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bM4:function bM4(){},
bM5:function bM5(d,e,f){this.a=d
this.b=e
this.c=f},
bM1:function bM1(d,e){this.a=d
this.b=e},
bM6:function bM6(d,e,f){this.a=d
this.b=e
this.c=f},
bM0:function bM0(d,e,f){this.a=d
this.b=e
this.c=f},
bM7:function bM7(){},
bM8:function bM8(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bM9:function bM9(){},
bMa:function bMa(){},
bMb:function bMb(){},
bMj:function bMj(d){this.a=d},
bMk:function bMk(d){this.a=d},
GG:function GG(d,e){this.c=d
this.a=e},
aM2:function aM2(){var _=this
_.d=null
_.e=""
_.c=_.a=null},
cWL:function cWL(d,e){this.a=d
this.b=e},
cWM:function cWM(d){this.a=d},
cWP:function cWP(d){this.a=d},
cWQ:function cWQ(d){this.a=d},
cWR:function cWR(d){this.a=d},
cWO:function cWO(d,e){this.a=d
this.b=e},
cWN:function cWN(d,e){this.a=d
this.b=e},
cWK:function cWK(d,e){this.a=d
this.b=e},
NU:function NU(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aDb:function aDb(){var _=this
_.d=null
_.e=""
_.c=_.a=null},
bVH:function bVH(d,e){this.a=d
this.b=e},
bVI:function bVI(d){this.a=d},
bVK:function bVK(d){this.a=d},
bVL:function bVL(d){this.a=d},
bVM:function bVM(d){this.a=d},
bVJ:function bVJ(d,e){this.a=d
this.b=e},
a9A:function a9A(d,e,f){this.c=d
this.d=e
this.a=f},
aA0:function aA0(){var _=this
_.e=_.d=!1
_.c=_.a=null},
bJU:function bJU(d,e){this.a=d
this.b=e},
bJS:function bJS(d){this.a=d},
bJT:function bJT(d){this.a=d},
bJQ:function bJQ(d){this.a=d},
bJV:function bJV(d){this.a=d},
bJR:function bJR(d){this.a=d}},D
J=c[1]
B=c[0]
A=c[2]
F=c[15]
G=c[33]
E=c[35]
C=a.updateHolder(c[8],C)
D=c[34]
C.EW.prototype={
gqL(){var x=this.f
if(!(x.length!==0)){x=this.e
x=x.length===0?"":A.c.gN(x)}return x},
gva(){var x=this.w
if(!(x.length!==0)){x=this.e
x=x.length>1?x[1]:""}return x}}
C.tW.prototype={}
C.a2J.prototype={}
C.rI.prototype={}
C.DG.prototype={}
C.Cv.prototype={}
C.Cw.prototype={}
C.Gy.prototype={
O(){return new C.aLA(B.ax(y.N))}}
C.aLA.prototype={
guj(){var x,w=this.d
w=w==null?null:w.a
if(w==null){w=this.a
x=w.e
w=x.length!==0?x:w.c}return w},
a1(){this.a6()
this.Ga(!1)},
Ga(d){return this.bat(d)},
bat(d){var x=0,w=B.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$Ga=B.f(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:s.l(new C.cCB(s,d))
u=4
p=s.a
o=p.c
n=p.d
m=p.e
l=p.f
k=p.r
x=7
return B.b(C.P7(p.w,d,k,m,n,l,o),$async$Ga)
case 7:j=f
r=j
if(s.c==null){x=1
break}s.l(new C.cCC(s,r))
u=2
x=6
break
case 4:u=3
h=t.pop()
q=B.U(h)
if(s.c==null){x=1
break}s.l(new C.cCD(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return B.i(v,w)
case 2:return B.h(t.at(-1),w)}})
return B.j($async$Ga,w)},
bif(d){var x,w,v=A.b.u(this.x).toLowerCase()
if(v.length===0)return!0
x=!0
if(!A.b.k(d.b.toLowerCase(),v))if(!A.b.k(d.c.toLowerCase(),v)){w=d.d
if(!A.b.k(w.toLowerCase(),v))if(!A.b.k(d.gqL().toLowerCase(),v)){x=d.r
x=x.length!==0?x:w
x=A.b.k(x.toLowerCase(),v)}}return x},
gbK0(){var x,w,v,u,t,s=this.d,r=s==null?null:s.b
if(r==null)r=D.MC
s=B.a([],y.a)
for(x=r.length,w=0;w<r.length;r.length===x||(0,B.I)(r),++w){v=r[w]
u=this.w
if(u==="todos"||u==="favoritos"||v.c===u){u=v.d
t=B.R(u).i("T<1>")
u=B.B(new B.T(u,new C.cCY(this),t),t.i("D.E"))
s.push(new C.tW(v.a,v.b,v.c,u))}}x=y.M
s=B.B(new B.T(s,new C.cCZ(),x),x.i("D.E"))
return s},
gbHZ(){var x,w,v,u,t,s=B.C(y.N,y.r),r=this.d
r=r==null?null:r.b
if(r==null)r=D.MC
x=r.length
w=0
for(;w<r.length;r.length===x||(0,B.I)(r),++w){v=r[w]
u=v.c
t=s.h(0,u)
if(t==null)t=0
s.m(0,u,t+v.d.length)}return s},
Ls(d,e){return this.b5q(d,e)},
b5q(d,e){var x=0,w=B.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$Ls=B.f(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:n=$.ba()
m=n.b
m===$&&B.c()
p=m.gaN().e.a
p=(p==null?null:p.r)==null
if(p){s.c.W(y.q).f.aw(B.bQ(null,null,null,null,null,A.r,null,B.d("Fa\xe7a login para favoritar",null,null,null,null,null,null,null,null,null),null,A.Z,null,null,null,null,null,null,null,null,null,null))
x=1
break}m=m.gaN().e.a
r=(m==null?null:m.r).a
m=e.a
q=B.bp(m,null)
u=4
p=s.y.k(0,m)
n=n.b
x=p?7:9
break
case 7:n=n.a2("jurisprudencia_favoritos").h6(0).ag("user_id",r)
p=q
x=10
return B.b(n.ag("corpus_item_id",p==null?m:p),$async$Ls)
case 10:s.l(new C.cCx(s,e))
x=8
break
case 9:n=n.a2("jurisprudencia_favoritos")
m=s.a
p=m.c
m=m.d
m=B.jx(m,0,m.length,A.aJ,!1)
x=11
return B.b(n.er(0,B.W(["user_id",r,"corpus_item_id",q,"categoria",d.b,"titulo",e.b,"conteudo",e.d,"url_origem",e.z,"slug_local",p,"numero_artigo",A.b.u(B.a6(m,"Art.",""))],y.N,y.X)),$async$Ls)
case 11:s.l(new C.cCy(s,e))
n=s.c
if(n!=null)n.W(y.q).f.aw(B.bQ(null,null,null,null,null,A.r,null,B.d("Adicionado aos favoritos",null,null,null,null,null,null,null,null,null),null,A.Z,null,null,null,null,null,null,null,null,null,null))
case 8:u=2
x=6
break
case 4:u=3
l=t.pop()
n=s.c
if(n!=null)n.W(y.q).f.aw(B.bQ(null,null,null,null,null,A.r,null,B.d("N\xe3o foi poss\xedvel favoritar agora",null,null,null,null,null,null,null,null,null),null,A.Z,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return B.i(v,w)
case 2:return B.h(t.at(-1),w)}})
return B.j($async$Ls,w)},
B(d){var x=null,w=B.a7(d,A.Y,y.w).w.a.a>=1024?56:16,v=this.b9r()
return B.bW(x,A.S,B.u(B.a([v,B.Q(this.f?D.aIx:B.bv(!0,x,B.a([B.aW(new B.b8(A.oZ,this.bdf(),x),x,x,x)],y.p),x,x,new B.L(w,16,w,96),x,x,A.C,!1),1)],y.p),A.j,x,A.d,A.e,0,A.i),x,x,x,x)},
b9r(){var x,w,v,u,t,s=this,r=null,q=s.c
q.toString
q=B.a7(q,A.bp,y.w).w
x=B.aM(!1,A.B,!0,r,B.au(!1,r,!0,A.P9,A.an,!0,r,r,r,r,r,r,r,r,r,r,r,new C.cCz(s),r,r,r,r,r,r,r),A.h,A.w,0,r,r,A.an,r,r,A.N)
w=C.dDt(s.guj())
v=s.a.d
v=B.jx(v,0,v.length,A.aJ,!1)
u=y.p
v=B.Q(B.u(B.a([D.dJQ,B.d(w+", Art. "+A.b.u(B.a6(v,"Art.","")),r,1,A.u,r,r,A.bo,r,r,r)],u),A.j,r,A.al,A.e,0,A.i),1)
w=s.r
t=w?r:new C.cCA(s)
return B.o(r,new B.b8(A.fO,B.H(B.a([A.dU,x,v,B.aT(r,r,r,r,w?D.daC:D.bac,r,r,t,r,r,r,"Atualizar cache",r),A.O],u),A.j,r,A.d,A.e,0,r,r),r),A.h,r,r,D.aCf,r,r,r,r,new B.L(0,q.r.b,0,0),r,r,r)},
bdf(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h="Art.",g="Buscar ac\xf3rd\xe3os sobre este artigo"
if(j.e!=null)return j.baV()
x=j.d
if(x==null)return A.bd
if(x.d){w=B.p(16)
v=B.a3(A.iG,1)
u=j.guj()
t=j.a.d
t=B.jx(t,0,t.length,A.aJ,!1)
s=y.p
t=B.H(B.a([D.b86,A.O,B.Q(B.d(u+", Art. "+A.b.u(B.a6(t,h,"")),i,i,i,i,i,A.fY,i,i,i),1)],s),A.j,i,A.d,A.e,0,i,i)
u=j.guj()
r=j.a.d
r=B.jx(r,0,r.length,A.aJ,!1)
u=j.Mc("STF",g,C.aQd("stf",u,A.b.u(B.a6(r,h,""))),A.aL)
r=j.guj()
q=j.a.d
q=B.jx(q,0,q.length,A.aJ,!1)
return B.o(i,B.u(B.a([t,A.y,D.dIx,A.am,u,A.a2,j.Mc("STJ",g,C.aQd("stj",r,A.b.u(B.a6(q,h,""))),A.af)],s),A.n,i,A.d,A.e,0,A.i),A.h,i,i,new B.q(A.w,i,v,w,i,i,A.k),i,i,i,i,A.ao,i,i,i)}p=j.gbK0()
o=j.gbHZ()
w=x.c
v=""+w
u=B.bZ(i,i,i,i,i,i,i,i,i,A.ea,v+" ")
t=y.p
u=B.a([B.H(B.a([D.b9Z,A.aO,B.f8(B.bZ(B.a([u,B.bZ(i,i,i,i,i,i,i,i,i,A.c1,w===1?"resultado":"resultados")],y.R),i,i,i,i,i,i,i,i,i,i),i,i,i,i,i),A.bx,D.bbl,A.bI,B.d(""+j.y.a,i,i,i,i,i,A.bo,i,i,i)],t),A.j,i,A.d,A.e,0,i,i),A.y],t)
if(o.a!==0||j.y.a!==0){w=B.p(999)
s=B.a3(D.nC,1)
v=B.a([j.aE2("todos","Todos \xb7 "+v)],t)
for(r=new B.bt(o,B.G(o).i("bt<1,2>")).gP(0);r.t();){n=r.d
q=n.a
v.push(j.aE3(q,q+" \xb7 "+n.b,q))}v.push(j.aE2("favoritos","\u2665 "+j.y.a))
A.c.v(u,B.a([B.e_(B.o(i,B.H(v,A.j,i,A.d,A.e,0,i,i),A.h,i,i,new B.q(A.w,i,s,w,i,i,A.k),i,i,i,i,A.ek,i,i,i),i,A.E,i,i,i,i,!1,A.G),A.y],t))}w=B.ae(i,i,A.f.j(0.45),i,i,i,i,i,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i)
u.push(B.cL(i,A.t,!1,i,!0,A.r,i,B.cN(),i,i,i,i,i,i,2,B.e9(i,new B.c2(4,B.p(999),D.zt),i,A.t9,i,i,i,i,!0,new B.c2(4,B.p(999),D.zt),i,i,i,i,i,A.w,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,w,"Buscar por ementa, processo\u2026",i,i,i,i,i,i,i,i,i,i,!0,!0,!1,i,D.a_4,i,i,i,i,i,i,i,i,i,i,i,i,i),A.E,!0,i,i,!0,i,!1,i,A.aI,i,i,i,i,i,i,i,i,i,1,i,i,!1,"\u2022",i,new C.cCP(j),i,i,i,!1,i,i,!1,i,!0,i,A.ao,i,i,i,i,i,i,i,i,i,i,i,A.ix,!0,A.ai,i,A.aV,i,i,i,i))
u.push(A.aD)
if(p.length===0){w=B.af(A.cc,A.a0.j(0.45),i,i,i,40)
u.push(new B.z(A.Ww,B.u(B.a([w,A.y,B.d(j.w==="favoritos"?"Nenhum favorito ainda.":"Nenhuma jurisprud\xeancia encontrada para este artigo.",i,i,i,i,i,A.Fu,A.L,i,i)],t),A.j,i,A.d,A.e,0,A.i),i))}else for(w=j.bxx(p),v=w.length,s=B.R(p).i("T<1>"),m=0;m<w.length;w.length===v||(0,B.I)(w),++m){l=w[m]
r=B.a([new B.aV(A.G,A.d,A.e,A.j,i,A.i,i,0,B.a([C.dlN(l),A.ag,D.XQ,A.ag,B.d(""+new B.T(p,new C.cCQ(l),s).cO(0,0,new C.cCR())+" itens",i,i,i,i,i,A.d7,i,i,i)],t),i),A.a2],t)
for(q=A.c.gP(p),k=new B.jn(q,new C.cCS(l));k.t();)A.c.v(r,B.a([j.baU(q.gC(0)),A.M],t))
r.push(A.am)
A.c.v(u,r)}return B.u(u,A.n,i,A.d,A.e,0,A.i)},
bxx(d){var x=new B.a1(d,new C.cCT(),B.R(d).i("a1<1,e>")).ds(0),w=B.B(x,B.G(x).c)
A.c.bG(w,new C.cCU())
return w},
aE3(d,e,f){var x,w,v,u=null,t=this.w===d,s=f!=null
if(s)x=f==="STF"?A.aL:A.af
else x=A.bG
w=t?x:A.F
v=B.p(999)
if(t)s=s?A.f:A.A
else s=A.a0
return B.cq(u,B.o(A.v,B.d(e,u,u,u,u,u,B.ae(u,u,s,u,u,u,u,u,u,u,u,13,u,u,A.V,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),A.h,u,u,new B.q(w,u,u,v,u,u,A.k),u,36,u,u,A.nL,u,u,u),A.E,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.cCX(this,d),u,u,u,u,u,u,u,u,u,u,!1,A.aG)},
aE2(d,e){return this.aE3(d,e,null)},
baU(d){var x,w,v,u,t=null,s=d.d,r=new B.a1(s,new C.cCE(),B.R(s).i("a1<1,e>")).bC(0,new C.cCF()),q=B.j7(r,4,r.$ti.i("D.E")).a4(0," \xb7 ")
r=B.p(16)
x=B.a3(A.iG,1)
w=y.p
v=B.a([B.d(d.b,t,1,A.u,t,t,A.n_,t,t,t)],w)
if(q.length!==0)A.c.v(v,B.a([A.aR,B.d(q,t,1,A.u,t,t,A.bo,t,t,t)],w))
v=B.Q(B.u(v,A.n,t,A.d,A.e,0,A.i),1)
u=B.p(999)
return B.cq(t,B.o(t,B.H(B.a([v,A.ag,B.o(A.v,B.d(""+s.length,t,t,t,t,t,D.dpi,t,t,t),A.h,t,A.Sw,new B.q(A.bG,t,t,u,t,t,A.k),t,24,t,t,E.XB,t,t,t),A.bI,E.BT],w),A.j,t,A.d,A.e,0,t,t),A.h,t,t,new B.q(A.w,t,x,r,t,t,A.k),t,t,t,t,A.bK,t,t,t),A.E,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new C.cCG(this,d),t,t,t,t,t,t,t,t,t,t,!1,A.aG)},
Mc(d,e,f,g){var x=null,w=g.j(0.16),v=B.p(12),u=B.a3(g.j(0.45),1),t=y.p
return B.cq(x,B.o(x,B.H(B.a([B.Q(B.u(B.a([B.d(d,x,x,x,x,x,B.ae(x,x,g,x,x,x,x,x,x,x,x,16,x,x,A.J,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),B.d(e,x,x,x,x,x,B.ae(x,x,g.j(0.85),x,x,x,x,x,x,x,x,12,x,x,x,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],t),A.n,x,A.d,A.e,0,A.i),1),B.af(A.fA,g,x,x,x,18)],t),A.j,x,A.d,A.e,0,x,x),A.h,x,x,new B.q(w,x,u,v,x,x,A.k),x,x,x,x,A.ae,x,x,x),A.E,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cCI(f),x,x,x,x,x,x,x,x,x,x,!1,A.aG)},
baV(){var x,w,v,u,t=this,s=null,r="Art.",q=A.mh.j(0.45),p=B.p(16),o=B.a3(A.ax.j(0.35),1),n=t.guj(),m=t.a.d
m=B.jx(m,0,m.length,A.aJ,!1)
x=y.p
m=B.H(B.a([D.bcB,A.O,B.Q(B.d(n+", Art. "+A.b.u(B.a6(m,r,"")),s,s,s,s,s,A.fY,s,s,s),1),B.eJ(D.b6A,s,A.QE,new C.cCH(t),s)],x),A.j,s,A.d,A.e,0,s,s)
n=t.guj()
w=t.a.d
w=B.jx(w,0,w.length,A.aJ,!1)
n=t.Mc("STF","Pesquisar ac\xf3rd\xe3os no STF",C.aQd("stf",n,A.b.u(B.a6(w,r,""))),A.aL)
w=t.guj()
v=t.a.d
v=B.jx(v,0,v.length,A.aJ,!1)
w=t.Mc("STJ","Pesquisar ac\xf3rd\xe3os no STJ",C.aQd("stj",w,A.b.u(B.a6(v,r,""))),A.af)
v=t.guj()
u=t.a.d
u=B.jx(u,0,u.length,A.aJ,!1)
return B.o(s,B.u(B.a([m,A.y,D.dB6,A.am,n,A.a2,w,A.a2,t.Mc("Jusbrasil","Pesquisa unificada em todos os tribunais",C.aQd("jusbrasil",v,A.b.u(B.a6(u,r,""))),A.a0)],x),A.n,s,A.d,A.e,0,A.i),A.h,s,s,new B.q(q,s,o,p,s,s,A.k),s,s,s,s,A.ao,s,s,s)},
b2U(d){var x=this.c
x.toString
B.dj(A.S,null,new C.cCv(this,d),null,x,!0,!0,!0,A.dK,null,!1,!1,y.H)},
baX(d,e,f){var x,w,v,u=this,t=null,s=u.y.k(0,e.a),r=B.p(16),q=B.a3(A.iG,1),p=y.p,o=B.a([],p),n=e.b
if(n.length!==0)o.push(B.d(n,t,t,t,t,t,D.dsL,t,t,t))
n=e.x
if(n.length!==0){x=A.af.j(0.15)
w=B.p(999)
v=B.a3(A.af.j(0.35),1)
o.push(B.o(t,B.d(n.toUpperCase(),t,t,t,t,t,D.dfm,t,t,t),A.h,t,t,new B.q(x,t,v,w,t,t,A.k),t,t,t,t,A.Jr,t,t,t))}o=B.a([B.cA(A.aF,o,A.aK,t,6,8)],p)
n=e.c
if(n.length!==0)A.c.v(o,B.a([A.ad,B.d(n,t,t,t,t,t,A.iv,t,t,t)],p))
o=B.Q(B.u(o,A.n,t,A.d,A.e,0,A.i),1)
n=s?"Remover favorito":"Favoritar"
x=s?A.cE:A.cb
o=B.a([B.H(B.a([o,B.aT(t,t,t,t,B.af(x,s?A.cr:A.a0,t,t,t,t),t,t,new C.cCK(u,d,e,f),t,t,t,n,t)],p),A.n,t,A.d,A.e,0,t,t)],p)
if(e.gva().length!==0)A.c.v(o,B.a([A.au,B.d(e.gva(),t,t,t,t,t,B.ae(t,t,A.f.j(0.85),t,t,t,t,t,t,t,t,14,t,t,t,t,1.55,!0,t,t,t,t,t,t,t,t),t,t,t)],p))
o.push(A.y)
p=B.a([],p)
if(e.gqL().length!==0)p.push(B.Q(u.ass("Ver tese",A.cc,A.bG,A.A,new C.cCL(u,d,e)),1))
if(e.gqL().length!==0){n=e.r
n=(n.length!==0?n:e.d).length!==0}else n=!1
if(n)p.push(A.O)
n=e.r
if((n.length!==0?n:e.d).length!==0)p.push(B.Q(u.ass("Ver ementa",A.bS,D.nC,A.f,new C.cCM(u,d,e)),1))
p.push(A.O)
p.push(B.Q(u.ast("Copiar",A.k9,A.F,A.f,new C.cCN(u,e),!0),1))
o.push(B.H(p,A.j,t,A.d,A.e,0,t,t))
return B.o(t,B.u(o,A.n,t,A.d,A.e,0,A.i),A.h,t,t,new B.q(A.w,t,q,r,t,t,A.k),t,t,t,t,A.ae,t,t,t)},
ast(d,e,f,g,h,i){var x=null,w=B.p(999),v=i?B.a3(D.vP,1):x
return B.cq(x,B.o(A.v,B.H(B.a([B.af(e,g,x,x,x,16),A.aO,new B.bX(1,A.ar,B.d(d,x,1,A.u,x,x,B.ae(x,x,g,x,x,x,x,x,x,x,x,13,x,x,A.V,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),x)],y.p),A.j,x,A.d,A.H,0,x,x),A.h,x,x,new B.q(f,x,v,w,x,x,A.k),x,44,x,x,x,x,x,x),A.E,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,h,x,x,x,x,x,x,x,x,x,x,!1,A.aG)},
ass(d,e,f,g,h){return this.ast(d,e,f,g,h,!1)},
azv(d,e,f){var x=this.c
x.toString
B.dj(A.S,null,new C.cCw(this,d,e,f),null,x,!0,!0,!0,A.dK,null,!1,!1,y.H)}}
C.Nx.prototype={
O(){return new C.aae()}}
C.aae.prototype={
gOF(){var x=this.a,w=x.e
return(w==="tese"||w==="ambos")&&x.d.gqL().length!==0},
gOE(){var x,w=this.a,v=w.e
if(!(v==="ementa"||v==="ambos"))return!1
w=w.d
x=w.r
x=x.length!==0?x:w.d
if(x.length===0)return!1
w=new C.bMZ()
return!J.x(w.$1(x),w.$1(this.a.d.gqL()))},
gZo(){var x=this.a.e
if(x==="tese")x="Tese"
else x=x==="ementa"?"Ementa":"Inteiro teor"
return x},
Ya(){var x=0,w=B.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$Ya=B.f(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:s.l(new C.bMW(s))
u=4
o=$.ba().b
o===$&&B.c()
o=o.ax
o===$&&B.c()
n=y.N
r=B.C(n,n)
J.bo(r,"titulo",s.a.d.b)
J.bo(r,"categoria",s.a.c.b)
J.bo(r,"tribunal",s.a.c.c)
J.bo(r,"numero_processo",s.a.d.c)
J.bo(r,"situacao",s.a.d.x)
if(s.gOF())J.bo(r,"tese",s.a.d.gqL())
if(s.gOE()){n=s.a.d
m=n.r
n=m.length!==0?m:n.d
J.bo(r,"ementa",n)}J.bo(r,"descricao",s.a.d.gva())
J.bo(r,"lei",s.a.f)
J.bo(r,"artigo","Art. "+s.a.r)
x=7
return B.b(o.qx("jurisprudencia-explicar",r).aV(0,A.mq),$async$Ya)
case 7:q=e
p=C.aPO(q.a)
if(C.pI(J.w(p,"error")).length!==0){r=B.aK(C.pI(J.w(p,"error")))
throw B.r(r)}if(s.c==null){x=1
break}s.l(new C.bMX(s,p))
u=2
x=6
break
case 4:u=3
k=t.pop()
if(s.c==null){x=1
break}s.l(new C.bMY(s))
s.c.W(y.q).f.aw(B.bQ(null,null,null,null,null,A.r,null,B.d("Falha ao gerar explica\xe7\xe3o",null,null,null,null,null,null,null,null,null),null,A.Z,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return B.i(v,w)
case 2:return B.h(t.at(-1),w)}})
return B.j($async$Ya,w)},
WB(){var x=0,w=B.k(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m,l
var $async$WB=B.f(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
p=t.a
o=p.d.b
o=o.length===0?t.gZo():o+", "+t.gZo()
s=B.a([new B.Y("Lei",p.f+", Art. "+p.r)],y.L)
p=t.a.d.c
if(p.length!==0)J.bh(s,new B.Y("Processo",p))
if(t.a.d.gva().length!==0)J.bh(s,new B.Y("Descri\xe7\xe3o",t.a.d.gva()))
if(t.gOF())J.bh(s,new B.Y("Tese",t.a.d.gqL()))
if(t.gOE()){p=t.a.d
n=p.r
p=n.length!==0?n:p.d
J.bh(s,new B.Y("Ementa",p))}p=t.a.d.z
if(p.length!==0)J.bh(s,new B.Y("Fonte",p))
r=C.eak(s,o)
s=t.a
p=s.f
s=s.r
o=B.P('[\\\\/:*?"<>|]',!0,!1,!1,!1)
s=B.a6("Jurisprud\xeancia - "+p+" - Art. "+s+".pdf",o," ")
p=B.P("\\s+",!0,!1,!1,!1)
q=B.a6(s,p," ")
s=$.x9()
p=B.a([B.bFO(r,"application/pdf",q)],y.S)
o=B.a([q],y.s)
n=t.a
x=6
return B.b(s.ic(0,B.yH(o,p,null,"Jurisprud\xeancia, "+n.f+", Art. "+n.r)),$async$WB)
case 6:v=1
x=5
break
case 3:v=2
l=u.pop()
s=t.c
if(s!=null)s.W(y.q).f.aw(B.bQ(null,null,null,null,null,A.r,null,B.d("Falha ao gerar PDF",null,null,null,null,null,null,null,null,null),null,A.Z,null,null,null,null,null,null,null,null,null,null))
x=5
break
case 2:x=1
break
case 5:return B.i(null,w)
case 1:return B.h(u.at(-1),w)}})
return B.j($async$WB,w)},
B(d){var x,w,v,u,t,s=this,r=null,q=s.a.d,p=B.a7(d,A.Y,y.w).w,o=C.dlN(s.a.c.c),n=B.p(6),m=y.p
n=B.a([o,B.o(r,B.d(s.a.c.b,r,r,r,r,r,A.yW,r,r,r),A.h,r,r,new B.q(A.w,r,r,n,r,r,A.k),r,r,r,r,A.i8,r,r,r)],m)
o=q.x
if(o.length!==0){x=A.af.j(0.15)
w=B.p(999)
v=B.a3(A.af.j(0.35),1)
n.push(B.o(r,B.d(o.toUpperCase(),r,r,r,r,r,D.dmH,r,r,r),A.h,r,r,new B.q(x,r,v,w,r,r,A.k),r,r,r,r,A.Jr,r,r,r))}o=B.cA(A.aF,n,A.aK,r,6,6)
n=q.b
o=B.a([o,A.a2,B.d(n.length===0?s.gZo():n+", "+s.gZo(),r,r,r,r,r,D.aq4,r,r,r)],m)
if(q.gva().length!==0)A.c.v(o,B.a([A.au,B.d(q.gva(),r,r,r,r,r,B.ae(r,r,A.f.j(0.8),r,r,r,r,r,r,r,r,14,r,r,r,r,1.5,!0,r,r,r,r,r,r,r,r),r,r,r)],m))
n=q.c
if(n.length!==0)A.c.v(o,B.a([A.au,B.d(n,r,r,r,r,r,A.iv,r,r,r)],m))
o=B.H(B.a([B.Q(B.u(o,A.n,r,A.d,A.e,0,A.i),1),B.aT(r,r,r,r,A.fl,r,r,new C.bN0(d),r,r,r,"Fechar",r)],m),A.n,r,A.d,A.e,0,r,r)
n=B.a([],m)
if(s.gOF()){x=s.aDz("Tese")
w=B.p(12)
v=B.a3(A.iG,1)
A.c.v(n,B.a([x,B.o(r,B.d(q.gqL(),r,r,r,r,r,B.ae(r,r,A.f.j(0.9),r,r,r,r,r,r,r,r,15,r,r,r,r,1.65,!0,r,r,r,r,r,r,r,r),r,r,r),A.h,r,r,new B.q(A.w,r,v,w,r,r,A.k),r,r,r,r,A.ae,r,r,r),A.d1],m))}if(s.gOE()){x=s.aDz("Ementa")
w=q.r
w=w.length!==0?w:q.d
A.c.v(n,B.a([x,B.d(w,r,r,r,r,r,B.ae(r,r,A.f.j(0.9),r,r,r,r,r,r,r,r,15,r,r,r,r,1.65,!0,r,r,r,r,r,r,r,r),r,r,r),A.d1],m))}if(!s.gOF()&&!s.gOE())n.push(D.cHp)
if(s.e||s.d!=null){x=B.H(B.a([D.b7s,A.aO,D.dKd,A.ag,B.Q(B.AN(A.ax.j(0.35),r,r),1)],m),A.j,r,A.d,A.e,0,r,r)
w=A.ax.j(0.06)
v=B.p(12)
u=B.a3(A.ax.j(0.35),1)
if(s.e&&s.d==null)t=D.d4O
else{t=s.d
if(t==null)t=""
t=B.d(t,r,r,r,r,r,B.ae(r,r,A.f.j(0.9),r,r,r,r,r,r,r,r,14,r,r,r,r,1.6,!0,r,r,r,r,r,r,r,r),r,r,r)}A.c.v(n,B.a([x,A.a2,B.o(r,t,A.h,r,r,new B.q(w,r,u,v,r,r,A.k),r,r,r,r,A.ae,r,r,r)],m))}n=B.Q(B.bv(!0,r,n,r,r,D.aYt,r,r,A.C,!1),1)
x=B.a([],m)
if(q.z.length!==0)x.push(s.a98("Abrir no site",A.fA,new C.bN1(q)))
x.push(s.a98("Baixar PDF",A.pU,s.gb7u()))
x.push(s.aqN("Explicar",A.fT,s.e?r:s.gbhv(),A.mh,A.bl))
x.push(s.a98("Copiar tudo",A.k9,new C.bN2(s,q,d)))
return new B.a2(r,p.a.b*0.9,B.u(B.a([new B.z(D.Xf,o,r),A.nJ,n,B.o(r,B.cA(A.aF,x,A.aK,r,8,8),A.h,r,r,D.SI,r,r,r,r,A.b4,r,r,r)],m),A.j,r,A.d,A.e,0,A.i),r)},
aDz(d){var x=null
return new B.z(A.bt,B.H(B.a([B.d(d.toUpperCase(),x,x,x,x,x,D.dh6,x,x,x),A.ag,D.XQ],y.p),A.j,x,A.d,A.e,0,x,x),x)},
aqN(d,e,f,g,h){var x=null,w=h==null,v=w?A.F:h,u=B.p(10)
w=w?B.a3(D.vP,1):x
return B.cq(x,B.o(A.v,B.H(B.a([B.af(e,g,x,x,x,16),A.aO,B.d(d,x,x,x,x,x,B.ae(x,x,g,x,x,x,x,x,x,x,x,13.5,x,x,A.V,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],y.p),A.j,x,A.d,A.H,0,x,x),A.h,x,D.aAZ,new B.q(v,x,w,u,x,x,A.k),x,44,x,x,A.nL,x,x,x),A.E,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,x,x,x,x,!1,A.aG)},
a98(d,e,f){return this.aqN(d,e,f,A.f,null)}}
C.GD.prototype={
O(){return new C.aLP(B.ax(y.N))}}
C.aLP.prototype={
a1(){this.a6()
this.mI()},
mI(){var x=0,w=B.k(y.H),v=1,u=[],t=this,s,r,q,p,o,n
var $async$mI=B.f(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
t.a.toString
r=$.ba().b
r===$&&B.c()
n=J
x=6
return B.b(C.Dj(r.a2("jurisprudencia_prontas").aQ(0,"*").ag("tribunal",t.a.c.toUpperCase()).cg(0,"ramo",!0).cg(0,"assunto",!0).cg(0,"ordem",!0).cg(0,"titulo",!0)),$async$mI)
case 6:r=n.br(e,C.e8H(),y.k)
r=B.B(r,r.$ti.i("ao.E"))
q=r
s=q
if(t.c!=null)t.l(new C.cNP(t,s))
v=1
x=5
break
case 3:v=2
o=u.pop()
if(t.c!=null)t.l(new C.cNQ(t))
x=5
break
case 2:x=1
break
case 5:return B.i(null,w)
case 1:return B.h(u.at(-1),w)}})
return B.j($async$mI,w)},
B(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=B.a7(d,A.Y,y.w).w.a.a>=1024?56:16,m=p.a.c.toUpperCase()==="STF"?D.cYF:D.cYZ,l=A.b.u(p.e).toLowerCase(),k=p.d
if(k==null)k=D.bZj
k=J.cw(k,new C.cNW(l))
x=B.B(k,k.$ti.i("D.E"))
w=C.e3W(x)
k=p.a.c
v=A.f.j(0.95)
u=B.p(999)
t=y.p
k=C.dAv(B.o(o,B.H(B.a([B.af(A.dQ,A.l_.j(0.7),o,o,o,18),B.Q(B.cL(o,A.t,!1,o,!0,A.r,o,B.cN(),o,o,o,o,o,o,2,B.e9(o,A.kM,o,D.WD,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.ae(o,o,A.l_.j(0.5),o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),"Buscar tema ou ramo",o,o,o,o,o,o,o,o,o,o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),A.E,!0,o,o,!0,o,!1,o,A.aI,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,new C.cNX(p),o,o,o,!1,o,o,!1,o,!0,o,A.ao,o,o,o,o,o,o,o,o,o,o,o,D.dk_,!0,A.ai,o,A.aV,o,o,o,o),1)],t),A.j,o,A.d,A.e,0,o,o),A.h,o,o,new B.q(v,o,o,u,o,o,A.k),o,o,o,o,A.c9,o,o,o),d,"Cole\xe7\xf5es",A.dl,o,!1,m.b,m.a.toUpperCase(),k.toUpperCase())
if(p.d==null)v=D.cGX
else if(w.length===0){v=B.p(16)
u=B.a3(D.vP,1)
v=B.o(o,B.u(B.a([D.dwm,A.au,B.d("A cole\xe7\xe3o de "+p.a.c.toUpperCase()+" ainda n\xe3o foi importada. Pe\xe7a ao administrador para rodar a importa\xe7\xe3o.",o,o,o,o,o,A.iv,A.L,o,o)],t),A.j,o,A.d,A.e,0,A.i),A.h,o,o,new B.q(o,o,u,v,o,o,A.k),o,o,o,o,A.cu,o,o,o)}else{v=B.a([],t)
for(u=w.length,s=l.length!==0,r=0;r<w.length;w.length===u||(0,B.I)(w),++r){q=w[r]
A.c.v(v,B.a([p.bkC(q.a,q.b,s),A.y],t))}v=B.u(v,A.j,o,A.d,A.e,0,A.i)}return B.bW(o,A.S,B.bv(!0,o,B.a([k,new B.z(new B.L(n,24,n,0),B.aW(new B.b8(A.oZ,v,o),o,o,o),o)],t),o,o,D.Jg,o,o,A.C,!1),o,o,o,o)},
bkC(d,e,f){var x,w,v,u=null,t=f||this.f.k(0,d),s=B.p(16),r=B.a3(A.iG,1),q=B.d(d,u,u,u,u,u,A.yJ,u,u,u),p=J.O(e),o=p.gD(e),n=p.gD(e)===1?"":"s",m=y.p
n=B.Q(B.u(B.a([q,A.aR,B.d(""+o+" tema"+n,u,u,u,u,u,A.jG,u,u,u)],m),A.n,u,A.d,A.e,0,A.i),1)
q=B.a([B.cq(u,new B.z(A.hE,B.H(B.a([n,B.af(t?A.KL:A.pP,A.a0,u,u,u,18)],m),A.j,u,A.d,A.e,0,u,u),u),A.E,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.cNT(this,d),u,u,u,u,u,u,u,u,u,u,!1,A.aG)],m)
if(t){o=B.a([A.nJ],m)
for(x=0;x<p.gD(e);++x){n=B.a([],m)
if(p.h(e,x).d.length!==0){w=p.h(e,x)
v=A.af.j(0.85)
n.push(B.d(w.d.toUpperCase(),u,u,u,u,u,new B.m(!0,v,u,u,u,u,10.5,A.D,u,0.8,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),u,u,u))}n.push(B.d(p.h(e,x).e,u,u,u,u,u,A.Q0,u,u,u))
n=B.a([B.cq(u,new B.z(A.ej,new B.aV(A.G,A.d,A.e,A.j,u,A.i,u,0,B.a([new B.aN(1,A.P,B.u(n,A.n,u,A.d,A.e,0,A.i),u),E.BT],m),u),u),A.E,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.cNU(this,e,x),u,u,u,u,u,u,u,u,u,u,!1,A.aG)],m)
if(x<p.gD(e)-1)n.push(D.aUM)
A.c.v(o,n)}A.c.v(q,o)}return B.o(u,B.u(q,A.j,u,A.d,A.e,0,A.i),A.h,u,u,new B.q(A.w,u,r,s,u,u,A.k),u,u,u,u,u,u,u,u)}}
C.Mu.prototype={
O(){return new C.aLO()}}
C.aLO.prototype={
a1(){var x=this
x.a6()
x.d=x.a.e
x.Xc()},
Xc(){var x=0,w=B.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$Xc=B.f(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.d!=null){s.e=!1
s.Ae(!1)
x=1
break}u=4
q={}
q.a=null
s.a.toString
p=$.ba().b
p===$&&B.c()
p=p.a2("jurisprudencia_prontas").aQ(0,"*")
o=s.a.d
x=7
return B.b(C.Dj(p.ag("slug",B.jx(o,0,o.length,A.aJ,!1)).bX(1)),$async$Xc)
case 7:n=e
r=n
if(J.co(r))q.a=C.du3(J.eS(r))
if(s.c==null){x=1
break}s.l(new C.cNI(q,s))
if(q.a!=null)s.Ae(!1)
u=2
x=6
break
case 4:u=3
l=t.pop()
if(s.c!=null)s.l(new C.cNJ(s))
x=6
break
case 3:x=2
break
case 6:case 1:return B.i(v,w)
case 2:return B.h(t.at(-1),w)}})
return B.j($async$Xc,w)},
Ae(d){return this.baA(d)},
baA(d){var x=0,w=B.k(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$Ae=B.f(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=s.d
if(p==null){x=1
break}s.l(new C.cNF(s))
u=4
s.a.toString
x=7
return B.b(s.W3(p,d),$async$Ae)
case 7:r=f
if(s.c==null){x=1
break}s.l(new C.cNG(s,r))
u=2
x=6
break
case 4:u=3
o=t.pop()
if(s.c==null){x=1
break}s.l(new C.cNH(s))
x=6
break
case 3:x=2
break
case 6:case 1:return B.i(v,w)
case 2:return B.h(t.at(-1),w)}})
return B.j($async$Ae,w)},
W3(d,e){return this.b4b(d,e)},
b4b(a3,a4){var x=0,w=B.k(y.T),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$W3=B.f(function(a5,a6){if(a5===1)return B.h(a6,w)
for(;;)switch(x){case 0:a1=$.ba().b
a1===$&&B.c()
a1=a1.ax
a1===$&&B.c()
u=y.N
a2=C
x=3
return B.b(a1.qx("jurisprudencia-prontas-scrape",B.W(["pesquisa_id",a3.a,"force",a4],u,y.K)).aV(0,A.mq),$async$W3)
case 3:t=a2.aPO(a6.a)
a1=B.a([],y.C)
s=y.g.a(t.h(0,"acordaos"))
s=J.ag(s==null?A.dD:s)
r=y.f
q=y.z
while(s.t()){p=s.gC(s)
if(r.b(p)){o=J.cD(p,u,q)
n=o.h(0,"id")
n=n==null?null:A.b.u(J.a0(n))
if(n==null)n=""
m=o.h(0,"ordem")
if(typeof m=="number")m=A.l.ab(m)
else{m=m==null?null:A.b.u(J.a0(m))
m=B.bp(m==null?"":m,null)
if(m==null)m=0}l=o.h(0,"titulo")
l=l==null?null:A.b.u(J.a0(l))
if(l==null)l=""
k=o.h(0,"orgao")
k=k==null?null:A.b.u(J.a0(k))
if(k==null)k=""
j=o.h(0,"relator")
j=j==null?null:A.b.u(J.a0(j))
if(j==null)j=""
i=o.h(0,"data_julgamento")
i=i==null?null:A.b.u(J.a0(i))
if(i==null)i=""
h=o.h(0,"data_publicacao")
h=h==null?null:A.b.u(J.a0(h))
if(h==null)h=""
g=o.h(0,"ementa")
g=g==null?null:A.b.u(J.a0(g))
if(g==null)g=""
f=o.h(0,"url_inteiro_teor")
f=f==null?null:A.b.u(J.a0(f))
if(f==null)f=""
e=o.h(0,"observacao")
e=e==null?null:A.b.u(J.a0(e))
if(e==null)e=""
d=o.h(0,"url_pdf")
d=d==null?null:A.b.u(J.a0(d))
if(d==null)d=""
a0=o.h(0,"ementa_refinada")
a0=a0==null?null:A.b.u(J.a0(a0))
if(a0==null)a0=""
o=o.h(0,"observacao_refinada")
o=o==null?null:A.b.u(J.a0(o))
a1.push(new C.DG(n,m,l,k,j,i,h,g,f,e,d,a0,o==null?"":o))}}v=a1
x=1
break
case 1:return B.i(v,w)}})
return B.j($async$W3,w)},
B(d){var x,w,v=this,u=null,t=B.a7(d,A.Y,y.w).w.a.a>=1024?56:16,s=v.d,r=v.a.c,q=s==null,p=q?u:s.e
if(p==null)p=""
if(q)x=""
else{x=s.c
w=s.d
x=(x+(w.length!==0?" \xb7 "+w:"")).toUpperCase()}q=q?u:new C.cNO(v)
return B.bW(u,A.S,B.bv(!0,u,B.a([C.dAv(u,d,"Pesquisa Pronta",A.dl,q,v.r,x,p,r.toUpperCase()),new B.z(new B.L(t,24,t,0),B.aW(new B.b8(D.aB3,v.bdg(s),u),u,u,u),u)],y.p),u,u,D.Jg,u,u,A.C,!1),u,u,u,u)},
bdg(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null
if(m.e)return D.cGJ
if(d==null){x=B.p(16)
return B.o(l,D.aR0,A.h,l,l,new B.q(l,l,B.a3(D.vP,1),x,l,l,A.k),l,l,l,l,A.cu,l,l,l)}w=m.f
x=d.c
v=d.d
u=y.p
v=B.a([D.b7Y,A.aO,B.Q(B.d(x+(v.length!==0?" \xb7 "+v:""),l,l,l,l,l,A.jG,l,l,l),1)],u)
x=w!=null
if(x){t=J.O(w)
s=t.gD(w)
t=t.gD(w)===1?"":"S"
v.push(B.d(""+s+" AC\xd3RD\xc3O"+t,l,l,l,l,l,D.PN,l,l,l))}v=B.a([B.H(v,A.j,l,A.d,A.e,0,l,l),A.am],u)
if(x)x=m.r&&J.bE(w)
else x=!0
if(x)v.push(new B.z(A.pD,B.H(B.a([D.Pd,A.ag,B.d("Buscando ac\xf3rd\xe3os no "+m.a.c.toUpperCase()+"\u2026",l,l,l,l,l,A.kH,l,l,l)],u),A.j,l,A.al,A.e,0,l,l),l))
else if(m.w!=null){x=A.cr.j(0.1)
t=B.p(16)
s=B.a3(A.cr.j(0.4),1)
r=m.w
r.toString
v.push(B.o(l,B.u(B.a([D.dH0,A.ad,B.d(r,l,l,l,l,l,A.bo,l,l,l),A.y,m.asD("Tentar novamente",A.fS,new C.cNK(m))],u),A.n,l,A.d,A.e,0,A.i),A.h,l,l,new B.q(x,l,s,t,l,l,A.k),l,l,l,l,A.ae,l,l,l))}else{x=J.O(w)
if(x.gaa(w)){x=B.p(16)
t=B.a3(D.vP,1)
v.push(B.o(l,B.u(B.a([D.dvk,A.au,D.dJa,A.am,m.asD("Abrir no "+m.a.c.toUpperCase(),A.fA,new C.cNL(d))],u),A.j,l,A.d,A.e,0,A.i),A.h,l,l,new B.q(l,l,t,x,l,l,A.k),l,l,l,l,A.cu,l,l,l))}else{t=B.p(16)
s=B.a3(D.nC,1)
r=B.a([],u)
for(q=0;q<x.gD(w);++q){p=B.a([B.d(x.h(w,q).c,l,1,A.u,l,l,A.uY,l,l,l)],u)
if(x.h(w,q).e.length!==0||x.h(w,q).f.length!==0){o=B.a([],u)
if(x.h(w,q).e.length!==0){n=x.h(w,q)
o.push(new B.aV(A.G,A.d,A.H,A.j,l,A.i,l,0,B.a([B.af(A.ib,A.a0,l,l,l,11),A.bI,B.d(n.e,l,l,l,l,l,E.yS,l,l,l)],u),l))}if(x.h(w,q).f.length!==0){n=x.h(w,q)
o.push(new B.aV(A.G,A.d,A.H,A.j,l,A.i,l,0,B.a([B.af(A.wT,A.a0,l,l,l,11),A.bI,B.d(n.f,l,l,l,l,l,E.yS,l,l,l)],u),l))}A.c.v(p,B.a([A.ad,new B.nq(A.aF,10,0,A.aK,o,l)],u))}p=B.a([B.cq(l,new B.z(A.jm,new B.aV(A.G,A.d,A.e,A.n,l,A.i,l,0,B.a([new B.aN(1,A.P,B.u(p,A.n,l,A.d,A.e,0,A.i),l),E.BT],u),l),l),A.E,!1,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new C.cNM(m,w,q),l,l,l,l,l,l,l,l,l,l,!1,A.aG)],u)
if(q<x.gD(w)-1)p.push(A.nJ)
A.c.v(r,p)}x=B.o(l,B.u(r,A.j,l,A.d,A.e,0,A.i),A.h,l,l,new B.q(A.w,l,s,t,l,l,A.k),l,l,l,l,l,l,l,l)
t=B.p(16)
s=B.a3(D.nC,1)
A.c.v(v,B.a([x,A.y,B.cq(l,B.o(A.v,B.H(B.a([D.b8S,A.O,new B.bX(1,A.ar,B.d("VER TUDO NO PORTAL OFICIAL DO "+m.a.c.toUpperCase(),l,1,A.u,l,l,A.Q_,l,l,l),l)],u),A.j,l,A.d,A.H,0,l,l),A.h,l,l,new B.q(l,l,s,t,l,l,A.k),l,l,l,l,A.hE,l,l,l),A.E,!1,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new C.cNN(d),l,l,l,l,l,l,l,l,l,l,!1,A.aG)],u))}}return B.u(v,A.n,l,A.d,A.e,0,A.i)},
asD(d,e,f){var x=null,w=B.p(999)
return B.cq(x,B.o(x,B.H(B.a([B.af(e,A.f,x,x,x,13),A.aO,B.d(d.toUpperCase(),x,x,x,x,x,D.doY,x,x,x)],y.p),A.j,x,A.d,A.H,0,x,x),A.h,x,x,new B.q(A.i1,x,x,w,x,x,A.k),x,x,x,x,A.tb,x,x,x),A.E,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,x,x,x,x,!1,A.aG)},
b2G(d){var x=this.c
x.toString
B.dj(A.S,null,new C.cNE(this,d),null,x,!0,!0,!0,A.dK,null,!1,!1,y.H)}}
C.Nv.prototype={
O(){return new C.aab()},
bY0(d){return this.d.$1(d)}}
C.aab.prototype={
gA2(){var x=this.d
return x===$?this.d=this.a.c:x},
a1(){this.a6()
this.a_I()},
a_I(){var x=0,w=B.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$a_I=B.f(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.gA2().a.length===0||s.gA2().Q.length!==0){x=1
break}s.l(new C.bMg(s))
u=4
o=$.ba().b
o===$&&B.c()
o=o.ax
o===$&&B.c()
n=y.N
x=7
return B.b(o.qx("jurisprudencia-refinar",B.W(["resultado_id",s.gA2().a],n,n)).aV(0,A.mq),$async$a_I)
case 7:r=e
q=C.aPO(r.a)
if(s.c==null){x=1
break}o=s.gA2()
n=C.pI(J.w(q,"ementa_refinada"))
m=C.pI(J.w(q,"observacao_refinada"))
n=n.length!==0?n:o.Q
m=m.length!==0?m:o.as
p=new C.DG(o.a,o.b,o.c,o.d,o.e,o.f,o.r,o.w,o.x,o.y,o.z,n,m)
s.l(new C.bMh(s,p))
s.a.bY0(p)
u=2
x=6
break
case 4:u=3
k=t.pop()
if(s.c==null){x=1
break}s.l(new C.bMi(s))
x=6
break
case 3:x=2
break
case 6:case 1:return B.i(v,w)
case 2:return B.h(t.at(-1),w)}})
return B.j($async$a_I,w)},
MJ(d){return this.bdw(d)},
bdw(d){var x=0,w=B.k(y.H),v,u=this,t,s,r
var $async$MJ=B.f(function(e,f){if(e===1)return B.h(f,w)
for(;;)switch(x){case 0:t=C.dEc(u.gA2())
s=B.R(d)
r=new B.et(new B.T(d,new C.bMe(t),s.i("T<1>")),new C.bMf(t),s.i("et<1,e>")).a4(0,"\n\n---\n\n")
if(r.length===0){u.c.W(y.q).f.aw(B.bQ(null,null,null,null,null,A.r,null,B.d("Nada dispon\xedvel para copiar",null,null,null,null,null,null,null,null,null),null,A.Z,null,null,null,null,null,null,null,null,null,null))
x=1
break}s=u.c
s.toString
x=3
return B.b(C.ajf(s,r),$async$MJ)
case 3:case 1:return B.i(v,w)}})
return B.j($async$MJ,w)},
b34(){var x,w,v,u,t,s,r=C.dEc(this.gA2()),q=y.N,p=y.v,o=B.C(q,p)
for(x=["ementa","tema","tese"],w=x.length,v=0;v<w;++v){u=x[v]
t=r.h(0,u)
o.m(0,u,(t==null?"":t).length!==0)}s=B.W(["ementa",!1,"tema",!1,"tese",!1],q,p)
q=this.c
q.toString
B.dj(A.S,null,new C.bMd(this,o,s),null,q,!0,!0,!0,A.dK,null,!1,!1,y.H)},
B(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=p.gA2(),m=n.Q,l=m.length===0,k=!l
m=k?m:n.w
x=n.as
x=x.length!==0?x:n.y
w=B.a7(d,A.Y,y.w).w
v=B.d(n.c,o,o,o,o,o,A.Fx,o,o,o)
u=y.p
t=B.a([],u)
s=n.d
if(s.length!==0)t.push(p.adB(A.pT,s))
s=n.e
if(s.length!==0)t.push(p.adB(A.ib,s))
s=n.f
if(s.length!==0)t.push(p.adB(A.wT,s))
v=B.u(B.a([v,A.M,B.cA(A.aF,t,A.aK,o,4,12)],u),A.n,o,A.d,A.e,0,A.i)
t=B.a([],u)
if(p.e&&l){l=A.af.j(0.1)
s=B.p(16)
t.push(B.o(o,D.d56,A.h,o,o,new B.q(l,o,B.a3(A.af.j(0.35),1),s,o,o,A.k),o,o,o,A.f3,A.ej,o,o,o))}if(p.f!=null){l=A.cr.j(0.1)
s=B.p(16)
r=B.a3(A.cr.j(0.4),1)
q=p.f
q.toString
t.push(B.o(o,B.d(q,o,o,o,o,o,D.dnz,o,o,o),A.h,o,o,new B.q(l,o,r,s,o,o,A.k),o,o,o,A.f3,A.i7,o,o,o))}if(m.length!==0)t.push(p.asd("Ementa",m,k?"Refinado por IA":o))
if(x.length!==0)A.c.v(t,B.a([A.am,p.b7M("Observa\xe7\xe3o",x)],u))
l=B.Q(B.bv(!0,o,t,o,o,A.Xg,o,o,A.C,!1),1)
k=n.x
t=B.Q(p.a97("Inteiro teor",A.bS,A.i1,A.f,k.length===0?o:new C.bMj(n)),1)
s=n.z
return new B.a2(o,w.a.b*0.85,B.u(B.a([new B.z(A.JH,v,o),A.nJ,l,B.o(o,B.H(B.a([t,A.O,B.Q(p.a97("Baixar PDF",A.L7,A.cr,A.f,(s.length!==0?s:k).length===0?o:new C.bMk(n)),1),A.O,B.Q(p.a97("Copiar",A.k9,A.ax,A.A,p.gb33()),1)],u),A.j,o,A.d,A.e,0,o,o),A.h,o,o,D.SI,o,o,o,o,A.mt,o,o,o)],u),A.j,o,A.d,A.e,0,A.i),o)},
adB(d,e){var x=null
return B.H(B.a([B.af(d,A.a0,x,x,x,12),A.bI,B.d(e,x,x,x,x,x,A.d7,x,x,x)],y.p),A.j,x,A.d,A.H,0,x,x)},
asd(d,e,f){var x,w,v=null,u=B.p(16),t=B.a3(A.iG,1),s=y.p,r=B.a([B.d(d.toUpperCase(),v,v,v,v,v,D.PN,v,v,v),A.bx],s)
if(f!=null){x=A.af.j(0.15)
w=B.p(999)
r.push(B.o(v,B.H(B.a([D.bbz,A.bI,B.d(f.toUpperCase(),v,v,v,v,v,D.djt,v,v,v)],s),A.j,v,A.d,A.H,0,v,v),A.h,v,v,new B.q(x,v,v,w,v,v,A.k),v,v,v,v,A.i8,v,v,v))}return B.o(v,B.u(B.a([B.H(r,A.j,v,A.d,A.e,0,v,v),A.M,C.ecD(e)],s),A.n,v,A.d,A.e,0,A.i),A.h,v,v,new B.q(A.w,v,t,u,v,v,A.k),v,v,v,v,A.ae,v,v,v)},
b7M(d,e){return this.asd(d,e,null)},
a97(d,e,f,g,h){var x=null,w=h==null,v=w?D.V8:f,u=B.p(16),t=B.af(e,w?A.a0:g,x,x,x,16)
return B.cq(x,B.o(x,B.u(B.a([t,A.ad,B.d(d.toUpperCase(),x,x,x,x,x,B.ae(x,x,w?A.a0:g,x,x,x,x,x,x,x,x,10,x,x,A.J,x,x,!0,x,0.8,x,x,x,x,x,x),x,x,x)],y.p),A.j,x,A.d,A.H,0,A.i),A.h,x,x,new B.q(v,x,x,u,x,x,A.k),x,x,x,x,A.k_,x,x,x),A.E,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,h,x,x,x,x,x,x,x,x,x,x,!1,A.aG)}}
C.GG.prototype={
O(){return new C.aM2()}}
C.aM2.prototype={
a1(){this.a6()
this.mI()},
mI(){var x=0,w=B.k(y.H),v=1,u=[],t=this,s,r,q,p,o,n
var $async$mI=B.f(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
t.a.toString
r=$.ba().b
r===$&&B.c()
n=J
x=6
return B.b(C.Dj(r.a2("jurisprudencia_teses_edicoes").aQ(0,"id, tribunal, edicao, titulo, ramo, data_publicacao, total_teses").ag("tribunal",t.a.c.toUpperCase()).cg(0,"edicao",!1)),$async$mI)
case 6:r=n.br(e,C.e8I(),y.y)
r=B.B(r,r.$ti.i("ao.E"))
q=r
s=q
if(t.c!=null)t.l(new C.cWL(t,s))
v=1
x=5
break
case 3:v=2
o=u.pop()
if(t.c!=null)t.l(new C.cWM(t))
x=5
break
case 2:x=1
break
case 5:return B.i(null,w)
case 1:return B.h(u.at(-1),w)}})
return B.j($async$mI,w)},
B(d){var x,w,v,u,t,s,r,q=this,p=null,o=y.w,n=B.a7(d,A.Y,o).w.a.a>=1024,m=n?56:16,l=A.b.u(q.e),k=q.d
if(k==null)k=D.bZh
l=J.cw(k,new C.cWP(l.toLowerCase()))
x=B.B(l,l.$ti.i("D.E"))
l=q.a.c.toUpperCase()==="STJ"?D.a1f:D.a4a
o=B.a7(d,A.bp,o).w
k=y.p
w=B.H(B.a([B.cq(p,B.o(p,A.lo,A.h,p,p,new B.q(A.A.j(0.4),p,B.a3(A.f.j(0.25),1),p,p,p,A.ab),p,48,p,p,p,p,p,48),A.E,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,new C.cWQ(d),p,p,p,p,p,p,p,p,p,p,!1,A.aG),B.Q(B.u(B.a([B.d("JURISPRUD\xcaNCIA",p,p,p,p,p,B.ae(p,p,A.f.j(0.7),p,p,p,p,p,p,p,p,10,p,p,p,p,p,!0,p,2.4,p,p,p,p,p,p),p,p,p),B.d("TESES DO "+q.a.c.toUpperCase(),p,p,p,p,p,D.aqk,p,p,p)],k),A.j,p,A.d,A.e,0,A.i),1),A.mV],k),A.j,p,A.d,A.e,0,p,p)
v=A.f.j(0.15)
u=B.p(16)
t=B.a3(A.f.j(0.25),1)
s=q.a.c
v=B.o(p,B.af(s.toUpperCase()==="STJ"?A.cc:A.eJ,A.f,p,p,p,32),A.h,p,p,new B.q(v,p,t,u,p,p,A.k),p,64,p,p,p,p,p,64)
u=s.toUpperCase()==="STJ"?"Superior Tribunal de Justi\xe7a, teses consolidadas por edi\xe7\xe3o":"Supremo Tribunal Federal, teses consolidadas por edi\xe7\xe3o"
u=B.d(u,p,p,p,p,p,B.ae(p,p,A.f.j(0.85),p,p,p,p,p,p,p,p,14,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),A.L,p,p)
t=A.f.j(0.95)
s=B.p(999)
l=B.o(p,B.u(B.a([new B.z(new B.L(16,o.r.b+12,16,8),w,p),new B.z(D.Xt,B.u(B.a([v,A.K,D.dAI,A.ad,u,A.aD,new B.b8(A.vs,B.o(p,B.H(B.a([B.af(A.dQ,A.A.j(0.6),p,p,p,18),B.Q(B.cL(p,A.t,!1,p,!0,A.r,p,B.cN(),p,p,p,p,p,p,2,B.e9(p,A.kM,p,D.WD,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.ae(p,p,A.A.j(0.5),p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),"Buscar edi\xe7\xe3o ou ramo do direito",p,p,p,p,p,p,p,p,p,p,!0,!0,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),A.E,!0,p,p,!0,p,!1,p,A.aI,p,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,new C.cWR(q),p,p,p,!1,p,p,!1,p,!0,p,A.ao,p,p,p,p,p,p,p,p,p,p,p,D.dfn,!0,A.ai,p,A.aV,p,p,p,p),1)],k),A.j,p,A.d,A.e,0,p,p),A.h,p,p,new B.q(t,p,p,s,p,p,A.k),p,p,p,p,A.c9,p,p,p),p)],k),A.j,p,A.d,A.e,0,A.i),p)],k),A.j,p,A.d,A.e,0,A.i),A.h,p,p,new B.q(p,p,p,A.GT,p,new B.b1(A.aS,A.b3,A.R,l,A.dv,p),A.k),p,p,p,p,p,p,p,p)
if(q.d==null)o=D.cGc
else if(x.length===0)o=D.cGT
else if(n){o=B.a([],k)
for(w=x.length,r=0;r<x.length;x.length===w||(0,B.I)(x),++r)o.push(q.atp(x[r]))
o=B.oT(4.6,o,2,14,p,14,A.cK,!0)}else{o=B.a([],k)
for(w=x.length,r=0;r<x.length;x.length===w||(0,B.I)(x),++r)A.c.v(o,B.a([q.atp(x[r]),A.y],k))
o=B.u(o,A.j,p,A.d,A.e,0,A.i)}return B.bW(p,A.S,B.bv(!0,p,B.a([l,new B.z(new B.L(m,24,m,0),B.aW(new B.b8(A.Sv,o,p),p,p,p),p)],k),p,p,D.Jg,p,p,A.C,!1),p,p,p,p)},
atp(d){var x,w,v=null,u=B.p(16),t=B.a3(A.iG,1),s=this.a.c.toUpperCase()==="STJ"?D.a1f:D.a4a,r=A.A.j(0.6),q=B.p(4),p=y.p
s=B.o(v,new B.aP(A.U,v,A.a1,A.r,B.a([D.aIY,B.b9(6,B.o(v,B.d("n. "+d.c,v,v,v,v,v,D.dpZ,v,v,v),A.h,v,v,new B.q(r,v,v,q,v,v,A.k),v,v,v,v,A.nO,v,v,v),v,v,6,v,v,v)],p),v),A.h,v,v,new B.q(v,v,v,A.rj,v,new B.b1(A.aS,A.b3,A.R,s,v,v),A.k),v,86,v,v,v,v,v,82)
q=B.d(d.d,v,2,A.u,v,v,D.dlD,v,v,v)
r=d.e
r=r.length!==0?r+" \xb7 ":""
x=d.r
w=x===1?"":"s"
return B.cq(v,B.o(v,B.H(B.a([s,B.Q(new B.z(A.Ju,B.u(B.a([q,A.ad,B.d(r+x+" tese"+w,v,1,A.u,v,v,A.bo,v,v,v)],p),A.n,v,A.al,A.e,0,A.i),v),1),B.o(v,D.bd7,A.h,v,v,new B.q(A.w,v,B.a3(D.nC,1),v,v,v,A.ab),v,36,v,A.wk,v,v,v,36)],p),A.j,v,A.d,A.e,0,v,v),A.h,v,v,new B.q(A.w,v,t,u,v,v,A.k),v,v,v,v,v,v,v,v),A.E,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,new C.cWN(this,d),v,v,v,v,v,v,v,v,v,v,!1,A.aG)},
b39(d){var x=this.c
x.toString
B.dj(A.S,null,new C.cWK(this,d),null,x,!0,!0,!0,A.dK,null,!1,!1,y.H)}}
C.NU.prototype={
O(){return new C.aDb()}}
C.aDb.prototype={
a1(){this.a6()
this.mI()},
mI(){var x=0,w=B.k(y.H),v=1,u=[],t=this,s,r,q,p,o,n
var $async$mI=B.f(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
t.a.toString
r=$.ba().b
r===$&&B.c()
n=J
x=6
return B.b(C.Dj(r.a2("jurisprudencia_teses_itens").aQ(0,"id, edicao_id, edicao, numero, tese, julgados").ag("tribunal",t.a.c).ag("edicao",t.a.d.c).cg(0,"numero",!0)),$async$mI)
case 6:r=n.br(e,C.e8J(),y.W)
r=B.B(r,r.$ti.i("ao.E"))
q=r
s=q
if(t.c!=null)t.l(new C.bVH(t,s))
v=1
x=5
break
case 3:v=2
o=u.pop()
if(t.c!=null)t.l(new C.bVI(t))
x=5
break
case 2:x=1
break
case 5:return B.i(null,w)
case 1:return B.h(u.at(-1),w)}})
return B.j($async$mI,w)},
B(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.a.d,n=A.b.u(q.e),m=q.d
if(m==null)m=D.bZi
n=J.cw(m,new C.bVK(n.toLowerCase()))
x=B.B(n,n.$ti.i("D.E"))
n=B.a7(d,A.Y,y.w).w
m=B.aT(p,p,p,p,A.fl,p,p,new C.bVL(d),p,p,p,"Fechar",p)
w=o.e
w=w.length!==0?" \xb7 "+w.toUpperCase():""
v=y.p
w=B.Q(B.u(B.a([B.d("EDI\xc7\xc3O N. "+o.c+w,p,1,A.u,p,p,D.dqh,p,p,p),B.d(o.d,p,1,A.u,p,p,A.Fx,p,p,p)],v),A.n,p,A.d,A.e,0,A.i),1)
u=q.a.e.j(0.15)
t=B.p(999)
s=B.a3(q.a.e.j(0.4),1)
t=B.H(B.a([m,w,B.o(p,B.d(""+o.r+" teses",p,p,p,p,p,B.ae(p,p,q.a.e,p,p,p,p,p,p,p,p,11,p,p,A.J,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),A.h,p,p,new B.q(u,p,s,t,p,p,A.k),p,p,p,p,A.fx,p,p,p)],v),A.j,p,A.d,A.e,0,p,p)
s=B.ae(p,p,A.f.j(0.45),p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p)
s=B.u(B.a([t,A.y,B.cL(p,A.t,!1,p,!0,A.r,p,B.cN(),p,p,p,p,p,p,2,B.e9(p,new B.c2(4,B.p(999),D.zt),p,A.k_,p,p,p,p,!0,new B.c2(4,B.p(999),D.zt),p,p,p,p,p,A.w,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,s,"Buscar nesta edi\xe7\xe3o\u2026",p,p,p,p,p,p,p,p,p,p,!0,!0,!1,p,D.a_4,p,p,p,p,p,p,p,p,p,p,p,p,p),A.E,!0,p,p,!0,p,!1,p,A.aI,p,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,new C.bVM(q),p,p,p,!1,p,p,!1,p,!0,p,A.ao,p,p,p,p,p,p,p,p,p,p,p,A.ix,!0,A.ai,p,A.aV,p,p,p,p)],v),A.j,p,A.d,A.e,0,A.i)
if(q.d==null)m=D.TG
else if(x.length===0)m=D.aIj
else{m=B.a([],v)
for(w=x.length,r=0;r<x.length;x.length===w||(0,B.I)(x),++r)A.c.v(m,B.a([new C.a9A(x[r],q.a.e,p),A.M],v))
m=B.bv(!0,p,m,p,p,D.aWw,p,p,A.C,!1)}return new B.a2(p,n.a.b*0.92,B.u(B.a([new B.z(A.WY,s,p),A.nJ,B.Q(m,1)],v),A.j,p,A.d,A.e,0,A.i),p)}}
C.a9A.prototype={
O(){return new C.aA0()}}
C.aA0.prototype={
B(d){var x,w,v,u,t=this,s=null,r=t.a,q=r.c,p=B.p(12),o=B.a3(A.iG,1)
r=B.d(A.b.aT(A.m.n(q.c),2,"0"),s,s,s,s,s,B.ae(s,s,r.d,s,s,s,s,s,s,s,s,11,s,s,A.J,s,s,!0,s,s,s,s,s,s,s,s),s,s,s)
x=B.Q(B.d(q.d,s,s,s,s,s,D.dfk,s,s,s),1)
w=t.e
v=w?A.dj:A.k9
u=y.p
v=B.a([B.H(B.a([new B.z(A.iK,r,s),A.ag,x,A.aO,B.cq(s,B.o(s,B.af(v,w?A.af:A.f,s,s,s,14),A.h,s,s,D.aCz,s,32,s,s,s,s,s,32),A.E,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new C.bJU(t,q),s,s,s,s,s,s,s,s,s,s,!1,A.aG)],u),A.n,s,A.d,A.e,0,s,s)],u)
r=q.e
if(r.length!==0){x=t.d?"Ocultar julgados":"Ver julgados"
x=B.a([A.M,B.cq(s,B.d(x.toUpperCase(),s,s,s,s,s,D.di5,s,s,s),A.E,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new C.bJV(t),s,s,s,s,s,s,s,s,s,s,!1,A.aG)],u)
if(t.d)A.c.v(x,B.a([A.M,A.nJ,A.M,B.d(r,s,s,s,s,s,G.ar2,s,s,s)],u))
A.c.v(v,x)}return B.o(s,B.u(v,A.n,s,A.d,A.e,0,A.i),A.h,s,s,new B.q(A.w,s,o,p,s,s,A.k),s,s,s,s,A.b4,s,s,s)}}
var z=a.updateTypes(["E(tW)","ac<~>()","K<rI>()","E(EW)","v(v,tW)","e(tW)","e(EW)","Nx(F)","E(rI)","Mu(F)","Nv(F)","~(DG)","~()","E(Cv)","NU(F)","E(Cw)","rI(a4<e,@>)","Cv(a4<e,@>)","Cw(a4<e,@>)"])
C.b9H.prototype={
$1(d){return d.length!==0},
$S:2}
C.dcN.prototype={
$1(d){return d.length!==0},
$S:2}
C.dcO.prototype={
$1(d){var x=B.P("^[A-Z0-9]{2,6}$",!0,!1,!1,!1)
return x.b.test(d)},
$S:2}
C.dcP.prototype={
$1(d){return B.fo(d.toLowerCase(),B.P("(^|\\s|-)([a-z\xe0-\xff])",!0,!1,!1,!1),new C.dcQ(),null)},
$S:6}
C.dcQ.prototype={
$1(d){return B.l(d.dn(1))+d.dn(2).toUpperCase()},
$S:13}
C.d6Q.prototype={
$0(){return B.a([],y.B)},
$S:z+2}
C.deG.prototype={
$1(d){var x=d.dn(1)
x.toString
return x},
$S:13}
C.ddl.prototype={
$1(d){var x=B.a6(d,"\\","\\\\")
x=B.a6(x,"(","\\(")
return B.a6(x,")","\\)")},
$S:6}
C.ddm.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=B.a([],y.s)
for(x=d.split("\n"),w=x.length,v=0;v<x.length;x.length===w||(0,B.I)(x),++v){for(u=A.b.ey(x[v],B.P("\\s+",!0,!1,!1,!1)),t=u.length,s="",r=0;r<u.length;u.length===t||(0,B.I)(u),++r){q=u[r]
if(q.length===0)continue
if(s.length===0)s=q
else{p=s+" "+q
if(p.length<=e)s=p
else{o.push(s)
s=q}}}o.push(s)}return o},
$S:539}
C.cCB.prototype={
$0(){var x=this.a
if(this.b)x.r=!0
else x.f=!0
x.e=null},
$S:0}
C.cCC.prototype={
$0(){var x,w=this.a,v=this.b
w.d=v
x=B.cu(v.e,y.N)
w.y=x
w.r=w.f=!1},
$S:0}
C.cCD.prototype={
$0(){var x=this.a
x.e=this.b
x.r=x.f=!1},
$S:0}
C.cCY.prototype={
$1(d){var x=this.a
if(x.bif(d))x=x.w!=="favoritos"||x.y.k(0,d.a)
else x=!1
return x},
$S:z+3}
C.cCZ.prototype={
$1(d){return d.d.length!==0},
$S:z+0}
C.cCx.prototype={
$0(){return this.a.y.H(0,this.b.a)},
$S:0}
C.cCy.prototype={
$0(){return this.a.y.E(0,this.b.a)},
$S:0}
C.cCz.prototype={
$0(){var x=this.a.c
x.toString
return B.fF(x)},
$S:0}
C.cCA.prototype={
$0(){return this.a.Ga(!0)},
$S:0}
C.cCP.prototype={
$1(d){var x=this.a
return x.l(new C.cCO(x,d))},
$S:4}
C.cCO.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.cCQ.prototype={
$1(d){return d.c===this.a},
$S:z+0}
C.cCR.prototype={
$2(d,e){return d+e.d.length},
$S:z+4}
C.cCS.prototype={
$1(d){return d.c===this.a},
$S:z+0}
C.cCT.prototype={
$1(d){return d.c},
$S:z+5}
C.cCU.prototype={
$2(d,e){var x=new C.cCV()
return J.Ae(x.$1(d),x.$1(e))},
$S:97}
C.cCV.prototype={
$1(d){var x
if(d==="STF")x=0
else x=d==="STJ"?1:2
return x},
$S:188}
C.cCX.prototype={
$0(){var x=this.a
return x.l(new C.cCW(x,this.b))},
$S:0}
C.cCW.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.cCE.prototype={
$1(d){return A.b.u(d.b)},
$S:z+6}
C.cCF.prototype={
$1(d){return d.length!==0},
$S:2}
C.cCG.prototype={
$0(){return this.a.b2U(this.b)},
$S:0}
C.cCI.prototype={
$0(){return C.HP(this.a)},
$S:0}
C.cCH.prototype={
$0(){return this.a.Ga(!0)},
$S:0}
C.cCv.prototype={
$1(d){return new B.kQ(new C.cCu(this.a,this.b),null)},
$S:102}
C.cCu.prototype={
$2(d,e){var x,w=null,v=B.a7(d,A.Y,y.w).w,u=this.b,t=C.dlN(u.c),s=B.p(6),r=u.d,q=r.length,p=q===1?"item":"itens",o=y.p
s=B.H(B.a([B.Q(B.u(B.a([B.H(B.a([t,A.aO,B.o(w,B.d(""+q+" "+p,w,w,w,w,w,A.yW,w,w,w),A.h,w,w,new B.q(A.w,w,w,s,w,w,A.k),w,w,w,w,A.i8,w,w,w)],o),A.j,w,A.d,A.e,0,w,w),A.a2,B.d(u.b,w,w,w,w,w,D.aq4,w,w,w)],o),A.n,w,A.d,A.e,0,A.i),1),B.aT(w,w,w,w,A.fl,w,w,new C.cCs(d),w,w,w,"Fechar",w)],o),A.n,w,A.d,A.e,0,w,w)
p=B.a([],o)
for(t=r.length,q=this.a,x=0;x<r.length;r.length===t||(0,B.I)(r),++x)A.c.v(p,B.a([q.baX(u,r[x],new C.cCt(e)),A.y],o))
return new B.a2(w,v.a.b*0.9,B.u(B.a([new B.z(D.Xf,s,w),A.nJ,B.Q(B.bv(!0,w,p,w,w,D.aXd,w,w,A.C,!1),1)],o),A.j,w,A.d,A.e,0,A.i),w)},
$S:474}
C.cCs.prototype={
$0(){B.ah(this.a,!1).aF(null)
return null},
$S:0}
C.cCt.prototype={
$0(){return this.a.$1(new C.cCr())},
$S:0}
C.cCr.prototype={
$0(){},
$S:0}
C.cCK.prototype={
$0(){var x=0,w=B.k(y.H),v=this
var $async$$0=B.f(function(d,e){if(d===1)return B.h(e,w)
for(;;)switch(x){case 0:x=2
return B.b(v.a.Ls(v.b,v.c),$async$$0)
case 2:v.d.$0()
return B.i(null,w)}})
return B.j($async$$0,w)},
$S:1}
C.cCL.prototype={
$0(){return this.a.azv(this.b,this.c,"tese")},
$S:0}
C.cCM.prototype={
$0(){return this.a.azv(this.b,this.c,"ementa")},
$S:0}
C.cCN.prototype={
$0(){var x,w,v,u=this.b,t=B.a([u.b,u.x,u.c,u.gva()],y.s)
if(u.gqL().length!==0)t.push("TESE:\n"+u.gqL())
x=u.r
w=x.length!==0
if((w?x:u.d).length!==0)t.push("EMENTA:\n"+(w?x:u.d))
v=new B.T(t,new C.cCJ(),y.U).a4(0,"\n\n")
u=this.a.c
u.toString
C.ajf(u,v)},
$S:0}
C.cCJ.prototype={
$1(d){return d.length!==0},
$S:2}
C.cCw.prototype={
$1(d){var x=this,w=x.a,v=C.dDt(w.guj())
w=w.a.d
w=B.jx(w,0,w.length,A.aJ,!1)
return new C.Nx(x.b,x.c,x.d,v,A.b.u(B.a6(w,"Art.","")),null)},
$S:z+7}
C.bMZ.prototype={
$1(d){var x=B.P("\\s+",!0,!1,!1,!1)
return A.b.u(B.a6(d,x," ")).toLowerCase()},
$S:6}
C.bMW.prototype={
$0(){var x=this.a
x.e=!0
x.d=null},
$S:0}
C.bMX.prototype={
$0(){var x="explicacao",w=this.a,v=this.b
w.d=C.pI(v.h(0,x)).length===0?"Sem explica\xe7\xe3o dispon\xedvel.":C.pI(v.h(0,x))
w.e=!1},
$S:0}
C.bMY.prototype={
$0(){return this.a.e=!1},
$S:0}
C.bN0.prototype={
$0(){B.ah(this.a,!1).aF(null)
return null},
$S:0}
C.bN1.prototype={
$0(){return C.HP(this.a.z)},
$S:0}
C.bN2.prototype={
$0(){var x=this.b,w=B.a([x.b,x.x,x.c,x.gva()],y.s),v=this.a
if(v.gOF())w.push("TESE:\n"+x.gqL())
if(v.gOE()){v=x.r
w.push("EMENTA:\n"+(v.length!==0?v:x.d))}C.ajf(this.c,new B.T(w,new C.bN_(),y.U).a4(0,"\n\n"))},
$S:0}
C.bN_.prototype={
$1(d){return d.length!==0},
$S:2}
C.d55.prototype={
$0(){return B.fF(this.a)},
$S:0}
C.cNP.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cNQ.prototype={
$0(){return this.a.d=B.a([],y.B)},
$S:0}
C.cNW.prototype={
$1(d){var x=this.a
return x.length===0||A.b.k(d.e.toLowerCase(),x)||A.b.k(d.c.toLowerCase(),x)||A.b.k(d.d.toLowerCase(),x)},
$S:z+8}
C.cNX.prototype={
$1(d){var x=this.a
return x.l(new C.cNV(x,d))},
$S:4}
C.cNV.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.cNT.prototype={
$0(){var x=this.a
return x.l(new C.cNS(x,this.b))},
$S:0}
C.cNS.prototype={
$0(){var x=this.a.f,w=this.b
if(x.k(0,w))x.H(0,w)
else x.E(0,w)},
$S:0}
C.cNU.prototype={
$0(){var x=this.a,w=x.c
w.toString
x=B.bJ(new C.cNR(x,this.b,this.c),null,y.z)
return B.ah(w,!1).aG(x)},
$S:0}
C.cNR.prototype={
$1(d){var x=this.a,w=x.a.c,v=this.b,u=this.c,t=J.O(v),s=t.h(v,u)
u=t.h(v,u)
x.a.toString
return new C.Mu(w.toUpperCase(),s.f,u,null,null,null)},
$S:z+9}
C.cNI.prototype={
$0(){var x=this.b
x.d=this.a.a
x.e=!1},
$S:0}
C.cNJ.prototype={
$0(){return this.a.e=!1},
$S:0}
C.cNF.prototype={
$0(){var x=this.a
x.r=!0
x.w=null},
$S:0}
C.cNG.prototype={
$0(){var x=this.a
x.f=this.b
x.r=!1},
$S:0}
C.cNH.prototype={
$0(){var x=this.a
x.w="Falha ao carregar ac\xf3rd\xe3os"
x.f=B.a([],y.C)
x.r=!1},
$S:0}
C.cNO.prototype={
$0(){return this.a.Ae(!0)},
$S:0}
C.cNK.prototype={
$0(){return this.a.Ae(!0)},
$S:0}
C.cNL.prototype={
$0(){return C.HP(this.a.r)},
$S:0}
C.cNM.prototype={
$0(){return this.a.b2G(J.w(this.b,this.c))},
$S:0}
C.cNN.prototype={
$0(){return C.HP(this.a.r)},
$S:0}
C.cNE.prototype={
$1(d){return new C.Nv(this.b,new C.cND(this.a),null)},
$S:z+10}
C.cND.prototype={
$1(d){var x=this.a
x.l(new C.cNC(x,d))},
$S:z+11}
C.cNC.prototype={
$0(){var x,w,v,u=this.a,t=B.a([],y.C),s=u.f
s=J.ag(s==null?D.bZk:s)
x=this.b
w=x.a
while(s.t()){v=s.gC(s)
if(v.a===w)t.push(x)
else t.push(v)}u.f=t},
$S:0}
C.bMg.prototype={
$0(){return this.a.e=!0},
$S:0}
C.bMh.prototype={
$0(){var x=this.a
x.d=this.b
x.e=!1},
$S:0}
C.bMi.prototype={
$0(){var x=this.a
x.e=!1
x.f="Falha ao refinar"},
$S:0}
C.bMe.prototype={
$1(d){var x=this.a.h(0,d)
return(x==null?"":x).length!==0},
$S:2}
C.bMf.prototype={
$1(d){return B.l(D.cql.h(0,d))+"\n\n"+B.l(this.a.h(0,d))},
$S:6}
C.bMd.prototype={
$1(d){return new B.kQ(new C.bMc(this.a,this.b,this.c),null)},
$S:102}
C.bMc.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=y.p,i=B.a([],j)
for(x=this.b,w=B.G(x).i("bi<2>"),v=this.a,u=0;u<4;++u){t={}
s=D.bQL[u]
t.a=null
r=t.a=s.a
q=r==="all"
if(q)p=new B.bi(x,w).aX(0,new C.bM2())
else{p=x.h(0,r)
p.toString}t=p?new C.bM3(t,v,d,x):k
p=new B.am(16,16)
o=new B.an(D.nC,1,A.z,-1)
if(q)q=new B.bi(x,w).aX(0,new C.bM4())
else{q=x.h(0,r)
q.toString}q=q?A.f:A.a0.j(0.45)
i.push(B.cq(k,B.o(A.v,B.d(s.b,k,k,k,k,k,new B.m(!0,q,k,k,k,k,10.5,A.J,k,0.6,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),A.L,k,k),A.h,k,k,new B.q(A.w,k,new B.bg(o,o,o,o),new B.aB(p,p,p,p),k,k,A.k),k,k,k,k,A.el,k,k,k),A.E,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,t,k,k,k,k,k,k,k,k,k,k,!1,A.aG))}i=B.a([D.auM,A.ad,D.auI,A.K,B.oT(3.4,i,2,8,k,8,A.cK,!0),A.K,D.auG,A.M],j)
for(w=["ementa","tema","tese"],t=w.length,s=this.c,u=0;u<t;++u){n=w[u]
q=x.h(0,n)
q.toString
q=q?new C.bM5(e,s,n):k
p=new B.am(16,16)
o=new B.an(D.nC,1,A.z,-1)
m=s.h(0,n)
l=x.h(0,n)
l.toString
m=F.dgN(A.af,k,k,l?new C.bM6(e,s,n):k,k,!1,m,k)
l=x.h(0,n)
l.toString
l=l?A.f:A.a0.j(0.45)
m=B.a([m,B.d(n.toUpperCase(),k,k,k,k,k,new B.m(!0,l,k,k,k,k,11,A.J,k,0.8,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k)],j)
l=x.h(0,n)
l.toString
if(!l)A.c.v(m,B.a([A.bx,D.dHI],j))
A.c.v(i,B.a([B.cq(k,B.o(k,new B.aV(A.G,A.d,A.e,A.j,k,A.i,k,0,m,k),A.h,k,k,new B.q(A.w,k,new B.bg(o,o,o,o),new B.aB(p,p,p,p),k,k,A.k),k,k,k,k,A.pF,k,k,k),A.E,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,q,k,k,k,k,k,k,k,k,k,k,!1,A.aG),A.au],j))}i.push(A.M)
w=B.G(s).i("bi<2>")
x=new B.bi(s,w).aX(0,new C.bM7())?new C.bM8(v,d,s,x):k
v=new B.bi(s,w).aX(0,new C.bM9())?A.i1:D.V8
t=B.p(16)
q=B.af(A.dj,new B.bi(s,w).aX(0,new C.bMa())?A.f:A.a0,k,k,k,16)
i.push(B.cq(k,B.o(A.v,B.H(B.a([q,A.O,B.d("COPIAR SELE\xc7\xc3O",k,k,k,k,k,B.ae(k,k,new B.bi(s,w).aX(0,new C.bMb())?A.f:A.a0,k,k,k,k,k,k,k,k,12,k,k,A.J,k,k,!0,k,0.8,k,k,k,k,k,k),k,k,k)],j),A.j,k,A.d,A.H,0,k,k),A.h,k,k,new B.q(v,k,k,t,k,k,A.k),k,48,k,k,k,k,k,k),A.E,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,x,k,k,k,k,k,k,k,k,k,k,!1,A.aG))
return new B.z(D.aYv,B.u(i,A.j,k,A.d,A.H,0,A.i),k)},
$S:477}
C.bM2.prototype={
$1(d){return d},
$S:66}
C.bM3.prototype={
$0(){var x,w,v,u,t,s,r,q=this
B.ah(q.c,!1).aF(null)
x=q.a.a
w=y.s
if(x==="all"){x=B.a([],w)
for(w=["ementa","tema","tese"],v=w.length,u=q.d,t=0;t<v;++t){s=w[t]
r=u.h(0,s)
r.toString
if(r)x.push(s)}}else x=B.a([x],w)
q.b.MJ(x)},
$S:0}
C.bM4.prototype={
$1(d){return d},
$S:66}
C.bM5.prototype={
$0(){return this.a.$1(new C.bM1(this.b,this.c))},
$S:0}
C.bM1.prototype={
$0(){var x=this.a,w=this.b,v=x.h(0,w)
v.toString
v=!v
x.m(0,w,v)
return v},
$S:0}
C.bM6.prototype={
$1(d){return this.a.$1(new C.bM0(d,this.b,this.c))},
$S:681}
C.bM0.prototype={
$0(){var x=this.a===!0
this.b.m(0,this.c,x)
return x},
$S:0}
C.bM7.prototype={
$1(d){return d},
$S:66}
C.bM8.prototype={
$0(){var x,w,v,u,t,s,r,q,p=this
B.ah(p.b,!1).aF(null)
x=B.a([],y.s)
for(w=["ementa","tema","tese"],v=w.length,u=p.c,t=p.d,s=0;s<v;++s){r=w[s]
q=u.h(0,r)
q.toString
if(q){q=t.h(0,r)
q.toString}else q=!1
if(q)x.push(r)}p.a.MJ(x)},
$S:0}
C.bM9.prototype={
$1(d){return d},
$S:66}
C.bMa.prototype={
$1(d){return d},
$S:66}
C.bMb.prototype={
$1(d){return d},
$S:66}
C.bMj.prototype={
$0(){return C.HP(this.a.x)},
$S:0}
C.bMk.prototype={
$0(){var x=this.a,w=x.z
return C.HP(w.length!==0?w:x.x)},
$S:0}
C.cWL.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cWM.prototype={
$0(){return this.a.d=B.a([],y.t)},
$S:0}
C.cWP.prototype={
$1(d){var x=this.a
return x.length===0||A.b.k(d.d.toLowerCase(),x)||A.b.k(d.e.toLowerCase(),x)||A.b.k(""+d.c,x)},
$S:z+13}
C.cWQ.prototype={
$0(){return B.fF(this.a)},
$S:0}
C.cWR.prototype={
$1(d){var x=this.a
return x.l(new C.cWO(x,d))},
$S:4}
C.cWO.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.cWN.prototype={
$0(){return this.a.b39(this.b)},
$S:0}
C.cWK.prototype={
$1(d){var x=this.a.a.c,w=x.toUpperCase()==="STJ"?A.cn:A.je
return new C.NU(x.toUpperCase(),this.b,w,null,null)},
$S:z+14}
C.bVH.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.bVI.prototype={
$0(){return this.a.d=B.a([],y.h)},
$S:0}
C.bVK.prototype={
$1(d){var x=this.a
return x.length===0||A.b.k(d.d.toLowerCase(),x)||A.b.k(d.e.toLowerCase(),x)},
$S:z+15}
C.bVL.prototype={
$0(){B.ah(this.a,!1).aF(null)
return null},
$S:0}
C.bVM.prototype={
$1(d){var x=this.a
return x.l(new C.bVJ(x,d))},
$S:4}
C.bVJ.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.bJU.prototype={
$0(){var x=0,w=B.k(y.H),v,u=this,t
var $async$$0=B.f(function(d,e){if(d===1)return B.h(e,w)
for(;;)switch(x){case 0:t=u.b
x=3
return B.b(B.mY(new B.lL(""+t.c+". "+t.d)),$async$$0)
case 3:t=u.a
if(t.c==null){x=1
break}t.l(new C.bJS(t))
B.fM(A.t0,new C.bJT(t),y.H)
case 1:return B.i(v,w)}})
return B.j($async$$0,w)},
$S:1}
C.bJS.prototype={
$0(){return this.a.e=!0},
$S:0}
C.bJT.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new C.bJQ(x))},
$S:10}
C.bJQ.prototype={
$0(){return this.a.e=!1},
$S:0}
C.bJV.prototype={
$0(){var x=this.a
return x.l(new C.bJR(x))},
$S:0}
C.bJR.prototype={
$0(){var x=this.a
return x.d=!x.d},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u
x(C,"e8H","dSB",16)
x(C,"e8I","dVO",17)
x(C,"e8J","dVP",18)
var v
w(v=C.aae.prototype,"gbhv","Ya",1)
w(v,"gb7u","WB",1)
w(C.aab.prototype,"gb33","b34",12)})();(function inheritance(){var x=a.inheritMany
x(B.a_,[C.EW,C.tW,C.a2J,C.rI,C.DG,C.Cv,C.Cw])
x(B.kD,[C.b9H,C.dcN,C.dcO,C.dcP,C.dcQ,C.deG,C.ddl,C.cCY,C.cCZ,C.cCP,C.cCQ,C.cCS,C.cCT,C.cCV,C.cCE,C.cCF,C.cCv,C.cCJ,C.cCw,C.bMZ,C.bN_,C.cNW,C.cNX,C.cNR,C.cNE,C.cND,C.bMe,C.bMf,C.bMd,C.bM2,C.bM4,C.bM6,C.bM7,C.bM9,C.bMa,C.bMb,C.cWP,C.cWR,C.cWK,C.bVK,C.bVM])
x(B.nJ,[C.d6Q,C.cCB,C.cCC,C.cCD,C.cCx,C.cCy,C.cCz,C.cCA,C.cCO,C.cCX,C.cCW,C.cCG,C.cCI,C.cCH,C.cCs,C.cCt,C.cCr,C.cCK,C.cCL,C.cCM,C.cCN,C.bMW,C.bMX,C.bMY,C.bN0,C.bN1,C.bN2,C.d55,C.cNP,C.cNQ,C.cNV,C.cNT,C.cNS,C.cNU,C.cNI,C.cNJ,C.cNF,C.cNG,C.cNH,C.cNO,C.cNK,C.cNL,C.cNM,C.cNN,C.cNC,C.bMg,C.bMh,C.bMi,C.bM3,C.bM5,C.bM1,C.bM0,C.bM8,C.bMj,C.bMk,C.cWL,C.cWM,C.cWQ,C.cWO,C.cWN,C.bVH,C.bVI,C.bVL,C.bVJ,C.bJU,C.bJS,C.bJT,C.bJQ,C.bJV,C.bJR])
x(B.oI,[C.ddm,C.cCR,C.cCU,C.cCu,C.bMc])
x(B.a9,[C.Gy,C.Nx,C.GD,C.Mu,C.Nv,C.GG,C.NU,C.a9A])
x(B.ad,[C.aLA,C.aae,C.aLP,C.aLO,C.aab,C.aM2,C.aDb,C.aA0])})()
B.qQ(b.typeUniverse,JSON.parse('{"Nx":{"a9":[],"n":[]},"Mu":{"a9":[],"n":[]},"Nv":{"a9":[],"n":[]},"NU":{"a9":[],"n":[]},"a9A":{"a9":[],"n":[]},"Gy":{"a9":[],"n":[]},"aLA":{"ad":["Gy"]},"aae":{"ad":["Nx"]},"GD":{"a9":[],"n":[]},"aLP":{"ad":["GD"]},"aLO":{"ad":["Mu"]},"aab":{"ad":["Nv"]},"GG":{"a9":[],"n":[]},"aM2":{"ad":["GG"]},"aDb":{"ad":["NU"]},"aA0":{"ad":["a9A"]}}'))
var y=(function rtii(){var x=B.av
return{C:x("J<DG>"),O:x("J<A>"),R:x("J<jE>"),a:x("J<tW>"),G:x("J<EW>"),E:x("J<K<+(e,v)>>"),Y:x("J<a4<e,@>>"),B:x("J<rI>"),D:x("J<+(e,K<rI>)>"),L:x("J<+(e,e)>"),m:x("J<+(e,v)>"),s:x("J<e>"),t:x("J<Cv>"),h:x("J<Cw>"),n:x("J<bj>"),p:x("J<n>"),S:x("J<t9>"),_:x("J<v>"),Z:x("a2J"),T:x("K<DG>"),I:x("K<a4<e,@>>"),Q:x("K<rI>"),j:x("K<@>"),f:x("a4<@,@>"),w:x("kl"),K:x("a_"),k:x("rI"),F:x("BS"),N:x("e"),y:x("Cv"),W:x("Cw"),M:x("T<tW>"),U:x("T<e>"),q:x("tf"),v:x("E"),z:x("@"),r:x("v"),g:x("K<@>?"),X:x("a_?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.PN=new B.m(!0,A.af,null,null,null,null,10,A.J,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dCB=new B.y("OU SELECIONE O QUE QUISER",null,D.PN,null,null,null,null,null,null,null,null)
D.auG=new B.bV(A.a9,null,null,D.dCB,null)
D.dwj=new B.y("Escolha uma op\xe7\xe3o r\xe1pida ou marque as partes que deseja copiar.",null,A.bo,null,null,null,null,null,null,null,null)
D.auI=new B.bV(A.a9,null,null,D.dwj,null)
D.dAa=new B.y("Copiar ac\xf3rd\xe3o",null,A.Fx,null,null,null,null,null,null,null,null)
D.auM=new B.bV(A.a9,null,null,D.dAa,null)
D.nC=new B.A(1,0.16470588235294117,0.16470588235294117,0.1803921568627451,A.p)
D.zt=new B.an(D.nC,1,A.z,-1)
D.aAZ=new B.az(120,1/0,0,1/0)
D.aB3=new B.az(0,896,0,1/0)
D.aLa=new B.A(1,0.054901960784313725,0.47843137254901963,0.3333333333333333,A.p)
D.aM1=new B.A(1,0.043137254901960784,0.3607843137254902,0.25098039215686274,A.p)
D.byp=x([D.aLa,D.aM1,A.UF],y.O)
D.bwY=new B.b1(A.aS,A.b3,A.R,D.byp,A.dv,null)
D.aBT=new B.q(null,null,null,A.GT,null,D.bwY,A.k)
D.Sc=new B.an(A.iG,1,A.z,-1)
D.aAk=new B.bg(D.Sc,A.x,A.x,A.x)
D.SI=new B.q(null,null,D.aAk,null,null,null,A.k)
D.aAi=new B.bg(A.x,A.x,D.Sc,A.x)
D.aCf=new B.q(A.S,null,D.aAi,null,null,null,A.k)
D.aCz=new B.q(A.w,null,null,null,null,null,A.ab)
D.TO=new B.hb(2.2,null,null,null,null,A.af,null,null,null,null)
D.TG=new B.cH(A.v,null,null,D.TO,null)
D.dDL=new B.y("Nenhuma tese encontrada.",null,A.Fu,null,null,null,null,null,null,null,null)
D.aIj=new B.cH(A.v,null,null,D.dDL,null)
D.aJo=new B.hb(2.4,null,null,null,null,A.af,null,null,null,null)
D.dbh=new B.a2(22,22,D.aJo,null)
D.dJV=new B.y("Consultando Corpus927\u2026",null,A.c1,null,null,null,null,null,null,null,null)
D.bV8=x([D.dbh,A.ag,D.dJV],y.p)
D.d5C=new B.aV(A.G,A.d,A.H,A.j,null,A.i,null,0,D.bV8,null)
D.aIx=new B.cH(A.v,null,null,D.d5C,null)
D.bb0=new B.S(A.L2,32,A.f,null,null,null)
D.aIY=new B.cH(A.v,null,null,D.bb0,null)
D.vP=new B.A(1,0.2,0.2,0.2196078431372549,A.p)
D.V8=new B.A(1,0.10196078431372549,0.10196078431372549,0.10980392156862745,A.p)
D.dxK=new B.y("Tema n\xe3o encontrado",null,A.yJ,null,null,null,null,null,null,null,null)
D.dxS=new B.y("Talvez o link esteja quebrado ou a colet\xe2nea tenha sido reimportada.",null,A.iv,A.L,null,null,null,null,null,null,null)
D.bS0=x([D.dxK,A.au,D.dxS],y.p)
D.aR0=new B.e1(A.C,A.d,A.e,A.j,null,A.i,null,0,D.bS0,null)
D.aP4=new B.A(1,0.13333333333333333,0.13333333333333333,0.14901960784313725,A.p)
D.aUM=new B.h3(1,null,null,null,D.aP4,null)
D.Jg=new B.L(0,0,0,96)
D.WD=new B.L(10,14,10,14)
D.aWw=new B.L(12,12,12,40)
D.aXd=new B.L(16,14,16,40)
D.Xf=new B.L(20,16,12,14)
D.aYt=new B.L(20,20,20,24)
D.aYv=new B.L(20,20,20,32)
D.Xt=new B.L(24,8,24,32)
D.aUL=new B.h3(null,null,null,null,A.iG,null)
D.XQ=new B.aN(1,A.P,D.aUL,null)
D.b6A=new B.S(A.fS,14,null,null,null,null)
D.b7s=new B.S(A.fT,16,A.ax,null,null,null)
D.b7Y=new B.S(A.cc,14,A.af,null,null,null)
D.b86=new B.S(A.cc,20,A.af,null,null,null)
D.b8S=new B.S(A.fA,14,A.a0,null,null,null)
D.a_4=new B.S(A.dQ,18,A.a0,null,null,null)
D.b9Z=new B.S(A.cc,16,A.af,null,null,null)
D.bac=new B.S(A.fS,null,A.f,null,null,null)
D.bbl=new B.S(A.cb,14,A.a0,null,null,null)
D.b3H=new B.a5(61099,"MaterialIcons",!1)
D.bbz=new B.S(D.b3H,10,A.br,null,null,null)
D.bcB=new B.S(A.cc,20,A.ax,null,null,null)
D.bcJ=new B.S(A.fS,18,A.f,null,null,null)
D.bd7=new B.S(A.c_,18,A.f,null,null,null)
D.aK7=new B.A(1,0.1803921568627451,0.06274509803921569,0.396078431372549,A.p)
D.a1f=x([A.cn,A.I4,D.aK7],y.O)
D.a4a=x([A.je,A.Uy,A.UM],y.O)
D.cYh=new B.Y("ementa","S\xd3 A EMENTA")
D.cVf=new B.Y("tema","S\xd3 O TEMA")
D.cWa=new B.Y("tese","S\xd3 A TESE")
D.cYC=new B.Y("all","OS TR\xcaS (EMENTA + TEMA + TESE)")
D.bQL=x([D.cYh,D.cVf,D.cWa,D.cYC],y.L)
D.bZk=x([],y.C)
D.MC=x([],y.a)
D.bZj=x([],y.B)
D.bZh=x([],y.t)
D.bZi=x([],y.h)
D.bZ7=x([],y.m)
D.cAV={ementa:0,tema:1,tese:2}
D.cql=new B.V(D.cAV,["EMENTA","TEMA","TESE"],B.av("V<e,e>"))
D.cGc=new B.z(A.ld,D.TG,null)
D.cGr=new B.z(A.b4,A.no,null)
D.Pd=new B.a2(20,20,D.TO,null)
D.dIM=new B.y("Carregando tema\u2026",null,A.c1,null,null,null,null,null,null,null,null)
D.by0=x([D.Pd,A.ag,D.dIM],y.p)
D.d4P=new B.aV(A.G,A.al,A.e,A.j,null,A.i,null,0,D.by0,null)
D.cGJ=new B.z(A.ld,D.d4P,null)
D.dxh=new B.y("Nenhuma edi\xe7\xe3o publicada ainda.",null,A.Fu,A.L,null,null,null,null,null,null,null)
D.cGT=new B.z(A.Wv,D.dxh,null)
D.dIe=new B.y("Carregando colet\xe2neas\u2026",null,A.c1,null,null,null,null,null,null,null,null)
D.c1L=x([D.Pd,A.ag,D.dIe],y.p)
D.d4W=new B.aV(A.G,A.al,A.e,A.j,null,A.i,null,0,D.c1L,null)
D.cGX=new B.z(A.ld,D.d4W,null)
D.dvw=new B.y("Sem conte\xfado detalhado dispon\xedvel.",null,A.c1,A.L,null,null,null,null,null,null,null)
D.cHp=new B.z(A.pD,D.dvw,null)
D.cUK=new B.Y("",12)
D.cVE=new B.Y("",11)
D.cYF=new B.Y("Pesquisas Prontas, STF","Temas organizados pelo Supremo Tribunal Federal")
D.cYZ=new B.Y("Pesquisas Prontas, STJ","Colet\xe2neas tem\xe1ticas do Superior Tribunal de Justi\xe7a")
D.aJf=new B.hb(2,null,null,null,null,A.ax,null,null,null,null)
D.day=new B.a2(16,16,D.aJf,null)
D.dxa=new B.y("A IA est\xe1 preparando a explica\xe7\xe3o\u2026",null,A.kH,null,null,null,null,null,null,null,null)
D.bGz=x([D.day,A.ag,D.dxa],y.p)
D.d4O=new B.aV(A.G,A.d,A.e,A.j,null,A.i,null,0,D.bGz,null)
D.aJq=new B.hb(2,null,null,null,null,A.br,null,null,null,null)
D.dbe=new B.a2(16,16,D.aJq,null)
D.dh_=new B.m(!0,A.IC,null,null,null,null,12.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dBF=new B.y("Refinando com IA para melhor leitura\u2026",null,D.dh_,null,null,null,null,null,null,null,null)
D.bC3=x([D.dbe,A.ag,D.dBF],y.p)
D.d56=new B.aV(A.G,A.d,A.e,A.j,null,A.i,null,0,D.bC3,null)
D.czv={de:0,da:1,do:2,das:3,dos:4,e:5}
D.d7L=new B.ck(D.czv,6,B.av("ck<e>"))
D.aJr=new B.hb(2.2,null,null,null,null,A.f,null,null,null,null)
D.daC=new B.a2(20,20,D.aJr,null)
D.dfk=new B.m(!0,A.f,null,null,null,null,13.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dfm=new B.m(!0,A.eW,null,null,null,null,10.5,A.D,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dfn=new B.m(!0,A.A,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dh6=new B.m(!0,A.a0,null,null,null,null,11,A.J,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.di5=new B.m(!0,A.a0,null,null,null,null,11,A.D,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.djt=new B.m(!0,A.br,null,null,null,null,9,A.J,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dk_=new B.m(!0,A.UX,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dlD=new B.m(!0,A.f,null,null,null,null,14,A.J,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aq4=new B.m(!0,A.f,null,null,null,null,21,A.J,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dmH=new B.m(!0,A.eW,null,null,null,null,10.5,A.D,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aqk=new B.m(!0,A.f,null,null,null,null,18,A.J,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dnz=new B.m(!0,A.eG,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.doY=new B.m(!0,A.f,null,null,null,null,11,A.J,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dpi=new B.m(!0,A.A,null,null,null,null,11,A.J,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dpU=new B.m(!0,A.cr,null,null,null,null,null,A.J,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dpZ=new B.m(!0,A.f,null,null,null,null,9,A.J,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dqh=new B.m(!0,A.a0,null,null,null,null,10,A.D,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dsL=new B.m(!0,A.f,null,null,null,null,16.5,A.D,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dvk=new B.y("Nenhum ac\xf3rd\xe3o extra\xeddo",null,A.uY,null,null,null,null,null,null,null,null)
D.dwm=new B.y("Nenhum tema dispon\xedvel ainda",null,A.yJ,null,null,null,null,null,null,null,null)
D.dlm=new B.m(!0,A.f,null,null,null,null,24,A.J,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dAI=new B.y("JURISPRUD\xcaNCIA EM TESES",null,D.dlm,A.L,null,null,null,null,null,null,null)
D.dB6=new B.y("O portal oficial do Corpus927 (ENFAM/STJ) est\xe1 temporariamente inst\xe1vel ou fora do ar. Consulte as decis\xf5es e ac\xf3rd\xe3os para este artigo diretamente nos tribunais:",null,E.Qf,null,null,null,null,null,null,null,null)
D.dlf=new B.m(!0,A.eG,null,null,null,null,13,A.J,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dH0=new B.y("Erro ao carregar ac\xf3rd\xe3os",null,D.dlf,null,null,null,null,null,null,null,null)
D.dHI=new B.y("indispon\xedvel",null,A.qS,null,null,null,null,null,null,null,null)
D.dIx=new B.y("A jurisprud\xeancia da Constitui\xe7\xe3o Federal (e de algumas leis) n\xe3o \xe9 indexada pelo Corpus927. Consulte diretamente os portais oficiais do STF e STJ para este artigo:",null,E.Qf,null,null,null,null,null,null,null,null)
D.dJa=new B.y("Voc\xea ainda pode consultar diretamente no portal oficial.",null,A.bo,A.L,null,null,null,null,null,null,null)
D.dJQ=new B.y("Jurisprud\xeancia",null,A.qX,null,null,null,null,null,null,null,null)
D.dju=new B.m(!0,A.bl,null,null,null,null,11,A.J,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dKd=new B.y("EXPLICA\xc7\xc3O DA IA",null,D.dju,null,null,null,null,null,null,null,null)})()};
(a=>{a["j7DPJI3JVs+lJ5slu/mbYXp1ck0="]=a.current})($__dart_deferred_initializers__);