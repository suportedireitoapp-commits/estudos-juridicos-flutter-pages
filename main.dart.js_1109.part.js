((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,C={
nt(d){var x=d==null?null:B.b.q(J.a3(d))
return x==null?"":x},
dKP(d,e){var x,w=C.nt(d)
if(w.length===0)return""
x=B.b.ny(w,"image.tmdb.org/")
if(x>0)w="https://"+B.b.aA(w,x)
if(B.b.O(w,"//"))return"https:"+w
if(B.b.O(w,"/"))return"https://image.tmdb.org/t/p/"+(e?"w780":"w342")+w
return w},
aYt(d){var x,w,v,u,t,s,r
if(!y.j.b(d))return B.t
x=A.a([],y.s)
for(w=J.aj(d),v=y.f;w.t();){u=w.gC(w)
if(v.b(u)){t=J.P(u)
s=t.h(u,"nome")
if(s==null)s=t.h(u,"name")
if(s==null)s=t.h(u,"title")
t=s==null?t.h(u,"titulo"):s
t=t==null?null:B.b.q(J.a3(t))
r=t==null?"":t}else{t=u==null?null:B.b.q(J.a3(u))
r=t==null?"":t}if(r.length!==0&&!B.c.k(x,r))x.push(r)}return x},
e9s(d){var x
if(y.j.b(d)){x=J.bB(d,new C.dAz(),y.N).bE(0,new C.dAA())
x=A.G(x,x.$ti.i("J.E"))}else x=A.a([],y.s)
return x},
aYP(d){var x=C.nt(d),w=A.jA(B.b.O(x,"//")?"https:"+x:x)
if(w==null||!w.ga7F())return""
if(w.gee()!=="https"&&w.gee()!=="http")return""
return w.n(0)},
eOi(d,e){var x=d.toLowerCase(),w=A.hH(1,B.b.q(e),B.aU,!0)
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
eHE(d){var x=A.a([],y.y),w=new C.dBY(new C.dBW(A.au(y.N),x)),v=J.P(d)
w.$1(v.h(d,"providers"))
w.$1(v.h(d,"providers_json"))
w.$1(v.h(d,"onde_assistir"))
w.$1(v.h(d,"onde_assistir_json"))
w.$1(v.h(d,"streaming"))
w.$1(v.h(d,"servicos"))
B.c.b9(x,new C.dBX())
return x},
eGa(d){var x,w,v,u,t,s
for(x=["onde_assistir_url","providers_link","watch_url","link_assistir","justwatch_url"],w=x.length,v=J.P(d),u=0;u<w;++u){t=C.aYP(v.h(d,x[u]))
if(t.length!==0)return t}s=v.h(d,"providers")
if(y.f.b(s))for(x=["link","url","justwatch_url"],w=x.length,v=J.P(s),u=0;u<w;++u){t=C.aYP(v.h(s,x[u]))
if(t.length!==0)return t}return""},
e3J(d){var x
switch(d.a){case 0:x="Sem marca"
break
case 1:x="Quero ver"
break
case 2:x="Assistindo"
break
case 3:x="J\xe1 vi"
break
default:x=null}return x},
evo(d){var x
switch(d.a){case 0:x=B.cW
break
case 1:x=B.cW
break
case 2:x=B.dw
break
case 3:x=B.d4
break
default:x=null}return x},
e8L(d){var x,w,v,u,t,s,r,q,p,o,n,m="elenco_json",l=null,k=J.P(d),j=y.j,i=j.b(k.h(d,m))&&J.cf(j.a(k.h(d,m)))?k.h(d,m):k.h(d,"elenco")
if(!j.b(i))return D.h7
x=A.a([],y.V)
w=A.au(y.N)
for(k=J.aj(i),j=y.s,v=y.f;k.t();){u=k.gC(k)
t=A.eh()
if(v.b(u)){s=J.P(u)
r=s.h(u,"tipo")
if(r==null)r=s.h(u,"type")
r=r==null?l:B.b.q(J.a3(r))
if(r==null)r=""
q=r.toLowerCase()
if(q==="crew"||q==="equipe")continue
r=s.h(u,"personagem")
if(r==null)r=s.h(u,"character")
if(r==null)r=s.h(u,"papel")
if(r==null)r=s.h(u,"role")
p=r==null?l:B.b.q(J.a3(r))
if(p==null)p=""
if(D.dKU.k(0,p.toLowerCase()))p=""
r=s.h(u,"nome")
if(r==null)r=s.h(u,"name")
if(r==null)r=s.h(u,"full_name")
r=r==null?l:B.b.q(J.a3(r))
if(r==null)r=""
o=s.h(u,"foto_url")
if(o==null)o=s.h(u,"headshot_url")
if(o==null)o=s.h(u,"profile_path")
s=C.dKP(o==null?s.h(u,"foto"):o,!1)
s=A.h3(s,"/t/p/w500/","/t/p/w185/",0)
if(t.b!==t)A.aF(A.OP(t.a))
s=t.b=new C.CV(r,p,s)}else{s=u==null?l:B.b.q(J.a3(u))
n=A.a((s==null?"":s).split("\xb7"),j)
s=B.b.q(B.c.gN(n))
r=n.length>1?B.b.q(B.c.a3(B.c.ff(n,1),"\xb7")):""
if(t.b!==t)A.aF(A.OP(t.a))
s=t.b=new C.CV(s,r,"")}s=s.a
if(s.length!==0)s=!w.E(0,s.toLowerCase())
else s=!0
if(s)continue
s=t.b
if(s===t)A.aF(A.xP(t.a))
x.push(s)}return x},
esc(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4,a5,a6,a7,a8){return new C.fI(p,a6,a7,t,a3,d,v,e,a8,u,s,a0,q,k,o,g,l,m,x,f,a4,a1,a2,w,j,h,i,a5,n,r)},
ese(d){return C.esd(d)},
esd(b6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8="detalhes_api_json",a9=null,b0="duracao_min",b1="temporadas",b2="episodios",b3=J.P(b6),b4=y.f,b5=b4.b(b3.h(b6,a8))?A.bQ(b4.a(b3.h(b6,a8)),y.N,y.z):B.bH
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
q=C.dKP(b3.h(b6,"poster_url"),!1)
p=C.dKP(b3.h(b6,"backdrop_url"),!0)
o=C.nt(b3.h(b6,"trailer_youtube_id"))
n=C.e9s(b3.h(b6,"generos"))
m=C.e9s(b3.h(b6,"categorias_juridicas"))
l=b3.h(b6,"porque_assistir")
l=C.nt(l==null?b3.h(b6,"por_que_assistir"):l)
k=b3.h(b6,"beneficios_estudante")
k=C.aYt(k==null?b3.h(b6,"beneficios"):k)
j=b3.h(b6,"temas_estudo")
j=C.aYt(j==null?b3.h(b6,"temas"):j)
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
a0=C.aYt(b5.h(0,"redes"))
a1=C.aYt(b5.h(0,"semelhantes"))
a2=C.aYt(b5.h(0,"premios"))
a3=C.e8L(b6)
a4=A.a0(a3).i("aa<1,c>")
a3=A.G(new A.aa(a3,new C.brj(),a4),a4.i("at.E"))
a4=C.e8L(b6)
a5=C.eHE(b6)
a6=C.eGa(b6)
a7=b3.h(b6,"providers_atualizado_em")
if(a7==null)a7=b3.h(b6,"onde_assistir_atualizado_em")
if(a7==null)a7=b3.h(b6,"watchmode_atualizado_em")
return C.esc(t,p,k,m,h,d,i,r,a3,a4,f,n,b4,s,e,a6,v,l,q,a2,a5,C.nt(a7==null?b3.h(b6,"providers_updated_at"):a7),a0,a1,u,j,g,x,w,o)},
er7(d){var x,w,v,u=null,t=B.c.eB(D.a9l,new C.bly(d),new C.blz()),s=A.c7(d.h(0,"p"))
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
ecL(d2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7=null,c8="[^a-z0-9]+",c9=y.N,d0=y.d,d1=A.H(c9,d0)
for(x=0;x<18;++x){w=D.Pl[x]
v=A.T(c8,!0,!1,!1,!1)
d1.m(0,A.a6(w.c.toLowerCase(),v,""),w)}u=A.au(c9)
t=A.a([],y.Z)
c9=A.G(d2,d0)
B.c.v(c9,D.Pl)
d0=c9.length
x=0
for(;x<c9.length;c9.length===d0||(0,A.I)(c9),++x){w=c9[x]
v=w.c
if(B.b.q(v).length===0)continue
s=A.T(c8,!0,!1,!1,!1)
r=A.a6(v.toLowerCase(),s,"")
if(!u.E(0,r))continue
q=d1.h(0,r)
p=D.d0d.h(0,v)
s=w.r
if(s.length!==0)o=s
else o=q==null?c7:q.r
n=w.w
if(n.length!==0)m=n
else m=q==null?c7:q.w
l=D.d0c.h(0,v)
if(l==null){l=w.e
if(!(l.length!==0))l=q==null?c7:q.e}k=w.x
if(k.length!==0)j=k
else j=q==null?c7:q.x
i=D.d0b.h(0,v)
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
eer(d){var x,w,v=d.cx
if(v.length===0)x="Procure nos servi\xe7os legais no Brasil."
else{v=new A.aa(v,new C.dNs(),A.a0(v).i("aa<1,c>")).dc(0)
x="Assista em: "+A.kC(v,6,A.N(v).c).a3(0,", ")+"."}v=d.f
v=v.length===0?"":" ("+v+")"
v=A.a(["\ud83c\udfac "+d.c+v],y.s)
w=B.b.q(d.y)
if(w.length!==0)v.push(w)
v.push(x)
v.push("Veja no Estudos Jur\xeddicos, uso profissional. Android, Apple e Web:")
v.push("https://direitoprime.com.br/ir/filme/"+A.hH(2,d.a,B.aU,!1))
return B.c.a3(v,"\n\n")},
apW(d){return C.eFl(d)},
eFl(d){var x=0,w=A.l(y.n),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$apW=A.h(function(e,a0){if(e===1){t.push(a0)
x=u}for(;;)switch(x){case 0:u=4
k=d.r
j=G.dE4(k)
s=j==null?G.dE4(d.w):j
x=s!=null?7:8
break
case 7:x=9
return A.b($.p9().eX(0,s),$async$apW)
case 9:r=a0
x=10
return A.b(A.zn(J.nz(J.arj(r)),!0,null,null),$async$apW)
case 10:q=a0
x=11
return A.b(q.jc(),$async$apW)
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
m=new A.oH(o,1,null,B.cj).aj(B.bxW)
l=A.eh()
l.sf9(new A.n6(new C.dA0(m,l,n),null,new C.dA1(m,l,n),!0))
J.ekh(m,l.bk())
i=n.a.lq(0,B.fa,new C.dA2())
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
return A.k($async$apW,w)},
a35(d,e,f,g,h,i,j,k,l,m){var x=null,w=A.o1("\u2026",B.cl,x,i,x,A.bz(x,x,x,x,x,x,x,x,x,A.af(x,x,g,x,x,x,x,x,x,x,x,k,x,x,j,x,f,!0,x,x,x,x,x,x,x,x),e),B.ag,B.bE,x,B.hG,B.bN)
w.Va(h)
w.aL(d,new A.v(l,m))},
Mx(a6){var x=0,w=A.l(y.L),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$Mx=A.h(function(a7,a8){if(a7===1){t.push(a8)
x=u}for(;;)switch(x){case 0:$.aH()
m=new A.Dd(new A.B4())
s=A.at8(m,D.Hd)
l=A.b4()
l.r=B.L.gB(0)
s.di(D.Hd,l)
x=3
return A.b(C.apW(a6),$async$Mx)
case 3:k=a8
l=k!=null
if(l){j=k.c
i=k.d
h=A.b4()
h.z=B.jd
s.qR(k,new A.ae(0,0,j,i),D.Hd,h)}j=A.b4()
j.sfT(A.bhW(B.N,D.d9O,A.a([B.C.j(0.42),B.C.j(0.94)],y.W),null,B.Q,null))
s.di(D.Hd,j)
C.a35(s,"TEM\xc1TICA JUR\xcdDICA",1.25,B.ke,900,1,B.q,34,72,64)
if(l){g=A.d2(D.arA,Ag.RL)
J.bH(s.c.save())
s.c.clipRRect(A.x6(g),$.x9(),!0)
l=k.c
j=k.d
i=A.b4()
i.z=B.jd
s.qR(k,new A.ae(0,0,l,j),D.arA,i)
s.c.restore()
i=A.b4()
i.r=B.f.j(0.35).gB(0)
i.b=B.b8
i.c=3
s.b7(g,i)}C.a35(s,a6.c,1.08,B.f,936,2,B.q,72,72,850)
if(B.c.k(a6.ay,"Document\xe1rio"))l="Document\xe1rio"
else l=a6.b==="tv"?"S\xe9rie":"Filme"
l=A.a([l],y.s)
j=a6.f
if(j.length!==0)l.push(j)
if(a6.gfn().length!==0)l.push(a6.gfn())
j=a6.as
if(j>0)l.push("Nota "+B.l.aS(j,1))
C.a35(s,B.c.a3(l,"  \xb7  "),1.25,B.j6,936,1,B.q,34,72,1015)
l=a6.cx
if(l.length===0)f="Procure nos servi\xe7os legais no Brasil"
else{l=new A.aa(l,new C.dHT(),A.a0(l).i("aa<1,c>")).dc(0)
f="Assista em "+A.kC(l,6,A.N(l).c).a3(0,", ")}e=A.d2(D.dFL,D.dsR)
l=A.b4()
l.r=B.o.gB(0)
s.b7(e,l)
C.a35(s,f,1.25,B.f,850,1,B.q,36,118,1122)
u=5
x=8
return A.b($.p9().eX(0,"assets/images/logo-estudos-juridicos.webp"),$async$Mx)
case 8:r=a8
x=9
return A.b(A.zn(J.nz(J.arj(r)),!0,null,null),$async$Mx)
case 9:q=a8
x=10
return A.b(q.jc(),$async$Mx)
case 10:p=a8.b
J.bH(s.c.save())
l=A.d2(D.arz,D.dsQ)
s.c.clipRRect(A.x6(l),$.x9(),!0)
l=p.c
j=p.d
i=A.b4()
i.z=B.jd
s.qR(p,new A.ae(0,0,l,j),D.arz,i)
s.c.restore()
u=2
x=7
break
case 5:u=4
a5=t.pop()
o=A.a1(a5)
n=A.ak(a5)
x=7
break
case 4:x=2
break
case 7:C.a35(s,"Estudos Jur\xeddicos",1.25,B.f,500,1,B.q,36,176,1228)
C.a35(s,"USO PROFISSIONAL  \xb7  direitoprime.com.br",1.25,B.c5,560,1,B.q,24,176,1272)
for(a0=760,a1=0;a1<3;++a1){a2=D.c6b[a1]
a3=a2==="Android"?128:92
if(a0+a3>1008)a0=760
l=A.d2(new A.ae(a0,1240,a0+a3,1288),B.w_)
$.aH()
j=new A.dd(B.b3,B.aX,B.b9,B.ba,B.b7)
j.r=B.f.j(0.14).gB(0)
s.b7(l,j)
C.a35(s,a2,1.25,B.f,a3-20,1,B.q,24,a0+14,1250)
a0+=a3+12}x=12
return A.b(m.E4().aqA(1080,1350),$async$Mx)
case 12:x=11
return A.b(a8.rh(B.EA),$async$Mx)
case 11:a4=a8
if(a4==null)throw A.y(A.aS("imagem de compartilhar vazia"))
v=J.nz(B.eq.gd4(a4))
x=1
break
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Mx,w)},
dTG(){var x,w
try{x=$.b_().b
x===$&&A.f()
return x}catch(w){return null}},
eee(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=new C.dMC(),j=A.a0(d),i=j.i("R<1>"),h=i.i("J.E"),g=A.G(new A.R(d,new C.dMr(),i),h)
B.c.b9(g,new C.dMs())
x=y.S
j=A.c3(d,0,A.cx(20,"count",x),j.c).bo(0)
x=A.c3(g,0,A.cx(20,"count",x),A.a0(g).c).bo(0)
w=A.kC(new A.R(d,new C.dMt(k),i),20,h)
w=A.G(w,A.N(w).i("J.E"))
v=A.kC(new A.R(d,new C.dMu(k),i),20,h)
v=A.G(v,A.N(v).i("J.E"))
u=A.kC(new A.R(d,new C.dMv(k),i),20,h)
u=A.G(u,A.N(u).i("J.E"))
t=A.kC(new A.R(d,new C.dMw(k),i),20,h)
t=A.G(t,A.N(t).i("J.E"))
s=A.kC(new A.R(d,new C.dMx(),i),20,h)
s=A.G(s,A.N(s).i("J.E"))
r=A.kC(new A.R(d,new C.dMy(),i),20,h)
r=A.G(r,A.N(r).i("J.E"))
q=A.a([new A.X("Em alta",j),new A.X("Maiores notas",x),new A.X("Criminal",w),new A.X("Tribunal e J\xfari",v),new A.X("Advocacia",u),new A.X("Direitos Humanos",t),new A.X("S\xe9ries jur\xeddicas",s),new A.X("Document\xe1rios",r)],y.X)
p=new A.aa(q,new C.dMz(),y.E).dc(0)
j=A.au(y.N)
for(x=d.length,o=0;o<d.length;d.length===x||(0,A.I)(d),++o)j.v(0,d[o].ay)
n=A.G(j,j.$ti.c)
B.c.ew(n)
for(j=n.length,o=0;o<n.length;n.length===j||(0,A.I)(n),++o){m=n[o]
if(p.k(0,m.toLowerCase()))continue
x=A.kC(new A.R(d,new C.dMA(m),i),20,h)
l=A.G(x,A.N(x).i("J.E"))
if(l.length>=2)q.push(new A.X(m,l))}j=y._
j=A.G(new A.R(q,new C.dMB(),j),j.i("J.E"))
return j},
ews(d,e){return new C.Kp(e,d,null)},
dBt(d,e){var x=d.r
if(x.length!==0)return A.dE(A.p(e),new A.aN(B.V,null,B.c0,B.v,A.a([C.dUo(d,e),G.bjl(B.w,new C.dBu(),B.aV,new C.dBv(),!1,G.dWc(x,342),new A.z("filmes-poster-"+d.a,y.O),"Capa de "+d.c)],y.p),null),B.a1,null)
return C.dUo(d,e)},
dUo(d,e){var x,w,v,u=null,t=y.W,s=d.c,r=[A.a([B.eh,D.aRN],t),A.a([B.tX,D.aRL],t),A.a([D.aWh,D.aRJ],t),A.a([B.C4,D.aSY],t)][B.m.a4(Math.abs(B.b.gG(s)),4)]
t=A.p(e)
x=A.ah(F.ew,1)
w=y.p
s=A.a([D.buI,B.bF,new A.bU(1,B.al,A.d(s,u,3,B.x,u,u,D.e01,u,u,u),u)],w)
v=d.f
if(v.length!==0)B.c.v(s,A.a([B.ah,A.d(v,u,1,u,u,u,L.nV,u,u,u)],w))
return A.r(u,A.x(s,B.n,u,B.d,B.e,0,B.i),B.v,u,u,new A.u(u,u,x,t,u,new A.aY(B.aO,B.b2,B.Q,r,u,u),B.k),u,u,u,u,B.hn,u,u,u)},
dAz:function dAz(){},
dAA:function dAA(){},
uJ:function uJ(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dBW:function dBW(d,e){this.a=d
this.b=e},
dBY:function dBY(d){this.a=d},
dBX:function dBX(){},
yq:function yq(d,e){this.a=d
this.b=e},
CV:function CV(d,e,f){this.a=d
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
brj:function brj(){},
brk:function brk(){},
brl:function brl(){},
oE:function oE(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bly:function bly(d){this.a=d},
blz:function blz(){},
dNs:function dNs(){},
dA0:function dA0(d,e,f){this.a=d
this.b=e
this.c=f},
dA1:function dA1(d,e,f){this.a=d
this.b=e
this.c=f},
dA2:function dA2(){},
dHT:function dHT(){},
dMC:function dMC(){},
dMr:function dMr(){},
dMs:function dMs(){},
dMt:function dMt(d){this.a=d},
dMu:function dMu(d){this.a=d},
dMv:function dMv(d){this.a=d},
dMw:function dMw(d){this.a=d},
dMx:function dMx(){},
dMy:function dMy(){},
dMz:function dMz(){},
dMA:function dMA(d){this.a=d},
dMB:function dMB(){},
Kp:function Kp(d,e,f){this.c=d
this.d=e
this.a=f},
aU7:function aU7(d,e,f,g,h){var _=this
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
d_6:function d_6(d){this.a=d},
cZY:function cZY(d){this.a=d},
cZZ:function cZZ(){},
cZF:function cZF(){},
cZG:function cZG(){},
cZH:function cZH(){},
cZO:function cZO(){},
cZP:function cZP(){},
cZQ:function cZQ(d,e){this.a=d
this.b=e},
cZU:function cZU(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cZR:function cZR(d){this.a=d},
cZS:function cZS(){},
cZT:function cZT(){},
d__:function d__(){},
cZV:function cZV(d,e,f){this.a=d
this.b=e
this.c=f},
cZJ:function cZJ(d,e){this.a=d
this.b=e},
cZW:function cZW(d,e,f){this.a=d
this.b=e
this.c=f},
cZE:function cZE(d,e){this.a=d
this.b=e},
cZD:function cZD(d,e){this.a=d
this.b=e},
cZB:function cZB(d,e){this.a=d
this.b=e},
cZC:function cZC(d,e){this.a=d
this.b=e},
d_4:function d_4(d,e){this.a=d
this.b=e},
d_3:function d_3(d,e){this.a=d
this.b=e},
d_5:function d_5(d,e){this.a=d
this.b=e},
d_2:function d_2(d,e){this.a=d
this.b=e},
d_1:function d_1(){},
d_0:function d_0(d,e){this.a=d
this.b=e},
cZX:function cZX(){},
cZM:function cZM(d){this.a=d},
cZL:function cZL(d,e){this.a=d
this.b=e},
cZA:function cZA(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cZz:function cZz(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cZv:function cZv(d){this.a=d},
cZw:function cZw(d){this.a=d},
cZx:function cZx(d,e){this.a=d
this.b=e},
cZu:function cZu(d,e){this.a=d
this.b=e},
cZy:function cZy(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cZt:function cZt(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cZs:function cZs(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cZr:function cZr(){},
cZI:function cZI(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cZK:function cZK(d){this.a=d},
cZN:function cZN(d,e){this.a=d
this.b=e},
aft:function aft(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
dBv:function dBv(){},
dBu:function dBu(){},
S7:function S7(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aJ5:function aJ5(){var _=this
_.e=_.d=$
_.c=_.a=null},
c0x:function c0x(d,e){this.a=d
this.b=e},
c0H:function c0H(d){this.a=d},
c0J:function c0J(d){this.a=d},
c0I:function c0I(d,e){this.a=d
this.b=e},
c0N:function c0N(d){this.a=d},
c0G:function c0G(d){this.a=d},
c0O:function c0O(d,e){this.a=d
this.b=e},
c0P:function c0P(d){this.a=d},
c0Q:function c0Q(d){this.a=d},
c0R:function c0R(d){this.a=d},
c0S:function c0S(d,e){this.a=d
this.b=e},
c0T:function c0T(d,e){this.a=d
this.b=e},
c0K:function c0K(d,e){this.a=d
this.b=e},
c0U:function c0U(){},
c0M:function c0M(){},
c0L:function c0L(d){this.a=d},
c0F:function c0F(){},
c0w:function c0w(d,e){this.a=d
this.b=e},
c0v:function c0v(d,e,f){this.a=d
this.b=e
this.c=f},
c0s:function c0s(d){this.a=d},
c0t:function c0t(){},
c0u:function c0u(d,e){this.a=d
this.b=e},
c0z:function c0z(d,e){this.a=d
this.b=e},
c0C:function c0C(){},
c0D:function c0D(d,e){this.a=d
this.b=e},
c0E:function c0E(d,e,f){this.a=d
this.b=e
this.c=f},
c0y:function c0y(){},
c0A:function c0A(d,e){this.a=d
this.b=e},
c0B:function c0B(d,e){this.a=d
this.b=e},
a1K:function a1K(d,e,f){this.c=d
this.d=e
this.a=f},
cvh:function cvh(){},
cvi:function cvi(d){this.a=d},
cvj:function cvj(d){this.a=d},
edu(d){var x=null,w=G.dE4(d)
if(w!=null)return new A.Bj(new A.CU(w,x,x),780,x,!1)
return new A.Bj(new A.oH(d,1,x,B.cj),780,x,!1)}},D,G,A_,A0,L,K,O,H,A1,A2,A3,P,A4,Q,A5,A6,R,E,M,A7,N,A8,A9,S,T,Aa,Ab,Ac,Ad,Ae,Af,Ag,U,Ah,V,W,Ai,Aj,Ak,Al,X,Am,Y,Z,An,F,I,Ao,Ap,Aq
J=c[1]
A=c[0]
B=c[2]
C=a.updateHolder(c[25],C)
D=c[671]
G=c[97]
A_=c[457]
A0=c[567]
L=c[354]
K=c[365]
O=c[677]
H=c[680]
A1=c[682]
A2=c[363]
A3=c[257]
P=c[356]
A4=c[674]
Q=c[687]
A5=c[481]
A6=c[684]
R=c[502]
E=c[371]
M=c[366]
A7=c[387]
N=c[414]
A8=c[364]
A9=c[359]
S=c[384]
T=c[415]
Aa=c[679]
Ab=c[522]
Ac=c[685]
Ad=c[673]
Ae=c[681]
Af=c[631]
Ag=c[689]
U=c[358]
Ah=c[686]
V=c[282]
W=c[678]
Ai=c[177]
Aj=c[683]
Ak=c[563]
Al=c[230]
X=c[243]
Am=c[222]
Y=c[331]
Z=c[504]
An=c[503]
F=c[672]
I=c[658]
Ao=c[688]
Ap=c[675]
Aq=c[676]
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
c48(d,e){var x,w=this.d
if(w.length!==0)return w
x=C.eOi(this.a,d)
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
C.CV.prototype={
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
aE(){var x,w=this,v=w.CW,u=A.a0(v).i("aa<1,V<c,@>>")
v=A.G(new A.aa(v,new C.brk(),u),u.i("at.E"))
u=w.cx
x=A.a0(u).i("aa<1,V<c,@>>")
u=A.G(new A.aa(u,new C.brl(),x),x.i("at.E"))
x=y.N
return A.a5(["id",w.a,"tipo",w.b,"titulo",w.c,"titulo_original",w.d,"sinopse",w.e,"ano",w.f,"nota",w.as,"duracao_min",w.at,"poster_url",w.r,"backdrop_url",w.w,"trailer_youtube_id",w.x,"generos",w.ax,"categorias_juridicas",w.ay,"porque_assistir",w.y,"elenco",w.ch,"elenco_json",v,"providers",u,"onde_assistir_url",w.z,"providers_atualizado_em",w.Q,"beneficios_estudante",w.cy,"temas_estudo",w.db,"diretor",w.fx,"classificacao_indicativa",w.fy,"temporadas",w.id,"episodios",w.k1,"detalhes_api_json",A.a5(["nota_critica",w.k2,"data_lancamento",w.go,"redes",w.dx,"semelhantes",w.dy,"premios",w.fr],x,y.K)],x,y.z)},
gaq(){return this.c}}
C.oE.prototype={
Tw(d,e,f,g,h){var x=this,w=g==null?x.a:g,v=f==null?x.b:f,u=h==null?x.c:h,t=d==null?x.d:d
return new C.oE(w,v,u,t,e==null?x.e:e)},
bY2(d){var x=null
return this.Tw(x,d,x,x,x)},
bYa(d){var x=null
return this.Tw(x,x,d,x,x)},
bXp(d){var x=null
return this.Tw(d,x,x,x,x)},
bYg(d){var x=null
return this.Tw(x,x,x,x,d)},
bYL(d,e){return this.Tw(null,null,d,e,null)},
aE(){var x=this
return A.a5(["s",x.a.b,"p",x.b,"t",x.c,"e",x.d,"n",x.e],y.N,y.z)}}
C.Kp.prototype={
K(){var x=y.N,w=new A.yr()
$.zC()
w.jW(0)
return new C.aU7(D.Pl,A.H(x,y.G),A.au(x),A.au(x),w)}}
C.aU7.prototype={
gacw(){var x=this.w
if(x===$){x=this.a.d
x=this.w=x==null?"descobrir":x}return x},
a2(){this.a7()
this.Px()
$.aJ.p1$.push(new C.d_6(this))},
Iz(){return this.bHw()},
bHw(){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Iz=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:g={}
f=A.a([],y.s)
for(t=u.d,s=t.length,r=u.Q,q=0;q<t.length;t.length===s||(0,A.I)(t),++q){p=G.eeD(t[q].r)
if(p.length===0||!r.E(0,p))continue
f.push(p)
if(f.length>=24)break}o=g.a=0
t=y.b,s=y.N,r=y.m,n=y.T
case 3:if(!(o<f.length)){x=5
break}if(u.c==null){x=1
break}m=new A.lk(f,o,null,r)
m.uN(f,o,null,s)
l=m.jx(0,6)
m=A.a([],n)
for(k=l.$ti,j=new A.bi(l,l.gD(0),k.i("bi<at.E>")),k=k.i("at.E");j.t();){i=j.d
i=G.dWc(i==null?k.a(i):i,342)
h=u.c
h.toString
m.push(A.a3z(i,h,null).b3(new C.cZY(g),t).bZ(new C.cZZ()))}x=6
return A.b(A.eD(m,!1,t),$async$Iz)
case 6:case 4:o+=6
x=3
break
case 5:case 1:return A.j(v,w)}})
return A.k($async$Iz,w)},
Px(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g
var $async$Px=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.bl(),$async$Px)
case 7:r=e
k=r.f4("tematica_favoritos_local_v1")
if(k==null)k=A.a([],y.s)
s.f=A.h7(k,A.a0(k).c)
q=A.bh(J.w(r.a,"filmes_juridicos_marcas_v1"))
if(q!=null&&q.length!==0){p=y.P.a(B.S.bx(0,q,null))
s.e=J.ml(p,new C.cZF(),y.N,y.G)}o=A.bh(J.w(r.a,"tematica_obras_cache_v3"))
if(o!=null&&o.length!==0){k=J.dw(y.j.a(B.S.bx(0,o,null)),y.P)
k=new A.aa(k,C.ebW(),A.N(k).i("aa<b0.E,fI>")).bE(0,new C.cZG())
j=A.G(k,k.$ti.i("J.E"))
n=j
if(J.aq(n)!==0)s.d=C.ecL(n)}u=2
x=6
break
case 4:u=3
g=t.pop()
m=A.a1(g)
l=A.ak(g)
x=6
break
case 3:x=2
break
case 6:if(s.c!=null)s.l(new C.cZH())
if(s.c!=null)s.Iz()
s.auD()
h=C.dTG()
if(h==null){x=1
break}x=8
return A.b(A.eD(A.a([s.GM(h),s.Bz(h)],y.M),!1,y.H),$async$Px)
case 8:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Px,w)},
GM(d){return this.bhy(d)},
bhy(d){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m,l,k,j
var $async$GM=A.h(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.b(d.a0("tematica_juridica_obras").aD(0,"*").bB(500).aF(0,B.bf),$async$GM)
case 6:s=f
n=J.dw(s,y.P)
n=new A.aa(n,C.ebW(),A.N(n).i("aa<b0.E,fI>")).bE(0,new C.cZO())
m=A.G(n,n.$ti.i("J.E"))
r=m
x=J.aq(r)!==0?7:8
break
case 7:x=9
return A.b(A.bl(),$async$GM)
case 9:q=f
n=r
l=A.a0(n).i("aa<1,V<c,@>>")
n=A.G(new A.aa(n,new C.cZP(),l),l.i("at.E"))
x=10
return A.b(q.aQ("String","tematica_obras_cache_v3",B.S.bi(n,null)),$async$GM)
case 10:if(t.c!=null){t.l(new C.cZQ(t,r))
t.Iz()
t.auD()}case 8:v=1
x=5
break
case 3:v=2
j=u.pop()
p=A.a1(j)
o=A.ak(j)
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$GM,w)},
Bz(d){return this.bhz(d)},
bhz(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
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
o=A.a1(h)
n=A.ak(h)
x=12
break
case 9:x=4
break
case 12:if(s.c==null){x=1
break}s.l(new C.cZU(k,s,q,p))
x=14
return A.b(s.yS(),$async$Bz)
case 14:u=2
x=6
break
case 4:u=3
g=t.pop()
m=A.a1(g)
l=A.ak(g)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Bz,w)},
Ib(d){var x=this.e.h(0,d.a)
return x==null?D.d0U:x},
yS(){var x=0,w=A.l(y.H),v=this,u,t
var $async$yS=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:x=2
return A.b(A.bl(),$async$yS)
case 2:u=e
t=v.e
x=3
return A.b(u.aQ("String","filmes_juridicos_marcas_v1",B.S.bi(t.r0(t,new C.d__(),y.N,y.P),null)),$async$yS)
case 3:t=v.f
t=A.G(t,A.N(t).c)
x=4
return A.b(u.aQ("StringList","tematica_favoritos_local_v1",t),$async$yS)
case 4:return A.j(null,w)}})
return A.k($async$yS,w)},
BM(d,e){return this.bm7(d,e)},
bm7(d,e){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$BM=A.h(function(a0,a1){if(a0===1){t.push(a1)
x=u}for(;;)switch(x){case 0:s.l(new C.cZV(s,d,e))
x=3
return A.b(s.yS(),$async$BM)
case 3:n=d.a
m=e.a
l=m.b
Am.zt("filmes-juridicos",n+":"+l,0)
u=5
r=C.dTG()
k=r
if(k==null)j=null
else{k=k.gaM().e.a
k=k==null?null:k.r
j=k==null?null:k.a}q=j
if(r==null||q==null||B.b.O(n,"reserva-")){x=1
break}x=m===D.A_?8:10
break
case 8:m=y.N
x=11
return A.b(r.a0("tematica_watchlist").LX(A.a5(["user_id",q,"obra_id",n],m,m)),$async$BM)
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
return A.b(m.LX(A.a5(["user_id",q,"obra_id",n,"status",l,"progresso",k,"temporada",i,"episodio",h,"minha_nota",B.m.U(e.e,0,5)],y.N,y.K)),$async$BM)
case 13:u=2
x=7
break
case 5:u=4
f=t.pop()
p=A.a1(f)
o=A.ak(f)
x=7
break
case 4:x=2
break
case 7:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$BM,w)},
Hw(d){return this.bbB(d)},
bbB(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$Hw=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:s.l(new C.cZJ(s,d))
x=3
return A.b(s.yS(),$async$Hw)
case 3:u=5
r=C.dTG()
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
return A.b(r.a0("tematica_favoritos").LX(A.a5(["user_id",q,"obra_id",n],l,l)),$async$Hw)
case 11:x=9
break
case 10:x=12
return A.b(r.a0("tematica_favoritos").hj(0).a9("user_id",q).a9("obra_id",n),$async$Hw)
case 12:case 9:u=2
x=7
break
case 5:u=4
j=t.pop()
p=A.a1(j)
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
B.c.ew(u)
return u},
aFJ(d){var x=B.b.q(this.r),w=this.d,v=A.a0(w).i("R<1>")
x=A.G(new A.R(w,new C.cZW(this,d,x.toLowerCase()),v),v.i("J.E"))
return x},
auD(){var x,w,v,u=this,t=u.a.c,s=t==null?null:B.b.q(t)
if(s==null)s=""
if(u.x||s.length===0||u.c==null)return
for(t=u.d,x=t.length,w=0;w<x;++w){v=t[w]
if(v.a===s){u.x=!0
$.aJ.p1$.push(new C.cZE(u,v))
return}}},
Hv(d){return this.b8T(d)},
b8T(d){var x=0,w=A.l(y.H),v=this,u,t
var $async$Hv=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:t=v.c
t.toString
u=A.bk(new C.cZD(v,d),null,y.z)
x=2
return A.b(A.ad(t,!1).ai(u),$async$Hv)
case 2:return A.j(null,w)}})
return A.k($async$Hv,w)},
A(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=y.l,m=A.ab(d,B.T,n).w.a.a>=1024,l=m?32:16,k=p.aFJ(p.gacw()),j=p.d,i=j.length===0?o:B.c.gN(j),h=m?0:A.ab(d,B.bv,n).w.r.b,g=m?225:250+h
n=m?g:g-32
j=y.p
n=A.a([new A.B(new A.O(0,n,0,0),p.bfM(m),o),p.bFA(d,i,m,h)],j)
x=A.dz(A.M(A.a([p.Nk("descobrir",B.oX,"Descobrir"),p.Nk("quero",B.cW,"Quero ver"),p.Nk("assistindo",B.dw,"Assistindo"),p.Nk("visto",B.d4,"J\xe1 vi"),p.Nk("favoritos",B.c7,"Favoritos")],j),B.j,o,B.d,B.e,0,o,o),o,B.G,o,o,o,o,!1,B.E)
w=A.a([],j)
for(v=0;v<4;++v){u=D.coI[v]
w.push(new A.B(U.iF,p.aym(u.b,p.y===u.a,new C.d_4(p,u),!0),o))}for(t=p.gbpI(),s=t.length,v=0;v<t.length;t.length===s||(0,A.I)(t),++v){r=t[v]
w.push(new A.B(U.iF,p.aym(r,p.z===r,new C.d_5(p,r),!0),o))}n=A.a([new A.aN(B.V,o,B.a_,B.h,n,o),new A.B(new A.O(l,16,l,0),A.x(A.a([x,B.K,A.dz(A.M(w,B.j,o,B.d,B.e,0,o,o),o,B.G,o,o,o,o,!1,B.E)],j),B.n,o,B.d,B.e,0,B.i),o)],j)
if(k.length===0){j=A.p(20)
n.push(new A.B(new A.O(l,24,l,0),A.r(o,D.aXH,B.h,o,o,new A.u(B.y,o,A.ah(F.ew,1),j,o,o,B.k),o,o,o,o,B.ma,o,o,1/0),o))}else if(p.gacw()==="descobrir"&&B.b.q(p.r).length===0&&p.y==="todos"&&p.z==null){j=A.a([],j)
for(x=C.eee(k),w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){q=x[v]
j.push(p.ajw(q.a,q.b,l))}B.c.v(n,j)}else n.push(p.ajw(B.b.q(p.r).length!==0?"Resultados":"Sua lista",k,l))
return A.by(o,B.L,A.bn(!0,o,n,o,o,B.uk,o,o,B.B,!1),o,o,o)},
ajw(d,e,f){var x=null
return new A.B(Ad.a_k,A.x(A.a([new A.B(new A.O(f,0,f,0),A.d(d,x,x,x,x,x,M.fk,x,x,x),x),B.z,new A.ac(x,259,X.fU(!0,180,x,new C.d_0(this,e),J.aq(e),x,new A.O(f,0,0,0),B.eg,x,B.E,new C.d_1(),!1),x)],y.p),B.n,x,B.d,B.e,0,B.i),new A.z("filmes-secao-"+d,y.O))},
bFA(d,e,f,g){var x,w,v,u,t,s,r,q,p=null,o="PlayfairDisplay"
if(e==null)x=""
else{w=e.w
x=w.length!==0?w:e.r}w=f?225:250+g
v=y.p
u=A.a([],v)
if(x.length!==0)u.push(A.cZ(0,new A.pZ(G.bjl(D.Vp,new C.cZX(),B.aV,p,!0,C.edu(x),D.f6e,p),D.Vp,!0,p),p,0,0,0))
u.push(D.dsj)
u.push(D.drY)
t=f?32:16
s=f?32:16
r=this.awV(d)
q=A.d("Filmes",p,p,p,p,p,A.af(p,p,B.f,p,p,p,p,p,o,p,p,f?32:28,p,p,B.q,p,1.02,!0,p,p,p,p,p,A4.a9S,p,p),p,p,p)
u.push(A.cZ(0,new A.B(new A.O(t,12+g,s,20),A.x(A.a([r,B.bF,q,A.d("Jur\xeddicos",p,p,p,p,p,A.af(p,p,D.aT8,p,p,p,p,p,o,p,p,f?34:30,B.bx,p,B.q,p,1.02,!0,p,p,p,p,p,D.cRd,p,p),p,p,p),B.M,D.elc],v),B.n,p,B.d,B.e,0,B.i),p),p,0,0,0))
return A.r(p,new A.aN(B.V,p,B.a_,B.v,u,p),B.a1,p,p,D.aIJ,p,w,D.f7G,p,p,p,p,p)},
bfM(d){var x,w=null,v=A.af(w,w,B.f.j(0.72),w,w,w,w,w,w,w,w,14,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),u=A.r(w,Ap.v6,B.h,w,w,B.hF,w,40,w,B.Dg,w,w,w,40),t=new A.ac(w,60,A.cT(w,B.t,!1,w,!0,B.v,w,A.cW(),w,w,w,w,w,w,2,A.eb(w,new A.cb(4,A.p(999),new A.as(B.f.j(0.15),1,B.D,-1)),w,B.fr,w,w,w,w,!0,new A.cb(4,A.p(999),new A.as(B.f.j(0.15),1,B.D,-1)),w,w,w,w,w,Aq.ql,!0,w,w,w,w,new A.cb(4,A.p(999),O.VX),w,w,w,w,w,w,w,w,v,"Buscar filme, s\xe9rie ou tema jur\xeddico",w,w,w,w,w,w,w,w,w,w,!0,!0,!1,w,u,w,w,w,w,w,w,w,w,w,w,w,w,w),B.G,!0,w,w,!0,w,!1,w,B.aH,w,w,w,D.f9j,w,w,w,w,w,1,w,w,!1,"\u2022",w,new C.cZM(this),w,w,w,!1,w,w,!1,w,!0,w,B.ak,w,w,w,w,w,w,w,w,w,w,w,B.kY,!0,B.ag,w,B.aQ,w,w,w,w),w)
v=d?B.cJ:B.eS
u=d?B.ux:B.y9
x=y.p
return A.r(w,new A.aN(B.V,w,B.a_,B.v,A.a([W.aqx,new A.B(u,d?A.M(A.a([D.b7y,B.eN,new A.ac(520,w,t,w)],x),B.j,w,B.d,B.e,0,w,w):A.x(A.a([D.egK,B.X,t],x),B.j,w,B.d,B.e,0,B.i),w)],x),w),B.a1,w,w,new A.u(w,w,w,v,w,B.yJ,B.k),w,w,D.fcg,w,w,w,w,w)},
b8p(d,e,f){var x,w={}
w.a=""
x=this.c
x.toString
A.ad(x,!1).ai(A.bk(new C.cZA(w,this,d,e,f),new A.fu("/filmes-juridicos/"+d,null),y.z))},
Nk(d,e,f){var x,w=null,v=this.gacw()===d,u=A.al(e,v?B.o:B.eY,w,w,w,28),t=v?B.f:B.c6
t=A.d(f,w,w,w,w,w,A.af(w,w,t,w,w,w,w,w,w,w,w,12.5,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)
x=v?B.o:B.J
return A.cK(B.ck,new A.B(D.b2q,A.x(A.a([u,V.eO,t,B.ah,A.r(w,w,B.h,w,w,new A.u(x,w,w,A.p(999),w,w,B.k),w,3,w,w,w,w,w,34)],y.p),B.j,w,B.d,B.e,0,B.i),w),B.G,!1,new A.z("filmes-acao-"+d,y.O),w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new C.cZI(this,d,e,f),w,w,w,w,w,w,w,w,w,w,!1,B.aJ)},
awV(d){return new A.dL(new C.cZK(d),"Voltar",null)},
aym(d,e,f,g){var x,w=null,v=e?B.o:B.y,u=A.p(999),t=A.ah(e?B.o:F.ew,1)
if(e)x=B.f
else x=B.c6
return A.cK(w,A.r(w,A.d(d,w,w,w,w,w,A.af(w,w,x,w,w,w,w,w,w,w,w,13,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.h,w,w,new A.u(v,w,t,u,w,w,B.k),w,w,w,w,Ab.m8,w,w,w),B.G,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w,w,w,w,!1,B.aJ)},
bh2(d){return new C.aft(d,this.Ib(d),this.f.k(0,d.a),new C.cZN(this,d),null)}}
C.aft.prototype={
A(d){var x,w,v,u,t=this,s=null,r="Document\xe1rio",q=t.c,p=q.a,o=y.O,n=y.p,m=A.a([A.cZ(0,C.dBt(q,16),s,0,0,0)],n),l=q.as
if(l>0){x=B.C.j(0.65)
w=A.p(999)
m.push(A.bf(s,A.r(s,A.M(A.a([D.bqv,Aa.HO,A.d(B.l.aS(l,1),s,s,s,s,s,S.lL,s,s,s)],n),B.j,s,B.d,B.F,0,s,s),B.h,s,s,new A.u(x,s,s,w,s,s,B.k),s,s,s,s,D.b6d,s,s,s),s,s,8,s,8,s))}if(t.e)m.push(D.dsb)
l=t.d
x=l.a
if(x!==D.wf){w=x===D.wg&&q.b!=="tv"?16:8
v=B.o.j(0.92)
u=A.p(999)
m.push(A.bf(w,A.r(s,A.d(C.e3J(x),s,1,B.x,s,s,S.lL,B.I,s,s),B.h,s,s,new A.u(v,s,s,u,s,s,B.k),s,s,s,s,D.b6n,s,s,s),s,s,8,8,s,s))}x=x===D.wg
if(x&&q.b!=="tv"){w=B.l.U(l.b,0,1)
m.push(A.bf(8,A.fl(B.cK,A.p(999),B.o,s,4,s,s,w,s),s,s,8,8,s,s))}w=A.d(q.c,s,2,B.x,s,s,A5.U_,s,s,s)
if(B.c.k(q.ay,r))v=r
else v=q.b==="tv"?"S\xe9rie":"Filme"
v=A.a([v],y.s)
u=q.f
if(u.length!==0)v.push(u)
if(x&&q.b==="tv")v.push("T"+l.c+" E"+l.d)
return A.cK(s,new A.ac(132,259,A.x(A.a([new A.ac(132,198,new A.aN(B.V,s,B.a_,B.v,m,s),new A.z("filmes-capa-"+p,o)),B.M,new A.ac(s,34,w,s),B.cB,new A.ac(s,16,A.d(B.c.a3(v," \xb7 "),s,1,B.x,s,s,D.e4_,s,s,s),s)],n),B.n,s,B.d,B.e,0,B.i),s),B.G,!1,new A.z("filmes-card-"+p,o),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,t.f,s,s,s,s,s,s,s,s,s,s,!1,B.aJ)},
gr3(){return this.c}}
C.S7.prototype={
K(){return new C.aJ5()},
c6b(d){return this.f.$1(d)},
c5W(){return this.r.$0()},
gr3(){return this.c}}
C.aJ5.prototype={
gnY(){var x=this.d
return x===$?this.d=this.a.d:x},
gafp(){var x=this.e
return x===$?this.e=this.a.e:x},
Py(d){this.l(new C.c0x(this,d))
this.a.c6b(d)},
A(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g="Document\xe1rio",f="count",e=i.a.c,d=A.ab(a2,B.T,y.l).w.a.a>=1024?56:20,a0=e.w,a1=a0.length===0
if(!a1||e.r.length!==0)a0=G.bjl(D.aAP,new C.c0H(e),B.aV,h,!1,C.edu(!a1?a0:e.r),h,h)
else a0=C.dUo(e,0)
a1=A.cZ(0,new A.co(new A.u(h,h,h,h,h,new A.aY(B.aT,B.b4,B.Q,A.a([B.C.j(0.15),B.L],y.W),h,h),B.k),B.aG,h,h),h,0,0,0)
x=e.c
w=A.bA(h,!0,h,A.cK(h,A.r(h,D.bxD,B.h,h,h,new A.u(B.C.j(0.45),h,A.ah(B.f.j(0.2),1),h,h,h,B.ad),h,48,h,h,h,h,h,48),B.G,!1,D.fdX,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.c0I(i,e),h,h,h,h,h,h,h,h,h,h,!1,B.aJ),!1,h,h,h,!1,h,!1,h,h,h,h,h,h,h,h,h,h,h,"Compartilhar "+x,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.a7,h)
v=B.C.j(0.45)
u=A.ah(B.f.j(0.2),1)
t=i.gafp()?B.df:B.c7
s=y.p
u=A.a([new A.ac(1/0,300,a0,h),a1,new A.B(new A.O(d,16,d,0),A.M(A.a([new A.dL(new C.c0J(a2),"Voltar",h),B.bF,w,B.ae,A.cK(h,A.r(h,A.al(t,i.gafp()?B.o:B.f,h,h,h,h),B.h,h,h,new A.u(v,h,u,h,h,h,B.ad),h,48,h,h,h,h,h,48),B.G,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.c0N(i),h,h,h,h,h,h,h,h,h,h,!1,B.aJ)],s),B.j,h,B.d,B.e,0,h,h),h)],s)
v=C.dBt(e,14)
t=A.a([A.d(x,h,h,h,h,h,D.e44,h,h,h)],s)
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
a1.push(A.r(h,A.d(a0[r],h,h,h,h,h,H.nY,h,h,h),B.h,h,h,new A.u(B.y,h,new A.br(p,p,p,p),new A.aB(q,q,q,q),h,h,B.k),h,h,h,h,I.h4,h,h,h))}for(a0=e.ax,w=y.S,a0=A.c3(a0,0,A.cx(3,f,w),A.a0(a0).c),q=a0.$ti,a0=new A.bi(a0,a0.gD(0),q.i("bi<at.E>")),q=q.i("at.E");a0.t();){o=a0.d
if(o==null)o=q.a(o)
n=new A.ap(999,999)
p=new A.as(F.ew,1,B.D,-1)
a1.push(A.r(h,A.d(o,h,h,h,h,h,H.nY,h,h,h),B.h,h,h,new A.u(B.y,h,new A.br(p,p,p,p),new A.aB(n,n,n,n),h,h,B.k),h,h,h,h,I.h4,h,h,h))}t.push(A.cs(B.az,a1,B.aM,h,8,8))
a0=A.M(A.a([new A.ac(104,156,v,h),B.eN,A.Z(A.x(t,B.n,h,B.d,B.e,0,B.i),1)],s),B.n,h,B.d,B.e,0,h,h)
a1=A.a([],s)
for(v=[D.A_,D.wg,D.A0],t=v.length,r=0;r<t;++r){m=v[r]
q=m===D.A0?0:8
l=i.d
if(l===$){l=i.d=i.a.d
k=l}else k=l
o=l.a===m?B.o:B.y
n=new A.ap(16,16)
p=new A.as(k.a===m?B.o:F.ew,1,B.D,-1)
a1.push(new A.aO(1,B.P,new A.B(new A.O(0,0,q,0),A.cK(h,A.r(h,A.x(A.a([A.al(C.evo(m),B.f,h,h,h,22),V.eO,A.d(C.e3J(m),h,h,h,h,h,B.hU,B.I,h,h)],s),B.j,h,B.d,B.e,0,B.i),B.h,h,h,new A.u(o,h,new A.br(p,p,p,p),new A.aB(n,n,n,n),h,h,B.k),h,h,h,h,O.a0y,h,h,h),B.G,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.c0O(i,m),h,h,h,h,h,h,h,h,h,h,!1,B.aJ),h),h))}a0=A.a([a0,B.d_,A.M(a1,B.j,h,B.d,B.e,0,h,h)],s)
if(i.gnY().a===D.wg){a1=A.a([B.aI,new A.B(B.bo,A.d("Seu progresso",h,h,h,h,h,E.cI,h,h,h),h)],s)
if(e.b==="tv")a1.push(A.M(A.a([A.Z(i.az8("Temporada",i.gnY().c,new C.c0P(i)),1),B.U,A.Z(i.az8("Epis\xf3dio",i.gnY().d,new C.c0Q(i)),1)],s),B.j,h,B.d,B.e,0,h,h))
else B.c.v(a1,A.a([A.Qr(B.o,h,F.ew,h,h,1,0,h,new C.c0R(i),B.l.U(i.gnY().b,0,1)),A.d(""+B.l.ac(i.gnY().b*100)+"% assistido",h,h,h,h,h,K.iZ,h,h,h)],s))
B.c.v(a0,a1)}a0.push(B.aI)
a0.push(new A.B(B.bo,A.d("Sua nota",h,h,h,h,h,E.cI,h,h,h),h))
a1=A.a([],s)
for(j=1;j<=5;++j){l=i.d
a1.push(A.b5(h,h,h,h,A.al(j<=(l===$?i.d=i.a.d:l).e?R.hN:An.jh,B.ai,h,h,h,30),h,h,new C.c0S(i,j),h,h,h,"Dar nota "+j+" de 5",h))}a0.push(A.M(a1,B.j,h,B.d,B.e,0,h,h))
a1=e.e
if(a1.length!==0)B.c.v(a0,A.a([B.a6,new A.B(B.bo,A.d("Sinopse",h,h,h,h,h,E.cI,h,h,h),h),A.d(a1,h,h,h,h,h,D.Tw,h,h,h)],s))
a1=e.y
if(a1.length!==0)B.c.v(a0,A.a([B.aI,new A.B(B.bo,A.d("Por que assistir",h,h,h,h,h,E.cI,h,h,h),h),A.d(a1,h,4,B.x,h,h,D.Tw,h,h,h),B.z,A.bA(h,!0,h,A.cK(h,A.r(h,D.dHD,B.h,h,h,new A.u(B.o,h,h,A.p(999),h,h,B.k),h,h,h,h,D.b4y,h,h,h),B.G,!1,D.f5K,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.c0T(i,e),h,h,h,h,h,h,h,h,h,h,!1,B.aJ),!1,h,h,h,!1,h,!1,h,h,h,h,h,h,h,h,h,h,h,"Ver tudo sobre por que assistir "+x,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.a7,h)],s))
a1=e.cy
if(a1.length!==0){x=A.a([B.aI,new A.B(B.bo,A.d("O que voc\xea ganha como estudante de Direito",h,h,h,h,h,E.cI,h,h,h),h)],s)
for(v=a1.length,r=0;r<a1.length;a1.length===v||(0,A.I)(a1),++r)x.push(new A.B(B.bo,new A.aU(B.E,B.d,B.e,B.n,h,B.i,h,0,A.a([D.bq9,B.ae,new A.aO(1,B.P,A.d(a1[r],h,h,h,h,h,D.e3g,h,h,h),h)],s),h),h))
B.c.v(a0,x)}a1=e.db
if(a1.length!==0){x=A.d("Temas para estudar depois",h,h,h,h,h,E.cI,h,h,h)
v=A.a([],s)
for(t=a1.length,r=0;r<a1.length;a1.length===t||(0,A.I)(a1),++r){q=new A.ap(999,999)
p=new A.as(F.ew,1,B.D,-1)
v.push(A.r(h,A.d(a1[r],h,h,h,h,h,H.nY,h,h,h),B.h,h,h,new A.u(B.y,h,new A.br(p,p,p,p),new A.aB(q,q,q,q),h,h,B.k),h,h,h,h,I.h4,h,h,h))}B.c.v(a0,A.a([B.X,new A.B(B.bo,x,h),A.cs(B.az,v,B.aM,h,8,8)],s))}a1=e.x
if(a1.length!==0)B.c.v(a0,A.a([B.bp,new A.B(B.bo,A.d("Trailer",h,h,h,h,h,E.cI,h,h,h),h),A.cK(h,A.dE(A.p(18),new A.aN(B.w,h,B.a_,B.v,A.a([A.hF("https://img.youtube.com/vi/"+a1+"/hqdefault.jpg",B.w,960,new C.c0U(),B.aV,!1,210,h,h,h,h,B.cj,1/0),A.r(h,D.btL,B.h,h,h,B.hF,h,68,h,h,h,h,h,68)],s),h),B.a1,h),B.G,!1,D.f6D,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.c0K(i,e),h,h,h,h,h,h,h,h,h,h,!1,B.aJ)],s))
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
t.push(A.r(h,A.d(a1[r],h,h,h,h,h,H.nY,h,h,h),B.h,h,h,new A.u(B.y,h,new A.br(p,p,p,p),new A.aB(q,q,q,q),h,h,B.k),h,h,h,h,I.h4,h,h,h))}B.c.v(a0,A.a([B.bp,new A.B(B.bo,v,h),A.cs(B.az,t,B.aM,h,8,8)],s))}a1=e.fr
if(a1.length!==0){x=A.d("Pr\xeamios e indica\xe7\xf5es",h,h,h,h,h,E.cI,h,h,h)
v=A.a([],s)
for(a1=A.c3(a1,0,A.cx(12,f,w),A.a0(a1).c),t=a1.$ti,a1=new A.bi(a1,a1.gD(0),t.i("bi<at.E>")),t=t.i("at.E");a1.t();){q=a1.d
if(q==null)q=t.a(q)
o=new A.ap(999,999)
p=new A.as(F.ew,1,B.D,-1)
v.push(A.r(h,A.d(q,h,h,h,h,h,H.nY,h,h,h),B.h,h,h,new A.u(B.y,h,new A.br(p,p,p,p),new A.aB(o,o,o,o),h,h,B.k),h,h,h,h,I.h4,h,h,h))}B.c.v(a0,A.a([B.aI,new A.B(B.bo,x,h),A.cs(B.az,v,B.aM,h,8,8)],s))}a1=e.dy
if(a1.length!==0){x=A.d("Parecidos para continuar",h,h,h,h,h,E.cI,h,h,h)
v=A.a([],s)
for(a1=A.c3(a1,0,A.cx(12,f,w),A.a0(a1).c),t=a1.$ti,a1=new A.bi(a1,a1.gD(0),t.i("bi<at.E>")),t=t.i("at.E");a1.t();){q=a1.d
if(q==null)q=t.a(q)
o=new A.ap(999,999)
p=new A.as(F.ew,1,B.D,-1)
v.push(A.r(h,A.d(q,h,h,h,h,h,H.nY,h,h,h),B.h,h,h,new A.u(B.y,h,new A.br(p,p,p,p),new A.aB(o,o,o,o),h,h,B.k),h,h,h,h,I.h4,h,h,h))}B.c.v(a0,A.a([B.aI,new A.B(B.bo,x,h),A.cs(B.az,v,B.aM,h,8,8)],s))}a1=e.CW
if(a1.length!==0)B.c.v(a0,A.a([B.aI,new A.B(B.bo,A.d("Elenco",h,h,h,h,h,E.cI,h,h,h),h),new A.ac(h,150,X.fU(!0,180,h,new C.c0L(e),A.c3(a1,0,A.cx(16,f,w),A.a0(a1).c).gD(0),h,h,B.eg,h,B.E,new C.c0M(),!1),h)],s))
a0.push(B.bp)
a0.push(i.bF0(e))
return A.by(h,B.L,A.bn(!0,h,A.a([new A.aN(B.V,h,B.a_,B.v,u,h),new A.B(new A.O(d,4,d,0),A.x(a0,B.n,h,B.d,B.e,0,B.i),h)],s),h,h,B.uk,h,h,B.B,!1),h,h,h)},
b9K(d){var x=null,w=this.c
w.toString
A.dk(B.J,x,new C.c0w(this,d),x,w,!0,!0,!0,x,x,x,!1,!1,y.H)},
BD(d){return this.bjE(d)},
bjE(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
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
r=A.a1(k)
q=A.ak(k)
l=s.c
if(l!=null)l.a_(y.q).f.aJ(D.dQb)
x=1
break
x=6
break
case 3:x=2
break
case 6:o=s.c
if(o==null){x=1
break}x=8
return A.b(A.dk(B.J,null,new C.c0z(l,d),null,o,!0,!0,!0,null,null,null,!1,!1,y.v),$async$BD)
case 8:if(f!==!0){x=1
break}o=d.c
n=A.T("[^a-z0-9]+",!0,!1,!1,!1)
m="estudos-juridicos-"+A.a6(o.toLowerCase(),n,"-")+".png"
n=$.rp()
l=A.a([Ai.RN(new Uint8Array(A.jb(l.a)),"image/png",m)],y.r)
x=9
return A.b(n.hq(0,Al.t8(A.a([m],y.s),l,o,C.eer(d))),$async$BD)
case 9:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$BD,w)},
G6(d,e){return this.b9v(d,e)},
b9v(d,e){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q,p,o,n
var $async$G6=A.h(function(f,g){if(f===1){u.push(g)
x=v}for(;;)switch(x){case 0:p=A.jA(d)
o=!1
x=p!=null?2:3
break
case 2:v=5
x=8
return A.b(A.iX(p,B.eb,null),$async$G6)
case 8:o=g
v=1
x=7
break
case 5:v=4
n=u.pop()
s=A.a1(n)
r=A.ak(n)
x=7
break
case 4:x=1
break
case 7:case 3:if(!o&&t.c!=null)t.c.a_(y.q).f.aJ(A.cI(null,null,null,null,null,B.v,null,A.d(e,null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$G6,w)},
blC(d){var x=A.en(d),w=x==null?null:x.hR()
if(w==null)return""
x=new C.c0C()
return A.n(x.$1(A.d9(w)))+"/"+A.n(x.$1(A.cA(w)))+"/"+A.cH(w)},
bF0(d){var x,w,v,u,t,s=this,r=null,q=s.blC(d.Q),p=A.d("Onde assistir",r,r,r,r,r,E.cI,r,r,r),o=d.cx,n=y.p
p=A.a([new A.B(B.bo,p,r),A.d(o.length===0?"Disponibilidade no Brasil ainda n\xe3o confirmada para esta obra. Toque para procurar nos servi\xe7os legais.":"Dispon\xedvel no Brasil nos servi\xe7os abaixo. Toque em um servi\xe7o para abrir e assistir.",r,r,r,r,r,A2.Tn,r,r,r)],n)
if(q.length!==0)B.c.v(p,A.a([B.ah,A.d("Disponibilidade atualizada em "+q+".",r,r,r,r,r,L.nV,r,r,r)],n))
p.push(B.a6)
x=o.length
if(x===0)p.push(s.axH("Procurar","Buscar disponibilidade legal no Brasil","","Procurar onde assistir",new C.c0D(s,d)))
else for(w=0;w<o.length;o.length===x||(0,A.I)(o),++w){v=o[w]
u=v.gaas()
t=v.d.length!==0||v.e.length!==0||v.f.length!==0?"Assistir agora":"Abrir servi\xe7o"
B.c.v(p,A.a([s.axH(t,u,v.c,v.a,new C.c0E(s,v,d)),B.X],n))}p.push(D.ebs)
return A.x(p,B.n,r,B.d,B.e,0,B.i)},
axH(d,e,f,g,h){var x=null,w=A.p(18),v=A.p(18),u=A.p(18),t=A.ah(F.ew,1),s=A.p(14),r=f.length===0?D.a3w:A.hF(f,B.w,156,new C.c0y(),B.aV,!1,x,x,x,x,"Logo de "+g,B.cj,x),q=y.p
return A.bA(x,!0,x,A.aX(!1,B.H,!0,w,A.aA(!1,v,!0,A.r(x,A.M(A.a([A.r(x,r,B.a1,x,x,new A.u(B.f,x,x,s,x,x,B.k),x,52,x,x,x,x,x,52),B.cf,A.Z(A.x(A.a([A.d(g,x,x,x,x,x,N.e2,x,x,x),B.cB,A.d(e,x,x,x,x,x,D.dWM,x,x,x)],q),B.n,x,B.d,B.e,0,B.i),1),B.ae,A.x(A.a([D.bq1,B.aa,A.d(d,x,x,x,x,x,A7.fB,B.I,x,x)],q),B.j,x,B.d,B.F,0,B.i)],q),B.j,x,B.d,B.e,0,x,x),B.h,x,B.K6,new A.u(x,x,t,u,x,x,B.k),x,x,x,x,B.hM,x,x,x),x,!0,x,x,x,x,new A.z("filmes-onde-assistir-"+g,y.O),x,x,x,x,x,x,h,x,x,x,x,x,x,x),B.h,B.y,0,x,x,x,x,x,B.R),!1,x,x,x,!1,x,!1,x,x,x,x,x,x,x,x,x,x,x,d+" em "+g+", "+e,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.a7,x)},
t_(d){var x=null,w=A.p(999),v=A.ah(F.ew,1)
return A.r(x,A.d(d,x,x,x,x,x,H.nY,x,x,x),B.h,x,x,new A.u(B.y,x,v,w,x,x,B.k),x,x,x,x,I.h4,x,x,x)},
az8(d,e,f){var x=null,w=A.p(16),v=A.ah(F.ew,1),u=y.p,t=A.x(A.a([A.d(d,x,x,x,x,x,L.nV,x,x,x),A.d(""+e,x,x,x,x,x,M.fk,x,x,x)],u),B.n,x,B.d,B.e,0,B.i),s=A.b5(x,x,x,x,D.bqI,x,x,new C.c0A(f,e),x,x,x,"Aumentar "+d,x),r=e>1?new C.c0B(f,e):x
return A.r(x,A.M(A.a([t,A.x(A.a([s,A.b5(x,x,x,x,D.bsi,x,x,r,x,x,x,"Diminuir "+d,x)],u),B.j,x,B.d,B.e,0,B.i)],u),B.j,x,B.eo,B.e,0,x,x),B.h,x,x,new A.u(B.y,x,v,w,x,x,B.k),x,x,x,x,B.hL,x,x,x)}}
C.a1K.prototype={
A(d){var x=null,w=A.p(24),v=A.kD(new C.cvh(),A.dE(A.p(18),A.dQu(new Uint8Array(A.jb(this.d)),B.w,x,x,B.aY,B.cQ,x,x,x),B.a1,x),B.qz,B.nn,x,new A.aZ(0,1,y.t),y.i),u=B.f.j(0.06),t=A.p(14),s=y.p
return A.r(x,A.ch(!0,A.dz(A.x(A.a([D.e82,B.aa,D.ef1,B.a6,v,B.a6,A.r(x,A.d(C.eer(this.c),x,x,x,x,x,D.dXU,x,x,x),B.h,x,x,new A.u(u,x,x,t,x,x,B.k),x,x,x,x,B.bc,x,x,x),B.a6,A.M(A.a([A.Z(A.fr(Ae.o_,x,new C.cvi(d),x),1),B.ae,A.Z(A.cp(A1.axb,D.f7H,new C.cvj(d),A.bP(B.o,x,x,x,x,x,x,x,x,x,x,x,x,x)),1)],s),B.j,x,B.d,B.e,0,x,x)],s),B.av,x,B.d,B.F,0,B.i),x,B.G,x,x,x,x,!1,B.B),B.W,!1),B.h,x,x,new A.u(B.qf,x,x,w,x,x,B.k),x,x,D.fb0,B.bc,Aj.qI,x,x,x)},
gr3(){return this.c}}
var z=a.updateTypes(["C(fI)","c(uJ)","C(yq)","yq()","o(fI,fI)","o(uJ,uJ)","c(CV)","V<c,@>(CV)","V<c,@>(uJ)","C(fI,L<c>)","c(+(c,L<fI>))","C(+(c,L<fI>))","aV<c,oE>(c,@)","V<c,@>(fI)","oE()","aV<c,V<c,@>>(c,oE)","S7(D)","~(oE)","a1K(D)","fI(V<c,@>)"])
C.dAz.prototype={
$1(d){return J.a3(d)},
$S:24}
C.dAA.prototype={
$1(d){return d.length!==0},
$S:1}
C.dBW.prototype={
$2(d,e){var x,w,v,u,t,s=A.eh()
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
u=B.b.cI(C.dKP(u==null?x.h(d,"logo"):u,!1),A.T("/t/p/w\\d+/",!0,!1,!1,!1),"/t/p/w185/")
t=x.h(d,"url")
if(t==null)t=x.h(d,"link")
if(t==null)t=x.h(d,"deep_link")
if(t==null)t=x.h(d,"href")
s.sf9(new C.uJ(v,w,u,C.aYP(t==null?x.h(d,"web_url"):t),C.aYP(x.h(d,"android_url")),C.aYP(x.h(d,"ios_url"))))}else{v=C.nt(d)
if(v.length===0)return
s.sf9(new C.uJ(v,e,"","","",""))}if(this.a.E(0,s.bk().a.toLowerCase()+"|"+s.bk().b))this.b.push(s.bk())},
$S:321}
C.dBY.prototype={
$1(d){var x,w,v,u,t,s=y.j
if(s.b(d))for(s=J.aj(d),x=this.a;s.t();)x.$2(s.gC(s),"assinatura")
else if(y.f.b(d))for(x=J.dl(d),x=x.gS(x),w=this.a;x.t();){v=x.gC(x)
u=v.a
u=u==null?null:B.b.q(J.a3(u))
if(u==null)u=""
t=D.akF.h(0,u.toLowerCase())
if(t==null||!s.b(v.b))continue
for(v=J.aj(s.a(v.b));v.t();)w.$2(v.gC(v),t)}},
$S:20}
C.dBX.prototype={
$2(d,e){var x,w,v=D.akV.h(0,d.b)
if(v==null)v=9
x=D.akV.h(0,e.b)
w=B.m.ab(v,x==null?9:x)
return w!==0?w:B.b.ab(d.a,e.a)},
$S:z+5}
C.brj.prototype={
$1(d){var x=d.b,w=d.a
return x.length===0?w:w+" \xb7 "+x},
$S:z+6}
C.brk.prototype={
$1(d){return d.aE()},
$S:z+7}
C.brl.prototype={
$1(d){return d.aE()},
$S:z+8}
C.bly.prototype={
$1(d){return d.b===this.a.h(0,"s")},
$S:z+2}
C.blz.prototype={
$0(){return D.wf},
$S:z+3}
C.dNs.prototype={
$1(d){return d.a},
$S:z+1}
C.dA0.prototype={
$2(d,e){var x
this.a.W(0,this.b.bk())
x=this.c
if((x.a.a&30)===0)x.cL(0,d.gkI(d))},
$S:180}
C.dA1.prototype={
$2(d,e){var x
this.a.W(0,this.b.bk())
x=this.c
if((x.a.a&30)===0)x.cL(0,null)},
$S:76}
C.dA2.prototype={
$0(){return null},
$S:12}
C.dHT.prototype={
$1(d){return d.a},
$S:z+1}
C.dMC.prototype={
$2(d,e){return B.c.aO(e,B.b.gdM((B.c.a3(d.ay," ")+" "+B.c.a3(d.ax," ")).toLowerCase()))},
$S:z+9}
C.dMr.prototype={
$1(d){return d.as>0},
$S:z+0}
C.dMs.prototype={
$2(d,e){var x=B.l.ab(e.as,d.as)
return x!==0?x:B.b.ab(e.f,d.f)},
$S:z+4}
C.dMt.prototype={
$1(d){return this.a.$2(d,A.a(["penal","crime","criminal","prisional","seguran\xe7a p\xfablica","seguranca publica"],y.s))},
$S:z+0}
C.dMu.prototype={
$1(d){return this.a.$2(d,A.a(["j\xfari","juri","tribunal","processo","militar"],y.s))},
$S:z+0}
C.dMv.prototype={
$1(d){return this.a.$2(d,A.a(["advocacia","advogado"],y.s))},
$S:z+0}
C.dMw.prototype={
$1(d){return this.a.$2(d,A.a(["direitos humanos","ambiental","consumidor"],y.s))},
$S:z+0}
C.dMx.prototype={
$1(d){return d.b==="tv"},
$S:z+0}
C.dMy.prototype={
$1(d){return B.c.k(d.ay,"Document\xe1rio")},
$S:z+0}
C.dMz.prototype={
$1(d){return d.a.toLowerCase()},
$S:z+10}
C.dMA.prototype={
$1(d){return B.c.k(d.ay,this.a)},
$S:z+0}
C.dMB.prototype={
$1(d){return J.cf(d.b)},
$S:z+11}
C.d_6.prototype={
$1(d){var x=this.a
if(x.c!=null)x.Iz()},
$S:5}
C.cZY.prototype={
$1(d){++this.a.a},
$S:25}
C.cZZ.prototype={
$1(d){},
$S:16}
C.cZF.prototype={
$2(d,e){return new A.aV(d,C.er7(J.cY(y.f.a(e),y.N,y.z)),y.I)},
$S:z+12}
C.cZG.prototype={
$1(d){return d.c.length!==0},
$S:z+0}
C.cZH.prototype={
$0(){},
$S:0}
C.cZO.prototype={
$1(d){return d.c.length!==0},
$S:z+0}
C.cZP.prototype={
$1(d){return d.aE()},
$S:z+13}
C.cZQ.prototype={
$0(){this.a.d=C.ecL(this.b)},
$S:0}
C.cZU.prototype={
$0(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h="obra_id",g=null,f=i.b,e=y.N,d=A.ck(f.f,e)
for(r=J.aj(i.c),q=y.f;r.t();){x=r.gC(r)
J.be(d,A.n(J.w(q.a(x),h)))}f.f=d
for(d=J.aj(i.a.a),r=y.z;d.t();){w=d.gC(d)
v=J.cY(q.a(w),e,r)
p=J.w(v,h)
o=p==null?g:B.b.q(J.a3(p))
u=o==null?"":o
if(J.aq(u)===0)continue
p=f.e
n=B.c.eB(D.a9l,new C.cZR(v),new C.cZS())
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
f.e.bm(0,s,new C.cZT())}},
$S:0}
C.cZR.prototype={
$1(d){return d.b===C.nt(this.a.h(0,"status"))},
$S:z+2}
C.cZS.prototype={
$0(){return D.wf},
$S:z+3}
C.cZT.prototype={
$0(){return D.d0T},
$S:z+14}
C.d__.prototype={
$2(d,e){return new A.aV(d,e.aE(),y.Y)},
$S:z+15}
C.cZV.prototype={
$0(){var x=this.a,w=A.c9(x.e,y.N,y.G)
w.m(0,this.b.a,this.c)
return x.e=w},
$S:0}
C.cZJ.prototype={
$0(){var x,w=this.a,v=A.ck(w.f,y.N)
w.f=v
x=this.b.a
v=v.k(0,x)
w=w.f
if(v)w.H(0,x)
else w.E(0,x)},
$S:0}
C.cZW.prototype={
$1(d){var x,w="Document\xe1rio",v=this.a,u=v.Ib(d)
switch(this.b){case"quero":x=u.a===D.A_
break
case"assistindo":x=u.a===D.wg
break
case"visto":x=u.a===D.A0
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
C.cZE.prototype={
$1(d){var x=this.a
if(x.c!=null)x.Hv(this.b)},
$S:5}
C.cZD.prototype={
$1(d){var x=this.b,w=this.a
return new C.S7(x,w.Ib(x),w.f.k(0,x.a),new C.cZB(w,x),new C.cZC(w,x),null)},
$S:z+16}
C.cZB.prototype={
$1(d){return this.a.BM(this.b,d)},
$S:z+17}
C.cZC.prototype={
$0(){return this.a.Hw(this.b)},
$S:0}
C.d_4.prototype={
$0(){var x=this.a
return x.l(new C.d_3(x,this.b))},
$S:0}
C.d_3.prototype={
$0(){return this.a.y=this.b.a},
$S:0}
C.d_5.prototype={
$0(){var x=this.a
return x.l(new C.d_2(x,this.b))},
$S:0}
C.d_2.prototype={
$0(){var x=this.a,w=this.b
return x.z=x.z===w?null:w},
$S:0}
C.d_1.prototype={
$2(d,e){return B.U},
$S:11}
C.d_0.prototype={
$2(d,e){return this.a.bh2(J.w(this.b,e))},
$S:23}
C.cZX.prototype={
$3(d,e,f){return D.aXt},
$S:66}
C.cZM.prototype={
$1(d){var x=this.a
return x.l(new C.cZL(x,d))},
$S:3}
C.cZL.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.cZA.prototype={
$1(d){var x=this
return new A.jQ(new C.cZz(x.a,x.b,x.c,x.d,x.e),null)},
$S:72}
C.cZz.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=A.ab(d,B.T,y.l).w.a.a>=1024?32:16,l=o.a,k=B.b.q(l.a).toLowerCase(),j=o.b,i=o.c,h=j.aFJ(i),g=A.a0(h).i("R<1>"),f=A.G(new A.R(h,new C.cZv(k),g),g.i("J.E"))
if(i==="assistindo")B.c.b9(f,new C.cZw(j))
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
w=j.awV(d)
v=A.al(o.d,B.o,n,n,n,26)
u=A.Z(A.d(o.e,n,n,n,n,n,M.fk,n,n,n),1)
t=f.length
s=t===1?"obra":"obras"
r=y.p
l=A.a([new A.B(new A.O(m,0,m,0),A.x(A.a([A.M(A.a([w,B.U,v,B.ae,u,A.d(""+t+" "+s,n,n,n,n,n,A6.TU,n,n,n)],r),B.j,n,B.d,B.e,0,n,n),B.M,A.d(h,n,n,n,n,n,Ac.awN,n,n,n),B.a6,A.cT(n,B.t,!1,n,!0,B.v,n,A.cW(),n,n,n,n,n,n,2,A.eb(n,new A.cb(4,A.p(999),B.A),n,B.ek,n,n,n,n,!0,n,n,n,n,n,n,B.y,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,K.iZ,"Buscar nesta lista",n,n,n,n,n,n,n,n,n,n,!0,!0,!1,n,D.bqP,n,n,n,n,n,n,n,n,n,n,n,n,n),B.G,!0,n,n,!0,n,!1,n,B.aH,n,n,n,new A.z("filmes-atalho-busca-"+i,x),n,n,n,n,n,1,n,n,!1,"\u2022",n,new C.cZx(l,e),n,n,n,!1,n,n,!1,n,!0,n,B.ak,n,n,n,n,n,n,n,n,n,n,n,B.bz,!0,B.ag,n,B.aQ,n,n,n,n)],r),B.n,n,B.d,B.e,0,B.i),n)],r)
if(f.length===0){j=A.p(20)
l.push(new A.B(new A.O(m,20,m,0),A.r(n,A.x(A.a([D.a38,B.X,A.d(g,n,n,n,n,n,P.Au,B.I,n,n)],r),B.j,n,B.d,B.e,0,B.i),B.h,n,n,new A.u(B.y,n,n,j,n,n,B.k),n,n,n,n,B.ma,n,n,1/0),n))}else if(i==="descobrir"&&k.length===0)for(h=C.eee(f),g=h.length,q=0;q<h.length;h.length===g||(0,A.I)(h),++q){p=h[q]
l.push(j.ajw(p.a,p.b,m))}else l.push(new A.B(new A.O(m,20,m,0),A.dh(new C.cZy(j,f,d,e)),n))
return A.by(n,B.L,A.ch(!0,A.bn(!0,n,l,n,n,D.b2z,n,n,B.B,!1),B.W,!0),n,n,new A.z("filmes-atalho-tela-"+i,x))},
$S:1465}
C.cZv.prototype={
$1(d){var x=this.a
return x.length===0||B.b.k((d.c+" "+d.d+" "+B.c.a3(d.ay," ")+" "+B.c.a3(d.ch," ")).toLowerCase(),x)},
$S:z+0}
C.cZw.prototype={
$2(d,e){var x=this.a,w=B.l.ab(x.Ib(e).b,x.Ib(d).b)
return w!==0?w:B.b.ab(d.c,e.c)},
$S:z+4}
C.cZx.prototype={
$1(d){return this.b.$1(new C.cZu(this.a,d))},
$S:3}
C.cZu.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.cZy.prototype={
$2(d,e){var x=this,w=null,v=x.b
return A.nQ(w,B.G,new A.kB(B.m.U(B.l.eN(e.b/144),2,6),16,12,0.5096525096525096,w),new C.cZt(x.a,v,x.c,x.d),v.length,w,w,B.d5,!0)},
$S:127}
C.cZt.prototype={
$2(d,e){var x=this,w=x.b,v=w[e],u=x.a
return A.de(B.aO,new C.aft(v,u.Ib(v),u.f.k(0,w[e].a),new C.cZs(u,w,e,x.c,x.d),null),B.h,B.aN)},
$S:1466}
C.cZs.prototype={
$0(){var x=0,w=A.l(y.H),v=this
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:x=2
return A.b(v.a.Hv(v.b[v.c]),$async$$0)
case 2:if(v.d.e!=null)v.e.$1(new C.cZr())
return A.j(null,w)}})
return A.k($async$$0,w)},
$S:2}
C.cZr.prototype={
$0(){},
$S:0}
C.cZI.prototype={
$0(){var x=this
return x.a.b8p(x.b,x.c,x.d)},
$S:0}
C.cZK.prototype={
$0(){return A.dp(this.a)},
$S:0}
C.cZN.prototype={
$0(){return this.a.Hv(this.b)},
$S:0}
C.dBv.prototype={
$4(d,e,f,g){if(g)return e
return A.tL(e,B.d9,B.CS,f==null?0:1)},
$C:"$4",
$R:4,
$S:1467}
C.dBu.prototype={
$3(d,e,f){return B.kT},
$S:58}
C.c0x.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.c0H.prototype={
$3(d,e,f){return C.dBt(this.a,0)},
$S:119}
C.c0J.prototype={
$0(){return A.dp(this.a)},
$S:0}
C.c0I.prototype={
$0(){return this.a.BD(this.b)},
$S:0}
C.c0N.prototype={
$0(){var x=this.a
x.l(new C.c0G(x))
x.a.c5W()},
$S:0}
C.c0G.prototype={
$0(){var x=this.a
return x.e=!x.gafp()},
$S:0}
C.c0O.prototype={
$0(){var x=this.a,w=x.gnY(),v=this.b,u=x.gnY().a===v?D.wf:v
return x.Py(w.bYL(v===D.A0?1:x.gnY().b,u))},
$S:0}
C.c0P.prototype={
$1(d){var x=this.a
return x.Py(x.gnY().bYg(d))},
$S:28}
C.c0Q.prototype={
$1(d){var x=this.a
return x.Py(x.gnY().bXp(d))},
$S:28}
C.c0R.prototype={
$1(d){var x=this.a
return x.Py(x.gnY().bYa(d))},
$S:56}
C.c0S.prototype={
$0(){var x=this.a,w=x.gnY(),v=this.b
return x.Py(w.bY2(x.gnY().e===v?0:v))},
$S:0}
C.c0T.prototype={
$0(){return this.a.b9K(this.b)},
$S:0}
C.c0K.prototype={
$0(){return this.a.G6("https://www.youtube.com/watch?v="+this.b.x,"N\xe3o foi poss\xedvel abrir o trailer agora.")},
$S:0}
C.c0U.prototype={
$3(d,e,f){var x=null
return A.r(x,x,B.h,B.y,x,x,x,210,x,x,x,x,x,x)},
$S:42}
C.c0M.prototype={
$2(d,e){return B.cf},
$S:11}
C.c0L.prototype={
$2(d,e){var x=null,w=this.a.CW[e],v=w.a,u=A.ah(F.ew,1),t=w.c
t=t.length===0?D.a3l:A.hF(t,B.w,216,new C.c0F(),B.aV,!1,x,x,x,x,"Foto de "+v,B.cj,x)
u=A.a([A.r(x,t,B.a1,x,x,new A.u(B.y,x,u,x,x,x,B.ad),x,72,x,x,x,x,x,72),B.M,A.d(v,x,2,B.x,x,x,A_.U9,B.I,x,x)],y.p)
t=w.b
if(t.length!==0)u.push(A.d(t,x,2,B.x,x,x,D.dW6,B.I,x,x))
return new A.ac(92,x,A.x(u,B.j,x,B.d,B.e,0,B.i),new A.z("filmes-ator-"+v,y.O))},
$S:11}
C.c0F.prototype={
$3(d,e,f){return D.a3l},
$S:123}
C.c0w.prototype={
$1(d){return A.Dn(new C.c0v(this.a,this.b,d),null,!1,0.82,null,0.96,0.45)},
$S:133}
C.c0v.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q="Document\xe1rio",p=A.aR(A.r(r,r,B.h,r,r,new A.u(F.ew,r,r,A.p(999),r,r,B.k),r,5,r,r,r,r,r,46),r,r,r),o=this.b,n=C.dBt(o,12),m=o.c,l=A.d(m,r,r,r,r,r,D.e1l,r,r,r)
if(B.c.k(o.ay,q))x=q
else x=o.b==="tv"?"S\xe9rie":"Filme"
x=A.a([x],y.s)
w=o.f
if(w.length!==0)x.push(w)
if(o.gfn().length!==0)x.push(o.gfn())
w=o.as
if(w>0)x.push("Nota "+B.l.aS(w,1))
w=y.p
x=A.a([p,B.bJ,A.M(A.a([new A.ac(64,96,n,r),B.cf,A.Z(A.x(A.a([l,B.ah,A.d(B.c.a3(x," \xb7 "),r,r,r,r,r,K.iZ,r,r,r)],w),B.n,r,B.d,B.e,0,B.i),1),A.b5(r,r,r,r,A8.ea,r,D.fc1,new C.c0s(this.c),r,r,r,"Fechar",r)],w),B.n,r,B.d,B.e,0,r,r),B.d_,new A.B(B.bo,A.d("Por que um estudante de Direito deveria ver",r,r,r,r,r,E.cI,r,r,r),r),A.d(o.y,r,r,r,r,r,D.e59,r,r,r)],w)
p=o.cy
if(p.length!==0){n=A.a([B.d_,new A.B(B.bo,A.d("O que voc\xea ganha assistindo",r,r,r,r,r,E.cI,r,r,r),r)],w)
for(l=p.length,v=0;v<p.length;p.length===l||(0,A.I)(p),++v)n.push(new A.B(B.ce,new A.aU(B.E,B.d,B.e,B.n,r,B.i,r,0,A.a([D.bs_,B.ae,new A.aO(1,B.P,A.d(p[v],r,r,r,r,r,D.e0g,r,r,r),r)],w),r),r))
B.c.v(x,n)}p=o.db
if(p.length!==0){n=A.d("Temas para estudar depois",r,r,r,r,r,E.cI,r,r,r)
l=A.a([],w)
for(u=p.length,v=0;v<p.length;p.length===u||(0,A.I)(p),++v){t=new A.ap(999,999)
s=new A.as(F.ew,1,B.D,-1)
l.push(A.r(r,A.d(p[v],r,r,r,r,r,H.nY,r,r,r),B.h,r,r,new A.u(B.y,r,new A.br(s,s,s,s),new A.aB(t,t,t,t),r,r,B.k),r,r,r,r,I.h4,r,r,r))}B.c.v(x,A.a([B.z,new A.B(B.bo,n,r),A.cs(B.az,l,B.aM,r,8,8),B.X,D.emr],w))}p=o.e
if(p.length!==0)B.c.v(x,A.a([B.d_,new A.B(B.bo,A.d("Sinopse",r,r,r,r,r,E.cI,r,r,r),r),A.d(p,r,r,r,r,r,D.e_u,r,r,r)],w))
x.push(B.d_)
x.push(new A.B(B.bo,A.d("Onde assistir",r,r,r,r,r,E.cI,r,r,r),r))
p=o.cx
x.push(A.d(p.length===0?"Disponibilidade no Brasil ainda n\xe3o confirmada para esta obra.":new A.aa(p,new C.c0t(),A.a0(p).i("aa<1,c>")).a3(0," \xb7 "),r,r,r,r,r,D.Tw,r,r,r))
x.push(B.d_)
p=A.p(18)
x.push(A.r(r,D.eaD,B.h,r,r,new A.u(B.y,r,A.ah(F.ew,1),p,r,r,B.k),r,r,r,r,B.ac,r,r,r))
x.push(B.aI)
x.push(A.bA(r,!0,r,A.cK(r,A.r(r,D.dHS,B.h,r,r,new A.u(B.o,r,r,A.p(999),r,r,B.k),r,r,r,r,B.i9,r,r,r),B.G,!1,D.f4o,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.c0u(this.a,o),r,r,r,r,r,r,r,r,r,r,!1,B.aJ),!1,r,r,r,!1,r,!1,r,r,r,r,r,r,r,r,r,r,r,"Compartilhar "+m,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.a7,r))
return A.r(r,A.bn(!0,r,x,e,r,D.b5n,r,r,B.B,!1),B.h,r,r,D.aKa,r,r,D.fa6,r,r,r,r,r)},
$S:581}
C.c0s.prototype={
$0(){return A.ad(this.a,!1).bX()},
$S:0}
C.c0t.prototype={
$1(d){return d.a+" ("+d.gaas().toLowerCase()+")"},
$S:z+1}
C.c0u.prototype={
$0(){return this.a.BD(this.b)},
$S:0}
C.c0z.prototype={
$1(d){return new C.a1K(this.b,this.a.a,null)},
$S:z+18}
C.c0C.prototype={
$1(d){return B.b.aN(B.m.n(d),2,"0")},
$S:32}
C.c0D.prototype={
$0(){var x=this.b,w=x.z
x=w.length!==0?w:"https://br.justwatch.com/br/busca?q="+A.hH(1,B.b.q(x.c),B.aU,!0)
return this.a.G6(x,"N\xe3o foi poss\xedvel abrir a busca de onde assistir agora.")},
$S:0}
C.c0E.prototype={
$0(){var x=this.b,w=this.c
return this.a.G6(x.c48(w.c,w.z),"N\xe3o foi poss\xedvel abrir "+x.a+" agora.")},
$S:0}
C.c0y.prototype={
$3(d,e,f){return D.a3w},
$S:123}
C.c0A.prototype={
$0(){return this.a.$1(this.b+1)},
$S:0}
C.c0B.prototype={
$0(){return this.a.$1(this.b-1)},
$S:0}
C.cvh.prototype={
$3(d,e,f){var x=null,w=B.l.U(e,0,1)
return A.fC(A.hz(A.hQ(B.w,f,x,0.92+0.08*e,x,x),new A.v(0,36*(1-e))),x,w)},
$S:74}
C.cvi.prototype={
$0(){A.ad(this.a,!1).aH(!1)
return null},
$S:0}
C.cvj.prototype={
$0(){A.ad(this.a,!1).aH(!0)
return null},
$S:0};(function installTearOffs(){var x=a._static_1
x(C,"ebW","ese",19)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.c0,[C.dAz,C.dAA,C.dBY,C.brj,C.brk,C.brl,C.bly,C.dNs,C.dHT,C.dMr,C.dMt,C.dMu,C.dMv,C.dMw,C.dMx,C.dMy,C.dMz,C.dMA,C.dMB,C.d_6,C.cZY,C.cZZ,C.cZG,C.cZO,C.cZP,C.cZR,C.cZW,C.cZE,C.cZD,C.cZB,C.cZX,C.cZM,C.cZA,C.cZv,C.cZx,C.dBv,C.dBu,C.c0H,C.c0P,C.c0Q,C.c0R,C.c0U,C.c0F,C.c0w,C.c0t,C.c0z,C.c0C,C.c0y,C.cvh])
x(A.Q,[C.uJ,C.CV,C.fI,C.oE])
x(A.cM,[C.dBW,C.dBX,C.dA0,C.dA1,C.dMC,C.dMs,C.cZF,C.d__,C.d_1,C.d_0,C.cZz,C.cZw,C.cZy,C.cZt,C.c0M,C.c0L,C.c0v])
w(C.yq,A.fk)
x(A.cm,[C.blz,C.dA2,C.cZH,C.cZQ,C.cZU,C.cZS,C.cZT,C.cZV,C.cZJ,C.cZC,C.d_4,C.d_3,C.d_5,C.d_2,C.cZL,C.cZu,C.cZs,C.cZr,C.cZI,C.cZK,C.cZN,C.c0x,C.c0J,C.c0I,C.c0N,C.c0G,C.c0O,C.c0S,C.c0T,C.c0K,C.c0s,C.c0u,C.c0D,C.c0E,C.c0A,C.c0B,C.cvi,C.cvj])
x(A.Y,[C.Kp,C.S7])
x(A.a7,[C.aU7,C.aJ5])
x(A.a_,[C.aft,C.a1K])})()
A.bE(b.typeUniverse,JSON.parse('{"S7":{"Y":[],"m":[]},"a1K":{"a_":[],"m":[]},"Kp":{"Y":[],"m":[]},"aU7":{"a7":["Kp"]},"aft":{"a_":[],"m":[]},"aJ5":{"a7":["S7"]}}'))
var y=(function rtii(){var x=A.K
return{w:x("a2<c,c>"),V:x("q<CV>"),W:x("q<F>"),T:x("q<a9<bK>>"),M:x("q<a9<~>>"),Z:x("q<fI>"),X:x("q<+(c,L<fI>)>"),y:x("q<uJ>"),s:x("q<c>"),p:x("q<m>"),r:x("q<pY>"),j:x("L<@>"),L:x("L<o>"),I:x("aV<c,oE>"),Y:x("aV<c,V<c,@>>"),P:x("V<c,@>"),f:x("V<@,@>"),E:x("aa<+(c,L<fI>),c>"),G:x("oE"),l:x("d7"),b:x("bK"),K:x("Q"),d:x("fI"),N:x("c"),m:x("lk<c>"),t:x("aZ<U>"),O:x("z<c>"),_:x("R<+(c,L<fI>)>"),a:x("bC<pu?>"),J:x("aT<pu?>"),q:x("ff"),v:x("C"),i:x("U"),z:x("@"),S:x("o"),n:x("pu?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aAP=new A.f1(0,-0.25)
D.Vp=new A.f1(0.55,-0.25)
D.aIJ=new A.u(Ah.xB,null,null,B.eS,B.rc,null,B.k)
D.aKa=new A.u(B.y,null,null,B.jC,null,null,B.k)
D.aRJ=new A.F(1,0.10980392156862745,0.07058823529411765,0.023529411764705882,B.p)
D.aRL=new A.F(1,0.0392156862745098,0.06274509803921569,0.1411764705882353,B.p)
D.aRN=new A.F(1,0.12156862745098039,0.0392156862745098,0.054901960784313725,B.p)
D.aSY=new A.F(1,0.023529411764705882,0.09411764705882353,0.08627450980392157,B.p)
D.aT8=new A.F(1,1,0.4196078431372549,0.5411764705882353,B.p)
D.aWh=new A.F(1,0.44313725490196076,0.24705882352941178,0.07058823529411765,B.p)
D.aTc=new A.F(1,0.16470588235294117,0.023529411764705882,0.050980392156862744,B.p)
D.aXt=new A.fX(D.aTc,!0,null,null)
D.a38=new A.a4(B.Eb,40,B.c6,null,null,null)
D.e9a=new A.E("Nada aqui ainda. Descubra uma obra e marque Quero ver, Assistindo ou J\xe1 vi.",null,P.Au,B.I,null,null,null,null,null,null,null)
D.cyS=x([D.a38,B.X,D.e9a],y.p)
D.aXH=new A.ea(B.B,B.d,B.e,B.j,null,B.i,null,0,D.cyS,null)
D.b2q=new A.O(0,0,22,0)
D.b2z=new A.O(0,12,0,48)
D.b4y=new A.O(18,13,18,13)
D.b5n=new A.O(22,12,22,40)
D.b6d=new A.O(7,4,7,4)
D.b6n=new A.O(8,5,8,5)
D.enx=new A.E("Filmes, em segundos",null,N.e2,null,null,null,B.x,null,2,null,null)
D.ekv=new A.E("Busque por t\xedtulo, s\xe9rie ou tema jur\xeddico",null,Q.Ua,null,null,null,B.x,null,2,null,null)
D.cuQ=x([D.enx,B.aD,D.ekv],y.p)
D.aXM=new A.ea(B.B,B.d,B.e,B.n,null,B.i,null,0,D.cuQ,null)
D.b7y=new A.aO(1,B.P,D.aXM,null)
D.bq1=new A.a4(A0.hp,20,B.f,null,null,null)
D.bq9=new A.a4(T.em,20,B.o,null,null,null)
D.bqv=new A.a4(R.hN,13,B.ai,null,null,null)
D.bqI=new A.a4(Ak.nr,null,B.f,null,null,null)
D.bqP=new A.a4(B.cX,20,B.c6,null,null,null)
D.bs_=new A.a4(T.em,21,B.o,null,null,null)
D.bsi=new A.a4(Ao.NW,null,B.f,null,null,null)
D.a3l=new A.a4(B.jO,34,B.c6,null,null,null)
D.btL=new A.a4(B.dO,38,B.f,null,null,null)
D.bo6=new A.ag(61807,"MaterialIcons",!1)
D.a3w=new A.a4(D.bo6,28,B.o,null,null,null)
D.aWY=new A.F(1,0.996078431372549,0.792156862745098,0.792156862745098,B.p)
D.buI=new A.a4(B.c_,22,D.aWY,null,null,null)
D.bxD=new A.a4(Z.mg,null,B.f,null,null,null)
D.c6b=x(["Android","Apple","Web"],y.s)
D.wf=new C.yq(0,"nenhum")
D.A_=new C.yq(1,"quero")
D.wg=new C.yq(2,"assistindo")
D.A0=new C.yq(3,"visto")
D.a9l=x([D.wf,D.A_,D.wg,D.A0],A.K("q<yq>"))
D.a8j=x(["Tribunal do J\xfari"],y.s)
D.h7=x([],y.V)
D.hs=x([],y.y)
D.d9C=new C.fI("reserva-12-homens","movie","12 Homens e uma Senten\xe7a","","","1957","https://image.tmdb.org/t/p/w500/hKEWugvbTwi1Dt6NFbXi2ZZI2uK.jpg","https://image.tmdb.org/t/p/w780/hKEWugvbTwi1Dt6NFbXi2ZZI2uK.jpg","","D\xfavida razo\xe1vel e argumenta\xe7\xe3o no j\xfari.","","",8.5,0,B.t,D.a8j,B.t,D.h7,D.hs,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.c3x=x(["Direito Militar"],y.s)
D.d9I=new C.fI("reserva-questao-honra","movie","Quest\xe3o de Honra","","","1992","https://image.tmdb.org/t/p/w500/rLOk4z9zL1tTukIYV56P94aZXKk.jpg","https://image.tmdb.org/t/p/w780/rLOk4z9zL1tTukIYV56P94aZXKk.jpg","","Interrogat\xf3rio, hierarquia e prova.","","",7.7,0,B.t,D.c3x,B.t,D.h7,D.hs,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.cmB=x(["Direito Ambiental"],y.s)
D.d9L=new C.fI("reserva-erin","movie","Erin Brockovich","","","2000","https://image.tmdb.org/t/p/w500/eMs20iUQyZVs05Ck7Q0LNnRsstr.jpg","https://image.tmdb.org/t/p/w780/eMs20iUQyZVs05Ck7Q0LNnRsstr.jpg","","Investiga\xe7\xe3o e a\xe7\xe3o coletiva.","","",7.5,0,B.t,D.cmB,B.t,D.h7,D.hs,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.Qi=x(["Direitos Humanos"],y.s)
D.d9D=new C.fI("reserva-nuremberg","movie","Julgamento em Nuremberg","","","1961","https://image.tmdb.org/t/p/w500/b6vYatvui1EXeFYfpDX4rcbueuP.jpg","https://image.tmdb.org/t/p/w780/b6vYatvui1EXeFYfpDX4rcbueuP.jpg","","Responsabilidade de ju\xedzes e Estado.","","",8.2,0,B.t,D.Qi,B.t,D.h7,D.hs,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.OZ=x(["Advocacia"],y.s)
D.d9x=new C.fI("reserva-saul","tv","Better Call Saul","","","2015","https://image.tmdb.org/t/p/w500/fC2HDm5t0kHl7mTm7jxMR31b7by.jpg","https://image.tmdb.org/t/p/w780/fC2HDm5t0kHl7mTm7jxMR31b7by.jpg","","\xc9tica, capta\xe7\xe3o e queda de um advogado.","","",8.7,0,B.t,D.OZ,B.t,D.h7,D.hs,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.d9y=new C.fI("reserva-suits","tv","Suits","","","2011","https://image.tmdb.org/t/p/w500/rV15ooTsZrGyfHCwY1VmU4wRNrL.jpg","https://image.tmdb.org/t/p/w780/rV15ooTsZrGyfHCwY1VmU4wRNrL.jpg","","Negocia\xe7\xe3o e estrat\xe9gia em escrit\xf3rio.","","",8.2,0,B.t,D.OZ,B.t,D.h7,D.hs,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.c3X=x(["Crime Organizado"],y.s)
D.d9F=new C.fI("reserva-poderoso","movie","O Poderoso Chef\xe3o","","","1972","https://image.tmdb.org/t/p/w500/7AVzq5kRt6reBH4fJMi2tLivx9H.jpg","https://image.tmdb.org/t/p/w780/7AVzq5kRt6reBH4fJMi2tLivx9H.jpg","","Poder, fam\xedlia e Estado paralelo.","","",8.7,0,B.t,D.c3X,B.t,D.h7,D.hs,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.d9M=new C.fI("reserva-advogado-diabo","movie","O Advogado do Diabo","","","1997","https://image.tmdb.org/t/p/w500/g3qav44s4d26hGWYkaGUt6rGAtm.jpg","https://image.tmdb.org/t/p/w780/g3qav44s4d26hGWYkaGUt6rGAtm.jpg","","Ambi\xe7\xe3o e \xe9tica profissional.","","",7.5,0,B.t,D.OZ,B.t,D.h7,D.hs,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.d9K=new C.fI("reserva-filadelfia","movie","Filad\xe9lfia","","","1993","https://image.tmdb.org/t/p/w500/jhWEZEcR639aNiNdGvIhjc8JLHP.jpg","https://image.tmdb.org/t/p/w780/jhWEZEcR639aNiNdGvIhjc8JLHP.jpg","","Discrimina\xe7\xe3o e acesso \xe0 Justi\xe7a.","","",7.9,0,B.t,D.Qi,B.t,D.h7,D.hs,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.d9H=new C.fI("reserva-matar-passaro","movie","O Sol \xe9 para Todos","","","1962","https://image.tmdb.org/t/p/w500/o5icF9TCe8Ld5bWy19rPwsNyLLv.jpg","https://image.tmdb.org/t/p/w780/o5icF9TCe8Ld5bWy19rPwsNyLLv.jpg","","Defesa, preconceito e devido processo.","","",8.3,0,B.t,D.a8j,B.t,D.h7,D.hs,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.d9z=new C.fI("reserva-how-get-away","tv","How to Get Away with Murder","","","2014","https://image.tmdb.org/t/p/w500/llEtOsaRoVoNN0dtsYenAvelNxX.jpg","https://image.tmdb.org/t/p/w780/llEtOsaRoVoNN0dtsYenAvelNxX.jpg","","Prova, defesa criminal e reviravoltas.","","",7.7,0,B.t,Y.Fl,B.t,D.h7,D.hs,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.d9B=new C.fI("reserva-law-order","tv","Law & Order","","","1990","https://image.tmdb.org/t/p/w500/jfzUd2PFv66J7cMnTMdUVu7dacE.jpg","https://image.tmdb.org/t/p/w780/jfzUd2PFv66J7cMnTMdUVu7dacE.jpg","","Investiga\xe7\xe3o e acusa\xe7\xe3o epis\xf3dio a epis\xf3dio.","","",7.8,0,B.t,Y.Fl,B.t,D.h7,D.hs,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.cbJ=x(["Responsabilidade Civil"],y.s)
D.d9E=new C.fI("reserva-veredito","movie","O Veredito","","","1982","https://image.tmdb.org/t/p/w500/m3DdNJZfBcsTiFe0SwsLChWavrG.jpg","https://image.tmdb.org/t/p/w780/m3DdNJZfBcsTiFe0SwsLChWavrG.jpg","","Erro m\xe9dico e reconstru\xe7\xe3o de um advogado.","","",7.7,0,B.t,D.cbJ,B.t,D.h7,D.hs,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.clm=x(["Direito Empresarial"],y.s)
D.d9J=new C.fI("reserva-rede-social","movie","A Rede Social","","","2010","https://image.tmdb.org/t/p/w500/ArX2aYf4qlZJRw9ML2HqVOobkDS.jpg","https://image.tmdb.org/t/p/w780/ArX2aYf4qlZJRw9ML2HqVOobkDS.jpg","","Sociedade, contratos e propriedade intelectual.","","",7.4,0,B.t,D.clm,B.t,D.h7,D.hs,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.c41=x(["Direito Financeiro"],y.s)
D.d9A=new C.fI("reserva-grande-aposta","movie","A Grande Aposta","","","2015","https://image.tmdb.org/t/p/w500/isuQWbJPbjybBEWdcCaBUPmU0XO.jpg","https://image.tmdb.org/t/p/w780/isuQWbJPbjybBEWdcCaBUPmU0XO.jpg","","Mercado, regula\xe7\xe3o e crise de 2008.","","",7.4,0,B.t,D.c41,B.t,D.h7,D.hs,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.cmd=x(["Sistema Prisional"],y.s)
D.d9G=new C.fI("reserva-carandiru","movie","Carandiru","","","2003","https://image.tmdb.org/t/p/w500/bkq8RsbCb7ugW0ZmsD8SYEvQWSp.jpg","https://image.tmdb.org/t/p/w780/bkq8RsbCb7ugW0ZmsD8SYEvQWSp.jpg","","Pris\xe3o brasileira e direitos do preso.","","",7.6,0,B.t,D.cmd,B.t,D.h7,D.hs,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.ciT=x(["Seguran\xe7a P\xfablica"],y.s)
D.d9w=new C.fI("reserva-tropa","movie","Tropa de Elite","","","2007","https://image.tmdb.org/t/p/w500/9why6lawCQ61LBH4mf6Qob7ifc5.jpg","https://image.tmdb.org/t/p/w780/9why6lawCQ61LBH4mf6Qob7ifc5.jpg","","Pol\xedcia, corrup\xe7\xe3o e Estado.","","",8,0,B.t,D.ciT,B.t,D.h7,D.hs,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.d9v=new C.fI("reserva-central","movie","Central do Brasil","","","1998","https://image.tmdb.org/t/p/w500/mxPuOyRJQbfopmXxHrY8d5lrMlK.jpg","https://image.tmdb.org/t/p/w780/mxPuOyRJQbfopmXxHrY8d5lrMlK.jpg","","Brasil profundo, cartas e dignidade.","","",8.2,0,B.t,D.Qi,B.t,D.h7,D.hs,B.t,B.t,B.t,B.t,B.t,"","","",0,0,0)
D.Pl=x([D.d9C,D.d9I,D.d9L,D.d9D,D.d9x,D.d9y,D.d9F,D.d9M,D.d9K,D.d9H,D.d9z,D.d9B,D.d9E,D.d9J,D.d9A,D.d9G,D.d9w,D.d9v],y.Z)
D.dxY=new A.X("filmes","Filmes")
D.dvO=new A.X("series","S\xe9ries")
D.dzn=new A.X("docs","Document\xe1rios")
D.coI=x([A3.rO,D.dxY,D.dvO,D.dzn],A.K("q<+(c,c)>"))
D.aT7=new A.F(0.5490196078431373,0.9019607843137255,0.09803921568627451,0.25882352941176473,B.p)
D.dM5=new A.eI(D.aT7,B.N,14)
D.cRd=x([D.dM5],A.K("q<eI>"))
D.d8v={flatrate:0,assinatura:1,streaming:2,incluido:3,free:4,gratis:5,ads:6,anuncios:7,rent:8,aluguel:9,buy:10,compra:11}
D.akF=new A.a2(D.d8v,["assinatura","assinatura","assinatura","assinatura","gratis","gratis","anuncios","anuncios","aluguel","aluguel","compra","compra"],y.w)
D.d8s={assinatura:0,gratis:1,anuncios:2,aluguel:3,compra:4}
D.akV=new A.a2(D.d8s,[0,1,2,3,4],A.K("a2<c,o>"))
D.Ra={"12 Homens e uma Senten\xe7a":0,"Quest\xe3o de Honra":1,"Erin Brockovich":2,"Julgamento em Nuremberg":3,"Better Call Saul":4,Suits:5,"O Poderoso Chef\xe3o":6,"O Advogado do Diabo":7,"Filad\xe9lfia":8,"O Sol \xe9 para Todos":9,"How to Get Away with Murder":10,"Law & Order":11,"O Veredito":12,"A Rede Social":13,"A Grande Aposta":14,Carandiru:15,"Tropa de Elite":16,"Central do Brasil":17}
D.d0b=new A.a2(D.Ra,["Um jurado obriga os outros onze a olhar a prova de novo, sem pressa e sem preconceito. Para quem estuda Direito, \xe9 uma aula viva de d\xfavida razo\xe1vel, \xf4nus da prova e argumenta\xe7\xe3o: uma condena\xe7\xe3o n\xe3o pode nascer de impress\xe3o, precisa resistir a perguntas s\xe9rias. Repare como cada certeza inicial cai quando algu\xe9m pergunta de onde ela veio, como a testemunha \xe9 testada sem gritaria e como o grupo separa fato, infer\xeancia e antipatia pelo r\xe9u. \xc9 o filme para assistir antes de estudar Tribunal do J\xfari, prova penal e sustenta\xe7\xe3o oral, porque mostra que convencer n\xe3o \xe9 falar mais alto, \xe9 desmontar a d\xfavida ponto a ponto.","Um advogado militar precisa provar que uma ordem ilegal, vinda de cima, causou a morte de um soldado. A obra mostra interrogat\xf3rio, hierarquia, lealdade e o limite entre obedecer e cometer crime. Para o estudante, o ganho est\xe1 em ver como uma tese se constr\xf3i: primeiro o acordo f\xe1cil, depois a prova que n\xe3o fecha, depois a pergunta certa na hora certa diante da testemunha mais poderosa da sala. Ajuda em Direito Militar, Direito Penal e processo, e ensina que autoridade n\xe3o substitui prova, nem ordem de superior apaga responsabilidade.","Uma assistente sem diploma de Direito investiga contamina\xe7\xe3o de \xe1gua e junta centenas de fam\xedlias contra uma empresa poderosa. Mostra que caso grande come\xe7a com documento, visita, escuta e prova bem organizada. Para quem estuda, \xe9 a parte que a faculdade quase n\xe3o mostra: ir at\xe9 a pessoa, ouvir a hist\xf3ria inteira, cruzar prontu\xe1rio, endere\xe7o e data, e transformar sofrimento solto em prova que um juiz consegue ler. Fortalece responsabilidade civil, Direito Ambiental e a\xe7\xe3o coletiva, e ensina que confian\xe7a do cliente tamb\xe9m \xe9 t\xe9cnica de trabalho.","Ju\xedzes que serviram a um regime criminoso s\xe3o julgados depois da guerra. A pergunta central continua atual: obedecer \xe0 lei injusta protege quem participou da injusti\xe7a? Para o estudante de Direito, \xe9 o filme que obriga a pensar al\xe9m do artigo decorado, porque coloca frente a frente legalidade, consci\xeancia, Direitos Humanos e responsabilidade do Estado. Repare nos argumentos da defesa, que s\xe3o tecnicamente bons, e em como a acusa\xe7\xe3o responde sem apelar s\xf3 para emo\xe7\xe3o. Ajuda em Direito Internacional, justi\xe7a de transi\xe7\xe3o e argumenta\xe7\xe3o moral com base jur\xeddica.","A queda lenta de Jimmy McGill mostra como pequenas concess\xf5es viram fraude, capta\xe7\xe3o indevida e crime. \xc9 estudo de \xe9tica profissional sem discurso pronto, epis\xf3dio ap\xf3s epis\xf3dio. Para o estudante, vale porque ningu\xe9m acorda um dia decidindo virar criminoso: a s\xe9rie mostra a desculpa de cada passo, o cliente que n\xe3o devia aceitar, o atalho que parece inofensivo e o pre\xe7o que chega depois. Ajuda no Estatuto da OAB, em conflito de interesse e em processo penal, e treina o olhar para reconhecer o momento exato em que a linha foi cruzada.","Negocia\xe7\xe3o, estrat\xe9gia e bastidores de um grande escrit\xf3rio, com o risco permanente de um segredo destruir carreiras. Ajuda a ver Direito Empresarial como jogo de prova, prazo, reputa\xe7\xe3o e acordo. Para o estudante, o valor est\xe1 menos no glamour e mais no m\xe9todo: preparar a reuni\xe3o, conhecer o documento do outro lado, saber o que n\xe3o revelar e perceber quando o acordo vale mais que a vit\xf3ria no tribunal. Tamb\xe9m serve de alerta, porque o segredo da dupla \xe9 exerc\xedcio ilegal da profiss\xe3o, e a s\xe9rie mostra o custo de sustentar uma mentira profissional.","Uma fam\xedlia criminosa funciona como Estado paralelo, com regra, puni\xe7\xe3o e lealdade pr\xf3prias. Para o estudante, ajuda a entender crime organizado, poder informal e por que institui\xe7\xe3o fraca abre espa\xe7o para m\xe1fia. Repare que a fam\xedlia vende prote\xe7\xe3o, resolve disputa e cobra obedi\xeancia, exatamente o que o Estado deveria fazer e n\xe3o faz. Isso rende estudo s\xe9rio de Direito Penal, corrup\xe7\xe3o e sociologia jur\xeddica, e treina a leitura de estrutura criminosa: quem manda, quem executa, quem lava o dinheiro e quem protege de fora.","Um advogado talentoso troca \xe9tica por vit\xf3ria, dinheiro e vaidade. A obra \xe9 um alerta direto para quem vai advogar: ganhar a qualquer custo pode custar cliente, fam\xedlia e a pr\xf3pria consci\xeancia. Para o estudante, repare na sequ\xeancia das concess\xf5es: primeiro defender quem ele sabe que \xe9 culpado usando truque, depois aceitar o cliente que n\xe3o devia, depois chamar vaidade de ambi\xe7\xe3o saud\xe1vel. Ajuda no Estatuto da OAB, na defesa criminal e na responsabilidade do advogado, e deixa a pergunta que todo profissional deveria fazer antes de aceitar um caso.","Um advogado demitido por preconceito processa o escrit\xf3rio e precisa provar discrimina\xe7\xe3o diante de um j\xfari tamb\xe9m cheio de preconceitos. \xc9 aula de igualdade, prova e coragem profissional. Para o estudante, o ponto forte \xe9 ver como se prova o que ningu\xe9m admite: documento, compara\xe7\xe3o com colegas, contradi\xe7\xe3o de testemunha e a coragem de sustentar a tese diante de quem j\xe1 decidiu contra. Fortalece Direito Constitucional, Direito do Trabalho e acesso \xe0 Justi\xe7a, e treina empatia sem perder a t\xe9cnica.","Atticus Finch defende um homem negro acusado injustamente em uma cidade racista. Mostra devido processo, presun\xe7\xe3o de inoc\xeancia e o dever de defender mesmo quando a multid\xe3o j\xe1 condenou. Para o estudante, \xe9 a defesa t\xe9cnica feita com calma: pergunta curta, prova confrontada, testemunha desmontada sem humilhar, e a coragem de perder sabendo que fez o trabalho certo. Ajuda em presun\xe7\xe3o de inoc\xeancia, Tribunal do J\xfari e Direitos Humanos, e ensina que o advogado n\xe3o defende s\xf3 o cliente, defende o processo inteiro.","Uma professora de Direito Penal usa casos reais e segredos perigosos para ensinar defesa criminal. Mostra prova, estrat\xe9gia e o pre\xe7o de cruzar a linha entre defender e encobrir. Para o estudante, vale pelo racioc\xednio de caso: \xe1libi, contradi\xe7\xe3o, prova que falta e a pergunta que muda o rumo do julgamento. Mas assista com olhar cr\xedtico, porque a s\xe9rie romantiza atalho ilegal, e justamente a\xed est\xe1 o estudo: separar a t\xe9cnica de defesa, que \xe9 leg\xedtima, do encobrimento, que \xe9 crime. Ajuda em Direito Penal, processo penal e \xe9tica profissional.","Cada epis\xf3dio separa investiga\xe7\xe3o policial e acusa\xe7\xe3o no tribunal. \xc9 uma forma r\xe1pida de ver inqu\xe9rito, den\xfancia, prova, acordo e julgamento funcionando em sequ\xeancia. Para o estudante, o formato \xe9 o professor: metade do epis\xf3dio mostra como a prova nasce e pode nascer errada, a outra metade mostra o que sobra dela diante do juiz. Ajuda a separar os pap\xe9is de pol\xedcia, Minist\xe9rio P\xfablico, defesa e juiz, e treina leitura de caso sem se apaixonar pela primeira vers\xe3o dos fatos. \xd3timo para revisar processo penal em epis\xf3dios curtos.","Um advogado em decad\xeancia enfrenta um caso de erro m\xe9dico contra institui\xe7\xe3o poderosa. Mostra responsabilidade civil, prova pericial e reconstru\xe7\xe3o profissional sem romantizar a advocacia. Para o estudante, repare no trabalho invis\xedvel: achar a testemunha certa, preparar o perito, aguentar a press\xe3o pelo acordo e decidir quando o julgamento vale o risco para o cliente. Ajuda em responsabilidade civil, indeniza\xe7\xe3o e prova pericial, e ensina que reputa\xe7\xe3o profissional se reconstr\xf3i com preparo, n\xe3o com discurso.","A cria\xe7\xe3o do Facebook vira disputa por sociedade, ideia, contrato e dinheiro. Para estudante, \xe9 mapa pr\xe1tico de Direito Empresarial, propriedade intelectual e prova de autoria. Repare como tudo que n\xe3o foi escrito vira briga depois: quem era s\xf3cio, de quem era a ideia, o que foi prometido numa conversa. Ajuda em contratos, sociedade e propriedade intelectual, e deixa a li\xe7\xe3o mais \xfatil da advocacia preventiva: acordo bom \xe9 acordo escrito antes do dinheiro aparecer.","Poucas pessoas enxergam a fraude do mercado imobili\xe1rio antes da crise de 2008. Mostra regula\xe7\xe3o fraca, incentivo perverso e como documento financeiro esconde risco. Para o estudante de Direito, o ganho \xe9 entender que fraude grande raramente \xe9 um vil\xe3o s\xf3: \xe9 regra mal feita, fiscal que n\xe3o fiscaliza, banco que lucra com o risco dos outros e contrato que ningu\xe9m l\xea. Ajuda em Direito Financeiro, regula\xe7\xe3o e responsabilidade, e treina leitura cr\xedtica de documento t\xe9cnico, habilidade que serve em qualquer \xe1rea.","A vida dentro do pres\xeddio e o massacre de 1992 mostram o sistema prisional brasileiro sem maquiagem. Ajuda a estudar direitos do preso, viol\xeancia estatal e fal\xeancia da pena. Para o estudante, \xe9 o encontro entre a lei de execu\xe7\xe3o penal e a realidade: o que a norma promete em sa\xfade, dignidade e ressocializa\xe7\xe3o, e o que a superlota\xe7\xe3o entrega. Fortalece execu\xe7\xe3o penal, Direitos Humanos e responsabilidade do Estado, e treina o olhar humano sem perder o rigor jur\xeddico ao analisar um massacre cometido por agentes p\xfablicos.","Pol\xedcia, corrup\xe7\xe3o, tr\xe1fico e press\xe3o pol\xedtica se misturam no Rio de Janeiro. A obra ajuda a discutir seguran\xe7a p\xfablica, abuso de autoridade e limite da for\xe7a do Estado. Para o estudante, o estudo est\xe1 em separar efic\xe1cia de legalidade: uma opera\xe7\xe3o pode funcionar e ainda assim violar direito, e \xe9 o Direito que diz onde a for\xe7a p\xfablica para. Ajuda em Direito Penal, abuso de autoridade e corrup\xe7\xe3o, e rende debate s\xe9rio sobre o que o Estado pode fazer em nome da ordem.","Uma ex-professora que escreve cartas para analfabetos atravessa o Brasil com um menino em busca do pai. Mostra dignidade, acesso a direitos e o Brasil que n\xe3o aparece no processo. Para o estudante, \xe9 o lembrete de que por tr\xe1s de cada peti\xe7\xe3o existe uma pessoa que muitas vezes nem consegue ler o que assinou. Ajuda em dignidade da pessoa humana, Direito de Fam\xedlia, crian\xe7a e adolescente e acesso \xe0 Justi\xe7a, e treina a escuta que nenhum c\xf3digo ensina."],y.w)
D.d0c=new A.a2(D.Ra,["Depois de um julgamento por homic\xeddio, doze jurados se re\xfanem para decidir se um jovem \xe9 culpado de matar o pai. Ao discutirem as provas, preconceitos, pressa e certezas fracas de cada um v\xeam \xe0 tona, e um \xfanico jurado obriga o grupo a olhar o caso de novo.","Um jovem advogado da Marinha, conhecido por fechar acordos, \xe9 designado para defender dois fuzileiros acusados de matar um colega. Ao lado de uma colega mais determinada, ele investiga a alega\xe7\xe3o de que os dois cumpriram uma ordem disciplinar n\xe3o oficial, colocando a conduta dos oficiais superiores sob suspeita.","Uma m\xe3e de tr\xeas filhos, em dificuldade financeira, consegue emprego em um escrit\xf3rio de advocacia e percebe registros m\xe9dicos ligados a moradores de uma cidade vizinha. Ao investigar, ela descobre uma poss\xedvel tentativa de uma grande empresa de esconder a contamina\xe7\xe3o que adoece a comunidade.","Em 1947, quatro ju\xedzes alem\xe3es que serviram ao regime nazista s\xe3o julgados por um tribunal militar por crimes contra a humanidade. O juiz presidente ouve testemunhas e provas enquanto acusa\xe7\xe3o e defesa debatem at\xe9 onde vai a responsabilidade de quem aplicou leis injustas.","Seis anos antes de conhecer Walter White, um advogado pequeno e endividado tenta sobreviver e encontrar seu lugar no mundo. Trabalhando ao lado de um homem que resolve problemas por fora da lei, ele come\xe7a a jornada que o transforma em advogado de criminosos.","Um jovem brilhante que abandonou a faculdade entra por acaso numa entrevista em um grande escrit\xf3rio de Nova York, fugindo de um neg\xf3cio de drogas que deu errado. Um advogado experiente, cansado dos formados convencionais, aposta nele, e os dois formam uma dupla improv\xe1vel no mundo jur\xeddico.","Uma poderosa fam\xedlia criminosa \xedtalo-americana atravessa lealdade, influ\xeancia e conflito na Nova York do p\xf3s-guerra. Depois que o patriarca sobrevive a um atentado, o filho mais novo assume a prote\xe7\xe3o da fam\xedlia e \xe9 puxado para o mundo que sempre tentou evitar.","Um advogado de defesa ambicioso da Fl\xf3rida aceita um cargo prestigiado em um escrit\xf3rio de Nova York, onde o sucesso vem com apostas cada vez maiores. Conforme a carreira decola, ele come\xe7a a suspeitar que o chefe tem um plano muito mais sombrio.","Um advogado demitido de um grande escrit\xf3rio por preconceito processa os antigos chefes e precisa provar a discrimina\xe7\xe3o diante de um j\xfari tamb\xe9m cheio de preconceitos. Ao lado dele, um advogado inicialmente relutante aprende a enxergar o caso e a pessoa por tr\xe1s do processo.","Numa pequena cidade do Alabama, duas crian\xe7as exploram a vizinhan\xe7a e se perguntam sobre um vizinho recluso. O pai delas, advogado vi\xfavo, assume a defesa de um homem negro acusado de um crime, expondo as crian\xe7as ao racismo e ao preconceito da cidade.","Um grupo ambicioso de estudantes de Direito e a brilhante e misteriosa professora de defesa criminal se envolvem numa trama de assassinato que amea\xe7a abalar a universidade e mudar a vida de todos.","Detetives investigam crimes graves, juntam provas e interrogam suspeitos at\xe9 a pris\xe3o. Depois, a promotoria prepara o caso para o tribunal, e as duas equipes enfrentam perguntas dif\xedceis sobre prova, responsabilidade e justi\xe7a em Nova York.","Um advogado em decad\xeancia recebe um caso de erro m\xe9dico que parecia destinado a um acordo fora do tribunal. Ao preparar o processo, ele decide levar a quest\xe3o ao j\xfari, buscando responsabilizar os culpados e reconstruir a pr\xf3pria reputa\xe7\xe3o.","Um estudante e programador de Harvard desenvolve uma ideia que cresce e vira uma rede social global. Com o sucesso v\xeam riqueza e influ\xeancia, mas tamb\xe9m complica\xe7\xf5es pessoais e jur\xeddicas, incluindo processos movidos por pessoas do passado dele.","Enquanto o mercado imobili\xe1rio dos Estados Unidos caminha para o colapso de 2008, alguns poucos de fora do sistema enxergam os sinais de alerta e apostam contra ele. As apostas atraem outros investidores e revelam por dentro o sistema financeiro \xe0 beira da crise.","Um m\xe9dico entra num pres\xeddio brasileiro superlotado para conduzir um programa de preven\xe7\xe3o \xe0 AIDS e come\xe7a a ouvir as hist\xf3rias dos presos. O dia a dia deles revela uma comunidade complexa, marcada por pobreza, crime, rela\xe7\xf5es, humor, doen\xe7a e tens\xe3o crescente atr\xe1s dos muros.","Com o Rio se preparando para a visita do papa em 1997, um capit\xe3o de uma unidade policial de elite recebe a miss\xe3o de reduzir o perigo dos traficantes numa favela pr\xf3xima. No meio da opera\xe7\xe3o, ele procura um sucessor, enquanto os recrutas enfrentam a press\xe3o de policiar uma cidade violenta e complexa.","Uma ex-professora que escreve cartas para quem n\xe3o sabe ler parte com um menino cuja m\xe3e morreu em busca do pai que ele nunca conheceu. A viagem pelo Brasil aproxima os dois companheiros improv\xe1veis."],y.w)
D.cbs=x(["Treina argumenta\xe7\xe3o e escuta antes de concluir","Mostra d\xfavida razo\xe1vel funcionando na pr\xe1tica","Ajuda a separar fato, infer\xeancia e preconceito","\xd3timo para revisar Tribunal do J\xfari e prova penal"],y.s)
D.ce9=x(["Tribunal do J\xfari","D\xfavida razo\xe1vel","\xd4nus da prova","Argumenta\xe7\xe3o jur\xeddica"],y.s)
D.dBs=new A.aG("Um jurado obriga os outros onze a olhar a prova de novo, sem pressa e sem preconceito. Para quem estuda Direito, \xe9 uma aula viva de d\xfavida razo\xe1vel, \xf4nus da prova e argumenta\xe7\xe3o: uma condena\xe7\xe3o n\xe3o pode nascer de impress\xe3o, precisa resistir a perguntas s\xe9rias.",D.cbs,D.ce9)
D.c9w=x(["Mostra como construir prova contra autoridade","Treina leitura de depoimento e contradi\xe7\xe3o","Ajuda em Direito Militar e Direito Penal","Ensina a sustentar tese sob press\xe3o"],y.s)
D.cAS=x(["Direito Militar","Obedi\xeancia hier\xe1rquica","Prova testemunhal","Interrogat\xf3rio"],y.s)
D.dCP=new A.aG("Um advogado militar precisa provar que uma ordem ilegal, vinda de cima, causou a morte de um soldado. A obra mostra interrogat\xf3rio, hierarquia, lealdade e o limite entre obedecer e cometer crime.",D.c9w,D.cAS)
D.chE=x(["Mostra investiga\xe7\xe3o e coleta de prova","Ajuda em responsabilidade civil e ambiental","Ensina valor de ouvir cliente e comunidade","Mostra a\xe7\xe3o coletiva na pr\xe1tica"],y.s)
D.c6t=x(["Direito Ambiental","Responsabilidade civil","A\xe7\xe3o coletiva","Prova documental"],y.s)
D.dAR=new A.aG("Uma assistente sem diploma de Direito investiga contamina\xe7\xe3o de \xe1gua e junta centenas de fam\xedlias contra uma empresa poderosa. Mostra que caso grande come\xe7a com documento, visita, escuta e prova bem organizada.",D.chE,D.c6t)
D.cGX=x(["Fortalece Direitos Humanos e Direito Internacional","Mostra responsabilidade de agentes do Estado","Ajuda a pensar lei injusta e consci\xeancia","Treina argumenta\xe7\xe3o moral com base jur\xeddica"],y.s)
D.coA=x(["Direitos Humanos","Direito Internacional","Responsabilidade do Estado","Justi\xe7a de transi\xe7\xe3o"],y.s)
D.dCl=new A.aG("Ju\xedzes que serviram a um regime criminoso s\xe3o julgados depois da guerra. A pergunta central continua atual: obedecer \xe0 lei injusta protege quem participou da injusti\xe7a?",D.cGX,D.coA)
D.cpw=x(["Mostra \xe9tica da advocacia em situa\xe7\xf5es reais","Ajuda a reconhecer conflito de interesse","Treina leitura de motiva\xe7\xe3o e consequ\xeancia","\xd3timo para Estatuto da OAB e processo penal"],y.s)
D.c8z=x(["\xc9tica profissional","Estatuto da OAB","Capta\xe7\xe3o de clientela","Crime organizado"],y.s)
D.dAO=new A.aG("A queda lenta de Jimmy McGill mostra como pequenas concess\xf5es viram fraude, capta\xe7\xe3o indevida e crime. \xc9 estudo de \xe9tica profissional sem discurso pronto, epis\xf3dio ap\xf3s epis\xf3dio.",D.cpw,D.c8z)
D.ca2=x(["Treina negocia\xe7\xe3o e leitura de risco","Mostra contratos e disputas empresariais","Ajuda em \xe9tica e exerc\xedcio ilegal da profiss\xe3o","Ensina import\xe2ncia de prepara\xe7\xe3o e documento"],y.s)
D.cGW=x(["Direito Empresarial","Negocia\xe7\xe3o","Contratos","\xc9tica profissional"],y.s)
D.dBy=new A.aG("Negocia\xe7\xe3o, estrat\xe9gia e bastidores de um grande escrit\xf3rio, com o risco permanente de um segredo destruir carreiras. Ajuda a ver Direito Empresarial como jogo de prova, prazo, reputa\xe7\xe3o e acordo.",D.ca2,D.cGW)
D.cin=x(["Ajuda em crime organizado e Direito Penal","Mostra poder, corrup\xe7\xe3o e Estado paralelo","Treina an\xe1lise de estrutura criminosa","\xd3timo para sociologia jur\xeddica"],y.s)
D.cf4=x(["Crime organizado","Corrup\xe7\xe3o","Estado e poder","Sociologia jur\xeddica"],y.s)
D.dD3=new A.aG("Uma fam\xedlia criminosa funciona como Estado paralelo, com regra, puni\xe7\xe3o e lealdade pr\xf3prias. Para o estudante, ajuda a entender crime organizado, poder informal e por que institui\xe7\xe3o fraca abre espa\xe7o para m\xe1fia.",D.cin,D.cf4)
D.csB=x(["Mostra limite \xe9tico da defesa","Ajuda em Estatuto da OAB e processo penal","Treina perceber manipula\xe7\xe3o e vaidade","Ensina que t\xe9cnica sem \xe9tica vira risco"],y.s)
D.cxs=x(["\xc9tica profissional","Defesa criminal","Estatuto da OAB","Responsabilidade do advogado"],y.s)
D.dDz=new A.aG("Um advogado talentoso troca \xe9tica por vit\xf3ria, dinheiro e vaidade. A obra \xe9 um alerta direto para quem vai advogar: ganhar a qualquer custo pode custar cliente, fam\xedlia e a pr\xf3pria consci\xeancia.",D.csB,D.cxs)
D.cQP=x(["Fortalece Direito Constitucional e igualdade","Mostra prova de discrimina\xe7\xe3o no trabalho","Ajuda em Direito do Trabalho","Treina empatia e argumenta\xe7\xe3o em j\xfari"],y.s)
D.czm=x(["Igualdade","Discrimina\xe7\xe3o","Direito do Trabalho","Acesso \xe0 Justi\xe7a"],y.s)
D.dCe=new A.aG("Um advogado demitido por preconceito processa o escrit\xf3rio e precisa provar discrimina\xe7\xe3o diante de um j\xfari tamb\xe9m cheio de preconceitos. \xc9 aula de igualdade, prova e coragem profissional.",D.cQP,D.czm)
D.cIG=x(["Ajuda em presun\xe7\xe3o de inoc\xeancia","Mostra racismo e erro judici\xe1rio","Treina defesa t\xe9cnica e humanidade","\xd3timo para Tribunal do J\xfari"],y.s)
D.c6E=x(["Presun\xe7\xe3o de inoc\xeancia","Devido processo legal","Tribunal do J\xfari","Direitos Humanos"],y.s)
D.dCV=new A.aG("Atticus Finch defende um homem negro acusado injustamente em uma cidade racista. Mostra devido processo, presun\xe7\xe3o de inoc\xeancia e o dever de defender mesmo quando a multid\xe3o j\xe1 condenou.",D.cIG,D.c6E)
D.c8a=x(["Treina racioc\xednio de defesa criminal","Mostra prova, \xe1libi e contradi\xe7\xe3o","Ajuda em processo penal","Alerta sobre \xe9tica e encobrimento"],y.s)
D.c9o=x(["Direito Penal","Processo Penal","Prova criminal","\xc9tica profissional"],y.s)
D.dAQ=new A.aG("Uma professora de Direito Penal usa casos reais e segredos perigosos para ensinar defesa criminal. Mostra prova, estrat\xe9gia e o pre\xe7o de cruzar a linha entre defender e encobrir.",D.c8a,D.c9o)
D.clp=x(["Mostra fluxo do processo penal","Ajuda a separar pol\xedcia, acusa\xe7\xe3o e juiz","Treina leitura de caso e prova","\xd3timo para revisar processo penal"],y.s)
D.cKJ=x(["Processo Penal","Inqu\xe9rito policial","Minist\xe9rio P\xfablico","Julgamento"],y.s)
D.dCu=new A.aG("Cada epis\xf3dio separa investiga\xe7\xe3o policial e acusa\xe7\xe3o no tribunal. \xc9 uma forma r\xe1pida de ver inqu\xe9rito, den\xfancia, prova, acordo e julgamento funcionando em sequ\xeancia.",D.clp,D.cKJ)
D.c8S=x(["Ajuda em responsabilidade civil","Mostra prova pericial e erro m\xe9dico","Treina persist\xeancia e prepara\xe7\xe3o","Ensina peso de acordo contra julgamento"],y.s)
D.caj=x(["Responsabilidade civil","Erro m\xe9dico","Prova pericial","Indeniza\xe7\xe3o"],y.s)
D.dC8=new A.aG("Um advogado em decad\xeancia enfrenta um caso de erro m\xe9dico contra institui\xe7\xe3o poderosa. Mostra responsabilidade civil, prova pericial e reconstru\xe7\xe3o profissional sem romantizar a advocacia.",D.c8S,D.caj)
D.c0e=x(["Ajuda em sociedade e contratos","Mostra propriedade intelectual na pr\xe1tica","Treina leitura de conflito entre s\xf3cios","Ensina valor de acordo escrito"],y.s)
D.ccT=x(["Direito Empresarial","Propriedade intelectual","Contratos","Sociedade"],y.s)
D.dBL=new A.aG("A cria\xe7\xe3o do Facebook vira disputa por sociedade, ideia, contrato e dinheiro. Para estudante, \xe9 mapa pr\xe1tico de Direito Empresarial, propriedade intelectual e prova de autoria.",D.c0e,D.ccT)
D.cQT=x(["Ajuda em Direito Financeiro e regula\xe7\xe3o","Mostra fraude e conflito de interesse","Treina leitura cr\xedtica de mercado","Ensina impacto social de crise econ\xf4mica"],y.s)
D.c34=x(["Direito Financeiro","Regula\xe7\xe3o","Fraude","Crise de 2008"],y.s)
D.dBE=new A.aG("Poucas pessoas enxergam a fraude do mercado imobili\xe1rio antes da crise de 2008. Mostra regula\xe7\xe3o fraca, incentivo perverso e como documento financeiro esconde risco.",D.cQT,D.c34)
D.cH0=x(["Fortalece execu\xe7\xe3o penal e Direitos Humanos","Mostra realidade prisional brasileira","Ajuda em responsabilidade do Estado","Treina olhar humano sem perder rigor"],y.s)
D.c86=x(["Execu\xe7\xe3o penal","Sistema prisional","Direitos Humanos","Responsabilidade do Estado"],y.s)
D.dAD=new A.aG("A vida dentro do pres\xeddio e o massacre de 1992 mostram o sistema prisional brasileiro sem maquiagem. Ajuda a estudar direitos do preso, viol\xeancia estatal e fal\xeancia da pena.",D.cH0,D.c86)
D.ciJ=x(["Ajuda em Direito Penal e seguran\xe7a p\xfablica","Mostra corrup\xe7\xe3o e abuso de autoridade","Treina debate sobre for\xe7a policial","Ensina separar efic\xe1cia de legalidade"],y.s)
D.cm6=x(["Seguran\xe7a p\xfablica","Abuso de autoridade","Corrup\xe7\xe3o","Direito Penal"],y.s)
D.dBX=new A.aG("Pol\xedcia, corrup\xe7\xe3o, tr\xe1fico e press\xe3o pol\xedtica se misturam no Rio de Janeiro. A obra ajuda a discutir seguran\xe7a p\xfablica, abuso de autoridade e limite da for\xe7a do Estado.",D.ciJ,D.cm6)
D.chL=x(["Fortalece Direitos Humanos e dignidade","Mostra acesso \xe0 Justi\xe7a fora do tribunal","Ajuda em Direito de Fam\xedlia e crian\xe7a","Treina empatia com realidade brasileira"],y.s)
D.cdk=x(["Dignidade da pessoa humana","Direito de Fam\xedlia","Crian\xe7a e adolescente","Acesso \xe0 Justi\xe7a"],y.s)
D.dBi=new A.aG("Uma ex-professora que escreve cartas para analfabetos atravessa o Brasil com um menino em busca do pai. Mostra dignidade, acesso a direitos e o Brasil que n\xe3o aparece no processo.",D.chL,D.cdk)
D.d0d=new A.a2(D.Ra,[D.dBs,D.dCP,D.dAR,D.dCl,D.dAO,D.dBy,D.dD3,D.dDz,D.dCe,D.dCV,D.dAQ,D.dCu,D.dC8,D.dBL,D.dBE,D.dAD,D.dBX,D.dBi],A.K("a2<c,+(c,L<c>,L<c>)>"))
D.d0T=new C.oE(D.A_,0,1,1,0)
D.d0U=new C.oE(D.wf,0,1,1,0)
D.d9O=new A.v(0,1350)
D.aLs=new A.pg(!1,!1,B.o,!1,90,!0,!0,null)
D.dGf=new A.dJ(D.aLs,null)
D.drY=new A.dU(0,0,0,0,null,null,D.dGf,null)
D.bq5=new A.a4(B.df,20,B.o,null,null,null)
D.dsb=new A.dU(null,8,8,null,null,null,D.bq5,null)
D.c4A=x([B.qp,B.kc,B.ot],y.W)
D.bYk=new A.aY(B.a8,B.aB,B.Q,D.c4A,B.z_,null)
D.aIU=new A.u(null,null,null,null,null,D.bYk,B.k)
D.b05=new A.co(D.aIU,B.aG,null,null)
D.dsj=new A.dU(0,0,0,0,null,null,D.b05,null)
D.dsQ=new A.ap(42,42)
D.dsR=new A.ap(56,56)
D.Hd=new A.ae(0,0,1080,1350)
D.dFL=new A.ae(72,1085,1008,1197)
D.arz=new A.ae(72,1222,156,1306)
D.arA=new A.ae(72,150,502,795)
D.buZ=new A.a4(Af.qW,20,B.f,null,null,null)
D.elt=new A.E("Ver tudo",null,A9.bT,null,null,null,null,null,null,null,null)
D.cdB=x([D.buZ,B.O,D.elt],y.p)
D.dHD=new A.aU(B.E,B.d,B.F,B.j,null,B.i,null,0,D.cdB,null)
D.bxu=new A.a4(Z.mg,20,B.f,null,null,null)
D.ejk=new A.E("Compartilhar esta obra",null,N.e2,null,null,null,null,null,null,null,null)
D.cKu=x([D.bxu,B.ae,D.ejk],y.p)
D.dHS=new A.aU(B.E,B.am,B.e,B.j,null,B.i,null,0,D.cKu,null)
D.d6t={actor:0,actress:1,cast:2,elenco:3}
D.dKU=new A.c5(D.d6t,4,A.K("c5<c>"))
D.emA=new A.E("N\xe3o foi poss\xedvel gerar a imagem para compartilhar agora.",null,null,null,null,null,null,null,null,null,null)
D.dQb=new A.ef(D.emA,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.dW6=new A.t(!0,B.c6,null,null,null,null,11.5,null,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dWM=new A.t(!0,B.c6,null,null,null,null,null,null,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Tw=new A.t(!0,B.eY,null,null,null,null,null,null,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dXU=new A.t(!0,B.f,null,null,null,null,13,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e_u=new A.t(!0,B.eY,null,null,null,null,null,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e01=new A.t(!0,B.f,null,"PlayfairDisplay",null,null,15,B.q,B.bx,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e0g=new A.t(!0,B.eY,null,null,null,null,15.5,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1l=new A.t(!0,B.f,null,"PlayfairDisplay",null,null,24,B.ao,B.bx,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3g=new A.t(!0,B.eY,null,null,null,null,null,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e4_=new A.t(!0,B.c6,null,null,null,null,12,null,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e44=new A.t(!0,B.f,null,"PlayfairDisplay",null,null,28,B.ao,B.bx,null,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e59=new A.t(!0,B.eY,null,null,null,null,16,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e82=new A.E("Pr\xe9via do compartilhamento",null,E.cI,null,null,null,null,null,null,null,null)
D.dXz=new A.t(!0,B.c6,null,null,null,null,null,null,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eaD=new A.E("Cuidado de estudante: filme e s\xe9rie dramatizam o Direito. Use a obra para entender o problema, a prova e o conflito, e confira a regra de verdade na lei e no material do aplicativo.",null,D.dXz,null,null,null,null,null,null,null,null)
D.dYW=new A.t(!0,B.c6,null,null,null,null,12,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ebs=new A.E("A disponibilidade pode mudar conforme o cat\xe1logo de cada servi\xe7o.",null,D.dYW,null,null,null,null,null,null,null,null)
D.ef1=new A.E("\xc9 esta imagem que vai para a pessoa.",null,H.TR,null,null,null,null,null,null,null,null)
D.egK=new A.E("Filmes, em segundos",null,Q.TP,B.I,null,null,B.x,null,2,null,null)
D.e3U=new A.t(!0,B.ey,null,"PlayfairDisplay",null,null,12.5,null,B.bx,null,null,null,null,null,null,null,null,null,null,null,null,null,W.P_,null,null,null)
D.elc=new A.E("Hist\xf3rias que ensinam Direito.",null,D.e3U,null,null,null,B.x,null,1,null,null)
D.dWu=new A.t(!0,B.c6,null,null,null,null,null,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.emr=new A.E("Depois de assistir, abra cada tema no aplicativo e ligue a cena que voc\xea viu com a regra que voc\xea estudou. \xc9 assim que o filme vira revis\xe3o.",null,D.dWu,null,null,null,null,null,null,null,null)
D.f4o=new A.z("filmes-porque-compartilhar",y.O)
D.f5K=new A.z("filmes-porque-ver-tudo",y.O)
D.f6e=new A.z("filmes-painel-imagem-real",y.O)
D.f6D=new A.z("filmes-trailer",y.O)
D.f7G=new A.z("filmes-painel-padrao-inicio",y.O)
D.f7H=new A.z("previa-compartilhar-confirmar",y.O)
D.f9j=new A.z("filmes-busca",y.O)
D.fa6=new A.z("filmes-porque-folha",y.O)
D.fb0=new A.z("previa-compartilhar-filme",y.O)
D.fc1=new A.z("filmes-porque-fechar",y.O)
D.fcg=new A.z("filmes-busca-padrao-inicio",y.O)
D.fdX=new A.z("filmes-compartilhar",y.O)})()};
(a=>{a["G0AN7ACa+F5oYL7b0dk/2qX22HE="]=a.current})($__dart_deferred_initializers__);