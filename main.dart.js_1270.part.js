((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,L,Ar,As,W,At,Au,Av,A2,Aw,Ax,Ay,Az,AA,AB,Ac,H,P,AC,AD,AE,A3,C={
dTn(d,e,f,g,h,i,j){return new C.Ts(d,j,h,i,g,e,f,null)},
k9(d){var w
switch(d){case"cornell":w=D.dBb
break
case"feynman":w=D.dD0
break
case"sq3r":w=D.dBF
break
case"comparativas":w=D.dDh
break
case"fluxograma":w=D.dAW
break
default:w=D.dBy
break}return w},
nw(d){var w
switch(d){case"cornell":w="cornell"
break
case"feynman":w="feynman"
break
case"sq3r":w="sq3r"
break
case"comparativas":w="comparativas"
break
case"fluxograma":w="fluxograma"
break
case"mapas":w="mapas"
break
default:w="conceituais"
break}return w},
CD(d){var w
switch(C.nw(d)){case"cornell":w="Cornell"
break
case"feynman":w="Feynman"
break
case"sq3r":w="SQ3R"
break
case"comparativas":w="Tabelas Comparativas"
break
case"fluxograma":w="Fluxograma"
break
case"mapas":w="Mapas Mentais"
break
default:w="Conceitual"
break}return w},
Cx(d){var w=d.d
if(w==null)w=""
return new A.aa(A.a([d.a,d.b,d.c,w],x.s),A.ebS(),x.e).a3(0,"|")},
zv(d){var w,v,u,t,s,r,q,p=null,o=A.a(d.split("|"),x.s)
if(J.aq(o)<4)return p
try{v=o
u=A.a3(v).i("aa<1,c>")
t=A.G(new A.aa(v,A.ebR(),u),u.i("at.E"))
w=t
if(J.w(w,1).length===0||J.w(w,2).length===0)return p
v=J.w(w,0)
u=J.w(w,1)
s=J.w(w,2)
r=J.w(w,3).length===0?p:J.w(w,3)
return new E.hx(v,u,s,r,p,p,p,p,p,p)}catch(q){return p}},
ee2(d){var w,v,u,t,s,r,q,p,o,n,m=null,l="C\xf3digo Penal"
if(d<1||d>5)return m
w=""+d
v=B1.ede("",l,w,"CP","","")
u="## Ideia central\n"+(v.b+"\n")+"\n"+(v.c+"\n")
for(t=v.d,s=t.length,r=0;r<s;++r){q=t[r]
u=u+"\n"+("## "+q.a+"\n")+(q.b+"\n")}u=u+"\n"+("## Exemplo, "+v.x+"\n")+(v.y+"\n")
t=v.w
s=t.length
if(s!==0){u+="\n## Pegadinhas\n"
for(r=0;r<s;++r){p=t[r]
u+="- **"+p.a+".** "+p.b+"\n"}}t=A.a([],x.s)
for(s=v.r,o=s.length,r=0;r<s.length;s.length===o||(0,A.I)(s),++r){n=s[r]
t.push("## "+n.a+"\n"+n.b)}return new E.hx("cp-art-"+w+"-conceitual","Direito Penal",l,"Art. "+w+"\xba, "+v.a,d,u.charCodeAt(0)==0?u:u,m,B.c.a3(t,"\n\n"),m,m)},
edp(d){var w,v,u,t=d.toLowerCase()
for(w=0;w<27;++w){v="\xe0\xe1\xe2\xe3\xe4\xe5\xe8\xe9\xea\xeb\xec\xed\xee\xef\xf2\xf3\xf4\xf5\xf6\xf9\xfa\xfb\xfc\xe7\xf1\xfd\xff"[w]
u="aaaaaaeeeeiiiiooooouuuucnyy"[w]
t=A.a6(t,v,u)}return t},
elE(d){var w=J.P(d),v=E.is(w.h(d,"area"))
w=E.aYv(w.h(d,"total"))
return new C.l7(v,w==null?0:w)},
dPG(d){var w,v,u,t,s,r,q,p,o,n,m,l=null,k="conteudo",j="resumo_geral",i=A.a([],x.cL),h=J.P(d),g=h.h(d,"perguntas"),f=x.j
if(f.b(g))for(w=J.aj(g),v=x.f;w.t();){u=w.gC(w)
if(v.b(u)){t=J.P(u)
s=t.h(u,"pergunta")
r=s==null?l:B.b.q(J.a2(s))
if(r==null)r=""
if(r.length!==0){t=t.h(u,"resposta")
t=t==null?l:B.b.q(J.a2(t))
i.push(new C.aan(r,t==null?"":t))}}else{t=u==null
s=t?l:B.b.q(J.a2(u))
if((s==null?"":s).length!==0){t=t?l:B.b.q(J.a2(u))
i.push(new C.aan(t==null?"":t,""))}}}q=A.a([],x.cb)
p=h.h(d,"anotacoes")
if(f.b(p))for(w=J.aj(p),v=x.f;w.t();){o=w.gC(w)
if(v.b(o)){t=J.w(o,k)
t=t==null?l:B.b.q(J.a2(t))
t=(t==null?"":t).length!==0}else t=!1
if(t){t=J.P(o)
s=t.h(o,"topico")
s=s==null?l:B.b.q(J.a2(s))
if(s==null)s=""
t=t.h(o,k)
t=t==null?l:B.b.q(J.a2(t))
q.push(new C.arQ(s,t==null?"":t))}}n=A.a([],x.s)
m=h.h(d,"palavras_chave")
if(f.b(m))B.c.v(n,J.bB(m,E.eR8(),x.N).bE(0,new C.b8e()))
return new C.b8d(n,i,q,E.is(h.h(d,j)).length===0?l:E.is(h.h(d,j)))},
dQi(d){var w="revisao_final",v=new C.bdM(),u=J.P(d),t=E.is(u.h(d,"conceito")),s=E.is(u.h(d,"explicacao_simples")),r=v.$3(u.h(d,"lacunas"),"ponto","explicacao")
v=v.$3(u.h(d,"analogias"),"analogia","relacao")
return new C.bdL(t,s,r,v,E.is(u.h(d,w)).length===0?null:E.is(u.h(d,w)))},
e2g(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null
for(w=A.N(d),v=new A.bi(d,d.gD(d),w.i("bi<b0.E>")),u=x.f,w=w.i("b0.E"),t=x.N,s=x.z,r=i,q=r;v.t();){p=v.d
if(p==null)p=w.a(p)
o=J.P(p)
n=o.h(p,"conteudo")
if(u.b(n))m=J.cY(n,t,s)
else m=typeof n=="string"&&n.length!==0?J.cY(u.a(B.R.bu(0,n,i)),t,s):i
if(m==null)continue
l=o.h(p,"metodo")
l=l==null?i:B.b.q(J.a2(l))
if((l==null?"":l)==="cornell"){k=C.dPG(m)
p=!1
if(k.a.length===0)if(k.b.length===0)if(k.c.length===0){p=k.d
p=p==null||p.length===0}if(!p)q=k}else{p=o.h(p,"metodo")
p=p==null?i:B.b.q(J.a2(p))
if((p==null?"":p)==="feynman"){j=C.dQi(m)
if(!j.gpT())r=j}}}return new C.Xu(q,r)},
eJ5(d){var w,v,u,t,s=A.H(x.N,x.S)
for(w=J.aj(d);w.t();){v=J.w(w.gC(w),"area")
u=v==null?null:B.b.q(J.a2(v))
if(u==null)u=""
if(u.length===0)continue
v=s.h(0,u)
s.m(0,u,(v==null?0:v)+1)}w=s.$ti.i("bt<1,2>")
w=A.eU(new A.bt(s,w),new C.dDE(),w.i("J.E"),x.U)
t=A.G(w,A.N(w).i("J.E"))
B.c.b9(t,new C.dDF())
return t},
aZx(){var w=0,v=A.l(x.a5),u,t=2,s=[],r,q,p,o,n,m,l
var $async$aZx=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
p=$.b_().b
p===$&&A.f()
w=7
return A.b(p.Aj("get_resumos_areas_counts",x.z).aF(0,B.bf),$async$aZx)
case 7:r=e
p=J.dx(x.j.a(r),x.P)
p=new A.aa(p,C.ee3(),A.N(p).i("aa<b0.E,l7>")).bE(0,new C.dFF())
o=A.G(p,p.$ti.i("J.E"))
B.c.b9(o,new C.dFG())
q=o
if(J.aq(q)!==0){u=q
w=1
break}t=2
w=6
break
case 4:t=3
m=s.pop()
w=6
break
case 3:w=2
break
case 6:l=C
w=8
return A.b(E.aYX("area",B.GB),$async$aZx)
case 8:u=l.eJ5(e)
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$aZx,v)},
dFh(d){var w=0,v=A.l(x.Z),u,t,s,r
var $async$dFh=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:s=B.b.q(d)
s=A.a6(s,"%","")
t=A.a6(s,","," ")
if(t.length<2){u=D.abG
w=1
break}s=$.b_().b
s===$&&A.f()
r=J
w=3
return A.b(s.a0("resumos_juridicos").aD(0,"id, area, tema, subtema, ordem_subtema").jP("area.ilike.%"+t+"%,tema.ilike.%"+t+"%,subtema.ilike.%"+t+"%").bB(80).aF(0,B.bf),$async$dFh)
case 3:s=r.dx(f,x.P)
s=new A.aa(s,E.dWC(),A.N(s).i("aa<b0.E,hx>")).bE(0,new C.dFi())
s=A.G(s,s.$ti.i("J.E"))
u=s
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dFh,v)},
dGd(d,e,f,g){var w=0,v=A.l(x.d),u,t,s,r
var $async$dGd=A.h(function(h,i){if(h===1)return A.i(i,v)
for(;;)switch(w){case 0:r=$.b_().b
r===$&&A.f()
t=r.a0("resumos_juridicos").aD(0,"id, area, tema, subtema, ordem_subtema, markdown, exemplos, termos")
r=B.b.q(e)
if(r.length!==0)t=t.a9("id",r)
else{if(d.length!==0)t=t.a9("area",d)
if(g.length!==0)t=t.a9("tema",g)
if(f.length!==0)t=t.a9("subtema",f)}r=t.bB(1).eE().aF(0,B.bf)
w=3
return A.b(r,$async$dGd)
case 3:s=i
if(s==null){u=null
w=1
break}u=E.e3x(J.cY(x.f.a(s),x.N,x.z))
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dGd,v)},
dG_(d){return C.eKD(d)},
eKD(d){var w=0,v=A.l(x.cU),u,t,s,r
var $async$dG_=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:t=$.b_().b
t===$&&A.f()
s=C
r=J
w=3
return A.b(t.a0("resumo_metodologias").aD(0,"metodo, conteudo").a9("resumo_id",d).aF(0,B.bf),$async$dG_)
case 3:u=s.e2g(r.dx(f,x.P))
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dG_,v)},
aqE(d,e){return C.eNh(d,e)},
eNh(b5,b6){var w=0,v=A.l(x.P),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4
var $async$aqE=A.h(function(b8,b9){if(b8===1){s.push(b9)
w=t}for(;;)switch(w){case 0:b1=$.b_().b
b1===$&&A.f()
r=b1
q=r.gaM().e.a
if(q==null)throw A.y(D.blX)
t=4
w=7
return A.b(r.a0("resumo_metodologias").aD(0,"conteudo").a9("resumo_id",b5.a).a9("metodo",b6).eE().aF(0,B.bf),$async$aqE)
case 7:p=b9
b1=p
o=b1==null?null:J.w(b1,"conteudo")
if(x.f.b(o)&&J.cf(o)){b1=J.cY(o,x.N,x.z)
u=b1
w=1
break}t=2
w=6
break
case 4:t=3
b2=s.pop()
w=6
break
case 3:w=2
break
case 6:n=null
t=9
b1=r.ax
b1===$&&A.f()
e=x.N
d=A.a5(["Authorization","Bearer "+q.c],e,e)
a0=x.z
a1=A.a5(["role","system","content","Voc\xea \xe9 um professor de direito muito did\xe1tico. Escreva em portugu\xeas do Brasil com acentua\xe7\xe3o completa e correta em todas as palavras, nunca sem acentos. Retorne apenas JSON puro sem blocos de markdown."],e,a0)
a2=b5.f
if(a2==null)a2=""
a3=a2.length>2e4?B.b.Z(a2,0,2e4):a2
a4="LEGISLA\xc7\xc3O: "+b5.b+" / "+b5.c+" / "+A.n(b5.d)+"\nRESUMO ORIGINAL: "+a3+"\n\n"
w=12
return A.b(b1.kc("assistente-juridica",Bh.dGS(A.a([a1,A.a5(["role","user","content",b6==="cornell"?a4+'Crie um resumo usando o M\xe9todo Cornell. Retorne ESTRITAMENTE JSON:\n{\n  "palavras_chave": ["...", "..."],\n  "perguntas": [\n    { "pergunta": "...", "resposta": "..." }\n  ],\n  "anotacoes": [\n    { "topico": "...", "conteudo": "..." }\n  ],\n  "resumo_geral": "..."\n}':a4+'Crie um resumo usando a T\xe9cnica Feynman. Retorne ESTRITAMENTE JSON:\n{\n  "conceito": "...",\n  "explicacao_simples": "...",\n  "lacunas": [\n    { "ponto": "...", "explicacao": "..." }\n  ],\n  "analogias": [\n    { "analogia": "...", "relacao": "..." }\n  ],\n  "revisao_final": "..."\n}'],e,a0)],x.t),"resumos"),d).aF(0,B.Mb),$async$aqE)
case 12:m=b9
n=m.a
t=2
w=11
break
case 9:t=8
b3=s.pop()
b1=A.a0(b3)
if(b1 instanceof A.vM){l=b1
if(l.a===403)throw A.y(D.blZ)
if(l.a===429)throw A.y(D.blY)
throw A.y(D.uL)}else throw A.y(D.uL)
w=11
break
case 8:w=2
break
case 11:if(typeof n=="string")try{n=B.R.bu(0,n,null)}catch(b7){k=A.a0(b7)
j=A.ak(b7)}b1=x.f
a3=""
if(b1.b(n)){if(J.w(n,"error")!=null)throw A.y(D.uL)
a5=J.w(n,"choices")
if(x.j.b(a5)){e=J.P(a5)
e=e.gbz(a5)&&b1.b(e.gN(a5))}else e=!1
if(e){a6=J.w(b1.a(J.eK(a5)),"message")
if(b1.b(a6)){e=J.w(a6,"content")
a3=B.b.q(A.n(e==null?"":e))}}if(a3.length===0){e=J.w(n,"reply")
if(e==null)e=J.w(n,"text")
a3=B.b.q(A.n(e==null?"":e))}}if(a3.length===0)throw A.y(D.uL)
e=A.a6(a3,"```json","")
a7=B.b.q(A.a6(e,"```",""))
a8=B.b.cb(a7,"{")
a9=B.b.nx(a7,"}")
b0=B.R.bu(0,a8>=0&&a9>=a8?B.b.Z(a7,a8,a9+1):a7,null)
if(!b1.b(b0))A.aF(D.uL)
b1=x.N
i=J.cY(b0,b1,x.z)
if(!(b6==="cornell"?!C.dPG(i).gpT():!C.dQi(i).gpT()))throw A.y(D.uL)
t=14
w=17
return A.b(r.a0("resumo_metodologias").hc(A.a5(["resumo_id",b5.a,"metodo",b6,"conteudo",i],b1,x.K),"resumo_id,metodo").aF(0,B.dX),$async$aqE)
case 17:t=2
w=16
break
case 14:t=13
b4=s.pop()
h=A.a0(b4)
g=A.ak(b4)
w=16
break
case 13:w=2
break
case 16:u=i
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$aqE,v)},
e5j(d,e,f,g,h,i,j,k,l,m){return new C.BR(l,i,j,k,e,g,d,f,h,m,null)},
aYY(d){var w=E.ds(d)
if(B.b.k(w,"lei penal especial"))return D.dB4
if(B.b.k(w,"processual penal"))return D.dCz
if(B.b.k(w,"penal"))return D.dCu
if(B.b.k(w,"processual civil"))return D.dBe
if(B.b.k(w,"civil"))return D.dAk
if(B.b.k(w,"constitucional"))return D.dCm
if(B.b.k(w,"administrativo"))return D.dDf
if(B.b.k(w,"tributario"))return D.dAr
if(B.b.k(w,"processual do trabalho"))return D.dAI
if(B.b.k(w,"trabalho"))return D.dCr
if(B.b.k(w,"empresarial"))return D.dAB
if(B.b.k(w,"financeiro"))return D.dB2
if(B.b.k(w,"previdenciario"))return D.dAt
if(B.b.k(w,"ambiental"))return D.dBd
if(B.b.k(w,"urbanistico"))return D.dD2
if(B.b.k(w,"humanos"))return D.dB1
if(B.b.k(w,"internacional"))return D.dD_
if(B.b.k(w,"desportivo"))return D.dAn
if(B.b.k(w,"portugues"))return D.dBR
if(B.b.k(w,"politicas publicas"))return D.dC3
if(B.b.k(w,"formacao"))return D.dBC
if(B.b.k(w,"teoria")||B.b.k(w,"filosofia"))return D.dDe
if(B.b.k(w,"concorrencial"))return D.dDy
return D.dDt},
Ts:function Ts(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aTT:function aTT(d){var _=this
_.d=d
_.e=""
_.c=_.a=null},
cJg:function cJg(d){this.a=d},
cJh:function cJh(d){this.a=d},
cJf:function cJf(d,e){this.a=d
this.b=e},
cJi:function cJi(d){this.a=d},
cJe:function cJe(){},
FY:function FY(d,e){this.c=d
this.a=e},
bY4:function bY4(d){this.a=d},
aLp:function aLp(d,e){this.b=d
this.a=e},
a0E:function a0E(d,e){this.c=d
this.a=e},
a0F:function a0F(d,e){this.c=d
this.a=e},
c2u:function c2u(d){this.a=d},
c2v:function c2v(d){this.a=d},
SB:function SB(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
ahr:function ahr(d){var _=this
_.d=d
_.e=!0
_.f=!1
_.c=_.a=null},
cdJ:function cdJ(d){this.a=d},
cdK:function cdK(d,e){this.a=d
this.b=e},
cdL:function cdL(d){this.a=d},
cdN:function cdN(d,e){this.a=d
this.b=e},
cdM:function cdM(d){this.a=d},
LK:function LK(d,e){this.a=d
this.b=e},
l7:function l7(d,e){this.a=d
this.b=e},
aan:function aan(d,e){this.a=d
this.b=e},
arQ:function arQ(d,e){this.a=d
this.b=e},
b8d:function b8d(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b8e:function b8e(){},
J1:function J1(d,e){this.a=d
this.b=e},
bdL:function bdL(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bdM:function bdM(){},
Xu:function Xu(d,e){this.a=d
this.b=e},
dDE:function dDE(){},
dDF:function dDF(){},
dFF:function dFF(){},
dFG:function dFG(){},
dFi:function dFi(){},
I7:function I7(d){this.a=d},
a8R:function a8R(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.r=f
_.w=g
_.x=h
_.a=i},
aic:function aic(d,e){var _=this
_.d=d
_.e="resumo"
_.f=1.05
_.w=_.r=!1
_.x=!0
_.y=!1
_.Q=_.z=null
_.as=e
_.c=_.a=_.at=null},
chk:function chk(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
chj:function chj(d){this.a=d},
chl:function chl(d){this.a=d},
ch8:function ch8(d,e){this.a=d
this.b=e},
ch9:function ch9(d){this.a=d},
ch7:function ch7(d,e){this.a=d
this.b=e},
chA:function chA(d,e){this.a=d
this.b=e},
chB:function chB(d,e){this.a=d
this.b=e},
chm:function chm(d,e){this.a=d
this.b=e},
chn:function chn(d,e){this.a=d
this.b=e},
cho:function cho(d){this.a=d},
chs:function chs(d,e){this.a=d
this.b=e},
cht:function cht(d,e,f){this.a=d
this.b=e
this.c=f},
chu:function chu(d,e){this.a=d
this.b=e},
chv:function chv(d){this.a=d},
chq:function chq(d){this.a=d},
chr:function chr(d){this.a=d},
chp:function chp(d){this.a=d},
chi:function chi(d,e,f){this.a=d
this.b=e
this.c=f},
chh:function chh(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
chz:function chz(d,e){this.a=d
this.b=e},
chx:function chx(d,e){this.a=d
this.b=e},
chy:function chy(d){this.a=d},
chw:function chw(d){this.a=d},
chE:function chE(){},
chF:function chF(d){this.a=d},
chG:function chG(d){this.a=d},
chH:function chH(d,e){this.a=d
this.b=e},
chD:function chD(d,e){this.a=d
this.b=e},
chI:function chI(){},
chK:function chK(d){this.a=d},
chJ:function chJ(d){this.a=d},
chf:function chf(){},
chg:function chg(d){this.a=d},
chL:function chL(){},
chC:function chC(d){this.a=d},
chc:function chc(d){this.a=d},
chb:function chb(d){this.a=d},
chd:function chd(d){this.a=d},
cha:function cha(d){this.a=d},
che:function che(d){this.a=d},
aje:function aje(d,e,f){this.c=d
this.d=e
this.a=f},
aOB:function aOB(){this.d=!1
this.c=this.a=null},
csS:function csS(d){this.a=d},
csR:function csR(d){this.a=d},
aED:function aED(d,e,f){this.c=d
this.d=e
this.a=f},
bRP:function bRP(d){this.a=d},
bRR:function bRR(d,e){this.a=d
this.b=e},
bRQ:function bRQ(){},
bRS:function bRS(){},
bRT:function bRT(){},
bRU:function bRU(){},
bRV:function bRV(){},
bRW:function bRW(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
BR:function BR(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.c=d
_.d=e
_.y=f
_.z=g
_.Q=h
_.as=i
_.at=j
_.ax=k
_.ay=l
_.ch=m
_.a=n},
amY:function amY(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.z=null
_.Q=!0
_.ax=_.at=_.as=!1
_.ay=null
_.ch=!1
_.cx=""
_.cy=k
_.c=_.a=_.fy=_.fx=_.fr=_.dy=_.dx=_.db=null},
dpF:function dpF(){},
dpG:function dpG(){},
dpe:function dpe(){},
doU:function doU(){},
doV:function doV(){},
doW:function doW(d,e){this.a=d
this.b=e},
doX:function doX(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dpo:function dpo(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dp1:function dp1(){},
dp2:function dp2(){},
dp3:function dp3(){},
dp9:function dp9(){},
dpa:function dpa(){},
dpb:function dpb(){},
dp8:function dp8(d,e){this.a=d
this.b=e},
dp_:function dp_(d){this.a=d},
dp0:function dp0(d,e){this.a=d
this.b=e},
doO:function doO(){},
dpE:function dpE(d){this.a=d},
doQ:function doQ(d,e){this.a=d
this.b=e},
doR:function doR(d,e){this.a=d
this.b=e},
doS:function doS(){},
doT:function doT(d){this.a=d},
dok:function dok(d,e){this.a=d
this.b=e},
dol:function dol(d,e,f){this.a=d
this.b=e
this.c=f},
dom:function dom(d,e){this.a=d
this.b=e},
don:function don(){},
doo:function doo(d){this.a=d},
dpc:function dpc(d){this.a=d},
doK:function doK(d,e){this.a=d
this.b=e},
doL:function doL(d){this.a=d},
doM:function doM(d){this.a=d},
doN:function doN(d,e){this.a=d
this.b=e},
dp5:function dp5(d){this.a=d},
dp6:function dp6(d,e){this.a=d
this.b=e},
dp7:function dp7(d,e,f){this.a=d
this.b=e
this.c=f},
doJ:function doJ(d,e,f){this.a=d
this.b=e
this.c=f},
doI:function doI(d,e,f){this.a=d
this.b=e
this.c=f},
doH:function doH(){},
doF:function doF(d){this.a=d},
doG:function doG(d){this.a=d},
doD:function doD(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
doC:function doC(d){this.a=d},
doE:function doE(){},
dpn:function dpn(d,e){this.a=d
this.b=e},
dpk:function dpk(d){this.a=d},
dpl:function dpl(d){this.a=d},
dpm:function dpm(d){this.a=d},
dor:function dor(d,e,f){this.a=d
this.b=e
this.c=f},
doq:function doq(d,e){this.a=d
this.b=e},
dop:function dop(d,e,f){this.a=d
this.b=e
this.c=f},
doB:function doB(d){this.a=d},
doA:function doA(d){this.a=d},
doy:function doy(){},
doz:function doz(){},
dox:function dox(d){this.a=d},
dov:function dov(d){this.a=d},
dow:function dow(d){this.a=d},
dot:function dot(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dos:function dos(d,e,f){this.a=d
this.b=e
this.c=f},
dou:function dou(d,e,f){this.a=d
this.b=e
this.c=f},
dpd:function dpd(d){this.a=d},
dp4:function dp4(d,e,f){this.a=d
this.b=e
this.c=f},
dpx:function dpx(d){this.a=d},
dpy:function dpy(d){this.a=d},
dpv:function dpv(d){this.a=d},
dpw:function dpw(d,e){this.a=d
this.b=e},
dpu:function dpu(d,e){this.a=d
this.b=e},
dpt:function dpt(){},
dps:function dps(d){this.a=d},
dpj:function dpj(d){this.a=d},
dpi:function dpi(d){this.a=d},
dph:function dph(d,e){this.a=d
this.b=e},
dpg:function dpg(d,e,f){this.a=d
this.b=e
this.c=f},
doP:function doP(d,e){this.a=d
this.b=e},
dpf:function dpf(){},
doY:function doY(d,e,f){this.a=d
this.b=e
this.c=f},
dpr:function dpr(d,e){this.a=d
this.b=e},
dpp:function dpp(d){this.a=d},
dpq:function dpq(d,e){this.a=d
this.b=e},
dpA:function dpA(d,e,f){this.a=d
this.b=e
this.c=f},
dpB:function dpB(){},
dpC:function dpC(d){this.a=d},
dpz:function dpz(d,e){this.a=d
this.b=e},
dpD:function dpD(d,e){this.a=d
this.b=e},
doZ:function doZ(d,e,f){this.a=d
this.b=e
this.c=f},
eTs(d,e,f){var w,v,u,t,s,r=E.aZ9(d,e)
if(r==null)return null
w=E.ds(f)
for(v=r.c,u=v.length,t=0;t<v.length;v.length===u||(0,A.I)(v),++t){s=v[t]
if(E.ds(s.a)===w)return s}return null},
eeM(d){var w,v,u="process",t=E.ds(d),s=A.a6(t," ","-")
if(B.b.k(s,"filoso")||B.b.k(s,"teoria"))return"teoria-e-filosofia-do-direito"
if(B.b.k(s,"portug"))return"portugues"
if(B.b.k(s,"internac"))return"direito-internacional-privado"
if(B.b.k(s,"admin"))return"direito-administrativo"
t=B.b.k(s,"civil")
if(t&&B.b.k(s,u))return"direito-processual-civil"
w=B.b.k(s,"penal")
if(w&&B.b.k(s,u))return"direito-processual-penal"
v=B.b.k(s,"trab")
if(v&&B.b.k(s,u))return"direito-processual-do-trabalho"
if(B.b.k(s,"lei-penal")||B.b.k(s,"legislacao-penal"))return"lei-penal-especial"
if(w)return"direito-penal"
if(B.b.k(s,"const"))return"direito-constitucional"
if(v)return"direito-do-trabalho"
if(t)return"direito-civil"
if(B.b.k(s,"tribut"))return"direito-tributario"
if(B.b.k(s,"empres"))return"direito-empresarial"
if(B.b.k(s,"ambien"))return"direito-ambiental"
if(B.b.k(s,"previd"))return"direito-previdenciario"
if(B.b.k(s,"finan"))return"direito-financeiro"
if(B.b.k(s,"urban"))return"direito-urbanistico"
if(B.b.k(s,"human"))return"direitos-humanos"
if(B.b.k(s,"desport"))return"direito-desportivo"
if(B.b.k(s,"politic"))return"politicas-publicas"
if(B.b.k(s,"complem")||B.b.k(s,"formacao"))return"formacao-complementar"
return s},
eOb(d){var w
if(!x.f.b(d))return null
w=Ak.dZi(J.cY(d,x.N,x.z))
if(w.a.length===0||w.c.length===0)return null
return B.c.cg(w.c,0,new C.dJc())===0?null:w},
ebB(d,e){var w,v=C.eeM(d),u=$.a30.H(0,v)
if(u!=null){$.a30.m(0,v,u)
return A.du(u,x.G)}w=$.dUC.h(0,v)
if(w==null){w=new C.dFZ(e,d,v).$0()
$.dUC.m(0,v,w)}return w},
eMc(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l=B.b.q(e)
if(l.length!==0)for(w=d.c,v=w.length,u=0;u<v;++u)for(t=w[u].c,s=t.length,r=0;r<s;++r){q=t[r]
if(q.a===l){p=q.d
p=p!=null&&B.b.q(p).length!==0}else p=!1
if(p)return q}o=E.ds(g)
n=E.ds(f==null?"":f)
if(o.length===0||n.length===0)return null
for(l=d.c,w=l.length,u=0;u<l.length;l.length===w||(0,A.I)(l),++u){m=l[u]
if(E.ds(m.a)!==o)continue
for(v=m.c,t=v.length,r=0;r<v.length;v.length===t||(0,A.I)(v),++r){q=v[r]
if(E.ds(q.b)===n){s=q.d
s=s!=null&&B.b.q(s).length!==0}else s=!1
if(s)return q}}return null},
dFM(d,e,f,g){var w=0,v=A.l(x.a8),u,t
var $async$dFM=A.h(function(h,i){if(h===1)return A.i(i,v)
for(;;)switch(w){case 0:w=3
return A.b(C.ebB(d,null),$async$dFM)
case 3:t=i
if(t==null){u=null
w=1
break}u=C.eMc(t,e,f,g)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dFM,v)},
eK4(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=E.ds(e)
if(i.length===0)return D.FB
w=A.a([],x.a)
for(v=J.aj(d);v.t();){u=v.gC(v)
t=u.a
s=E.ds(t)
if(A.dp(s,i,0))w.push(new C.yi(t,null,null,""))
for(u=u.c,s=u.length,r=0;r<u.length;u.length===s||(0,A.I)(u),++r){q=u[r]
p=q.a
o=E.ds(p)
if(A.dp(o,i,0))w.push(new C.yi(t,p,null,""))
for(o=q.c,n=o.length,m=0;m<o.length;o.length===n||(0,A.I)(o),++m){l=o[m]
k=l.b
j=E.ds(k)
if(A.dp(j,i,0))w.push(new C.yi(t,p,k,l.a))
if(w.length>=80)return w}}}return A.c3(w,0,A.cx(80,"count",x.S),x.g).bo(0)},
dJc:function dJc(){},
dJb:function dJb(){},
dFZ:function dFZ(d,e,f){this.a=d
this.b=e
this.c=f},
yi:function yi(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aZV(d,e,f){return C.eMo(d,e,f)},
eMo(d,e,f){var w=0,v=A.l(x.H),u=1,t=[],s,r,q,p,o,n,m,l,k
var $async$aZV=A.h(function(g,h){if(g===1){t.push(h)
w=u}for(;;)switch(w){case 0:u=3
s=C.eNi(e)
p=$.rp()
o=A.a([Z.RO(s,"application/pdf",f)],x.r)
n=A.a([f],x.s)
m=B.b.Z(f,0,f.length-4)
w=6
return A.b(p.hq(0,T.t8(n,o,m,m)),$async$aZV)
case 6:u=1
w=5
break
case 3:u=2
k=t.pop()
r=A.a0(k)
q=A.ak(k)
if(d.e!=null)d.a_(x.q).f.aJ(K.A_)
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$aZV,v)},
e9Q(d){var w,v=A.a6(d,"\u2014",",")
v=A.a6(v,"\u2013","-")
v=A.a6(v,"\u201c",'"')
v=A.a6(v,"\u201d",'"')
v=A.a6(v,"\u2018","'")
v=A.a6(v,"\u2019","'")
w=A.R("[^\\x00-\\xFF]",!0,!1,!1,!1)
return A.a6(v,w,"")},
eHA(d,e){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.s)
for(w=C.e9Q(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){for(t=B.b.dt(B.b.q(w[u]),A.R("\\s+",!0,!1,!1,!1)),s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.I)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}}m.push(r)}return m},
eNi(b7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8="0.15 0.39 0.92",a9=null,b0="0.12 0.23 0.54",b1="0.94 0.96 1.00",b2="0.12 0.16 0.22",b3="1.00 0.95 0.95",b4="0.57 0.25 0.05",b5="1.00 0.98 0.92",b6=A.a([],x._)
for(w=b7.length,v=x.R,u=0;u<b7.length;b7.length===w||(0,A.I)(b7),++u){t=b7[u]
s=A.a([],v)
r=new C.dIf(s)
r.$7("METODO CORNELL, CODIGO PENAL, ART. "+t.a,10,!0,a8,a9,0,92)
r.$7(t.b,20,!0,b0,a9,6,46)
r.$7("Texto da lei",11,!0,b0,b1,14,88)
r.$7(t.c,11,!1,b2,b1,4,88)
r.$7("Perguntas",12,!0,a8,a9,16,88)
for(q=t.d,p=0;p<5;p=o){o=p+1
r.$7(""+o+". "+q[p],11,!0,b0,a9,5,88)}r.$7("Anotacoes",12,!0,a8,a9,16,88)
for(q=t.e,n=q.length,m=0;m<n;++m)r.$7("- "+q[m],11,!1,b2,a9,5,88)
r.$7("Pegadinhas de prova",11,!0,"0.60 0.11 0.11",b3,16,88)
for(q=t.f,m=0;m<3;++m)r.$7("- "+q[m],11,!1,b2,b3,4,88)
r.$7("Sintese Cornell",11,!0,b4,b5,16,88)
r.$7(t.r,11,!1,b2,b5,4,88)
r.$7("Frase para guardar: "+t.w,11,!0,b4,b5,6,88)
r.$7("Estudos Juridicos, Resumos Cornell",9,!1,"0.42 0.45 0.50",a9,18,100)
l=A.a([],v)
for(q=s.length,k=744,m=0;m<s.length;s.length===q||(0,A.I)(s),++m){n=s[m].a
if(k-(n[1]*1.45+n[5])<52&&l.length!==0){b6.push(l)
l=A.a([],v)
k=744}j=n[5]
i=n[1]
k-=j+i
l.push(new A.p1([n[0],i,n[2],n[3],n[4],k]))
k-=n[1]*0.45}if(l.length!==0)b6.push(l)}if(b6.length===0)b6.push(A.a([],v))
h=A.a([],x.s)
w=x.X
v=A.a([],w)
for(p=0;p<b6.length;++p)v.push(5+p*2)
h.push("<< /Type /Catalog /Pages 2 0 R >>")
h.push("<< /Type /Pages /Kids ["+new A.aa(v,new C.dIg(),x.D).a3(0," ")+"] /Count "+b6.length+" >>")
h.push(y.E)
h.push(y.d)
for(p=0;p<b6.length;){h.push(y.s+(v[p]+1)+" 0 R >>")
g=new A.es("")
g.a="1 1 1 rg 0 0 595 842 re f\n"
g.a="1 1 1 rg 0 0 595 842 re f\n0.15 0.39 0.92 rg 0 800 595 42 re f\n"
g.a="1 1 1 rg 0 0 595 842 re f\n0.15 0.39 0.92 rg 0 800 595 42 re f\n0.12 0.23 0.54 rg 0 796 595 4 re f\n"
for(q=b6[p],n=q.length,u=0;u<q.length;q.length===n||(0,A.I)(q),++u){j=q[u].a
f=j[0]
e=j[1]
d=j[2]
a0=j[3]
a1=j[4]
a2=j[5]
if(f.length===0)continue
if(a1!=null){j=a1+" rg 40 "+B.l.aS(a2-4,1)+" 515 "+B.l.aS(e*1.45,1)+" re f\n"
g.a+=j}j=d?"F2":"F1"
i=B.l.aS(a2,1)
a3=C.e9Q(f)
a3=A.a6(a3,"\\","\\\\")
a3=A.a6(a3,"(","\\(")
j="BT /"+j+" "+e+" Tf "+a0+" rg 48 "+i+" Td ("+A.a6(a3,")","\\)")+") Tj ET\n"
g.a+=j}++p
q=g.a+=y.x+p+" de "+b6.length+") Tj ET\n"
h.push("<< /Length "+B.fv.bF(q.charCodeAt(0)==0?q:q).length+" >>\nstream\n"+g.n(0)+"endstream")}a4=new A.Cc($.x8())
a5=new C.dIh(a4)
a5.$1("%PDF-1.4\n")
a6=A.a([],w)
for(p=0;p<h.length;p=o){a6.push(a4.gD(0))
o=p+1
a5.$1(""+o+" 0 obj\n"+h[p]+"\nendobj\n")}a7=a4.gD(0)
a5.$1("xref\n0 "+(h.length+1)+"\n")
a5.$1("0000000000 65535 f \n")
for(w=a6.length,u=0;u<a6.length;a6.length===w||(0,A.I)(a6),++u)a5.$1(B.b.aN(B.m.n(a6[u]),10,"0")+" 00000 n \n")
a5.$1("trailer\n<< /Size "+(h.length+1)+" /Root 1 0 R >>\nstartxref\n"+a7+"\n%%EOF\n")
return a4.pS()},
Hd:function Hd(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
aCg:function aCg(d){this.a=d},
bCL:function bCL(d){this.a=d},
bCM:function bCM(d,e){this.a=d
this.b=e},
bCK:function bCK(d){this.a=d},
Oa:function Oa(d,e){this.c=d
this.a=e},
aLa:function aLa(d){var _=this
_.d=!1
_.e=d
_.c=_.a=null},
caw:function caw(d){this.a=d},
cax:function cax(d){this.a=d},
cav:function cav(d){this.a=d},
cay:function cay(d,e){this.a=d
this.b=e},
cau:function cau(d,e){this.a=d
this.b=e},
cat:function cat(d,e){this.a=d
this.b=e},
dIf:function dIf(d){this.a=d},
dIg:function dIg(){},
dIh:function dIh(d){this.a=d},
aZW(d,e,f){return C.eMp(d,e,f)},
eMp(d,e,f){var w=0,v=A.l(x.H),u=1,t=[],s,r,q,p,o,n,m,l,k
var $async$aZW=A.h(function(g,h){if(g===1){t.push(h)
w=u}for(;;)switch(w){case 0:u=3
s=C.eNj(e)
p=$.rp()
o=A.a([Z.RO(s,"application/pdf",f)],x.r)
n=A.a([f],x.s)
m=B.b.Z(f,0,f.length-4)
w=6
return A.b(p.hq(0,T.t8(n,o,m,m)),$async$aZW)
case 6:u=1
w=5
break
case 3:u=2
k=t.pop()
r=A.a0(k)
q=A.ak(k)
if(d.e!=null)d.a_(x.q).f.aJ(K.A_)
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$aZW,v)},
e9P(d){var w,v=A.a6(d,"\u2014",",")
v=A.a6(v,"\u2013","-")
v=A.a6(v,"\u201c",'"')
v=A.a6(v,"\u201d",'"')
v=A.a6(v,"\u2018","'")
v=A.a6(v,"\u2019","'")
w=A.R("[^\\x00-\\xFF]",!0,!1,!1,!1)
return A.a6(v,w,"")},
eHz(d,e){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.s)
for(w=C.e9P(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){for(t=B.b.dt(B.b.q(w[u]),A.R("\\s+",!0,!1,!1,!1)),s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.I)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}}m.push(r)}return m},
eNj(b5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8="0.57 0.25 0.05",a9=null,b0="1.00 0.98 0.92",b1="0.12 0.16 0.22",b2="1.00 0.97 0.93",b3="1.00 0.95 0.95",b4=A.a([],x._)
for(w=b5.length,v=x.R,u=0;u<b5.length;b5.length===w||(0,A.I)(b5),++u){t=b5[u]
s=A.a([],v)
r=new C.dIi(s)
r.$7("METODO FEYNMAN, CODIGO PENAL, ART. "+t.a,10,!0,a8,a9,0,92)
r.$7(t.b,20,!0,a8,a9,6,46)
r.$7("Texto da lei",11,!0,a8,b0,14,88)
r.$7(t.c,11,!1,b1,b0,4,88)
r.$7("1. Explique simples",12,!0,a8,a9,16,88)
r.$7(t.d,11,!1,b1,a9,4,88)
r.$7("2. Analogia do dia a dia",12,!0,a8,a9,14,88)
r.$7(t.e,11,!1,b1,a9,4,88)
r.$7("3. Exemplo resolvido",12,!0,a8,a9,14,88)
r.$7(t.f,11,!1,b1,a9,4,88)
r.$7("4. Lacunas, onde trava",12,!0,a8,a9,14,88)
for(q=t.r,p=0;p<4;++p)r.$7("- "+q[p],11,!1,b1,a9,5,88)
r.$7("5. Ensine de volta, sem olhar",11,!0,"0.60 0.20 0.07",b2,16,88)
for(q=t.w,o=0;o<4;o=n){n=o+1
r.$7(""+n+". "+q[o],11,!0,b1,b2,5,88)}r.$7("Pegadinhas de prova",11,!0,"0.60 0.11 0.11",b3,16,88)
for(q=t.x,p=0;p<3;++p)r.$7("- "+q[p],11,!1,b1,b3,4,88)
r.$7("Frase para guardar: "+t.y,11,!0,a8,b0,14,88)
r.$7("Estudos Juridicos, Resumos Feynman",9,!1,"0.42 0.45 0.50",a9,18,100)
m=A.a([],v)
for(q=s.length,l=744,p=0;p<s.length;s.length===q||(0,A.I)(s),++p){k=s[p].a
if(l-(k[1]*1.45+k[5])<52&&m.length!==0){b4.push(m)
m=A.a([],v)
l=744}j=k[5]
i=k[1]
l-=j+i
m.push(new A.p1([k[0],i,k[2],k[3],k[4],l]))
l-=k[1]*0.45}if(m.length!==0)b4.push(m)}if(b4.length===0)b4.push(A.a([],v))
h=A.a([],x.s)
w=x.X
v=A.a([],w)
for(o=0;o<b4.length;++o)v.push(5+o*2)
h.push("<< /Type /Catalog /Pages 2 0 R >>")
h.push("<< /Type /Pages /Kids ["+new A.aa(v,new C.dIj(),x.D).a3(0," ")+"] /Count "+b4.length+" >>")
h.push(y.E)
h.push(y.d)
for(o=0;o<b4.length;){h.push(y.s+(v[o]+1)+" 0 R >>")
g=new A.es("")
g.a="1 1 1 rg 0 0 595 842 re f\n"
g.a="1 1 1 rg 0 0 595 842 re f\n0.96 0.62 0.04 rg 0 800 595 42 re f\n"
g.a="1 1 1 rg 0 0 595 842 re f\n0.96 0.62 0.04 rg 0 800 595 42 re f\n0.57 0.25 0.05 rg 0 796 595 4 re f\n"
for(q=b4[o],k=q.length,u=0;u<q.length;q.length===k||(0,A.I)(q),++u){j=q[u].a
f=j[0]
e=j[1]
d=j[2]
a0=j[3]
a1=j[4]
a2=j[5]
if(f.length===0)continue
if(a1!=null){j=a1+" rg 40 "+B.l.aS(a2-4,1)+" 515 "+B.l.aS(e*1.45,1)+" re f\n"
g.a+=j}j=d?"F2":"F1"
i=B.l.aS(a2,1)
a3=C.e9P(f)
a3=A.a6(a3,"\\","\\\\")
a3=A.a6(a3,"(","\\(")
j="BT /"+j+" "+e+" Tf "+a0+" rg 48 "+i+" Td ("+A.a6(a3,")","\\)")+") Tj ET\n"
g.a+=j}++o
q=g.a+=y.x+o+" de "+b4.length+") Tj ET\n"
h.push("<< /Length "+B.fv.bF(q.charCodeAt(0)==0?q:q).length+" >>\nstream\n"+g.n(0)+"endstream")}a4=new A.Cc($.x8())
a5=new C.dIk(a4)
a5.$1("%PDF-1.4\n")
a6=A.a([],w)
for(o=0;o<h.length;o=n){a6.push(a4.gD(0))
n=o+1
a5.$1(""+n+" 0 obj\n"+h[o]+"\nendobj\n")}a7=a4.gD(0)
a5.$1("xref\n0 "+(h.length+1)+"\n")
a5.$1("0000000000 65535 f \n")
for(w=a6.length,u=0;u<a6.length;a6.length===w||(0,A.I)(a6),++u)a5.$1(B.b.aN(B.m.n(a6[u]),10,"0")+" 00000 n \n")
a5.$1("trailer\n<< /Size "+(h.length+1)+" /Root 1 0 R >>\nstartxref\n"+a7+"\n%%EOF\n")
return a4.pS()},
He:function He(d,e,f,g,h,i,j,k,l,m){var _=this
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
aCh:function aCh(d){this.a=d},
bCO:function bCO(d){this.a=d},
bCP:function bCP(d,e){this.a=d
this.b=e},
bCN:function bCN(d){this.a=d},
Ob:function Ob(d,e){this.c=d
this.a=e},
aLd:function aLd(d){var _=this
_.d=!1
_.e=d
_.c=_.a=null},
cb6:function cb6(d){this.a=d},
cb7:function cb7(d){this.a=d},
cb5:function cb5(d){this.a=d},
cb8:function cb8(d,e){this.a=d
this.b=e},
cb4:function cb4(d,e){this.a=d
this.b=e},
cb3:function cb3(d,e){this.a=d
this.b=e},
cb2:function cb2(d,e){this.a=d
this.b=e},
cb1:function cb1(d,e){this.a=d
this.b=e},
dIi:function dIi(d){this.a=d},
dIj:function dIj(){},
dIk:function dIk(d){this.a=d},
aZX(d,e,f){return C.eMq(d,e,f)},
eMq(d,e,f){var w=0,v=A.l(x.H),u=1,t=[],s,r,q,p,o,n,m,l,k
var $async$aZX=A.h(function(g,h){if(g===1){t.push(h)
w=u}for(;;)switch(w){case 0:u=3
s=C.eNk(e)
p=$.rp()
o=A.a([Z.RO(s,"application/pdf",f)],x.r)
n=A.a([f],x.s)
m=B.b.Z(f,0,f.length-4)
w=6
return A.b(p.hq(0,T.t8(n,o,m,m)),$async$aZX)
case 6:u=1
w=5
break
case 3:u=2
k=t.pop()
r=A.a0(k)
q=A.ak(k)
if(d.e!=null)d.a_(x.q).f.aJ(K.A_)
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$aZX,v)},
e9O(d){var w,v=A.a6(d,"\u2014",",")
v=A.a6(v,"\u2013","-")
v=A.a6(v,"\u201c",'"')
v=A.a6(v,"\u201d",'"')
v=A.a6(v,"\u2018","'")
v=A.a6(v,"\u2019","'")
w=A.R("[^\\x00-\\xFF]",!0,!1,!1,!1)
return A.a6(v,w,"")},
eHy(d,e){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.s)
for(w=C.e9O(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){for(t=B.b.dt(B.b.q(w[u]),A.R("\\s+",!0,!1,!1,!1)),s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.I)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}}m.push(r)}return m},
eNk(b5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9="0.25 0.38 0.07",b0=null,b1="0.12 0.16 0.22",b2="segue para a proxima pergunta.",b3="1.00 0.95 0.95",b4=A.a([],x._)
for(w=b5.length,v=x.R,u=0;u<b5.length;b5.length===w||(0,A.I)(b5),++u){t=b5[u]
s=A.a([],v)
r=new C.dIl(s)
r.$7("FLUXOGRAMA, CODIGO PENAL, ART. "+t.a,10,!0,a9,b0,0,92)
r.$7(t.b,20,!0,a9,b0,6,46)
r.$7("Fluxo de decisao",12,!0,a9,b0,16,88)
for(q=t.e,p=q.length,o=0;o<p;){n=q[o]
r.$7("v",11,!0,a9,b0,2,88);++o
r.$7(""+o+". "+n.a,11,!0,b1,"1.00 0.98 0.92",4,88)
m=n.d
if(m==null)m=b2
r.$7("SIM, "+n.b+": "+m,11,!1,b1,"0.95 0.99 0.88",5,88)
m=n.e
if(m==null)m=b2
r.$7("NAO, "+n.c+": "+m,11,!1,b1,b3,5,88)}r.$7("Exemplo percorrendo o fluxo",12,!0,a9,b0,16,88)
r.$7(t.f,11,!1,b1,b0,4,88)
r.$7("Pegadinhas de prova",11,!0,"0.60 0.11 0.11",b3,16,88)
for(q=t.r,l=0;l<3;++l)r.$7("- "+q[l],11,!1,b1,b3,4,88)
r.$7("Frase para guardar: "+t.w,11,!0,a9,"0.97 1.00 0.93",14,88)
r.$7("Estudos Juridicos, Resumos Fluxograma",9,!1,"0.42 0.45 0.50",b0,18,100)
k=A.a([],v)
for(q=s.length,j=744,l=0;l<s.length;s.length===q||(0,A.I)(s),++l){p=s[l].a
if(j-(p[1]*1.45+p[5])<52&&k.length!==0){b4.push(k)
k=A.a([],v)
j=744}m=p[5]
i=p[1]
j-=m+i
k.push(new A.p1([p[0],i,p[2],p[3],p[4],j]))
j-=p[1]*0.45}if(k.length!==0)b4.push(k)}if(b4.length===0)b4.push(A.a([],v))
h=A.a([],x.s)
w=x.X
v=A.a([],w)
for(o=0;o<b4.length;++o)v.push(5+o*2)
h.push("<< /Type /Catalog /Pages 2 0 R >>")
h.push("<< /Type /Pages /Kids ["+new A.aa(v,new C.dIm(),x.D).a3(0," ")+"] /Count "+b4.length+" >>")
h.push(y.E)
h.push(y.d)
for(o=0;o<b4.length;){h.push(y.s+(v[o]+1)+" 0 R >>")
g=new A.es("")
g.a="1 1 1 rg 0 0 595 842 re f\n"
g.a="1 1 1 rg 0 0 595 842 re f\n0.40 0.64 0.05 rg 0 800 595 42 re f\n"
g.a="1 1 1 rg 0 0 595 842 re f\n0.40 0.64 0.05 rg 0 800 595 42 re f\n0.25 0.38 0.07 rg 0 796 595 4 re f\n"
for(q=b4[o],p=q.length,u=0;u<q.length;q.length===p||(0,A.I)(q),++u){m=q[u].a
f=m[0]
e=m[1]
d=m[2]
a0=m[3]
a1=m[4]
a2=m[5]
if(f.length===0)continue
if(a1!=null){m=a1+" rg 40 "+B.l.aS(a2-4,1)+" 515 "+B.l.aS(e*1.45,1)+" re f\n"
g.a+=m}m=d?"F2":"F1"
i=B.l.aS(a2,1)
a3=C.e9O(f)
a3=A.a6(a3,"\\","\\\\")
a3=A.a6(a3,"(","\\(")
m="BT /"+m+" "+e+" Tf "+a0+" rg 48 "+i+" Td ("+A.a6(a3,")","\\)")+") Tj ET\n"
g.a+=m}++o
q=g.a+=y.x+o+" de "+b4.length+") Tj ET\n"
h.push("<< /Length "+B.fv.bF(q.charCodeAt(0)==0?q:q).length+" >>\nstream\n"+g.n(0)+"endstream")}a4=new A.Cc($.x8())
a5=new C.dIn(a4)
a5.$1("%PDF-1.4\n")
a6=A.a([],w)
for(o=0;o<h.length;o=a7){a6.push(a4.gD(0))
a7=o+1
a5.$1(""+a7+" 0 obj\n"+h[o]+"\nendobj\n")}a8=a4.gD(0)
a5.$1("xref\n0 "+(h.length+1)+"\n")
a5.$1("0000000000 65535 f \n")
for(w=a6.length,u=0;u<a6.length;a6.length===w||(0,A.I)(a6),++u)a5.$1(B.b.aN(B.m.n(a6[u]),10,"0")+" 00000 n \n")
a5.$1("trailer\n<< /Size "+(h.length+1)+" /Root 1 0 R >>\nstartxref\n"+a8+"\n%%EOF\n")
return a4.pS()},
qK:function qK(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
vo:function vo(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.e=f
_.f=g
_.r=h
_.w=i},
aCi:function aCi(d){this.a=d},
bCR:function bCR(d){this.a=d},
bCS:function bCS(d,e){this.a=d
this.b=e},
bCQ:function bCQ(d){this.a=d},
I3:function I3(d,e){this.c=d
this.a=e},
ahi:function ahi(d){var _=this
_.d=0
_.e=null
_.f=d
_.c=_.a=_.r=null},
cbf:function cbf(){},
cbe:function cbe(d){this.a=d},
cba:function cba(d){this.a=d},
cbb:function cbb(d,e){this.a=d
this.b=e},
cb9:function cb9(d,e){this.a=d
this.b=e},
cbc:function cbc(d,e){this.a=d
this.b=e},
cbd:function cbd(d){this.a=d},
cbg:function cbg(d){this.a=d},
cbi:function cbi(d,e,f){this.a=d
this.b=e
this.c=f},
cbh:function cbh(d){this.a=d},
cbj:function cbj(d){this.a=d},
cbk:function cbk(d,e){this.a=d
this.b=e},
cbl:function cbl(d){this.a=d},
cbm:function cbm(d){this.a=d},
cbn:function cbn(d,e,f){this.a=d
this.b=e
this.c=f},
dIl:function dIl(d){this.a=d},
dIm:function dIm(){},
dIn:function dIn(d){this.a=d},
e7K(d,e,f,g,h,i,j,k){return new C.aSa(d,f,g,k,i,e,j,h,null)},
e6Q(d,e,f,g,h,i,j,k,l,m,n,o){return new C.aL8(e,f,g,h,o,d,j,k,n,l,m,i,null)},
aYe(d,e,f,g,h){var w=null,v=A.p(14),u=A.ah(d,1),t=A.a([A.d(h.toUpperCase(),w,w,w,w,w,A.ae(w,w,f,w,w,w,w,w,w,w,w,12,w,w,B.Y,w,w,!0,w,1,w,w,w,w,w,w),w,w,w),B.M],x.p)
B.c.v(t,g)
return A.r(w,A.x(t,B.n,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(e,w,u,v,w,w,B.k),w,w,w,w,B.ac,w,w,1/0)},
e8y(d){var w,v,u=null,t=x.p,s=A.a([],t)
for(w=0;w<3;++w){v=d[w]
s.push(new A.B(B.bm,new A.aU(B.F,B.d,B.e,B.n,u,B.i,u,0,A.a([A.r(u,u,B.h,u,u,new A.u(B.dN,u,u,u,u,u,B.ae),u,7,u,F.np,u,u,u,7),B.ad,new A.aO(1,B.P,A.d(v,u,u,u,u,u,D.pH,u,u,u),u)],t),u),u))}return C.aYe(B.eh,D.KP,B.dN,s,"Pegadinhas de prova")},
e8x(d,e,f,g){var w=null
return C.aYe(g,f,e,A.a([A.d(d,w,w,w,w,w,A.ae(w,w,e,w,w,w,w,w,w,w,w,16,w,w,B.q,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),"Frase para guardar")},
a2W(d,e,f,g){return C.eEY(d,e,f,g)},
eEY(d,e,f,g){var w=0,v=A.l(x.H),u=1,t=[],s,r,q,p,o,n,m,l
var $async$a2W=A.h(function(h,i){if(h===1){t.push(i)
w=u}for(;;)switch(w){case 0:u=3
q=$.rp()
p=A.a([Z.RO(e,"application/pdf",f)],x.r)
o=A.a([f],x.s)
n=B.b.Z(f,0,f.length-4)
w=6
return A.b(q.hq(0,T.t8(o,p,n,n)),$async$a2W)
case 6:u=1
w=5
break
case 3:u=2
l=t.pop()
s=A.a0(l)
r=A.ak(l)
if(d.e!=null)d.a_(x.q).f.aJ(K.A_)
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$a2W,v)},
e9N(d){var w,v=A.a6(d,"\u2014",",")
v=A.a6(v,"\u2013","-")
v=A.a6(v,"\u201c",'"')
v=A.a6(v,"\u201d",'"')
v=A.a6(v,"\u2018","'")
v=A.a6(v,"\u2019","'")
w=A.R("[^\\x00-\\xFF]",!0,!1,!1,!1)
return A.a6(v,w,"")},
eHx(d,e){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.s)
for(w=C.e9N(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){for(t=B.b.dt(B.b.q(w[u]),A.R("\\s+",!0,!1,!1,!1)),s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.I)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}}m.push(r)}return m},
ecD(d){var w,v,u,t,s,r,q,p,o,n="0.08 0.37 0.45",m="0.98 0.98 0.98",l="0.12 0.16 0.22",k="1.00 0.95 0.95",j=A.a([],x.C)
for(w=d.length,v=x.R,u=x.s,t=0;t<d.length;d.length===w||(0,A.I)(d),++t){s=d[t]
r=new C.aho("0.03 0.57 0.70",n,A.a([],v))
r.Dk(0,"SQ3R, CODIGO PENAL, ART. "+s.a,10,!0,n,null,0,92)
r.Dk(0,s.b,20,!0,n,null,6,46)
r.kx(0,"Texto da lei",11,!0,n,m,14)
r.kx(0,s.c,11,!1,l,m,4)
q=new C.dIq(r)
q.$3(1,"Explorar",A.a([s.d],u))
q.$4$numerado(2,"Perguntar",s.e,!0)
q.$3(3,"Ler",s.f)
q.$4$numerado(4,"Recitar sem olhar",s.r,!0)
q.$3(5,"Revisar",s.w)
r.kx(0,"Pegadinhas de prova",11,!0,"0.60 0.11 0.11",k,16)
for(p=s.x,o=0;o<3;++o)r.kx(0,"- "+p[o],11,!1,l,k,4)
r.kx(0,"Frase para guardar: "+s.y,11,!0,n,"0.93 0.99 1.00",14)
r.Dk(0,"Estudos Juridicos, Resumos SQ3R",9,!1,"0.42 0.45 0.50",null,18,100)
j.push(r)}return C.ea1(j)},
ecC(d){var w,v,u,t,s,r,q,p,o,n,m="0.62 0.09 0.30",l=null,k="0.98 0.98 0.98",j="0.12 0.16 0.22",i="0.99 0.95 0.97",h="1.00 0.95 0.95",g=A.a([],x.C)
for(w=d.length,v=x.R,u=0;u<d.length;d.length===w||(0,A.I)(d),++u){t=d[u]
s=new C.aho("0.86 0.15 0.47",m,A.a([],v))
s.Dk(0,"TABELAS COMPARATIVAS, CODIGO PENAL, ART. "+t.a,10,!0,m,l,0,92)
s.Dk(0,t.b,20,!0,m,l,6,46)
s.kx(0,"Texto da lei",11,!0,m,k,14)
s.kx(0,t.c,11,!1,j,k,4)
r=t.d
q=t.e
s.kx(0,r+"  x  "+q,12,!0,m,i,16)
for(p=t.f,r+=": ",q+=": ",o=0;o<5;++o){n=p[o]
s.kx(0,n.a.toUpperCase(),11,!0,m,i,12)
s.kx(0,r+n.b,11,!1,j,l,4)
s.kx(0,q+n.c,11,!1,j,"1.00 0.98 0.92",4)}s.kx(0,"Conclusao da comparacao",12,!0,m,i,16)
s.kx(0,t.r,11,!1,j,i,4)
s.kx(0,"Pegadinhas de prova",11,!0,"0.60 0.11 0.11",h,16)
for(r=t.w,o=0;o<3;++o)s.kx(0,"- "+r[o],11,!1,j,h,4)
s.kx(0,"Frase para guardar: "+t.x,11,!0,m,i,14)
s.Dk(0,"Estudos Juridicos, Resumos Tabelas Comparativas",9,!1,"0.42 0.45 0.50",l,18,100)
g.push(s)}return C.ea1(g)},
ea1(b3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1="1 1 1 rg 0 0 595 842 re f\n",b2=A.a([],x.bl)
for(w=b3.length,v=x.R,u=0;u<b3.length;b3.length===w||(0,A.I)(b3),++u){t=b3[u]
s=A.a([],v)
for(r=t.c,q=r.length,p=t.a,o=t.b,n=744,m=0;m<r.length;r.length===q||(0,A.I)(r),++m){l=r[m].a
if(n-(l[1]*1.45+l[5])<52&&s.length!==0){b2.push(new A.aG(s,p,o))
s=A.a([],v)
n=744}k=l[5]
j=l[1]
n-=k+j
s.push(new A.p1([l[0],j,l[2],l[3],l[4],n]))
n-=l[1]*0.45}if(s.length!==0)b2.push(new A.aG(s,p,o))}if(b2.length===0)b2.push(new A.aG(A.a([],v),"0.03 0.57 0.70","0.08 0.37 0.45"))
i=A.a([],x.s)
w=x.X
v=A.a([],w)
for(h=0;h<b2.length;++h)v.push(5+h*2)
i.push("<< /Type /Catalog /Pages 2 0 R >>")
i.push("<< /Type /Pages /Kids ["+new A.aa(v,new C.dBt(),x.D).a3(0," ")+"] /Count "+b2.length+" >>")
i.push(y.E)
i.push(y.d)
for(h=0;h<b2.length;){g=v[h]
f=b2[h]
e=f.a
i.push(y.s+(g+1)+" 0 R >>")
d=new A.es("")
d.a=b1
r=b1+(f.b+" rg 0 800 595 42 re f\n")
d.a=r
d.a=r+(f.c+" rg 0 796 595 4 re f\n")
for(r=e.length,u=0;u<e.length;e.length===r||(0,A.I)(e),++u){q=e[u].a
a0=q[0]
a1=q[1]
a2=q[2]
a3=q[3]
a4=q[4]
a5=q[5]
if(a0.length===0)continue
if(a4!=null){q=a4+" rg 40 "+B.l.aS(a5-4,1)+" 515 "+B.l.aS(a1*1.45,1)+" re f\n"
d.a+=q}q=a2?"F2":"F1"
p=B.l.aS(a5,1)
o=C.e9N(a0)
o=A.a6(o,"\\","\\\\")
o=A.a6(o,"(","\\(")
q="BT /"+q+" "+a1+" Tf "+a3+" rg 48 "+p+" Td ("+A.a6(o,")","\\)")+") Tj ET\n"
d.a+=q}++h
r=d.a+=y.x+h+" de "+b2.length+") Tj ET\n"
i.push("<< /Length "+B.fv.bF(r.charCodeAt(0)==0?r:r).length+" >>\nstream\n"+d.n(0)+"endstream")}a6=new A.Cc($.x8())
a7=new C.dBu(a6)
a7.$1("%PDF-1.4\n")
a8=A.a([],w)
for(h=0;h<i.length;h=a9){a8.push(a6.gD(0))
a9=h+1
a7.$1(""+a9+" 0 obj\n"+i[h]+"\nendobj\n")}b0=a6.gD(0)
a7.$1("xref\n0 "+(i.length+1)+"\n")
a7.$1("0000000000 65535 f \n")
for(w=a8.length,u=0;u<a8.length;a8.length===w||(0,A.I)(a8),++u)a7.$1(B.b.aN(B.m.n(a8[u]),10,"0")+" 00000 n \n")
a7.$1("trailer\n<< /Size "+(i.length+1)+" /Root 1 0 R >>\nstartxref\n"+b0+"\n%%EOF\n")
return a6.pS()},
Hg:function Hg(d,e,f,g,h,i,j,k,l,m){var _=this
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
jL:function jL(d,e,f){this.a=d
this.b=e
this.c=f},
Hc:function Hc(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
aCk:function aCk(d){this.a=d},
bCX:function bCX(d){this.a=d},
bCW:function bCW(d){this.a=d},
bCV:function bCV(d){this.a=d},
aCf:function aCf(d){this.a=d},
bCJ:function bCJ(d){this.a=d},
bCI:function bCI(d){this.a=d},
bCH:function bCH(d){this.a=d},
aSa:function aSa(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
cA5:function cA5(d,e){this.a=d
this.b=e},
Ww:function Ww(d,e){this.c=d
this.a=e},
bfk:function bfk(d,e){this.a=d
this.b=e},
Wv:function Wv(d,e){this.c=d
this.a=e},
bff:function bff(d,e){this.a=d
this.b=e},
bfe:function bfe(){},
aL8:function aL8(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.Q=m
_.as=n
_.at=o
_.a=p},
ca8:function ca8(d){this.a=d},
aho:function aho(d,e,f){this.a=d
this.b=e
this.c=f},
dIq:function dIq(d){this.a=d},
dBt:function dBt(){},
dBu:function dBu(d){this.a=d},
dZG(d,e,f,g){return new C.asE(g,e,f,d,null)},
asE:function asE(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.r=g
_.a=h},
b4u:function b4u(){},
b4v:function b4v(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b4t:function b4t(d){this.a=d}},D,AF,AG,A4,AH,AI,AJ,Q,AK,Ad,Ae,AL,AM,AN,AO,AP,A5,Af,AQ,AR,A6,AS,AT,Ag,AU,AV,AW,AX,AY,AZ,G,B_,B0,B1,F,A7,B2,A8,R,Ah,B3,B4,B5,B6,B7,B8,A9,Aa,B9,Ab,X,Ai,Aj,I,Ba,S,N,Y,Bb,E,K,Bc,Ak,Al,M,Bd,Be,Z,Bf,O,Bg,Am,An,Ao,Bh,Bi,Bj,Bk,Bl,T,Bm,A_,Bn,Bo,Bp,Bq,Br,Bs,U,Bt,A0,Ap,Bu,Aq,Bv,Bw,Bx,A1,V,By,Bz
J=c[1]
A=c[0]
B=c[2]
L=c[242]
Ar=c[887]
As=c[810]
W=c[491]
At=c[920]
Au=c[419]
Av=c[599]
A2=c[273]
Aw=c[778]
Ax=c[674]
Ay=c[510]
Az=c[515]
AA=c[179]
AB=c[471]
Ac=c[197]
H=c[206]
P=c[464]
AC=c[485]
AD=c[382]
AE=c[768]
A3=c[373]
C=a.updateHolder(c[30],C)
D=c[964]
AF=c[520]
AG=c[448]
A4=c[163]
AH=c[623]
AI=c[300]
AJ=c[770]
Q=c[409]
AK=c[635]
Ad=c[145]
Ae=c[960]
AL=c[625]
AM=c[198]
AN=c[212]
AO=c[395]
AP=c[443]
A5=c[615]
Af=c[189]
AQ=c[876]
AR=c[605]
A6=c[387]
AS=c[239]
AT=c[414]
Ag=c[359]
AU=c[325]
AV=c[384]
AW=c[335]
AX=c[509]
AY=c[415]
AZ=c[426]
G=c[246]
B_=c[176]
B0=c[463]
B1=c[127]
F=c[645]
A7=c[238]
B2=c[632]
A8=c[730]
R=c[487]
Ah=c[600]
B3=c[413]
B4=c[441]
B5=c[579]
B6=c[408]
B7=c[279]
B8=c[196]
A9=c[966]
Aa=c[393]
B9=c[718]
Ab=c[340]
X=c[358]
Ai=c[725]
Aj=c[806]
I=c[863]
Ba=c[475]
S=c[431]
N=c[186]
Y=c[438]
Bb=c[155]
E=c[132]
K=c[807]
Bc=c[234]
Ak=c[150]
Al=c[803]
M=c[180]
Bd=c[804]
Be=c[476]
Z=c[178]
Bf=c[477]
O=c[809]
Bg=c[410]
Am=c[534]
An=c[321]
Ao=c[499]
Bh=c[141]
Bi=c[543]
Bj=c[221]
Bk=c[346]
Bl=c[508]
T=c[231]
Bm=c[244]
A_=c[208]
Bn=c[213]
Bo=c[223]
Bp=c[872]
Bq=c[817]
Br=c[444]
Bs=c[447]
U=c[260]
Bt=c[407]
A0=c[644]
Ap=c[451]
Bu=c[949]
Aq=c[965]
Bv=c[222]
Bw=c[376]
Bx=c[450]
A1=c[658]
V=c[449]
By=c[429]
Bz=c[442]
C.Ts.prototype={
K(){return new C.aTT(new A.ci(B.aS,$.aD()))},
bWQ(d,e,f){return this.x.$3(d,e,f)},
gaq(){return this.d}}
C.aTT.prototype={
p(){var w=this.d
w.a1$=$.aD()
w.Y$=0
this.a5()},
A(d){var w,v,u,t,s=this,r=null,q=A.ab(d,B.T,x.w).w.a.a>=1024?32:16,p=s.a,o=p.c,n=x.O,m=x.p
p=A.f_(r,B.L,r,r,r,r,B.nA,A.fc(new A.z("resumos-atalho-voltar-"+o,n),new C.cJg(d)),64,r,A.M(A.a([A.al(p.f,p.r,r,r,r,24),B.ad,A.Z(A.d(p.d,r,1,B.y,r,r,AD.Iz,r,r,r),1)],m),B.j,r,B.d,B.e,0,r,r),r)
w=A.a([A.d(s.a.e,r,r,r,r,r,AO.IF,r,r,r),B.K],m)
v=s.a
if(v.w){u=v.d
t=v.r
B.c.v(w,A.a([Ac.vv(new A.z("resumos-atalho-busca-"+v.c,n),r,s.d,t,"Buscar em "+u,r,new C.cJh(s),r),B.K],m))}w.push(s.a.bWQ(d,s.e,new C.cJi(s)))
return A.by(p,B.L,A.bn(!0,r,w,r,r,new A.O(q,12,q,110),r,r,B.B,!1),r,r,new A.z("tela-atalho-resumos-"+o,n))}}
C.FY.prototype={
A(d){var w=null,v=this.c
return A.bA(w,w,w,new A.fp(!0,A.dk(new C.bY4(C.aYY(v))),w),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,!0,w,w,w,"Capa de "+v,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,B.a7,w)}}
C.aLp.prototype={
aL(d,e){var w,v,u,t,s,r,q,p,o
$.aH()
w=A.b3()
w.r=B.f.j(0.13).gB(0)
w.c=1
for(v=e.a,u=e.b,t=u*0.12,s=u*0.88,r=1;r<=3;++r){q=v*r/4
d.bM(new A.v(q,t),new A.v(q,s),w)}t=v*0.82
s=$.aH()
p=A.b3()
p.r=B.f.j(0.1).gB(0)
d.b0(new A.v(t,u*0.16),v*0.34,p)
o=new A.bV(s.r,B.an,null,null,A.a([],x.v))
o.L(new A.cQ(-v*0.2,u))
o.L(new A.bk(v*0.55,0))
o.L(new A.bk(t,0))
o.L(new A.bk(v*0.08,u))
o.L(new A.dP())
t=A.b3()
t.r=B.f.j(0.07).gB(0)
d.bv(o,t)
u-=3
t=A.b3()
t.r=A.aI(this.b,B.f,0.35).gB(0)
d.di(new A.af(0,u,0+v,u+3),t)},
cJ(d){return!d.b.u(0,this.b)}}
C.a0E.prototype={
A(d){var w=null,v=A.ab(d,B.T,x.w).w.a.a,u=A.p(20),t=v<420?v-96:340
return A7.nC(w,B.x,new A.ac(t,w,A.x(A.a([Ai.KA,B.K,A.d(this.c.gaq(),w,3,B.y,w,w,AT.e2,B.I,w,w),B.ah,D.ees],x.p),B.j,w,B.d,B.E,0,B.i),w),D.fdc,new A.bh(u,B.A),w)}}
C.a0F.prototype={
A(d){var w=null,v=A.p(20),u=A.d('O texto de "'+this.c.gaq()+'" n\xe3o chegou agora. Confira a conex\xe3o e tente de novo.',w,w,w,w,w,AJ.IJ,w,w,w)
return A7.nC(A.a([A.dr(AR.AO,w,w,w,new C.c2u(d),w,w),A.cp(B.cP,D.fag,new C.c2v(d),A.bP(B.aj,w,w,w,w,w,w,w,w,w,w,w,w,w))],x.p),B.x,u,D.fb0,new A.bh(v,B.A),D.egJ)}}
C.SB.prototype={
K(){return new C.ahr(D.abG)},
h7(){return this.f.$0()}}
C.ahr.prototype={
a2(){this.a7()
this.RM()},
RM(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o
var $async$RM=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:r.l(new C.cdJ(r))
t=4
w=7
return A.b(r.a.h7(),$async$RM)
case 7:q=e
if(r.c==null){w=1
break}r.l(new C.cdK(r,q))
t=2
w=6
break
case 4:t=3
o=s.pop()
if(r.c==null){w=1
break}r.l(new C.cdL(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$RM,v)},
A(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null
if(l.e||l.f||J.bE(l.d)){w=A.ab(d,B.T,x.w).w
if(l.e)v=AC.a0O
else{v=x.p
u=A.a([A.d(l.f?"N\xe3o foi poss\xedvel carregar os subtemas agora.":"Nenhum subtema.",k,k,k,k,k,B.eP,B.I,k,k)],v)
if(l.f)B.c.v(u,A.a([B.a6,A.fr(B.cP,k,l.gbKG(),k)],v))
v=A.x(u,B.j,k,B.d,B.E,0,B.i)}return A.r(k,new A.B(K.MR,v,k),B.h,k,new A.az(0,1/0,0,w.a.b*0.88),D.aJD,k,k,k,k,k,k,k,k)}w=l.a
v=C.nw(w.e)
w=w.d
u=A.a([],x.n)
for(t=J.aj(l.d),s=x.s,r=x.e;t.t();){q=t.gC(t)
p=q.a
o=q.b
n=q.c
q=q.d
m=q==null
p=new A.aa(A.a([p,o,n,m?"":q],s),A.ebS(),r).a3(0,"|")
if(m||q.length===0)q=n
o=l.a
u.push(new A4.kR(p,q,o.c+" \xb7 "+C.CD(o.e),!0))}return new A4.vL(w,"resumo_"+v,u,new C.cdN(l,d),k)}}
C.LK.prototype={
R(){return"_MetodoResumo."+this.b}}
C.l7.prototype={
aE(){return A.a5(["area",this.a,"total",this.b],x.N,x.z)}}
C.aan.prototype={}
C.arQ.prototype={}
C.b8d.prototype={
gpT(){var w=this,v=!1
if(w.a.length===0)if(w.b.length===0)if(w.c.length===0){v=w.d
v=v==null||v.length===0}return v}}
C.J1.prototype={
gaq(){return this.a}}
C.bdL.prototype={
gpT(){var w=this,v=!1
if(w.a.length===0)if(w.b.length===0)if(w.c.length===0)if(w.d.length===0){v=w.e
v=v==null||v.length===0}return v}}
C.Xu.prototype={}
C.I7.prototype={
n(d){return this.a},
$ibv:1}
C.a8R.prototype={
K(){return new C.aic(D.B8,D.d5n)}}
C.aic.prototype={
ga3a(){var w=this.at
return w==null?this.at=!1:w},
a2(){var w,v=this
v.a7()
switch(v.a.w){case"cornell":w=D.tf
break
case"feynman":w=D.tg
break
case"sq3r":w=D.azB
break
case"comparativas":w=D.azC
break
case"fluxograma":w=D.azD
break
default:w=D.B8
break}v.d=w
v.v0()
v.v1()},
I4(d){return this.bzX(d)},
bzX(d){var w=0,v=A.l(x.E),u,t=2,s=[],r,q,p,o,n
var $async$I4=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bj(),$async$I4)
case 7:r=f
q=A.bg(J.w(r.a,d))
if(q==null||q.length===0){p=A.a([],x.t)
u=p
w=1
break}p=J.dx(x.j.a(B.R.bu(0,q,null)),x.P)
u=p
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
p=A.a([],x.t)
u=p
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$I4,v)},
v0(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$v0=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(r.I4("resumos:favoritos"),$async$v0)
case 3:j=e
w=4
return A.b(A_.GJ("resumos"),$async$v0)
case 4:i=e
f=J
w=5
return A.b(M.qZ("resumo_"+C.nw(r.d.b)),$async$v0)
case 5:h=f.w(e,C.Cx(r.a.c))
if(r.c==null){w=1
break}r.l(new C.chk(r,h,j,i))
m=r.a
if(m.x)M.j7("resumo_"+C.nw(r.d.b),C.Cx(m.c),!0,null,null,null)
w=6
return A.b(r.I4("resumos:recentes"),$async$v0)
case 6:l=e
J.a3Z(l,new C.chl(r))
q=l
m=r.a.c
J.Un(q,0,A.a5(["id",m.a,"area",m.b,"tema",m.c,"subtema",m.d,"metodo",C.nw(r.d.b),"ts",Date.now()],x.N,x.z))
t=8
w=11
return A.b(A.bj(),$async$v0)
case 11:p=e
w=12
return A.b(p.aP("String","resumos:recentes",B.R.bh(J.od(q,500).bo(0),null)),$async$v0)
case 12:t=2
w=10
break
case 8:t=7
g=s.pop()
o=A.a0(g)
n=A.ak(g)
w=10
break
case 7:w=2
break
case 10:Bo.zu("resumos",r.a.c.a,0)
m=r.a.c
A_.Ug(m.gaq(),1,"resumos",m.b,1)
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$v0,v)},
CN(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$CN=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:j=!r.r
if(r.c!=null)r.l(new C.ch8(r,j))
w=3
return A.b(M.j7("resumo_"+C.nw(r.d.b),C.Cx(r.a.c),!1,null,j,null),$async$CN)
case 3:if(r.d!==D.B8){w=1
break}w=4
return A.b(r.I4("resumos:favoritos"),$async$CN)
case 4:m=e
J.a3Z(m,new C.ch9(r))
q=m
if(j){l=r.a.c
J.Un(q,0,A.a5(["id",l.a,"area",l.b,"tema",l.c,"subtema",l.d,"ts",Date.now()],x.N,x.z))}t=6
w=9
return A.b(A.bj(),$async$CN)
case 9:p=e
w=10
return A.b(p.aP("String","resumos:favoritos",B.R.bh(q,null)),$async$CN)
case 10:t=2
w=8
break
case 6:t=5
i=s.pop()
o=A.a0(i)
n=A.ak(i)
w=8
break
case 5:w=2
break
case 8:Bn.My("resumos",r.a.c.a,j)
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$CN,v)},
YN(){var w=0,v=A.l(x.H),u=this,t,s,r,q
var $async$YN=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:q=!u.ga3a()
if(u.c!=null)u.l(new C.ch7(u,q))
t=C.nw(u.d.b)
s=C.Cx(u.a.c)
r=q?100:0
w=2
return A.b(M.j7("resumo_"+t,s,!1,q,null,r),$async$YN)
case 2:return A.j(null,v)}})
return A.k($async$YN,v)},
a4f(d){return this.bQP(d)},
bQP(d){var w=0,v=A.l(x.H),u,t=this,s,r
var $async$a4f=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:if(d===t.d){w=1
break}t.l(new C.chA(t,d))
r=J
w=3
return A.b(M.qZ("resumo_"+C.nw(t.d.b)),$async$a4f)
case 3:s=r.w(f,C.Cx(t.a.c))
M.j7("resumo_"+C.nw(t.d.b),C.Cx(t.a.c),!0,null,null,null)
if(t.c==null||t.d!==d){w=1
break}t.l(new C.chB(t,s))
case 1:return A.j(u,v)}})
return A.k($async$a4f,v)},
v1(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$v1=A.h(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bj(),$async$v1)
case 7:q=a5
d=r.a.c
p=A.bg(J.w(q.a,"metodologias_"+d.a))
if(p!=null&&p.length!==0){o=J.dx(x.j.a(B.R.bu(0,p,null)),x.P)
n=C.e2g(o)
if(r.c!=null)d=n.a!=null||n.b!=null
else d=!1
if(d)r.l(new C.chm(r,n))}t=2
w=6
break
case 4:t=3
a1=s.pop()
m=A.a0(a1)
l=A.ak(a1)
w=6
break
case 3:w=2
break
case 6:t=9
d=r.a
w=12
return A.b(C.dG_(d.c.a),$async$v1)
case 12:k=a5
if(r.c==null){w=1
break}r.l(new C.chn(r,k))
j=A.a([],x.t)
if(k.a!=null){d=k.a
d.toString
J.be(j,A.a5(["metodo","cornell","conteudo",r.azj(d)],x.N,x.z))}if(k.b!=null){d=k.b
d.toString
J.be(j,A.a5(["metodo","feynman","conteudo",r.aB8(d)],x.N,x.z))}i=j
w=J.aq(i)!==0?13:14
break
case 13:t=16
w=19
return A.b(A.bj(),$async$v1)
case 19:h=a5
w=20
return A.b(h.aP("String","metodologias_"+r.a.c.a,B.R.bh(i,null)),$async$v1)
case 20:t=9
w=18
break
case 16:t=15
a2=s.pop()
g=A.a0(a2)
f=A.ak(a2)
w=18
break
case 15:w=9
break
case 18:case 14:e=r.a.w
if(!(J.A(e,"cornell")&&k.a==null))j=J.A(e,"feynman")&&k.b==null
else j=!0
w=j?21:22
break
case 21:w=23
return A.b(r.C6(J.A(e,"cornell")?D.tf:D.tg),$async$v1)
case 23:case 22:r.a.toString
t=2
w=11
break
case 9:t=8
a3=s.pop()
if(r.c==null){w=1
break}r.l(new C.cho(r))
w=11
break
case 8:w=2
break
case 11:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$v1,v)},
C6(d){return this.bqV(d)},
bqV(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e
var $async$C6=A.h(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:g=d===D.tf
if(!g&&d!==D.tg||q.z!=null){w=1
break}p=g?"cornell":"feynman"
q.l(new C.chs(q,d))
t=4
g=q.a
w=7
return A.b(C.aqE(g.c,p),$async$C6)
case 7:o=a1
if(q.c==null){r=[1]
w=5
break}q.l(new C.cht(q,d,o))
t=9
w=12
return A.b(A.bj(),$async$C6)
case 12:n=a1
m=A.a([],x.t)
g=q.as.a
if(g!=null)J.be(m,A.a5(["metodo","cornell","conteudo",q.azj(g)],x.N,x.z))
g=q.as.b
if(g!=null)J.be(m,A.a5(["metodo","feynman","conteudo",q.aB8(g)],x.N,x.z))
l=m
w=13
return A.b(n.aP("String","metodologias_"+q.a.c.a,B.R.bh(l,null)),$async$C6)
case 13:t=4
w=11
break
case 9:t=8
f=s.pop()
k=A.a0(f)
j=A.ak(f)
w=11
break
case 8:w=4
break
case 11:r.push(6)
w=5
break
case 4:t=3
e=s.pop()
i=A.a0(e)
if(q.c==null){r=[1]
w=5
break}q.l(new C.chu(q,i))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.l(new C.chv(q))
w=r.pop()
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$C6,v)},
azj(d){var w,v,u,t,s,r,q=x.o,p=A.a([],q)
for(w=d.b,v=w.length,u=x.N,t=0;t<w.length;w.length===v||(0,A.I)(w),++t){s=w[t]
p.push(A.a5(["pergunta",s.a,"resposta",s.b],u,u))}q=A.a([],q)
for(w=d.c,v=w.length,t=0;t<w.length;w.length===v||(0,A.I)(w),++t){r=w[t]
q.push(A.a5(["topico",r.a,"conteudo",r.b],u,u))}return A.a5(["palavras_chave",d.a,"perguntas",p,"anotacoes",q,"resumo_geral",d.d],u,x.z)},
aB8(d){var w,v,u,t,s,r,q=x.o,p=A.a([],q)
for(w=d.c,v=w.length,u=x.N,t=0;t<w.length;w.length===v||(0,A.I)(w),++t){s=w[t]
p.push(A.a5(["ponto",s.a,"explicacao",s.b],u,u))}q=A.a([],q)
for(w=d.d,v=w.length,t=0;t<w.length;w.length===v||(0,A.I)(w),++t){r=w[t]
q.push(A.a5(["analogia",r.a,"relacao",r.b],u,u))}return A.a5(["conceito",d.a,"explicacao_simples",d.b,"lacunas",p,"analogias",q,"revisao_final",d.e],u,x.z)},
aLi(){var w,v,u,t,s,r,q,p,o,n,m=this,l=m.a.c,k=l.b+" \xb7 "+l.c+"\n"+l.gaq()+"\n\n",j=m.d
if(j===D.tf&&m.as.a!=null){j=m.as.a
j.toString
w=x.s
v=A.a(["Palavras-chave"],w)
B.c.v(v,j.a)
v.push("")
v.push("Perguntas de revis\xe3o")
for(u=j.b,t=u.length,s=0;s<u.length;u.length===t||(0,A.I)(u),++s){r=u[s]
v.push(r.a)
q=r.b
if(q.length!==0)v.push(q)}B.c.v(v,A.a(["","Anota\xe7\xf5es"],w))
for(u=j.c,t=u.length,s=0;s<u.length;u.length===t||(0,A.I)(u),++s){p=u[s]
B.c.v(v,A.a([p.a,p.b,""],w))}j=j.d
if(j!=null)B.c.v(v,A.a(["Resumo-s\xedntese",j],w))
return k+B.c.a3(v,"\n")}if(j===D.tg&&m.as.b!=null){o=m.as.b
j=x.s
w=A.a(["1. Conceito",o.a,"","2. Explica\xe7\xe3o simples",o.b,"","3. Lacunas"],j)
for(v=o.c,u=v.length,s=0;s<v.length;v.length===u||(0,A.I)(v),++s){n=v[s]
w.push(n.a+": "+n.b)}w.push("")
w.push("4. Analogias")
for(v=o.d,u=v.length,s=0;s<v.length;v.length===u||(0,A.I)(v),++s){p=v[s]
w.push(p.a+": "+p.b)}v=o.e
if(v!=null)B.c.v(w,A.a(["","Revis\xe3o final",v],j))
return k+B.c.a3(w,"\n")}j=new A.e2(A.a([l.f,l.r,l.w],x.m),x.y).a3(0,"\n\n")
w=A.R("<!--[\\s\\S]*?-->",!0,!1,!1,!1)
j=A.a6(j,w,"")
w=A.R("!\\[[^\\]]*\\]\\([^)]*\\)",!0,!1,!1,!1)
j=A.a6(j,w,"")
w=A.R(">\\s*\\[!(WARNING|NOTE|TIP|IMPORTANT)\\]",!1,!1,!1,!1)
j=A.a6(j,w,"")
w=A.R("[#*`>]",!0,!1,!1,!1)
return k+A.a6(j,w,"")},
a3b(){var w=0,v=A.l(x.H),u,t=this
var $async$a3b=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=3
return A.b(A.nL(new A.mu(t.aLi())),$async$a3b)
case 3:if(t.c==null){w=1
break}t.l(new C.chq(t))
A.fK(B.uh,new C.chr(t),x.H)
case 1:return A.j(u,v)}})
return A.k($async$a3b,v)},
A(d){var w,v,u,t,s,r,q,p=this,o=null,n=A.ab(d,B.T,x.w).w.a,m=n.a,l=m>=1024,k=p.a.c,j=m>=840?800:m,i=n.b
i=l?i:i*0.96
w=l?D.aHf:o
v=l?o:AU.i1
u=p.bKF(k)
m=m<380
t=m?16:20
m=m?16:20
s=x.p
r=A.a([A.d(k.b.toUpperCase(),o,o,o,o,o,D.e0h,o,o,o),B.aa,A.d(k.gaq(),o,o,o,o,o,D.dZy,o,o,o),B.K,D.xW,B.K,p.bMW()],s)
q=k.x
if(q!=null&&B.b.q(q).length!==0)B.c.v(r,A.a([B.a6,p.beL(k)],s))
r.push(B.K)
r.push(p.bKI(k))
return A.aX(!1,B.G,!0,o,A.r(o,A.x(A.a([u,A.Z(A.bn(!0,o,r,o,o,new A.O(t,20,m,96),o,o,B.B,!1),1),p.bee()],s),B.j,o,B.d,B.e,0,B.i),B.a1,o,o,new A.u(B.x,o,w,v,o,o,B.k),o,i,o,o,o,o,o,j),B.h,B.x,0,o,o,o,o,o,B.S)},
bKF(d){var w,v,u,t,s=null,r=this.a.r
r=A.aX(!1,B.G,!0,s,A.aA(!1,s,!0,D.dO2,B.b1,!0,s,s,s,s,s,s,s,s,s,s,s,r,s,s,s,s,s,s,s),B.h,B.x,0,s,s,B.b1,s,s,B.S)
w=x.p
v=A.Z(A.x(A.a([A.d(d.c,s,1,B.y,s,s,D.dVB,B.I,s,s),B.aD,A.d(d.b,s,1,B.y,s,s,B.dD,B.I,s,s)],w),B.j,s,B.d,B.e,0,B.i),1)
u=this.r
t=u?B.df:B.c3
return A.r(s,A.M(A.a([r,v,A.aX(!1,B.G,!0,s,A.aA(!1,s,!0,new A.ac(44,44,A.al(t,u?D.Lz:B.f,s,s,s,22),s),B.b1,!0,s,s,s,s,s,s,s,s,s,s,s,this.gbKD(),s,s,s,s,s,s,s),B.h,B.x,0,s,s,B.b1,s,s,B.S)],w),B.j,s,B.d,B.e,0,s,s),B.h,s,s,K.Kg,s,s,s,s,B.fr,s,s,s)},
beL(d){var w=$.cE()
return A.dm(w,new C.chi(w,"resumo:"+d.a,d),null,null)},
bMW(){var w,v,u,t,s,r,q,p,o,n=null,m=[D.dwS,D.dwT,D.dwU,D.dwW,D.dwX,D.dwV],l=A.p(999),k=A.ah(B.d3,1),j=A.a([],x.p)
for(w=x.O,v=0;v<6;++v){u={}
t=m[v]
u.a=null
s=u.a=t.a
r=this.d===s
q=r?B.aj:B.J
p=new A.ap(999,999)
o=new A.ap(999,999)
r=r?B.f:B.a2
j.push(new A.fZ(A.aA(!1,new A.ay(o,o,o,o),!0,new A.B(B.ut,A.d(t.b,n,1,n,n,n,new A.t(!0,r,n,n,n,n,13,B.q,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n),n),n,!0,n,n,n,n,new A.z("resumo-metodo-"+s.b,w),n,n,n,n,n,n,new C.chz(u,this),n,n,n,n,n,n,n),B.S,!1,0,q,n,n,n,n,!0,B.h,B.G,new A.ay(p,p,p,p),n))}return A.dJ(A.r(n,A.M(j,B.j,n,B.d,B.e,0,n,n),B.h,n,n,new A.u(B.x,n,k,l,n,n,B.k),n,n,n,n,B.fc,n,n,n),n,B.H,n,n,n,n,!1,B.F)},
bKI(d){var w,v,u=this
switch(u.d.a){case 1:if(u.x&&u.as.a==null)return u.axE("Cornell")
w=u.as.a
if(w==null)return u.aFo("Cornell")
return u.bSP(w)
case 2:if(u.x&&u.as.b==null)return u.axE("Feynman")
v=u.as.b
if(v==null)return u.aFo("Feynman")
return u.bSQ(v)
case 0:return u.bSO(d)
case 3:return u.bSW(d)
case 4:return u.bSN(d)
case 5:return u.bSR(d)}},
axE(d){var w=null
return new A.B(Az.uo,A.x(A.a([Ai.KA,B.a6,A.d("Carregando o m\xe9todo "+d+"...",w,w,w,w,w,Ah.mM,w,w,w)],x.p),B.j,w,B.d,B.e,0,B.i),w)},
aFo(d){var w,v,u,t=this,s=null,r=A.p(16),q=A.ah(D.aSw,1),p=x.p,o=A.a([A.d(d==="Cornell"?"O M\xe9todo Cornell organiza o conte\xfado em palavras-chave, perguntas de revis\xe3o e anota\xe7\xf5es.":"O M\xe9todo Feynman explica o conte\xfado em 4 passos, com linguagem simples e analogias.",s,s,s,s,s,D.e7f,B.I,s,s),B.z],p),n=t.Q
if(n!=null)B.c.v(o,A.a([B.aa,A.d(n,s,s,s,s,s,D.avJ,B.I,s,s)],p))
else if(t.y)o.push(A.d("N\xe3o foi poss\xedvel consultar o m\xe9todo "+d+" agora. Confira a conex\xe3o e tente de novo.",s,s,s,s,s,D.avJ,B.I,s,s))
o.push(B.a6)
n=t.z!=null?s:new C.chx(t,d)
w=A.bP(D.Lz,s,s,s,s,s,s,s,Bi.jM,s,new A.bh(A.p(999),B.A),s,s,s)
v=t.z!=null
u=v?B.lG:Ar.a3C
o.push(G.d_(u,new A.z("resumo-gerar-"+d.toLowerCase(),x.O),A.d(v?"Gerando\u2026":"Gerar com IA",s,s,s,s,s,B.c5,s,s,s),n,w))
if(t.y)B.c.v(o,A.a([B.a6,A.fr(B.cP,s,new C.chy(t),s)],p))
return A.r(s,A.x(o,B.j,s,B.d,B.e,0,B.i),B.h,s,s,new A.u(s,s,q,r,s,s,B.k),s,s,s,s,B.cb,s,s,s)},
bSO(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=d.r,k=d.w,j=x.as,i=A.G(new A.S(A.a([new A.aG("resumo","Resumo",d.f),new A.aG("exemplos","Exemplos",l),new A.aG("termos","Termos",k)],x.aR),new C.chE(),j),j.i("J.E"))
if(i.length===0)return D.deK
w=B.c.aO(i,new C.chF(n))?n.e:B.c.gN(i).a
j=B.c.h9(i,new C.chG(w)).c
j.toString
v=x.p
u=A.a([],v)
if(l!=null||k!=null){l=A.a([],v)
for(k=i.length,t=0;t<i.length;i.length===k||(0,A.I)(i),++t){s={}
r=i[t]
s.a=null
q=r.a
s.a=q
p=w===q
o=p?B.aj:B.J
p=p?B.f:B.a2
l.push(A.aA(!1,m,!0,A.r(m,A.d(r.b,m,m,m,m,m,new A.t(!0,p,m,m,m,m,14,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m,m),B.h,m,m,new A.u(m,m,new A.bq(B.A,B.A,new A.as(o,2,B.D,-1),B.A),m,m,m,B.k),m,m,m,m,B.ll,m,m,m),m,!0,m,m,m,m,m,m,m,m,m,m,m,new C.chH(s,n),m,m,m,m,m,m,m))}B.c.v(u,A.a([A.M(l,B.j,m,B.d,B.e,0,m,m),D.xW,B.K],v))}u.push(new C.aED(j,n.f,m))
return A.x(u,B.n,m,B.d,B.e,0,B.i)},
bSP(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.c
h.toString
h=A.ab(h,B.T,x.w).w
w=A.d("Palavras-chave".toUpperCase(),i,i,i,i,i,D.AI,i,i,i)
v=x.p
u=A.a([],v)
for(t=d.a,s=t.length,r=0;r<t.length;t.length===s||(0,A.I)(t),++r){q=t[r]
p=B.aj.j(0.12)
o=new A.ap(999,999)
n=j.f
u.push(A.r(i,A.d(q,i,i,i,i,i,new A.t(!0,W.e4,i,i,i,i,13*n,B.q,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i),i,i,i),B.h,i,i,new A.u(p,i,i,new A.ay(o,o,o,o),i,i,B.k),i,i,i,i,B.fL,i,i,i))}w=A.a([new A.B(B.ce,w,i),A.cs(B.az,u,B.aM,i,8,8),B.bq,new A.B(B.ce,A.d("Perguntas de revis\xe3o".toUpperCase(),i,i,i,i,i,D.AI,i,i,i),i)],v)
for(u=d.b,t=u.length,r=0;r<u.length;u.length===t||(0,A.I)(u),++r)B.c.v(w,A.a([new C.aje(u[r],j.f,i),B.M],v))
m=A.x(w,B.n,i,B.d,B.e,0,B.i)
w=A.a([new A.B(B.ce,A.d("Anota\xe7\xf5es".toUpperCase(),i,i,i,i,i,D.AI,i,i,i),i)],v)
for(u=d.c,t=u.length,r=0;r<u.length;u.length===t||(0,A.I)(u),++r){l=u[r]
s=14*j.f
p=A.d(l.a,i,i,i,i,i,new A.t(!0,B.f,i,i,i,i,s,B.q,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i),i,i,i)
B.c.v(w,A.a([p,B.aa,A.d(l.b,i,i,i,i,i,new A.t(!0,B.n3,i,i,i,i,s,i,i,i,i,i,1.6,i,i,i,i,i,i,i,i,i,i,i,i,i),i,i,i),B.K],v))}k=A.x(w,B.n,i,B.d,B.e,0,B.i)
w=A.p(16)
u=A.ah(B.d3,1)
t=A.a([],v)
if(h.a.a>=768)t.push(new A.qA(A.M(A.a([A.Z(new A.B(B.ac,m,i),36),D.feV,A.Z(new A.B(B.ac,k,i),64)],v),B.av,i,B.d,B.e,0,i,i),i))
else B.c.v(t,A.a([new A.B(B.ac,m,i),D.xW,new A.B(B.ac,k,i)],v))
h=d.d
if(h!=null)B.c.v(t,A.a([D.xW,new A.B(B.ac,A.x(A.a([new A.B(B.ce,A.d("Resumo-s\xedntese".toUpperCase(),i,i,i,i,i,D.AI,i,i,i),i),A.d(h,i,i,i,i,i,A.ae(i,i,B.ey,i,i,i,i,i,i,i,i,14*j.f,i,i,i,i,1.6,!0,i,i,i,i,i,i,i,i),i,i,i)],v),B.n,i,B.d,B.e,0,B.i),i)],v))
return A.r(i,A.x(t,B.j,i,B.d,B.e,0,B.i),B.a1,i,i,new A.u(i,i,u,w,i,i,B.k),i,i,i,i,i,i,i,i)},
bSQ(d){var w,v,u=null,t=new C.chI(),s=new C.chK(this),r=new C.chJ(this),q=x.p
r=A.a([t.$3(1,"Conceito",s.$1(d.a)),t.$3(2,"Explica\xe7\xe3o simples",s.$1(d.b)),t.$3(3,"Lacunas",r.$1(d.c)),t.$3(4,"Analogias",r.$1(d.d))],q)
t=d.e
if(t!=null){w=A.p(16)
v=A.ah(B.d3,1)
r.push(A.r(u,A.x(A.a([new A.B(B.ce,A.d("Revis\xe3o final".toUpperCase(),u,u,u,u,u,D.AI,u,u,u),u),s.$1(t)],q),B.n,u,B.d,B.e,0,B.i),B.h,u,u,new A.u(u,u,v,w,u,u,B.k),u,u,u,u,B.ac,u,u,1/0))}return A.x(r,B.j,u,B.d,B.e,0,B.i)},
ady(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=new C.chf(),j=A.a([],x.bJ),i=new C.chg(j),h=new A.e2(A.a([d.f,d.r,d.w],x.m),x.y).a3(0,"\n\n"),g=A.R("<!--[\\s\\S]*?-->",!0,!1,!1,!1)
for(h=A.a6(h,g,"").split("\n"),g=h.length,w=d.d,v=w!=null,u=d.c,t=0;t<g;++t){s=B.b.q(h[t])
if(s.length===0||B.b.O(s,"|"))continue
r=A.R("^#{1,6}\\s+(.*)$",!0,!1,!1,!1).br(s)
if(r!=null){q=r.b[1]
q.toString
i.$1(k.$1(q))
continue}p=A.R("^([-*+]|\\d+[.)])\\s+(.*)$",!0,!1,!1,!1).br(s)
q=p==null
o=q?null:p.b[2]
n=k.$1(o==null?s:o)
if(n.length===0)continue
if(j.length===0)i.$1(!v||w.length===0?u:w)
m=B.c.gam(j).b
o=m.a
if(o.length!==0){o+=!q?"\n\u2022 ":" "
m.a=o}m.a=(!q&&o.length===0?m.a=o+"\u2022 ":o)+n}h=x.L
g=A.a([],h)
for(q=j.length,t=0;t<j.length;j.length===q||(0,A.I)(j),++t){o=j[t]
r=o.a
o=o.b.a
o=B.b.q(o.charCodeAt(0)==0?o:o)
if(o.length!==0){if(r.length===0)l=!v||w.length===0?u:w
else l=r
g.push(new A.Y(l,o))}}if(g.length!==0)return A.c3(g,0,A.cx(14,"count",x.S),x.aY).bo(0)
return A.a([new A.Y(d.gaq(),"Sem conte\xfado neste t\xf3pico.")],h)},
Om(d,e){var w=null,v=A.p(16),u=A.ah(B.d3,1),t=this.f
return A.r(w,A.x(A.a([A.d(d,w,w,w,w,w,A.ae(w,w,V.qn,w,w,w,w,w,w,w,w,15*t,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.M,e],x.p),B.n,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(B.x,w,u,v,w,w,B.k),w,w,w,B.ce,B.ac,w,w,1/0)},
akm(d){var w=null
return A.d(d,w,w,w,w,w,A.ae(w,w,B.ey,w,w,w,w,w,w,w,w,14*this.f,w,w,w,w,1.6,!0,w,w,w,w,w,w,w,w),w,w,w)},
bSW(d){var w,v,u,t,s,r,q=this,p=null,o=q.ady(d),n=q.Om("1 \xb7 Explore",q.akm("Passe os olhos pelos pontos do tema: "+new A.aa(o,new C.chL(),A.a3(o).i("aa<1,c>")).a3(0," \xb7 ")+".")),m=x.p,l=A.a([],m)
for(w=o.length,v=0;v<o.length;o.length===w||(0,A.I)(o),++v){u=o[v]
t=q.f
l.push(new A.B(Bl.kp,A.d("\u2022 O que \xe9 "+u.a+" e quando se aplica?",p,p,p,p,p,new A.t(!0,B.ey,p,p,p,p,14*t,p,p,p,p,p,1.6,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p),p))}l=q.Om("2 \xb7 Pergunte",A.x(l,B.n,p,B.d,B.e,0,B.i))
w=A.a([],m)
for(t=o.length,v=0;v<o.length;o.length===t||(0,A.I)(o),++v){u=o[v]
s=14*q.f
r=A.d(u.a,p,p,p,p,p,new A.t(!0,B.f,p,p,p,p,s,B.q,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p)
B.c.v(w,A.a([r,B.aa,A.d(u.b,p,p,p,p,p,new A.t(!0,B.ey,p,p,p,p,s,p,p,p,p,p,1.6,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p),B.a6],m))}return A.x(A.a([n,l,q.Om("3 \xb7 Leia",A.x(w,B.n,p,B.d,B.e,0,B.i)),q.Om("4 \xb7 Recite",q.akm("Feche o texto e explique "+d.gaq()+" em voz alta, com as suas palavras, sem olhar. Travou num ponto? \xc9 esse ponto que volta para a leitura.")),q.Om("5 \xb7 Revise",q.akm("Volte \xe0s perguntas do passo 2 e responda cada uma de cabe\xe7a. O que sair f\xe1cil est\xe1 fixado, o que travar entra na pr\xf3xima revis\xe3o."))],m),B.j,p,B.d,B.e,0,B.i)},
bSN(d){var w,v,u,t=null,s=this.ady(d),r=new C.chC(this),q=A.p(16),p=A.ah(B.d3,1),o=x.p,n=A.a([new N.k3(t,A.a([r.$2$cabecalho("CONCEITO",!0),r.$2$cabecalho("O ESSENCIAL",!0)],o))],x.T)
for(w=s.length,v=0;v<s.length;s.length===w||(0,A.I)(s),++v){u=s[v]
n.push(new N.k3(t,A.a([r.$1(u.a),r.$1(u.b)],o)))}return A.r(t,N.ZK(D.dRi,n,D.cZc,Y.uI,Y.rY),B.a1,t,t,new A.u(B.x,t,p,q,t,t,B.k),t,t,t,t,t,t,t,t)},
bSR(d){var w,v,u,t,s,r,q=null,p=this.ady(d),o=x.p,n=A.a([],o)
for(w=0;w<p.length;++w){v=new A.ap(16,16)
u=new A.as(B.aj,1.4,B.D,-1)
t=p[w]
s=this.f
r=A.d(t.a,q,q,q,q,q,new A.t(!0,V.qn,q,q,q,q,15*s,B.q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q)
v=A.a([A.r(q,A.x(A.a([r,B.M,A.d(t.b,q,q,q,q,q,new A.t(!0,B.ey,q,q,q,q,14*s,q,q,q,q,q,1.6,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q)],o),B.n,q,B.d,B.e,0,B.i),B.h,q,q,new A.u(B.x,q,new A.bq(u,u,u,u),new A.ay(v,v,v,v),q,q,B.k),q,q,q,q,B.ac,q,q,1/0)],o)
if(w<p.length-1)v.push(D.dfY)
B.c.v(n,v)}return A.x(n,B.j,q,B.d,B.e,0,B.i)},
bee(){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c
i.toString
w=A.ab(i,B.T,x.w).w.a.a<430
v=w?40:48
i=w?12:16
u=w?12:16
t=k.awK("A",13,new C.chc(k),v)
s=w?40:52
r=A.d(""+B.l.ac(k.f*100)+"%",j,j,j,j,j,AV.lL,B.I,j,j)
q=k.awK("A",18,new C.chd(k),v)
p=k.ga3a()?B.aj:B.x
o=w?10:12
o=A.bP(p,j,j,j,j,B.f,j,Au.nR,new A.O(o,0,o,0),j,new A.bh(A.p(999),B.A),j,j,B.Tu)
p=A.al(k.ga3a()?AY.em:B.d5,j,j,j,j,17)
p=G.d_(p,D.fbp,A.d(k.ga3a()?"Conclu\xeddo":"Concluir",j,j,j,j,j,j,j,j,j),k.gbbr(),o)
o=A.jr(v,v)
n=k.w
m=n?Ba.dp:B5.lp
l=x.p
return A.r(j,A.M(A.a([t,new A.ac(s,j,r,j),q,B.O,new A.bU(1,B.am,new A.bW(B.aB,j,j,A.de(B.aB,A.M(A.a([p,A.b5(j,o,j,j,A.al(m,n?AZ.kh:B.f,j,j,j,20),j,j,k.gbKH(),B.W,j,j,"Copiar",j),A.b5(j,A.jr(v,v),j,j,D.bt_,j,j,new C.che(k),B.W,j,j,"Enviar",j)],l),B.j,j,B.d,B.E,0,j,j),B.h,B.aN),j),j)],l),B.j,j,B.d,B.e,0,j,j),B.h,j,j,D.aKa,j,j,j,j,new A.O(i,10,u,14),j,j,j)},
awK(d,e,f,g){var w=null
return A.aX(!1,B.G,!0,A.p(8),A.aA(!1,A.p(8),!0,new A.ac(g,40,A.aR(A.d(d,w,w,w,w,w,A.ae(w,w,B.f,w,w,w,w,w,w,w,w,e,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w,w,w),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),B.h,B.x,0,w,w,w,w,w,B.S)}}
C.aje.prototype={
K(){return new C.aOB()}}
C.aOB.prototype={
A(d){var w=this,v=null,u=w.a.c,t=B.x.j(0.5),s=A.p(12),r=A.ah(B.d3,1),q=A.p(12),p=A.Z(A.d(u.a,v,v,v,v,v,A.ae(v,v,B.f,v,v,v,v,v,v,v,v,14*w.a.d,v,v,B.q,v,1.4,!0,v,v,v,v,v,v,v,v),v,v,v),1),o=x.p
o=A.a([A.aA(!1,q,!0,new A.B(B.bc,A.M(A.a([p,B.O,A.al(w.d?B2.qV:Bf.ln,B.a2,v,v,v,16)],o),B.n,v,B.d,B.e,0,v,v),v),v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.csS(w),v,v,v,v,v,v,v)],o)
if(w.d&&u.b.length!==0)o.push(new A.B(AK.a_C,new A.bW(B.a8,v,v,A.d(u.b,v,v,v,v,v,A.ae(v,v,B.a2,v,v,v,v,v,v,v,v,14*w.a.d,v,v,v,v,1.6,!0,v,v,v,v,v,v,v,v),v,v,v),v),v))
return A.r(v,A.xe(B.aT,A.x(o,B.j,v,B.d,B.e,0,B.i),B.v,B.aC,Aa.e5,v),B.h,v,v,new A.u(t,v,r,s,v,v,B.k),v,v,v,v,v,v,v,v)}}
C.aED.prototype={
CP(d,e){var w,v,u,t,s,r,q,p=A.a([],x.c0),o=new C.bRP(p)
for(w=A.R("(\\*\\*[^*]+\\*\\*|__[^_]+__|\\*[^*\\n]+\\*|_[^_\\n]+_|`[^`]+`|\\[[^\\]]+\\]\\([^)]*\\))",!0,!1,!1,!1).i_(0,d),w=new A.o4(w.a,w.b,w.c),v=x.a0,u=0;w.t();){t=w.d
s=(t==null?v.a(t):t).b
r=s.index
o.$2(B.b.Z(d,u,r),e)
q=s[0]
q.toString
if(B.b.O(q,"**")||B.b.O(q,"__"))o.$2(B.b.Z(q,2,q.length-2),e.pq(B.f,B.q))
else if(B.b.O(q,"`"))o.$2(B.b.Z(q,1,q.length-1),e.bYu(Ab.fH,"monospace"))
else if(B.b.O(q,"["))o.$2(B.b.Z(q,1,B.b.cb(q,"]")),e.Tw(Ab.fH,B.kV))
else o.$2(B.b.Z(q,1,q.length-1),e.bYv(B.b5,B.bx))
u=r+s[0].length}o.$2(B.b.az(d,u),e)
return p},
A(c5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=this,b6=null,b7="resumos-heading-",b8="^[-*+]\\s+",b9=b5.d,c0=A.ae(b6,b6,B.ey,b6,b6,b6,b6,b6,b6,b6,b6,15*b9,b6,b6,b6,b6,1.8,!0,b6,b6,b6,b6,b6,b6,b6,b6),c1=x.p,c2=A.a([],c1),c3=A.R("<!--[\\s\\S]*?-->",!0,!1,!1,!1),c4=A.a6(b5.c,c3,"").split("\n")
for(c3=x.O,w=x.s,v=x.e,u=v.i("at.E"),t=x.a4,s=x.T,r=0;q=c4.length,r<q;++r){p=c4[r]
o=B.b.q(p)
if(o.length===0){c2.push(B.M)
continue}n=A.R("^!\\[([^\\]]*)\\]\\(([^)]+)\\)$",!0,!1,!1,!1).br(o)
if(n!=null){c2.push(new A.B(B.oN,new A.pw(new C.bRR(A.ls(n.b[2]),n),b6),b6))
continue}if(B.b.O(o,"|")&&B.b.cK(o,"|")){m=A.a([],t)
while(r<q){l=B.b.q(c4[r])
if(!B.b.O(l,"|")||!B.b.cK(l,"|"))break
k=A.G(new A.aa(A.a(B.b.Z(l,1,l.length-1).split("|"),w),new C.bRS(),v),u)
if(!B.c.cG(k,new C.bRT()))m.push(k);++r}--r
if(m.length!==0){j=B.c.cg(m,0,new C.bRU())
q=Bb.bKn(B.d3)
i=A.a([],s)
for(h=0;h<m.length;++h){g=h===0
f=g?B.aj.j(0.16):B.J
e=A.a([],c1)
for(d=0;d<j;++d){a0=m[h]
a0=d<a0.length?a0[d]:""
a0=b5.CP(a0,g?c0.pq(B.f,B.q):c0)
e.push(new A.b4(D.aI7,new A.B(B.hn,A.eF(new A.bm(b6,a0,b6,B.a3,b6,b6,b6,b6,b6,b6,b6),b6,b6,b6,b6,b6),b6),b6))}i.push(new N.k3(new A.u(f,b6,b6,b6,b6,b6,B.k),e))}c2.push(new A.B(B.m6,new A.JI(B.F,!1,b6,b6,b6,N.ZK(q,i,b6,Ay.WR,Y.rY),B.H,b6,b6),b6))}continue}i=A.R("^(---+|\\*\\*\\*+|___+)$",!0,!1,!1,!1)
if(i.b.test(o)){c2.push(D.del)
continue}if(B.b.O(o,"#")){a1=A.R("^#{1,6}",!0,!1,!1,!1).br(o).b[0].length
q=A.R("^#{1,6}\\s*",!0,!1,!1,!1)
a2=B.b.q(A.a6(o,q,""))
if(c2.length!==0)if(J.A(B.c.gam(c2).a,new A.z(b7+a2,c3)))continue
switch(a1){case 1:q=21
break
case 2:q=19
break
case 3:q=17
break
default:q=15.5
break}i=a1===1?22:18
q=b5.CP(a2,new A.t(!0,B.f,b6,b6,b6,b6,q*b9,B.q,b6,b6,b6,b6,1.3,b6,b6,b6,b6,b6,b6,b6,b6,b6,b6,b6,b6,b6))
c2.push(new A.B(new A.O(0,i,0,7),A.eF(new A.bm(b6,q,b6,B.a3,b6,b6,b6,b6,b6,b6,b6),b6,b6,b6,b6,b6),new A.z(b7+a2,c3)))}else{i=A.R(b8,!0,!1,!1,!1)
if(!i.b.test(o)){i=A.R("^\\d+[.)]\\s+",!0,!1,!1,!1)
i=i.b.test(o)}else i=!0
if(i){a3=A.R("^(\\d+[.)])\\s+(.*)$",!0,!1,!1,!1).br(o)
a4=B.m.U(p.length-B.b.aWg(p).length,0,8)
q=a3==null
i=q?18:30
if(q)g=new A.B(By.un,A.r(b6,b6,B.h,b6,b6,D.aIo,b6,5,b6,b6,b6,b6,b6,5),b6)
else{g=a3.b[1]
g.toString
g=A.d(g,b6,b6,b6,b6,b6,c0.pq(B.aj,B.q),b6,b6,b6)}q=q?b6:a3.b[2]
if(q==null){q=A.R(b8,!0,!1,!1,!1)
q=A.h2(o,q,"",0)}q=b5.CP(q,c0)
c2.push(new A.B(new A.O(8+a4*2,0,0,5),new A.aU(B.F,B.d,B.e,B.n,b6,B.i,b6,0,A.a([new A.ac(i,b6,g,b6),new A.aO(1,B.P,A.eF(new A.bm(b6,q,b6,B.a3,b6,b6,b6,b6,b6,b6,b6),b6,b6,b6,b6,b6),b6)],c1),b6),b6))}else if(B.b.O(o,">")){i=A.R("^>\\s?",!0,!1,!1,!1)
a5=B.b.q(A.h2(o,i,"",0))
for(;;){a6=r+1
if(!(a6<q&&B.b.O(B.b.q(c4[a6]),">")))break
i=B.b.q(c4[a6])
g=A.R("^>\\s?",!0,!1,!1,!1)
a7=B.b.q(A.h2(i,g,"",0))
if(a7.length!==0)a5=a5.length===0?a7:a5+"\n"+a7
r=a6}a8=A.R("^\\[!(WARNING|NOTE|TIP|IMPORTANT)\\]\\s*",!1,!1,!1,!1).br(a5)
a9=a8!=null
if(a9){q=a8.b
a5=B.b.q(B.b.az(a5,q.index+q[0].length))}if(a5.length===0)continue
b0=a9?B.ai:B.aj
b1=B.c.aO(c2,new C.bRV())
if(a9)q=b1?new A.z("resumos-alerta-prova-"+c2.length,c3):D.ayJ
else q=b6
i=b0.j(a9?0.13:0.08)
g=new A.ap(10,10)
f=A.a([],c1)
if(a9)B.c.v(f,A.a([A.al(D.bp9,b0,b6,b6,b6,20),Aj.jW],c1))
e=b5.CP(a5,c0)
f.push(new A.aO(1,B.P,A.eF(new A.bm(b6,e,b6,B.a3,b6,b6,b6,b6,b6,b6,b6),b6,b6,b6,b6,b6),b6))
c2.push(A.r(b6,new A.aU(B.F,B.d,B.e,B.n,b6,B.i,b6,0,f,b6),B.h,b6,b6,new A.u(i,b6,new A.bq(B.A,B.A,B.A,new A.as(b0,4,B.D,-1)),new A.ay(g,g,g,g),b6,b6,B.k),b6,b6,q,Am.kr,B.ho,b6,b6,1/0))}else{b2=A.R("^([^:]{2,36}):\\s+(.+)$",!0,!1,!1,!1).br(o)
if(b2!=null&&!B.b.O(o,"http")){q=b2.b
i=q[1]
i.toString
b3=B.b.q(i)
q=q[2]
q.toString
i=new A.ap(10,10)
b4=new A.as(B.d3,1,B.D,-1)
c2.push(A.r(b6,new A.pw(new C.bRW(b5,b3,c0,B.b.q(q)),b6),B.h,b6,b6,new A.u(B.f.j(0.035),b6,new A.bq(b4,b4,b4,b4),new A.ay(i,i,i,i),b6,b6,B.k),b6,b6,b6,B.bP,Bp.Dn,b6,b6,1/0))}else{q=b5.CP(o,c0)
c2.push(new A.B(B.bP,A.eF(new A.bm(b6,q,b6,B.a3,b6,b6,b6,b6,b6,b6,b6),b6,b6,b6,b6,b6),b6))}}}}return new A.b4(AH.q4,B_.dRS(A.x(c2,B.n,b6,B.d,B.e,0,B.i)),b6)}}
C.BR.prototype={
K(){return new C.amY(D.ctt,D.abF,Al.Fx,B.bk,B.bk,D.FB,B.r,new A.ci(B.aS,$.aD()))}}
C.amY.prototype={
gaji(){var w=this.dx
return w==null?this.dx=A.i9(0,!0,null,null):w},
gafF(){var w=this.dy
return w==null?this.dy=A.kf(!0,null,!0,!0,null,null,!1):w},
ga0d(){var w=this.fr
return w==null?this.fr="todos":w},
gyI(){var w=this.fx
return w==null?this.fx=Bd.QM:w},
gaHx(){var w,v,u,t,s=A.a([],x.t)
for(w=J.aj(this.w);w.t();){v=w.gC(w)
u=J.P(v)
t=u.h(v,"metodo")
t=t==null?null:B.b.q(J.a2(t))
if((t==null?"":t).length===0)u=C.nw(this.a.d)==="conceituais"
else{u=u.h(v,"metodo")
u=u==null?null:B.b.q(J.a2(u))
u=C.nw(u==null?"":u)===C.nw(this.a.d)}if(u)s.push(v)}return s},
gaLE(){return J.kH(this.d,0,new C.dpF())},
gbQt(){return J.kH(this.f,0,new C.dpG())},
a2(){var w,v=this
v.a7()
if(v.a.at!=null){w=v.gaxg()
v.cx=w
v.cy.sd1(0,w)}v.Bw()
v.v_()},
p(){var w=this,v=w.db
if(v!=null)v.T(0)
v=w.cy
v.a1$=$.aD()
v.Y$=0
v=w.dx
if(v!=null)v.p()
v=w.dy
if(v!=null)v.p()
w.a5()},
Ci(d){return this.bA0(d)},
bA0(d){var w=0,v=A.l(x.E),u,t=2,s=[],r,q,p,o,n
var $async$Ci=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bj(),$async$Ci)
case 7:r=f
q=A.bg(J.w(r.a,d))
if(q==null||q.length===0){u=B.bk
w=1
break}p=J.fl(x.j.a(B.R.bu(0,q,null)),x.f)
p=A.eU(p,new C.dpe(),p.$ti.i("J.E"),x.P)
p=A.G(p,A.N(p).i("J.E"))
u=p
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
u=B.bk
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Ci,v)},
v_(){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j
var $async$v_=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:n=Ak.dFJ().bV(new C.doU())
m=t.Ci("resumos:favoritos")
l=t.Ci("resumos:recentes")
k=A_.GJ("resumos").bV(new C.doV())
w=3
return A.b(n,$async$v_)
case 3:j=e
if(t.c==null){w=1
break}t.l(new C.doW(t,j))
w=4
return A.b(m,$async$v_)
case 4:s=e
w=5
return A.b(l,$async$v_)
case 5:r=e
w=6
return A.b(k,$async$v_)
case 6:q=e
w=7
return A.b(M.qZ("resumo_"+C.nw(t.a.d)),$async$v_)
case 7:p=e
if(t.c==null){w=1
break}t.l(new C.doX(t,s,r,q,p))
w=t.a.at!=null?8:10
break
case 8:w=11
return A.b(t.Sh(),$async$v_)
case 11:w=9
break
case 10:o=t.cx
if(B.b.q(o).length!==0)t.Hp(o)
case 9:case 1:return A.j(u,v)}})
return A.k($async$v_,v)},
CG(){var w=0,v=A.l(x.H),u,t=this,s,r,q,p
var $async$CG=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=3
return A.b(t.Ci("resumos:favoritos"),$async$CG)
case 3:s=e
w=4
return A.b(t.Ci("resumos:recentes"),$async$CG)
case 4:r=e
w=5
return A.b(A_.GJ("resumos"),$async$CG)
case 5:q=e
w=6
return A.b(M.qZ("resumo_"+C.nw(t.a.d)),$async$CG)
case 6:p=e
if(t.c==null){w=1
break}t.l(new C.dpo(t,s,r,q,p))
case 1:return A.j(u,v)}})
return A.k($async$CG,v)},
az0(d){var w=J.dj(this.gyI()),v=x.c,u=v.i("eL<J.E,c>")
return A.cl(new A.eL(new A.S(new A.e2(w.ed(w,new C.dp1()).dK(0,new C.dp2(),x.d),v),d,v.i("S<J.E>")),new C.dp3(),u),u.i("J.E")).a},
bpc(d){var w=J.dj(this.gyI()),v=x.c,u=v.i("eL<J.E,c>")
return A.cl(new A.eL(new A.S(new A.e2(w.ed(w,new C.dp9()).dK(0,new C.dpa(),x.d),v),d,v.i("S<J.E>")),new C.dpb(),u),u.i("J.E")).a},
aB_(d,e){return this.bpc(new C.dp8(E.ds(d),E.ds(e)))},
ayZ(d){return this.az0(new C.dp_(E.ds(d)))},
az_(d,e){return this.az0(new C.dp0(E.ds(d),E.ds(e)))},
I3(d,e,f){return this.bzT(d,e,f,f.i("L<0>?"))},
bzT(d,e,f,g){var w=0,v=A.l(g),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$I3=A.h(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bj(),$async$I3)
case 7:r=i
q=A.bg(J.w(r.a,d))
if(q==null||q.length===0){u=null
w=1
break}o=J.dx(x.j.a(B.R.bu(0,q,null)),x.P)
n=A.N(o).i("@<b0.E>").cp(f).i("aa<1,2>")
m=A.G(new A.aa(o,e,n),n.i("at.E"))
p=m
o=J.aq(p)===0?null:p
u=o
w=1
break
t=2
w=6
break
case 4:t=3
k=s.pop()
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$I3,v)},
CO(d,e){return this.bse(d,e)},
bse(d,e){var w=0,v=A.l(x.H),u=1,t=[],s,r,q,p,o
var $async$CO=A.h(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.bj(),$async$CO)
case 6:s=g
w=7
return A.b(s.aP("String",d,B.R.bh(e,null)),$async$CO)
case 7:u=1
w=5
break
case 3:u=2
o=t.pop()
r=A.a0(o)
q=A.ak(o)
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$CO,v)},
gaxg(){var w=this,v=A.a([w.a.ax],x.m),u=w.a.at
if(u!=null)v.push("artigo "+A.n(u))
v.push(w.a.ay)
v.push(w.a.ch)
return new A.S(v,new C.doO(),x.bR).a3(0," ")},
bKu(d){var w,v,u,t,s,r=this,q=r.a.at
if(q==null)return!1
w=d.b
if(w==null)w=""
v=d.c
if(v==null)v=""
u=E.ds(d.a+" "+w+" "+v+" "+d.gaq())
v=A.R("(?:art\\.?|artigo)\\s*"+A.n(q)+"(?![0-9])",!0,!1,!1,!1)
if(!v.b.test(u))return!1
w=r.a.ax
t=E.ds(w==null?"":w)
w=r.a.ay
s=E.ds(w==null?"":w)
w=!0
if(!(t.length!==0&&B.b.k(u,t)))if(!(s.length!==0&&B.b.k(u,s))){w=r.a.as
w=B.b.k(u,E.ds(w==null?"":w))}return w},
Sh(){var w=0,v=A.l(x.H),u,t=this,s,r,q
var $async$Sh=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:if(t.ax||t.a.at==null){w=1
break}t.ax=!0
w=3
return A.b(t.Hp(t.gaxg()),$async$Sh)
case 3:if(t.c==null){w=1
break}s=t.x
r=A.a3(s).i("S<1>")
q=A.G(new A.S(s,t.gbKt(),r),r.i("J.E"))
w=q.length!==0?4:5
break
case 4:w=6
return A.b(t.Bg(B.c.gN(q)),$async$Sh)
case 6:w=1
break
case 5:t.l(new C.dpE(t))
case 1:return A.j(u,v)}})
return A.k($async$Sh,v)},
Bw(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$Bw=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(r.I3("resumos_areas_cache_v1",C.ee3(),x.U),$async$Bw)
case 3:n=e
if(r.c==null){w=1
break}if(n!=null)r.l(new C.doQ(r,n))
t=5
r.a.toString
w=8
return A.b(C.aZx(),$async$Bw)
case 8:q=e
if(r.c==null){w=1
break}if(J.bE(q)){p=A.aS("Base de resumos vazia.")
throw A.y(p)}r.l(new C.doR(r,q))
p=J.bB(q,new C.doS(),x.P)
p=A.G(p,p.$ti.i("at.E"))
w=9
return A.b(r.CO("resumos_areas_cache_v1",p),$async$Bw)
case 9:t=2
w=7
break
case 5:t=4
m=s.pop()
if(r.c==null){w=1
break}r.l(new C.doT(r))
w=7
break
case 4:w=2
break
case 7:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Bw,v)},
p6(d){return this.b8h(d)},
b8h(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$p6=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:r.a.toString
C.ebB(d,null)
r.cy.cd(0,B.bL)
r.l(new C.dok(r,d))
p="resumos_temas_cache_v1:"+d
w=3
return A.b(r.I3(p,E.ee4(),x.bg),$async$p6)
case 3:o=f
if(r.c==null||r.z!==d){w=1
break}r.a.toString
n=E.aZ9(r.f,d)
if(o!=null||n!=null)r.l(new C.dol(r,o,n))
t=5
r.a.toString
w=8
return A.b(E.aqr(d),$async$p6)
case 8:q=f
if(r.c==null||r.z!==d){w=1
break}if(J.bE(q)){p=A.aS("Temas vazios.")
throw A.y(p)}r.l(new C.dom(r,q))
m=J.bB(q,new C.don(),x.P)
m=A.G(m,m.$ti.i("at.E"))
w=9
return A.b(r.CO(p,m),$async$p6)
case 9:t=2
w=7
break
case 5:t=4
k=s.pop()
if(r.c==null||r.z!==d){w=1
break}r.l(new C.doo(r))
w=7
break
case 4:w=2
break
case 7:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$p6,v)},
bpi(){this.cy.cd(0,B.bL)
this.l(new C.dpc(this))},
bKE(d){var w,v=this
v.l(new C.doK(v,d))
w=v.db
if(w!=null)w.T(0)
if(v.z!=null)return
if(B.b.q(d).length===0){v.l(new C.doL(v))
return}v.l(new C.doM(v))
v.db=A.cA(B.kn,new C.doN(v,d))},
Hp(d){return this.boK(d)},
boK(a5){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$Hp=A.h(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:a0=C.eK4(r.f,a5)
a1=E.ds(a5)
a2=x.a
a3=A.a([],a2)
for(i=J.aj(r.d);i.t();){h=i.gC(i)
g=h.a
f=E.ds(g)
if(A.dp(f,a1,0)&&!B.c.aO(a0,new C.dp5(h)))a3.push(new C.yi(g,null,null,""))}a3=A.G(a3,x.g)
B.c.v(a3,a0)
q=a3
if(r.c!=null&&r.cx===a5)r.l(new C.dp6(r,q))
t=4
w=7
return A.b(C.dFh(a5),$async$Hp)
case 7:p=a7
if(r.c==null||r.cx!==a5||J.bE(p)){w=1
break}o=A.au(x.N)
for(a3=q,i=a3.length,e=0;e<a3.length;a3.length===i||(0,A.I)(a3),++e){n=a3[e]
h=E.ds(n.a)
g=n.b
g=E.ds(g==null?"":g)
f=n.c
J.be(o,h+"|"+g+"|"+E.ds(f==null?"":f))}m=o
l=A.a([],a2)
for(o=J.aj(p);o.t();){k=o.gC(o)
a2=E.ds(k.b)
a3=E.ds(k.c)
i=k.d
j=a2+"|"+a3+"|"+E.ds(i==null?"":i)
if(J.be(m,j))J.be(l,new C.yi(k.b,k.c,k.d,k.a))}r.l(new C.dp7(r,q,l))
t=2
w=6
break
case 4:t=3
a4=s.pop()
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Hp,v)},
IW(d,e){return this.ba5(d,e)},
ba5(d,e){var w=0,v=A.l(x.H),u,t=this,s,r
var $async$IW=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return A.b(A.dl(B.J,null,new C.doJ(t,e,d),null,r,!0,!0,!0,null,null,null,!1,!1,x.A),$async$IW)
case 3:s=g
if(s==null||t.c==null){w=1
break}w=4
return A.b(t.rz(s,!1),$async$IW)
case 4:case 1:return A.j(u,v)}})
return A.k($async$IW,v)},
GY(d){return this.bjF(d)},
bjF(a7){var w=0,v=A.l(x.A),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6
var $async$GY=A.h(function(a8,a9){if(a8===1){s.push(a9)
w=t}for(;;)switch(w){case 0:a4=a7.f
if(a4!=null&&B.b.q(a4).length!==0){u=a7
w=1
break}t=4
r.a.toString
q=null
w=q!=null?7:9
break
case 7:a4=a7.b
j=a7.c
i=a7.a
h=a7.d
w=10
return A.b(q.$4$area$id$subtema$tema(a4,i,h,j),$async$GY)
case 10:g=a9
w=8
break
case 9:a4=a7.b
j=a7.c
i=a7.a
h=a7.d
w=11
return A.b(C.dFM(a4,i,h,j),$async$GY)
case 11:g=a9
case 8:p=g
if(p!=null&&p.gaVZ()){if(i.length===0)i=p.a
if(h==null)h=p.b
f=a7.e
if(f==null)f=A.b7(p.c,null)
e=p.d
d=p.e
if(d==null)d=a7.r
a0=p.f
if(a0==null)a0=a7.w
a1=p.r
if(a1==null)a1=a7.x
a2=p.w
if(a2==null)a2=a7.y
u=new E.hx(i,a4,j,h,f,e,d,a0,a1,a2)
w=1
break}t=2
w=6
break
case 4:t=3
a5=s.pop()
o=A.a0(a5)
n=A.ak(a5)
w=6
break
case 3:w=2
break
case 6:r.a.toString
t=13
a4=a7.d
if(a4==null)a4=""
w=16
return A.b(C.dGd(a7.b,a7.a,a4,a7.c),$async$GY)
case 16:m=a9
a4=!1
if(m!=null)if(m.f!=null){a4=m.f
a4.toString
a4=B.b.q(a4).length!==0}if(a4){u=m
w=1
break}t=2
w=15
break
case 13:t=12
a6=s.pop()
l=A.a0(a6)
k=A.ak(a6)
w=15
break
case 12:w=2
break
case 15:u=a7
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$GY,v)},
rz(d,e){return this.b9U(d,e)},
Yt(d){return this.rz(d,!0)},
b9U(d,e){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$rz=A.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:if(q.at){w=1
break}q.at=!0
p=!1
t=3
o=d
m=d.f
w=m==null||B.b.q(m).length===0?6:7
break
case 6:p=!0
m=q.c
m.toString
A.lU(null,null,!1,null,new C.doF(d),m,null,!0,x.H)
w=8
return A.b(q.GY(d),$async$rz)
case 8:o=g
m=q.c
if(m!=null&&p){A.ad(m,!0).bY()
p=!1}case 7:m=q.c
if(m==null){r=[1]
w=4
break}if(o.f!=null){l=o.f
l.toString
l=B.b.q(l).length===0}else l=!0
w=l?9:10
break
case 9:w=11
return A.b(A.lU(null,null,!0,null,new C.doG(d),m,null,!0,x.cB),$async$rz)
case 11:n=g
w=J.A(n,!0)&&q.c!=null?12:13
break
case 12:q.at=!1
w=14
return A.b(q.rz(d,e),$async$rz)
case 14:case 13:r=[1]
w=4
break
case 10:w=15
return A.b(q.Yo(o,e),$async$rz)
case 15:w=16
return A.b(q.CG(),$async$rz)
case 16:r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
if(p&&q.c!=null){m=q.c
m.toString
A.ad(m,!0).bY()}q.at=!1
w=r.pop()
break
case 5:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$rz,v)},
Bf(d){return this.b9S(d)},
b9S(d){var w=0,v=A.l(x.H),u,t=this,s,r,q,p
var $async$Bf=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:s=J.P(d)
r=E.is(s.h(d,"id"))
q=E.is(s.h(d,"area"))
p=E.is(s.h(d,"tema"))
s=E.is(s.h(d,"subtema")).length===0?null:E.is(s.h(d,"subtema"))
if(q.length===0){w=1
break}w=p.length===0?3:4
break
case 3:w=5
return A.b(t.p6(q),$async$Bf)
case 5:w=1
break
case 4:w=6
return A.b(t.Yt(new E.hx(r,q,p,s,null,null,null,null,null,null)),$async$Bf)
case 6:case 1:return A.j(u,v)}})
return A.k($async$Bf,v)},
Bg(d){return this.b9T(d)},
b9T(d){var w=0,v=A.l(x.H),u=this,t,s
var $async$Bg=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:s=d.c
w=s!=null&&d.b!=null?2:4
break
case 2:t=d.b
t.toString
w=5
return A.b(u.Yt(new E.hx(d.d,d.a,t,s,null,null,null,null,null,null)),$async$Bg)
case 5:w=3
break
case 4:s=d.b
t=d.a
w=s!=null?6:8
break
case 6:w=9
return A.b(u.IW(s,t),$async$Bg)
case 9:w=7
break
case 8:w=10
return A.b(u.p6(t),$async$Bg)
case 10:case 7:case 3:return A.j(null,v)}})
return A.k($async$Bg,v)},
Yo(d,e){return this.b9q(d,e)},
b9q(d,e){var w=0,v=A.l(x.H),u=this,t,s
var $async$Yo=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:s=u.c
s.toString
s=A.ab(s,B.T,x.w).w
t=u.c
t.toString
w=2
return A.b(Bj.GP(B.C.j(0.8),!0,"Fechar resumo",t,new C.doD(u,s.a.a>=1024,d,e),new C.doE(),B.kn,x.H),$async$Yo)
case 2:return A.j(null,v)}})
return A.k($async$Yo,v)},
A(d){var w=null,v=this.z
return A.r(w,v==null?this.bP5(d):this.bPh(d,v),B.h,B.L,w,w,w,w,w,w,w,w,w,w)},
bPS(){switch(this.a.d){case"cornell":var w=D.dCi
break
case"feynman":w=D.dCL
break
case"sq3r":w=D.dDc
break
case"comparativas":w=D.dBu
break
case"fluxograma":w=D.dCU
break
default:w=D.dAx
break}return w},
bFw(d){var w=this,v=C.k9(w.a.d),u=w.bPS(),t=w.gafF(),s=AM.a3g(null,w.gb8X(),new C.dpk(w),new C.dpl(w))
s=A.G(A.c3(s,0,A.cx(3,"count",x.S),A.a3(s).c),x.c3)
s.push(new A.d0([B.d5,"Conclu\xeddos",new C.dpm(w),!1]))
s.push(new A.d0([B.fg,"Estat\xedsticas",w.gb8Z(),!1]))
return AN.IQ(s,w.cy,t,"Buscar mat\xe9ria, tema ou t\xf3pico","Busque por mat\xe9ria, tema ou t\xf3pico","resumos",v.a,v.b,u.c,v.c,w.gaIu(),new C.dpn(w,d),u.a,u.b)},
acx(d){var w,v={}
v.a=v.b=v.c=null
w=this.a
switch(d){case"concluidos":w=new A.aG("Conclu\xeddos","Resumos conclu\xeddos neste m\xe9todo ("+C.CD(w.d)+").",B.d5)
break
case"recentes":w=new A.aG("Recentes","Resumos abertos por \xfaltimo neste m\xe9todo ("+C.CD(w.d)+").",B.dY)
break
default:w=new A.aG("Favoritos","Resumos guardados neste m\xe9todo ("+C.CD(w.d)+").",B.cX)
break}v.c=w.a
v.b=w.b
v.a=w.c
w=this.c
w.toString
A.ad(w,!1).ai(A.nj(new C.dor(v,this,d),x.H))},
b9_(){var w=this.c
w.toString
A.ad(w,!1).ai(A.nj(new C.doB(this),x.H))},
ahV(d,e,f){var w=null,v=A.p(16)
return A.Z(A.r(w,A.x(A.a([A.al(d,B7.bC,w,w,w,21),B.ah,A.d(E.vf(e),w,w,w,w,w,B.wr,w,w,w),A.d(f.toUpperCase(),w,w,w,w,w,D.e5K,w,w,w)],x.p),B.j,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(B.x,w,w,v,w,w,B.k),w,w,w,w,Bt.MW,w,w,w),1)},
b8Y(){var w,v=this
v.fy=A4.Ql("resumo_"+C.nw(v.a.d))
w=v.c
w.toString
A.ad(w,!1).ai(A.nj(new C.dox(v),x.H))},
bqr(d,e,f,g,h,i){var w=null,v=A.ab(d,B.T,x.w).w,u=A.aR(A.r(w,w,B.h,w,w,new A.u(B.f.j(0.22),w,w,A.p(999),w,w,B.k),w,6,w,w,w,w,w,48),w,w,w),t=A.r(w,w,B.h,w,w,new A.u(e,w,w,A.p(999),w,w,B.k),w,22,D.fbH,w,w,w,w,4),s=A.al(g,e,w,w,w,21),r=x.p,q=A.a([A.d(i,w,w,w,w,w,B.is,w,w,w)],r)
B.c.v(q,A.a([B.aD,A.d(h,w,w,w,w,w,B.by,w,w,w)],r))
return A.ch(!0,A.r(w,A.dJ(A.x(A.a([u,B.K,A.M(A.a([t,B.ad,s,Aj.jW,A.Z(A.x(q,B.n,w,B.d,B.e,0,B.i),1),A.b5(w,w,w,w,B9.EA,w,w,new C.dpd(d),w,w,w,"Fechar",w)],r),B.j,w,B.d,B.e,0,w,w),B.X,f],r),B.av,w,B.d,B.e,0,B.i),w,B.H,w,w,w,w,!1,B.B),B.h,w,new A.az(0,1/0,0,v.a.b*0.88),D.aJx,w,w,w,B.fM,Bq.Dy,w,w,w),B.W,!1)},
ajc(d,e){var w=null,v=x.p,u=A.a([D.bqO,B.X,A.d(d,w,w,w,w,w,B.eP,B.I,w,w)],v)
if(e!=null)B.c.v(u,A.a([B.K,A.fr(B.cP,w,e,A.hu(w,w,w,w,w,w,w,w,w,Ab.fH,w,w,w,w,w,D.aGR,w,w,w,w))],v))
return new A.B(K.MR,A.x(u,B.j,w,B.d,B.e,0,B.i),w)},
RN(d){return this.ajc(d,null)},
bkE(){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=A.eQ(n.gaHx()),k=l==null,j=k?"Direito Constitucional":E.is(J.w(l,"area"))
if(k)w="Direitos e Garantias Fundamentais"
else{k=J.P(l)
w=E.is(k.h(l,"subtema")).length===0?E.is(k.h(l,"tema")):E.is(k.h(l,"subtema"))}k=A.p(16)
v=A.p(16)
u=A.a([C.k9(n.a.d).a.j(0.2),C.k9(n.a.d).a.j(0.05)],x.Y)
t=A.p(16)
s=A.dD(B6.x_,new A.ac(76,88,new C.FY(j,m),m),B.a1,m)
r=n.a.d
q=x.p
r=A.M(A.a([A.al(B.kz,C.k9(r).b,m,m,m,12),AW.iR,A.Z(A.de(B.a8,A.d("CONTINUAR ESTUDANDO",m,1,m,m,m,A.ae(m,m,C.k9(r).b,m,m,m,m,m,m,m,m,10,m,m,B.Y,m,m,!0,m,0.7,m,m,m,m,m,m),m,m,m),B.h,B.aN),1)],q),B.j,m,B.d,B.e,0,m,m)
p=A.d(w,m,1,B.y,m,m,Q.avq,m,m,m)
o=n.a.d
return A.aX(!1,B.G,!0,k,A.aA(!1,v,!0,A.vR(A.M(A.a([s,Bg.zX,A.Z(A.x(A.a([r,B.cB,p,B.cB,A.M(A.a([A.r(m,m,B.h,m,m,new A.u(C.k9(o).b,m,m,m,m,m,B.ae),m,6,m,m,m,m,m,6),B.aL,A.Z(A.d(j,m,1,B.y,m,m,A.ae(m,m,C.k9(o).b.j(0.9),m,m,m,m,m,m,m,m,11.5,m,m,B.q,m,m,!0,m,m,m,m,m,m,m,m),m,m,m),1)],q),B.j,m,B.d,B.e,0,m,m)],q),B.n,m,B.al,B.e,0,B.i),1),new A.B(Q.a_d,A.al(B.kw,C.k9(n.a.d).b,m,m,m,28),m)],q),B.j,m,B.d,B.e,0,m,m),m,new A.u(m,m,m,t,m,new A.aY(B.a8,B.aB,B.Q,u,m,m),B.k),88,m,m),m,!0,m,m,m,m,D.f8S,m,m,m,m,m,m,new C.dp4(n,l,j),m,m,m,m,m,m,m),B.h,B.J,0,m,m,m,m,m,B.S)},
bP5(d){var w,v,u,t,s,r=this,q=null,p=A.ab(d,B.T,x.w).w.a.a>=1024?32:16,o=B.b.q(r.cx).length===0,n=r.gaji(),m=r.bFw(d),l=x.p,k=A.a([],l)
if(o)B.c.v(k,A.a([r.bkE(),B.d0],l))
if(!o)k.push(r.bKx())
else if(r.Q&&J.bE(r.d))k.push(A3.uA)
else if(r.ch)k.push(r.ajc("N\xe3o foi poss\xedvel carregar os resumos agora.",r.gbhr()))
else if(J.bE(r.d))k.push(r.RN("Nenhum resumo importado ainda."))
else{o=A.a([],l)
w=r.bMk()
v=r.a
u=v.Q
t=C.k9(v.d)
s=v.z
v=v.y==null?q:new C.dpx(r)
u=A.a([w,B.bq,new A.HV(v,s,t.a,u,B.Pw,q)],l)
if(C.nw(r.a.d)==="conceituais")B.c.v(u,A.a([B.bq,r.bMm()],l))
if(r.a.d==="cornell")B.c.v(u,A.a([B.bq,D.dJ9],l))
if(r.a.d==="feynman")B.c.v(u,A.a([B.bq,D.dJo],l))
if(r.a.d==="fluxograma")B.c.v(u,A.a([B.bq,D.dJp],l))
if(r.a.d==="sq3r")B.c.v(u,A.a([B.bq,D.dJq],l))
if(r.a.d==="comparativas")B.c.v(u,A.a([B.bq,D.dJ8],l))
B.c.v(o,u)
B.c.v(k,o)}o=A.bn(!0,q,A.a([m,new A.B(new A.O(p,14,p,48),A.aR(new A.b4(A8.oh,A.x(k,B.av,q,B.d,B.e,0,B.i),q),q,q,q),q)],l),n,q,B.W,q,q,B.B,!1)
n=r.gaji()
return new A.aN(B.V,q,B.a_,B.v,A.a([o,C.dZG("resumos",C.k9(r.a.d).a,new C.dpy(r),n)],l),q)},
bMm(){var w,v,u,t,s,r,q,p,o,n=null,m=A.a([],x.Q)
for(w=1;w<=5;++w)if(C.ee2(w)!=null){v=C.ee2(w)
v.toString
m.push(v)}u=new A.S(m,new C.dpv(this),x.bI).gD(0)
v=m.length
t=v===0?0:u/v
s=this.a.d
r=C.k9(s)
q=B.l.ac(t*100)
p=x.p
q=A.a([new H.p_("C\xf3digo Penal, artigos 1 a 5","Conceituais do piloto, um artigo por vez",B.aK,r.a,n),B.z,new Af.yb(""+u+" de "+v+" conclu\xeddos",t,C.k9(s).a,q,n,n,n,D.f7T,D.fef),B.z],p)
for(v=m.length,o=0;o<m.length;m.length===v||(0,A.I)(m),++o)B.c.v(q,A.a([new A.e5(new C.dpw(this,m[o]),n),B.X],p))
return A.x(q,B.n,D.faH,B.d,B.e,0,B.i)},
bMk(){var w,v,u=this,t=null,s=u.c
s.toString
A.ab(s,B.T,x.w).toString
s=u.a.d
w=C.k9(s)
v=C.k9(s)
s=C.k9(s).a.tG()>0.45?B.L:B.f
return A.x(A.a([new A.wy("\xc1reas do Direito",A.cp(B.IR,D.feq,u.gbC6(),A.bP(v.a,t,t,t,t,s,t,B.mJ,B.dG,t,new A.bh(A.p(999),B.A),t,B.eG,B.pG)),w.a,t),B.z,new A.ac(t,164,Bm.fU(!0,180,t,new C.dps(u),J.aq(u.d),D.f47,t,B.eg,t,B.F,new C.dpt(),!1),t)],x.p),B.n,t,B.d,B.e,0,B.i)},
bC7(){var w=null,v=this.c
v.toString
A.dl(B.J,w,new C.dpj(this),w,v,!0,!0,!0,w,w,w,!1,!1,x.H)},
bgP(d){var w,v,u,t,s,r,q,p,o=null,n=this.c
n.toString
n=A.ab(n,B.T,x.w).w
w=d.a
C.aYY(w)
v=E.ds(w)
v=A.a6(v," ","-")
u=A.p(18)
n=n.a.a>=1024?176:148
t=A.p(18)
s=A.d(w,o,2,B.y,o,o,D.e1l,o,o,o)
r=d.b
q=E.vf(r)
r=r===1?"t\xf3pico":"t\xf3picos"
p=x.p
return A.aX(!1,B.G,!0,o,A.aA(!1,u,!0,A.r(o,new A.aN(B.V,o,B.c0,B.v,A.a([new C.FY(w,o),D.b_I,new A.B(B.bd,A.x(A.a([B.bF,s,B.aa,A.d(q+" "+r,o,1,o,o,o,D.dYs,o,o,o)],p),B.n,o,B.d,B.e,0,B.i),o)],p),o),B.a1,o,o,new A.u(o,o,o,t,K.a84,o,B.k),o,o,o,o,o,o,o,n),o,!0,o,o,o,o,new A.z("resumos-area-carrossel-"+v,x.O),o,o,o,o,o,o,new C.doP(this,d),o,o,o,o,o,o,o),B.h,B.J,0,o,o,o,o,o,B.S)},
bAE(d,e,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=d==="favoritos",h=d==="concluidos",g=x.t,f=A.a([],g)
for(w=J.dj(k.gyI()),w=w.gS(w),v=x.N,u=x.z;w.t();){t=w.gC(w)
if(!(i&&t.b.c))s=h&&t.b.b
else s=!0
if(s){t=t.a
if(C.zv(t)!=null)f.push(A.a5(["id",C.zv(t).a,"area",C.zv(t).b,"tema",C.zv(t).c,"subtema",C.zv(t).d],v,u))}}r=new A.aa(f,new C.dpf(),x.M).dd(0)
if(h)q=f
else if(i){f=A.G(f,x.P)
if(C.nw(k.a.d)==="conceituais")for(w=J.aj(k.r);w.t();){v=w.gC(w)
u=J.w(v,"id")
u=u==null?j:B.b.q(J.a2(u))
if(!r.k(0,u==null?"":u))f.push(v)}q=f}else{f=k.gaHx()
q=f}p=C.nw(k.a.d)==="conceituais"?k.y:B.r
o=E.ds(a0)
if(o.length===0)n=q
else{g=A.a([],g)
for(f=q.length,m=0;m<q.length;q.length===f||(0,A.I)(q),++m){l=q[m]
w=J.P(l)
v=w.h(l,"area")
v=v==null?j:B.b.q(J.a2(v))
if(v==null)v=""
u=w.h(l,"tema")
u=u==null?j:B.b.q(J.a2(u))
if(u==null)u=""
w=w.h(l,"subtema")
w=w==null?j:B.b.q(J.a2(w))
if(w==null)w=""
w=E.ds(v+" "+u+" "+w)
if(A.dp(w,o,0))g.push(l)}n=g}g=x.p
f=A.a([],g)
if(q.length===0)w=!(i&&p.gbz(p))
else w=!1
if(w){if(h)g="Nenhum resumo conclu\xeddo neste m\xe9todo ainda. Abra um t\xf3pico e toque em Concluir."
else g=i?"Nenhum resumo favoritado neste m\xe9todo ainda.":"Nenhum resumo aberto neste m\xe9todo ainda."
f.push(k.RN(g))}else{w=n.length
if(w===0)f.push(k.RN("Nenhum resumo com esse nome aqui."))
else for(m=0;m<n.length;n.length===w||(0,A.I)(n),++m)B.c.v(f,A.a([k.bi_(n[m],e,h,i),S.fj],g))}if(i&&p.gbz(p)){g=p.gD(p)
w=p.gD(p)===1?"":"s"
v=p.gD(p)===1?"":"s"
f.push(new A.B(An.m7,A.d(""+g+" favorito"+w+" sincronizado"+v+" na conta.",j,j,j,j,j,B.by,j,j,j),j))}return A.x(f,B.av,j,B.d,B.e,0,B.i)},
bi_(d,e,f,g){var w,v,u=null,t=J.P(d),s=E.is(t.h(d,"area")),r=E.is(t.h(d,"subtema")).length===0?E.is(t.h(d,"tema")):E.is(t.h(d,"subtema"))
t=E.is(t.h(d,"tema"))
w=C.k9(this.a.d)
if(f)v=B.d5
else v=g?B.c3:B.dY
return H.oy(u,u,f,w.a,!0,u,v,u,new C.doY(this,e,d),u,"Abrir",s+" \xb7 "+t,r,A.M(A.a([A.dD(A.p(8),new A.ac(34,44,new C.FY(s,u),u),B.a1,u),B.O,D.AP,P.p6],x.p),B.j,u,B.d,B.E,0,u,u))},
bKx(){var w,v,u,t,s,r=this,q=null
if(r.as&&r.x.length===0)return A3.uA
if(r.x.length===0){w=x.p
v=A.a([],w)
u=r.ay
if(u!=null)B.c.v(v,A.a([A.d(u,D.ayP,q,q,q,q,Aq.Ue,q,q,q),B.z],w))
v.push(r.RN("Nenhuma mat\xe9ria, tema ou t\xf3pico com esse nome."))
return A.x(v,B.av,q,B.d,B.e,0,B.i)}w=x.p
v=A.a([],w)
u=r.ay
if(u!=null)B.c.v(v,A.a([A.d(u,D.ayP,q,q,q,q,Aq.Ue,q,q,q),B.X],w))
u=r.x.length
t=u===1?"":"s"
v.push(A.d(""+u+" resultado"+t,q,q,q,q,q,R.f2,q,q,q))
v.push(B.X)
for(u=r.x,t=u.length,s=0;s<u.length;u.length===t||(0,A.I)(u),++s)B.c.v(v,A.a([new A.e5(new C.dpr(r,u[s]),q),S.fj],w))
return A.x(v,B.av,q,B.d,B.e,0,B.i)},
bhH(d,e,f){var w,v,u,t,s,r,q=null,p=d.a,o=this.ayZ(p),n=d.b,m=n===0?0:B.l.U(o/n,0,1),l=E.ds(p)
l=A.a6(l," ","-")
w=B.b.aN(B.m.n(e+1),2,"0")
v=E.vf(n)
u=n===1?"t\xf3pico dispon\xedvel":"t\xf3picos dispon\xedveis"
n=o===0?"":" \xb7 "+o+" de "+n+" conclu\xeddos neste m\xe9todo \xb7 "+B.l.ac(m*100)+"%"
t=C.k9(this.a.d)
s=C.aYY(p)
r=A.M(A.a([A.dD(A.p(8),new A.ac(34,44,new C.FY(p,q),q),B.a1,q),B.O,D.AP,P.p6],x.p),B.j,q,B.d,B.E,0,q,q)
return H.oy(q,new A.z("resumos-area-"+l,x.O),!1,t.a,!0,q,s.b,q,f,m,"Abrir",w+" \xb7 "+v+" "+u+n,p,r)},
bPh(d,e){var w,v,u,t,s,r,q=this,p=null,o=A.ab(d,B.T,x.w).w.a.a>=1024?32:16,n=C.edp(B.b.q(q.cx)),m=J.bG(q.e,new C.dpA(q,n,e)),l=A.G(m,m.$ti.i("J.E")),k=J.kH(q.e,0,new C.dpB()),j=q.ayZ(e),i=k===0?0:B.l.U(j/k,0,1)
m=C.CD(q.a.d)
w=J.aq(q.e)
v=J.aq(q.e)===1?"tema":"temas"
u=E.vf(k)
t=k===1?"t\xf3pico":"t\xf3picos"
s=x.p
t=A.M(A.a([new A.dL(q.gbph(),"Voltar",p),B.U,A.Z(new H.p_(e,"\xc1rea \xb7 "+m+" \xb7 "+w+" "+v+" \xb7 "+u+" "+t,C.aYY(e).b,C.k9(q.a.d).a,p),1)],s),B.j,p,B.d,B.e,0,p,p)
u=E.vf(k)
v=B.l.ac(i*100)
w=q.a.d
w=A.r(p,A.aR(new A.b4(A8.oh,A.x(A.a([t,B.a6,new Af.yb(""+j+" de "+u+" conclu\xeddos neste m\xe9todo",i,C.k9(w).a,v,p,p,p,D.f4G,D.f6o),B.z,Ac.vv(D.f58,p,q.cy,C.k9(w).a,"Buscar tema ou t\xf3pico",q.gafF(),q.gaIu(),p),B.z,new AA.HZ(q.ga0d(),C.k9(q.a.d).a,new C.dpC(q),AE.FY,"resumos-temas-filtro",p)],s),B.av,p,B.d,B.e,0,B.i),p),p,p,p),B.h,B.L,p,p,p,p,p,p,new A.O(o,12,o,12),p,p,p)
v=A.a([],s)
if(q.Q&&J.bE(q.e))v.push(A3.uA)
else if(q.ch)v.push(q.ajc("N\xe3o foi poss\xedvel carregar os temas agora.",new C.dpD(q,e)))
else if(l.length===0){if(n.length!==0)m="Nenhum tema com esse nome."
else if(q.ga0d()==="concluidos")m="Nenhum tema com resumo conclu\xeddo neste m\xe9todo ainda."
else m=q.ga0d()==="favoritos"?"Nenhum tema com resumo favoritado neste m\xe9todo ainda.":"Nenhum tema nesta \xe1rea."
v.push(q.RN(m))}else for(r=0;r<l.length;++r)B.c.v(v,A.a([q.bi1(l[r],e,r),S.fj],s))
return A.x(A.a([w,A.Z(A.bn(!0,p,A.a([A.aR(new A.b4(A8.oh,A.x(v,B.av,p,B.d,B.e,0,B.i),p),p,p,p)],s),p,p,new A.O(o,16,o,48),p,p,B.B,!1),1)],s),B.j,p,B.d,B.e,0,B.i)},
bi1(d,e,f){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=d.a,k=n.az_(e,l),j=n.aB_(e,l),i=d.c,h=i===0?0:B.l.U(k/i,0,1),g=E.ds(l)
g=A.a6(g," ","-")
w=B.b.aN(B.m.n(f+1),2,"0")
v=i===1?"subtema":"subtemas"
u=k===0?"":" \xb7 "+k+" conclu\xeddos neste m\xe9todo"
if(j===0)t=""
else{t=j===1?"favorito":"favoritos"
t=" \xb7 "+j+" "+t}s=C.k9(n.a.d)
r=C.aYY(e)
q=i>0&&k>=i
p=x.p
o=A.a([],p)
if(j>0)B.c.v(o,A.a([D.a3w,B.O],p))
o.push(A.dD(A.p(8),new A.ac(34,44,new C.FY(e,m),m),B.a1,m))
o.push(B.O)
o.push(D.AP)
o.push(P.p6)
return H.oy(m,new A.z("resumos-tema-"+g,x.O),q,s.a,!0,m,r.b,m,new C.doZ(n,d,e),h,"Abrir",w+" \xb7 "+i+" "+v+u+t,l,A.M(o,B.j,m,B.d,B.E,0,m,m))}}
C.yi.prototype={
gaq(){var w=this.c
if(w==null)w=this.b
return w==null?this.a:w}}
C.Hd.prototype={
gaq(){return this.b}}
C.aCg.prototype={
A(d){var w,v,u,t,s,r,q,p,o=null,n=x.p,m=A.a([A.M(A.a([A.r(o,o,B.h,o,o,new A.u(B.bj,o,o,A.p(2),o,o,B.k),o,18,o,o,o,o,o,3),B.O,D.DH,G.d_(D.p4,D.f7V,D.pO,new C.bCL(d),A.bP(B.bj,o,o,o,o,B.f,o,B.mJ,B.dG,o,new A.bh(A.p(999),B.A),o,o,B.pG))],n),B.j,o,B.d,B.e,0,o,o),B.z],n)
for(w=x.O,v=0;v<5;++v){u=D.a4W[v]
t=new A.ap(16,16)
s=""+u.a
r=new A.ap(16,16)
q=new A.as(B.a0,1,B.D,-1)
p=new A.ap(999,999)
B.c.v(m,A.a([new A.fZ(A.aA(!1,o,!0,A.r(o,new A.aU(B.F,B.d,B.e,B.j,o,B.i,o,0,A.a([A.r(o,A.d("Art. "+s+"\xba",o,o,o,o,o,A6.fB,o,o,o),B.h,o,o,new A.u(B.bj,o,o,new A.ay(p,p,p,p),o,o,B.k),o,o,o,o,A1.h4,o,o,o),B.U,new A.aO(1,B.P,A.x(A.a([A.d(u.b,o,o,o,o,o,B.nX,o,o,o),B.aD,A.d("5 perguntas, anota\xe7\xf5es, pegadinhas e s\xedntese",o,o,o,o,o,U.bh,o,o,o)],n),B.n,o,B.d,B.e,0,B.i),o),A2.yH],n),o),B.h,o,o,new A.u(o,o,new A.bq(q,q,q,q),new A.ay(r,r,r,r),o,o,B.k),o,o,o,o,B.bd,o,o,o),o,!0,o,o,o,o,new A.z("cornell-cp-artigo-"+s,w),o,o,o,o,o,o,new C.bCM(d,u),o,o,o,o,o,o,o),B.S,!1,0,B.x,o,o,o,o,!0,B.a1,B.G,new A.ay(t,t,t,t),o),B.X],n))}return A.x(m,B.n,D.f9Q,B.d,B.e,0,B.i)}}
C.Oa.prototype={
K(){return new C.aLa(A.au(x.S))}}
C.aLa.prototype={
A(d){var w,v,u=this,t=null,s=u.a.c,r=A.ab(d,B.T,x.w).w,q=L.dZ(d)?64:t,p=L.dZ(d)?A.fc(t,new C.caw(d)):t,o=""+s.a,n="Art. "+o+"\xba",m=A.d("Cornell, C\xf3digo Penal "+n,t,t,t,t,t,B.dc,t,t,t),l=u.d,k=l?"Mostrar anota\xe7\xf5es":"Modo revis\xe3o",j=x.O,i=x.p
m=A.f_(A.a([A.b5(t,t,t,t,A.al(l?B.r4:B.v3,t,t,t,t,t),t,D.f7H,new C.cax(u),t,t,t,k,t),new A.B(X.iF,G.d_(D.p4,new A.z("cornell-cp-exportar-pdf-"+o,j),D.pO,new C.cay(d,s),A.bP(B.x,t,t,t,t,B.hI,t,B.mJ,B.dG,t,new A.bh(A.p(999),B.A),t,t,A0.mO)),t)],i),B.j4,t,t,t,B.f,t,p,q,t,m,t)
q=A.p(18)
n=A.r(t,A.x(A.a([A.d("C\xd3DIGO PENAL, "+n.toUpperCase(),t,t,t,t,t,D.e0g,t,t,t),B.ah,A.d(s.b,t,t,t,t,t,Q.Iy,t,t,t),B.aa,D.elZ],i),B.n,t,B.d,B.e,0,B.i),B.h,B.bj,t,t,t,t,t,t,B.ak,t,t,1/0)
p=A.a([u.ajd(B.a0,I.kb,B.hI,A.a([A.d(s.c,t,t,t,t,t,D.TM,t,t,t)],i),"Texto da lei"),B.bJ],i)
if(r.a.a>=768)p.push(new A.qA(A.M(A.a([A.Z(u.aGO(s),36),D.feW,A.Z(u.avy(s),64)],i),B.av,t,B.d,B.e,0,t,t),t))
else B.c.v(p,A.a([u.aGO(s),D.b0W,u.avy(s)],i))
p.push(B.bJ)
r=A.a([],i)
for(l=s.f,w=0;w<3;++w){v=l[w]
r.push(new A.B(B.bm,new A.aU(B.F,B.d,B.e,B.n,t,B.i,t,0,A.a([A.r(t,t,B.h,t,t,new A.u(B.dN,t,t,t,t,t,B.ae),t,7,t,F.np,t,t,t,7),B.ad,new A.aO(1,B.P,A.d(v,t,t,t,t,t,D.pH,t,t,t),t)],i),t),t))}p.push(u.ajd(B.eh,D.KP,B.dN,r,"Pegadinhas de prova"))
p.push(B.a6)
p.push(u.ajd(B.hl,F.xo,B.bb,A.a([A.d(s.r,t,t,t,t,t,D.pH,t,t,t),B.X,A.d("Frase para guardar: "+s.w,t,t,t,t,t,D.dYO,t,t,t)],i),"S\xedntese Cornell"))
return A.by(m,B.L,A.dJ(A.aR(new A.b4(B.j3,A.r(t,A.x(A.a([n,new A.B(B.ak,A.x(p,B.n,t,B.d,B.e,0,B.i),t)],i),B.n,t,B.d,B.e,0,B.i),B.a1,t,t,new A.u(B.x,t,t,q,D.Qi,t,B.k),t,t,new A.z("cornell-cp-folha-"+o,j),t,t,t,t,t),t),t,t,t),t,B.H,t,B.ac,t,t,!1,B.B),t,t,t)},
aGO(d){var w,v,u,t=null,s=x.p,r=A.a([D.ehH,B.X],s)
for(w=d.d,v=0;v<5;v=u){u=v+1
B.c.v(r,A.a([A.d(""+u+". "+w[v],t,t,t,t,t,D.e6I,t,t,t),B.z],s))}return A.x(r,B.n,t,B.d,B.e,0,B.i)},
avy(d){var w,v,u,t,s,r,q,p=this,o=null,n=x.p,m=A.a([D.eds,B.X],n)
for(w=d.e,v=w.length,u=p.e,t=0;t<v;++t){s=p.d
r=s?new C.cau(p,t):o
s=s&&!u.k(0,t)?0.12:1
q=w[t]
m.push(A.cL(o,new A.mz(s,new A.B(B.bm,new A.aU(B.F,B.d,B.e,B.n,o,B.i,o,0,A.a([A.r(o,o,B.h,o,o,new A.u(B.bj,o,o,o,o,o,B.ae),o,7,o,F.np,o,o,o,7),B.ad,new A.aO(1,B.P,A.d(q,o,o,o,o,o,D.pH,o,o,o),o)],n),o),o),o),B.H,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,r,o,o,o,o,o,o,o,o,o,o,!1,B.aJ))}if(p.d)m.push(D.dfw)
return A.x(m,B.n,o,B.d,B.e,0,B.i)},
ajd(d,e,f,g,h){var w=null,v=A.p(14),u=A.ah(d,1),t=A.a([A.d(h.toUpperCase(),w,w,w,w,w,A.ae(w,w,f,w,w,w,w,w,w,w,w,12,w,w,B.Y,w,w,!0,w,1,w,w,w,w,w,w),w,w,w),B.M],x.p)
B.c.v(t,g)
return A.r(w,A.x(t,B.n,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(e,w,u,v,w,w,B.k),w,w,w,w,B.ac,w,w,1/0)}}
C.He.prototype={
gaq(){return this.b}}
C.aCh.prototype={
A(d){var w,v,u,t,s,r,q,p,o=null,n=x.p,m=A.a([A.M(A.a([A.r(o,o,B.h,o,o,new A.u(B.ai,o,o,A.p(2),o,o,B.k),o,18,o,o,o,o,o,3),B.O,D.DH,G.d_(D.p4,D.f44,D.pO,new C.bCO(d),A.bP(B.ai,o,o,o,o,B.L,o,B.mJ,B.dG,o,new A.bh(A.p(999),B.A),o,o,B.pG))],n),B.j,o,B.d,B.e,0,o,o),B.z],n)
for(w=x.O,v=0;v<5;++v){u=D.aek[v]
t=new A.ap(16,16)
s=""+u.a
r=new A.ap(16,16)
q=new A.as(B.a0,1,B.D,-1)
p=new A.ap(999,999)
B.c.v(m,A.a([new A.fZ(A.aA(!1,o,!0,A.r(o,new A.aU(B.F,B.d,B.e,B.j,o,B.i,o,0,A.a([A.r(o,A.d("Art. "+s+"\xba",o,o,o,o,o,D.e2r,o,o,o),B.h,o,o,new A.u(B.ai,o,o,new A.ay(p,p,p,p),o,o,B.k),o,o,o,o,A1.h4,o,o,o),B.U,new A.aO(1,B.P,A.x(A.a([A.d(u.b,o,o,o,o,o,B.nX,o,o,o),B.aD,A.d("Explique simples, analogia, lacunas e ensine de volta",o,o,o,o,o,U.bh,o,o,o)],n),B.n,o,B.d,B.e,0,B.i),o),A2.yH],n),o),B.h,o,o,new A.u(o,o,new A.bq(q,q,q,q),new A.ay(r,r,r,r),o,o,B.k),o,o,o,o,B.bd,o,o,o),o,!0,o,o,o,o,new A.z("feynman-cp-artigo-"+s,w),o,o,o,o,o,o,new C.bCP(d,u),o,o,o,o,o,o,o),B.S,!1,0,B.x,o,o,o,o,!0,B.a1,B.G,new A.ay(t,t,t,t),o),B.X],n))}return A.x(m,B.n,D.fbh,B.d,B.e,0,B.i)}}
C.Ob.prototype={
K(){return new C.aLd(A.au(x.S))}}
C.aLd.prototype={
A(d){var w,v,u,t,s=this,r=null,q=s.a.c,p=L.dZ(d)?64:r,o=L.dZ(d)?A.fc(r,new C.cb6(d)):r,n=""+q.a,m="Art. "+n+"\xba",l=A.d("Feynman, C\xf3digo Penal "+m,r,r,r,r,r,B.dc,r,r,r),k=s.d,j=k?"Mostrar explica\xe7\xe3o":"Modo revis\xe3o",i=x.O,h=x.p
l=A.f_(A.a([A.b5(r,r,r,r,A.al(k?B.r4:B.v3,r,r,r,r,r),r,D.feg,new C.cb7(s),r,r,r,j,r),new A.B(X.iF,G.d_(D.p4,new A.z("feynman-cp-exportar-pdf-"+n,i),D.pO,new C.cb8(d,q),A.bP(B.x,r,r,r,r,B.bb,r,B.mJ,B.dG,r,new A.bh(A.p(999),B.A),r,r,A0.mO)),r)],h),B.hl,r,r,r,B.f,r,o,p,r,l,r)
p=A.p(18)
m=A.r(r,A.x(A.a([A.d("C\xd3DIGO PENAL, "+m.toUpperCase(),r,r,r,r,r,D.e3A,r,r,r),B.ah,A.d(q.b,r,r,r,r,r,D.dWg,r,r,r),B.aa,D.e94],h),B.n,r,B.d,B.e,0,B.i),B.h,B.ai,r,r,r,r,r,r,B.ak,r,r,1/0)
o=A.a([s.a3c(B.hl,F.xo,B.bb,A.a([A.d(q.c,r,r,r,r,r,D.TM,r,r,r)],h),"Texto da lei"),B.bJ,s.aje(0,"1. Explique simples",q.d),s.aje(1,"2. Analogia do dia a dia",q.e),s.aje(2,"3. Exemplo resolvido",q.f),s.bGd(3,"4. Lacunas, onde trava",q.r)],h)
if(s.d)o.push(D.dfu)
k=A.a([],h)
for(j=q.w,w=0;w<4;w=v){v=w+1
k.push(new A.B(B.bP,A.d(""+v+". "+j[w],r,r,r,r,r,D.dVX,r,r,r),r))}o.push(s.a3c(B.a0,I.kb,V.Cm,k,"5. Ensine de volta, sem olhar"))
o.push(B.a6)
k=A.a([],h)
for(j=q.x,u=0;u<3;++u){t=j[u]
k.push(new A.B(B.bm,new A.aU(B.F,B.d,B.e,B.n,r,B.i,r,0,A.a([A.r(r,r,B.h,r,r,new A.u(B.dN,r,r,r,r,r,B.ae),r,7,r,F.np,r,r,r,7),B.ad,new A.aO(1,B.P,A.d(t,r,r,r,r,r,D.pH,r,r,r),r)],h),r),r))}o.push(s.a3c(B.eh,D.KP,B.dN,k,"Pegadinhas de prova"))
o.push(B.a6)
o.push(s.a3c(B.hl,F.xo,B.bb,A.a([A.d(q.y,r,r,r,r,r,D.e6m,r,r,r)],h),"Frase para guardar"))
return A.by(l,B.L,A.dJ(A.aR(new A.b4(B.j3,A.r(r,A.x(A.a([m,new A.B(B.ak,A.x(o,B.n,r,B.d,B.e,0,B.i),r)],h),B.n,r,B.d,B.e,0,B.i),B.a1,r,r,new A.u(B.x,r,r,p,D.Qi,r,B.k),r,r,new A.z("feynman-cp-folha-"+n,i),r,r,r,r,r),r),r,r,r),r,B.H,r,B.ac,r,r,!1,B.B),r,r,r)},
aje(d,e,f){var w=null,v=this.d,u=v?new C.cb4(this,d):w,t=A.d(e.toUpperCase(),w,w,w,w,w,D.awN,w,w,w)
return new A.B(B.ko,A.cL(w,A.x(A.a([t,B.M,A.d(f,w,w,w,w,w,A.ae(w,w,B.a4.j(v&&!this.e.k(0,d)?0.12:1),w,w,w,w,w,w,w,w,15,w,w,w,w,1.55,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),B.n,w,B.d,B.e,0,B.i),B.H,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,u,w,w,w,w,w,w,w,w,w,w,!1,B.aJ),w)},
bGd(d,e,f){var w,v,u,t,s=null,r=this.d,q=r?new C.cb2(this,d):s,p=A.d(e.toUpperCase(),s,s,s,s,s,D.awN,s,s,s)
r=r&&!this.e.k(0,d)?0.12:1
w=x.p
v=A.a([],w)
for(u=0;u<4;++u){t=f[u]
v.push(new A.B(B.bm,new A.aU(B.F,B.d,B.e,B.n,s,B.i,s,0,A.a([A.r(s,s,B.h,s,s,new A.u(B.ai,s,s,s,s,s,B.ae),s,7,s,F.np,s,s,s,7),B.ad,new A.aO(1,B.P,A.d(t,s,s,s,s,s,D.pH,s,s,s),s)],w),s),s))}return new A.B(B.ko,A.cL(s,A.x(A.a([p,B.M,A.fC(A.x(v,B.j,s,B.d,B.e,0,B.i),s,r)],w),B.n,s,B.d,B.e,0,B.i),B.H,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,q,s,s,s,s,s,s,s,s,s,s,!1,B.aJ),s)},
a3c(d,e,f,g,h){var w=null,v=A.p(14),u=A.ah(d,1),t=A.a([A.d(h.toUpperCase(),w,w,w,w,w,A.ae(w,w,f,w,w,w,w,w,w,w,w,12,w,w,B.Y,w,w,!0,w,1,w,w,w,w,w,w),w,w,w),B.M],x.p)
B.c.v(t,g)
return A.r(w,A.x(t,B.n,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(e,w,u,v,w,w,B.k),w,w,w,w,B.ac,w,w,1/0)}}
C.qK.prototype={}
C.vo.prototype={
gaq(){return this.b}}
C.aCi.prototype={
A(d){var w,v,u,t,s,r,q,p,o=null,n=x.p,m=A.a([A.M(A.a([A.r(o,o,B.h,o,o,new A.u(B.dO,o,o,A.p(2),o,o,B.k),o,18,o,o,o,o,o,3),B.O,D.DH,G.d_(D.p4,D.f85,D.pO,new C.bCR(d),A.bP(B.dO,o,o,o,o,B.f,o,B.mJ,B.dG,o,new A.bh(A.p(999),B.A),o,o,B.pG))],n),B.j,o,B.d,B.e,0,o,o),B.z],n)
for(w=x.O,v=0;v<5;++v){u=D.P6[v]
t=new A.ap(16,16)
s=""+u.a
r=new A.ap(16,16)
q=new A.as(B.a0,1,B.D,-1)
p=new A.ap(999,999)
B.c.v(m,A.a([new A.fZ(A.aA(!1,o,!0,A.r(o,new A.aU(B.F,B.d,B.e,B.j,o,B.i,o,0,A.a([A.r(o,A.d("Art. "+s+"\xba",o,o,o,o,o,A6.fB,o,o,o),B.h,o,o,new A.u(B.dO,o,o,new A.ay(p,p,p,p),o,o,B.k),o,o,o,o,A1.h4,o,o,o),B.U,new A.aO(1,B.P,A.x(A.a([A.d(u.b,o,o,o,o,o,B3.ef,o,o,o),B.aD,A.d("Decis\xe3o SIM e N\xc3O, caminho acendendo at\xe9 a resposta",o,o,o,o,o,Ae.avE,o,o,o)],n),B.n,o,B.d,B.e,0,B.i),o),D.buK],n),o),B.h,o,o,new A.u(o,o,new A.bq(q,q,q,q),new A.ay(r,r,r,r),o,o,B.k),o,o,o,o,B.bd,o,o,o),o,!0,o,o,o,o,new A.z("fluxograma-cp-artigo-"+s,w),o,o,o,o,o,o,new C.bCS(d,u),o,o,o,o,o,o,o),B.S,!1,0,B.x,o,o,o,o,!0,B.a1,B.G,new A.ay(t,t,t,t),o),B.X],n))}return A.x(m,B.n,D.f87,B.d,B.e,0,B.i)}}
C.I3.prototype={
K(){return new C.ahi(A.a([],x.bx))}}
C.ahi.prototype={
gajh(){var w=this.r
return w==null?this.r=A.i9(0,!0,null,null):w},
p(){var w=this.r
if(w!=null)w.p()
this.a5()},
a2m(){var w=0,v=A.l(x.H),u,t=this,s,r
var $async$a2m=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return A.b(A.lU(null,null,!0,null,new C.cbf(),r,null,!0,x.V),$async$a2m)
case 3:s=e
r=t.c
if(r==null||s==null){w=1
break}if(s.a===t.a.c.a){t.gajh().eI(0,B.aC,B.dv)
w=1
break}A.ad(r,!1).c8A(A.bl(new C.cbg(s),null,x.H))
case 1:return A.j(u,v)}})
return A.k($async$a2m,v)},
aIw(d){var w=this
w.l(new C.cbi(w,d,w.a.c.e[w.d]))},
bKK(){return this.l(new C.cbh(this))},
A(a0){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.a.c,j=L.dZ(a0)?64:l,i=L.dZ(a0)?A.fc(l,new C.cbj(a0)):l,h=""+k.a,g="Art. "+h+"\xba",f=A.d("Fluxograma, C\xf3digo Penal "+g,l,l,l,l,l,F.Ua,l,l,l),e=x.O,d=x.p
f=A.f_(A.a([new A.B(X.iF,G.d_(D.p4,new A.z("fluxograma-cp-exportar-pdf-"+h,e),D.pO,new C.cbk(a0,k),A.bP(B.f,l,l,l,l,D.Zc,l,B.mJ,B.dG,l,new A.bh(A.p(999),B.A),l,l,A0.mO)),l)],d),D.Zc,l,l,l,B.f,l,i,j,l,f,l)
j=m.gajh()
i=A.p(18)
w=A.ah(B.a0,1)
g=A.r(l,A.x(A.a([A.d("C\xd3DIGO PENAL, "+g.toUpperCase(),l,l,l,l,l,D.e_B,l,l,l),B.ah,A.d(k.b,l,l,l,l,l,Q.Iy,l,l,l),B.aa,D.e7O],d),B.n,l,B.d,B.e,0,B.i),B.h,B.dO,l,l,l,l,l,l,B.ak,l,l,1/0)
v=A.a([A.d("Percorra a decis\xe3o".toUpperCase(),l,l,l,l,l,D.avX,l,l,l),B.X],d)
for(u=m.f,t=k.e,s=0;s<u.length;++s){r=A.a([],d)
if(s>0)r.push(D.BU)
q=t[s]
p=u[s]?"SIM, "+q.b:"N\xc3O, "+q.c
r.push(m.bgi(q.a+"\nResposta: "+p,!0))
B.c.v(v,r)}r=m.e
if(r==null){r=A.a([],d)
if(u.length!==0)r.push(D.BU)
r.push(m.axo(t[m.d].a,!0))
r.push(B.a6)
u=A.bP(B.dO,l,l,l,l,B.f,l,D.atu,l,l,l,l,l,B.dc)
u=A.Z(A.cp(A.d("SIM, "+t[m.d].b,l,l,l,l,l,l,l,l,l),D.f8B,new C.cbl(m),u),1)
q=A.bP(B.cW,l,l,l,l,B.f,l,D.atu,l,l,l,l,l,B.dc)
r.push(A.M(A.a([u,B.U,A.Z(A.cp(A.d("N\xc3O, "+t[m.d].c,l,l,l,l,l,l,l,l,l),D.f9s,new C.cbm(m),q),1)],d),B.j,l,B.d,B.e,0,l,l))
B.c.v(v,r)}else{u=A.p(16)
B.c.v(v,A.a([D.BU,A.r(l,A.d(r,l,l,l,l,l,D.e1z,l,l,l),B.h,l,l,new A.u(B.XZ,l,l,u,l,l,B.k),l,l,D.f75,l,B.ac,l,l,1/0),B.a6,A.fi(D.brY,D.f81,D.enP,m.gbKJ(),A.hu(l,l,l,l,l,l,l,l,l,D.n2,l,B.jy,l,l,l,l,l,l,l,l))],d))}v.push(B.bq)
v.push(A.d("Mapa completo do fluxo".toUpperCase(),l,l,l,l,l,D.avX,l,l,l))
v.push(B.X)
for(u=t.length,s=0;s<u;++s){t=A.a([],d)
if(s>0)t.push(D.BU)
t.push(new C.cbn(m,k,s).$0())
B.c.v(v,t)}v.push(B.aI)
v.push(m.ajf(D.Yf,D.Zo,D.n2,A.a([A.d(k.f,l,l,l,l,l,D.awi,l,l,l)],d),"Exemplo percorrendo o fluxo"))
v.push(B.a6)
u=A.a([],d)
for(t=k.r,o=0;o<3;++o){n=t[o]
u.push(new A.B(B.bm,new A.aU(B.F,B.d,B.e,B.n,l,B.i,l,0,A.a([A.r(l,l,B.h,l,l,new A.u(B.dN,l,l,l,l,l,B.ae),l,7,l,F.np,l,l,l,7),B.ad,new A.aO(1,B.P,A.d(n,l,l,l,l,l,D.awi,l,l,l),l)],d),l),l))}v.push(m.ajf(B.eh,D.aWt,B.m2,u,"Pegadinhas de prova"))
v.push(B.a6)
v.push(m.ajf(D.Yf,D.Zo,D.n2,A.a([A.d(k.w,l,l,l,l,l,D.e4D,l,l,l)],d),"Frase para guardar"))
return A.by(f,B.L,new A.aN(B.V,l,B.a_,B.v,A.a([A.dJ(A.aR(new A.b4(B.j3,A.r(l,A.x(A.a([g,new A.B(B.ak,A.x(v,B.n,l,B.d,B.e,0,B.i),l)],d),B.n,l,B.d,B.e,0,B.i),B.a1,l,l,new A.u(I.kb,l,w,i,l,l,B.k),l,l,new A.z("fluxograma-cp-folha-"+h,e),l,l,l,l,l),l),l,l,l),j,B.H,l,B.ac,l,l,!1,B.B),C.dZG("fluxograma-cp",B.dO,m.gbGV(),m.gajh())],d),l),l,l,l)},
axp(d,e,f){var w,v,u,t=null
if(e)w=D.aUP
else w=f?D.aRD:B.x
v=A.p(16)
u=f?B.ai:B.dO
u=A.ah(u,f||e?2:1)
return A.r(t,A.d(d,t,t,t,t,t,D.e78,t,t,t),B.h,t,t,new A.u(w,t,u,v,t,t,B.k),t,t,t,t,B.bd,t,t,1/0)},
bgi(d,e){return this.axp(d,e,!1)},
axo(d,e){return this.axp(d,!1,e)},
aIv(d,e,f,g){var w=null,v=g.j(0.08),u=A.p(14),t=A.ah(g.j(0.45),1),s=A.d(d+", "+e,w,w,w,w,w,A.ae(w,w,g.u(0,B.dO)?D.n2:B.m2,w,w,w,w,w,w,w,w,13,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)
return A.r(w,A.x(A.a([s,B.ah,A.d(f==null?"Segue para a pr\xf3xima pergunta do fluxo, logo abaixo.":f,w,w,w,w,w,D.dW3,w,w,w)],x.p),B.n,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(v,w,t,u,w,w,B.k),w,w,w,w,B.bc,w,w,w)},
ajf(d,e,f,g,h){var w=null,v=A.p(14),u=A.ah(d,1),t=A.a([A.d(h.toUpperCase(),w,w,w,w,w,A.ae(w,w,f,w,w,w,w,w,w,w,w,12,w,w,B.Y,w,w,!0,w,1,w,w,w,w,w,w),w,w,w),B.M],x.p)
B.c.v(t,g)
return A.r(w,A.x(t,B.n,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(e,w,u,v,w,w,B.k),w,w,w,w,B.ac,w,w,1/0)}}
C.Hg.prototype={
gaq(){return this.b}}
C.jL.prototype={}
C.Hc.prototype={
gaq(){return this.b}}
C.aCk.prototype={
A(d){var w,v,u,t=A.a([],x.i)
for(w=0;w<5;++w){v=D.Ps[w]
u=v.a
t.push(new A.aG(u,"Art. "+u+"\xba",v.b))}return C.e7K("sq3r-codigo-penal-secao","sq3r-cp-exportar-pdf-todos",B.fG,"Explorar, Perguntar, Ler, Recitar e Revisar",new C.bCW(d),new C.bCX(d),"sq3r-cp-artigo",t)}}
C.aCf.prototype={
A(d){var w,v,u,t=A.a([],x.i)
for(w=0;w<5;++w){v=D.PB[w]
u=v.a
t.push(new A.aG(u,"Art. "+u+"\xba",v.b))}return C.e7K("comparativas-codigo-penal-secao","comparativas-cp-exportar-pdf-todos",B.oE,"Tabela lado a lado para n\xe3o confundir",new C.bCI(d),new C.bCJ(d),"comparativas-cp-artigo",t)}}
C.aSa.prototype={
A(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=x.O,h=k.d,g=x.p,f=A.a([A.M(A.a([A.r(j,j,B.h,j,j,new A.u(h,j,j,A.p(2),j,j,B.k),j,18,j,j,j,j,j,3),B.O,D.DH,G.d_(D.p4,new A.z(k.w,i),D.pO,k.r,A.bP(h,j,j,j,j,B.f,j,B.mJ,B.dG,j,new A.bh(A.p(999),B.A),j,j,B.pG))],g),B.j,j,B.d,B.e,0,j,j),B.z],g)
for(w=k.f,v=w.length,u=k.x+"-",t=k.e,s=0;s<w.length;w.length===v||(0,A.I)(w),++s){r={}
q=w[s]
r.a=null
p=q.a
r.a=p
o=new A.ap(16,16)
n=new A.ap(16,16)
m=new A.as(B.a0,1,B.D,-1)
l=new A.ap(999,999)
B.c.v(f,A.a([new A.fZ(A.aA(!1,j,!0,A.r(j,new A.aU(B.F,B.d,B.e,B.j,j,B.i,j,0,A.a([A.r(j,A.d(q.b,j,j,j,j,j,A6.fB,j,j,j),B.h,j,j,new A.u(h,j,j,new A.ay(l,l,l,l),j,j,B.k),j,j,j,j,A1.h4,j,j,j),B.U,new A.aO(1,B.P,A.x(A.a([A.d(q.c,j,j,j,j,j,B.nX,j,j,j),B.aD,A.d(t,j,j,j,j,j,U.bh,j,j,j)],g),B.n,j,B.d,B.e,0,B.i),j),A2.yH],g),j),B.h,j,j,new A.u(j,j,new A.bq(m,m,m,m),new A.ay(n,n,n,n),j,j,B.k),j,j,j,j,B.bd,j,j,j),j,!0,j,j,j,j,new A.z(u+p,i),j,j,j,j,j,j,new C.cA5(r,k),j,j,j,j,j,j,j),B.S,!1,0,B.x,j,j,j,j,!0,B.a1,B.G,new A.ay(o,o,o,o),j),B.X],g))}return A.x(f,B.n,new A.z(k.c,i),B.d,B.e,0,B.i)}}
C.Ww.prototype={
A(d){var w=this,v=w.c,u=""+v.a,t="Art. "+u+"\xba"
return C.e6Q("sq3r-cp-exportar-pdf-"+u,"sq3r-cp-folha-"+u,B.fG,D.aV1,B.oF,A.a([w.aig(1,"Explorar",A.a([v.d],x.s)),w.aih(2,"Perguntar",v.e,!0),w.aig(3,"Ler",v.f),w.aih(4,"Recitar sem olhar",v.r,!0),w.aig(5,"Revisar",v.w),C.e8y(v.x),B.a6,C.e8x(v.y,B.oF,I.kb,B.a0)],x.p),new C.bfk(w,d),t,"SQ3R, Explorar, Perguntar, Ler, Recitar e Revisar",v.c,v.b,"SQ3R, C\xf3digo Penal "+t)},
aih(d,e,f,g){var w,v,u=null,t=x.p,s=A.a([],t)
for(w=0;w<f.length;++w){v=g?""+(w+1)+". "+f[w]:f[w]
s.push(new A.B(B.bm,new A.aU(B.F,B.d,B.e,B.n,u,B.i,u,0,A.a([A.r(u,u,B.h,u,u,new A.u(B.fG,u,u,u,u,u,B.ae),u,7,u,F.np,u,u,u,7),B.ad,new A.aO(1,B.P,A.d(v,u,u,u,u,u,D.pH,u,u,u),u)],t),u),u))}return new A.B(B.fK,C.aYe(B.a0,I.kb,B.oF,s,""+d+". "+e),u)},
aig(d,e,f){return this.aih(d,e,f,!1)}}
C.Wv.prototype={
A(d){var w=null,v=this.c,u=""+v.a,t="Art. "+u+"\xba",s=x.p
return C.e6Q("comparativas-cp-exportar-pdf-"+u,"comparativas-cp-folha-"+u,B.oE,B.xm,B.os,A.a([this.bKL(),B.a6,C.aYe(B.a0,I.kb,B.os,A.a([A.d(v.r,w,w,w,w,w,D.pH,w,w,w)],s),"Conclus\xe3o da compara\xe7\xe3o"),B.a6,C.e8y(v.w),B.a6,C.e8x(v.x,B.os,I.kb,B.a0)],s),new C.bff(this,d),t,"Tabela comparativa, lado a lado para n\xe3o confundir",v.c,v.b,"Comparativas, C\xf3digo Penal "+t)},
bKL(){var w,v,u,t=null,s=new C.bfe(),r=this.c,q=A.ah(B.a0,1),p=A.p(14),o=x.p,n=A.a([A.M(A.a([A.Z(s.$4$cabecalho$corTexto$fundo(r.d,!0,B.f,B.oE),1),A.Z(s.$4$cabecalho$corTexto$fundo(r.e,!0,B.f,B.xm),1)],o),B.n,t,B.d,B.e,0,t,t)],o)
for(w=r.f,v=0;v<5;++v){u=w[v]
B.c.v(n,A.a([s.$3$cabecalho$fundo(u.a.toUpperCase(),!0,I.kb),new A.aU(B.F,B.d,B.e,B.n,t,B.i,t,0,A.a([new A.aO(1,B.P,s.$1(u.b),t),new A.aO(1,B.P,s.$2$fundo(u.c,F.xo),t)],o),t)],o))}return A.r(t,A.x(n,B.j,t,B.d,B.e,0,B.i),B.a1,t,t,new A.u(t,t,q,p,t,t,B.k),t,t,new A.z("comparativas-cp-tabela-"+r.a,x.O),t,t,t,t,t)}}
C.aL8.prototype={
A(d){var w=this,v=null,u=L.dZ(d)?64:v,t=L.dZ(d)?A.fc(v,new C.ca8(d)):v,s=A.d(w.r,v,v,v,v,v,F.Ua,v,v,v),r=x.O,q=w.f,p=x.p
s=A.f_(A.a([new A.B(X.iF,G.d_(D.p4,new A.z(w.w,r),D.pO,w.x,A.bP(B.x,v,v,v,v,q,v,B.mJ,B.dG,v,new A.bh(A.p(999),B.A),v,v,A0.mO)),v)],p),w.e,v,v,v,B.f,v,t,u,v,s,v)
u=A.p(18)
t=A.r(v,A.x(A.a([A.d("C\xd3DIGO PENAL, "+w.y.toUpperCase(),v,v,v,v,v,B.TI,v,v,v),B.ah,A.d(w.z,v,v,v,v,v,Q.Iy,v,v,v),B.aa,A.d(w.Q,v,v,v,v,v,B.AB,v,v,v)],p),B.n,v,B.d,B.e,0,B.i),B.h,w.d,v,v,v,v,v,v,B.ak,v,v,1/0)
q=A.a([C.aYe(B.a0,I.kb,q,A.a([A.d(w.as,v,v,v,v,v,D.TM,v,v,v)],p),"Texto da lei"),B.a6],p)
B.c.v(q,w.at)
return A.by(s,B.L,A.dJ(A.aR(new A.b4(B.j3,A.r(v,A.x(A.a([t,new A.B(B.ak,A.x(q,B.n,v,B.d,B.e,0,B.i),v)],p),B.n,v,B.d,B.e,0,B.i),B.a1,v,v,new A.u(B.x,v,v,u,D.Qi,v,B.k),v,v,new A.z(w.c,r),v,v,v,v,v),v),v,v,v),v,B.H,v,B.ac,v,v,!1,B.B),v,v,v)},
gaq(){return this.z}}
C.aho.prototype={
Dk(d,e,f,g,h,i,j,k){var w,v,u,t,s,r
for(w=C.eHx(e,k),v=w.length,u=this.c,t=!0,s=0;s<w.length;w.length===v||(0,A.I)(w),++s,t=!1){r=w[s]
u.push(new A.p1([r,f,g,h,i,t?j:0]))}},
kx(d,e,f,g,h,i,j){return this.Dk(0,e,f,g,h,i,j,88)}}
C.asE.prototype={
A(d){var w=A.ab(d,B.bv,x.w).w,v=this.d.tG()>0.45?B.u8:B.f
return A.dm(this.c,new C.b4v(this,w.r.b+10+0,new C.b4u(),v),null,null)}}
var z=a.updateTypes(["C(hx)","a9<~>()","~()","C(aV<c,fs>)","Ts(D)","I3(D)","o(l7,l7)","C(fs)","C(yi)","hx?(aV<c,fs>)","c(hx)","ox(D)","L<lv>(@)","L<J1>(Q?,c,c)","m(L<J1>)","l7(aV<c,o>)","~(kR)","U<c,@>(l7)","U<c,@>(kU)","SB(D)","a9<L<hx>>()","U<c,@>(hx)","a0E(D)","a0F(D)","~(c)","l7(U<c,@>)","o(o,l7)","C(kU)","o(o,kU)","o(o,oY)","C(Bv)","a9<lv?>()","Oa(D)","Ob(D)","o(o,lv)","hU(D,~(~()))","C(vo)","Ww(D)","Wv(D)","C(l7)"])
C.cJg.prototype={
$0(){return A.dq(this.a)},
$S:0}
C.cJh.prototype={
$1(d){var w=this.a
return w.l(new C.cJf(w,d))},
$S:3}
C.cJf.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.cJi.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.cJe())},
$S:0}
C.cJe.prototype={
$0(){},
$S:0}
C.bY4.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=e.b
m=isFinite(m)?m:64
w=e.d
w=isFinite(w)?w:92
v=m<52||w<66
u=this.a
t=u.a
s=A.aI(t,B.f,0.18)
s.toString
r=A.aI(t,B.C,0.62)
r.toString
r=A.a([s,t,r],x.Y)
t=A.eO(n,n,n,new C.aLp(t,n),B.b_)
s=v?-8:-12
q=v?8:16
p=u.b
o=v?34:52
s=A.bd(q,A.al(p,B.f.j(0.16),n,n,n,o),n,n,n,s,n,n)
q=v?8:14
q=A.aR(new A.B(new A.O(0,0,0,q),A.al(p,B.f,n,n,n,v?24:34),n),n,n,n)
p=B.f.j(0.92)
return new A.co(new A.u(n,n,n,n,n,new A.aY(B.aO,B.b2,B.Q,r,B.G6,n),B.k),B.aG,new A.aN(B.V,n,B.c0,B.v,A.a([t,s,q,A.bd(6,A.d(u.c,n,1,B.y,n,n,A.ae(n,n,p,n,n,n,n,n,n,n,n,v?7.5:9,n,n,B.Y,n,n,!0,n,1.1,n,n,n,n,n,n),B.I,n,n),n,n,6,6,n,n)],x.p),n),D.f4u)},
$S:1602}
C.c2u.prototype={
$0(){return A.ad(this.a,!1).aH(!1)},
$S:0}
C.c2v.prototype={
$0(){return A.ad(this.a,!1).aH(!0)},
$S:0}
C.cdJ.prototype={
$0(){var w=this.a
w.e=!0
w.f=!1},
$S:0}
C.cdK.prototype={
$0(){var w=this.a
w.d=this.b
w.e=!1},
$S:0}
C.cdL.prototype={
$0(){var w=this.a
w.e=!1
w.f=!0},
$S:0}
C.cdN.prototype={
$1(d){var w=A.eQ(J.bG(this.a.d,new C.cdM(d)))
if(w!=null)A.ad(this.b,!1).aH(w)},
$S:z+16}
C.cdM.prototype={
$1(d){return C.Cx(d)===this.a.b},
$S:z+0}
C.b8e.prototype={
$1(d){return d.length!==0},
$S:1}
C.bdM.prototype={
$3(d,e,f){var w,v,u,t,s,r,q,p=A.a([],x.J)
if(x.j.b(d))for(w=J.aj(d),v=x.f;w.t();){u=w.gC(w)
if(v.b(u)){t=J.P(u)
s=t.h(u,e)
r=s==null?null:B.b.q(J.a2(s))
if(r==null)r=""
t=t.h(u,f)
q=t==null?null:B.b.q(J.a2(t))
if(q==null)q=""
if(r.length!==0||q.length!==0)p.push(new C.J1(r,q))}}return p},
$S:z+13}
C.dDE.prototype={
$1(d){return new C.l7(d.a,d.b)},
$S:z+15}
C.dDF.prototype={
$2(d,e){return B.b.ab(d.a,e.a)},
$S:z+6}
C.dFF.prototype={
$1(d){return d.a.length!==0&&d.b>0},
$S:z+39}
C.dFG.prototype={
$2(d,e){return B.b.ab(d.a,e.a)},
$S:z+6}
C.dFi.prototype={
$1(d){return d.a.length!==0},
$S:z+0}
C.chk.prototype={
$0(){var w,v=this,u=v.a,t=v.b,s=t==null
if((s?null:t.c)!==!0)if(u.d===D.B8)w=J.je(v.c,new C.chj(u))||v.d.k(0,u.a.c.a)
else w=!1
else w=!0
u.r=w
u.at=(s?null:t.b)===!0},
$S:0}
C.chj.prototype={
$1(d){return E.is(J.w(d,"id"))===this.a.a.c.a},
$S:15}
C.chl.prototype={
$1(d){var w=J.P(d),v=this.a
return E.is(w.h(d,"id"))===v.a.c.a&&C.nw(E.is(w.h(d,"metodo")))===C.nw(v.d.b)},
$S:15}
C.ch8.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.ch9.prototype={
$1(d){return E.is(J.w(d,"id"))===this.a.a.c.a},
$S:15}
C.ch7.prototype={
$0(){return this.a.at=this.b},
$S:0}
C.chA.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.chB.prototype={
$0(){var w=this.a,v=this.b,u=v==null
w.r=(u?null:v.c)===!0
w.at=(u?null:v.b)===!0},
$S:0}
C.chm.prototype={
$0(){var w=this.a
w.as=this.b
w.x=!1},
$S:0}
C.chn.prototype={
$0(){var w=this.a
w.as=this.b
w.y=w.x=!1},
$S:0}
C.cho.prototype={
$0(){var w=this.a,v=w.x=!1,u=w.as
w.y=u.a==null?u.b==null:v},
$S:0}
C.chs.prototype={
$0(){var w=this.a
w.z=this.b
w.Q=null},
$S:0}
C.cht.prototype={
$0(){var w=this,v=w.a,u=w.b,t=u===D.tf?C.dPG(w.c):v.as.a
v.as=new C.Xu(t,u===D.tg?C.dQi(w.c):v.as.b)
v.y=!1},
$S:0}
C.chu.prototype={
$0(){var w=this.b
w=w instanceof C.I7?w.a:y.X
return this.a.Q=w},
$S:0}
C.chv.prototype={
$0(){return this.a.z=null},
$S:0}
C.chq.prototype={
$0(){return this.a.w=!0},
$S:0}
C.chr.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.chp(w))},
$S:11}
C.chp.prototype={
$0(){return this.a.w=!1},
$S:0}
C.chi.prototype={
$2(d,e){var w,v,u,t,s=null,r=this.a,q=r.gf0()
q=q==null?s:q.a
w=this.b
v=q===w
u=v&&r.r
q=A.bP(B.aj,s,s,s,s,B.f,s,AB.we,s,s,new A.bh(A.p(14),B.A),s,s,s)
t=A.al(u?B.nt:B.dw,s,s,s,s,s)
return new A.ac(1/0,s,G.d_(t,D.f69,A.d(u?"Pausar \xe1udio":"Ouvir resumo",s,s,s,s,s,s,s,s,s),new C.chh(v,r,w,this.c),q),s)},
$S:1603}
C.chh.prototype={
$0(){var w=0,v=A.l(x.H),u,t=this,s
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=t.a?3:4
break
case 3:w=5
return A.b(t.b.k7(),$async$$0)
case 5:w=1
break
case 4:s=t.d
w=6
return A.b(t.b.kk(A.a([Bv.op(null,null,null,B.aj,Bw.f0,null,null,!1,null,null,Bk.eB,t.c,!0,null,null,null,s.b+" \xb7 "+s.c,B.ep,s.gaq(),B.eF,null,A.ls(s.x))],x.I)),$async$$0)
case 6:case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:2}
C.chz.prototype={
$0(){return this.b.a4f(this.a.a)},
$S:0}
C.chx.prototype={
$0(){var w=this.b==="Cornell"?D.tf:D.tg
return this.a.C6(w)},
$S:0}
C.chy.prototype={
$0(){var w=this.a
w.l(new C.chw(w))
w.v1()},
$S:0}
C.chw.prototype={
$0(){var w=this.a
w.x=!0
w.y=!1},
$S:0}
C.chE.prototype={
$1(d){var w=d.c
return w!=null&&w.length!==0},
$S:302}
C.chF.prototype={
$1(d){return d.a===this.a.e},
$S:302}
C.chG.prototype={
$1(d){return d.a===this.a},
$S:302}
C.chH.prototype={
$0(){var w=this.b
return w.l(new C.chD(this.a,w))},
$S:0}
C.chD.prototype={
$0(){return this.b.e=this.a.a},
$S:0}
C.chI.prototype={
$3(d,e,f){var w=null,v=A.p(16),u=A.ah(B.d3,1),t=A.ah(B.aj,1),s=x.p
return A.r(w,A.x(A.a([A.M(A.a([A.r(w,A.aR(A.d(""+d,w,w,w,w,w,Ae.awh,w,w,w),w,w,w),B.h,w,w,new A.u(w,w,t,w,w,w,B.ae),w,28,w,w,w,w,w,28),B.O,A.d(e,w,w,w,w,w,D.dVz,w,w,w)],s),B.j,w,B.d,B.e,0,w,w),B.z,f],s),B.n,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(w,w,u,v,w,w,B.k),w,w,w,B.ce,B.ac,w,w,w)},
$S:1605}
C.chK.prototype={
$1(d){var w=null
return A.d(d,w,w,w,w,w,A.ae(w,w,B.ey,w,w,w,w,w,w,w,w,14*this.a.f,w,w,w,w,1.6,!0,w,w,w,w,w,w,w,w),w,w,w)},
$S:117}
C.chJ.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=null,n=x.p,m=A.a([],n)
for(w=d.length,v=this.a,u=0;u<d.length;d.length===w||(0,A.I)(d),++u){t=d[u]
s=new A.ap(12,12)
r=new A.as(B.d3,1,B.D,-1)
q=14*v.f
p=A.d(t.a,o,o,o,o,o,new A.t(!0,W.e4,o,o,o,o,q,B.q,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o)
B.c.v(m,A.a([A.r(o,A.x(A.a([p,B.aa,A.d(t.b,o,o,o,o,o,new A.t(!0,B.a2,o,o,o,o,q,o,o,o,o,o,1.6,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o)],n),B.n,o,B.d,B.e,0,B.i),B.h,o,o,new A.u(o,o,new A.bq(r,r,r,r),new A.ay(s,s,s,s),o,o,B.k),o,o,o,o,B.bc,o,o,1/0),B.z],n))}return A.x(m,B.j,o,B.d,B.e,0,B.i)},
$S:z+14}
C.chf.prototype={
$1(d){var w,v=A.R("!\\[[^\\]]*\\]\\([^)]*\\)",!0,!1,!1,!1)
v=A.a6(d,v,"")
w=A.R("\\[([^\\]]+)\\]\\([^)]*\\)",!0,!1,!1,!1)
v=A.a6(v,w,"$1")
w=A.R("[*_`>]",!0,!1,!1,!1)
return B.b.q(A.a6(v,w,""))},
$S:7}
C.chg.prototype={
$1(d){return this.a.push(new A.Y(B.b.q(d),new A.es("")))},
$S:3}
C.chL.prototype={
$1(d){return d.a},
$S:1606}
C.chC.prototype={
$2$cabecalho(d,e){var w=null,v=e?12:13.5,u=this.a.f,t=e?V.qn:B.ey
return new A.B(B.bc,A.d(d,w,w,w,w,w,A.ae(w,w,t,w,w,w,w,w,w,w,w,v*u,w,w,B.q,w,1.45,!0,w,w,w,w,w,w,w,w),w,w,w),w)},
$1(d){return this.$2$cabecalho(d,!1)},
$S:301}
C.chc.prototype={
$0(){var w=this.a
w.l(new C.chb(w))},
$S:0}
C.chb.prototype={
$0(){var w=this.a
return w.f=B.l.U(w.f-0.1,0.9,1.6)},
$S:0}
C.chd.prototype={
$0(){var w=this.a
w.l(new C.cha(w))},
$S:0}
C.cha.prototype={
$0(){var w=this.a
return w.f=B.l.U(w.f+0.1,0.9,1.6)},
$S:0}
C.che.prototype={
$0(){var w=$.rp(),v=this.a,u=v.aLi()
return w.hq(0,T.t8(null,null,v.a.c.gaq(),u))},
$S:0}
C.csS.prototype={
$0(){var w=this.a
return w.l(new C.csR(w))},
$S:0}
C.csR.prototype={
$0(){var w=this.a
return w.d=!w.d},
$S:0}
C.bRP.prototype={
$2(d,e){var w=null
if(d.length!==0)this.a.push(A.bz(w,w,w,w,w,w,w,w,w,e,d))},
$S:1607}
C.bRR.prototype={
$2(d,e){var w=null,v=e.b
v=isFinite(v)?v:A.ab(d,B.T,x.w).w.a.a-40
return A.dD(A.p(16),A.hE(this.a,B.w,B.m.U(B.l.ac(v*A.ab(d,B.f3,x.w).w.b),320,1600),new C.bRQ(),B.aV,!1,w,w,w,w,this.b.b[1],B.cj,v),B.a1,w)},
$S:1608}
C.bRQ.prototype={
$3(d,e,f){return B.b7},
$S:58}
C.bRS.prototype={
$1(d){return B.b.q(d)},
$S:7}
C.bRT.prototype={
$1(d){var w=A.R("^:?-{3,}:?$",!0,!1,!1,!1)
return w.b.test(d)},
$S:1}
C.bRU.prototype={
$2(d,e){var w=J.P(e)
return w.gD(e)>d?w.gD(e):d},
$S:529}
C.bRV.prototype={
$1(d){return J.A(d.a,D.ayJ)},
$S:497}
C.bRW.prototype={
$2(d,e){var w=this,v=null,u=w.c,t=A.d(w.b,v,v,v,v,v,u.pq(B.aj,B.q),v,v,v)
if(e.b>=600)return A.M(A.a([new A.ac(170,v,t,v),B.U,A.Z(A.eF(A.bz(w.a.CP(w.d,u),v,v,v,v,v,v,v,v,v,v),v,v,v,v,v),1)],x.p),B.n,v,B.d,B.e,0,v,v)
return A.x(A.a([t,B.cB,A.eF(A.bz(w.a.CP(w.d,u),v,v,v,v,v,v,v,v,v,v),v,v,v,v,v)],x.p),B.n,v,B.d,B.e,0,B.i)},
$S:134}
C.dpF.prototype={
$2(d,e){return d+e.b},
$S:z+26}
C.dpG.prototype={
$2(d,e){return d+e.c.length},
$S:z+34}
C.dpe.prototype={
$1(d){return J.cY(d,x.N,x.z)},
$S:45}
C.doU.prototype={
$1(d){return Al.Fx},
$S:z+12}
C.doV.prototype={
$1(d){return B.r},
$S:1609}
C.doW.prototype={
$0(){var w,v,u=this.a,t=u.f=this.b
if(J.bE(u.d)){u.a.toString
w=J.cf(t)}else w=!1
if(w){w=A.a([],x.x)
for(t=J.aj(t);t.t();){v=t.gC(t)
w.push(new C.l7(v.a,v.b))}u.d=w
u.ch=u.Q=!1}},
$S:0}
C.doX.prototype={
$0(){var w=this,v=w.a
v.r=w.b
v.w=w.c
v.y=w.d
v.fx=w.e},
$S:0}
C.dpo.prototype={
$0(){var w=this,v=w.a
v.r=w.b
v.w=w.c
v.y=w.d
v.fx=w.e},
$S:0}
C.dp1.prototype={
$1(d){return d.b.b},
$S:z+3}
C.dp2.prototype={
$1(d){return C.zv(d.a)},
$S:z+9}
C.dp3.prototype={
$1(d){var w=d.a
return w.length===0?C.Cx(d):w},
$S:z+10}
C.dp9.prototype={
$1(d){return d.b.c},
$S:z+3}
C.dpa.prototype={
$1(d){return C.zv(d.a)},
$S:z+9}
C.dpb.prototype={
$1(d){var w=d.a
return w.length===0?C.Cx(d):w},
$S:z+10}
C.dp8.prototype={
$1(d){return E.ds(d.b)===this.a&&E.ds(d.c)===this.b},
$S:z+0}
C.dp_.prototype={
$1(d){return E.ds(d.b)===this.a},
$S:z+0}
C.dp0.prototype={
$1(d){return E.ds(d.b)===this.a&&E.ds(d.c)===this.b},
$S:z+0}
C.doO.prototype={
$1(d){return d!=null&&B.b.q(d).length!==0},
$S:163}
C.dpE.prototype={
$0(){var w,v,u=this.a,t=u.a,s=t.at,r=t.ax
t=r==null?t.as:r
r=u.x.length
w=r===1
v=w?"":"s"
w=w?"":"s"
u.ay="0 resumos exatos do artigo "+A.n(s)+" de "+A.n(t)+". "+r+" resultado"+v+" relacionado"+w+" abaixo."},
$S:0}
C.doQ.prototype={
$0(){var w=this.a
w.d=this.b
w.Q=!1},
$S:0}
C.doR.prototype={
$0(){var w=this.a
w.d=this.b
w.ch=w.Q=!1},
$S:0}
C.doS.prototype={
$1(d){return d.aE()},
$S:z+17}
C.doT.prototype={
$0(){var w=this.a
w.Q=!1
w.ch=J.bE(w.d)
J.cf(w.d)},
$S:0}
C.dok.prototype={
$0(){var w=this.a
w.z=this.b
w.e=D.abF
w.cx=""
w.fr="todos"
w.Q=!0
w.ch=!1},
$S:0}
C.dol.prototype={
$0(){var w,v,u,t,s=this.a,r=this.b
if(r==null){r=A.a([],x.b)
for(w=this.c.c,v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u]
r.push(new E.kU(t.a,null,t.b))}}s.e=r
s.Q=!1},
$S:0}
C.dom.prototype={
$0(){var w=this.a
w.e=this.b
w.ch=w.Q=!1},
$S:0}
C.don.prototype={
$1(d){return d.aE()},
$S:z+18}
C.doo.prototype={
$0(){var w=this.a
w.Q=!1
w.ch=J.bE(w.e)
J.cf(w.e)},
$S:0}
C.dpc.prototype={
$0(){var w=this.a
w.z=null
w.cx=""
w.fr="todos"
w.x=D.FB
w.Q=w.ch=!1},
$S:0}
C.doK.prototype={
$0(){return this.a.cx=this.b},
$S:0}
C.doL.prototype={
$0(){var w=this.a
w.x=D.FB
w.as=!1},
$S:0}
C.doM.prototype={
$0(){return this.a.as=!0},
$S:0}
C.doN.prototype={
$0(){this.a.Hp(this.b)},
$S:0}
C.dp5.prototype={
$1(d){return d.b==null&&d.c==null&&E.ds(d.a)===E.ds(this.a.a)},
$S:z+8}
C.dp6.prototype={
$0(){var w=this.a
w.x=this.b
w.as=!1},
$S:0}
C.dp7.prototype={
$0(){var w=A.G(this.b,x.g),v=w
J.ei(v,this.c)
v=v
return this.a.x=A.c3(v,0,A.cx(100,"count",x.S),A.a3(v).c).bo(0)},
$S:0}
C.doJ.prototype={
$1(d){var w=this.b,v=this.c,u=this.a
return new C.SB(w,v,u.a.d,new C.doI(u,w,v),null)},
$S:z+19}
C.doI.prototype={
$0(){var w=0,v=A.l(x.Z),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$$0=A.h(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:t=4
l=r.a
l.a.toString
k=r.b
j=r.c
w=7
return A.b(E.aZJ(k,j),$async$$0)
case 7:q=a1
if(J.bE(q)){l=A.aS("Subtemas vazios.")
throw A.y(l)}i=J.bB(q,new C.doH(),x.P)
i=A.G(i,i.$ti.i("at.E"))
w=8
return A.b(l.CO("resumos_subtemas_cache_v1:"+k+"::"+j,i),$async$$0)
case 8:u=q
w=1
break
t=2
w=6
break
case 4:t=3
d=s.pop()
l=r.a
k=r.b
j=r.c
w=9
return A.b(l.I3("resumos_subtemas_cache_v1:"+k+"::"+j,E.dWC(),x.A),$async$$0)
case 9:g=a1
p=g
if(p!=null){u=p
w=1
break}l.a.toString
f=C.eTs(l.f,k,j)
o=f
if(o!=null){n=A.a([],x.Q)
for(m=0;m<o.c.length;++m){l=o.c[m]
i=o.c[m]
e=A.b7(o.c[m].c,null)
if(e==null)e=m+1
J.be(n,new E.hx(l.a,k,j,i.b,e,null,null,null,null,null))}u=n
w=1
break}throw d
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$0,v)},
$S:z+20}
C.doH.prototype={
$1(d){return d.aE()},
$S:z+21}
C.doF.prototype={
$1(d){return new C.a0E(this.a,null)},
$S:z+22}
C.doG.prototype={
$1(d){return new C.a0F(this.a,null)},
$S:z+23}
C.doD.prototype={
$3(d,e,f){var w=this,v=null,u=w.b?B.w:B.b4
return new A.bW(u,v,v,new C.a8R(w.c,v,new C.doC(d),w.a.a.d,w.d,v),v)},
$C:"$3",
$R:3,
$S:293}
C.doC.prototype={
$0(){return A.ad(this.a,!1).bY()},
$S:0}
C.doE.prototype={
$4(d,e,f,g){var w=x.cK
return A.hP(g,new A.b1(A.dn(At.M3,e,null),new A.aZ(B.hQ,B.N,w),w.i("b1<bu.T>")),null,!0)},
$S:105}
C.dpn.prototype={
$0(){return A.ny(this.b,this.a.a.c)},
$S:0}
C.dpk.prototype={
$0(){return this.a.acx("favoritos")},
$S:0}
C.dpl.prototype={
$0(){return this.a.acx("recentes")},
$S:0}
C.dpm.prototype={
$0(){return this.a.acx("concluidos")},
$S:0}
C.dor.prototype={
$1(d){var w,v=this.c,u=this.a,t=u.c,s=u.b
u=u.a
w=this.b
return C.dTn(v,!0,new C.doq(w,v),C.k9(w.a.d).a,s,u,t)},
$S:z+4}
C.doq.prototype={
$3(d,e,f){var w=this.a
return w.bAE(this.b,new C.dop(w,d,f),e)},
$C:"$3",
$R:3,
$S:131}
C.dop.prototype={
$1(d){return this.aXt(d)},
aXt(d){var w=0,v=A.l(x.H),u,t=this
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=E.is(J.w(d,"tema")).length===0?3:4
break
case 3:A.ad(t.b,!1).bY()
w=5
return A.b(t.a.Bf(d),$async$$1)
case 5:w=1
break
case 4:w=6
return A.b(t.a.Bf(d),$async$$1)
case 6:t.c.$0()
case 1:return A.j(u,v)}})
return A.k($async$$1,v)},
$S:1610}
C.doB.prototype={
$1(d){var w=this.a,v=w.a.d,u=C.CD(v)
return C.dTn("estatisticas",!1,new C.doA(w),C.k9(v).a,"Estat\xedsticas do acervo e deste m\xe9todo ("+u+").",B.fg,"Estat\xedsticas")},
$S:z+4}
C.doA.prototype={
$3(d,e,f){var w=null,v=this.a,u=x.p,t=A.M(A.a([v.ahV(B.aK,v.gaLE(),"Resumos"),B.ad,v.ahV(D.bo1,J.aq(v.d),"\xc1reas"),B.ad,v.ahV(Be.ji,v.gbQt(),"Temas")],u),B.j,w,B.d,B.e,0,w,w),s=C.CD(v.a.d),r=J.bG(J.hm(v.gyI()),new C.doy())
r=r.gD(r)
v=J.bG(J.hm(v.gyI()),new C.doz())
return A.x(A.a([t,B.a6,A.d("Neste m\xe9todo ("+s+"): "+r+" conclu\xeddos, "+v.gD(v)+" favoritos.",D.faG,w,w,w,w,B.hU,w,w,w),B.a6,A.r(w,D.e9q,B.h,w,w,new A.u(B.f.j(0.04),w,w,A.p(16),w,w,B.k),w,w,w,w,B.bd,w,w,w)],u),B.j,w,B.d,B.e,0,B.i)},
$C:"$3",
$R:3,
$S:618}
C.doy.prototype={
$1(d){return d.b},
$S:z+7}
C.doz.prototype={
$1(d){return d.c},
$S:z+7}
C.dox.prototype={
$1(d){var w=this.a,v=w.a.d,u=C.CD(v)
return C.dTn("em-alta",!0,new C.dov(w),C.k9(v).a,"Resumos em alta neste m\xe9todo ("+u+"), das aberturas reais dos alunos.",B.dR,"Em Alta")},
$S:z+4}
C.dov.prototype={
$3(d,e,f){var w,v,u,t,s,r,q,p=null,o=E.ds(e),n=new C.dow(o),m=A.a([],x.L)
for(w=0;w<8;++w){v=D.bZT[w]
if(n.$1(v.a+" "+v.b))m.push(v)}u=this.a
t=x.p
s=A.a([A.rN(new C.dot(u,n,o,f),u.fy,x.E),B.z],t)
for(r=m.length,w=0;q=m.length,w<q;m.length===r||(0,A.I)(m),++w){v=m[w]
B.c.v(s,A.a([new H.ox(v.a,v.b,B.ai,!0,!1,p,new C.dou(u,d,v),p,p,"Abrir",B.dR,p,p,p,p),S.fj],t))}if(q===0&&o.length!==0)s.push(D.eb_)
return A.x(s,B.av,p,B.d,B.e,0,B.i)},
$C:"$3",
$R:3,
$S:618}
C.dow.prototype={
$1(d){var w=this.a
return w.length===0||B.b.k(E.ds(d),w)},
$S:1}
C.dot.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j="chave",i=e.b
if(i==null)i=B.bk
w=A.a([],x.d8)
for(v=J.aj(i),u=l.b;v.t();){t=v.gC(v)
s=J.P(t)
r=s.h(t,j)
r=r==null?k:B.b.q(J.a2(r))
if(C.zv(r==null?"":r)!=null){r=s.h(t,j)
r=r==null?k:B.b.q(J.a2(r))
r=C.zv(r==null?"":r)
q=r.d
r=q==null||q.length===0?r.c:q
q=s.h(t,j)
q=q==null?k:B.b.q(J.a2(q))
if(u.$1(r+" "+C.zv(q==null?"":q).b)){s=s.h(t,j)
s=s==null?k:B.b.q(J.a2(s))
s=C.zv(s==null?"":s)
s.toString
w.push(new A.Y(t,s))}}}if(e.a!==B.ng)return D.b6C
if(w.length===0)return A.d(l.c.length!==0?"Nenhum resumo em alta com esse nome.":"Ainda sem aberturas registradas em "+C.CD(l.a.a.d)+". Para come\xe7ar, disciplinas fundamentais:",D.feu,k,k,k,k,R.f2,k,k,k)
v=l.a
u=x.p
t=A.a([A.d("Mais abertos em "+C.CD(v.a.d)+":",k,k,k,k,k,R.f2,k,k,k),B.z],u)
for(w=A.c3(w,0,A.cx(10,"count",x.S),x.bL),s=w.$ti,w=new A.bi(w,w.gD(0),s.i("bi<at.E>")),r=l.d,q=x.O,s=s.i("at.E");w.t();){p={}
o=w.d
if(o==null)o=s.a(o)
p.a=null
n=o.a
m=p.a=o.b
o=m.d
if(o==null||o.length===0)o=m.c
B.c.v(t,A.a([new H.ox(o,m.b+" \xb7 "+A.n(J.w(n,"aberturas"))+" aberturas",B.ai,!0,!1,k,new C.dos(p,v,r),k,k,"Abrir",B.dR,k,new A.z("resumos-em-alta-"+m.a,q),k,k),S.fj],u))}t.push(B.ah)
t.push(D.ehn)
return A.x(t,B.av,k,B.d,B.e,0,B.i)},
$S:1612}
C.dos.prototype={
$0(){var w=0,v=A.l(x.H),u=this
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=2
return A.b(u.b.Yt(u.a.a),$async$$0)
case 2:u.c.$0()
return A.j(null,v)}})
return A.k($async$$0,v)},
$S:2}
C.dou.prototype={
$0(){A.ad(this.b,!1).bY()
this.a.p6(this.c.a)},
$S:0}
C.dpd.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.dp4.prototype={
$0(){var w=this.b,v=this.a
return w==null?v.p6(this.c):v.Bf(w)},
$S:0}
C.dpx.prototype={
$1(d){return this.a.a.y.$1(d.a)},
$S:222}
C.dpy.prototype={
$0(){var w=this.a
return B8.zw(w.gaji(),w.gafF())},
$S:0}
C.dpv.prototype={
$1(d){var w=J.w(this.a.gyI(),C.Cx(d))
return(w==null?null:w.b)===!0},
$S:z+0}
C.dpw.prototype={
$1(d){var w=null,v=this.a,u=this.b,t=J.w(v.gyI(),C.Cx(u)),s=A.n(u.e),r=u.gaq(),q=C.k9(v.a.d),p=t==null,o=p?w:t.b
p=(p?w:t.c)===!0?D.dHL:w
return H.oy(w,new A.z("conceituais-cp-artigo-"+s,x.O),o===!0,q.a,!0,w,B.aK,w,new C.dpu(v,u),w,"Abrir","Art. "+s+"\xba \xb7 C\xf3digo Penal",r,p)},
$S:z+11}
C.dpu.prototype={
$0(){return this.a.Yt(this.b)},
$S:0}
C.dpt.prototype={
$2(d,e){return B.U},
$S:12}
C.dps.prototype={
$2(d,e){var w=this.a
return w.bgP(J.w(w.d,e))},
$S:23}
C.dpj.prototype={
$1(d){var w=this.a,v=E.vf(w.gaLE()),u=J.aq(w.d)
return w.bqr(d,C.k9(w.a.d).a,A.dk(new C.dpi(w)),AX.yD,v+" t\xf3picos em "+u+" mat\xe9rias","\xc1reas do Direito")},
$S:22}
C.dpi.prototype={
$2(d,e){var w=e.b>=768?2:1,v=this.a
return A.nQ(null,B.H,new A.kC(w,12,12,1,78),new C.dph(v,d),J.aq(v.d),D.f5T,null,B.cY,!0)},
$S:130}
C.dph.prototype={
$2(d,e){var w=this.a
return w.bhH(J.w(w.d,e),e,new C.dpg(w,this.b,e))},
$S:23}
C.dpg.prototype={
$0(){A.ad(this.b,!1).aH(null)
var w=this.a
w.p6(J.w(w.d,this.c).a)},
$S:0}
C.doP.prototype={
$0(){return this.a.p6(this.b.a)},
$S:0}
C.dpf.prototype={
$1(d){return E.is(J.w(d,"id"))},
$S:66}
C.doY.prototype={
$0(){var w=this.b.$1(this.c)
return w},
$S:0}
C.dpr.prototype={
$1(d){var w,v,u,t,s,r=null,q=this.a,p=J.dj(q.gyI()),o=this.b,n=p.aO(p,new C.dpp(o))
p=o.gaq()
if(o.c!=null)w="T\xf3pico"
else w=o.b!=null?"Tema":"Mat\xe9ria"
v=o.a
u=o.b
u=u==null?"":" \xb7 "+u
t=q.a.d
s=C.CD(t)
return H.oy(r,r,n,C.k9(t).a,!0,r,B.aK,r,new C.dpq(q,o),r,"Abrir",w+" \xb7 "+v+u+" \xb7 "+s,p,A.M(A.a([A.dD(A.p(8),new A.ac(34,44,new C.FY(v,r),r),B.a1,r),B.O,D.AP,P.p6],x.p),B.j,r,B.d,B.E,0,r,r))},
$S:z+11}
C.dpp.prototype={
$1(d){var w,v
if(d.b.b){w=C.zv(d.a)
w=w==null?null:w.a
v=this.a.d
w=w===v&&v.length!==0}else w=!1
return w},
$S:z+3}
C.dpq.prototype={
$0(){return this.a.Bg(this.b)},
$S:0}
C.dpA.prototype={
$1(d){var w=this,v=w.b
if(v.length!==0&&!B.b.k(C.edp(d.a),v))return!1
v=w.a
switch(v.ga0d()){case"concluidos":v=v.az_(w.c,d.a)>0
break
case"favoritos":v=v.aB_(w.c,d.a)>0
break
default:v=!0
break}return v},
$S:z+27}
C.dpB.prototype={
$2(d,e){return d+e.c},
$S:z+28}
C.dpC.prototype={
$1(d){var w=this.a
return w.l(new C.dpz(w,d))},
$S:3}
C.dpz.prototype={
$0(){return this.a.fr=this.b},
$S:0}
C.dpD.prototype={
$0(){return this.a.p6(this.b)},
$S:0}
C.doZ.prototype={
$0(){return this.a.IW(this.b.a,this.c)},
$S:0}
C.dJc.prototype={
$2(d,e){var w=e.c
return d+new A.S(w,new C.dJb(),A.a3(w).i("S<1>")).gD(0)},
$S:z+29}
C.dJb.prototype={
$1(d){return d.gaVZ()},
$S:z+30}
C.dFZ.prototype={
$0(){var w=0,v=A.l(x.G),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j
var $async$$0=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
n=q.a
m=A.aqY()
n=m==null?new A.zT(A.a([],x.aE)):m
w=7
return A.b(n.a3u("GET",A.d6("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/resumos/materias/"+C.eeM(q.b)+".json",0,null),null).aF(0,B.lg),$async$$0)
case 7:p=e
if(p.b<200||p.b>=300){u=null
r=[1]
w=5
break}o=C.eOb(B.R.bu(0,B.aU.ct(0,p.w),null))
if(o==null){u=null
r=[1]
w=5
break}$.a30.m(0,q.c,o)
for(n=A.N($.a30).i("bs<1>");$.a30.a>2;){l=new A.bs($.a30,n).gS(0)
if(!l.t())A.aF(A.eu())
$.a30.H(0,l.gC(0))}u=o
r=[1]
w=5
break
r.push(6)
w=5
break
case 4:t=3
j=s.pop()
u=null
r=[1]
w=5
break
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
$.dUC.H(0,q.c)
w=r.pop()
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$0,v)},
$S:z+31}
C.bCL.prototype={
$0(){return C.aZV(this.a,D.a4W,"Resumos Cornell - Codigo Penal - Artigos 1 a 5.pdf")},
$S:0}
C.bCM.prototype={
$0(){return A.ad(this.a,!1).ai(A.bl(new C.bCK(this.b),null,x.H))},
$S:0}
C.bCK.prototype={
$1(d){return new C.Oa(this.a,null)},
$S:z+32}
C.caw.prototype={
$0(){return A.dq(this.a)},
$S:0}
C.cax.prototype={
$0(){var w=this.a
return w.l(new C.cav(w))},
$S:0}
C.cav.prototype={
$0(){var w=this.a
w.d=!w.d
w.e.a6(0)},
$S:0}
C.cay.prototype={
$0(){var w=this.b
return C.aZV(this.a,A.a([w],x.h),"Resumo Cornell - Codigo Penal - Artigo "+w.a+".pdf")},
$S:0}
C.cau.prototype={
$0(){var w=this.a
return w.l(new C.cat(w,this.b))},
$S:0}
C.cat.prototype={
$0(){var w=this.a.e,v=this.b
if(!w.H(0,v))w.E(0,v)},
$S:0}
C.dIf.prototype={
$7(d,e,f,g,h,i,j){var w,v,u,t,s,r
for(w=C.eHA(d,j),v=w.length,u=this.a,t=!0,s=0;s<w.length;w.length===v||(0,A.I)(w),++s,t=!1){r=w[s]
u.push(new A.p1([r,e,f,g,h,t?i:0]))}},
$S:284}
C.dIg.prototype={
$1(d){return""+d+" 0 R"},
$S:32}
C.dIh.prototype={
$1(d){return this.a.E(0,B.fv.bF(d))},
$S:3}
C.bCO.prototype={
$0(){return C.aZW(this.a,D.aek,"Resumos Feynman - Codigo Penal - Artigos 1 a 5.pdf")},
$S:0}
C.bCP.prototype={
$0(){return A.ad(this.a,!1).ai(A.bl(new C.bCN(this.b),null,x.H))},
$S:0}
C.bCN.prototype={
$1(d){return new C.Ob(this.a,null)},
$S:z+33}
C.cb6.prototype={
$0(){return A.dq(this.a)},
$S:0}
C.cb7.prototype={
$0(){var w=this.a
return w.l(new C.cb5(w))},
$S:0}
C.cb5.prototype={
$0(){var w=this.a
w.d=!w.d
w.e.a6(0)},
$S:0}
C.cb8.prototype={
$0(){var w=this.b
return C.aZW(this.a,A.a([w],x.k),"Resumo Feynman - Codigo Penal - Artigo "+w.a+".pdf")},
$S:0}
C.cb4.prototype={
$0(){var w=this.a
return w.l(new C.cb3(w,this.b))},
$S:0}
C.cb3.prototype={
$0(){var w=this.a.e,v=this.b
if(!w.H(0,v))w.E(0,v)},
$S:0}
C.cb2.prototype={
$0(){var w=this.a
return w.l(new C.cb1(w,this.b))},
$S:0}
C.cb1.prototype={
$0(){var w=this.a.e,v=this.b
if(!w.H(0,v))w.E(0,v)},
$S:0}
C.dIi.prototype={
$7(d,e,f,g,h,i,j){var w,v,u,t,s,r
for(w=C.eHz(d,j),v=w.length,u=this.a,t=!0,s=0;s<w.length;w.length===v||(0,A.I)(w),++s,t=!1){r=w[s]
u.push(new A.p1([r,e,f,g,h,t?i:0]))}},
$S:284}
C.dIj.prototype={
$1(d){return""+d+" 0 R"},
$S:32}
C.dIk.prototype={
$1(d){return this.a.E(0,B.fv.bF(d))},
$S:3}
C.bCR.prototype={
$0(){return C.aZX(this.a,D.P6,"Resumos Fluxograma - Codigo Penal - Artigos 1 a 5.pdf")},
$S:0}
C.bCS.prototype={
$0(){return A.ad(this.a,!1).ai(A.bl(new C.bCQ(this.b),null,x.H))},
$S:0}
C.bCQ.prototype={
$1(d){return new C.I3(this.a,null)},
$S:z+5}
C.cbf.prototype={
$1(d){var w={}
w.a=""
return new A.jQ(new C.cbe(w),null)},
$S:71}
C.cbe.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o=null,n=this.a,m=x.ar,l=A.G(new A.S(D.P6,new C.cba(B.b.q(n.a).toLowerCase()),m),m.i("J.E"))
n=A.cT(o,B.t,!0,o,!0,B.v,o,A.cW(),o,o,o,o,o,o,2,D.byG,B.H,!0,o,o,!0,o,!1,o,B.aH,o,o,o,D.f8u,o,o,o,o,o,1,o,o,!1,"\u2022",o,new C.cbb(n,e),o,o,o,!1,o,o,!1,o,!0,o,B.ak,o,o,o,o,o,o,o,o,o,o,o,B.bA,!0,B.ag,o,B.aQ,o,o,o,o)
m=x.p
w=A.a([],m)
for(v=l.length,u=x.O,t=0;s=l.length,t<s;l.length===v||(0,A.I)(l),++t){r=l[t]
s=""+r.a
q=A.d(s,o,o,o,o,o,Ag.bS,o,o,o)
p=A.d(r.b,o,o,o,o,o,B.bA,o,o,o)
w.push(A.hZ(!1,o,o,o,!0,o,o,o,!0,o,new A.z("fluxograma-cp-busca-artigo-"+s,u),new AS.tT(q,B.dO,o,o,o,o),o,o,o,o,new C.cbc(d,r),!1,o,o,o,o,o,A.d("Codigo Penal, "+("Art. "+s+"\xba"),o,o,o,o,o,A5.mK,o,o,o),o,p,o,o))}if(s===0)w.push(D.dfv)
n=A.x(A.a([n,B.z,new A.bU(1,B.am,A.bn(!0,o,w,o,o,o,o,o,B.B,!0),o)],m),B.j,o,B.d,B.E,0,B.i)
return A7.nC(A.a([A.dr(D.ejC,o,o,o,new C.cbd(d),o,o)],m),B.x,new A.ac(420,o,n,o),o,o,D.elR)},
$S:z+35}
C.cba.prototype={
$1(d){var w=this.a,v=!0
if(w.length!==0)if(!B.b.k(d.b.toLowerCase(),w)){v=""+d.a
w=B.b.k(v,w)||B.b.k(("Art. "+v+"\xba").toLowerCase(),w)}else w=v
else w=v
return w},
$S:z+36}
C.cbb.prototype={
$1(d){return this.b.$1(new C.cb9(this.a,d))},
$S:3}
C.cb9.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.cbc.prototype={
$0(){return A.ad(this.a,!1).aH(this.b)},
$S:0}
C.cbd.prototype={
$0(){return A.ad(this.a,!1).bY()},
$S:0}
C.cbg.prototype={
$1(d){return new C.I3(this.a,null)},
$S:z+5}
C.cbi.prototype={
$0(){var w,v,u=this.a,t=this.b
u.f.push(t)
w=this.c
v=t?w.d:w.e
if(v!=null)u.e=v
else{t=u.d
if(t<u.a.c.e.length-1)u.d=t+1}},
$S:0}
C.cbh.prototype={
$0(){var w=this.a
w.d=0
w.e=null
B.c.a6(w.f)},
$S:0}
C.cbj.prototype={
$0(){return A.dq(this.a)},
$S:0}
C.cbk.prototype={
$0(){var w=this.b
return C.aZX(this.a,A.a([w],x.F),"Resumo Fluxograma - Codigo Penal - Artigo "+w.a+".pdf")},
$S:0}
C.cbl.prototype={
$0(){return this.a.aIw(!0)},
$S:0}
C.cbm.prototype={
$0(){return this.a.aIw(!1)},
$S:0}
C.cbn.prototype={
$0(){var w=null,v=this.b.e[this.c],u=this.a,t=x.p
return A.x(A.a([u.axo(v.a,!0),B.M,A.M(A.a([A.Z(u.aIv("SIM",v.b,v.d,B.dO),1),B.ad,A.Z(u.aIv("N\xc3O",v.c,v.e,B.cW),1)],t),B.n,w,B.d,B.e,0,w,w)],t),B.n,w,B.d,B.e,0,B.i)},
$S:1614}
C.dIl.prototype={
$7(d,e,f,g,h,i,j){var w,v,u,t,s,r
for(w=C.eHy(d,j),v=w.length,u=this.a,t=!0,s=0;s<w.length;w.length===v||(0,A.I)(w),++s,t=!1){r=w[s]
u.push(new A.p1([r,e,f,g,h,t?i:0]))}},
$S:284}
C.dIm.prototype={
$1(d){return""+d+" 0 R"},
$S:32}
C.dIn.prototype={
$1(d){return this.a.E(0,B.fv.bF(d))},
$S:3}
C.bCX.prototype={
$0(){return C.a2W(this.a,C.ecD(D.Ps),"Resumos SQ3R - Codigo Penal - Artigos 1 a 5.pdf","resumos_sq3r_cp_pdf")},
$S:0}
C.bCW.prototype={
$1(d){return A.ad(this.a,!1).ai(A.bl(new C.bCV(d),null,x.H))},
$S:29}
C.bCV.prototype={
$1(d){return new C.Ww(D.Ps[this.a-1],null)},
$S:z+37}
C.bCJ.prototype={
$0(){return C.a2W(this.a,C.ecC(D.PB),"Resumos Tabelas Comparativas - Codigo Penal - Artigos 1 a 5.pdf","resumos_comparativas_cp_pdf")},
$S:0}
C.bCI.prototype={
$1(d){return A.ad(this.a,!1).ai(A.bl(new C.bCH(d),null,x.H))},
$S:29}
C.bCH.prototype={
$1(d){return new C.Wv(D.PB[this.a-1],null)},
$S:z+38}
C.cA5.prototype={
$0(){return this.b.y.$1(this.a.a)},
$S:0}
C.bfk.prototype={
$0(){var w=this.a.c
return C.a2W(this.b,C.ecD(A.a([w],x.B)),"Resumo SQ3R - Codigo Penal - Artigo "+w.a+".pdf","resumos_sq3r_cp_pdf")},
$S:0}
C.bff.prototype={
$0(){var w=this.a.c
return C.a2W(this.b,C.ecC(A.a([w],x.u)),"Resumo Tabelas Comparativas - Codigo Penal - Artigo "+w.a+".pdf","resumos_comparativas_cp_pdf")},
$S:0}
C.bfe.prototype={
$4$cabecalho$corTexto$fundo(d,e,f,g){var w=null,v=e?14:13.5
return A.r(w,A.d(d,w,w,w,w,w,A.ae(w,w,f==null?B.a4:f,w,w,w,w,w,w,w,w,v,w,w,B.q,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w),B.h,g,w,w,w,w,w,w,B.bc,w,w,1/0)},
$1(d){return this.$4$cabecalho$corTexto$fundo(d,!1,null,null)},
$2$cabecalho(d,e){return this.$4$cabecalho$corTexto$fundo(d,e,null,null)},
$3$cabecalho$fundo(d,e,f){return this.$4$cabecalho$corTexto$fundo(d,e,null,f)},
$2$fundo(d,e){return this.$4$cabecalho$corTexto$fundo(d,!1,null,e)},
$S:1615}
C.ca8.prototype={
$0(){return A.dq(this.a)},
$S:0}
C.dIq.prototype={
$4$numerado(d,e,f,g){var w,v="0.93 0.99 1.00",u=this.a
u.kx(0,""+d+". "+e,12,!0,"0.08 0.37 0.45",v,16)
for(w=0;w<f.length;++w)u.kx(0,g?""+(w+1)+". "+f[w]:"- "+f[w],11,!1,"0.12 0.16 0.22",v,5)},
$3(d,e,f){return this.$4$numerado(d,e,f,!1)},
$S:1616}
C.dBt.prototype={
$1(d){return""+d+" 0 R"},
$S:32}
C.dBu.prototype={
$1(d){return this.a.E(0,B.fv.bF(d))},
$S:3}
C.b4u.prototype={
$7$borda$chave$corIcone$fundo$icone$onTap$rotulo(d,e,f,g,h,i,j){var w=null,v=d==null?B.f.j(0.28):d
return A.bA(w,!0,w,A.aX(!1,B.G,!0,w,A.aA(!1,w,!0,new A.ac(48,48,A.al(h,f,w,w,w,21),w),B.b1,!0,w,w,w,w,new A.z(e,x.O),w,w,w,w,w,w,i,w,w,w,w,w,w,w),B.h,g,12,w,w,new A.hf(0,new A.as(v,1,B.D,-1)),w,w,B.S),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,j,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,B.a7,w)},
$6$chave$corIcone$fundo$icone$onTap$rotulo(d,e,f,g,h,i){return this.$7$borda$chave$corIcone$fundo$icone$onTap$rotulo(null,d,e,f,g,h,i)},
$S:1617}
C.b4v.prototype={
$2(d,e){var w,v,u,t,s,r=this,q=null,p=r.a,o=p.c.f
if(o.length!==0){o=B.c.gd3(o).at
o.toString
w=o>320}else w=!1
o=w?1:0
v=w?B.N:A9.aml
u=r.c
t=p.r
s=p.d
return A.bd(q,new A.e0(!w,A.tL(Bc.MS(A.x(A.a([u.$6$chave$corIcone$fundo$icone$onTap$rotulo(t+"-voltar-flutuante",B.f,A9.LJ,A9.a2x,new C.b4t(d),"Voltar"),B.X,u.$7$borda$chave$corIcone$fundo$icone$onTap$rotulo(s.j(0.45),t+"-pesquisar-flutuante",r.d,s,B.cS,p.e,"Pesquisar")],x.p),B.j,q,B.d,B.e,0,B.i),B.aC,Aa.e5,v),B.aF,Aa.e5,o),q),q,q,16,q,r.b,q)},
$S:206}
C.b4t.prototype={
$0(){return A.ad(this.a,!1).d8()},
$S:0};(function installTearOffs(){var w=a._static_1,v=a._instance_0u,u=a._instance_1u
w(C,"ee3","elE",25)
v(C.ahr.prototype,"gbKG","RM",1)
var t
v(t=C.aic.prototype,"gbKD","CN",1)
v(t,"gbbr","YN",1)
v(t,"gbKH","a3b",1)
u(t=C.amY.prototype,"gbKt","bKu",8)
v(t,"gbhr","Bw",1)
v(t,"gbph","bpi",2)
u(t,"gaIu","bKE",24)
v(t,"gb8Z","b9_",2)
v(t,"gb8X","b8Y",2)
v(t,"gbC6","bC7",2)
v(t=C.ahi.prototype,"gbGV","a2m",1)
v(t,"gbKJ","bKK",2)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.X,[C.Ts,C.SB,C.a8R,C.aje,C.BR,C.Oa,C.Ob,C.I3])
w(A.a7,[C.aTT,C.ahr,C.aic,C.aOB,C.amY,C.aLa,C.aLd,C.ahi])
w(A.ck,[C.cJg,C.cJf,C.cJi,C.cJe,C.c2u,C.c2v,C.cdJ,C.cdK,C.cdL,C.chk,C.ch8,C.ch7,C.chA,C.chB,C.chm,C.chn,C.cho,C.chs,C.cht,C.chu,C.chv,C.chq,C.chr,C.chp,C.chh,C.chz,C.chx,C.chy,C.chw,C.chH,C.chD,C.chc,C.chb,C.chd,C.cha,C.che,C.csS,C.csR,C.doW,C.doX,C.dpo,C.dpE,C.doQ,C.doR,C.doT,C.dok,C.dol,C.dom,C.doo,C.dpc,C.doK,C.doL,C.doM,C.doN,C.dp6,C.dp7,C.doI,C.doC,C.dpn,C.dpk,C.dpl,C.dpm,C.dos,C.dou,C.dpd,C.dp4,C.dpy,C.dpu,C.dpg,C.doP,C.doY,C.dpq,C.dpz,C.dpD,C.doZ,C.dFZ,C.bCL,C.bCM,C.caw,C.cax,C.cav,C.cay,C.cau,C.cat,C.bCO,C.bCP,C.cb6,C.cb7,C.cb5,C.cb8,C.cb4,C.cb3,C.cb2,C.cb1,C.bCR,C.bCS,C.cb9,C.cbc,C.cbd,C.cbi,C.cbh,C.cbj,C.cbk,C.cbl,C.cbm,C.cbn,C.bCX,C.bCJ,C.cA5,C.bfk,C.bff,C.ca8,C.b4t])
w(A.c0,[C.cJh,C.cdN,C.cdM,C.b8e,C.bdM,C.dDE,C.dFF,C.dFi,C.chj,C.chl,C.ch9,C.chE,C.chF,C.chG,C.chI,C.chK,C.chJ,C.chf,C.chg,C.chL,C.chC,C.bRQ,C.bRS,C.bRT,C.bRV,C.dpe,C.doU,C.doV,C.dp1,C.dp2,C.dp3,C.dp9,C.dpa,C.dpb,C.dp8,C.dp_,C.dp0,C.doO,C.doS,C.don,C.dp5,C.doJ,C.doH,C.doF,C.doG,C.doD,C.doE,C.dor,C.doq,C.dop,C.doB,C.doA,C.doy,C.doz,C.dox,C.dov,C.dow,C.dpx,C.dpv,C.dpw,C.dpj,C.dpf,C.dpr,C.dpp,C.dpA,C.dpC,C.dJb,C.bCK,C.dIf,C.dIg,C.dIh,C.bCN,C.dIi,C.dIj,C.dIk,C.bCQ,C.cbf,C.cba,C.cbb,C.cbg,C.dIl,C.dIm,C.dIn,C.bCW,C.bCV,C.bCI,C.bCH,C.bfe,C.dIq,C.dBt,C.dBu,C.b4u])
w(A.a_,[C.FY,C.a0E,C.a0F,C.aED,C.aCg,C.aCh,C.aCi,C.aCk,C.aCf,C.aSa,C.Ww,C.Wv,C.aL8,C.asE])
w(A.cK,[C.bY4,C.dDF,C.dFG,C.chi,C.bRP,C.bRR,C.bRU,C.bRW,C.dpF,C.dpG,C.dot,C.dpt,C.dps,C.dpi,C.dph,C.dpB,C.dJc,C.cbe,C.b4v])
v(C.aLp,A.kr)
v(C.LK,A.fk)
w(A.Q,[C.l7,C.aan,C.arQ,C.b8d,C.J1,C.bdL,C.Xu,C.I7,C.yi,C.Hd,C.He,C.qK,C.vo,C.Hg,C.jL,C.Hc,C.aho])})()
A.bF(b.typeUniverse,JSON.parse('{"Ts":{"X":[],"m":[]},"a0E":{"a_":[],"m":[]},"a0F":{"a_":[],"m":[]},"SB":{"X":[],"m":[]},"a8R":{"X":[],"m":[]},"aje":{"X":[],"m":[]},"aTT":{"a7":["Ts"]},"FY":{"a_":[],"m":[]},"aLp":{"b6":[]},"ahr":{"a7":["SB"]},"I7":{"bv":[]},"aic":{"a7":["a8R"]},"aOB":{"a7":["aje"]},"aED":{"a_":[],"m":[]},"BR":{"X":[],"m":[]},"amY":{"a7":["BR"]},"Oa":{"X":[],"m":[]},"aCg":{"a_":[],"m":[]},"aLa":{"a7":["Oa"]},"Ob":{"X":[],"m":[]},"aCh":{"a_":[],"m":[]},"aLd":{"a7":["Ob"]},"I3":{"X":[],"m":[]},"aCi":{"a_":[],"m":[]},"ahi":{"a7":["I3"]},"Ww":{"a_":[],"m":[]},"Wv":{"a_":[],"m":[]},"aCk":{"a_":[],"m":[]},"aCf":{"a_":[],"m":[]},"aSa":{"a_":[],"m":[]},"aL8":{"a_":[],"m":[]},"asE":{"a_":[],"m":[]}}'))
var y={E:"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",d:"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",s:"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ",w:"A lei excepcional ou tempor\xe1ria, embora decorrido o per\xedodo de sua dura\xe7\xe3o ou cessadas as circunst\xe2ncias que a determinaram, aplica-se ao fato praticado durante sua vig\xeancia.",W:"Achar que cessam todos os efeitos: s\xf3 os penais, os civis ficam.",o:"Achar que navio privado brasileiro \xe9 territ\xf3rio em qualquer lugar: s\xf3 em alto-mar.",O:"Aplica-se a lei brasileira, sem preju\xedzo de conven\xe7\xf5es, tratados e regras de direito internacional, ao crime cometido no territ\xf3rio nacional. \xa7 1\xba: para os efeitos penais, consideram-se como extens\xe3o do territ\xf3rio nacional as embarca\xe7\xf5es e aeronaves brasileiras, de natureza p\xfablica, ou a servi\xe7o do governo brasileiro onde quer que se encontrem, bem como as aeronaves e as embarca\xe7\xf5es brasileiras, mercantes ou de propriedade privada, que se achem, respectivamente, no espa\xe7o a\xe9reo correspondente ou em alto-mar. \xa7 2\xba: \xe9 tamb\xe9m aplic\xe1vel a lei brasileira aos crimes praticados a bordo de aeronaves ou embarca\xe7\xf5es estrangeiras de propriedade privada, achando-se aquelas em pouso no territ\xf3rio nacional ou em voo no espa\xe7o a\xe9reo correspondente, e estas em porto ou mar territorial do Brasil.",x:"BT /F1 8 Tf 0.42 0.45 0.50 rg 48 34 Td (Pagina ",I:"Considera-se praticado o crime no momento da a\xe7\xe3o ou omiss\xe3o, ainda que outro seja o momento do resultado.",G:"Crime permanente, como sequestro, se prolonga: enquanto durar a perman\xeancia, o crime est\xe1 sendo praticado.",C:"Lei de emerg\xeancia acaba, mas o fato do tempo dela continua punido.",Q:"Lei nova severa olha para frente, lei nova ben\xe9fica volta para ajudar.",D:"Na omiss\xe3o, o tempo \xe9 o momento em que a pessoa devia agir e n\xe3o agiu.",i:"Ningu\xe9m pode ser punido por fato que lei posterior deixa de considerar crime, cessando em virtude dela a execu\xe7\xe3o e os efeitos penais da senten\xe7a condenat\xf3ria. Par\xe1grafo \xfanico: a lei posterior, que de qualquer modo favorecer o agente, aplica-se aos fatos anteriores, ainda que decididos por senten\xe7a condenat\xf3ria transitada em julgado.",X:"N\xe3o foi poss\xedvel gerar agora. Tente novamente.",U:"N\xe3o h\xe1 crime sem lei anterior que o defina. N\xe3o h\xe1 pena sem pr\xe9via comina\xe7\xe3o legal.",l:"Primeiro a lei, depois o fato, s\xf3 ent\xe3o a puni\xe7\xe3o.",T:"Quem aplica a lei nova ben\xe9fica depois do tr\xe2nsito em julgado \xe9 o ju\xedzo da execu\xe7\xe3o, S\xfamula 611 do STF.",L:"Tempo do crime \xe9 o tempo da conduta, n\xe3o o do resultado.",V:"Teoria do resultado n\xe3o foi a adotada para o tempo do crime.",j:"Territ\xf3rio manda, bandeira p\xfablica acompanha, bandeira privada s\xf3 em alto-mar."}
var x=(function rtii(){var w=A.K
return{U:w("l7"),V:w("vo"),cb:w("q<arQ>"),x:w("q<l7>"),u:w("q<Hc>"),h:w("q<Hd>"),k:w("q<He>"),F:w("q<vo>"),B:w("q<Hg>"),Y:w("q<F>"),I:w("q<j_>"),n:w("q<kR>"),aE:w("q<aQ>"),W:w("q<jL>"),_:w("q<L<+(c,o,C,c,c?,V)>>"),a4:w("q<L<c>>"),o:w("q<U<c,c>>"),t:w("q<U<c,@>>"),l:w("q<qK>"),v:w("q<fj>"),cL:w("q<aan>"),J:w("q<J1>"),d8:w("q<+(U<c,@>,hx)>"),L:w("q<+(c,c)>"),bJ:w("q<+(c,es)>"),bl:w("q<+(L<+(c,o,C,c,c?,V)>,c,c)>"),aR:w("q<+(c,c,c?)>"),i:w("q<+(o,c,c)>"),R:w("q<+(c,o,C,c,c?,V)>"),a:w("q<yi>"),Q:w("q<hx>"),s:w("q<c>"),T:w("q<k3>"),b:w("q<kU>"),c0:w("q<bm>"),p:w("q<m>"),r:w("q<pX>"),C:w("q<aho>"),bx:w("q<C>"),X:w("q<o>"),m:w("q<c?>"),a5:w("L<l7>"),E:w("L<U<c,@>>"),Z:w("L<hx>"),j:w("L<@>"),P:w("U<c,@>"),f:w("U<@,@>"),e:w("aa<c,c>"),D:w("aa<o,c>"),M:w("aa<U<c,@>,c>"),w:w("d5"),cU:w("Xu"),K:w("Q"),bL:w("+(U<c,@>,hx)"),aY:w("+(c,c)"),c3:w("+(ag,c,~()?,C)"),a0:w("qV"),g:w("yi"),A:w("hx"),N:w("c"),bg:w("kU"),cK:w("aZ<v>"),O:w("z<c>"),ar:w("S<vo>"),as:w("S<+(c,c,c?)>"),bI:w("S<hx>"),bR:w("S<c?>"),c:w("e2<hx>"),y:w("e2<c>"),q:w("ff"),cB:w("C"),z:w("@"),S:w("o"),G:w("lv?"),d:w("hx?"),a8:w("Bv?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.aGR=new A.as(K.Zu,1,B.D,-1)
D.aHf=new A.bq(B.A,O.of,B.A,O.of)
D.aI7=new A.az(96,260,0,1/0)
D.aIo=new A.u(B.aj,null,null,null,null,null,B.ae)
D.aJx=new A.u(B.x,null,O.tx,B.K2,null,null,B.k)
D.aJD=new A.u(B.x,null,O.tx,AI.K0,null,null,B.k)
D.aKa=new A.u(B.x,null,O.tx,null,null,null,B.k)
D.n2=new A.F(1,0.6392156862745098,0.9019607843137255,0.20784313725490197,B.p)
D.bvd=new A.a4(Ao.qT,22,D.n2,null,null,null)
D.dfP=new A.B(B.y1,D.bvd,null)
D.BU=new A.cV(B.w,null,null,D.dfP,null)
D.aRD=new A.F(1,0.2,0.16470588235294117,0.07058823529411765,B.p)
D.KP=new A.F(1,0.22745098039215686,0.13333333333333333,0.1568627450980392,B.p)
D.aSw=new A.F(0.1803921568627451,0.47843137254901963,0.07058823529411765,0.12549019607843137,B.p)
D.Yf=new A.F(1,0.30196078431372547,0.48627450980392156,0.058823529411764705,B.p)
D.aUP=new A.F(1,0.16470588235294117,0.22745098039215686,0.07058823529411765,B.p)
D.aV1=new A.F(1,0.08235294117647059,0.3686274509803922,0.4588235294117647,B.p)
D.Zc=new A.F(1,0.24705882352941178,0.3843137254901961,0.07058823529411765,B.p)
D.Lz=new A.F(1,0.8,0.12156862745098039,0.23921568627450981,B.p)
D.aWt=new A.F(1,0.22745098039215686,0.11372549019607843,0.11372549019607843,B.p)
D.Zo=new A.F(1,0.1411764705882353,0.18823529411764706,0.07058823529411765,B.p)
D.chs=w([B.J,AQ.Cj],x.Y)
D.bZ1=new A.aY(B.aT,B.b4,B.Q,D.chs,AF.a4G,null)
D.aJF=new A.u(null,null,null,null,null,D.bZ1,B.k)
D.b_I=new A.co(D.aJF,B.aG,null,null)
D.b0W=new A.hV(36,null,null,null,B.a0,null)
D.xW=new A.hV(1,null,null,null,B.d3,null)
D.b6C=new H.qo(4,null)
D.dX1=new A.t(!0,B.f,null,null,null,null,16,B.ao,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ecX=new A.E("C\xf3digo Penal, artigos 1 a 5",null,D.dX1,null,null,null,null,null,null,null,null)
D.DH=new A.aO(1,B.P,D.ecX,null)
D.blX=new C.I7("Entre na sua conta para gerar este m\xe9todo.")
D.uL=new C.I7(y.X)
D.blY=new C.I7("Voc\xea atingiu o limite de gera\xe7\xe3o de hoje. Tente de novo amanh\xe3.")
D.blZ=new C.I7("A gera\xe7\xe3o de m\xe9todos \xe9 um recurso Premium.")
D.bo1=new A.ag(61792,"MaterialIcons",!1)
D.bp9=new A.ag(983712,"MaterialIcons",!1)
D.bqO=new A.a4(B.aK,40,B.oB,null,null,null)
D.bn6=new A.ag(58673,"MaterialIcons",!1)
D.brY=new A.a4(D.bn6,18,null,null,null,null)
D.bo_=new A.ag(61752,"MaterialIcons",!1)
D.bt_=new A.a4(D.bo_,20,B.f,null,null,null)
D.a3w=new A.a4(B.df,19,D.Lz,null,null,null)
D.buK=new A.a4(B.bY,20,AL.h_,null,null,null)
D.p4=new A.a4(B0.v0,16,null,null,null,null)
D.bpJ=new A.a4(B.cS,null,D.n2,null,null,null)
D.byG=new A.fN(null,null,null,null,null,null,null,null,null,null,null,"Artigo ou tema, por exemplo 5 ou tempo",null,A5.mK,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.bpJ,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.dwl=new A.Y("Direito Constitucional","Direitos fundamentais, controle de constitucionalidade e poderes")
D.dvg=new A.Y("Direito Penal","Teoria do crime, tipicidade, penas e crimes em esp\xe9cie")
D.dvn=new A.Y("Direito Administrativo","Atos, licita\xe7\xf5es, improbidade administrativa e agentes p\xfablicos")
D.dtL=new A.Y("Direito Processual Penal","Inqu\xe9rito policial, provas, recursos e pris\xe3o")
D.dw7=new A.Y("Direito Civil","Parte geral, obriga\xe7\xf5es, contratos, responsabilidade e fam\xedlia")
D.dvf=new A.Y("Direito Processual Civil","Peti\xe7\xe3o inicial, tutela provis\xf3ria, recursos e execu\xe7\xe3o")
D.dA8=new A.Y("Direito Tribut\xe1rio","Sistema tribut\xe1rio, compet\xeancia, imunidades e CTN")
D.dtU=new A.Y("Direito do Trabalho","CLT, jornada, remunera\xe7\xe3o, estabilidade e rescis\xe3o")
D.bZT=w([D.dwl,D.dvg,D.dvn,D.dtL,D.dw7,D.dvf,D.dA8,D.dtU],x.L)
D.c3N=w(["O que precisa existir antes do fato?","Crime e pena s\xe3o a mesma exig\xeancia?","Juiz pode criar crime por analogia?","Medida provis\xf3ria pode criar crime?","Qual \xe9 a pegadinha cl\xe1ssica?"],x.s)
D.chw=w(["Dois princ\xedpios em um artigo: legalidade (s\xf3 lei define crime) e anterioridade (a lei precisa ser anterior ao fato).","Primeira frase protege a conduta: sem lei anterior definindo, n\xe3o h\xe1 crime.","Segunda frase protege a pena: sem comina\xe7\xe3o legal pr\xe9via, n\xe3o h\xe1 pena. N\xe3o basta o crime existir, a pena tamb\xe9m precisa estar prevista antes.","Lei aqui \xe9 lei em sentido estrito, aprovada pelo Congresso. Decreto, portaria e medida provis\xf3ria n\xe3o criam crime nem pena.","Analogia em preju\xedzo do r\xe9u \xe9 proibida. Analogia em favor do r\xe9u \xe9 admitida.","A lei precisa ser certa e clara: tipo penal vago demais fere a legalidade.","Base constitucional: Constitui\xe7\xe3o Federal, art. 5\xba, XXXIX, com a mesma reda\xe7\xe3o.","Exemplo: conduta praticada hoje s\xf3 \xe9 crime se j\xe1 havia lei definindo esse crime antes de hoje. Lei criada amanh\xe3 n\xe3o volta para punir o fato de hoje, salvo se favorecer, que \xe9 o artigo 2."],x.s)
D.c7F=w(["Confundir anterioridade com irretroatividade absoluta: lei posterior ben\xe9fica retroage, artigo 2.","Achar que basta existir lei: ela precisa ser anterior e prever a pena.","Trocar crime por pena na segunda frase."],x.s)
D.aDs=new C.Hd(1,"Anterioridade da lei penal (legalidade)",y.U,D.c3N,D.chw,D.c7F,"Sem lei anterior definindo o crime e cominando a pena, ningu\xe9m pode ser punido. \xc9 a trava de seguran\xe7a do Direito Penal contra puni\xe7\xe3o surpresa.",y.l)
D.c3P=w(["O que \xe9 abolitio criminis?","Lei nova mais ben\xe9fica volta no tempo?","E se j\xe1 houve tr\xe2nsito em julgado?","Lei nova mais severa pode retroagir?","Efeitos civis tamb\xe9m cessam?"],x.s)
D.c8k=w(["Caput trata da abolitio criminis: lei posterior deixa de considerar o fato crime. Cessa a execu\xe7\xe3o da pena e os efeitos penais da condena\xe7\xe3o.","Par\xe1grafo \xfanico trata da lei posterior mais ben\xe9fica, novatio legis in mellius: aplica-se aos fatos anteriores, mesmo com senten\xe7a transitada em julgado.","Lei posterior mais severa, novatio legis in pejus, nunca retroage. Vale a lei do tempo do fato, tempus regit actum.","A retroatividade ben\xe9fica alcan\xe7a qualquer favor: pena menor, novo benef\xedcio, causa de extin\xe7\xe3o, mudan\xe7a de regime.","Cessam os efeitos penais, n\xe3o os civis: a obriga\xe7\xe3o de indenizar a v\xedtima permanece.",y.T,"Exemplo: fato era crime com pena de 4 anos. Lei nova reduz para 2 anos ou descriminaliza. A pessoa condenada, mesmo com senten\xe7a definitiva, recebe o benef\xedcio."],x.s)
D.ceA=w(["Dizer que tr\xe2nsito em julgado impede a lei ben\xe9fica: n\xe3o impede, o par\xe1grafo \xfanico diz o contr\xe1rio.","Confundir abolitio criminis (deixa de ser crime) com lei mais ben\xe9fica (continua crime, s\xf3 melhora).",y.W],x.s)
D.aDq=new C.Hd(2,"Lei penal no tempo",y.i,D.c3P,D.c8k,D.ceA,"Lei penal nova s\xf3 volta no tempo para ajudar. Se descriminaliza, apaga os efeitos penais. Se apenas favorece, aplica-se mesmo ap\xf3s o tr\xe2nsito em julgado. Se piora, n\xe3o retroage nunca.",y.Q)
D.cr9=w(["Lei tempor\xe1ria tem prazo marcado?","E a lei excepcional, depende de qu\xea?","Acabou a vig\xeancia, o fato antigo escapa?","Isso fere a retroatividade ben\xe9fica?","Qual exemplo cl\xe1ssico cai em prova?"],x.s)
D.cp4=w(["Lei tempor\xe1ria nasce com data para acabar, escrita na pr\xf3pria lei. Lei excepcional nasce para uma situa\xe7\xe3o anormal, como guerra, calamidade ou epidemia, e dura enquanto durar a circunst\xe2ncia.","Regra do artigo: o fato praticado durante a vig\xeancia continua punido mesmo depois que a lei acaba. \xc9 a ultratividade da lei excepcional ou tempor\xe1ria.","Sem essa regra, bastaria esperar a lei caducar para escapar da puni\xe7\xe3o, e a lei perderia a for\xe7a justamente no per\xedodo em que mais precisava valer.","N\xe3o \xe9 exce\xe7\xe3o \xe0 proibi\xe7\xe3o de retroagir para prejudicar: aplica-se a lei do tempo do fato, que \xe9 exatamente a lei excepcional ou tempor\xe1ria vigente na \xe9poca.","Tamb\xe9m n\xe3o \xe9 abolitio criminis do artigo 2: o fim do prazo n\xe3o significa que o Estado deixou de considerar o fato crime, s\xf3 que o per\xedodo especial terminou.","Exemplo: lei tempor\xe1ria pune com mais rigor furtos durante um grande evento. Quem furtou no evento responde por ela mesmo se o julgamento acontecer depois do evento."],x.s)
D.c5T=w(["Achar que, revogada ou expirada a lei tempor\xe1ria, vale a abolitio criminis: n\xe3o vale, o artigo 3 manda aplicar a lei da \xe9poca do fato.","Confundir lei excepcional com lei especial: especial \xe9 a que trata de mat\xe9ria espec\xedfica, excepcional \xe9 a feita para situa\xe7\xe3o anormal.","Dizer que a ultratividade s\xf3 vale para lei tempor\xe1ria: vale para as duas, excepcional e tempor\xe1ria."],x.s)
D.aDu=new C.Hd(3,"Lei excepcional ou tempor\xe1ria",y.w,D.cr9,D.cp4,D.c5T,"Lei feita para um per\xedodo ou para uma emerg\xeancia continua valendo para os fatos daquele per\xedodo, mesmo depois de acabar. Quem praticou o fato durante a vig\xeancia n\xe3o escapa esperando o prazo passar.",y.C)
D.c7M=w(["Crime se conta pela a\xe7\xe3o ou pelo resultado?","E se a v\xedtima morre dias depois?","Para que serve saber o tempo do crime?","Qual teoria o C\xf3digo adotou?","E no crime permanente, muda?"],x.s)
D.cxL=w(["O C\xf3digo adotou a teoria da atividade: o crime se considera praticado no momento da a\xe7\xe3o ou da omiss\xe3o, n\xe3o no momento do resultado.","Exemplo: disparo feito em dezembro, v\xedtima morre em janeiro. O tempo do crime \xe9 dezembro, quando houve a a\xe7\xe3o.","Saber o tempo do crime define qual lei se aplica, se o agente j\xe1 era maior de idade, se havia lei anterior e a contagem de prazos como a prescri\xe7\xe3o em alguns casos.","Se entre a a\xe7\xe3o e o resultado entrar lei nova mais severa, vale a lei do tempo da a\xe7\xe3o, porque \xe9 esse o tempo do crime. Lei nova ben\xe9fica continua retroagindo pelo artigo 2.",y.D,"Crime permanente, como sequestro, se prolonga no tempo: enquanto durar a perman\xeancia, o crime est\xe1 sendo praticado, e lei nova pode alcan\xe7ar o per\xedodo de vig\xeancia dela."],x.s)
D.c6v=w(["Usar o momento do resultado, teoria do resultado: o C\xf3digo n\xe3o adotou essa teoria para o tempo do crime.","Confundir tempo do crime, artigo 4, com lugar do crime, artigo 6, que usa outra teoria, a da ubiquidade.","Achar que maioridade se conta na morte da v\xedtima: conta no momento da a\xe7\xe3o."],x.s)
D.aDt=new C.Hd(4,"Tempo do crime",y.I,D.c7M,D.cxL,D.c6v,"O rel\xf3gio do crime marca a a\xe7\xe3o ou a omiss\xe3o, n\xe3o o resultado. \xc9 esse momento que decide a lei aplic\xe1vel e a idade penal do agente.",y.L)
D.c6y=w(["Crime no Brasil, lei de quem?","Navio brasileiro em alto-mar \xe9 territ\xf3rio?","E navio estrangeiro em porto brasileiro?","Embaixada \xe9 territ\xf3rio do outro pa\xeds?","Tratado internacional pode afastar a lei brasileira?"],x.s)
D.c4m=w(["Regra geral, territorialidade: crime cometido no territ\xf3rio nacional se julga pela lei brasileira, respeitados tratados e regras de direito internacional.","Territ\xf3rio nacional \xe9 solo, subsolo, mar territorial de 12 milhas e espa\xe7o a\xe9reo acima deles. Zona econ\xf4mica exclusiva, al\xe9m das 12 milhas, n\xe3o \xe9 territ\xf3rio para esse fim.","Par\xe1grafo 1\xba, extens\xe3o do territ\xf3rio: embarca\xe7\xe3o e aeronave brasileiras p\xfablicas ou a servi\xe7o do governo s\xe3o territ\xf3rio brasileiro onde quer que estejam.","Par\xe1grafo 1\xba, segunda parte: embarca\xe7\xe3o e aeronave brasileiras mercantes ou privadas tamb\xe9m s\xe3o extens\xe3o, mas s\xf3 em alto-mar ou no espa\xe7o a\xe9reo correspondente. Em porto estrangeiro, vale em regra a lei daquele pa\xeds.","Par\xe1grafo 2\xba, o caminho inverso: crime a bordo de aeronave estrangeira privada em pouso ou voo no Brasil, ou de embarca\xe7\xe3o estrangeira privada em porto ou mar territorial brasileiro, tamb\xe9m cai na lei brasileira.","Embaixada n\xe3o \xe9 territ\xf3rio estrangeiro: \xe9 territ\xf3rio brasileiro com inviolabilidade. O que protege o diplomata \xe9 a imunidade da pessoa, n\xe3o o ch\xe3o da embaixada.","Exemplo: furto dentro de navio mercante brasileiro em alto-mar, lei brasileira. O mesmo furto com o navio atracado em porto estrangeiro, em regra lei do porto."],x.s)
D.cvB=w(["Dizer que embaixada estrangeira \xe9 territ\xf3rio do pa\xeds dela: n\xe3o \xe9, \xe9 inviol\xe1vel, mas continua territ\xf3rio brasileiro.","Achar que navio privado brasileiro \xe9 territ\xf3rio em qualquer lugar: s\xf3 em alto-mar, diferente do navio p\xfablico, que \xe9 extens\xe3o onde estiver.","Confundir mar territorial, 12 milhas, com zona econ\xf4mica exclusiva, que n\xe3o entra como territ\xf3rio penal."],x.s)
D.aDr=new C.Hd(5,"Territorialidade",y.O,D.c6y,D.c4m,D.cvB,"Crime em territ\xf3rio brasileiro, lei brasileira. Navios e aeronaves do governo levam o territ\xf3rio junto para qualquer lugar, os privados brasileiros s\xf3 em alto-mar ou espa\xe7o a\xe9reo correspondente, e os estrangeiros privados caem na lei brasileira quando est\xe3o aqui.",y.j)
D.a4W=w([D.aDs,D.aDq,D.aDu,D.aDt,D.aDr],x.h)
D.dnH=new C.qK("J\xe1 existia lei definindo esse fato como crime antes dele acontecer?","Segue para a pena","Para aqui",null,"N\xc3O H\xc1 CRIME. Sem lei anterior definindo, ningu\xe9m pode ser punido por esse fato. \xc9 a primeira frase do artigo 1\xba.")
D.dnI=new C.qK("Essa lei anterior j\xe1 previa a pena para esse crime?","Pode punir","Para aqui","PODE PUNIR. Lei anterior definiu o crime e j\xe1 cominou a pena. Legalidade cumprida, respeitados os demais requisitos do caso.","N\xc3O H\xc1 PENA. Crime definido sem pena previamente cominada n\xe3o pode ser punido. \xc9 a segunda frase do artigo 1\xba.")
D.cQM=w([D.dnH,D.dnI],x.l)
D.c4J=w(["Achar que basta existir lei: ela precisa ser anterior ao fato e j\xe1 trazer a pena.","Decreto, portaria e medida provis\xf3ria n\xe3o criam crime: lei aqui \xe9 lei do Congresso.","Analogia para punir \xe9 proibida: s\xf3 vale para favorecer a pessoa."],x.s)
D.aDA=new C.vo(1,"Anterioridade da lei penal (legalidade)",D.cQM,"Conduta praticada hoje s\xf3 vira crime por lei de amanh\xe3: na primeira pergunta a resposta \xe9 N\xc3O, o fluxo para e n\xe3o h\xe1 crime para quem agiu hoje. A lei nova s\xf3 alcan\xe7a fatos de amanh\xe3 em diante, salvo se favorecer, que \xe9 o artigo 2\xba.",D.c4J,y.l)
D.dnQ=new C.qK("A lei nova deixou de considerar o fato crime?","Abolitio criminis","Segue","ABOLITIO CRIMINIS. Ningu\xe9m pode ser punido, cessam a execu\xe7\xe3o e os efeitos penais da condena\xe7\xe3o. Os efeitos civis, como indenizar a v\xedtima, continuam.",null)
D.dnN=new C.qK("A lei nova, de qualquer modo, favorece o agente?","Retroage","N\xe3o retroage","LEI BEN\xc9FICA RETROAGE. Aplica-se aos fatos anteriores, ainda que j\xe1 decididos por senten\xe7a transitada em julgado. Quem aplica depois do tr\xe2nsito \xe9 o ju\xedzo da execu\xe7\xe3o, S\xfamula 611 do STF.","LEI SEVERA N\xc3O RETROAGE. Vale a lei do tempo do fato. A lei nova mais dura s\xf3 alcan\xe7a fatos praticados depois dela.")
D.cd6=w([D.dnQ,D.dnN],x.l)
D.cDt=w(["Senten\xe7a definitiva n\xe3o impede a lei ben\xe9fica: o par\xe1grafo \xfanico manda aplicar.","Na abolitio cessam s\xf3 os efeitos penais, os civis permanecem.","N\xe3o confundir abolitio criminis, deixa de ser crime, com lei ben\xe9fica, continua crime s\xf3 melhora."],x.s)
D.aDB=new C.vo(2,"Lei penal no tempo",D.cd6,"Condenado a 4 anos com senten\xe7a definitiva, lei nova reduz a pena para 2 anos: primeira pergunta N\xc3O, segunda SIM, o benef\xedcio volta e alcan\xe7a o condenado. Se a lei nova descriminalizasse, parava j\xe1 na primeira pergunta.",D.cDt,y.Q)
D.dnM=new C.qK("O fato foi praticado durante a vig\xeancia dessa lei?","Segue","Regra geral",null,"FORA DO ARTIGO 3\xba. Fato fora do per\xedodo especial segue a regra geral dos artigos 1\xba e 2\xba, lei do tempo do fato e benef\xedcio retroagindo.")
D.dnP=new C.qK("O per\xedodo acabou ou a circunst\xe2ncia excepcional cessou?","Ultratividade","Vig\xeancia normal","ULTRATIVIDADE. Mesmo com o per\xedodo decorrido ou a circunst\xe2ncia cessada, a lei excepcional ou tempor\xe1ria continua se aplicando ao fato do tempo dela. Esperar o prazo passar n\xe3o apaga a puni\xe7\xe3o.","APLICA\xc7\xc3O NORMAL. A lei especial ainda est\xe1 vigente, ent\xe3o ela se aplica ao fato como qualquer lei em vigor.")
D.cry=w([D.dnM,D.dnP],x.l)
D.cgh=w(["Fim da lei tempor\xe1ria n\xe3o \xe9 abolitio criminis: o artigo 3\xba manda o contr\xe1rio.","Lei tempor\xe1ria tem prazo na pr\xf3pria lei, excepcional dura enquanto durar a situa\xe7\xe3o anormal.","N\xe3o confundir lei excepcional, situa\xe7\xe3o anormal, com lei especial, mat\xe9ria espec\xedfica."],x.s)
D.aDE=new C.vo(3,"Lei excepcional ou tempor\xe1ria",D.cry,"Lei tempor\xe1ria pune com mais rigor furtos durante um grande evento. Furto no evento, processo terminando meses depois: primeira SIM, segunda SIM, vale a lei do evento pela ultratividade.",D.cgh,y.C)
D.dnL=new C.qK("O resultado aconteceu em momento diferente da a\xe7\xe3o ou omiss\xe3o?","Vale a conduta","Mesmo momento",null,"TEMPO \xdaNICO. A\xe7\xe3o e resultado no mesmo momento, esse \xe9 o tempo do crime, sem conflito para resolver.")
D.dnO=new C.qK("\xc9 crime permanente, que se prolonga no tempo, como sequestro?","Enquanto durar","Momento da conduta","ENQUANTO DURAR A PERMAN\xcaNCIA o crime est\xe1 sendo praticado. Lei nova durante a perman\xeancia pode se aplicar, porque a conduta continua.","TEMPO DA A\xc7\xc3O OU OMISS\xc3O. Teoria da atividade: vale o momento da conduta, ainda que o resultado venha depois. Lei aplic\xe1vel e maioridade se contam na conduta.")
D.czf=w([D.dnL,D.dnO],x.l)
D.cBU=w([y.V,"Artigo 4\xba \xe9 tempo, teoria da atividade. Artigo 6\xba \xe9 lugar, teoria da ubiquidade.","Na omiss\xe3o, o tempo \xe9 quando a pessoa devia agir e n\xe3o agiu."],x.s)
D.aDC=new C.vo(4,"Tempo do crime",D.czf,"Disparo em dezembro, morte em janeiro: resultado em momento diferente, n\xe3o \xe9 permanente, tempo do crime \xe9 dezembro. Lei nova mais severa de janeiro n\xe3o alcan\xe7a o disparo, e a idade penal se conta em dezembro.",D.cBU,y.L)
D.dnG=new C.qK("Foi no territ\xf3rio nacional, solo, subsolo, mar territorial de 12 milhas ou espa\xe7o a\xe9reo?","Lei brasileira","Segue","LEI BRASILEIRA, caput do artigo 5\xba, sem preju\xedzo de conven\xe7\xf5es, tratados e regras de direito internacional.",null)
D.dnK=new C.qK("Foi a bordo de embarca\xe7\xe3o ou aeronave brasileira p\xfablica ou a servi\xe7o do governo?","Extens\xe3o do territ\xf3rio","Segue","LEI BRASILEIRA, \xa7 1\xba. Embarca\xe7\xe3o e aeronave p\xfablicas ou a servi\xe7o do governo s\xe3o extens\xe3o do territ\xf3rio nacional onde quer que se encontrem.",null)
D.dnJ=new C.qK("Foi a bordo de embarca\xe7\xe3o ou aeronave brasileira mercante ou privada em alto-mar ou no espa\xe7o a\xe9reo correspondente?","Extens\xe3o do territ\xf3rio","Segue","LEI BRASILEIRA, \xa7 1\xba. A privada brasileira s\xf3 \xe9 extens\xe3o do territ\xf3rio em alto-mar ou no espa\xe7o a\xe9reo correspondente.",null)
D.dnR=new C.qK("Foi a bordo de aeronave ou embarca\xe7\xe3o estrangeira privada em pouso, voo, porto ou mar territorial do Brasil?","Lei brasileira","Fora do artigo 5\xba","LEI BRASILEIRA, \xa7 2\xba. Estrangeira privada que est\xe1 aqui dentro fica sujeita \xe0 lei brasileira.","FORA DO ARTIGO 5\xba. Em regra vale a lei do lugar do crime, e a lei brasileira s\xf3 entra se for caso de extraterritorialidade do artigo 7\xba.")
D.cvN=w([D.dnG,D.dnK,D.dnJ,D.dnR],x.l)
D.cIx=w(["Embaixada estrangeira n\xe3o \xe9 territ\xf3rio do outro pa\xeds: \xe9 brasileiro inviol\xe1vel, quem protege \xe9 a imunidade da pessoa.","Navio privado brasileiro n\xe3o \xe9 territ\xf3rio em qualquer lugar: s\xf3 em alto-mar. O p\xfablico \xe9 onde estiver.","Mar territorial \xe9 12 milhas: zona econ\xf4mica exclusiva n\xe3o \xe9 territ\xf3rio penal."],x.s)
D.aDD=new C.vo(5,"Territorialidade",D.cvN,"Furto em navio mercante brasileiro em alto-mar: N\xc3O, N\xc3O, SIM, lei brasileira pelo \xa7 1\xba. O mesmo furto com o navio atracado em porto estrangeiro: N\xc3O em tudo, fora do artigo 5\xba. Furto em navio estrangeiro privado em porto brasileiro: SIM na \xfaltima, \xa7 2\xba.",D.cIx,y.j)
D.P6=w([D.aDA,D.aDB,D.aDE,D.aDC,D.aDD],x.F)
D.cjE=w(["O que precisa existir antes do fato?","Crime e pena s\xe3o exig\xeancias separadas?","Decreto ou medida provis\xf3ria pode criar crime?","Juiz pode punir por analogia?"],x.s)
D.chx=w(["Legalidade: s\xf3 lei em sentido estrito, aprovada pelo Congresso, define crime e comina pena. Decreto, portaria e medida provis\xf3ria n\xe3o criam crime.","Anterioridade: essa lei precisa existir antes do fato. Lei criada depois n\xe3o volta para punir fato antigo, salvo se favorecer, que \xe9 o artigo 2.","S\xe3o duas prote\xe7\xf5es: sem lei anterior definindo, n\xe3o h\xe1 crime. Sem pena previamente cominada, n\xe3o h\xe1 pena.","Analogia em preju\xedzo da pessoa \xe9 proibida. Analogia em favor dela \xe9 admitida. A lei tamb\xe9m precisa ser clara, tipo penal vago demais fere a legalidade.","A Constitui\xe7\xe3o repete a regra no art. 5\xba, XXXIX."],x.s)
D.chu=w(["Explique sem olhar por que crime e pena aparecem em frases separadas.","Diga um exemplo de conduta de hoje e lei criada amanh\xe3.","Responda de cabe\xe7a: medida provis\xf3ria cria crime? Por qu\xea?"],x.s)
D.cAY=w([y.l,"Anterior vale para o crime e pr\xe9via vale para a pena.","Analogia s\xf3 para favorecer, nunca para punir."],x.s)
D.cgY=w(["Achar que basta existir lei: ela precisa ser anterior e j\xe1 trazer a pena.","Confundir anterioridade com proibi\xe7\xe3o absoluta de retroagir: lei ben\xe9fica retroage pelo artigo 2.","Trocar crime por pena na segunda frase."],x.s)
D.aDK=new C.Hg(1,"Anterioridade da lei penal (legalidade)",y.U,"Olhe as duas frases antes de decorar: a primeira fala de crime, a segunda fala de pena. A palavra que manda nas duas \xe9 anterior, ou pr\xe9via. O artigo inteiro \xe9 uma trava contra puni\xe7\xe3o surpresa.",D.cjE,D.chx,D.chu,D.cAY,D.cgY,y.l)
D.c0S=w(["O que acontece quando a lei nova deixa de considerar o fato crime?","Lei nova mais ben\xe9fica alcan\xe7a fato antigo?","Senten\xe7a definitiva impede o benef\xedcio?","Lei nova mais severa pode retroagir?"],x.s)
D.cmN=w(["Caput, abolitio criminis: a lei posterior deixa de considerar o fato crime. Cessa a execu\xe7\xe3o da pena e os efeitos penais da condena\xe7\xe3o.","Os efeitos civis continuam: a obriga\xe7\xe3o de indenizar a v\xedtima n\xe3o some com a descriminaliza\xe7\xe3o.","Par\xe1grafo \xfanico, lei ben\xe9fica: qualquer favor da lei posterior se aplica aos fatos anteriores, mesmo com senten\xe7a transitada em julgado.","Quem aplica o benef\xedcio depois do tr\xe2nsito em julgado \xe9 o ju\xedzo da execu\xe7\xe3o, S\xfamula 611 do STF.","Lei posterior mais severa nunca retroage. Para ela vale a lei do tempo do fato."],x.s)
D.cET=w(["Diferencie abolitio criminis de lei apenas mais ben\xe9fica.","Explique por que a senten\xe7a definitiva n\xe3o trava o benef\xedcio.","Diga o que cessa e o que continua na descriminaliza\xe7\xe3o."],x.s)
D.c0C=w(["Descriminalizou, efeitos penais cessam.","Favoreceu, retroage mesmo ap\xf3s o tr\xe2nsito em julgado.","Piorou, n\xe3o retroage nunca."],x.s)
D.cqO=w(["Dizer que o tr\xe2nsito em julgado impede a lei ben\xe9fica: o par\xe1grafo \xfanico diz o contr\xe1rio.",y.W,"Confundir abolitio com lei ben\xe9fica: numa deixa de ser crime, na outra continua crime e s\xf3 melhora."],x.s)
D.aDN=new C.Hg(2,"Lei penal no tempo",y.i,"Separe caput e par\xe1grafo \xfanico. O caput apaga o crime, o par\xe1grafo \xfanico melhora a situa\xe7\xe3o de quem j\xe1 praticou o fato. Nos dois casos a lei nova volta no tempo para ajudar.",D.c0S,D.cmN,D.cET,D.c0C,D.cqO,y.Q)
D.cH5=w(["Lei tempor\xe1ria nasce com prazo marcado?","Lei excepcional dura enquanto durar o qu\xea?","Acabou a vig\xeancia, quem praticou o fato escapa?","O fim do prazo \xe9 abolitio criminis?"],x.s)
D.cbJ=w(["Lei tempor\xe1ria nasce com data para acabar escrita nela. Lei excepcional nasce para situa\xe7\xe3o anormal, como guerra, calamidade ou epidemia.","Ultratividade: o fato praticado durante a vig\xeancia continua punido mesmo depois que o per\xedodo acaba ou a circunst\xe2ncia cessa.","Sem isso, bastaria esperar a lei caducar para escapar, e ela perderia a for\xe7a justamente quando mais precisava valer.","N\xe3o fere a regra do artigo 2: aplica-se a lei do tempo do fato, e o fim do prazo n\xe3o significa que o Estado deixou de considerar o fato crime."],x.s)
D.c74=w(["Explique a diferen\xe7a entre lei tempor\xe1ria e lei excepcional com um exemplo de cada.","Diga por que esperar o prazo passar n\xe3o apaga a puni\xe7\xe3o.","Responda de cabe\xe7a: fim da lei tempor\xe1ria \xe9 abolitio? Por qu\xea?"],x.s)
D.csT=w(["Tempor\xe1ria, prazo na lei. Excepcional, circunst\xe2ncia anormal.","Fato durante a vig\xeancia continua punido depois do fim.","Ultratividade vale para as duas."],x.s)
D.c0L=w(["Achar que expirada a lei tempor\xe1ria vale a abolitio criminis: o artigo 3 manda o contr\xe1rio.","Confundir lei excepcional, situa\xe7\xe3o anormal, com lei especial, mat\xe9ria espec\xedfica.","Dizer que a ultratividade s\xf3 vale para a tempor\xe1ria: vale para as duas."],x.s)
D.aDO=new C.Hg(3,"Lei excepcional ou tempor\xe1ria",y.w,"Repare no embora do texto: mesmo depois de acabar, a lei especial continua valendo para o fato do tempo dela. Tempor\xe1ria tem prazo, excepcional depende da circunst\xe2ncia anormal.",D.cH5,D.cbJ,D.c74,D.csT,D.c0L,y.C)
D.caV=w(["O crime se conta pela conduta ou pelo resultado?","E se a v\xedtima morre dias depois do disparo?","Para que serve saber o tempo do crime?","Crime permanente muda a resposta?"],x.s)
D.cjT=w(["Teoria da atividade: considera-se praticado o crime no momento da a\xe7\xe3o ou da omiss\xe3o, ainda que outro seja o momento do resultado.","Exemplo: disparo em dezembro e morte em janeiro. O tempo do crime \xe9 dezembro.","Esse momento decide a lei aplic\xe1vel e a maioridade penal. Lei nova mais severa entre a a\xe7\xe3o e o resultado n\xe3o alcan\xe7a a conduta.",y.D,y.G],x.s)
D.csz=w(["Explique o exemplo do disparo e da morte em meses diferentes.","Diga duas coisas que o tempo do crime decide.","Diferencie tempo do crime, artigo 4, de lugar do crime, artigo 6."],x.s)
D.cHu=w(["Conduta manda no rel\xf3gio, resultado n\xe3o.","Maioridade e lei aplic\xe1vel se contam na a\xe7\xe3o ou omiss\xe3o.","Permanente dura enquanto durar a perman\xeancia."],x.s)
D.cOL=w(["Usar o momento do resultado: essa teoria n\xe3o foi a adotada para o tempo do crime.","Confundir artigo 4, tempo e atividade, com artigo 6, lugar e ubiquidade.","Contar a maioridade na morte da v\xedtima: conta na conduta."],x.s)
D.aDM=new C.Hg(4,"Tempo do crime",y.I,"O artigo escolhe um rel\xf3gio s\xf3: o momento da a\xe7\xe3o ou da omiss\xe3o. O resultado pode vir depois e n\xe3o muda esse rel\xf3gio. Guarde o nome da teoria, atividade.",D.caV,D.cjT,D.csz,D.cHu,D.cOL,y.L)
D.cjd=w(["Crime no Brasil se julga pela lei de quem?","Navio brasileiro p\xfablico \xe9 territ\xf3rio onde estiver?","E o navio brasileiro privado em porto estrangeiro?","Navio estrangeiro privado em porto brasileiro cai em qual lei?"],x.s)
D.cvY=w(["Regra geral, territorialidade: crime no territ\xf3rio nacional, solo, subsolo, mar territorial de 12 milhas e espa\xe7o a\xe9reo, se julga pela lei brasileira, respeitados tratados internacionais.","Par\xe1grafo 1\xba: embarca\xe7\xe3o e aeronave brasileiras p\xfablicas ou a servi\xe7o do governo s\xe3o extens\xe3o do territ\xf3rio onde quer que estejam.","Par\xe1grafo 1\xba, segunda parte: as brasileiras mercantes ou privadas s\xf3 s\xe3o extens\xe3o em alto-mar ou no espa\xe7o a\xe9reo correspondente. Em porto estrangeiro vale, em regra, a lei daquele pa\xeds.","Par\xe1grafo 2\xba: crime a bordo de aeronave estrangeira privada em pouso ou voo no Brasil, ou de embarca\xe7\xe3o estrangeira privada em porto ou mar territorial brasileiro, tamb\xe9m cai na lei brasileira.","Embaixada n\xe3o \xe9 territ\xf3rio estrangeiro: \xe9 territ\xf3rio brasileiro inviol\xe1vel, e quem protege o diplomata \xe9 a imunidade da pessoa."],x.s)
D.ccB=w(["Explique os tr\xeas blocos do artigo sem olhar.","Compare navio p\xfablico brasileiro e navio privado brasileiro em alto-mar e em porto estrangeiro.","Diga por que embaixada n\xe3o \xe9 territ\xf3rio do outro pa\xeds."],x.s)
D.cKy=w(["Territ\xf3rio nacional, lei brasileira.","Bandeira p\xfablica acompanha sempre, privada s\xf3 em alto-mar.","Estrangeiro privado aqui dentro, lei brasileira."],x.s)
D.c6i=w(["Dizer que embaixada estrangeira \xe9 territ\xf3rio do pa\xeds dela: \xe9 brasileiro inviol\xe1vel.",y.o,"Confundir mar territorial de 12 milhas com zona econ\xf4mica exclusiva, que n\xe3o \xe9 territ\xf3rio penal."],x.s)
D.aDL=new C.Hg(5,"Territorialidade",y.O,"Leia em tr\xeas blocos: caput, crime no territ\xf3rio nacional. Par\xe1grafo 1\xba, navio e aeronave brasileiros como extens\xe3o. Par\xe1grafo 2\xba, estrangeiro privado que est\xe1 aqui dentro.",D.cjd,D.cvY,D.ccB,D.cKy,D.c6i,y.j)
D.Ps=w([D.aDK,D.aDN,D.aDO,D.aDM,D.aDL],x.B)
D.bZy=new C.jL("Frase do artigo","N\xe3o h\xe1 crime sem lei anterior que o defina.","N\xe3o h\xe1 pena sem pr\xe9via comina\xe7\xe3o legal.")
D.bZB=new C.jL("O que a lei precisa fazer antes","Definir a conduta como crime.","Prever a pena daquele crime.")
D.bZr=new C.jL("Se faltar","N\xe3o h\xe1 crime para punir.","N\xe3o h\xe1 pena para aplicar.")
D.bZE=new C.jL("Nome da prote\xe7\xe3o","Legalidade e anterioridade da conduta.","Legalidade e anterioridade da san\xe7\xe3o.")
D.bZp=new C.jL("Quem pode criar","S\xf3 lei do Congresso, nunca decreto, portaria ou medida provis\xf3ria.","S\xf3 lei do Congresso, com a pena cominada antes do fato.")
D.c6P=w([D.bZy,D.bZB,D.bZr,D.bZE,D.bZp],x.W)
D.cNI=w(["Achar que basta existir lei: precisa ser anterior e trazer a pena.","Trocar crime por pena na segunda frase.","Esquecer que lei ben\xe9fica posterior retroage pelo artigo 2."],x.s)
D.aDm=new C.Hc(1,"Anterioridade da lei penal (legalidade)",y.U,"Crime","Pena",D.c6P,"As duas frases s\xe3o duas travas: a primeira impede inventar crime depois do fato, a segunda impede inventar ou agravar pena sem previs\xe3o anterior. Analogia s\xf3 vale para favorecer.",D.cNI,y.l)
D.bZm=new C.jL("O que a lei nova faz","Deixa de considerar o fato crime.","Mant\xe9m o crime, mas favorece de qualquer modo.")
D.bZD=new C.jL("Efeito na pena","Cessa a execu\xe7\xe3o da pena.","Melhora a situa\xe7\xe3o, como pena menor ou novo benef\xedcio.")
D.bZk=new C.jL("Efeitos da condena\xe7\xe3o","Cessam os efeitos penais, os civis continuam.","Aplica-se ao fato anterior, mesmo ap\xf3s o tr\xe2nsito em julgado.")
D.bZi=new C.jL("Onde est\xe1 no artigo","Caput.","Par\xe1grafo \xfanico.")
D.bZo=new C.jL("E a lei severa","N\xe3o \xe9 abolitio, porque n\xe3o descriminaliza.","N\xe3o retroage nunca, vale a lei do tempo do fato.")
D.cg3=w([D.bZm,D.bZD,D.bZk,D.bZi,D.bZo],x.W)
D.cQv=w(["Senten\xe7a definitiva n\xe3o impede a lei ben\xe9fica.","Na abolitio s\xf3 cessam os efeitos penais, os civis ficam.","N\xe3o confundir deixar de ser crime com continuar crime e s\xf3 melhorar."],x.s)
D.aDl=new C.Hc(2,"Lei penal no tempo",y.i,"Abolitio criminis","Lei ben\xe9fica",D.cg3,"Descriminalizar apaga os efeitos penais. Favorecer volta no tempo e alcan\xe7a at\xe9 senten\xe7a definitiva. Piorar n\xe3o volta nunca.",D.cQv,y.Q)
D.bZx=new C.jL("Como nasce","Com prazo de dura\xe7\xe3o marcado na pr\xf3pria lei.","Para uma situa\xe7\xe3o anormal, como guerra, calamidade ou epidemia.")
D.bZu=new C.jL("Quando acaba","Na data prevista.","Quando cessam as circunst\xe2ncias que a determinaram.")
D.bZj=new C.jL("Fato durante a vig\xeancia","Continua punido depois do prazo, pela ultratividade.","Continua punido depois da emerg\xeancia, pela ultratividade.")
D.bZw=new C.jL("Fim da lei \xe9 abolitio","N\xe3o, o artigo 3 manda aplicar a lei do tempo do fato.","N\xe3o, pelo mesmo motivo.")
D.bZq=new C.jL("N\xe3o confundir com","Lei comum sem prazo.","Lei especial, que trata de mat\xe9ria espec\xedfica.")
D.cl9=w([D.bZx,D.bZu,D.bZj,D.bZw,D.bZq],x.W)
D.cMk=w(["Fim da lei tempor\xe1ria n\xe3o \xe9 abolitio criminis.","Excepcional \xe9 situa\xe7\xe3o anormal, especial \xe9 mat\xe9ria espec\xedfica.","Ultratividade vale para as duas, n\xe3o s\xf3 para a tempor\xe1ria."],x.s)
D.aDo=new C.Hc(3,"Lei excepcional ou tempor\xe1ria",y.w,"Lei tempor\xe1ria","Lei excepcional",D.cl9,"Muda o motivo de nascer e de acabar, mas o efeito \xe9 igual: quem praticou o fato durante a vig\xeancia responde por aquela lei mesmo depois do fim.",D.cMk,y.C)
D.bZz=new C.jL("\xc9 o tempo do crime","Sim, teoria da atividade.","N\xe3o, ainda que aconte\xe7a em outro momento.")
D.bZl=new C.jL("Exemplo do disparo","Disparo em dezembro marca o tempo do crime.","Morte em janeiro n\xe3o muda o tempo do crime.")
D.bZn=new C.jL("Lei aplic\xe1vel","A do momento da conduta, se a nova for mais severa.","Lei nova severa do resultado n\xe3o alcan\xe7a a conduta.")
D.bZv=new C.jL("Maioridade penal","Conta no momento da conduta.","N\xe3o conta no momento do resultado.")
D.bZt=new C.jL("Crime permanente","A conduta se prolonga enquanto durar a perman\xeancia.","O resultado acompanha a perman\xeancia, sem virar o rel\xf3gio da regra geral.")
D.c18=w([D.bZz,D.bZl,D.bZn,D.bZv,D.bZt],x.W)
D.c7Y=w([y.V,"Artigo 4 \xe9 tempo e atividade, artigo 6 \xe9 lugar e ubiquidade.","Na omiss\xe3o, o tempo \xe9 quando devia agir e n\xe3o agiu."],x.s)
D.aDp=new C.Hc(4,"Tempo do crime",y.I,"A\xe7\xe3o ou omiss\xe3o","Resultado",D.c18,"O rel\xf3gio do artigo 4 marca a conduta. Resultado posterior importa para consuma\xe7\xe3o e prova, mas n\xe3o desloca o tempo do crime. Lugar do crime \xe9 outro artigo, o 6, com a teoria da ubiquidade.",D.c7Y,y.L)
D.bZs=new C.jL("\xc9 extens\xe3o do territ\xf3rio","Onde quer que se encontre.","S\xf3 em alto-mar ou no espa\xe7o a\xe9reo correspondente.")
D.bZh=new C.jL("Em porto estrangeiro","Continua extens\xe3o do territ\xf3rio brasileiro.","Em regra vale a lei daquele pa\xeds.")
D.bZA=new C.jL("Em alto-mar","Lei brasileira.","Lei brasileira.")
D.bZg=new C.jL("A servi\xe7o do governo","Entra na regra da p\xfablica, extens\xe3o onde estiver.","Se for mercante ou privada sem servi\xe7o do governo, vale a regra limitada.")
D.bZC=new C.jL("E a estrangeira privada aqui","N\xe3o \xe9 este lado da tabela: pelo \xa7 2\xba, em pouso, voo, porto ou mar territorial do Brasil, cai na lei brasileira.","Mesma regra do \xa7 2\xba para a estrangeira privada que est\xe1 aqui dentro.")
D.cOV=w([D.bZs,D.bZh,D.bZA,D.bZg,D.bZC],x.W)
D.cNM=w(["Embaixada estrangeira \xe9 territ\xf3rio brasileiro inviol\xe1vel, n\xe3o territ\xf3rio do outro pa\xeds.","Navio privado brasileiro n\xe3o \xe9 territ\xf3rio em qualquer lugar, s\xf3 em alto-mar.","Mar territorial de 12 milhas n\xe3o se confunde com zona econ\xf4mica exclusiva."],x.s)
D.aDn=new C.Hc(5,"Territorialidade",y.O,"Brasileira p\xfablica","Brasileira privada",D.cOV,"Territ\xf3rio nacional manda pela lei brasileira. A bandeira p\xfablica leva o territ\xf3rio junto para qualquer lugar, a privada brasileira s\xf3 em alto-mar, e a estrangeira privada que est\xe1 aqui dentro tamb\xe9m cai na lei brasileira pelo par\xe1grafo 2\xba.",D.cNM,y.j)
D.PB=w([D.aDm,D.aDl,D.aDo,D.aDp,D.aDn],x.u)
D.ctt=w([],x.x)
D.FB=w([],x.a)
D.abG=w([],x.Q)
D.abF=w([],x.b)
D.aLb=new A.bw(0,B.ap,B.YR,B.hR,18)
D.Qi=w([D.aLb],A.K("q<bw>"))
D.c_V=w(["Trava comum: achar que basta existir lei. N\xe3o basta, a lei precisa ser anterior ao fato e j\xe1 trazer a pena prevista.","Trava comum: confundir crime com pena. S\xe3o duas exig\xeancias separadas, uma em cada frase do artigo.","Trava comum: pensar que decreto, portaria ou medida provis\xf3ria criam crime. N\xe3o criam, lei aqui \xe9 lei aprovada pelo Congresso.","Trava comum: analogia. Usar lei parecida para punir \xe9 proibido. Analogia s\xf3 vale para favorecer a pessoa."],x.s)
D.chX=w(["Explique, sem olhar, por que a lei precisa vir antes do fato.","Qual \xe9 a diferen\xe7a entre a primeira e a segunda frase do artigo?","Por que medida provis\xf3ria n\xe3o pode criar crime?","Quando a analogia \xe9 permitida no Direito Penal?"],x.s)
D.c4s=w(["Dizer que a lei posterior nunca alcan\xe7a fato antigo: alcan\xe7a se favorecer, artigo 2.","Trocar crime por pena na segunda frase.","Achar que lei vaga e confusa serve: a lei precisa ser certa e clara."],x.s)
D.aDv=new C.He(1,"Anterioridade da lei penal (legalidade)",y.U,"Ningu\xe9m pode ser punido por uma regra que ainda n\xe3o existia. Antes de a pessoa fazer qualquer coisa, j\xe1 precisa existir uma lei dizendo duas coisas: aquilo \xe9 crime e a pena \xe9 esta. Sem aviso anterior, n\xe3o h\xe1 puni\xe7\xe3o.","\xc9 como o jogo que s\xf3 pode punir a falta que j\xe1 estava na regra antes da partida come\xe7ar. O juiz n\xe3o pode inventar uma falta nova no meio do jogo e expulsar o jogador por ela.","Hoje uma conduta n\xe3o \xe9 crime. Amanh\xe3 o Congresso cria uma lei tornando essa conduta crime. Quem fez a conduta hoje n\xe3o responde por ela, porque quando fez n\xe3o havia lei. A lei nova s\xf3 vale para fatos de amanh\xe3 em diante, salvo se favorecer, que \xe9 o artigo 2.",D.c_V,D.chX,D.c4s,y.l)
D.cke=w(["Trava comum: confundir abolitio criminis com lei mais ben\xe9fica. Na abolitio, deixa de ser crime. Na lei ben\xe9fica, continua crime, s\xf3 melhora a situa\xe7\xe3o.","Trava comum: achar que tr\xe2nsito em julgado trava tudo. N\xe3o trava, o par\xe1grafo \xfanico manda aplicar a lei ben\xe9fica mesmo assim.","Trava comum: pensar que cessam todos os efeitos. Cessam os penais, a obriga\xe7\xe3o de indenizar a v\xedtima continua.",y.T],x.s)
D.c3X=w(["Explique a diferen\xe7a entre abolitio criminis e lei mais ben\xe9fica.","Por que a lei severa nova n\xe3o volta no tempo?","O que acontece com a indeniza\xe7\xe3o \xe0 v\xedtima quando o crime \xe9 abolido?","Quem aplica o benef\xedcio depois do tr\xe2nsito em julgado?"],x.s)
D.c1X=w(["Dizer que senten\xe7a definitiva impede a lei ben\xe9fica: n\xe3o impede.","Achar que cessam os efeitos civis junto com os penais: s\xf3 os penais cessam.","Confundir lei ben\xe9fica com abolitio criminis."],x.s)
D.aDw=new C.He(2,"Lei penal no tempo",y.i,"Se a lei nova ajuda a pessoa, ela volta no tempo e ajuda quem j\xe1 fez o fato, mesmo quem j\xe1 foi condenado de forma definitiva. Se a lei nova piora, ela s\xf3 vale para o futuro. E se a lei nova diz que aquilo nem crime \xe9 mais, a puni\xe7\xe3o acaba.","\xc9 como a promo\xe7\xe3o da loja que vale tamb\xe9m para quem comprou ontem, mas o aumento de pre\xe7o de hoje n\xe3o pode ser cobrado de quem comprou ontem. Benef\xedcio volta, preju\xedzo n\xe3o.","Uma pessoa foi condenada a 4 anos e a senten\xe7a j\xe1 transitou em julgado. Depois, uma lei nova reduz a pena desse crime para 2 anos. Ela recebe o benef\xedcio mesmo assim. Se a lei nova descriminalizar a conduta, a execu\xe7\xe3o da pena e os efeitos penais cessam.",D.cke,D.c3X,D.c1X,y.Q)
D.cd4=w(["Trava comum: lei tempor\xe1ria tem prazo marcado na pr\xf3pria lei. Lei excepcional dura enquanto durar a situa\xe7\xe3o anormal.","Trava comum: achar que o fim da lei \xe9 abolitio criminis. N\xe3o \xe9, o Estado n\xe3o deixou de considerar o fato crime, s\xf3 o per\xedodo especial terminou.","Trava comum: pensar que isso fere a proibi\xe7\xe3o de retroagir para prejudicar. N\xe3o fere, aplica-se a lei do tempo do fato.","O nome t\xe9cnico \xe9 ultratividade: a lei continua produzindo efeito depois de acabar, para os fatos do tempo dela."],x.s)
D.cjw=w(["Qual \xe9 a diferen\xe7a entre lei tempor\xe1ria e lei excepcional?","Por que o fim do prazo n\xe3o apaga a puni\xe7\xe3o?","Isso \xe9 exce\xe7\xe3o ao artigo 2? Explique.","D\xea um exemplo seu de lei tempor\xe1ria."],x.s)
D.c9n=w(["Aplicar abolitio criminis quando a lei tempor\xe1ria expira: o artigo 3 manda o contr\xe1rio.","Confundir lei excepcional com lei especial: especial trata de mat\xe9ria espec\xedfica, excepcional nasce de situa\xe7\xe3o anormal.","Dizer que a ultratividade s\xf3 vale para lei tempor\xe1ria: vale para as duas."],x.s)
D.aDy=new C.He(3,"Lei excepcional ou tempor\xe1ria",y.w,"Lei feita para um per\xedodo curto ou para uma emerg\xeancia continua valendo para quem praticou o fato naquele per\xedodo, mesmo depois que ela acaba. Ningu\xe9m escapa s\xf3 esperando o prazo passar.","\xc9 como a regra especial do campeonato: quem fez a falta durante o torneio responde pela regra do torneio, mesmo se o julgamento acontecer depois que o campeonato terminou.","Uma lei tempor\xe1ria pune com mais rigor furtos durante um grande evento. Quem furtou no evento responde por essa lei, ainda que o processo s\xf3 termine meses depois do evento. O mesmo vale para lei excepcional de guerra, calamidade ou epidemia.",D.cd4,D.cjw,D.c9n,y.C)
D.clx=w(["Trava comum: usar o momento do resultado. O C\xf3digo adotou a teoria da atividade, a\xe7\xe3o ou omiss\xe3o.","Trava comum: confundir tempo do crime, artigo 4, com lugar do crime, artigo 6, que usa a teoria da ubiquidade.",y.D,y.G],x.s)
D.cwd=w(["Explique a teoria da atividade com um exemplo seu.","Se a v\xedtima morre dias depois, qual lei se aplica?","A idade penal se conta na a\xe7\xe3o ou no resultado?","O que muda no crime permanente?"],x.s)
D.c6j=w(["Usar a teoria do resultado para o tempo do crime: n\xe3o foi a adotada.","Confundir artigo 4, tempo, com artigo 6, lugar do crime.","Contar a maioridade na morte da v\xedtima: conta na a\xe7\xe3o."],x.s)
D.aDz=new C.He(4,"Tempo do crime",y.I,"O rel\xf3gio do crime marca a hora em que a pessoa agiu, ou deixou de agir quando devia, e n\xe3o a hora em que o resultado aconteceu. \xc9 a a\xe7\xe3o que conta para saber quando o crime foi praticado.","\xc9 como a foto do momento em que a pedra \xe9 atirada. O vidro pode quebrar um segundo depois, mas o ato aconteceu no arremesso, e \xe9 esse instante que a lei olha.","Disparo feito em dezembro, v\xedtima morre em janeiro. O tempo do crime \xe9 dezembro. Se entre dezembro e janeiro entrar lei nova mais severa, vale a lei de dezembro. A maioridade do agente tamb\xe9m se conta em dezembro, na a\xe7\xe3o.",D.clx,D.cwd,D.c6j,y.L)
D.cEy=w(["Trava comum: embaixada estrangeira n\xe3o \xe9 territ\xf3rio do outro pa\xeds. \xc9 territ\xf3rio brasileiro inviol\xe1vel, e quem protege o diplomata \xe9 a imunidade da pessoa.","Trava comum: territ\xf3rio \xe9 solo, subsolo, mar territorial de 12 milhas e espa\xe7o a\xe9reo. Zona econ\xf4mica exclusiva n\xe3o \xe9 territ\xf3rio penal.","Trava comum: navio privado brasileiro n\xe3o \xe9 territ\xf3rio em qualquer lugar, s\xf3 em alto-mar. O p\xfablico \xe9 extens\xe3o onde estiver.","Tratados e regras de direito internacional podem afastar a lei brasileira em casos previstos."],x.s)
D.c05=w(["Explique a diferen\xe7a entre o par\xe1grafo 1\xba e o par\xe1grafo 2\xba.","Por que embaixada n\xe3o \xe9 territ\xf3rio estrangeiro?","Navio privado brasileiro em porto estrangeiro, lei de quem?","O que entra no territ\xf3rio nacional para o Direito Penal?"],x.s)
D.c_7=w(["Dizer que embaixada \xe9 territ\xf3rio do pa\xeds dela: \xe9 inviol\xe1vel, mas continua brasileira.",y.o,"Confundir mar territorial, 12 milhas, com zona econ\xf4mica exclusiva."],x.s)
D.aDx=new C.He(5,"Territorialidade",y.O,"Crime cometido no Brasil se julga pela lei brasileira. Navio e avi\xe3o do governo brasileiro carregam um peda\xe7o do Brasil junto, onde estiverem. Navio e avi\xe3o privados brasileiros s\xf3 s\xe3o peda\xe7o do Brasil em alto-mar ou no espa\xe7o a\xe9reo correspondente. E crime em navio ou avi\xe3o estrangeiro privado que est\xe1 aqui tamb\xe9m cai na lei brasileira.","Pense no territ\xf3rio como a casa. Quem comete crime dentro da casa responde pela regra da casa. O carro oficial da casa leva a regra junto para qualquer lugar. O carro particular s\xf3 leva a regra quando est\xe1 na estrada de ningu\xe9m, o alto-mar. E o carro do vizinho estacionado na sua garagem fica sujeito \xe0 regra da sua casa.","Furto dentro de navio mercante brasileiro em alto-mar: lei brasileira. O mesmo furto com o navio atracado em porto estrangeiro: em regra, lei do porto. Furto em navio estrangeiro privado em porto brasileiro: lei brasileira, par\xe1grafo 2\xba.",D.cEy,D.c05,D.c_7,y.j)
D.aek=w([D.aDv,D.aDw,D.aDy,D.aDz,D.aDx],x.k)
D.b9w=new N.a7C(2)
D.cZc=new A.dz([0,Y.uI,1,D.b9w],A.K("dz<o,yv>"))
D.d5n=new C.Xu(null,null)
D.del=new A.B(B.jJ,D.xW,null)
D.eja=new A.E("Sem conte\xfado neste t\xf3pico.",null,B.eP,null,null,null,null,null,null,null,null)
D.deK=new A.B(Aw.kq,D.eja,null)
D.e97=new A.E("Modo revis\xe3o: responda de cabe\xe7a e toque no passo para conferir.",null,U.bh,null,null,null,null,null,null,null,null)
D.dfu=new A.B(B.ce,D.e97,null)
D.egS=new A.E("Nenhum fluxograma encontrado.",null,A5.mK,null,null,null,null,null,null,null,null)
D.dfv=new A.B(B.i9,D.egS,null)
D.e7R=new A.E("Modo revis\xe3o: responda de cabe\xe7a e toque para conferir.",null,U.bh,null,null,null,null,null,null,null,null)
D.dfw=new A.B(An.m7,D.e7R,null)
D.bvv=new A.a4(Ao.qT,26,B.aj,null,null,null)
D.dfY=new A.B(Am.kr,D.bvv,null)
D.B8=new C.LK(0,"conceitos")
D.dwS=new A.Y(D.B8,"Conceitual")
D.tf=new C.LK(1,"cornell")
D.dwT=new A.Y(D.tf,"Cornell")
D.tg=new C.LK(2,"feynman")
D.dwU=new A.Y(D.tg,"Feynman")
D.azB=new C.LK(3,"sq3r")
D.dwV=new A.Y(D.azB,"SQ3R")
D.azC=new C.LK(4,"comparativas")
D.dwW=new A.Y(D.azC,"Comparativas")
D.azD=new C.LK(5,"fluxograma")
D.dwX=new A.Y(D.azD,"Fluxograma")
D.dAk=new A.aG(B.kg,Bz.r7,"CIV")
D.dAn=new A.aG(B.dO,Ap.yC,"DESP")
D.dAr=new A.aG(B.dF,AP.p0,"TRIB")
D.dAt=new A.aG(B.qu,B.Ed,"PREV")
D.dAx=new A.aG("M\xe9todo","Conceitual","Domine os conceitos. Fixe o essencial.")
D.dAB=new A.aG(Av.xr,Br.uV,"EMP")
D.bpg=new A.ag(984875,"MaterialIcons",!1)
D.dAI=new A.aG(B.xJ,D.bpg,"PT")
D.dAW=new A.aG(B.dO,B.Lq,"assets/images/fluxogramas-painel.webp")
D.dB1=new A.aG(B.oE,AG.OB,"DH")
D.dB2=new A.aG(B.xn,F.Oq,"FIN")
D.dB4=new A.aG(B.cW,B.c9,"LPE")
D.dBb=new A.aG(B.bj,B.hI,"assets/images/cornell-painel.webp")
D.dBd=new A.aG(B.ei,Bs.uX,"AMB")
D.dBe=new A.aG(B.bj,B.bW,"PC")
D.dBu=new A.aG("Tabelas","Comparativas","Compare lado a lado sem confundir.")
D.dBy=new A.aG(B.aj,V.qn,"assets/images/praticar/resumos-hero.webp")
D.dBC=new A.aG(B.fG,B.ch,"FORM")
D.dBF=new A.aG(B.fG,B.oF,"assets/images/sq3r-painel.webp")
D.dBR=new A.aG(As.j7,Bx.lr,"PORT")
D.dC3=new A.aG(B.KK,B.uW,"POL")
D.dCi=new A.aG("M\xe9todo","Cornell","Perguntas, anota\xe7\xf5es e s\xedntese para revisar.")
D.dCm=new A.aG(B.qk,B.e8,"CF")
D.bnI=new A.ag(61474,"MaterialIcons",!1)
D.dCr=new A.aG(B.kd,D.bnI,"TRAB")
D.dCu=new A.aG(B.iB,B.en,"PEN")
D.dCz=new A.aG(B.cD,B.e8,"PP")
D.dCL=new A.aG("M\xe9todo","Feynman","Explique simples e descubra as lacunas.")
D.dCU=new A.aG("M\xe9todo","Fluxogramas","Se acontecer isso, o caminho \xe9 este.")
D.dD_=new A.aG(B.j4,B.p_,"INT")
D.dD0=new A.aG(B.ai,B.k9,"assets/images/feynman-painel.webp")
D.dD2=new A.aG(B.ka,Ap.yx,"URB")
D.dDc=new A.aG("M\xe9todo","SQ3R","Explore, pergunte, leia, recite e revise.")
D.dDe=new A.aG(B.oC,B.fu,"TEO")
D.dDf=new A.aG(B.jc,B4.nu,"ADM")
D.dDh=new A.aG(B.oE,B.os,"assets/images/comparativas-painel.webp")
D.dDt=new A.aG(B.aj,B.aK,"RES")
D.dDy=new A.aG(B.kg,B.Oo,"CONC")
D.AP=new A.E("Abrir",null,B.he,null,null,null,null,null,null,null,null)
D.cPK=w([D.a3w,B.O,D.AP,P.p6],x.p)
D.dHL=new A.aU(B.F,B.d,B.E,B.j,null,B.i,null,0,D.cPK,null)
D.dJ8=new C.aCf(null)
D.dJ9=new C.aCg(null)
D.dJo=new C.aCh(null)
D.dJp=new C.aCi(null)
D.dJq=new C.aCk(null)
D.atu=new A.ao(48,52)
D.dO2=new A.ac(44,44,F.a2Y,null)
D.dRi=new N.QC(B.A,B.A,B.A,B.A,O.of,O.of,B.cJ)
D.dVz=new A.t(!0,W.e4,null,null,null,null,14,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dVB=new A.t(!0,B.f,null,null,null,null,17,B.ao,null,0.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dVX=new A.t(!0,B.a4,null,null,null,null,15,B.q,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dW3=new A.t(!0,B.f,null,null,null,null,13,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dWg=new A.t(!0,B.L,null,null,null,null,26,B.e7,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.pH=new A.t(!0,B.a4,null,null,null,null,15,null,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dYs=new A.t(!0,B.ey,null,null,null,null,10.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dYO=new A.t(!0,B.bb,null,null,null,null,15,B.q,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.TM=new A.t(!0,B.a4,null,null,null,null,15,null,B.bx,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dZy=new A.t(!0,B.f,null,null,null,null,24,B.ao,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Zq=new A.F(1,0.9254901960784314,0.9882352941176471,0.796078431372549,B.p)
D.e_B=new A.t(!0,D.Zq,null,null,null,null,12,B.Y,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.avJ=new A.t(!0,B.m2,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e0g=new A.t(!0,Bu.C7,null,null,null,null,12,B.Y,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e0h=new A.t(!0,B.a2,null,null,null,null,10,null,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.avX=new A.t(!0,D.n2,null,null,null,null,13,B.Y,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1l=new A.t(!0,B.f,null,null,null,null,16,B.q,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,Ax.a9T,null,null,null)
D.e1z=new A.t(!0,B.f,null,null,null,null,16,B.q,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2r=new A.t(!0,B.L,null,null,null,null,12,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.awi=new A.t(!0,B.f,null,null,null,null,15,null,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3A=new A.t(!0,B.u1,null,null,null,null,12,B.Y,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.AI=new A.t(!0,W.e4,null,null,null,null,12,B.Y,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e4D=new A.t(!0,D.n2,null,null,null,null,16,B.q,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.awN=new A.t(!0,B.bb,null,null,null,null,13,B.Y,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5K=new A.t(!0,B.a2,null,null,null,null,9.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e6m=new A.t(!0,B.bb,null,null,null,null,16,B.q,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e6I=new A.t(!0,B.hI,null,null,null,null,15,B.q,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e78=new A.t(!0,B.f,null,null,null,null,15,B.q,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7f=new A.t(!0,B.a2,null,null,null,null,14,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dXU=new A.t(!0,D.Zq,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7O=new A.E("Fluxograma, responda SIM ou N\xc3O e siga o caminho",null,D.dXU,null,null,null,null,null,null,null,null)
D.pO=new A.E("Exportar PDF",null,null,null,null,null,null,null,null,null,null)
D.e_K=new A.t(!0,B.m5,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e94=new A.E("M\xe9todo Feynman, explique simples e descubra as lacunas",null,D.e_K,null,null,null,null,null,null,null,null)
D.e23=new A.t(!0,B.a2,null,null,null,null,12.5,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e9q=new A.E("O acervo de resumos jur\xeddicos \xe9 atualizado constantemente com doutrina selecionada, jurisprud\xeancia recente e foco em aprova\xe7\xe3o.",null,D.e23,null,null,null,null,null,null,null,null)
D.eb_=new A.E("Nenhuma disciplina fundamental com esse nome.",null,R.f2,null,null,null,null,null,null,null,null)
D.avh=new A.t(!0,B.bj,null,null,null,null,13,B.Y,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eds=new A.E("Anota\xe7\xf5es",null,D.avh,null,null,null,null,null,null,null,null)
D.ees=new A.E("Abrindo o resumo...",null,Ah.mM,null,null,null,null,null,null,null,null)
D.egJ=new A.E("N\xe3o foi poss\xedvel abrir",null,Ag.bS,null,null,null,null,null,null,null,null)
D.ehn=new A.E("Disciplinas fundamentais para estudo di\xe1rio:",null,R.f2,null,null,null,null,null,null,null,null)
D.ehH=new A.E("Perguntas",null,D.avh,null,null,null,null,null,null,null,null)
D.e3P=new A.t(!0,D.n2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ejC=new A.E("Fechar",null,D.e3P,null,null,null,null,null,null,null,null)
D.elR=new A.E("Pesquisar fluxograma",null,B.bA,null,null,null,null,null,null,null,null)
D.dVT=new A.t(!0,B.XS,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.elZ=new A.E("M\xe9todo Cornell, perguntas, anota\xe7\xf5es e s\xedntese",null,D.dVT,null,null,null,null,null,null,null,null)
D.enP=new A.E("Percorrer de novo",null,null,null,null,null,null,null,null,null,null)
D.f44=new A.z("feynman-cp-exportar-pdf-todos",x.O)
D.f47=new A.z("resumos-areas-carrossel",x.O)
D.f4u=new A.z("resumos-capa-materia-codigo",x.O)
D.f4G=new A.z("resumos-temas-progresso-barra",x.O)
D.f58=new A.z("resumos-busca",x.O)
D.f5T=new A.z("resumos-areas-todas",x.O)
D.f69=new A.z("resumos-ouvir",x.O)
D.f6o=new A.z("resumos-temas-progresso",x.O)
D.f75=new A.z("fluxograma-cp-resultado",x.O)
D.ayJ=new A.z("resumos-alerta-prova",x.O)
D.f7H=new A.z("cornell-cp-modo-revisao",x.O)
D.f7T=new A.z("conceituais-cp-barra",x.O)
D.f7V=new A.z("cornell-cp-exportar-pdf-todos",x.O)
D.f81=new A.z("fluxograma-cp-recomecar",x.O)
D.f85=new A.z("fluxograma-cp-exportar-pdf-todos",x.O)
D.f87=new A.z("fluxograma-codigo-penal-secao",x.O)
D.f8u=new A.z("fluxograma-cp-busca-campo",x.O)
D.f8B=new A.z("fluxograma-cp-sim",x.O)
D.f8S=new A.z("resumos-continuar",x.O)
D.f9s=new A.z("fluxograma-cp-nao",x.O)
D.f9Q=new A.z("cornell-codigo-penal-secao",x.O)
D.fag=new A.z("resumos-tentar-de-novo",x.O)
D.ayP=new A.z("resumos-atlas-vazio",x.O)
D.faG=new A.z("resumos-estatisticas-metodo",x.O)
D.faH=new A.z("conceituais-codigo-penal-secao",x.O)
D.fb0=new A.z("resumos-erro-topico",x.O)
D.fbh=new A.z("feynman-codigo-penal-secao",x.O)
D.fbp=new A.z("resumo-concluir",x.O)
D.fbH=new A.z("resumos-folha-risquinho",x.O)
D.fdc=new A.z("resumos-carregando-topico",x.O)
D.fef=new A.z("conceituais-cp-progresso",x.O)
D.feg=new A.z("feynman-cp-modo-revisao",x.O)
D.feq=new A.z("resumos-areas-ver-todos",x.O)
D.feu=new A.z("resumos-em-alta-vazio",x.O)
D.feV=new Ad.RI(1,B.d3,null)
D.feW=new Ad.RI(32,B.a0,null)})();(function staticFields(){$.a30=A.H(x.N,A.K("lv"))
$.dUC=A.H(x.N,A.K("a9<lv?>"))})()};
(a=>{a["Izku3UYNmB0WYnZqQrsvSD3DTJU="]=a.current})($__dart_deferred_initializers__);