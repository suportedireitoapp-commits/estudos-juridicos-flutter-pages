((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,P,I,A0,E,A1,A2,A3,Q,A4,M,A5,L,A6,R,N,A7,S,C={
nq(d){var x=d==null?null:B.b.q(J.a3(d))
return x==null?"":x},
dJE(d,e){var x,w=C.nq(d)
if(w.length===0)return""
x=B.b.nC(w,"image.tmdb.org/")
if(x>0)w="https://"+B.b.aC(w,x)
if(B.b.O(w,"//"))return"https:"+w
if(B.b.O(w,"/"))return"https://image.tmdb.org/t/p/"+(e?"w780":"w342")+w
return w},
aYw(d){var x,w,v,u,t,s,r
if(!y.j.b(d))return B.r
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
e8c(d){var x
if(y.j.b(d)){x=J.bC(d,new C.dzt(),y.N).bE(0,new C.dzu())
x=A.G(x,x.$ti.i("K.E"))}else x=A.a([],y.s)
return x},
aYS(d){var x=C.nq(d),w=A.jQ(B.b.O(x,"//")?"https:"+x:x)
if(w==null||!w.ga7B())return""
if(w.geT()!=="https"&&w.geT()!=="http")return""
return w.n(0)},
eMZ(d,e){var x=d.toLowerCase(),w=A.hI(1,B.b.q(e),B.aV,!0)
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
eGq(d){var x=A.a([],y.y),w=new C.dAS(new C.dAQ(A.au(y.N),x)),v=J.P(d)
w.$1(v.h(d,"providers"))
w.$1(v.h(d,"providers_json"))
w.$1(v.h(d,"onde_assistir"))
w.$1(v.h(d,"onde_assistir_json"))
w.$1(v.h(d,"streaming"))
w.$1(v.h(d,"servicos"))
B.c.b9(x,new C.dAR())
return x},
eEX(d){var x,w,v,u,t,s
for(x=["onde_assistir_url","providers_link","watch_url","link_assistir","justwatch_url"],w=x.length,v=J.P(d),u=0;u<w;++u){t=C.aYS(v.h(d,x[u]))
if(t.length!==0)return t}s=v.h(d,"providers")
if(y.f.b(s))for(x=["link","url","justwatch_url"],w=x.length,v=J.P(s),u=0;u<w;++u){t=C.aYS(v.h(s,x[u]))
if(t.length!==0)return t}return""},
e2q(d){var x
switch(d.a){case 0:x="Sem marca"
break
case 1:x="Quero ver"
break
case 2:x="Assistindo"
break
case 3:x="J\xe1 vi"
break
default:x=null}return x},
euc(d){var x
switch(d.a){case 0:x=B.cT
break
case 1:x=B.cT
break
case 2:x=B.du
break
case 3:x=B.d1
break
default:x=null}return x},
e7v(d){var x,w,v,u,t,s,r,q,p,o,n,m="elenco_json",l=null,k=J.P(d),j=y.j,i=j.b(k.h(d,m))&&J.ch(j.a(k.h(d,m)))?k.h(d,m):k.h(d,"elenco")
if(!j.b(i))return D.fY
x=A.a([],y.V)
w=A.au(y.N)
for(k=J.aj(i),j=y.s,v=y.f;k.t();){u=k.gC(k)
t=A.en()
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
if(D.dLa.k(0,p.toLowerCase()))p=""
r=s.h(u,"nome")
if(r==null)r=s.h(u,"name")
if(r==null)r=s.h(u,"full_name")
r=r==null?l:B.b.q(J.a3(r))
if(r==null)r=""
o=s.h(u,"foto_url")
if(o==null)o=s.h(u,"headshot_url")
if(o==null)o=s.h(u,"profile_path")
s=C.dJE(o==null?s.h(u,"foto"):o,!1)
s=A.h6(s,"/t/p/w500/","/t/p/w185/",0)
if(t.b!==t)A.aF(A.OM(t.a))
s=t.b=new C.CO(r,p,s)}else{s=u==null?l:B.b.q(J.a3(u))
n=A.a((s==null?"":s).split("\xb7"),j)
s=B.b.q(B.c.gN(n))
r=n.length>1?B.b.q(B.c.a3(B.c.fg(n,1),"\xb7")):""
if(t.b!==t)A.aF(A.OM(t.a))
s=t.b=new C.CO(s,r,"")}s=s.a
if(s.length!==0)s=!w.E(0,s.toLowerCase())
else s=!0
if(s)continue
s=t.b
if(s===t)A.aF(A.xP(t.a))
x.push(s)}return x},
eqZ(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4,a5,a6,a7,a8){return new C.fJ(p,a6,a7,t,a3,d,v,e,a8,u,s,a0,q,k,o,g,l,m,x,f,a4,a1,a2,w,j,h,i,a5,n,r)},
er0(d){return C.er_(d)},
er_(b6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8="detalhes_api_json",a9=null,b0="duracao_min",b1="temporadas",b2="episodios",b3=J.P(b6),b4=y.f,b5=b4.b(b3.h(b6,a8))?A.bT(b4.a(b3.h(b6,a8)),y.N,y.z):B.bK
b4=C.nq(b3.h(b6,"id"))
x=C.nq(b3.h(b6,"tipo")).length===0?"movie":C.nq(b3.h(b6,"tipo"))
w=C.nq(b3.h(b6,"titulo"))
v=C.nq(b3.h(b6,"titulo_original"))
u=C.nq(b3.h(b6,"sinopse"))
t=C.nq(b3.h(b6,"ano"))
s=A.c8(b3.h(b6,"nota"))
if(s==null)s=a9
if(s==null)s=0
r=A.c8(b3.h(b6,b0))
r=r==null?a9:B.l.a8(r)
if(r==null)r=A.b9(C.nq(b3.h(b6,b0)),a9)
if(r==null)r=0
q=C.dJE(b3.h(b6,"poster_url"),!1)
p=C.dJE(b3.h(b6,"backdrop_url"),!0)
o=C.nq(b3.h(b6,"trailer_youtube_id"))
n=C.e8c(b3.h(b6,"generos"))
m=C.e8c(b3.h(b6,"categorias_juridicas"))
l=b3.h(b6,"porque_assistir")
l=C.nq(l==null?b3.h(b6,"por_que_assistir"):l)
k=b3.h(b6,"beneficios_estudante")
k=C.aYw(k==null?b3.h(b6,"beneficios"):k)
j=b3.h(b6,"temas_estudo")
j=C.aYw(j==null?b3.h(b6,"temas"):j)
i=b3.h(b6,"diretor")
i=C.nq(i==null?b5.h(0,"diretor"):i)
h=b3.h(b6,"classificacao_indicativa")
h=C.nq(h==null?b5.h(0,"classificacao"):h)
g=A.c8(b3.h(b6,b1))
g=g==null?a9:B.l.a8(g)
if(g==null){g=A.c8(b5.h(0,b1))
g=g==null?a9:B.l.a8(g)}if(g==null)g=0
f=A.c8(b3.h(b6,b2))
f=f==null?a9:B.l.a8(f)
if(f==null){f=A.c8(b5.h(0,b2))
f=f==null?a9:B.l.a8(f)}if(f==null)f=0
e=A.c8(b5.h(0,"nota_critica"))
if(e==null)e=a9
if(e==null)e=0
d=C.nq(b5.h(0,"data_lancamento"))
a0=C.aYw(b5.h(0,"redes"))
a1=C.aYw(b5.h(0,"semelhantes"))
a2=C.aYw(b5.h(0,"premios"))
a3=C.e7v(b6)
a4=A.a_(a3).i("aa<1,c>")
a3=A.G(new A.aa(a3,new C.bri(),a4),a4.i("at.E"))
a4=C.e7v(b6)
a5=C.eGq(b6)
a6=C.eEX(b6)
a7=b3.h(b6,"providers_atualizado_em")
if(a7==null)a7=b3.h(b6,"onde_assistir_atualizado_em")
if(a7==null)a7=b3.h(b6,"watchmode_atualizado_em")
return C.eqZ(t,p,k,m,h,d,i,r,a3,a4,f,n,b4,s,e,a6,v,l,q,a2,a5,C.nq(a7==null?b3.h(b6,"providers_updated_at"):a7),a0,a1,u,j,g,x,w,o)},
epU(d){var x,w,v,u=null,t=B.c.eM(D.a9B,new C.blv(d),new C.blw()),s=A.c8(d.h(0,"p"))
if(s==null)s=u
if(s==null)s=0
x=A.c8(d.h(0,"t"))
x=x==null?u:B.l.a8(x)
if(x==null)x=1
w=A.c8(d.h(0,"e"))
w=w==null?u:B.l.a8(w)
if(w==null)w=1
v=A.c8(d.h(0,"n"))
v=v==null?u:B.l.a8(v)
return new C.oz(t,s,x,w,v==null?0:v)},
ebw(d2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7=null,c8="[^a-z0-9]+",c9=y.N,d0=y.d,d1=A.H(c9,d0)
for(x=0;x<18;++x){w=D.Pa[x]
v=A.V(c8,!0,!1,!1,!1)
d1.m(0,A.a7(w.c.toLowerCase(),v,""),w)}u=A.au(c9)
t=A.a([],y.Z)
c9=A.G(d2,d0)
B.c.v(c9,D.Pa)
d0=c9.length
x=0
for(;x<c9.length;c9.length===d0||(0,A.I)(c9),++x){w=c9[x]
v=w.c
if(B.b.q(v).length===0)continue
s=A.V(c8,!0,!1,!1,!1)
r=A.a7(v.toLowerCase(),s,"")
if(!u.E(0,r))continue
q=d1.h(0,r)
p=D.d0M.h(0,v)
s=w.r
if(s.length!==0)o=s
else o=q==null?c7:q.r
n=w.w
if(n.length!==0)m=n
else m=q==null?c7:q.w
l=D.d0L.h(0,v)
if(l==null){l=w.e
if(!(l.length!==0))l=q==null?c7:q.e}k=w.x
if(k.length!==0)j=k
else j=q==null?c7:q.x
i=D.d0K.h(0,v)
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
t.push(new C.fJ(w.a,w.b,v,w.d,l,w.f,s,o,n,m,h,g,w.as,w.at,w.ax,w.ay,k,j,i,f,e,a5,a6,a7,d,a0,a4,a1,a2,a3))}return t},
edc(d){var x,w,v=d.cx
if(v.length===0)x="Procure nos servi\xe7os legais no Brasil."
else{v=new A.aa(v,new C.dMd(),A.a_(v).i("aa<1,c>")).dd(0)
x="Assista em: "+A.kj(v,6,A.N(v).c).a3(0,", ")+"."}v=d.f
v=v.length===0?"":" ("+v+")"
v=A.a(["\ud83c\udfac "+d.c+v],y.s)
w=B.b.q(d.y)
if(w.length!==0)v.push(w)
v.push(x)
v.push("Veja no Estudos Jur\xeddicos, uso profissional. Android, Apple e Web:")
v.push("https://direitoprime.com.br/ir/filme/"+A.hI(2,d.a,B.aV,!1))
return B.c.a3(v,"\n\n")},
apZ(d){return C.eE8(d)},
eE8(d){var x=0,w=A.l(y.n),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$apZ=A.h(function(e,a0){if(e===1){t.push(a0)
x=u}for(;;)switch(x){case 0:u=4
k=d.r
j=H.dCV(k)
s=j==null?H.dCV(d.w):j
x=s!=null?7:8
break
case 7:x=9
return A.b($.rp().eZ(0,s),$async$apZ)
case 9:r=a0
x=10
return A.b(A.zp(J.nv(J.aro(r)),!0,null,null),$async$apZ)
case 10:q=a0
x=11
return A.b(q.jd(),$async$apZ)
case 11:p=a0
i=p.b
v=i
x=1
break
case 8:h=d.w
o=h.length!==0?h:k
if(J.aq(o)===0){v=null
x=1
break}n=new A.bD(new A.aT($.ba,y.J),y.a)
m=new A.oB(o,1,null,B.ck).aj(B.byt)
l=A.en()
l.sfi(new A.n3(new C.dyX(m,l,n),null,new C.dyY(m,l,n),!0))
J.ej4(m,l.br())
i=n.a.lw(0,B.fB,new C.dyZ())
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
a37(d,e,f,g,h,i,j,k,l,m){var x=null,w=A.nY("\u2026",B.cm,x,i,x,A.bA(x,x,x,x,x,x,x,x,x,A.af(x,x,g,x,x,x,x,x,x,x,x,k,x,x,j,x,f,!0,x,x,x,x,x,x,x,x),e),B.ai,B.bG,x,B.hv,B.bR)
w.Vc(h)
w.aK(d,new A.v(l,m))},
Mq(a6){var x=0,w=A.l(y.L),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$Mq=A.h(function(a7,a8){if(a7===1){t.push(a8)
x=u}for(;;)switch(x){case 0:$.aG()
m=new A.D4(new A.B2())
s=A.atd(m,D.GW)
l=A.b3()
l.r=B.M.gB(0)
s.dj(D.GW,l)
x=3
return A.b(C.apZ(a6),$async$Mq)
case 3:k=a8
l=k!=null
if(l){j=k.c
i=k.d
h=A.b3()
h.z=B.j6
s.qX(k,new A.ae(0,0,j,i),D.GW,h)}j=A.b3()
j.sfW(A.bhS(B.O,D.dal,A.a([B.B.j(0.42),B.B.j(0.94)],y.W),null,B.R,null))
s.dj(D.GW,j)
C.a37(s,"TEM\xc1TICA JUR\xcdDICA",1.25,B.k2,900,1,B.a9,34,72,64)
if(l){g=A.d5(D.arO,Aj.Ry)
J.bI(s.c.save())
s.c.clipRRect(A.x5(g),$.x8(),!0)
l=k.c
j=k.d
i=A.b3()
i.z=B.j6
s.qX(k,new A.ae(0,0,l,j),D.arO,i)
s.c.restore()
i=A.b3()
i.r=B.f.j(0.35).gB(0)
i.b=B.bc
i.c=3
s.b6(g,i)}C.a37(s,a6.c,1.08,B.f,936,2,B.a9,72,72,850)
if(B.c.k(a6.ay,"Document\xe1rio"))l="Document\xe1rio"
else l=a6.b==="tv"?"S\xe9rie":"Filme"
l=A.a([l],y.s)
j=a6.f
if(j.length!==0)l.push(j)
if(a6.gfo().length!==0)l.push(a6.gfo())
j=a6.as
if(j>0)l.push("Nota "+B.l.aS(j,1))
C.a37(s,B.c.a3(l,"  \xb7  "),1.25,B.iW,936,1,B.S,34,72,1015)
l=a6.cx
if(l.length===0)f="Procure nos servi\xe7os legais no Brasil"
else{l=new A.aa(l,new C.dGH(),A.a_(l).i("aa<1,c>")).dd(0)
f="Assista em "+A.kj(l,6,A.N(l).c).a3(0,", ")}e=A.d5(D.dG1,D.dtm)
l=A.b3()
l.r=B.o.gB(0)
s.b6(e,l)
C.a37(s,f,1.25,B.f,850,1,B.K,36,118,1122)
u=5
x=8
return A.b($.rp().eZ(0,"assets/images/logo-estudos-juridicos.webp"),$async$Mq)
case 8:r=a8
x=9
return A.b(A.zp(J.nv(J.aro(r)),!0,null,null),$async$Mq)
case 9:q=a8
x=10
return A.b(q.jd(),$async$Mq)
case 10:p=a8.b
J.bI(s.c.save())
l=A.d5(D.arN,D.dtl)
s.c.clipRRect(A.x5(l),$.x8(),!0)
l=p.c
j=p.d
i=A.b3()
i.z=B.j6
s.qX(p,new A.ae(0,0,l,j),D.arN,i)
s.c.restore()
u=2
x=7
break
case 5:u=4
a5=t.pop()
o=A.a2(a5)
n=A.am(a5)
x=7
break
case 4:x=2
break
case 7:C.a37(s,"Estudos Jur\xeddicos",1.25,B.f,500,1,B.a9,36,176,1228)
C.a37(s,"USO PROFISSIONAL  \xb7  direitoprime.com.br",1.25,B.c6,560,1,B.E,24,176,1272)
for(a0=760,a1=0;a1<3;++a1){a2=D.c6J[a1]
a3=a2==="Android"?128:92
if(a0+a3>1008)a0=760
l=A.d5(new A.ae(a0,1240,a0+a3,1288),B.vS)
$.aG()
j=new A.de(B.b6,B.b0,B.bd,B.be,B.ba)
j.r=B.f.j(0.14).gB(0)
s.b6(l,j)
C.a37(s,a2,1.25,B.f,a3-20,1,B.K,24,a0+14,1250)
a0+=a3+12}x=12
return A.b(m.E3().aqC(1080,1350),$async$Mq)
case 12:x=11
return A.b(a8.rl(B.Ek),$async$Mq)
case 11:a4=a8
if(a4==null)throw A.y(A.aR("imagem de compartilhar vazia"))
v=J.nv(B.el.gd5(a4))
x=1
break
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Mq,w)},
dSo(){var x,w
try{x=$.b1().b
x===$&&A.f()
return x}catch(w){return null}},
ed_(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=new C.dLr(),j=A.a_(d),i=j.i("R<1>"),h=i.i("K.E"),g=A.G(new A.R(d,new C.dLg(),i),h)
B.c.b9(g,new C.dLh())
x=y.S
j=A.c3(d,0,A.cw(20,"count",x),j.c).bm(0)
x=A.c3(g,0,A.cw(20,"count",x),A.a_(g).c).bm(0)
w=A.kj(new A.R(d,new C.dLi(k),i),20,h)
w=A.G(w,A.N(w).i("K.E"))
v=A.kj(new A.R(d,new C.dLj(k),i),20,h)
v=A.G(v,A.N(v).i("K.E"))
u=A.kj(new A.R(d,new C.dLk(k),i),20,h)
u=A.G(u,A.N(u).i("K.E"))
t=A.kj(new A.R(d,new C.dLl(k),i),20,h)
t=A.G(t,A.N(t).i("K.E"))
s=A.kj(new A.R(d,new C.dLm(),i),20,h)
s=A.G(s,A.N(s).i("K.E"))
r=A.kj(new A.R(d,new C.dLn(),i),20,h)
r=A.G(r,A.N(r).i("K.E"))
q=A.a([new A.X("Em alta",j),new A.X("Maiores notas",x),new A.X("Criminal",w),new A.X("Tribunal e J\xfari",v),new A.X("Advocacia",u),new A.X("Direitos Humanos",t),new A.X("S\xe9ries jur\xeddicas",s),new A.X("Document\xe1rios",r)],y.X)
p=new A.aa(q,new C.dLo(),y.E).dd(0)
j=A.au(y.N)
for(x=d.length,o=0;o<d.length;d.length===x||(0,A.I)(d),++o)j.v(0,d[o].ay)
n=A.G(j,j.$ti.c)
B.c.ew(n)
for(j=n.length,o=0;o<n.length;n.length===j||(0,A.I)(n),++o){m=n[o]
if(p.k(0,m.toLowerCase()))continue
x=A.kj(new A.R(d,new C.dLp(m),i),20,h)
l=A.G(x,A.N(x).i("K.E"))
if(l.length>=2)q.push(new A.X(m,l))}j=y._
j=A.G(new A.R(q,new C.dLq(),j),j.i("K.E"))
return j},
evg(d,e){return new C.Kk(e,d,null)},
dAn(d,e){var x=d.r
if(x.length!==0)return A.dL(A.r(e),new A.aN(B.V,null,B.c1,B.t,A.a([C.dT5(d,e),H.bjg(B.v,new C.dAo(),B.b_,new C.dAp(),!1,H.dUT(x,342),new A.z("filmes-poster-"+d.a,y.O),"Capa de "+d.c)],y.p),null),B.a3,null)
return C.dT5(d,e)},
dT5(d,e){var x,w,v,u=null,t=y.W,s=d.c,r=[A.a([B.f0,D.aSy],t),A.a([B.jw,D.aSw],t),A.a([D.aX0,D.aSv],t),A.a([B.Kx,D.aTM],t)][B.m.a4(Math.abs(B.b.gG(s)),4)]
t=A.r(e)
x=A.ah(F.eu,1)
w=y.p
s=A.a([D.bvh,B.bH,new A.bP(1,B.ao,A.d(s,u,3,B.w,u,u,D.e1l,u,u,u),u)],w)
v=d.f
if(v.length!==0)B.c.v(s,A.a([B.ak,A.d(v,u,1,u,u,u,M.nQ,u,u,u)],w))
return A.t(u,A.x(s,B.n,u,B.d,B.e,0,B.i),B.t,u,u,new A.u(u,u,x,t,u,new A.aZ(B.aP,B.b5,B.R,r,u,u),B.k),u,u,u,u,B.hc,u,u,u)},
dzt:function dzt(){},
dzu:function dzu(){},
uK:function uK(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dAQ:function dAQ(d,e){this.a=d
this.b=e},
dAS:function dAS(d){this.a=d},
dAR:function dAR(){},
yq:function yq(d,e){this.a=d
this.b=e},
CO:function CO(d,e,f){this.a=d
this.b=e
this.c=f},
fJ:function fJ(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4,a5,a6,a7,a8){var _=this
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
bri:function bri(){},
brj:function brj(){},
brk:function brk(){},
oz:function oz(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
blv:function blv(d){this.a=d},
blw:function blw(){},
dMd:function dMd(){},
dyX:function dyX(d,e,f){this.a=d
this.b=e
this.c=f},
dyY:function dyY(d,e,f){this.a=d
this.b=e
this.c=f},
dyZ:function dyZ(){},
dGH:function dGH(){},
dLr:function dLr(){},
dLg:function dLg(){},
dLh:function dLh(){},
dLi:function dLi(d){this.a=d},
dLj:function dLj(d){this.a=d},
dLk:function dLk(d){this.a=d},
dLl:function dLl(d){this.a=d},
dLm:function dLm(){},
dLn:function dLn(){},
dLo:function dLo(){},
dLp:function dLp(d){this.a=d},
dLq:function dLq(){},
Kk:function Kk(d,e,f){this.c=d
this.d=e
this.a=f},
aUc:function aUc(d,e,f,g,h){var _=this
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
cZQ:function cZQ(d){this.a=d},
cZH:function cZH(d){this.a=d},
cZI:function cZI(){},
cZo:function cZo(){},
cZp:function cZp(){},
cZq:function cZq(){},
cZx:function cZx(){},
cZy:function cZy(){},
cZz:function cZz(d,e){this.a=d
this.b=e},
cZD:function cZD(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cZA:function cZA(d){this.a=d},
cZB:function cZB(){},
cZC:function cZC(){},
cZJ:function cZJ(){},
cZE:function cZE(d,e,f){this.a=d
this.b=e
this.c=f},
cZs:function cZs(d,e){this.a=d
this.b=e},
cZF:function cZF(d,e,f){this.a=d
this.b=e
this.c=f},
cZn:function cZn(d,e){this.a=d
this.b=e},
cZm:function cZm(d,e){this.a=d
this.b=e},
cZk:function cZk(d,e){this.a=d
this.b=e},
cZl:function cZl(d,e){this.a=d
this.b=e},
cZO:function cZO(d,e){this.a=d
this.b=e},
cZN:function cZN(d,e){this.a=d
this.b=e},
cZP:function cZP(d,e){this.a=d
this.b=e},
cZM:function cZM(d,e){this.a=d
this.b=e},
cZL:function cZL(){},
cZK:function cZK(d,e){this.a=d
this.b=e},
cZG:function cZG(){},
cZv:function cZv(d){this.a=d},
cZu:function cZu(d,e){this.a=d
this.b=e},
cZj:function cZj(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cZi:function cZi(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cZe:function cZe(d){this.a=d},
cZf:function cZf(d){this.a=d},
cZg:function cZg(d,e){this.a=d
this.b=e},
cZd:function cZd(d,e){this.a=d
this.b=e},
cZh:function cZh(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cZc:function cZc(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cZb:function cZb(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cZa:function cZa(){},
cZr:function cZr(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cZt:function cZt(d){this.a=d},
cZw:function cZw(d,e){this.a=d
this.b=e},
afv:function afv(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
dAp:function dAp(){},
dAo:function dAo(){},
S_:function S_(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aJ9:function aJ9(){var _=this
_.e=_.d=$
_.c=_.a=null},
c0p:function c0p(d,e){this.a=d
this.b=e},
c0z:function c0z(d){this.a=d},
c0B:function c0B(d){this.a=d},
c0A:function c0A(d,e){this.a=d
this.b=e},
c0F:function c0F(d){this.a=d},
c0y:function c0y(d){this.a=d},
c0G:function c0G(d,e){this.a=d
this.b=e},
c0H:function c0H(d){this.a=d},
c0I:function c0I(d){this.a=d},
c0J:function c0J(d){this.a=d},
c0K:function c0K(d,e){this.a=d
this.b=e},
c0L:function c0L(d,e){this.a=d
this.b=e},
c0C:function c0C(d,e){this.a=d
this.b=e},
c0M:function c0M(){},
c0E:function c0E(){},
c0D:function c0D(d){this.a=d},
c0x:function c0x(){},
c0o:function c0o(d,e){this.a=d
this.b=e},
c0n:function c0n(d,e,f){this.a=d
this.b=e
this.c=f},
c0k:function c0k(d){this.a=d},
c0l:function c0l(){},
c0m:function c0m(d,e){this.a=d
this.b=e},
c0r:function c0r(d,e){this.a=d
this.b=e},
c0u:function c0u(){},
c0v:function c0v(d,e){this.a=d
this.b=e},
c0w:function c0w(d,e,f){this.a=d
this.b=e
this.c=f},
c0q:function c0q(){},
c0s:function c0s(d,e){this.a=d
this.b=e},
c0t:function c0t(d,e){this.a=d
this.b=e},
a1M:function a1M(d,e,f){this.c=d
this.d=e
this.a=f},
cva:function cva(){},
cvb:function cvb(d){this.a=d},
cvc:function cvc(d){this.a=d},
ecg(d){var x=null,w=H.dCV(d)
if(w!=null)return new A.Bh(new A.CN(w,x,x),780,x,!1)
return new A.Bh(new A.oB(d,1,x,B.ck),780,x,!1)}},D,H,A8,K,F,T,A9,Aa,Ab,Ac,G,Ad,Ae,Af,Ag,Ah,U,O,Ai,Aj,V,Ak,W,X,Al,Am,An,Ao,Y,Ap,Z,Aq,Ar,As,A_,At
J=c[1]
A=c[0]
B=c[2]
P=c[683]
I=c[668]
A0=c[404]
E=c[261]
A1=c[568]
A2=c[474]
A3=c[689]
Q=c[369]
A4=c[685]
M=c[367]
A5=c[698]
L=c[378]
A6=c[376]
R=c[502]
N=c[696]
A7=c[684]
S=c[342]
C=a.updateHolder(c[25],C)
D=c[679]
H=c[98]
A8=c[694]
K=c[286]
F=c[680]
T=c[686]
A9=c[691]
Aa=c[693]
Ab=c[377]
Ac=c[688]
G=c[385]
Ad=c[279]
Ae=c[522]
Af=c[681]
Ag=c[690]
Ah=c[639]
U=c[430]
O=c[682]
Ai=c[360]
Aj=c[699]
V=c[371]
Ak=c[695]
W=c[293]
X=c[687]
Al=c[179]
Am=c[692]
An=c[564]
Ao=c[368]
Y=c[632]
Ap=c[236]
Z=c[249]
Aq=c[264]
Ar=c[697]
As=c[227]
A_=c[504]
At=c[503]
C.uK.prototype={
gaar(){switch(this.b){case"gratis":var x="Gr\xe1tis"
break
case"anuncios":x="Gr\xe1tis com an\xfancios"
break
case"aluguel":x="Alugar"
break
case"compra":x="Comprar"
break
default:x="Inclu\xeddo na assinatura"
break}return x},
c3V(d,e){var x,w=this.d
if(w.length!==0)return w
x=C.eMZ(this.a,d)
if(x.length!==0)return x
if(e.length!==0)return e
return"https://br.justwatch.com/br/busca?q="+A.hI(1,B.b.q(d),B.aV,!0)},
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
C.CO.prototype={
aE(){var x,w=A.H(y.N,y.z)
w.m(0,"nome",this.a)
x=this.b
if(x.length!==0)w.m(0,"personagem",x)
x=this.c
if(x.length!==0)w.m(0,"foto_url",x)
return w}}
C.fJ.prototype={
gfo(){var x,w=this.at
if(w<=0)return""
x=B.m.ah(w,60)
w=""+B.m.a4(w,60)
return x>0?""+x+"h "+w+"min":w+"min"},
aE(){var x,w=this,v=w.CW,u=A.a_(v).i("aa<1,U<c,@>>")
v=A.G(new A.aa(v,new C.brj(),u),u.i("at.E"))
u=w.cx
x=A.a_(u).i("aa<1,U<c,@>>")
u=A.G(new A.aa(u,new C.brk(),x),x.i("at.E"))
x=y.N
return A.a5(["id",w.a,"tipo",w.b,"titulo",w.c,"titulo_original",w.d,"sinopse",w.e,"ano",w.f,"nota",w.as,"duracao_min",w.at,"poster_url",w.r,"backdrop_url",w.w,"trailer_youtube_id",w.x,"generos",w.ax,"categorias_juridicas",w.ay,"porque_assistir",w.y,"elenco",w.ch,"elenco_json",v,"providers",u,"onde_assistir_url",w.z,"providers_atualizado_em",w.Q,"beneficios_estudante",w.cy,"temas_estudo",w.db,"diretor",w.fx,"classificacao_indicativa",w.fy,"temporadas",w.id,"episodios",w.k1,"detalhes_api_json",A.a5(["nota_critica",w.k2,"data_lancamento",w.go,"redes",w.dx,"semelhantes",w.dy,"premios",w.fr],x,y.K)],x,y.z)},
gaq(){return this.c}}
C.oz.prototype={
Ty(d,e,f,g,h){var x=this,w=g==null?x.a:g,v=f==null?x.b:f,u=h==null?x.c:h,t=d==null?x.d:d
return new C.oz(w,v,u,t,e==null?x.e:e)},
bXM(d){var x=null
return this.Ty(x,d,x,x,x)},
bXU(d){var x=null
return this.Ty(x,x,d,x,x)},
bX8(d){var x=null
return this.Ty(d,x,x,x,x)},
bY0(d){var x=null
return this.Ty(x,x,x,x,d)},
bYv(d,e){return this.Ty(null,null,d,e,null)},
aE(){var x=this
return A.a5(["s",x.a.b,"p",x.b,"t",x.c,"e",x.d,"n",x.e],y.N,y.z)}}
C.Kk.prototype={
K(){var x=y.N,w=new A.yr()
$.zD()
w.k0(0)
return new C.aUc(D.Pa,A.H(x,y.G),A.au(x),A.au(x),w)}}
C.aUc.prototype={
gacv(){var x=this.w
if(x===$){x=this.a.d
x=this.w=x==null?"descobrir":x}return x},
a2(){this.a7()
this.PG()
$.aJ.p1$.push(new C.cZQ(this))},
IF(){return this.bHh()},
bHh(){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$IF=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:g={}
f=A.a([],y.s)
for(t=u.d,s=t.length,r=u.Q,q=0;q<t.length;t.length===s||(0,A.I)(t),++q){p=H.edo(t[q].r)
if(p.length===0||!r.E(0,p))continue
f.push(p)
if(f.length>=24)break}o=g.a=0
t=y.b,s=y.N,r=y.m,n=y.T
case 3:if(!(o<f.length)){x=5
break}if(u.c==null){x=1
break}m=new A.lh(f,o,null,r)
m.uQ(f,o,null,s)
l=m.jz(0,6)
m=A.a([],n)
for(k=l.$ti,j=new A.b0(l,l.gD(0),k.i("b0<at.E>")),k=k.i("at.E");j.t();){i=j.d
i=H.dUT(i==null?k.a(i):i,342)
h=u.c
h.toString
m.push(A.a3A(i,h,null).b2(new C.cZH(g),t).bZ(new C.cZI()))}x=6
return A.b(A.ez(m,!1,t),$async$IF)
case 6:case 4:o+=6
x=3
break
case 5:case 1:return A.j(v,w)}})
return A.k($async$IF,w)},
PG(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g
var $async$PG=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.bl(),$async$PG)
case 7:r=e
k=r.f5("tematica_favoritos_local_v1")
if(k==null)k=A.a([],y.s)
s.f=A.h_(k,A.a_(k).c)
q=A.bg(J.w(r.a,"filmes_juridicos_marcas_v1"))
if(q!=null&&q.length!==0){p=y.P.a(B.U.bA(0,q,null))
s.e=J.ml(p,new C.cZo(),y.N,y.G)}o=A.bg(J.w(r.a,"tematica_obras_cache_v3"))
if(o!=null&&o.length!==0){k=J.dt(y.j.a(B.U.bA(0,o,null)),y.P)
k=new A.aa(k,C.eaH(),A.N(k).i("aa<aU.E,fJ>")).bE(0,new C.cZp())
j=A.G(k,k.$ti.i("K.E"))
n=j
if(J.aq(n)!==0)s.d=C.ebw(n)}u=2
x=6
break
case 4:u=3
g=t.pop()
m=A.a2(g)
l=A.am(g)
x=6
break
case 3:x=2
break
case 6:if(s.c!=null)s.l(new C.cZq())
if(s.c!=null)s.IF()
s.auM()
h=C.dSo()
if(h==null){x=1
break}x=8
return A.b(A.ez(A.a([s.GS(h),s.By(h)],y.M),!1,y.H),$async$PG)
case 8:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$PG,w)},
GS(d){return this.bhn(d)},
bhn(d){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m,l,k,j
var $async$GS=A.h(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.b(d.a0("tematica_juridica_obras").aD(0,"*").bD(500).aL(0,B.bj),$async$GS)
case 6:s=f
n=J.dt(s,y.P)
n=new A.aa(n,C.eaH(),A.N(n).i("aa<aU.E,fJ>")).bE(0,new C.cZx())
m=A.G(n,n.$ti.i("K.E"))
r=m
x=J.aq(r)!==0?7:8
break
case 7:x=9
return A.b(A.bl(),$async$GS)
case 9:q=f
n=r
l=A.a_(n).i("aa<1,U<c,@>>")
n=A.G(new A.aa(n,new C.cZy(),l),l.i("at.E"))
x=10
return A.b(q.aQ("String","tematica_obras_cache_v3",B.U.bi(n,null)),$async$GS)
case 10:if(t.c!=null){t.l(new C.cZz(t,r))
t.IF()
t.auM()}case 8:v=1
x=5
break
case 3:v=2
j=u.pop()
p=A.a2(j)
o=A.am(j)
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$GS,w)},
By(d){return this.bho(d)},
bho(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$By=A.h(function(e,a0){if(e===1){t.push(a0)
x=u}for(;;)switch(x){case 0:u=4
k={}
j=d.gaN().e.a
j=j==null?null:j.r
r=j==null?null:j.a
if(r==null){x=1
break}x=7
return A.b(d.a0("tematica_favoritos").aD(0,"obra_id").aa("user_id",r),$async$By)
case 7:q=a0
x=8
return A.b(d.a0("tematica_watchlist").aD(0,"obra_id").aa("user_id",r),$async$By)
case 8:p=a0
k.a=B.d6
u=10
f=k
x=13
return A.b(d.a0("tematica_progresso").aD(0,"obra_id,status,progresso,temporada,episodio,minha_nota").aa("user_id",r),$async$By)
case 13:f.a=a0
u=4
x=12
break
case 10:u=9
h=t.pop()
o=A.a2(h)
n=A.am(h)
x=12
break
case 9:x=4
break
case 12:if(s.c==null){x=1
break}s.l(new C.cZD(k,s,q,p))
x=14
return A.b(s.yR(),$async$By)
case 14:u=2
x=6
break
case 4:u=3
g=t.pop()
m=A.a2(g)
l=A.am(g)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$By,w)},
Ih(d){var x=this.e.h(0,d.a)
return x==null?D.d1s:x},
yR(){var x=0,w=A.l(y.H),v=this,u,t
var $async$yR=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:x=2
return A.b(A.bl(),$async$yR)
case 2:u=e
t=v.e
x=3
return A.b(u.aQ("String","filmes_juridicos_marcas_v1",B.U.bi(t.r5(t,new C.cZJ(),y.N,y.P),null)),$async$yR)
case 3:t=v.f
t=A.G(t,A.N(t).c)
x=4
return A.b(u.aQ("StringList","tematica_favoritos_local_v1",t),$async$yR)
case 4:return A.j(null,w)}})
return A.k($async$yR,w)},
BK(d,e){return this.blV(d,e)},
blV(d,e){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$BK=A.h(function(a0,a1){if(a0===1){t.push(a1)
x=u}for(;;)switch(x){case 0:s.l(new C.cZE(s,d,e))
x=3
return A.b(s.yR(),$async$BK)
case 3:n=d.a
m=e.a
l=m.b
As.zv("filmes-juridicos",n+":"+l,0)
u=5
r=C.dSo()
k=r
if(k==null)j=null
else{k=k.gaN().e.a
k=k==null?null:k.r
j=k==null?null:k.a}q=j
if(r==null||q==null||B.b.O(n,"reserva-")){x=1
break}x=m===D.zS?8:10
break
case 8:m=y.N
x=11
return A.b(r.a0("tematica_watchlist").Fr(A.a5(["user_id",q,"obra_id",n],m,m)),$async$BK)
case 11:x=9
break
case 10:x=12
return A.b(r.a0("tematica_watchlist").hm(0).aa("user_id",q).aa("obra_id",n),$async$BK)
case 12:case 9:m=r.a0("tematica_progresso")
k=B.l.U(e.b,0,1)
i=e.c
if(i<1)i=1
h=e.d
if(h<1)h=1
x=13
return A.b(m.Fr(A.a5(["user_id",q,"obra_id",n,"status",l,"progresso",k,"temporada",i,"episodio",h,"minha_nota",B.m.U(e.e,0,5)],y.N,y.K)),$async$BK)
case 13:u=2
x=7
break
case 5:u=4
f=t.pop()
p=A.a2(f)
o=A.am(f)
x=7
break
case 4:x=2
break
case 7:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$BK,w)},
HC(d){return this.bbC(d)},
bbC(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$HC=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:s.l(new C.cZs(s,d))
x=3
return A.b(s.yR(),$async$HC)
case 3:u=5
r=C.dSo()
n=r
if(n==null)m=null
else{n=n.gaN().e.a
n=n==null?null:n.r
m=n==null?null:n.a}q=m
if(r==null||q==null||B.b.O(d.a,"reserva-")){x=1
break}n=d.a
x=s.f.k(0,n)?8:10
break
case 8:l=y.N
x=11
return A.b(r.a0("tematica_favoritos").Fr(A.a5(["user_id",q,"obra_id",n],l,l)),$async$HC)
case 11:x=9
break
case 10:x=12
return A.b(r.a0("tematica_favoritos").hm(0).aa("user_id",q).aa("obra_id",n),$async$HC)
case 12:case 9:u=2
x=7
break
case 5:u=4
j=t.pop()
p=A.a2(j)
o=A.am(j)
x=7
break
case 4:x=2
break
case 7:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$HC,w)},
gbpu(){var x,w,v,u,t=A.au(y.N)
for(x=this.d,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v)t.v(0,x[v].ay)
u=A.G(t,t.$ti.c)
B.c.ew(u)
return u},
aFR(d){var x=B.b.q(this.r),w=this.d,v=A.a_(w).i("R<1>")
x=A.G(new A.R(w,new C.cZF(this,d,x.toLowerCase()),v),v.i("K.E"))
return x},
auM(){var x,w,v,u=this,t=u.a.c,s=t==null?null:B.b.q(t)
if(s==null)s=""
if(u.x||s.length===0||u.c==null)return
for(t=u.d,x=t.length,w=0;w<x;++w){v=t[w]
if(v.a===s){u.x=!0
$.aJ.p1$.push(new C.cZn(u,v))
return}}},
HB(d){return this.b8W(d)},
b8W(d){var x=0,w=A.l(y.H),v=this,u,t
var $async$HB=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:t=v.c
t.toString
u=A.bk(new C.cZm(v,d),null,y.z)
x=2
return A.b(A.ad(t,!1).ai(u),$async$HB)
case 2:return A.j(null,w)}})
return A.k($async$HB,w)},
A(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=y.l,m=A.ac(d,B.Y,n).w.a.a>=1024,l=m?32:16,k=p.aFR(p.gacv()),j=p.d,i=j.length===0?o:B.c.gN(j),h=m?0:A.ac(d,B.by,n).w.r.b,g=m?225:250+h
n=m?g:g-32
j=y.p
n=A.a([new A.B(new A.O(0,n,0,0),p.bfH(m),o),p.bFl(d,i,m,h)],j)
x=A.dE(A.M(A.a([p.Ns("descobrir",B.oO,"Descobrir"),p.Ns("quero",B.cT,"Quero ver"),p.Ns("assistindo",B.du,"Assistindo"),p.Ns("visto",B.d1,"J\xe1 vi"),p.Ns("favoritos",B.c8,"Favoritos")],j),B.j,o,B.d,B.e,0,o,o),o,B.D,o,o,o,o,!1,B.F)
w=A.a([],j)
for(v=0;v<4;++v){u=D.cpr[v]
w.push(new A.B(V.iu,p.ays(u.b,p.y===u.a,new C.cZO(p,u),!0),o))}for(t=p.gbpu(),s=t.length,v=0;v<t.length;t.length===s||(0,A.I)(t),++v){r=t[v]
w.push(new A.B(V.iu,p.ays(r,p.z===r,new C.cZP(p,r),!0),o))}n=A.a([new A.aN(B.V,o,B.a0,B.h,n,o),new A.B(new A.O(l,16,l,0),A.x(A.a([x,B.L,A.dE(A.M(w,B.j,o,B.d,B.e,0,o,o),o,B.D,o,o,o,o,!1,B.F)],j),B.n,o,B.d,B.e,0,B.i),o)],j)
if(k.length===0){j=A.r(20)
n.push(new A.B(new A.O(l,24,l,0),A.t(o,D.aYh,B.h,o,o,new A.u(B.x,o,A.ah(F.eu,1),j,o,o,B.k),o,o,o,o,B.nh,o,o,1/0),o))}else if(p.gacv()==="descobrir"&&B.b.q(p.r).length===0&&p.y==="todos"&&p.z==null){j=A.a([],j)
for(x=C.ed_(k),w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){q=x[v]
j.push(p.ajx(q.a,q.b,l))}B.c.v(n,j)}else n.push(p.ajx(B.b.q(p.r).length!==0?"Resultados":"Sua lista",k,l))
return A.by(o,B.M,A.bo(!0,o,n,o,o,B.uc,o,o,B.A,!1),o,o,o)},
ajx(d,e,f){var x=null
return new A.B(Af.a_D,A.x(A.a([new A.B(new A.O(f,0,f,0),A.d(d,x,x,x,x,x,O.pz,x,x,x),x),B.y,new A.ab(x,259,Z.fV(!0,180,x,new C.cZK(this,e),J.aq(e),x,new A.O(f,0,0,0),B.ef,x,B.F,new C.cZL(),!1),x)],y.p),B.n,x,B.d,B.e,0,B.i),new A.z("filmes-secao-"+d,y.O))},
bFl(d,e,f,g){var x,w,v,u,t,s,r,q,p=null,o="PlayfairDisplay"
if(e==null)x=""
else{w=e.w
x=w.length!==0?w:e.r}w=f?225:250+g
v=y.p
u=A.a([],v)
if(x.length!==0)u.push(A.cW(0,new A.pV(H.bjg(D.Vz,new C.cZG(),B.b_,p,!0,C.ecg(x),D.f7R,p),D.Vz,!0,p),p,0,0,0))
u.push(D.dsP)
u.push(D.dst)
t=f?32:16
s=f?32:16
r=this.ax2(d)
q=A.d("Filmes",p,p,p,p,p,A.af(p,p,B.f,p,p,p,p,p,o,p,p,f?32:28,p,p,B.aN,p,1.02,!0,p,p,p,p,p,P.aa6,p,p),p,p,p)
u.push(A.cW(0,new A.B(new A.O(t,12+g,s,20),A.x(A.a([r,B.bH,q,A.d("Jur\xeddicos",p,p,p,p,p,A.af(p,p,D.aTY,p,p,p,p,p,o,p,p,f?34:30,B.bw,p,B.E,p,1.02,!0,p,p,p,p,p,D.cRM,p,p),p,p,p),B.N,D.emU],v),B.n,p,B.d,B.e,0,B.i),p),p,0,0,0))
return A.t(p,new A.aN(B.V,p,B.a0,B.t,u,p),B.a3,p,p,D.aJs,p,w,D.f9g,p,p,p,p,p)},
bfH(d){var x,w=null,v=A.af(w,w,B.f.j(0.72),w,w,w,w,w,w,w,w,14,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),u=A.t(w,A7.uZ,B.h,w,w,B.hu,w,40,w,B.CZ,w,w,w,40),t=new A.ab(w,60,A.cT(w,B.r,!1,w,!0,B.t,w,A.cV(),w,w,w,w,w,w,2,A.ed(w,new A.cb(4,A.r(999),new A.as(B.f.j(0.15),1,B.C,-1)),w,B.fX,w,w,w,w,!0,new A.cb(4,A.r(999),new A.as(B.f.j(0.15),1,B.C,-1)),w,w,w,w,w,A4.qc,!0,w,w,w,w,new A.cb(4,A.r(999),T.W5),w,w,w,w,w,w,w,w,v,"Buscar filme, s\xe9rie ou tema jur\xeddico",w,w,w,w,w,w,w,w,w,w,!0,!0,!1,w,u,w,w,w,w,w,w,w,w,w,w,w,w,w),B.D,!0,w,w,!0,w,!1,w,B.aJ,w,w,w,D.faS,w,w,w,w,w,1,w,w,!1,"\u2022",w,new C.cZv(this),w,w,w,!1,w,w,!1,w,!0,w,B.an,w,w,w,w,w,w,w,w,w,w,w,B.kM,!0,B.ai,w,B.aR,w,w,w,w),w)
v=d?B.cH:B.eM
u=d?B.up:B.y2
x=y.p
return A.t(w,new A.aN(B.V,w,B.a0,B.t,A.a([X.aqM,new A.B(u,d?A.M(A.a([D.b8k,B.eI,new A.ab(520,w,t,w)],x),B.j,w,B.d,B.e,0,w,w):A.x(A.a([D.eij,B.Z,t],x),B.j,w,B.d,B.e,0,B.i),w)],x),w),B.a3,w,w,new A.u(w,w,w,v,w,B.yA,B.k),w,w,D.fdJ,w,w,w,w,w)},
b8s(d,e,f){var x,w={}
w.a=""
x=this.c
x.toString
A.ad(x,!1).ai(A.bk(new C.cZj(w,this,d,e,f),new A.ft("/filmes-juridicos/"+d,null),y.z))},
Ns(d,e,f){var x,w=null,v=this.gacv()===d,u=A.ak(e,v?B.o:B.es,w,w,w,28),t=v?B.f:B.c7
t=A.d(f,w,w,w,w,w,A.af(w,w,t,w,w,w,w,w,w,w,w,12.5,w,w,v?B.K:B.a_,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)
x=v?B.o:B.J
return A.cN(B.bC,new A.B(D.b32,A.x(A.a([u,W.fM,t,B.ak,A.t(w,w,B.h,w,w,new A.u(x,w,w,A.r(999),w,w,B.k),w,3,w,w,w,w,w,34)],y.p),B.j,w,B.d,B.e,0,B.i),w),B.D,!1,new A.z("filmes-acao-"+d,y.O),w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new C.cZr(this,d,e,f),w,w,w,w,w,w,w,w,w,w,!1,B.aL)},
ax2(d){return new A.dK(new C.cZt(d),"Voltar",null)},
ays(d,e,f,g){var x,w=null,v=e?B.o:B.x,u=A.r(999),t=A.ah(e?B.o:F.eu,1)
if(e)x=B.f
else x=B.c7
return A.cN(w,A.t(w,A.d(d,w,w,w,w,w,A.af(w,w,x,w,w,w,w,w,w,w,w,13,w,w,B.E,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.h,w,w,new A.u(v,w,t,u,w,w,B.k),w,w,w,w,Ae.m2,w,w,w),B.D,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w,w,w,w,!1,B.aL)},
bgT(d){return new C.afv(d,this.Ih(d),this.f.k(0,d.a),new C.cZw(this,d),null)}}
C.afv.prototype={
A(d){var x,w,v,u,t=this,s=null,r="Document\xe1rio",q=t.c,p=q.a,o=y.O,n=y.p,m=A.a([A.cW(0,C.dAn(q,16),s,0,0,0)],n),l=q.as
if(l>0){x=B.B.j(0.65)
w=A.r(999)
m.push(A.bh(s,A.t(s,A.M(A.a([D.br5,Ac.Sx,A.d(B.l.aS(l,1),s,s,s,s,s,Y.Io,s,s,s)],n),B.j,s,B.d,B.H,0,s,s),B.h,s,s,new A.u(x,s,s,w,s,s,B.k),s,s,s,s,D.b6S,s,s,s),s,s,8,s,8,s))}if(t.e)m.push(D.dsH)
l=t.d
x=l.a
if(x!==D.w6){w=x===D.w7&&q.b!=="tv"?16:8
v=B.o.j(0.92)
u=A.r(999)
m.push(A.bh(w,A.t(s,A.d(C.e2q(x),s,1,B.w,s,s,Y.Io,B.I,s,s),B.h,s,s,new A.u(v,s,s,u,s,s,B.k),s,s,s,s,D.b70,s,s,s),s,s,8,8,s,s))}x=x===D.w7
if(x&&q.b!=="tv"){w=B.l.U(l.b,0,1)
m.push(A.bh(8,A.fq(B.cI,A.r(999),B.o,s,4,s,s,w,s),s,s,8,8,s,s))}w=A.d(q.c,s,2,B.w,s,s,A3.Tw,s,s,s)
if(B.c.k(q.ay,r))v=r
else v=q.b==="tv"?"S\xe9rie":"Filme"
v=A.a([v],y.s)
u=q.f
if(u.length!==0)v.push(u)
if(x&&q.b==="tv")v.push("T"+l.c+" E"+l.d)
return A.cN(s,new A.ab(132,259,A.x(A.a([new A.ab(132,198,new A.aN(B.V,s,B.a0,B.t,m,s),new A.z("filmes-capa-"+p,o)),B.N,new A.ab(s,34,w,s),B.cD,new A.ab(s,16,A.d(B.c.a3(v," \xb7 "),s,1,B.w,s,s,D.e5G,s,s,s),s)],n),B.n,s,B.d,B.e,0,B.i),s),B.D,!1,new A.z("filmes-card-"+p,o),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,t.f,s,s,s,s,s,s,s,s,s,s,!1,B.aL)},
gr8(){return this.c}}
C.S_.prototype={
K(){return new C.aJ9()},
c5Y(d){return this.f.$1(d)},
c5I(){return this.r.$0()},
gr8(){return this.c}}
C.aJ9.prototype={
go0(){var x=this.d
return x===$?this.d=this.a.d:x},
gafr(){var x=this.e
return x===$?this.e=this.a.e:x},
PH(d){this.l(new C.c0p(this,d))
this.a.c5Y(d)},
A(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g="Document\xe1rio",f="count",e=i.a.c,d=A.ac(a2,B.Y,y.l).w.a.a>=1024?56:20,a0=e.w,a1=a0.length===0
if(!a1||e.r.length!==0)a0=H.bjg(D.aBv,new C.c0z(e),B.b_,h,!1,C.ecg(!a1?a0:e.r),h,h)
else a0=C.dT5(e,0)
a1=A.cW(0,new A.co(new A.u(h,h,h,h,h,new A.aZ(B.aT,B.b7,B.R,A.a([B.B.j(0.15),B.M],y.W),h,h),B.k),B.aI,h,h),h,0,0,0)
x=e.c
w=A.bz(h,!0,h,A.cN(h,A.t(h,D.byc,B.h,h,h,new A.u(B.B.j(0.45),h,A.ah(B.f.j(0.2),1),h,h,h,B.ag),h,48,h,h,h,h,h,48),B.D,!1,D.ffm,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.c0A(i,e),h,h,h,h,h,h,h,h,h,h,!1,B.aL),!1,h,h,h,!1,h,!1,h,h,h,h,h,h,h,h,h,h,h,"Compartilhar "+x,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.a8,h)
v=B.B.j(0.45)
u=A.ah(B.f.j(0.2),1)
t=i.gafr()?B.de:B.c8
s=y.p
u=A.a([new A.ab(1/0,300,a0,h),a1,new A.B(new A.O(d,16,d,0),A.M(A.a([new A.dK(new C.c0B(a2),"Voltar",h),B.bH,w,B.ah,A.cN(h,A.t(h,A.ak(t,i.gafr()?B.o:B.f,h,h,h,h),B.h,h,h,new A.u(v,h,u,h,h,h,B.ag),h,48,h,h,h,h,h,48),B.D,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.c0F(i),h,h,h,h,h,h,h,h,h,h,!1,B.aL)],s),B.j,h,B.d,B.e,0,h,h),h)],s)
v=C.dAn(e,14)
t=A.a([A.d(x,h,h,h,h,h,D.e5K,h,h,h)],s)
a0=e.d
if(a0.length!==0&&a0!==x)B.c.v(t,A.a([B.ad,A.d(a0,h,h,h,h,h,L.iP,h,h,h)],s))
t.push(B.Z)
a0=e.ay
if(B.c.k(a0,g))a1=g
else a1=e.b==="tv"?"S\xe9rie":"Filme"
a1=A.a([i.t2(a1)],s)
w=e.f
if(w.length!==0)a1.push(i.t2(w))
if(e.gfo().length!==0)a1.push(i.t2(e.gfo()))
w=e.as
if(w>0)a1.push(i.t2("\u2605 "+B.l.aS(w,1)))
for(w=a0.length,r=0;r<a0.length;a0.length===w||(0,A.I)(a0),++r){q=new A.ap(999,999)
p=new A.as(F.eu,1,B.C,-1)
a1.push(A.t(h,A.d(a0[r],h,h,h,h,h,D.pu,h,h,h),B.h,h,h,new A.u(B.x,h,new A.br(p,p,p,p),new A.aC(q,q,q,q),h,h,B.k),h,h,h,h,I.fW,h,h,h))}for(a0=e.ax,w=y.S,a0=A.c3(a0,0,A.cw(3,f,w),A.a_(a0).c),q=a0.$ti,a0=new A.b0(a0,a0.gD(0),q.i("b0<at.E>")),q=q.i("at.E");a0.t();){o=a0.d
if(o==null)o=q.a(o)
n=new A.ap(999,999)
p=new A.as(F.eu,1,B.C,-1)
a1.push(A.t(h,A.d(o,h,h,h,h,h,D.pu,h,h,h),B.h,h,h,new A.u(B.x,h,new A.br(p,p,p,p),new A.aC(n,n,n,n),h,h,B.k),h,h,h,h,I.fW,h,h,h))}t.push(A.cv(B.aA,a1,B.aM,h,8,8))
a0=A.M(A.a([new A.ab(104,156,v,h),B.eI,A.a0(A.x(t,B.n,h,B.d,B.e,0,B.i),1)],s),B.n,h,B.d,B.e,0,h,h)
a1=A.a([],s)
for(v=[D.zS,D.w7,D.zT],t=v.length,r=0;r<t;++r){m=v[r]
q=m===D.zT?0:8
l=i.d
if(l===$){l=i.d=i.a.d
k=l}else k=l
o=l.a===m?B.o:B.x
n=new A.ap(16,16)
p=new A.as(k.a===m?B.o:F.eu,1,B.C,-1)
a1.push(new A.aO(1,B.Q,new A.B(new A.O(0,0,q,0),A.cN(h,A.t(h,A.x(A.a([A.ak(C.euc(m),B.f,h,h,h,22),W.fM,A.d(C.e2q(m),h,h,h,h,h,Ai.t1,B.I,h,h)],s),B.j,h,B.d,B.e,0,B.i),B.h,h,h,new A.u(o,h,new A.br(p,p,p,p),new A.aC(n,n,n,n),h,h,B.k),h,h,h,h,T.a0S,h,h,h),B.D,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.c0G(i,m),h,h,h,h,h,h,h,h,h,h,!1,B.aL),h),h))}a0=A.a([a0,K.d7,A.M(a1,B.j,h,B.d,B.e,0,h,h)],s)
if(i.go0().a===D.w7){a1=A.a([B.aK,new A.B(E.bt,A.d("Seu progresso",h,h,h,h,h,G.dF,h,h,h),h)],s)
if(e.b==="tv")a1.push(A.M(A.a([A.a0(i.aze("Temporada",i.go0().c,new C.c0H(i)),1),B.W,A.a0(i.aze("Epis\xf3dio",i.go0().d,new C.c0I(i)),1)],s),B.j,h,B.d,B.e,0,h,h))
else B.c.v(a1,A.a([A.Qm(B.o,h,F.eu,h,h,1,0,h,new C.c0J(i),B.l.U(i.go0().b,0,1)),A.d(""+B.l.ac(i.go0().b*100)+"% assistido",h,h,h,h,h,L.iP,h,h,h)],s))
B.c.v(a0,a1)}a0.push(B.aK)
a0.push(new A.B(E.bt,A.d("Sua nota",h,h,h,h,h,G.dF,h,h,h),h))
a1=A.a([],s)
for(j=1;j<=5;++j){l=i.d
a1.push(A.b6(h,h,h,h,A.ak(j<=(l===$?i.d=i.a.d:l).e?R.hA:At.ja,B.al,h,h,h,30),h,h,new C.c0K(i,j),h,h,h,h,h))}a0.push(A.M(a1,B.j,h,B.d,B.e,0,h,h))
a1=e.e
if(a1.length!==0)B.c.v(a0,A.a([B.aa,new A.B(E.bt,A.d("Sinopse",h,h,h,h,h,G.dF,h,h,h),h),A.d(a1,h,h,h,h,h,D.Tn,h,h,h)],s))
a1=e.y
if(a1.length!==0)B.c.v(a0,A.a([B.aK,new A.B(E.bt,A.d("Por que assistir",h,h,h,h,h,G.dF,h,h,h),h),A.d(a1,h,4,B.w,h,h,D.Tn,h,h,h),B.y,A.bz(h,!0,h,A.cN(h,A.t(h,D.dIC,B.h,h,h,new A.u(B.o,h,h,A.r(999),h,h,B.k),h,h,h,h,D.b5a,h,h,h),B.D,!1,D.f7o,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.c0L(i,e),h,h,h,h,h,h,h,h,h,h,!1,B.aL),!1,h,h,h,!1,h,!1,h,h,h,h,h,h,h,h,h,h,h,"Ver tudo sobre por que assistir "+x,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.a8,h)],s))
a1=e.cy
if(a1.length!==0){x=A.a([B.aK,new A.B(E.bt,A.d("O que voc\xea ganha como estudante de Direito",h,h,h,h,h,G.dF,h,h,h),h)],s)
for(v=a1.length,r=0;r<a1.length;a1.length===v||(0,A.I)(a1),++r)x.push(new A.B(E.bt,new A.aV(B.F,B.d,B.e,B.n,h,B.i,h,0,A.a([D.bqK,B.ah,new A.aO(1,B.Q,A.d(a1[r],h,h,h,h,h,D.e4T,h,h,h),h)],s),h),h))
B.c.v(a0,x)}a1=e.db
if(a1.length!==0){x=A.d("Temas para estudar depois",h,h,h,h,h,G.dF,h,h,h)
v=A.a([],s)
for(t=a1.length,r=0;r<a1.length;a1.length===t||(0,A.I)(a1),++r){q=new A.ap(999,999)
p=new A.as(F.eu,1,B.C,-1)
v.push(A.t(h,A.d(a1[r],h,h,h,h,h,D.pu,h,h,h),B.h,h,h,new A.u(B.x,h,new A.br(p,p,p,p),new A.aC(q,q,q,q),h,h,B.k),h,h,h,h,I.fW,h,h,h))}B.c.v(a0,A.a([B.Z,new A.B(E.bt,x,h),A.cv(B.aA,v,B.aM,h,8,8)],s))}a1=e.x
if(a1.length!==0)B.c.v(a0,A.a([B.bn,new A.B(E.bt,A.d("Trailer",h,h,h,h,h,G.dF,h,h,h),h),A.cN(h,A.dL(A.r(18),new A.aN(B.v,h,B.a0,B.t,A.a([A.hH("https://img.youtube.com/vi/"+a1+"/hqdefault.jpg",B.v,960,new C.c0M(),B.b_,!1,210,h,h,h,h,B.ck,1/0),A.t(h,D.buk,B.h,h,h,B.hu,h,68,h,h,h,h,h,68)],s),h),B.a3,h),B.D,!1,D.f8e,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new C.c0C(i,e),h,h,h,h,h,h,h,h,h,h,!1,B.aL)],s))
a1=e.fx
x=a1.length===0
if(!x||e.fy.length!==0||e.id>0||e.k2>0||e.go.length!==0||e.dx.length!==0){v=A.d("Ficha da obra",h,h,h,h,h,G.dF,h,h,h)
t=A.a([],s)
if(!x)t.push(i.t2("Dire\xe7\xe3o: "+a1))
a1=e.fy
if(a1.length!==0)t.push(i.t2("Classifica\xe7\xe3o: "+a1))
a1=e.id
if(a1>0)t.push(i.t2(""+a1+" temporadas"))
a1=e.k1
if(a1>0)t.push(i.t2(""+a1+" epis\xf3dios"))
a1=e.k2
if(a1>0)t.push(i.t2("Cr\xedtica: "+B.l.aS(a1,0)))
a1=e.go
if(a1.length!==0)t.push(i.t2("Lan\xe7amento: "+a1))
for(a1=e.dx,x=a1.length,r=0;r<a1.length;a1.length===x||(0,A.I)(a1),++r){q=new A.ap(999,999)
p=new A.as(F.eu,1,B.C,-1)
t.push(A.t(h,A.d(a1[r],h,h,h,h,h,D.pu,h,h,h),B.h,h,h,new A.u(B.x,h,new A.br(p,p,p,p),new A.aC(q,q,q,q),h,h,B.k),h,h,h,h,I.fW,h,h,h))}B.c.v(a0,A.a([B.bn,new A.B(E.bt,v,h),A.cv(B.aA,t,B.aM,h,8,8)],s))}a1=e.fr
if(a1.length!==0){x=A.d("Pr\xeamios e indica\xe7\xf5es",h,h,h,h,h,G.dF,h,h,h)
v=A.a([],s)
for(a1=A.c3(a1,0,A.cw(12,f,w),A.a_(a1).c),t=a1.$ti,a1=new A.b0(a1,a1.gD(0),t.i("b0<at.E>")),t=t.i("at.E");a1.t();){q=a1.d
if(q==null)q=t.a(q)
o=new A.ap(999,999)
p=new A.as(F.eu,1,B.C,-1)
v.push(A.t(h,A.d(q,h,h,h,h,h,D.pu,h,h,h),B.h,h,h,new A.u(B.x,h,new A.br(p,p,p,p),new A.aC(o,o,o,o),h,h,B.k),h,h,h,h,I.fW,h,h,h))}B.c.v(a0,A.a([B.aK,new A.B(E.bt,x,h),A.cv(B.aA,v,B.aM,h,8,8)],s))}a1=e.dy
if(a1.length!==0){x=A.d("Parecidos para continuar",h,h,h,h,h,G.dF,h,h,h)
v=A.a([],s)
for(a1=A.c3(a1,0,A.cw(12,f,w),A.a_(a1).c),t=a1.$ti,a1=new A.b0(a1,a1.gD(0),t.i("b0<at.E>")),t=t.i("at.E");a1.t();){q=a1.d
if(q==null)q=t.a(q)
o=new A.ap(999,999)
p=new A.as(F.eu,1,B.C,-1)
v.push(A.t(h,A.d(q,h,h,h,h,h,D.pu,h,h,h),B.h,h,h,new A.u(B.x,h,new A.br(p,p,p,p),new A.aC(o,o,o,o),h,h,B.k),h,h,h,h,I.fW,h,h,h))}B.c.v(a0,A.a([B.aK,new A.B(E.bt,x,h),A.cv(B.aA,v,B.aM,h,8,8)],s))}a1=e.CW
if(a1.length!==0)B.c.v(a0,A.a([B.aK,new A.B(E.bt,A.d("Elenco",h,h,h,h,h,G.dF,h,h,h),h),new A.ab(h,150,Z.fV(!0,180,h,new C.c0D(e),A.c3(a1,0,A.cw(16,f,w),A.a_(a1).c).gD(0),h,h,B.ef,h,B.F,new C.c0E(),!1),h)],s))
a0.push(B.bn)
a0.push(i.bEP(e))
return A.by(h,B.M,A.bo(!0,h,A.a([new A.aN(B.V,h,B.a0,B.t,u,h),new A.B(new A.O(d,4,d,0),A.x(a0,B.n,h,B.d,B.e,0,B.i),h)],s),h,h,B.uc,h,h,B.A,!1),h,h,h)},
b9L(d){var x=null,w=this.c
w.toString
A.dk(B.J,x,new C.c0o(this,d),x,w,!0,!0,!0,x,x,x,!1,!1,y.H)},
BB(d){return this.bjp(d)},
bjp(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$BB=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:l={}
l.a=null
u=4
j=l
x=7
return A.b(C.Mq(d),$async$BB)
case 7:j.a=f
u=2
x=6
break
case 4:u=3
k=t.pop()
r=A.a2(k)
q=A.am(k)
l=s.c
if(l!=null)l.a_(y.q).f.aJ(D.dQr)
x=1
break
x=6
break
case 3:x=2
break
case 6:o=s.c
if(o==null){x=1
break}x=8
return A.b(A.dk(B.J,null,new C.c0r(l,d),null,o,!0,!0,!0,null,null,null,!1,!1,y.v),$async$BB)
case 8:if(f!==!0){x=1
break}o=d.c
n=A.V("[^a-z0-9]+",!0,!1,!1,!1)
m="estudos-juridicos-"+A.a7(o.toLowerCase(),n,"-")+".png"
n=$.ro()
l=A.a([Al.RF(new Uint8Array(A.jc(l.a)),"image/png",m)],y.r)
x=9
return A.b(n.ht(0,Ap.ta(A.a([m],y.s),l,o,C.edc(d))),$async$BB)
case 9:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$BB,w)},
Ge(d,e){return this.b9x(d,e)},
b9x(d,e){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q,p,o,n
var $async$Ge=A.h(function(f,g){if(f===1){u.push(g)
x=v}for(;;)switch(x){case 0:p=A.jQ(d)
o=!1
x=p!=null?2:3
break
case 2:v=5
x=8
return A.b(A.iD(p,B.dZ,null),$async$Ge)
case 8:o=g
v=1
x=7
break
case 5:v=4
n=u.pop()
s=A.a2(n)
r=A.am(n)
x=7
break
case 4:x=1
break
case 7:case 3:if(!o&&t.c!=null)t.c.a_(y.q).f.aJ(A.cK(null,null,null,null,null,B.t,null,A.d(e,null,null,null,null,null,null,null,null,null),null,B.ac,null,null,null,null,null,null,null,null,null,null))
return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$Ge,w)},
blp(d){var x=A.ey(d),w=x==null?null:x.hU()
if(w==null)return""
x=new C.c0u()
return A.n(x.$1(A.d9(w)))+"/"+A.n(x.$1(A.cB(w)))+"/"+A.cH(w)},
bEP(d){var x,w,v,u,t,s=this,r=null,q=s.blp(d.Q),p=A.d("Onde assistir",r,r,r,r,r,G.dF,r,r,r),o=d.cx,n=y.p
p=A.a([new A.B(E.bt,p,r),A.d(o.length===0?"Disponibilidade no Brasil ainda n\xe3o confirmada para esta obra. Toque para procurar nos servi\xe7os legais.":"Dispon\xedvel no Brasil nos servi\xe7os abaixo. Toque em um servi\xe7o para abrir e assistir.",r,r,r,r,r,A6.Tc,r,r,r)],n)
if(q.length!==0)B.c.v(p,A.a([B.ak,A.d("Disponibilidade atualizada em "+q+".",r,r,r,r,r,M.nQ,r,r,r)],n))
p.push(B.aa)
x=o.length
if(x===0)p.push(s.axO("Procurar","Buscar disponibilidade legal no Brasil","","Procurar onde assistir",new C.c0v(s,d)))
else for(w=0;w<o.length;o.length===x||(0,A.I)(o),++w){v=o[w]
u=v.gaar()
t=v.d.length!==0||v.e.length!==0||v.f.length!==0?"Assistir agora":"Abrir servi\xe7o"
B.c.v(p,A.a([s.axO(t,u,v.c,v.a,new C.c0w(s,v,d)),B.Z],n))}p.push(D.edm)
return A.x(p,B.n,r,B.d,B.e,0,B.i)},
axO(d,e,f,g,h){var x=null,w=A.r(18),v=A.r(18),u=A.r(18),t=A.ah(F.eu,1),s=A.r(14),r=f.length===0?D.a3O:A.hH(f,B.v,156,new C.c0q(),B.b_,!1,x,x,x,x,"Logo de "+g,B.ck,x),q=y.p
return A.bz(x,!0,x,A.aY(!1,B.G,!0,w,A.aB(!1,v,!0,A.t(x,A.M(A.a([A.t(x,r,B.a3,x,x,new A.u(B.f,x,x,s,x,x,B.k),x,52,x,x,x,x,x,52),B.ci,A.a0(A.x(A.a([A.d(g,x,x,x,x,x,U.jq,x,x,x),B.cD,A.d(e,x,x,x,x,x,D.dXs,x,x,x)],q),B.n,x,B.d,B.e,0,B.i),1),B.ah,A.x(A.a([D.bqC,B.ad,A.d(d,x,x,x,x,x,A0.lC,B.I,x,x)],q),B.j,x,B.d,B.H,0,B.i)],q),B.j,x,B.d,B.e,0,x,x),B.h,x,B.JM,new A.u(x,x,t,u,x,x,B.k),x,x,x,x,B.hz,x,x,x),x,!0,x,x,x,x,new A.z("filmes-onde-assistir-"+g,y.O),x,x,x,x,x,x,h,x,x,x,x,x,x,x),B.h,B.x,0,x,x,x,x,x,B.T),!1,x,x,x,!1,x,!1,x,x,x,x,x,x,x,x,x,x,x,d+" em "+g+", "+e,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,B.a8,x)},
t2(d){var x=null,w=A.r(999),v=A.ah(F.eu,1)
return A.t(x,A.d(d,x,x,x,x,x,D.pu,x,x,x),B.h,x,x,new A.u(B.x,x,v,w,x,x,B.k),x,x,x,x,I.fW,x,x,x)},
aze(d,e,f){var x=null,w=A.r(16),v=A.ah(F.eu,1),u=y.p,t=A.x(A.a([A.d(d,x,x,x,x,x,M.nQ,x,x,x),A.d(""+e,x,x,x,x,x,O.pz,x,x,x)],u),B.n,x,B.d,B.e,0,B.i),s=A.b6(x,x,x,x,D.bri,x,x,new C.c0s(f,e),x,x,x,x,x)
return A.t(x,A.M(A.a([t,A.x(A.a([s,A.b6(x,x,x,x,D.bsT,x,x,e>1?new C.c0t(f,e):x,x,x,x,x,x)],u),B.j,x,B.d,B.e,0,B.i)],u),B.j,x,B.ek,B.e,0,x,x),B.h,x,x,new A.u(B.x,x,v,w,x,x,B.k),x,x,x,x,B.hy,x,x,x)}}
C.a1M.prototype={
A(d){var x=null,w=A.r(24),v=A.kB(new C.cva(),A.dL(A.r(18),A.dPe(new Uint8Array(A.jc(this.d)),B.v,x,x,B.b1,B.cR,x,x,x),B.a3,x),B.qt,B.ne,x,new A.b_(0,1,y.t),y.i),u=B.f.j(0.06),t=A.r(14),s=y.p
return A.t(x,A.cg(!0,A.dE(A.x(A.a([D.e9L,B.ad,D.egN,B.aa,v,B.aa,A.t(x,A.d(C.edc(this.c),x,x,x,x,x,D.dYy,x,x,x),B.h,x,x,new A.u(u,x,x,t,x,x,B.k),x,x,x,x,B.bg,x,x,x),B.aa,A.M(A.a([A.a0(A.fy(Ag.nS,x,new C.cvb(d),x),1),B.ah,A.a0(A.ct(A9.axR,D.f9h,new C.cvc(d),A.bU(B.o,x,x,x,x,x,x,x,x,x,x,x,x,x)),1)],s),B.j,x,B.d,B.e,0,x,x)],s),B.ax,x,B.d,B.H,0,B.i),x,B.D,x,x,x,x,!1,B.A),B.X,!1),B.h,x,x,new A.u(B.q4,x,x,w,x,x,B.k),x,x,D.fcy,B.bg,Am.qC,x,x,x)},
gr8(){return this.c}}
var z=a.updateTypes(["C(fJ)","c(uK)","C(yq)","yq()","p(fJ,fJ)","p(uK,uK)","c(CO)","U<c,@>(CO)","U<c,@>(uK)","C(fJ,L<c>)","c(+(c,L<fJ>))","C(+(c,L<fJ>))","aW<c,oz>(c,@)","U<c,@>(fJ)","oz()","aW<c,U<c,@>>(c,oz)","S_(D)","~(oz)","a1M(D)","fJ(U<c,@>)"])
C.dzt.prototype={
$1(d){return J.a3(d)},
$S:24}
C.dzu.prototype={
$1(d){return d.length!==0},
$S:1}
C.dAQ.prototype={
$2(d,e){var x,w,v,u,t,s=A.en()
if(y.f.b(d)){x=J.P(d)
w=x.h(d,"nome")
if(w==null)w=x.h(d,"provider_name")
v=C.nq(w==null?x.h(d,"name"):w)
if(v.length===0)return
w=x.h(d,"tipo")
w=D.akW.h(0,C.nq(w==null?x.h(d,"type"):w).toLowerCase())
if(w==null)w=e
u=x.h(d,"logo_url")
if(u==null)u=x.h(d,"logo_path")
u=B.b.cI(C.dJE(u==null?x.h(d,"logo"):u,!1),A.V("/t/p/w\\d+/",!0,!1,!1,!1),"/t/p/w185/")
t=x.h(d,"url")
if(t==null)t=x.h(d,"link")
if(t==null)t=x.h(d,"deep_link")
if(t==null)t=x.h(d,"href")
s.sfi(new C.uK(v,w,u,C.aYS(t==null?x.h(d,"web_url"):t),C.aYS(x.h(d,"android_url")),C.aYS(x.h(d,"ios_url"))))}else{v=C.nq(d)
if(v.length===0)return
s.sfi(new C.uK(v,e,"","","",""))}if(this.a.E(0,s.br().a.toLowerCase()+"|"+s.br().b))this.b.push(s.br())},
$S:285}
C.dAS.prototype={
$1(d){var x,w,v,u,t,s=y.j
if(s.b(d))for(s=J.aj(d),x=this.a;s.t();)x.$2(s.gC(s),"assinatura")
else if(y.f.b(d))for(x=J.dl(d),x=x.gS(x),w=this.a;x.t();){v=x.gC(x)
u=v.a
u=u==null?null:B.b.q(J.a3(u))
if(u==null)u=""
t=D.akW.h(0,u.toLowerCase())
if(t==null||!s.b(v.b))continue
for(v=J.aj(s.a(v.b));v.t();)w.$2(v.gC(v),t)}},
$S:20}
C.dAR.prototype={
$2(d,e){var x,w,v=D.alb.h(0,d.b)
if(v==null)v=9
x=D.alb.h(0,e.b)
w=B.m.ab(v,x==null?9:x)
return w!==0?w:B.b.ab(d.a,e.a)},
$S:z+5}
C.bri.prototype={
$1(d){var x=d.b,w=d.a
return x.length===0?w:w+" \xb7 "+x},
$S:z+6}
C.brj.prototype={
$1(d){return d.aE()},
$S:z+7}
C.brk.prototype={
$1(d){return d.aE()},
$S:z+8}
C.blv.prototype={
$1(d){return d.b===this.a.h(0,"s")},
$S:z+2}
C.blw.prototype={
$0(){return D.w6},
$S:z+3}
C.dMd.prototype={
$1(d){return d.a},
$S:z+1}
C.dyX.prototype={
$2(d,e){var x
this.a.W(0,this.b.br())
x=this.c
if((x.a.a&30)===0)x.cM(0,d.gkK(d))},
$S:171}
C.dyY.prototype={
$2(d,e){var x
this.a.W(0,this.b.br())
x=this.c
if((x.a.a&30)===0)x.cM(0,null)},
$S:76}
C.dyZ.prototype={
$0(){return null},
$S:12}
C.dGH.prototype={
$1(d){return d.a},
$S:z+1}
C.dLr.prototype={
$2(d,e){return B.c.aP(e,B.b.gdH((B.c.a3(d.ay," ")+" "+B.c.a3(d.ax," ")).toLowerCase()))},
$S:z+9}
C.dLg.prototype={
$1(d){return d.as>0},
$S:z+0}
C.dLh.prototype={
$2(d,e){var x=B.l.ab(e.as,d.as)
return x!==0?x:B.b.ab(e.f,d.f)},
$S:z+4}
C.dLi.prototype={
$1(d){return this.a.$2(d,A.a(["penal","crime","criminal","prisional","seguran\xe7a p\xfablica","seguranca publica"],y.s))},
$S:z+0}
C.dLj.prototype={
$1(d){return this.a.$2(d,A.a(["j\xfari","juri","tribunal","processo","militar"],y.s))},
$S:z+0}
C.dLk.prototype={
$1(d){return this.a.$2(d,A.a(["advocacia","advogado"],y.s))},
$S:z+0}
C.dLl.prototype={
$1(d){return this.a.$2(d,A.a(["direitos humanos","ambiental","consumidor"],y.s))},
$S:z+0}
C.dLm.prototype={
$1(d){return d.b==="tv"},
$S:z+0}
C.dLn.prototype={
$1(d){return B.c.k(d.ay,"Document\xe1rio")},
$S:z+0}
C.dLo.prototype={
$1(d){return d.a.toLowerCase()},
$S:z+10}
C.dLp.prototype={
$1(d){return B.c.k(d.ay,this.a)},
$S:z+0}
C.dLq.prototype={
$1(d){return J.ch(d.b)},
$S:z+11}
C.cZQ.prototype={
$1(d){var x=this.a
if(x.c!=null)x.IF()},
$S:5}
C.cZH.prototype={
$1(d){++this.a.a},
$S:25}
C.cZI.prototype={
$1(d){},
$S:16}
C.cZo.prototype={
$2(d,e){return new A.aW(d,C.epU(J.cZ(y.f.a(e),y.N,y.z)),y.I)},
$S:z+12}
C.cZp.prototype={
$1(d){return d.c.length!==0},
$S:z+0}
C.cZq.prototype={
$0(){},
$S:0}
C.cZx.prototype={
$1(d){return d.c.length!==0},
$S:z+0}
C.cZy.prototype={
$1(d){return d.aE()},
$S:z+13}
C.cZz.prototype={
$0(){this.a.d=C.ebw(this.b)},
$S:0}
C.cZD.prototype={
$0(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h="obra_id",g=null,f=i.b,e=y.N,d=A.cm(f.f,e)
for(r=J.aj(i.c),q=y.f;r.t();){x=r.gC(r)
J.bi(d,A.n(J.w(q.a(x),h)))}f.f=d
for(d=J.aj(i.a.a),r=y.z;d.t();){w=d.gC(d)
v=J.cZ(q.a(w),e,r)
p=J.w(v,h)
o=p==null?g:B.b.q(J.a3(p))
u=o==null?"":o
if(J.aq(u)===0)continue
p=f.e
n=B.c.eM(D.a9B,new C.cZA(v),new C.cZB())
m=A.c8(J.w(v,"progresso"))
if(m==null)m=g
if(m==null)m=0
l=A.c8(J.w(v,"temporada"))
l=l==null?g:B.l.a8(l)
if(l==null)l=1
k=A.c8(J.w(v,"episodio"))
k=k==null?g:B.l.a8(k)
if(k==null)k=1
j=A.c8(J.w(v,"minha_nota"))
j=j==null?g:B.l.a8(j)
if(j==null)j=0
p.m(0,u,new C.oz(n,m,l,k,j))}for(d=J.aj(i.d);d.t();){t=d.gC(d)
s=A.n(J.w(q.a(t),h))
f.e.bo(0,s,new C.cZC())}},
$S:0}
C.cZA.prototype={
$1(d){return d.b===C.nq(this.a.h(0,"status"))},
$S:z+2}
C.cZB.prototype={
$0(){return D.w6},
$S:z+3}
C.cZC.prototype={
$0(){return D.d1r},
$S:z+14}
C.cZJ.prototype={
$2(d,e){return new A.aW(d,e.aE(),y.Y)},
$S:z+15}
C.cZE.prototype={
$0(){var x=this.a,w=A.ca(x.e,y.N,y.G)
w.m(0,this.b.a,this.c)
return x.e=w},
$S:0}
C.cZs.prototype={
$0(){var x,w=this.a,v=A.cm(w.f,y.N)
w.f=v
x=this.b.a
v=v.k(0,x)
w=w.f
if(v)w.H(0,x)
else w.E(0,x)},
$S:0}
C.cZF.prototype={
$1(d){var x,w="Document\xe1rio",v=this.a,u=v.Ih(d)
switch(this.b){case"quero":x=u.a===D.zS
break
case"assistindo":x=u.a===D.w7
break
case"visto":x=u.a===D.zT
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
C.cZn.prototype={
$1(d){var x=this.a
if(x.c!=null)x.HB(this.b)},
$S:5}
C.cZm.prototype={
$1(d){var x=this.b,w=this.a
return new C.S_(x,w.Ih(x),w.f.k(0,x.a),new C.cZk(w,x),new C.cZl(w,x),null)},
$S:z+16}
C.cZk.prototype={
$1(d){return this.a.BK(this.b,d)},
$S:z+17}
C.cZl.prototype={
$0(){return this.a.HC(this.b)},
$S:0}
C.cZO.prototype={
$0(){var x=this.a
return x.l(new C.cZN(x,this.b))},
$S:0}
C.cZN.prototype={
$0(){return this.a.y=this.b.a},
$S:0}
C.cZP.prototype={
$0(){var x=this.a
return x.l(new C.cZM(x,this.b))},
$S:0}
C.cZM.prototype={
$0(){var x=this.a,w=this.b
return x.z=x.z===w?null:w},
$S:0}
C.cZL.prototype={
$2(d,e){return B.W},
$S:11}
C.cZK.prototype={
$2(d,e){return this.a.bgT(J.w(this.b,e))},
$S:23}
C.cZG.prototype={
$3(d,e,f){return D.aY6},
$S:65}
C.cZv.prototype={
$1(d){var x=this.a
return x.l(new C.cZu(x,d))},
$S:2}
C.cZu.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.cZj.prototype={
$1(d){var x=this
return new A.jP(new C.cZi(x.a,x.b,x.c,x.d,x.e),null)},
$S:69}
C.cZi.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=A.ac(d,B.Y,y.l).w.a.a>=1024?32:16,l=o.a,k=B.b.q(l.a).toLowerCase(),j=o.b,i=o.c,h=j.aFR(i),g=A.a_(h).i("R<1>"),f=A.G(new A.R(h,new C.cZe(k),g),g.i("K.E"))
if(i==="assistindo")B.c.b9(f,new C.cZf(j))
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
w=j.ax2(d)
v=A.ak(o.d,B.o,n,n,n,26)
u=A.a0(A.d(o.e,n,n,n,n,n,O.pz,n,n,n),1)
t=f.length
s=t===1?"obra":"obras"
r=y.p
l=A.a([new A.B(new A.O(m,0,m,0),A.x(A.a([A.M(A.a([w,B.W,v,B.ah,u,A.d(""+t+" "+s,n,n,n,n,n,Aa.U1,n,n,n)],r),B.j,n,B.d,B.e,0,n,n),B.N,A.d(h,n,n,n,n,n,A8.axl,n,n,n),B.aa,A.cT(n,B.r,!1,n,!0,B.t,n,A.cV(),n,n,n,n,n,n,2,A.ed(n,new A.cb(4,A.r(999),B.z),n,B.eh,n,n,n,n,!0,n,n,n,n,n,n,B.x,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,L.iP,"Buscar nesta lista",n,n,n,n,n,n,n,n,n,n,!0,!0,!1,n,D.brp,n,n,n,n,n,n,n,n,n,n,n,n,n),B.D,!0,n,n,!0,n,!1,n,B.aJ,n,n,n,new A.z("filmes-atalho-busca-"+i,x),n,n,n,n,n,1,n,n,!1,"\u2022",n,new C.cZg(l,e),n,n,n,!1,n,n,!1,n,!0,n,B.an,n,n,n,n,n,n,n,n,n,n,n,B.bB,!0,B.ai,n,B.aR,n,n,n,n)],r),B.n,n,B.d,B.e,0,B.i),n)],r)
if(f.length===0){j=A.r(20)
l.push(new A.B(new A.O(m,20,m,0),A.t(n,A.x(A.a([D.a3q,B.Z,A.d(g,n,n,n,n,n,Q.Am,B.I,n,n)],r),B.j,n,B.d,B.e,0,B.i),B.h,n,n,new A.u(B.x,n,n,j,n,n,B.k),n,n,n,n,B.nh,n,n,1/0),n))}else if(i==="descobrir"&&k.length===0)for(h=C.ed_(f),g=h.length,q=0;q<h.length;h.length===g||(0,A.I)(h),++q){p=h[q]
l.push(j.ajx(p.a,p.b,m))}else l.push(new A.B(new A.O(m,20,m,0),A.dq(new C.cZh(j,f,d,e)),n))
return A.by(n,B.M,A.cg(!0,A.bo(!0,n,l,n,n,D.b3b,n,n,B.A,!1),B.X,!0),n,n,new A.z("filmes-atalho-tela-"+i,x))},
$S:1461}
C.cZe.prototype={
$1(d){var x=this.a
return x.length===0||B.b.k((d.c+" "+d.d+" "+B.c.a3(d.ay," ")+" "+B.c.a3(d.ch," ")).toLowerCase(),x)},
$S:z+0}
C.cZf.prototype={
$2(d,e){var x=this.a,w=B.l.ab(x.Ih(e).b,x.Ih(d).b)
return w!==0?w:B.b.ab(d.c,e.c)},
$S:z+4}
C.cZg.prototype={
$1(d){return this.b.$1(new C.cZd(this.a,d))},
$S:2}
C.cZd.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.cZh.prototype={
$2(d,e){var x=this,w=null,v=x.b
return A.nM(w,B.D,new A.kA(B.m.U(B.l.eN(e.b/144),2,6),16,12,0.5096525096525096,w),new C.cZc(x.a,v,x.c,x.d),v.length,w,w,B.d2,!0)},
$S:128}
C.cZc.prototype={
$2(d,e){var x=this,w=x.b,v=w[e],u=x.a
return A.df(B.aP,new C.afv(v,u.Ih(v),u.f.k(0,w[e].a),new C.cZb(u,w,e,x.c,x.d),null),B.h,B.aU)},
$S:1462}
C.cZb.prototype={
$0(){var x=0,w=A.l(y.H),v=this
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:x=2
return A.b(v.a.HB(v.b[v.c]),$async$$0)
case 2:if(v.d.e!=null)v.e.$1(new C.cZa())
return A.j(null,w)}})
return A.k($async$$0,w)},
$S:3}
C.cZa.prototype={
$0(){},
$S:0}
C.cZr.prototype={
$0(){var x=this
return x.a.b8s(x.b,x.c,x.d)},
$S:0}
C.cZt.prototype={
$0(){return A.dv(this.a)},
$S:0}
C.cZw.prototype={
$0(){return this.a.HB(this.b)},
$S:0}
C.dAp.prototype={
$4(d,e,f,g){if(g)return e
return A.tN(e,B.dd,B.Cz,f==null?0:1)},
$C:"$4",
$R:4,
$S:1463}
C.dAo.prototype={
$3(d,e,f){return B.jM},
$S:59}
C.c0p.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.c0z.prototype={
$3(d,e,f){return C.dAn(this.a,0)},
$S:107}
C.c0B.prototype={
$0(){return A.dv(this.a)},
$S:0}
C.c0A.prototype={
$0(){return this.a.BB(this.b)},
$S:0}
C.c0F.prototype={
$0(){var x=this.a
x.l(new C.c0y(x))
x.a.c5I()},
$S:0}
C.c0y.prototype={
$0(){var x=this.a
return x.e=!x.gafr()},
$S:0}
C.c0G.prototype={
$0(){var x=this.a,w=x.go0(),v=this.b,u=x.go0().a===v?D.w6:v
return x.PH(w.bYv(v===D.zT?1:x.go0().b,u))},
$S:0}
C.c0H.prototype={
$1(d){var x=this.a
return x.PH(x.go0().bY0(d))},
$S:29}
C.c0I.prototype={
$1(d){var x=this.a
return x.PH(x.go0().bX8(d))},
$S:29}
C.c0J.prototype={
$1(d){var x=this.a
return x.PH(x.go0().bXU(d))},
$S:56}
C.c0K.prototype={
$0(){var x=this.a,w=x.go0(),v=this.b
return x.PH(w.bXM(x.go0().e===v?0:v))},
$S:0}
C.c0L.prototype={
$0(){return this.a.b9L(this.b)},
$S:0}
C.c0C.prototype={
$0(){return this.a.Ge("https://www.youtube.com/watch?v="+this.b.x,"N\xe3o foi poss\xedvel abrir o trailer agora.")},
$S:0}
C.c0M.prototype={
$3(d,e,f){var x=null
return A.t(x,x,B.h,B.x,x,x,x,210,x,x,x,x,x,x)},
$S:42}
C.c0E.prototype={
$2(d,e){return B.ci},
$S:11}
C.c0D.prototype={
$2(d,e){var x=null,w=this.a.CW[e],v=w.a,u=A.ah(F.eu,1),t=w.c
t=t.length===0?D.a3D:A.hH(t,B.v,216,new C.c0x(),B.b_,!1,x,x,x,x,"Foto de "+v,B.ck,x)
u=A.a([A.t(x,t,B.a3,x,x,new A.u(B.x,x,u,x,x,x,B.ag),x,72,x,x,x,x,x,72),B.N,A.d(v,x,2,B.w,x,x,A2.TI,B.I,x,x)],y.p)
t=w.b
if(t.length!==0)u.push(A.d(t,x,2,B.w,x,x,D.dWH,B.I,x,x))
return new A.ab(92,x,A.x(u,B.j,x,B.d,B.e,0,B.i),new A.z("filmes-ator-"+v,y.O))},
$S:11}
C.c0x.prototype={
$3(d,e,f){return D.a3D},
$S:133}
C.c0o.prototype={
$1(d){return A.Df(new C.c0n(this.a,this.b,d),null,!1,0.82,null,0.96,0.45)},
$S:131}
C.c0n.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q="Document\xe1rio",p=A.aS(A.t(r,r,B.h,r,r,new A.u(F.eu,r,r,A.r(999),r,r,B.k),r,5,r,r,r,r,r,46),r,r,r),o=this.b,n=C.dAn(o,12),m=o.c,l=A.d(m,r,r,r,r,r,D.e2O,r,r,r)
if(B.c.k(o.ay,q))x=q
else x=o.b==="tv"?"S\xe9rie":"Filme"
x=A.a([x],y.s)
w=o.f
if(w.length!==0)x.push(w)
if(o.gfo().length!==0)x.push(o.gfo())
w=o.as
if(w>0)x.push("Nota "+B.l.aS(w,1))
w=y.p
x=A.a([p,Ad.bQ,A.M(A.a([new A.ab(64,96,n,r),B.ci,A.a0(A.x(A.a([l,B.ak,A.d(B.c.a3(x," \xb7 "),r,r,r,r,r,L.iP,r,r,r)],w),B.n,r,B.d,B.e,0,B.i),1),A.b6(r,r,r,r,Ab.e8,r,D.fdv,new C.c0k(this.c),r,r,r,r,r)],w),B.n,r,B.d,B.e,0,r,r),K.d7,new A.B(E.bt,A.d("Por que um estudante de Direito deveria ver",r,r,r,r,r,G.dF,r,r,r),r),A.d(o.y,r,r,r,r,r,D.e6M,r,r,r)],w)
p=o.cy
if(p.length!==0){n=A.a([K.d7,new A.B(E.bt,A.d("O que voc\xea ganha assistindo",r,r,r,r,r,G.dF,r,r,r),r)],w)
for(l=p.length,v=0;v<p.length;p.length===l||(0,A.I)(p),++v)n.push(new A.B(B.cf,new A.aV(B.F,B.d,B.e,B.n,r,B.i,r,0,A.a([D.bsA,B.ah,new A.aO(1,B.Q,A.d(p[v],r,r,r,r,r,D.e1A,r,r,r),r)],w),r),r))
B.c.v(x,n)}p=o.db
if(p.length!==0){n=A.d("Temas para estudar depois",r,r,r,r,r,G.dF,r,r,r)
l=A.a([],w)
for(u=p.length,v=0;v<p.length;p.length===u||(0,A.I)(p),++v){t=new A.ap(999,999)
s=new A.as(F.eu,1,B.C,-1)
l.push(A.t(r,A.d(p[v],r,r,r,r,r,D.pu,r,r,r),B.h,r,r,new A.u(B.x,r,new A.br(s,s,s,s),new A.aC(t,t,t,t),r,r,B.k),r,r,r,r,I.fW,r,r,r))}B.c.v(x,A.a([B.y,new A.B(E.bt,n,r),A.cv(B.aA,l,B.aM,r,8,8),B.Z,D.eo7],w))}p=o.e
if(p.length!==0)B.c.v(x,A.a([K.d7,new A.B(E.bt,A.d("Sinopse",r,r,r,r,r,G.dF,r,r,r),r),A.d(p,r,r,r,r,r,D.e0K,r,r,r)],w))
x.push(K.d7)
x.push(new A.B(E.bt,A.d("Onde assistir",r,r,r,r,r,G.dF,r,r,r),r))
p=o.cx
x.push(A.d(p.length===0?"Disponibilidade no Brasil ainda n\xe3o confirmada para esta obra.":new A.aa(p,new C.c0l(),A.a_(p).i("aa<1,c>")).a3(0," \xb7 "),r,r,r,r,r,D.Tn,r,r,r))
x.push(K.d7)
p=A.r(18)
x.push(A.t(r,D.ecD,B.h,r,r,new A.u(B.x,r,A.ah(F.eu,1),p,r,r,B.k),r,r,r,r,B.af,r,r,r))
x.push(B.aK)
x.push(A.bz(r,!0,r,A.cN(r,A.t(r,D.dIL,B.h,r,r,new A.u(B.o,r,r,A.r(999),r,r,B.k),r,r,r,r,B.hZ,r,r,r),B.D,!1,D.f66,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.c0m(this.a,o),r,r,r,r,r,r,r,r,r,r,!1,B.aL),!1,r,r,r,!1,r,!1,r,r,r,r,r,r,r,r,r,r,r,"Compartilhar "+m,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.a8,r))
return A.t(r,A.bo(!0,r,x,e,r,D.b6_,r,r,B.A,!1),B.h,r,r,D.aKX,r,r,D.fbE,r,r,r,r,r)},
$S:579}
C.c0k.prototype={
$0(){return A.ad(this.a,!1).bY()},
$S:0}
C.c0l.prototype={
$1(d){return d.a+" ("+d.gaar().toLowerCase()+")"},
$S:z+1}
C.c0m.prototype={
$0(){return this.a.BB(this.b)},
$S:0}
C.c0r.prototype={
$1(d){return new C.a1M(this.b,this.a.a,null)},
$S:z+18}
C.c0u.prototype={
$1(d){return B.b.aM(B.m.n(d),2,"0")},
$S:32}
C.c0v.prototype={
$0(){var x=this.b,w=x.z
x=w.length!==0?w:"https://br.justwatch.com/br/busca?q="+A.hI(1,B.b.q(x.c),B.aV,!0)
return this.a.Ge(x,"N\xe3o foi poss\xedvel abrir a busca de onde assistir agora.")},
$S:0}
C.c0w.prototype={
$0(){var x=this.b,w=this.c
return this.a.Ge(x.c3V(w.c,w.z),"N\xe3o foi poss\xedvel abrir "+x.a+" agora.")},
$S:0}
C.c0q.prototype={
$3(d,e,f){return D.a3O},
$S:133}
C.c0s.prototype={
$0(){return this.a.$1(this.b+1)},
$S:0}
C.c0t.prototype={
$0(){return this.a.$1(this.b-1)},
$S:0}
C.cva.prototype={
$3(d,e,f){var x=null,w=B.l.U(e,0,1)
return A.h1(A.hn(A.hR(B.v,f,x,0.92+0.08*e,x,x),new A.v(0,36*(1-e))),x,w)},
$S:68}
C.cvb.prototype={
$0(){A.ad(this.a,!1).aG(!1)
return null},
$S:0}
C.cvc.prototype={
$0(){A.ad(this.a,!1).aG(!0)
return null},
$S:0};(function installTearOffs(){var x=a._static_1
x(C,"eaH","er0",19)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bV,[C.dzt,C.dzu,C.dAS,C.bri,C.brj,C.brk,C.blv,C.dMd,C.dGH,C.dLg,C.dLi,C.dLj,C.dLk,C.dLl,C.dLm,C.dLn,C.dLo,C.dLp,C.dLq,C.cZQ,C.cZH,C.cZI,C.cZp,C.cZx,C.cZy,C.cZA,C.cZF,C.cZn,C.cZm,C.cZk,C.cZG,C.cZv,C.cZj,C.cZe,C.cZg,C.dAp,C.dAo,C.c0z,C.c0H,C.c0I,C.c0J,C.c0M,C.c0x,C.c0o,C.c0l,C.c0r,C.c0u,C.c0q,C.cva])
x(A.Q,[C.uK,C.CO,C.fJ,C.oz])
x(A.cI,[C.dAQ,C.dAR,C.dyX,C.dyY,C.dLr,C.dLh,C.cZo,C.cZJ,C.cZL,C.cZK,C.cZi,C.cZf,C.cZh,C.cZc,C.c0E,C.c0D,C.c0n])
w(C.yq,A.f6)
x(A.ci,[C.blw,C.dyZ,C.cZq,C.cZz,C.cZD,C.cZB,C.cZC,C.cZE,C.cZs,C.cZl,C.cZO,C.cZN,C.cZP,C.cZM,C.cZu,C.cZd,C.cZb,C.cZa,C.cZr,C.cZt,C.cZw,C.c0p,C.c0B,C.c0A,C.c0F,C.c0y,C.c0G,C.c0K,C.c0L,C.c0C,C.c0k,C.c0m,C.c0v,C.c0w,C.c0s,C.c0t,C.cvb,C.cvc])
x(A.Y,[C.Kk,C.S_])
x(A.a6,[C.aUc,C.aJ9])
x(A.Z,[C.afv,C.a1M])})()
A.bE(b.typeUniverse,JSON.parse('{"S_":{"Y":[],"m":[]},"a1M":{"Z":[],"m":[]},"Kk":{"Y":[],"m":[]},"aUc":{"a6":["Kk"]},"afv":{"Z":[],"m":[]},"aJ9":{"a6":["S_"]}}'))
var y=(function rtii(){var x=A.J
return{w:x("a1<c,c>"),V:x("q<CO>"),W:x("q<E>"),T:x("q<a9<bF>>"),M:x("q<a9<~>>"),Z:x("q<fJ>"),X:x("q<+(c,L<fJ>)>"),y:x("q<uK>"),s:x("q<c>"),p:x("q<m>"),r:x("q<pU>"),j:x("L<@>"),L:x("L<p>"),I:x("aW<c,oz>"),Y:x("aW<c,U<c,@>>"),P:x("U<c,@>"),f:x("U<@,@>"),E:x("aa<+(c,L<fJ>),c>"),G:x("oz"),l:x("d4"),b:x("bF"),K:x("Q"),d:x("fJ"),N:x("c"),m:x("lh<c>"),t:x("b_<T>"),O:x("z<c>"),_:x("R<+(c,L<fJ>)>"),a:x("bD<pr?>"),J:x("aT<pr?>"),q:x("fl"),v:x("C"),i:x("T"),z:x("@"),S:x("p"),n:x("pr?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aBv=new A.f0(0,-0.25)
D.Vz=new A.f0(0.55,-0.25)
D.aJs=new A.u(Ak.xq,null,null,B.eM,B.r4,null,B.k)
D.aKX=new A.u(B.x,null,null,B.jt,null,null,B.k)
D.aSv=new A.E(1,0.10980392156862745,0.07058823529411765,0.023529411764705882,B.p)
D.aSw=new A.E(1,0.0392156862745098,0.06274509803921569,0.1411764705882353,B.p)
D.aSy=new A.E(1,0.12156862745098039,0.0392156862745098,0.054901960784313725,B.p)
D.aTM=new A.E(1,0.023529411764705882,0.09411764705882353,0.08627450980392157,B.p)
D.aTY=new A.E(1,1,0.4196078431372549,0.5411764705882353,B.p)
D.aX0=new A.E(1,0.44313725490196076,0.24705882352941178,0.07058823529411765,B.p)
D.aU2=new A.E(1,0.16470588235294117,0.023529411764705882,0.050980392156862744,B.p)
D.aY6=new A.fY(D.aU2,!0,null,null)
D.a3q=new A.a4(B.DW,40,B.c7,null,null,null)
D.ebb=new A.F("Nada aqui ainda. Descubra uma obra e marque Quero ver, Assistindo ou J\xe1 vi.",null,Q.Am,B.I,null,null,null,null,null,null,null)
D.czB=x([D.a3q,B.Z,D.ebb],y.p)
D.aYh=new A.eb(B.A,B.d,B.e,B.j,null,B.i,null,0,D.czB,null)
D.b32=new A.O(0,0,22,0)
D.b3b=new A.O(0,12,0,48)
D.b5a=new A.O(18,13,18,13)
D.b6_=new A.O(22,12,22,40)
D.b6S=new A.O(7,4,7,4)
D.b70=new A.O(8,5,8,5)
D.ehX=new A.F("Filmes, em segundos",null,N.TN,null,null,null,B.w,null,2,null,null)
D.ema=new A.F("Busque por t\xedtulo, s\xe9rie ou tema jur\xeddico",null,N.Uk,null,null,null,B.w,null,2,null,null)
D.ci0=x([D.ehX,B.aD,D.ema],y.p)
D.aYk=new A.eb(B.A,B.d,B.e,B.n,null,B.i,null,0,D.ci0,null)
D.b8k=new A.aO(1,B.Q,D.aYk,null)
D.bqC=new A.a4(A1.hf,20,B.f,null,null,null)
D.bqK=new A.a4(B.e5,20,B.o,null,null,null)
D.br5=new A.a4(R.hA,13,B.al,null,null,null)
D.bri=new A.a4(An.nj,null,B.f,null,null,null)
D.brp=new A.a4(B.cU,20,B.c7,null,null,null)
D.bsA=new A.a4(B.e5,21,B.o,null,null,null)
D.bsT=new A.a4(Ar.NH,null,B.f,null,null,null)
D.a3D=new A.a4(B.ko,34,B.c7,null,null,null)
D.buk=new A.a4(B.dM,38,B.f,null,null,null)
D.boG=new A.ag(61807,"MaterialIcons",!1)
D.a3O=new A.a4(D.boG,28,B.o,null,null,null)
D.bvh=new A.a4(B.c0,22,P.Cf,null,null,null)
D.byc=new A.a4(A_.m8,null,B.f,null,null,null)
D.c6J=x(["Android","Apple","Web"],y.s)
D.w6=new C.yq(0,"nenhum")
D.zS=new C.yq(1,"quero")
D.w7=new C.yq(2,"assistindo")
D.zT=new C.yq(3,"visto")
D.a9B=x([D.w6,D.zS,D.w7,D.zT],A.J("q<yq>"))
D.a8z=x(["Tribunal do J\xfari"],y.s)
D.fY=x([],y.V)
D.hj=x([],y.y)
D.da9=new C.fJ("reserva-12-homens","movie","12 Homens e uma Senten\xe7a","","","1957","https://image.tmdb.org/t/p/w500/hKEWugvbTwi1Dt6NFbXi2ZZI2uK.jpg","https://image.tmdb.org/t/p/w780/hKEWugvbTwi1Dt6NFbXi2ZZI2uK.jpg","","D\xfavida razo\xe1vel e argumenta\xe7\xe3o no j\xfari.","","",8.5,0,B.r,D.a8z,B.r,D.fY,D.hj,B.r,B.r,B.r,B.r,B.r,"","","",0,0,0)
D.c4_=x(["Direito Militar"],y.s)
D.daf=new C.fJ("reserva-questao-honra","movie","Quest\xe3o de Honra","","","1992","https://image.tmdb.org/t/p/w500/rLOk4z9zL1tTukIYV56P94aZXKk.jpg","https://image.tmdb.org/t/p/w780/rLOk4z9zL1tTukIYV56P94aZXKk.jpg","","Interrogat\xf3rio, hierarquia e prova.","","",7.7,0,B.r,D.c4_,B.r,D.fY,D.hj,B.r,B.r,B.r,B.r,B.r,"","","",0,0,0)
D.cnj=x(["Direito Ambiental"],y.s)
D.dai=new C.fJ("reserva-erin","movie","Erin Brockovich","","","2000","https://image.tmdb.org/t/p/w500/eMs20iUQyZVs05Ck7Q0LNnRsstr.jpg","https://image.tmdb.org/t/p/w780/eMs20iUQyZVs05Ck7Q0LNnRsstr.jpg","","Investiga\xe7\xe3o e a\xe7\xe3o coletiva.","","",7.5,0,B.r,D.cnj,B.r,D.fY,D.hj,B.r,B.r,B.r,B.r,B.r,"","","",0,0,0)
D.Q6=x(["Direitos Humanos"],y.s)
D.daa=new C.fJ("reserva-nuremberg","movie","Julgamento em Nuremberg","","","1961","https://image.tmdb.org/t/p/w500/b6vYatvui1EXeFYfpDX4rcbueuP.jpg","https://image.tmdb.org/t/p/w780/b6vYatvui1EXeFYfpDX4rcbueuP.jpg","","Responsabilidade de ju\xedzes e Estado.","","",8.2,0,B.r,D.Q6,B.r,D.fY,D.hj,B.r,B.r,B.r,B.r,B.r,"","","",0,0,0)
D.OO=x(["Advocacia"],y.s)
D.da4=new C.fJ("reserva-saul","tv","Better Call Saul","","","2015","https://image.tmdb.org/t/p/w500/fC2HDm5t0kHl7mTm7jxMR31b7by.jpg","https://image.tmdb.org/t/p/w780/fC2HDm5t0kHl7mTm7jxMR31b7by.jpg","","\xc9tica, capta\xe7\xe3o e queda de um advogado.","","",8.7,0,B.r,D.OO,B.r,D.fY,D.hj,B.r,B.r,B.r,B.r,B.r,"","","",0,0,0)
D.da5=new C.fJ("reserva-suits","tv","Suits","","","2011","https://image.tmdb.org/t/p/w500/rV15ooTsZrGyfHCwY1VmU4wRNrL.jpg","https://image.tmdb.org/t/p/w780/rV15ooTsZrGyfHCwY1VmU4wRNrL.jpg","","Negocia\xe7\xe3o e estrat\xe9gia em escrit\xf3rio.","","",8.2,0,B.r,D.OO,B.r,D.fY,D.hj,B.r,B.r,B.r,B.r,B.r,"","","",0,0,0)
D.c4s=x(["Crime Organizado"],y.s)
D.dac=new C.fJ("reserva-poderoso","movie","O Poderoso Chef\xe3o","","","1972","https://image.tmdb.org/t/p/w500/7AVzq5kRt6reBH4fJMi2tLivx9H.jpg","https://image.tmdb.org/t/p/w780/7AVzq5kRt6reBH4fJMi2tLivx9H.jpg","","Poder, fam\xedlia e Estado paralelo.","","",8.7,0,B.r,D.c4s,B.r,D.fY,D.hj,B.r,B.r,B.r,B.r,B.r,"","","",0,0,0)
D.daj=new C.fJ("reserva-advogado-diabo","movie","O Advogado do Diabo","","","1997","https://image.tmdb.org/t/p/w500/g3qav44s4d26hGWYkaGUt6rGAtm.jpg","https://image.tmdb.org/t/p/w780/g3qav44s4d26hGWYkaGUt6rGAtm.jpg","","Ambi\xe7\xe3o e \xe9tica profissional.","","",7.5,0,B.r,D.OO,B.r,D.fY,D.hj,B.r,B.r,B.r,B.r,B.r,"","","",0,0,0)
D.dah=new C.fJ("reserva-filadelfia","movie","Filad\xe9lfia","","","1993","https://image.tmdb.org/t/p/w500/jhWEZEcR639aNiNdGvIhjc8JLHP.jpg","https://image.tmdb.org/t/p/w780/jhWEZEcR639aNiNdGvIhjc8JLHP.jpg","","Discrimina\xe7\xe3o e acesso \xe0 Justi\xe7a.","","",7.9,0,B.r,D.Q6,B.r,D.fY,D.hj,B.r,B.r,B.r,B.r,B.r,"","","",0,0,0)
D.dae=new C.fJ("reserva-matar-passaro","movie","O Sol \xe9 para Todos","","","1962","https://image.tmdb.org/t/p/w500/o5icF9TCe8Ld5bWy19rPwsNyLLv.jpg","https://image.tmdb.org/t/p/w780/o5icF9TCe8Ld5bWy19rPwsNyLLv.jpg","","Defesa, preconceito e devido processo.","","",8.3,0,B.r,D.a8z,B.r,D.fY,D.hj,B.r,B.r,B.r,B.r,B.r,"","","",0,0,0)
D.da6=new C.fJ("reserva-how-get-away","tv","How to Get Away with Murder","","","2014","https://image.tmdb.org/t/p/w500/llEtOsaRoVoNN0dtsYenAvelNxX.jpg","https://image.tmdb.org/t/p/w780/llEtOsaRoVoNN0dtsYenAvelNxX.jpg","","Prova, defesa criminal e reviravoltas.","","",7.7,0,B.r,S.F3,B.r,D.fY,D.hj,B.r,B.r,B.r,B.r,B.r,"","","",0,0,0)
D.da8=new C.fJ("reserva-law-order","tv","Law & Order","","","1990","https://image.tmdb.org/t/p/w500/jfzUd2PFv66J7cMnTMdUVu7dacE.jpg","https://image.tmdb.org/t/p/w780/jfzUd2PFv66J7cMnTMdUVu7dacE.jpg","","Investiga\xe7\xe3o e acusa\xe7\xe3o epis\xf3dio a epis\xf3dio.","","",7.8,0,B.r,S.F3,B.r,D.fY,D.hj,B.r,B.r,B.r,B.r,B.r,"","","",0,0,0)
D.cck=x(["Responsabilidade Civil"],y.s)
D.dab=new C.fJ("reserva-veredito","movie","O Veredito","","","1982","https://image.tmdb.org/t/p/w500/m3DdNJZfBcsTiFe0SwsLChWavrG.jpg","https://image.tmdb.org/t/p/w780/m3DdNJZfBcsTiFe0SwsLChWavrG.jpg","","Erro m\xe9dico e reconstru\xe7\xe3o de um advogado.","","",7.7,0,B.r,D.cck,B.r,D.fY,D.hj,B.r,B.r,B.r,B.r,B.r,"","","",0,0,0)
D.cm4=x(["Direito Empresarial"],y.s)
D.dag=new C.fJ("reserva-rede-social","movie","A Rede Social","","","2010","https://image.tmdb.org/t/p/w500/ArX2aYf4qlZJRw9ML2HqVOobkDS.jpg","https://image.tmdb.org/t/p/w780/ArX2aYf4qlZJRw9ML2HqVOobkDS.jpg","","Sociedade, contratos e propriedade intelectual.","","",7.4,0,B.r,D.cm4,B.r,D.fY,D.hj,B.r,B.r,B.r,B.r,B.r,"","","",0,0,0)
D.c4x=x(["Direito Financeiro"],y.s)
D.da7=new C.fJ("reserva-grande-aposta","movie","A Grande Aposta","","","2015","https://image.tmdb.org/t/p/w500/isuQWbJPbjybBEWdcCaBUPmU0XO.jpg","https://image.tmdb.org/t/p/w780/isuQWbJPbjybBEWdcCaBUPmU0XO.jpg","","Mercado, regula\xe7\xe3o e crise de 2008.","","",7.4,0,B.r,D.c4x,B.r,D.fY,D.hj,B.r,B.r,B.r,B.r,B.r,"","","",0,0,0)
D.cmX=x(["Sistema Prisional"],y.s)
D.dad=new C.fJ("reserva-carandiru","movie","Carandiru","","","2003","https://image.tmdb.org/t/p/w500/bkq8RsbCb7ugW0ZmsD8SYEvQWSp.jpg","https://image.tmdb.org/t/p/w780/bkq8RsbCb7ugW0ZmsD8SYEvQWSp.jpg","","Pris\xe3o brasileira e direitos do preso.","","",7.6,0,B.r,D.cmX,B.r,D.fY,D.hj,B.r,B.r,B.r,B.r,B.r,"","","",0,0,0)
D.cjB=x(["Seguran\xe7a P\xfablica"],y.s)
D.da3=new C.fJ("reserva-tropa","movie","Tropa de Elite","","","2007","https://image.tmdb.org/t/p/w500/9why6lawCQ61LBH4mf6Qob7ifc5.jpg","https://image.tmdb.org/t/p/w780/9why6lawCQ61LBH4mf6Qob7ifc5.jpg","","Pol\xedcia, corrup\xe7\xe3o e Estado.","","",8,0,B.r,D.cjB,B.r,D.fY,D.hj,B.r,B.r,B.r,B.r,B.r,"","","",0,0,0)
D.da2=new C.fJ("reserva-central","movie","Central do Brasil","","","1998","https://image.tmdb.org/t/p/w500/mxPuOyRJQbfopmXxHrY8d5lrMlK.jpg","https://image.tmdb.org/t/p/w780/mxPuOyRJQbfopmXxHrY8d5lrMlK.jpg","","Brasil profundo, cartas e dignidade.","","",8.2,0,B.r,D.Q6,B.r,D.fY,D.hj,B.r,B.r,B.r,B.r,B.r,"","","",0,0,0)
D.Pa=x([D.da9,D.daf,D.dai,D.daa,D.da4,D.da5,D.dac,D.daj,D.dah,D.dae,D.da6,D.da8,D.dab,D.dag,D.da7,D.dad,D.da3,D.da2],y.Z)
D.dyt=new A.X("filmes","Filmes")
D.dwj=new A.X("series","S\xe9ries")
D.dzU=new A.X("docs","Document\xe1rios")
D.cpr=x([Aq.rG,D.dyt,D.dwj,D.dzU],A.J("q<+(c,c)>"))
D.aTX=new A.E(0.5490196078431373,0.9019607843137255,0.09803921568627451,0.25882352941176473,B.p)
D.dMk=new A.eI(D.aTX,B.O,14)
D.cRM=x([D.dMk],A.J("q<eI>"))
D.d92={flatrate:0,assinatura:1,streaming:2,incluido:3,free:4,gratis:5,ads:6,anuncios:7,rent:8,aluguel:9,buy:10,compra:11}
D.akW=new A.a1(D.d92,["assinatura","assinatura","assinatura","assinatura","gratis","gratis","anuncios","anuncios","aluguel","aluguel","compra","compra"],y.w)
D.d9_={assinatura:0,gratis:1,anuncios:2,aluguel:3,compra:4}
D.alb=new A.a1(D.d9_,[0,1,2,3,4],A.J("a1<c,p>"))
D.QZ={"12 Homens e uma Senten\xe7a":0,"Quest\xe3o de Honra":1,"Erin Brockovich":2,"Julgamento em Nuremberg":3,"Better Call Saul":4,Suits:5,"O Poderoso Chef\xe3o":6,"O Advogado do Diabo":7,"Filad\xe9lfia":8,"O Sol \xe9 para Todos":9,"How to Get Away with Murder":10,"Law & Order":11,"O Veredito":12,"A Rede Social":13,"A Grande Aposta":14,Carandiru:15,"Tropa de Elite":16,"Central do Brasil":17}
D.d0K=new A.a1(D.QZ,["Um jurado obriga os outros onze a olhar a prova de novo, sem pressa e sem preconceito. Para quem estuda Direito, \xe9 uma aula viva de d\xfavida razo\xe1vel, \xf4nus da prova e argumenta\xe7\xe3o: uma condena\xe7\xe3o n\xe3o pode nascer de impress\xe3o, precisa resistir a perguntas s\xe9rias. Repare como cada certeza inicial cai quando algu\xe9m pergunta de onde ela veio, como a testemunha \xe9 testada sem gritaria e como o grupo separa fato, infer\xeancia e antipatia pelo r\xe9u. \xc9 o filme para assistir antes de estudar Tribunal do J\xfari, prova penal e sustenta\xe7\xe3o oral, porque mostra que convencer n\xe3o \xe9 falar mais alto, \xe9 desmontar a d\xfavida ponto a ponto.","Um advogado militar precisa provar que uma ordem ilegal, vinda de cima, causou a morte de um soldado. A obra mostra interrogat\xf3rio, hierarquia, lealdade e o limite entre obedecer e cometer crime. Para o estudante, o ganho est\xe1 em ver como uma tese se constr\xf3i: primeiro o acordo f\xe1cil, depois a prova que n\xe3o fecha, depois a pergunta certa na hora certa diante da testemunha mais poderosa da sala. Ajuda em Direito Militar, Direito Penal e processo, e ensina que autoridade n\xe3o substitui prova, nem ordem de superior apaga responsabilidade.","Uma assistente sem diploma de Direito investiga contamina\xe7\xe3o de \xe1gua e junta centenas de fam\xedlias contra uma empresa poderosa. Mostra que caso grande come\xe7a com documento, visita, escuta e prova bem organizada. Para quem estuda, \xe9 a parte que a faculdade quase n\xe3o mostra: ir at\xe9 a pessoa, ouvir a hist\xf3ria inteira, cruzar prontu\xe1rio, endere\xe7o e data, e transformar sofrimento solto em prova que um juiz consegue ler. Fortalece responsabilidade civil, Direito Ambiental e a\xe7\xe3o coletiva, e ensina que confian\xe7a do cliente tamb\xe9m \xe9 t\xe9cnica de trabalho.","Ju\xedzes que serviram a um regime criminoso s\xe3o julgados depois da guerra. A pergunta central continua atual: obedecer \xe0 lei injusta protege quem participou da injusti\xe7a? Para o estudante de Direito, \xe9 o filme que obriga a pensar al\xe9m do artigo decorado, porque coloca frente a frente legalidade, consci\xeancia, Direitos Humanos e responsabilidade do Estado. Repare nos argumentos da defesa, que s\xe3o tecnicamente bons, e em como a acusa\xe7\xe3o responde sem apelar s\xf3 para emo\xe7\xe3o. Ajuda em Direito Internacional, justi\xe7a de transi\xe7\xe3o e argumenta\xe7\xe3o moral com base jur\xeddica.","A queda lenta de Jimmy McGill mostra como pequenas concess\xf5es viram fraude, capta\xe7\xe3o indevida e crime. \xc9 estudo de \xe9tica profissional sem discurso pronto, epis\xf3dio ap\xf3s epis\xf3dio. Para o estudante, vale porque ningu\xe9m acorda um dia decidindo virar criminoso: a s\xe9rie mostra a desculpa de cada passo, o cliente que n\xe3o devia aceitar, o atalho que parece inofensivo e o pre\xe7o que chega depois. Ajuda no Estatuto da OAB, em conflito de interesse e em processo penal, e treina o olhar para reconhecer o momento exato em que a linha foi cruzada.","Negocia\xe7\xe3o, estrat\xe9gia e bastidores de um grande escrit\xf3rio, com o risco permanente de um segredo destruir carreiras. Ajuda a ver Direito Empresarial como jogo de prova, prazo, reputa\xe7\xe3o e acordo. Para o estudante, o valor est\xe1 menos no glamour e mais no m\xe9todo: preparar a reuni\xe3o, conhecer o documento do outro lado, saber o que n\xe3o revelar e perceber quando o acordo vale mais que a vit\xf3ria no tribunal. Tamb\xe9m serve de alerta, porque o segredo da dupla \xe9 exerc\xedcio ilegal da profiss\xe3o, e a s\xe9rie mostra o custo de sustentar uma mentira profissional.","Uma fam\xedlia criminosa funciona como Estado paralelo, com regra, puni\xe7\xe3o e lealdade pr\xf3prias. Para o estudante, ajuda a entender crime organizado, poder informal e por que institui\xe7\xe3o fraca abre espa\xe7o para m\xe1fia. Repare que a fam\xedlia vende prote\xe7\xe3o, resolve disputa e cobra obedi\xeancia, exatamente o que o Estado deveria fazer e n\xe3o faz. Isso rende estudo s\xe9rio de Direito Penal, corrup\xe7\xe3o e sociologia jur\xeddica, e treina a leitura de estrutura criminosa: quem manda, quem executa, quem lava o dinheiro e quem protege de fora.","Um advogado talentoso troca \xe9tica por vit\xf3ria, dinheiro e vaidade. A obra \xe9 um alerta direto para quem vai advogar: ganhar a qualquer custo pode custar cliente, fam\xedlia e a pr\xf3pria consci\xeancia. Para o estudante, repare na sequ\xeancia das concess\xf5es: primeiro defender quem ele sabe que \xe9 culpado usando truque, depois aceitar o cliente que n\xe3o devia, depois chamar vaidade de ambi\xe7\xe3o saud\xe1vel. Ajuda no Estatuto da OAB, na defesa criminal e na responsabilidade do advogado, e deixa a pergunta que todo profissional deveria fazer antes de aceitar um caso.","Um advogado demitido por preconceito processa o escrit\xf3rio e precisa provar discrimina\xe7\xe3o diante de um j\xfari tamb\xe9m cheio de preconceitos. \xc9 aula de igualdade, prova e coragem profissional. Para o estudante, o ponto forte \xe9 ver como se prova o que ningu\xe9m admite: documento, compara\xe7\xe3o com colegas, contradi\xe7\xe3o de testemunha e a coragem de sustentar a tese diante de quem j\xe1 decidiu contra. Fortalece Direito Constitucional, Direito do Trabalho e acesso \xe0 Justi\xe7a, e treina empatia sem perder a t\xe9cnica.","Atticus Finch defende um homem negro acusado injustamente em uma cidade racista. Mostra devido processo, presun\xe7\xe3o de inoc\xeancia e o dever de defender mesmo quando a multid\xe3o j\xe1 condenou. Para o estudante, \xe9 a defesa t\xe9cnica feita com calma: pergunta curta, prova confrontada, testemunha desmontada sem humilhar, e a coragem de perder sabendo que fez o trabalho certo. Ajuda em presun\xe7\xe3o de inoc\xeancia, Tribunal do J\xfari e Direitos Humanos, e ensina que o advogado n\xe3o defende s\xf3 o cliente, defende o processo inteiro.","Uma professora de Direito Penal usa casos reais e segredos perigosos para ensinar defesa criminal. Mostra prova, estrat\xe9gia e o pre\xe7o de cruzar a linha entre defender e encobrir. Para o estudante, vale pelo racioc\xednio de caso: \xe1libi, contradi\xe7\xe3o, prova que falta e a pergunta que muda o rumo do julgamento. Mas assista com olhar cr\xedtico, porque a s\xe9rie romantiza atalho ilegal, e justamente a\xed est\xe1 o estudo: separar a t\xe9cnica de defesa, que \xe9 leg\xedtima, do encobrimento, que \xe9 crime. Ajuda em Direito Penal, processo penal e \xe9tica profissional.","Cada epis\xf3dio separa investiga\xe7\xe3o policial e acusa\xe7\xe3o no tribunal. \xc9 uma forma r\xe1pida de ver inqu\xe9rito, den\xfancia, prova, acordo e julgamento funcionando em sequ\xeancia. Para o estudante, o formato \xe9 o professor: metade do epis\xf3dio mostra como a prova nasce e pode nascer errada, a outra metade mostra o que sobra dela diante do juiz. Ajuda a separar os pap\xe9is de pol\xedcia, Minist\xe9rio P\xfablico, defesa e juiz, e treina leitura de caso sem se apaixonar pela primeira vers\xe3o dos fatos. \xd3timo para revisar processo penal em epis\xf3dios curtos.","Um advogado em decad\xeancia enfrenta um caso de erro m\xe9dico contra institui\xe7\xe3o poderosa. Mostra responsabilidade civil, prova pericial e reconstru\xe7\xe3o profissional sem romantizar a advocacia. Para o estudante, repare no trabalho invis\xedvel: achar a testemunha certa, preparar o perito, aguentar a press\xe3o pelo acordo e decidir quando o julgamento vale o risco para o cliente. Ajuda em responsabilidade civil, indeniza\xe7\xe3o e prova pericial, e ensina que reputa\xe7\xe3o profissional se reconstr\xf3i com preparo, n\xe3o com discurso.","A cria\xe7\xe3o do Facebook vira disputa por sociedade, ideia, contrato e dinheiro. Para estudante, \xe9 mapa pr\xe1tico de Direito Empresarial, propriedade intelectual e prova de autoria. Repare como tudo que n\xe3o foi escrito vira briga depois: quem era s\xf3cio, de quem era a ideia, o que foi prometido numa conversa. Ajuda em contratos, sociedade e propriedade intelectual, e deixa a li\xe7\xe3o mais \xfatil da advocacia preventiva: acordo bom \xe9 acordo escrito antes do dinheiro aparecer.","Poucas pessoas enxergam a fraude do mercado imobili\xe1rio antes da crise de 2008. Mostra regula\xe7\xe3o fraca, incentivo perverso e como documento financeiro esconde risco. Para o estudante de Direito, o ganho \xe9 entender que fraude grande raramente \xe9 um vil\xe3o s\xf3: \xe9 regra mal feita, fiscal que n\xe3o fiscaliza, banco que lucra com o risco dos outros e contrato que ningu\xe9m l\xea. Ajuda em Direito Financeiro, regula\xe7\xe3o e responsabilidade, e treina leitura cr\xedtica de documento t\xe9cnico, habilidade que serve em qualquer \xe1rea.","A vida dentro do pres\xeddio e o massacre de 1992 mostram o sistema prisional brasileiro sem maquiagem. Ajuda a estudar direitos do preso, viol\xeancia estatal e fal\xeancia da pena. Para o estudante, \xe9 o encontro entre a lei de execu\xe7\xe3o penal e a realidade: o que a norma promete em sa\xfade, dignidade e ressocializa\xe7\xe3o, e o que a superlota\xe7\xe3o entrega. Fortalece execu\xe7\xe3o penal, Direitos Humanos e responsabilidade do Estado, e treina o olhar humano sem perder o rigor jur\xeddico ao analisar um massacre cometido por agentes p\xfablicos.","Pol\xedcia, corrup\xe7\xe3o, tr\xe1fico e press\xe3o pol\xedtica se misturam no Rio de Janeiro. A obra ajuda a discutir seguran\xe7a p\xfablica, abuso de autoridade e limite da for\xe7a do Estado. Para o estudante, o estudo est\xe1 em separar efic\xe1cia de legalidade: uma opera\xe7\xe3o pode funcionar e ainda assim violar direito, e \xe9 o Direito que diz onde a for\xe7a p\xfablica para. Ajuda em Direito Penal, abuso de autoridade e corrup\xe7\xe3o, e rende debate s\xe9rio sobre o que o Estado pode fazer em nome da ordem.","Uma ex-professora que escreve cartas para analfabetos atravessa o Brasil com um menino em busca do pai. Mostra dignidade, acesso a direitos e o Brasil que n\xe3o aparece no processo. Para o estudante, \xe9 o lembrete de que por tr\xe1s de cada peti\xe7\xe3o existe uma pessoa que muitas vezes nem consegue ler o que assinou. Ajuda em dignidade da pessoa humana, Direito de Fam\xedlia, crian\xe7a e adolescente e acesso \xe0 Justi\xe7a, e treina a escuta que nenhum c\xf3digo ensina."],y.w)
D.d0L=new A.a1(D.QZ,["Depois de um julgamento por homic\xeddio, doze jurados se re\xfanem para decidir se um jovem \xe9 culpado de matar o pai. Ao discutirem as provas, preconceitos, pressa e certezas fracas de cada um v\xeam \xe0 tona, e um \xfanico jurado obriga o grupo a olhar o caso de novo.","Um jovem advogado da Marinha, conhecido por fechar acordos, \xe9 designado para defender dois fuzileiros acusados de matar um colega. Ao lado de uma colega mais determinada, ele investiga a alega\xe7\xe3o de que os dois cumpriram uma ordem disciplinar n\xe3o oficial, colocando a conduta dos oficiais superiores sob suspeita.","Uma m\xe3e de tr\xeas filhos, em dificuldade financeira, consegue emprego em um escrit\xf3rio de advocacia e percebe registros m\xe9dicos ligados a moradores de uma cidade vizinha. Ao investigar, ela descobre uma poss\xedvel tentativa de uma grande empresa de esconder a contamina\xe7\xe3o que adoece a comunidade.","Em 1947, quatro ju\xedzes alem\xe3es que serviram ao regime nazista s\xe3o julgados por um tribunal militar por crimes contra a humanidade. O juiz presidente ouve testemunhas e provas enquanto acusa\xe7\xe3o e defesa debatem at\xe9 onde vai a responsabilidade de quem aplicou leis injustas.","Seis anos antes de conhecer Walter White, um advogado pequeno e endividado tenta sobreviver e encontrar seu lugar no mundo. Trabalhando ao lado de um homem que resolve problemas por fora da lei, ele come\xe7a a jornada que o transforma em advogado de criminosos.","Um jovem brilhante que abandonou a faculdade entra por acaso numa entrevista em um grande escrit\xf3rio de Nova York, fugindo de um neg\xf3cio de drogas que deu errado. Um advogado experiente, cansado dos formados convencionais, aposta nele, e os dois formam uma dupla improv\xe1vel no mundo jur\xeddico.","Uma poderosa fam\xedlia criminosa \xedtalo-americana atravessa lealdade, influ\xeancia e conflito na Nova York do p\xf3s-guerra. Depois que o patriarca sobrevive a um atentado, o filho mais novo assume a prote\xe7\xe3o da fam\xedlia e \xe9 puxado para o mundo que sempre tentou evitar.","Um advogado de defesa ambicioso da Fl\xf3rida aceita um cargo prestigiado em um escrit\xf3rio de Nova York, onde o sucesso vem com apostas cada vez maiores. Conforme a carreira decola, ele come\xe7a a suspeitar que o chefe tem um plano muito mais sombrio.","Um advogado demitido de um grande escrit\xf3rio por preconceito processa os antigos chefes e precisa provar a discrimina\xe7\xe3o diante de um j\xfari tamb\xe9m cheio de preconceitos. Ao lado dele, um advogado inicialmente relutante aprende a enxergar o caso e a pessoa por tr\xe1s do processo.","Numa pequena cidade do Alabama, duas crian\xe7as exploram a vizinhan\xe7a e se perguntam sobre um vizinho recluso. O pai delas, advogado vi\xfavo, assume a defesa de um homem negro acusado de um crime, expondo as crian\xe7as ao racismo e ao preconceito da cidade.","Um grupo ambicioso de estudantes de Direito e a brilhante e misteriosa professora de defesa criminal se envolvem numa trama de assassinato que amea\xe7a abalar a universidade e mudar a vida de todos.","Detetives investigam crimes graves, juntam provas e interrogam suspeitos at\xe9 a pris\xe3o. Depois, a promotoria prepara o caso para o tribunal, e as duas equipes enfrentam perguntas dif\xedceis sobre prova, responsabilidade e justi\xe7a em Nova York.","Um advogado em decad\xeancia recebe um caso de erro m\xe9dico que parecia destinado a um acordo fora do tribunal. Ao preparar o processo, ele decide levar a quest\xe3o ao j\xfari, buscando responsabilizar os culpados e reconstruir a pr\xf3pria reputa\xe7\xe3o.","Um estudante e programador de Harvard desenvolve uma ideia que cresce e vira uma rede social global. Com o sucesso v\xeam riqueza e influ\xeancia, mas tamb\xe9m complica\xe7\xf5es pessoais e jur\xeddicas, incluindo processos movidos por pessoas do passado dele.","Enquanto o mercado imobili\xe1rio dos Estados Unidos caminha para o colapso de 2008, alguns poucos de fora do sistema enxergam os sinais de alerta e apostam contra ele. As apostas atraem outros investidores e revelam por dentro o sistema financeiro \xe0 beira da crise.","Um m\xe9dico entra num pres\xeddio brasileiro superlotado para conduzir um programa de preven\xe7\xe3o \xe0 AIDS e come\xe7a a ouvir as hist\xf3rias dos presos. O dia a dia deles revela uma comunidade complexa, marcada por pobreza, crime, rela\xe7\xf5es, humor, doen\xe7a e tens\xe3o crescente atr\xe1s dos muros.","Com o Rio se preparando para a visita do papa em 1997, um capit\xe3o de uma unidade policial de elite recebe a miss\xe3o de reduzir o perigo dos traficantes numa favela pr\xf3xima. No meio da opera\xe7\xe3o, ele procura um sucessor, enquanto os recrutas enfrentam a press\xe3o de policiar uma cidade violenta e complexa.","Uma ex-professora que escreve cartas para quem n\xe3o sabe ler parte com um menino cuja m\xe3e morreu em busca do pai que ele nunca conheceu. A viagem pelo Brasil aproxima os dois companheiros improv\xe1veis."],y.w)
D.cc2=x(["Treina argumenta\xe7\xe3o e escuta antes de concluir","Mostra d\xfavida razo\xe1vel funcionando na pr\xe1tica","Ajuda a separar fato, infer\xeancia e preconceito","\xd3timo para revisar Tribunal do J\xfari e prova penal"],y.s)
D.ceQ=x(["Tribunal do J\xfari","D\xfavida razo\xe1vel","\xd4nus da prova","Argumenta\xe7\xe3o jur\xeddica"],y.s)
D.dBV=new A.aH("Um jurado obriga os outros onze a olhar a prova de novo, sem pressa e sem preconceito. Para quem estuda Direito, \xe9 uma aula viva de d\xfavida razo\xe1vel, \xf4nus da prova e argumenta\xe7\xe3o: uma condena\xe7\xe3o n\xe3o pode nascer de impress\xe3o, precisa resistir a perguntas s\xe9rias.",D.cc2,D.ceQ)
D.ca5=x(["Mostra como construir prova contra autoridade","Treina leitura de depoimento e contradi\xe7\xe3o","Ajuda em Direito Militar e Direito Penal","Ensina a sustentar tese sob press\xe3o"],y.s)
D.cBw=x(["Direito Militar","Obedi\xeancia hier\xe1rquica","Prova testemunhal","Interrogat\xf3rio"],y.s)
D.dD9=new A.aH("Um advogado militar precisa provar que uma ordem ilegal, vinda de cima, causou a morte de um soldado. A obra mostra interrogat\xf3rio, hierarquia, lealdade e o limite entre obedecer e cometer crime.",D.ca5,D.cBw)
D.cim=x(["Mostra investiga\xe7\xe3o e coleta de prova","Ajuda em responsabilidade civil e ambiental","Ensina valor de ouvir cliente e comunidade","Mostra a\xe7\xe3o coletiva na pr\xe1tica"],y.s)
D.c70=x(["Direito Ambiental","Responsabilidade civil","A\xe7\xe3o coletiva","Prova documental"],y.s)
D.dBl=new A.aH("Uma assistente sem diploma de Direito investiga contamina\xe7\xe3o de \xe1gua e junta centenas de fam\xedlias contra uma empresa poderosa. Mostra que caso grande come\xe7a com documento, visita, escuta e prova bem organizada.",D.cim,D.c70)
D.cHx=x(["Fortalece Direitos Humanos e Direito Internacional","Mostra responsabilidade de agentes do Estado","Ajuda a pensar lei injusta e consci\xeancia","Treina argumenta\xe7\xe3o moral com base jur\xeddica"],y.s)
D.cpj=x(["Direitos Humanos","Direito Internacional","Responsabilidade do Estado","Justi\xe7a de transi\xe7\xe3o"],y.s)
D.dCL=new A.aH("Ju\xedzes que serviram a um regime criminoso s\xe3o julgados depois da guerra. A pergunta central continua atual: obedecer \xe0 lei injusta protege quem participou da injusti\xe7a?",D.cHx,D.cpj)
D.cqh=x(["Mostra \xe9tica da advocacia em situa\xe7\xf5es reais","Ajuda a reconhecer conflito de interesse","Treina leitura de motiva\xe7\xe3o e consequ\xeancia","\xd3timo para Estatuto da OAB e processo penal"],y.s)
D.c97=x(["\xc9tica profissional","Estatuto da OAB","Capta\xe7\xe3o de clientela","Crime organizado"],y.s)
D.dBj=new A.aH("A queda lenta de Jimmy McGill mostra como pequenas concess\xf5es viram fraude, capta\xe7\xe3o indevida e crime. \xc9 estudo de \xe9tica profissional sem discurso pronto, epis\xf3dio ap\xf3s epis\xf3dio.",D.cqh,D.c97)
D.caD=x(["Treina negocia\xe7\xe3o e leitura de risco","Mostra contratos e disputas empresariais","Ajuda em \xe9tica e exerc\xedcio ilegal da profiss\xe3o","Ensina import\xe2ncia de prepara\xe7\xe3o e documento"],y.s)
D.cHw=x(["Direito Empresarial","Negocia\xe7\xe3o","Contratos","\xc9tica profissional"],y.s)
D.dC_=new A.aH("Negocia\xe7\xe3o, estrat\xe9gia e bastidores de um grande escrit\xf3rio, com o risco permanente de um segredo destruir carreiras. Ajuda a ver Direito Empresarial como jogo de prova, prazo, reputa\xe7\xe3o e acordo.",D.caD,D.cHw)
D.cj4=x(["Ajuda em crime organizado e Direito Penal","Mostra poder, corrup\xe7\xe3o e Estado paralelo","Treina an\xe1lise de estrutura criminosa","\xd3timo para sociologia jur\xeddica"],y.s)
D.cfM=x(["Crime organizado","Corrup\xe7\xe3o","Estado e poder","Sociologia jur\xeddica"],y.s)
D.dDo=new A.aH("Uma fam\xedlia criminosa funciona como Estado paralelo, com regra, puni\xe7\xe3o e lealdade pr\xf3prias. Para o estudante, ajuda a entender crime organizado, poder informal e por que institui\xe7\xe3o fraca abre espa\xe7o para m\xe1fia.",D.cj4,D.cfM)
D.ctl=x(["Mostra limite \xe9tico da defesa","Ajuda em Estatuto da OAB e processo penal","Treina perceber manipula\xe7\xe3o e vaidade","Ensina que t\xe9cnica sem \xe9tica vira risco"],y.s)
D.cyf=x(["\xc9tica profissional","Defesa criminal","Estatuto da OAB","Responsabilidade do advogado"],y.s)
D.dDQ=new A.aH("Um advogado talentoso troca \xe9tica por vit\xf3ria, dinheiro e vaidade. A obra \xe9 um alerta direto para quem vai advogar: ganhar a qualquer custo pode custar cliente, fam\xedlia e a pr\xf3pria consci\xeancia.",D.ctl,D.cyf)
D.cRo=x(["Fortalece Direito Constitucional e igualdade","Mostra prova de discrimina\xe7\xe3o no trabalho","Ajuda em Direito do Trabalho","Treina empatia e argumenta\xe7\xe3o em j\xfari"],y.s)
D.cA3=x(["Igualdade","Discrimina\xe7\xe3o","Direito do Trabalho","Acesso \xe0 Justi\xe7a"],y.s)
D.dCE=new A.aH("Um advogado demitido por preconceito processa o escrit\xf3rio e precisa provar discrimina\xe7\xe3o diante de um j\xfari tamb\xe9m cheio de preconceitos. \xc9 aula de igualdade, prova e coragem profissional.",D.cRo,D.cA3)
D.cJi=x(["Ajuda em presun\xe7\xe3o de inoc\xeancia","Mostra racismo e erro judici\xe1rio","Treina defesa t\xe9cnica e humanidade","\xd3timo para Tribunal do J\xfari"],y.s)
D.c7b=x(["Presun\xe7\xe3o de inoc\xeancia","Devido processo legal","Tribunal do J\xfari","Direitos Humanos"],y.s)
D.dDf=new A.aH("Atticus Finch defende um homem negro acusado injustamente em uma cidade racista. Mostra devido processo, presun\xe7\xe3o de inoc\xeancia e o dever de defender mesmo quando a multid\xe3o j\xe1 condenou.",D.cJi,D.c7b)
D.c8K=x(["Treina racioc\xednio de defesa criminal","Mostra prova, \xe1libi e contradi\xe7\xe3o","Ajuda em processo penal","Alerta sobre \xe9tica e encobrimento"],y.s)
D.c9Y=x(["Direito Penal","Processo Penal","Prova criminal","\xc9tica profissional"],y.s)
D.dBk=new A.aH("Uma professora de Direito Penal usa casos reais e segredos perigosos para ensinar defesa criminal. Mostra prova, estrat\xe9gia e o pre\xe7o de cruzar a linha entre defender e encobrir.",D.c8K,D.c9Y)
D.cm7=x(["Mostra fluxo do processo penal","Ajuda a separar pol\xedcia, acusa\xe7\xe3o e juiz","Treina leitura de caso e prova","\xd3timo para revisar processo penal"],y.s)
D.cLh=x(["Processo Penal","Inqu\xe9rito policial","Minist\xe9rio P\xfablico","Julgamento"],y.s)
D.dCT=new A.aH("Cada epis\xf3dio separa investiga\xe7\xe3o policial e acusa\xe7\xe3o no tribunal. \xc9 uma forma r\xe1pida de ver inqu\xe9rito, den\xfancia, prova, acordo e julgamento funcionando em sequ\xeancia.",D.cm7,D.cLh)
D.c9s=x(["Ajuda em responsabilidade civil","Mostra prova pericial e erro m\xe9dico","Treina persist\xeancia e prepara\xe7\xe3o","Ensina peso de acordo contra julgamento"],y.s)
D.caV=x(["Responsabilidade civil","Erro m\xe9dico","Prova pericial","Indeniza\xe7\xe3o"],y.s)
D.dCy=new A.aH("Um advogado em decad\xeancia enfrenta um caso de erro m\xe9dico contra institui\xe7\xe3o poderosa. Mostra responsabilidade civil, prova pericial e reconstru\xe7\xe3o profissional sem romantizar a advocacia.",D.c9s,D.caV)
D.c0K=x(["Ajuda em sociedade e contratos","Mostra propriedade intelectual na pr\xe1tica","Treina leitura de conflito entre s\xf3cios","Ensina valor de acordo escrito"],y.s)
D.cdw=x(["Direito Empresarial","Propriedade intelectual","Contratos","Sociedade"],y.s)
D.dCb=new A.aH("A cria\xe7\xe3o do Facebook vira disputa por sociedade, ideia, contrato e dinheiro. Para estudante, \xe9 mapa pr\xe1tico de Direito Empresarial, propriedade intelectual e prova de autoria.",D.c0K,D.cdw)
D.cRs=x(["Ajuda em Direito Financeiro e regula\xe7\xe3o","Mostra fraude e conflito de interesse","Treina leitura cr\xedtica de mercado","Ensina impacto social de crise econ\xf4mica"],y.s)
D.c3x=x(["Direito Financeiro","Regula\xe7\xe3o","Fraude","Crise de 2008"],y.s)
D.dC5=new A.aH("Poucas pessoas enxergam a fraude do mercado imobili\xe1rio antes da crise de 2008. Mostra regula\xe7\xe3o fraca, incentivo perverso e como documento financeiro esconde risco.",D.cRs,D.c3x)
D.cHB=x(["Fortalece execu\xe7\xe3o penal e Direitos Humanos","Mostra realidade prisional brasileira","Ajuda em responsabilidade do Estado","Treina olhar humano sem perder rigor"],y.s)
D.c8G=x(["Execu\xe7\xe3o penal","Sistema prisional","Direitos Humanos","Responsabilidade do Estado"],y.s)
D.dB8=new A.aH("A vida dentro do pres\xeddio e o massacre de 1992 mostram o sistema prisional brasileiro sem maquiagem. Ajuda a estudar direitos do preso, viol\xeancia estatal e fal\xeancia da pena.",D.cHB,D.c8G)
D.cjr=x(["Ajuda em Direito Penal e seguran\xe7a p\xfablica","Mostra corrup\xe7\xe3o e abuso de autoridade","Treina debate sobre for\xe7a policial","Ensina separar efic\xe1cia de legalidade"],y.s)
D.cmP=x(["Seguran\xe7a p\xfablica","Abuso de autoridade","Corrup\xe7\xe3o","Direito Penal"],y.s)
D.dCm=new A.aH("Pol\xedcia, corrup\xe7\xe3o, tr\xe1fico e press\xe3o pol\xedtica se misturam no Rio de Janeiro. A obra ajuda a discutir seguran\xe7a p\xfablica, abuso de autoridade e limite da for\xe7a do Estado.",D.cjr,D.cmP)
D.cit=x(["Fortalece Direitos Humanos e dignidade","Mostra acesso \xe0 Justi\xe7a fora do tribunal","Ajuda em Direito de Fam\xedlia e crian\xe7a","Treina empatia com realidade brasileira"],y.s)
D.ce0=x(["Dignidade da pessoa humana","Direito de Fam\xedlia","Crian\xe7a e adolescente","Acesso \xe0 Justi\xe7a"],y.s)
D.dBL=new A.aH("Uma ex-professora que escreve cartas para analfabetos atravessa o Brasil com um menino em busca do pai. Mostra dignidade, acesso a direitos e o Brasil que n\xe3o aparece no processo.",D.cit,D.ce0)
D.d0M=new A.a1(D.QZ,[D.dBV,D.dD9,D.dBl,D.dCL,D.dBj,D.dC_,D.dDo,D.dDQ,D.dCE,D.dDf,D.dBk,D.dCT,D.dCy,D.dCb,D.dC5,D.dB8,D.dCm,D.dBL],A.J("a1<c,+(c,L<c>,L<c>)>"))
D.d1r=new C.oz(D.zS,0,1,1,0)
D.d1s=new C.oz(D.w6,0,1,1,0)
D.dal=new A.v(0,1350)
D.aMd=new A.pd(!1,!1,B.o,!1,90,!0,!0,null)
D.dGw=new A.dW(D.aMd,null)
D.dst=new A.dV(0,0,0,0,null,null,D.dGw,null)
D.bqG=new A.a4(B.de,20,B.o,null,null,null)
D.dsH=new A.dV(null,8,8,null,null,null,D.bqG,null)
D.c56=x([B.qh,B.k1,B.ok],y.W)
D.bYS=new A.aZ(B.ab,B.aG,B.R,D.c56,B.yQ,null)
D.aJD=new A.u(null,null,null,null,null,D.bYS,B.k)
D.b0J=new A.co(D.aJD,B.aI,null,null)
D.dsP=new A.dV(0,0,0,0,null,null,D.b0J,null)
D.dtl=new A.ap(42,42)
D.dtm=new A.ap(56,56)
D.GW=new A.ae(0,0,1080,1350)
D.dG1=new A.ae(72,1085,1008,1197)
D.arN=new A.ae(72,1222,156,1306)
D.arO=new A.ae(72,150,502,795)
D.bvy=new A.a4(Ah.qP,20,B.f,null,null,null)
D.enF=new A.F("Ver tudo",null,Ao.ed,null,null,null,null,null,null,null,null)
D.cb8=x([D.bvy,B.P,D.enF],y.p)
D.dIC=new A.aV(B.F,B.d,B.H,B.j,null,B.i,null,0,D.cb8,null)
D.by3=new A.a4(A_.m8,20,B.f,null,null,null)
D.emC=new A.F("Compartilhar esta obra",null,U.jq,null,null,null,null,null,null,null,null)
D.caH=x([D.by3,B.ah,D.emC],y.p)
D.dIL=new A.aV(B.F,B.ap,B.e,B.j,null,B.i,null,0,D.caH,null)
D.d71={actor:0,actress:1,cast:2,elenco:3}
D.dLa=new A.c6(D.d71,4,A.J("c6<c>"))
D.eoj=new A.F("N\xe3o foi poss\xedvel gerar a imagem para compartilhar agora.",null,null,null,null,null,null,null,null,null,null)
D.dQr=new A.ef(D.eoj,null,null,null,null,null,null,null,null,null,null,null,null,B.ac,!1,null,null,null,B.t,null)
D.pu=new A.o(!0,B.es,null,null,null,null,12,B.E,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dWH=new A.o(!0,B.c7,null,null,null,null,11.5,null,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dXs=new A.o(!0,B.c7,null,null,null,null,null,null,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Tn=new A.o(!0,B.es,null,null,null,null,null,null,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dYy=new A.o(!0,B.f,null,null,null,null,13,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e0K=new A.o(!0,B.es,null,null,null,null,null,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1l=new A.o(!0,B.f,null,"PlayfairDisplay",null,null,15,B.E,B.bw,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1A=new A.o(!0,B.es,null,null,null,null,15.5,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2O=new A.o(!0,B.f,null,"PlayfairDisplay",null,null,24,B.E,B.bw,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e4T=new A.o(!0,B.es,null,null,null,null,null,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5G=new A.o(!0,B.c7,null,null,null,null,12,null,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5K=new A.o(!0,B.f,null,"PlayfairDisplay",null,null,28,B.E,B.bw,null,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e6M=new A.o(!0,B.es,null,null,null,null,16,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e9L=new A.F("Pr\xe9via do compartilhamento",null,G.dF,null,null,null,null,null,null,null,null)
D.dYd=new A.o(!0,B.c7,null,null,null,null,null,null,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ecD=new A.F("Cuidado de estudante: filme e s\xe9rie dramatizam o Direito. Use a obra para entender o problema, a prova e o conflito, e confira a regra de verdade na lei e no material do aplicativo.",null,D.dYd,null,null,null,null,null,null,null,null)
D.dZT=new A.o(!0,B.c7,null,null,null,null,12,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.edm=new A.F("A disponibilidade pode mudar conforme o cat\xe1logo de cada servi\xe7o.",null,D.dZT,null,null,null,null,null,null,null,null)
D.egN=new A.F("\xc9 esta imagem que vai para a pessoa.",null,A5.TX,null,null,null,null,null,null,null,null)
D.eij=new A.F("Filmes, em segundos",null,N.TR,B.I,null,null,B.w,null,2,null,null)
D.e5C=new A.o(!0,B.eg,null,"PlayfairDisplay",null,null,12.5,null,B.bw,null,null,null,null,null,null,null,null,null,null,null,null,null,X.OP,null,null,null)
D.emU=new A.F("Hist\xf3rias que ensinam Direito.",null,D.e5C,null,null,null,B.w,null,1,null,null)
D.dXe=new A.o(!0,B.c7,null,null,null,null,null,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eo7=new A.F("Depois de assistir, abra cada tema no aplicativo e ligue a cena que voc\xea viu com a regra que voc\xea estudou. \xc9 assim que o filme vira revis\xe3o.",null,D.dXe,null,null,null,null,null,null,null,null)
D.f66=new A.z("filmes-porque-compartilhar",y.O)
D.f7o=new A.z("filmes-porque-ver-tudo",y.O)
D.f7R=new A.z("filmes-painel-imagem-real",y.O)
D.f8e=new A.z("filmes-trailer",y.O)
D.f9g=new A.z("filmes-painel-padrao-inicio",y.O)
D.f9h=new A.z("previa-compartilhar-confirmar",y.O)
D.faS=new A.z("filmes-busca",y.O)
D.fbE=new A.z("filmes-porque-folha",y.O)
D.fcy=new A.z("previa-compartilhar-filme",y.O)
D.fdv=new A.z("filmes-porque-fechar",y.O)
D.fdJ=new A.z("filmes-busca-padrao-inicio",y.O)
D.ffm=new A.z("filmes-compartilhar",y.O)})()};
(a=>{a["txmh5EqqYGYK8tbRtDUK2SmqYSc="]=a.current})($__dart_deferred_initializers__);