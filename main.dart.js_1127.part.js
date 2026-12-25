((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,A_,A0,A1,C={
nt(d){var x=d==null?null:B.b.q(J.a2(d))
return x==null?"":x},
dL7(d,e){var x,w=C.nt(d)
if(w.length===0)return""
x=B.b.nx(w,"image.tmdb.org/")
if(x>0)w="https://"+B.b.az(w,x)
if(B.b.O(w,"//"))return"https:"+w
if(B.b.O(w,"/"))return"https://image.tmdb.org/t/p/"+(e?"w780":"w342")+w
return w},
aYz(d){var x,w,v,u,t,s,r
if(!y.j.b(d))return B.t
x=A.a([],y.s)
for(w=J.aj(d),v=y.f;w.t();){u=w.gC(w)
if(v.b(u)){t=J.P(u)
s=t.h(u,"nome")
if(s==null)s=t.h(u,"name")
if(s==null)s=t.h(u,"title")
t=s==null?t.h(u,"titulo"):s
t=t==null?null:B.b.q(J.a2(t))
r=t==null?"":t}else{t=u==null?null:B.b.q(J.a2(u))
r=t==null?"":t}if(r.length!==0&&!B.c.k(x,r))x.push(r)}return x},
e9S(d){var x
if(y.j.b(d)){x=J.bB(d,new C.dAR(),y.N).bE(0,new C.dAS())
x=A.G(x,x.$ti.i("J.E"))}else x=A.a([],y.s)
return x},
aYV(d){var x=C.nt(d),w=A.jA(B.b.O(x,"//")?"https:"+x:x)
if(w==null||!w.ga7F())return""
if(w.gee()!=="https"&&w.gee()!=="http")return""
return w.n(0)},
eOL(d,e){var x=d.toLowerCase(),w=A.hH(1,B.b.q(e),B.aU,!0)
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
eI4(d){var x=A.a([],y.y),w=new C.dCf(new C.dCd(A.au(y.N),x)),v=J.P(d)
w.$1(v.h(d,"providers"))
w.$1(v.h(d,"providers_json"))
w.$1(v.h(d,"onde_assistir"))
w.$1(v.h(d,"onde_assistir_json"))
w.$1(v.h(d,"streaming"))
w.$1(v.h(d,"servicos"))
B.c.b9(x,new C.dCe())
return x},
eGB(d){var x,w,v,u,t,s
for(x=["onde_assistir_url","providers_link","watch_url","link_assistir","justwatch_url"],w=x.length,v=J.P(d),u=0;u<w;++u){t=C.aYV(v.h(d,x[u]))
if(t.length!==0)return t}s=v.h(d,"providers")
if(y.f.b(s))for(x=["link","url","justwatch_url"],w=x.length,v=J.P(s),u=0;u<w;++u){t=C.aYV(v.h(s,x[u]))
if(t.length!==0)return t}return""},
e46(d){var x
switch(d.a){case 0:x="Sem marca"
break
case 1:x="Quero ver"
break
case 2:x="Assistindo"
break
case 3:x="J\xe1 vi"
break
default:x=null}return x},
evP(d){var x
switch(d.a){case 0:x=B.cX
break
case 1:x=B.cX
break
case 2:x=B.dx
break
case 3:x=B.d5
break
default:x=null}return x},
e9a(d){var x,w,v,u,t,s,r,q,p,o,n,m="elenco_json",l=null,k=J.P(d),j=y.j,i=j.b(k.h(d,m))&&J.cf(j.a(k.h(d,m)))?k.h(d,m):k.h(d,"elenco")
if(!j.b(i))return D.h7
x=A.a([],y.V)
w=A.au(y.N)
for(k=J.aj(i),j=y.s,v=y.f;k.t();){u=k.gC(k)
t=A.ed()
if(v.b(u)){s=J.P(u)
r=s.h(u,"tipo")
if(r==null)r=s.h(u,"type")
r=r==null?l:B.b.q(J.a2(r))
if(r==null)r=""
q=r.toLowerCase()
if(q==="crew"||q==="equipe")continue
r=s.h(u,"personagem")
if(r==null)r=s.h(u,"character")
if(r==null)r=s.h(u,"papel")
if(r==null)r=s.h(u,"role")
p=r==null?l:B.b.q(J.a2(r))
if(p==null)p=""
if(D.dKX.k(0,p.toLowerCase()))p=""
r=s.h(u,"nome")
if(r==null)r=s.h(u,"name")
if(r==null)r=s.h(u,"full_name")
r=r==null?l:B.b.q(J.a2(r))
if(r==null)r=""
o=s.h(u,"foto_url")
if(o==null)o=s.h(u,"headshot_url")
if(o==null)o=s.h(u,"profile_path")
s=C.dL7(o==null?s.h(u,"foto"):o,!1)
s=A.h2(s,"/t/p/w500/","/t/p/w185/",0)
if(t.b!==t)A.aF(A.OP(t.a))
s=t.b=new C.CW(r,p,s)}else{s=u==null?l:B.b.q(J.a2(u))
n=A.a((s==null?"":s).split("\xb7"),j)
s=B.b.q(B.c.gN(n))
r=n.length>1?B.b.q(B.c.a3(B.c.ff(n,1),"\xb7")):""
if(t.b!==t)A.aF(A.OP(t.a))
s=t.b=new C.CW(s,r,"")}s=s.a
if(s.length!==0)s=!w.E(0,s.toLowerCase())
else s=!0
if(s)continue
s=t.b
if(s===t)A.aF(A.xP(t.a))
x.push(s)}return x},
esC(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4,a5,a6,a7,a8){return new C.fI(p,a6,a7,t,a3,d,v,e,a8,u,s,a0,q,k,o,g,l,m,x,f,a4,a1,a2,w,j,h,i,a5,n,r)},
esE(d){return C.esD(d)},
esD(b6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8="detalhes_api_json",a9=null,b0="duracao_min",b1="temporadas",b2="episodios",b3=J.P(b6),b4=y.f,b5=b4.b(b3.h(b6,a8))?A.bQ(b4.a(b3.h(b6,a8)),y.N,y.z):B.bH
b4=C.nt(b3.h(b6,"id"))
x=C.nt(b3.h(b6,"tipo")).length===0?"movie":C.nt(b3.h(b6,"tipo"))
w=C.nt(b3.h(b6,"titulo"))
v=C.nt(b3.h(b6,"titulo_original"))
u=C.nt(b3.h(b6,"sinopse"))
t=C.nt(b3.h(b6,"ano"))
s=A.c7(b3.h(b6,"nota"))
if(s==null)s=a9
if(s==null)s=0
r=A.c7(b3.h(b6,b0))
r=r==null?a9:B.l.a8(r)
if(r==null)r=A.b7(C.nt(b3.h(b6,b0)),a9)
if(r==null)r=0
q=C.dL7(b3.h(b6,"poster_url"),!1)
p=C.dL7(b3.h(b6,"backdrop_url"),!0)
o=C.nt(b3.h(b6,"trailer_youtube_id"))
n=C.e9S(b3.h(b6,"generos"))
m=C.e9S(b3.h(b6,"categorias_juridicas"))
l=b3.h(b6,"porque_assistir")
l=C.nt(l==null?b3.h(b6,"por_que_assistir"):l)
k=b3.h(b6,"beneficios_estudante")
k=C.aYz(k==null?b3.h(b6,"beneficios"):k)
j=b3.h(b6,"temas_estudo")
j=C.aYz(j==null?b3.h(b6,"temas"):j)
i=b3.h(b6,"diretor")
i=C.nt(i==null?b5.h(0,"diretor"):i)
h=b3.h(b6,"classificacao_indicativa")
h=C.nt(h==null?b5.h(0,"classificacao"):h)
g=A.c7(b3.h(b6,b1))
g=g==null?a9:B.l.a8(g)
if(g==null){g=A.c7(b5.h(0,b1))
g=g==null?a9:B.l.a8(g)}if(g==null)g=0
f=A.c7(b3.h(b6,b2))
f=f==null?a9:B.l.a8(f)
if(f==null){f=A.c7(b5.h(0,b2))
f=f==null?a9:B.l.a8(f)}if(f==null)f=0
e=A.c7(b5.h(0,"nota_critica"))
if(e==null)e=a9
if(e==null)e=0
d=C.nt(b5.h(0,"data_lancamento"))
a0=C.aYz(b5.h(0,"redes"))
a1=C.aYz(b5.h(0,"semelhantes"))
a2=C.aYz(b5.h(0,"premios"))
a3=C.e9a(b6)
a4=A.a3(a3).i("aa<1,c>")
a3=A.G(new A.aa(a3,new C.brt(),a4),a4.i("at.E"))
a4=C.e9a(b6)
a5=C.eI4(b6)
a6=C.eGB(b6)
a7=b3.h(b6,"providers_atualizado_em")
if(a7==null)a7=b3.h(b6,"onde_assistir_atualizado_em")
if(a7==null)a7=b3.h(b6,"watchmode_atualizado_em")
return C.esC(t,p,k,m,h,d,i,r,a3,a4,f,n,b4,s,e,a6,v,l,q,a2,a5,C.nt(a7==null?b3.h(b6,"providers_updated_at"):a7),a0,a1,u,j,g,x,w,o)},
erx(d){var x,w,v,u=null,t=B.c.eC(D.a9m,new C.blI(d),new C.blJ()),s=A.c7(d.h(0,"p"))
if(s==null)s=u
if(s==null)s=0
x=A.c7(d.h(0,"t"))
x=x==null?u:B.l.a8(x)
if(x==null)x=1
w=A.c7(d.h(0,"e"))
w=w==null?u:B.l.a8(w)
if(w==null)w=1
v=A.c7(d.h(0,"n"))
v=v==null?u:B.l.a8(v)
return new C.oE(t,s,x,w,v==null?0:v)},
eda(d2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7=null,c8="[^a-z0-9]+",c9=y.N,d0=y.d,d1=A.H(c9,d0)
for(x=0;x<18;++x){w=D.Pu[x]
v=A.R(c8,!0,!1,!1,!1)
d1.m(0,A.a6(w.c.toLowerCase(),v,""),w)}u=A.au(c9)
t=A.a([],y.Z)
c9=A.G(d2,d0)
B.c.v(c9,D.Pu)
d0=c9.length
x=0
for(;x<c9.length;c9.length===d0||(0,A.I)(c9),++x){w=c9[x]
v=w.c
if(B.b.q(v).length===0)continue
s=A.R(c8,!0,!1,!1,!1)
r=A.a6(v.toLowerCase(),s,"")
if(!u.E(0,r))continue
q=d1.h(0,r)
p=D.d0b.h(0,v)
s=w.r
if(s.length!==0)o=s
else o=q==null?c7:q.r
n=w.w
if(n.length!==0)m=n
else m=q==null?c7:q.w
l=D.d0a.h(0,v)
if(l==null){l=w.e
if(!(l.length!==0))l=q==null?c7:q.e}k=w.x
if(k.length!==0)j=k
else j=q==null?c7:q.x
i=D.d09.h(0,v)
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
t.push(new C.fI(w.a,w.b,v,w.d,l,w.f,s,o,n,m,h,g,w.as,w.at,w.ax,w.ay,k,j,i,f,e,a5,a6,a7,d,a0,a4,a1,a2,a3))}return t},
eeQ(d){var x,w,v=d.cx
if(v.length===0)x="Procure nos servi\xe7os legais no Brasil."
else{v=new A.aa(v,new C.dNM(),A.a3(v).i("aa<1,c>")).dd(0)
x="Assista em: "+A.kD(v,6,A.N(v).c).a3(0,", ")+"."}v=d.f
v=v.length===0?"":" ("+v+")"
v=A.a(["\ud83c\udfac "+d.c+v],y.s)
w=B.b.q(d.y)
if(w.length!==0)v.push(w)
v.push(x)
v.push("Veja no Estudos Jur\xeddicos, uso profissional. Android, Apple e Web:")
v.push("https://direitoprime.com.br/ir/filme/"+A.hH(2,d.a,B.aU,!1))
return B.c.a3(v,"\n\n")},
apZ(d){return C.eFM(d)},
eFM(d){var x=0,w=A.l(y.n),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$apZ=A.h(function(e,a0){if(e===1){t.push(a0)
x=u}for(;;)switch(x){case 0:u=4
k=d.r
j=G.dEm(k)
s=j==null?G.dEm(d.w):j
x=s!=null?7:8
break
case 7:x=9
return A.b($.p9().eX(0,s),$async$apZ)
case 9:r=a0
x=10
return A.b(A.zo(J.nz(J.aro(r)),!0,null,null),$async$apZ)
case 10:q=a0
x=11
return A.b(q.jc(),$async$apZ)
case 11:p=a0
i=p.b
v=i
x=1
break
case 8:h=d.w
o=h.length!==0?h:k
if(J.aq(o)===0){v=null
x=1
break}n=new A.bC(new A.aT($.b9,y.J),y.a)
m=new A.oH(o,1,null,B.cj).aj(B.bxS)
l=A.ed()
l.sf1(new A.n6(new C.dAi(m,l,n),null,new C.dAj(m,l,n),!0))
J.ekG(m,l.bj())
i=n.a.lq(0,B.fa,new C.dAk())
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
return A.k($async$apZ,w)},
a39(d,e,f,g,h,i,j,k,l,m){var x=null,w=A.o1("\u2026",B.cl,x,i,x,A.bz(x,x,x,x,x,x,x,x,x,A.ae(x,x,g,x,x,x,x,x,x,x,x,k,x,x,j,x,f,!0,x,x,x,x,x,x,x,x),e),B.ag,B.bE,x,B.hH,B.bN)
w.Vc(h)
w.aL(d,new A.v(l,m))},
Mx(a6){var x=0,w=A.l(y.L),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$Mx=A.h(function(a7,a8){if(a7===1){t.push(a8)
x=u}for(;;)switch(x){case 0:$.aH()
m=new A.Df(new A.B5())
s=A.atd(m,D.Hi)
l=A.b3()
l.r=B.L.gB(0)
s.di(D.Hi,l)
x=3
return A.b(C.apZ(a6),$async$Mx)
case 3:k=a8
l=k!=null
if(l){j=k.c
i=k.d
h=A.b3()
h.z=B.jd
s.qR(k,new A.af(0,0,j,i),D.Hi,h)}j=A.b3()
j.sfT(A.bi5(B.N,D.d9N,A.a([B.C.j(0.42),B.C.j(0.94)],y.W),null,B.Q,null))
s.di(D.Hi,j)
C.a39(s,"TEM\xc1TICA JUR\xcdDICA",1.25,B.ke,900,1,B.q,34,72,64)
if(l){g=A.d2(D.ary,Ai.RS)
J.bJ(s.c.save())
s.c.clipRRect(A.x6(g),$.x9(),!0)
l=k.c
j=k.d
i=A.b3()
i.z=B.jd
s.qR(k,new A.af(0,0,l,j),D.ary,i)
s.c.restore()
i=A.b3()
i.r=B.f.j(0.35).gB(0)
i.b=B.b8
i.c=3
s.b7(g,i)}C.a39(s,a6.c,1.08,B.f,936,2,B.q,72,72,850)
if(B.c.k(a6.ay,"Document\xe1rio"))l="Document\xe1rio"
else l=a6.b==="tv"?"S\xe9rie":"Filme"
l=A.a([l],y.s)
j=a6.f
if(j.length!==0)l.push(j)
if(a6.gfn().length!==0)l.push(a6.gfn())
j=a6.as
if(j>0)l.push("Nota "+B.l.aS(j,1))
C.a39(s,B.c.a3(l,"  \xb7  "),1.25,B.j6,936,1,B.q,34,72,1015)
l=a6.cx
if(l.length===0)f="Procure nos servi\xe7os legais no Brasil"
else{l=new A.aa(l,new C.dIb(),A.a3(l).i("aa<1,c>")).dd(0)
f="Assista em "+A.kD(l,6,A.N(l).c).a3(0,", ")}e=A.d2(D.dFO,D.dsU)
l=A.b3()
l.r=B.o.gB(0)
s.b7(e,l)
C.a39(s,f,1.25,B.f,850,1,B.q,36,118,1122)
u=5
x=8
return A.b($.p9().eX(0,"assets/images/logo-estudos-juridicos.webp"),$async$Mx)
case 8:r=a8
x=9
return A.b(A.zo(J.nz(J.aro(r)),!0,null,null),$async$Mx)
case 9:q=a8
x=10
return A.b(q.jc(),$async$Mx)
case 10:p=a8.b
J.bJ(s.c.save())
l=A.d2(D.arx,D.dsT)
s.c.clipRRect(A.x6(l),$.x9(),!0)
l=p.c
j=p.d
i=A.b3()
i.z=B.jd
s.qR(p,new A.af(0,0,l,j),D.arx,i)
s.c.restore()
u=2
x=7
break
case 5:u=4
a5=t.pop()
o=A.a0(a5)
n=A.ak(a5)
x=7
break
case 4:x=2
break
case 7:C.a39(s,"Estudos Jur\xeddicos",1.25,B.f,500,1,B.q,36,176,1228)
C.a39(s,"USO PROFISSIONAL  \xb7  direitoprime.com.br",1.25,B.c6,560,1,B.q,24,176,1272)
for(a0=760,a1=0;a1<3;++a1){a2=D.c69[a1]
a3=a2==="Android"?128:92
if(a0+a3>1008)a0=760
l=A.d2(new A.af(a0,1240,a0+a3,1288),B.w0)
$.aH()
j=new A.dd(B.b3,B.aX,B.b9,B.ba,B.b6)
j.r=B.f.j(0.14).gB(0)
s.b7(l,j)
C.a39(s,a2,1.25,B.f,a3-20,1,B.q,24,a0+14,1250)
a0+=a3+12}x=12
return A.b(m.E4().aqC(1080,1350),$async$Mx)
case 12:x=11
return A.b(a8.rh(B.EF),$async$Mx)
case 11:a4=a8
if(a4==null)throw A.y(A.aS("imagem de compartilhar vazia"))
v=J.nz(B.eq.gd4(a4))
x=1
break
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Mx,w)},
dU1(){var x,w
try{x=$.b_().b
x===$&&A.f()
return x}catch(w){return null}},
eeD(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=new C.dMX(),j=A.a3(d),i=j.i("S<1>"),h=i.i("J.E"),g=A.G(new A.S(d,new C.dMM(),i),h)
B.c.b9(g,new C.dMN())
x=y.S
j=A.c3(d,0,A.cx(20,"count",x),j.c).bo(0)
x=A.c3(g,0,A.cx(20,"count",x),A.a3(g).c).bo(0)
w=A.kD(new A.S(d,new C.dMO(k),i),20,h)
w=A.G(w,A.N(w).i("J.E"))
v=A.kD(new A.S(d,new C.dMP(k),i),20,h)
v=A.G(v,A.N(v).i("J.E"))
u=A.kD(new A.S(d,new C.dMQ(k),i),20,h)
u=A.G(u,A.N(u).i("J.E"))
t=A.kD(new A.S(d,new C.dMR(k),i),20,h)
t=A.G(t,A.N(t).i("J.E"))
s=A.kD(new A.S(d,new C.dMS(),i),20,h)
s=A.G(s,A.N(s).i("J.E"))
r=A.kD(new A.S(d,new C.dMT(),i),20,h)
r=A.G(r,A.N(r).i("J.E"))
q=A.a([new A.Y("Em alta",j),new A.Y("Maiores notas",x),new A.Y("Criminal",w),new A.Y("Tribunal e J\xfari",v),new A.Y("Advocacia",u),new A.Y("Direitos Humanos",t),new A.Y("S\xe9ries jur\xeddicas",s),new A.Y("Document\xe1rios",r)],y.X)
p=new A.aa(q,new C.dMU(),y.E).dd(0)
j=A.au(y.N)
for(x=d.length,o=0;o<d.length;d.length===x||(0,A.I)(d),++o)j.v(0,d[o].ay)
n=A.G(j,j.$ti.c)
B.c.ex(n)
for(j=n.length,o=0;o<n.length;n.length===j||(0,A.I)(n),++o){m=n[o]
if(p.k(0,m.toLowerCase()))continue
x=A.kD(new A.S(d,new C.dMV(m),i),20,h)
l=A.G(x,A.N(x).i("J.E"))
if(l.length>=2)q.push(new A.Y(m,l))}j=y._
j=A.G(new A.S(q,new C.dMW(),j),j.i("J.E"))
return j},
ewT(d,e){return new C.Kp(e,d,null)},
dBL(d,e){var x=d.r
if(x.length!==0)return A.dD(A.p(e),new A.aN(B.V,null,B.c0,B.v,A.a([C.dUK(d,e),G.bjv(B.w,new C.dBM(),B.aV,new C.dBN(),!1,G.dWz(x,342),new A.z("filmes-poster-"+d.a,y.O),"Capa de "+d.c)],y.p),null),B.a1,null)
return C.dUK(d,e)},
dUK(d,e){var x,w,v,u=null,t=y.W,s=d.c,r=[A.a([B.eh,D.aRI],t),A.a([B.tW,D.aRG],t),A.a([D.aWc,D.aRE],t),A.a([B.C9,D.aST],t)][B.m.a4(Math.abs(B.b.gG(s)),4)]
t=A.p(e)
x=A.ah(F.ew,1)
w=y.p
s=A.a([D.buE,B.bF,new A.bU(1,B.am,A.d(s,u,3,B.y,u,u,D.e06,u,u,u),u)],w)
v=d.f
if(v.length!==0)B.c.v(s,A.a([B.ah,A.d(v,u,1,u,u,u,L.nV,u,u,u)],w))
return A.r(u,A.x(s,B.n,u,B.d,B.e,0,B.i),B.v,u,u,new A.u(u,u,x,t,u,new A.aY(B.aO,B.b2,B.Q,r,u,u),B.k),u,u,u,u,B.hn,u,u,u)},
dAR:function dAR(){},
dAS:function dAS(){},
uJ:function uJ(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dCd:function dCd(d,e){this.a=d
this.b=e},
dCf:function dCf(d){this.a=d},
dCe:function dCe(){},
yr:function yr(d,e){this.a=d
this.b=e},
CW:function CW(d,e,f){this.a=d
this.b=e
this.c=f},
fI:function fI(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4,a5,a6,a7,a8){var _=this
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
brt:function brt(){},
bru:function bru(){},
brv:function brv(){},
oE:function oE(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
blI:function blI(d){this.a=d},
blJ:function blJ(){},
dNM:function dNM(){},
dAi:function dAi(d,e,f){this.a=d
this.b=e
this.c=f},
dAj:function dAj(d,e,f){this.a=d
this.b=e
this.c=f},
dAk:function dAk(){},
dIb:function dIb(){},
dMX:function dMX(){},
dMM:function dMM(){},
dMN:function dMN(){},
dMO:function dMO(d){this.a=d},
dMP:function dMP(d){this.a=d},
dMQ:function dMQ(d){this.a=d},
dMR:function dMR(d){this.a=d},
dMS:function dMS(){},
dMT:function dMT(){},
dMU:function dMU(){},
dMV:function dMV(d){this.a=d},
dMW:function dMW(){},
Kp:function Kp(d,e,f){this.c=d
this.d=e
this.a=f},
aUd:function aUd(d,e,f,g,h){var _=this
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
d_n:function d_n(d){this.a=d},
d_e:function d_e(d){this.a=d},
d_f:function d_f(){},
cZW:function cZW(){},
cZX:function cZX(){},
cZY:function cZY(){},
d_4:function d_4(){},
d_5:function d_5(){},
d_6:function d_6(d,e){this.a=d
this.b=e},
d_a:function d_a(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d_7:function d_7(d){this.a=d},
d_8:function d_8(){},
d_9:function d_9(){},
d_g:function d_g(){},
d_b:function d_b(d,e,f){this.a=d
this.b=e
this.c=f},
d__:function d__(d,e){this.a=d
this.b=e},
d_c:function d_c(d,e,f){this.a=d
this.b=e
this.c=f},
cZV:function cZV(d,e){this.a=d
this.b=e},
cZU:function cZU(d,e){this.a=d
this.b=e},
cZS:function cZS(d,e){this.a=d
this.b=e},
cZT:function cZT(d,e){this.a=d
this.b=e},
d_l:function d_l(d,e){this.a=d
this.b=e},
d_k:function d_k(d,e){this.a=d
this.b=e},
d_m:function d_m(d,e){this.a=d
this.b=e},
d_j:function d_j(d,e){this.a=d
this.b=e},
d_i:function d_i(){},
d_h:function d_h(d,e){this.a=d
this.b=e},
d_d:function d_d(){},
d_2:function d_2(d){this.a=d},
d_1:function d_1(d,e){this.a=d
this.b=e},
cZR:function cZR(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cZQ:function cZQ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cZM:function cZM(d){this.a=d},
cZN:function cZN(d){this.a=d},
cZO:function cZO(d,e){this.a=d
this.b=e},
cZL:function cZL(d,e){this.a=d
this.b=e},
cZP:function cZP(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cZK:function cZK(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cZJ:function cZJ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cZI:function cZI(){},
cZZ:function cZZ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d_0:function d_0(d){this.a=d},
d_3:function d_3(d,e){this.a=d
this.b=e},
afx:function afx(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
dBN:function dBN(){},
dBM:function dBM(){},
S8:function S8(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aJa:function aJa(){var _=this
_.e=_.d=$
_.c=_.a=null},
c0L:function c0L(d,e){this.a=d
this.b=e},
c0V:function c0V(d){this.a=d},
c0X:function c0X(d){this.a=d},
c0W:function c0W(d,e){this.a=d
this.b=e},
c10:function c10(d){this.a=d},
c0U:function c0U(d){this.a=d},
c11:function c11(d,e){this.a=d
this.b=e},
c12:function c12(d){this.a=d},
c13:function c13(d){this.a=d},
c14:function c14(d){this.a=d},
c15:function c15(d,e){this.a=d
this.b=e},
c16:function c16(d,e){this.a=d
this.b=e},
c0Y:function c0Y(d,e){this.a=d
this.b=e},
c17:function c17(){},
c1_:function c1_(){},
c0Z:function c0Z(d){this.a=d},
c0T:function c0T(){},
c0K:function c0K(d,e){this.a=d
this.b=e},
c0J:function c0J(d,e,f){this.a=d
this.b=e
this.c=f},
c0G:function c0G(d){this.a=d},
c0H:function c0H(){},
c0I:function c0I(d,e){this.a=d
this.b=e},
c0N:function c0N(d,e){this.a=d
this.b=e},
c0Q:function c0Q(){},
c0R:function c0R(d,e){this.a=d
this.b=e},
c0S:function c0S(d,e,f){this.a=d
this.b=e
this.c=f},
c0M:function c0M(){},
c0O:function c0O(d,e){this.a=d
this.b=e},
c0P:function c0P(d,e){this.a=d
this.b=e},
a1O:function a1O(d,e,f){this.c=d
this.d=e
this.a=f},
cvu:function cvu(){},
cvv:function cvv(d){this.a=d},
cvw:function cvw(d){this.a=d},
edU(d){var x=null,w=G.dEm(d)
if(w!=null)return new A.Bk(new A.CV(w,x,x),780,x,!1)
return new A.Bk(new A.oH(d,1,x,B.cj),780,x,!1)}},D,G,A2,L,K,O,H,A3,A4,A5,P,A6,Q,A7,A8,R,E,M,A9,N,Aa,Ab,S,T,Ac,Ad,Ae,Af,Ag,Ah,Ai,U,Aj,V,W,Ak,Al,Am,An,X,Ao,Y,Z,Ap,F,I,Aq
J=c[1]
A=c[0]
B=c[2]
A_=c[675]
A0=c[676]
A1=c[568]
C=a.updateHolder(c[25],C)
D=c[671]
G=c[97]
A2=c[457]
L=c[354]
K=c[365]
O=c[677]
H=c[680]
A3=c[682]
A4=c[363]
A5=c[258]
P=c[356]
A6=c[674]
Q=c[687]
A7=c[481]
A8=c[684]
R=c[502]
E=c[371]
M=c[366]
A9=c[387]
N=c[414]
Aa=c[364]
Ab=c[359]
S=c[384]
T=c[415]
Ac=c[679]
Ad=c[522]
Ae=c[685]
Af=c[673]
Ag=c[681]
Ah=c[632]
Ai=c[689]
U=c[358]
Aj=c[686]
V=c[283]
W=c[678]
Ak=c[178]
Al=c[683]
Am=c[564]
An=c[231]
X=c[244]
Ao=c[223]
Y=c[331]
Z=c[504]
Ap=c[503]
F=c[672]
I=c[658]
Aq=c[688]
C.uJ.prototype={
gaas(){switch(this.b){case"gratis":var x="Gr\xe1tis"
break
case"anuncios":x="Gr\xe1tis com an\xfancios"
break
case"aluguel":x="Alugar"
break
case"compra":x="Comprar"
break
default:x="Inclu\xeddo na assinatura"
break}return x},
c4a(d,e){var x,w=this.d
if(w.length!==0)return w
x=C.eOL(this.a,d)
if(x.length!==0)return x
if(e.length!==0)return e
return"https://br.justwatch.com/br/busca?q="+A.hH(1,B.b.q(d),B.aU,!0)},
aE(){var x,w=this,v=A.H(y.N,y.z)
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
C.yr.prototype={
R(){return"StatusFilme."+this.b}}
C.CW.prototype={
aE(){var x,w=A.H(y.N,y.z)
w.m(0,"nome",this.a)
x=this.b
if(x.length!==0)w.m(0,"personagem",x)
x=this.c
if(x.length!==0)w.m(0,"foto_url",x)
return w}}
C.fI.prototype={
gfn(){var x,w=this.at
if(w<=0)return""
x=B.m.ah(w,60)
w=""+B.m.a4(w,60)
return x>0?""+x+"h "+w+"min":w+"min"},
aE(){var x,w=this,v=w.CW,u=A.a3(v).i("aa<1,U<c,@>>")
v=A.G(new A.aa(v,new C.bru(),u),u.i("at.E"))
u=w.cx
x=A.a3(u).i("aa<1,U<c,@>>")
u=A.G(new A.aa(u,new C.brv(),x),x.i("at.E"))
x=y.N
return A.a5(["id",w.a,"tipo",w.b,"titulo",w.c,"titulo_original",w.d,"sinopse",w.e,"ano",w.f,"nota",w.as,"duracao_min",w.at,"poster_url",w.r,"backdrop_url",w.w,"trailer_youtube_id",w.x,"generos",w.ax,"categorias_juridicas",w.ay,"porque_assistir",w.y,"elenco",w.ch,"elenco_json",v,"providers",u,"onde_assistir_url",w.z,"providers_atualizado_em",w.Q,"beneficios_estudante",w.cy,"temas_estudo",w.db,"diretor",w.fx,"classificacao_indicativa",w.fy,"temporadas",w.id,"episodios",w.k1,"detalhes_api_json",A.a5(["nota_critica",w.k2,"data_lancamento",w.go,"redes",w.dx,"semelhantes",w.dy,"premios",w.fr],x,y.K)],x,y.z)},
gaq(){return this.c}}
C.oE.prototype={
Ty(d,e,f,g,h){var x=this,w=g==null?x.a:g,v=f==null?x.b:f,u=h==null?x.c:h,t=d==null?x.d:d
return new C.oE(w,v,u,t,e==null?x.e:e)},
bY4(d){var x=null
return this.Ty(x,d,x,x,x)},
bYc(d){var x=null
return this.Ty(x,x,d,x,x)},
bXr(d){var x=null
return this.Ty(d,x,x,x,x)},
bYi(d){var x=null
return this.Ty(x,x,x,x,d)},
bYN(d,e){return this.Ty(null,null,d,e,null)},
aE(){var x=this
return A.a5(["s",x.a.b,"p",x.b,"t",x.c,"e",x.d,"n",x.e],y.N,y.z)}}
C.Kp.prototype={
K(){var x=y.N,w=new A.ys()
$.zD()
w.jX(0)
return new C.aUd(D.Pu,A.H(x,y.G),A.au(x),A.au(x),w)}}
C.aUd.prototype={
gacw(){var x=this.w
if(x===$){x=this.a.d
x=this.w=x==null?"descobrir":x}return x},
a2(){this.a7()
this.Pz()
$.aJ.p1$.push(new C.d_n(this))},
Iz(){return this.bHy()},
bHy(){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Iz=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:g={}
f=A.a([],y.s)
for(t=u.d,s=t.length,r=u.Q,q=0;q<t.length;t.length===s||(0,A.I)(t),++q){p=G.ef1(t[q].r)
if(p.length===0||!r.E(0,p))continue
f.push(p)
if(f.length>=24)break}o=g.a=0
t=y.b,s=y.N,r=y.m,n=y.T
case 3:if(!(o<f.length)){x=5
break}if(u.c==null){x=1
break}m=new A.ll(f,o,null,r)
m.uO(f,o,null,s)
l=m.jx(0,6)
m=A.a([],n)
for(k=l.$ti,j=new A.bi(l,l.gD(0),k.i("bi<at.E>")),k=k.i("at.E");j.t();){i=j.d
i=G.dWz(i==null?k.a(i):i,342)
h=u.c
h.toString
m.push(A.a3C(i,h,null).b3(new C.d_e(g),t).bV(new C.d_f()))}x=6
return A.b(A.eA(m,!1,t),$async$Iz)
case 6:case 4:o+=6
x=3
break
case 5:case 1:return A.j(v,w)}})
return A.k($async$Iz,w)},
Pz(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g
var $async$Pz=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.bj(),$async$Pz)
case 7:r=e
k=r.f5("tematica_favoritos_local_v1")
if(k==null)k=A.a([],y.s)
s.f=A.h6(k,A.a3(k).c)
q=A.bg(J.w(r.a,"filmes_juridicos_marcas_v1"))
if(q!=null&&q.length!==0){p=y.P.a(B.R.bu(0,q,null))
s.e=J.mk(p,new C.cZW(),y.N,y.G)}o=A.bg(J.w(r.a,"tematica_obras_cache_v3"))
if(o!=null&&o.length!==0){k=J.dx(y.j.a(B.R.bu(0,o,null)),y.P)
k=new A.aa(k,C.ecl(),A.N(k).i("aa<b0.E,fI>")).bE(0,new C.cZX())
j=A.G(k,k.$ti.i("J.E"))
n=j
if(J.aq(n)!==0)s.d=C.eda(n)}u=2
x=6
break
case 4:u=3
g=t.pop()
m=A.a0(g)
l=A.ak(g)
x=6
break
case 3:x=2
break
case 6:if(s.c!=null)s.l(new C.cZY())
if(s.c!=null)s.Iz()
s.auF()
h=C.dU1()
if(h==null){x=1
break}x=8
return A.b(A.eA(A.a([s.GM(h),s.Bz(h)],y.M),!1,y.H),$async$Pz)
case 8:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Pz,w)},
GM(d){return this.bhx(d)},
bhx(d){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m,l,k,j
var $async$GM=A.h(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.b(d.a0("tematica_juridica_obras").aD(0,"*").bB(500).aF(0,B.bf),$async$GM)
case 6:s=f
n=J.dx(s,y.P)
n=new A.aa(n,C.ecl(),A.N(n).i("aa<b0.E,fI>")).bE(0,new C.d_4())
m=A.G(n,n.$ti.i("J.E"))
r=m
x=J.aq(r)!==0?7:8
break
case 7:x=9
return A.b(A.bj(),$async$GM)
case 9:q=f
n=r
l=A.a3(n).i("aa<1,U<c,@>>")
n=A.G(new A.aa(n,new C.d_5(),l),l.i("at.E"))
x=10
return A.b(q.aP("String","tematica_obras_cache_v3",B.R.bh(n,null)),$async$GM)
case 10:if(t.c!=null){t.l(new C.d_6(t,r))
t.Iz()
t.auF()}case 8:v=1
x=5
break
case 3:v=2
j=u.pop()
p=A.a0(j)
o=A.ak(j)
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$GM,w)},
Bz(d){return this.bhy(d)},
bhy(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Bz=A.h(function(e,a0){if(e===1){t.push(a0)
x=u}for(;;)switch(x){case 0:u=4
k={}
j=d.gaM().e.a
j=j==null?null:j.r
r=j==null?null:j.a
if(r==null){x=1
break}x=7
return A.b(d.a0("tematica_favoritos").aD(0,"obra_id").a9("user_id",r),$async$Bz)
case 7:q=a0
x=8
return A.b(d.a0("tematica_watchlist").aD(0,"obra_id").a9("user_id",r),$async$Bz)
case 8:p=a0
k.a=B.da
u=10
f=k
x=13
return A.b(d.a0("tematica_progresso").aD(0,"obra_id,status,progresso,temporada,episodio,minha_nota").a9("user_id",r),$async$Bz)
case 13:f.a=a0
u=4
x=12
break
case 10:u=9
h=t.pop()
o=A.a0(h)
n=A.ak(h)
x=12
break
case 9:x=4
break
case 12:if(s.c==null){x=1
break}s.l(new C.d_a(k,s,q,p))
x=14
return A.b(s.yS(),$async$Bz)
case 14:u=2
x=6
break
case 4:u=3
g=t.pop()
m=A.a0(g)
l=A.ak(g)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Bz,w)},
Ib(d){var x=this.e.h(0,d.a)
return x==null?D.d0S:x},
yS(){var x=0,w=A.l(y.H),v=this,u,t
var $async$yS=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:x=2
return A.b(A.bj(),$async$yS)
case 2:u=e
t=v.e
x=3
return A.b(u.aP("String","filmes_juridicos_marcas_v1",B.R.bh(t.r0(t,new C.d_g(),y.N,y.P),null)),$async$yS)
case 3:t=v.f
t=A.G(t,A.N(t).c)
x=4
return A.b(u.aP("StringList","tematica_favoritos_local_v1",t),$async$yS)
case 4:return A.j(null,w)}})
return A.k($async$yS,w)},
BM(d,e){return this.bm6(d,e)},
bm6(d,e){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$BM=A.h(function(a0,a1){if(a0===1){t.push(a1)
x=u}for(;;)switch(x){case 0:s.l(new C.d_b(s,d,e))
x=3
return A.b(s.yS(),$async$BM)
case 3:n=d.a
m=e.a
l=m.b
Ao.zu("filmes-juridicos",n+":"+l,0)
u=5
r=C.dU1()
k=r
if(k==null)j=null
else{k=k.gaM().e.a
k=k==null?null:k.r
j=k==null?null:k.a}q=j
if(r==null||q==null||B.b.O(n,"reserva-")){x=1
break}x=m===D.A2?8:10
break
case 8:m=y.N
x=11
return A.b(r.a0("tematica_watchlist").LY(A.a5(["user_id",q,"obra_id",n],m,m)),$async$BM)
case 11:x=9
break
case 10:x=12
return A.b(r.a0("tematica_watchlist").hj(0).a9("user_id",q).a9("obra_id",n),$async$BM)
case 12:case 9:m=r.a0("tematica_progresso")
k=B.l.U(e.b,0,1)
i=e.c
if(i<1)i=1
h=e.d
if(h<1)h=1
x=13
return A.b(m.LY(A.a5(["user_id",q,"obra_id",n,"status",l,"progresso",k,"temporada",i,"episodio",h,"minha_nota",B.m.U(e.e,0,5)],y.N,y.K)),$async$BM)
case 13:u=2
x=7
break
case 5:u=4
f=t.pop()
p=A.a0(f)
o=A.ak(f)
x=7
break
case 4:x=2
break
case 7:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$BM,w)},
Hw(d){return this.bbA(d)},
bbA(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$Hw=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:s.l(new C.d__(s,d))
x=3
return A.b(s.yS(),$async$Hw)
case 3:u=5
r=C.dU1()
n=r
if(n==null)m=null
else{n=n.gaM().e.a
n=n==null?null:n.r
m=n==null?null:n.a}q=m
if(r==null||q==null||B.b.O(d.a,"reserva-")){x=1
break}n=d.a
x=s.f.k(0,n)?8:10
break
case 8:l=y.N
x=11
return A.b(r.a0("tematica_favoritos").LY(A.a5(["user_id",q,"obra_id",n],l,l)),$async$Hw)
case 11:x=9
break
case 10:x=12
return A.b(r.a0("tematica_favoritos").hj(0).a9("user_id",q).a9("obra_id",n),$async$Hw)
case 12:case 9:u=2
x=7
break
case 5:u=4
j=t.pop()
p=A.a0(j)
o=A.ak(j)
x=7
break
case 4:x=2
break
case 7:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Hw,w)},
gbpI(){var x,w,v,u,t=A.au(y.N)
for(x=this.d,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v)t.v(0,x[v].ay)
u=A.G(t,t.$ti.c)
B.c.ex(u)
return u},
aFK(d){var x=B.b.q(this.r),w=this.d,v=A.a3(w).i("S<1>")
x=A.G(new A.S(w,new C.d_c(this,d,x.toLowerCase()),v),v.i("J.E"))
return x},
auF(){var x,w,v,u=this,t=u.a.c,s=t==null?null:B.b.q(t)
if(s==null)s=""
if(u.x||s.length===0||u.c==null)return
for(t=u.d,x=t.length,w=0;w<x;++w){v=t[w]
if(v.a===s){u.x=!0
$.aJ.p1$.push(new C.cZV(u,v))
return}}},
Hv(d){return this.b8S(d)},
b8S(d){var x=0,w=A.l(y.H),v=this,u,t
var $async$Hv=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:t=v.c
t.toString
u=A.bl(new C.cZU(v,d),null,y.z)
x=2
return A.b(A.ad(t,!1).ai(u),$async$Hv)
case 2:return A.j(null,w)}})
return A.k($async$Hv,w)},
A(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=y.l,m=A.ab(d,B.T,n).w.a.a>=1024,l=m?32:16,k=p.aFK(p.gacw()),j=p.d,i=j.length===0?o:B.c.gN(j),h=m?0:A.ab(d,B.bv,n).w.r.b,g=m?225:250+h
n=m?g:g-32
j=y.p
n=A.a([new A.B(new A.O(0,n,0,0),p.bfL(m),o),p.bFC(d,i,m,h)],j)
x=A.dJ(A.M(A.a([p.Nl("descobrir",B.oX,"Descobrir"),p.Nl("quero",B.cX,"Quero ver"),p.Nl("assistindo",B.dx,"Assistindo"),p.Nl("visto",B.d5,"J\xe1 vi"),p.Nl("favoritos",B.c3,"Favoritos")],j),B.j,o,B.d,B.e,0,o,o),o,B.H,o,o,o,o,!1,B.F)
w=A.a([],j)
for(v=0;v<4;++v){u=D.coG[v]
w.push(new A.B(U.iF,p.ayo(u.b,p.y===u.a,new C.d_l(p,u),!0),o))}for(t=p.gbpI(),s=t.length,v=0;v<t.length;t.length===s||(0,A.I)(t),++v){r=t[v]
w.push(new A.B(U.iF,p.ayo(r,p.z===r,new C.d_m(p,r),!0),o))}n=A.a([new A.aN(B.V,o,B.a_,B.h,n,o),new A.B(new A.O(l,16,l,0),A.x(A.a([x,B.K,A.dJ(A.M(w,B.j,o,B.d,B.e,0,o,o),o,B.H,o,o,o,o,!1,B.F)],j),B.n,o,B.d,B.e,0,B.i),o)],j)
if(k.length===0){j=A.p(20)
n.push(new A.B(new A.O(l,24,l,0),A.r(o,D.aXC,B.h,o,o,new A.u(B.x,o,A.ah(F.ew,1),j,o,o,B.k),o,o,o,o,B.ma,o,o,1/0),o))}else if(p.gacw()==="descobrir"&&B.b.q(p.r).length===0&&p.y==="todos"&&p.z==null){j=A.a([],j)
for(x=C.eeD(k),w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){q=x[v]
j.push(p.ajx(q.a,q.b,l))}B.c.v(n,j)}else n.push(p.ajx(B.b.q(p.r).length!==0?"Resultados":"Sua lista",k,l))
return A.by(o,B.L,A.bn(!0,o,n,o,o,B.ul,o,o,B.B,!1),o,o,o)},
ajx(d,e,f){var x=null
return new A.B(Af.a_n,A.x(A.a([new A.B(new A.O(f,0,f,0),A.d(d,x,x,x,x,x,M.fk,x,x,x),x),B.z,new A.ac(x,259,X.fU(!0,180,x,new C.d_h(this,e),J.aq(e),x,new A.O(f,0,0,0),B.eg,x,B.F,new C.d_i(),!1),x)],y.p),B.n,x,B.d,B.e,0,B.i),new A.z("filmes-secao-"+d,y.O))},
bFC(d,e,f,g){var x,w,v,u,t,s,r,q,p=null,o="PlayfairDisplay"
if(e==null)x=""
else{w=e.w
x=w.length!==0?w:e.r}w=f?225:250+g
v=y.p
u=A.a([],v)
if(x.length!==0)u.push(A.cZ(0,new A.pY(G.bjv(D.Vv,new C.d_d(),B.aV,p,!0,C.edU(x),D.f6i,p),D.Vv,!0,p),p,0,0,0))
u.push(D.dsm)
u.push(D.ds0)
t=f?32:16
s=f?32:16
r=this.awX(d)
q=A.d("Filmes",p,p,p,p,p,A.ae(p,p,B.f,p,p,p,p,p,o,p,p,f?32:28,p,p,B.q,p,1.02,!0,p,p,p,p,p,A6.a9T,p,p),p,p,p)
u.push(A.cZ(0,new A.B(new A.O(t,12+g,s,20),A.x(A.a([r,B.bF,q,A.d("Jur\xeddicos",p,p,p,p,p,A.ae(p,p,D.aT3,p,p,p,p,p,o,p,p,f?34:30,B.bx,p,B.q,p,1.02,!0,p,p,p,p,p,D.cRa,p,p),p,p,p),B.M,D.elg],v),B.n,p,B.d,B.e,0,B.i),p),p,0,0,0))
return A.r(p,new A.aN(B.V,p,B.a_,B.v,u,p),B.a1,p,p,D.aIF,p,w,D.f7K,p,p,p,p,p)},
bfL(d){var x,w=null,v=A.ae(w,w,B.f.j(0.72),w,w,w,w,w,w,w,w,14,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),u=A.r(w,A_.v7,B.h,w,w,B.hG,w,40,w,B.Dl,w,w,w,40),t=new A.ac(w,60,A.cT(w,B.t,!1,w,!0,B.v,w,A.cW(),w,w,w,w,w,w,2,A.ea(w,new A.cb(4,A.p(999),new A.as(B.f.j(0.15),1,B.D,-1)),w,B.fr,w,w,w,w,!0,new A.cb(4,A.p(999),new A.as(B.f.j(0.15),1,B.D,-1)),w,w,w,w,w,A0.ql,!0,w,w,w,w,new A.cb(4,A.p(999),O.W2),w,w,w,w,w,w,w,w,v,"Buscar filme, s\xe9rie ou tema jur\xeddico",w,w,w,w,w,w,w,w,w,w,!0,!0,!1,w,u,w,w,w,w,w,w,w,w,w,w,w,w,w),B.H,!0,w,w,!0,w,!1,w,B.aH,w,w,w,D.f9n,w,w,w,w,w,1,w,w,!1,"\u2022",w,new C.d_2(this),w,w,w,!1,w,w,!1,w,!0,w,B.ak,w,w,w,w,w,w,w,w,w,w,w,B.kX,!0,B.ag,w,B.aQ,w,w,w,w),w)
v=d?B.cJ:B.eS
u=d?B.uy:B.y8
x=y.p
return A.r(w,new A.aN(B.V,w,B.a_,B.v,A.a([W.aqv,new A.B(u,d?A.M(A.a([D.b7v,B.eN,new A.ac(520,w,t,w)],x),B.j,w,B.d,B.e,0,w,w):A.x(A.a([D.egO,B.X,t],x),B.j,w,B.d,B.e,0,B.i),w)],x),w),B.a1,w,w,new A.u(w,w,w,v,w,B.yJ,B.k),w,w,D.fck,w,w,w,w,w)},
b8o(d,e,f){var x,w={}
w.a=""
x=this.c
x.toString
A.ad(x,!1).ai(A.bl(new C.cZR(w,this,d,e,f),new A.fu("/filmes-juridicos/"+d,null),y.z))},
Nl(d,e,f){var x,w=null,v=this.gacw()===d,u=A.al(e,v?B.o:B.eX,w,w,w,28),t=v?B.f:B.c7
t=A.d(f,w,w,w,w,w,A.ae(w,w,t,w,w,w,w,w,w,w,w,12.5,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)
x=v?B.o:B.J
return A.cL(B.ck,new A.B(D.b2l,A.x(A.a([u,V.eO,t,B.ah,A.r(w,w,B.h,w,w,new A.u(x,w,w,A.p(999),w,w,B.k),w,3,w,w,w,w,w,34)],y.p),B.j,w,B.d,B.e,0,B.i),w),B.H,!1,new A.z("filmes-acao-"+d,y.O),w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new C.cZZ(this,d,e,f),w,w,w,w,w,w,w,w,w,w,!1,B.aJ)},
awX(d){return new A.dL(new C.d_0(d),"Voltar",null)},
ayo(d,e,f,g){var x,w=null,v=e?B.o:B.x,u=A.p(999),t=A.ah(e?B.o:F.ew,1)
if(e)x=B.f
else x=B.c7
return A.cL(w,A.r(w,A.d(d,w,w,w,w,w,A.ae(w,w,x,w,w,w,w,w,w,w,w,13,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.h,w,w,new A.u(v,w,t,u,w,w,B.k),w,w,w,w,Ad.m8,w,w,w),B.H,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w,w,w,w,!1,B.aJ)},
bh1(d){return new C.afx(d,this.Ib(d),this.f.k(0,d.a),new C.d_3(this,d),null)}}
C.afx.prototype={
A(d){var x,w,v,u,t=this,s=null,r="Document\xe1rio",q=t.c,p=q.a,o=y.O,n=y.p,m=A.a([A.cZ(0,C.dBL(q,16),s,0,0,0)],n),l=q.as
if(l>0){x=B.C.j(0.65)
w=A.p(999)
m.push(A.bd(s,A.r(s,A.M(A.a([D.bqr,Ac.HT,A.d(B.l.aS(l,1),s,s,s,s,s,S.lL,s,s,s)],n),B.j,s,B.d,B.E,0,s,s),B.h,s,s,new A.u(x,s,s,w,s,s,B.k),s,s,s,s,D.b6a,s,s,s),s,s,8,s,8,s))}if(t.e)m.push(D.dse)
l=t.d
x=l.a
if(x!==D.wg){w=x===D.wh&&q.b!=="tv"?16:8
v=B.o.j(0.92)
u=A.p(999)
m.push(A.bd(w,A.r(s,A.d(C.e46(x),s,1,B.y,s,s,S.lL,B.I,s,s),B.h,s,s,new A.u(v,s,s,u,s,s,B.k),s,s,s,s,D.b6k,s,s,s),s,s,8,8,s,s))}x=x===D.wh
if(x&&q.b!=="tv"){w=B.l.U(l.b,0,1)
m.push(A.bd(8,A.fm(B.cK,A.p(999),B.o,s,4,s,s,w,s),s,s,8,8,s,s))}w=A.d(q.c,s,2,B.y,s,s,A7.U5,s,s,s)
if(B.c.k(q.ay,r))v=r
else v=q.b==="tv"?"S\xe9rie":"Filme"
v=A.a([v],y.s)
u=q.f
if(u.length!==0)v.push(u)
if(x&&q.b==="tv")v.push("T"+l.c+" E"+l.d)
return A.cL(s,new A.ac(132,259,A.x(A.a([new A.ac(132,198,new A.aN(B.V,s,B.a_,B.v,m,s),new A.z("filmes-capa-"+p,o)),B.M,new A.ac(s,34,w,s),B.cB,new A.ac(s,16,A.d(B.c.a3(v," \xb7 "),s,1,B.y,s,s,D.e43,s,s,s),s)],n),B.n,s,B.d,B.e,0,B.i),s),B.H,!1,new A.z("filmes-card-"+p,o),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,t.f,s,s,s,s,s,s,s,s,s,s,!1,B.aJ)},
gr3(){return this.c}}
C.S8.prototype={
K(){return new C.aJa()},
c6d(d){return this.f.$1(d)},
c5Y(){return this.r.$0()},
gr3(){return this.c}}
C.aJa.prototype={
gnX(){var x=this.d
return x===$?this.d=this.a.d:x},
gafq(){var x=this.e
return x===$?this.e=this.a.e:x},
PA(d){this.l(new C.c0L(this,d))
this.a.c6d(d)},
A(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g="Document\xe1rio",f="count",e=i.a.c,d=A.ab(a2,B.T,y.l).w.a.a>=1024?56:20,a0=e.w,a1=a0.length===0
if(!a1||e.r.length!==0)a0=G.bjv(D.aAM,new C.c0V(e),B.aV,h,!1,C.edU(!a1?a0:e.r),h,h)
else a0=C.dUK(e,0)
a1=A.cZ(0,new A.co(new A.u(h,h,h,h,h,new A.aY(B.aT,B.b4,B.Q,A.a([B.C.j(0.15),B.L],y.W),h,h),B.k),B.aG,h,h),h,0,0,0)
x=e.c
w=A.bA(h,!0,h,A.cL(h,A.r(h,D.bxz,B.h,h,h,new A.u(B.C.j(0.45),h,A.ah(B.f.j(0.2),1),h,h,h,B.ae),h,48,h,h,h,h,h,48),B.H,!1,D.fe1,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.c0W(i,e),h,h,h,h,h,h,h,h,h,h,!1,B.aJ),!1,h,h,h,!1,h,!1,h,h,h,h,h,h,h,h,h,h,h,"Compartilhar "+x,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.a7,h)
v=B.C.j(0.45)
u=A.ah(B.f.j(0.2),1)
t=i.gafq()?B.df:B.c3
s=y.p
u=A.a([new A.ac(1/0,300,a0,h),a1,new A.B(new A.O(d,16,d,0),A.M(A.a([new A.dL(new C.c0X(a2),"Voltar",h),B.bF,w,B.ad,A.cL(h,A.r(h,A.al(t,i.gafq()?B.o:B.f,h,h,h,h),B.h,h,h,new A.u(v,h,u,h,h,h,B.ae),h,48,h,h,h,h,h,48),B.H,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.c10(i),h,h,h,h,h,h,h,h,h,h,!1,B.aJ)],s),B.j,h,B.d,B.e,0,h,h),h)],s)
v=C.dBL(e,14)
t=A.a([A.d(x,h,h,h,h,h,D.e48,h,h,h)],s)
a0=e.d
if(a0.length!==0&&a0!==x)B.c.v(t,A.a([B.aa,A.d(a0,h,h,h,h,h,K.iZ,h,h,h)],s))
t.push(B.X)
a0=e.ay
if(B.c.k(a0,g))a1=g
else a1=e.b==="tv"?"S\xe9rie":"Filme"
a1=A.a([i.t_(a1)],s)
w=e.f
if(w.length!==0)a1.push(i.t_(w))
if(e.gfn().length!==0)a1.push(i.t_(e.gfn()))
w=e.as
if(w>0)a1.push(i.t_("\u2605 "+B.l.aS(w,1)))
for(w=a0.length,r=0;r<a0.length;a0.length===w||(0,A.I)(a0),++r){q=new A.ap(999,999)
p=new A.as(F.ew,1,B.D,-1)
a1.push(A.r(h,A.d(a0[r],h,h,h,h,h,H.nY,h,h,h),B.h,h,h,new A.u(B.x,h,new A.bq(p,p,p,p),new A.ay(q,q,q,q),h,h,B.k),h,h,h,h,I.h4,h,h,h))}for(a0=e.ax,w=y.S,a0=A.c3(a0,0,A.cx(3,f,w),A.a3(a0).c),q=a0.$ti,a0=new A.bi(a0,a0.gD(0),q.i("bi<at.E>")),q=q.i("at.E");a0.t();){o=a0.d
if(o==null)o=q.a(o)
n=new A.ap(999,999)
p=new A.as(F.ew,1,B.D,-1)
a1.push(A.r(h,A.d(o,h,h,h,h,h,H.nY,h,h,h),B.h,h,h,new A.u(B.x,h,new A.bq(p,p,p,p),new A.ay(n,n,n,n),h,h,B.k),h,h,h,h,I.h4,h,h,h))}t.push(A.cs(B.az,a1,B.aM,h,8,8))
a0=A.M(A.a([new A.ac(104,156,v,h),B.eN,A.Z(A.x(t,B.n,h,B.d,B.e,0,B.i),1)],s),B.n,h,B.d,B.e,0,h,h)
a1=A.a([],s)
for(v=[D.A2,D.wh,D.A3],t=v.length,r=0;r<t;++r){m=v[r]
q=m===D.A3?0:8
l=i.d
if(l===$){l=i.d=i.a.d
k=l}else k=l
o=l.a===m?B.o:B.x
n=new A.ap(16,16)
p=new A.as(k.a===m?B.o:F.ew,1,B.D,-1)
a1.push(new A.aO(1,B.P,new A.B(new A.O(0,0,q,0),A.cL(h,A.r(h,A.x(A.a([A.al(C.evP(m),B.f,h,h,h,22),V.eO,A.d(C.e46(m),h,h,h,h,h,B.hU,B.I,h,h)],s),B.j,h,B.d,B.e,0,B.i),B.h,h,h,new A.u(o,h,new A.bq(p,p,p,p),new A.ay(n,n,n,n),h,h,B.k),h,h,h,h,O.a0A,h,h,h),B.H,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.c11(i,m),h,h,h,h,h,h,h,h,h,h,!1,B.aJ),h),h))}a0=A.a([a0,B.d0,A.M(a1,B.j,h,B.d,B.e,0,h,h)],s)
if(i.gnX().a===D.wh){a1=A.a([B.aI,new A.B(B.bm,A.d("Seu progresso",h,h,h,h,h,E.cI,h,h,h),h)],s)
if(e.b==="tv")a1.push(A.M(A.a([A.Z(i.aza("Temporada",i.gnX().c,new C.c12(i)),1),B.U,A.Z(i.aza("Epis\xf3dio",i.gnX().d,new C.c13(i)),1)],s),B.j,h,B.d,B.e,0,h,h))
else B.c.v(a1,A.a([A.Qs(B.o,h,F.ew,h,h,1,0,h,new C.c14(i),B.l.U(i.gnX().b,0,1)),A.d(""+B.l.ac(i.gnX().b*100)+"% assistido",h,h,h,h,h,K.iZ,h,h,h)],s))
B.c.v(a0,a1)}a0.push(B.aI)
a0.push(new A.B(B.bm,A.d("Sua nota",h,h,h,h,h,E.cI,h,h,h),h))
a1=A.a([],s)
for(j=1;j<=5;++j){l=i.d
a1.push(A.b5(h,h,h,h,A.al(j<=(l===$?i.d=i.a.d:l).e?R.hN:Ap.jh,B.ai,h,h,h,30),h,h,new C.c15(i,j),h,h,h,"Dar nota "+j+" de 5",h))}a0.push(A.M(a1,B.j,h,B.d,B.e,0,h,h))
a1=e.e
if(a1.length!==0)B.c.v(a0,A.a([B.a6,new A.B(B.bm,A.d("Sinopse",h,h,h,h,h,E.cI,h,h,h),h),A.d(a1,h,h,h,h,h,D.TC,h,h,h)],s))
a1=e.y
if(a1.length!==0)B.c.v(a0,A.a([B.aI,new A.B(B.bm,A.d("Por que assistir",h,h,h,h,h,E.cI,h,h,h),h),A.d(a1,h,4,B.y,h,h,D.TC,h,h,h),B.z,A.bA(h,!0,h,A.cL(h,A.r(h,D.dHG,B.h,h,h,new A.u(B.o,h,h,A.p(999),h,h,B.k),h,h,h,h,D.b4t,h,h,h),B.H,!1,D.f5O,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.c16(i,e),h,h,h,h,h,h,h,h,h,h,!1,B.aJ),!1,h,h,h,!1,h,!1,h,h,h,h,h,h,h,h,h,h,h,"Ver tudo sobre por que assistir "+x,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.a7,h)],s))
a1=e.cy
if(a1.length!==0){x=A.a([B.aI,new A.B(B.bm,A.d("O que voc\xea ganha como estudante de Direito",h,h,h,h,h,E.cI,h,h,h),h)],s)
for(v=a1.length,r=0;r<a1.length;a1.length===v||(0,A.I)(a1),++r)x.push(new A.B(B.bm,new A.aU(B.F,B.d,B.e,B.n,h,B.i,h,0,A.a([D.bq5,B.ad,new A.aO(1,B.P,A.d(a1[r],h,h,h,h,h,D.e3k,h,h,h),h)],s),h),h))
B.c.v(a0,x)}a1=e.db
if(a1.length!==0){x=A.d("Temas para estudar depois",h,h,h,h,h,E.cI,h,h,h)
v=A.a([],s)
for(t=a1.length,r=0;r<a1.length;a1.length===t||(0,A.I)(a1),++r){q=new A.ap(999,999)
p=new A.as(F.ew,1,B.D,-1)
v.push(A.r(h,A.d(a1[r],h,h,h,h,h,H.nY,h,h,h),B.h,h,h,new A.u(B.x,h,new A.bq(p,p,p,p),new A.ay(q,q,q,q),h,h,B.k),h,h,h,h,I.h4,h,h,h))}B.c.v(a0,A.a([B.X,new A.B(B.bm,x,h),A.cs(B.az,v,B.aM,h,8,8)],s))}a1=e.x
if(a1.length!==0)B.c.v(a0,A.a([B.bq,new A.B(B.bm,A.d("Trailer",h,h,h,h,h,E.cI,h,h,h),h),A.cL(h,A.dD(A.p(18),new A.aN(B.w,h,B.a_,B.v,A.a([A.hE("https://img.youtube.com/vi/"+a1+"/hqdefault.jpg",B.w,960,new C.c17(),B.aV,!1,210,h,h,h,h,B.cj,1/0),A.r(h,D.btH,B.h,h,h,B.hG,h,68,h,h,h,h,h,68)],s),h),B.a1,h),B.H,!1,D.f6H,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.c0Y(i,e),h,h,h,h,h,h,h,h,h,h,!1,B.aJ)],s))
a1=e.fx
x=a1.length===0
if(!x||e.fy.length!==0||e.id>0||e.k2>0||e.go.length!==0||e.dx.length!==0){v=A.d("Ficha da obra",h,h,h,h,h,E.cI,h,h,h)
t=A.a([],s)
if(!x)t.push(i.t_("Dire\xe7\xe3o: "+a1))
a1=e.fy
if(a1.length!==0)t.push(i.t_("Classifica\xe7\xe3o: "+a1))
a1=e.id
if(a1>0)t.push(i.t_(""+a1+" temporadas"))
a1=e.k1
if(a1>0)t.push(i.t_(""+a1+" epis\xf3dios"))
a1=e.k2
if(a1>0)t.push(i.t_("Cr\xedtica: "+B.l.aS(a1,0)))
a1=e.go
if(a1.length!==0)t.push(i.t_("Lan\xe7amento: "+a1))
for(a1=e.dx,x=a1.length,r=0;r<a1.length;a1.length===x||(0,A.I)(a1),++r){q=new A.ap(999,999)
p=new A.as(F.ew,1,B.D,-1)
t.push(A.r(h,A.d(a1[r],h,h,h,h,h,H.nY,h,h,h),B.h,h,h,new A.u(B.x,h,new A.bq(p,p,p,p),new A.ay(q,q,q,q),h,h,B.k),h,h,h,h,I.h4,h,h,h))}B.c.v(a0,A.a([B.bq,new A.B(B.bm,v,h),A.cs(B.az,t,B.aM,h,8,8)],s))}a1=e.fr
if(a1.length!==0){x=A.d("Pr\xeamios e indica\xe7\xf5es",h,h,h,h,h,E.cI,h,h,h)
v=A.a([],s)
for(a1=A.c3(a1,0,A.cx(12,f,w),A.a3(a1).c),t=a1.$ti,a1=new A.bi(a1,a1.gD(0),t.i("bi<at.E>")),t=t.i("at.E");a1.t();){q=a1.d
if(q==null)q=t.a(q)
o=new A.ap(999,999)
p=new A.as(F.ew,1,B.D,-1)
v.push(A.r(h,A.d(q,h,h,h,h,h,H.nY,h,h,h),B.h,h,h,new A.u(B.x,h,new A.bq(p,p,p,p),new A.ay(o,o,o,o),h,h,B.k),h,h,h,h,I.h4,h,h,h))}B.c.v(a0,A.a([B.aI,new A.B(B.bm,x,h),A.cs(B.az,v,B.aM,h,8,8)],s))}a1=e.dy
if(a1.length!==0){x=A.d("Parecidos para continuar",h,h,h,h,h,E.cI,h,h,h)
v=A.a([],s)
for(a1=A.c3(a1,0,A.cx(12,f,w),A.a3(a1).c),t=a1.$ti,a1=new A.bi(a1,a1.gD(0),t.i("bi<at.E>")),t=t.i("at.E");a1.t();){q=a1.d
if(q==null)q=t.a(q)
o=new A.ap(999,999)
p=new A.as(F.ew,1,B.D,-1)
v.push(A.r(h,A.d(q,h,h,h,h,h,H.nY,h,h,h),B.h,h,h,new A.u(B.x,h,new A.bq(p,p,p,p),new A.ay(o,o,o,o),h,h,B.k),h,h,h,h,I.h4,h,h,h))}B.c.v(a0,A.a([B.aI,new A.B(B.bm,x,h),A.cs(B.az,v,B.aM,h,8,8)],s))}a1=e.CW
if(a1.length!==0)B.c.v(a0,A.a([B.aI,new A.B(B.bm,A.d("Elenco",h,h,h,h,h,E.cI,h,h,h),h),new A.ac(h,150,X.fU(!0,180,h,new C.c0Z(e),A.c3(a1,0,A.cx(16,f,w),A.a3(a1).c).gD(0),h,h,B.eg,h,B.F,new C.c1_(),!1),h)],s))
a0.push(B.bq)
a0.push(i.bF2(e))
return A.by(h,B.L,A.bn(!0,h,A.a([new A.aN(B.V,h,B.a_,B.v,u,h),new A.B(new A.O(d,4,d,0),A.x(a0,B.n,h,B.d,B.e,0,B.i),h)],s),h,h,B.ul,h,h,B.B,!1),h,h,h)},
b9J(d){var x=null,w=this.c
w.toString
A.dl(B.J,x,new C.c0K(this,d),x,w,!0,!0,!0,x,x,x,!1,!1,y.H)},
BD(d){return this.bjD(d)},
bjD(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$BD=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:l={}
l.a=null
u=4
j=l
x=7
return A.b(C.Mx(d),$async$BD)
case 7:j.a=f
u=2
x=6
break
case 4:u=3
k=t.pop()
r=A.a0(k)
q=A.ak(k)
l=s.c
if(l!=null)l.a_(y.q).f.aJ(D.dQe)
x=1
break
x=6
break
case 3:x=2
break
case 6:o=s.c
if(o==null){x=1
break}x=8
return A.b(A.dl(B.J,null,new C.c0N(l,d),null,o,!0,!0,!0,null,null,null,!1,!1,y.v),$async$BD)
case 8:if(f!==!0){x=1
break}o=d.c
n=A.R("[^a-z0-9]+",!0,!1,!1,!1)
m="estudos-juridicos-"+A.a6(o.toLowerCase(),n,"-")+".png"
n=$.rp()
l=A.a([Ak.RO(new Uint8Array(A.jb(l.a)),"image/png",m)],y.r)
x=9
return A.b(n.hq(0,An.t8(A.a([m],y.s),l,o,C.eeQ(d))),$async$BD)
case 9:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$BD,w)},
G6(d,e){return this.b9u(d,e)},
b9u(d,e){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q,p,o,n
var $async$G6=A.h(function(f,g){if(f===1){u.push(g)
x=v}for(;;)switch(x){case 0:p=A.jA(d)
o=!1
x=p!=null?2:3
break
case 2:v=5
x=8
return A.b(A.iW(p,B.eb,null),$async$G6)
case 8:o=g
v=1
x=7
break
case 5:v=4
n=u.pop()
s=A.a0(n)
r=A.ak(n)
x=7
break
case 4:x=1
break
case 7:case 3:if(!o&&t.c!=null)t.c.a_(y.q).f.aJ(A.cI(null,null,null,null,null,B.v,null,A.d(e,null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$G6,w)},
blB(d){var x=A.en(d),w=x==null?null:x.hS()
if(w==null)return""
x=new C.c0Q()
return A.n(x.$1(A.d9(w)))+"/"+A.n(x.$1(A.cB(w)))+"/"+A.cH(w)},
bF2(d){var x,w,v,u,t,s=this,r=null,q=s.blB(d.Q),p=A.d("Onde assistir",r,r,r,r,r,E.cI,r,r,r),o=d.cx,n=y.p
p=A.a([new A.B(B.bm,p,r),A.d(o.length===0?"Disponibilidade no Brasil ainda n\xe3o confirmada para esta obra. Toque para procurar nos servi\xe7os legais.":"Dispon\xedvel no Brasil nos servi\xe7os abaixo. Toque em um servi\xe7o para abrir e assistir.",r,r,r,r,r,A4.Tt,r,r,r)],n)
if(q.length!==0)B.c.v(p,A.a([B.ah,A.d("Disponibilidade atualizada em "+q+".",r,r,r,r,r,L.nV,r,r,r)],n))
p.push(B.a6)
x=o.length
if(x===0)p.push(s.axJ("Procurar","Buscar disponibilidade legal no Brasil","","Procurar onde assistir",new C.c0R(s,d)))
else for(w=0;w<o.length;o.length===x||(0,A.I)(o),++w){v=o[w]
u=v.gaas()
t=v.d.length!==0||v.e.length!==0||v.f.length!==0?"Assistir agora":"Abrir servi\xe7o"
B.c.v(p,A.a([s.axJ(t,u,v.c,v.a,new C.c0S(s,v,d)),B.X],n))}p.push(D.ebv)
return A.x(p,B.n,r,B.d,B.e,0,B.i)},
axJ(d,e,f,g,h){var x=null,w=A.p(18),v=A.p(18),u=A.p(18),t=A.ah(F.ew,1),s=A.p(14),r=f.length===0?D.a3y:A.hE(f,B.w,156,new C.c0M(),B.aV,!1,x,x,x,x,"Logo de "+g,B.cj,x),q=y.p
return A.bA(x,!0,x,A.aX(!1,B.G,!0,w,A.aA(!1,v,!0,A.r(x,A.M(A.a([A.r(x,r,B.a1,x,x,new A.u(B.f,x,x,s,x,x,B.k),x,52,x,x,x,x,x,52),B.cf,A.Z(A.x(A.a([A.d(g,x,x,x,x,x,N.e2,x,x,x),B.cB,A.d(e,x,x,x,x,x,D.dWP,x,x,x)],q),B.n,x,B.d,B.e,0,B.i),1),B.ad,A.x(A.a([D.bpY,B.aa,A.d(d,x,x,x,x,x,A9.fB,B.I,x,x)],q),B.j,x,B.d,B.E,0,B.i)],q),B.j,x,B.d,B.e,0,x,x),B.h,x,B.Kb,new A.u(x,x,t,u,x,x,B.k),x,x,x,x,B.hM,x,x,x),x,!0,x,x,x,x,new A.z("filmes-onde-assistir-"+g,y.O),x,x,x,x,x,x,h,x,x,x,x,x,x,x),B.h,B.x,0,x,x,x,x,x,B.S),!1,x,x,x,!1,x,!1,x,x,x,x,x,x,x,x,x,x,x,d+" em "+g+", "+e,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.a7,x)},
t_(d){var x=null,w=A.p(999),v=A.ah(F.ew,1)
return A.r(x,A.d(d,x,x,x,x,x,H.nY,x,x,x),B.h,x,x,new A.u(B.x,x,v,w,x,x,B.k),x,x,x,x,I.h4,x,x,x)},
aza(d,e,f){var x=null,w=A.p(16),v=A.ah(F.ew,1),u=y.p,t=A.x(A.a([A.d(d,x,x,x,x,x,L.nV,x,x,x),A.d(""+e,x,x,x,x,x,M.fk,x,x,x)],u),B.n,x,B.d,B.e,0,B.i),s=A.b5(x,x,x,x,D.bqE,x,x,new C.c0O(f,e),x,x,x,"Aumentar "+d,x),r=e>1?new C.c0P(f,e):x
return A.r(x,A.M(A.a([t,A.x(A.a([s,A.b5(x,x,x,x,D.bsd,x,x,r,x,x,x,"Diminuir "+d,x)],u),B.j,x,B.d,B.e,0,B.i)],u),B.j,x,B.eo,B.e,0,x,x),B.h,x,x,new A.u(B.x,x,v,w,x,x,B.k),x,x,x,x,B.ho,x,x,x)}}
C.a1O.prototype={
A(d){var x=null,w=A.p(24),v=A.kE(new C.cvu(),A.dD(A.p(18),A.dQO(new Uint8Array(A.jb(this.d)),B.w,x,x,B.aY,B.cQ,x,x,x),B.a1,x),B.qy,B.no,x,new A.aZ(0,1,y.t),y.i),u=B.f.j(0.06),t=A.p(14),s=y.p
return A.r(x,A.ch(!0,A.dJ(A.x(A.a([D.e86,B.aa,D.ef5,B.a6,v,B.a6,A.r(x,A.d(C.eeQ(this.c),x,x,x,x,x,D.dXX,x,x,x),B.h,x,x,new A.u(u,x,x,t,x,x,B.k),x,x,x,x,B.bc,x,x,x),B.a6,A.M(A.a([A.Z(A.fr(Ag.o_,x,new C.cvv(d),x),1),B.ad,A.Z(A.cp(A3.ax9,D.f7L,new C.cvw(d),A.bP(B.o,x,x,x,x,x,x,x,x,x,x,x,x,x)),1)],s),B.j,x,B.d,B.e,0,x,x)],s),B.av,x,B.d,B.E,0,B.i),x,B.H,x,x,x,x,!1,B.B),B.W,!1),B.h,x,x,new A.u(B.qf,x,x,w,x,x,B.k),x,x,D.fb4,B.bc,Al.qH,x,x,x)},
gr3(){return this.c}}
var z=a.updateTypes(["C(fI)","c(uJ)","C(yr)","yr()","o(fI,fI)","o(uJ,uJ)","c(CW)","U<c,@>(CW)","U<c,@>(uJ)","C(fI,L<c>)","c(+(c,L<fI>))","C(+(c,L<fI>))","aV<c,oE>(c,@)","U<c,@>(fI)","oE()","aV<c,U<c,@>>(c,oE)","S8(D)","~(oE)","a1O(D)","fI(U<c,@>)"])
C.dAR.prototype={
$1(d){return J.a2(d)},
$S:24}
C.dAS.prototype={
$1(d){return d.length!==0},
$S:1}
C.dCd.prototype={
$2(d,e){var x,w,v,u,t,s=A.ed()
if(y.f.b(d)){x=J.P(d)
w=x.h(d,"nome")
if(w==null)w=x.h(d,"provider_name")
v=C.nt(w==null?x.h(d,"name"):w)
if(v.length===0)return
w=x.h(d,"tipo")
w=D.akF.h(0,C.nt(w==null?x.h(d,"type"):w).toLowerCase())
if(w==null)w=e
u=x.h(d,"logo_url")
if(u==null)u=x.h(d,"logo_path")
u=B.b.cI(C.dL7(u==null?x.h(d,"logo"):u,!1),A.R("/t/p/w\\d+/",!0,!1,!1,!1),"/t/p/w185/")
t=x.h(d,"url")
if(t==null)t=x.h(d,"link")
if(t==null)t=x.h(d,"deep_link")
if(t==null)t=x.h(d,"href")
s.sf1(new C.uJ(v,w,u,C.aYV(t==null?x.h(d,"web_url"):t),C.aYV(x.h(d,"android_url")),C.aYV(x.h(d,"ios_url"))))}else{v=C.nt(d)
if(v.length===0)return
s.sf1(new C.uJ(v,e,"","","",""))}if(this.a.E(0,s.bj().a.toLowerCase()+"|"+s.bj().b))this.b.push(s.bj())},
$S:286}
C.dCf.prototype={
$1(d){var x,w,v,u,t,s=y.j
if(s.b(d))for(s=J.aj(d),x=this.a;s.t();)x.$2(s.gC(s),"assinatura")
else if(y.f.b(d))for(x=J.dj(d),x=x.gS(x),w=this.a;x.t();){v=x.gC(x)
u=v.a
u=u==null?null:B.b.q(J.a2(u))
if(u==null)u=""
t=D.akF.h(0,u.toLowerCase())
if(t==null||!s.b(v.b))continue
for(v=J.aj(s.a(v.b));v.t();)w.$2(v.gC(v),t)}},
$S:20}
C.dCe.prototype={
$2(d,e){var x,w,v=D.akV.h(0,d.b)
if(v==null)v=9
x=D.akV.h(0,e.b)
w=B.m.ab(v,x==null?9:x)
return w!==0?w:B.b.ab(d.a,e.a)},
$S:z+5}
C.brt.prototype={
$1(d){var x=d.b,w=d.a
return x.length===0?w:w+" \xb7 "+x},
$S:z+6}
C.bru.prototype={
$1(d){return d.aE()},
$S:z+7}
C.brv.prototype={
$1(d){return d.aE()},
$S:z+8}
C.blI.prototype={
$1(d){return d.b===this.a.h(0,"s")},
$S:z+2}
C.blJ.prototype={
$0(){return D.wg},
$S:z+3}
C.dNM.prototype={
$1(d){return d.a},
$S:z+1}
C.dAi.prototype={
$2(d,e){var x
this.a.W(0,this.b.bj())
x=this.c
if((x.a.a&30)===0)x.cL(0,d.gkI(d))},
$S:168}
C.dAj.prototype={
$2(d,e){var x
this.a.W(0,this.b.bj())
x=this.c
if((x.a.a&30)===0)x.cL(0,null)},
$S:76}
C.dAk.prototype={
$0(){return null},
$S:11}
C.dIb.prototype={
$1(d){return d.a},
$S:z+1}
C.dMX.prototype={
$2(d,e){return B.c.aO(e,B.b.gdN((B.c.a3(d.ay," ")+" "+B.c.a3(d.ax," ")).toLowerCase()))},
$S:z+9}
C.dMM.prototype={
$1(d){return d.as>0},
$S:z+0}
C.dMN.prototype={
$2(d,e){var x=B.l.ab(e.as,d.as)
return x!==0?x:B.b.ab(e.f,d.f)},
$S:z+4}
C.dMO.prototype={
$1(d){return this.a.$2(d,A.a(["penal","crime","criminal","prisional","seguran\xe7a p\xfablica","seguranca publica"],y.s))},
$S:z+0}
C.dMP.prototype={
$1(d){return this.a.$2(d,A.a(["j\xfari","juri","tribunal","processo","militar"],y.s))},
$S:z+0}
C.dMQ.prototype={
$1(d){return this.a.$2(d,A.a(["advocacia","advogado"],y.s))},
$S:z+0}
C.dMR.prototype={
$1(d){return this.a.$2(d,A.a(["direitos humanos","ambiental","consumidor"],y.s))},
$S:z+0}
C.dMS.prototype={
$1(d){return d.b==="tv"},
$S:z+0}
C.dMT.prototype={
$1(d){return B.c.k(d.ay,"Document\xe1rio")},
$S:z+0}
C.dMU.prototype={
$1(d){return d.a.toLowerCase()},
$S:z+10}
C.dMV.prototype={
$1(d){return B.c.k(d.ay,this.a)},
$S:z+0}
C.dMW.prototype={
$1(d){return J.cf(d.b)},
$S:z+11}
C.d_n.prototype={
$1(d){var x=this.a
if(x.c!=null)x.Iz()},
$S:5}
C.d_e.prototype={
$1(d){++this.a.a},
$S:25}
C.d_f.prototype={
$1(d){},
$S:16}
C.cZW.prototype={
$2(d,e){return new A.aV(d,C.erx(J.cY(y.f.a(e),y.N,y.z)),y.I)},
$S:z+12}
C.cZX.prototype={
$1(d){return d.c.length!==0},
$S:z+0}
C.cZY.prototype={
$0(){},
$S:0}
C.d_4.prototype={
$1(d){return d.c.length!==0},
$S:z+0}
C.d_5.prototype={
$1(d){return d.aE()},
$S:z+13}
C.d_6.prototype={
$0(){this.a.d=C.eda(this.b)},
$S:0}
C.d_a.prototype={
$0(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h="obra_id",g=null,f=i.b,e=y.N,d=A.cl(f.f,e)
for(r=J.aj(i.c),q=y.f;r.t();){x=r.gC(r)
J.be(d,A.n(J.w(q.a(x),h)))}f.f=d
for(d=J.aj(i.a.a),r=y.z;d.t();){w=d.gC(d)
v=J.cY(q.a(w),e,r)
p=J.w(v,h)
o=p==null?g:B.b.q(J.a2(p))
u=o==null?"":o
if(J.aq(u)===0)continue
p=f.e
n=B.c.eC(D.a9m,new C.d_7(v),new C.d_8())
m=A.c7(J.w(v,"progresso"))
if(m==null)m=g
if(m==null)m=0
l=A.c7(J.w(v,"temporada"))
l=l==null?g:B.l.a8(l)
if(l==null)l=1
k=A.c7(J.w(v,"episodio"))
k=k==null?g:B.l.a8(k)
if(k==null)k=1
j=A.c7(J.w(v,"minha_nota"))
j=j==null?g:B.l.a8(j)
if(j==null)j=0
p.m(0,u,new C.oE(n,m,l,k,j))}for(d=J.aj(i.d);d.t();){t=d.gC(d)
s=A.n(J.w(q.a(t),h))
f.e.bm(0,s,new C.d_9())}},
$S:0}
C.d_7.prototype={
$1(d){return d.b===C.nt(this.a.h(0,"status"))},
$S:z+2}
C.d_8.prototype={
$0(){return D.wg},
$S:z+3}
C.d_9.prototype={
$0(){return D.d0R},
$S:z+14}
C.d_g.prototype={
$2(d,e){return new A.aV(d,e.aE(),y.Y)},
$S:z+15}
C.d_b.prototype={
$0(){var x=this.a,w=A.c9(x.e,y.N,y.G)
w.m(0,this.b.a,this.c)
return x.e=w},
$S:0}
C.d__.prototype={
$0(){var x,w=this.a,v=A.cl(w.f,y.N)
w.f=v
x=this.b.a
v=v.k(0,x)
w=w.f
if(v)w.H(0,x)
else w.E(0,x)},
$S:0}
C.d_c.prototype={
$1(d){var x,w="Document\xe1rio",v=this.a,u=v.Ib(d)
switch(this.b){case"quero":x=u.a===D.A2
break
case"assistindo":x=u.a===D.wh
break
case"visto":x=u.a===D.A3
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
return B.b.k((d.c+" "+d.d+" "+B.c.a3(d.ay," ")+" "+B.c.a3(d.ch," ")).toLowerCase(),v)},
$S:z+0}
C.cZV.prototype={
$1(d){var x=this.a
if(x.c!=null)x.Hv(this.b)},
$S:5}
C.cZU.prototype={
$1(d){var x=this.b,w=this.a
return new C.S8(x,w.Ib(x),w.f.k(0,x.a),new C.cZS(w,x),new C.cZT(w,x),null)},
$S:z+16}
C.cZS.prototype={
$1(d){return this.a.BM(this.b,d)},
$S:z+17}
C.cZT.prototype={
$0(){return this.a.Hw(this.b)},
$S:0}
C.d_l.prototype={
$0(){var x=this.a
return x.l(new C.d_k(x,this.b))},
$S:0}
C.d_k.prototype={
$0(){return this.a.y=this.b.a},
$S:0}
C.d_m.prototype={
$0(){var x=this.a
return x.l(new C.d_j(x,this.b))},
$S:0}
C.d_j.prototype={
$0(){var x=this.a,w=this.b
return x.z=x.z===w?null:w},
$S:0}
C.d_i.prototype={
$2(d,e){return B.U},
$S:12}
C.d_h.prototype={
$2(d,e){return this.a.bh1(J.w(this.b,e))},
$S:23}
C.d_d.prototype={
$3(d,e,f){return D.aXo},
$S:65}
C.d_2.prototype={
$1(d){var x=this.a
return x.l(new C.d_1(x,d))},
$S:3}
C.d_1.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.cZR.prototype={
$1(d){var x=this
return new A.jQ(new C.cZQ(x.a,x.b,x.c,x.d,x.e),null)},
$S:71}
C.cZQ.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=A.ab(d,B.T,y.l).w.a.a>=1024?32:16,l=o.a,k=B.b.q(l.a).toLowerCase(),j=o.b,i=o.c,h=j.aFK(i),g=A.a3(h).i("S<1>"),f=A.G(new A.S(h,new C.cZM(k),g),g.i("J.E"))
if(i==="assistindo")B.c.b9(f,new C.cZN(j))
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
w=j.awX(d)
v=A.al(o.d,B.o,n,n,n,26)
u=A.Z(A.d(o.e,n,n,n,n,n,M.fk,n,n,n),1)
t=f.length
s=t===1?"obra":"obras"
r=y.p
l=A.a([new A.B(new A.O(m,0,m,0),A.x(A.a([A.M(A.a([w,B.U,v,B.ad,u,A.d(""+t+" "+s,n,n,n,n,n,A8.U_,n,n,n)],r),B.j,n,B.d,B.e,0,n,n),B.M,A.d(h,n,n,n,n,n,Ae.awM,n,n,n),B.a6,A.cT(n,B.t,!1,n,!0,B.v,n,A.cW(),n,n,n,n,n,n,2,A.ea(n,new A.cb(4,A.p(999),B.A),n,B.ek,n,n,n,n,!0,n,n,n,n,n,n,B.x,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,K.iZ,"Buscar nesta lista",n,n,n,n,n,n,n,n,n,n,!0,!0,!1,n,D.bqL,n,n,n,n,n,n,n,n,n,n,n,n,n),B.H,!0,n,n,!0,n,!1,n,B.aH,n,n,n,new A.z("filmes-atalho-busca-"+i,x),n,n,n,n,n,1,n,n,!1,"\u2022",n,new C.cZO(l,e),n,n,n,!1,n,n,!1,n,!0,n,B.ak,n,n,n,n,n,n,n,n,n,n,n,B.bA,!0,B.ag,n,B.aQ,n,n,n,n)],r),B.n,n,B.d,B.e,0,B.i),n)],r)
if(f.length===0){j=A.p(20)
l.push(new A.B(new A.O(m,20,m,0),A.r(n,A.x(A.a([D.a3b,B.X,A.d(g,n,n,n,n,n,P.Az,B.I,n,n)],r),B.j,n,B.d,B.e,0,B.i),B.h,n,n,new A.u(B.x,n,n,j,n,n,B.k),n,n,n,n,B.ma,n,n,1/0),n))}else if(i==="descobrir"&&k.length===0)for(h=C.eeD(f),g=h.length,q=0;q<h.length;h.length===g||(0,A.I)(h),++q){p=h[q]
l.push(j.ajx(p.a,p.b,m))}else l.push(new A.B(new A.O(m,20,m,0),A.dk(new C.cZP(j,f,d,e)),n))
return A.by(n,B.L,A.ch(!0,A.bn(!0,n,l,n,n,D.b2u,n,n,B.B,!1),B.W,!0),n,n,new A.z("filmes-atalho-tela-"+i,x))},
$S:1460}
C.cZM.prototype={
$1(d){var x=this.a
return x.length===0||B.b.k((d.c+" "+d.d+" "+B.c.a3(d.ay," ")+" "+B.c.a3(d.ch," ")).toLowerCase(),x)},
$S:z+0}
C.cZN.prototype={
$2(d,e){var x=this.a,w=B.l.ab(x.Ib(e).b,x.Ib(d).b)
return w!==0?w:B.b.ab(d.c,e.c)},
$S:z+4}
C.cZO.prototype={
$1(d){return this.b.$1(new C.cZL(this.a,d))},
$S:3}
C.cZL.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.cZP.prototype={
$2(d,e){var x=this,w=null,v=x.b
return A.nQ(w,B.H,new A.kC(B.m.U(B.l.eL(e.b/144),2,6),16,12,0.5096525096525096,w),new C.cZK(x.a,v,x.c,x.d),v.length,w,w,B.cY,!0)},
$S:130}
C.cZK.prototype={
$2(d,e){var x=this,w=x.b,v=w[e],u=x.a
return A.de(B.aO,new C.afx(v,u.Ib(v),u.f.k(0,w[e].a),new C.cZJ(u,w,e,x.c,x.d),null),B.h,B.aN)},
$S:1461}
C.cZJ.prototype={
$0(){var x=0,w=A.l(y.H),v=this
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:x=2
return A.b(v.a.Hv(v.b[v.c]),$async$$0)
case 2:if(v.d.e!=null)v.e.$1(new C.cZI())
return A.j(null,w)}})
return A.k($async$$0,w)},
$S:2}
C.cZI.prototype={
$0(){},
$S:0}
C.cZZ.prototype={
$0(){var x=this
return x.a.b8o(x.b,x.c,x.d)},
$S:0}
C.d_0.prototype={
$0(){return A.dq(this.a)},
$S:0}
C.d_3.prototype={
$0(){return this.a.Hv(this.b)},
$S:0}
C.dBN.prototype={
$4(d,e,f,g){if(g)return e
return A.tL(e,B.d9,B.CX,f==null?0:1)},
$C:"$4",
$R:4,
$S:1462}
C.dBM.prototype={
$3(d,e,f){return B.kS},
$S:58}
C.c0L.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.c0V.prototype={
$3(d,e,f){return C.dBL(this.a,0)},
$S:114}
C.c0X.prototype={
$0(){return A.dq(this.a)},
$S:0}
C.c0W.prototype={
$0(){return this.a.BD(this.b)},
$S:0}
C.c10.prototype={
$0(){var x=this.a
x.l(new C.c0U(x))
x.a.c5Y()},
$S:0}
C.c0U.prototype={
$0(){var x=this.a
return x.e=!x.gafq()},
$S:0}
C.c11.prototype={
$0(){var x=this.a,w=x.gnX(),v=this.b,u=x.gnX().a===v?D.wg:v
return x.PA(w.bYN(v===D.A3?1:x.gnX().b,u))},
$S:0}
C.c12.prototype={
$1(d){var x=this.a
return x.PA(x.gnX().bYi(d))},
$S:29}
C.c13.prototype={
$1(d){var x=this.a
return x.PA(x.gnX().bXr(d))},
$S:29}
C.c14.prototype={
$1(d){var x=this.a
return x.PA(x.gnX().bYc(d))},
$S:53}
C.c15.prototype={
$0(){var x=this.a,w=x.gnX(),v=this.b
return x.PA(w.bY4(x.gnX().e===v?0:v))},
$S:0}
C.c16.prototype={
$0(){return this.a.b9J(this.b)},
$S:0}
C.c0Y.prototype={
$0(){return this.a.G6("https://www.youtube.com/watch?v="+this.b.x,"N\xe3o foi poss\xedvel abrir o trailer agora.")},
$S:0}
C.c17.prototype={
$3(d,e,f){var x=null
return A.r(x,x,B.h,B.x,x,x,x,210,x,x,x,x,x,x)},
$S:42}
C.c1_.prototype={
$2(d,e){return B.cf},
$S:12}
C.c0Z.prototype={
$2(d,e){var x=null,w=this.a.CW[e],v=w.a,u=A.ah(F.ew,1),t=w.c
t=t.length===0?D.a3n:A.hE(t,B.w,216,new C.c0T(),B.aV,!1,x,x,x,x,"Foto de "+v,B.cj,x)
u=A.a([A.r(x,t,B.a1,x,x,new A.u(B.x,x,u,x,x,x,B.ae),x,72,x,x,x,x,x,72),B.M,A.d(v,x,2,B.y,x,x,A2.Uf,B.I,x,x)],y.p)
t=w.b
if(t.length!==0)u.push(A.d(t,x,2,B.y,x,x,D.dW9,B.I,x,x))
return new A.ac(92,x,A.x(u,B.j,x,B.d,B.e,0,B.i),new A.z("filmes-ator-"+v,y.O))},
$S:12}
C.c0T.prototype={
$3(d,e,f){return D.a3n},
$S:122}
C.c0K.prototype={
$1(d){return A.Dp(new C.c0J(this.a,this.b,d),null,!1,0.82,null,0.96,0.45)},
$S:133}
C.c0J.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q="Document\xe1rio",p=A.aR(A.r(r,r,B.h,r,r,new A.u(F.ew,r,r,A.p(999),r,r,B.k),r,5,r,r,r,r,r,46),r,r,r),o=this.b,n=C.dBL(o,12),m=o.c,l=A.d(m,r,r,r,r,r,D.e1q,r,r,r)
if(B.c.k(o.ay,q))x=q
else x=o.b==="tv"?"S\xe9rie":"Filme"
x=A.a([x],y.s)
w=o.f
if(w.length!==0)x.push(w)
if(o.gfn().length!==0)x.push(o.gfn())
w=o.as
if(w>0)x.push("Nota "+B.l.aS(w,1))
w=y.p
x=A.a([p,B.bJ,A.M(A.a([new A.ac(64,96,n,r),B.cf,A.Z(A.x(A.a([l,B.ah,A.d(B.c.a3(x," \xb7 "),r,r,r,r,r,K.iZ,r,r,r)],w),B.n,r,B.d,B.e,0,B.i),1),A.b5(r,r,r,r,Aa.ea,r,D.fc5,new C.c0G(this.c),r,r,r,"Fechar",r)],w),B.n,r,B.d,B.e,0,r,r),B.d0,new A.B(B.bm,A.d("Por que um estudante de Direito deveria ver",r,r,r,r,r,E.cI,r,r,r),r),A.d(o.y,r,r,r,r,r,D.e5c,r,r,r)],w)
p=o.cy
if(p.length!==0){n=A.a([B.d0,new A.B(B.bm,A.d("O que voc\xea ganha assistindo",r,r,r,r,r,E.cI,r,r,r),r)],w)
for(l=p.length,v=0;v<p.length;p.length===l||(0,A.I)(p),++v)n.push(new A.B(B.ce,new A.aU(B.F,B.d,B.e,B.n,r,B.i,r,0,A.a([D.brV,B.ad,new A.aO(1,B.P,A.d(p[v],r,r,r,r,r,D.e0l,r,r,r),r)],w),r),r))
B.c.v(x,n)}p=o.db
if(p.length!==0){n=A.d("Temas para estudar depois",r,r,r,r,r,E.cI,r,r,r)
l=A.a([],w)
for(u=p.length,v=0;v<p.length;p.length===u||(0,A.I)(p),++v){t=new A.ap(999,999)
s=new A.as(F.ew,1,B.D,-1)
l.push(A.r(r,A.d(p[v],r,r,r,r,r,H.nY,r,r,r),B.h,r,r,new A.u(B.x,r,new A.bq(s,s,s,s),new A.ay(t,t,t,t),r,r,B.k),r,r,r,r,I.h4,r,r,r))}B.c.v(x,A.a([B.z,new A.B(B.bm,n,r),A.cs(B.az,l,B.aM,r,8,8),B.X,D.emv],w))}p=o.e
if(p.length!==0)B.c.v(x,A.a([B.d0,new A.B(B.bm,A.d("Sinopse",r,r,r,r,r,E.cI,r,r,r),r),A.d(p,r,r,r,r,r,D.e_y,r,r,r)],w))
x.push(B.d0)
x.push(new A.B(B.bm,A.d("Onde assistir",r,r,r,r,r,E.cI,r,r,r),r))
p=o.cx
x.push(A.d(p.length===0?"Disponibilidade no Brasil ainda n\xe3o confirmada para esta obra.":new A.aa(p,new C.c0H(),A.a3(p).i("aa<1,c>")).a3(0," \xb7 "),r,r,r,r,r,D.TC,r,r,r))
x.push(B.d0)
p=A.p(18)
x.push(A.r(r,D.eaG,B.h,r,r,new A.u(B.x,r,A.ah(F.ew,1),p,r,r,B.k),r,r,r,r,B.ac,r,r,r))
x.push(B.aI)
x.push(A.bA(r,!0,r,A.cL(r,A.r(r,D.dHV,B.h,r,r,new A.u(B.o,r,r,A.p(999),r,r,B.k),r,r,r,r,B.i9,r,r,r),B.H,!1,D.f4s,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.c0I(this.a,o),r,r,r,r,r,r,r,r,r,r,!1,B.aJ),!1,r,r,r,!1,r,!1,r,r,r,r,r,r,r,r,r,r,r,"Compartilhar "+m,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.a7,r))
return A.r(r,A.bn(!0,r,x,e,r,D.b5i,r,r,B.B,!1),B.h,r,r,D.aK5,r,r,D.faa,r,r,r,r,r)},
$S:579}
C.c0G.prototype={
$0(){return A.ad(this.a,!1).bY()},
$S:0}
C.c0H.prototype={
$1(d){return d.a+" ("+d.gaas().toLowerCase()+")"},
$S:z+1}
C.c0I.prototype={
$0(){return this.a.BD(this.b)},
$S:0}
C.c0N.prototype={
$1(d){return new C.a1O(this.b,this.a.a,null)},
$S:z+18}
C.c0Q.prototype={
$1(d){return B.b.aN(B.m.n(d),2,"0")},
$S:32}
C.c0R.prototype={
$0(){var x=this.b,w=x.z
x=w.length!==0?w:"https://br.justwatch.com/br/busca?q="+A.hH(1,B.b.q(x.c),B.aU,!0)
return this.a.G6(x,"N\xe3o foi poss\xedvel abrir a busca de onde assistir agora.")},
$S:0}
C.c0S.prototype={
$0(){var x=this.b,w=this.c
return this.a.G6(x.c4a(w.c,w.z),"N\xe3o foi poss\xedvel abrir "+x.a+" agora.")},
$S:0}
C.c0M.prototype={
$3(d,e,f){return D.a3y},
$S:122}
C.c0O.prototype={
$0(){return this.a.$1(this.b+1)},
$S:0}
C.c0P.prototype={
$0(){return this.a.$1(this.b-1)},
$S:0}
C.cvu.prototype={
$3(d,e,f){var x=null,w=B.l.U(e,0,1)
return A.fC(A.hG(A.hQ(B.w,f,x,0.92+0.08*e,x,x),new A.v(0,36*(1-e))),x,w)},
$S:75}
C.cvv.prototype={
$0(){A.ad(this.a,!1).aH(!1)
return null},
$S:0}
C.cvw.prototype={
$0(){A.ad(this.a,!1).aH(!0)
return null},
$S:0};(function installTearOffs(){var x=a._static_1
x(C,"ecl","esE",19)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.c0,[C.dAR,C.dAS,C.dCf,C.brt,C.bru,C.brv,C.blI,C.dNM,C.dIb,C.dMM,C.dMO,C.dMP,C.dMQ,C.dMR,C.dMS,C.dMT,C.dMU,C.dMV,C.dMW,C.d_n,C.d_e,C.d_f,C.cZX,C.d_4,C.d_5,C.d_7,C.d_c,C.cZV,C.cZU,C.cZS,C.d_d,C.d_2,C.cZR,C.cZM,C.cZO,C.dBN,C.dBM,C.c0V,C.c12,C.c13,C.c14,C.c17,C.c0T,C.c0K,C.c0H,C.c0N,C.c0Q,C.c0M,C.cvu])
x(A.Q,[C.uJ,C.CW,C.fI,C.oE])
x(A.cK,[C.dCd,C.dCe,C.dAi,C.dAj,C.dMX,C.dMN,C.cZW,C.d_g,C.d_i,C.d_h,C.cZQ,C.cZN,C.cZP,C.cZK,C.c1_,C.c0Z,C.c0J])
w(C.yr,A.fk)
x(A.ck,[C.blJ,C.dAk,C.cZY,C.d_6,C.d_a,C.d_8,C.d_9,C.d_b,C.d__,C.cZT,C.d_l,C.d_k,C.d_m,C.d_j,C.d_1,C.cZL,C.cZJ,C.cZI,C.cZZ,C.d_0,C.d_3,C.c0L,C.c0X,C.c0W,C.c10,C.c0U,C.c11,C.c15,C.c16,C.c0Y,C.c0G,C.c0I,C.c0R,C.c0S,C.c0O,C.c0P,C.cvv,C.cvw])
x(A.X,[C.Kp,C.S8])
x(A.a7,[C.aUd,C.aJa])
x(A.a_,[C.afx,C.a1O])})()
A.bF(b.typeUniverse,JSON.parse('{"S8":{"X":[],"m":[]},"a1O":{"a_":[],"m":[]},"Kp":{"X":[],"m":[]},"aUd":{"a7":["Kp"]},"afx":{"a_":[],"m":[]},"aJa":{"a7":["S8"]}}'))
var y=(function rtii(){var x=A.K
return{w:x("a1<c,c>"),V:x("q<CW>"),W:x("q<F>"),T:x("q<a9<bH>>"),M:x("q<a9<~>>"),Z:x("q<fI>"),X:x("q<+(c,L<fI>)>"),y:x("q<uJ>"),s:x("q<c>"),p:x("q<m>"),r:x("q<pX>"),j:x("L<@>"),L:x("L<o>"),I:x("aV<c,oE>"),Y:x("aV<c,U<c,@>>"),P:x("U<c,@>"),f:x("U<@,@>"),E:x("aa<+(c,L<fI>),c>"),G:x("oE"),l:x("d5"),b:x("bH"),K:x("Q"),d:x("fI"),N:x("c"),m:x("ll<c>"),t:x("aZ<V>"),O:x("z<c>"),_:x("S<+(c,L<fI>)>"),a:x("bC<pu?>"),J:x("aT<pu?>"),q:x("ff"),v:x("C"),i:x("V"),z:x("@"),S:x("o"),n:x("pu?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aAM=new A.eZ(0,-0.25)
D.Vv=new A.eZ(0.55,-0.25)
D.aIF=new A.u(Aj.xB,null,null,B.eS,B.rb,null,B.k)
D.aK5=new A.u(B.x,null,null,B.jC,null,null,B.k)
D.aRE=new A.F(1,0.10980392156862745,0.07058823529411765,0.023529411764705882,B.p)
D.aRG=new A.F(1,0.0392156862745098,0.06274509803921569,0.1411764705882353,B.p)
D.aRI=new A.F(1,0.12156862745098039,0.0392156862745098,0.054901960784313725,B.p)
D.aST=new A.F(1,0.023529411764705882,0.09411764705882353,0.08627450980392157,B.p)
D.aT3=new A.F(1,1,0.4196078431372549,0.5411764705882353,B.p)
D.aWc=new A.F(1,0.44313725490196076,0.24705882352941178,0.07058823529411765,B.p)
D.aT7=new A.F(1,0.16470588235294117,0.023529411764705882,0.050980392156862744,B.p)
D.aXo=new A.fX(D.aT7,!0,null,null)
D.a3b=new A.a4(B.Eg,40,B.c7,null,null,null)
D.e9e=new A.E("Nada aqui ainda. Descubra uma obra e marque Quero ver, Assistindo ou J\xe1 vi.",null,P.Az,B.I,null,null,null,null,null,null,null)
D.cyR=x([D.a3b,B.X,D.e9e],y.p)
D.aXC=new A.e9(B.B,B.d,B.e,B.j,null,B.i,null,0,D.cyR,null)
D.b2l=new A.O(0,0,22,0)
D.b2u=new A.O(0,12,0,48)
D.b4t=new A.O(18,13,18,13)
D.b5i=new A.O(22,12,22,40)
D.b6a=new A.O(7,4,7,4)
D.b6k=new A.O(8,5,8,5)
D.enB=new A.E("Filmes, em segundos",null,N.e2,null,null,null,B.y,null,2,null,null)
D.ekz=new A.E("Busque por t\xedtulo, s\xe9rie ou tema jur\xeddico",null,Q.Ug,null,null,null,B.y,null,2,null,null)
D.cuP=x([D.enB,B.aD,D.ekz],y.p)
D.aXH=new A.e9(B.B,B.d,B.e,B.n,null,B.i,null,0,D.cuP,null)
D.b7v=new A.aO(1,B.P,D.aXH,null)
D.bpY=new A.a4(A1.hq,20,B.f,null,null,null)
D.bq5=new A.a4(T.em,20,B.o,null,null,null)
D.bqr=new A.a4(R.hN,13,B.ai,null,null,null)
D.bqE=new A.a4(Am.ns,null,B.f,null,null,null)
D.bqL=new A.a4(B.cS,20,B.c7,null,null,null)
D.brV=new A.a4(T.em,21,B.o,null,null,null)
D.bsd=new A.a4(Aq.O3,null,B.f,null,null,null)
D.a3n=new A.a4(B.jO,34,B.c7,null,null,null)
D.btH=new A.a4(B.dw,38,B.f,null,null,null)
D.bo3=new A.ag(61807,"MaterialIcons",!1)
D.a3y=new A.a4(D.bo3,28,B.o,null,null,null)
D.aWT=new A.F(1,0.996078431372549,0.792156862745098,0.792156862745098,B.p)
D.buE=new A.a4(B.c_,22,D.aWT,null,null,null)
D.bxz=new A.a4(Z.mh,null,B.f,null,null,null)
D.c69=x(["Android","Apple","Web"],y.s)
D.wg=new C.yr(0,"nenhum")
D.A2=new C.yr(1,"quero")
D.wh=new C.yr(2,"assistindo")
D.A3=new C.yr(3,"visto")
D.a9m=x([D.wg,D.A2,D.wh,D.A3],A.K("q<yr>"))
D.a8k=x(["Tribunal do J\xfari"],y.s)
D.h7=x([],y.V)
D.ht=x([],y.y)
D.d9B=new C.fI("reserva-12-homens","movie","12 Homens e uma Senten\xe7a","","","1957","https://image.tmdb.org/t/p/w500/hKEWugvbTwi1Dt6NFbXi2ZZI2uK.jpg","https://image.tmdb.org/t/p/w780/hKEWugvbTwi1Dt6NFbXi2ZZI2uK.jpg","","D\xfavida razo\xe1vel e argumenta\xe7\xe3o no j\xfari.","","",8.5,0,B.t,D.a8k,B.t,D.h7,D.ht,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.c3v=x(["Direito Militar"],y.s)
D.d9H=new C.fI("reserva-questao-honra","movie","Quest\xe3o de Honra","","","1992","https://image.tmdb.org/t/p/w500/rLOk4z9zL1tTukIYV56P94aZXKk.jpg","https://image.tmdb.org/t/p/w780/rLOk4z9zL1tTukIYV56P94aZXKk.jpg","","Interrogat\xf3rio, hierarquia e prova.","","",7.7,0,B.t,D.c3v,B.t,D.h7,D.ht,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.cmB=x(["Direito Ambiental"],y.s)
D.d9K=new C.fI("reserva-erin","movie","Erin Brockovich","","","2000","https://image.tmdb.org/t/p/w500/eMs20iUQyZVs05Ck7Q0LNnRsstr.jpg","https://image.tmdb.org/t/p/w780/eMs20iUQyZVs05Ck7Q0LNnRsstr.jpg","","Investiga\xe7\xe3o e a\xe7\xe3o coletiva.","","",7.5,0,B.t,D.cmB,B.t,D.h7,D.ht,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.Qq=x(["Direitos Humanos"],y.s)
D.d9C=new C.fI("reserva-nuremberg","movie","Julgamento em Nuremberg","","","1961","https://image.tmdb.org/t/p/w500/b6vYatvui1EXeFYfpDX4rcbueuP.jpg","https://image.tmdb.org/t/p/w780/b6vYatvui1EXeFYfpDX4rcbueuP.jpg","","Responsabilidade de ju\xedzes e Estado.","","",8.2,0,B.t,D.Qq,B.t,D.h7,D.ht,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.P7=x(["Advocacia"],y.s)
D.d9w=new C.fI("reserva-saul","tv","Better Call Saul","","","2015","https://image.tmdb.org/t/p/w500/fC2HDm5t0kHl7mTm7jxMR31b7by.jpg","https://image.tmdb.org/t/p/w780/fC2HDm5t0kHl7mTm7jxMR31b7by.jpg","","\xc9tica, capta\xe7\xe3o e queda de um advogado.","","",8.7,0,B.t,D.P7,B.t,D.h7,D.ht,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.d9x=new C.fI("reserva-suits","tv","Suits","","","2011","https://image.tmdb.org/t/p/w500/rV15ooTsZrGyfHCwY1VmU4wRNrL.jpg","https://image.tmdb.org/t/p/w780/rV15ooTsZrGyfHCwY1VmU4wRNrL.jpg","","Negocia\xe7\xe3o e estrat\xe9gia em escrit\xf3rio.","","",8.2,0,B.t,D.P7,B.t,D.h7,D.ht,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.c3T=x(["Crime Organizado"],y.s)
D.d9E=new C.fI("reserva-poderoso","movie","O Poderoso Chef\xe3o","","","1972","https://image.tmdb.org/t/p/w500/7AVzq5kRt6reBH4fJMi2tLivx9H.jpg","https://image.tmdb.org/t/p/w780/7AVzq5kRt6reBH4fJMi2tLivx9H.jpg","","Poder, fam\xedlia e Estado paralelo.","","",8.7,0,B.t,D.c3T,B.t,D.h7,D.ht,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.d9L=new C.fI("reserva-advogado-diabo","movie","O Advogado do Diabo","","","1997","https://image.tmdb.org/t/p/w500/g3qav44s4d26hGWYkaGUt6rGAtm.jpg","https://image.tmdb.org/t/p/w780/g3qav44s4d26hGWYkaGUt6rGAtm.jpg","","Ambi\xe7\xe3o e \xe9tica profissional.","","",7.5,0,B.t,D.P7,B.t,D.h7,D.ht,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.d9J=new C.fI("reserva-filadelfia","movie","Filad\xe9lfia","","","1993","https://image.tmdb.org/t/p/w500/jhWEZEcR639aNiNdGvIhjc8JLHP.jpg","https://image.tmdb.org/t/p/w780/jhWEZEcR639aNiNdGvIhjc8JLHP.jpg","","Discrimina\xe7\xe3o e acesso \xe0 Justi\xe7a.","","",7.9,0,B.t,D.Qq,B.t,D.h7,D.ht,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.d9G=new C.fI("reserva-matar-passaro","movie","O Sol \xe9 para Todos","","","1962","https://image.tmdb.org/t/p/w500/o5icF9TCe8Ld5bWy19rPwsNyLLv.jpg","https://image.tmdb.org/t/p/w780/o5icF9TCe8Ld5bWy19rPwsNyLLv.jpg","","Defesa, preconceito e devido processo.","","",8.3,0,B.t,D.a8k,B.t,D.h7,D.ht,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.d9y=new C.fI("reserva-how-get-away","tv","How to Get Away with Murder","","","2014","https://image.tmdb.org/t/p/w500/llEtOsaRoVoNN0dtsYenAvelNxX.jpg","https://image.tmdb.org/t/p/w780/llEtOsaRoVoNN0dtsYenAvelNxX.jpg","","Prova, defesa criminal e reviravoltas.","","",7.7,0,B.t,Y.Fq,B.t,D.h7,D.ht,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.d9A=new C.fI("reserva-law-order","tv","Law & Order","","","1990","https://image.tmdb.org/t/p/w500/jfzUd2PFv66J7cMnTMdUVu7dacE.jpg","https://image.tmdb.org/t/p/w780/jfzUd2PFv66J7cMnTMdUVu7dacE.jpg","","Investiga\xe7\xe3o e acusa\xe7\xe3o epis\xf3dio a epis\xf3dio.","","",7.8,0,B.t,Y.Fq,B.t,D.h7,D.ht,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.cbL=x(["Responsabilidade Civil"],y.s)
D.d9D=new C.fI("reserva-veredito","movie","O Veredito","","","1982","https://image.tmdb.org/t/p/w500/m3DdNJZfBcsTiFe0SwsLChWavrG.jpg","https://image.tmdb.org/t/p/w780/m3DdNJZfBcsTiFe0SwsLChWavrG.jpg","","Erro m\xe9dico e reconstru\xe7\xe3o de um advogado.","","",7.7,0,B.t,D.cbL,B.t,D.h7,D.ht,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.clo=x(["Direito Empresarial"],y.s)
D.d9I=new C.fI("reserva-rede-social","movie","A Rede Social","","","2010","https://image.tmdb.org/t/p/w500/ArX2aYf4qlZJRw9ML2HqVOobkDS.jpg","https://image.tmdb.org/t/p/w780/ArX2aYf4qlZJRw9ML2HqVOobkDS.jpg","","Sociedade, contratos e propriedade intelectual.","","",7.4,0,B.t,D.clo,B.t,D.h7,D.ht,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.c3Y=x(["Direito Financeiro"],y.s)
D.d9z=new C.fI("reserva-grande-aposta","movie","A Grande Aposta","","","2015","https://image.tmdb.org/t/p/w500/isuQWbJPbjybBEWdcCaBUPmU0XO.jpg","https://image.tmdb.org/t/p/w780/isuQWbJPbjybBEWdcCaBUPmU0XO.jpg","","Mercado, regula\xe7\xe3o e crise de 2008.","","",7.4,0,B.t,D.c3Y,B.t,D.h7,D.ht,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.cme=x(["Sistema Prisional"],y.s)
D.d9F=new C.fI("reserva-carandiru","movie","Carandiru","","","2003","https://image.tmdb.org/t/p/w500/bkq8RsbCb7ugW0ZmsD8SYEvQWSp.jpg","https://image.tmdb.org/t/p/w780/bkq8RsbCb7ugW0ZmsD8SYEvQWSp.jpg","","Pris\xe3o brasileira e direitos do preso.","","",7.6,0,B.t,D.cme,B.t,D.h7,D.ht,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.ciT=x(["Seguran\xe7a P\xfablica"],y.s)
D.d9v=new C.fI("reserva-tropa","movie","Tropa de Elite","","","2007","https://image.tmdb.org/t/p/w500/9why6lawCQ61LBH4mf6Qob7ifc5.jpg","https://image.tmdb.org/t/p/w780/9why6lawCQ61LBH4mf6Qob7ifc5.jpg","","Pol\xedcia, corrup\xe7\xe3o e Estado.","","",8,0,B.t,D.ciT,B.t,D.h7,D.ht,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.d9u=new C.fI("reserva-central","movie","Central do Brasil","","","1998","https://image.tmdb.org/t/p/w500/mxPuOyRJQbfopmXxHrY8d5lrMlK.jpg","https://image.tmdb.org/t/p/w780/mxPuOyRJQbfopmXxHrY8d5lrMlK.jpg","","Brasil profundo, cartas e dignidade.","","",8.2,0,B.t,D.Qq,B.t,D.h7,D.ht,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.Pu=x([D.d9B,D.d9H,D.d9K,D.d9C,D.d9w,D.d9x,D.d9E,D.d9L,D.d9J,D.d9G,D.d9y,D.d9A,D.d9D,D.d9I,D.d9z,D.d9F,D.d9v,D.d9u],y.Z)
D.dy0=new A.Y("filmes","Filmes")
D.dvR=new A.Y("series","S\xe9ries")
D.dzq=new A.Y("docs","Document\xe1rios")
D.coG=x([A5.rN,D.dy0,D.dvR,D.dzq],A.K("q<+(c,c)>"))
D.aT2=new A.F(0.5490196078431373,0.9019607843137255,0.09803921568627451,0.25882352941176473,B.p)
D.dM8=new A.eI(D.aT2,B.N,14)
D.cRa=x([D.dM8],A.K("q<eI>"))
D.d8u={flatrate:0,assinatura:1,streaming:2,incluido:3,free:4,gratis:5,ads:6,anuncios:7,rent:8,aluguel:9,buy:10,compra:11}
D.akF=new A.a1(D.d8u,["assinatura","assinatura","assinatura","assinatura","gratis","gratis","anuncios","anuncios","aluguel","aluguel","compra","compra"],y.w)
D.d8r={assinatura:0,gratis:1,anuncios:2,aluguel:3,compra:4}
D.akV=new A.a1(D.d8r,[0,1,2,3,4],A.K("a1<c,o>"))
D.Ri={"12 Homens e uma Senten\xe7a":0,"Quest\xe3o de Honra":1,"Erin Brockovich":2,"Julgamento em Nuremberg":3,"Better Call Saul":4,Suits:5,"O Poderoso Chef\xe3o":6,"O Advogado do Diabo":7,"Filad\xe9lfia":8,"O Sol \xe9 para Todos":9,"How to Get Away with Murder":10,"Law & Order":11,"O Veredito":12,"A Rede Social":13,"A Grande Aposta":14,Carandiru:15,"Tropa de Elite":16,"Central do Brasil":17}
D.d09=new A.a1(D.Ri,["Um jurado obriga os outros onze a olhar a prova de novo, sem pressa e sem preconceito. Para quem estuda Direito, \xe9 uma aula viva de d\xfavida razo\xe1vel, \xf4nus da prova e argumenta\xe7\xe3o: uma condena\xe7\xe3o n\xe3o pode nascer de impress\xe3o, precisa resistir a perguntas s\xe9rias. Repare como cada certeza inicial cai quando algu\xe9m pergunta de onde ela veio, como a testemunha \xe9 testada sem gritaria e como o grupo separa fato, infer\xeancia e antipatia pelo r\xe9u. \xc9 o filme para assistir antes de estudar Tribunal do J\xfari, prova penal e sustenta\xe7\xe3o oral, porque mostra que convencer n\xe3o \xe9 falar mais alto, \xe9 desmontar a d\xfavida ponto a ponto.","Um advogado militar precisa provar que uma ordem ilegal, vinda de cima, causou a morte de um soldado. A obra mostra interrogat\xf3rio, hierarquia, lealdade e o limite entre obedecer e cometer crime. Para o estudante, o ganho est\xe1 em ver como uma tese se constr\xf3i: primeiro o acordo f\xe1cil, depois a prova que n\xe3o fecha, depois a pergunta certa na hora certa diante da testemunha mais poderosa da sala. Ajuda em Direito Militar, Direito Penal e processo, e ensina que autoridade n\xe3o substitui prova, nem ordem de superior apaga responsabilidade.","Uma assistente sem diploma de Direito investiga contamina\xe7\xe3o de \xe1gua e junta centenas de fam\xedlias contra uma empresa poderosa. Mostra que caso grande come\xe7a com documento, visita, escuta e prova bem organizada. Para quem estuda, \xe9 a parte que a faculdade quase n\xe3o mostra: ir at\xe9 a pessoa, ouvir a hist\xf3ria inteira, cruzar prontu\xe1rio, endere\xe7o e data, e transformar sofrimento solto em prova que um juiz consegue ler. Fortalece responsabilidade civil, Direito Ambiental e a\xe7\xe3o coletiva, e ensina que confian\xe7a do cliente tamb\xe9m \xe9 t\xe9cnica de trabalho.","Ju\xedzes que serviram a um regime criminoso s\xe3o julgados depois da guerra. A pergunta central continua atual: obedecer \xe0 lei injusta protege quem participou da injusti\xe7a? Para o estudante de Direito, \xe9 o filme que obriga a pensar al\xe9m do artigo decorado, porque coloca frente a frente legalidade, consci\xeancia, Direitos Humanos e responsabilidade do Estado. Repare nos argumentos da defesa, que s\xe3o tecnicamente bons, e em como a acusa\xe7\xe3o responde sem apelar s\xf3 para emo\xe7\xe3o. Ajuda em Direito Internacional, justi\xe7a de transi\xe7\xe3o e argumenta\xe7\xe3o moral com base jur\xeddica.","A queda lenta de Jimmy McGill mostra como pequenas concess\xf5es viram fraude, capta\xe7\xe3o indevida e crime. \xc9 estudo de \xe9tica profissional sem discurso pronto, epis\xf3dio ap\xf3s epis\xf3dio. Para o estudante, vale porque ningu\xe9m acorda um dia decidindo virar criminoso: a s\xe9rie mostra a desculpa de cada passo, o cliente que n\xe3o devia aceitar, o atalho que parece inofensivo e o pre\xe7o que chega depois. Ajuda no Estatuto da OAB, em conflito de interesse e em processo penal, e treina o olhar para reconhecer o momento exato em que a linha foi cruzada.","Negocia\xe7\xe3o, estrat\xe9gia e bastidores de um grande escrit\xf3rio, com o risco permanente de um segredo destruir carreiras. Ajuda a ver Direito Empresarial como jogo de prova, prazo, reputa\xe7\xe3o e acordo. Para o estudante, o valor est\xe1 menos no glamour e mais no m\xe9todo: preparar a reuni\xe3o, conhecer o documento do outro lado, saber o que n\xe3o revelar e perceber quando o acordo vale mais que a vit\xf3ria no tribunal. Tamb\xe9m serve de alerta, porque o segredo da dupla \xe9 exerc\xedcio ilegal da profiss\xe3o, e a s\xe9rie mostra o custo de sustentar uma mentira profissional.","Uma fam\xedlia criminosa funciona como Estado paralelo, com regra, puni\xe7\xe3o e lealdade pr\xf3prias. Para o estudante, ajuda a entender crime organizado, poder informal e por que institui\xe7\xe3o fraca abre espa\xe7o para m\xe1fia. Repare que a fam\xedlia vende prote\xe7\xe3o, resolve disputa e cobra obedi\xeancia, exatamente o que o Estado deveria fazer e n\xe3o faz. Isso rende estudo s\xe9rio de Direito Penal, corrup\xe7\xe3o e sociologia jur\xeddica, e treina a leitura de estrutura criminosa: quem manda, quem executa, quem lava o dinheiro e quem protege de fora.","Um advogado talentoso troca \xe9tica por vit\xf3ria, dinheiro e vaidade. A obra \xe9 um alerta direto para quem vai advogar: ganhar a qualquer custo pode custar cliente, fam\xedlia e a pr\xf3pria consci\xeancia. Para o estudante, repare na sequ\xeancia das concess\xf5es: primeiro defender quem ele sabe que \xe9 culpado usando truque, depois aceitar o cliente que n\xe3o devia, depois chamar vaidade de ambi\xe7\xe3o saud\xe1vel. Ajuda no Estatuto da OAB, na defesa criminal e na responsabilidade do advogado, e deixa a pergunta que todo profissional deveria fazer antes de aceitar um caso.","Um advogado demitido por preconceito processa o escrit\xf3rio e precisa provar discrimina\xe7\xe3o diante de um j\xfari tamb\xe9m cheio de preconceitos. \xc9 aula de igualdade, prova e coragem profissional. Para o estudante, o ponto forte \xe9 ver como se prova o que ningu\xe9m admite: documento, compara\xe7\xe3o com colegas, contradi\xe7\xe3o de testemunha e a coragem de sustentar a tese diante de quem j\xe1 decidiu contra. Fortalece Direito Constitucional, Direito do Trabalho e acesso \xe0 Justi\xe7a, e treina empatia sem perder a t\xe9cnica.","Atticus Finch defende um homem negro acusado injustamente em uma cidade racista. Mostra devido processo, presun\xe7\xe3o de inoc\xeancia e o dever de defender mesmo quando a multid\xe3o j\xe1 condenou. Para o estudante, \xe9 a defesa t\xe9cnica feita com calma: pergunta curta, prova confrontada, testemunha desmontada sem humilhar, e a coragem de perder sabendo que fez o trabalho certo. Ajuda em presun\xe7\xe3o de inoc\xeancia, Tribunal do J\xfari e Direitos Humanos, e ensina que o advogado n\xe3o defende s\xf3 o cliente, defende o processo inteiro.","Uma professora de Direito Penal usa casos reais e segredos perigosos para ensinar defesa criminal. Mostra prova, estrat\xe9gia e o pre\xe7o de cruzar a linha entre defender e encobrir. Para o estudante, vale pelo racioc\xednio de caso: \xe1libi, contradi\xe7\xe3o, prova que falta e a pergunta que muda o rumo do julgamento. Mas assista com olhar cr\xedtico, porque a s\xe9rie romantiza atalho ilegal, e justamente a\xed est\xe1 o estudo: separar a t\xe9cnica de defesa, que \xe9 leg\xedtima, do encobrimento, que \xe9 crime. Ajuda em Direito Penal, processo penal e \xe9tica profissional.","Cada epis\xf3dio separa investiga\xe7\xe3o policial e acusa\xe7\xe3o no tribunal. \xc9 uma forma r\xe1pida de ver inqu\xe9rito, den\xfancia, prova, acordo e julgamento funcionando em sequ\xeancia. Para o estudante, o formato \xe9 o professor: metade do epis\xf3dio mostra como a prova nasce e pode nascer errada, a outra metade mostra o que sobra dela diante do juiz. Ajuda a separar os pap\xe9is de pol\xedcia, Minist\xe9rio P\xfablico, defesa e juiz, e treina leitura de caso sem se apaixonar pela primeira vers\xe3o dos fatos. \xd3timo para revisar processo penal em epis\xf3dios curtos.","Um advogado em decad\xeancia enfrenta um caso de erro m\xe9dico contra institui\xe7\xe3o poderosa. Mostra responsabilidade civil, prova pericial e reconstru\xe7\xe3o profissional sem romantizar a advocacia. Para o estudante, repare no trabalho invis\xedvel: achar a testemunha certa, preparar o perito, aguentar a press\xe3o pelo acordo e decidir quando o julgamento vale o risco para o cliente. Ajuda em responsabilidade civil, indeniza\xe7\xe3o e prova pericial, e ensina que reputa\xe7\xe3o profissional se reconstr\xf3i com preparo, n\xe3o com discurso.","A cria\xe7\xe3o do Facebook vira disputa por sociedade, ideia, contrato e dinheiro. Para estudante, \xe9 mapa pr\xe1tico de Direito Empresarial, propriedade intelectual e prova de autoria. Repare como tudo que n\xe3o foi escrito vira briga depois: quem era s\xf3cio, de quem era a ideia, o que foi prometido numa conversa. Ajuda em contratos, sociedade e propriedade intelectual, e deixa a li\xe7\xe3o mais \xfatil da advocacia preventiva: acordo bom \xe9 acordo escrito antes do dinheiro aparecer.","Poucas pessoas enxergam a fraude do mercado imobili\xe1rio antes da crise de 2008. Mostra regula\xe7\xe3o fraca, incentivo perverso e como documento financeiro esconde risco. Para o estudante de Direito, o ganho \xe9 entender que fraude grande raramente \xe9 um vil\xe3o s\xf3: \xe9 regra mal feita, fiscal que n\xe3o fiscaliza, banco que lucra com o risco dos outros e contrato que ningu\xe9m l\xea. Ajuda em Direito Financeiro, regula\xe7\xe3o e responsabilidade, e treina leitura cr\xedtica de documento t\xe9cnico, habilidade que serve em qualquer \xe1rea.","A vida dentro do pres\xeddio e o massacre de 1992 mostram o sistema prisional brasileiro sem maquiagem. Ajuda a estudar direitos do preso, viol\xeancia estatal e fal\xeancia da pena. Para o estudante, \xe9 o encontro entre a lei de execu\xe7\xe3o penal e a realidade: o que a norma promete em sa\xfade, dignidade e ressocializa\xe7\xe3o, e o que a superlota\xe7\xe3o entrega. Fortalece execu\xe7\xe3o penal, Direitos Humanos e responsabilidade do Estado, e treina o olhar humano sem perder o rigor jur\xeddico ao analisar um massacre cometido por agentes p\xfablicos.","Pol\xedcia, corrup\xe7\xe3o, tr\xe1fico e press\xe3o pol\xedtica se misturam no Rio de Janeiro. A obra ajuda a discutir seguran\xe7a p\xfablica, abuso de autoridade e limite da for\xe7a do Estado. Para o estudante, o estudo est\xe1 em separar efic\xe1cia de legalidade: uma opera\xe7\xe3o pode funcionar e ainda assim violar direito, e \xe9 o Direito que diz onde a for\xe7a p\xfablica para. Ajuda em Direito Penal, abuso de autoridade e corrup\xe7\xe3o, e rende debate s\xe9rio sobre o que o Estado pode fazer em nome da ordem.","Uma ex-professora que escreve cartas para analfabetos atravessa o Brasil com um menino em busca do pai. Mostra dignidade, acesso a direitos e o Brasil que n\xe3o aparece no processo. Para o estudante, \xe9 o lembrete de que por tr\xe1s de cada peti\xe7\xe3o existe uma pessoa que muitas vezes nem consegue ler o que assinou. Ajuda em dignidade da pessoa humana, Direito de Fam\xedlia, crian\xe7a e adolescente e acesso \xe0 Justi\xe7a, e treina a escuta que nenhum c\xf3digo ensina."],y.w)
D.d0a=new A.a1(D.Ri,["Depois de um julgamento por homic\xeddio, doze jurados se re\xfanem para decidir se um jovem \xe9 culpado de matar o pai. Ao discutirem as provas, preconceitos, pressa e certezas fracas de cada um v\xeam \xe0 tona, e um \xfanico jurado obriga o grupo a olhar o caso de novo.","Um jovem advogado da Marinha, conhecido por fechar acordos, \xe9 designado para defender dois fuzileiros acusados de matar um colega. Ao lado de uma colega mais determinada, ele investiga a alega\xe7\xe3o de que os dois cumpriram uma ordem disciplinar n\xe3o oficial, colocando a conduta dos oficiais superiores sob suspeita.","Uma m\xe3e de tr\xeas filhos, em dificuldade financeira, consegue emprego em um escrit\xf3rio de advocacia e percebe registros m\xe9dicos ligados a moradores de uma cidade vizinha. Ao investigar, ela descobre uma poss\xedvel tentativa de uma grande empresa de esconder a contamina\xe7\xe3o que adoece a comunidade.","Em 1947, quatro ju\xedzes alem\xe3es que serviram ao regime nazista s\xe3o julgados por um tribunal militar por crimes contra a humanidade. O juiz presidente ouve testemunhas e provas enquanto acusa\xe7\xe3o e defesa debatem at\xe9 onde vai a responsabilidade de quem aplicou leis injustas.","Seis anos antes de conhecer Walter White, um advogado pequeno e endividado tenta sobreviver e encontrar seu lugar no mundo. Trabalhando ao lado de um homem que resolve problemas por fora da lei, ele come\xe7a a jornada que o transforma em advogado de criminosos.","Um jovem brilhante que abandonou a faculdade entra por acaso numa entrevista em um grande escrit\xf3rio de Nova York, fugindo de um neg\xf3cio de drogas que deu errado. Um advogado experiente, cansado dos formados convencionais, aposta nele, e os dois formam uma dupla improv\xe1vel no mundo jur\xeddico.","Uma poderosa fam\xedlia criminosa \xedtalo-americana atravessa lealdade, influ\xeancia e conflito na Nova York do p\xf3s-guerra. Depois que o patriarca sobrevive a um atentado, o filho mais novo assume a prote\xe7\xe3o da fam\xedlia e \xe9 puxado para o mundo que sempre tentou evitar.","Um advogado de defesa ambicioso da Fl\xf3rida aceita um cargo prestigiado em um escrit\xf3rio de Nova York, onde o sucesso vem com apostas cada vez maiores. Conforme a carreira decola, ele come\xe7a a suspeitar que o chefe tem um plano muito mais sombrio.","Um advogado demitido de um grande escrit\xf3rio por preconceito processa os antigos chefes e precisa provar a discrimina\xe7\xe3o diante de um j\xfari tamb\xe9m cheio de preconceitos. Ao lado dele, um advogado inicialmente relutante aprende a enxergar o caso e a pessoa por tr\xe1s do processo.","Numa pequena cidade do Alabama, duas crian\xe7as exploram a vizinhan\xe7a e se perguntam sobre um vizinho recluso. O pai delas, advogado vi\xfavo, assume a defesa de um homem negro acusado de um crime, expondo as crian\xe7as ao racismo e ao preconceito da cidade.","Um grupo ambicioso de estudantes de Direito e a brilhante e misteriosa professora de defesa criminal se envolvem numa trama de assassinato que amea\xe7a abalar a universidade e mudar a vida de todos.","Detetives investigam crimes graves, juntam provas e interrogam suspeitos at\xe9 a pris\xe3o. Depois, a promotoria prepara o caso para o tribunal, e as duas equipes enfrentam perguntas dif\xedceis sobre prova, responsabilidade e justi\xe7a em Nova York.","Um advogado em decad\xeancia recebe um caso de erro m\xe9dico que parecia destinado a um acordo fora do tribunal. Ao preparar o processo, ele decide levar a quest\xe3o ao j\xfari, buscando responsabilizar os culpados e reconstruir a pr\xf3pria reputa\xe7\xe3o.","Um estudante e programador de Harvard desenvolve uma ideia que cresce e vira uma rede social global. Com o sucesso v\xeam riqueza e influ\xeancia, mas tamb\xe9m complica\xe7\xf5es pessoais e jur\xeddicas, incluindo processos movidos por pessoas do passado dele.","Enquanto o mercado imobili\xe1rio dos Estados Unidos caminha para o colapso de 2008, alguns poucos de fora do sistema enxergam os sinais de alerta e apostam contra ele. As apostas atraem outros investidores e revelam por dentro o sistema financeiro \xe0 beira da crise.","Um m\xe9dico entra num pres\xeddio brasileiro superlotado para conduzir um programa de preven\xe7\xe3o \xe0 AIDS e come\xe7a a ouvir as hist\xf3rias dos presos. O dia a dia deles revela uma comunidade complexa, marcada por pobreza, crime, rela\xe7\xf5es, humor, doen\xe7a e tens\xe3o crescente atr\xe1s dos muros.","Com o Rio se preparando para a visita do papa em 1997, um capit\xe3o de uma unidade policial de elite recebe a miss\xe3o de reduzir o perigo dos traficantes numa favela pr\xf3xima. No meio da opera\xe7\xe3o, ele procura um sucessor, enquanto os recrutas enfrentam a press\xe3o de policiar uma cidade violenta e complexa.","Uma ex-professora que escreve cartas para quem n\xe3o sabe ler parte com um menino cuja m\xe3e morreu em busca do pai que ele nunca conheceu. A viagem pelo Brasil aproxima os dois companheiros improv\xe1veis."],y.w)
D.cbu=x(["Treina argumenta\xe7\xe3o e escuta antes de concluir","Mostra d\xfavida razo\xe1vel funcionando na pr\xe1tica","Ajuda a separar fato, infer\xeancia e preconceito","\xd3timo para revisar Tribunal do J\xfari e prova penal"],y.s)
D.ce8=x(["Tribunal do J\xfari","D\xfavida razo\xe1vel","\xd4nus da prova","Argumenta\xe7\xe3o jur\xeddica"],y.s)
D.dBv=new A.aG("Um jurado obriga os outros onze a olhar a prova de novo, sem pressa e sem preconceito. Para quem estuda Direito, \xe9 uma aula viva de d\xfavida razo\xe1vel, \xf4nus da prova e argumenta\xe7\xe3o: uma condena\xe7\xe3o n\xe3o pode nascer de impress\xe3o, precisa resistir a perguntas s\xe9rias.",D.cbu,D.ce8)
D.c9y=x(["Mostra como construir prova contra autoridade","Treina leitura de depoimento e contradi\xe7\xe3o","Ajuda em Direito Militar e Direito Penal","Ensina a sustentar tese sob press\xe3o"],y.s)
D.cAR=x(["Direito Militar","Obedi\xeancia hier\xe1rquica","Prova testemunhal","Interrogat\xf3rio"],y.s)
D.dCS=new A.aG("Um advogado militar precisa provar que uma ordem ilegal, vinda de cima, causou a morte de um soldado. A obra mostra interrogat\xf3rio, hierarquia, lealdade e o limite entre obedecer e cometer crime.",D.c9y,D.cAR)
D.chC=x(["Mostra investiga\xe7\xe3o e coleta de prova","Ajuda em responsabilidade civil e ambiental","Ensina valor de ouvir cliente e comunidade","Mostra a\xe7\xe3o coletiva na pr\xe1tica"],y.s)
D.c6r=x(["Direito Ambiental","Responsabilidade civil","A\xe7\xe3o coletiva","Prova documental"],y.s)
D.dAU=new A.aG("Uma assistente sem diploma de Direito investiga contamina\xe7\xe3o de \xe1gua e junta centenas de fam\xedlias contra uma empresa poderosa. Mostra que caso grande come\xe7a com documento, visita, escuta e prova bem organizada.",D.chC,D.c6r)
D.cGX=x(["Fortalece Direitos Humanos e Direito Internacional","Mostra responsabilidade de agentes do Estado","Ajuda a pensar lei injusta e consci\xeancia","Treina argumenta\xe7\xe3o moral com base jur\xeddica"],y.s)
D.coy=x(["Direitos Humanos","Direito Internacional","Responsabilidade do Estado","Justi\xe7a de transi\xe7\xe3o"],y.s)
D.dCo=new A.aG("Ju\xedzes que serviram a um regime criminoso s\xe3o julgados depois da guerra. A pergunta central continua atual: obedecer \xe0 lei injusta protege quem participou da injusti\xe7a?",D.cGX,D.coy)
D.cpu=x(["Mostra \xe9tica da advocacia em situa\xe7\xf5es reais","Ajuda a reconhecer conflito de interesse","Treina leitura de motiva\xe7\xe3o e consequ\xeancia","\xd3timo para Estatuto da OAB e processo penal"],y.s)
D.c8A=x(["\xc9tica profissional","Estatuto da OAB","Capta\xe7\xe3o de clientela","Crime organizado"],y.s)
D.dAR=new A.aG("A queda lenta de Jimmy McGill mostra como pequenas concess\xf5es viram fraude, capta\xe7\xe3o indevida e crime. \xc9 estudo de \xe9tica profissional sem discurso pronto, epis\xf3dio ap\xf3s epis\xf3dio.",D.cpu,D.c8A)
D.ca4=x(["Treina negocia\xe7\xe3o e leitura de risco","Mostra contratos e disputas empresariais","Ajuda em \xe9tica e exerc\xedcio ilegal da profiss\xe3o","Ensina import\xe2ncia de prepara\xe7\xe3o e documento"],y.s)
D.cGW=x(["Direito Empresarial","Negocia\xe7\xe3o","Contratos","\xc9tica profissional"],y.s)
D.dBB=new A.aG("Negocia\xe7\xe3o, estrat\xe9gia e bastidores de um grande escrit\xf3rio, com o risco permanente de um segredo destruir carreiras. Ajuda a ver Direito Empresarial como jogo de prova, prazo, reputa\xe7\xe3o e acordo.",D.ca4,D.cGW)
D.cin=x(["Ajuda em crime organizado e Direito Penal","Mostra poder, corrup\xe7\xe3o e Estado paralelo","Treina an\xe1lise de estrutura criminosa","\xd3timo para sociologia jur\xeddica"],y.s)
D.cf3=x(["Crime organizado","Corrup\xe7\xe3o","Estado e poder","Sociologia jur\xeddica"],y.s)
D.dD6=new A.aG("Uma fam\xedlia criminosa funciona como Estado paralelo, com regra, puni\xe7\xe3o e lealdade pr\xf3prias. Para o estudante, ajuda a entender crime organizado, poder informal e por que institui\xe7\xe3o fraca abre espa\xe7o para m\xe1fia.",D.cin,D.cf3)
D.csA=x(["Mostra limite \xe9tico da defesa","Ajuda em Estatuto da OAB e processo penal","Treina perceber manipula\xe7\xe3o e vaidade","Ensina que t\xe9cnica sem \xe9tica vira risco"],y.s)
D.cxs=x(["\xc9tica profissional","Defesa criminal","Estatuto da OAB","Responsabilidade do advogado"],y.s)
D.dDC=new A.aG("Um advogado talentoso troca \xe9tica por vit\xf3ria, dinheiro e vaidade. A obra \xe9 um alerta direto para quem vai advogar: ganhar a qualquer custo pode custar cliente, fam\xedlia e a pr\xf3pria consci\xeancia.",D.csA,D.cxs)
D.cQL=x(["Fortalece Direito Constitucional e igualdade","Mostra prova de discrimina\xe7\xe3o no trabalho","Ajuda em Direito do Trabalho","Treina empatia e argumenta\xe7\xe3o em j\xfari"],y.s)
D.czl=x(["Igualdade","Discrimina\xe7\xe3o","Direito do Trabalho","Acesso \xe0 Justi\xe7a"],y.s)
D.dCh=new A.aG("Um advogado demitido por preconceito processa o escrit\xf3rio e precisa provar discrimina\xe7\xe3o diante de um j\xfari tamb\xe9m cheio de preconceitos. \xc9 aula de igualdade, prova e coragem profissional.",D.cQL,D.czl)
D.cIF=x(["Ajuda em presun\xe7\xe3o de inoc\xeancia","Mostra racismo e erro judici\xe1rio","Treina defesa t\xe9cnica e humanidade","\xd3timo para Tribunal do J\xfari"],y.s)
D.c6C=x(["Presun\xe7\xe3o de inoc\xeancia","Devido processo legal","Tribunal do J\xfari","Direitos Humanos"],y.s)
D.dCY=new A.aG("Atticus Finch defende um homem negro acusado injustamente em uma cidade racista. Mostra devido processo, presun\xe7\xe3o de inoc\xeancia e o dever de defender mesmo quando a multid\xe3o j\xe1 condenou.",D.cIF,D.c6C)
D.c8b=x(["Treina racioc\xednio de defesa criminal","Mostra prova, \xe1libi e contradi\xe7\xe3o","Ajuda em processo penal","Alerta sobre \xe9tica e encobrimento"],y.s)
D.c9q=x(["Direito Penal","Processo Penal","Prova criminal","\xc9tica profissional"],y.s)
D.dAT=new A.aG("Uma professora de Direito Penal usa casos reais e segredos perigosos para ensinar defesa criminal. Mostra prova, estrat\xe9gia e o pre\xe7o de cruzar a linha entre defender e encobrir.",D.c8b,D.c9q)
D.clr=x(["Mostra fluxo do processo penal","Ajuda a separar pol\xedcia, acusa\xe7\xe3o e juiz","Treina leitura de caso e prova","\xd3timo para revisar processo penal"],y.s)
D.cKI=x(["Processo Penal","Inqu\xe9rito policial","Minist\xe9rio P\xfablico","Julgamento"],y.s)
D.dCx=new A.aG("Cada epis\xf3dio separa investiga\xe7\xe3o policial e acusa\xe7\xe3o no tribunal. \xc9 uma forma r\xe1pida de ver inqu\xe9rito, den\xfancia, prova, acordo e julgamento funcionando em sequ\xeancia.",D.clr,D.cKI)
D.c8U=x(["Ajuda em responsabilidade civil","Mostra prova pericial e erro m\xe9dico","Treina persist\xeancia e prepara\xe7\xe3o","Ensina peso de acordo contra julgamento"],y.s)
D.cal=x(["Responsabilidade civil","Erro m\xe9dico","Prova pericial","Indeniza\xe7\xe3o"],y.s)
D.dCb=new A.aG("Um advogado em decad\xeancia enfrenta um caso de erro m\xe9dico contra institui\xe7\xe3o poderosa. Mostra responsabilidade civil, prova pericial e reconstru\xe7\xe3o profissional sem romantizar a advocacia.",D.c8U,D.cal)
D.c0b=x(["Ajuda em sociedade e contratos","Mostra propriedade intelectual na pr\xe1tica","Treina leitura de conflito entre s\xf3cios","Ensina valor de acordo escrito"],y.s)
D.ccT=x(["Direito Empresarial","Propriedade intelectual","Contratos","Sociedade"],y.s)
D.dBO=new A.aG("A cria\xe7\xe3o do Facebook vira disputa por sociedade, ideia, contrato e dinheiro. Para estudante, \xe9 mapa pr\xe1tico de Direito Empresarial, propriedade intelectual e prova de autoria.",D.c0b,D.ccT)
D.cQP=x(["Ajuda em Direito Financeiro e regula\xe7\xe3o","Mostra fraude e conflito de interesse","Treina leitura cr\xedtica de mercado","Ensina impacto social de crise econ\xf4mica"],y.s)
D.c32=x(["Direito Financeiro","Regula\xe7\xe3o","Fraude","Crise de 2008"],y.s)
D.dBH=new A.aG("Poucas pessoas enxergam a fraude do mercado imobili\xe1rio antes da crise de 2008. Mostra regula\xe7\xe3o fraca, incentivo perverso e como documento financeiro esconde risco.",D.cQP,D.c32)
D.cH0=x(["Fortalece execu\xe7\xe3o penal e Direitos Humanos","Mostra realidade prisional brasileira","Ajuda em responsabilidade do Estado","Treina olhar humano sem perder rigor"],y.s)
D.c86=x(["Execu\xe7\xe3o penal","Sistema prisional","Direitos Humanos","Responsabilidade do Estado"],y.s)
D.dAG=new A.aG("A vida dentro do pres\xeddio e o massacre de 1992 mostram o sistema prisional brasileiro sem maquiagem. Ajuda a estudar direitos do preso, viol\xeancia estatal e fal\xeancia da pena.",D.cH0,D.c86)
D.ciJ=x(["Ajuda em Direito Penal e seguran\xe7a p\xfablica","Mostra corrup\xe7\xe3o e abuso de autoridade","Treina debate sobre for\xe7a policial","Ensina separar efic\xe1cia de legalidade"],y.s)
D.cm7=x(["Seguran\xe7a p\xfablica","Abuso de autoridade","Corrup\xe7\xe3o","Direito Penal"],y.s)
D.dC_=new A.aG("Pol\xedcia, corrup\xe7\xe3o, tr\xe1fico e press\xe3o pol\xedtica se misturam no Rio de Janeiro. A obra ajuda a discutir seguran\xe7a p\xfablica, abuso de autoridade e limite da for\xe7a do Estado.",D.ciJ,D.cm7)
D.chJ=x(["Fortalece Direitos Humanos e dignidade","Mostra acesso \xe0 Justi\xe7a fora do tribunal","Ajuda em Direito de Fam\xedlia e crian\xe7a","Treina empatia com realidade brasileira"],y.s)
D.cdk=x(["Dignidade da pessoa humana","Direito de Fam\xedlia","Crian\xe7a e adolescente","Acesso \xe0 Justi\xe7a"],y.s)
D.dBl=new A.aG("Uma ex-professora que escreve cartas para analfabetos atravessa o Brasil com um menino em busca do pai. Mostra dignidade, acesso a direitos e o Brasil que n\xe3o aparece no processo.",D.chJ,D.cdk)
D.d0b=new A.a1(D.Ri,[D.dBv,D.dCS,D.dAU,D.dCo,D.dAR,D.dBB,D.dD6,D.dDC,D.dCh,D.dCY,D.dAT,D.dCx,D.dCb,D.dBO,D.dBH,D.dAG,D.dC_,D.dBl],A.K("a1<c,+(c,L<c>,L<c>)>"))
D.d0R=new C.oE(D.A2,0,1,1,0)
D.d0S=new C.oE(D.wg,0,1,1,0)
D.d9N=new A.v(0,1350)
D.aLn=new A.pg(!1,!1,B.o,!1,90,!0,!0,null)
D.dGi=new A.dI(D.aLn,null)
D.ds0=new A.dV(0,0,0,0,null,null,D.dGi,null)
D.bq1=new A.a4(B.df,20,B.o,null,null,null)
D.dse=new A.dV(null,8,8,null,null,null,D.bq1,null)
D.c4x=x([B.qp,B.kc,B.ot],y.W)
D.bYg=new A.aY(B.a8,B.aB,B.Q,D.c4x,B.z1,null)
D.aIQ=new A.u(null,null,null,null,null,D.bYg,B.k)
D.b00=new A.co(D.aIQ,B.aG,null,null)
D.dsm=new A.dV(0,0,0,0,null,null,D.b00,null)
D.dsT=new A.ap(42,42)
D.dsU=new A.ap(56,56)
D.Hi=new A.af(0,0,1080,1350)
D.dFO=new A.af(72,1085,1008,1197)
D.arx=new A.af(72,1222,156,1306)
D.ary=new A.af(72,150,502,795)
D.buV=new A.a4(Ah.qV,20,B.f,null,null,null)
D.elw=new A.E("Ver tudo",null,Ab.bS,null,null,null,null,null,null,null,null)
D.cdA=x([D.buV,B.O,D.elw],y.p)
D.dHG=new A.aU(B.F,B.d,B.E,B.j,null,B.i,null,0,D.cdA,null)
D.bxq=new A.a4(Z.mh,20,B.f,null,null,null)
D.ejo=new A.E("Compartilhar esta obra",null,N.e2,null,null,null,null,null,null,null,null)
D.cKt=x([D.bxq,B.ad,D.ejo],y.p)
D.dHV=new A.aU(B.F,B.al,B.e,B.j,null,B.i,null,0,D.cKt,null)
D.d6s={actor:0,actress:1,cast:2,elenco:3}
D.dKX=new A.c5(D.d6s,4,A.K("c5<c>"))
D.emE=new A.E("N\xe3o foi poss\xedvel gerar a imagem para compartilhar agora.",null,null,null,null,null,null,null,null,null,null)
D.dQe=new A.ef(D.emE,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.dW9=new A.t(!0,B.c7,null,null,null,null,11.5,null,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dWP=new A.t(!0,B.c7,null,null,null,null,null,null,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.TC=new A.t(!0,B.eX,null,null,null,null,null,null,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dXX=new A.t(!0,B.f,null,null,null,null,13,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e_y=new A.t(!0,B.eX,null,null,null,null,null,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e06=new A.t(!0,B.f,null,"PlayfairDisplay",null,null,15,B.q,B.bx,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e0l=new A.t(!0,B.eX,null,null,null,null,15.5,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1q=new A.t(!0,B.f,null,"PlayfairDisplay",null,null,24,B.ao,B.bx,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3k=new A.t(!0,B.eX,null,null,null,null,null,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e43=new A.t(!0,B.c7,null,null,null,null,12,null,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e48=new A.t(!0,B.f,null,"PlayfairDisplay",null,null,28,B.ao,B.bx,null,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5c=new A.t(!0,B.eX,null,null,null,null,16,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e86=new A.E("Pr\xe9via do compartilhamento",null,E.cI,null,null,null,null,null,null,null,null)
D.dXC=new A.t(!0,B.c7,null,null,null,null,null,null,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eaG=new A.E("Cuidado de estudante: filme e s\xe9rie dramatizam o Direito. Use a obra para entender o problema, a prova e o conflito, e confira a regra de verdade na lei e no material do aplicativo.",null,D.dXC,null,null,null,null,null,null,null,null)
D.dZ_=new A.t(!0,B.c7,null,null,null,null,12,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ebv=new A.E("A disponibilidade pode mudar conforme o cat\xe1logo de cada servi\xe7o.",null,D.dZ_,null,null,null,null,null,null,null,null)
D.ef5=new A.E("\xc9 esta imagem que vai para a pessoa.",null,H.TX,null,null,null,null,null,null,null,null)
D.egO=new A.E("Filmes, em segundos",null,Q.TV,B.I,null,null,B.y,null,2,null,null)
D.e3Y=new A.t(!0,B.ey,null,"PlayfairDisplay",null,null,12.5,null,B.bx,null,null,null,null,null,null,null,null,null,null,null,null,null,W.P8,null,null,null)
D.elg=new A.E("Hist\xf3rias que ensinam Direito.",null,D.e3Y,null,null,null,B.y,null,1,null,null)
D.dWx=new A.t(!0,B.c7,null,null,null,null,null,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.emv=new A.E("Depois de assistir, abra cada tema no aplicativo e ligue a cena que voc\xea viu com a regra que voc\xea estudou. \xc9 assim que o filme vira revis\xe3o.",null,D.dWx,null,null,null,null,null,null,null,null)
D.f4s=new A.z("filmes-porque-compartilhar",y.O)
D.f5O=new A.z("filmes-porque-ver-tudo",y.O)
D.f6i=new A.z("filmes-painel-imagem-real",y.O)
D.f6H=new A.z("filmes-trailer",y.O)
D.f7K=new A.z("filmes-painel-padrao-inicio",y.O)
D.f7L=new A.z("previa-compartilhar-confirmar",y.O)
D.f9n=new A.z("filmes-busca",y.O)
D.faa=new A.z("filmes-porque-folha",y.O)
D.fb4=new A.z("previa-compartilhar-filme",y.O)
D.fc5=new A.z("filmes-porque-fechar",y.O)
D.fck=new A.z("filmes-busca-padrao-inicio",y.O)
D.fe1=new A.z("filmes-compartilhar",y.O)})()};
(a=>{a["gqBWXL4pnzgv07UP0A3jw/yr/dU="]=a.current})($__dart_deferred_initializers__);