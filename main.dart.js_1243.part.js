((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,Y,M,Z,N,A_,A0,I,E,O,A1,C={
n6(d){var x=d==null?null:B.b.u(J.a7(d))
return x==null?"":x},
dvZ(d,e){var x,w=C.n6(d)
if(w.length===0)return""
x=B.b.nw(w,"image.tmdb.org/")
if(x>0)w="https://"+B.b.aK(w,x)
if(B.b.S(w,"//"))return"https:"+w
if(B.b.S(w,"/"))return"https://image.tmdb.org/t/p/"+(e?"w780":"w342")+w
return w},
aVF(d){var x,w,v,u,t,s,r
if(!y.j.b(d))return B.u
x=A.a([],y.s)
for(w=J.aj(d),v=y.f;w.q();){u=w.gC(w)
if(v.b(u)){t=J.R(u)
s=t.h(u,"nome")
if(s==null)s=t.h(u,"name")
if(s==null)s=t.h(u,"title")
t=s==null?t.h(u,"titulo"):s
t=t==null?null:B.b.u(J.a7(t))
r=t==null?"":t}else{t=u==null?null:B.b.u(J.a7(u))
r=t==null?"":t}if(r.length!==0&&!B.c.k(x,r))x.push(r)}return x},
dUK(d){var x
if(y.j.b(d)){x=J.bC(d,new C.dmt(),y.N).bC(0,new C.dmu())
x=A.G(x,x.$ti.i("M.E"))}else x=A.a([],y.s)
return x},
aVU(d){var x=C.n6(d),w=A.jY(B.b.S(x,"//")?"https:"+x:x)
if(w==null||!w.ga5Y())return""
if(w.geJ()!=="https"&&w.geJ()!=="http")return""
return w.n(0)},
exn(d,e){var x=d.toLowerCase(),w=A.hO(1,B.b.u(e),B.aR,!0)
if(B.b.k(x,"netflix"))return"https://www.netflix.com/search?q="+w
if(B.b.k(x,"prime video")||B.b.k(x,"amazon"))return"https://www.primevideo.com/search?phrase="+w
if(B.b.k(x,"disney")||B.b.k(x,"star+"))return"https://www.disneyplus.com/search?q="+w
if(x==="max"||B.b.k(x,"hbo"))return"https://www.max.com/search?q="+w
if(B.b.k(x,"globoplay"))return"https://globoplay.globo.com/busca/?q="+w
if(B.b.k(x,"apple"))return"https://tv.apple.com/br/search?term="+w
if(B.b.k(x,"youtube"))return"https://www.youtube.com/results?search_query="+w
if(B.b.k(x,"google play"))return"https://play.google.com/store/search?q="+w+"&c=movies"
if(B.b.k(x,"paramount"))return"https://www.paramountplus.com/br/search/?q="+w
if(B.b.k(x,"mubi"))return"https://mubi.com/pt/search/films?query="+w
if(B.b.k(x,"looke"))return"https://www.looke.com.br/search?q="+w
return""},
erk(d){var x=A.a([],y.y),w=new C.dnO(new C.dnM(A.ay(y.N),x)),v=J.R(d)
w.$1(v.h(d,"providers"))
w.$1(v.h(d,"providers_json"))
w.$1(v.h(d,"onde_assistir"))
w.$1(v.h(d,"onde_assistir_json"))
w.$1(v.h(d,"streaming"))
w.$1(v.h(d,"servicos"))
B.c.by(x,new C.dnN())
return x},
epR(d){var x,w,v,u,t,s
for(x=["onde_assistir_url","providers_link","watch_url","link_assistir","justwatch_url"],w=x.length,v=J.R(d),u=0;u<w;++u){t=C.aVU(v.h(d,x[u]))
if(t.length!==0)return t}s=v.h(d,"providers")
if(y.f.b(s))for(x=["link","url","justwatch_url"],w=x.length,v=J.R(s),u=0;u<w;++u){t=C.aVU(v.h(s,x[u]))
if(t.length!==0)return t}return""},
dPd(d){var x
switch(d.a){case 0:x="Sem marca"
break
case 1:x="Quero ver"
break
case 2:x="Assistindo"
break
case 3:x="J\xe1 vi"
break
default:x=null}return x},
efb(d){var x
switch(d.a){case 0:x=B.cy
break
case 1:x=B.cy
break
case 2:x=B.dv
break
case 3:x=B.da
break
default:x=null}return x},
dU2(d){var x,w,v,u,t,s,r,q,p,o,n,m="elenco_json",l=null,k=J.R(d),j=y.j,i=j.b(k.h(d,m))&&J.ct(j.a(k.h(d,m)))?k.h(d,m):k.h(d,"elenco")
if(!j.b(i))return D.fO
x=A.a([],y.V)
w=A.ay(y.N)
for(k=J.aj(i),j=y.s,v=y.f;k.q();){u=k.gC(k)
t=A.ec()
if(v.b(u)){s=J.R(u)
r=s.h(u,"tipo")
if(r==null)r=s.h(u,"type")
r=r==null?l:B.b.u(J.a7(r))
if(r==null)r=""
q=r.toLowerCase()
if(q==="crew"||q==="equipe")continue
r=s.h(u,"personagem")
if(r==null)r=s.h(u,"character")
if(r==null)r=s.h(u,"papel")
if(r==null)r=s.h(u,"role")
p=r==null?l:B.b.u(J.a7(r))
if(p==null)p=""
if(D.dFP.k(0,p.toLowerCase()))p=""
r=s.h(u,"nome")
if(r==null)r=s.h(u,"name")
if(r==null)r=s.h(u,"full_name")
r=r==null?l:B.b.u(J.a7(r))
if(r==null)r=""
o=s.h(u,"foto_url")
if(o==null)o=s.h(u,"headshot_url")
if(o==null)o=s.h(u,"profile_path")
s=C.dvZ(o==null?s.h(u,"foto"):o,!1)
s=A.h9(s,"/t/p/w500/","/t/p/w185/",0)
if(t.b!==t)A.aE(A.Np(t.a))
s=t.b=new C.BN(r,p,s)}else{s=u==null?l:B.b.u(J.a7(u))
n=A.a((s==null?"":s).split("\xb7"),j)
s=B.b.u(B.c.gP(n))
r=n.length>1?B.b.u(B.c.a3(B.c.fn(n,1),"\xb7")):""
if(t.b!==t)A.aE(A.Np(t.a))
s=t.b=new C.BN(s,r,"")}s=s.a
if(s.length!==0)s=!w.E(0,s.toLowerCase())
else s=!0
if(s)continue
s=t.b
if(s===t)A.aE(A.x9(t.a))
x.push(s)}return x},
ebX(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4,a5,a6,a7,a8){return new C.fv(p,a6,a7,t,a3,d,v,e,a8,u,s,a0,q,k,o,g,l,m,x,f,a4,a1,a2,w,j,h,i,a5,n,r)},
ebZ(d){return C.ebY(d)},
ebY(b6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8="detalhes_api_json",a9=null,b0="duracao_min",b1="temporadas",b2="episodios",b3=J.R(b6),b4=y.f,b5=b4.b(b3.h(b6,a8))?A.c5(b4.a(b3.h(b6,a8)),y.N,y.z):B.c_
b4=C.n6(b3.h(b6,"id"))
x=C.n6(b3.h(b6,"tipo")).length===0?"movie":C.n6(b3.h(b6,"tipo"))
w=C.n6(b3.h(b6,"titulo"))
v=C.n6(b3.h(b6,"titulo_original"))
u=C.n6(b3.h(b6,"sinopse"))
t=C.n6(b3.h(b6,"ano"))
s=A.cc(b3.h(b6,"nota"))
if(s==null)s=a9
if(s==null)s=0
r=A.cc(b3.h(b6,b0))
r=r==null?a9:B.l.a9(r)
if(r==null)r=A.bg(C.n6(b3.h(b6,b0)),a9)
if(r==null)r=0
q=C.dvZ(b3.h(b6,"poster_url"),!1)
p=C.dvZ(b3.h(b6,"backdrop_url"),!0)
o=C.n6(b3.h(b6,"trailer_youtube_id"))
n=C.dUK(b3.h(b6,"generos"))
m=C.dUK(b3.h(b6,"categorias_juridicas"))
l=b3.h(b6,"porque_assistir")
l=C.n6(l==null?b3.h(b6,"por_que_assistir"):l)
k=b3.h(b6,"beneficios_estudante")
k=C.aVF(k==null?b3.h(b6,"beneficios"):k)
j=b3.h(b6,"temas_estudo")
j=C.aVF(j==null?b3.h(b6,"temas"):j)
i=b3.h(b6,"diretor")
i=C.n6(i==null?b5.h(0,"diretor"):i)
h=b3.h(b6,"classificacao_indicativa")
h=C.n6(h==null?b5.h(0,"classificacao"):h)
g=A.cc(b3.h(b6,b1))
g=g==null?a9:B.l.a9(g)
if(g==null){g=A.cc(b5.h(0,b1))
g=g==null?a9:B.l.a9(g)}if(g==null)g=0
f=A.cc(b3.h(b6,b2))
f=f==null?a9:B.l.a9(f)
if(f==null){f=A.cc(b5.h(0,b2))
f=f==null?a9:B.l.a9(f)}if(f==null)f=0
e=A.cc(b5.h(0,"nota_critica"))
if(e==null)e=a9
if(e==null)e=0
d=C.n6(b5.h(0,"data_lancamento"))
a0=C.aVF(b5.h(0,"redes"))
a1=C.aVF(b5.h(0,"semelhantes"))
a2=C.aVF(b5.h(0,"premios"))
a3=C.dU2(b6)
a4=A.a0(a3).i("a8<1,c>")
a3=A.G(new A.a8(a3,new C.bnn(),a4),a4.i("as.E"))
a4=C.dU2(b6)
a5=C.erk(b6)
a6=C.epR(b6)
a7=b3.h(b6,"providers_atualizado_em")
if(a7==null)a7=b3.h(b6,"onde_assistir_atualizado_em")
if(a7==null)a7=b3.h(b6,"watchmode_atualizado_em")
return C.ebX(t,p,k,m,h,d,i,r,a3,a4,f,n,b4,s,e,a6,v,l,q,a2,a5,C.n6(a7==null?b3.h(b6,"providers_updated_at"):a7),a0,a1,u,j,g,x,w,o)},
eaT(d){var x,w,v,u=null,t=B.c.f1(D.a8_,new C.bhF(d),new C.bhG()),s=A.cc(d.h(0,"p"))
if(s==null)s=u
if(s==null)s=0
x=A.cc(d.h(0,"t"))
x=x==null?u:B.l.a9(x)
if(x==null)x=1
w=A.cc(d.h(0,"e"))
w=w==null?u:B.l.a9(w)
if(w==null)w=1
v=A.cc(d.h(0,"n"))
v=v==null?u:B.l.a9(v)
return new C.oa(t,s,x,w,v==null?0:v)},
dXW(d2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7=null,c8="[^a-z0-9]+",c9=y.N,d0=y.d,d1=A.I(c9,d0)
for(x=0;x<18;++x){w=D.O4[x]
v=A.W(c8,!0,!1,!1,!1)
d1.m(0,A.aa(w.c.toLowerCase(),v,""),w)}u=A.ay(c9)
t=A.a([],y.Z)
c9=A.G(d2,d0)
B.c.v(c9,D.O4)
d0=c9.length
x=0
for(;x<c9.length;c9.length===d0||(0,A.J)(c9),++x){w=c9[x]
v=w.c
if(B.b.u(v).length===0)continue
s=A.W(c8,!0,!1,!1,!1)
r=A.aa(v.toLowerCase(),s,"")
if(!u.E(0,r))continue
q=d1.h(0,r)
p=D.cXL.h(0,v)
s=w.r
if(s.length!==0)o=s
else o=q==null?c7:q.r
n=w.w
if(n.length!==0)m=n
else m=q==null?c7:q.w
l=D.cXK.h(0,v)
if(l==null){l=w.e
if(!(l.length!==0))l=q==null?c7:q.e}k=w.x
if(k.length!==0)j=k
else j=q==null?c7:q.x
i=D.cXJ.h(0,v)
if(i==null)i=p==null?c7:p.a
if(i==null){i=w.y
if(!(i.length!==0))i=q==null?c7:q.y}h=w.ch
if(h.length!==0)g=h
else g=q==null?c7:q.ch
f=w.CW
if(f.length!==0)e=f
else e=q==null?c7:q.CW
d=w.cx
if(d.length!==0)a0=d
else a0=q==null?c7:q.cx
a1=w.z
if(a1.length!==0)a2=a1
else a2=q==null?c7:q.z
a3=w.Q
if(a3.length!==0)a4=a3
else a4=q==null?c7:q.Q
a5=w.cy
if(a5.length!==0)a6=a5
else{a6=p==null?c7:p.b
if(a6==null)a6=q==null?c7:q.cy}a7=w.db
if(a7.length!==0)a8=a7
else{a8=p==null?c7:p.c
if(a8==null)a8=q==null?c7:q.db}a9=w.fx
if(a9.length!==0)b0=a9
else b0=q==null?c7:q.fx
b1=w.fy
if(b1.length!==0)b2=b1
else b2=q==null?c7:q.fy
b3=w.id
if(b3>0)b4=b3
else b4=q==null?c7:q.id
b5=w.k1
if(b5>0)b6=b5
else b6=q==null?c7:q.k1
b7=w.k2
if(b7>0)b8=b7
else b8=q==null?c7:q.k2
b9=w.go
if(b9.length!==0)c0=b9
else c0=q==null?c7:q.go
c1=w.dx
if(c1.length!==0)c2=c1
else c2=q==null?c7:q.dx
c3=w.dy
if(c3.length!==0)c4=c3
else c4=q==null?c7:q.dy
c5=w.fr
if(c5.length!==0)c6=c5
else c6=q==null?c7:q.fr
if(l==null)l=w.e
s=o==null?s:o
o=m==null?n:m
n=j==null?k:j
m=i==null?w.y:i
k=g==null?h:g
j=e==null?f:e
i=a0==null?d:a0
h=a2==null?a1:a2
g=a4==null?a3:a4
f=a6==null?a5:a6
e=a8==null?a7:a8
d=b0==null?a9:b0
a0=b2==null?b1:b2
a1=b4==null?b3:b4
a2=b6==null?b5:b6
a3=b8==null?b7:b8
a4=c0==null?b9:c0
a5=c2==null?c1:c2
a6=c4==null?c3:c4
a7=c6==null?c5:c6
t.push(new C.fv(w.a,w.b,v,w.d,l,w.f,s,o,n,m,h,g,w.as,w.at,w.ax,w.ay,k,j,i,f,e,a5,a6,a7,d,a0,a4,a1,a2,a3))}return t},
dZr(d){var x,w,v=d.cx
if(v.length===0)x="Procure nos servi\xe7os legais no Brasil."
else{v=new A.a8(v,new C.dyn(),A.a0(v).i("a8<1,c>")).dc(0)
x="Assista em: "+A.k8(v,6,A.N(v).c).a3(0,", ")+"."}v=d.f
v=v.length===0?"":" ("+v+")"
v=A.a(["\ud83c\udfac "+d.c+v],y.s)
w=B.b.u(d.y)
if(w.length!==0)v.push(w)
v.push(x)
v.push("Veja no Estudos Jur\xeddicos, uso profissional. Android, Apple e Web:")
v.push("https://direitoprime.com.br/ir/filme/"+A.hO(2,d.a,B.aR,!1))
return B.c.a3(v,"\n\n")},
anY(d){return C.ep3(d)},
ep3(d){var x=0,w=A.l(y.n),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$anY=A.h(function(e,a0){if(e===1){t.push(a0)
x=u}for(;;)switch(x){case 0:u=4
k=d.r
j=H.dpU(k)
s=j==null?H.dpU(d.w):j
x=s!=null?7:8
break
case 7:x=9
return A.b($.tf().eR(0,s),$async$anY)
case 9:r=a0
x=10
return A.b(A.yB(J.na(J.apn(r)),!0,null,null),$async$anY)
case 10:q=a0
x=11
return A.b(q.j8(),$async$anY)
case 11:p=a0
i=p.b
v=i
x=1
break
case 8:h=d.w
o=h.length!==0?h:k
if(J.at(o)===0){v=null
x=1
break}n=new A.bA(new A.aS($.b5,y.J),y.a)
m=new A.oc(o,1,null,B.cc).ah(B.bvl)
l=A.ec()
l.sf0(new A.mP(new C.dlY(m,l,n),null,new C.dlZ(m,l,n),!0))
J.e46(m,l.bl())
i=n.a.lp(0,B.ib,new C.dm_())
v=i
x=1
break
u=2
x=6
break
case 4:u=3
f=t.pop()
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$anY,w)},
a1H(d,e,f,g,h,i,j,k,l,m){var x=null,w=A.n1("\u2026",B.cf,x,i,x,A.bu(x,x,x,x,x,x,x,x,x,A.ad(x,x,g,x,x,x,x,x,x,x,x,k,x,x,j,x,f,!0,x,x,x,x,x,x,x,x),e),B.ah,B.bC,x,B.fY,B.bO)
w.TZ(h)
w.aH(d,new A.v(l,m))},
L0(a6){var x=0,w=A.l(y.L),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$L0=A.h(function(a7,a8){if(a7===1){t.push(a8)
x=u}for(;;)switch(x){case 0:$.aG()
m=new A.C5(new A.A7())
s=A.ard(m,D.G5)
l=A.b0()
l.r=B.R.gB(0)
s.dg(D.G5,l)
x=3
return A.b(C.anY(a6),$async$L0)
case 3:k=a8
l=k!=null
if(l){j=k.c
i=k.d
h=A.b0()
h.z=B.js
s.qS(k,new A.ae(0,0,j,i),D.G5,h)}j=A.b0()
j.sfv(A.be4(B.M,D.d5Q,A.a([B.B.j(0.42),B.B.j(0.94)],y.W),null,B.T,null))
s.dg(D.G5,j)
C.a1H(s,"TEM\xc1TICA JUR\xcdDICA",1.25,B.jk,900,1,B.a4,34,72,64)
if(l){g=A.d_(D.apG,Aa.Qj)
J.bF(s.c.save())
s.c.clipRRect(A.wp(g),$.ws(),!0)
l=k.c
j=k.d
i=A.b0()
i.z=B.js
s.qS(k,new A.ae(0,0,l,j),D.apG,i)
s.c.restore()
i=A.b0()
i.r=B.f.j(0.35).gB(0)
i.b=B.bd
i.c=3
s.b4(g,i)}C.a1H(s,a6.c,1.08,B.f,936,2,B.a4,72,72,850)
if(B.c.k(a6.ay,"Document\xe1rio"))l="Document\xe1rio"
else l=a6.b==="tv"?"S\xe9rie":"Filme"
l=A.a([l],y.s)
j=a6.f
if(j.length!==0)l.push(j)
if(a6.glM().length!==0)l.push(a6.glM())
j=a6.as
if(j>0)l.push("Nota "+B.l.aO(j,1))
C.a1H(s,B.c.a3(l,"  \xb7  "),1.25,B.i4,936,1,B.a9,34,72,1015)
l=a6.cx
if(l.length===0)f="Procure nos servi\xe7os legais no Brasil"
else{l=new A.a8(l,new C.dth(),A.a0(l).i("a8<1,c>")).dc(0)
f="Assista em "+A.k8(l,6,A.N(l).c).a3(0,", ")}e=A.d_(D.dB0,D.doR)
l=A.b0()
l.r=B.o.gB(0)
s.b4(e,l)
C.a1H(s,f,1.25,B.f,850,1,B.I,36,118,1122)
u=5
x=8
return A.b($.tf().eR(0,"assets/images/logo-estudos-juridicos.webp"),$async$L0)
case 8:r=a8
x=9
return A.b(A.yB(J.na(J.apn(r)),!0,null,null),$async$L0)
case 9:q=a8
x=10
return A.b(q.j8(),$async$L0)
case 10:p=a8.b
J.bF(s.c.save())
l=A.d_(D.apF,D.doQ)
s.c.clipRRect(A.wp(l),$.ws(),!0)
l=p.c
j=p.d
i=A.b0()
i.z=B.js
s.qS(p,new A.ae(0,0,l,j),D.apF,i)
s.c.restore()
u=2
x=7
break
case 5:u=4
a5=t.pop()
o=A.a1(a5)
n=A.an(a5)
x=7
break
case 4:x=2
break
case 7:C.a1H(s,"Estudos Jur\xeddicos",1.25,B.f,500,1,B.a4,36,176,1228)
C.a1H(s,"USO PROFISSIONAL  \xb7  direitoprime.com.br",1.25,B.c4,560,1,B.F,24,176,1272)
for(a0=760,a1=0;a1<3;++a1){a2=D.c3n[a1]
a3=a2==="Android"?128:92
if(a0+a3>1008)a0=760
l=A.d_(new A.ae(a0,1240,a0+a3,1288),B.vF)
$.aG()
j=new A.d8(B.b1,B.aT,B.b7,B.b9,B.b3)
j.r=B.f.j(0.14).gB(0)
s.b4(l,j)
C.a1H(s,a2,1.25,B.f,a3-20,1,B.I,24,a0+14,1250)
a0+=a3+12}x=12
return A.b(m.Dk().aoC(1080,1350),$async$L0)
case 12:x=11
return A.b(a8.re(B.DB),$async$L0)
case 11:a4=a8
if(a4==null)throw A.y(A.aT("imagem de compartilhar vazia"))
v=J.na(B.ed.gd0(a4))
x=1
break
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$L0,w)},
dEA(){var x,w
try{x=$.bb().b
x===$&&A.f()
return x}catch(w){return null}},
eBl(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=new C.dxE(),j=A.a0(d),i=j.i("Y<1>"),h=i.i("M.E"),g=A.G(new A.Y(d,new C.dxt(),i),h)
B.c.by(g,new C.dxu())
x=y.S
j=A.ce(d,0,A.cS(20,"count",x),j.c).bu(0)
x=A.ce(g,0,A.cS(20,"count",x),A.a0(g).c).bu(0)
w=A.k8(new A.Y(d,new C.dxv(k),i),20,h)
w=A.G(w,A.N(w).i("M.E"))
v=A.k8(new A.Y(d,new C.dxw(k),i),20,h)
v=A.G(v,A.N(v).i("M.E"))
u=A.k8(new A.Y(d,new C.dxx(k),i),20,h)
u=A.G(u,A.N(u).i("M.E"))
t=A.k8(new A.Y(d,new C.dxy(k),i),20,h)
t=A.G(t,A.N(t).i("M.E"))
s=A.k8(new A.Y(d,new C.dxz(),i),20,h)
s=A.G(s,A.N(s).i("M.E"))
r=A.k8(new A.Y(d,new C.dxA(),i),20,h)
r=A.G(r,A.N(r).i("M.E"))
q=A.a([new A.V("Em alta",j),new A.V("Maiores notas",x),new A.V("Criminal",w),new A.V("Tribunal e J\xfari",v),new A.V("Advocacia",u),new A.V("Direitos Humanos",t),new A.V("S\xe9ries jur\xeddicas",s),new A.V("Document\xe1rios",r)],y.X)
p=new A.a8(q,new C.dxB(),y.E).dc(0)
j=A.ay(y.N)
for(x=d.length,o=0;o<d.length;d.length===x||(0,A.J)(d),++o)j.v(0,d[o].ay)
n=A.G(j,j.$ti.c)
B.c.eL(n)
for(j=n.length,o=0;o<n.length;n.length===j||(0,A.J)(n),++o){m=n[o]
if(p.k(0,m.toLowerCase()))continue
x=A.k8(new A.Y(d,new C.dxC(m),i),20,h)
l=A.G(x,A.N(x).i("M.E"))
if(l.length>=2)q.push(new A.V(m,l))}j=y._
j=A.G(new A.Y(q,new C.dxD(),j),j.i("M.E"))
return j},
ege(d,e){return new C.IW(e,d,null)},
dnk(d,e){var x=d.r
if(x.length!==0)return A.cF(A.p(e),new A.aO(B.U,null,B.c6,B.r,A.a([C.dFh(d,e),H.bfs(B.x,new C.dnl(),B.b0,new C.dnm(),!1,H.dGV(x,342),new A.F("filmes-poster-"+d.a,y.O),"Capa de "+d.c)],y.p),null),B.V,null)
return C.dFh(d,e)},
dFh(d,e){var x,w,v,u=null,t=y.W,s=d.c,r=[A.a([B.f8,D.aQ1],t),A.a([B.i5,D.aPZ],t),A.a([D.aUB,D.aPX],t),A.a([B.JE,D.aRe],t)][B.m.a2(Math.abs(B.b.gF(s)),4)]
t=A.p(e)
x=A.ab(F.en,1)
w=y.p
s=A.a([D.bsj,B.bB,new A.bQ(1,B.am,A.d(s,u,3,B.v,u,u,D.dWL,u,u,u),u)],w)
v=d.f
if(v.length!==0)B.c.v(s,A.a([B.al,A.d(v,u,1,u,u,u,L.jb,u,u,u)],w))
return A.q(u,A.w(s,B.n,u,B.d,B.e,0,B.i),B.r,u,u,new A.u(u,u,x,t,u,new A.b1(B.aX,B.ba,B.T,r,u,u),B.k),u,u,u,u,B.eU,u,u,u)},
dmt:function dmt(){},
dmu:function dmu(){},
uc:function uc(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dnM:function dnM(d,e){this.a=d
this.b=e},
dnO:function dnO(d){this.a=d},
dnN:function dnN(){},
xO:function xO(d,e){this.a=d
this.b=e},
BN:function BN(d,e,f){this.a=d
this.b=e
this.c=f},
fv:function fv(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4,a5,a6,a7,a8){var _=this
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
_.as=p
_.at=q
_.ax=r
_.ay=s
_.ch=t
_.CW=u
_.cx=v
_.cy=w
_.db=x
_.dx=a0
_.dy=a1
_.fr=a2
_.fx=a3
_.fy=a4
_.go=a5
_.id=a6
_.k1=a7
_.k2=a8},
bnn:function bnn(){},
bno:function bno(){},
bnp:function bnp(){},
oa:function oa(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bhF:function bhF(d){this.a=d},
bhG:function bhG(){},
dyn:function dyn(){},
dlY:function dlY(d,e,f){this.a=d
this.b=e
this.c=f},
dlZ:function dlZ(d,e,f){this.a=d
this.b=e
this.c=f},
dm_:function dm_(){},
dth:function dth(){},
dxE:function dxE(){},
dxt:function dxt(){},
dxu:function dxu(){},
dxv:function dxv(d){this.a=d},
dxw:function dxw(d){this.a=d},
dxx:function dxx(d){this.a=d},
dxy:function dxy(d){this.a=d},
dxz:function dxz(){},
dxA:function dxA(){},
dxB:function dxB(){},
dxC:function dxC(d){this.a=d},
dxD:function dxD(){},
IW:function IW(d,e,f){this.c=d
this.d=e
this.a=f},
aRo:function aRo(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.f=f
_.r=""
_.w=$
_.x=!1
_.y="todos"
_.z=null
_.Q=g
_.as=h
_.c=_.a=null},
cPF:function cPF(d){this.a=d},
cPv:function cPv(d){this.a=d},
cPw:function cPw(){},
cPe:function cPe(){},
cPf:function cPf(){},
cPg:function cPg(){},
cPh:function cPh(){},
cPi:function cPi(){},
cPj:function cPj(d,e){this.a=d
this.b=e},
cPk:function cPk(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cPb:function cPb(d){this.a=d},
cPc:function cPc(){},
cPd:function cPd(){},
cPx:function cPx(){},
cPs:function cPs(d,e,f){this.a=d
this.b=e
this.c=f},
cPn:function cPn(d,e){this.a=d
this.b=e},
cPt:function cPt(d,e){this.a=d
this.b=e},
cPa:function cPa(d,e){this.a=d
this.b=e},
cP9:function cP9(d,e){this.a=d
this.b=e},
cP7:function cP7(d,e){this.a=d
this.b=e},
cP8:function cP8(d,e){this.a=d
this.b=e},
cPC:function cPC(d){this.a=d},
cPD:function cPD(d,e){this.a=d
this.b=e},
cPB:function cPB(d,e){this.a=d
this.b=e},
cPE:function cPE(d,e){this.a=d
this.b=e},
cPA:function cPA(d,e){this.a=d
this.b=e},
cPz:function cPz(){},
cPy:function cPy(d,e){this.a=d
this.b=e},
cPu:function cPu(){},
cPq:function cPq(d){this.a=d},
cPp:function cPp(d,e){this.a=d
this.b=e},
cPm:function cPm(d,e){this.a=d
this.b=e},
cPl:function cPl(d,e){this.a=d
this.b=e},
cPo:function cPo(d){this.a=d},
cPr:function cPr(d,e){this.a=d
this.b=e},
aF9:function aF9(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
dnm:function dnm(){},
dnl:function dnl(){},
QK:function QK(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aGD:function aGD(){var _=this
_.e=_.d=$
_.c=_.a=null},
bWq:function bWq(d,e){this.a=d
this.b=e},
bWA:function bWA(d){this.a=d},
bWB:function bWB(d){this.a=d},
bWC:function bWC(d,e){this.a=d
this.b=e},
bWG:function bWG(d){this.a=d},
bWz:function bWz(d){this.a=d},
bWH:function bWH(d,e){this.a=d
this.b=e},
bWI:function bWI(d){this.a=d},
bWJ:function bWJ(d){this.a=d},
bWK:function bWK(d){this.a=d},
bWL:function bWL(d,e){this.a=d
this.b=e},
bWM:function bWM(d,e){this.a=d
this.b=e},
bWD:function bWD(d,e){this.a=d
this.b=e},
bWN:function bWN(){},
bWF:function bWF(){},
bWE:function bWE(d){this.a=d},
bWy:function bWy(){},
bWp:function bWp(d,e){this.a=d
this.b=e},
bWo:function bWo(d,e,f){this.a=d
this.b=e
this.c=f},
bWl:function bWl(d){this.a=d},
bWm:function bWm(){},
bWn:function bWn(d,e){this.a=d
this.b=e},
bWs:function bWs(d,e){this.a=d
this.b=e},
bWv:function bWv(){},
bWw:function bWw(d,e){this.a=d
this.b=e},
bWx:function bWx(d,e,f){this.a=d
this.b=e
this.c=f},
bWr:function bWr(){},
bWt:function bWt(d,e){this.a=d
this.b=e},
bWu:function bWu(d,e){this.a=d
this.b=e},
a0o:function a0o(d,e,f){this.c=d
this.d=e
this.a=f},
cok:function cok(){},
col:function col(d){this.a=d},
com:function com(d){this.a=d},
dYE(d){var x=null,w=H.dpU(d)
if(w!=null)return new A.De(new A.FY(w,x,x),780,x,!1)
return new A.De(new A.oc(d,1,x,B.cc),780,x,!1)}},D,H,A2,F,P,A3,Q,K,A4,A5,A6,A7,R,S,A8,A9,Aa,Ab,T,U,Ac,Ad,Ae,Af,Ag,Ah,V,G,Ai,Aj,W,Ak,Al,Am,An,Ao,X,Ap,Aq,Ar,L,As
J=c[1]
A=c[0]
B=c[2]
Y=c[220]
M=c[650]
Z=c[654]
N=c[660]
A_=c[651]
A0=c[653]
I=c[633]
E=c[254]
O=c[332]
A1=c[639]
C=a.updateHolder(c[21],C)
D=c[646]
H=c[94]
A2=c[657]
F=c[647]
P=c[656]
A3=c[658]
Q=c[493]
K=c[280]
A4=c[272]
A5=c[648]
A6=c[476]
A7=c[603]
R=c[415]
S=c[649]
A8=c[346]
A9=c[399]
Aa=c[664]
Ab=c[366]
T=c[364]
U=c[284]
Ac=c[663]
Ad=c[173]
Ae=c[659]
Af=c[538]
Ag=c[486]
Ah=c[358]
V=c[596]
G=c[374]
Ai=c[229]
Aj=c[661]
W=c[239]
Ak=c[313]
Al=c[257]
Am=c[391]
An=c[461]
Ao=c[655]
X=c[495]
Ap=c[359]
Aq=c[494]
Ar=c[652]
L=c[357]
As=c[662]
C.uc.prototype={
ga8H(){switch(this.b){case"gratis":var x="Gr\xe1tis"
break
case"anuncios":x="Gr\xe1tis com an\xfancios"
break
case"aluguel":x="Alugar"
break
case"compra":x="Comprar"
break
default:x="Inclu\xeddo na assinatura"
break}return x},
c_7(d,e){var x,w=this.d
if(w.length!==0)return w
x=C.exn(this.a,d)
if(x.length!==0)return x
if(e.length!==0)return e
return"https://br.justwatch.com/br/busca?q="+A.hO(1,B.b.u(d),B.aR,!0)},
aC(){var x,w=this,v=A.I(y.N,y.z)
v.m(0,"nome",w.a)
v.m(0,"tipo",w.b)
x=w.c
if(x.length!==0)v.m(0,"logo_url",x)
x=w.d
if(x.length!==0)v.m(0,"url",x)
x=w.e
if(x.length!==0)v.m(0,"android_url",x)
x=w.f
if(x.length!==0)v.m(0,"ios_url",x)
return v}}
C.xO.prototype={
N(){return"StatusFilme."+this.b}}
C.BN.prototype={
aC(){var x,w=A.I(y.N,y.z)
w.m(0,"nome",this.a)
x=this.b
if(x.length!==0)w.m(0,"personagem",x)
x=this.c
if(x.length!==0)w.m(0,"foto_url",x)
return w}}
C.fv.prototype={
glM(){var x,w=this.at
if(w<=0)return""
x=B.m.ai(w,60)
w=""+B.m.a2(w,60)
return x>0?""+x+"h "+w+"min":w+"min"},
aC(){var x,w=this,v=w.CW,u=A.a0(v).i("a8<1,U<c,@>>")
v=A.G(new A.a8(v,new C.bno(),u),u.i("as.E"))
u=w.cx
x=A.a0(u).i("a8<1,U<c,@>>")
u=A.G(new A.a8(u,new C.bnp(),x),x.i("as.E"))
x=y.N
return A.a4(["id",w.a,"tipo",w.b,"titulo",w.c,"titulo_original",w.d,"sinopse",w.e,"ano",w.f,"nota",w.as,"duracao_min",w.at,"poster_url",w.r,"backdrop_url",w.w,"trailer_youtube_id",w.x,"generos",w.ax,"categorias_juridicas",w.ay,"porque_assistir",w.y,"elenco",w.ch,"elenco_json",v,"providers",u,"onde_assistir_url",w.z,"providers_atualizado_em",w.Q,"beneficios_estudante",w.cy,"temas_estudo",w.db,"diretor",w.fx,"classificacao_indicativa",w.fy,"temporadas",w.id,"episodios",w.k1,"detalhes_api_json",A.a4(["nota_critica",w.k2,"data_lancamento",w.go,"redes",w.dx,"semelhantes",w.dy,"premios",w.fr],x,y.K)],x,y.z)}}
C.oa.prototype={
Sm(d,e,f,g,h){var x=this,w=g==null?x.a:g,v=f==null?x.b:f,u=h==null?x.c:h,t=d==null?x.d:d
return new C.oa(w,v,u,t,e==null?x.e:e)},
bT_(d){var x=null
return this.Sm(x,d,x,x,x)},
bT7(d){var x=null
return this.Sm(x,x,d,x,x)},
bSm(d){var x=null
return this.Sm(d,x,x,x,x)},
bTe(d){var x=null
return this.Sm(x,x,x,x,d)},
bTJ(d,e){return this.Sm(null,null,d,e,null)},
aC(){var x=this
return A.a4(["s",x.a.b,"p",x.b,"t",x.c,"e",x.d,"n",x.e],y.N,y.z)}}
C.IW.prototype={
M(){var x=y.N,w=new A.xP()
$.yN()
w.jT(0)
return new C.aRo(D.O4,A.I(x,y.G),A.ay(x),A.ay(x),w)}}
C.aRo.prototype={
gaaN(){var x=this.w
if(x===$){x=this.a.d
x=this.w=x==null?"descobrir":x}return x},
a0(){this.a6()
this.qe()
$.aM.p1$.push(new C.cPF(this))},
HC(){return this.bDe()},
bDe(){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$HC=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:g={}
f=A.a([],y.s)
for(t=u.d,s=t.length,r=u.Q,q=0;q<t.length;t.length===s||(0,A.J)(t),++q){p=H.dZC(t[q].r)
if(p.length===0||!r.E(0,p))continue
f.push(p)
if(f.length>=24)break}o=g.a=0
t=y.b,s=y.N,r=y.m,n=y.T
case 3:if(!(o<f.length)){x=5
break}if(u.c==null){x=1
break}m=new A.kY(f,o,null,r)
m.uw(f,o,null,s)
l=m.j4(0,6)
m=A.a([],n)
for(k=l.$ti,j=new A.b_(l,l.gD(0),k.i("b_<as.E>")),k=k.i("as.E");j.q();){i=j.d
i=H.dGV(i==null?k.a(i):i,342)
h=u.c
h.toString
m.push(A.aoL(i,h,null).b5(new C.cPv(g),t).bZ(new C.cPw()))}x=6
return A.b(A.ez(m,!1,t),$async$HC)
case 6:case 4:o+=6
x=3
break
case 5:case 1:return A.j(v,w)}})
return A.k($async$HC,w)},
qe(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4
var $async$qe=A.h(function(b5,b6){if(b5===1){t.push(b6)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.bk(),$async$qe)
case 7:r=b6
a5=r.fu("tematica_favoritos_local_v1")
if(a5==null)a5=A.a([],y.s)
s.f=A.fU(a5,A.a0(a5).c)
q=A.bm(J.x(r.a,"filmes_juridicos_marcas_v1"))
if(q!=null&&q.length!==0){p=y.P.a(B.X.bz(0,q,null))
s.e=J.mB(p,new C.cPe(),y.N,y.G)}o=A.bm(J.x(r.a,"tematica_obras_cache_v3"))
if(o!=null&&o.length!==0){a5=J.dp(y.j.a(B.X.bz(0,o,null)),y.P)
a5=new A.a8(a5,C.dX6(),A.N(a5).i("a8<aU.E,fv>")).bC(0,new C.cPf())
a6=A.G(a5,a5.$ti.i("M.E"))
n=a6
if(J.at(n)!==0)s.d=C.dXW(n)}u=2
x=6
break
case 4:u=3
b0=t.pop()
m=A.a1(b0)
l=A.an(b0)
x=6
break
case 3:x=2
break
case 6:if(s.c!=null)s.l(new C.cPg())
if(s.c!=null)s.HC()
s.asK()
k=C.dEA()
if(k==null){x=1
break}u=9
x=12
return A.b(k.a1("tematica_juridica_obras").aI(0,"*").bR(500).aJ(0,B.bk),$async$qe)
case 12:j=b6
a5=J.dp(j,y.P)
a5=new A.a8(a5,C.dX6(),A.N(a5).i("a8<aU.E,fv>")).bC(0,new C.cPh())
a8=A.G(a5,a5.$ti.i("M.E"))
i=a8
x=J.at(i)!==0?13:14
break
case 13:x=15
return A.b(A.bk(),$async$qe)
case 15:h=b6
a5=i
a9=A.a0(a5).i("a8<1,U<c,@>>")
a5=A.G(new A.a8(a5,new C.cPi(),a9),a9.i("as.E"))
x=16
return A.b(h.aQ("String","tematica_obras_cache_v3",B.X.bp(a5,null)),$async$qe)
case 16:if(s.c!=null){s.l(new C.cPj(s,i))
s.HC()
s.asK()}case 14:u=2
x=11
break
case 9:u=8
b1=t.pop()
g=A.a1(b1)
f=A.an(b1)
x=11
break
case 8:x=2
break
case 11:u=18
a5={}
a9=k.gaL().e.a
a9=a9==null?null:a9.r
e=a9==null?null:a9.a
if(e==null){x=1
break}x=21
return A.b(k.a1("tematica_favoritos").aI(0,"obra_id").ac("user_id",e),$async$qe)
case 21:d=b6
x=22
return A.b(k.a1("tematica_watchlist").aI(0,"obra_id").ac("user_id",e),$async$qe)
case 22:a0=b6
a5.a=B.dy
u=24
b4=a5
x=27
return A.b(k.a1("tematica_progresso").aI(0,"obra_id,status,progresso,temporada,episodio,minha_nota").ac("user_id",e),$async$qe)
case 27:b4.a=b6
u=18
x=26
break
case 24:u=23
b2=t.pop()
a1=A.a1(b2)
a2=A.an(b2)
x=26
break
case 23:x=18
break
case 26:if(s.c==null){x=1
break}s.l(new C.cPk(a5,s,d,a0))
x=28
return A.b(s.yr(),$async$qe)
case 28:u=2
x=20
break
case 18:u=17
b3=t.pop()
a3=A.a1(b3)
a4=A.an(b3)
x=20
break
case 17:x=2
break
case 20:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$qe,w)},
a0a(d){var x=this.e.h(0,d.a)
return x==null?D.cYr:x},
yr(){var x=0,w=A.l(y.H),v=this,u,t
var $async$yr=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:x=2
return A.b(A.bk(),$async$yr)
case 2:u=e
t=v.e
x=3
return A.b(u.aQ("String","filmes_juridicos_marcas_v1",B.X.bp(t.r1(t,new C.cPx(),y.N,y.P),null)),$async$yr)
case 3:t=v.f
t=A.G(t,A.N(t).c)
x=4
return A.b(u.aQ("StringList","tematica_favoritos_local_v1",t),$async$yr)
case 4:return A.j(null,w)}})
return A.k($async$yr,w)},
B9(d,e){return this.bip(d,e)},
bip(d,e){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$B9=A.h(function(a0,a1){if(a0===1){t.push(a1)
x=u}for(;;)switch(x){case 0:s.l(new C.cPs(s,d,e))
x=3
return A.b(s.yr(),$async$B9)
case 3:n=d.a
m=e.a
l=m.b
Y.yG("filmes-juridicos",n+":"+l,0)
u=5
r=C.dEA()
k=r
if(k==null)j=null
else{k=k.gaL().e.a
k=k==null?null:k.r
j=k==null?null:k.a}q=j
if(r==null||q==null||B.b.S(n,"reserva-")){x=1
break}x=m===D.zH?8:10
break
case 8:m=y.N
x=11
return A.b(r.a1("tematica_watchlist").L8(A.a4(["user_id",q,"obra_id",n],m,m)),$async$B9)
case 11:x=9
break
case 10:x=12
return A.b(r.a1("tematica_watchlist").he(0).ac("user_id",q).ac("obra_id",n),$async$B9)
case 12:case 9:m=r.a1("tematica_progresso")
k=B.l.Z(e.b,0,1)
i=e.c
if(i<1)i=1
h=e.d
if(h<1)h=1
x=13
return A.b(m.L8(A.a4(["user_id",q,"obra_id",n,"status",l,"progresso",k,"temporada",i,"episodio",h,"minha_nota",B.m.Z(e.e,0,5)],y.N,y.K)),$async$B9)
case 13:u=2
x=7
break
case 5:u=4
f=t.pop()
p=A.a1(f)
o=A.an(f)
x=7
break
case 4:x=2
break
case 7:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$B9,w)},
GF(d){return this.b8F(d)},
b8F(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$GF=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:s.l(new C.cPn(s,d))
x=3
return A.b(s.yr(),$async$GF)
case 3:u=5
r=C.dEA()
n=r
if(n==null)m=null
else{n=n.gaL().e.a
n=n==null?null:n.r
m=n==null?null:n.a}q=m
if(r==null||q==null||B.b.S(d.a,"reserva-")){x=1
break}n=d.a
x=s.f.k(0,n)?8:10
break
case 8:l=y.N
x=11
return A.b(r.a1("tematica_favoritos").L8(A.a4(["user_id",q,"obra_id",n],l,l)),$async$GF)
case 11:x=9
break
case 10:x=12
return A.b(r.a1("tematica_favoritos").he(0).ac("user_id",q).ac("obra_id",n),$async$GF)
case 12:case 9:u=2
x=7
break
case 5:u=4
j=t.pop()
p=A.a1(j)
o=A.an(j)
x=7
break
case 4:x=2
break
case 7:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$GF,w)},
gblL(){var x,w,v,u,t=A.ay(y.N)
for(x=this.d,w=x.length,v=0;v<x.length;x.length===w||(0,A.J)(x),++v)t.v(0,x[v].ay)
u=A.G(t,t.$ti.c)
B.c.eL(u)
return u},
gblM(){var x=B.b.u(this.r),w=this.d,v=A.a0(w).i("Y<1>")
x=A.G(new A.Y(w,new C.cPt(this,x.toLowerCase()),v),v.i("M.E"))
return x},
asK(){var x,w,v,u=this,t=u.a.c,s=t==null?null:B.b.u(t)
if(s==null)s=""
if(u.x||s.length===0||u.c==null)return
for(t=u.d,x=t.length,w=0;w<x;++w){v=t[w]
if(v.a===s){u.x=!0
$.aM.p1$.push(new C.cPa(u,v))
return}}},
az0(d){var x,w=this.c
w.toString
x=A.bs(new C.cP9(this,d),null,y.z)
A.ai(w,!1).aq(x)},
A(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l=y.l,k=A.af(d,B.Z,l).w.a.a>=1024,j=k?32:16,i=n.gblM(),h=n.d,g=A.a0(h).i("Y<1>"),f=A.G(new A.Y(h,new C.cPC(n),g),g.i("M.E"))
h=n.d
x=h.length===0?m:B.c.gP(h)
w=k?0:A.af(d,B.bz,l).w.r.b
v=k?225:250+w
l=k?v:v-32
h=y.p
l=A.a([new A.B(new A.O(0,l,0,0),n.bcw(k),m),n.bBl(d,x,k,w)],h)
g=A.dE(A.K(A.a([n.Ms("descobrir",B.qK,"Descobrir"),n.Ms("quero",B.cy,"Quero ver"),n.Ms("assistindo",B.dv,"Assistindo"),n.Ms("visto",B.da,"J\xe1 vi"),n.Ms("favoritos",B.ca,"Favoritos")],h),B.j,m,B.d,B.e,0,m,m),m,B.E,m,m,m,m,!1,B.G)
u=A.a([],h)
for(t=0;t<4;++t){s=D.clG[t]
u.push(new A.B(T.ic,n.awt(s.b,n.y===s.a,new C.cPD(n,s),!0),m))}for(r=n.gblL(),q=r.length,t=0;t<r.length;r.length===q||(0,A.J)(r),++t){p=r[t]
u.push(new A.B(T.ic,n.awt(p,n.z===p,new C.cPE(n,p),!0),m))}l=A.a([new A.aO(B.U,m,B.a1,B.h,l,m),new A.B(new A.O(j,16,j,0),A.w(A.a([g,B.L,A.dE(A.K(u,B.j,m,B.d,B.e,0,m,m),m,B.E,m,m,m,m,!1,B.G)],h),B.n,m,B.d,B.e,0,B.i),m)],h)
if(i.length===0){h=A.p(20)
l.push(new A.B(new A.O(j,24,j,0),A.q(m,D.aVP,B.h,m,m,new A.u(B.w,m,A.ab(F.en,1),h,m,m,B.k),m,m,m,m,B.oD,m,m,1/0),m))}else if(n.gaaN()==="descobrir"&&B.b.u(n.r).length===0&&n.y==="todos"&&n.z==null){h=A.a([],h)
if(f.length!==0)h.push(n.ahx("Continuar assistindo",f,j))
for(g=C.eBl(i),u=g.length,t=0;t<g.length;g.length===u||(0,A.J)(g),++t){o=g[t]
h.push(n.ahx(o.a,o.b,j))}B.c.v(l,h)}else l.push(n.ahx(B.b.u(n.r).length!==0?"Resultados":"Sua lista",i,j))
return A.bP(m,B.R,A.bv(!0,m,l,m,m,B.u9,m,m,B.C,!1),m,m,m)},
ahx(d,e,f){var x=null
return new A.B(A5.Zb,A.w(A.a([new A.B(new A.O(f,0,f,0),A.d(d,x,x,x,x,x,S.rQ,x,x,x),x),B.y,new A.ac(x,259,W.hh(!0,180,x,new C.cPy(this,e),J.at(e),x,new A.O(f,0,0,0),B.e5,x,B.G,new C.cPz(),!1),x)],y.p),B.n,x,B.d,B.e,0,B.i),new A.F("filmes-secao-"+d,y.O))},
bBl(d,e,f,g){var x,w,v,u,t,s,r,q,p=null,o="PlayfairDisplay"
if(e==null)x=""
else{w=e.w
x=w.length!==0?w:e.r}w=f?225:250+g
v=y.p
u=A.a([],v)
if(x.length!==0)u.push(A.cW(0,new A.nE(H.bfs(D.U7,new C.cPu(),B.b0,p,!0,C.dYE(x),D.f1c,p),D.U7,p),p))
u.push(D.dod)
u.push(D.doj)
t=f?32:16
s=f?32:16
r=this.bbB(d)
q=A.d("Filmes",p,p,p,p,p,A.ad(p,p,B.f,p,p,p,p,p,o,p,p,f?32:28,p,p,B.aI,p,1.02,!0,p,p,p,p,p,M.O7,p,p),p,p,p)
u.push(A.cW(0,new A.B(new A.O(t,12+g,s,20),A.w(A.a([r,B.bB,q,A.d("Jur\xeddicos",p,p,p,p,p,A.ad(p,p,D.aRr,p,p,p,p,p,o,p,p,f?34:30,B.bw,p,B.F,p,1.02,!0,p,p,p,p,p,D.cNM,p,p),p,p,p),B.N,D.eh2],v),B.n,p,B.d,B.e,0,B.i),p),p))
return A.q(p,new A.aO(B.U,p,B.a1,B.r,u,p),B.V,p,p,M.V2,p,w,D.f2l,p,p,p,p,p)},
bcw(d){var x,w=null,v=A.ad(w,w,B.f.j(0.72),w,w,w,w,w,w,w,w,14,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),u=A.q(w,A_.qU,B.h,w,w,B.fp,w,40,w,B.xS,w,w,w,40),t=new A.ac(w,60,A.cU(w,B.u,!1,w,!0,B.r,w,A.cX(),w,w,w,w,w,w,2,A.ef(w,new A.cd(4,A.p(999),new A.ar(B.f.j(0.15),1,B.A,-1)),w,B.ih,w,w,w,w,!0,new A.cd(4,A.p(999),new A.ar(B.f.j(0.15),1,B.A,-1)),w,w,w,w,w,Ar.oe,!0,w,w,w,w,new A.cd(4,A.p(999),A0.IM),w,w,w,w,w,w,w,w,v,"Buscar filme, s\xe9rie ou tema jur\xeddico",w,w,w,w,w,w,w,w,w,w,!0,!0,!1,w,u,w,w,w,w,w,w,w,w,w,w,w,w,w),B.E,!0,w,w,!0,w,!1,w,B.aL,w,w,w,D.f3E,w,w,w,w,w,1,w,w,!1,"\u2022",w,new C.cPq(this),w,w,w,!1,w,w,!1,w,!0,w,B.aq,w,w,w,w,w,w,w,w,w,w,w,B.ks,!0,B.ah,w,B.aU,w,w,w,w),w)
v=d?B.cA:B.e4
u=d?B.qv:B.uf
x=y.p
return A.q(w,new A.aO(B.U,w,B.a1,B.r,A.a([Z.Qd,new A.B(u,d?A.K(A.a([D.b5r,B.eg,new A.ac(520,w,t,w)],x),B.j,w,B.d,B.e,0,w,w):A.w(A.a([D.ecp,B.Y,t],x),B.j,w,B.d,B.e,0,B.i),w)],x),w),B.V,w,w,new A.u(w,w,w,v,w,B.uP,B.k),w,w,D.f60,w,w,w,w,w)},
Ms(d,e,f){var x,w=null,v=this.gaaN()===d,u=A.al(e,v?B.o:B.em,w,w,w,28),t=v?B.f:B.c9
t=A.d(f,w,w,w,w,w,A.ad(w,w,t,w,w,w,w,w,w,w,w,12.5,w,w,v?B.I:B.a_,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)
x=v?B.o:B.H
return A.cx(B.bM,new A.B(D.b0s,A.w(A.a([u,U.eO,t,B.al,A.q(w,w,B.h,w,w,new A.u(x,w,w,A.p(999),w,w,B.k),w,3,w,w,w,w,w,34)],y.p),B.j,w,B.d,B.e,0,B.i),w),B.E,!1,new A.F("filmes-acao-"+d,y.O),w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new C.cPm(this,d),w,w,w,w,w,w,w,w,w,w,!1,B.aF)},
bbB(d){var x=null
return A.cx(x,A.q(x,Ag.oQ,B.h,x,x,new A.u(B.B.j(0.4),x,A.ab(B.f.j(0.2),1),x,x,x,B.ad),x,48,x,x,x,x,x,48),B.E,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.cPo(d),x,x,x,x,x,x,x,x,x,x,!1,B.aF)},
awt(d,e,f,g){var x,w=null,v=e?B.o:B.w,u=A.p(999),t=A.ab(e?B.o:F.en,1)
if(e)x=B.f
else x=B.c9
return A.cx(w,A.q(w,A.d(d,w,w,w,w,w,A.ad(w,w,x,w,w,w,w,w,w,w,w,13,w,w,B.F,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.h,w,w,new A.u(v,w,t,u,w,w,B.k),w,w,w,w,A9.oB,w,w,w),B.E,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w,w,w,w,!1,B.aF)},
bdA(d){return new C.aF9(d,this.a0a(d),this.f.k(0,d.a),new C.cPr(this,d),null)}}
C.aF9.prototype={
A(d){var x,w,v,u,t=this,s=null,r="Document\xe1rio",q=t.c,p=q.a,o=y.O,n=y.p,m=A.a([A.cW(0,C.dnk(q,16),s)],n),l=q.as
if(l>0){x=B.B.j(0.65)
w=A.p(999)
m.push(A.bj(s,A.q(s,A.K(A.a([D.bod,D.dIW,A.d(B.l.aO(l,1),s,s,s,s,s,V.Hq,s,s,s)],n),B.j,s,B.d,B.J,0,s,s),B.h,s,s,new A.u(x,s,s,w,s,s,B.k),s,s,s,s,D.b46,s,s,s),s,s,8,s,8,s))}if(t.e)m.push(D.do5)
l=t.d
x=l.a
if(x!==D.vW){w=x===D.rB&&q.b!=="tv"?16:8
v=B.o.j(0.92)
u=A.p(999)
m.push(A.bj(w,A.q(s,A.d(C.dPd(x),s,1,B.v,s,s,V.Hq,B.K,s,s),B.h,s,s,new A.u(v,s,s,u,s,s,B.k),s,s,s,s,D.b4g,s,s,s),s,s,8,8,s,s))}x=x===D.rB
if(x&&q.b!=="tv"){w=B.l.Z(l.b,0,1)
m.push(A.bj(8,A.eI(B.cF,A.p(999),B.o,s,4,s,s,w,s),s,s,8,8,s,s))}w=A.d(q.c,s,2,B.v,s,s,Ao.Si,s,s,s)
if(B.c.k(q.ay,r))v=r
else v=q.b==="tv"?"S\xe9rie":"Filme"
v=A.a([v],y.s)
u=q.f
if(u.length!==0)v.push(u)
if(x&&q.b==="tv")v.push("T"+l.c+" E"+l.d)
return A.cx(s,new A.ac(132,259,A.w(A.a([new A.ac(132,198,new A.aO(B.U,s,B.a1,B.r,m,s),new A.F("filmes-capa-"+p,o)),B.N,new A.ac(s,34,w,s),B.cd,new A.ac(s,16,A.d(B.c.a3(v," \xb7 "),s,1,B.v,s,s,D.e_S,s,s,s),s)],n),B.n,s,B.d,B.e,0,B.i),s),B.E,!1,new A.F("filmes-card-"+p,o),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,t.f,s,s,s,s,s,s,s,s,s,s,!1,B.aF)}}
C.QK.prototype={
M(){return new C.aGD()},
c15(d){return this.f.$1(d)},
c0Q(){return this.r.$0()}}
C.aGD.prototype={
gnZ(){var x=this.d
return x===$?this.d=this.a.d:x},
gadA(){var x=this.e
return x===$?this.e=this.a.e:x},
OK(d){this.l(new C.bWq(this,d))
this.a.c15(d)},
A(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g="Document\xe1rio",f="count",e=i.a.c,d=A.af(a2,B.Z,y.l).w.a.a>=1024?56:20,a0=e.w,a1=a0.length===0
if(!a1||e.r.length!==0)a0=H.bfs(D.az4,new C.bWA(e),B.b0,h,!1,C.dYE(!a1?a0:e.r),h,h)
else a0=C.dFh(e,0)
a1=A.cW(0,new A.cM(new A.u(h,h,h,h,h,new A.b1(B.aW,B.b8,B.T,A.a([B.B.j(0.15),B.R],y.W),h,h),B.k),B.aS,h,h),h)
x=A.cx(h,A.q(h,Ak.im,B.h,h,h,new A.u(B.B.j(0.45),h,A.ab(B.f.j(0.2),1),h,h,h,B.ad),h,48,h,h,h,h,h,48),B.E,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.bWB(a2),h,h,h,h,h,h,h,h,h,h,!1,B.aF)
w=e.c
v=A.bB(h,!0,h,A.cx(h,A.q(h,D.bv2,B.h,h,h,new A.u(B.B.j(0.45),h,A.ab(B.f.j(0.2),1),h,h,h,B.ad),h,48,h,h,h,h,h,48),B.E,!1,D.f7e,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.bWC(i,e),h,h,h,h,h,h,h,h,h,h,!1,B.aF),!1,h,h,h,!1,h,!1,h,h,h,h,h,h,h,h,h,h,h,"Compartilhar "+w,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.aa,h)
u=B.B.j(0.45)
t=A.ab(B.f.j(0.2),1)
s=i.gadA()?B.cW:B.ca
r=y.p
t=A.a([new A.ac(1/0,300,a0,h),a1,new A.B(new A.O(d,16,d,0),A.K(A.a([x,B.bB,v,B.ai,A.cx(h,A.q(h,A.al(s,i.gadA()?B.o:B.f,h,h,h,h),B.h,h,h,new A.u(u,h,t,h,h,h,B.ad),h,48,h,h,h,h,h,48),B.E,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.bWG(i),h,h,h,h,h,h,h,h,h,h,!1,B.aF)],r),B.j,h,B.d,B.e,0,h,h),h)],r)
u=C.dnk(e,14)
s=A.a([A.d(w,h,h,h,h,h,D.e_W,h,h,h)],r)
a0=e.d
if(a0.length!==0&&a0!==w)B.c.v(s,A.a([B.af,A.d(a0,h,h,h,h,h,L.hY,h,h,h)],r))
s.push(B.Y)
a0=e.ay
if(B.c.k(a0,g))a1=g
else a1=e.b==="tv"?"S\xe9rie":"Filme"
a1=A.a([i.rR(a1)],r)
x=e.f
if(x.length!==0)a1.push(i.rR(x))
if(e.glM().length!==0)a1.push(i.rR(e.glM()))
x=e.as
if(x>0)a1.push(i.rR("\u2605 "+B.l.aO(x,1)))
for(x=a0.length,q=0;q<a0.length;a0.length===x||(0,A.J)(a0),++q){v=new A.ao(999,999)
p=new A.ar(F.en,1,B.A,-1)
a1.push(A.q(h,A.d(a0[q],h,h,h,h,h,D.ps,h,h,h),B.h,h,h,new A.u(B.w,h,new A.bi(p,p,p,p),new A.az(v,v,v,v),h,h,B.k),h,h,h,h,I.fM,h,h,h))}for(a0=e.ax,x=y.S,a0=A.ce(a0,0,A.cS(3,f,x),A.a0(a0).c),v=a0.$ti,a0=new A.b_(a0,a0.gD(0),v.i("b_<as.E>")),v=v.i("as.E");a0.q();){o=a0.d
if(o==null)o=v.a(o)
n=new A.ao(999,999)
p=new A.ar(F.en,1,B.A,-1)
a1.push(A.q(h,A.d(o,h,h,h,h,h,D.ps,h,h,h),B.h,h,h,new A.u(B.w,h,new A.bi(p,p,p,p),new A.az(n,n,n,n),h,h,B.k),h,h,h,h,I.fM,h,h,h))}s.push(A.cs(B.aA,a1,B.aM,h,8,8))
a0=A.K(A.a([new A.ac(104,156,u,h),B.eg,A.Z(A.w(s,B.n,h,B.d,B.e,0,B.i),1)],r),B.n,h,B.d,B.e,0,h,h)
a1=A.a([],r)
for(v=[D.zH,D.rB,D.zI],u=v.length,q=0;q<u;++q){m=v[q]
s=m===D.zI?0:8
l=i.d
if(l===$){l=i.d=i.a.d
k=l}else k=l
o=l.a===m?B.o:B.w
n=new A.ao(16,16)
p=new A.ar(k.a===m?B.o:F.en,1,B.A,-1)
a1.push(new A.aN(1,B.P,new A.B(new A.O(0,0,s,0),A.cx(h,A.q(h,A.w(A.a([A.al(C.efb(m),B.f,h,h,h,22),U.eO,A.d(C.dPd(m),h,h,h,h,h,A8.rW,B.K,h,h)],r),B.j,h,B.d,B.e,0,B.i),B.h,h,h,new A.u(o,h,new A.bi(p,p,p,p),new A.az(n,n,n,n),h,h,B.k),h,h,h,h,P.a_r,h,h,h),B.E,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.bWH(i,m),h,h,h,h,h,h,h,h,h,h,!1,B.aF),h),h))}a0=A.a([a0,K.cT,A.K(a1,B.j,h,B.d,B.e,0,h,h)],r)
if(i.gnZ().a===D.rB){a1=A.a([B.aG,new A.B(E.bp,A.d("Seu progresso",h,h,h,h,h,G.dK,h,h,h),h)],r)
if(e.b==="tv")a1.push(A.K(A.a([A.Z(i.axc("Temporada",i.gnZ().c,new C.bWI(i)),1),B.S,A.Z(i.axc("Epis\xf3dio",i.gnZ().d,new C.bWJ(i)),1)],r),B.j,h,B.d,B.e,0,h,h))
else B.c.v(a1,A.a([A.P0(B.o,h,F.en,h,h,1,0,h,new C.bWK(i),B.l.Z(i.gnZ().b,0,1)),A.d(""+B.l.ab(i.gnZ().b*100)+"% assistido",h,h,h,h,h,L.hY,h,h,h)],r))
B.c.v(a0,a1)}a0.push(B.aG)
a0.push(new A.B(E.bp,A.d("Sua nota",h,h,h,h,h,G.dK,h,h,h),h))
a1=A.a([],r)
for(j=1;j<=5;++j){l=i.d
a1.push(A.aW(h,h,h,h,A.al(j<=(l===$?i.d=i.a.d:l).e?Q.hJ:Aq.ju,B.an,h,h,h,30),h,h,new C.bWL(i,j),h,h,h,h,h))}a0.push(A.K(a1,B.j,h,B.d,B.e,0,h,h))
a1=e.e
if(a1.length!==0)B.c.v(a0,A.a([B.ag,new A.B(E.bp,A.d("Sinopse",h,h,h,h,h,G.dK,h,h,h),h),A.d(a1,h,h,h,h,h,D.Sb,h,h,h)],r))
a1=e.y
if(a1.length!==0)B.c.v(a0,A.a([B.aG,new A.B(E.bp,A.d("Por que assistir",h,h,h,h,h,G.dK,h,h,h),h),A.d(a1,h,4,B.v,h,h,D.Sb,h,h,h),B.y,A.bB(h,!0,h,A.cx(h,A.q(h,D.dDv,B.h,h,h,new A.u(B.o,h,h,A.p(999),h,h,B.k),h,h,h,h,D.b2p,h,h,h),B.E,!1,D.f0O,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.bWM(i,e),h,h,h,h,h,h,h,h,h,h,!1,B.aF),!1,h,h,h,!1,h,!1,h,h,h,h,h,h,h,h,h,h,h,"Ver tudo sobre por que assistir "+w,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.aa,h)],r))
a1=e.cy
if(a1.length!==0){w=A.a([B.aG,new A.B(E.bp,A.d("O que voc\xea ganha como estudante de Direito",h,h,h,h,h,G.dK,h,h,h),h)],r)
for(v=a1.length,q=0;q<a1.length;a1.length===v||(0,A.J)(a1),++q)w.push(new A.B(E.bp,new A.aV(B.G,B.d,B.e,B.n,h,B.i,h,0,A.a([D.bnR,B.ai,new A.aN(1,B.P,A.d(a1[q],h,h,h,h,h,D.e_9,h,h,h),h)],r),h),h))
B.c.v(a0,w)}a1=e.db
if(a1.length!==0){w=A.d("Temas para estudar depois",h,h,h,h,h,G.dK,h,h,h)
v=A.a([],r)
for(u=a1.length,q=0;q<a1.length;a1.length===u||(0,A.J)(a1),++q){s=new A.ao(999,999)
p=new A.ar(F.en,1,B.A,-1)
v.push(A.q(h,A.d(a1[q],h,h,h,h,h,D.ps,h,h,h),B.h,h,h,new A.u(B.w,h,new A.bi(p,p,p,p),new A.az(s,s,s,s),h,h,B.k),h,h,h,h,I.fM,h,h,h))}B.c.v(a0,A.a([B.Y,new A.B(E.bp,w,h),A.cs(B.aA,v,B.aM,h,8,8)],r))}a1=e.x
if(a1.length!==0)B.c.v(a0,A.a([B.bm,new A.B(E.bp,A.d("Trailer",h,h,h,h,h,G.dK,h,h,h),h),A.cx(h,A.cF(A.p(18),new A.aO(B.x,h,B.a1,B.r,A.a([A.hv("https://img.youtube.com/vi/"+a1+"/hqdefault.jpg",B.x,960,new C.bWN(),B.b0,!1,210,h,h,h,h,B.cc,1/0),A.q(h,D.brm,B.h,h,h,B.fp,h,68,h,h,h,h,h,68)],r),h),B.V,h),B.E,!1,D.f1s,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.bWD(i,e),h,h,h,h,h,h,h,h,h,h,!1,B.aF)],r))
a1=e.fx
w=a1.length===0
if(!w||e.fy.length!==0||e.id>0||e.k2>0||e.go.length!==0||e.dx.length!==0){v=A.d("Ficha da obra",h,h,h,h,h,G.dK,h,h,h)
u=A.a([],r)
if(!w)u.push(i.rR("Dire\xe7\xe3o: "+a1))
a1=e.fy
if(a1.length!==0)u.push(i.rR("Classifica\xe7\xe3o: "+a1))
a1=e.id
if(a1>0)u.push(i.rR(""+a1+" temporadas"))
a1=e.k1
if(a1>0)u.push(i.rR(""+a1+" epis\xf3dios"))
a1=e.k2
if(a1>0)u.push(i.rR("Cr\xedtica: "+B.l.aO(a1,0)))
a1=e.go
if(a1.length!==0)u.push(i.rR("Lan\xe7amento: "+a1))
for(a1=e.dx,w=a1.length,q=0;q<a1.length;a1.length===w||(0,A.J)(a1),++q){s=new A.ao(999,999)
p=new A.ar(F.en,1,B.A,-1)
u.push(A.q(h,A.d(a1[q],h,h,h,h,h,D.ps,h,h,h),B.h,h,h,new A.u(B.w,h,new A.bi(p,p,p,p),new A.az(s,s,s,s),h,h,B.k),h,h,h,h,I.fM,h,h,h))}B.c.v(a0,A.a([B.bm,new A.B(E.bp,v,h),A.cs(B.aA,u,B.aM,h,8,8)],r))}a1=e.fr
if(a1.length!==0){w=A.d("Pr\xeamios e indica\xe7\xf5es",h,h,h,h,h,G.dK,h,h,h)
v=A.a([],r)
for(a1=A.ce(a1,0,A.cS(12,f,x),A.a0(a1).c),u=a1.$ti,a1=new A.b_(a1,a1.gD(0),u.i("b_<as.E>")),u=u.i("as.E");a1.q();){s=a1.d
if(s==null)s=u.a(s)
o=new A.ao(999,999)
p=new A.ar(F.en,1,B.A,-1)
v.push(A.q(h,A.d(s,h,h,h,h,h,D.ps,h,h,h),B.h,h,h,new A.u(B.w,h,new A.bi(p,p,p,p),new A.az(o,o,o,o),h,h,B.k),h,h,h,h,I.fM,h,h,h))}B.c.v(a0,A.a([B.aG,new A.B(E.bp,w,h),A.cs(B.aA,v,B.aM,h,8,8)],r))}a1=e.dy
if(a1.length!==0){w=A.d("Parecidos para continuar",h,h,h,h,h,G.dK,h,h,h)
v=A.a([],r)
for(a1=A.ce(a1,0,A.cS(12,f,x),A.a0(a1).c),u=a1.$ti,a1=new A.b_(a1,a1.gD(0),u.i("b_<as.E>")),u=u.i("as.E");a1.q();){s=a1.d
if(s==null)s=u.a(s)
o=new A.ao(999,999)
p=new A.ar(F.en,1,B.A,-1)
v.push(A.q(h,A.d(s,h,h,h,h,h,D.ps,h,h,h),B.h,h,h,new A.u(B.w,h,new A.bi(p,p,p,p),new A.az(o,o,o,o),h,h,B.k),h,h,h,h,I.fM,h,h,h))}B.c.v(a0,A.a([B.aG,new A.B(E.bp,w,h),A.cs(B.aA,v,B.aM,h,8,8)],r))}a1=e.CW
if(a1.length!==0)B.c.v(a0,A.a([B.aG,new A.B(E.bp,A.d("Elenco",h,h,h,h,h,G.dK,h,h,h),h),new A.ac(h,150,W.hh(!0,180,h,new C.bWE(e),A.ce(a1,0,A.cS(16,f,x),A.a0(a1).c).gD(0),h,h,B.e5,h,B.G,new C.bWF(),!1),h)],r))
a0.push(B.bm)
a0.push(i.bAR(e))
return A.bP(h,B.R,A.bv(!0,h,A.a([new A.aO(B.U,h,B.a1,B.r,t,h),new A.B(new A.O(d,4,d,0),A.w(a0,B.n,h,B.d,B.e,0,B.i),h)],r),h,h,B.u9,h,h,B.C,!1),h,h,h)},
b6N(d){var x=null,w=this.c
w.toString
A.d6(B.H,x,new C.bWp(this,d),x,w,!0,!0,!0,x,x,!1,!1,y.H)},
B3(d){return this.bfZ(d)},
bfZ(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$B3=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:l={}
l.a=null
u=4
j=l
x=7
return A.b(C.L0(d),$async$B3)
case 7:j.a=f
u=2
x=6
break
case 4:u=3
k=t.pop()
r=A.a1(k)
q=A.an(k)
l=s.c
if(l!=null)l.X(y.q).f.ap(D.dKY)
x=1
break
x=6
break
case 3:x=2
break
case 6:o=s.c
if(o==null){x=1
break}x=8
return A.b(A.d6(B.H,null,new C.bWs(l,d),null,o,!0,!0,!0,null,null,!1,!1,y.v),$async$B3)
case 8:if(f!==!0){x=1
break}o=d.c
n=A.W("[^a-z0-9]+",!0,!1,!1,!1)
m="estudos-juridicos-"+A.aa(o.toLowerCase(),n,"-")+".png"
n=$.qS()
l=A.a([Ad.Qp(new Uint8Array(A.jb(l.a)),"image/png",m)],y.r)
x=9
return A.b(n.hk(0,Ai.rG(A.a([m],y.s),l,o,C.dZr(d))),$async$B3)
case 9:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$B3,w)},
Fp(d,e){return this.b6A(d,e)},
b6A(d,e){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q,p,o,n
var $async$Fp=A.h(function(f,g){if(f===1){u.push(g)
x=v}for(;;)switch(x){case 0:p=A.jY(d)
o=!1
x=p!=null?2:3
break
case 2:v=5
x=8
return A.b(A.i0(p,B.dU,null),$async$Fp)
case 8:o=g
v=1
x=7
break
case 5:v=4
n=u.pop()
s=A.a1(n)
r=A.an(n)
x=7
break
case 4:x=1
break
case 7:case 3:if(!o&&t.c!=null)t.c.X(y.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d(e,null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))
return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$Fp,w)},
bhU(d){var x=A.eX(d),w=x==null?null:x.iv()
if(w==null)return""
x=new C.bWv()
return A.n(x.$1(A.ea(w)))+"/"+A.n(x.$1(A.da(w)))+"/"+A.dd(w)},
bAR(d){var x,w,v,u,t,s=this,r=null,q=s.bhU(d.Q),p=A.d("Onde assistir",r,r,r,r,r,G.dK,r,r,r),o=d.cx,n=y.p
p=A.a([new A.B(E.bp,p,r),A.d(o.length===0?"Disponibilidade no Brasil ainda n\xe3o confirmada para esta obra. Toque para procurar nos servi\xe7os legais.":"Dispon\xedvel no Brasil nos servi\xe7os abaixo. Toque em um servi\xe7o para abrir e assistir.",r,r,r,r,r,P.at6,r,r,r)],n)
if(q.length!==0)B.c.v(p,A.a([B.al,A.d("Disponibilidade atualizada em "+q+".",r,r,r,r,r,L.jb,r,r,r)],n))
p.push(B.ag)
x=o.length
if(x===0)p.push(s.avR("Procurar","Buscar disponibilidade legal no Brasil","","Procurar onde assistir",new C.bWw(s,d)))
else for(w=0;w<o.length;o.length===x||(0,A.J)(o),++w){v=o[w]
u=v.ga8H()
t=v.d.length!==0||v.e.length!==0||v.f.length!==0?"Assistir agora":"Abrir servi\xe7o"
B.c.v(p,A.a([s.avR(t,u,v.c,v.a,new C.bWx(s,v,d)),B.Y],n))}p.push(D.e7v)
return A.w(p,B.n,r,B.d,B.e,0,B.i)},
avR(d,e,f,g,h){var x=null,w=A.p(18),v=A.p(18),u=A.p(18),t=A.ab(F.en,1),s=A.p(14),r=f.length===0?D.a2k:A.hv(f,B.x,156,new C.bWr(),B.b0,!1,x,x,x,x,"Logo de "+g,B.cc,x),q=y.p
return A.bB(x,!0,x,A.aR(!1,B.D,!0,w,A.au(!1,v,!0,A.q(x,A.K(A.a([A.q(x,r,B.V,x,x,new A.u(B.f,x,x,s,x,x,B.k),x,52,x,x,x,x,x,52),B.ck,A.Z(A.w(A.a([A.d(g,x,x,x,x,x,R.jJ,x,x,x),B.cd,A.d(e,x,x,x,x,x,D.dS4,x,x,x)],q),B.n,x,B.d,B.e,0,B.i),1),B.ai,A.w(A.a([D.bnJ,B.af,A.d(d,x,x,x,x,x,Am.kr,B.K,x,x)],q),B.j,x,B.d,B.J,0,B.i)],q),B.j,x,B.d,B.e,0,x,x),B.h,x,A2.UP,new A.u(x,x,t,u,x,x,B.k),x,x,x,x,B.ig,x,x,x),x,!0,x,x,x,x,new A.F("filmes-onde-assistir-"+g,y.O),x,x,x,x,x,x,h,x,x,x,x,x,x,x),B.h,B.w,0,x,x,x,x,x,B.O),!1,x,x,x,!1,x,!1,x,x,x,x,x,x,x,x,x,x,x,d+" em "+g+", "+e,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.aa,x)},
rR(d){var x=null,w=A.p(999),v=A.ab(F.en,1)
return A.q(x,A.d(d,x,x,x,x,x,D.ps,x,x,x),B.h,x,x,new A.u(B.w,x,v,w,x,x,B.k),x,x,x,x,I.fM,x,x,x)},
axc(d,e,f){var x=null,w=A.p(16),v=A.ab(F.en,1),u=y.p,t=A.w(A.a([A.d(d,x,x,x,x,x,L.jb,x,x,x),A.d(""+e,x,x,x,x,x,S.rQ,x,x,x)],u),B.n,x,B.d,B.e,0,B.i),s=A.aW(x,x,x,x,D.bos,x,x,new C.bWt(f,e),x,x,x,x,x)
return A.q(x,A.K(A.a([t,A.w(A.a([s,A.aW(x,x,x,x,D.bpR,x,x,e>1?new C.bWu(f,e):x,x,x,x,x,x)],u),B.j,x,B.d,B.e,0,B.i)],u),B.j,x,B.ec,B.e,0,x,x),B.h,x,x,new A.u(B.w,x,v,w,x,x,B.k),x,x,x,x,B.hF,x,x,x)}}
C.a0o.prototype={
A(d){var x=null,w=A.p(24),v=A.n3(new C.cok(),A.cF(A.p(18),A.dBs(new Uint8Array(A.jb(this.d)),B.x,x,x,B.b_,B.cE,x,x,x),B.V,x),B.u2,B.u8,x,new A.b2(0,1,y.t),y.i),u=B.f.j(0.06),t=A.p(14),s=y.p
return A.q(x,A.cj(!0,A.dE(A.w(A.a([D.e3Y,B.af,D.eaS,B.ag,v,B.ag,A.q(x,A.d(C.dZr(this.c),x,x,x,x,x,D.dTb,x,x,x),B.h,x,x,new A.u(u,x,x,t,x,x,B.k),x,x,x,x,B.b5,x,x,x),B.ag,A.K(A.a([A.Z(A.hz(A6.mF,x,new C.col(d),x),1),B.ai,A.Z(A.cr(A3.avA,D.f2m,new C.com(d),A.bW(B.o,x,x,x,x,x,x,x,x,x,x,x,x,x)),1)],s),B.j,x,B.d,B.e,0,x,x)],s),B.aC,x,B.d,B.J,0,B.i),x,B.E,x,x,x,x,!1,B.C),B.W,!1),B.h,x,x,new A.u(B.q_,x,x,w,x,x,B.k),x,x,D.f53,B.b5,Ae.qr,x,x,x)}}
var z=a.updateTypes(["A(fv)","c(uc)","A(xO)","xO()","t(uc,uc)","c(BN)","U<c,@>(BN)","U<c,@>(uc)","A(fv,L<c>)","t(fv,fv)","c(+(c,L<fv>))","A(+(c,L<fv>))","aX<c,oa>(c,@)","U<c,@>(fv)","oa()","aX<c,U<c,@>>(c,oa)","QK(E)","~(oa)","a0o(E)","fv(U<c,@>)"])
C.dmt.prototype={
$1(d){return J.a7(d)},
$S:23}
C.dmu.prototype={
$1(d){return d.length!==0},
$S:1}
C.dnM.prototype={
$2(d,e){var x,w,v,u,t,s=A.ec()
if(y.f.b(d)){x=J.R(d)
w=x.h(d,"nome")
if(w==null)w=x.h(d,"provider_name")
v=C.n6(w==null?x.h(d,"name"):w)
if(v.length===0)return
w=x.h(d,"tipo")
w=D.aj6.h(0,C.n6(w==null?x.h(d,"type"):w).toLowerCase())
if(w==null)w=e
u=x.h(d,"logo_url")
if(u==null)u=x.h(d,"logo_path")
u=B.b.cE(C.dvZ(u==null?x.h(d,"logo"):u,!1),A.W("/t/p/w\\d+/",!0,!1,!1,!1),"/t/p/w185/")
t=x.h(d,"url")
if(t==null)t=x.h(d,"link")
if(t==null)t=x.h(d,"deep_link")
if(t==null)t=x.h(d,"href")
s.sf0(new C.uc(v,w,u,C.aVU(t==null?x.h(d,"web_url"):t),C.aVU(x.h(d,"android_url")),C.aVU(x.h(d,"ios_url"))))}else{v=C.n6(d)
if(v.length===0)return
s.sf0(new C.uc(v,e,"","","",""))}if(this.a.E(0,s.bl().a.toLowerCase()+"|"+s.bl().b))this.b.push(s.bl())},
$S:264}
C.dnO.prototype={
$1(d){var x,w,v,u,t,s=y.j
if(s.b(d))for(s=J.aj(d),x=this.a;s.q();)x.$2(s.gC(s),"assinatura")
else if(y.f.b(d))for(x=J.dj(d),x=x.gR(x),w=this.a;x.q();){v=x.gC(x)
u=v.a
u=u==null?null:B.b.u(J.a7(u))
if(u==null)u=""
t=D.aj6.h(0,u.toLowerCase())
if(t==null||!s.b(v.b))continue
for(v=J.aj(s.a(v.b));v.q();)w.$2(v.gC(v),t)}},
$S:18}
C.dnN.prototype={
$2(d,e){var x,w,v=D.ajk.h(0,d.b)
if(v==null)v=9
x=D.ajk.h(0,e.b)
w=B.m.ag(v,x==null?9:x)
return w!==0?w:B.b.ag(d.a,e.a)},
$S:z+4}
C.bnn.prototype={
$1(d){var x=d.b,w=d.a
return x.length===0?w:w+" \xb7 "+x},
$S:z+5}
C.bno.prototype={
$1(d){return d.aC()},
$S:z+6}
C.bnp.prototype={
$1(d){return d.aC()},
$S:z+7}
C.bhF.prototype={
$1(d){return d.b===this.a.h(0,"s")},
$S:z+2}
C.bhG.prototype={
$0(){return D.vW},
$S:z+3}
C.dyn.prototype={
$1(d){return d.a},
$S:z+1}
C.dlY.prototype={
$2(d,e){var x
this.a.V(0,this.b.bl())
x=this.c
if((x.a.a&30)===0)x.cH(0,d.gkG(d))},
$S:170}
C.dlZ.prototype={
$2(d,e){var x
this.a.V(0,this.b.bl())
x=this.c
if((x.a.a&30)===0)x.cH(0,null)},
$S:79}
C.dm_.prototype={
$0(){return null},
$S:11}
C.dth.prototype={
$1(d){return d.a},
$S:z+1}
C.dxE.prototype={
$2(d,e){return B.c.aT(e,B.b.ge7((B.c.a3(d.ay," ")+" "+B.c.a3(d.ax," ")).toLowerCase()))},
$S:z+8}
C.dxt.prototype={
$1(d){return d.as>0},
$S:z+0}
C.dxu.prototype={
$2(d,e){var x=B.l.ag(e.as,d.as)
return x!==0?x:B.b.ag(e.f,d.f)},
$S:z+9}
C.dxv.prototype={
$1(d){return this.a.$2(d,A.a(["penal","crime","criminal","prisional","seguran\xe7a p\xfablica","seguranca publica"],y.s))},
$S:z+0}
C.dxw.prototype={
$1(d){return this.a.$2(d,A.a(["j\xfari","juri","tribunal","processo","militar"],y.s))},
$S:z+0}
C.dxx.prototype={
$1(d){return this.a.$2(d,A.a(["advocacia","advogado"],y.s))},
$S:z+0}
C.dxy.prototype={
$1(d){return this.a.$2(d,A.a(["direitos humanos","ambiental","consumidor"],y.s))},
$S:z+0}
C.dxz.prototype={
$1(d){return d.b==="tv"},
$S:z+0}
C.dxA.prototype={
$1(d){return B.c.k(d.ay,"Document\xe1rio")},
$S:z+0}
C.dxB.prototype={
$1(d){return d.a.toLowerCase()},
$S:z+10}
C.dxC.prototype={
$1(d){return B.c.k(d.ay,this.a)},
$S:z+0}
C.dxD.prototype={
$1(d){return J.ct(d.b)},
$S:z+11}
C.cPF.prototype={
$1(d){var x=this.a
if(x.c!=null)x.HC()},
$S:5}
C.cPv.prototype={
$1(d){++this.a.a},
$S:25}
C.cPw.prototype={
$1(d){},
$S:19}
C.cPe.prototype={
$2(d,e){return new A.aX(d,C.eaT(J.cY(y.f.a(e),y.N,y.z)),y.I)},
$S:z+12}
C.cPf.prototype={
$1(d){return d.c.length!==0},
$S:z+0}
C.cPg.prototype={
$0(){},
$S:0}
C.cPh.prototype={
$1(d){return d.c.length!==0},
$S:z+0}
C.cPi.prototype={
$1(d){return d.aC()},
$S:z+13}
C.cPj.prototype={
$0(){this.a.d=C.dXW(this.b)},
$S:0}
C.cPk.prototype={
$0(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h="obra_id",g=null,f=i.b,e=y.N,d=A.cz(f.f,e)
for(r=J.aj(i.c),q=y.f;r.q();){x=r.gC(r)
J.bc(d,A.n(J.x(q.a(x),h)))}f.f=d
for(d=J.aj(i.a.a),r=y.z;d.q();){w=d.gC(d)
v=J.cY(q.a(w),e,r)
p=J.x(v,h)
o=p==null?g:B.b.u(J.a7(p))
u=o==null?"":o
if(J.at(u)===0)continue
p=f.e
n=B.c.f1(D.a8_,new C.cPb(v),new C.cPc())
m=A.cc(J.x(v,"progresso"))
if(m==null)m=g
if(m==null)m=0
l=A.cc(J.x(v,"temporada"))
l=l==null?g:B.l.a9(l)
if(l==null)l=1
k=A.cc(J.x(v,"episodio"))
k=k==null?g:B.l.a9(k)
if(k==null)k=1
j=A.cc(J.x(v,"minha_nota"))
j=j==null?g:B.l.a9(j)
if(j==null)j=0
p.m(0,u,new C.oa(n,m,l,k,j))}for(d=J.aj(i.d);d.q();){t=d.gC(d)
s=A.n(J.x(q.a(t),h))
f.e.bm(0,s,new C.cPd())}},
$S:0}
C.cPb.prototype={
$1(d){return d.b===C.n6(this.a.h(0,"status"))},
$S:z+2}
C.cPc.prototype={
$0(){return D.vW},
$S:z+3}
C.cPd.prototype={
$0(){return D.cYq},
$S:z+14}
C.cPx.prototype={
$2(d,e){return new A.aX(d,e.aC(),y.Y)},
$S:z+15}
C.cPs.prototype={
$0(){var x=this.a,w=A.ca(x.e,y.N,y.G)
w.m(0,this.b.a,this.c)
return x.e=w},
$S:0}
C.cPn.prototype={
$0(){var x,w=this.a,v=A.cz(w.f,y.N)
w.f=v
x=this.b.a
v=v.k(0,x)
w=w.f
if(v)w.H(0,x)
else w.E(0,x)},
$S:0}
C.cPt.prototype={
$1(d){var x,w="Document\xe1rio",v=this.a,u=v.a0a(d)
switch(v.gaaN()){case"quero":x=u.a===D.zH
break
case"assistindo":x=u.a===D.rB
break
case"visto":x=u.a===D.zI
break
case"favoritos":x=v.f.k(0,d.a)
break
default:x=!0
break}if(!x)return!1
if(v.y==="filmes")x=d.b==="tv"||B.c.k(d.ay,w)
else x=!1
if(x)return!1
x=v.y
if(x==="series"&&d.b!=="tv")return!1
if(x==="docs"&&!B.c.k(d.ay,w))return!1
v=v.z
if(v!=null&&!B.c.k(d.ay,v))return!1
v=this.b
if(v.length===0)return!0
return B.b.k((d.c+" "+d.d+" "+B.c.a3(d.ay," ")+" "+B.c.a3(d.ch," ")).toLowerCase(),v)},
$S:z+0}
C.cPa.prototype={
$1(d){var x=this.a
if(x.c!=null)x.az0(this.b)},
$S:5}
C.cP9.prototype={
$1(d){var x=this.b,w=this.a
return new C.QK(x,w.a0a(x),w.f.k(0,x.a),new C.cP7(w,x),new C.cP8(w,x),null)},
$S:z+16}
C.cP7.prototype={
$1(d){return this.a.B9(this.b,d)},
$S:z+17}
C.cP8.prototype={
$0(){return this.a.GF(this.b)},
$S:0}
C.cPC.prototype={
$1(d){return this.a.a0a(d).a===D.rB},
$S:z+0}
C.cPD.prototype={
$0(){var x=this.a
return x.l(new C.cPB(x,this.b))},
$S:0}
C.cPB.prototype={
$0(){return this.a.y=this.b.a},
$S:0}
C.cPE.prototype={
$0(){var x=this.a
return x.l(new C.cPA(x,this.b))},
$S:0}
C.cPA.prototype={
$0(){var x=this.a,w=this.b
return x.z=x.z===w?null:w},
$S:0}
C.cPz.prototype={
$2(d,e){return B.S},
$S:12}
C.cPy.prototype={
$2(d,e){return this.a.bdA(J.x(this.b,e))},
$S:24}
C.cPu.prototype={
$3(d,e,f){return D.aVG},
$S:62}
C.cPq.prototype={
$1(d){var x=this.a
return x.l(new C.cPp(x,d))},
$S:2}
C.cPp.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.cPm.prototype={
$0(){var x=this.a
return x.l(new C.cPl(x,this.b))},
$S:0}
C.cPl.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.cPo.prototype={
$0(){return A.hi(this.a)},
$S:0}
C.cPr.prototype={
$0(){return this.a.az0(this.b)},
$S:0}
C.dnm.prototype={
$4(d,e,f,g){if(g)return e
return A.wx(e,B.dF,B.xI,f==null?0:1)},
$C:"$4",
$R:4,
$S:1417}
C.dnl.prototype={
$3(d,e,f){return B.jF},
$S:69}
C.bWq.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.bWA.prototype={
$3(d,e,f){return C.dnk(this.a,0)},
$S:120}
C.bWB.prototype={
$0(){return A.hi(this.a)},
$S:0}
C.bWC.prototype={
$0(){return this.a.B3(this.b)},
$S:0}
C.bWG.prototype={
$0(){var x=this.a
x.l(new C.bWz(x))
x.a.c0Q()},
$S:0}
C.bWz.prototype={
$0(){var x=this.a
return x.e=!x.gadA()},
$S:0}
C.bWH.prototype={
$0(){var x=this.a,w=x.gnZ(),v=this.b,u=x.gnZ().a===v?D.vW:v
return x.OK(w.bTJ(v===D.zI?1:x.gnZ().b,u))},
$S:0}
C.bWI.prototype={
$1(d){var x=this.a
return x.OK(x.gnZ().bTe(d))},
$S:28}
C.bWJ.prototype={
$1(d){var x=this.a
return x.OK(x.gnZ().bSm(d))},
$S:28}
C.bWK.prototype={
$1(d){var x=this.a
return x.OK(x.gnZ().bT7(d))},
$S:54}
C.bWL.prototype={
$0(){var x=this.a,w=x.gnZ(),v=this.b
return x.OK(w.bT_(x.gnZ().e===v?0:v))},
$S:0}
C.bWM.prototype={
$0(){return this.a.b6N(this.b)},
$S:0}
C.bWD.prototype={
$0(){return this.a.Fp("https://www.youtube.com/watch?v="+this.b.x,"N\xe3o foi poss\xedvel abrir o trailer agora.")},
$S:0}
C.bWN.prototype={
$3(d,e,f){var x=null
return A.q(x,x,B.h,B.w,x,x,x,210,x,x,x,x,x,x)},
$S:42}
C.bWF.prototype={
$2(d,e){return B.ck},
$S:12}
C.bWE.prototype={
$2(d,e){var x=null,w=this.a.CW[e],v=w.a,u=A.ab(F.en,1),t=w.c
t=t.length===0?D.a28:A.hv(t,B.x,216,new C.bWy(),B.b0,!1,x,x,x,x,"Foto de "+v,B.cc,x)
u=A.a([A.q(x,t,B.V,x,x,new A.u(B.w,x,u,x,x,x,B.ad),x,72,x,x,x,x,x,72),B.N,A.d(v,x,2,B.v,x,x,An.St,B.K,x,x)],y.p)
t=w.b
if(t.length!==0)u.push(A.d(t,x,2,B.v,x,x,D.dRd,B.K,x,x))
return new A.ac(92,x,A.w(u,B.j,x,B.d,B.e,0,B.i),new A.F("filmes-ator-"+v,y.O))},
$S:12}
C.bWy.prototype={
$3(d,e,f){return D.a28},
$S:102}
C.bWp.prototype={
$1(d){return A.Ce(new C.bWo(this.a,this.b,d),!1,0.82,null,0.96,0.45)},
$S:101}
C.bWo.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q="Document\xe1rio",p=A.aZ(A.q(r,r,B.h,r,r,new A.u(F.en,r,r,A.p(999),r,r,B.k),r,5,r,r,r,r,r,46),r,r,r),o=this.b,n=C.dnk(o,12),m=o.c,l=A.d(m,r,r,r,r,r,D.dYh,r,r,r)
if(B.c.k(o.ay,q))x=q
else x=o.b==="tv"?"S\xe9rie":"Filme"
x=A.a([x],y.s)
w=o.f
if(w.length!==0)x.push(w)
if(o.glM().length!==0)x.push(o.glM())
w=o.as
if(w>0)x.push("Nota "+B.l.aO(w,1))
w=y.p
x=A.a([p,A4.bH,A.K(A.a([new A.ac(64,96,n,r),B.ck,A.Z(A.w(A.a([l,B.al,A.d(B.c.a3(x," \xb7 "),r,r,r,r,r,L.hY,r,r,r)],w),B.n,r,B.d,B.e,0,B.i),1),A.aW(r,r,r,r,Ab.eM,r,D.f5T,new C.bWl(this.c),r,r,r,r,r)],w),B.n,r,B.d,B.e,0,r,r),K.cT,new A.B(E.bp,A.d("Por que um estudante de Direito deveria ver",r,r,r,r,r,G.dK,r,r,r),r),A.d(o.y,r,r,r,r,r,D.e0Y,r,r,r)],w)
p=o.cy
if(p.length!==0){n=A.a([K.cT,new A.B(E.bp,A.d("O que voc\xea ganha assistindo",r,r,r,r,r,G.dK,r,r,r),r)],w)
for(l=p.length,v=0;v<p.length;p.length===l||(0,A.J)(p),++v)n.push(new A.B(B.cI,new A.aV(B.G,B.d,B.e,B.n,r,B.i,r,0,A.a([D.bpx,B.ai,new A.aN(1,B.P,A.d(p[v],r,r,r,r,r,D.dX0,r,r,r),r)],w),r),r))
B.c.v(x,n)}p=o.db
if(p.length!==0){n=A.d("Temas para estudar depois",r,r,r,r,r,G.dK,r,r,r)
l=A.a([],w)
for(u=p.length,v=0;v<p.length;p.length===u||(0,A.J)(p),++v){t=new A.ao(999,999)
s=new A.ar(F.en,1,B.A,-1)
l.push(A.q(r,A.d(p[v],r,r,r,r,r,D.ps,r,r,r),B.h,r,r,new A.u(B.w,r,new A.bi(s,s,s,s),new A.az(t,t,t,t),r,r,B.k),r,r,r,r,I.fM,r,r,r))}B.c.v(x,A.a([B.y,new A.B(E.bp,n,r),A.cs(B.aA,l,B.aM,r,8,8),B.Y,D.eig],w))}p=o.e
if(p.length!==0)B.c.v(x,A.a([K.cT,new A.B(E.bp,A.d("Sinopse",r,r,r,r,r,G.dK,r,r,r),r),A.d(p,r,r,r,r,r,D.dW7,r,r,r)],w))
x.push(K.cT)
x.push(new A.B(E.bp,A.d("Onde assistir",r,r,r,r,r,G.dK,r,r,r),r))
p=o.cx
x.push(A.d(p.length===0?"Disponibilidade no Brasil ainda n\xe3o confirmada para esta obra.":new A.a8(p,new C.bWm(),A.a0(p).i("a8<1,c>")).a3(0," \xb7 "),r,r,r,r,r,D.Sb,r,r,r))
x.push(K.cT)
p=A.p(18)
x.push(A.q(r,D.e6R,B.h,r,r,new A.u(B.w,r,A.ab(F.en,1),p,r,r,B.k),r,r,r,r,B.ae,r,r,r))
x.push(B.aG)
x.push(A.bB(r,!0,r,A.cx(r,A.q(r,D.dDD,B.h,r,r,new A.u(B.o,r,r,A.p(999),r,r,B.k),r,r,r,r,B.ie,r,r,r),B.E,!1,D.f_L,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.bWn(this.a,o),r,r,r,r,r,r,r,r,r,r,!1,B.aF),!1,r,r,r,!1,r,!1,r,r,r,r,r,r,r,r,r,r,r,"Compartilhar "+m,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.aa,r))
return A.q(r,A.bv(!0,r,x,e,r,D.b3e,r,r,B.C,!1),B.h,r,r,D.aIr,r,r,D.f4g,r,r,r,r,r)},
$S:325}
C.bWl.prototype={
$0(){return A.ai(this.a,!1).c5()},
$S:0}
C.bWm.prototype={
$1(d){return d.a+" ("+d.ga8H().toLowerCase()+")"},
$S:z+1}
C.bWn.prototype={
$0(){return this.a.B3(this.b)},
$S:0}
C.bWs.prototype={
$1(d){return new C.a0o(this.b,this.a.a,null)},
$S:z+18}
C.bWv.prototype={
$1(d){return B.b.aR(B.m.n(d),2,"0")},
$S:31}
C.bWw.prototype={
$0(){var x=this.b,w=x.z
x=w.length!==0?w:"https://br.justwatch.com/br/busca?q="+A.hO(1,B.b.u(x.c),B.aR,!0)
return this.a.Fp(x,"N\xe3o foi poss\xedvel abrir a busca de onde assistir agora.")},
$S:0}
C.bWx.prototype={
$0(){var x=this.b,w=this.c
return this.a.Fp(x.c_7(w.c,w.z),"N\xe3o foi poss\xedvel abrir "+x.a+" agora.")},
$S:0}
C.bWr.prototype={
$3(d,e,f){return D.a2k},
$S:102}
C.bWt.prototype={
$0(){return this.a.$1(this.b+1)},
$S:0}
C.bWu.prototype={
$0(){return this.a.$1(this.b-1)},
$S:0}
C.cok.prototype={
$3(d,e,f){var x=null,w=B.l.Z(e,0,1)
return A.fp(A.hN(A.hM(B.x,f,x,0.92+0.08*e,x,x),new A.v(0,36*(1-e))),x,w)},
$S:99}
C.col.prototype={
$0(){A.ai(this.a,!1).aG(!1)
return null},
$S:0}
C.com.prototype={
$0(){A.ai(this.a,!1).aG(!0)
return null},
$S:0};(function installTearOffs(){var x=a._static_1
x(C,"dX6","ebZ",19)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bV,[C.dmt,C.dmu,C.dnO,C.bnn,C.bno,C.bnp,C.bhF,C.dyn,C.dth,C.dxt,C.dxv,C.dxw,C.dxx,C.dxy,C.dxz,C.dxA,C.dxB,C.dxC,C.dxD,C.cPF,C.cPv,C.cPw,C.cPf,C.cPh,C.cPi,C.cPb,C.cPt,C.cPa,C.cP9,C.cP7,C.cPC,C.cPu,C.cPq,C.dnm,C.dnl,C.bWA,C.bWI,C.bWJ,C.bWK,C.bWN,C.bWy,C.bWp,C.bWm,C.bWs,C.bWv,C.bWr,C.cok])
x(A.P,[C.uc,C.BN,C.fv,C.oa])
x(A.cG,[C.dnM,C.dnN,C.dlY,C.dlZ,C.dxE,C.dxu,C.cPe,C.cPx,C.cPz,C.cPy,C.bWF,C.bWE,C.bWo])
w(C.xO,A.eQ)
x(A.cg,[C.bhG,C.dm_,C.cPg,C.cPj,C.cPk,C.cPc,C.cPd,C.cPs,C.cPn,C.cP8,C.cPD,C.cPB,C.cPE,C.cPA,C.cPp,C.cPm,C.cPl,C.cPo,C.cPr,C.bWq,C.bWB,C.bWC,C.bWG,C.bWz,C.bWH,C.bWL,C.bWM,C.bWD,C.bWl,C.bWn,C.bWw,C.bWx,C.bWt,C.bWu,C.col,C.com])
x(A.X,[C.IW,C.QK])
x(A.a6,[C.aRo,C.aGD])
x(A.a2,[C.aF9,C.a0o])})()
A.bH(b.typeUniverse,JSON.parse('{"QK":{"X":[],"m":[]},"a0o":{"a2":[],"m":[]},"IW":{"X":[],"m":[]},"aRo":{"a6":["IW"]},"aF9":{"a2":[],"m":[]},"aGD":{"a6":["QK"]}}'))
var y=(function rtii(){var x=A.H
return{w:x("a_<c,c>"),V:x("r<BN>"),W:x("r<C>"),T:x("r<a9<bL>>"),Z:x("r<fv>"),X:x("r<+(c,L<fv>)>"),y:x("r<uc>"),s:x("r<c>"),p:x("r<m>"),r:x("r<po>"),j:x("L<@>"),L:x("L<t>"),I:x("aX<c,oa>"),Y:x("aX<c,U<c,@>>"),P:x("U<c,@>"),f:x("U<@,@>"),E:x("a8<+(c,L<fv>),c>"),G:x("oa"),l:x("d7"),b:x("bL"),K:x("P"),d:x("fv"),N:x("c"),m:x("kY<c>"),t:x("b2<S>"),O:x("F<c>"),_:x("Y<+(c,L<fv>)>"),a:x("bA<p_?>"),J:x("aS<p_?>"),q:x("f5"),v:x("A"),i:x("S"),z:x("@"),S:x("t"),n:x("p_?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.az4=new A.fw(0,-0.25)
D.U7=new A.fw(0.55,-0.25)
D.aIr=new A.u(B.w,null,null,B.jf,null,null,B.k)
D.aPX=new A.C(1,0.10980392156862745,0.07058823529411765,0.023529411764705882,B.p)
D.aPZ=new A.C(1,0.0392156862745098,0.06274509803921569,0.1411764705882353,B.p)
D.aQ1=new A.C(1,0.12156862745098039,0.0392156862745098,0.054901960784313725,B.p)
D.aRe=new A.C(1,0.023529411764705882,0.09411764705882353,0.08627450980392157,B.p)
D.aRr=new A.C(1,1,0.4196078431372549,0.5411764705882353,B.p)
D.aUB=new A.C(1,0.44313725490196076,0.24705882352941178,0.07058823529411765,B.p)
D.aRw=new A.C(1,0.16470588235294117,0.023529411764705882,0.050980392156862744,B.p)
D.aVG=new A.h3(D.aRw,!0,null,null)
D.bpF=new A.a3(B.Dc,40,B.c9,null,null,null)
D.e5p=new A.D("Nada aqui ainda. Descubra uma obra e marque Quero ver, Assistindo ou J\xe1 vi.",null,Ap.He,B.K,null,null,null,null,null,null,null)
D.cvH=x([D.bpF,B.Y,D.e5p],y.p)
D.aVP=new A.e8(B.C,B.d,B.e,B.j,null,B.i,null,0,D.cvH,null)
D.b0s=new A.O(0,0,22,0)
D.b2p=new A.O(18,13,18,13)
D.b3e=new A.O(22,12,22,40)
D.b46=new A.O(7,4,7,4)
D.b4g=new A.O(8,5,8,5)
D.ec4=new A.D("Filmes, em segundos",null,N.Hh,null,null,null,B.v,null,2,null,null)
D.egc=new A.D("Busque por t\xedtulo, s\xe9rie ou tema jur\xeddico",null,N.Ho,null,null,null,B.v,null,2,null,null)
D.cel=x([D.ec4,B.aK,D.egc],y.p)
D.aVT=new A.e8(B.C,B.d,B.e,B.n,null,B.i,null,0,D.cel,null)
D.b5r=new A.aN(1,B.P,D.aVT,null)
D.bnJ=new A.a3(A1.hj,20,B.f,null,null,null)
D.bnR=new A.a3(B.e0,20,B.o,null,null,null)
D.bod=new A.a3(Q.hJ,13,B.an,null,null,null)
D.bos=new A.a3(Af.nh,null,B.f,null,null,null)
D.bpx=new A.a3(B.e0,21,B.o,null,null,null)
D.bpR=new A.a3(Aj.MK,null,B.f,null,null,null)
D.a28=new A.a3(B.iP,34,B.c9,null,null,null)
D.brm=new A.a3(B.dT,38,B.f,null,null,null)
D.blL=new A.ag(61807,"MaterialIcons",!1)
D.a2k=new A.a3(D.blL,28,B.o,null,null,null)
D.bsj=new A.a3(B.c7,22,M.BJ,null,null,null)
D.bv2=new A.a3(X.m7,null,B.f,null,null,null)
D.c3n=x(["Android","Apple","Web"],y.s)
D.vW=new C.xO(0,"nenhum")
D.zH=new C.xO(1,"quero")
D.rB=new C.xO(2,"assistindo")
D.zI=new C.xO(3,"visto")
D.a8_=x([D.vW,D.zH,D.rB,D.zI],A.H("r<xO>"))
D.a6Y=x(["Tribunal do J\xfari"],y.s)
D.fO=x([],y.V)
D.h3=x([],y.y)
D.d5E=new C.fv("reserva-12-homens","movie","12 Homens e uma Senten\xe7a","","","1957","https://image.tmdb.org/t/p/w500/hKEWugvbTwi1Dt6NFbXi2ZZI2uK.jpg","https://image.tmdb.org/t/p/w780/hKEWugvbTwi1Dt6NFbXi2ZZI2uK.jpg","","D\xfavida razo\xe1vel e argumenta\xe7\xe3o no j\xfari.","","",8.5,0,B.u,D.a6Y,B.u,D.fO,D.h3,B.u,B.u,B.u,B.u,B.u,"","","",0,0,0)
D.c0J=x(["Direito Militar"],y.s)
D.d5K=new C.fv("reserva-questao-honra","movie","Quest\xe3o de Honra","","","1992","https://image.tmdb.org/t/p/w500/rLOk4z9zL1tTukIYV56P94aZXKk.jpg","https://image.tmdb.org/t/p/w780/rLOk4z9zL1tTukIYV56P94aZXKk.jpg","","Interrogat\xf3rio, hierarquia e prova.","","",7.7,0,B.u,D.c0J,B.u,D.fO,D.h3,B.u,B.u,B.u,B.u,B.u,"","","",0,0,0)
D.cjA=x(["Direito Ambiental"],y.s)
D.d5N=new C.fv("reserva-erin","movie","Erin Brockovich","","","2000","https://image.tmdb.org/t/p/w500/eMs20iUQyZVs05Ck7Q0LNnRsstr.jpg","https://image.tmdb.org/t/p/w780/eMs20iUQyZVs05Ck7Q0LNnRsstr.jpg","","Investiga\xe7\xe3o e a\xe7\xe3o coletiva.","","",7.5,0,B.u,D.cjA,B.u,D.fO,D.h3,B.u,B.u,B.u,B.u,B.u,"","","",0,0,0)
D.OS=x(["Direitos Humanos"],y.s)
D.d5F=new C.fv("reserva-nuremberg","movie","Julgamento em Nuremberg","","","1961","https://image.tmdb.org/t/p/w500/b6vYatvui1EXeFYfpDX4rcbueuP.jpg","https://image.tmdb.org/t/p/w780/b6vYatvui1EXeFYfpDX4rcbueuP.jpg","","Responsabilidade de ju\xedzes e Estado.","","",8.2,0,B.u,D.OS,B.u,D.fO,D.h3,B.u,B.u,B.u,B.u,B.u,"","","",0,0,0)
D.NJ=x(["Advocacia"],y.s)
D.d5z=new C.fv("reserva-saul","tv","Better Call Saul","","","2015","https://image.tmdb.org/t/p/w500/fC2HDm5t0kHl7mTm7jxMR31b7by.jpg","https://image.tmdb.org/t/p/w780/fC2HDm5t0kHl7mTm7jxMR31b7by.jpg","","\xc9tica, capta\xe7\xe3o e queda de um advogado.","","",8.7,0,B.u,D.NJ,B.u,D.fO,D.h3,B.u,B.u,B.u,B.u,B.u,"","","",0,0,0)
D.d5A=new C.fv("reserva-suits","tv","Suits","","","2011","https://image.tmdb.org/t/p/w500/rV15ooTsZrGyfHCwY1VmU4wRNrL.jpg","https://image.tmdb.org/t/p/w780/rV15ooTsZrGyfHCwY1VmU4wRNrL.jpg","","Negocia\xe7\xe3o e estrat\xe9gia em escrit\xf3rio.","","",8.2,0,B.u,D.NJ,B.u,D.fO,D.h3,B.u,B.u,B.u,B.u,B.u,"","","",0,0,0)
D.c18=x(["Crime Organizado"],y.s)
D.d5H=new C.fv("reserva-poderoso","movie","O Poderoso Chef\xe3o","","","1972","https://image.tmdb.org/t/p/w500/7AVzq5kRt6reBH4fJMi2tLivx9H.jpg","https://image.tmdb.org/t/p/w780/7AVzq5kRt6reBH4fJMi2tLivx9H.jpg","","Poder, fam\xedlia e Estado paralelo.","","",8.7,0,B.u,D.c18,B.u,D.fO,D.h3,B.u,B.u,B.u,B.u,B.u,"","","",0,0,0)
D.d5O=new C.fv("reserva-advogado-diabo","movie","O Advogado do Diabo","","","1997","https://image.tmdb.org/t/p/w500/g3qav44s4d26hGWYkaGUt6rGAtm.jpg","https://image.tmdb.org/t/p/w780/g3qav44s4d26hGWYkaGUt6rGAtm.jpg","","Ambi\xe7\xe3o e \xe9tica profissional.","","",7.5,0,B.u,D.NJ,B.u,D.fO,D.h3,B.u,B.u,B.u,B.u,B.u,"","","",0,0,0)
D.d5M=new C.fv("reserva-filadelfia","movie","Filad\xe9lfia","","","1993","https://image.tmdb.org/t/p/w500/jhWEZEcR639aNiNdGvIhjc8JLHP.jpg","https://image.tmdb.org/t/p/w780/jhWEZEcR639aNiNdGvIhjc8JLHP.jpg","","Discrimina\xe7\xe3o e acesso \xe0 Justi\xe7a.","","",7.9,0,B.u,D.OS,B.u,D.fO,D.h3,B.u,B.u,B.u,B.u,B.u,"","","",0,0,0)
D.d5J=new C.fv("reserva-matar-passaro","movie","O Sol \xe9 para Todos","","","1962","https://image.tmdb.org/t/p/w500/o5icF9TCe8Ld5bWy19rPwsNyLLv.jpg","https://image.tmdb.org/t/p/w780/o5icF9TCe8Ld5bWy19rPwsNyLLv.jpg","","Defesa, preconceito e devido processo.","","",8.3,0,B.u,D.a6Y,B.u,D.fO,D.h3,B.u,B.u,B.u,B.u,B.u,"","","",0,0,0)
D.d5B=new C.fv("reserva-how-get-away","tv","How to Get Away with Murder","","","2014","https://image.tmdb.org/t/p/w500/llEtOsaRoVoNN0dtsYenAvelNxX.jpg","https://image.tmdb.org/t/p/w780/llEtOsaRoVoNN0dtsYenAvelNxX.jpg","","Prova, defesa criminal e reviravoltas.","","",7.7,0,B.u,O.Ek,B.u,D.fO,D.h3,B.u,B.u,B.u,B.u,B.u,"","","",0,0,0)
D.d5D=new C.fv("reserva-law-order","tv","Law & Order","","","1990","https://image.tmdb.org/t/p/w500/jfzUd2PFv66J7cMnTMdUVu7dacE.jpg","https://image.tmdb.org/t/p/w780/jfzUd2PFv66J7cMnTMdUVu7dacE.jpg","","Investiga\xe7\xe3o e acusa\xe7\xe3o epis\xf3dio a epis\xf3dio.","","",7.8,0,B.u,O.Ek,B.u,D.fO,D.h3,B.u,B.u,B.u,B.u,B.u,"","","",0,0,0)
D.c8V=x(["Responsabilidade Civil"],y.s)
D.d5G=new C.fv("reserva-veredito","movie","O Veredito","","","1982","https://image.tmdb.org/t/p/w500/m3DdNJZfBcsTiFe0SwsLChWavrG.jpg","https://image.tmdb.org/t/p/w780/m3DdNJZfBcsTiFe0SwsLChWavrG.jpg","","Erro m\xe9dico e reconstru\xe7\xe3o de um advogado.","","",7.7,0,B.u,D.c8V,B.u,D.fO,D.h3,B.u,B.u,B.u,B.u,B.u,"","","",0,0,0)
D.ciq=x(["Direito Empresarial"],y.s)
D.d5L=new C.fv("reserva-rede-social","movie","A Rede Social","","","2010","https://image.tmdb.org/t/p/w500/ArX2aYf4qlZJRw9ML2HqVOobkDS.jpg","https://image.tmdb.org/t/p/w780/ArX2aYf4qlZJRw9ML2HqVOobkDS.jpg","","Sociedade, contratos e propriedade intelectual.","","",7.4,0,B.u,D.ciq,B.u,D.fO,D.h3,B.u,B.u,B.u,B.u,B.u,"","","",0,0,0)
D.c1d=x(["Direito Financeiro"],y.s)
D.d5C=new C.fv("reserva-grande-aposta","movie","A Grande Aposta","","","2015","https://image.tmdb.org/t/p/w500/isuQWbJPbjybBEWdcCaBUPmU0XO.jpg","https://image.tmdb.org/t/p/w780/isuQWbJPbjybBEWdcCaBUPmU0XO.jpg","","Mercado, regula\xe7\xe3o e crise de 2008.","","",7.4,0,B.u,D.c1d,B.u,D.fO,D.h3,B.u,B.u,B.u,B.u,B.u,"","","",0,0,0)
D.cjf=x(["Sistema Prisional"],y.s)
D.d5I=new C.fv("reserva-carandiru","movie","Carandiru","","","2003","https://image.tmdb.org/t/p/w500/bkq8RsbCb7ugW0ZmsD8SYEvQWSp.jpg","https://image.tmdb.org/t/p/w780/bkq8RsbCb7ugW0ZmsD8SYEvQWSp.jpg","","Pris\xe3o brasileira e direitos do preso.","","",7.6,0,B.u,D.cjf,B.u,D.fO,D.h3,B.u,B.u,B.u,B.u,B.u,"","","",0,0,0)
D.cfY=x(["Seguran\xe7a P\xfablica"],y.s)
D.d5y=new C.fv("reserva-tropa","movie","Tropa de Elite","","","2007","https://image.tmdb.org/t/p/w500/9why6lawCQ61LBH4mf6Qob7ifc5.jpg","https://image.tmdb.org/t/p/w780/9why6lawCQ61LBH4mf6Qob7ifc5.jpg","","Pol\xedcia, corrup\xe7\xe3o e Estado.","","",8,0,B.u,D.cfY,B.u,D.fO,D.h3,B.u,B.u,B.u,B.u,B.u,"","","",0,0,0)
D.d5x=new C.fv("reserva-central","movie","Central do Brasil","","","1998","https://image.tmdb.org/t/p/w500/mxPuOyRJQbfopmXxHrY8d5lrMlK.jpg","https://image.tmdb.org/t/p/w780/mxPuOyRJQbfopmXxHrY8d5lrMlK.jpg","","Brasil profundo, cartas e dignidade.","","",8.2,0,B.u,D.OS,B.u,D.fO,D.h3,B.u,B.u,B.u,B.u,B.u,"","","",0,0,0)
D.O4=x([D.d5E,D.d5K,D.d5N,D.d5F,D.d5z,D.d5A,D.d5H,D.d5O,D.d5M,D.d5J,D.d5B,D.d5D,D.d5G,D.d5L,D.d5C,D.d5I,D.d5y,D.d5x],y.Z)
D.dtO=new A.V("filmes","Filmes")
D.drI=new A.V("series","S\xe9ries")
D.dva=new A.V("docs","Document\xe1rios")
D.clG=x([Al.vJ,D.dtO,D.drI,D.dva],A.H("r<+(c,c)>"))
D.aRq=new A.C(0.5490196078431373,0.9019607843137255,0.09803921568627451,0.25882352941176473,B.p)
D.dH_=new A.el(D.aRq,B.M,14)
D.cNM=x([D.dH_],A.H("r<el>"))
D.d4B={flatrate:0,assinatura:1,streaming:2,incluido:3,free:4,gratis:5,ads:6,anuncios:7,rent:8,aluguel:9,buy:10,compra:11}
D.aj6=new A.a_(D.d4B,["assinatura","assinatura","assinatura","assinatura","gratis","gratis","anuncios","anuncios","aluguel","aluguel","compra","compra"],y.w)
D.d4y={assinatura:0,gratis:1,anuncios:2,aluguel:3,compra:4}
D.ajk=new A.a_(D.d4y,[0,1,2,3,4],A.H("a_<c,t>"))
D.PL={"12 Homens e uma Senten\xe7a":0,"Quest\xe3o de Honra":1,"Erin Brockovich":2,"Julgamento em Nuremberg":3,"Better Call Saul":4,Suits:5,"O Poderoso Chef\xe3o":6,"O Advogado do Diabo":7,"Filad\xe9lfia":8,"O Sol \xe9 para Todos":9,"How to Get Away with Murder":10,"Law & Order":11,"O Veredito":12,"A Rede Social":13,"A Grande Aposta":14,Carandiru:15,"Tropa de Elite":16,"Central do Brasil":17}
D.cXJ=new A.a_(D.PL,["Um jurado obriga os outros onze a olhar a prova de novo, sem pressa e sem preconceito. Para quem estuda Direito, \xe9 uma aula viva de d\xfavida razo\xe1vel, \xf4nus da prova e argumenta\xe7\xe3o: uma condena\xe7\xe3o n\xe3o pode nascer de impress\xe3o, precisa resistir a perguntas s\xe9rias. Repare como cada certeza inicial cai quando algu\xe9m pergunta de onde ela veio, como a testemunha \xe9 testada sem gritaria e como o grupo separa fato, infer\xeancia e antipatia pelo r\xe9u. \xc9 o filme para assistir antes de estudar Tribunal do J\xfari, prova penal e sustenta\xe7\xe3o oral, porque mostra que convencer n\xe3o \xe9 falar mais alto, \xe9 desmontar a d\xfavida ponto a ponto.","Um advogado militar precisa provar que uma ordem ilegal, vinda de cima, causou a morte de um soldado. A obra mostra interrogat\xf3rio, hierarquia, lealdade e o limite entre obedecer e cometer crime. Para o estudante, o ganho est\xe1 em ver como uma tese se constr\xf3i: primeiro o acordo f\xe1cil, depois a prova que n\xe3o fecha, depois a pergunta certa na hora certa diante da testemunha mais poderosa da sala. Ajuda em Direito Militar, Direito Penal e processo, e ensina que autoridade n\xe3o substitui prova, nem ordem de superior apaga responsabilidade.","Uma assistente sem diploma de Direito investiga contamina\xe7\xe3o de \xe1gua e junta centenas de fam\xedlias contra uma empresa poderosa. Mostra que caso grande come\xe7a com documento, visita, escuta e prova bem organizada. Para quem estuda, \xe9 a parte que a faculdade quase n\xe3o mostra: ir at\xe9 a pessoa, ouvir a hist\xf3ria inteira, cruzar prontu\xe1rio, endere\xe7o e data, e transformar sofrimento solto em prova que um juiz consegue ler. Fortalece responsabilidade civil, Direito Ambiental e a\xe7\xe3o coletiva, e ensina que confian\xe7a do cliente tamb\xe9m \xe9 t\xe9cnica de trabalho.","Ju\xedzes que serviram a um regime criminoso s\xe3o julgados depois da guerra. A pergunta central continua atual: obedecer \xe0 lei injusta protege quem participou da injusti\xe7a? Para o estudante de Direito, \xe9 o filme que obriga a pensar al\xe9m do artigo decorado, porque coloca frente a frente legalidade, consci\xeancia, Direitos Humanos e responsabilidade do Estado. Repare nos argumentos da defesa, que s\xe3o tecnicamente bons, e em como a acusa\xe7\xe3o responde sem apelar s\xf3 para emo\xe7\xe3o. Ajuda em Direito Internacional, justi\xe7a de transi\xe7\xe3o e argumenta\xe7\xe3o moral com base jur\xeddica.","A queda lenta de Jimmy McGill mostra como pequenas concess\xf5es viram fraude, capta\xe7\xe3o indevida e crime. \xc9 estudo de \xe9tica profissional sem discurso pronto, epis\xf3dio ap\xf3s epis\xf3dio. Para o estudante, vale porque ningu\xe9m acorda um dia decidindo virar criminoso: a s\xe9rie mostra a desculpa de cada passo, o cliente que n\xe3o devia aceitar, o atalho que parece inofensivo e o pre\xe7o que chega depois. Ajuda no Estatuto da OAB, em conflito de interesse e em processo penal, e treina o olhar para reconhecer o momento exato em que a linha foi cruzada.","Negocia\xe7\xe3o, estrat\xe9gia e bastidores de um grande escrit\xf3rio, com o risco permanente de um segredo destruir carreiras. Ajuda a ver Direito Empresarial como jogo de prova, prazo, reputa\xe7\xe3o e acordo. Para o estudante, o valor est\xe1 menos no glamour e mais no m\xe9todo: preparar a reuni\xe3o, conhecer o documento do outro lado, saber o que n\xe3o revelar e perceber quando o acordo vale mais que a vit\xf3ria no tribunal. Tamb\xe9m serve de alerta, porque o segredo da dupla \xe9 exerc\xedcio ilegal da profiss\xe3o, e a s\xe9rie mostra o custo de sustentar uma mentira profissional.","Uma fam\xedlia criminosa funciona como Estado paralelo, com regra, puni\xe7\xe3o e lealdade pr\xf3prias. Para o estudante, ajuda a entender crime organizado, poder informal e por que institui\xe7\xe3o fraca abre espa\xe7o para m\xe1fia. Repare que a fam\xedlia vende prote\xe7\xe3o, resolve disputa e cobra obedi\xeancia, exatamente o que o Estado deveria fazer e n\xe3o faz. Isso rende estudo s\xe9rio de Direito Penal, corrup\xe7\xe3o e sociologia jur\xeddica, e treina a leitura de estrutura criminosa: quem manda, quem executa, quem lava o dinheiro e quem protege de fora.","Um advogado talentoso troca \xe9tica por vit\xf3ria, dinheiro e vaidade. A obra \xe9 um alerta direto para quem vai advogar: ganhar a qualquer custo pode custar cliente, fam\xedlia e a pr\xf3pria consci\xeancia. Para o estudante, repare na sequ\xeancia das concess\xf5es: primeiro defender quem ele sabe que \xe9 culpado usando truque, depois aceitar o cliente que n\xe3o devia, depois chamar vaidade de ambi\xe7\xe3o saud\xe1vel. Ajuda no Estatuto da OAB, na defesa criminal e na responsabilidade do advogado, e deixa a pergunta que todo profissional deveria fazer antes de aceitar um caso.","Um advogado demitido por preconceito processa o escrit\xf3rio e precisa provar discrimina\xe7\xe3o diante de um j\xfari tamb\xe9m cheio de preconceitos. \xc9 aula de igualdade, prova e coragem profissional. Para o estudante, o ponto forte \xe9 ver como se prova o que ningu\xe9m admite: documento, compara\xe7\xe3o com colegas, contradi\xe7\xe3o de testemunha e a coragem de sustentar a tese diante de quem j\xe1 decidiu contra. Fortalece Direito Constitucional, Direito do Trabalho e acesso \xe0 Justi\xe7a, e treina empatia sem perder a t\xe9cnica.","Atticus Finch defende um homem negro acusado injustamente em uma cidade racista. Mostra devido processo, presun\xe7\xe3o de inoc\xeancia e o dever de defender mesmo quando a multid\xe3o j\xe1 condenou. Para o estudante, \xe9 a defesa t\xe9cnica feita com calma: pergunta curta, prova confrontada, testemunha desmontada sem humilhar, e a coragem de perder sabendo que fez o trabalho certo. Ajuda em presun\xe7\xe3o de inoc\xeancia, Tribunal do J\xfari e Direitos Humanos, e ensina que o advogado n\xe3o defende s\xf3 o cliente, defende o processo inteiro.","Uma professora de Direito Penal usa casos reais e segredos perigosos para ensinar defesa criminal. Mostra prova, estrat\xe9gia e o pre\xe7o de cruzar a linha entre defender e encobrir. Para o estudante, vale pelo racioc\xednio de caso: \xe1libi, contradi\xe7\xe3o, prova que falta e a pergunta que muda o rumo do julgamento. Mas assista com olhar cr\xedtico, porque a s\xe9rie romantiza atalho ilegal, e justamente a\xed est\xe1 o estudo: separar a t\xe9cnica de defesa, que \xe9 leg\xedtima, do encobrimento, que \xe9 crime. Ajuda em Direito Penal, processo penal e \xe9tica profissional.","Cada epis\xf3dio separa investiga\xe7\xe3o policial e acusa\xe7\xe3o no tribunal. \xc9 uma forma r\xe1pida de ver inqu\xe9rito, den\xfancia, prova, acordo e julgamento funcionando em sequ\xeancia. Para o estudante, o formato \xe9 o professor: metade do epis\xf3dio mostra como a prova nasce e pode nascer errada, a outra metade mostra o que sobra dela diante do juiz. Ajuda a separar os pap\xe9is de pol\xedcia, Minist\xe9rio P\xfablico, defesa e juiz, e treina leitura de caso sem se apaixonar pela primeira vers\xe3o dos fatos. \xd3timo para revisar processo penal em epis\xf3dios curtos.","Um advogado em decad\xeancia enfrenta um caso de erro m\xe9dico contra institui\xe7\xe3o poderosa. Mostra responsabilidade civil, prova pericial e reconstru\xe7\xe3o profissional sem romantizar a advocacia. Para o estudante, repare no trabalho invis\xedvel: achar a testemunha certa, preparar o perito, aguentar a press\xe3o pelo acordo e decidir quando o julgamento vale o risco para o cliente. Ajuda em responsabilidade civil, indeniza\xe7\xe3o e prova pericial, e ensina que reputa\xe7\xe3o profissional se reconstr\xf3i com preparo, n\xe3o com discurso.","A cria\xe7\xe3o do Facebook vira disputa por sociedade, ideia, contrato e dinheiro. Para estudante, \xe9 mapa pr\xe1tico de Direito Empresarial, propriedade intelectual e prova de autoria. Repare como tudo que n\xe3o foi escrito vira briga depois: quem era s\xf3cio, de quem era a ideia, o que foi prometido numa conversa. Ajuda em contratos, sociedade e propriedade intelectual, e deixa a li\xe7\xe3o mais \xfatil da advocacia preventiva: acordo bom \xe9 acordo escrito antes do dinheiro aparecer.","Poucas pessoas enxergam a fraude do mercado imobili\xe1rio antes da crise de 2008. Mostra regula\xe7\xe3o fraca, incentivo perverso e como documento financeiro esconde risco. Para o estudante de Direito, o ganho \xe9 entender que fraude grande raramente \xe9 um vil\xe3o s\xf3: \xe9 regra mal feita, fiscal que n\xe3o fiscaliza, banco que lucra com o risco dos outros e contrato que ningu\xe9m l\xea. Ajuda em Direito Financeiro, regula\xe7\xe3o e responsabilidade, e treina leitura cr\xedtica de documento t\xe9cnico, habilidade que serve em qualquer \xe1rea.","A vida dentro do pres\xeddio e o massacre de 1992 mostram o sistema prisional brasileiro sem maquiagem. Ajuda a estudar direitos do preso, viol\xeancia estatal e fal\xeancia da pena. Para o estudante, \xe9 o encontro entre a lei de execu\xe7\xe3o penal e a realidade: o que a norma promete em sa\xfade, dignidade e ressocializa\xe7\xe3o, e o que a superlota\xe7\xe3o entrega. Fortalece execu\xe7\xe3o penal, Direitos Humanos e responsabilidade do Estado, e treina o olhar humano sem perder o rigor jur\xeddico ao analisar um massacre cometido por agentes p\xfablicos.","Pol\xedcia, corrup\xe7\xe3o, tr\xe1fico e press\xe3o pol\xedtica se misturam no Rio de Janeiro. A obra ajuda a discutir seguran\xe7a p\xfablica, abuso de autoridade e limite da for\xe7a do Estado. Para o estudante, o estudo est\xe1 em separar efic\xe1cia de legalidade: uma opera\xe7\xe3o pode funcionar e ainda assim violar direito, e \xe9 o Direito que diz onde a for\xe7a p\xfablica para. Ajuda em Direito Penal, abuso de autoridade e corrup\xe7\xe3o, e rende debate s\xe9rio sobre o que o Estado pode fazer em nome da ordem.","Uma ex-professora que escreve cartas para analfabetos atravessa o Brasil com um menino em busca do pai. Mostra dignidade, acesso a direitos e o Brasil que n\xe3o aparece no processo. Para o estudante, \xe9 o lembrete de que por tr\xe1s de cada peti\xe7\xe3o existe uma pessoa que muitas vezes nem consegue ler o que assinou. Ajuda em dignidade da pessoa humana, Direito de Fam\xedlia, crian\xe7a e adolescente e acesso \xe0 Justi\xe7a, e treina a escuta que nenhum c\xf3digo ensina."],y.w)
D.cXK=new A.a_(D.PL,["Depois de um julgamento por homic\xeddio, doze jurados se re\xfanem para decidir se um jovem \xe9 culpado de matar o pai. Ao discutirem as provas, preconceitos, pressa e certezas fracas de cada um v\xeam \xe0 tona, e um \xfanico jurado obriga o grupo a olhar o caso de novo.","Um jovem advogado da Marinha, conhecido por fechar acordos, \xe9 designado para defender dois fuzileiros acusados de matar um colega. Ao lado de uma colega mais determinada, ele investiga a alega\xe7\xe3o de que os dois cumpriram uma ordem disciplinar n\xe3o oficial, colocando a conduta dos oficiais superiores sob suspeita.","Uma m\xe3e de tr\xeas filhos, em dificuldade financeira, consegue emprego em um escrit\xf3rio de advocacia e percebe registros m\xe9dicos ligados a moradores de uma cidade vizinha. Ao investigar, ela descobre uma poss\xedvel tentativa de uma grande empresa de esconder a contamina\xe7\xe3o que adoece a comunidade.","Em 1947, quatro ju\xedzes alem\xe3es que serviram ao regime nazista s\xe3o julgados por um tribunal militar por crimes contra a humanidade. O juiz presidente ouve testemunhas e provas enquanto acusa\xe7\xe3o e defesa debatem at\xe9 onde vai a responsabilidade de quem aplicou leis injustas.","Seis anos antes de conhecer Walter White, um advogado pequeno e endividado tenta sobreviver e encontrar seu lugar no mundo. Trabalhando ao lado de um homem que resolve problemas por fora da lei, ele come\xe7a a jornada que o transforma em advogado de criminosos.","Um jovem brilhante que abandonou a faculdade entra por acaso numa entrevista em um grande escrit\xf3rio de Nova York, fugindo de um neg\xf3cio de drogas que deu errado. Um advogado experiente, cansado dos formados convencionais, aposta nele, e os dois formam uma dupla improv\xe1vel no mundo jur\xeddico.","Uma poderosa fam\xedlia criminosa \xedtalo-americana atravessa lealdade, influ\xeancia e conflito na Nova York do p\xf3s-guerra. Depois que o patriarca sobrevive a um atentado, o filho mais novo assume a prote\xe7\xe3o da fam\xedlia e \xe9 puxado para o mundo que sempre tentou evitar.","Um advogado de defesa ambicioso da Fl\xf3rida aceita um cargo prestigiado em um escrit\xf3rio de Nova York, onde o sucesso vem com apostas cada vez maiores. Conforme a carreira decola, ele come\xe7a a suspeitar que o chefe tem um plano muito mais sombrio.","Um advogado demitido de um grande escrit\xf3rio por preconceito processa os antigos chefes e precisa provar a discrimina\xe7\xe3o diante de um j\xfari tamb\xe9m cheio de preconceitos. Ao lado dele, um advogado inicialmente relutante aprende a enxergar o caso e a pessoa por tr\xe1s do processo.","Numa pequena cidade do Alabama, duas crian\xe7as exploram a vizinhan\xe7a e se perguntam sobre um vizinho recluso. O pai delas, advogado vi\xfavo, assume a defesa de um homem negro acusado de um crime, expondo as crian\xe7as ao racismo e ao preconceito da cidade.","Um grupo ambicioso de estudantes de Direito e a brilhante e misteriosa professora de defesa criminal se envolvem numa trama de assassinato que amea\xe7a abalar a universidade e mudar a vida de todos.","Detetives investigam crimes graves, juntam provas e interrogam suspeitos at\xe9 a pris\xe3o. Depois, a promotoria prepara o caso para o tribunal, e as duas equipes enfrentam perguntas dif\xedceis sobre prova, responsabilidade e justi\xe7a em Nova York.","Um advogado em decad\xeancia recebe um caso de erro m\xe9dico que parecia destinado a um acordo fora do tribunal. Ao preparar o processo, ele decide levar a quest\xe3o ao j\xfari, buscando responsabilizar os culpados e reconstruir a pr\xf3pria reputa\xe7\xe3o.","Um estudante e programador de Harvard desenvolve uma ideia que cresce e vira uma rede social global. Com o sucesso v\xeam riqueza e influ\xeancia, mas tamb\xe9m complica\xe7\xf5es pessoais e jur\xeddicas, incluindo processos movidos por pessoas do passado dele.","Enquanto o mercado imobili\xe1rio dos Estados Unidos caminha para o colapso de 2008, alguns poucos de fora do sistema enxergam os sinais de alerta e apostam contra ele. As apostas atraem outros investidores e revelam por dentro o sistema financeiro \xe0 beira da crise.","Um m\xe9dico entra num pres\xeddio brasileiro superlotado para conduzir um programa de preven\xe7\xe3o \xe0 AIDS e come\xe7a a ouvir as hist\xf3rias dos presos. O dia a dia deles revela uma comunidade complexa, marcada por pobreza, crime, rela\xe7\xf5es, humor, doen\xe7a e tens\xe3o crescente atr\xe1s dos muros.","Com o Rio se preparando para a visita do papa em 1997, um capit\xe3o de uma unidade policial de elite recebe a miss\xe3o de reduzir o perigo dos traficantes numa favela pr\xf3xima. No meio da opera\xe7\xe3o, ele procura um sucessor, enquanto os recrutas enfrentam a press\xe3o de policiar uma cidade violenta e complexa.","Uma ex-professora que escreve cartas para quem n\xe3o sabe ler parte com um menino cuja m\xe3e morreu em busca do pai que ele nunca conheceu. A viagem pelo Brasil aproxima os dois companheiros improv\xe1veis."],y.w)
D.c8D=x(["Treina argumenta\xe7\xe3o e escuta antes de concluir","Mostra d\xfavida razo\xe1vel funcionando na pr\xe1tica","Ajuda a separar fato, infer\xeancia e preconceito","\xd3timo para revisar Tribunal do J\xfari e prova penal"],y.s)
D.cbd=x(["Tribunal do J\xfari","D\xfavida razo\xe1vel","\xd4nus da prova","Argumenta\xe7\xe3o jur\xeddica"],y.s)
D.dx6=new A.aH("Um jurado obriga os outros onze a olhar a prova de novo, sem pressa e sem preconceito. Para quem estuda Direito, \xe9 uma aula viva de d\xfavida razo\xe1vel, \xf4nus da prova e argumenta\xe7\xe3o: uma condena\xe7\xe3o n\xe3o pode nascer de impress\xe3o, precisa resistir a perguntas s\xe9rias.",D.c8D,D.cbd)
D.c6G=x(["Mostra como construir prova contra autoridade","Treina leitura de depoimento e contradi\xe7\xe3o","Ajuda em Direito Militar e Direito Penal","Ensina a sustentar tese sob press\xe3o"],y.s)
D.cxC=x(["Direito Militar","Obedi\xeancia hier\xe1rquica","Prova testemunhal","Interrogat\xf3rio"],y.s)
D.dyl=new A.aH("Um advogado militar precisa provar que uma ordem ilegal, vinda de cima, causou a morte de um soldado. A obra mostra interrogat\xf3rio, hierarquia, lealdade e o limite entre obedecer e cometer crime.",D.c6G,D.cxC)
D.ceI=x(["Mostra investiga\xe7\xe3o e coleta de prova","Ajuda em responsabilidade civil e ambiental","Ensina valor de ouvir cliente e comunidade","Mostra a\xe7\xe3o coletiva na pr\xe1tica"],y.s)
D.c3G=x(["Direito Ambiental","Responsabilidade civil","A\xe7\xe3o coletiva","Prova documental"],y.s)
D.dwy=new A.aH("Uma assistente sem diploma de Direito investiga contamina\xe7\xe3o de \xe1gua e junta centenas de fam\xedlias contra uma empresa poderosa. Mostra que caso grande come\xe7a com documento, visita, escuta e prova bem organizada.",D.ceI,D.c3G)
D.cDC=x(["Fortalece Direitos Humanos e Direito Internacional","Mostra responsabilidade de agentes do Estado","Ajuda a pensar lei injusta e consci\xeancia","Treina argumenta\xe7\xe3o moral com base jur\xeddica"],y.s)
D.clx=x(["Direitos Humanos","Direito Internacional","Responsabilidade do Estado","Justi\xe7a de transi\xe7\xe3o"],y.s)
D.dxW=new A.aH("Ju\xedzes que serviram a um regime criminoso s\xe3o julgados depois da guerra. A pergunta central continua atual: obedecer \xe0 lei injusta protege quem participou da injusti\xe7a?",D.cDC,D.clx)
D.cmu=x(["Mostra \xe9tica da advocacia em situa\xe7\xf5es reais","Ajuda a reconhecer conflito de interesse","Treina leitura de motiva\xe7\xe3o e consequ\xeancia","\xd3timo para Estatuto da OAB e processo penal"],y.s)
D.c5J=x(["\xc9tica profissional","Estatuto da OAB","Capta\xe7\xe3o de clientela","Crime organizado"],y.s)
D.dww=new A.aH("A queda lenta de Jimmy McGill mostra como pequenas concess\xf5es viram fraude, capta\xe7\xe3o indevida e crime. \xc9 estudo de \xe9tica profissional sem discurso pronto, epis\xf3dio ap\xf3s epis\xf3dio.",D.cmu,D.c5J)
D.c7d=x(["Treina negocia\xe7\xe3o e leitura de risco","Mostra contratos e disputas empresariais","Ajuda em \xe9tica e exerc\xedcio ilegal da profiss\xe3o","Ensina import\xe2ncia de prepara\xe7\xe3o e documento"],y.s)
D.cDB=x(["Direito Empresarial","Negocia\xe7\xe3o","Contratos","\xc9tica profissional"],y.s)
D.dxa=new A.aH("Negocia\xe7\xe3o, estrat\xe9gia e bastidores de um grande escrit\xf3rio, com o risco permanente de um segredo destruir carreiras. Ajuda a ver Direito Empresarial como jogo de prova, prazo, reputa\xe7\xe3o e acordo.",D.c7d,D.cDB)
D.cfs=x(["Ajuda em crime organizado e Direito Penal","Mostra poder, corrup\xe7\xe3o e Estado paralelo","Treina an\xe1lise de estrutura criminosa","\xd3timo para sociologia jur\xeddica"],y.s)
D.ccb=x(["Crime organizado","Corrup\xe7\xe3o","Estado e poder","Sociologia jur\xeddica"],y.s)
D.dyz=new A.aH("Uma fam\xedlia criminosa funciona como Estado paralelo, com regra, puni\xe7\xe3o e lealdade pr\xf3prias. Para o estudante, ajuda a entender crime organizado, poder informal e por que institui\xe7\xe3o fraca abre espa\xe7o para m\xe1fia.",D.cfs,D.ccb)
D.cpv=x(["Mostra limite \xe9tico da defesa","Ajuda em Estatuto da OAB e processo penal","Treina perceber manipula\xe7\xe3o e vaidade","Ensina que t\xe9cnica sem \xe9tica vira risco"],y.s)
D.cup=x(["\xc9tica profissional","Defesa criminal","Estatuto da OAB","Responsabilidade do advogado"],y.s)
D.dz1=new A.aH("Um advogado talentoso troca \xe9tica por vit\xf3ria, dinheiro e vaidade. A obra \xe9 um alerta direto para quem vai advogar: ganhar a qualquer custo pode custar cliente, fam\xedlia e a pr\xf3pria consci\xeancia.",D.cpv,D.cup)
D.cNq=x(["Fortalece Direito Constitucional e igualdade","Mostra prova de discrimina\xe7\xe3o no trabalho","Ajuda em Direito do Trabalho","Treina empatia e argumenta\xe7\xe3o em j\xfari"],y.s)
D.cw9=x(["Igualdade","Discrimina\xe7\xe3o","Direito do Trabalho","Acesso \xe0 Justi\xe7a"],y.s)
D.dxO=new A.aH("Um advogado demitido por preconceito processa o escrit\xf3rio e precisa provar discrimina\xe7\xe3o diante de um j\xfari tamb\xe9m cheio de preconceitos. \xc9 aula de igualdade, prova e coragem profissional.",D.cNq,D.cw9)
D.cFj=x(["Ajuda em presun\xe7\xe3o de inoc\xeancia","Mostra racismo e erro judici\xe1rio","Treina defesa t\xe9cnica e humanidade","\xd3timo para Tribunal do J\xfari"],y.s)
D.c3R=x(["Presun\xe7\xe3o de inoc\xeancia","Devido processo legal","Tribunal do J\xfari","Direitos Humanos"],y.s)
D.dyq=new A.aH("Atticus Finch defende um homem negro acusado injustamente em uma cidade racista. Mostra devido processo, presun\xe7\xe3o de inoc\xeancia e o dever de defender mesmo quando a multid\xe3o j\xe1 condenou.",D.cFj,D.c3R)
D.c5m=x(["Treina racioc\xednio de defesa criminal","Mostra prova, \xe1libi e contradi\xe7\xe3o","Ajuda em processo penal","Alerta sobre \xe9tica e encobrimento"],y.s)
D.c6y=x(["Direito Penal","Processo Penal","Prova criminal","\xc9tica profissional"],y.s)
D.dwx=new A.aH("Uma professora de Direito Penal usa casos reais e segredos perigosos para ensinar defesa criminal. Mostra prova, estrat\xe9gia e o pre\xe7o de cruzar a linha entre defender e encobrir.",D.c5m,D.c6y)
D.cit=x(["Mostra fluxo do processo penal","Ajuda a separar pol\xedcia, acusa\xe7\xe3o e juiz","Treina leitura de caso e prova","\xd3timo para revisar processo penal"],y.s)
D.cHi=x(["Processo Penal","Inqu\xe9rito policial","Minist\xe9rio P\xfablico","Julgamento"],y.s)
D.dy2=new A.aH("Cada epis\xf3dio separa investiga\xe7\xe3o policial e acusa\xe7\xe3o no tribunal. \xc9 uma forma r\xe1pida de ver inqu\xe9rito, den\xfancia, prova, acordo e julgamento funcionando em sequ\xeancia.",D.cit,D.cHi)
D.c62=x(["Ajuda em responsabilidade civil","Mostra prova pericial e erro m\xe9dico","Treina persist\xeancia e prepara\xe7\xe3o","Ensina peso de acordo contra julgamento"],y.s)
D.c7v=x(["Responsabilidade civil","Erro m\xe9dico","Prova pericial","Indeniza\xe7\xe3o"],y.s)
D.dxI=new A.aH("Um advogado em decad\xeancia enfrenta um caso de erro m\xe9dico contra institui\xe7\xe3o poderosa. Mostra responsabilidade civil, prova pericial e reconstru\xe7\xe3o profissional sem romantizar a advocacia.",D.c62,D.c7v)
D.bYq=x(["Ajuda em sociedade e contratos","Mostra propriedade intelectual na pr\xe1tica","Treina leitura de conflito entre s\xf3cios","Ensina valor de acordo escrito"],y.s)
D.c9Y=x(["Direito Empresarial","Propriedade intelectual","Contratos","Sociedade"],y.s)
D.dxm=new A.aH("A cria\xe7\xe3o do Facebook vira disputa por sociedade, ideia, contrato e dinheiro. Para estudante, \xe9 mapa pr\xe1tico de Direito Empresarial, propriedade intelectual e prova de autoria.",D.bYq,D.c9Y)
D.cNu=x(["Ajuda em Direito Financeiro e regula\xe7\xe3o","Mostra fraude e conflito de interesse","Treina leitura cr\xedtica de mercado","Ensina impacto social de crise econ\xf4mica"],y.s)
D.c0f=x(["Direito Financeiro","Regula\xe7\xe3o","Fraude","Crise de 2008"],y.s)
D.dxg=new A.aH("Poucas pessoas enxergam a fraude do mercado imobili\xe1rio antes da crise de 2008. Mostra regula\xe7\xe3o fraca, incentivo perverso e como documento financeiro esconde risco.",D.cNu,D.c0f)
D.cDG=x(["Fortalece execu\xe7\xe3o penal e Direitos Humanos","Mostra realidade prisional brasileira","Ajuda em responsabilidade do Estado","Treina olhar humano sem perder rigor"],y.s)
D.c5j=x(["Execu\xe7\xe3o penal","Sistema prisional","Direitos Humanos","Responsabilidade do Estado"],y.s)
D.dwl=new A.aH("A vida dentro do pres\xeddio e o massacre de 1992 mostram o sistema prisional brasileiro sem maquiagem. Ajuda a estudar direitos do preso, viol\xeancia estatal e fal\xeancia da pena.",D.cDG,D.c5j)
D.cfO=x(["Ajuda em Direito Penal e seguran\xe7a p\xfablica","Mostra corrup\xe7\xe3o e abuso de autoridade","Treina debate sobre for\xe7a policial","Ensina separar efic\xe1cia de legalidade"],y.s)
D.cj8=x(["Seguran\xe7a p\xfablica","Abuso de autoridade","Corrup\xe7\xe3o","Direito Penal"],y.s)
D.dxx=new A.aH("Pol\xedcia, corrup\xe7\xe3o, tr\xe1fico e press\xe3o pol\xedtica se misturam no Rio de Janeiro. A obra ajuda a discutir seguran\xe7a p\xfablica, abuso de autoridade e limite da for\xe7a do Estado.",D.cfO,D.cj8)
D.ceP=x(["Fortalece Direitos Humanos e dignidade","Mostra acesso \xe0 Justi\xe7a fora do tribunal","Ajuda em Direito de Fam\xedlia e crian\xe7a","Treina empatia com realidade brasileira"],y.s)
D.caq=x(["Dignidade da pessoa humana","Direito de Fam\xedlia","Crian\xe7a e adolescente","Acesso \xe0 Justi\xe7a"],y.s)
D.dwY=new A.aH("Uma ex-professora que escreve cartas para analfabetos atravessa o Brasil com um menino em busca do pai. Mostra dignidade, acesso a direitos e o Brasil que n\xe3o aparece no processo.",D.ceP,D.caq)
D.cXL=new A.a_(D.PL,[D.dx6,D.dyl,D.dwy,D.dxW,D.dww,D.dxa,D.dyz,D.dz1,D.dxO,D.dyq,D.dwx,D.dy2,D.dxI,D.dxm,D.dxg,D.dwl,D.dxx,D.dwY],A.H("a_<c,+(c,L<c>,L<c>)>"))
D.cYq=new C.oa(D.zH,0,1,1,0)
D.cYr=new C.oa(D.vW,0,1,1,0)
D.d5Q=new A.v(0,1350)
D.bnO=new A.a3(B.cW,20,B.o,null,null,null)
D.do5=new A.dw(null,8,8,null,null,null,D.bnO,null)
D.c1M=x([B.tN,B.jX,B.ob],y.W)
D.bVx=new A.b1(B.ac,B.aP,B.T,D.c1M,B.yE,null)
D.aH6=new A.u(null,null,null,null,null,D.bVx,B.k)
D.aZh=new A.cM(D.aH6,B.aS,null,null)
D.dod=new A.dw(0,0,0,0,null,null,D.aZh,null)
D.aJL=new A.nm(!1,!1,B.o,!1,90,null)
D.dBw=new A.dV(D.aJL,null)
D.doj=new A.dw(0,0,0,0,null,null,D.dBw,null)
D.doQ=new A.ao(42,42)
D.doR=new A.ao(56,56)
D.G5=new A.ae(0,0,1080,1350)
D.dB0=new A.ae(72,1085,1008,1197)
D.apF=new A.ae(72,1222,156,1306)
D.apG=new A.ae(72,150,502,795)
D.bsz=new A.a3(A7.uw,20,B.f,null,null,null)
D.ehP=new A.D("Ver tudo",null,Ah.dY,null,null,null,null,null,null,null,null)
D.c7I=x([D.bsz,B.Q,D.ehP],y.p)
D.dDv=new A.aV(B.G,B.d,B.J,B.j,null,B.i,null,0,D.c7I,null)
D.buU=new A.a3(X.m7,20,B.f,null,null,null)
D.egK=new A.D("Compartilhar esta obra",null,R.jJ,null,null,null,null,null,null,null,null)
D.c7h=x([D.buU,B.ai,D.egK],y.p)
D.dDD=new A.aV(B.G,B.ak,B.e,B.j,null,B.i,null,0,D.c7h,null)
D.d2I={actor:0,actress:1,cast:2,elenco:3}
D.dFP=new A.c9(D.d2I,4,A.H("c9<c>"))
D.dIW=new A.ac(3,null,null,null)
D.eiq=new A.D("N\xe3o foi poss\xedvel gerar a imagem para compartilhar agora.",null,null,null,null,null,null,null,null,null,null)
D.dKY=new A.eh(D.eiq,null,null,null,null,null,null,null,null,null,null,null,null,B.a3,!1,null,null,null,B.r,null)
D.ps=new A.o(!0,B.em,null,null,null,null,12,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dRd=new A.o(!0,B.c9,null,null,null,null,11.5,null,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dS4=new A.o(!0,B.c9,null,null,null,null,null,null,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Sb=new A.o(!0,B.em,null,null,null,null,null,null,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dTb=new A.o(!0,B.f,null,null,null,null,13,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dW7=new A.o(!0,B.em,null,null,null,null,null,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dWL=new A.o(!0,B.f,null,"PlayfairDisplay",null,null,15,B.F,B.bw,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dX0=new A.o(!0,B.em,null,null,null,null,15.5,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dYh=new A.o(!0,B.f,null,"PlayfairDisplay",null,null,24,B.F,B.bw,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e_9=new A.o(!0,B.em,null,null,null,null,null,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e_S=new A.o(!0,B.c9,null,null,null,null,12,null,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e_W=new A.o(!0,B.f,null,"PlayfairDisplay",null,null,28,B.F,B.bw,null,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e0Y=new A.o(!0,B.em,null,null,null,null,16,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3Y=new A.D("Pr\xe9via do compartilhamento",null,G.dK,null,null,null,null,null,null,null,null)
D.dSP=new A.o(!0,B.c9,null,null,null,null,null,null,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e6R=new A.D("Cuidado de estudante: filme e s\xe9rie dramatizam o Direito. Use a obra para entender o problema, a prova e o conflito, e confira a regra de verdade na lei e no material do aplicativo.",null,D.dSP,null,null,null,null,null,null,null,null)
D.dUp=new A.o(!0,B.c9,null,null,null,null,12,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7v=new A.D("A disponibilidade pode mudar conforme o cat\xe1logo de cada servi\xe7o.",null,D.dUp,null,null,null,null,null,null,null,null)
D.eaS=new A.D("\xc9 esta imagem que vai para a pessoa.",null,As.SE,null,null,null,null,null,null,null,null)
D.ecp=new A.D("Filmes, em segundos",null,N.Hk,B.K,null,null,B.v,null,2,null,null)
D.e_P=new A.o(!0,B.dE,null,"PlayfairDisplay",null,null,12.5,null,B.bw,null,null,null,null,null,null,null,null,null,null,null,null,null,Ac.NK,null,null,null)
D.eh2=new A.D("Hist\xf3rias que ensinam Direito.",null,D.e_P,null,null,null,B.v,null,1,null,null)
D.dRO=new A.o(!0,B.c9,null,null,null,null,null,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eig=new A.D("Depois de assistir, abra cada tema no aplicativo e ligue a cena que voc\xea viu com a regra que voc\xea estudou. \xc9 assim que o filme vira revis\xe3o.",null,D.dRO,null,null,null,null,null,null,null,null)
D.f_L=new A.F("filmes-porque-compartilhar",y.O)
D.f0O=new A.F("filmes-porque-ver-tudo",y.O)
D.f1c=new A.F("filmes-painel-imagem-real",y.O)
D.f1s=new A.F("filmes-trailer",y.O)
D.f2l=new A.F("filmes-painel-padrao-inicio",y.O)
D.f2m=new A.F("previa-compartilhar-confirmar",y.O)
D.f3E=new A.F("filmes-busca",y.O)
D.f4g=new A.F("filmes-porque-folha",y.O)
D.f53=new A.F("previa-compartilhar-filme",y.O)
D.f5T=new A.F("filmes-porque-fechar",y.O)
D.f60=new A.F("filmes-busca-padrao-inicio",y.O)
D.f7e=new A.F("filmes-compartilhar",y.O)})()};
(a=>{a["HzU1cclqI4joLjpUKfhE5hba0O0="]=a.current})($__dart_deferred_initializers__);