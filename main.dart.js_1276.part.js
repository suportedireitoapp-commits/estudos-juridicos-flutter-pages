((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,I,A0,A1,A2,C={
nV(d){var x=d==null?null:B.b.q(J.a0(d))
return x==null?"":x},
e_j(d,e){var x,w=C.nV(d)
if(w.length===0)return""
x=B.b.nP(w,"image.tmdb.org/")
if(x>0)w="https://"+B.b.aC(w,x)
if(B.b.S(w,"//"))return"https:"+w
if(B.b.S(w,"/"))return"https://image.tmdb.org/t/p/"+(e?"w780":"w342")+w
return w},
b5d(d){var x,w,v,u,t,s,r
if(!y.j.b(d))return B.u
x=A.a([],y.s)
for(w=J.ag(d),v=y.f;w.t();){u=w.gC(w)
if(v.b(u)){t=J.S(u)
s=t.h(u,"nome")
if(s==null)s=t.h(u,"name")
if(s==null)s=t.h(u,"title")
t=s==null?t.h(u,"titulo"):s
t=t==null?null:B.b.q(J.a0(t))
r=t==null?"":t}else{t=u==null?null:B.b.q(J.a0(u))
r=t==null?"":t}if(r.length!==0&&!B.c.k(x,r))x.push(r)}return x},
epH(d){var x
if(y.j.b(d)){x=J.bI(d,new C.dPQ(),y.N).bK(0,new C.dPR())
x=A.I(x,x.$ti.i("L.E"))}else x=A.a([],y.s)
return x},
b5A(d){var x=C.nV(d),w=A.jT(B.b.S(x,"//")?"https:"+x:x)
if(w==null||!w.ga9r())return""
if(w.gew()!=="https"&&w.gew()!=="http")return""
return w.p(0)},
f4h(d,e){var x=d.toLowerCase(),w=A.hV(1,B.b.q(e),B.aY,!0)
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
eYw(d){var x=A.a([],y.y),w=new C.dRh(new C.dRf(A.as(y.N),x)),v=J.S(d)
w.$1(v.h(d,"providers"))
w.$1(v.h(d,"providers_json"))
w.$1(v.h(d,"onde_assistir"))
w.$1(v.h(d,"onde_assistir_json"))
w.$1(v.h(d,"streaming"))
w.$1(v.h(d,"servicos"))
B.c.bh(x,new C.dRg())
return x},
eWW(d){var x,w,v,u,t,s
for(x=["onde_assistir_url","providers_link","watch_url","link_assistir","justwatch_url"],w=x.length,v=J.S(d),u=0;u<w;++u){t=C.b5A(v.h(d,x[u]))
if(t.length!==0)return t}s=v.h(d,"providers")
if(y.f.b(s))for(x=["link","url","justwatch_url"],w=x.length,v=J.S(s),u=0;u<w;++u){t=C.b5A(v.h(s,x[u]))
if(t.length!==0)return t}return""},
ejP(d){var x
switch(d.a){case 0:x="Sem marca"
break
case 1:x="Quero ver"
break
case 2:x="Assistindo"
break
case 3:x="J\xe1 vi"
break
default:x=null}return x},
eLU(d){var x
switch(d.a){case 0:x=B.d8
break
case 1:x=B.d8
break
case 2:x=B.dt
break
case 3:x=B.d0
break
default:x=null}return x},
ep_(d){var x,w,v,u,t,s,r,q,p,o,n,m="elenco_json",l=null,k=J.S(d),j=y.j,i=j.b(k.h(d,m))&&J.ch(j.a(k.h(d,m)))?k.h(d,m):k.h(d,"elenco")
if(!j.b(i))return D.hh
x=A.a([],y.V)
w=A.as(y.N)
for(k=J.ag(i),j=y.s,v=y.f;k.t();){u=k.gC(k)
t=A.el()
if(v.b(u)){s=J.S(u)
r=s.h(u,"tipo")
if(r==null)r=s.h(u,"type")
r=r==null?l:B.b.q(J.a0(r))
if(r==null)r=""
q=r.toLowerCase()
if(q==="crew"||q==="equipe")continue
r=s.h(u,"personagem")
if(r==null)r=s.h(u,"character")
if(r==null)r=s.h(u,"papel")
if(r==null)r=s.h(u,"role")
p=r==null?l:B.b.q(J.a0(r))
if(p==null)p=""
if(D.dTe.k(0,p.toLowerCase()))p=""
r=s.h(u,"nome")
if(r==null)r=s.h(u,"name")
if(r==null)r=s.h(u,"full_name")
r=r==null?l:B.b.q(J.a0(r))
if(r==null)r=""
o=s.h(u,"foto_url")
if(o==null)o=s.h(u,"headshot_url")
if(o==null)o=s.h(u,"profile_path")
s=C.e_j(o==null?s.h(u,"foto"):o,!1)
s=A.h6(s,"/t/p/w500/","/t/p/w185/",0)
if(t.b!==t)A.az(A.PU(t.a))
s=t.b=new C.DJ(r,p,s)}else{s=u==null?l:B.b.q(J.a0(u))
n=A.a((s==null?"":s).split("\xb7"),j)
s=B.b.q(B.c.gN(n))
r=n.length>1?B.b.q(B.c.a5(B.c.ft(n,1),"\xb7")):""
if(t.b!==t)A.az(A.PU(t.a))
s=t.b=new C.DJ(s,r,"")}s=s.a
if(s.length!==0)s=!w.E(0,s.toLowerCase())
else s=!0
if(s)continue
s=t.b
if(s===t)A.az(A.ys(t.a))
x.push(s)}return x},
eIC(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4,a5,a6,a7,a8){return new C.fY(p,a6,a7,t,a3,d,v,e,a8,u,s,a0,q,k,o,g,l,m,x,f,a4,a1,a2,w,j,h,i,a5,n,r)},
eIE(d){return C.eID(d)},
eID(b6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8="detalhes_api_json",a9=null,b0="duracao_min",b1="temporadas",b2="episodios",b3=J.S(b6),b4=y.f,b5=b4.b(b3.h(b6,a8))?A.bX(b4.a(b3.h(b6,a8)),y.N,y.z):B.bN
b4=C.nV(b3.h(b6,"id"))
x=C.nV(b3.h(b6,"tipo")).length===0?"movie":C.nV(b3.h(b6,"tipo"))
w=C.nV(b3.h(b6,"titulo"))
v=C.nV(b3.h(b6,"titulo_original"))
u=C.nV(b3.h(b6,"sinopse"))
t=C.nV(b3.h(b6,"ano"))
s=A.c9(b3.h(b6,"nota"))
if(s==null)s=a9
if(s==null)s=0
r=A.c9(b3.h(b6,b0))
r=r==null?a9:B.k.aa(r)
if(r==null)r=A.bb(C.nV(b3.h(b6,b0)),a9)
if(r==null)r=0
q=C.e_j(b3.h(b6,"poster_url"),!1)
p=C.e_j(b3.h(b6,"backdrop_url"),!0)
o=C.nV(b3.h(b6,"trailer_youtube_id"))
n=C.epH(b3.h(b6,"generos"))
m=C.epH(b3.h(b6,"categorias_juridicas"))
l=b3.h(b6,"porque_assistir")
l=C.nV(l==null?b3.h(b6,"por_que_assistir"):l)
k=b3.h(b6,"beneficios_estudante")
k=C.b5d(k==null?b3.h(b6,"beneficios"):k)
j=b3.h(b6,"temas_estudo")
j=C.b5d(j==null?b3.h(b6,"temas"):j)
i=b3.h(b6,"diretor")
i=C.nV(i==null?b5.h(0,"diretor"):i)
h=b3.h(b6,"classificacao_indicativa")
h=C.nV(h==null?b5.h(0,"classificacao"):h)
g=A.c9(b3.h(b6,b1))
g=g==null?a9:B.k.aa(g)
if(g==null){g=A.c9(b5.h(0,b1))
g=g==null?a9:B.k.aa(g)}if(g==null)g=0
f=A.c9(b3.h(b6,b2))
f=f==null?a9:B.k.aa(f)
if(f==null){f=A.c9(b5.h(0,b2))
f=f==null?a9:B.k.aa(f)}if(f==null)f=0
e=A.c9(b5.h(0,"nota_critica"))
if(e==null)e=a9
if(e==null)e=0
d=C.nV(b5.h(0,"data_lancamento"))
a0=C.b5d(b5.h(0,"redes"))
a1=C.b5d(b5.h(0,"semelhantes"))
a2=C.b5d(b5.h(0,"premios"))
a3=C.ep_(b6)
a4=A.a2(a3).i("ab<1,c>")
a3=A.I(new A.ab(a3,new C.bzB(),a4),a4.i("at.E"))
a4=C.ep_(b6)
a5=C.eYw(b6)
a6=C.eWW(b6)
a7=b3.h(b6,"providers_atualizado_em")
if(a7==null)a7=b3.h(b6,"onde_assistir_atualizado_em")
if(a7==null)a7=b3.h(b6,"watchmode_atualizado_em")
return C.eIC(t,p,k,m,h,d,i,r,a3,a4,f,n,b4,s,e,a6,v,l,q,a2,a5,C.nV(a7==null?b3.h(b6,"providers_updated_at"):a7),a0,a1,u,j,g,x,w,o)},
eHv(d){var x,w,v,u=null,t=B.c.eT(D.aaP,new C.btG(d),new C.btH()),s=A.c9(d.h(0,"p"))
if(s==null)s=u
if(s==null)s=0
x=A.c9(d.h(0,"t"))
x=x==null?u:B.k.aa(x)
if(x==null)x=1
w=A.c9(d.h(0,"e"))
w=w==null?u:B.k.aa(w)
if(w==null)w=1
v=A.c9(d.h(0,"n"))
v=v==null?u:B.k.aa(v)
return new C.pa(t,s,x,w,v==null?0:v)},
et4(d2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7=null,c8="[^a-z0-9]+",c9=y.N,d0=y.d,d1=A.K(c9,d0)
for(x=0;x<18;++x){w=D.Qh[x]
v=A.U(c8,!0,!1,!1,!1)
d1.n(0,A.a5(w.c.toLowerCase(),v,""),w)}u=A.as(c9)
t=A.a([],y.Z)
c9=A.I(d2,d0)
B.c.v(c9,D.Qh)
d0=c9.length
x=0
for(;x<c9.length;c9.length===d0||(0,A.J)(c9),++x){w=c9[x]
v=w.c
if(B.b.q(v).length===0)continue
s=A.U(c8,!0,!1,!1,!1)
r=A.a5(v.toLowerCase(),s,"")
if(!u.E(0,r))continue
q=d1.h(0,r)
p=D.d84.h(0,v)
s=w.r
if(s.length!==0)o=s
else o=q==null?c7:q.r
n=w.w
if(n.length!==0)m=n
else m=q==null?c7:q.w
l=D.d83.h(0,v)
if(l==null){l=w.e
if(!(l.length!==0))l=q==null?c7:q.e}k=w.x
if(k.length!==0)j=k
else j=q==null?c7:q.x
i=D.d82.h(0,v)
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
t.push(new C.fY(w.a,w.b,v,w.d,l,w.f,s,o,n,m,h,g,w.as,w.at,w.ax,w.ay,k,j,i,f,e,a5,a6,a7,d,a0,a4,a1,a2,a3))}return t},
euN(d){var x,w,v=d.cx
if(v.length===0)x="Procure nos servi\xe7os legais no Brasil."
else{v=new A.ab(v,new C.e20(),A.a2(v).i("ab<1,c>")).di(0)
x="Assista em: "+A.k8(v,6,A.N(v).c).a5(0,", ")+"."}v=d.f
v=v.length===0?"":" ("+v+")"
v=A.a(["\ud83c\udfac "+d.c+v],y.s)
w=B.b.q(d.y)
if(w.length!==0)v.push(w)
v.push(x)
v.push("Veja no Estudos Jur\xeddicos, uso profissional. Android, Apple e Web:")
v.push("https://direitoprime.com.br/ir/filme/"+A.hV(2,d.a,B.aY,!1))
return B.c.a5(v,"\n\n")},
aui(d){return C.eW6(d)},
eW6(d){var x=0,w=A.m(y.n),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$aui=A.i(function(e,a0){if(e===1){t.push(a0)
x=u}for(;;)switch(x){case 0:u=4
k=d.r
j=G.dTp(k)
s=j==null?G.dTp(d.w):j
x=s!=null?7:8
break
case 7:x=9
return A.b($.oJ().eA(0,s),$async$aui)
case 9:r=a0
x=10
return A.b(A.A4(J.nh(J.avI(r)),!0,null,null),$async$aui)
case 10:q=a0
x=11
return A.b(q.jt(),$async$aui)
case 11:p=a0
i=p.b
v=i
x=1
break
case 8:h=d.w
o=h.length!==0?h:k
if(J.aq(o)===0){v=null
x=1
break}n=new A.bJ(new A.b1($.bc,y.J),y.a)
m=new A.pe(o,1,null,B.cm).ao(B.bBr)
l=A.el()
l.sfb(new A.nx(new C.dPe(m,l,n),null,new C.dPf(m,l,n),!0))
J.eAF(m,l.bp())
i=n.a.lJ(0,B.fg,new C.dPg())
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
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$aui,w)},
a4H(d,e,f,g,h,i,j,k,l,m){var x=null,w=A.l5("\u2026",B.c3,x,i,x,A.bB(x,x,x,x,x,x,x,x,x,A.ae(x,x,g,x,x,x,x,x,x,x,x,k,x,x,j,x,f,!0,x,x,x,x,x,x,x,x),e),B.ag,B.bD,x,B.hP,B.bE)
w.Fk(h)
w.ag(d,new A.q(l,m))},
Nx(a6){var x=0,w=A.m(y.L),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$Nx=A.i(function(a7,a8){if(a7===1){t.push(a8)
x=u}for(;;)switch(x){case 0:$.ar()
m=new A.AQ(new A.yJ())
s=A.a7x(m,D.HM)
l=A.aC()
l.r=B.L.gB(0)
s.cJ(D.HM,l)
x=3
return A.b(C.aui(a6),$async$Nx)
case 3:k=a8
l=k!=null
if(l){j=k.c
i=k.d
h=A.aC()
h.z=B.jy
s.rh(k,new A.ac(0,0,j,i),D.HM,h)}j=A.aC()
j.sdO(A.bpV(B.G,D.dhU,A.a([B.C.j(0.42),B.C.j(0.94)],y.W),null,B.O,null))
s.cJ(D.HM,j)
C.a4H(s,"TEM\xc1TICA JUR\xcdDICA",1.25,B.ky,900,1,B.q,34,72,64)
if(l){g=A.d4(D.at3,Ap.SI)
J.bC(s.c.save())
s.c.clipRRect(A.nY(g),$.o_(),!0)
l=k.c
j=k.d
i=A.aC()
i.z=B.jy
s.rh(k,new A.ac(0,0,l,j),D.at3,i)
s.c.restore()
i=A.aC()
i.r=B.f.j(0.35).gB(0)
i.b=B.aB
i.c=3
s.b7(g,i)}C.a4H(s,a6.c,1.08,B.f,936,2,B.q,72,72,850)
if(B.c.k(a6.ay,"Document\xe1rio"))l="Document\xe1rio"
else l=a6.b==="tv"?"S\xe9rie":"Filme"
l=A.a([l],y.s)
j=a6.f
if(j.length!==0)l.push(j)
if(a6.gdz().length!==0)l.push(a6.gdz())
j=a6.as
if(j>0)l.push("Nota "+B.k.aZ(j,1))
C.a4H(s,B.c.a5(l,"  \xb7  "),1.25,B.jj,936,1,B.q,34,72,1015)
l=a6.cx
if(l.length===0)f="Procure nos servi\xe7os legais no Brasil"
else{l=new A.ab(l,new C.dXj(),A.a2(l).i("ab<1,c>")).di(0)
f="Assista em "+A.k8(l,6,A.N(l).c).a5(0,", ")}e=A.d4(D.dOa,D.dAQ)
l=A.aC()
l.r=B.o.gB(0)
s.b7(e,l)
C.a4H(s,f,1.25,B.f,850,1,B.q,36,118,1122)
u=5
x=8
return A.b($.oJ().eA(0,"assets/images/logo-estudos-juridicos.webp"),$async$Nx)
case 8:r=a8
x=9
return A.b(A.A4(J.nh(J.avI(r)),!0,null,null),$async$Nx)
case 9:q=a8
x=10
return A.b(q.jt(),$async$Nx)
case 10:p=a8.b
J.bC(s.c.save())
l=A.d4(D.at2,D.dAP)
s.c.clipRRect(A.nY(l),$.o_(),!0)
l=p.c
j=p.d
i=A.aC()
i.z=B.jy
s.rh(p,new A.ac(0,0,l,j),D.at2,i)
s.c.restore()
u=2
x=7
break
case 5:u=4
a5=t.pop()
o=A.a3(a5)
n=A.al(a5)
x=7
break
case 4:x=2
break
case 7:C.a4H(s,"Estudos Jur\xeddicos",1.25,B.f,500,1,B.q,36,176,1228)
C.a4H(s,"USO PROFISSIONAL  \xb7  direitoprime.com.br",1.25,B.c6,560,1,B.q,24,176,1272)
for(a0=760,a1=0;a1<3;++a1){a2=D.ccK[a1]
a3=a2==="Android"?128:92
if(a0+a3>1008)a0=760
l=A.d4(new A.ac(a0,1240,a0+a3,1288),B.w6)
$.ar()
j=new A.cG(B.aG,B.az,B.aP,B.aS,B.aK)
j.r=B.f.j(0.14).gB(0)
s.b7(l,j)
C.a4H(s,a2,1.25,B.f,a3-20,1,B.q,24,a0+14,1250)
a0+=a3+12}x=12
return A.b(m.A1().asR(1080,1350),$async$Nx)
case 12:x=11
return A.b(a8.rL(B.F0),$async$Nx)
case 11:a4=a8
if(a4==null)throw A.y(A.aX("imagem de compartilhar vazia"))
v=J.nh(B.el.gcQ(a4))
x=1
break
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Nx,w)},
e8u(){var x,w
try{x=$.b5().b
x===$&&A.e()
return x}catch(w){return null}},
euA(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=new C.e19(),j=A.a2(d),i=j.i("V<1>"),h=i.i("L.E"),g=A.I(new A.V(d,new C.e0Z(),i),h)
B.c.bh(g,new C.e1_())
x=y.S
j=A.bV(d,0,A.cu(20,"count",x),j.c).bv(0)
x=A.bV(g,0,A.cu(20,"count",x),A.a2(g).c).bv(0)
w=A.k8(new A.V(d,new C.e10(k),i),20,h)
w=A.I(w,A.N(w).i("L.E"))
v=A.k8(new A.V(d,new C.e11(k),i),20,h)
v=A.I(v,A.N(v).i("L.E"))
u=A.k8(new A.V(d,new C.e12(k),i),20,h)
u=A.I(u,A.N(u).i("L.E"))
t=A.k8(new A.V(d,new C.e13(k),i),20,h)
t=A.I(t,A.N(t).i("L.E"))
s=A.k8(new A.V(d,new C.e14(),i),20,h)
s=A.I(s,A.N(s).i("L.E"))
r=A.k8(new A.V(d,new C.e15(),i),20,h)
r=A.I(r,A.N(r).i("L.E"))
q=A.a([new A.W("Em alta",j),new A.W("Maiores notas",x),new A.W("Criminal",w),new A.W("Tribunal e J\xfari",v),new A.W("Advocacia",u),new A.W("Direitos Humanos",t),new A.W("S\xe9ries jur\xeddicas",s),new A.W("Document\xe1rios",r)],y.X)
p=new A.ab(q,new C.e16(),y.E).di(0)
j=A.as(y.N)
for(x=d.length,o=0;o<d.length;d.length===x||(0,A.J)(d),++o)j.v(0,d[o].ay)
n=A.I(j,j.$ti.c)
B.c.ek(n)
for(j=n.length,o=0;o<n.length;n.length===j||(0,A.J)(n),++o){m=n[o]
if(p.k(0,m.toLowerCase()))continue
x=A.k8(new A.V(d,new C.e17(m),i),20,h)
l=A.I(x,A.N(x).i("L.E"))
if(l.length>=2)q.push(new A.W(m,l))}j=y._
j=A.I(new A.V(q,new C.e18(),j),j.i("L.E"))
return j},
eMY(d,e){return new C.Lr(e,d,null)},
dQL(d,e){var x=d.r
if(x.length!==0)return A.dO(A.r(e),new A.aK(B.Q,null,B.bK,B.t,A.a([C.e9d(d,e),G.brj(B.v,new C.dQM(),B.b3,new C.dQN(),!1,G.eb3(x,342),new A.z("filmes-poster-"+d.a,y.O),"Capa de "+d.c)],y.p),null),B.a0,null)
return C.e9d(d,e)},
e9d(d,e){var x,w,v,u=null,t=y.W,s=d.c,r=[A.a([B.eZ,D.aTz],t),A.a([B.oR,D.aTx],t),A.a([D.aYV,D.aTv],t),A.a([D.aVa,D.aUW],t)][B.m.a2(Math.abs(B.b.gG(s)),4)]
t=A.r(e)
x=A.ai(E.eE,1)
w=y.p
s=A.a([D.by9,B.bJ,new A.bR(1,B.ap,A.d(s,u,3,B.x,u,u,D.e8M,u,u,u),u)],w)
v=d.f
if(v.length!==0)B.c.v(s,A.a([B.ai,A.d(v,u,1,u,u,u,L.oh,u,u,u)],w))
return A.v(u,A.x(s,B.n,u,B.d,B.e,0,B.j),B.t,u,u,new A.t(u,u,x,t,u,new A.aZ(B.aI,B.b2,B.O,r,u,u),B.l),u,u,u,u,B.hd,u,u,u)},
dPQ:function dPQ(){},
dPR:function dPR(){},
vg:function vg(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dRf:function dRf(d,e){this.a=d
this.b=e},
dRh:function dRh(d){this.a=d},
dRg:function dRg(){},
z6:function z6(d,e){this.a=d
this.b=e},
DJ:function DJ(d,e,f){this.a=d
this.b=e
this.c=f},
fY:function fY(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4,a5,a6,a7,a8){var _=this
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
bzB:function bzB(){},
bzC:function bzC(){},
bzD:function bzD(){},
pa:function pa(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
btG:function btG(d){this.a=d},
btH:function btH(){},
e20:function e20(){},
dPe:function dPe(d,e,f){this.a=d
this.b=e
this.c=f},
dPf:function dPf(d,e,f){this.a=d
this.b=e
this.c=f},
dPg:function dPg(){},
dXj:function dXj(){},
e19:function e19(){},
e0Z:function e0Z(){},
e1_:function e1_(){},
e10:function e10(d){this.a=d},
e11:function e11(d){this.a=d},
e12:function e12(d){this.a=d},
e13:function e13(d){this.a=d},
e14:function e14(){},
e15:function e15(){},
e16:function e16(){},
e17:function e17(d){this.a=d},
e18:function e18(){},
Lr:function Lr(d,e,f){this.c=d
this.d=e
this.a=f},
b0B:function b0B(d,e,f,g,h){var _=this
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
dd0:function dd0(d){this.a=d},
dcS:function dcS(d){this.a=d},
dcT:function dcT(){},
dcy:function dcy(){},
dcz:function dcz(){},
dcA:function dcA(){},
dcI:function dcI(){},
dcJ:function dcJ(){},
dcK:function dcK(d,e){this.a=d
this.b=e},
dcO:function dcO(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dcL:function dcL(d){this.a=d},
dcM:function dcM(){},
dcN:function dcN(){},
dcU:function dcU(){},
dcP:function dcP(d,e,f){this.a=d
this.b=e
this.c=f},
dcD:function dcD(d,e){this.a=d
this.b=e},
dcQ:function dcQ(d,e,f){this.a=d
this.b=e
this.c=f},
dcx:function dcx(d,e){this.a=d
this.b=e},
dcw:function dcw(d,e){this.a=d
this.b=e},
dcu:function dcu(d,e){this.a=d
this.b=e},
dcv:function dcv(d,e){this.a=d
this.b=e},
dcZ:function dcZ(d,e){this.a=d
this.b=e},
dcY:function dcY(d,e){this.a=d
this.b=e},
dd_:function dd_(d,e){this.a=d
this.b=e},
dcX:function dcX(d,e){this.a=d
this.b=e},
dcW:function dcW(){},
dcV:function dcV(d,e){this.a=d
this.b=e},
dcR:function dcR(){},
dcG:function dcG(d){this.a=d},
dcF:function dcF(d,e){this.a=d
this.b=e},
dct:function dct(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dcs:function dcs(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dco:function dco(d){this.a=d},
dcp:function dcp(d){this.a=d},
dcq:function dcq(d,e){this.a=d
this.b=e},
dcn:function dcn(d,e){this.a=d
this.b=e},
dcr:function dcr(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dcm:function dcm(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dcl:function dcl(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dck:function dck(){},
dcC:function dcC(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dcB:function dcB(){},
dcE:function dcE(d){this.a=d},
dcH:function dcH(d,e){this.a=d
this.b=e},
aiy:function aiy(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
dQN:function dQN(){},
dQM:function dQM(){},
To:function To(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aPc:function aPc(){var _=this
_.e=_.d=$
_.c=_.a=null},
ca8:function ca8(d,e){this.a=d
this.b=e},
cai:function cai(d){this.a=d},
cak:function cak(d){this.a=d},
caj:function caj(d,e){this.a=d
this.b=e},
cao:function cao(d){this.a=d},
cah:function cah(d){this.a=d},
cap:function cap(d,e){this.a=d
this.b=e},
caq:function caq(d){this.a=d},
car:function car(d){this.a=d},
cas:function cas(d){this.a=d},
cat:function cat(d,e){this.a=d
this.b=e},
cau:function cau(d,e){this.a=d
this.b=e},
cal:function cal(d,e){this.a=d
this.b=e},
cav:function cav(){},
can:function can(){},
cam:function cam(d){this.a=d},
cag:function cag(){},
ca7:function ca7(d,e){this.a=d
this.b=e},
ca6:function ca6(d,e,f){this.a=d
this.b=e
this.c=f},
ca3:function ca3(d){this.a=d},
ca4:function ca4(){},
ca5:function ca5(d,e){this.a=d
this.b=e},
caa:function caa(d,e){this.a=d
this.b=e},
cad:function cad(){},
cae:function cae(d,e){this.a=d
this.b=e},
caf:function caf(d,e,f){this.a=d
this.b=e
this.c=f},
ca9:function ca9(){},
cab:function cab(d,e){this.a=d
this.b=e},
cac:function cac(d,e){this.a=d
this.b=e},
a3i:function a3i(d,e,f){this.c=d
this.d=e
this.a=f},
cH5:function cH5(){},
cH6:function cH6(d){this.a=d},
cH7:function cH7(d){this.a=d},
etQ(d){var x=null,w=G.dTp(d)
if(w!=null)return new A.C5(new A.DI(w,x,x),780,x,!1)
return new A.C5(new A.pe(d,1,x,B.cm),780,x,!1)}},D,G,A3,L,K,O,H,A4,A5,A6,P,A7,A8,A9,Q,Aa,Ab,Ac,R,Ad,Ae,Af,S,T,U,Ag,V,Ah,F,M,Ai,N,Aj,Ak,W,Al,Am,An,Ao,Ap,X,Aq,Ar,Y,Z,As,At,Au,Av,Aw,A_,Ax
J=c[1]
A=c[0]
B=c[2]
E=c[777]
I=c[763]
A0=c[793]
A1=c[780]
A2=c[781]
C=a.updateHolder(c[25],C)
D=c[776]
G=c[104]
A3=c[547]
L=c[426]
K=c[437]
O=c[782]
H=c[785]
A4=c[787]
A5=c[435]
A6=c[323]
P=c[428]
A7=c[423]
A8=c[525]
A9=c[779]
Q=c[792]
Aa=c[145]
Ab=c[789]
Ac=c[177]
R=c[592]
Ad=c[778]
Ae=c[431]
Af=c[664]
S=c[490]
T=c[306]
U=c[459]
Ag=c[284]
V=c[594]
Ah=c[593]
F=c[444]
M=c[439]
Ai=c[462]
N=c[489]
Aj=c[436]
Ak=c[784]
W=c[548]
Al=c[615]
Am=c[790]
An=c[786]
Ao=c[735]
Ap=c[794]
X=c[430]
Aq=c[791]
Ar=c[788]
Y=c[347]
Z=c[783]
As=c[217]
At=c[648]
Au=c[374]
Av=c[660]
Aw=c[272]
A_=c[402]
Ax=c[570]
C.vg.prototype={
gack(){switch(this.b){case"gratis":var x="Gr\xe1tis"
break
case"anuncios":x="Gr\xe1tis com an\xfancios"
break
case"aluguel":x="Alugar"
break
case"compra":x="Comprar"
break
default:x="Inclu\xeddo na assinatura"
break}return x},
cad(d,e){var x,w=this.d
if(w.length!==0)return w
x=C.f4h(this.a,d)
if(x.length!==0)return x
if(e.length!==0)return e
return"https://br.justwatch.com/br/busca?q="+A.hV(1,B.b.q(d),B.aY,!0)},
aJ(){var x,w=this,v=A.K(y.N,y.z)
v.n(0,"nome",w.a)
v.n(0,"tipo",w.b)
x=w.c
if(x.length!==0)v.n(0,"logo_url",x)
x=w.d
if(x.length!==0)v.n(0,"url",x)
x=w.e
if(x.length!==0)v.n(0,"android_url",x)
x=w.f
if(x.length!==0)v.n(0,"ios_url",x)
return v}}
C.z6.prototype={
P(){return"StatusFilme."+this.b}}
C.DJ.prototype={
aJ(){var x,w=A.K(y.N,y.z)
w.n(0,"nome",this.a)
x=this.b
if(x.length!==0)w.n(0,"personagem",x)
x=this.c
if(x.length!==0)w.n(0,"foto_url",x)
return w}}
C.fY.prototype={
gdz(){var x,w=this.at
if(w<=0)return""
x=B.m.ai(w,60)
w=""+B.m.a2(w,60)
return x>0?""+x+"h "+w+"min":w+"min"},
aJ(){var x,w=this,v=w.CW,u=A.a2(v).i("ab<1,X<c,@>>")
v=A.I(new A.ab(v,new C.bzC(),u),u.i("at.E"))
u=w.cx
x=A.a2(u).i("ab<1,X<c,@>>")
u=A.I(new A.ab(u,new C.bzD(),x),x.i("at.E"))
x=y.N
return A.a6(["id",w.a,"tipo",w.b,"titulo",w.c,"titulo_original",w.d,"sinopse",w.e,"ano",w.f,"nota",w.as,"duracao_min",w.at,"poster_url",w.r,"backdrop_url",w.w,"trailer_youtube_id",w.x,"generos",w.ax,"categorias_juridicas",w.ay,"porque_assistir",w.y,"elenco",w.ch,"elenco_json",v,"providers",u,"onde_assistir_url",w.z,"providers_atualizado_em",w.Q,"beneficios_estudante",w.cy,"temas_estudo",w.db,"diretor",w.fx,"classificacao_indicativa",w.fy,"temporadas",w.id,"episodios",w.k1,"detalhes_api_json",A.a6(["nota_critica",w.k2,"data_lancamento",w.go,"redes",w.dx,"semelhantes",w.dy,"premios",w.fr],x,y.K)],x,y.z)},
gaq(){return this.c}}
C.pa.prototype={
UO(d,e,f,g,h){var x=this,w=g==null?x.a:g,v=f==null?x.b:f,u=h==null?x.c:h,t=d==null?x.d:d
return new C.pa(w,v,u,t,e==null?x.e:e)},
c2Y(d){var x=null
return this.UO(x,d,x,x,x)},
c35(d){var x=null
return this.UO(x,x,d,x,x)},
c2j(d){var x=null
return this.UO(d,x,x,x,x)},
c3b(d){var x=null
return this.UO(x,x,x,x,d)},
c3J(d,e){return this.UO(null,null,d,e,null)},
aJ(){var x=this
return A.a6(["s",x.a.b,"p",x.b,"t",x.c,"e",x.d,"n",x.e],y.N,y.z)}}
C.Lr.prototype={
J(){var x=y.N,w=new A.z7()
$.Al()
w.ha(0)
return new C.b0B(D.Qh,A.K(x,y.G),A.as(x),A.as(x),w)}}
C.b0B.prototype={
gaes(){var x=this.w
if(x===$){x=this.a.d
x=this.w=x==null?"descobrir":x}return x},
a1(){this.a7()
this.Qs()
$.aM.p1$.push(new C.dd0(this))},
Jd(){return this.bMN()},
bMN(){var x=0,w=A.m(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Jd=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:g={}
f=A.a([],y.s)
for(t=u.d,s=t.length,r=u.Q,q=0;q<t.length;t.length===s||(0,A.J)(t),++q){p=G.euZ(t[q].r)
if(p.length===0||!r.E(0,p))continue
f.push(p)
if(f.length>=24)break}o=g.a=0
t=y.b,s=y.N,r=y.m,n=y.T
case 3:if(!(o<f.length)){x=5
break}if(u.c==null){x=1
break}m=new A.iX(f,o,null,r)
m.nf(f,o,null,s)
l=m.ja(0,6)
m=A.a([],n)
for(k=l.$ti,j=new A.b9(l,l.gD(0),k.i("b9<at.E>")),k=k.i("at.E");j.t();){i=j.d
i=G.eb3(i==null?k.a(i):i,342)
h=u.c
h.toString
m.push(A.a5e(i,h,null).b9(new C.dcS(g),t).c4(new C.dcT()))}x=6
return A.b(A.eG(m,!1,t),$async$Jd)
case 6:case 4:o+=6
x=3
break
case 5:case 1:return A.k(v,w)}})
return A.l($async$Jd,w)},
Qs(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g
var $async$Qs=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.bj(),$async$Qs)
case 7:r=e
k=r.fh("tematica_favoritos_local_v1")
if(k==null)k=A.a([],y.s)
s.f=A.ho(k,A.a2(k).c)
q=A.bh(J.w(r.a,"filmes_juridicos_marcas_v1"))
if(q!=null&&q.length!==0){p=y.P.a(B.R.bx(0,q,null))
s.e=J.mD(p,new C.dcy(),y.N,y.G)}o=A.bh(J.w(r.a,"tematica_obras_cache_v3"))
if(o!=null&&o.length!==0){k=J.dB(y.j.a(B.R.bx(0,o,null)),y.P)
k=new A.ab(k,C.esd(),A.N(k).i("ab<b7.E,fY>")).bK(0,new C.dcz())
j=A.I(k,k.$ti.i("L.E"))
n=j
if(J.aq(n)!==0)s.d=C.et4(n)}u=2
x=6
break
case 4:u=3
g=t.pop()
m=A.a3(g)
l=A.al(g)
x=6
break
case 3:x=2
break
case 6:if(s.c!=null)s.l(new C.dcA())
if(s.c!=null)s.Jd()
s.awY()
h=C.e8u()
if(h==null){x=1
break}x=8
return A.b(A.eG(A.a([s.Hq(h),s.C0(h)],y.M),!1,y.H),$async$Qs)
case 8:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Qs,w)},
Hq(d){return this.bm7(d)},
bm7(d){var x=0,w=A.m(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m,l,k,j
var $async$Hq=A.i(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.b(d.a3("tematica_juridica_obras").aB(0,"*").bH(500).aH(0,B.bf),$async$Hq)
case 6:s=f
n=J.dB(s,y.P)
n=new A.ab(n,C.esd(),A.N(n).i("ab<b7.E,fY>")).bK(0,new C.dcI())
m=A.I(n,n.$ti.i("L.E"))
r=m
x=J.aq(r)!==0?7:8
break
case 7:x=9
return A.b(A.bj(),$async$Hq)
case 9:q=f
n=r
l=A.a2(n).i("ab<1,X<c,@>>")
n=A.I(new A.ab(n,new C.dcJ(),l),l.i("at.E"))
x=10
return A.b(q.aW("String","tematica_obras_cache_v3",B.R.bn(n,null)),$async$Hq)
case 10:if(t.c!=null){t.l(new C.dcK(t,r))
t.Jd()
t.awY()}case 8:v=1
x=5
break
case 3:v=2
j=u.pop()
p=A.a3(j)
o=A.al(j)
x=5
break
case 2:x=1
break
case 5:return A.k(null,w)
case 1:return A.j(u.at(-1),w)}})
return A.l($async$Hq,w)},
C0(d){return this.bm8(d)},
bm8(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$C0=A.i(function(e,a0){if(e===1){t.push(a0)
x=u}for(;;)switch(x){case 0:u=4
k={}
j=d.gaO().e.a
j=j==null?null:j.r
r=j==null?null:j.a
if(r==null){x=1
break}x=7
return A.b(d.a3("tematica_favoritos").aB(0,"obra_id").ab("user_id",r),$async$C0)
case 7:q=a0
x=8
return A.b(d.a3("tematica_watchlist").aB(0,"obra_id").ab("user_id",r),$async$C0)
case 8:p=a0
k.a=B.d5
u=10
f=k
x=13
return A.b(d.a3("tematica_progresso").aB(0,"obra_id,status,progresso,temporada,episodio,minha_nota").ab("user_id",r),$async$C0)
case 13:f.a=a0
u=4
x=12
break
case 10:u=9
h=t.pop()
o=A.a3(h)
n=A.al(h)
x=12
break
case 9:x=4
break
case 12:if(s.c==null){x=1
break}s.l(new C.dcO(k,s,q,p))
x=14
return A.b(s.zj(),$async$C0)
case 14:u=2
x=6
break
case 4:u=3
g=t.pop()
m=A.a3(g)
l=A.al(g)
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$C0,w)},
IQ(d){var x=this.e.h(0,d.a)
return x==null?D.d8M:x},
zj(){var x=0,w=A.m(y.H),v=this,u,t
var $async$zj=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:x=2
return A.b(A.bj(),$async$zj)
case 2:u=e
t=v.e
x=3
return A.b(u.aW("String","filmes_juridicos_marcas_v1",B.R.bn(t.rs(t,new C.dcU(),y.N,y.P),null)),$async$zj)
case 3:t=v.f
t=A.I(t,A.N(t).c)
x=4
return A.b(u.aW("StringList","tematica_favoritos_local_v1",t),$async$zj)
case 4:return A.k(null,w)}})
return A.l($async$zj,w)},
Cd(d,e){return this.bqH(d,e)},
bqH(d,e){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Cd=A.i(function(a0,a1){if(a0===1){t.push(a1)
x=u}for(;;)switch(x){case 0:s.l(new C.dcP(s,d,e))
x=3
return A.b(s.zj(),$async$Cd)
case 3:n=d.a
m=e.a
l=m.b
Aw.Ab("filmes-juridicos",n+":"+l,0)
u=5
r=C.e8u()
k=r
if(k==null)j=null
else{k=k.gaO().e.a
k=k==null?null:k.r
j=k==null?null:k.a}q=j
if(r==null||q==null||B.b.S(n,"reserva-")){x=1
break}x=m===D.An?8:10
break
case 8:m=y.N
x=11
return A.b(r.a3("tematica_watchlist").MG(A.a6(["user_id",q,"obra_id",n],m,m)),$async$Cd)
case 11:x=9
break
case 10:x=12
return A.b(r.a3("tematica_watchlist").hv(0).ab("user_id",q).ab("obra_id",n),$async$Cd)
case 12:case 9:m=r.a3("tematica_progresso")
k=B.k.K(e.b,0,1)
i=e.c
if(i<1)i=1
h=e.d
if(h<1)h=1
x=13
return A.b(m.MG(A.a6(["user_id",q,"obra_id",n,"status",l,"progresso",k,"temporada",i,"episodio",h,"minha_nota",B.m.K(e.e,0,5)],y.N,y.K)),$async$Cd)
case 13:u=2
x=7
break
case 5:u=4
f=t.pop()
p=A.a3(f)
o=A.al(f)
x=7
break
case 4:x=2
break
case 7:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Cd,w)},
Ib(d){return this.bg2(d)},
bg2(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$Ib=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:s.l(new C.dcD(s,d))
x=3
return A.b(s.zj(),$async$Ib)
case 3:u=5
r=C.e8u()
n=r
if(n==null)m=null
else{n=n.gaO().e.a
n=n==null?null:n.r
m=n==null?null:n.a}q=m
if(r==null||q==null||B.b.S(d.a,"reserva-")){x=1
break}n=d.a
x=s.f.k(0,n)?8:10
break
case 8:l=y.N
x=11
return A.b(r.a3("tematica_favoritos").MG(A.a6(["user_id",q,"obra_id",n],l,l)),$async$Ib)
case 11:x=9
break
case 10:x=12
return A.b(r.a3("tematica_favoritos").hv(0).ab("user_id",q).ab("obra_id",n),$async$Ib)
case 12:case 9:u=2
x=7
break
case 5:u=4
j=t.pop()
p=A.a3(j)
o=A.al(j)
x=7
break
case 4:x=2
break
case 7:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Ib,w)},
gbuk(){var x,w,v,u,t=A.as(y.N)
for(x=this.d,w=x.length,v=0;v<x.length;x.length===w||(0,A.J)(x),++v)t.v(0,x[v].ay)
u=A.I(t,t.$ti.c)
B.c.ek(u)
return u},
aIl(d){var x=B.b.q(this.r),w=this.d,v=A.a2(w).i("V<1>")
x=A.I(new A.V(w,new C.dcQ(this,d,x.toLowerCase()),v),v.i("L.E"))
return x},
awY(){var x,w,v,u=this,t=u.a.c,s=t==null?null:B.b.q(t)
if(s==null)s=""
if(u.x||s.length===0||u.c==null)return
for(t=u.d,x=t.length,w=0;w<x;++w){v=t[w]
if(v.a===s){u.x=!0
$.aM.p1$.push(new C.dcx(u,v))
return}}},
Ia(d){return this.bdl(d)},
bdl(d){var x=0,w=A.m(y.H),v=this,u,t
var $async$Ia=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:t=v.c
t.toString
u=A.bn(new C.dcw(v,d),null,y.z)
x=2
return A.b(A.af(t,!1).al(u),$async$Ia)
case 2:return A.k(null,w)}})
return A.l($async$Ia,w)},
A(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=y.l,m=A.ad(d,B.X,n).w.a.a>=1024,l=m?32:16,k=p.aIl(p.gaes()),j=p.d,i=j.length===0?o:B.c.gN(j),h=m?0:A.ad(d,B.bw,n).w.r.b,g=m?225:250+h
n=m?g:g-32
j=y.p
n=A.a([new A.B(new A.P(0,n,0,0),p.bkm(m),o),p.bKK(d,i,m,h)],j)
x=A.dp(A.F(A.a([p.O5("descobrir",A7.OW,"Descobrir"),p.O5("quero",B.d8,"Quero ver"),p.O5("assistindo",B.dt,"Assistindo"),p.O5("visto",B.d0,"J\xe1 vi"),p.O5("favoritos",B.ci,"Favoritos")],j),B.i,o,B.d,B.e,0,o),o,B.E,o,o,o,o,!1,B.a9)
w=A.a([],j)
for(v=0;v<4;++v){u=D.cvI[v]
w.push(new A.B(X.iO,p.aAM(u.b,p.y===u.a,new C.dcZ(p,u),!0),o))}for(t=p.gbuk(),s=t.length,v=0;v<t.length;t.length===s||(0,A.J)(t),++v){r=t[v]
w.push(new A.B(X.iO,p.aAM(r,p.z===r,new C.dd_(p,r),!0),o))}n=A.a([new A.aK(B.Q,o,B.Y,B.h,n,o),new A.B(new A.P(l,16,l,0),A.x(A.a([x,B.J,A.dp(A.F(w,B.i,o,B.d,B.e,0,o),o,B.E,o,o,o,o,!1,B.a9)],j),B.n,o,B.d,B.e,0,B.j),o)],j)
if(k.length===0){j=A.r(20)
n.push(new A.B(new A.P(l,24,l,0),A.v(o,D.b_s,B.h,o,o,new A.t(B.y,o,A.ai(E.eE,1),j,o,o,B.l),o,o,o,o,B.lq,o,o,1/0),o))}else if(p.gaes()==="descobrir"&&B.b.q(p.r).length===0&&p.y==="todos"&&p.z==null){j=A.a([],j)
for(x=C.euA(k),w=x.length,v=0;v<x.length;x.length===w||(0,A.J)(x),++v){q=x[v]
j.push(p.alN(q.a,q.b,l))}B.c.v(n,j)}else n.push(p.alN(B.b.q(p.r).length!==0?"Resultados":"Sua lista",k,l))
return A.bD(o,B.L,A.bu(!0,o,n,o,o,W.yf,o,o,B.B,!1),o,o,o)},
alN(d,e,f){var x=null
return new A.B(Ad.a0M,A.x(A.a([new A.B(new A.P(f,0,f,0),A.d(d,x,x,x,x,x,M.fl,x,x,x),x),B.z,new A.a9(x,259,T.h2(!0,180,x,new C.dcV(this,e),J.aq(e),x,new A.P(f,0,0,0),B.ep,x,B.a9,new C.dcW(),!1),x)],y.p),B.n,x,B.d,B.e,0,B.j),new A.z("filmes-secao-"+d,y.O))},
bKK(d,e,f,g){var x,w,v,u,t,s,r,q,p=null,o="PlayfairDisplay"
if(e==null)x=""
else{w=e.w
x=w.length!==0?w:e.r}w=f?225:250+g
v=y.p
u=A.a([],v)
if(x.length!==0)u.push(A.cN(0,new A.qx(G.brj(D.WE,new C.dcR(),B.b3,p,!0,C.etQ(x),D.ffI,p),D.WE,!0,p),p,0,0,0))
u.push(D.dAe)
u.push(D.dzS)
t=f?32:16
s=f?32:16
r=this.azh(d)
q=A.d("Filmes",p,p,p,p,p,A.ae(p,p,B.f,p,p,p,p,p,o,p,p,f?32:28,p,p,B.q,p,1.02,!0,p,p,p,p,p,A9.abm,p,p),p,p,p)
u.push(A.cN(0,new A.B(new A.P(t,12+g,s,20),A.x(A.a([r,B.bJ,q,A.d("Jur\xeddicos",p,p,p,p,p,A.ae(p,p,D.aV8,p,p,p,p,p,o,p,p,f?34:30,B.bG,p,B.q,p,1.02,!0,p,p,p,p,p,D.cZ1,p,p),p,p,p),B.M,D.eul],v),B.n,p,B.d,B.e,0,B.j),p),p,0,0,0))
return A.v(p,new A.aK(B.Q,p,B.Y,B.t,u,p),B.a0,p,p,D.aKd,p,w,D.fha,p,p,p,p,p)},
bkm(d){var x,w=null,v=A.ae(w,w,B.f.j(0.72),w,w,w,w,w,w,w,w,14,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),u=A.v(w,A1.ve,B.h,w,w,B.i9,w,40,w,B.DG,w,w,w,40),t=new A.a9(w,60,A.d5(w,B.u,!1,w,!0,B.t,w,A.d7(),w,w,w,w,w,w,2,A.en(w,new A.cb(4,A.r(999),new A.av(B.f.j(0.15),1,B.D,-1)),w,B.fT,w,w,w,w,!0,new A.cb(4,A.r(999),new A.av(B.f.j(0.15),1,B.D,-1)),w,w,w,w,w,A2.qB,!0,w,w,w,w,new A.cb(4,A.r(999),O.Xe),w,w,w,w,w,w,w,w,v,"Buscar filme, s\xe9rie ou tema jur\xeddico",w,w,w,w,w,w,w,w,w,w,!0,!0,!1,w,u,w,w,w,w,w,w,w,w,w,w,w,w,w),B.E,!0,w,w,!0,w,!1,w,B.aT,w,w,w,D.fiS,w,w,w,w,w,1,w,w,!1,"\u2022",w,new C.dcG(this),w,w,w,!1,w,w,!1,w,!0,w,B.ao,w,w,w,w,w,w,w,w,w,w,w,B.l5,!0,B.ag,w,B.b0,w,w,w,w),w)
v=d?B.cK:B.fd
u=d?B.uI:B.ys
x=y.p
return A.v(w,new A.aK(B.Q,w,B.Y,B.t,A.a([Z.arX,new A.B(u,d?A.F(A.a([D.baP,B.ew,new A.a9(520,w,t,w)],x),B.i,w,B.d,B.e,0,w):A.x(A.a([D.epL,B.a_,t],x),B.i,w,B.d,B.e,0,B.j),w)],x),w),B.a0,w,w,new A.t(w,w,w,v,w,B.z3,B.l),w,w,D.flQ,w,w,w,w,w)},
bcT(d,e,f){var x,w={}
w.a=""
x=this.c
x.toString
A.af(x,!1).al(A.bn(new C.dct(w,this,d,e,f),new A.fB("/filmes-juridicos/"+d,null),y.z))},
O5(d,e,f){var x,w,v=null,u=this.gaes()===d,t=u?1.15:1
t=Ac.aDP(new C.dcB(),v,A.am(e,u?B.o:B.f_,v,v,v,28),t)
x=u?B.f:B.cb
x=A.d(f,v,v,v,v,v,A.ae(v,v,x,v,v,v,v,v,v,v,v,12.5,v,v,B.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)
w=u?B.o:B.K
return A.ca(B.bs,new A.B(D.b5p,A.x(A.a([t,Y.fk,x,B.ai,A.v(v,v,B.h,v,v,new A.t(w,v,v,A.r(999),v,v,B.l),v,3,v,v,v,v,v,34)],y.p),B.i,v,B.d,B.e,0,B.j),v),B.E,!1,new A.z("filmes-acao-"+d,y.O),v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,new C.dcC(this,d,e,f),v,v,v,v,v,v,v,v,v,v,v,!1,B.at)},
azh(d){return new A.dV(new C.dcE(d),"Voltar",null)},
aAM(d,e,f,g){var x,w=null,v=e?B.o:B.y,u=A.r(999),t=A.ai(e?B.o:E.eE,1)
if(e)x=B.f
else x=B.cb
return A.ca(w,A.v(w,A.d(d,w,w,w,w,w,A.ae(w,w,x,w,w,w,w,w,w,w,w,13,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.h,w,w,new A.t(v,w,t,u,w,w,B.l),w,w,w,w,Al.nJ,w,w,w),B.E,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w,w,w,w,w,!1,B.at)},
blB(d){return new C.aiy(d,this.IQ(d),this.f.k(0,d.a),new C.dcH(this,d),null)}}
C.aiy.prototype={
A(d){var x,w,v,u,t=this,s=null,r="Document\xe1rio",q=t.c,p=q.a,o=y.O,n=y.p,m=A.a([A.cN(0,C.dQL(q,16),s,0,0,0)],n),l=q.as
if(l>0){x=B.C.j(0.65)
w=A.r(999)
m.push(A.b8(s,A.v(s,A.F(A.a([D.bu1,Ak.TN,A.d(B.k.aZ(l,1),s,s,s,s,s,U.lN,s,s,s)],n),B.i,s,B.d,B.F,0,s),B.h,s,s,new A.t(x,s,s,w,s,s,B.l),s,s,s,s,D.b9i,s,s,s),s,s,8,s,8,s))}if(t.e)m.push(D.dA5)
l=t.d
x=l.a
if(x!==D.wp){w=x===D.wq&&q.b!=="tv"?16:8
v=B.o.j(0.92)
u=A.r(999)
m.push(A.b8(w,A.v(s,A.d(C.ejP(x),s,1,B.x,s,s,U.lN,B.I,s,s),B.h,s,s,new A.t(v,s,s,u,s,s,B.l),s,s,s,s,D.b9u,s,s,s),s,s,8,8,s,s))}x=x===D.wq
if(x&&q.b!=="tv")m.push(A.b8(8,Aa.a6F(4,B.o,B.o,B.cH,!1,B.k.K(l.b,0,1)),s,s,8,8,s,s))
w=A.d(q.c,s,2,B.x,s,s,Ax.B1,s,s,s)
if(B.c.k(q.ay,r))v=r
else v=q.b==="tv"?"S\xe9rie":"Filme"
v=A.a([v],y.s)
u=q.f
if(u.length!==0)v.push(u)
if(x&&q.b==="tv")v.push("T"+l.c+" E"+l.d)
return A.ca(s,new A.a9(132,259,A.x(A.a([new A.a9(132,198,new A.aK(B.Q,s,B.Y,B.t,m,s),new A.z("filmes-capa-"+p,o)),B.M,new A.a9(s,34,w,s),B.cz,new A.a9(s,16,A.d(B.c.a5(v," \xb7 "),s,1,B.x,s,s,D.ecM,s,s,s),s)],n),B.n,s,B.d,B.e,0,B.j),s),B.E,!1,new A.z("filmes-card-"+p,o),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,t.f,s,s,s,s,s,s,s,s,s,s,s,!1,B.at)},
grv(){return this.c}}
C.To.prototype={
J(){return new C.aPc()},
ccl(d){return this.f.$1(d)},
cc3(){return this.r.$0()},
grv(){return this.c}}
C.aPc.prototype={
goe(){var x=this.d
return x===$?this.d=this.a.d:x},
gahr(){var x=this.e
return x===$?this.e=this.a.e:x},
Qt(d){this.l(new C.ca8(this,d))
this.a.ccl(d)},
A(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g="Document\xe1rio",f="count",e=i.a.c,d=A.ad(a2,B.X,y.l).w.a.a>=1024?56:20,a0=e.w,a1=a0.length===0
if(!a1||e.r.length!==0)a0=G.brj(D.aCj,new C.cai(e),B.b3,h,!1,C.etQ(!a1?a0:e.r),h,h)
else a0=C.e9d(e,0)
a1=A.cN(0,new A.c8(new A.t(h,h,h,h,h,new A.aZ(B.aQ,B.aW,B.O,A.a([B.C.j(0.15),B.L],y.W),h,h),B.l),B.ax,h,h),h,0,0,0)
x=e.c
w=A.b4(h,!0,h,A.ca(h,A.v(h,D.bB5,B.h,h,h,new A.t(B.C.j(0.45),h,A.ai(B.f.j(0.2),1),h,h,h,B.af),h,48,h,h,h,h,h,48),B.E,!1,D.fnz,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.caj(i,e),h,h,h,h,h,h,h,h,h,h,h,!1,B.at),!1,h,h,h,h,!1,h,!1,h,h,h,h,h,h,h,h,h,h,h,h,"Compartilhar "+x,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.S,h)
v=B.C.j(0.45)
u=A.ai(B.f.j(0.2),1)
t=i.gahr()?B.dr:B.ci
s=y.p
u=A.a([new A.a9(1/0,300,a0,h),a1,new A.B(new A.P(d,16,d,0),A.F(A.a([new A.dV(new C.cak(a2),"Voltar",h),B.bJ,w,B.ah,A.ca(h,A.v(h,A.am(t,i.gahr()?B.o:B.f,h,h,h,h),B.h,h,h,new A.t(v,h,u,h,h,h,B.af),h,48,h,h,h,h,h,48),B.E,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.cao(i),h,h,h,h,h,h,h,h,h,h,h,!1,B.at)],s),B.i,h,B.d,B.e,0,h),h)],s)
v=C.dQL(e,14)
t=A.a([A.d(x,h,h,h,h,h,D.ecS,h,h,h)],s)
a0=e.d
if(a0.length!==0&&a0!==x)B.c.v(t,A.a([B.aa,A.d(a0,h,h,h,h,h,K.j9,h,h,h)],s))
t.push(B.a_)
a0=e.ay
if(B.c.k(a0,g))a1=g
else a1=e.b==="tv"?"S\xe9rie":"Filme"
a1=A.a([i.tq(a1)],s)
w=e.f
if(w.length!==0)a1.push(i.tq(w))
if(e.gdz().length!==0)a1.push(i.tq(e.gdz()))
w=e.as
if(w>0)a1.push(i.tq("\u2605 "+B.k.aZ(w,1)))
for(w=a0.length,r=0;r<a0.length;a0.length===w||(0,A.J)(a0),++r){q=new A.ao(999,999)
p=new A.av(E.eE,1,B.D,-1)
a1.push(A.v(h,A.d(a0[r],h,h,h,h,h,H.oi,h,h,h),B.h,h,h,new A.t(B.y,h,new A.br(p,p,p,p),new A.aD(q,q,q,q),h,h,B.l),h,h,h,h,I.fw,h,h,h))}for(a0=e.ax,w=y.S,a0=A.bV(a0,0,A.cu(3,f,w),A.a2(a0).c),q=a0.$ti,a0=new A.b9(a0,a0.gD(0),q.i("b9<at.E>")),q=q.i("at.E");a0.t();){o=a0.d
if(o==null)o=q.a(o)
n=new A.ao(999,999)
p=new A.av(E.eE,1,B.D,-1)
a1.push(A.v(h,A.d(o,h,h,h,h,h,H.oi,h,h,h),B.h,h,h,new A.t(B.y,h,new A.br(p,p,p,p),new A.aD(n,n,n,n),h,h,B.l),h,h,h,h,I.fw,h,h,h))}t.push(A.cH(B.aH,a1,B.b1,h,8,8))
a0=A.F(A.a([new A.a9(104,156,v,h),B.ew,A.a1(A.x(t,B.n,h,B.d,B.e,0,B.j),1)],s),B.n,h,B.d,B.e,0,h)
a1=A.a([],s)
for(v=[D.An,D.wq,D.Ao],t=v.length,r=0;r<t;++r){m=v[r]
q=m===D.Ao?0:8
l=i.d
if(l===$){l=i.d=i.a.d
k=l}else k=l
o=l.a===m?B.o:B.y
n=new A.ao(16,16)
p=new A.av(k.a===m?B.o:E.eE,1,B.D,-1)
a1.push(new A.aQ(1,B.P,new A.B(new A.P(0,0,q,0),A.ca(h,A.v(h,A.x(A.a([A.am(C.eLU(m),B.f,h,h,h,22),Y.fk,A.d(C.ejP(m),h,h,h,h,h,B.iC,B.I,h,h)],s),B.i,h,B.d,B.e,0,B.j),B.h,h,h,new A.t(o,h,new A.br(p,p,p,p),new A.aD(n,n,n,n),h,h,B.l),h,h,h,h,O.a1Y,h,h,h),B.E,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.cap(i,m),h,h,h,h,h,h,h,h,h,h,h,!1,B.at),h),h))}a0=A.a([a0,B.cS,A.F(a1,B.i,h,B.d,B.e,0,h)],s)
if(i.goe().a===D.wq){a1=A.a([B.aR,new A.B(B.bm,A.d("Seu progresso",h,h,h,h,h,F.cJ,h,h,h),h)],s)
if(e.b==="tv")a1.push(A.F(A.a([A.a1(i.aBz("Temporada",i.goe().c,new C.caq(i)),1),B.U,A.a1(i.aBz("Epis\xf3dio",i.goe().d,new C.car(i)),1)],s),B.i,h,B.d,B.e,0,h))
else B.c.v(a1,A.a([A.afg(B.o,h,E.eE,h,h,1,0,h,new C.cas(i),B.k.K(i.goe().b,0,1)),A.d(""+B.k.a6(i.goe().b*100)+"% assistido",h,h,h,h,h,K.j9,h,h,h)],s))
B.c.v(a0,a1)}a0.push(B.aR)
a0.push(new A.B(B.bm,A.d("Sua nota",h,h,h,h,h,F.cJ,h,h,h),h))
a1=A.a([],s)
for(j=1;j<=5;++j){l=i.d
a1.push(A.bd(h,h,h,h,A.am(j<=(l===$?i.d=i.a.d:l).e?R.hU:Ah.jC,B.ar,h,h,h,30),h,h,new C.cat(i,j),h,h,h,"Dar nota "+j+" de 5",h))}a0.push(A.F(a1,B.i,h,B.d,B.e,0,h))
a1=e.e
if(a1.length!==0)B.c.v(a0,A.a([B.a8,new A.B(B.bm,A.d("Sinopse",h,h,h,h,h,F.cJ,h,h,h),h),A.d(a1,h,h,h,h,h,D.UF,h,h,h)],s))
a1=e.y
if(a1.length!==0)B.c.v(a0,A.a([B.aR,new A.B(B.bm,A.d("Por que assistir",h,h,h,h,h,F.cJ,h,h,h),h),A.d(a1,h,4,B.x,h,h,D.UF,h,h,h),B.z,A.b4(h,!0,h,A.ca(h,A.v(h,D.dPV,B.h,h,h,new A.t(B.o,h,h,A.r(999),h,h,B.l),h,h,h,h,At.a1t,h,h,h),B.E,!1,D.ffb,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.cau(i,e),h,h,h,h,h,h,h,h,h,h,h,!1,B.at),!1,h,h,h,h,!1,h,!1,h,h,h,h,h,h,h,h,h,h,h,h,"Ver tudo sobre por que assistir "+x,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.S,h)],s))
a1=e.cy
if(a1.length!==0){x=A.a([B.aR,new A.B(B.bm,A.d("O que voc\xea ganha como estudante de Direito",h,h,h,h,h,F.cJ,h,h,h),h)],s)
for(v=a1.length,r=0;r<a1.length;a1.length===v||(0,A.J)(a1),++r)x.push(new A.B(B.bm,A.F(A.a([D.btI,B.ah,new A.aQ(1,B.P,A.d(a1[r],h,h,h,h,h,D.ec2,h,h,h),h)],s),B.n,h,B.d,B.e,0,h),h))
B.c.v(a0,x)}a1=e.db
if(a1.length!==0){x=A.d("Temas para estudar depois",h,h,h,h,h,F.cJ,h,h,h)
v=A.a([],s)
for(t=a1.length,r=0;r<a1.length;a1.length===t||(0,A.J)(a1),++r){q=new A.ao(999,999)
p=new A.av(E.eE,1,B.D,-1)
v.push(A.v(h,A.d(a1[r],h,h,h,h,h,H.oi,h,h,h),B.h,h,h,new A.t(B.y,h,new A.br(p,p,p,p),new A.aD(q,q,q,q),h,h,B.l),h,h,h,h,I.fw,h,h,h))}B.c.v(a0,A.a([B.a_,new A.B(B.bm,x,h),A.cH(B.aH,v,B.b1,h,8,8)],s))}a1=e.x
if(a1.length!==0)B.c.v(a0,A.a([B.bp,new A.B(B.bm,A.d("Trailer",h,h,h,h,h,F.cJ,h,h,h),h),A.ca(h,A.dO(A.r(18),new A.aK(B.v,h,B.Y,B.t,A.a([A.i_("https://img.youtube.com/vi/"+a1+"/hqdefault.jpg",B.v,960,new C.cav(),B.b3,!1,210,h,h,h,h,B.cm,1/0),A.v(h,D.bxc,B.h,h,h,B.i9,h,68,h,h,h,h,h,68)],s),h),B.a0,h),B.E,!1,D.fg5,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.cal(i,e),h,h,h,h,h,h,h,h,h,h,h,!1,B.at)],s))
a1=e.fx
x=a1.length===0
if(!x||e.fy.length!==0||e.id>0||e.k2>0||e.go.length!==0||e.dx.length!==0){v=A.d("Ficha da obra",h,h,h,h,h,F.cJ,h,h,h)
t=A.a([],s)
if(!x)t.push(i.tq("Dire\xe7\xe3o: "+a1))
a1=e.fy
if(a1.length!==0)t.push(i.tq("Classifica\xe7\xe3o: "+a1))
a1=e.id
if(a1>0)t.push(i.tq(""+a1+" temporadas"))
a1=e.k1
if(a1>0)t.push(i.tq(""+a1+" epis\xf3dios"))
a1=e.k2
if(a1>0)t.push(i.tq("Cr\xedtica: "+B.k.aZ(a1,0)))
a1=e.go
if(a1.length!==0)t.push(i.tq("Lan\xe7amento: "+a1))
for(a1=e.dx,x=a1.length,r=0;r<a1.length;a1.length===x||(0,A.J)(a1),++r){q=new A.ao(999,999)
p=new A.av(E.eE,1,B.D,-1)
t.push(A.v(h,A.d(a1[r],h,h,h,h,h,H.oi,h,h,h),B.h,h,h,new A.t(B.y,h,new A.br(p,p,p,p),new A.aD(q,q,q,q),h,h,B.l),h,h,h,h,I.fw,h,h,h))}B.c.v(a0,A.a([B.bp,new A.B(B.bm,v,h),A.cH(B.aH,t,B.b1,h,8,8)],s))}a1=e.fr
if(a1.length!==0){x=A.d("Pr\xeamios e indica\xe7\xf5es",h,h,h,h,h,F.cJ,h,h,h)
v=A.a([],s)
for(a1=A.bV(a1,0,A.cu(12,f,w),A.a2(a1).c),t=a1.$ti,a1=new A.b9(a1,a1.gD(0),t.i("b9<at.E>")),t=t.i("at.E");a1.t();){q=a1.d
if(q==null)q=t.a(q)
o=new A.ao(999,999)
p=new A.av(E.eE,1,B.D,-1)
v.push(A.v(h,A.d(q,h,h,h,h,h,H.oi,h,h,h),B.h,h,h,new A.t(B.y,h,new A.br(p,p,p,p),new A.aD(o,o,o,o),h,h,B.l),h,h,h,h,I.fw,h,h,h))}B.c.v(a0,A.a([B.aR,new A.B(B.bm,x,h),A.cH(B.aH,v,B.b1,h,8,8)],s))}a1=e.dy
if(a1.length!==0){x=A.d("Parecidos para continuar",h,h,h,h,h,F.cJ,h,h,h)
v=A.a([],s)
for(a1=A.bV(a1,0,A.cu(12,f,w),A.a2(a1).c),t=a1.$ti,a1=new A.b9(a1,a1.gD(0),t.i("b9<at.E>")),t=t.i("at.E");a1.t();){q=a1.d
if(q==null)q=t.a(q)
o=new A.ao(999,999)
p=new A.av(E.eE,1,B.D,-1)
v.push(A.v(h,A.d(q,h,h,h,h,h,H.oi,h,h,h),B.h,h,h,new A.t(B.y,h,new A.br(p,p,p,p),new A.aD(o,o,o,o),h,h,B.l),h,h,h,h,I.fw,h,h,h))}B.c.v(a0,A.a([B.aR,new A.B(B.bm,x,h),A.cH(B.aH,v,B.b1,h,8,8)],s))}a1=e.CW
if(a1.length!==0)B.c.v(a0,A.a([B.aR,new A.B(B.bm,A.d("Elenco",h,h,h,h,h,F.cJ,h,h,h),h),new A.a9(h,150,T.h2(!0,180,h,new C.cam(e),A.bV(a1,0,A.cu(16,f,w),A.a2(a1).c).gD(0),h,h,B.ep,h,B.a9,new C.can(),!1),h)],s))
a0.push(B.bp)
a0.push(i.bKa(e))
return A.bD(h,B.L,A.bu(!0,h,A.a([new A.aK(B.Q,h,B.Y,B.t,u,h),new A.B(new A.P(d,4,d,0),A.x(a0,B.n,h,B.d,B.e,0,B.j),h)],s),h,h,W.yf,h,h,B.B,!1),h,h,h)},
beb(d){var x=null,w=this.c
w.toString
A.dI(B.K,x,new C.ca7(this,d),x,w,!0,!0,!0,x,x,x,!1,!1,y.H)},
C4(d){return this.boe(d)},
boe(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$C4=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:l={}
l.a=null
u=4
j=l
x=7
return A.b(C.Nx(d),$async$C4)
case 7:j.a=f
u=2
x=6
break
case 4:u=3
k=t.pop()
r=A.a3(k)
q=A.al(k)
l=s.c
if(l!=null)l.a0(y.q).f.aQ(D.dYH)
x=1
break
x=6
break
case 3:x=2
break
case 6:o=s.c
if(o==null){x=1
break}x=8
return A.b(A.dI(B.K,null,new C.caa(l,d),null,o,!0,!0,!0,null,null,null,!1,!1,y.v),$async$C4)
case 8:if(f!==!0){x=1
break}o=d.c
n=A.U("[^a-z0-9]+",!0,!1,!1,!1)
m="estudos-juridicos-"+A.a5(o.toLowerCase(),n,"-")+".png"
n=$.rY()
l=A.a([As.T3(new Uint8Array(A.jb(l.a)),"image/png",m)],y.r)
x=9
return A.b(n.hE(0,Ag.tJ(A.a([m],y.s),l,o,C.euN(d))),$async$C4)
case 9:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$C4,w)},
GN(d,e){return this.bdW(d,e)},
bdW(d,e){var x=0,w=A.m(y.H),v=1,u=[],t=this,s,r,q,p,o,n
var $async$GN=A.i(function(f,g){if(f===1){u.push(g)
x=v}for(;;)switch(x){case 0:p=A.jT(d)
o=!1
x=p!=null?2:3
break
case 2:v=5
x=8
return A.b(A.je(p,B.ei,null),$async$GN)
case 8:o=g
v=1
x=7
break
case 5:v=4
n=u.pop()
s=A.a3(n)
r=A.al(n)
x=7
break
case 4:x=1
break
case 7:case 3:if(!o&&t.c!=null)t.c.a0(y.q).f.aQ(A.cZ(null,null,null,null,null,B.t,null,A.d(e,null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
return A.k(null,w)
case 1:return A.j(u.at(-1),w)}})
return A.l($async$GN,w)},
bqb(d){var x=A.ej(d),w=x==null?null:x.hS()
if(w==null)return""
x=new C.cad()
return A.n(x.$1(A.dk(w)))+"/"+A.n(x.$1(A.cO(w)))+"/"+A.cW(w)},
bKa(d){var x,w,v,u,t,s=this,r=null,q=s.bqb(d.Q),p=A.d("Onde assistir",r,r,r,r,r,F.cJ,r,r,r),o=d.cx,n=y.p
p=A.a([new A.B(B.bm,p,r),A.d(o.length===0?"Disponibilidade no Brasil ainda n\xe3o confirmada para esta obra. Toque para procurar nos servi\xe7os legais.":"Dispon\xedvel no Brasil nos servi\xe7os abaixo. Toque em um servi\xe7o para abrir e assistir.",r,r,r,r,r,A5.Uv,r,r,r)],n)
if(q.length!==0)B.c.v(p,A.a([B.ai,A.d("Disponibilidade atualizada em "+q+".",r,r,r,r,r,L.oh,r,r,r)],n))
p.push(B.a8)
x=o.length
if(x===0)p.push(s.aA5("Procurar","Buscar disponibilidade legal no Brasil","","Procurar onde assistir",new C.cae(s,d)))
else for(w=0;w<o.length;o.length===x||(0,A.J)(o),++w){v=o[w]
u=v.gack()
t=v.d.length!==0||v.e.length!==0||v.f.length!==0?"Assistir agora":"Abrir servi\xe7o"
B.c.v(p,A.a([s.aA5(t,u,v.c,v.a,new C.caf(s,v,d)),B.a_],n))}p.push(D.ekr)
return A.x(p,B.n,r,B.d,B.e,0,B.j)},
aA5(d,e,f,g,h){var x=null,w=A.r(18),v=A.r(18),u=A.r(18),t=A.ai(E.eE,1),s=A.r(14),r=f.length===0?D.a4Z:A.i_(f,B.v,156,new C.ca9(),B.b3,!1,x,x,x,x,"Logo de "+g,B.cm,x),q=y.p
return A.b4(x,!0,x,A.b3(!1,B.H,!0,w,A.aG(!1,v,!0,A.v(x,A.F(A.a([A.v(x,r,B.a0,x,x,new A.t(B.f,x,x,s,x,x,B.l),x,52,x,x,x,x,x,52),B.cd,A.a1(A.x(A.a([A.d(g,x,x,x,x,x,N.dN,x,x,x),B.cz,A.d(e,x,x,x,x,x,D.e4u,x,x,x)],q),B.n,x,B.d,B.e,0,B.j),1),B.ah,A.x(A.a([D.btz,B.aa,A.d(d,x,x,x,x,x,Ai.fm,B.I,x,x)],q),B.i,x,B.d,B.F,0,B.j)],q),B.i,x,B.d,B.e,0,x),B.h,x,B.KH,new A.t(x,x,t,u,x,x,B.l),x,x,x,x,B.hy,x,x,x),x,!0,x,x,x,x,new A.z("filmes-onde-assistir-"+g,y.O),x,x,x,x,x,x,h,x,x,x,x,x,x,x),B.h,B.y,0,x,x,x,x,x,B.T),!1,x,x,x,x,!1,x,!1,x,x,x,x,x,x,x,x,x,x,x,x,d+" em "+g+", "+e,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.S,x)},
tq(d){var x=null,w=A.r(999),v=A.ai(E.eE,1)
return A.v(x,A.d(d,x,x,x,x,x,H.oi,x,x,x),B.h,x,x,new A.t(B.y,x,v,w,x,x,B.l),x,x,x,x,I.fw,x,x,x)},
aBz(d,e,f){var x=null,w=A.r(16),v=A.ai(E.eE,1),u=y.p,t=A.x(A.a([A.d(d,x,x,x,x,x,L.oh,x,x,x),A.d(""+e,x,x,x,x,x,M.fl,x,x,x)],u),B.n,x,B.d,B.e,0,B.j),s=A.bd(x,x,x,x,D.bue,x,x,new C.cab(f,e),x,x,x,"Aumentar "+d,x),r=e>1?new C.cac(f,e):x
return A.v(x,A.F(A.a([t,A.x(A.a([s,A.bd(x,x,x,x,D.bvL,x,x,r,x,x,x,"Diminuir "+d,x)],u),B.i,x,B.d,B.e,0,B.j)],u),B.i,x,B.es,B.e,0,x),B.h,x,x,new A.t(B.y,x,v,w,x,x,B.l),x,x,x,x,B.hx,x,x,x)}}
C.a3i.prototype={
A(d){var x=null,w=A.r(24),v=A.fp(new C.cH5(),A.dO(A.r(18),A.e5c(new Uint8Array(A.jb(this.d)),B.v,x,x,B.b5,B.cT,x,x,x),B.a0,x),B.kC,B.nF,x,x,new A.aL(0,1,y.t),y.i),u=B.f.j(0.06),t=A.r(14),s=y.p
return A.v(x,A.cp(!0,A.dp(A.x(A.a([D.eh1,B.aa,D.eo2,B.a8,v,B.a8,A.v(x,A.d(C.euN(this.c),x,x,x,x,x,D.e5D,x,x,x),B.h,x,x,new A.t(u,x,x,t,x,x,B.l),x,x,x,x,B.bc,x,x,x),B.a8,A.F(A.a([A.a1(A.fu(An.ok,x,new C.cH6(d),x),1),B.ah,A.a1(A.cK(A4.ayz,D.fhb,new C.cH7(d),A.c_(B.o,x,x,x,x,x,x,x,x,x,x,x,x,x)),1)],s),B.i,x,B.d,B.e,0,x)],s),B.as,x,B.d,B.F,0,B.j),x,B.E,x,x,x,x,!1,B.B),B.W,!1),B.h,x,x,new A.t(B.qx,x,x,w,x,x,B.l),x,x,D.fky,B.bc,Ar.pc,x,x,x)},
grv(){return this.c}}
var z=a.updateTypes(["C(fY)","c(vg)","C(z6)","z6()","p(fY,fY)","p(vg,vg)","c(DJ)","X<c,@>(DJ)","X<c,@>(vg)","C(fY,O<c>)","c(+(c,O<fY>))","C(+(c,O<fY>))","b2<c,pa>(c,@)","X<c,@>(fY)","pa()","b2<c,X<c,@>>(c,pa)","To(A)","~(pa)","a3i(A)","fY(X<c,@>)"])
C.dPQ.prototype={
$1(d){return J.a0(d)},
$S:25}
C.dPR.prototype={
$1(d){return d.length!==0},
$S:1}
C.dRf.prototype={
$2(d,e){var x,w,v,u,t,s=A.el()
if(y.f.b(d)){x=J.S(d)
w=x.h(d,"nome")
if(w==null)w=x.h(d,"provider_name")
v=C.nV(w==null?x.h(d,"name"):w)
if(v.length===0)return
w=x.h(d,"tipo")
w=D.ama.h(0,C.nV(w==null?x.h(d,"type"):w).toLowerCase())
if(w==null)w=e
u=x.h(d,"logo_url")
if(u==null)u=x.h(d,"logo_path")
u=B.b.cD(C.e_j(u==null?x.h(d,"logo"):u,!1),A.U("/t/p/w\\d+/",!0,!1,!1,!1),"/t/p/w185/")
t=x.h(d,"url")
if(t==null)t=x.h(d,"link")
if(t==null)t=x.h(d,"deep_link")
if(t==null)t=x.h(d,"href")
s.sfb(new C.vg(v,w,u,C.b5A(t==null?x.h(d,"web_url"):t),C.b5A(x.h(d,"android_url")),C.b5A(x.h(d,"ios_url"))))}else{v=C.nV(d)
if(v.length===0)return
s.sfb(new C.vg(v,e,"","","",""))}if(this.a.E(0,s.bp().a.toLowerCase()+"|"+s.bp().b))this.b.push(s.bp())},
$S:285}
C.dRh.prototype={
$1(d){var x,w,v,u,t,s=y.j
if(s.b(d))for(s=J.ag(d),x=this.a;s.t();)x.$2(s.gC(s),"assinatura")
else if(y.f.b(d))for(x=J.dw(d),x=x.gU(x),w=this.a;x.t();){v=x.gC(x)
u=v.a
u=u==null?null:B.b.q(J.a0(u))
if(u==null)u=""
t=D.ama.h(0,u.toLowerCase())
if(t==null||!s.b(v.b))continue
for(v=J.ag(s.a(v.b));v.t();)w.$2(v.gC(v),t)}},
$S:20}
C.dRg.prototype={
$2(d,e){var x,w,v=D.amp.h(0,d.b)
if(v==null)v=9
x=D.amp.h(0,e.b)
w=B.m.ad(v,x==null?9:x)
return w!==0?w:B.b.ad(d.a,e.a)},
$S:z+5}
C.bzB.prototype={
$1(d){var x=d.b,w=d.a
return x.length===0?w:w+" \xb7 "+x},
$S:z+6}
C.bzC.prototype={
$1(d){return d.aJ()},
$S:z+7}
C.bzD.prototype={
$1(d){return d.aJ()},
$S:z+8}
C.btG.prototype={
$1(d){return d.b===this.a.h(0,"s")},
$S:z+2}
C.btH.prototype={
$0(){return D.wp},
$S:z+3}
C.e20.prototype={
$1(d){return d.a},
$S:z+1}
C.dPe.prototype={
$2(d,e){var x
this.a.T(0,this.b.bp())
x=this.c
if((x.a.a&30)===0)x.cV(0,d.gl3(d))},
$S:180}
C.dPf.prototype={
$2(d,e){var x
this.a.T(0,this.b.bp())
x=this.c
if((x.a.a&30)===0)x.cV(0,null)},
$S:81}
C.dPg.prototype={
$0(){return null},
$S:12}
C.dXj.prototype={
$1(d){return d.a},
$S:z+1}
C.e19.prototype={
$2(d,e){return B.c.aN(e,B.b.gdZ((B.c.a5(d.ay," ")+" "+B.c.a5(d.ax," ")).toLowerCase()))},
$S:z+9}
C.e0Z.prototype={
$1(d){return d.as>0},
$S:z+0}
C.e1_.prototype={
$2(d,e){var x=B.k.ad(e.as,d.as)
return x!==0?x:B.b.ad(e.f,d.f)},
$S:z+4}
C.e10.prototype={
$1(d){return this.a.$2(d,A.a(["penal","crime","criminal","prisional","seguran\xe7a p\xfablica","seguranca publica"],y.s))},
$S:z+0}
C.e11.prototype={
$1(d){return this.a.$2(d,A.a(["j\xfari","juri","tribunal","processo","militar"],y.s))},
$S:z+0}
C.e12.prototype={
$1(d){return this.a.$2(d,A.a(["advocacia","advogado"],y.s))},
$S:z+0}
C.e13.prototype={
$1(d){return this.a.$2(d,A.a(["direitos humanos","ambiental","consumidor"],y.s))},
$S:z+0}
C.e14.prototype={
$1(d){return d.b==="tv"},
$S:z+0}
C.e15.prototype={
$1(d){return B.c.k(d.ay,"Document\xe1rio")},
$S:z+0}
C.e16.prototype={
$1(d){return d.a.toLowerCase()},
$S:z+10}
C.e17.prototype={
$1(d){return B.c.k(d.ay,this.a)},
$S:z+0}
C.e18.prototype={
$1(d){return J.ch(d.b)},
$S:z+11}
C.dd0.prototype={
$1(d){var x=this.a
if(x.c!=null)x.Jd()},
$S:4}
C.dcS.prototype={
$1(d){++this.a.a},
$S:24}
C.dcT.prototype={
$1(d){},
$S:15}
C.dcy.prototype={
$2(d,e){return new A.b2(d,C.eHv(J.cL(y.f.a(e),y.N,y.z)),y.I)},
$S:z+12}
C.dcz.prototype={
$1(d){return d.c.length!==0},
$S:z+0}
C.dcA.prototype={
$0(){},
$S:0}
C.dcI.prototype={
$1(d){return d.c.length!==0},
$S:z+0}
C.dcJ.prototype={
$1(d){return d.aJ()},
$S:z+13}
C.dcK.prototype={
$0(){this.a.d=C.et4(this.b)},
$S:0}
C.dcO.prototype={
$0(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h="obra_id",g=null,f=i.b,e=y.N,d=A.cw(f.f,e)
for(r=J.ag(i.c),q=y.f;r.t();){x=r.gC(r)
J.bf(d,A.n(J.w(q.a(x),h)))}f.f=d
for(d=J.ag(i.a.a),r=y.z;d.t();){w=d.gC(d)
v=J.cL(q.a(w),e,r)
p=J.w(v,h)
o=p==null?g:B.b.q(J.a0(p))
u=o==null?"":o
if(J.aq(u)===0)continue
p=f.e
n=B.c.eT(D.aaP,new C.dcL(v),new C.dcM())
m=A.c9(J.w(v,"progresso"))
if(m==null)m=g
if(m==null)m=0
l=A.c9(J.w(v,"temporada"))
l=l==null?g:B.k.aa(l)
if(l==null)l=1
k=A.c9(J.w(v,"episodio"))
k=k==null?g:B.k.aa(k)
if(k==null)k=1
j=A.c9(J.w(v,"minha_nota"))
j=j==null?g:B.k.aa(j)
if(j==null)j=0
p.n(0,u,new C.pa(n,m,l,k,j))}for(d=J.ag(i.d);d.t();){t=d.gC(d)
s=A.n(J.w(q.a(t),h))
f.e.bu(0,s,new C.dcN())}},
$S:0}
C.dcL.prototype={
$1(d){return d.b===C.nV(this.a.h(0,"status"))},
$S:z+2}
C.dcM.prototype={
$0(){return D.wp},
$S:z+3}
C.dcN.prototype={
$0(){return D.d8L},
$S:z+14}
C.dcU.prototype={
$2(d,e){return new A.b2(d,e.aJ(),y.Y)},
$S:z+15}
C.dcP.prototype={
$0(){var x=this.a,w=A.ci(x.e,y.N,y.G)
w.n(0,this.b.a,this.c)
return x.e=w},
$S:0}
C.dcD.prototype={
$0(){var x,w=this.a,v=A.cw(w.f,y.N)
w.f=v
x=this.b.a
v=v.k(0,x)
w=w.f
if(v)w.I(0,x)
else w.E(0,x)},
$S:0}
C.dcQ.prototype={
$1(d){var x,w="Document\xe1rio",v=this.a,u=v.IQ(d)
switch(this.b){case"quero":x=u.a===D.An
break
case"assistindo":x=u.a===D.wq
break
case"visto":x=u.a===D.Ao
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
v=this.c
if(v.length===0)return!0
return B.b.k((d.c+" "+d.d+" "+B.c.a5(d.ay," ")+" "+B.c.a5(d.ch," ")).toLowerCase(),v)},
$S:z+0}
C.dcx.prototype={
$1(d){var x=this.a
if(x.c!=null)x.Ia(this.b)},
$S:4}
C.dcw.prototype={
$1(d){var x=this.b,w=this.a
return new C.To(x,w.IQ(x),w.f.k(0,x.a),new C.dcu(w,x),new C.dcv(w,x),null)},
$S:z+16}
C.dcu.prototype={
$1(d){return this.a.Cd(this.b,d)},
$S:z+17}
C.dcv.prototype={
$0(){return this.a.Ib(this.b)},
$S:0}
C.dcZ.prototype={
$0(){var x=this.a
return x.l(new C.dcY(x,this.b))},
$S:0}
C.dcY.prototype={
$0(){return this.a.y=this.b.a},
$S:0}
C.dd_.prototype={
$0(){var x=this.a
return x.l(new C.dcX(x,this.b))},
$S:0}
C.dcX.prototype={
$0(){var x=this.a,w=this.b
return x.z=x.z===w?null:w},
$S:0}
C.dcW.prototype={
$2(d,e){return B.U},
$S:11}
C.dcV.prototype={
$2(d,e){return this.a.blB(J.w(this.b,e))},
$S:27}
C.dcR.prototype={
$3(d,e,f){return D.b_d},
$S:71}
C.dcG.prototype={
$1(d){var x=this.a
return x.l(new C.dcF(x,d))},
$S:2}
C.dcF.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.dct.prototype={
$1(d){var x=this
return new A.lB(new C.dcs(x.a,x.b,x.c,x.d,x.e),null)},
$S:78}
C.dcs.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=A.ad(d,B.X,y.l).w.a.a>=1024?32:16,l=o.a,k=B.b.q(l.a).toLowerCase(),j=o.b,i=o.c,h=j.aIl(i),g=A.a2(h).i("V<1>"),f=A.I(new A.V(h,new C.dco(k),g),g.i("L.E"))
if(i==="assistindo")B.c.bh(f,new C.dcp(j))
switch(i){case"descobrir":h="Filmes, series e documentarios para estudar Direito."
break
case"quero":h="Obras que voce separou para ver depois."
break
case"assistindo":h="Continue assistindo de onde parou, com seu progresso salvo."
break
case"visto":h="Obras que voce ja terminou."
break
case"favoritos":h="Suas obras favoritas, sempre a mao."
break
default:h=""
break}switch(i){case"quero":g="Nada aqui ainda. Abra uma obra em Descobrir e marque Quero ver."
break
case"assistindo":g="Nada aqui ainda. Abra uma obra e marque Assistindo para continuar depois."
break
case"visto":g="Nada aqui ainda. Quando terminar uma obra, marque Ja vi."
break
case"favoritos":g="Nada aqui ainda. Toque no coracao de uma obra para favoritar."
break
default:g="Nenhuma obra encontrada nesta busca."
break}x=y.O
w=j.azh(d)
v=A.am(o.d,B.o,n,n,n,26)
u=A.a1(A.d(o.e,n,n,n,n,n,M.fl,n,n,n),1)
t=f.length
s=t===1?"obra":"obras"
r=y.p
l=A.a([new A.B(new A.P(m,0,m,0),A.x(A.a([A.F(A.a([w,B.U,v,B.ah,u,A.d(""+t+" "+s,n,n,n,n,n,Ab.V3,n,n,n)],r),B.i,n,B.d,B.e,0,n),B.M,A.d(h,n,n,n,n,n,Am.aya,n,n,n),B.a8,A.d5(n,B.u,!1,n,!0,B.t,n,A.d7(),n,n,n,n,n,n,2,A.en(n,new A.cb(4,A.r(999),B.A),n,Au.ed,n,n,n,n,!0,n,n,n,n,n,n,B.y,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,K.j9,"Buscar nesta lista",n,n,n,n,n,n,n,n,n,n,!0,!0,!1,n,D.bul,n,n,n,n,n,n,n,n,n,n,n,n,n),B.E,!0,n,n,!0,n,!1,n,B.aT,n,n,n,new A.z("filmes-atalho-busca-"+i,x),n,n,n,n,n,1,n,n,!1,"\u2022",n,new C.dcq(l,e),n,n,n,!1,n,n,!1,n,!0,n,B.ao,n,n,n,n,n,n,n,n,n,n,n,B.bu,!0,B.ag,n,B.b0,n,n,n,n)],r),B.n,n,B.d,B.e,0,B.j),n)],r)
if(f.length===0){j=A.r(20)
l.push(new A.B(new A.P(m,20,m,0),A.v(n,A.x(A.a([D.a4C,B.a_,A.d(g,n,n,n,n,n,P.AU,B.I,n,n)],r),B.i,n,B.d,B.e,0,B.j),B.h,n,n,new A.t(B.y,n,n,j,n,n,B.l),n,n,n,n,B.lq,n,n,1/0),n))}else if(i==="descobrir"&&k.length===0)for(h=C.euA(f),g=h.length,q=0;q<h.length;h.length===g||(0,A.J)(h),++q){p=h[q]
l.push(j.alN(p.a,p.b,m))}else l.push(new A.B(new A.P(m,20,m,0),A.d9(new C.dcr(j,f,d,e)),n))
return A.bD(n,B.L,A.cp(!0,A.bu(!0,n,l,n,n,D.b5x,n,n,B.B,!1),B.W,!0),n,n,new A.z("filmes-atalho-tela-"+i,x))},
$S:571}
C.dco.prototype={
$1(d){var x=this.a
return x.length===0||B.b.k((d.c+" "+d.d+" "+B.c.a5(d.ay," ")+" "+B.c.a5(d.ch," ")).toLowerCase(),x)},
$S:z+0}
C.dcp.prototype={
$2(d,e){var x=this.a,w=B.k.ad(x.IQ(e).b,x.IQ(d).b)
return w!==0?w:B.b.ad(d.c,e.c)},
$S:z+4}
C.dcq.prototype={
$1(d){return this.b.$1(new C.dcn(this.a,d))},
$S:2}
C.dcn.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.dcr.prototype={
$2(d,e){var x=this,w=null,v=x.b
return A.og(w,B.E,new A.kT(B.m.K(B.k.dr(e.b/144),2,6),16,12,0.5096525096525096,w),new C.dcm(x.a,v,x.c,x.d),v.length,w,w,B.d6,!0)},
$S:148}
C.dcm.prototype={
$2(d,e){var x=this,w=x.b,v=w[e],u=x.a
return new A.cM(B.aV,B.aI,B.h,new C.aiy(v,u.IQ(v),u.f.k(0,w[e].a),new C.dcl(u,w,e,x.c,x.d),null),null)},
$S:1493}
C.dcl.prototype={
$0(){var x=0,w=A.m(y.H),v=this
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:x=2
return A.b(v.a.Ia(v.b[v.c]),$async$$0)
case 2:if(v.d.e!=null)v.e.$1(new C.dck())
return A.k(null,w)}})
return A.l($async$$0,w)},
$S:3}
C.dck.prototype={
$0(){},
$S:0}
C.dcC.prototype={
$0(){var x=this
return x.a.bcT(x.b,x.c,x.d)},
$S:0}
C.dcB.prototype={
$3(d,e,f){return A.eP(B.v,f,null,e,null,null)},
$C:"$3",
$R:3,
$S:52}
C.dcE.prototype={
$0(){return A.dy(this.a)},
$S:0}
C.dcH.prototype={
$0(){return this.a.Ia(this.b)},
$S:0}
C.dQN.prototype={
$4(d,e,f,g){if(g)return e
return A.qR(e,B.ce,B.Df,f==null?0:1)},
$C:"$4",
$R:4,
$S:1494}
C.dQM.prototype={
$3(d,e,f){return B.hZ},
$S:70}
C.ca8.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cai.prototype={
$3(d,e,f){return C.dQL(this.a,0)},
$S:126}
C.cak.prototype={
$0(){return A.dy(this.a)},
$S:0}
C.caj.prototype={
$0(){return this.a.C4(this.b)},
$S:0}
C.cao.prototype={
$0(){var x=this.a
x.l(new C.cah(x))
x.a.cc3()},
$S:0}
C.cah.prototype={
$0(){var x=this.a
return x.e=!x.gahr()},
$S:0}
C.cap.prototype={
$0(){var x=this.a,w=x.goe(),v=this.b,u=x.goe().a===v?D.wp:v
return x.Qt(w.c3J(v===D.Ao?1:x.goe().b,u))},
$S:0}
C.caq.prototype={
$1(d){var x=this.a
return x.Qt(x.goe().c3b(d))},
$S:26}
C.car.prototype={
$1(d){var x=this.a
return x.Qt(x.goe().c2j(d))},
$S:26}
C.cas.prototype={
$1(d){var x=this.a
return x.Qt(x.goe().c35(d))},
$S:45}
C.cat.prototype={
$0(){var x=this.a,w=x.goe(),v=this.b
return x.Qt(w.c2Y(x.goe().e===v?0:v))},
$S:0}
C.cau.prototype={
$0(){return this.a.beb(this.b)},
$S:0}
C.cal.prototype={
$0(){return this.a.GN("https://www.youtube.com/watch?v="+this.b.x,"N\xe3o foi poss\xedvel abrir o trailer agora.")},
$S:0}
C.cav.prototype={
$3(d,e,f){var x=null
return A.v(x,x,B.h,B.y,x,x,x,210,x,x,x,x,x,x)},
$S:42}
C.can.prototype={
$2(d,e){return B.cd},
$S:11}
C.cam.prototype={
$2(d,e){var x=null,w=this.a.CW[e],v=w.a,u=A.ai(E.eE,1),t=w.c
t=t.length===0?D.a4O:A.i_(t,B.v,216,new C.cag(),B.b3,!1,x,x,x,x,"Foto de "+v,B.cm,x)
u=A.a([A.v(x,t,B.a0,x,x,new A.t(B.y,x,u,x,x,x,B.af),x,72,x,x,x,x,x,72),B.M,A.d(v,x,2,B.x,x,x,A3.Vi,B.I,x,x)],y.p)
t=w.b
if(t.length!==0)u.push(A.d(t,x,2,B.x,x,x,D.e3Q,B.I,x,x))
return new A.a9(92,x,A.x(u,B.i,x,B.d,B.e,0,B.j),new A.z("filmes-ator-"+v,y.O))},
$S:11}
C.cag.prototype={
$3(d,e,f){return D.a4O},
$S:135}
C.ca7.prototype={
$1(d){return A.Xs(new C.ca6(this.a,this.b,d),!1,0.82,null,0.96,0.45)},
$S:192}
C.ca6.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q="Document\xe1rio",p=A.aP(A.v(r,r,B.h,r,r,new A.t(E.eE,r,r,A.r(999),r,r,B.l),r,5,r,r,r,r,r,46),r,r,r),o=this.b,n=C.dQL(o,12),m=o.c,l=A.d(m,r,r,r,r,r,D.ea4,r,r,r)
if(B.c.k(o.ay,q))x=q
else x=o.b==="tv"?"S\xe9rie":"Filme"
x=A.a([x],y.s)
w=o.f
if(w.length!==0)x.push(w)
if(o.gdz().length!==0)x.push(o.gdz())
w=o.as
if(w>0)x.push("Nota "+B.k.aZ(w,1))
w=y.p
x=A.a([p,B.by,A.F(A.a([new A.a9(64,96,n,r),B.cd,A.a1(A.x(A.a([l,B.ai,A.d(B.c.a5(x," \xb7 "),r,r,r,r,r,K.j9,r,r,r)],w),B.n,r,B.d,B.e,0,B.j),1),A.bd(r,r,r,r,Aj.eK,r,D.flC,new C.ca3(this.c),r,r,r,"Fechar",r)],w),B.n,r,B.d,B.e,0,r),B.cS,new A.B(B.bm,A.d("Por que um estudante de Direito deveria ver",r,r,r,r,r,F.cJ,r,r,r),r),A.d(o.y,r,r,r,r,r,D.ee1,r,r,r)],w)
p=o.cy
if(p.length!==0){n=A.a([B.cS,new A.B(B.bm,A.d("O que voc\xea ganha assistindo",r,r,r,r,r,F.cJ,r,r,r),r)],w)
for(l=p.length,v=0;v<p.length;p.length===l||(0,A.J)(p),++v)n.push(new A.B(B.cn,A.F(A.a([D.bvu,B.ah,new A.aQ(1,B.P,A.d(p[v],r,r,r,r,r,D.e8Z,r,r,r),r)],w),B.n,r,B.d,B.e,0,r),r))
B.c.v(x,n)}p=o.db
if(p.length!==0){n=A.d("Temas para estudar depois",r,r,r,r,r,F.cJ,r,r,r)
l=A.a([],w)
for(u=p.length,v=0;v<p.length;p.length===u||(0,A.J)(p),++v){t=new A.ao(999,999)
s=new A.av(E.eE,1,B.D,-1)
l.push(A.v(r,A.d(p[v],r,r,r,r,r,H.oi,r,r,r),B.h,r,r,new A.t(B.y,r,new A.br(s,s,s,s),new A.aD(t,t,t,t),r,r,B.l),r,r,r,r,I.fw,r,r,r))}B.c.v(x,A.a([B.z,new A.B(B.bm,n,r),A.cH(B.aH,l,B.b1,r,8,8),B.a_,D.evw],w))}p=o.e
if(p.length!==0)B.c.v(x,A.a([B.cS,new A.B(B.bm,A.d("Sinopse",r,r,r,r,r,F.cJ,r,r,r),r),A.d(p,r,r,r,r,r,D.e8e,r,r,r)],w))
x.push(B.cS)
x.push(new A.B(B.bm,A.d("Onde assistir",r,r,r,r,r,F.cJ,r,r,r),r))
p=o.cx
x.push(A.d(p.length===0?"Disponibilidade no Brasil ainda n\xe3o confirmada para esta obra.":new A.ab(p,new C.ca4(),A.a2(p).i("ab<1,c>")).a5(0," \xb7 "),r,r,r,r,r,D.UF,r,r,r))
x.push(B.cS)
p=A.r(18)
x.push(A.v(r,D.ejD,B.h,r,r,new A.t(B.y,r,A.ai(E.eE,1),p,r,r,B.l),r,r,r,r,B.ad,r,r,r))
x.push(B.aR)
x.push(A.b4(r,!0,r,A.ca(r,A.v(r,D.dQ9,B.h,r,r,new A.t(B.o,r,r,A.r(999),r,r,B.l),r,r,r,r,B.ih,r,r,r),B.E,!1,D.fdP,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.ca5(this.a,o),r,r,r,r,r,r,r,r,r,r,r,!1,B.at),!1,r,r,r,r,!1,r,!1,r,r,r,r,r,r,r,r,r,r,r,r,"Compartilhar "+m,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.S,r))
return A.v(r,A.bu(!0,r,x,e,r,D.b8p,r,r,B.B,!1),B.h,r,r,D.aLE,r,r,D.fjB,r,r,r,r,r)},
$S:617}
C.ca3.prototype={
$0(){return A.af(this.a,!1).cb()},
$S:0}
C.ca4.prototype={
$1(d){return d.a+" ("+d.gack().toLowerCase()+")"},
$S:z+1}
C.ca5.prototype={
$0(){return this.a.C4(this.b)},
$S:0}
C.caa.prototype={
$1(d){return new C.a3i(this.b,this.a.a,null)},
$S:z+18}
C.cad.prototype={
$1(d){return B.b.aP(B.m.p(d),2,"0")},
$S:31}
C.cae.prototype={
$0(){var x=this.b,w=x.z
x=w.length!==0?w:"https://br.justwatch.com/br/busca?q="+A.hV(1,B.b.q(x.c),B.aY,!0)
return this.a.GN(x,"N\xe3o foi poss\xedvel abrir a busca de onde assistir agora.")},
$S:0}
C.caf.prototype={
$0(){var x=this.b,w=this.c
return this.a.GN(x.cad(w.c,w.z),"N\xe3o foi poss\xedvel abrir "+x.a+" agora.")},
$S:0}
C.ca9.prototype={
$3(d,e,f){return D.a4Z},
$S:135}
C.cab.prototype={
$0(){return this.a.$1(this.b+1)},
$S:0}
C.cac.prototype={
$0(){return this.a.$1(this.b-1)},
$S:0}
C.cH5.prototype={
$3(d,e,f){var x=null,w=B.k.K(e,0,1)
return A.fj(A.f_(A.eP(B.v,f,x,0.92+0.08*e,x,x),new A.q(0,36*(1-e))),x,w)},
$S:86}
C.cH6.prototype={
$0(){A.af(this.a,!1).aK(!1)
return null},
$S:0}
C.cH7.prototype={
$0(){A.af(this.a,!1).aK(!0)
return null},
$S:0};(function installTearOffs(){var x=a._static_1
x(C,"esd","eIE",19)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bA,[C.dPQ,C.dPR,C.dRh,C.bzB,C.bzC,C.bzD,C.btG,C.e20,C.dXj,C.e0Z,C.e10,C.e11,C.e12,C.e13,C.e14,C.e15,C.e16,C.e17,C.e18,C.dd0,C.dcS,C.dcT,C.dcz,C.dcI,C.dcJ,C.dcL,C.dcQ,C.dcx,C.dcw,C.dcu,C.dcR,C.dcG,C.dct,C.dco,C.dcq,C.dcB,C.dQN,C.dQM,C.cai,C.caq,C.car,C.cas,C.cav,C.cag,C.ca7,C.ca4,C.caa,C.cad,C.ca9,C.cH5])
x(A.T,[C.vg,C.DJ,C.fY,C.pa])
x(A.co,[C.dRf,C.dRg,C.dPe,C.dPf,C.e19,C.e1_,C.dcy,C.dcU,C.dcW,C.dcV,C.dcs,C.dcp,C.dcr,C.dcm,C.can,C.cam,C.ca6])
w(C.z6,A.eQ)
x(A.c7,[C.btH,C.dPg,C.dcA,C.dcK,C.dcO,C.dcM,C.dcN,C.dcP,C.dcD,C.dcv,C.dcZ,C.dcY,C.dd_,C.dcX,C.dcF,C.dcn,C.dcl,C.dck,C.dcC,C.dcE,C.dcH,C.ca8,C.cak,C.caj,C.cao,C.cah,C.cap,C.cat,C.cau,C.cal,C.ca3,C.ca5,C.cae,C.caf,C.cab,C.cac,C.cH6,C.cH7])
x(A.Q,[C.Lr,C.To])
x(A.Z,[C.b0B,C.aPc])
x(A.R,[C.aiy,C.a3i])})()
A.bm(b.typeUniverse,JSON.parse('{"To":{"Q":[],"h":[]},"a3i":{"R":[],"h":[]},"Lr":{"Q":[],"h":[]},"b0B":{"Z":["Lr"]},"aiy":{"R":[],"h":[]},"aPc":{"Z":["To"]}}'))
var y=(function rtii(){var x=A.G
return{w:x("a4<c,c>"),V:x("o<DJ>"),W:x("o<E>"),T:x("o<aa<bN>>"),M:x("o<aa<~>>"),Z:x("o<fY>"),X:x("o<+(c,O<fY>)>"),y:x("o<vg>"),s:x("o<c>"),p:x("o<h>"),r:x("o<qw>"),j:x("O<@>"),L:x("O<p>"),I:x("b2<c,pa>"),Y:x("b2<c,X<c,@>>"),P:x("X<c,@>"),f:x("X<@,@>"),E:x("ab<+(c,O<fY>),c>"),G:x("pa"),l:x("dc"),b:x("bN"),K:x("T"),d:x("fY"),N:x("c"),m:x("iX<c>"),t:x("aL<M>"),O:x("z<c>"),_:x("V<+(c,O<fY>)>"),a:x("bJ<oh?>"),J:x("b1<oh?>"),q:x("fC"),v:x("C"),i:x("M"),z:x("@"),S:x("p"),n:x("oh?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aCj=new A.ep(0,-0.25)
D.WE=new A.ep(0.55,-0.25)
D.aKd=new A.t(Aq.xO,null,null,B.fd,A8.vk,null,B.l)
D.aLE=new A.t(B.y,null,null,B.jW,null,null,B.l)
D.aTv=new A.E(1,0.10980392156862745,0.07058823529411765,0.023529411764705882,B.p)
D.aTx=new A.E(1,0.0392156862745098,0.06274509803921569,0.1411764705882353,B.p)
D.aTz=new A.E(1,0.12156862745098039,0.0392156862745098,0.054901960784313725,B.p)
D.aUW=new A.E(1,0.023529411764705882,0.09411764705882353,0.08627450980392157,B.p)
D.aV8=new A.E(1,1,0.4196078431372549,0.5411764705882353,B.p)
D.aVa=new A.E(1,0.07450980392156863,0.3058823529411765,0.2901960784313726,B.p)
D.aYV=new A.E(1,0.44313725490196076,0.24705882352941178,0.07058823529411765,B.p)
D.aVg=new A.E(1,0.16470588235294117,0.023529411764705882,0.050980392156862744,B.p)
D.b_d=new A.fr(D.aVg,!0,null,null)
D.a4C=new A.a7(B.ED,40,B.cb,null,null,null)
D.ei9=new A.H("Nada aqui ainda. Descubra uma obra e marque Quero ver, Assistindo ou J\xe1 vi.",null,P.AU,B.I,null,null,null,null,null,null,null)
D.cGb=x([D.a4C,B.a_,D.ei9],y.p)
D.b_s=new A.ee(B.B,B.d,B.e,B.i,null,B.j,null,0,D.cGb,null)
D.b5p=new A.P(0,0,22,0)
D.b5x=new A.P(0,12,0,48)
D.b8p=new A.P(22,12,22,40)
D.b9i=new A.P(7,4,7,4)
D.b9u=new A.P(8,5,8,5)
D.ewF=new A.H("Filmes, em segundos",null,N.dN,null,null,null,B.x,null,2,null,null)
D.etE=new A.H("Busque por t\xedtulo, s\xe9rie ou tema jur\xeddico",null,Q.Vk,null,null,null,B.x,null,2,null,null)
D.cC4=x([D.ewF,B.aO,D.etE],y.p)
D.b_y=new A.ee(B.B,B.d,B.e,B.n,null,B.j,null,0,D.cC4,null)
D.baP=new A.aQ(1,B.P,D.b_y,null)
D.btz=new A.a7(Af.hA,20,B.f,null,null,null)
D.btI=new A.a7(S.ef,20,B.o,null,null,null)
D.bu1=new A.a7(R.hU,13,B.ar,null,null,null)
D.bue=new A.a7(Av.nM,null,B.f,null,null,null)
D.bul=new A.a7(B.cW,20,B.cb,null,null,null)
D.bvu=new A.a7(S.ef,21,B.o,null,null,null)
D.bvL=new A.a7(A0.OI,null,B.f,null,null,null)
D.a4O=new A.a7(B.k7,34,B.cb,null,null,null)
D.bxc=new A.a7(B.ds,38,B.f,null,null,null)
D.brF=new A.ah(61807,"MaterialIcons",!1)
D.a4Z=new A.a7(D.brF,28,B.o,null,null,null)
D.aZD=new A.E(1,0.996078431372549,0.792156862745098,0.792156862745098,B.p)
D.by9=new A.a7(B.c8,22,D.aZD,null,null,null)
D.bB5=new A.a7(V.mr,null,B.f,null,null,null)
D.ccK=x(["Android","Apple","Web"],y.s)
D.wp=new C.z6(0,"nenhum")
D.An=new C.z6(1,"quero")
D.wq=new C.z6(2,"assistindo")
D.Ao=new C.z6(3,"visto")
D.aaP=x([D.wp,D.An,D.wq,D.Ao],A.G("o<z6>"))
D.a9N=x(["Tribunal do J\xfari"],y.s)
D.hh=x([],y.V)
D.hD=x([],y.y)
D.dhI=new C.fY("reserva-12-homens","movie","12 Homens e uma Senten\xe7a","","","1957","https://image.tmdb.org/t/p/w500/hKEWugvbTwi1Dt6NFbXi2ZZI2uK.jpg","https://image.tmdb.org/t/p/w780/hKEWugvbTwi1Dt6NFbXi2ZZI2uK.jpg","","D\xfavida razo\xe1vel e argumenta\xe7\xe3o no j\xfari.","","",8.5,0,B.u,D.a9N,B.u,D.hh,D.hD,B.u,B.u,B.u,B.u,B.u,"","","",0,0,0)
D.ca2=x(["Direito Militar"],y.s)
D.dhO=new C.fY("reserva-questao-honra","movie","Quest\xe3o de Honra","","","1992","https://image.tmdb.org/t/p/w500/rLOk4z9zL1tTukIYV56P94aZXKk.jpg","https://image.tmdb.org/t/p/w780/rLOk4z9zL1tTukIYV56P94aZXKk.jpg","","Interrogat\xf3rio, hierarquia e prova.","","",7.7,0,B.u,D.ca2,B.u,D.hh,D.hD,B.u,B.u,B.u,B.u,B.u,"","","",0,0,0)
D.cty=x(["Direito Ambiental"],y.s)
D.dhR=new C.fY("reserva-erin","movie","Erin Brockovich","","","2000","https://image.tmdb.org/t/p/w500/eMs20iUQyZVs05Ck7Q0LNnRsstr.jpg","https://image.tmdb.org/t/p/w780/eMs20iUQyZVs05Ck7Q0LNnRsstr.jpg","","Investiga\xe7\xe3o e a\xe7\xe3o coletiva.","","",7.5,0,B.u,D.cty,B.u,D.hh,D.hD,B.u,B.u,B.u,B.u,B.u,"","","",0,0,0)
D.Ra=x(["Direitos Humanos"],y.s)
D.dhJ=new C.fY("reserva-nuremberg","movie","Julgamento em Nuremberg","","","1961","https://image.tmdb.org/t/p/w500/b6vYatvui1EXeFYfpDX4rcbueuP.jpg","https://image.tmdb.org/t/p/w780/b6vYatvui1EXeFYfpDX4rcbueuP.jpg","","Responsabilidade de ju\xedzes e Estado.","","",8.2,0,B.u,D.Ra,B.u,D.hh,D.hD,B.u,B.u,B.u,B.u,B.u,"","","",0,0,0)
D.PX=x(["Advocacia"],y.s)
D.dhD=new C.fY("reserva-saul","tv","Better Call Saul","","","2015","https://image.tmdb.org/t/p/w500/fC2HDm5t0kHl7mTm7jxMR31b7by.jpg","https://image.tmdb.org/t/p/w780/fC2HDm5t0kHl7mTm7jxMR31b7by.jpg","","\xc9tica, capta\xe7\xe3o e queda de um advogado.","","",8.7,0,B.u,D.PX,B.u,D.hh,D.hD,B.u,B.u,B.u,B.u,B.u,"","","",0,0,0)
D.dhE=new C.fY("reserva-suits","tv","Suits","","","2011","https://image.tmdb.org/t/p/w500/rV15ooTsZrGyfHCwY1VmU4wRNrL.jpg","https://image.tmdb.org/t/p/w780/rV15ooTsZrGyfHCwY1VmU4wRNrL.jpg","","Negocia\xe7\xe3o e estrat\xe9gia em escrit\xf3rio.","","",8.2,0,B.u,D.PX,B.u,D.hh,D.hD,B.u,B.u,B.u,B.u,B.u,"","","",0,0,0)
D.caq=x(["Crime Organizado"],y.s)
D.dhL=new C.fY("reserva-poderoso","movie","O Poderoso Chef\xe3o","","","1972","https://image.tmdb.org/t/p/w500/7AVzq5kRt6reBH4fJMi2tLivx9H.jpg","https://image.tmdb.org/t/p/w780/7AVzq5kRt6reBH4fJMi2tLivx9H.jpg","","Poder, fam\xedlia e Estado paralelo.","","",8.7,0,B.u,D.caq,B.u,D.hh,D.hD,B.u,B.u,B.u,B.u,B.u,"","","",0,0,0)
D.dhS=new C.fY("reserva-advogado-diabo","movie","O Advogado do Diabo","","","1997","https://image.tmdb.org/t/p/w500/g3qav44s4d26hGWYkaGUt6rGAtm.jpg","https://image.tmdb.org/t/p/w780/g3qav44s4d26hGWYkaGUt6rGAtm.jpg","","Ambi\xe7\xe3o e \xe9tica profissional.","","",7.5,0,B.u,D.PX,B.u,D.hh,D.hD,B.u,B.u,B.u,B.u,B.u,"","","",0,0,0)
D.dhQ=new C.fY("reserva-filadelfia","movie","Filad\xe9lfia","","","1993","https://image.tmdb.org/t/p/w500/jhWEZEcR639aNiNdGvIhjc8JLHP.jpg","https://image.tmdb.org/t/p/w780/jhWEZEcR639aNiNdGvIhjc8JLHP.jpg","","Discrimina\xe7\xe3o e acesso \xe0 Justi\xe7a.","","",7.9,0,B.u,D.Ra,B.u,D.hh,D.hD,B.u,B.u,B.u,B.u,B.u,"","","",0,0,0)
D.dhN=new C.fY("reserva-matar-passaro","movie","O Sol \xe9 para Todos","","","1962","https://image.tmdb.org/t/p/w500/o5icF9TCe8Ld5bWy19rPwsNyLLv.jpg","https://image.tmdb.org/t/p/w780/o5icF9TCe8Ld5bWy19rPwsNyLLv.jpg","","Defesa, preconceito e devido processo.","","",8.3,0,B.u,D.a9N,B.u,D.hh,D.hD,B.u,B.u,B.u,B.u,B.u,"","","",0,0,0)
D.dhF=new C.fY("reserva-how-get-away","tv","How to Get Away with Murder","","","2014","https://image.tmdb.org/t/p/w500/llEtOsaRoVoNN0dtsYenAvelNxX.jpg","https://image.tmdb.org/t/p/w780/llEtOsaRoVoNN0dtsYenAvelNxX.jpg","","Prova, defesa criminal e reviravoltas.","","",7.7,0,B.u,A_.FO,B.u,D.hh,D.hD,B.u,B.u,B.u,B.u,B.u,"","","",0,0,0)
D.dhH=new C.fY("reserva-law-order","tv","Law & Order","","","1990","https://image.tmdb.org/t/p/w500/jfzUd2PFv66J7cMnTMdUVu7dacE.jpg","https://image.tmdb.org/t/p/w780/jfzUd2PFv66J7cMnTMdUVu7dacE.jpg","","Investiga\xe7\xe3o e acusa\xe7\xe3o epis\xf3dio a epis\xf3dio.","","",7.8,0,B.u,A_.FO,B.u,D.hh,D.hD,B.u,B.u,B.u,B.u,B.u,"","","",0,0,0)
D.cit=x(["Responsabilidade Civil"],y.s)
D.dhK=new C.fY("reserva-veredito","movie","O Veredito","","","1982","https://image.tmdb.org/t/p/w500/m3DdNJZfBcsTiFe0SwsLChWavrG.jpg","https://image.tmdb.org/t/p/w780/m3DdNJZfBcsTiFe0SwsLChWavrG.jpg","","Erro m\xe9dico e reconstru\xe7\xe3o de um advogado.","","",7.7,0,B.u,D.cit,B.u,D.hh,D.hD,B.u,B.u,B.u,B.u,B.u,"","","",0,0,0)
D.csn=x(["Direito Empresarial"],y.s)
D.dhP=new C.fY("reserva-rede-social","movie","A Rede Social","","","2010","https://image.tmdb.org/t/p/w500/ArX2aYf4qlZJRw9ML2HqVOobkDS.jpg","https://image.tmdb.org/t/p/w780/ArX2aYf4qlZJRw9ML2HqVOobkDS.jpg","","Sociedade, contratos e propriedade intelectual.","","",7.4,0,B.u,D.csn,B.u,D.hh,D.hD,B.u,B.u,B.u,B.u,B.u,"","","",0,0,0)
D.cav=x(["Direito Financeiro"],y.s)
D.dhG=new C.fY("reserva-grande-aposta","movie","A Grande Aposta","","","2015","https://image.tmdb.org/t/p/w500/isuQWbJPbjybBEWdcCaBUPmU0XO.jpg","https://image.tmdb.org/t/p/w780/isuQWbJPbjybBEWdcCaBUPmU0XO.jpg","","Mercado, regula\xe7\xe3o e crise de 2008.","","",7.4,0,B.u,D.cav,B.u,D.hh,D.hD,B.u,B.u,B.u,B.u,B.u,"","","",0,0,0)
D.cte=x(["Sistema Prisional"],y.s)
D.dhM=new C.fY("reserva-carandiru","movie","Carandiru","","","2003","https://image.tmdb.org/t/p/w500/bkq8RsbCb7ugW0ZmsD8SYEvQWSp.jpg","https://image.tmdb.org/t/p/w780/bkq8RsbCb7ugW0ZmsD8SYEvQWSp.jpg","","Pris\xe3o brasileira e direitos do preso.","","",7.6,0,B.u,D.cte,B.u,D.hh,D.hD,B.u,B.u,B.u,B.u,B.u,"","","",0,0,0)
D.cpN=x(["Seguran\xe7a P\xfablica"],y.s)
D.dhC=new C.fY("reserva-tropa","movie","Tropa de Elite","","","2007","https://image.tmdb.org/t/p/w500/9why6lawCQ61LBH4mf6Qob7ifc5.jpg","https://image.tmdb.org/t/p/w780/9why6lawCQ61LBH4mf6Qob7ifc5.jpg","","Pol\xedcia, corrup\xe7\xe3o e Estado.","","",8,0,B.u,D.cpN,B.u,D.hh,D.hD,B.u,B.u,B.u,B.u,B.u,"","","",0,0,0)
D.dhB=new C.fY("reserva-central","movie","Central do Brasil","","","1998","https://image.tmdb.org/t/p/w500/mxPuOyRJQbfopmXxHrY8d5lrMlK.jpg","https://image.tmdb.org/t/p/w780/mxPuOyRJQbfopmXxHrY8d5lrMlK.jpg","","Brasil profundo, cartas e dignidade.","","",8.2,0,B.u,D.Ra,B.u,D.hh,D.hD,B.u,B.u,B.u,B.u,B.u,"","","",0,0,0)
D.Qh=x([D.dhI,D.dhO,D.dhR,D.dhJ,D.dhD,D.dhE,D.dhL,D.dhS,D.dhQ,D.dhN,D.dhF,D.dhH,D.dhK,D.dhP,D.dhG,D.dhM,D.dhC,D.dhB],y.Z)
D.dG1=new A.W("filmes","Filmes")
D.dDQ=new A.W("series","S\xe9ries")
D.dHs=new A.W("docs","Document\xe1rios")
D.cvI=x([A6.t8,D.dG1,D.dDQ,D.dHs],A.G("o<+(c,c)>"))
D.aV7=new A.E(0.5490196078431373,0.9019607843137255,0.09803921568627451,0.25882352941176473,B.p)
D.dUr=new A.eX(D.aV7,B.G,14)
D.cZ1=x([D.dUr],A.G("o<eX>"))
D.dgA={flatrate:0,assinatura:1,streaming:2,incluido:3,free:4,gratis:5,ads:6,anuncios:7,rent:8,aluguel:9,buy:10,compra:11}
D.ama=new A.a4(D.dgA,["assinatura","assinatura","assinatura","assinatura","gratis","gratis","anuncios","anuncios","aluguel","aluguel","compra","compra"],y.w)
D.dgx={assinatura:0,gratis:1,anuncios:2,aluguel:3,compra:4}
D.amp=new A.a4(D.dgx,[0,1,2,3,4],A.G("a4<c,p>"))
D.S3={"12 Homens e uma Senten\xe7a":0,"Quest\xe3o de Honra":1,"Erin Brockovich":2,"Julgamento em Nuremberg":3,"Better Call Saul":4,Suits:5,"O Poderoso Chef\xe3o":6,"O Advogado do Diabo":7,"Filad\xe9lfia":8,"O Sol \xe9 para Todos":9,"How to Get Away with Murder":10,"Law & Order":11,"O Veredito":12,"A Rede Social":13,"A Grande Aposta":14,Carandiru:15,"Tropa de Elite":16,"Central do Brasil":17}
D.d82=new A.a4(D.S3,["Um jurado obriga os outros onze a olhar a prova de novo, sem pressa e sem preconceito. Para quem estuda Direito, \xe9 uma aula viva de d\xfavida razo\xe1vel, \xf4nus da prova e argumenta\xe7\xe3o: uma condena\xe7\xe3o n\xe3o pode nascer de impress\xe3o, precisa resistir a perguntas s\xe9rias. Repare como cada certeza inicial cai quando algu\xe9m pergunta de onde ela veio, como a testemunha \xe9 testada sem gritaria e como o grupo separa fato, infer\xeancia e antipatia pelo r\xe9u. \xc9 o filme para assistir antes de estudar Tribunal do J\xfari, prova penal e sustenta\xe7\xe3o oral, porque mostra que convencer n\xe3o \xe9 falar mais alto, \xe9 desmontar a d\xfavida ponto a ponto.","Um advogado militar precisa provar que uma ordem ilegal, vinda de cima, causou a morte de um soldado. A obra mostra interrogat\xf3rio, hierarquia, lealdade e o limite entre obedecer e cometer crime. Para o estudante, o ganho est\xe1 em ver como uma tese se constr\xf3i: primeiro o acordo f\xe1cil, depois a prova que n\xe3o fecha, depois a pergunta certa na hora certa diante da testemunha mais poderosa da sala. Ajuda em Direito Militar, Direito Penal e processo, e ensina que autoridade n\xe3o substitui prova, nem ordem de superior apaga responsabilidade.","Uma assistente sem diploma de Direito investiga contamina\xe7\xe3o de \xe1gua e junta centenas de fam\xedlias contra uma empresa poderosa. Mostra que caso grande come\xe7a com documento, visita, escuta e prova bem organizada. Para quem estuda, \xe9 a parte que a faculdade quase n\xe3o mostra: ir at\xe9 a pessoa, ouvir a hist\xf3ria inteira, cruzar prontu\xe1rio, endere\xe7o e data, e transformar sofrimento solto em prova que um juiz consegue ler. Fortalece responsabilidade civil, Direito Ambiental e a\xe7\xe3o coletiva, e ensina que confian\xe7a do cliente tamb\xe9m \xe9 t\xe9cnica de trabalho.","Ju\xedzes que serviram a um regime criminoso s\xe3o julgados depois da guerra. A pergunta central continua atual: obedecer \xe0 lei injusta protege quem participou da injusti\xe7a? Para o estudante de Direito, \xe9 o filme que obriga a pensar al\xe9m do artigo decorado, porque coloca frente a frente legalidade, consci\xeancia, Direitos Humanos e responsabilidade do Estado. Repare nos argumentos da defesa, que s\xe3o tecnicamente bons, e em como a acusa\xe7\xe3o responde sem apelar s\xf3 para emo\xe7\xe3o. Ajuda em Direito Internacional, justi\xe7a de transi\xe7\xe3o e argumenta\xe7\xe3o moral com base jur\xeddica.","A queda lenta de Jimmy McGill mostra como pequenas concess\xf5es viram fraude, capta\xe7\xe3o indevida e crime. \xc9 estudo de \xe9tica profissional sem discurso pronto, epis\xf3dio ap\xf3s epis\xf3dio. Para o estudante, vale porque ningu\xe9m acorda um dia decidindo virar criminoso: a s\xe9rie mostra a desculpa de cada passo, o cliente que n\xe3o devia aceitar, o atalho que parece inofensivo e o pre\xe7o que chega depois. Ajuda no Estatuto da OAB, em conflito de interesse e em processo penal, e treina o olhar para reconhecer o momento exato em que a linha foi cruzada.","Negocia\xe7\xe3o, estrat\xe9gia e bastidores de um grande escrit\xf3rio, com o risco permanente de um segredo destruir carreiras. Ajuda a ver Direito Empresarial como jogo de prova, prazo, reputa\xe7\xe3o e acordo. Para o estudante, o valor est\xe1 menos no glamour e mais no m\xe9todo: preparar a reuni\xe3o, conhecer o documento do outro lado, saber o que n\xe3o revelar e perceber quando o acordo vale mais que a vit\xf3ria no tribunal. Tamb\xe9m serve de alerta, porque o segredo da dupla \xe9 exerc\xedcio ilegal da profiss\xe3o, e a s\xe9rie mostra o custo de sustentar uma mentira profissional.","Uma fam\xedlia criminosa funciona como Estado paralelo, com regra, puni\xe7\xe3o e lealdade pr\xf3prias. Para o estudante, ajuda a entender crime organizado, poder informal e por que institui\xe7\xe3o fraca abre espa\xe7o para m\xe1fia. Repare que a fam\xedlia vende prote\xe7\xe3o, resolve disputa e cobra obedi\xeancia, exatamente o que o Estado deveria fazer e n\xe3o faz. Isso rende estudo s\xe9rio de Direito Penal, corrup\xe7\xe3o e sociologia jur\xeddica, e treina a leitura de estrutura criminosa: quem manda, quem executa, quem lava o dinheiro e quem protege de fora.","Um advogado talentoso troca \xe9tica por vit\xf3ria, dinheiro e vaidade. A obra \xe9 um alerta direto para quem vai advogar: ganhar a qualquer custo pode custar cliente, fam\xedlia e a pr\xf3pria consci\xeancia. Para o estudante, repare na sequ\xeancia das concess\xf5es: primeiro defender quem ele sabe que \xe9 culpado usando truque, depois aceitar o cliente que n\xe3o devia, depois chamar vaidade de ambi\xe7\xe3o saud\xe1vel. Ajuda no Estatuto da OAB, na defesa criminal e na responsabilidade do advogado, e deixa a pergunta que todo profissional deveria fazer antes de aceitar um caso.","Um advogado demitido por preconceito processa o escrit\xf3rio e precisa provar discrimina\xe7\xe3o diante de um j\xfari tamb\xe9m cheio de preconceitos. \xc9 aula de igualdade, prova e coragem profissional. Para o estudante, o ponto forte \xe9 ver como se prova o que ningu\xe9m admite: documento, compara\xe7\xe3o com colegas, contradi\xe7\xe3o de testemunha e a coragem de sustentar a tese diante de quem j\xe1 decidiu contra. Fortalece Direito Constitucional, Direito do Trabalho e acesso \xe0 Justi\xe7a, e treina empatia sem perder a t\xe9cnica.","Atticus Finch defende um homem negro acusado injustamente em uma cidade racista. Mostra devido processo, presun\xe7\xe3o de inoc\xeancia e o dever de defender mesmo quando a multid\xe3o j\xe1 condenou. Para o estudante, \xe9 a defesa t\xe9cnica feita com calma: pergunta curta, prova confrontada, testemunha desmontada sem humilhar, e a coragem de perder sabendo que fez o trabalho certo. Ajuda em presun\xe7\xe3o de inoc\xeancia, Tribunal do J\xfari e Direitos Humanos, e ensina que o advogado n\xe3o defende s\xf3 o cliente, defende o processo inteiro.","Uma professora de Direito Penal usa casos reais e segredos perigosos para ensinar defesa criminal. Mostra prova, estrat\xe9gia e o pre\xe7o de cruzar a linha entre defender e encobrir. Para o estudante, vale pelo racioc\xednio de caso: \xe1libi, contradi\xe7\xe3o, prova que falta e a pergunta que muda o rumo do julgamento. Mas assista com olhar cr\xedtico, porque a s\xe9rie romantiza atalho ilegal, e justamente a\xed est\xe1 o estudo: separar a t\xe9cnica de defesa, que \xe9 leg\xedtima, do encobrimento, que \xe9 crime. Ajuda em Direito Penal, processo penal e \xe9tica profissional.","Cada epis\xf3dio separa investiga\xe7\xe3o policial e acusa\xe7\xe3o no tribunal. \xc9 uma forma r\xe1pida de ver inqu\xe9rito, den\xfancia, prova, acordo e julgamento funcionando em sequ\xeancia. Para o estudante, o formato \xe9 o professor: metade do epis\xf3dio mostra como a prova nasce e pode nascer errada, a outra metade mostra o que sobra dela diante do juiz. Ajuda a separar os pap\xe9is de pol\xedcia, Minist\xe9rio P\xfablico, defesa e juiz, e treina leitura de caso sem se apaixonar pela primeira vers\xe3o dos fatos. \xd3timo para revisar processo penal em epis\xf3dios curtos.","Um advogado em decad\xeancia enfrenta um caso de erro m\xe9dico contra institui\xe7\xe3o poderosa. Mostra responsabilidade civil, prova pericial e reconstru\xe7\xe3o profissional sem romantizar a advocacia. Para o estudante, repare no trabalho invis\xedvel: achar a testemunha certa, preparar o perito, aguentar a press\xe3o pelo acordo e decidir quando o julgamento vale o risco para o cliente. Ajuda em responsabilidade civil, indeniza\xe7\xe3o e prova pericial, e ensina que reputa\xe7\xe3o profissional se reconstr\xf3i com preparo, n\xe3o com discurso.","A cria\xe7\xe3o do Facebook vira disputa por sociedade, ideia, contrato e dinheiro. Para estudante, \xe9 mapa pr\xe1tico de Direito Empresarial, propriedade intelectual e prova de autoria. Repare como tudo que n\xe3o foi escrito vira briga depois: quem era s\xf3cio, de quem era a ideia, o que foi prometido numa conversa. Ajuda em contratos, sociedade e propriedade intelectual, e deixa a li\xe7\xe3o mais \xfatil da advocacia preventiva: acordo bom \xe9 acordo escrito antes do dinheiro aparecer.","Poucas pessoas enxergam a fraude do mercado imobili\xe1rio antes da crise de 2008. Mostra regula\xe7\xe3o fraca, incentivo perverso e como documento financeiro esconde risco. Para o estudante de Direito, o ganho \xe9 entender que fraude grande raramente \xe9 um vil\xe3o s\xf3: \xe9 regra mal feita, fiscal que n\xe3o fiscaliza, banco que lucra com o risco dos outros e contrato que ningu\xe9m l\xea. Ajuda em Direito Financeiro, regula\xe7\xe3o e responsabilidade, e treina leitura cr\xedtica de documento t\xe9cnico, habilidade que serve em qualquer \xe1rea.","A vida dentro do pres\xeddio e o massacre de 1992 mostram o sistema prisional brasileiro sem maquiagem. Ajuda a estudar direitos do preso, viol\xeancia estatal e fal\xeancia da pena. Para o estudante, \xe9 o encontro entre a lei de execu\xe7\xe3o penal e a realidade: o que a norma promete em sa\xfade, dignidade e ressocializa\xe7\xe3o, e o que a superlota\xe7\xe3o entrega. Fortalece execu\xe7\xe3o penal, Direitos Humanos e responsabilidade do Estado, e treina o olhar humano sem perder o rigor jur\xeddico ao analisar um massacre cometido por agentes p\xfablicos.","Pol\xedcia, corrup\xe7\xe3o, tr\xe1fico e press\xe3o pol\xedtica se misturam no Rio de Janeiro. A obra ajuda a discutir seguran\xe7a p\xfablica, abuso de autoridade e limite da for\xe7a do Estado. Para o estudante, o estudo est\xe1 em separar efic\xe1cia de legalidade: uma opera\xe7\xe3o pode funcionar e ainda assim violar direito, e \xe9 o Direito que diz onde a for\xe7a p\xfablica para. Ajuda em Direito Penal, abuso de autoridade e corrup\xe7\xe3o, e rende debate s\xe9rio sobre o que o Estado pode fazer em nome da ordem.","Uma ex-professora que escreve cartas para analfabetos atravessa o Brasil com um menino em busca do pai. Mostra dignidade, acesso a direitos e o Brasil que n\xe3o aparece no processo. Para o estudante, \xe9 o lembrete de que por tr\xe1s de cada peti\xe7\xe3o existe uma pessoa que muitas vezes nem consegue ler o que assinou. Ajuda em dignidade da pessoa humana, Direito de Fam\xedlia, crian\xe7a e adolescente e acesso \xe0 Justi\xe7a, e treina a escuta que nenhum c\xf3digo ensina."],y.w)
D.d83=new A.a4(D.S3,["Depois de um julgamento por homic\xeddio, doze jurados se re\xfanem para decidir se um jovem \xe9 culpado de matar o pai. Ao discutirem as provas, preconceitos, pressa e certezas fracas de cada um v\xeam \xe0 tona, e um \xfanico jurado obriga o grupo a olhar o caso de novo.","Um jovem advogado da Marinha, conhecido por fechar acordos, \xe9 designado para defender dois fuzileiros acusados de matar um colega. Ao lado de uma colega mais determinada, ele investiga a alega\xe7\xe3o de que os dois cumpriram uma ordem disciplinar n\xe3o oficial, colocando a conduta dos oficiais superiores sob suspeita.","Uma m\xe3e de tr\xeas filhos, em dificuldade financeira, consegue emprego em um escrit\xf3rio de advocacia e percebe registros m\xe9dicos ligados a moradores de uma cidade vizinha. Ao investigar, ela descobre uma poss\xedvel tentativa de uma grande empresa de esconder a contamina\xe7\xe3o que adoece a comunidade.","Em 1947, quatro ju\xedzes alem\xe3es que serviram ao regime nazista s\xe3o julgados por um tribunal militar por crimes contra a humanidade. O juiz presidente ouve testemunhas e provas enquanto acusa\xe7\xe3o e defesa debatem at\xe9 onde vai a responsabilidade de quem aplicou leis injustas.","Seis anos antes de conhecer Walter White, um advogado pequeno e endividado tenta sobreviver e encontrar seu lugar no mundo. Trabalhando ao lado de um homem que resolve problemas por fora da lei, ele come\xe7a a jornada que o transforma em advogado de criminosos.","Um jovem brilhante que abandonou a faculdade entra por acaso numa entrevista em um grande escrit\xf3rio de Nova York, fugindo de um neg\xf3cio de drogas que deu errado. Um advogado experiente, cansado dos formados convencionais, aposta nele, e os dois formam uma dupla improv\xe1vel no mundo jur\xeddico.","Uma poderosa fam\xedlia criminosa \xedtalo-americana atravessa lealdade, influ\xeancia e conflito na Nova York do p\xf3s-guerra. Depois que o patriarca sobrevive a um atentado, o filho mais novo assume a prote\xe7\xe3o da fam\xedlia e \xe9 puxado para o mundo que sempre tentou evitar.","Um advogado de defesa ambicioso da Fl\xf3rida aceita um cargo prestigiado em um escrit\xf3rio de Nova York, onde o sucesso vem com apostas cada vez maiores. Conforme a carreira decola, ele come\xe7a a suspeitar que o chefe tem um plano muito mais sombrio.","Um advogado demitido de um grande escrit\xf3rio por preconceito processa os antigos chefes e precisa provar a discrimina\xe7\xe3o diante de um j\xfari tamb\xe9m cheio de preconceitos. Ao lado dele, um advogado inicialmente relutante aprende a enxergar o caso e a pessoa por tr\xe1s do processo.","Numa pequena cidade do Alabama, duas crian\xe7as exploram a vizinhan\xe7a e se perguntam sobre um vizinho recluso. O pai delas, advogado vi\xfavo, assume a defesa de um homem negro acusado de um crime, expondo as crian\xe7as ao racismo e ao preconceito da cidade.","Um grupo ambicioso de estudantes de Direito e a brilhante e misteriosa professora de defesa criminal se envolvem numa trama de assassinato que amea\xe7a abalar a universidade e mudar a vida de todos.","Detetives investigam crimes graves, juntam provas e interrogam suspeitos at\xe9 a pris\xe3o. Depois, a promotoria prepara o caso para o tribunal, e as duas equipes enfrentam perguntas dif\xedceis sobre prova, responsabilidade e justi\xe7a em Nova York.","Um advogado em decad\xeancia recebe um caso de erro m\xe9dico que parecia destinado a um acordo fora do tribunal. Ao preparar o processo, ele decide levar a quest\xe3o ao j\xfari, buscando responsabilizar os culpados e reconstruir a pr\xf3pria reputa\xe7\xe3o.","Um estudante e programador de Harvard desenvolve uma ideia que cresce e vira uma rede social global. Com o sucesso v\xeam riqueza e influ\xeancia, mas tamb\xe9m complica\xe7\xf5es pessoais e jur\xeddicas, incluindo processos movidos por pessoas do passado dele.","Enquanto o mercado imobili\xe1rio dos Estados Unidos caminha para o colapso de 2008, alguns poucos de fora do sistema enxergam os sinais de alerta e apostam contra ele. As apostas atraem outros investidores e revelam por dentro o sistema financeiro \xe0 beira da crise.","Um m\xe9dico entra num pres\xeddio brasileiro superlotado para conduzir um programa de preven\xe7\xe3o \xe0 AIDS e come\xe7a a ouvir as hist\xf3rias dos presos. O dia a dia deles revela uma comunidade complexa, marcada por pobreza, crime, rela\xe7\xf5es, humor, doen\xe7a e tens\xe3o crescente atr\xe1s dos muros.","Com o Rio se preparando para a visita do papa em 1997, um capit\xe3o de uma unidade policial de elite recebe a miss\xe3o de reduzir o perigo dos traficantes numa favela pr\xf3xima. No meio da opera\xe7\xe3o, ele procura um sucessor, enquanto os recrutas enfrentam a press\xe3o de policiar uma cidade violenta e complexa.","Uma ex-professora que escreve cartas para quem n\xe3o sabe ler parte com um menino cuja m\xe3e morreu em busca do pai que ele nunca conheceu. A viagem pelo Brasil aproxima os dois companheiros improv\xe1veis."],y.w)
D.cib=x(["Treina argumenta\xe7\xe3o e escuta antes de concluir","Mostra d\xfavida razo\xe1vel funcionando na pr\xe1tica","Ajuda a separar fato, infer\xeancia e preconceito","\xd3timo para revisar Tribunal do J\xfari e prova penal"],y.s)
D.ckV=x(["Tribunal do J\xfari","D\xfavida razo\xe1vel","\xd4nus da prova","Argumenta\xe7\xe3o jur\xeddica"],y.s)
D.dJD=new A.aJ("Um jurado obriga os outros onze a olhar a prova de novo, sem pressa e sem preconceito. Para quem estuda Direito, \xe9 uma aula viva de d\xfavida razo\xe1vel, \xf4nus da prova e argumenta\xe7\xe3o: uma condena\xe7\xe3o n\xe3o pode nascer de impress\xe3o, precisa resistir a perguntas s\xe9rias.",D.cib,D.ckV)
D.cga=x(["Mostra como construir prova contra autoridade","Treina leitura de depoimento e contradi\xe7\xe3o","Ajuda em Direito Militar e Direito Penal","Ensina a sustentar tese sob press\xe3o"],y.s)
D.cId=x(["Direito Militar","Obedi\xeancia hier\xe1rquica","Prova testemunhal","Interrogat\xf3rio"],y.s)
D.dKZ=new A.aJ("Um advogado militar precisa provar que uma ordem ilegal, vinda de cima, causou a morte de um soldado. A obra mostra interrogat\xf3rio, hierarquia, lealdade e o limite entre obedecer e cometer crime.",D.cga,D.cId)
D.cou=x(["Mostra investiga\xe7\xe3o e coleta de prova","Ajuda em responsabilidade civil e ambiental","Ensina valor de ouvir cliente e comunidade","Mostra a\xe7\xe3o coletiva na pr\xe1tica"],y.s)
D.cd2=x(["Direito Ambiental","Responsabilidade civil","A\xe7\xe3o coletiva","Prova documental"],y.s)
D.dJ0=new A.aJ("Uma assistente sem diploma de Direito investiga contamina\xe7\xe3o de \xe1gua e junta centenas de fam\xedlias contra uma empresa poderosa. Mostra que caso grande come\xe7a com documento, visita, escuta e prova bem organizada.",D.cou,D.cd2)
D.cOB=x(["Fortalece Direitos Humanos e Direito Internacional","Mostra responsabilidade de agentes do Estado","Ajuda a pensar lei injusta e consci\xeancia","Treina argumenta\xe7\xe3o moral com base jur\xeddica"],y.s)
D.cvA=x(["Direitos Humanos","Direito Internacional","Responsabilidade do Estado","Justi\xe7a de transi\xe7\xe3o"],y.s)
D.dKw=new A.aJ("Ju\xedzes que serviram a um regime criminoso s\xe3o julgados depois da guerra. A pergunta central continua atual: obedecer \xe0 lei injusta protege quem participou da injusti\xe7a?",D.cOB,D.cvA)
D.cwz=x(["Mostra \xe9tica da advocacia em situa\xe7\xf5es reais","Ajuda a reconhecer conflito de interesse","Treina leitura de motiva\xe7\xe3o e consequ\xeancia","\xd3timo para Estatuto da OAB e processo penal"],y.s)
D.cff=x(["\xc9tica profissional","Estatuto da OAB","Capta\xe7\xe3o de clientela","Crime organizado"],y.s)
D.dIY=new A.aJ("A queda lenta de Jimmy McGill mostra como pequenas concess\xf5es viram fraude, capta\xe7\xe3o indevida e crime. \xc9 estudo de \xe9tica profissional sem discurso pronto, epis\xf3dio ap\xf3s epis\xf3dio.",D.cwz,D.cff)
D.cgJ=x(["Treina negocia\xe7\xe3o e leitura de risco","Mostra contratos e disputas empresariais","Ajuda em \xe9tica e exerc\xedcio ilegal da profiss\xe3o","Ensina import\xe2ncia de prepara\xe7\xe3o e documento"],y.s)
D.cOA=x(["Direito Empresarial","Negocia\xe7\xe3o","Contratos","\xc9tica profissional"],y.s)
D.dJJ=new A.aJ("Negocia\xe7\xe3o, estrat\xe9gia e bastidores de um grande escrit\xf3rio, com o risco permanente de um segredo destruir carreiras. Ajuda a ver Direito Empresarial como jogo de prova, prazo, reputa\xe7\xe3o e acordo.",D.cgJ,D.cOA)
D.cpf=x(["Ajuda em crime organizado e Direito Penal","Mostra poder, corrup\xe7\xe3o e Estado paralelo","Treina an\xe1lise de estrutura criminosa","\xd3timo para sociologia jur\xeddica"],y.s)
D.clT=x(["Crime organizado","Corrup\xe7\xe3o","Estado e poder","Sociologia jur\xeddica"],y.s)
D.dLe=new A.aJ("Uma fam\xedlia criminosa funciona como Estado paralelo, com regra, puni\xe7\xe3o e lealdade pr\xf3prias. Para o estudante, ajuda a entender crime organizado, poder informal e por que institui\xe7\xe3o fraca abre espa\xe7o para m\xe1fia.",D.cpf,D.clT)
D.czJ=x(["Mostra limite \xe9tico da defesa","Ajuda em Estatuto da OAB e processo penal","Treina perceber manipula\xe7\xe3o e vaidade","Ensina que t\xe9cnica sem \xe9tica vira risco"],y.s)
D.cEK=x(["\xc9tica profissional","Defesa criminal","Estatuto da OAB","Responsabilidade do advogado"],y.s)
D.dLK=new A.aJ("Um advogado talentoso troca \xe9tica por vit\xf3ria, dinheiro e vaidade. A obra \xe9 um alerta direto para quem vai advogar: ganhar a qualquer custo pode custar cliente, fam\xedlia e a pr\xf3pria consci\xeancia.",D.czJ,D.cEK)
D.cYE=x(["Fortalece Direito Constitucional e igualdade","Mostra prova de discrimina\xe7\xe3o no trabalho","Ajuda em Direito do Trabalho","Treina empatia e argumenta\xe7\xe3o em j\xfari"],y.s)
D.cGG=x(["Igualdade","Discrimina\xe7\xe3o","Direito do Trabalho","Acesso \xe0 Justi\xe7a"],y.s)
D.dKq=new A.aJ("Um advogado demitido por preconceito processa o escrit\xf3rio e precisa provar discrimina\xe7\xe3o diante de um j\xfari tamb\xe9m cheio de preconceitos. \xc9 aula de igualdade, prova e coragem profissional.",D.cYE,D.cGG)
D.cQq=x(["Ajuda em presun\xe7\xe3o de inoc\xeancia","Mostra racismo e erro judici\xe1rio","Treina defesa t\xe9cnica e humanidade","\xd3timo para Tribunal do J\xfari"],y.s)
D.cdd=x(["Presun\xe7\xe3o de inoc\xeancia","Devido processo legal","Tribunal do J\xfari","Direitos Humanos"],y.s)
D.dL5=new A.aJ("Atticus Finch defende um homem negro acusado injustamente em uma cidade racista. Mostra devido processo, presun\xe7\xe3o de inoc\xeancia e o dever de defender mesmo quando a multid\xe3o j\xe1 condenou.",D.cQq,D.cdd)
D.ceR=x(["Treina racioc\xednio de defesa criminal","Mostra prova, \xe1libi e contradi\xe7\xe3o","Ajuda em processo penal","Alerta sobre \xe9tica e encobrimento"],y.s)
D.cg2=x(["Direito Penal","Processo Penal","Prova criminal","\xc9tica profissional"],y.s)
D.dJ_=new A.aJ("Uma professora de Direito Penal usa casos reais e segredos perigosos para ensinar defesa criminal. Mostra prova, estrat\xe9gia e o pre\xe7o de cruzar a linha entre defender e encobrir.",D.ceR,D.cg2)
D.csq=x(["Mostra fluxo do processo penal","Ajuda a separar pol\xedcia, acusa\xe7\xe3o e juiz","Treina leitura de caso e prova","\xd3timo para revisar processo penal"],y.s)
D.cSx=x(["Processo Penal","Inqu\xe9rito policial","Minist\xe9rio P\xfablico","Julgamento"],y.s)
D.dKF=new A.aJ("Cada epis\xf3dio separa investiga\xe7\xe3o policial e acusa\xe7\xe3o no tribunal. \xc9 uma forma r\xe1pida de ver inqu\xe9rito, den\xfancia, prova, acordo e julgamento funcionando em sequ\xeancia.",D.csq,D.cSx)
D.cfx=x(["Ajuda em responsabilidade civil","Mostra prova pericial e erro m\xe9dico","Treina persist\xeancia e prepara\xe7\xe3o","Ensina peso de acordo contra julgamento"],y.s)
D.ch_=x(["Responsabilidade civil","Erro m\xe9dico","Prova pericial","Indeniza\xe7\xe3o"],y.s)
D.dKk=new A.aJ("Um advogado em decad\xeancia enfrenta um caso de erro m\xe9dico contra institui\xe7\xe3o poderosa. Mostra responsabilidade civil, prova pericial e reconstru\xe7\xe3o profissional sem romantizar a advocacia.",D.cfx,D.ch_)
D.c6E=x(["Ajuda em sociedade e contratos","Mostra propriedade intelectual na pr\xe1tica","Treina leitura de conflito entre s\xf3cios","Ensina valor de acordo escrito"],y.s)
D.cjC=x(["Direito Empresarial","Propriedade intelectual","Contratos","Sociedade"],y.s)
D.dJW=new A.aJ("A cria\xe7\xe3o do Facebook vira disputa por sociedade, ideia, contrato e dinheiro. Para estudante, \xe9 mapa pr\xe1tico de Direito Empresarial, propriedade intelectual e prova de autoria.",D.c6E,D.cjC)
D.cYI=x(["Ajuda em Direito Financeiro e regula\xe7\xe3o","Mostra fraude e conflito de interesse","Treina leitura cr\xedtica de mercado","Ensina impacto social de crise econ\xf4mica"],y.s)
D.c9y=x(["Direito Financeiro","Regula\xe7\xe3o","Fraude","Crise de 2008"],y.s)
D.dJP=new A.aJ("Poucas pessoas enxergam a fraude do mercado imobili\xe1rio antes da crise de 2008. Mostra regula\xe7\xe3o fraca, incentivo perverso e como documento financeiro esconde risco.",D.cYI,D.c9y)
D.cOF=x(["Fortalece execu\xe7\xe3o penal e Direitos Humanos","Mostra realidade prisional brasileira","Ajuda em responsabilidade do Estado","Treina olhar humano sem perder rigor"],y.s)
D.ceN=x(["Execu\xe7\xe3o penal","Sistema prisional","Direitos Humanos","Responsabilidade do Estado"],y.s)
D.dIN=new A.aJ("A vida dentro do pres\xeddio e o massacre de 1992 mostram o sistema prisional brasileiro sem maquiagem. Ajuda a estudar direitos do preso, viol\xeancia estatal e fal\xeancia da pena.",D.cOF,D.ceN)
D.cpB=x(["Ajuda em Direito Penal e seguran\xe7a p\xfablica","Mostra corrup\xe7\xe3o e abuso de autoridade","Treina debate sobre for\xe7a policial","Ensina separar efic\xe1cia de legalidade"],y.s)
D.ct7=x(["Seguran\xe7a p\xfablica","Abuso de autoridade","Corrup\xe7\xe3o","Direito Penal"],y.s)
D.dK7=new A.aJ("Pol\xedcia, corrup\xe7\xe3o, tr\xe1fico e press\xe3o pol\xedtica se misturam no Rio de Janeiro. A obra ajuda a discutir seguran\xe7a p\xfablica, abuso de autoridade e limite da for\xe7a do Estado.",D.cpB,D.ct7)
D.coB=x(["Fortalece Direitos Humanos e dignidade","Mostra acesso \xe0 Justi\xe7a fora do tribunal","Ajuda em Direito de Fam\xedlia e crian\xe7a","Treina empatia com realidade brasileira"],y.s)
D.ck5=x(["Dignidade da pessoa humana","Direito de Fam\xedlia","Crian\xe7a e adolescente","Acesso \xe0 Justi\xe7a"],y.s)
D.dJt=new A.aJ("Uma ex-professora que escreve cartas para analfabetos atravessa o Brasil com um menino em busca do pai. Mostra dignidade, acesso a direitos e o Brasil que n\xe3o aparece no processo.",D.coB,D.ck5)
D.d84=new A.a4(D.S3,[D.dJD,D.dKZ,D.dJ0,D.dKw,D.dIY,D.dJJ,D.dLe,D.dLK,D.dKq,D.dL5,D.dJ_,D.dKF,D.dKk,D.dJW,D.dJP,D.dIN,D.dK7,D.dJt],A.G("a4<c,+(c,O<c>,O<c>)>"))
D.d8L=new C.pa(D.An,0,1,1,0)
D.d8M=new C.pa(D.wp,0,1,1,0)
D.dhU=new A.q(0,1350)
D.aN1=new A.pO(!1,!1,B.o,!1,90,!0,!0,null)
D.dOx=new A.da(D.aN1,null)
D.dzS=new A.dz(0,0,0,0,null,null,D.dOx,null)
D.btE=new A.a7(B.dr,20,B.o,null,null,null)
D.dA5=new A.dz(null,8,8,null,null,null,D.btE,null)
D.cb5=x([B.qF,B.kw,B.oM],y.W)
D.c3G=new A.aZ(B.a2,B.aE,B.O,D.cb5,B.zm,null)
D.aKp=new A.t(null,null,null,null,null,D.c3G,B.l)
D.b2Y=new A.c8(D.aKp,B.ax,null,null)
D.dAe=new A.dz(0,0,0,0,null,null,D.b2Y,null)
D.dAP=new A.ao(42,42)
D.dAQ=new A.ao(56,56)
D.HM=new A.ac(0,0,1080,1350)
D.dOa=new A.ac(72,1085,1008,1197)
D.at2=new A.ac(72,1222,156,1306)
D.at3=new A.ac(72,150,502,795)
D.byq=new A.a7(Ao.rc,20,B.f,null,null,null)
D.euA=new A.H("Ver tudo",null,Ae.bY,null,null,null,null,null,null,null,null)
D.ckm=x([D.byq,B.N,D.euA],y.p)
D.dPV=new A.dl(B.a9,B.d,B.F,B.i,null,B.j,null,0,D.ckm,null)
D.bAX=new A.a7(V.mr,20,B.f,null,null,null)
D.eso=new A.H("Compartilhar esta obra",null,N.dN,null,null,null,null,null,null,null,null)
D.cSh=x([D.bAX,B.ah,D.eso],y.p)
D.dQ9=new A.dl(B.a9,B.aq,B.e,B.i,null,B.j,null,0,D.cSh,null)
D.dex={actor:0,actress:1,cast:2,elenco:3}
D.dTe=new A.c5(D.dex,4,A.G("c5<c>"))
D.evF=new A.H("N\xe3o foi poss\xedvel gerar a imagem para compartilhar agora.",null,null,null,null,null,null,null,null,null,null)
D.dYH=new A.et(D.evF,null,null,null,null,null,null,null,null,null,null,null,null,B.ab,!1,null,null,null,B.t,null)
D.e3Q=new A.u(!0,B.cb,null,null,null,null,11.5,null,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e4u=new A.u(!0,B.cb,null,null,null,null,null,null,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.UF=new A.u(!0,B.f_,null,null,null,null,null,null,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5D=new A.u(!0,B.f,null,null,null,null,13,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8e=new A.u(!0,B.f_,null,null,null,null,null,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8M=new A.u(!0,B.f,null,"PlayfairDisplay",null,null,15,B.q,B.bG,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8Z=new A.u(!0,B.f_,null,null,null,null,15.5,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ea4=new A.u(!0,B.f,null,"PlayfairDisplay",null,null,24,B.al,B.bG,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ec2=new A.u(!0,B.f_,null,null,null,null,null,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ecM=new A.u(!0,B.cb,null,null,null,null,12,null,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ecS=new A.u(!0,B.f,null,"PlayfairDisplay",null,null,28,B.al,B.bG,null,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ee1=new A.u(!0,B.f_,null,null,null,null,16,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eh1=new A.H("Pr\xe9via do compartilhamento",null,F.cJ,null,null,null,null,null,null,null,null)
D.e5j=new A.u(!0,B.cb,null,null,null,null,null,null,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ejD=new A.H("Cuidado de estudante: filme e s\xe9rie dramatizam o Direito. Use a obra para entender o problema, a prova e o conflito, e confira a regra de verdade na lei e no material do aplicativo.",null,D.e5j,null,null,null,null,null,null,null,null)
D.e6G=new A.u(!0,B.cb,null,null,null,null,12,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ekr=new A.H("A disponibilidade pode mudar conforme o cat\xe1logo de cada servi\xe7o.",null,D.e6G,null,null,null,null,null,null,null,null)
D.eo2=new A.H("\xc9 esta imagem que vai para a pessoa.",null,H.V0,null,null,null,null,null,null,null,null)
D.epL=new A.H("Filmes, em segundos",null,Q.V_,B.I,null,null,B.x,null,2,null,null)
D.ecG=new A.u(!0,B.eF,null,"PlayfairDisplay",null,null,12.5,null,B.bG,null,null,null,null,null,null,null,null,null,null,null,null,null,Z.PY,null,null,null)
D.eul=new A.H("Hist\xf3rias que ensinam Direito.",null,D.ecG,null,null,null,B.x,null,1,null,null)
D.e4d=new A.u(!0,B.cb,null,null,null,null,null,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.evw=new A.H("Depois de assistir, abra cada tema no aplicativo e ligue a cena que voc\xea viu com a regra que voc\xea estudou. \xc9 assim que o filme vira revis\xe3o.",null,D.e4d,null,null,null,null,null,null,null,null)
D.fdP=new A.z("filmes-porque-compartilhar",y.O)
D.ffb=new A.z("filmes-porque-ver-tudo",y.O)
D.ffI=new A.z("filmes-painel-imagem-real",y.O)
D.fg5=new A.z("filmes-trailer",y.O)
D.fha=new A.z("filmes-painel-padrao-inicio",y.O)
D.fhb=new A.z("previa-compartilhar-confirmar",y.O)
D.fiS=new A.z("filmes-busca",y.O)
D.fjB=new A.z("filmes-porque-folha",y.O)
D.fky=new A.z("previa-compartilhar-filme",y.O)
D.flC=new A.z("filmes-porque-fechar",y.O)
D.flQ=new A.z("filmes-busca-padrao-inicio",y.O)
D.fnz=new A.z("filmes-compartilhar",y.O)})()};
(a=>{a["G+hKo3NahmFKWLTsnrQWE9rj8O4="]=a.current})($__dart_deferred_initializers__);