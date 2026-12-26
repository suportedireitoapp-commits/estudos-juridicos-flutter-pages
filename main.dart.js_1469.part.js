((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,C,F,Z,A_,A0,Q,A1,A2,L,A3,A4,A5,A6,A7,A8,A9,Aa,K,M,Ab,Ac,D={
aqw(){var w=0,v=C.l(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i
var $async$aqw=C.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return C.b(C.D6("vade_mecum_leis/catalogo"),$async$aqw)
case 3:j=e
if(x.j.b(j)){m=J.fm(j,x.f)
m=C.eQ(m,new D.dFg(),m.$ti.i("J.E"),x.P)
l=C.G(m,C.N(m).i("J.E"))}else l=F.bl
r=C.dVK()
if(r==null){u=l
w=1
break}t=5
w=8
return C.b(r.a0("vade_mecum_leis").iJ(0).ce(0,"nome",!0).bA(500).aF(0,F.bf),$async$aqw)
case 8:q=e
p=J.dv(q,x.P)
w=!J.bD(p)?9:10
break
case 9:w=11
return C.b(C.D5("vade_mecum_leis/catalogo",p),$async$aqw)
case 11:u=p
w=1
break
case 10:t=2
w=7
break
case 5:t=4
i=s.pop()
o=C.a0(i)
n=C.ak(i)
w=7
break
case 4:w=2
break
case 7:u=l
w=1
break
case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$aqw,v)},
dFg:function dFg(){},
jT(d){var w=d==null?null:F.b.q(J.a1(d))
return w==null?"":w},
e9T(d){var w
if(typeof d=="number")w=F.l.a8(d)
else{w=C.b8(C.n(d==null?"":d),null)
if(w==null)w=0}return w},
dVG(d){var w,v,u="Medida Provis\xf3ria",t=J.P(d),s=D.jT(t.h(d,"categoria")).toLowerCase(),r=D.jT(t.h(d,"tipo")).toLowerCase(),q=t.h(d,"nome"),p=D.jT(q==null?t.h(d,"titulo"):q)
q=t.h(d,"ementa")
w=D.jT(q==null?t.h(d,"descricao"):q)
q=t.h(d,"slug")
v=D.jT(q==null?t.h(d,"id"):q).toLowerCase()
if(s==="constituicao"||F.b.O(v,"constituicao-"))return""
if(v==="cf"||v==="cf88")return"C\xf3digos"
if(s==="codigo"||F.b.k(r,"codigo"))return"C\xf3digos"
if(s==="oab"||F.b.k(r,"oab")||F.b.k(v,"oab"))return"OAB"
if(s==="estatuto"||F.b.k(r,"estatuto")||F.b.O(p,"Estatuto"))return"Estatutos"
if(A.dL4.k(0,v))return"Leis Penais"
t=!0
if(!F.b.O(v,"lc-"))if(v!=="complementar")if(v!=="lei-lrf")if(v!=="lrt")if(v!=="lei-ficha-limpa"){t=C.S("Lei Complementar",!1,!1,!1,!1)
t=t.b.test(p)}if(t)return"Complementares"
if(A.dJZ.k(0,v)||F.b.O(w,"Decreto-Lei"))return"Decretos-Leis"
if(F.b.O(v,"decreto-")||F.b.O(p,"Decreto"))return"Decretos"
if(F.b.k(p,u)||F.b.O(w,u))return"Medidas Provis\xf3rias"
if(A.dKf.k(0,v))return"Leis Especiais"
return"Ordin\xe1rias"},
eG7(d){var w
switch(d){case"C\xf3digos":w=F.aK
break
case"Estatutos":w=F.bU
break
case"Leis Penais":w=F.cd
break
case"OAB":w=F.ck
break
case"Complementares":w=F.cW
break
case"Decretos":w=F.Od
break
case"Decretos-Leis":w=F.kC
break
default:w=F.ft
break}return w},
eP1(d){var w,v,u,t,s,r,q,p,o,n="descricao",m=J.P(d),l=m.h(d,"slug")
if(l==null)l=m.h(d,"tabela_nome")
w=D.jT(l==null?m.h(d,"id"):l).toLowerCase()
l=m.h(d,"nome")
v=D.jT(l==null?m.h(d,"titulo"):l)
if(w.length===0||v.length===0)return null
if(F.b.O(w,"constituicao-")||D.jT(m.h(d,"categoria")).toLowerCase()==="constituicao")return null
u=A.QJ.h(0,w)
if(u==null)u=w
l=m.h(d,"total_artigos")
if(l==null)l=m.h(d,"artigos_total")
t=D.e9T(l==null?m.h(d,"total"):l)
for(s=0;s<10;++s){r=A.mt[s]
if(r.a===u){m=D.dVG(d)
l=A.akD.h(0,w)
if(l==null)l=r.y
return new D.jK(w,r.b,r.c,r.d,r.e,r.f,r.r,m,t,l)}}q=D.dVG(d)
l=D.jT(m.h(d,"sigla")).length===0?w.toUpperCase():D.jT(m.h(d,"sigla"))
m=D.jT(m.h(d,n)).length===0?D.jT(m.h(d,"ementa")):D.jT(m.h(d,n))
p=D.eG7(q)
o=A.akD.h(0,w)
return new D.jK(w,v,l,m,1,Y.cT,p,q,t,o==null?0:o)},
aYP(d){return x.f.b(d)?C.bR(d,x.N,x.z):F.bI},
aYM(d){var w,v
if(x.j.b(d)){w=C.a([],x.s)
for(v=J.aj(d);v.t();)w.push(C.n(v.gC(v)))}else w=F.t
return w},
eUh(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i="paragrafo",h=D.aYP(J.w(d,"audio_transcricao")),g=C.a([],x.I),f=h.h(0,"frases")
if(x.j.b(f))for(w=J.fm(f,x.f),v=J.aj(w.a),w=w.$ti,u=new C.fV(v,w.i("fV<1>")),w=w.c,t=x.N,s=x.z;u.t();){r=C.bR(w.a(v.gC(v)),t,s)
q=r.h(0,i)
if(typeof q=="number")q=F.l.a8(q)
else{q=C.b8(C.n(q==null?"":q),j)
if(q==null)q=0}p=C.c7(r.h(0,"inicio"))
if(p==null)p=j
if(p==null)p=0
o=C.c7(r.h(0,"fim"))
if(o==null)o=j
if(o==null)o=0
n=r.h(0,"texto")
n=n==null?j:F.b.q(J.a1(n))
if(n==null)n=""
m=r.h(0,"formato")
m=m==null?j:F.b.q(J.a1(m))
switch(m==null?"":m){case"titulo":m=G.aZ
break
case"topico":m=G.ez
break
case"citacao":m=I.je
break
case"destaque":m=G.c0
break
default:m=E.u
break}g.push(new B.T(q,p,o,n,m,j))}l=C.H(x.S,x.X)
k=D.aYP(h.h(0,"tabela"))
if(k.gby(k)){w=D.e9T(k.h(0,i))
v=D.jT(k.h(0,"titulo"))
u=D.aYM(k.h(0,"cabecalho"))
t=C.a([],x.E)
s=x.g.a(k.h(0,"linhas"))
s=J.aj(s==null?F.da:s)
while(s.t())t.push(D.aYM(s.gC(s)))
l.m(0,w,new H.oY(v,u,t))}return new C.aQj(g,l)},
eMH(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="explicacao",h=J.P(a2),g=D.aYP(h.h(a2,"audio_resumo_cornell")),f=D.aYP(h.h(a2,"audio_formula")),e=D.aYP(h.h(a2,"audio_exemplo")),d=h.h(a2,"audio_termos"),a0=D.jT(h.h(a2,"audio_ideia_titulo")),a1=D.jT(h.h(a2,"audio_ideia_central"))
h=D.jT(h.h(a2,"audio_ideia_complemento"))
w=D.aYM(g.h(0,"perguntas"))
v=D.aYM(g.h(0,"anotacoes"))
u=D.jT(g.h(0,"sintese"))
t=D.jT(f.h(0,"frase"))
s=D.jT(f.h(0,i))
r=D.aYM(f.h(0,"passos"))
q=C.a([],x.R)
if(x.j.b(d))for(p=J.fm(d,x.f),o=J.aj(p.a),p=p.$ti,n=new C.fV(o,p.i("fV<1>")),p=p.c;n.t();){m=p.a(o.gC(o))
l=J.P(m)
k=l.h(m,"termo")
k=k==null?null:F.b.q(J.a1(k))
if(k==null)k=""
m=l.h(m,i)
m=m==null?null:F.b.q(J.a1(m))
q.push(new H.i0(k,m==null?"":m))}j=new H.Dr(a0,a1,h,w,v,u,t,s,r,q,D.jT(e.h(0,"titulo")),D.jT(e.h(0,"texto")))
return j.gpT()?null:j},
dVu(d){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=C.H(x.N,x.q)
for(w=J.aj(d),v=!1;w.t();){u=w.gC(w)
t=J.P(u)
s=t.h(u,"texto")
r=s==null?l:F.b.q(J.a1(s))
if(r==null)r=""
if(r.length===0)continue
s=t.h(u,"numero")
s=s==null?l:F.b.q(J.a1(s))
q=C.edL(s==null?"":s,r)
s=C.S("^\\d",!0,!1,!1,!1)
if(!s.b.test(q)){v=!0
continue}p=D.eUh(u)
s=t.h(u,"epigrafe")
s=s==null?l:F.b.q(J.a1(s))
if(s==null)s=""
o=t.h(u,"audio_url")
o=o==null?l:F.b.q(J.a1(o))
if(o==null)o=""
t=t.h(u,"audio_roteiro")
t=t==null?l:F.b.q(J.a1(t))
if(t==null)t=""
u=D.eMH(u)
n=k.h(0,q)
if(n!=null)m=!n.b&&v
else m=!0
if(m)k.m(0,q,new C.Y(new D.pd(q,s,r,o,t,p.a,p.b,u),v))}w=k.$ti.i("bp<2>")
w=C.eQ(new C.bp(k,w),new D.dEp(),w.i("J.E"),x.G)
w=C.G(w,C.N(w).i("J.E"))
F.c.b9(w,new D.dEq(new D.dEr(),new D.dEs()))
return w},
exm(d,e,f){return new D.Ku(f,d,e,null)},
aYU(d){var w={}
w.a=d.toLowerCase()
Ar.mA.aU(0,new D.dBG(w))
return F.b.q(w.a)},
e9z(d,e){var w,v,u,t=null,s="Lei Seca em \xe1udio \xb7 ",r=d.a,q=r==="cp"?A.akO.h(0,"Art. "+e.a):t,p=e.a,o=d.b,n=e.b,m=n.length===0,l=m?s+d.c:s+n,k=e.d
k=F.b.q(k).length!==0?k:q.c
w=e.f
if(!(w.length!==0)){w=q==null?t:q.d
if(w==null)w=F.eF}v=e.r
if(!(v.a!==0)){v=q==null?t:q.e
if(v==null)v=F.en}u=e.e
if(!(u.length!==0))u=q==null?t:q.f
n=m?o:n+" \xb7 "+o
m=e.w
if(m==null)m=q==null?t:q.r
return At.oq(t,t,t,d.f,Au.f_,m,n,!0,e.c,"Artigo",d.r,"lei-seca-"+r+"-artigo-"+p,!1,!1,t,t,t,l,v,"Art. "+p+"\xba \xb7 "+o,w,u,k)},
aZn(d,e){var w
if(F.b.q(e.d).length===0)w=d.a==="cp"&&A.akO.V(0,"Art. "+e.a)
else w=!0
return w},
b_R(d,e,f){var w=0,v=C.l(x.H),u,t
var $async$b_R=C.h(function(g,h){if(g===1)return C.i(h,v)
for(;;)switch(w){case 0:if(!D.aZn(f,e)){w=1
break}D.b_B(f.a,e.a)
t=$.cE()
t.kl(C.a([D.e9z(f,e)],x.v))
if(e.f.length===0&&e.w==null)new D.dOa(f,e,t).$0()
w=d.e!=null?3:4
break
case 3:w=5
return C.b(C.wX(d,null,null,null),$async$b_R)
case 5:case 4:case 1:return C.j(u,v)}})
return C.k($async$b_R,v)},
a3g(d,e,f){var w=null
return C.dp(F.L,w,new D.dDr(f,e),w,d,!0,!0,!0,Q.dH,w,w,!1,!1,x.H)},
dxB(d,e,f,g,h,i,j,k){return C.ad(d,!1).ai(C.bi(new D.dxG(e,k,g,h,f,i,j),new C.fp("atalho-"+e,null),x.H))},
eaq(d){var w,v,u,t,s,r
for(w=d.toLowerCase().split(""),v=w.length,u=0,t="";u<v;++u){s=w[u]
r=F.nI.h(0,s)
t+=r==null?s:r}return t.charCodeAt(0)==0?t:t},
jK:function jK(d,e,f,g,h,i,j,k,l,m){var _=this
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
pd:function pd(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dEr:function dEr(){},
dEs:function dEs(){},
dEp:function dEp(){},
dEq:function dEq(d,e){this.a=d
this.b=e},
Ku:function Ku(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
amv:function amv(d,e,f,g){var _=this
_.d=d
_.e=e
_.f=f
_.r=""
_.w=g
_.x=!0
_.c=_.a=_.Q=_.z=_.y=null},
d3e:function d3e(d){this.a=d},
d2Z:function d2Z(d,e){this.a=d
this.b=e},
d30:function d30(d){this.a=d},
d3_:function d3_(d){this.a=d},
d2V:function d2V(d,e){this.a=d
this.b=e},
d2W:function d2W(d){this.a=d},
d2X:function d2X(d){this.a=d},
d2Y:function d2Y(d,e){this.a=d
this.b=e},
d2U:function d2U(d,e){this.a=d
this.b=e},
d2R:function d2R(d){this.a=d},
d2S:function d2S(){},
d2T:function d2T(d,e){this.a=d
this.b=e},
d2K:function d2K(){},
d2L:function d2L(d){this.a=d},
d2M:function d2M(d){this.a=d},
d2N:function d2N(d){this.a=d},
d2I:function d2I(){},
d2J:function d2J(){},
d2O:function d2O(d,e){this.a=d
this.b=e},
d2P:function d2P(d,e){this.a=d
this.b=e},
d2Q:function d2Q(d,e){this.a=d
this.b=e},
d34:function d34(d){this.a=d},
d36:function d36(d){this.a=d},
d37:function d37(d){this.a=d},
d38:function d38(d){this.a=d},
d35:function d35(d){this.a=d},
d39:function d39(d,e){this.a=d
this.b=e},
d3a:function d3a(d){this.a=d},
d33:function d33(d){this.a=d},
d3c:function d3c(d,e){this.a=d
this.b=e},
d32:function d32(d){this.a=d},
d31:function d31(){},
d3b:function d3b(d){this.a=d},
d3d:function d3d(d){this.a=d},
TA:function TA(d,e,f){this.c=d
this.d=e
this.a=f},
d6u:function d6u(d){this.a=d},
aiq:function aiq(d,e){this.c=d
this.a=e},
ciJ:function ciJ(d,e){this.a=d
this.b=e},
dBG:function dBG(d){this.a=d},
dOa:function dOa(d,e,f){this.a=d
this.b=e
this.c=f},
dDr:function dDr(d,e){this.a=d
this.b=e},
dDq:function dDq(d,e){this.a=d
this.b=e},
aMW:function aMW(d,e,f){this.c=d
this.d=e
this.a=f},
Sp:function Sp(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ahk:function ahk(d,e,f,g){var _=this
_.d=d
_.e=e
_.f=f
_.r=""
_.w=50
_.x=!0
_.y=!1
_.z=g
_.c=_.a=_.ay=_.ax=_.at=_.as=_.Q=null},
c9Y:function c9Y(d,e){this.a=d
this.b=e},
c9Z:function c9Z(d,e){this.a=d
this.b=e},
c9V:function c9V(d,e){this.a=d
this.b=e},
c9X:function c9X(d,e){this.a=d
this.b=e},
ca_:function ca_(d){this.a=d},
ca0:function ca0(d,e){this.a=d
this.b=e},
ca5:function ca5(d){this.a=d},
ca6:function ca6(d){this.a=d},
ca7:function ca7(d){this.a=d},
c9W:function c9W(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
c9U:function c9U(d,e){this.a=d
this.b=e},
c9T:function c9T(d,e,f){this.a=d
this.b=e
this.c=f},
caa:function caa(d){this.a=d},
cab:function cab(d){this.a=d},
cac:function cac(d){this.a=d},
ca9:function ca9(d,e){this.a=d
this.b=e},
cad:function cad(d){this.a=d},
ca8:function ca8(d,e){this.a=d
this.b=e},
ca4:function ca4(){},
ca3:function ca3(d,e){this.a=d
this.b=e},
ca2:function ca2(d,e,f){this.a=d
this.b=e
this.c=f},
ca1:function ca1(d,e){this.a=d
this.b=e},
dxG:function dxG(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
Tm:function Tm(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aTY:function aTY(d){var _=this
_.d=d
_.e=""
_.c=_.a=null},
cJ7:function cJ7(d){this.a=d},
cJ8:function cJ8(d){this.a=d},
cIS:function cIS(d){this.a=d},
cIJ:function cIJ(d,e){this.a=d
this.b=e},
cIR:function cIR(d){this.a=d},
cIK:function cIK(d){this.a=d},
cIT:function cIT(d,e){this.a=d
this.b=e},
cII:function cII(d,e){this.a=d
this.b=e},
Cp(){var w,v
try{w=$.b_().b
w===$&&C.f()
return w}catch(v){return null}},
aqq(){var w,v,u=null
try{w=D.Cp()
if(w==null)w=u
else{w=w.gaL().e.a
w=w==null?u:w.r
w=w==null?u:w.a}return w}catch(v){return u}},
aZO(){var w=0,v=C.l(x.b),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
var $async$aZO=C.h(function(b1,b2){if(b1===1){s.push(b2)
w=t}for(;;)switch(w){case 0:a7=D.Cp()
a8=D.aqq()
if(a7==null||a8==null){u=A.b6g
w=1
break}t=4
w=7
return C.b(a7.a0("lei_seca_audio_progresso").az(0,y.z).a9("user_id",a8).pK(0,"ultimo_play_em",!1,!1).bA(200),$async$aZO)
case 7:r=b2
q=C.a([],x.u)
for(f=J.aj(r),e=x.f;f.t();){p=f.gC(f)
d=C.n(J.w(e.a(p),"slug"))
a0=C.n(J.w(p,"artigo"))
a1=J.B(J.w(p,"favorito"),!0)
a2=C.c7(J.w(p,"plays"))
a2=a2==null?null:F.l.a8(a2)
if(a2==null)a2=0
a3=J.w(p,"ultimo_play_em")
a3=C.e6(C.n(a3==null?"":a3))
a4=C.c7(J.w(p,"posicao_segundos"))
if(a4==null)a4=null
if(a4==null)a4=0
a5=C.c7(J.w(p,"duracao_segundos"))
if(a5==null)a5=null
if(a5==null)a5=0
J.bh(q,new D.vR(d,a0,a1,a2,a3,a4,a5,J.B(J.w(p,"concluido"),!0)))}o=q
n=A.PU
t=9
q=x.z
w=12
return C.b(a7.h_("lei_seca_audio_em_alta",C.a5(["p_limite",25],x.N,q),q),$async$aZO)
case 12:m=b2
l=C.a([],x.W)
for(q=J.aj(x.j.a(m));q.t();){k=q.gC(q)
f=C.n(J.w(e.a(k),"slug"))
d=C.n(J.w(k,"artigo"))
a0=C.c7(J.w(k,"ouvintes"))
a0=a0==null?null:F.l.a8(a0)
if(a0==null)a0=0
a1=C.c7(J.w(k,"plays"))
a1=a1==null?null:F.l.a8(a1)
if(a1==null)a1=0
J.bh(l,new C.aQZ([d,a0,a1,f]))}n=l
t=4
w=11
break
case 9:t=8
a9=s.pop()
j=C.a0(a9)
i=C.ak(a9)
w=11
break
case 8:w=4
break
case 11:q=n
u=new D.Wl(o,q,!0)
w=1
break
t=2
w=6
break
case 4:t=3
b0=s.pop()
h=C.a0(b0)
g=C.ak(b0)
u=A.b6f
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$aZO,v)},
dIV(d,e,f){return D.eO8(d,e,f)},
eO8(d,e,f){var w=0,v=C.l(x.y),u,t=2,s=[],r,q,p,o,n,m
var $async$dIV=C.h(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:o=D.Cp()
n=D.aqq()
if(o==null||n==null){u=!1
w=1
break}t=4
w=7
return C.b(o.a0("lei_seca_audio_progresso").hc(C.a5(["user_id",n,"slug",d,"artigo",e,"favorito",f,"updated_at",new C.aK(Date.now(),0,!1).cK().c4()],x.N,x.K),"user_id,slug,artigo"),$async$dIV)
case 7:u=!0
w=1
break
t=2
w=6
break
case 4:t=3
m=s.pop()
r=C.a0(m)
q=C.ak(m)
u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$dIV,v)},
b_K(d){return D.eTL(d)},
eTL(d){var w=0,v=C.l(x.H),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$b_K=C.h(function(e,a0){if(e===1){s.push(a0)
w=t}for(;;)switch(w){case 0:h=D.Cp()
g=D.aqq()
if(h==null||g==null||d.gad(d)){w=1
break}t=4
r=new C.aK(Date.now(),0,!1).cK().c4()
q=C.a([],x.t)
for(l=d.gS(d),k=x.N,j=x.z;l.t();){p=l.gC(l)
o=J.b0m(p,"-Art. ")
if(o<=0)continue
J.bh(q,C.a5(["user_id",g,"slug",J.dP6(p,0,o),"artigo",J.a45(p,o+6),"favorito",!0,"updated_at",r],k,j))}if(J.aq(q)===0){w=1
break}w=7
return C.b(h.a0("lei_seca_audio_progresso").hc(q,"user_id,slug,artigo"),$async$b_K)
case 7:t=2
w=6
break
case 4:t=3
f=s.pop()
n=C.a0(f)
m=C.ak(f)
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$b_K,v)},
b_B(d,e){return D.eRj(d,e)},
eRj(d,e){var w=0,v=C.l(x.H),u,t=2,s=[],r,q,p,o,n,m
var $async$b_B=C.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:n=D.Cp()
if(n==null||D.aqq()==null){w=1
break}t=4
p=x.z
w=7
return C.b(n.h_("lei_seca_audio_registrar_play",C.a5(["p_slug",d,"p_artigo",e],x.N,p),p),$async$b_B)
case 7:t=2
w=6
break
case 4:t=3
m=s.pop()
r=C.a0(m)
q=C.ak(m)
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$b_B,v)},
dGh(d){return D.eL4(d)},
eL4(a3){var w=0,v=C.l(x.x),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$dGh=C.h(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:a0=D.Cp()
a1=D.aqq()
if(a0==null||a1==null){u=A.FC
w=1
break}t=4
w=7
return C.b(a0.a0("lei_seca_audio_progresso").az(0,y.z).a9("user_id",a1).a9("slug",a3).bA(1000),$async$dGh)
case 7:r=a5
q=C.a([],x.u)
for(m=J.aj(r),l=x.f;m.t();){p=m.gC(m)
k=C.n(J.w(l.a(p),"slug"))
j=C.n(J.w(p,"artigo"))
i=J.B(J.w(p,"favorito"),!0)
h=C.c7(J.w(p,"plays"))
h=h==null?null:F.l.a8(h)
if(h==null)h=0
g=J.w(p,"ultimo_play_em")
g=C.e6(C.n(g==null?"":g))
f=C.c7(J.w(p,"posicao_segundos"))
if(f==null)f=null
if(f==null)f=0
e=C.c7(J.w(p,"duracao_segundos"))
if(e==null)e=null
if(e==null)e=0
J.bh(q,new D.vR(k,j,i,h,g,f,e,J.B(J.w(p,"concluido"),!0)))}u=q
w=1
break
t=2
w=6
break
case 4:t=3
a2=s.pop()
o=C.a0(a2)
n=C.ak(a2)
u=A.FC
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$dGh,v)},
dMw(d,e,f,g){return D.eRl(d,e,f,g)},
eRl(d,e,f,g){var w=0,v=C.l(x.H),u,t=2,s=[],r,q,p,o,n,m
var $async$dMw=C.h(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:n=D.Cp()
if(n==null||D.aqq()==null||e<=0){w=1
break}t=4
p=x.z
w=7
return C.b(n.h_("lei_seca_audio_registrar_progresso",C.a5(["p_slug",g,"p_artigo",d,"p_posicao_segundos",f,"p_duracao_segundos",e],x.N,p),p),$async$dMw)
case 7:t=2
w=6
break
case 4:t=3
m=s.pop()
r=C.a0(m)
q=C.ak(m)
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$dMw,v)},
dFb(a0){var w=0,v=C.l(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$dFb=C.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:h=D.Cp()
g=F.b.q(a0)
f=C.S("[%(),*]",!0,!1,!1,!1)
e=F.b.q(C.a6(g,f," "))
if(h==null||J.aq(e)<2){u=F.bl
w=1
break}t=4
r=h.a0("vade_mecum_artigos").az(0,"numero,epigrafe,texto,audio_url,lei_id,vade_mecum_leis!inner(slug,nome,categoria)").r2("audio_url","is",null).Vi("audio_url","")
q=C.b8(e,null)
r=q!=null?r.a9("numero",C.n(q)):r.jv("epigrafe.ilike.%"+C.n(e)+"%,texto.ilike.%"+C.n(e)+"%")
w=7
return C.b(r.bA(30).aF(0,F.bf),$async$dFb)
case 7:p=a2
o=C.a([],x.t)
for(g=J.aj(p),f=x.f,k=x.N,j=x.z;g.t();){n=g.gC(g)
J.bh(o,C.bR(f.a(n),k,j))}u=o
w=1
break
t=2
w=6
break
case 4:t=3
d=s.pop()
m=C.a0(d)
l=C.ak(d)
u=F.bl
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$dFb,v)},
aqc(d,e){return D.eGU(d,e)},
eGU(d,e){var w=0,v=C.l(x.N),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$aqc=C.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=D.Cp()
if(l==null){u=""
w=1
break}t=4
w=7
return C.b(l.a0("vade_mecum_leis").az(0,"id").a9("slug",d).bA(1).eq().aF(0,F.fa),$async$aqc)
case 7:r=g
o=r
o=o==null?null:J.w(o,"id")
q=F.b.q(C.n(o==null?"":o))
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
m=l.a0("vade_mecum_leis").az(0,"id")
w=14
return C.b(C.jx(m.eR(m.eU("nome","ilike."+o)),m.$ti.c).bA(1).eq().aF(0,F.fa),$async$aqc)
case 14:p=g
m=p
o=m==null?null:J.w(m,"id")
o=F.b.q(C.n(o==null?"":o))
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
case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$aqc,v)},
aZt(d,e){return D.eKq(d,e)},
eKq(d,e){var w=0,v=C.l(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$aZt=C.h(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:g=D.Cp()
if(g==null){u=F.bl
w=1
break}t=4
w=7
return C.b(D.aqc(e,d),$async$aZt)
case 7:r=a1
if(J.aq(r)===0){u=F.bl
w=1
break}w=8
return C.b(g.a0("vade_mecum_artigos").az(0,"numero,epigrafe,texto,ordem,audio_url,audio_duracao_segundos").a9("lei_id",r).ce(0,"ordem",!0).bA(5000).aF(0,F.dY),$async$aZt)
case 8:q=a1
p=C.a([],x.t)
for(l=J.aj(q),k=x.f,j=x.N,i=x.z;l.t();){o=l.gC(l)
J.bh(p,C.bR(k.a(o),j,i))}u=p
w=1
break
t=2
w=6
break
case 4:t=3
f=s.pop()
n=C.a0(f)
m=C.ak(f)
u=F.bl
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$aZt,v)},
aZz(d,e){return D.eKw(d,e)},
eKw(d,e){var w=0,v=C.l(x.h),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$aZz=C.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=D.Cp()
if(l==null){u=null
w=1
break}t=4
w=7
return C.b(D.aqc(e,""),$async$aZz)
case 7:r=g
if(J.aq(r)===0){u=null
w=1
break}w=8
return C.b(l.a0("vade_mecum_artigos").az(0,"numero,epigrafe,texto,audio_url,audio_roteiro,audio_transcricao,audio_ideia_titulo,audio_ideia_central,audio_ideia_complemento,audio_resumo_cornell,audio_formula,audio_termos,audio_exemplo").a9("lei_id",r).a9("numero",d).bA(1).eq().aF(0,F.bf),$async$aZz)
case 8:q=g
n=q==null?null:C.bR(q,x.N,x.z)
u=n
w=1
break
t=2
w=6
break
case 4:t=3
k=s.pop()
p=C.a0(k)
o=C.ak(k)
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$aZz,v)},
vR:function vR(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
Wl:function Wl(d,e,f){this.a=d
this.b=e
this.c=f},
bd4:function bd4(){},
bd3:function bd3(){},
Hg:function Hg(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h}},A,B,E,H,Ad,R,Ae,Af,Ag,Ah,S,T,Ai,O,U,V,Aj,P,Ak,Al,Am,W,G,I,X,An,Ao,Y,Ap,Aq,Ar,As,N,At,Au,Av
J=c[1]
C=c[0]
F=c[2]
Z=c[768]
A_=c[445]
A0=c[187]
Q=c[350]
A1=c[776]
A2=c[246]
L=c[204]
A3=c[179]
A4=c[770]
A5=c[772]
A6=c[198]
A7=c[211]
A8=c[446]
A9=c[190]
Aa=c[775]
K=c[172]
M=c[364]
Ab=c[637]
Ac=c[771]
D=a.updateHolder(c[18],D)
A=c[765]
B=c[130]
E=c[767]
H=c[102]
Ad=c[774]
R=c[780]
Ae=c[373]
Af=c[279]
Ag=c[366]
Ah=c[773]
S=c[740]
T=c[769]
Ai=c[766]
O=c[489]
U=c[735]
V=c[599]
Aj=c[197]
P=c[227]
Ak=c[189]
Al=c[722]
Am=c[721]
W=c[146]
G=c[777]
I=c[778]
X=c[347]
An=c[393]
Ao=c[278]
Y=c[448]
Ap=c[362]
Aq=c[620]
Ar=c[383]
As=c[354]
N=c[779]
At=c[221]
Au=c[378]
Av=c[277]
D.jK.prototype={
gaq(){return this.b}}
D.pd.prototype={}
D.Ku.prototype={
K(){var w=null
return new D.amv(new C.ci(F.aQ,$.aD()),C.kf(!0,w,!0,!0,w,w,!1),C.i9(0,!0,w,w),C.a([],x.m))}}
D.amv.prototype={
gade(){var w=this.z
return w==null?this.z=F.bl:w},
a2(){var w,v=this
v.a7()
v.Zz()
w=v.a
if(w.c!=null&&w.d!=null)$.aJ.p1$.push(new D.d3e(v))},
Y8(){var w=0,v=C.l(x.H),u=this,t,s,r
var $async$Y8=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:r=u.a.c
r.toString
t=u.p0(r)
if(t==null){s=u.a.e
if(s==null)s=r.toUpperCase()
t=new D.jK(r,s,r.toUpperCase(),"",1,F.bj,F.aK,"C\xf3digos",0,0)}r=u.c
r.toString
w=2
return C.b(D.a3g(r,u.a.d,t),$async$Y8)
case 2:return C.j(null,v)}})
return C.k($async$Y8,v)},
Zz(){var w=0,v=C.l(x.H),u,t=this,s,r,q,p
var $async$Zz=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:w=3
return C.b(D.aqw(),$async$Zz)
case 3:p=e
if(t.c==null){w=1
break}s=C.H(x.N,x.k)
for(r=J.aj(p);r.t();){q=D.eP1(r.gC(r))
if(q!=null)s.m(0,q.a,q)}t.l(new D.d2Z(t,s))
case 1:return C.j(u,v)}})
return C.k($async$Zz,v)},
p(){var w=this,v=w.y
if(v!=null)v.T(0)
v=w.d
v.a1$=$.aD()
v.Y$=0
w.e.p()
w.f.p()
w.a5()},
gaH6(){var w,v,u,t=C.a([],x.m)
for(w=0;w<8;++w){v=A.cv6[w]
u=this.w
if(u.length===0)u=A.mt
F.c.v(t,new C.R(u,new D.d30(v),C.a2(u).i("R<1>")))}return t},
gaEq(){var w,v,u,t=C.H(x.N,x.S)
for(w=0;w<10;++w){v=A.cHU[w]
u=this.w
if(u.length===0)u=A.mt
t.m(0,v,new C.R(u,new D.d3_(v),C.a2(u).i("R<1>")).gD(0))}return t},
bzr(d){var w,v=this
v.l(new D.d2V(v,d))
w=v.y
if(w!=null)w.T(0)
if(F.b.q(d).length<2){v.l(new D.d2W(v))
return}v.l(new D.d2X(v))
v.y=C.cx(F.dv,new D.d2Y(v,d))},
a3W(d){return this.bPK(d)},
bPK(d){var w=0,v=C.l(x.H),u,t=this,s,r,q,p,o,n
var $async$a3W=C.h(function(e,f){if(e===1)return C.i(f,v)
for(;;)switch(w){case 0:r=J.w(d,"vade_mecum_leis")
q=x.f.b(r)
p=q?D.jT(J.w(r,"slug")):""
o=q?D.jT(J.w(r,"nome")):""
n=t.p0(p)
if(n==null)n=new D.jK(p,o,p.toUpperCase(),"",1,F.bj,F.aK,D.dVG(C.a5(["slug",p,"nome",o,"categoria",q?J.w(r,"categoria"):""],x.N,x.z)),0,0)
s=C.eP(D.dVu(C.a([d],x.t)))
if(s==null||F.b.q(s.d).length===0){w=1
break}q=t.c
q.toString
w=3
return C.b(D.b_R(q,s,n),$async$a3W)
case 3:case 1:return C.j(u,v)}})
return C.k($async$a3W,v)},
bzo(d){var w,v,u=this.w
if(u.length===0)u=A.mt
w=C.a2(u).i("R<1>")
v=C.G(new C.R(u,new D.d2R(d),w),w.i("J.E"))
F.c.b9(v,new D.d2S())
u=this.c
u.toString
C.ad(u,!1).ai(C.bi(new D.d2T(d,v),null,x.z))},
p0(d){var w,v,u,t,s,r=this.w
if(r.length===0)r=A.mt
w=r.length
v=0
for(;v<r.length;r.length===w||(0,C.I)(r),++v){u=r[v]
t=u.a
if(t!==d){s=A.QJ.h(0,t)
t=(s==null?t:s)===d}else t=!0
if(t)return u}for(v=0;v<10;++v){u=A.mt[v]
if(u.a===d)return u}return null},
mf(d){return this.b8g(d)},
b8g(a0){var w=0,v=C.l(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$mf=C.h(function(a1,a2){if(a1===1)return C.i(a2,v)
for(;;)switch(w){case 0:w=3
return C.b(B.HW("lei-seca"),$async$mf)
case 3:d=a2
w=4
return C.b(D.b_K(d),$async$mf)
case 4:w=5
return C.b(D.aZO(),$async$mf)
case 5:s=a2
if(t.c==null){w=1
break}r=C.cl(d,x.N)
r.v(0,s.gc0l())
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
if(q.length===0)q=A.mt
p=F.c.ca(q,0,new D.d2K())
q=t.c
q.toString
o=s.c?"Seu avan\xe7o na Lei Seca em \xe1udio, salvo na sua conta.":"Seu avan\xe7o na Lei Seca em \xe1udio, com n\xfamero real."
n=s.gaa_().length
if(s.gaa_().length===0)m="Ou\xe7a uma audioaula e ela aparece aqui."
else{m=s.gcaV()
l=s.gaTk()
k=s.gaTk()===1?"lei":"leis"
k=""+m+" plays em "+l+" "+k+", salvo na conta."
m=k}r=r.a
l=r===0?"Toque no marcador de um artigo para favoritar.":"Artigos que voc\xea marcou para voltar depois."
k=t.w
j=k.length===0
k=(j?A.mt:k).length
j=j?"Cat\xe1logo completo ainda carregando, principais na tela.":"Principais primeiro, depois as categorias do Vade Mecum."
w=12
return C.b(D.dxB(q,"lei-seca-desempenho",F.bj,o,F.eY,C.a([new K.eB(""+n+" artigos ouvidos",m,F.cY,null,new D.d2L(t)),new K.eB(""+r+" favoritos",l,F.cW,null,new D.d2M(t)),new K.eB(""+p+" artigos com audioaula pronta","Pilotos dos c\xf3digos, artigos 1 a 3 de cada um e CP 1 a 5.",F.dx,null,new D.d2N(t)),new K.eB(""+k+" leis no cat\xe1logo",j,F.aK,null,null)],x.Y),"","Desempenho"),$async$mf)
case 12:w=7
break
case 9:q=t.c
q.toString
o=C.a([],x.Y)
for(r=C.dd(r,r.r,C.N(r).c),n=r.$ti.c;r.t();){m=r.d
if(m==null)m=n.a(m)
l=C.h2(m,"-Art. "," \xb7 Art. ",0)
k=t.p0(F.c.gN(m.split("-Art. ")))
k=k==null?null:k.f
o.push(new K.eB(l,"Toque para abrir a lei deste artigo.",Ai.kz,k,new D.d2O(t,m)))}w=13
return C.b(D.dxB(q,"lei-seca-favoritos",F.bj,"Artigos da Lei Seca que voc\xea marcou, salvos na conta.",F.cW,o,"Nenhum favorito ainda. Abra uma lei e toque no marcador de um artigo.","Favoritos"),$async$mf)
case 13:w=7
break
case 10:r=t.c
r.toString
q=C.a([],x.Y)
for(o=s.gaa_(),n=o.length,i=0;i<o.length;o.length===n||(0,C.I)(o),++i){h=o[i]
m=h.a
l=t.p0(m)
l=l==null?null:l.c
if(l==null)l=m
k=t.p0(m)
k=k==null?null:k.b
if(k==null)k=m
j=h.d
g=j===1?"play":"plays"
m=t.p0(m)
m=m==null?null:m.f
q.push(new K.eB(l+" \xb7 Art. "+h.b,k+" \xb7 "+j+" "+g,X.eB,m,new D.d2P(t,h)))}w=14
return C.b(D.dxB(r,"lei-seca-recentes",F.bj,"O que voc\xea ouviu por \xfaltimo na Lei Seca, salvo na conta.",F.dZ,q,"Nada ouvido ainda nesta fun\xe7\xe3o. Comece pelos principais c\xf3digos.","Recentes"),$async$mf)
case 14:w=7
break
case 11:r=t.c
r.toString
q=C.a([],x.Y)
for(o=s.b,n=o.length,i=0;i<o.length;o.length===n||(0,C.I)(o),++i){h=o[i]
m=h.a
l=t.p0(m[3])
l=l==null?null:l.c
if(l==null)l=m[3]
k=m[0]
j=t.p0(m[3])
j=j==null?null:j.b
if(j==null)j=m[3]
g=m[2]
f=m[1]
e=f===1?"ouvinte":"ouvintes"
m=t.p0(m[3])
m=m==null?null:m.f
q.push(new K.eB(l+" \xb7 Art. "+k,j+" \xb7 "+g+" plays de "+f+" "+e,As.qX,m,new D.d2Q(t,h)))}w=15
return C.b(D.dxB(r,"lei-seca-em-alta",F.bj,"Artigos mais ouvidos por todos os usu\xe1rios.",F.dS,q,"Nenhum play registrado ainda. O Em Alta nasce dos plays reais de todos os usu\xe1rios.","Em Alta"),$async$mf)
case 15:w=7
break
case 7:case 1:return C.j(u,v)}})
return C.k($async$mf,v)},
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l="lei-seca-audio",k="Buscar lei, sigla ou artigo com \xe1udio",j=F.b.q(n.r).toLowerCase(),i=j.length===0
if(i)w=A.csN
else{v=n.w
if(v.length===0)v=A.mt
u=C.a2(v).i("R<1>")
w=C.G(new C.R(v,new D.d34(j),u),u.i("J.E"))}v=n.f
u=A7.IR(A6.a3l(new D.d35(n),new D.d36(n),new D.d37(n),new D.d38(n)),n.d,n.e,k,"Busca s\xf3 da Lei Seca, resultado de artigo toca play",l,F.bj,Y.cT,"Ou\xe7a a lei seca artigo por artigo, principais c\xf3digos primeiro.","assets/images/lei-seca-painel.webp",n.gbzq(),m,!1,"Lei Seca","em \xe1udio")
if(!i){i=x.p
t=C.a([],i)
s=n.Q
if(s===!0)t.push(A.b6b)
if(J.cf(n.gade())){s=C.a([A.eqz,F.X],i)
for(r=J.aj(n.gade());r.t();){q=r.gC(r)
F.c.v(s,C.a([new D.aMW(q,new D.d39(n,q),m),F.X],i))}s.push(F.a7)
F.c.v(t,s)}if(w.length===0&&J.bD(n.gade()))t.push(A.dfG)
else for(s=w.length,p=0;p<w.length;w.length===s||(0,C.I)(w),++p)F.c.v(t,C.a([new D.aiq(w[p],m),F.X],i))
i=C.x(t,F.j,m,F.d,F.e,0,F.i)}else{i=C.a([],x.U)
for(p=0;p<10;++p){o=A.c9V[p]
t=n.gaEq().h(0,o.a)
if((t==null?0:t)>0)i.push(o)}i=C.a([new C.WJ(new D.d3a(n),m),F.bq,F.D0,F.bq,new C.HU(new D.d3b(n),new D.d3c(n,d),F.bj,n.gaEq(),i,m)],x.p)
if(n.x)i.push(A.de8)
else if(n.w.length===0)i.push(A.ddK)
i=C.x(i,F.n,m,F.d,F.e,0,F.i)}t=x.p
return C.bx(m,F.L,new C.aN(F.U,m,F.Z,F.v,C.a([C.bo(!0,m,C.a([u,new C.C(E.MM,i,m)],t),v,m,E.Mo,m,m,F.B,!1),Ak.H1(l,F.bj,320,new D.d3d(n),m,k,v)],t),m),m,m,m)}}
D.TA.prototype={
A(d){var w,v=null,u=C.ac(d,F.bt,x.w).w,t=C.Z(C.d(this.c,v,1,F.w,v,v,F.wu,v,v,v),1),s=this.d,r=s.length,q=r===1?"lei":"leis",p=x.p
q=C.a([C.M(C.a([new C.dL(new D.d6u(d),"Voltar",v),t,C.d(""+r+" "+q,v,v,v,v,v,O.f1,v,v,v)],p),F.j,v,F.d,F.e,0,v,v),F.z],p)
t=s.length
if(t===0)q.push(A.de3)
else for(w=0;w<s.length;s.length===t||(0,C.I)(s),++w)F.c.v(q,C.a([new D.aiq(s[w],v),F.X],p))
return C.bx(v,F.L,C.bo(!0,v,q,v,v,new C.O(16,u.r.b+8,16,28),v,v,F.B,!1),v,v,v)},
gaq(){return this.c}}
D.aiq.prototype={
A(d){var w,v=null,u=C.p(16),t=this.c,s=C.p(16),r=t.f,q=C.al(t.r,r,v,v,v,26),p=C.d(t.b,v,v,v,v,v,U.IG,v,v,v),o=C.d(t.d,v,v,v,v,v,Ab.AP,v,v,v),n=x.p
r=C.a([C.d(t.c,v,v,v,v,v,C.ae(v,v,r,v,v,v,v,v,v,v,v,12,v,v,F.p,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),F.O,new B.ZN(t.e,v)],n)
w=t.x
if(w>0)F.c.v(r,C.a([F.O,C.d(""+w+" artigos",v,v,v,v,v,S.mP,v,v,v)],n))
r.push(F.O)
w=t.y
r.push(C.d(w>0?""+w+" com \xe1udio":"\xe1udio em produ\xe7\xe3o",v,v,v,v,v,S.mP,v,v,v))
return C.aX(!1,F.H,!0,u,C.az(!1,s,!0,new C.C(F.bd,C.M(C.a([new C.aa(48,48,q,v),F.V,C.Z(C.x(C.a([p,F.aF,o,F.aa,C.M(r,F.j,v,F.d,F.e,0,v,v)],n),F.n,v,F.d,F.e,0,F.i),1),V.id],n),F.j,v,F.d,F.e,0,v,v),v),v,!0,v,v,v,v,new C.z("lei-seca-audio-lei-"+t.a,x.O),v,v,v,v,v,v,new D.ciJ(this,d),v,v,v,v,v,v,v),F.h,F.y,0,v,v,v,v,v,F.S)}}
D.aMW.prototype={
A(d){var w="epigrafe",v=null,u=this.c,t=J.P(u),s=t.h(u,"vade_mecum_leis"),r=x.f.b(s)?D.jT(J.w(s,"nome")):"",q=D.jT(t.h(u,"numero"))
u=D.jT(t.h(u,w)).length!==0?D.jT(t.h(u,w)):D.jT(t.h(u,"texto"))
return L.oz(56,v,v,!1,F.bj,!0,v,v,v,this.d,v,v,u,"Art. "+q+" \xb7 "+r,v)}}
D.Sp.prototype={
K(){return new D.ahk(new C.ci(F.aQ,$.aD()),C.kf(!0,null,!0,!0,null,null,!1),C.a([],x.o),C.au(x.N))}}
D.ahk.prototype={
ga2w(){var w=this.as
return w==null?this.as=C.H(x.N,x.F):w},
a2(){var w,v=this
v.a7()
w=v.a.e
if(w!=null){w=C.n(w)
v.r=w
v.d.sd1(0,w)}v.a.d.af(0,v.gaEp())
$.cE().af(0,v.gavB())
v.ay=!0
v.GL()
v.I_()},
GL(){var w=0,v=C.l(x.H),u,t=this,s,r
var $async$GL=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:w=3
return C.b(B.HW("lei-seca"),$async$GL)
case 3:r=e
if(t.c!=null)t.l(new D.c9Y(t,r))
w=4
return C.b(D.b_K(r),$async$GL)
case 4:w=5
return C.b(D.dGh(t.a.c.a),$async$GL)
case 5:s=e
if(t.c==null){w=1
break}t.l(new D.c9Z(t,s))
case 1:return C.j(u,v)}})
return C.k($async$GL,v)},
Qf(d){return this.bbj(d)},
bbj(d){var w=0,v=C.l(x.H),u=this,t,s,r,q
var $async$Qf=C.h(function(e,f){if(e===1)return C.i(f,v)
for(;;)switch(w){case 0:t=d.a
s="Art. "+t
w=2
return C.b(B.As("lei-seca",u.a.c.a+"-"+s,u.z),$async$Qf)
case 2:r=f
q=u.a.c.a
w=3
return C.b(D.dIV(q,t,r.k(0,q+"-"+s)),$async$Qf)
case 3:if(u.c!=null)u.l(new D.c9V(u,r))
return C.j(null,v)}})
return C.k($async$Qf,v)},
p(){var w,v=this
v.aIR(!0)
w=v.ay
if(w===!0)$.cE().W(0,v.gavB())
v.a.d.W(0,v.gaEp())
w=v.d
w.a1$=$.aD()
w.Y$=0
v.e.p()
v.a5()},
bzs(){var w,v,u=this,t=u.a.d
if(t.f.length===0)return
t=t.gbk(t).at
t.toString
w=u.a.d
w=w.gbk(w).Q
w.toString
if(t>w-600){v=u.gaEr().length
if(u.w<v)u.l(new D.c9X(u,v))}},
I_(){return this.bgV()},
bgV(){var w=0,v=C.l(x.H),u,t=this,s,r,q,p
var $async$I_=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:q={}
t.l(new D.ca_(t))
s=t.a.c
w=3
return C.b(D.aZt(s.b,s.a),$async$I_)
case 3:r=e
q.a=r
w=J.bD(r)?4:5
break
case 4:s=t.a.c
p=q
w=6
return C.b(C.Mp(s.b,s.a,""),$async$I_)
case 6:p.a=e
case 5:if(t.c==null){w=1
break}t.l(new D.ca0(q,t))
case 1:return C.j(u,v)}})
return C.k($async$I_,v)},
bjS(d){var w=this.ga2w().h(0,d.a)
w=w==null?null:w.w
return w===!0},
gaEr(){var w,v,u,t=this,s=D.aYU(t.r),r=t.a.e
if(r!=null&&s===C.n(r)){w=t.f
v=C.a2(w).i("R<1>")
w=C.G(new C.R(w,new D.ca5(r),v),v.i("J.E"))
return w}w=t.f
if(s.length===0){w=C.G(w,x.G)
u=w}else{v=C.a2(w).i("R<1>")
u=C.G(new C.R(w,new D.ca6(s),v),v.i("J.E"))}w=t.Q
switch(w==null?"todos":w){case"concluidos":w=C.a2(u).i("R<1>")
w=C.G(new C.R(u,t.gayU(),w),w.i("J.E"))
break
case"favoritos":w=C.a2(u).i("R<1>")
w=C.G(new C.R(u,new D.ca7(t),w),w.i("J.E"))
break
default:w=u
break}return w},
bc2(){var w,v,u,t,s,r,q,p=this,o=$.cE(),n=o.gf0(),m=p.a.c.a,l="lei-seca-"+m+"-artigo-"
if(n==null||!F.b.O(n.a,l))return
w=n.a
v=F.b.aA(w,l.length)
u=p.at
if(u!==w){p.at=w
p.ax=null
if(u!=null)D.b_B(m,v)}t=F.m.ah(o.as.a,1000)/1000
o=o.at
o=o==null?null:F.m.ah(o.a,1000)
s=(o==null?0:o)/1000
if(s<=0)return
r=p.ga2w().h(0,v)
o=r==null?null:r.w
q=o===!0||t>=s*0.95||s-t<=5
if(p.c!=null)p.l(new D.c9W(p,v,r,t,s,q))
p.bLt()},
aIR(d){var w,v,u,t,s,r=$.cE(),q=r.gf0(),p=this.a.c.a,o="lei-seca-"+p+"-artigo-"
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
D.dMw(F.b.aA(q.a,o.length),u,w,p)},
bLt(){return this.aIR(!1)},
Sf(d){return this.bPJ(d)},
bPJ(d){var w=0,v=C.l(x.H),u=this,t,s
var $async$Sf=C.h(function(e,f){if(e===1)return C.i(f,v)
for(;;)switch(w){case 0:s=u.a.c
u.at="lei-seca-"+s.a+"-artigo-"+d.a
t=u.c
t.toString
w=2
return C.b(D.b_R(t,d,s),$async$Sf)
case 2:return C.j(null,v)}})
return C.k($async$Sf,v)},
bzp(d){var w=null,v=this.c
v.toString
C.dp(Z.oK,w,new D.c9U(this,d),w,v,!0,!0,!0,Q.dH,w,w,!1,!1,x.H)},
A(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.a.c,i=l.f,h=i.length,g=new C.R(i,l.gayU(),C.a2(i).i("R<1>")).gD(0)
i=l.f
w=new C.R(i,new D.caa(j),C.a2(i).i("R<1>")).gD(0)
i=h===0
v=i?0:g/h
u=l.a.d
t=C.aR(C.r(k,k,F.h,k,k,new C.u(T.ex,k,k,C.p(999),k,k,F.k),k,5,k,k,k,k,k,44),k,k,k)
s=""+h
r=""+g
q=x.p
p=j.a
o=x.O
n=C.M(C.a([C.Z(C.x(C.a([C.d(j.b,k,k,k,k,k,Ap.IK,k,k,k),F.cx,C.d(s+" artigos \xb7 "+w+" com \xe1udio \xb7 "+r+" conclu\xeddos",k,k,k,k,k,O.f1,k,k,k)],q),F.n,k,F.d,F.e,0,F.i),1),C.b5(k,F.jE,k,k,Ag.eb,k,new C.z("fechar-folha-artigos-"+p,o),new D.cab(d),k,k,k,"Fechar",k)],q),F.j,k,F.d,F.e,0,k,k)
s=i?"Carregando os artigos desta lei":r+" de "+s+" artigos conclu\xeddos"
r=j.f
i=i?k:F.l.ab(v*100)
s=A9.PP(new C.z("progresso-folha-lei-seca-"+p,o),k,r,v,k,k,i,k,F.ms,s)
i=L.tT(new C.z("lei-seca-audio-busca-"+p,o),k,l.d,r,"Buscar artigo em "+j.c,l.e,new D.cac(l),k)
m=l.Q
if(m==null)m="todos"
return C.cg(!0,P.nN(k,u,k,k,C.a([new P.da(new C.C(A.b33,C.x(C.a([t,F.a7,n,F.z,s,F.a7,i,F.z,new C.h5(new A3.HY(m,r,new D.cad(l),A4.G3,"folha-lei-seca",k),new C.z("alternancia-folha-lei-seca-"+p,o)),F.a7],q),F.n,k,F.d,F.e,0,F.i),k),k),l.bzu()],q)),F.W,!1)},
bzu(){var w,v,u,t=this,s=null
if(t.x)return new C.ip(E.uv,new P.da(new L.qo(8,new C.z("lei-seca-esqueleto-artigos-"+t.a.c.a,x.O)),s),s)
if(t.y)return W.Zl(C.aR(C.x(C.a([F.Ex,F.z,A.ecS,F.a7,C.cp(F.cP,s,t.gbzt(),s)],x.p),F.j,s,F.d,F.E,0,F.i),s,s,s),!1)
w=t.gaEr()
if(w.length===0){v=t.Q
switch(v==null?"todos":v){case"concluidos":v="Nenhum artigo conclu\xeddo ainda nesta lei. Ou\xe7a at\xe9 o fim e ele aparece aqui."
break
case"favoritos":v="Nenhum favorito ainda. Toque no marcador de um artigo para ele aparecer aqui."
break
default:v="Nenhum artigo encontrado nesta lei."
break}return W.Zl(C.aR(new C.C(F.c9,C.d(v,s,s,s,s,s,F.bM,F.I,s,s),s),s,s,s),!1)}u=C.c3(w,0,C.cw(t.w,"count",x.S),C.a2(w).c).bp(0)
return new C.ip(E.uv,A0.JM(new D.ca3(t,u),u.length,s,new D.ca4()),s)}}
D.Tm.prototype={
K(){return new D.aTY(new C.ci(F.aQ,$.aD()))},
gaq(){return this.d}}
D.aTY.prototype={
p(){var w=this.d
w.a1$=$.aD()
w.Y$=0
this.a5()},
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=D.eaq(F.b.q(n.e)),k=n.a
if(l.length===0)w=k.w
else{k=k.w
v=C.a2(k).i("R<1>")
w=C.G(new C.R(k,new D.cJ7(l),v),v.i("J.E"))}k=n.a
v=k.c
u=x.O
t=x.p
k=C.a([new C.dL(new D.cJ8(d),"Voltar",new C.z("voltar-tela-atalho-"+v,u)),F.V,C.al(k.f,k.r,m,m,m,28),F.ad,C.Z(C.d(k.d,m,1,F.w,m,m,F.k2,m,m,m),1)],t)
s=n.a.w.length
if(s!==0)k.push(C.d(""+w.length+" de "+s,m,m,m,m,m,E.TT,m,m,m))
k=C.M(k,F.j,m,F.d,F.e,0,m,m)
s=n.a
r=C.d(s.e,m,m,m,m,m,Ac.AA,m,m,m)
q=s.c
p=s.d
o=n.e.length===0?m:C.b5(m,m,m,m,Am.EE,m,new C.z("limpar-busca-tela-atalho-"+q,u),new D.cIR(n),m,m,m,"Limpar busca",m)
q=C.cT(m,F.t,!1,m,!0,F.v,m,C.cX(),n.d,m,m,m,m,m,2,C.eb(m,new C.cb(4,C.p(16),F.A),m,m,m,m,m,m,!0,new C.cb(4,C.p(16),F.A),m,m,m,m,m,F.y,!0,m,m,m,m,new C.cb(4,C.p(16),new C.as(s.r,1,F.D,-1)),m,m,m,m,m,m,m,m,F.bM,"Buscar em "+p,m,m,m,m,m,m,m,m,m,m,!0,!0,!1,m,Al.ON,m,m,m,m,m,m,o,m,m,m,m,m,m),F.G,!0,m,m,!0,m,!1,m,F.aI,m,m,m,new C.z("busca-tela-atalho-"+q,u),m,m,m,m,m,1,m,m,!1,"\u2022",m,new D.cIS(n),m,m,m,!1,m,m,!1,m,!0,m,F.ak,m,m,m,m,m,m,m,m,m,m,m,F.bz,!0,F.ag,m,F.aP,m,F.k_,m,m)
s=w.length
if(s===0){s=n.a
if(s.w.length===0){s=s.x
if(s.length===0)s="Nada aqui ainda."}else s='Nada encontrado para "'+F.b.q(n.e)+'" em '+s.d+". Limpe a busca para ver tudo."
s=new C.C(M.yg,C.d(s,m,m,m,m,m,A5.IN,F.I,m,m),m)}else s=C.j2(!0,m,m,new D.cIT(n,w),s,m,m,m,M.yf,m,m,F.B)
return C.bx(m,F.L,C.cg(!0,C.aR(new C.b4(F.j4,C.x(C.a([new C.C(M.uw,k,m),new C.C(M.uy,r,m),new C.C(M.ux,q,m),C.Z(s,1)],t),F.n,m,F.d,F.e,0,F.i),m),m,m,m),F.W,!0),m,m,new C.z("tela-atalho-aprenda-audio-"+v,u))}}
D.vR.prototype={
gwh(){var w=this.r
if(w<=0)w=this.w?1:0
else w=F.l.U(this.f/w,0,1)
return w}}
D.Wl.prototype={
gc0l(){var w,v,u,t,s=C.au(x.N)
for(w=this.a,v=w.length,u=0;u<w.length;w.length===v||(0,C.I)(w),++u){t=w[u]
if(t.c)s.E(0,t.a+"-Art. "+t.b)}return s},
gaa_(){var w,v,u,t,s=C.a([],x.u)
for(w=this.a,v=w.length,u=0;u<w.length;w.length===v||(0,C.I)(w),++u){t=w[u]
if(t.e!=null&&t.d>0)s.push(t)}return s},
gcaV(){return F.c.ca(this.a,0,new D.bd4())},
gaTk(){var w=this.gaa_()
return new C.ab(w,new D.bd3(),C.a2(w).i("ab<1,c>")).dd(0).a}}
D.Hg.prototype={}
var z=a.updateTypes(["A(jK)","A(pd)","o(jK,jK)","TA(D)","~()","pd(+(pd,A))","o(pd,pd)","~(c)","o(o,jK)","jK()","Sp(D,iB)","a9<~>()","oy(D,o)","Tm(D)","A(eB)","o(o,vR)","c(vR)"])
D.dFg.prototype={
$1(d){return C.bR(d,x.N,x.z)},
$S:45}
D.dEr.prototype={
$1(d){var w=C.S("^\\d+",!0,!1,!1,!1).bo(d)
w=w==null?null:w.b[0]
w=C.b8(w==null?"":w,null)
return w==null?0:w},
$S:88}
D.dEs.prototype={
$1(d){return F.b.cI(d,C.S("^\\d+",!0,!1,!1,!1),"")},
$S:7}
D.dEp.prototype={
$1(d){return d.a},
$S:z+5}
D.dEq.prototype={
$2(d,e){var w=this.a,v=d.a,u=e.a,t=J.qd(w.$1(v),w.$1(u))
if(t!==0)w=t
else{w=this.b
u=J.qd(w.$1(v),w.$1(u))
w=u}return w},
$S:z+6}
D.d3e.prototype={
$1(d){var w=this.a
if(w.c!=null)w.Y8()},
$S:5}
D.d2Z.prototype={
$0(){var w=this.a,v=this.b,u=C.N(v).i("bp<2>")
v=C.G(new C.bp(v,u),u.i("J.E"))
w.w=v
w.x=!1},
$S:0}
D.d30.prototype={
$1(d){var w=d.a,v=A.QJ.h(0,w)
w=v==null?w:v
return w===this.a},
$S:z+0}
D.d3_.prototype={
$1(d){return d.w===this.a},
$S:z+0}
D.d2V.prototype={
$0(){return this.a.r=this.b},
$S:0}
D.d2W.prototype={
$0(){var w=this.a
w.z=F.bl
w.Q=!1},
$S:0}
D.d2X.prototype={
$0(){return this.a.Q=!0},
$S:0}
D.d2Y.prototype={
$0(){var w=0,v=C.l(x.H),u,t=this,s,r,q
var $async$$0=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:s=t.b
w=3
return C.b(D.dFb(s),$async$$0)
case 3:r=e
q=t.a
if(q.c==null||q.r!==s){w=1
break}q.l(new D.d2U(q,r))
case 1:return C.j(u,v)}})
return C.k($async$$0,v)},
$S:2}
D.d2U.prototype={
$0(){var w=this.a
w.z=this.b
w.Q=!1},
$S:0}
D.d2R.prototype={
$1(d){return d.w===this.a},
$S:z+0}
D.d2S.prototype={
$2(d,e){var w=F.m.ac(e.e,d.e)
return w!==0?w:F.b.ac(d.b,e.b)},
$S:z+2}
D.d2T.prototype={
$1(d){return new D.TA(this.a,this.b,null)},
$S:z+3}
D.d2K.prototype={
$2(d,e){return d+e.y},
$S:z+8}
D.d2L.prototype={
$0(){return this.a.mf("recentes")},
$S:0}
D.d2M.prototype={
$0(){return this.a.mf("favoritos")},
$S:0}
D.d2N.prototype={
$0(){var w=this.a,v=F.c.eD(w.gaH6(),new D.d2I(),new D.d2J())
w=w.c
w.toString
return D.a3g(w,null,v)},
$S:0}
D.d2I.prototype={
$1(d){return d.a==="cp"},
$S:z+0}
D.d2J.prototype={
$0(){return A.a4n},
$S:z+9}
D.d2O.prototype={
$0(){var w=this.a,v=w.p0(F.c.gN(this.b.split("-Art. ")))
if(v!=null){w=w.c
w.toString
D.a3g(w,null,v)}},
$S:0}
D.d2P.prototype={
$0(){var w=this.a,v=w.p0(this.b.a)
if(v!=null){w=w.c
w.toString
D.a3g(w,null,v)}},
$S:0}
D.d2Q.prototype={
$0(){var w=this.a,v=w.p0(this.b.a[3])
if(v!=null){w=w.c
w.toString
D.a3g(w,null,v)}},
$S:0}
D.d34.prototype={
$1(d){var w=this.a
return F.b.k(d.b.toLowerCase(),w)||F.b.k(d.c.toLowerCase(),w)||F.b.k(d.d.toLowerCase(),w)||F.b.k(d.w.toLowerCase(),w)},
$S:z+0}
D.d36.prototype={
$0(){return this.a.mf("alta")},
$S:0}
D.d37.prototype={
$0(){return this.a.mf("favoritos")},
$S:0}
D.d38.prototype={
$0(){return this.a.mf("recentes")},
$S:0}
D.d35.prototype={
$0(){return this.a.mf("desempenho")},
$S:0}
D.d39.prototype={
$0(){return this.a.a3W(this.b)},
$S:0}
D.d3a.prototype={
$1(d){var w=this.a,v=w.gaH6(),u=new C.R(v,new D.d33(d),C.a2(v).i("R<1>"))
if(!u.gad(0)){v=u.gN(0)
w=w.c
w.toString
D.a3g(w,null,v)}},
$S:395}
D.d33.prototype={
$1(d){return d.c===this.a.a},
$S:z+0}
D.d3c.prototype={
$0(){return C.ad(this.b,!1).ai(C.bi(new D.d32(this.a),null,x.z))},
$S:0}
D.d32.prototype={
$1(d){var w=this.a.w
if(w.length===0)w=A.mt
w=C.G(w,x.k)
F.c.b9(w,new D.d31())
return new D.TA("Todas as leis",w,null)},
$S:z+3}
D.d31.prototype={
$2(d,e){var w=F.m.ac(e.e,d.e)
return w!==0?w:F.b.ac(d.b,e.b)},
$S:z+2}
D.d3b.prototype={
$1(d){return this.a.bzo(d.a)},
$S:206}
D.d3d.prototype={
$0(){var w=this.a
return Aj.zv(w.f,w.e)},
$S:0}
D.d6u.prototype={
$0(){return C.ad(this.a,!1).dc()},
$S:0}
D.ciJ.prototype={
$0(){return D.a3g(this.b,null,this.a.c)},
$S:0}
D.dBG.prototype={
$2(d,e){var w=this.a,v=w.a
return w.a=C.a6(v,d,e)},
$S:31}
D.dOa.prototype={
$0(){var w=0,v=C.l(x.a),u,t=this,s,r,q
var $async$$0=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:r=t.a
w=3
return C.b(D.aZz(t.b.a,r.a),$async$$0)
case 3:q=e
if(q==null){w=1
break}s=C.eP(D.dVu(C.a([q],x.t)))
if(s==null){w=1
break}t.c.bUI(D.e9z(r,s))
case 1:return C.j(u,v)}})
return C.k($async$$0,v)},
$S:27}
D.dDr.prototype={
$1(d){var w=this.a
return C.Dn(new D.dDq(w,this.b),null,!1,0.92,new C.z("folha-artigos-lei-seca-"+w.a,x.O),0.96,0.55)},
$S:126}
D.dDq.prototype={
$2(d,e){return new D.Sp(this.a,e,this.b,null)},
$S:z+10}
D.c9Y.prototype={
$0(){return this.a.z=this.b},
$S:0}
D.c9Z.prototype={
$0(){var w,v,u,t,s,r,q
for(w=J.aj(this.b),v=this.a,u=x.N,t=x.F;w.t();){s=w.gC(w)
r=v.as
if(r==null)r=v.as=C.H(u,t)
q=s.b
r.m(0,q,s)
if(s.c)v.z.E(0,s.a+"-Art. "+q)}},
$S:0}
D.c9V.prototype={
$0(){return this.a.z=this.b},
$S:0}
D.c9X.prototype={
$0(){var w=this.a
return w.w=F.m.U(w.w+50,0,this.b)},
$S:0}
D.ca_.prototype={
$0(){var w=this.a
w.x=!0
w.y=!1},
$S:0}
D.ca0.prototype={
$0(){var w=this.b,v=D.dVu(this.a.a)
w.f=v
w.x=!1
w.y=v.length===0
w.w=50},
$S:0}
D.ca5.prototype={
$1(d){var w=C.S("^\\d+",!0,!1,!1,!1).bo(F.b.q(d.a))
w=w==null?null:w.b[0]
return C.b8(w==null?"":w,null)===this.a},
$S:z+1}
D.ca6.prototype={
$1(d){var w=d.a,v=this.a
return F.b.k(D.aYU("Art. "+w),v)||F.b.k(D.aYU(w),v)||F.b.k(D.aYU(d.b),v)||F.b.k(D.aYU(d.c),v)},
$S:z+1}
D.ca7.prototype={
$1(d){var w=this.a
return w.z.k(0,w.a.c.a+"-"+("Art. "+d.a))},
$S:z+1}
D.c9W.prototype={
$0(){var w,v,u,t=this,s=t.a,r=s.ga2w(),q=t.b
s=s.a.c
w=t.c
v=w==null
u=v?null:w.c
w=v?null:w.d
if(w==null)w=1
r.m(0,q,new D.vR(s.a,q,u===!0,w,new C.aK(Date.now(),0,!1),t.d,t.e,t.f))},
$S:0}
D.c9U.prototype={
$1(d){var w=null,v=this.b,u="Art. "+v.a,t=this.a,s=x.p,r=C.a([C.aR(C.r(w,w,F.h,w,w,new C.u(T.ex,w,w,C.p(999),w,w,F.k),w,5,w,w,w,w,w,44),w,w,w),F.J,C.d(u+" \xb7 "+t.a.c.c,w,w,w,w,w,Ae.cI,w,w,w)],s),q=v.b
if(q.length!==0)F.c.v(r,C.a([F.aa,C.d(q,w,w,w,w,w,C.ae(w,w,t.a.c.f,w,w,w,w,w,w,w,w,12.5,w,w,F.p,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],s))
r.push(F.z)
r.push(new C.bO(1,F.al,C.dF(C.d(v.c,w,w,w,w,w,E.TZ,w,w,w),w,F.G,w,w,w,w,!1,F.B),w))
r.push(F.bK)
if(D.aZn(t.a.c,v)){q=t.a.c
F.c.v(r,C.a([A2.d_(A.bpa,new C.z("lei-seca-audio-ouvir-"+q.a+"-"+u,x.O),A.eln,new D.c9T(t,d,v),C.bN(q.f,w,w,w,w,F.f,w,F.rW,w,w,new C.bd(C.p(14),F.A),w,w,w)),F.z],s))}if(!D.aZn(t.a.c,v)){v=t.a.c.f.j(0.14)
u=C.p(14)
r.push(C.r(w,C.M(C.a([C.al(F.cY,t.a.c.f,w,w,w,20),F.ad,A.b74],s),F.j,w,F.d,F.e,0,w,w),F.h,w,w,new C.u(v,w,w,u,w,w,F.k),w,w,w,w,F.hO,w,w,w))}return C.cg(!0,new C.C(E.MS,C.x(r,F.n,w,F.d,F.E,0,F.i),w),F.W,!0)},
$S:46}
D.c9T.prototype={
$0(){var w=0,v=C.l(x.H),u=this
var $async$$0=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:C.ad(u.b,!1).bZ()
w=2
return C.b(u.a.Sf(u.c),$async$$0)
case 2:return C.j(null,v)}})
return C.k($async$$0,v)},
$S:2}
D.caa.prototype={
$1(d){return D.aZn(this.a,d)},
$S:z+1}
D.cab.prototype={
$0(){return C.ad(this.a,!1).dc()},
$S:0}
D.cac.prototype={
$1(d){var w=this.a
return w.l(new D.ca9(w,d))},
$S:3}
D.ca9.prototype={
$0(){var w=this.a
w.r=this.b
w.w=50},
$S:0}
D.cad.prototype={
$1(d){var w=this.a
return w.l(new D.ca8(w,d))},
$S:3}
D.ca8.prototype={
$0(){var w=this.a
w.Q=this.b
w.w=50},
$S:0}
D.ca4.prototype={
$2(d,e){return F.X},
$S:11}
D.ca3.prototype={
$2(d,e){var w,v,u,t,s,r,q=null,p=this.b[e],o=this.a,n=p.a,m=o.ga2w().h(0,n),l=m==null,k=l?q:m.w,j=k===!0
if(!j){k=l?q:m.d
if((k==null?0:k)<=0){l=l?q:m.f
l=(l==null?0:l)>0
w=l}else w=!0}else w=!1
v=D.aZn(o.a.c,p)
if(j)u="Conclu\xeddo"
else if(w){l="Escutando, "+F.l.ab(m.gwh()*100)+" por cento"
u=l}else{l=v?"N\xe3o escutado, toque para ouvir":"\xc1udio em produ\xe7\xe3o"
u=l}l=o.a.c
k="Art. "+n
t=C.a([],x.s)
s=p.b
if(s.length!==0)t.push(s)
t.push(u)
t.push(B.b_E(o.a.c.e).a)
s=p.c
if(s.length!==0)t.push(s)
t=F.c.a3(t," \xb7 ")
s=o.a.c
r=w&&m.gwh()>0?m.gwh():q
return L.oz(56,q,new C.z("lei-seca-audio-artigo-"+l.a+"-"+n,x.O),j,s.f,v,o.z.k(0,o.a.c.a+"-"+k),q,new D.ca1(o,p),new D.ca2(o,v,p),r,q,t,k,q)},
$S:z+12}
D.ca2.prototype={
$0(){var w=this.a,v=this.c
return this.b?w.Sf(v):w.bzp(v)},
$S:0}
D.ca1.prototype={
$0(){return this.a.Qf(this.b)},
$S:0}
D.dxG.prototype={
$1(d){var w=this
return new D.Tm(w.a,w.b,w.c,w.d,w.e,w.f,w.r,null)},
$S:z+13}
D.cJ7.prototype={
$1(d){return F.b.k(D.eaq(d.a+" "+d.b),this.a)},
$S:z+14}
D.cJ8.prototype={
$0(){return C.ad(this.a,!1).dc()},
$S:0}
D.cIS.prototype={
$1(d){var w=this.a
return w.l(new D.cIJ(w,d))},
$S:3}
D.cIJ.prototype={
$0(){return this.a.e=this.b},
$S:0}
D.cIR.prototype={
$0(){var w=this.a
w.d.cb(0,F.bG)
w.l(new D.cIK(w))},
$S:0}
D.cIK.prototype={
$0(){return this.a.e=""},
$S:0}
D.cIT.prototype={
$2(d,e){var w,v=null,u=this.b[e],t=C.p(16),s=C.p(16),r=u.e==null,q=r?v:new D.cII(d,u),p=u.d
if(p==null)p=this.a.a.r
w=x.p
w=C.a([C.al(u.c,p,v,v,v,26),F.V,C.Z(C.x(C.a([C.d(u.a,v,v,v,v,v,Aq.t5,v,v,v),F.aF,C.d(u.b,v,v,v,v,v,Ah.TI,v,v,v)],w),F.n,v,F.d,F.e,0,F.i),1)],w)
if(!r)w.push(V.id)
return new C.C(F.bk,C.aX(!1,F.H,!0,t,C.az(!1,s,!0,new C.C(F.bd,C.M(w,F.j,v,F.d,F.e,0,v,v),v),v,!0,v,v,v,v,v,v,v,v,v,v,v,q,v,v,v,v,v,v,v),F.h,F.y,0,v,v,v,v,v,F.S),v)},
$S:90}
D.cII.prototype={
$0(){C.ad(this.a,!1).bZ()
this.b.e.$0()},
$S:0}
D.bd4.prototype={
$2(d,e){return d+e.d},
$S:z+15}
D.bd3.prototype={
$1(d){return d.a},
$S:z+16};(function installTearOffs(){var w=a._instance_1u,v=a._instance_0u
w(D.amv.prototype,"gbzq","bzr",7)
var u
v(u=D.ahk.prototype,"gaEp","bzs",4)
v(u,"gbzt","I_",11)
w(u,"gayU","bjS",1)
v(u,"gavB","bc2",4)})();(function inheritance(){var w=a.inheritMany
w(C.bY,[D.dFg,D.dEr,D.dEs,D.dEp,D.d3e,D.d30,D.d3_,D.d2R,D.d2T,D.d2I,D.d34,D.d3a,D.d33,D.d32,D.d3b,D.dDr,D.ca5,D.ca6,D.ca7,D.c9U,D.caa,D.cac,D.cad,D.dxG,D.cJ7,D.cIS,D.bd3])
w(C.Q,[D.jK,D.pd,D.vR,D.Wl,D.Hg])
w(C.cK,[D.dEq,D.d2S,D.d2K,D.d31,D.dBG,D.dDq,D.ca4,D.ca3,D.cIT,D.bd4])
w(C.X,[D.Ku,D.Sp,D.Tm])
w(C.a7,[D.amv,D.ahk,D.aTY])
w(C.ck,[D.d2Z,D.d2V,D.d2W,D.d2X,D.d2Y,D.d2U,D.d2L,D.d2M,D.d2N,D.d2J,D.d2O,D.d2P,D.d2Q,D.d36,D.d37,D.d38,D.d35,D.d39,D.d3c,D.d3d,D.d6u,D.ciJ,D.dOa,D.c9Y,D.c9Z,D.c9V,D.c9X,D.ca_,D.ca0,D.c9W,D.c9T,D.cab,D.ca9,D.ca8,D.ca2,D.ca1,D.cJ8,D.cIJ,D.cIR,D.cIK,D.cII])
w(C.a_,[D.TA,D.aiq,D.aMW])})()
C.bF(b.typeUniverse,JSON.parse('{"TA":{"a_":[],"m":[]},"Sp":{"X":[],"m":[]},"Tm":{"X":[],"m":[]},"Ku":{"X":[],"m":[]},"amv":{"a7":["Ku"]},"aiq":{"a_":[],"m":[]},"aMW":{"a_":[],"m":[]},"ahk":{"a7":["Sp"]},"aTY":{"a7":["Tm"]}}'))
var y={r:"Agora ensine de volta, como se explicasse para um amigo.",g:"Agora pause na sua cabe\xe7a e responda sem olhar.",O:"Compare os dois lados para nunca confundir.",N:"Cuidado com as trocas que a prova adora fazer.",n:"Duas perguntas, nessa ordem, resolvem o artigo inteiro.",W:"Leia comigo o texto da lei, palavra por palavra.",i:"Na pr\xf3xima, a gente continua a partir daqui.",L:"N\xe3o h\xe1 crime sem lei anterior que o defina.",p:"Quando cair um caso, percorra este caminho comigo.",e:"Se a resposta for sim, fa\xe7a a segunda pergunta.",q:"Se voc\xea acertou as tr\xeas, o artigo j\xe1 \xe9 seu.",k:"Se voc\xea consegue explicar assim, sem ler, voc\xea aprendeu de verdade.",I:"Vamos resolver um exemplo, passo a passo.",z:"slug,artigo,favorito,plays,ultimo_play_em,posicao_segundos,duracao_segundos,concluido"}
var x=(function rtii(){var w=C.K
return{G:w("pd"),M:w("c5<c>"),b:w("Wl"),V:w("dx<o,oY>"),F:w("vR"),o:w("q<pd>"),v:w("q<j0>"),I:w("q<T>"),U:w("q<ju>"),Y:w("q<eB>"),u:w("q<vR>"),m:w("q<jK>"),E:w("q<L<c>>"),t:w("q<V<c,@>>"),W:w("q<+artigo,ouvintes,plays,slug(c,o,o,c)>"),s:w("q<c>"),R:w("q<i0>"),p:w("q<m>"),k:w("jK"),x:w("L<vR>"),D:w("L<V<c,@>>"),j:w("L<@>"),P:w("V<c,@>"),f:w("V<@,@>"),w:w("d5"),a:w("bH"),K:w("Q"),q:w("+(pd,A)"),N:w("c"),X:w("oY"),O:w("z<c>"),y:w("A"),z:w("@"),S:w("o"),g:w("L<@>?"),h:w("V<c,@>?"),H:w("~")}})();(function constants(){var w=a.makeConstList
A.b33=new C.O(16,10,16,0)
A.fc4=new C.z("lei-seca-esqueleto-busca-artigos",x.O)
A.b6b=new L.qo(4,A.fc4)
A.FC=w([],x.u)
A.PU=w([],x.W)
A.b6f=new D.Wl(A.FC,A.PU,!0)
A.b6g=new D.Wl(A.FC,A.PU,!1)
A.ea_=new C.E("Audioaula deste artigo em produ\xe7\xe3o. Ela aparece aqui assim que o \xe1udio ficar pronto.",null,Ad.awQ,null,null,null,null,null,null,null,null)
A.b74=new C.aO(1,F.P,A.ea_,null)
A.bpa=new C.a4(An.mi,null,null,null,null,null)
A.a4n=new D.jK("cp","C\xf3digo Penal","CP","Crimes e penas, Decreto-Lei n\xba 2.848/1940",3,F.cu,F.cd,"C\xf3digos",0,429)
A.c9V=w([F.a4b,F.a48,F.a4c,F.a46,F.a4a,F.a4d,F.a4e,F.a49,F.a47,Aa.a4f],x.U)
A.csN=w([],x.m)
A.cv6=w(["cf88","cpc","cc","clt","cp","cpp","ctn","cdc"],x.s)
A.bQd=new D.jK("cf88","Constitui\xe7\xe3o Federal","CF/88","A lei maior, direitos e garantias fundamentais",3,F.bW,F.e9,"C\xf3digos",0,3)
A.bQb=new D.jK("cpc","C\xf3digo de Processo Civil","CPC","O processo civil do come\xe7o ao fim",3,Av.cp,F.bU,"C\xf3digos",0,3)
A.bQg=new D.jK("cpp","C\xf3digo de Processo Penal","CPP","Inqu\xe9rito, a\xe7\xe3o penal e julgamento",3,F.f6,F.c1,"C\xf3digos",0,3)
A.bQh=new D.jK("cc","C\xf3digo Civil","CC","Contratos, fam\xedlia, bens e obriga\xe7\xf5es",2,F.ai,A_.r9,"C\xf3digos",0,3)
A.bQf=new D.jK("clt","CLT","CLT","Consolida\xe7\xe3o das Leis do Trabalho",2,Af.bB,F.ia,"C\xf3digos",0,3)
A.bQj=new D.jK("cdc","C\xf3digo de Defesa do Consumidor","CDC","Direitos de quem compra e deveres de quem vende",2,F.nb,A1.Ot,"C\xf3digos",0,3)
A.bQc=new D.jK("ctn","C\xf3digo Tribut\xe1rio Nacional","CTN","Impostos, taxas e contribui\xe7\xf5es",2,Ao.i3,A8.p2,"C\xf3digos",0,3)
A.bQi=new D.jK("eoab","Estatuto da OAB","EOAB","A lei da advocacia, Lei n\xba 8.906/1994",2,F.o,F.ck,"OAB",0,0)
A.bQe=new D.jK("eca","Estatuto da Crian\xe7a e do Adolescente","ECA","Prote\xe7\xe3o integral de crian\xe7as e adolescentes",1,F.qj,F.Ee,"Estatutos",0,0)
A.mt=w([A.bQd,A.a4n,A.bQb,A.bQg,A.bQh,A.bQf,A.bQj,A.bQc,A.bQi,A.bQe],x.m)
A.cHU=w(["C\xf3digos","Estatutos","Leis Penais","OAB","Ordin\xe1rias","Complementares","Decretos","Decretos-Leis","Leis Especiais","Medidas Provis\xf3rias"],x.s)
A.d5i={cf:0,cf88:1,cc:2,cp:3,cpc:4,cpp:5,clt:6,cdc:7,ctn:8,ctb:9,ce:10,ca:11,cba:12,cbt:13,ccom:14,cdm:15,cpm:16,cppm:17,cflorestal:18,ccaca:19,cpesca:20,cpi:21,cdus:22}
A.akD=new C.a3(A.d5i,[3,3,3,429,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],C.K("a3<c,o>"))
A.d86={cf:0,"estatuto-oab":1,"estatuto-eca":2}
A.QJ=new C.a3(A.d86,["cf88","eoab","eca"],C.K("a3<c,c>"))
A.d8P={"Art. 1":0,"Art. 2":1,"Art. 3":2,"Art. 4":3,"Art. 5":4}
A.a1w=new B.T(0,0,0.64,"Abertura.",G.c0,null)
A.b9X=new B.T(0,0.64,5.09,"Pode algu\xe9m ser punido por algo que, quando fez, n\xe3o era crime?",G.aZ,null)
A.bh2=new B.T(0,5.09,7.99,"Hoje \xe9 o artigo primeiro do C\xf3digo Penal.",G.c0,null)
A.bi8=new B.T(0,7.99,11.46,"Ele \xe9 a porta de entrada de todo o Direito Penal.",E.u,null)
A.bco=new B.T(0,11.46,15.56,"E a resposta dele protege qualquer pessoa, inclusive voc\xea.",E.u,null)
A.bit=new B.T(1,15.56,17.2,"Uma cena da vida real.",G.aZ,null)
A.baX=new B.T(1,17.2,21.08,"Imagine que hoje voc\xea faz algo totalmente permitido.",E.u,null)
A.bia=new B.T(1,21.08,25.34,"Ningu\xe9m reclama, nenhuma lei pro\xedbe, a vida segue normal.",E.u,null)
A.bef=new B.T(1,25.34,29.14,"Um ano depois, surge uma lei nova proibindo aquilo.",E.u,null)
A.bjA=new B.T(1,29.14,31.38,"A\xed vem a pergunta que assusta.",E.u,null)
A.bas=new B.T(1,31.38,35.49,"Voc\xea pode ser punido pelo que fez antes da lei existir?",E.u,null)
A.bkR=new B.T(1,35.49,40.56,"Guarde essa cena, porque o artigo primeiro responde exatamente isso.",E.u,null)
A.bd5=new B.T(2,40.56,41.75,"Texto oficial.",G.aZ,null)
A.b9S=new B.T(2,41.75,45.83,y.W,I.je,null)
A.bjd=new B.T(2,45.83,49.48,y.L,I.je,null)
A.beH=new B.T(2,49.48,52.79,"N\xe3o h\xe1 pena sem pr\xe9via comina\xe7\xe3o legal.",E.u,null)
A.biw=new B.T(2,52.79,55,"S\xe3o s\xf3 duas frases curtas.",E.u,null)
A.bcy=new B.T(2,55,59.17,"Mas dentro delas moram duas prote\xe7\xf5es diferentes.",E.u,null)
A.b9H=new B.T(2,59.17,60.95,"Guarde tr\xeas palavras.",E.u,null)
A.bjy=new B.T(2,60.95,62.06,"Lei anterior.",G.ez,null)
A.bc4=new B.T(2,62.06,63.33,"Crime definido.",G.ez,null)
A.bed=new B.T(2,63.33,64.52,"Pena prevista.",G.ez,null)
A.bl0=new B.T(3,64.52,67.29,"A ideia central, em linguagem simples.",G.aZ,null)
A.baT=new B.T(3,67.29,70.21,"Em palavras bem simples, funciona assim.",E.u,null)
A.bkZ=new B.T(3,70.21,73.42,"Primeiro a lei avisa, depois ela pode punir.",E.u,null)
A.b9I=new B.T(3,73.42,78.39,"Ningu\xe9m pode ser surpreendido com um crime inventado depois do fato.",E.u,null)
A.bc7=new B.T(3,78.39,82.84,"E ningu\xe9m pode receber uma pena que n\xe3o estava escrita antes.",E.u,null)
A.bkE=new B.T(3,82.84,88.6,"\xc9 o Estado dizendo, com anteced\xeancia, o que \xe9 proibido e qual \xe9 a consequ\xeancia.",E.u,null)
A.bho=new B.T(3,88.6,92.4,"Sem esse aviso anterior, n\xe3o h\xe1 crime e n\xe3o h\xe1 pena.",E.u,null)
A.bh6=new B.T(4,92.4,94.4,"Uma analogia do dia a dia.",G.aZ,null)
A.bk8=new B.T(4,94.4,96.93,"Pense num jogo de futebol de rua.",E.u,null)
A.bkT=new B.T(4,96.93,100.93,"Antes da partida, combinam as regras com todo mundo.",E.u,null)
A.bfW=new B.T(4,100.93,105.77,"Vale gol de m\xe3o? Pode empurrar? Todo mundo sabe antes de jogar.",E.u,null)
A.bgJ=new B.T(4,105.77,109.53,"Seria injusto inventar uma regra no meio do jogo.",E.u,null)
A.bhC=new B.T(4,109.53,113.37,"E punir quem fez algo que, at\xe9 ali, era permitido.",E.u,null)
A.bbJ=new B.T(4,113.37,115.6,"Com a lei penal \xe9 igualzinho.",E.u,null)
A.bdS=new B.T(4,115.6,119.9,"A regra precisa existir e ser conhecida antes da jogada.",E.u,null)
A.bk5=new B.T(4,119.9,124.28,"Quem joga sem saber a regra n\xe3o pode ser expulso por ela.",E.u,null)
A.bjM=new B.T(5,124.28,126.45,"Desmontando as duas metades.",G.aZ,null)
A.bdk=new B.T(5,126.45,129.93,"Agora vamos separar as duas frases do artigo.",E.u,null)
A.bah=new B.T(5,129.93,132.41,"A primeira metade fala do crime.",E.u,null)
A.bhA=new B.T(5,132.41,135.74,y.L,E.u,null)
A.bku=new B.T(5,135.74,140.39,"Definir \xe9 descrever a conduta proibida, com todas as letras.",E.u,null)
A.bkB=new B.T(5,140.39,144.8,"Se a lei n\xe3o descreveu antes, aquela conduta n\xe3o \xe9 crime.",E.u,null)
A.bk4=new B.T(5,144.8,147.12,"A segunda metade fala da pena.",E.u,null)
A.biT=new B.T(5,147.12,150.14,"N\xe3o h\xe1 pena sem pr\xe9via comina\xe7\xe3o legal.",E.u,null)
A.bkj=new B.T(5,150.14,153.94,"Comina\xe7\xe3o \xe9 a pena escrita na lei, antes do fato.",E.u,null)
A.bcr=new B.T(5,153.94,158.5,"N\xe3o basta proibir, a lei tamb\xe9m precisa anunciar a puni\xe7\xe3o.",E.u,null)
A.ba0=new B.T(5,158.5,161.14,"Crime sem lei anterior n\xe3o existe.",E.u,null)
A.bg7=new B.T(5,161.14,164.08,"Pena sem previs\xe3o anterior tamb\xe9m n\xe3o.",E.u,null)
A.bcH=new B.T(6,164.08,165.82,"Os termos, um por um.",G.aZ,null)
A.biF=new B.T(6,165.82,168.81,"Vamos traduzir as palavras dif\xedceis.",E.u,null)
A.bfS=new B.T(6,168.81,173.37,"Anterior quer dizer que a lei j\xe1 existia antes do fato.",E.u,null)
A.biN=new B.T(6,173.37,177.6,"Definir \xe9 dizer exatamente qual conduta \xe9 proibida.",E.u,null)
A.bg1=new B.T(6,177.6,181.67,"Comina\xe7\xe3o legal \xe9 a pena prevista na pr\xf3pria lei.",E.u,null)
A.bhT=new B.T(6,181.67,185.57,"Pr\xe9via \xe9 antes, com anteced\xeancia, sem surpresa.",E.u,null)
A.bil=new B.T(6,185.57,189.46,"E fato \xe9 aquilo que a pessoa fez no mundo real.",E.u,null)
A.bjl=new B.T(6,189.46,195.52,"Juntando tudo, a lei avisa a conduta e a pena, antes de qualquer puni\xe7\xe3o.",E.u,null)
A.bgc=new B.T(7,195.52,197.97,"O caminho de decis\xe3o, sim ou n\xe3o.",G.aZ,null)
A.bb6=new B.T(7,197.97,201.68,y.p,E.u,null)
A.b9V=new B.T(7,201.68,206.13,"Primeira pergunta, existia lei proibindo isso antes do fato?",E.u,null)
A.beB=new B.T(7,206.13,209.61,"Se a resposta for n\xe3o, pare aqui, n\xe3o h\xe1 crime.",E.u,null)
A.ba2=new B.T(7,209.61,213.1,y.e,E.u,null)
A.bdO=new B.T(7,213.1,216.37,"A pena j\xe1 estava escrita nessa lei anterior?",E.u,null)
A.bgo=new B.T(7,216.37,219.93,"Se a resposta for n\xe3o, n\xe3o h\xe1 pena para aplicar.",E.u,null)
A.baC=new B.T(7,219.93,224.6,"Se as duas respostas forem sim, a\xed sim pode haver crime e pena.",E.u,null)
A.bbi=new B.T(7,224.6,228.68,y.n,E.u,null)
A.beT=new B.T(8,228.68,230.45,"Comparando lado a lado.",G.aZ,null)
A.bbb=new B.T(8,230.45,233.77,y.O,E.u,null)
A.bdu=new B.T(8,233.77,239.1,"De um lado, o crime, que precisa de lei anterior definindo a conduta.",E.u,null)
A.b9Z=new B.T(8,239.1,243.88,"Do outro lado, a pena, que precisa de previs\xe3o legal anterior.",E.u,null)
A.bj8=new B.T(8,243.88,246.58,"Crime olha para o que a pessoa fez.",E.u,null)
A.bk_=new B.T(8,246.58,250.44,"Pena olha para a consequ\xeancia que ela pode sofrer.",E.u,null)
A.bab=new B.T(8,250.44,253.45,"Um protege contra a proibi\xe7\xe3o surpresa.",E.u,null)
A.bb5=new B.T(8,253.45,256.69,"O outro protege contra a puni\xe7\xe3o surpresa.",E.u,null)
A.bhJ=new B.T(8,256.69,261.4,"Os dois juntos formam a prote\xe7\xe3o completa do artigo primeiro.",E.u,null)
A.bds=new B.T(9,261.4,262.72,"Exemplo resolvido.",G.aZ,null)
A.bhO=new B.T(9,262.72,265.71,y.I,E.u,null)
A.bez=new B.T(9,265.71,269.15,"Em dois mil e vinte, uma conduta era permitida.",E.u,null)
A.bhi=new B.T(9,269.15,274.2,"Em dois mil e vinte e um, uma lei nova passou a proibir essa conduta.",E.u,null)
A.b9W=new B.T(9,274.2,278.36,"A pessoa fez a conduta em dois mil e vinte, antes da lei.",E.u,null)
A.bfz=new B.T(9,278.36,281.95,"Pergunta um, existia lei anterior proibindo? N\xe3o.",E.u,null)
A.b9U=new B.T(9,281.95,285.16,"Ent\xe3o n\xe3o h\xe1 crime, e a hist\xf3ria acaba aqui.",E.u,null)
A.biV=new B.T(9,285.16,287.07,"Agora o exemplo contr\xe1rio.",E.u,null)
A.bjL=new B.T(9,287.07,291.6,"A lei j\xe1 proibia e j\xe1 previa a pena desde dois mil e dezenove.",E.u,null)
A.bgf=new B.T(9,291.6,296.06,"A pessoa fez a conduta em dois mil e vinte, sabendo da regra.",E.u,null)
A.bg0=new B.T(9,296.06,298.77,"Pergunta um, sim. Pergunta dois, sim.",E.u,null)
A.bc6=new B.T(9,298.77,303.08,"Nesse caso, pode responder pelo crime e pela pena prevista.",E.u,null)
A.bjB=new B.T(10,303.08,304.64,"Pegadinhas de prova.",G.aZ,null)
A.bjh=new B.T(10,304.64,308.23,y.N,E.u,null)
A.bjV=new B.T(10,308.23,312.13,"Primeira pegadinha, trocar anterior por posterior.",E.u,null)
A.bcI=new B.T(10,312.13,317.35,"Lei posterior criando crime para fato antigo, isso o artigo pro\xedbe.",E.u,null)
A.biy=new B.T(10,317.35,322.35,"Segunda pegadinha, dizer que basta a conduta ser errada ou feia.",E.u,null)
A.bdz=new B.T(10,322.35,325.93,"Errado na moral n\xe3o \xe9 crime sem lei definindo.",E.u,null)
A.bcQ=new B.T(10,325.93,330.3,"Terceira pegadinha, esquecer a segunda metade do artigo.",E.u,null)
A.bht=new B.T(10,330.3,334.59,"Muita gente lembra do crime e esquece da pena prevista.",E.u,null)
A.bdl=new B.T(10,334.59,339.74,"Quarta pegadinha, achar que costume ou decis\xe3o de juiz cria crime.",E.u,null)
A.biP=new B.T(10,339.74,343.64,"Crime s\xf3 nasce de lei, escrita e anterior ao fato.",E.u,null)
A.bkU=new B.T(11,343.64,346.38,"Perguntas para responder de cabe\xe7a.",G.aZ,null)
A.bdA=new B.T(11,346.38,350.05,y.g,E.u,null)
A.bdd=new B.T(11,350.05,354.35,"Primeira pergunta, o que precisa existir antes do fato?",E.u,null)
A.b9G=new B.T(11,354.35,358.18,"Resposta, uma lei definindo a conduta como crime.",E.u,null)
A.bfv=new B.T(11,358.18,361.31,"Segunda pergunta, e para a pena existir?",E.u,null)
A.bbx=new B.T(11,361.31,365.92,"Resposta, a pena precisa estar prevista nessa lei anterior.",E.u,null)
A.biW=new B.T(11,365.92,370.92,"Terceira pergunta, conduta feia, mas sem lei proibindo, \xe9 crime?",E.u,null)
A.biu=new B.T(11,370.92,374.44,"Resposta, n\xe3o, sem lei anterior n\xe3o h\xe1 crime.",E.u,null)
A.bf0=new B.T(11,374.44,377.8,y.q,E.u,null)
A.bkJ=new B.T(12,377.8,379.58,"Onde as pessoas travam.",G.aZ,null)
A.bcA=new B.T(12,379.58,382.29,"Repare onde quase todo mundo trava.",E.u,null)
A.bge=new B.T(12,382.29,386.24,"Trava um, confundir lei anterior com lei mais nova.",E.u,null)
A.b9O=new B.T(12,386.24,390.97,"Conserto, anterior \xe9 antes do fato, sempre olhando para tr\xe1s.",E.u,null)
A.be1=new B.T(12,390.97,395.77,"Trava dois, achar que a pena pode ser inventada no julgamento.",E.u,null)
A.bgt=new B.T(12,395.77,399.95,"Conserto, a pena j\xe1 vem escrita na lei, antes de tudo.",E.u,null)
A.bgp=new B.T(12,399.95,404.37,"Trava tr\xeas, decorar a frase sem entender as duas metades.",E.u,null)
A.baR=new B.T(12,404.37,409.4,"Conserto, crime de um lado, pena do outro, cada um com seu aviso.",E.u,null)
A.bhK=new B.T(13,409.4,410.56,"Ensine de volta.",G.aZ,null)
A.beb=new B.T(13,410.56,414.6,y.r,E.u,null)
A.bbl=new B.T(13,414.6,418.93,"Diga com suas palavras, ningu\xe9m pode ser punido de surpresa.",E.u,null)
A.bdL=new B.T(13,418.93,422.61,"Primeiro a lei avisa o que \xe9 crime e qual \xe9 a pena.",E.u,null)
A.b9P=new B.T(13,422.61,426,"S\xf3 depois disso ela pode punir quem descumprir.",E.u,null)
A.bd1=new B.T(13,426,430.84,y.k,E.u,null)
A.bg4=new B.T(14,430.84,431.84,"Para guardar.",G.aZ,null)
A.bjI=new B.T(14,431.84,434.75,"Para guardar, repita a f\xf3rmula comigo.",G.c0,null)
A.be8=new B.T(14,434.75,437.74,"Lei anterior definindo, crime poss\xedvel.",G.c0,null)
A.bcS=new B.T(14,437.74,440.66,"Pena prevista antes, puni\xe7\xe3o poss\xedvel.",G.c0,null)
A.bbu=new B.T(14,440.66,443.8,"Sem aviso anterior, sem crime e sem pena.",G.c0,null)
A.bfa=new B.T(14,443.8,446.72,"Primeiro a lei avisa, depois ela pune.",G.c0,null)
A.bdV=new B.T(14,446.72,449.86,"Esse \xe9 o artigo primeiro do C\xf3digo Penal.",G.c0,null)
A.bbh=new B.T(14,449.86,453.26,y.i,G.c0,null)
A.cNX=w([A.a1w,A.b9X,A.bh2,A.bi8,A.bco,A.bit,A.baX,A.bia,A.bef,A.bjA,A.bas,A.bkR,A.bd5,A.b9S,A.bjd,A.beH,A.biw,A.bcy,A.b9H,A.bjy,A.bc4,A.bed,A.bl0,A.baT,A.bkZ,A.b9I,A.bc7,A.bkE,A.bho,A.bh6,A.bk8,A.bkT,A.bfW,A.bgJ,A.bhC,A.bbJ,A.bdS,A.bk5,A.bjM,A.bdk,A.bah,A.bhA,A.bku,A.bkB,A.bk4,A.biT,A.bkj,A.bcr,A.ba0,A.bg7,A.bcH,A.biF,A.bfS,A.biN,A.bg1,A.bhT,A.bil,A.bjl,A.bgc,A.bb6,A.b9V,A.beB,A.ba2,A.bdO,A.bgo,A.baC,A.bbi,A.beT,A.bbb,A.bdu,A.b9Z,A.bj8,A.bk_,A.bab,A.bb5,A.bhJ,A.bds,A.bhO,A.bez,A.bhi,A.b9W,A.bfz,A.b9U,A.biV,A.bjL,A.bgf,A.bg0,A.bc6,A.bjB,A.bjh,A.bjV,A.bcI,A.biy,A.bdz,A.bcQ,A.bht,A.bdl,A.biP,A.bkU,A.bdA,A.bdd,A.b9G,A.bfv,A.bbx,A.biW,A.biu,A.bf0,A.bkJ,A.bcA,A.bge,A.b9O,A.be1,A.bgt,A.bgp,A.baR,A.bhK,A.beb,A.bbl,A.bdL,A.b9P,A.bd1,A.bg4,A.bjI,A.be8,A.bcS,A.bbu,A.bfa,A.bdV,A.bbh],x.I)
A.ceQ=w(["","O que precisa existir antes","Se faltar"],x.s)
A.ciC=w(["Crime","Lei anterior definindo a conduta","N\xe3o h\xe1 crime"],x.s)
A.c17=w(["Pena","Pena prevista na lei anterior","N\xe3o h\xe1 pena"],x.s)
A.chy=w([A.ciC,A.c17],x.E)
A.dQF=new H.oY("Artigo 1\xba do CP, as duas prote\xe7\xf5es",A.ceQ,A.chy)
A.cZY=new C.dx([8,A.dQF],x.V)
A.cPr=w(["O que precisa existir antes do fato para haver crime?","E para haver pena, o que precisa existir antes?","Conduta feia ou errada, mas sem lei proibindo, \xe9 crime?","Lei nova pode punir fato antigo?","Costume ou decis\xe3o de juiz cria crime?"],x.s)
A.crA=w(["Uma lei anterior definindo aquela conduta como crime, com todas as letras. Sem lei anterior, a conduta n\xe3o \xe9 crime.","A pena precisa estar prevista na lei anterior. N\xe3o basta proibir, a lei tamb\xe9m anuncia a puni\xe7\xe3o antes do fato.","N\xe3o. Errado na moral n\xe3o \xe9 crime sem lei definindo. Crime s\xf3 nasce de lei escrita e anterior.","N\xe3o. Lei posterior criando crime para fato antigo \xe9 exatamente o que o artigo primeiro pro\xedbe.","N\xe3o. Crime s\xf3 nasce de lei. Costume e decis\xe3o de juiz n\xe3o criam crime nem pena."],x.s)
A.dRQ=new H.i0("Anterior","Que j\xe1 existia antes do fato. A lei precisa ser mais velha que a conduta, nunca criada depois para punir o passado.")
A.dRC=new H.i0("Definir o crime","Descrever na lei, com todas as letras, qual conduta \xe9 proibida. Se a lei n\xe3o descreveu antes, aquela conduta n\xe3o \xe9 crime.")
A.dRO=new H.i0("Comina\xe7\xe3o legal","A pena escrita na pr\xf3pria lei. Cominar \xe9 anunciar a puni\xe7\xe3o com anteced\xeancia, para ningu\xe9m ser punido de surpresa.")
A.dRF=new H.i0("Pr\xe9via","Antes, com anteced\xeancia. A previs\xe3o da pena vem antes do fato, igual ao aviso da proibi\xe7\xe3o.")
A.dRI=new H.i0("Fato","Aquilo que a pessoa fez no mundo real, na data em que fez. \xc9 contra essa data que se confere se a lei j\xe1 existia.")
A.dRX=new H.i0("Anterioridade da lei penal","O nome deste princ\xedpio, que \xe9 a ep\xedgrafe do artigo primeiro. A lei penal s\xf3 alcan\xe7a fatos posteriores a ela.")
A.ccm=w([A.dRQ,A.dRC,A.dRO,A.dRF,A.dRI,A.dRX],x.R)
A.b6l=new H.Dr("Sem lei anterior, n\xe3o h\xe1 crime nem pena","Ningu\xe9m pode ser punido por conduta que nenhuma lei anterior definia como crime, e nenhuma pena existe sem previs\xe3o legal pr\xe9via.","\xc9 o princ\xedpio da legalidade, na face da anterioridade. A lei precisa existir antes do fato, definindo o crime e cominando a pena. Lei nova que cria crime ou aumenta pena n\xe3o alcan\xe7a fato passado. A prote\xe7\xe3o vale para os dois lados: o fato proibido e a puni\xe7\xe3o aplicada.",A.cPr,A.crA,"Crime de um lado, pena do outro, cada um com seu aviso anterior. Primeiro a lei avisa o que \xe9 proibido e qual \xe9 a consequ\xeancia, s\xf3 depois ela pode punir.","Lei anterior + conduta definida = crime\nLei anterior + pena prevista = pena","Se falta uma das duas, a conta n\xe3o fecha e n\xe3o h\xe1 puni\xe7\xe3o. As duas travas precisam estar de p\xe9 ao mesmo tempo.",N.a5s,A.ccm,"A mesma conduta, em datas diferentes","Imagine vender o produto X. Em janeiro ela ainda n\xe3o era crime. Em fevereiro, uma lei nova passa a defini-la como crime. Quem vendeu em janeiro n\xe3o pode ser punido pela lei de fevereiro, porque ela n\xe3o \xe9 anterior ao fato. Se a pessoa pratica a conduta depois que a lei j\xe1 est\xe1 vigente, a\xed sim pode responder pelo crime e pela pena previstos nela.")
A.aE1=new D.Hg("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/lei-seca/cp-artigo-1-droll-barge.mp3",A.cNX,A.cZY,"Abertura. Pode algu\xe9m ser punido por algo que, quando fez, n\xe3o era crime? Hoje \xe9 o artigo primeiro do C\xf3digo Penal. Ele \xe9 a porta de entrada de todo o Direito Penal. E a resposta dele protege qualquer pessoa, inclusive voc\xea.\n\nUma cena da vida real. Imagine que hoje voc\xea faz algo totalmente permitido. Ningu\xe9m reclama, nenhuma lei pro\xedbe, a vida segue normal. Um ano depois, surge uma lei nova proibindo aquilo. A\xed vem a pergunta que assusta. Voc\xea pode ser punido pelo que fez antes da lei existir? Guarde essa cena, porque o artigo primeiro responde exatamente isso.\n\nTexto oficial. Leia comigo o texto da lei, palavra por palavra. N\xe3o h\xe1 crime sem lei anterior que o defina. N\xe3o h\xe1 pena sem pr\xe9via comina\xe7\xe3o legal. S\xe3o s\xf3 duas frases curtas. Mas dentro delas moram duas prote\xe7\xf5es diferentes. Guarde tr\xeas palavras. Lei anterior. Crime definido. Pena prevista.\n\nA ideia central, em linguagem simples. Em palavras bem simples, funciona assim. Primeiro a lei avisa, depois ela pode punir. Ningu\xe9m pode ser surpreendido com um crime inventado depois do fato. E ningu\xe9m pode receber uma pena que n\xe3o estava escrita antes. \xc9 o Estado dizendo, com anteced\xeancia, o que \xe9 proibido e qual \xe9 a consequ\xeancia. Sem esse aviso anterior, n\xe3o h\xe1 crime e n\xe3o h\xe1 pena.\n\nUma analogia do dia a dia. Pense num jogo de futebol de rua. Antes da partida, combinam as regras com todo mundo. Vale gol de m\xe3o? Pode empurrar? Todo mundo sabe antes de jogar. Seria injusto inventar uma regra no meio do jogo. E punir quem fez algo que, at\xe9 ali, era permitido. Com a lei penal \xe9 igualzinho. A regra precisa existir e ser conhecida antes da jogada. Quem joga sem saber a regra n\xe3o pode ser expulso por ela.\n\nDesmontando as duas metades. Agora vamos separar as duas frases do artigo. A primeira metade fala do crime. N\xe3o h\xe1 crime sem lei anterior que o defina. Definir \xe9 descrever a conduta proibida, com todas as letras. Se a lei n\xe3o descreveu antes, aquela conduta n\xe3o \xe9 crime. A segunda metade fala da pena. N\xe3o h\xe1 pena sem pr\xe9via comina\xe7\xe3o legal. Comina\xe7\xe3o \xe9 a pena escrita na lei, antes do fato. N\xe3o basta proibir, a lei tamb\xe9m precisa anunciar a puni\xe7\xe3o. Crime sem lei anterior n\xe3o existe. Pena sem previs\xe3o anterior tamb\xe9m n\xe3o.\n\nOs termos, um por um. Vamos traduzir as palavras dif\xedceis. Anterior quer dizer que a lei j\xe1 existia antes do fato. Definir \xe9 dizer exatamente qual conduta \xe9 proibida. Comina\xe7\xe3o legal \xe9 a pena prevista na pr\xf3pria lei. Pr\xe9via \xe9 antes, com anteced\xeancia, sem surpresa. E fato \xe9 aquilo que a pessoa fez no mundo real. Juntando tudo, a lei avisa a conduta e a pena, antes de qualquer puni\xe7\xe3o.\n\nO caminho de decis\xe3o, sim ou n\xe3o. Quando cair um caso, percorra este caminho comigo. Primeira pergunta, existia lei proibindo isso antes do fato? Se a resposta for n\xe3o, pare aqui, n\xe3o h\xe1 crime. Se a resposta for sim, fa\xe7a a segunda pergunta. A pena j\xe1 estava escrita nessa lei anterior? Se a resposta for n\xe3o, n\xe3o h\xe1 pena para aplicar. Se as duas respostas forem sim, a\xed sim pode haver crime e pena. Duas perguntas, nessa ordem, resolvem o artigo inteiro.\n\nComparando lado a lado. Compare os dois lados para nunca confundir. De um lado, o crime, que precisa de lei anterior definindo a conduta. Do outro lado, a pena, que precisa de previs\xe3o legal anterior. Crime olha para o que a pessoa fez. Pena olha para a consequ\xeancia que ela pode sofrer. Um protege contra a proibi\xe7\xe3o surpresa. O outro protege contra a puni\xe7\xe3o surpresa. Os dois juntos formam a prote\xe7\xe3o completa do artigo primeiro.\n\nExemplo resolvido. Vamos resolver um exemplo, passo a passo. Em dois mil e vinte, uma conduta era permitida. Em dois mil e vinte e um, uma lei nova passou a proibir essa conduta. A pessoa fez a conduta em dois mil e vinte, antes da lei. Pergunta um, existia lei anterior proibindo? N\xe3o. Ent\xe3o n\xe3o h\xe1 crime, e a hist\xf3ria acaba aqui. Agora o exemplo contr\xe1rio. A lei j\xe1 proibia e j\xe1 previa a pena desde dois mil e dezenove. A pessoa fez a conduta em dois mil e vinte, sabendo da regra. Pergunta um, sim. Pergunta dois, sim. Nesse caso, pode responder pelo crime e pela pena prevista.\n\nPegadinhas de prova. Cuidado com as trocas que a prova adora fazer. Primeira pegadinha, trocar anterior por posterior. Lei posterior criando crime para fato antigo, isso o artigo pro\xedbe. Segunda pegadinha, dizer que basta a conduta ser errada ou feia. Errado na moral n\xe3o \xe9 crime sem lei definindo. Terceira pegadinha, esquecer a segunda metade do artigo. Muita gente lembra do crime e esquece da pena prevista. Quarta pegadinha, achar que costume ou decis\xe3o de juiz cria crime. Crime s\xf3 nasce de lei, escrita e anterior ao fato.\n\nPerguntas para responder de cabe\xe7a. Agora pause na sua cabe\xe7a e responda sem olhar. Primeira pergunta, o que precisa existir antes do fato? Resposta, uma lei definindo a conduta como crime. Segunda pergunta, e para a pena existir? Resposta, a pena precisa estar prevista nessa lei anterior. Terceira pergunta, conduta feia, mas sem lei proibindo, \xe9 crime? Resposta, n\xe3o, sem lei anterior n\xe3o h\xe1 crime. Se voc\xea acertou as tr\xeas, o artigo j\xe1 \xe9 seu.\n\nOnde as pessoas travam. Repare onde quase todo mundo trava. Trava um, confundir lei anterior com lei mais nova. Conserto, anterior \xe9 antes do fato, sempre olhando para tr\xe1s. Trava dois, achar que a pena pode ser inventada no julgamento. Conserto, a pena j\xe1 vem escrita na lei, antes de tudo. Trava tr\xeas, decorar a frase sem entender as duas metades. Conserto, crime de um lado, pena do outro, cada um com seu aviso.\n\nEnsine de volta. Agora ensine de volta, como se explicasse para um amigo. Diga com suas palavras, ningu\xe9m pode ser punido de surpresa. Primeiro a lei avisa o que \xe9 crime e qual \xe9 a pena. S\xf3 depois disso ela pode punir quem descumprir. Se voc\xea consegue explicar assim, sem ler, voc\xea aprendeu de verdade.\n\nPara guardar. Para guardar, repita a f\xf3rmula comigo. Lei anterior definindo, crime poss\xedvel. Pena prevista antes, puni\xe7\xe3o poss\xedvel. Sem aviso anterior, sem crime e sem pena. Primeiro a lei avisa, depois ela pune. Esse \xe9 o artigo primeiro do C\xf3digo Penal. Na pr\xf3xima, a gente continua a partir daqui.",A.b6l)
A.bhk=new B.T(0,0,0.65,"Abertura.",G.c0,null)
A.bcT=new B.T(0,0.65,4.53,"E se o que era crime ontem deixar de ser crime amanh\xe3?",G.aZ,null)
A.biJ=new B.T(0,4.53,7.4,"Hoje \xe9 o artigo segundo do C\xf3digo Penal.",G.c0,null)
A.bbP=new B.T(0,7.4,9.7,"Ele trata da lei penal no tempo.",E.u,null)
A.bl2=new B.T(0,9.7,13.08,"E pode abrir a pris\xe3o de quem j\xe1 foi condenado.",E.u,null)
A.bj3=new B.T(1,13.08,14.68,"Uma cena da vida real.",G.aZ,null)
A.bcF=new B.T(1,14.68,17.96,"Imagine uma pessoa condenada, cumprindo pena.",E.u,null)
A.bcw=new B.T(1,17.96,20.73,"Na \xe9poca do fato, a conduta era crime.",E.u,null)
A.biD=new B.T(1,20.73,23.35,"Anos depois, o Congresso muda a lei.",E.u,null)
A.bcC=new B.T(1,23.35,27,"Aquela conduta deixa de ser crime para todo mundo.",E.u,null)
A.bgF=new B.T(1,27,30.64,"Ela continua presa, s\xf3 porque foi condenada antes?",E.u,null)
A.bfN=new B.T(1,30.64,35.52,"Guarde essa cena, porque o artigo segundo responde exatamente isso.",E.u,null)
A.bex=new B.T(2,35.52,36.71,"Texto oficial.",G.aZ,null)
A.b9Q=new B.T(2,36.71,40.8,y.W,I.je,null)
A.bdx=new B.T(2,40.8,54.33,"Ningu\xe9m pode ser punido por fato que lei posterior deixa de considerar crime, cessando em virtude dela a execu\xe7\xe3o e os efeitos penais da senten\xe7a condenat\xf3ria.",I.je,null)
A.bhn=new B.T(2,54.33,69.22,"Par\xe1grafo \xfanico. A lei posterior, que de qualquer modo favorecer o agente, aplica-se aos fatos anteriores, ainda que decididos por senten\xe7a condenat\xf3ria transitada em julgado.",E.u,null)
A.bjZ=new B.T(2,69.22,72.53,"S\xe3o duas partes olhando para o passado.",E.u,null)
A.bbz=new B.T(2,72.53,76.28,"Repare, a lei nova aqui n\xe3o pune, ela ajuda.",E.u,null)
A.bj_=new B.T(2,76.28,78.07,"Guarde tr\xeas palavras.",E.u,null)
A.bhE=new B.T(2,78.07,79.26,"Lei posterior.",G.ez,null)
A.bby=new B.T(2,79.26,80.87,"Favorecer o agente.",G.ez,null)
A.bdC=new B.T(2,80.87,82.32,"Fatos anteriores.",G.ez,null)
A.bfq=new B.T(3,82.32,85.52,"A ideia central, em linguagem simples.",G.aZ,null)
A.bi2=new B.T(3,85.52,88.88,"Em palavras bem simples, funciona assim.",E.u,null)
A.bao=new B.T(3,88.88,92.5,"Lei nova que ajuda a pessoa volta no tempo.",E.u,null)
A.be9=new B.T(3,92.5,96.04,"Ela alcan\xe7a fatos antigos, mesmo julgados.",E.u,null)
A.bf3=new B.T(3,96.04,100.24,"Se a conduta deixou de ser crime, a puni\xe7\xe3o acaba.",E.u,null)
A.bdY=new B.T(3,100.24,103.69,"Se a pena ficou menor, vale a pena menor.",E.u,null)
A.bhL=new B.T(3,103.69,107.48,"Lei nova que piora n\xe3o volta para prejudicar.",E.u,null)
A.bfX=new B.T(4,107.48,109.37,"Uma analogia do dia a dia.",G.aZ,null)
A.bdc=new B.T(4,109.37,112.34,"Pense numa multa de tr\xe2nsito j\xe1 aplicada.",E.u,null)
A.bgX=new B.T(4,112.34,115.68,"Depois, a cidade v\xea que a regra era exagerada.",E.u,null)
A.bkg=new B.T(4,115.68,119.1,"E apaga aquela infra\xe7\xe3o da lista de proibi\xe7\xf5es.",E.u,null)
A.bcb=new B.T(4,119.1,121.93,"Seria justo seguir cobrando essa multa?",E.u,null)
A.bhP=new B.T(4,121.93,125.34,"Na lei penal, a l\xf3gica \xe9 parecida e mais forte.",E.u,null)
A.bfs=new B.T(4,125.34,128.82,"Se o fato n\xe3o \xe9 mais crime, a pena n\xe3o continua.",E.u,null)
A.b9K=new B.T(4,128.82,132.38,"A regra nova que ajuda limpa o caminho para tr\xe1s.",E.u,null)
A.bkc=new B.T(4,132.38,136.52,"Quem foi punido por algo hoje permitido n\xe3o segue punido.",E.u,null)
A.bbO=new B.T(5,136.52,138.47,"Desmontando as duas partes.",G.aZ,null)
A.b9J=new B.T(5,138.47,141.72,"Agora vamos separar as duas partes do artigo.",E.u,null)
A.bg5=new B.T(5,141.72,145.26,"A primeira parte \xe9 a principal, chamada de caput.",E.u,null)
A.bgV=new B.T(5,145.26,148.44,"Ela fala da conduta que deixou de ser crime.",E.u,null)
A.bj0=new B.T(5,148.44,154,"Ningu\xe9m pode ser punido por fato que lei posterior deixa de considerar crime.",E.u,null)
A.bb9=new B.T(5,154,157.1,"A execu\xe7\xe3o para e os efeitos penais cessam.",E.u,null)
A.bay=new B.T(5,157.1,159.63,"Indeniza\xe7\xe3o civil \xe9 outra hist\xf3ria.",E.u,null)
A.bgR=new B.T(5,159.63,162.23,"A segunda parte \xe9 o par\xe1grafo \xfanico.",E.u,null)
A.bh5=new B.T(5,162.23,165.7,"Ele fala da lei posterior que favorece o agente.",E.u,null)
A.bhv=new B.T(5,165.7,168.23,"Favorecer pode ser diminuir a pena.",E.u,null)
A.bca=new B.T(5,168.23,171.62,"Essa lei melhor se aplica aos fatos anteriores.",E.u,null)
A.bdE=new B.T(5,171.62,175.09,"E vale mesmo com senten\xe7a transitada em julgado.",E.u,null)
A.bj7=new B.T(5,175.09,179.64,"Apagou o crime, acaba a puni\xe7\xe3o, melhorou, vale a regra melhor.",E.u,null)
A.bct=new B.T(6,179.64,181.32,"Os termos, um por um.",G.aZ,null)
A.be5=new B.T(6,181.32,184.19,"Vamos traduzir as palavras dif\xedceis.",E.u,null)
A.bee=new B.T(6,184.19,187.55,"Posterior \xe9 a lei que veio depois do fato.",E.u,null)
A.bau=new B.T(6,187.55,190.83,"Agente \xe9 a pessoa que praticou a conduta.",E.u,null)
A.beA=new B.T(6,190.83,193.78,"Favorecer \xe9 melhorar a situa\xe7\xe3o dela.",E.u,null)
A.bhG=new B.T(6,193.78,198.02,"Transitada em julgado \xe9 a decis\xe3o final, sem recurso.",E.u,null)
A.bhM=new B.T(6,198.02,200.65,"Execu\xe7\xe3o \xe9 o cumprimento da pena.",E.u,null)
A.baf=new B.T(6,200.65,206.09,"Efeitos penais s\xe3o consequ\xeancias da condena\xe7\xe3o, como a reincid\xeancia.",E.u,null)
A.b9B=new B.T(6,206.09,210.56,"Juntando tudo, lei nova que ajuda alcan\xe7a o fato antigo.",E.u,null)
A.bhj=new B.T(7,210.56,213.02,"O caminho de decis\xe3o, sim ou n\xe3o.",G.aZ,null)
A.bjg=new B.T(7,213.02,216.74,y.p,E.u,null)
A.bcn=new B.T(7,216.74,220.09,"Primeira pergunta, a lei nova apagou o crime?",E.u,null)
A.bbC=new B.T(7,220.09,223.89,"Se sim, a puni\xe7\xe3o acaba e os efeitos penais cessam.",E.u,null)
A.b9D=new B.T(7,223.89,226.27,"Se n\xe3o, fa\xe7a a segunda pergunta.",E.u,null)
A.bfL=new B.T(7,226.27,229.92,"A lei nova favorece o agente de algum outro modo?",E.u,null)
A.bhW=new B.T(7,229.92,232.82,"Se sim, ela se aplica ao fato anterior.",E.u,null)
A.bkV=new B.T(7,232.82,235.8,"Se as duas forem n\xe3o, vale a lei antiga.",E.u,null)
A.bes=new B.T(7,235.8,239.08,"Senten\xe7a final n\xe3o bloqueia a lei que ajuda.",E.u,null)
A.bjs=new B.T(8,239.08,240.82,"Comparando lado a lado.",G.aZ,null)
A.bkX=new B.T(8,240.82,244.08,y.O,E.u,null)
A.bjj=new B.T(8,244.08,247.04,"De um lado, a conduta n\xe3o \xe9 mais crime.",E.u,null)
A.bfR=new B.T(8,247.04,251.21,"Nesse caso, para a execu\xe7\xe3o e cessam os efeitos penais.",E.u,null)
A.bbs=new B.T(8,251.21,254.62,"Do outro, continua crime, mas a lei melhorou.",E.u,null)
A.bgu=new B.T(8,254.62,257.96,"A pessoa segue condenada, pela regra melhor.",E.u,null)
A.bgT=new B.T(8,257.96,260.76,"Um lado apaga a puni\xe7\xe3o por completo.",E.u,null)
A.bl8=new B.T(8,260.76,263.94,"O outro lado s\xf3 deixa a puni\xe7\xe3o mais leve.",E.u,null)
A.bdr=new B.T(8,263.94,267.28,"Nos dois, a lei nova ajuda e volta no tempo.",E.u,null)
A.beV=new B.T(9,267.28,268.62,"Exemplo resolvido.",G.aZ,null)
A.ba4=new B.T(9,268.62,272.12,"Vamos resolver o caso do Carlos, passo a passo.",E.u,null)
A.bcf=new B.T(9,272.12,279.33,"Carlos fez em dois mil e vinte uma conduta que na \xe9poca era crime e foi condenado a cumprir pena.",E.u,null)
A.b9E=new B.T(9,279.33,285.58,"Em dois mil e vinte e seis, uma lei nova deixou de tratar aquela conduta como crime.",E.u,null)
A.bj9=new B.T(9,285.58,292.65,"Pelo artigo segundo, Carlos para de cumprir a pena, porque aquilo que ele fez n\xe3o \xe9 mais crime.",E.u,null)
A.bd9=new B.T(9,292.65,296.75,"Pergunta um do nosso caminho, deixou de ser crime? Sim.",E.u,null)
A.bcX=new B.T(9,296.75,300.39,"Ent\xe3o a execu\xe7\xe3o para e os efeitos penais cessam.",E.u,null)
A.beU=new B.T(9,300.39,302.03,"Agora mude um detalhe.",E.u,null)
A.be4=new B.T(9,302.03,311.55,"Se a lei de dois mil e vinte e seis s\xf3 tivesse diminu\xeddo a pena, Carlos continuaria condenado, mas cumpriria a pena nova, menor.",E.u,null)
A.bck=new B.T(9,311.55,315.57,"Viu a diferen\xe7a entre apagar o crime e aliviar a pena?",E.u,null)
A.bfK=new B.T(9,315.57,319.44,"Nos dois casos, a lei nova ajudou e voltou no tempo.",E.u,null)
A.bce=new B.T(10,319.44,321,"Pegadinhas de prova.",G.aZ,null)
A.biI=new B.T(10,321,324.58,y.N,E.u,null)
A.biL=new B.T(10,324.58,328.71,"Primeira, dizer que senten\xe7a final impede a lei nova.",E.u,null)
A.bdh=new B.T(10,328.71,332.29,"N\xe3o impede, vale at\xe9 no transitado em julgado.",E.u,null)
A.bhp=new B.T(10,332.29,336.5,"Segunda, achar que s\xf3 vale para processo em andamento.",E.u,null)
A.bdg=new B.T(10,336.5,339.38,"Vale tamb\xe9m para quem j\xe1 cumpre pena.",E.u,null)
A.bh4=new B.T(10,339.38,343.27,"Terceira, confundir pena menor com apagar o crime.",E.u,null)
A.bb8=new B.T(10,343.27,347.63,"Pena menor mant\xe9m a condena\xe7\xe3o, crime apagado a encerra.",E.u,null)
A.bjp=new B.T(10,347.63,351.22,"Quarta, pensar que lei mais dura tamb\xe9m volta.",E.u,null)
A.bc3=new B.T(10,351.22,354.72,"Lei posterior s\xf3 volta se favorecer o agente.",E.u,null)
A.bbg=new B.T(11,354.72,357.58,"Perguntas para responder de cabe\xe7a.",G.aZ,null)
A.bcD=new B.T(11,357.58,361.43,y.g,E.u,null)
A.bde=new B.T(11,361.43,364.94,"Primeira, a conduta n\xe3o \xe9 mais crime, e a\xed?",E.u,null)
A.bdN=new B.T(11,364.94,369.28,"Resposta, para a execu\xe7\xe3o e cessam os efeitos penais.",E.u,null)
A.bjz=new B.T(11,369.28,373.69,"Segunda pergunta, a lei nova s\xf3 diminuiu a pena, e a\xed?",E.u,null)
A.ba8=new B.T(11,373.69,378.11,"Resposta, vale a pena nova, menor, para o fato antigo.",E.u,null)
A.ba3=new B.T(11,378.11,382.2,"Terceira, senten\xe7a final bloqueia a lei que ajuda?",E.u,null)
A.bje=new B.T(11,382.2,386.2,"Resposta, n\xe3o, vale at\xe9 no transitado em julgado.",E.u,null)
A.bko=new B.T(11,386.2,389.72,y.q,E.u,null)
A.baL=new B.T(12,389.72,391.48,"Onde as pessoas travam.",G.aZ,null)
A.bbm=new B.T(12,391.48,394.17,"Repare onde quase todo mundo trava.",E.u,null)
A.ba7=new B.T(12,394.17,398.23,"Trava um, achar que lei nova n\xe3o alcan\xe7a fato antigo.",E.u,null)
A.bbv=new B.T(12,398.23,401.53,"Conserto, alcan\xe7a quando favorece o agente.",E.u,null)
A.bar=new B.T(12,401.53,405.75,"Trava dois, confundir pena menor com fim da condena\xe7\xe3o.",E.u,null)
A.bdI=new B.T(12,405.75,409.97,"Conserto, pena menor continua condena\xe7\xe3o, s\xf3 mais leve.",E.u,null)
A.bbd=new B.T(12,409.97,414.34,"Trava tr\xeas, esquecer que os efeitos penais tamb\xe9m cessam.",E.u,null)
A.bgK=new B.T(12,414.34,418.48,"Conserto, a condena\xe7\xe3o tamb\xe9m perde os efeitos penais.",E.u,null)
A.bba=new B.T(13,418.48,419.67,"Ensine de volta.",G.aZ,null)
A.biY=new B.T(13,419.67,423.82,y.r,E.u,null)
A.bal=new B.T(13,423.82,427.23,"Diga assim, lei nova que ajuda volta no tempo.",E.u,null)
A.bhH=new B.T(13,427.23,431.68,"Se o fato deixou de ser crime, ningu\xe9m segue punido por ele.",E.u,null)
A.bhI=new B.T(13,431.68,436.35,"Se s\xf3 melhorou, vale a regra melhor, mesmo ap\xf3s senten\xe7a final.",E.u,null)
A.bfM=new B.T(13,436.35,439.84,"Se explica assim, sem ler, aprendeu de verdade.",E.u,null)
A.bdT=new B.T(14,439.84,440.82,"Para guardar.",G.aZ,null)
A.baV=new B.T(14,440.82,443.68,"Para guardar, repita a f\xf3rmula comigo.",G.c0,null)
A.bhV=new B.T(14,443.68,446.62,"Deixou de ser crime, puni\xe7\xe3o encerrada.",G.c0,null)
A.beS=new B.T(14,446.62,449.63,"Lei nova melhor, regra melhor para tr\xe1s.",G.c0,null)
A.biG=new B.T(14,449.63,453.1,"Senten\xe7a final n\xe3o bloqueia quem \xe9 favorecido.",G.c0,null)
A.bdG=new B.T(14,453.1,456.03,"Lei que ajuda volta, lei que piora n\xe3o.",G.c0,null)
A.bic=new B.T(14,456.03,459.05,"Esse \xe9 o artigo segundo do C\xf3digo Penal.",G.c0,null)
A.bk7=new B.T(14,459.05,462.38,y.i,G.c0,null)
A.cbP=w([A.bhk,A.bcT,A.biJ,A.bbP,A.bl2,A.bj3,A.bcF,A.bcw,A.biD,A.bcC,A.bgF,A.bfN,A.bex,A.b9Q,A.bdx,A.bhn,A.bjZ,A.bbz,A.bj_,A.bhE,A.bby,A.bdC,A.bfq,A.bi2,A.bao,A.be9,A.bf3,A.bdY,A.bhL,A.bfX,A.bdc,A.bgX,A.bkg,A.bcb,A.bhP,A.bfs,A.b9K,A.bkc,A.bbO,A.b9J,A.bg5,A.bgV,A.bj0,A.bb9,A.bay,A.bgR,A.bh5,A.bhv,A.bca,A.bdE,A.bj7,A.bct,A.be5,A.bee,A.bau,A.beA,A.bhG,A.bhM,A.baf,A.b9B,A.bhj,A.bjg,A.bcn,A.bbC,A.b9D,A.bfL,A.bhW,A.bkV,A.bes,A.bjs,A.bkX,A.bjj,A.bfR,A.bbs,A.bgu,A.bgT,A.bl8,A.bdr,A.beV,A.ba4,A.bcf,A.b9E,A.bj9,A.bd9,A.bcX,A.beU,A.be4,A.bck,A.bfK,A.bce,A.biI,A.biL,A.bdh,A.bhp,A.bdg,A.bh4,A.bb8,A.bjp,A.bc3,A.bbg,A.bcD,A.bde,A.bdN,A.bjz,A.ba8,A.ba3,A.bje,A.bko,A.baL,A.bbm,A.ba7,A.bbv,A.bar,A.bdI,A.bbd,A.bgK,A.bba,A.biY,A.bal,A.bhH,A.bhI,A.bfM,A.bdT,A.baV,A.bhV,A.beS,A.biG,A.bdG,A.bic,A.bk7],x.I)
A.c3L=w(["","O que mudou","O que acontece"],x.s)
A.ceY=w(["Crime apagado","Conduta n\xe3o \xe9 mais crime","Puni\xe7\xe3o encerrada e efeitos penais cessam"],x.s)
A.cAP=w(["Lei melhor","Pena menor ou outra vantagem","Regra nova vale para o fato anterior"],x.s)
A.cs0=w([A.ceY,A.cAP],x.E)
A.dQD=new H.oY("Artigo 2\xba do CP, quando a lei nova ajuda",A.c3L,A.cs0)
A.cZW=new C.dx([8,A.dQD],x.V)
A.cdO=w(["A conduta deixou de ser crime, o que acontece com quem foi condenado?","E se a lei nova s\xf3 diminuiu a pena?","Senten\xe7a j\xe1 final, transitada em julgado, bloqueia a lei que ajuda?","Lei nova mais dura tamb\xe9m volta no tempo?","Vale s\xf3 para processo ainda em andamento?"],x.s)
A.cyU=w(["Para a execu\xe7\xe3o da pena e cessam os efeitos penais da condena\xe7\xe3o. Ningu\xe9m segue punido por fato que a lei posterior deixou de considerar crime.","Vale a pena nova, menor, aplicada ao fato anterior. A pessoa continua condenada, s\xf3 que pela regra melhor.","N\xe3o bloqueia. A lei posterior que favorece o agente se aplica aos fatos anteriores, ainda que decididos por senten\xe7a condenat\xf3ria transitada em julgado.","N\xe3o. Lei posterior s\xf3 volta quando favorece o agente, de qualquer modo. Para piorar, nunca.","N\xe3o. Vale tamb\xe9m para quem j\xe1 cumpre pena e para quem j\xe1 teve senten\xe7a final."],x.s)
A.dRB=new H.i0("Lei posterior","A lei que veio depois do fato. No artigo segundo, \xe9 essa lei nova, e n\xe3o a antiga, que pode mudar a situa\xe7\xe3o de quem j\xe1 foi condenado.")
A.dRy=new H.i0("Agente","A pessoa que praticou a conduta. \xc9 ela quem a lei nova precisa favorecer para voltar no tempo.")
A.dRH=new H.i0("Favorecer","Melhorar a situa\xe7\xe3o do agente de qualquer modo, como diminuir a pena. Se a lei nova piora, ela n\xe3o se aplica ao fato antigo.")
A.dRY=new H.i0("Abolitio criminis","A aboli\xe7\xe3o do crime, quando a lei posterior deixa de considerar crime uma conduta que antes era. Com ela, para a execu\xe7\xe3o e cessam os efeitos penais da condena\xe7\xe3o.")
A.dRx=new H.i0("Senten\xe7a transitada em julgado","A decis\xe3o final, sem recurso pendente. Mesmo ela n\xe3o bloqueia a lei posterior que favorece o agente.")
A.dRG=new H.i0("Efeitos penais","As consequ\xeancias penais da condena\xe7\xe3o, como gerar reincid\xeancia. Quando o crime \xe9 abolido, esses efeitos cessam junto com a execu\xe7\xe3o da pena.")
A.ch6=w([A.dRB,A.dRy,A.dRH,A.dRY,A.dRx,A.dRG],x.R)
A.b6i=new H.Dr("Lei nova que favorece volta no tempo e beneficia o agente","Se lei posterior deixa de considerar o fato crime, ningu\xe9m pode ser punido por ele, e a lei mais favor\xe1vel se aplica aos fatos anteriores, mesmo com senten\xe7a j\xe1 transitada em julgado.","S\xe3o duas faces: a aboli\xe7\xe3o do crime apaga execu\xe7\xe3o e efeitos penais da condena\xe7\xe3o, e a lei posterior mais ben\xe9fica retroage para favorecer o agente. A retroatividade aqui \xe9 s\xf3 para beneficiar. Lei nova mais severa n\xe3o volta, como manda a anterioridade do art. 1\xba.",A.cdO,A.cyU,"Crime apagado de um lado, lei melhor do outro, e nos dois a lei nova ajuda e volta no tempo. Senten\xe7a final n\xe3o bloqueia quem \xe9 favorecido.","Crime apagado = puni\xe7\xe3o encerrada\nLei nova melhor + fato anterior = regra melhor","Se a lei nova ajuda, ela alcan\xe7a o fato anterior. Senten\xe7a final n\xe3o bloqueia quem \xe9 favorecido.",N.aem,A.ch6,"O caso do Carlos","Carlos fez em 2020 uma conduta que na \xe9poca era crime e foi condenado a cumprir pena. Em 2026, uma lei nova deixou de tratar aquela conduta como crime. Pelo art. 2\xba, Carlos para de cumprir a pena, porque aquilo que ele fez n\xe3o \xe9 mais crime. Se a lei de 2026 s\xf3 tivesse diminu\xeddo a pena, Carlos continuaria condenado, mas cumpriria a pena nova, menor.")
A.aE0=new D.Hg("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/lei-seca/cp-artigo-2-droll-barge.mp3",A.cbP,A.cZW,"Abertura. E se o que era crime ontem deixar de ser crime amanh\xe3? Hoje \xe9 o artigo segundo do C\xf3digo Penal. Ele trata da lei penal no tempo. E pode abrir a pris\xe3o de quem j\xe1 foi condenado.\\n\\nUma cena da vida real. Imagine uma pessoa condenada, cumprindo pena. Na \xe9poca do fato, a conduta era crime. Anos depois, o Congresso muda a lei. Aquela conduta deixa de ser crime para todo mundo. Ela continua presa, s\xf3 porque foi condenada antes? Guarde essa cena, porque o artigo segundo responde exatamente isso.\\n\\nTexto oficial. Leia comigo o texto da lei, palavra por palavra. Ningu\xe9m pode ser punido por fato que lei posterior deixa de considerar crime, cessando em virtude dela a execu\xe7\xe3o e os efeitos penais da senten\xe7a condenat\xf3ria. Par\xe1grafo \xfanico. A lei posterior, que de qualquer modo favorecer o agente, aplica-se aos fatos anteriores, ainda que decididos por senten\xe7a condenat\xf3ria transitada em julgado. S\xe3o duas partes olhando para o passado. Repare, a lei nova aqui n\xe3o pune, ela ajuda. Guarde tr\xeas palavras. Lei posterior. Favorecer o agente. Fatos anteriores.\\n\\nA ideia central, em linguagem simples. Em palavras bem simples, funciona assim. Lei nova que ajuda a pessoa volta no tempo. Ela alcan\xe7a fatos antigos, mesmo julgados. Se a conduta deixou de ser crime, a puni\xe7\xe3o acaba. Se a pena ficou menor, vale a pena menor. Lei nova que piora n\xe3o volta para prejudicar.\\n\\nUma analogia do dia a dia. Pense numa multa de tr\xe2nsito j\xe1 aplicada. Depois, a cidade v\xea que a regra era exagerada. E apaga aquela infra\xe7\xe3o da lista de proibi\xe7\xf5es. Seria justo seguir cobrando essa multa? Na lei penal, a l\xf3gica \xe9 parecida e mais forte. Se o fato n\xe3o \xe9 mais crime, a pena n\xe3o continua. A regra nova que ajuda limpa o caminho para tr\xe1s. Quem foi punido por algo hoje permitido n\xe3o segue punido.\\n\\nDesmontando as duas partes. Agora vamos separar as duas partes do artigo. A primeira parte \xe9 a principal, chamada de caput. Ela fala da conduta que deixou de ser crime. Ningu\xe9m pode ser punido por fato que lei posterior deixa de considerar crime. A execu\xe7\xe3o para e os efeitos penais cessam. Indeniza\xe7\xe3o civil \xe9 outra hist\xf3ria. A segunda parte \xe9 o par\xe1grafo \xfanico. Ele fala da lei posterior que favorece o agente. Favorecer pode ser diminuir a pena. Essa lei melhor se aplica aos fatos anteriores. E vale mesmo com senten\xe7a transitada em julgado. Apagou o crime, acaba a puni\xe7\xe3o, melhorou, vale a regra melhor.\\n\\nOs termos, um por um. Vamos traduzir as palavras dif\xedceis. Posterior \xe9 a lei que veio depois do fato. Agente \xe9 a pessoa que praticou a conduta. Favorecer \xe9 melhorar a situa\xe7\xe3o dela. Transitada em julgado \xe9 a decis\xe3o final, sem recurso. Execu\xe7\xe3o \xe9 o cumprimento da pena. Efeitos penais s\xe3o consequ\xeancias da condena\xe7\xe3o, como a reincid\xeancia. Juntando tudo, lei nova que ajuda alcan\xe7a o fato antigo.\\n\\nO caminho de decis\xe3o, sim ou n\xe3o. Quando cair um caso, percorra este caminho comigo. Primeira pergunta, a lei nova apagou o crime? Se sim, a puni\xe7\xe3o acaba e os efeitos penais cessam. Se n\xe3o, fa\xe7a a segunda pergunta. A lei nova favorece o agente de algum outro modo? Se sim, ela se aplica ao fato anterior. Se as duas forem n\xe3o, vale a lei antiga. Senten\xe7a final n\xe3o bloqueia a lei que ajuda.\\n\\nComparando lado a lado. Compare os dois lados para nunca confundir. De um lado, a conduta n\xe3o \xe9 mais crime. Nesse caso, para a execu\xe7\xe3o e cessam os efeitos penais. Do outro, continua crime, mas a lei melhorou. A pessoa segue condenada, pela regra melhor. Um lado apaga a puni\xe7\xe3o por completo. O outro lado s\xf3 deixa a puni\xe7\xe3o mais leve. Nos dois, a lei nova ajuda e volta no tempo.\\n\\nExemplo resolvido. Vamos resolver o caso do Carlos, passo a passo. Carlos fez em dois mil e vinte uma conduta que na \xe9poca era crime e foi condenado a cumprir pena. Em dois mil e vinte e seis, uma lei nova deixou de tratar aquela conduta como crime. Pelo artigo segundo, Carlos para de cumprir a pena, porque aquilo que ele fez n\xe3o \xe9 mais crime. Pergunta um do nosso caminho, deixou de ser crime? Sim. Ent\xe3o a execu\xe7\xe3o para e os efeitos penais cessam. Agora mude um detalhe. Se a lei de dois mil e vinte e seis s\xf3 tivesse diminu\xeddo a pena, Carlos continuaria condenado, mas cumpriria a pena nova, menor. Viu a diferen\xe7a entre apagar o crime e aliviar a pena? Nos dois casos, a lei nova ajudou e voltou no tempo.\\n\\nPegadinhas de prova. Cuidado com as trocas que a prova adora fazer. Primeira, dizer que senten\xe7a final impede a lei nova. N\xe3o impede, vale at\xe9 no transitado em julgado. Segunda, achar que s\xf3 vale para processo em andamento. Vale tamb\xe9m para quem j\xe1 cumpre pena. Terceira, confundir pena menor com apagar o crime. Pena menor mant\xe9m a condena\xe7\xe3o, crime apagado a encerra. Quarta, pensar que lei mais dura tamb\xe9m volta. Lei posterior s\xf3 volta se favorecer o agente.\\n\\nPerguntas para responder de cabe\xe7a. Agora pause na sua cabe\xe7a e responda sem olhar. Primeira, a conduta n\xe3o \xe9 mais crime, e a\xed? Resposta, para a execu\xe7\xe3o e cessam os efeitos penais. Segunda pergunta, a lei nova s\xf3 diminuiu a pena, e a\xed? Resposta, vale a pena nova, menor, para o fato antigo. Terceira, senten\xe7a final bloqueia a lei que ajuda? Resposta, n\xe3o, vale at\xe9 no transitado em julgado. Se voc\xea acertou as tr\xeas, o artigo j\xe1 \xe9 seu.\\n\\nOnde as pessoas travam. Repare onde quase todo mundo trava. Trava um, achar que lei nova n\xe3o alcan\xe7a fato antigo. Conserto, alcan\xe7a quando favorece o agente. Trava dois, confundir pena menor com fim da condena\xe7\xe3o. Conserto, pena menor continua condena\xe7\xe3o, s\xf3 mais leve. Trava tr\xeas, esquecer que os efeitos penais tamb\xe9m cessam. Conserto, a condena\xe7\xe3o tamb\xe9m perde os efeitos penais.\\n\\nEnsine de volta. Agora ensine de volta, como se explicasse para um amigo. Diga assim, lei nova que ajuda volta no tempo. Se o fato deixou de ser crime, ningu\xe9m segue punido por ele. Se s\xf3 melhorou, vale a regra melhor, mesmo ap\xf3s senten\xe7a final. Se explica assim, sem ler, aprendeu de verdade.\\n\\nPara guardar. Para guardar, repita a f\xf3rmula comigo. Deixou de ser crime, puni\xe7\xe3o encerrada. Lei nova melhor, regra melhor para tr\xe1s. Senten\xe7a final n\xe3o bloqueia quem \xe9 favorecido. Lei que ajuda volta, lei que piora n\xe3o. Esse \xe9 o artigo segundo do C\xf3digo Penal. Na pr\xf3xima, a gente continua a partir daqui.",A.b6i)
A.bjf=new B.T(0,0,0.72,"Abertura.",G.c0,null)
A.bii=new B.T(0,0.72,7.17,"Uma lei criada s\xf3 para uma emerg\xeancia pode punir depois que a emerg\xeancia acabou?",G.aZ,null)
A.bi6=new B.T(0,7.17,10.47,"Hoje \xe9 o artigo terceiro do C\xf3digo Penal.",G.c0,null)
A.bkY=new B.T(0,10.47,14.33,"A ep\xedgrafe dele \xe9 lei excepcional ou tempor\xe1ria.",E.u,null)
A.bbI=new B.T(0,14.33,18.6,"E a resposta \xe9 sim, se o fato foi durante a vig\xeancia.",E.u,null)
A.bgv=new B.T(1,18.6,20.24,"Uma cena da vida real.",G.aZ,null)
A.bhF=new B.T(1,20.24,24.13,"Imagine uma calamidade atingindo uma cidade inteira.",E.u,null)
A.baB=new B.T(1,24.13,28.09,"Surge ent\xe3o uma lei tempor\xe1ria punindo certa conduta.",E.u,null)
A.bhh=new B.T(1,28.09,31.53,"Uma pessoa pratica essa conduta na calamidade.",E.u,null)
A.bb_=new B.T(1,31.53,35.93,"Depois, a calamidade passa e a lei tempor\xe1ria chega ao fim.",E.u,null)
A.bb7=new B.T(1,35.93,39.6,"S\xf3 ent\xe3o o caso dessa pessoa chega ao julgamento.",E.u,null)
A.bke=new B.T(1,39.6,42.36,"Ela escapa s\xf3 porque a lei j\xe1 acabou?",E.u,null)
A.bfB=new B.T(2,42.36,43.5,"Texto oficial.",G.aZ,null)
A.bdb=new B.T(2,43.5,47.39,y.W,I.je,null)
A.bbB=new B.T(2,47.39,57.46,"A lei excepcional ou tempor\xe1ria, embora decorrido o per\xedodo de sua dura\xe7\xe3o ou cessadas as circunst\xe2ncias que a determinaram,",I.je,null)
A.bg3=new B.T(2,57.46,61.44,"aplica-se ao fato praticado durante sua vig\xeancia.",E.u,null)
A.bkL=new B.T(2,61.44,65.5,"\xc9 uma frase s\xf3, mas ela carrega uma regra inteira.",E.u,null)
A.beN=new B.T(2,65.5,68.26,"O ponto decisivo \xe9 a data do fato.",E.u,null)
A.bjG=new B.T(2,68.26,69.81,"Guarde tr\xeas ideias.",E.u,null)
A.bjk=new B.T(2,69.81,70.94,"Lei que acaba.",G.ez,null)
A.bfF=new B.T(2,70.94,72.89,"Fato durante a vig\xeancia.",G.ez,null)
A.bhw=new B.T(2,72.89,74.76,"Aplica\xe7\xe3o mesmo depois.",G.ez,null)
A.biz=new B.T(3,74.76,77.6,"A ideia central, em linguagem simples.",G.aZ,null)
A.baY=new B.T(3,77.6,80.59,"Em palavras bem simples, funciona assim.",E.u,null)
A.bkl=new B.T(3,80.59,84.4,"Algumas leis nascem com data ou motivo para acabar.",E.u,null)
A.bf_=new B.T(3,84.4,88.22,"Mesmo depois do fim, elas alcan\xe7am o passado delas.",E.u,null)
A.b9R=new B.T(3,88.22,93,"Quem praticou o fato enquanto a lei valia responde por essa lei.",E.u,null)
A.bcp=new B.T(3,93,96.44,"N\xe3o importa se o julgamento vem depois do fim.",E.u,null)
A.bkd=new B.T(3,96.44,101,"O que manda \xe9 o momento do fato, n\xe3o o momento do julgamento.",E.u,null)
A.bdW=new B.T(4,101,102.89,"Uma analogia do dia a dia.",G.aZ,null)
A.bep=new B.T(4,102.89,106.39,"Pense numa rua interditada durante uma enchente.",E.u,null)
A.bgN=new B.T(4,106.39,109.45,"A placa avisa que ningu\xe9m pode atravessar.",E.u,null)
A.bgj=new B.T(4,109.45,113.24,"Um motorista ignora a placa e atravessa mesmo assim.",E.u,null)
A.bap=new B.T(4,113.24,116.22,"Dias depois, a \xe1gua baixa e a rua reabre.",E.u,null)
A.bja=new B.T(4,116.22,119.94,"A multa chega na casa dele s\xf3 depois da reabertura.",E.u,null)
A.bhY=new B.T(4,119.94,123.73,"Seria estranho ele dizer que a interdi\xe7\xe3o j\xe1 acabou.",E.u,null)
A.baF=new B.T(4,123.73,128.24,"A infra\xe7\xe3o aconteceu durante a interdi\xe7\xe3o, e \xe9 isso que conta.",E.u,null)
A.bfc=new B.T(4,128.24,132.32,"Com a lei excepcional ou tempor\xe1ria, a l\xf3gica \xe9 a mesma.",E.u,null)
A.bg9=new B.T(5,132.32,134.52,"Desmontando a lei que acaba.",G.aZ,null)
A.bbc=new B.T(5,134.52,137.81,"Agora vamos separar as pe\xe7as desse artigo.",E.u,null)
A.bkS=new B.T(5,137.81,140.32,"Primeira pe\xe7a, a lei tempor\xe1ria.",E.u,null)
A.baU=new B.T(5,140.32,144.01,"Ela j\xe1 nasce com um per\xedodo de dura\xe7\xe3o marcado.",E.u,null)
A.bdo=new B.T(5,144.01,147.77,"Passou o per\xedodo, ela n\xe3o vale para fatos novos.",E.u,null)
A.beJ=new B.T(5,147.77,150.28,"Segunda pe\xe7a, a lei excepcional.",E.u,null)
A.bea=new B.T(5,150.28,153.89,"Ela nasce de uma circunst\xe2ncia fora do normal.",E.u,null)
A.bgy=new B.T(5,153.89,158.52,"Quando essa circunst\xe2ncia cessa, ela tamb\xe9m deixa de valer.",E.u,null)
A.be7=new B.T(5,158.52,161.73,"Terceira pe\xe7a, a regra que junta as duas.",E.u,null)
A.bdM=new B.T(5,161.73,166.75,"Mesmo depois do fim, a lei continua se aplicando ao fato antigo.",E.u,null)
A.baQ=new B.T(5,166.75,170.6,"Mas s\xf3 ao fato praticado durante a vig\xeancia dela.",E.u,null)
A.bcW=new B.T(5,170.6,174.36,"Fato depois do fim n\xe3o \xe9 alcan\xe7ado por essa lei.",E.u,null)
A.bfw=new B.T(6,174.36,176.06,"Os termos, um por um.",G.aZ,null)
A.beu=new B.T(6,176.06,178.98,"Vamos traduzir as palavras dif\xedceis.",E.u,null)
A.bhB=new B.T(6,178.98,182.95,"Tempor\xe1ria \xe9 a lei com prazo de dura\xe7\xe3o definido.",E.u,null)
A.bkC=new B.T(6,182.95,187.81,"Excepcional \xe9 a lei criada para uma situa\xe7\xe3o fora do normal.",E.u,null)
A.bf2=new B.T(6,187.81,191.62,"Vig\xeancia \xe9 o per\xedodo em que a lei est\xe1 valendo.",E.u,null)
A.bgn=new B.T(6,191.62,195.91,"Decorrido \xe9 prazo passado, cessadas \xe9 motivo acabado.",E.u,null)
A.bfY=new B.T(6,195.91,200.45,"Circunst\xe2ncias que a determinaram s\xe3o os motivos da lei.",E.u,null)
A.biM=new B.T(6,200.45,206.28,"Juntando tudo, a lei acaba, mas o fato do tempo dela continua alcan\xe7ado.",E.u,null)
A.bfy=new B.T(7,206.28,208.78,"O caminho de decis\xe3o, sim ou n\xe3o.",G.aZ,null)
A.bjN=new B.T(7,208.78,212.57,y.p,E.u,null)
A.bcx=new B.T(7,212.57,216.74,"Primeira pergunta, a lei era excepcional ou tempor\xe1ria?",E.u,null)
A.bcJ=new B.T(7,216.74,220.61,"Se a resposta for n\xe3o, este artigo n\xe3o \xe9 o caminho.",E.u,null)
A.bgO=new B.T(7,220.61,224.17,y.e,E.u,null)
A.bbF=new B.T(7,224.17,227.96,"O fato foi praticado durante a vig\xeancia dessa lei?",E.u,null)
A.beq=new B.T(7,227.96,231.97,"Se a resposta for n\xe3o, ela n\xe3o se aplica a esse fato.",E.u,null)
A.bdf=new B.T(7,231.97,235.99,"Se forem dois sim, ela se aplica mesmo depois do fim.",E.u,null)
A.bdP=new B.T(7,235.99,240.16,y.n,E.u,null)
A.bch=new B.T(8,240.16,241.95,"Comparando lado a lado.",G.aZ,null)
A.bkx=new B.T(8,241.95,245.31,"Compare os dois tipos para nunca confundir.",E.u,null)
A.bdp=new B.T(8,245.31,250.22,"De um lado, a lei tempor\xe1ria, que acaba quando o prazo termina.",E.u,null)
A.bhU=new B.T(8,250.22,255.91,"Do outro lado, a lei excepcional, que acaba quando a circunst\xe2ncia cessa.",E.u,null)
A.baA=new B.T(8,255.91,258.01,"Uma olha para o calend\xe1rio.",E.u,null)
A.bf6=new B.T(8,258.01,261.6,"A outra olha para a situa\xe7\xe3o que a fez nascer.",E.u,null)
A.biv=new B.T(8,261.6,265.42,"O fim de cada uma acontece de um jeito diferente.",E.u,null)
A.bl5=new B.T(8,265.42,269.71,"Mas a consequ\xeancia para o fato antigo \xe9 igual nas duas.",E.u,null)
A.bfx=new B.T(8,269.71,273.76,"Quem agiu durante a vig\xeancia responde depois do fim.",E.u,null)
A.bfT=new B.T(9,273.76,275.14,"Exemplo resolvido.",G.aZ,null)
A.bbT=new B.T(9,275.14,278.28,y.I,E.u,null)
A.bgl=new B.T(9,278.28,280.58,"Regra s\xf3 durante a emerg\xeancia.",E.u,null)
A.bcP=new B.T(9,280.58,285.33,"Durante uma calamidade, uma lei tempor\xe1ria pune certa conduta.",E.u,null)
A.b9Y=new B.T(9,285.33,293.69,"Quem a pratica naquele per\xedodo responde por ela mesmo se o julgamento ocorrer depois que a calamidade acabou.",E.u,null)
A.ban=new B.T(9,293.69,296.68,"Pergunta um, a lei era tempor\xe1ria? Sim.",E.u,null)
A.bjJ=new B.T(9,296.68,300.51,"Pergunta dois, o fato foi durante a vig\xeancia? Sim.",E.u,null)
A.bh7=new B.T(9,300.51,305.11,"Ent\xe3o a lei se aplica, mesmo com o julgamento depois do fim.",E.u,null)
A.ba1=new B.T(9,305.11,307.1,"Agora o exemplo contr\xe1rio.",E.u,null)
A.bgE=new B.T(9,307.1,310.63,"Outra pessoa faz o mesmo depois da calamidade.",E.u,null)
A.bl9=new B.T(9,310.63,314.54,"Nesse caso, a lei tempor\xe1ria j\xe1 n\xe3o estava valendo.",E.u,null)
A.bdm=new B.T(9,314.54,317.68,"Logo, ela n\xe3o se aplica a esse fato novo.",E.u,null)
A.bbD=new B.T(10,317.68,319.16,"Pegadinhas de prova.",G.aZ,null)
A.bfi=new B.T(10,319.16,322.56,y.N,E.u,null)
A.bev=new B.T(10,322.56,327.22,"Primeira pegadinha, dizer que o fim da lei apaga o fato antigo.",E.u,null)
A.beR=new B.T(10,327.22,330.55,"N\xe3o apaga, ela se aplica ao fato da vig\xeancia.",E.u,null)
A.bhq=new B.T(10,330.55,335.36,"Segunda pegadinha, trocar a data do fato pela data do julgamento.",E.u,null)
A.bhy=new B.T(10,335.36,338.46,"O que conta \xe9 quando o fato foi praticado.",E.u,null)
A.bem=new B.T(10,338.46,342.68,"Terceira pegadinha, confundir tempor\xe1ria com excepcional.",E.u,null)
A.baG=new B.T(10,342.68,347.04,"Tempor\xe1ria tem prazo, excepcional depende da circunst\xe2ncia.",E.u,null)
A.bkz=new B.T(10,347.04,351.56,"Quarta pegadinha, aplicar a lei a fato posterior ao fim dela.",E.u,null)
A.bl7=new B.T(10,351.56,355.92,"Depois do fim, ela s\xf3 alcan\xe7a quem agiu durante a vig\xeancia.",E.u,null)
A.bib=new B.T(11,355.92,358.79,"Perguntas para responder de cabe\xe7a.",G.aZ,null)
A.bd7=new B.T(11,358.79,362.64,y.g,E.u,null)
A.bci=new B.T(11,362.64,367.97,"Primeira pergunta, a lei acabou e o fato foi durante ela. Aplica?",E.u,null)
A.bfh=new B.T(11,367.97,371.98,"Resposta, sim, ela se aplica ao fato da vig\xeancia.",E.u,null)
A.bkb=new B.T(11,371.98,376.49,"Segunda pergunta, e se o fato foi depois do fim da lei?",E.u,null)
A.bgP=new B.T(11,376.49,381.66,"Resposta, n\xe3o, essa lei n\xe3o alcan\xe7a fato posterior ao fim dela.",E.u,null)
A.bhx=new B.T(11,381.66,386.57,"Terceira pergunta, o que separa a tempor\xe1ria da excepcional?",E.u,null)
A.bcz=new B.T(11,386.57,392.56,"Resposta, a tempor\xe1ria tem prazo, a excepcional depende da circunst\xe2ncia.",E.u,null)
A.bj2=new B.T(11,392.56,396.08,y.q,E.u,null)
A.biH=new B.T(12,396.08,397.89,"Onde as pessoas travam.",G.aZ,null)
A.be3=new B.T(12,397.89,400.64,"Repare onde quase todo mundo trava.",E.u,null)
A.bb1=new B.T(12,400.64,405.36,"Trava um, achar que lei que acabou n\xe3o serve para mais nada.",E.u,null)
A.bif=new B.T(12,405.36,409.92,"Conserto, n\xe3o vale para fato novo, mas vale para o antigo.",E.u,null)
A.bcc=new B.T(12,409.92,413.62,"Trava dois, olhar s\xf3 para a data do julgamento.",E.u,null)
A.bkA=new B.T(12,413.62,418.57,"Conserto, volte sempre para a data em que o fato foi praticado.",E.u,null)
A.bjH=new B.T(12,418.57,422.11,"Trava tr\xeas, misturar prazo com circunst\xe2ncia.",E.u,null)
A.b9C=new B.T(12,422.11,426.28,"Conserto, calend\xe1rio de um lado, emerg\xeancia do outro.",E.u,null)
A.bdH=new B.T(13,426.28,427.44,"Ensine de volta.",G.aZ,null)
A.bhb=new B.T(13,427.44,431.51,y.r,E.u,null)
A.bkN=new B.T(13,431.51,434.77,"Diga assim, tem lei que j\xe1 nasce para acabar.",E.u,null)
A.bdK=new B.T(13,434.77,439.49,"Mesmo assim, quem descumpriu enquanto ela valia responde por ela.",E.u,null)
A.bfm=new B.T(13,439.49,443.78,"O julgamento pode vir depois, o que conta \xe9 a data do fato.",E.u,null)
A.bcq=new B.T(13,443.78,448.64,y.k,E.u,null)
A.bk1=new B.T(14,448.64,449.61,"Para guardar.",G.aZ,null)
A.bh8=new B.T(14,449.61,452.44,"Para guardar, repita a f\xf3rmula comigo.",G.c0,null)
A.bbH=new B.T(14,452.44,456.53,"Lei tempor\xe1ria ou excepcional, fato durante a vig\xeancia.",G.c0,null)
A.bin=new B.T(14,456.53,459.14,"Mesmo depois do fim, ela se aplica.",G.c0,null)
A.bj1=new B.T(14,459.14,461.82,"Fato depois do fim, ela n\xe3o alcan\xe7a.",G.c0,null)
A.bhN=new B.T(14,461.82,464.95,"A data do fato manda, n\xe3o a do julgamento.",G.c0,null)
A.biX=new B.T(14,464.95,468,"Esse \xe9 o artigo terceiro do C\xf3digo Penal.",G.c0,null)
A.ben=new B.T(14,468,471.3,y.i,G.c0,null)
A.caZ=w([A.bjf,A.bii,A.bi6,A.bkY,A.bbI,A.bgv,A.bhF,A.baB,A.bhh,A.bb_,A.bb7,A.bke,A.bfB,A.bdb,A.bbB,A.bg3,A.bkL,A.beN,A.bjG,A.bjk,A.bfF,A.bhw,A.biz,A.baY,A.bkl,A.bf_,A.b9R,A.bcp,A.bkd,A.bdW,A.bep,A.bgN,A.bgj,A.bap,A.bja,A.bhY,A.baF,A.bfc,A.bg9,A.bbc,A.bkS,A.baU,A.bdo,A.beJ,A.bea,A.bgy,A.be7,A.bdM,A.baQ,A.bcW,A.bfw,A.beu,A.bhB,A.bkC,A.bf2,A.bgn,A.bfY,A.biM,A.bfy,A.bjN,A.bcx,A.bcJ,A.bgO,A.bbF,A.beq,A.bdf,A.bdP,A.bch,A.bkx,A.bdp,A.bhU,A.baA,A.bf6,A.biv,A.bl5,A.bfx,A.bfT,A.bbT,A.bgl,A.bcP,A.b9Y,A.ban,A.bjJ,A.bh7,A.ba1,A.bgE,A.bl9,A.bdm,A.bbD,A.bfi,A.bev,A.beR,A.bhq,A.bhy,A.bem,A.baG,A.bkz,A.bl7,A.bib,A.bd7,A.bci,A.bfh,A.bkb,A.bgP,A.bhx,A.bcz,A.bj2,A.biH,A.be3,A.bb1,A.bif,A.bcc,A.bkA,A.bjH,A.b9C,A.bdH,A.bhb,A.bkN,A.bdK,A.bfm,A.bcq,A.bk1,A.bh8,A.bbH,A.bin,A.bj1,A.bhN,A.biX,A.ben],x.I)
A.c_E=w(["","Como acaba","Fato praticado durante a vig\xeancia"],x.s)
A.c8C=w(["Lei tempor\xe1ria","Passado o per\xedodo de dura\xe7\xe3o","A lei se aplica, mesmo depois do fim"],x.s)
A.cEH=w(["Lei excepcional","Cessadas as circunst\xe2ncias que a determinaram","A lei se aplica, mesmo depois do fim"],x.s)
A.cK3=w([A.c8C,A.cEH],x.E)
A.dQy=new H.oY("Artigo 3\xba do CP, os dois tipos de lei que acaba",A.c_E,A.cK3)
A.cZU=new C.dx([8,A.dQy],x.V)
A.cl1=w(["A lei tempor\xe1ria acabou e o fato foi durante a vig\xeancia dela. Ela ainda se aplica?","E se o fato foi praticado depois do fim da lei?","O que separa a lei tempor\xe1ria da lei excepcional?","A data do julgamento muda a aplica\xe7\xe3o da lei?","O fim da lei apaga a puni\xe7\xe3o de quem agiu durante a vig\xeancia?"],x.s)
A.cQb=w(["Sim. O artigo terceiro manda aplicar a lei excepcional ou tempor\xe1ria ao fato praticado durante sua vig\xeancia, mesmo depois do fim dela.","N\xe3o. Depois do fim, a lei s\xf3 alcan\xe7a quem agiu durante a vig\xeancia. Fato posterior n\xe3o \xe9 alcan\xe7ado por ela.","A tempor\xe1ria tem per\xedodo de dura\xe7\xe3o marcado e acaba quando o prazo passa. A excepcional nasce de uma circunst\xe2ncia fora do normal e acaba quando ela cessa.","N\xe3o. O julgamento pode ocorrer depois que a lei acabou. O que conta \xe9 o fato ter sido praticado enquanto ela valia.","N\xe3o apaga. Ela deixa de valer para fatos novos, mas continua valendo para o fato antigo, praticado na vig\xeancia dela."],x.s)
A.dRK=new H.i0("Lei tempor\xe1ria","Lei que j\xe1 nasce com per\xedodo de dura\xe7\xe3o definido. Passado esse per\xedodo, ela deixa de valer para fatos novos, mas continua alcan\xe7ando o fato praticado durante a vig\xeancia.")
A.dRV=new H.i0("Lei excepcional","Lei criada para uma circunst\xe2ncia fora do normal, como uma calamidade. Quando essa circunst\xe2ncia cessa, ela deixa de valer para fatos novos.")
A.dRE=new H.i0("Vig\xeancia","O per\xedodo em que a lei est\xe1 valendo. \xc9 dentro desse per\xedodo que o fato precisa ter sido praticado para a lei se aplicar depois do fim.")
A.dRz=new H.i0("Circunst\xe2ncias que a determinaram","Os motivos fora do normal que fizeram a lei excepcional nascer. Cessadas quer dizer que esses motivos acabaram.")
A.dRP=new H.i0("Fato praticado durante a vig\xeancia","Aquilo que a pessoa fez enquanto a lei ainda valia. \xc9 essa data que decide a aplica\xe7\xe3o, e n\xe3o a data do julgamento.")
A.dRL=new H.i0("Ultratividade","O nome que se d\xe1 a esse efeito do artigo terceiro. A lei j\xe1 acabou, mas continua se aplicando ao fato do tempo em que ela valia.")
A.cwS=w([A.dRK,A.dRV,A.dRE,A.dRz,A.dRP,A.dRL],x.R)
A.b6j=new H.Dr("Lei tempor\xe1ria ou excepcional continua valendo para o fato do seu tempo","A lei excepcional ou tempor\xe1ria se aplica ao fato praticado durante sua vig\xeancia, mesmo depois de passado o prazo ou cessadas as circunst\xe2ncias que a criaram.","\xc9 a ultratividade: a lei feita para um per\xedodo ou uma emerg\xeancia n\xe3o perde for\xe7a sobre os fatos daquele per\xedodo. Sem isso, bastaria esperar a lei expirar para escapar da puni\xe7\xe3o, e a norma emergencial nasceria fraca. \xc9 exce\xe7\xe3o \xe0 retroatividade ben\xe9fica do art. 2\xba.",A.cl1,A.cQb,"Calend\xe1rio de um lado, emerg\xeancia do outro. Nos dois casos, quem praticou o fato durante a vig\xeancia responde pela lei mesmo depois do fim dela.","Lei tempor\xe1ria ou excepcional + fato na vig\xeancia = lei se aplica\nFato depois do fim = lei n\xe3o alcan\xe7a","A lei tempor\xe1ria ou excepcional continua valendo para o fato praticado enquanto ela existia, mesmo com julgamento depois do fim.",N.acr,A.cwS,"Regra s\xf3 durante a emerg\xeancia","Durante uma calamidade, uma lei tempor\xe1ria pune certa conduta. Quem a pratica naquele per\xedodo responde por ela mesmo se o julgamento ocorrer depois que a calamidade acabou.")
A.aE2=new D.Hg("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/lei-seca/cp-artigo-3-droll-barge.mp3",A.caZ,A.cZU,"Abertura. Uma lei criada s\xf3 para uma emerg\xeancia pode punir depois que a emerg\xeancia acabou? Hoje \xe9 o artigo terceiro do C\xf3digo Penal. A ep\xedgrafe dele \xe9 lei excepcional ou tempor\xe1ria. E a resposta \xe9 sim, se o fato foi durante a vig\xeancia.\\n\\nUma cena da vida real. Imagine uma calamidade atingindo uma cidade inteira. Surge ent\xe3o uma lei tempor\xe1ria punindo certa conduta. Uma pessoa pratica essa conduta na calamidade. Depois, a calamidade passa e a lei tempor\xe1ria chega ao fim. S\xf3 ent\xe3o o caso dessa pessoa chega ao julgamento. Ela escapa s\xf3 porque a lei j\xe1 acabou?\\n\\nTexto oficial. Leia comigo o texto da lei, palavra por palavra. A lei excepcional ou tempor\xe1ria, embora decorrido o per\xedodo de sua dura\xe7\xe3o ou cessadas as circunst\xe2ncias que a determinaram, aplica-se ao fato praticado durante sua vig\xeancia. \xc9 uma frase s\xf3, mas ela carrega uma regra inteira. O ponto decisivo \xe9 a data do fato. Guarde tr\xeas ideias. Lei que acaba. Fato durante a vig\xeancia. Aplica\xe7\xe3o mesmo depois.\\n\\nA ideia central, em linguagem simples. Em palavras bem simples, funciona assim. Algumas leis nascem com data ou motivo para acabar. Mesmo depois do fim, elas alcan\xe7am o passado delas. Quem praticou o fato enquanto a lei valia responde por essa lei. N\xe3o importa se o julgamento vem depois do fim. O que manda \xe9 o momento do fato, n\xe3o o momento do julgamento.\\n\\nUma analogia do dia a dia. Pense numa rua interditada durante uma enchente. A placa avisa que ningu\xe9m pode atravessar. Um motorista ignora a placa e atravessa mesmo assim. Dias depois, a \xe1gua baixa e a rua reabre. A multa chega na casa dele s\xf3 depois da reabertura. Seria estranho ele dizer que a interdi\xe7\xe3o j\xe1 acabou. A infra\xe7\xe3o aconteceu durante a interdi\xe7\xe3o, e \xe9 isso que conta. Com a lei excepcional ou tempor\xe1ria, a l\xf3gica \xe9 a mesma.\\n\\nDesmontando a lei que acaba. Agora vamos separar as pe\xe7as desse artigo. Primeira pe\xe7a, a lei tempor\xe1ria. Ela j\xe1 nasce com um per\xedodo de dura\xe7\xe3o marcado. Passou o per\xedodo, ela n\xe3o vale para fatos novos. Segunda pe\xe7a, a lei excepcional. Ela nasce de uma circunst\xe2ncia fora do normal. Quando essa circunst\xe2ncia cessa, ela tamb\xe9m deixa de valer. Terceira pe\xe7a, a regra que junta as duas. Mesmo depois do fim, a lei continua se aplicando ao fato antigo. Mas s\xf3 ao fato praticado durante a vig\xeancia dela. Fato depois do fim n\xe3o \xe9 alcan\xe7ado por essa lei.\\n\\nOs termos, um por um. Vamos traduzir as palavras dif\xedceis. Tempor\xe1ria \xe9 a lei com prazo de dura\xe7\xe3o definido. Excepcional \xe9 a lei criada para uma situa\xe7\xe3o fora do normal. Vig\xeancia \xe9 o per\xedodo em que a lei est\xe1 valendo. Decorrido \xe9 prazo passado, cessadas \xe9 motivo acabado. Circunst\xe2ncias que a determinaram s\xe3o os motivos da lei. Juntando tudo, a lei acaba, mas o fato do tempo dela continua alcan\xe7ado.\\n\\nO caminho de decis\xe3o, sim ou n\xe3o. Quando cair um caso, percorra este caminho comigo. Primeira pergunta, a lei era excepcional ou tempor\xe1ria? Se a resposta for n\xe3o, este artigo n\xe3o \xe9 o caminho. Se a resposta for sim, fa\xe7a a segunda pergunta. O fato foi praticado durante a vig\xeancia dessa lei? Se a resposta for n\xe3o, ela n\xe3o se aplica a esse fato. Se forem dois sim, ela se aplica mesmo depois do fim. Duas perguntas, nessa ordem, resolvem o artigo inteiro.\\n\\nComparando lado a lado. Compare os dois tipos para nunca confundir. De um lado, a lei tempor\xe1ria, que acaba quando o prazo termina. Do outro lado, a lei excepcional, que acaba quando a circunst\xe2ncia cessa. Uma olha para o calend\xe1rio. A outra olha para a situa\xe7\xe3o que a fez nascer. O fim de cada uma acontece de um jeito diferente. Mas a consequ\xeancia para o fato antigo \xe9 igual nas duas. Quem agiu durante a vig\xeancia responde depois do fim.\\n\\nExemplo resolvido. Vamos resolver um exemplo, passo a passo. Regra s\xf3 durante a emerg\xeancia. Durante uma calamidade, uma lei tempor\xe1ria pune certa conduta. Quem a pratica naquele per\xedodo responde por ela mesmo se o julgamento ocorrer depois que a calamidade acabou. Pergunta um, a lei era tempor\xe1ria? Sim. Pergunta dois, o fato foi durante a vig\xeancia? Sim. Ent\xe3o a lei se aplica, mesmo com o julgamento depois do fim. Agora o exemplo contr\xe1rio. Outra pessoa faz o mesmo depois da calamidade. Nesse caso, a lei tempor\xe1ria j\xe1 n\xe3o estava valendo. Logo, ela n\xe3o se aplica a esse fato novo.\\n\\nPegadinhas de prova. Cuidado com as trocas que a prova adora fazer. Primeira pegadinha, dizer que o fim da lei apaga o fato antigo. N\xe3o apaga, ela se aplica ao fato da vig\xeancia. Segunda pegadinha, trocar a data do fato pela data do julgamento. O que conta \xe9 quando o fato foi praticado. Terceira pegadinha, confundir tempor\xe1ria com excepcional. Tempor\xe1ria tem prazo, excepcional depende da circunst\xe2ncia. Quarta pegadinha, aplicar a lei a fato posterior ao fim dela. Depois do fim, ela s\xf3 alcan\xe7a quem agiu durante a vig\xeancia.\\n\\nPerguntas para responder de cabe\xe7a. Agora pause na sua cabe\xe7a e responda sem olhar. Primeira pergunta, a lei acabou e o fato foi durante ela. Aplica? Resposta, sim, ela se aplica ao fato da vig\xeancia. Segunda pergunta, e se o fato foi depois do fim da lei? Resposta, n\xe3o, essa lei n\xe3o alcan\xe7a fato posterior ao fim dela. Terceira pergunta, o que separa a tempor\xe1ria da excepcional? Resposta, a tempor\xe1ria tem prazo, a excepcional depende da circunst\xe2ncia. Se voc\xea acertou as tr\xeas, o artigo j\xe1 \xe9 seu.\\n\\nOnde as pessoas travam. Repare onde quase todo mundo trava. Trava um, achar que lei que acabou n\xe3o serve para mais nada. Conserto, n\xe3o vale para fato novo, mas vale para o antigo. Trava dois, olhar s\xf3 para a data do julgamento. Conserto, volte sempre para a data em que o fato foi praticado. Trava tr\xeas, misturar prazo com circunst\xe2ncia. Conserto, calend\xe1rio de um lado, emerg\xeancia do outro.\\n\\nEnsine de volta. Agora ensine de volta, como se explicasse para um amigo. Diga assim, tem lei que j\xe1 nasce para acabar. Mesmo assim, quem descumpriu enquanto ela valia responde por ela. O julgamento pode vir depois, o que conta \xe9 a data do fato. Se voc\xea consegue explicar assim, sem ler, voc\xea aprendeu de verdade.\\n\\nPara guardar. Para guardar, repita a f\xf3rmula comigo. Lei tempor\xe1ria ou excepcional, fato durante a vig\xeancia. Mesmo depois do fim, ela se aplica. Fato depois do fim, ela n\xe3o alcan\xe7a. A data do fato manda, n\xe3o a do julgamento. Esse \xe9 o artigo terceiro do C\xf3digo Penal. Na pr\xf3xima, a gente continua a partir daqui.",A.b6j)
A.bgs=new B.T(0,0.64,5.76,"Se o disparo \xe9 hoje e a morte s\xf3 vem dias depois, qual \xe9 o dia do crime?",G.aZ,null)
A.bhe=new B.T(0,5.76,8.53,"Hoje \xe9 o artigo quarto do C\xf3digo Penal.",G.c0,null)
A.bfU=new B.T(0,8.53,11.73,"A ep\xedgrafe dele \xe9 bem direta, tempo do crime.",E.u,null)
A.bb2=new B.T(0,11.73,15.92,"Ele marca no calend\xe1rio o momento que a lei vai considerar.",E.u,null)
A.bio=new B.T(1,15.92,17.59,"Uma cena da vida real.",G.aZ,null)
A.bi4=new B.T(1,17.59,21.93,"Imagine uma pessoa que atira em outra numa segunda-feira.",E.u,null)
A.beX=new B.T(1,21.93,26.11,"A v\xedtima fica internada, lutando pela vida no hospital.",E.u,null)
A.bi9=new B.T(1,26.11,29.91,"S\xf3 na sexta-feira, infelizmente, ela vem a morrer.",E.u,null)
A.bkP=new B.T(1,29.91,33.56,"A\xed vem a pergunta que parece simples, mas n\xe3o \xe9.",E.u,null)
A.bkn=new B.T(1,33.56,38.42,"O crime aconteceu na segunda, no disparo, ou na sexta, na morte?",E.u,null)
A.bi_=new B.T(1,38.42,43.44,"Guarde essa cena, porque o artigo quarto responde exatamente isso.",E.u,null)
A.bbL=new B.T(2,43.44,44.61,"Texto oficial.",G.aZ,null)
A.bjD=new B.T(2,44.61,48.62,y.W,I.je,null)
A.bhd=new B.T(2,48.62,53.71,"Considera-se praticado o crime no momento da a\xe7\xe3o ou omiss\xe3o,",I.je,null)
A.be_=new B.T(2,53.71,57.39,"ainda que outro seja o momento do resultado.",E.u,null)
A.bak=new B.T(2,57.39,59.56,"\xc9 uma frase s\xf3, bem curta.",E.u,null)
A.bgI=new B.T(2,59.56,63.99,"Mas ela escolhe um lado, e escolhe sem deixar d\xfavida.",E.u,null)
A.bi5=new B.T(2,63.99,65.74,"Guarde tr\xeas palavras.",E.u,null)
A.bg6=new B.T(2,65.74,67.08,"Momento da a\xe7\xe3o.",G.ez,null)
A.bhD=new B.T(2,67.08,68.67,"Momento da omiss\xe3o.",G.ez,null)
A.baO=new B.T(2,68.67,70.84,"Resultado depois n\xe3o muda.",G.ez,null)
A.bgz=new B.T(3,70.84,73.64,"A ideia central, em linguagem simples.",G.aZ,null)
A.bji=new B.T(3,73.64,76.58,"Em palavras bem simples, funciona assim.",E.u,null)
A.bcK=new B.T(3,76.58,79.96,"O crime \xe9 contado no dia em que a pessoa agiu.",E.u,null)
A.baz=new B.T(3,79.96,83.28,"Ou no dia em que ela deveria agir e n\xe3o agiu.",E.u,null)
A.bet=new B.T(3,83.28,87.54,"Se o resultado s\xf3 aparece depois, isso n\xe3o empurra a data.",E.u,null)
A.bbq=new B.T(3,87.54,91.52,"A data do crime fica presa ao comportamento da pessoa.",E.u,null)
A.bfO=new B.T(3,91.52,94.68,"Resultado tardio n\xe3o muda o tempo do crime.",E.u,null)
A.bc9=new B.T(4,94.68,96.65,"Uma analogia do dia a dia.",G.aZ,null)
A.bks=new B.T(4,96.65,99.46,"Pense numa carta colocada no correio.",E.u,null)
A.bkD=new B.T(4,99.46,103.72,"Voc\xea escreve, fecha o envelope e posta na segunda-feira.",E.u,null)
A.bdF=new B.T(4,103.72,107.51,"A carta s\xf3 chega na casa da pessoa na sexta-feira.",E.u,null)
A.bkM=new B.T(4,107.51,112.15,"Se algu\xe9m perguntar quando voc\xea enviou, a resposta \xe9 segunda.",E.u,null)
A.beo=new B.T(4,112.15,115.26,"A chegada tardia n\xe3o muda o dia do envio.",E.u,null)
A.bgQ=new B.T(4,115.26,117.16,"Com o crime \xe9 igualzinho.",E.u,null)
A.bi0=new B.T(4,117.16,121.03,"Vale o dia em que a pessoa fez, ou deixou de fazer.",E.u,null)
A.bcO=new B.T(4,121.03,124.6,"O dia em que o efeito aparece \xe9 outra hist\xf3ria.",E.u,null)
A.ba6=new B.T(5,124.6,126.74,"Desmontando as duas metades.",G.aZ,null)
A.biE=new B.T(5,126.74,130.26,"Agora vamos separar as duas metades do artigo.",E.u,null)
A.bav=new B.T(5,130.26,133.62,"A primeira metade aponta o momento que vale.",E.u,null)
A.be2=new B.T(5,133.62,136.22,"\xc9 o momento da a\xe7\xe3o ou da omiss\xe3o.",E.u,null)
A.bjC=new B.T(5,136.22,140.19,"A\xe7\xe3o \xe9 fazer alguma coisa, como disparar ou agredir.",E.u,null)
A.bgi=new B.T(5,140.19,144.16,"Omiss\xe3o \xe9 deixar de fazer o que a lei mandava fazer.",E.u,null)
A.bbZ=new B.T(5,144.16,147.22,"A segunda metade afasta o outro momento.",E.u,null)
A.bjx=new B.T(5,147.22,150.58,"Ainda que outro seja o momento do resultado.",E.u,null)
A.bla=new B.T(5,150.58,154.33,"Resultado \xe9 o efeito, como a morte ou o preju\xedzo.",E.u,null)
A.ber=new B.T(5,154.33,157.92,"Mesmo que ele venha dias, meses ou anos depois.",E.u,null)
A.baI=new B.T(5,157.92,160.75,"Quem manda na data \xe9 o comportamento.",E.u,null)
A.bfZ=new B.T(5,160.75,163.88,"O resultado, sozinho, n\xe3o muda essa data.",E.u,null)
A.bcG=new B.T(6,163.88,165.62,"Os termos, um por um.",G.aZ,null)
A.bl3=new B.T(6,165.62,168.59,"Vamos traduzir as palavras dif\xedceis.",E.u,null)
A.bjq=new B.T(6,168.59,173.14,"A\xe7\xe3o \xe9 o comportamento de fazer, de agir no mundo real.",E.u,null)
A.bh_=new B.T(6,173.14,177.35,"Omiss\xe3o \xe9 o comportamento de n\xe3o fazer o que devia.",E.u,null)
A.bix=new B.T(6,177.35,182.06,"Resultado \xe9 a consequ\xeancia que aparece depois da conduta.",E.u,null)
A.bcM=new B.T(6,182.06,186.36,"Momento \xe9 o ponto no tempo, o dia e a hora marcados.",E.u,null)
A.bfA=new B.T(6,186.36,190.74,"Praticado quer dizer realizado, cometido pela pessoa.",E.u,null)
A.bkh=new B.T(6,190.74,195.2,"Juntando tudo, a data \xe9 a da conduta, n\xe3o a do efeito.",E.u,null)
A.bj4=new B.T(7,195.2,197.69,"O caminho de decis\xe3o, sim ou n\xe3o.",G.aZ,null)
A.beC=new B.T(7,197.69,201.46,y.p,E.u,null)
A.bdB=new B.T(7,201.46,205.83,"Primeira pergunta, quando a pessoa agiu ou deixou de agir?",E.u,null)
A.bhZ=new B.T(7,205.83,209.68,"Marque essa data, porque \xe9 ela que a lei considera.",E.u,null)
A.bgr=new B.T(7,209.68,213.68,"Segunda pergunta, o resultado aconteceu em outro dia?",E.u,null)
A.bfo=new B.T(7,213.68,217.45,"Se a resposta for sim, n\xe3o troque a data por isso.",E.u,null)
A.bkF=new B.T(7,217.45,221.45,"Se a resposta for n\xe3o, a data continua sendo a mesma.",E.u,null)
A.bbj=new B.T(7,221.45,225.29,"Nos dois casos, quem decide \xe9 o momento da conduta.",E.u,null)
A.biU=new B.T(7,225.29,229.44,y.n,E.u,null)
A.bjE=new B.T(8,229.44,231.26,"Comparando lado a lado.",G.aZ,null)
A.beI=new B.T(8,231.26,234.9,"Compare os tr\xeas momentos para nunca confundir.",E.u,null)
A.baH=new B.T(8,234.9,238.86,"De um lado, a a\xe7\xe3o, o fazer da pessoa, e ela vale.",E.u,null)
A.bh1=new B.T(8,238.86,243.92,"Do outro lado, a omiss\xe3o, o n\xe3o fazer devido, e ela tamb\xe9m vale.",E.u,null)
A.beW=new B.T(8,243.92,248.12,"Bem longe dos dois, o resultado, que pode vir depois.",E.u,null)
A.bgm=new B.T(8,248.12,251.2,"A\xe7\xe3o e omiss\xe3o marcam o tempo do crime.",E.u,null)
A.bkq=new B.T(8,251.2,254.84,"O resultado apenas mostra o efeito da conduta.",E.u,null)
A.bbt=new B.T(8,254.84,258.33,"Um lado olha para o comportamento da pessoa.",E.u,null)
A.bgM=new B.T(8,258.33,262.52,"O outro olha para a consequ\xeancia que apareceu depois.",E.u,null)
A.bkH=new B.T(9,262.52,263.89,"Exemplo resolvido.",G.aZ,null)
A.baj=new B.T(9,263.89,266.93,"Vamos resolver o exemplo, passo a passo.",E.u,null)
A.baS=new B.T(9,266.93,270.27,"O t\xedtulo dele \xe9, disparo hoje, morte depois.",E.u,null)
A.bej=new B.T(9,270.27,275.06,"Uma pessoa atira em outra no \xfaltimo dia de vig\xeancia de uma lei.",E.u,null)
A.ble=new B.T(9,275.06,278.41,"A v\xedtima morre dias depois, j\xe1 sob lei nova.",E.u,null)
A.bhl=new B.T(9,278.41,282.21,"Pergunta um, quando foi a a\xe7\xe3o? No dia do disparo.",E.u,null)
A.bjv=new B.T(9,282.21,286.84,"Pergunta dois, quando foi o resultado? Dias depois, na morte.",E.u,null)
A.bdJ=new B.T(9,286.84,290.04,"Pelo artigo quarto, vale o dia do disparo.",E.u,null)
A.bkK=new B.T(9,290.04,292.93,"\xc9 esse dia que marca o tempo do crime.",E.u,null)
A.bd0=new B.T(9,292.93,296.88,"A lei nova, do dia da morte, n\xe3o muda essa marca\xe7\xe3o.",E.u,null)
A.bha=new B.T(9,296.88,301.06,"Repare que o resultado continua importando para o caso.",E.u,null)
A.bi7=new B.T(9,301.06,304.48,"Ele s\xf3 n\xe3o serve para trocar a data do crime.",E.u,null)
A.bel=new B.T(10,304.48,306.04,"Pegadinhas de prova.",G.aZ,null)
A.bec=new B.T(10,306.04,309.63,y.N,E.u,null)
A.bdj=new B.T(10,309.63,313.84,"Primeira pegadinha, dizer que vale o dia do resultado.",E.u,null)
A.bgB=new B.T(10,313.84,317.58,"\xc9 o contr\xe1rio, vale o dia da a\xe7\xe3o ou da omiss\xe3o.",E.u,null)
A.bfd=new B.T(10,317.58,322.03,"Segunda pegadinha, esquecer a omiss\xe3o e falar s\xf3 da a\xe7\xe3o.",E.u,null)
A.bgS=new B.T(10,322.03,326.55,"Quem devia agir e n\xe3o agiu tamb\xe9m tem seu momento marcado.",E.u,null)
A.bkr=new B.T(10,326.55,331.54,"Terceira pegadinha, confundir tempo do crime com lugar do crime.",E.u,null)
A.bew=new B.T(10,331.54,335.21,"Aqui a pergunta \xe9 quando, e n\xe3o onde aconteceu.",E.u,null)
A.ba9=new B.T(10,335.21,339.81,"Quarta pegadinha, achar que resultado tardio apaga o crime.",E.u,null)
A.bfI=new B.T(10,339.81,343.4,"N\xe3o apaga, ele s\xf3 n\xe3o muda a data considerada.",E.u,null)
A.bjY=new B.T(11,343.4,346.02,"Perguntas para responder de cabe\xe7a.",G.aZ,null)
A.bip=new B.T(11,346.02,349.54,y.g,E.u,null)
A.blh=new B.T(11,349.54,353.65,"Primeira pergunta, qual momento marca o tempo do crime?",E.u,null)
A.beD=new B.T(11,353.65,356.8,"Resposta, o momento da a\xe7\xe3o ou da omiss\xe3o.",E.u,null)
A.beY=new B.T(11,356.8,360.69,"Segunda pergunta, e se o resultado vier dias depois?",E.u,null)
A.bgH=new B.T(11,360.69,364.36,"Resposta, a data n\xe3o muda, continua a da conduta.",E.u,null)
A.bdy=new B.T(11,364.36,368.85,"Terceira pergunta, omiss\xe3o tamb\xe9m conta para marcar o tempo?",E.u,null)
A.bjo=new B.T(11,368.85,372.74,"Resposta, conta sim, est\xe1 escrita no pr\xf3prio artigo.",E.u,null)
A.blb=new B.T(11,372.74,375.96,y.q,E.u,null)
A.baE=new B.T(12,375.96,377.63,"Onde as pessoas travam.",G.aZ,null)
A.beQ=new B.T(12,377.63,380.16,"Repare onde quase todo mundo trava.",E.u,null)
A.bkk=new B.T(12,380.16,383.56,"Trava um, olhar para a morte e marcar esse dia.",E.u,null)
A.bbV=new B.T(12,383.56,387.54,"Conserto, volte para o disparo, que \xe9 a a\xe7\xe3o da pessoa.",E.u,null)
A.b9N=new B.T(12,387.54,391.17,"Trava dois, achar que omiss\xe3o n\xe3o \xe9 comportamento.",E.u,null)
A.bd2=new B.T(12,391.17,395.73,"Conserto, n\xe3o fazer o devido tamb\xe9m \xe9 conduta, e marca o tempo.",E.u,null)
A.bax=new B.T(12,395.73,399.56,"Trava tr\xeas, misturar a data do crime com a do efeito.",E.u,null)
A.bjP=new B.T(12,399.56,404.56,"Conserto, conduta de um lado, resultado do outro, cada um no seu dia.",E.u,null)
A.bcE=new B.T(13,404.56,405.74,"Ensine de volta.",G.aZ,null)
A.bd6=new B.T(13,405.74,409.89,y.r,E.u,null)
A.beL=new B.T(13,409.89,414.11,"Diga com suas palavras, o crime vale pelo dia da conduta.",E.u,null)
A.bfg=new B.T(13,414.11,418.26,"Se a pessoa agiu hoje e o efeito veio depois, fica hoje.",E.u,null)
A.bih=new B.T(13,418.26,422.48,"E se ela devia agir e n\xe3o agiu, vale o dia dessa omiss\xe3o.",E.u,null)
A.baq=new B.T(13,422.48,427.44,y.k,E.u,null)
A.bg2=new B.T(14,427.44,428.46,"Para guardar.",G.aZ,null)
A.b9M=new B.T(14,428.46,431.43,"Para guardar, repita a f\xf3rmula comigo.",G.c0,null)
A.beE=new B.T(14,431.43,434.87,"A\xe7\xe3o ou omiss\xe3o, \xe9 a\xed que o crime \xe9 contado.",G.c0,null)
A.bcR=new B.T(14,434.87,437.76,"Resultado depois, a data n\xe3o se move.",G.c0,null)
A.bf5=new B.T(14,437.76,441.35,"Conduta marca o tempo, efeito n\xe3o troca o dia.",G.c0,null)
A.bk3=new B.T(14,441.35,444.71,"Disparo hoje, morte depois, vale o disparo.",G.c0,null)
A.bgg=new B.T(14,444.71,447.76,"Esse \xe9 o artigo quarto do C\xf3digo Penal.",G.c0,null)
A.bgq=new B.T(14,447.76,451.22,y.i,G.c0,null)
A.cfU=w([A.a1w,A.bgs,A.bhe,A.bfU,A.bb2,A.bio,A.bi4,A.beX,A.bi9,A.bkP,A.bkn,A.bi_,A.bbL,A.bjD,A.bhd,A.be_,A.bak,A.bgI,A.bi5,A.bg6,A.bhD,A.baO,A.bgz,A.bji,A.bcK,A.baz,A.bet,A.bbq,A.bfO,A.bc9,A.bks,A.bkD,A.bdF,A.bkM,A.beo,A.bgQ,A.bi0,A.bcO,A.ba6,A.biE,A.bav,A.be2,A.bjC,A.bgi,A.bbZ,A.bjx,A.bla,A.ber,A.baI,A.bfZ,A.bcG,A.bl3,A.bjq,A.bh_,A.bix,A.bcM,A.bfA,A.bkh,A.bj4,A.beC,A.bdB,A.bhZ,A.bgr,A.bfo,A.bkF,A.bbj,A.biU,A.bjE,A.beI,A.baH,A.bh1,A.beW,A.bgm,A.bkq,A.bbt,A.bgM,A.bkH,A.baj,A.baS,A.bej,A.ble,A.bhl,A.bjv,A.bdJ,A.bkK,A.bd0,A.bha,A.bi7,A.bel,A.bec,A.bdj,A.bgB,A.bfd,A.bgS,A.bkr,A.bew,A.ba9,A.bfI,A.bjY,A.bip,A.blh,A.beD,A.beY,A.bgH,A.bdy,A.bjo,A.blb,A.baE,A.beQ,A.bkk,A.bbV,A.b9N,A.bd2,A.bax,A.bjP,A.bcE,A.bd6,A.beL,A.bfg,A.bih,A.baq,A.bg2,A.b9M,A.beE,A.bcR,A.bf5,A.bk3,A.bgg,A.bgq],x.I)
A.cei=w(["","O que \xe9","Marca o tempo do crime?"],x.s)
A.c_m=w(["A\xe7\xe3o","O fazer da pessoa","Sim, \xe9 esse o momento"],x.s)
A.cKV=w(["Omiss\xe3o","O n\xe3o fazer o que devia","Sim, tamb\xe9m marca"],x.s)
A.cHY=w(["Resultado","O efeito que vem depois","N\xe3o, n\xe3o muda a data"],x.s)
A.c5j=w([A.c_m,A.cKV,A.cHY],x.E)
A.dQE=new H.oY("Artigo 4\xba do CP, o tempo do crime",A.cei,A.c5j)
A.cZX=new C.dx([8,A.dQE],x.V)
A.cEK=w(["Qual momento marca o tempo do crime?","E se o resultado acontecer dias depois da conduta?","Omiss\xe3o tamb\xe9m conta para marcar o tempo do crime?","No disparo hoje e morte depois, qual dia vale?","Tempo do crime \xe9 o mesmo que lugar do crime?"],x.s)
A.c3O=w(["O momento da a\xe7\xe3o ou da omiss\xe3o. \xc9 a data do comportamento da pessoa que a lei considera.","A data n\xe3o muda. O artigo diz isso com todas as letras, ainda que outro seja o momento do resultado.","Conta sim. N\xe3o fazer o que a lei mandava tamb\xe9m \xe9 conduta, e o momento dessa omiss\xe3o marca o tempo.","Vale o dia do disparo, que \xe9 o dia da a\xe7\xe3o. A morte dias depois \xe9 o resultado, e resultado n\xe3o troca a data.","N\xe3o. Aqui a pergunta \xe9 quando o crime foi praticado. Onde ele aconteceu \xe9 outra pergunta, de outro artigo."],x.s)
A.dRT=new H.i0("Tempo do crime","A ep\xedgrafe do artigo quarto. \xc9 a marca\xe7\xe3o de quando o crime \xe9 considerado praticado, para a lei saber qual data considerar.")
A.dRW=new H.i0("A\xe7\xe3o","O comportamento de fazer alguma coisa no mundo real, como disparar ou agredir. O momento da a\xe7\xe3o marca o tempo do crime.")
A.dRN=new H.i0("Omiss\xe3o","Deixar de fazer o que a lei mandava fazer. N\xe3o fazer o devido tamb\xe9m \xe9 conduta, e o momento da omiss\xe3o tamb\xe9m marca o tempo.")
A.dRM=new H.i0("Resultado","A consequ\xeancia que aparece depois da conduta, como a morte ou o preju\xedzo. Mesmo vindo dias depois, ele n\xe3o muda a data do crime.")
A.dRJ=new H.i0("Momento","O ponto no tempo, o dia e a hora marcados. No artigo quarto, o momento que vale \xe9 o da conduta, n\xe3o o do efeito.")
A.dRw=new H.i0("Conduta","O comportamento da pessoa, fazendo ou deixando de fazer. \xc9 ela, e n\xe3o o resultado, que fixa o tempo do crime.")
A.cbe=w([A.dRT,A.dRW,A.dRN,A.dRM,A.dRJ,A.dRw],x.R)
A.b6h=new H.Dr("O crime se considera praticado no momento da a\xe7\xe3o ou omiss\xe3o","Para a lei penal, o tempo do crime \xe9 o momento da a\xe7\xe3o ou da omiss\xe3o, ainda que o resultado aconte\xe7a em outro momento.","\xc9 a teoria da atividade. Ela define qual lei se aplica quando a lei muda entre a conduta e o resultado, e tamb\xe9m importa para imputabilidade e prescri\xe7\xe3o em outros contextos. O que conta \xe9 quando o agente agiu ou deixou de agir, n\xe3o quando o efeito apareceu.",A.cEK,A.c3O,"Conduta de um lado, resultado do outro, cada um no seu dia. Quem marca o tempo do crime \xe9 a a\xe7\xe3o ou a omiss\xe3o, e o efeito que vem depois n\xe3o move essa data.","A\xe7\xe3o ou omiss\xe3o = tempo do crime\nResultado depois \u2260 tempo do crime","Quem decide o tempo do crime \xe9 a conduta. O efeito pode vir depois, sem trocar o dia que a lei considera.",N.aeF,A.cbe,"Disparo hoje, morte depois","Uma pessoa atira em outra no \xfaltimo dia de vig\xeancia de uma lei. A v\xedtima morre dias depois, j\xe1 sob lei nova. Para o tempo do crime, vale o dia do disparo.")
A.aE_=new D.Hg("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/lei-seca/cp-artigo-4-droll-barge.mp3",A.cfU,A.cZX,"Abertura. Se o disparo \xe9 hoje e a morte s\xf3 vem dias depois, qual \xe9 o dia do crime? Hoje \xe9 o artigo quarto do C\xf3digo Penal. A ep\xedgrafe dele \xe9 bem direta, tempo do crime. Ele marca no calend\xe1rio o momento que a lei vai considerar.\\n\\nUma cena da vida real. Imagine uma pessoa que atira em outra numa segunda-feira. A v\xedtima fica internada, lutando pela vida no hospital. S\xf3 na sexta-feira, infelizmente, ela vem a morrer. A\xed vem a pergunta que parece simples, mas n\xe3o \xe9. O crime aconteceu na segunda, no disparo, ou na sexta, na morte? Guarde essa cena, porque o artigo quarto responde exatamente isso.\\n\\nTexto oficial. Leia comigo o texto da lei, palavra por palavra. Considera-se praticado o crime no momento da a\xe7\xe3o ou omiss\xe3o, ainda que outro seja o momento do resultado. \xc9 uma frase s\xf3, bem curta. Mas ela escolhe um lado, e escolhe sem deixar d\xfavida. Guarde tr\xeas palavras. Momento da a\xe7\xe3o. Momento da omiss\xe3o. Resultado depois n\xe3o muda.\\n\\nA ideia central, em linguagem simples. Em palavras bem simples, funciona assim. O crime \xe9 contado no dia em que a pessoa agiu. Ou no dia em que ela deveria agir e n\xe3o agiu. Se o resultado s\xf3 aparece depois, isso n\xe3o empurra a data. A data do crime fica presa ao comportamento da pessoa. Resultado tardio n\xe3o muda o tempo do crime.\\n\\nUma analogia do dia a dia. Pense numa carta colocada no correio. Voc\xea escreve, fecha o envelope e posta na segunda-feira. A carta s\xf3 chega na casa da pessoa na sexta-feira. Se algu\xe9m perguntar quando voc\xea enviou, a resposta \xe9 segunda. A chegada tardia n\xe3o muda o dia do envio. Com o crime \xe9 igualzinho. Vale o dia em que a pessoa fez, ou deixou de fazer. O dia em que o efeito aparece \xe9 outra hist\xf3ria.\\n\\nDesmontando as duas metades. Agora vamos separar as duas metades do artigo. A primeira metade aponta o momento que vale. \xc9 o momento da a\xe7\xe3o ou da omiss\xe3o. A\xe7\xe3o \xe9 fazer alguma coisa, como disparar ou agredir. Omiss\xe3o \xe9 deixar de fazer o que a lei mandava fazer. A segunda metade afasta o outro momento. Ainda que outro seja o momento do resultado. Resultado \xe9 o efeito, como a morte ou o preju\xedzo. Mesmo que ele venha dias, meses ou anos depois. Quem manda na data \xe9 o comportamento. O resultado, sozinho, n\xe3o muda essa data.\\n\\nOs termos, um por um. Vamos traduzir as palavras dif\xedceis. A\xe7\xe3o \xe9 o comportamento de fazer, de agir no mundo real. Omiss\xe3o \xe9 o comportamento de n\xe3o fazer o que devia. Resultado \xe9 a consequ\xeancia que aparece depois da conduta. Momento \xe9 o ponto no tempo, o dia e a hora marcados. Praticado quer dizer realizado, cometido pela pessoa. Juntando tudo, a data \xe9 a da conduta, n\xe3o a do efeito.\\n\\nO caminho de decis\xe3o, sim ou n\xe3o. Quando cair um caso, percorra este caminho comigo. Primeira pergunta, quando a pessoa agiu ou deixou de agir? Marque essa data, porque \xe9 ela que a lei considera. Segunda pergunta, o resultado aconteceu em outro dia? Se a resposta for sim, n\xe3o troque a data por isso. Se a resposta for n\xe3o, a data continua sendo a mesma. Nos dois casos, quem decide \xe9 o momento da conduta. Duas perguntas, nessa ordem, resolvem o artigo inteiro.\\n\\nComparando lado a lado. Compare os tr\xeas momentos para nunca confundir. De um lado, a a\xe7\xe3o, o fazer da pessoa, e ela vale. Do outro lado, a omiss\xe3o, o n\xe3o fazer devido, e ela tamb\xe9m vale. Bem longe dos dois, o resultado, que pode vir depois. A\xe7\xe3o e omiss\xe3o marcam o tempo do crime. O resultado apenas mostra o efeito da conduta. Um lado olha para o comportamento da pessoa. O outro olha para a consequ\xeancia que apareceu depois.\\n\\nExemplo resolvido. Vamos resolver o exemplo, passo a passo. O t\xedtulo dele \xe9, disparo hoje, morte depois. Uma pessoa atira em outra no \xfaltimo dia de vig\xeancia de uma lei. A v\xedtima morre dias depois, j\xe1 sob lei nova. Pergunta um, quando foi a a\xe7\xe3o? No dia do disparo. Pergunta dois, quando foi o resultado? Dias depois, na morte. Pelo artigo quarto, vale o dia do disparo. \xc9 esse dia que marca o tempo do crime. A lei nova, do dia da morte, n\xe3o muda essa marca\xe7\xe3o. Repare que o resultado continua importando para o caso. Ele s\xf3 n\xe3o serve para trocar a data do crime.\\n\\nPegadinhas de prova. Cuidado com as trocas que a prova adora fazer. Primeira pegadinha, dizer que vale o dia do resultado. \xc9 o contr\xe1rio, vale o dia da a\xe7\xe3o ou da omiss\xe3o. Segunda pegadinha, esquecer a omiss\xe3o e falar s\xf3 da a\xe7\xe3o. Quem devia agir e n\xe3o agiu tamb\xe9m tem seu momento marcado. Terceira pegadinha, confundir tempo do crime com lugar do crime. Aqui a pergunta \xe9 quando, e n\xe3o onde aconteceu. Quarta pegadinha, achar que resultado tardio apaga o crime. N\xe3o apaga, ele s\xf3 n\xe3o muda a data considerada.\\n\\nPerguntas para responder de cabe\xe7a. Agora pause na sua cabe\xe7a e responda sem olhar. Primeira pergunta, qual momento marca o tempo do crime? Resposta, o momento da a\xe7\xe3o ou da omiss\xe3o. Segunda pergunta, e se o resultado vier dias depois? Resposta, a data n\xe3o muda, continua a da conduta. Terceira pergunta, omiss\xe3o tamb\xe9m conta para marcar o tempo? Resposta, conta sim, est\xe1 escrita no pr\xf3prio artigo. Se voc\xea acertou as tr\xeas, o artigo j\xe1 \xe9 seu.\\n\\nOnde as pessoas travam. Repare onde quase todo mundo trava. Trava um, olhar para a morte e marcar esse dia. Conserto, volte para o disparo, que \xe9 a a\xe7\xe3o da pessoa. Trava dois, achar que omiss\xe3o n\xe3o \xe9 comportamento. Conserto, n\xe3o fazer o devido tamb\xe9m \xe9 conduta, e marca o tempo. Trava tr\xeas, misturar a data do crime com a do efeito. Conserto, conduta de um lado, resultado do outro, cada um no seu dia.\\n\\nEnsine de volta. Agora ensine de volta, como se explicasse para um amigo. Diga com suas palavras, o crime vale pelo dia da conduta. Se a pessoa agiu hoje e o efeito veio depois, fica hoje. E se ela devia agir e n\xe3o agiu, vale o dia dessa omiss\xe3o. Se voc\xea consegue explicar assim, sem ler, voc\xea aprendeu de verdade.\\n\\nPara guardar. Para guardar, repita a f\xf3rmula comigo. A\xe7\xe3o ou omiss\xe3o, \xe9 a\xed que o crime \xe9 contado. Resultado depois, a data n\xe3o se move. Conduta marca o tempo, efeito n\xe3o troca o dia. Disparo hoje, morte depois, vale o disparo. Esse \xe9 o artigo quarto do C\xf3digo Penal. Na pr\xf3xima, a gente continua a partir daqui.",A.b6h)
A.bl6=new B.T(0,0,0.68,"Abertura.",G.c0,null)
A.bie=new B.T(0,0.68,5.63,"Crime cometido num avi\xe3o brasileiro, fora do pa\xeds, segue qual lei?",G.aZ,null)
A.bbk=new B.T(0,5.63,8.56,"Hoje \xe9 o artigo quinto do C\xf3digo Penal.",G.c0,null)
A.bi1=new B.T(0,8.56,10.89,"O nome dele \xe9 territorialidade.",E.u,null)
A.bc1=new B.T(0,10.89,14.72,"E ele desenha o mapa de onde a lei brasileira vale.",E.u,null)
A.bbM=new B.T(1,14.72,16.36,"Uma cena da vida real.",G.aZ,null)
A.bk2=new B.T(1,16.36,20.9,"Imagine um avi\xe3o brasileiro, p\xfablico, voando bem longe daqui.",E.u,null)
A.bkm=new B.T(1,20.9,24.55,"L\xe1 dentro, durante o voo, algu\xe9m comete um crime.",E.u,null)
A.bc8=new B.T(1,24.55,26.93,"O avi\xe3o n\xe3o est\xe1 sobre o Brasil.",E.u,null)
A.bkW=new B.T(1,26.93,30.81,"Mesmo assim, a lei brasileira pode valer ali dentro?",E.u,null)
A.b9L=new B.T(1,30.81,35.72,"Guarde essa cena, porque o artigo quinto responde exatamente isso.",E.u,null)
A.bcm=new B.T(2,35.72,36.75,"Texto oficial.",G.aZ,null)
A.baw=new B.T(2,36.75,40.29,y.W,I.je,null)
A.bcL=new B.T(2,40.29,50.67,"Aplica-se a lei brasileira, sem preju\xedzo de conven\xe7\xf5es, tratados e regras de direito internacional, ao crime cometido no territ\xf3rio nacional.",I.je,null)
A.bbK=new B.T(2,50.67,78.95,"Par\xe1grafo primeiro, para os efeitos penais, consideram-se como extens\xe3o do territ\xf3rio nacional as embarca\xe7\xf5es e aeronaves brasileiras, de natureza p\xfablica ou a servi\xe7o do governo brasileiro onde quer que se encontrem, bem como as aeronaves e as embarca\xe7\xf5es brasileiras, mercantes ou de propriedade privada, que se achem, respectivamente, no espa\xe7o a\xe9reo correspondente ou em alto-mar.",E.u,null)
A.bjF=new B.T(2,78.95,100.24,"Par\xe1grafo segundo, \xe9 tamb\xe9m aplic\xe1vel a lei brasileira aos crimes praticados a bordo de aeronaves ou embarca\xe7\xf5es estrangeiras de propriedade privada, achando-se aquelas em pouso no territ\xf3rio nacional ou em v\xf4o no espa\xe7o a\xe9reo correspondente, e estas em porto ou mar territorial do Brasil.",E.u,null)
A.bb3=new B.T(2,100.24,101.79,"Guarde tr\xeas palavras.",E.u,null)
A.bcV=new B.T(2,101.79,103.26,"Territ\xf3rio nacional.",G.ez,null)
A.biR=new B.T(2,103.26,104.95,"Extens\xe3o do territ\xf3rio.",G.ez,null)
A.bac=new B.T(2,104.95,106.72,"Estrangeiro aqui dentro.",G.ez,null)
A.bhX=new B.T(3,106.72,109.55,"A ideia central, em linguagem simples.",G.aZ,null)
A.bh0=new B.T(3,109.55,112.54,"Em palavras bem simples, funciona assim.",E.u,null)
A.bfl=new B.T(3,112.54,117.08,"Crime cometido no territ\xf3rio nacional, vale a lei brasileira.",E.u,null)
A.bfn=new B.T(3,117.08,121.86,"Alguns navios e avi\xf5es brasileiros contam como peda\xe7o do Brasil.",E.u,null)
A.bdQ=new B.T(3,121.86,125.29,"Isso vale mesmo quando eles est\xe3o longe daqui.",E.u,null)
A.bgW=new B.T(3,125.29,128.27,"E estrangeiro privado aqui tamb\xe9m entra.",E.u,null)
A.bjQ=new B.T(3,128.27,132.52,"Resumindo, o lugar do crime \xe9 que chama a lei brasileira.",E.u,null)
A.bb4=new B.T(4,132.52,134.46,"Uma analogia do dia a dia.",G.aZ,null)
A.bfj=new B.T(4,134.46,137.14,"Pense na sua casa e nas regras dela.",E.u,null)
A.bkQ=new B.T(4,137.14,141.24,"Dentro da casa, valem as regras da casa, sem discuss\xe3o.",E.u,null)
A.bjm=new B.T(4,141.24,145.48,"Agora imagine um quintal que se move com voc\xea pelo mundo.",E.u,null)
A.ba_=new B.T(4,145.48,150.1,"O navio e o avi\xe3o p\xfablicos brasileiros s\xe3o esse quintal m\xf3vel.",E.u,null)
A.bg_=new B.T(4,150.1,154.27,"Onde eles estiverem, ali dentro vale a regra brasileira.",E.u,null)
A.be0=new B.T(4,154.27,159.93,"Se o navio estrangeiro privado est\xe1 no nosso porto, ele est\xe1 dentro da casa.",E.u,null)
A.bbX=new B.T(4,159.93,162.84,"E dentro da casa, vale a regra da casa.",E.u,null)
A.bbS=new B.T(5,162.84,164.88,"Desmontando em tr\xeas partes.",G.aZ,null)
A.bhR=new B.T(5,164.88,168.28,"Agora vamos separar as tr\xeas partes do artigo.",E.u,null)
A.beO=new B.T(5,168.28,171.31,"A primeira \xe9 o caput, a regra principal.",E.u,null)
A.bkG=new B.T(5,171.31,175.39,"Crime no territ\xf3rio nacional, lei brasileira aplicada.",E.u,null)
A.bjc=new B.T(5,175.39,180.68,"Ela diz, sem preju\xedzo de conven\xe7\xf5es, tratados e regras internacionais.",E.u,null)
A.bgd=new B.T(5,180.68,185.15,"Ou seja, acordos com outros pa\xedses continuam valendo junto.",E.u,null)
A.bjU=new B.T(5,185.15,188.62,"Segunda parte, par\xe1grafo primeiro, a extens\xe3o.",E.u,null)
A.bjn=new B.T(5,188.62,193.84,"Navio e avi\xe3o brasileiros p\xfablicos contam como Brasil onde estiverem.",E.u,null)
A.bgk=new B.T(5,193.84,198.6,"O mesmo vale para os que est\xe3o a servi\xe7o do governo brasileiro.",E.u,null)
A.baa=new B.T(5,198.6,202.99,"Privado ou mercante brasileiro s\xf3 conta em situa\xe7\xe3o certa.",E.u,null)
A.bis=new B.T(5,202.99,207.22,"Avi\xe3o no espa\xe7o a\xe9reo correspondente, navio em alto-mar.",E.u,null)
A.bdD=new B.T(5,207.22,211.69,"Terceira parte, par\xe1grafo segundo, estrangeiro aqui dentro.",E.u,null)
A.bfG=new B.T(5,211.69,216.83,"Avi\xe3o estrangeiro privado pousado aqui ou voando no nosso c\xe9u entra.",E.u,null)
A.biS=new B.T(5,216.83,222.12,"Navio estrangeiro privado no porto ou no mar territorial tamb\xe9m entra.",E.u,null)
A.beF=new B.T(6,222.12,223.82,"Os termos, um por um.",G.aZ,null)
A.bag=new B.T(6,223.82,226.73,"Vamos traduzir as palavras dif\xedceis.",E.u,null)
A.bdZ=new B.T(6,226.73,230.37,"Territorialidade \xe9 a regra do lugar do crime.",E.u,null)
A.bdU=new B.T(6,230.37,235.15,"Territ\xf3rio nacional \xe9 o espa\xe7o do Brasil, terra, mar e c\xe9u.",E.u,null)
A.bjS=new B.T(6,235.15,239.92,"Extens\xe3o \xe9 navio ou avi\xe3o brasileiro como peda\xe7o do Brasil.",E.u,null)
A.blf=new B.T(6,239.92,245.67,"Sem preju\xedzo quer dizer sem apagar os tratados e regras internacionais.",E.u,null)
A.bfb=new B.T(6,245.67,250.6,"Natureza p\xfablica \xe9 do governo, ou trabalhando a servi\xe7o dele.",E.u,null)
A.b9A=new B.T(6,250.6,255.22,"Alto-mar \xe9 o mar longe da costa, fora do mar territorial.",E.u,null)
A.bcl=new B.T(6,255.22,260.72,"Mercante \xe9 o navio de com\xe9rcio, que transporta carga ou passageiros.",E.u,null)
A.bk9=new B.T(7,260.72,263.05,"O caminho de decis\xe3o, sim ou n\xe3o.",G.aZ,null)
A.bcY=new B.T(7,263.05,266.59,y.p,E.u,null)
A.bcs=new B.T(7,266.59,270.4,"Primeira pergunta, o crime foi no territ\xf3rio nacional?",E.u,null)
A.bbU=new B.T(7,270.4,273.3,"Se sim, pare aqui, vale a lei brasileira.",E.u,null)
A.bl_=new B.T(7,273.3,275.56,"Se n\xe3o, fa\xe7a a segunda pergunta.",E.u,null)
A.bgb=new B.T(7,275.56,280.37,"Foi em navio ou avi\xe3o brasileiro, na situa\xe7\xe3o do par\xe1grafo primeiro?",E.u,null)
A.bgx=new B.T(7,280.37,284.33,"Se sim, \xe9 extens\xe3o do territ\xf3rio, vale a lei brasileira.",E.u,null)
A.baJ=new B.T(7,284.33,286.66,"Se n\xe3o, fa\xe7a a terceira pergunta.",E.u,null)
A.bhc=new B.T(7,286.66,291.33,"Foi a bordo de navio ou avi\xe3o estrangeiro privado, aqui no Brasil?",E.u,null)
A.bim=new B.T(7,291.33,295.07,"Se sim, vale a lei brasileira pelo par\xe1grafo segundo.",E.u,null)
A.bky=new B.T(7,295.07,298.68,"Tr\xeas n\xe3o, e este artigo n\xe3o chama a lei brasileira.",E.u,null)
A.bgC=new B.T(8,298.68,300.48,"Comparando lado a lado.",G.aZ,null)
A.bdw=new B.T(8,300.48,303.85,"Compare os tr\xeas lados para nunca confundir.",E.u,null)
A.bga=new B.T(8,303.85,309.1,"Primeiro lado, crime no territ\xf3rio nacional, lei brasileira direta.",E.u,null)
A.bij=new B.T(8,309.1,314.12,"Segundo lado, navio ou avi\xe3o brasileiro, extens\xe3o do territ\xf3rio.",E.u,null)
A.beG=new B.T(8,314.12,317.88,"Nesse lado, o p\xfablico vale onde quer que esteja.",E.u,null)
A.bk0=new B.T(8,317.88,322.35,"O privado ou mercante s\xf3 vale na situa\xe7\xe3o escrita na lei.",E.u,null)
A.bfu=new B.T(8,322.35,326.81,"Terceiro lado, estrangeiro privado aqui dentro do Brasil.",E.u,null)
A.bki=new B.T(8,326.81,331.6,"Pousado, voando no nosso c\xe9u, no porto ou no mar territorial.",E.u,null)
A.bhm=new B.T(8,331.6,335.2,"Nos tr\xeas lados, quem manda \xe9 o lugar do crime.",E.u,null)
A.bkp=new B.T(9,335.2,336.47,"Exemplo resolvido.",G.aZ,null)
A.beP=new B.T(9,336.47,339.38,y.I,E.u,null)
A.bkt=new B.T(9,339.38,341.22,"Crime em avi\xe3o brasileiro.",E.u,null)
A.bik=new B.T(9,341.22,346.6,"Um crime \xe9 cometido em aeronave brasileira p\xfablica durante voo fora do pa\xeds.",E.u,null)
A.bjw=new B.T(9,346.6,352.48,"Para efeitos penais, ela \xe9 extens\xe3o do territ\xf3rio nacional e vale a lei brasileira.",E.u,null)
A.baM=new B.T(9,352.48,356.94,"Pergunta um, foi no territ\xf3rio nacional? N\xe3o, foi fora do pa\xeds.",E.u,null)
A.bgG=new B.T(9,356.94,360.49,"Pergunta dois, \xe9 aeronave brasileira p\xfablica? Sim.",E.u,null)
A.bid=new B.T(9,360.49,365.16,"Ent\xe3o ela conta como extens\xe3o do territ\xf3rio, onde quer que esteja.",E.u,null)
A.bhQ=new B.T(9,365.16,369.62,"Resultado, aplica-se a lei brasileira, pelo par\xe1grafo primeiro.",E.u,null)
A.bbo=new B.T(9,369.62,374.72,"Se fosse avi\xe3o estrangeiro privado, voando longe daqui, seria diferente.",E.u,null)
A.bai=new B.T(9,374.72,378.05,"Ele n\xe3o estaria pousado aqui, nem no nosso c\xe9u.",E.u,null)
A.bc5=new B.T(9,378.05,382.16,"Nesse caso, o artigo quinto n\xe3o chamaria a lei brasileira.",E.u,null)
A.bb0=new B.T(10,382.16,383.62,"Pegadinhas de prova.",G.aZ,null)
A.bhS=new B.T(10,383.62,386.98,y.N,E.u,null)
A.bjR=new B.T(10,386.98,392.46,"Primeira pegadinha, achar que todo avi\xe3o brasileiro vale em qualquer lugar.",E.u,null)
A.bdn=new B.T(10,392.46,396.92,"O p\xfablico vale onde estiver, o privado s\xf3 na situa\xe7\xe3o da lei.",E.u,null)
A.baW=new B.T(10,396.92,401.81,"Segunda pegadinha, esquecer a palavra privada no par\xe1grafo segundo.",E.u,null)
A.bka=new B.T(10,401.81,405.46,"Estrangeiro que entra \xe9 o privado, aqui no Brasil.",E.u,null)
A.beZ=new B.T(10,405.46,410.58,"Terceira pegadinha, ler sem preju\xedzo como se a lei brasileira sumisse.",E.u,null)
A.bf8=new B.T(10,410.58,414.52,"N\xe3o some, os tratados continuam valendo junto com ela.",E.u,null)
A.bk6=new B.T(10,414.52,418.9,"Quarta pegadinha, tratar a extens\xe3o como se fosse para tudo.",E.u,null)
A.blg=new B.T(10,418.9,423.36,"A lei diz, para os efeitos penais, \xe9 s\xf3 para o Direito Penal.",E.u,null)
A.bd3=new B.T(11,423.36,425.96,"Perguntas para responder de cabe\xe7a.",G.aZ,null)
A.bju=new B.T(11,425.96,429.45,y.g,E.u,null)
A.bl1=new B.T(11,429.45,434.13,"Primeira pergunta, crime no territ\xf3rio nacional, qual lei vale?",E.u,null)
A.bkO=new B.T(11,434.13,437.63,"Resposta, a lei brasileira, \xe9 a regra do caput.",E.u,null)
A.biA=new B.T(11,437.63,443.13,"Segunda pergunta, avi\xe3o brasileiro p\xfablico, longe daqui, conta como o qu\xea?",E.u,null)
A.bir=new B.T(11,443.13,447.81,"Resposta, extens\xe3o do territ\xf3rio nacional, para efeitos penais.",E.u,null)
A.beh=new B.T(11,447.81,453.16,"Terceira pergunta, navio estrangeiro privado no porto brasileiro, entra?",E.u,null)
A.biC=new B.T(11,453.16,457.76,"Resposta, entra, vale a lei brasileira pelo par\xe1grafo segundo.",E.u,null)
A.bbp=new B.T(11,457.76,460.96,y.q,E.u,null)
A.bbN=new B.T(12,460.96,462.83,"Onde as pessoas travam.",G.aZ,null)
A.beg=new B.T(12,462.83,465.66,"Repare onde quase todo mundo trava.",E.u,null)
A.bhs=new B.T(12,465.66,470.05,"Trava um, misturar o p\xfablico com o privado brasileiro.",E.u,null)
A.bda=new B.T(12,470.05,475.16,"Conserto, p\xfablico onde estiver, privado s\xf3 na situa\xe7\xe3o escrita.",E.u,null)
A.bfD=new B.T(12,475.16,479.62,"Trava dois, achar que estrangeiro nunca entra na regra.",E.u,null)
A.bfH=new B.T(12,479.62,483.92,"Conserto, estrangeiro privado aqui dentro entra, sim.",E.u,null)
A.bf7=new B.T(12,483.92,488.05,"Trava tr\xeas, pular a ressalva dos tratados no caput.",E.u,null)
A.bjb=new B.T(12,488.05,492.84,"Conserto, vale sem apagar tratados e regras internacionais.",E.u,null)
A.bbW=new B.T(13,492.84,493.97,"Ensine de volta.",G.aZ,null)
A.bey=new B.T(13,493.97,497.91,y.r,E.u,null)
A.baZ=new B.T(13,497.91,501.64,"Diga com suas palavras, vale a lei do lugar do crime.",E.u,null)
A.bfE=new B.T(13,501.64,506.64,"No Brasil, lei brasileira, e alguns navios e avi\xf5es contam como Brasil.",E.u,null)
A.bld=new B.T(13,506.64,511,"Estrangeiro privado aqui dentro tamb\xe9m segue a lei brasileira.",E.u,null)
A.biZ=new B.T(13,511,515.72,y.k,E.u,null)
A.bbQ=new B.T(14,515.72,516.66,"Para guardar.",G.aZ,null)
A.bae=new B.T(14,516.66,519.41,"Para guardar, repita a f\xf3rmula comigo.",G.c0,null)
A.bcB=new B.T(14,519.41,522.01,"Territ\xf3rio nacional, lei brasileira.",G.c0,null)
A.bcU=new B.T(14,522.01,525.12,"Extens\xe3o brasileira, lei brasileira tamb\xe9m.",G.c0,null)
A.bhz=new B.T(14,525.12,528.67,"Estrangeiro privado aqui, lei brasileira de novo.",G.c0,null)
A.bfV=new B.T(14,528.67,531.2,"O lugar do crime \xe9 que chama a lei.",G.c0,null)
A.bc0=new B.T(14,531.2,534.02,"Esse \xe9 o artigo quinto do C\xf3digo Penal.",G.c0,null)
A.bjt=new B.T(14,534.02,537.22,y.i,G.c0,null)
A.c2h=w([A.bl6,A.bie,A.bbk,A.bi1,A.bc1,A.bbM,A.bk2,A.bkm,A.bc8,A.bkW,A.b9L,A.bcm,A.baw,A.bcL,A.bbK,A.bjF,A.bb3,A.bcV,A.biR,A.bac,A.bhX,A.bh0,A.bfl,A.bfn,A.bdQ,A.bgW,A.bjQ,A.bb4,A.bfj,A.bkQ,A.bjm,A.ba_,A.bg_,A.be0,A.bbX,A.bbS,A.bhR,A.beO,A.bkG,A.bjc,A.bgd,A.bjU,A.bjn,A.bgk,A.baa,A.bis,A.bdD,A.bfG,A.biS,A.beF,A.bag,A.bdZ,A.bdU,A.bjS,A.blf,A.bfb,A.b9A,A.bcl,A.bk9,A.bcY,A.bcs,A.bbU,A.bl_,A.bgb,A.bgx,A.baJ,A.bhc,A.bim,A.bky,A.bgC,A.bdw,A.bga,A.bij,A.beG,A.bk0,A.bfu,A.bki,A.bhm,A.bkp,A.beP,A.bkt,A.bik,A.bjw,A.baM,A.bgG,A.bid,A.bhQ,A.bbo,A.bai,A.bc5,A.bb0,A.bhS,A.bjR,A.bdn,A.baW,A.bka,A.beZ,A.bf8,A.bk6,A.blg,A.bd3,A.bju,A.bl1,A.bkO,A.biA,A.bir,A.beh,A.biC,A.bbp,A.bbN,A.beg,A.bhs,A.bda,A.bfD,A.bfH,A.bf7,A.bjb,A.bbW,A.bey,A.baZ,A.bfE,A.bld,A.biZ,A.bbQ,A.bae,A.bcB,A.bcU,A.bhz,A.bfV,A.bc0,A.bjt],x.I)
A.c2X=w(["Situa\xe7\xe3o","Onde o crime acontece","Vale a lei brasileira?"],x.s)
A.c91=w(["Territ\xf3rio nacional","Dentro do Brasil","Sim, pelo caput"],x.s)
A.c6W=w(["Extens\xe3o do territ\xf3rio","Navio ou avi\xe3o brasileiro, na situa\xe7\xe3o da lei","Sim, pelo par\xe1grafo primeiro"],x.s)
A.c5A=w(["Estrangeiro privado aqui","Pousado, no nosso c\xe9u, no porto ou no mar territorial","Sim, pelo par\xe1grafo segundo"],x.s)
A.ccd=w([A.c91,A.c6W,A.c5A],x.E)
A.dQC=new H.oY("Artigo 5\xba do CP, os tr\xeas lugares",A.c2X,A.ccd)
A.cZV=new C.dx([8,A.dQC],x.V)
A.c7h=w(["Crime cometido no territ\xf3rio nacional segue qual lei?","O que significa sem preju\xedzo de tratados e regras internacionais?","Navio ou avi\xe3o brasileiro p\xfablico, longe do pa\xeds, conta como o qu\xea?","E o navio ou avi\xe3o brasileiro privado ou mercante, quando conta?","Navio ou avi\xe3o estrangeiro privado aqui no Brasil, entra na regra?"],x.s)
A.cMa=w(["A lei brasileira. \xc9 a regra principal do caput, a territorialidade, vale a lei de onde o crime aconteceu.","A lei brasileira vale sem apagar conven\xe7\xf5es, tratados e regras de direito internacional. Os acordos com outros pa\xedses continuam valendo junto.","Extens\xe3o do territ\xf3rio nacional, para os efeitos penais, onde quer que se encontre. O mesmo vale para o que est\xe1 a servi\xe7o do governo brasileiro.","S\xf3 na situa\xe7\xe3o escrita na lei, avi\xe3o no espa\xe7o a\xe9reo correspondente e navio em alto-mar. Privado brasileiro n\xe3o vale em qualquer lugar.","Entra. Avi\xe3o pousado aqui ou voando no espa\xe7o a\xe9reo correspondente, e navio em porto ou mar territorial do Brasil, seguem a lei brasileira pelo par\xe1grafo segundo."],x.s)
A.dRA=new H.i0("Territorialidade","O nome deste princ\xedpio, que \xe9 a ep\xedgrafe do artigo quinto. Vale a lei do lugar onde o crime foi cometido.")
A.dRD=new H.i0("Territ\xf3rio nacional","O espa\xe7o do Brasil, a terra, o mar territorial e o c\xe9u acima dele. Crime cometido a\xed dentro segue a lei brasileira.")
A.dRR=new H.i0("Extens\xe3o do territ\xf3rio","Navio ou avi\xe3o brasileiro tratado como peda\xe7o do Brasil, para os efeitos penais. O p\xfablico vale onde estiver, o privado s\xf3 na situa\xe7\xe3o escrita na lei.")
A.dRZ=new H.i0("Sem preju\xedzo","Sem apagar. A lei brasileira se aplica sem apagar conven\xe7\xf5es, tratados e regras de direito internacional, que continuam valendo junto.")
A.dRS=new H.i0("Natureza p\xfablica","Do governo, ou a servi\xe7o do governo brasileiro. Navio e avi\xe3o assim contam como extens\xe3o do territ\xf3rio onde quer que se encontrem.")
A.dRU=new H.i0("Alto-mar e mar territorial","Alto-mar \xe9 o mar longe da costa, fora do mar territorial de qualquer pa\xeds. Mar territorial \xe9 a faixa de mar junto \xe0 costa, que faz parte do territ\xf3rio do pa\xeds.")
A.cBV=w([A.dRA,A.dRD,A.dRR,A.dRZ,A.dRS,A.dRU],x.R)
A.b6k=new H.Dr("Crime no territ\xf3rio brasileiro se julga pela lei brasileira","A lei brasileira se aplica ao crime cometido no territ\xf3rio nacional, incluindo embarca\xe7\xf5es e aeronaves brasileiras como extens\xe3o do territ\xf3rio nas hip\xf3teses do artigo.","\xc9 a territorialidade como regra, sem preju\xedzo de tratados e regras internacionais. Navio e avi\xe3o p\xfablicos brasileiros s\xe3o territ\xf3rio para fins penais onde estiverem. Os mercantes ou privados contam como extens\xe3o em alto-mar ou no espa\xe7o a\xe9reo correspondente, e a lei brasileira tamb\xe9m alcan\xe7a crimes a bordo de embarca\xe7\xe3o ou aeronave estrangeira privada em porto, mar territorial, pouso ou voo sobre o Brasil.",A.c7h,A.cMa,"Tr\xeas lugares chamam a lei brasileira, o territ\xf3rio nacional, a extens\xe3o brasileira e o estrangeiro privado aqui dentro. Nos tr\xeas, quem manda \xe9 o lugar do crime.","Territ\xf3rio nacional + crime = lei brasileira\nExtens\xe3o brasileira + crime = lei brasileira\nEstrangeiro privado aqui + crime = lei brasileira","S\xe3o tr\xeas portas de entrada para a lei brasileira. Basta uma delas estar aberta para este artigo chamar a lei brasileira.",N.a5_,A.cBV,"Crime em avi\xe3o brasileiro","Um crime \xe9 cometido em aeronave brasileira p\xfablica durante voo fora do pa\xeds. Para efeitos penais, ela \xe9 extens\xe3o do territ\xf3rio nacional e vale a lei brasileira.")
A.aDZ=new D.Hg("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/lei-seca/cp-artigo-5-droll-barge.mp3",A.c2h,A.cZV,"Abertura. Crime cometido num avi\xe3o brasileiro, fora do pa\xeds, segue qual lei? Hoje \xe9 o artigo quinto do C\xf3digo Penal. O nome dele \xe9 territorialidade. E ele desenha o mapa de onde a lei brasileira vale.\\n\\nUma cena da vida real. Imagine um avi\xe3o brasileiro, p\xfablico, voando bem longe daqui. L\xe1 dentro, durante o voo, algu\xe9m comete um crime. O avi\xe3o n\xe3o est\xe1 sobre o Brasil. Mesmo assim, a lei brasileira pode valer ali dentro? Guarde essa cena, porque o artigo quinto responde exatamente isso.\\n\\nTexto oficial. Leia comigo o texto da lei, palavra por palavra. Aplica-se a lei brasileira, sem preju\xedzo de conven\xe7\xf5es, tratados e regras de direito internacional, ao crime cometido no territ\xf3rio nacional. Par\xe1grafo primeiro, para os efeitos penais, consideram-se como extens\xe3o do territ\xf3rio nacional as embarca\xe7\xf5es e aeronaves brasileiras, de natureza p\xfablica ou a servi\xe7o do governo brasileiro onde quer que se encontrem, bem como as aeronaves e as embarca\xe7\xf5es brasileiras, mercantes ou de propriedade privada, que se achem, respectivamente, no espa\xe7o a\xe9reo correspondente ou em alto-mar. Par\xe1grafo segundo, \xe9 tamb\xe9m aplic\xe1vel a lei brasileira aos crimes praticados a bordo de aeronaves ou embarca\xe7\xf5es estrangeiras de propriedade privada, achando-se aquelas em pouso no territ\xf3rio nacional ou em v\xf4o no espa\xe7o a\xe9reo correspondente, e estas em porto ou mar territorial do Brasil. Guarde tr\xeas palavras. Territ\xf3rio nacional. Extens\xe3o do territ\xf3rio. Estrangeiro aqui dentro.\\n\\nA ideia central, em linguagem simples. Em palavras bem simples, funciona assim. Crime cometido no territ\xf3rio nacional, vale a lei brasileira. Alguns navios e avi\xf5es brasileiros contam como peda\xe7o do Brasil. Isso vale mesmo quando eles est\xe3o longe daqui. E estrangeiro privado aqui tamb\xe9m entra. Resumindo, o lugar do crime \xe9 que chama a lei brasileira.\\n\\nUma analogia do dia a dia. Pense na sua casa e nas regras dela. Dentro da casa, valem as regras da casa, sem discuss\xe3o. Agora imagine um quintal que se move com voc\xea pelo mundo. O navio e o avi\xe3o p\xfablicos brasileiros s\xe3o esse quintal m\xf3vel. Onde eles estiverem, ali dentro vale a regra brasileira. Se o navio estrangeiro privado est\xe1 no nosso porto, ele est\xe1 dentro da casa. E dentro da casa, vale a regra da casa.\\n\\nDesmontando em tr\xeas partes. Agora vamos separar as tr\xeas partes do artigo. A primeira \xe9 o caput, a regra principal. Crime no territ\xf3rio nacional, lei brasileira aplicada. Ela diz, sem preju\xedzo de conven\xe7\xf5es, tratados e regras internacionais. Ou seja, acordos com outros pa\xedses continuam valendo junto. Segunda parte, par\xe1grafo primeiro, a extens\xe3o. Navio e avi\xe3o brasileiros p\xfablicos contam como Brasil onde estiverem. O mesmo vale para os que est\xe3o a servi\xe7o do governo brasileiro. Privado ou mercante brasileiro s\xf3 conta em situa\xe7\xe3o certa. Avi\xe3o no espa\xe7o a\xe9reo correspondente, navio em alto-mar. Terceira parte, par\xe1grafo segundo, estrangeiro aqui dentro. Avi\xe3o estrangeiro privado pousado aqui ou voando no nosso c\xe9u entra. Navio estrangeiro privado no porto ou no mar territorial tamb\xe9m entra.\\n\\nOs termos, um por um. Vamos traduzir as palavras dif\xedceis. Territorialidade \xe9 a regra do lugar do crime. Territ\xf3rio nacional \xe9 o espa\xe7o do Brasil, terra, mar e c\xe9u. Extens\xe3o \xe9 navio ou avi\xe3o brasileiro como peda\xe7o do Brasil. Sem preju\xedzo quer dizer sem apagar os tratados e regras internacionais. Natureza p\xfablica \xe9 do governo, ou trabalhando a servi\xe7o dele. Alto-mar \xe9 o mar longe da costa, fora do mar territorial. Mercante \xe9 o navio de com\xe9rcio, que transporta carga ou passageiros.\\n\\nO caminho de decis\xe3o, sim ou n\xe3o. Quando cair um caso, percorra este caminho comigo. Primeira pergunta, o crime foi no territ\xf3rio nacional? Se sim, pare aqui, vale a lei brasileira. Se n\xe3o, fa\xe7a a segunda pergunta. Foi em navio ou avi\xe3o brasileiro, na situa\xe7\xe3o do par\xe1grafo primeiro? Se sim, \xe9 extens\xe3o do territ\xf3rio, vale a lei brasileira. Se n\xe3o, fa\xe7a a terceira pergunta. Foi a bordo de navio ou avi\xe3o estrangeiro privado, aqui no Brasil? Se sim, vale a lei brasileira pelo par\xe1grafo segundo. Tr\xeas n\xe3o, e este artigo n\xe3o chama a lei brasileira.\\n\\nComparando lado a lado. Compare os tr\xeas lados para nunca confundir. Primeiro lado, crime no territ\xf3rio nacional, lei brasileira direta. Segundo lado, navio ou avi\xe3o brasileiro, extens\xe3o do territ\xf3rio. Nesse lado, o p\xfablico vale onde quer que esteja. O privado ou mercante s\xf3 vale na situa\xe7\xe3o escrita na lei. Terceiro lado, estrangeiro privado aqui dentro do Brasil. Pousado, voando no nosso c\xe9u, no porto ou no mar territorial. Nos tr\xeas lados, quem manda \xe9 o lugar do crime.\\n\\nExemplo resolvido. Vamos resolver um exemplo, passo a passo. Crime em avi\xe3o brasileiro. Um crime \xe9 cometido em aeronave brasileira p\xfablica durante voo fora do pa\xeds. Para efeitos penais, ela \xe9 extens\xe3o do territ\xf3rio nacional e vale a lei brasileira. Pergunta um, foi no territ\xf3rio nacional? N\xe3o, foi fora do pa\xeds. Pergunta dois, \xe9 aeronave brasileira p\xfablica? Sim. Ent\xe3o ela conta como extens\xe3o do territ\xf3rio, onde quer que esteja. Resultado, aplica-se a lei brasileira, pelo par\xe1grafo primeiro. Se fosse avi\xe3o estrangeiro privado, voando longe daqui, seria diferente. Ele n\xe3o estaria pousado aqui, nem no nosso c\xe9u. Nesse caso, o artigo quinto n\xe3o chamaria a lei brasileira.\\n\\nPegadinhas de prova. Cuidado com as trocas que a prova adora fazer. Primeira pegadinha, achar que todo avi\xe3o brasileiro vale em qualquer lugar. O p\xfablico vale onde estiver, o privado s\xf3 na situa\xe7\xe3o da lei. Segunda pegadinha, esquecer a palavra privada no par\xe1grafo segundo. Estrangeiro que entra \xe9 o privado, aqui no Brasil. Terceira pegadinha, ler sem preju\xedzo como se a lei brasileira sumisse. N\xe3o some, os tratados continuam valendo junto com ela. Quarta pegadinha, tratar a extens\xe3o como se fosse para tudo. A lei diz, para os efeitos penais, \xe9 s\xf3 para o Direito Penal.\\n\\nPerguntas para responder de cabe\xe7a. Agora pause na sua cabe\xe7a e responda sem olhar. Primeira pergunta, crime no territ\xf3rio nacional, qual lei vale? Resposta, a lei brasileira, \xe9 a regra do caput. Segunda pergunta, avi\xe3o brasileiro p\xfablico, longe daqui, conta como o qu\xea? Resposta, extens\xe3o do territ\xf3rio nacional, para efeitos penais. Terceira pergunta, navio estrangeiro privado no porto brasileiro, entra? Resposta, entra, vale a lei brasileira pelo par\xe1grafo segundo. Se voc\xea acertou as tr\xeas, o artigo j\xe1 \xe9 seu.\\n\\nOnde as pessoas travam. Repare onde quase todo mundo trava. Trava um, misturar o p\xfablico com o privado brasileiro. Conserto, p\xfablico onde estiver, privado s\xf3 na situa\xe7\xe3o escrita. Trava dois, achar que estrangeiro nunca entra na regra. Conserto, estrangeiro privado aqui dentro entra, sim. Trava tr\xeas, pular a ressalva dos tratados no caput. Conserto, vale sem apagar tratados e regras internacionais.\\n\\nEnsine de volta. Agora ensine de volta, como se explicasse para um amigo. Diga com suas palavras, vale a lei do lugar do crime. No Brasil, lei brasileira, e alguns navios e avi\xf5es contam como Brasil. Estrangeiro privado aqui dentro tamb\xe9m segue a lei brasileira. Se voc\xea consegue explicar assim, sem ler, voc\xea aprendeu de verdade.\\n\\nPara guardar. Para guardar, repita a f\xf3rmula comigo. Territ\xf3rio nacional, lei brasileira. Extens\xe3o brasileira, lei brasileira tamb\xe9m. Estrangeiro privado aqui, lei brasileira de novo. O lugar do crime \xe9 que chama a lei. Esse \xe9 o artigo quinto do C\xf3digo Penal. Na pr\xf3xima, a gente continua a partir daqui.",A.b6k)
A.akO=new C.a3(A.d8P,[A.aE1,A.aE0,A.aE2,A.aE_,A.aDZ],C.K("a3<c,Hg>"))
A.a_p=new C.O(0,18,0,0)
A.ebc=new C.E("Cat\xe1logo completo n\xe3o carregou agora. Os principais c\xf3digos continuam aqui.",null,O.f1,null,null,null,null,null,null,null,null)
A.ddK=new C.C(A.a_p,A.ebc,null)
A.eis=new C.E("Nenhuma lei nesta categoria no cat\xe1logo.",null,F.bM,F.I,null,null,null,null,null,null,null)
A.de3=new C.C(R.kt,A.eis,null)
A.eeK=new C.E("Carregando o cat\xe1logo completo de leis...",null,O.f1,null,null,null,null,null,null,null,null)
A.de8=new C.C(A.a_p,A.eeK,null)
A.e7j=new C.E("Nenhuma lei ou artigo com \xe1udio com esse nome.",null,U.wx,null,null,null,null,null,null,null,null)
A.dfG=new C.C(R.kt,A.e7j,null)
A.d65={"lei-desapropriacao":0,"lei-registros-publicos":1,"lei-legislacao-tributaria":2}
A.dJZ=new C.c5(A.d65,3,x.M)
A.d5R={cadh:0,"convencao-belem-para":1,"convencao-cedaw-mulher":2,"convencao-cerd-racial":3,"convencao-contra-tortura":4,"convencao-genocidio":5,"convencao-viena-tratados":6,"declaracao-cartagena":7,"declaracao-universal-direitos-humanos":8,pidcp:9,"ec-reforma-previdencia":10,"lei-lgpd":11,"lei-marco-civil":12,"lei-falencia":13,"lei-licitacoes":14,lcade:15,lda:16,ldb:17,lalp:18,lalim:19,lbio:20,"lei-acao-civil-publica":21,"lei-acao-popular":22,"lei-acesso-informacao":23,"lei-adi-adc":24,"lei-adpf":25,"lei-anticorrupcao":26,"lei-arbitragem":27,"lei-habeas-data":28,"lei-improbidade":29,"lei-lindb":30,"lei-mandado-seguranca":31,"lei-mediacao":32,"lei-superendividamento":33,lle:34,lmi:35,lmls:36}
A.dKf=new C.c5(A.d5R,37,x.M)
A.d7l={lci:0,"lei-abuso-autoridade":1,"lei-antiterrorismo":2,"lei-contravencoes":3,"lei-crimes-ambientais":4,"lei-crimes-democraticos":5,"lei-crimes-financeiro":6,"lei-crimes-hediondos":7,"lei-crimes-responsabilidade":8,"lei-crimes-transnacionais":9,"lei-crimes-tributario":10,"lei-drogas":11,"lei-feminicidio":12,"lei-henry-borel":13,"lei-identificacao-criminal":14,"lei-interceptacao-telefonica":15,"lei-lavagem-dinheiro":16,"lei-lep":17,"lei-maria-penha":18,"lei-organizacoes-criminosas":19,"lei-pacote-anticrime":20,"lei-prisao-temporaria":21,"lei-tortura":22,lpt:23,lrac:24,"estatuto-roma":25,lep:26,lmp:27,ld:28,loc:29,laa:30,lit:31,lch:32,ltort:33,lca:34,llav:35,lcp:36,lat:37,lcsf:38}
A.dL4=new C.c5(A.d7l,39,x.M)
A.ecS=new C.E("N\xe3o foi poss\xedvel carregar os artigos desta lei.",null,F.bz,null,null,null,null,null,null,null,null)
A.eln=new C.E("Ouvir audioaula do artigo",null,F.bh,null,null,null,null,null,null,null,null)
A.eqz=new L.p0("Artigos com \xe1udio, toque para ouvir",null,X.eB,F.bj,null)})()};
(a=>{a["5evRgeHBi98ONIdQk4OksAuIYPE="]=a.current})($__dart_deferred_initializers__);