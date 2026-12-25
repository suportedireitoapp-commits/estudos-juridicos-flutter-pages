((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,C,F,Q,Z,A_,A0,A1,A2,L,A3,A4,A5,A6,A7,A8,A9,Aa,K,M,Ab,Ac,D={
aql(){var w=0,v=C.l(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i
var $async$aql=C.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return C.b(C.D7("vade_mecum_leis/catalogo"),$async$aql)
case 3:j=e
if(x.j.b(j)){m=J.fn(j,x.f)
m=C.eZ(m,new D.dEQ(),m.$ti.i("J.E"),x.P)
l=C.G(m,C.N(m).i("J.E"))}else l=F.bk
r=C.dV7()
if(r==null){u=l
w=1
break}t=5
w=8
return C.b(r.a0("vade_mecum_leis").iI(0).cb(0,"nome",!0).bB(500).aF(0,F.bf),$async$aql)
case 8:q=e
p=J.dw(q,x.P)
w=!J.bF(p)?9:10
break
case 9:w=11
return C.b(C.D6("vade_mecum_leis/catalogo",p),$async$aql)
case 11:u=p
w=1
break
case 10:t=2
w=7
break
case 5:t=4
i=s.pop()
o=C.a1(i)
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
return C.k($async$aql,v)},
dEQ:function dEQ(){},
jU(d){var w=d==null?null:F.b.q(J.a3(d))
return w==null?"":w},
e9b(d){var w
if(typeof d=="number")w=F.l.a8(d)
else{w=C.b7(C.n(d==null?"":d),null)
if(w==null)w=0}return w},
dV3(d){var w,v,u="Medida Provis\xf3ria",t=J.P(d),s=D.jU(t.h(d,"categoria")).toLowerCase(),r=D.jU(t.h(d,"tipo")).toLowerCase(),q=t.h(d,"nome"),p=D.jU(q==null?t.h(d,"titulo"):q)
q=t.h(d,"ementa")
w=D.jU(q==null?t.h(d,"descricao"):q)
q=t.h(d,"slug")
v=D.jU(q==null?t.h(d,"id"):q).toLowerCase()
if(s==="constituicao"||F.b.O(v,"constituicao-"))return""
if(v==="cf"||v==="cf88")return"C\xf3digos"
if(s==="codigo"||F.b.k(r,"codigo"))return"C\xf3digos"
if(s==="oab"||F.b.k(r,"oab")||F.b.k(v,"oab"))return"OAB"
if(s==="estatuto"||F.b.k(r,"estatuto")||F.b.O(p,"Estatuto"))return"Estatutos"
if(A.dLD.k(0,v))return"Leis Penais"
t=!0
if(!F.b.O(v,"lc-"))if(v!=="complementar")if(v!=="lei-lrf")if(v!=="lrt")if(v!=="lei-ficha-limpa"){t=C.T("Lei Complementar",!1,!1,!1,!1)
t=t.b.test(p)}if(t)return"Complementares"
if(A.dKx.k(0,v)||F.b.O(w,"Decreto-Lei"))return"Decretos-Leis"
if(F.b.O(v,"decreto-")||F.b.O(p,"Decreto"))return"Decretos"
if(F.b.k(p,u)||F.b.O(w,u))return"Medidas Provis\xf3rias"
if(A.dKO.k(0,v))return"Leis Especiais"
return"Ordin\xe1rias"},
eFj(d){var w
switch(d){case"C\xf3digos":w=F.aK
break
case"Estatutos":w=F.bW
break
case"Leis Penais":w=F.c9
break
case"OAB":w=F.ch
break
case"Complementares":w=F.cW
break
case"Decretos":w=F.O1
break
case"Decretos-Leis":w=F.kA
break
default:w=F.ft
break}return w},
eO9(d){var w,v,u,t,s,r,q,p,o,n="descricao",m=J.P(d),l=m.h(d,"slug")
if(l==null)l=m.h(d,"tabela_nome")
w=D.jU(l==null?m.h(d,"id"):l).toLowerCase()
l=m.h(d,"nome")
v=D.jU(l==null?m.h(d,"titulo"):l)
if(w.length===0||v.length===0)return null
if(F.b.O(w,"constituicao-")||D.jU(m.h(d,"categoria")).toLowerCase()==="constituicao")return null
u=A.Qw.h(0,w)
if(u==null)u=w
l=m.h(d,"total_artigos")
if(l==null)l=m.h(d,"artigos_total")
t=D.e9b(l==null?m.h(d,"total"):l)
for(s=0;s<10;++s){r=A.ms[s]
if(r.a===u){m=D.dV3(d)
l=A.akD.h(0,w)
if(l==null)l=r.y
return new D.jK(w,r.b,r.c,r.d,r.e,r.f,r.r,m,t,l)}}q=D.dV3(d)
l=D.jU(m.h(d,"sigla")).length===0?w.toUpperCase():D.jU(m.h(d,"sigla"))
m=D.jU(m.h(d,n)).length===0?D.jU(m.h(d,"ementa")):D.jU(m.h(d,n))
p=D.eFj(q)
o=A.akD.h(0,w)
return new D.jK(w,v,l,m,1,X.cT,p,q,t,o==null?0:o)},
aYx(d){return x.f.b(d)?C.bQ(d,x.N,x.z):F.bH},
aYu(d){var w,v
if(x.j.b(d)){w=C.a([],x.s)
for(v=J.aj(d);v.t();)w.push(C.n(v.gC(v)))}else w=F.t
return w},
eTm(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i="paragrafo",h=D.aYx(J.w(d,"audio_transcricao")),g=C.a([],x.I),f=h.h(0,"frases")
if(x.j.b(f))for(w=J.fn(f,x.f),v=J.aj(w.a),w=w.$ti,u=new C.fW(v,w.i("fW<1>")),w=w.c,t=x.N,s=x.z;u.t();){r=C.bQ(w.a(v.gC(v)),t,s)
q=r.h(0,i)
if(typeof q=="number")q=F.l.a8(q)
else{q=C.b7(C.n(q==null?"":q),j)
if(q==null)q=0}p=C.c7(r.h(0,"inicio"))
if(p==null)p=j
if(p==null)p=0
o=C.c7(r.h(0,"fim"))
if(o==null)o=j
if(o==null)o=0
n=r.h(0,"texto")
n=n==null?j:F.b.q(J.a3(n))
if(n==null)n=""
m=r.h(0,"formato")
m=m==null?j:F.b.q(J.a3(m))
switch(m==null?"":m){case"titulo":m=G.aZ
break
case"topico":m=G.ez
break
case"citacao":m=I.je
break
case"destaque":m=G.c1
break
default:m=E.u
break}g.push(new B.S(q,p,o,n,m,j))}l=C.H(x.S,x.X)
k=D.aYx(h.h(0,"tabela"))
if(k.gbz(k)){w=D.e9b(k.h(0,i))
v=D.jU(k.h(0,"titulo"))
u=D.aYu(k.h(0,"cabecalho"))
t=C.a([],x.E)
s=x.g.a(k.h(0,"linhas"))
s=J.aj(s==null?F.da:s)
while(s.t())t.push(D.aYu(s.gC(s)))
l.m(0,w,new H.oX(v,u,t))}return new C.aQ2(g,l)},
eLQ(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="explicacao",h=J.P(a2),g=D.aYx(h.h(a2,"audio_resumo_cornell")),f=D.aYx(h.h(a2,"audio_formula")),e=D.aYx(h.h(a2,"audio_exemplo")),d=h.h(a2,"audio_termos"),a0=D.jU(h.h(a2,"audio_ideia_titulo")),a1=D.jU(h.h(a2,"audio_ideia_central"))
h=D.jU(h.h(a2,"audio_ideia_complemento"))
w=D.aYu(g.h(0,"perguntas"))
v=D.aYu(g.h(0,"anotacoes"))
u=D.jU(g.h(0,"sintese"))
t=D.jU(f.h(0,"frase"))
s=D.jU(f.h(0,i))
r=D.aYu(f.h(0,"passos"))
q=C.a([],x.R)
if(x.j.b(d))for(p=J.fn(d,x.f),o=J.aj(p.a),p=p.$ti,n=new C.fW(o,p.i("fW<1>")),p=p.c;n.t();){m=p.a(o.gC(o))
l=J.P(m)
k=l.h(m,"termo")
k=k==null?null:F.b.q(J.a3(k))
if(k==null)k=""
m=l.h(m,i)
m=m==null?null:F.b.q(J.a3(m))
q.push(new H.i0(k,m==null?"":m))}j=new H.Dr(a0,a1,h,w,v,u,t,s,r,q,D.jU(e.h(0,"titulo")),D.jU(e.h(0,"texto")))
return j.gpT()?null:j},
dUT(d){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=C.H(x.N,x.q)
for(w=J.aj(d),v=!1;w.t();){u=w.gC(w)
t=J.P(u)
s=t.h(u,"texto")
r=s==null?l:F.b.q(J.a3(s))
if(r==null)r=""
if(r.length===0)continue
s=t.h(u,"numero")
s=s==null?l:F.b.q(J.a3(s))
q=C.ed1(s==null?"":s,r)
s=C.T("^\\d",!0,!1,!1,!1)
if(!s.b.test(q)){v=!0
continue}p=D.eTm(u)
s=t.h(u,"epigrafe")
s=s==null?l:F.b.q(J.a3(s))
if(s==null)s=""
o=t.h(u,"audio_url")
o=o==null?l:F.b.q(J.a3(o))
if(o==null)o=""
t=t.h(u,"audio_roteiro")
t=t==null?l:F.b.q(J.a3(t))
if(t==null)t=""
u=D.eLQ(u)
n=k.h(0,q)
if(n!=null)m=!n.b&&v
else m=!0
if(m)k.m(0,q,new C.X(new D.pd(q,s,r,o,t,p.a,p.b,u),v))}w=k.$ti.i("bp<2>")
w=C.eZ(new C.bp(k,w),new D.dDY(),w.i("J.E"),x.G)
w=C.G(w,C.N(w).i("J.E"))
F.c.b9(w,new D.dDZ(new D.dE_(),new D.dE0()))
return w},
ewC(d,e,f){return new D.Kt(f,d,e,null)},
aYC(d){var w={}
w.a=d.toLowerCase()
As.mz.aV(0,new D.dBf(w))
return F.b.q(w.a)},
e8S(d,e){var w,v,u,t=null,s="Lei Seca em \xe1udio \xb7 ",r=d.a,q=r==="cp"?A.akO.h(0,"Art. "+e.a):t,p=e.a,o=d.b,n=e.b,m=n.length===0,l=m?s+d.c:s+n,k=e.d
k=F.b.q(k).length!==0?k:q.c
w=e.f
if(!(w.length!==0)){w=q==null?t:q.d
if(w==null)w=F.eF}v=e.r
if(!(v.a!==0)){v=q==null?t:q.e
if(v==null)v=F.ep}u=e.e
if(!(u.length!==0))u=q==null?t:q.f
n=m?o:n+" \xb7 "+o
m=e.w
if(m==null)m=q==null?t:q.r
return Au.op(t,t,t,d.f,Av.f1,m,n,!0,e.c,"Artigo",d.r,"lei-seca-"+r+"-artigo-"+p,!1,t,t,t,l,v,"Art. "+p+"\xba \xb7 "+o,w,u,k)},
aZ4(d,e){var w
if(F.b.q(e.d).length===0)w=d.a==="cp"&&A.akO.V(0,"Art. "+e.a)
else w=!0
return w},
b_v(d,e,f){var w=0,v=C.l(x.H),u,t
var $async$b_v=C.h(function(g,h){if(g===1)return C.i(h,v)
for(;;)switch(w){case 0:if(!D.aZ4(f,e)){w=1
break}D.b_f(f.a,e.a)
t=$.cE()
t.kk(C.a([D.e8S(f,e)],x.v))
if(e.f.length===0&&e.w==null)new D.dNC(f,e,t).$0()
w=d.e!=null?3:4
break
case 3:w=5
return C.b(C.wY(d,null,null,null),$async$b_v)
case 5:case 4:case 1:return C.j(u,v)}})
return C.k($async$b_v,v)},
a38(d,e,f){var w=null
return C.dk(F.L,w,new D.dD_(f,e),w,d,!0,!0,!0,R.dA,w,w,!1,!1,x.H)},
dxa(d,e,f,g,h,i,j,k){return C.ad(d,!1).ai(C.bk(new D.dxf(e,k,g,h,f,i,j),new C.fu("atalho-"+e,null),x.H))},
e9J(d){var w,v,u,t,s,r
for(w=d.toLowerCase().split(""),v=w.length,u=0,t="";u<v;++u){s=w[u]
r=F.nE.h(0,s)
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
dE_:function dE_(){},
dE0:function dE0(){},
dDY:function dDY(){},
dDZ:function dDZ(d,e){this.a=d
this.b=e},
Kt:function Kt(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
amj:function amj(d,e,f,g){var _=this
_.d=d
_.e=e
_.f=f
_.r=""
_.w=g
_.x=!0
_.c=_.a=_.Q=_.z=_.y=null},
d2s:function d2s(d){this.a=d},
d2c:function d2c(d,e){this.a=d
this.b=e},
d2e:function d2e(d){this.a=d},
d2d:function d2d(d){this.a=d},
d28:function d28(d,e){this.a=d
this.b=e},
d29:function d29(d){this.a=d},
d2a:function d2a(d){this.a=d},
d2b:function d2b(d,e){this.a=d
this.b=e},
d27:function d27(d,e){this.a=d
this.b=e},
d24:function d24(d){this.a=d},
d25:function d25(){},
d26:function d26(d,e){this.a=d
this.b=e},
d1Y:function d1Y(){},
d1Z:function d1Z(d){this.a=d},
d2_:function d2_(d){this.a=d},
d20:function d20(d){this.a=d},
d1W:function d1W(){},
d1X:function d1X(){},
d21:function d21(d,e){this.a=d
this.b=e},
d22:function d22(d,e){this.a=d
this.b=e},
d23:function d23(d,e){this.a=d
this.b=e},
d2i:function d2i(d){this.a=d},
d2k:function d2k(d){this.a=d},
d2l:function d2l(d){this.a=d},
d2m:function d2m(d){this.a=d},
d2j:function d2j(d){this.a=d},
d2n:function d2n(d,e){this.a=d
this.b=e},
d2o:function d2o(d){this.a=d},
d2h:function d2h(d){this.a=d},
d2q:function d2q(d,e){this.a=d
this.b=e},
d2g:function d2g(d){this.a=d},
d2f:function d2f(){},
d2p:function d2p(d){this.a=d},
d2r:function d2r(d){this.a=d},
Ty:function Ty(d,e,f){this.c=d
this.d=e
this.a=f},
d5I:function d5I(d){this.a=d},
aig:function aig(d,e){this.c=d
this.a=e},
chW:function chW(d,e){this.a=d
this.b=e},
dBf:function dBf(d){this.a=d},
dNC:function dNC(d,e,f){this.a=d
this.b=e
this.c=f},
dD_:function dD_(d,e){this.a=d
this.b=e},
dCZ:function dCZ(d,e){this.a=d
this.b=e},
aMF:function aMF(d,e,f){this.c=d
this.d=e
this.a=f},
Sm:function Sm(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ah9:function ah9(d,e,f,g){var _=this
_.d=d
_.e=e
_.f=f
_.r=""
_.w=50
_.x=!0
_.y=!1
_.z=g
_.c=_.a=_.ay=_.ax=_.at=_.as=_.Q=null},
c99:function c99(d,e){this.a=d
this.b=e},
c9a:function c9a(d,e){this.a=d
this.b=e},
c96:function c96(d,e){this.a=d
this.b=e},
c98:function c98(d,e){this.a=d
this.b=e},
c9b:function c9b(d){this.a=d},
c9c:function c9c(d,e){this.a=d
this.b=e},
c9h:function c9h(d){this.a=d},
c9i:function c9i(d){this.a=d},
c9j:function c9j(d){this.a=d},
c97:function c97(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
c95:function c95(d,e){this.a=d
this.b=e},
c94:function c94(d,e,f){this.a=d
this.b=e
this.c=f},
c9m:function c9m(d){this.a=d},
c9n:function c9n(d){this.a=d},
c9o:function c9o(d){this.a=d},
c9l:function c9l(d,e){this.a=d
this.b=e},
c9p:function c9p(d){this.a=d},
c9k:function c9k(d,e){this.a=d
this.b=e},
c9g:function c9g(){},
c9f:function c9f(d,e){this.a=d
this.b=e},
c9e:function c9e(d,e,f){this.a=d
this.b=e
this.c=f},
c9d:function c9d(d,e){this.a=d
this.b=e},
dxf:function dxf(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
Tk:function Tk(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aTH:function aTH(d){var _=this
_.d=d
_.e=""
_.c=_.a=null},
cIt:function cIt(d){this.a=d},
cIu:function cIu(d){this.a=d},
cId:function cId(d){this.a=d},
cI4:function cI4(d,e){this.a=d
this.b=e},
cIc:function cIc(d){this.a=d},
cI5:function cI5(d){this.a=d},
cIe:function cIe(d,e){this.a=d
this.b=e},
cI3:function cI3(d,e){this.a=d
this.b=e},
Cq(){var w,v
try{w=$.b_().b
w===$&&C.f()
return w}catch(v){return null}},
aqe(){var w,v,u=null
try{w=D.Cq()
if(w==null)w=u
else{w=w.gaM().e.a
w=w==null?u:w.r
w=w==null?u:w.a}return w}catch(v){return u}},
aZv(){var w=0,v=C.l(x.b),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
var $async$aZv=C.h(function(b1,b2){if(b1===1){s.push(b2)
w=t}for(;;)switch(w){case 0:a7=D.Cq()
a8=D.aqe()
if(a7==null||a8==null){u=A.b6Q
w=1
break}t=4
w=7
return C.b(a7.a0("lei_seca_audio_progresso").aD(0,y.z).a9("user_id",a8).pL(0,"ultimo_play_em",!1,!1).bB(200),$async$aZv)
case 7:r=b2
q=C.a([],x.u)
for(f=J.aj(r),e=x.f;f.t();){p=f.gC(f)
d=C.n(J.w(e.a(p),"slug"))
a0=C.n(J.w(p,"artigo"))
a1=J.A(J.w(p,"favorito"),!0)
a2=C.c7(J.w(p,"plays"))
a2=a2==null?null:F.l.a8(a2)
if(a2==null)a2=0
a3=J.w(p,"ultimo_play_em")
a3=C.en(C.n(a3==null?"":a3))
a4=C.c7(J.w(p,"posicao_segundos"))
if(a4==null)a4=null
if(a4==null)a4=0
a5=C.c7(J.w(p,"duracao_segundos"))
if(a5==null)a5=null
if(a5==null)a5=0
J.be(q,new D.vS(d,a0,a1,a2,a3,a4,a5,J.A(J.w(p,"concluido"),!0)))}o=q
n=A.PG
t=9
q=x.z
w=12
return C.b(a7.h1("lei_seca_audio_em_alta",C.a5(["p_limite",25],x.N,q),q),$async$aZv)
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
J.be(l,new C.aQI([d,a0,a1,f]))}n=l
t=4
w=11
break
case 9:t=8
a9=s.pop()
j=C.a1(a9)
i=C.ak(a9)
w=11
break
case 8:w=4
break
case 11:q=n
u=new D.Wg(o,q,!0)
w=1
break
t=2
w=6
break
case 4:t=3
b0=s.pop()
h=C.a1(b0)
g=C.ak(b0)
u=A.b6P
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$aZv,v)},
dIm(d,e,f){return D.eNg(d,e,f)},
eNg(d,e,f){var w=0,v=C.l(x.y),u,t=2,s=[],r,q,p,o,n,m
var $async$dIm=C.h(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:o=D.Cq()
n=D.aqe()
if(o==null||n==null){u=!1
w=1
break}t=4
w=7
return C.b(o.a0("lei_seca_audio_progresso").hc(C.a5(["user_id",n,"slug",d,"artigo",e,"favorito",f,"updated_at",new C.aL(Date.now(),0,!1).cS().c4()],x.N,x.K),"user_id,slug,artigo"),$async$dIm)
case 7:u=!0
w=1
break
t=2
w=6
break
case 4:t=3
m=s.pop()
r=C.a1(m)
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
return C.k($async$dIm,v)},
b_p(d){return D.eSR(d)},
eSR(d){var w=0,v=C.l(x.H),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$b_p=C.h(function(e,a0){if(e===1){s.push(a0)
w=t}for(;;)switch(w){case 0:h=D.Cq()
g=D.aqe()
if(h==null||g==null||d.gad(d)){w=1
break}t=4
r=new C.aL(Date.now(),0,!1).cS().c4()
q=C.a([],x.t)
for(l=d.gS(d),k=x.N,j=x.z;l.t();){p=l.gC(l)
o=J.b00(p,"-Art. ")
if(o<=0)continue
J.be(q,C.a5(["user_id",g,"slug",J.dOx(p,0,o),"artigo",J.a3X(p,o+6),"favorito",!0,"updated_at",r],k,j))}if(J.aq(q)===0){w=1
break}w=7
return C.b(h.a0("lei_seca_audio_progresso").hc(q,"user_id,slug,artigo"),$async$b_p)
case 7:t=2
w=6
break
case 4:t=3
f=s.pop()
n=C.a1(f)
m=C.ak(f)
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$b_p,v)},
b_f(d,e){return D.eQp(d,e)},
eQp(d,e){var w=0,v=C.l(x.H),u,t=2,s=[],r,q,p,o,n,m
var $async$b_f=C.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:n=D.Cq()
if(n==null||D.aqe()==null){w=1
break}t=4
p=x.z
w=7
return C.b(n.h1("lei_seca_audio_registrar_play",C.a5(["p_slug",d,"p_artigo",e],x.N,p),p),$async$b_f)
case 7:t=2
w=6
break
case 4:t=3
m=s.pop()
r=C.a1(m)
q=C.ak(m)
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$b_f,v)},
dFP(d){return D.eKf(d)},
eKf(a3){var w=0,v=C.l(x.x),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$dFP=C.h(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:a0=D.Cq()
a1=D.aqe()
if(a0==null||a1==null){u=A.Fr
w=1
break}t=4
w=7
return C.b(a0.a0("lei_seca_audio_progresso").aD(0,y.z).a9("user_id",a1).a9("slug",a3).bB(1000),$async$dFP)
case 7:r=a5
q=C.a([],x.u)
for(m=J.aj(r),l=x.f;m.t();){p=m.gC(m)
k=C.n(J.w(l.a(p),"slug"))
j=C.n(J.w(p,"artigo"))
i=J.A(J.w(p,"favorito"),!0)
h=C.c7(J.w(p,"plays"))
h=h==null?null:F.l.a8(h)
if(h==null)h=0
g=J.w(p,"ultimo_play_em")
g=C.en(C.n(g==null?"":g))
f=C.c7(J.w(p,"posicao_segundos"))
if(f==null)f=null
if(f==null)f=0
e=C.c7(J.w(p,"duracao_segundos"))
if(e==null)e=null
if(e==null)e=0
J.be(q,new D.vS(k,j,i,h,g,f,e,J.A(J.w(p,"concluido"),!0)))}u=q
w=1
break
t=2
w=6
break
case 4:t=3
a2=s.pop()
o=C.a1(a2)
n=C.ak(a2)
u=A.Fr
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$dFP,v)},
dLY(d,e,f,g){return D.eQr(d,e,f,g)},
eQr(d,e,f,g){var w=0,v=C.l(x.H),u,t=2,s=[],r,q,p,o,n,m
var $async$dLY=C.h(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:n=D.Cq()
if(n==null||D.aqe()==null||e<=0){w=1
break}t=4
p=x.z
w=7
return C.b(n.h1("lei_seca_audio_registrar_progresso",C.a5(["p_slug",g,"p_artigo",d,"p_posicao_segundos",f,"p_duracao_segundos",e],x.N,p),p),$async$dLY)
case 7:t=2
w=6
break
case 4:t=3
m=s.pop()
r=C.a1(m)
q=C.ak(m)
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$dLY,v)},
dEL(a0){var w=0,v=C.l(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$dEL=C.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:h=D.Cq()
g=F.b.q(a0)
f=C.T("[%(),*]",!0,!1,!1,!1)
e=F.b.q(C.a6(g,f," "))
if(h==null||J.aq(e)<2){u=F.bk
w=1
break}t=4
r=h.a0("vade_mecum_artigos").aD(0,"numero,epigrafe,texto,audio_url,lei_id,vade_mecum_leis!inner(slug,nome,categoria)").r1("audio_url","is",null).Vo("audio_url","")
q=C.b7(e,null)
r=q!=null?r.a9("numero",C.n(q)):r.jO("epigrafe.ilike.%"+C.n(e)+"%,texto.ilike.%"+C.n(e)+"%")
w=7
return C.b(r.bB(30).aF(0,F.bf),$async$dEL)
case 7:p=a2
o=C.a([],x.t)
for(g=J.aj(p),f=x.f,k=x.N,j=x.z;g.t();){n=g.gC(g)
J.be(o,C.bQ(f.a(n),k,j))}u=o
w=1
break
t=2
w=6
break
case 4:t=3
d=s.pop()
m=C.a1(d)
l=C.ak(d)
u=F.bk
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$dEL,v)},
aq0(d,e){return D.eG5(d,e)},
eG5(d,e){var w=0,v=C.l(x.N),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$aq0=C.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=D.Cq()
if(l==null){u=""
w=1
break}t=4
w=7
return C.b(l.a0("vade_mecum_leis").aD(0,"id").a9("slug",d).bB(1).eD().aF(0,F.fa),$async$aq0)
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
m=l.a0("vade_mecum_leis").aD(0,"id")
w=14
return C.b(C.jx(m.eF(m.eG("nome","ilike."+o)),m.$ti.c).bB(1).eD().aF(0,F.fa),$async$aq0)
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
return C.k($async$aq0,v)},
aZ9(d,e){return D.eJB(d,e)},
eJB(d,e){var w=0,v=C.l(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$aZ9=C.h(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:g=D.Cq()
if(g==null){u=F.bk
w=1
break}t=4
w=7
return C.b(D.aq0(e,d),$async$aZ9)
case 7:r=a1
if(J.aq(r)===0){u=F.bk
w=1
break}w=8
return C.b(g.a0("vade_mecum_artigos").aD(0,"numero,epigrafe,texto,ordem,audio_url,audio_duracao_segundos").a9("lei_id",r).cb(0,"ordem",!0).bB(5000).aF(0,F.dX),$async$aZ9)
case 8:q=a1
p=C.a([],x.t)
for(l=J.aj(q),k=x.f,j=x.N,i=x.z;l.t();){o=l.gC(l)
J.be(p,C.bQ(k.a(o),j,i))}u=p
w=1
break
t=2
w=6
break
case 4:t=3
f=s.pop()
n=C.a1(f)
m=C.ak(f)
u=F.bk
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$aZ9,v)},
aZf(d,e){return D.eJH(d,e)},
eJH(d,e){var w=0,v=C.l(x.h),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$aZf=C.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=D.Cq()
if(l==null){u=null
w=1
break}t=4
w=7
return C.b(D.aq0(e,""),$async$aZf)
case 7:r=g
if(J.aq(r)===0){u=null
w=1
break}w=8
return C.b(l.a0("vade_mecum_artigos").aD(0,"numero,epigrafe,texto,audio_url,audio_roteiro,audio_transcricao,audio_ideia_titulo,audio_ideia_central,audio_ideia_complemento,audio_resumo_cornell,audio_formula,audio_termos,audio_exemplo").a9("lei_id",r).a9("numero",d).bB(1).eD().aF(0,F.bf),$async$aZf)
case 8:q=g
n=q==null?null:C.bQ(q,x.N,x.z)
u=n
w=1
break
t=2
w=6
break
case 4:t=3
k=s.pop()
p=C.a1(k)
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
return C.k($async$aZf,v)},
vS:function vS(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
Wg:function Wg(d,e,f){this.a=d
this.b=e
this.c=f},
bcG:function bcG(){},
bcF:function bcF(){},
Hh:function Hh(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h}},A,B,E,H,Ad,Ae,R,Af,S,Ag,T,Ah,O,U,Ai,V,Aj,P,Ak,Al,Am,W,An,G,I,Ao,Ap,X,Y,Aq,Ar,As,At,N,Au,Av,Aw,Ax
J=c[1]
C=c[0]
F=c[2]
Q=c[778]
Z=c[186]
A_=c[774]
A0=c[178]
A1=c[471]
A2=c[197]
L=c[205]
A3=c[768]
A4=c[770]
A5=c[198]
A6=c[211]
A7=c[443]
A8=c[188]
A9=c[371]
Aa=c[773]
K=c[171]
M=c[362]
Ab=c[633]
Ac=c[769]
D=a.updateHolder(c[18],D)
A=c[763]
B=c[131]
E=c[765]
H=c[103]
Ad=c[772]
Ae=c[364]
R=c[349]
Af=c[771]
S=c[738]
Ag=c[245]
T=c[767]
Ah=c[764]
O=c[487]
U=c[732]
Ai=c[278]
V=c[596]
Aj=c[196]
P=c[227]
Ak=c[187]
Al=c[719]
Am=c[718]
W=c[147]
An=c[276]
G=c[775]
I=c[776]
Ao=c[391]
Ap=c[277]
X=c[445]
Y=c[346]
Aq=c[360]
Ar=c[617]
As=c[381]
At=c[352]
N=c[777]
Au=c[221]
Av=c[376]
Aw=c[766]
Ax=c[442]
D.jK.prototype={
gaq(){return this.b}}
D.pd.prototype={}
D.Kt.prototype={
K(){var w=null
return new D.amj(new C.ci(F.aS,$.aD()),C.kf(!0,w,!0,!0,w,w,!1),C.i9(0,!0,w,w),C.a([],x.m))}}
D.amj.prototype={
gadg(){var w=this.z
return w==null?this.z=F.bk:w},
a2(){var w,v=this
v.a7()
v.ZH()
w=v.a
if(w.c!=null&&w.d!=null)$.aJ.p1$.push(new D.d2s(v))},
Ye(){var w=0,v=C.l(x.H),u=this,t,s,r
var $async$Ye=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:r=u.a.c
r.toString
t=u.p0(r)
if(t==null){s=u.a.e
if(s==null)s=r.toUpperCase()
t=new D.jK(r,s,r.toUpperCase(),"",1,F.bj,F.aK,"C\xf3digos",0,0)}r=u.c
r.toString
w=2
return C.b(D.a38(r,u.a.d,t),$async$Ye)
case 2:return C.j(null,v)}})
return C.k($async$Ye,v)},
ZH(){var w=0,v=C.l(x.H),u,t=this,s,r,q,p
var $async$ZH=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:w=3
return C.b(D.aql(),$async$ZH)
case 3:p=e
if(t.c==null){w=1
break}s=C.H(x.N,x.k)
for(r=J.aj(p);r.t();){q=D.eO9(r.gC(r))
if(q!=null)s.m(0,q.a,q)}t.l(new D.d2c(t,s))
case 1:return C.j(u,v)}})
return C.k($async$ZH,v)},
p(){var w=this,v=w.y
if(v!=null)v.T(0)
v=w.d
v.a1$=$.aD()
v.Y$=0
w.e.p()
w.f.p()
w.a5()},
gaHa(){var w,v,u,t=C.a([],x.m)
for(w=0;w<8;++w){v=A.cvL[w]
u=this.w
if(u.length===0)u=A.ms
F.c.v(t,new C.R(u,new D.d2e(v),C.a0(u).i("R<1>")))}return t},
gaEv(){var w,v,u,t=C.H(x.N,x.S)
for(w=0;w<10;++w){v=A.cIA[w]
u=this.w
if(u.length===0)u=A.ms
t.m(0,v,new C.R(u,new D.d2d(v),C.a0(u).i("R<1>")).gD(0))}return t},
bzE(d){var w,v=this
v.l(new D.d28(v,d))
w=v.y
if(w!=null)w.T(0)
if(F.b.q(d).length<2){v.l(new D.d29(v))
return}v.l(new D.d2a(v))
v.y=C.cB(F.dv,new D.d2b(v,d))},
a44(d){return this.bPY(d)},
bPY(d){var w=0,v=C.l(x.H),u,t=this,s,r,q,p,o,n
var $async$a44=C.h(function(e,f){if(e===1)return C.i(f,v)
for(;;)switch(w){case 0:r=J.w(d,"vade_mecum_leis")
q=x.f.b(r)
p=q?D.jU(J.w(r,"slug")):""
o=q?D.jU(J.w(r,"nome")):""
n=t.p0(p)
if(n==null)n=new D.jK(p,o,p.toUpperCase(),"",1,F.bj,F.aK,D.dV3(C.a5(["slug",p,"nome",o,"categoria",q?J.w(r,"categoria"):""],x.N,x.z)),0,0)
s=C.eQ(D.dUT(C.a([d],x.t)))
if(s==null||F.b.q(s.d).length===0){w=1
break}q=t.c
q.toString
w=3
return C.b(D.b_v(q,s,n),$async$a44)
case 3:case 1:return C.j(u,v)}})
return C.k($async$a44,v)},
bzB(d){var w,v,u=this.w
if(u.length===0)u=A.ms
w=C.a0(u).i("R<1>")
v=C.G(new C.R(u,new D.d24(d),w),w.i("J.E"))
F.c.b9(v,new D.d25())
u=this.c
u.toString
C.ad(u,!1).ai(C.bk(new D.d26(d,v),null,x.z))},
p0(d){var w,v,u,t,s,r=this.w
if(r.length===0)r=A.ms
w=r.length
v=0
for(;v<r.length;r.length===w||(0,C.I)(r),++v){u=r[v]
t=u.a
if(t!==d){s=A.Qw.h(0,t)
t=(s==null?t:s)===d}else t=!0
if(t)return u}for(v=0;v<10;++v){u=A.ms[v]
if(u.a===d)return u}return null},
me(d){return this.b8q(d)},
b8q(a0){var w=0,v=C.l(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$me=C.h(function(a1,a2){if(a1===1)return C.i(a2,v)
for(;;)switch(w){case 0:w=3
return C.b(B.HX("lei-seca"),$async$me)
case 3:d=a2
w=4
return C.b(D.b_p(d),$async$me)
case 4:w=5
return C.b(D.aZv(),$async$me)
case 5:s=a2
if(t.c==null){w=1
break}r=C.ck(d,x.N)
r.v(0,s.gc0w())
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
if(q.length===0)q=A.ms
p=F.c.cf(q,0,new D.d1Y())
q=t.c
q.toString
o=s.c?"Seu avan\xe7o na Lei Seca em \xe1udio, salvo na sua conta.":"Seu avan\xe7o na Lei Seca em \xe1udio, com n\xfamero real."
n=s.gaa3().length
if(s.gaa3().length===0)m="Ou\xe7a uma audioaula e ela aparece aqui."
else{m=s.gcb5()
l=s.gaTr()
k=s.gaTr()===1?"lei":"leis"
k=""+m+" plays em "+l+" "+k+", salvo na conta."
m=k}r=r.a
l=r===0?"Toque no marcador de um artigo para favoritar.":"Artigos que voc\xea marcou para voltar depois."
k=t.w
j=k.length===0
k=(j?A.ms:k).length
j=j?"Cat\xe1logo completo ainda carregando, principais na tela.":"Principais primeiro, depois as categorias do Vade Mecum."
w=12
return C.b(D.dxa(q,"lei-seca-desempenho",F.bj,o,F.fg,C.a([new K.eA(""+n+" artigos ouvidos",m,F.cS,null,new D.d1Z(t)),new K.eA(""+r+" favoritos",l,F.cW,null,new D.d2_(t)),new K.eA(""+p+" artigos com audioaula pronta","Pilotos dos c\xf3digos, artigos 1 a 3 de cada um e CP 1 a 5.",F.dw,null,new D.d20(t)),new K.eA(""+k+" leis no cat\xe1logo",j,F.aK,null,null)],x.Y),"","Desempenho"),$async$me)
case 12:w=7
break
case 9:q=t.c
q.toString
o=C.a([],x.Y)
for(r=C.dc(r,r.r,C.N(r).c),n=r.$ti.c;r.t();){m=r.d
if(m==null)m=n.a(m)
l=C.h3(m,"-Art. "," \xb7 Art. ",0)
k=t.p0(F.c.gN(m.split("-Art. ")))
k=k==null?null:k.f
o.push(new K.eA(l,"Toque para abrir a lei deste artigo.",Ah.kx,k,new D.d21(t,m)))}w=13
return C.b(D.dxa(q,"lei-seca-favoritos",F.bj,"Artigos da Lei Seca que voc\xea marcou, salvos na conta.",F.cW,o,"Nenhum favorito ainda. Abra uma lei e toque no marcador de um artigo.","Favoritos"),$async$me)
case 13:w=7
break
case 10:r=t.c
r.toString
q=C.a([],x.Y)
for(o=s.gaa3(),n=o.length,i=0;i<o.length;o.length===n||(0,C.I)(o),++i){h=o[i]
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
q.push(new K.eA(l+" \xb7 Art. "+h.b,k+" \xb7 "+j+" "+g,Y.eB,m,new D.d22(t,h)))}w=14
return C.b(D.dxa(r,"lei-seca-recentes",F.bj,"O que voc\xea ouviu por \xfaltimo na Lei Seca, salvo na conta.",F.dY,q,"Nada ouvido ainda nesta fun\xe7\xe3o. Comece pelos principais c\xf3digos.","Recentes"),$async$me)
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
q.push(new K.eA(l+" \xb7 Art. "+k,j+" \xb7 "+g+" plays de "+f+" "+e,At.qX,m,new D.d23(t,h)))}w=15
return C.b(D.dxa(r,"lei-seca-em-alta",F.bj,"Artigos mais ouvidos por todos os usu\xe1rios.",F.dQ,q,"Nenhum play registrado ainda. O Em Alta nasce dos plays reais de todos os usu\xe1rios.","Em Alta"),$async$me)
case 15:w=7
break
case 7:case 1:return C.j(u,v)}})
return C.k($async$me,v)},
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l="lei-seca-audio",k="Buscar lei, sigla ou artigo com \xe1udio",j=F.b.q(n.r).toLowerCase(),i=j.length===0
if(i)w=A.ctt
else{v=n.w
if(v.length===0)v=A.ms
u=C.a0(v).i("R<1>")
w=C.G(new C.R(v,new D.d2i(j),u),u.i("J.E"))}v=n.f
u=A6.IQ(A5.a3d(new D.d2j(n),new D.d2k(n),new D.d2l(n),new D.d2m(n)),n.d,n.e,k,"Busca s\xf3 da Lei Seca, resultado de artigo toca play",l,F.bj,X.cT,"Ou\xe7a a lei seca artigo por artigo, principais c\xf3digos primeiro.","assets/images/lei-seca-painel.webp",n.gbzD(),m,"Lei Seca","em \xe1udio")
if(!i){i=x.p
t=C.a([],i)
s=n.Q
if(s===!0)t.push(A.b6L)
if(J.cf(n.gadg())){s=C.a([A.eqR,F.X],i)
for(r=J.aj(n.gadg());r.t();){q=r.gC(r)
F.c.v(s,C.a([new D.aMF(q,new D.d2n(n,q),m),F.X],i))}s.push(F.a6)
F.c.v(t,s)}if(w.length===0&&J.bF(n.gadg()))t.push(A.dgc)
else for(s=w.length,p=0;p<w.length;w.length===s||(0,C.I)(w),++p)F.c.v(t,C.a([new D.aig(w[p],m),F.X],i))
i=C.x(t,F.j,m,F.d,F.e,0,F.i)}else{i=C.a([],x.U)
for(p=0;p<10;++p){o=A.cay[p]
t=n.gaEv().h(0,o.a)
if((t==null?0:t)>0)i.push(o)}i=C.a([new C.WE(new D.d2o(n),m),F.bp,F.CR,F.bp,new C.HV(new D.d2p(n),new D.d2q(n,d),F.bj,n.gaEv(),i,m)],x.p)
if(n.x)i.push(A.deI)
else if(n.w.length===0)i.push(A.dej)
i=C.x(i,F.n,m,F.d,F.e,0,F.i)}t=x.p
return C.by(m,F.L,new C.aN(F.V,m,F.a_,F.v,C.a([C.bn(!0,m,C.a([u,new C.B(E.My,i,m)],t),v,m,E.Mb,m,m,F.B,!1),Ak.H2(l,F.bj,320,new D.d2r(n),m,k,v)],t),m),m,m,m)}}
D.Ty.prototype={
A(d){var w,v=null,u=C.ab(d,F.bv,x.w).w,t=C.Z(C.d(this.c,v,1,F.x,v,v,F.wr,v,v,v),1),s=this.d,r=s.length,q=r===1?"lei":"leis",p=x.p
q=C.a([C.M(C.a([new C.dL(new D.d5I(d),"Voltar",v),t,C.d(""+r+" "+q,v,v,v,v,v,O.f3,v,v,v)],p),F.j,v,F.d,F.e,0,v,v),F.z],p)
t=s.length
if(t===0)q.push(A.deD)
else for(w=0;w<s.length;s.length===t||(0,C.I)(s),++w)F.c.v(q,C.a([new D.aig(s[w],v),F.X],p))
return C.by(v,F.L,C.bn(!0,v,q,v,v,new C.O(16,u.r.b+8,16,28),v,v,F.B,!1),v,v,v)},
gaq(){return this.c}}
D.aig.prototype={
A(d){var w,v=null,u=C.p(16),t=this.c,s=C.p(16),r=t.f,q=C.al(t.r,r,v,v,v,26),p=C.d(t.b,v,v,v,v,v,U.Ix,v,v,v),o=C.d(t.d,v,v,v,v,v,Ab.AE,v,v,v),n=x.p
r=C.a([C.d(t.c,v,v,v,v,v,C.af(v,v,r,v,v,v,v,v,v,v,v,12,v,v,F.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),F.O,new B.ZI(t.e,v)],n)
w=t.x
if(w>0)F.c.v(r,C.a([F.O,C.d(""+w+" artigos",v,v,v,v,v,S.mM,v,v,v)],n))
r.push(F.O)
w=t.y
r.push(C.d(w>0?""+w+" com \xe1udio":"\xe1udio em produ\xe7\xe3o",v,v,v,v,v,S.mM,v,v,v))
return C.aX(!1,F.H,!0,u,C.aA(!1,s,!0,new C.B(F.bd,C.M(C.a([new C.ac(48,48,q,v),F.U,C.Z(C.x(C.a([p,F.aD,o,F.aa,C.M(r,F.j,v,F.d,F.e,0,v,v)],n),F.n,v,F.d,F.e,0,F.i),1),V.ie],n),F.j,v,F.d,F.e,0,v,v),v),v,!0,v,v,v,v,new C.z("lei-seca-audio-lei-"+t.a,x.O),v,v,v,v,v,v,new D.chW(this,d),v,v,v,v,v,v,v),F.h,F.y,0,v,v,v,v,v,F.R)}}
D.aMF.prototype={
A(d){var w="epigrafe",v=null,u=this.c,t=J.P(u),s=t.h(u,"vade_mecum_leis"),r=x.f.b(s)?D.jU(J.w(s,"nome")):"",q=D.jU(t.h(u,"numero"))
u=D.jU(t.h(u,w)).length!==0?D.jU(t.h(u,w)):D.jU(t.h(u,"texto"))
return L.oy(v,v,!1,F.bj,!0,v,v,v,this.d,v,v,u,"Art. "+q+" \xb7 "+r,v)}}
D.Sm.prototype={
K(){return new D.ah9(new C.ci(F.aS,$.aD()),C.kf(!0,null,!0,!0,null,null,!1),C.a([],x.o),C.au(x.N))}}
D.ah9.prototype={
ga2F(){var w=this.as
return w==null?this.as=C.H(x.N,x.F):w},
a2(){var w,v=this
v.a7()
w=v.a.e
if(w!=null){w=C.n(w)
v.r=w
v.d.sd0(0,w)}v.a.d.af(0,v.gaEu())
$.cE().af(0,v.gavE())
v.ay=!0
v.GN()
v.I_()},
GN(){var w=0,v=C.l(x.H),u,t=this,s,r
var $async$GN=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:w=3
return C.b(B.HX("lei-seca"),$async$GN)
case 3:r=e
if(t.c!=null)t.l(new D.c99(t,r))
w=4
return C.b(D.b_p(r),$async$GN)
case 4:w=5
return C.b(D.dFP(t.a.c.a),$async$GN)
case 5:s=e
if(t.c==null){w=1
break}t.l(new D.c9a(t,s))
case 1:return C.j(u,v)}})
return C.k($async$GN,v)},
Qk(d){return this.bbx(d)},
bbx(d){var w=0,v=C.l(x.H),u=this,t,s,r,q
var $async$Qk=C.h(function(e,f){if(e===1)return C.i(f,v)
for(;;)switch(w){case 0:t=d.a
s="Art. "+t
w=2
return C.b(B.Ar("lei-seca",u.a.c.a+"-"+s,u.z),$async$Qk)
case 2:r=f
q=u.a.c.a
w=3
return C.b(D.dIm(q,t,r.k(0,q+"-"+s)),$async$Qk)
case 3:if(u.c!=null)u.l(new D.c96(u,r))
return C.j(null,v)}})
return C.k($async$Qk,v)},
p(){var w,v=this
v.aIW(!0)
w=v.ay
if(w===!0)$.cE().W(0,v.gavE())
v.a.d.W(0,v.gaEu())
w=v.d
w.a1$=$.aD()
w.Y$=0
v.e.p()
v.a5()},
bzF(){var w,v,u=this,t=u.a.d
if(t.f.length===0)return
t=t.gbj(t).at
t.toString
w=u.a.d
w=w.gbj(w).Q
w.toString
if(t>w-600){v=u.gaEw().length
if(u.w<v)u.l(new D.c98(u,v))}},
I_(){return this.bh6()},
bh6(){var w=0,v=C.l(x.H),u,t=this,s,r,q,p
var $async$I_=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:q={}
t.l(new D.c9b(t))
s=t.a.c
w=3
return C.b(D.aZ9(s.b,s.a),$async$I_)
case 3:r=e
q.a=r
w=J.bF(r)?4:5
break
case 4:s=t.a.c
p=q
w=6
return C.b(C.Mn(s.b,s.a,""),$async$I_)
case 6:p.a=e
case 5:if(t.c==null){w=1
break}t.l(new D.c9c(q,t))
case 1:return C.j(u,v)}})
return C.k($async$I_,v)},
bk4(d){var w=this.ga2F().h(0,d.a)
w=w==null?null:w.w
return w===!0},
gaEw(){var w,v,u,t=this,s=D.aYC(t.r),r=t.a.e
if(r!=null&&s===C.n(r)){w=t.f
v=C.a0(w).i("R<1>")
w=C.G(new C.R(w,new D.c9h(r),v),v.i("J.E"))
return w}w=t.f
if(s.length===0){w=C.G(w,x.G)
u=w}else{v=C.a0(w).i("R<1>")
u=C.G(new C.R(w,new D.c9i(s),v),v.i("J.E"))}w=t.Q
switch(w==null?"todos":w){case"concluidos":w=C.a0(u).i("R<1>")
w=C.G(new C.R(u,t.gayW(),w),w.i("J.E"))
break
case"favoritos":w=C.a0(u).i("R<1>")
w=C.G(new C.R(u,new D.c9j(t),w),w.i("J.E"))
break
default:w=u
break}return w},
bch(){var w,v,u,t,s,r,q,p=this,o=$.cE(),n=o.gf0(),m=p.a.c.a,l="lei-seca-"+m+"-artigo-"
if(n==null||!F.b.O(n.a,l))return
w=n.a
v=F.b.aA(w,l.length)
u=p.at
if(u!==w){p.at=w
p.ax=null
if(u!=null)D.b_f(m,v)}t=F.m.ah(o.as.a,1000)/1000
o=o.at
o=o==null?null:F.m.ah(o.a,1000)
s=(o==null?0:o)/1000
if(s<=0)return
r=p.ga2F().h(0,v)
o=r==null?null:r.w
q=o===!0||t>=s*0.95||s-t<=5
if(p.c!=null)p.l(new D.c97(p,v,r,t,s,q))
p.bLF()},
aIW(d){var w,v,u,t,s,r=$.cE(),q=r.gf0(),p=this.a.c.a,o="lei-seca-"+p+"-artigo-"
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
D.dLY(F.b.aA(q.a,o.length),u,w,p)},
bLF(){return this.aIW(!1)},
Si(d){return this.bPX(d)},
bPX(d){var w=0,v=C.l(x.H),u=this,t,s
var $async$Si=C.h(function(e,f){if(e===1)return C.i(f,v)
for(;;)switch(w){case 0:s=u.a.c
u.at="lei-seca-"+s.a+"-artigo-"+d.a
t=u.c
t.toString
w=2
return C.b(D.b_v(t,d,s),$async$Si)
case 2:return C.j(null,v)}})
return C.k($async$Si,v)},
bzC(d){var w=null,v=this.c
v.toString
C.dk(Aw.oH,w,new D.c95(this,d),w,v,!0,!0,!0,R.dA,w,w,!1,!1,x.H)},
A(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.a.c,h=k.f,g=h.length,f=new C.R(h,k.gayW(),C.a0(h).i("R<1>")).gD(0)
h=k.f
w=new C.R(h,new D.c9m(i),C.a0(h).i("R<1>")).gD(0)
h=g===0
v=h?0:f/g
u=k.a.d
t=C.aR(C.r(j,j,F.h,j,j,new C.u(T.ex,j,j,C.p(999),j,j,F.k),j,5,j,j,j,j,j,44),j,j,j)
s=""+g
r=""+f
q=x.p
p=i.a
o=x.O
n=C.M(C.a([C.Z(C.x(C.a([C.d(i.b,j,j,j,j,j,Aq.IB,j,j,j),F.cB,C.d(s+" artigos \xb7 "+w+" com \xe1udio \xb7 "+r+" conclu\xeddos",j,j,j,j,j,O.f3,j,j,j)],q),F.n,j,F.d,F.e,0,F.i),1),C.b5(j,F.jD,j,j,Ae.ea,j,new C.z("fechar-folha-artigos-"+p,o),new D.c9n(d),j,j,j,"Fechar",j)],q),F.j,j,F.d,F.e,0,j,j)
s=h?"Carregando os artigos desta lei":r+" de "+s+" artigos conclu\xeddos"
r=i.f
h=h?j:F.l.ac(v*100)
m=A2.vv(new C.z("lei-seca-audio-busca-"+p,o),j,k.d,r,"Buscar artigo em "+i.c,k.e,new D.c9o(k),j)
l=k.Q
if(l==null)l="todos"
return C.ch(!0,P.nO(j,u,j,j,C.a([new P.da(new C.B(A.b3G,C.x(C.a([t,F.a6,n,F.z,new A8.yb(s,v,r,h,j,j,j,new C.z("progresso-folha-lei-seca-"+p,o),j),F.a6,m,F.z,new C.h6(new A0.HZ(l,r,new D.c9p(k),A3.FT,"folha-lei-seca",j),new C.z("alternancia-folha-lei-seca-"+p,o)),F.a6],q),F.n,j,F.d,F.e,0,F.i),j),j),k.bzH()],q)),F.W,!1)},
bzH(){var w,v,u,t=this,s=null
if(t.x)return new C.ip(E.ut,new P.da(new L.qp(8,new C.z("lei-seca-esqueleto-artigos-"+t.a.c.a,x.O)),s),s)
if(t.y)return W.Zg(C.aR(C.x(C.a([F.Eo,F.z,A.edc,F.a6,C.cp(F.cP,s,t.gbzG(),s)],x.p),F.j,s,F.d,F.F,0,F.i),s,s,s),!1)
w=t.gaEw()
if(w.length===0){v=t.Q
switch(v==null?"todos":v){case"concluidos":v="Nenhum artigo conclu\xeddo ainda nesta lei. Ou\xe7a at\xe9 o fim e ele aparece aqui."
break
case"favoritos":v="Nenhum favorito ainda. Toque no marcador de um artigo para ele aparecer aqui."
break
default:v="Nenhum artigo encontrado nesta lei."
break}return W.Zg(C.aR(new C.B(F.cb,C.d(v,s,s,s,s,s,F.bM,F.I,s,s),s),s,s,s),!1)}u=C.c3(w,0,C.cx(t.w,"count",x.S),C.a0(w).c).bo(0)
return new C.ip(E.ut,Z.JL(new D.c9f(t,u),u.length,s,new D.c9g()),s)}}
D.Tk.prototype={
K(){return new D.aTH(new C.ci(F.aS,$.aD()))},
gaq(){return this.d}}
D.aTH.prototype={
p(){var w=this.d
w.a1$=$.aD()
w.Y$=0
this.a5()},
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=D.e9J(F.b.q(n.e)),k=n.a
if(l.length===0)w=k.w
else{k=k.w
v=C.a0(k).i("R<1>")
w=C.G(new C.R(k,new D.cIt(l),v),v.i("J.E"))}k=n.a
v=k.c
u=x.O
t=x.p
k=C.a([new C.dL(new D.cIu(d),"Voltar",new C.z("voltar-tela-atalho-"+v,u)),F.U,C.al(k.f,k.r,m,m,m,28),F.ae,C.Z(C.d(k.d,m,1,F.x,m,m,F.k1,m,m,m),1)],t)
s=n.a.w.length
if(s!==0)k.push(C.d(""+w.length+" de "+s,m,m,m,m,m,E.TI,m,m,m))
k=C.M(k,F.j,m,F.d,F.e,0,m,m)
s=n.a
r=C.d(s.e,m,m,m,m,m,Ac.Ar,m,m,m)
q=s.c
p=s.d
o=n.e.length===0?m:C.b5(m,m,m,m,Am.Ev,m,new C.z("limpar-busca-tela-atalho-"+q,u),new D.cIc(n),m,m,m,"Limpar busca",m)
q=C.cT(m,F.t,!1,m,!0,F.v,m,C.cW(),n.d,m,m,m,m,m,2,C.eb(m,new C.cb(4,C.p(16),F.A),m,m,m,m,m,m,!0,new C.cb(4,C.p(16),F.A),m,m,m,m,m,F.y,!0,m,m,m,m,new C.cb(4,C.p(16),new C.as(s.r,1,F.D,-1)),m,m,m,m,m,m,m,m,F.bM,"Buscar em "+p,m,m,m,m,m,m,m,m,m,m,!0,!0,!1,m,Al.Oy,m,m,m,m,m,m,o,m,m,m,m,m,m),F.G,!0,m,m,!0,m,!1,m,F.aH,m,m,m,new C.z("busca-tela-atalho-"+q,u),m,m,m,m,m,1,m,m,!1,"\u2022",m,new D.cId(n),m,m,m,!1,m,m,!1,m,!0,m,F.ak,m,m,m,m,m,m,m,m,m,m,m,F.bz,!0,F.ag,m,F.aQ,m,F.jY,m,m)
s=w.length
if(s===0){s=n.a
if(s.w.length===0){s=s.x
if(s.length===0)s="Nada aqui ainda."}else s='Nada encontrado para "'+F.b.q(n.e)+'" em '+s.d+". Limpe a busca para ver tudo."
s=new C.B(M.yb,C.d(s,m,m,m,m,m,A4.IE,F.I,m,m),m)}else s=C.jl(!0,m,m,new D.cIe(n,w),s,m,m,m,M.ya,m,m,F.B)
return C.by(m,F.L,C.ch(!0,C.aR(new C.b2(F.j3,C.x(C.a([new C.B(M.uu,k,m),new C.B(M.uw,r,m),new C.B(M.uv,q,m),C.Z(s,1)],t),F.n,m,F.d,F.e,0,F.i),m),m,m,m),F.W,!0),m,m,new C.z("tela-atalho-aprenda-audio-"+v,u))}}
D.vS.prototype={
gwi(){var w=this.r
if(w<=0)w=this.w?1:0
else w=F.l.U(this.f/w,0,1)
return w}}
D.Wg.prototype={
gc0w(){var w,v,u,t,s=C.au(x.N)
for(w=this.a,v=w.length,u=0;u<w.length;w.length===v||(0,C.I)(w),++u){t=w[u]
if(t.c)s.E(0,t.a+"-Art. "+t.b)}return s},
gaa3(){var w,v,u,t,s=C.a([],x.u)
for(w=this.a,v=w.length,u=0;u<w.length;w.length===v||(0,C.I)(w),++u){t=w[u]
if(t.e!=null&&t.d>0)s.push(t)}return s},
gcb5(){return F.c.cf(this.a,0,new D.bcG())},
gaTr(){var w=this.gaa3()
return new C.aa(w,new D.bcF(),C.a0(w).i("aa<1,c>")).dc(0).a}}
D.Hh.prototype={}
var z=a.updateTypes(["C(jK)","C(pd)","o(jK,jK)","Ty(D)","~()","pd(+(pd,C))","o(pd,pd)","~(c)","o(o,jK)","jK()","Sm(D,iC)","a9<~>()","ox(D,o)","Tk(D)","C(eA)","o(o,vS)","c(vS)"])
D.dEQ.prototype={
$1(d){return C.bQ(d,x.N,x.z)},
$S:45}
D.dE_.prototype={
$1(d){var w=C.T("^\\d+",!0,!1,!1,!1).br(d)
w=w==null?null:w.b[0]
w=C.b7(w==null?"":w,null)
return w==null?0:w},
$S:93}
D.dE0.prototype={
$1(d){return F.b.cI(d,C.T("^\\d+",!0,!1,!1,!1),"")},
$S:7}
D.dDY.prototype={
$1(d){return d.a},
$S:z+5}
D.dDZ.prototype={
$2(d,e){var w=this.a,v=d.a,u=e.a,t=J.qe(w.$1(v),w.$1(u))
if(t!==0)w=t
else{w=this.b
u=J.qe(w.$1(v),w.$1(u))
w=u}return w},
$S:z+6}
D.d2s.prototype={
$1(d){var w=this.a
if(w.c!=null)w.Ye()},
$S:5}
D.d2c.prototype={
$0(){var w=this.a,v=this.b,u=C.N(v).i("bp<2>")
v=C.G(new C.bp(v,u),u.i("J.E"))
w.w=v
w.x=!1},
$S:0}
D.d2e.prototype={
$1(d){var w=d.a,v=A.Qw.h(0,w)
w=v==null?w:v
return w===this.a},
$S:z+0}
D.d2d.prototype={
$1(d){return d.w===this.a},
$S:z+0}
D.d28.prototype={
$0(){return this.a.r=this.b},
$S:0}
D.d29.prototype={
$0(){var w=this.a
w.z=F.bk
w.Q=!1},
$S:0}
D.d2a.prototype={
$0(){return this.a.Q=!0},
$S:0}
D.d2b.prototype={
$0(){var w=0,v=C.l(x.H),u,t=this,s,r,q
var $async$$0=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:s=t.b
w=3
return C.b(D.dEL(s),$async$$0)
case 3:r=e
q=t.a
if(q.c==null||q.r!==s){w=1
break}q.l(new D.d27(q,r))
case 1:return C.j(u,v)}})
return C.k($async$$0,v)},
$S:2}
D.d27.prototype={
$0(){var w=this.a
w.z=this.b
w.Q=!1},
$S:0}
D.d24.prototype={
$1(d){return d.w===this.a},
$S:z+0}
D.d25.prototype={
$2(d,e){var w=F.m.ab(e.e,d.e)
return w!==0?w:F.b.ab(d.b,e.b)},
$S:z+2}
D.d26.prototype={
$1(d){return new D.Ty(this.a,this.b,null)},
$S:z+3}
D.d1Y.prototype={
$2(d,e){return d+e.y},
$S:z+8}
D.d1Z.prototype={
$0(){return this.a.me("recentes")},
$S:0}
D.d2_.prototype={
$0(){return this.a.me("favoritos")},
$S:0}
D.d20.prototype={
$0(){var w=this.a,v=F.c.eB(w.gaHa(),new D.d1W(),new D.d1X())
w=w.c
w.toString
return D.a38(w,null,v)},
$S:0}
D.d1W.prototype={
$1(d){return d.a==="cp"},
$S:z+0}
D.d1X.prototype={
$0(){return A.a4l},
$S:z+9}
D.d21.prototype={
$0(){var w=this.a,v=w.p0(F.c.gN(this.b.split("-Art. ")))
if(v!=null){w=w.c
w.toString
D.a38(w,null,v)}},
$S:0}
D.d22.prototype={
$0(){var w=this.a,v=w.p0(this.b.a)
if(v!=null){w=w.c
w.toString
D.a38(w,null,v)}},
$S:0}
D.d23.prototype={
$0(){var w=this.a,v=w.p0(this.b.a[3])
if(v!=null){w=w.c
w.toString
D.a38(w,null,v)}},
$S:0}
D.d2i.prototype={
$1(d){var w=this.a
return F.b.k(d.b.toLowerCase(),w)||F.b.k(d.c.toLowerCase(),w)||F.b.k(d.d.toLowerCase(),w)||F.b.k(d.w.toLowerCase(),w)},
$S:z+0}
D.d2k.prototype={
$0(){return this.a.me("alta")},
$S:0}
D.d2l.prototype={
$0(){return this.a.me("favoritos")},
$S:0}
D.d2m.prototype={
$0(){return this.a.me("recentes")},
$S:0}
D.d2j.prototype={
$0(){return this.a.me("desempenho")},
$S:0}
D.d2n.prototype={
$0(){return this.a.a44(this.b)},
$S:0}
D.d2o.prototype={
$1(d){var w=this.a,v=w.gaHa(),u=new C.R(v,new D.d2h(d),C.a0(v).i("R<1>"))
if(!u.gad(0)){v=u.gN(0)
w=w.c
w.toString
D.a38(w,null,v)}},
$S:452}
D.d2h.prototype={
$1(d){return d.c===this.a.a},
$S:z+0}
D.d2q.prototype={
$0(){return C.ad(this.b,!1).ai(C.bk(new D.d2g(this.a),null,x.z))},
$S:0}
D.d2g.prototype={
$1(d){var w=this.a.w
if(w.length===0)w=A.ms
w=C.G(w,x.k)
F.c.b9(w,new D.d2f())
return new D.Ty("Todas as leis",w,null)},
$S:z+3}
D.d2f.prototype={
$2(d,e){var w=F.m.ab(e.e,d.e)
return w!==0?w:F.b.ab(d.b,e.b)},
$S:z+2}
D.d2p.prototype={
$1(d){return this.a.bzB(d.a)},
$S:255}
D.d2r.prototype={
$0(){var w=this.a
return Aj.zv(w.f,w.e)},
$S:0}
D.d5I.prototype={
$0(){return C.ad(this.a,!1).d7()},
$S:0}
D.chW.prototype={
$0(){return D.a38(this.b,null,this.a.c)},
$S:0}
D.dBf.prototype={
$2(d,e){var w=this.a,v=w.a
return w.a=C.a6(v,d,e)},
$S:30}
D.dNC.prototype={
$0(){var w=0,v=C.l(x.a),u,t=this,s,r,q
var $async$$0=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:r=t.a
w=3
return C.b(D.aZf(t.b.a,r.a),$async$$0)
case 3:q=e
if(q==null){w=1
break}s=C.eQ(D.dUT(C.a([q],x.t)))
if(s==null){w=1
break}t.c.bUU(D.e8S(r,s))
case 1:return C.j(u,v)}})
return C.k($async$$0,v)},
$S:29}
D.dD_.prototype={
$1(d){var w=this.a
return C.Dn(new D.dCZ(w,this.b),null,!1,0.92,new C.z("folha-artigos-lei-seca-"+w.a,x.O),0.96,0.55)},
$S:133}
D.dCZ.prototype={
$2(d,e){return new D.Sm(this.a,e,this.b,null)},
$S:z+10}
D.c99.prototype={
$0(){return this.a.z=this.b},
$S:0}
D.c9a.prototype={
$0(){var w,v,u,t,s,r,q
for(w=J.aj(this.b),v=this.a,u=x.N,t=x.F;w.t();){s=w.gC(w)
r=v.as
if(r==null)r=v.as=C.H(u,t)
q=s.b
r.m(0,q,s)
if(s.c)v.z.E(0,s.a+"-Art. "+q)}},
$S:0}
D.c96.prototype={
$0(){return this.a.z=this.b},
$S:0}
D.c98.prototype={
$0(){var w=this.a
return w.w=F.m.U(w.w+50,0,this.b)},
$S:0}
D.c9b.prototype={
$0(){var w=this.a
w.x=!0
w.y=!1},
$S:0}
D.c9c.prototype={
$0(){var w=this.b,v=D.dUT(this.a.a)
w.f=v
w.x=!1
w.y=v.length===0
w.w=50},
$S:0}
D.c9h.prototype={
$1(d){var w=C.T("^\\d+",!0,!1,!1,!1).br(F.b.q(d.a))
w=w==null?null:w.b[0]
return C.b7(w==null?"":w,null)===this.a},
$S:z+1}
D.c9i.prototype={
$1(d){var w=d.a,v=this.a
return F.b.k(D.aYC("Art. "+w),v)||F.b.k(D.aYC(w),v)||F.b.k(D.aYC(d.b),v)||F.b.k(D.aYC(d.c),v)},
$S:z+1}
D.c9j.prototype={
$1(d){var w=this.a
return w.z.k(0,w.a.c.a+"-"+("Art. "+d.a))},
$S:z+1}
D.c97.prototype={
$0(){var w,v,u,t=this,s=t.a,r=s.ga2F(),q=t.b
s=s.a.c
w=t.c
v=w==null
u=v?null:w.c
w=v?null:w.d
if(w==null)w=1
r.m(0,q,new D.vS(s.a,q,u===!0,w,new C.aL(Date.now(),0,!1),t.d,t.e,t.f))},
$S:0}
D.c95.prototype={
$1(d){var w=null,v=this.b,u="Art. "+v.a,t=this.a,s=x.p,r=C.a([C.aR(C.r(w,w,F.h,w,w,new C.u(T.ex,w,w,C.p(999),w,w,F.k),w,5,w,w,w,w,w,44),w,w,w),F.K,C.d(u+" \xb7 "+t.a.c.c,w,w,w,w,w,A9.cI,w,w,w)],s),q=v.b
if(q.length!==0)F.c.v(r,C.a([F.aa,C.d(q,w,w,w,w,w,C.af(w,w,t.a.c.f,w,w,w,w,w,w,w,w,12.5,w,w,F.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],s))
r.push(F.z)
r.push(new C.bU(1,F.al,C.dz(C.d(v.c,w,w,w,w,w,E.TO,w,w,w),w,F.G,w,w,w,w,!1,F.B),w))
r.push(F.bJ)
if(D.aZ4(t.a.c,v)){q=t.a.c
F.c.v(r,C.a([Ag.d_(A.bpK,new C.z("lei-seca-audio-ouvir-"+q.a+"-"+u,x.O),A.elF,new D.c94(t,d,v),C.bP(q.f,w,w,w,w,F.f,w,A1.wd,w,w,new C.bg(C.p(14),F.A),w,w,w)),F.z],s))}if(!D.aZ4(t.a.c,v)){v=t.a.c.f.j(0.14)
u=C.p(14)
r.push(C.r(w,C.M(C.a([C.al(F.cS,t.a.c.f,w,w,w,20),F.ae,A.b7G],s),F.j,w,F.d,F.e,0,w,w),F.h,w,w,new C.u(v,w,w,u,w,w,F.k),w,w,w,w,F.hM,w,w,w))}return C.ch(!0,new C.B(E.MF,C.x(r,F.n,w,F.d,F.F,0,F.i),w),F.W,!0)},
$S:46}
D.c94.prototype={
$0(){var w=0,v=C.l(x.H),u=this
var $async$$0=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:C.ad(u.b,!1).bX()
w=2
return C.b(u.a.Si(u.c),$async$$0)
case 2:return C.j(null,v)}})
return C.k($async$$0,v)},
$S:2}
D.c9m.prototype={
$1(d){return D.aZ4(this.a,d)},
$S:z+1}
D.c9n.prototype={
$0(){return C.ad(this.a,!1).d7()},
$S:0}
D.c9o.prototype={
$1(d){var w=this.a
return w.l(new D.c9l(w,d))},
$S:3}
D.c9l.prototype={
$0(){var w=this.a
w.r=this.b
w.w=50},
$S:0}
D.c9p.prototype={
$1(d){var w=this.a
return w.l(new D.c9k(w,d))},
$S:3}
D.c9k.prototype={
$0(){var w=this.a
w.Q=this.b
w.w=50},
$S:0}
D.c9g.prototype={
$2(d,e){return F.X},
$S:11}
D.c9f.prototype={
$2(d,e){var w,v,u,t,s,r,q=null,p=this.b[e],o=this.a,n=p.a,m=o.ga2F().h(0,n),l=m==null,k=l?q:m.w,j=k===!0
if(!j){k=l?q:m.d
if((k==null?0:k)<=0){l=l?q:m.f
l=(l==null?0:l)>0
w=l}else w=!0}else w=!1
v=D.aZ4(o.a.c,p)
if(j)u="Conclu\xeddo"
else if(w){l="Escutando, "+F.l.ac(m.gwi()*100)+" por cento"
u=l}else{l=v?"N\xe3o escutado, toque para ouvir":"\xc1udio em produ\xe7\xe3o"
u=l}l=o.a.c
k="Art. "+n
t=C.a([],x.s)
s=p.b
if(s.length!==0)t.push(s)
t.push(u)
t.push(B.b_i(o.a.c.e).a)
s=p.c
if(s.length!==0)t.push(s)
t=F.c.a3(t," \xb7 ")
s=o.a.c
r=w&&m.gwi()>0?m.gwi():q
return L.oy(q,new C.z("lei-seca-audio-artigo-"+l.a+"-"+n,x.O),j,s.f,v,o.z.k(0,o.a.c.a+"-"+k),q,new D.c9d(o,p),new D.c9e(o,v,p),r,q,t,k,q)},
$S:z+12}
D.c9e.prototype={
$0(){var w=this.a,v=this.c
return this.b?w.Si(v):w.bzC(v)},
$S:0}
D.c9d.prototype={
$0(){return this.a.Qk(this.b)},
$S:0}
D.dxf.prototype={
$1(d){var w=this
return new D.Tk(w.a,w.b,w.c,w.d,w.e,w.f,w.r,null)},
$S:z+13}
D.cIt.prototype={
$1(d){return F.b.k(D.e9J(d.a+" "+d.b),this.a)},
$S:z+14}
D.cIu.prototype={
$0(){return C.ad(this.a,!1).d7()},
$S:0}
D.cId.prototype={
$1(d){var w=this.a
return w.l(new D.cI4(w,d))},
$S:3}
D.cI4.prototype={
$0(){return this.a.e=this.b},
$S:0}
D.cIc.prototype={
$0(){var w=this.a
w.d.cc(0,F.bL)
w.l(new D.cI5(w))},
$S:0}
D.cI5.prototype={
$0(){return this.a.e=""},
$S:0}
D.cIe.prototype={
$2(d,e){var w,v=null,u=this.b[e],t=C.p(16),s=C.p(16),r=u.e==null,q=r?v:new D.cI3(d,u),p=u.d
if(p==null)p=this.a.a.r
w=x.p
w=C.a([C.al(u.c,p,v,v,v,26),F.U,C.Z(C.x(C.a([C.d(u.a,v,v,v,v,v,Ar.t4,v,v,v),F.aD,C.d(u.b,v,v,v,v,v,Af.Tx,v,v,v)],w),F.n,v,F.d,F.e,0,F.i),1)],w)
if(!r)w.push(V.ie)
return new C.B(F.bo,C.aX(!1,F.H,!0,t,C.aA(!1,s,!0,new C.B(F.bd,C.M(w,F.j,v,F.d,F.e,0,v,v),v),v,!0,v,v,v,v,v,v,v,v,v,v,v,q,v,v,v,v,v,v,v),F.h,F.y,0,v,v,v,v,v,F.R),v)},
$S:86}
D.cI3.prototype={
$0(){C.ad(this.a,!1).bX()
this.b.e.$0()},
$S:0}
D.bcG.prototype={
$2(d,e){return d+e.d},
$S:z+15}
D.bcF.prototype={
$1(d){return d.a},
$S:z+16};(function installTearOffs(){var w=a._instance_1u,v=a._instance_0u
w(D.amj.prototype,"gbzD","bzE",7)
var u
v(u=D.ah9.prototype,"gaEu","bzF",4)
v(u,"gbzG","I_",11)
w(u,"gayW","bk4",1)
v(u,"gavE","bch",4)})();(function inheritance(){var w=a.inheritMany
w(C.c0,[D.dEQ,D.dE_,D.dE0,D.dDY,D.d2s,D.d2e,D.d2d,D.d24,D.d26,D.d1W,D.d2i,D.d2o,D.d2h,D.d2g,D.d2p,D.dD_,D.c9h,D.c9i,D.c9j,D.c95,D.c9m,D.c9o,D.c9p,D.dxf,D.cIt,D.cId,D.bcF])
w(C.Q,[D.jK,D.pd,D.vS,D.Wg,D.Hh])
w(C.cM,[D.dDZ,D.d25,D.d1Y,D.d2f,D.dBf,D.dCZ,D.c9g,D.c9f,D.cIe,D.bcG])
w(C.Y,[D.Kt,D.Sm,D.Tk])
w(C.a7,[D.amj,D.ah9,D.aTH])
w(C.cm,[D.d2c,D.d28,D.d29,D.d2a,D.d2b,D.d27,D.d1Z,D.d2_,D.d20,D.d1X,D.d21,D.d22,D.d23,D.d2k,D.d2l,D.d2m,D.d2j,D.d2n,D.d2q,D.d2r,D.d5I,D.chW,D.dNC,D.c99,D.c9a,D.c96,D.c98,D.c9b,D.c9c,D.c97,D.c94,D.c9n,D.c9l,D.c9k,D.c9e,D.c9d,D.cIu,D.cI4,D.cIc,D.cI5,D.cI3])
w(C.a_,[D.Ty,D.aig,D.aMF])})()
C.bE(b.typeUniverse,JSON.parse('{"Ty":{"a_":[],"m":[]},"Sm":{"Y":[],"m":[]},"Tk":{"Y":[],"m":[]},"Kt":{"Y":[],"m":[]},"amj":{"a7":["Kt"]},"aig":{"a_":[],"m":[]},"aMF":{"a_":[],"m":[]},"ah9":{"a7":["Sm"]},"aTH":{"a7":["Tk"]}}'))
var y={r:"Agora ensine de volta, como se explicasse para um amigo.",g:"Agora pause na sua cabe\xe7a e responda sem olhar.",O:"Compare os dois lados para nunca confundir.",N:"Cuidado com as trocas que a prova adora fazer.",n:"Duas perguntas, nessa ordem, resolvem o artigo inteiro.",W:"Leia comigo o texto da lei, palavra por palavra.",i:"Na pr\xf3xima, a gente continua a partir daqui.",L:"N\xe3o h\xe1 crime sem lei anterior que o defina.",p:"Quando cair um caso, percorra este caminho comigo.",e:"Se a resposta for sim, fa\xe7a a segunda pergunta.",q:"Se voc\xea acertou as tr\xeas, o artigo j\xe1 \xe9 seu.",k:"Se voc\xea consegue explicar assim, sem ler, voc\xea aprendeu de verdade.",I:"Vamos resolver um exemplo, passo a passo.",z:"slug,artigo,favorito,plays,ultimo_play_em,posicao_segundos,duracao_segundos,concluido"}
var x=(function rtii(){var w=C.K
return{G:w("pd"),M:w("c5<c>"),b:w("Wg"),V:w("dy<o,oX>"),F:w("vS"),o:w("q<pd>"),v:w("q<j0>"),I:w("q<S>"),U:w("q<ju>"),Y:w("q<eA>"),u:w("q<vS>"),m:w("q<jK>"),E:w("q<L<c>>"),t:w("q<V<c,@>>"),W:w("q<+artigo,ouvintes,plays,slug(c,o,o,c)>"),s:w("q<c>"),R:w("q<i0>"),p:w("q<m>"),k:w("jK"),x:w("L<vS>"),D:w("L<V<c,@>>"),j:w("L<@>"),P:w("V<c,@>"),f:w("V<@,@>"),w:w("d7"),a:w("bK"),K:w("Q"),q:w("+(pd,C)"),N:w("c"),X:w("oX"),O:w("z<c>"),y:w("C"),z:w("@"),S:w("o"),g:w("L<@>?"),h:w("V<c,@>?"),H:w("~")}})();(function constants(){var w=a.makeConstList
A.b3G=new C.O(16,10,16,0)
A.fcj=new C.z("lei-seca-esqueleto-busca-artigos",x.O)
A.b6L=new L.qp(4,A.fcj)
A.Fr=w([],x.u)
A.PG=w([],x.W)
A.b6P=new D.Wg(A.Fr,A.PG,!0)
A.b6Q=new D.Wg(A.Fr,A.PG,!1)
A.eao=new C.E("Audioaula deste artigo em produ\xe7\xe3o. Ela aparece aqui assim que o \xe1udio ficar pronto.",null,Ad.awZ,null,null,null,null,null,null,null,null)
A.b7G=new C.aO(1,F.P,A.eao,null)
A.bpK=new C.a4(Ao.mi,null,null,null,null,null)
A.a4l=new D.jK("cp","C\xf3digo Penal","CP","Crimes e penas, Decreto-Lei n\xba 2.848/1940",3,F.cu,F.c9,"C\xf3digos",0,429)
A.cay=w([F.a49,F.a46,F.a4a,F.a44,F.a48,F.a4b,F.a4c,F.a47,F.a45,Aa.a4d],x.U)
A.ctt=w([],x.m)
A.cvL=w(["cf88","cpc","cc","clt","cp","cpp","ctn","cdc"],x.s)
A.bQQ=new D.jK("cf88","Constitui\xe7\xe3o Federal","CF/88","A lei maior, direitos e garantias fundamentais",3,F.bU,F.e8,"C\xf3digos",0,3)
A.bQO=new D.jK("cpc","C\xf3digo de Processo Civil","CPC","O processo civil do come\xe7o ao fim",3,An.cp,F.bW,"C\xf3digos",0,3)
A.bQT=new D.jK("cpp","C\xf3digo de Processo Penal","CPP","Inqu\xe9rito, a\xe7\xe3o penal e julgamento",3,F.f6,F.c_,"C\xf3digos",0,3)
A.bQU=new D.jK("cc","C\xf3digo Civil","CC","Contratos, fam\xedlia, bens e obriga\xe7\xf5es",2,F.ai,Ax.r8,"C\xf3digos",0,3)
A.bQS=new D.jK("clt","CLT","CLT","Consolida\xe7\xe3o das Leis do Trabalho",2,Ai.bC,F.ib,"C\xf3digos",0,3)
A.bQW=new D.jK("cdc","C\xf3digo de Defesa do Consumidor","CDC","Direitos de quem compra e deveres de quem vende",2,F.m1,A_.Oe,"C\xf3digos",0,3)
A.bQP=new D.jK("ctn","C\xf3digo Tribut\xe1rio Nacional","CTN","Impostos, taxas e contribui\xe7\xf5es",2,Ap.i4,A7.p0,"C\xf3digos",0,3)
A.bQV=new D.jK("eoab","Estatuto da OAB","EOAB","A lei da advocacia, Lei n\xba 8.906/1994",2,F.o,F.ch,"OAB",0,0)
A.bQR=new D.jK("eca","Estatuto da Crian\xe7a e do Adolescente","ECA","Prote\xe7\xe3o integral de crian\xe7as e adolescentes",1,F.qj,F.E5,"Estatutos",0,0)
A.ms=w([A.bQQ,A.a4l,A.bQO,A.bQT,A.bQU,A.bQS,A.bQW,A.bQP,A.bQV,A.bQR],x.m)
A.cIA=w(["C\xf3digos","Estatutos","Leis Penais","OAB","Ordin\xe1rias","Complementares","Decretos","Decretos-Leis","Leis Especiais","Medidas Provis\xf3rias"],x.s)
A.d5X={cf:0,cf88:1,cc:2,cp:3,cpc:4,cpp:5,clt:6,cdc:7,ctn:8,ctb:9,ce:10,ca:11,cba:12,cbt:13,ccom:14,cdm:15,cpm:16,cppm:17,cflorestal:18,ccaca:19,cpesca:20,cpi:21,cdus:22}
A.akD=new C.a2(A.d5X,[3,3,3,429,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],C.K("a2<c,o>"))
A.d8L={cf:0,"estatuto-oab":1,"estatuto-eca":2}
A.Qw=new C.a2(A.d8L,["cf88","eoab","eca"],C.K("a2<c,c>"))
A.d9t={"Art. 1":0,"Art. 2":1,"Art. 3":2,"Art. 4":3,"Art. 5":4}
A.a1p=new B.S(0,0,0.64,"Abertura.",G.c1,null)
A.bay=new B.S(0,0.64,5.09,"Pode algu\xe9m ser punido por algo que, quando fez, n\xe3o era crime?",G.aZ,null)
A.bhE=new B.S(0,5.09,7.99,"Hoje \xe9 o artigo primeiro do C\xf3digo Penal.",G.c1,null)
A.biK=new B.S(0,7.99,11.46,"Ele \xe9 a porta de entrada de todo o Direito Penal.",E.u,null)
A.bd_=new B.S(0,11.46,15.56,"E a resposta dele protege qualquer pessoa, inclusive voc\xea.",E.u,null)
A.bj4=new B.S(1,15.56,17.2,"Uma cena da vida real.",G.aZ,null)
A.bby=new B.S(1,17.2,21.08,"Imagine que hoje voc\xea faz algo totalmente permitido.",E.u,null)
A.biM=new B.S(1,21.08,25.34,"Ningu\xe9m reclama, nenhuma lei pro\xedbe, a vida segue normal.",E.u,null)
A.beR=new B.S(1,25.34,29.14,"Um ano depois, surge uma lei nova proibindo aquilo.",E.u,null)
A.bkb=new B.S(1,29.14,31.38,"A\xed vem a pergunta que assusta.",E.u,null)
A.bb3=new B.S(1,31.38,35.49,"Voc\xea pode ser punido pelo que fez antes da lei existir?",E.u,null)
A.bls=new B.S(1,35.49,40.56,"Guarde essa cena, porque o artigo primeiro responde exatamente isso.",E.u,null)
A.bdH=new B.S(2,40.56,41.75,"Texto oficial.",G.aZ,null)
A.bat=new B.S(2,41.75,45.83,y.W,I.je,null)
A.bjP=new B.S(2,45.83,49.48,y.L,I.je,null)
A.bfi=new B.S(2,49.48,52.79,"N\xe3o h\xe1 pena sem pr\xe9via comina\xe7\xe3o legal.",E.u,null)
A.bj7=new B.S(2,52.79,55,"S\xe3o s\xf3 duas frases curtas.",E.u,null)
A.bd9=new B.S(2,55,59.17,"Mas dentro delas moram duas prote\xe7\xf5es diferentes.",E.u,null)
A.bai=new B.S(2,59.17,60.95,"Guarde tr\xeas palavras.",E.u,null)
A.bk9=new B.S(2,60.95,62.06,"Lei anterior.",G.ez,null)
A.bcG=new B.S(2,62.06,63.33,"Crime definido.",G.ez,null)
A.beP=new B.S(2,63.33,64.52,"Pena prevista.",G.ez,null)
A.blC=new B.S(3,64.52,67.29,"A ideia central, em linguagem simples.",G.aZ,null)
A.bbu=new B.S(3,67.29,70.21,"Em palavras bem simples, funciona assim.",E.u,null)
A.blA=new B.S(3,70.21,73.42,"Primeiro a lei avisa, depois ela pode punir.",E.u,null)
A.baj=new B.S(3,73.42,78.39,"Ningu\xe9m pode ser surpreendido com um crime inventado depois do fato.",E.u,null)
A.bcJ=new B.S(3,78.39,82.84,"E ningu\xe9m pode receber uma pena que n\xe3o estava escrita antes.",E.u,null)
A.blf=new B.S(3,82.84,88.6,"\xc9 o Estado dizendo, com anteced\xeancia, o que \xe9 proibido e qual \xe9 a consequ\xeancia.",E.u,null)
A.bi_=new B.S(3,88.6,92.4,"Sem esse aviso anterior, n\xe3o h\xe1 crime e n\xe3o h\xe1 pena.",E.u,null)
A.bhI=new B.S(4,92.4,94.4,"Uma analogia do dia a dia.",G.aZ,null)
A.bkK=new B.S(4,94.4,96.93,"Pense num jogo de futebol de rua.",E.u,null)
A.blu=new B.S(4,96.93,100.93,"Antes da partida, combinam as regras com todo mundo.",E.u,null)
A.bgx=new B.S(4,100.93,105.77,"Vale gol de m\xe3o? Pode empurrar? Todo mundo sabe antes de jogar.",E.u,null)
A.bhk=new B.S(4,105.77,109.53,"Seria injusto inventar uma regra no meio do jogo.",E.u,null)
A.bid=new B.S(4,109.53,113.37,"E punir quem fez algo que, at\xe9 ali, era permitido.",E.u,null)
A.bck=new B.S(4,113.37,115.6,"Com a lei penal \xe9 igualzinho.",E.u,null)
A.bet=new B.S(4,115.6,119.9,"A regra precisa existir e ser conhecida antes da jogada.",E.u,null)
A.bkH=new B.S(4,119.9,124.28,"Quem joga sem saber a regra n\xe3o pode ser expulso por ela.",E.u,null)
A.bkn=new B.S(5,124.28,126.45,"Desmontando as duas metades.",G.aZ,null)
A.bdW=new B.S(5,126.45,129.93,"Agora vamos separar as duas frases do artigo.",E.u,null)
A.baT=new B.S(5,129.93,132.41,"A primeira metade fala do crime.",E.u,null)
A.bib=new B.S(5,132.41,135.74,y.L,E.u,null)
A.bl5=new B.S(5,135.74,140.39,"Definir \xe9 descrever a conduta proibida, com todas as letras.",E.u,null)
A.blc=new B.S(5,140.39,144.8,"Se a lei n\xe3o descreveu antes, aquela conduta n\xe3o \xe9 crime.",E.u,null)
A.bkG=new B.S(5,144.8,147.12,"A segunda metade fala da pena.",E.u,null)
A.bju=new B.S(5,147.12,150.14,"N\xe3o h\xe1 pena sem pr\xe9via comina\xe7\xe3o legal.",E.u,null)
A.bkV=new B.S(5,150.14,153.94,"Comina\xe7\xe3o \xe9 a pena escrita na lei, antes do fato.",E.u,null)
A.bd2=new B.S(5,153.94,158.5,"N\xe3o basta proibir, a lei tamb\xe9m precisa anunciar a puni\xe7\xe3o.",E.u,null)
A.baC=new B.S(5,158.5,161.14,"Crime sem lei anterior n\xe3o existe.",E.u,null)
A.bgJ=new B.S(5,161.14,164.08,"Pena sem previs\xe3o anterior tamb\xe9m n\xe3o.",E.u,null)
A.bdi=new B.S(6,164.08,165.82,"Os termos, um por um.",G.aZ,null)
A.bjg=new B.S(6,165.82,168.81,"Vamos traduzir as palavras dif\xedceis.",E.u,null)
A.bgt=new B.S(6,168.81,173.37,"Anterior quer dizer que a lei j\xe1 existia antes do fato.",E.u,null)
A.bjo=new B.S(6,173.37,177.6,"Definir \xe9 dizer exatamente qual conduta \xe9 proibida.",E.u,null)
A.bgD=new B.S(6,177.6,181.67,"Comina\xe7\xe3o legal \xe9 a pena prevista na pr\xf3pria lei.",E.u,null)
A.biu=new B.S(6,181.67,185.57,"Pr\xe9via \xe9 antes, com anteced\xeancia, sem surpresa.",E.u,null)
A.biX=new B.S(6,185.57,189.46,"E fato \xe9 aquilo que a pessoa fez no mundo real.",E.u,null)
A.bjX=new B.S(6,189.46,195.52,"Juntando tudo, a lei avisa a conduta e a pena, antes de qualquer puni\xe7\xe3o.",E.u,null)
A.bgO=new B.S(7,195.52,197.97,"O caminho de decis\xe3o, sim ou n\xe3o.",G.aZ,null)
A.bbI=new B.S(7,197.97,201.68,y.p,E.u,null)
A.baw=new B.S(7,201.68,206.13,"Primeira pergunta, existia lei proibindo isso antes do fato?",E.u,null)
A.bfc=new B.S(7,206.13,209.61,"Se a resposta for n\xe3o, pare aqui, n\xe3o h\xe1 crime.",E.u,null)
A.baE=new B.S(7,209.61,213.1,y.e,E.u,null)
A.bep=new B.S(7,213.1,216.37,"A pena j\xe1 estava escrita nessa lei anterior?",E.u,null)
A.bh_=new B.S(7,216.37,219.93,"Se a resposta for n\xe3o, n\xe3o h\xe1 pena para aplicar.",E.u,null)
A.bbd=new B.S(7,219.93,224.6,"Se as duas respostas forem sim, a\xed sim pode haver crime e pena.",E.u,null)
A.bbU=new B.S(7,224.6,228.68,y.n,E.u,null)
A.bfu=new B.S(8,228.68,230.45,"Comparando lado a lado.",G.aZ,null)
A.bbN=new B.S(8,230.45,233.77,y.O,E.u,null)
A.be5=new B.S(8,233.77,239.1,"De um lado, o crime, que precisa de lei anterior definindo a conduta.",E.u,null)
A.baA=new B.S(8,239.1,243.88,"Do outro lado, a pena, que precisa de previs\xe3o legal anterior.",E.u,null)
A.bjK=new B.S(8,243.88,246.58,"Crime olha para o que a pessoa fez.",E.u,null)
A.bkB=new B.S(8,246.58,250.44,"Pena olha para a consequ\xeancia que ela pode sofrer.",E.u,null)
A.baN=new B.S(8,250.44,253.45,"Um protege contra a proibi\xe7\xe3o surpresa.",E.u,null)
A.bbH=new B.S(8,253.45,256.69,"O outro protege contra a puni\xe7\xe3o surpresa.",E.u,null)
A.bik=new B.S(8,256.69,261.4,"Os dois juntos formam a prote\xe7\xe3o completa do artigo primeiro.",E.u,null)
A.be3=new B.S(9,261.4,262.72,"Exemplo resolvido.",G.aZ,null)
A.bip=new B.S(9,262.72,265.71,y.I,E.u,null)
A.bfa=new B.S(9,265.71,269.15,"Em dois mil e vinte, uma conduta era permitida.",E.u,null)
A.bhU=new B.S(9,269.15,274.2,"Em dois mil e vinte e um, uma lei nova passou a proibir essa conduta.",E.u,null)
A.bax=new B.S(9,274.2,278.36,"A pessoa fez a conduta em dois mil e vinte, antes da lei.",E.u,null)
A.bga=new B.S(9,278.36,281.95,"Pergunta um, existia lei anterior proibindo? N\xe3o.",E.u,null)
A.bav=new B.S(9,281.95,285.16,"Ent\xe3o n\xe3o h\xe1 crime, e a hist\xf3ria acaba aqui.",E.u,null)
A.bjw=new B.S(9,285.16,287.07,"Agora o exemplo contr\xe1rio.",E.u,null)
A.bkm=new B.S(9,287.07,291.6,"A lei j\xe1 proibia e j\xe1 previa a pena desde dois mil e dezenove.",E.u,null)
A.bgR=new B.S(9,291.6,296.06,"A pessoa fez a conduta em dois mil e vinte, sabendo da regra.",E.u,null)
A.bgC=new B.S(9,296.06,298.77,"Pergunta um, sim. Pergunta dois, sim.",E.u,null)
A.bcI=new B.S(9,298.77,303.08,"Nesse caso, pode responder pelo crime e pela pena prevista.",E.u,null)
A.bkc=new B.S(10,303.08,304.64,"Pegadinhas de prova.",G.aZ,null)
A.bjT=new B.S(10,304.64,308.23,y.N,E.u,null)
A.bkw=new B.S(10,308.23,312.13,"Primeira pegadinha, trocar anterior por posterior.",E.u,null)
A.bdj=new B.S(10,312.13,317.35,"Lei posterior criando crime para fato antigo, isso o artigo pro\xedbe.",E.u,null)
A.bj9=new B.S(10,317.35,322.35,"Segunda pegadinha, dizer que basta a conduta ser errada ou feia.",E.u,null)
A.bea=new B.S(10,322.35,325.93,"Errado na moral n\xe3o \xe9 crime sem lei definindo.",E.u,null)
A.bdr=new B.S(10,325.93,330.3,"Terceira pegadinha, esquecer a segunda metade do artigo.",E.u,null)
A.bi4=new B.S(10,330.3,334.59,"Muita gente lembra do crime e esquece da pena prevista.",E.u,null)
A.bdX=new B.S(10,334.59,339.74,"Quarta pegadinha, achar que costume ou decis\xe3o de juiz cria crime.",E.u,null)
A.bjq=new B.S(10,339.74,343.64,"Crime s\xf3 nasce de lei, escrita e anterior ao fato.",E.u,null)
A.blv=new B.S(11,343.64,346.38,"Perguntas para responder de cabe\xe7a.",G.aZ,null)
A.beb=new B.S(11,346.38,350.05,y.g,E.u,null)
A.bdP=new B.S(11,350.05,354.35,"Primeira pergunta, o que precisa existir antes do fato?",E.u,null)
A.bah=new B.S(11,354.35,358.18,"Resposta, uma lei definindo a conduta como crime.",E.u,null)
A.bg6=new B.S(11,358.18,361.31,"Segunda pergunta, e para a pena existir?",E.u,null)
A.bc8=new B.S(11,361.31,365.92,"Resposta, a pena precisa estar prevista nessa lei anterior.",E.u,null)
A.bjx=new B.S(11,365.92,370.92,"Terceira pergunta, conduta feia, mas sem lei proibindo, \xe9 crime?",E.u,null)
A.bj5=new B.S(11,370.92,374.44,"Resposta, n\xe3o, sem lei anterior n\xe3o h\xe1 crime.",E.u,null)
A.bfC=new B.S(11,374.44,377.8,y.q,E.u,null)
A.blk=new B.S(12,377.8,379.58,"Onde as pessoas travam.",G.aZ,null)
A.bdb=new B.S(12,379.58,382.29,"Repare onde quase todo mundo trava.",E.u,null)
A.bgQ=new B.S(12,382.29,386.24,"Trava um, confundir lei anterior com lei mais nova.",E.u,null)
A.bap=new B.S(12,386.24,390.97,"Conserto, anterior \xe9 antes do fato, sempre olhando para tr\xe1s.",E.u,null)
A.beD=new B.S(12,390.97,395.77,"Trava dois, achar que a pena pode ser inventada no julgamento.",E.u,null)
A.bh4=new B.S(12,395.77,399.95,"Conserto, a pena j\xe1 vem escrita na lei, antes de tudo.",E.u,null)
A.bh0=new B.S(12,399.95,404.37,"Trava tr\xeas, decorar a frase sem entender as duas metades.",E.u,null)
A.bbs=new B.S(12,404.37,409.4,"Conserto, crime de um lado, pena do outro, cada um com seu aviso.",E.u,null)
A.bil=new B.S(13,409.4,410.56,"Ensine de volta.",G.aZ,null)
A.beN=new B.S(13,410.56,414.6,y.r,E.u,null)
A.bbX=new B.S(13,414.6,418.93,"Diga com suas palavras, ningu\xe9m pode ser punido de surpresa.",E.u,null)
A.bem=new B.S(13,418.93,422.61,"Primeiro a lei avisa o que \xe9 crime e qual \xe9 a pena.",E.u,null)
A.baq=new B.S(13,422.61,426,"S\xf3 depois disso ela pode punir quem descumprir.",E.u,null)
A.bdD=new B.S(13,426,430.84,y.k,E.u,null)
A.bgG=new B.S(14,430.84,431.84,"Para guardar.",G.aZ,null)
A.bkj=new B.S(14,431.84,434.75,"Para guardar, repita a f\xf3rmula comigo.",G.c1,null)
A.beK=new B.S(14,434.75,437.74,"Lei anterior definindo, crime poss\xedvel.",G.c1,null)
A.bdt=new B.S(14,437.74,440.66,"Pena prevista antes, puni\xe7\xe3o poss\xedvel.",G.c1,null)
A.bc5=new B.S(14,440.66,443.8,"Sem aviso anterior, sem crime e sem pena.",G.c1,null)
A.bfM=new B.S(14,443.8,446.72,"Primeiro a lei avisa, depois ela pune.",G.c1,null)
A.bew=new B.S(14,446.72,449.86,"Esse \xe9 o artigo primeiro do C\xf3digo Penal.",G.c1,null)
A.bbT=new B.S(14,449.86,453.26,y.i,G.c1,null)
A.cOF=w([A.a1p,A.bay,A.bhE,A.biK,A.bd_,A.bj4,A.bby,A.biM,A.beR,A.bkb,A.bb3,A.bls,A.bdH,A.bat,A.bjP,A.bfi,A.bj7,A.bd9,A.bai,A.bk9,A.bcG,A.beP,A.blC,A.bbu,A.blA,A.baj,A.bcJ,A.blf,A.bi_,A.bhI,A.bkK,A.blu,A.bgx,A.bhk,A.bid,A.bck,A.bet,A.bkH,A.bkn,A.bdW,A.baT,A.bib,A.bl5,A.blc,A.bkG,A.bju,A.bkV,A.bd2,A.baC,A.bgJ,A.bdi,A.bjg,A.bgt,A.bjo,A.bgD,A.biu,A.biX,A.bjX,A.bgO,A.bbI,A.baw,A.bfc,A.baE,A.bep,A.bh_,A.bbd,A.bbU,A.bfu,A.bbN,A.be5,A.baA,A.bjK,A.bkB,A.baN,A.bbH,A.bik,A.be3,A.bip,A.bfa,A.bhU,A.bax,A.bga,A.bav,A.bjw,A.bkm,A.bgR,A.bgC,A.bcI,A.bkc,A.bjT,A.bkw,A.bdj,A.bj9,A.bea,A.bdr,A.bi4,A.bdX,A.bjq,A.blv,A.beb,A.bdP,A.bah,A.bg6,A.bc8,A.bjx,A.bj5,A.bfC,A.blk,A.bdb,A.bgQ,A.bap,A.beD,A.bh4,A.bh0,A.bbs,A.bil,A.beN,A.bbX,A.bem,A.baq,A.bdD,A.bgG,A.bkj,A.beK,A.bdt,A.bc5,A.bfM,A.bew,A.bbT],x.I)
A.cfv=w(["","O que precisa existir antes","Se faltar"],x.s)
A.cjh=w(["Crime","Lei anterior definindo a conduta","N\xe3o h\xe1 crime"],x.s)
A.c1L=w(["Pena","Pena prevista na lei anterior","N\xe3o h\xe1 pena"],x.s)
A.cie=w([A.cjh,A.c1L],x.E)
A.dRd=new H.oX("Artigo 1\xba do CP, as duas prote\xe7\xf5es",A.cfv,A.cie)
A.d_E=new C.dy([8,A.dRd],x.V)
A.cQa=w(["O que precisa existir antes do fato para haver crime?","E para haver pena, o que precisa existir antes?","Conduta feia ou errada, mas sem lei proibindo, \xe9 crime?","Lei nova pode punir fato antigo?","Costume ou decis\xe3o de juiz cria crime?"],x.s)
A.csf=w(["Uma lei anterior definindo aquela conduta como crime, com todas as letras. Sem lei anterior, a conduta n\xe3o \xe9 crime.","A pena precisa estar prevista na lei anterior. N\xe3o basta proibir, a lei tamb\xe9m anuncia a puni\xe7\xe3o antes do fato.","N\xe3o. Errado na moral n\xe3o \xe9 crime sem lei definindo. Crime s\xf3 nasce de lei escrita e anterior.","N\xe3o. Lei posterior criando crime para fato antigo \xe9 exatamente o que o artigo primeiro pro\xedbe.","N\xe3o. Crime s\xf3 nasce de lei. Costume e decis\xe3o de juiz n\xe3o criam crime nem pena."],x.s)
A.dSo=new H.i0("Anterior","Que j\xe1 existia antes do fato. A lei precisa ser mais velha que a conduta, nunca criada depois para punir o passado.")
A.dSa=new H.i0("Definir o crime","Descrever na lei, com todas as letras, qual conduta \xe9 proibida. Se a lei n\xe3o descreveu antes, aquela conduta n\xe3o \xe9 crime.")
A.dSm=new H.i0("Comina\xe7\xe3o legal","A pena escrita na pr\xf3pria lei. Cominar \xe9 anunciar a puni\xe7\xe3o com anteced\xeancia, para ningu\xe9m ser punido de surpresa.")
A.dSd=new H.i0("Pr\xe9via","Antes, com anteced\xeancia. A previs\xe3o da pena vem antes do fato, igual ao aviso da proibi\xe7\xe3o.")
A.dSg=new H.i0("Fato","Aquilo que a pessoa fez no mundo real, na data em que fez. \xc9 contra essa data que se confere se a lei j\xe1 existia.")
A.dSv=new H.i0("Anterioridade da lei penal","O nome deste princ\xedpio, que \xe9 a ep\xedgrafe do artigo primeiro. A lei penal s\xf3 alcan\xe7a fatos posteriores a ela.")
A.cd0=w([A.dSo,A.dSa,A.dSm,A.dSd,A.dSg,A.dSv],x.R)
A.b6V=new H.Dr("Sem lei anterior, n\xe3o h\xe1 crime nem pena","Ningu\xe9m pode ser punido por conduta que nenhuma lei anterior definia como crime, e nenhuma pena existe sem previs\xe3o legal pr\xe9via.","\xc9 o princ\xedpio da legalidade, na face da anterioridade. A lei precisa existir antes do fato, definindo o crime e cominando a pena. Lei nova que cria crime ou aumenta pena n\xe3o alcan\xe7a fato passado. A prote\xe7\xe3o vale para os dois lados: o fato proibido e a puni\xe7\xe3o aplicada.",A.cQa,A.csf,"Crime de um lado, pena do outro, cada um com seu aviso anterior. Primeiro a lei avisa o que \xe9 proibido e qual \xe9 a consequ\xeancia, s\xf3 depois ela pode punir.","Lei anterior + conduta definida = crime\nLei anterior + pena prevista = pena","Se falta uma das duas, a conta n\xe3o fecha e n\xe3o h\xe1 puni\xe7\xe3o. As duas travas precisam estar de p\xe9 ao mesmo tempo.",N.a5s,A.cd0,"A mesma conduta, em datas diferentes","Imagine vender o produto X. Em janeiro ela ainda n\xe3o era crime. Em fevereiro, uma lei nova passa a defini-la como crime. Quem vendeu em janeiro n\xe3o pode ser punido pela lei de fevereiro, porque ela n\xe3o \xe9 anterior ao fato. Se a pessoa pratica a conduta depois que a lei j\xe1 est\xe1 vigente, a\xed sim pode responder pelo crime e pela pena previstos nela.")
A.aEb=new D.Hh("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/lei-seca/cp-artigo-1-droll-barge.mp3",A.cOF,A.d_E,"Abertura. Pode algu\xe9m ser punido por algo que, quando fez, n\xe3o era crime? Hoje \xe9 o artigo primeiro do C\xf3digo Penal. Ele \xe9 a porta de entrada de todo o Direito Penal. E a resposta dele protege qualquer pessoa, inclusive voc\xea.\n\nUma cena da vida real. Imagine que hoje voc\xea faz algo totalmente permitido. Ningu\xe9m reclama, nenhuma lei pro\xedbe, a vida segue normal. Um ano depois, surge uma lei nova proibindo aquilo. A\xed vem a pergunta que assusta. Voc\xea pode ser punido pelo que fez antes da lei existir? Guarde essa cena, porque o artigo primeiro responde exatamente isso.\n\nTexto oficial. Leia comigo o texto da lei, palavra por palavra. N\xe3o h\xe1 crime sem lei anterior que o defina. N\xe3o h\xe1 pena sem pr\xe9via comina\xe7\xe3o legal. S\xe3o s\xf3 duas frases curtas. Mas dentro delas moram duas prote\xe7\xf5es diferentes. Guarde tr\xeas palavras. Lei anterior. Crime definido. Pena prevista.\n\nA ideia central, em linguagem simples. Em palavras bem simples, funciona assim. Primeiro a lei avisa, depois ela pode punir. Ningu\xe9m pode ser surpreendido com um crime inventado depois do fato. E ningu\xe9m pode receber uma pena que n\xe3o estava escrita antes. \xc9 o Estado dizendo, com anteced\xeancia, o que \xe9 proibido e qual \xe9 a consequ\xeancia. Sem esse aviso anterior, n\xe3o h\xe1 crime e n\xe3o h\xe1 pena.\n\nUma analogia do dia a dia. Pense num jogo de futebol de rua. Antes da partida, combinam as regras com todo mundo. Vale gol de m\xe3o? Pode empurrar? Todo mundo sabe antes de jogar. Seria injusto inventar uma regra no meio do jogo. E punir quem fez algo que, at\xe9 ali, era permitido. Com a lei penal \xe9 igualzinho. A regra precisa existir e ser conhecida antes da jogada. Quem joga sem saber a regra n\xe3o pode ser expulso por ela.\n\nDesmontando as duas metades. Agora vamos separar as duas frases do artigo. A primeira metade fala do crime. N\xe3o h\xe1 crime sem lei anterior que o defina. Definir \xe9 descrever a conduta proibida, com todas as letras. Se a lei n\xe3o descreveu antes, aquela conduta n\xe3o \xe9 crime. A segunda metade fala da pena. N\xe3o h\xe1 pena sem pr\xe9via comina\xe7\xe3o legal. Comina\xe7\xe3o \xe9 a pena escrita na lei, antes do fato. N\xe3o basta proibir, a lei tamb\xe9m precisa anunciar a puni\xe7\xe3o. Crime sem lei anterior n\xe3o existe. Pena sem previs\xe3o anterior tamb\xe9m n\xe3o.\n\nOs termos, um por um. Vamos traduzir as palavras dif\xedceis. Anterior quer dizer que a lei j\xe1 existia antes do fato. Definir \xe9 dizer exatamente qual conduta \xe9 proibida. Comina\xe7\xe3o legal \xe9 a pena prevista na pr\xf3pria lei. Pr\xe9via \xe9 antes, com anteced\xeancia, sem surpresa. E fato \xe9 aquilo que a pessoa fez no mundo real. Juntando tudo, a lei avisa a conduta e a pena, antes de qualquer puni\xe7\xe3o.\n\nO caminho de decis\xe3o, sim ou n\xe3o. Quando cair um caso, percorra este caminho comigo. Primeira pergunta, existia lei proibindo isso antes do fato? Se a resposta for n\xe3o, pare aqui, n\xe3o h\xe1 crime. Se a resposta for sim, fa\xe7a a segunda pergunta. A pena j\xe1 estava escrita nessa lei anterior? Se a resposta for n\xe3o, n\xe3o h\xe1 pena para aplicar. Se as duas respostas forem sim, a\xed sim pode haver crime e pena. Duas perguntas, nessa ordem, resolvem o artigo inteiro.\n\nComparando lado a lado. Compare os dois lados para nunca confundir. De um lado, o crime, que precisa de lei anterior definindo a conduta. Do outro lado, a pena, que precisa de previs\xe3o legal anterior. Crime olha para o que a pessoa fez. Pena olha para a consequ\xeancia que ela pode sofrer. Um protege contra a proibi\xe7\xe3o surpresa. O outro protege contra a puni\xe7\xe3o surpresa. Os dois juntos formam a prote\xe7\xe3o completa do artigo primeiro.\n\nExemplo resolvido. Vamos resolver um exemplo, passo a passo. Em dois mil e vinte, uma conduta era permitida. Em dois mil e vinte e um, uma lei nova passou a proibir essa conduta. A pessoa fez a conduta em dois mil e vinte, antes da lei. Pergunta um, existia lei anterior proibindo? N\xe3o. Ent\xe3o n\xe3o h\xe1 crime, e a hist\xf3ria acaba aqui. Agora o exemplo contr\xe1rio. A lei j\xe1 proibia e j\xe1 previa a pena desde dois mil e dezenove. A pessoa fez a conduta em dois mil e vinte, sabendo da regra. Pergunta um, sim. Pergunta dois, sim. Nesse caso, pode responder pelo crime e pela pena prevista.\n\nPegadinhas de prova. Cuidado com as trocas que a prova adora fazer. Primeira pegadinha, trocar anterior por posterior. Lei posterior criando crime para fato antigo, isso o artigo pro\xedbe. Segunda pegadinha, dizer que basta a conduta ser errada ou feia. Errado na moral n\xe3o \xe9 crime sem lei definindo. Terceira pegadinha, esquecer a segunda metade do artigo. Muita gente lembra do crime e esquece da pena prevista. Quarta pegadinha, achar que costume ou decis\xe3o de juiz cria crime. Crime s\xf3 nasce de lei, escrita e anterior ao fato.\n\nPerguntas para responder de cabe\xe7a. Agora pause na sua cabe\xe7a e responda sem olhar. Primeira pergunta, o que precisa existir antes do fato? Resposta, uma lei definindo a conduta como crime. Segunda pergunta, e para a pena existir? Resposta, a pena precisa estar prevista nessa lei anterior. Terceira pergunta, conduta feia, mas sem lei proibindo, \xe9 crime? Resposta, n\xe3o, sem lei anterior n\xe3o h\xe1 crime. Se voc\xea acertou as tr\xeas, o artigo j\xe1 \xe9 seu.\n\nOnde as pessoas travam. Repare onde quase todo mundo trava. Trava um, confundir lei anterior com lei mais nova. Conserto, anterior \xe9 antes do fato, sempre olhando para tr\xe1s. Trava dois, achar que a pena pode ser inventada no julgamento. Conserto, a pena j\xe1 vem escrita na lei, antes de tudo. Trava tr\xeas, decorar a frase sem entender as duas metades. Conserto, crime de um lado, pena do outro, cada um com seu aviso.\n\nEnsine de volta. Agora ensine de volta, como se explicasse para um amigo. Diga com suas palavras, ningu\xe9m pode ser punido de surpresa. Primeiro a lei avisa o que \xe9 crime e qual \xe9 a pena. S\xf3 depois disso ela pode punir quem descumprir. Se voc\xea consegue explicar assim, sem ler, voc\xea aprendeu de verdade.\n\nPara guardar. Para guardar, repita a f\xf3rmula comigo. Lei anterior definindo, crime poss\xedvel. Pena prevista antes, puni\xe7\xe3o poss\xedvel. Sem aviso anterior, sem crime e sem pena. Primeiro a lei avisa, depois ela pune. Esse \xe9 o artigo primeiro do C\xf3digo Penal. Na pr\xf3xima, a gente continua a partir daqui.",A.b6V)
A.bhW=new B.S(0,0,0.65,"Abertura.",G.c1,null)
A.bdu=new B.S(0,0.65,4.53,"E se o que era crime ontem deixar de ser crime amanh\xe3?",G.aZ,null)
A.bjk=new B.S(0,4.53,7.4,"Hoje \xe9 o artigo segundo do C\xf3digo Penal.",G.c1,null)
A.bcq=new B.S(0,7.4,9.7,"Ele trata da lei penal no tempo.",E.u,null)
A.blE=new B.S(0,9.7,13.08,"E pode abrir a pris\xe3o de quem j\xe1 foi condenado.",E.u,null)
A.bjF=new B.S(1,13.08,14.68,"Uma cena da vida real.",G.aZ,null)
A.bdg=new B.S(1,14.68,17.96,"Imagine uma pessoa condenada, cumprindo pena.",E.u,null)
A.bd7=new B.S(1,17.96,20.73,"Na \xe9poca do fato, a conduta era crime.",E.u,null)
A.bje=new B.S(1,20.73,23.35,"Anos depois, o Congresso muda a lei.",E.u,null)
A.bdd=new B.S(1,23.35,27,"Aquela conduta deixa de ser crime para todo mundo.",E.u,null)
A.bhg=new B.S(1,27,30.64,"Ela continua presa, s\xf3 porque foi condenada antes?",E.u,null)
A.bgo=new B.S(1,30.64,35.52,"Guarde essa cena, porque o artigo segundo responde exatamente isso.",E.u,null)
A.bf8=new B.S(2,35.52,36.71,"Texto oficial.",G.aZ,null)
A.bar=new B.S(2,36.71,40.8,y.W,I.je,null)
A.be8=new B.S(2,40.8,54.33,"Ningu\xe9m pode ser punido por fato que lei posterior deixa de considerar crime, cessando em virtude dela a execu\xe7\xe3o e os efeitos penais da senten\xe7a condenat\xf3ria.",I.je,null)
A.bhZ=new B.S(2,54.33,69.22,"Par\xe1grafo \xfanico. A lei posterior, que de qualquer modo favorecer o agente, aplica-se aos fatos anteriores, ainda que decididos por senten\xe7a condenat\xf3ria transitada em julgado.",E.u,null)
A.bkA=new B.S(2,69.22,72.53,"S\xe3o duas partes olhando para o passado.",E.u,null)
A.bca=new B.S(2,72.53,76.28,"Repare, a lei nova aqui n\xe3o pune, ela ajuda.",E.u,null)
A.bjB=new B.S(2,76.28,78.07,"Guarde tr\xeas palavras.",E.u,null)
A.bif=new B.S(2,78.07,79.26,"Lei posterior.",G.ez,null)
A.bc9=new B.S(2,79.26,80.87,"Favorecer o agente.",G.ez,null)
A.bed=new B.S(2,80.87,82.32,"Fatos anteriores.",G.ez,null)
A.bg1=new B.S(3,82.32,85.52,"A ideia central, em linguagem simples.",G.aZ,null)
A.biE=new B.S(3,85.52,88.88,"Em palavras bem simples, funciona assim.",E.u,null)
A.bb_=new B.S(3,88.88,92.5,"Lei nova que ajuda a pessoa volta no tempo.",E.u,null)
A.beL=new B.S(3,92.5,96.04,"Ela alcan\xe7a fatos antigos, mesmo julgados.",E.u,null)
A.bfF=new B.S(3,96.04,100.24,"Se a conduta deixou de ser crime, a puni\xe7\xe3o acaba.",E.u,null)
A.bez=new B.S(3,100.24,103.69,"Se a pena ficou menor, vale a pena menor.",E.u,null)
A.bim=new B.S(3,103.69,107.48,"Lei nova que piora n\xe3o volta para prejudicar.",E.u,null)
A.bgy=new B.S(4,107.48,109.37,"Uma analogia do dia a dia.",G.aZ,null)
A.bdO=new B.S(4,109.37,112.34,"Pense numa multa de tr\xe2nsito j\xe1 aplicada.",E.u,null)
A.bhy=new B.S(4,112.34,115.68,"Depois, a cidade v\xea que a regra era exagerada.",E.u,null)
A.bkS=new B.S(4,115.68,119.1,"E apaga aquela infra\xe7\xe3o da lista de proibi\xe7\xf5es.",E.u,null)
A.bcN=new B.S(4,119.1,121.93,"Seria justo seguir cobrando essa multa?",E.u,null)
A.biq=new B.S(4,121.93,125.34,"Na lei penal, a l\xf3gica \xe9 parecida e mais forte.",E.u,null)
A.bg3=new B.S(4,125.34,128.82,"Se o fato n\xe3o \xe9 mais crime, a pena n\xe3o continua.",E.u,null)
A.bal=new B.S(4,128.82,132.38,"A regra nova que ajuda limpa o caminho para tr\xe1s.",E.u,null)
A.bkO=new B.S(4,132.38,136.52,"Quem foi punido por algo hoje permitido n\xe3o segue punido.",E.u,null)
A.bcp=new B.S(5,136.52,138.47,"Desmontando as duas partes.",G.aZ,null)
A.bak=new B.S(5,138.47,141.72,"Agora vamos separar as duas partes do artigo.",E.u,null)
A.bgH=new B.S(5,141.72,145.26,"A primeira parte \xe9 a principal, chamada de caput.",E.u,null)
A.bhw=new B.S(5,145.26,148.44,"Ela fala da conduta que deixou de ser crime.",E.u,null)
A.bjC=new B.S(5,148.44,154,"Ningu\xe9m pode ser punido por fato que lei posterior deixa de considerar crime.",E.u,null)
A.bbL=new B.S(5,154,157.1,"A execu\xe7\xe3o para e os efeitos penais cessam.",E.u,null)
A.bb9=new B.S(5,157.1,159.63,"Indeniza\xe7\xe3o civil \xe9 outra hist\xf3ria.",E.u,null)
A.bhs=new B.S(5,159.63,162.23,"A segunda parte \xe9 o par\xe1grafo \xfanico.",E.u,null)
A.bhH=new B.S(5,162.23,165.7,"Ele fala da lei posterior que favorece o agente.",E.u,null)
A.bi6=new B.S(5,165.7,168.23,"Favorecer pode ser diminuir a pena.",E.u,null)
A.bcM=new B.S(5,168.23,171.62,"Essa lei melhor se aplica aos fatos anteriores.",E.u,null)
A.bef=new B.S(5,171.62,175.09,"E vale mesmo com senten\xe7a transitada em julgado.",E.u,null)
A.bjJ=new B.S(5,175.09,179.64,"Apagou o crime, acaba a puni\xe7\xe3o, melhorou, vale a regra melhor.",E.u,null)
A.bd4=new B.S(6,179.64,181.32,"Os termos, um por um.",G.aZ,null)
A.beH=new B.S(6,181.32,184.19,"Vamos traduzir as palavras dif\xedceis.",E.u,null)
A.beQ=new B.S(6,184.19,187.55,"Posterior \xe9 a lei que veio depois do fato.",E.u,null)
A.bb5=new B.S(6,187.55,190.83,"Agente \xe9 a pessoa que praticou a conduta.",E.u,null)
A.bfb=new B.S(6,190.83,193.78,"Favorecer \xe9 melhorar a situa\xe7\xe3o dela.",E.u,null)
A.bih=new B.S(6,193.78,198.02,"Transitada em julgado \xe9 a decis\xe3o final, sem recurso.",E.u,null)
A.bin=new B.S(6,198.02,200.65,"Execu\xe7\xe3o \xe9 o cumprimento da pena.",E.u,null)
A.baR=new B.S(6,200.65,206.09,"Efeitos penais s\xe3o consequ\xeancias da condena\xe7\xe3o, como a reincid\xeancia.",E.u,null)
A.bac=new B.S(6,206.09,210.56,"Juntando tudo, lei nova que ajuda alcan\xe7a o fato antigo.",E.u,null)
A.bhV=new B.S(7,210.56,213.02,"O caminho de decis\xe3o, sim ou n\xe3o.",G.aZ,null)
A.bjS=new B.S(7,213.02,216.74,y.p,E.u,null)
A.bcZ=new B.S(7,216.74,220.09,"Primeira pergunta, a lei nova apagou o crime?",E.u,null)
A.bcd=new B.S(7,220.09,223.89,"Se sim, a puni\xe7\xe3o acaba e os efeitos penais cessam.",E.u,null)
A.bae=new B.S(7,223.89,226.27,"Se n\xe3o, fa\xe7a a segunda pergunta.",E.u,null)
A.bgm=new B.S(7,226.27,229.92,"A lei nova favorece o agente de algum outro modo?",E.u,null)
A.bix=new B.S(7,229.92,232.82,"Se sim, ela se aplica ao fato anterior.",E.u,null)
A.blw=new B.S(7,232.82,235.8,"Se as duas forem n\xe3o, vale a lei antiga.",E.u,null)
A.bf3=new B.S(7,235.8,239.08,"Senten\xe7a final n\xe3o bloqueia a lei que ajuda.",E.u,null)
A.bk3=new B.S(8,239.08,240.82,"Comparando lado a lado.",G.aZ,null)
A.bly=new B.S(8,240.82,244.08,y.O,E.u,null)
A.bjV=new B.S(8,244.08,247.04,"De um lado, a conduta n\xe3o \xe9 mais crime.",E.u,null)
A.bgs=new B.S(8,247.04,251.21,"Nesse caso, para a execu\xe7\xe3o e cessam os efeitos penais.",E.u,null)
A.bc3=new B.S(8,251.21,254.62,"Do outro, continua crime, mas a lei melhorou.",E.u,null)
A.bh5=new B.S(8,254.62,257.96,"A pessoa segue condenada, pela regra melhor.",E.u,null)
A.bhu=new B.S(8,257.96,260.76,"Um lado apaga a puni\xe7\xe3o por completo.",E.u,null)
A.blK=new B.S(8,260.76,263.94,"O outro lado s\xf3 deixa a puni\xe7\xe3o mais leve.",E.u,null)
A.be2=new B.S(8,263.94,267.28,"Nos dois, a lei nova ajuda e volta no tempo.",E.u,null)
A.bfw=new B.S(9,267.28,268.62,"Exemplo resolvido.",G.aZ,null)
A.baG=new B.S(9,268.62,272.12,"Vamos resolver o caso do Carlos, passo a passo.",E.u,null)
A.bcR=new B.S(9,272.12,279.33,"Carlos fez em dois mil e vinte uma conduta que na \xe9poca era crime e foi condenado a cumprir pena.",E.u,null)
A.baf=new B.S(9,279.33,285.58,"Em dois mil e vinte e seis, uma lei nova deixou de tratar aquela conduta como crime.",E.u,null)
A.bjL=new B.S(9,285.58,292.65,"Pelo artigo segundo, Carlos para de cumprir a pena, porque aquilo que ele fez n\xe3o \xe9 mais crime.",E.u,null)
A.bdL=new B.S(9,292.65,296.75,"Pergunta um do nosso caminho, deixou de ser crime? Sim.",E.u,null)
A.bdy=new B.S(9,296.75,300.39,"Ent\xe3o a execu\xe7\xe3o para e os efeitos penais cessam.",E.u,null)
A.bfv=new B.S(9,300.39,302.03,"Agora mude um detalhe.",E.u,null)
A.beG=new B.S(9,302.03,311.55,"Se a lei de dois mil e vinte e seis s\xf3 tivesse diminu\xeddo a pena, Carlos continuaria condenado, mas cumpriria a pena nova, menor.",E.u,null)
A.bcW=new B.S(9,311.55,315.57,"Viu a diferen\xe7a entre apagar o crime e aliviar a pena?",E.u,null)
A.bgl=new B.S(9,315.57,319.44,"Nos dois casos, a lei nova ajudou e voltou no tempo.",E.u,null)
A.bcQ=new B.S(10,319.44,321,"Pegadinhas de prova.",G.aZ,null)
A.bjj=new B.S(10,321,324.58,y.N,E.u,null)
A.bjm=new B.S(10,324.58,328.71,"Primeira, dizer que senten\xe7a final impede a lei nova.",E.u,null)
A.bdT=new B.S(10,328.71,332.29,"N\xe3o impede, vale at\xe9 no transitado em julgado.",E.u,null)
A.bi0=new B.S(10,332.29,336.5,"Segunda, achar que s\xf3 vale para processo em andamento.",E.u,null)
A.bdS=new B.S(10,336.5,339.38,"Vale tamb\xe9m para quem j\xe1 cumpre pena.",E.u,null)
A.bhG=new B.S(10,339.38,343.27,"Terceira, confundir pena menor com apagar o crime.",E.u,null)
A.bbK=new B.S(10,343.27,347.63,"Pena menor mant\xe9m a condena\xe7\xe3o, crime apagado a encerra.",E.u,null)
A.bk0=new B.S(10,347.63,351.22,"Quarta, pensar que lei mais dura tamb\xe9m volta.",E.u,null)
A.bcF=new B.S(10,351.22,354.72,"Lei posterior s\xf3 volta se favorecer o agente.",E.u,null)
A.bbS=new B.S(11,354.72,357.58,"Perguntas para responder de cabe\xe7a.",G.aZ,null)
A.bde=new B.S(11,357.58,361.43,y.g,E.u,null)
A.bdQ=new B.S(11,361.43,364.94,"Primeira, a conduta n\xe3o \xe9 mais crime, e a\xed?",E.u,null)
A.beo=new B.S(11,364.94,369.28,"Resposta, para a execu\xe7\xe3o e cessam os efeitos penais.",E.u,null)
A.bka=new B.S(11,369.28,373.69,"Segunda pergunta, a lei nova s\xf3 diminuiu a pena, e a\xed?",E.u,null)
A.baK=new B.S(11,373.69,378.11,"Resposta, vale a pena nova, menor, para o fato antigo.",E.u,null)
A.baF=new B.S(11,378.11,382.2,"Terceira, senten\xe7a final bloqueia a lei que ajuda?",E.u,null)
A.bjQ=new B.S(11,382.2,386.2,"Resposta, n\xe3o, vale at\xe9 no transitado em julgado.",E.u,null)
A.bl_=new B.S(11,386.2,389.72,y.q,E.u,null)
A.bbm=new B.S(12,389.72,391.48,"Onde as pessoas travam.",G.aZ,null)
A.bbY=new B.S(12,391.48,394.17,"Repare onde quase todo mundo trava.",E.u,null)
A.baJ=new B.S(12,394.17,398.23,"Trava um, achar que lei nova n\xe3o alcan\xe7a fato antigo.",E.u,null)
A.bc6=new B.S(12,398.23,401.53,"Conserto, alcan\xe7a quando favorece o agente.",E.u,null)
A.bb2=new B.S(12,401.53,405.75,"Trava dois, confundir pena menor com fim da condena\xe7\xe3o.",E.u,null)
A.bej=new B.S(12,405.75,409.97,"Conserto, pena menor continua condena\xe7\xe3o, s\xf3 mais leve.",E.u,null)
A.bbP=new B.S(12,409.97,414.34,"Trava tr\xeas, esquecer que os efeitos penais tamb\xe9m cessam.",E.u,null)
A.bhl=new B.S(12,414.34,418.48,"Conserto, a condena\xe7\xe3o tamb\xe9m perde os efeitos penais.",E.u,null)
A.bbM=new B.S(13,418.48,419.67,"Ensine de volta.",G.aZ,null)
A.bjz=new B.S(13,419.67,423.82,y.r,E.u,null)
A.baX=new B.S(13,423.82,427.23,"Diga assim, lei nova que ajuda volta no tempo.",E.u,null)
A.bii=new B.S(13,427.23,431.68,"Se o fato deixou de ser crime, ningu\xe9m segue punido por ele.",E.u,null)
A.bij=new B.S(13,431.68,436.35,"Se s\xf3 melhorou, vale a regra melhor, mesmo ap\xf3s senten\xe7a final.",E.u,null)
A.bgn=new B.S(13,436.35,439.84,"Se explica assim, sem ler, aprendeu de verdade.",E.u,null)
A.beu=new B.S(14,439.84,440.82,"Para guardar.",G.aZ,null)
A.bbw=new B.S(14,440.82,443.68,"Para guardar, repita a f\xf3rmula comigo.",G.c1,null)
A.biw=new B.S(14,443.68,446.62,"Deixou de ser crime, puni\xe7\xe3o encerrada.",G.c1,null)
A.bft=new B.S(14,446.62,449.63,"Lei nova melhor, regra melhor para tr\xe1s.",G.c1,null)
A.bjh=new B.S(14,449.63,453.1,"Senten\xe7a final n\xe3o bloqueia quem \xe9 favorecido.",G.c1,null)
A.beh=new B.S(14,453.1,456.03,"Lei que ajuda volta, lei que piora n\xe3o.",G.c1,null)
A.biO=new B.S(14,456.03,459.05,"Esse \xe9 o artigo segundo do C\xf3digo Penal.",G.c1,null)
A.bkJ=new B.S(14,459.05,462.38,y.i,G.c1,null)
A.cct=w([A.bhW,A.bdu,A.bjk,A.bcq,A.blE,A.bjF,A.bdg,A.bd7,A.bje,A.bdd,A.bhg,A.bgo,A.bf8,A.bar,A.be8,A.bhZ,A.bkA,A.bca,A.bjB,A.bif,A.bc9,A.bed,A.bg1,A.biE,A.bb_,A.beL,A.bfF,A.bez,A.bim,A.bgy,A.bdO,A.bhy,A.bkS,A.bcN,A.biq,A.bg3,A.bal,A.bkO,A.bcp,A.bak,A.bgH,A.bhw,A.bjC,A.bbL,A.bb9,A.bhs,A.bhH,A.bi6,A.bcM,A.bef,A.bjJ,A.bd4,A.beH,A.beQ,A.bb5,A.bfb,A.bih,A.bin,A.baR,A.bac,A.bhV,A.bjS,A.bcZ,A.bcd,A.bae,A.bgm,A.bix,A.blw,A.bf3,A.bk3,A.bly,A.bjV,A.bgs,A.bc3,A.bh5,A.bhu,A.blK,A.be2,A.bfw,A.baG,A.bcR,A.baf,A.bjL,A.bdL,A.bdy,A.bfv,A.beG,A.bcW,A.bgl,A.bcQ,A.bjj,A.bjm,A.bdT,A.bi0,A.bdS,A.bhG,A.bbK,A.bk0,A.bcF,A.bbS,A.bde,A.bdQ,A.beo,A.bka,A.baK,A.baF,A.bjQ,A.bl_,A.bbm,A.bbY,A.baJ,A.bc6,A.bb2,A.bej,A.bbP,A.bhl,A.bbM,A.bjz,A.baX,A.bii,A.bij,A.bgn,A.beu,A.bbw,A.biw,A.bft,A.bjh,A.beh,A.biO,A.bkJ],x.I)
A.c4q=w(["","O que mudou","O que acontece"],x.s)
A.cfD=w(["Crime apagado","Conduta n\xe3o \xe9 mais crime","Puni\xe7\xe3o encerrada e efeitos penais cessam"],x.s)
A.cBv=w(["Lei melhor","Pena menor ou outra vantagem","Regra nova vale para o fato anterior"],x.s)
A.csG=w([A.cfD,A.cBv],x.E)
A.dRb=new H.oX("Artigo 2\xba do CP, quando a lei nova ajuda",A.c4q,A.csG)
A.d_C=new C.dy([8,A.dRb],x.V)
A.ceu=w(["A conduta deixou de ser crime, o que acontece com quem foi condenado?","E se a lei nova s\xf3 diminuiu a pena?","Senten\xe7a j\xe1 final, transitada em julgado, bloqueia a lei que ajuda?","Lei nova mais dura tamb\xe9m volta no tempo?","Vale s\xf3 para processo ainda em andamento?"],x.s)
A.czz=w(["Para a execu\xe7\xe3o da pena e cessam os efeitos penais da condena\xe7\xe3o. Ningu\xe9m segue punido por fato que a lei posterior deixou de considerar crime.","Vale a pena nova, menor, aplicada ao fato anterior. A pessoa continua condenada, s\xf3 que pela regra melhor.","N\xe3o bloqueia. A lei posterior que favorece o agente se aplica aos fatos anteriores, ainda que decididos por senten\xe7a condenat\xf3ria transitada em julgado.","N\xe3o. Lei posterior s\xf3 volta quando favorece o agente, de qualquer modo. Para piorar, nunca.","N\xe3o. Vale tamb\xe9m para quem j\xe1 cumpre pena e para quem j\xe1 teve senten\xe7a final."],x.s)
A.dS9=new H.i0("Lei posterior","A lei que veio depois do fato. No artigo segundo, \xe9 essa lei nova, e n\xe3o a antiga, que pode mudar a situa\xe7\xe3o de quem j\xe1 foi condenado.")
A.dS6=new H.i0("Agente","A pessoa que praticou a conduta. \xc9 ela quem a lei nova precisa favorecer para voltar no tempo.")
A.dSf=new H.i0("Favorecer","Melhorar a situa\xe7\xe3o do agente de qualquer modo, como diminuir a pena. Se a lei nova piora, ela n\xe3o se aplica ao fato antigo.")
A.dSw=new H.i0("Abolitio criminis","A aboli\xe7\xe3o do crime, quando a lei posterior deixa de considerar crime uma conduta que antes era. Com ela, para a execu\xe7\xe3o e cessam os efeitos penais da condena\xe7\xe3o.")
A.dS5=new H.i0("Senten\xe7a transitada em julgado","A decis\xe3o final, sem recurso pendente. Mesmo ela n\xe3o bloqueia a lei posterior que favorece o agente.")
A.dSe=new H.i0("Efeitos penais","As consequ\xeancias penais da condena\xe7\xe3o, como gerar reincid\xeancia. Quando o crime \xe9 abolido, esses efeitos cessam junto com a execu\xe7\xe3o da pena.")
A.chO=w([A.dS9,A.dS6,A.dSf,A.dSw,A.dS5,A.dSe],x.R)
A.b6S=new H.Dr("Lei nova que favorece volta no tempo e beneficia o agente","Se lei posterior deixa de considerar o fato crime, ningu\xe9m pode ser punido por ele, e a lei mais favor\xe1vel se aplica aos fatos anteriores, mesmo com senten\xe7a j\xe1 transitada em julgado.","S\xe3o duas faces: a aboli\xe7\xe3o do crime apaga execu\xe7\xe3o e efeitos penais da condena\xe7\xe3o, e a lei posterior mais ben\xe9fica retroage para favorecer o agente. A retroatividade aqui \xe9 s\xf3 para beneficiar. Lei nova mais severa n\xe3o volta, como manda a anterioridade do art. 1\xba.",A.ceu,A.czz,"Crime apagado de um lado, lei melhor do outro, e nos dois a lei nova ajuda e volta no tempo. Senten\xe7a final n\xe3o bloqueia quem \xe9 favorecido.","Crime apagado = puni\xe7\xe3o encerrada\nLei nova melhor + fato anterior = regra melhor","Se a lei nova ajuda, ela alcan\xe7a o fato anterior. Senten\xe7a final n\xe3o bloqueia quem \xe9 favorecido.",N.ael,A.chO,"O caso do Carlos","Carlos fez em 2020 uma conduta que na \xe9poca era crime e foi condenado a cumprir pena. Em 2026, uma lei nova deixou de tratar aquela conduta como crime. Pelo art. 2\xba, Carlos para de cumprir a pena, porque aquilo que ele fez n\xe3o \xe9 mais crime. Se a lei de 2026 s\xf3 tivesse diminu\xeddo a pena, Carlos continuaria condenado, mas cumpriria a pena nova, menor.")
A.aEa=new D.Hh("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/lei-seca/cp-artigo-2-droll-barge.mp3",A.cct,A.d_C,"Abertura. E se o que era crime ontem deixar de ser crime amanh\xe3? Hoje \xe9 o artigo segundo do C\xf3digo Penal. Ele trata da lei penal no tempo. E pode abrir a pris\xe3o de quem j\xe1 foi condenado.\\n\\nUma cena da vida real. Imagine uma pessoa condenada, cumprindo pena. Na \xe9poca do fato, a conduta era crime. Anos depois, o Congresso muda a lei. Aquela conduta deixa de ser crime para todo mundo. Ela continua presa, s\xf3 porque foi condenada antes? Guarde essa cena, porque o artigo segundo responde exatamente isso.\\n\\nTexto oficial. Leia comigo o texto da lei, palavra por palavra. Ningu\xe9m pode ser punido por fato que lei posterior deixa de considerar crime, cessando em virtude dela a execu\xe7\xe3o e os efeitos penais da senten\xe7a condenat\xf3ria. Par\xe1grafo \xfanico. A lei posterior, que de qualquer modo favorecer o agente, aplica-se aos fatos anteriores, ainda que decididos por senten\xe7a condenat\xf3ria transitada em julgado. S\xe3o duas partes olhando para o passado. Repare, a lei nova aqui n\xe3o pune, ela ajuda. Guarde tr\xeas palavras. Lei posterior. Favorecer o agente. Fatos anteriores.\\n\\nA ideia central, em linguagem simples. Em palavras bem simples, funciona assim. Lei nova que ajuda a pessoa volta no tempo. Ela alcan\xe7a fatos antigos, mesmo julgados. Se a conduta deixou de ser crime, a puni\xe7\xe3o acaba. Se a pena ficou menor, vale a pena menor. Lei nova que piora n\xe3o volta para prejudicar.\\n\\nUma analogia do dia a dia. Pense numa multa de tr\xe2nsito j\xe1 aplicada. Depois, a cidade v\xea que a regra era exagerada. E apaga aquela infra\xe7\xe3o da lista de proibi\xe7\xf5es. Seria justo seguir cobrando essa multa? Na lei penal, a l\xf3gica \xe9 parecida e mais forte. Se o fato n\xe3o \xe9 mais crime, a pena n\xe3o continua. A regra nova que ajuda limpa o caminho para tr\xe1s. Quem foi punido por algo hoje permitido n\xe3o segue punido.\\n\\nDesmontando as duas partes. Agora vamos separar as duas partes do artigo. A primeira parte \xe9 a principal, chamada de caput. Ela fala da conduta que deixou de ser crime. Ningu\xe9m pode ser punido por fato que lei posterior deixa de considerar crime. A execu\xe7\xe3o para e os efeitos penais cessam. Indeniza\xe7\xe3o civil \xe9 outra hist\xf3ria. A segunda parte \xe9 o par\xe1grafo \xfanico. Ele fala da lei posterior que favorece o agente. Favorecer pode ser diminuir a pena. Essa lei melhor se aplica aos fatos anteriores. E vale mesmo com senten\xe7a transitada em julgado. Apagou o crime, acaba a puni\xe7\xe3o, melhorou, vale a regra melhor.\\n\\nOs termos, um por um. Vamos traduzir as palavras dif\xedceis. Posterior \xe9 a lei que veio depois do fato. Agente \xe9 a pessoa que praticou a conduta. Favorecer \xe9 melhorar a situa\xe7\xe3o dela. Transitada em julgado \xe9 a decis\xe3o final, sem recurso. Execu\xe7\xe3o \xe9 o cumprimento da pena. Efeitos penais s\xe3o consequ\xeancias da condena\xe7\xe3o, como a reincid\xeancia. Juntando tudo, lei nova que ajuda alcan\xe7a o fato antigo.\\n\\nO caminho de decis\xe3o, sim ou n\xe3o. Quando cair um caso, percorra este caminho comigo. Primeira pergunta, a lei nova apagou o crime? Se sim, a puni\xe7\xe3o acaba e os efeitos penais cessam. Se n\xe3o, fa\xe7a a segunda pergunta. A lei nova favorece o agente de algum outro modo? Se sim, ela se aplica ao fato anterior. Se as duas forem n\xe3o, vale a lei antiga. Senten\xe7a final n\xe3o bloqueia a lei que ajuda.\\n\\nComparando lado a lado. Compare os dois lados para nunca confundir. De um lado, a conduta n\xe3o \xe9 mais crime. Nesse caso, para a execu\xe7\xe3o e cessam os efeitos penais. Do outro, continua crime, mas a lei melhorou. A pessoa segue condenada, pela regra melhor. Um lado apaga a puni\xe7\xe3o por completo. O outro lado s\xf3 deixa a puni\xe7\xe3o mais leve. Nos dois, a lei nova ajuda e volta no tempo.\\n\\nExemplo resolvido. Vamos resolver o caso do Carlos, passo a passo. Carlos fez em dois mil e vinte uma conduta que na \xe9poca era crime e foi condenado a cumprir pena. Em dois mil e vinte e seis, uma lei nova deixou de tratar aquela conduta como crime. Pelo artigo segundo, Carlos para de cumprir a pena, porque aquilo que ele fez n\xe3o \xe9 mais crime. Pergunta um do nosso caminho, deixou de ser crime? Sim. Ent\xe3o a execu\xe7\xe3o para e os efeitos penais cessam. Agora mude um detalhe. Se a lei de dois mil e vinte e seis s\xf3 tivesse diminu\xeddo a pena, Carlos continuaria condenado, mas cumpriria a pena nova, menor. Viu a diferen\xe7a entre apagar o crime e aliviar a pena? Nos dois casos, a lei nova ajudou e voltou no tempo.\\n\\nPegadinhas de prova. Cuidado com as trocas que a prova adora fazer. Primeira, dizer que senten\xe7a final impede a lei nova. N\xe3o impede, vale at\xe9 no transitado em julgado. Segunda, achar que s\xf3 vale para processo em andamento. Vale tamb\xe9m para quem j\xe1 cumpre pena. Terceira, confundir pena menor com apagar o crime. Pena menor mant\xe9m a condena\xe7\xe3o, crime apagado a encerra. Quarta, pensar que lei mais dura tamb\xe9m volta. Lei posterior s\xf3 volta se favorecer o agente.\\n\\nPerguntas para responder de cabe\xe7a. Agora pause na sua cabe\xe7a e responda sem olhar. Primeira, a conduta n\xe3o \xe9 mais crime, e a\xed? Resposta, para a execu\xe7\xe3o e cessam os efeitos penais. Segunda pergunta, a lei nova s\xf3 diminuiu a pena, e a\xed? Resposta, vale a pena nova, menor, para o fato antigo. Terceira, senten\xe7a final bloqueia a lei que ajuda? Resposta, n\xe3o, vale at\xe9 no transitado em julgado. Se voc\xea acertou as tr\xeas, o artigo j\xe1 \xe9 seu.\\n\\nOnde as pessoas travam. Repare onde quase todo mundo trava. Trava um, achar que lei nova n\xe3o alcan\xe7a fato antigo. Conserto, alcan\xe7a quando favorece o agente. Trava dois, confundir pena menor com fim da condena\xe7\xe3o. Conserto, pena menor continua condena\xe7\xe3o, s\xf3 mais leve. Trava tr\xeas, esquecer que os efeitos penais tamb\xe9m cessam. Conserto, a condena\xe7\xe3o tamb\xe9m perde os efeitos penais.\\n\\nEnsine de volta. Agora ensine de volta, como se explicasse para um amigo. Diga assim, lei nova que ajuda volta no tempo. Se o fato deixou de ser crime, ningu\xe9m segue punido por ele. Se s\xf3 melhorou, vale a regra melhor, mesmo ap\xf3s senten\xe7a final. Se explica assim, sem ler, aprendeu de verdade.\\n\\nPara guardar. Para guardar, repita a f\xf3rmula comigo. Deixou de ser crime, puni\xe7\xe3o encerrada. Lei nova melhor, regra melhor para tr\xe1s. Senten\xe7a final n\xe3o bloqueia quem \xe9 favorecido. Lei que ajuda volta, lei que piora n\xe3o. Esse \xe9 o artigo segundo do C\xf3digo Penal. Na pr\xf3xima, a gente continua a partir daqui.",A.b6S)
A.bjR=new B.S(0,0,0.72,"Abertura.",G.c1,null)
A.biU=new B.S(0,0.72,7.17,"Uma lei criada s\xf3 para uma emerg\xeancia pode punir depois que a emerg\xeancia acabou?",G.aZ,null)
A.biI=new B.S(0,7.17,10.47,"Hoje \xe9 o artigo terceiro do C\xf3digo Penal.",G.c1,null)
A.blz=new B.S(0,10.47,14.33,"A ep\xedgrafe dele \xe9 lei excepcional ou tempor\xe1ria.",E.u,null)
A.bcj=new B.S(0,14.33,18.6,"E a resposta \xe9 sim, se o fato foi durante a vig\xeancia.",E.u,null)
A.bh6=new B.S(1,18.6,20.24,"Uma cena da vida real.",G.aZ,null)
A.big=new B.S(1,20.24,24.13,"Imagine uma calamidade atingindo uma cidade inteira.",E.u,null)
A.bbc=new B.S(1,24.13,28.09,"Surge ent\xe3o uma lei tempor\xe1ria punindo certa conduta.",E.u,null)
A.bhT=new B.S(1,28.09,31.53,"Uma pessoa pratica essa conduta na calamidade.",E.u,null)
A.bbB=new B.S(1,31.53,35.93,"Depois, a calamidade passa e a lei tempor\xe1ria chega ao fim.",E.u,null)
A.bbJ=new B.S(1,35.93,39.6,"S\xf3 ent\xe3o o caso dessa pessoa chega ao julgamento.",E.u,null)
A.bkQ=new B.S(1,39.6,42.36,"Ela escapa s\xf3 porque a lei j\xe1 acabou?",E.u,null)
A.bgc=new B.S(2,42.36,43.5,"Texto oficial.",G.aZ,null)
A.bdN=new B.S(2,43.5,47.39,y.W,I.je,null)
A.bcc=new B.S(2,47.39,57.46,"A lei excepcional ou tempor\xe1ria, embora decorrido o per\xedodo de sua dura\xe7\xe3o ou cessadas as circunst\xe2ncias que a determinaram,",I.je,null)
A.bgF=new B.S(2,57.46,61.44,"aplica-se ao fato praticado durante sua vig\xeancia.",E.u,null)
A.blm=new B.S(2,61.44,65.5,"\xc9 uma frase s\xf3, mas ela carrega uma regra inteira.",E.u,null)
A.bfo=new B.S(2,65.5,68.26,"O ponto decisivo \xe9 a data do fato.",E.u,null)
A.bkh=new B.S(2,68.26,69.81,"Guarde tr\xeas ideias.",E.u,null)
A.bjW=new B.S(2,69.81,70.94,"Lei que acaba.",G.ez,null)
A.bgg=new B.S(2,70.94,72.89,"Fato durante a vig\xeancia.",G.ez,null)
A.bi7=new B.S(2,72.89,74.76,"Aplica\xe7\xe3o mesmo depois.",G.ez,null)
A.bja=new B.S(3,74.76,77.6,"A ideia central, em linguagem simples.",G.aZ,null)
A.bbz=new B.S(3,77.6,80.59,"Em palavras bem simples, funciona assim.",E.u,null)
A.bkX=new B.S(3,80.59,84.4,"Algumas leis nascem com data ou motivo para acabar.",E.u,null)
A.bfB=new B.S(3,84.4,88.22,"Mesmo depois do fim, elas alcan\xe7am o passado delas.",E.u,null)
A.bas=new B.S(3,88.22,93,"Quem praticou o fato enquanto a lei valia responde por essa lei.",E.u,null)
A.bd0=new B.S(3,93,96.44,"N\xe3o importa se o julgamento vem depois do fim.",E.u,null)
A.bkP=new B.S(3,96.44,101,"O que manda \xe9 o momento do fato, n\xe3o o momento do julgamento.",E.u,null)
A.bex=new B.S(4,101,102.89,"Uma analogia do dia a dia.",G.aZ,null)
A.bf0=new B.S(4,102.89,106.39,"Pense numa rua interditada durante uma enchente.",E.u,null)
A.bho=new B.S(4,106.39,109.45,"A placa avisa que ningu\xe9m pode atravessar.",E.u,null)
A.bgV=new B.S(4,109.45,113.24,"Um motorista ignora a placa e atravessa mesmo assim.",E.u,null)
A.bb0=new B.S(4,113.24,116.22,"Dias depois, a \xe1gua baixa e a rua reabre.",E.u,null)
A.bjM=new B.S(4,116.22,119.94,"A multa chega na casa dele s\xf3 depois da reabertura.",E.u,null)
A.biz=new B.S(4,119.94,123.73,"Seria estranho ele dizer que a interdi\xe7\xe3o j\xe1 acabou.",E.u,null)
A.bbg=new B.S(4,123.73,128.24,"A infra\xe7\xe3o aconteceu durante a interdi\xe7\xe3o, e \xe9 isso que conta.",E.u,null)
A.bfO=new B.S(4,128.24,132.32,"Com a lei excepcional ou tempor\xe1ria, a l\xf3gica \xe9 a mesma.",E.u,null)
A.bgL=new B.S(5,132.32,134.52,"Desmontando a lei que acaba.",G.aZ,null)
A.bbO=new B.S(5,134.52,137.81,"Agora vamos separar as pe\xe7as desse artigo.",E.u,null)
A.blt=new B.S(5,137.81,140.32,"Primeira pe\xe7a, a lei tempor\xe1ria.",E.u,null)
A.bbv=new B.S(5,140.32,144.01,"Ela j\xe1 nasce com um per\xedodo de dura\xe7\xe3o marcado.",E.u,null)
A.be_=new B.S(5,144.01,147.77,"Passou o per\xedodo, ela n\xe3o vale para fatos novos.",E.u,null)
A.bfk=new B.S(5,147.77,150.28,"Segunda pe\xe7a, a lei excepcional.",E.u,null)
A.beM=new B.S(5,150.28,153.89,"Ela nasce de uma circunst\xe2ncia fora do normal.",E.u,null)
A.bh9=new B.S(5,153.89,158.52,"Quando essa circunst\xe2ncia cessa, ela tamb\xe9m deixa de valer.",E.u,null)
A.beJ=new B.S(5,158.52,161.73,"Terceira pe\xe7a, a regra que junta as duas.",E.u,null)
A.ben=new B.S(5,161.73,166.75,"Mesmo depois do fim, a lei continua se aplicando ao fato antigo.",E.u,null)
A.bbr=new B.S(5,166.75,170.6,"Mas s\xf3 ao fato praticado durante a vig\xeancia dela.",E.u,null)
A.bdx=new B.S(5,170.6,174.36,"Fato depois do fim n\xe3o \xe9 alcan\xe7ado por essa lei.",E.u,null)
A.bg7=new B.S(6,174.36,176.06,"Os termos, um por um.",G.aZ,null)
A.bf5=new B.S(6,176.06,178.98,"Vamos traduzir as palavras dif\xedceis.",E.u,null)
A.bic=new B.S(6,178.98,182.95,"Tempor\xe1ria \xe9 a lei com prazo de dura\xe7\xe3o definido.",E.u,null)
A.bld=new B.S(6,182.95,187.81,"Excepcional \xe9 a lei criada para uma situa\xe7\xe3o fora do normal.",E.u,null)
A.bfE=new B.S(6,187.81,191.62,"Vig\xeancia \xe9 o per\xedodo em que a lei est\xe1 valendo.",E.u,null)
A.bgZ=new B.S(6,191.62,195.91,"Decorrido \xe9 prazo passado, cessadas \xe9 motivo acabado.",E.u,null)
A.bgz=new B.S(6,195.91,200.45,"Circunst\xe2ncias que a determinaram s\xe3o os motivos da lei.",E.u,null)
A.bjn=new B.S(6,200.45,206.28,"Juntando tudo, a lei acaba, mas o fato do tempo dela continua alcan\xe7ado.",E.u,null)
A.bg9=new B.S(7,206.28,208.78,"O caminho de decis\xe3o, sim ou n\xe3o.",G.aZ,null)
A.bko=new B.S(7,208.78,212.57,y.p,E.u,null)
A.bd8=new B.S(7,212.57,216.74,"Primeira pergunta, a lei era excepcional ou tempor\xe1ria?",E.u,null)
A.bdk=new B.S(7,216.74,220.61,"Se a resposta for n\xe3o, este artigo n\xe3o \xe9 o caminho.",E.u,null)
A.bhp=new B.S(7,220.61,224.17,y.e,E.u,null)
A.bcg=new B.S(7,224.17,227.96,"O fato foi praticado durante a vig\xeancia dessa lei?",E.u,null)
A.bf1=new B.S(7,227.96,231.97,"Se a resposta for n\xe3o, ela n\xe3o se aplica a esse fato.",E.u,null)
A.bdR=new B.S(7,231.97,235.99,"Se forem dois sim, ela se aplica mesmo depois do fim.",E.u,null)
A.beq=new B.S(7,235.99,240.16,y.n,E.u,null)
A.bcT=new B.S(8,240.16,241.95,"Comparando lado a lado.",G.aZ,null)
A.bl8=new B.S(8,241.95,245.31,"Compare os dois tipos para nunca confundir.",E.u,null)
A.be0=new B.S(8,245.31,250.22,"De um lado, a lei tempor\xe1ria, que acaba quando o prazo termina.",E.u,null)
A.biv=new B.S(8,250.22,255.91,"Do outro lado, a lei excepcional, que acaba quando a circunst\xe2ncia cessa.",E.u,null)
A.bbb=new B.S(8,255.91,258.01,"Uma olha para o calend\xe1rio.",E.u,null)
A.bfI=new B.S(8,258.01,261.6,"A outra olha para a situa\xe7\xe3o que a fez nascer.",E.u,null)
A.bj6=new B.S(8,261.6,265.42,"O fim de cada uma acontece de um jeito diferente.",E.u,null)
A.blH=new B.S(8,265.42,269.71,"Mas a consequ\xeancia para o fato antigo \xe9 igual nas duas.",E.u,null)
A.bg8=new B.S(8,269.71,273.76,"Quem agiu durante a vig\xeancia responde depois do fim.",E.u,null)
A.bgu=new B.S(9,273.76,275.14,"Exemplo resolvido.",G.aZ,null)
A.bcu=new B.S(9,275.14,278.28,y.I,E.u,null)
A.bgX=new B.S(9,278.28,280.58,"Regra s\xf3 durante a emerg\xeancia.",E.u,null)
A.bdq=new B.S(9,280.58,285.33,"Durante uma calamidade, uma lei tempor\xe1ria pune certa conduta.",E.u,null)
A.baz=new B.S(9,285.33,293.69,"Quem a pratica naquele per\xedodo responde por ela mesmo se o julgamento ocorrer depois que a calamidade acabou.",E.u,null)
A.baZ=new B.S(9,293.69,296.68,"Pergunta um, a lei era tempor\xe1ria? Sim.",E.u,null)
A.bkk=new B.S(9,296.68,300.51,"Pergunta dois, o fato foi durante a vig\xeancia? Sim.",E.u,null)
A.bhJ=new B.S(9,300.51,305.11,"Ent\xe3o a lei se aplica, mesmo com o julgamento depois do fim.",E.u,null)
A.baD=new B.S(9,305.11,307.1,"Agora o exemplo contr\xe1rio.",E.u,null)
A.bhf=new B.S(9,307.1,310.63,"Outra pessoa faz o mesmo depois da calamidade.",E.u,null)
A.blL=new B.S(9,310.63,314.54,"Nesse caso, a lei tempor\xe1ria j\xe1 n\xe3o estava valendo.",E.u,null)
A.bdY=new B.S(9,314.54,317.68,"Logo, ela n\xe3o se aplica a esse fato novo.",E.u,null)
A.bce=new B.S(10,317.68,319.16,"Pegadinhas de prova.",G.aZ,null)
A.bfU=new B.S(10,319.16,322.56,y.N,E.u,null)
A.bf6=new B.S(10,322.56,327.22,"Primeira pegadinha, dizer que o fim da lei apaga o fato antigo.",E.u,null)
A.bfs=new B.S(10,327.22,330.55,"N\xe3o apaga, ela se aplica ao fato da vig\xeancia.",E.u,null)
A.bi1=new B.S(10,330.55,335.36,"Segunda pegadinha, trocar a data do fato pela data do julgamento.",E.u,null)
A.bi9=new B.S(10,335.36,338.46,"O que conta \xe9 quando o fato foi praticado.",E.u,null)
A.beY=new B.S(10,338.46,342.68,"Terceira pegadinha, confundir tempor\xe1ria com excepcional.",E.u,null)
A.bbh=new B.S(10,342.68,347.04,"Tempor\xe1ria tem prazo, excepcional depende da circunst\xe2ncia.",E.u,null)
A.bla=new B.S(10,347.04,351.56,"Quarta pegadinha, aplicar a lei a fato posterior ao fim dela.",E.u,null)
A.blJ=new B.S(10,351.56,355.92,"Depois do fim, ela s\xf3 alcan\xe7a quem agiu durante a vig\xeancia.",E.u,null)
A.biN=new B.S(11,355.92,358.79,"Perguntas para responder de cabe\xe7a.",G.aZ,null)
A.bdJ=new B.S(11,358.79,362.64,y.g,E.u,null)
A.bcU=new B.S(11,362.64,367.97,"Primeira pergunta, a lei acabou e o fato foi durante ela. Aplica?",E.u,null)
A.bfT=new B.S(11,367.97,371.98,"Resposta, sim, ela se aplica ao fato da vig\xeancia.",E.u,null)
A.bkN=new B.S(11,371.98,376.49,"Segunda pergunta, e se o fato foi depois do fim da lei?",E.u,null)
A.bhq=new B.S(11,376.49,381.66,"Resposta, n\xe3o, essa lei n\xe3o alcan\xe7a fato posterior ao fim dela.",E.u,null)
A.bi8=new B.S(11,381.66,386.57,"Terceira pergunta, o que separa a tempor\xe1ria da excepcional?",E.u,null)
A.bda=new B.S(11,386.57,392.56,"Resposta, a tempor\xe1ria tem prazo, a excepcional depende da circunst\xe2ncia.",E.u,null)
A.bjE=new B.S(11,392.56,396.08,y.q,E.u,null)
A.bji=new B.S(12,396.08,397.89,"Onde as pessoas travam.",G.aZ,null)
A.beF=new B.S(12,397.89,400.64,"Repare onde quase todo mundo trava.",E.u,null)
A.bbD=new B.S(12,400.64,405.36,"Trava um, achar que lei que acabou n\xe3o serve para mais nada.",E.u,null)
A.biR=new B.S(12,405.36,409.92,"Conserto, n\xe3o vale para fato novo, mas vale para o antigo.",E.u,null)
A.bcO=new B.S(12,409.92,413.62,"Trava dois, olhar s\xf3 para a data do julgamento.",E.u,null)
A.blb=new B.S(12,413.62,418.57,"Conserto, volte sempre para a data em que o fato foi praticado.",E.u,null)
A.bki=new B.S(12,418.57,422.11,"Trava tr\xeas, misturar prazo com circunst\xe2ncia.",E.u,null)
A.bad=new B.S(12,422.11,426.28,"Conserto, calend\xe1rio de um lado, emerg\xeancia do outro.",E.u,null)
A.bei=new B.S(13,426.28,427.44,"Ensine de volta.",G.aZ,null)
A.bhN=new B.S(13,427.44,431.51,y.r,E.u,null)
A.blo=new B.S(13,431.51,434.77,"Diga assim, tem lei que j\xe1 nasce para acabar.",E.u,null)
A.bel=new B.S(13,434.77,439.49,"Mesmo assim, quem descumpriu enquanto ela valia responde por ela.",E.u,null)
A.bfY=new B.S(13,439.49,443.78,"O julgamento pode vir depois, o que conta \xe9 a data do fato.",E.u,null)
A.bd1=new B.S(13,443.78,448.64,y.k,E.u,null)
A.bkD=new B.S(14,448.64,449.61,"Para guardar.",G.aZ,null)
A.bhK=new B.S(14,449.61,452.44,"Para guardar, repita a f\xf3rmula comigo.",G.c1,null)
A.bci=new B.S(14,452.44,456.53,"Lei tempor\xe1ria ou excepcional, fato durante a vig\xeancia.",G.c1,null)
A.biZ=new B.S(14,456.53,459.14,"Mesmo depois do fim, ela se aplica.",G.c1,null)
A.bjD=new B.S(14,459.14,461.82,"Fato depois do fim, ela n\xe3o alcan\xe7a.",G.c1,null)
A.bio=new B.S(14,461.82,464.95,"A data do fato manda, n\xe3o a do julgamento.",G.c1,null)
A.bjy=new B.S(14,464.95,468,"Esse \xe9 o artigo terceiro do C\xf3digo Penal.",G.c1,null)
A.beZ=new B.S(14,468,471.3,y.i,G.c1,null)
A.cbB=w([A.bjR,A.biU,A.biI,A.blz,A.bcj,A.bh6,A.big,A.bbc,A.bhT,A.bbB,A.bbJ,A.bkQ,A.bgc,A.bdN,A.bcc,A.bgF,A.blm,A.bfo,A.bkh,A.bjW,A.bgg,A.bi7,A.bja,A.bbz,A.bkX,A.bfB,A.bas,A.bd0,A.bkP,A.bex,A.bf0,A.bho,A.bgV,A.bb0,A.bjM,A.biz,A.bbg,A.bfO,A.bgL,A.bbO,A.blt,A.bbv,A.be_,A.bfk,A.beM,A.bh9,A.beJ,A.ben,A.bbr,A.bdx,A.bg7,A.bf5,A.bic,A.bld,A.bfE,A.bgZ,A.bgz,A.bjn,A.bg9,A.bko,A.bd8,A.bdk,A.bhp,A.bcg,A.bf1,A.bdR,A.beq,A.bcT,A.bl8,A.be0,A.biv,A.bbb,A.bfI,A.bj6,A.blH,A.bg8,A.bgu,A.bcu,A.bgX,A.bdq,A.baz,A.baZ,A.bkk,A.bhJ,A.baD,A.bhf,A.blL,A.bdY,A.bce,A.bfU,A.bf6,A.bfs,A.bi1,A.bi9,A.beY,A.bbh,A.bla,A.blJ,A.biN,A.bdJ,A.bcU,A.bfT,A.bkN,A.bhq,A.bi8,A.bda,A.bjE,A.bji,A.beF,A.bbD,A.biR,A.bcO,A.blb,A.bki,A.bad,A.bei,A.bhN,A.blo,A.bel,A.bfY,A.bd1,A.bkD,A.bhK,A.bci,A.biZ,A.bjD,A.bio,A.bjy,A.beZ],x.I)
A.c0h=w(["","Como acaba","Fato praticado durante a vig\xeancia"],x.s)
A.c9e=w(["Lei tempor\xe1ria","Passado o per\xedodo de dura\xe7\xe3o","A lei se aplica, mesmo depois do fim"],x.s)
A.cFm=w(["Lei excepcional","Cessadas as circunst\xe2ncias que a determinaram","A lei se aplica, mesmo depois do fim"],x.s)
A.cKK=w([A.c9e,A.cFm],x.E)
A.dR6=new H.oX("Artigo 3\xba do CP, os dois tipos de lei que acaba",A.c0h,A.cKK)
A.d_A=new C.dy([8,A.dR6],x.V)
A.clF=w(["A lei tempor\xe1ria acabou e o fato foi durante a vig\xeancia dela. Ela ainda se aplica?","E se o fato foi praticado depois do fim da lei?","O que separa a lei tempor\xe1ria da lei excepcional?","A data do julgamento muda a aplica\xe7\xe3o da lei?","O fim da lei apaga a puni\xe7\xe3o de quem agiu durante a vig\xeancia?"],x.s)
A.cQU=w(["Sim. O artigo terceiro manda aplicar a lei excepcional ou tempor\xe1ria ao fato praticado durante sua vig\xeancia, mesmo depois do fim dela.","N\xe3o. Depois do fim, a lei s\xf3 alcan\xe7a quem agiu durante a vig\xeancia. Fato posterior n\xe3o \xe9 alcan\xe7ado por ela.","A tempor\xe1ria tem per\xedodo de dura\xe7\xe3o marcado e acaba quando o prazo passa. A excepcional nasce de uma circunst\xe2ncia fora do normal e acaba quando ela cessa.","N\xe3o. O julgamento pode ocorrer depois que a lei acabou. O que conta \xe9 o fato ter sido praticado enquanto ela valia.","N\xe3o apaga. Ela deixa de valer para fatos novos, mas continua valendo para o fato antigo, praticado na vig\xeancia dela."],x.s)
A.dSi=new H.i0("Lei tempor\xe1ria","Lei que j\xe1 nasce com per\xedodo de dura\xe7\xe3o definido. Passado esse per\xedodo, ela deixa de valer para fatos novos, mas continua alcan\xe7ando o fato praticado durante a vig\xeancia.")
A.dSt=new H.i0("Lei excepcional","Lei criada para uma circunst\xe2ncia fora do normal, como uma calamidade. Quando essa circunst\xe2ncia cessa, ela deixa de valer para fatos novos.")
A.dSc=new H.i0("Vig\xeancia","O per\xedodo em que a lei est\xe1 valendo. \xc9 dentro desse per\xedodo que o fato precisa ter sido praticado para a lei se aplicar depois do fim.")
A.dS7=new H.i0("Circunst\xe2ncias que a determinaram","Os motivos fora do normal que fizeram a lei excepcional nascer. Cessadas quer dizer que esses motivos acabaram.")
A.dSn=new H.i0("Fato praticado durante a vig\xeancia","Aquilo que a pessoa fez enquanto a lei ainda valia. \xc9 essa data que decide a aplica\xe7\xe3o, e n\xe3o a data do julgamento.")
A.dSj=new H.i0("Ultratividade","O nome que se d\xe1 a esse efeito do artigo terceiro. A lei j\xe1 acabou, mas continua se aplicando ao fato do tempo em que ela valia.")
A.cxu=w([A.dSi,A.dSt,A.dSc,A.dS7,A.dSn,A.dSj],x.R)
A.b6T=new H.Dr("Lei tempor\xe1ria ou excepcional continua valendo para o fato do seu tempo","A lei excepcional ou tempor\xe1ria se aplica ao fato praticado durante sua vig\xeancia, mesmo depois de passado o prazo ou cessadas as circunst\xe2ncias que a criaram.","\xc9 a ultratividade: a lei feita para um per\xedodo ou uma emerg\xeancia n\xe3o perde for\xe7a sobre os fatos daquele per\xedodo. Sem isso, bastaria esperar a lei expirar para escapar da puni\xe7\xe3o, e a norma emergencial nasceria fraca. \xc9 exce\xe7\xe3o \xe0 retroatividade ben\xe9fica do art. 2\xba.",A.clF,A.cQU,"Calend\xe1rio de um lado, emerg\xeancia do outro. Nos dois casos, quem praticou o fato durante a vig\xeancia responde pela lei mesmo depois do fim dela.","Lei tempor\xe1ria ou excepcional + fato na vig\xeancia = lei se aplica\nFato depois do fim = lei n\xe3o alcan\xe7a","A lei tempor\xe1ria ou excepcional continua valendo para o fato praticado enquanto ela existia, mesmo com julgamento depois do fim.",N.acr,A.cxu,"Regra s\xf3 durante a emerg\xeancia","Durante uma calamidade, uma lei tempor\xe1ria pune certa conduta. Quem a pratica naquele per\xedodo responde por ela mesmo se o julgamento ocorrer depois que a calamidade acabou.")
A.aEc=new D.Hh("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/lei-seca/cp-artigo-3-droll-barge.mp3",A.cbB,A.d_A,"Abertura. Uma lei criada s\xf3 para uma emerg\xeancia pode punir depois que a emerg\xeancia acabou? Hoje \xe9 o artigo terceiro do C\xf3digo Penal. A ep\xedgrafe dele \xe9 lei excepcional ou tempor\xe1ria. E a resposta \xe9 sim, se o fato foi durante a vig\xeancia.\\n\\nUma cena da vida real. Imagine uma calamidade atingindo uma cidade inteira. Surge ent\xe3o uma lei tempor\xe1ria punindo certa conduta. Uma pessoa pratica essa conduta na calamidade. Depois, a calamidade passa e a lei tempor\xe1ria chega ao fim. S\xf3 ent\xe3o o caso dessa pessoa chega ao julgamento. Ela escapa s\xf3 porque a lei j\xe1 acabou?\\n\\nTexto oficial. Leia comigo o texto da lei, palavra por palavra. A lei excepcional ou tempor\xe1ria, embora decorrido o per\xedodo de sua dura\xe7\xe3o ou cessadas as circunst\xe2ncias que a determinaram, aplica-se ao fato praticado durante sua vig\xeancia. \xc9 uma frase s\xf3, mas ela carrega uma regra inteira. O ponto decisivo \xe9 a data do fato. Guarde tr\xeas ideias. Lei que acaba. Fato durante a vig\xeancia. Aplica\xe7\xe3o mesmo depois.\\n\\nA ideia central, em linguagem simples. Em palavras bem simples, funciona assim. Algumas leis nascem com data ou motivo para acabar. Mesmo depois do fim, elas alcan\xe7am o passado delas. Quem praticou o fato enquanto a lei valia responde por essa lei. N\xe3o importa se o julgamento vem depois do fim. O que manda \xe9 o momento do fato, n\xe3o o momento do julgamento.\\n\\nUma analogia do dia a dia. Pense numa rua interditada durante uma enchente. A placa avisa que ningu\xe9m pode atravessar. Um motorista ignora a placa e atravessa mesmo assim. Dias depois, a \xe1gua baixa e a rua reabre. A multa chega na casa dele s\xf3 depois da reabertura. Seria estranho ele dizer que a interdi\xe7\xe3o j\xe1 acabou. A infra\xe7\xe3o aconteceu durante a interdi\xe7\xe3o, e \xe9 isso que conta. Com a lei excepcional ou tempor\xe1ria, a l\xf3gica \xe9 a mesma.\\n\\nDesmontando a lei que acaba. Agora vamos separar as pe\xe7as desse artigo. Primeira pe\xe7a, a lei tempor\xe1ria. Ela j\xe1 nasce com um per\xedodo de dura\xe7\xe3o marcado. Passou o per\xedodo, ela n\xe3o vale para fatos novos. Segunda pe\xe7a, a lei excepcional. Ela nasce de uma circunst\xe2ncia fora do normal. Quando essa circunst\xe2ncia cessa, ela tamb\xe9m deixa de valer. Terceira pe\xe7a, a regra que junta as duas. Mesmo depois do fim, a lei continua se aplicando ao fato antigo. Mas s\xf3 ao fato praticado durante a vig\xeancia dela. Fato depois do fim n\xe3o \xe9 alcan\xe7ado por essa lei.\\n\\nOs termos, um por um. Vamos traduzir as palavras dif\xedceis. Tempor\xe1ria \xe9 a lei com prazo de dura\xe7\xe3o definido. Excepcional \xe9 a lei criada para uma situa\xe7\xe3o fora do normal. Vig\xeancia \xe9 o per\xedodo em que a lei est\xe1 valendo. Decorrido \xe9 prazo passado, cessadas \xe9 motivo acabado. Circunst\xe2ncias que a determinaram s\xe3o os motivos da lei. Juntando tudo, a lei acaba, mas o fato do tempo dela continua alcan\xe7ado.\\n\\nO caminho de decis\xe3o, sim ou n\xe3o. Quando cair um caso, percorra este caminho comigo. Primeira pergunta, a lei era excepcional ou tempor\xe1ria? Se a resposta for n\xe3o, este artigo n\xe3o \xe9 o caminho. Se a resposta for sim, fa\xe7a a segunda pergunta. O fato foi praticado durante a vig\xeancia dessa lei? Se a resposta for n\xe3o, ela n\xe3o se aplica a esse fato. Se forem dois sim, ela se aplica mesmo depois do fim. Duas perguntas, nessa ordem, resolvem o artigo inteiro.\\n\\nComparando lado a lado. Compare os dois tipos para nunca confundir. De um lado, a lei tempor\xe1ria, que acaba quando o prazo termina. Do outro lado, a lei excepcional, que acaba quando a circunst\xe2ncia cessa. Uma olha para o calend\xe1rio. A outra olha para a situa\xe7\xe3o que a fez nascer. O fim de cada uma acontece de um jeito diferente. Mas a consequ\xeancia para o fato antigo \xe9 igual nas duas. Quem agiu durante a vig\xeancia responde depois do fim.\\n\\nExemplo resolvido. Vamos resolver um exemplo, passo a passo. Regra s\xf3 durante a emerg\xeancia. Durante uma calamidade, uma lei tempor\xe1ria pune certa conduta. Quem a pratica naquele per\xedodo responde por ela mesmo se o julgamento ocorrer depois que a calamidade acabou. Pergunta um, a lei era tempor\xe1ria? Sim. Pergunta dois, o fato foi durante a vig\xeancia? Sim. Ent\xe3o a lei se aplica, mesmo com o julgamento depois do fim. Agora o exemplo contr\xe1rio. Outra pessoa faz o mesmo depois da calamidade. Nesse caso, a lei tempor\xe1ria j\xe1 n\xe3o estava valendo. Logo, ela n\xe3o se aplica a esse fato novo.\\n\\nPegadinhas de prova. Cuidado com as trocas que a prova adora fazer. Primeira pegadinha, dizer que o fim da lei apaga o fato antigo. N\xe3o apaga, ela se aplica ao fato da vig\xeancia. Segunda pegadinha, trocar a data do fato pela data do julgamento. O que conta \xe9 quando o fato foi praticado. Terceira pegadinha, confundir tempor\xe1ria com excepcional. Tempor\xe1ria tem prazo, excepcional depende da circunst\xe2ncia. Quarta pegadinha, aplicar a lei a fato posterior ao fim dela. Depois do fim, ela s\xf3 alcan\xe7a quem agiu durante a vig\xeancia.\\n\\nPerguntas para responder de cabe\xe7a. Agora pause na sua cabe\xe7a e responda sem olhar. Primeira pergunta, a lei acabou e o fato foi durante ela. Aplica? Resposta, sim, ela se aplica ao fato da vig\xeancia. Segunda pergunta, e se o fato foi depois do fim da lei? Resposta, n\xe3o, essa lei n\xe3o alcan\xe7a fato posterior ao fim dela. Terceira pergunta, o que separa a tempor\xe1ria da excepcional? Resposta, a tempor\xe1ria tem prazo, a excepcional depende da circunst\xe2ncia. Se voc\xea acertou as tr\xeas, o artigo j\xe1 \xe9 seu.\\n\\nOnde as pessoas travam. Repare onde quase todo mundo trava. Trava um, achar que lei que acabou n\xe3o serve para mais nada. Conserto, n\xe3o vale para fato novo, mas vale para o antigo. Trava dois, olhar s\xf3 para a data do julgamento. Conserto, volte sempre para a data em que o fato foi praticado. Trava tr\xeas, misturar prazo com circunst\xe2ncia. Conserto, calend\xe1rio de um lado, emerg\xeancia do outro.\\n\\nEnsine de volta. Agora ensine de volta, como se explicasse para um amigo. Diga assim, tem lei que j\xe1 nasce para acabar. Mesmo assim, quem descumpriu enquanto ela valia responde por ela. O julgamento pode vir depois, o que conta \xe9 a data do fato. Se voc\xea consegue explicar assim, sem ler, voc\xea aprendeu de verdade.\\n\\nPara guardar. Para guardar, repita a f\xf3rmula comigo. Lei tempor\xe1ria ou excepcional, fato durante a vig\xeancia. Mesmo depois do fim, ela se aplica. Fato depois do fim, ela n\xe3o alcan\xe7a. A data do fato manda, n\xe3o a do julgamento. Esse \xe9 o artigo terceiro do C\xf3digo Penal. Na pr\xf3xima, a gente continua a partir daqui.",A.b6T)
A.bh3=new B.S(0,0.64,5.76,"Se o disparo \xe9 hoje e a morte s\xf3 vem dias depois, qual \xe9 o dia do crime?",G.aZ,null)
A.bhQ=new B.S(0,5.76,8.53,"Hoje \xe9 o artigo quarto do C\xf3digo Penal.",G.c1,null)
A.bgv=new B.S(0,8.53,11.73,"A ep\xedgrafe dele \xe9 bem direta, tempo do crime.",E.u,null)
A.bbE=new B.S(0,11.73,15.92,"Ele marca no calend\xe1rio o momento que a lei vai considerar.",E.u,null)
A.bj_=new B.S(1,15.92,17.59,"Uma cena da vida real.",G.aZ,null)
A.biG=new B.S(1,17.59,21.93,"Imagine uma pessoa que atira em outra numa segunda-feira.",E.u,null)
A.bfy=new B.S(1,21.93,26.11,"A v\xedtima fica internada, lutando pela vida no hospital.",E.u,null)
A.biL=new B.S(1,26.11,29.91,"S\xf3 na sexta-feira, infelizmente, ela vem a morrer.",E.u,null)
A.blq=new B.S(1,29.91,33.56,"A\xed vem a pergunta que parece simples, mas n\xe3o \xe9.",E.u,null)
A.bkZ=new B.S(1,33.56,38.42,"O crime aconteceu na segunda, no disparo, ou na sexta, na morte?",E.u,null)
A.biB=new B.S(1,38.42,43.44,"Guarde essa cena, porque o artigo quarto responde exatamente isso.",E.u,null)
A.bcm=new B.S(2,43.44,44.61,"Texto oficial.",G.aZ,null)
A.bke=new B.S(2,44.61,48.62,y.W,I.je,null)
A.bhP=new B.S(2,48.62,53.71,"Considera-se praticado o crime no momento da a\xe7\xe3o ou omiss\xe3o,",I.je,null)
A.beB=new B.S(2,53.71,57.39,"ainda que outro seja o momento do resultado.",E.u,null)
A.baW=new B.S(2,57.39,59.56,"\xc9 uma frase s\xf3, bem curta.",E.u,null)
A.bhj=new B.S(2,59.56,63.99,"Mas ela escolhe um lado, e escolhe sem deixar d\xfavida.",E.u,null)
A.biH=new B.S(2,63.99,65.74,"Guarde tr\xeas palavras.",E.u,null)
A.bgI=new B.S(2,65.74,67.08,"Momento da a\xe7\xe3o.",G.ez,null)
A.bie=new B.S(2,67.08,68.67,"Momento da omiss\xe3o.",G.ez,null)
A.bbp=new B.S(2,68.67,70.84,"Resultado depois n\xe3o muda.",G.ez,null)
A.bha=new B.S(3,70.84,73.64,"A ideia central, em linguagem simples.",G.aZ,null)
A.bjU=new B.S(3,73.64,76.58,"Em palavras bem simples, funciona assim.",E.u,null)
A.bdl=new B.S(3,76.58,79.96,"O crime \xe9 contado no dia em que a pessoa agiu.",E.u,null)
A.bba=new B.S(3,79.96,83.28,"Ou no dia em que ela deveria agir e n\xe3o agiu.",E.u,null)
A.bf4=new B.S(3,83.28,87.54,"Se o resultado s\xf3 aparece depois, isso n\xe3o empurra a data.",E.u,null)
A.bc1=new B.S(3,87.54,91.52,"A data do crime fica presa ao comportamento da pessoa.",E.u,null)
A.bgp=new B.S(3,91.52,94.68,"Resultado tardio n\xe3o muda o tempo do crime.",E.u,null)
A.bcL=new B.S(4,94.68,96.65,"Uma analogia do dia a dia.",G.aZ,null)
A.bl3=new B.S(4,96.65,99.46,"Pense numa carta colocada no correio.",E.u,null)
A.ble=new B.S(4,99.46,103.72,"Voc\xea escreve, fecha o envelope e posta na segunda-feira.",E.u,null)
A.beg=new B.S(4,103.72,107.51,"A carta s\xf3 chega na casa da pessoa na sexta-feira.",E.u,null)
A.bln=new B.S(4,107.51,112.15,"Se algu\xe9m perguntar quando voc\xea enviou, a resposta \xe9 segunda.",E.u,null)
A.bf_=new B.S(4,112.15,115.26,"A chegada tardia n\xe3o muda o dia do envio.",E.u,null)
A.bhr=new B.S(4,115.26,117.16,"Com o crime \xe9 igualzinho.",E.u,null)
A.biC=new B.S(4,117.16,121.03,"Vale o dia em que a pessoa fez, ou deixou de fazer.",E.u,null)
A.bdp=new B.S(4,121.03,124.6,"O dia em que o efeito aparece \xe9 outra hist\xf3ria.",E.u,null)
A.baI=new B.S(5,124.6,126.74,"Desmontando as duas metades.",G.aZ,null)
A.bjf=new B.S(5,126.74,130.26,"Agora vamos separar as duas metades do artigo.",E.u,null)
A.bb6=new B.S(5,130.26,133.62,"A primeira metade aponta o momento que vale.",E.u,null)
A.beE=new B.S(5,133.62,136.22,"\xc9 o momento da a\xe7\xe3o ou da omiss\xe3o.",E.u,null)
A.bkd=new B.S(5,136.22,140.19,"A\xe7\xe3o \xe9 fazer alguma coisa, como disparar ou agredir.",E.u,null)
A.bgU=new B.S(5,140.19,144.16,"Omiss\xe3o \xe9 deixar de fazer o que a lei mandava fazer.",E.u,null)
A.bcA=new B.S(5,144.16,147.22,"A segunda metade afasta o outro momento.",E.u,null)
A.bk8=new B.S(5,147.22,150.58,"Ainda que outro seja o momento do resultado.",E.u,null)
A.blM=new B.S(5,150.58,154.33,"Resultado \xe9 o efeito, como a morte ou o preju\xedzo.",E.u,null)
A.bf2=new B.S(5,154.33,157.92,"Mesmo que ele venha dias, meses ou anos depois.",E.u,null)
A.bbj=new B.S(5,157.92,160.75,"Quem manda na data \xe9 o comportamento.",E.u,null)
A.bgA=new B.S(5,160.75,163.88,"O resultado, sozinho, n\xe3o muda essa data.",E.u,null)
A.bdh=new B.S(6,163.88,165.62,"Os termos, um por um.",G.aZ,null)
A.blF=new B.S(6,165.62,168.59,"Vamos traduzir as palavras dif\xedceis.",E.u,null)
A.bk1=new B.S(6,168.59,173.14,"A\xe7\xe3o \xe9 o comportamento de fazer, de agir no mundo real.",E.u,null)
A.bhB=new B.S(6,173.14,177.35,"Omiss\xe3o \xe9 o comportamento de n\xe3o fazer o que devia.",E.u,null)
A.bj8=new B.S(6,177.35,182.06,"Resultado \xe9 a consequ\xeancia que aparece depois da conduta.",E.u,null)
A.bdn=new B.S(6,182.06,186.36,"Momento \xe9 o ponto no tempo, o dia e a hora marcados.",E.u,null)
A.bgb=new B.S(6,186.36,190.74,"Praticado quer dizer realizado, cometido pela pessoa.",E.u,null)
A.bkT=new B.S(6,190.74,195.2,"Juntando tudo, a data \xe9 a da conduta, n\xe3o a do efeito.",E.u,null)
A.bjG=new B.S(7,195.2,197.69,"O caminho de decis\xe3o, sim ou n\xe3o.",G.aZ,null)
A.bfd=new B.S(7,197.69,201.46,y.p,E.u,null)
A.bec=new B.S(7,201.46,205.83,"Primeira pergunta, quando a pessoa agiu ou deixou de agir?",E.u,null)
A.biA=new B.S(7,205.83,209.68,"Marque essa data, porque \xe9 ela que a lei considera.",E.u,null)
A.bh2=new B.S(7,209.68,213.68,"Segunda pergunta, o resultado aconteceu em outro dia?",E.u,null)
A.bg_=new B.S(7,213.68,217.45,"Se a resposta for sim, n\xe3o troque a data por isso.",E.u,null)
A.blg=new B.S(7,217.45,221.45,"Se a resposta for n\xe3o, a data continua sendo a mesma.",E.u,null)
A.bbV=new B.S(7,221.45,225.29,"Nos dois casos, quem decide \xe9 o momento da conduta.",E.u,null)
A.bjv=new B.S(7,225.29,229.44,y.n,E.u,null)
A.bkf=new B.S(8,229.44,231.26,"Comparando lado a lado.",G.aZ,null)
A.bfj=new B.S(8,231.26,234.9,"Compare os tr\xeas momentos para nunca confundir.",E.u,null)
A.bbi=new B.S(8,234.9,238.86,"De um lado, a a\xe7\xe3o, o fazer da pessoa, e ela vale.",E.u,null)
A.bhD=new B.S(8,238.86,243.92,"Do outro lado, a omiss\xe3o, o n\xe3o fazer devido, e ela tamb\xe9m vale.",E.u,null)
A.bfx=new B.S(8,243.92,248.12,"Bem longe dos dois, o resultado, que pode vir depois.",E.u,null)
A.bgY=new B.S(8,248.12,251.2,"A\xe7\xe3o e omiss\xe3o marcam o tempo do crime.",E.u,null)
A.bl1=new B.S(8,251.2,254.84,"O resultado apenas mostra o efeito da conduta.",E.u,null)
A.bc4=new B.S(8,254.84,258.33,"Um lado olha para o comportamento da pessoa.",E.u,null)
A.bhn=new B.S(8,258.33,262.52,"O outro olha para a consequ\xeancia que apareceu depois.",E.u,null)
A.bli=new B.S(9,262.52,263.89,"Exemplo resolvido.",G.aZ,null)
A.baV=new B.S(9,263.89,266.93,"Vamos resolver o exemplo, passo a passo.",E.u,null)
A.bbt=new B.S(9,266.93,270.27,"O t\xedtulo dele \xe9, disparo hoje, morte depois.",E.u,null)
A.beV=new B.S(9,270.27,275.06,"Uma pessoa atira em outra no \xfaltimo dia de vig\xeancia de uma lei.",E.u,null)
A.blQ=new B.S(9,275.06,278.41,"A v\xedtima morre dias depois, j\xe1 sob lei nova.",E.u,null)
A.bhX=new B.S(9,278.41,282.21,"Pergunta um, quando foi a a\xe7\xe3o? No dia do disparo.",E.u,null)
A.bk6=new B.S(9,282.21,286.84,"Pergunta dois, quando foi o resultado? Dias depois, na morte.",E.u,null)
A.bek=new B.S(9,286.84,290.04,"Pelo artigo quarto, vale o dia do disparo.",E.u,null)
A.bll=new B.S(9,290.04,292.93,"\xc9 esse dia que marca o tempo do crime.",E.u,null)
A.bdC=new B.S(9,292.93,296.88,"A lei nova, do dia da morte, n\xe3o muda essa marca\xe7\xe3o.",E.u,null)
A.bhM=new B.S(9,296.88,301.06,"Repare que o resultado continua importando para o caso.",E.u,null)
A.biJ=new B.S(9,301.06,304.48,"Ele s\xf3 n\xe3o serve para trocar a data do crime.",E.u,null)
A.beX=new B.S(10,304.48,306.04,"Pegadinhas de prova.",G.aZ,null)
A.beO=new B.S(10,306.04,309.63,y.N,E.u,null)
A.bdV=new B.S(10,309.63,313.84,"Primeira pegadinha, dizer que vale o dia do resultado.",E.u,null)
A.bhc=new B.S(10,313.84,317.58,"\xc9 o contr\xe1rio, vale o dia da a\xe7\xe3o ou da omiss\xe3o.",E.u,null)
A.bfP=new B.S(10,317.58,322.03,"Segunda pegadinha, esquecer a omiss\xe3o e falar s\xf3 da a\xe7\xe3o.",E.u,null)
A.bht=new B.S(10,322.03,326.55,"Quem devia agir e n\xe3o agiu tamb\xe9m tem seu momento marcado.",E.u,null)
A.bl2=new B.S(10,326.55,331.54,"Terceira pegadinha, confundir tempo do crime com lugar do crime.",E.u,null)
A.bf7=new B.S(10,331.54,335.21,"Aqui a pergunta \xe9 quando, e n\xe3o onde aconteceu.",E.u,null)
A.baL=new B.S(10,335.21,339.81,"Quarta pegadinha, achar que resultado tardio apaga o crime.",E.u,null)
A.bgj=new B.S(10,339.81,343.4,"N\xe3o apaga, ele s\xf3 n\xe3o muda a data considerada.",E.u,null)
A.bkz=new B.S(11,343.4,346.02,"Perguntas para responder de cabe\xe7a.",G.aZ,null)
A.bj0=new B.S(11,346.02,349.54,y.g,E.u,null)
A.blT=new B.S(11,349.54,353.65,"Primeira pergunta, qual momento marca o tempo do crime?",E.u,null)
A.bfe=new B.S(11,353.65,356.8,"Resposta, o momento da a\xe7\xe3o ou da omiss\xe3o.",E.u,null)
A.bfz=new B.S(11,356.8,360.69,"Segunda pergunta, e se o resultado vier dias depois?",E.u,null)
A.bhi=new B.S(11,360.69,364.36,"Resposta, a data n\xe3o muda, continua a da conduta.",E.u,null)
A.be9=new B.S(11,364.36,368.85,"Terceira pergunta, omiss\xe3o tamb\xe9m conta para marcar o tempo?",E.u,null)
A.bk_=new B.S(11,368.85,372.74,"Resposta, conta sim, est\xe1 escrita no pr\xf3prio artigo.",E.u,null)
A.blN=new B.S(11,372.74,375.96,y.q,E.u,null)
A.bbf=new B.S(12,375.96,377.63,"Onde as pessoas travam.",G.aZ,null)
A.bfr=new B.S(12,377.63,380.16,"Repare onde quase todo mundo trava.",E.u,null)
A.bkW=new B.S(12,380.16,383.56,"Trava um, olhar para a morte e marcar esse dia.",E.u,null)
A.bcw=new B.S(12,383.56,387.54,"Conserto, volte para o disparo, que \xe9 a a\xe7\xe3o da pessoa.",E.u,null)
A.bao=new B.S(12,387.54,391.17,"Trava dois, achar que omiss\xe3o n\xe3o \xe9 comportamento.",E.u,null)
A.bdE=new B.S(12,391.17,395.73,"Conserto, n\xe3o fazer o devido tamb\xe9m \xe9 conduta, e marca o tempo.",E.u,null)
A.bb8=new B.S(12,395.73,399.56,"Trava tr\xeas, misturar a data do crime com a do efeito.",E.u,null)
A.bkq=new B.S(12,399.56,404.56,"Conserto, conduta de um lado, resultado do outro, cada um no seu dia.",E.u,null)
A.bdf=new B.S(13,404.56,405.74,"Ensine de volta.",G.aZ,null)
A.bdI=new B.S(13,405.74,409.89,y.r,E.u,null)
A.bfm=new B.S(13,409.89,414.11,"Diga com suas palavras, o crime vale pelo dia da conduta.",E.u,null)
A.bfS=new B.S(13,414.11,418.26,"Se a pessoa agiu hoje e o efeito veio depois, fica hoje.",E.u,null)
A.biT=new B.S(13,418.26,422.48,"E se ela devia agir e n\xe3o agiu, vale o dia dessa omiss\xe3o.",E.u,null)
A.bb1=new B.S(13,422.48,427.44,y.k,E.u,null)
A.bgE=new B.S(14,427.44,428.46,"Para guardar.",G.aZ,null)
A.ban=new B.S(14,428.46,431.43,"Para guardar, repita a f\xf3rmula comigo.",G.c1,null)
A.bff=new B.S(14,431.43,434.87,"A\xe7\xe3o ou omiss\xe3o, \xe9 a\xed que o crime \xe9 contado.",G.c1,null)
A.bds=new B.S(14,434.87,437.76,"Resultado depois, a data n\xe3o se move.",G.c1,null)
A.bfH=new B.S(14,437.76,441.35,"Conduta marca o tempo, efeito n\xe3o troca o dia.",G.c1,null)
A.bkF=new B.S(14,441.35,444.71,"Disparo hoje, morte depois, vale o disparo.",G.c1,null)
A.bgS=new B.S(14,444.71,447.76,"Esse \xe9 o artigo quarto do C\xf3digo Penal.",G.c1,null)
A.bh1=new B.S(14,447.76,451.22,y.i,G.c1,null)
A.cgA=w([A.a1p,A.bh3,A.bhQ,A.bgv,A.bbE,A.bj_,A.biG,A.bfy,A.biL,A.blq,A.bkZ,A.biB,A.bcm,A.bke,A.bhP,A.beB,A.baW,A.bhj,A.biH,A.bgI,A.bie,A.bbp,A.bha,A.bjU,A.bdl,A.bba,A.bf4,A.bc1,A.bgp,A.bcL,A.bl3,A.ble,A.beg,A.bln,A.bf_,A.bhr,A.biC,A.bdp,A.baI,A.bjf,A.bb6,A.beE,A.bkd,A.bgU,A.bcA,A.bk8,A.blM,A.bf2,A.bbj,A.bgA,A.bdh,A.blF,A.bk1,A.bhB,A.bj8,A.bdn,A.bgb,A.bkT,A.bjG,A.bfd,A.bec,A.biA,A.bh2,A.bg_,A.blg,A.bbV,A.bjv,A.bkf,A.bfj,A.bbi,A.bhD,A.bfx,A.bgY,A.bl1,A.bc4,A.bhn,A.bli,A.baV,A.bbt,A.beV,A.blQ,A.bhX,A.bk6,A.bek,A.bll,A.bdC,A.bhM,A.biJ,A.beX,A.beO,A.bdV,A.bhc,A.bfP,A.bht,A.bl2,A.bf7,A.baL,A.bgj,A.bkz,A.bj0,A.blT,A.bfe,A.bfz,A.bhi,A.be9,A.bk_,A.blN,A.bbf,A.bfr,A.bkW,A.bcw,A.bao,A.bdE,A.bb8,A.bkq,A.bdf,A.bdI,A.bfm,A.bfS,A.biT,A.bb1,A.bgE,A.ban,A.bff,A.bds,A.bfH,A.bkF,A.bgS,A.bh1],x.I)
A.ceZ=w(["","O que \xe9","Marca o tempo do crime?"],x.s)
A.c0_=w(["A\xe7\xe3o","O fazer da pessoa","Sim, \xe9 esse o momento"],x.s)
A.cLC=w(["Omiss\xe3o","O n\xe3o fazer o que devia","Sim, tamb\xe9m marca"],x.s)
A.cIE=w(["Resultado","O efeito que vem depois","N\xe3o, n\xe3o muda a data"],x.s)
A.c5X=w([A.c0_,A.cLC,A.cIE],x.E)
A.dRc=new H.oX("Artigo 4\xba do CP, o tempo do crime",A.ceZ,A.c5X)
A.d_D=new C.dy([8,A.dRc],x.V)
A.cFp=w(["Qual momento marca o tempo do crime?","E se o resultado acontecer dias depois da conduta?","Omiss\xe3o tamb\xe9m conta para marcar o tempo do crime?","No disparo hoje e morte depois, qual dia vale?","Tempo do crime \xe9 o mesmo que lugar do crime?"],x.s)
A.c4s=w(["O momento da a\xe7\xe3o ou da omiss\xe3o. \xc9 a data do comportamento da pessoa que a lei considera.","A data n\xe3o muda. O artigo diz isso com todas as letras, ainda que outro seja o momento do resultado.","Conta sim. N\xe3o fazer o que a lei mandava tamb\xe9m \xe9 conduta, e o momento dessa omiss\xe3o marca o tempo.","Vale o dia do disparo, que \xe9 o dia da a\xe7\xe3o. A morte dias depois \xe9 o resultado, e resultado n\xe3o troca a data.","N\xe3o. Aqui a pergunta \xe9 quando o crime foi praticado. Onde ele aconteceu \xe9 outra pergunta, de outro artigo."],x.s)
A.dSr=new H.i0("Tempo do crime","A ep\xedgrafe do artigo quarto. \xc9 a marca\xe7\xe3o de quando o crime \xe9 considerado praticado, para a lei saber qual data considerar.")
A.dSu=new H.i0("A\xe7\xe3o","O comportamento de fazer alguma coisa no mundo real, como disparar ou agredir. O momento da a\xe7\xe3o marca o tempo do crime.")
A.dSl=new H.i0("Omiss\xe3o","Deixar de fazer o que a lei mandava fazer. N\xe3o fazer o devido tamb\xe9m \xe9 conduta, e o momento da omiss\xe3o tamb\xe9m marca o tempo.")
A.dSk=new H.i0("Resultado","A consequ\xeancia que aparece depois da conduta, como a morte ou o preju\xedzo. Mesmo vindo dias depois, ele n\xe3o muda a data do crime.")
A.dSh=new H.i0("Momento","O ponto no tempo, o dia e a hora marcados. No artigo quarto, o momento que vale \xe9 o da conduta, n\xe3o o do efeito.")
A.dS4=new H.i0("Conduta","O comportamento da pessoa, fazendo ou deixando de fazer. \xc9 ela, e n\xe3o o resultado, que fixa o tempo do crime.")
A.cbS=w([A.dSr,A.dSu,A.dSl,A.dSk,A.dSh,A.dS4],x.R)
A.b6R=new H.Dr("O crime se considera praticado no momento da a\xe7\xe3o ou omiss\xe3o","Para a lei penal, o tempo do crime \xe9 o momento da a\xe7\xe3o ou da omiss\xe3o, ainda que o resultado aconte\xe7a em outro momento.","\xc9 a teoria da atividade. Ela define qual lei se aplica quando a lei muda entre a conduta e o resultado, e tamb\xe9m importa para imputabilidade e prescri\xe7\xe3o em outros contextos. O que conta \xe9 quando o agente agiu ou deixou de agir, n\xe3o quando o efeito apareceu.",A.cFp,A.c4s,"Conduta de um lado, resultado do outro, cada um no seu dia. Quem marca o tempo do crime \xe9 a a\xe7\xe3o ou a omiss\xe3o, e o efeito que vem depois n\xe3o move essa data.","A\xe7\xe3o ou omiss\xe3o = tempo do crime\nResultado depois \u2260 tempo do crime","Quem decide o tempo do crime \xe9 a conduta. O efeito pode vir depois, sem trocar o dia que a lei considera.",N.aeE,A.cbS,"Disparo hoje, morte depois","Uma pessoa atira em outra no \xfaltimo dia de vig\xeancia de uma lei. A v\xedtima morre dias depois, j\xe1 sob lei nova. Para o tempo do crime, vale o dia do disparo.")
A.aE9=new D.Hh("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/lei-seca/cp-artigo-4-droll-barge.mp3",A.cgA,A.d_D,"Abertura. Se o disparo \xe9 hoje e a morte s\xf3 vem dias depois, qual \xe9 o dia do crime? Hoje \xe9 o artigo quarto do C\xf3digo Penal. A ep\xedgrafe dele \xe9 bem direta, tempo do crime. Ele marca no calend\xe1rio o momento que a lei vai considerar.\\n\\nUma cena da vida real. Imagine uma pessoa que atira em outra numa segunda-feira. A v\xedtima fica internada, lutando pela vida no hospital. S\xf3 na sexta-feira, infelizmente, ela vem a morrer. A\xed vem a pergunta que parece simples, mas n\xe3o \xe9. O crime aconteceu na segunda, no disparo, ou na sexta, na morte? Guarde essa cena, porque o artigo quarto responde exatamente isso.\\n\\nTexto oficial. Leia comigo o texto da lei, palavra por palavra. Considera-se praticado o crime no momento da a\xe7\xe3o ou omiss\xe3o, ainda que outro seja o momento do resultado. \xc9 uma frase s\xf3, bem curta. Mas ela escolhe um lado, e escolhe sem deixar d\xfavida. Guarde tr\xeas palavras. Momento da a\xe7\xe3o. Momento da omiss\xe3o. Resultado depois n\xe3o muda.\\n\\nA ideia central, em linguagem simples. Em palavras bem simples, funciona assim. O crime \xe9 contado no dia em que a pessoa agiu. Ou no dia em que ela deveria agir e n\xe3o agiu. Se o resultado s\xf3 aparece depois, isso n\xe3o empurra a data. A data do crime fica presa ao comportamento da pessoa. Resultado tardio n\xe3o muda o tempo do crime.\\n\\nUma analogia do dia a dia. Pense numa carta colocada no correio. Voc\xea escreve, fecha o envelope e posta na segunda-feira. A carta s\xf3 chega na casa da pessoa na sexta-feira. Se algu\xe9m perguntar quando voc\xea enviou, a resposta \xe9 segunda. A chegada tardia n\xe3o muda o dia do envio. Com o crime \xe9 igualzinho. Vale o dia em que a pessoa fez, ou deixou de fazer. O dia em que o efeito aparece \xe9 outra hist\xf3ria.\\n\\nDesmontando as duas metades. Agora vamos separar as duas metades do artigo. A primeira metade aponta o momento que vale. \xc9 o momento da a\xe7\xe3o ou da omiss\xe3o. A\xe7\xe3o \xe9 fazer alguma coisa, como disparar ou agredir. Omiss\xe3o \xe9 deixar de fazer o que a lei mandava fazer. A segunda metade afasta o outro momento. Ainda que outro seja o momento do resultado. Resultado \xe9 o efeito, como a morte ou o preju\xedzo. Mesmo que ele venha dias, meses ou anos depois. Quem manda na data \xe9 o comportamento. O resultado, sozinho, n\xe3o muda essa data.\\n\\nOs termos, um por um. Vamos traduzir as palavras dif\xedceis. A\xe7\xe3o \xe9 o comportamento de fazer, de agir no mundo real. Omiss\xe3o \xe9 o comportamento de n\xe3o fazer o que devia. Resultado \xe9 a consequ\xeancia que aparece depois da conduta. Momento \xe9 o ponto no tempo, o dia e a hora marcados. Praticado quer dizer realizado, cometido pela pessoa. Juntando tudo, a data \xe9 a da conduta, n\xe3o a do efeito.\\n\\nO caminho de decis\xe3o, sim ou n\xe3o. Quando cair um caso, percorra este caminho comigo. Primeira pergunta, quando a pessoa agiu ou deixou de agir? Marque essa data, porque \xe9 ela que a lei considera. Segunda pergunta, o resultado aconteceu em outro dia? Se a resposta for sim, n\xe3o troque a data por isso. Se a resposta for n\xe3o, a data continua sendo a mesma. Nos dois casos, quem decide \xe9 o momento da conduta. Duas perguntas, nessa ordem, resolvem o artigo inteiro.\\n\\nComparando lado a lado. Compare os tr\xeas momentos para nunca confundir. De um lado, a a\xe7\xe3o, o fazer da pessoa, e ela vale. Do outro lado, a omiss\xe3o, o n\xe3o fazer devido, e ela tamb\xe9m vale. Bem longe dos dois, o resultado, que pode vir depois. A\xe7\xe3o e omiss\xe3o marcam o tempo do crime. O resultado apenas mostra o efeito da conduta. Um lado olha para o comportamento da pessoa. O outro olha para a consequ\xeancia que apareceu depois.\\n\\nExemplo resolvido. Vamos resolver o exemplo, passo a passo. O t\xedtulo dele \xe9, disparo hoje, morte depois. Uma pessoa atira em outra no \xfaltimo dia de vig\xeancia de uma lei. A v\xedtima morre dias depois, j\xe1 sob lei nova. Pergunta um, quando foi a a\xe7\xe3o? No dia do disparo. Pergunta dois, quando foi o resultado? Dias depois, na morte. Pelo artigo quarto, vale o dia do disparo. \xc9 esse dia que marca o tempo do crime. A lei nova, do dia da morte, n\xe3o muda essa marca\xe7\xe3o. Repare que o resultado continua importando para o caso. Ele s\xf3 n\xe3o serve para trocar a data do crime.\\n\\nPegadinhas de prova. Cuidado com as trocas que a prova adora fazer. Primeira pegadinha, dizer que vale o dia do resultado. \xc9 o contr\xe1rio, vale o dia da a\xe7\xe3o ou da omiss\xe3o. Segunda pegadinha, esquecer a omiss\xe3o e falar s\xf3 da a\xe7\xe3o. Quem devia agir e n\xe3o agiu tamb\xe9m tem seu momento marcado. Terceira pegadinha, confundir tempo do crime com lugar do crime. Aqui a pergunta \xe9 quando, e n\xe3o onde aconteceu. Quarta pegadinha, achar que resultado tardio apaga o crime. N\xe3o apaga, ele s\xf3 n\xe3o muda a data considerada.\\n\\nPerguntas para responder de cabe\xe7a. Agora pause na sua cabe\xe7a e responda sem olhar. Primeira pergunta, qual momento marca o tempo do crime? Resposta, o momento da a\xe7\xe3o ou da omiss\xe3o. Segunda pergunta, e se o resultado vier dias depois? Resposta, a data n\xe3o muda, continua a da conduta. Terceira pergunta, omiss\xe3o tamb\xe9m conta para marcar o tempo? Resposta, conta sim, est\xe1 escrita no pr\xf3prio artigo. Se voc\xea acertou as tr\xeas, o artigo j\xe1 \xe9 seu.\\n\\nOnde as pessoas travam. Repare onde quase todo mundo trava. Trava um, olhar para a morte e marcar esse dia. Conserto, volte para o disparo, que \xe9 a a\xe7\xe3o da pessoa. Trava dois, achar que omiss\xe3o n\xe3o \xe9 comportamento. Conserto, n\xe3o fazer o devido tamb\xe9m \xe9 conduta, e marca o tempo. Trava tr\xeas, misturar a data do crime com a do efeito. Conserto, conduta de um lado, resultado do outro, cada um no seu dia.\\n\\nEnsine de volta. Agora ensine de volta, como se explicasse para um amigo. Diga com suas palavras, o crime vale pelo dia da conduta. Se a pessoa agiu hoje e o efeito veio depois, fica hoje. E se ela devia agir e n\xe3o agiu, vale o dia dessa omiss\xe3o. Se voc\xea consegue explicar assim, sem ler, voc\xea aprendeu de verdade.\\n\\nPara guardar. Para guardar, repita a f\xf3rmula comigo. A\xe7\xe3o ou omiss\xe3o, \xe9 a\xed que o crime \xe9 contado. Resultado depois, a data n\xe3o se move. Conduta marca o tempo, efeito n\xe3o troca o dia. Disparo hoje, morte depois, vale o disparo. Esse \xe9 o artigo quarto do C\xf3digo Penal. Na pr\xf3xima, a gente continua a partir daqui.",A.b6R)
A.blI=new B.S(0,0,0.68,"Abertura.",G.c1,null)
A.biQ=new B.S(0,0.68,5.63,"Crime cometido num avi\xe3o brasileiro, fora do pa\xeds, segue qual lei?",G.aZ,null)
A.bbW=new B.S(0,5.63,8.56,"Hoje \xe9 o artigo quinto do C\xf3digo Penal.",G.c1,null)
A.biD=new B.S(0,8.56,10.89,"O nome dele \xe9 territorialidade.",E.u,null)
A.bcD=new B.S(0,10.89,14.72,"E ele desenha o mapa de onde a lei brasileira vale.",E.u,null)
A.bcn=new B.S(1,14.72,16.36,"Uma cena da vida real.",G.aZ,null)
A.bkE=new B.S(1,16.36,20.9,"Imagine um avi\xe3o brasileiro, p\xfablico, voando bem longe daqui.",E.u,null)
A.bkY=new B.S(1,20.9,24.55,"L\xe1 dentro, durante o voo, algu\xe9m comete um crime.",E.u,null)
A.bcK=new B.S(1,24.55,26.93,"O avi\xe3o n\xe3o est\xe1 sobre o Brasil.",E.u,null)
A.blx=new B.S(1,26.93,30.81,"Mesmo assim, a lei brasileira pode valer ali dentro?",E.u,null)
A.bam=new B.S(1,30.81,35.72,"Guarde essa cena, porque o artigo quinto responde exatamente isso.",E.u,null)
A.bcY=new B.S(2,35.72,36.75,"Texto oficial.",G.aZ,null)
A.bb7=new B.S(2,36.75,40.29,y.W,I.je,null)
A.bdm=new B.S(2,40.29,50.67,"Aplica-se a lei brasileira, sem preju\xedzo de conven\xe7\xf5es, tratados e regras de direito internacional, ao crime cometido no territ\xf3rio nacional.",I.je,null)
A.bcl=new B.S(2,50.67,78.95,"Par\xe1grafo primeiro, para os efeitos penais, consideram-se como extens\xe3o do territ\xf3rio nacional as embarca\xe7\xf5es e aeronaves brasileiras, de natureza p\xfablica ou a servi\xe7o do governo brasileiro onde quer que se encontrem, bem como as aeronaves e as embarca\xe7\xf5es brasileiras, mercantes ou de propriedade privada, que se achem, respectivamente, no espa\xe7o a\xe9reo correspondente ou em alto-mar.",E.u,null)
A.bkg=new B.S(2,78.95,100.24,"Par\xe1grafo segundo, \xe9 tamb\xe9m aplic\xe1vel a lei brasileira aos crimes praticados a bordo de aeronaves ou embarca\xe7\xf5es estrangeiras de propriedade privada, achando-se aquelas em pouso no territ\xf3rio nacional ou em v\xf4o no espa\xe7o a\xe9reo correspondente, e estas em porto ou mar territorial do Brasil.",E.u,null)
A.bbF=new B.S(2,100.24,101.79,"Guarde tr\xeas palavras.",E.u,null)
A.bdw=new B.S(2,101.79,103.26,"Territ\xf3rio nacional.",G.ez,null)
A.bjs=new B.S(2,103.26,104.95,"Extens\xe3o do territ\xf3rio.",G.ez,null)
A.baO=new B.S(2,104.95,106.72,"Estrangeiro aqui dentro.",G.ez,null)
A.biy=new B.S(3,106.72,109.55,"A ideia central, em linguagem simples.",G.aZ,null)
A.bhC=new B.S(3,109.55,112.54,"Em palavras bem simples, funciona assim.",E.u,null)
A.bfX=new B.S(3,112.54,117.08,"Crime cometido no territ\xf3rio nacional, vale a lei brasileira.",E.u,null)
A.bfZ=new B.S(3,117.08,121.86,"Alguns navios e avi\xf5es brasileiros contam como peda\xe7o do Brasil.",E.u,null)
A.ber=new B.S(3,121.86,125.29,"Isso vale mesmo quando eles est\xe3o longe daqui.",E.u,null)
A.bhx=new B.S(3,125.29,128.27,"E estrangeiro privado aqui tamb\xe9m entra.",E.u,null)
A.bkr=new B.S(3,128.27,132.52,"Resumindo, o lugar do crime \xe9 que chama a lei brasileira.",E.u,null)
A.bbG=new B.S(4,132.52,134.46,"Uma analogia do dia a dia.",G.aZ,null)
A.bfV=new B.S(4,134.46,137.14,"Pense na sua casa e nas regras dela.",E.u,null)
A.blr=new B.S(4,137.14,141.24,"Dentro da casa, valem as regras da casa, sem discuss\xe3o.",E.u,null)
A.bjY=new B.S(4,141.24,145.48,"Agora imagine um quintal que se move com voc\xea pelo mundo.",E.u,null)
A.baB=new B.S(4,145.48,150.1,"O navio e o avi\xe3o p\xfablicos brasileiros s\xe3o esse quintal m\xf3vel.",E.u,null)
A.bgB=new B.S(4,150.1,154.27,"Onde eles estiverem, ali dentro vale a regra brasileira.",E.u,null)
A.beC=new B.S(4,154.27,159.93,"Se o navio estrangeiro privado est\xe1 no nosso porto, ele est\xe1 dentro da casa.",E.u,null)
A.bcy=new B.S(4,159.93,162.84,"E dentro da casa, vale a regra da casa.",E.u,null)
A.bct=new B.S(5,162.84,164.88,"Desmontando em tr\xeas partes.",G.aZ,null)
A.bis=new B.S(5,164.88,168.28,"Agora vamos separar as tr\xeas partes do artigo.",E.u,null)
A.bfp=new B.S(5,168.28,171.31,"A primeira \xe9 o caput, a regra principal.",E.u,null)
A.blh=new B.S(5,171.31,175.39,"Crime no territ\xf3rio nacional, lei brasileira aplicada.",E.u,null)
A.bjO=new B.S(5,175.39,180.68,"Ela diz, sem preju\xedzo de conven\xe7\xf5es, tratados e regras internacionais.",E.u,null)
A.bgP=new B.S(5,180.68,185.15,"Ou seja, acordos com outros pa\xedses continuam valendo junto.",E.u,null)
A.bkv=new B.S(5,185.15,188.62,"Segunda parte, par\xe1grafo primeiro, a extens\xe3o.",E.u,null)
A.bjZ=new B.S(5,188.62,193.84,"Navio e avi\xe3o brasileiros p\xfablicos contam como Brasil onde estiverem.",E.u,null)
A.bgW=new B.S(5,193.84,198.6,"O mesmo vale para os que est\xe3o a servi\xe7o do governo brasileiro.",E.u,null)
A.baM=new B.S(5,198.6,202.99,"Privado ou mercante brasileiro s\xf3 conta em situa\xe7\xe3o certa.",E.u,null)
A.bj3=new B.S(5,202.99,207.22,"Avi\xe3o no espa\xe7o a\xe9reo correspondente, navio em alto-mar.",E.u,null)
A.bee=new B.S(5,207.22,211.69,"Terceira parte, par\xe1grafo segundo, estrangeiro aqui dentro.",E.u,null)
A.bgh=new B.S(5,211.69,216.83,"Avi\xe3o estrangeiro privado pousado aqui ou voando no nosso c\xe9u entra.",E.u,null)
A.bjt=new B.S(5,216.83,222.12,"Navio estrangeiro privado no porto ou no mar territorial tamb\xe9m entra.",E.u,null)
A.bfg=new B.S(6,222.12,223.82,"Os termos, um por um.",G.aZ,null)
A.baS=new B.S(6,223.82,226.73,"Vamos traduzir as palavras dif\xedceis.",E.u,null)
A.beA=new B.S(6,226.73,230.37,"Territorialidade \xe9 a regra do lugar do crime.",E.u,null)
A.bev=new B.S(6,230.37,235.15,"Territ\xf3rio nacional \xe9 o espa\xe7o do Brasil, terra, mar e c\xe9u.",E.u,null)
A.bkt=new B.S(6,235.15,239.92,"Extens\xe3o \xe9 navio ou avi\xe3o brasileiro como peda\xe7o do Brasil.",E.u,null)
A.blR=new B.S(6,239.92,245.67,"Sem preju\xedzo quer dizer sem apagar os tratados e regras internacionais.",E.u,null)
A.bfN=new B.S(6,245.67,250.6,"Natureza p\xfablica \xe9 do governo, ou trabalhando a servi\xe7o dele.",E.u,null)
A.bab=new B.S(6,250.6,255.22,"Alto-mar \xe9 o mar longe da costa, fora do mar territorial.",E.u,null)
A.bcX=new B.S(6,255.22,260.72,"Mercante \xe9 o navio de com\xe9rcio, que transporta carga ou passageiros.",E.u,null)
A.bkL=new B.S(7,260.72,263.05,"O caminho de decis\xe3o, sim ou n\xe3o.",G.aZ,null)
A.bdz=new B.S(7,263.05,266.59,y.p,E.u,null)
A.bd3=new B.S(7,266.59,270.4,"Primeira pergunta, o crime foi no territ\xf3rio nacional?",E.u,null)
A.bcv=new B.S(7,270.4,273.3,"Se sim, pare aqui, vale a lei brasileira.",E.u,null)
A.blB=new B.S(7,273.3,275.56,"Se n\xe3o, fa\xe7a a segunda pergunta.",E.u,null)
A.bgN=new B.S(7,275.56,280.37,"Foi em navio ou avi\xe3o brasileiro, na situa\xe7\xe3o do par\xe1grafo primeiro?",E.u,null)
A.bh8=new B.S(7,280.37,284.33,"Se sim, \xe9 extens\xe3o do territ\xf3rio, vale a lei brasileira.",E.u,null)
A.bbk=new B.S(7,284.33,286.66,"Se n\xe3o, fa\xe7a a terceira pergunta.",E.u,null)
A.bhO=new B.S(7,286.66,291.33,"Foi a bordo de navio ou avi\xe3o estrangeiro privado, aqui no Brasil?",E.u,null)
A.biY=new B.S(7,291.33,295.07,"Se sim, vale a lei brasileira pelo par\xe1grafo segundo.",E.u,null)
A.bl9=new B.S(7,295.07,298.68,"Tr\xeas n\xe3o, e este artigo n\xe3o chama a lei brasileira.",E.u,null)
A.bhd=new B.S(8,298.68,300.48,"Comparando lado a lado.",G.aZ,null)
A.be7=new B.S(8,300.48,303.85,"Compare os tr\xeas lados para nunca confundir.",E.u,null)
A.bgM=new B.S(8,303.85,309.1,"Primeiro lado, crime no territ\xf3rio nacional, lei brasileira direta.",E.u,null)
A.biV=new B.S(8,309.1,314.12,"Segundo lado, navio ou avi\xe3o brasileiro, extens\xe3o do territ\xf3rio.",E.u,null)
A.bfh=new B.S(8,314.12,317.88,"Nesse lado, o p\xfablico vale onde quer que esteja.",E.u,null)
A.bkC=new B.S(8,317.88,322.35,"O privado ou mercante s\xf3 vale na situa\xe7\xe3o escrita na lei.",E.u,null)
A.bg5=new B.S(8,322.35,326.81,"Terceiro lado, estrangeiro privado aqui dentro do Brasil.",E.u,null)
A.bkU=new B.S(8,326.81,331.6,"Pousado, voando no nosso c\xe9u, no porto ou no mar territorial.",E.u,null)
A.bhY=new B.S(8,331.6,335.2,"Nos tr\xeas lados, quem manda \xe9 o lugar do crime.",E.u,null)
A.bl0=new B.S(9,335.2,336.47,"Exemplo resolvido.",G.aZ,null)
A.bfq=new B.S(9,336.47,339.38,y.I,E.u,null)
A.bl4=new B.S(9,339.38,341.22,"Crime em avi\xe3o brasileiro.",E.u,null)
A.biW=new B.S(9,341.22,346.6,"Um crime \xe9 cometido em aeronave brasileira p\xfablica durante voo fora do pa\xeds.",E.u,null)
A.bk7=new B.S(9,346.6,352.48,"Para efeitos penais, ela \xe9 extens\xe3o do territ\xf3rio nacional e vale a lei brasileira.",E.u,null)
A.bbn=new B.S(9,352.48,356.94,"Pergunta um, foi no territ\xf3rio nacional? N\xe3o, foi fora do pa\xeds.",E.u,null)
A.bhh=new B.S(9,356.94,360.49,"Pergunta dois, \xe9 aeronave brasileira p\xfablica? Sim.",E.u,null)
A.biP=new B.S(9,360.49,365.16,"Ent\xe3o ela conta como extens\xe3o do territ\xf3rio, onde quer que esteja.",E.u,null)
A.bir=new B.S(9,365.16,369.62,"Resultado, aplica-se a lei brasileira, pelo par\xe1grafo primeiro.",E.u,null)
A.bc_=new B.S(9,369.62,374.72,"Se fosse avi\xe3o estrangeiro privado, voando longe daqui, seria diferente.",E.u,null)
A.baU=new B.S(9,374.72,378.05,"Ele n\xe3o estaria pousado aqui, nem no nosso c\xe9u.",E.u,null)
A.bcH=new B.S(9,378.05,382.16,"Nesse caso, o artigo quinto n\xe3o chamaria a lei brasileira.",E.u,null)
A.bbC=new B.S(10,382.16,383.62,"Pegadinhas de prova.",G.aZ,null)
A.bit=new B.S(10,383.62,386.98,y.N,E.u,null)
A.bks=new B.S(10,386.98,392.46,"Primeira pegadinha, achar que todo avi\xe3o brasileiro vale em qualquer lugar.",E.u,null)
A.bdZ=new B.S(10,392.46,396.92,"O p\xfablico vale onde estiver, o privado s\xf3 na situa\xe7\xe3o da lei.",E.u,null)
A.bbx=new B.S(10,396.92,401.81,"Segunda pegadinha, esquecer a palavra privada no par\xe1grafo segundo.",E.u,null)
A.bkM=new B.S(10,401.81,405.46,"Estrangeiro que entra \xe9 o privado, aqui no Brasil.",E.u,null)
A.bfA=new B.S(10,405.46,410.58,"Terceira pegadinha, ler sem preju\xedzo como se a lei brasileira sumisse.",E.u,null)
A.bfK=new B.S(10,410.58,414.52,"N\xe3o some, os tratados continuam valendo junto com ela.",E.u,null)
A.bkI=new B.S(10,414.52,418.9,"Quarta pegadinha, tratar a extens\xe3o como se fosse para tudo.",E.u,null)
A.blS=new B.S(10,418.9,423.36,"A lei diz, para os efeitos penais, \xe9 s\xf3 para o Direito Penal.",E.u,null)
A.bdF=new B.S(11,423.36,425.96,"Perguntas para responder de cabe\xe7a.",G.aZ,null)
A.bk5=new B.S(11,425.96,429.45,y.g,E.u,null)
A.blD=new B.S(11,429.45,434.13,"Primeira pergunta, crime no territ\xf3rio nacional, qual lei vale?",E.u,null)
A.blp=new B.S(11,434.13,437.63,"Resposta, a lei brasileira, \xe9 a regra do caput.",E.u,null)
A.bjb=new B.S(11,437.63,443.13,"Segunda pergunta, avi\xe3o brasileiro p\xfablico, longe daqui, conta como o qu\xea?",E.u,null)
A.bj2=new B.S(11,443.13,447.81,"Resposta, extens\xe3o do territ\xf3rio nacional, para efeitos penais.",E.u,null)
A.beT=new B.S(11,447.81,453.16,"Terceira pergunta, navio estrangeiro privado no porto brasileiro, entra?",E.u,null)
A.bjd=new B.S(11,453.16,457.76,"Resposta, entra, vale a lei brasileira pelo par\xe1grafo segundo.",E.u,null)
A.bc0=new B.S(11,457.76,460.96,y.q,E.u,null)
A.bco=new B.S(12,460.96,462.83,"Onde as pessoas travam.",G.aZ,null)
A.beS=new B.S(12,462.83,465.66,"Repare onde quase todo mundo trava.",E.u,null)
A.bi3=new B.S(12,465.66,470.05,"Trava um, misturar o p\xfablico com o privado brasileiro.",E.u,null)
A.bdM=new B.S(12,470.05,475.16,"Conserto, p\xfablico onde estiver, privado s\xf3 na situa\xe7\xe3o escrita.",E.u,null)
A.bge=new B.S(12,475.16,479.62,"Trava dois, achar que estrangeiro nunca entra na regra.",E.u,null)
A.bgi=new B.S(12,479.62,483.92,"Conserto, estrangeiro privado aqui dentro entra, sim.",E.u,null)
A.bfJ=new B.S(12,483.92,488.05,"Trava tr\xeas, pular a ressalva dos tratados no caput.",E.u,null)
A.bjN=new B.S(12,488.05,492.84,"Conserto, vale sem apagar tratados e regras internacionais.",E.u,null)
A.bcx=new B.S(13,492.84,493.97,"Ensine de volta.",G.aZ,null)
A.bf9=new B.S(13,493.97,497.91,y.r,E.u,null)
A.bbA=new B.S(13,497.91,501.64,"Diga com suas palavras, vale a lei do lugar do crime.",E.u,null)
A.bgf=new B.S(13,501.64,506.64,"No Brasil, lei brasileira, e alguns navios e avi\xf5es contam como Brasil.",E.u,null)
A.blP=new B.S(13,506.64,511,"Estrangeiro privado aqui dentro tamb\xe9m segue a lei brasileira.",E.u,null)
A.bjA=new B.S(13,511,515.72,y.k,E.u,null)
A.bcr=new B.S(14,515.72,516.66,"Para guardar.",G.aZ,null)
A.baQ=new B.S(14,516.66,519.41,"Para guardar, repita a f\xf3rmula comigo.",G.c1,null)
A.bdc=new B.S(14,519.41,522.01,"Territ\xf3rio nacional, lei brasileira.",G.c1,null)
A.bdv=new B.S(14,522.01,525.12,"Extens\xe3o brasileira, lei brasileira tamb\xe9m.",G.c1,null)
A.bia=new B.S(14,525.12,528.67,"Estrangeiro privado aqui, lei brasileira de novo.",G.c1,null)
A.bgw=new B.S(14,528.67,531.2,"O lugar do crime \xe9 que chama a lei.",G.c1,null)
A.bcC=new B.S(14,531.2,534.02,"Esse \xe9 o artigo quinto do C\xf3digo Penal.",G.c1,null)
A.bk4=new B.S(14,534.02,537.22,y.i,G.c1,null)
A.c2V=w([A.blI,A.biQ,A.bbW,A.biD,A.bcD,A.bcn,A.bkE,A.bkY,A.bcK,A.blx,A.bam,A.bcY,A.bb7,A.bdm,A.bcl,A.bkg,A.bbF,A.bdw,A.bjs,A.baO,A.biy,A.bhC,A.bfX,A.bfZ,A.ber,A.bhx,A.bkr,A.bbG,A.bfV,A.blr,A.bjY,A.baB,A.bgB,A.beC,A.bcy,A.bct,A.bis,A.bfp,A.blh,A.bjO,A.bgP,A.bkv,A.bjZ,A.bgW,A.baM,A.bj3,A.bee,A.bgh,A.bjt,A.bfg,A.baS,A.beA,A.bev,A.bkt,A.blR,A.bfN,A.bab,A.bcX,A.bkL,A.bdz,A.bd3,A.bcv,A.blB,A.bgN,A.bh8,A.bbk,A.bhO,A.biY,A.bl9,A.bhd,A.be7,A.bgM,A.biV,A.bfh,A.bkC,A.bg5,A.bkU,A.bhY,A.bl0,A.bfq,A.bl4,A.biW,A.bk7,A.bbn,A.bhh,A.biP,A.bir,A.bc_,A.baU,A.bcH,A.bbC,A.bit,A.bks,A.bdZ,A.bbx,A.bkM,A.bfA,A.bfK,A.bkI,A.blS,A.bdF,A.bk5,A.blD,A.blp,A.bjb,A.bj2,A.beT,A.bjd,A.bc0,A.bco,A.beS,A.bi3,A.bdM,A.bge,A.bgi,A.bfJ,A.bjN,A.bcx,A.bf9,A.bbA,A.bgf,A.blP,A.bjA,A.bcr,A.baQ,A.bdc,A.bdv,A.bia,A.bgw,A.bcC,A.bk4],x.I)
A.c3B=w(["Situa\xe7\xe3o","Onde o crime acontece","Vale a lei brasileira?"],x.s)
A.c9E=w(["Territ\xf3rio nacional","Dentro do Brasil","Sim, pelo caput"],x.s)
A.c7z=w(["Extens\xe3o do territ\xf3rio","Navio ou avi\xe3o brasileiro, na situa\xe7\xe3o da lei","Sim, pelo par\xe1grafo primeiro"],x.s)
A.c6d=w(["Estrangeiro privado aqui","Pousado, no nosso c\xe9u, no porto ou no mar territorial","Sim, pelo par\xe1grafo segundo"],x.s)
A.ccS=w([A.c9E,A.c7z,A.c6d],x.E)
A.dRa=new H.oX("Artigo 5\xba do CP, os tr\xeas lugares",A.c3B,A.ccS)
A.d_B=new C.dy([8,A.dRa],x.V)
A.c7V=w(["Crime cometido no territ\xf3rio nacional segue qual lei?","O que significa sem preju\xedzo de tratados e regras internacionais?","Navio ou avi\xe3o brasileiro p\xfablico, longe do pa\xeds, conta como o qu\xea?","E o navio ou avi\xe3o brasileiro privado ou mercante, quando conta?","Navio ou avi\xe3o estrangeiro privado aqui no Brasil, entra na regra?"],x.s)
A.cMS=w(["A lei brasileira. \xc9 a regra principal do caput, a territorialidade, vale a lei de onde o crime aconteceu.","A lei brasileira vale sem apagar conven\xe7\xf5es, tratados e regras de direito internacional. Os acordos com outros pa\xedses continuam valendo junto.","Extens\xe3o do territ\xf3rio nacional, para os efeitos penais, onde quer que se encontre. O mesmo vale para o que est\xe1 a servi\xe7o do governo brasileiro.","S\xf3 na situa\xe7\xe3o escrita na lei, avi\xe3o no espa\xe7o a\xe9reo correspondente e navio em alto-mar. Privado brasileiro n\xe3o vale em qualquer lugar.","Entra. Avi\xe3o pousado aqui ou voando no espa\xe7o a\xe9reo correspondente, e navio em porto ou mar territorial do Brasil, seguem a lei brasileira pelo par\xe1grafo segundo."],x.s)
A.dS8=new H.i0("Territorialidade","O nome deste princ\xedpio, que \xe9 a ep\xedgrafe do artigo quinto. Vale a lei do lugar onde o crime foi cometido.")
A.dSb=new H.i0("Territ\xf3rio nacional","O espa\xe7o do Brasil, a terra, o mar territorial e o c\xe9u acima dele. Crime cometido a\xed dentro segue a lei brasileira.")
A.dSp=new H.i0("Extens\xe3o do territ\xf3rio","Navio ou avi\xe3o brasileiro tratado como peda\xe7o do Brasil, para os efeitos penais. O p\xfablico vale onde estiver, o privado s\xf3 na situa\xe7\xe3o escrita na lei.")
A.dSx=new H.i0("Sem preju\xedzo","Sem apagar. A lei brasileira se aplica sem apagar conven\xe7\xf5es, tratados e regras de direito internacional, que continuam valendo junto.")
A.dSq=new H.i0("Natureza p\xfablica","Do governo, ou a servi\xe7o do governo brasileiro. Navio e avi\xe3o assim contam como extens\xe3o do territ\xf3rio onde quer que se encontrem.")
A.dSs=new H.i0("Alto-mar e mar territorial","Alto-mar \xe9 o mar longe da costa, fora do mar territorial de qualquer pa\xeds. Mar territorial \xe9 a faixa de mar junto \xe0 costa, que faz parte do territ\xf3rio do pa\xeds.")
A.cCA=w([A.dS8,A.dSb,A.dSp,A.dSx,A.dSq,A.dSs],x.R)
A.b6U=new H.Dr("Crime no territ\xf3rio brasileiro se julga pela lei brasileira","A lei brasileira se aplica ao crime cometido no territ\xf3rio nacional, incluindo embarca\xe7\xf5es e aeronaves brasileiras como extens\xe3o do territ\xf3rio nas hip\xf3teses do artigo.","\xc9 a territorialidade como regra, sem preju\xedzo de tratados e regras internacionais. Navio e avi\xe3o p\xfablicos brasileiros s\xe3o territ\xf3rio para fins penais onde estiverem. Os mercantes ou privados contam como extens\xe3o em alto-mar ou no espa\xe7o a\xe9reo correspondente, e a lei brasileira tamb\xe9m alcan\xe7a crimes a bordo de embarca\xe7\xe3o ou aeronave estrangeira privada em porto, mar territorial, pouso ou voo sobre o Brasil.",A.c7V,A.cMS,"Tr\xeas lugares chamam a lei brasileira, o territ\xf3rio nacional, a extens\xe3o brasileira e o estrangeiro privado aqui dentro. Nos tr\xeas, quem manda \xe9 o lugar do crime.","Territ\xf3rio nacional + crime = lei brasileira\nExtens\xe3o brasileira + crime = lei brasileira\nEstrangeiro privado aqui + crime = lei brasileira","S\xe3o tr\xeas portas de entrada para a lei brasileira. Basta uma delas estar aberta para este artigo chamar a lei brasileira.",N.a4Z,A.cCA,"Crime em avi\xe3o brasileiro","Um crime \xe9 cometido em aeronave brasileira p\xfablica durante voo fora do pa\xeds. Para efeitos penais, ela \xe9 extens\xe3o do territ\xf3rio nacional e vale a lei brasileira.")
A.aE8=new D.Hh("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/lei-seca/cp-artigo-5-droll-barge.mp3",A.c2V,A.d_B,"Abertura. Crime cometido num avi\xe3o brasileiro, fora do pa\xeds, segue qual lei? Hoje \xe9 o artigo quinto do C\xf3digo Penal. O nome dele \xe9 territorialidade. E ele desenha o mapa de onde a lei brasileira vale.\\n\\nUma cena da vida real. Imagine um avi\xe3o brasileiro, p\xfablico, voando bem longe daqui. L\xe1 dentro, durante o voo, algu\xe9m comete um crime. O avi\xe3o n\xe3o est\xe1 sobre o Brasil. Mesmo assim, a lei brasileira pode valer ali dentro? Guarde essa cena, porque o artigo quinto responde exatamente isso.\\n\\nTexto oficial. Leia comigo o texto da lei, palavra por palavra. Aplica-se a lei brasileira, sem preju\xedzo de conven\xe7\xf5es, tratados e regras de direito internacional, ao crime cometido no territ\xf3rio nacional. Par\xe1grafo primeiro, para os efeitos penais, consideram-se como extens\xe3o do territ\xf3rio nacional as embarca\xe7\xf5es e aeronaves brasileiras, de natureza p\xfablica ou a servi\xe7o do governo brasileiro onde quer que se encontrem, bem como as aeronaves e as embarca\xe7\xf5es brasileiras, mercantes ou de propriedade privada, que se achem, respectivamente, no espa\xe7o a\xe9reo correspondente ou em alto-mar. Par\xe1grafo segundo, \xe9 tamb\xe9m aplic\xe1vel a lei brasileira aos crimes praticados a bordo de aeronaves ou embarca\xe7\xf5es estrangeiras de propriedade privada, achando-se aquelas em pouso no territ\xf3rio nacional ou em v\xf4o no espa\xe7o a\xe9reo correspondente, e estas em porto ou mar territorial do Brasil. Guarde tr\xeas palavras. Territ\xf3rio nacional. Extens\xe3o do territ\xf3rio. Estrangeiro aqui dentro.\\n\\nA ideia central, em linguagem simples. Em palavras bem simples, funciona assim. Crime cometido no territ\xf3rio nacional, vale a lei brasileira. Alguns navios e avi\xf5es brasileiros contam como peda\xe7o do Brasil. Isso vale mesmo quando eles est\xe3o longe daqui. E estrangeiro privado aqui tamb\xe9m entra. Resumindo, o lugar do crime \xe9 que chama a lei brasileira.\\n\\nUma analogia do dia a dia. Pense na sua casa e nas regras dela. Dentro da casa, valem as regras da casa, sem discuss\xe3o. Agora imagine um quintal que se move com voc\xea pelo mundo. O navio e o avi\xe3o p\xfablicos brasileiros s\xe3o esse quintal m\xf3vel. Onde eles estiverem, ali dentro vale a regra brasileira. Se o navio estrangeiro privado est\xe1 no nosso porto, ele est\xe1 dentro da casa. E dentro da casa, vale a regra da casa.\\n\\nDesmontando em tr\xeas partes. Agora vamos separar as tr\xeas partes do artigo. A primeira \xe9 o caput, a regra principal. Crime no territ\xf3rio nacional, lei brasileira aplicada. Ela diz, sem preju\xedzo de conven\xe7\xf5es, tratados e regras internacionais. Ou seja, acordos com outros pa\xedses continuam valendo junto. Segunda parte, par\xe1grafo primeiro, a extens\xe3o. Navio e avi\xe3o brasileiros p\xfablicos contam como Brasil onde estiverem. O mesmo vale para os que est\xe3o a servi\xe7o do governo brasileiro. Privado ou mercante brasileiro s\xf3 conta em situa\xe7\xe3o certa. Avi\xe3o no espa\xe7o a\xe9reo correspondente, navio em alto-mar. Terceira parte, par\xe1grafo segundo, estrangeiro aqui dentro. Avi\xe3o estrangeiro privado pousado aqui ou voando no nosso c\xe9u entra. Navio estrangeiro privado no porto ou no mar territorial tamb\xe9m entra.\\n\\nOs termos, um por um. Vamos traduzir as palavras dif\xedceis. Territorialidade \xe9 a regra do lugar do crime. Territ\xf3rio nacional \xe9 o espa\xe7o do Brasil, terra, mar e c\xe9u. Extens\xe3o \xe9 navio ou avi\xe3o brasileiro como peda\xe7o do Brasil. Sem preju\xedzo quer dizer sem apagar os tratados e regras internacionais. Natureza p\xfablica \xe9 do governo, ou trabalhando a servi\xe7o dele. Alto-mar \xe9 o mar longe da costa, fora do mar territorial. Mercante \xe9 o navio de com\xe9rcio, que transporta carga ou passageiros.\\n\\nO caminho de decis\xe3o, sim ou n\xe3o. Quando cair um caso, percorra este caminho comigo. Primeira pergunta, o crime foi no territ\xf3rio nacional? Se sim, pare aqui, vale a lei brasileira. Se n\xe3o, fa\xe7a a segunda pergunta. Foi em navio ou avi\xe3o brasileiro, na situa\xe7\xe3o do par\xe1grafo primeiro? Se sim, \xe9 extens\xe3o do territ\xf3rio, vale a lei brasileira. Se n\xe3o, fa\xe7a a terceira pergunta. Foi a bordo de navio ou avi\xe3o estrangeiro privado, aqui no Brasil? Se sim, vale a lei brasileira pelo par\xe1grafo segundo. Tr\xeas n\xe3o, e este artigo n\xe3o chama a lei brasileira.\\n\\nComparando lado a lado. Compare os tr\xeas lados para nunca confundir. Primeiro lado, crime no territ\xf3rio nacional, lei brasileira direta. Segundo lado, navio ou avi\xe3o brasileiro, extens\xe3o do territ\xf3rio. Nesse lado, o p\xfablico vale onde quer que esteja. O privado ou mercante s\xf3 vale na situa\xe7\xe3o escrita na lei. Terceiro lado, estrangeiro privado aqui dentro do Brasil. Pousado, voando no nosso c\xe9u, no porto ou no mar territorial. Nos tr\xeas lados, quem manda \xe9 o lugar do crime.\\n\\nExemplo resolvido. Vamos resolver um exemplo, passo a passo. Crime em avi\xe3o brasileiro. Um crime \xe9 cometido em aeronave brasileira p\xfablica durante voo fora do pa\xeds. Para efeitos penais, ela \xe9 extens\xe3o do territ\xf3rio nacional e vale a lei brasileira. Pergunta um, foi no territ\xf3rio nacional? N\xe3o, foi fora do pa\xeds. Pergunta dois, \xe9 aeronave brasileira p\xfablica? Sim. Ent\xe3o ela conta como extens\xe3o do territ\xf3rio, onde quer que esteja. Resultado, aplica-se a lei brasileira, pelo par\xe1grafo primeiro. Se fosse avi\xe3o estrangeiro privado, voando longe daqui, seria diferente. Ele n\xe3o estaria pousado aqui, nem no nosso c\xe9u. Nesse caso, o artigo quinto n\xe3o chamaria a lei brasileira.\\n\\nPegadinhas de prova. Cuidado com as trocas que a prova adora fazer. Primeira pegadinha, achar que todo avi\xe3o brasileiro vale em qualquer lugar. O p\xfablico vale onde estiver, o privado s\xf3 na situa\xe7\xe3o da lei. Segunda pegadinha, esquecer a palavra privada no par\xe1grafo segundo. Estrangeiro que entra \xe9 o privado, aqui no Brasil. Terceira pegadinha, ler sem preju\xedzo como se a lei brasileira sumisse. N\xe3o some, os tratados continuam valendo junto com ela. Quarta pegadinha, tratar a extens\xe3o como se fosse para tudo. A lei diz, para os efeitos penais, \xe9 s\xf3 para o Direito Penal.\\n\\nPerguntas para responder de cabe\xe7a. Agora pause na sua cabe\xe7a e responda sem olhar. Primeira pergunta, crime no territ\xf3rio nacional, qual lei vale? Resposta, a lei brasileira, \xe9 a regra do caput. Segunda pergunta, avi\xe3o brasileiro p\xfablico, longe daqui, conta como o qu\xea? Resposta, extens\xe3o do territ\xf3rio nacional, para efeitos penais. Terceira pergunta, navio estrangeiro privado no porto brasileiro, entra? Resposta, entra, vale a lei brasileira pelo par\xe1grafo segundo. Se voc\xea acertou as tr\xeas, o artigo j\xe1 \xe9 seu.\\n\\nOnde as pessoas travam. Repare onde quase todo mundo trava. Trava um, misturar o p\xfablico com o privado brasileiro. Conserto, p\xfablico onde estiver, privado s\xf3 na situa\xe7\xe3o escrita. Trava dois, achar que estrangeiro nunca entra na regra. Conserto, estrangeiro privado aqui dentro entra, sim. Trava tr\xeas, pular a ressalva dos tratados no caput. Conserto, vale sem apagar tratados e regras internacionais.\\n\\nEnsine de volta. Agora ensine de volta, como se explicasse para um amigo. Diga com suas palavras, vale a lei do lugar do crime. No Brasil, lei brasileira, e alguns navios e avi\xf5es contam como Brasil. Estrangeiro privado aqui dentro tamb\xe9m segue a lei brasileira. Se voc\xea consegue explicar assim, sem ler, voc\xea aprendeu de verdade.\\n\\nPara guardar. Para guardar, repita a f\xf3rmula comigo. Territ\xf3rio nacional, lei brasileira. Extens\xe3o brasileira, lei brasileira tamb\xe9m. Estrangeiro privado aqui, lei brasileira de novo. O lugar do crime \xe9 que chama a lei. Esse \xe9 o artigo quinto do C\xf3digo Penal. Na pr\xf3xima, a gente continua a partir daqui.",A.b6U)
A.akO=new C.a2(A.d9t,[A.aEb,A.aEa,A.aEc,A.aE9,A.aE8],C.K("a2<c,Hh>"))
A.a_i=new C.O(0,18,0,0)
A.eby=new C.E("Cat\xe1logo completo n\xe3o carregou agora. Os principais c\xf3digos continuam aqui.",null,O.f3,null,null,null,null,null,null,null,null)
A.dej=new C.B(A.a_i,A.eby,null)
A.eiK=new C.E("Nenhuma lei nesta categoria no cat\xe1logo.",null,F.bM,F.I,null,null,null,null,null,null,null)
A.deD=new C.B(Q.kq,A.eiK,null)
A.ef2=new C.E("Carregando o cat\xe1logo completo de leis...",null,O.f3,null,null,null,null,null,null,null,null)
A.deI=new C.B(A.a_i,A.ef2,null)
A.e7J=new C.E("Nenhuma lei ou artigo com \xe1udio com esse nome.",null,U.wu,null,null,null,null,null,null,null,null)
A.dgc=new C.B(Q.kq,A.e7J,null)
A.d6K={"lei-desapropriacao":0,"lei-registros-publicos":1,"lei-legislacao-tributaria":2}
A.dKx=new C.c5(A.d6K,3,x.M)
A.d6v={cadh:0,"convencao-belem-para":1,"convencao-cedaw-mulher":2,"convencao-cerd-racial":3,"convencao-contra-tortura":4,"convencao-genocidio":5,"convencao-viena-tratados":6,"declaracao-cartagena":7,"declaracao-universal-direitos-humanos":8,pidcp:9,"ec-reforma-previdencia":10,"lei-lgpd":11,"lei-marco-civil":12,"lei-falencia":13,"lei-licitacoes":14,lcade:15,lda:16,ldb:17,lalp:18,lalim:19,lbio:20,"lei-acao-civil-publica":21,"lei-acao-popular":22,"lei-acesso-informacao":23,"lei-adi-adc":24,"lei-adpf":25,"lei-anticorrupcao":26,"lei-arbitragem":27,"lei-habeas-data":28,"lei-improbidade":29,"lei-lindb":30,"lei-mandado-seguranca":31,"lei-mediacao":32,"lei-superendividamento":33,lle:34,lmi:35,lmls:36}
A.dKO=new C.c5(A.d6v,37,x.M)
A.d8_={lci:0,"lei-abuso-autoridade":1,"lei-antiterrorismo":2,"lei-contravencoes":3,"lei-crimes-ambientais":4,"lei-crimes-democraticos":5,"lei-crimes-financeiro":6,"lei-crimes-hediondos":7,"lei-crimes-responsabilidade":8,"lei-crimes-transnacionais":9,"lei-crimes-tributario":10,"lei-drogas":11,"lei-feminicidio":12,"lei-henry-borel":13,"lei-identificacao-criminal":14,"lei-interceptacao-telefonica":15,"lei-lavagem-dinheiro":16,"lei-lep":17,"lei-maria-penha":18,"lei-organizacoes-criminosas":19,"lei-pacote-anticrime":20,"lei-prisao-temporaria":21,"lei-tortura":22,lpt:23,lrac:24,"estatuto-roma":25,lep:26,lmp:27,ld:28,loc:29,laa:30,lit:31,lch:32,ltort:33,lca:34,llav:35,lcp:36,lat:37,lcsf:38}
A.dLD=new C.c5(A.d8_,39,x.M)
A.edc=new C.E("N\xe3o foi poss\xedvel carregar os artigos desta lei.",null,F.bz,null,null,null,null,null,null,null,null)
A.elF=new C.E("Ouvir audioaula do artigo",null,F.bi,null,null,null,null,null,null,null,null)
A.eqR=new L.p_("Artigos com \xe1udio, toque para ouvir",null,Y.eB,F.bj,null)})()};
(a=>{a["h6eUdKsSELZYDttuf6PGqHrcYxo="]=a.current})($__dart_deferred_initializers__);