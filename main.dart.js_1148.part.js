((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,I,A0,A1,A2,A3,C={
nt(d){var x=d==null?null:B.b.q(J.a1(d))
return x==null?"":x},
dLm(d,e){var x,w=C.nt(d)
if(w.length===0)return""
x=B.b.nx(w,"image.tmdb.org/")
if(x>0)w="https://"+B.b.aA(w,x)
if(B.b.O(w,"//"))return"https:"+w
if(B.b.O(w,"/"))return"https://image.tmdb.org/t/p/"+(e?"w780":"w342")+w
return w},
aYL(d){var x,w,v,u,t,s,r
if(!y.j.b(d))return B.t
x=A.a([],y.s)
for(w=J.aj(d),v=y.f;w.t();){u=w.gC(w)
if(v.b(u)){t=J.P(u)
s=t.h(u,"nome")
if(s==null)s=t.h(u,"name")
if(s==null)s=t.h(u,"title")
t=s==null?t.h(u,"titulo"):s
t=t==null?null:B.b.q(J.a1(t))
r=t==null?"":t}else{t=u==null?null:B.b.q(J.a1(u))
r=t==null?"":t}if(r.length!==0&&!B.c.k(x,r))x.push(r)}return x},
ea9(d){var x
if(y.j.b(d)){x=J.bB(d,new C.dB_(),y.N).bE(0,new C.dB0())
x=A.G(x,x.$ti.i("J.E"))}else x=A.a([],y.s)
return x},
aZ6(d){var x=C.nt(d),w=A.jA(B.b.O(x,"//")?"https:"+x:x)
if(w==null||!w.ga7z())return""
if(w.gee()!=="https"&&w.gee()!=="http")return""
return w.n(0)},
ePb(d,e){var x=d.toLowerCase(),w=A.hH(1,B.b.q(e),B.aU,!0)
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
eIt(d){var x=A.a([],y.y),w=new C.dCp(new C.dCn(A.au(y.N),x)),v=J.P(d)
w.$1(v.h(d,"providers"))
w.$1(v.h(d,"providers_json"))
w.$1(v.h(d,"onde_assistir"))
w.$1(v.h(d,"onde_assistir_json"))
w.$1(v.h(d,"streaming"))
w.$1(v.h(d,"servicos"))
B.c.b9(x,new C.dCo())
return x},
eGZ(d){var x,w,v,u,t,s
for(x=["onde_assistir_url","providers_link","watch_url","link_assistir","justwatch_url"],w=x.length,v=J.P(d),u=0;u<w;++u){t=C.aZ6(v.h(d,x[u]))
if(t.length!==0)return t}s=v.h(d,"providers")
if(y.f.b(s))for(x=["link","url","justwatch_url"],w=x.length,v=J.P(s),u=0;u<w;++u){t=C.aZ6(v.h(s,x[u]))
if(t.length!==0)return t}return""},
e4m(d){var x
switch(d.a){case 0:x="Sem marca"
break
case 1:x="Quero ver"
break
case 2:x="Assistindo"
break
case 3:x="J\xe1 vi"
break
default:x=null}return x},
ew8(d){var x
switch(d.a){case 0:x=B.cW
break
case 1:x=B.cW
break
case 2:x=B.dx
break
case 3:x=B.cX
break
default:x=null}return x},
e9s(d){var x,w,v,u,t,s,r,q,p,o,n,m="elenco_json",l=null,k=J.P(d),j=y.j,i=j.b(k.h(d,m))&&J.cf(j.a(k.h(d,m)))?k.h(d,m):k.h(d,"elenco")
if(!j.b(i))return D.h6
x=A.a([],y.V)
w=A.au(y.N)
for(k=J.aj(i),j=y.s,v=y.f;k.t();){u=k.gC(k)
t=A.ee()
if(v.b(u)){s=J.P(u)
r=s.h(u,"tipo")
if(r==null)r=s.h(u,"type")
r=r==null?l:B.b.q(J.a1(r))
if(r==null)r=""
q=r.toLowerCase()
if(q==="crew"||q==="equipe")continue
r=s.h(u,"personagem")
if(r==null)r=s.h(u,"character")
if(r==null)r=s.h(u,"papel")
if(r==null)r=s.h(u,"role")
p=r==null?l:B.b.q(J.a1(r))
if(p==null)p=""
if(D.dKl.k(0,p.toLowerCase()))p=""
r=s.h(u,"nome")
if(r==null)r=s.h(u,"name")
if(r==null)r=s.h(u,"full_name")
r=r==null?l:B.b.q(J.a1(r))
if(r==null)r=""
o=s.h(u,"foto_url")
if(o==null)o=s.h(u,"headshot_url")
if(o==null)o=s.h(u,"profile_path")
s=C.dLm(o==null?s.h(u,"foto"):o,!1)
s=A.h2(s,"/t/p/w500/","/t/p/w185/",0)
if(t.b!==t)A.aF(A.OQ(t.a))
s=t.b=new C.CU(r,p,s)}else{s=u==null?l:B.b.q(J.a1(u))
n=A.a((s==null?"":s).split("\xb7"),j)
s=B.b.q(B.c.gN(n))
r=n.length>1?B.b.q(B.c.a3(B.c.fg(n,1),"\xb7")):""
if(t.b!==t)A.aF(A.OQ(t.a))
s=t.b=new C.CU(s,r,"")}s=s.a
if(s.length!==0)s=!w.E(0,s.toLowerCase())
else s=!0
if(s)continue
s=t.b
if(s===t)A.aF(A.xP(t.a))
x.push(s)}return x},
esV(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4,a5,a6,a7,a8){return new C.fI(p,a6,a7,t,a3,d,v,e,a8,u,s,a0,q,k,o,g,l,m,x,f,a4,a1,a2,w,j,h,i,a5,n,r)},
esX(d){return C.esW(d)},
esW(b6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8="detalhes_api_json",a9=null,b0="duracao_min",b1="temporadas",b2="episodios",b3=J.P(b6),b4=y.f,b5=b4.b(b3.h(b6,a8))?A.bR(b4.a(b3.h(b6,a8)),y.N,y.z):B.bI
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
if(r==null)r=A.b8(C.nt(b3.h(b6,b0)),a9)
if(r==null)r=0
q=C.dLm(b3.h(b6,"poster_url"),!1)
p=C.dLm(b3.h(b6,"backdrop_url"),!0)
o=C.nt(b3.h(b6,"trailer_youtube_id"))
n=C.ea9(b3.h(b6,"generos"))
m=C.ea9(b3.h(b6,"categorias_juridicas"))
l=b3.h(b6,"porque_assistir")
l=C.nt(l==null?b3.h(b6,"por_que_assistir"):l)
k=b3.h(b6,"beneficios_estudante")
k=C.aYL(k==null?b3.h(b6,"beneficios"):k)
j=b3.h(b6,"temas_estudo")
j=C.aYL(j==null?b3.h(b6,"temas"):j)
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
a0=C.aYL(b5.h(0,"redes"))
a1=C.aYL(b5.h(0,"semelhantes"))
a2=C.aYL(b5.h(0,"premios"))
a3=C.e9s(b6)
a4=A.a2(a3).i("ab<1,c>")
a3=A.G(new A.ab(a3,new C.brI(),a4),a4.i("at.E"))
a4=C.e9s(b6)
a5=C.eIt(b6)
a6=C.eGZ(b6)
a7=b3.h(b6,"providers_atualizado_em")
if(a7==null)a7=b3.h(b6,"onde_assistir_atualizado_em")
if(a7==null)a7=b3.h(b6,"watchmode_atualizado_em")
return C.esV(t,p,k,m,h,d,i,r,a3,a4,f,n,b4,s,e,a6,v,l,q,a2,a5,C.nt(a7==null?b3.h(b6,"providers_updated_at"):a7),a0,a1,u,j,g,x,w,o)},
erQ(d){var x,w,v,u=null,t=B.c.eD(D.a9p,new C.blX(d),new C.blY()),s=A.c7(d.h(0,"p"))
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
edu(d2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7=null,c8="[^a-z0-9]+",c9=y.N,d0=y.d,d1=A.H(c9,d0)
for(x=0;x<18;++x){w=D.PB[x]
v=A.S(c8,!0,!1,!1,!1)
d1.m(0,A.a6(w.c.toLowerCase(),v,""),w)}u=A.au(c9)
t=A.a([],y.Z)
c9=A.G(d2,d0)
B.c.v(c9,D.PB)
d0=c9.length
x=0
for(;x<c9.length;c9.length===d0||(0,A.I)(c9),++x){w=c9[x]
v=w.c
if(B.b.q(v).length===0)continue
s=A.S(c8,!0,!1,!1,!1)
r=A.a6(v.toLowerCase(),s,"")
if(!u.E(0,r))continue
q=d1.h(0,r)
p=D.d_x.h(0,v)
s=w.r
if(s.length!==0)o=s
else o=q==null?c7:q.r
n=w.w
if(n.length!==0)m=n
else m=q==null?c7:q.w
l=D.d_w.h(0,v)
if(l==null){l=w.e
if(!(l.length!==0))l=q==null?c7:q.e}k=w.x
if(k.length!==0)j=k
else j=q==null?c7:q.x
i=D.d_v.h(0,v)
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
ef8(d){var x,w,v=d.cx
if(v.length===0)x="Procure nos servi\xe7os legais no Brasil."
else{v=new A.ab(v,new C.dO0(),A.a2(v).i("ab<1,c>")).dd(0)
x="Assista em: "+A.kB(v,6,A.N(v).c).a3(0,", ")+"."}v=d.f
v=v.length===0?"":" ("+v+")"
v=A.a(["\ud83c\udfac "+d.c+v],y.s)
w=B.b.q(d.y)
if(w.length!==0)v.push(w)
v.push(x)
v.push("Veja no Estudos Jur\xeddicos, uso profissional. Android, Apple e Web:")
v.push("https://direitoprime.com.br/ir/filme/"+A.hH(2,d.a,B.aU,!1))
return B.c.a3(v,"\n\n")},
aq7(d){return C.eG9(d)},
eG9(d){var x=0,w=A.l(y.n),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$aq7=A.h(function(e,a0){if(e===1){t.push(a0)
x=u}for(;;)switch(x){case 0:u=4
k=d.r
j=G.dEw(k)
s=j==null?G.dEw(d.w):j
x=s!=null?7:8
break
case 7:x=9
return A.b($.p9().eX(0,s),$async$aq7)
case 9:r=a0
x=10
return A.b(A.zn(J.ny(J.arx(r)),!0,null,null),$async$aq7)
case 10:q=a0
x=11
return A.b(q.jc(),$async$aq7)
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
m=new A.oH(o,1,null,B.ci).aj(B.bxk)
l=A.ee()
l.sf1(new A.n4(new C.dAr(m,l,n),null,new C.dAs(m,l,n),!0))
J.ekZ(m,l.bj())
i=n.a.lq(0,B.fa,new C.dAt())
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
return A.k($async$aq7,w)},
a3e(d,e,f,g,h,i,j,k,l,m){var x=null,w=A.o1("\u2026",B.cn,x,i,x,A.bA(x,x,x,x,x,x,x,x,x,A.ae(x,x,g,x,x,x,x,x,x,x,x,k,x,x,j,x,f,!0,x,x,x,x,x,x,x,x),e),B.ag,B.bF,x,B.hJ,B.bP)
w.V4(h)
w.aM(d,new A.v(l,m))},
Mz(a6){var x=0,w=A.l(y.L),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$Mz=A.h(function(a7,a8){if(a7===1){t.push(a8)
x=u}for(;;)switch(x){case 0:$.aH()
m=new A.Dd(new A.B5())
s=A.atn(m,D.Hn)
l=A.b3()
l.r=B.L.gB(0)
s.dk(D.Hn,l)
x=3
return A.b(C.aq7(a6),$async$Mz)
case 3:k=a8
l=k!=null
if(l){j=k.c
i=k.d
h=A.b3()
h.z=B.jd
s.qS(k,new A.ag(0,0,j,i),D.Hn,h)}j=A.b3()
j.sh2(A.bik(B.N,D.d99,A.a([B.C.j(0.42),B.C.j(0.94)],y.W),null,B.Q,null))
s.dk(D.Hn,j)
C.a3e(s,"TEM\xc1TICA JUR\xcdDICA",1.25,B.kg,900,1,B.p,34,72,64)
if(l){g=A.d2(D.arw,An.RX)
J.bJ(s.c.save())
s.c.clipRRect(A.x5(g),$.x8(),!0)
l=k.c
j=k.d
i=A.b3()
i.z=B.jd
s.qS(k,new A.ag(0,0,l,j),D.arw,i)
s.c.restore()
i=A.b3()
i.r=B.f.j(0.35).gB(0)
i.b=B.b8
i.c=3
s.b7(g,i)}C.a3e(s,a6.c,1.08,B.f,936,2,B.p,72,72,850)
if(B.c.k(a6.ay,"Document\xe1rio"))l="Document\xe1rio"
else l=a6.b==="tv"?"S\xe9rie":"Filme"
l=A.a([l],y.s)
j=a6.f
if(j.length!==0)l.push(j)
if(a6.gfo().length!==0)l.push(a6.gfo())
j=a6.as
if(j>0)l.push("Nota "+B.l.aS(j,1))
C.a3e(s,B.c.a3(l,"  \xb7  "),1.25,B.j6,936,1,B.p,34,72,1015)
l=a6.cx
if(l.length===0)f="Procure nos servi\xe7os legais no Brasil"
else{l=new A.ab(l,new C.dIq(),A.a2(l).i("ab<1,c>")).dd(0)
f="Assista em "+A.kB(l,6,A.N(l).c).a3(0,", ")}e=A.d2(D.dFd,D.dsj)
l=A.b3()
l.r=B.o.gB(0)
s.b7(e,l)
C.a3e(s,f,1.25,B.f,850,1,B.p,36,118,1122)
u=5
x=8
return A.b($.p9().eX(0,"assets/images/logo-estudos-juridicos.webp"),$async$Mz)
case 8:r=a8
x=9
return A.b(A.zn(J.ny(J.arx(r)),!0,null,null),$async$Mz)
case 9:q=a8
x=10
return A.b(q.jc(),$async$Mz)
case 10:p=a8.b
J.bJ(s.c.save())
l=A.d2(D.arv,D.dsi)
s.c.clipRRect(A.x5(l),$.x8(),!0)
l=p.c
j=p.d
i=A.b3()
i.z=B.jd
s.qS(p,new A.ag(0,0,l,j),D.arv,i)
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
case 7:C.a3e(s,"Estudos Jur\xeddicos",1.25,B.f,500,1,B.p,36,176,1228)
C.a3e(s,"USO PROFISSIONAL  \xb7  direitoprime.com.br",1.25,B.c6,560,1,B.p,24,176,1272)
for(a0=760,a1=0;a1<3;++a1){a2=D.c5y[a1]
a3=a2==="Android"?128:92
if(a0+a3>1008)a0=760
l=A.d2(new A.ag(a0,1240,a0+a3,1288),B.w3)
$.aH()
j=new A.de(B.b3,B.aX,B.b9,B.ba,B.b7)
j.r=B.f.j(0.14).gB(0)
s.b7(l,j)
C.a3e(s,a2,1.25,B.f,a3-20,1,B.p,24,a0+14,1250)
a0+=a3+12}x=12
return A.b(m.E3().aqt(1080,1350),$async$Mz)
case 12:x=11
return A.b(a8.ri(B.EJ),$async$Mz)
case 11:a4=a8
if(a4==null)throw A.y(A.aS("imagem de compartilhar vazia"))
v=J.ny(B.eo.gd4(a4))
x=1
break
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Mz,w)},
dUh(){var x,w
try{x=$.b_().b
x===$&&A.f()
return x}catch(w){return null}},
eeW(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=new C.dNb(),j=A.a2(d),i=j.i("R<1>"),h=i.i("J.E"),g=A.G(new A.R(d,new C.dN0(),i),h)
B.c.b9(g,new C.dN1())
x=y.S
j=A.c3(d,0,A.cw(20,"count",x),j.c).bp(0)
x=A.c3(g,0,A.cw(20,"count",x),A.a2(g).c).bp(0)
w=A.kB(new A.R(d,new C.dN2(k),i),20,h)
w=A.G(w,A.N(w).i("J.E"))
v=A.kB(new A.R(d,new C.dN3(k),i),20,h)
v=A.G(v,A.N(v).i("J.E"))
u=A.kB(new A.R(d,new C.dN4(k),i),20,h)
u=A.G(u,A.N(u).i("J.E"))
t=A.kB(new A.R(d,new C.dN5(k),i),20,h)
t=A.G(t,A.N(t).i("J.E"))
s=A.kB(new A.R(d,new C.dN6(),i),20,h)
s=A.G(s,A.N(s).i("J.E"))
r=A.kB(new A.R(d,new C.dN7(),i),20,h)
r=A.G(r,A.N(r).i("J.E"))
q=A.a([new A.Y("Em alta",j),new A.Y("Maiores notas",x),new A.Y("Criminal",w),new A.Y("Tribunal e J\xfari",v),new A.Y("Advocacia",u),new A.Y("Direitos Humanos",t),new A.Y("S\xe9ries jur\xeddicas",s),new A.Y("Document\xe1rios",r)],y.X)
p=new A.ab(q,new C.dN8(),y.E).dd(0)
j=A.au(y.N)
for(x=d.length,o=0;o<d.length;d.length===x||(0,A.I)(d),++o)j.v(0,d[o].ay)
n=A.G(j,j.$ti.c)
B.c.eg(n)
for(j=n.length,o=0;o<n.length;n.length===j||(0,A.I)(n),++o){m=n[o]
if(p.k(0,m.toLowerCase()))continue
x=A.kB(new A.R(d,new C.dN9(m),i),20,h)
l=A.G(x,A.N(x).i("J.E"))
if(l.length>=2)q.push(new A.Y(m,l))}j=y._
j=A.G(new A.R(q,new C.dNa(),j),j.i("J.E"))
return j},
exc(d,e){return new C.Kq(e,d,null)},
dBU(d,e){var x=d.r
if(x.length!==0)return A.dE(A.p(e),new A.aN(B.U,null,B.bZ,B.v,A.a([C.dV_(d,e),G.bjK(B.x,new C.dBV(),B.aV,new C.dBW(),!1,G.dWP(x,342),new A.z("filmes-poster-"+d.a,y.O),"Capa de "+d.c)],y.p),null),B.a1,null)
return C.dV_(d,e)},
dV_(d,e){var x,w,v,u=null,t=y.W,s=d.c,r=[A.a([B.hk,D.aRu],t),A.a([B.ql,D.aRs],t),A.a([D.aVP,D.aRq],t),A.a([B.L_,D.aSF],t)][B.m.a4(Math.abs(B.b.gG(s)),4)]
t=A.p(e)
x=A.ah(F.ew,1)
w=y.p
s=A.a([D.bu7,B.bE,new A.bO(1,B.al,A.d(s,u,3,B.w,u,u,D.e_x,u,u,u),u)],w)
v=d.f
if(v.length!==0)B.c.v(s,A.a([B.ah,A.d(v,u,1,u,u,u,L.o_,u,u,u)],w))
return A.r(u,A.x(s,B.n,u,B.d,B.e,0,B.i),B.v,u,u,new A.u(u,u,x,t,u,new A.aY(B.aN,B.b2,B.Q,r,u,u),B.k),u,u,u,u,B.ho,u,u,u)},
dB_:function dB_(){},
dB0:function dB0(){},
uJ:function uJ(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dCn:function dCn(d,e){this.a=d
this.b=e},
dCp:function dCp(d){this.a=d},
dCo:function dCo(){},
yq:function yq(d,e){this.a=d
this.b=e},
CU:function CU(d,e,f){this.a=d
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
brI:function brI(){},
brJ:function brJ(){},
brK:function brK(){},
oE:function oE(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
blX:function blX(d){this.a=d},
blY:function blY(){},
dO0:function dO0(){},
dAr:function dAr(d,e,f){this.a=d
this.b=e
this.c=f},
dAs:function dAs(d,e,f){this.a=d
this.b=e
this.c=f},
dAt:function dAt(){},
dIq:function dIq(){},
dNb:function dNb(){},
dN0:function dN0(){},
dN1:function dN1(){},
dN2:function dN2(d){this.a=d},
dN3:function dN3(d){this.a=d},
dN4:function dN4(d){this.a=d},
dN5:function dN5(d){this.a=d},
dN6:function dN6(){},
dN7:function dN7(){},
dN8:function dN8(){},
dN9:function dN9(d){this.a=d},
dNa:function dNa(){},
Kq:function Kq(d,e,f){this.c=d
this.d=e
this.a=f},
aUo:function aUo(d,e,f,g,h){var _=this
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
d_T:function d_T(d){this.a=d},
d_K:function d_K(d){this.a=d},
d_L:function d_L(){},
d_r:function d_r(){},
d_s:function d_s(){},
d_t:function d_t(){},
d_A:function d_A(){},
d_B:function d_B(){},
d_C:function d_C(d,e){this.a=d
this.b=e},
d_G:function d_G(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d_D:function d_D(d){this.a=d},
d_E:function d_E(){},
d_F:function d_F(){},
d_M:function d_M(){},
d_H:function d_H(d,e,f){this.a=d
this.b=e
this.c=f},
d_v:function d_v(d,e){this.a=d
this.b=e},
d_I:function d_I(d,e,f){this.a=d
this.b=e
this.c=f},
d_q:function d_q(d,e){this.a=d
this.b=e},
d_p:function d_p(d,e){this.a=d
this.b=e},
d_n:function d_n(d,e){this.a=d
this.b=e},
d_o:function d_o(d,e){this.a=d
this.b=e},
d_R:function d_R(d,e){this.a=d
this.b=e},
d_Q:function d_Q(d,e){this.a=d
this.b=e},
d_S:function d_S(d,e){this.a=d
this.b=e},
d_P:function d_P(d,e){this.a=d
this.b=e},
d_O:function d_O(){},
d_N:function d_N(d,e){this.a=d
this.b=e},
d_J:function d_J(){},
d_y:function d_y(d){this.a=d},
d_x:function d_x(d,e){this.a=d
this.b=e},
d_m:function d_m(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
d_l:function d_l(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
d_h:function d_h(d){this.a=d},
d_i:function d_i(d){this.a=d},
d_j:function d_j(d,e){this.a=d
this.b=e},
d_g:function d_g(d,e){this.a=d
this.b=e},
d_k:function d_k(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d_f:function d_f(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d_e:function d_e(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
d_d:function d_d(){},
d_u:function d_u(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d_w:function d_w(d){this.a=d},
d_z:function d_z(d,e){this.a=d
this.b=e},
afE:function afE(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
dBW:function dBW(){},
dBV:function dBV(){},
Sa:function Sa(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aJl:function aJl(){var _=this
_.e=_.d=$
_.c=_.a=null},
c1j:function c1j(d,e){this.a=d
this.b=e},
c1t:function c1t(d){this.a=d},
c1v:function c1v(d){this.a=d},
c1u:function c1u(d,e){this.a=d
this.b=e},
c1z:function c1z(d){this.a=d},
c1s:function c1s(d){this.a=d},
c1A:function c1A(d,e){this.a=d
this.b=e},
c1B:function c1B(d){this.a=d},
c1C:function c1C(d){this.a=d},
c1D:function c1D(d){this.a=d},
c1E:function c1E(d,e){this.a=d
this.b=e},
c1F:function c1F(d,e){this.a=d
this.b=e},
c1w:function c1w(d,e){this.a=d
this.b=e},
c1G:function c1G(){},
c1y:function c1y(){},
c1x:function c1x(d){this.a=d},
c1r:function c1r(){},
c1i:function c1i(d,e){this.a=d
this.b=e},
c1h:function c1h(d,e,f){this.a=d
this.b=e
this.c=f},
c1e:function c1e(d){this.a=d},
c1f:function c1f(){},
c1g:function c1g(d,e){this.a=d
this.b=e},
c1l:function c1l(d,e){this.a=d
this.b=e},
c1o:function c1o(){},
c1p:function c1p(d,e){this.a=d
this.b=e},
c1q:function c1q(d,e,f){this.a=d
this.b=e
this.c=f},
c1k:function c1k(){},
c1m:function c1m(d,e){this.a=d
this.b=e},
c1n:function c1n(d,e){this.a=d
this.b=e},
a1R:function a1R(d,e,f){this.c=d
this.d=e
this.a=f},
cvW:function cvW(){},
cvX:function cvX(d){this.a=d},
cvY:function cvY(d){this.a=d},
eec(d){var x=null,w=G.dEw(d)
if(w!=null)return new A.Bk(new A.CT(w,x,x),780,x,!1)
return new A.Bk(new A.oH(d,1,x,B.ci),780,x,!1)}},D,G,A4,L,K,O,H,A5,A6,P,A7,A8,A9,Q,Aa,Ab,R,Ac,S,T,U,Ad,Ae,V,Af,E,M,Ag,N,Ah,Ai,W,Aj,Ak,Al,Am,An,X,Ao,Y,Z,Ap,Aq,Ar,As,At,A_,Au,F
J=c[1]
A=c[0]
B=c[2]
I=c[661]
A0=c[691]
A1=c[678]
A2=c[679]
A3=c[676]
C=a.updateHolder(c[25],C)
D=c[674]
G=c[96]
A4=c[460]
L=c[356]
K=c[367]
O=c[680]
H=c[683]
A5=c[685]
A6=c[365]
P=c[358]
A7=c[353]
A8=c[441]
A9=c[677]
Q=c[690]
Aa=c[687]
Ab=c[361]
R=c[505]
Ac=c[571]
S=c[417]
T=c[245]
U=c[386]
Ad=c[258]
Ae=c[230]
V=c[507]
Af=c[506]
E=c[373]
M=c[368]
Ag=c[389]
N=c[416]
Ah=c[366]
Ai=c[682]
W=c[461]
Aj=c[524]
Ak=c[688]
Al=c[684]
Am=c[635]
An=c[692]
X=c[360]
Ao=c[689]
Y=c[283]
Z=c[681]
Ap=c[309]
Aq=c[178]
Ar=c[686]
As=c[567]
At=c[222]
A_=c[332]
Au=c[483]
F=c[675]
C.uJ.prototype={
gaao(){switch(this.b){case"gratis":var x="Gr\xe1tis"
break
case"anuncios":x="Gr\xe1tis com an\xfancios"
break
case"aluguel":x="Alugar"
break
case"compra":x="Comprar"
break
default:x="Inclu\xeddo na assinatura"
break}return x},
c3Y(d,e){var x,w=this.d
if(w.length!==0)return w
x=C.ePb(this.a,d)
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
C.yq.prototype={
R(){return"StatusFilme."+this.b}}
C.CU.prototype={
aE(){var x,w=A.H(y.N,y.z)
w.m(0,"nome",this.a)
x=this.b
if(x.length!==0)w.m(0,"personagem",x)
x=this.c
if(x.length!==0)w.m(0,"foto_url",x)
return w}}
C.fI.prototype={
gfo(){var x,w=this.at
if(w<=0)return""
x=B.m.ah(w,60)
w=""+B.m.a4(w,60)
return x>0?""+x+"h "+w+"min":w+"min"},
aE(){var x,w=this,v=w.CW,u=A.a2(v).i("ab<1,V<c,@>>")
v=A.G(new A.ab(v,new C.brJ(),u),u.i("at.E"))
u=w.cx
x=A.a2(u).i("ab<1,V<c,@>>")
u=A.G(new A.ab(u,new C.brK(),x),x.i("at.E"))
x=y.N
return A.a5(["id",w.a,"tipo",w.b,"titulo",w.c,"titulo_original",w.d,"sinopse",w.e,"ano",w.f,"nota",w.as,"duracao_min",w.at,"poster_url",w.r,"backdrop_url",w.w,"trailer_youtube_id",w.x,"generos",w.ax,"categorias_juridicas",w.ay,"porque_assistir",w.y,"elenco",w.ch,"elenco_json",v,"providers",u,"onde_assistir_url",w.z,"providers_atualizado_em",w.Q,"beneficios_estudante",w.cy,"temas_estudo",w.db,"diretor",w.fx,"classificacao_indicativa",w.fy,"temporadas",w.id,"episodios",w.k1,"detalhes_api_json",A.a5(["nota_critica",w.k2,"data_lancamento",w.go,"redes",w.dx,"semelhantes",w.dy,"premios",w.fr],x,y.K)],x,y.z)},
gaq(){return this.c}}
C.oE.prototype={
Tr(d,e,f,g,h){var x=this,w=g==null?x.a:g,v=f==null?x.b:f,u=h==null?x.c:h,t=d==null?x.d:d
return new C.oE(w,v,u,t,e==null?x.e:e)},
bXS(d){var x=null
return this.Tr(x,d,x,x,x)},
bY_(d){var x=null
return this.Tr(x,x,d,x,x)},
bXe(d){var x=null
return this.Tr(d,x,x,x,x)},
bY5(d){var x=null
return this.Tr(x,x,x,x,d)},
bYA(d,e){return this.Tr(null,null,d,e,null)},
aE(){var x=this
return A.a5(["s",x.a.b,"p",x.b,"t",x.c,"e",x.d,"n",x.e],y.N,y.z)}}
C.Kq.prototype={
K(){var x=y.N,w=new A.yr()
$.zC()
w.jY(0)
return new C.aUo(D.PB,A.H(x,y.G),A.au(x),A.au(x),w)}}
C.aUo.prototype={
gacs(){var x=this.w
if(x===$){x=this.a.d
x=this.w=x==null?"descobrir":x}return x},
a2(){this.a7()
this.Ps()
$.aJ.p1$.push(new C.d_T(this))},
Iy(){return this.bHl()},
bHl(){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Iy=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:g={}
f=A.a([],y.s)
for(t=u.d,s=t.length,r=u.Q,q=0;q<t.length;t.length===s||(0,A.I)(t),++q){p=G.efk(t[q].r)
if(p.length===0||!r.E(0,p))continue
f.push(p)
if(f.length>=24)break}o=g.a=0
t=y.b,s=y.N,r=y.m,n=y.T
case 3:if(!(o<f.length)){x=5
break}if(u.c==null){x=1
break}m=new A.li(f,o,null,r)
m.uM(f,o,null,s)
l=m.jy(0,6)
m=A.a([],n)
for(k=l.$ti,j=new A.bk(l,l.gD(0),k.i("bk<at.E>")),k=k.i("at.E");j.t();){i=j.d
i=G.dWP(i==null?k.a(i):i,342)
h=u.c
h.toString
m.push(A.a3I(i,h,null).b3(new C.d_K(g),t).bU(new C.d_L()))}x=6
return A.b(A.ey(m,!1,t),$async$Iy)
case 6:case 4:o+=6
x=3
break
case 5:case 1:return A.j(v,w)}})
return A.k($async$Iy,w)},
Ps(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g
var $async$Ps=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.bj(),$async$Ps)
case 7:r=e
k=r.f5("tematica_favoritos_local_v1")
if(k==null)k=A.a([],y.s)
s.f=A.h6(k,A.a2(k).c)
q=A.bg(J.w(r.a,"filmes_juridicos_marcas_v1"))
if(q!=null&&q.length!==0){p=y.P.a(B.R.bu(0,q,null))
s.e=J.mj(p,new C.d_r(),y.N,y.G)}o=A.bg(J.w(r.a,"tematica_obras_cache_v3"))
if(o!=null&&o.length!==0){k=J.dv(y.j.a(B.R.bu(0,o,null)),y.P)
k=new A.ab(k,C.ecF(),A.N(k).i("ab<b0.E,fI>")).bE(0,new C.d_s())
j=A.G(k,k.$ti.i("J.E"))
n=j
if(J.aq(n)!==0)s.d=C.edu(n)}u=2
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
case 6:if(s.c!=null)s.l(new C.d_t())
if(s.c!=null)s.Iy()
s.auz()
h=C.dUh()
if(h==null){x=1
break}x=8
return A.b(A.ey(A.a([s.GK(h),s.By(h)],y.M),!1,y.H),$async$Ps)
case 8:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Ps,w)},
GK(d){return this.bhm(d)},
bhm(d){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m,l,k,j
var $async$GK=A.h(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.b(d.a0("tematica_juridica_obras").az(0,"*").bA(500).aF(0,B.bf),$async$GK)
case 6:s=f
n=J.dv(s,y.P)
n=new A.ab(n,C.ecF(),A.N(n).i("ab<b0.E,fI>")).bE(0,new C.d_A())
m=A.G(n,n.$ti.i("J.E"))
r=m
x=J.aq(r)!==0?7:8
break
case 7:x=9
return A.b(A.bj(),$async$GK)
case 9:q=f
n=r
l=A.a2(n).i("ab<1,V<c,@>>")
n=A.G(new A.ab(n,new C.d_B(),l),l.i("at.E"))
x=10
return A.b(q.aP("String","tematica_obras_cache_v3",B.R.bh(n,null)),$async$GK)
case 10:if(t.c!=null){t.l(new C.d_C(t,r))
t.Iy()
t.auz()}case 8:v=1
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
return A.k($async$GK,w)},
By(d){return this.bhn(d)},
bhn(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$By=A.h(function(e,a0){if(e===1){t.push(a0)
x=u}for(;;)switch(x){case 0:u=4
k={}
j=d.gaL().e.a
j=j==null?null:j.r
r=j==null?null:j.a
if(r==null){x=1
break}x=7
return A.b(d.a0("tematica_favoritos").az(0,"obra_id").a9("user_id",r),$async$By)
case 7:q=a0
x=8
return A.b(d.a0("tematica_watchlist").az(0,"obra_id").a9("user_id",r),$async$By)
case 8:p=a0
k.a=B.da
u=10
f=k
x=13
return A.b(d.a0("tematica_progresso").az(0,"obra_id,status,progresso,temporada,episodio,minha_nota").a9("user_id",r),$async$By)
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
break}s.l(new C.d_G(k,s,q,p))
x=14
return A.b(s.yQ(),$async$By)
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
return A.k($async$By,w)},
Ib(d){var x=this.e.h(0,d.a)
return x==null?D.d0d:x},
yQ(){var x=0,w=A.l(y.H),v=this,u,t
var $async$yQ=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:x=2
return A.b(A.bj(),$async$yQ)
case 2:u=e
t=v.e
x=3
return A.b(u.aP("String","filmes_juridicos_marcas_v1",B.R.bh(t.r1(t,new C.d_M(),y.N,y.P),null)),$async$yQ)
case 3:t=v.f
t=A.G(t,A.N(t).c)
x=4
return A.b(u.aP("StringList","tematica_favoritos_local_v1",t),$async$yQ)
case 4:return A.j(null,w)}})
return A.k($async$yQ,w)},
BK(d,e){return this.blU(d,e)},
blU(d,e){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$BK=A.h(function(a0,a1){if(a0===1){t.push(a1)
x=u}for(;;)switch(x){case 0:s.l(new C.d_H(s,d,e))
x=3
return A.b(s.yQ(),$async$BK)
case 3:n=d.a
m=e.a
l=m.b
At.zt("filmes-juridicos",n+":"+l,0)
u=5
r=C.dUh()
k=r
if(k==null)j=null
else{k=k.gaL().e.a
k=k==null?null:k.r
j=k==null?null:k.a}q=j
if(r==null||q==null||B.b.O(n,"reserva-")){x=1
break}x=m===D.A7?8:10
break
case 8:m=y.N
x=11
return A.b(r.a0("tematica_watchlist").LV(A.a5(["user_id",q,"obra_id",n],m,m)),$async$BK)
case 11:x=9
break
case 10:x=12
return A.b(r.a0("tematica_watchlist").hj(0).a9("user_id",q).a9("obra_id",n),$async$BK)
case 12:case 9:m=r.a0("tematica_progresso")
k=B.l.U(e.b,0,1)
i=e.c
if(i<1)i=1
h=e.d
if(h<1)h=1
x=13
return A.b(m.LV(A.a5(["user_id",q,"obra_id",n,"status",l,"progresso",k,"temporada",i,"episodio",h,"minha_nota",B.m.U(e.e,0,5)],y.N,y.K)),$async$BK)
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
return A.k($async$BK,w)},
Hw(d){return this.bbn(d)},
bbn(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$Hw=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:s.l(new C.d_v(s,d))
x=3
return A.b(s.yQ(),$async$Hw)
case 3:u=5
r=C.dUh()
n=r
if(n==null)m=null
else{n=n.gaL().e.a
n=n==null?null:n.r
m=n==null?null:n.a}q=m
if(r==null||q==null||B.b.O(d.a,"reserva-")){x=1
break}n=d.a
x=s.f.k(0,n)?8:10
break
case 8:l=y.N
x=11
return A.b(r.a0("tematica_favoritos").LV(A.a5(["user_id",q,"obra_id",n],l,l)),$async$Hw)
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
gbpv(){var x,w,v,u,t=A.au(y.N)
for(x=this.d,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v)t.v(0,x[v].ay)
u=A.G(t,t.$ti.c)
B.c.eg(u)
return u},
aFE(d){var x=B.b.q(this.r),w=this.d,v=A.a2(w).i("R<1>")
x=A.G(new A.R(w,new C.d_I(this,d,x.toLowerCase()),v),v.i("J.E"))
return x},
auz(){var x,w,v,u=this,t=u.a.c,s=t==null?null:B.b.q(t)
if(s==null)s=""
if(u.x||s.length===0||u.c==null)return
for(t=u.d,x=t.length,w=0;w<x;++w){v=t[w]
if(v.a===s){u.x=!0
$.aJ.p1$.push(new C.d_q(u,v))
return}}},
Hv(d){return this.b8J(d)},
b8J(d){var x=0,w=A.l(y.H),v=this,u,t
var $async$Hv=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:t=v.c
t.toString
u=A.bi(new C.d_p(v,d),null,y.z)
x=2
return A.b(A.ad(t,!1).ai(u),$async$Hv)
case 2:return A.j(null,w)}})
return A.k($async$Hv,w)},
A(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=y.l,m=A.ac(d,B.T,n).w.a.a>=1024,l=m?32:16,k=p.aFE(p.gacs()),j=p.d,i=j.length===0?o:B.c.gN(j),h=m?0:A.ac(d,B.bt,n).w.r.b,g=m?225:250+h
n=m?g:g-32
j=y.p
n=A.a([new A.C(new A.O(0,n,0,0),p.bfz(m),o),p.bFp(d,i,m,h)],j)
x=A.dF(A.M(A.a([p.Nh("descobrir",A7.Ol,"Descobrir"),p.Nh("quero",B.cW,"Quero ver"),p.Nh("assistindo",B.dx,"Assistindo"),p.Nh("visto",B.cX,"J\xe1 vi"),p.Nh("favoritos",B.c4,"Favoritos")],j),B.j,o,B.d,B.e,0,o,o),o,B.G,o,o,o,o,!1,B.F)
w=A.a([],j)
for(v=0;v<4;++v){u=D.co0[v]
w.push(new A.C(X.iG,p.ayk(u.b,p.y===u.a,new C.d_R(p,u),!0),o))}for(t=p.gbpv(),s=t.length,v=0;v<t.length;t.length===s||(0,A.I)(t),++v){r=t[v]
w.push(new A.C(X.iG,p.ayk(r,p.z===r,new C.d_S(p,r),!0),o))}n=A.a([new A.aN(B.U,o,B.Z,B.h,n,o),new A.C(new A.O(l,16,l,0),A.x(A.a([x,B.J,A.dF(A.M(w,B.j,o,B.d,B.e,0,o,o),o,B.G,o,o,o,o,!1,B.F)],j),B.n,o,B.d,B.e,0,B.i),o)],j)
if(k.length===0){j=A.p(20)
n.push(new A.C(new A.O(l,24,l,0),A.r(o,D.aX6,B.h,o,o,new A.u(B.y,o,A.ah(F.ew,1),j,o,o,B.k),o,o,o,o,B.m9,o,o,1/0),o))}else if(p.gacs()==="descobrir"&&B.b.q(p.r).length===0&&p.y==="todos"&&p.z==null){j=A.a([],j)
for(x=C.eeW(k),w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){q=x[v]
j.push(p.ajr(q.a,q.b,l))}B.c.v(n,j)}else n.push(p.ajr(B.b.q(p.r).length!==0?"Resultados":"Sua lista",k,l))
return A.bx(o,B.L,A.bo(!0,o,n,o,o,W.y3,o,o,B.B,!1),o,o,o)},
ajr(d,e,f){var x=null
return new A.C(A3.a_r,A.x(A.a([new A.C(new A.O(f,0,f,0),A.d(d,x,x,x,x,x,M.fk,x,x,x),x),B.z,new A.aa(x,259,T.fO(!0,180,x,new C.d_N(this,e),J.aq(e),x,new A.O(f,0,0,0),B.eh,x,B.F,new C.d_O(),!1),x)],y.p),B.n,x,B.d,B.e,0,B.i),new A.z("filmes-secao-"+d,y.O))},
bFp(d,e,f,g){var x,w,v,u,t,s,r,q,p=null,o="PlayfairDisplay"
if(e==null)x=""
else{w=e.w
x=w.length!==0?w:e.r}w=f?225:250+g
v=y.p
u=A.a([],v)
if(x.length!==0)u.push(A.cW(0,new A.pY(G.bjK(D.Vz,new C.d_J(),B.aV,p,!0,C.eec(x),D.f5Y,p),D.Vz,!0,p),p,0,0,0))
u.push(D.drM)
u.push(D.drq)
t=f?32:16
s=f?32:16
r=this.awS(d)
q=A.d("Filmes",p,p,p,p,p,A.ae(p,p,B.f,p,p,p,p,p,o,p,p,f?32:28,p,p,B.p,p,1.02,!0,p,p,p,p,p,A9.a9V,p,p),p,p,p)
u.push(A.cW(0,new A.C(new A.O(t,12+g,s,20),A.x(A.a([r,B.bE,q,A.d("Jur\xeddicos",p,p,p,p,p,A.ae(p,p,D.aSQ,p,p,p,p,p,o,p,p,f?34:30,B.bA,p,B.p,p,1.02,!0,p,p,p,p,p,D.cQw,p,p),p,p,p),B.M,D.ekX],v),B.n,p,B.d,B.e,0,B.i),p),p,0,0,0))
return A.r(p,new A.aN(B.U,p,B.Z,B.v,u,p),B.a1,p,p,D.aIt,p,w,D.f7o,p,p,p,p,p)},
bfz(d){var x,w=null,v=A.ae(w,w,B.f.j(0.72),w,w,w,w,w,w,w,w,14,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),u=A.r(w,A1.v8,B.h,w,w,B.hI,w,40,w,B.Dq,w,w,w,40),t=new A.aa(w,60,A.cT(w,B.t,!1,w,!0,B.v,w,A.cX(),w,w,w,w,w,w,2,A.eb(w,new A.cb(4,A.p(999),new A.as(B.f.j(0.15),1,B.D,-1)),w,B.fr,w,w,w,w,!0,new A.cb(4,A.p(999),new A.as(B.f.j(0.15),1,B.D,-1)),w,w,w,w,w,A2.qm,!0,w,w,w,w,new A.cb(4,A.p(999),O.W6),w,w,w,w,w,w,w,w,v,"Buscar filme, s\xe9rie ou tema jur\xeddico",w,w,w,w,w,w,w,w,w,w,!0,!0,!1,w,u,w,w,w,w,w,w,w,w,w,w,w,w,w),B.G,!0,w,w,!0,w,!1,w,B.aI,w,w,w,D.f92,w,w,w,w,w,1,w,w,!1,"\u2022",w,new C.d_y(this),w,w,w,!1,w,w,!1,w,!0,w,B.ak,w,w,w,w,w,w,w,w,w,w,w,B.kX,!0,B.ag,w,B.aP,w,w,w,w),w)
v=d?B.cJ:B.f3
u=d?B.uz:B.ye
x=y.p
return A.r(w,new A.aN(B.U,w,B.Z,B.v,A.a([Z.aqt,new A.C(u,d?A.M(A.a([D.b6X,B.eM,new A.aa(520,w,t,w)],x),B.j,w,B.d,B.e,0,w,w):A.x(A.a([D.egr,B.X,t],x),B.j,w,B.d,B.e,0,B.i),w)],x),w),B.a1,w,w,new A.u(w,w,w,v,w,B.yN,B.k),w,w,D.fc1,w,w,w,w,w)},
b8f(d,e,f){var x,w={}
w.a=""
x=this.c
x.toString
A.ad(x,!1).ai(A.bi(new C.d_m(w,this,d,e,f),new A.fp("/filmes-juridicos/"+d,null),y.z))},
Nh(d,e,f){var x,w=null,v=this.gacs()===d,u=A.al(e,v?B.o:B.eU,w,w,w,28),t=v?B.f:B.c7
t=A.d(f,w,w,w,w,w,A.ae(w,w,t,w,w,w,w,w,w,w,w,12.5,w,w,B.p,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)
x=v?B.o:B.K
return A.cL(B.cj,new A.C(D.b1Q,A.x(A.a([u,Y.fi,t,B.ah,A.r(w,w,B.h,w,w,new A.u(x,w,w,A.p(999),w,w,B.k),w,3,w,w,w,w,w,34)],y.p),B.j,w,B.d,B.e,0,B.i),w),B.G,!1,new A.z("filmes-acao-"+d,y.O),w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new C.d_u(this,d,e,f),w,w,w,w,w,w,w,w,w,w,!1,B.aJ)},
awS(d){return new A.dL(new C.d_w(d),"Voltar",null)},
ayk(d,e,f,g){var x,w=null,v=e?B.o:B.y,u=A.p(999),t=A.ah(e?B.o:F.ew,1)
if(e)x=B.f
else x=B.c7
return A.cL(w,A.r(w,A.d(d,w,w,w,w,w,A.ae(w,w,x,w,w,w,w,w,w,w,w,13,w,w,B.p,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.h,w,w,new A.u(v,w,t,u,w,w,B.k),w,w,w,w,Aj.nt,w,w,w),B.G,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w,w,w,w,!1,B.aJ)},
bgR(d){return new C.afE(d,this.Ib(d),this.f.k(0,d.a),new C.d_z(this,d),null)}}
C.afE.prototype={
A(d){var x,w,v,u,t=this,s=null,r="Document\xe1rio",q=t.c,p=q.a,o=y.O,n=y.p,m=A.a([A.cW(0,C.dBU(q,16),s,0,0,0)],n),l=q.as
if(l>0){x=B.C.j(0.65)
w=A.p(999)
m.push(A.be(s,A.r(s,A.M(A.a([D.bpV,Ai.SX,A.d(B.l.aS(l,1),s,s,s,s,s,U.lM,s,s,s)],n),B.j,s,B.d,B.E,0,s,s),B.h,s,s,new A.u(x,s,s,w,s,s,B.k),s,s,s,s,D.b5E,s,s,s),s,s,8,s,8,s))}if(t.e)m.push(D.drE)
l=t.d
x=l.a
if(x!==D.wj){w=x===D.wk&&q.b!=="tv"?16:8
v=B.o.j(0.92)
u=A.p(999)
m.push(A.be(w,A.r(s,A.d(C.e4m(x),s,1,B.w,s,s,U.lM,B.I,s,s),B.h,s,s,new A.u(v,s,s,u,s,s,B.k),s,s,s,s,D.b5O,s,s,s),s,s,8,8,s,s))}x=x===D.wk
if(x&&q.b!=="tv"){w=B.l.U(l.b,0,1)
m.push(A.be(8,A.fn(B.cK,A.p(999),B.o,s,4,s,s,w,s),s,s,8,8,s,s))}w=A.d(q.c,s,2,B.w,s,s,Au.AN,s,s,s)
if(B.c.k(q.ay,r))v=r
else v=q.b==="tv"?"S\xe9rie":"Filme"
v=A.a([v],y.s)
u=q.f
if(u.length!==0)v.push(u)
if(x&&q.b==="tv")v.push("T"+l.c+" E"+l.d)
return A.cL(s,new A.aa(132,259,A.x(A.a([new A.aa(132,198,new A.aN(B.U,s,B.Z,B.v,m,s),new A.z("filmes-capa-"+p,o)),B.M,new A.aa(s,34,w,s),B.cx,new A.aa(s,16,A.d(B.c.a3(v," \xb7 "),s,1,B.w,s,s,D.e3w,s,s,s),s)],n),B.n,s,B.d,B.e,0,B.i),s),B.G,!1,new A.z("filmes-card-"+p,o),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,t.f,s,s,s,s,s,s,s,s,s,s,!1,B.aJ)},
gr4(){return this.c}}
C.Sa.prototype={
K(){return new C.aJl()},
c60(d){return this.f.$1(d)},
c5L(){return this.r.$0()},
gr4(){return this.c}}
C.aJl.prototype={
gnW(){var x=this.d
return x===$?this.d=this.a.d:x},
gafm(){var x=this.e
return x===$?this.e=this.a.e:x},
Pt(d){this.l(new C.c1j(this,d))
this.a.c60(d)},
A(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g="Document\xe1rio",f="count",e=i.a.c,d=A.ac(a2,B.T,y.l).w.a.a>=1024?56:20,a0=e.w,a1=a0.length===0
if(!a1||e.r.length!==0)a0=G.bjK(D.aAE,new C.c1t(e),B.aV,h,!1,C.eec(!a1?a0:e.r),h,h)
else a0=C.dV_(e,0)
a1=A.cW(0,new A.co(new A.u(h,h,h,h,h,new A.aY(B.aR,B.b4,B.Q,A.a([B.C.j(0.15),B.L],y.W),h,h),B.k),B.aH,h,h),h,0,0,0)
x=e.c
w=A.by(h,!0,h,A.cL(h,A.r(h,D.bx1,B.h,h,h,new A.u(B.C.j(0.45),h,A.ah(B.f.j(0.2),1),h,h,h,B.af),h,48,h,h,h,h,h,48),B.G,!1,D.fdI,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.c1u(i,e),h,h,h,h,h,h,h,h,h,h,!1,B.aJ),!1,h,h,h,!1,h,!1,h,h,h,h,h,h,h,h,h,h,h,"Compartilhar "+x,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.a6,h)
v=B.C.j(0.45)
u=A.ah(B.f.j(0.2),1)
t=i.gafm()?B.df:B.c4
s=y.p
u=A.a([new A.aa(1/0,300,a0,h),a1,new A.C(new A.O(d,16,d,0),A.M(A.a([new A.dL(new C.c1v(a2),"Voltar",h),B.bE,w,B.ad,A.cL(h,A.r(h,A.al(t,i.gafm()?B.o:B.f,h,h,h,h),B.h,h,h,new A.u(v,h,u,h,h,h,B.af),h,48,h,h,h,h,h,48),B.G,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.c1z(i),h,h,h,h,h,h,h,h,h,h,!1,B.aJ)],s),B.j,h,B.d,B.e,0,h,h),h)],s)
v=C.dBU(e,14)
t=A.a([A.d(x,h,h,h,h,h,D.e3B,h,h,h)],s)
a0=e.d
if(a0.length!==0&&a0!==x)B.c.v(t,A.a([B.aa,A.d(a0,h,h,h,h,h,K.j_,h,h,h)],s))
t.push(B.X)
a0=e.ay
if(B.c.k(a0,g))a1=g
else a1=e.b==="tv"?"S\xe9rie":"Filme"
a1=A.a([i.t0(a1)],s)
w=e.f
if(w.length!==0)a1.push(i.t0(w))
if(e.gfo().length!==0)a1.push(i.t0(e.gfo()))
w=e.as
if(w>0)a1.push(i.t0("\u2605 "+B.l.aS(w,1)))
for(w=a0.length,r=0;r<a0.length;a0.length===w||(0,A.I)(a0),++r){q=new A.ap(999,999)
p=new A.as(F.ew,1,B.D,-1)
a1.push(A.r(h,A.d(a0[r],h,h,h,h,h,H.o1,h,h,h),B.h,h,h,new A.u(B.y,h,new A.bq(p,p,p,p),new A.ay(q,q,q,q),h,h,B.k),h,h,h,h,I.h3,h,h,h))}for(a0=e.ax,w=y.S,a0=A.c3(a0,0,A.cw(3,f,w),A.a2(a0).c),q=a0.$ti,a0=new A.bk(a0,a0.gD(0),q.i("bk<at.E>")),q=q.i("at.E");a0.t();){o=a0.d
if(o==null)o=q.a(o)
n=new A.ap(999,999)
p=new A.as(F.ew,1,B.D,-1)
a1.push(A.r(h,A.d(o,h,h,h,h,h,H.o1,h,h,h),B.h,h,h,new A.u(B.y,h,new A.bq(p,p,p,p),new A.ay(n,n,n,n),h,h,B.k),h,h,h,h,I.h3,h,h,h))}t.push(A.cv(B.az,a1,B.aM,h,8,8))
a0=A.M(A.a([new A.aa(104,156,v,h),B.eM,A.Z(A.x(t,B.n,h,B.d,B.e,0,B.i),1)],s),B.n,h,B.d,B.e,0,h,h)
a1=A.a([],s)
for(v=[D.A7,D.wk,D.A8],t=v.length,r=0;r<t;++r){m=v[r]
q=m===D.A8?0:8
l=i.d
if(l===$){l=i.d=i.a.d
k=l}else k=l
o=l.a===m?B.o:B.y
n=new A.ap(16,16)
p=new A.as(k.a===m?B.o:F.ew,1,B.D,-1)
a1.push(new A.aO(1,B.P,new A.C(new A.O(0,0,q,0),A.cL(h,A.r(h,A.x(A.a([A.al(C.ew8(m),B.f,h,h,h,22),Y.fi,A.d(C.e4m(m),h,h,h,h,h,B.hV,B.I,h,h)],s),B.j,h,B.d,B.e,0,B.i),B.h,h,h,new A.u(o,h,new A.bq(p,p,p,p),new A.ay(n,n,n,n),h,h,B.k),h,h,h,h,O.a0E,h,h,h),B.G,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.c1A(i,m),h,h,h,h,h,h,h,h,h,h,!1,B.aJ),h),h))}a0=A.a([a0,B.d1,A.M(a1,B.j,h,B.d,B.e,0,h,h)],s)
if(i.gnW().a===D.wk){a1=A.a([B.aE,new A.C(B.bk,A.d("Seu progresso",h,h,h,h,h,E.cI,h,h,h),h)],s)
if(e.b==="tv")a1.push(A.M(A.a([A.Z(i.az6("Temporada",i.gnW().c,new C.c1B(i)),1),B.V,A.Z(i.az6("Epis\xf3dio",i.gnW().d,new C.c1C(i)),1)],s),B.j,h,B.d,B.e,0,h,h))
else B.c.v(a1,A.a([A.Qu(B.o,h,F.ew,h,h,1,0,h,new C.c1D(i),B.l.U(i.gnW().b,0,1)),A.d(""+B.l.ab(i.gnW().b*100)+"% assistido",h,h,h,h,h,K.j_,h,h,h)],s))
B.c.v(a0,a1)}a0.push(B.aE)
a0.push(new A.C(B.bk,A.d("Sua nota",h,h,h,h,h,E.cI,h,h,h),h))
a1=A.a([],s)
for(j=1;j<=5;++j){l=i.d
a1.push(A.b5(h,h,h,h,A.al(j<=(l===$?i.d=i.a.d:l).e?R.hP:Af.jh,B.ai,h,h,h,30),h,h,new C.c1E(i,j),h,h,h,"Dar nota "+j+" de 5",h))}a0.push(A.M(a1,B.j,h,B.d,B.e,0,h,h))
a1=e.e
if(a1.length!==0)B.c.v(a0,A.a([B.a7,new A.C(B.bk,A.d("Sinopse",h,h,h,h,h,E.cI,h,h,h),h),A.d(a1,h,h,h,h,h,D.TH,h,h,h)],s))
a1=e.y
if(a1.length!==0)B.c.v(a0,A.a([B.aE,new A.C(B.bk,A.d("Por que assistir",h,h,h,h,h,E.cI,h,h,h),h),A.d(a1,h,4,B.w,h,h,D.TH,h,h,h),B.z,A.by(h,!0,h,A.cL(h,A.r(h,D.dH5,B.h,h,h,new A.u(B.o,h,h,A.p(999),h,h,B.k),h,h,h,h,D.b3X,h,h,h),B.G,!1,D.f5s,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.c1F(i,e),h,h,h,h,h,h,h,h,h,h,!1,B.aJ),!1,h,h,h,!1,h,!1,h,h,h,h,h,h,h,h,h,h,h,"Ver tudo sobre por que assistir "+x,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.a6,h)],s))
a1=e.cy
if(a1.length!==0){x=A.a([B.aE,new A.C(B.bk,A.d("O que voc\xea ganha como estudante de Direito",h,h,h,h,h,E.cI,h,h,h),h)],s)
for(v=a1.length,r=0;r<a1.length;a1.length===v||(0,A.I)(a1),++r)x.push(new A.C(B.bk,new A.aV(B.F,B.d,B.e,B.n,h,B.i,h,0,A.a([D.bpA,B.ad,new A.aO(1,B.P,A.d(a1[r],h,h,h,h,h,D.e2O,h,h,h),h)],s),h),h))
B.c.v(a0,x)}a1=e.db
if(a1.length!==0){x=A.d("Temas para estudar depois",h,h,h,h,h,E.cI,h,h,h)
v=A.a([],s)
for(t=a1.length,r=0;r<a1.length;a1.length===t||(0,A.I)(a1),++r){q=new A.ap(999,999)
p=new A.as(F.ew,1,B.D,-1)
v.push(A.r(h,A.d(a1[r],h,h,h,h,h,H.o1,h,h,h),B.h,h,h,new A.u(B.y,h,new A.bq(p,p,p,p),new A.ay(q,q,q,q),h,h,B.k),h,h,h,h,I.h3,h,h,h))}B.c.v(a0,A.a([B.X,new A.C(B.bk,x,h),A.cv(B.az,v,B.aM,h,8,8)],s))}a1=e.x
if(a1.length!==0)B.c.v(a0,A.a([B.bq,new A.C(B.bk,A.d("Trailer",h,h,h,h,h,E.cI,h,h,h),h),A.cL(h,A.dE(A.p(18),new A.aN(B.x,h,B.Z,B.v,A.a([A.hG("https://img.youtube.com/vi/"+a1+"/hqdefault.jpg",B.x,960,new C.c1G(),B.aV,!1,210,h,h,h,h,B.ci,1/0),A.r(h,D.btb,B.h,h,h,B.hI,h,68,h,h,h,h,h,68)],s),h),B.a1,h),B.G,!1,D.f6m,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.c1w(i,e),h,h,h,h,h,h,h,h,h,h,!1,B.aJ)],s))
a1=e.fx
x=a1.length===0
if(!x||e.fy.length!==0||e.id>0||e.k2>0||e.go.length!==0||e.dx.length!==0){v=A.d("Ficha da obra",h,h,h,h,h,E.cI,h,h,h)
t=A.a([],s)
if(!x)t.push(i.t0("Dire\xe7\xe3o: "+a1))
a1=e.fy
if(a1.length!==0)t.push(i.t0("Classifica\xe7\xe3o: "+a1))
a1=e.id
if(a1>0)t.push(i.t0(""+a1+" temporadas"))
a1=e.k1
if(a1>0)t.push(i.t0(""+a1+" epis\xf3dios"))
a1=e.k2
if(a1>0)t.push(i.t0("Cr\xedtica: "+B.l.aS(a1,0)))
a1=e.go
if(a1.length!==0)t.push(i.t0("Lan\xe7amento: "+a1))
for(a1=e.dx,x=a1.length,r=0;r<a1.length;a1.length===x||(0,A.I)(a1),++r){q=new A.ap(999,999)
p=new A.as(F.ew,1,B.D,-1)
t.push(A.r(h,A.d(a1[r],h,h,h,h,h,H.o1,h,h,h),B.h,h,h,new A.u(B.y,h,new A.bq(p,p,p,p),new A.ay(q,q,q,q),h,h,B.k),h,h,h,h,I.h3,h,h,h))}B.c.v(a0,A.a([B.bq,new A.C(B.bk,v,h),A.cv(B.az,t,B.aM,h,8,8)],s))}a1=e.fr
if(a1.length!==0){x=A.d("Pr\xeamios e indica\xe7\xf5es",h,h,h,h,h,E.cI,h,h,h)
v=A.a([],s)
for(a1=A.c3(a1,0,A.cw(12,f,w),A.a2(a1).c),t=a1.$ti,a1=new A.bk(a1,a1.gD(0),t.i("bk<at.E>")),t=t.i("at.E");a1.t();){q=a1.d
if(q==null)q=t.a(q)
o=new A.ap(999,999)
p=new A.as(F.ew,1,B.D,-1)
v.push(A.r(h,A.d(q,h,h,h,h,h,H.o1,h,h,h),B.h,h,h,new A.u(B.y,h,new A.bq(p,p,p,p),new A.ay(o,o,o,o),h,h,B.k),h,h,h,h,I.h3,h,h,h))}B.c.v(a0,A.a([B.aE,new A.C(B.bk,x,h),A.cv(B.az,v,B.aM,h,8,8)],s))}a1=e.dy
if(a1.length!==0){x=A.d("Parecidos para continuar",h,h,h,h,h,E.cI,h,h,h)
v=A.a([],s)
for(a1=A.c3(a1,0,A.cw(12,f,w),A.a2(a1).c),t=a1.$ti,a1=new A.bk(a1,a1.gD(0),t.i("bk<at.E>")),t=t.i("at.E");a1.t();){q=a1.d
if(q==null)q=t.a(q)
o=new A.ap(999,999)
p=new A.as(F.ew,1,B.D,-1)
v.push(A.r(h,A.d(q,h,h,h,h,h,H.o1,h,h,h),B.h,h,h,new A.u(B.y,h,new A.bq(p,p,p,p),new A.ay(o,o,o,o),h,h,B.k),h,h,h,h,I.h3,h,h,h))}B.c.v(a0,A.a([B.aE,new A.C(B.bk,x,h),A.cv(B.az,v,B.aM,h,8,8)],s))}a1=e.CW
if(a1.length!==0)B.c.v(a0,A.a([B.aE,new A.C(B.bk,A.d("Elenco",h,h,h,h,h,E.cI,h,h,h),h),new A.aa(h,150,T.fO(!0,180,h,new C.c1x(e),A.c3(a1,0,A.cw(16,f,w),A.a2(a1).c).gD(0),h,h,B.eh,h,B.F,new C.c1y(),!1),h)],s))
a0.push(B.bq)
a0.push(i.bER(e))
return A.bx(h,B.L,A.bo(!0,h,A.a([new A.aN(B.U,h,B.Z,B.v,u,h),new A.C(new A.O(d,4,d,0),A.x(a0,B.n,h,B.d,B.e,0,B.i),h)],s),h,h,W.y3,h,h,B.B,!1),h,h,h)},
b9y(d){var x=null,w=this.c
w.toString
A.dp(B.K,x,new C.c1i(this,d),x,w,!0,!0,!0,x,x,x,!1,!1,y.H)},
BC(d){return this.bjr(d)},
bjr(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$BC=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:l={}
l.a=null
u=4
j=l
x=7
return A.b(C.Mz(d),$async$BC)
case 7:j.a=f
u=2
x=6
break
case 4:u=3
k=t.pop()
r=A.a0(k)
q=A.ak(k)
l=s.c
if(l!=null)l.a_(y.q).f.aK(D.dPD)
x=1
break
x=6
break
case 3:x=2
break
case 6:o=s.c
if(o==null){x=1
break}x=8
return A.b(A.dp(B.K,null,new C.c1l(l,d),null,o,!0,!0,!0,null,null,null,!1,!1,y.v),$async$BC)
case 8:if(f!==!0){x=1
break}o=d.c
n=A.S("[^a-z0-9]+",!0,!1,!1,!1)
m="estudos-juridicos-"+A.a6(o.toLowerCase(),n,"-")+".png"
n=$.ro()
l=A.a([Aq.RQ(new Uint8Array(A.jc(l.a)),"image/png",m)],y.r)
x=9
return A.b(n.hr(0,Ae.t9(A.a([m],y.s),l,o,C.ef8(d))),$async$BC)
case 9:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$BC,w)},
G5(d,e){return this.b9i(d,e)},
b9i(d,e){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q,p,o,n
var $async$G5=A.h(function(f,g){if(f===1){u.push(g)
x=v}for(;;)switch(x){case 0:p=A.jA(d)
o=!1
x=p!=null?2:3
break
case 2:v=5
x=8
return A.b(A.iW(p,B.ec,null),$async$G5)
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
case 7:case 3:if(!o&&t.c!=null)t.c.a_(y.q).f.aK(A.cI(null,null,null,null,null,B.v,null,A.d(e,null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$G5,w)},
blp(d){var x=A.e6(d),w=x==null?null:x.hF()
if(w==null)return""
x=new C.c1o()
return A.n(x.$1(A.d8(w)))+"/"+A.n(x.$1(A.cB(w)))+"/"+A.cH(w)},
bER(d){var x,w,v,u,t,s=this,r=null,q=s.blp(d.Q),p=A.d("Onde assistir",r,r,r,r,r,E.cI,r,r,r),o=d.cx,n=y.p
p=A.a([new A.C(B.bk,p,r),A.d(o.length===0?"Disponibilidade no Brasil ainda n\xe3o confirmada para esta obra. Toque para procurar nos servi\xe7os legais.":"Dispon\xedvel no Brasil nos servi\xe7os abaixo. Toque em um servi\xe7o para abrir e assistir.",r,r,r,r,r,A6.Ty,r,r,r)],n)
if(q.length!==0)B.c.v(p,A.a([B.ah,A.d("Disponibilidade atualizada em "+q+".",r,r,r,r,r,L.o_,r,r,r)],n))
p.push(B.a7)
x=o.length
if(x===0)p.push(s.axF("Procurar","Buscar disponibilidade legal no Brasil","","Procurar onde assistir",new C.c1p(s,d)))
else for(w=0;w<o.length;o.length===x||(0,A.I)(o),++w){v=o[w]
u=v.gaao()
t=v.d.length!==0||v.e.length!==0||v.f.length!==0?"Assistir agora":"Abrir servi\xe7o"
B.c.v(p,A.a([s.axF(t,u,v.c,v.a,new C.c1q(s,v,d)),B.X],n))}p.push(D.eb5)
return A.x(p,B.n,r,B.d,B.e,0,B.i)},
axF(d,e,f,g,h){var x=null,w=A.p(18),v=A.p(18),u=A.p(18),t=A.ah(F.ew,1),s=A.p(14),r=f.length===0?D.a3z:A.hG(f,B.x,156,new C.c1k(),B.aV,!1,x,x,x,x,"Logo de "+g,B.ci,x),q=y.p
return A.by(x,!0,x,A.aX(!1,B.H,!0,w,A.az(!1,v,!0,A.r(x,A.M(A.a([A.r(x,r,B.a1,x,x,new A.u(B.f,x,x,s,x,x,B.k),x,52,x,x,x,x,x,52),B.cf,A.Z(A.x(A.a([A.d(g,x,x,x,x,x,N.dI,x,x,x),B.cx,A.d(e,x,x,x,x,x,D.dWg,x,x,x)],q),B.n,x,B.d,B.e,0,B.i),1),B.ad,A.x(A.a([D.bps,B.aa,A.d(d,x,x,x,x,x,Ag.fA,B.I,x,x)],q),B.j,x,B.d,B.E,0,B.i)],q),B.j,x,B.d,B.e,0,x,x),B.h,x,B.Kf,new A.u(x,x,t,u,x,x,B.k),x,x,x,x,B.hO,x,x,x),x,!0,x,x,x,x,new A.z("filmes-onde-assistir-"+g,y.O),x,x,x,x,x,x,h,x,x,x,x,x,x,x),B.h,B.y,0,x,x,x,x,x,B.S),!1,x,x,x,!1,x,!1,x,x,x,x,x,x,x,x,x,x,x,d+" em "+g+", "+e,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.a6,x)},
t0(d){var x=null,w=A.p(999),v=A.ah(F.ew,1)
return A.r(x,A.d(d,x,x,x,x,x,H.o1,x,x,x),B.h,x,x,new A.u(B.y,x,v,w,x,x,B.k),x,x,x,x,I.h3,x,x,x)},
az6(d,e,f){var x=null,w=A.p(16),v=A.ah(F.ew,1),u=y.p,t=A.x(A.a([A.d(d,x,x,x,x,x,L.o_,x,x,x),A.d(""+e,x,x,x,x,x,M.fk,x,x,x)],u),B.n,x,B.d,B.e,0,B.i),s=A.b5(x,x,x,x,D.bq7,x,x,new C.c1m(f,e),x,x,x,"Aumentar "+d,x),r=e>1?new C.c1n(f,e):x
return A.r(x,A.M(A.a([t,A.x(A.a([s,A.b5(x,x,x,x,D.brI,x,x,r,x,x,x,"Diminuir "+d,x)],u),B.j,x,B.d,B.e,0,B.i)],u),B.j,x,B.em,B.e,0,x,x),B.h,x,x,new A.u(B.y,x,v,w,x,x,B.k),x,x,x,x,B.hp,x,x,x)}}
C.a1R.prototype={
A(d){var x=null,w=A.p(24),v=A.kC(new C.cvW(),A.dE(A.p(18),A.dR2(new Uint8Array(A.jc(this.d)),B.x,x,x,B.aY,B.cQ,x,x,x),B.a1,x),B.qz,B.nr,x,new A.aZ(0,1,y.t),y.i),u=B.f.j(0.06),t=A.p(14),s=y.p
return A.r(x,A.cg(!0,A.dF(A.x(A.a([D.e7D,B.aa,D.eeJ,B.a7,v,B.a7,A.r(x,A.d(C.ef8(this.c),x,x,x,x,x,D.dXo,x,x,x),B.h,x,x,new A.u(u,x,x,t,x,x,B.k),x,x,x,x,B.bb,x,x,x),B.a7,A.M(A.a([A.Z(A.fo(Al.o3,x,new C.cvX(d),x),1),B.ad,A.Z(A.cp(A5.ax3,D.f7p,new C.cvY(d),A.bN(B.o,x,x,x,x,x,x,x,x,x,x,x,x,x)),1)],s),B.j,x,B.d,B.e,0,x,x)],s),B.av,x,B.d,B.E,0,B.i),x,B.G,x,x,x,x,!1,B.B),B.W,!1),B.h,x,x,new A.u(B.qf,x,x,w,x,x,B.k),x,x,D.faL,B.bb,Ar.qI,x,x,x)},
gr4(){return this.c}}
var z=a.updateTypes(["A(fI)","c(uJ)","A(yq)","yq()","o(fI,fI)","o(uJ,uJ)","c(CU)","V<c,@>(CU)","V<c,@>(uJ)","A(fI,L<c>)","c(+(c,L<fI>))","A(+(c,L<fI>))","aU<c,oE>(c,@)","V<c,@>(fI)","oE()","aU<c,V<c,@>>(c,oE)","Sa(D)","~(oE)","a1R(D)","fI(V<c,@>)"])
C.dB_.prototype={
$1(d){return J.a1(d)},
$S:24}
C.dB0.prototype={
$1(d){return d.length!==0},
$S:1}
C.dCn.prototype={
$2(d,e){var x,w,v,u,t,s=A.ee()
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
u=B.b.cI(C.dLm(u==null?x.h(d,"logo"):u,!1),A.S("/t/p/w\\d+/",!0,!1,!1,!1),"/t/p/w185/")
t=x.h(d,"url")
if(t==null)t=x.h(d,"link")
if(t==null)t=x.h(d,"deep_link")
if(t==null)t=x.h(d,"href")
s.sf1(new C.uJ(v,w,u,C.aZ6(t==null?x.h(d,"web_url"):t),C.aZ6(x.h(d,"android_url")),C.aZ6(x.h(d,"ios_url"))))}else{v=C.nt(d)
if(v.length===0)return
s.sf1(new C.uJ(v,e,"","","",""))}if(this.a.E(0,s.bj().a.toLowerCase()+"|"+s.bj().b))this.b.push(s.bj())},
$S:300}
C.dCp.prototype={
$1(d){var x,w,v,u,t,s=y.j
if(s.b(d))for(s=J.aj(d),x=this.a;s.t();)x.$2(s.gC(s),"assinatura")
else if(y.f.b(d))for(x=J.dj(d),x=x.gS(x),w=this.a;x.t();){v=x.gC(x)
u=v.a
u=u==null?null:B.b.q(J.a1(u))
if(u==null)u=""
t=D.akF.h(0,u.toLowerCase())
if(t==null||!s.b(v.b))continue
for(v=J.aj(s.a(v.b));v.t();)w.$2(v.gC(v),t)}},
$S:20}
C.dCo.prototype={
$2(d,e){var x,w,v=D.akV.h(0,d.b)
if(v==null)v=9
x=D.akV.h(0,e.b)
w=B.m.ac(v,x==null?9:x)
return w!==0?w:B.b.ac(d.a,e.a)},
$S:z+5}
C.brI.prototype={
$1(d){var x=d.b,w=d.a
return x.length===0?w:w+" \xb7 "+x},
$S:z+6}
C.brJ.prototype={
$1(d){return d.aE()},
$S:z+7}
C.brK.prototype={
$1(d){return d.aE()},
$S:z+8}
C.blX.prototype={
$1(d){return d.b===this.a.h(0,"s")},
$S:z+2}
C.blY.prototype={
$0(){return D.wj},
$S:z+3}
C.dO0.prototype={
$1(d){return d.a},
$S:z+1}
C.dAr.prototype={
$2(d,e){var x
this.a.W(0,this.b.bj())
x=this.c
if((x.a.a&30)===0)x.cM(0,d.gkJ(d))},
$S:171}
C.dAs.prototype={
$2(d,e){var x
this.a.W(0,this.b.bj())
x=this.c
if((x.a.a&30)===0)x.cM(0,null)},
$S:74}
C.dAt.prototype={
$0(){return null},
$S:12}
C.dIq.prototype={
$1(d){return d.a},
$S:z+1}
C.dNb.prototype={
$2(d,e){return B.c.aO(e,B.b.gdN((B.c.a3(d.ay," ")+" "+B.c.a3(d.ax," ")).toLowerCase()))},
$S:z+9}
C.dN0.prototype={
$1(d){return d.as>0},
$S:z+0}
C.dN1.prototype={
$2(d,e){var x=B.l.ac(e.as,d.as)
return x!==0?x:B.b.ac(e.f,d.f)},
$S:z+4}
C.dN2.prototype={
$1(d){return this.a.$2(d,A.a(["penal","crime","criminal","prisional","seguran\xe7a p\xfablica","seguranca publica"],y.s))},
$S:z+0}
C.dN3.prototype={
$1(d){return this.a.$2(d,A.a(["j\xfari","juri","tribunal","processo","militar"],y.s))},
$S:z+0}
C.dN4.prototype={
$1(d){return this.a.$2(d,A.a(["advocacia","advogado"],y.s))},
$S:z+0}
C.dN5.prototype={
$1(d){return this.a.$2(d,A.a(["direitos humanos","ambiental","consumidor"],y.s))},
$S:z+0}
C.dN6.prototype={
$1(d){return d.b==="tv"},
$S:z+0}
C.dN7.prototype={
$1(d){return B.c.k(d.ay,"Document\xe1rio")},
$S:z+0}
C.dN8.prototype={
$1(d){return d.a.toLowerCase()},
$S:z+10}
C.dN9.prototype={
$1(d){return B.c.k(d.ay,this.a)},
$S:z+0}
C.dNa.prototype={
$1(d){return J.cf(d.b)},
$S:z+11}
C.d_T.prototype={
$1(d){var x=this.a
if(x.c!=null)x.Iy()},
$S:5}
C.d_K.prototype={
$1(d){++this.a.a},
$S:25}
C.d_L.prototype={
$1(d){},
$S:16}
C.d_r.prototype={
$2(d,e){return new A.aU(d,C.erQ(J.cZ(y.f.a(e),y.N,y.z)),y.I)},
$S:z+12}
C.d_s.prototype={
$1(d){return d.c.length!==0},
$S:z+0}
C.d_t.prototype={
$0(){},
$S:0}
C.d_A.prototype={
$1(d){return d.c.length!==0},
$S:z+0}
C.d_B.prototype={
$1(d){return d.aE()},
$S:z+13}
C.d_C.prototype={
$0(){this.a.d=C.edu(this.b)},
$S:0}
C.d_G.prototype={
$0(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h="obra_id",g=null,f=i.b,e=y.N,d=A.cl(f.f,e)
for(r=J.aj(i.c),q=y.f;r.t();){x=r.gC(r)
J.bh(d,A.n(J.w(q.a(x),h)))}f.f=d
for(d=J.aj(i.a.a),r=y.z;d.t();){w=d.gC(d)
v=J.cZ(q.a(w),e,r)
p=J.w(v,h)
o=p==null?g:B.b.q(J.a1(p))
u=o==null?"":o
if(J.aq(u)===0)continue
p=f.e
n=B.c.eD(D.a9p,new C.d_D(v),new C.d_E())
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
f.e.bm(0,s,new C.d_F())}},
$S:0}
C.d_D.prototype={
$1(d){return d.b===C.nt(this.a.h(0,"status"))},
$S:z+2}
C.d_E.prototype={
$0(){return D.wj},
$S:z+3}
C.d_F.prototype={
$0(){return D.d0c},
$S:z+14}
C.d_M.prototype={
$2(d,e){return new A.aU(d,e.aE(),y.Y)},
$S:z+15}
C.d_H.prototype={
$0(){var x=this.a,w=A.c9(x.e,y.N,y.G)
w.m(0,this.b.a,this.c)
return x.e=w},
$S:0}
C.d_v.prototype={
$0(){var x,w=this.a,v=A.cl(w.f,y.N)
w.f=v
x=this.b.a
v=v.k(0,x)
w=w.f
if(v)w.H(0,x)
else w.E(0,x)},
$S:0}
C.d_I.prototype={
$1(d){var x,w="Document\xe1rio",v=this.a,u=v.Ib(d)
switch(this.b){case"quero":x=u.a===D.A7
break
case"assistindo":x=u.a===D.wk
break
case"visto":x=u.a===D.A8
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
C.d_q.prototype={
$1(d){var x=this.a
if(x.c!=null)x.Hv(this.b)},
$S:5}
C.d_p.prototype={
$1(d){var x=this.b,w=this.a
return new C.Sa(x,w.Ib(x),w.f.k(0,x.a),new C.d_n(w,x),new C.d_o(w,x),null)},
$S:z+16}
C.d_n.prototype={
$1(d){return this.a.BK(this.b,d)},
$S:z+17}
C.d_o.prototype={
$0(){return this.a.Hw(this.b)},
$S:0}
C.d_R.prototype={
$0(){var x=this.a
return x.l(new C.d_Q(x,this.b))},
$S:0}
C.d_Q.prototype={
$0(){return this.a.y=this.b.a},
$S:0}
C.d_S.prototype={
$0(){var x=this.a
return x.l(new C.d_P(x,this.b))},
$S:0}
C.d_P.prototype={
$0(){var x=this.a,w=this.b
return x.z=x.z===w?null:w},
$S:0}
C.d_O.prototype={
$2(d,e){return B.V},
$S:11}
C.d_N.prototype={
$2(d,e){return this.a.bgR(J.w(this.b,e))},
$S:23}
C.d_J.prototype={
$3(d,e,f){return D.aWT},
$S:62}
C.d_y.prototype={
$1(d){var x=this.a
return x.l(new C.d_x(x,d))},
$S:3}
C.d_x.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.d_m.prototype={
$1(d){var x=this
return new A.k2(new C.d_l(x.a,x.b,x.c,x.d,x.e),null)},
$S:77}
C.d_l.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=A.ac(d,B.T,y.l).w.a.a>=1024?32:16,l=o.a,k=B.b.q(l.a).toLowerCase(),j=o.b,i=o.c,h=j.aFE(i),g=A.a2(h).i("R<1>"),f=A.G(new A.R(h,new C.d_h(k),g),g.i("J.E"))
if(i==="assistindo")B.c.b9(f,new C.d_i(j))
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
w=j.awS(d)
v=A.al(o.d,B.o,n,n,n,26)
u=A.Z(A.d(o.e,n,n,n,n,n,M.fk,n,n,n),1)
t=f.length
s=t===1?"obra":"obras"
r=y.p
l=A.a([new A.C(new A.O(m,0,m,0),A.x(A.a([A.M(A.a([w,B.V,v,B.ad,u,A.d(""+t+" "+s,n,n,n,n,n,Aa.U4,n,n,n)],r),B.j,n,B.d,B.e,0,n,n),B.M,A.d(h,n,n,n,n,n,Ak.awG,n,n,n),B.a7,A.cT(n,B.t,!1,n,!0,B.v,n,A.cX(),n,n,n,n,n,n,2,A.eb(n,new A.cb(4,A.p(999),B.A),n,Ap.e5,n,n,n,n,!0,n,n,n,n,n,n,B.y,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,K.j_,"Buscar nesta lista",n,n,n,n,n,n,n,n,n,n,!0,!0,!1,n,D.bqe,n,n,n,n,n,n,n,n,n,n,n,n,n),B.G,!0,n,n,!0,n,!1,n,B.aI,n,n,n,new A.z("filmes-atalho-busca-"+i,x),n,n,n,n,n,1,n,n,!1,"\u2022",n,new C.d_j(l,e),n,n,n,!1,n,n,!1,n,!0,n,B.ak,n,n,n,n,n,n,n,n,n,n,n,B.bz,!0,B.ag,n,B.aP,n,n,n,n)],r),B.n,n,B.d,B.e,0,B.i),n)],r)
if(f.length===0){j=A.p(20)
l.push(new A.C(new A.O(m,20,m,0),A.r(n,A.x(A.a([D.a3d,B.X,A.d(g,n,n,n,n,n,P.AF,B.I,n,n)],r),B.j,n,B.d,B.e,0,B.i),B.h,n,n,new A.u(B.y,n,n,j,n,n,B.k),n,n,n,n,B.m9,n,n,1/0),n))}else if(i==="descobrir"&&k.length===0)for(h=C.eeW(f),g=h.length,q=0;q<h.length;h.length===g||(0,A.I)(h),++q){p=h[q]
l.push(j.ajr(p.a,p.b,m))}else l.push(new A.C(new A.O(m,20,m,0),A.dn(new C.d_k(j,f,d,e)),n))
return A.bx(n,B.L,A.cg(!0,A.bo(!0,n,l,n,n,D.b1Y,n,n,B.B,!1),B.W,!0),n,n,new A.z("filmes-atalho-tela-"+i,x))},
$S:1466}
C.d_h.prototype={
$1(d){var x=this.a
return x.length===0||B.b.k((d.c+" "+d.d+" "+B.c.a3(d.ay," ")+" "+B.c.a3(d.ch," ")).toLowerCase(),x)},
$S:z+0}
C.d_i.prototype={
$2(d,e){var x=this.a,w=B.l.ac(x.Ib(e).b,x.Ib(d).b)
return w!==0?w:B.b.ac(d.c,e.c)},
$S:z+4}
C.d_j.prototype={
$1(d){return this.b.$1(new C.d_g(this.a,d))},
$S:3}
C.d_g.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.d_k.prototype={
$2(d,e){var x=this,w=null,v=x.b
return A.nP(w,B.G,new A.kA(B.m.U(B.l.eL(e.b/144),2,6),16,12,0.5096525096525096,w),new C.d_f(x.a,v,x.c,x.d),v.length,w,w,B.cZ,!0)},
$S:143}
C.d_f.prototype={
$2(d,e){var x=this,w=x.b,v=w[e],u=x.a
return A.db(B.aN,new C.afE(v,u.Ib(v),u.f.k(0,w[e].a),new C.d_e(u,w,e,x.c,x.d),null),B.h,B.aL)},
$S:1467}
C.d_e.prototype={
$0(){var x=0,w=A.l(y.H),v=this
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:x=2
return A.b(v.a.Hv(v.b[v.c]),$async$$0)
case 2:if(v.d.e!=null)v.e.$1(new C.d_d())
return A.j(null,w)}})
return A.k($async$$0,w)},
$S:2}
C.d_d.prototype={
$0(){},
$S:0}
C.d_u.prototype={
$0(){var x=this
return x.a.b8f(x.b,x.c,x.d)},
$S:0}
C.d_w.prototype={
$0(){return A.dy(this.a)},
$S:0}
C.d_z.prototype={
$0(){return this.a.Hv(this.b)},
$S:0}
C.dBW.prototype={
$4(d,e,f,g){if(g)return e
return A.tL(e,B.d9,B.D1,f==null?0:1)},
$C:"$4",
$R:4,
$S:1468}
C.dBV.prototype={
$3(d,e,f){return B.kS},
$S:58}
C.c1j.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.c1t.prototype={
$3(d,e,f){return C.dBU(this.a,0)},
$S:106}
C.c1v.prototype={
$0(){return A.dy(this.a)},
$S:0}
C.c1u.prototype={
$0(){return this.a.BC(this.b)},
$S:0}
C.c1z.prototype={
$0(){var x=this.a
x.l(new C.c1s(x))
x.a.c5L()},
$S:0}
C.c1s.prototype={
$0(){var x=this.a
return x.e=!x.gafm()},
$S:0}
C.c1A.prototype={
$0(){var x=this.a,w=x.gnW(),v=this.b,u=x.gnW().a===v?D.wj:v
return x.Pt(w.bYA(v===D.A8?1:x.gnW().b,u))},
$S:0}
C.c1B.prototype={
$1(d){var x=this.a
return x.Pt(x.gnW().bY5(d))},
$S:29}
C.c1C.prototype={
$1(d){var x=this.a
return x.Pt(x.gnW().bXe(d))},
$S:29}
C.c1D.prototype={
$1(d){var x=this.a
return x.Pt(x.gnW().bY_(d))},
$S:59}
C.c1E.prototype={
$0(){var x=this.a,w=x.gnW(),v=this.b
return x.Pt(w.bXS(x.gnW().e===v?0:v))},
$S:0}
C.c1F.prototype={
$0(){return this.a.b9y(this.b)},
$S:0}
C.c1w.prototype={
$0(){return this.a.G5("https://www.youtube.com/watch?v="+this.b.x,"N\xe3o foi poss\xedvel abrir o trailer agora.")},
$S:0}
C.c1G.prototype={
$3(d,e,f){var x=null
return A.r(x,x,B.h,B.y,x,x,x,210,x,x,x,x,x,x)},
$S:41}
C.c1y.prototype={
$2(d,e){return B.cf},
$S:11}
C.c1x.prototype={
$2(d,e){var x=null,w=this.a.CW[e],v=w.a,u=A.ah(F.ew,1),t=w.c
t=t.length===0?D.a3p:A.hG(t,B.x,216,new C.c1r(),B.aV,!1,x,x,x,x,"Foto de "+v,B.ci,x)
u=A.a([A.r(x,t,B.a1,x,x,new A.u(B.y,x,u,x,x,x,B.af),x,72,x,x,x,x,x,72),B.M,A.d(v,x,2,B.w,x,x,A4.Ui,B.I,x,x)],y.p)
t=w.b
if(t.length!==0)u.push(A.d(t,x,2,B.w,x,x,D.dVB,B.I,x,x))
return new A.aa(92,x,A.x(u,B.j,x,B.d,B.e,0,B.i),new A.z("filmes-ator-"+v,y.O))},
$S:11}
C.c1r.prototype={
$3(d,e,f){return D.a3p},
$S:121}
C.c1i.prototype={
$1(d){return A.Dn(new C.c1h(this.a,this.b,d),null,!1,0.82,null,0.96,0.45)},
$S:126}
C.c1h.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q="Document\xe1rio",p=A.aR(A.r(r,r,B.h,r,r,new A.u(F.ew,r,r,A.p(999),r,r,B.k),r,5,r,r,r,r,r,46),r,r,r),o=this.b,n=C.dBU(o,12),m=o.c,l=A.d(m,r,r,r,r,r,D.e0R,r,r,r)
if(B.c.k(o.ay,q))x=q
else x=o.b==="tv"?"S\xe9rie":"Filme"
x=A.a([x],y.s)
w=o.f
if(w.length!==0)x.push(w)
if(o.gfo().length!==0)x.push(o.gfo())
w=o.as
if(w>0)x.push("Nota "+B.l.aS(w,1))
w=y.p
x=A.a([p,B.bK,A.M(A.a([new A.aa(64,96,n,r),B.cf,A.Z(A.x(A.a([l,B.ah,A.d(B.c.a3(x," \xb7 "),r,r,r,r,r,K.j_,r,r,r)],w),B.n,r,B.d,B.e,0,B.i),1),A.b5(r,r,r,r,Ah.eb,r,D.fbN,new C.c1e(this.c),r,r,r,"Fechar",r)],w),B.n,r,B.d,B.e,0,r,r),B.d1,new A.C(B.bk,A.d("Por que um estudante de Direito deveria ver",r,r,r,r,r,E.cI,r,r,r),r),A.d(o.y,r,r,r,r,r,D.e4I,r,r,r)],w)
p=o.cy
if(p.length!==0){n=A.a([B.d1,new A.C(B.bk,A.d("O que voc\xea ganha assistindo",r,r,r,r,r,E.cI,r,r,r),r)],w)
for(l=p.length,v=0;v<p.length;p.length===l||(0,A.I)(p),++v)n.push(new A.C(B.cg,new A.aV(B.F,B.d,B.e,B.n,r,B.i,r,0,A.a([D.bro,B.ad,new A.aO(1,B.P,A.d(p[v],r,r,r,r,r,D.e_M,r,r,r),r)],w),r),r))
B.c.v(x,n)}p=o.db
if(p.length!==0){n=A.d("Temas para estudar depois",r,r,r,r,r,E.cI,r,r,r)
l=A.a([],w)
for(u=p.length,v=0;v<p.length;p.length===u||(0,A.I)(p),++v){t=new A.ap(999,999)
s=new A.as(F.ew,1,B.D,-1)
l.push(A.r(r,A.d(p[v],r,r,r,r,r,H.o1,r,r,r),B.h,r,r,new A.u(B.y,r,new A.bq(s,s,s,s),new A.ay(t,t,t,t),r,r,B.k),r,r,r,r,I.h3,r,r,r))}B.c.v(x,A.a([B.z,new A.C(B.bk,n,r),A.cv(B.az,l,B.aM,r,8,8),B.X,D.em9],w))}p=o.e
if(p.length!==0)B.c.v(x,A.a([B.d1,new A.C(B.bk,A.d("Sinopse",r,r,r,r,r,E.cI,r,r,r),r),A.d(p,r,r,r,r,r,D.dZZ,r,r,r)],w))
x.push(B.d1)
x.push(new A.C(B.bk,A.d("Onde assistir",r,r,r,r,r,E.cI,r,r,r),r))
p=o.cx
x.push(A.d(p.length===0?"Disponibilidade no Brasil ainda n\xe3o confirmada para esta obra.":new A.ab(p,new C.c1f(),A.a2(p).i("ab<1,c>")).a3(0," \xb7 "),r,r,r,r,r,D.TH,r,r,r))
x.push(B.d1)
p=A.p(18)
x.push(A.r(r,D.eaf,B.h,r,r,new A.u(B.y,r,A.ah(F.ew,1),p,r,r,B.k),r,r,r,r,B.ac,r,r,r))
x.push(B.aE)
x.push(A.by(r,!0,r,A.cL(r,A.r(r,D.dHk,B.h,r,r,new A.u(B.o,r,r,A.p(999),r,r,B.k),r,r,r,r,B.i8,r,r,r),B.G,!1,D.f47,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.c1g(this.a,o),r,r,r,r,r,r,r,r,r,r,!1,B.aJ),!1,r,r,r,!1,r,!1,r,r,r,r,r,r,r,r,r,r,r,"Compartilhar "+m,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.a6,r))
return A.r(r,A.bo(!0,r,x,e,r,D.b4M,r,r,B.B,!1),B.h,r,r,D.aJS,r,r,D.f9Q,r,r,r,r,r)},
$S:412}
C.c1e.prototype={
$0(){return A.ad(this.a,!1).bZ()},
$S:0}
C.c1f.prototype={
$1(d){return d.a+" ("+d.gaao().toLowerCase()+")"},
$S:z+1}
C.c1g.prototype={
$0(){return this.a.BC(this.b)},
$S:0}
C.c1l.prototype={
$1(d){return new C.a1R(this.b,this.a.a,null)},
$S:z+18}
C.c1o.prototype={
$1(d){return B.b.aN(B.m.n(d),2,"0")},
$S:32}
C.c1p.prototype={
$0(){var x=this.b,w=x.z
x=w.length!==0?w:"https://br.justwatch.com/br/busca?q="+A.hH(1,B.b.q(x.c),B.aU,!0)
return this.a.G5(x,"N\xe3o foi poss\xedvel abrir a busca de onde assistir agora.")},
$S:0}
C.c1q.prototype={
$0(){var x=this.b,w=this.c
return this.a.G5(x.c3Y(w.c,w.z),"N\xe3o foi poss\xedvel abrir "+x.a+" agora.")},
$S:0}
C.c1k.prototype={
$3(d,e,f){return D.a3z},
$S:121}
C.c1m.prototype={
$0(){return this.a.$1(this.b+1)},
$S:0}
C.c1n.prototype={
$0(){return this.a.$1(this.b-1)},
$S:0}
C.cvW.prototype={
$3(d,e,f){var x=null,w=B.l.U(e,0,1)
return A.fC(A.hl(A.hQ(B.x,f,x,0.92+0.08*e,x,x),new A.v(0,36*(1-e))),x,w)},
$S:73}
C.cvX.prototype={
$0(){A.ad(this.a,!1).aH(!1)
return null},
$S:0}
C.cvY.prototype={
$0(){A.ad(this.a,!1).aH(!0)
return null},
$S:0};(function installTearOffs(){var x=a._static_1
x(C,"ecF","esX",19)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bY,[C.dB_,C.dB0,C.dCp,C.brI,C.brJ,C.brK,C.blX,C.dO0,C.dIq,C.dN0,C.dN2,C.dN3,C.dN4,C.dN5,C.dN6,C.dN7,C.dN8,C.dN9,C.dNa,C.d_T,C.d_K,C.d_L,C.d_s,C.d_A,C.d_B,C.d_D,C.d_I,C.d_q,C.d_p,C.d_n,C.d_J,C.d_y,C.d_m,C.d_h,C.d_j,C.dBW,C.dBV,C.c1t,C.c1B,C.c1C,C.c1D,C.c1G,C.c1r,C.c1i,C.c1f,C.c1l,C.c1o,C.c1k,C.cvW])
x(A.Q,[C.uJ,C.CU,C.fI,C.oE])
x(A.cK,[C.dCn,C.dCo,C.dAr,C.dAs,C.dNb,C.dN1,C.d_r,C.d_M,C.d_O,C.d_N,C.d_l,C.d_i,C.d_k,C.d_f,C.c1y,C.c1x,C.c1h])
w(C.yq,A.fg)
x(A.ck,[C.blY,C.dAt,C.d_t,C.d_C,C.d_G,C.d_E,C.d_F,C.d_H,C.d_v,C.d_o,C.d_R,C.d_Q,C.d_S,C.d_P,C.d_x,C.d_g,C.d_e,C.d_d,C.d_u,C.d_w,C.d_z,C.c1j,C.c1v,C.c1u,C.c1z,C.c1s,C.c1A,C.c1E,C.c1F,C.c1w,C.c1e,C.c1g,C.c1p,C.c1q,C.c1m,C.c1n,C.cvX,C.cvY])
x(A.X,[C.Kq,C.Sa])
x(A.a7,[C.aUo,C.aJl])
x(A.a_,[C.afE,C.a1R])})()
A.bF(b.typeUniverse,JSON.parse('{"Sa":{"X":[],"m":[]},"a1R":{"a_":[],"m":[]},"Kq":{"X":[],"m":[]},"aUo":{"a7":["Kq"]},"afE":{"a_":[],"m":[]},"aJl":{"a7":["Sa"]}}'))
var y=(function rtii(){var x=A.K
return{w:x("a3<c,c>"),V:x("q<CU>"),W:x("q<F>"),T:x("q<a9<bH>>"),M:x("q<a9<~>>"),Z:x("q<fI>"),X:x("q<+(c,L<fI>)>"),y:x("q<uJ>"),s:x("q<c>"),p:x("q<m>"),r:x("q<pX>"),j:x("L<@>"),L:x("L<o>"),I:x("aU<c,oE>"),Y:x("aU<c,V<c,@>>"),P:x("V<c,@>"),f:x("V<@,@>"),E:x("ab<+(c,L<fI>),c>"),G:x("oE"),l:x("d5"),b:x("bH"),K:x("Q"),d:x("fI"),N:x("c"),m:x("li<c>"),t:x("aZ<U>"),O:x("z<c>"),_:x("R<+(c,L<fI>)>"),a:x("bC<pu?>"),J:x("aT<pu?>"),q:x("fl"),v:x("A"),i:x("U"),z:x("@"),S:x("o"),n:x("pu?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aAE=new A.f_(0,-0.25)
D.Vz=new A.f_(0.55,-0.25)
D.aIt=new A.u(Ao.xE,null,null,B.f3,A8.ve,null,B.k)
D.aJS=new A.u(B.y,null,null,B.jD,null,null,B.k)
D.aRq=new A.F(1,0.10980392156862745,0.07058823529411765,0.023529411764705882,B.q)
D.aRs=new A.F(1,0.0392156862745098,0.06274509803921569,0.1411764705882353,B.q)
D.aRu=new A.F(1,0.12156862745098039,0.0392156862745098,0.054901960784313725,B.q)
D.aSF=new A.F(1,0.023529411764705882,0.09411764705882353,0.08627450980392157,B.q)
D.aSQ=new A.F(1,1,0.4196078431372549,0.5411764705882353,B.q)
D.aVP=new A.F(1,0.44313725490196076,0.24705882352941178,0.07058823529411765,B.q)
D.aSU=new A.F(1,0.16470588235294117,0.023529411764705882,0.050980392156862744,B.q)
D.aWT=new A.fX(D.aSU,!0,null,null)
D.a3d=new A.a4(B.Ek,40,B.c7,null,null,null)
D.e8M=new A.E("Nada aqui ainda. Descubra uma obra e marque Quero ver, Assistindo ou J\xe1 vi.",null,P.AF,B.I,null,null,null,null,null,null,null)
D.cye=x([D.a3d,B.X,D.e8M],y.p)
D.aX6=new A.ea(B.B,B.d,B.e,B.j,null,B.i,null,0,D.cye,null)
D.b1Q=new A.O(0,0,22,0)
D.b1Y=new A.O(0,12,0,48)
D.b3X=new A.O(18,13,18,13)
D.b4M=new A.O(22,12,22,40)
D.b5E=new A.O(7,4,7,4)
D.b5O=new A.O(8,5,8,5)
D.eng=new A.E("Filmes, em segundos",null,N.dI,null,null,null,B.w,null,2,null,null)
D.ekg=new A.E("Busque por t\xedtulo, s\xe9rie ou tema jur\xeddico",null,Q.Uj,null,null,null,B.w,null,2,null,null)
D.cub=x([D.eng,B.aF,D.ekg],y.p)
D.aXb=new A.ea(B.B,B.d,B.e,B.n,null,B.i,null,0,D.cub,null)
D.b6X=new A.aO(1,B.P,D.aXb,null)
D.bps=new A.a4(Ac.hr,20,B.f,null,null,null)
D.bpA=new A.a4(S.e8,20,B.o,null,null,null)
D.bpV=new A.a4(R.hP,13,B.ai,null,null,null)
D.bq7=new A.a4(As.nw,null,B.f,null,null,null)
D.bqe=new A.a4(B.cS,20,B.c7,null,null,null)
D.bro=new A.a4(S.e8,21,B.o,null,null,null)
D.brI=new A.a4(A0.O7,null,B.f,null,null,null)
D.a3p=new A.a4(B.jR,34,B.c7,null,null,null)
D.btb=new A.a4(B.dw,38,B.f,null,null,null)
D.bny=new A.af(61807,"MaterialIcons",!1)
D.a3z=new A.a4(D.bny,28,B.o,null,null,null)
D.aWp=new A.F(1,0.996078431372549,0.792156862745098,0.792156862745098,B.q)
D.bu7=new A.a4(B.c1,22,D.aWp,null,null,null)
D.bx1=new A.a4(V.mg,null,B.f,null,null,null)
D.c5y=x(["Android","Apple","Web"],y.s)
D.wj=new C.yq(0,"nenhum")
D.A7=new C.yq(1,"quero")
D.wk=new C.yq(2,"assistindo")
D.A8=new C.yq(3,"visto")
D.a9p=x([D.wj,D.A7,D.wk,D.A8],A.K("q<yq>"))
D.a8n=x(["Tribunal do J\xfari"],y.s)
D.h6=x([],y.V)
D.hu=x([],y.y)
D.d8Y=new C.fI("reserva-12-homens","movie","12 Homens e uma Senten\xe7a","","","1957","https://image.tmdb.org/t/p/w500/hKEWugvbTwi1Dt6NFbXi2ZZI2uK.jpg","https://image.tmdb.org/t/p/w780/hKEWugvbTwi1Dt6NFbXi2ZZI2uK.jpg","","D\xfavida razo\xe1vel e argumenta\xe7\xe3o no j\xfari.","","",8.5,0,B.t,D.a8n,B.t,D.h6,D.hu,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.c2U=x(["Direito Militar"],y.s)
D.d93=new C.fI("reserva-questao-honra","movie","Quest\xe3o de Honra","","","1992","https://image.tmdb.org/t/p/w500/rLOk4z9zL1tTukIYV56P94aZXKk.jpg","https://image.tmdb.org/t/p/w780/rLOk4z9zL1tTukIYV56P94aZXKk.jpg","","Interrogat\xf3rio, hierarquia e prova.","","",7.7,0,B.t,D.c2U,B.t,D.h6,D.hu,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.clW=x(["Direito Ambiental"],y.s)
D.d96=new C.fI("reserva-erin","movie","Erin Brockovich","","","2000","https://image.tmdb.org/t/p/w500/eMs20iUQyZVs05Ck7Q0LNnRsstr.jpg","https://image.tmdb.org/t/p/w780/eMs20iUQyZVs05Ck7Q0LNnRsstr.jpg","","Investiga\xe7\xe3o e a\xe7\xe3o coletiva.","","",7.5,0,B.t,D.clW,B.t,D.h6,D.hu,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.Qv=x(["Direitos Humanos"],y.s)
D.d8Z=new C.fI("reserva-nuremberg","movie","Julgamento em Nuremberg","","","1961","https://image.tmdb.org/t/p/w500/b6vYatvui1EXeFYfpDX4rcbueuP.jpg","https://image.tmdb.org/t/p/w780/b6vYatvui1EXeFYfpDX4rcbueuP.jpg","","Responsabilidade de ju\xedzes e Estado.","","",8.2,0,B.t,D.Qv,B.t,D.h6,D.hu,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.Pg=x(["Advocacia"],y.s)
D.d8T=new C.fI("reserva-saul","tv","Better Call Saul","","","2015","https://image.tmdb.org/t/p/w500/fC2HDm5t0kHl7mTm7jxMR31b7by.jpg","https://image.tmdb.org/t/p/w780/fC2HDm5t0kHl7mTm7jxMR31b7by.jpg","","\xc9tica, capta\xe7\xe3o e queda de um advogado.","","",8.7,0,B.t,D.Pg,B.t,D.h6,D.hu,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.d8U=new C.fI("reserva-suits","tv","Suits","","","2011","https://image.tmdb.org/t/p/w500/rV15ooTsZrGyfHCwY1VmU4wRNrL.jpg","https://image.tmdb.org/t/p/w780/rV15ooTsZrGyfHCwY1VmU4wRNrL.jpg","","Negocia\xe7\xe3o e estrat\xe9gia em escrit\xf3rio.","","",8.2,0,B.t,D.Pg,B.t,D.h6,D.hu,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.c3g=x(["Crime Organizado"],y.s)
D.d90=new C.fI("reserva-poderoso","movie","O Poderoso Chef\xe3o","","","1972","https://image.tmdb.org/t/p/w500/7AVzq5kRt6reBH4fJMi2tLivx9H.jpg","https://image.tmdb.org/t/p/w780/7AVzq5kRt6reBH4fJMi2tLivx9H.jpg","","Poder, fam\xedlia e Estado paralelo.","","",8.7,0,B.t,D.c3g,B.t,D.h6,D.hu,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.d97=new C.fI("reserva-advogado-diabo","movie","O Advogado do Diabo","","","1997","https://image.tmdb.org/t/p/w500/g3qav44s4d26hGWYkaGUt6rGAtm.jpg","https://image.tmdb.org/t/p/w780/g3qav44s4d26hGWYkaGUt6rGAtm.jpg","","Ambi\xe7\xe3o e \xe9tica profissional.","","",7.5,0,B.t,D.Pg,B.t,D.h6,D.hu,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.d95=new C.fI("reserva-filadelfia","movie","Filad\xe9lfia","","","1993","https://image.tmdb.org/t/p/w500/jhWEZEcR639aNiNdGvIhjc8JLHP.jpg","https://image.tmdb.org/t/p/w780/jhWEZEcR639aNiNdGvIhjc8JLHP.jpg","","Discrimina\xe7\xe3o e acesso \xe0 Justi\xe7a.","","",7.9,0,B.t,D.Qv,B.t,D.h6,D.hu,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.d92=new C.fI("reserva-matar-passaro","movie","O Sol \xe9 para Todos","","","1962","https://image.tmdb.org/t/p/w500/o5icF9TCe8Ld5bWy19rPwsNyLLv.jpg","https://image.tmdb.org/t/p/w780/o5icF9TCe8Ld5bWy19rPwsNyLLv.jpg","","Defesa, preconceito e devido processo.","","",8.3,0,B.t,D.a8n,B.t,D.h6,D.hu,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.d8V=new C.fI("reserva-how-get-away","tv","How to Get Away with Murder","","","2014","https://image.tmdb.org/t/p/w500/llEtOsaRoVoNN0dtsYenAvelNxX.jpg","https://image.tmdb.org/t/p/w780/llEtOsaRoVoNN0dtsYenAvelNxX.jpg","","Prova, defesa criminal e reviravoltas.","","",7.7,0,B.t,A_.Fw,B.t,D.h6,D.hu,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.d8X=new C.fI("reserva-law-order","tv","Law & Order","","","1990","https://image.tmdb.org/t/p/w500/jfzUd2PFv66J7cMnTMdUVu7dacE.jpg","https://image.tmdb.org/t/p/w780/jfzUd2PFv66J7cMnTMdUVu7dacE.jpg","","Investiga\xe7\xe3o e acusa\xe7\xe3o epis\xf3dio a epis\xf3dio.","","",7.8,0,B.t,A_.Fw,B.t,D.h6,D.hu,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.cb6=x(["Responsabilidade Civil"],y.s)
D.d9_=new C.fI("reserva-veredito","movie","O Veredito","","","1982","https://image.tmdb.org/t/p/w500/m3DdNJZfBcsTiFe0SwsLChWavrG.jpg","https://image.tmdb.org/t/p/w780/m3DdNJZfBcsTiFe0SwsLChWavrG.jpg","","Erro m\xe9dico e reconstru\xe7\xe3o de um advogado.","","",7.7,0,B.t,D.cb6,B.t,D.h6,D.hu,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.ckJ=x(["Direito Empresarial"],y.s)
D.d94=new C.fI("reserva-rede-social","movie","A Rede Social","","","2010","https://image.tmdb.org/t/p/w500/ArX2aYf4qlZJRw9ML2HqVOobkDS.jpg","https://image.tmdb.org/t/p/w780/ArX2aYf4qlZJRw9ML2HqVOobkDS.jpg","","Sociedade, contratos e propriedade intelectual.","","",7.4,0,B.t,D.ckJ,B.t,D.h6,D.hu,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.c3l=x(["Direito Financeiro"],y.s)
D.d8W=new C.fI("reserva-grande-aposta","movie","A Grande Aposta","","","2015","https://image.tmdb.org/t/p/w500/isuQWbJPbjybBEWdcCaBUPmU0XO.jpg","https://image.tmdb.org/t/p/w780/isuQWbJPbjybBEWdcCaBUPmU0XO.jpg","","Mercado, regula\xe7\xe3o e crise de 2008.","","",7.4,0,B.t,D.c3l,B.t,D.h6,D.hu,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.clz=x(["Sistema Prisional"],y.s)
D.d91=new C.fI("reserva-carandiru","movie","Carandiru","","","2003","https://image.tmdb.org/t/p/w500/bkq8RsbCb7ugW0ZmsD8SYEvQWSp.jpg","https://image.tmdb.org/t/p/w780/bkq8RsbCb7ugW0ZmsD8SYEvQWSp.jpg","","Pris\xe3o brasileira e direitos do preso.","","",7.6,0,B.t,D.clz,B.t,D.h6,D.hu,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.cid=x(["Seguran\xe7a P\xfablica"],y.s)
D.d8S=new C.fI("reserva-tropa","movie","Tropa de Elite","","","2007","https://image.tmdb.org/t/p/w500/9why6lawCQ61LBH4mf6Qob7ifc5.jpg","https://image.tmdb.org/t/p/w780/9why6lawCQ61LBH4mf6Qob7ifc5.jpg","","Pol\xedcia, corrup\xe7\xe3o e Estado.","","",8,0,B.t,D.cid,B.t,D.h6,D.hu,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.d8R=new C.fI("reserva-central","movie","Central do Brasil","","","1998","https://image.tmdb.org/t/p/w500/mxPuOyRJQbfopmXxHrY8d5lrMlK.jpg","https://image.tmdb.org/t/p/w780/mxPuOyRJQbfopmXxHrY8d5lrMlK.jpg","","Brasil profundo, cartas e dignidade.","","",8.2,0,B.t,D.Qv,B.t,D.h6,D.hu,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.PB=x([D.d8Y,D.d93,D.d96,D.d8Z,D.d8T,D.d8U,D.d90,D.d97,D.d95,D.d92,D.d8V,D.d8X,D.d9_,D.d94,D.d8W,D.d91,D.d8S,D.d8R],y.Z)
D.dxp=new A.Y("filmes","Filmes")
D.dvf=new A.Y("series","S\xe9ries")
D.dyP=new A.Y("docs","Document\xe1rios")
D.co0=x([Ad.rP,D.dxp,D.dvf,D.dyP],A.K("q<+(c,c)>"))
D.aSP=new A.F(0.5490196078431373,0.9019607843137255,0.09803921568627451,0.25882352941176473,B.q)
D.dLx=new A.eI(D.aSP,B.N,14)
D.cQw=x([D.dLx],A.K("q<eI>"))
D.d7R={flatrate:0,assinatura:1,streaming:2,incluido:3,free:4,gratis:5,ads:6,anuncios:7,rent:8,aluguel:9,buy:10,compra:11}
D.akF=new A.a3(D.d7R,["assinatura","assinatura","assinatura","assinatura","gratis","gratis","anuncios","anuncios","aluguel","aluguel","compra","compra"],y.w)
D.d7O={assinatura:0,gratis:1,anuncios:2,aluguel:3,compra:4}
D.akV=new A.a3(D.d7O,[0,1,2,3,4],A.K("a3<c,o>"))
D.Rn={"12 Homens e uma Senten\xe7a":0,"Quest\xe3o de Honra":1,"Erin Brockovich":2,"Julgamento em Nuremberg":3,"Better Call Saul":4,Suits:5,"O Poderoso Chef\xe3o":6,"O Advogado do Diabo":7,"Filad\xe9lfia":8,"O Sol \xe9 para Todos":9,"How to Get Away with Murder":10,"Law & Order":11,"O Veredito":12,"A Rede Social":13,"A Grande Aposta":14,Carandiru:15,"Tropa de Elite":16,"Central do Brasil":17}
D.d_v=new A.a3(D.Rn,["Um jurado obriga os outros onze a olhar a prova de novo, sem pressa e sem preconceito. Para quem estuda Direito, \xe9 uma aula viva de d\xfavida razo\xe1vel, \xf4nus da prova e argumenta\xe7\xe3o: uma condena\xe7\xe3o n\xe3o pode nascer de impress\xe3o, precisa resistir a perguntas s\xe9rias. Repare como cada certeza inicial cai quando algu\xe9m pergunta de onde ela veio, como a testemunha \xe9 testada sem gritaria e como o grupo separa fato, infer\xeancia e antipatia pelo r\xe9u. \xc9 o filme para assistir antes de estudar Tribunal do J\xfari, prova penal e sustenta\xe7\xe3o oral, porque mostra que convencer n\xe3o \xe9 falar mais alto, \xe9 desmontar a d\xfavida ponto a ponto.","Um advogado militar precisa provar que uma ordem ilegal, vinda de cima, causou a morte de um soldado. A obra mostra interrogat\xf3rio, hierarquia, lealdade e o limite entre obedecer e cometer crime. Para o estudante, o ganho est\xe1 em ver como uma tese se constr\xf3i: primeiro o acordo f\xe1cil, depois a prova que n\xe3o fecha, depois a pergunta certa na hora certa diante da testemunha mais poderosa da sala. Ajuda em Direito Militar, Direito Penal e processo, e ensina que autoridade n\xe3o substitui prova, nem ordem de superior apaga responsabilidade.","Uma assistente sem diploma de Direito investiga contamina\xe7\xe3o de \xe1gua e junta centenas de fam\xedlias contra uma empresa poderosa. Mostra que caso grande come\xe7a com documento, visita, escuta e prova bem organizada. Para quem estuda, \xe9 a parte que a faculdade quase n\xe3o mostra: ir at\xe9 a pessoa, ouvir a hist\xf3ria inteira, cruzar prontu\xe1rio, endere\xe7o e data, e transformar sofrimento solto em prova que um juiz consegue ler. Fortalece responsabilidade civil, Direito Ambiental e a\xe7\xe3o coletiva, e ensina que confian\xe7a do cliente tamb\xe9m \xe9 t\xe9cnica de trabalho.","Ju\xedzes que serviram a um regime criminoso s\xe3o julgados depois da guerra. A pergunta central continua atual: obedecer \xe0 lei injusta protege quem participou da injusti\xe7a? Para o estudante de Direito, \xe9 o filme que obriga a pensar al\xe9m do artigo decorado, porque coloca frente a frente legalidade, consci\xeancia, Direitos Humanos e responsabilidade do Estado. Repare nos argumentos da defesa, que s\xe3o tecnicamente bons, e em como a acusa\xe7\xe3o responde sem apelar s\xf3 para emo\xe7\xe3o. Ajuda em Direito Internacional, justi\xe7a de transi\xe7\xe3o e argumenta\xe7\xe3o moral com base jur\xeddica.","A queda lenta de Jimmy McGill mostra como pequenas concess\xf5es viram fraude, capta\xe7\xe3o indevida e crime. \xc9 estudo de \xe9tica profissional sem discurso pronto, epis\xf3dio ap\xf3s epis\xf3dio. Para o estudante, vale porque ningu\xe9m acorda um dia decidindo virar criminoso: a s\xe9rie mostra a desculpa de cada passo, o cliente que n\xe3o devia aceitar, o atalho que parece inofensivo e o pre\xe7o que chega depois. Ajuda no Estatuto da OAB, em conflito de interesse e em processo penal, e treina o olhar para reconhecer o momento exato em que a linha foi cruzada.","Negocia\xe7\xe3o, estrat\xe9gia e bastidores de um grande escrit\xf3rio, com o risco permanente de um segredo destruir carreiras. Ajuda a ver Direito Empresarial como jogo de prova, prazo, reputa\xe7\xe3o e acordo. Para o estudante, o valor est\xe1 menos no glamour e mais no m\xe9todo: preparar a reuni\xe3o, conhecer o documento do outro lado, saber o que n\xe3o revelar e perceber quando o acordo vale mais que a vit\xf3ria no tribunal. Tamb\xe9m serve de alerta, porque o segredo da dupla \xe9 exerc\xedcio ilegal da profiss\xe3o, e a s\xe9rie mostra o custo de sustentar uma mentira profissional.","Uma fam\xedlia criminosa funciona como Estado paralelo, com regra, puni\xe7\xe3o e lealdade pr\xf3prias. Para o estudante, ajuda a entender crime organizado, poder informal e por que institui\xe7\xe3o fraca abre espa\xe7o para m\xe1fia. Repare que a fam\xedlia vende prote\xe7\xe3o, resolve disputa e cobra obedi\xeancia, exatamente o que o Estado deveria fazer e n\xe3o faz. Isso rende estudo s\xe9rio de Direito Penal, corrup\xe7\xe3o e sociologia jur\xeddica, e treina a leitura de estrutura criminosa: quem manda, quem executa, quem lava o dinheiro e quem protege de fora.","Um advogado talentoso troca \xe9tica por vit\xf3ria, dinheiro e vaidade. A obra \xe9 um alerta direto para quem vai advogar: ganhar a qualquer custo pode custar cliente, fam\xedlia e a pr\xf3pria consci\xeancia. Para o estudante, repare na sequ\xeancia das concess\xf5es: primeiro defender quem ele sabe que \xe9 culpado usando truque, depois aceitar o cliente que n\xe3o devia, depois chamar vaidade de ambi\xe7\xe3o saud\xe1vel. Ajuda no Estatuto da OAB, na defesa criminal e na responsabilidade do advogado, e deixa a pergunta que todo profissional deveria fazer antes de aceitar um caso.","Um advogado demitido por preconceito processa o escrit\xf3rio e precisa provar discrimina\xe7\xe3o diante de um j\xfari tamb\xe9m cheio de preconceitos. \xc9 aula de igualdade, prova e coragem profissional. Para o estudante, o ponto forte \xe9 ver como se prova o que ningu\xe9m admite: documento, compara\xe7\xe3o com colegas, contradi\xe7\xe3o de testemunha e a coragem de sustentar a tese diante de quem j\xe1 decidiu contra. Fortalece Direito Constitucional, Direito do Trabalho e acesso \xe0 Justi\xe7a, e treina empatia sem perder a t\xe9cnica.","Atticus Finch defende um homem negro acusado injustamente em uma cidade racista. Mostra devido processo, presun\xe7\xe3o de inoc\xeancia e o dever de defender mesmo quando a multid\xe3o j\xe1 condenou. Para o estudante, \xe9 a defesa t\xe9cnica feita com calma: pergunta curta, prova confrontada, testemunha desmontada sem humilhar, e a coragem de perder sabendo que fez o trabalho certo. Ajuda em presun\xe7\xe3o de inoc\xeancia, Tribunal do J\xfari e Direitos Humanos, e ensina que o advogado n\xe3o defende s\xf3 o cliente, defende o processo inteiro.","Uma professora de Direito Penal usa casos reais e segredos perigosos para ensinar defesa criminal. Mostra prova, estrat\xe9gia e o pre\xe7o de cruzar a linha entre defender e encobrir. Para o estudante, vale pelo racioc\xednio de caso: \xe1libi, contradi\xe7\xe3o, prova que falta e a pergunta que muda o rumo do julgamento. Mas assista com olhar cr\xedtico, porque a s\xe9rie romantiza atalho ilegal, e justamente a\xed est\xe1 o estudo: separar a t\xe9cnica de defesa, que \xe9 leg\xedtima, do encobrimento, que \xe9 crime. Ajuda em Direito Penal, processo penal e \xe9tica profissional.","Cada epis\xf3dio separa investiga\xe7\xe3o policial e acusa\xe7\xe3o no tribunal. \xc9 uma forma r\xe1pida de ver inqu\xe9rito, den\xfancia, prova, acordo e julgamento funcionando em sequ\xeancia. Para o estudante, o formato \xe9 o professor: metade do epis\xf3dio mostra como a prova nasce e pode nascer errada, a outra metade mostra o que sobra dela diante do juiz. Ajuda a separar os pap\xe9is de pol\xedcia, Minist\xe9rio P\xfablico, defesa e juiz, e treina leitura de caso sem se apaixonar pela primeira vers\xe3o dos fatos. \xd3timo para revisar processo penal em epis\xf3dios curtos.","Um advogado em decad\xeancia enfrenta um caso de erro m\xe9dico contra institui\xe7\xe3o poderosa. Mostra responsabilidade civil, prova pericial e reconstru\xe7\xe3o profissional sem romantizar a advocacia. Para o estudante, repare no trabalho invis\xedvel: achar a testemunha certa, preparar o perito, aguentar a press\xe3o pelo acordo e decidir quando o julgamento vale o risco para o cliente. Ajuda em responsabilidade civil, indeniza\xe7\xe3o e prova pericial, e ensina que reputa\xe7\xe3o profissional se reconstr\xf3i com preparo, n\xe3o com discurso.","A cria\xe7\xe3o do Facebook vira disputa por sociedade, ideia, contrato e dinheiro. Para estudante, \xe9 mapa pr\xe1tico de Direito Empresarial, propriedade intelectual e prova de autoria. Repare como tudo que n\xe3o foi escrito vira briga depois: quem era s\xf3cio, de quem era a ideia, o que foi prometido numa conversa. Ajuda em contratos, sociedade e propriedade intelectual, e deixa a li\xe7\xe3o mais \xfatil da advocacia preventiva: acordo bom \xe9 acordo escrito antes do dinheiro aparecer.","Poucas pessoas enxergam a fraude do mercado imobili\xe1rio antes da crise de 2008. Mostra regula\xe7\xe3o fraca, incentivo perverso e como documento financeiro esconde risco. Para o estudante de Direito, o ganho \xe9 entender que fraude grande raramente \xe9 um vil\xe3o s\xf3: \xe9 regra mal feita, fiscal que n\xe3o fiscaliza, banco que lucra com o risco dos outros e contrato que ningu\xe9m l\xea. Ajuda em Direito Financeiro, regula\xe7\xe3o e responsabilidade, e treina leitura cr\xedtica de documento t\xe9cnico, habilidade que serve em qualquer \xe1rea.","A vida dentro do pres\xeddio e o massacre de 1992 mostram o sistema prisional brasileiro sem maquiagem. Ajuda a estudar direitos do preso, viol\xeancia estatal e fal\xeancia da pena. Para o estudante, \xe9 o encontro entre a lei de execu\xe7\xe3o penal e a realidade: o que a norma promete em sa\xfade, dignidade e ressocializa\xe7\xe3o, e o que a superlota\xe7\xe3o entrega. Fortalece execu\xe7\xe3o penal, Direitos Humanos e responsabilidade do Estado, e treina o olhar humano sem perder o rigor jur\xeddico ao analisar um massacre cometido por agentes p\xfablicos.","Pol\xedcia, corrup\xe7\xe3o, tr\xe1fico e press\xe3o pol\xedtica se misturam no Rio de Janeiro. A obra ajuda a discutir seguran\xe7a p\xfablica, abuso de autoridade e limite da for\xe7a do Estado. Para o estudante, o estudo est\xe1 em separar efic\xe1cia de legalidade: uma opera\xe7\xe3o pode funcionar e ainda assim violar direito, e \xe9 o Direito que diz onde a for\xe7a p\xfablica para. Ajuda em Direito Penal, abuso de autoridade e corrup\xe7\xe3o, e rende debate s\xe9rio sobre o que o Estado pode fazer em nome da ordem.","Uma ex-professora que escreve cartas para analfabetos atravessa o Brasil com um menino em busca do pai. Mostra dignidade, acesso a direitos e o Brasil que n\xe3o aparece no processo. Para o estudante, \xe9 o lembrete de que por tr\xe1s de cada peti\xe7\xe3o existe uma pessoa que muitas vezes nem consegue ler o que assinou. Ajuda em dignidade da pessoa humana, Direito de Fam\xedlia, crian\xe7a e adolescente e acesso \xe0 Justi\xe7a, e treina a escuta que nenhum c\xf3digo ensina."],y.w)
D.d_w=new A.a3(D.Rn,["Depois de um julgamento por homic\xeddio, doze jurados se re\xfanem para decidir se um jovem \xe9 culpado de matar o pai. Ao discutirem as provas, preconceitos, pressa e certezas fracas de cada um v\xeam \xe0 tona, e um \xfanico jurado obriga o grupo a olhar o caso de novo.","Um jovem advogado da Marinha, conhecido por fechar acordos, \xe9 designado para defender dois fuzileiros acusados de matar um colega. Ao lado de uma colega mais determinada, ele investiga a alega\xe7\xe3o de que os dois cumpriram uma ordem disciplinar n\xe3o oficial, colocando a conduta dos oficiais superiores sob suspeita.","Uma m\xe3e de tr\xeas filhos, em dificuldade financeira, consegue emprego em um escrit\xf3rio de advocacia e percebe registros m\xe9dicos ligados a moradores de uma cidade vizinha. Ao investigar, ela descobre uma poss\xedvel tentativa de uma grande empresa de esconder a contamina\xe7\xe3o que adoece a comunidade.","Em 1947, quatro ju\xedzes alem\xe3es que serviram ao regime nazista s\xe3o julgados por um tribunal militar por crimes contra a humanidade. O juiz presidente ouve testemunhas e provas enquanto acusa\xe7\xe3o e defesa debatem at\xe9 onde vai a responsabilidade de quem aplicou leis injustas.","Seis anos antes de conhecer Walter White, um advogado pequeno e endividado tenta sobreviver e encontrar seu lugar no mundo. Trabalhando ao lado de um homem que resolve problemas por fora da lei, ele come\xe7a a jornada que o transforma em advogado de criminosos.","Um jovem brilhante que abandonou a faculdade entra por acaso numa entrevista em um grande escrit\xf3rio de Nova York, fugindo de um neg\xf3cio de drogas que deu errado. Um advogado experiente, cansado dos formados convencionais, aposta nele, e os dois formam uma dupla improv\xe1vel no mundo jur\xeddico.","Uma poderosa fam\xedlia criminosa \xedtalo-americana atravessa lealdade, influ\xeancia e conflito na Nova York do p\xf3s-guerra. Depois que o patriarca sobrevive a um atentado, o filho mais novo assume a prote\xe7\xe3o da fam\xedlia e \xe9 puxado para o mundo que sempre tentou evitar.","Um advogado de defesa ambicioso da Fl\xf3rida aceita um cargo prestigiado em um escrit\xf3rio de Nova York, onde o sucesso vem com apostas cada vez maiores. Conforme a carreira decola, ele come\xe7a a suspeitar que o chefe tem um plano muito mais sombrio.","Um advogado demitido de um grande escrit\xf3rio por preconceito processa os antigos chefes e precisa provar a discrimina\xe7\xe3o diante de um j\xfari tamb\xe9m cheio de preconceitos. Ao lado dele, um advogado inicialmente relutante aprende a enxergar o caso e a pessoa por tr\xe1s do processo.","Numa pequena cidade do Alabama, duas crian\xe7as exploram a vizinhan\xe7a e se perguntam sobre um vizinho recluso. O pai delas, advogado vi\xfavo, assume a defesa de um homem negro acusado de um crime, expondo as crian\xe7as ao racismo e ao preconceito da cidade.","Um grupo ambicioso de estudantes de Direito e a brilhante e misteriosa professora de defesa criminal se envolvem numa trama de assassinato que amea\xe7a abalar a universidade e mudar a vida de todos.","Detetives investigam crimes graves, juntam provas e interrogam suspeitos at\xe9 a pris\xe3o. Depois, a promotoria prepara o caso para o tribunal, e as duas equipes enfrentam perguntas dif\xedceis sobre prova, responsabilidade e justi\xe7a em Nova York.","Um advogado em decad\xeancia recebe um caso de erro m\xe9dico que parecia destinado a um acordo fora do tribunal. Ao preparar o processo, ele decide levar a quest\xe3o ao j\xfari, buscando responsabilizar os culpados e reconstruir a pr\xf3pria reputa\xe7\xe3o.","Um estudante e programador de Harvard desenvolve uma ideia que cresce e vira uma rede social global. Com o sucesso v\xeam riqueza e influ\xeancia, mas tamb\xe9m complica\xe7\xf5es pessoais e jur\xeddicas, incluindo processos movidos por pessoas do passado dele.","Enquanto o mercado imobili\xe1rio dos Estados Unidos caminha para o colapso de 2008, alguns poucos de fora do sistema enxergam os sinais de alerta e apostam contra ele. As apostas atraem outros investidores e revelam por dentro o sistema financeiro \xe0 beira da crise.","Um m\xe9dico entra num pres\xeddio brasileiro superlotado para conduzir um programa de preven\xe7\xe3o \xe0 AIDS e come\xe7a a ouvir as hist\xf3rias dos presos. O dia a dia deles revela uma comunidade complexa, marcada por pobreza, crime, rela\xe7\xf5es, humor, doen\xe7a e tens\xe3o crescente atr\xe1s dos muros.","Com o Rio se preparando para a visita do papa em 1997, um capit\xe3o de uma unidade policial de elite recebe a miss\xe3o de reduzir o perigo dos traficantes numa favela pr\xf3xima. No meio da opera\xe7\xe3o, ele procura um sucessor, enquanto os recrutas enfrentam a press\xe3o de policiar uma cidade violenta e complexa.","Uma ex-professora que escreve cartas para quem n\xe3o sabe ler parte com um menino cuja m\xe3e morreu em busca do pai que ele nunca conheceu. A viagem pelo Brasil aproxima os dois companheiros improv\xe1veis."],y.w)
D.caP=x(["Treina argumenta\xe7\xe3o e escuta antes de concluir","Mostra d\xfavida razo\xe1vel funcionando na pr\xe1tica","Ajuda a separar fato, infer\xeancia e preconceito","\xd3timo para revisar Tribunal do J\xfari e prova penal"],y.s)
D.cdt=x(["Tribunal do J\xfari","D\xfavida razo\xe1vel","\xd4nus da prova","Argumenta\xe7\xe3o jur\xeddica"],y.s)
D.dAV=new A.aG("Um jurado obriga os outros onze a olhar a prova de novo, sem pressa e sem preconceito. Para quem estuda Direito, \xe9 uma aula viva de d\xfavida razo\xe1vel, \xf4nus da prova e argumenta\xe7\xe3o: uma condena\xe7\xe3o n\xe3o pode nascer de impress\xe3o, precisa resistir a perguntas s\xe9rias.",D.caP,D.cdt)
D.c8U=x(["Mostra como construir prova contra autoridade","Treina leitura de depoimento e contradi\xe7\xe3o","Ajuda em Direito Militar e Direito Penal","Ensina a sustentar tese sob press\xe3o"],y.s)
D.cAc=x(["Direito Militar","Obedi\xeancia hier\xe1rquica","Prova testemunhal","Interrogat\xf3rio"],y.s)
D.dCh=new A.aG("Um advogado militar precisa provar que uma ordem ilegal, vinda de cima, causou a morte de um soldado. A obra mostra interrogat\xf3rio, hierarquia, lealdade e o limite entre obedecer e cometer crime.",D.c8U,D.cAc)
D.cgX=x(["Mostra investiga\xe7\xe3o e coleta de prova","Ajuda em responsabilidade civil e ambiental","Ensina valor de ouvir cliente e comunidade","Mostra a\xe7\xe3o coletiva na pr\xe1tica"],y.s)
D.c5Q=x(["Direito Ambiental","Responsabilidade civil","A\xe7\xe3o coletiva","Prova documental"],y.s)
D.dAj=new A.aG("Uma assistente sem diploma de Direito investiga contamina\xe7\xe3o de \xe1gua e junta centenas de fam\xedlias contra uma empresa poderosa. Mostra que caso grande come\xe7a com documento, visita, escuta e prova bem organizada.",D.cgX,D.c5Q)
D.cGh=x(["Fortalece Direitos Humanos e Direito Internacional","Mostra responsabilidade de agentes do Estado","Ajuda a pensar lei injusta e consci\xeancia","Treina argumenta\xe7\xe3o moral com base jur\xeddica"],y.s)
D.cnT=x(["Direitos Humanos","Direito Internacional","Responsabilidade do Estado","Justi\xe7a de transi\xe7\xe3o"],y.s)
D.dBO=new A.aG("Ju\xedzes que serviram a um regime criminoso s\xe3o julgados depois da guerra. A pergunta central continua atual: obedecer \xe0 lei injusta protege quem participou da injusti\xe7a?",D.cGh,D.cnT)
D.coQ=x(["Mostra \xe9tica da advocacia em situa\xe7\xf5es reais","Ajuda a reconhecer conflito de interesse","Treina leitura de motiva\xe7\xe3o e consequ\xeancia","\xd3timo para Estatuto da OAB e processo penal"],y.s)
D.c7Y=x(["\xc9tica profissional","Estatuto da OAB","Capta\xe7\xe3o de clientela","Crime organizado"],y.s)
D.dAg=new A.aG("A queda lenta de Jimmy McGill mostra como pequenas concess\xf5es viram fraude, capta\xe7\xe3o indevida e crime. \xc9 estudo de \xe9tica profissional sem discurso pronto, epis\xf3dio ap\xf3s epis\xf3dio.",D.coQ,D.c7Y)
D.c9q=x(["Treina negocia\xe7\xe3o e leitura de risco","Mostra contratos e disputas empresariais","Ajuda em \xe9tica e exerc\xedcio ilegal da profiss\xe3o","Ensina import\xe2ncia de prepara\xe7\xe3o e documento"],y.s)
D.cGg=x(["Direito Empresarial","Negocia\xe7\xe3o","Contratos","\xc9tica profissional"],y.s)
D.dB0=new A.aG("Negocia\xe7\xe3o, estrat\xe9gia e bastidores de um grande escrit\xf3rio, com o risco permanente de um segredo destruir carreiras. Ajuda a ver Direito Empresarial como jogo de prova, prazo, reputa\xe7\xe3o e acordo.",D.c9q,D.cGg)
D.chI=x(["Ajuda em crime organizado e Direito Penal","Mostra poder, corrup\xe7\xe3o e Estado paralelo","Treina an\xe1lise de estrutura criminosa","\xd3timo para sociologia jur\xeddica"],y.s)
D.ceo=x(["Crime organizado","Corrup\xe7\xe3o","Estado e poder","Sociologia jur\xeddica"],y.s)
D.dCw=new A.aG("Uma fam\xedlia criminosa funciona como Estado paralelo, com regra, puni\xe7\xe3o e lealdade pr\xf3prias. Para o estudante, ajuda a entender crime organizado, poder informal e por que institui\xe7\xe3o fraca abre espa\xe7o para m\xe1fia.",D.chI,D.ceo)
D.crW=x(["Mostra limite \xe9tico da defesa","Ajuda em Estatuto da OAB e processo penal","Treina perceber manipula\xe7\xe3o e vaidade","Ensina que t\xe9cnica sem \xe9tica vira risco"],y.s)
D.cwQ=x(["\xc9tica profissional","Defesa criminal","Estatuto da OAB","Responsabilidade do advogado"],y.s)
D.dD1=new A.aG("Um advogado talentoso troca \xe9tica por vit\xf3ria, dinheiro e vaidade. A obra \xe9 um alerta direto para quem vai advogar: ganhar a qualquer custo pode custar cliente, fam\xedlia e a pr\xf3pria consci\xeancia.",D.crW,D.cwQ)
D.cQ6=x(["Fortalece Direito Constitucional e igualdade","Mostra prova de discrimina\xe7\xe3o no trabalho","Ajuda em Direito do Trabalho","Treina empatia e argumenta\xe7\xe3o em j\xfari"],y.s)
D.cyH=x(["Igualdade","Discrimina\xe7\xe3o","Direito do Trabalho","Acesso \xe0 Justi\xe7a"],y.s)
D.dBH=new A.aG("Um advogado demitido por preconceito processa o escrit\xf3rio e precisa provar discrimina\xe7\xe3o diante de um j\xfari tamb\xe9m cheio de preconceitos. \xc9 aula de igualdade, prova e coragem profissional.",D.cQ6,D.cyH)
D.cI_=x(["Ajuda em presun\xe7\xe3o de inoc\xeancia","Mostra racismo e erro judici\xe1rio","Treina defesa t\xe9cnica e humanidade","\xd3timo para Tribunal do J\xfari"],y.s)
D.c60=x(["Presun\xe7\xe3o de inoc\xeancia","Devido processo legal","Tribunal do J\xfari","Direitos Humanos"],y.s)
D.dCn=new A.aG("Atticus Finch defende um homem negro acusado injustamente em uma cidade racista. Mostra devido processo, presun\xe7\xe3o de inoc\xeancia e o dever de defender mesmo quando a multid\xe3o j\xe1 condenou.",D.cI_,D.c60)
D.c7y=x(["Treina racioc\xednio de defesa criminal","Mostra prova, \xe1libi e contradi\xe7\xe3o","Ajuda em processo penal","Alerta sobre \xe9tica e encobrimento"],y.s)
D.c8M=x(["Direito Penal","Processo Penal","Prova criminal","\xc9tica profissional"],y.s)
D.dAi=new A.aG("Uma professora de Direito Penal usa casos reais e segredos perigosos para ensinar defesa criminal. Mostra prova, estrat\xe9gia e o pre\xe7o de cruzar a linha entre defender e encobrir.",D.c7y,D.c8M)
D.ckM=x(["Mostra fluxo do processo penal","Ajuda a separar pol\xedcia, acusa\xe7\xe3o e juiz","Treina leitura de caso e prova","\xd3timo para revisar processo penal"],y.s)
D.cK2=x(["Processo Penal","Inqu\xe9rito policial","Minist\xe9rio P\xfablico","Julgamento"],y.s)
D.dBX=new A.aG("Cada epis\xf3dio separa investiga\xe7\xe3o policial e acusa\xe7\xe3o no tribunal. \xc9 uma forma r\xe1pida de ver inqu\xe9rito, den\xfancia, prova, acordo e julgamento funcionando em sequ\xeancia.",D.ckM,D.cK2)
D.c8g=x(["Ajuda em responsabilidade civil","Mostra prova pericial e erro m\xe9dico","Treina persist\xeancia e prepara\xe7\xe3o","Ensina peso de acordo contra julgamento"],y.s)
D.c9H=x(["Responsabilidade civil","Erro m\xe9dico","Prova pericial","Indeniza\xe7\xe3o"],y.s)
D.dBB=new A.aG("Um advogado em decad\xeancia enfrenta um caso de erro m\xe9dico contra institui\xe7\xe3o poderosa. Mostra responsabilidade civil, prova pericial e reconstru\xe7\xe3o profissional sem romantizar a advocacia.",D.c8g,D.c9H)
D.c_B=x(["Ajuda em sociedade e contratos","Mostra propriedade intelectual na pr\xe1tica","Treina leitura de conflito entre s\xf3cios","Ensina valor de acordo escrito"],y.s)
D.cce=x(["Direito Empresarial","Propriedade intelectual","Contratos","Sociedade"],y.s)
D.dBd=new A.aG("A cria\xe7\xe3o do Facebook vira disputa por sociedade, ideia, contrato e dinheiro. Para estudante, \xe9 mapa pr\xe1tico de Direito Empresarial, propriedade intelectual e prova de autoria.",D.c_B,D.cce)
D.cQa=x(["Ajuda em Direito Financeiro e regula\xe7\xe3o","Mostra fraude e conflito de interesse","Treina leitura cr\xedtica de mercado","Ensina impacto social de crise econ\xf4mica"],y.s)
D.c2r=x(["Direito Financeiro","Regula\xe7\xe3o","Fraude","Crise de 2008"],y.s)
D.dB6=new A.aG("Poucas pessoas enxergam a fraude do mercado imobili\xe1rio antes da crise de 2008. Mostra regula\xe7\xe3o fraca, incentivo perverso e como documento financeiro esconde risco.",D.cQa,D.c2r)
D.cGl=x(["Fortalece execu\xe7\xe3o penal e Direitos Humanos","Mostra realidade prisional brasileira","Ajuda em responsabilidade do Estado","Treina olhar humano sem perder rigor"],y.s)
D.c7t=x(["Execu\xe7\xe3o penal","Sistema prisional","Direitos Humanos","Responsabilidade do Estado"],y.s)
D.dA5=new A.aG("A vida dentro do pres\xeddio e o massacre de 1992 mostram o sistema prisional brasileiro sem maquiagem. Ajuda a estudar direitos do preso, viol\xeancia estatal e fal\xeancia da pena.",D.cGl,D.c7t)
D.ci3=x(["Ajuda em Direito Penal e seguran\xe7a p\xfablica","Mostra corrup\xe7\xe3o e abuso de autoridade","Treina debate sobre for\xe7a policial","Ensina separar efic\xe1cia de legalidade"],y.s)
D.cls=x(["Seguran\xe7a p\xfablica","Abuso de autoridade","Corrup\xe7\xe3o","Direito Penal"],y.s)
D.dBp=new A.aG("Pol\xedcia, corrup\xe7\xe3o, tr\xe1fico e press\xe3o pol\xedtica se misturam no Rio de Janeiro. A obra ajuda a discutir seguran\xe7a p\xfablica, abuso de autoridade e limite da for\xe7a do Estado.",D.ci3,D.cls)
D.ch3=x(["Fortalece Direitos Humanos e dignidade","Mostra acesso \xe0 Justi\xe7a fora do tribunal","Ajuda em Direito de Fam\xedlia e crian\xe7a","Treina empatia com realidade brasileira"],y.s)
D.ccG=x(["Dignidade da pessoa humana","Direito de Fam\xedlia","Crian\xe7a e adolescente","Acesso \xe0 Justi\xe7a"],y.s)
D.dAL=new A.aG("Uma ex-professora que escreve cartas para analfabetos atravessa o Brasil com um menino em busca do pai. Mostra dignidade, acesso a direitos e o Brasil que n\xe3o aparece no processo.",D.ch3,D.ccG)
D.d_x=new A.a3(D.Rn,[D.dAV,D.dCh,D.dAj,D.dBO,D.dAg,D.dB0,D.dCw,D.dD1,D.dBH,D.dCn,D.dAi,D.dBX,D.dBB,D.dBd,D.dB6,D.dA5,D.dBp,D.dAL],A.K("a3<c,+(c,L<c>,L<c>)>"))
D.d0c=new C.oE(D.A7,0,1,1,0)
D.d0d=new C.oE(D.wj,0,1,1,0)
D.d99=new A.v(0,1350)
D.aLa=new A.pg(!1,!1,B.o,!1,90,!0,!0,null)
D.dFI=new A.dM(D.aLa,null)
D.drq=new A.e0(0,0,0,0,null,null,D.dFI,null)
D.bpw=new A.a4(B.df,20,B.o,null,null,null)
D.drE=new A.e0(null,8,8,null,null,null,D.bpw,null)
D.c3W=x([B.qq,B.ke,B.ow],y.W)
D.bXH=new A.aY(B.a8,B.aD,B.Q,D.c3W,B.z5,null)
D.aID=new A.u(null,null,null,null,null,D.bXH,B.k)
D.b_v=new A.co(D.aID,B.aH,null,null)
D.drM=new A.e0(0,0,0,0,null,null,D.b_v,null)
D.dsi=new A.ap(42,42)
D.dsj=new A.ap(56,56)
D.Hn=new A.ag(0,0,1080,1350)
D.dFd=new A.ag(72,1085,1008,1197)
D.arv=new A.ag(72,1222,156,1306)
D.arw=new A.ag(72,150,502,795)
D.buo=new A.a4(Am.qW,20,B.f,null,null,null)
D.elc=new A.E("Ver tudo",null,Ab.c_,null,null,null,null,null,null,null,null)
D.ccW=x([D.buo,B.O,D.elc],y.p)
D.dH5=new A.aV(B.F,B.d,B.E,B.j,null,B.i,null,0,D.ccW,null)
D.bwT=new A.a4(V.mg,20,B.f,null,null,null)
D.ej2=new A.E("Compartilhar esta obra",null,N.dI,null,null,null,null,null,null,null,null)
D.cJO=x([D.bwT,B.ad,D.ej2],y.p)
D.dHk=new A.aV(B.F,B.am,B.e,B.j,null,B.i,null,0,D.cJO,null)
D.d5P={actor:0,actress:1,cast:2,elenco:3}
D.dKl=new A.c5(D.d5P,4,A.K("c5<c>"))
D.emi=new A.E("N\xe3o foi poss\xedvel gerar a imagem para compartilhar agora.",null,null,null,null,null,null,null,null,null,null)
D.dPD=new A.eg(D.emi,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.dVB=new A.t(!0,B.c7,null,null,null,null,11.5,null,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dWg=new A.t(!0,B.c7,null,null,null,null,null,null,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.TH=new A.t(!0,B.eU,null,null,null,null,null,null,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dXo=new A.t(!0,B.f,null,null,null,null,13,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dZZ=new A.t(!0,B.eU,null,null,null,null,null,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e_x=new A.t(!0,B.f,null,"PlayfairDisplay",null,null,15,B.p,B.bA,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e_M=new A.t(!0,B.eU,null,null,null,null,15.5,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e0R=new A.t(!0,B.f,null,"PlayfairDisplay",null,null,24,B.an,B.bA,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2O=new A.t(!0,B.eU,null,null,null,null,null,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3w=new A.t(!0,B.c7,null,null,null,null,12,null,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3B=new A.t(!0,B.f,null,"PlayfairDisplay",null,null,28,B.an,B.bA,null,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e4I=new A.t(!0,B.eU,null,null,null,null,16,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7D=new A.E("Pr\xe9via do compartilhamento",null,E.cI,null,null,null,null,null,null,null,null)
D.dX3=new A.t(!0,B.c7,null,null,null,null,null,null,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eaf=new A.E("Cuidado de estudante: filme e s\xe9rie dramatizam o Direito. Use a obra para entender o problema, a prova e o conflito, e confira a regra de verdade na lei e no material do aplicativo.",null,D.dX3,null,null,null,null,null,null,null,null)
D.dYr=new A.t(!0,B.c7,null,null,null,null,12,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eb5=new A.E("A disponibilidade pode mudar conforme o cat\xe1logo de cada servi\xe7o.",null,D.dYr,null,null,null,null,null,null,null,null)
D.eeJ=new A.E("\xc9 esta imagem que vai para a pessoa.",null,H.U1,null,null,null,null,null,null,null,null)
D.egr=new A.E("Filmes, em segundos",null,Q.U_,B.I,null,null,B.w,null,2,null,null)
D.e3q=new A.t(!0,B.ey,null,"PlayfairDisplay",null,null,12.5,null,B.bA,null,null,null,null,null,null,null,null,null,null,null,null,null,Z.Ph,null,null,null)
D.ekX=new A.E("Hist\xf3rias que ensinam Direito.",null,D.e3q,null,null,null,B.w,null,1,null,null)
D.dVZ=new A.t(!0,B.c7,null,null,null,null,null,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.em9=new A.E("Depois de assistir, abra cada tema no aplicativo e ligue a cena que voc\xea viu com a regra que voc\xea estudou. \xc9 assim que o filme vira revis\xe3o.",null,D.dVZ,null,null,null,null,null,null,null,null)
D.f47=new A.z("filmes-porque-compartilhar",y.O)
D.f5s=new A.z("filmes-porque-ver-tudo",y.O)
D.f5Y=new A.z("filmes-painel-imagem-real",y.O)
D.f6m=new A.z("filmes-trailer",y.O)
D.f7o=new A.z("filmes-painel-padrao-inicio",y.O)
D.f7p=new A.z("previa-compartilhar-confirmar",y.O)
D.f92=new A.z("filmes-busca",y.O)
D.f9Q=new A.z("filmes-porque-folha",y.O)
D.faL=new A.z("previa-compartilhar-filme",y.O)
D.fbN=new A.z("filmes-porque-fechar",y.O)
D.fc1=new A.z("filmes-busca-padrao-inicio",y.O)
D.fdI=new A.z("filmes-compartilhar",y.O)})()};
(a=>{a["J9bE9FL7aIWS8qsgtFKJWvIdbpA="]=a.current})($__dart_deferred_initializers__);