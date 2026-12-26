((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,D,F,M,A_,A0,A1,A2,A3,A4,A5,A6,A7,R,N,A8,A9,Aa,Ab,Ac,Ad,Ae,Af,Ag,K,O,Ah,S,Ai,Aj,C={
kc(d){var w=d==null?null:F.b.q(J.a0(d))
return w==null?"":w},
epq(d){var w
if(typeof d=="number")w=F.k.aa(d)
else{w=D.bb(D.n(d==null?"":d),null)
if(w==null)w=0}return w},
e9U(d){var w,v,u="Medida Provis\xf3ria",t=J.S(d),s=C.kc(t.h(d,"categoria")).toLowerCase(),r=C.kc(t.h(d,"tipo")).toLowerCase(),q=t.h(d,"nome"),p=C.kc(q==null?t.h(d,"titulo"):q)
q=t.h(d,"ementa")
w=C.kc(q==null?t.h(d,"descricao"):q)
q=t.h(d,"slug")
v=C.kc(q==null?t.h(d,"id"):q).toLowerCase()
if(s==="constituicao"||F.b.S(v,"constituicao-"))return""
if(v==="cf"||v==="cf88")return"C\xf3digos"
if(s==="codigo"||F.b.k(r,"codigo"))return"C\xf3digos"
if(s==="oab"||F.b.k(r,"oab")||F.b.k(v,"oab"))return"OAB"
if(s==="estatuto"||F.b.k(r,"estatuto")||F.b.S(p,"Estatuto"))return"Estatutos"
if(A.dTZ.k(0,v))return"Leis Penais"
t=!0
if(!F.b.S(v,"lc-"))if(v!=="complementar")if(v!=="lei-lrf")if(v!=="lrt")if(v!=="lei-ficha-limpa"){t=D.U("Lei Complementar",!1,!1,!1,!1)
t=t.b.test(p)}if(t)return"Complementares"
if(A.dSQ.k(0,v)||F.b.S(w,"Decreto-Lei"))return"Decretos-Leis"
if(F.b.S(v,"decreto-")||F.b.S(p,"Decreto"))return"Decretos"
if(F.b.k(p,u)||F.b.S(w,u))return"Medidas Provis\xf3rias"
if(A.dT8.k(0,v))return"Leis Especiais"
return"Ordin\xe1rias"},
eW4(d){var w
switch(d){case"C\xf3digos":w=F.aU
break
case"Estatutos":w=F.bW
break
case"Leis Penais":w=F.ck
break
case"OAB":w=F.co
break
case"Complementares":w=F.d8
break
case"Decretos":w=F.OO
break
case"Decretos-Leis":w=F.k8
break
default:w=F.fy
break}return w},
f46(d){var w,v,u,t,s,r,q,p,o,n="descricao",m=J.S(d),l=m.h(d,"slug")
if(l==null)l=m.h(d,"tabela_nome")
w=C.kc(l==null?m.h(d,"id"):l).toLowerCase()
l=m.h(d,"nome")
v=C.kc(l==null?m.h(d,"titulo"):l)
if(w.length===0||v.length===0)return null
if(F.b.S(w,"constituicao-")||C.kc(m.h(d,"categoria")).toLowerCase()==="constituicao")return null
u=A.Ro.h(0,w)
if(u==null)u=w
l=m.h(d,"total_artigos")
if(l==null)l=m.h(d,"artigos_total")
t=C.epq(l==null?m.h(d,"total"):l)
for(s=0;s<10;++s){r=A.mE[s]
if(r.a===u){m=C.e9U(d)
l=A.am8.h(0,w)
if(l==null)l=r.y
return new C.k3(w,r.b,r.c,r.d,r.e,r.f,r.r,m,t,l)}}q=C.e9U(d)
l=C.kc(m.h(d,"sigla")).length===0?w.toUpperCase():C.kc(m.h(d,"sigla"))
m=C.kc(m.h(d,n)).length===0?C.kc(m.h(d,"ementa")):C.kc(m.h(d,n))
p=C.eW4(q)
o=A.am8.h(0,w)
return new C.k3(w,v,l,m,1,F.cN,p,q,t,o==null?0:o)},
b5h(d){return x.f.b(d)?D.bX(d,x.N,x.z):F.bN},
b5e(d){var w,v
if(x.j.b(d)){w=D.a([],x.s)
for(v=J.ag(d);v.t();)w.push(D.n(v.gC(v)))}else w=F.u
return w},
f9p(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i="paragrafo",h=C.b5h(J.w(d,"audio_transcricao")),g=D.a([],x.I),f=h.h(0,"frases")
if(x.j.b(f))for(w=J.fx(f,x.f),v=J.ag(w.a),w=w.$ti,u=new D.he(v,w.i("he<1>")),w=w.c,t=x.N,s=x.z;u.t();){r=D.bX(w.a(v.gC(v)),t,s)
q=r.h(0,i)
if(typeof q=="number")q=F.k.aa(q)
else{q=D.bb(D.n(q==null?"":q),j)
if(q==null)q=0}p=D.c9(r.h(0,"inicio"))
if(p==null)p=j
if(p==null)p=0
o=D.c9(r.h(0,"fim"))
if(o==null)o=j
if(o==null)o=0
n=r.h(0,"texto")
n=n==null?j:F.b.q(J.a0(n))
if(n==null)n=""
m=r.h(0,"formato")
m=m==null?j:F.b.q(J.a0(m))
switch(m==null?"":m){case"titulo":m=G.b6
break
case"topico":m=G.eH
break
case"citacao":m=I.jz
break
case"destaque":m=G.c2
break
default:m=E.w
break}g.push(new B.Y(q,p,o,n,m,j))}l=D.K(x.S,x.X)
k=C.b5h(h.h(0,"tabela"))
if(k.gbE(k)){w=C.epq(k.h(0,i))
v=C.kc(k.h(0,"titulo"))
u=C.b5e(k.h(0,"cabecalho"))
t=D.a([],x.E)
s=x.g.a(k.h(0,"linhas"))
s=J.ag(s==null?F.d5:s)
while(s.t())t.push(C.b5e(s.gC(s)))
l.n(0,w,new H.pu(v,u,t))}return new D.aX3(g,l)},
f1L(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="explicacao",h=J.S(a2),g=C.b5h(h.h(a2,"audio_resumo_cornell")),f=C.b5h(h.h(a2,"audio_formula")),e=C.b5h(h.h(a2,"audio_exemplo")),d=h.h(a2,"audio_termos"),a0=C.kc(h.h(a2,"audio_ideia_titulo")),a1=C.kc(h.h(a2,"audio_ideia_central"))
h=C.kc(h.h(a2,"audio_ideia_complemento"))
w=C.b5e(g.h(0,"perguntas"))
v=C.b5e(g.h(0,"anotacoes"))
u=C.kc(g.h(0,"sintese"))
t=C.kc(f.h(0,"frase"))
s=C.kc(f.h(0,i))
r=C.b5e(f.h(0,"passos"))
q=D.a([],x.R)
if(x.j.b(d))for(p=J.fx(d,x.f),o=J.ag(p.a),p=p.$ti,n=new D.he(o,p.i("he<1>")),p=p.c;n.t();){m=p.a(o.gC(o))
l=J.S(m)
k=l.h(m,"termo")
k=k==null?null:F.b.q(J.a0(k))
if(k==null)k=""
m=l.h(m,i)
m=m==null?null:F.b.q(J.a0(m))
q.push(new H.ij(k,m==null?"":m))}j=new H.Eg(a0,a1,h,w,v,u,t,s,r,q,C.kc(e.h(0,"titulo")),C.kc(e.h(0,"texto")))
return j.gqf()?null:j},
e9I(d){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=D.K(x.N,x.q)
for(w=J.ag(d),v=!1;w.t();){u=w.gC(w)
t=J.S(u)
s=t.h(u,"texto")
r=s==null?l:F.b.q(J.a0(s))
if(r==null)r=""
if(r.length===0)continue
s=t.h(u,"numero")
s=s==null?l:F.b.q(J.a0(s))
q=A4.etm(s==null?"":s,r)
s=D.U("^\\d",!0,!1,!1,!1)
if(!s.b.test(q)){v=!0
continue}p=C.f9p(u)
s=t.h(u,"epigrafe")
s=s==null?l:F.b.q(J.a0(s))
if(s==null)s=""
o=t.h(u,"audio_url")
o=o==null?l:F.b.q(J.a0(o))
if(o==null)o=""
t=t.h(u,"audio_roteiro")
t=t==null?l:F.b.q(J.a0(t))
if(t==null)t=""
u=C.f1L(u)
n=k.h(0,q)
if(n!=null)m=!n.b&&v
else m=!0
if(m)k.n(0,q,new D.W(new C.pL(q,s,r,o,t,p.a,p.b,u),v))}w=k.$ti.i("bs<2>")
w=D.eU(new D.bs(k,w),new C.dTi(),w.i("L.E"),x.G)
w=D.I(w,D.N(w).i("L.E"))
F.c.bh(w,new C.dTj(new C.dTk(),new C.dTl()))
return w},
eN7(d,e,f,g,h){return new C.Lv(h,d,g,f,e,null)},
b5m(d){var w={}
w.a=d.toLowerCase()
Ay.mL.ar(0,new C.dQw(w))
return F.b.q(w.a)},
ep6(d,e){var w,v,u,t=null,s="Lei Seca em \xe1udio \xb7 ",r=d.a,q=r==="cp"?A.ami.h(0,"Art. "+e.a):t,p=e.a,o=d.b,n=e.b,m=n.length===0,l=m?s+d.c:s+n,k=e.d
k=F.b.q(k).length!==0?k:q.c
w=e.f
if(!(w.length!==0)){w=q==null?t:q.d
if(w==null)w=F.eO}v=e.r
if(!(v.a!==0)){v=q==null?t:q.e
if(v==null)v=F.et}u=e.e
if(!(u.length!==0))u=q==null?t:q.f
n=m?o:n+" \xb7 "+o
m=e.w
if(m==null)m=q==null?t:q.r
return A_.oY(t,t,t,d.f,A0.f8,m,n,!0,e.c,"Artigo",d.r,"lei-seca-"+r+"-artigo-"+p,!1,!1,t,t,t,l,v,"Art. "+p+"\xba \xb7 "+o,w,u,k)},
b5Q(d,e){var w
if(F.b.q(e.d).length===0)w=d.a==="cp"&&A.ami.W(0,"Art. "+e.a)
else w=!0
return w},
b7g(d,e,f){var w=0,v=D.m(x.H),u,t
var $async$b7g=D.i(function(g,h){if(g===1)return D.j(h,v)
for(;;)switch(w){case 0:if(!C.b5Q(f,e)){w=1
break}C.b70(f.a,e.a)
t=$.cR()
t.kF(D.a([C.ep6(f,e)],x.v))
if(e.f.length===0&&e.w==null)new C.e2a(f,e,t).$0()
w=d.e!=null?3:4
break
case 3:w=5
return D.b(D.xA(d,null,null,null),$async$b7g)
case 5:case 4:case 1:return D.k(u,v)}})
return D.l($async$b7g,v)},
a4K(d,e,f,g,h){var w=null
return D.dI(F.L,w,new C.dSj(h,e,g,f),w,d,!0,!0,!0,S.dL,w,w,!1,!1,x.H)},
dMo(d,e,f,g,h,i,j,k){return D.af(d,!1).al(D.bn(new C.dMt(e,k,g,h,f,i,j),new D.fB("atalho-"+e,null),x.H))},
epY(d){var w,v,u,t,s,r
for(w=d.toLowerCase().split(""),v=w.length,u=0,t="";u<v;++u){s=w[u]
r=F.o_.h(0,s)
t+=r==null?s:r}return t.charCodeAt(0)==0?t:t},
k3:function k3(d,e,f,g,h,i,j,k,l,m){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m},
pL:function pL(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dTk:function dTk(){},
dTl:function dTl(){},
dTi:function dTi(){},
dTj:function dTj(d,e){this.a=d
this.b=e},
Lv:function Lv(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
apJ:function apJ(d,e,f,g){var _=this
_.d=d
_.e=e
_.f=f
_.r=""
_.w=g
_.x=!0
_.c=_.a=_.Q=_.z=_.y=null},
dgr:function dgr(d){this.a=d},
dgb:function dgb(d,e){this.a=d
this.b=e},
dgd:function dgd(d){this.a=d},
dgc:function dgc(d){this.a=d},
dg7:function dg7(d,e){this.a=d
this.b=e},
dg8:function dg8(d){this.a=d},
dg9:function dg9(d){this.a=d},
dga:function dga(d,e){this.a=d
this.b=e},
dg6:function dg6(d,e){this.a=d
this.b=e},
dg3:function dg3(d){this.a=d},
dg4:function dg4(){},
dg5:function dg5(d,e){this.a=d
this.b=e},
dfX:function dfX(){},
dfY:function dfY(d){this.a=d},
dfZ:function dfZ(d){this.a=d},
dg_:function dg_(d){this.a=d},
dfV:function dfV(){},
dfW:function dfW(){},
dg0:function dg0(d,e){this.a=d
this.b=e},
dg1:function dg1(d,e){this.a=d
this.b=e},
dg2:function dg2(d,e){this.a=d
this.b=e},
dgh:function dgh(d){this.a=d},
dgj:function dgj(d){this.a=d},
dgk:function dgk(d){this.a=d},
dgl:function dgl(d){this.a=d},
dgi:function dgi(d){this.a=d},
dgm:function dgm(d,e){this.a=d
this.b=e},
dgn:function dgn(d){this.a=d},
dgg:function dgg(d){this.a=d},
dgp:function dgp(d,e){this.a=d
this.b=e},
dgf:function dgf(d){this.a=d},
dge:function dge(){},
dgo:function dgo(d){this.a=d},
dgq:function dgq(d){this.a=d},
UQ:function UQ(d,e,f){this.c=d
this.d=e
this.a=f},
djJ:function djJ(d){this.a=d},
alx:function alx(d,e){this.c=d
this.a=e},
csX:function csX(d,e){this.a=d
this.b=e},
dQw:function dQw(d){this.a=d},
e2a:function e2a(d,e,f){this.a=d
this.b=e
this.c=f},
dSj:function dSj(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dSi:function dSi(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aTh:function aTh(d,e,f){this.c=d
this.d=e
this.a=f},
TE:function TE(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
akk:function akk(d,e,f,g){var _=this
_.d=d
_.e=e
_.f=f
_.r=""
_.w=50
_.x=!0
_.y=!1
_.z=g
_.c=_.a=_.ay=_.ax=_.at=_.as=_.Q=null},
ciT:function ciT(d,e){this.a=d
this.b=e},
ciU:function ciU(d,e){this.a=d
this.b=e},
ciQ:function ciQ(d,e){this.a=d
this.b=e},
ciS:function ciS(d,e){this.a=d
this.b=e},
ciV:function ciV(d){this.a=d},
ciW:function ciW(d,e){this.a=d
this.b=e},
cj0:function cj0(d){this.a=d},
cj1:function cj1(d){this.a=d},
cj2:function cj2(d){this.a=d},
cj3:function cj3(d){this.a=d},
ciR:function ciR(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
ciP:function ciP(d,e){this.a=d
this.b=e},
ciO:function ciO(d,e,f){this.a=d
this.b=e
this.c=f},
cj6:function cj6(d){this.a=d},
cj7:function cj7(d){this.a=d},
cj8:function cj8(d){this.a=d},
cj5:function cj5(d,e){this.a=d
this.b=e},
cj9:function cj9(d){this.a=d},
cj4:function cj4(d,e){this.a=d
this.b=e},
cj_:function cj_(){},
ciZ:function ciZ(d,e){this.a=d
this.b=e},
ciY:function ciY(d,e,f){this.a=d
this.b=e
this.c=f},
ciX:function ciX(d,e){this.a=d
this.b=e},
dMt:function dMt(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
UC:function UC(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b0a:function b0a(d){var _=this
_.d=d
_.e=""
_.c=_.a=null},
cVU:function cVU(d){this.a=d},
cVV:function cVV(d){this.a=d},
cVE:function cVE(d){this.a=d},
cVv:function cVv(d,e){this.a=d
this.b=e},
cVD:function cVD(d){this.a=d},
cVw:function cVw(d){this.a=d},
cVF:function cVF(d,e){this.a=d
this.b=e},
cVu:function cVu(d,e){this.a=d
this.b=e},
D7(){var w,v
try{w=$.b5().b
w===$&&D.e()
return w}catch(v){return null}},
auB(){var w,v,u=null
try{w=C.D7()
if(w==null)w=u
else{w=w.gaO().e.a
w=w==null?u:w.r
w=w==null?u:w.a}return w}catch(v){return u}},
b6g(){var w=0,v=D.m(x.b),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
var $async$b6g=D.i(function(b1,b2){if(b1===1){s.push(b2)
w=t}for(;;)switch(w){case 0:a7=C.D7()
a8=C.auB()
if(a7==null||a8==null){u=A.ba2
w=1
break}t=4
w=7
return D.b(a7.a3("lei_seca_audio_progresso").aB(0,y.z).ab("user_id",a8).q5(0,"ultimo_play_em",!1,!1).bH(200),$async$b6g)
case 7:r=b2
q=D.a([],x.u)
for(f=J.ag(r),e=x.f;f.t();){p=f.gC(f)
d=D.n(J.w(e.a(p),"slug"))
a0=D.n(J.w(p,"artigo"))
a1=J.D(J.w(p,"favorito"),!0)
a2=D.c9(J.w(p,"plays"))
a2=a2==null?null:F.k.aa(a2)
if(a2==null)a2=0
a3=J.w(p,"ultimo_play_em")
a3=D.ej(D.n(a3==null?"":a3))
a4=D.c9(J.w(p,"posicao_segundos"))
if(a4==null)a4=null
if(a4==null)a4=0
a5=D.c9(J.w(p,"duracao_segundos"))
if(a5==null)a5=null
if(a5==null)a5=0
J.bf(q,new C.wq(d,a0,a1,a2,a3,a4,a5,J.D(J.w(p,"concluido"),!0)))}o=q
n=A.Qz
t=9
q=x.z
w=12
return D.b(a7.h7("lei_seca_audio_em_alta",D.a6(["p_limite",25],x.N,q),q),$async$b6g)
case 12:m=b2
l=D.a([],x.W)
for(q=J.ag(x.j.a(m));q.t();){k=q.gC(q)
f=D.n(J.w(e.a(k),"slug"))
d=D.n(J.w(k,"artigo"))
a0=D.c9(J.w(k,"ouvintes"))
a0=a0==null?null:F.k.aa(a0)
if(a0==null)a0=0
a1=D.c9(J.w(k,"plays"))
a1=a1==null?null:F.k.aa(a1)
if(a1==null)a1=0
J.bf(l,new D.aXJ([d,a0,a1,f]))}n=l
t=4
w=11
break
case 9:t=8
a9=s.pop()
j=D.a3(a9)
i=D.al(a9)
w=11
break
case 8:w=4
break
case 11:q=n
u=new C.XG(o,q,!0)
w=1
break
t=2
w=6
break
case 4:t=3
b0=s.pop()
h=D.a3(b0)
g=D.al(b0)
u=A.ba1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return D.k(u,v)
case 2:return D.j(s.at(-1),v)}})
return D.l($async$b6g,v)},
dXO(d,e,f){return C.f3d(d,e,f)},
f3d(d,e,f){var w=0,v=D.m(x.y),u,t=2,s=[],r,q,p,o,n,m
var $async$dXO=D.i(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:o=C.D7()
n=C.auB()
if(o==null||n==null){u=!1
w=1
break}t=4
w=7
return D.b(o.a3("lei_seca_audio_progresso").hC(D.a6(["user_id",n,"slug",d,"artigo",e,"favorito",f,"updated_at",new D.aN(Date.now(),0,!1).d4().cd()],x.N,x.K),"user_id,slug,artigo"),$async$dXO)
case 7:u=!0
w=1
break
t=2
w=6
break
case 4:t=3
m=s.pop()
r=D.a3(m)
q=D.al(m)
u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return D.k(u,v)
case 2:return D.j(s.at(-1),v)}})
return D.l($async$dXO,v)},
b79(d){return C.f8R(d)},
f8R(d){var w=0,v=D.m(x.H),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$b79=D.i(function(e,a0){if(e===1){s.push(a0)
w=t}for(;;)switch(w){case 0:h=C.D7()
g=C.auB()
if(h==null||g==null||d.gae(d)){w=1
break}t=4
r=new D.aN(Date.now(),0,!1).d4().cd()
q=D.a([],x.t)
for(l=d.gU(d),k=x.N,j=x.z;l.t();){p=l.gC(l)
o=J.e36(p,"-Art. ")
if(o<=0)continue
J.bf(q,D.a6(["user_id",g,"slug",J.e3a(p,0,o),"artigo",J.a5B(p,o+6),"favorito",!0,"updated_at",r],k,j))}if(J.aq(q)===0){w=1
break}w=7
return D.b(h.a3("lei_seca_audio_progresso").hC(q,"user_id,slug,artigo"),$async$b79)
case 7:t=2
w=6
break
case 4:t=3
f=s.pop()
n=D.a3(f)
m=D.al(f)
w=6
break
case 3:w=2
break
case 6:case 1:return D.k(u,v)
case 2:return D.j(s.at(-1),v)}})
return D.l($async$b79,v)},
b70(d,e){return C.f6o(d,e)},
f6o(d,e){var w=0,v=D.m(x.H),u,t=2,s=[],r,q,p,o,n,m
var $async$b70=D.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:n=C.D7()
if(n==null||C.auB()==null){w=1
break}t=4
p=x.z
w=7
return D.b(n.h7("lei_seca_audio_registrar_play",D.a6(["p_slug",d,"p_artigo",e],x.N,p),p),$async$b70)
case 7:t=2
w=6
break
case 4:t=3
m=s.pop()
r=D.a3(m)
q=D.al(m)
w=6
break
case 3:w=2
break
case 6:case 1:return D.k(u,v)
case 2:return D.j(s.at(-1),v)}})
return D.l($async$b70,v)},
dVc(d){return C.f07(d)},
f07(a3){var w=0,v=D.m(x.x),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$dVc=D.i(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:a0=C.D7()
a1=C.auB()
if(a0==null||a1==null){u=A.FU
w=1
break}t=4
w=7
return D.b(a0.a3("lei_seca_audio_progresso").aB(0,y.z).ab("user_id",a1).ab("slug",a3).bH(1000),$async$dVc)
case 7:r=a5
q=D.a([],x.u)
for(m=J.ag(r),l=x.f;m.t();){p=m.gC(m)
k=D.n(J.w(l.a(p),"slug"))
j=D.n(J.w(p,"artigo"))
i=J.D(J.w(p,"favorito"),!0)
h=D.c9(J.w(p,"plays"))
h=h==null?null:F.k.aa(h)
if(h==null)h=0
g=J.w(p,"ultimo_play_em")
g=D.ej(D.n(g==null?"":g))
f=D.c9(J.w(p,"posicao_segundos"))
if(f==null)f=null
if(f==null)f=0
e=D.c9(J.w(p,"duracao_segundos"))
if(e==null)e=null
if(e==null)e=0
J.bf(q,new C.wq(k,j,i,h,g,f,e,J.D(J.w(p,"concluido"),!0)))}u=q
w=1
break
t=2
w=6
break
case 4:t=3
a2=s.pop()
o=D.a3(a2)
n=D.al(a2)
u=A.FU
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return D.k(u,v)
case 2:return D.j(s.at(-1),v)}})
return D.l($async$dVc,v)},
e0u(d,e,f,g){return C.f6q(d,e,f,g)},
f6q(d,e,f,g){var w=0,v=D.m(x.H),u,t=2,s=[],r,q,p,o,n,m
var $async$e0u=D.i(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:n=C.D7()
if(n==null||C.auB()==null||e<=0){w=1
break}t=4
p=x.z
w=7
return D.b(n.h7("lei_seca_audio_registrar_progresso",D.a6(["p_slug",g,"p_artigo",d,"p_posicao_segundos",f,"p_duracao_segundos",e],x.N,p),p),$async$e0u)
case 7:t=2
w=6
break
case 4:t=3
m=s.pop()
r=D.a3(m)
q=D.al(m)
w=6
break
case 3:w=2
break
case 6:case 1:return D.k(u,v)
case 2:return D.j(s.at(-1),v)}})
return D.l($async$e0u,v)},
dU4(a0){var w=0,v=D.m(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$dU4=D.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:h=C.D7()
g=F.b.q(a0)
f=D.U("[%(),*]",!0,!1,!1,!1)
e=F.b.q(D.a5(g,f," "))
if(h==null||J.aq(e)<2){u=L.bi
w=1
break}t=4
r=h.a3("vade_mecum_artigos").aB(0,"numero,epigrafe,texto,audio_url,lei_id,vade_mecum_leis!inner(slug,nome,categoria)").rt("audio_url","is",null).WE("audio_url","")
q=D.bb(e,null)
r=q!=null?r.ab("numero",D.n(q)):r.jr("epigrafe.ilike.%"+D.n(e)+"%,texto.ilike.%"+D.n(e)+"%")
w=7
return D.b(r.bH(30).aH(0,F.bf),$async$dU4)
case 7:p=a2
o=D.a([],x.t)
for(g=J.ag(p),f=x.f,k=x.N,j=x.z;g.t();){n=g.gC(g)
J.bf(o,D.bX(f.a(n),k,j))}u=o
w=1
break
t=2
w=6
break
case 4:t=3
d=s.pop()
m=D.a3(d)
l=D.al(d)
u=L.bi
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return D.k(u,v)
case 2:return D.j(s.at(-1),v)}})
return D.l($async$dU4,v)},
aun(d,e){return C.eWR(d,e)},
eWR(d,e){var w=0,v=D.m(x.N),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$aun=D.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=C.D7()
if(l==null){u=""
w=1
break}t=4
w=7
return D.b(l.a3("vade_mecum_leis").aB(0,"id").ab("slug",d).bH(1).ev().aH(0,F.fg),$async$aun)
case 7:r=g
o=r
o=o==null?null:J.w(o,"id")
q=F.b.q(D.n(o==null?"":o))
if(J.aq(q)!==0){u=q
w=1
break}t=2
w=6
break
case 4:t=3
k=s.pop()
w=6
break
case 3:w=2
break
case 6:o=F.b.q(e)
w=o.length!==0?8:9
break
case 8:t=11
m=l.a3("vade_mecum_leis").aB(0,"id")
w=14
return D.b(D.jQ(m.f6(m.f9("nome","ilike."+o)),m.$ti.c).bH(1).ev().aH(0,F.fg),$async$aun)
case 14:p=g
m=p
o=m==null?null:J.w(m,"id")
o=F.b.q(D.n(o==null?"":o))
u=o
w=1
break
t=2
w=13
break
case 11:t=10
j=s.pop()
u=""
w=1
break
w=13
break
case 10:w=2
break
case 13:case 9:u=""
w=1
break
case 1:return D.k(u,v)
case 2:return D.j(s.at(-1),v)}})
return D.l($async$aun,v)},
b5W(d,e){return C.f_t(d,e)},
f_t(d,e){var w=0,v=D.m(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$b5W=D.i(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:g=C.D7()
if(g==null){u=L.bi
w=1
break}t=4
w=7
return D.b(C.aun(e,d),$async$b5W)
case 7:r=a1
if(J.aq(r)===0){u=L.bi
w=1
break}w=8
return D.b(g.a3("vade_mecum_artigos").aB(0,"numero,epigrafe,texto,ordem,audio_url,audio_duracao_segundos").ab("lei_id",r).cl(0,"ordem",!0).bH(5000).aH(0,F.dq),$async$b5W)
case 8:q=a1
p=D.a([],x.t)
for(l=J.ag(q),k=x.f,j=x.N,i=x.z;l.t();){o=l.gC(l)
J.bf(p,D.bX(k.a(o),j,i))}u=p
w=1
break
t=2
w=6
break
case 4:t=3
f=s.pop()
n=D.a3(f)
m=D.al(f)
u=L.bi
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return D.k(u,v)
case 2:return D.j(s.at(-1),v)}})
return D.l($async$b5W,v)},
b61(d,e){return C.f_z(d,e)},
f_z(d,e){var w=0,v=D.m(x.h),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$b61=D.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=C.D7()
if(l==null){u=null
w=1
break}t=4
w=7
return D.b(C.aun(e,""),$async$b61)
case 7:r=g
if(J.aq(r)===0){u=null
w=1
break}w=8
return D.b(l.a3("vade_mecum_artigos").aB(0,"numero,epigrafe,texto,audio_url,audio_roteiro,audio_transcricao,audio_ideia_titulo,audio_ideia_central,audio_ideia_complemento,audio_resumo_cornell,audio_formula,audio_termos,audio_exemplo").ab("lei_id",r).ab("numero",d).bH(1).ev().aH(0,F.bf),$async$b61)
case 8:q=g
n=q==null?null:D.bX(q,x.N,x.z)
u=n
w=1
break
t=2
w=6
break
case 4:t=3
k=s.pop()
p=D.a3(k)
o=D.al(k)
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return D.k(u,v)
case 2:return D.j(s.at(-1),v)}})
return D.l($async$b61,v)},
wq:function wq(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
XG:function XG(d,e,f){this.a=d
this.b=e
this.c=f},
bkN:function bkN(){},
bkM:function bkM(){},
I7:function I7(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h}},A,B,E,H,Ak,Al,T,Am,An,Ao,U,Ap,V,P,W,X,Aq,Q,Ar,As,At,Y,G,I,Au,Z,Av,Aw,Ax,L,Ay,Az
J=c[1]
D=c[0]
F=c[2]
M=c[879]
A_=c[271]
A0=c[449]
A1=c[870]
A2=c[529]
A3=c[267]
A4=c[246]
A5=c[228]
A6=c[876]
A7=c[218]
R=c[562]
N=c[254]
A8=c[263]
A9=c[872]
Aa=c[148]
Ab=c[245]
Ac=c[262]
Ad=c[533]
Ae=c[219]
Af=c[531]
Ag=c[875]
K=c[209]
O=c[434]
Ah=c[868]
S=c[420]
Ai=c[737]
Aj=c[871]
C=a.updateHolder(c[18],C)
A=c[867]
B=c[149]
E=c[869]
H=c[112]
Ak=c[874]
Al=c[310]
T=c[820]
Am=c[444]
An=c[343]
Ao=c[436]
U=c[454]
Ap=c[873]
V=c[842]
P=c[578]
W=c[837]
X=c[696]
Aq=c[244]
Q=c[280]
Ar=c[235]
As=c[824]
At=c[823]
Y=c[170]
G=c[877]
I=c[878]
Au=c[466]
Z=c[416]
Av=c[342]
Aw=c[432]
Ax=c[719]
L=c[311]
Ay=c[456]
Az=c[424]
C.k3.prototype={
gaq(){return this.b}}
C.pL.prototype={}
C.Lv.prototype={
J(){var w=null
return new C.apJ(new D.cq(F.aX,$.aA()),D.jE(!0,w,!0,!0,w,w,!1),D.ix(0,!0,w,w),D.a([],x.m))}}
C.apJ.prototype={
gafc(){var w=this.z
return w==null?this.z=L.bi:w},
a1(){var w,v=this
v.a7()
v.a_X()
w=v.a
if(w.c!=null)w=w.d!=null||w.f!=null
else w=!1
if(w)$.aM.p1$.push(new C.dgr(v))},
Zv(){var w=0,v=D.m(x.H),u=this,t,s,r,q,p
var $async$Zv=D.i(function(d,e){if(d===1)return D.j(e,v)
for(;;)switch(w){case 0:p=u.a.c
p.toString
t=u.pp(p)
if(t==null){s=u.a.e
if(s==null)s=p.toUpperCase()
t=new C.k3(p,s,p.toUpperCase(),"",1,F.bl,F.aU,"C\xf3digos",0,0)}p=u.c
p.toString
s=u.a
r=s.d
q=s.f
w=2
return D.b(C.a4K(p,r,s.r,q,t),$async$Zv)
case 2:return D.k(null,v)}})
return D.l($async$Zv,v)},
a_X(){var w=0,v=D.m(x.H),u,t=this,s,r,q,p
var $async$a_X=D.i(function(d,e){if(d===1)return D.j(e,v)
for(;;)switch(w){case 0:w=3
return D.b(Aa.a4T(),$async$a_X)
case 3:p=e
if(t.c==null){w=1
break}s=D.K(x.N,x.k)
for(r=J.ag(p);r.t();){q=C.f46(r.gC(r))
if(q!=null)s.n(0,q.a,q)}t.l(new C.dgb(t,s))
case 1:return D.k(u,v)}})
return D.l($async$a_X,v)},
m(){var w=this,v=w.y
if(v!=null)v.V(0)
v=w.d
v.a4$=$.aA()
v.Y$=0
w.e.m()
w.f.m()
w.Z()},
gaJP(){var w,v,u,t=D.a([],x.m)
for(w=0;w<8;++w){v=A.cD_[w]
u=this.w
if(u.length===0)u=A.mE
F.c.v(t,new D.V(u,new C.dgd(v),D.a2(u).i("V<1>")))}return t},
gaH1(){var w,v,u,t=D.K(x.N,x.S)
for(w=0;w<10;++w){v=A.cQi[w]
u=this.w
if(u.length===0)u=A.mE
t.n(0,v,new D.V(u,new C.dgc(v),D.a2(u).i("V<1>")).gD(0))}return t},
bEq(d){var w,v=this
v.l(new C.dg7(v,d))
w=v.y
if(w!=null)w.V(0)
if(F.b.q(d).length<2){v.l(new C.dg8(v))
return}v.l(new C.dg9(v))
v.y=D.cD(F.dH,new C.dga(v,d))},
a5K(d){return this.bVx(d)},
bVx(d){var w=0,v=D.m(x.H),u,t=this,s,r,q,p,o,n
var $async$a5K=D.i(function(e,f){if(e===1)return D.j(f,v)
for(;;)switch(w){case 0:r=J.w(d,"vade_mecum_leis")
q=x.f.b(r)
p=q?C.kc(J.w(r,"slug")):""
o=q?C.kc(J.w(r,"nome")):""
n=t.pp(p)
if(n==null)n=new C.k3(p,o,p.toUpperCase(),"",1,F.bl,F.aU,C.e9U(D.a6(["slug",p,"nome",o,"categoria",q?J.w(r,"categoria"):""],x.N,x.z)),0,0)
s=D.eW(C.e9I(D.a([d],x.t)))
if(s==null||F.b.q(s.d).length===0){w=1
break}q=t.c
q.toString
w=3
return D.b(C.b7g(q,s,n),$async$a5K)
case 3:case 1:return D.k(u,v)}})
return D.l($async$a5K,v)},
bEn(d){var w,v,u=this.w
if(u.length===0)u=A.mE
w=D.a2(u).i("V<1>")
v=D.I(new D.V(u,new C.dg3(d),w),w.i("L.E"))
F.c.bh(v,new C.dg4())
u=this.c
u.toString
D.af(u,!1).al(D.bn(new C.dg5(d,v),null,x.z))},
pp(d){var w,v,u,t,s,r=this.w
if(r.length===0)r=A.mE
w=r.length
v=0
for(;v<r.length;r.length===w||(0,D.J)(r),++v){u=r[v]
t=u.a
if(t!==d){s=A.Ro.h(0,t)
t=(s==null?t:s)===d}else t=!0
if(t)return u}for(v=0;v<10;++v){u=A.mE[v]
if(u.a===d)return u}return null},
mv(d){return this.bcU(d)},
bcU(a0){var w=0,v=D.m(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$mv=D.i(function(a1,a2){if(a1===1)return D.j(a2,v)
for(;;)switch(w){case 0:w=3
return D.b(B.IR("lei-seca"),$async$mv)
case 3:d=a2
w=4
return D.b(C.b79(d),$async$mv)
case 4:w=5
return D.b(C.b6g(),$async$mv)
case 5:s=a2
if(t.c==null){w=1
break}r=D.cw(d,x.N)
r.v(0,s.gc6A())
case 6:switch(a0){case"desempenho":w=8
break
case"favoritos":w=9
break
case"recentes":w=10
break
case"alta":w=11
break
default:w=7
break}break
case 8:q=t.w
if(q.length===0)q=A.mE
p=F.c.c1(q,0,new C.dfX())
q=t.c
q.toString
o=s.c?"Seu avan\xe7o na Lei Seca em \xe1udio, salvo na sua conta.":"Seu avan\xe7o na Lei Seca em \xe1udio, com n\xfamero real."
n=s.gabV().length
if(s.gabV().length===0)m="Ou\xe7a uma audioaula e ela aparece aqui."
else{m=s.gchn()
l=s.gaWx()
k=s.gaWx()===1?"lei":"leis"
k=""+m+" plays em "+l+" "+k+", salvo na conta."
m=k}r=r.a
l=r===0?"Toque no marcador de um artigo para favoritar.":"Artigos que voc\xea marcou para voltar depois."
k=t.w
j=k.length===0
k=(j?A.mE:k).length
j=j?"Cat\xe1logo completo ainda carregando, principais na tela.":"Principais primeiro, depois as categorias do Vade Mecum."
w=12
return D.b(C.dMo(q,"lei-seca-desempenho",F.bl,o,F.f6,D.a([new K.eI(""+n+" artigos ouvidos",m,F.d1,null,new C.dfY(t)),new K.eI(""+r+" favoritos",l,F.d8,null,new C.dfZ(t)),new K.eI(""+p+" artigos com audioaula pronta","Pilotos dos c\xf3digos, artigos 1 a 3 de cada um e CP 1 a 5.",F.dt,null,new C.dg_(t)),new K.eI(""+k+" leis no cat\xe1logo",j,F.aU,null,null)],x.Y),"","Desempenho"),$async$mv)
case 12:w=7
break
case 9:q=t.c
q.toString
o=D.a([],x.Y)
for(r=D.cd(r,r.r,D.N(r).c),n=r.$ti.c;r.t();){m=r.d
if(m==null)m=n.a(m)
l=D.h6(m,"-Art. "," \xb7 Art. ",0)
k=t.pp(F.c.gN(m.split("-Art. ")))
k=k==null?null:k.f
o.push(new K.eI(l,"Toque para abrir a lei deste artigo.",Ah.mk,k,new C.dg0(t,m)))}w=13
return D.b(C.dMo(q,"lei-seca-favoritos",F.bl,"Artigos da Lei Seca que voc\xea marcou, salvos na conta.",F.d8,o,"Nenhum favorito ainda. Abra uma lei e toque no marcador de um artigo.","Favoritos"),$async$mv)
case 13:w=7
break
case 10:r=t.c
r.toString
q=D.a([],x.Y)
for(o=s.gabV(),n=o.length,i=0;i<o.length;o.length===n||(0,D.J)(o),++i){h=o[i]
m=h.a
l=t.pp(m)
l=l==null?null:l.c
if(l==null)l=m
k=t.pp(m)
k=k==null?null:k.b
if(k==null)k=m
j=h.d
g=j===1?"play":"plays"
m=t.pp(m)
m=m==null?null:m.f
q.push(new K.eI(l+" \xb7 Art. "+h.b,k+" \xb7 "+j+" "+g,Z.eJ,m,new C.dg1(t,h)))}w=14
return D.b(C.dMo(r,"lei-seca-recentes",F.bl,"O que voc\xea ouviu por \xfaltimo na Lei Seca, salvo na conta.",F.e7,q,"Nada ouvido ainda nesta fun\xe7\xe3o. Comece pelos principais c\xf3digos.","Recentes"),$async$mv)
case 14:w=7
break
case 11:r=t.c
r.toString
q=D.a([],x.Y)
for(o=s.b,n=o.length,i=0;i<o.length;o.length===n||(0,D.J)(o),++i){h=o[i]
m=h.a
l=t.pp(m[3])
l=l==null?null:l.c
if(l==null)l=m[3]
k=m[0]
j=t.pp(m[3])
j=j==null?null:j.b
if(j==null)j=m[3]
g=m[2]
f=m[1]
e=f===1?"ouvinte":"ouvintes"
m=t.pp(m[3])
m=m==null?null:m.f
q.push(new K.eI(l+" \xb7 Art. "+k,j+" \xb7 "+g+" plays de "+f+" "+e,Az.rd,m,new C.dg2(t,h)))}w=15
return D.b(C.dMo(r,"lei-seca-em-alta",F.bl,"Artigos mais ouvidos por todos os usu\xe1rios.",F.dY,q,"Nenhum play registrado ainda. O Em Alta nasce dos plays reais de todos os usu\xe1rios.","Em Alta"),$async$mv)
case 15:w=7
break
case 7:case 1:return D.k(u,v)}})
return D.l($async$mv,v)},
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l="lei-seca-audio",k="Buscar lei, sigla ou artigo com \xe1udio",j=F.b.q(n.r).toLowerCase(),i=j.length===0
if(i)w=A.cAC
else{v=n.w
if(v.length===0)v=A.mE
u=D.a2(v).i("V<1>")
w=D.I(new D.V(v,new C.dgh(j),u),u.i("L.E"))}v=n.f
u=Ac.JS(Ab.a4P(new C.dgi(n),new C.dgj(n),new C.dgk(n),new C.dgl(n)),n.d,n.e,k,"Busca s\xf3 da Lei Seca, resultado de artigo toca play",l,F.bl,F.cN,"Ou\xe7a a lei seca artigo por artigo, principais c\xf3digos primeiro.","assets/images/lei-seca-painel.webp",n.gbEp(),m,!1,"Lei Seca","em \xe1udio")
if(!i){i=x.p
t=D.a([],i)
s=n.Q
if(s===!0)t.push(A.b9V)
if(J.ch(n.gafc())){s=D.a([A.eA0,F.a_],i)
for(r=J.ag(n.gafc());r.t();){q=r.gC(r)
F.c.v(s,D.a([new C.aTh(q,new C.dgm(n,q),m),F.a_],i))}s.push(F.a8)
F.c.v(t,s)}if(w.length===0&&J.bG(n.gafc()))t.push(A.do4)
else for(s=w.length,p=0;p<w.length;w.length===s||(0,D.J)(w),++p)F.c.v(t,D.a([new C.alx(w[p],m),F.a_],i))
i=D.x(t,F.i,m,F.d,F.e,0,F.j)}else{i=D.a([],x.U)
for(p=0;p<10;++p){o=A.chf[p]
t=n.gaH1().h(0,o.a)
if((t==null?0:t)>0)i.push(o)}i=D.a([new D.XZ(new C.dgn(n),m),F.bp,F.De,F.bp,new D.IP(new C.dgo(n),new C.dgp(n,d),F.bl,n.gaH1(),i,m)],x.p)
if(n.x)i.push(A.dms)
else if(n.w.length===0)i.push(A.dm1)
i=D.x(i,F.n,m,F.d,F.e,0,F.j)}t=x.p
return D.bD(m,F.L,new D.aK(F.Q,m,F.Y,F.t,D.a([D.bu(!0,m,D.a([u,new D.B(E.Nl,i,m)],t),v,m,E.MV,m,m,F.B,!1),Ar.HW(l,F.bl,320,new C.dgq(n),m,k,v)],t),m),m,m,m)}}
C.UQ.prototype={
A(d){var w,v=null,u=D.ad(d,F.bw,x.w).w,t=D.a1(D.d(this.c,v,1,F.x,v,v,F.wz,v,v,v),1),s=this.d,r=s.length,q=r===1?"lei":"leis",p=x.p
q=D.a([D.F(D.a([new D.dV(new C.djJ(d),"Voltar",v),t,D.d(""+r+" "+q,v,v,v,v,v,P.fa,v,v,v)],p),F.i,v,F.d,F.e,0,v),F.z],p)
t=s.length
if(t===0)q.push(A.dmn)
else for(w=0;w<s.length;s.length===t||(0,D.J)(s),++w)F.c.v(q,D.a([new C.alx(s[w],v),F.a_],p))
return D.bD(v,F.L,D.bu(!0,v,q,v,v,new D.P(16,u.r.b+8,16,28),v,v,F.B,!1),v,v,v)},
gaq(){return this.c}}
C.alx.prototype={
A(d){var w,v=null,u=D.r(16),t=this.c,s=D.r(16),r=t.f,q=D.am(t.r,r,v,v,v,26),p=D.d(t.b,v,v,v,v,v,W.J9,v,v,v),o=D.d(t.d,v,v,v,v,v,Ai.B4,v,v,v),n=x.p
r=D.a([D.d(t.c,v,v,v,v,v,D.ae(v,v,r,v,v,v,v,v,v,v,v,12,v,v,F.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),F.N,new B.a0f(t.e,v)],n)
w=t.x
if(w>0)F.c.v(r,D.a([F.N,D.d(""+w+" artigos",v,v,v,v,v,V.mY,v,v,v)],n))
r.push(F.N)
w=t.y
r.push(D.d(w>0?""+w+" com \xe1udio":"\xe1udio em produ\xe7\xe3o",v,v,v,v,v,V.mY,v,v,v))
return D.b3(!1,F.H,!0,u,D.aG(!1,s,!0,new D.B(F.bb,D.F(D.a([new D.a9(48,48,q,v),F.U,D.a1(D.x(D.a([p,F.aO,o,F.aa,D.F(r,F.i,v,F.d,F.e,0,v)],n),F.n,v,F.d,F.e,0,F.j),1),X.iT],n),F.i,v,F.d,F.e,0,v),v),v,!0,v,v,v,v,new D.z("lei-seca-audio-lei-"+t.a,x.O),v,v,v,v,v,v,new C.csX(this,d),v,v,v,v,v,v,v),F.h,F.y,0,v,v,v,v,v,F.T)}}
C.aTh.prototype={
A(d){var w="epigrafe",v=null,u=this.c,t=J.S(u),s=t.h(u,"vade_mecum_leis"),r=x.f.b(s)?C.kc(J.w(s,"nome")):"",q=C.kc(t.h(u,"numero"))
u=C.kc(t.h(u,w)).length!==0?C.kc(t.h(u,w)):C.kc(t.h(u,"texto"))
return N.p5(56,v,v,!1,F.bl,!0,v,v,v,this.d,v,v,u,"Art. "+q+" \xb7 "+r,v)}}
C.TE.prototype={
J(){return new C.akk(new D.cq(F.aX,$.aA()),D.jE(!0,null,!0,!0,null,null,!1),D.a([],x.o),D.as(x.N))}}
C.akk.prototype={
ga4c(){var w=this.as
return w==null?this.as=D.K(x.N,x.F):w},
a1(){var w,v=this
v.a7()
w=v.a.e
if(w!=null){w=D.n(w)
v.r=w
v.d.sd8(0,w)}v.a.d.aj(0,v.gaH0())
$.cR().aj(0,v.gay_())
v.ay=!0
v.Hr()
v.IG()},
Hr(){var w=0,v=D.m(x.H),u,t=this,s,r
var $async$Hr=D.i(function(d,e){if(d===1)return D.j(e,v)
for(;;)switch(w){case 0:w=3
return D.b(B.IR("lei-seca"),$async$Hr)
case 3:r=e
if(t.c!=null)t.l(new C.ciT(t,r))
w=4
return D.b(C.b79(r),$async$Hr)
case 4:w=5
return D.b(C.dVc(t.a.c.a),$async$Hr)
case 5:s=e
if(t.c==null){w=1
break}t.l(new C.ciU(t,s))
case 1:return D.k(u,v)}})
return D.l($async$Hr,v)},
Rl(d){return this.bfZ(d)},
bfZ(d){var w=0,v=D.m(x.H),u=this,t,s,r,q
var $async$Rl=D.i(function(e,f){if(e===1)return D.j(f,v)
for(;;)switch(w){case 0:t=d.a
s="Art. "+t
w=2
return D.b(B.Bb("lei-seca",u.a.c.a+"-"+s,u.z),$async$Rl)
case 2:r=f
q=u.a.c.a
w=3
return D.b(C.dXO(q,t,r.k(0,q+"-"+s)),$async$Rl)
case 3:if(u.c!=null)u.l(new C.ciQ(u,r))
return D.k(null,v)}})
return D.l($async$Rl,v)},
m(){var w,v=this
v.aLD(!0)
w=v.ay
if(w===!0)$.cR().T(0,v.gay_())
v.a.d.T(0,v.gaH0())
w=v.d
w.a4$=$.aA()
w.Y$=0
v.e.m()
v.Z()},
bEr(){var w,v,u=this,t=u.a.d
if(t.f.length===0)return
t=t.gbD(t).at
t.toString
w=u.a.d
w=w.gbD(w).Q
w.toString
if(t>w-600){v=u.gaH2().length
if(u.w<v)u.l(new C.ciS(u,v))}},
IG(){return this.blF()},
blF(){var w=0,v=D.m(x.H),u,t=this,s,r,q,p
var $async$IG=D.i(function(d,e){if(d===1)return D.j(e,v)
for(;;)switch(w){case 0:q={}
t.l(new C.ciV(t))
s=t.a.c
w=3
return D.b(C.b5W(s.b,s.a),$async$IG)
case 3:r=e
q.a=r
w=J.bG(r)?4:5
break
case 4:s=t.a.c
p=q
w=6
return D.b(A3.Hv(s.b,s.a,""),$async$IG)
case 6:p.a=e
case 5:if(t.c==null){w=1
break}t.l(new C.ciW(q,t))
case 1:return D.k(u,v)}})
return D.l($async$IG,v)},
boF(d){var w=this.ga4c().h(0,d.a)
w=w==null?null:w.w
return w===!0},
gaH2(){var w,v,u,t,s=this,r=C.b5m(s.r),q=s.a.e
if(q!=null&&r===D.n(q)){w=s.f
v=D.a2(w).i("V<1>")
w=D.I(new D.V(w,new C.cj0(q),v),v.i("L.E"))
return w}w=D.I(s.f,x.G)
v=s.a
if(v.f!=null&&v.r!=null){v=D.a2(w).i("V<1>")
u=D.I(new D.V(w,new C.cj1(s),v),v.i("L.E"))}else u=w
if(r.length===0)t=u
else{w=D.a2(u).i("V<1>")
t=D.I(new D.V(u,new C.cj2(r),w),w.i("L.E"))}w=s.Q
switch(w==null?"todos":w){case"concluidos":w=D.a2(t).i("V<1>")
w=D.I(new D.V(t,s.gaBm(),w),w.i("L.E"))
break
case"favoritos":w=D.a2(t).i("V<1>")
w=D.I(new D.V(t,new C.cj3(s),w),w.i("L.E"))
break
default:w=t
break}return w},
bgK(){var w,v,u,t,s,r,q,p=this,o=$.cR(),n=o.gfe(),m=p.a.c.a,l="lei-seca-"+m+"-artigo-"
if(n==null||!F.b.S(n.a,l))return
w=n.a
v=F.b.aC(w,l.length)
u=p.at
if(u!==w){p.at=w
p.ax=null
if(u!=null)C.b70(m,v)}t=F.m.ai(o.as.a,1000)/1000
o=o.at
o=o==null?null:F.m.ai(o.a,1000)
s=(o==null?0:o)/1000
if(s<=0)return
r=p.ga4c().h(0,v)
o=r==null?null:r.w
q=o===!0||t>=s*0.95||s-t<=5
if(p.c!=null)p.l(new C.ciR(p,v,r,t,s,q))
p.bR1()},
aLD(d){var w,v,u,t,s,r=$.cR(),q=r.gfe(),p=this.a.c.a,o="lei-seca-"+p+"-artigo-"
if(q==null||!F.b.S(q.a,o))return
w=F.m.ai(r.as.a,1000)/1000
v=r.at
v=v==null?null:F.m.ai(v.a,1000)
u=(v==null?0:v)/1000
if(u<=0)return
t=this.ax
s=!r.r||u-w<=5
if(!d&&!s&&t!=null&&Math.abs(w-t)<5)return
this.ax=w
C.e0u(F.b.aC(q.a,o.length),u,w,p)},
bR1(){return this.aLD(!1)},
Tx(d){return this.bVw(d)},
bVw(d){var w=0,v=D.m(x.H),u=this,t,s
var $async$Tx=D.i(function(e,f){if(e===1)return D.j(f,v)
for(;;)switch(w){case 0:s=u.a.c
u.at="lei-seca-"+s.a+"-artigo-"+d.a
t=u.c
t.toString
w=2
return D.b(C.b7g(t,d,s),$async$Tx)
case 2:return D.k(null,v)}})
return D.l($async$Tx,v)},
bEo(d){var w=null,v=this.c
v.toString
D.dI(A1.nt,w,new C.ciP(this,d),w,v,!0,!0,!0,S.dL,w,w,!1,!1,x.H)},
A(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.a.c,i=l.f,h=i.length,g=new D.V(i,l.gaBm(),D.a2(i).i("V<1>")).gD(0)
i=l.f
w=new D.V(i,new C.cj6(j),D.a2(i).i("V<1>")).gD(0)
i=h===0
v=i?0:g/h
u=l.a.d
t=D.aP(D.v(k,k,F.h,k,k,new D.t(U.dT,k,k,D.r(999),k,k,F.l),k,5,k,k,k,k,k,44),k,k,k)
s=""+h
r=""+g
q=x.p
p=j.a
o=x.O
n=D.F(D.a([D.a1(D.x(D.a([D.d(j.b,k,k,k,k,k,Aw.Je,k,k,k),F.cz,D.d(s+" artigos \xb7 "+w+" com \xe1udio \xb7 "+r+" conclu\xeddos",k,k,k,k,k,P.fa,k,k,k)],q),F.n,k,F.d,F.e,0,F.j),1),D.bd(k,F.la,k,k,Ao.eK,k,new D.z("fechar-folha-artigos-"+p,o),new C.cj7(d),k,k,k,"Fechar",k)],q),F.i,k,F.d,F.e,0,k)
s=i?"Carregando os artigos desta lei":r+" de "+s+" artigos conclu\xeddos"
r=j.f
i=i?k:F.k.a6(v*100)
s=Ae.ZS(new D.z("progresso-folha-lei-seca-"+p,o),r,v,k,i,s)
i=N.ur(new D.z("lei-seca-audio-busca-"+p,o),k,l.d,r,"Buscar artigo em "+j.c,l.e,new C.cj8(l),k)
m=l.Q
if(m==null)m="todos"
return D.cp(!0,Q.oc(k,u,k,k,D.a([new Q.dm(new D.B(A.b6F,D.x(D.a([t,F.a8,n,F.z,s,F.a8,i,F.z,new D.hh(new A7.Em(m,r,new C.cj9(l),R.aeI,"folha-lei-seca",k),new D.z("alternancia-folha-lei-seca-"+p,o)),F.a8],q),F.n,k,F.d,F.e,0,F.j),k),k),l.bEt()],q)),F.W,!1)},
bEt(){var w,v,u,t=this,s=null
if(t.x)return new D.iJ(E.uE,new Q.dm(new N.qZ(8,new D.z("lei-seca-esqueleto-artigos-"+t.a.c.a,x.O)),s),s)
if(t.y)return Y.a_L(D.aP(D.x(D.a([F.ER,F.z,A.emd,F.a8,D.cK(F.cM,s,t.gbEs(),s)],x.p),F.i,s,F.d,F.F,0,F.j),s,s,s),!1)
w=t.gaH2()
if(w.length===0){v=t.Q
switch(v==null?"todos":v){case"concluidos":v="Nenhum artigo conclu\xeddo ainda nesta lei. Ou\xe7a at\xe9 o fim e ele aparece aqui."
break
case"favoritos":v="Nenhum favorito ainda. Toque no marcador de um artigo para ele aparecer aqui."
break
default:v="Nenhum artigo encontrado nesta lei."
break}return Y.a_L(D.aP(new D.B(F.c7,D.d(v,s,s,s,s,s,F.bQ,F.I,s,s),s),s,s,s),!1)}u=D.bV(w,0,D.cu(t.w,"count",x.S),D.a2(w).c).bv(0)
return new D.iJ(E.uE,A5.KN(new C.ciZ(t,u),u.length,s,new C.cj_()),s)}}
C.UC.prototype={
J(){return new C.b0a(new D.cq(F.aX,$.aA()))},
gaq(){return this.d}}
C.b0a.prototype={
m(){var w=this.d
w.a4$=$.aA()
w.Y$=0
this.Z()},
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=C.epY(F.b.q(n.e)),k=n.a
if(l.length===0)w=k.w
else{k=k.w
v=D.a2(k).i("V<1>")
w=D.I(new D.V(k,new C.cVU(l),v),v.i("L.E"))}k=n.a
v=k.c
u=x.O
t=x.p
k=D.a([new D.dV(new C.cVV(d),"Voltar",new D.z("voltar-tela-atalho-"+v,u)),F.U,D.am(k.f,k.r,m,m,m,28),F.ah,D.a1(D.d(k.d,m,1,F.x,m,m,F.km,m,m,m),1)],t)
s=n.a.w.length
if(s!==0)k.push(D.d(""+w.length+" de "+s,m,m,m,m,m,E.UR,m,m,m))
k=D.F(k,F.i,m,F.d,F.e,0,m)
s=n.a
r=D.d(s.e,m,m,m,m,m,Aj.AP,m,m,m)
q=s.c
p=s.d
o=n.e.length===0?m:D.bd(m,m,m,m,At.EW,m,new D.z("limpar-busca-tela-atalho-"+q,u),new C.cVD(n),m,m,m,"Limpar busca",m)
q=D.d5(m,F.u,!1,m,!0,F.t,m,D.d7(),n.d,m,m,m,m,m,2,D.en(m,new D.cb(4,D.r(16),F.A),m,m,m,m,m,m,!0,new D.cb(4,D.r(16),F.A),m,m,m,m,m,F.y,!0,m,m,m,m,new D.cb(4,D.r(16),new D.av(s.r,1,F.D,-1)),m,m,m,m,m,m,m,m,F.bQ,"Buscar em "+p,m,m,m,m,m,m,m,m,m,m,!0,!0,!1,m,As.Pn,m,m,m,m,m,m,o,m,m,m,m,m,m),F.E,!0,m,m,!0,m,!1,m,F.aT,m,m,m,new D.z("busca-tela-atalho-"+q,u),m,m,m,m,m,1,m,m,!1,"\u2022",m,new C.cVE(n),m,m,m,!1,m,m,!1,m,!0,m,F.ao,m,m,m,m,m,m,m,m,m,m,m,F.bu,!0,F.ag,m,F.b0,m,F.kj,m,m)
s=w.length
if(s===0){s=n.a
if(s.w.length===0){s=s.x
if(s.length===0)s="Nada aqui ainda."}else s='Nada encontrado para "'+F.b.q(n.e)+'" em '+s.d+". Limpe a busca para ver tudo."
s=new D.B(O.yu,D.d(s,m,m,m,m,m,A9.Jh,F.I,m,m),m)}else s=D.jO(!0,m,m,new C.cVF(n,w),s,m,m,m,O.yt,m,m,F.B)
return D.bD(m,F.L,D.cp(!0,D.aP(new D.b6(F.i8,D.x(D.a([new D.B(O.uF,k,m),new D.B(O.uH,r,m),new D.B(O.uG,q,m),D.a1(s,1)],t),F.n,m,F.d,F.e,0,F.j),m),m,m,m),F.W,!0),m,m,new D.z("tela-atalho-aprenda-audio-"+v,u))}}
C.wq.prototype={
gaq3(){var w=this.r
if(w<=0)w=this.w?1:0
else w=F.k.K(this.f/w,0,1)
return w}}
C.XG.prototype={
gc6A(){var w,v,u,t,s=D.as(x.N)
for(w=this.a,v=w.length,u=0;u<w.length;w.length===v||(0,D.J)(w),++u){t=w[u]
if(t.c)s.E(0,t.a+"-Art. "+t.b)}return s},
gabV(){var w,v,u,t,s=D.a([],x.u)
for(w=this.a,v=w.length,u=0;u<w.length;w.length===v||(0,D.J)(w),++u){t=w[u]
if(t.e!=null&&t.d>0)s.push(t)}return s},
gchn(){return F.c.c1(this.a,0,new C.bkN())},
gaWx(){var w=this.gabV()
return new D.ab(w,new C.bkM(),D.a2(w).i("ab<1,c>")).di(0).a}}
C.I7.prototype={}
var z=a.updateTypes(["C(k3)","C(pL)","p(k3,k3)","UQ(A)","~()","pL(+(pL,C))","p(pL,pL)","~(c)","p(p,k3)","k3()","TE(A,l3)","aa<~>()","ny(A,p)","UC(A)","C(eI)","p(p,wq)","c(wq)"])
C.dTk.prototype={
$1(d){var w=D.U("^\\d+",!0,!1,!1,!1).br(d)
w=w==null?null:w.b[0]
w=D.bb(w==null?"":w,null)
return w==null?0:w},
$S:93}
C.dTl.prototype={
$1(d){return F.b.cD(d,D.U("^\\d+",!0,!1,!1,!1),"")},
$S:7}
C.dTi.prototype={
$1(d){return d.a},
$S:z+5}
C.dTj.prototype={
$2(d,e){var w=this.a,v=d.a,u=e.a,t=J.qN(w.$1(v),w.$1(u))
if(t!==0)w=t
else{w=this.b
u=J.qN(w.$1(v),w.$1(u))
w=u}return w},
$S:z+6}
C.dgr.prototype={
$1(d){var w=this.a
if(w.c!=null)w.Zv()},
$S:4}
C.dgb.prototype={
$0(){var w=this.a,v=this.b,u=D.N(v).i("bs<2>")
v=D.I(new D.bs(v,u),u.i("L.E"))
w.w=v
w.x=!1},
$S:0}
C.dgd.prototype={
$1(d){var w=d.a,v=A.Ro.h(0,w)
w=v==null?w:v
return w===this.a},
$S:z+0}
C.dgc.prototype={
$1(d){return d.w===this.a},
$S:z+0}
C.dg7.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.dg8.prototype={
$0(){var w=this.a
w.z=L.bi
w.Q=!1},
$S:0}
C.dg9.prototype={
$0(){return this.a.Q=!0},
$S:0}
C.dga.prototype={
$0(){var w=0,v=D.m(x.H),u,t=this,s,r,q
var $async$$0=D.i(function(d,e){if(d===1)return D.j(e,v)
for(;;)switch(w){case 0:s=t.b
w=3
return D.b(C.dU4(s),$async$$0)
case 3:r=e
q=t.a
if(q.c==null||q.r!==s){w=1
break}q.l(new C.dg6(q,r))
case 1:return D.k(u,v)}})
return D.l($async$$0,v)},
$S:3}
C.dg6.prototype={
$0(){var w=this.a
w.z=this.b
w.Q=!1},
$S:0}
C.dg3.prototype={
$1(d){return d.w===this.a},
$S:z+0}
C.dg4.prototype={
$2(d,e){var w=F.m.ad(e.e,d.e)
return w!==0?w:F.b.ad(d.b,e.b)},
$S:z+2}
C.dg5.prototype={
$1(d){return new C.UQ(this.a,this.b,null)},
$S:z+3}
C.dfX.prototype={
$2(d,e){return d+e.y},
$S:z+8}
C.dfY.prototype={
$0(){return this.a.mv("recentes")},
$S:0}
C.dfZ.prototype={
$0(){return this.a.mv("favoritos")},
$S:0}
C.dg_.prototype={
$0(){var w=this.a,v=F.c.eT(w.gaJP(),new C.dfV(),new C.dfW())
w=w.c
w.toString
return C.a4K(w,null,null,null,v)},
$S:0}
C.dfV.prototype={
$1(d){return d.a==="cp"},
$S:z+0}
C.dfW.prototype={
$0(){return A.a5P},
$S:z+9}
C.dg0.prototype={
$0(){var w=this.a,v=w.pp(F.c.gN(this.b.split("-Art. ")))
if(v!=null){w=w.c
w.toString
C.a4K(w,null,null,null,v)}},
$S:0}
C.dg1.prototype={
$0(){var w=this.a,v=w.pp(this.b.a)
if(v!=null){w=w.c
w.toString
C.a4K(w,null,null,null,v)}},
$S:0}
C.dg2.prototype={
$0(){var w=this.a,v=w.pp(this.b.a[3])
if(v!=null){w=w.c
w.toString
C.a4K(w,null,null,null,v)}},
$S:0}
C.dgh.prototype={
$1(d){var w=this.a
return F.b.k(d.b.toLowerCase(),w)||F.b.k(d.c.toLowerCase(),w)||F.b.k(d.d.toLowerCase(),w)||F.b.k(d.w.toLowerCase(),w)},
$S:z+0}
C.dgj.prototype={
$0(){return this.a.mv("alta")},
$S:0}
C.dgk.prototype={
$0(){return this.a.mv("favoritos")},
$S:0}
C.dgl.prototype={
$0(){return this.a.mv("recentes")},
$S:0}
C.dgi.prototype={
$0(){return this.a.mv("desempenho")},
$S:0}
C.dgm.prototype={
$0(){return this.a.a5K(this.b)},
$S:0}
C.dgn.prototype={
$1(d){var w=this.a,v=w.gaJP(),u=new D.V(v,new C.dgg(d),D.a2(v).i("V<1>"))
if(!u.gae(0)){v=u.gN(0)
w=w.c
w.toString
C.a4K(w,null,null,null,v)}},
$S:382}
C.dgg.prototype={
$1(d){return d.c===this.a.a},
$S:z+0}
C.dgp.prototype={
$0(){return D.af(this.b,!1).al(D.bn(new C.dgf(this.a),null,x.z))},
$S:0}
C.dgf.prototype={
$1(d){var w=this.a.w
if(w.length===0)w=A.mE
w=D.I(w,x.k)
F.c.bh(w,new C.dge())
return new C.UQ("Todas as leis",w,null)},
$S:z+3}
C.dge.prototype={
$2(d,e){var w=F.m.ad(e.e,d.e)
return w!==0?w:F.b.ad(d.b,e.b)},
$S:z+2}
C.dgo.prototype={
$1(d){return this.a.bEn(d.a)},
$S:232}
C.dgq.prototype={
$0(){var w=this.a
return Aq.Ae(w.f,w.e)},
$S:0}
C.djJ.prototype={
$0(){return D.af(this.a,!1).dd()},
$S:0}
C.csX.prototype={
$0(){return C.a4K(this.b,null,null,null,this.a.c)},
$S:0}
C.dQw.prototype={
$2(d,e){var w=this.a,v=w.a
return w.a=D.a5(v,d,e)},
$S:33}
C.e2a.prototype={
$0(){var w=0,v=D.m(x.P),u,t=this,s,r,q
var $async$$0=D.i(function(d,e){if(d===1)return D.j(e,v)
for(;;)switch(w){case 0:r=t.a
w=3
return D.b(C.b61(t.b.a,r.a),$async$$0)
case 3:q=e
if(q==null){w=1
break}s=D.eW(C.e9I(D.a([q],x.t)))
if(s==null){w=1
break}t.c.c_L(C.ep6(r,s))
case 1:return D.k(u,v)}})
return D.l($async$$0,v)},
$S:28}
C.dSj.prototype={
$1(d){var w=this,v=w.a
return D.Xs(new C.dSi(v,w.b,w.c,w.d),!1,0.92,new D.z("folha-artigos-lei-seca-"+v.a,x.O),0.96,0.55)},
$S:192}
C.dSi.prototype={
$2(d,e){var w=this
return new C.TE(w.a,e,w.b,w.c,w.d,null)},
$S:z+10}
C.ciT.prototype={
$0(){return this.a.z=this.b},
$S:0}
C.ciU.prototype={
$0(){var w,v,u,t,s,r,q
for(w=J.ag(this.b),v=this.a,u=x.N,t=x.F;w.t();){s=w.gC(w)
r=v.as
if(r==null)r=v.as=D.K(u,t)
q=s.b
r.n(0,q,s)
if(s.c)v.z.E(0,s.a+"-Art. "+q)}},
$S:0}
C.ciQ.prototype={
$0(){return this.a.z=this.b},
$S:0}
C.ciS.prototype={
$0(){var w=this.a
return w.w=F.m.K(w.w+50,0,this.b)},
$S:0}
C.ciV.prototype={
$0(){var w=this.a
w.x=!0
w.y=!1},
$S:0}
C.ciW.prototype={
$0(){var w=this.b,v=C.e9I(this.a.a)
w.f=v
w.x=!1
w.y=v.length===0
w.w=50},
$S:0}
C.cj0.prototype={
$1(d){var w=D.U("^\\d+",!0,!1,!1,!1).br(F.b.q(d.a))
w=w==null?null:w.b[0]
return D.bb(w==null?"":w,null)===this.a},
$S:z+1}
C.cj1.prototype={
$1(d){var w,v,u,t=D.U("^\\d+",!0,!1,!1,!1).br(F.b.q(d.a))
t=t==null?null:t.b[0]
w=D.bb(t==null?"":t,null)
t=!1
if(w!=null){v=this.a.a
u=v.f
u.toString
if(w>=u){t=v.r
t.toString
t=w<=t}}return t},
$S:z+1}
C.cj2.prototype={
$1(d){var w=d.a,v=this.a
return F.b.k(C.b5m("Art. "+w),v)||F.b.k(C.b5m(w),v)||F.b.k(C.b5m(d.b),v)||F.b.k(C.b5m(d.c),v)},
$S:z+1}
C.cj3.prototype={
$1(d){var w=this.a
return w.z.k(0,w.a.c.a+"-"+("Art. "+d.a))},
$S:z+1}
C.ciR.prototype={
$0(){var w,v,u,t=this,s=t.a,r=s.ga4c(),q=t.b
s=s.a.c
w=t.c
v=w==null
u=v?null:w.c
w=v?null:w.d
if(w==null)w=1
r.n(0,q,new C.wq(s.a,q,u===!0,w,new D.aN(Date.now(),0,!1),t.d,t.e,t.f))},
$S:0}
C.ciP.prototype={
$1(d){var w=null,v=this.b,u="Art. "+v.a,t=this.a,s=x.p,r=D.a([D.aP(D.v(w,w,F.h,w,w,new D.t(U.dT,w,w,D.r(999),w,w,F.l),w,5,w,w,w,w,w,44),w,w,w),F.J,D.d(u+" \xb7 "+t.a.c.c,w,w,w,w,w,Am.cJ,w,w,w)],s),q=v.b
if(q.length!==0)F.c.v(r,D.a([F.aa,D.d(q,w,w,w,w,w,D.ae(w,w,t.a.c.f,w,w,w,w,w,w,w,w,12.5,w,w,F.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],s))
r.push(F.z)
r.push(new D.bR(1,F.ap,D.dp(D.d(v.c,w,w,w,w,w,E.UZ,w,w,w),w,F.E,w,w,w,w,!1,F.B),w))
r.push(F.by)
if(C.b5Q(t.a.c,v)){q=t.a.c
F.c.v(r,D.a([Al.dd(A.bth,new D.z("lei-seca-audio-ouvir-"+q.a+"-"+u,x.O),A.euL,new C.ciO(t,d,v),D.c_(q.f,w,w,w,w,F.f,w,R.wl,w,w,new D.bl(D.r(14),F.A),w,w,w)),F.z],s))}if(!C.b5Q(t.a.c,v)){v=t.a.c.f.j(0.14)
u=D.r(14)
r.push(D.v(w,D.F(D.a([D.am(F.d1,t.a.c.f,w,w,w,20),F.ah,A.baY],s),F.i,w,F.d,F.e,0,w),F.h,w,w,new D.t(v,w,w,u,w,w,F.l),w,w,w,w,F.hy,w,w,w))}return D.cp(!0,new D.B(E.Nt,D.x(r,F.n,w,F.d,F.F,0,F.j),w),F.W,!0)},
$S:51}
C.ciO.prototype={
$0(){var w=0,v=D.m(x.H),u=this
var $async$$0=D.i(function(d,e){if(d===1)return D.j(e,v)
for(;;)switch(w){case 0:D.af(u.b,!1).cb()
w=2
return D.b(u.a.Tx(u.c),$async$$0)
case 2:return D.k(null,v)}})
return D.l($async$$0,v)},
$S:3}
C.cj6.prototype={
$1(d){return C.b5Q(this.a,d)},
$S:z+1}
C.cj7.prototype={
$0(){return D.af(this.a,!1).dd()},
$S:0}
C.cj8.prototype={
$1(d){var w=this.a
return w.l(new C.cj5(w,d))},
$S:2}
C.cj5.prototype={
$0(){var w=this.a
w.r=this.b
w.w=50},
$S:0}
C.cj9.prototype={
$1(d){var w=this.a
return w.l(new C.cj4(w,d))},
$S:2}
C.cj4.prototype={
$0(){var w=this.a
w.Q=this.b
w.w=50},
$S:0}
C.cj_.prototype={
$2(d,e){return F.a_},
$S:11}
C.ciZ.prototype={
$2(d,e){var w,v,u,t,s,r,q=null,p=this.b[e],o=this.a,n=p.a,m=o.ga4c().h(0,n),l=m==null,k=l?q:m.w,j=k===!0
if(!j){k=l?q:m.d
if((k==null?0:k)<=0){l=l?q:m.f
l=(l==null?0:l)>0
w=l}else w=!0}else w=!1
v=C.b5Q(o.a.c,p)
if(j)u="Conclu\xeddo"
else if(w){l="Escutando, "+F.k.a6(m.gaq3()*100)+" por cento"
u=l}else{l=v?"N\xe3o escutado, toque para ouvir":"\xc1udio em produ\xe7\xe3o"
u=l}l=o.a.c
k="Art. "+n
t=D.a([],x.s)
s=p.b
if(s.length!==0)t.push(s)
t.push(u)
t.push(B.b73(o.a.c.e).a)
s=p.c
if(s.length!==0)t.push(s)
t=F.c.a5(t," \xb7 ")
s=o.a.c
r=w&&m.gaq3()>0?m.gaq3():q
return N.p5(56,q,new D.z("lei-seca-audio-artigo-"+l.a+"-"+n,x.O),j,s.f,v,o.z.k(0,o.a.c.a+"-"+k),q,new C.ciX(o,p),new C.ciY(o,v,p),r,q,t,k,q)},
$S:z+12}
C.ciY.prototype={
$0(){var w=this.a,v=this.c
return this.b?w.Tx(v):w.bEo(v)},
$S:0}
C.ciX.prototype={
$0(){return this.a.Rl(this.b)},
$S:0}
C.dMt.prototype={
$1(d){var w=this
return new C.UC(w.a,w.b,w.c,w.d,w.e,w.f,w.r,null)},
$S:z+13}
C.cVU.prototype={
$1(d){return F.b.k(C.epY(d.a+" "+d.b),this.a)},
$S:z+14}
C.cVV.prototype={
$0(){return D.af(this.a,!1).dd()},
$S:0}
C.cVE.prototype={
$1(d){var w=this.a
return w.l(new C.cVv(w,d))},
$S:2}
C.cVv.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.cVD.prototype={
$0(){var w=this.a
w.d.cm(0,F.bO)
w.l(new C.cVw(w))},
$S:0}
C.cVw.prototype={
$0(){return this.a.e=""},
$S:0}
C.cVF.prototype={
$2(d,e){var w,v=null,u=this.b[e],t=D.r(16),s=D.r(16),r=u.e==null,q=r?v:new C.cVu(d,u),p=u.d
if(p==null)p=this.a.a.r
w=x.p
w=D.a([D.am(u.c,p,v,v,v,26),F.U,D.a1(D.x(D.a([D.d(u.a,v,v,v,v,v,Ax.tq,v,v,v),F.aO,D.d(u.b,v,v,v,v,v,Ap.UH,v,v,v)],w),F.n,v,F.d,F.e,0,F.j),1)],w)
if(!r)w.push(X.iT)
return new D.B(F.bm,D.b3(!1,F.H,!0,t,D.aG(!1,s,!0,new D.B(F.bb,D.F(w,F.i,v,F.d,F.e,0,v),v),v,!0,v,v,v,v,v,v,v,v,v,v,v,q,v,v,v,v,v,v,v),F.h,F.y,0,v,v,v,v,v,F.T),v)},
$S:85}
C.cVu.prototype={
$0(){D.af(this.a,!1).cb()
this.b.e.$0()},
$S:0}
C.bkN.prototype={
$2(d,e){return d+e.d},
$S:z+15}
C.bkM.prototype={
$1(d){return d.a},
$S:z+16};(function installTearOffs(){var w=a._instance_1u,v=a._instance_0u
w(C.apJ.prototype,"gbEp","bEq",7)
var u
v(u=C.akk.prototype,"gaH0","bEr",4)
v(u,"gbEs","IG",11)
w(u,"gaBm","boF",1)
v(u,"gay_","bgK",4)})();(function inheritance(){var w=a.inheritMany
w(D.T,[C.k3,C.pL,C.wq,C.XG,C.I7])
w(D.bA,[C.dTk,C.dTl,C.dTi,C.dgr,C.dgd,C.dgc,C.dg3,C.dg5,C.dfV,C.dgh,C.dgn,C.dgg,C.dgf,C.dgo,C.dSj,C.cj0,C.cj1,C.cj2,C.cj3,C.ciP,C.cj6,C.cj8,C.cj9,C.dMt,C.cVU,C.cVE,C.bkM])
w(D.co,[C.dTj,C.dg4,C.dfX,C.dge,C.dQw,C.dSi,C.cj_,C.ciZ,C.cVF,C.bkN])
w(D.Q,[C.Lv,C.TE,C.UC])
w(D.Z,[C.apJ,C.akk,C.b0a])
w(D.c7,[C.dgb,C.dg7,C.dg8,C.dg9,C.dga,C.dg6,C.dfY,C.dfZ,C.dg_,C.dfW,C.dg0,C.dg1,C.dg2,C.dgj,C.dgk,C.dgl,C.dgi,C.dgm,C.dgp,C.dgq,C.djJ,C.csX,C.e2a,C.ciT,C.ciU,C.ciQ,C.ciS,C.ciV,C.ciW,C.ciR,C.ciO,C.cj7,C.cj5,C.cj4,C.ciY,C.ciX,C.cVV,C.cVv,C.cVD,C.cVw,C.cVu])
w(D.R,[C.UQ,C.alx,C.aTh])})()
D.bm(b.typeUniverse,JSON.parse('{"UQ":{"R":[],"h":[]},"TE":{"Q":[],"h":[]},"UC":{"Q":[],"h":[]},"Lv":{"Q":[],"h":[]},"apJ":{"Z":["Lv"]},"alx":{"R":[],"h":[]},"aTh":{"R":[],"h":[]},"akk":{"Z":["TE"]},"b0a":{"Z":["UC"]}}'))
var y={r:"Agora ensine de volta, como se explicasse para um amigo.",g:"Agora pause na sua cabe\xe7a e responda sem olhar.",O:"Compare os dois lados para nunca confundir.",N:"Cuidado com as trocas que a prova adora fazer.",n:"Duas perguntas, nessa ordem, resolvem o artigo inteiro.",W:"Leia comigo o texto da lei, palavra por palavra.",i:"Na pr\xf3xima, a gente continua a partir daqui.",L:"N\xe3o h\xe1 crime sem lei anterior que o defina.",p:"Quando cair um caso, percorra este caminho comigo.",e:"Se a resposta for sim, fa\xe7a a segunda pergunta.",q:"Se voc\xea acertou as tr\xeas, o artigo j\xe1 \xe9 seu.",k:"Se voc\xea consegue explicar assim, sem ler, voc\xea aprendeu de verdade.",I:"Vamos resolver um exemplo, passo a passo.",z:"slug,artigo,favorito,plays,ultimo_play_em,posicao_segundos,duracao_segundos,concluido"}
var x=(function rtii(){var w=D.G
return{G:w("pL"),M:w("c5<c>"),b:w("XG"),V:w("dx<p,pu>"),F:w("wq"),o:w("o<pL>"),v:w("o<jl>"),I:w("o<Y>"),U:w("o<jN>"),Y:w("o<eI>"),u:w("o<wq>"),m:w("o<k3>"),E:w("o<O<c>>"),t:w("o<X<c,@>>"),W:w("o<+artigo,ouvintes,plays,slug(c,p,p,c)>"),s:w("o<c>"),R:w("o<ij>"),p:w("o<h>"),k:w("k3"),x:w("O<wq>"),D:w("O<X<c,@>>"),j:w("O<@>"),f:w("X<@,@>"),w:w("dc"),P:w("bN"),K:w("T"),q:w("+(pL,C)"),N:w("c"),X:w("pu"),O:w("z<c>"),y:w("C"),z:w("@"),S:w("p"),g:w("O<@>?"),h:w("X<c,@>?"),H:w("~")}})();(function constants(){var w=a.makeConstList
A.b6F=new D.P(16,10,16,0)
A.flT=new D.z("lei-seca-esqueleto-busca-artigos",x.O)
A.b9V=new N.qZ(4,A.flT)
A.FU=w([],x.u)
A.Qz=w([],x.W)
A.ba1=new C.XG(A.FU,A.Qz,!0)
A.ba2=new C.XG(A.FU,A.Qz,!1)
A.ejn=new D.H("Audioaula deste artigo em produ\xe7\xe3o. Ela aparece aqui assim que o \xe1udio ficar pronto.",null,Ak.ayl,null,null,null,null,null,null,null,null)
A.baY=new D.aQ(1,F.P,A.ejn,null)
A.bth=new D.a7(Au.mt,null,null,null,null,null)
A.a5P=new C.k3("cp","C\xf3digo Penal","CP","Crimes e penas, Decreto-Lei n\xba 2.848/1940",3,F.cw,F.ck,"C\xf3digos",0,429)
A.chf=w([F.a5D,F.a5A,F.a5E,F.a5y,F.a5C,F.a5F,F.a5G,F.a5B,F.a5z,Ag.a5H],x.U)
A.cAC=w([],x.m)
A.cD_=w(["cf88","cpc","cc","clt","cp","cpp","ctn","cdc"],x.s)
A.bV_=new C.k3("cf88","Constitui\xe7\xe3o Federal","CF/88","A lei maior, direitos e garantias fundamentais",3,F.bZ,F.eg,"C\xf3digos",0,3)
A.bUY=new C.k3("cpc","C\xf3digo de Processo Civil","CPC","O processo civil do come\xe7o ao fim",3,F.cq,F.bW,"C\xf3digos",0,3)
A.bV2=new C.k3("cpp","C\xf3digo de Processo Penal","CPP","Inqu\xe9rito, a\xe7\xe3o penal e julgamento",3,F.fe,F.c8,"C\xf3digos",0,3)
A.bV3=new C.k3("cc","C\xf3digo Civil","CC","Contratos, fam\xedlia, bens e obriga\xe7\xf5es",2,F.ar,A2.rr,"C\xf3digos",0,3)
A.bV1=new C.k3("clt","CLT","CLT","Consolida\xe7\xe3o das Leis do Trabalho",2,An.bF,F.il,"C\xf3digos",0,3)
A.bV5=new C.k3("cdc","C\xf3digo de Defesa do Consumidor","CDC","Direitos de quem compra e deveres de quem vende",2,F.m4,A6.P3,"C\xf3digos",0,3)
A.bUZ=new C.k3("ctn","C\xf3digo Tribut\xe1rio Nacional","CTN","Impostos, taxas e contribui\xe7\xf5es",2,Av.ib,Ad.pm,"C\xf3digos",0,3)
A.bV4=new C.k3("eoab","Estatuto da OAB","EOAB","A lei da advocacia, Lei n\xba 8.906/1994",2,F.o,F.co,"OAB",0,0)
A.bV0=new C.k3("eca","Estatuto da Crian\xe7a e do Adolescente","ECA","Prote\xe7\xe3o integral de crian\xe7as e adolescentes",1,Af.qz,F.Ex,"Estatutos",0,0)
A.mE=w([A.bV_,A.a5P,A.bUY,A.bV2,A.bV3,A.bV1,A.bV5,A.bUZ,A.bV4,A.bV0],x.m)
A.cQi=w(["C\xf3digos","Estatutos","Leis Penais","OAB","Ordin\xe1rias","Complementares","Decretos","Decretos-Leis","Leis Especiais","Medidas Provis\xf3rias"],x.s)
A.de_={cf:0,cf88:1,cc:2,cp:3,cpc:4,cpp:5,clt:6,cdc:7,ctn:8,ctb:9,ce:10,ca:11,cba:12,cbt:13,ccom:14,cdm:15,cpm:16,cppm:17,cflorestal:18,ccaca:19,cpesca:20,cpi:21,cdus:22}
A.am8=new D.a4(A.de_,[3,3,3,429,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],D.G("a4<c,p>"))
A.dgQ={cf:0,"estatuto-oab":1,"estatuto-eca":2}
A.Ro=new D.a4(A.dgQ,["cf88","eoab","eca"],D.G("a4<c,c>"))
A.dhz={"Art. 1":0,"Art. 2":1,"Art. 3":2,"Art. 4":3,"Art. 5":4}
A.a2V=new B.Y(0,0,0.64,"Abertura.",G.c2,null)
A.be5=new B.Y(0,0.64,5.09,"Pode algu\xe9m ser punido por algo que, quando fez, n\xe3o era crime?",G.b6,null)
A.blb=new B.Y(0,5.09,7.99,"Hoje \xe9 o artigo primeiro do C\xf3digo Penal.",G.c2,null)
A.bmh=new B.Y(0,7.99,11.46,"Ele \xe9 a porta de entrada de todo o Direito Penal.",E.w,null)
A.bgx=new B.Y(0,11.46,15.56,"E a resposta dele protege qualquer pessoa, inclusive voc\xea.",E.w,null)
A.bmC=new B.Y(1,15.56,17.2,"Uma cena da vida real.",G.b6,null)
A.bf5=new B.Y(1,17.2,21.08,"Imagine que hoje voc\xea faz algo totalmente permitido.",E.w,null)
A.bmj=new B.Y(1,21.08,25.34,"Ningu\xe9m reclama, nenhuma lei pro\xedbe, a vida segue normal.",E.w,null)
A.bio=new B.Y(1,25.34,29.14,"Um ano depois, surge uma lei nova proibindo aquilo.",E.w,null)
A.bnJ=new B.Y(1,29.14,31.38,"A\xed vem a pergunta que assusta.",E.w,null)
A.beB=new B.Y(1,31.38,35.49,"Voc\xea pode ser punido pelo que fez antes da lei existir?",E.w,null)
A.bp_=new B.Y(1,35.49,40.56,"Guarde essa cena, porque o artigo primeiro responde exatamente isso.",E.w,null)
A.bhe=new B.Y(2,40.56,41.75,"Texto oficial.",G.b6,null)
A.be0=new B.Y(2,41.75,45.83,y.W,I.jz,null)
A.bnm=new B.Y(2,45.83,49.48,y.L,I.jz,null)
A.biQ=new B.Y(2,49.48,52.79,"N\xe3o h\xe1 pena sem pr\xe9via comina\xe7\xe3o legal.",E.w,null)
A.bmF=new B.Y(2,52.79,55,"S\xe3o s\xf3 duas frases curtas.",E.w,null)
A.bgH=new B.Y(2,55,59.17,"Mas dentro delas moram duas prote\xe7\xf5es diferentes.",E.w,null)
A.bdQ=new B.Y(2,59.17,60.95,"Guarde tr\xeas palavras.",E.w,null)
A.bnH=new B.Y(2,60.95,62.06,"Lei anterior.",G.eH,null)
A.bgd=new B.Y(2,62.06,63.33,"Crime definido.",G.eH,null)
A.bim=new B.Y(2,63.33,64.52,"Pena prevista.",G.eH,null)
A.bp9=new B.Y(3,64.52,67.29,"A ideia central, em linguagem simples.",G.b6,null)
A.bf1=new B.Y(3,67.29,70.21,"Em palavras bem simples, funciona assim.",E.w,null)
A.bp7=new B.Y(3,70.21,73.42,"Primeiro a lei avisa, depois ela pode punir.",E.w,null)
A.bdR=new B.Y(3,73.42,78.39,"Ningu\xe9m pode ser surpreendido com um crime inventado depois do fato.",E.w,null)
A.bgg=new B.Y(3,78.39,82.84,"E ningu\xe9m pode receber uma pena que n\xe3o estava escrita antes.",E.w,null)
A.boN=new B.Y(3,82.84,88.6,"\xc9 o Estado dizendo, com anteced\xeancia, o que \xe9 proibido e qual \xe9 a consequ\xeancia.",E.w,null)
A.blx=new B.Y(3,88.6,92.4,"Sem esse aviso anterior, n\xe3o h\xe1 crime e n\xe3o h\xe1 pena.",E.w,null)
A.blf=new B.Y(4,92.4,94.4,"Uma analogia do dia a dia.",G.b6,null)
A.boh=new B.Y(4,94.4,96.93,"Pense num jogo de futebol de rua.",E.w,null)
A.bp1=new B.Y(4,96.93,100.93,"Antes da partida, combinam as regras com todo mundo.",E.w,null)
A.bk4=new B.Y(4,100.93,105.77,"Vale gol de m\xe3o? Pode empurrar? Todo mundo sabe antes de jogar.",E.w,null)
A.bkS=new B.Y(4,105.77,109.53,"Seria injusto inventar uma regra no meio do jogo.",E.w,null)
A.blL=new B.Y(4,109.53,113.37,"E punir quem fez algo que, at\xe9 ali, era permitido.",E.w,null)
A.bfS=new B.Y(4,113.37,115.6,"Com a lei penal \xe9 igualzinho.",E.w,null)
A.bi0=new B.Y(4,115.6,119.9,"A regra precisa existir e ser conhecida antes da jogada.",E.w,null)
A.boe=new B.Y(4,119.9,124.28,"Quem joga sem saber a regra n\xe3o pode ser expulso por ela.",E.w,null)
A.bnV=new B.Y(5,124.28,126.45,"Desmontando as duas metades.",G.b6,null)
A.bht=new B.Y(5,126.45,129.93,"Agora vamos separar as duas frases do artigo.",E.w,null)
A.beq=new B.Y(5,129.93,132.41,"A primeira metade fala do crime.",E.w,null)
A.blJ=new B.Y(5,132.41,135.74,y.L,E.w,null)
A.boD=new B.Y(5,135.74,140.39,"Definir \xe9 descrever a conduta proibida, com todas as letras.",E.w,null)
A.boK=new B.Y(5,140.39,144.8,"Se a lei n\xe3o descreveu antes, aquela conduta n\xe3o \xe9 crime.",E.w,null)
A.bod=new B.Y(5,144.8,147.12,"A segunda metade fala da pena.",E.w,null)
A.bn1=new B.Y(5,147.12,150.14,"N\xe3o h\xe1 pena sem pr\xe9via comina\xe7\xe3o legal.",E.w,null)
A.bos=new B.Y(5,150.14,153.94,"Comina\xe7\xe3o \xe9 a pena escrita na lei, antes do fato.",E.w,null)
A.bgA=new B.Y(5,153.94,158.5,"N\xe3o basta proibir, a lei tamb\xe9m precisa anunciar a puni\xe7\xe3o.",E.w,null)
A.be9=new B.Y(5,158.5,161.14,"Crime sem lei anterior n\xe3o existe.",E.w,null)
A.bkg=new B.Y(5,161.14,164.08,"Pena sem previs\xe3o anterior tamb\xe9m n\xe3o.",E.w,null)
A.bgQ=new B.Y(6,164.08,165.82,"Os termos, um por um.",G.b6,null)
A.bmO=new B.Y(6,165.82,168.81,"Vamos traduzir as palavras dif\xedceis.",E.w,null)
A.bk0=new B.Y(6,168.81,173.37,"Anterior quer dizer que a lei j\xe1 existia antes do fato.",E.w,null)
A.bmW=new B.Y(6,173.37,177.6,"Definir \xe9 dizer exatamente qual conduta \xe9 proibida.",E.w,null)
A.bka=new B.Y(6,177.6,181.67,"Comina\xe7\xe3o legal \xe9 a pena prevista na pr\xf3pria lei.",E.w,null)
A.bm1=new B.Y(6,181.67,185.57,"Pr\xe9via \xe9 antes, com anteced\xeancia, sem surpresa.",E.w,null)
A.bmu=new B.Y(6,185.57,189.46,"E fato \xe9 aquilo que a pessoa fez no mundo real.",E.w,null)
A.bnu=new B.Y(6,189.46,195.52,"Juntando tudo, a lei avisa a conduta e a pena, antes de qualquer puni\xe7\xe3o.",E.w,null)
A.bkl=new B.Y(7,195.52,197.97,"O caminho de decis\xe3o, sim ou n\xe3o.",G.b6,null)
A.bff=new B.Y(7,197.97,201.68,y.p,E.w,null)
A.be3=new B.Y(7,201.68,206.13,"Primeira pergunta, existia lei proibindo isso antes do fato?",E.w,null)
A.biK=new B.Y(7,206.13,209.61,"Se a resposta for n\xe3o, pare aqui, n\xe3o h\xe1 crime.",E.w,null)
A.beb=new B.Y(7,209.61,213.1,y.e,E.w,null)
A.bhX=new B.Y(7,213.1,216.37,"A pena j\xe1 estava escrita nessa lei anterior?",E.w,null)
A.bkx=new B.Y(7,216.37,219.93,"Se a resposta for n\xe3o, n\xe3o h\xe1 pena para aplicar.",E.w,null)
A.beL=new B.Y(7,219.93,224.6,"Se as duas respostas forem sim, a\xed sim pode haver crime e pena.",E.w,null)
A.bfr=new B.Y(7,224.6,228.68,y.n,E.w,null)
A.bj1=new B.Y(8,228.68,230.45,"Comparando lado a lado.",G.b6,null)
A.bfk=new B.Y(8,230.45,233.77,y.O,E.w,null)
A.bhD=new B.Y(8,233.77,239.1,"De um lado, o crime, que precisa de lei anterior definindo a conduta.",E.w,null)
A.be7=new B.Y(8,239.1,243.88,"Do outro lado, a pena, que precisa de previs\xe3o legal anterior.",E.w,null)
A.bnh=new B.Y(8,243.88,246.58,"Crime olha para o que a pessoa fez.",E.w,null)
A.bo8=new B.Y(8,246.58,250.44,"Pena olha para a consequ\xeancia que ela pode sofrer.",E.w,null)
A.bek=new B.Y(8,250.44,253.45,"Um protege contra a proibi\xe7\xe3o surpresa.",E.w,null)
A.bfe=new B.Y(8,253.45,256.69,"O outro protege contra a puni\xe7\xe3o surpresa.",E.w,null)
A.blS=new B.Y(8,256.69,261.4,"Os dois juntos formam a prote\xe7\xe3o completa do artigo primeiro.",E.w,null)
A.bhB=new B.Y(9,261.4,262.72,"Exemplo resolvido.",G.b6,null)
A.blX=new B.Y(9,262.72,265.71,y.I,E.w,null)
A.biI=new B.Y(9,265.71,269.15,"Em dois mil e vinte, uma conduta era permitida.",E.w,null)
A.blr=new B.Y(9,269.15,274.2,"Em dois mil e vinte e um, uma lei nova passou a proibir essa conduta.",E.w,null)
A.be4=new B.Y(9,274.2,278.36,"A pessoa fez a conduta em dois mil e vinte, antes da lei.",E.w,null)
A.bjI=new B.Y(9,278.36,281.95,"Pergunta um, existia lei anterior proibindo? N\xe3o.",E.w,null)
A.be2=new B.Y(9,281.95,285.16,"Ent\xe3o n\xe3o h\xe1 crime, e a hist\xf3ria acaba aqui.",E.w,null)
A.bn3=new B.Y(9,285.16,287.07,"Agora o exemplo contr\xe1rio.",E.w,null)
A.bnU=new B.Y(9,287.07,291.6,"A lei j\xe1 proibia e j\xe1 previa a pena desde dois mil e dezenove.",E.w,null)
A.bko=new B.Y(9,291.6,296.06,"A pessoa fez a conduta em dois mil e vinte, sabendo da regra.",E.w,null)
A.bk9=new B.Y(9,296.06,298.77,"Pergunta um, sim. Pergunta dois, sim.",E.w,null)
A.bgf=new B.Y(9,298.77,303.08,"Nesse caso, pode responder pelo crime e pela pena prevista.",E.w,null)
A.bnK=new B.Y(10,303.08,304.64,"Pegadinhas de prova.",G.b6,null)
A.bnq=new B.Y(10,304.64,308.23,y.N,E.w,null)
A.bo3=new B.Y(10,308.23,312.13,"Primeira pegadinha, trocar anterior por posterior.",E.w,null)
A.bgR=new B.Y(10,312.13,317.35,"Lei posterior criando crime para fato antigo, isso o artigo pro\xedbe.",E.w,null)
A.bmH=new B.Y(10,317.35,322.35,"Segunda pegadinha, dizer que basta a conduta ser errada ou feia.",E.w,null)
A.bhI=new B.Y(10,322.35,325.93,"Errado na moral n\xe3o \xe9 crime sem lei definindo.",E.w,null)
A.bgZ=new B.Y(10,325.93,330.3,"Terceira pegadinha, esquecer a segunda metade do artigo.",E.w,null)
A.blC=new B.Y(10,330.3,334.59,"Muita gente lembra do crime e esquece da pena prevista.",E.w,null)
A.bhu=new B.Y(10,334.59,339.74,"Quarta pegadinha, achar que costume ou decis\xe3o de juiz cria crime.",E.w,null)
A.bmY=new B.Y(10,339.74,343.64,"Crime s\xf3 nasce de lei, escrita e anterior ao fato.",E.w,null)
A.bp2=new B.Y(11,343.64,346.38,"Perguntas para responder de cabe\xe7a.",G.b6,null)
A.bhJ=new B.Y(11,346.38,350.05,y.g,E.w,null)
A.bhm=new B.Y(11,350.05,354.35,"Primeira pergunta, o que precisa existir antes do fato?",E.w,null)
A.bdP=new B.Y(11,354.35,358.18,"Resposta, uma lei definindo a conduta como crime.",E.w,null)
A.bjE=new B.Y(11,358.18,361.31,"Segunda pergunta, e para a pena existir?",E.w,null)
A.bfG=new B.Y(11,361.31,365.92,"Resposta, a pena precisa estar prevista nessa lei anterior.",E.w,null)
A.bn4=new B.Y(11,365.92,370.92,"Terceira pergunta, conduta feia, mas sem lei proibindo, \xe9 crime?",E.w,null)
A.bmD=new B.Y(11,370.92,374.44,"Resposta, n\xe3o, sem lei anterior n\xe3o h\xe1 crime.",E.w,null)
A.bj9=new B.Y(11,374.44,377.8,y.q,E.w,null)
A.boS=new B.Y(12,377.8,379.58,"Onde as pessoas travam.",G.b6,null)
A.bgJ=new B.Y(12,379.58,382.29,"Repare onde quase todo mundo trava.",E.w,null)
A.bkn=new B.Y(12,382.29,386.24,"Trava um, confundir lei anterior com lei mais nova.",E.w,null)
A.bdX=new B.Y(12,386.24,390.97,"Conserto, anterior \xe9 antes do fato, sempre olhando para tr\xe1s.",E.w,null)
A.bia=new B.Y(12,390.97,395.77,"Trava dois, achar que a pena pode ser inventada no julgamento.",E.w,null)
A.bkC=new B.Y(12,395.77,399.95,"Conserto, a pena j\xe1 vem escrita na lei, antes de tudo.",E.w,null)
A.bky=new B.Y(12,399.95,404.37,"Trava tr\xeas, decorar a frase sem entender as duas metades.",E.w,null)
A.bf_=new B.Y(12,404.37,409.4,"Conserto, crime de um lado, pena do outro, cada um com seu aviso.",E.w,null)
A.blT=new B.Y(13,409.4,410.56,"Ensine de volta.",G.b6,null)
A.bik=new B.Y(13,410.56,414.6,y.r,E.w,null)
A.bfu=new B.Y(13,414.6,418.93,"Diga com suas palavras, ningu\xe9m pode ser punido de surpresa.",E.w,null)
A.bhU=new B.Y(13,418.93,422.61,"Primeiro a lei avisa o que \xe9 crime e qual \xe9 a pena.",E.w,null)
A.bdY=new B.Y(13,422.61,426,"S\xf3 depois disso ela pode punir quem descumprir.",E.w,null)
A.bha=new B.Y(13,426,430.84,y.k,E.w,null)
A.bkd=new B.Y(14,430.84,431.84,"Para guardar.",G.b6,null)
A.bnR=new B.Y(14,431.84,434.75,"Para guardar, repita a f\xf3rmula comigo.",G.c2,null)
A.bih=new B.Y(14,434.75,437.74,"Lei anterior definindo, crime poss\xedvel.",G.c2,null)
A.bh0=new B.Y(14,437.74,440.66,"Pena prevista antes, puni\xe7\xe3o poss\xedvel.",G.c2,null)
A.bfD=new B.Y(14,440.66,443.8,"Sem aviso anterior, sem crime e sem pena.",G.c2,null)
A.bjj=new B.Y(14,443.8,446.72,"Primeiro a lei avisa, depois ela pune.",G.c2,null)
A.bi3=new B.Y(14,446.72,449.86,"Esse \xe9 o artigo primeiro do C\xf3digo Penal.",G.c2,null)
A.bfq=new B.Y(14,449.86,453.26,y.i,G.c2,null)
A.cWu=w([A.a2V,A.be5,A.blb,A.bmh,A.bgx,A.bmC,A.bf5,A.bmj,A.bio,A.bnJ,A.beB,A.bp_,A.bhe,A.be0,A.bnm,A.biQ,A.bmF,A.bgH,A.bdQ,A.bnH,A.bgd,A.bim,A.bp9,A.bf1,A.bp7,A.bdR,A.bgg,A.boN,A.blx,A.blf,A.boh,A.bp1,A.bk4,A.bkS,A.blL,A.bfS,A.bi0,A.boe,A.bnV,A.bht,A.beq,A.blJ,A.boD,A.boK,A.bod,A.bn1,A.bos,A.bgA,A.be9,A.bkg,A.bgQ,A.bmO,A.bk0,A.bmW,A.bka,A.bm1,A.bmu,A.bnu,A.bkl,A.bff,A.be3,A.biK,A.beb,A.bhX,A.bkx,A.beL,A.bfr,A.bj1,A.bfk,A.bhD,A.be7,A.bnh,A.bo8,A.bek,A.bfe,A.blS,A.bhB,A.blX,A.biI,A.blr,A.be4,A.bjI,A.be2,A.bn3,A.bnU,A.bko,A.bk9,A.bgf,A.bnK,A.bnq,A.bo3,A.bgR,A.bmH,A.bhI,A.bgZ,A.blC,A.bhu,A.bmY,A.bp2,A.bhJ,A.bhm,A.bdP,A.bjE,A.bfG,A.bn4,A.bmD,A.bj9,A.boS,A.bgJ,A.bkn,A.bdX,A.bia,A.bkC,A.bky,A.bf_,A.blT,A.bik,A.bfu,A.bhU,A.bdY,A.bha,A.bkd,A.bnR,A.bih,A.bh0,A.bfD,A.bjj,A.bi3,A.bfq],x.I)
A.cmj=w(["","O que precisa existir antes","Se faltar"],x.s)
A.cqa=w(["Crime","Lei anterior definindo a conduta","N\xe3o h\xe1 crime"],x.s)
A.c8f=w(["Pena","Pena prevista na lei anterior","N\xe3o h\xe1 pena"],x.s)
A.cp5=w([A.cqa,A.c8f],x.E)
A.dZO=new H.pu("Artigo 1\xba do CP, as duas prote\xe7\xf5es",A.cmj,A.cp5)
A.d7v=new D.dx([8,A.dZO],x.V)
A.cXZ=w(["O que precisa existir antes do fato para haver crime?","E para haver pena, o que precisa existir antes?","Conduta feia ou errada, mas sem lei proibindo, \xe9 crime?","Lei nova pode punir fato antigo?","Costume ou decis\xe3o de juiz cria crime?"],x.s)
A.czm=w(["Uma lei anterior definindo aquela conduta como crime, com todas as letras. Sem lei anterior, a conduta n\xe3o \xe9 crime.","A pena precisa estar prevista na lei anterior. N\xe3o basta proibir, a lei tamb\xe9m anuncia a puni\xe7\xe3o antes do fato.","N\xe3o. Errado na moral n\xe3o \xe9 crime sem lei definindo. Crime s\xf3 nasce de lei escrita e anterior.","N\xe3o. Lei posterior criando crime para fato antigo \xe9 exatamente o que o artigo primeiro pro\xedbe.","N\xe3o. Crime s\xf3 nasce de lei. Costume e decis\xe3o de juiz n\xe3o criam crime nem pena."],x.s)
A.e00=new H.ij("Anterior","Que j\xe1 existia antes do fato. A lei precisa ser mais velha que a conduta, nunca criada depois para punir o passado.")
A.e_N=new H.ij("Definir o crime","Descrever na lei, com todas as letras, qual conduta \xe9 proibida. Se a lei n\xe3o descreveu antes, aquela conduta n\xe3o \xe9 crime.")
A.e_Z=new H.ij("Comina\xe7\xe3o legal","A pena escrita na pr\xf3pria lei. Cominar \xe9 anunciar a puni\xe7\xe3o com anteced\xeancia, para ningu\xe9m ser punido de surpresa.")
A.e_Q=new H.ij("Pr\xe9via","Antes, com anteced\xeancia. A previs\xe3o da pena vem antes do fato, igual ao aviso da proibi\xe7\xe3o.")
A.e_T=new H.ij("Fato","Aquilo que a pessoa fez no mundo real, na data em que fez. \xc9 contra essa data que se confere se a lei j\xe1 existia.")
A.e07=new H.ij("Anterioridade da lei penal","O nome deste princ\xedpio, que \xe9 a ep\xedgrafe do artigo primeiro. A lei penal s\xf3 alcan\xe7a fatos posteriores a ela.")
A.cjL=w([A.e00,A.e_N,A.e_Z,A.e_Q,A.e_T,A.e07],x.R)
A.baa=new H.Eg("Sem lei anterior, n\xe3o h\xe1 crime nem pena","Ningu\xe9m pode ser punido por conduta que nenhuma lei anterior definia como crime, e nenhuma pena existe sem previs\xe3o legal pr\xe9via.","\xc9 o princ\xedpio da legalidade, na face da anterioridade. A lei precisa existir antes do fato, definindo o crime e cominando a pena. Lei nova que cria crime ou aumenta pena n\xe3o alcan\xe7a fato passado. A prote\xe7\xe3o vale para os dois lados: o fato proibido e a puni\xe7\xe3o aplicada.",A.cXZ,A.czm,"Crime de um lado, pena do outro, cada um com seu aviso anterior. Primeiro a lei avisa o que \xe9 proibido e qual \xe9 a consequ\xeancia, s\xf3 depois ela pode punir.","Lei anterior + conduta definida = crime\nLei anterior + pena prevista = pena","Se falta uma das duas, a conta n\xe3o fecha e n\xe3o h\xe1 puni\xe7\xe3o. As duas travas precisam estar de p\xe9 ao mesmo tempo.",M.a6U,A.cjL,"A mesma conduta, em datas diferentes","Imagine vender o produto X. Em janeiro ela ainda n\xe3o era crime. Em fevereiro, uma lei nova passa a defini-la como crime. Quem vendeu em janeiro n\xe3o pode ser punido pela lei de fevereiro, porque ela n\xe3o \xe9 anterior ao fato. Se a pessoa pratica a conduta depois que a lei j\xe1 est\xe1 vigente, a\xed sim pode responder pelo crime e pela pena previstos nela.")
A.aFL=new C.I7("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/lei-seca/cp-artigo-1-droll-barge.mp3",A.cWu,A.d7v,"Abertura. Pode algu\xe9m ser punido por algo que, quando fez, n\xe3o era crime? Hoje \xe9 o artigo primeiro do C\xf3digo Penal. Ele \xe9 a porta de entrada de todo o Direito Penal. E a resposta dele protege qualquer pessoa, inclusive voc\xea.\n\nUma cena da vida real. Imagine que hoje voc\xea faz algo totalmente permitido. Ningu\xe9m reclama, nenhuma lei pro\xedbe, a vida segue normal. Um ano depois, surge uma lei nova proibindo aquilo. A\xed vem a pergunta que assusta. Voc\xea pode ser punido pelo que fez antes da lei existir? Guarde essa cena, porque o artigo primeiro responde exatamente isso.\n\nTexto oficial. Leia comigo o texto da lei, palavra por palavra. N\xe3o h\xe1 crime sem lei anterior que o defina. N\xe3o h\xe1 pena sem pr\xe9via comina\xe7\xe3o legal. S\xe3o s\xf3 duas frases curtas. Mas dentro delas moram duas prote\xe7\xf5es diferentes. Guarde tr\xeas palavras. Lei anterior. Crime definido. Pena prevista.\n\nA ideia central, em linguagem simples. Em palavras bem simples, funciona assim. Primeiro a lei avisa, depois ela pode punir. Ningu\xe9m pode ser surpreendido com um crime inventado depois do fato. E ningu\xe9m pode receber uma pena que n\xe3o estava escrita antes. \xc9 o Estado dizendo, com anteced\xeancia, o que \xe9 proibido e qual \xe9 a consequ\xeancia. Sem esse aviso anterior, n\xe3o h\xe1 crime e n\xe3o h\xe1 pena.\n\nUma analogia do dia a dia. Pense num jogo de futebol de rua. Antes da partida, combinam as regras com todo mundo. Vale gol de m\xe3o? Pode empurrar? Todo mundo sabe antes de jogar. Seria injusto inventar uma regra no meio do jogo. E punir quem fez algo que, at\xe9 ali, era permitido. Com a lei penal \xe9 igualzinho. A regra precisa existir e ser conhecida antes da jogada. Quem joga sem saber a regra n\xe3o pode ser expulso por ela.\n\nDesmontando as duas metades. Agora vamos separar as duas frases do artigo. A primeira metade fala do crime. N\xe3o h\xe1 crime sem lei anterior que o defina. Definir \xe9 descrever a conduta proibida, com todas as letras. Se a lei n\xe3o descreveu antes, aquela conduta n\xe3o \xe9 crime. A segunda metade fala da pena. N\xe3o h\xe1 pena sem pr\xe9via comina\xe7\xe3o legal. Comina\xe7\xe3o \xe9 a pena escrita na lei, antes do fato. N\xe3o basta proibir, a lei tamb\xe9m precisa anunciar a puni\xe7\xe3o. Crime sem lei anterior n\xe3o existe. Pena sem previs\xe3o anterior tamb\xe9m n\xe3o.\n\nOs termos, um por um. Vamos traduzir as palavras dif\xedceis. Anterior quer dizer que a lei j\xe1 existia antes do fato. Definir \xe9 dizer exatamente qual conduta \xe9 proibida. Comina\xe7\xe3o legal \xe9 a pena prevista na pr\xf3pria lei. Pr\xe9via \xe9 antes, com anteced\xeancia, sem surpresa. E fato \xe9 aquilo que a pessoa fez no mundo real. Juntando tudo, a lei avisa a conduta e a pena, antes de qualquer puni\xe7\xe3o.\n\nO caminho de decis\xe3o, sim ou n\xe3o. Quando cair um caso, percorra este caminho comigo. Primeira pergunta, existia lei proibindo isso antes do fato? Se a resposta for n\xe3o, pare aqui, n\xe3o h\xe1 crime. Se a resposta for sim, fa\xe7a a segunda pergunta. A pena j\xe1 estava escrita nessa lei anterior? Se a resposta for n\xe3o, n\xe3o h\xe1 pena para aplicar. Se as duas respostas forem sim, a\xed sim pode haver crime e pena. Duas perguntas, nessa ordem, resolvem o artigo inteiro.\n\nComparando lado a lado. Compare os dois lados para nunca confundir. De um lado, o crime, que precisa de lei anterior definindo a conduta. Do outro lado, a pena, que precisa de previs\xe3o legal anterior. Crime olha para o que a pessoa fez. Pena olha para a consequ\xeancia que ela pode sofrer. Um protege contra a proibi\xe7\xe3o surpresa. O outro protege contra a puni\xe7\xe3o surpresa. Os dois juntos formam a prote\xe7\xe3o completa do artigo primeiro.\n\nExemplo resolvido. Vamos resolver um exemplo, passo a passo. Em dois mil e vinte, uma conduta era permitida. Em dois mil e vinte e um, uma lei nova passou a proibir essa conduta. A pessoa fez a conduta em dois mil e vinte, antes da lei. Pergunta um, existia lei anterior proibindo? N\xe3o. Ent\xe3o n\xe3o h\xe1 crime, e a hist\xf3ria acaba aqui. Agora o exemplo contr\xe1rio. A lei j\xe1 proibia e j\xe1 previa a pena desde dois mil e dezenove. A pessoa fez a conduta em dois mil e vinte, sabendo da regra. Pergunta um, sim. Pergunta dois, sim. Nesse caso, pode responder pelo crime e pela pena prevista.\n\nPegadinhas de prova. Cuidado com as trocas que a prova adora fazer. Primeira pegadinha, trocar anterior por posterior. Lei posterior criando crime para fato antigo, isso o artigo pro\xedbe. Segunda pegadinha, dizer que basta a conduta ser errada ou feia. Errado na moral n\xe3o \xe9 crime sem lei definindo. Terceira pegadinha, esquecer a segunda metade do artigo. Muita gente lembra do crime e esquece da pena prevista. Quarta pegadinha, achar que costume ou decis\xe3o de juiz cria crime. Crime s\xf3 nasce de lei, escrita e anterior ao fato.\n\nPerguntas para responder de cabe\xe7a. Agora pause na sua cabe\xe7a e responda sem olhar. Primeira pergunta, o que precisa existir antes do fato? Resposta, uma lei definindo a conduta como crime. Segunda pergunta, e para a pena existir? Resposta, a pena precisa estar prevista nessa lei anterior. Terceira pergunta, conduta feia, mas sem lei proibindo, \xe9 crime? Resposta, n\xe3o, sem lei anterior n\xe3o h\xe1 crime. Se voc\xea acertou as tr\xeas, o artigo j\xe1 \xe9 seu.\n\nOnde as pessoas travam. Repare onde quase todo mundo trava. Trava um, confundir lei anterior com lei mais nova. Conserto, anterior \xe9 antes do fato, sempre olhando para tr\xe1s. Trava dois, achar que a pena pode ser inventada no julgamento. Conserto, a pena j\xe1 vem escrita na lei, antes de tudo. Trava tr\xeas, decorar a frase sem entender as duas metades. Conserto, crime de um lado, pena do outro, cada um com seu aviso.\n\nEnsine de volta. Agora ensine de volta, como se explicasse para um amigo. Diga com suas palavras, ningu\xe9m pode ser punido de surpresa. Primeiro a lei avisa o que \xe9 crime e qual \xe9 a pena. S\xf3 depois disso ela pode punir quem descumprir. Se voc\xea consegue explicar assim, sem ler, voc\xea aprendeu de verdade.\n\nPara guardar. Para guardar, repita a f\xf3rmula comigo. Lei anterior definindo, crime poss\xedvel. Pena prevista antes, puni\xe7\xe3o poss\xedvel. Sem aviso anterior, sem crime e sem pena. Primeiro a lei avisa, depois ela pune. Esse \xe9 o artigo primeiro do C\xf3digo Penal. Na pr\xf3xima, a gente continua a partir daqui.",A.baa)
A.blt=new B.Y(0,0,0.65,"Abertura.",G.c2,null)
A.bh1=new B.Y(0,0.65,4.53,"E se o que era crime ontem deixar de ser crime amanh\xe3?",G.b6,null)
A.bmS=new B.Y(0,4.53,7.4,"Hoje \xe9 o artigo segundo do C\xf3digo Penal.",G.c2,null)
A.bfY=new B.Y(0,7.4,9.7,"Ele trata da lei penal no tempo.",E.w,null)
A.bpb=new B.Y(0,9.7,13.08,"E pode abrir a pris\xe3o de quem j\xe1 foi condenado.",E.w,null)
A.bnc=new B.Y(1,13.08,14.68,"Uma cena da vida real.",G.b6,null)
A.bgO=new B.Y(1,14.68,17.96,"Imagine uma pessoa condenada, cumprindo pena.",E.w,null)
A.bgF=new B.Y(1,17.96,20.73,"Na \xe9poca do fato, a conduta era crime.",E.w,null)
A.bmM=new B.Y(1,20.73,23.35,"Anos depois, o Congresso muda a lei.",E.w,null)
A.bgL=new B.Y(1,23.35,27,"Aquela conduta deixa de ser crime para todo mundo.",E.w,null)
A.bkO=new B.Y(1,27,30.64,"Ela continua presa, s\xf3 porque foi condenada antes?",E.w,null)
A.bjW=new B.Y(1,30.64,35.52,"Guarde essa cena, porque o artigo segundo responde exatamente isso.",E.w,null)
A.biG=new B.Y(2,35.52,36.71,"Texto oficial.",G.b6,null)
A.bdZ=new B.Y(2,36.71,40.8,y.W,I.jz,null)
A.bhG=new B.Y(2,40.8,54.33,"Ningu\xe9m pode ser punido por fato que lei posterior deixa de considerar crime, cessando em virtude dela a execu\xe7\xe3o e os efeitos penais da senten\xe7a condenat\xf3ria.",I.jz,null)
A.blw=new B.Y(2,54.33,69.22,"Par\xe1grafo \xfanico. A lei posterior, que de qualquer modo favorecer o agente, aplica-se aos fatos anteriores, ainda que decididos por senten\xe7a condenat\xf3ria transitada em julgado.",E.w,null)
A.bo7=new B.Y(2,69.22,72.53,"S\xe3o duas partes olhando para o passado.",E.w,null)
A.bfI=new B.Y(2,72.53,76.28,"Repare, a lei nova aqui n\xe3o pune, ela ajuda.",E.w,null)
A.bn8=new B.Y(2,76.28,78.07,"Guarde tr\xeas palavras.",E.w,null)
A.blN=new B.Y(2,78.07,79.26,"Lei posterior.",G.eH,null)
A.bfH=new B.Y(2,79.26,80.87,"Favorecer o agente.",G.eH,null)
A.bhL=new B.Y(2,80.87,82.32,"Fatos anteriores.",G.eH,null)
A.bjz=new B.Y(3,82.32,85.52,"A ideia central, em linguagem simples.",G.b6,null)
A.bmb=new B.Y(3,85.52,88.88,"Em palavras bem simples, funciona assim.",E.w,null)
A.bex=new B.Y(3,88.88,92.5,"Lei nova que ajuda a pessoa volta no tempo.",E.w,null)
A.bii=new B.Y(3,92.5,96.04,"Ela alcan\xe7a fatos antigos, mesmo julgados.",E.w,null)
A.bjc=new B.Y(3,96.04,100.24,"Se a conduta deixou de ser crime, a puni\xe7\xe3o acaba.",E.w,null)
A.bi6=new B.Y(3,100.24,103.69,"Se a pena ficou menor, vale a pena menor.",E.w,null)
A.blU=new B.Y(3,103.69,107.48,"Lei nova que piora n\xe3o volta para prejudicar.",E.w,null)
A.bk5=new B.Y(4,107.48,109.37,"Uma analogia do dia a dia.",G.b6,null)
A.bhl=new B.Y(4,109.37,112.34,"Pense numa multa de tr\xe2nsito j\xe1 aplicada.",E.w,null)
A.bl5=new B.Y(4,112.34,115.68,"Depois, a cidade v\xea que a regra era exagerada.",E.w,null)
A.bop=new B.Y(4,115.68,119.1,"E apaga aquela infra\xe7\xe3o da lista de proibi\xe7\xf5es.",E.w,null)
A.bgk=new B.Y(4,119.1,121.93,"Seria justo seguir cobrando essa multa?",E.w,null)
A.blY=new B.Y(4,121.93,125.34,"Na lei penal, a l\xf3gica \xe9 parecida e mais forte.",E.w,null)
A.bjB=new B.Y(4,125.34,128.82,"Se o fato n\xe3o \xe9 mais crime, a pena n\xe3o continua.",E.w,null)
A.bdT=new B.Y(4,128.82,132.38,"A regra nova que ajuda limpa o caminho para tr\xe1s.",E.w,null)
A.bol=new B.Y(4,132.38,136.52,"Quem foi punido por algo hoje permitido n\xe3o segue punido.",E.w,null)
A.bfX=new B.Y(5,136.52,138.47,"Desmontando as duas partes.",G.b6,null)
A.bdS=new B.Y(5,138.47,141.72,"Agora vamos separar as duas partes do artigo.",E.w,null)
A.bke=new B.Y(5,141.72,145.26,"A primeira parte \xe9 a principal, chamada de caput.",E.w,null)
A.bl3=new B.Y(5,145.26,148.44,"Ela fala da conduta que deixou de ser crime.",E.w,null)
A.bn9=new B.Y(5,148.44,154,"Ningu\xe9m pode ser punido por fato que lei posterior deixa de considerar crime.",E.w,null)
A.bfi=new B.Y(5,154,157.1,"A execu\xe7\xe3o para e os efeitos penais cessam.",E.w,null)
A.beH=new B.Y(5,157.1,159.63,"Indeniza\xe7\xe3o civil \xe9 outra hist\xf3ria.",E.w,null)
A.bl_=new B.Y(5,159.63,162.23,"A segunda parte \xe9 o par\xe1grafo \xfanico.",E.w,null)
A.ble=new B.Y(5,162.23,165.7,"Ele fala da lei posterior que favorece o agente.",E.w,null)
A.blE=new B.Y(5,165.7,168.23,"Favorecer pode ser diminuir a pena.",E.w,null)
A.bgj=new B.Y(5,168.23,171.62,"Essa lei melhor se aplica aos fatos anteriores.",E.w,null)
A.bhN=new B.Y(5,171.62,175.09,"E vale mesmo com senten\xe7a transitada em julgado.",E.w,null)
A.bng=new B.Y(5,175.09,179.64,"Apagou o crime, acaba a puni\xe7\xe3o, melhorou, vale a regra melhor.",E.w,null)
A.bgC=new B.Y(6,179.64,181.32,"Os termos, um por um.",G.b6,null)
A.bie=new B.Y(6,181.32,184.19,"Vamos traduzir as palavras dif\xedceis.",E.w,null)
A.bin=new B.Y(6,184.19,187.55,"Posterior \xe9 a lei que veio depois do fato.",E.w,null)
A.beD=new B.Y(6,187.55,190.83,"Agente \xe9 a pessoa que praticou a conduta.",E.w,null)
A.biJ=new B.Y(6,190.83,193.78,"Favorecer \xe9 melhorar a situa\xe7\xe3o dela.",E.w,null)
A.blP=new B.Y(6,193.78,198.02,"Transitada em julgado \xe9 a decis\xe3o final, sem recurso.",E.w,null)
A.blV=new B.Y(6,198.02,200.65,"Execu\xe7\xe3o \xe9 o cumprimento da pena.",E.w,null)
A.beo=new B.Y(6,200.65,206.09,"Efeitos penais s\xe3o consequ\xeancias da condena\xe7\xe3o, como a reincid\xeancia.",E.w,null)
A.bdK=new B.Y(6,206.09,210.56,"Juntando tudo, lei nova que ajuda alcan\xe7a o fato antigo.",E.w,null)
A.bls=new B.Y(7,210.56,213.02,"O caminho de decis\xe3o, sim ou n\xe3o.",G.b6,null)
A.bnp=new B.Y(7,213.02,216.74,y.p,E.w,null)
A.bgw=new B.Y(7,216.74,220.09,"Primeira pergunta, a lei nova apagou o crime?",E.w,null)
A.bfL=new B.Y(7,220.09,223.89,"Se sim, a puni\xe7\xe3o acaba e os efeitos penais cessam.",E.w,null)
A.bdM=new B.Y(7,223.89,226.27,"Se n\xe3o, fa\xe7a a segunda pergunta.",E.w,null)
A.bjU=new B.Y(7,226.27,229.92,"A lei nova favorece o agente de algum outro modo?",E.w,null)
A.bm4=new B.Y(7,229.92,232.82,"Se sim, ela se aplica ao fato anterior.",E.w,null)
A.bp3=new B.Y(7,232.82,235.8,"Se as duas forem n\xe3o, vale a lei antiga.",E.w,null)
A.biB=new B.Y(7,235.8,239.08,"Senten\xe7a final n\xe3o bloqueia a lei que ajuda.",E.w,null)
A.bnB=new B.Y(8,239.08,240.82,"Comparando lado a lado.",G.b6,null)
A.bp5=new B.Y(8,240.82,244.08,y.O,E.w,null)
A.bns=new B.Y(8,244.08,247.04,"De um lado, a conduta n\xe3o \xe9 mais crime.",E.w,null)
A.bk_=new B.Y(8,247.04,251.21,"Nesse caso, para a execu\xe7\xe3o e cessam os efeitos penais.",E.w,null)
A.bfB=new B.Y(8,251.21,254.62,"Do outro, continua crime, mas a lei melhorou.",E.w,null)
A.bkD=new B.Y(8,254.62,257.96,"A pessoa segue condenada, pela regra melhor.",E.w,null)
A.bl1=new B.Y(8,257.96,260.76,"Um lado apaga a puni\xe7\xe3o por completo.",E.w,null)
A.bph=new B.Y(8,260.76,263.94,"O outro lado s\xf3 deixa a puni\xe7\xe3o mais leve.",E.w,null)
A.bhA=new B.Y(8,263.94,267.28,"Nos dois, a lei nova ajuda e volta no tempo.",E.w,null)
A.bj3=new B.Y(9,267.28,268.62,"Exemplo resolvido.",G.b6,null)
A.bed=new B.Y(9,268.62,272.12,"Vamos resolver o caso do Carlos, passo a passo.",E.w,null)
A.bgo=new B.Y(9,272.12,279.33,"Carlos fez em dois mil e vinte uma conduta que na \xe9poca era crime e foi condenado a cumprir pena.",E.w,null)
A.bdN=new B.Y(9,279.33,285.58,"Em dois mil e vinte e seis, uma lei nova deixou de tratar aquela conduta como crime.",E.w,null)
A.bni=new B.Y(9,285.58,292.65,"Pelo artigo segundo, Carlos para de cumprir a pena, porque aquilo que ele fez n\xe3o \xe9 mais crime.",E.w,null)
A.bhi=new B.Y(9,292.65,296.75,"Pergunta um do nosso caminho, deixou de ser crime? Sim.",E.w,null)
A.bh5=new B.Y(9,296.75,300.39,"Ent\xe3o a execu\xe7\xe3o para e os efeitos penais cessam.",E.w,null)
A.bj2=new B.Y(9,300.39,302.03,"Agora mude um detalhe.",E.w,null)
A.bid=new B.Y(9,302.03,311.55,"Se a lei de dois mil e vinte e seis s\xf3 tivesse diminu\xeddo a pena, Carlos continuaria condenado, mas cumpriria a pena nova, menor.",E.w,null)
A.bgt=new B.Y(9,311.55,315.57,"Viu a diferen\xe7a entre apagar o crime e aliviar a pena?",E.w,null)
A.bjT=new B.Y(9,315.57,319.44,"Nos dois casos, a lei nova ajudou e voltou no tempo.",E.w,null)
A.bgn=new B.Y(10,319.44,321,"Pegadinhas de prova.",G.b6,null)
A.bmR=new B.Y(10,321,324.58,y.N,E.w,null)
A.bmU=new B.Y(10,324.58,328.71,"Primeira, dizer que senten\xe7a final impede a lei nova.",E.w,null)
A.bhq=new B.Y(10,328.71,332.29,"N\xe3o impede, vale at\xe9 no transitado em julgado.",E.w,null)
A.bly=new B.Y(10,332.29,336.5,"Segunda, achar que s\xf3 vale para processo em andamento.",E.w,null)
A.bhp=new B.Y(10,336.5,339.38,"Vale tamb\xe9m para quem j\xe1 cumpre pena.",E.w,null)
A.bld=new B.Y(10,339.38,343.27,"Terceira, confundir pena menor com apagar o crime.",E.w,null)
A.bfh=new B.Y(10,343.27,347.63,"Pena menor mant\xe9m a condena\xe7\xe3o, crime apagado a encerra.",E.w,null)
A.bny=new B.Y(10,347.63,351.22,"Quarta, pensar que lei mais dura tamb\xe9m volta.",E.w,null)
A.bgc=new B.Y(10,351.22,354.72,"Lei posterior s\xf3 volta se favorecer o agente.",E.w,null)
A.bfp=new B.Y(11,354.72,357.58,"Perguntas para responder de cabe\xe7a.",G.b6,null)
A.bgM=new B.Y(11,357.58,361.43,y.g,E.w,null)
A.bhn=new B.Y(11,361.43,364.94,"Primeira, a conduta n\xe3o \xe9 mais crime, e a\xed?",E.w,null)
A.bhW=new B.Y(11,364.94,369.28,"Resposta, para a execu\xe7\xe3o e cessam os efeitos penais.",E.w,null)
A.bnI=new B.Y(11,369.28,373.69,"Segunda pergunta, a lei nova s\xf3 diminuiu a pena, e a\xed?",E.w,null)
A.beh=new B.Y(11,373.69,378.11,"Resposta, vale a pena nova, menor, para o fato antigo.",E.w,null)
A.bec=new B.Y(11,378.11,382.2,"Terceira, senten\xe7a final bloqueia a lei que ajuda?",E.w,null)
A.bnn=new B.Y(11,382.2,386.2,"Resposta, n\xe3o, vale at\xe9 no transitado em julgado.",E.w,null)
A.box=new B.Y(11,386.2,389.72,y.q,E.w,null)
A.beU=new B.Y(12,389.72,391.48,"Onde as pessoas travam.",G.b6,null)
A.bfv=new B.Y(12,391.48,394.17,"Repare onde quase todo mundo trava.",E.w,null)
A.beg=new B.Y(12,394.17,398.23,"Trava um, achar que lei nova n\xe3o alcan\xe7a fato antigo.",E.w,null)
A.bfE=new B.Y(12,398.23,401.53,"Conserto, alcan\xe7a quando favorece o agente.",E.w,null)
A.beA=new B.Y(12,401.53,405.75,"Trava dois, confundir pena menor com fim da condena\xe7\xe3o.",E.w,null)
A.bhR=new B.Y(12,405.75,409.97,"Conserto, pena menor continua condena\xe7\xe3o, s\xf3 mais leve.",E.w,null)
A.bfm=new B.Y(12,409.97,414.34,"Trava tr\xeas, esquecer que os efeitos penais tamb\xe9m cessam.",E.w,null)
A.bkT=new B.Y(12,414.34,418.48,"Conserto, a condena\xe7\xe3o tamb\xe9m perde os efeitos penais.",E.w,null)
A.bfj=new B.Y(13,418.48,419.67,"Ensine de volta.",G.b6,null)
A.bn6=new B.Y(13,419.67,423.82,y.r,E.w,null)
A.beu=new B.Y(13,423.82,427.23,"Diga assim, lei nova que ajuda volta no tempo.",E.w,null)
A.blQ=new B.Y(13,427.23,431.68,"Se o fato deixou de ser crime, ningu\xe9m segue punido por ele.",E.w,null)
A.blR=new B.Y(13,431.68,436.35,"Se s\xf3 melhorou, vale a regra melhor, mesmo ap\xf3s senten\xe7a final.",E.w,null)
A.bjV=new B.Y(13,436.35,439.84,"Se explica assim, sem ler, aprendeu de verdade.",E.w,null)
A.bi1=new B.Y(14,439.84,440.82,"Para guardar.",G.b6,null)
A.bf3=new B.Y(14,440.82,443.68,"Para guardar, repita a f\xf3rmula comigo.",G.c2,null)
A.bm3=new B.Y(14,443.68,446.62,"Deixou de ser crime, puni\xe7\xe3o encerrada.",G.c2,null)
A.bj0=new B.Y(14,446.62,449.63,"Lei nova melhor, regra melhor para tr\xe1s.",G.c2,null)
A.bmP=new B.Y(14,449.63,453.1,"Senten\xe7a final n\xe3o bloqueia quem \xe9 favorecido.",G.c2,null)
A.bhP=new B.Y(14,453.1,456.03,"Lei que ajuda volta, lei que piora n\xe3o.",G.c2,null)
A.bml=new B.Y(14,456.03,459.05,"Esse \xe9 o artigo segundo do C\xf3digo Penal.",G.c2,null)
A.bog=new B.Y(14,459.05,462.38,y.i,G.c2,null)
A.cjb=w([A.blt,A.bh1,A.bmS,A.bfY,A.bpb,A.bnc,A.bgO,A.bgF,A.bmM,A.bgL,A.bkO,A.bjW,A.biG,A.bdZ,A.bhG,A.blw,A.bo7,A.bfI,A.bn8,A.blN,A.bfH,A.bhL,A.bjz,A.bmb,A.bex,A.bii,A.bjc,A.bi6,A.blU,A.bk5,A.bhl,A.bl5,A.bop,A.bgk,A.blY,A.bjB,A.bdT,A.bol,A.bfX,A.bdS,A.bke,A.bl3,A.bn9,A.bfi,A.beH,A.bl_,A.ble,A.blE,A.bgj,A.bhN,A.bng,A.bgC,A.bie,A.bin,A.beD,A.biJ,A.blP,A.blV,A.beo,A.bdK,A.bls,A.bnp,A.bgw,A.bfL,A.bdM,A.bjU,A.bm4,A.bp3,A.biB,A.bnB,A.bp5,A.bns,A.bk_,A.bfB,A.bkD,A.bl1,A.bph,A.bhA,A.bj3,A.bed,A.bgo,A.bdN,A.bni,A.bhi,A.bh5,A.bj2,A.bid,A.bgt,A.bjT,A.bgn,A.bmR,A.bmU,A.bhq,A.bly,A.bhp,A.bld,A.bfh,A.bny,A.bgc,A.bfp,A.bgM,A.bhn,A.bhW,A.bnI,A.beh,A.bec,A.bnn,A.box,A.beU,A.bfv,A.beg,A.bfE,A.beA,A.bhR,A.bfm,A.bkT,A.bfj,A.bn6,A.beu,A.blQ,A.blR,A.bjV,A.bi1,A.bf3,A.bm3,A.bj0,A.bmP,A.bhP,A.bml,A.bog],x.I)
A.caV=w(["","O que mudou","O que acontece"],x.s)
A.cms=w(["Crime apagado","Conduta n\xe3o \xe9 mais crime","Puni\xe7\xe3o encerrada e efeitos penais cessam"],x.s)
A.cIW=w(["Lei melhor","Pena menor ou outra vantagem","Regra nova vale para o fato anterior"],x.s)
A.czO=w([A.cms,A.cIW],x.E)
A.dZM=new H.pu("Artigo 2\xba do CP, quando a lei nova ajuda",A.caV,A.czO)
A.d7t=new D.dx([8,A.dZM],x.V)
A.clg=w(["A conduta deixou de ser crime, o que acontece com quem foi condenado?","E se a lei nova s\xf3 diminuiu a pena?","Senten\xe7a j\xe1 final, transitada em julgado, bloqueia a lei que ajuda?","Lei nova mais dura tamb\xe9m volta no tempo?","Vale s\xf3 para processo ainda em andamento?"],x.s)
A.cGU=w(["Para a execu\xe7\xe3o da pena e cessam os efeitos penais da condena\xe7\xe3o. Ningu\xe9m segue punido por fato que a lei posterior deixou de considerar crime.","Vale a pena nova, menor, aplicada ao fato anterior. A pessoa continua condenada, s\xf3 que pela regra melhor.","N\xe3o bloqueia. A lei posterior que favorece o agente se aplica aos fatos anteriores, ainda que decididos por senten\xe7a condenat\xf3ria transitada em julgado.","N\xe3o. Lei posterior s\xf3 volta quando favorece o agente, de qualquer modo. Para piorar, nunca.","N\xe3o. Vale tamb\xe9m para quem j\xe1 cumpre pena e para quem j\xe1 teve senten\xe7a final."],x.s)
A.e_M=new H.ij("Lei posterior","A lei que veio depois do fato. No artigo segundo, \xe9 essa lei nova, e n\xe3o a antiga, que pode mudar a situa\xe7\xe3o de quem j\xe1 foi condenado.")
A.e_J=new H.ij("Agente","A pessoa que praticou a conduta. \xc9 ela quem a lei nova precisa favorecer para voltar no tempo.")
A.e_S=new H.ij("Favorecer","Melhorar a situa\xe7\xe3o do agente de qualquer modo, como diminuir a pena. Se a lei nova piora, ela n\xe3o se aplica ao fato antigo.")
A.e08=new H.ij("Abolitio criminis","A aboli\xe7\xe3o do crime, quando a lei posterior deixa de considerar crime uma conduta que antes era. Com ela, para a execu\xe7\xe3o e cessam os efeitos penais da condena\xe7\xe3o.")
A.e_I=new H.ij("Senten\xe7a transitada em julgado","A decis\xe3o final, sem recurso pendente. Mesmo ela n\xe3o bloqueia a lei posterior que favorece o agente.")
A.e_R=new H.ij("Efeitos penais","As consequ\xeancias penais da condena\xe7\xe3o, como gerar reincid\xeancia. Quando o crime \xe9 abolido, esses efeitos cessam junto com a execu\xe7\xe3o da pena.")
A.coE=w([A.e_M,A.e_J,A.e_S,A.e08,A.e_I,A.e_R],x.R)
A.ba7=new H.Eg("Lei nova que favorece volta no tempo e beneficia o agente","Se lei posterior deixa de considerar o fato crime, ningu\xe9m pode ser punido por ele, e a lei mais favor\xe1vel se aplica aos fatos anteriores, mesmo com senten\xe7a j\xe1 transitada em julgado.","S\xe3o duas faces: a aboli\xe7\xe3o do crime apaga execu\xe7\xe3o e efeitos penais da condena\xe7\xe3o, e a lei posterior mais ben\xe9fica retroage para favorecer o agente. A retroatividade aqui \xe9 s\xf3 para beneficiar. Lei nova mais severa n\xe3o volta, como manda a anterioridade do art. 1\xba.",A.clg,A.cGU,"Crime apagado de um lado, lei melhor do outro, e nos dois a lei nova ajuda e volta no tempo. Senten\xe7a final n\xe3o bloqueia quem \xe9 favorecido.","Crime apagado = puni\xe7\xe3o encerrada\nLei nova melhor + fato anterior = regra melhor","Se a lei nova ajuda, ela alcan\xe7a o fato anterior. Senten\xe7a final n\xe3o bloqueia quem \xe9 favorecido.",M.afS,A.coE,"O caso do Carlos","Carlos fez em 2020 uma conduta que na \xe9poca era crime e foi condenado a cumprir pena. Em 2026, uma lei nova deixou de tratar aquela conduta como crime. Pelo art. 2\xba, Carlos para de cumprir a pena, porque aquilo que ele fez n\xe3o \xe9 mais crime. Se a lei de 2026 s\xf3 tivesse diminu\xeddo a pena, Carlos continuaria condenado, mas cumpriria a pena nova, menor.")
A.aFK=new C.I7("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/lei-seca/cp-artigo-2-droll-barge.mp3",A.cjb,A.d7t,"Abertura. E se o que era crime ontem deixar de ser crime amanh\xe3? Hoje \xe9 o artigo segundo do C\xf3digo Penal. Ele trata da lei penal no tempo. E pode abrir a pris\xe3o de quem j\xe1 foi condenado.\\n\\nUma cena da vida real. Imagine uma pessoa condenada, cumprindo pena. Na \xe9poca do fato, a conduta era crime. Anos depois, o Congresso muda a lei. Aquela conduta deixa de ser crime para todo mundo. Ela continua presa, s\xf3 porque foi condenada antes? Guarde essa cena, porque o artigo segundo responde exatamente isso.\\n\\nTexto oficial. Leia comigo o texto da lei, palavra por palavra. Ningu\xe9m pode ser punido por fato que lei posterior deixa de considerar crime, cessando em virtude dela a execu\xe7\xe3o e os efeitos penais da senten\xe7a condenat\xf3ria. Par\xe1grafo \xfanico. A lei posterior, que de qualquer modo favorecer o agente, aplica-se aos fatos anteriores, ainda que decididos por senten\xe7a condenat\xf3ria transitada em julgado. S\xe3o duas partes olhando para o passado. Repare, a lei nova aqui n\xe3o pune, ela ajuda. Guarde tr\xeas palavras. Lei posterior. Favorecer o agente. Fatos anteriores.\\n\\nA ideia central, em linguagem simples. Em palavras bem simples, funciona assim. Lei nova que ajuda a pessoa volta no tempo. Ela alcan\xe7a fatos antigos, mesmo julgados. Se a conduta deixou de ser crime, a puni\xe7\xe3o acaba. Se a pena ficou menor, vale a pena menor. Lei nova que piora n\xe3o volta para prejudicar.\\n\\nUma analogia do dia a dia. Pense numa multa de tr\xe2nsito j\xe1 aplicada. Depois, a cidade v\xea que a regra era exagerada. E apaga aquela infra\xe7\xe3o da lista de proibi\xe7\xf5es. Seria justo seguir cobrando essa multa? Na lei penal, a l\xf3gica \xe9 parecida e mais forte. Se o fato n\xe3o \xe9 mais crime, a pena n\xe3o continua. A regra nova que ajuda limpa o caminho para tr\xe1s. Quem foi punido por algo hoje permitido n\xe3o segue punido.\\n\\nDesmontando as duas partes. Agora vamos separar as duas partes do artigo. A primeira parte \xe9 a principal, chamada de caput. Ela fala da conduta que deixou de ser crime. Ningu\xe9m pode ser punido por fato que lei posterior deixa de considerar crime. A execu\xe7\xe3o para e os efeitos penais cessam. Indeniza\xe7\xe3o civil \xe9 outra hist\xf3ria. A segunda parte \xe9 o par\xe1grafo \xfanico. Ele fala da lei posterior que favorece o agente. Favorecer pode ser diminuir a pena. Essa lei melhor se aplica aos fatos anteriores. E vale mesmo com senten\xe7a transitada em julgado. Apagou o crime, acaba a puni\xe7\xe3o, melhorou, vale a regra melhor.\\n\\nOs termos, um por um. Vamos traduzir as palavras dif\xedceis. Posterior \xe9 a lei que veio depois do fato. Agente \xe9 a pessoa que praticou a conduta. Favorecer \xe9 melhorar a situa\xe7\xe3o dela. Transitada em julgado \xe9 a decis\xe3o final, sem recurso. Execu\xe7\xe3o \xe9 o cumprimento da pena. Efeitos penais s\xe3o consequ\xeancias da condena\xe7\xe3o, como a reincid\xeancia. Juntando tudo, lei nova que ajuda alcan\xe7a o fato antigo.\\n\\nO caminho de decis\xe3o, sim ou n\xe3o. Quando cair um caso, percorra este caminho comigo. Primeira pergunta, a lei nova apagou o crime? Se sim, a puni\xe7\xe3o acaba e os efeitos penais cessam. Se n\xe3o, fa\xe7a a segunda pergunta. A lei nova favorece o agente de algum outro modo? Se sim, ela se aplica ao fato anterior. Se as duas forem n\xe3o, vale a lei antiga. Senten\xe7a final n\xe3o bloqueia a lei que ajuda.\\n\\nComparando lado a lado. Compare os dois lados para nunca confundir. De um lado, a conduta n\xe3o \xe9 mais crime. Nesse caso, para a execu\xe7\xe3o e cessam os efeitos penais. Do outro, continua crime, mas a lei melhorou. A pessoa segue condenada, pela regra melhor. Um lado apaga a puni\xe7\xe3o por completo. O outro lado s\xf3 deixa a puni\xe7\xe3o mais leve. Nos dois, a lei nova ajuda e volta no tempo.\\n\\nExemplo resolvido. Vamos resolver o caso do Carlos, passo a passo. Carlos fez em dois mil e vinte uma conduta que na \xe9poca era crime e foi condenado a cumprir pena. Em dois mil e vinte e seis, uma lei nova deixou de tratar aquela conduta como crime. Pelo artigo segundo, Carlos para de cumprir a pena, porque aquilo que ele fez n\xe3o \xe9 mais crime. Pergunta um do nosso caminho, deixou de ser crime? Sim. Ent\xe3o a execu\xe7\xe3o para e os efeitos penais cessam. Agora mude um detalhe. Se a lei de dois mil e vinte e seis s\xf3 tivesse diminu\xeddo a pena, Carlos continuaria condenado, mas cumpriria a pena nova, menor. Viu a diferen\xe7a entre apagar o crime e aliviar a pena? Nos dois casos, a lei nova ajudou e voltou no tempo.\\n\\nPegadinhas de prova. Cuidado com as trocas que a prova adora fazer. Primeira, dizer que senten\xe7a final impede a lei nova. N\xe3o impede, vale at\xe9 no transitado em julgado. Segunda, achar que s\xf3 vale para processo em andamento. Vale tamb\xe9m para quem j\xe1 cumpre pena. Terceira, confundir pena menor com apagar o crime. Pena menor mant\xe9m a condena\xe7\xe3o, crime apagado a encerra. Quarta, pensar que lei mais dura tamb\xe9m volta. Lei posterior s\xf3 volta se favorecer o agente.\\n\\nPerguntas para responder de cabe\xe7a. Agora pause na sua cabe\xe7a e responda sem olhar. Primeira, a conduta n\xe3o \xe9 mais crime, e a\xed? Resposta, para a execu\xe7\xe3o e cessam os efeitos penais. Segunda pergunta, a lei nova s\xf3 diminuiu a pena, e a\xed? Resposta, vale a pena nova, menor, para o fato antigo. Terceira, senten\xe7a final bloqueia a lei que ajuda? Resposta, n\xe3o, vale at\xe9 no transitado em julgado. Se voc\xea acertou as tr\xeas, o artigo j\xe1 \xe9 seu.\\n\\nOnde as pessoas travam. Repare onde quase todo mundo trava. Trava um, achar que lei nova n\xe3o alcan\xe7a fato antigo. Conserto, alcan\xe7a quando favorece o agente. Trava dois, confundir pena menor com fim da condena\xe7\xe3o. Conserto, pena menor continua condena\xe7\xe3o, s\xf3 mais leve. Trava tr\xeas, esquecer que os efeitos penais tamb\xe9m cessam. Conserto, a condena\xe7\xe3o tamb\xe9m perde os efeitos penais.\\n\\nEnsine de volta. Agora ensine de volta, como se explicasse para um amigo. Diga assim, lei nova que ajuda volta no tempo. Se o fato deixou de ser crime, ningu\xe9m segue punido por ele. Se s\xf3 melhorou, vale a regra melhor, mesmo ap\xf3s senten\xe7a final. Se explica assim, sem ler, aprendeu de verdade.\\n\\nPara guardar. Para guardar, repita a f\xf3rmula comigo. Deixou de ser crime, puni\xe7\xe3o encerrada. Lei nova melhor, regra melhor para tr\xe1s. Senten\xe7a final n\xe3o bloqueia quem \xe9 favorecido. Lei que ajuda volta, lei que piora n\xe3o. Esse \xe9 o artigo segundo do C\xf3digo Penal. Na pr\xf3xima, a gente continua a partir daqui.",A.ba7)
A.bno=new B.Y(0,0,0.72,"Abertura.",G.c2,null)
A.bmr=new B.Y(0,0.72,7.17,"Uma lei criada s\xf3 para uma emerg\xeancia pode punir depois que a emerg\xeancia acabou?",G.b6,null)
A.bmf=new B.Y(0,7.17,10.47,"Hoje \xe9 o artigo terceiro do C\xf3digo Penal.",G.c2,null)
A.bp6=new B.Y(0,10.47,14.33,"A ep\xedgrafe dele \xe9 lei excepcional ou tempor\xe1ria.",E.w,null)
A.bfR=new B.Y(0,14.33,18.6,"E a resposta \xe9 sim, se o fato foi durante a vig\xeancia.",E.w,null)
A.bkE=new B.Y(1,18.6,20.24,"Uma cena da vida real.",G.b6,null)
A.blO=new B.Y(1,20.24,24.13,"Imagine uma calamidade atingindo uma cidade inteira.",E.w,null)
A.beK=new B.Y(1,24.13,28.09,"Surge ent\xe3o uma lei tempor\xe1ria punindo certa conduta.",E.w,null)
A.blq=new B.Y(1,28.09,31.53,"Uma pessoa pratica essa conduta na calamidade.",E.w,null)
A.bf8=new B.Y(1,31.53,35.93,"Depois, a calamidade passa e a lei tempor\xe1ria chega ao fim.",E.w,null)
A.bfg=new B.Y(1,35.93,39.6,"S\xf3 ent\xe3o o caso dessa pessoa chega ao julgamento.",E.w,null)
A.bon=new B.Y(1,39.6,42.36,"Ela escapa s\xf3 porque a lei j\xe1 acabou?",E.w,null)
A.bjK=new B.Y(2,42.36,43.5,"Texto oficial.",G.b6,null)
A.bhk=new B.Y(2,43.5,47.39,y.W,I.jz,null)
A.bfK=new B.Y(2,47.39,57.46,"A lei excepcional ou tempor\xe1ria, embora decorrido o per\xedodo de sua dura\xe7\xe3o ou cessadas as circunst\xe2ncias que a determinaram,",I.jz,null)
A.bkc=new B.Y(2,57.46,61.44,"aplica-se ao fato praticado durante sua vig\xeancia.",E.w,null)
A.boU=new B.Y(2,61.44,65.5,"\xc9 uma frase s\xf3, mas ela carrega uma regra inteira.",E.w,null)
A.biW=new B.Y(2,65.5,68.26,"O ponto decisivo \xe9 a data do fato.",E.w,null)
A.bnP=new B.Y(2,68.26,69.81,"Guarde tr\xeas ideias.",E.w,null)
A.bnt=new B.Y(2,69.81,70.94,"Lei que acaba.",G.eH,null)
A.bjO=new B.Y(2,70.94,72.89,"Fato durante a vig\xeancia.",G.eH,null)
A.blF=new B.Y(2,72.89,74.76,"Aplica\xe7\xe3o mesmo depois.",G.eH,null)
A.bmI=new B.Y(3,74.76,77.6,"A ideia central, em linguagem simples.",G.b6,null)
A.bf6=new B.Y(3,77.6,80.59,"Em palavras bem simples, funciona assim.",E.w,null)
A.bou=new B.Y(3,80.59,84.4,"Algumas leis nascem com data ou motivo para acabar.",E.w,null)
A.bj8=new B.Y(3,84.4,88.22,"Mesmo depois do fim, elas alcan\xe7am o passado delas.",E.w,null)
A.be_=new B.Y(3,88.22,93,"Quem praticou o fato enquanto a lei valia responde por essa lei.",E.w,null)
A.bgy=new B.Y(3,93,96.44,"N\xe3o importa se o julgamento vem depois do fim.",E.w,null)
A.bom=new B.Y(3,96.44,101,"O que manda \xe9 o momento do fato, n\xe3o o momento do julgamento.",E.w,null)
A.bi4=new B.Y(4,101,102.89,"Uma analogia do dia a dia.",G.b6,null)
A.biy=new B.Y(4,102.89,106.39,"Pense numa rua interditada durante uma enchente.",E.w,null)
A.bkW=new B.Y(4,106.39,109.45,"A placa avisa que ningu\xe9m pode atravessar.",E.w,null)
A.bks=new B.Y(4,109.45,113.24,"Um motorista ignora a placa e atravessa mesmo assim.",E.w,null)
A.bey=new B.Y(4,113.24,116.22,"Dias depois, a \xe1gua baixa e a rua reabre.",E.w,null)
A.bnj=new B.Y(4,116.22,119.94,"A multa chega na casa dele s\xf3 depois da reabertura.",E.w,null)
A.bm6=new B.Y(4,119.94,123.73,"Seria estranho ele dizer que a interdi\xe7\xe3o j\xe1 acabou.",E.w,null)
A.beO=new B.Y(4,123.73,128.24,"A infra\xe7\xe3o aconteceu durante a interdi\xe7\xe3o, e \xe9 isso que conta.",E.w,null)
A.bjl=new B.Y(4,128.24,132.32,"Com a lei excepcional ou tempor\xe1ria, a l\xf3gica \xe9 a mesma.",E.w,null)
A.bki=new B.Y(5,132.32,134.52,"Desmontando a lei que acaba.",G.b6,null)
A.bfl=new B.Y(5,134.52,137.81,"Agora vamos separar as pe\xe7as desse artigo.",E.w,null)
A.bp0=new B.Y(5,137.81,140.32,"Primeira pe\xe7a, a lei tempor\xe1ria.",E.w,null)
A.bf2=new B.Y(5,140.32,144.01,"Ela j\xe1 nasce com um per\xedodo de dura\xe7\xe3o marcado.",E.w,null)
A.bhx=new B.Y(5,144.01,147.77,"Passou o per\xedodo, ela n\xe3o vale para fatos novos.",E.w,null)
A.biS=new B.Y(5,147.77,150.28,"Segunda pe\xe7a, a lei excepcional.",E.w,null)
A.bij=new B.Y(5,150.28,153.89,"Ela nasce de uma circunst\xe2ncia fora do normal.",E.w,null)
A.bkH=new B.Y(5,153.89,158.52,"Quando essa circunst\xe2ncia cessa, ela tamb\xe9m deixa de valer.",E.w,null)
A.big=new B.Y(5,158.52,161.73,"Terceira pe\xe7a, a regra que junta as duas.",E.w,null)
A.bhV=new B.Y(5,161.73,166.75,"Mesmo depois do fim, a lei continua se aplicando ao fato antigo.",E.w,null)
A.beZ=new B.Y(5,166.75,170.6,"Mas s\xf3 ao fato praticado durante a vig\xeancia dela.",E.w,null)
A.bh4=new B.Y(5,170.6,174.36,"Fato depois do fim n\xe3o \xe9 alcan\xe7ado por essa lei.",E.w,null)
A.bjF=new B.Y(6,174.36,176.06,"Os termos, um por um.",G.b6,null)
A.biD=new B.Y(6,176.06,178.98,"Vamos traduzir as palavras dif\xedceis.",E.w,null)
A.blK=new B.Y(6,178.98,182.95,"Tempor\xe1ria \xe9 a lei com prazo de dura\xe7\xe3o definido.",E.w,null)
A.boL=new B.Y(6,182.95,187.81,"Excepcional \xe9 a lei criada para uma situa\xe7\xe3o fora do normal.",E.w,null)
A.bjb=new B.Y(6,187.81,191.62,"Vig\xeancia \xe9 o per\xedodo em que a lei est\xe1 valendo.",E.w,null)
A.bkw=new B.Y(6,191.62,195.91,"Decorrido \xe9 prazo passado, cessadas \xe9 motivo acabado.",E.w,null)
A.bk6=new B.Y(6,195.91,200.45,"Circunst\xe2ncias que a determinaram s\xe3o os motivos da lei.",E.w,null)
A.bmV=new B.Y(6,200.45,206.28,"Juntando tudo, a lei acaba, mas o fato do tempo dela continua alcan\xe7ado.",E.w,null)
A.bjH=new B.Y(7,206.28,208.78,"O caminho de decis\xe3o, sim ou n\xe3o.",G.b6,null)
A.bnW=new B.Y(7,208.78,212.57,y.p,E.w,null)
A.bgG=new B.Y(7,212.57,216.74,"Primeira pergunta, a lei era excepcional ou tempor\xe1ria?",E.w,null)
A.bgS=new B.Y(7,216.74,220.61,"Se a resposta for n\xe3o, este artigo n\xe3o \xe9 o caminho.",E.w,null)
A.bkX=new B.Y(7,220.61,224.17,y.e,E.w,null)
A.bfO=new B.Y(7,224.17,227.96,"O fato foi praticado durante a vig\xeancia dessa lei?",E.w,null)
A.biz=new B.Y(7,227.96,231.97,"Se a resposta for n\xe3o, ela n\xe3o se aplica a esse fato.",E.w,null)
A.bho=new B.Y(7,231.97,235.99,"Se forem dois sim, ela se aplica mesmo depois do fim.",E.w,null)
A.bhY=new B.Y(7,235.99,240.16,y.n,E.w,null)
A.bgq=new B.Y(8,240.16,241.95,"Comparando lado a lado.",G.b6,null)
A.boG=new B.Y(8,241.95,245.31,"Compare os dois tipos para nunca confundir.",E.w,null)
A.bhy=new B.Y(8,245.31,250.22,"De um lado, a lei tempor\xe1ria, que acaba quando o prazo termina.",E.w,null)
A.bm2=new B.Y(8,250.22,255.91,"Do outro lado, a lei excepcional, que acaba quando a circunst\xe2ncia cessa.",E.w,null)
A.beJ=new B.Y(8,255.91,258.01,"Uma olha para o calend\xe1rio.",E.w,null)
A.bjf=new B.Y(8,258.01,261.6,"A outra olha para a situa\xe7\xe3o que a fez nascer.",E.w,null)
A.bmE=new B.Y(8,261.6,265.42,"O fim de cada uma acontece de um jeito diferente.",E.w,null)
A.bpe=new B.Y(8,265.42,269.71,"Mas a consequ\xeancia para o fato antigo \xe9 igual nas duas.",E.w,null)
A.bjG=new B.Y(8,269.71,273.76,"Quem agiu durante a vig\xeancia responde depois do fim.",E.w,null)
A.bk1=new B.Y(9,273.76,275.14,"Exemplo resolvido.",G.b6,null)
A.bg1=new B.Y(9,275.14,278.28,y.I,E.w,null)
A.bku=new B.Y(9,278.28,280.58,"Regra s\xf3 durante a emerg\xeancia.",E.w,null)
A.bgY=new B.Y(9,280.58,285.33,"Durante uma calamidade, uma lei tempor\xe1ria pune certa conduta.",E.w,null)
A.be6=new B.Y(9,285.33,293.69,"Quem a pratica naquele per\xedodo responde por ela mesmo se o julgamento ocorrer depois que a calamidade acabou.",E.w,null)
A.bew=new B.Y(9,293.69,296.68,"Pergunta um, a lei era tempor\xe1ria? Sim.",E.w,null)
A.bnS=new B.Y(9,296.68,300.51,"Pergunta dois, o fato foi durante a vig\xeancia? Sim.",E.w,null)
A.blg=new B.Y(9,300.51,305.11,"Ent\xe3o a lei se aplica, mesmo com o julgamento depois do fim.",E.w,null)
A.bea=new B.Y(9,305.11,307.1,"Agora o exemplo contr\xe1rio.",E.w,null)
A.bkN=new B.Y(9,307.1,310.63,"Outra pessoa faz o mesmo depois da calamidade.",E.w,null)
A.bpi=new B.Y(9,310.63,314.54,"Nesse caso, a lei tempor\xe1ria j\xe1 n\xe3o estava valendo.",E.w,null)
A.bhv=new B.Y(9,314.54,317.68,"Logo, ela n\xe3o se aplica a esse fato novo.",E.w,null)
A.bfM=new B.Y(10,317.68,319.16,"Pegadinhas de prova.",G.b6,null)
A.bjr=new B.Y(10,319.16,322.56,y.N,E.w,null)
A.biE=new B.Y(10,322.56,327.22,"Primeira pegadinha, dizer que o fim da lei apaga o fato antigo.",E.w,null)
A.bj_=new B.Y(10,327.22,330.55,"N\xe3o apaga, ela se aplica ao fato da vig\xeancia.",E.w,null)
A.blz=new B.Y(10,330.55,335.36,"Segunda pegadinha, trocar a data do fato pela data do julgamento.",E.w,null)
A.blH=new B.Y(10,335.36,338.46,"O que conta \xe9 quando o fato foi praticado.",E.w,null)
A.biv=new B.Y(10,338.46,342.68,"Terceira pegadinha, confundir tempor\xe1ria com excepcional.",E.w,null)
A.beP=new B.Y(10,342.68,347.04,"Tempor\xe1ria tem prazo, excepcional depende da circunst\xe2ncia.",E.w,null)
A.boI=new B.Y(10,347.04,351.56,"Quarta pegadinha, aplicar a lei a fato posterior ao fim dela.",E.w,null)
A.bpg=new B.Y(10,351.56,355.92,"Depois do fim, ela s\xf3 alcan\xe7a quem agiu durante a vig\xeancia.",E.w,null)
A.bmk=new B.Y(11,355.92,358.79,"Perguntas para responder de cabe\xe7a.",G.b6,null)
A.bhg=new B.Y(11,358.79,362.64,y.g,E.w,null)
A.bgr=new B.Y(11,362.64,367.97,"Primeira pergunta, a lei acabou e o fato foi durante ela. Aplica?",E.w,null)
A.bjq=new B.Y(11,367.97,371.98,"Resposta, sim, ela se aplica ao fato da vig\xeancia.",E.w,null)
A.bok=new B.Y(11,371.98,376.49,"Segunda pergunta, e se o fato foi depois do fim da lei?",E.w,null)
A.bkY=new B.Y(11,376.49,381.66,"Resposta, n\xe3o, essa lei n\xe3o alcan\xe7a fato posterior ao fim dela.",E.w,null)
A.blG=new B.Y(11,381.66,386.57,"Terceira pergunta, o que separa a tempor\xe1ria da excepcional?",E.w,null)
A.bgI=new B.Y(11,386.57,392.56,"Resposta, a tempor\xe1ria tem prazo, a excepcional depende da circunst\xe2ncia.",E.w,null)
A.bnb=new B.Y(11,392.56,396.08,y.q,E.w,null)
A.bmQ=new B.Y(12,396.08,397.89,"Onde as pessoas travam.",G.b6,null)
A.bic=new B.Y(12,397.89,400.64,"Repare onde quase todo mundo trava.",E.w,null)
A.bfa=new B.Y(12,400.64,405.36,"Trava um, achar que lei que acabou n\xe3o serve para mais nada.",E.w,null)
A.bmo=new B.Y(12,405.36,409.92,"Conserto, n\xe3o vale para fato novo, mas vale para o antigo.",E.w,null)
A.bgl=new B.Y(12,409.92,413.62,"Trava dois, olhar s\xf3 para a data do julgamento.",E.w,null)
A.boJ=new B.Y(12,413.62,418.57,"Conserto, volte sempre para a data em que o fato foi praticado.",E.w,null)
A.bnQ=new B.Y(12,418.57,422.11,"Trava tr\xeas, misturar prazo com circunst\xe2ncia.",E.w,null)
A.bdL=new B.Y(12,422.11,426.28,"Conserto, calend\xe1rio de um lado, emerg\xeancia do outro.",E.w,null)
A.bhQ=new B.Y(13,426.28,427.44,"Ensine de volta.",G.b6,null)
A.blk=new B.Y(13,427.44,431.51,y.r,E.w,null)
A.boW=new B.Y(13,431.51,434.77,"Diga assim, tem lei que j\xe1 nasce para acabar.",E.w,null)
A.bhT=new B.Y(13,434.77,439.49,"Mesmo assim, quem descumpriu enquanto ela valia responde por ela.",E.w,null)
A.bjv=new B.Y(13,439.49,443.78,"O julgamento pode vir depois, o que conta \xe9 a data do fato.",E.w,null)
A.bgz=new B.Y(13,443.78,448.64,y.k,E.w,null)
A.boa=new B.Y(14,448.64,449.61,"Para guardar.",G.b6,null)
A.blh=new B.Y(14,449.61,452.44,"Para guardar, repita a f\xf3rmula comigo.",G.c2,null)
A.bfQ=new B.Y(14,452.44,456.53,"Lei tempor\xe1ria ou excepcional, fato durante a vig\xeancia.",G.c2,null)
A.bmw=new B.Y(14,456.53,459.14,"Mesmo depois do fim, ela se aplica.",G.c2,null)
A.bna=new B.Y(14,459.14,461.82,"Fato depois do fim, ela n\xe3o alcan\xe7a.",G.c2,null)
A.blW=new B.Y(14,461.82,464.95,"A data do fato manda, n\xe3o a do julgamento.",G.c2,null)
A.bn5=new B.Y(14,464.95,468,"Esse \xe9 o artigo terceiro do C\xf3digo Penal.",G.c2,null)
A.biw=new B.Y(14,468,471.3,y.i,G.c2,null)
A.cil=w([A.bno,A.bmr,A.bmf,A.bp6,A.bfR,A.bkE,A.blO,A.beK,A.blq,A.bf8,A.bfg,A.bon,A.bjK,A.bhk,A.bfK,A.bkc,A.boU,A.biW,A.bnP,A.bnt,A.bjO,A.blF,A.bmI,A.bf6,A.bou,A.bj8,A.be_,A.bgy,A.bom,A.bi4,A.biy,A.bkW,A.bks,A.bey,A.bnj,A.bm6,A.beO,A.bjl,A.bki,A.bfl,A.bp0,A.bf2,A.bhx,A.biS,A.bij,A.bkH,A.big,A.bhV,A.beZ,A.bh4,A.bjF,A.biD,A.blK,A.boL,A.bjb,A.bkw,A.bk6,A.bmV,A.bjH,A.bnW,A.bgG,A.bgS,A.bkX,A.bfO,A.biz,A.bho,A.bhY,A.bgq,A.boG,A.bhy,A.bm2,A.beJ,A.bjf,A.bmE,A.bpe,A.bjG,A.bk1,A.bg1,A.bku,A.bgY,A.be6,A.bew,A.bnS,A.blg,A.bea,A.bkN,A.bpi,A.bhv,A.bfM,A.bjr,A.biE,A.bj_,A.blz,A.blH,A.biv,A.beP,A.boI,A.bpg,A.bmk,A.bhg,A.bgr,A.bjq,A.bok,A.bkY,A.blG,A.bgI,A.bnb,A.bmQ,A.bic,A.bfa,A.bmo,A.bgl,A.boJ,A.bnQ,A.bdL,A.bhQ,A.blk,A.boW,A.bhT,A.bjv,A.bgz,A.boa,A.blh,A.bfQ,A.bmw,A.bna,A.blW,A.bn5,A.biw],x.I)
A.c6H=w(["","Como acaba","Fato praticado durante a vig\xeancia"],x.s)
A.cfT=w(["Lei tempor\xe1ria","Passado o per\xedodo de dura\xe7\xe3o","A lei se aplica, mesmo depois do fim"],x.s)
A.cMT=w(["Lei excepcional","Cessadas as circunst\xe2ncias que a determinaram","A lei se aplica, mesmo depois do fim"],x.s)
A.cSy=w([A.cfT,A.cMT],x.E)
A.dZH=new H.pu("Artigo 3\xba do CP, os dois tipos de lei que acaba",A.c6H,A.cSy)
A.d7r=new D.dx([8,A.dZH],x.V)
A.csG=w(["A lei tempor\xe1ria acabou e o fato foi durante a vig\xeancia dela. Ela ainda se aplica?","E se o fato foi praticado depois do fim da lei?","O que separa a lei tempor\xe1ria da lei excepcional?","A data do julgamento muda a aplica\xe7\xe3o da lei?","O fim da lei apaga a puni\xe7\xe3o de quem agiu durante a vig\xeancia?"],x.s)
A.cYJ=w(["Sim. O artigo terceiro manda aplicar a lei excepcional ou tempor\xe1ria ao fato praticado durante sua vig\xeancia, mesmo depois do fim dela.","N\xe3o. Depois do fim, a lei s\xf3 alcan\xe7a quem agiu durante a vig\xeancia. Fato posterior n\xe3o \xe9 alcan\xe7ado por ela.","A tempor\xe1ria tem per\xedodo de dura\xe7\xe3o marcado e acaba quando o prazo passa. A excepcional nasce de uma circunst\xe2ncia fora do normal e acaba quando ela cessa.","N\xe3o. O julgamento pode ocorrer depois que a lei acabou. O que conta \xe9 o fato ter sido praticado enquanto ela valia.","N\xe3o apaga. Ela deixa de valer para fatos novos, mas continua valendo para o fato antigo, praticado na vig\xeancia dela."],x.s)
A.e_V=new H.ij("Lei tempor\xe1ria","Lei que j\xe1 nasce com per\xedodo de dura\xe7\xe3o definido. Passado esse per\xedodo, ela deixa de valer para fatos novos, mas continua alcan\xe7ando o fato praticado durante a vig\xeancia.")
A.e05=new H.ij("Lei excepcional","Lei criada para uma circunst\xe2ncia fora do normal, como uma calamidade. Quando essa circunst\xe2ncia cessa, ela deixa de valer para fatos novos.")
A.e_P=new H.ij("Vig\xeancia","O per\xedodo em que a lei est\xe1 valendo. \xc9 dentro desse per\xedodo que o fato precisa ter sido praticado para a lei se aplicar depois do fim.")
A.e_K=new H.ij("Circunst\xe2ncias que a determinaram","Os motivos fora do normal que fizeram a lei excepcional nascer. Cessadas quer dizer que esses motivos acabaram.")
A.e0_=new H.ij("Fato praticado durante a vig\xeancia","Aquilo que a pessoa fez enquanto a lei ainda valia. \xc9 essa data que decide a aplica\xe7\xe3o, e n\xe3o a data do julgamento.")
A.e_W=new H.ij("Ultratividade","O nome que se d\xe1 a esse efeito do artigo terceiro. A lei j\xe1 acabou, mas continua se aplicando ao fato do tempo em que ela valia.")
A.cEM=w([A.e_V,A.e05,A.e_P,A.e_K,A.e0_,A.e_W],x.R)
A.ba8=new H.Eg("Lei tempor\xe1ria ou excepcional continua valendo para o fato do seu tempo","A lei excepcional ou tempor\xe1ria se aplica ao fato praticado durante sua vig\xeancia, mesmo depois de passado o prazo ou cessadas as circunst\xe2ncias que a criaram.","\xc9 a ultratividade: a lei feita para um per\xedodo ou uma emerg\xeancia n\xe3o perde for\xe7a sobre os fatos daquele per\xedodo. Sem isso, bastaria esperar a lei expirar para escapar da puni\xe7\xe3o, e a norma emergencial nasceria fraca. \xc9 exce\xe7\xe3o \xe0 retroatividade ben\xe9fica do art. 2\xba.",A.csG,A.cYJ,"Calend\xe1rio de um lado, emerg\xeancia do outro. Nos dois casos, quem praticou o fato durante a vig\xeancia responde pela lei mesmo depois do fim dela.","Lei tempor\xe1ria ou excepcional + fato na vig\xeancia = lei se aplica\nFato depois do fim = lei n\xe3o alcan\xe7a","A lei tempor\xe1ria ou excepcional continua valendo para o fato praticado enquanto ela existia, mesmo com julgamento depois do fim.",M.adX,A.cEM,"Regra s\xf3 durante a emerg\xeancia","Durante uma calamidade, uma lei tempor\xe1ria pune certa conduta. Quem a pratica naquele per\xedodo responde por ela mesmo se o julgamento ocorrer depois que a calamidade acabou.")
A.aFM=new C.I7("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/lei-seca/cp-artigo-3-droll-barge.mp3",A.cil,A.d7r,"Abertura. Uma lei criada s\xf3 para uma emerg\xeancia pode punir depois que a emerg\xeancia acabou? Hoje \xe9 o artigo terceiro do C\xf3digo Penal. A ep\xedgrafe dele \xe9 lei excepcional ou tempor\xe1ria. E a resposta \xe9 sim, se o fato foi durante a vig\xeancia.\\n\\nUma cena da vida real. Imagine uma calamidade atingindo uma cidade inteira. Surge ent\xe3o uma lei tempor\xe1ria punindo certa conduta. Uma pessoa pratica essa conduta na calamidade. Depois, a calamidade passa e a lei tempor\xe1ria chega ao fim. S\xf3 ent\xe3o o caso dessa pessoa chega ao julgamento. Ela escapa s\xf3 porque a lei j\xe1 acabou?\\n\\nTexto oficial. Leia comigo o texto da lei, palavra por palavra. A lei excepcional ou tempor\xe1ria, embora decorrido o per\xedodo de sua dura\xe7\xe3o ou cessadas as circunst\xe2ncias que a determinaram, aplica-se ao fato praticado durante sua vig\xeancia. \xc9 uma frase s\xf3, mas ela carrega uma regra inteira. O ponto decisivo \xe9 a data do fato. Guarde tr\xeas ideias. Lei que acaba. Fato durante a vig\xeancia. Aplica\xe7\xe3o mesmo depois.\\n\\nA ideia central, em linguagem simples. Em palavras bem simples, funciona assim. Algumas leis nascem com data ou motivo para acabar. Mesmo depois do fim, elas alcan\xe7am o passado delas. Quem praticou o fato enquanto a lei valia responde por essa lei. N\xe3o importa se o julgamento vem depois do fim. O que manda \xe9 o momento do fato, n\xe3o o momento do julgamento.\\n\\nUma analogia do dia a dia. Pense numa rua interditada durante uma enchente. A placa avisa que ningu\xe9m pode atravessar. Um motorista ignora a placa e atravessa mesmo assim. Dias depois, a \xe1gua baixa e a rua reabre. A multa chega na casa dele s\xf3 depois da reabertura. Seria estranho ele dizer que a interdi\xe7\xe3o j\xe1 acabou. A infra\xe7\xe3o aconteceu durante a interdi\xe7\xe3o, e \xe9 isso que conta. Com a lei excepcional ou tempor\xe1ria, a l\xf3gica \xe9 a mesma.\\n\\nDesmontando a lei que acaba. Agora vamos separar as pe\xe7as desse artigo. Primeira pe\xe7a, a lei tempor\xe1ria. Ela j\xe1 nasce com um per\xedodo de dura\xe7\xe3o marcado. Passou o per\xedodo, ela n\xe3o vale para fatos novos. Segunda pe\xe7a, a lei excepcional. Ela nasce de uma circunst\xe2ncia fora do normal. Quando essa circunst\xe2ncia cessa, ela tamb\xe9m deixa de valer. Terceira pe\xe7a, a regra que junta as duas. Mesmo depois do fim, a lei continua se aplicando ao fato antigo. Mas s\xf3 ao fato praticado durante a vig\xeancia dela. Fato depois do fim n\xe3o \xe9 alcan\xe7ado por essa lei.\\n\\nOs termos, um por um. Vamos traduzir as palavras dif\xedceis. Tempor\xe1ria \xe9 a lei com prazo de dura\xe7\xe3o definido. Excepcional \xe9 a lei criada para uma situa\xe7\xe3o fora do normal. Vig\xeancia \xe9 o per\xedodo em que a lei est\xe1 valendo. Decorrido \xe9 prazo passado, cessadas \xe9 motivo acabado. Circunst\xe2ncias que a determinaram s\xe3o os motivos da lei. Juntando tudo, a lei acaba, mas o fato do tempo dela continua alcan\xe7ado.\\n\\nO caminho de decis\xe3o, sim ou n\xe3o. Quando cair um caso, percorra este caminho comigo. Primeira pergunta, a lei era excepcional ou tempor\xe1ria? Se a resposta for n\xe3o, este artigo n\xe3o \xe9 o caminho. Se a resposta for sim, fa\xe7a a segunda pergunta. O fato foi praticado durante a vig\xeancia dessa lei? Se a resposta for n\xe3o, ela n\xe3o se aplica a esse fato. Se forem dois sim, ela se aplica mesmo depois do fim. Duas perguntas, nessa ordem, resolvem o artigo inteiro.\\n\\nComparando lado a lado. Compare os dois tipos para nunca confundir. De um lado, a lei tempor\xe1ria, que acaba quando o prazo termina. Do outro lado, a lei excepcional, que acaba quando a circunst\xe2ncia cessa. Uma olha para o calend\xe1rio. A outra olha para a situa\xe7\xe3o que a fez nascer. O fim de cada uma acontece de um jeito diferente. Mas a consequ\xeancia para o fato antigo \xe9 igual nas duas. Quem agiu durante a vig\xeancia responde depois do fim.\\n\\nExemplo resolvido. Vamos resolver um exemplo, passo a passo. Regra s\xf3 durante a emerg\xeancia. Durante uma calamidade, uma lei tempor\xe1ria pune certa conduta. Quem a pratica naquele per\xedodo responde por ela mesmo se o julgamento ocorrer depois que a calamidade acabou. Pergunta um, a lei era tempor\xe1ria? Sim. Pergunta dois, o fato foi durante a vig\xeancia? Sim. Ent\xe3o a lei se aplica, mesmo com o julgamento depois do fim. Agora o exemplo contr\xe1rio. Outra pessoa faz o mesmo depois da calamidade. Nesse caso, a lei tempor\xe1ria j\xe1 n\xe3o estava valendo. Logo, ela n\xe3o se aplica a esse fato novo.\\n\\nPegadinhas de prova. Cuidado com as trocas que a prova adora fazer. Primeira pegadinha, dizer que o fim da lei apaga o fato antigo. N\xe3o apaga, ela se aplica ao fato da vig\xeancia. Segunda pegadinha, trocar a data do fato pela data do julgamento. O que conta \xe9 quando o fato foi praticado. Terceira pegadinha, confundir tempor\xe1ria com excepcional. Tempor\xe1ria tem prazo, excepcional depende da circunst\xe2ncia. Quarta pegadinha, aplicar a lei a fato posterior ao fim dela. Depois do fim, ela s\xf3 alcan\xe7a quem agiu durante a vig\xeancia.\\n\\nPerguntas para responder de cabe\xe7a. Agora pause na sua cabe\xe7a e responda sem olhar. Primeira pergunta, a lei acabou e o fato foi durante ela. Aplica? Resposta, sim, ela se aplica ao fato da vig\xeancia. Segunda pergunta, e se o fato foi depois do fim da lei? Resposta, n\xe3o, essa lei n\xe3o alcan\xe7a fato posterior ao fim dela. Terceira pergunta, o que separa a tempor\xe1ria da excepcional? Resposta, a tempor\xe1ria tem prazo, a excepcional depende da circunst\xe2ncia. Se voc\xea acertou as tr\xeas, o artigo j\xe1 \xe9 seu.\\n\\nOnde as pessoas travam. Repare onde quase todo mundo trava. Trava um, achar que lei que acabou n\xe3o serve para mais nada. Conserto, n\xe3o vale para fato novo, mas vale para o antigo. Trava dois, olhar s\xf3 para a data do julgamento. Conserto, volte sempre para a data em que o fato foi praticado. Trava tr\xeas, misturar prazo com circunst\xe2ncia. Conserto, calend\xe1rio de um lado, emerg\xeancia do outro.\\n\\nEnsine de volta. Agora ensine de volta, como se explicasse para um amigo. Diga assim, tem lei que j\xe1 nasce para acabar. Mesmo assim, quem descumpriu enquanto ela valia responde por ela. O julgamento pode vir depois, o que conta \xe9 a data do fato. Se voc\xea consegue explicar assim, sem ler, voc\xea aprendeu de verdade.\\n\\nPara guardar. Para guardar, repita a f\xf3rmula comigo. Lei tempor\xe1ria ou excepcional, fato durante a vig\xeancia. Mesmo depois do fim, ela se aplica. Fato depois do fim, ela n\xe3o alcan\xe7a. A data do fato manda, n\xe3o a do julgamento. Esse \xe9 o artigo terceiro do C\xf3digo Penal. Na pr\xf3xima, a gente continua a partir daqui.",A.ba8)
A.bkB=new B.Y(0,0.64,5.76,"Se o disparo \xe9 hoje e a morte s\xf3 vem dias depois, qual \xe9 o dia do crime?",G.b6,null)
A.bln=new B.Y(0,5.76,8.53,"Hoje \xe9 o artigo quarto do C\xf3digo Penal.",G.c2,null)
A.bk2=new B.Y(0,8.53,11.73,"A ep\xedgrafe dele \xe9 bem direta, tempo do crime.",E.w,null)
A.bfb=new B.Y(0,11.73,15.92,"Ele marca no calend\xe1rio o momento que a lei vai considerar.",E.w,null)
A.bmx=new B.Y(1,15.92,17.59,"Uma cena da vida real.",G.b6,null)
A.bmd=new B.Y(1,17.59,21.93,"Imagine uma pessoa que atira em outra numa segunda-feira.",E.w,null)
A.bj5=new B.Y(1,21.93,26.11,"A v\xedtima fica internada, lutando pela vida no hospital.",E.w,null)
A.bmi=new B.Y(1,26.11,29.91,"S\xf3 na sexta-feira, infelizmente, ela vem a morrer.",E.w,null)
A.boY=new B.Y(1,29.91,33.56,"A\xed vem a pergunta que parece simples, mas n\xe3o \xe9.",E.w,null)
A.bow=new B.Y(1,33.56,38.42,"O crime aconteceu na segunda, no disparo, ou na sexta, na morte?",E.w,null)
A.bm8=new B.Y(1,38.42,43.44,"Guarde essa cena, porque o artigo quarto responde exatamente isso.",E.w,null)
A.bfU=new B.Y(2,43.44,44.61,"Texto oficial.",G.b6,null)
A.bnM=new B.Y(2,44.61,48.62,y.W,I.jz,null)
A.blm=new B.Y(2,48.62,53.71,"Considera-se praticado o crime no momento da a\xe7\xe3o ou omiss\xe3o,",I.jz,null)
A.bi8=new B.Y(2,53.71,57.39,"ainda que outro seja o momento do resultado.",E.w,null)
A.bet=new B.Y(2,57.39,59.56,"\xc9 uma frase s\xf3, bem curta.",E.w,null)
A.bkR=new B.Y(2,59.56,63.99,"Mas ela escolhe um lado, e escolhe sem deixar d\xfavida.",E.w,null)
A.bme=new B.Y(2,63.99,65.74,"Guarde tr\xeas palavras.",E.w,null)
A.bkf=new B.Y(2,65.74,67.08,"Momento da a\xe7\xe3o.",G.eH,null)
A.blM=new B.Y(2,67.08,68.67,"Momento da omiss\xe3o.",G.eH,null)
A.beX=new B.Y(2,68.67,70.84,"Resultado depois n\xe3o muda.",G.eH,null)
A.bkI=new B.Y(3,70.84,73.64,"A ideia central, em linguagem simples.",G.b6,null)
A.bnr=new B.Y(3,73.64,76.58,"Em palavras bem simples, funciona assim.",E.w,null)
A.bgT=new B.Y(3,76.58,79.96,"O crime \xe9 contado no dia em que a pessoa agiu.",E.w,null)
A.beI=new B.Y(3,79.96,83.28,"Ou no dia em que ela deveria agir e n\xe3o agiu.",E.w,null)
A.biC=new B.Y(3,83.28,87.54,"Se o resultado s\xf3 aparece depois, isso n\xe3o empurra a data.",E.w,null)
A.bfz=new B.Y(3,87.54,91.52,"A data do crime fica presa ao comportamento da pessoa.",E.w,null)
A.bjX=new B.Y(3,91.52,94.68,"Resultado tardio n\xe3o muda o tempo do crime.",E.w,null)
A.bgi=new B.Y(4,94.68,96.65,"Uma analogia do dia a dia.",G.b6,null)
A.boB=new B.Y(4,96.65,99.46,"Pense numa carta colocada no correio.",E.w,null)
A.boM=new B.Y(4,99.46,103.72,"Voc\xea escreve, fecha o envelope e posta na segunda-feira.",E.w,null)
A.bhO=new B.Y(4,103.72,107.51,"A carta s\xf3 chega na casa da pessoa na sexta-feira.",E.w,null)
A.boV=new B.Y(4,107.51,112.15,"Se algu\xe9m perguntar quando voc\xea enviou, a resposta \xe9 segunda.",E.w,null)
A.bix=new B.Y(4,112.15,115.26,"A chegada tardia n\xe3o muda o dia do envio.",E.w,null)
A.bkZ=new B.Y(4,115.26,117.16,"Com o crime \xe9 igualzinho.",E.w,null)
A.bm9=new B.Y(4,117.16,121.03,"Vale o dia em que a pessoa fez, ou deixou de fazer.",E.w,null)
A.bgX=new B.Y(4,121.03,124.6,"O dia em que o efeito aparece \xe9 outra hist\xf3ria.",E.w,null)
A.bef=new B.Y(5,124.6,126.74,"Desmontando as duas metades.",G.b6,null)
A.bmN=new B.Y(5,126.74,130.26,"Agora vamos separar as duas metades do artigo.",E.w,null)
A.beE=new B.Y(5,130.26,133.62,"A primeira metade aponta o momento que vale.",E.w,null)
A.bib=new B.Y(5,133.62,136.22,"\xc9 o momento da a\xe7\xe3o ou da omiss\xe3o.",E.w,null)
A.bnL=new B.Y(5,136.22,140.19,"A\xe7\xe3o \xe9 fazer alguma coisa, como disparar ou agredir.",E.w,null)
A.bkr=new B.Y(5,140.19,144.16,"Omiss\xe3o \xe9 deixar de fazer o que a lei mandava fazer.",E.w,null)
A.bg7=new B.Y(5,144.16,147.22,"A segunda metade afasta o outro momento.",E.w,null)
A.bnG=new B.Y(5,147.22,150.58,"Ainda que outro seja o momento do resultado.",E.w,null)
A.bpj=new B.Y(5,150.58,154.33,"Resultado \xe9 o efeito, como a morte ou o preju\xedzo.",E.w,null)
A.biA=new B.Y(5,154.33,157.92,"Mesmo que ele venha dias, meses ou anos depois.",E.w,null)
A.beR=new B.Y(5,157.92,160.75,"Quem manda na data \xe9 o comportamento.",E.w,null)
A.bk7=new B.Y(5,160.75,163.88,"O resultado, sozinho, n\xe3o muda essa data.",E.w,null)
A.bgP=new B.Y(6,163.88,165.62,"Os termos, um por um.",G.b6,null)
A.bpc=new B.Y(6,165.62,168.59,"Vamos traduzir as palavras dif\xedceis.",E.w,null)
A.bnz=new B.Y(6,168.59,173.14,"A\xe7\xe3o \xe9 o comportamento de fazer, de agir no mundo real.",E.w,null)
A.bl8=new B.Y(6,173.14,177.35,"Omiss\xe3o \xe9 o comportamento de n\xe3o fazer o que devia.",E.w,null)
A.bmG=new B.Y(6,177.35,182.06,"Resultado \xe9 a consequ\xeancia que aparece depois da conduta.",E.w,null)
A.bgV=new B.Y(6,182.06,186.36,"Momento \xe9 o ponto no tempo, o dia e a hora marcados.",E.w,null)
A.bjJ=new B.Y(6,186.36,190.74,"Praticado quer dizer realizado, cometido pela pessoa.",E.w,null)
A.boq=new B.Y(6,190.74,195.2,"Juntando tudo, a data \xe9 a da conduta, n\xe3o a do efeito.",E.w,null)
A.bnd=new B.Y(7,195.2,197.69,"O caminho de decis\xe3o, sim ou n\xe3o.",G.b6,null)
A.biL=new B.Y(7,197.69,201.46,y.p,E.w,null)
A.bhK=new B.Y(7,201.46,205.83,"Primeira pergunta, quando a pessoa agiu ou deixou de agir?",E.w,null)
A.bm7=new B.Y(7,205.83,209.68,"Marque essa data, porque \xe9 ela que a lei considera.",E.w,null)
A.bkA=new B.Y(7,209.68,213.68,"Segunda pergunta, o resultado aconteceu em outro dia?",E.w,null)
A.bjx=new B.Y(7,213.68,217.45,"Se a resposta for sim, n\xe3o troque a data por isso.",E.w,null)
A.boO=new B.Y(7,217.45,221.45,"Se a resposta for n\xe3o, a data continua sendo a mesma.",E.w,null)
A.bfs=new B.Y(7,221.45,225.29,"Nos dois casos, quem decide \xe9 o momento da conduta.",E.w,null)
A.bn2=new B.Y(7,225.29,229.44,y.n,E.w,null)
A.bnN=new B.Y(8,229.44,231.26,"Comparando lado a lado.",G.b6,null)
A.biR=new B.Y(8,231.26,234.9,"Compare os tr\xeas momentos para nunca confundir.",E.w,null)
A.beQ=new B.Y(8,234.9,238.86,"De um lado, a a\xe7\xe3o, o fazer da pessoa, e ela vale.",E.w,null)
A.bla=new B.Y(8,238.86,243.92,"Do outro lado, a omiss\xe3o, o n\xe3o fazer devido, e ela tamb\xe9m vale.",E.w,null)
A.bj4=new B.Y(8,243.92,248.12,"Bem longe dos dois, o resultado, que pode vir depois.",E.w,null)
A.bkv=new B.Y(8,248.12,251.2,"A\xe7\xe3o e omiss\xe3o marcam o tempo do crime.",E.w,null)
A.boz=new B.Y(8,251.2,254.84,"O resultado apenas mostra o efeito da conduta.",E.w,null)
A.bfC=new B.Y(8,254.84,258.33,"Um lado olha para o comportamento da pessoa.",E.w,null)
A.bkV=new B.Y(8,258.33,262.52,"O outro olha para a consequ\xeancia que apareceu depois.",E.w,null)
A.boQ=new B.Y(9,262.52,263.89,"Exemplo resolvido.",G.b6,null)
A.bes=new B.Y(9,263.89,266.93,"Vamos resolver o exemplo, passo a passo.",E.w,null)
A.bf0=new B.Y(9,266.93,270.27,"O t\xedtulo dele \xe9, disparo hoje, morte depois.",E.w,null)
A.bis=new B.Y(9,270.27,275.06,"Uma pessoa atira em outra no \xfaltimo dia de vig\xeancia de uma lei.",E.w,null)
A.bpn=new B.Y(9,275.06,278.41,"A v\xedtima morre dias depois, j\xe1 sob lei nova.",E.w,null)
A.blu=new B.Y(9,278.41,282.21,"Pergunta um, quando foi a a\xe7\xe3o? No dia do disparo.",E.w,null)
A.bnE=new B.Y(9,282.21,286.84,"Pergunta dois, quando foi o resultado? Dias depois, na morte.",E.w,null)
A.bhS=new B.Y(9,286.84,290.04,"Pelo artigo quarto, vale o dia do disparo.",E.w,null)
A.boT=new B.Y(9,290.04,292.93,"\xc9 esse dia que marca o tempo do crime.",E.w,null)
A.bh9=new B.Y(9,292.93,296.88,"A lei nova, do dia da morte, n\xe3o muda essa marca\xe7\xe3o.",E.w,null)
A.blj=new B.Y(9,296.88,301.06,"Repare que o resultado continua importando para o caso.",E.w,null)
A.bmg=new B.Y(9,301.06,304.48,"Ele s\xf3 n\xe3o serve para trocar a data do crime.",E.w,null)
A.biu=new B.Y(10,304.48,306.04,"Pegadinhas de prova.",G.b6,null)
A.bil=new B.Y(10,306.04,309.63,y.N,E.w,null)
A.bhs=new B.Y(10,309.63,313.84,"Primeira pegadinha, dizer que vale o dia do resultado.",E.w,null)
A.bkK=new B.Y(10,313.84,317.58,"\xc9 o contr\xe1rio, vale o dia da a\xe7\xe3o ou da omiss\xe3o.",E.w,null)
A.bjm=new B.Y(10,317.58,322.03,"Segunda pegadinha, esquecer a omiss\xe3o e falar s\xf3 da a\xe7\xe3o.",E.w,null)
A.bl0=new B.Y(10,322.03,326.55,"Quem devia agir e n\xe3o agiu tamb\xe9m tem seu momento marcado.",E.w,null)
A.boA=new B.Y(10,326.55,331.54,"Terceira pegadinha, confundir tempo do crime com lugar do crime.",E.w,null)
A.biF=new B.Y(10,331.54,335.21,"Aqui a pergunta \xe9 quando, e n\xe3o onde aconteceu.",E.w,null)
A.bei=new B.Y(10,335.21,339.81,"Quarta pegadinha, achar que resultado tardio apaga o crime.",E.w,null)
A.bjR=new B.Y(10,339.81,343.4,"N\xe3o apaga, ele s\xf3 n\xe3o muda a data considerada.",E.w,null)
A.bo6=new B.Y(11,343.4,346.02,"Perguntas para responder de cabe\xe7a.",G.b6,null)
A.bmy=new B.Y(11,346.02,349.54,y.g,E.w,null)
A.bpq=new B.Y(11,349.54,353.65,"Primeira pergunta, qual momento marca o tempo do crime?",E.w,null)
A.biM=new B.Y(11,353.65,356.8,"Resposta, o momento da a\xe7\xe3o ou da omiss\xe3o.",E.w,null)
A.bj6=new B.Y(11,356.8,360.69,"Segunda pergunta, e se o resultado vier dias depois?",E.w,null)
A.bkQ=new B.Y(11,360.69,364.36,"Resposta, a data n\xe3o muda, continua a da conduta.",E.w,null)
A.bhH=new B.Y(11,364.36,368.85,"Terceira pergunta, omiss\xe3o tamb\xe9m conta para marcar o tempo?",E.w,null)
A.bnx=new B.Y(11,368.85,372.74,"Resposta, conta sim, est\xe1 escrita no pr\xf3prio artigo.",E.w,null)
A.bpk=new B.Y(11,372.74,375.96,y.q,E.w,null)
A.beN=new B.Y(12,375.96,377.63,"Onde as pessoas travam.",G.b6,null)
A.biZ=new B.Y(12,377.63,380.16,"Repare onde quase todo mundo trava.",E.w,null)
A.bot=new B.Y(12,380.16,383.56,"Trava um, olhar para a morte e marcar esse dia.",E.w,null)
A.bg3=new B.Y(12,383.56,387.54,"Conserto, volte para o disparo, que \xe9 a a\xe7\xe3o da pessoa.",E.w,null)
A.bdW=new B.Y(12,387.54,391.17,"Trava dois, achar que omiss\xe3o n\xe3o \xe9 comportamento.",E.w,null)
A.bhb=new B.Y(12,391.17,395.73,"Conserto, n\xe3o fazer o devido tamb\xe9m \xe9 conduta, e marca o tempo.",E.w,null)
A.beG=new B.Y(12,395.73,399.56,"Trava tr\xeas, misturar a data do crime com a do efeito.",E.w,null)
A.bnY=new B.Y(12,399.56,404.56,"Conserto, conduta de um lado, resultado do outro, cada um no seu dia.",E.w,null)
A.bgN=new B.Y(13,404.56,405.74,"Ensine de volta.",G.b6,null)
A.bhf=new B.Y(13,405.74,409.89,y.r,E.w,null)
A.biU=new B.Y(13,409.89,414.11,"Diga com suas palavras, o crime vale pelo dia da conduta.",E.w,null)
A.bjp=new B.Y(13,414.11,418.26,"Se a pessoa agiu hoje e o efeito veio depois, fica hoje.",E.w,null)
A.bmq=new B.Y(13,418.26,422.48,"E se ela devia agir e n\xe3o agiu, vale o dia dessa omiss\xe3o.",E.w,null)
A.bez=new B.Y(13,422.48,427.44,y.k,E.w,null)
A.bkb=new B.Y(14,427.44,428.46,"Para guardar.",G.b6,null)
A.bdV=new B.Y(14,428.46,431.43,"Para guardar, repita a f\xf3rmula comigo.",G.c2,null)
A.biN=new B.Y(14,431.43,434.87,"A\xe7\xe3o ou omiss\xe3o, \xe9 a\xed que o crime \xe9 contado.",G.c2,null)
A.bh_=new B.Y(14,434.87,437.76,"Resultado depois, a data n\xe3o se move.",G.c2,null)
A.bje=new B.Y(14,437.76,441.35,"Conduta marca o tempo, efeito n\xe3o troca o dia.",G.c2,null)
A.boc=new B.Y(14,441.35,444.71,"Disparo hoje, morte depois, vale o disparo.",G.c2,null)
A.bkp=new B.Y(14,444.71,447.76,"Esse \xe9 o artigo quarto do C\xf3digo Penal.",G.c2,null)
A.bkz=new B.Y(14,447.76,451.22,y.i,G.c2,null)
A.cnn=w([A.a2V,A.bkB,A.bln,A.bk2,A.bfb,A.bmx,A.bmd,A.bj5,A.bmi,A.boY,A.bow,A.bm8,A.bfU,A.bnM,A.blm,A.bi8,A.bet,A.bkR,A.bme,A.bkf,A.blM,A.beX,A.bkI,A.bnr,A.bgT,A.beI,A.biC,A.bfz,A.bjX,A.bgi,A.boB,A.boM,A.bhO,A.boV,A.bix,A.bkZ,A.bm9,A.bgX,A.bef,A.bmN,A.beE,A.bib,A.bnL,A.bkr,A.bg7,A.bnG,A.bpj,A.biA,A.beR,A.bk7,A.bgP,A.bpc,A.bnz,A.bl8,A.bmG,A.bgV,A.bjJ,A.boq,A.bnd,A.biL,A.bhK,A.bm7,A.bkA,A.bjx,A.boO,A.bfs,A.bn2,A.bnN,A.biR,A.beQ,A.bla,A.bj4,A.bkv,A.boz,A.bfC,A.bkV,A.boQ,A.bes,A.bf0,A.bis,A.bpn,A.blu,A.bnE,A.bhS,A.boT,A.bh9,A.blj,A.bmg,A.biu,A.bil,A.bhs,A.bkK,A.bjm,A.bl0,A.boA,A.biF,A.bei,A.bjR,A.bo6,A.bmy,A.bpq,A.biM,A.bj6,A.bkQ,A.bhH,A.bnx,A.bpk,A.beN,A.biZ,A.bot,A.bg3,A.bdW,A.bhb,A.beG,A.bnY,A.bgN,A.bhf,A.biU,A.bjp,A.bmq,A.bez,A.bkb,A.bdV,A.biN,A.bh_,A.bje,A.boc,A.bkp,A.bkz],x.I)
A.clO=w(["","O que \xe9","Marca o tempo do crime?"],x.s)
A.c6o=w(["A\xe7\xe3o","O fazer da pessoa","Sim, \xe9 esse o momento"],x.s)
A.cTq=w(["Omiss\xe3o","O n\xe3o fazer o que devia","Sim, tamb\xe9m marca"],x.s)
A.cQo=w(["Resultado","O efeito que vem depois","N\xe3o, n\xe3o muda a data"],x.s)
A.ccv=w([A.c6o,A.cTq,A.cQo],x.E)
A.dZN=new H.pu("Artigo 4\xba do CP, o tempo do crime",A.clO,A.ccv)
A.d7u=new D.dx([8,A.dZN],x.V)
A.cMW=w(["Qual momento marca o tempo do crime?","E se o resultado acontecer dias depois da conduta?","Omiss\xe3o tamb\xe9m conta para marcar o tempo do crime?","No disparo hoje e morte depois, qual dia vale?","Tempo do crime \xe9 o mesmo que lugar do crime?"],x.s)
A.caY=w(["O momento da a\xe7\xe3o ou da omiss\xe3o. \xc9 a data do comportamento da pessoa que a lei considera.","A data n\xe3o muda. O artigo diz isso com todas as letras, ainda que outro seja o momento do resultado.","Conta sim. N\xe3o fazer o que a lei mandava tamb\xe9m \xe9 conduta, e o momento dessa omiss\xe3o marca o tempo.","Vale o dia do disparo, que \xe9 o dia da a\xe7\xe3o. A morte dias depois \xe9 o resultado, e resultado n\xe3o troca a data.","N\xe3o. Aqui a pergunta \xe9 quando o crime foi praticado. Onde ele aconteceu \xe9 outra pergunta, de outro artigo."],x.s)
A.e03=new H.ij("Tempo do crime","A ep\xedgrafe do artigo quarto. \xc9 a marca\xe7\xe3o de quando o crime \xe9 considerado praticado, para a lei saber qual data considerar.")
A.e06=new H.ij("A\xe7\xe3o","O comportamento de fazer alguma coisa no mundo real, como disparar ou agredir. O momento da a\xe7\xe3o marca o tempo do crime.")
A.e_Y=new H.ij("Omiss\xe3o","Deixar de fazer o que a lei mandava fazer. N\xe3o fazer o devido tamb\xe9m \xe9 conduta, e o momento da omiss\xe3o tamb\xe9m marca o tempo.")
A.e_X=new H.ij("Resultado","A consequ\xeancia que aparece depois da conduta, como a morte ou o preju\xedzo. Mesmo vindo dias depois, ele n\xe3o muda a data do crime.")
A.e_U=new H.ij("Momento","O ponto no tempo, o dia e a hora marcados. No artigo quarto, o momento que vale \xe9 o da conduta, n\xe3o o do efeito.")
A.e_H=new H.ij("Conduta","O comportamento da pessoa, fazendo ou deixando de fazer. \xc9 ela, e n\xe3o o resultado, que fixa o tempo do crime.")
A.ciB=w([A.e03,A.e06,A.e_Y,A.e_X,A.e_U,A.e_H],x.R)
A.ba6=new H.Eg("O crime se considera praticado no momento da a\xe7\xe3o ou omiss\xe3o","Para a lei penal, o tempo do crime \xe9 o momento da a\xe7\xe3o ou da omiss\xe3o, ainda que o resultado aconte\xe7a em outro momento.","\xc9 a teoria da atividade. Ela define qual lei se aplica quando a lei muda entre a conduta e o resultado, e tamb\xe9m importa para imputabilidade e prescri\xe7\xe3o em outros contextos. O que conta \xe9 quando o agente agiu ou deixou de agir, n\xe3o quando o efeito apareceu.",A.cMW,A.caY,"Conduta de um lado, resultado do outro, cada um no seu dia. Quem marca o tempo do crime \xe9 a a\xe7\xe3o ou a omiss\xe3o, e o efeito que vem depois n\xe3o move essa data.","A\xe7\xe3o ou omiss\xe3o = tempo do crime\nResultado depois \u2260 tempo do crime","Quem decide o tempo do crime \xe9 a conduta. O efeito pode vir depois, sem trocar o dia que a lei considera.",M.agb,A.ciB,"Disparo hoje, morte depois","Uma pessoa atira em outra no \xfaltimo dia de vig\xeancia de uma lei. A v\xedtima morre dias depois, j\xe1 sob lei nova. Para o tempo do crime, vale o dia do disparo.")
A.aFJ=new C.I7("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/lei-seca/cp-artigo-4-droll-barge.mp3",A.cnn,A.d7u,"Abertura. Se o disparo \xe9 hoje e a morte s\xf3 vem dias depois, qual \xe9 o dia do crime? Hoje \xe9 o artigo quarto do C\xf3digo Penal. A ep\xedgrafe dele \xe9 bem direta, tempo do crime. Ele marca no calend\xe1rio o momento que a lei vai considerar.\\n\\nUma cena da vida real. Imagine uma pessoa que atira em outra numa segunda-feira. A v\xedtima fica internada, lutando pela vida no hospital. S\xf3 na sexta-feira, infelizmente, ela vem a morrer. A\xed vem a pergunta que parece simples, mas n\xe3o \xe9. O crime aconteceu na segunda, no disparo, ou na sexta, na morte? Guarde essa cena, porque o artigo quarto responde exatamente isso.\\n\\nTexto oficial. Leia comigo o texto da lei, palavra por palavra. Considera-se praticado o crime no momento da a\xe7\xe3o ou omiss\xe3o, ainda que outro seja o momento do resultado. \xc9 uma frase s\xf3, bem curta. Mas ela escolhe um lado, e escolhe sem deixar d\xfavida. Guarde tr\xeas palavras. Momento da a\xe7\xe3o. Momento da omiss\xe3o. Resultado depois n\xe3o muda.\\n\\nA ideia central, em linguagem simples. Em palavras bem simples, funciona assim. O crime \xe9 contado no dia em que a pessoa agiu. Ou no dia em que ela deveria agir e n\xe3o agiu. Se o resultado s\xf3 aparece depois, isso n\xe3o empurra a data. A data do crime fica presa ao comportamento da pessoa. Resultado tardio n\xe3o muda o tempo do crime.\\n\\nUma analogia do dia a dia. Pense numa carta colocada no correio. Voc\xea escreve, fecha o envelope e posta na segunda-feira. A carta s\xf3 chega na casa da pessoa na sexta-feira. Se algu\xe9m perguntar quando voc\xea enviou, a resposta \xe9 segunda. A chegada tardia n\xe3o muda o dia do envio. Com o crime \xe9 igualzinho. Vale o dia em que a pessoa fez, ou deixou de fazer. O dia em que o efeito aparece \xe9 outra hist\xf3ria.\\n\\nDesmontando as duas metades. Agora vamos separar as duas metades do artigo. A primeira metade aponta o momento que vale. \xc9 o momento da a\xe7\xe3o ou da omiss\xe3o. A\xe7\xe3o \xe9 fazer alguma coisa, como disparar ou agredir. Omiss\xe3o \xe9 deixar de fazer o que a lei mandava fazer. A segunda metade afasta o outro momento. Ainda que outro seja o momento do resultado. Resultado \xe9 o efeito, como a morte ou o preju\xedzo. Mesmo que ele venha dias, meses ou anos depois. Quem manda na data \xe9 o comportamento. O resultado, sozinho, n\xe3o muda essa data.\\n\\nOs termos, um por um. Vamos traduzir as palavras dif\xedceis. A\xe7\xe3o \xe9 o comportamento de fazer, de agir no mundo real. Omiss\xe3o \xe9 o comportamento de n\xe3o fazer o que devia. Resultado \xe9 a consequ\xeancia que aparece depois da conduta. Momento \xe9 o ponto no tempo, o dia e a hora marcados. Praticado quer dizer realizado, cometido pela pessoa. Juntando tudo, a data \xe9 a da conduta, n\xe3o a do efeito.\\n\\nO caminho de decis\xe3o, sim ou n\xe3o. Quando cair um caso, percorra este caminho comigo. Primeira pergunta, quando a pessoa agiu ou deixou de agir? Marque essa data, porque \xe9 ela que a lei considera. Segunda pergunta, o resultado aconteceu em outro dia? Se a resposta for sim, n\xe3o troque a data por isso. Se a resposta for n\xe3o, a data continua sendo a mesma. Nos dois casos, quem decide \xe9 o momento da conduta. Duas perguntas, nessa ordem, resolvem o artigo inteiro.\\n\\nComparando lado a lado. Compare os tr\xeas momentos para nunca confundir. De um lado, a a\xe7\xe3o, o fazer da pessoa, e ela vale. Do outro lado, a omiss\xe3o, o n\xe3o fazer devido, e ela tamb\xe9m vale. Bem longe dos dois, o resultado, que pode vir depois. A\xe7\xe3o e omiss\xe3o marcam o tempo do crime. O resultado apenas mostra o efeito da conduta. Um lado olha para o comportamento da pessoa. O outro olha para a consequ\xeancia que apareceu depois.\\n\\nExemplo resolvido. Vamos resolver o exemplo, passo a passo. O t\xedtulo dele \xe9, disparo hoje, morte depois. Uma pessoa atira em outra no \xfaltimo dia de vig\xeancia de uma lei. A v\xedtima morre dias depois, j\xe1 sob lei nova. Pergunta um, quando foi a a\xe7\xe3o? No dia do disparo. Pergunta dois, quando foi o resultado? Dias depois, na morte. Pelo artigo quarto, vale o dia do disparo. \xc9 esse dia que marca o tempo do crime. A lei nova, do dia da morte, n\xe3o muda essa marca\xe7\xe3o. Repare que o resultado continua importando para o caso. Ele s\xf3 n\xe3o serve para trocar a data do crime.\\n\\nPegadinhas de prova. Cuidado com as trocas que a prova adora fazer. Primeira pegadinha, dizer que vale o dia do resultado. \xc9 o contr\xe1rio, vale o dia da a\xe7\xe3o ou da omiss\xe3o. Segunda pegadinha, esquecer a omiss\xe3o e falar s\xf3 da a\xe7\xe3o. Quem devia agir e n\xe3o agiu tamb\xe9m tem seu momento marcado. Terceira pegadinha, confundir tempo do crime com lugar do crime. Aqui a pergunta \xe9 quando, e n\xe3o onde aconteceu. Quarta pegadinha, achar que resultado tardio apaga o crime. N\xe3o apaga, ele s\xf3 n\xe3o muda a data considerada.\\n\\nPerguntas para responder de cabe\xe7a. Agora pause na sua cabe\xe7a e responda sem olhar. Primeira pergunta, qual momento marca o tempo do crime? Resposta, o momento da a\xe7\xe3o ou da omiss\xe3o. Segunda pergunta, e se o resultado vier dias depois? Resposta, a data n\xe3o muda, continua a da conduta. Terceira pergunta, omiss\xe3o tamb\xe9m conta para marcar o tempo? Resposta, conta sim, est\xe1 escrita no pr\xf3prio artigo. Se voc\xea acertou as tr\xeas, o artigo j\xe1 \xe9 seu.\\n\\nOnde as pessoas travam. Repare onde quase todo mundo trava. Trava um, olhar para a morte e marcar esse dia. Conserto, volte para o disparo, que \xe9 a a\xe7\xe3o da pessoa. Trava dois, achar que omiss\xe3o n\xe3o \xe9 comportamento. Conserto, n\xe3o fazer o devido tamb\xe9m \xe9 conduta, e marca o tempo. Trava tr\xeas, misturar a data do crime com a do efeito. Conserto, conduta de um lado, resultado do outro, cada um no seu dia.\\n\\nEnsine de volta. Agora ensine de volta, como se explicasse para um amigo. Diga com suas palavras, o crime vale pelo dia da conduta. Se a pessoa agiu hoje e o efeito veio depois, fica hoje. E se ela devia agir e n\xe3o agiu, vale o dia dessa omiss\xe3o. Se voc\xea consegue explicar assim, sem ler, voc\xea aprendeu de verdade.\\n\\nPara guardar. Para guardar, repita a f\xf3rmula comigo. A\xe7\xe3o ou omiss\xe3o, \xe9 a\xed que o crime \xe9 contado. Resultado depois, a data n\xe3o se move. Conduta marca o tempo, efeito n\xe3o troca o dia. Disparo hoje, morte depois, vale o disparo. Esse \xe9 o artigo quarto do C\xf3digo Penal. Na pr\xf3xima, a gente continua a partir daqui.",A.ba6)
A.bpf=new B.Y(0,0,0.68,"Abertura.",G.c2,null)
A.bmn=new B.Y(0,0.68,5.63,"Crime cometido num avi\xe3o brasileiro, fora do pa\xeds, segue qual lei?",G.b6,null)
A.bft=new B.Y(0,5.63,8.56,"Hoje \xe9 o artigo quinto do C\xf3digo Penal.",G.c2,null)
A.bma=new B.Y(0,8.56,10.89,"O nome dele \xe9 territorialidade.",E.w,null)
A.bga=new B.Y(0,10.89,14.72,"E ele desenha o mapa de onde a lei brasileira vale.",E.w,null)
A.bfV=new B.Y(1,14.72,16.36,"Uma cena da vida real.",G.b6,null)
A.bob=new B.Y(1,16.36,20.9,"Imagine um avi\xe3o brasileiro, p\xfablico, voando bem longe daqui.",E.w,null)
A.bov=new B.Y(1,20.9,24.55,"L\xe1 dentro, durante o voo, algu\xe9m comete um crime.",E.w,null)
A.bgh=new B.Y(1,24.55,26.93,"O avi\xe3o n\xe3o est\xe1 sobre o Brasil.",E.w,null)
A.bp4=new B.Y(1,26.93,30.81,"Mesmo assim, a lei brasileira pode valer ali dentro?",E.w,null)
A.bdU=new B.Y(1,30.81,35.72,"Guarde essa cena, porque o artigo quinto responde exatamente isso.",E.w,null)
A.bgv=new B.Y(2,35.72,36.75,"Texto oficial.",G.b6,null)
A.beF=new B.Y(2,36.75,40.29,y.W,I.jz,null)
A.bgU=new B.Y(2,40.29,50.67,"Aplica-se a lei brasileira, sem preju\xedzo de conven\xe7\xf5es, tratados e regras de direito internacional, ao crime cometido no territ\xf3rio nacional.",I.jz,null)
A.bfT=new B.Y(2,50.67,78.95,"Par\xe1grafo primeiro, para os efeitos penais, consideram-se como extens\xe3o do territ\xf3rio nacional as embarca\xe7\xf5es e aeronaves brasileiras, de natureza p\xfablica ou a servi\xe7o do governo brasileiro onde quer que se encontrem, bem como as aeronaves e as embarca\xe7\xf5es brasileiras, mercantes ou de propriedade privada, que se achem, respectivamente, no espa\xe7o a\xe9reo correspondente ou em alto-mar.",E.w,null)
A.bnO=new B.Y(2,78.95,100.24,"Par\xe1grafo segundo, \xe9 tamb\xe9m aplic\xe1vel a lei brasileira aos crimes praticados a bordo de aeronaves ou embarca\xe7\xf5es estrangeiras de propriedade privada, achando-se aquelas em pouso no territ\xf3rio nacional ou em v\xf4o no espa\xe7o a\xe9reo correspondente, e estas em porto ou mar territorial do Brasil.",E.w,null)
A.bfc=new B.Y(2,100.24,101.79,"Guarde tr\xeas palavras.",E.w,null)
A.bh3=new B.Y(2,101.79,103.26,"Territ\xf3rio nacional.",G.eH,null)
A.bn_=new B.Y(2,103.26,104.95,"Extens\xe3o do territ\xf3rio.",G.eH,null)
A.bel=new B.Y(2,104.95,106.72,"Estrangeiro aqui dentro.",G.eH,null)
A.bm5=new B.Y(3,106.72,109.55,"A ideia central, em linguagem simples.",G.b6,null)
A.bl9=new B.Y(3,109.55,112.54,"Em palavras bem simples, funciona assim.",E.w,null)
A.bju=new B.Y(3,112.54,117.08,"Crime cometido no territ\xf3rio nacional, vale a lei brasileira.",E.w,null)
A.bjw=new B.Y(3,117.08,121.86,"Alguns navios e avi\xf5es brasileiros contam como peda\xe7o do Brasil.",E.w,null)
A.bhZ=new B.Y(3,121.86,125.29,"Isso vale mesmo quando eles est\xe3o longe daqui.",E.w,null)
A.bl4=new B.Y(3,125.29,128.27,"E estrangeiro privado aqui tamb\xe9m entra.",E.w,null)
A.bnZ=new B.Y(3,128.27,132.52,"Resumindo, o lugar do crime \xe9 que chama a lei brasileira.",E.w,null)
A.bfd=new B.Y(4,132.52,134.46,"Uma analogia do dia a dia.",G.b6,null)
A.bjs=new B.Y(4,134.46,137.14,"Pense na sua casa e nas regras dela.",E.w,null)
A.boZ=new B.Y(4,137.14,141.24,"Dentro da casa, valem as regras da casa, sem discuss\xe3o.",E.w,null)
A.bnv=new B.Y(4,141.24,145.48,"Agora imagine um quintal que se move com voc\xea pelo mundo.",E.w,null)
A.be8=new B.Y(4,145.48,150.1,"O navio e o avi\xe3o p\xfablicos brasileiros s\xe3o esse quintal m\xf3vel.",E.w,null)
A.bk8=new B.Y(4,150.1,154.27,"Onde eles estiverem, ali dentro vale a regra brasileira.",E.w,null)
A.bi9=new B.Y(4,154.27,159.93,"Se o navio estrangeiro privado est\xe1 no nosso porto, ele est\xe1 dentro da casa.",E.w,null)
A.bg5=new B.Y(4,159.93,162.84,"E dentro da casa, vale a regra da casa.",E.w,null)
A.bg0=new B.Y(5,162.84,164.88,"Desmontando em tr\xeas partes.",G.b6,null)
A.bm_=new B.Y(5,164.88,168.28,"Agora vamos separar as tr\xeas partes do artigo.",E.w,null)
A.biX=new B.Y(5,168.28,171.31,"A primeira \xe9 o caput, a regra principal.",E.w,null)
A.boP=new B.Y(5,171.31,175.39,"Crime no territ\xf3rio nacional, lei brasileira aplicada.",E.w,null)
A.bnl=new B.Y(5,175.39,180.68,"Ela diz, sem preju\xedzo de conven\xe7\xf5es, tratados e regras internacionais.",E.w,null)
A.bkm=new B.Y(5,180.68,185.15,"Ou seja, acordos com outros pa\xedses continuam valendo junto.",E.w,null)
A.bo2=new B.Y(5,185.15,188.62,"Segunda parte, par\xe1grafo primeiro, a extens\xe3o.",E.w,null)
A.bnw=new B.Y(5,188.62,193.84,"Navio e avi\xe3o brasileiros p\xfablicos contam como Brasil onde estiverem.",E.w,null)
A.bkt=new B.Y(5,193.84,198.6,"O mesmo vale para os que est\xe3o a servi\xe7o do governo brasileiro.",E.w,null)
A.bej=new B.Y(5,198.6,202.99,"Privado ou mercante brasileiro s\xf3 conta em situa\xe7\xe3o certa.",E.w,null)
A.bmB=new B.Y(5,202.99,207.22,"Avi\xe3o no espa\xe7o a\xe9reo correspondente, navio em alto-mar.",E.w,null)
A.bhM=new B.Y(5,207.22,211.69,"Terceira parte, par\xe1grafo segundo, estrangeiro aqui dentro.",E.w,null)
A.bjP=new B.Y(5,211.69,216.83,"Avi\xe3o estrangeiro privado pousado aqui ou voando no nosso c\xe9u entra.",E.w,null)
A.bn0=new B.Y(5,216.83,222.12,"Navio estrangeiro privado no porto ou no mar territorial tamb\xe9m entra.",E.w,null)
A.biO=new B.Y(6,222.12,223.82,"Os termos, um por um.",G.b6,null)
A.bep=new B.Y(6,223.82,226.73,"Vamos traduzir as palavras dif\xedceis.",E.w,null)
A.bi7=new B.Y(6,226.73,230.37,"Territorialidade \xe9 a regra do lugar do crime.",E.w,null)
A.bi2=new B.Y(6,230.37,235.15,"Territ\xf3rio nacional \xe9 o espa\xe7o do Brasil, terra, mar e c\xe9u.",E.w,null)
A.bo0=new B.Y(6,235.15,239.92,"Extens\xe3o \xe9 navio ou avi\xe3o brasileiro como peda\xe7o do Brasil.",E.w,null)
A.bpo=new B.Y(6,239.92,245.67,"Sem preju\xedzo quer dizer sem apagar os tratados e regras internacionais.",E.w,null)
A.bjk=new B.Y(6,245.67,250.6,"Natureza p\xfablica \xe9 do governo, ou trabalhando a servi\xe7o dele.",E.w,null)
A.bdJ=new B.Y(6,250.6,255.22,"Alto-mar \xe9 o mar longe da costa, fora do mar territorial.",E.w,null)
A.bgu=new B.Y(6,255.22,260.72,"Mercante \xe9 o navio de com\xe9rcio, que transporta carga ou passageiros.",E.w,null)
A.boi=new B.Y(7,260.72,263.05,"O caminho de decis\xe3o, sim ou n\xe3o.",G.b6,null)
A.bh6=new B.Y(7,263.05,266.59,y.p,E.w,null)
A.bgB=new B.Y(7,266.59,270.4,"Primeira pergunta, o crime foi no territ\xf3rio nacional?",E.w,null)
A.bg2=new B.Y(7,270.4,273.3,"Se sim, pare aqui, vale a lei brasileira.",E.w,null)
A.bp8=new B.Y(7,273.3,275.56,"Se n\xe3o, fa\xe7a a segunda pergunta.",E.w,null)
A.bkk=new B.Y(7,275.56,280.37,"Foi em navio ou avi\xe3o brasileiro, na situa\xe7\xe3o do par\xe1grafo primeiro?",E.w,null)
A.bkG=new B.Y(7,280.37,284.33,"Se sim, \xe9 extens\xe3o do territ\xf3rio, vale a lei brasileira.",E.w,null)
A.beS=new B.Y(7,284.33,286.66,"Se n\xe3o, fa\xe7a a terceira pergunta.",E.w,null)
A.bll=new B.Y(7,286.66,291.33,"Foi a bordo de navio ou avi\xe3o estrangeiro privado, aqui no Brasil?",E.w,null)
A.bmv=new B.Y(7,291.33,295.07,"Se sim, vale a lei brasileira pelo par\xe1grafo segundo.",E.w,null)
A.boH=new B.Y(7,295.07,298.68,"Tr\xeas n\xe3o, e este artigo n\xe3o chama a lei brasileira.",E.w,null)
A.bkL=new B.Y(8,298.68,300.48,"Comparando lado a lado.",G.b6,null)
A.bhF=new B.Y(8,300.48,303.85,"Compare os tr\xeas lados para nunca confundir.",E.w,null)
A.bkj=new B.Y(8,303.85,309.1,"Primeiro lado, crime no territ\xf3rio nacional, lei brasileira direta.",E.w,null)
A.bms=new B.Y(8,309.1,314.12,"Segundo lado, navio ou avi\xe3o brasileiro, extens\xe3o do territ\xf3rio.",E.w,null)
A.biP=new B.Y(8,314.12,317.88,"Nesse lado, o p\xfablico vale onde quer que esteja.",E.w,null)
A.bo9=new B.Y(8,317.88,322.35,"O privado ou mercante s\xf3 vale na situa\xe7\xe3o escrita na lei.",E.w,null)
A.bjD=new B.Y(8,322.35,326.81,"Terceiro lado, estrangeiro privado aqui dentro do Brasil.",E.w,null)
A.bor=new B.Y(8,326.81,331.6,"Pousado, voando no nosso c\xe9u, no porto ou no mar territorial.",E.w,null)
A.blv=new B.Y(8,331.6,335.2,"Nos tr\xeas lados, quem manda \xe9 o lugar do crime.",E.w,null)
A.boy=new B.Y(9,335.2,336.47,"Exemplo resolvido.",G.b6,null)
A.biY=new B.Y(9,336.47,339.38,y.I,E.w,null)
A.boC=new B.Y(9,339.38,341.22,"Crime em avi\xe3o brasileiro.",E.w,null)
A.bmt=new B.Y(9,341.22,346.6,"Um crime \xe9 cometido em aeronave brasileira p\xfablica durante voo fora do pa\xeds.",E.w,null)
A.bnF=new B.Y(9,346.6,352.48,"Para efeitos penais, ela \xe9 extens\xe3o do territ\xf3rio nacional e vale a lei brasileira.",E.w,null)
A.beV=new B.Y(9,352.48,356.94,"Pergunta um, foi no territ\xf3rio nacional? N\xe3o, foi fora do pa\xeds.",E.w,null)
A.bkP=new B.Y(9,356.94,360.49,"Pergunta dois, \xe9 aeronave brasileira p\xfablica? Sim.",E.w,null)
A.bmm=new B.Y(9,360.49,365.16,"Ent\xe3o ela conta como extens\xe3o do territ\xf3rio, onde quer que esteja.",E.w,null)
A.blZ=new B.Y(9,365.16,369.62,"Resultado, aplica-se a lei brasileira, pelo par\xe1grafo primeiro.",E.w,null)
A.bfx=new B.Y(9,369.62,374.72,"Se fosse avi\xe3o estrangeiro privado, voando longe daqui, seria diferente.",E.w,null)
A.ber=new B.Y(9,374.72,378.05,"Ele n\xe3o estaria pousado aqui, nem no nosso c\xe9u.",E.w,null)
A.bge=new B.Y(9,378.05,382.16,"Nesse caso, o artigo quinto n\xe3o chamaria a lei brasileira.",E.w,null)
A.bf9=new B.Y(10,382.16,383.62,"Pegadinhas de prova.",G.b6,null)
A.bm0=new B.Y(10,383.62,386.98,y.N,E.w,null)
A.bo_=new B.Y(10,386.98,392.46,"Primeira pegadinha, achar que todo avi\xe3o brasileiro vale em qualquer lugar.",E.w,null)
A.bhw=new B.Y(10,392.46,396.92,"O p\xfablico vale onde estiver, o privado s\xf3 na situa\xe7\xe3o da lei.",E.w,null)
A.bf4=new B.Y(10,396.92,401.81,"Segunda pegadinha, esquecer a palavra privada no par\xe1grafo segundo.",E.w,null)
A.boj=new B.Y(10,401.81,405.46,"Estrangeiro que entra \xe9 o privado, aqui no Brasil.",E.w,null)
A.bj7=new B.Y(10,405.46,410.58,"Terceira pegadinha, ler sem preju\xedzo como se a lei brasileira sumisse.",E.w,null)
A.bjh=new B.Y(10,410.58,414.52,"N\xe3o some, os tratados continuam valendo junto com ela.",E.w,null)
A.bof=new B.Y(10,414.52,418.9,"Quarta pegadinha, tratar a extens\xe3o como se fosse para tudo.",E.w,null)
A.bpp=new B.Y(10,418.9,423.36,"A lei diz, para os efeitos penais, \xe9 s\xf3 para o Direito Penal.",E.w,null)
A.bhc=new B.Y(11,423.36,425.96,"Perguntas para responder de cabe\xe7a.",G.b6,null)
A.bnD=new B.Y(11,425.96,429.45,y.g,E.w,null)
A.bpa=new B.Y(11,429.45,434.13,"Primeira pergunta, crime no territ\xf3rio nacional, qual lei vale?",E.w,null)
A.boX=new B.Y(11,434.13,437.63,"Resposta, a lei brasileira, \xe9 a regra do caput.",E.w,null)
A.bmJ=new B.Y(11,437.63,443.13,"Segunda pergunta, avi\xe3o brasileiro p\xfablico, longe daqui, conta como o qu\xea?",E.w,null)
A.bmA=new B.Y(11,443.13,447.81,"Resposta, extens\xe3o do territ\xf3rio nacional, para efeitos penais.",E.w,null)
A.biq=new B.Y(11,447.81,453.16,"Terceira pergunta, navio estrangeiro privado no porto brasileiro, entra?",E.w,null)
A.bmL=new B.Y(11,453.16,457.76,"Resposta, entra, vale a lei brasileira pelo par\xe1grafo segundo.",E.w,null)
A.bfy=new B.Y(11,457.76,460.96,y.q,E.w,null)
A.bfW=new B.Y(12,460.96,462.83,"Onde as pessoas travam.",G.b6,null)
A.bip=new B.Y(12,462.83,465.66,"Repare onde quase todo mundo trava.",E.w,null)
A.blB=new B.Y(12,465.66,470.05,"Trava um, misturar o p\xfablico com o privado brasileiro.",E.w,null)
A.bhj=new B.Y(12,470.05,475.16,"Conserto, p\xfablico onde estiver, privado s\xf3 na situa\xe7\xe3o escrita.",E.w,null)
A.bjM=new B.Y(12,475.16,479.62,"Trava dois, achar que estrangeiro nunca entra na regra.",E.w,null)
A.bjQ=new B.Y(12,479.62,483.92,"Conserto, estrangeiro privado aqui dentro entra, sim.",E.w,null)
A.bjg=new B.Y(12,483.92,488.05,"Trava tr\xeas, pular a ressalva dos tratados no caput.",E.w,null)
A.bnk=new B.Y(12,488.05,492.84,"Conserto, vale sem apagar tratados e regras internacionais.",E.w,null)
A.bg4=new B.Y(13,492.84,493.97,"Ensine de volta.",G.b6,null)
A.biH=new B.Y(13,493.97,497.91,y.r,E.w,null)
A.bf7=new B.Y(13,497.91,501.64,"Diga com suas palavras, vale a lei do lugar do crime.",E.w,null)
A.bjN=new B.Y(13,501.64,506.64,"No Brasil, lei brasileira, e alguns navios e avi\xf5es contam como Brasil.",E.w,null)
A.bpm=new B.Y(13,506.64,511,"Estrangeiro privado aqui dentro tamb\xe9m segue a lei brasileira.",E.w,null)
A.bn7=new B.Y(13,511,515.72,y.k,E.w,null)
A.bfZ=new B.Y(14,515.72,516.66,"Para guardar.",G.b6,null)
A.ben=new B.Y(14,516.66,519.41,"Para guardar, repita a f\xf3rmula comigo.",G.c2,null)
A.bgK=new B.Y(14,519.41,522.01,"Territ\xf3rio nacional, lei brasileira.",G.c2,null)
A.bh2=new B.Y(14,522.01,525.12,"Extens\xe3o brasileira, lei brasileira tamb\xe9m.",G.c2,null)
A.blI=new B.Y(14,525.12,528.67,"Estrangeiro privado aqui, lei brasileira de novo.",G.c2,null)
A.bk3=new B.Y(14,528.67,531.2,"O lugar do crime \xe9 que chama a lei.",G.c2,null)
A.bg9=new B.Y(14,531.2,534.02,"Esse \xe9 o artigo quinto do C\xf3digo Penal.",G.c2,null)
A.bnC=new B.Y(14,534.02,537.22,y.i,G.c2,null)
A.c9o=w([A.bpf,A.bmn,A.bft,A.bma,A.bga,A.bfV,A.bob,A.bov,A.bgh,A.bp4,A.bdU,A.bgv,A.beF,A.bgU,A.bfT,A.bnO,A.bfc,A.bh3,A.bn_,A.bel,A.bm5,A.bl9,A.bju,A.bjw,A.bhZ,A.bl4,A.bnZ,A.bfd,A.bjs,A.boZ,A.bnv,A.be8,A.bk8,A.bi9,A.bg5,A.bg0,A.bm_,A.biX,A.boP,A.bnl,A.bkm,A.bo2,A.bnw,A.bkt,A.bej,A.bmB,A.bhM,A.bjP,A.bn0,A.biO,A.bep,A.bi7,A.bi2,A.bo0,A.bpo,A.bjk,A.bdJ,A.bgu,A.boi,A.bh6,A.bgB,A.bg2,A.bp8,A.bkk,A.bkG,A.beS,A.bll,A.bmv,A.boH,A.bkL,A.bhF,A.bkj,A.bms,A.biP,A.bo9,A.bjD,A.bor,A.blv,A.boy,A.biY,A.boC,A.bmt,A.bnF,A.beV,A.bkP,A.bmm,A.blZ,A.bfx,A.ber,A.bge,A.bf9,A.bm0,A.bo_,A.bhw,A.bf4,A.boj,A.bj7,A.bjh,A.bof,A.bpp,A.bhc,A.bnD,A.bpa,A.boX,A.bmJ,A.bmA,A.biq,A.bmL,A.bfy,A.bfW,A.bip,A.blB,A.bhj,A.bjM,A.bjQ,A.bjg,A.bnk,A.bg4,A.biH,A.bf7,A.bjN,A.bpm,A.bn7,A.bfZ,A.ben,A.bgK,A.bh2,A.blI,A.bk3,A.bg9,A.bnC],x.I)
A.ca5=w(["Situa\xe7\xe3o","Onde o crime acontece","Vale a lei brasileira?"],x.s)
A.cgj=w(["Territ\xf3rio nacional","Dentro do Brasil","Sim, pelo caput"],x.s)
A.cef=w(["Extens\xe3o do territ\xf3rio","Navio ou avi\xe3o brasileiro, na situa\xe7\xe3o da lei","Sim, pelo par\xe1grafo primeiro"],x.s)
A.ccM=w(["Estrangeiro privado aqui","Pousado, no nosso c\xe9u, no porto ou no mar territorial","Sim, pelo par\xe1grafo segundo"],x.s)
A.cjB=w([A.cgj,A.cef,A.ccM],x.E)
A.dZL=new H.pu("Artigo 5\xba do CP, os tr\xeas lugares",A.ca5,A.cjB)
A.d7s=new D.dx([8,A.dZL],x.V)
A.ceB=w(["Crime cometido no territ\xf3rio nacional segue qual lei?","O que significa sem preju\xedzo de tratados e regras internacionais?","Navio ou avi\xe3o brasileiro p\xfablico, longe do pa\xeds, conta como o qu\xea?","E o navio ou avi\xe3o brasileiro privado ou mercante, quando conta?","Navio ou avi\xe3o estrangeiro privado aqui no Brasil, entra na regra?"],x.s)
A.cUG=w(["A lei brasileira. \xc9 a regra principal do caput, a territorialidade, vale a lei de onde o crime aconteceu.","A lei brasileira vale sem apagar conven\xe7\xf5es, tratados e regras de direito internacional. Os acordos com outros pa\xedses continuam valendo junto.","Extens\xe3o do territ\xf3rio nacional, para os efeitos penais, onde quer que se encontre. O mesmo vale para o que est\xe1 a servi\xe7o do governo brasileiro.","S\xf3 na situa\xe7\xe3o escrita na lei, avi\xe3o no espa\xe7o a\xe9reo correspondente e navio em alto-mar. Privado brasileiro n\xe3o vale em qualquer lugar.","Entra. Avi\xe3o pousado aqui ou voando no espa\xe7o a\xe9reo correspondente, e navio em porto ou mar territorial do Brasil, seguem a lei brasileira pelo par\xe1grafo segundo."],x.s)
A.e_L=new H.ij("Territorialidade","O nome deste princ\xedpio, que \xe9 a ep\xedgrafe do artigo quinto. Vale a lei do lugar onde o crime foi cometido.")
A.e_O=new H.ij("Territ\xf3rio nacional","O espa\xe7o do Brasil, a terra, o mar territorial e o c\xe9u acima dele. Crime cometido a\xed dentro segue a lei brasileira.")
A.e01=new H.ij("Extens\xe3o do territ\xf3rio","Navio ou avi\xe3o brasileiro tratado como peda\xe7o do Brasil, para os efeitos penais. O p\xfablico vale onde estiver, o privado s\xf3 na situa\xe7\xe3o escrita na lei.")
A.e09=new H.ij("Sem preju\xedzo","Sem apagar. A lei brasileira se aplica sem apagar conven\xe7\xf5es, tratados e regras de direito internacional, que continuam valendo junto.")
A.e02=new H.ij("Natureza p\xfablica","Do governo, ou a servi\xe7o do governo brasileiro. Navio e avi\xe3o assim contam como extens\xe3o do territ\xf3rio onde quer que se encontrem.")
A.e04=new H.ij("Alto-mar e mar territorial","Alto-mar \xe9 o mar longe da costa, fora do mar territorial de qualquer pa\xeds. Mar territorial \xe9 a faixa de mar junto \xe0 costa, que faz parte do territ\xf3rio do pa\xeds.")
A.cK3=w([A.e_L,A.e_O,A.e01,A.e09,A.e02,A.e04],x.R)
A.ba9=new H.Eg("Crime no territ\xf3rio brasileiro se julga pela lei brasileira","A lei brasileira se aplica ao crime cometido no territ\xf3rio nacional, incluindo embarca\xe7\xf5es e aeronaves brasileiras como extens\xe3o do territ\xf3rio nas hip\xf3teses do artigo.","\xc9 a territorialidade como regra, sem preju\xedzo de tratados e regras internacionais. Navio e avi\xe3o p\xfablicos brasileiros s\xe3o territ\xf3rio para fins penais onde estiverem. Os mercantes ou privados contam como extens\xe3o em alto-mar ou no espa\xe7o a\xe9reo correspondente, e a lei brasileira tamb\xe9m alcan\xe7a crimes a bordo de embarca\xe7\xe3o ou aeronave estrangeira privada em porto, mar territorial, pouso ou voo sobre o Brasil.",A.ceB,A.cUG,"Tr\xeas lugares chamam a lei brasileira, o territ\xf3rio nacional, a extens\xe3o brasileira e o estrangeiro privado aqui dentro. Nos tr\xeas, quem manda \xe9 o lugar do crime.","Territ\xf3rio nacional + crime = lei brasileira\nExtens\xe3o brasileira + crime = lei brasileira\nEstrangeiro privado aqui + crime = lei brasileira","S\xe3o tr\xeas portas de entrada para a lei brasileira. Basta uma delas estar aberta para este artigo chamar a lei brasileira.",M.a6q,A.cK3,"Crime em avi\xe3o brasileiro","Um crime \xe9 cometido em aeronave brasileira p\xfablica durante voo fora do pa\xeds. Para efeitos penais, ela \xe9 extens\xe3o do territ\xf3rio nacional e vale a lei brasileira.")
A.aFI=new C.I7("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/lei-seca/cp-artigo-5-droll-barge.mp3",A.c9o,A.d7s,"Abertura. Crime cometido num avi\xe3o brasileiro, fora do pa\xeds, segue qual lei? Hoje \xe9 o artigo quinto do C\xf3digo Penal. O nome dele \xe9 territorialidade. E ele desenha o mapa de onde a lei brasileira vale.\\n\\nUma cena da vida real. Imagine um avi\xe3o brasileiro, p\xfablico, voando bem longe daqui. L\xe1 dentro, durante o voo, algu\xe9m comete um crime. O avi\xe3o n\xe3o est\xe1 sobre o Brasil. Mesmo assim, a lei brasileira pode valer ali dentro? Guarde essa cena, porque o artigo quinto responde exatamente isso.\\n\\nTexto oficial. Leia comigo o texto da lei, palavra por palavra. Aplica-se a lei brasileira, sem preju\xedzo de conven\xe7\xf5es, tratados e regras de direito internacional, ao crime cometido no territ\xf3rio nacional. Par\xe1grafo primeiro, para os efeitos penais, consideram-se como extens\xe3o do territ\xf3rio nacional as embarca\xe7\xf5es e aeronaves brasileiras, de natureza p\xfablica ou a servi\xe7o do governo brasileiro onde quer que se encontrem, bem como as aeronaves e as embarca\xe7\xf5es brasileiras, mercantes ou de propriedade privada, que se achem, respectivamente, no espa\xe7o a\xe9reo correspondente ou em alto-mar. Par\xe1grafo segundo, \xe9 tamb\xe9m aplic\xe1vel a lei brasileira aos crimes praticados a bordo de aeronaves ou embarca\xe7\xf5es estrangeiras de propriedade privada, achando-se aquelas em pouso no territ\xf3rio nacional ou em v\xf4o no espa\xe7o a\xe9reo correspondente, e estas em porto ou mar territorial do Brasil. Guarde tr\xeas palavras. Territ\xf3rio nacional. Extens\xe3o do territ\xf3rio. Estrangeiro aqui dentro.\\n\\nA ideia central, em linguagem simples. Em palavras bem simples, funciona assim. Crime cometido no territ\xf3rio nacional, vale a lei brasileira. Alguns navios e avi\xf5es brasileiros contam como peda\xe7o do Brasil. Isso vale mesmo quando eles est\xe3o longe daqui. E estrangeiro privado aqui tamb\xe9m entra. Resumindo, o lugar do crime \xe9 que chama a lei brasileira.\\n\\nUma analogia do dia a dia. Pense na sua casa e nas regras dela. Dentro da casa, valem as regras da casa, sem discuss\xe3o. Agora imagine um quintal que se move com voc\xea pelo mundo. O navio e o avi\xe3o p\xfablicos brasileiros s\xe3o esse quintal m\xf3vel. Onde eles estiverem, ali dentro vale a regra brasileira. Se o navio estrangeiro privado est\xe1 no nosso porto, ele est\xe1 dentro da casa. E dentro da casa, vale a regra da casa.\\n\\nDesmontando em tr\xeas partes. Agora vamos separar as tr\xeas partes do artigo. A primeira \xe9 o caput, a regra principal. Crime no territ\xf3rio nacional, lei brasileira aplicada. Ela diz, sem preju\xedzo de conven\xe7\xf5es, tratados e regras internacionais. Ou seja, acordos com outros pa\xedses continuam valendo junto. Segunda parte, par\xe1grafo primeiro, a extens\xe3o. Navio e avi\xe3o brasileiros p\xfablicos contam como Brasil onde estiverem. O mesmo vale para os que est\xe3o a servi\xe7o do governo brasileiro. Privado ou mercante brasileiro s\xf3 conta em situa\xe7\xe3o certa. Avi\xe3o no espa\xe7o a\xe9reo correspondente, navio em alto-mar. Terceira parte, par\xe1grafo segundo, estrangeiro aqui dentro. Avi\xe3o estrangeiro privado pousado aqui ou voando no nosso c\xe9u entra. Navio estrangeiro privado no porto ou no mar territorial tamb\xe9m entra.\\n\\nOs termos, um por um. Vamos traduzir as palavras dif\xedceis. Territorialidade \xe9 a regra do lugar do crime. Territ\xf3rio nacional \xe9 o espa\xe7o do Brasil, terra, mar e c\xe9u. Extens\xe3o \xe9 navio ou avi\xe3o brasileiro como peda\xe7o do Brasil. Sem preju\xedzo quer dizer sem apagar os tratados e regras internacionais. Natureza p\xfablica \xe9 do governo, ou trabalhando a servi\xe7o dele. Alto-mar \xe9 o mar longe da costa, fora do mar territorial. Mercante \xe9 o navio de com\xe9rcio, que transporta carga ou passageiros.\\n\\nO caminho de decis\xe3o, sim ou n\xe3o. Quando cair um caso, percorra este caminho comigo. Primeira pergunta, o crime foi no territ\xf3rio nacional? Se sim, pare aqui, vale a lei brasileira. Se n\xe3o, fa\xe7a a segunda pergunta. Foi em navio ou avi\xe3o brasileiro, na situa\xe7\xe3o do par\xe1grafo primeiro? Se sim, \xe9 extens\xe3o do territ\xf3rio, vale a lei brasileira. Se n\xe3o, fa\xe7a a terceira pergunta. Foi a bordo de navio ou avi\xe3o estrangeiro privado, aqui no Brasil? Se sim, vale a lei brasileira pelo par\xe1grafo segundo. Tr\xeas n\xe3o, e este artigo n\xe3o chama a lei brasileira.\\n\\nComparando lado a lado. Compare os tr\xeas lados para nunca confundir. Primeiro lado, crime no territ\xf3rio nacional, lei brasileira direta. Segundo lado, navio ou avi\xe3o brasileiro, extens\xe3o do territ\xf3rio. Nesse lado, o p\xfablico vale onde quer que esteja. O privado ou mercante s\xf3 vale na situa\xe7\xe3o escrita na lei. Terceiro lado, estrangeiro privado aqui dentro do Brasil. Pousado, voando no nosso c\xe9u, no porto ou no mar territorial. Nos tr\xeas lados, quem manda \xe9 o lugar do crime.\\n\\nExemplo resolvido. Vamos resolver um exemplo, passo a passo. Crime em avi\xe3o brasileiro. Um crime \xe9 cometido em aeronave brasileira p\xfablica durante voo fora do pa\xeds. Para efeitos penais, ela \xe9 extens\xe3o do territ\xf3rio nacional e vale a lei brasileira. Pergunta um, foi no territ\xf3rio nacional? N\xe3o, foi fora do pa\xeds. Pergunta dois, \xe9 aeronave brasileira p\xfablica? Sim. Ent\xe3o ela conta como extens\xe3o do territ\xf3rio, onde quer que esteja. Resultado, aplica-se a lei brasileira, pelo par\xe1grafo primeiro. Se fosse avi\xe3o estrangeiro privado, voando longe daqui, seria diferente. Ele n\xe3o estaria pousado aqui, nem no nosso c\xe9u. Nesse caso, o artigo quinto n\xe3o chamaria a lei brasileira.\\n\\nPegadinhas de prova. Cuidado com as trocas que a prova adora fazer. Primeira pegadinha, achar que todo avi\xe3o brasileiro vale em qualquer lugar. O p\xfablico vale onde estiver, o privado s\xf3 na situa\xe7\xe3o da lei. Segunda pegadinha, esquecer a palavra privada no par\xe1grafo segundo. Estrangeiro que entra \xe9 o privado, aqui no Brasil. Terceira pegadinha, ler sem preju\xedzo como se a lei brasileira sumisse. N\xe3o some, os tratados continuam valendo junto com ela. Quarta pegadinha, tratar a extens\xe3o como se fosse para tudo. A lei diz, para os efeitos penais, \xe9 s\xf3 para o Direito Penal.\\n\\nPerguntas para responder de cabe\xe7a. Agora pause na sua cabe\xe7a e responda sem olhar. Primeira pergunta, crime no territ\xf3rio nacional, qual lei vale? Resposta, a lei brasileira, \xe9 a regra do caput. Segunda pergunta, avi\xe3o brasileiro p\xfablico, longe daqui, conta como o qu\xea? Resposta, extens\xe3o do territ\xf3rio nacional, para efeitos penais. Terceira pergunta, navio estrangeiro privado no porto brasileiro, entra? Resposta, entra, vale a lei brasileira pelo par\xe1grafo segundo. Se voc\xea acertou as tr\xeas, o artigo j\xe1 \xe9 seu.\\n\\nOnde as pessoas travam. Repare onde quase todo mundo trava. Trava um, misturar o p\xfablico com o privado brasileiro. Conserto, p\xfablico onde estiver, privado s\xf3 na situa\xe7\xe3o escrita. Trava dois, achar que estrangeiro nunca entra na regra. Conserto, estrangeiro privado aqui dentro entra, sim. Trava tr\xeas, pular a ressalva dos tratados no caput. Conserto, vale sem apagar tratados e regras internacionais.\\n\\nEnsine de volta. Agora ensine de volta, como se explicasse para um amigo. Diga com suas palavras, vale a lei do lugar do crime. No Brasil, lei brasileira, e alguns navios e avi\xf5es contam como Brasil. Estrangeiro privado aqui dentro tamb\xe9m segue a lei brasileira. Se voc\xea consegue explicar assim, sem ler, voc\xea aprendeu de verdade.\\n\\nPara guardar. Para guardar, repita a f\xf3rmula comigo. Territ\xf3rio nacional, lei brasileira. Extens\xe3o brasileira, lei brasileira tamb\xe9m. Estrangeiro privado aqui, lei brasileira de novo. O lugar do crime \xe9 que chama a lei. Esse \xe9 o artigo quinto do C\xf3digo Penal. Na pr\xf3xima, a gente continua a partir daqui.",A.ba9)
A.ami=new D.a4(A.dhz,[A.aFL,A.aFK,A.aFM,A.aFJ,A.aFI],D.G("a4<c,I7>"))
A.a0L=new D.P(0,18,0,0)
A.ekx=new D.H("Cat\xe1logo completo n\xe3o carregou agora. Os principais c\xf3digos continuam aqui.",null,P.fa,null,null,null,null,null,null,null,null)
A.dm1=new D.B(A.a0L,A.ekx,null)
A.erO=new D.H("Nenhuma lei nesta categoria no cat\xe1logo.",null,F.bQ,F.I,null,null,null,null,null,null,null)
A.dmn=new D.B(T.ju,A.erO,null)
A.eo3=new D.H("Carregando o cat\xe1logo completo de leis...",null,P.fa,null,null,null,null,null,null,null,null)
A.dms=new D.B(A.a0L,A.eo3,null)
A.egG=new D.H("Nenhuma lei ou artigo com \xe1udio com esse nome.",null,W.wC,null,null,null,null,null,null,null,null)
A.do4=new D.B(T.ju,A.egG,null)
A.deO={"lei-desapropriacao":0,"lei-registros-publicos":1,"lei-legislacao-tributaria":2}
A.dSQ=new D.c5(A.deO,3,x.M)
A.dez={cadh:0,"convencao-belem-para":1,"convencao-cedaw-mulher":2,"convencao-cerd-racial":3,"convencao-contra-tortura":4,"convencao-genocidio":5,"convencao-viena-tratados":6,"declaracao-cartagena":7,"declaracao-universal-direitos-humanos":8,pidcp:9,"ec-reforma-previdencia":10,"lei-lgpd":11,"lei-marco-civil":12,"lei-falencia":13,"lei-licitacoes":14,lcade:15,lda:16,ldb:17,lalp:18,lalim:19,lbio:20,"lei-acao-civil-publica":21,"lei-acao-popular":22,"lei-acesso-informacao":23,"lei-adi-adc":24,"lei-adpf":25,"lei-anticorrupcao":26,"lei-arbitragem":27,"lei-habeas-data":28,"lei-improbidade":29,"lei-lindb":30,"lei-mandado-seguranca":31,"lei-mediacao":32,"lei-superendividamento":33,lle:34,lmi:35,lmls:36}
A.dT8=new D.c5(A.dez,37,x.M)
A.dg4={lci:0,"lei-abuso-autoridade":1,"lei-antiterrorismo":2,"lei-contravencoes":3,"lei-crimes-ambientais":4,"lei-crimes-democraticos":5,"lei-crimes-financeiro":6,"lei-crimes-hediondos":7,"lei-crimes-responsabilidade":8,"lei-crimes-transnacionais":9,"lei-crimes-tributario":10,"lei-drogas":11,"lei-feminicidio":12,"lei-henry-borel":13,"lei-identificacao-criminal":14,"lei-interceptacao-telefonica":15,"lei-lavagem-dinheiro":16,"lei-lep":17,"lei-maria-penha":18,"lei-organizacoes-criminosas":19,"lei-pacote-anticrime":20,"lei-prisao-temporaria":21,"lei-tortura":22,lpt:23,lrac:24,"estatuto-roma":25,lep:26,lmp:27,ld:28,loc:29,laa:30,lit:31,lch:32,ltort:33,lca:34,llav:35,lcp:36,lat:37,lcsf:38}
A.dTZ=new D.c5(A.dg4,39,x.M)
A.emd=new D.H("N\xe3o foi poss\xedvel carregar os artigos desta lei.",null,F.bu,null,null,null,null,null,null,null,null)
A.euL=new D.H("Ouvir audioaula do artigo",null,F.bj,null,null,null,null,null,null,null,null)
A.eA0=new A8.ox("Artigos com \xe1udio, toque para ouvir",null,Z.eJ,F.bl,null)})()};
(a=>{a["eP2vXCmJdjxDazrltU2DCfmWDE0="]=a.current})($__dart_deferred_initializers__);