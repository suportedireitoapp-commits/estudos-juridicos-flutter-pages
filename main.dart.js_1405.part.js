((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,D,F,A_,A0,A1,A2,P,Q,A3,A4,A5,A6,H,A7,B,C,A8,E={
aok(){var w=0,v=D.l(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i
var $async$aok=D.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return D.b(V.LQ("vade_mecum_leis/catalogo"),$async$aok)
case 3:j=e
if(x.j.b(j)){m=J.fO(j,x.f)
m=D.f4(m,new E.dqz(),m.$ti.i("M.E"),x.P)
l=D.G(m,D.N(m).i("M.E"))}else l=M.bx
r=W.dFU()
if(r==null){u=l
w=1
break}t=5
w=8
return D.b(r.a1("vade_mecum_leis").ig(0).cf(0,"nome",!0).bR(500).aJ(0,F.bk),$async$aok)
case 8:q=e
p=J.dp(q,x.P)
w=!J.bD(p)?9:10
break
case 9:w=11
return D.b(V.LP("vade_mecum_leis/catalogo",p),$async$aok)
case 11:u=p
w=1
break
case 10:t=2
w=7
break
case 5:t=4
i=s.pop()
o=D.a1(i)
n=D.an(i)
w=7
break
case 4:w=2
break
case 7:u=l
w=1
break
case 1:return D.j(u,v)
case 2:return D.i(s.at(-1),v)}})
return D.k($async$aok,v)},
dqz:function dqz(){},
jI(d){var w=d==null?null:F.b.u(J.a7(d))
return w==null?"":w},
dUs(d){var w
if(typeof d=="number")w=F.l.a9(d)
else{w=D.bg(D.n(d==null?"":d),null)
if(w==null)w=0}return w},
dFQ(d){var w,v,u="Medida Provis\xf3ria",t=J.R(d),s=E.jI(t.h(d,"categoria")).toLowerCase(),r=E.jI(t.h(d,"tipo")).toLowerCase(),q=t.h(d,"nome"),p=E.jI(q==null?t.h(d,"titulo"):q)
q=t.h(d,"ementa")
w=E.jI(q==null?t.h(d,"descricao"):q)
q=t.h(d,"slug")
v=E.jI(q==null?t.h(d,"id"):q).toLowerCase()
if(s==="constituicao"||F.b.S(v,"constituicao-"))return""
if(v==="cf"||v==="cf88")return"C\xf3digos"
if(s==="codigo"||F.b.k(r,"codigo"))return"C\xf3digos"
if(s==="oab"||F.b.k(r,"oab")||F.b.k(v,"oab"))return"OAB"
if(s==="estatuto"||F.b.k(r,"estatuto")||F.b.S(p,"Estatuto"))return"Estatutos"
if(A.dGx.k(0,v))return"Leis Penais"
t=!0
if(!F.b.S(v,"lc-"))if(v!=="complementar")if(v!=="lei-lrf")if(v!=="lrt")if(v!=="lei-ficha-limpa"){t=D.W("Lei Complementar",!1,!1,!1,!1)
t=t.b.test(p)}if(t)return"Complementares"
if(A.dFu.k(0,v)||F.b.S(w,"Decreto-Lei"))return"Decretos-Leis"
if(F.b.S(v,"decreto-")||F.b.S(p,"Decreto"))return"Decretos"
if(F.b.k(p,u)||F.b.S(w,u))return"Medidas Provis\xf3rias"
if(A.dFJ.k(0,v))return"Leis Especiais"
return"Ordin\xe1rias"},
ep1(d){var w
switch(d){case"C\xf3digos":w=F.b6
break
case"Estatutos":w=F.bX
break
case"Leis Penais":w=F.ct
break
case"OAB":w=F.cK
break
case"Complementares":w=F.cy
break
case"Decretos":w=F.MP
break
case"Decretos-Leis":w=F.l_
break
default:w=F.hl
break}return w},
exe(d){var w,v,u,t,s,r,q,p,o,n="descricao",m=J.R(d),l=m.h(d,"slug")
if(l==null)l=m.h(d,"tabela_nome")
w=E.jI(l==null?m.h(d,"id"):l).toLowerCase()
l=m.h(d,"nome")
v=E.jI(l==null?m.h(d,"titulo"):l)
if(w.length===0||v.length===0)return null
if(F.b.S(w,"constituicao-")||E.jI(m.h(d,"categoria")).toLowerCase()==="constituicao")return null
u=A.P6.h(0,w)
if(u==null)u=w
l=m.h(d,"total_artigos")
if(l==null)l=m.h(d,"artigos_total")
t=E.dUs(l==null?m.h(d,"total"):l)
for(s=0;s<10;++s){r=A.mj[s]
if(r.a===u){m=E.dFQ(d)
l=A.aj5.h(0,w)
if(l==null)l=r.y
return new E.jQ(w,r.b,r.c,r.d,r.e,r.f,r.r,m,t,l)}}q=E.dFQ(d)
l=E.jI(m.h(d,"sigla")).length===0?w.toUpperCase():E.jI(m.h(d,"sigla"))
m=E.jI(m.h(d,n)).length===0?E.jI(m.h(d,"ementa")):E.jI(m.h(d,n))
p=E.ep1(q)
o=A.aj5.h(0,w)
return new E.jQ(w,v,l,m,1,F.cL,p,q,t,o==null?0:o)},
aVI(d){return x.f.b(d)?D.c5(d,x.N,x.z):F.c_},
aVG(d){var w,v
if(x.j.b(d)){w=D.a([],x.s)
for(v=J.aj(d);v.q();)w.push(D.n(v.gC(v)))}else w=F.u
return w},
eCg(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i="paragrafo",h=E.aVI(J.x(d,"audio_transcricao")),g=D.a([],x.I),f=h.h(0,"frases")
if(x.j.b(f))for(w=J.fO(f,x.f),v=J.aj(w.a),w=w.$ti,u=new D.iU(v,w.i("iU<1>")),w=w.c,t=x.N,s=x.z;u.q();){r=D.c5(w.a(v.gC(v)),t,s)
q=r.h(0,i)
if(typeof q=="number")q=F.l.a9(q)
else{q=D.bg(D.n(q==null?"":q),j)
if(q==null)q=0}p=D.cc(r.h(0,"inicio"))
if(p==null)p=j
if(p==null)p=0
o=D.cc(r.h(0,"fim"))
if(o==null)o=j
if(o==null)o=0
n=r.h(0,"texto")
n=n==null?j:F.b.u(J.a7(n))
if(n==null)n=""
m=r.h(0,"formato")
m=m==null?j:F.b.u(J.a7(m))
switch(m==null?"":m){case"titulo":m=G.aY
break
case"topico":m=G.ep
break
case"citacao":m=I.iN
break
case"destaque":m=G.bZ
break
default:m=C.t
break}g.push(new B.Q(q,p,o,n,m,j))}l=D.I(x.S,x.X)
k=E.aVI(h.h(0,"tabela"))
if(k.gbt(k)){w=E.dUs(k.h(0,i))
v=E.jI(k.h(0,"titulo"))
u=E.aVG(k.h(0,"cabecalho"))
t=D.a([],x.E)
s=x.g.a(k.h(0,"linhas"))
s=J.aj(s==null?F.dy:s)
while(s.q())t.push(E.aVG(s.gC(s)))
l.m(0,w,new H.oo(v,u,t))}return new D.aNs(g,l)},
ev3(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="explicacao",h=J.R(a2),g=E.aVI(h.h(a2,"audio_resumo_cornell")),f=E.aVI(h.h(a2,"audio_formula")),e=E.aVI(h.h(a2,"audio_exemplo")),d=h.h(a2,"audio_termos"),a0=E.jI(h.h(a2,"audio_ideia_titulo")),a1=E.jI(h.h(a2,"audio_ideia_central"))
h=E.jI(h.h(a2,"audio_ideia_complemento"))
w=E.aVG(g.h(0,"perguntas"))
v=E.aVG(g.h(0,"anotacoes"))
u=E.jI(g.h(0,"sintese"))
t=E.jI(f.h(0,"frase"))
s=E.jI(f.h(0,i))
r=E.aVG(f.h(0,"passos"))
q=D.a([],x.R)
if(x.j.b(d))for(p=J.fO(d,x.f),o=J.aj(p.a),p=p.$ti,n=new D.iU(o,p.i("iU<1>")),p=p.c;n.q();){m=p.a(o.gC(o))
l=J.R(m)
k=l.h(m,"termo")
k=k==null?null:F.b.u(J.a7(k))
if(k==null)k=""
m=l.h(m,i)
m=m==null?null:F.b.u(J.a7(m))
q.push(new H.hL(k,m==null?"":m))}j=new H.Ch(a0,a1,h,w,v,u,t,s,r,q,E.jI(e.h(0,"titulo")),E.jI(e.h(0,"texto")))
return j.gpP()?null:j},
dW7(d){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=D.I(x.N,x.q)
for(w=J.aj(d),v=!1;w.q();){u=w.gC(w)
t=J.R(u)
s=t.h(u,"texto")
r=s==null?l:F.b.u(J.a7(s))
if(r==null)r=""
if(r.length===0)continue
s=t.h(u,"numero")
s=s==null?l:F.b.u(J.a7(s))
q=A6.dYd(s==null?"":s,r)
s=D.W("^\\d",!0,!1,!1,!1)
if(!s.b.test(q)){v=!0
continue}p=E.eCg(u)
s=t.h(u,"epigrafe")
s=s==null?l:F.b.u(J.a7(s))
if(s==null)s=""
o=t.h(u,"audio_url")
o=o==null?l:F.b.u(J.a7(o))
if(o==null)o=""
t=t.h(u,"audio_roteiro")
t=t==null?l:F.b.u(J.a7(t))
if(t==null)t=""
u=E.ev3(u)
n=k.h(0,q)
if(n!=null)m=!n.b&&v
else m=!0
if(m)k.m(0,q,new D.V(new E.oG(q,s,r,o,t,p.a,p.b,u),v))}w=k.$ti.i("bo<2>")
w=D.f4(new D.bo(k,w),new E.dpN(),w.i("M.E"),x.G)
w=D.G(w,D.N(w).i("M.E"))
F.c.by(w,new E.dpO(new E.dpP(),new E.dpQ()))
return w},
ego(){return new E.J1(null)},
aVN(d){var w={}
w.a=d.toLowerCase()
A2.Fp.aW(0,new E.dna(w))
return F.b.u(w.a)},
aW8(d,e){var w
if(F.b.u(e.d).length===0)w=d.a==="cp"&&A.Pb.U(0,"Art. "+e.a)
else w=!0
return w},
a2b(a5,a6,a7,a8){var w=0,v=D.l(x.H),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$a2b=D.h(function(a9,b0){if(a9===1)return D.i(b0,v)
for(;;)switch(w){case 0:if(!E.aW8(a8,a6)){w=1
break}t=x.o
s=D.a([],t)
t=a7==null?D.a([a6],t):a7
r=t.length
q=a8.a
p=q==="cp"
o=0
for(;o<t.length;t.length===r||(0,D.J)(t),++o){n=t[o]
if(F.b.u(n.d).length===0)m=p&&A.Pb.U(0,"Art. "+n.a)
else m=!0
if(m)s.push(n)}l=F.c.mw(s,new E.dyx(a6))
w=3
return D.b(E.aX6(q,a6.a),$async$a2b)
case 3:t=$.cB()
r=D.a([],x.v)
for(m=s.length,k=a8.b,j=a8.f,i=a8.r,q="lei-seca-"+q+"-artigo-",h="Lei Seca em \xe1udio \xb7 "+a8.c,o=0;o<s.length;s.length===m||(0,D.J)(s),++o){n=s[o]
g=p?A.Pb.h(0,"Art. "+n.a):null
f=n.a
e=n.b
d=e.length===0
a0=d?h:"Lei Seca em \xe1udio \xb7 "+e
a1=n.d
a1=F.b.u(a1).length!==0?a1:g.c
a2=n.f
if(!(a2.length!==0)){a2=g==null?null:g.d
if(a2==null)a2=F.f0}a3=n.r
if(!(a3.a!==0)){a3=g==null?null:g.e
if(a3==null)a3=F.eN}a4=n.e
if(!(a4.length!==0))a4=g==null?null:g.f
e=d?k:e+" \xb7 "+k
d=n.w
if(d==null)d=g==null?null:g.r
r.push(new Ay.iM(q+f,"Art. "+f+"\xba \xb7 "+k,a0,a1,j,i,null,Az.fh,null,null,null,null,a2,a3,a4,"Artigo",n.c,e,!0,d,null))}w=4
return D.b(t.aoJ(r,l<0?0:l),$async$a2b)
case 4:w=a5.e!=null?5:6
break
case 5:w=7
return D.b(D.Fk(a5,null,null,null),$async$a2b)
case 7:case 6:case 1:return D.j(u,v)}})
return D.k($async$a2b,v)},
aoh(d,e){return D.d6(F.R,null,new E.doO(e),null,d,!0,!0,!0,T.dp,null,!1,!1,x.H)},
jQ:function jQ(d,e,f,g,h,i,j,k,l,m){var _=this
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
oG:function oG(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dpP:function dpP(){},
dpQ:function dpQ(){},
dpN:function dpN(){},
dpO:function dpO(d,e){this.a=d
this.b=e},
J1:function J1(d){this.a=d},
akq:function akq(d,e,f,g){var _=this
_.d=d
_.e=e
_.f=f
_.r=""
_.w=g
_.x=!0
_.c=_.a=_.Q=_.z=_.y=null},
cSJ:function cSJ(d,e){this.a=d
this.b=e},
cSU:function cSU(d){this.a=d},
cSK:function cSK(d){this.a=d},
cSF:function cSF(d,e){this.a=d
this.b=e},
cSG:function cSG(d){this.a=d},
cSH:function cSH(d){this.a=d},
cSI:function cSI(d,e){this.a=d
this.b=e},
cSE:function cSE(d,e){this.a=d
this.b=e},
cSB:function cSB(d){this.a=d},
cSC:function cSC(){},
cSD:function cSD(d,e){this.a=d
this.b=e},
cSN:function cSN(){},
cSO:function cSO(d){this.a=d},
cSP:function cSP(d){this.a=d},
cSQ:function cSQ(d){this.a=d},
cSL:function cSL(){},
cSM:function cSM(){},
cSR:function cSR(d,e){this.a=d
this.b=e},
cSS:function cSS(d,e){this.a=d
this.b=e},
cST:function cST(d,e){this.a=d
this.b=e},
cSY:function cSY(d){this.a=d},
cSZ:function cSZ(d){this.a=d},
cT_:function cT_(d){this.a=d},
cT0:function cT0(d){this.a=d},
cT1:function cT1(d){this.a=d},
cT2:function cT2(d,e){this.a=d
this.b=e},
cT3:function cT3(d){this.a=d},
cSX:function cSX(d){this.a=d},
cT5:function cT5(d,e){this.a=d
this.b=e},
cSW:function cSW(d){this.a=d},
cSV:function cSV(){},
cT4:function cT4(d){this.a=d},
cT6:function cT6(d){this.a=d},
RY:function RY(d,e,f){this.c=d
this.d=e
this.a=f},
cVq:function cVq(d){this.a=d},
ago:function ago(d,e){this.c=d
this.a=e},
cc4:function cc4(d,e){this.a=d
this.b=e},
dna:function dna(d){this.a=d},
dyx:function dyx(d){this.a=d},
doO:function doO(d){this.a=d},
doN:function doN(d){this.a=d},
aK7:function aK7(d,e,f){this.c=d
this.d=e
this.a=f},
QZ:function QZ(d,e,f){this.c=d
this.d=e
this.a=f},
afg:function afg(d,e,f,g){var _=this
_.d=d
_.e=e
_.f=f
_.r=""
_.w=50
_.x=!0
_.y=!1
_.z=g
_.c=_.a=_.ay=_.ax=_.at=_.as=_.Q=null},
c3S:function c3S(d,e){this.a=d
this.b=e},
c3T:function c3T(d,e){this.a=d
this.b=e},
c3P:function c3P(d,e){this.a=d
this.b=e},
c3R:function c3R(d,e){this.a=d
this.b=e},
c3U:function c3U(d){this.a=d},
c3V:function c3V(d,e){this.a=d
this.b=e},
c4_:function c4_(d){this.a=d},
c40:function c40(d){this.a=d},
c3Q:function c3Q(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
c3O:function c3O(d,e){this.a=d
this.b=e},
c3N:function c3N(d,e,f){this.a=d
this.b=e
this.c=f},
c44:function c44(d){this.a=d},
c45:function c45(d){this.a=d},
c47:function c47(d){this.a=d},
c42:function c42(d,e){this.a=d
this.b=e},
c46:function c46(d){this.a=d},
c43:function c43(d){this.a=d},
c48:function c48(d,e){this.a=d
this.b=e},
c41:function c41(d,e){this.a=d
this.b=e},
c3Z:function c3Z(){},
c3Y:function c3Y(d,e){this.a=d
this.b=e},
c3X:function c3X(d,e,f){this.a=d
this.b=e
this.c=f},
c3W:function c3W(d,e){this.a=d
this.b=e},
Sb(){var w,v
try{w=$.bb().b
w===$&&D.f()
return w}catch(v){return null}},
aod(){var w,v,u=null
try{w=E.Sb()
if(w==null)w=u
else{w=w.gaL().e.a
w=w==null?u:w.r
w=w==null?u:w.a}return w}catch(v){return u}},
aWt(){var w=0,v=D.l(x.b),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
var $async$aWt=D.h(function(b1,b2){if(b1===1){s.push(b2)
w=t}for(;;)switch(w){case 0:a7=E.Sb()
a8=E.aod()
if(a7==null||a8==null){u=A.b4z
w=1
break}t=4
w=7
return D.b(a7.a1("lei_seca_audio_progresso").aI(0,y.z).ac("user_id",a8).pH(0,"ultimo_play_em",!1,!1).bR(200),$async$aWt)
case 7:r=b2
q=D.a([],x.u)
for(f=J.aj(r),e=x.f;f.q();){p=f.gC(f)
d=D.n(J.x(e.a(p),"slug"))
a0=D.n(J.x(p,"artigo"))
a1=J.z(J.x(p,"favorito"),!0)
a2=D.cc(J.x(p,"plays"))
a2=a2==null?null:F.l.a9(a2)
if(a2==null)a2=0
a3=J.x(p,"ultimo_play_em")
a3=D.eX(D.n(a3==null?"":a3))
a4=D.cc(J.x(p,"posicao_segundos"))
if(a4==null)a4=null
if(a4==null)a4=0
a5=D.cc(J.x(p,"duracao_segundos"))
if(a5==null)a5=null
if(a5==null)a5=0
J.bc(q,new E.vc(d,a0,a1,a2,a3,a4,a5,J.z(J.x(p,"concluido"),!0)))}o=q
n=A.Oo
t=9
q=x.z
w=12
return D.b(a7.it("lei_seca_audio_em_alta",D.a4(["p_limite",25],x.N,q),q),$async$aWt)
case 12:m=b2
l=D.a([],x.W)
for(q=J.aj(x.j.a(m));q.q();){k=q.gC(q)
f=D.n(J.x(e.a(k),"slug"))
d=D.n(J.x(k,"artigo"))
a0=D.cc(J.x(k,"ouvintes"))
a0=a0==null?null:F.l.a9(a0)
if(a0==null)a0=0
a1=D.cc(J.x(k,"plays"))
a1=a1==null?null:F.l.a9(a1)
if(a1==null)a1=0
J.bc(l,new D.aO7([d,a0,a1,f]))}n=l
t=4
w=11
break
case 9:t=8
a9=s.pop()
j=D.a1(a9)
i=D.an(a9)
w=11
break
case 8:w=4
break
case 11:q=n
u=new E.UK(o,q,!0)
w=1
break
t=2
w=6
break
case 4:t=3
b0=s.pop()
h=D.a1(b0)
g=D.an(b0)
u=A.b4y
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return D.j(u,v)
case 2:return D.i(s.at(-1),v)}})
return D.k($async$aWt,v)},
dtH(d,e,f){return E.ewp(d,e,f)},
ewp(d,e,f){var w=0,v=D.l(x.y),u,t=2,s=[],r,q,p,o,n,m
var $async$dtH=D.h(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:o=E.Sb()
n=E.aod()
if(o==null||n==null){u=!1
w=1
break}t=4
w=7
return D.b(o.a1("lei_seca_audio_progresso").hw(D.a4(["user_id",n,"slug",d,"artigo",e,"favorito",f,"updated_at",new D.aQ(Date.now(),0,!1).dA().cc()],x.N,x.K),"user_id,slug,artigo"),$async$dtH)
case 7:u=!0
w=1
break
t=2
w=6
break
case 4:t=3
m=s.pop()
r=D.a1(m)
q=D.an(m)
u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return D.j(u,v)
case 2:return D.i(s.at(-1),v)}})
return D.k($async$dtH,v)},
aXe(d){return E.eBN(d)},
eBN(d){var w=0,v=D.l(x.H),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$aXe=D.h(function(e,a0){if(e===1){s.push(a0)
w=t}for(;;)switch(w){case 0:h=E.Sb()
g=E.aod()
if(h==null||g==null||d.gae(d)){w=1
break}t=4
r=new D.aQ(Date.now(),0,!1).dA().cc()
q=D.a([],x.t)
for(l=d.gR(d),k=x.N,j=x.z;l.q();){p=l.gC(l)
o=J.dzo(p,"-Art. ")
if(o<=0)continue
J.bc(q,D.a4(["user_id",g,"slug",J.dzs(p,0,o),"artigo",J.dzr(p,o+6),"favorito",!0,"updated_at",r],k,j))}if(J.at(q)===0){w=1
break}w=7
return D.b(h.a1("lei_seca_audio_progresso").hw(q,"user_id,slug,artigo"),$async$aXe)
case 7:t=2
w=6
break
case 4:t=3
f=s.pop()
n=D.a1(f)
m=D.an(f)
w=6
break
case 3:w=2
break
case 6:case 1:return D.j(u,v)
case 2:return D.i(s.at(-1),v)}})
return D.k($async$aXe,v)},
aX6(d,e){return E.ezp(d,e)},
ezp(d,e){var w=0,v=D.l(x.H),u,t=2,s=[],r,q,p,o,n,m
var $async$aX6=D.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:n=E.Sb()
if(n==null||E.aod()==null){w=1
break}t=4
p=x.z
w=7
return D.b(n.it("lei_seca_audio_registrar_play",D.a4(["p_slug",d,"p_artigo",e],x.N,p),p),$async$aX6)
case 7:t=2
w=6
break
case 4:t=3
m=s.pop()
r=D.a1(m)
q=D.an(m)
w=6
break
case 3:w=2
break
case 6:case 1:return D.j(u,v)
case 2:return D.i(s.at(-1),v)}})
return D.k($async$aX6,v)},
dro(d){return E.etG(d)},
etG(a3){var w=0,v=D.l(x.x),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$dro=D.h(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:a0=E.Sb()
a1=E.aod()
if(a0==null||a1==null){u=A.Er
w=1
break}t=4
w=7
return D.b(a0.a1("lei_seca_audio_progresso").aI(0,y.z).ac("user_id",a1).ac("slug",a3).bR(1000),$async$dro)
case 7:r=a5
q=D.a([],x.u)
for(m=J.aj(r),l=x.f;m.q();){p=m.gC(m)
k=D.n(J.x(l.a(p),"slug"))
j=D.n(J.x(p,"artigo"))
i=J.z(J.x(p,"favorito"),!0)
h=D.cc(J.x(p,"plays"))
h=h==null?null:F.l.a9(h)
if(h==null)h=0
g=J.x(p,"ultimo_play_em")
g=D.eX(D.n(g==null?"":g))
f=D.cc(J.x(p,"posicao_segundos"))
if(f==null)f=null
if(f==null)f=0
e=D.cc(J.x(p,"duracao_segundos"))
if(e==null)e=null
if(e==null)e=0
J.bc(q,new E.vc(k,j,i,h,g,f,e,J.z(J.x(p,"concluido"),!0)))}u=q
w=1
break
t=2
w=6
break
case 4:t=3
a2=s.pop()
o=D.a1(a2)
n=D.an(a2)
u=A.Er
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return D.j(u,v)
case 2:return D.i(s.at(-1),v)}})
return D.k($async$dro,v)},
dx1(d,e,f,g){return E.ezr(d,e,f,g)},
ezr(d,e,f,g){var w=0,v=D.l(x.H),u,t=2,s=[],r,q,p,o,n,m
var $async$dx1=D.h(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:n=E.Sb()
if(n==null||E.aod()==null||e<=0){w=1
break}t=4
p=x.z
w=7
return D.b(n.it("lei_seca_audio_registrar_progresso",D.a4(["p_slug",g,"p_artigo",d,"p_posicao_segundos",f,"p_duracao_segundos",e],x.N,p),p),$async$dx1)
case 7:t=2
w=6
break
case 4:t=3
m=s.pop()
r=D.a1(m)
q=D.an(m)
w=6
break
case 3:w=2
break
case 6:case 1:return D.j(u,v)
case 2:return D.i(s.at(-1),v)}})
return D.k($async$dx1,v)},
dqx(a0){var w=0,v=D.l(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$dqx=D.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:h=E.Sb()
g=F.b.u(a0)
f=D.W("[%(),*]",!0,!1,!1,!1)
e=F.b.u(D.aa(g,f," "))
if(h==null||J.at(e)<2){u=M.bx
w=1
break}t=4
r=h.a1("vade_mecum_artigos").aI(0,"numero,epigrafe,texto,audio_url,audio_roteiro,audio_transcricao,audio_ideia_titulo,audio_ideia_central,audio_ideia_complemento,audio_resumo_cornell,audio_formula,audio_termos,audio_exemplo,lei_id,vade_mecum_leis!inner(slug,nome,categoria)").wg("audio_url","is",null).Uc("audio_url","")
q=D.bg(e,null)
r=q!=null?r.ac("numero",D.n(q)):r.jt("epigrafe.ilike.%"+D.n(e)+"%,texto.ilike.%"+D.n(e)+"%")
w=7
return D.b(r.bR(30).aJ(0,F.bk),$async$dqx)
case 7:p=a2
o=D.a([],x.t)
for(g=J.aj(p),f=x.f,k=x.N,j=x.z;g.q();){n=g.gC(g)
J.bc(o,D.c5(f.a(n),k,j))}u=o
w=1
break
t=2
w=6
break
case 4:t=3
d=s.pop()
m=D.a1(d)
l=D.an(d)
u=M.bx
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return D.j(u,v)
case 2:return D.i(s.at(-1),v)}})
return D.k($async$dqx,v)},
vc:function vc(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
UK:function UK(d,e,f){this.a=d
this.b=e
this.c=f},
b9a:function b9a(){},
b99:function b99(){},
G_:function G_(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h}},A,L,A9,R,Aa,N,S,T,Ab,Ac,Ad,Ae,U,Af,Ag,Ah,Ai,O,Aj,Ak,Al,Am,G,I,V,W,M,X,An,Ao,Ap,Aq,Ar,As,Y,K,At,Au,Av,Aw,Ax,Ay,Az,AA,AB,AC,Z
J=c[1]
D=c[0]
F=c[2]
A_=c[757]
A0=c[606]
A1=c[758]
A2=c[765]
P=c[763]
Q=c[762]
A3=c[751]
A4=c[746]
A5=c[755]
A6=c[192]
H=c[99]
A7=c[756]
B=c[126]
C=c[747]
A8=c[749]
E=a.updateHolder(c[14],E)
A=c[745]
L=c[761]
A9=c[272]
R=c[750]
Aa=c[405]
N=c[479]
S=c[718]
T=c[348]
Ab=c[713]
Ac=c[366]
Ad=c[568]
Ae=c[191]
U=c[233]
Af=c[183]
Ag=c[473]
Ah=c[696]
Ai=c[237]
O=c[197]
Aj=c[446]
Ak=c[282]
Al=c[242]
Am=c[754]
G=c[759]
I=c[760]
V=c[208]
W=c[205]
M=c[243]
X=c[393]
An=c[764]
Ao=c[752]
Ap=c[450]
Aq=c[486]
Ar=c[358]
As=c[343]
Y=c[748]
K=c[196]
At=c[365]
Au=c[443]
Av=c[444]
Aw=c[190]
Ax=c[432]
Ay=c[222]
Az=c[378]
AA=c[753]
AB=c[352]
AC=c[180]
Z=c[396]
E.jQ.prototype={}
E.oG.prototype={}
E.J1.prototype={
M(){var w=null,v=$.aF()
return new E.akq(new D.cR(F.bj,v),D.kf(!0,w,!0,!0,w,w,!1),new D.eF(0,!0,w,w,w,D.a([],x.d),v),D.a([],x.m))}}
E.akq.prototype={
gabr(){var w=this.z
return w==null?this.z=M.bx:w},
a0(){this.a6()
this.Yo()},
Yo(){var w=0,v=D.l(x.H),u,t=this,s,r,q,p
var $async$Yo=D.h(function(d,e){if(d===1)return D.i(e,v)
for(;;)switch(w){case 0:w=3
return D.b(E.aok(),$async$Yo)
case 3:p=e
if(t.c==null){w=1
break}s=D.I(x.N,x.k)
for(r=J.aj(p);r.q();){q=E.exe(r.gC(r))
if(q!=null)s.m(0,q.a,q)}t.l(new E.cSJ(t,s))
case 1:return D.j(u,v)}})
return D.k($async$Yo,v)},
p(){var w=this,v=w.y
if(v!=null)v.T(0)
v=w.d
v.a5$=$.aF()
v.a_$=0
w.e.p()
w.f.p()
w.a7()},
gaEQ(){var w,v,u,t=D.a([],x.m)
for(w=0;w<8;++w){v=A.csE[w]
u=this.w
if(u.length===0)u=A.mj
F.c.v(t,new D.Y(u,new E.cSU(v),D.a0(u).i("Y<1>")))}return t},
gaCk(){var w,v,u,t=D.I(x.N,x.S)
for(w=0;w<10;++w){v=A.cFc[w]
u=this.w
if(u.length===0)u=A.mj
t.m(0,v,new D.Y(u,new E.cSK(v),D.a0(u).i("Y<1>")).gD(0))}return t},
bvx(d){var w,v=this
v.l(new E.cSF(v,d))
w=v.y
if(w!=null)w.T(0)
if(F.b.u(d).length<2){v.l(new E.cSG(v))
return}v.l(new E.cSH(v))
v.y=D.cw(F.dS,new E.cSI(v,d))},
a2v(d){return this.bLe(d)},
bLe(d){var w=0,v=D.l(x.H),u,t=this,s,r,q,p,o,n
var $async$a2v=D.h(function(e,f){if(e===1)return D.i(f,v)
for(;;)switch(w){case 0:r=J.x(d,"vade_mecum_leis")
q=x.f.b(r)
p=q?E.jI(J.x(r,"slug")):""
o=q?E.jI(J.x(r,"nome")):""
n=t.ql(p)
if(n==null)n=new E.jQ(p,o,p.toUpperCase(),"",1,F.aE,F.b6,E.dFQ(D.a4(["slug",p,"nome",o,"categoria",q?J.x(r,"categoria"):""],x.N,x.z)),0,0)
s=D.h7(E.dW7(D.a([d],x.t)))
if(s==null||F.b.u(s.d).length===0){w=1
break}q=t.c
q.toString
w=3
return D.b(E.a2b(q,s,null,n),$async$a2v)
case 3:case 1:return D.j(u,v)}})
return D.k($async$a2v,v)},
bvu(d){var w,v,u=this.w
if(u.length===0)u=A.mj
w=D.a0(u).i("Y<1>")
v=D.G(new D.Y(u,new E.cSB(d),w),w.i("M.E"))
F.c.by(v,new E.cSC())
u=this.c
u.toString
D.ai(u,!1).aq(D.bs(new E.cSD(d,v),null,x.z))},
ql(d){var w,v,u,t,s,r=this.w
if(r.length===0)r=A.mj
w=r.length
v=0
for(;v<r.length;r.length===w||(0,D.J)(r),++v){u=r[v]
t=u.a
if(t!==d){s=A.P6.h(0,t)
t=(s==null?t:s)===d}else t=!0
if(t)return u}for(v=0;v<10;++v){u=A.mj[v]
if(u.a===d)return u}return null},
md(d){return this.bmq(d)},
bmq(a0){var w=0,v=D.l(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$md=D.h(function(a1,a2){if(a1===1)return D.i(a2,v)
for(;;)switch(w){case 0:w=3
return D.b(B.UP("lei-seca"),$async$md)
case 3:d=a2
w=4
return D.b(E.aXe(d),$async$md)
case 4:w=5
return D.b(E.aWt(),$async$md)
case 5:s=a2
if(t.c==null){w=1
break}r=D.cz(d,x.N)
r.v(0,s.gbWu())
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
if(q.length===0)q=A.mj
p=F.c.cq(q,0,new E.cSN())
q=t.c
q.toString
o=s.c?"Seu avan\xe7o na Lei Seca em \xe1udio, salvo na sua conta.":"Seu avan\xe7o na Lei Seca em \xe1udio, com n\xfamero real."
n=s.ga8i().length
if(s.ga8i().length===0)m="Ou\xe7a uma audioaula e ela aparece aqui."
else{m=s.gc5Z()
l=s.gaR4()
k=s.gaR4()===1?"lei":"leis"
k=""+m+" plays em "+l+" "+k+", salvo na conta."
m=k}r=r.a
l=r===0?"Toque no marcador de um artigo para favoritar.":"Artigos que voc\xea marcou para voltar depois."
k=t.w
j=k.length===0
k=(j?A.mj:k).length
j=j?"Cat\xe1logo completo ainda carregando, principais na tela.":"Principais primeiro, depois as categorias do Vade Mecum."
w=12
return D.b(K.jL(q,"lei-seca-desempenho",F.aE,o,F.es,D.a([new K.eD(""+n+" artigos ouvidos",m,F.db,null,new E.cSO(t)),new K.eD(""+r+" favoritos",l,F.cy,null,new E.cSP(t)),new K.eD(""+p+" artigos com audioaula pronta","Pilotos dos c\xf3digos, artigos 1 a 3 de cada um e CP 1 a 5.",F.dv,null,new E.cSQ(t)),new K.eD(""+k+" leis no cat\xe1logo",j,F.b6,null,null)],x.Y),"","Desempenho"),$async$md)
case 12:w=7
break
case 9:q=t.c
q.toString
o=D.a([],x.Y)
for(r=D.dc(r,r.r,D.N(r).c),n=r.$ti.c;r.q();){m=r.d
if(m==null)m=n.a(m)
l=D.h9(m,"-Art. "," \xb7 Art. ",0)
k=t.ql(F.c.gP(m.split("-Art. ")))
k=k==null?null:k.f
o.push(new K.eD(l,"Toque para abrir a lei deste artigo.",Aa.hH,k,new E.cSR(t,m)))}w=13
return D.b(K.jL(q,"lei-seca-favoritos",F.aE,"Artigos da Lei Seca que voc\xea marcou, salvos na conta.",F.cy,o,"Nenhum favorito ainda. Abra uma lei e toque no marcador de um artigo.","Favoritos"),$async$md)
case 13:w=7
break
case 10:r=t.c
r.toString
q=D.a([],x.Y)
for(o=s.ga8i(),n=o.length,i=0;i<o.length;o.length===n||(0,D.J)(o),++i){h=o[i]
m=h.a
l=t.ql(m)
l=l==null?null:l.c
if(l==null)l=m
k=t.ql(m)
k=k==null?null:k.b
if(k==null)k=m
j=h.d
g=j===1?"play":"plays"
m=t.ql(m)
m=m==null?null:m.f
q.push(new K.eD(l+" \xb7 Art. "+h.b,k+" \xb7 "+j+" "+g,As.eZ,m,new E.cSS(t,h)))}w=14
return D.b(K.jL(r,"lei-seca-recentes",F.aE,"O que voc\xea ouviu por \xfaltimo na Lei Seca, salvo na conta.",F.d0,q,"Nada ouvido ainda nesta fun\xe7\xe3o. Comece pelos principais c\xf3digos.","Recentes"),$async$md)
case 14:w=7
break
case 11:r=t.c
r.toString
q=D.a([],x.Y)
for(o=s.b,n=o.length,i=0;i<o.length;o.length===n||(0,D.J)(o),++i){h=o[i]
m=h.a
l=t.ql(m[3])
l=l==null?null:l.c
if(l==null)l=m[3]
k=m[0]
j=t.ql(m[3])
j=j==null?null:j.b
if(j==null)j=m[3]
g=m[2]
f=m[1]
e=f===1?"ouvinte":"ouvintes"
m=t.ql(m[3])
m=m==null?null:m.f
q.push(new K.eD(l+" \xb7 Art. "+k,j+" \xb7 "+g+" plays de "+f+" "+e,AB.ni,m,new E.cST(t,h)))}w=15
return D.b(K.jL(r,"lei-seca-em-alta",F.aE,"Artigos mais ouvidos por todos os usu\xe1rios.",F.d1,q,"Nenhum play registrado ainda. O Em Alta nasce dos plays reais de todos os usu\xe1rios.","Em Alta"),$async$md)
case 15:w=7
break
case 7:case 1:return D.j(u,v)}})
return D.k($async$md,v)},
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l="lei-seca-audio",k="Buscar lei, sigla ou artigo com \xe1udio",j=F.b.u(n.r).toLowerCase(),i=j.length===0
if(i)w=A.cqn
else{v=n.w
if(v.length===0)v=A.mj
u=D.a0(v).i("Y<1>")
w=D.G(new D.Y(v,new E.cSY(j),u),u.i("M.E"))}v=n.f
u=Aw.Wg(D.a([new D.d5([F.es,"Desempenho",new E.cSZ(n),!1]),new D.d5([F.cy,"Favoritos",new E.cT_(n),!1]),new D.d5([F.d0,"Recentes",new E.cT0(n),!1]),new D.d5([F.d1,"Em Alta",new E.cT1(n),!1])],x.l),n.d,n.e,k,"Busca s\xf3 da Lei Seca, resultado de artigo toca play",l,F.aE,F.cL,"Ou\xe7a a lei seca artigo por artigo, principais c\xf3digos primeiro.","assets/images/lei-seca-painel.webp",n.gbvw(),m,"Lei Seca","em \xe1udio")
if(!i){i=x.p
t=D.a([],i)
s=n.Q
if(s===!0)t.push(A.db1)
if(J.ct(n.gabr())){s=D.a([A.ayJ,F.Y],i)
for(r=J.aj(n.gabr());r.q();){q=r.gC(r)
F.c.v(s,D.a([new E.aK7(q,new E.cT2(n,q),m),F.Y],i))}s.push(F.ag)
F.c.v(t,s)}if(w.length===0&&J.bD(n.gabr()))t.push(A.dc5)
else for(s=w.length,p=0;p<w.length;w.length===s||(0,D.J)(w),++p)F.c.v(t,D.a([new E.ago(w[p],m),F.Y],i))
i=D.w(t,F.j,m,F.d,F.e,0,F.i)}else{i=D.a([],x.U)
for(p=0;p<10;++p){o=A.c7G[p]
t=n.gaCk().h(0,o.a)
if((t==null?0:t)>0)i.push(o)}i=D.a([new D.V9(new E.cT3(n),m),F.bm,F.C1,F.bm,new D.Gx(new E.cT4(n),new E.cT5(n,d),F.aE,n.gaCk(),i,m)],x.p)
if(n.x)i.push(A.daC)
else if(n.w.length===0)i.push(A.dag)
i=D.w(i,F.n,m,F.d,F.e,0,F.i)}t=x.p
return D.bP(m,F.R,new D.aO(F.U,m,F.a1,F.r,D.a([D.bv(!0,m,D.a([u,new D.B(A4.Cw,i,m)],t),v,m,C.L_,m,m,F.C,!1),Af.FL(l,F.aE,320,new E.cT6(n),m,k,v)],t),m),m,m,m)}}
E.RY.prototype={
A(d){var w,v=null,u=D.af(d,F.bz,x.w).w,t=D.aW(v,F.hx,v,v,Aq.oQ,v,v,new E.cVq(d),v,v,v,"Voltar",v),s=D.Z(D.d(this.c,v,1,F.v,v,v,F.w2,v,v,v),1),r=this.d,q=r.length,p=q===1?"lei":"leis",o=x.p
p=D.a([D.K(D.a([t,s,D.d(""+q+" "+p,v,v,v,v,v,N.f3,v,v,v)],o),F.j,v,F.d,F.e,0,v,v),F.y],o)
t=r.length
if(t===0)p.push(A.daw)
else for(w=0;w<r.length;r.length===t||(0,D.J)(r),++w)F.c.v(p,D.a([new E.ago(r[w],v),F.Y],o))
return D.bP(v,F.R,D.bv(!0,v,p,v,v,new D.O(16,u.r.b+8,16,28),v,v,F.C,!1),v,v,v)}}
E.ago.prototype={
A(d){var w,v=null,u=D.p(16),t=this.c,s=D.p(16),r=t.f,q=D.al(t.r,r,v,v,v,26),p=D.d(t.b,v,v,v,v,v,C.RX,v,v,v),o=D.d(t.d,v,v,v,v,v,A0.we,v,v,v),n=x.p
r=D.a([D.d(t.c,v,v,v,v,v,D.ad(v,v,r,v,v,v,v,v,v,v,v,12,v,v,F.I,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),F.Q,new B.DC(t.e,v)],n)
w=t.x
if(w>0)F.c.v(r,D.a([F.Q,D.d(""+w+" artigos",v,v,v,v,v,S.hZ,v,v,v)],n))
r.push(F.Q)
w=t.y
r.push(D.d(w>0?""+w+" com \xe1udio":"\xe1udio em produ\xe7\xe3o",v,v,v,v,v,S.hZ,v,v,v))
return D.aR(!1,F.D,!0,u,D.au(!1,s,!0,new D.B(F.bc,D.K(D.a([new D.ac(48,48,q,v),F.S,D.Z(D.w(D.a([p,F.aK,o,F.af,D.K(r,F.j,v,F.d,F.e,0,v,v)],n),F.n,v,F.d,F.e,0,F.i),1),Ad.iQ],n),F.j,v,F.d,F.e,0,v,v),v),v,!0,v,v,v,v,new D.F("lei-seca-audio-lei-"+t.a,x.O),v,v,v,v,v,v,new E.cc4(this,d),v,v,v,v,v,v,v),F.h,F.w,0,v,v,v,v,v,F.O)}}
E.aK7.prototype={
A(d){var w=null,v="epigrafe",u=this.c,t=J.R(u),s=t.h(u,"vade_mecum_leis"),r=x.f.b(s)?E.jI(J.x(s,"nome")):"",q=D.p(16),p=D.p(16),o=D.d("Art. "+E.jI(t.h(u,"numero"))+" \xb7 "+r,w,w,w,w,w,Z.rP,w,w,w),n=x.p
return D.aR(!1,F.D,!0,q,D.au(!1,p,!0,new D.B(F.bc,D.K(D.a([A.boi,F.S,D.Z(D.w(D.a([o,F.cd,D.d(E.jI(t.h(u,v)).length!==0?E.jI(t.h(u,v)):E.jI(t.h(u,"texto")),w,2,F.v,w,w,Y.pt,w,w,w)],n),F.n,w,F.d,F.e,0,F.i),1)],n),F.j,w,F.d,F.e,0,w,w),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,this.d,w,w,w,w,w,w,w),F.h,F.w,0,w,w,w,w,w,F.O)}}
E.QZ.prototype={
M(){return new E.afg(new D.cR(F.bj,$.aF()),D.kf(!0,null,!0,!0,null,null,!1),D.a([],x.o),D.ay(x.N))}}
E.afg.prototype={
ga17(){var w=this.as
return w==null?this.as=D.I(x.N,x.F):w},
a0(){var w=this
w.a6()
w.a.d.af(0,w.gaCj())
$.cB().af(0,w.gatN())
w.ay=!0
w.G2()
w.Pw()},
G2(){var w=0,v=D.l(x.H),u,t=this,s,r
var $async$G2=D.h(function(d,e){if(d===1)return D.i(e,v)
for(;;)switch(w){case 0:w=3
return D.b(B.UP("lei-seca"),$async$G2)
case 3:r=e
if(t.c!=null)t.l(new E.c3S(t,r))
w=4
return D.b(E.aXe(r),$async$G2)
case 4:w=5
return D.b(E.dro(t.a.c.a),$async$G2)
case 5:s=e
if(t.c==null){w=1
break}t.l(new E.c3T(t,s))
case 1:return D.j(u,v)}})
return D.k($async$G2,v)},
Pv(d){return this.b8B(d)},
b8B(d){var w=0,v=D.l(x.H),u=this,t,s,r,q
var $async$Pv=D.h(function(e,f){if(e===1)return D.i(f,v)
for(;;)switch(w){case 0:t=d.a
s="Art. "+t
w=2
return D.b(B.MC("lei-seca",u.a.c.a+"-"+s,u.z),$async$Pv)
case 2:r=f
q=u.a.c.a
w=3
return D.b(E.dtH(q,t,r.k(0,q+"-"+s)),$async$Pv)
case 3:if(u.c!=null)u.l(new E.c3P(u,r))
return D.j(null,v)}})
return D.k($async$Pv,v)},
p(){var w,v=this
v.aGz(!0)
w=v.ay
if(w===!0)$.cB().V(0,v.gatN())
v.a.d.V(0,v.gaCj())
w=v.d
w.a5$=$.aF()
w.a_$=0
v.e.p()
v.a7()},
bvy(){var w,v,u=this,t=u.a.d
if(t.f.length===0)return
t=t.gbF(t).at
t.toString
w=u.a.d
w=w.gbF(w).Q
w.toString
if(t>w-600){v=u.gaCl().length
if(u.w<v)u.l(new E.c3R(u,v))}},
Pw(){var w=0,v=D.l(x.H),u,t=this,s,r
var $async$Pw=D.h(function(d,e){if(d===1)return D.i(e,v)
for(;;)switch(w){case 0:t.l(new E.c3U(t))
s=t.a.c
w=3
return D.b(W.a1O(s.b,s.a,""),$async$Pw)
case 3:r=e
if(t.c==null){w=1
break}t.l(new E.c3V(t,r))
case 1:return D.j(u,v)}})
return D.k($async$Pw,v)},
bgp(d){var w=this.ga17().h(0,d.a)
w=w==null?null:w.w
return w===!0},
gaCl(){var w,v,u=this,t=E.aVN(u.r),s=u.f
if(t.length===0){s=D.G(s,x.G)
w=s}else{v=D.a0(s).i("Y<1>")
w=D.G(new D.Y(s,new E.c4_(t),v),v.i("M.E"))}s=u.Q
switch(s==null?"todos":s){case"concluidos":s=D.a0(w).i("Y<1>")
s=D.G(new D.Y(w,u.gax3(),s),s.i("M.E"))
break
case"favoritos":s=D.a0(w).i("Y<1>")
s=D.G(new D.Y(w,new E.c40(u),s),s.i("M.E"))
break
default:s=w
break}return s},
b9d(){var w,v,u,t,s,r,q,p=this,o=$.cB(),n=o.gf_(),m=p.a.c.a,l="lei-seca-"+m+"-artigo-"
if(n==null||!F.b.S(n.a,l))return
w=n.a
v=F.b.aK(w,l.length)
u=p.at
if(u!==w){p.at=w
p.ax=null
if(u!=null)E.aX6(m,v)}t=F.m.ai(o.as.a,1000)/1000
o=o.at
o=o==null?null:F.m.ai(o.a,1000)
s=(o==null?0:o)/1000
if(s<=0)return
r=p.ga17().h(0,v)
o=r==null?null:r.w
q=o===!0||t>=s*0.95||s-t<=5
if(p.c!=null)p.l(new E.c3Q(p,v,r,t,s,q))
p.bH2()},
aGz(d){var w,v,u,t,s,r=$.cB(),q=r.gf_(),p=this.a.c.a,o="lei-seca-"+p+"-artigo-"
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
E.dx1(F.b.aK(q.a,o.length),u,w,p)},
bH2(){return this.aGz(!1)},
Rb(d){return this.bLd(d)},
bLd(d){var w=0,v=D.l(x.H),u=this,t,s
var $async$Rb=D.h(function(e,f){if(e===1)return D.i(f,v)
for(;;)switch(w){case 0:s=u.a.c
u.at="lei-seca-"+s.a+"-artigo-"+d.a
t=u.c
t.toString
w=2
return D.b(E.a2b(t,d,u.f,s),$async$Rb)
case 2:return D.j(null,v)}})
return D.k($async$Rb,v)},
bvv(d){var w=this.c
w.toString
D.d6(A8.or,null,new E.c3O(this,d),null,w,!0,!0,!0,T.dp,null,!1,!1,x.H)},
A(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.a.c,a0=f.f,a1=a0.length,a2=new D.Y(a0,f.gax3(),D.a0(a0).i("Y<1>")).gD(0)
a0=f.f
w=new D.Y(a0,new E.c44(d),D.a0(a0).i("Y<1>")).gD(0)
a0=a1===0
v=a0?0:a2/a1
u=f.a.d
t=D.aZ(D.q(e,e,F.h,e,e,new D.u(R.dP,e,e,D.p(999),e,e,F.k),e,5,e,e,e,e,e,44),e,e,e)
s=""+a1
r=""+a2
q=x.p
p=d.a
o=x.O
n=D.K(D.a([D.Z(D.w(D.a([D.d(d.b,e,e,e,e,e,At.H5,e,e,e),F.cd,D.d(s+" artigos \xb7 "+w+" com \xe1udio \xb7 "+r+" conclu\xeddos",e,e,e,e,e,N.f3,e,e,e)],q),F.n,e,F.d,F.e,0,F.i),1),D.aW(e,F.hx,e,e,Ac.eM,e,new D.F("fechar-folha-artigos-"+p,o),new E.c45(a3),e,e,e,"Fechar",e)],q),F.j,e,F.d,F.e,0,e,e)
m=d.f
l=D.cF(D.p(999),D.eI(F.ci,e,m,new D.F("progresso-folha-lei-seca-"+p,o),9,e,e,v,e),F.V,e)
s=D.d(a0?"Carregando os artigos desta lei":r+" de "+s+" artigos conclu\xeddos, "+F.l.ab(v*100)+" por cento",e,e,e,e,e,F.bt,e,e,e)
a0=f.r.length===0?e:D.aW(e,e,e,e,Ah.Dw,e,e,new E.c46(f),e,e,e,"Limpar busca",e)
a0=D.cU(e,F.u,!1,e,!0,F.r,e,D.cX(),f.d,e,e,e,e,e,2,D.ef(e,new D.cd(4,D.p(14),F.z),e,e,e,e,e,e,!0,e,e,e,e,e,e,F.w,!0,e,e,e,e,e,e,e,e,e,e,e,e,e,F.bK,"Buscar artigo em "+d.c,e,e,e,e,e,e,e,e,e,e,!0,!0,!1,e,Ag.uM,e,e,e,e,e,e,a0,e,e,e,e,e,e),F.E,!0,e,e,!0,e,!1,f.e,F.aL,e,e,e,new D.F("lei-seca-audio-busca-"+p,o),e,e,e,e,e,1,e,e,!1,"\u2022",e,new E.c47(f),e,e,e,!1,e,e,!1,e,!0,e,F.aq,e,e,e,e,e,e,e,e,e,e,e,F.bD,!0,F.ah,e,F.aU,e,e,e,e)
r=D.a([],q)
for(k=0;k<3;++k){j={}
i=A3.abK[k]
j.a=null
h=j.a=i.a
i=D.d(i.b,e,e,e,e,e,e,e,e,e)
g=f.Q
if(g==null)g="todos"
g=D.a([new D.aN(1,F.P,Ai.jw(e,F.w,new D.F("folha-lei-seca-"+h,o),new D.cP(F.x,e,e,i,e),e,Ar.dY,new E.c48(j,f),g===h,m,e,e,Ao.mR),e)],q)
if(j.a!=="favoritos")g.push(F.Q)
F.c.v(r,g)}return D.cj(!0,U.nW(e,F.r,u,F.E,F.bM,e,e,!1,e,e,F.C,D.a([new U.di(new D.B(A.b1z,D.w(D.a([t,F.ag,n,F.y,l,F.al,s,F.ag,a0,F.y,D.K(r,F.j,new D.F("alternancia-folha-lei-seca-"+p,o),F.d,F.e,0,e,e),F.ag],q),F.n,e,F.d,F.e,0,F.i),e),e),f.bvA()],q)),F.W,!1)},
bvA(){var w,v,u,t=this,s=null
if(t.x)return A.dK0
if(t.y)return O.Ij(D.aZ(D.w(D.a([F.Dq,F.y,A.e9i,F.ag,D.cr(F.cV,s,t.gbvz(),s)],x.p),F.j,s,F.d,F.J,0,F.i),s,s,s),!1)
w=t.gaCl()
if(w.length===0){v=t.Q
switch(v==null?"todos":v){case"concluidos":v="Nenhum artigo conclu\xeddo ainda nesta lei. Ou\xe7a at\xe9 o fim e ele aparece aqui."
break
case"favoritos":v="Nenhum favorito ainda. Toque no marcador de um artigo para ele aparecer aqui."
break
default:v="Nenhum artigo encontrado nesta lei."
break}return O.Ij(D.aZ(new D.B(F.cj,D.d(v,s,s,s,s,s,F.bK,F.K,s,s),s),s,s,s),!1)}u=D.ce(w,0,D.cS(t.w,"count",x.S),D.a0(w).c).bu(0)
return new D.iT(C.Le,AC.Ik(new E.c3Y(t,u),u.length,s,new E.c3Z()),s)}}
E.vc.prototype={
galM(){var w=this.r
if(w<=0)w=this.w?1:0
else w=F.l.Z(this.f/w,0,1)
return w}}
E.UK.prototype={
gbWu(){var w,v,u,t,s=D.ay(x.N)
for(w=this.a,v=w.length,u=0;u<w.length;w.length===v||(0,D.J)(w),++u){t=w[u]
if(t.c)s.E(0,t.a+"-Art. "+t.b)}return s},
ga8i(){var w,v,u,t,s=D.a([],x.u)
for(w=this.a,v=w.length,u=0;u<w.length;w.length===v||(0,D.J)(w),++u){t=w[u]
if(t.e!=null&&t.d>0)s.push(t)}return s},
gc5Z(){return F.c.cq(this.a,0,new E.b9a())},
gaR4(){var w=this.ga8i()
return new D.a8(w,new E.b99(),D.a0(w).i("a8<1,c>")).dc(0).a}}
E.G_.prototype={}
var z=a.updateTypes(["A(jQ)","A(oG)","t(jQ,jQ)","RY(E)","~()","oG(+(oG,A))","t(oG,oG)","~(c)","t(t,jQ)","jQ()","QZ(E,eF)","a9<~>()","t(t,vc)","c(vc)"])
E.dqz.prototype={
$1(d){return D.c5(d,x.N,x.z)},
$S:49}
E.dpP.prototype={
$1(d){var w=D.W("^\\d+",!0,!1,!1,!1).bD(d)
w=w==null?null:w.b[0]
w=D.bg(w==null?"":w,null)
return w==null?0:w},
$S:110}
E.dpQ.prototype={
$1(d){return F.b.cE(d,D.W("^\\d+",!0,!1,!1,!1),"")},
$S:7}
E.dpN.prototype={
$1(d){return d.a},
$S:z+5}
E.dpO.prototype={
$2(d,e){var w=this.a,v=d.a,u=e.a,t=J.wt(w.$1(v),w.$1(u))
if(t!==0)w=t
else{w=this.b
u=J.wt(w.$1(v),w.$1(u))
w=u}return w},
$S:z+6}
E.cSJ.prototype={
$0(){var w=this.a,v=this.b,u=D.N(v).i("bo<2>")
v=D.G(new D.bo(v,u),u.i("M.E"))
w.w=v
w.x=!1},
$S:0}
E.cSU.prototype={
$1(d){var w=d.a,v=A.P6.h(0,w)
w=v==null?w:v
return w===this.a},
$S:z+0}
E.cSK.prototype={
$1(d){return d.w===this.a},
$S:z+0}
E.cSF.prototype={
$0(){return this.a.r=this.b},
$S:0}
E.cSG.prototype={
$0(){var w=this.a
w.z=M.bx
w.Q=!1},
$S:0}
E.cSH.prototype={
$0(){return this.a.Q=!0},
$S:0}
E.cSI.prototype={
$0(){var w=0,v=D.l(x.H),u,t=this,s,r,q
var $async$$0=D.h(function(d,e){if(d===1)return D.i(e,v)
for(;;)switch(w){case 0:s=t.b
w=3
return D.b(E.dqx(s),$async$$0)
case 3:r=e
q=t.a
if(q.c==null||q.r!==s){w=1
break}q.l(new E.cSE(q,r))
case 1:return D.j(u,v)}})
return D.k($async$$0,v)},
$S:4}
E.cSE.prototype={
$0(){var w=this.a
w.z=this.b
w.Q=!1},
$S:0}
E.cSB.prototype={
$1(d){return d.w===this.a},
$S:z+0}
E.cSC.prototype={
$2(d,e){var w=F.m.ag(e.e,d.e)
return w!==0?w:F.b.ag(d.b,e.b)},
$S:z+2}
E.cSD.prototype={
$1(d){return new E.RY(this.a,this.b,null)},
$S:z+3}
E.cSN.prototype={
$2(d,e){return d+e.y},
$S:z+8}
E.cSO.prototype={
$0(){return this.a.md("recentes")},
$S:0}
E.cSP.prototype={
$0(){return this.a.md("favoritos")},
$S:0}
E.cSQ.prototype={
$0(){var w=this.a,v=F.c.f1(w.gaEQ(),new E.cSL(),new E.cSM())
w=w.c
w.toString
return E.aoh(w,v)},
$S:0}
E.cSL.prototype={
$1(d){return d.a==="cp"},
$S:z+0}
E.cSM.prototype={
$0(){return A.a35},
$S:z+9}
E.cSR.prototype={
$0(){var w=this.a,v=w.ql(F.c.gP(this.b.split("-Art. ")))
if(v!=null){w=w.c
w.toString
E.aoh(w,v)}},
$S:0}
E.cSS.prototype={
$0(){var w=this.a,v=w.ql(this.b.a)
if(v!=null){w=w.c
w.toString
E.aoh(w,v)}},
$S:0}
E.cST.prototype={
$0(){var w=this.a,v=w.ql(this.b.a[3])
if(v!=null){w=w.c
w.toString
E.aoh(w,v)}},
$S:0}
E.cSY.prototype={
$1(d){var w=this.a
return F.b.k(d.b.toLowerCase(),w)||F.b.k(d.c.toLowerCase(),w)||F.b.k(d.d.toLowerCase(),w)||F.b.k(d.w.toLowerCase(),w)},
$S:z+0}
E.cSZ.prototype={
$0(){return this.a.md("desempenho")},
$S:0}
E.cT_.prototype={
$0(){return this.a.md("favoritos")},
$S:0}
E.cT0.prototype={
$0(){return this.a.md("recentes")},
$S:0}
E.cT1.prototype={
$0(){return this.a.md("alta")},
$S:0}
E.cT2.prototype={
$0(){return this.a.a2v(this.b)},
$S:0}
E.cT3.prototype={
$1(d){var w=this.a,v=w.gaEQ(),u=new D.Y(v,new E.cSX(d),D.a0(v).i("Y<1>"))
if(!u.gae(0)){v=u.gP(0)
w=w.c
w.toString
E.aoh(w,v)}},
$S:354}
E.cSX.prototype={
$1(d){return d.c===this.a.a},
$S:z+0}
E.cT5.prototype={
$0(){return D.ai(this.b,!1).aq(D.bs(new E.cSW(this.a),null,x.z))},
$S:0}
E.cSW.prototype={
$1(d){var w=this.a.w
if(w.length===0)w=A.mj
w=D.G(w,x.k)
F.c.by(w,new E.cSV())
return new E.RY("Todas as leis",w,null)},
$S:z+3}
E.cSV.prototype={
$2(d,e){var w=F.m.ag(e.e,d.e)
return w!==0?w:F.b.ag(d.b,e.b)},
$S:z+2}
E.cT4.prototype={
$1(d){return this.a.bvu(d.a)},
$S:204}
E.cT6.prototype={
$0(){var w=this.a
return Ae.yH(w.f,w.e)},
$S:0}
E.cVq.prototype={
$0(){return D.ai(this.a,!1).e1()},
$S:0}
E.cc4.prototype={
$0(){return E.aoh(this.b,this.a.c)},
$S:0}
E.dna.prototype={
$2(d,e){var w=this.a,v=w.a
return w.a=D.aa(v,d,e)},
$S:36}
E.dyx.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
E.doO.prototype={
$1(d){var w=this.a
return D.Ce(new E.doN(w),!1,0.92,new D.F("folha-artigos-lei-seca-"+w.a,x.O),0.96,0.55)},
$S:101}
E.doN.prototype={
$2(d,e){return new E.QZ(this.a,e,null)},
$S:z+10}
E.c3S.prototype={
$0(){return this.a.z=this.b},
$S:0}
E.c3T.prototype={
$0(){var w,v,u,t,s,r,q
for(w=J.aj(this.b),v=this.a,u=x.N,t=x.F;w.q();){s=w.gC(w)
r=v.as
if(r==null)r=v.as=D.I(u,t)
q=s.b
r.m(0,q,s)
if(s.c)v.z.E(0,s.a+"-Art. "+q)}},
$S:0}
E.c3P.prototype={
$0(){return this.a.z=this.b},
$S:0}
E.c3R.prototype={
$0(){var w=this.a
return w.w=F.m.Z(w.w+50,0,this.b)},
$S:0}
E.c3U.prototype={
$0(){var w=this.a
w.x=!0
w.y=!1},
$S:0}
E.c3V.prototype={
$0(){var w=this.a,v=E.dW7(this.b)
w.f=v
w.x=!1
w.y=v.length===0
w.w=50},
$S:0}
E.c4_.prototype={
$1(d){var w=d.a,v=this.a
return F.b.k(E.aVN("Art. "+w),v)||F.b.k(E.aVN(w),v)||F.b.k(E.aVN(d.b),v)||F.b.k(E.aVN(d.c),v)},
$S:z+1}
E.c40.prototype={
$1(d){var w=this.a
return w.z.k(0,w.a.c.a+"-"+("Art. "+d.a))},
$S:z+1}
E.c3Q.prototype={
$0(){var w,v,u,t=this,s=t.a,r=s.ga17(),q=t.b
s=s.a.c
w=t.c
v=w==null
u=v?null:w.c
w=v?null:w.d
if(w==null)w=1
r.m(0,q,new E.vc(s.a,q,u===!0,w,new D.aQ(Date.now(),0,!1),t.d,t.e,t.f))},
$S:0}
E.c3O.prototype={
$1(d){var w=null,v=this.b,u="Art. "+v.a,t=this.a,s=x.p,r=D.a([D.aZ(D.q(w,w,F.h,w,w,new D.u(R.dP,w,w,D.p(999),w,w,F.k),w,5,w,w,w,w,w,44),w,w,w),F.L,D.d(u+" \xb7 "+t.a.c.c,w,w,w,w,w,Ax.nH,w,w,w)],s),q=v.b
if(q.length!==0)F.c.v(r,D.a([F.af,D.d(q,w,w,w,w,w,D.ad(w,w,t.a.c.f,w,w,w,w,w,w,w,w,12.5,w,w,F.I,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],s))
r.push(F.y)
r.push(new D.bQ(1,F.am,D.dE(D.d(v.c,w,w,w,w,w,C.SA,w,w,w),w,F.E,w,w,w,w,!1,F.C),w))
r.push(A9.bH)
if(E.aW8(t.a.c,v)){q=t.a.c
F.c.v(r,D.a([Al.d3(A.bnr,new D.F("lei-seca-audio-ouvir-"+q.a+"-"+u,x.O),A.eeY,new E.c3N(t,d,v),D.bW(q.f,w,w,w,w,F.f,w,AA.vT,w,w,new D.bh(D.p(14),F.z),w,w,w)),F.y],s))}if(!E.aW8(t.a.c,v)){v=t.a.c.f.j(0.14)
u=D.p(14)
r.push(D.q(w,D.K(D.a([D.al(F.db,t.a.c.f,w,w,w,20),F.ai,A.b5l],s),F.j,w,F.d,F.e,0,w,w),F.h,w,w,new D.u(v,w,w,u,w,w,F.k),w,w,w,w,F.ig,w,w,w))}return D.cj(!0,new D.B(C.Lu,D.w(r,F.n,w,F.d,F.J,0,F.i),w),F.W,!0)},
$S:39}
E.c3N.prototype={
$0(){var w=0,v=D.l(x.H),u=this
var $async$$0=D.h(function(d,e){if(d===1)return D.i(e,v)
for(;;)switch(w){case 0:D.ai(u.b,!1).c5()
w=2
return D.b(u.a.Rb(u.c),$async$$0)
case 2:return D.j(null,v)}})
return D.k($async$$0,v)},
$S:4}
E.c44.prototype={
$1(d){return E.aW8(this.a,d)},
$S:z+1}
E.c45.prototype={
$0(){return D.ai(this.a,!1).e1()},
$S:0}
E.c47.prototype={
$1(d){var w=this.a
return w.l(new E.c42(w,d))},
$S:2}
E.c42.prototype={
$0(){var w=this.a
w.r=this.b
w.w=50},
$S:0}
E.c46.prototype={
$0(){var w=this.a
w.d.cA(0,F.ch)
w.l(new E.c43(w))},
$S:0}
E.c43.prototype={
$0(){var w=this.a
w.r=""
w.w=50},
$S:0}
E.c48.prototype={
$1(d){var w=this.b
return w.l(new E.c41(this.a,w))},
$S:6}
E.c41.prototype={
$0(){var w=this.b
w.Q=this.a.a
w.w=50},
$S:0}
E.c3Z.prototype={
$2(d,e){return F.Y},
$S:12}
E.c3Y.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=this.b[e],l=this.a,k=m.a,j=l.ga17().h(0,k),i=j==null,h=i?n:j.w,g=h===!0
if(!g){h=i?n:j.d
if((h==null?0:h)<=0){i=i?n:j.f
i=(i==null?0:i)>0
w=i}else w=!0}else w=!1
v=E.aW8(l.a.c,m)
i=D.p(16)
h=l.a.c
u=D.p(16)
t=(g?F.bA:h.f).j(0.16)
if(g)s=Am.a1n
else s=v?X.jx:F.ii
t=D.q(n,D.al(s,g?F.bA:l.a.c.f,n,n,n,24),F.h,n,n,new D.u(t,n,n,n,n,n,F.ad),n,44,n,n,n,n,n,44)
s="Art. "+k
r=x.p
q=D.a([D.d(s,n,1,F.v,n,n,Z.rP,n,n,n)],r)
p=m.b
if(p.length!==0)F.c.v(q,D.a([F.aK,D.d(p,n,1,F.v,n,n,D.ad(n,n,l.a.c.f,n,n,n,n,n,n,n,n,11.5,n,n,F.I,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)],r))
q.push(F.cd)
q.push(D.d(m.c,n,2,F.v,n,n,Y.pt,n,n,n))
q.push(F.dW)
p=l.a.c
if(g)o="Conclu\xeddo"
else if(w)o="Escutando, "+F.l.ab(j.galM()*100)+" por cento"
else o=v?"N\xe3o escutado, toque para ouvir":"\xc1udio em produ\xe7\xe3o"
q.push(D.cs(F.aA,D.a([new B.DC(p.e,n),D.d(o,n,n,n,n,n,D.ad(n,n,g?F.bA:F.a0,n,n,n,n,n,n,n,n,11.5,n,n,F.I,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)],r),F.ht,n,5,8))
if(w&&j.galM()>0){p=D.p(999)
o=j.galM()
F.c.v(q,D.a([F.dW,D.cF(p,D.eI(F.ci,n,l.a.c.f,n,5,n,n,o,n),F.V,n)],r))}return D.aR(!1,F.D,!0,i,D.au(!1,u,!0,new D.B(F.bc,D.K(D.a([t,F.S,D.Z(D.w(q,F.n,n,F.d,F.e,0,F.i),1),new B.To(l.z.k(0,l.a.c.a+"-"+s),new E.c3W(l,m),l.a.c.f,n)],r),F.n,n,F.d,F.e,0,n,n),n),n,!0,n,n,n,n,new D.F("lei-seca-audio-artigo-"+h.a+"-"+k,x.O),n,n,n,n,n,n,new E.c3X(l,v,m),n,n,n,n,n,n,n),F.h,F.w,0,n,n,n,n,n,F.O)},
$S:63}
E.c3X.prototype={
$0(){var w=this.a,v=this.c
return this.b?w.Rb(v):w.bvv(v)},
$S:0}
E.c3W.prototype={
$0(){return this.a.Pv(this.b)},
$S:0}
E.b9a.prototype={
$2(d,e){return d+e.d},
$S:z+12}
E.b99.prototype={
$1(d){return d.a},
$S:z+13};(function installTearOffs(){var w=a._instance_1u,v=a._instance_0u
w(E.akq.prototype,"gbvw","bvx",7)
var u
v(u=E.afg.prototype,"gaCj","bvy",4)
v(u,"gbvz","Pw",11)
w(u,"gax3","bgp",1)
v(u,"gatN","b9d",4)})();(function inheritance(){var w=a.inheritMany
w(D.bV,[E.dqz,E.dpP,E.dpQ,E.dpN,E.cSU,E.cSK,E.cSB,E.cSD,E.cSL,E.cSY,E.cT3,E.cSX,E.cSW,E.cT4,E.dyx,E.doO,E.c4_,E.c40,E.c3O,E.c44,E.c47,E.c48,E.b99])
w(D.P,[E.jQ,E.oG,E.vc,E.UK,E.G_])
w(D.cG,[E.dpO,E.cSC,E.cSN,E.cSV,E.dna,E.doN,E.c3Z,E.c3Y,E.b9a])
w(D.X,[E.J1,E.QZ])
w(D.a6,[E.akq,E.afg])
w(D.cg,[E.cSJ,E.cSF,E.cSG,E.cSH,E.cSI,E.cSE,E.cSO,E.cSP,E.cSQ,E.cSM,E.cSR,E.cSS,E.cST,E.cSZ,E.cT_,E.cT0,E.cT1,E.cT2,E.cT5,E.cT6,E.cVq,E.cc4,E.c3S,E.c3T,E.c3P,E.c3R,E.c3U,E.c3V,E.c3Q,E.c3N,E.c45,E.c42,E.c46,E.c43,E.c41,E.c3X,E.c3W])
w(D.a2,[E.RY,E.ago,E.aK7])})()
D.bH(b.typeUniverse,JSON.parse('{"RY":{"a2":[],"m":[]},"QZ":{"X":[],"m":[]},"J1":{"X":[],"m":[]},"akq":{"a6":["J1"]},"ago":{"a2":[],"m":[]},"aK7":{"a2":[],"m":[]},"afg":{"a6":["QZ"]}}'))
var y={r:"Agora ensine de volta, como se explicasse para um amigo.",g:"Agora pause na sua cabe\xe7a e responda sem olhar.",O:"Compare os dois lados para nunca confundir.",N:"Cuidado com as trocas que a prova adora fazer.",n:"Duas perguntas, nessa ordem, resolvem o artigo inteiro.",W:"Leia comigo o texto da lei, palavra por palavra.",i:"Na pr\xf3xima, a gente continua a partir daqui.",L:"N\xe3o h\xe1 crime sem lei anterior que o defina.",p:"Quando cair um caso, percorra este caminho comigo.",e:"Se a resposta for sim, fa\xe7a a segunda pergunta.",q:"Se voc\xea acertou as tr\xeas, o artigo j\xe1 \xe9 seu.",k:"Se voc\xea consegue explicar assim, sem ler, voc\xea aprendeu de verdade.",I:"Vamos resolver um exemplo, passo a passo.",z:"slug,artigo,favorito,plays,ultimo_play_em,posicao_segundos,duracao_segundos,concluido"}
var x=(function rtii(){var w=D.H
return{G:w("oG"),M:w("c9<c>"),b:w("UK"),V:w("dv<t,oo>"),F:w("vc"),o:w("r<oG>"),v:w("r<iM>"),I:w("r<Q>"),U:w("r<ji>"),Y:w("r<eD>"),u:w("r<vc>"),m:w("r<jQ>"),E:w("r<L<c>>"),t:w("r<U<c,@>>"),l:w("r<+(ag,c,~()?,A)>"),W:w("r<+artigo,ouvintes,plays,slug(c,t,t,c)>"),d:w("r<fY>"),s:w("r<c>"),R:w("r<hL>"),p:w("r<m>"),k:w("jQ"),x:w("L<vc>"),D:w("L<U<c,@>>"),j:w("L<@>"),P:w("U<c,@>"),f:w("U<@,@>"),w:w("d7"),K:w("P"),q:w("+(oG,A)"),N:w("c"),X:w("oo"),O:w("F<c>"),y:w("A"),z:w("@"),S:w("t"),g:w("L<@>?"),H:w("~")}})();(function constants(){var w=a.makeConstList
A.e6V=new D.D("Artigos com \xe1udio, toque para ouvir",null,A5.wb,null,null,null,null,null,null,null,null)
A.ayJ=new D.c_(F.ac,null,null,A.e6V,null)
A.b1z=new D.O(16,10,16,0)
A.Er=w([],x.u)
A.Oo=w([],x.W)
A.b4y=new E.UK(A.Er,A.Oo,!0)
A.b4z=new E.UK(A.Er,A.Oo,!1)
A.e6D=new D.D("Audioaula deste artigo em produ\xe7\xe3o. Ela aparece aqui assim que o \xe1udio ficar pronto.",null,A7.avl,null,null,null,null,null,null,null,null)
A.b5l=new D.aN(1,F.P,A.e6D,null)
A.bnr=new D.a3(X.jx,null,null,null,null,null)
A.boi=new D.a3(F.kW,34,F.aE,null,null,null)
A.a35=new E.jQ("cp","C\xf3digo Penal","CP","Crimes e penas, Decreto-Lei n\xba 2.848/1940",3,F.cx,F.ct,"C\xf3digos",0,5)
A.c7G=w([F.a2U,F.a2R,F.a2V,F.a2P,F.a2T,F.a2W,F.a2X,F.a2S,F.a2Q,A_.a2Y],x.U)
A.bOa=new E.jQ("cf88","Constitui\xe7\xe3o Federal","CF/88","A lei maior, direitos e garantias fundamentais",3,F.br,F.er,"C\xf3digos",0,3)
A.bO8=new E.jQ("cpc","C\xf3digo de Processo Civil","CPC","O processo civil do come\xe7o ao fim",3,Ak.ds,F.bX,"C\xf3digos",0,3)
A.bOd=new E.jQ("cpp","C\xf3digo de Processo Penal","CPP","Inqu\xe9rito, a\xe7\xe3o penal e julgamento",3,F.eQ,F.c7,"C\xf3digos",0,3)
A.bOe=new E.jQ("cc","C\xf3digo Civil","CC","Contratos, fam\xedlia, bens e obriga\xe7\xf5es",2,F.an,Au.qS,"C\xf3digos",0,3)
A.bOc=new E.jQ("clt","CLT","CLT","Consolida\xe7\xe3o das Leis do Trabalho",2,Aj.bE,F.ij,"C\xf3digos",0,3)
A.bOg=new E.jQ("cdc","C\xf3digo de Defesa do Consumidor","CDC","Direitos de quem compra e deveres de quem vende",2,F.lK,A1.N1,"C\xf3digos",0,3)
A.bO9=new E.jQ("ctn","C\xf3digo Tribut\xe1rio Nacional","CTN","Impostos, taxas e contribui\xe7\xf5es",2,Ap.i7,Av.oL,"C\xf3digos",0,3)
A.bOf=new E.jQ("eoab","Estatuto da OAB","EOAB","A lei da advocacia, Lei n\xba 8.906/1994",2,F.o,F.cK,"OAB",0,0)
A.bOb=new E.jQ("eca","Estatuto da Crian\xe7a e do Adolescente","ECA","Prote\xe7\xe3o integral de crian\xe7as e adolescentes",1,F.q3,F.D6,"Estatutos",0,0)
A.mj=w([A.bOa,A.a35,A.bO8,A.bOd,A.bOe,A.bOc,A.bOg,A.bO9,A.bOf,A.bOb],x.m)
A.cqn=w([],x.m)
A.csE=w(["cf88","cpc","cc","clt","cp","cpp","ctn","cdc"],x.s)
A.cFc=w(["C\xf3digos","Estatutos","Leis Penais","OAB","Ordin\xe1rias","Complementares","Decretos","Decretos-Leis","Leis Especiais","Medidas Provis\xf3rias"],x.s)
A.d2d={cf:0,cf88:1,cc:2,cp:3,cpc:4,cpp:5,clt:6,cdc:7,ctn:8,ctb:9,ce:10,ca:11,cba:12,cbt:13,ccom:14,cdm:15,cpm:16,cppm:17,cflorestal:18,ccaca:19,cpesca:20,cpi:21,cdus:22}
A.aj5=new D.a_(A.d2d,[3,3,3,5,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],D.H("a_<c,t>"))
A.d4Q={cf:0,"estatuto-oab":1,"estatuto-eca":2}
A.P6=new D.a_(A.d4Q,["cf88","eoab","eca"],D.H("a_<c,c>"))
A.d5v={"Art. 1":0,"Art. 2":1,"Art. 3":2,"Art. 4":3,"Art. 5":4}
A.a0d=new B.Q(0,0,0.64,"Abertura.",G.bZ,null)
A.b8h=new B.Q(0,0.64,5.09,"Pode algu\xe9m ser punido por algo que, quando fez, n\xe3o era crime?",G.aY,null)
A.bfn=new B.Q(0,5.09,7.99,"Hoje \xe9 o artigo primeiro do C\xf3digo Penal.",G.bZ,null)
A.bgt=new B.Q(0,7.99,11.46,"Ele \xe9 a porta de entrada de todo o Direito Penal.",C.t,null)
A.baJ=new B.Q(0,11.46,15.56,"E a resposta dele protege qualquer pessoa, inclusive voc\xea.",C.t,null)
A.bgO=new B.Q(1,15.56,17.2,"Uma cena da vida real.",G.aY,null)
A.b9h=new B.Q(1,17.2,21.08,"Imagine que hoje voc\xea faz algo totalmente permitido.",C.t,null)
A.bgv=new B.Q(1,21.08,25.34,"Ningu\xe9m reclama, nenhuma lei pro\xedbe, a vida segue normal.",C.t,null)
A.bcA=new B.Q(1,25.34,29.14,"Um ano depois, surge uma lei nova proibindo aquilo.",C.t,null)
A.bhV=new B.Q(1,29.14,31.38,"A\xed vem a pergunta que assusta.",C.t,null)
A.b8N=new B.Q(1,31.38,35.49,"Voc\xea pode ser punido pelo que fez antes da lei existir?",C.t,null)
A.bjb=new B.Q(1,35.49,40.56,"Guarde essa cena, porque o artigo primeiro responde exatamente isso.",C.t,null)
A.bbq=new B.Q(2,40.56,41.75,"Texto oficial.",G.aY,null)
A.b8c=new B.Q(2,41.75,45.83,y.W,I.iN,null)
A.bhy=new B.Q(2,45.83,49.48,y.L,I.iN,null)
A.bd1=new B.Q(2,49.48,52.79,"N\xe3o h\xe1 pena sem pr\xe9via comina\xe7\xe3o legal.",C.t,null)
A.bgR=new B.Q(2,52.79,55,"S\xe3o s\xf3 duas frases curtas.",C.t,null)
A.baT=new B.Q(2,55,59.17,"Mas dentro delas moram duas prote\xe7\xf5es diferentes.",C.t,null)
A.b81=new B.Q(2,59.17,60.95,"Guarde tr\xeas palavras.",C.t,null)
A.bhT=new B.Q(2,60.95,62.06,"Lei anterior.",G.ep,null)
A.bap=new B.Q(2,62.06,63.33,"Crime definido.",G.ep,null)
A.bcy=new B.Q(2,63.33,64.52,"Pena prevista.",G.ep,null)
A.bjl=new B.Q(3,64.52,67.29,"A ideia central, em linguagem simples.",G.aY,null)
A.b9d=new B.Q(3,67.29,70.21,"Em palavras bem simples, funciona assim.",C.t,null)
A.bjj=new B.Q(3,70.21,73.42,"Primeiro a lei avisa, depois ela pode punir.",C.t,null)
A.b82=new B.Q(3,73.42,78.39,"Ningu\xe9m pode ser surpreendido com um crime inventado depois do fato.",C.t,null)
A.bas=new B.Q(3,78.39,82.84,"E ningu\xe9m pode receber uma pena que n\xe3o estava escrita antes.",C.t,null)
A.biZ=new B.Q(3,82.84,88.6,"\xc9 o Estado dizendo, com anteced\xeancia, o que \xe9 proibido e qual \xe9 a consequ\xeancia.",C.t,null)
A.bfJ=new B.Q(3,88.6,92.4,"Sem esse aviso anterior, n\xe3o h\xe1 crime e n\xe3o h\xe1 pena.",C.t,null)
A.bfr=new B.Q(4,92.4,94.4,"Uma analogia do dia a dia.",G.aY,null)
A.bit=new B.Q(4,94.4,96.93,"Pense num jogo de futebol de rua.",C.t,null)
A.bjd=new B.Q(4,96.93,100.93,"Antes da partida, combinam as regras com todo mundo.",C.t,null)
A.beg=new B.Q(4,100.93,105.77,"Vale gol de m\xe3o? Pode empurrar? Todo mundo sabe antes de jogar.",C.t,null)
A.bf3=new B.Q(4,105.77,109.53,"Seria injusto inventar uma regra no meio do jogo.",C.t,null)
A.bfX=new B.Q(4,109.53,113.37,"E punir quem fez algo que, at\xe9 ali, era permitido.",C.t,null)
A.ba3=new B.Q(4,113.37,115.6,"Com a lei penal \xe9 igualzinho.",C.t,null)
A.bcc=new B.Q(4,115.6,119.9,"A regra precisa existir e ser conhecida antes da jogada.",C.t,null)
A.biq=new B.Q(4,119.9,124.28,"Quem joga sem saber a regra n\xe3o pode ser expulso por ela.",C.t,null)
A.bi6=new B.Q(5,124.28,126.45,"Desmontando as duas metades.",G.aY,null)
A.bbF=new B.Q(5,126.45,129.93,"Agora vamos separar as duas frases do artigo.",C.t,null)
A.b8C=new B.Q(5,129.93,132.41,"A primeira metade fala do crime.",C.t,null)
A.bfV=new B.Q(5,132.41,135.74,y.L,C.t,null)
A.biP=new B.Q(5,135.74,140.39,"Definir \xe9 descrever a conduta proibida, com todas as letras.",C.t,null)
A.biW=new B.Q(5,140.39,144.8,"Se a lei n\xe3o descreveu antes, aquela conduta n\xe3o \xe9 crime.",C.t,null)
A.bip=new B.Q(5,144.8,147.12,"A segunda metade fala da pena.",C.t,null)
A.bhd=new B.Q(5,147.12,150.14,"N\xe3o h\xe1 pena sem pr\xe9via comina\xe7\xe3o legal.",C.t,null)
A.biE=new B.Q(5,150.14,153.94,"Comina\xe7\xe3o \xe9 a pena escrita na lei, antes do fato.",C.t,null)
A.baM=new B.Q(5,153.94,158.5,"N\xe3o basta proibir, a lei tamb\xe9m precisa anunciar a puni\xe7\xe3o.",C.t,null)
A.b8l=new B.Q(5,158.5,161.14,"Crime sem lei anterior n\xe3o existe.",C.t,null)
A.bes=new B.Q(5,161.14,164.08,"Pena sem previs\xe3o anterior tamb\xe9m n\xe3o.",C.t,null)
A.bb1=new B.Q(6,164.08,165.82,"Os termos, um por um.",G.aY,null)
A.bh_=new B.Q(6,165.82,168.81,"Vamos traduzir as palavras dif\xedceis.",C.t,null)
A.bec=new B.Q(6,168.81,173.37,"Anterior quer dizer que a lei j\xe1 existia antes do fato.",C.t,null)
A.bh7=new B.Q(6,173.37,177.6,"Definir \xe9 dizer exatamente qual conduta \xe9 proibida.",C.t,null)
A.bem=new B.Q(6,177.6,181.67,"Comina\xe7\xe3o legal \xe9 a pena prevista na pr\xf3pria lei.",C.t,null)
A.bgd=new B.Q(6,181.67,185.57,"Pr\xe9via \xe9 antes, com anteced\xeancia, sem surpresa.",C.t,null)
A.bgG=new B.Q(6,185.57,189.46,"E fato \xe9 aquilo que a pessoa fez no mundo real.",C.t,null)
A.bhG=new B.Q(6,189.46,195.52,"Juntando tudo, a lei avisa a conduta e a pena, antes de qualquer puni\xe7\xe3o.",C.t,null)
A.bex=new B.Q(7,195.52,197.97,"O caminho de decis\xe3o, sim ou n\xe3o.",G.aY,null)
A.b9r=new B.Q(7,197.97,201.68,y.p,C.t,null)
A.b8f=new B.Q(7,201.68,206.13,"Primeira pergunta, existia lei proibindo isso antes do fato?",C.t,null)
A.bcW=new B.Q(7,206.13,209.61,"Se a resposta for n\xe3o, pare aqui, n\xe3o h\xe1 crime.",C.t,null)
A.b8n=new B.Q(7,209.61,213.1,y.e,C.t,null)
A.bc8=new B.Q(7,213.1,216.37,"A pena j\xe1 estava escrita nessa lei anterior?",C.t,null)
A.beJ=new B.Q(7,216.37,219.93,"Se a resposta for n\xe3o, n\xe3o h\xe1 pena para aplicar.",C.t,null)
A.b8X=new B.Q(7,219.93,224.6,"Se as duas respostas forem sim, a\xed sim pode haver crime e pena.",C.t,null)
A.b9D=new B.Q(7,224.6,228.68,y.n,C.t,null)
A.bdd=new B.Q(8,228.68,230.45,"Comparando lado a lado.",G.aY,null)
A.b9w=new B.Q(8,230.45,233.77,y.O,C.t,null)
A.bbP=new B.Q(8,233.77,239.1,"De um lado, o crime, que precisa de lei anterior definindo a conduta.",C.t,null)
A.b8j=new B.Q(8,239.1,243.88,"Do outro lado, a pena, que precisa de previs\xe3o legal anterior.",C.t,null)
A.bht=new B.Q(8,243.88,246.58,"Crime olha para o que a pessoa fez.",C.t,null)
A.bik=new B.Q(8,246.58,250.44,"Pena olha para a consequ\xeancia que ela pode sofrer.",C.t,null)
A.b8w=new B.Q(8,250.44,253.45,"Um protege contra a proibi\xe7\xe3o surpresa.",C.t,null)
A.b9q=new B.Q(8,253.45,256.69,"O outro protege contra a puni\xe7\xe3o surpresa.",C.t,null)
A.bg3=new B.Q(8,256.69,261.4,"Os dois juntos formam a prote\xe7\xe3o completa do artigo primeiro.",C.t,null)
A.bbN=new B.Q(9,261.4,262.72,"Exemplo resolvido.",G.aY,null)
A.bg8=new B.Q(9,262.72,265.71,y.I,C.t,null)
A.bcU=new B.Q(9,265.71,269.15,"Em dois mil e vinte, uma conduta era permitida.",C.t,null)
A.bfD=new B.Q(9,269.15,274.2,"Em dois mil e vinte e um, uma lei nova passou a proibir essa conduta.",C.t,null)
A.b8g=new B.Q(9,274.2,278.36,"A pessoa fez a conduta em dois mil e vinte, antes da lei.",C.t,null)
A.bdU=new B.Q(9,278.36,281.95,"Pergunta um, existia lei anterior proibindo? N\xe3o.",C.t,null)
A.b8e=new B.Q(9,281.95,285.16,"Ent\xe3o n\xe3o h\xe1 crime, e a hist\xf3ria acaba aqui.",C.t,null)
A.bhf=new B.Q(9,285.16,287.07,"Agora o exemplo contr\xe1rio.",C.t,null)
A.bi5=new B.Q(9,287.07,291.6,"A lei j\xe1 proibia e j\xe1 previa a pena desde dois mil e dezenove.",C.t,null)
A.beA=new B.Q(9,291.6,296.06,"A pessoa fez a conduta em dois mil e vinte, sabendo da regra.",C.t,null)
A.bel=new B.Q(9,296.06,298.77,"Pergunta um, sim. Pergunta dois, sim.",C.t,null)
A.bar=new B.Q(9,298.77,303.08,"Nesse caso, pode responder pelo crime e pela pena prevista.",C.t,null)
A.bhW=new B.Q(10,303.08,304.64,"Pegadinhas de prova.",G.aY,null)
A.bhC=new B.Q(10,304.64,308.23,y.N,C.t,null)
A.bif=new B.Q(10,308.23,312.13,"Primeira pegadinha, trocar anterior por posterior.",C.t,null)
A.bb2=new B.Q(10,312.13,317.35,"Lei posterior criando crime para fato antigo, isso o artigo pro\xedbe.",C.t,null)
A.bgT=new B.Q(10,317.35,322.35,"Segunda pegadinha, dizer que basta a conduta ser errada ou feia.",C.t,null)
A.bbU=new B.Q(10,322.35,325.93,"Errado na moral n\xe3o \xe9 crime sem lei definindo.",C.t,null)
A.bba=new B.Q(10,325.93,330.3,"Terceira pegadinha, esquecer a segunda metade do artigo.",C.t,null)
A.bfO=new B.Q(10,330.3,334.59,"Muita gente lembra do crime e esquece da pena prevista.",C.t,null)
A.bbG=new B.Q(10,334.59,339.74,"Quarta pegadinha, achar que costume ou decis\xe3o de juiz cria crime.",C.t,null)
A.bh9=new B.Q(10,339.74,343.64,"Crime s\xf3 nasce de lei, escrita e anterior ao fato.",C.t,null)
A.bje=new B.Q(11,343.64,346.38,"Perguntas para responder de cabe\xe7a.",G.aY,null)
A.bbV=new B.Q(11,346.38,350.05,y.g,C.t,null)
A.bby=new B.Q(11,350.05,354.35,"Primeira pergunta, o que precisa existir antes do fato?",C.t,null)
A.b80=new B.Q(11,354.35,358.18,"Resposta, uma lei definindo a conduta como crime.",C.t,null)
A.bdQ=new B.Q(11,358.18,361.31,"Segunda pergunta, e para a pena existir?",C.t,null)
A.b9S=new B.Q(11,361.31,365.92,"Resposta, a pena precisa estar prevista nessa lei anterior.",C.t,null)
A.bhg=new B.Q(11,365.92,370.92,"Terceira pergunta, conduta feia, mas sem lei proibindo, \xe9 crime?",C.t,null)
A.bgP=new B.Q(11,370.92,374.44,"Resposta, n\xe3o, sem lei anterior n\xe3o h\xe1 crime.",C.t,null)
A.bdl=new B.Q(11,374.44,377.8,y.q,C.t,null)
A.bj3=new B.Q(12,377.8,379.58,"Onde as pessoas travam.",G.aY,null)
A.baV=new B.Q(12,379.58,382.29,"Repare onde quase todo mundo trava.",C.t,null)
A.bez=new B.Q(12,382.29,386.24,"Trava um, confundir lei anterior com lei mais nova.",C.t,null)
A.b88=new B.Q(12,386.24,390.97,"Conserto, anterior \xe9 antes do fato, sempre olhando para tr\xe1s.",C.t,null)
A.bcm=new B.Q(12,390.97,395.77,"Trava dois, achar que a pena pode ser inventada no julgamento.",C.t,null)
A.beO=new B.Q(12,395.77,399.95,"Conserto, a pena j\xe1 vem escrita na lei, antes de tudo.",C.t,null)
A.beK=new B.Q(12,399.95,404.37,"Trava tr\xeas, decorar a frase sem entender as duas metades.",C.t,null)
A.b9b=new B.Q(12,404.37,409.4,"Conserto, crime de um lado, pena do outro, cada um com seu aviso.",C.t,null)
A.bg4=new B.Q(13,409.4,410.56,"Ensine de volta.",G.aY,null)
A.bcw=new B.Q(13,410.56,414.6,y.r,C.t,null)
A.b9G=new B.Q(13,414.6,418.93,"Diga com suas palavras, ningu\xe9m pode ser punido de surpresa.",C.t,null)
A.bc5=new B.Q(13,418.93,422.61,"Primeiro a lei avisa o que \xe9 crime e qual \xe9 a pena.",C.t,null)
A.b89=new B.Q(13,422.61,426,"S\xf3 depois disso ela pode punir quem descumprir.",C.t,null)
A.bbm=new B.Q(13,426,430.84,y.k,C.t,null)
A.bep=new B.Q(14,430.84,431.84,"Para guardar.",G.aY,null)
A.bi2=new B.Q(14,431.84,434.75,"Para guardar, repita a f\xf3rmula comigo.",G.bZ,null)
A.bct=new B.Q(14,434.75,437.74,"Lei anterior definindo, crime poss\xedvel.",G.bZ,null)
A.bbc=new B.Q(14,437.74,440.66,"Pena prevista antes, puni\xe7\xe3o poss\xedvel.",G.bZ,null)
A.b9P=new B.Q(14,440.66,443.8,"Sem aviso anterior, sem crime e sem pena.",G.bZ,null)
A.bdv=new B.Q(14,443.8,446.72,"Primeiro a lei avisa, depois ela pune.",G.bZ,null)
A.bcf=new B.Q(14,446.72,449.86,"Esse \xe9 o artigo primeiro do C\xf3digo Penal.",G.bZ,null)
A.b9C=new B.Q(14,449.86,453.26,y.i,G.bZ,null)
A.cLj=w([A.a0d,A.b8h,A.bfn,A.bgt,A.baJ,A.bgO,A.b9h,A.bgv,A.bcA,A.bhV,A.b8N,A.bjb,A.bbq,A.b8c,A.bhy,A.bd1,A.bgR,A.baT,A.b81,A.bhT,A.bap,A.bcy,A.bjl,A.b9d,A.bjj,A.b82,A.bas,A.biZ,A.bfJ,A.bfr,A.bit,A.bjd,A.beg,A.bf3,A.bfX,A.ba3,A.bcc,A.biq,A.bi6,A.bbF,A.b8C,A.bfV,A.biP,A.biW,A.bip,A.bhd,A.biE,A.baM,A.b8l,A.bes,A.bb1,A.bh_,A.bec,A.bh7,A.bem,A.bgd,A.bgG,A.bhG,A.bex,A.b9r,A.b8f,A.bcW,A.b8n,A.bc8,A.beJ,A.b8X,A.b9D,A.bdd,A.b9w,A.bbP,A.b8j,A.bht,A.bik,A.b8w,A.b9q,A.bg3,A.bbN,A.bg8,A.bcU,A.bfD,A.b8g,A.bdU,A.b8e,A.bhf,A.bi5,A.beA,A.bel,A.bar,A.bhW,A.bhC,A.bif,A.bb2,A.bgT,A.bbU,A.bba,A.bfO,A.bbG,A.bh9,A.bje,A.bbV,A.bby,A.b80,A.bdQ,A.b9S,A.bhg,A.bgP,A.bdl,A.bj3,A.baV,A.bez,A.b88,A.bcm,A.beO,A.beK,A.b9b,A.bg4,A.bcw,A.b9G,A.bc5,A.b89,A.bbm,A.bep,A.bi2,A.bct,A.bbc,A.b9P,A.bdv,A.bcf,A.b9C],x.I)
A.ccC=w(["","O que precisa existir antes","Se faltar"],x.s)
A.cgm=w(["Crime","Lei anterior definindo a conduta","N\xe3o h\xe1 crime"],x.s)
A.bZX=w(["Pena","Pena prevista na lei anterior","N\xe3o h\xe1 pena"],x.s)
A.cfj=w([A.cgm,A.bZX],x.E)
A.dLY=new H.oo("Artigo 1\xba do CP, as duas prote\xe7\xf5es",A.ccC,A.cfj)
A.cXc=new D.dv([8,A.dLY],x.V)
A.cMM=w(["O que precisa existir antes do fato para haver crime?","E para haver pena, o que precisa existir antes?","Conduta feia ou errada, mas sem lei proibindo, \xe9 crime?","Lei nova pode punir fato antigo?","Costume ou decis\xe3o de juiz cria crime?"],x.s)
A.cpa=w(["Uma lei anterior definindo aquela conduta como crime, com todas as letras. Sem lei anterior, a conduta n\xe3o \xe9 crime.","A pena precisa estar prevista na lei anterior. N\xe3o basta proibir, a lei tamb\xe9m anuncia a puni\xe7\xe3o antes do fato.","N\xe3o. Errado na moral n\xe3o \xe9 crime sem lei definindo. Crime s\xf3 nasce de lei escrita e anterior.","N\xe3o. Lei posterior criando crime para fato antigo \xe9 exatamente o que o artigo primeiro pro\xedbe.","N\xe3o. Crime s\xf3 nasce de lei. Costume e decis\xe3o de juiz n\xe3o criam crime nem pena."],x.s)
A.dN6=new H.hL("Anterior","Que j\xe1 existia antes do fato. A lei precisa ser mais velha que a conduta, nunca criada depois para punir o passado.")
A.dMT=new H.hL("Definir o crime","Descrever na lei, com todas as letras, qual conduta \xe9 proibida. Se a lei n\xe3o descreveu antes, aquela conduta n\xe3o \xe9 crime.")
A.dN4=new H.hL("Comina\xe7\xe3o legal","A pena escrita na pr\xf3pria lei. Cominar \xe9 anunciar a puni\xe7\xe3o com anteced\xeancia, para ningu\xe9m ser punido de surpresa.")
A.dMW=new H.hL("Pr\xe9via","Antes, com anteced\xeancia. A previs\xe3o da pena vem antes do fato, igual ao aviso da proibi\xe7\xe3o.")
A.dMZ=new H.hL("Fato","Aquilo que a pessoa fez no mundo real, na data em que fez. \xc9 contra essa data que se confere se a lei j\xe1 existia.")
A.dNd=new H.hL("Anterioridade da lei penal","O nome deste princ\xedpio, que \xe9 a ep\xedgrafe do artigo primeiro. A lei penal s\xf3 alcan\xe7a fatos posteriores a ela.")
A.ca5=w([A.dN6,A.dMT,A.dN4,A.dMW,A.dMZ,A.dNd],x.R)
A.b4F=new H.Ch("Sem lei anterior, n\xe3o h\xe1 crime nem pena","Ningu\xe9m pode ser punido por conduta que nenhuma lei anterior definia como crime, e nenhuma pena existe sem previs\xe3o legal pr\xe9via.","\xc9 o princ\xedpio da legalidade, na face da anterioridade. A lei precisa existir antes do fato, definindo o crime e cominando a pena. Lei nova que cria crime ou aumenta pena n\xe3o alcan\xe7a fato passado. A prote\xe7\xe3o vale para os dois lados: o fato proibido e a puni\xe7\xe3o aplicada.",A.cMM,A.cpa,"Crime de um lado, pena do outro, cada um com seu aviso anterior. Primeiro a lei avisa o que \xe9 proibido e qual \xe9 a consequ\xeancia, s\xf3 depois ela pode punir.","Lei anterior + conduta definida = crime\nLei anterior + pena prevista = pena","Se falta uma das duas, a conta n\xe3o fecha e n\xe3o h\xe1 puni\xe7\xe3o. As duas travas precisam estar de p\xe9 ao mesmo tempo.",L.a47,A.ca5,"A mesma conduta, em datas diferentes","Imagine vender o produto X. Em janeiro ela ainda n\xe3o era crime. Em fevereiro, uma lei nova passa a defini-la como crime. Quem vendeu em janeiro n\xe3o pode ser punido pela lei de fevereiro, porque ela n\xe3o \xe9 anterior ao fato. Se a pessoa pratica a conduta depois que a lei j\xe1 est\xe1 vigente, a\xed sim pode responder pelo crime e pela pena previstos nela.")
A.aCm=new E.G_("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/lei-seca/cp-artigo-1-droll-barge.mp3",A.cLj,A.cXc,"Abertura. Pode algu\xe9m ser punido por algo que, quando fez, n\xe3o era crime? Hoje \xe9 o artigo primeiro do C\xf3digo Penal. Ele \xe9 a porta de entrada de todo o Direito Penal. E a resposta dele protege qualquer pessoa, inclusive voc\xea.\n\nUma cena da vida real. Imagine que hoje voc\xea faz algo totalmente permitido. Ningu\xe9m reclama, nenhuma lei pro\xedbe, a vida segue normal. Um ano depois, surge uma lei nova proibindo aquilo. A\xed vem a pergunta que assusta. Voc\xea pode ser punido pelo que fez antes da lei existir? Guarde essa cena, porque o artigo primeiro responde exatamente isso.\n\nTexto oficial. Leia comigo o texto da lei, palavra por palavra. N\xe3o h\xe1 crime sem lei anterior que o defina. N\xe3o h\xe1 pena sem pr\xe9via comina\xe7\xe3o legal. S\xe3o s\xf3 duas frases curtas. Mas dentro delas moram duas prote\xe7\xf5es diferentes. Guarde tr\xeas palavras. Lei anterior. Crime definido. Pena prevista.\n\nA ideia central, em linguagem simples. Em palavras bem simples, funciona assim. Primeiro a lei avisa, depois ela pode punir. Ningu\xe9m pode ser surpreendido com um crime inventado depois do fato. E ningu\xe9m pode receber uma pena que n\xe3o estava escrita antes. \xc9 o Estado dizendo, com anteced\xeancia, o que \xe9 proibido e qual \xe9 a consequ\xeancia. Sem esse aviso anterior, n\xe3o h\xe1 crime e n\xe3o h\xe1 pena.\n\nUma analogia do dia a dia. Pense num jogo de futebol de rua. Antes da partida, combinam as regras com todo mundo. Vale gol de m\xe3o? Pode empurrar? Todo mundo sabe antes de jogar. Seria injusto inventar uma regra no meio do jogo. E punir quem fez algo que, at\xe9 ali, era permitido. Com a lei penal \xe9 igualzinho. A regra precisa existir e ser conhecida antes da jogada. Quem joga sem saber a regra n\xe3o pode ser expulso por ela.\n\nDesmontando as duas metades. Agora vamos separar as duas frases do artigo. A primeira metade fala do crime. N\xe3o h\xe1 crime sem lei anterior que o defina. Definir \xe9 descrever a conduta proibida, com todas as letras. Se a lei n\xe3o descreveu antes, aquela conduta n\xe3o \xe9 crime. A segunda metade fala da pena. N\xe3o h\xe1 pena sem pr\xe9via comina\xe7\xe3o legal. Comina\xe7\xe3o \xe9 a pena escrita na lei, antes do fato. N\xe3o basta proibir, a lei tamb\xe9m precisa anunciar a puni\xe7\xe3o. Crime sem lei anterior n\xe3o existe. Pena sem previs\xe3o anterior tamb\xe9m n\xe3o.\n\nOs termos, um por um. Vamos traduzir as palavras dif\xedceis. Anterior quer dizer que a lei j\xe1 existia antes do fato. Definir \xe9 dizer exatamente qual conduta \xe9 proibida. Comina\xe7\xe3o legal \xe9 a pena prevista na pr\xf3pria lei. Pr\xe9via \xe9 antes, com anteced\xeancia, sem surpresa. E fato \xe9 aquilo que a pessoa fez no mundo real. Juntando tudo, a lei avisa a conduta e a pena, antes de qualquer puni\xe7\xe3o.\n\nO caminho de decis\xe3o, sim ou n\xe3o. Quando cair um caso, percorra este caminho comigo. Primeira pergunta, existia lei proibindo isso antes do fato? Se a resposta for n\xe3o, pare aqui, n\xe3o h\xe1 crime. Se a resposta for sim, fa\xe7a a segunda pergunta. A pena j\xe1 estava escrita nessa lei anterior? Se a resposta for n\xe3o, n\xe3o h\xe1 pena para aplicar. Se as duas respostas forem sim, a\xed sim pode haver crime e pena. Duas perguntas, nessa ordem, resolvem o artigo inteiro.\n\nComparando lado a lado. Compare os dois lados para nunca confundir. De um lado, o crime, que precisa de lei anterior definindo a conduta. Do outro lado, a pena, que precisa de previs\xe3o legal anterior. Crime olha para o que a pessoa fez. Pena olha para a consequ\xeancia que ela pode sofrer. Um protege contra a proibi\xe7\xe3o surpresa. O outro protege contra a puni\xe7\xe3o surpresa. Os dois juntos formam a prote\xe7\xe3o completa do artigo primeiro.\n\nExemplo resolvido. Vamos resolver um exemplo, passo a passo. Em dois mil e vinte, uma conduta era permitida. Em dois mil e vinte e um, uma lei nova passou a proibir essa conduta. A pessoa fez a conduta em dois mil e vinte, antes da lei. Pergunta um, existia lei anterior proibindo? N\xe3o. Ent\xe3o n\xe3o h\xe1 crime, e a hist\xf3ria acaba aqui. Agora o exemplo contr\xe1rio. A lei j\xe1 proibia e j\xe1 previa a pena desde dois mil e dezenove. A pessoa fez a conduta em dois mil e vinte, sabendo da regra. Pergunta um, sim. Pergunta dois, sim. Nesse caso, pode responder pelo crime e pela pena prevista.\n\nPegadinhas de prova. Cuidado com as trocas que a prova adora fazer. Primeira pegadinha, trocar anterior por posterior. Lei posterior criando crime para fato antigo, isso o artigo pro\xedbe. Segunda pegadinha, dizer que basta a conduta ser errada ou feia. Errado na moral n\xe3o \xe9 crime sem lei definindo. Terceira pegadinha, esquecer a segunda metade do artigo. Muita gente lembra do crime e esquece da pena prevista. Quarta pegadinha, achar que costume ou decis\xe3o de juiz cria crime. Crime s\xf3 nasce de lei, escrita e anterior ao fato.\n\nPerguntas para responder de cabe\xe7a. Agora pause na sua cabe\xe7a e responda sem olhar. Primeira pergunta, o que precisa existir antes do fato? Resposta, uma lei definindo a conduta como crime. Segunda pergunta, e para a pena existir? Resposta, a pena precisa estar prevista nessa lei anterior. Terceira pergunta, conduta feia, mas sem lei proibindo, \xe9 crime? Resposta, n\xe3o, sem lei anterior n\xe3o h\xe1 crime. Se voc\xea acertou as tr\xeas, o artigo j\xe1 \xe9 seu.\n\nOnde as pessoas travam. Repare onde quase todo mundo trava. Trava um, confundir lei anterior com lei mais nova. Conserto, anterior \xe9 antes do fato, sempre olhando para tr\xe1s. Trava dois, achar que a pena pode ser inventada no julgamento. Conserto, a pena j\xe1 vem escrita na lei, antes de tudo. Trava tr\xeas, decorar a frase sem entender as duas metades. Conserto, crime de um lado, pena do outro, cada um com seu aviso.\n\nEnsine de volta. Agora ensine de volta, como se explicasse para um amigo. Diga com suas palavras, ningu\xe9m pode ser punido de surpresa. Primeiro a lei avisa o que \xe9 crime e qual \xe9 a pena. S\xf3 depois disso ela pode punir quem descumprir. Se voc\xea consegue explicar assim, sem ler, voc\xea aprendeu de verdade.\n\nPara guardar. Para guardar, repita a f\xf3rmula comigo. Lei anterior definindo, crime poss\xedvel. Pena prevista antes, puni\xe7\xe3o poss\xedvel. Sem aviso anterior, sem crime e sem pena. Primeiro a lei avisa, depois ela pune. Esse \xe9 o artigo primeiro do C\xf3digo Penal. Na pr\xf3xima, a gente continua a partir daqui.",A.b4F)
A.bfF=new B.Q(0,0,0.65,"Abertura.",G.bZ,null)
A.bbd=new B.Q(0,0.65,4.53,"E se o que era crime ontem deixar de ser crime amanh\xe3?",G.aY,null)
A.bh3=new B.Q(0,4.53,7.4,"Hoje \xe9 o artigo segundo do C\xf3digo Penal.",G.bZ,null)
A.ba9=new B.Q(0,7.4,9.7,"Ele trata da lei penal no tempo.",C.t,null)
A.bjn=new B.Q(0,9.7,13.08,"E pode abrir a pris\xe3o de quem j\xe1 foi condenado.",C.t,null)
A.bho=new B.Q(1,13.08,14.68,"Uma cena da vida real.",G.aY,null)
A.bb_=new B.Q(1,14.68,17.96,"Imagine uma pessoa condenada, cumprindo pena.",C.t,null)
A.baR=new B.Q(1,17.96,20.73,"Na \xe9poca do fato, a conduta era crime.",C.t,null)
A.bgY=new B.Q(1,20.73,23.35,"Anos depois, o Congresso muda a lei.",C.t,null)
A.baX=new B.Q(1,23.35,27,"Aquela conduta deixa de ser crime para todo mundo.",C.t,null)
A.bf_=new B.Q(1,27,30.64,"Ela continua presa, s\xf3 porque foi condenada antes?",C.t,null)
A.be7=new B.Q(1,30.64,35.52,"Guarde essa cena, porque o artigo segundo responde exatamente isso.",C.t,null)
A.bcS=new B.Q(2,35.52,36.71,"Texto oficial.",G.aY,null)
A.b8a=new B.Q(2,36.71,40.8,y.W,I.iN,null)
A.bbS=new B.Q(2,40.8,54.33,"Ningu\xe9m pode ser punido por fato que lei posterior deixa de considerar crime, cessando em virtude dela a execu\xe7\xe3o e os efeitos penais da senten\xe7a condenat\xf3ria.",I.iN,null)
A.bfI=new B.Q(2,54.33,69.22,"Par\xe1grafo \xfanico. A lei posterior, que de qualquer modo favorecer o agente, aplica-se aos fatos anteriores, ainda que decididos por senten\xe7a condenat\xf3ria transitada em julgado.",C.t,null)
A.bij=new B.Q(2,69.22,72.53,"S\xe3o duas partes olhando para o passado.",C.t,null)
A.b9U=new B.Q(2,72.53,76.28,"Repare, a lei nova aqui n\xe3o pune, ela ajuda.",C.t,null)
A.bhk=new B.Q(2,76.28,78.07,"Guarde tr\xeas palavras.",C.t,null)
A.bfZ=new B.Q(2,78.07,79.26,"Lei posterior.",G.ep,null)
A.b9T=new B.Q(2,79.26,80.87,"Favorecer o agente.",G.ep,null)
A.bbX=new B.Q(2,80.87,82.32,"Fatos anteriores.",G.ep,null)
A.bdL=new B.Q(3,82.32,85.52,"A ideia central, em linguagem simples.",G.aY,null)
A.bgn=new B.Q(3,85.52,88.88,"Em palavras bem simples, funciona assim.",C.t,null)
A.b8J=new B.Q(3,88.88,92.5,"Lei nova que ajuda a pessoa volta no tempo.",C.t,null)
A.bcu=new B.Q(3,92.5,96.04,"Ela alcan\xe7a fatos antigos, mesmo julgados.",C.t,null)
A.bdo=new B.Q(3,96.04,100.24,"Se a conduta deixou de ser crime, a puni\xe7\xe3o acaba.",C.t,null)
A.bci=new B.Q(3,100.24,103.69,"Se a pena ficou menor, vale a pena menor.",C.t,null)
A.bg5=new B.Q(3,103.69,107.48,"Lei nova que piora n\xe3o volta para prejudicar.",C.t,null)
A.beh=new B.Q(4,107.48,109.37,"Uma analogia do dia a dia.",G.aY,null)
A.bbx=new B.Q(4,109.37,112.34,"Pense numa multa de tr\xe2nsito j\xe1 aplicada.",C.t,null)
A.bfh=new B.Q(4,112.34,115.68,"Depois, a cidade v\xea que a regra era exagerada.",C.t,null)
A.biB=new B.Q(4,115.68,119.1,"E apaga aquela infra\xe7\xe3o da lista de proibi\xe7\xf5es.",C.t,null)
A.baw=new B.Q(4,119.1,121.93,"Seria justo seguir cobrando essa multa?",C.t,null)
A.bg9=new B.Q(4,121.93,125.34,"Na lei penal, a l\xf3gica \xe9 parecida e mais forte.",C.t,null)
A.bdN=new B.Q(4,125.34,128.82,"Se o fato n\xe3o \xe9 mais crime, a pena n\xe3o continua.",C.t,null)
A.b84=new B.Q(4,128.82,132.38,"A regra nova que ajuda limpa o caminho para tr\xe1s.",C.t,null)
A.bix=new B.Q(4,132.38,136.52,"Quem foi punido por algo hoje permitido n\xe3o segue punido.",C.t,null)
A.ba8=new B.Q(5,136.52,138.47,"Desmontando as duas partes.",G.aY,null)
A.b83=new B.Q(5,138.47,141.72,"Agora vamos separar as duas partes do artigo.",C.t,null)
A.beq=new B.Q(5,141.72,145.26,"A primeira parte \xe9 a principal, chamada de caput.",C.t,null)
A.bff=new B.Q(5,145.26,148.44,"Ela fala da conduta que deixou de ser crime.",C.t,null)
A.bhl=new B.Q(5,148.44,154,"Ningu\xe9m pode ser punido por fato que lei posterior deixa de considerar crime.",C.t,null)
A.b9u=new B.Q(5,154,157.1,"A execu\xe7\xe3o para e os efeitos penais cessam.",C.t,null)
A.b8T=new B.Q(5,157.1,159.63,"Indeniza\xe7\xe3o civil \xe9 outra hist\xf3ria.",C.t,null)
A.bfb=new B.Q(5,159.63,162.23,"A segunda parte \xe9 o par\xe1grafo \xfanico.",C.t,null)
A.bfq=new B.Q(5,162.23,165.7,"Ele fala da lei posterior que favorece o agente.",C.t,null)
A.bfQ=new B.Q(5,165.7,168.23,"Favorecer pode ser diminuir a pena.",C.t,null)
A.bav=new B.Q(5,168.23,171.62,"Essa lei melhor se aplica aos fatos anteriores.",C.t,null)
A.bbZ=new B.Q(5,171.62,175.09,"E vale mesmo com senten\xe7a transitada em julgado.",C.t,null)
A.bhs=new B.Q(5,175.09,179.64,"Apagou o crime, acaba a puni\xe7\xe3o, melhorou, vale a regra melhor.",C.t,null)
A.baO=new B.Q(6,179.64,181.32,"Os termos, um por um.",G.aY,null)
A.bcq=new B.Q(6,181.32,184.19,"Vamos traduzir as palavras dif\xedceis.",C.t,null)
A.bcz=new B.Q(6,184.19,187.55,"Posterior \xe9 a lei que veio depois do fato.",C.t,null)
A.b8P=new B.Q(6,187.55,190.83,"Agente \xe9 a pessoa que praticou a conduta.",C.t,null)
A.bcV=new B.Q(6,190.83,193.78,"Favorecer \xe9 melhorar a situa\xe7\xe3o dela.",C.t,null)
A.bg0=new B.Q(6,193.78,198.02,"Transitada em julgado \xe9 a decis\xe3o final, sem recurso.",C.t,null)
A.bg6=new B.Q(6,198.02,200.65,"Execu\xe7\xe3o \xe9 o cumprimento da pena.",C.t,null)
A.b8A=new B.Q(6,200.65,206.09,"Efeitos penais s\xe3o consequ\xeancias da condena\xe7\xe3o, como a reincid\xeancia.",C.t,null)
A.b7W=new B.Q(6,206.09,210.56,"Juntando tudo, lei nova que ajuda alcan\xe7a o fato antigo.",C.t,null)
A.bfE=new B.Q(7,210.56,213.02,"O caminho de decis\xe3o, sim ou n\xe3o.",G.aY,null)
A.bhB=new B.Q(7,213.02,216.74,y.p,C.t,null)
A.baI=new B.Q(7,216.74,220.09,"Primeira pergunta, a lei nova apagou o crime?",C.t,null)
A.b9X=new B.Q(7,220.09,223.89,"Se sim, a puni\xe7\xe3o acaba e os efeitos penais cessam.",C.t,null)
A.b7Y=new B.Q(7,223.89,226.27,"Se n\xe3o, fa\xe7a a segunda pergunta.",C.t,null)
A.be5=new B.Q(7,226.27,229.92,"A lei nova favorece o agente de algum outro modo?",C.t,null)
A.bgg=new B.Q(7,229.92,232.82,"Se sim, ela se aplica ao fato anterior.",C.t,null)
A.bjf=new B.Q(7,232.82,235.8,"Se as duas forem n\xe3o, vale a lei antiga.",C.t,null)
A.bcN=new B.Q(7,235.8,239.08,"Senten\xe7a final n\xe3o bloqueia a lei que ajuda.",C.t,null)
A.bhN=new B.Q(8,239.08,240.82,"Comparando lado a lado.",G.aY,null)
A.bjh=new B.Q(8,240.82,244.08,y.O,C.t,null)
A.bhE=new B.Q(8,244.08,247.04,"De um lado, a conduta n\xe3o \xe9 mais crime.",C.t,null)
A.beb=new B.Q(8,247.04,251.21,"Nesse caso, para a execu\xe7\xe3o e cessam os efeitos penais.",C.t,null)
A.b9N=new B.Q(8,251.21,254.62,"Do outro, continua crime, mas a lei melhorou.",C.t,null)
A.beP=new B.Q(8,254.62,257.96,"A pessoa segue condenada, pela regra melhor.",C.t,null)
A.bfd=new B.Q(8,257.96,260.76,"Um lado apaga a puni\xe7\xe3o por completo.",C.t,null)
A.bjt=new B.Q(8,260.76,263.94,"O outro lado s\xf3 deixa a puni\xe7\xe3o mais leve.",C.t,null)
A.bbM=new B.Q(8,263.94,267.28,"Nos dois, a lei nova ajuda e volta no tempo.",C.t,null)
A.bdf=new B.Q(9,267.28,268.62,"Exemplo resolvido.",G.aY,null)
A.b8p=new B.Q(9,268.62,272.12,"Vamos resolver o caso do Carlos, passo a passo.",C.t,null)
A.baA=new B.Q(9,272.12,279.33,"Carlos fez em dois mil e vinte uma conduta que na \xe9poca era crime e foi condenado a cumprir pena.",C.t,null)
A.b7Z=new B.Q(9,279.33,285.58,"Em dois mil e vinte e seis, uma lei nova deixou de tratar aquela conduta como crime.",C.t,null)
A.bhu=new B.Q(9,285.58,292.65,"Pelo artigo segundo, Carlos para de cumprir a pena, porque aquilo que ele fez n\xe3o \xe9 mais crime.",C.t,null)
A.bbu=new B.Q(9,292.65,296.75,"Pergunta um do nosso caminho, deixou de ser crime? Sim.",C.t,null)
A.bbh=new B.Q(9,296.75,300.39,"Ent\xe3o a execu\xe7\xe3o para e os efeitos penais cessam.",C.t,null)
A.bde=new B.Q(9,300.39,302.03,"Agora mude um detalhe.",C.t,null)
A.bcp=new B.Q(9,302.03,311.55,"Se a lei de dois mil e vinte e seis s\xf3 tivesse diminu\xeddo a pena, Carlos continuaria condenado, mas cumpriria a pena nova, menor.",C.t,null)
A.baF=new B.Q(9,311.55,315.57,"Viu a diferen\xe7a entre apagar o crime e aliviar a pena?",C.t,null)
A.be4=new B.Q(9,315.57,319.44,"Nos dois casos, a lei nova ajudou e voltou no tempo.",C.t,null)
A.baz=new B.Q(10,319.44,321,"Pegadinhas de prova.",G.aY,null)
A.bh2=new B.Q(10,321,324.58,y.N,C.t,null)
A.bh5=new B.Q(10,324.58,328.71,"Primeira, dizer que senten\xe7a final impede a lei nova.",C.t,null)
A.bbC=new B.Q(10,328.71,332.29,"N\xe3o impede, vale at\xe9 no transitado em julgado.",C.t,null)
A.bfK=new B.Q(10,332.29,336.5,"Segunda, achar que s\xf3 vale para processo em andamento.",C.t,null)
A.bbB=new B.Q(10,336.5,339.38,"Vale tamb\xe9m para quem j\xe1 cumpre pena.",C.t,null)
A.bfp=new B.Q(10,339.38,343.27,"Terceira, confundir pena menor com apagar o crime.",C.t,null)
A.b9t=new B.Q(10,343.27,347.63,"Pena menor mant\xe9m a condena\xe7\xe3o, crime apagado a encerra.",C.t,null)
A.bhK=new B.Q(10,347.63,351.22,"Quarta, pensar que lei mais dura tamb\xe9m volta.",C.t,null)
A.bao=new B.Q(10,351.22,354.72,"Lei posterior s\xf3 volta se favorecer o agente.",C.t,null)
A.b9B=new B.Q(11,354.72,357.58,"Perguntas para responder de cabe\xe7a.",G.aY,null)
A.baY=new B.Q(11,357.58,361.43,y.g,C.t,null)
A.bbz=new B.Q(11,361.43,364.94,"Primeira, a conduta n\xe3o \xe9 mais crime, e a\xed?",C.t,null)
A.bc7=new B.Q(11,364.94,369.28,"Resposta, para a execu\xe7\xe3o e cessam os efeitos penais.",C.t,null)
A.bhU=new B.Q(11,369.28,373.69,"Segunda pergunta, a lei nova s\xf3 diminuiu a pena, e a\xed?",C.t,null)
A.b8t=new B.Q(11,373.69,378.11,"Resposta, vale a pena nova, menor, para o fato antigo.",C.t,null)
A.b8o=new B.Q(11,378.11,382.2,"Terceira, senten\xe7a final bloqueia a lei que ajuda?",C.t,null)
A.bhz=new B.Q(11,382.2,386.2,"Resposta, n\xe3o, vale at\xe9 no transitado em julgado.",C.t,null)
A.biJ=new B.Q(11,386.2,389.72,y.q,C.t,null)
A.b95=new B.Q(12,389.72,391.48,"Onde as pessoas travam.",G.aY,null)
A.b9H=new B.Q(12,391.48,394.17,"Repare onde quase todo mundo trava.",C.t,null)
A.b8s=new B.Q(12,394.17,398.23,"Trava um, achar que lei nova n\xe3o alcan\xe7a fato antigo.",C.t,null)
A.b9Q=new B.Q(12,398.23,401.53,"Conserto, alcan\xe7a quando favorece o agente.",C.t,null)
A.b8M=new B.Q(12,401.53,405.75,"Trava dois, confundir pena menor com fim da condena\xe7\xe3o.",C.t,null)
A.bc2=new B.Q(12,405.75,409.97,"Conserto, pena menor continua condena\xe7\xe3o, s\xf3 mais leve.",C.t,null)
A.b9y=new B.Q(12,409.97,414.34,"Trava tr\xeas, esquecer que os efeitos penais tamb\xe9m cessam.",C.t,null)
A.bf4=new B.Q(12,414.34,418.48,"Conserto, a condena\xe7\xe3o tamb\xe9m perde os efeitos penais.",C.t,null)
A.b9v=new B.Q(13,418.48,419.67,"Ensine de volta.",G.aY,null)
A.bhi=new B.Q(13,419.67,423.82,y.r,C.t,null)
A.b8G=new B.Q(13,423.82,427.23,"Diga assim, lei nova que ajuda volta no tempo.",C.t,null)
A.bg1=new B.Q(13,427.23,431.68,"Se o fato deixou de ser crime, ningu\xe9m segue punido por ele.",C.t,null)
A.bg2=new B.Q(13,431.68,436.35,"Se s\xf3 melhorou, vale a regra melhor, mesmo ap\xf3s senten\xe7a final.",C.t,null)
A.be6=new B.Q(13,436.35,439.84,"Se explica assim, sem ler, aprendeu de verdade.",C.t,null)
A.bcd=new B.Q(14,439.84,440.82,"Para guardar.",G.aY,null)
A.b9f=new B.Q(14,440.82,443.68,"Para guardar, repita a f\xf3rmula comigo.",G.bZ,null)
A.bgf=new B.Q(14,443.68,446.62,"Deixou de ser crime, puni\xe7\xe3o encerrada.",G.bZ,null)
A.bdc=new B.Q(14,446.62,449.63,"Lei nova melhor, regra melhor para tr\xe1s.",G.bZ,null)
A.bh0=new B.Q(14,449.63,453.1,"Senten\xe7a final n\xe3o bloqueia quem \xe9 favorecido.",G.bZ,null)
A.bc0=new B.Q(14,453.1,456.03,"Lei que ajuda volta, lei que piora n\xe3o.",G.bZ,null)
A.bgx=new B.Q(14,456.03,459.05,"Esse \xe9 o artigo segundo do C\xf3digo Penal.",G.bZ,null)
A.bis=new B.Q(14,459.05,462.38,y.i,G.bZ,null)
A.c9B=w([A.bfF,A.bbd,A.bh3,A.ba9,A.bjn,A.bho,A.bb_,A.baR,A.bgY,A.baX,A.bf_,A.be7,A.bcS,A.b8a,A.bbS,A.bfI,A.bij,A.b9U,A.bhk,A.bfZ,A.b9T,A.bbX,A.bdL,A.bgn,A.b8J,A.bcu,A.bdo,A.bci,A.bg5,A.beh,A.bbx,A.bfh,A.biB,A.baw,A.bg9,A.bdN,A.b84,A.bix,A.ba8,A.b83,A.beq,A.bff,A.bhl,A.b9u,A.b8T,A.bfb,A.bfq,A.bfQ,A.bav,A.bbZ,A.bhs,A.baO,A.bcq,A.bcz,A.b8P,A.bcV,A.bg0,A.bg6,A.b8A,A.b7W,A.bfE,A.bhB,A.baI,A.b9X,A.b7Y,A.be5,A.bgg,A.bjf,A.bcN,A.bhN,A.bjh,A.bhE,A.beb,A.b9N,A.beP,A.bfd,A.bjt,A.bbM,A.bdf,A.b8p,A.baA,A.b7Z,A.bhu,A.bbu,A.bbh,A.bde,A.bcp,A.baF,A.be4,A.baz,A.bh2,A.bh5,A.bbC,A.bfK,A.bbB,A.bfp,A.b9t,A.bhK,A.bao,A.b9B,A.baY,A.bbz,A.bc7,A.bhU,A.b8t,A.b8o,A.bhz,A.biJ,A.b95,A.b9H,A.b8s,A.b9Q,A.b8M,A.bc2,A.b9y,A.bf4,A.b9v,A.bhi,A.b8G,A.bg1,A.bg2,A.be6,A.bcd,A.b9f,A.bgf,A.bdc,A.bh0,A.bc0,A.bgx,A.bis],x.I)
A.c1D=w(["","O que mudou","O que acontece"],x.s)
A.ccK=w(["Crime apagado","Conduta n\xe3o \xe9 mais crime","Puni\xe7\xe3o encerrada e efeitos penais cessam"],x.s)
A.cyc=w(["Lei melhor","Pena menor ou outra vantagem","Regra nova vale para o fato anterior"],x.s)
A.cpA=w([A.ccK,A.cyc],x.E)
A.dLW=new H.oo("Artigo 2\xba do CP, quando a lei nova ajuda",A.c1D,A.cpA)
A.cXa=new D.dv([8,A.dLW],x.V)
A.cbz=w(["A conduta deixou de ser crime, o que acontece com quem foi condenado?","E se a lei nova s\xf3 diminuiu a pena?","Senten\xe7a j\xe1 final, transitada em julgado, bloqueia a lei que ajuda?","Lei nova mais dura tamb\xe9m volta no tempo?","Vale s\xf3 para processo ainda em andamento?"],x.s)
A.cwm=w(["Para a execu\xe7\xe3o da pena e cessam os efeitos penais da condena\xe7\xe3o. Ningu\xe9m segue punido por fato que a lei posterior deixou de considerar crime.","Vale a pena nova, menor, aplicada ao fato anterior. A pessoa continua condenada, s\xf3 que pela regra melhor.","N\xe3o bloqueia. A lei posterior que favorece o agente se aplica aos fatos anteriores, ainda que decididos por senten\xe7a condenat\xf3ria transitada em julgado.","N\xe3o. Lei posterior s\xf3 volta quando favorece o agente, de qualquer modo. Para piorar, nunca.","N\xe3o. Vale tamb\xe9m para quem j\xe1 cumpre pena e para quem j\xe1 teve senten\xe7a final."],x.s)
A.dMS=new H.hL("Lei posterior","A lei que veio depois do fato. No artigo segundo, \xe9 essa lei nova, e n\xe3o a antiga, que pode mudar a situa\xe7\xe3o de quem j\xe1 foi condenado.")
A.dMP=new H.hL("Agente","A pessoa que praticou a conduta. \xc9 ela quem a lei nova precisa favorecer para voltar no tempo.")
A.dMY=new H.hL("Favorecer","Melhorar a situa\xe7\xe3o do agente de qualquer modo, como diminuir a pena. Se a lei nova piora, ela n\xe3o se aplica ao fato antigo.")
A.dNe=new H.hL("Abolitio criminis","A aboli\xe7\xe3o do crime, quando a lei posterior deixa de considerar crime uma conduta que antes era. Com ela, para a execu\xe7\xe3o e cessam os efeitos penais da condena\xe7\xe3o.")
A.dMO=new H.hL("Senten\xe7a transitada em julgado","A decis\xe3o final, sem recurso pendente. Mesmo ela n\xe3o bloqueia a lei posterior que favorece o agente.")
A.dMX=new H.hL("Efeitos penais","As consequ\xeancias penais da condena\xe7\xe3o, como gerar reincid\xeancia. Quando o crime \xe9 abolido, esses efeitos cessam junto com a execu\xe7\xe3o da pena.")
A.ceS=w([A.dMS,A.dMP,A.dMY,A.dNe,A.dMO,A.dMX],x.R)
A.b4C=new H.Ch("Lei nova que favorece volta no tempo e beneficia o agente","Se lei posterior deixa de considerar o fato crime, ningu\xe9m pode ser punido por ele, e a lei mais favor\xe1vel se aplica aos fatos anteriores, mesmo com senten\xe7a j\xe1 transitada em julgado.","S\xe3o duas faces: a aboli\xe7\xe3o do crime apaga execu\xe7\xe3o e efeitos penais da condena\xe7\xe3o, e a lei posterior mais ben\xe9fica retroage para favorecer o agente. A retroatividade aqui \xe9 s\xf3 para beneficiar. Lei nova mais severa n\xe3o volta, como manda a anterioridade do art. 1\xba.",A.cbz,A.cwm,"Crime apagado de um lado, lei melhor do outro, e nos dois a lei nova ajuda e volta no tempo. Senten\xe7a final n\xe3o bloqueia quem \xe9 favorecido.","Crime apagado = puni\xe7\xe3o encerrada\nLei nova melhor + fato anterior = regra melhor","Se a lei nova ajuda, ela alcan\xe7a o fato anterior. Senten\xe7a final n\xe3o bloqueia quem \xe9 favorecido.",L.acQ,A.ceS,"O caso do Carlos","Carlos fez em 2020 uma conduta que na \xe9poca era crime e foi condenado a cumprir pena. Em 2026, uma lei nova deixou de tratar aquela conduta como crime. Pelo art. 2\xba, Carlos para de cumprir a pena, porque aquilo que ele fez n\xe3o \xe9 mais crime. Se a lei de 2026 s\xf3 tivesse diminu\xeddo a pena, Carlos continuaria condenado, mas cumpriria a pena nova, menor.")
A.aCl=new E.G_("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/lei-seca/cp-artigo-2-droll-barge.mp3",A.c9B,A.cXa,"Abertura. E se o que era crime ontem deixar de ser crime amanh\xe3? Hoje \xe9 o artigo segundo do C\xf3digo Penal. Ele trata da lei penal no tempo. E pode abrir a pris\xe3o de quem j\xe1 foi condenado.\\n\\nUma cena da vida real. Imagine uma pessoa condenada, cumprindo pena. Na \xe9poca do fato, a conduta era crime. Anos depois, o Congresso muda a lei. Aquela conduta deixa de ser crime para todo mundo. Ela continua presa, s\xf3 porque foi condenada antes? Guarde essa cena, porque o artigo segundo responde exatamente isso.\\n\\nTexto oficial. Leia comigo o texto da lei, palavra por palavra. Ningu\xe9m pode ser punido por fato que lei posterior deixa de considerar crime, cessando em virtude dela a execu\xe7\xe3o e os efeitos penais da senten\xe7a condenat\xf3ria. Par\xe1grafo \xfanico. A lei posterior, que de qualquer modo favorecer o agente, aplica-se aos fatos anteriores, ainda que decididos por senten\xe7a condenat\xf3ria transitada em julgado. S\xe3o duas partes olhando para o passado. Repare, a lei nova aqui n\xe3o pune, ela ajuda. Guarde tr\xeas palavras. Lei posterior. Favorecer o agente. Fatos anteriores.\\n\\nA ideia central, em linguagem simples. Em palavras bem simples, funciona assim. Lei nova que ajuda a pessoa volta no tempo. Ela alcan\xe7a fatos antigos, mesmo julgados. Se a conduta deixou de ser crime, a puni\xe7\xe3o acaba. Se a pena ficou menor, vale a pena menor. Lei nova que piora n\xe3o volta para prejudicar.\\n\\nUma analogia do dia a dia. Pense numa multa de tr\xe2nsito j\xe1 aplicada. Depois, a cidade v\xea que a regra era exagerada. E apaga aquela infra\xe7\xe3o da lista de proibi\xe7\xf5es. Seria justo seguir cobrando essa multa? Na lei penal, a l\xf3gica \xe9 parecida e mais forte. Se o fato n\xe3o \xe9 mais crime, a pena n\xe3o continua. A regra nova que ajuda limpa o caminho para tr\xe1s. Quem foi punido por algo hoje permitido n\xe3o segue punido.\\n\\nDesmontando as duas partes. Agora vamos separar as duas partes do artigo. A primeira parte \xe9 a principal, chamada de caput. Ela fala da conduta que deixou de ser crime. Ningu\xe9m pode ser punido por fato que lei posterior deixa de considerar crime. A execu\xe7\xe3o para e os efeitos penais cessam. Indeniza\xe7\xe3o civil \xe9 outra hist\xf3ria. A segunda parte \xe9 o par\xe1grafo \xfanico. Ele fala da lei posterior que favorece o agente. Favorecer pode ser diminuir a pena. Essa lei melhor se aplica aos fatos anteriores. E vale mesmo com senten\xe7a transitada em julgado. Apagou o crime, acaba a puni\xe7\xe3o, melhorou, vale a regra melhor.\\n\\nOs termos, um por um. Vamos traduzir as palavras dif\xedceis. Posterior \xe9 a lei que veio depois do fato. Agente \xe9 a pessoa que praticou a conduta. Favorecer \xe9 melhorar a situa\xe7\xe3o dela. Transitada em julgado \xe9 a decis\xe3o final, sem recurso. Execu\xe7\xe3o \xe9 o cumprimento da pena. Efeitos penais s\xe3o consequ\xeancias da condena\xe7\xe3o, como a reincid\xeancia. Juntando tudo, lei nova que ajuda alcan\xe7a o fato antigo.\\n\\nO caminho de decis\xe3o, sim ou n\xe3o. Quando cair um caso, percorra este caminho comigo. Primeira pergunta, a lei nova apagou o crime? Se sim, a puni\xe7\xe3o acaba e os efeitos penais cessam. Se n\xe3o, fa\xe7a a segunda pergunta. A lei nova favorece o agente de algum outro modo? Se sim, ela se aplica ao fato anterior. Se as duas forem n\xe3o, vale a lei antiga. Senten\xe7a final n\xe3o bloqueia a lei que ajuda.\\n\\nComparando lado a lado. Compare os dois lados para nunca confundir. De um lado, a conduta n\xe3o \xe9 mais crime. Nesse caso, para a execu\xe7\xe3o e cessam os efeitos penais. Do outro, continua crime, mas a lei melhorou. A pessoa segue condenada, pela regra melhor. Um lado apaga a puni\xe7\xe3o por completo. O outro lado s\xf3 deixa a puni\xe7\xe3o mais leve. Nos dois, a lei nova ajuda e volta no tempo.\\n\\nExemplo resolvido. Vamos resolver o caso do Carlos, passo a passo. Carlos fez em dois mil e vinte uma conduta que na \xe9poca era crime e foi condenado a cumprir pena. Em dois mil e vinte e seis, uma lei nova deixou de tratar aquela conduta como crime. Pelo artigo segundo, Carlos para de cumprir a pena, porque aquilo que ele fez n\xe3o \xe9 mais crime. Pergunta um do nosso caminho, deixou de ser crime? Sim. Ent\xe3o a execu\xe7\xe3o para e os efeitos penais cessam. Agora mude um detalhe. Se a lei de dois mil e vinte e seis s\xf3 tivesse diminu\xeddo a pena, Carlos continuaria condenado, mas cumpriria a pena nova, menor. Viu a diferen\xe7a entre apagar o crime e aliviar a pena? Nos dois casos, a lei nova ajudou e voltou no tempo.\\n\\nPegadinhas de prova. Cuidado com as trocas que a prova adora fazer. Primeira, dizer que senten\xe7a final impede a lei nova. N\xe3o impede, vale at\xe9 no transitado em julgado. Segunda, achar que s\xf3 vale para processo em andamento. Vale tamb\xe9m para quem j\xe1 cumpre pena. Terceira, confundir pena menor com apagar o crime. Pena menor mant\xe9m a condena\xe7\xe3o, crime apagado a encerra. Quarta, pensar que lei mais dura tamb\xe9m volta. Lei posterior s\xf3 volta se favorecer o agente.\\n\\nPerguntas para responder de cabe\xe7a. Agora pause na sua cabe\xe7a e responda sem olhar. Primeira, a conduta n\xe3o \xe9 mais crime, e a\xed? Resposta, para a execu\xe7\xe3o e cessam os efeitos penais. Segunda pergunta, a lei nova s\xf3 diminuiu a pena, e a\xed? Resposta, vale a pena nova, menor, para o fato antigo. Terceira, senten\xe7a final bloqueia a lei que ajuda? Resposta, n\xe3o, vale at\xe9 no transitado em julgado. Se voc\xea acertou as tr\xeas, o artigo j\xe1 \xe9 seu.\\n\\nOnde as pessoas travam. Repare onde quase todo mundo trava. Trava um, achar que lei nova n\xe3o alcan\xe7a fato antigo. Conserto, alcan\xe7a quando favorece o agente. Trava dois, confundir pena menor com fim da condena\xe7\xe3o. Conserto, pena menor continua condena\xe7\xe3o, s\xf3 mais leve. Trava tr\xeas, esquecer que os efeitos penais tamb\xe9m cessam. Conserto, a condena\xe7\xe3o tamb\xe9m perde os efeitos penais.\\n\\nEnsine de volta. Agora ensine de volta, como se explicasse para um amigo. Diga assim, lei nova que ajuda volta no tempo. Se o fato deixou de ser crime, ningu\xe9m segue punido por ele. Se s\xf3 melhorou, vale a regra melhor, mesmo ap\xf3s senten\xe7a final. Se explica assim, sem ler, aprendeu de verdade.\\n\\nPara guardar. Para guardar, repita a f\xf3rmula comigo. Deixou de ser crime, puni\xe7\xe3o encerrada. Lei nova melhor, regra melhor para tr\xe1s. Senten\xe7a final n\xe3o bloqueia quem \xe9 favorecido. Lei que ajuda volta, lei que piora n\xe3o. Esse \xe9 o artigo segundo do C\xf3digo Penal. Na pr\xf3xima, a gente continua a partir daqui.",A.b4C)
A.bhA=new B.Q(0,0,0.72,"Abertura.",G.bZ,null)
A.bgD=new B.Q(0,0.72,7.17,"Uma lei criada s\xf3 para uma emerg\xeancia pode punir depois que a emerg\xeancia acabou?",G.aY,null)
A.bgr=new B.Q(0,7.17,10.47,"Hoje \xe9 o artigo terceiro do C\xf3digo Penal.",G.bZ,null)
A.bji=new B.Q(0,10.47,14.33,"A ep\xedgrafe dele \xe9 lei excepcional ou tempor\xe1ria.",C.t,null)
A.ba2=new B.Q(0,14.33,18.6,"E a resposta \xe9 sim, se o fato foi durante a vig\xeancia.",C.t,null)
A.beQ=new B.Q(1,18.6,20.24,"Uma cena da vida real.",G.aY,null)
A.bg_=new B.Q(1,20.24,24.13,"Imagine uma calamidade atingindo uma cidade inteira.",C.t,null)
A.b8W=new B.Q(1,24.13,28.09,"Surge ent\xe3o uma lei tempor\xe1ria punindo certa conduta.",C.t,null)
A.bfC=new B.Q(1,28.09,31.53,"Uma pessoa pratica essa conduta na calamidade.",C.t,null)
A.b9k=new B.Q(1,31.53,35.93,"Depois, a calamidade passa e a lei tempor\xe1ria chega ao fim.",C.t,null)
A.b9s=new B.Q(1,35.93,39.6,"S\xf3 ent\xe3o o caso dessa pessoa chega ao julgamento.",C.t,null)
A.biz=new B.Q(1,39.6,42.36,"Ela escapa s\xf3 porque a lei j\xe1 acabou?",C.t,null)
A.bdW=new B.Q(2,42.36,43.5,"Texto oficial.",G.aY,null)
A.bbw=new B.Q(2,43.5,47.39,y.W,I.iN,null)
A.b9W=new B.Q(2,47.39,57.46,"A lei excepcional ou tempor\xe1ria, embora decorrido o per\xedodo de sua dura\xe7\xe3o ou cessadas as circunst\xe2ncias que a determinaram,",I.iN,null)
A.beo=new B.Q(2,57.46,61.44,"aplica-se ao fato praticado durante sua vig\xeancia.",C.t,null)
A.bj5=new B.Q(2,61.44,65.5,"\xc9 uma frase s\xf3, mas ela carrega uma regra inteira.",C.t,null)
A.bd7=new B.Q(2,65.5,68.26,"O ponto decisivo \xe9 a data do fato.",C.t,null)
A.bi0=new B.Q(2,68.26,69.81,"Guarde tr\xeas ideias.",C.t,null)
A.bhF=new B.Q(2,69.81,70.94,"Lei que acaba.",G.ep,null)
A.be_=new B.Q(2,70.94,72.89,"Fato durante a vig\xeancia.",G.ep,null)
A.bfR=new B.Q(2,72.89,74.76,"Aplica\xe7\xe3o mesmo depois.",G.ep,null)
A.bgU=new B.Q(3,74.76,77.6,"A ideia central, em linguagem simples.",G.aY,null)
A.b9i=new B.Q(3,77.6,80.59,"Em palavras bem simples, funciona assim.",C.t,null)
A.biG=new B.Q(3,80.59,84.4,"Algumas leis nascem com data ou motivo para acabar.",C.t,null)
A.bdk=new B.Q(3,84.4,88.22,"Mesmo depois do fim, elas alcan\xe7am o passado delas.",C.t,null)
A.b8b=new B.Q(3,88.22,93,"Quem praticou o fato enquanto a lei valia responde por essa lei.",C.t,null)
A.baK=new B.Q(3,93,96.44,"N\xe3o importa se o julgamento vem depois do fim.",C.t,null)
A.biy=new B.Q(3,96.44,101,"O que manda \xe9 o momento do fato, n\xe3o o momento do julgamento.",C.t,null)
A.bcg=new B.Q(4,101,102.89,"Uma analogia do dia a dia.",G.aY,null)
A.bcK=new B.Q(4,102.89,106.39,"Pense numa rua interditada durante uma enchente.",C.t,null)
A.bf7=new B.Q(4,106.39,109.45,"A placa avisa que ningu\xe9m pode atravessar.",C.t,null)
A.beE=new B.Q(4,109.45,113.24,"Um motorista ignora a placa e atravessa mesmo assim.",C.t,null)
A.b8K=new B.Q(4,113.24,116.22,"Dias depois, a \xe1gua baixa e a rua reabre.",C.t,null)
A.bhv=new B.Q(4,116.22,119.94,"A multa chega na casa dele s\xf3 depois da reabertura.",C.t,null)
A.bgi=new B.Q(4,119.94,123.73,"Seria estranho ele dizer que a interdi\xe7\xe3o j\xe1 acabou.",C.t,null)
A.b9_=new B.Q(4,123.73,128.24,"A infra\xe7\xe3o aconteceu durante a interdi\xe7\xe3o, e \xe9 isso que conta.",C.t,null)
A.bdx=new B.Q(4,128.24,132.32,"Com a lei excepcional ou tempor\xe1ria, a l\xf3gica \xe9 a mesma.",C.t,null)
A.beu=new B.Q(5,132.32,134.52,"Desmontando a lei que acaba.",G.aY,null)
A.b9x=new B.Q(5,134.52,137.81,"Agora vamos separar as pe\xe7as desse artigo.",C.t,null)
A.bjc=new B.Q(5,137.81,140.32,"Primeira pe\xe7a, a lei tempor\xe1ria.",C.t,null)
A.b9e=new B.Q(5,140.32,144.01,"Ela j\xe1 nasce com um per\xedodo de dura\xe7\xe3o marcado.",C.t,null)
A.bbJ=new B.Q(5,144.01,147.77,"Passou o per\xedodo, ela n\xe3o vale para fatos novos.",C.t,null)
A.bd3=new B.Q(5,147.77,150.28,"Segunda pe\xe7a, a lei excepcional.",C.t,null)
A.bcv=new B.Q(5,150.28,153.89,"Ela nasce de uma circunst\xe2ncia fora do normal.",C.t,null)
A.beT=new B.Q(5,153.89,158.52,"Quando essa circunst\xe2ncia cessa, ela tamb\xe9m deixa de valer.",C.t,null)
A.bcs=new B.Q(5,158.52,161.73,"Terceira pe\xe7a, a regra que junta as duas.",C.t,null)
A.bc6=new B.Q(5,161.73,166.75,"Mesmo depois do fim, a lei continua se aplicando ao fato antigo.",C.t,null)
A.b9a=new B.Q(5,166.75,170.6,"Mas s\xf3 ao fato praticado durante a vig\xeancia dela.",C.t,null)
A.bbg=new B.Q(5,170.6,174.36,"Fato depois do fim n\xe3o \xe9 alcan\xe7ado por essa lei.",C.t,null)
A.bdR=new B.Q(6,174.36,176.06,"Os termos, um por um.",G.aY,null)
A.bcP=new B.Q(6,176.06,178.98,"Vamos traduzir as palavras dif\xedceis.",C.t,null)
A.bfW=new B.Q(6,178.98,182.95,"Tempor\xe1ria \xe9 a lei com prazo de dura\xe7\xe3o definido.",C.t,null)
A.biX=new B.Q(6,182.95,187.81,"Excepcional \xe9 a lei criada para uma situa\xe7\xe3o fora do normal.",C.t,null)
A.bdn=new B.Q(6,187.81,191.62,"Vig\xeancia \xe9 o per\xedodo em que a lei est\xe1 valendo.",C.t,null)
A.beI=new B.Q(6,191.62,195.91,"Decorrido \xe9 prazo passado, cessadas \xe9 motivo acabado.",C.t,null)
A.bei=new B.Q(6,195.91,200.45,"Circunst\xe2ncias que a determinaram s\xe3o os motivos da lei.",C.t,null)
A.bh6=new B.Q(6,200.45,206.28,"Juntando tudo, a lei acaba, mas o fato do tempo dela continua alcan\xe7ado.",C.t,null)
A.bdT=new B.Q(7,206.28,208.78,"O caminho de decis\xe3o, sim ou n\xe3o.",G.aY,null)
A.bi7=new B.Q(7,208.78,212.57,y.p,C.t,null)
A.baS=new B.Q(7,212.57,216.74,"Primeira pergunta, a lei era excepcional ou tempor\xe1ria?",C.t,null)
A.bb3=new B.Q(7,216.74,220.61,"Se a resposta for n\xe3o, este artigo n\xe3o \xe9 o caminho.",C.t,null)
A.bf8=new B.Q(7,220.61,224.17,y.e,C.t,null)
A.ba_=new B.Q(7,224.17,227.96,"O fato foi praticado durante a vig\xeancia dessa lei?",C.t,null)
A.bcL=new B.Q(7,227.96,231.97,"Se a resposta for n\xe3o, ela n\xe3o se aplica a esse fato.",C.t,null)
A.bbA=new B.Q(7,231.97,235.99,"Se forem dois sim, ela se aplica mesmo depois do fim.",C.t,null)
A.bc9=new B.Q(7,235.99,240.16,y.n,C.t,null)
A.baC=new B.Q(8,240.16,241.95,"Comparando lado a lado.",G.aY,null)
A.biS=new B.Q(8,241.95,245.31,"Compare os dois tipos para nunca confundir.",C.t,null)
A.bbK=new B.Q(8,245.31,250.22,"De um lado, a lei tempor\xe1ria, que acaba quando o prazo termina.",C.t,null)
A.bge=new B.Q(8,250.22,255.91,"Do outro lado, a lei excepcional, que acaba quando a circunst\xe2ncia cessa.",C.t,null)
A.b8V=new B.Q(8,255.91,258.01,"Uma olha para o calend\xe1rio.",C.t,null)
A.bdr=new B.Q(8,258.01,261.6,"A outra olha para a situa\xe7\xe3o que a fez nascer.",C.t,null)
A.bgQ=new B.Q(8,261.6,265.42,"O fim de cada uma acontece de um jeito diferente.",C.t,null)
A.bjq=new B.Q(8,265.42,269.71,"Mas a consequ\xeancia para o fato antigo \xe9 igual nas duas.",C.t,null)
A.bdS=new B.Q(8,269.71,273.76,"Quem agiu durante a vig\xeancia responde depois do fim.",C.t,null)
A.bed=new B.Q(9,273.76,275.14,"Exemplo resolvido.",G.aY,null)
A.bad=new B.Q(9,275.14,278.28,y.I,C.t,null)
A.beG=new B.Q(9,278.28,280.58,"Regra s\xf3 durante a emerg\xeancia.",C.t,null)
A.bb9=new B.Q(9,280.58,285.33,"Durante uma calamidade, uma lei tempor\xe1ria pune certa conduta.",C.t,null)
A.b8i=new B.Q(9,285.33,293.69,"Quem a pratica naquele per\xedodo responde por ela mesmo se o julgamento ocorrer depois que a calamidade acabou.",C.t,null)
A.b8I=new B.Q(9,293.69,296.68,"Pergunta um, a lei era tempor\xe1ria? Sim.",C.t,null)
A.bi3=new B.Q(9,296.68,300.51,"Pergunta dois, o fato foi durante a vig\xeancia? Sim.",C.t,null)
A.bfs=new B.Q(9,300.51,305.11,"Ent\xe3o a lei se aplica, mesmo com o julgamento depois do fim.",C.t,null)
A.b8m=new B.Q(9,305.11,307.1,"Agora o exemplo contr\xe1rio.",C.t,null)
A.beZ=new B.Q(9,307.1,310.63,"Outra pessoa faz o mesmo depois da calamidade.",C.t,null)
A.bju=new B.Q(9,310.63,314.54,"Nesse caso, a lei tempor\xe1ria j\xe1 n\xe3o estava valendo.",C.t,null)
A.bbH=new B.Q(9,314.54,317.68,"Logo, ela n\xe3o se aplica a esse fato novo.",C.t,null)
A.b9Y=new B.Q(10,317.68,319.16,"Pegadinhas de prova.",G.aY,null)
A.bdD=new B.Q(10,319.16,322.56,y.N,C.t,null)
A.bcQ=new B.Q(10,322.56,327.22,"Primeira pegadinha, dizer que o fim da lei apaga o fato antigo.",C.t,null)
A.bdb=new B.Q(10,327.22,330.55,"N\xe3o apaga, ela se aplica ao fato da vig\xeancia.",C.t,null)
A.bfL=new B.Q(10,330.55,335.36,"Segunda pegadinha, trocar a data do fato pela data do julgamento.",C.t,null)
A.bfT=new B.Q(10,335.36,338.46,"O que conta \xe9 quando o fato foi praticado.",C.t,null)
A.bcH=new B.Q(10,338.46,342.68,"Terceira pegadinha, confundir tempor\xe1ria com excepcional.",C.t,null)
A.b90=new B.Q(10,342.68,347.04,"Tempor\xe1ria tem prazo, excepcional depende da circunst\xe2ncia.",C.t,null)
A.biU=new B.Q(10,347.04,351.56,"Quarta pegadinha, aplicar a lei a fato posterior ao fim dela.",C.t,null)
A.bjs=new B.Q(10,351.56,355.92,"Depois do fim, ela s\xf3 alcan\xe7a quem agiu durante a vig\xeancia.",C.t,null)
A.bgw=new B.Q(11,355.92,358.79,"Perguntas para responder de cabe\xe7a.",G.aY,null)
A.bbs=new B.Q(11,358.79,362.64,y.g,C.t,null)
A.baD=new B.Q(11,362.64,367.97,"Primeira pergunta, a lei acabou e o fato foi durante ela. Aplica?",C.t,null)
A.bdC=new B.Q(11,367.97,371.98,"Resposta, sim, ela se aplica ao fato da vig\xeancia.",C.t,null)
A.biw=new B.Q(11,371.98,376.49,"Segunda pergunta, e se o fato foi depois do fim da lei?",C.t,null)
A.bf9=new B.Q(11,376.49,381.66,"Resposta, n\xe3o, essa lei n\xe3o alcan\xe7a fato posterior ao fim dela.",C.t,null)
A.bfS=new B.Q(11,381.66,386.57,"Terceira pergunta, o que separa a tempor\xe1ria da excepcional?",C.t,null)
A.baU=new B.Q(11,386.57,392.56,"Resposta, a tempor\xe1ria tem prazo, a excepcional depende da circunst\xe2ncia.",C.t,null)
A.bhn=new B.Q(11,392.56,396.08,y.q,C.t,null)
A.bh1=new B.Q(12,396.08,397.89,"Onde as pessoas travam.",G.aY,null)
A.bco=new B.Q(12,397.89,400.64,"Repare onde quase todo mundo trava.",C.t,null)
A.b9m=new B.Q(12,400.64,405.36,"Trava um, achar que lei que acabou n\xe3o serve para mais nada.",C.t,null)
A.bgA=new B.Q(12,405.36,409.92,"Conserto, n\xe3o vale para fato novo, mas vale para o antigo.",C.t,null)
A.bax=new B.Q(12,409.92,413.62,"Trava dois, olhar s\xf3 para a data do julgamento.",C.t,null)
A.biV=new B.Q(12,413.62,418.57,"Conserto, volte sempre para a data em que o fato foi praticado.",C.t,null)
A.bi1=new B.Q(12,418.57,422.11,"Trava tr\xeas, misturar prazo com circunst\xe2ncia.",C.t,null)
A.b7X=new B.Q(12,422.11,426.28,"Conserto, calend\xe1rio de um lado, emerg\xeancia do outro.",C.t,null)
A.bc1=new B.Q(13,426.28,427.44,"Ensine de volta.",G.aY,null)
A.bfw=new B.Q(13,427.44,431.51,y.r,C.t,null)
A.bj7=new B.Q(13,431.51,434.77,"Diga assim, tem lei que j\xe1 nasce para acabar.",C.t,null)
A.bc4=new B.Q(13,434.77,439.49,"Mesmo assim, quem descumpriu enquanto ela valia responde por ela.",C.t,null)
A.bdH=new B.Q(13,439.49,443.78,"O julgamento pode vir depois, o que conta \xe9 a data do fato.",C.t,null)
A.baL=new B.Q(13,443.78,448.64,y.k,C.t,null)
A.bim=new B.Q(14,448.64,449.61,"Para guardar.",G.aY,null)
A.bft=new B.Q(14,449.61,452.44,"Para guardar, repita a f\xf3rmula comigo.",G.bZ,null)
A.ba1=new B.Q(14,452.44,456.53,"Lei tempor\xe1ria ou excepcional, fato durante a vig\xeancia.",G.bZ,null)
A.bgI=new B.Q(14,456.53,459.14,"Mesmo depois do fim, ela se aplica.",G.bZ,null)
A.bhm=new B.Q(14,459.14,461.82,"Fato depois do fim, ela n\xe3o alcan\xe7a.",G.bZ,null)
A.bg7=new B.Q(14,461.82,464.95,"A data do fato manda, n\xe3o a do julgamento.",G.bZ,null)
A.bhh=new B.Q(14,464.95,468,"Esse \xe9 o artigo terceiro do C\xf3digo Penal.",G.bZ,null)
A.bcI=new B.Q(14,468,471.3,y.i,G.bZ,null)
A.c8N=w([A.bhA,A.bgD,A.bgr,A.bji,A.ba2,A.beQ,A.bg_,A.b8W,A.bfC,A.b9k,A.b9s,A.biz,A.bdW,A.bbw,A.b9W,A.beo,A.bj5,A.bd7,A.bi0,A.bhF,A.be_,A.bfR,A.bgU,A.b9i,A.biG,A.bdk,A.b8b,A.baK,A.biy,A.bcg,A.bcK,A.bf7,A.beE,A.b8K,A.bhv,A.bgi,A.b9_,A.bdx,A.beu,A.b9x,A.bjc,A.b9e,A.bbJ,A.bd3,A.bcv,A.beT,A.bcs,A.bc6,A.b9a,A.bbg,A.bdR,A.bcP,A.bfW,A.biX,A.bdn,A.beI,A.bei,A.bh6,A.bdT,A.bi7,A.baS,A.bb3,A.bf8,A.ba_,A.bcL,A.bbA,A.bc9,A.baC,A.biS,A.bbK,A.bge,A.b8V,A.bdr,A.bgQ,A.bjq,A.bdS,A.bed,A.bad,A.beG,A.bb9,A.b8i,A.b8I,A.bi3,A.bfs,A.b8m,A.beZ,A.bju,A.bbH,A.b9Y,A.bdD,A.bcQ,A.bdb,A.bfL,A.bfT,A.bcH,A.b90,A.biU,A.bjs,A.bgw,A.bbs,A.baD,A.bdC,A.biw,A.bf9,A.bfS,A.baU,A.bhn,A.bh1,A.bco,A.b9m,A.bgA,A.bax,A.biV,A.bi1,A.b7X,A.bc1,A.bfw,A.bj7,A.bc4,A.bdH,A.baL,A.bim,A.bft,A.ba1,A.bgI,A.bhm,A.bg7,A.bhh,A.bcI],x.I)
A.bYu=w(["","Como acaba","Fato praticado durante a vig\xeancia"],x.s)
A.c6o=w(["Lei tempor\xe1ria","Passado o per\xedodo de dura\xe7\xe3o","A lei se aplica, mesmo depois do fim"],x.s)
A.cC3=w(["Lei excepcional","Cessadas as circunst\xe2ncias que a determinaram","A lei se aplica, mesmo depois do fim"],x.s)
A.cHj=w([A.c6o,A.cC3],x.E)
A.dLR=new H.oo("Artigo 3\xba do CP, os dois tipos de lei que acaba",A.bYu,A.cHj)
A.cX8=new D.dv([8,A.dLR],x.V)
A.ciK=w(["A lei tempor\xe1ria acabou e o fato foi durante a vig\xeancia dela. Ela ainda se aplica?","E se o fato foi praticado depois do fim da lei?","O que separa a lei tempor\xe1ria da lei excepcional?","A data do julgamento muda a aplica\xe7\xe3o da lei?","O fim da lei apaga a puni\xe7\xe3o de quem agiu durante a vig\xeancia?"],x.s)
A.cNv=w(["Sim. O artigo terceiro manda aplicar a lei excepcional ou tempor\xe1ria ao fato praticado durante sua vig\xeancia, mesmo depois do fim dela.","N\xe3o. Depois do fim, a lei s\xf3 alcan\xe7a quem agiu durante a vig\xeancia. Fato posterior n\xe3o \xe9 alcan\xe7ado por ela.","A tempor\xe1ria tem per\xedodo de dura\xe7\xe3o marcado e acaba quando o prazo passa. A excepcional nasce de uma circunst\xe2ncia fora do normal e acaba quando ela cessa.","N\xe3o. O julgamento pode ocorrer depois que a lei acabou. O que conta \xe9 o fato ter sido praticado enquanto ela valia.","N\xe3o apaga. Ela deixa de valer para fatos novos, mas continua valendo para o fato antigo, praticado na vig\xeancia dela."],x.s)
A.dN0=new H.hL("Lei tempor\xe1ria","Lei que j\xe1 nasce com per\xedodo de dura\xe7\xe3o definido. Passado esse per\xedodo, ela deixa de valer para fatos novos, mas continua alcan\xe7ando o fato praticado durante a vig\xeancia.")
A.dNb=new H.hL("Lei excepcional","Lei criada para uma circunst\xe2ncia fora do normal, como uma calamidade. Quando essa circunst\xe2ncia cessa, ela deixa de valer para fatos novos.")
A.dMV=new H.hL("Vig\xeancia","O per\xedodo em que a lei est\xe1 valendo. \xc9 dentro desse per\xedodo que o fato precisa ter sido praticado para a lei se aplicar depois do fim.")
A.dMQ=new H.hL("Circunst\xe2ncias que a determinaram","Os motivos fora do normal que fizeram a lei excepcional nascer. Cessadas quer dizer que esses motivos acabaram.")
A.dN5=new H.hL("Fato praticado durante a vig\xeancia","Aquilo que a pessoa fez enquanto a lei ainda valia. \xc9 essa data que decide a aplica\xe7\xe3o, e n\xe3o a data do julgamento.")
A.dN1=new H.hL("Ultratividade","O nome que se d\xe1 a esse efeito do artigo terceiro. A lei j\xe1 acabou, mas continua se aplicando ao fato do tempo em que ela valia.")
A.cur=w([A.dN0,A.dNb,A.dMV,A.dMQ,A.dN5,A.dN1],x.R)
A.b4D=new H.Ch("Lei tempor\xe1ria ou excepcional continua valendo para o fato do seu tempo","A lei excepcional ou tempor\xe1ria se aplica ao fato praticado durante sua vig\xeancia, mesmo depois de passado o prazo ou cessadas as circunst\xe2ncias que a criaram.","\xc9 a ultratividade: a lei feita para um per\xedodo ou uma emerg\xeancia n\xe3o perde for\xe7a sobre os fatos daquele per\xedodo. Sem isso, bastaria esperar a lei expirar para escapar da puni\xe7\xe3o, e a norma emergencial nasceria fraca. \xc9 exce\xe7\xe3o \xe0 retroatividade ben\xe9fica do art. 2\xba.",A.ciK,A.cNv,"Calend\xe1rio de um lado, emerg\xeancia do outro. Nos dois casos, quem praticou o fato durante a vig\xeancia responde pela lei mesmo depois do fim dela.","Lei tempor\xe1ria ou excepcional + fato na vig\xeancia = lei se aplica\nFato depois do fim = lei n\xe3o alcan\xe7a","A lei tempor\xe1ria ou excepcional continua valendo para o fato praticado enquanto ela existia, mesmo com julgamento depois do fim.",L.ab0,A.cur,"Regra s\xf3 durante a emerg\xeancia","Durante uma calamidade, uma lei tempor\xe1ria pune certa conduta. Quem a pratica naquele per\xedodo responde por ela mesmo se o julgamento ocorrer depois que a calamidade acabou.")
A.aCn=new E.G_("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/lei-seca/cp-artigo-3-droll-barge.mp3",A.c8N,A.cX8,"Abertura. Uma lei criada s\xf3 para uma emerg\xeancia pode punir depois que a emerg\xeancia acabou? Hoje \xe9 o artigo terceiro do C\xf3digo Penal. A ep\xedgrafe dele \xe9 lei excepcional ou tempor\xe1ria. E a resposta \xe9 sim, se o fato foi durante a vig\xeancia.\\n\\nUma cena da vida real. Imagine uma calamidade atingindo uma cidade inteira. Surge ent\xe3o uma lei tempor\xe1ria punindo certa conduta. Uma pessoa pratica essa conduta na calamidade. Depois, a calamidade passa e a lei tempor\xe1ria chega ao fim. S\xf3 ent\xe3o o caso dessa pessoa chega ao julgamento. Ela escapa s\xf3 porque a lei j\xe1 acabou?\\n\\nTexto oficial. Leia comigo o texto da lei, palavra por palavra. A lei excepcional ou tempor\xe1ria, embora decorrido o per\xedodo de sua dura\xe7\xe3o ou cessadas as circunst\xe2ncias que a determinaram, aplica-se ao fato praticado durante sua vig\xeancia. \xc9 uma frase s\xf3, mas ela carrega uma regra inteira. O ponto decisivo \xe9 a data do fato. Guarde tr\xeas ideias. Lei que acaba. Fato durante a vig\xeancia. Aplica\xe7\xe3o mesmo depois.\\n\\nA ideia central, em linguagem simples. Em palavras bem simples, funciona assim. Algumas leis nascem com data ou motivo para acabar. Mesmo depois do fim, elas alcan\xe7am o passado delas. Quem praticou o fato enquanto a lei valia responde por essa lei. N\xe3o importa se o julgamento vem depois do fim. O que manda \xe9 o momento do fato, n\xe3o o momento do julgamento.\\n\\nUma analogia do dia a dia. Pense numa rua interditada durante uma enchente. A placa avisa que ningu\xe9m pode atravessar. Um motorista ignora a placa e atravessa mesmo assim. Dias depois, a \xe1gua baixa e a rua reabre. A multa chega na casa dele s\xf3 depois da reabertura. Seria estranho ele dizer que a interdi\xe7\xe3o j\xe1 acabou. A infra\xe7\xe3o aconteceu durante a interdi\xe7\xe3o, e \xe9 isso que conta. Com a lei excepcional ou tempor\xe1ria, a l\xf3gica \xe9 a mesma.\\n\\nDesmontando a lei que acaba. Agora vamos separar as pe\xe7as desse artigo. Primeira pe\xe7a, a lei tempor\xe1ria. Ela j\xe1 nasce com um per\xedodo de dura\xe7\xe3o marcado. Passou o per\xedodo, ela n\xe3o vale para fatos novos. Segunda pe\xe7a, a lei excepcional. Ela nasce de uma circunst\xe2ncia fora do normal. Quando essa circunst\xe2ncia cessa, ela tamb\xe9m deixa de valer. Terceira pe\xe7a, a regra que junta as duas. Mesmo depois do fim, a lei continua se aplicando ao fato antigo. Mas s\xf3 ao fato praticado durante a vig\xeancia dela. Fato depois do fim n\xe3o \xe9 alcan\xe7ado por essa lei.\\n\\nOs termos, um por um. Vamos traduzir as palavras dif\xedceis. Tempor\xe1ria \xe9 a lei com prazo de dura\xe7\xe3o definido. Excepcional \xe9 a lei criada para uma situa\xe7\xe3o fora do normal. Vig\xeancia \xe9 o per\xedodo em que a lei est\xe1 valendo. Decorrido \xe9 prazo passado, cessadas \xe9 motivo acabado. Circunst\xe2ncias que a determinaram s\xe3o os motivos da lei. Juntando tudo, a lei acaba, mas o fato do tempo dela continua alcan\xe7ado.\\n\\nO caminho de decis\xe3o, sim ou n\xe3o. Quando cair um caso, percorra este caminho comigo. Primeira pergunta, a lei era excepcional ou tempor\xe1ria? Se a resposta for n\xe3o, este artigo n\xe3o \xe9 o caminho. Se a resposta for sim, fa\xe7a a segunda pergunta. O fato foi praticado durante a vig\xeancia dessa lei? Se a resposta for n\xe3o, ela n\xe3o se aplica a esse fato. Se forem dois sim, ela se aplica mesmo depois do fim. Duas perguntas, nessa ordem, resolvem o artigo inteiro.\\n\\nComparando lado a lado. Compare os dois tipos para nunca confundir. De um lado, a lei tempor\xe1ria, que acaba quando o prazo termina. Do outro lado, a lei excepcional, que acaba quando a circunst\xe2ncia cessa. Uma olha para o calend\xe1rio. A outra olha para a situa\xe7\xe3o que a fez nascer. O fim de cada uma acontece de um jeito diferente. Mas a consequ\xeancia para o fato antigo \xe9 igual nas duas. Quem agiu durante a vig\xeancia responde depois do fim.\\n\\nExemplo resolvido. Vamos resolver um exemplo, passo a passo. Regra s\xf3 durante a emerg\xeancia. Durante uma calamidade, uma lei tempor\xe1ria pune certa conduta. Quem a pratica naquele per\xedodo responde por ela mesmo se o julgamento ocorrer depois que a calamidade acabou. Pergunta um, a lei era tempor\xe1ria? Sim. Pergunta dois, o fato foi durante a vig\xeancia? Sim. Ent\xe3o a lei se aplica, mesmo com o julgamento depois do fim. Agora o exemplo contr\xe1rio. Outra pessoa faz o mesmo depois da calamidade. Nesse caso, a lei tempor\xe1ria j\xe1 n\xe3o estava valendo. Logo, ela n\xe3o se aplica a esse fato novo.\\n\\nPegadinhas de prova. Cuidado com as trocas que a prova adora fazer. Primeira pegadinha, dizer que o fim da lei apaga o fato antigo. N\xe3o apaga, ela se aplica ao fato da vig\xeancia. Segunda pegadinha, trocar a data do fato pela data do julgamento. O que conta \xe9 quando o fato foi praticado. Terceira pegadinha, confundir tempor\xe1ria com excepcional. Tempor\xe1ria tem prazo, excepcional depende da circunst\xe2ncia. Quarta pegadinha, aplicar a lei a fato posterior ao fim dela. Depois do fim, ela s\xf3 alcan\xe7a quem agiu durante a vig\xeancia.\\n\\nPerguntas para responder de cabe\xe7a. Agora pause na sua cabe\xe7a e responda sem olhar. Primeira pergunta, a lei acabou e o fato foi durante ela. Aplica? Resposta, sim, ela se aplica ao fato da vig\xeancia. Segunda pergunta, e se o fato foi depois do fim da lei? Resposta, n\xe3o, essa lei n\xe3o alcan\xe7a fato posterior ao fim dela. Terceira pergunta, o que separa a tempor\xe1ria da excepcional? Resposta, a tempor\xe1ria tem prazo, a excepcional depende da circunst\xe2ncia. Se voc\xea acertou as tr\xeas, o artigo j\xe1 \xe9 seu.\\n\\nOnde as pessoas travam. Repare onde quase todo mundo trava. Trava um, achar que lei que acabou n\xe3o serve para mais nada. Conserto, n\xe3o vale para fato novo, mas vale para o antigo. Trava dois, olhar s\xf3 para a data do julgamento. Conserto, volte sempre para a data em que o fato foi praticado. Trava tr\xeas, misturar prazo com circunst\xe2ncia. Conserto, calend\xe1rio de um lado, emerg\xeancia do outro.\\n\\nEnsine de volta. Agora ensine de volta, como se explicasse para um amigo. Diga assim, tem lei que j\xe1 nasce para acabar. Mesmo assim, quem descumpriu enquanto ela valia responde por ela. O julgamento pode vir depois, o que conta \xe9 a data do fato. Se voc\xea consegue explicar assim, sem ler, voc\xea aprendeu de verdade.\\n\\nPara guardar. Para guardar, repita a f\xf3rmula comigo. Lei tempor\xe1ria ou excepcional, fato durante a vig\xeancia. Mesmo depois do fim, ela se aplica. Fato depois do fim, ela n\xe3o alcan\xe7a. A data do fato manda, n\xe3o a do julgamento. Esse \xe9 o artigo terceiro do C\xf3digo Penal. Na pr\xf3xima, a gente continua a partir daqui.",A.b4D)
A.beN=new B.Q(0,0.64,5.76,"Se o disparo \xe9 hoje e a morte s\xf3 vem dias depois, qual \xe9 o dia do crime?",G.aY,null)
A.bfz=new B.Q(0,5.76,8.53,"Hoje \xe9 o artigo quarto do C\xf3digo Penal.",G.bZ,null)
A.bee=new B.Q(0,8.53,11.73,"A ep\xedgrafe dele \xe9 bem direta, tempo do crime.",C.t,null)
A.b9n=new B.Q(0,11.73,15.92,"Ele marca no calend\xe1rio o momento que a lei vai considerar.",C.t,null)
A.bgJ=new B.Q(1,15.92,17.59,"Uma cena da vida real.",G.aY,null)
A.bgp=new B.Q(1,17.59,21.93,"Imagine uma pessoa que atira em outra numa segunda-feira.",C.t,null)
A.bdh=new B.Q(1,21.93,26.11,"A v\xedtima fica internada, lutando pela vida no hospital.",C.t,null)
A.bgu=new B.Q(1,26.11,29.91,"S\xf3 na sexta-feira, infelizmente, ela vem a morrer.",C.t,null)
A.bj9=new B.Q(1,29.91,33.56,"A\xed vem a pergunta que parece simples, mas n\xe3o \xe9.",C.t,null)
A.biI=new B.Q(1,33.56,38.42,"O crime aconteceu na segunda, no disparo, ou na sexta, na morte?",C.t,null)
A.bgk=new B.Q(1,38.42,43.44,"Guarde essa cena, porque o artigo quarto responde exatamente isso.",C.t,null)
A.ba5=new B.Q(2,43.44,44.61,"Texto oficial.",G.aY,null)
A.bhY=new B.Q(2,44.61,48.62,y.W,I.iN,null)
A.bfy=new B.Q(2,48.62,53.71,"Considera-se praticado o crime no momento da a\xe7\xe3o ou omiss\xe3o,",I.iN,null)
A.bck=new B.Q(2,53.71,57.39,"ainda que outro seja o momento do resultado.",C.t,null)
A.b8F=new B.Q(2,57.39,59.56,"\xc9 uma frase s\xf3, bem curta.",C.t,null)
A.bf2=new B.Q(2,59.56,63.99,"Mas ela escolhe um lado, e escolhe sem deixar d\xfavida.",C.t,null)
A.bgq=new B.Q(2,63.99,65.74,"Guarde tr\xeas palavras.",C.t,null)
A.ber=new B.Q(2,65.74,67.08,"Momento da a\xe7\xe3o.",G.ep,null)
A.bfY=new B.Q(2,67.08,68.67,"Momento da omiss\xe3o.",G.ep,null)
A.b98=new B.Q(2,68.67,70.84,"Resultado depois n\xe3o muda.",G.ep,null)
A.beU=new B.Q(3,70.84,73.64,"A ideia central, em linguagem simples.",G.aY,null)
A.bhD=new B.Q(3,73.64,76.58,"Em palavras bem simples, funciona assim.",C.t,null)
A.bb4=new B.Q(3,76.58,79.96,"O crime \xe9 contado no dia em que a pessoa agiu.",C.t,null)
A.b8U=new B.Q(3,79.96,83.28,"Ou no dia em que ela deveria agir e n\xe3o agiu.",C.t,null)
A.bcO=new B.Q(3,83.28,87.54,"Se o resultado s\xf3 aparece depois, isso n\xe3o empurra a data.",C.t,null)
A.b9L=new B.Q(3,87.54,91.52,"A data do crime fica presa ao comportamento da pessoa.",C.t,null)
A.be8=new B.Q(3,91.52,94.68,"Resultado tardio n\xe3o muda o tempo do crime.",C.t,null)
A.bau=new B.Q(4,94.68,96.65,"Uma analogia do dia a dia.",G.aY,null)
A.biN=new B.Q(4,96.65,99.46,"Pense numa carta colocada no correio.",C.t,null)
A.biY=new B.Q(4,99.46,103.72,"Voc\xea escreve, fecha o envelope e posta na segunda-feira.",C.t,null)
A.bc_=new B.Q(4,103.72,107.51,"A carta s\xf3 chega na casa da pessoa na sexta-feira.",C.t,null)
A.bj6=new B.Q(4,107.51,112.15,"Se algu\xe9m perguntar quando voc\xea enviou, a resposta \xe9 segunda.",C.t,null)
A.bcJ=new B.Q(4,112.15,115.26,"A chegada tardia n\xe3o muda o dia do envio.",C.t,null)
A.bfa=new B.Q(4,115.26,117.16,"Com o crime \xe9 igualzinho.",C.t,null)
A.bgl=new B.Q(4,117.16,121.03,"Vale o dia em que a pessoa fez, ou deixou de fazer.",C.t,null)
A.bb8=new B.Q(4,121.03,124.6,"O dia em que o efeito aparece \xe9 outra hist\xf3ria.",C.t,null)
A.b8r=new B.Q(5,124.6,126.74,"Desmontando as duas metades.",G.aY,null)
A.bgZ=new B.Q(5,126.74,130.26,"Agora vamos separar as duas metades do artigo.",C.t,null)
A.b8Q=new B.Q(5,130.26,133.62,"A primeira metade aponta o momento que vale.",C.t,null)
A.bcn=new B.Q(5,133.62,136.22,"\xc9 o momento da a\xe7\xe3o ou da omiss\xe3o.",C.t,null)
A.bhX=new B.Q(5,136.22,140.19,"A\xe7\xe3o \xe9 fazer alguma coisa, como disparar ou agredir.",C.t,null)
A.beD=new B.Q(5,140.19,144.16,"Omiss\xe3o \xe9 deixar de fazer o que a lei mandava fazer.",C.t,null)
A.baj=new B.Q(5,144.16,147.22,"A segunda metade afasta o outro momento.",C.t,null)
A.bhS=new B.Q(5,147.22,150.58,"Ainda que outro seja o momento do resultado.",C.t,null)
A.bjv=new B.Q(5,150.58,154.33,"Resultado \xe9 o efeito, como a morte ou o preju\xedzo.",C.t,null)
A.bcM=new B.Q(5,154.33,157.92,"Mesmo que ele venha dias, meses ou anos depois.",C.t,null)
A.b92=new B.Q(5,157.92,160.75,"Quem manda na data \xe9 o comportamento.",C.t,null)
A.bej=new B.Q(5,160.75,163.88,"O resultado, sozinho, n\xe3o muda essa data.",C.t,null)
A.bb0=new B.Q(6,163.88,165.62,"Os termos, um por um.",G.aY,null)
A.bjo=new B.Q(6,165.62,168.59,"Vamos traduzir as palavras dif\xedceis.",C.t,null)
A.bhL=new B.Q(6,168.59,173.14,"A\xe7\xe3o \xe9 o comportamento de fazer, de agir no mundo real.",C.t,null)
A.bfk=new B.Q(6,173.14,177.35,"Omiss\xe3o \xe9 o comportamento de n\xe3o fazer o que devia.",C.t,null)
A.bgS=new B.Q(6,177.35,182.06,"Resultado \xe9 a consequ\xeancia que aparece depois da conduta.",C.t,null)
A.bb6=new B.Q(6,182.06,186.36,"Momento \xe9 o ponto no tempo, o dia e a hora marcados.",C.t,null)
A.bdV=new B.Q(6,186.36,190.74,"Praticado quer dizer realizado, cometido pela pessoa.",C.t,null)
A.biC=new B.Q(6,190.74,195.2,"Juntando tudo, a data \xe9 a da conduta, n\xe3o a do efeito.",C.t,null)
A.bhp=new B.Q(7,195.2,197.69,"O caminho de decis\xe3o, sim ou n\xe3o.",G.aY,null)
A.bcX=new B.Q(7,197.69,201.46,y.p,C.t,null)
A.bbW=new B.Q(7,201.46,205.83,"Primeira pergunta, quando a pessoa agiu ou deixou de agir?",C.t,null)
A.bgj=new B.Q(7,205.83,209.68,"Marque essa data, porque \xe9 ela que a lei considera.",C.t,null)
A.beM=new B.Q(7,209.68,213.68,"Segunda pergunta, o resultado aconteceu em outro dia?",C.t,null)
A.bdJ=new B.Q(7,213.68,217.45,"Se a resposta for sim, n\xe3o troque a data por isso.",C.t,null)
A.bj_=new B.Q(7,217.45,221.45,"Se a resposta for n\xe3o, a data continua sendo a mesma.",C.t,null)
A.b9E=new B.Q(7,221.45,225.29,"Nos dois casos, quem decide \xe9 o momento da conduta.",C.t,null)
A.bhe=new B.Q(7,225.29,229.44,y.n,C.t,null)
A.bhZ=new B.Q(8,229.44,231.26,"Comparando lado a lado.",G.aY,null)
A.bd2=new B.Q(8,231.26,234.9,"Compare os tr\xeas momentos para nunca confundir.",C.t,null)
A.b91=new B.Q(8,234.9,238.86,"De um lado, a a\xe7\xe3o, o fazer da pessoa, e ela vale.",C.t,null)
A.bfm=new B.Q(8,238.86,243.92,"Do outro lado, a omiss\xe3o, o n\xe3o fazer devido, e ela tamb\xe9m vale.",C.t,null)
A.bdg=new B.Q(8,243.92,248.12,"Bem longe dos dois, o resultado, que pode vir depois.",C.t,null)
A.beH=new B.Q(8,248.12,251.2,"A\xe7\xe3o e omiss\xe3o marcam o tempo do crime.",C.t,null)
A.biL=new B.Q(8,251.2,254.84,"O resultado apenas mostra o efeito da conduta.",C.t,null)
A.b9O=new B.Q(8,254.84,258.33,"Um lado olha para o comportamento da pessoa.",C.t,null)
A.bf6=new B.Q(8,258.33,262.52,"O outro olha para a consequ\xeancia que apareceu depois.",C.t,null)
A.bj1=new B.Q(9,262.52,263.89,"Exemplo resolvido.",G.aY,null)
A.b8E=new B.Q(9,263.89,266.93,"Vamos resolver o exemplo, passo a passo.",C.t,null)
A.b9c=new B.Q(9,266.93,270.27,"O t\xedtulo dele \xe9, disparo hoje, morte depois.",C.t,null)
A.bcE=new B.Q(9,270.27,275.06,"Uma pessoa atira em outra no \xfaltimo dia de vig\xeancia de uma lei.",C.t,null)
A.bjz=new B.Q(9,275.06,278.41,"A v\xedtima morre dias depois, j\xe1 sob lei nova.",C.t,null)
A.bfG=new B.Q(9,278.41,282.21,"Pergunta um, quando foi a a\xe7\xe3o? No dia do disparo.",C.t,null)
A.bhQ=new B.Q(9,282.21,286.84,"Pergunta dois, quando foi o resultado? Dias depois, na morte.",C.t,null)
A.bc3=new B.Q(9,286.84,290.04,"Pelo artigo quarto, vale o dia do disparo.",C.t,null)
A.bj4=new B.Q(9,290.04,292.93,"\xc9 esse dia que marca o tempo do crime.",C.t,null)
A.bbl=new B.Q(9,292.93,296.88,"A lei nova, do dia da morte, n\xe3o muda essa marca\xe7\xe3o.",C.t,null)
A.bfv=new B.Q(9,296.88,301.06,"Repare que o resultado continua importando para o caso.",C.t,null)
A.bgs=new B.Q(9,301.06,304.48,"Ele s\xf3 n\xe3o serve para trocar a data do crime.",C.t,null)
A.bcG=new B.Q(10,304.48,306.04,"Pegadinhas de prova.",G.aY,null)
A.bcx=new B.Q(10,306.04,309.63,y.N,C.t,null)
A.bbE=new B.Q(10,309.63,313.84,"Primeira pegadinha, dizer que vale o dia do resultado.",C.t,null)
A.beW=new B.Q(10,313.84,317.58,"\xc9 o contr\xe1rio, vale o dia da a\xe7\xe3o ou da omiss\xe3o.",C.t,null)
A.bdy=new B.Q(10,317.58,322.03,"Segunda pegadinha, esquecer a omiss\xe3o e falar s\xf3 da a\xe7\xe3o.",C.t,null)
A.bfc=new B.Q(10,322.03,326.55,"Quem devia agir e n\xe3o agiu tamb\xe9m tem seu momento marcado.",C.t,null)
A.biM=new B.Q(10,326.55,331.54,"Terceira pegadinha, confundir tempo do crime com lugar do crime.",C.t,null)
A.bcR=new B.Q(10,331.54,335.21,"Aqui a pergunta \xe9 quando, e n\xe3o onde aconteceu.",C.t,null)
A.b8u=new B.Q(10,335.21,339.81,"Quarta pegadinha, achar que resultado tardio apaga o crime.",C.t,null)
A.be2=new B.Q(10,339.81,343.4,"N\xe3o apaga, ele s\xf3 n\xe3o muda a data considerada.",C.t,null)
A.bii=new B.Q(11,343.4,346.02,"Perguntas para responder de cabe\xe7a.",G.aY,null)
A.bgK=new B.Q(11,346.02,349.54,y.g,C.t,null)
A.bjC=new B.Q(11,349.54,353.65,"Primeira pergunta, qual momento marca o tempo do crime?",C.t,null)
A.bcY=new B.Q(11,353.65,356.8,"Resposta, o momento da a\xe7\xe3o ou da omiss\xe3o.",C.t,null)
A.bdi=new B.Q(11,356.8,360.69,"Segunda pergunta, e se o resultado vier dias depois?",C.t,null)
A.bf1=new B.Q(11,360.69,364.36,"Resposta, a data n\xe3o muda, continua a da conduta.",C.t,null)
A.bbT=new B.Q(11,364.36,368.85,"Terceira pergunta, omiss\xe3o tamb\xe9m conta para marcar o tempo?",C.t,null)
A.bhJ=new B.Q(11,368.85,372.74,"Resposta, conta sim, est\xe1 escrita no pr\xf3prio artigo.",C.t,null)
A.bjw=new B.Q(11,372.74,375.96,y.q,C.t,null)
A.b8Z=new B.Q(12,375.96,377.63,"Onde as pessoas travam.",G.aY,null)
A.bda=new B.Q(12,377.63,380.16,"Repare onde quase todo mundo trava.",C.t,null)
A.biF=new B.Q(12,380.16,383.56,"Trava um, olhar para a morte e marcar esse dia.",C.t,null)
A.baf=new B.Q(12,383.56,387.54,"Conserto, volte para o disparo, que \xe9 a a\xe7\xe3o da pessoa.",C.t,null)
A.b87=new B.Q(12,387.54,391.17,"Trava dois, achar que omiss\xe3o n\xe3o \xe9 comportamento.",C.t,null)
A.bbn=new B.Q(12,391.17,395.73,"Conserto, n\xe3o fazer o devido tamb\xe9m \xe9 conduta, e marca o tempo.",C.t,null)
A.b8S=new B.Q(12,395.73,399.56,"Trava tr\xeas, misturar a data do crime com a do efeito.",C.t,null)
A.bi9=new B.Q(12,399.56,404.56,"Conserto, conduta de um lado, resultado do outro, cada um no seu dia.",C.t,null)
A.baZ=new B.Q(13,404.56,405.74,"Ensine de volta.",G.aY,null)
A.bbr=new B.Q(13,405.74,409.89,y.r,C.t,null)
A.bd5=new B.Q(13,409.89,414.11,"Diga com suas palavras, o crime vale pelo dia da conduta.",C.t,null)
A.bdB=new B.Q(13,414.11,418.26,"Se a pessoa agiu hoje e o efeito veio depois, fica hoje.",C.t,null)
A.bgC=new B.Q(13,418.26,422.48,"E se ela devia agir e n\xe3o agiu, vale o dia dessa omiss\xe3o.",C.t,null)
A.b8L=new B.Q(13,422.48,427.44,y.k,C.t,null)
A.ben=new B.Q(14,427.44,428.46,"Para guardar.",G.aY,null)
A.b86=new B.Q(14,428.46,431.43,"Para guardar, repita a f\xf3rmula comigo.",G.bZ,null)
A.bcZ=new B.Q(14,431.43,434.87,"A\xe7\xe3o ou omiss\xe3o, \xe9 a\xed que o crime \xe9 contado.",G.bZ,null)
A.bbb=new B.Q(14,434.87,437.76,"Resultado depois, a data n\xe3o se move.",G.bZ,null)
A.bdq=new B.Q(14,437.76,441.35,"Conduta marca o tempo, efeito n\xe3o troca o dia.",G.bZ,null)
A.bio=new B.Q(14,441.35,444.71,"Disparo hoje, morte depois, vale o disparo.",G.bZ,null)
A.beB=new B.Q(14,444.71,447.76,"Esse \xe9 o artigo quarto do C\xf3digo Penal.",G.bZ,null)
A.beL=new B.Q(14,447.76,451.22,y.i,G.bZ,null)
A.cdG=w([A.a0d,A.beN,A.bfz,A.bee,A.b9n,A.bgJ,A.bgp,A.bdh,A.bgu,A.bj9,A.biI,A.bgk,A.ba5,A.bhY,A.bfy,A.bck,A.b8F,A.bf2,A.bgq,A.ber,A.bfY,A.b98,A.beU,A.bhD,A.bb4,A.b8U,A.bcO,A.b9L,A.be8,A.bau,A.biN,A.biY,A.bc_,A.bj6,A.bcJ,A.bfa,A.bgl,A.bb8,A.b8r,A.bgZ,A.b8Q,A.bcn,A.bhX,A.beD,A.baj,A.bhS,A.bjv,A.bcM,A.b92,A.bej,A.bb0,A.bjo,A.bhL,A.bfk,A.bgS,A.bb6,A.bdV,A.biC,A.bhp,A.bcX,A.bbW,A.bgj,A.beM,A.bdJ,A.bj_,A.b9E,A.bhe,A.bhZ,A.bd2,A.b91,A.bfm,A.bdg,A.beH,A.biL,A.b9O,A.bf6,A.bj1,A.b8E,A.b9c,A.bcE,A.bjz,A.bfG,A.bhQ,A.bc3,A.bj4,A.bbl,A.bfv,A.bgs,A.bcG,A.bcx,A.bbE,A.beW,A.bdy,A.bfc,A.biM,A.bcR,A.b8u,A.be2,A.bii,A.bgK,A.bjC,A.bcY,A.bdi,A.bf1,A.bbT,A.bhJ,A.bjw,A.b8Z,A.bda,A.biF,A.baf,A.b87,A.bbn,A.b8S,A.bi9,A.baZ,A.bbr,A.bd5,A.bdB,A.bgC,A.b8L,A.ben,A.b86,A.bcZ,A.bbb,A.bdq,A.bio,A.beB,A.beL],x.I)
A.cc5=w(["","O que \xe9","Marca o tempo do crime?"],x.s)
A.bYc=w(["A\xe7\xe3o","O fazer da pessoa","Sim, \xe9 esse o momento"],x.s)
A.cIa=w(["Omiss\xe3o","O n\xe3o fazer o que devia","Sim, tamb\xe9m marca"],x.s)
A.cFh=w(["Resultado","O efeito que vem depois","N\xe3o, n\xe3o muda a data"],x.s)
A.c39=w([A.bYc,A.cIa,A.cFh],x.E)
A.dLX=new H.oo("Artigo 4\xba do CP, o tempo do crime",A.cc5,A.c39)
A.cXb=new D.dv([8,A.dLX],x.V)
A.cC6=w(["Qual momento marca o tempo do crime?","E se o resultado acontecer dias depois da conduta?","Omiss\xe3o tamb\xe9m conta para marcar o tempo do crime?","No disparo hoje e morte depois, qual dia vale?","Tempo do crime \xe9 o mesmo que lugar do crime?"],x.s)
A.c1F=w(["O momento da a\xe7\xe3o ou da omiss\xe3o. \xc9 a data do comportamento da pessoa que a lei considera.","A data n\xe3o muda. O artigo diz isso com todas as letras, ainda que outro seja o momento do resultado.","Conta sim. N\xe3o fazer o que a lei mandava tamb\xe9m \xe9 conduta, e o momento dessa omiss\xe3o marca o tempo.","Vale o dia do disparo, que \xe9 o dia da a\xe7\xe3o. A morte dias depois \xe9 o resultado, e resultado n\xe3o troca a data.","N\xe3o. Aqui a pergunta \xe9 quando o crime foi praticado. Onde ele aconteceu \xe9 outra pergunta, de outro artigo."],x.s)
A.dN9=new H.hL("Tempo do crime","A ep\xedgrafe do artigo quarto. \xc9 a marca\xe7\xe3o de quando o crime \xe9 considerado praticado, para a lei saber qual data considerar.")
A.dNc=new H.hL("A\xe7\xe3o","O comportamento de fazer alguma coisa no mundo real, como disparar ou agredir. O momento da a\xe7\xe3o marca o tempo do crime.")
A.dN3=new H.hL("Omiss\xe3o","Deixar de fazer o que a lei mandava fazer. N\xe3o fazer o devido tamb\xe9m \xe9 conduta, e o momento da omiss\xe3o tamb\xe9m marca o tempo.")
A.dN2=new H.hL("Resultado","A consequ\xeancia que aparece depois da conduta, como a morte ou o preju\xedzo. Mesmo vindo dias depois, ele n\xe3o muda a data do crime.")
A.dN_=new H.hL("Momento","O ponto no tempo, o dia e a hora marcados. No artigo quarto, o momento que vale \xe9 o da conduta, n\xe3o o do efeito.")
A.dMN=new H.hL("Conduta","O comportamento da pessoa, fazendo ou deixando de fazer. \xc9 ela, e n\xe3o o resultado, que fixa o tempo do crime.")
A.c92=w([A.dN9,A.dNc,A.dN3,A.dN2,A.dN_,A.dMN],x.R)
A.b4B=new H.Ch("O crime se considera praticado no momento da a\xe7\xe3o ou omiss\xe3o","Para a lei penal, o tempo do crime \xe9 o momento da a\xe7\xe3o ou da omiss\xe3o, ainda que o resultado aconte\xe7a em outro momento.","\xc9 a teoria da atividade. Ela define qual lei se aplica quando a lei muda entre a conduta e o resultado, e tamb\xe9m importa para imputabilidade e prescri\xe7\xe3o em outros contextos. O que conta \xe9 quando o agente agiu ou deixou de agir, n\xe3o quando o efeito apareceu.",A.cC6,A.c1F,"Conduta de um lado, resultado do outro, cada um no seu dia. Quem marca o tempo do crime \xe9 a a\xe7\xe3o ou a omiss\xe3o, e o efeito que vem depois n\xe3o move essa data.","A\xe7\xe3o ou omiss\xe3o = tempo do crime\nResultado depois \u2260 tempo do crime","Quem decide o tempo do crime \xe9 a conduta. O efeito pode vir depois, sem trocar o dia que a lei considera.",L.ad9,A.c92,"Disparo hoje, morte depois","Uma pessoa atira em outra no \xfaltimo dia de vig\xeancia de uma lei. A v\xedtima morre dias depois, j\xe1 sob lei nova. Para o tempo do crime, vale o dia do disparo.")
A.aCk=new E.G_("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/lei-seca/cp-artigo-4-droll-barge.mp3",A.cdG,A.cXb,"Abertura. Se o disparo \xe9 hoje e a morte s\xf3 vem dias depois, qual \xe9 o dia do crime? Hoje \xe9 o artigo quarto do C\xf3digo Penal. A ep\xedgrafe dele \xe9 bem direta, tempo do crime. Ele marca no calend\xe1rio o momento que a lei vai considerar.\\n\\nUma cena da vida real. Imagine uma pessoa que atira em outra numa segunda-feira. A v\xedtima fica internada, lutando pela vida no hospital. S\xf3 na sexta-feira, infelizmente, ela vem a morrer. A\xed vem a pergunta que parece simples, mas n\xe3o \xe9. O crime aconteceu na segunda, no disparo, ou na sexta, na morte? Guarde essa cena, porque o artigo quarto responde exatamente isso.\\n\\nTexto oficial. Leia comigo o texto da lei, palavra por palavra. Considera-se praticado o crime no momento da a\xe7\xe3o ou omiss\xe3o, ainda que outro seja o momento do resultado. \xc9 uma frase s\xf3, bem curta. Mas ela escolhe um lado, e escolhe sem deixar d\xfavida. Guarde tr\xeas palavras. Momento da a\xe7\xe3o. Momento da omiss\xe3o. Resultado depois n\xe3o muda.\\n\\nA ideia central, em linguagem simples. Em palavras bem simples, funciona assim. O crime \xe9 contado no dia em que a pessoa agiu. Ou no dia em que ela deveria agir e n\xe3o agiu. Se o resultado s\xf3 aparece depois, isso n\xe3o empurra a data. A data do crime fica presa ao comportamento da pessoa. Resultado tardio n\xe3o muda o tempo do crime.\\n\\nUma analogia do dia a dia. Pense numa carta colocada no correio. Voc\xea escreve, fecha o envelope e posta na segunda-feira. A carta s\xf3 chega na casa da pessoa na sexta-feira. Se algu\xe9m perguntar quando voc\xea enviou, a resposta \xe9 segunda. A chegada tardia n\xe3o muda o dia do envio. Com o crime \xe9 igualzinho. Vale o dia em que a pessoa fez, ou deixou de fazer. O dia em que o efeito aparece \xe9 outra hist\xf3ria.\\n\\nDesmontando as duas metades. Agora vamos separar as duas metades do artigo. A primeira metade aponta o momento que vale. \xc9 o momento da a\xe7\xe3o ou da omiss\xe3o. A\xe7\xe3o \xe9 fazer alguma coisa, como disparar ou agredir. Omiss\xe3o \xe9 deixar de fazer o que a lei mandava fazer. A segunda metade afasta o outro momento. Ainda que outro seja o momento do resultado. Resultado \xe9 o efeito, como a morte ou o preju\xedzo. Mesmo que ele venha dias, meses ou anos depois. Quem manda na data \xe9 o comportamento. O resultado, sozinho, n\xe3o muda essa data.\\n\\nOs termos, um por um. Vamos traduzir as palavras dif\xedceis. A\xe7\xe3o \xe9 o comportamento de fazer, de agir no mundo real. Omiss\xe3o \xe9 o comportamento de n\xe3o fazer o que devia. Resultado \xe9 a consequ\xeancia que aparece depois da conduta. Momento \xe9 o ponto no tempo, o dia e a hora marcados. Praticado quer dizer realizado, cometido pela pessoa. Juntando tudo, a data \xe9 a da conduta, n\xe3o a do efeito.\\n\\nO caminho de decis\xe3o, sim ou n\xe3o. Quando cair um caso, percorra este caminho comigo. Primeira pergunta, quando a pessoa agiu ou deixou de agir? Marque essa data, porque \xe9 ela que a lei considera. Segunda pergunta, o resultado aconteceu em outro dia? Se a resposta for sim, n\xe3o troque a data por isso. Se a resposta for n\xe3o, a data continua sendo a mesma. Nos dois casos, quem decide \xe9 o momento da conduta. Duas perguntas, nessa ordem, resolvem o artigo inteiro.\\n\\nComparando lado a lado. Compare os tr\xeas momentos para nunca confundir. De um lado, a a\xe7\xe3o, o fazer da pessoa, e ela vale. Do outro lado, a omiss\xe3o, o n\xe3o fazer devido, e ela tamb\xe9m vale. Bem longe dos dois, o resultado, que pode vir depois. A\xe7\xe3o e omiss\xe3o marcam o tempo do crime. O resultado apenas mostra o efeito da conduta. Um lado olha para o comportamento da pessoa. O outro olha para a consequ\xeancia que apareceu depois.\\n\\nExemplo resolvido. Vamos resolver o exemplo, passo a passo. O t\xedtulo dele \xe9, disparo hoje, morte depois. Uma pessoa atira em outra no \xfaltimo dia de vig\xeancia de uma lei. A v\xedtima morre dias depois, j\xe1 sob lei nova. Pergunta um, quando foi a a\xe7\xe3o? No dia do disparo. Pergunta dois, quando foi o resultado? Dias depois, na morte. Pelo artigo quarto, vale o dia do disparo. \xc9 esse dia que marca o tempo do crime. A lei nova, do dia da morte, n\xe3o muda essa marca\xe7\xe3o. Repare que o resultado continua importando para o caso. Ele s\xf3 n\xe3o serve para trocar a data do crime.\\n\\nPegadinhas de prova. Cuidado com as trocas que a prova adora fazer. Primeira pegadinha, dizer que vale o dia do resultado. \xc9 o contr\xe1rio, vale o dia da a\xe7\xe3o ou da omiss\xe3o. Segunda pegadinha, esquecer a omiss\xe3o e falar s\xf3 da a\xe7\xe3o. Quem devia agir e n\xe3o agiu tamb\xe9m tem seu momento marcado. Terceira pegadinha, confundir tempo do crime com lugar do crime. Aqui a pergunta \xe9 quando, e n\xe3o onde aconteceu. Quarta pegadinha, achar que resultado tardio apaga o crime. N\xe3o apaga, ele s\xf3 n\xe3o muda a data considerada.\\n\\nPerguntas para responder de cabe\xe7a. Agora pause na sua cabe\xe7a e responda sem olhar. Primeira pergunta, qual momento marca o tempo do crime? Resposta, o momento da a\xe7\xe3o ou da omiss\xe3o. Segunda pergunta, e se o resultado vier dias depois? Resposta, a data n\xe3o muda, continua a da conduta. Terceira pergunta, omiss\xe3o tamb\xe9m conta para marcar o tempo? Resposta, conta sim, est\xe1 escrita no pr\xf3prio artigo. Se voc\xea acertou as tr\xeas, o artigo j\xe1 \xe9 seu.\\n\\nOnde as pessoas travam. Repare onde quase todo mundo trava. Trava um, olhar para a morte e marcar esse dia. Conserto, volte para o disparo, que \xe9 a a\xe7\xe3o da pessoa. Trava dois, achar que omiss\xe3o n\xe3o \xe9 comportamento. Conserto, n\xe3o fazer o devido tamb\xe9m \xe9 conduta, e marca o tempo. Trava tr\xeas, misturar a data do crime com a do efeito. Conserto, conduta de um lado, resultado do outro, cada um no seu dia.\\n\\nEnsine de volta. Agora ensine de volta, como se explicasse para um amigo. Diga com suas palavras, o crime vale pelo dia da conduta. Se a pessoa agiu hoje e o efeito veio depois, fica hoje. E se ela devia agir e n\xe3o agiu, vale o dia dessa omiss\xe3o. Se voc\xea consegue explicar assim, sem ler, voc\xea aprendeu de verdade.\\n\\nPara guardar. Para guardar, repita a f\xf3rmula comigo. A\xe7\xe3o ou omiss\xe3o, \xe9 a\xed que o crime \xe9 contado. Resultado depois, a data n\xe3o se move. Conduta marca o tempo, efeito n\xe3o troca o dia. Disparo hoje, morte depois, vale o disparo. Esse \xe9 o artigo quarto do C\xf3digo Penal. Na pr\xf3xima, a gente continua a partir daqui.",A.b4B)
A.bjr=new B.Q(0,0,0.68,"Abertura.",G.bZ,null)
A.bgz=new B.Q(0,0.68,5.63,"Crime cometido num avi\xe3o brasileiro, fora do pa\xeds, segue qual lei?",G.aY,null)
A.b9F=new B.Q(0,5.63,8.56,"Hoje \xe9 o artigo quinto do C\xf3digo Penal.",G.bZ,null)
A.bgm=new B.Q(0,8.56,10.89,"O nome dele \xe9 territorialidade.",C.t,null)
A.bam=new B.Q(0,10.89,14.72,"E ele desenha o mapa de onde a lei brasileira vale.",C.t,null)
A.ba6=new B.Q(1,14.72,16.36,"Uma cena da vida real.",G.aY,null)
A.bin=new B.Q(1,16.36,20.9,"Imagine um avi\xe3o brasileiro, p\xfablico, voando bem longe daqui.",C.t,null)
A.biH=new B.Q(1,20.9,24.55,"L\xe1 dentro, durante o voo, algu\xe9m comete um crime.",C.t,null)
A.bat=new B.Q(1,24.55,26.93,"O avi\xe3o n\xe3o est\xe1 sobre o Brasil.",C.t,null)
A.bjg=new B.Q(1,26.93,30.81,"Mesmo assim, a lei brasileira pode valer ali dentro?",C.t,null)
A.b85=new B.Q(1,30.81,35.72,"Guarde essa cena, porque o artigo quinto responde exatamente isso.",C.t,null)
A.baH=new B.Q(2,35.72,36.75,"Texto oficial.",G.aY,null)
A.b8R=new B.Q(2,36.75,40.29,y.W,I.iN,null)
A.bb5=new B.Q(2,40.29,50.67,"Aplica-se a lei brasileira, sem preju\xedzo de conven\xe7\xf5es, tratados e regras de direito internacional, ao crime cometido no territ\xf3rio nacional.",I.iN,null)
A.ba4=new B.Q(2,50.67,78.95,"Par\xe1grafo primeiro, para os efeitos penais, consideram-se como extens\xe3o do territ\xf3rio nacional as embarca\xe7\xf5es e aeronaves brasileiras, de natureza p\xfablica ou a servi\xe7o do governo brasileiro onde quer que se encontrem, bem como as aeronaves e as embarca\xe7\xf5es brasileiras, mercantes ou de propriedade privada, que se achem, respectivamente, no espa\xe7o a\xe9reo correspondente ou em alto-mar.",C.t,null)
A.bi_=new B.Q(2,78.95,100.24,"Par\xe1grafo segundo, \xe9 tamb\xe9m aplic\xe1vel a lei brasileira aos crimes praticados a bordo de aeronaves ou embarca\xe7\xf5es estrangeiras de propriedade privada, achando-se aquelas em pouso no territ\xf3rio nacional ou em v\xf4o no espa\xe7o a\xe9reo correspondente, e estas em porto ou mar territorial do Brasil.",C.t,null)
A.b9o=new B.Q(2,100.24,101.79,"Guarde tr\xeas palavras.",C.t,null)
A.bbf=new B.Q(2,101.79,103.26,"Territ\xf3rio nacional.",G.ep,null)
A.bhb=new B.Q(2,103.26,104.95,"Extens\xe3o do territ\xf3rio.",G.ep,null)
A.b8x=new B.Q(2,104.95,106.72,"Estrangeiro aqui dentro.",G.ep,null)
A.bgh=new B.Q(3,106.72,109.55,"A ideia central, em linguagem simples.",G.aY,null)
A.bfl=new B.Q(3,109.55,112.54,"Em palavras bem simples, funciona assim.",C.t,null)
A.bdG=new B.Q(3,112.54,117.08,"Crime cometido no territ\xf3rio nacional, vale a lei brasileira.",C.t,null)
A.bdI=new B.Q(3,117.08,121.86,"Alguns navios e avi\xf5es brasileiros contam como peda\xe7o do Brasil.",C.t,null)
A.bca=new B.Q(3,121.86,125.29,"Isso vale mesmo quando eles est\xe3o longe daqui.",C.t,null)
A.bfg=new B.Q(3,125.29,128.27,"E estrangeiro privado aqui tamb\xe9m entra.",C.t,null)
A.bia=new B.Q(3,128.27,132.52,"Resumindo, o lugar do crime \xe9 que chama a lei brasileira.",C.t,null)
A.b9p=new B.Q(4,132.52,134.46,"Uma analogia do dia a dia.",G.aY,null)
A.bdE=new B.Q(4,134.46,137.14,"Pense na sua casa e nas regras dela.",C.t,null)
A.bja=new B.Q(4,137.14,141.24,"Dentro da casa, valem as regras da casa, sem discuss\xe3o.",C.t,null)
A.bhH=new B.Q(4,141.24,145.48,"Agora imagine um quintal que se move com voc\xea pelo mundo.",C.t,null)
A.b8k=new B.Q(4,145.48,150.1,"O navio e o avi\xe3o p\xfablicos brasileiros s\xe3o esse quintal m\xf3vel.",C.t,null)
A.bek=new B.Q(4,150.1,154.27,"Onde eles estiverem, ali dentro vale a regra brasileira.",C.t,null)
A.bcl=new B.Q(4,154.27,159.93,"Se o navio estrangeiro privado est\xe1 no nosso porto, ele est\xe1 dentro da casa.",C.t,null)
A.bah=new B.Q(4,159.93,162.84,"E dentro da casa, vale a regra da casa.",C.t,null)
A.bac=new B.Q(5,162.84,164.88,"Desmontando em tr\xeas partes.",G.aY,null)
A.bgb=new B.Q(5,164.88,168.28,"Agora vamos separar as tr\xeas partes do artigo.",C.t,null)
A.bd8=new B.Q(5,168.28,171.31,"A primeira \xe9 o caput, a regra principal.",C.t,null)
A.bj0=new B.Q(5,171.31,175.39,"Crime no territ\xf3rio nacional, lei brasileira aplicada.",C.t,null)
A.bhx=new B.Q(5,175.39,180.68,"Ela diz, sem preju\xedzo de conven\xe7\xf5es, tratados e regras internacionais.",C.t,null)
A.bey=new B.Q(5,180.68,185.15,"Ou seja, acordos com outros pa\xedses continuam valendo junto.",C.t,null)
A.bie=new B.Q(5,185.15,188.62,"Segunda parte, par\xe1grafo primeiro, a extens\xe3o.",C.t,null)
A.bhI=new B.Q(5,188.62,193.84,"Navio e avi\xe3o brasileiros p\xfablicos contam como Brasil onde estiverem.",C.t,null)
A.beF=new B.Q(5,193.84,198.6,"O mesmo vale para os que est\xe3o a servi\xe7o do governo brasileiro.",C.t,null)
A.b8v=new B.Q(5,198.6,202.99,"Privado ou mercante brasileiro s\xf3 conta em situa\xe7\xe3o certa.",C.t,null)
A.bgN=new B.Q(5,202.99,207.22,"Avi\xe3o no espa\xe7o a\xe9reo correspondente, navio em alto-mar.",C.t,null)
A.bbY=new B.Q(5,207.22,211.69,"Terceira parte, par\xe1grafo segundo, estrangeiro aqui dentro.",C.t,null)
A.be0=new B.Q(5,211.69,216.83,"Avi\xe3o estrangeiro privado pousado aqui ou voando no nosso c\xe9u entra.",C.t,null)
A.bhc=new B.Q(5,216.83,222.12,"Navio estrangeiro privado no porto ou no mar territorial tamb\xe9m entra.",C.t,null)
A.bd_=new B.Q(6,222.12,223.82,"Os termos, um por um.",G.aY,null)
A.b8B=new B.Q(6,223.82,226.73,"Vamos traduzir as palavras dif\xedceis.",C.t,null)
A.bcj=new B.Q(6,226.73,230.37,"Territorialidade \xe9 a regra do lugar do crime.",C.t,null)
A.bce=new B.Q(6,230.37,235.15,"Territ\xf3rio nacional \xe9 o espa\xe7o do Brasil, terra, mar e c\xe9u.",C.t,null)
A.bic=new B.Q(6,235.15,239.92,"Extens\xe3o \xe9 navio ou avi\xe3o brasileiro como peda\xe7o do Brasil.",C.t,null)
A.bjA=new B.Q(6,239.92,245.67,"Sem preju\xedzo quer dizer sem apagar os tratados e regras internacionais.",C.t,null)
A.bdw=new B.Q(6,245.67,250.6,"Natureza p\xfablica \xe9 do governo, ou trabalhando a servi\xe7o dele.",C.t,null)
A.b7V=new B.Q(6,250.6,255.22,"Alto-mar \xe9 o mar longe da costa, fora do mar territorial.",C.t,null)
A.baG=new B.Q(6,255.22,260.72,"Mercante \xe9 o navio de com\xe9rcio, que transporta carga ou passageiros.",C.t,null)
A.biu=new B.Q(7,260.72,263.05,"O caminho de decis\xe3o, sim ou n\xe3o.",G.aY,null)
A.bbi=new B.Q(7,263.05,266.59,y.p,C.t,null)
A.baN=new B.Q(7,266.59,270.4,"Primeira pergunta, o crime foi no territ\xf3rio nacional?",C.t,null)
A.bae=new B.Q(7,270.4,273.3,"Se sim, pare aqui, vale a lei brasileira.",C.t,null)
A.bjk=new B.Q(7,273.3,275.56,"Se n\xe3o, fa\xe7a a segunda pergunta.",C.t,null)
A.bew=new B.Q(7,275.56,280.37,"Foi em navio ou avi\xe3o brasileiro, na situa\xe7\xe3o do par\xe1grafo primeiro?",C.t,null)
A.beS=new B.Q(7,280.37,284.33,"Se sim, \xe9 extens\xe3o do territ\xf3rio, vale a lei brasileira.",C.t,null)
A.b93=new B.Q(7,284.33,286.66,"Se n\xe3o, fa\xe7a a terceira pergunta.",C.t,null)
A.bfx=new B.Q(7,286.66,291.33,"Foi a bordo de navio ou avi\xe3o estrangeiro privado, aqui no Brasil?",C.t,null)
A.bgH=new B.Q(7,291.33,295.07,"Se sim, vale a lei brasileira pelo par\xe1grafo segundo.",C.t,null)
A.biT=new B.Q(7,295.07,298.68,"Tr\xeas n\xe3o, e este artigo n\xe3o chama a lei brasileira.",C.t,null)
A.beX=new B.Q(8,298.68,300.48,"Comparando lado a lado.",G.aY,null)
A.bbR=new B.Q(8,300.48,303.85,"Compare os tr\xeas lados para nunca confundir.",C.t,null)
A.bev=new B.Q(8,303.85,309.1,"Primeiro lado, crime no territ\xf3rio nacional, lei brasileira direta.",C.t,null)
A.bgE=new B.Q(8,309.1,314.12,"Segundo lado, navio ou avi\xe3o brasileiro, extens\xe3o do territ\xf3rio.",C.t,null)
A.bd0=new B.Q(8,314.12,317.88,"Nesse lado, o p\xfablico vale onde quer que esteja.",C.t,null)
A.bil=new B.Q(8,317.88,322.35,"O privado ou mercante s\xf3 vale na situa\xe7\xe3o escrita na lei.",C.t,null)
A.bdP=new B.Q(8,322.35,326.81,"Terceiro lado, estrangeiro privado aqui dentro do Brasil.",C.t,null)
A.biD=new B.Q(8,326.81,331.6,"Pousado, voando no nosso c\xe9u, no porto ou no mar territorial.",C.t,null)
A.bfH=new B.Q(8,331.6,335.2,"Nos tr\xeas lados, quem manda \xe9 o lugar do crime.",C.t,null)
A.biK=new B.Q(9,335.2,336.47,"Exemplo resolvido.",G.aY,null)
A.bd9=new B.Q(9,336.47,339.38,y.I,C.t,null)
A.biO=new B.Q(9,339.38,341.22,"Crime em avi\xe3o brasileiro.",C.t,null)
A.bgF=new B.Q(9,341.22,346.6,"Um crime \xe9 cometido em aeronave brasileira p\xfablica durante voo fora do pa\xeds.",C.t,null)
A.bhR=new B.Q(9,346.6,352.48,"Para efeitos penais, ela \xe9 extens\xe3o do territ\xf3rio nacional e vale a lei brasileira.",C.t,null)
A.b96=new B.Q(9,352.48,356.94,"Pergunta um, foi no territ\xf3rio nacional? N\xe3o, foi fora do pa\xeds.",C.t,null)
A.bf0=new B.Q(9,356.94,360.49,"Pergunta dois, \xe9 aeronave brasileira p\xfablica? Sim.",C.t,null)
A.bgy=new B.Q(9,360.49,365.16,"Ent\xe3o ela conta como extens\xe3o do territ\xf3rio, onde quer que esteja.",C.t,null)
A.bga=new B.Q(9,365.16,369.62,"Resultado, aplica-se a lei brasileira, pelo par\xe1grafo primeiro.",C.t,null)
A.b9J=new B.Q(9,369.62,374.72,"Se fosse avi\xe3o estrangeiro privado, voando longe daqui, seria diferente.",C.t,null)
A.b8D=new B.Q(9,374.72,378.05,"Ele n\xe3o estaria pousado aqui, nem no nosso c\xe9u.",C.t,null)
A.baq=new B.Q(9,378.05,382.16,"Nesse caso, o artigo quinto n\xe3o chamaria a lei brasileira.",C.t,null)
A.b9l=new B.Q(10,382.16,383.62,"Pegadinhas de prova.",G.aY,null)
A.bgc=new B.Q(10,383.62,386.98,y.N,C.t,null)
A.bib=new B.Q(10,386.98,392.46,"Primeira pegadinha, achar que todo avi\xe3o brasileiro vale em qualquer lugar.",C.t,null)
A.bbI=new B.Q(10,392.46,396.92,"O p\xfablico vale onde estiver, o privado s\xf3 na situa\xe7\xe3o da lei.",C.t,null)
A.b9g=new B.Q(10,396.92,401.81,"Segunda pegadinha, esquecer a palavra privada no par\xe1grafo segundo.",C.t,null)
A.biv=new B.Q(10,401.81,405.46,"Estrangeiro que entra \xe9 o privado, aqui no Brasil.",C.t,null)
A.bdj=new B.Q(10,405.46,410.58,"Terceira pegadinha, ler sem preju\xedzo como se a lei brasileira sumisse.",C.t,null)
A.bdt=new B.Q(10,410.58,414.52,"N\xe3o some, os tratados continuam valendo junto com ela.",C.t,null)
A.bir=new B.Q(10,414.52,418.9,"Quarta pegadinha, tratar a extens\xe3o como se fosse para tudo.",C.t,null)
A.bjB=new B.Q(10,418.9,423.36,"A lei diz, para os efeitos penais, \xe9 s\xf3 para o Direito Penal.",C.t,null)
A.bbo=new B.Q(11,423.36,425.96,"Perguntas para responder de cabe\xe7a.",G.aY,null)
A.bhP=new B.Q(11,425.96,429.45,y.g,C.t,null)
A.bjm=new B.Q(11,429.45,434.13,"Primeira pergunta, crime no territ\xf3rio nacional, qual lei vale?",C.t,null)
A.bj8=new B.Q(11,434.13,437.63,"Resposta, a lei brasileira, \xe9 a regra do caput.",C.t,null)
A.bgV=new B.Q(11,437.63,443.13,"Segunda pergunta, avi\xe3o brasileiro p\xfablico, longe daqui, conta como o qu\xea?",C.t,null)
A.bgM=new B.Q(11,443.13,447.81,"Resposta, extens\xe3o do territ\xf3rio nacional, para efeitos penais.",C.t,null)
A.bcC=new B.Q(11,447.81,453.16,"Terceira pergunta, navio estrangeiro privado no porto brasileiro, entra?",C.t,null)
A.bgX=new B.Q(11,453.16,457.76,"Resposta, entra, vale a lei brasileira pelo par\xe1grafo segundo.",C.t,null)
A.b9K=new B.Q(11,457.76,460.96,y.q,C.t,null)
A.ba7=new B.Q(12,460.96,462.83,"Onde as pessoas travam.",G.aY,null)
A.bcB=new B.Q(12,462.83,465.66,"Repare onde quase todo mundo trava.",C.t,null)
A.bfN=new B.Q(12,465.66,470.05,"Trava um, misturar o p\xfablico com o privado brasileiro.",C.t,null)
A.bbv=new B.Q(12,470.05,475.16,"Conserto, p\xfablico onde estiver, privado s\xf3 na situa\xe7\xe3o escrita.",C.t,null)
A.bdY=new B.Q(12,475.16,479.62,"Trava dois, achar que estrangeiro nunca entra na regra.",C.t,null)
A.be1=new B.Q(12,479.62,483.92,"Conserto, estrangeiro privado aqui dentro entra, sim.",C.t,null)
A.bds=new B.Q(12,483.92,488.05,"Trava tr\xeas, pular a ressalva dos tratados no caput.",C.t,null)
A.bhw=new B.Q(12,488.05,492.84,"Conserto, vale sem apagar tratados e regras internacionais.",C.t,null)
A.bag=new B.Q(13,492.84,493.97,"Ensine de volta.",G.aY,null)
A.bcT=new B.Q(13,493.97,497.91,y.r,C.t,null)
A.b9j=new B.Q(13,497.91,501.64,"Diga com suas palavras, vale a lei do lugar do crime.",C.t,null)
A.bdZ=new B.Q(13,501.64,506.64,"No Brasil, lei brasileira, e alguns navios e avi\xf5es contam como Brasil.",C.t,null)
A.bjy=new B.Q(13,506.64,511,"Estrangeiro privado aqui dentro tamb\xe9m segue a lei brasileira.",C.t,null)
A.bhj=new B.Q(13,511,515.72,y.k,C.t,null)
A.baa=new B.Q(14,515.72,516.66,"Para guardar.",G.aY,null)
A.b8z=new B.Q(14,516.66,519.41,"Para guardar, repita a f\xf3rmula comigo.",G.bZ,null)
A.baW=new B.Q(14,519.41,522.01,"Territ\xf3rio nacional, lei brasileira.",G.bZ,null)
A.bbe=new B.Q(14,522.01,525.12,"Extens\xe3o brasileira, lei brasileira tamb\xe9m.",G.bZ,null)
A.bfU=new B.Q(14,525.12,528.67,"Estrangeiro privado aqui, lei brasileira de novo.",G.bZ,null)
A.bef=new B.Q(14,528.67,531.2,"O lugar do crime \xe9 que chama a lei.",G.bZ,null)
A.bal=new B.Q(14,531.2,534.02,"Esse \xe9 o artigo quinto do C\xf3digo Penal.",G.bZ,null)
A.bhO=new B.Q(14,534.02,537.22,y.i,G.bZ,null)
A.c05=w([A.bjr,A.bgz,A.b9F,A.bgm,A.bam,A.ba6,A.bin,A.biH,A.bat,A.bjg,A.b85,A.baH,A.b8R,A.bb5,A.ba4,A.bi_,A.b9o,A.bbf,A.bhb,A.b8x,A.bgh,A.bfl,A.bdG,A.bdI,A.bca,A.bfg,A.bia,A.b9p,A.bdE,A.bja,A.bhH,A.b8k,A.bek,A.bcl,A.bah,A.bac,A.bgb,A.bd8,A.bj0,A.bhx,A.bey,A.bie,A.bhI,A.beF,A.b8v,A.bgN,A.bbY,A.be0,A.bhc,A.bd_,A.b8B,A.bcj,A.bce,A.bic,A.bjA,A.bdw,A.b7V,A.baG,A.biu,A.bbi,A.baN,A.bae,A.bjk,A.bew,A.beS,A.b93,A.bfx,A.bgH,A.biT,A.beX,A.bbR,A.bev,A.bgE,A.bd0,A.bil,A.bdP,A.biD,A.bfH,A.biK,A.bd9,A.biO,A.bgF,A.bhR,A.b96,A.bf0,A.bgy,A.bga,A.b9J,A.b8D,A.baq,A.b9l,A.bgc,A.bib,A.bbI,A.b9g,A.biv,A.bdj,A.bdt,A.bir,A.bjB,A.bbo,A.bhP,A.bjm,A.bj8,A.bgV,A.bgM,A.bcC,A.bgX,A.b9K,A.ba7,A.bcB,A.bfN,A.bbv,A.bdY,A.be1,A.bds,A.bhw,A.bag,A.bcT,A.b9j,A.bdZ,A.bjy,A.bhj,A.baa,A.b8z,A.baW,A.bbe,A.bfU,A.bef,A.bal,A.bhO],x.I)
A.c0O=w(["Situa\xe7\xe3o","Onde o crime acontece","Vale a lei brasileira?"],x.s)
A.c6O=w(["Territ\xf3rio nacional","Dentro do Brasil","Sim, pelo caput"],x.s)
A.c4P=w(["Extens\xe3o do territ\xf3rio","Navio ou avi\xe3o brasileiro, na situa\xe7\xe3o da lei","Sim, pelo par\xe1grafo primeiro"],x.s)
A.c3q=w(["Estrangeiro privado aqui","Pousado, no nosso c\xe9u, no porto ou no mar territorial","Sim, pelo par\xe1grafo segundo"],x.s)
A.c9X=w([A.c6O,A.c4P,A.c3q],x.E)
A.dLV=new H.oo("Artigo 5\xba do CP, os tr\xeas lugares",A.c0O,A.c9X)
A.cX9=new D.dv([8,A.dLV],x.V)
A.c58=w(["Crime cometido no territ\xf3rio nacional segue qual lei?","O que significa sem preju\xedzo de tratados e regras internacionais?","Navio ou avi\xe3o brasileiro p\xfablico, longe do pa\xeds, conta como o qu\xea?","E o navio ou avi\xe3o brasileiro privado ou mercante, quando conta?","Navio ou avi\xe3o estrangeiro privado aqui no Brasil, entra na regra?"],x.s)
A.cJr=w(["A lei brasileira. \xc9 a regra principal do caput, a territorialidade, vale a lei de onde o crime aconteceu.","A lei brasileira vale sem apagar conven\xe7\xf5es, tratados e regras de direito internacional. Os acordos com outros pa\xedses continuam valendo junto.","Extens\xe3o do territ\xf3rio nacional, para os efeitos penais, onde quer que se encontre. O mesmo vale para o que est\xe1 a servi\xe7o do governo brasileiro.","S\xf3 na situa\xe7\xe3o escrita na lei, avi\xe3o no espa\xe7o a\xe9reo correspondente e navio em alto-mar. Privado brasileiro n\xe3o vale em qualquer lugar.","Entra. Avi\xe3o pousado aqui ou voando no espa\xe7o a\xe9reo correspondente, e navio em porto ou mar territorial do Brasil, seguem a lei brasileira pelo par\xe1grafo segundo."],x.s)
A.dMR=new H.hL("Territorialidade","O nome deste princ\xedpio, que \xe9 a ep\xedgrafe do artigo quinto. Vale a lei do lugar onde o crime foi cometido.")
A.dMU=new H.hL("Territ\xf3rio nacional","O espa\xe7o do Brasil, a terra, o mar territorial e o c\xe9u acima dele. Crime cometido a\xed dentro segue a lei brasileira.")
A.dN7=new H.hL("Extens\xe3o do territ\xf3rio","Navio ou avi\xe3o brasileiro tratado como peda\xe7o do Brasil, para os efeitos penais. O p\xfablico vale onde estiver, o privado s\xf3 na situa\xe7\xe3o escrita na lei.")
A.dNf=new H.hL("Sem preju\xedzo","Sem apagar. A lei brasileira se aplica sem apagar conven\xe7\xf5es, tratados e regras de direito internacional, que continuam valendo junto.")
A.dN8=new H.hL("Natureza p\xfablica","Do governo, ou a servi\xe7o do governo brasileiro. Navio e avi\xe3o assim contam como extens\xe3o do territ\xf3rio onde quer que se encontrem.")
A.dNa=new H.hL("Alto-mar e mar territorial","Alto-mar \xe9 o mar longe da costa, fora do mar territorial de qualquer pa\xeds. Mar territorial \xe9 a faixa de mar junto \xe0 costa, que faz parte do territ\xf3rio do pa\xeds.")
A.czi=w([A.dMR,A.dMU,A.dN7,A.dNf,A.dN8,A.dNa],x.R)
A.b4E=new H.Ch("Crime no territ\xf3rio brasileiro se julga pela lei brasileira","A lei brasileira se aplica ao crime cometido no territ\xf3rio nacional, incluindo embarca\xe7\xf5es e aeronaves brasileiras como extens\xe3o do territ\xf3rio nas hip\xf3teses do artigo.","\xc9 a territorialidade como regra, sem preju\xedzo de tratados e regras internacionais. Navio e avi\xe3o p\xfablicos brasileiros s\xe3o territ\xf3rio para fins penais onde estiverem. Os mercantes ou privados contam como extens\xe3o em alto-mar ou no espa\xe7o a\xe9reo correspondente, e a lei brasileira tamb\xe9m alcan\xe7a crimes a bordo de embarca\xe7\xe3o ou aeronave estrangeira privada em porto, mar territorial, pouso ou voo sobre o Brasil.",A.c58,A.cJr,"Tr\xeas lugares chamam a lei brasileira, o territ\xf3rio nacional, a extens\xe3o brasileira e o estrangeiro privado aqui dentro. Nos tr\xeas, quem manda \xe9 o lugar do crime.","Territ\xf3rio nacional + crime = lei brasileira\nExtens\xe3o brasileira + crime = lei brasileira\nEstrangeiro privado aqui + crime = lei brasileira","S\xe3o tr\xeas portas de entrada para a lei brasileira. Basta uma delas estar aberta para este artigo chamar a lei brasileira.",L.a3G,A.czi,"Crime em avi\xe3o brasileiro","Um crime \xe9 cometido em aeronave brasileira p\xfablica durante voo fora do pa\xeds. Para efeitos penais, ela \xe9 extens\xe3o do territ\xf3rio nacional e vale a lei brasileira.")
A.aCj=new E.G_("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/lei-seca/cp-artigo-5-droll-barge.mp3",A.c05,A.cX9,"Abertura. Crime cometido num avi\xe3o brasileiro, fora do pa\xeds, segue qual lei? Hoje \xe9 o artigo quinto do C\xf3digo Penal. O nome dele \xe9 territorialidade. E ele desenha o mapa de onde a lei brasileira vale.\\n\\nUma cena da vida real. Imagine um avi\xe3o brasileiro, p\xfablico, voando bem longe daqui. L\xe1 dentro, durante o voo, algu\xe9m comete um crime. O avi\xe3o n\xe3o est\xe1 sobre o Brasil. Mesmo assim, a lei brasileira pode valer ali dentro? Guarde essa cena, porque o artigo quinto responde exatamente isso.\\n\\nTexto oficial. Leia comigo o texto da lei, palavra por palavra. Aplica-se a lei brasileira, sem preju\xedzo de conven\xe7\xf5es, tratados e regras de direito internacional, ao crime cometido no territ\xf3rio nacional. Par\xe1grafo primeiro, para os efeitos penais, consideram-se como extens\xe3o do territ\xf3rio nacional as embarca\xe7\xf5es e aeronaves brasileiras, de natureza p\xfablica ou a servi\xe7o do governo brasileiro onde quer que se encontrem, bem como as aeronaves e as embarca\xe7\xf5es brasileiras, mercantes ou de propriedade privada, que se achem, respectivamente, no espa\xe7o a\xe9reo correspondente ou em alto-mar. Par\xe1grafo segundo, \xe9 tamb\xe9m aplic\xe1vel a lei brasileira aos crimes praticados a bordo de aeronaves ou embarca\xe7\xf5es estrangeiras de propriedade privada, achando-se aquelas em pouso no territ\xf3rio nacional ou em v\xf4o no espa\xe7o a\xe9reo correspondente, e estas em porto ou mar territorial do Brasil. Guarde tr\xeas palavras. Territ\xf3rio nacional. Extens\xe3o do territ\xf3rio. Estrangeiro aqui dentro.\\n\\nA ideia central, em linguagem simples. Em palavras bem simples, funciona assim. Crime cometido no territ\xf3rio nacional, vale a lei brasileira. Alguns navios e avi\xf5es brasileiros contam como peda\xe7o do Brasil. Isso vale mesmo quando eles est\xe3o longe daqui. E estrangeiro privado aqui tamb\xe9m entra. Resumindo, o lugar do crime \xe9 que chama a lei brasileira.\\n\\nUma analogia do dia a dia. Pense na sua casa e nas regras dela. Dentro da casa, valem as regras da casa, sem discuss\xe3o. Agora imagine um quintal que se move com voc\xea pelo mundo. O navio e o avi\xe3o p\xfablicos brasileiros s\xe3o esse quintal m\xf3vel. Onde eles estiverem, ali dentro vale a regra brasileira. Se o navio estrangeiro privado est\xe1 no nosso porto, ele est\xe1 dentro da casa. E dentro da casa, vale a regra da casa.\\n\\nDesmontando em tr\xeas partes. Agora vamos separar as tr\xeas partes do artigo. A primeira \xe9 o caput, a regra principal. Crime no territ\xf3rio nacional, lei brasileira aplicada. Ela diz, sem preju\xedzo de conven\xe7\xf5es, tratados e regras internacionais. Ou seja, acordos com outros pa\xedses continuam valendo junto. Segunda parte, par\xe1grafo primeiro, a extens\xe3o. Navio e avi\xe3o brasileiros p\xfablicos contam como Brasil onde estiverem. O mesmo vale para os que est\xe3o a servi\xe7o do governo brasileiro. Privado ou mercante brasileiro s\xf3 conta em situa\xe7\xe3o certa. Avi\xe3o no espa\xe7o a\xe9reo correspondente, navio em alto-mar. Terceira parte, par\xe1grafo segundo, estrangeiro aqui dentro. Avi\xe3o estrangeiro privado pousado aqui ou voando no nosso c\xe9u entra. Navio estrangeiro privado no porto ou no mar territorial tamb\xe9m entra.\\n\\nOs termos, um por um. Vamos traduzir as palavras dif\xedceis. Territorialidade \xe9 a regra do lugar do crime. Territ\xf3rio nacional \xe9 o espa\xe7o do Brasil, terra, mar e c\xe9u. Extens\xe3o \xe9 navio ou avi\xe3o brasileiro como peda\xe7o do Brasil. Sem preju\xedzo quer dizer sem apagar os tratados e regras internacionais. Natureza p\xfablica \xe9 do governo, ou trabalhando a servi\xe7o dele. Alto-mar \xe9 o mar longe da costa, fora do mar territorial. Mercante \xe9 o navio de com\xe9rcio, que transporta carga ou passageiros.\\n\\nO caminho de decis\xe3o, sim ou n\xe3o. Quando cair um caso, percorra este caminho comigo. Primeira pergunta, o crime foi no territ\xf3rio nacional? Se sim, pare aqui, vale a lei brasileira. Se n\xe3o, fa\xe7a a segunda pergunta. Foi em navio ou avi\xe3o brasileiro, na situa\xe7\xe3o do par\xe1grafo primeiro? Se sim, \xe9 extens\xe3o do territ\xf3rio, vale a lei brasileira. Se n\xe3o, fa\xe7a a terceira pergunta. Foi a bordo de navio ou avi\xe3o estrangeiro privado, aqui no Brasil? Se sim, vale a lei brasileira pelo par\xe1grafo segundo. Tr\xeas n\xe3o, e este artigo n\xe3o chama a lei brasileira.\\n\\nComparando lado a lado. Compare os tr\xeas lados para nunca confundir. Primeiro lado, crime no territ\xf3rio nacional, lei brasileira direta. Segundo lado, navio ou avi\xe3o brasileiro, extens\xe3o do territ\xf3rio. Nesse lado, o p\xfablico vale onde quer que esteja. O privado ou mercante s\xf3 vale na situa\xe7\xe3o escrita na lei. Terceiro lado, estrangeiro privado aqui dentro do Brasil. Pousado, voando no nosso c\xe9u, no porto ou no mar territorial. Nos tr\xeas lados, quem manda \xe9 o lugar do crime.\\n\\nExemplo resolvido. Vamos resolver um exemplo, passo a passo. Crime em avi\xe3o brasileiro. Um crime \xe9 cometido em aeronave brasileira p\xfablica durante voo fora do pa\xeds. Para efeitos penais, ela \xe9 extens\xe3o do territ\xf3rio nacional e vale a lei brasileira. Pergunta um, foi no territ\xf3rio nacional? N\xe3o, foi fora do pa\xeds. Pergunta dois, \xe9 aeronave brasileira p\xfablica? Sim. Ent\xe3o ela conta como extens\xe3o do territ\xf3rio, onde quer que esteja. Resultado, aplica-se a lei brasileira, pelo par\xe1grafo primeiro. Se fosse avi\xe3o estrangeiro privado, voando longe daqui, seria diferente. Ele n\xe3o estaria pousado aqui, nem no nosso c\xe9u. Nesse caso, o artigo quinto n\xe3o chamaria a lei brasileira.\\n\\nPegadinhas de prova. Cuidado com as trocas que a prova adora fazer. Primeira pegadinha, achar que todo avi\xe3o brasileiro vale em qualquer lugar. O p\xfablico vale onde estiver, o privado s\xf3 na situa\xe7\xe3o da lei. Segunda pegadinha, esquecer a palavra privada no par\xe1grafo segundo. Estrangeiro que entra \xe9 o privado, aqui no Brasil. Terceira pegadinha, ler sem preju\xedzo como se a lei brasileira sumisse. N\xe3o some, os tratados continuam valendo junto com ela. Quarta pegadinha, tratar a extens\xe3o como se fosse para tudo. A lei diz, para os efeitos penais, \xe9 s\xf3 para o Direito Penal.\\n\\nPerguntas para responder de cabe\xe7a. Agora pause na sua cabe\xe7a e responda sem olhar. Primeira pergunta, crime no territ\xf3rio nacional, qual lei vale? Resposta, a lei brasileira, \xe9 a regra do caput. Segunda pergunta, avi\xe3o brasileiro p\xfablico, longe daqui, conta como o qu\xea? Resposta, extens\xe3o do territ\xf3rio nacional, para efeitos penais. Terceira pergunta, navio estrangeiro privado no porto brasileiro, entra? Resposta, entra, vale a lei brasileira pelo par\xe1grafo segundo. Se voc\xea acertou as tr\xeas, o artigo j\xe1 \xe9 seu.\\n\\nOnde as pessoas travam. Repare onde quase todo mundo trava. Trava um, misturar o p\xfablico com o privado brasileiro. Conserto, p\xfablico onde estiver, privado s\xf3 na situa\xe7\xe3o escrita. Trava dois, achar que estrangeiro nunca entra na regra. Conserto, estrangeiro privado aqui dentro entra, sim. Trava tr\xeas, pular a ressalva dos tratados no caput. Conserto, vale sem apagar tratados e regras internacionais.\\n\\nEnsine de volta. Agora ensine de volta, como se explicasse para um amigo. Diga com suas palavras, vale a lei do lugar do crime. No Brasil, lei brasileira, e alguns navios e avi\xf5es contam como Brasil. Estrangeiro privado aqui dentro tamb\xe9m segue a lei brasileira. Se voc\xea consegue explicar assim, sem ler, voc\xea aprendeu de verdade.\\n\\nPara guardar. Para guardar, repita a f\xf3rmula comigo. Territ\xf3rio nacional, lei brasileira. Extens\xe3o brasileira, lei brasileira tamb\xe9m. Estrangeiro privado aqui, lei brasileira de novo. O lugar do crime \xe9 que chama a lei. Esse \xe9 o artigo quinto do C\xf3digo Penal. Na pr\xf3xima, a gente continua a partir daqui.",A.b4E)
A.Pb=new D.a_(A.d5v,[A.aCm,A.aCl,A.aCn,A.aCk,A.aCj],D.H("a_<c,G_>"))
A.Z9=new D.O(0,18,0,0)
A.e7B=new D.D("Cat\xe1logo completo n\xe3o carregou agora. Os principais c\xf3digos continuam aqui.",null,N.f3,null,null,null,null,null,null,null,null)
A.dag=new D.B(A.Z9,A.e7B,null)
A.eeu=new D.D("Nenhuma lei nesta categoria no cat\xe1logo.",null,F.bK,F.K,null,null,null,null,null,null,null)
A.daw=new D.B(Q.k5,A.eeu,null)
A.eaV=new D.D("Carregando o cat\xe1logo completo de leis...",null,N.f3,null,null,null,null,null,null,null,null)
A.daC=new D.B(A.Z9,A.eaV,null)
A.db1=new D.B(F.oz,P.Jf,null)
A.e3S=new D.D("Nenhuma lei ou artigo com \xe1udio com esse nome.",null,Ab.rR,null,null,null,null,null,null,null,null)
A.dc5=new D.B(Q.k5,A.e3S,null)
A.d2Y={"lei-desapropriacao":0,"lei-registros-publicos":1,"lei-legislacao-tributaria":2}
A.dFu=new D.c9(A.d2Y,3,x.M)
A.d2K={cadh:0,"convencao-belem-para":1,"convencao-cedaw-mulher":2,"convencao-cerd-racial":3,"convencao-contra-tortura":4,"convencao-genocidio":5,"convencao-viena-tratados":6,"declaracao-cartagena":7,"declaracao-universal-direitos-humanos":8,pidcp:9,"ec-reforma-previdencia":10,"lei-lgpd":11,"lei-marco-civil":12,"lei-falencia":13,"lei-licitacoes":14,lcade:15,lda:16,ldb:17,lalp:18,lalim:19,lbio:20,"lei-acao-civil-publica":21,"lei-acao-popular":22,"lei-acesso-informacao":23,"lei-adi-adc":24,"lei-adpf":25,"lei-anticorrupcao":26,"lei-arbitragem":27,"lei-habeas-data":28,"lei-improbidade":29,"lei-lindb":30,"lei-mandado-seguranca":31,"lei-mediacao":32,"lei-superendividamento":33,lle:34,lmi:35,lmls:36}
A.dFJ=new D.c9(A.d2K,37,x.M)
A.d48={lci:0,"lei-abuso-autoridade":1,"lei-antiterrorismo":2,"lei-contravencoes":3,"lei-crimes-ambientais":4,"lei-crimes-democraticos":5,"lei-crimes-financeiro":6,"lei-crimes-hediondos":7,"lei-crimes-responsabilidade":8,"lei-crimes-transnacionais":9,"lei-crimes-tributario":10,"lei-drogas":11,"lei-feminicidio":12,"lei-henry-borel":13,"lei-identificacao-criminal":14,"lei-interceptacao-telefonica":15,"lei-lavagem-dinheiro":16,"lei-lep":17,"lei-maria-penha":18,"lei-organizacoes-criminosas":19,"lei-pacote-anticrime":20,"lei-prisao-temporaria":21,"lei-tortura":22,lpt:23,lrac:24,"estatuto-roma":25,lep:26,lmp:27,ld:28,loc:29,laa:30,lit:31,lch:32,ltort:33,lca:34,llav:35,lcp:36,lat:37,lcsf:38}
A.dGx=new D.c9(A.d48,39,x.M)
A.dK0=new O.P1(P.Jf,!1,null)
A.e9i=new D.D("N\xe3o foi poss\xedvel carregar os artigos desta lei.",null,F.bD,null,null,null,null,null,null,null,null)
A.eeY=new D.D("Ouvir audioaula do artigo",null,An.hX,null,null,null,null,null,null,null,null)})()};
(a=>{a["z9reW24T00aNDFCQeyCFdJCVwdQ="]=a.current})($__dart_deferred_initializers__);