((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,C,F,A_,A0,A1,A2,D={
aqo(){var w=0,v=C.l(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i
var $async$aqo=C.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return C.b(X.Na("vade_mecum_leis/catalogo"),$async$aqo)
case 3:j=e
if(x.j.b(j)){m=J.fv(j,x.f)
m=C.f3(m,new D.dDF(),m.$ti.i("K.E"),x.P)
l=C.G(m,C.N(m).i("K.E"))}else l=K.bk
r=Y.dTP()
if(r==null){u=l
w=1
break}t=5
w=8
return C.b(r.a0("vade_mecum_leis").je(0).cb(0,"nome",!0).bD(500).aL(0,F.bj),$async$aqo)
case 8:q=e
p=J.dt(q,x.P)
w=!J.bG(p)?9:10
break
case 9:w=11
return C.b(X.N9("vade_mecum_leis/catalogo",p),$async$aqo)
case 11:u=p
w=1
break
case 10:t=2
w=7
break
case 5:t=4
i=s.pop()
o=C.a2(i)
n=C.am(i)
w=7
break
case 4:w=2
break
case 7:u=l
w=1
break
case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$aqo,v)},
dDF:function dDF(){},
jU(d){var w=d==null?null:F.b.q(J.a3(d))
return w==null?"":w},
e7W(d){var w
if(typeof d=="number")w=F.l.a8(d)
else{w=C.b9(C.n(d==null?"":d),null)
if(w==null)w=0}return w},
dTL(d){var w,v,u="Medida Provis\xf3ria",t=J.P(d),s=D.jU(t.h(d,"categoria")).toLowerCase(),r=D.jU(t.h(d,"tipo")).toLowerCase(),q=t.h(d,"nome"),p=D.jU(q==null?t.h(d,"titulo"):q)
q=t.h(d,"ementa")
w=D.jU(q==null?t.h(d,"descricao"):q)
q=t.h(d,"slug")
v=D.jU(q==null?t.h(d,"id"):q).toLowerCase()
if(s==="constituicao"||F.b.O(v,"constituicao-"))return""
if(v==="cf"||v==="cf88")return"C\xf3digos"
if(s==="codigo"||F.b.k(r,"codigo"))return"C\xf3digos"
if(s==="oab"||F.b.k(r,"oab")||F.b.k(v,"oab"))return"OAB"
if(s==="estatuto"||F.b.k(r,"estatuto")||F.b.O(p,"Estatuto"))return"Estatutos"
if(A.dLS.k(0,v))return"Leis Penais"
t=!0
if(!F.b.O(v,"lc-"))if(v!=="complementar")if(v!=="lei-lrf")if(v!=="lrt")if(v!=="lei-ficha-limpa"){t=C.V("Lei Complementar",!1,!1,!1,!1)
t=t.b.test(p)}if(t)return"Complementares"
if(A.dKO.k(0,v)||F.b.O(w,"Decreto-Lei"))return"Decretos-Leis"
if(F.b.O(v,"decreto-")||F.b.O(p,"Decreto"))return"Decretos"
if(F.b.k(p,u)||F.b.O(w,u))return"Medidas Provis\xf3rias"
if(A.dL4.k(0,v))return"Leis Especiais"
return"Ordin\xe1rias"},
eE6(d){var w
switch(d){case"C\xf3digos":w=F.aO
break
case"Estatutos":w=F.bY
break
case"Leis Penais":w=F.cb
break
case"OAB":w=F.cw
break
case"Complementares":w=F.cT
break
case"Decretos":w=F.NN
break
case"Decretos-Leis":w=F.kp
break
default:w=F.fl
break}return w},
eMQ(d){var w,v,u,t,s,r,q,p,o,n="descricao",m=J.P(d),l=m.h(d,"slug")
if(l==null)l=m.h(d,"tabela_nome")
w=D.jU(l==null?m.h(d,"id"):l).toLowerCase()
l=m.h(d,"nome")
v=D.jU(l==null?m.h(d,"titulo"):l)
if(w.length===0||v.length===0)return null
if(F.b.O(w,"constituicao-")||D.jU(m.h(d,"categoria")).toLowerCase()==="constituicao")return null
u=A.Qk.h(0,w)
if(u==null)u=w
l=m.h(d,"total_artigos")
if(l==null)l=m.h(d,"artigos_total")
t=D.e7W(l==null?m.h(d,"total"):l)
for(s=0;s<10;++s){r=A.mk[s]
if(r.a===u){m=D.dTL(d)
l=A.akU.h(0,w)
if(l==null)l=r.y
return new D.jJ(w,r.b,r.c,r.d,r.e,r.f,r.r,m,t,l)}}q=D.dTL(d)
l=D.jU(m.h(d,"sigla")).length===0?w.toUpperCase():D.jU(m.h(d,"sigla"))
m=D.jU(m.h(d,n)).length===0?D.jU(m.h(d,"ementa")):D.jU(m.h(d,n))
p=D.eE6(q)
o=A.akU.h(0,w)
return new D.jJ(w,v,l,m,1,F.da,p,q,t,o==null?0:o)},
aYA(d){return x.f.b(d)?C.bT(d,x.N,x.z):F.bK},
aYx(d){var w,v
if(x.j.b(d)){w=C.a([],x.s)
for(v=J.aj(d);v.t();)w.push(C.n(v.gC(v)))}else w=F.r
return w},
eS3(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i="paragrafo",h=D.aYA(J.w(d,"audio_transcricao")),g=C.a([],x.I),f=h.h(0,"frases")
if(x.j.b(f))for(w=J.fv(f,x.f),v=J.aj(w.a),w=w.$ti,u=new C.fX(v,w.i("fX<1>")),w=w.c,t=x.N,s=x.z;u.t();){r=C.bT(w.a(v.gC(v)),t,s)
q=r.h(0,i)
if(typeof q=="number")q=F.l.a8(q)
else{q=C.b9(C.n(q==null?"":q),j)
if(q==null)q=0}p=C.c8(r.h(0,"inicio"))
if(p==null)p=j
if(p==null)p=0
o=C.c8(r.h(0,"fim"))
if(o==null)o=j
if(o==null)o=0
n=r.h(0,"texto")
n=n==null?j:F.b.q(J.a3(n))
if(n==null)n=""
m=r.h(0,"formato")
m=m==null?j:F.b.q(J.a3(m))
switch(m==null?"":m){case"titulo":m=G.b2
break
case"topico":m=G.ew
break
case"citacao":m=I.j7
break
case"destaque":m=G.c2
break
default:m=E.u
break}g.push(new B.S(q,p,o,n,m,j))}l=C.H(x.S,x.X)
k=D.aYA(h.h(0,"tabela"))
if(k.gby(k)){w=D.e7W(k.h(0,i))
v=D.jU(k.h(0,"titulo"))
u=D.aYx(k.h(0,"cabecalho"))
t=C.a([],x.E)
s=x.g.a(k.h(0,"linhas"))
s=J.aj(s==null?F.d6:s)
while(s.t())t.push(D.aYx(s.gC(s)))
l.m(0,w,new H.oS(v,u,t))}return new C.aQ6(g,l)},
eKw(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="explicacao",h=J.P(a2),g=D.aYA(h.h(a2,"audio_resumo_cornell")),f=D.aYA(h.h(a2,"audio_formula")),e=D.aYA(h.h(a2,"audio_exemplo")),d=h.h(a2,"audio_termos"),a0=D.jU(h.h(a2,"audio_ideia_titulo")),a1=D.jU(h.h(a2,"audio_ideia_central"))
h=D.jU(h.h(a2,"audio_ideia_complemento"))
w=D.aYx(g.h(0,"perguntas"))
v=D.aYx(g.h(0,"anotacoes"))
u=D.jU(g.h(0,"sintese"))
t=D.jU(f.h(0,"frase"))
s=D.jU(f.h(0,i))
r=D.aYx(f.h(0,"passos"))
q=C.a([],x.R)
if(x.j.b(d))for(p=J.fv(d,x.f),o=J.aj(p.a),p=p.$ti,n=new C.fX(o,p.i("fX<1>")),p=p.c;n.t();){m=p.a(o.gC(o))
l=J.P(m)
k=l.h(m,"termo")
k=k==null?null:F.b.q(J.a3(k))
if(k==null)k=""
m=l.h(m,i)
m=m==null?null:F.b.q(J.a3(m))
q.push(new H.i1(k,m==null?"":m))}j=new H.Dj(a0,a1,h,w,v,u,t,s,r,q,D.jU(e.h(0,"titulo")),D.jU(e.h(0,"texto")))
return j.gpX()?null:j},
dTz(d){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=C.H(x.N,x.q)
for(w=J.aj(d),v=!1;w.t();){u=w.gC(w)
t=J.P(u)
s=t.h(u,"texto")
r=s==null?l:F.b.q(J.a3(s))
if(r==null)r=""
if(r.length===0)continue
s=t.h(u,"numero")
s=s==null?l:F.b.q(J.a3(s))
q=A3.ebO(s==null?"":s,r)
s=C.V("^\\d",!0,!1,!1,!1)
if(!s.b.test(q)){v=!0
continue}p=D.eS3(u)
s=t.h(u,"epigrafe")
s=s==null?l:F.b.q(J.a3(s))
if(s==null)s=""
o=t.h(u,"audio_url")
o=o==null?l:F.b.q(J.a3(o))
if(o==null)o=""
t=t.h(u,"audio_roteiro")
t=t==null?l:F.b.q(J.a3(t))
if(t==null)t=""
u=D.eKw(u)
n=k.h(0,q)
if(n!=null)m=!n.b&&v
else m=!0
if(m)k.m(0,q,new C.X(new D.p9(q,s,r,o,t,p.a,p.b,u),v))}w=k.$ti.i("bn<2>")
w=C.f3(new C.bn(k,w),new D.dCO(),w.i("K.E"),x.G)
w=C.G(w,C.N(w).i("K.E"))
F.c.b9(w,new D.dCP(new D.dCQ(),new D.dCR()))
return w},
evq(d,e,f){return new D.Ko(f,d,e,null)},
aYF(d){var w={}
w.a=d.toLowerCase()
Av.mr.aU(0,new D.dA9(w))
return F.b.q(w.a)},
e7C(d,e){var w,v,u,t=null,s="Lei Seca em \xe1udio \xb7 ",r=d.a,q=r==="cp"?A.al4.h(0,"Art. "+e.a):t,p=e.a,o=d.b,n=e.b,m=n.length===0,l=m?s+d.c:s+n,k=e.d
k=F.b.q(k).length!==0?k:q.c
w=e.f
if(!(w.length!==0)){w=q==null?t:q.d
if(w==null)w=F.f9}v=e.r
if(!(v.a!==0)){v=q==null?t:q.e
if(v==null)v=F.eW}u=e.e
if(!(u.length!==0))u=q==null?t:q.f
n=m?o:n+" \xb7 "+o
m=e.w
if(m==null)m=q==null?t:q.r
return Az.qn(t,t,t,d.f,AA.fp,m,n,!0,e.c,"Artigo",d.r,"lei-seca-"+r+"-artigo-"+p,!1,t,t,t,l,v,"Art. "+p+"\xba \xb7 "+o,w,u,k)},
aZ7(d,e){var w
if(F.b.q(e.d).length===0)w=d.a==="cp"&&A.al4.V(0,"Art. "+e.a)
else w=!0
return w},
b_v(d,e,f){var w=0,v=C.l(x.H),u,t
var $async$b_v=C.h(function(g,h){if(g===1)return C.i(h,v)
for(;;)switch(w){case 0:if(!D.aZ7(f,e)){w=1
break}D.b_g(f.a,e.a)
t=$.cF()
t.ly(C.a([D.e7C(f,e)],x.v))
if(e.f.length===0&&e.w==null)new D.dMn(f,e,t).$0()
w=d.e!=null?3:4
break
case 3:w=5
return C.b(C.wY(d,null,null,null),$async$b_v)
case 5:case 4:case 1:return C.j(u,v)}})
return C.k($async$b_v,v)},
a3a(d,e,f){var w=null
return C.dk(F.M,w,new D.dBR(f,e),w,d,!0,!0,!0,S.dy,w,w,!1,!1,x.H)},
dw7(d,e,f,g,h,i,j,k){return C.ad(d,!1).ai(C.bk(new D.dwc(e,k,g,h,f,i,j),new C.ft("atalho-"+e,null),x.H))},
e8t(d){var w,v,u,t,s,r
for(w=d.toLowerCase().split(""),v=w.length,u=0,t="";u<v;++u){s=w[u]
r=F.nw.h(0,s)
t+=r==null?s:r}return t.charCodeAt(0)==0?t:t},
jJ:function jJ(d,e,f,g,h,i,j,k,l,m){var _=this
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
p9:function p9(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dCQ:function dCQ(){},
dCR:function dCR(){},
dCO:function dCO(){},
dCP:function dCP(d,e){this.a=d
this.b=e},
Ko:function Ko(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
amn:function amn(d,e,f,g){var _=this
_.d=d
_.e=e
_.f=f
_.r=""
_.w=g
_.x=!0
_.c=_.a=_.Q=_.z=_.y=null},
d2b:function d2b(d){this.a=d},
d1W:function d1W(d,e){this.a=d
this.b=e},
d1Y:function d1Y(d){this.a=d},
d1X:function d1X(d){this.a=d},
d1S:function d1S(d,e){this.a=d
this.b=e},
d1T:function d1T(d){this.a=d},
d1U:function d1U(d){this.a=d},
d1V:function d1V(d,e){this.a=d
this.b=e},
d1R:function d1R(d,e){this.a=d
this.b=e},
d1O:function d1O(d){this.a=d},
d1P:function d1P(){},
d1Q:function d1Q(d,e){this.a=d
this.b=e},
d1H:function d1H(){},
d1I:function d1I(d){this.a=d},
d1J:function d1J(d){this.a=d},
d1K:function d1K(d){this.a=d},
d1F:function d1F(){},
d1G:function d1G(){},
d1L:function d1L(d,e){this.a=d
this.b=e},
d1M:function d1M(d,e){this.a=d
this.b=e},
d1N:function d1N(d,e){this.a=d
this.b=e},
d21:function d21(d){this.a=d},
d23:function d23(d){this.a=d},
d24:function d24(d){this.a=d},
d25:function d25(d){this.a=d},
d22:function d22(d){this.a=d},
d26:function d26(d,e){this.a=d
this.b=e},
d27:function d27(d){this.a=d},
d20:function d20(d){this.a=d},
d29:function d29(d,e){this.a=d
this.b=e},
d2_:function d2_(d){this.a=d},
d1Z:function d1Z(){},
d28:function d28(d){this.a=d},
d2a:function d2a(d){this.a=d},
Tp:function Tp(d,e,f){this.c=d
this.d=e
this.a=f},
d5r:function d5r(d){this.a=d},
aii:function aii(d,e){this.c=d
this.a=e},
chI:function chI(d,e){this.a=d
this.b=e},
dA9:function dA9(d){this.a=d},
dMn:function dMn(d,e,f){this.a=d
this.b=e
this.c=f},
dBR:function dBR(d,e){this.a=d
this.b=e},
dBQ:function dBQ(d,e){this.a=d
this.b=e},
aMJ:function aMJ(d,e,f){this.c=d
this.d=e
this.a=f},
Se:function Se(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ahb:function ahb(d,e,f,g){var _=this
_.d=d
_.e=e
_.f=f
_.r=""
_.w=50
_.x=!0
_.y=!1
_.z=g
_.c=_.a=_.ay=_.ax=_.at=_.as=_.Q=null},
c8X:function c8X(d,e){this.a=d
this.b=e},
c8Y:function c8Y(d,e){this.a=d
this.b=e},
c8U:function c8U(d,e){this.a=d
this.b=e},
c8W:function c8W(d,e){this.a=d
this.b=e},
c8Z:function c8Z(d){this.a=d},
c9_:function c9_(d,e){this.a=d
this.b=e},
c94:function c94(d){this.a=d},
c95:function c95(d){this.a=d},
c96:function c96(d){this.a=d},
c8V:function c8V(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
c8T:function c8T(d,e){this.a=d
this.b=e},
c8S:function c8S(d,e,f){this.a=d
this.b=e
this.c=f},
c99:function c99(d){this.a=d},
c9a:function c9a(d){this.a=d},
c9b:function c9b(d){this.a=d},
c98:function c98(d,e){this.a=d
this.b=e},
c9c:function c9c(d){this.a=d},
c97:function c97(d,e){this.a=d
this.b=e},
c93:function c93(){},
c92:function c92(d,e){this.a=d
this.b=e},
c91:function c91(d,e,f){this.a=d
this.b=e
this.c=f},
c90:function c90(d,e){this.a=d
this.b=e},
dwc:function dwc(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
Tb:function Tb(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aTM:function aTM(d){var _=this
_.d=d
_.e=""
_.c=_.a=null},
cIk:function cIk(d){this.a=d},
cIl:function cIl(d){this.a=d},
cI4:function cI4(d){this.a=d},
cHW:function cHW(d,e){this.a=d
this.b=e},
cI3:function cI3(d){this.a=d},
cHX:function cHX(d){this.a=d},
cI5:function cI5(d,e){this.a=d
this.b=e},
cHV:function cHV(d,e){this.a=d
this.b=e},
Cl(){var w,v
try{w=$.b1().b
w===$&&C.f()
return w}catch(v){return null}},
aqh(){var w,v,u=null
try{w=D.Cl()
if(w==null)w=u
else{w=w.gaN().e.a
w=w==null?u:w.r
w=w==null?u:w.a}return w}catch(v){return u}},
aZy(){var w=0,v=C.l(x.b),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
var $async$aZy=C.h(function(b1,b2){if(b1===1){s.push(b2)
w=t}for(;;)switch(w){case 0:a7=D.Cl()
a8=D.aqh()
if(a7==null||a8==null){u=A.b7t
w=1
break}t=4
w=7
return C.b(a7.a0("lei_seca_audio_progresso").aD(0,y.z).aa("user_id",a8).pP(0,"ultimo_play_em",!1,!1).bD(200),$async$aZy)
case 7:r=b2
q=C.a([],x.u)
for(f=J.aj(r),e=x.f;f.t();){p=f.gC(f)
d=C.n(J.w(e.a(p),"slug"))
a0=C.n(J.w(p,"artigo"))
a1=J.A(J.w(p,"favorito"),!0)
a2=C.c8(J.w(p,"plays"))
a2=a2==null?null:F.l.a8(a2)
if(a2==null)a2=0
a3=J.w(p,"ultimo_play_em")
a3=C.ey(C.n(a3==null?"":a3))
a4=C.c8(J.w(p,"posicao_segundos"))
if(a4==null)a4=null
if(a4==null)a4=0
a5=C.c8(J.w(p,"duracao_segundos"))
if(a5==null)a5=null
if(a5==null)a5=0
J.bi(q,new D.vU(d,a0,a1,a2,a3,a4,a5,J.A(J.w(p,"concluido"),!0)))}o=q
n=A.Pv
t=9
q=x.z
w=12
return C.b(a7.h4("lei_seca_audio_em_alta",C.a5(["p_limite",25],x.N,q),q),$async$aZy)
case 12:m=b2
l=C.a([],x.W)
for(q=J.aj(x.j.a(m));q.t();){k=q.gC(q)
f=C.n(J.w(e.a(k),"slug"))
d=C.n(J.w(k,"artigo"))
a0=C.c8(J.w(k,"ouvintes"))
a0=a0==null?null:F.l.a8(a0)
if(a0==null)a0=0
a1=C.c8(J.w(k,"plays"))
a1=a1==null?null:F.l.a8(a1)
if(a1==null)a1=0
J.bi(l,new C.aQM([d,a0,a1,f]))}n=l
t=4
w=11
break
case 9:t=8
a9=s.pop()
j=C.a2(a9)
i=C.am(a9)
w=11
break
case 8:w=4
break
case 11:q=n
u=new D.Wb(o,q,!0)
w=1
break
t=2
w=6
break
case 4:t=3
b0=s.pop()
h=C.a2(b0)
g=C.am(b0)
u=A.b7s
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$aZy,v)},
dHa(d,e,f){return D.eLX(d,e,f)},
eLX(d,e,f){var w=0,v=C.l(x.y),u,t=2,s=[],r,q,p,o,n,m
var $async$dHa=C.h(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:o=D.Cl()
n=D.aqh()
if(o==null||n==null){u=!1
w=1
break}t=4
w=7
return C.b(o.a0("lei_seca_audio_progresso").hf(C.a5(["user_id",n,"slug",d,"artigo",e,"favorito",f,"updated_at",new C.aL(Date.now(),0,!1).cU().c4()],x.N,x.K),"user_id,slug,artigo"),$async$dHa)
case 7:u=!0
w=1
break
t=2
w=6
break
case 4:t=3
m=s.pop()
r=C.a2(m)
q=C.am(m)
u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$dHa,v)},
b_q(d){return D.eRy(d)},
eRy(d){var w=0,v=C.l(x.H),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$b_q=C.h(function(e,a0){if(e===1){s.push(a0)
w=t}for(;;)switch(w){case 0:h=D.Cl()
g=D.aqh()
if(h==null||g==null||d.gae(d)){w=1
break}t=4
r=new C.aL(Date.now(),0,!1).cU().c4()
q=C.a([],x.t)
for(l=d.gS(d),k=x.N,j=x.z;l.t();){p=l.gC(l)
o=J.b00(p,"-Art. ")
if(o<=0)continue
J.bi(q,C.a5(["user_id",g,"slug",J.dNi(p,0,o),"artigo",J.a3Y(p,o+6),"favorito",!0,"updated_at",r],k,j))}if(J.aq(q)===0){w=1
break}w=7
return C.b(h.a0("lei_seca_audio_progresso").hf(q,"user_id,slug,artigo"),$async$b_q)
case 7:t=2
w=6
break
case 4:t=3
f=s.pop()
n=C.a2(f)
m=C.am(f)
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$b_q,v)},
b_g(d,e){return D.eP5(d,e)},
eP5(d,e){var w=0,v=C.l(x.H),u,t=2,s=[],r,q,p,o,n,m
var $async$b_g=C.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:n=D.Cl()
if(n==null||D.aqh()==null){w=1
break}t=4
p=x.z
w=7
return C.b(n.h4("lei_seca_audio_registrar_play",C.a5(["p_slug",d,"p_artigo",e],x.N,p),p),$async$b_g)
case 7:t=2
w=6
break
case 4:t=3
m=s.pop()
r=C.a2(m)
q=C.am(m)
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$b_g,v)},
dED(d){return D.eIY(d)},
eIY(a3){var w=0,v=C.l(x.x),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$dED=C.h(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:a0=D.Cl()
a1=D.aqh()
if(a0==null||a1==null){u=A.F9
w=1
break}t=4
w=7
return C.b(a0.a0("lei_seca_audio_progresso").aD(0,y.z).aa("user_id",a1).aa("slug",a3).bD(1000),$async$dED)
case 7:r=a5
q=C.a([],x.u)
for(m=J.aj(r),l=x.f;m.t();){p=m.gC(m)
k=C.n(J.w(l.a(p),"slug"))
j=C.n(J.w(p,"artigo"))
i=J.A(J.w(p,"favorito"),!0)
h=C.c8(J.w(p,"plays"))
h=h==null?null:F.l.a8(h)
if(h==null)h=0
g=J.w(p,"ultimo_play_em")
g=C.ey(C.n(g==null?"":g))
f=C.c8(J.w(p,"posicao_segundos"))
if(f==null)f=null
if(f==null)f=0
e=C.c8(J.w(p,"duracao_segundos"))
if(e==null)e=null
if(e==null)e=0
J.bi(q,new D.vU(k,j,i,h,g,f,e,J.A(J.w(p,"concluido"),!0)))}u=q
w=1
break
t=2
w=6
break
case 4:t=3
a2=s.pop()
o=C.a2(a2)
n=C.am(a2)
u=A.F9
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$dED,v)},
dKN(d,e,f,g){return D.eP7(d,e,f,g)},
eP7(d,e,f,g){var w=0,v=C.l(x.H),u,t=2,s=[],r,q,p,o,n,m
var $async$dKN=C.h(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:n=D.Cl()
if(n==null||D.aqh()==null||e<=0){w=1
break}t=4
p=x.z
w=7
return C.b(n.h4("lei_seca_audio_registrar_progresso",C.a5(["p_slug",g,"p_artigo",d,"p_posicao_segundos",f,"p_duracao_segundos",e],x.N,p),p),$async$dKN)
case 7:t=2
w=6
break
case 4:t=3
m=s.pop()
r=C.a2(m)
q=C.am(m)
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$dKN,v)},
dDB(a0){var w=0,v=C.l(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$dDB=C.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:h=D.Cl()
g=F.b.q(a0)
f=C.V("[%(),*]",!0,!1,!1,!1)
e=F.b.q(C.a7(g,f," "))
if(h==null||J.aq(e)<2){u=K.bk
w=1
break}t=4
r=h.a0("vade_mecum_artigos").aD(0,"numero,epigrafe,texto,audio_url,lei_id,vade_mecum_leis!inner(slug,nome,categoria)").r7("audio_url","is",null).Vq("audio_url","")
q=C.b9(e,null)
r=q!=null?r.aa("numero",C.n(q)):r.jT("epigrafe.ilike.%"+C.n(e)+"%,texto.ilike.%"+C.n(e)+"%")
w=7
return C.b(r.bD(30).aL(0,F.bj),$async$dDB)
case 7:p=a2
o=C.a([],x.t)
for(g=J.aj(p),f=x.f,k=x.N,j=x.z;g.t();){n=g.gC(g)
J.bi(o,C.bT(f.a(n),k,j))}u=o
w=1
break
t=2
w=6
break
case 4:t=3
d=s.pop()
m=C.a2(d)
l=C.am(d)
u=K.bk
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$dDB,v)},
aq3(d,e){return D.eES(d,e)},
eES(d,e){var w=0,v=C.l(x.N),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g
var $async$aq3=C.h(function(f,a0){if(f===1){s.push(a0)
w=t}for(;;)switch(w){case 0:i=D.Cl()
if(i==null){u=""
w=1
break}n=["slug","tabela_nome","id"],m=n.length,l=0
case 3:if(!(l<m)){w=5
break}r=n[l]
t=7
w=10
return C.b(i.a0("vade_mecum_leis").aD(0,"id").aa(r,d).bD(1).f_().aL(0,F.fB),$async$aq3)
case 10:q=a0
k=q
k=k==null?null:J.w(k,"id")
p=F.b.q(C.n(k==null?"":k))
if(J.aq(p)!==0){k=p
u=k
w=1
break}t=2
w=9
break
case 7:t=6
h=s.pop()
w=9
break
case 6:w=2
break
case 9:case 4:++l
w=3
break
case 5:n=F.b.q(e)
w=n.length!==0?11:12
break
case 11:t=14
m=i.a0("vade_mecum_leis").aD(0,"id")
w=17
return C.b(C.jy(m.eE(m.eF("nome","ilike."+n)),m.$ti.c).bD(1).f_().aL(0,F.fB),$async$aq3)
case 17:o=a0
m=o
n=m==null?null:J.w(m,"id")
n=F.b.q(C.n(n==null?"":n))
u=n
w=1
break
t=2
w=16
break
case 14:t=13
g=s.pop()
u=""
w=1
break
w=16
break
case 13:w=2
break
case 16:case 12:u=""
w=1
break
case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$aq3,v)},
aZc(d,e){return D.eIl(d,e)},
eIl(d,e){var w=0,v=C.l(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$aZc=C.h(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:g=D.Cl()
if(g==null){u=K.bk
w=1
break}t=4
w=7
return C.b(D.aq3(e,d),$async$aZc)
case 7:r=a1
if(J.aq(r)===0){u=K.bk
w=1
break}w=8
return C.b(g.a0("vade_mecum_artigos").aD(0,"numero,epigrafe,texto,ordem,capitulo,audio_url,audio_duracao_segundos").aa("lei_id",r).cb(0,"ordem",!0).bD(5000).aL(0,F.dW),$async$aZc)
case 8:q=a1
p=C.a([],x.t)
for(l=J.aj(q),k=x.f,j=x.N,i=x.z;l.t();){o=l.gC(l)
J.bi(p,C.bT(k.a(o),j,i))}u=p
w=1
break
t=2
w=6
break
case 4:t=3
f=s.pop()
n=C.a2(f)
m=C.am(f)
u=K.bk
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$aZc,v)},
aZi(d,e){return D.eIq(d,e)},
eIq(d,e){var w=0,v=C.l(x.h),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$aZi=C.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=D.Cl()
if(l==null){u=null
w=1
break}t=4
w=7
return C.b(D.aq3(e,""),$async$aZi)
case 7:r=g
if(J.aq(r)===0){u=null
w=1
break}w=8
return C.b(l.a0("vade_mecum_artigos").aD(0,"numero,epigrafe,texto,audio_url,audio_roteiro,audio_transcricao,audio_ideia_titulo,audio_ideia_central,audio_ideia_complemento,audio_resumo_cornell,audio_formula,audio_termos,audio_exemplo").aa("lei_id",r).aa("numero",d).bD(1).f_().aL(0,F.bj),$async$aZi)
case 8:q=g
n=q==null?null:C.bT(q,x.N,x.z)
u=n
w=1
break
t=2
w=6
break
case 4:t=3
k=s.pop()
p=C.a2(k)
o=C.am(k)
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$aZi,v)},
vU:function vU(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
Wb:function Wb(d,e,f){this.a=d
this.b=e
this.c=f},
bcC:function bcC(){},
bcB:function bcB(){},
Hc:function Hc(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h}},A,B,E,A3,H,A4,M,A5,A6,A7,A8,A9,Aa,Ab,Ac,L,N,Ad,Ae,Af,Ag,R,Ah,S,Ai,T,Aj,Ak,U,Al,P,Am,An,V,Ao,Q,Ap,Aq,Ar,W,G,I,X,Y,K,As,At,Au,Z,Av,Aw,Ax,O,Ay,Az,AA,AB,AC,AD
J=c[1]
C=c[0]
F=c[2]
A_=c[459]
A0=c[460]
A1=c[190]
A2=c[180]
D=a.updateHolder(c[18],D)
A=c[775]
B=c[131]
E=c[777]
A3=c[201]
H=c[103]
A4=c[785]
M=c[790]
A5=c[786]
A6=c[778]
A7=c[447]
A8=c[372]
A9=c[187]
Aa=c[787]
Ab=c[365]
Ac=c[642]
L=c[173]
N=c[375]
Ad=c[374]
Ae=c[781]
Af=c[623]
Ag=c[261]
R=c[791]
Ah=c[377]
S=c[362]
Ai=c[784]
T=c[748]
Aj=c[251]
Ak=c[279]
U=c[779]
Al=c[776]
P=c[489]
Am=c[743]
An=c[290]
V=c[598]
Ao=c[198]
Q=c[241]
Ap=c[189]
Aq=c[729]
Ar=c[728]
W=c[210]
G=c[788]
I=c[789]
X=c[217]
Y=c[211]
K=c[252]
As=c[406]
At=c[792]
Au=c[289]
Z=c[357]
Av=c[395]
Aw=c[780]
Ax=c[216]
O=c[206]
Ay=c[782]
Az=c[229]
AA=c[390]
AB=c[783]
AC=c[200]
AD=c[199]
D.jJ.prototype={
gaq(){return this.b}}
D.p9.prototype={}
D.Ko.prototype={
K(){var w=null,v=$.ay()
return new D.amn(new C.cj(F.aW,v),C.kg(!0,w,!0,!0,w,w,!1),new C.e8(0,!0,w,w,w,C.a([],x.d),v),C.a([],x.m))}}
D.amn.prototype={
gade(){var w=this.z
return w==null?this.z=K.bk:w},
a2(){var w,v=this
v.a7()
v.ZJ()
w=v.a
if(w.c!=null&&w.d!=null)$.aJ.p1$.push(new D.d2b(v))},
Yj(){var w=0,v=C.l(x.H),u=this,t,s,r
var $async$Yj=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:r=u.a.c
r.toString
t=u.p9(r)
if(t==null){s=u.a.e
if(s==null)s=r.toUpperCase()
t=new D.jJ(r,s,r.toUpperCase(),"",1,F.bb,F.aO,"C\xf3digos",0,0)}r=u.c
r.toString
w=2
return C.b(D.a3a(r,u.a.d,t),$async$Yj)
case 2:return C.j(null,v)}})
return C.k($async$Yj,v)},
ZJ(){var w=0,v=C.l(x.H),u,t=this,s,r,q,p
var $async$ZJ=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:w=3
return C.b(D.aqo(),$async$ZJ)
case 3:p=e
if(t.c==null){w=1
break}s=C.H(x.N,x.k)
for(r=J.aj(p);r.t();){q=D.eMQ(r.gC(r))
if(q!=null)s.m(0,q.a,q)}t.l(new D.d1W(t,s))
case 1:return C.j(u,v)}})
return C.k($async$ZJ,v)},
p(){var w=this,v=w.y
if(v!=null)v.T(0)
v=w.d
v.a1$=$.ay()
v.Y$=0
w.e.p()
w.f.p()
w.a5()},
gaHf(){var w,v,u,t=C.a([],x.m)
for(w=0;w<8;++w){v=A.cwt[w]
u=this.w
if(u.length===0)u=A.mk
F.c.v(t,new C.R(u,new D.d1Y(v),C.a_(u).i("R<1>")))}return t},
gaEC(){var w,v,u,t=C.H(x.N,x.S)
for(w=0;w<10;++w){v=A.cJa[w]
u=this.w
if(u.length===0)u=A.mk
t.m(0,v,new C.R(u,new D.d1X(v),C.a_(u).i("R<1>")).gD(0))}return t},
bzp(d){var w,v=this
v.l(new D.d1S(v,d))
w=v.y
if(w!=null)w.T(0)
if(F.b.q(d).length<2){v.l(new D.d1T(v))
return}v.l(new D.d1U(v))
v.y=C.cz(F.dt,new D.d1V(v,d))},
a41(d){return this.bPI(d)},
bPI(d){var w=0,v=C.l(x.H),u,t=this,s,r,q,p,o,n
var $async$a41=C.h(function(e,f){if(e===1)return C.i(f,v)
for(;;)switch(w){case 0:r=J.w(d,"vade_mecum_leis")
q=x.f.b(r)
p=q?D.jU(J.w(r,"slug")):""
o=q?D.jU(J.w(r,"nome")):""
n=t.p9(p)
if(n==null)n=new D.jJ(p,o,p.toUpperCase(),"",1,F.bb,F.aO,D.dTL(C.a5(["slug",p,"nome",o,"categoria",q?J.w(r,"categoria"):""],x.N,x.z)),0,0)
s=C.fn(D.dTz(C.a([d],x.t)))
if(s==null||F.b.q(s.d).length===0){w=1
break}q=t.c
q.toString
w=3
return C.b(D.b_v(q,s,n),$async$a41)
case 3:case 1:return C.j(u,v)}})
return C.k($async$a41,v)},
bzm(d){var w,v,u=this.w
if(u.length===0)u=A.mk
w=C.a_(u).i("R<1>")
v=C.G(new C.R(u,new D.d1O(d),w),w.i("K.E"))
F.c.b9(v,new D.d1P())
u=this.c
u.toString
C.ad(u,!1).ai(C.bk(new D.d1Q(d,v),null,x.z))},
p9(d){var w,v,u,t,s,r=this.w
if(r.length===0)r=A.mk
w=r.length
v=0
for(;v<r.length;r.length===w||(0,C.I)(r),++v){u=r[v]
t=u.a
if(t!==d){s=A.Qk.h(0,t)
t=(s==null?t:s)===d}else t=!0
if(t)return u}for(v=0;v<10;++v){u=A.mk[v]
if(u.a===d)return u}return null},
mh(d){return this.b8t(d)},
b8t(a0){var w=0,v=C.l(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$mh=C.h(function(a1,a2){if(a1===1)return C.i(a2,v)
for(;;)switch(w){case 0:w=3
return C.b(B.HR("lei-seca"),$async$mh)
case 3:d=a2
w=4
return C.b(D.b_q(d),$async$mh)
case 4:w=5
return C.b(D.aZy(),$async$mh)
case 5:s=a2
if(t.c==null){w=1
break}r=C.cm(d,x.N)
r.v(0,s.gc0g())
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
if(q.length===0)q=A.mk
p=F.c.cf(q,0,new D.d1H())
q=t.c
q.toString
o=s.c?"Seu avan\xe7o na Lei Seca em \xe1udio, salvo na sua conta.":"Seu avan\xe7o na Lei Seca em \xe1udio, com n\xfamero real."
n=s.gaa0().length
if(s.gaa0().length===0)m="Ou\xe7a uma audioaula e ela aparece aqui."
else{m=s.gcaT()
l=s.gaTA()
k=s.gaTA()===1?"lei":"leis"
k=""+m+" plays em "+l+" "+k+", salvo na conta."
m=k}r=r.a
l=r===0?"Toque no marcador de um artigo para favoritar.":"Artigos que voc\xea marcou para voltar depois."
k=t.w
j=k.length===0
k=(j?A.mk:k).length
j=j?"Cat\xe1logo completo ainda carregando, principais na tela.":"Principais primeiro, depois as categorias do Vade Mecum."
w=12
return C.b(D.dw7(q,"lei-seca-desempenho",F.bb,o,F.f8,C.a([new L.eC(""+n+" artigos ouvidos",m,F.cV,null,new D.d1I(t)),new L.eC(""+r+" favoritos",l,F.cT,null,new D.d1J(t)),new L.eC(""+p+" artigos com audioaula pronta","Pilotos dos c\xf3digos, artigos 1 a 3 de cada um e CP 1 a 5.",F.du,null,new D.d1K(t)),new L.eC(""+k+" leis no cat\xe1logo",j,F.aO,null,null)],x.Y),"","Desempenho"),$async$mh)
case 12:w=7
break
case 9:q=t.c
q.toString
o=C.a([],x.Y)
for(r=C.dd(r,r.r,C.N(r).c),n=r.$ti.c;r.t();){m=r.d
if(m==null)m=n.a(m)
l=C.h6(m,"-Art. "," \xb7 Art. ",0)
k=t.p9(F.c.gN(m.split("-Art. ")))
k=k==null?null:k.f
o.push(new L.eC(l,"Toque para abrir a lei deste artigo.",Al.kl,k,new D.d1L(t,m)))}w=13
return C.b(D.dw7(q,"lei-seca-favoritos",F.bb,"Artigos da Lei Seca que voc\xea marcou, salvos na conta.",F.cT,o,"Nenhum favorito ainda. Abra uma lei e toque no marcador de um artigo.","Favoritos"),$async$mh)
case 13:w=7
break
case 10:r=t.c
r.toString
q=C.a([],x.Y)
for(o=s.gaa0(),n=o.length,i=0;i<o.length;o.length===n||(0,C.I)(o),++i){h=o[i]
m=h.a
l=t.p9(m)
l=l==null?null:l.c
if(l==null)l=m
k=t.p9(m)
k=k==null?null:k.b
if(k==null)k=m
j=h.d
g=j===1?"play":"plays"
m=t.p9(m)
m=m==null?null:m.f
q.push(new L.eC(l+" \xb7 Art. "+h.b,k+" \xb7 "+j+" "+g,Z.ey,m,new D.d1M(t,h)))}w=14
return C.b(D.dw7(r,"lei-seca-recentes",F.bb,"O que voc\xea ouviu por \xfaltimo na Lei Seca, salvo na conta.",F.dY,q,"Nada ouvido ainda nesta fun\xe7\xe3o. Comece pelos principais c\xf3digos.","Recentes"),$async$mh)
case 14:w=7
break
case 11:r=t.c
r.toString
q=C.a([],x.Y)
for(o=s.b,n=o.length,i=0;i<o.length;o.length===n||(0,C.I)(o),++i){h=o[i]
m=h.a
l=t.p9(m[3])
l=l==null?null:l.c
if(l==null)l=m[3]
k=m[0]
j=t.p9(m[3])
j=j==null?null:j.b
if(j==null)j=m[3]
g=m[2]
f=m[1]
e=f===1?"ouvinte":"ouvintes"
m=t.p9(m[3])
m=m==null?null:m.f
q.push(new L.eC(l+" \xb7 Art. "+k,j+" \xb7 "+g+" plays de "+f+" "+e,Ab.qQ,m,new D.d1N(t,h)))}w=15
return C.b(D.dw7(r,"lei-seca-em-alta",F.bb,"Artigos mais ouvidos por todos os usu\xe1rios.",F.dO,q,"Nenhum play registrado ainda. O Em Alta nasce dos plays reais de todos os usu\xe1rios.","Em Alta"),$async$mh)
case 15:w=7
break
case 7:case 1:return C.j(u,v)}})
return C.k($async$mh,v)},
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l="lei-seca-audio",k="Buscar lei, sigla ou artigo com \xe1udio",j=F.b.q(n.r).toLowerCase(),i=j.length===0
if(i)w=A.cud
else{v=n.w
if(v.length===0)v=A.mk
u=C.a_(v).i("R<1>")
w=C.G(new C.R(v,new D.d21(j),u),u.i("K.E"))}v=n.f
u=Ax.IM(AC.a3d(new D.d22(n),new D.d23(n),new D.d24(n),new D.d25(n)),n.d,n.e,k,"Busca s\xf3 da Lei Seca, resultado de artigo toca play",l,F.bb,F.da,"Ou\xe7a a lei seca artigo por artigo, principais c\xf3digos primeiro.","assets/images/lei-seca-painel.webp",n.gbzo(),m,"Lei Seca","em \xe1udio")
if(!i){i=x.p
t=C.a([],i)
s=n.Q
if(s===!0)t.push(A.b7o)
if(J.ch(n.gade())){s=C.a([A.esC,F.Z],i)
for(r=J.aj(n.gade());r.t();){q=r.gC(r)
F.c.v(s,C.a([new D.aMJ(q,new D.d26(n,q),m),F.Z],i))}s.push(F.aa)
F.c.v(t,s)}if(w.length===0&&J.bG(n.gade()))t.push(A.dgI)
else for(s=w.length,p=0;p<w.length;w.length===s||(0,C.I)(w),++p)F.c.v(t,C.a([new D.aii(w[p],m),F.Z],i))
i=C.x(t,F.j,m,F.d,F.e,0,F.i)}else{i=C.a([],x.U)
for(p=0;p<10;++p){o=A.cb6[p]
t=n.gaEC().h(0,o.a)
if((t==null?0:t)>0)i.push(o)}i=C.a([new C.WA(new D.d27(n),m),F.bn,F.Cy,F.bn,new C.HP(new D.d28(n),new D.d29(n,d),F.bb,n.gaEC(),i,m)],x.p)
if(n.x)i.push(A.dfa)
else if(n.w.length===0)i.push(A.deR)
i=C.x(i,F.n,m,F.d,F.e,0,F.i)}t=x.p
return C.by(m,F.M,new C.aN(F.V,m,F.a0,F.t,C.a([C.bo(!0,m,C.a([u,new C.B(E.Mm,i,m)],t),v,m,E.M_,m,m,F.A,!1),Ap.GY(l,F.bb,320,new D.d2a(n),m,k,v)],t),m),m,m,m)}}
D.Tp.prototype={
A(d){var w,v=null,u=C.ac(d,F.by,x.w).w,t=C.a0(C.d(this.c,v,1,F.w,v,v,F.HV,v,v,v),1),s=this.d,r=s.length,q=r===1?"lei":"leis",p=x.p
q=C.a([C.M(C.a([new C.dK(new D.d5r(d),"Voltar",v),t,C.d(""+r+" "+q,v,v,v,v,v,P.eY,v,v,v)],p),F.j,v,F.d,F.e,0,v,v),F.y],p)
t=s.length
if(t===0)q.push(A.df6)
else for(w=0;w<s.length;s.length===t||(0,C.I)(s),++w)F.c.v(q,C.a([new D.aii(s[w],v),F.Z],p))
return C.by(v,F.M,C.bo(!0,v,q,v,v,new C.O(16,u.r.b+8,16,28),v,v,F.A,!1),v,v,v)},
gaq(){return this.c}}
D.aii.prototype={
A(d){var w,v=null,u=C.r(16),t=this.c,s=C.r(16),r=t.f,q=C.ak(t.r,r,v,v,v,26),p=C.d(t.b,v,v,v,v,v,E.Tb,v,v,v),o=C.d(t.d,v,v,v,v,v,Ac.Ax,v,v,v),n=x.p
r=C.a([C.d(t.c,v,v,v,v,v,C.af(v,v,r,v,v,v,v,v,v,v,v,12,v,v,F.K,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),F.P,new B.ZF(t.e,v)],n)
w=t.x
if(w>0)F.c.v(r,C.a([F.P,C.d(""+w+" artigos",v,v,v,v,v,T.mH,v,v,v)],n))
r.push(F.P)
w=t.y
r.push(C.d(w>0?""+w+" com \xe1udio":"\xe1udio em produ\xe7\xe3o",v,v,v,v,v,T.mH,v,v,v))
return C.aY(!1,F.G,!0,u,C.aB(!1,s,!0,new C.B(F.bf,C.M(C.a([new C.ab(48,48,q,v),F.W,C.a0(C.x(C.a([p,F.aD,o,F.ad,C.M(r,F.j,v,F.d,F.e,0,v,v)],n),F.n,v,F.d,F.e,0,F.i),1),V.i3],n),F.j,v,F.d,F.e,0,v,v),v),v,!0,v,v,v,v,new C.z("lei-seca-audio-lei-"+t.a,x.O),v,v,v,v,v,v,new D.chI(this,d),v,v,v,v,v,v,v),F.h,F.x,0,v,v,v,v,v,F.T)}}
D.aMJ.prototype={
A(d){var w="epigrafe",v=null,u=this.c,t=J.P(u),s=t.h(u,"vade_mecum_leis"),r=x.f.b(s)?D.jU(J.w(s,"nome")):"",q=D.jU(t.h(u,"numero"))
u=D.jU(t.h(u,w)).length!==0?D.jU(t.h(u,w)):D.jU(t.h(u,"texto"))
return O.ot(v,v,!1,F.bb,!0,v,v,v,this.d,v,v,u,"Art. "+q+" \xb7 "+r,v)}}
D.Se.prototype={
K(){return new D.ahb(new C.cj(F.aW,$.ay()),C.kg(!0,null,!0,!0,null,null,!1),C.a([],x.o),C.au(x.N))}}
D.ahb.prototype={
ga2D(){var w=this.as
return w==null?this.as=C.H(x.N,x.F):w},
a2(){var w,v=this
v.a7()
w=v.a.e
if(w!=null){w=C.n(w)
v.r=w
v.d.sd2(0,w)}v.a.d.af(0,v.gaEB())
$.cF().af(0,v.gavM())
v.ay=!0
v.GT()
v.I5()},
GT(){var w=0,v=C.l(x.H),u,t=this,s,r
var $async$GT=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:w=3
return C.b(B.HR("lei-seca"),$async$GT)
case 3:r=e
if(t.c!=null)t.l(new D.c8X(t,r))
w=4
return C.b(D.b_q(r),$async$GT)
case 4:w=5
return C.b(D.dED(t.a.c.a),$async$GT)
case 5:s=e
if(t.c==null){w=1
break}t.l(new D.c8Y(t,s))
case 1:return C.j(u,v)}})
return C.k($async$GT,v)},
Qs(d){return this.bby(d)},
bby(d){var w=0,v=C.l(x.H),u=this,t,s,r,q
var $async$Qs=C.h(function(e,f){if(e===1)return C.i(f,v)
for(;;)switch(w){case 0:t=d.a
s="Art. "+t
w=2
return C.b(B.Ar("lei-seca",u.a.c.a+"-"+s,u.z),$async$Qs)
case 2:r=f
q=u.a.c.a
w=3
return C.b(D.dHa(q,t,r.k(0,q+"-"+s)),$async$Qs)
case 3:if(u.c!=null)u.l(new D.c8U(u,r))
return C.j(null,v)}})
return C.k($async$Qs,v)},
p(){var w,v=this
v.aJ0(!0)
w=v.ay
if(w===!0)$.cF().W(0,v.gavM())
v.a.d.W(0,v.gaEB())
w=v.d
w.a1$=$.ay()
w.Y$=0
v.e.p()
v.a5()},
bzq(){var w,v,u=this,t=u.a.d
if(t.f.length===0)return
t=t.gbx(t).at
t.toString
w=u.a.d
w=w.gbx(w).Q
w.toString
if(t>w-600){v=u.gaED().length
if(u.w<v)u.l(new D.c8W(u,v))}},
I5(){return this.bgX()},
bgX(){var w=0,v=C.l(x.H),u,t=this,s,r,q,p
var $async$I5=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:q={}
t.l(new D.c8Z(t))
s=t.a.c
w=3
return C.b(D.aZc(s.b,s.a),$async$I5)
case 3:r=e
q.a=r
w=J.bG(r)?4:5
break
case 4:s=t.a.c
p=q
w=6
return C.b(Y.a3h(s.b,s.a,""),$async$I5)
case 6:p.a=e
case 5:if(t.c==null){w=1
break}t.l(new D.c9_(q,t))
case 1:return C.j(u,v)}})
return C.k($async$I5,v)},
bjQ(d){var w=this.ga2D().h(0,d.a)
w=w==null?null:w.w
return w===!0},
gaED(){var w,v,u,t=this,s=D.aYF(t.r),r=t.a.e
if(r!=null&&s===C.n(r)){w=t.f
v=C.a_(w).i("R<1>")
w=C.G(new C.R(w,new D.c94(r),v),v.i("K.E"))
return w}w=t.f
if(s.length===0){w=C.G(w,x.G)
u=w}else{v=C.a_(w).i("R<1>")
u=C.G(new C.R(w,new D.c95(s),v),v.i("K.E"))}w=t.Q
switch(w==null?"todos":w){case"concluidos":w=C.a_(u).i("R<1>")
w=C.G(new C.R(u,t.gaz1(),w),w.i("K.E"))
break
case"favoritos":w=C.a_(u).i("R<1>")
w=C.G(new C.R(u,new D.c96(t),w),w.i("K.E"))
break
default:w=u
break}return w},
bcc(){var w,v,u,t,s,r,q,p=this,o=$.cF(),n=o.gfa(),m=p.a.c.a,l="lei-seca-"+m+"-artigo-"
if(n==null||!F.b.O(n.a,l))return
w=n.a
v=F.b.aC(w,l.length)
u=p.at
if(u!==w){p.at=w
p.ax=null
if(u!=null)D.b_g(m,v)}t=F.m.ah(o.as.a,1000)/1000
o=o.at
o=o==null?null:F.m.ah(o.a,1000)
s=(o==null?0:o)/1000
if(s<=0)return
r=p.ga2D().h(0,v)
o=r==null?null:r.w
q=o===!0||t>=s*0.95||s-t<=5
if(p.c!=null)p.l(new D.c8V(p,v,r,t,s,q))
p.bLp()},
aJ0(d){var w,v,u,t,s,r=$.cF(),q=r.gfa(),p=this.a.c.a,o="lei-seca-"+p+"-artigo-"
if(q==null||!F.b.O(q.a,o))return
w=F.m.ah(r.as.a,1000)/1000
v=r.at
v=v==null?null:F.m.ah(v.a,1000)
u=(v==null?0:v)/1000
if(u<=0)return
t=this.ax
s=!r.r||u-w<=5
if(!d&&!s&&t!=null&&Math.abs(w-t)<5)return
this.ax=w
D.dKN(F.b.aC(q.a,o.length),u,w,p)},
bLp(){return this.aJ0(!1)},
Sm(d){return this.bPH(d)},
bPH(d){var w=0,v=C.l(x.H),u=this,t,s
var $async$Sm=C.h(function(e,f){if(e===1)return C.i(f,v)
for(;;)switch(w){case 0:s=u.a.c
u.at="lei-seca-"+s.a+"-artigo-"+d.a
t=u.c
t.toString
w=2
return C.b(D.b_v(t,d,s),$async$Sm)
case 2:return C.j(null,v)}})
return C.k($async$Sm,v)},
bzn(d){var w=null,v=this.c
v.toString
C.dk(A6.ow,w,new D.c8T(this,d),w,v,!0,!0,!0,S.dy,w,w,!1,!1,x.H)},
A(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.a.c,h=k.f,g=h.length,f=new C.R(h,k.gaz1(),C.a_(h).i("R<1>")).gD(0)
h=k.f
w=new C.R(h,new D.c99(i),C.a_(h).i("R<1>")).gD(0)
h=g===0
v=h?0:f/g
u=k.a.d
t=C.aS(C.t(j,j,F.h,j,j,new C.u(U.ev,j,j,C.r(999),j,j,F.k),j,5,j,j,j,j,j,44),j,j,j)
s=""+g
r=""+f
q=x.p
p=i.a
o=x.O
n=C.M(C.a([C.a0(C.x(C.a([C.d(i.b,j,j,j,j,j,A8.avL,j,j,j),F.cD,C.d(s+" artigos \xb7 "+w+" com \xe1udio \xb7 "+r+" conclu\xeddos",j,j,j,j,j,P.eY,j,j,j)],q),F.n,j,F.d,F.e,0,F.i),1),C.b6(j,F.ju,j,j,Ah.e8,j,new C.z("fechar-folha-artigos-"+p,o),new D.c9a(d),j,j,j,"Fechar",j)],q),F.j,j,F.d,F.e,0,j,j)
s=h?"Carregando os artigos desta lei":r+" de "+s+" artigos conclu\xeddos"
r=i.f
h=h?j:F.l.ac(v*100)
m=AD.vw(new C.z("lei-seca-audio-busca-"+p,o),j,k.d,r,"Buscar artigo em "+i.c,k.e,new D.c9b(k),j)
l=k.Q
if(l==null)l="todos"
return C.cg(!0,Q.nK(j,F.t,u,F.D,F.bC,j,j,!1,j,j,F.A,C.a([new Q.da(new C.B(A.b4i,C.x(C.a([t,F.aa,n,F.y,new A1.ya(s,v,r,h,j,j,j,new C.z("progresso-folha-lei-seca-"+p,o),j),F.aa,m,F.y,new C.hl(new A2.HT(l,r,new D.c9c(k),Aw.FB,"folha-lei-seca",j),new C.z("alternancia-folha-lei-seca-"+p,o)),F.aa],q),F.n,j,F.d,F.e,0,F.i),j),j),k.bzs()],q)),F.X,!1)},
bzs(){var w,v,u,t=this,s=null
if(t.x)return new C.iq(E.ul,new Q.da(new O.ql(8,new C.z("lei-seca-esqueleto-artigos-"+t.a.c.a,x.O)),s),s)
if(t.y)return W.Qn(C.aS(C.x(C.a([F.E8,F.y,A.efb,F.aa,C.ct(F.cQ,s,t.gbzr(),s)],x.p),F.j,s,F.d,F.H,0,F.i),s,s,s),!1)
w=t.gaED()
if(w.length===0){v=t.Q
switch(v==null?"todos":v){case"concluidos":v="Nenhum artigo conclu\xeddo ainda nesta lei. Ou\xe7a at\xe9 o fim e ele aparece aqui."
break
case"favoritos":v="Nenhum favorito ainda. Toque no marcador de um artigo para ele aparecer aqui."
break
default:v="Nenhum artigo encontrado nesta lei."
break}return W.Qn(C.aS(new C.B(F.cd,C.d(v,s,s,s,s,s,F.bN,F.I,s,s),s),s,s,s),!1)}u=C.c3(w,0,C.cw(t.w,"count",x.S),C.a_(w).c).bm(0)
return new C.iq(E.ul,A9.JG(new D.c92(t,u),u.length,s,new D.c93()),s)}}
D.Tb.prototype={
K(){return new D.aTM(new C.cj(F.aW,$.ay()))},
gaq(){return this.d}}
D.aTM.prototype={
p(){var w=this.d
w.a1$=$.ay()
w.Y$=0
this.a5()},
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=D.e8t(F.b.q(n.e)),k=n.a
if(l.length===0)w=k.w
else{k=k.w
v=C.a_(k).i("R<1>")
w=C.G(new C.R(k,new D.cIk(l),v),v.i("K.E"))}k=n.a
v=k.c
u=x.O
t=x.p
k=C.a([new C.dK(new D.cIl(d),"Voltar",new C.z("voltar-tela-atalho-"+v,u)),F.W,C.ak(k.f,k.r,m,m,m,28),F.ah,C.a0(C.d(k.d,m,1,F.w,m,m,Ad.pv,m,m,m),1)],t)
s=n.a.w.length
if(s!==0)k.push(C.d(""+w.length+" de "+s,m,m,m,m,m,E.U8,m,m,m))
k=C.M(k,F.j,m,F.d,F.e,0,m,m)
s=n.a
r=C.d(s.e,m,m,m,m,m,Ae.Ai,m,m,m)
q=s.c
p=s.d
o=n.e.length===0?m:C.b6(m,m,m,m,Ar.Ef,m,new C.z("limpar-busca-tela-atalho-"+q,u),new D.cI3(n),m,m,m,"Limpar busca",m)
q=C.cT(m,F.r,!1,m,!0,F.t,m,C.cV(),n.d,m,m,m,m,m,2,C.ed(m,new C.cb(4,C.r(16),F.z),m,m,m,m,m,m,!0,new C.cb(4,C.r(16),F.z),m,m,m,m,m,F.x,!0,m,m,m,m,new C.cb(4,C.r(16),new C.as(s.r,1,F.C,-1)),m,m,m,m,m,m,m,m,F.bN,"Buscar em "+p,m,m,m,m,m,m,m,m,m,m,!0,!0,!1,m,Aq.Ok,m,m,m,m,m,m,o,m,m,m,m,m,m),F.D,!0,m,m,!0,m,!1,m,F.aJ,m,m,m,new C.z("busca-tela-atalho-"+q,u),m,m,m,m,m,1,m,m,!1,"\u2022",m,new D.cI4(n),m,m,m,!1,m,m,!1,m,!0,m,F.an,m,m,m,m,m,m,m,m,m,m,m,F.bB,!0,F.ai,m,F.aR,m,F.jP,m,m)
s=w.length
if(s===0){s=n.a
if(s.w.length===0){s=s.x
if(s.length===0)s="Nada aqui ainda."}else s='Nada encontrado para "'+F.b.q(n.e)+'" em '+s.d+". Limpe a busca para ver tudo."
s=new C.B(N.y4,C.d(s,m,m,m,m,m,Ay.Ii,F.I,m,m),m)}else s=C.jm(!0,m,m,new D.cI5(n,w),s,m,m,m,N.y3,m,m,F.A)
return C.by(m,F.M,C.cg(!0,C.aS(new C.b7(F.iV,C.x(C.a([new C.B(N.um,k,m),new C.B(N.uo,r,m),new C.B(N.un,q,m),C.a0(s,1)],t),F.n,m,F.d,F.e,0,F.i),m),m,m,m),F.X,!0),m,m,new C.z("tela-atalho-aprenda-audio-"+v,u))}}
D.vU.prototype={
gwl(){var w=this.r
if(w<=0)w=this.w?1:0
else w=F.l.U(this.f/w,0,1)
return w}}
D.Wb.prototype={
gc0g(){var w,v,u,t,s=C.au(x.N)
for(w=this.a,v=w.length,u=0;u<w.length;w.length===v||(0,C.I)(w),++u){t=w[u]
if(t.c)s.E(0,t.a+"-Art. "+t.b)}return s},
gaa0(){var w,v,u,t,s=C.a([],x.u)
for(w=this.a,v=w.length,u=0;u<w.length;w.length===v||(0,C.I)(w),++u){t=w[u]
if(t.e!=null&&t.d>0)s.push(t)}return s},
gcaT(){return F.c.cf(this.a,0,new D.bcC())},
gaTA(){var w=this.gaa0()
return new C.aa(w,new D.bcB(),C.a_(w).i("aa<1,c>")).dd(0).a}}
D.Hc.prototype={}
var z=a.updateTypes(["C(jJ)","C(p9)","p(jJ,jJ)","Tp(D)","~()","p9(+(p9,C))","p(p9,p9)","~(c)","p(p,jJ)","jJ()","Se(D,e8)","a9<~>()","os(D,p)","Tb(D)","C(eC)","p(p,vU)","c(vU)"])
D.dDF.prototype={
$1(d){return C.bT(d,x.N,x.z)},
$S:46}
D.dCQ.prototype={
$1(d){var w=C.V("^\\d+",!0,!1,!1,!1).bp(d)
w=w==null?null:w.b[0]
w=C.b9(w==null?"":w,null)
return w==null?0:w},
$S:89}
D.dCR.prototype={
$1(d){return F.b.cI(d,C.V("^\\d+",!0,!1,!1,!1),"")},
$S:7}
D.dCO.prototype={
$1(d){return d.a},
$S:z+5}
D.dCP.prototype={
$2(d,e){var w=this.a,v=d.a,u=e.a,t=J.qa(w.$1(v),w.$1(u))
if(t!==0)w=t
else{w=this.b
u=J.qa(w.$1(v),w.$1(u))
w=u}return w},
$S:z+6}
D.d2b.prototype={
$1(d){var w=this.a
if(w.c!=null)w.Yj()},
$S:5}
D.d1W.prototype={
$0(){var w=this.a,v=this.b,u=C.N(v).i("bn<2>")
v=C.G(new C.bn(v,u),u.i("K.E"))
w.w=v
w.x=!1},
$S:0}
D.d1Y.prototype={
$1(d){var w=d.a,v=A.Qk.h(0,w)
w=v==null?w:v
return w===this.a},
$S:z+0}
D.d1X.prototype={
$1(d){return d.w===this.a},
$S:z+0}
D.d1S.prototype={
$0(){return this.a.r=this.b},
$S:0}
D.d1T.prototype={
$0(){var w=this.a
w.z=K.bk
w.Q=!1},
$S:0}
D.d1U.prototype={
$0(){return this.a.Q=!0},
$S:0}
D.d1V.prototype={
$0(){var w=0,v=C.l(x.H),u,t=this,s,r,q
var $async$$0=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:s=t.b
w=3
return C.b(D.dDB(s),$async$$0)
case 3:r=e
q=t.a
if(q.c==null||q.r!==s){w=1
break}q.l(new D.d1R(q,r))
case 1:return C.j(u,v)}})
return C.k($async$$0,v)},
$S:3}
D.d1R.prototype={
$0(){var w=this.a
w.z=this.b
w.Q=!1},
$S:0}
D.d1O.prototype={
$1(d){return d.w===this.a},
$S:z+0}
D.d1P.prototype={
$2(d,e){var w=F.m.ab(e.e,d.e)
return w!==0?w:F.b.ab(d.b,e.b)},
$S:z+2}
D.d1Q.prototype={
$1(d){return new D.Tp(this.a,this.b,null)},
$S:z+3}
D.d1H.prototype={
$2(d,e){return d+e.y},
$S:z+8}
D.d1I.prototype={
$0(){return this.a.mh("recentes")},
$S:0}
D.d1J.prototype={
$0(){return this.a.mh("favoritos")},
$S:0}
D.d1K.prototype={
$0(){var w=this.a,v=F.c.eM(w.gaHf(),new D.d1F(),new D.d1G())
w=w.c
w.toString
return D.a3a(w,null,v)},
$S:0}
D.d1F.prototype={
$1(d){return d.a==="cp"},
$S:z+0}
D.d1G.prototype={
$0(){return A.a4E},
$S:z+9}
D.d1L.prototype={
$0(){var w=this.a,v=w.p9(F.c.gN(this.b.split("-Art. ")))
if(v!=null){w=w.c
w.toString
D.a3a(w,null,v)}},
$S:0}
D.d1M.prototype={
$0(){var w=this.a,v=w.p9(this.b.a)
if(v!=null){w=w.c
w.toString
D.a3a(w,null,v)}},
$S:0}
D.d1N.prototype={
$0(){var w=this.a,v=w.p9(this.b.a[3])
if(v!=null){w=w.c
w.toString
D.a3a(w,null,v)}},
$S:0}
D.d21.prototype={
$1(d){var w=this.a
return F.b.k(d.b.toLowerCase(),w)||F.b.k(d.c.toLowerCase(),w)||F.b.k(d.d.toLowerCase(),w)||F.b.k(d.w.toLowerCase(),w)},
$S:z+0}
D.d23.prototype={
$0(){return this.a.mh("alta")},
$S:0}
D.d24.prototype={
$0(){return this.a.mh("favoritos")},
$S:0}
D.d25.prototype={
$0(){return this.a.mh("recentes")},
$S:0}
D.d22.prototype={
$0(){return this.a.mh("desempenho")},
$S:0}
D.d26.prototype={
$0(){return this.a.a41(this.b)},
$S:0}
D.d27.prototype={
$1(d){var w=this.a,v=w.gaHf(),u=new C.R(v,new D.d20(d),C.a_(v).i("R<1>"))
if(!u.gae(0)){v=u.gN(0)
w=w.c
w.toString
D.a3a(w,null,v)}},
$S:537}
D.d20.prototype={
$1(d){return d.c===this.a.a},
$S:z+0}
D.d29.prototype={
$0(){return C.ad(this.b,!1).ai(C.bk(new D.d2_(this.a),null,x.z))},
$S:0}
D.d2_.prototype={
$1(d){var w=this.a.w
if(w.length===0)w=A.mk
w=C.G(w,x.k)
F.c.b9(w,new D.d1Z())
return new D.Tp("Todas as leis",w,null)},
$S:z+3}
D.d1Z.prototype={
$2(d,e){var w=F.m.ab(e.e,d.e)
return w!==0?w:F.b.ab(d.b,e.b)},
$S:z+2}
D.d28.prototype={
$1(d){return this.a.bzm(d.a)},
$S:241}
D.d2a.prototype={
$0(){var w=this.a
return Ao.zx(w.f,w.e)},
$S:0}
D.d5r.prototype={
$0(){return C.ad(this.a,!1).dc()},
$S:0}
D.chI.prototype={
$0(){return D.a3a(this.b,null,this.a.c)},
$S:0}
D.dA9.prototype={
$2(d,e){var w=this.a,v=w.a
return w.a=C.a7(v,d,e)},
$S:30}
D.dMn.prototype={
$0(){var w=0,v=C.l(x.a),u,t=this,s,r,q
var $async$$0=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:r=t.a
w=3
return C.b(D.aZi(t.b.a,r.a),$async$$0)
case 3:q=e
if(q==null){w=1
break}s=C.fn(D.dTz(C.a([q],x.t)))
if(s==null){w=1
break}t.c.bUD(D.e7C(r,s))
case 1:return C.j(u,v)}})
return C.k($async$$0,v)},
$S:28}
D.dBR.prototype={
$1(d){var w=this.a
return C.Df(new D.dBQ(w,this.b),null,!1,0.92,new C.z("folha-artigos-lei-seca-"+w.a,x.O),0.96,0.55)},
$S:131}
D.dBQ.prototype={
$2(d,e){return new D.Se(this.a,e,this.b,null)},
$S:z+10}
D.c8X.prototype={
$0(){return this.a.z=this.b},
$S:0}
D.c8Y.prototype={
$0(){var w,v,u,t,s,r,q
for(w=J.aj(this.b),v=this.a,u=x.N,t=x.F;w.t();){s=w.gC(w)
r=v.as
if(r==null)r=v.as=C.H(u,t)
q=s.b
r.m(0,q,s)
if(s.c)v.z.E(0,s.a+"-Art. "+q)}},
$S:0}
D.c8U.prototype={
$0(){return this.a.z=this.b},
$S:0}
D.c8W.prototype={
$0(){var w=this.a
return w.w=F.m.U(w.w+50,0,this.b)},
$S:0}
D.c8Z.prototype={
$0(){var w=this.a
w.x=!0
w.y=!1},
$S:0}
D.c9_.prototype={
$0(){var w=this.b,v=D.dTz(this.a.a)
w.f=v
w.x=!1
w.y=v.length===0
w.w=50},
$S:0}
D.c94.prototype={
$1(d){var w=C.V("^\\d+",!0,!1,!1,!1).bp(F.b.q(d.a))
w=w==null?null:w.b[0]
return C.b9(w==null?"":w,null)===this.a},
$S:z+1}
D.c95.prototype={
$1(d){var w=d.a,v=this.a
return F.b.k(D.aYF("Art. "+w),v)||F.b.k(D.aYF(w),v)||F.b.k(D.aYF(d.b),v)||F.b.k(D.aYF(d.c),v)},
$S:z+1}
D.c96.prototype={
$1(d){var w=this.a
return w.z.k(0,w.a.c.a+"-"+("Art. "+d.a))},
$S:z+1}
D.c8V.prototype={
$0(){var w,v,u,t=this,s=t.a,r=s.ga2D(),q=t.b
s=s.a.c
w=t.c
v=w==null
u=v?null:w.c
w=v?null:w.d
if(w==null)w=1
r.m(0,q,new D.vU(s.a,q,u===!0,w,new C.aL(Date.now(),0,!1),t.d,t.e,t.f))},
$S:0}
D.c8T.prototype={
$1(d){var w=null,v=this.b,u="Art. "+v.a,t=this.a,s=x.p,r=C.a([C.aS(C.t(w,w,F.h,w,w,new C.u(U.ev,w,w,C.r(999),w,w,F.k),w,5,w,w,w,w,w,44),w,w,w),F.L,C.d(u+" \xb7 "+t.a.c.c,w,w,w,w,w,A7.nP,w,w,w)],s),q=v.b
if(q.length!==0)F.c.v(r,C.a([F.ad,C.d(q,w,w,w,w,w,C.af(w,w,t.a.c.f,w,w,w,w,w,w,w,w,12.5,w,w,F.K,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],s))
r.push(F.y)
r.push(new C.bP(1,F.ao,C.dE(C.d(v.c,w,w,w,w,w,E.TQ,w,w,w),w,F.D,w,w,w,w,!1,F.A),w))
r.push(Ak.bQ)
if(D.aZ7(t.a.c,v)){q=t.a.c
F.c.v(r,C.a([Aj.d1(A.bqk,new C.z("lei-seca-audio-ouvir-"+q.a+"-"+u,x.O),A.ekV,new D.c8S(t,d,v),C.bU(q.f,w,w,w,w,F.f,w,AB.w4,w,w,new C.bf(C.r(14),F.z),w,w,w)),F.y],s))}if(!D.aZ7(t.a.c,v)){v=t.a.c.f.j(0.14)
u=C.r(14)
r.push(C.t(w,C.M(C.a([C.ak(F.cV,t.a.c.f,w,w,w,20),F.ah,A.b8e],s),F.j,w,F.d,F.e,0,w,w),F.h,w,w,new C.u(v,w,w,u,w,w,F.k),w,w,w,w,F.hz,w,w,w))}return C.cg(!0,new C.B(E.Mt,C.x(r,F.n,w,F.d,F.H,0,F.i),w),F.X,!0)},
$S:45}
D.c8S.prototype={
$0(){var w=0,v=C.l(x.H),u=this
var $async$$0=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:C.ad(u.b,!1).bY()
w=2
return C.b(u.a.Sm(u.c),$async$$0)
case 2:return C.j(null,v)}})
return C.k($async$$0,v)},
$S:3}
D.c99.prototype={
$1(d){return D.aZ7(this.a,d)},
$S:z+1}
D.c9a.prototype={
$0(){return C.ad(this.a,!1).dc()},
$S:0}
D.c9b.prototype={
$1(d){var w=this.a
return w.l(new D.c98(w,d))},
$S:2}
D.c98.prototype={
$0(){var w=this.a
w.r=this.b
w.w=50},
$S:0}
D.c9c.prototype={
$1(d){var w=this.a
return w.l(new D.c97(w,d))},
$S:2}
D.c97.prototype={
$0(){var w=this.a
w.Q=this.b
w.w=50},
$S:0}
D.c93.prototype={
$2(d,e){return F.Z},
$S:11}
D.c92.prototype={
$2(d,e){var w,v,u,t,s,r,q=null,p=this.b[e],o=this.a,n=p.a,m=o.ga2D().h(0,n),l=m==null,k=l?q:m.w,j=k===!0
if(!j){k=l?q:m.d
if((k==null?0:k)<=0){l=l?q:m.f
l=(l==null?0:l)>0
w=l}else w=!0}else w=!1
v=D.aZ7(o.a.c,p)
if(j)u="Conclu\xeddo"
else if(w){l="Escutando, "+F.l.ac(m.gwl()*100)+" por cento"
u=l}else{l=v?"N\xe3o escutado, toque para ouvir":"\xc1udio em produ\xe7\xe3o"
u=l}l=o.a.c
k="Art. "+n
t=C.a([],x.s)
s=p.b
if(s.length!==0)t.push(s)
t.push(u)
t.push(B.b_j(o.a.c.e).a)
s=p.c
if(s.length!==0)t.push(s)
t=F.c.a3(t," \xb7 ")
s=o.a.c
r=w&&m.gwl()>0?m.gwl():q
return O.ot(q,new C.z("lei-seca-audio-artigo-"+l.a+"-"+n,x.O),j,s.f,v,o.z.k(0,o.a.c.a+"-"+k),q,new D.c90(o,p),new D.c91(o,v,p),r,q,t,k,q)},
$S:z+12}
D.c91.prototype={
$0(){var w=this.a,v=this.c
return this.b?w.Sm(v):w.bzn(v)},
$S:0}
D.c90.prototype={
$0(){return this.a.Qs(this.b)},
$S:0}
D.dwc.prototype={
$1(d){var w=this
return new D.Tb(w.a,w.b,w.c,w.d,w.e,w.f,w.r,null)},
$S:z+13}
D.cIk.prototype={
$1(d){return F.b.k(D.e8t(d.a+" "+d.b),this.a)},
$S:z+14}
D.cIl.prototype={
$0(){return C.ad(this.a,!1).dc()},
$S:0}
D.cI4.prototype={
$1(d){var w=this.a
return w.l(new D.cHW(w,d))},
$S:2}
D.cHW.prototype={
$0(){return this.a.e=this.b},
$S:0}
D.cI3.prototype={
$0(){var w=this.a
w.d.co(0,F.c3)
w.l(new D.cHX(w))},
$S:0}
D.cHX.prototype={
$0(){return this.a.e=""},
$S:0}
D.cI5.prototype={
$2(d,e){var w,v=null,u=this.b[e],t=C.r(16),s=C.r(16),r=u.e==null,q=r?v:new D.cHV(d,u),p=u.d
if(p==null)p=this.a.a.r
w=x.p
w=C.a([C.ak(u.c,p,v,v,v,26),F.W,C.a0(C.x(C.a([C.d(u.a,v,v,v,v,v,Af.U7,v,v,v),F.aD,C.d(u.b,v,v,v,v,v,Ai.Tp,v,v,v)],w),F.n,v,F.d,F.e,0,F.i),1)],w)
if(!r)w.push(V.i3)
return new C.B(Ag.bt,C.aY(!1,F.G,!0,t,C.aB(!1,s,!0,new C.B(F.bf,C.M(w,F.j,v,F.d,F.e,0,v,v),v),v,!0,v,v,v,v,v,v,v,v,v,v,v,q,v,v,v,v,v,v,v),F.h,F.x,0,v,v,v,v,v,F.T),v)},
$S:80}
D.cHV.prototype={
$0(){C.ad(this.a,!1).bY()
this.b.e.$0()},
$S:0}
D.bcC.prototype={
$2(d,e){return d+e.d},
$S:z+15}
D.bcB.prototype={
$1(d){return d.a},
$S:z+16};(function installTearOffs(){var w=a._instance_1u,v=a._instance_0u
w(D.amn.prototype,"gbzo","bzp",7)
var u
v(u=D.ahb.prototype,"gaEB","bzq",4)
v(u,"gbzr","I5",11)
w(u,"gaz1","bjQ",1)
v(u,"gavM","bcc",4)})();(function inheritance(){var w=a.inheritMany
w(C.bV,[D.dDF,D.dCQ,D.dCR,D.dCO,D.d2b,D.d1Y,D.d1X,D.d1O,D.d1Q,D.d1F,D.d21,D.d27,D.d20,D.d2_,D.d28,D.dBR,D.c94,D.c95,D.c96,D.c8T,D.c99,D.c9b,D.c9c,D.dwc,D.cIk,D.cI4,D.bcB])
w(C.Q,[D.jJ,D.p9,D.vU,D.Wb,D.Hc])
w(C.cI,[D.dCP,D.d1P,D.d1H,D.d1Z,D.dA9,D.dBQ,D.c93,D.c92,D.cI5,D.bcC])
w(C.Y,[D.Ko,D.Se,D.Tb])
w(C.a6,[D.amn,D.ahb,D.aTM])
w(C.ci,[D.d1W,D.d1S,D.d1T,D.d1U,D.d1V,D.d1R,D.d1I,D.d1J,D.d1K,D.d1G,D.d1L,D.d1M,D.d1N,D.d23,D.d24,D.d25,D.d22,D.d26,D.d29,D.d2a,D.d5r,D.chI,D.dMn,D.c8X,D.c8Y,D.c8U,D.c8W,D.c8Z,D.c9_,D.c8V,D.c8S,D.c9a,D.c98,D.c97,D.c91,D.c90,D.cIl,D.cHW,D.cI3,D.cHX,D.cHV])
w(C.Z,[D.Tp,D.aii,D.aMJ])})()
C.bE(b.typeUniverse,JSON.parse('{"Tp":{"Z":[],"m":[]},"Se":{"Y":[],"m":[]},"Tb":{"Y":[],"m":[]},"Ko":{"Y":[],"m":[]},"amn":{"a6":["Ko"]},"aii":{"Z":[],"m":[]},"aMJ":{"Z":[],"m":[]},"ahb":{"a6":["Se"]},"aTM":{"a6":["Tb"]}}'))
var y={r:"Agora ensine de volta, como se explicasse para um amigo.",g:"Agora pause na sua cabe\xe7a e responda sem olhar.",O:"Compare os dois lados para nunca confundir.",N:"Cuidado com as trocas que a prova adora fazer.",n:"Duas perguntas, nessa ordem, resolvem o artigo inteiro.",W:"Leia comigo o texto da lei, palavra por palavra.",i:"Na pr\xf3xima, a gente continua a partir daqui.",L:"N\xe3o h\xe1 crime sem lei anterior que o defina.",p:"Quando cair um caso, percorra este caminho comigo.",e:"Se a resposta for sim, fa\xe7a a segunda pergunta.",q:"Se voc\xea acertou as tr\xeas, o artigo j\xe1 \xe9 seu.",k:"Se voc\xea consegue explicar assim, sem ler, voc\xea aprendeu de verdade.",I:"Vamos resolver um exemplo, passo a passo.",z:"slug,artigo,favorito,plays,ultimo_play_em,posicao_segundos,duracao_segundos,concluido"}
var x=(function rtii(){var w=C.J
return{G:w("p9"),M:w("c6<c>"),b:w("Wb"),V:w("dD<p,oS>"),F:w("vU"),o:w("q<p9>"),v:w("q<iL>"),I:w("q<S>"),U:w("q<jv>"),Y:w("q<eC>"),u:w("q<vU>"),m:w("q<jJ>"),E:w("q<L<c>>"),t:w("q<U<c,@>>"),W:w("q<+artigo,ouvintes,plays,slug(c,p,p,c)>"),d:w("q<fO>"),s:w("q<c>"),R:w("q<i1>"),p:w("q<m>"),k:w("jJ"),x:w("L<vU>"),D:w("L<U<c,@>>"),j:w("L<@>"),P:w("U<c,@>"),f:w("U<@,@>"),w:w("d4"),a:w("bF"),K:w("Q"),q:w("+(p9,C)"),N:w("c"),X:w("oS"),O:w("z<c>"),y:w("C"),z:w("@"),S:w("p"),g:w("L<@>?"),h:w("U<c,@>?"),H:w("~")}})();(function constants(){var w=a.makeConstList
A.b4i=new C.O(16,10,16,0)
A.fdM=new C.z("lei-seca-esqueleto-busca-artigos",x.O)
A.b7o=new O.ql(4,A.fdM)
A.F9=w([],x.u)
A.Pv=w([],x.W)
A.b7s=new D.Wb(A.F9,A.Pv,!0)
A.b7t=new D.Wb(A.F9,A.Pv,!1)
A.ecp=new C.F("Audioaula deste artigo em produ\xe7\xe3o. Ela aparece aqui assim que o \xe1udio ficar pronto.",null,A4.axA,null,null,null,null,null,null,null,null)
A.b8e=new C.aO(1,F.Q,A.ecp,null)
A.bqk=new C.a4(As.ma,null,null,null,null,null)
A.a4E=new D.jJ("cp","C\xf3digo Penal","CP","Crimes e penas, Decreto-Lei n\xba 2.848/1940",3,F.ct,F.cb,"C\xf3digos",0,429)
A.cb6=w([F.a4s,F.a4p,F.a4t,F.a4n,F.a4r,F.a4u,F.a4v,F.a4q,F.a4o,A5.a4w],x.U)
A.cud=w([],x.m)
A.cwt=w(["cf88","cpc","cc","clt","cp","cpp","ctn","cdc"],x.s)
A.bRn=new D.jJ("cf88","Constitui\xe7\xe3o Federal","CF/88","A lei maior, direitos e garantias fundamentais",3,F.bV,F.e6,"C\xf3digos",0,3)
A.bRl=new D.jJ("cpc","C\xf3digo de Processo Civil","CPC","O processo civil do come\xe7o ao fim",3,F.co,F.bY,"C\xf3digos",0,3)
A.bRq=new D.jJ("cpp","C\xf3digo de Processo Penal","CPP","Inqu\xe9rito, a\xe7\xe3o penal e julgamento",3,F.eR,F.c0,"C\xf3digos",0,3)
A.bRr=new D.jJ("cc","C\xf3digo Civil","CC","Contratos, fam\xedlia, bens e obriga\xe7\xf5es",2,F.al,A_.r0,"C\xf3digos",0,3)
A.bRp=new D.jJ("clt","CLT","CLT","Consolida\xe7\xe3o das Leis do Trabalho",2,An.bE,F.i0,"C\xf3digos",0,3)
A.bRt=new D.jJ("cdc","C\xf3digo de Defesa do Consumidor","CDC","Direitos de quem compra e deveres de quem vende",2,F.lT,Aa.O_,"C\xf3digos",0,3)
A.bRm=new D.jJ("ctn","C\xf3digo Tribut\xe1rio Nacional","CTN","Impostos, taxas e contribui\xe7\xf5es",2,Au.hU,A0.oS,"C\xf3digos",0,3)
A.bRs=new D.jJ("eoab","Estatuto da OAB","EOAB","A lei da advocacia, Lei n\xba 8.906/1994",2,F.o,F.cw,"OAB",0,0)
A.bRo=new D.jJ("eca","Estatuto da Crian\xe7a e do Adolescente","ECA","Prote\xe7\xe3o integral de crian\xe7as e adolescentes",1,F.q8,F.DP,"Estatutos",0,0)
A.mk=w([A.bRn,A.a4E,A.bRl,A.bRq,A.bRr,A.bRp,A.bRt,A.bRm,A.bRs,A.bRo],x.m)
A.cJa=w(["C\xf3digos","Estatutos","Leis Penais","OAB","Ordin\xe1rias","Complementares","Decretos","Decretos-Leis","Leis Especiais","Medidas Provis\xf3rias"],x.s)
A.d6v={cf:0,cf88:1,cc:2,cp:3,cpc:4,cpp:5,clt:6,cdc:7,ctn:8,ctb:9,ce:10,ca:11,cba:12,cbt:13,ccom:14,cdm:15,cpm:16,cppm:17,cflorestal:18,ccaca:19,cpesca:20,cpi:21,cdus:22}
A.akU=new C.a1(A.d6v,[3,3,3,429,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],C.J("a1<c,p>"))
A.d9i={cf:0,"estatuto-oab":1,"estatuto-eca":2}
A.Qk=new C.a1(A.d9i,["cf88","eoab","eca"],C.J("a1<c,c>"))
A.da0={"Art. 1":0,"Art. 2":1,"Art. 3":2,"Art. 4":3,"Art. 5":4}
A.a1K=new B.S(0,0,0.64,"Abertura.",G.c2,null)
A.bb8=new B.S(0,0.64,5.09,"Pode algu\xe9m ser punido por algo que, quando fez, n\xe3o era crime?",G.b2,null)
A.bie=new B.S(0,5.09,7.99,"Hoje \xe9 o artigo primeiro do C\xf3digo Penal.",G.c2,null)
A.bjk=new B.S(0,7.99,11.46,"Ele \xe9 a porta de entrada de todo o Direito Penal.",E.u,null)
A.bdA=new B.S(0,11.46,15.56,"E a resposta dele protege qualquer pessoa, inclusive voc\xea.",E.u,null)
A.bjF=new B.S(1,15.56,17.2,"Uma cena da vida real.",G.b2,null)
A.bc8=new B.S(1,17.2,21.08,"Imagine que hoje voc\xea faz algo totalmente permitido.",E.u,null)
A.bjm=new B.S(1,21.08,25.34,"Ningu\xe9m reclama, nenhuma lei pro\xedbe, a vida segue normal.",E.u,null)
A.bfr=new B.S(1,25.34,29.14,"Um ano depois, surge uma lei nova proibindo aquilo.",E.u,null)
A.bkM=new B.S(1,29.14,31.38,"A\xed vem a pergunta que assusta.",E.u,null)
A.bbE=new B.S(1,31.38,35.49,"Voc\xea pode ser punido pelo que fez antes da lei existir?",E.u,null)
A.bm2=new B.S(1,35.49,40.56,"Guarde essa cena, porque o artigo primeiro responde exatamente isso.",E.u,null)
A.beh=new B.S(2,40.56,41.75,"Texto oficial.",G.b2,null)
A.bb3=new B.S(2,41.75,45.83,y.W,I.j7,null)
A.bkp=new B.S(2,45.83,49.48,y.L,I.j7,null)
A.bfT=new B.S(2,49.48,52.79,"N\xe3o h\xe1 pena sem pr\xe9via comina\xe7\xe3o legal.",E.u,null)
A.bjI=new B.S(2,52.79,55,"S\xe3o s\xf3 duas frases curtas.",E.u,null)
A.bdK=new B.S(2,55,59.17,"Mas dentro delas moram duas prote\xe7\xf5es diferentes.",E.u,null)
A.baT=new B.S(2,59.17,60.95,"Guarde tr\xeas palavras.",E.u,null)
A.bkK=new B.S(2,60.95,62.06,"Lei anterior.",G.ew,null)
A.bdg=new B.S(2,62.06,63.33,"Crime definido.",G.ew,null)
A.bfp=new B.S(2,63.33,64.52,"Pena prevista.",G.ew,null)
A.bmc=new B.S(3,64.52,67.29,"A ideia central, em linguagem simples.",G.b2,null)
A.bc4=new B.S(3,67.29,70.21,"Em palavras bem simples, funciona assim.",E.u,null)
A.bma=new B.S(3,70.21,73.42,"Primeiro a lei avisa, depois ela pode punir.",E.u,null)
A.baU=new B.S(3,73.42,78.39,"Ningu\xe9m pode ser surpreendido com um crime inventado depois do fato.",E.u,null)
A.bdj=new B.S(3,78.39,82.84,"E ningu\xe9m pode receber uma pena que n\xe3o estava escrita antes.",E.u,null)
A.blQ=new B.S(3,82.84,88.6,"\xc9 o Estado dizendo, com anteced\xeancia, o que \xe9 proibido e qual \xe9 a consequ\xeancia.",E.u,null)
A.biA=new B.S(3,88.6,92.4,"Sem esse aviso anterior, n\xe3o h\xe1 crime e n\xe3o h\xe1 pena.",E.u,null)
A.bii=new B.S(4,92.4,94.4,"Uma analogia do dia a dia.",G.b2,null)
A.blk=new B.S(4,94.4,96.93,"Pense num jogo de futebol de rua.",E.u,null)
A.bm4=new B.S(4,96.93,100.93,"Antes da partida, combinam as regras com todo mundo.",E.u,null)
A.bh7=new B.S(4,100.93,105.77,"Vale gol de m\xe3o? Pode empurrar? Todo mundo sabe antes de jogar.",E.u,null)
A.bhV=new B.S(4,105.77,109.53,"Seria injusto inventar uma regra no meio do jogo.",E.u,null)
A.biO=new B.S(4,109.53,113.37,"E punir quem fez algo que, at\xe9 ali, era permitido.",E.u,null)
A.bcV=new B.S(4,113.37,115.6,"Com a lei penal \xe9 igualzinho.",E.u,null)
A.bf3=new B.S(4,115.6,119.9,"A regra precisa existir e ser conhecida antes da jogada.",E.u,null)
A.blh=new B.S(4,119.9,124.28,"Quem joga sem saber a regra n\xe3o pode ser expulso por ela.",E.u,null)
A.bkY=new B.S(5,124.28,126.45,"Desmontando as duas metades.",G.b2,null)
A.bew=new B.S(5,126.45,129.93,"Agora vamos separar as duas frases do artigo.",E.u,null)
A.bbt=new B.S(5,129.93,132.41,"A primeira metade fala do crime.",E.u,null)
A.biM=new B.S(5,132.41,135.74,y.L,E.u,null)
A.blG=new B.S(5,135.74,140.39,"Definir \xe9 descrever a conduta proibida, com todas as letras.",E.u,null)
A.blN=new B.S(5,140.39,144.8,"Se a lei n\xe3o descreveu antes, aquela conduta n\xe3o \xe9 crime.",E.u,null)
A.blg=new B.S(5,144.8,147.12,"A segunda metade fala da pena.",E.u,null)
A.bk4=new B.S(5,147.12,150.14,"N\xe3o h\xe1 pena sem pr\xe9via comina\xe7\xe3o legal.",E.u,null)
A.blv=new B.S(5,150.14,153.94,"Comina\xe7\xe3o \xe9 a pena escrita na lei, antes do fato.",E.u,null)
A.bdD=new B.S(5,153.94,158.5,"N\xe3o basta proibir, a lei tamb\xe9m precisa anunciar a puni\xe7\xe3o.",E.u,null)
A.bbc=new B.S(5,158.5,161.14,"Crime sem lei anterior n\xe3o existe.",E.u,null)
A.bhj=new B.S(5,161.14,164.08,"Pena sem previs\xe3o anterior tamb\xe9m n\xe3o.",E.u,null)
A.bdT=new B.S(6,164.08,165.82,"Os termos, um por um.",G.b2,null)
A.bjR=new B.S(6,165.82,168.81,"Vamos traduzir as palavras dif\xedceis.",E.u,null)
A.bh3=new B.S(6,168.81,173.37,"Anterior quer dizer que a lei j\xe1 existia antes do fato.",E.u,null)
A.bjZ=new B.S(6,173.37,177.6,"Definir \xe9 dizer exatamente qual conduta \xe9 proibida.",E.u,null)
A.bhd=new B.S(6,177.6,181.67,"Comina\xe7\xe3o legal \xe9 a pena prevista na pr\xf3pria lei.",E.u,null)
A.bj4=new B.S(6,181.67,185.57,"Pr\xe9via \xe9 antes, com anteced\xeancia, sem surpresa.",E.u,null)
A.bjx=new B.S(6,185.57,189.46,"E fato \xe9 aquilo que a pessoa fez no mundo real.",E.u,null)
A.bkx=new B.S(6,189.46,195.52,"Juntando tudo, a lei avisa a conduta e a pena, antes de qualquer puni\xe7\xe3o.",E.u,null)
A.bho=new B.S(7,195.52,197.97,"O caminho de decis\xe3o, sim ou n\xe3o.",G.b2,null)
A.bci=new B.S(7,197.97,201.68,y.p,E.u,null)
A.bb6=new B.S(7,201.68,206.13,"Primeira pergunta, existia lei proibindo isso antes do fato?",E.u,null)
A.bfN=new B.S(7,206.13,209.61,"Se a resposta for n\xe3o, pare aqui, n\xe3o h\xe1 crime.",E.u,null)
A.bbe=new B.S(7,209.61,213.1,y.e,E.u,null)
A.bf_=new B.S(7,213.1,216.37,"A pena j\xe1 estava escrita nessa lei anterior?",E.u,null)
A.bhA=new B.S(7,216.37,219.93,"Se a resposta for n\xe3o, n\xe3o h\xe1 pena para aplicar.",E.u,null)
A.bbO=new B.S(7,219.93,224.6,"Se as duas respostas forem sim, a\xed sim pode haver crime e pena.",E.u,null)
A.bcu=new B.S(7,224.6,228.68,y.n,E.u,null)
A.bg4=new B.S(8,228.68,230.45,"Comparando lado a lado.",G.b2,null)
A.bcn=new B.S(8,230.45,233.77,y.O,E.u,null)
A.beG=new B.S(8,233.77,239.1,"De um lado, o crime, que precisa de lei anterior definindo a conduta.",E.u,null)
A.bba=new B.S(8,239.1,243.88,"Do outro lado, a pena, que precisa de previs\xe3o legal anterior.",E.u,null)
A.bkk=new B.S(8,243.88,246.58,"Crime olha para o que a pessoa fez.",E.u,null)
A.blb=new B.S(8,246.58,250.44,"Pena olha para a consequ\xeancia que ela pode sofrer.",E.u,null)
A.bbn=new B.S(8,250.44,253.45,"Um protege contra a proibi\xe7\xe3o surpresa.",E.u,null)
A.bch=new B.S(8,253.45,256.69,"O outro protege contra a puni\xe7\xe3o surpresa.",E.u,null)
A.biV=new B.S(8,256.69,261.4,"Os dois juntos formam a prote\xe7\xe3o completa do artigo primeiro.",E.u,null)
A.beE=new B.S(9,261.4,262.72,"Exemplo resolvido.",G.b2,null)
A.bj_=new B.S(9,262.72,265.71,y.I,E.u,null)
A.bfL=new B.S(9,265.71,269.15,"Em dois mil e vinte, uma conduta era permitida.",E.u,null)
A.biu=new B.S(9,269.15,274.2,"Em dois mil e vinte e um, uma lei nova passou a proibir essa conduta.",E.u,null)
A.bb7=new B.S(9,274.2,278.36,"A pessoa fez a conduta em dois mil e vinte, antes da lei.",E.u,null)
A.bgL=new B.S(9,278.36,281.95,"Pergunta um, existia lei anterior proibindo? N\xe3o.",E.u,null)
A.bb5=new B.S(9,281.95,285.16,"Ent\xe3o n\xe3o h\xe1 crime, e a hist\xf3ria acaba aqui.",E.u,null)
A.bk6=new B.S(9,285.16,287.07,"Agora o exemplo contr\xe1rio.",E.u,null)
A.bkX=new B.S(9,287.07,291.6,"A lei j\xe1 proibia e j\xe1 previa a pena desde dois mil e dezenove.",E.u,null)
A.bhr=new B.S(9,291.6,296.06,"A pessoa fez a conduta em dois mil e vinte, sabendo da regra.",E.u,null)
A.bhc=new B.S(9,296.06,298.77,"Pergunta um, sim. Pergunta dois, sim.",E.u,null)
A.bdi=new B.S(9,298.77,303.08,"Nesse caso, pode responder pelo crime e pela pena prevista.",E.u,null)
A.bkN=new B.S(10,303.08,304.64,"Pegadinhas de prova.",G.b2,null)
A.bkt=new B.S(10,304.64,308.23,y.N,E.u,null)
A.bl6=new B.S(10,308.23,312.13,"Primeira pegadinha, trocar anterior por posterior.",E.u,null)
A.bdU=new B.S(10,312.13,317.35,"Lei posterior criando crime para fato antigo, isso o artigo pro\xedbe.",E.u,null)
A.bjK=new B.S(10,317.35,322.35,"Segunda pegadinha, dizer que basta a conduta ser errada ou feia.",E.u,null)
A.beL=new B.S(10,322.35,325.93,"Errado na moral n\xe3o \xe9 crime sem lei definindo.",E.u,null)
A.be1=new B.S(10,325.93,330.3,"Terceira pegadinha, esquecer a segunda metade do artigo.",E.u,null)
A.biF=new B.S(10,330.3,334.59,"Muita gente lembra do crime e esquece da pena prevista.",E.u,null)
A.bex=new B.S(10,334.59,339.74,"Quarta pegadinha, achar que costume ou decis\xe3o de juiz cria crime.",E.u,null)
A.bk0=new B.S(10,339.74,343.64,"Crime s\xf3 nasce de lei, escrita e anterior ao fato.",E.u,null)
A.bm5=new B.S(11,343.64,346.38,"Perguntas para responder de cabe\xe7a.",G.b2,null)
A.beM=new B.S(11,346.38,350.05,y.g,E.u,null)
A.bep=new B.S(11,350.05,354.35,"Primeira pergunta, o que precisa existir antes do fato?",E.u,null)
A.baS=new B.S(11,354.35,358.18,"Resposta, uma lei definindo a conduta como crime.",E.u,null)
A.bgH=new B.S(11,358.18,361.31,"Segunda pergunta, e para a pena existir?",E.u,null)
A.bcJ=new B.S(11,361.31,365.92,"Resposta, a pena precisa estar prevista nessa lei anterior.",E.u,null)
A.bk7=new B.S(11,365.92,370.92,"Terceira pergunta, conduta feia, mas sem lei proibindo, \xe9 crime?",E.u,null)
A.bjG=new B.S(11,370.92,374.44,"Resposta, n\xe3o, sem lei anterior n\xe3o h\xe1 crime.",E.u,null)
A.bgc=new B.S(11,374.44,377.8,y.q,E.u,null)
A.blV=new B.S(12,377.8,379.58,"Onde as pessoas travam.",G.b2,null)
A.bdM=new B.S(12,379.58,382.29,"Repare onde quase todo mundo trava.",E.u,null)
A.bhq=new B.S(12,382.29,386.24,"Trava um, confundir lei anterior com lei mais nova.",E.u,null)
A.bb_=new B.S(12,386.24,390.97,"Conserto, anterior \xe9 antes do fato, sempre olhando para tr\xe1s.",E.u,null)
A.bfd=new B.S(12,390.97,395.77,"Trava dois, achar que a pena pode ser inventada no julgamento.",E.u,null)
A.bhF=new B.S(12,395.77,399.95,"Conserto, a pena j\xe1 vem escrita na lei, antes de tudo.",E.u,null)
A.bhB=new B.S(12,399.95,404.37,"Trava tr\xeas, decorar a frase sem entender as duas metades.",E.u,null)
A.bc2=new B.S(12,404.37,409.4,"Conserto, crime de um lado, pena do outro, cada um com seu aviso.",E.u,null)
A.biW=new B.S(13,409.4,410.56,"Ensine de volta.",G.b2,null)
A.bfn=new B.S(13,410.56,414.6,y.r,E.u,null)
A.bcx=new B.S(13,414.6,418.93,"Diga com suas palavras, ningu\xe9m pode ser punido de surpresa.",E.u,null)
A.beX=new B.S(13,418.93,422.61,"Primeiro a lei avisa o que \xe9 crime e qual \xe9 a pena.",E.u,null)
A.bb0=new B.S(13,422.61,426,"S\xf3 depois disso ela pode punir quem descumprir.",E.u,null)
A.bed=new B.S(13,426,430.84,y.k,E.u,null)
A.bhg=new B.S(14,430.84,431.84,"Para guardar.",G.b2,null)
A.bkU=new B.S(14,431.84,434.75,"Para guardar, repita a f\xf3rmula comigo.",G.c2,null)
A.bfk=new B.S(14,434.75,437.74,"Lei anterior definindo, crime poss\xedvel.",G.c2,null)
A.be3=new B.S(14,437.74,440.66,"Pena prevista antes, puni\xe7\xe3o poss\xedvel.",G.c2,null)
A.bcG=new B.S(14,440.66,443.8,"Sem aviso anterior, sem crime e sem pena.",G.c2,null)
A.bgm=new B.S(14,443.8,446.72,"Primeiro a lei avisa, depois ela pune.",G.c2,null)
A.bf6=new B.S(14,446.72,449.86,"Esse \xe9 o artigo primeiro do C\xf3digo Penal.",G.c2,null)
A.bct=new B.S(14,449.86,453.26,y.i,G.c2,null)
A.cPj=w([A.a1K,A.bb8,A.bie,A.bjk,A.bdA,A.bjF,A.bc8,A.bjm,A.bfr,A.bkM,A.bbE,A.bm2,A.beh,A.bb3,A.bkp,A.bfT,A.bjI,A.bdK,A.baT,A.bkK,A.bdg,A.bfp,A.bmc,A.bc4,A.bma,A.baU,A.bdj,A.blQ,A.biA,A.bii,A.blk,A.bm4,A.bh7,A.bhV,A.biO,A.bcV,A.bf3,A.blh,A.bkY,A.bew,A.bbt,A.biM,A.blG,A.blN,A.blg,A.bk4,A.blv,A.bdD,A.bbc,A.bhj,A.bdT,A.bjR,A.bh3,A.bjZ,A.bhd,A.bj4,A.bjx,A.bkx,A.bho,A.bci,A.bb6,A.bfN,A.bbe,A.bf_,A.bhA,A.bbO,A.bcu,A.bg4,A.bcn,A.beG,A.bba,A.bkk,A.blb,A.bbn,A.bch,A.biV,A.beE,A.bj_,A.bfL,A.biu,A.bb7,A.bgL,A.bb5,A.bk6,A.bkX,A.bhr,A.bhc,A.bdi,A.bkN,A.bkt,A.bl6,A.bdU,A.bjK,A.beL,A.be1,A.biF,A.bex,A.bk0,A.bm5,A.beM,A.bep,A.baS,A.bgH,A.bcJ,A.bk7,A.bjG,A.bgc,A.blV,A.bdM,A.bhq,A.bb_,A.bfd,A.bhF,A.bhB,A.bc2,A.biW,A.bfn,A.bcx,A.beX,A.bb0,A.bed,A.bhg,A.bkU,A.bfk,A.be3,A.bcG,A.bgm,A.bf6,A.bct],x.I)
A.cgd=w(["","O que precisa existir antes","Se faltar"],x.s)
A.ck_=w(["Crime","Lei anterior definindo a conduta","N\xe3o h\xe1 crime"],x.s)
A.c2e=w(["Pena","Pena prevista na lei anterior","N\xe3o h\xe1 pena"],x.s)
A.ciW=w([A.ck_,A.c2e],x.E)
A.dRt=new H.oS("Artigo 1\xba do CP, as duas prote\xe7\xf5es",A.cgd,A.ciW)
A.d0c=new C.dD([8,A.dRt],x.V)
A.cQL=w(["O que precisa existir antes do fato para haver crime?","E para haver pena, o que precisa existir antes?","Conduta feia ou errada, mas sem lei proibindo, \xe9 crime?","Lei nova pode punir fato antigo?","Costume ou decis\xe3o de juiz cria crime?"],x.s)
A.ct0=w(["Uma lei anterior definindo aquela conduta como crime, com todas as letras. Sem lei anterior, a conduta n\xe3o \xe9 crime.","A pena precisa estar prevista na lei anterior. N\xe3o basta proibir, a lei tamb\xe9m anuncia a puni\xe7\xe3o antes do fato.","N\xe3o. Errado na moral n\xe3o \xe9 crime sem lei definindo. Crime s\xf3 nasce de lei escrita e anterior.","N\xe3o. Lei posterior criando crime para fato antigo \xe9 exatamente o que o artigo primeiro pro\xedbe.","N\xe3o. Crime s\xf3 nasce de lei. Costume e decis\xe3o de juiz n\xe3o criam crime nem pena."],x.s)
A.dSA=new H.i1("Anterior","Que j\xe1 existia antes do fato. A lei precisa ser mais velha que a conduta, nunca criada depois para punir o passado.")
A.dSm=new H.i1("Definir o crime","Descrever na lei, com todas as letras, qual conduta \xe9 proibida. Se a lei n\xe3o descreveu antes, aquela conduta n\xe3o \xe9 crime.")
A.dSy=new H.i1("Comina\xe7\xe3o legal","A pena escrita na pr\xf3pria lei. Cominar \xe9 anunciar a puni\xe7\xe3o com anteced\xeancia, para ningu\xe9m ser punido de surpresa.")
A.dSp=new H.i1("Pr\xe9via","Antes, com anteced\xeancia. A previs\xe3o da pena vem antes do fato, igual ao aviso da proibi\xe7\xe3o.")
A.dSs=new H.i1("Fato","Aquilo que a pessoa fez no mundo real, na data em que fez. \xc9 contra essa data que se confere se a lei j\xe1 existia.")
A.dSH=new H.i1("Anterioridade da lei penal","O nome deste princ\xedpio, que \xe9 a ep\xedgrafe do artigo primeiro. A lei penal s\xf3 alcan\xe7a fatos posteriores a ela.")
A.cdF=w([A.dSA,A.dSm,A.dSy,A.dSp,A.dSs,A.dSH],x.R)
A.b7y=new H.Dj("Sem lei anterior, n\xe3o h\xe1 crime nem pena","Ningu\xe9m pode ser punido por conduta que nenhuma lei anterior definia como crime, e nenhuma pena existe sem previs\xe3o legal pr\xe9via.","\xc9 o princ\xedpio da legalidade, na face da anterioridade. A lei precisa existir antes do fato, definindo o crime e cominando a pena. Lei nova que cria crime ou aumenta pena n\xe3o alcan\xe7a fato passado. A prote\xe7\xe3o vale para os dois lados: o fato proibido e a puni\xe7\xe3o aplicada.",A.cQL,A.ct0,"Crime de um lado, pena do outro, cada um com seu aviso anterior. Primeiro a lei avisa o que \xe9 proibido e qual \xe9 a consequ\xeancia, s\xf3 depois ela pode punir.","Lei anterior + conduta definida = crime\nLei anterior + pena prevista = pena","Se falta uma das duas, a conta n\xe3o fecha e n\xe3o h\xe1 puni\xe7\xe3o. As duas travas precisam estar de p\xe9 ao mesmo tempo.",M.a5I,A.cdF,"A mesma conduta, em datas diferentes","Imagine vender o produto X. Em janeiro ela ainda n\xe3o era crime. Em fevereiro, uma lei nova passa a defini-la como crime. Quem vendeu em janeiro n\xe3o pode ser punido pela lei de fevereiro, porque ela n\xe3o \xe9 anterior ao fato. Se a pessoa pratica a conduta depois que a lei j\xe1 est\xe1 vigente, a\xed sim pode responder pelo crime e pela pena previstos nela.")
A.aEV=new D.Hc("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/lei-seca/cp-artigo-1-droll-barge.mp3",A.cPj,A.d0c,"Abertura. Pode algu\xe9m ser punido por algo que, quando fez, n\xe3o era crime? Hoje \xe9 o artigo primeiro do C\xf3digo Penal. Ele \xe9 a porta de entrada de todo o Direito Penal. E a resposta dele protege qualquer pessoa, inclusive voc\xea.\n\nUma cena da vida real. Imagine que hoje voc\xea faz algo totalmente permitido. Ningu\xe9m reclama, nenhuma lei pro\xedbe, a vida segue normal. Um ano depois, surge uma lei nova proibindo aquilo. A\xed vem a pergunta que assusta. Voc\xea pode ser punido pelo que fez antes da lei existir? Guarde essa cena, porque o artigo primeiro responde exatamente isso.\n\nTexto oficial. Leia comigo o texto da lei, palavra por palavra. N\xe3o h\xe1 crime sem lei anterior que o defina. N\xe3o h\xe1 pena sem pr\xe9via comina\xe7\xe3o legal. S\xe3o s\xf3 duas frases curtas. Mas dentro delas moram duas prote\xe7\xf5es diferentes. Guarde tr\xeas palavras. Lei anterior. Crime definido. Pena prevista.\n\nA ideia central, em linguagem simples. Em palavras bem simples, funciona assim. Primeiro a lei avisa, depois ela pode punir. Ningu\xe9m pode ser surpreendido com um crime inventado depois do fato. E ningu\xe9m pode receber uma pena que n\xe3o estava escrita antes. \xc9 o Estado dizendo, com anteced\xeancia, o que \xe9 proibido e qual \xe9 a consequ\xeancia. Sem esse aviso anterior, n\xe3o h\xe1 crime e n\xe3o h\xe1 pena.\n\nUma analogia do dia a dia. Pense num jogo de futebol de rua. Antes da partida, combinam as regras com todo mundo. Vale gol de m\xe3o? Pode empurrar? Todo mundo sabe antes de jogar. Seria injusto inventar uma regra no meio do jogo. E punir quem fez algo que, at\xe9 ali, era permitido. Com a lei penal \xe9 igualzinho. A regra precisa existir e ser conhecida antes da jogada. Quem joga sem saber a regra n\xe3o pode ser expulso por ela.\n\nDesmontando as duas metades. Agora vamos separar as duas frases do artigo. A primeira metade fala do crime. N\xe3o h\xe1 crime sem lei anterior que o defina. Definir \xe9 descrever a conduta proibida, com todas as letras. Se a lei n\xe3o descreveu antes, aquela conduta n\xe3o \xe9 crime. A segunda metade fala da pena. N\xe3o h\xe1 pena sem pr\xe9via comina\xe7\xe3o legal. Comina\xe7\xe3o \xe9 a pena escrita na lei, antes do fato. N\xe3o basta proibir, a lei tamb\xe9m precisa anunciar a puni\xe7\xe3o. Crime sem lei anterior n\xe3o existe. Pena sem previs\xe3o anterior tamb\xe9m n\xe3o.\n\nOs termos, um por um. Vamos traduzir as palavras dif\xedceis. Anterior quer dizer que a lei j\xe1 existia antes do fato. Definir \xe9 dizer exatamente qual conduta \xe9 proibida. Comina\xe7\xe3o legal \xe9 a pena prevista na pr\xf3pria lei. Pr\xe9via \xe9 antes, com anteced\xeancia, sem surpresa. E fato \xe9 aquilo que a pessoa fez no mundo real. Juntando tudo, a lei avisa a conduta e a pena, antes de qualquer puni\xe7\xe3o.\n\nO caminho de decis\xe3o, sim ou n\xe3o. Quando cair um caso, percorra este caminho comigo. Primeira pergunta, existia lei proibindo isso antes do fato? Se a resposta for n\xe3o, pare aqui, n\xe3o h\xe1 crime. Se a resposta for sim, fa\xe7a a segunda pergunta. A pena j\xe1 estava escrita nessa lei anterior? Se a resposta for n\xe3o, n\xe3o h\xe1 pena para aplicar. Se as duas respostas forem sim, a\xed sim pode haver crime e pena. Duas perguntas, nessa ordem, resolvem o artigo inteiro.\n\nComparando lado a lado. Compare os dois lados para nunca confundir. De um lado, o crime, que precisa de lei anterior definindo a conduta. Do outro lado, a pena, que precisa de previs\xe3o legal anterior. Crime olha para o que a pessoa fez. Pena olha para a consequ\xeancia que ela pode sofrer. Um protege contra a proibi\xe7\xe3o surpresa. O outro protege contra a puni\xe7\xe3o surpresa. Os dois juntos formam a prote\xe7\xe3o completa do artigo primeiro.\n\nExemplo resolvido. Vamos resolver um exemplo, passo a passo. Em dois mil e vinte, uma conduta era permitida. Em dois mil e vinte e um, uma lei nova passou a proibir essa conduta. A pessoa fez a conduta em dois mil e vinte, antes da lei. Pergunta um, existia lei anterior proibindo? N\xe3o. Ent\xe3o n\xe3o h\xe1 crime, e a hist\xf3ria acaba aqui. Agora o exemplo contr\xe1rio. A lei j\xe1 proibia e j\xe1 previa a pena desde dois mil e dezenove. A pessoa fez a conduta em dois mil e vinte, sabendo da regra. Pergunta um, sim. Pergunta dois, sim. Nesse caso, pode responder pelo crime e pela pena prevista.\n\nPegadinhas de prova. Cuidado com as trocas que a prova adora fazer. Primeira pegadinha, trocar anterior por posterior. Lei posterior criando crime para fato antigo, isso o artigo pro\xedbe. Segunda pegadinha, dizer que basta a conduta ser errada ou feia. Errado na moral n\xe3o \xe9 crime sem lei definindo. Terceira pegadinha, esquecer a segunda metade do artigo. Muita gente lembra do crime e esquece da pena prevista. Quarta pegadinha, achar que costume ou decis\xe3o de juiz cria crime. Crime s\xf3 nasce de lei, escrita e anterior ao fato.\n\nPerguntas para responder de cabe\xe7a. Agora pause na sua cabe\xe7a e responda sem olhar. Primeira pergunta, o que precisa existir antes do fato? Resposta, uma lei definindo a conduta como crime. Segunda pergunta, e para a pena existir? Resposta, a pena precisa estar prevista nessa lei anterior. Terceira pergunta, conduta feia, mas sem lei proibindo, \xe9 crime? Resposta, n\xe3o, sem lei anterior n\xe3o h\xe1 crime. Se voc\xea acertou as tr\xeas, o artigo j\xe1 \xe9 seu.\n\nOnde as pessoas travam. Repare onde quase todo mundo trava. Trava um, confundir lei anterior com lei mais nova. Conserto, anterior \xe9 antes do fato, sempre olhando para tr\xe1s. Trava dois, achar que a pena pode ser inventada no julgamento. Conserto, a pena j\xe1 vem escrita na lei, antes de tudo. Trava tr\xeas, decorar a frase sem entender as duas metades. Conserto, crime de um lado, pena do outro, cada um com seu aviso.\n\nEnsine de volta. Agora ensine de volta, como se explicasse para um amigo. Diga com suas palavras, ningu\xe9m pode ser punido de surpresa. Primeiro a lei avisa o que \xe9 crime e qual \xe9 a pena. S\xf3 depois disso ela pode punir quem descumprir. Se voc\xea consegue explicar assim, sem ler, voc\xea aprendeu de verdade.\n\nPara guardar. Para guardar, repita a f\xf3rmula comigo. Lei anterior definindo, crime poss\xedvel. Pena prevista antes, puni\xe7\xe3o poss\xedvel. Sem aviso anterior, sem crime e sem pena. Primeiro a lei avisa, depois ela pune. Esse \xe9 o artigo primeiro do C\xf3digo Penal. Na pr\xf3xima, a gente continua a partir daqui.",A.b7y)
A.biw=new B.S(0,0,0.65,"Abertura.",G.c2,null)
A.be4=new B.S(0,0.65,4.53,"E se o que era crime ontem deixar de ser crime amanh\xe3?",G.b2,null)
A.bjV=new B.S(0,4.53,7.4,"Hoje \xe9 o artigo segundo do C\xf3digo Penal.",G.c2,null)
A.bd0=new B.S(0,7.4,9.7,"Ele trata da lei penal no tempo.",E.u,null)
A.bme=new B.S(0,9.7,13.08,"E pode abrir a pris\xe3o de quem j\xe1 foi condenado.",E.u,null)
A.bkf=new B.S(1,13.08,14.68,"Uma cena da vida real.",G.b2,null)
A.bdR=new B.S(1,14.68,17.96,"Imagine uma pessoa condenada, cumprindo pena.",E.u,null)
A.bdI=new B.S(1,17.96,20.73,"Na \xe9poca do fato, a conduta era crime.",E.u,null)
A.bjP=new B.S(1,20.73,23.35,"Anos depois, o Congresso muda a lei.",E.u,null)
A.bdO=new B.S(1,23.35,27,"Aquela conduta deixa de ser crime para todo mundo.",E.u,null)
A.bhR=new B.S(1,27,30.64,"Ela continua presa, s\xf3 porque foi condenada antes?",E.u,null)
A.bgZ=new B.S(1,30.64,35.52,"Guarde essa cena, porque o artigo segundo responde exatamente isso.",E.u,null)
A.bfJ=new B.S(2,35.52,36.71,"Texto oficial.",G.b2,null)
A.bb1=new B.S(2,36.71,40.8,y.W,I.j7,null)
A.beJ=new B.S(2,40.8,54.33,"Ningu\xe9m pode ser punido por fato que lei posterior deixa de considerar crime, cessando em virtude dela a execu\xe7\xe3o e os efeitos penais da senten\xe7a condenat\xf3ria.",I.j7,null)
A.biz=new B.S(2,54.33,69.22,"Par\xe1grafo \xfanico. A lei posterior, que de qualquer modo favorecer o agente, aplica-se aos fatos anteriores, ainda que decididos por senten\xe7a condenat\xf3ria transitada em julgado.",E.u,null)
A.bla=new B.S(2,69.22,72.53,"S\xe3o duas partes olhando para o passado.",E.u,null)
A.bcL=new B.S(2,72.53,76.28,"Repare, a lei nova aqui n\xe3o pune, ela ajuda.",E.u,null)
A.bkb=new B.S(2,76.28,78.07,"Guarde tr\xeas palavras.",E.u,null)
A.biQ=new B.S(2,78.07,79.26,"Lei posterior.",G.ew,null)
A.bcK=new B.S(2,79.26,80.87,"Favorecer o agente.",G.ew,null)
A.beO=new B.S(2,80.87,82.32,"Fatos anteriores.",G.ew,null)
A.bgC=new B.S(3,82.32,85.52,"A ideia central, em linguagem simples.",G.b2,null)
A.bje=new B.S(3,85.52,88.88,"Em palavras bem simples, funciona assim.",E.u,null)
A.bbA=new B.S(3,88.88,92.5,"Lei nova que ajuda a pessoa volta no tempo.",E.u,null)
A.bfl=new B.S(3,92.5,96.04,"Ela alcan\xe7a fatos antigos, mesmo julgados.",E.u,null)
A.bgf=new B.S(3,96.04,100.24,"Se a conduta deixou de ser crime, a puni\xe7\xe3o acaba.",E.u,null)
A.bf9=new B.S(3,100.24,103.69,"Se a pena ficou menor, vale a pena menor.",E.u,null)
A.biX=new B.S(3,103.69,107.48,"Lei nova que piora n\xe3o volta para prejudicar.",E.u,null)
A.bh8=new B.S(4,107.48,109.37,"Uma analogia do dia a dia.",G.b2,null)
A.beo=new B.S(4,109.37,112.34,"Pense numa multa de tr\xe2nsito j\xe1 aplicada.",E.u,null)
A.bi8=new B.S(4,112.34,115.68,"Depois, a cidade v\xea que a regra era exagerada.",E.u,null)
A.bls=new B.S(4,115.68,119.1,"E apaga aquela infra\xe7\xe3o da lista de proibi\xe7\xf5es.",E.u,null)
A.bdn=new B.S(4,119.1,121.93,"Seria justo seguir cobrando essa multa?",E.u,null)
A.bj0=new B.S(4,121.93,125.34,"Na lei penal, a l\xf3gica \xe9 parecida e mais forte.",E.u,null)
A.bgE=new B.S(4,125.34,128.82,"Se o fato n\xe3o \xe9 mais crime, a pena n\xe3o continua.",E.u,null)
A.baW=new B.S(4,128.82,132.38,"A regra nova que ajuda limpa o caminho para tr\xe1s.",E.u,null)
A.blo=new B.S(4,132.38,136.52,"Quem foi punido por algo hoje permitido n\xe3o segue punido.",E.u,null)
A.bd_=new B.S(5,136.52,138.47,"Desmontando as duas partes.",G.b2,null)
A.baV=new B.S(5,138.47,141.72,"Agora vamos separar as duas partes do artigo.",E.u,null)
A.bhh=new B.S(5,141.72,145.26,"A primeira parte \xe9 a principal, chamada de caput.",E.u,null)
A.bi6=new B.S(5,145.26,148.44,"Ela fala da conduta que deixou de ser crime.",E.u,null)
A.bkc=new B.S(5,148.44,154,"Ningu\xe9m pode ser punido por fato que lei posterior deixa de considerar crime.",E.u,null)
A.bcl=new B.S(5,154,157.1,"A execu\xe7\xe3o para e os efeitos penais cessam.",E.u,null)
A.bbK=new B.S(5,157.1,159.63,"Indeniza\xe7\xe3o civil \xe9 outra hist\xf3ria.",E.u,null)
A.bi2=new B.S(5,159.63,162.23,"A segunda parte \xe9 o par\xe1grafo \xfanico.",E.u,null)
A.bih=new B.S(5,162.23,165.7,"Ele fala da lei posterior que favorece o agente.",E.u,null)
A.biH=new B.S(5,165.7,168.23,"Favorecer pode ser diminuir a pena.",E.u,null)
A.bdm=new B.S(5,168.23,171.62,"Essa lei melhor se aplica aos fatos anteriores.",E.u,null)
A.beQ=new B.S(5,171.62,175.09,"E vale mesmo com senten\xe7a transitada em julgado.",E.u,null)
A.bkj=new B.S(5,175.09,179.64,"Apagou o crime, acaba a puni\xe7\xe3o, melhorou, vale a regra melhor.",E.u,null)
A.bdF=new B.S(6,179.64,181.32,"Os termos, um por um.",G.b2,null)
A.bfh=new B.S(6,181.32,184.19,"Vamos traduzir as palavras dif\xedceis.",E.u,null)
A.bfq=new B.S(6,184.19,187.55,"Posterior \xe9 a lei que veio depois do fato.",E.u,null)
A.bbG=new B.S(6,187.55,190.83,"Agente \xe9 a pessoa que praticou a conduta.",E.u,null)
A.bfM=new B.S(6,190.83,193.78,"Favorecer \xe9 melhorar a situa\xe7\xe3o dela.",E.u,null)
A.biS=new B.S(6,193.78,198.02,"Transitada em julgado \xe9 a decis\xe3o final, sem recurso.",E.u,null)
A.biY=new B.S(6,198.02,200.65,"Execu\xe7\xe3o \xe9 o cumprimento da pena.",E.u,null)
A.bbr=new B.S(6,200.65,206.09,"Efeitos penais s\xe3o consequ\xeancias da condena\xe7\xe3o, como a reincid\xeancia.",E.u,null)
A.baN=new B.S(6,206.09,210.56,"Juntando tudo, lei nova que ajuda alcan\xe7a o fato antigo.",E.u,null)
A.biv=new B.S(7,210.56,213.02,"O caminho de decis\xe3o, sim ou n\xe3o.",G.b2,null)
A.bks=new B.S(7,213.02,216.74,y.p,E.u,null)
A.bdz=new B.S(7,216.74,220.09,"Primeira pergunta, a lei nova apagou o crime?",E.u,null)
A.bcO=new B.S(7,220.09,223.89,"Se sim, a puni\xe7\xe3o acaba e os efeitos penais cessam.",E.u,null)
A.baP=new B.S(7,223.89,226.27,"Se n\xe3o, fa\xe7a a segunda pergunta.",E.u,null)
A.bgX=new B.S(7,226.27,229.92,"A lei nova favorece o agente de algum outro modo?",E.u,null)
A.bj7=new B.S(7,229.92,232.82,"Se sim, ela se aplica ao fato anterior.",E.u,null)
A.bm6=new B.S(7,232.82,235.8,"Se as duas forem n\xe3o, vale a lei antiga.",E.u,null)
A.bfE=new B.S(7,235.8,239.08,"Senten\xe7a final n\xe3o bloqueia a lei que ajuda.",E.u,null)
A.bkE=new B.S(8,239.08,240.82,"Comparando lado a lado.",G.b2,null)
A.bm8=new B.S(8,240.82,244.08,y.O,E.u,null)
A.bkv=new B.S(8,244.08,247.04,"De um lado, a conduta n\xe3o \xe9 mais crime.",E.u,null)
A.bh2=new B.S(8,247.04,251.21,"Nesse caso, para a execu\xe7\xe3o e cessam os efeitos penais.",E.u,null)
A.bcE=new B.S(8,251.21,254.62,"Do outro, continua crime, mas a lei melhorou.",E.u,null)
A.bhG=new B.S(8,254.62,257.96,"A pessoa segue condenada, pela regra melhor.",E.u,null)
A.bi4=new B.S(8,257.96,260.76,"Um lado apaga a puni\xe7\xe3o por completo.",E.u,null)
A.bmk=new B.S(8,260.76,263.94,"O outro lado s\xf3 deixa a puni\xe7\xe3o mais leve.",E.u,null)
A.beD=new B.S(8,263.94,267.28,"Nos dois, a lei nova ajuda e volta no tempo.",E.u,null)
A.bg6=new B.S(9,267.28,268.62,"Exemplo resolvido.",G.b2,null)
A.bbg=new B.S(9,268.62,272.12,"Vamos resolver o caso do Carlos, passo a passo.",E.u,null)
A.bdr=new B.S(9,272.12,279.33,"Carlos fez em dois mil e vinte uma conduta que na \xe9poca era crime e foi condenado a cumprir pena.",E.u,null)
A.baQ=new B.S(9,279.33,285.58,"Em dois mil e vinte e seis, uma lei nova deixou de tratar aquela conduta como crime.",E.u,null)
A.bkl=new B.S(9,285.58,292.65,"Pelo artigo segundo, Carlos para de cumprir a pena, porque aquilo que ele fez n\xe3o \xe9 mais crime.",E.u,null)
A.bel=new B.S(9,292.65,296.75,"Pergunta um do nosso caminho, deixou de ser crime? Sim.",E.u,null)
A.be8=new B.S(9,296.75,300.39,"Ent\xe3o a execu\xe7\xe3o para e os efeitos penais cessam.",E.u,null)
A.bg5=new B.S(9,300.39,302.03,"Agora mude um detalhe.",E.u,null)
A.bfg=new B.S(9,302.03,311.55,"Se a lei de dois mil e vinte e seis s\xf3 tivesse diminu\xeddo a pena, Carlos continuaria condenado, mas cumpriria a pena nova, menor.",E.u,null)
A.bdw=new B.S(9,311.55,315.57,"Viu a diferen\xe7a entre apagar o crime e aliviar a pena?",E.u,null)
A.bgW=new B.S(9,315.57,319.44,"Nos dois casos, a lei nova ajudou e voltou no tempo.",E.u,null)
A.bdq=new B.S(10,319.44,321,"Pegadinhas de prova.",G.b2,null)
A.bjU=new B.S(10,321,324.58,y.N,E.u,null)
A.bjX=new B.S(10,324.58,328.71,"Primeira, dizer que senten\xe7a final impede a lei nova.",E.u,null)
A.bet=new B.S(10,328.71,332.29,"N\xe3o impede, vale at\xe9 no transitado em julgado.",E.u,null)
A.biB=new B.S(10,332.29,336.5,"Segunda, achar que s\xf3 vale para processo em andamento.",E.u,null)
A.bes=new B.S(10,336.5,339.38,"Vale tamb\xe9m para quem j\xe1 cumpre pena.",E.u,null)
A.big=new B.S(10,339.38,343.27,"Terceira, confundir pena menor com apagar o crime.",E.u,null)
A.bck=new B.S(10,343.27,347.63,"Pena menor mant\xe9m a condena\xe7\xe3o, crime apagado a encerra.",E.u,null)
A.bkB=new B.S(10,347.63,351.22,"Quarta, pensar que lei mais dura tamb\xe9m volta.",E.u,null)
A.bdf=new B.S(10,351.22,354.72,"Lei posterior s\xf3 volta se favorecer o agente.",E.u,null)
A.bcs=new B.S(11,354.72,357.58,"Perguntas para responder de cabe\xe7a.",G.b2,null)
A.bdP=new B.S(11,357.58,361.43,y.g,E.u,null)
A.beq=new B.S(11,361.43,364.94,"Primeira, a conduta n\xe3o \xe9 mais crime, e a\xed?",E.u,null)
A.beZ=new B.S(11,364.94,369.28,"Resposta, para a execu\xe7\xe3o e cessam os efeitos penais.",E.u,null)
A.bkL=new B.S(11,369.28,373.69,"Segunda pergunta, a lei nova s\xf3 diminuiu a pena, e a\xed?",E.u,null)
A.bbk=new B.S(11,373.69,378.11,"Resposta, vale a pena nova, menor, para o fato antigo.",E.u,null)
A.bbf=new B.S(11,378.11,382.2,"Terceira, senten\xe7a final bloqueia a lei que ajuda?",E.u,null)
A.bkq=new B.S(11,382.2,386.2,"Resposta, n\xe3o, vale at\xe9 no transitado em julgado.",E.u,null)
A.blA=new B.S(11,386.2,389.72,y.q,E.u,null)
A.bbX=new B.S(12,389.72,391.48,"Onde as pessoas travam.",G.b2,null)
A.bcy=new B.S(12,391.48,394.17,"Repare onde quase todo mundo trava.",E.u,null)
A.bbj=new B.S(12,394.17,398.23,"Trava um, achar que lei nova n\xe3o alcan\xe7a fato antigo.",E.u,null)
A.bcH=new B.S(12,398.23,401.53,"Conserto, alcan\xe7a quando favorece o agente.",E.u,null)
A.bbD=new B.S(12,401.53,405.75,"Trava dois, confundir pena menor com fim da condena\xe7\xe3o.",E.u,null)
A.beU=new B.S(12,405.75,409.97,"Conserto, pena menor continua condena\xe7\xe3o, s\xf3 mais leve.",E.u,null)
A.bcp=new B.S(12,409.97,414.34,"Trava tr\xeas, esquecer que os efeitos penais tamb\xe9m cessam.",E.u,null)
A.bhW=new B.S(12,414.34,418.48,"Conserto, a condena\xe7\xe3o tamb\xe9m perde os efeitos penais.",E.u,null)
A.bcm=new B.S(13,418.48,419.67,"Ensine de volta.",G.b2,null)
A.bk9=new B.S(13,419.67,423.82,y.r,E.u,null)
A.bbx=new B.S(13,423.82,427.23,"Diga assim, lei nova que ajuda volta no tempo.",E.u,null)
A.biT=new B.S(13,427.23,431.68,"Se o fato deixou de ser crime, ningu\xe9m segue punido por ele.",E.u,null)
A.biU=new B.S(13,431.68,436.35,"Se s\xf3 melhorou, vale a regra melhor, mesmo ap\xf3s senten\xe7a final.",E.u,null)
A.bgY=new B.S(13,436.35,439.84,"Se explica assim, sem ler, aprendeu de verdade.",E.u,null)
A.bf4=new B.S(14,439.84,440.82,"Para guardar.",G.b2,null)
A.bc6=new B.S(14,440.82,443.68,"Para guardar, repita a f\xf3rmula comigo.",G.c2,null)
A.bj6=new B.S(14,443.68,446.62,"Deixou de ser crime, puni\xe7\xe3o encerrada.",G.c2,null)
A.bg3=new B.S(14,446.62,449.63,"Lei nova melhor, regra melhor para tr\xe1s.",G.c2,null)
A.bjS=new B.S(14,449.63,453.1,"Senten\xe7a final n\xe3o bloqueia quem \xe9 favorecido.",G.c2,null)
A.beS=new B.S(14,453.1,456.03,"Lei que ajuda volta, lei que piora n\xe3o.",G.c2,null)
A.bjo=new B.S(14,456.03,459.05,"Esse \xe9 o artigo segundo do C\xf3digo Penal.",G.c2,null)
A.blj=new B.S(14,459.05,462.38,y.i,G.c2,null)
A.cd6=w([A.biw,A.be4,A.bjV,A.bd0,A.bme,A.bkf,A.bdR,A.bdI,A.bjP,A.bdO,A.bhR,A.bgZ,A.bfJ,A.bb1,A.beJ,A.biz,A.bla,A.bcL,A.bkb,A.biQ,A.bcK,A.beO,A.bgC,A.bje,A.bbA,A.bfl,A.bgf,A.bf9,A.biX,A.bh8,A.beo,A.bi8,A.bls,A.bdn,A.bj0,A.bgE,A.baW,A.blo,A.bd_,A.baV,A.bhh,A.bi6,A.bkc,A.bcl,A.bbK,A.bi2,A.bih,A.biH,A.bdm,A.beQ,A.bkj,A.bdF,A.bfh,A.bfq,A.bbG,A.bfM,A.biS,A.biY,A.bbr,A.baN,A.biv,A.bks,A.bdz,A.bcO,A.baP,A.bgX,A.bj7,A.bm6,A.bfE,A.bkE,A.bm8,A.bkv,A.bh2,A.bcE,A.bhG,A.bi4,A.bmk,A.beD,A.bg6,A.bbg,A.bdr,A.baQ,A.bkl,A.bel,A.be8,A.bg5,A.bfg,A.bdw,A.bgW,A.bdq,A.bjU,A.bjX,A.bet,A.biB,A.bes,A.big,A.bck,A.bkB,A.bdf,A.bcs,A.bdP,A.beq,A.beZ,A.bkL,A.bbk,A.bbf,A.bkq,A.blA,A.bbX,A.bcy,A.bbj,A.bcH,A.bbD,A.beU,A.bcp,A.bhW,A.bcm,A.bk9,A.bbx,A.biT,A.biU,A.bgY,A.bf4,A.bc6,A.bj6,A.bg3,A.bjS,A.beS,A.bjo,A.blj],x.I)
A.c4X=w(["","O que mudou","O que acontece"],x.s)
A.cgk=w(["Crime apagado","Conduta n\xe3o \xe9 mais crime","Puni\xe7\xe3o encerrada e efeitos penais cessam"],x.s)
A.cC6=w(["Lei melhor","Pena menor ou outra vantagem","Regra nova vale para o fato anterior"],x.s)
A.ctq=w([A.cgk,A.cC6],x.E)
A.dRr=new H.oS("Artigo 2\xba do CP, quando a lei nova ajuda",A.c4X,A.ctq)
A.d0a=new C.dD([8,A.dRr],x.V)
A.cfb=w(["A conduta deixou de ser crime, o que acontece com quem foi condenado?","E se a lei nova s\xf3 diminuiu a pena?","Senten\xe7a j\xe1 final, transitada em julgado, bloqueia a lei que ajuda?","Lei nova mais dura tamb\xe9m volta no tempo?","Vale s\xf3 para processo ainda em andamento?"],x.s)
A.cAf=w(["Para a execu\xe7\xe3o da pena e cessam os efeitos penais da condena\xe7\xe3o. Ningu\xe9m segue punido por fato que a lei posterior deixou de considerar crime.","Vale a pena nova, menor, aplicada ao fato anterior. A pessoa continua condenada, s\xf3 que pela regra melhor.","N\xe3o bloqueia. A lei posterior que favorece o agente se aplica aos fatos anteriores, ainda que decididos por senten\xe7a condenat\xf3ria transitada em julgado.","N\xe3o. Lei posterior s\xf3 volta quando favorece o agente, de qualquer modo. Para piorar, nunca.","N\xe3o. Vale tamb\xe9m para quem j\xe1 cumpre pena e para quem j\xe1 teve senten\xe7a final."],x.s)
A.dSl=new H.i1("Lei posterior","A lei que veio depois do fato. No artigo segundo, \xe9 essa lei nova, e n\xe3o a antiga, que pode mudar a situa\xe7\xe3o de quem j\xe1 foi condenado.")
A.dSi=new H.i1("Agente","A pessoa que praticou a conduta. \xc9 ela quem a lei nova precisa favorecer para voltar no tempo.")
A.dSr=new H.i1("Favorecer","Melhorar a situa\xe7\xe3o do agente de qualquer modo, como diminuir a pena. Se a lei nova piora, ela n\xe3o se aplica ao fato antigo.")
A.dSI=new H.i1("Abolitio criminis","A aboli\xe7\xe3o do crime, quando a lei posterior deixa de considerar crime uma conduta que antes era. Com ela, para a execu\xe7\xe3o e cessam os efeitos penais da condena\xe7\xe3o.")
A.dSh=new H.i1("Senten\xe7a transitada em julgado","A decis\xe3o final, sem recurso pendente. Mesmo ela n\xe3o bloqueia a lei posterior que favorece o agente.")
A.dSq=new H.i1("Efeitos penais","As consequ\xeancias penais da condena\xe7\xe3o, como gerar reincid\xeancia. Quando o crime \xe9 abolido, esses efeitos cessam junto com a execu\xe7\xe3o da pena.")
A.ciw=w([A.dSl,A.dSi,A.dSr,A.dSI,A.dSh,A.dSq],x.R)
A.b7v=new H.Dj("Lei nova que favorece volta no tempo e beneficia o agente","Se lei posterior deixa de considerar o fato crime, ningu\xe9m pode ser punido por ele, e a lei mais favor\xe1vel se aplica aos fatos anteriores, mesmo com senten\xe7a j\xe1 transitada em julgado.","S\xe3o duas faces: a aboli\xe7\xe3o do crime apaga execu\xe7\xe3o e efeitos penais da condena\xe7\xe3o, e a lei posterior mais ben\xe9fica retroage para favorecer o agente. A retroatividade aqui \xe9 s\xf3 para beneficiar. Lei nova mais severa n\xe3o volta, como manda a anterioridade do art. 1\xba.",A.cfb,A.cAf,"Crime apagado de um lado, lei melhor do outro, e nos dois a lei nova ajuda e volta no tempo. Senten\xe7a final n\xe3o bloqueia quem \xe9 favorecido.","Crime apagado = puni\xe7\xe3o encerrada\nLei nova melhor + fato anterior = regra melhor","Se a lei nova ajuda, ela alcan\xe7a o fato anterior. Senten\xe7a final n\xe3o bloqueia quem \xe9 favorecido.",M.aeD,A.ciw,"O caso do Carlos","Carlos fez em 2020 uma conduta que na \xe9poca era crime e foi condenado a cumprir pena. Em 2026, uma lei nova deixou de tratar aquela conduta como crime. Pelo art. 2\xba, Carlos para de cumprir a pena, porque aquilo que ele fez n\xe3o \xe9 mais crime. Se a lei de 2026 s\xf3 tivesse diminu\xeddo a pena, Carlos continuaria condenado, mas cumpriria a pena nova, menor.")
A.aEU=new D.Hc("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/lei-seca/cp-artigo-2-droll-barge.mp3",A.cd6,A.d0a,"Abertura. E se o que era crime ontem deixar de ser crime amanh\xe3? Hoje \xe9 o artigo segundo do C\xf3digo Penal. Ele trata da lei penal no tempo. E pode abrir a pris\xe3o de quem j\xe1 foi condenado.\\n\\nUma cena da vida real. Imagine uma pessoa condenada, cumprindo pena. Na \xe9poca do fato, a conduta era crime. Anos depois, o Congresso muda a lei. Aquela conduta deixa de ser crime para todo mundo. Ela continua presa, s\xf3 porque foi condenada antes? Guarde essa cena, porque o artigo segundo responde exatamente isso.\\n\\nTexto oficial. Leia comigo o texto da lei, palavra por palavra. Ningu\xe9m pode ser punido por fato que lei posterior deixa de considerar crime, cessando em virtude dela a execu\xe7\xe3o e os efeitos penais da senten\xe7a condenat\xf3ria. Par\xe1grafo \xfanico. A lei posterior, que de qualquer modo favorecer o agente, aplica-se aos fatos anteriores, ainda que decididos por senten\xe7a condenat\xf3ria transitada em julgado. S\xe3o duas partes olhando para o passado. Repare, a lei nova aqui n\xe3o pune, ela ajuda. Guarde tr\xeas palavras. Lei posterior. Favorecer o agente. Fatos anteriores.\\n\\nA ideia central, em linguagem simples. Em palavras bem simples, funciona assim. Lei nova que ajuda a pessoa volta no tempo. Ela alcan\xe7a fatos antigos, mesmo julgados. Se a conduta deixou de ser crime, a puni\xe7\xe3o acaba. Se a pena ficou menor, vale a pena menor. Lei nova que piora n\xe3o volta para prejudicar.\\n\\nUma analogia do dia a dia. Pense numa multa de tr\xe2nsito j\xe1 aplicada. Depois, a cidade v\xea que a regra era exagerada. E apaga aquela infra\xe7\xe3o da lista de proibi\xe7\xf5es. Seria justo seguir cobrando essa multa? Na lei penal, a l\xf3gica \xe9 parecida e mais forte. Se o fato n\xe3o \xe9 mais crime, a pena n\xe3o continua. A regra nova que ajuda limpa o caminho para tr\xe1s. Quem foi punido por algo hoje permitido n\xe3o segue punido.\\n\\nDesmontando as duas partes. Agora vamos separar as duas partes do artigo. A primeira parte \xe9 a principal, chamada de caput. Ela fala da conduta que deixou de ser crime. Ningu\xe9m pode ser punido por fato que lei posterior deixa de considerar crime. A execu\xe7\xe3o para e os efeitos penais cessam. Indeniza\xe7\xe3o civil \xe9 outra hist\xf3ria. A segunda parte \xe9 o par\xe1grafo \xfanico. Ele fala da lei posterior que favorece o agente. Favorecer pode ser diminuir a pena. Essa lei melhor se aplica aos fatos anteriores. E vale mesmo com senten\xe7a transitada em julgado. Apagou o crime, acaba a puni\xe7\xe3o, melhorou, vale a regra melhor.\\n\\nOs termos, um por um. Vamos traduzir as palavras dif\xedceis. Posterior \xe9 a lei que veio depois do fato. Agente \xe9 a pessoa que praticou a conduta. Favorecer \xe9 melhorar a situa\xe7\xe3o dela. Transitada em julgado \xe9 a decis\xe3o final, sem recurso. Execu\xe7\xe3o \xe9 o cumprimento da pena. Efeitos penais s\xe3o consequ\xeancias da condena\xe7\xe3o, como a reincid\xeancia. Juntando tudo, lei nova que ajuda alcan\xe7a o fato antigo.\\n\\nO caminho de decis\xe3o, sim ou n\xe3o. Quando cair um caso, percorra este caminho comigo. Primeira pergunta, a lei nova apagou o crime? Se sim, a puni\xe7\xe3o acaba e os efeitos penais cessam. Se n\xe3o, fa\xe7a a segunda pergunta. A lei nova favorece o agente de algum outro modo? Se sim, ela se aplica ao fato anterior. Se as duas forem n\xe3o, vale a lei antiga. Senten\xe7a final n\xe3o bloqueia a lei que ajuda.\\n\\nComparando lado a lado. Compare os dois lados para nunca confundir. De um lado, a conduta n\xe3o \xe9 mais crime. Nesse caso, para a execu\xe7\xe3o e cessam os efeitos penais. Do outro, continua crime, mas a lei melhorou. A pessoa segue condenada, pela regra melhor. Um lado apaga a puni\xe7\xe3o por completo. O outro lado s\xf3 deixa a puni\xe7\xe3o mais leve. Nos dois, a lei nova ajuda e volta no tempo.\\n\\nExemplo resolvido. Vamos resolver o caso do Carlos, passo a passo. Carlos fez em dois mil e vinte uma conduta que na \xe9poca era crime e foi condenado a cumprir pena. Em dois mil e vinte e seis, uma lei nova deixou de tratar aquela conduta como crime. Pelo artigo segundo, Carlos para de cumprir a pena, porque aquilo que ele fez n\xe3o \xe9 mais crime. Pergunta um do nosso caminho, deixou de ser crime? Sim. Ent\xe3o a execu\xe7\xe3o para e os efeitos penais cessam. Agora mude um detalhe. Se a lei de dois mil e vinte e seis s\xf3 tivesse diminu\xeddo a pena, Carlos continuaria condenado, mas cumpriria a pena nova, menor. Viu a diferen\xe7a entre apagar o crime e aliviar a pena? Nos dois casos, a lei nova ajudou e voltou no tempo.\\n\\nPegadinhas de prova. Cuidado com as trocas que a prova adora fazer. Primeira, dizer que senten\xe7a final impede a lei nova. N\xe3o impede, vale at\xe9 no transitado em julgado. Segunda, achar que s\xf3 vale para processo em andamento. Vale tamb\xe9m para quem j\xe1 cumpre pena. Terceira, confundir pena menor com apagar o crime. Pena menor mant\xe9m a condena\xe7\xe3o, crime apagado a encerra. Quarta, pensar que lei mais dura tamb\xe9m volta. Lei posterior s\xf3 volta se favorecer o agente.\\n\\nPerguntas para responder de cabe\xe7a. Agora pause na sua cabe\xe7a e responda sem olhar. Primeira, a conduta n\xe3o \xe9 mais crime, e a\xed? Resposta, para a execu\xe7\xe3o e cessam os efeitos penais. Segunda pergunta, a lei nova s\xf3 diminuiu a pena, e a\xed? Resposta, vale a pena nova, menor, para o fato antigo. Terceira, senten\xe7a final bloqueia a lei que ajuda? Resposta, n\xe3o, vale at\xe9 no transitado em julgado. Se voc\xea acertou as tr\xeas, o artigo j\xe1 \xe9 seu.\\n\\nOnde as pessoas travam. Repare onde quase todo mundo trava. Trava um, achar que lei nova n\xe3o alcan\xe7a fato antigo. Conserto, alcan\xe7a quando favorece o agente. Trava dois, confundir pena menor com fim da condena\xe7\xe3o. Conserto, pena menor continua condena\xe7\xe3o, s\xf3 mais leve. Trava tr\xeas, esquecer que os efeitos penais tamb\xe9m cessam. Conserto, a condena\xe7\xe3o tamb\xe9m perde os efeitos penais.\\n\\nEnsine de volta. Agora ensine de volta, como se explicasse para um amigo. Diga assim, lei nova que ajuda volta no tempo. Se o fato deixou de ser crime, ningu\xe9m segue punido por ele. Se s\xf3 melhorou, vale a regra melhor, mesmo ap\xf3s senten\xe7a final. Se explica assim, sem ler, aprendeu de verdade.\\n\\nPara guardar. Para guardar, repita a f\xf3rmula comigo. Deixou de ser crime, puni\xe7\xe3o encerrada. Lei nova melhor, regra melhor para tr\xe1s. Senten\xe7a final n\xe3o bloqueia quem \xe9 favorecido. Lei que ajuda volta, lei que piora n\xe3o. Esse \xe9 o artigo segundo do C\xf3digo Penal. Na pr\xf3xima, a gente continua a partir daqui.",A.b7v)
A.bkr=new B.S(0,0,0.72,"Abertura.",G.c2,null)
A.bju=new B.S(0,0.72,7.17,"Uma lei criada s\xf3 para uma emerg\xeancia pode punir depois que a emerg\xeancia acabou?",G.b2,null)
A.bji=new B.S(0,7.17,10.47,"Hoje \xe9 o artigo terceiro do C\xf3digo Penal.",G.c2,null)
A.bm9=new B.S(0,10.47,14.33,"A ep\xedgrafe dele \xe9 lei excepcional ou tempor\xe1ria.",E.u,null)
A.bcU=new B.S(0,14.33,18.6,"E a resposta \xe9 sim, se o fato foi durante a vig\xeancia.",E.u,null)
A.bhH=new B.S(1,18.6,20.24,"Uma cena da vida real.",G.b2,null)
A.biR=new B.S(1,20.24,24.13,"Imagine uma calamidade atingindo uma cidade inteira.",E.u,null)
A.bbN=new B.S(1,24.13,28.09,"Surge ent\xe3o uma lei tempor\xe1ria punindo certa conduta.",E.u,null)
A.bit=new B.S(1,28.09,31.53,"Uma pessoa pratica essa conduta na calamidade.",E.u,null)
A.bcb=new B.S(1,31.53,35.93,"Depois, a calamidade passa e a lei tempor\xe1ria chega ao fim.",E.u,null)
A.bcj=new B.S(1,35.93,39.6,"S\xf3 ent\xe3o o caso dessa pessoa chega ao julgamento.",E.u,null)
A.blq=new B.S(1,39.6,42.36,"Ela escapa s\xf3 porque a lei j\xe1 acabou?",E.u,null)
A.bgN=new B.S(2,42.36,43.5,"Texto oficial.",G.b2,null)
A.ben=new B.S(2,43.5,47.39,y.W,I.j7,null)
A.bcN=new B.S(2,47.39,57.46,"A lei excepcional ou tempor\xe1ria, embora decorrido o per\xedodo de sua dura\xe7\xe3o ou cessadas as circunst\xe2ncias que a determinaram,",I.j7,null)
A.bhf=new B.S(2,57.46,61.44,"aplica-se ao fato praticado durante sua vig\xeancia.",E.u,null)
A.blX=new B.S(2,61.44,65.5,"\xc9 uma frase s\xf3, mas ela carrega uma regra inteira.",E.u,null)
A.bfZ=new B.S(2,65.5,68.26,"O ponto decisivo \xe9 a data do fato.",E.u,null)
A.bkS=new B.S(2,68.26,69.81,"Guarde tr\xeas ideias.",E.u,null)
A.bkw=new B.S(2,69.81,70.94,"Lei que acaba.",G.ew,null)
A.bgR=new B.S(2,70.94,72.89,"Fato durante a vig\xeancia.",G.ew,null)
A.biI=new B.S(2,72.89,74.76,"Aplica\xe7\xe3o mesmo depois.",G.ew,null)
A.bjL=new B.S(3,74.76,77.6,"A ideia central, em linguagem simples.",G.b2,null)
A.bc9=new B.S(3,77.6,80.59,"Em palavras bem simples, funciona assim.",E.u,null)
A.blx=new B.S(3,80.59,84.4,"Algumas leis nascem com data ou motivo para acabar.",E.u,null)
A.bgb=new B.S(3,84.4,88.22,"Mesmo depois do fim, elas alcan\xe7am o passado delas.",E.u,null)
A.bb2=new B.S(3,88.22,93,"Quem praticou o fato enquanto a lei valia responde por essa lei.",E.u,null)
A.bdB=new B.S(3,93,96.44,"N\xe3o importa se o julgamento vem depois do fim.",E.u,null)
A.blp=new B.S(3,96.44,101,"O que manda \xe9 o momento do fato, n\xe3o o momento do julgamento.",E.u,null)
A.bf7=new B.S(4,101,102.89,"Uma analogia do dia a dia.",G.b2,null)
A.bfB=new B.S(4,102.89,106.39,"Pense numa rua interditada durante uma enchente.",E.u,null)
A.bhZ=new B.S(4,106.39,109.45,"A placa avisa que ningu\xe9m pode atravessar.",E.u,null)
A.bhv=new B.S(4,109.45,113.24,"Um motorista ignora a placa e atravessa mesmo assim.",E.u,null)
A.bbB=new B.S(4,113.24,116.22,"Dias depois, a \xe1gua baixa e a rua reabre.",E.u,null)
A.bkm=new B.S(4,116.22,119.94,"A multa chega na casa dele s\xf3 depois da reabertura.",E.u,null)
A.bj9=new B.S(4,119.94,123.73,"Seria estranho ele dizer que a interdi\xe7\xe3o j\xe1 acabou.",E.u,null)
A.bbR=new B.S(4,123.73,128.24,"A infra\xe7\xe3o aconteceu durante a interdi\xe7\xe3o, e \xe9 isso que conta.",E.u,null)
A.bgo=new B.S(4,128.24,132.32,"Com a lei excepcional ou tempor\xe1ria, a l\xf3gica \xe9 a mesma.",E.u,null)
A.bhl=new B.S(5,132.32,134.52,"Desmontando a lei que acaba.",G.b2,null)
A.bco=new B.S(5,134.52,137.81,"Agora vamos separar as pe\xe7as desse artigo.",E.u,null)
A.bm3=new B.S(5,137.81,140.32,"Primeira pe\xe7a, a lei tempor\xe1ria.",E.u,null)
A.bc5=new B.S(5,140.32,144.01,"Ela j\xe1 nasce com um per\xedodo de dura\xe7\xe3o marcado.",E.u,null)
A.beA=new B.S(5,144.01,147.77,"Passou o per\xedodo, ela n\xe3o vale para fatos novos.",E.u,null)
A.bfV=new B.S(5,147.77,150.28,"Segunda pe\xe7a, a lei excepcional.",E.u,null)
A.bfm=new B.S(5,150.28,153.89,"Ela nasce de uma circunst\xe2ncia fora do normal.",E.u,null)
A.bhK=new B.S(5,153.89,158.52,"Quando essa circunst\xe2ncia cessa, ela tamb\xe9m deixa de valer.",E.u,null)
A.bfj=new B.S(5,158.52,161.73,"Terceira pe\xe7a, a regra que junta as duas.",E.u,null)
A.beY=new B.S(5,161.73,166.75,"Mesmo depois do fim, a lei continua se aplicando ao fato antigo.",E.u,null)
A.bc1=new B.S(5,166.75,170.6,"Mas s\xf3 ao fato praticado durante a vig\xeancia dela.",E.u,null)
A.be7=new B.S(5,170.6,174.36,"Fato depois do fim n\xe3o \xe9 alcan\xe7ado por essa lei.",E.u,null)
A.bgI=new B.S(6,174.36,176.06,"Os termos, um por um.",G.b2,null)
A.bfG=new B.S(6,176.06,178.98,"Vamos traduzir as palavras dif\xedceis.",E.u,null)
A.biN=new B.S(6,178.98,182.95,"Tempor\xe1ria \xe9 a lei com prazo de dura\xe7\xe3o definido.",E.u,null)
A.blO=new B.S(6,182.95,187.81,"Excepcional \xe9 a lei criada para uma situa\xe7\xe3o fora do normal.",E.u,null)
A.bge=new B.S(6,187.81,191.62,"Vig\xeancia \xe9 o per\xedodo em que a lei est\xe1 valendo.",E.u,null)
A.bhz=new B.S(6,191.62,195.91,"Decorrido \xe9 prazo passado, cessadas \xe9 motivo acabado.",E.u,null)
A.bh9=new B.S(6,195.91,200.45,"Circunst\xe2ncias que a determinaram s\xe3o os motivos da lei.",E.u,null)
A.bjY=new B.S(6,200.45,206.28,"Juntando tudo, a lei acaba, mas o fato do tempo dela continua alcan\xe7ado.",E.u,null)
A.bgK=new B.S(7,206.28,208.78,"O caminho de decis\xe3o, sim ou n\xe3o.",G.b2,null)
A.bkZ=new B.S(7,208.78,212.57,y.p,E.u,null)
A.bdJ=new B.S(7,212.57,216.74,"Primeira pergunta, a lei era excepcional ou tempor\xe1ria?",E.u,null)
A.bdV=new B.S(7,216.74,220.61,"Se a resposta for n\xe3o, este artigo n\xe3o \xe9 o caminho.",E.u,null)
A.bi_=new B.S(7,220.61,224.17,y.e,E.u,null)
A.bcR=new B.S(7,224.17,227.96,"O fato foi praticado durante a vig\xeancia dessa lei?",E.u,null)
A.bfC=new B.S(7,227.96,231.97,"Se a resposta for n\xe3o, ela n\xe3o se aplica a esse fato.",E.u,null)
A.ber=new B.S(7,231.97,235.99,"Se forem dois sim, ela se aplica mesmo depois do fim.",E.u,null)
A.bf0=new B.S(7,235.99,240.16,y.n,E.u,null)
A.bdt=new B.S(8,240.16,241.95,"Comparando lado a lado.",G.b2,null)
A.blJ=new B.S(8,241.95,245.31,"Compare os dois tipos para nunca confundir.",E.u,null)
A.beB=new B.S(8,245.31,250.22,"De um lado, a lei tempor\xe1ria, que acaba quando o prazo termina.",E.u,null)
A.bj5=new B.S(8,250.22,255.91,"Do outro lado, a lei excepcional, que acaba quando a circunst\xe2ncia cessa.",E.u,null)
A.bbM=new B.S(8,255.91,258.01,"Uma olha para o calend\xe1rio.",E.u,null)
A.bgi=new B.S(8,258.01,261.6,"A outra olha para a situa\xe7\xe3o que a fez nascer.",E.u,null)
A.bjH=new B.S(8,261.6,265.42,"O fim de cada uma acontece de um jeito diferente.",E.u,null)
A.bmh=new B.S(8,265.42,269.71,"Mas a consequ\xeancia para o fato antigo \xe9 igual nas duas.",E.u,null)
A.bgJ=new B.S(8,269.71,273.76,"Quem agiu durante a vig\xeancia responde depois do fim.",E.u,null)
A.bh4=new B.S(9,273.76,275.14,"Exemplo resolvido.",G.b2,null)
A.bd4=new B.S(9,275.14,278.28,y.I,E.u,null)
A.bhx=new B.S(9,278.28,280.58,"Regra s\xf3 durante a emerg\xeancia.",E.u,null)
A.be0=new B.S(9,280.58,285.33,"Durante uma calamidade, uma lei tempor\xe1ria pune certa conduta.",E.u,null)
A.bb9=new B.S(9,285.33,293.69,"Quem a pratica naquele per\xedodo responde por ela mesmo se o julgamento ocorrer depois que a calamidade acabou.",E.u,null)
A.bbz=new B.S(9,293.69,296.68,"Pergunta um, a lei era tempor\xe1ria? Sim.",E.u,null)
A.bkV=new B.S(9,296.68,300.51,"Pergunta dois, o fato foi durante a vig\xeancia? Sim.",E.u,null)
A.bij=new B.S(9,300.51,305.11,"Ent\xe3o a lei se aplica, mesmo com o julgamento depois do fim.",E.u,null)
A.bbd=new B.S(9,305.11,307.1,"Agora o exemplo contr\xe1rio.",E.u,null)
A.bhQ=new B.S(9,307.1,310.63,"Outra pessoa faz o mesmo depois da calamidade.",E.u,null)
A.bml=new B.S(9,310.63,314.54,"Nesse caso, a lei tempor\xe1ria j\xe1 n\xe3o estava valendo.",E.u,null)
A.bey=new B.S(9,314.54,317.68,"Logo, ela n\xe3o se aplica a esse fato novo.",E.u,null)
A.bcP=new B.S(10,317.68,319.16,"Pegadinhas de prova.",G.b2,null)
A.bgu=new B.S(10,319.16,322.56,y.N,E.u,null)
A.bfH=new B.S(10,322.56,327.22,"Primeira pegadinha, dizer que o fim da lei apaga o fato antigo.",E.u,null)
A.bg2=new B.S(10,327.22,330.55,"N\xe3o apaga, ela se aplica ao fato da vig\xeancia.",E.u,null)
A.biC=new B.S(10,330.55,335.36,"Segunda pegadinha, trocar a data do fato pela data do julgamento.",E.u,null)
A.biK=new B.S(10,335.36,338.46,"O que conta \xe9 quando o fato foi praticado.",E.u,null)
A.bfy=new B.S(10,338.46,342.68,"Terceira pegadinha, confundir tempor\xe1ria com excepcional.",E.u,null)
A.bbS=new B.S(10,342.68,347.04,"Tempor\xe1ria tem prazo, excepcional depende da circunst\xe2ncia.",E.u,null)
A.blL=new B.S(10,347.04,351.56,"Quarta pegadinha, aplicar a lei a fato posterior ao fim dela.",E.u,null)
A.bmj=new B.S(10,351.56,355.92,"Depois do fim, ela s\xf3 alcan\xe7a quem agiu durante a vig\xeancia.",E.u,null)
A.bjn=new B.S(11,355.92,358.79,"Perguntas para responder de cabe\xe7a.",G.b2,null)
A.bej=new B.S(11,358.79,362.64,y.g,E.u,null)
A.bdu=new B.S(11,362.64,367.97,"Primeira pergunta, a lei acabou e o fato foi durante ela. Aplica?",E.u,null)
A.bgt=new B.S(11,367.97,371.98,"Resposta, sim, ela se aplica ao fato da vig\xeancia.",E.u,null)
A.bln=new B.S(11,371.98,376.49,"Segunda pergunta, e se o fato foi depois do fim da lei?",E.u,null)
A.bi0=new B.S(11,376.49,381.66,"Resposta, n\xe3o, essa lei n\xe3o alcan\xe7a fato posterior ao fim dela.",E.u,null)
A.biJ=new B.S(11,381.66,386.57,"Terceira pergunta, o que separa a tempor\xe1ria da excepcional?",E.u,null)
A.bdL=new B.S(11,386.57,392.56,"Resposta, a tempor\xe1ria tem prazo, a excepcional depende da circunst\xe2ncia.",E.u,null)
A.bke=new B.S(11,392.56,396.08,y.q,E.u,null)
A.bjT=new B.S(12,396.08,397.89,"Onde as pessoas travam.",G.b2,null)
A.bff=new B.S(12,397.89,400.64,"Repare onde quase todo mundo trava.",E.u,null)
A.bcd=new B.S(12,400.64,405.36,"Trava um, achar que lei que acabou n\xe3o serve para mais nada.",E.u,null)
A.bjr=new B.S(12,405.36,409.92,"Conserto, n\xe3o vale para fato novo, mas vale para o antigo.",E.u,null)
A.bdo=new B.S(12,409.92,413.62,"Trava dois, olhar s\xf3 para a data do julgamento.",E.u,null)
A.blM=new B.S(12,413.62,418.57,"Conserto, volte sempre para a data em que o fato foi praticado.",E.u,null)
A.bkT=new B.S(12,418.57,422.11,"Trava tr\xeas, misturar prazo com circunst\xe2ncia.",E.u,null)
A.baO=new B.S(12,422.11,426.28,"Conserto, calend\xe1rio de um lado, emerg\xeancia do outro.",E.u,null)
A.beT=new B.S(13,426.28,427.44,"Ensine de volta.",G.b2,null)
A.bin=new B.S(13,427.44,431.51,y.r,E.u,null)
A.blZ=new B.S(13,431.51,434.77,"Diga assim, tem lei que j\xe1 nasce para acabar.",E.u,null)
A.beW=new B.S(13,434.77,439.49,"Mesmo assim, quem descumpriu enquanto ela valia responde por ela.",E.u,null)
A.bgy=new B.S(13,439.49,443.78,"O julgamento pode vir depois, o que conta \xe9 a data do fato.",E.u,null)
A.bdC=new B.S(13,443.78,448.64,y.k,E.u,null)
A.bld=new B.S(14,448.64,449.61,"Para guardar.",G.b2,null)
A.bik=new B.S(14,449.61,452.44,"Para guardar, repita a f\xf3rmula comigo.",G.c2,null)
A.bcT=new B.S(14,452.44,456.53,"Lei tempor\xe1ria ou excepcional, fato durante a vig\xeancia.",G.c2,null)
A.bjz=new B.S(14,456.53,459.14,"Mesmo depois do fim, ela se aplica.",G.c2,null)
A.bkd=new B.S(14,459.14,461.82,"Fato depois do fim, ela n\xe3o alcan\xe7a.",G.c2,null)
A.biZ=new B.S(14,461.82,464.95,"A data do fato manda, n\xe3o a do julgamento.",G.c2,null)
A.bk8=new B.S(14,464.95,468,"Esse \xe9 o artigo terceiro do C\xf3digo Penal.",G.c2,null)
A.bfz=new B.S(14,468,471.3,y.i,G.c2,null)
A.ccc=w([A.bkr,A.bju,A.bji,A.bm9,A.bcU,A.bhH,A.biR,A.bbN,A.bit,A.bcb,A.bcj,A.blq,A.bgN,A.ben,A.bcN,A.bhf,A.blX,A.bfZ,A.bkS,A.bkw,A.bgR,A.biI,A.bjL,A.bc9,A.blx,A.bgb,A.bb2,A.bdB,A.blp,A.bf7,A.bfB,A.bhZ,A.bhv,A.bbB,A.bkm,A.bj9,A.bbR,A.bgo,A.bhl,A.bco,A.bm3,A.bc5,A.beA,A.bfV,A.bfm,A.bhK,A.bfj,A.beY,A.bc1,A.be7,A.bgI,A.bfG,A.biN,A.blO,A.bge,A.bhz,A.bh9,A.bjY,A.bgK,A.bkZ,A.bdJ,A.bdV,A.bi_,A.bcR,A.bfC,A.ber,A.bf0,A.bdt,A.blJ,A.beB,A.bj5,A.bbM,A.bgi,A.bjH,A.bmh,A.bgJ,A.bh4,A.bd4,A.bhx,A.be0,A.bb9,A.bbz,A.bkV,A.bij,A.bbd,A.bhQ,A.bml,A.bey,A.bcP,A.bgu,A.bfH,A.bg2,A.biC,A.biK,A.bfy,A.bbS,A.blL,A.bmj,A.bjn,A.bej,A.bdu,A.bgt,A.bln,A.bi0,A.biJ,A.bdL,A.bke,A.bjT,A.bff,A.bcd,A.bjr,A.bdo,A.blM,A.bkT,A.baO,A.beT,A.bin,A.blZ,A.beW,A.bgy,A.bdC,A.bld,A.bik,A.bcT,A.bjz,A.bkd,A.biZ,A.bk8,A.bfz],x.I)
A.c0N=w(["","Como acaba","Fato praticado durante a vig\xeancia"],x.s)
A.c9O=w(["Lei tempor\xe1ria","Passado o per\xedodo de dura\xe7\xe3o","A lei se aplica, mesmo depois do fim"],x.s)
A.cFY=w(["Lei excepcional","Cessadas as circunst\xe2ncias que a determinaram","A lei se aplica, mesmo depois do fim"],x.s)
A.cLi=w([A.c9O,A.cFY],x.E)
A.dRm=new H.oS("Artigo 3\xba do CP, os dois tipos de lei que acaba",A.c0N,A.cLi)
A.d08=new C.dD([8,A.dRm],x.V)
A.cmp=w(["A lei tempor\xe1ria acabou e o fato foi durante a vig\xeancia dela. Ela ainda se aplica?","E se o fato foi praticado depois do fim da lei?","O que separa a lei tempor\xe1ria da lei excepcional?","A data do julgamento muda a aplica\xe7\xe3o da lei?","O fim da lei apaga a puni\xe7\xe3o de quem agiu durante a vig\xeancia?"],x.s)
A.cRt=w(["Sim. O artigo terceiro manda aplicar a lei excepcional ou tempor\xe1ria ao fato praticado durante sua vig\xeancia, mesmo depois do fim dela.","N\xe3o. Depois do fim, a lei s\xf3 alcan\xe7a quem agiu durante a vig\xeancia. Fato posterior n\xe3o \xe9 alcan\xe7ado por ela.","A tempor\xe1ria tem per\xedodo de dura\xe7\xe3o marcado e acaba quando o prazo passa. A excepcional nasce de uma circunst\xe2ncia fora do normal e acaba quando ela cessa.","N\xe3o. O julgamento pode ocorrer depois que a lei acabou. O que conta \xe9 o fato ter sido praticado enquanto ela valia.","N\xe3o apaga. Ela deixa de valer para fatos novos, mas continua valendo para o fato antigo, praticado na vig\xeancia dela."],x.s)
A.dSu=new H.i1("Lei tempor\xe1ria","Lei que j\xe1 nasce com per\xedodo de dura\xe7\xe3o definido. Passado esse per\xedodo, ela deixa de valer para fatos novos, mas continua alcan\xe7ando o fato praticado durante a vig\xeancia.")
A.dSF=new H.i1("Lei excepcional","Lei criada para uma circunst\xe2ncia fora do normal, como uma calamidade. Quando essa circunst\xe2ncia cessa, ela deixa de valer para fatos novos.")
A.dSo=new H.i1("Vig\xeancia","O per\xedodo em que a lei est\xe1 valendo. \xc9 dentro desse per\xedodo que o fato precisa ter sido praticado para a lei se aplicar depois do fim.")
A.dSj=new H.i1("Circunst\xe2ncias que a determinaram","Os motivos fora do normal que fizeram a lei excepcional nascer. Cessadas quer dizer que esses motivos acabaram.")
A.dSz=new H.i1("Fato praticado durante a vig\xeancia","Aquilo que a pessoa fez enquanto a lei ainda valia. \xc9 essa data que decide a aplica\xe7\xe3o, e n\xe3o a data do julgamento.")
A.dSv=new H.i1("Ultratividade","O nome que se d\xe1 a esse efeito do artigo terceiro. A lei j\xe1 acabou, mas continua se aplicando ao fato do tempo em que ela valia.")
A.cyh=w([A.dSu,A.dSF,A.dSo,A.dSj,A.dSz,A.dSv],x.R)
A.b7w=new H.Dj("Lei tempor\xe1ria ou excepcional continua valendo para o fato do seu tempo","A lei excepcional ou tempor\xe1ria se aplica ao fato praticado durante sua vig\xeancia, mesmo depois de passado o prazo ou cessadas as circunst\xe2ncias que a criaram.","\xc9 a ultratividade: a lei feita para um per\xedodo ou uma emerg\xeancia n\xe3o perde for\xe7a sobre os fatos daquele per\xedodo. Sem isso, bastaria esperar a lei expirar para escapar da puni\xe7\xe3o, e a norma emergencial nasceria fraca. \xc9 exce\xe7\xe3o \xe0 retroatividade ben\xe9fica do art. 2\xba.",A.cmp,A.cRt,"Calend\xe1rio de um lado, emerg\xeancia do outro. Nos dois casos, quem praticou o fato durante a vig\xeancia responde pela lei mesmo depois do fim dela.","Lei tempor\xe1ria ou excepcional + fato na vig\xeancia = lei se aplica\nFato depois do fim = lei n\xe3o alcan\xe7a","A lei tempor\xe1ria ou excepcional continua valendo para o fato praticado enquanto ela existia, mesmo com julgamento depois do fim.",M.acJ,A.cyh,"Regra s\xf3 durante a emerg\xeancia","Durante uma calamidade, uma lei tempor\xe1ria pune certa conduta. Quem a pratica naquele per\xedodo responde por ela mesmo se o julgamento ocorrer depois que a calamidade acabou.")
A.aEW=new D.Hc("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/lei-seca/cp-artigo-3-droll-barge.mp3",A.ccc,A.d08,"Abertura. Uma lei criada s\xf3 para uma emerg\xeancia pode punir depois que a emerg\xeancia acabou? Hoje \xe9 o artigo terceiro do C\xf3digo Penal. A ep\xedgrafe dele \xe9 lei excepcional ou tempor\xe1ria. E a resposta \xe9 sim, se o fato foi durante a vig\xeancia.\\n\\nUma cena da vida real. Imagine uma calamidade atingindo uma cidade inteira. Surge ent\xe3o uma lei tempor\xe1ria punindo certa conduta. Uma pessoa pratica essa conduta na calamidade. Depois, a calamidade passa e a lei tempor\xe1ria chega ao fim. S\xf3 ent\xe3o o caso dessa pessoa chega ao julgamento. Ela escapa s\xf3 porque a lei j\xe1 acabou?\\n\\nTexto oficial. Leia comigo o texto da lei, palavra por palavra. A lei excepcional ou tempor\xe1ria, embora decorrido o per\xedodo de sua dura\xe7\xe3o ou cessadas as circunst\xe2ncias que a determinaram, aplica-se ao fato praticado durante sua vig\xeancia. \xc9 uma frase s\xf3, mas ela carrega uma regra inteira. O ponto decisivo \xe9 a data do fato. Guarde tr\xeas ideias. Lei que acaba. Fato durante a vig\xeancia. Aplica\xe7\xe3o mesmo depois.\\n\\nA ideia central, em linguagem simples. Em palavras bem simples, funciona assim. Algumas leis nascem com data ou motivo para acabar. Mesmo depois do fim, elas alcan\xe7am o passado delas. Quem praticou o fato enquanto a lei valia responde por essa lei. N\xe3o importa se o julgamento vem depois do fim. O que manda \xe9 o momento do fato, n\xe3o o momento do julgamento.\\n\\nUma analogia do dia a dia. Pense numa rua interditada durante uma enchente. A placa avisa que ningu\xe9m pode atravessar. Um motorista ignora a placa e atravessa mesmo assim. Dias depois, a \xe1gua baixa e a rua reabre. A multa chega na casa dele s\xf3 depois da reabertura. Seria estranho ele dizer que a interdi\xe7\xe3o j\xe1 acabou. A infra\xe7\xe3o aconteceu durante a interdi\xe7\xe3o, e \xe9 isso que conta. Com a lei excepcional ou tempor\xe1ria, a l\xf3gica \xe9 a mesma.\\n\\nDesmontando a lei que acaba. Agora vamos separar as pe\xe7as desse artigo. Primeira pe\xe7a, a lei tempor\xe1ria. Ela j\xe1 nasce com um per\xedodo de dura\xe7\xe3o marcado. Passou o per\xedodo, ela n\xe3o vale para fatos novos. Segunda pe\xe7a, a lei excepcional. Ela nasce de uma circunst\xe2ncia fora do normal. Quando essa circunst\xe2ncia cessa, ela tamb\xe9m deixa de valer. Terceira pe\xe7a, a regra que junta as duas. Mesmo depois do fim, a lei continua se aplicando ao fato antigo. Mas s\xf3 ao fato praticado durante a vig\xeancia dela. Fato depois do fim n\xe3o \xe9 alcan\xe7ado por essa lei.\\n\\nOs termos, um por um. Vamos traduzir as palavras dif\xedceis. Tempor\xe1ria \xe9 a lei com prazo de dura\xe7\xe3o definido. Excepcional \xe9 a lei criada para uma situa\xe7\xe3o fora do normal. Vig\xeancia \xe9 o per\xedodo em que a lei est\xe1 valendo. Decorrido \xe9 prazo passado, cessadas \xe9 motivo acabado. Circunst\xe2ncias que a determinaram s\xe3o os motivos da lei. Juntando tudo, a lei acaba, mas o fato do tempo dela continua alcan\xe7ado.\\n\\nO caminho de decis\xe3o, sim ou n\xe3o. Quando cair um caso, percorra este caminho comigo. Primeira pergunta, a lei era excepcional ou tempor\xe1ria? Se a resposta for n\xe3o, este artigo n\xe3o \xe9 o caminho. Se a resposta for sim, fa\xe7a a segunda pergunta. O fato foi praticado durante a vig\xeancia dessa lei? Se a resposta for n\xe3o, ela n\xe3o se aplica a esse fato. Se forem dois sim, ela se aplica mesmo depois do fim. Duas perguntas, nessa ordem, resolvem o artigo inteiro.\\n\\nComparando lado a lado. Compare os dois tipos para nunca confundir. De um lado, a lei tempor\xe1ria, que acaba quando o prazo termina. Do outro lado, a lei excepcional, que acaba quando a circunst\xe2ncia cessa. Uma olha para o calend\xe1rio. A outra olha para a situa\xe7\xe3o que a fez nascer. O fim de cada uma acontece de um jeito diferente. Mas a consequ\xeancia para o fato antigo \xe9 igual nas duas. Quem agiu durante a vig\xeancia responde depois do fim.\\n\\nExemplo resolvido. Vamos resolver um exemplo, passo a passo. Regra s\xf3 durante a emerg\xeancia. Durante uma calamidade, uma lei tempor\xe1ria pune certa conduta. Quem a pratica naquele per\xedodo responde por ela mesmo se o julgamento ocorrer depois que a calamidade acabou. Pergunta um, a lei era tempor\xe1ria? Sim. Pergunta dois, o fato foi durante a vig\xeancia? Sim. Ent\xe3o a lei se aplica, mesmo com o julgamento depois do fim. Agora o exemplo contr\xe1rio. Outra pessoa faz o mesmo depois da calamidade. Nesse caso, a lei tempor\xe1ria j\xe1 n\xe3o estava valendo. Logo, ela n\xe3o se aplica a esse fato novo.\\n\\nPegadinhas de prova. Cuidado com as trocas que a prova adora fazer. Primeira pegadinha, dizer que o fim da lei apaga o fato antigo. N\xe3o apaga, ela se aplica ao fato da vig\xeancia. Segunda pegadinha, trocar a data do fato pela data do julgamento. O que conta \xe9 quando o fato foi praticado. Terceira pegadinha, confundir tempor\xe1ria com excepcional. Tempor\xe1ria tem prazo, excepcional depende da circunst\xe2ncia. Quarta pegadinha, aplicar a lei a fato posterior ao fim dela. Depois do fim, ela s\xf3 alcan\xe7a quem agiu durante a vig\xeancia.\\n\\nPerguntas para responder de cabe\xe7a. Agora pause na sua cabe\xe7a e responda sem olhar. Primeira pergunta, a lei acabou e o fato foi durante ela. Aplica? Resposta, sim, ela se aplica ao fato da vig\xeancia. Segunda pergunta, e se o fato foi depois do fim da lei? Resposta, n\xe3o, essa lei n\xe3o alcan\xe7a fato posterior ao fim dela. Terceira pergunta, o que separa a tempor\xe1ria da excepcional? Resposta, a tempor\xe1ria tem prazo, a excepcional depende da circunst\xe2ncia. Se voc\xea acertou as tr\xeas, o artigo j\xe1 \xe9 seu.\\n\\nOnde as pessoas travam. Repare onde quase todo mundo trava. Trava um, achar que lei que acabou n\xe3o serve para mais nada. Conserto, n\xe3o vale para fato novo, mas vale para o antigo. Trava dois, olhar s\xf3 para a data do julgamento. Conserto, volte sempre para a data em que o fato foi praticado. Trava tr\xeas, misturar prazo com circunst\xe2ncia. Conserto, calend\xe1rio de um lado, emerg\xeancia do outro.\\n\\nEnsine de volta. Agora ensine de volta, como se explicasse para um amigo. Diga assim, tem lei que j\xe1 nasce para acabar. Mesmo assim, quem descumpriu enquanto ela valia responde por ela. O julgamento pode vir depois, o que conta \xe9 a data do fato. Se voc\xea consegue explicar assim, sem ler, voc\xea aprendeu de verdade.\\n\\nPara guardar. Para guardar, repita a f\xf3rmula comigo. Lei tempor\xe1ria ou excepcional, fato durante a vig\xeancia. Mesmo depois do fim, ela se aplica. Fato depois do fim, ela n\xe3o alcan\xe7a. A data do fato manda, n\xe3o a do julgamento. Esse \xe9 o artigo terceiro do C\xf3digo Penal. Na pr\xf3xima, a gente continua a partir daqui.",A.b7w)
A.bhE=new B.S(0,0.64,5.76,"Se o disparo \xe9 hoje e a morte s\xf3 vem dias depois, qual \xe9 o dia do crime?",G.b2,null)
A.biq=new B.S(0,5.76,8.53,"Hoje \xe9 o artigo quarto do C\xf3digo Penal.",G.c2,null)
A.bh5=new B.S(0,8.53,11.73,"A ep\xedgrafe dele \xe9 bem direta, tempo do crime.",E.u,null)
A.bce=new B.S(0,11.73,15.92,"Ele marca no calend\xe1rio o momento que a lei vai considerar.",E.u,null)
A.bjA=new B.S(1,15.92,17.59,"Uma cena da vida real.",G.b2,null)
A.bjg=new B.S(1,17.59,21.93,"Imagine uma pessoa que atira em outra numa segunda-feira.",E.u,null)
A.bg8=new B.S(1,21.93,26.11,"A v\xedtima fica internada, lutando pela vida no hospital.",E.u,null)
A.bjl=new B.S(1,26.11,29.91,"S\xf3 na sexta-feira, infelizmente, ela vem a morrer.",E.u,null)
A.bm0=new B.S(1,29.91,33.56,"A\xed vem a pergunta que parece simples, mas n\xe3o \xe9.",E.u,null)
A.blz=new B.S(1,33.56,38.42,"O crime aconteceu na segunda, no disparo, ou na sexta, na morte?",E.u,null)
A.bjb=new B.S(1,38.42,43.44,"Guarde essa cena, porque o artigo quarto responde exatamente isso.",E.u,null)
A.bcX=new B.S(2,43.44,44.61,"Texto oficial.",G.b2,null)
A.bkP=new B.S(2,44.61,48.62,y.W,I.j7,null)
A.bip=new B.S(2,48.62,53.71,"Considera-se praticado o crime no momento da a\xe7\xe3o ou omiss\xe3o,",I.j7,null)
A.bfb=new B.S(2,53.71,57.39,"ainda que outro seja o momento do resultado.",E.u,null)
A.bbw=new B.S(2,57.39,59.56,"\xc9 uma frase s\xf3, bem curta.",E.u,null)
A.bhU=new B.S(2,59.56,63.99,"Mas ela escolhe um lado, e escolhe sem deixar d\xfavida.",E.u,null)
A.bjh=new B.S(2,63.99,65.74,"Guarde tr\xeas palavras.",E.u,null)
A.bhi=new B.S(2,65.74,67.08,"Momento da a\xe7\xe3o.",G.ew,null)
A.biP=new B.S(2,67.08,68.67,"Momento da omiss\xe3o.",G.ew,null)
A.bc_=new B.S(2,68.67,70.84,"Resultado depois n\xe3o muda.",G.ew,null)
A.bhL=new B.S(3,70.84,73.64,"A ideia central, em linguagem simples.",G.b2,null)
A.bku=new B.S(3,73.64,76.58,"Em palavras bem simples, funciona assim.",E.u,null)
A.bdW=new B.S(3,76.58,79.96,"O crime \xe9 contado no dia em que a pessoa agiu.",E.u,null)
A.bbL=new B.S(3,79.96,83.28,"Ou no dia em que ela deveria agir e n\xe3o agiu.",E.u,null)
A.bfF=new B.S(3,83.28,87.54,"Se o resultado s\xf3 aparece depois, isso n\xe3o empurra a data.",E.u,null)
A.bcC=new B.S(3,87.54,91.52,"A data do crime fica presa ao comportamento da pessoa.",E.u,null)
A.bh_=new B.S(3,91.52,94.68,"Resultado tardio n\xe3o muda o tempo do crime.",E.u,null)
A.bdl=new B.S(4,94.68,96.65,"Uma analogia do dia a dia.",G.b2,null)
A.blE=new B.S(4,96.65,99.46,"Pense numa carta colocada no correio.",E.u,null)
A.blP=new B.S(4,99.46,103.72,"Voc\xea escreve, fecha o envelope e posta na segunda-feira.",E.u,null)
A.beR=new B.S(4,103.72,107.51,"A carta s\xf3 chega na casa da pessoa na sexta-feira.",E.u,null)
A.blY=new B.S(4,107.51,112.15,"Se algu\xe9m perguntar quando voc\xea enviou, a resposta \xe9 segunda.",E.u,null)
A.bfA=new B.S(4,112.15,115.26,"A chegada tardia n\xe3o muda o dia do envio.",E.u,null)
A.bi1=new B.S(4,115.26,117.16,"Com o crime \xe9 igualzinho.",E.u,null)
A.bjc=new B.S(4,117.16,121.03,"Vale o dia em que a pessoa fez, ou deixou de fazer.",E.u,null)
A.be_=new B.S(4,121.03,124.6,"O dia em que o efeito aparece \xe9 outra hist\xf3ria.",E.u,null)
A.bbi=new B.S(5,124.6,126.74,"Desmontando as duas metades.",G.b2,null)
A.bjQ=new B.S(5,126.74,130.26,"Agora vamos separar as duas metades do artigo.",E.u,null)
A.bbH=new B.S(5,130.26,133.62,"A primeira metade aponta o momento que vale.",E.u,null)
A.bfe=new B.S(5,133.62,136.22,"\xc9 o momento da a\xe7\xe3o ou da omiss\xe3o.",E.u,null)
A.bkO=new B.S(5,136.22,140.19,"A\xe7\xe3o \xe9 fazer alguma coisa, como disparar ou agredir.",E.u,null)
A.bhu=new B.S(5,140.19,144.16,"Omiss\xe3o \xe9 deixar de fazer o que a lei mandava fazer.",E.u,null)
A.bda=new B.S(5,144.16,147.22,"A segunda metade afasta o outro momento.",E.u,null)
A.bkJ=new B.S(5,147.22,150.58,"Ainda que outro seja o momento do resultado.",E.u,null)
A.bmm=new B.S(5,150.58,154.33,"Resultado \xe9 o efeito, como a morte ou o preju\xedzo.",E.u,null)
A.bfD=new B.S(5,154.33,157.92,"Mesmo que ele venha dias, meses ou anos depois.",E.u,null)
A.bbU=new B.S(5,157.92,160.75,"Quem manda na data \xe9 o comportamento.",E.u,null)
A.bha=new B.S(5,160.75,163.88,"O resultado, sozinho, n\xe3o muda essa data.",E.u,null)
A.bdS=new B.S(6,163.88,165.62,"Os termos, um por um.",G.b2,null)
A.bmf=new B.S(6,165.62,168.59,"Vamos traduzir as palavras dif\xedceis.",E.u,null)
A.bkC=new B.S(6,168.59,173.14,"A\xe7\xe3o \xe9 o comportamento de fazer, de agir no mundo real.",E.u,null)
A.bib=new B.S(6,173.14,177.35,"Omiss\xe3o \xe9 o comportamento de n\xe3o fazer o que devia.",E.u,null)
A.bjJ=new B.S(6,177.35,182.06,"Resultado \xe9 a consequ\xeancia que aparece depois da conduta.",E.u,null)
A.bdY=new B.S(6,182.06,186.36,"Momento \xe9 o ponto no tempo, o dia e a hora marcados.",E.u,null)
A.bgM=new B.S(6,186.36,190.74,"Praticado quer dizer realizado, cometido pela pessoa.",E.u,null)
A.blt=new B.S(6,190.74,195.2,"Juntando tudo, a data \xe9 a da conduta, n\xe3o a do efeito.",E.u,null)
A.bkg=new B.S(7,195.2,197.69,"O caminho de decis\xe3o, sim ou n\xe3o.",G.b2,null)
A.bfO=new B.S(7,197.69,201.46,y.p,E.u,null)
A.beN=new B.S(7,201.46,205.83,"Primeira pergunta, quando a pessoa agiu ou deixou de agir?",E.u,null)
A.bja=new B.S(7,205.83,209.68,"Marque essa data, porque \xe9 ela que a lei considera.",E.u,null)
A.bhD=new B.S(7,209.68,213.68,"Segunda pergunta, o resultado aconteceu em outro dia?",E.u,null)
A.bgA=new B.S(7,213.68,217.45,"Se a resposta for sim, n\xe3o troque a data por isso.",E.u,null)
A.blR=new B.S(7,217.45,221.45,"Se a resposta for n\xe3o, a data continua sendo a mesma.",E.u,null)
A.bcv=new B.S(7,221.45,225.29,"Nos dois casos, quem decide \xe9 o momento da conduta.",E.u,null)
A.bk5=new B.S(7,225.29,229.44,y.n,E.u,null)
A.bkQ=new B.S(8,229.44,231.26,"Comparando lado a lado.",G.b2,null)
A.bfU=new B.S(8,231.26,234.9,"Compare os tr\xeas momentos para nunca confundir.",E.u,null)
A.bbT=new B.S(8,234.9,238.86,"De um lado, a a\xe7\xe3o, o fazer da pessoa, e ela vale.",E.u,null)
A.bid=new B.S(8,238.86,243.92,"Do outro lado, a omiss\xe3o, o n\xe3o fazer devido, e ela tamb\xe9m vale.",E.u,null)
A.bg7=new B.S(8,243.92,248.12,"Bem longe dos dois, o resultado, que pode vir depois.",E.u,null)
A.bhy=new B.S(8,248.12,251.2,"A\xe7\xe3o e omiss\xe3o marcam o tempo do crime.",E.u,null)
A.blC=new B.S(8,251.2,254.84,"O resultado apenas mostra o efeito da conduta.",E.u,null)
A.bcF=new B.S(8,254.84,258.33,"Um lado olha para o comportamento da pessoa.",E.u,null)
A.bhY=new B.S(8,258.33,262.52,"O outro olha para a consequ\xeancia que apareceu depois.",E.u,null)
A.blT=new B.S(9,262.52,263.89,"Exemplo resolvido.",G.b2,null)
A.bbv=new B.S(9,263.89,266.93,"Vamos resolver o exemplo, passo a passo.",E.u,null)
A.bc3=new B.S(9,266.93,270.27,"O t\xedtulo dele \xe9, disparo hoje, morte depois.",E.u,null)
A.bfv=new B.S(9,270.27,275.06,"Uma pessoa atira em outra no \xfaltimo dia de vig\xeancia de uma lei.",E.u,null)
A.bmq=new B.S(9,275.06,278.41,"A v\xedtima morre dias depois, j\xe1 sob lei nova.",E.u,null)
A.bix=new B.S(9,278.41,282.21,"Pergunta um, quando foi a a\xe7\xe3o? No dia do disparo.",E.u,null)
A.bkH=new B.S(9,282.21,286.84,"Pergunta dois, quando foi o resultado? Dias depois, na morte.",E.u,null)
A.beV=new B.S(9,286.84,290.04,"Pelo artigo quarto, vale o dia do disparo.",E.u,null)
A.blW=new B.S(9,290.04,292.93,"\xc9 esse dia que marca o tempo do crime.",E.u,null)
A.bec=new B.S(9,292.93,296.88,"A lei nova, do dia da morte, n\xe3o muda essa marca\xe7\xe3o.",E.u,null)
A.bim=new B.S(9,296.88,301.06,"Repare que o resultado continua importando para o caso.",E.u,null)
A.bjj=new B.S(9,301.06,304.48,"Ele s\xf3 n\xe3o serve para trocar a data do crime.",E.u,null)
A.bfx=new B.S(10,304.48,306.04,"Pegadinhas de prova.",G.b2,null)
A.bfo=new B.S(10,306.04,309.63,y.N,E.u,null)
A.bev=new B.S(10,309.63,313.84,"Primeira pegadinha, dizer que vale o dia do resultado.",E.u,null)
A.bhN=new B.S(10,313.84,317.58,"\xc9 o contr\xe1rio, vale o dia da a\xe7\xe3o ou da omiss\xe3o.",E.u,null)
A.bgp=new B.S(10,317.58,322.03,"Segunda pegadinha, esquecer a omiss\xe3o e falar s\xf3 da a\xe7\xe3o.",E.u,null)
A.bi3=new B.S(10,322.03,326.55,"Quem devia agir e n\xe3o agiu tamb\xe9m tem seu momento marcado.",E.u,null)
A.blD=new B.S(10,326.55,331.54,"Terceira pegadinha, confundir tempo do crime com lugar do crime.",E.u,null)
A.bfI=new B.S(10,331.54,335.21,"Aqui a pergunta \xe9 quando, e n\xe3o onde aconteceu.",E.u,null)
A.bbl=new B.S(10,335.21,339.81,"Quarta pegadinha, achar que resultado tardio apaga o crime.",E.u,null)
A.bgU=new B.S(10,339.81,343.4,"N\xe3o apaga, ele s\xf3 n\xe3o muda a data considerada.",E.u,null)
A.bl9=new B.S(11,343.4,346.02,"Perguntas para responder de cabe\xe7a.",G.b2,null)
A.bjB=new B.S(11,346.02,349.54,y.g,E.u,null)
A.bmt=new B.S(11,349.54,353.65,"Primeira pergunta, qual momento marca o tempo do crime?",E.u,null)
A.bfP=new B.S(11,353.65,356.8,"Resposta, o momento da a\xe7\xe3o ou da omiss\xe3o.",E.u,null)
A.bg9=new B.S(11,356.8,360.69,"Segunda pergunta, e se o resultado vier dias depois?",E.u,null)
A.bhT=new B.S(11,360.69,364.36,"Resposta, a data n\xe3o muda, continua a da conduta.",E.u,null)
A.beK=new B.S(11,364.36,368.85,"Terceira pergunta, omiss\xe3o tamb\xe9m conta para marcar o tempo?",E.u,null)
A.bkA=new B.S(11,368.85,372.74,"Resposta, conta sim, est\xe1 escrita no pr\xf3prio artigo.",E.u,null)
A.bmn=new B.S(11,372.74,375.96,y.q,E.u,null)
A.bbQ=new B.S(12,375.96,377.63,"Onde as pessoas travam.",G.b2,null)
A.bg1=new B.S(12,377.63,380.16,"Repare onde quase todo mundo trava.",E.u,null)
A.blw=new B.S(12,380.16,383.56,"Trava um, olhar para a morte e marcar esse dia.",E.u,null)
A.bd6=new B.S(12,383.56,387.54,"Conserto, volte para o disparo, que \xe9 a a\xe7\xe3o da pessoa.",E.u,null)
A.baZ=new B.S(12,387.54,391.17,"Trava dois, achar que omiss\xe3o n\xe3o \xe9 comportamento.",E.u,null)
A.bee=new B.S(12,391.17,395.73,"Conserto, n\xe3o fazer o devido tamb\xe9m \xe9 conduta, e marca o tempo.",E.u,null)
A.bbJ=new B.S(12,395.73,399.56,"Trava tr\xeas, misturar a data do crime com a do efeito.",E.u,null)
A.bl0=new B.S(12,399.56,404.56,"Conserto, conduta de um lado, resultado do outro, cada um no seu dia.",E.u,null)
A.bdQ=new B.S(13,404.56,405.74,"Ensine de volta.",G.b2,null)
A.bei=new B.S(13,405.74,409.89,y.r,E.u,null)
A.bfX=new B.S(13,409.89,414.11,"Diga com suas palavras, o crime vale pelo dia da conduta.",E.u,null)
A.bgs=new B.S(13,414.11,418.26,"Se a pessoa agiu hoje e o efeito veio depois, fica hoje.",E.u,null)
A.bjt=new B.S(13,418.26,422.48,"E se ela devia agir e n\xe3o agiu, vale o dia dessa omiss\xe3o.",E.u,null)
A.bbC=new B.S(13,422.48,427.44,y.k,E.u,null)
A.bhe=new B.S(14,427.44,428.46,"Para guardar.",G.b2,null)
A.baY=new B.S(14,428.46,431.43,"Para guardar, repita a f\xf3rmula comigo.",G.c2,null)
A.bfQ=new B.S(14,431.43,434.87,"A\xe7\xe3o ou omiss\xe3o, \xe9 a\xed que o crime \xe9 contado.",G.c2,null)
A.be2=new B.S(14,434.87,437.76,"Resultado depois, a data n\xe3o se move.",G.c2,null)
A.bgh=new B.S(14,437.76,441.35,"Conduta marca o tempo, efeito n\xe3o troca o dia.",G.c2,null)
A.blf=new B.S(14,441.35,444.71,"Disparo hoje, morte depois, vale o disparo.",G.c2,null)
A.bhs=new B.S(14,444.71,447.76,"Esse \xe9 o artigo quarto do C\xf3digo Penal.",G.c2,null)
A.bhC=new B.S(14,447.76,451.22,y.i,G.c2,null)
A.chj=w([A.a1K,A.bhE,A.biq,A.bh5,A.bce,A.bjA,A.bjg,A.bg8,A.bjl,A.bm0,A.blz,A.bjb,A.bcX,A.bkP,A.bip,A.bfb,A.bbw,A.bhU,A.bjh,A.bhi,A.biP,A.bc_,A.bhL,A.bku,A.bdW,A.bbL,A.bfF,A.bcC,A.bh_,A.bdl,A.blE,A.blP,A.beR,A.blY,A.bfA,A.bi1,A.bjc,A.be_,A.bbi,A.bjQ,A.bbH,A.bfe,A.bkO,A.bhu,A.bda,A.bkJ,A.bmm,A.bfD,A.bbU,A.bha,A.bdS,A.bmf,A.bkC,A.bib,A.bjJ,A.bdY,A.bgM,A.blt,A.bkg,A.bfO,A.beN,A.bja,A.bhD,A.bgA,A.blR,A.bcv,A.bk5,A.bkQ,A.bfU,A.bbT,A.bid,A.bg7,A.bhy,A.blC,A.bcF,A.bhY,A.blT,A.bbv,A.bc3,A.bfv,A.bmq,A.bix,A.bkH,A.beV,A.blW,A.bec,A.bim,A.bjj,A.bfx,A.bfo,A.bev,A.bhN,A.bgp,A.bi3,A.blD,A.bfI,A.bbl,A.bgU,A.bl9,A.bjB,A.bmt,A.bfP,A.bg9,A.bhT,A.beK,A.bkA,A.bmn,A.bbQ,A.bg1,A.blw,A.bd6,A.baZ,A.bee,A.bbJ,A.bl0,A.bdQ,A.bei,A.bfX,A.bgs,A.bjt,A.bbC,A.bhe,A.baY,A.bfQ,A.be2,A.bgh,A.blf,A.bhs,A.bhC],x.I)
A.cfG=w(["","O que \xe9","Marca o tempo do crime?"],x.s)
A.c0w=w(["A\xe7\xe3o","O fazer da pessoa","Sim, \xe9 esse o momento"],x.s)
A.cMa=w(["Omiss\xe3o","O n\xe3o fazer o que devia","Sim, tamb\xe9m marca"],x.s)
A.cJg=w(["Resultado","O efeito que vem depois","N\xe3o, n\xe3o muda a data"],x.s)
A.c6t=w([A.c0w,A.cMa,A.cJg],x.E)
A.dRs=new H.oS("Artigo 4\xba do CP, o tempo do crime",A.cfG,A.c6t)
A.d0b=new C.dD([8,A.dRs],x.V)
A.cG0=w(["Qual momento marca o tempo do crime?","E se o resultado acontecer dias depois da conduta?","Omiss\xe3o tamb\xe9m conta para marcar o tempo do crime?","No disparo hoje e morte depois, qual dia vale?","Tempo do crime \xe9 o mesmo que lugar do crime?"],x.s)
A.c5_=w(["O momento da a\xe7\xe3o ou da omiss\xe3o. \xc9 a data do comportamento da pessoa que a lei considera.","A data n\xe3o muda. O artigo diz isso com todas as letras, ainda que outro seja o momento do resultado.","Conta sim. N\xe3o fazer o que a lei mandava tamb\xe9m \xe9 conduta, e o momento dessa omiss\xe3o marca o tempo.","Vale o dia do disparo, que \xe9 o dia da a\xe7\xe3o. A morte dias depois \xe9 o resultado, e resultado n\xe3o troca a data.","N\xe3o. Aqui a pergunta \xe9 quando o crime foi praticado. Onde ele aconteceu \xe9 outra pergunta, de outro artigo."],x.s)
A.dSD=new H.i1("Tempo do crime","A ep\xedgrafe do artigo quarto. \xc9 a marca\xe7\xe3o de quando o crime \xe9 considerado praticado, para a lei saber qual data considerar.")
A.dSG=new H.i1("A\xe7\xe3o","O comportamento de fazer alguma coisa no mundo real, como disparar ou agredir. O momento da a\xe7\xe3o marca o tempo do crime.")
A.dSx=new H.i1("Omiss\xe3o","Deixar de fazer o que a lei mandava fazer. N\xe3o fazer o devido tamb\xe9m \xe9 conduta, e o momento da omiss\xe3o tamb\xe9m marca o tempo.")
A.dSw=new H.i1("Resultado","A consequ\xeancia que aparece depois da conduta, como a morte ou o preju\xedzo. Mesmo vindo dias depois, ele n\xe3o muda a data do crime.")
A.dSt=new H.i1("Momento","O ponto no tempo, o dia e a hora marcados. No artigo quarto, o momento que vale \xe9 o da conduta, n\xe3o o do efeito.")
A.dSg=new H.i1("Conduta","O comportamento da pessoa, fazendo ou deixando de fazer. \xc9 ela, e n\xe3o o resultado, que fixa o tempo do crime.")
A.ccu=w([A.dSD,A.dSG,A.dSx,A.dSw,A.dSt,A.dSg],x.R)
A.b7u=new H.Dj("O crime se considera praticado no momento da a\xe7\xe3o ou omiss\xe3o","Para a lei penal, o tempo do crime \xe9 o momento da a\xe7\xe3o ou da omiss\xe3o, ainda que o resultado aconte\xe7a em outro momento.","\xc9 a teoria da atividade. Ela define qual lei se aplica quando a lei muda entre a conduta e o resultado, e tamb\xe9m importa para imputabilidade e prescri\xe7\xe3o em outros contextos. O que conta \xe9 quando o agente agiu ou deixou de agir, n\xe3o quando o efeito apareceu.",A.cG0,A.c5_,"Conduta de um lado, resultado do outro, cada um no seu dia. Quem marca o tempo do crime \xe9 a a\xe7\xe3o ou a omiss\xe3o, e o efeito que vem depois n\xe3o move essa data.","A\xe7\xe3o ou omiss\xe3o = tempo do crime\nResultado depois \u2260 tempo do crime","Quem decide o tempo do crime \xe9 a conduta. O efeito pode vir depois, sem trocar o dia que a lei considera.",M.aeW,A.ccu,"Disparo hoje, morte depois","Uma pessoa atira em outra no \xfaltimo dia de vig\xeancia de uma lei. A v\xedtima morre dias depois, j\xe1 sob lei nova. Para o tempo do crime, vale o dia do disparo.")
A.aET=new D.Hc("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/lei-seca/cp-artigo-4-droll-barge.mp3",A.chj,A.d0b,"Abertura. Se o disparo \xe9 hoje e a morte s\xf3 vem dias depois, qual \xe9 o dia do crime? Hoje \xe9 o artigo quarto do C\xf3digo Penal. A ep\xedgrafe dele \xe9 bem direta, tempo do crime. Ele marca no calend\xe1rio o momento que a lei vai considerar.\\n\\nUma cena da vida real. Imagine uma pessoa que atira em outra numa segunda-feira. A v\xedtima fica internada, lutando pela vida no hospital. S\xf3 na sexta-feira, infelizmente, ela vem a morrer. A\xed vem a pergunta que parece simples, mas n\xe3o \xe9. O crime aconteceu na segunda, no disparo, ou na sexta, na morte? Guarde essa cena, porque o artigo quarto responde exatamente isso.\\n\\nTexto oficial. Leia comigo o texto da lei, palavra por palavra. Considera-se praticado o crime no momento da a\xe7\xe3o ou omiss\xe3o, ainda que outro seja o momento do resultado. \xc9 uma frase s\xf3, bem curta. Mas ela escolhe um lado, e escolhe sem deixar d\xfavida. Guarde tr\xeas palavras. Momento da a\xe7\xe3o. Momento da omiss\xe3o. Resultado depois n\xe3o muda.\\n\\nA ideia central, em linguagem simples. Em palavras bem simples, funciona assim. O crime \xe9 contado no dia em que a pessoa agiu. Ou no dia em que ela deveria agir e n\xe3o agiu. Se o resultado s\xf3 aparece depois, isso n\xe3o empurra a data. A data do crime fica presa ao comportamento da pessoa. Resultado tardio n\xe3o muda o tempo do crime.\\n\\nUma analogia do dia a dia. Pense numa carta colocada no correio. Voc\xea escreve, fecha o envelope e posta na segunda-feira. A carta s\xf3 chega na casa da pessoa na sexta-feira. Se algu\xe9m perguntar quando voc\xea enviou, a resposta \xe9 segunda. A chegada tardia n\xe3o muda o dia do envio. Com o crime \xe9 igualzinho. Vale o dia em que a pessoa fez, ou deixou de fazer. O dia em que o efeito aparece \xe9 outra hist\xf3ria.\\n\\nDesmontando as duas metades. Agora vamos separar as duas metades do artigo. A primeira metade aponta o momento que vale. \xc9 o momento da a\xe7\xe3o ou da omiss\xe3o. A\xe7\xe3o \xe9 fazer alguma coisa, como disparar ou agredir. Omiss\xe3o \xe9 deixar de fazer o que a lei mandava fazer. A segunda metade afasta o outro momento. Ainda que outro seja o momento do resultado. Resultado \xe9 o efeito, como a morte ou o preju\xedzo. Mesmo que ele venha dias, meses ou anos depois. Quem manda na data \xe9 o comportamento. O resultado, sozinho, n\xe3o muda essa data.\\n\\nOs termos, um por um. Vamos traduzir as palavras dif\xedceis. A\xe7\xe3o \xe9 o comportamento de fazer, de agir no mundo real. Omiss\xe3o \xe9 o comportamento de n\xe3o fazer o que devia. Resultado \xe9 a consequ\xeancia que aparece depois da conduta. Momento \xe9 o ponto no tempo, o dia e a hora marcados. Praticado quer dizer realizado, cometido pela pessoa. Juntando tudo, a data \xe9 a da conduta, n\xe3o a do efeito.\\n\\nO caminho de decis\xe3o, sim ou n\xe3o. Quando cair um caso, percorra este caminho comigo. Primeira pergunta, quando a pessoa agiu ou deixou de agir? Marque essa data, porque \xe9 ela que a lei considera. Segunda pergunta, o resultado aconteceu em outro dia? Se a resposta for sim, n\xe3o troque a data por isso. Se a resposta for n\xe3o, a data continua sendo a mesma. Nos dois casos, quem decide \xe9 o momento da conduta. Duas perguntas, nessa ordem, resolvem o artigo inteiro.\\n\\nComparando lado a lado. Compare os tr\xeas momentos para nunca confundir. De um lado, a a\xe7\xe3o, o fazer da pessoa, e ela vale. Do outro lado, a omiss\xe3o, o n\xe3o fazer devido, e ela tamb\xe9m vale. Bem longe dos dois, o resultado, que pode vir depois. A\xe7\xe3o e omiss\xe3o marcam o tempo do crime. O resultado apenas mostra o efeito da conduta. Um lado olha para o comportamento da pessoa. O outro olha para a consequ\xeancia que apareceu depois.\\n\\nExemplo resolvido. Vamos resolver o exemplo, passo a passo. O t\xedtulo dele \xe9, disparo hoje, morte depois. Uma pessoa atira em outra no \xfaltimo dia de vig\xeancia de uma lei. A v\xedtima morre dias depois, j\xe1 sob lei nova. Pergunta um, quando foi a a\xe7\xe3o? No dia do disparo. Pergunta dois, quando foi o resultado? Dias depois, na morte. Pelo artigo quarto, vale o dia do disparo. \xc9 esse dia que marca o tempo do crime. A lei nova, do dia da morte, n\xe3o muda essa marca\xe7\xe3o. Repare que o resultado continua importando para o caso. Ele s\xf3 n\xe3o serve para trocar a data do crime.\\n\\nPegadinhas de prova. Cuidado com as trocas que a prova adora fazer. Primeira pegadinha, dizer que vale o dia do resultado. \xc9 o contr\xe1rio, vale o dia da a\xe7\xe3o ou da omiss\xe3o. Segunda pegadinha, esquecer a omiss\xe3o e falar s\xf3 da a\xe7\xe3o. Quem devia agir e n\xe3o agiu tamb\xe9m tem seu momento marcado. Terceira pegadinha, confundir tempo do crime com lugar do crime. Aqui a pergunta \xe9 quando, e n\xe3o onde aconteceu. Quarta pegadinha, achar que resultado tardio apaga o crime. N\xe3o apaga, ele s\xf3 n\xe3o muda a data considerada.\\n\\nPerguntas para responder de cabe\xe7a. Agora pause na sua cabe\xe7a e responda sem olhar. Primeira pergunta, qual momento marca o tempo do crime? Resposta, o momento da a\xe7\xe3o ou da omiss\xe3o. Segunda pergunta, e se o resultado vier dias depois? Resposta, a data n\xe3o muda, continua a da conduta. Terceira pergunta, omiss\xe3o tamb\xe9m conta para marcar o tempo? Resposta, conta sim, est\xe1 escrita no pr\xf3prio artigo. Se voc\xea acertou as tr\xeas, o artigo j\xe1 \xe9 seu.\\n\\nOnde as pessoas travam. Repare onde quase todo mundo trava. Trava um, olhar para a morte e marcar esse dia. Conserto, volte para o disparo, que \xe9 a a\xe7\xe3o da pessoa. Trava dois, achar que omiss\xe3o n\xe3o \xe9 comportamento. Conserto, n\xe3o fazer o devido tamb\xe9m \xe9 conduta, e marca o tempo. Trava tr\xeas, misturar a data do crime com a do efeito. Conserto, conduta de um lado, resultado do outro, cada um no seu dia.\\n\\nEnsine de volta. Agora ensine de volta, como se explicasse para um amigo. Diga com suas palavras, o crime vale pelo dia da conduta. Se a pessoa agiu hoje e o efeito veio depois, fica hoje. E se ela devia agir e n\xe3o agiu, vale o dia dessa omiss\xe3o. Se voc\xea consegue explicar assim, sem ler, voc\xea aprendeu de verdade.\\n\\nPara guardar. Para guardar, repita a f\xf3rmula comigo. A\xe7\xe3o ou omiss\xe3o, \xe9 a\xed que o crime \xe9 contado. Resultado depois, a data n\xe3o se move. Conduta marca o tempo, efeito n\xe3o troca o dia. Disparo hoje, morte depois, vale o disparo. Esse \xe9 o artigo quarto do C\xf3digo Penal. Na pr\xf3xima, a gente continua a partir daqui.",A.b7u)
A.bmi=new B.S(0,0,0.68,"Abertura.",G.c2,null)
A.bjq=new B.S(0,0.68,5.63,"Crime cometido num avi\xe3o brasileiro, fora do pa\xeds, segue qual lei?",G.b2,null)
A.bcw=new B.S(0,5.63,8.56,"Hoje \xe9 o artigo quinto do C\xf3digo Penal.",G.c2,null)
A.bjd=new B.S(0,8.56,10.89,"O nome dele \xe9 territorialidade.",E.u,null)
A.bdd=new B.S(0,10.89,14.72,"E ele desenha o mapa de onde a lei brasileira vale.",E.u,null)
A.bcY=new B.S(1,14.72,16.36,"Uma cena da vida real.",G.b2,null)
A.ble=new B.S(1,16.36,20.9,"Imagine um avi\xe3o brasileiro, p\xfablico, voando bem longe daqui.",E.u,null)
A.bly=new B.S(1,20.9,24.55,"L\xe1 dentro, durante o voo, algu\xe9m comete um crime.",E.u,null)
A.bdk=new B.S(1,24.55,26.93,"O avi\xe3o n\xe3o est\xe1 sobre o Brasil.",E.u,null)
A.bm7=new B.S(1,26.93,30.81,"Mesmo assim, a lei brasileira pode valer ali dentro?",E.u,null)
A.baX=new B.S(1,30.81,35.72,"Guarde essa cena, porque o artigo quinto responde exatamente isso.",E.u,null)
A.bdy=new B.S(2,35.72,36.75,"Texto oficial.",G.b2,null)
A.bbI=new B.S(2,36.75,40.29,y.W,I.j7,null)
A.bdX=new B.S(2,40.29,50.67,"Aplica-se a lei brasileira, sem preju\xedzo de conven\xe7\xf5es, tratados e regras de direito internacional, ao crime cometido no territ\xf3rio nacional.",I.j7,null)
A.bcW=new B.S(2,50.67,78.95,"Par\xe1grafo primeiro, para os efeitos penais, consideram-se como extens\xe3o do territ\xf3rio nacional as embarca\xe7\xf5es e aeronaves brasileiras, de natureza p\xfablica ou a servi\xe7o do governo brasileiro onde quer que se encontrem, bem como as aeronaves e as embarca\xe7\xf5es brasileiras, mercantes ou de propriedade privada, que se achem, respectivamente, no espa\xe7o a\xe9reo correspondente ou em alto-mar.",E.u,null)
A.bkR=new B.S(2,78.95,100.24,"Par\xe1grafo segundo, \xe9 tamb\xe9m aplic\xe1vel a lei brasileira aos crimes praticados a bordo de aeronaves ou embarca\xe7\xf5es estrangeiras de propriedade privada, achando-se aquelas em pouso no territ\xf3rio nacional ou em v\xf4o no espa\xe7o a\xe9reo correspondente, e estas em porto ou mar territorial do Brasil.",E.u,null)
A.bcf=new B.S(2,100.24,101.79,"Guarde tr\xeas palavras.",E.u,null)
A.be6=new B.S(2,101.79,103.26,"Territ\xf3rio nacional.",G.ew,null)
A.bk2=new B.S(2,103.26,104.95,"Extens\xe3o do territ\xf3rio.",G.ew,null)
A.bbo=new B.S(2,104.95,106.72,"Estrangeiro aqui dentro.",G.ew,null)
A.bj8=new B.S(3,106.72,109.55,"A ideia central, em linguagem simples.",G.b2,null)
A.bic=new B.S(3,109.55,112.54,"Em palavras bem simples, funciona assim.",E.u,null)
A.bgx=new B.S(3,112.54,117.08,"Crime cometido no territ\xf3rio nacional, vale a lei brasileira.",E.u,null)
A.bgz=new B.S(3,117.08,121.86,"Alguns navios e avi\xf5es brasileiros contam como peda\xe7o do Brasil.",E.u,null)
A.bf1=new B.S(3,121.86,125.29,"Isso vale mesmo quando eles est\xe3o longe daqui.",E.u,null)
A.bi7=new B.S(3,125.29,128.27,"E estrangeiro privado aqui tamb\xe9m entra.",E.u,null)
A.bl1=new B.S(3,128.27,132.52,"Resumindo, o lugar do crime \xe9 que chama a lei brasileira.",E.u,null)
A.bcg=new B.S(4,132.52,134.46,"Uma analogia do dia a dia.",G.b2,null)
A.bgv=new B.S(4,134.46,137.14,"Pense na sua casa e nas regras dela.",E.u,null)
A.bm1=new B.S(4,137.14,141.24,"Dentro da casa, valem as regras da casa, sem discuss\xe3o.",E.u,null)
A.bky=new B.S(4,141.24,145.48,"Agora imagine um quintal que se move com voc\xea pelo mundo.",E.u,null)
A.bbb=new B.S(4,145.48,150.1,"O navio e o avi\xe3o p\xfablicos brasileiros s\xe3o esse quintal m\xf3vel.",E.u,null)
A.bhb=new B.S(4,150.1,154.27,"Onde eles estiverem, ali dentro vale a regra brasileira.",E.u,null)
A.bfc=new B.S(4,154.27,159.93,"Se o navio estrangeiro privado est\xe1 no nosso porto, ele est\xe1 dentro da casa.",E.u,null)
A.bd8=new B.S(4,159.93,162.84,"E dentro da casa, vale a regra da casa.",E.u,null)
A.bd3=new B.S(5,162.84,164.88,"Desmontando em tr\xeas partes.",G.b2,null)
A.bj2=new B.S(5,164.88,168.28,"Agora vamos separar as tr\xeas partes do artigo.",E.u,null)
A.bg_=new B.S(5,168.28,171.31,"A primeira \xe9 o caput, a regra principal.",E.u,null)
A.blS=new B.S(5,171.31,175.39,"Crime no territ\xf3rio nacional, lei brasileira aplicada.",E.u,null)
A.bko=new B.S(5,175.39,180.68,"Ela diz, sem preju\xedzo de conven\xe7\xf5es, tratados e regras internacionais.",E.u,null)
A.bhp=new B.S(5,180.68,185.15,"Ou seja, acordos com outros pa\xedses continuam valendo junto.",E.u,null)
A.bl5=new B.S(5,185.15,188.62,"Segunda parte, par\xe1grafo primeiro, a extens\xe3o.",E.u,null)
A.bkz=new B.S(5,188.62,193.84,"Navio e avi\xe3o brasileiros p\xfablicos contam como Brasil onde estiverem.",E.u,null)
A.bhw=new B.S(5,193.84,198.6,"O mesmo vale para os que est\xe3o a servi\xe7o do governo brasileiro.",E.u,null)
A.bbm=new B.S(5,198.6,202.99,"Privado ou mercante brasileiro s\xf3 conta em situa\xe7\xe3o certa.",E.u,null)
A.bjE=new B.S(5,202.99,207.22,"Avi\xe3o no espa\xe7o a\xe9reo correspondente, navio em alto-mar.",E.u,null)
A.beP=new B.S(5,207.22,211.69,"Terceira parte, par\xe1grafo segundo, estrangeiro aqui dentro.",E.u,null)
A.bgS=new B.S(5,211.69,216.83,"Avi\xe3o estrangeiro privado pousado aqui ou voando no nosso c\xe9u entra.",E.u,null)
A.bk3=new B.S(5,216.83,222.12,"Navio estrangeiro privado no porto ou no mar territorial tamb\xe9m entra.",E.u,null)
A.bfR=new B.S(6,222.12,223.82,"Os termos, um por um.",G.b2,null)
A.bbs=new B.S(6,223.82,226.73,"Vamos traduzir as palavras dif\xedceis.",E.u,null)
A.bfa=new B.S(6,226.73,230.37,"Territorialidade \xe9 a regra do lugar do crime.",E.u,null)
A.bf5=new B.S(6,230.37,235.15,"Territ\xf3rio nacional \xe9 o espa\xe7o do Brasil, terra, mar e c\xe9u.",E.u,null)
A.bl3=new B.S(6,235.15,239.92,"Extens\xe3o \xe9 navio ou avi\xe3o brasileiro como peda\xe7o do Brasil.",E.u,null)
A.bmr=new B.S(6,239.92,245.67,"Sem preju\xedzo quer dizer sem apagar os tratados e regras internacionais.",E.u,null)
A.bgn=new B.S(6,245.67,250.6,"Natureza p\xfablica \xe9 do governo, ou trabalhando a servi\xe7o dele.",E.u,null)
A.baM=new B.S(6,250.6,255.22,"Alto-mar \xe9 o mar longe da costa, fora do mar territorial.",E.u,null)
A.bdx=new B.S(6,255.22,260.72,"Mercante \xe9 o navio de com\xe9rcio, que transporta carga ou passageiros.",E.u,null)
A.bll=new B.S(7,260.72,263.05,"O caminho de decis\xe3o, sim ou n\xe3o.",G.b2,null)
A.be9=new B.S(7,263.05,266.59,y.p,E.u,null)
A.bdE=new B.S(7,266.59,270.4,"Primeira pergunta, o crime foi no territ\xf3rio nacional?",E.u,null)
A.bd5=new B.S(7,270.4,273.3,"Se sim, pare aqui, vale a lei brasileira.",E.u,null)
A.bmb=new B.S(7,273.3,275.56,"Se n\xe3o, fa\xe7a a segunda pergunta.",E.u,null)
A.bhn=new B.S(7,275.56,280.37,"Foi em navio ou avi\xe3o brasileiro, na situa\xe7\xe3o do par\xe1grafo primeiro?",E.u,null)
A.bhJ=new B.S(7,280.37,284.33,"Se sim, \xe9 extens\xe3o do territ\xf3rio, vale a lei brasileira.",E.u,null)
A.bbV=new B.S(7,284.33,286.66,"Se n\xe3o, fa\xe7a a terceira pergunta.",E.u,null)
A.bio=new B.S(7,286.66,291.33,"Foi a bordo de navio ou avi\xe3o estrangeiro privado, aqui no Brasil?",E.u,null)
A.bjy=new B.S(7,291.33,295.07,"Se sim, vale a lei brasileira pelo par\xe1grafo segundo.",E.u,null)
A.blK=new B.S(7,295.07,298.68,"Tr\xeas n\xe3o, e este artigo n\xe3o chama a lei brasileira.",E.u,null)
A.bhO=new B.S(8,298.68,300.48,"Comparando lado a lado.",G.b2,null)
A.beI=new B.S(8,300.48,303.85,"Compare os tr\xeas lados para nunca confundir.",E.u,null)
A.bhm=new B.S(8,303.85,309.1,"Primeiro lado, crime no territ\xf3rio nacional, lei brasileira direta.",E.u,null)
A.bjv=new B.S(8,309.1,314.12,"Segundo lado, navio ou avi\xe3o brasileiro, extens\xe3o do territ\xf3rio.",E.u,null)
A.bfS=new B.S(8,314.12,317.88,"Nesse lado, o p\xfablico vale onde quer que esteja.",E.u,null)
A.blc=new B.S(8,317.88,322.35,"O privado ou mercante s\xf3 vale na situa\xe7\xe3o escrita na lei.",E.u,null)
A.bgG=new B.S(8,322.35,326.81,"Terceiro lado, estrangeiro privado aqui dentro do Brasil.",E.u,null)
A.blu=new B.S(8,326.81,331.6,"Pousado, voando no nosso c\xe9u, no porto ou no mar territorial.",E.u,null)
A.biy=new B.S(8,331.6,335.2,"Nos tr\xeas lados, quem manda \xe9 o lugar do crime.",E.u,null)
A.blB=new B.S(9,335.2,336.47,"Exemplo resolvido.",G.b2,null)
A.bg0=new B.S(9,336.47,339.38,y.I,E.u,null)
A.blF=new B.S(9,339.38,341.22,"Crime em avi\xe3o brasileiro.",E.u,null)
A.bjw=new B.S(9,341.22,346.6,"Um crime \xe9 cometido em aeronave brasileira p\xfablica durante voo fora do pa\xeds.",E.u,null)
A.bkI=new B.S(9,346.6,352.48,"Para efeitos penais, ela \xe9 extens\xe3o do territ\xf3rio nacional e vale a lei brasileira.",E.u,null)
A.bbY=new B.S(9,352.48,356.94,"Pergunta um, foi no territ\xf3rio nacional? N\xe3o, foi fora do pa\xeds.",E.u,null)
A.bhS=new B.S(9,356.94,360.49,"Pergunta dois, \xe9 aeronave brasileira p\xfablica? Sim.",E.u,null)
A.bjp=new B.S(9,360.49,365.16,"Ent\xe3o ela conta como extens\xe3o do territ\xf3rio, onde quer que esteja.",E.u,null)
A.bj1=new B.S(9,365.16,369.62,"Resultado, aplica-se a lei brasileira, pelo par\xe1grafo primeiro.",E.u,null)
A.bcA=new B.S(9,369.62,374.72,"Se fosse avi\xe3o estrangeiro privado, voando longe daqui, seria diferente.",E.u,null)
A.bbu=new B.S(9,374.72,378.05,"Ele n\xe3o estaria pousado aqui, nem no nosso c\xe9u.",E.u,null)
A.bdh=new B.S(9,378.05,382.16,"Nesse caso, o artigo quinto n\xe3o chamaria a lei brasileira.",E.u,null)
A.bcc=new B.S(10,382.16,383.62,"Pegadinhas de prova.",G.b2,null)
A.bj3=new B.S(10,383.62,386.98,y.N,E.u,null)
A.bl2=new B.S(10,386.98,392.46,"Primeira pegadinha, achar que todo avi\xe3o brasileiro vale em qualquer lugar.",E.u,null)
A.bez=new B.S(10,392.46,396.92,"O p\xfablico vale onde estiver, o privado s\xf3 na situa\xe7\xe3o da lei.",E.u,null)
A.bc7=new B.S(10,396.92,401.81,"Segunda pegadinha, esquecer a palavra privada no par\xe1grafo segundo.",E.u,null)
A.blm=new B.S(10,401.81,405.46,"Estrangeiro que entra \xe9 o privado, aqui no Brasil.",E.u,null)
A.bga=new B.S(10,405.46,410.58,"Terceira pegadinha, ler sem preju\xedzo como se a lei brasileira sumisse.",E.u,null)
A.bgk=new B.S(10,410.58,414.52,"N\xe3o some, os tratados continuam valendo junto com ela.",E.u,null)
A.bli=new B.S(10,414.52,418.9,"Quarta pegadinha, tratar a extens\xe3o como se fosse para tudo.",E.u,null)
A.bms=new B.S(10,418.9,423.36,"A lei diz, para os efeitos penais, \xe9 s\xf3 para o Direito Penal.",E.u,null)
A.bef=new B.S(11,423.36,425.96,"Perguntas para responder de cabe\xe7a.",G.b2,null)
A.bkG=new B.S(11,425.96,429.45,y.g,E.u,null)
A.bmd=new B.S(11,429.45,434.13,"Primeira pergunta, crime no territ\xf3rio nacional, qual lei vale?",E.u,null)
A.bm_=new B.S(11,434.13,437.63,"Resposta, a lei brasileira, \xe9 a regra do caput.",E.u,null)
A.bjM=new B.S(11,437.63,443.13,"Segunda pergunta, avi\xe3o brasileiro p\xfablico, longe daqui, conta como o qu\xea?",E.u,null)
A.bjD=new B.S(11,443.13,447.81,"Resposta, extens\xe3o do territ\xf3rio nacional, para efeitos penais.",E.u,null)
A.bft=new B.S(11,447.81,453.16,"Terceira pergunta, navio estrangeiro privado no porto brasileiro, entra?",E.u,null)
A.bjO=new B.S(11,453.16,457.76,"Resposta, entra, vale a lei brasileira pelo par\xe1grafo segundo.",E.u,null)
A.bcB=new B.S(11,457.76,460.96,y.q,E.u,null)
A.bcZ=new B.S(12,460.96,462.83,"Onde as pessoas travam.",G.b2,null)
A.bfs=new B.S(12,462.83,465.66,"Repare onde quase todo mundo trava.",E.u,null)
A.biE=new B.S(12,465.66,470.05,"Trava um, misturar o p\xfablico com o privado brasileiro.",E.u,null)
A.bem=new B.S(12,470.05,475.16,"Conserto, p\xfablico onde estiver, privado s\xf3 na situa\xe7\xe3o escrita.",E.u,null)
A.bgP=new B.S(12,475.16,479.62,"Trava dois, achar que estrangeiro nunca entra na regra.",E.u,null)
A.bgT=new B.S(12,479.62,483.92,"Conserto, estrangeiro privado aqui dentro entra, sim.",E.u,null)
A.bgj=new B.S(12,483.92,488.05,"Trava tr\xeas, pular a ressalva dos tratados no caput.",E.u,null)
A.bkn=new B.S(12,488.05,492.84,"Conserto, vale sem apagar tratados e regras internacionais.",E.u,null)
A.bd7=new B.S(13,492.84,493.97,"Ensine de volta.",G.b2,null)
A.bfK=new B.S(13,493.97,497.91,y.r,E.u,null)
A.bca=new B.S(13,497.91,501.64,"Diga com suas palavras, vale a lei do lugar do crime.",E.u,null)
A.bgQ=new B.S(13,501.64,506.64,"No Brasil, lei brasileira, e alguns navios e avi\xf5es contam como Brasil.",E.u,null)
A.bmp=new B.S(13,506.64,511,"Estrangeiro privado aqui dentro tamb\xe9m segue a lei brasileira.",E.u,null)
A.bka=new B.S(13,511,515.72,y.k,E.u,null)
A.bd1=new B.S(14,515.72,516.66,"Para guardar.",G.b2,null)
A.bbq=new B.S(14,516.66,519.41,"Para guardar, repita a f\xf3rmula comigo.",G.c2,null)
A.bdN=new B.S(14,519.41,522.01,"Territ\xf3rio nacional, lei brasileira.",G.c2,null)
A.be5=new B.S(14,522.01,525.12,"Extens\xe3o brasileira, lei brasileira tamb\xe9m.",G.c2,null)
A.biL=new B.S(14,525.12,528.67,"Estrangeiro privado aqui, lei brasileira de novo.",G.c2,null)
A.bh6=new B.S(14,528.67,531.2,"O lugar do crime \xe9 que chama a lei.",G.c2,null)
A.bdc=new B.S(14,531.2,534.02,"Esse \xe9 o artigo quinto do C\xf3digo Penal.",G.c2,null)
A.bkF=new B.S(14,534.02,537.22,y.i,G.c2,null)
A.c3n=w([A.bmi,A.bjq,A.bcw,A.bjd,A.bdd,A.bcY,A.ble,A.bly,A.bdk,A.bm7,A.baX,A.bdy,A.bbI,A.bdX,A.bcW,A.bkR,A.bcf,A.be6,A.bk2,A.bbo,A.bj8,A.bic,A.bgx,A.bgz,A.bf1,A.bi7,A.bl1,A.bcg,A.bgv,A.bm1,A.bky,A.bbb,A.bhb,A.bfc,A.bd8,A.bd3,A.bj2,A.bg_,A.blS,A.bko,A.bhp,A.bl5,A.bkz,A.bhw,A.bbm,A.bjE,A.beP,A.bgS,A.bk3,A.bfR,A.bbs,A.bfa,A.bf5,A.bl3,A.bmr,A.bgn,A.baM,A.bdx,A.bll,A.be9,A.bdE,A.bd5,A.bmb,A.bhn,A.bhJ,A.bbV,A.bio,A.bjy,A.blK,A.bhO,A.beI,A.bhm,A.bjv,A.bfS,A.blc,A.bgG,A.blu,A.biy,A.blB,A.bg0,A.blF,A.bjw,A.bkI,A.bbY,A.bhS,A.bjp,A.bj1,A.bcA,A.bbu,A.bdh,A.bcc,A.bj3,A.bl2,A.bez,A.bc7,A.blm,A.bga,A.bgk,A.bli,A.bms,A.bef,A.bkG,A.bmd,A.bm_,A.bjM,A.bjD,A.bft,A.bjO,A.bcB,A.bcZ,A.bfs,A.biE,A.bem,A.bgP,A.bgT,A.bgj,A.bkn,A.bd7,A.bfK,A.bca,A.bgQ,A.bmp,A.bka,A.bd1,A.bbq,A.bdN,A.be5,A.biL,A.bh6,A.bdc,A.bkF],x.I)
A.c44=w(["Situa\xe7\xe3o","Onde o crime acontece","Vale a lei brasileira?"],x.s)
A.cad=w(["Territ\xf3rio nacional","Dentro do Brasil","Sim, pelo caput"],x.s)
A.c8a=w(["Extens\xe3o do territ\xf3rio","Navio ou avi\xe3o brasileiro, na situa\xe7\xe3o da lei","Sim, pelo par\xe1grafo primeiro"],x.s)
A.c6L=w(["Estrangeiro privado aqui","Pousado, no nosso c\xe9u, no porto ou no mar territorial","Sim, pelo par\xe1grafo segundo"],x.s)
A.cdv=w([A.cad,A.c8a,A.c6L],x.E)
A.dRq=new H.oS("Artigo 5\xba do CP, os tr\xeas lugares",A.c44,A.cdv)
A.d09=new C.dD([8,A.dRq],x.V)
A.c8v=w(["Crime cometido no territ\xf3rio nacional segue qual lei?","O que significa sem preju\xedzo de tratados e regras internacionais?","Navio ou avi\xe3o brasileiro p\xfablico, longe do pa\xeds, conta como o qu\xea?","E o navio ou avi\xe3o brasileiro privado ou mercante, quando conta?","Navio ou avi\xe3o estrangeiro privado aqui no Brasil, entra na regra?"],x.s)
A.cNr=w(["A lei brasileira. \xc9 a regra principal do caput, a territorialidade, vale a lei de onde o crime aconteceu.","A lei brasileira vale sem apagar conven\xe7\xf5es, tratados e regras de direito internacional. Os acordos com outros pa\xedses continuam valendo junto.","Extens\xe3o do territ\xf3rio nacional, para os efeitos penais, onde quer que se encontre. O mesmo vale para o que est\xe1 a servi\xe7o do governo brasileiro.","S\xf3 na situa\xe7\xe3o escrita na lei, avi\xe3o no espa\xe7o a\xe9reo correspondente e navio em alto-mar. Privado brasileiro n\xe3o vale em qualquer lugar.","Entra. Avi\xe3o pousado aqui ou voando no espa\xe7o a\xe9reo correspondente, e navio em porto ou mar territorial do Brasil, seguem a lei brasileira pelo par\xe1grafo segundo."],x.s)
A.dSk=new H.i1("Territorialidade","O nome deste princ\xedpio, que \xe9 a ep\xedgrafe do artigo quinto. Vale a lei do lugar onde o crime foi cometido.")
A.dSn=new H.i1("Territ\xf3rio nacional","O espa\xe7o do Brasil, a terra, o mar territorial e o c\xe9u acima dele. Crime cometido a\xed dentro segue a lei brasileira.")
A.dSB=new H.i1("Extens\xe3o do territ\xf3rio","Navio ou avi\xe3o brasileiro tratado como peda\xe7o do Brasil, para os efeitos penais. O p\xfablico vale onde estiver, o privado s\xf3 na situa\xe7\xe3o escrita na lei.")
A.dSJ=new H.i1("Sem preju\xedzo","Sem apagar. A lei brasileira se aplica sem apagar conven\xe7\xf5es, tratados e regras de direito internacional, que continuam valendo junto.")
A.dSC=new H.i1("Natureza p\xfablica","Do governo, ou a servi\xe7o do governo brasileiro. Navio e avi\xe3o assim contam como extens\xe3o do territ\xf3rio onde quer que se encontrem.")
A.dSE=new H.i1("Alto-mar e mar territorial","Alto-mar \xe9 o mar longe da costa, fora do mar territorial de qualquer pa\xeds. Mar territorial \xe9 a faixa de mar junto \xe0 costa, que faz parte do territ\xf3rio do pa\xeds.")
A.cDa=w([A.dSk,A.dSn,A.dSB,A.dSJ,A.dSC,A.dSE],x.R)
A.b7x=new H.Dj("Crime no territ\xf3rio brasileiro se julga pela lei brasileira","A lei brasileira se aplica ao crime cometido no territ\xf3rio nacional, incluindo embarca\xe7\xf5es e aeronaves brasileiras como extens\xe3o do territ\xf3rio nas hip\xf3teses do artigo.","\xc9 a territorialidade como regra, sem preju\xedzo de tratados e regras internacionais. Navio e avi\xe3o p\xfablicos brasileiros s\xe3o territ\xf3rio para fins penais onde estiverem. Os mercantes ou privados contam como extens\xe3o em alto-mar ou no espa\xe7o a\xe9reo correspondente, e a lei brasileira tamb\xe9m alcan\xe7a crimes a bordo de embarca\xe7\xe3o ou aeronave estrangeira privada em porto, mar territorial, pouso ou voo sobre o Brasil.",A.c8v,A.cNr,"Tr\xeas lugares chamam a lei brasileira, o territ\xf3rio nacional, a extens\xe3o brasileira e o estrangeiro privado aqui dentro. Nos tr\xeas, quem manda \xe9 o lugar do crime.","Territ\xf3rio nacional + crime = lei brasileira\nExtens\xe3o brasileira + crime = lei brasileira\nEstrangeiro privado aqui + crime = lei brasileira","S\xe3o tr\xeas portas de entrada para a lei brasileira. Basta uma delas estar aberta para este artigo chamar a lei brasileira.",M.a5g,A.cDa,"Crime em avi\xe3o brasileiro","Um crime \xe9 cometido em aeronave brasileira p\xfablica durante voo fora do pa\xeds. Para efeitos penais, ela \xe9 extens\xe3o do territ\xf3rio nacional e vale a lei brasileira.")
A.aES=new D.Hc("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/lei-seca/cp-artigo-5-droll-barge.mp3",A.c3n,A.d09,"Abertura. Crime cometido num avi\xe3o brasileiro, fora do pa\xeds, segue qual lei? Hoje \xe9 o artigo quinto do C\xf3digo Penal. O nome dele \xe9 territorialidade. E ele desenha o mapa de onde a lei brasileira vale.\\n\\nUma cena da vida real. Imagine um avi\xe3o brasileiro, p\xfablico, voando bem longe daqui. L\xe1 dentro, durante o voo, algu\xe9m comete um crime. O avi\xe3o n\xe3o est\xe1 sobre o Brasil. Mesmo assim, a lei brasileira pode valer ali dentro? Guarde essa cena, porque o artigo quinto responde exatamente isso.\\n\\nTexto oficial. Leia comigo o texto da lei, palavra por palavra. Aplica-se a lei brasileira, sem preju\xedzo de conven\xe7\xf5es, tratados e regras de direito internacional, ao crime cometido no territ\xf3rio nacional. Par\xe1grafo primeiro, para os efeitos penais, consideram-se como extens\xe3o do territ\xf3rio nacional as embarca\xe7\xf5es e aeronaves brasileiras, de natureza p\xfablica ou a servi\xe7o do governo brasileiro onde quer que se encontrem, bem como as aeronaves e as embarca\xe7\xf5es brasileiras, mercantes ou de propriedade privada, que se achem, respectivamente, no espa\xe7o a\xe9reo correspondente ou em alto-mar. Par\xe1grafo segundo, \xe9 tamb\xe9m aplic\xe1vel a lei brasileira aos crimes praticados a bordo de aeronaves ou embarca\xe7\xf5es estrangeiras de propriedade privada, achando-se aquelas em pouso no territ\xf3rio nacional ou em v\xf4o no espa\xe7o a\xe9reo correspondente, e estas em porto ou mar territorial do Brasil. Guarde tr\xeas palavras. Territ\xf3rio nacional. Extens\xe3o do territ\xf3rio. Estrangeiro aqui dentro.\\n\\nA ideia central, em linguagem simples. Em palavras bem simples, funciona assim. Crime cometido no territ\xf3rio nacional, vale a lei brasileira. Alguns navios e avi\xf5es brasileiros contam como peda\xe7o do Brasil. Isso vale mesmo quando eles est\xe3o longe daqui. E estrangeiro privado aqui tamb\xe9m entra. Resumindo, o lugar do crime \xe9 que chama a lei brasileira.\\n\\nUma analogia do dia a dia. Pense na sua casa e nas regras dela. Dentro da casa, valem as regras da casa, sem discuss\xe3o. Agora imagine um quintal que se move com voc\xea pelo mundo. O navio e o avi\xe3o p\xfablicos brasileiros s\xe3o esse quintal m\xf3vel. Onde eles estiverem, ali dentro vale a regra brasileira. Se o navio estrangeiro privado est\xe1 no nosso porto, ele est\xe1 dentro da casa. E dentro da casa, vale a regra da casa.\\n\\nDesmontando em tr\xeas partes. Agora vamos separar as tr\xeas partes do artigo. A primeira \xe9 o caput, a regra principal. Crime no territ\xf3rio nacional, lei brasileira aplicada. Ela diz, sem preju\xedzo de conven\xe7\xf5es, tratados e regras internacionais. Ou seja, acordos com outros pa\xedses continuam valendo junto. Segunda parte, par\xe1grafo primeiro, a extens\xe3o. Navio e avi\xe3o brasileiros p\xfablicos contam como Brasil onde estiverem. O mesmo vale para os que est\xe3o a servi\xe7o do governo brasileiro. Privado ou mercante brasileiro s\xf3 conta em situa\xe7\xe3o certa. Avi\xe3o no espa\xe7o a\xe9reo correspondente, navio em alto-mar. Terceira parte, par\xe1grafo segundo, estrangeiro aqui dentro. Avi\xe3o estrangeiro privado pousado aqui ou voando no nosso c\xe9u entra. Navio estrangeiro privado no porto ou no mar territorial tamb\xe9m entra.\\n\\nOs termos, um por um. Vamos traduzir as palavras dif\xedceis. Territorialidade \xe9 a regra do lugar do crime. Territ\xf3rio nacional \xe9 o espa\xe7o do Brasil, terra, mar e c\xe9u. Extens\xe3o \xe9 navio ou avi\xe3o brasileiro como peda\xe7o do Brasil. Sem preju\xedzo quer dizer sem apagar os tratados e regras internacionais. Natureza p\xfablica \xe9 do governo, ou trabalhando a servi\xe7o dele. Alto-mar \xe9 o mar longe da costa, fora do mar territorial. Mercante \xe9 o navio de com\xe9rcio, que transporta carga ou passageiros.\\n\\nO caminho de decis\xe3o, sim ou n\xe3o. Quando cair um caso, percorra este caminho comigo. Primeira pergunta, o crime foi no territ\xf3rio nacional? Se sim, pare aqui, vale a lei brasileira. Se n\xe3o, fa\xe7a a segunda pergunta. Foi em navio ou avi\xe3o brasileiro, na situa\xe7\xe3o do par\xe1grafo primeiro? Se sim, \xe9 extens\xe3o do territ\xf3rio, vale a lei brasileira. Se n\xe3o, fa\xe7a a terceira pergunta. Foi a bordo de navio ou avi\xe3o estrangeiro privado, aqui no Brasil? Se sim, vale a lei brasileira pelo par\xe1grafo segundo. Tr\xeas n\xe3o, e este artigo n\xe3o chama a lei brasileira.\\n\\nComparando lado a lado. Compare os tr\xeas lados para nunca confundir. Primeiro lado, crime no territ\xf3rio nacional, lei brasileira direta. Segundo lado, navio ou avi\xe3o brasileiro, extens\xe3o do territ\xf3rio. Nesse lado, o p\xfablico vale onde quer que esteja. O privado ou mercante s\xf3 vale na situa\xe7\xe3o escrita na lei. Terceiro lado, estrangeiro privado aqui dentro do Brasil. Pousado, voando no nosso c\xe9u, no porto ou no mar territorial. Nos tr\xeas lados, quem manda \xe9 o lugar do crime.\\n\\nExemplo resolvido. Vamos resolver um exemplo, passo a passo. Crime em avi\xe3o brasileiro. Um crime \xe9 cometido em aeronave brasileira p\xfablica durante voo fora do pa\xeds. Para efeitos penais, ela \xe9 extens\xe3o do territ\xf3rio nacional e vale a lei brasileira. Pergunta um, foi no territ\xf3rio nacional? N\xe3o, foi fora do pa\xeds. Pergunta dois, \xe9 aeronave brasileira p\xfablica? Sim. Ent\xe3o ela conta como extens\xe3o do territ\xf3rio, onde quer que esteja. Resultado, aplica-se a lei brasileira, pelo par\xe1grafo primeiro. Se fosse avi\xe3o estrangeiro privado, voando longe daqui, seria diferente. Ele n\xe3o estaria pousado aqui, nem no nosso c\xe9u. Nesse caso, o artigo quinto n\xe3o chamaria a lei brasileira.\\n\\nPegadinhas de prova. Cuidado com as trocas que a prova adora fazer. Primeira pegadinha, achar que todo avi\xe3o brasileiro vale em qualquer lugar. O p\xfablico vale onde estiver, o privado s\xf3 na situa\xe7\xe3o da lei. Segunda pegadinha, esquecer a palavra privada no par\xe1grafo segundo. Estrangeiro que entra \xe9 o privado, aqui no Brasil. Terceira pegadinha, ler sem preju\xedzo como se a lei brasileira sumisse. N\xe3o some, os tratados continuam valendo junto com ela. Quarta pegadinha, tratar a extens\xe3o como se fosse para tudo. A lei diz, para os efeitos penais, \xe9 s\xf3 para o Direito Penal.\\n\\nPerguntas para responder de cabe\xe7a. Agora pause na sua cabe\xe7a e responda sem olhar. Primeira pergunta, crime no territ\xf3rio nacional, qual lei vale? Resposta, a lei brasileira, \xe9 a regra do caput. Segunda pergunta, avi\xe3o brasileiro p\xfablico, longe daqui, conta como o qu\xea? Resposta, extens\xe3o do territ\xf3rio nacional, para efeitos penais. Terceira pergunta, navio estrangeiro privado no porto brasileiro, entra? Resposta, entra, vale a lei brasileira pelo par\xe1grafo segundo. Se voc\xea acertou as tr\xeas, o artigo j\xe1 \xe9 seu.\\n\\nOnde as pessoas travam. Repare onde quase todo mundo trava. Trava um, misturar o p\xfablico com o privado brasileiro. Conserto, p\xfablico onde estiver, privado s\xf3 na situa\xe7\xe3o escrita. Trava dois, achar que estrangeiro nunca entra na regra. Conserto, estrangeiro privado aqui dentro entra, sim. Trava tr\xeas, pular a ressalva dos tratados no caput. Conserto, vale sem apagar tratados e regras internacionais.\\n\\nEnsine de volta. Agora ensine de volta, como se explicasse para um amigo. Diga com suas palavras, vale a lei do lugar do crime. No Brasil, lei brasileira, e alguns navios e avi\xf5es contam como Brasil. Estrangeiro privado aqui dentro tamb\xe9m segue a lei brasileira. Se voc\xea consegue explicar assim, sem ler, voc\xea aprendeu de verdade.\\n\\nPara guardar. Para guardar, repita a f\xf3rmula comigo. Territ\xf3rio nacional, lei brasileira. Extens\xe3o brasileira, lei brasileira tamb\xe9m. Estrangeiro privado aqui, lei brasileira de novo. O lugar do crime \xe9 que chama a lei. Esse \xe9 o artigo quinto do C\xf3digo Penal. Na pr\xf3xima, a gente continua a partir daqui.",A.b7x)
A.al4=new C.a1(A.da0,[A.aEV,A.aEU,A.aEW,A.aET,A.aES],C.J("a1<c,Hc>"))
A.a_B=new C.O(0,18,0,0)
A.edt=new C.F("Cat\xe1logo completo n\xe3o carregou agora. Os principais c\xf3digos continuam aqui.",null,P.eY,null,null,null,null,null,null,null,null)
A.deR=new C.B(A.a_B,A.edt,null)
A.ekp=new C.F("Nenhuma lei nesta categoria no cat\xe1logo.",null,F.bN,F.I,null,null,null,null,null,null,null)
A.df6=new C.B(R.ke,A.ekp,null)
A.egQ=new C.F("Carregando o cat\xe1logo completo de leis...",null,P.eY,null,null,null,null,null,null,null,null)
A.dfa=new C.B(A.a_B,A.egQ,null)
A.e9F=new C.F("Nenhuma lei ou artigo com \xe1udio com esse nome.",null,Am.wi,null,null,null,null,null,null,null,null)
A.dgI=new C.B(R.ke,A.e9F,null)
A.d7i={"lei-desapropriacao":0,"lei-registros-publicos":1,"lei-legislacao-tributaria":2}
A.dKO=new C.c6(A.d7i,3,x.M)
A.d73={cadh:0,"convencao-belem-para":1,"convencao-cedaw-mulher":2,"convencao-cerd-racial":3,"convencao-contra-tortura":4,"convencao-genocidio":5,"convencao-viena-tratados":6,"declaracao-cartagena":7,"declaracao-universal-direitos-humanos":8,pidcp:9,"ec-reforma-previdencia":10,"lei-lgpd":11,"lei-marco-civil":12,"lei-falencia":13,"lei-licitacoes":14,lcade:15,lda:16,ldb:17,lalp:18,lalim:19,lbio:20,"lei-acao-civil-publica":21,"lei-acao-popular":22,"lei-acesso-informacao":23,"lei-adi-adc":24,"lei-adpf":25,"lei-anticorrupcao":26,"lei-arbitragem":27,"lei-habeas-data":28,"lei-improbidade":29,"lei-lindb":30,"lei-mandado-seguranca":31,"lei-mediacao":32,"lei-superendividamento":33,lle:34,lmi:35,lmls:36}
A.dL4=new C.c6(A.d73,37,x.M)
A.d8x={lci:0,"lei-abuso-autoridade":1,"lei-antiterrorismo":2,"lei-contravencoes":3,"lei-crimes-ambientais":4,"lei-crimes-democraticos":5,"lei-crimes-financeiro":6,"lei-crimes-hediondos":7,"lei-crimes-responsabilidade":8,"lei-crimes-transnacionais":9,"lei-crimes-tributario":10,"lei-drogas":11,"lei-feminicidio":12,"lei-henry-borel":13,"lei-identificacao-criminal":14,"lei-interceptacao-telefonica":15,"lei-lavagem-dinheiro":16,"lei-lep":17,"lei-maria-penha":18,"lei-organizacoes-criminosas":19,"lei-pacote-anticrime":20,"lei-prisao-temporaria":21,"lei-tortura":22,lpt:23,lrac:24,"estatuto-roma":25,lep:26,lmp:27,ld:28,loc:29,laa:30,lit:31,lch:32,ltort:33,lca:34,llav:35,lcp:36,lat:37,lcsf:38}
A.dLS=new C.c6(A.d8x,39,x.M)
A.efb=new C.F("N\xe3o foi poss\xedvel carregar os artigos desta lei.",null,F.bB,null,null,null,null,null,null,null,null)
A.ekV=new C.F("Ouvir audioaula do artigo",null,At.id,null,null,null,null,null,null,null,null)
A.esC=new O.oW("Artigos com \xe1udio, toque para ouvir",null,Z.ey,F.bb,null)})()};
(a=>{a["QEpBqyYVlSKIowuqnqGebkUm440="]=a.current})($__dart_deferred_initializers__);