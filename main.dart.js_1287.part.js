((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,Aq,W,P,Ar,As,At,L,Au,Av,X,A2,Aw,Ax,Ay,Ab,Az,AA,AB,AC,AD,H,G,Q,AE,AF,AG,AH,A3,C={
dTD(d,e,f,g,h,i,j){return new C.Tt(d,j,h,i,g,e,f,null)},
k9(d){var w
switch(d){case"cornell":w=D.dAB
break
case"feynman":w=D.dCq
break
case"sq3r":w=D.dB4
break
case"comparativas":w=D.dCH
break
case"fluxograma":w=D.dAl
break
default:w=D.dAY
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
CC(d){var w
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
Cw(d){var w=d.d
if(w==null)w=""
return new A.ab(A.a([d.a,d.b,d.c,w],x.s),A.eca(),x.e).a3(0,"|")},
zu(d){var w,v,u,t,s,r,q,p=null,o=A.a(d.split("|"),x.s)
if(J.aq(o)<4)return p
try{v=o
u=A.a2(v).i("ab<1,c>")
t=A.G(new A.ab(v,A.ec9(),u),u.i("at.E"))
w=t
if(J.w(w,1).length===0||J.w(w,2).length===0)return p
v=J.w(w,0)
u=J.w(w,1)
s=J.w(w,2)
r=J.w(w,3).length===0?p:J.w(w,3)
return new E.hy(v,u,s,r,p,p,p,p,p,p)}catch(q){return p}},
eel(d){var w,v,u,t,s,r,q,p,o,n,m=null,l="C\xf3digo Penal"
if(d<1||d>5)return m
w=""+d
v=By.edy("",l,w,"CP","","")
u="## Ideia central\n"+(v.b+"\n")+"\n"+(v.c+"\n")
for(t=v.d,s=t.length,r=0;r<s;++r){q=t[r]
u=u+"\n"+("## "+q.a+"\n")+(q.b+"\n")}u=u+"\n"+("## Exemplo, "+v.x+"\n")+(v.y+"\n")
t=v.w
s=t.length
if(s!==0){u+="\n## Pegadinhas\n"
for(r=0;r<s;++r){p=t[r]
u+="- **"+p.a+".** "+p.b+"\n"}}t=A.a([],x.s)
for(s=v.r,o=s.length,r=0;r<s.length;s.length===o||(0,A.I)(s),++r){n=s[r]
t.push("## "+n.a+"\n"+n.b)}return new E.hy("cp-art-"+w+"-conceitual","Direito Penal",l,"Art. "+w+"\xba, "+v.a,d,u.charCodeAt(0)==0?u:u,m,B.c.a3(t,"\n\n"),m,m)},
edJ(d){var w,v,u,t=d.toLowerCase()
for(w=0;w<27;++w){v="\xe0\xe1\xe2\xe3\xe4\xe5\xe8\xe9\xea\xeb\xec\xed\xee\xef\xf2\xf3\xf4\xf5\xf6\xf9\xfa\xfb\xfc\xe7\xf1\xfd\xff"[w]
u="aaaaaaeeeeiiiiooooouuuucnyy"[w]
t=A.a6(t,v,u)}return t},
elX(d){var w=J.P(d),v=E.is(w.h(d,"area"))
w=E.aYH(w.h(d,"total"))
return new C.l4(v,w==null?0:w)},
dPV(d){var w,v,u,t,s,r,q,p,o,n,m,l=null,k="conteudo",j="resumo_geral",i=A.a([],x.cL),h=J.P(d),g=h.h(d,"perguntas"),f=x.j
if(f.b(g))for(w=J.aj(g),v=x.f;w.t();){u=w.gC(w)
if(v.b(u)){t=J.P(u)
s=t.h(u,"pergunta")
r=s==null?l:B.b.q(J.a1(s))
if(r==null)r=""
if(r.length!==0){t=t.h(u,"resposta")
t=t==null?l:B.b.q(J.a1(t))
i.push(new C.aat(r,t==null?"":t))}}else{t=u==null
s=t?l:B.b.q(J.a1(u))
if((s==null?"":s).length!==0){t=t?l:B.b.q(J.a1(u))
i.push(new C.aat(t==null?"":t,""))}}}q=A.a([],x.cb)
p=h.h(d,"anotacoes")
if(f.b(p))for(w=J.aj(p),v=x.f;w.t();){o=w.gC(w)
if(v.b(o)){t=J.w(o,k)
t=t==null?l:B.b.q(J.a1(t))
t=(t==null?"":t).length!==0}else t=!1
if(t){t=J.P(o)
s=t.h(o,"topico")
s=s==null?l:B.b.q(J.a1(s))
if(s==null)s=""
t=t.h(o,k)
t=t==null?l:B.b.q(J.a1(t))
q.push(new C.arZ(s,t==null?"":t))}}n=A.a([],x.s)
m=h.h(d,"palavras_chave")
if(f.b(m))B.c.v(n,J.bB(m,E.eRz(),x.N).bE(0,new C.b8t()))
return new C.b8s(n,i,q,E.is(h.h(d,j)).length===0?l:E.is(h.h(d,j)))},
dQx(d){var w="revisao_final",v=new C.be0(),u=J.P(d),t=E.is(u.h(d,"conceito")),s=E.is(u.h(d,"explicacao_simples")),r=v.$3(u.h(d,"lacunas"),"ponto","explicacao")
v=v.$3(u.h(d,"analogias"),"analogia","relacao")
return new C.be_(t,s,r,v,E.is(u.h(d,w)).length===0?null:E.is(u.h(d,w)))},
e2v(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null
for(w=A.N(d),v=new A.bk(d,d.gD(d),w.i("bk<b0.E>")),u=x.f,w=w.i("b0.E"),t=x.N,s=x.z,r=i,q=r;v.t();){p=v.d
if(p==null)p=w.a(p)
o=J.P(p)
n=o.h(p,"conteudo")
if(u.b(n))m=J.cZ(n,t,s)
else m=typeof n=="string"&&n.length!==0?J.cZ(u.a(B.R.bu(0,n,i)),t,s):i
if(m==null)continue
l=o.h(p,"metodo")
l=l==null?i:B.b.q(J.a1(l))
if((l==null?"":l)==="cornell"){k=C.dPV(m)
p=!1
if(k.a.length===0)if(k.b.length===0)if(k.c.length===0){p=k.d
p=p==null||p.length===0}if(!p)q=k}else{p=o.h(p,"metodo")
p=p==null?i:B.b.q(J.a1(p))
if((p==null?"":p)==="feynman"){j=C.dQx(m)
if(!j.gpT())r=j}}}return new C.Xw(q,r)},
eJu(d){var w,v,u,t,s=A.H(x.N,x.S)
for(w=J.aj(d);w.t();){v=J.w(w.gC(w),"area")
u=v==null?null:B.b.q(J.a1(v))
if(u==null)u=""
if(u.length===0)continue
v=s.h(0,u)
s.m(0,u,(v==null?0:v)+1)}w=s.$ti.i("bt<1,2>")
w=A.eQ(new A.bt(s,w),new C.dDO(),w.i("J.E"),x.U)
t=A.G(w,A.N(w).i("J.E"))
B.c.b9(t,new C.dDP())
return t},
aZK(){var w=0,v=A.l(x.a5),u,t=2,s=[],r,q,p,o,n,m,l
var $async$aZK=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
p=$.b_().b
p===$&&A.f()
w=7
return A.b(p.Aj("get_resumos_areas_counts",x.z).aF(0,B.bf),$async$aZK)
case 7:r=e
p=J.dv(x.j.a(r),x.P)
p=new A.ab(p,C.eem(),A.N(p).i("ab<b0.E,l4>")).bE(0,new C.dFP())
o=A.G(p,p.$ti.i("J.E"))
B.c.b9(o,new C.dFQ())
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
return A.b(E.aZ8("area",B.GG),$async$aZK)
case 8:u=l.eJu(e)
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$aZK,v)},
dFr(d){var w=0,v=A.l(x.Z),u,t,s,r
var $async$dFr=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:s=B.b.q(d)
s=A.a6(s,"%","")
t=A.a6(s,","," ")
if(t.length<2){u=D.abH
w=1
break}s=$.b_().b
s===$&&A.f()
r=J
w=3
return A.b(s.a0("resumos_juridicos").az(0,"id, area, tema, subtema, ordem_subtema").jv("area.ilike.%"+t+"%,tema.ilike.%"+t+"%,subtema.ilike.%"+t+"%").bA(80).aF(0,B.bf),$async$dFr)
case 3:s=r.dv(f,x.P)
s=new A.ab(s,E.dWS(),A.N(s).i("ab<b0.E,hy>")).bE(0,new C.dFs())
s=A.G(s,s.$ti.i("J.E"))
u=s
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dFr,v)},
dGn(d,e,f,g){var w=0,v=A.l(x.d),u,t,s,r
var $async$dGn=A.h(function(h,i){if(h===1)return A.i(i,v)
for(;;)switch(w){case 0:r=$.b_().b
r===$&&A.f()
t=r.a0("resumos_juridicos").az(0,"id, area, tema, subtema, ordem_subtema, markdown, exemplos, termos")
r=B.b.q(e)
if(r.length!==0)t=t.a9("id",r)
else{if(d.length!==0)t=t.a9("area",d)
if(g.length!==0)t=t.a9("tema",g)
if(f.length!==0)t=t.a9("subtema",f)}r=t.bA(1).eq().aF(0,B.bf)
w=3
return A.b(r,$async$dGn)
case 3:s=i
if(s==null){u=null
w=1
break}u=E.e3N(J.cZ(x.f.a(s),x.N,x.z))
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dGn,v)},
dG9(d){return C.eL1(d)},
eL1(d){var w=0,v=A.l(x.cU),u,t,s,r
var $async$dG9=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:t=$.b_().b
t===$&&A.f()
s=C
r=J
w=3
return A.b(t.a0("resumo_metodologias").az(0,"metodo, conteudo").a9("resumo_id",d).aF(0,B.bf),$async$dG9)
case 3:u=s.e2v(r.dv(f,x.P))
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dG9,v)},
aqM(d,e){return C.eNH(d,e)},
eNH(b5,b6){var w=0,v=A.l(x.P),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4
var $async$aqM=A.h(function(b8,b9){if(b8===1){s.push(b9)
w=t}for(;;)switch(w){case 0:b1=$.b_().b
b1===$&&A.f()
r=b1
q=r.gaL().e.a
if(q==null)throw A.y(D.blo)
t=4
w=7
return A.b(r.a0("resumo_metodologias").az(0,"conteudo").a9("resumo_id",b5.a).a9("metodo",b6).eq().aF(0,B.bf),$async$aqM)
case 7:p=b9
b1=p
o=b1==null?null:J.w(b1,"conteudo")
if(x.f.b(o)&&J.cf(o)){b1=J.cZ(o,x.N,x.z)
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
return A.b(b1.kd("assistente-juridica",Bo.dH6(A.a([a1,A.a5(["role","user","content",b6==="cornell"?a4+'Crie um resumo usando o M\xe9todo Cornell. Retorne ESTRITAMENTE JSON:\n{\n  "palavras_chave": ["...", "..."],\n  "perguntas": [\n    { "pergunta": "...", "resposta": "..." }\n  ],\n  "anotacoes": [\n    { "topico": "...", "conteudo": "..." }\n  ],\n  "resumo_geral": "..."\n}':a4+'Crie um resumo usando a T\xe9cnica Feynman. Retorne ESTRITAMENTE JSON:\n{\n  "conceito": "...",\n  "explicacao_simples": "...",\n  "lacunas": [\n    { "ponto": "...", "explicacao": "..." }\n  ],\n  "analogias": [\n    { "analogia": "...", "relacao": "..." }\n  ],\n  "revisao_final": "..."\n}'],e,a0)],x.t),"resumos"),d).aF(0,B.Mf),$async$aqM)
case 12:m=b9
n=m.a
t=2
w=11
break
case 9:t=8
b3=s.pop()
b1=A.a0(b3)
if(b1 instanceof A.vM){l=b1
if(l.a===403)throw A.y(D.blq)
if(l.a===429)throw A.y(D.blp)
throw A.y(D.uM)}else throw A.y(D.uM)
w=11
break
case 8:w=2
break
case 11:if(typeof n=="string")try{n=B.R.bu(0,n,null)}catch(b7){k=A.a0(b7)
j=A.ak(b7)}b1=x.f
a3=""
if(b1.b(n)){if(J.w(n,"error")!=null)throw A.y(D.uM)
a5=J.w(n,"choices")
if(x.j.b(a5)){e=J.P(a5)
e=e.gby(a5)&&b1.b(e.gN(a5))}else e=!1
if(e){a6=J.w(b1.a(J.eK(a5)),"message")
if(b1.b(a6)){e=J.w(a6,"content")
a3=B.b.q(A.n(e==null?"":e))}}if(a3.length===0){e=J.w(n,"reply")
if(e==null)e=J.w(n,"text")
a3=B.b.q(A.n(e==null?"":e))}}if(a3.length===0)throw A.y(D.uM)
e=A.a6(a3,"```json","")
a7=B.b.q(A.a6(e,"```",""))
a8=B.b.cd(a7,"{")
a9=B.b.nx(a7,"}")
b0=B.R.bu(0,a8>=0&&a9>=a8?B.b.Z(a7,a8,a9+1):a7,null)
if(!b1.b(b0))A.aF(D.uM)
b1=x.N
i=J.cZ(b0,b1,x.z)
if(!(b6==="cornell"?!C.dPV(i).gpT():!C.dQx(i).gpT()))throw A.y(D.uM)
t=14
w=17
return A.b(r.a0("resumo_metodologias").hc(A.a5(["resumo_id",b5.a,"metodo",b6,"conteudo",i],b1,x.K),"resumo_id,metodo").aF(0,B.dY),$async$aqM)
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
return A.k($async$aqM,v)},
e5y(d,e,f,g,h,i,j,k,l,m){return new C.BR(l,i,j,k,e,g,d,f,h,m,null)},
aZ9(d){var w=E.dq(d)
if(B.b.k(w,"lei penal especial"))return D.dAu
if(B.b.k(w,"processual penal"))return D.dBZ
if(B.b.k(w,"penal"))return D.dBU
if(B.b.k(w,"processual civil"))return D.dAE
if(B.b.k(w,"civil"))return D.dzK
if(B.b.k(w,"constitucional"))return D.dBM
if(B.b.k(w,"administrativo"))return D.dCF
if(B.b.k(w,"tributario"))return D.dzR
if(B.b.k(w,"processual do trabalho"))return D.dA7
if(B.b.k(w,"trabalho"))return D.dBR
if(B.b.k(w,"empresarial"))return D.dA0
if(B.b.k(w,"financeiro"))return D.dAs
if(B.b.k(w,"previdenciario"))return D.dzT
if(B.b.k(w,"ambiental"))return D.dAD
if(B.b.k(w,"urbanistico"))return D.dCs
if(B.b.k(w,"humanos"))return D.dAr
if(B.b.k(w,"internacional"))return D.dCp
if(B.b.k(w,"desportivo"))return D.dzN
if(B.b.k(w,"portugues"))return D.dBg
if(B.b.k(w,"politicas publicas"))return D.dBt
if(B.b.k(w,"formacao"))return D.dB1
if(B.b.k(w,"teoria")||B.b.k(w,"filosofia"))return D.dCE
if(B.b.k(w,"concorrencial"))return D.dCY
return D.dCT},
Tt:function Tt(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aU3:function aU3(d){var _=this
_.d=d
_.e=""
_.c=_.a=null},
cJI:function cJI(d){this.a=d},
cJJ:function cJJ(d){this.a=d},
cJH:function cJH(d,e){this.a=d
this.b=e},
cJK:function cJK(d){this.a=d},
cJG:function cJG(){},
FW:function FW(d,e){this.c=d
this.a=e},
bYz:function bYz(d){this.a=d},
aLA:function aLA(d,e){this.b=d
this.a=e},
a0H:function a0H(d,e){this.c=d
this.a=e},
a0I:function a0I(d,e){this.c=d
this.a=e},
c32:function c32(d){this.a=d},
c33:function c33(d){this.a=d},
SD:function SD(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
ahy:function ahy(d){var _=this
_.d=d
_.e=!0
_.f=!1
_.c=_.a=null},
cek:function cek(d){this.a=d},
cel:function cel(d,e){this.a=d
this.b=e},
cem:function cem(d){this.a=d},
ceo:function ceo(d,e){this.a=d
this.b=e},
cen:function cen(d){this.a=d},
LM:function LM(d,e){this.a=d
this.b=e},
l4:function l4(d,e){this.a=d
this.b=e},
aat:function aat(d,e){this.a=d
this.b=e},
arZ:function arZ(d,e){this.a=d
this.b=e},
b8s:function b8s(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b8t:function b8t(){},
J2:function J2(d,e){this.a=d
this.b=e},
be_:function be_(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
be0:function be0(){},
Xw:function Xw(d,e){this.a=d
this.b=e},
dDO:function dDO(){},
dDP:function dDP(){},
dFP:function dFP(){},
dFQ:function dFQ(){},
dFs:function dFs(){},
I6:function I6(d){this.a=d},
a8W:function a8W(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.r=f
_.w=g
_.x=h
_.a=i},
aij:function aij(d,e){var _=this
_.d=d
_.e="resumo"
_.f=1.05
_.w=_.r=!1
_.x=!0
_.y=!1
_.Q=_.z=null
_.as=e
_.c=_.a=_.at=null},
chV:function chV(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
chU:function chU(d){this.a=d},
chW:function chW(d){this.a=d},
chJ:function chJ(d,e){this.a=d
this.b=e},
chK:function chK(d){this.a=d},
chI:function chI(d,e){this.a=d
this.b=e},
cia:function cia(d,e){this.a=d
this.b=e},
cib:function cib(d,e){this.a=d
this.b=e},
chX:function chX(d,e){this.a=d
this.b=e},
chY:function chY(d,e){this.a=d
this.b=e},
chZ:function chZ(d){this.a=d},
ci2:function ci2(d,e){this.a=d
this.b=e},
ci3:function ci3(d,e,f){this.a=d
this.b=e
this.c=f},
ci4:function ci4(d,e){this.a=d
this.b=e},
ci5:function ci5(d){this.a=d},
ci0:function ci0(d){this.a=d},
ci1:function ci1(d){this.a=d},
ci_:function ci_(d){this.a=d},
chT:function chT(d,e,f){this.a=d
this.b=e
this.c=f},
chS:function chS(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ci9:function ci9(d,e){this.a=d
this.b=e},
ci7:function ci7(d,e){this.a=d
this.b=e},
ci8:function ci8(d){this.a=d},
ci6:function ci6(d){this.a=d},
cie:function cie(){},
cif:function cif(d){this.a=d},
cig:function cig(d){this.a=d},
cih:function cih(d,e){this.a=d
this.b=e},
cid:function cid(d,e){this.a=d
this.b=e},
cii:function cii(){},
cik:function cik(d){this.a=d},
cij:function cij(d){this.a=d},
chQ:function chQ(){},
chR:function chR(d){this.a=d},
cil:function cil(){},
cic:function cic(d){this.a=d},
chN:function chN(d){this.a=d},
chM:function chM(d){this.a=d},
chO:function chO(d){this.a=d},
chL:function chL(d){this.a=d},
chP:function chP(d){this.a=d},
ajl:function ajl(d,e,f){this.c=d
this.d=e
this.a=f},
aOM:function aOM(){this.d=!1
this.c=this.a=null},
ctg:function ctg(d){this.a=d},
ctf:function ctf(d){this.a=d},
aEP:function aEP(d,e,f){this.c=d
this.d=e
this.a=f},
bRL:function bRL(d){this.a=d},
bRN:function bRN(d,e){this.a=d
this.b=e},
bRM:function bRM(){},
bRO:function bRO(){},
bRP:function bRP(){},
bRQ:function bRQ(){},
bRR:function bRR(){},
bRS:function bRS(d,e,f,g){var _=this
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
an6:function an6(d,e,f,g,h,i,j,k){var _=this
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
dpP:function dpP(){},
dpQ:function dpQ(){},
dpo:function dpo(){},
dp3:function dp3(){},
dp4:function dp4(){},
dp5:function dp5(d,e){this.a=d
this.b=e},
dp6:function dp6(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dpy:function dpy(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dpb:function dpb(){},
dpc:function dpc(){},
dpd:function dpd(){},
dpj:function dpj(){},
dpk:function dpk(){},
dpl:function dpl(){},
dpi:function dpi(d,e){this.a=d
this.b=e},
dp9:function dp9(d){this.a=d},
dpa:function dpa(d,e){this.a=d
this.b=e},
doY:function doY(){},
dpO:function dpO(d){this.a=d},
dp_:function dp_(d,e){this.a=d
this.b=e},
dp0:function dp0(d,e){this.a=d
this.b=e},
dp1:function dp1(){},
dp2:function dp2(d){this.a=d},
dou:function dou(d,e){this.a=d
this.b=e},
dov:function dov(d,e,f){this.a=d
this.b=e
this.c=f},
dow:function dow(d,e){this.a=d
this.b=e},
dox:function dox(){},
doy:function doy(d){this.a=d},
dpm:function dpm(d){this.a=d},
doU:function doU(d,e){this.a=d
this.b=e},
doV:function doV(d){this.a=d},
doW:function doW(d){this.a=d},
doX:function doX(d,e){this.a=d
this.b=e},
dpf:function dpf(d){this.a=d},
dpg:function dpg(d,e){this.a=d
this.b=e},
dph:function dph(d,e,f){this.a=d
this.b=e
this.c=f},
doT:function doT(d,e,f){this.a=d
this.b=e
this.c=f},
doS:function doS(d,e,f){this.a=d
this.b=e
this.c=f},
doR:function doR(){},
doP:function doP(d){this.a=d},
doQ:function doQ(d){this.a=d},
doN:function doN(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
doM:function doM(d){this.a=d},
doO:function doO(){},
dpx:function dpx(d,e){this.a=d
this.b=e},
dpu:function dpu(d){this.a=d},
dpv:function dpv(d){this.a=d},
dpw:function dpw(d){this.a=d},
doB:function doB(d,e,f){this.a=d
this.b=e
this.c=f},
doA:function doA(d,e){this.a=d
this.b=e},
doz:function doz(d,e,f){this.a=d
this.b=e
this.c=f},
doL:function doL(d){this.a=d},
doK:function doK(d){this.a=d},
doI:function doI(){},
doJ:function doJ(){},
doH:function doH(d){this.a=d},
doF:function doF(d){this.a=d},
doG:function doG(d){this.a=d},
doD:function doD(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
doC:function doC(d,e,f){this.a=d
this.b=e
this.c=f},
doE:function doE(d,e,f){this.a=d
this.b=e
this.c=f},
dpn:function dpn(d){this.a=d},
dpe:function dpe(d,e,f){this.a=d
this.b=e
this.c=f},
dpH:function dpH(d){this.a=d},
dpI:function dpI(d){this.a=d},
dpF:function dpF(d){this.a=d},
dpG:function dpG(d,e){this.a=d
this.b=e},
dpE:function dpE(d,e){this.a=d
this.b=e},
dpD:function dpD(){},
dpC:function dpC(d){this.a=d},
dpt:function dpt(d){this.a=d},
dps:function dps(d){this.a=d},
dpr:function dpr(d,e){this.a=d
this.b=e},
dpq:function dpq(d,e,f){this.a=d
this.b=e
this.c=f},
doZ:function doZ(d,e){this.a=d
this.b=e},
dpp:function dpp(){},
dp7:function dp7(d,e,f){this.a=d
this.b=e
this.c=f},
dpB:function dpB(d,e){this.a=d
this.b=e},
dpz:function dpz(d){this.a=d},
dpA:function dpA(d,e){this.a=d
this.b=e},
dpK:function dpK(d,e,f){this.a=d
this.b=e
this.c=f},
dpL:function dpL(){},
dpM:function dpM(d){this.a=d},
dpJ:function dpJ(d,e){this.a=d
this.b=e},
dpN:function dpN(d,e){this.a=d
this.b=e},
dp8:function dp8(d,e,f){this.a=d
this.b=e
this.c=f},
eTT(d,e,f){var w,v,u,t,s,r=E.aZm(d,e)
if(r==null)return null
w=E.dq(f)
for(v=r.c,u=v.length,t=0;t<v.length;v.length===u||(0,A.I)(v),++t){s=v[t]
if(E.dq(s.a)===w)return s}return null},
ef4(d){var w,v,u="process",t=E.dq(d),s=A.a6(t," ","-")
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
eOB(d){var w
if(!x.f.b(d))return null
w=Aj.dZx(J.cZ(d,x.N,x.z))
if(w.a.length===0||w.c.length===0)return null
return B.c.ca(w.c,0,new C.dJr())===0?null:w},
ebT(d,e){var w,v=C.ef4(d),u=$.a35.H(0,v)
if(u!=null){$.a35.m(0,v,u)
return A.ds(u,x.G)}w=$.dUS.h(0,v)
if(w==null){w=new C.dG8(e,d,v).$0()
$.dUS.m(0,v,w)}return w},
eMC(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l=B.b.q(e)
if(l.length!==0)for(w=d.c,v=w.length,u=0;u<v;++u)for(t=w[u].c,s=t.length,r=0;r<s;++r){q=t[r]
if(q.a===l){p=q.d
p=p!=null&&B.b.q(p).length!==0}else p=!1
if(p)return q}o=E.dq(g)
n=E.dq(f==null?"":f)
if(o.length===0||n.length===0)return null
for(l=d.c,w=l.length,u=0;u<l.length;l.length===w||(0,A.I)(l),++u){m=l[u]
if(E.dq(m.a)!==o)continue
for(v=m.c,t=v.length,r=0;r<v.length;v.length===t||(0,A.I)(v),++r){q=v[r]
if(E.dq(q.b)===n){s=q.d
s=s!=null&&B.b.q(s).length!==0}else s=!1
if(s)return q}}return null},
dFW(d,e,f,g){var w=0,v=A.l(x.a8),u,t
var $async$dFW=A.h(function(h,i){if(h===1)return A.i(i,v)
for(;;)switch(w){case 0:w=3
return A.b(C.ebT(d,null),$async$dFW)
case 3:t=i
if(t==null){u=null
w=1
break}u=C.eMC(t,e,f,g)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dFW,v)},
eKt(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=E.dq(e)
if(i.length===0)return D.FH
w=A.a([],x.a)
for(v=J.aj(d);v.t();){u=v.gC(v)
t=u.a
s=E.dq(t)
if(A.dD(s,i,0))w.push(new C.yh(t,null,null,""))
for(u=u.c,s=u.length,r=0;r<u.length;u.length===s||(0,A.I)(u),++r){q=u[r]
p=q.a
o=E.dq(p)
if(A.dD(o,i,0))w.push(new C.yh(t,p,null,""))
for(o=q.c,n=o.length,m=0;m<o.length;o.length===n||(0,A.I)(o),++m){l=o[m]
k=l.b
j=E.dq(k)
if(A.dD(j,i,0))w.push(new C.yh(t,p,k,l.a))
if(w.length>=80)return w}}}return A.c3(w,0,A.cw(80,"count",x.S),x.g).bp(0)},
dJr:function dJr(){},
dJq:function dJq(){},
dG8:function dG8(d,e,f){this.a=d
this.b=e
this.c=f},
yh:function yh(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b_8(d,e,f){return C.eMO(d,e,f)},
eMO(d,e,f){var w=0,v=A.l(x.H),u=1,t=[],s,r,q,p,o,n,m,l,k
var $async$b_8=A.h(function(g,h){if(g===1){t.push(h)
w=u}for(;;)switch(w){case 0:u=3
s=C.eNI(e)
p=$.ro()
o=A.a([A_.RQ(s,"application/pdf",f)],x.r)
n=A.a([f],x.s)
m=B.b.Z(f,0,f.length-4)
w=6
return A.b(p.hr(0,S.t9(n,o,m,m)),$async$b_8)
case 6:u=1
w=5
break
case 3:u=2
k=t.pop()
r=A.a0(k)
q=A.ak(k)
if(d.e!=null)d.a_(x.q).f.aK(K.A4)
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$b_8,v)},
ea7(d){var w,v=A.a6(d,"\u2014",",")
v=A.a6(v,"\u2013","-")
v=A.a6(v,"\u201c",'"')
v=A.a6(v,"\u201d",'"')
v=A.a6(v,"\u2018","'")
v=A.a6(v,"\u2019","'")
w=A.S("[^\\x00-\\xFF]",!0,!1,!1,!1)
return A.a6(v,w,"")},
eHY(d,e){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.s)
for(w=C.ea7(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){for(t=B.b.dt(B.b.q(w[u]),A.S("\\s+",!0,!1,!1,!1)),s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.I)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}}m.push(r)}return m},
eNI(b7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8="0.15 0.39 0.92",a9=null,b0="0.12 0.23 0.54",b1="0.94 0.96 1.00",b2="0.12 0.16 0.22",b3="1.00 0.95 0.95",b4="0.57 0.25 0.05",b5="1.00 0.98 0.92",b6=A.a([],x._)
for(w=b7.length,v=x.R,u=0;u<b7.length;b7.length===w||(0,A.I)(b7),++u){t=b7[u]
s=A.a([],v)
r=new C.dIu(s)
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
h.push("<< /Type /Pages /Kids ["+new A.ab(v,new C.dIv(),x.D).a3(0," ")+"] /Count "+b6.length+" >>")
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
a3=C.ea7(f)
a3=A.a6(a3,"\\","\\\\")
a3=A.a6(a3,"(","\\(")
j="BT /"+j+" "+e+" Tf "+a0+" rg 48 "+i+" Td ("+A.a6(a3,")","\\)")+") Tj ET\n"
g.a+=j}++p
q=g.a+=y.x+p+" de "+b6.length+") Tj ET\n"
h.push("<< /Length "+B.fv.bF(q.charCodeAt(0)==0?q:q).length+" >>\nstream\n"+g.n(0)+"endstream")}a4=new A.Cb($.x7())
a5=new C.dIw(a4)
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
Hb:function Hb(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
aCs:function aCs(d){this.a=d},
bCX:function bCX(d){this.a=d},
bCY:function bCY(d,e){this.a=d
this.b=e},
bCW:function bCW(d){this.a=d},
Ob:function Ob(d,e){this.c=d
this.a=e},
aLl:function aLl(d){var _=this
_.d=!1
_.e=d
_.c=_.a=null},
cb7:function cb7(d){this.a=d},
cb8:function cb8(d){this.a=d},
cb6:function cb6(d){this.a=d},
cb9:function cb9(d,e){this.a=d
this.b=e},
cb5:function cb5(d,e){this.a=d
this.b=e},
cb4:function cb4(d,e){this.a=d
this.b=e},
dIu:function dIu(d){this.a=d},
dIv:function dIv(){},
dIw:function dIw(d){this.a=d},
b_9(d,e,f){return C.eMP(d,e,f)},
eMP(d,e,f){var w=0,v=A.l(x.H),u=1,t=[],s,r,q,p,o,n,m,l,k
var $async$b_9=A.h(function(g,h){if(g===1){t.push(h)
w=u}for(;;)switch(w){case 0:u=3
s=C.eNJ(e)
p=$.ro()
o=A.a([A_.RQ(s,"application/pdf",f)],x.r)
n=A.a([f],x.s)
m=B.b.Z(f,0,f.length-4)
w=6
return A.b(p.hr(0,S.t9(n,o,m,m)),$async$b_9)
case 6:u=1
w=5
break
case 3:u=2
k=t.pop()
r=A.a0(k)
q=A.ak(k)
if(d.e!=null)d.a_(x.q).f.aK(K.A4)
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$b_9,v)},
ea6(d){var w,v=A.a6(d,"\u2014",",")
v=A.a6(v,"\u2013","-")
v=A.a6(v,"\u201c",'"')
v=A.a6(v,"\u201d",'"')
v=A.a6(v,"\u2018","'")
v=A.a6(v,"\u2019","'")
w=A.S("[^\\x00-\\xFF]",!0,!1,!1,!1)
return A.a6(v,w,"")},
eHX(d,e){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.s)
for(w=C.ea6(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){for(t=B.b.dt(B.b.q(w[u]),A.S("\\s+",!0,!1,!1,!1)),s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.I)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}}m.push(r)}return m},
eNJ(b5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8="0.57 0.25 0.05",a9=null,b0="1.00 0.98 0.92",b1="0.12 0.16 0.22",b2="1.00 0.97 0.93",b3="1.00 0.95 0.95",b4=A.a([],x._)
for(w=b5.length,v=x.R,u=0;u<b5.length;b5.length===w||(0,A.I)(b5),++u){t=b5[u]
s=A.a([],v)
r=new C.dIx(s)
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
h.push("<< /Type /Pages /Kids ["+new A.ab(v,new C.dIy(),x.D).a3(0," ")+"] /Count "+b4.length+" >>")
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
a3=C.ea6(f)
a3=A.a6(a3,"\\","\\\\")
a3=A.a6(a3,"(","\\(")
j="BT /"+j+" "+e+" Tf "+a0+" rg 48 "+i+" Td ("+A.a6(a3,")","\\)")+") Tj ET\n"
g.a+=j}++o
q=g.a+=y.x+o+" de "+b4.length+") Tj ET\n"
h.push("<< /Length "+B.fv.bF(q.charCodeAt(0)==0?q:q).length+" >>\nstream\n"+g.n(0)+"endstream")}a4=new A.Cb($.x7())
a5=new C.dIz(a4)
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
Hc:function Hc(d,e,f,g,h,i,j,k,l,m){var _=this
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
aCt:function aCt(d){this.a=d},
bD_:function bD_(d){this.a=d},
bD0:function bD0(d,e){this.a=d
this.b=e},
bCZ:function bCZ(d){this.a=d},
Oc:function Oc(d,e){this.c=d
this.a=e},
aLo:function aLo(d){var _=this
_.d=!1
_.e=d
_.c=_.a=null},
cbI:function cbI(d){this.a=d},
cbJ:function cbJ(d){this.a=d},
cbH:function cbH(d){this.a=d},
cbK:function cbK(d,e){this.a=d
this.b=e},
cbG:function cbG(d,e){this.a=d
this.b=e},
cbF:function cbF(d,e){this.a=d
this.b=e},
cbE:function cbE(d,e){this.a=d
this.b=e},
cbD:function cbD(d,e){this.a=d
this.b=e},
dIx:function dIx(d){this.a=d},
dIy:function dIy(){},
dIz:function dIz(d){this.a=d},
b_a(d,e,f){return C.eMQ(d,e,f)},
eMQ(d,e,f){var w=0,v=A.l(x.H),u=1,t=[],s,r,q,p,o,n,m,l,k
var $async$b_a=A.h(function(g,h){if(g===1){t.push(h)
w=u}for(;;)switch(w){case 0:u=3
s=C.eNK(e)
p=$.ro()
o=A.a([A_.RQ(s,"application/pdf",f)],x.r)
n=A.a([f],x.s)
m=B.b.Z(f,0,f.length-4)
w=6
return A.b(p.hr(0,S.t9(n,o,m,m)),$async$b_a)
case 6:u=1
w=5
break
case 3:u=2
k=t.pop()
r=A.a0(k)
q=A.ak(k)
if(d.e!=null)d.a_(x.q).f.aK(K.A4)
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$b_a,v)},
ea5(d){var w,v=A.a6(d,"\u2014",",")
v=A.a6(v,"\u2013","-")
v=A.a6(v,"\u201c",'"')
v=A.a6(v,"\u201d",'"')
v=A.a6(v,"\u2018","'")
v=A.a6(v,"\u2019","'")
w=A.S("[^\\x00-\\xFF]",!0,!1,!1,!1)
return A.a6(v,w,"")},
eHW(d,e){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.s)
for(w=C.ea5(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){for(t=B.b.dt(B.b.q(w[u]),A.S("\\s+",!0,!1,!1,!1)),s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.I)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}}m.push(r)}return m},
eNK(b5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9="0.25 0.38 0.07",b0=null,b1="0.12 0.16 0.22",b2="segue para a proxima pergunta.",b3="1.00 0.95 0.95",b4=A.a([],x._)
for(w=b5.length,v=x.R,u=0;u<b5.length;b5.length===w||(0,A.I)(b5),++u){t=b5[u]
s=A.a([],v)
r=new C.dIA(s)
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
h.push("<< /Type /Pages /Kids ["+new A.ab(v,new C.dIB(),x.D).a3(0," ")+"] /Count "+b4.length+" >>")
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
a3=C.ea5(f)
a3=A.a6(a3,"\\","\\\\")
a3=A.a6(a3,"(","\\(")
m="BT /"+m+" "+e+" Tf "+a0+" rg 48 "+i+" Td ("+A.a6(a3,")","\\)")+") Tj ET\n"
g.a+=m}++o
q=g.a+=y.x+o+" de "+b4.length+") Tj ET\n"
h.push("<< /Length "+B.fv.bF(q.charCodeAt(0)==0?q:q).length+" >>\nstream\n"+g.n(0)+"endstream")}a4=new A.Cb($.x7())
a5=new C.dIC(a4)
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
vq:function vq(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.e=f
_.f=g
_.r=h
_.w=i},
aCu:function aCu(d){this.a=d},
bD2:function bD2(d){this.a=d},
bD3:function bD3(d,e){this.a=d
this.b=e},
bD1:function bD1(d){this.a=d},
I2:function I2(d,e){this.c=d
this.a=e},
ahp:function ahp(d){var _=this
_.d=0
_.e=null
_.f=d
_.c=_.a=_.r=null},
cbR:function cbR(){},
cbQ:function cbQ(d){this.a=d},
cbM:function cbM(d){this.a=d},
cbN:function cbN(d,e){this.a=d
this.b=e},
cbL:function cbL(d,e){this.a=d
this.b=e},
cbO:function cbO(d,e){this.a=d
this.b=e},
cbP:function cbP(d){this.a=d},
cbS:function cbS(d){this.a=d},
cbU:function cbU(d,e,f){this.a=d
this.b=e
this.c=f},
cbT:function cbT(d){this.a=d},
cbV:function cbV(d){this.a=d},
cbW:function cbW(d,e){this.a=d
this.b=e},
cbX:function cbX(d){this.a=d},
cbY:function cbY(d){this.a=d},
cbZ:function cbZ(d,e,f){this.a=d
this.b=e
this.c=f},
dIA:function dIA(d){this.a=d},
dIB:function dIB(){},
dIC:function dIC(d){this.a=d},
e81(d,e,f,g,h,i,j,k){return new C.aSl(d,f,g,k,i,e,j,h,null)},
e77(d,e,f,g,h,i,j,k,l,m,n,o){return new C.aLj(e,f,g,h,o,d,j,k,n,l,m,i,null)},
aYq(d,e,f,g,h){var w=null,v=A.p(14),u=A.ah(d,1),t=A.a([A.d(h.toUpperCase(),w,w,w,w,w,A.ae(w,w,f,w,w,w,w,w,w,w,w,12,w,w,B.Y,w,w,!0,w,1,w,w,w,w,w,w),w,w,w),B.M],x.p)
B.c.v(t,g)
return A.r(w,A.x(t,B.n,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(e,w,u,v,w,w,B.k),w,w,w,w,B.ac,w,w,1/0)},
e8Q(d){var w,v,u=null,t=x.p,s=A.a([],t)
for(w=0;w<3;++w){v=d[w]
s.push(new A.C(B.bk,new A.aV(B.F,B.d,B.e,B.n,u,B.i,u,0,A.a([A.r(u,u,B.h,u,u,new A.u(B.dN,u,u,u,u,u,B.af),u,7,u,F.ns,u,u,u,7),B.ad,new A.aO(1,B.P,A.d(v,u,u,u,u,u,D.pI,u,u,u),u)],t),u),u))}return C.aYq(B.hk,D.KU,B.dN,s,"Pegadinhas de prova")},
e8P(d,e,f,g){var w=null
return C.aYq(g,f,e,A.a([A.d(d,w,w,w,w,w,A.ae(w,w,e,w,w,w,w,w,w,w,w,16,w,w,B.p,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),"Frase para guardar")},
a30(d,e,f,g){return C.eFl(d,e,f,g)},
eFl(d,e,f,g){var w=0,v=A.l(x.H),u=1,t=[],s,r,q,p,o,n,m,l
var $async$a30=A.h(function(h,i){if(h===1){t.push(i)
w=u}for(;;)switch(w){case 0:u=3
q=$.ro()
p=A.a([A_.RQ(e,"application/pdf",f)],x.r)
o=A.a([f],x.s)
n=B.b.Z(f,0,f.length-4)
w=6
return A.b(q.hr(0,S.t9(o,p,n,n)),$async$a30)
case 6:u=1
w=5
break
case 3:u=2
l=t.pop()
s=A.a0(l)
r=A.ak(l)
if(d.e!=null)d.a_(x.q).f.aK(K.A4)
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$a30,v)},
ea4(d){var w,v=A.a6(d,"\u2014",",")
v=A.a6(v,"\u2013","-")
v=A.a6(v,"\u201c",'"')
v=A.a6(v,"\u201d",'"')
v=A.a6(v,"\u2018","'")
v=A.a6(v,"\u2019","'")
w=A.S("[^\\x00-\\xFF]",!0,!1,!1,!1)
return A.a6(v,w,"")},
eHV(d,e){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.s)
for(w=C.ea4(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){for(t=B.b.dt(B.b.q(w[u]),A.S("\\s+",!0,!1,!1,!1)),s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.I)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}}m.push(r)}return m},
ecX(d){var w,v,u,t,s,r,q,p,o,n="0.08 0.37 0.45",m="0.98 0.98 0.98",l="0.12 0.16 0.22",k="1.00 0.95 0.95",j=A.a([],x.C)
for(w=d.length,v=x.R,u=x.s,t=0;t<d.length;d.length===w||(0,A.I)(d),++t){s=d[t]
r=new C.ahv("0.03 0.57 0.70",n,A.a([],v))
r.Dj(0,"SQ3R, CODIGO PENAL, ART. "+s.a,10,!0,n,null,0,92)
r.Dj(0,s.b,20,!0,n,null,6,46)
r.ky(0,"Texto da lei",11,!0,n,m,14)
r.ky(0,s.c,11,!1,l,m,4)
q=new C.dIF(r)
q.$3(1,"Explorar",A.a([s.d],u))
q.$4$numerado(2,"Perguntar",s.e,!0)
q.$3(3,"Ler",s.f)
q.$4$numerado(4,"Recitar sem olhar",s.r,!0)
q.$3(5,"Revisar",s.w)
r.ky(0,"Pegadinhas de prova",11,!0,"0.60 0.11 0.11",k,16)
for(p=s.x,o=0;o<3;++o)r.ky(0,"- "+p[o],11,!1,l,k,4)
r.ky(0,"Frase para guardar: "+s.y,11,!0,n,"0.93 0.99 1.00",14)
r.Dj(0,"Estudos Juridicos, Resumos SQ3R",9,!1,"0.42 0.45 0.50",null,18,100)
j.push(r)}return C.eaj(j)},
ecW(d){var w,v,u,t,s,r,q,p,o,n,m="0.62 0.09 0.30",l=null,k="0.98 0.98 0.98",j="0.12 0.16 0.22",i="0.99 0.95 0.97",h="1.00 0.95 0.95",g=A.a([],x.C)
for(w=d.length,v=x.R,u=0;u<d.length;d.length===w||(0,A.I)(d),++u){t=d[u]
s=new C.ahv("0.86 0.15 0.47",m,A.a([],v))
s.Dj(0,"TABELAS COMPARATIVAS, CODIGO PENAL, ART. "+t.a,10,!0,m,l,0,92)
s.Dj(0,t.b,20,!0,m,l,6,46)
s.ky(0,"Texto da lei",11,!0,m,k,14)
s.ky(0,t.c,11,!1,j,k,4)
r=t.d
q=t.e
s.ky(0,r+"  x  "+q,12,!0,m,i,16)
for(p=t.f,r+=": ",q+=": ",o=0;o<5;++o){n=p[o]
s.ky(0,n.a.toUpperCase(),11,!0,m,i,12)
s.ky(0,r+n.b,11,!1,j,l,4)
s.ky(0,q+n.c,11,!1,j,"1.00 0.98 0.92",4)}s.ky(0,"Conclusao da comparacao",12,!0,m,i,16)
s.ky(0,t.r,11,!1,j,i,4)
s.ky(0,"Pegadinhas de prova",11,!0,"0.60 0.11 0.11",h,16)
for(r=t.w,o=0;o<3;++o)s.ky(0,"- "+r[o],11,!1,j,h,4)
s.ky(0,"Frase para guardar: "+t.x,11,!0,m,i,14)
s.Dj(0,"Estudos Juridicos, Resumos Tabelas Comparativas",9,!1,"0.42 0.45 0.50",l,18,100)
g.push(s)}return C.eaj(g)},
eaj(b3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1="1 1 1 rg 0 0 595 842 re f\n",b2=A.a([],x.bl)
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
i.push("<< /Type /Pages /Kids ["+new A.ab(v,new C.dBC(),x.D).a3(0," ")+"] /Count "+b2.length+" >>")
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
o=C.ea4(a0)
o=A.a6(o,"\\","\\\\")
o=A.a6(o,"(","\\(")
q="BT /"+q+" "+a1+" Tf "+a3+" rg 48 "+p+" Td ("+A.a6(o,")","\\)")+") Tj ET\n"
d.a+=q}++h
r=d.a+=y.x+h+" de "+b2.length+") Tj ET\n"
i.push("<< /Length "+B.fv.bF(r.charCodeAt(0)==0?r:r).length+" >>\nstream\n"+d.n(0)+"endstream")}a6=new A.Cb($.x7())
a7=new C.dBD(a6)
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
jL:function jL(d,e,f){this.a=d
this.b=e
this.c=f},
Ha:function Ha(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
aCw:function aCw(d){this.a=d},
bD8:function bD8(d){this.a=d},
bD7:function bD7(d){this.a=d},
bD6:function bD6(d){this.a=d},
aCr:function aCr(d){this.a=d},
bCV:function bCV(d){this.a=d},
bCU:function bCU(d){this.a=d},
bCT:function bCT(d){this.a=d},
aSl:function aSl(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
cAx:function cAx(d,e){this.a=d
this.b=e},
Wy:function Wy(d,e){this.c=d
this.a=e},
bfz:function bfz(d,e){this.a=d
this.b=e},
Wx:function Wx(d,e){this.c=d
this.a=e},
bfu:function bfu(d,e){this.a=d
this.b=e},
bft:function bft(){},
aLj:function aLj(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
caK:function caK(d){this.a=d},
ahv:function ahv(d,e,f){this.a=d
this.b=e
this.c=f},
dIF:function dIF(d){this.a=d},
dBC:function dBC(){},
dBD:function dBD(d){this.a=d},
dZV(d,e,f,g){return new C.asO(g,e,f,d,null)},
asO:function asO(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.r=g
_.a=h},
b4K:function b4K(){},
b4L:function b4L(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b4J:function b4J(d){this.a=d}},D,AI,AJ,AK,Ac,AL,AM,R,AN,Ad,Ae,AO,AP,AQ,AR,AS,A4,Af,AT,Ag,A5,AU,AV,AW,AX,AY,S,AZ,B_,B0,B1,B2,B3,A6,B4,B5,B6,B7,B8,B9,Ba,Bb,A7,Bc,T,Bd,Be,Bf,Bg,A8,Bh,Bi,A9,Y,Ah,Ai,I,U,Bj,N,Z,Bk,E,K,Aj,Ak,M,Bl,Bm,A_,O,Bn,Al,Am,An,Bo,Bp,A0,Bq,Br,Bs,Bt,Bu,Bv,V,Bw,A1,Aa,Ao,Bx,By,F,Ap,Bz,BA
J=c[1]
A=c[0]
B=c[2]
Aq=c[453]
W=c[661]
P=c[452]
Ar=c[581]
As=c[432]
At=c[445]
L=c[241]
Au=c[893]
Av=c[814]
X=c[493]
A2=c[237]
Aw=c[926]
Ax=c[421]
Ay=c[601]
Ab=c[602]
Az=c[677]
AA=c[512]
AB=c[510]
AC=c[499]
AD=c[326]
H=c[246]
G=c[204]
Q=c[468]
AE=c[487]
AF=c[384]
AG=c[179]
AH=c[770]
A3=c[375]
C=a.updateHolder(c[30],C)
D=c[969]
AI=c[807]
AJ=c[522]
AK=c[451]
Ac=c[151]
AL=c[300]
AM=c[772]
R=c[411]
AN=c[638]
Ad=c[143]
Ae=c[965]
AO=c[198]
AP=c[211]
AQ=c[397]
AR=c[163]
AS=c[446]
A4=c[617]
Af=c[190]
AT=c[882]
Ag=c[361]
A5=c[395]
AU=c[417]
AV=c[245]
AW=c[386]
AX=c[242]
AY=c[238]
S=c[230]
AZ=c[780]
B_=c[517]
B0=c[625]
B1=c[627]
B2=c[607]
B3=c[279]
A6=c[389]
B4=c[416]
B5=c[336]
B6=c[511]
B7=c[429]
B8=c[477]
B9=c[176]
Ba=c[467]
Bb=c[635]
A7=c[733]
Bc=c[233]
T=c[489]
Bd=c[415]
Be=c[444]
Bf=c[410]
Bg=c[197]
A8=c[971]
Bh=c[479]
Bi=c[721]
A9=c[341]
Y=c[360]
Ah=c[728]
Ai=c[809]
I=c[868]
U=c[434]
Bj=c[545]
N=c[186]
Z=c[440]
Bk=c[155]
E=c[131]
K=c[810]
Aj=c[149]
Ak=c[806]
M=c[180]
Bl=c[347]
Bm=c[478]
A_=c[178]
O=c[812]
Bn=c[412]
Al=c[536]
Am=c[322]
An=c[502]
Bo=c[139]
Bp=c[220]
A0=c[207]
Bq=c[212]
Br=c[222]
Bs=c[878]
Bt=c[822]
Bu=c[447]
Bv=c[450]
V=c[260]
Bw=c[409]
A1=c[647]
Aa=c[273]
Ao=c[454]
Bx=c[954]
By=c[126]
F=c[648]
Ap=c[970]
Bz=c[221]
BA=c[378]
C.Tt.prototype={
K(){return new C.aU3(new A.ci(B.aQ,$.aD()))},
bWD(d,e,f){return this.x.$3(d,e,f)},
gaq(){return this.d}}
C.aU3.prototype={
p(){var w=this.d
w.a1$=$.aD()
w.Y$=0
this.a5()},
A(d){var w,v,u,t,s=this,r=null,q=A.ac(d,B.T,x.w).w.a.a>=1024?32:16,p=s.a,o=p.c,n=x.O,m=x.p
p=A.eU(r,B.L,r,r,r,r,B.nE,A.fd(new A.z("resumos-atalho-voltar-"+o,n),new C.cJI(d)),64,r,A.M(A.a([A.al(p.f,p.r,r,r,r,24),B.ad,A.Z(A.d(p.d,r,1,B.w,r,r,AF.ID,r,r,r),1)],m),B.j,r,B.d,B.e,0,r,r),r)
w=A.a([A.d(s.a.e,r,r,r,r,r,AQ.IJ,r,r,r),B.J],m)
v=s.a
if(v.w){u=v.d
t=v.r
B.c.v(w,A.a([G.tT(new A.z("resumos-atalho-busca-"+v.c,n),r,s.d,t,"Buscar em "+u,r,new C.cJJ(s),r),B.J],m))}w.push(s.a.bWD(d,s.e,new C.cJK(s)))
return A.bx(p,B.L,A.bo(!0,r,w,r,r,new A.O(q,12,q,110),r,r,B.B,!1),r,r,new A.z("tela-atalho-resumos-"+o,n))}}
C.FW.prototype={
A(d){var w=null,v=this.c
return A.by(w,w,w,new A.fr(!0,A.dn(new C.bYz(C.aZ9(v))),w),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,!0,w,w,w,"Capa de "+v,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,B.a6,w)}}
C.aLA.prototype={
aM(d,e){var w,v,u,t,s,r,q,p,o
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
o=new A.bV(s.r,B.ao,null,null,A.a([],x.v))
o.L(new A.cQ(-v*0.2,u))
o.L(new A.bl(v*0.55,0))
o.L(new A.bl(t,0))
o.L(new A.bl(v*0.08,u))
o.L(new A.dQ())
t=A.b3()
t.r=B.f.j(0.07).gB(0)
d.bv(o,t)
u-=3
t=A.b3()
t.r=A.aI(this.b,B.f,0.35).gB(0)
d.dk(new A.ag(0,u,0+v,u+3),t)},
cL(d){return!d.b.u(0,this.b)}}
C.a0H.prototype={
A(d){var w=null,v=A.ac(d,B.T,x.w).w.a.a,u=A.p(20),t=v<420?v-96:340
return A2.nB(w,B.y,new A.aa(t,w,A.x(A.a([Ah.KF,B.J,A.d(this.c.gaq(),w,3,B.w,w,w,B4.dI,B.I,w,w),B.ah,D.ee5],x.p),B.j,w,B.d,B.E,0,B.i),w),D.fcU,new A.bd(u,B.A),w)}}
C.a0I.prototype={
A(d){var w=null,v=A.p(20),u=A.d('O texto de "'+this.c.gaq()+'" n\xe3o chegou agora. Confira a conex\xe3o e tente de novo.',w,w,w,w,w,AM.IN,w,w,w)
return A2.nB(A.a([A.dk(B2.AT,w,w,w,new C.c32(d),w,w),A.cp(B.cP,D.f9W,new C.c33(d),A.bN(B.aj,w,w,w,w,w,w,w,w,w,w,w,w,w))],x.p),B.y,u,D.faH,new A.bd(v,B.A),D.egl)}}
C.SD.prototype={
K(){return new C.ahy(D.abH)},
h6(){return this.f.$0()}}
C.ahy.prototype={
a2(){this.a7()
this.RE()},
RE(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o
var $async$RE=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:r.l(new C.cek(r))
t=4
w=7
return A.b(r.a.h6(),$async$RE)
case 7:q=e
if(r.c==null){w=1
break}r.l(new C.cel(r,q))
t=2
w=6
break
case 4:t=3
o=s.pop()
if(r.c==null){w=1
break}r.l(new C.cem(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$RE,v)},
A(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null
if(l.e||l.f||J.bD(l.d)){w=A.ac(d,B.T,x.w).w
if(l.e)v=AE.a0S
else{v=x.p
u=A.a([A.d(l.f?"N\xe3o foi poss\xedvel carregar os subtemas agora.":"Nenhum subtema.",k,k,k,k,k,B.eN,B.I,k,k)],v)
if(l.f)B.c.v(u,A.a([B.a7,A.fo(B.cP,k,l.gbKt(),k)],v))
v=A.x(u,B.j,k,B.d,B.E,0,B.i)}return A.r(k,new A.C(K.MX,v,k),B.h,k,new A.aC(0,1/0,0,w.a.b*0.88),D.aJp,k,k,k,k,k,k,k,k)}w=l.a
v=C.nw(w.e)
w=w.d
u=A.a([],x.n)
for(t=J.aj(l.d),s=x.s,r=x.e;t.t();){q=t.gC(t)
p=q.a
o=q.b
n=q.c
q=q.d
m=q==null
p=new A.ab(A.a([p,o,n,m?"":q],s),A.eca(),r).a3(0,"|")
if(m||q.length===0)q=n
o=l.a
u.push(new Ac.nS(p,q,o.c+" \xb7 "+C.CC(o.e),!0))}return new Ac.Dx(w,"resumo_"+v,u,new C.ceo(l,d),k)}}
C.LM.prototype={
R(){return"_MetodoResumo."+this.b}}
C.l4.prototype={
aE(){return A.a5(["area",this.a,"total",this.b],x.N,x.z)}}
C.aat.prototype={}
C.arZ.prototype={}
C.b8s.prototype={
gpT(){var w=this,v=!1
if(w.a.length===0)if(w.b.length===0)if(w.c.length===0){v=w.d
v=v==null||v.length===0}return v}}
C.J2.prototype={
gaq(){return this.a}}
C.be_.prototype={
gpT(){var w=this,v=!1
if(w.a.length===0)if(w.b.length===0)if(w.c.length===0)if(w.d.length===0){v=w.e
v=v==null||v.length===0}return v}}
C.Xw.prototype={}
C.I6.prototype={
n(d){return this.a},
$ibw:1}
C.a8W.prototype={
K(){return new C.aij(D.Be,D.d4K)}}
C.aij.prototype={
ga30(){var w=this.at
return w==null?this.at=!1:w},
a2(){var w,v=this
v.a7()
switch(v.a.w){case"cornell":w=D.th
break
case"feynman":w=D.ti
break
case"sq3r":w=D.azt
break
case"comparativas":w=D.azu
break
case"fluxograma":w=D.azv
break
default:w=D.Be
break}v.d=w
v.v_()
v.v0()},
I4(d){return this.bzJ(d)},
bzJ(d){var w=0,v=A.l(x.E),u,t=2,s=[],r,q,p,o,n
var $async$I4=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bj(),$async$I4)
case 7:r=f
q=A.bg(J.w(r.a,d))
if(q==null||q.length===0){p=A.a([],x.t)
u=p
w=1
break}p=J.dv(x.j.a(B.R.bu(0,q,null)),x.P)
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
v_(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$v_=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(r.I4("resumos:favoritos"),$async$v_)
case 3:j=e
w=4
return A.b(A0.GH("resumos"),$async$v_)
case 4:i=e
f=J
w=5
return A.b(M.qY("resumo_"+C.nw(r.d.b)),$async$v_)
case 5:h=f.w(e,C.Cw(r.a.c))
if(r.c==null){w=1
break}r.l(new C.chV(r,h,j,i))
m=r.a
if(m.x)M.j8("resumo_"+C.nw(r.d.b),C.Cw(m.c),!0,null,null,null)
w=6
return A.b(r.I4("resumos:recentes"),$async$v_)
case 6:l=e
J.a44(l,new C.chW(r))
q=l
m=r.a.c
J.Up(q,0,A.a5(["id",m.a,"area",m.b,"tema",m.c,"subtema",m.d,"metodo",C.nw(r.d.b),"ts",Date.now()],x.N,x.z))
t=8
w=11
return A.b(A.bj(),$async$v_)
case 11:p=e
w=12
return A.b(p.aP("String","resumos:recentes",B.R.bh(J.oe(q,500).bp(0),null)),$async$v_)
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
case 10:Br.zt("resumos",r.a.c.a,0)
m=r.a.c
A0.Ui(m.gaq(),1,"resumos",m.b,1)
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$v_,v)},
CM(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$CM=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:j=!r.r
if(r.c!=null)r.l(new C.chJ(r,j))
w=3
return A.b(M.j8("resumo_"+C.nw(r.d.b),C.Cw(r.a.c),!1,null,j,null),$async$CM)
case 3:if(r.d!==D.Be){w=1
break}w=4
return A.b(r.I4("resumos:favoritos"),$async$CM)
case 4:m=e
J.a44(m,new C.chK(r))
q=m
if(j){l=r.a.c
J.Up(q,0,A.a5(["id",l.a,"area",l.b,"tema",l.c,"subtema",l.d,"ts",Date.now()],x.N,x.z))}t=6
w=9
return A.b(A.bj(),$async$CM)
case 9:p=e
w=10
return A.b(p.aP("String","resumos:favoritos",B.R.bh(q,null)),$async$CM)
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
case 8:Bq.MA("resumos",r.a.c.a,j)
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$CM,v)},
YE(){var w=0,v=A.l(x.H),u=this,t,s,r,q
var $async$YE=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:q=!u.ga30()
if(u.c!=null)u.l(new C.chI(u,q))
t=C.nw(u.d.b)
s=C.Cw(u.a.c)
r=q?100:0
w=2
return A.b(M.j8("resumo_"+t,s,!1,q,null,r),$async$YE)
case 2:return A.j(null,v)}})
return A.k($async$YE,v)},
a46(d){return this.bQA(d)},
bQA(d){var w=0,v=A.l(x.H),u,t=this,s,r
var $async$a46=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:if(d===t.d){w=1
break}t.l(new C.cia(t,d))
r=J
w=3
return A.b(M.qY("resumo_"+C.nw(t.d.b)),$async$a46)
case 3:s=r.w(f,C.Cw(t.a.c))
M.j8("resumo_"+C.nw(t.d.b),C.Cw(t.a.c),!0,null,null,null)
if(t.c==null||t.d!==d){w=1
break}t.l(new C.cib(t,s))
case 1:return A.j(u,v)}})
return A.k($async$a46,v)},
v0(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$v0=A.h(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bj(),$async$v0)
case 7:q=a5
d=r.a.c
p=A.bg(J.w(q.a,"metodologias_"+d.a))
if(p!=null&&p.length!==0){o=J.dv(x.j.a(B.R.bu(0,p,null)),x.P)
n=C.e2v(o)
if(r.c!=null)d=n.a!=null||n.b!=null
else d=!1
if(d)r.l(new C.chX(r,n))}t=2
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
return A.b(C.dG9(d.c.a),$async$v0)
case 12:k=a5
if(r.c==null){w=1
break}r.l(new C.chY(r,k))
j=A.a([],x.t)
if(k.a!=null){d=k.a
d.toString
J.bh(j,A.a5(["metodo","cornell","conteudo",r.azf(d)],x.N,x.z))}if(k.b!=null){d=k.b
d.toString
J.bh(j,A.a5(["metodo","feynman","conteudo",r.aB2(d)],x.N,x.z))}i=j
w=J.aq(i)!==0?13:14
break
case 13:t=16
w=19
return A.b(A.bj(),$async$v0)
case 19:h=a5
w=20
return A.b(h.aP("String","metodologias_"+r.a.c.a,B.R.bh(i,null)),$async$v0)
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
if(!(J.B(e,"cornell")&&k.a==null))j=J.B(e,"feynman")&&k.b==null
else j=!0
w=j?21:22
break
case 21:w=23
return A.b(r.C4(J.B(e,"cornell")?D.th:D.ti),$async$v0)
case 23:case 22:r.a.toString
t=2
w=11
break
case 9:t=8
a3=s.pop()
if(r.c==null){w=1
break}r.l(new C.chZ(r))
w=11
break
case 8:w=2
break
case 11:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$v0,v)},
C4(d){return this.bqI(d)},
bqI(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e
var $async$C4=A.h(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:g=d===D.th
if(!g&&d!==D.ti||q.z!=null){w=1
break}p=g?"cornell":"feynman"
q.l(new C.ci2(q,d))
t=4
g=q.a
w=7
return A.b(C.aqM(g.c,p),$async$C4)
case 7:o=a1
if(q.c==null){r=[1]
w=5
break}q.l(new C.ci3(q,d,o))
t=9
w=12
return A.b(A.bj(),$async$C4)
case 12:n=a1
m=A.a([],x.t)
g=q.as.a
if(g!=null)J.bh(m,A.a5(["metodo","cornell","conteudo",q.azf(g)],x.N,x.z))
g=q.as.b
if(g!=null)J.bh(m,A.a5(["metodo","feynman","conteudo",q.aB2(g)],x.N,x.z))
l=m
w=13
return A.b(n.aP("String","metodologias_"+q.a.c.a,B.R.bh(l,null)),$async$C4)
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
break}q.l(new C.ci4(q,i))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.l(new C.ci5(q))
w=r.pop()
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$C4,v)},
azf(d){var w,v,u,t,s,r,q=x.o,p=A.a([],q)
for(w=d.b,v=w.length,u=x.N,t=0;t<w.length;w.length===v||(0,A.I)(w),++t){s=w[t]
p.push(A.a5(["pergunta",s.a,"resposta",s.b],u,u))}q=A.a([],q)
for(w=d.c,v=w.length,t=0;t<w.length;w.length===v||(0,A.I)(w),++t){r=w[t]
q.push(A.a5(["topico",r.a,"conteudo",r.b],u,u))}return A.a5(["palavras_chave",d.a,"perguntas",p,"anotacoes",q,"resumo_geral",d.d],u,x.z)},
aB2(d){var w,v,u,t,s,r,q=x.o,p=A.a([],q)
for(w=d.c,v=w.length,u=x.N,t=0;t<w.length;w.length===v||(0,A.I)(w),++t){s=w[t]
p.push(A.a5(["ponto",s.a,"explicacao",s.b],u,u))}q=A.a([],q)
for(w=d.d,v=w.length,t=0;t<w.length;w.length===v||(0,A.I)(w),++t){r=w[t]
q.push(A.a5(["analogia",r.a,"relacao",r.b],u,u))}return A.a5(["conceito",d.a,"explicacao_simples",d.b,"lacunas",p,"analogias",q,"revisao_final",d.e],u,x.z)},
aLd(){var w,v,u,t,s,r,q,p,o,n,m=this,l=m.a.c,k=l.b+" \xb7 "+l.c+"\n"+l.gaq()+"\n\n",j=m.d
if(j===D.th&&m.as.a!=null){j=m.as.a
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
return k+B.c.a3(v,"\n")}if(j===D.ti&&m.as.b!=null){o=m.as.b
j=x.s
w=A.a(["1. Conceito",o.a,"","2. Explica\xe7\xe3o simples",o.b,"","3. Lacunas"],j)
for(v=o.c,u=v.length,s=0;s<v.length;v.length===u||(0,A.I)(v),++s){n=v[s]
w.push(n.a+": "+n.b)}w.push("")
w.push("4. Analogias")
for(v=o.d,u=v.length,s=0;s<v.length;v.length===u||(0,A.I)(v),++s){p=v[s]
w.push(p.a+": "+p.b)}v=o.e
if(v!=null)B.c.v(w,A.a(["","Revis\xe3o final",v],j))
return k+B.c.a3(w,"\n")}j=new A.e2(A.a([l.f,l.r,l.w],x.m),x.y).a3(0,"\n\n")
w=A.S("<!--[\\s\\S]*?-->",!0,!1,!1,!1)
j=A.a6(j,w,"")
w=A.S("!\\[[^\\]]*\\]\\([^)]*\\)",!0,!1,!1,!1)
j=A.a6(j,w,"")
w=A.S(">\\s*\\[!(WARNING|NOTE|TIP|IMPORTANT)\\]",!1,!1,!1,!1)
j=A.a6(j,w,"")
w=A.S("[#*`>]",!0,!1,!1,!1)
return k+A.a6(j,w,"")},
a31(){var w=0,v=A.l(x.H),u,t=this
var $async$a31=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=3
return A.b(A.nK(new A.mt(t.aLd())),$async$a31)
case 3:if(t.c==null){w=1
break}t.l(new C.ci0(t))
A.fK(B.uk,new C.ci1(t),x.H)
case 1:return A.j(u,v)}})
return A.k($async$a31,v)},
A(d){var w,v,u,t,s,r,q,p=this,o=null,n=A.ac(d,B.T,x.w).w.a,m=n.a,l=m>=1024,k=p.a.c,j=m>=840?800:m,i=n.b
i=l?i:i*0.96
w=l?D.aH7:o
v=l?o:AD.i0
u=p.bKs(k)
m=m<380
t=m?16:20
m=m?16:20
s=x.p
r=A.a([A.d(k.b.toUpperCase(),o,o,o,o,o,D.e_I,o,o,o),B.aa,A.d(k.gaq(),o,o,o,o,o,D.dZ_,o,o,o),B.J,D.y_,B.J,p.bMJ()],s)
q=k.x
if(q!=null&&B.b.q(q).length!==0)B.c.v(r,A.a([B.a7,p.bez(k)],s))
r.push(B.J)
r.push(p.bKv(k))
return A.aX(!1,B.H,!0,o,A.r(o,A.x(A.a([u,A.Z(A.bo(!0,o,r,o,o,new A.O(t,20,m,96),o,o,B.B,!1),1),p.be2()],s),B.j,o,B.d,B.e,0,B.i),B.a1,o,o,new A.u(B.y,o,w,v,o,o,B.k),o,i,o,o,o,o,o,j),B.h,B.y,0,o,o,o,o,o,B.S)},
bKs(d){var w,v,u,t,s=null,r=this.a.r
r=A.aX(!1,B.H,!0,s,A.az(!1,s,!0,D.dNq,B.b1,!0,s,s,s,s,s,s,s,s,s,s,s,r,s,s,s,s,s,s,s),B.h,B.y,0,s,s,B.b1,s,s,B.S)
w=x.p
v=A.Z(A.x(A.a([A.d(d.c,s,1,B.w,s,s,D.dV1,B.I,s,s),B.aF,A.d(d.b,s,1,B.w,s,s,B.dC,B.I,s,s)],w),B.j,s,B.d,B.e,0,B.i),1)
u=this.r
t=u?B.df:B.c4
return A.r(s,A.M(A.a([r,v,A.aX(!1,B.H,!0,s,A.az(!1,s,!0,new A.aa(44,44,A.al(t,u?D.LE:B.f,s,s,s,22),s),B.b1,!0,s,s,s,s,s,s,s,s,s,s,s,this.gbKq(),s,s,s,s,s,s,s),B.h,B.y,0,s,s,B.b1,s,s,B.S)],w),B.j,s,B.d,B.e,0,s,s),B.h,s,s,K.Kl,s,s,s,s,B.fr,s,s,s)},
bez(d){var w=$.cE()
return A.dl(w,new C.chT(w,"resumo:"+d.a,d),null,null)},
bMJ(){var w,v,u,t,s,r,q,p,o,n=null,m=[D.dwg,D.dwh,D.dwi,D.dwk,D.dwl,D.dwj],l=A.p(999),k=A.ah(B.d4,1),j=A.a([],x.p)
for(w=x.O,v=0;v<6;++v){u={}
t=m[v]
u.a=null
s=u.a=t.a
r=this.d===s
q=r?B.aj:B.K
p=new A.ap(999,999)
o=new A.ap(999,999)
r=r?B.f:B.a2
j.push(new A.fZ(A.az(!1,new A.ay(o,o,o,o),!0,new A.C(AC.ya,A.d(t.b,n,1,n,n,n,new A.t(!0,r,n,n,n,n,13,B.p,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n),n),n,!0,n,n,n,n,new A.z("resumo-metodo-"+s.b,w),n,n,n,n,n,n,new C.ci9(u,this),n,n,n,n,n,n,n),B.S,!1,0,q,n,n,n,n,!0,B.h,B.H,new A.ay(p,p,p,p),n))}return A.dF(A.r(n,A.M(j,B.j,n,B.d,B.e,0,n,n),B.h,n,n,new A.u(B.y,n,k,l,n,n,B.k),n,n,n,n,B.eX,n,n,n),n,B.G,n,n,n,n,!1,B.F)},
bKv(d){var w,v,u=this
switch(u.d.a){case 1:if(u.x&&u.as.a==null)return u.axA("Cornell")
w=u.as.a
if(w==null)return u.aFi("Cornell")
return u.bSA(w)
case 2:if(u.x&&u.as.b==null)return u.axA("Feynman")
v=u.as.b
if(v==null)return u.aFi("Feynman")
return u.bSB(v)
case 0:return u.bSz(d)
case 3:return u.bSH(d)
case 4:return u.bSy(d)
case 5:return u.bSC(d)}},
axA(d){var w=null
return new A.C(B_.uq,A.x(A.a([Ah.KF,B.a7,A.d("Carregando o m\xe9todo "+d+"...",w,w,w,w,w,Ab.mO,w,w,w)],x.p),B.j,w,B.d,B.e,0,B.i),w)},
aFi(d){var w,v,u,t=this,s=null,r=A.p(16),q=A.ah(D.aSi,1),p=x.p,o=A.a([A.d(d==="Cornell"?"O M\xe9todo Cornell organiza o conte\xfado em palavras-chave, perguntas de revis\xe3o e anota\xe7\xf5es.":"O M\xe9todo Feynman explica o conte\xfado em 4 passos, com linguagem simples e analogias.",s,s,s,s,s,D.e6M,B.I,s,s),B.z],p),n=t.Q
if(n!=null)B.c.v(o,A.a([B.aa,A.d(n,s,s,s,s,s,D.avF,B.I,s,s)],p))
else if(t.y)o.push(A.d("N\xe3o foi poss\xedvel consultar o m\xe9todo "+d+" agora. Confira a conex\xe3o e tente de novo.",s,s,s,s,s,D.avF,B.I,s,s))
o.push(B.a7)
n=t.z!=null?s:new C.ci7(t,d)
w=A.bN(D.LE,s,s,s,s,s,s,s,Bj.jP,s,new A.bd(A.p(999),B.A),s,s,s)
v=t.z!=null
u=v?B.lH:Au.a3D
o.push(H.d_(u,new A.z("resumo-gerar-"+d.toLowerCase(),x.O),A.d(v?"Gerando\u2026":"Gerar com IA",s,s,s,s,s,B.c2,s,s,s),n,w))
if(t.y)B.c.v(o,A.a([B.a7,A.fo(B.cP,s,new C.ci8(t),s)],p))
return A.r(s,A.x(o,B.j,s,B.d,B.e,0,B.i),B.h,s,s,new A.u(s,s,q,r,s,s,B.k),s,s,s,s,B.c9,s,s,s)},
bSz(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=d.r,k=d.w,j=x.as,i=A.G(new A.R(A.a([new A.aG("resumo","Resumo",d.f),new A.aG("exemplos","Exemplos",l),new A.aG("termos","Termos",k)],x.aR),new C.cie(),j),j.i("J.E"))
if(i.length===0)return D.de7
w=B.c.aO(i,new C.cif(n))?n.e:B.c.gN(i).a
j=B.c.h9(i,new C.cig(w)).c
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
o=p?B.aj:B.K
p=p?B.f:B.a2
l.push(A.az(!1,m,!0,A.r(m,A.d(r.b,m,m,m,m,m,new A.t(!0,p,m,m,m,m,14,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m,m),B.h,m,m,new A.u(m,m,new A.bq(B.A,B.A,new A.as(o,2,B.D,-1),B.A),m,m,m,B.k),m,m,m,m,B.lk,m,m,m),m,!0,m,m,m,m,m,m,m,m,m,m,m,new C.cih(s,n),m,m,m,m,m,m,m))}B.c.v(u,A.a([A.M(l,B.j,m,B.d,B.e,0,m,m),D.y_,B.J],v))}u.push(new C.aEP(j,n.f,m))
return A.x(u,B.n,m,B.d,B.e,0,B.i)},
bSA(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.c
h.toString
h=A.ac(h,B.T,x.w).w
w=A.d("Palavras-chave".toUpperCase(),i,i,i,i,i,D.AO,i,i,i)
v=x.p
u=A.a([],v)
for(t=d.a,s=t.length,r=0;r<t.length;t.length===s||(0,A.I)(t),++r){q=t[r]
p=B.aj.j(0.12)
o=new A.ap(999,999)
n=j.f
u.push(A.r(i,A.d(q,i,i,i,i,i,new A.t(!0,X.e3,i,i,i,i,13*n,B.p,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i),i,i,i),B.h,i,i,new A.u(p,i,i,new A.ay(o,o,o,o),i,i,B.k),i,i,i,i,B.fJ,i,i,i))}w=A.a([new A.C(B.cg,w,i),A.cv(B.az,u,B.aM,i,8,8),B.bq,new A.C(B.cg,A.d("Perguntas de revis\xe3o".toUpperCase(),i,i,i,i,i,D.AO,i,i,i),i)],v)
for(u=d.b,t=u.length,r=0;r<u.length;u.length===t||(0,A.I)(u),++r)B.c.v(w,A.a([new C.ajl(u[r],j.f,i),B.M],v))
m=A.x(w,B.n,i,B.d,B.e,0,B.i)
w=A.a([new A.C(B.cg,A.d("Anota\xe7\xf5es".toUpperCase(),i,i,i,i,i,D.AO,i,i,i),i)],v)
for(u=d.c,t=u.length,r=0;r<u.length;u.length===t||(0,A.I)(u),++r){l=u[r]
s=14*j.f
p=A.d(l.a,i,i,i,i,i,new A.t(!0,B.f,i,i,i,i,s,B.p,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i),i,i,i)
B.c.v(w,A.a([p,B.aa,A.d(l.b,i,i,i,i,i,new A.t(!0,B.n4,i,i,i,i,s,i,i,i,i,i,1.6,i,i,i,i,i,i,i,i,i,i,i,i,i),i,i,i),B.J],v))}k=A.x(w,B.n,i,B.d,B.e,0,B.i)
w=A.p(16)
u=A.ah(B.d4,1)
t=A.a([],v)
if(h.a.a>=768)t.push(new A.qA(A.M(A.a([A.Z(new A.C(B.ac,m,i),36),D.feB,A.Z(new A.C(B.ac,k,i),64)],v),B.av,i,B.d,B.e,0,i,i),i))
else B.c.v(t,A.a([new A.C(B.ac,m,i),D.y_,new A.C(B.ac,k,i)],v))
h=d.d
if(h!=null)B.c.v(t,A.a([D.y_,new A.C(B.ac,A.x(A.a([new A.C(B.cg,A.d("Resumo-s\xedntese".toUpperCase(),i,i,i,i,i,D.AO,i,i,i),i),A.d(h,i,i,i,i,i,A.ae(i,i,B.ey,i,i,i,i,i,i,i,i,14*j.f,i,i,i,i,1.6,!0,i,i,i,i,i,i,i,i),i,i,i)],v),B.n,i,B.d,B.e,0,B.i),i)],v))
return A.r(i,A.x(t,B.j,i,B.d,B.e,0,B.i),B.a1,i,i,new A.u(i,i,u,w,i,i,B.k),i,i,i,i,i,i,i,i)},
bSB(d){var w,v,u=null,t=new C.cii(),s=new C.cik(this),r=new C.cij(this),q=x.p
r=A.a([t.$3(1,"Conceito",s.$1(d.a)),t.$3(2,"Explica\xe7\xe3o simples",s.$1(d.b)),t.$3(3,"Lacunas",r.$1(d.c)),t.$3(4,"Analogias",r.$1(d.d))],q)
t=d.e
if(t!=null){w=A.p(16)
v=A.ah(B.d4,1)
r.push(A.r(u,A.x(A.a([new A.C(B.cg,A.d("Revis\xe3o final".toUpperCase(),u,u,u,u,u,D.AO,u,u,u),u),s.$1(t)],q),B.n,u,B.d,B.e,0,B.i),B.h,u,u,new A.u(u,u,v,w,u,u,B.k),u,u,u,u,B.ac,u,u,1/0))}return A.x(r,B.j,u,B.d,B.e,0,B.i)},
adv(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=new C.chQ(),j=A.a([],x.bJ),i=new C.chR(j),h=new A.e2(A.a([d.f,d.r,d.w],x.m),x.y).a3(0,"\n\n"),g=A.S("<!--[\\s\\S]*?-->",!0,!1,!1,!1)
for(h=A.a6(h,g,"").split("\n"),g=h.length,w=d.d,v=w!=null,u=d.c,t=0;t<g;++t){s=B.b.q(h[t])
if(s.length===0||B.b.O(s,"|"))continue
r=A.S("^#{1,6}\\s+(.*)$",!0,!1,!1,!1).bo(s)
if(r!=null){q=r.b[1]
q.toString
i.$1(k.$1(q))
continue}p=A.S("^([-*+]|\\d+[.)])\\s+(.*)$",!0,!1,!1,!1).bo(s)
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
g.push(new A.Y(l,o))}}if(g.length!==0)return A.c3(g,0,A.cw(14,"count",x.S),x.aY).bp(0)
return A.a([new A.Y(d.gaq(),"Sem conte\xfado neste t\xf3pico.")],h)},
Of(d,e){var w=null,v=A.p(16),u=A.ah(B.d4,1),t=this.f
return A.r(w,A.x(A.a([A.d(d,w,w,w,w,w,A.ae(w,w,P.qo,w,w,w,w,w,w,w,w,15*t,w,w,B.p,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.M,e],x.p),B.n,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(B.y,w,u,v,w,w,B.k),w,w,w,B.cg,B.ac,w,w,1/0)},
akf(d){var w=null
return A.d(d,w,w,w,w,w,A.ae(w,w,B.ey,w,w,w,w,w,w,w,w,14*this.f,w,w,w,w,1.6,!0,w,w,w,w,w,w,w,w),w,w,w)},
bSH(d){var w,v,u,t,s,r,q=this,p=null,o=q.adv(d),n=q.Of("1 \xb7 Explore",q.akf("Passe os olhos pelos pontos do tema: "+new A.ab(o,new C.cil(),A.a2(o).i("ab<1,c>")).a3(0," \xb7 ")+".")),m=x.p,l=A.a([],m)
for(w=o.length,v=0;v<o.length;o.length===w||(0,A.I)(o),++v){u=o[v]
t=q.f
l.push(new A.C(AB.kr,A.d("\u2022 O que \xe9 "+u.a+" e quando se aplica?",p,p,p,p,p,new A.t(!0,B.ey,p,p,p,p,14*t,p,p,p,p,p,1.6,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p),p))}l=q.Of("2 \xb7 Pergunte",A.x(l,B.n,p,B.d,B.e,0,B.i))
w=A.a([],m)
for(t=o.length,v=0;v<o.length;o.length===t||(0,A.I)(o),++v){u=o[v]
s=14*q.f
r=A.d(u.a,p,p,p,p,p,new A.t(!0,B.f,p,p,p,p,s,B.p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p)
B.c.v(w,A.a([r,B.aa,A.d(u.b,p,p,p,p,p,new A.t(!0,B.ey,p,p,p,p,s,p,p,p,p,p,1.6,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p),B.a7],m))}return A.x(A.a([n,l,q.Of("3 \xb7 Leia",A.x(w,B.n,p,B.d,B.e,0,B.i)),q.Of("4 \xb7 Recite",q.akf("Feche o texto e explique "+d.gaq()+" em voz alta, com as suas palavras, sem olhar. Travou num ponto? \xc9 esse ponto que volta para a leitura.")),q.Of("5 \xb7 Revise",q.akf("Volte \xe0s perguntas do passo 2 e responda cada uma de cabe\xe7a. O que sair f\xe1cil est\xe1 fixado, o que travar entra na pr\xf3xima revis\xe3o."))],m),B.j,p,B.d,B.e,0,B.i)},
bSy(d){var w,v,u,t=null,s=this.adv(d),r=new C.cic(this),q=A.p(16),p=A.ah(B.d4,1),o=x.p,n=A.a([new N.k3(t,A.a([r.$2$cabecalho("CONCEITO",!0),r.$2$cabecalho("O ESSENCIAL",!0)],o))],x.T)
for(w=s.length,v=0;v<s.length;s.length===w||(0,A.I)(s),++v){u=s[v]
n.push(new N.k3(t,A.a([r.$1(u.a),r.$1(u.b)],o)))}return A.r(t,N.ZM(D.dQH,n,D.cYy,Z.uJ,Z.t0),B.a1,t,t,new A.u(B.y,t,p,q,t,t,B.k),t,t,t,t,t,t,t,t)},
bSC(d){var w,v,u,t,s,r,q=null,p=this.adv(d),o=x.p,n=A.a([],o)
for(w=0;w<p.length;++w){v=new A.ap(16,16)
u=new A.as(B.aj,1.4,B.D,-1)
t=p[w]
s=this.f
r=A.d(t.a,q,q,q,q,q,new A.t(!0,P.qo,q,q,q,q,15*s,B.p,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q)
v=A.a([A.r(q,A.x(A.a([r,B.M,A.d(t.b,q,q,q,q,q,new A.t(!0,B.ey,q,q,q,q,14*s,q,q,q,q,q,1.6,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q)],o),B.n,q,B.d,B.e,0,B.i),B.h,q,q,new A.u(B.y,q,new A.bq(u,u,u,u),new A.ay(v,v,v,v),q,q,B.k),q,q,q,q,B.ac,q,q,1/0)],o)
if(w<p.length-1)v.push(D.dfn)
B.c.v(n,v)}return A.x(n,B.j,q,B.d,B.e,0,B.i)},
be2(){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c
i.toString
w=A.ac(i,B.T,x.w).w.a.a<430
v=w?40:48
i=w?12:16
u=w?12:16
t=k.awF("A",13,new C.chN(k),v)
s=w?40:52
r=A.d(""+B.l.ab(k.f*100)+"%",j,j,j,j,j,AW.lM,B.I,j,j)
q=k.awF("A",18,new C.chO(k),v)
p=k.ga30()?B.aj:B.y
o=w?10:12
o=A.bN(p,j,j,j,j,B.f,j,Ax.nX,new A.O(o,0,o,0),j,new A.bd(A.p(999),B.A),j,j,B.Tz)
p=A.al(k.ga30()?AU.e8:B.cX,j,j,j,j,17)
p=H.d_(p,D.fb5,A.d(k.ga30()?"Conclu\xeddo":"Concluir",j,j,j,j,j,j,j,j,j),k.gbbf(),o)
o=A.jr(v,v)
n=k.w
m=n?B8.dp:Ar.lp
l=x.p
return A.r(j,A.M(A.a([t,new A.aa(s,j,r,j),q,B.O,new A.bO(1,B.al,new A.bW(B.aD,j,j,A.db(B.aD,A.M(A.a([p,A.b5(j,o,j,j,A.al(m,n?B7.ki:B.f,j,j,j,20),j,j,k.gbKu(),B.W,j,j,"Copiar",j),A.b5(j,A.jr(v,v),j,j,D.bsu,j,j,new C.chP(k),B.W,j,j,"Enviar",j)],l),B.j,j,B.d,B.E,0,j,j),B.h,B.aL),j),j)],l),B.j,j,B.d,B.e,0,j,j),B.h,j,j,D.aJX,j,j,j,j,new A.O(i,10,u,14),j,j,j)},
awF(d,e,f,g){var w=null
return A.aX(!1,B.H,!0,A.p(8),A.az(!1,A.p(8),!0,new A.aa(g,40,A.aR(A.d(d,w,w,w,w,w,A.ae(w,w,B.f,w,w,w,w,w,w,w,w,e,w,w,B.p,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w,w,w),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),B.h,B.y,0,w,w,w,w,w,B.S)}}
C.ajl.prototype={
K(){return new C.aOM()}}
C.aOM.prototype={
A(d){var w=this,v=null,u=w.a.c,t=B.y.j(0.5),s=A.p(12),r=A.ah(B.d4,1),q=A.p(12),p=A.Z(A.d(u.a,v,v,v,v,v,A.ae(v,v,B.f,v,v,v,v,v,v,v,v,14*w.a.d,v,v,B.p,v,1.4,!0,v,v,v,v,v,v,v,v),v,v,v),1),o=x.p
o=A.a([A.az(!1,q,!0,new A.C(B.bb,A.M(A.a([p,B.O,A.al(w.d?Bb.qW:Bh.ln,B.a2,v,v,v,16)],o),B.n,v,B.d,B.e,0,v,v),v),v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.ctg(w),v,v,v,v,v,v,v)],o)
if(w.d&&u.b.length!==0)o.push(new A.C(AN.a_H,new A.bW(B.a8,v,v,A.d(u.b,v,v,v,v,v,A.ae(v,v,B.a2,v,v,v,v,v,v,v,v,14*w.a.d,v,v,v,v,1.6,!0,v,v,v,v,v,v,v,v),v,v,v),v),v))
return A.r(v,A.xd(B.aR,A.x(o,B.j,v,B.d,B.e,0,B.i),B.v,B.aA,A5.e4,v),B.h,v,v,new A.u(t,v,r,s,v,v,B.k),v,v,v,v,v,v,v,v)}}
C.aEP.prototype={
CO(d,e){var w,v,u,t,s,r,q,p=A.a([],x.c0),o=new C.bRL(p)
for(w=A.S("(\\*\\*[^*]+\\*\\*|__[^_]+__|\\*[^*\\n]+\\*|_[^_\\n]+_|`[^`]+`|\\[[^\\]]+\\]\\([^)]*\\))",!0,!1,!1,!1).hL(0,d),w=new A.o4(w.a,w.b,w.c),v=x.a0,u=0;w.t();){t=w.d
s=(t==null?v.a(t):t).b
r=s.index
o.$2(B.b.Z(d,u,r),e)
q=s[0]
q.toString
if(B.b.O(q,"**")||B.b.O(q,"__"))o.$2(B.b.Z(q,2,q.length-2),e.pq(B.f,B.p))
else if(B.b.O(q,"`"))o.$2(B.b.Z(q,1,q.length-1),e.bYh(A9.fG,"monospace"))
else if(B.b.O(q,"["))o.$2(B.b.Z(q,1,B.b.cd(q,"]")),e.Tp(A9.fG,B.kV))
else o.$2(B.b.Z(q,1,q.length-1),e.bYi(B.b6,B.bA))
u=r+s[0].length}o.$2(B.b.aA(d,u),e)
return p},
A(c5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=this,b6=null,b7="resumos-heading-",b8="^[-*+]\\s+",b9=b5.d,c0=A.ae(b6,b6,B.ey,b6,b6,b6,b6,b6,b6,b6,b6,15*b9,b6,b6,b6,b6,1.8,!0,b6,b6,b6,b6,b6,b6,b6,b6),c1=x.p,c2=A.a([],c1),c3=A.S("<!--[\\s\\S]*?-->",!0,!1,!1,!1),c4=A.a6(b5.c,c3,"").split("\n")
for(c3=x.O,w=x.s,v=x.e,u=v.i("at.E"),t=x.a4,s=x.T,r=0;q=c4.length,r<q;++r){p=c4[r]
o=B.b.q(p)
if(o.length===0){c2.push(B.M)
continue}n=A.S("^!\\[([^\\]]*)\\]\\(([^)]+)\\)$",!0,!1,!1,!1).bo(o)
if(n!=null){c2.push(new A.C(B.oQ,new A.pw(new C.bRN(A.lq(n.b[2]),n),b6),b6))
continue}if(B.b.O(o,"|")&&B.b.cJ(o,"|")){m=A.a([],t)
while(r<q){l=B.b.q(c4[r])
if(!B.b.O(l,"|")||!B.b.cJ(l,"|"))break
k=A.G(new A.ab(A.a(B.b.Z(l,1,l.length-1).split("|"),w),new C.bRO(),v),u)
if(!B.c.cG(k,new C.bRP()))m.push(k);++r}--r
if(m.length!==0){j=B.c.ca(m,0,new C.bRQ())
q=Bk.bKV(B.d4)
i=A.a([],s)
for(h=0;h<m.length;++h){g=h===0
f=g?B.aj.j(0.16):B.K
e=A.a([],c1)
for(d=0;d<j;++d){a0=m[h]
a0=d<a0.length?a0[d]:""
a0=b5.CO(a0,g?c0.pq(B.f,B.p):c0)
e.push(new A.b4(D.aHX,new A.C(B.ho,A.eF(new A.bm(b6,a0,b6,B.a3,b6,b6,b6,b6,b6,b6,b6),b6,b6,b6,b6,b6),b6),b6))}i.push(new N.k3(new A.u(f,b6,b6,b6,b6,b6,B.k),e))}c2.push(new A.C(B.m6,new A.JJ(B.F,!1,b6,b6,b6,N.ZM(q,i,b6,AA.WV,Z.t0),B.G,b6,b6),b6))}continue}i=A.S("^(---+|\\*\\*\\*+|___+)$",!0,!1,!1,!1)
if(i.b.test(o)){c2.push(D.ddJ)
continue}if(B.b.O(o,"#")){a1=A.S("^#{1,6}",!0,!1,!1,!1).bo(o).b[0].length
q=A.S("^#{1,6}\\s*",!0,!1,!1,!1)
a2=B.b.q(A.a6(o,q,""))
if(c2.length!==0)if(J.B(B.c.gam(c2).a,new A.z(b7+a2,c3)))continue
switch(a1){case 1:q=21
break
case 2:q=19
break
case 3:q=17
break
default:q=15.5
break}i=a1===1?22:18
q=b5.CO(a2,new A.t(!0,B.f,b6,b6,b6,b6,q*b9,B.p,b6,b6,b6,b6,1.3,b6,b6,b6,b6,b6,b6,b6,b6,b6,b6,b6,b6,b6))
c2.push(new A.C(new A.O(0,i,0,7),A.eF(new A.bm(b6,q,b6,B.a3,b6,b6,b6,b6,b6,b6,b6),b6,b6,b6,b6,b6),new A.z(b7+a2,c3)))}else{i=A.S(b8,!0,!1,!1,!1)
if(!i.b.test(o)){i=A.S("^\\d+[.)]\\s+",!0,!1,!1,!1)
i=i.b.test(o)}else i=!0
if(i){a3=A.S("^(\\d+[.)])\\s+(.*)$",!0,!1,!1,!1).bo(o)
a4=B.m.U(p.length-B.b.aW9(p).length,0,8)
q=a3==null
i=q?18:30
if(q)g=new A.C(As.up,A.r(b6,b6,B.h,b6,b6,D.aIc,b6,5,b6,b6,b6,b6,b6,5),b6)
else{g=a3.b[1]
g.toString
g=A.d(g,b6,b6,b6,b6,b6,c0.pq(B.aj,B.p),b6,b6,b6)}q=q?b6:a3.b[2]
if(q==null){q=A.S(b8,!0,!1,!1,!1)
q=A.h2(o,q,"",0)}q=b5.CO(q,c0)
c2.push(new A.C(new A.O(8+a4*2,0,0,5),new A.aV(B.F,B.d,B.e,B.n,b6,B.i,b6,0,A.a([new A.aa(i,b6,g,b6),new A.aO(1,B.P,A.eF(new A.bm(b6,q,b6,B.a3,b6,b6,b6,b6,b6,b6,b6),b6,b6,b6,b6,b6),b6)],c1),b6),b6))}else if(B.b.O(o,">")){i=A.S("^>\\s?",!0,!1,!1,!1)
a5=B.b.q(A.h2(o,i,"",0))
for(;;){a6=r+1
if(!(a6<q&&B.b.O(B.b.q(c4[a6]),">")))break
i=B.b.q(c4[a6])
g=A.S("^>\\s?",!0,!1,!1,!1)
a7=B.b.q(A.h2(i,g,"",0))
if(a7.length!==0)a5=a5.length===0?a7:a5+"\n"+a7
r=a6}a8=A.S("^\\[!(WARNING|NOTE|TIP|IMPORTANT)\\]\\s*",!1,!1,!1,!1).bo(a5)
a9=a8!=null
if(a9){q=a8.b
a5=B.b.q(B.b.aA(a5,q.index+q[0].length))}if(a5.length===0)continue
b0=a9?B.ai:B.aj
b1=B.c.aO(c2,new C.bRR())
if(a9)q=b1?new A.z("resumos-alerta-prova-"+c2.length,c3):D.ayC
else q=b6
i=b0.j(a9?0.13:0.08)
g=new A.ap(10,10)
f=A.a([],c1)
if(a9)B.c.v(f,A.a([A.al(D.boF,b0,b6,b6,b6,20),Ai.jX],c1))
e=b5.CO(a5,c0)
f.push(new A.aO(1,B.P,A.eF(new A.bm(b6,e,b6,B.a3,b6,b6,b6,b6,b6,b6,b6),b6,b6,b6,b6,b6),b6))
c2.push(A.r(b6,new A.aV(B.F,B.d,B.e,B.n,b6,B.i,b6,0,f,b6),B.h,b6,b6,new A.u(i,b6,new A.bq(B.A,B.A,B.A,new A.as(b0,4,B.D,-1)),new A.ay(g,g,g,g),b6,b6,B.k),b6,b6,q,Al.ku,B.hp,b6,b6,1/0))}else{b2=A.S("^([^:]{2,36}):\\s+(.+)$",!0,!1,!1,!1).bo(o)
if(b2!=null&&!B.b.O(o,"http")){q=b2.b
i=q[1]
i.toString
b3=B.b.q(i)
q=q[2]
q.toString
i=new A.ap(10,10)
b4=new A.as(B.d4,1,B.D,-1)
c2.push(A.r(b6,new A.pw(new C.bRS(b5,b3,c0,B.b.q(q)),b6),B.h,b6,b6,new A.u(B.f.j(0.035),b6,new A.bq(b4,b4,b4,b4),new A.ay(i,i,i,i),b6,b6,B.k),b6,b6,b6,B.bO,Bs.Ds,b6,b6,1/0))}else{q=b5.CO(o,c0)
c2.push(new A.C(B.bO,A.eF(new A.bm(b6,q,b6,B.a3,b6,b6,b6,b6,b6,b6,b6),b6,b6,b6,b6,b6),b6))}}}}return new A.b4(B0.q4,B9.dS5(A.x(c2,B.n,b6,B.d,B.e,0,B.i)),b6)}}
C.BR.prototype={
K(){return new C.an6(D.csP,D.abG,Ak.FD,B.bl,B.bl,D.FH,B.r,new A.ci(B.aQ,$.aD()))}}
C.an6.prototype={
gajc(){var w=this.dx
return w==null?this.dx=A.i9(0,!0,null,null):w},
gafB(){var w=this.dy
return w==null?this.dy=A.kf(!0,null,!0,!0,null,null,!1):w},
ga02(){var w=this.fr
return w==null?this.fr="todos":w},
gyG(){var w=this.fx
return w==null?this.fx=AI.QR:w},
gaHs(){var w,v,u,t,s=A.a([],x.t)
for(w=J.aj(this.w);w.t();){v=w.gC(w)
u=J.P(v)
t=u.h(v,"metodo")
t=t==null?null:B.b.q(J.a1(t))
if((t==null?"":t).length===0)u=C.nw(this.a.d)==="conceituais"
else{u=u.h(v,"metodo")
u=u==null?null:B.b.q(J.a1(u))
u=C.nw(u==null?"":u)===C.nw(this.a.d)}if(u)s.push(v)}return s},
gaLz(){return J.kG(this.d,0,new C.dpP())},
gbQe(){return J.kG(this.f,0,new C.dpQ())},
a2(){var w,v=this
v.a7()
if(v.a.at!=null){w=v.gaxb()
v.cx=w
v.cy.sd1(0,w)}v.Bv()
v.uZ()},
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
Cf(d){return this.bzN(d)},
bzN(d){var w=0,v=A.l(x.E),u,t=2,s=[],r,q,p,o,n
var $async$Cf=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bj(),$async$Cf)
case 7:r=f
q=A.bg(J.w(r.a,d))
if(q==null||q.length===0){u=B.bl
w=1
break}p=J.fm(x.j.a(B.R.bu(0,q,null)),x.f)
p=A.eQ(p,new C.dpo(),p.$ti.i("J.E"),x.P)
p=A.G(p,A.N(p).i("J.E"))
u=p
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
u=B.bl
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Cf,v)},
uZ(){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j
var $async$uZ=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:n=Aj.dFT().bU(new C.dp3())
m=t.Cf("resumos:favoritos")
l=t.Cf("resumos:recentes")
k=A0.GH("resumos").bU(new C.dp4())
w=3
return A.b(n,$async$uZ)
case 3:j=e
if(t.c==null){w=1
break}t.l(new C.dp5(t,j))
w=4
return A.b(m,$async$uZ)
case 4:s=e
w=5
return A.b(l,$async$uZ)
case 5:r=e
w=6
return A.b(k,$async$uZ)
case 6:q=e
w=7
return A.b(M.qY("resumo_"+C.nw(t.a.d)),$async$uZ)
case 7:p=e
if(t.c==null){w=1
break}t.l(new C.dp6(t,s,r,q,p))
w=t.a.at!=null?8:10
break
case 8:w=11
return A.b(t.Sc(),$async$uZ)
case 11:w=9
break
case 10:o=t.cx
if(B.b.q(o).length!==0)t.Hp(o)
case 9:case 1:return A.j(u,v)}})
return A.k($async$uZ,v)},
CF(){var w=0,v=A.l(x.H),u,t=this,s,r,q,p
var $async$CF=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=3
return A.b(t.Cf("resumos:favoritos"),$async$CF)
case 3:s=e
w=4
return A.b(t.Cf("resumos:recentes"),$async$CF)
case 4:r=e
w=5
return A.b(A0.GH("resumos"),$async$CF)
case 5:q=e
w=6
return A.b(M.qY("resumo_"+C.nw(t.a.d)),$async$CF)
case 6:p=e
if(t.c==null){w=1
break}t.l(new C.dpy(t,s,r,q,p))
case 1:return A.j(u,v)}})
return A.k($async$CF,v)},
ayX(d){var w=J.dj(this.gyG()),v=x.c,u=v.i("eL<J.E,c>")
return A.cl(new A.eL(new A.R(new A.e2(w.ed(w,new C.dpb()).dK(0,new C.dpc(),x.d),v),d,v.i("R<J.E>")),new C.dpd(),u),u.i("J.E")).a},
bp_(d){var w=J.dj(this.gyG()),v=x.c,u=v.i("eL<J.E,c>")
return A.cl(new A.eL(new A.R(new A.e2(w.ed(w,new C.dpj()).dK(0,new C.dpk(),x.d),v),d,v.i("R<J.E>")),new C.dpl(),u),u.i("J.E")).a},
aAU(d,e){return this.bp_(new C.dpi(E.dq(d),E.dq(e)))},
ayV(d){return this.ayX(new C.dp9(E.dq(d)))},
ayW(d,e){return this.ayX(new C.dpa(E.dq(d),E.dq(e)))},
I3(d,e,f){return this.bzF(d,e,f,f.i("L<0>?"))},
bzF(d,e,f,g){var w=0,v=A.l(g),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$I3=A.h(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bj(),$async$I3)
case 7:r=i
q=A.bg(J.w(r.a,d))
if(q==null||q.length===0){u=null
w=1
break}o=J.dv(x.j.a(B.R.bu(0,q,null)),x.P)
n=A.N(o).i("@<b0.E>").cp(f).i("ab<1,2>")
m=A.G(new A.ab(o,e,n),n.i("at.E"))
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
CN(d,e){return this.bs1(d,e)},
bs1(d,e){var w=0,v=A.l(x.H),u=1,t=[],s,r,q,p,o
var $async$CN=A.h(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.bj(),$async$CN)
case 6:s=g
w=7
return A.b(s.aP("String",d,B.R.bh(e,null)),$async$CN)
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
return A.k($async$CN,v)},
gaxb(){var w=this,v=A.a([w.a.ax],x.m),u=w.a.at
if(u!=null)v.push("artigo "+A.n(u))
v.push(w.a.ay)
v.push(w.a.ch)
return new A.R(v,new C.doY(),x.bR).a3(0," ")},
bKh(d){var w,v,u,t,s,r=this,q=r.a.at
if(q==null)return!1
w=d.b
if(w==null)w=""
v=d.c
if(v==null)v=""
u=E.dq(d.a+" "+w+" "+v+" "+d.gaq())
v=A.S("(?:art\\.?|artigo)\\s*"+A.n(q)+"(?![0-9])",!0,!1,!1,!1)
if(!v.b.test(u))return!1
w=r.a.ax
t=E.dq(w==null?"":w)
w=r.a.ay
s=E.dq(w==null?"":w)
w=!0
if(!(t.length!==0&&B.b.k(u,t)))if(!(s.length!==0&&B.b.k(u,s))){w=r.a.as
w=B.b.k(u,E.dq(w==null?"":w))}return w},
Sc(){var w=0,v=A.l(x.H),u,t=this,s,r,q
var $async$Sc=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:if(t.ax||t.a.at==null){w=1
break}t.ax=!0
w=3
return A.b(t.Hp(t.gaxb()),$async$Sc)
case 3:if(t.c==null){w=1
break}s=t.x
r=A.a2(s).i("R<1>")
q=A.G(new A.R(s,t.gbKg(),r),r.i("J.E"))
w=q.length!==0?4:5
break
case 4:w=6
return A.b(t.Bg(B.c.gN(q)),$async$Sc)
case 6:w=1
break
case 5:t.l(new C.dpO(t))
case 1:return A.j(u,v)}})
return A.k($async$Sc,v)},
Bv(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$Bv=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(r.I3("resumos_areas_cache_v1",C.eem(),x.U),$async$Bv)
case 3:n=e
if(r.c==null){w=1
break}if(n!=null)r.l(new C.dp_(r,n))
t=5
r.a.toString
w=8
return A.b(C.aZK(),$async$Bv)
case 8:q=e
if(r.c==null){w=1
break}if(J.bD(q)){p=A.aS("Base de resumos vazia.")
throw A.y(p)}r.l(new C.dp0(r,q))
p=J.bB(q,new C.dp1(),x.P)
p=A.G(p,p.$ti.i("at.E"))
w=9
return A.b(r.CN("resumos_areas_cache_v1",p),$async$Bv)
case 9:t=2
w=7
break
case 5:t=4
m=s.pop()
if(r.c==null){w=1
break}r.l(new C.dp2(r))
w=7
break
case 4:w=2
break
case 7:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Bv,v)},
p6(d){return this.b89(d)},
b89(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$p6=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:r.a.toString
C.ebT(d,null)
r.cy.cb(0,B.bG)
r.l(new C.dou(r,d))
p="resumos_temas_cache_v1:"+d
w=3
return A.b(r.I3(p,E.een(),x.bg),$async$p6)
case 3:o=f
if(r.c==null||r.z!==d){w=1
break}r.a.toString
n=E.aZm(r.f,d)
if(o!=null||n!=null)r.l(new C.dov(r,o,n))
t=5
r.a.toString
w=8
return A.b(E.aqz(d),$async$p6)
case 8:q=f
if(r.c==null||r.z!==d){w=1
break}if(J.bD(q)){p=A.aS("Temas vazios.")
throw A.y(p)}r.l(new C.dow(r,q))
m=J.bB(q,new C.dox(),x.P)
m=A.G(m,m.$ti.i("at.E"))
w=9
return A.b(r.CN(p,m),$async$p6)
case 9:t=2
w=7
break
case 5:t=4
k=s.pop()
if(r.c==null||r.z!==d){w=1
break}r.l(new C.doy(r))
w=7
break
case 4:w=2
break
case 7:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$p6,v)},
bp5(){this.cy.cb(0,B.bG)
this.l(new C.dpm(this))},
bKr(d){var w,v=this
v.l(new C.doU(v,d))
w=v.db
if(w!=null)w.T(0)
if(v.z!=null)return
if(B.b.q(d).length===0){v.l(new C.doV(v))
return}v.l(new C.doW(v))
v.db=A.cx(B.kp,new C.doX(v,d))},
Hp(d){return this.boy(d)},
boy(a5){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$Hp=A.h(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:a0=C.eKt(r.f,a5)
a1=E.dq(a5)
a2=x.a
a3=A.a([],a2)
for(i=J.aj(r.d);i.t();){h=i.gC(i)
g=h.a
f=E.dq(g)
if(A.dD(f,a1,0)&&!B.c.aO(a0,new C.dpf(h)))a3.push(new C.yh(g,null,null,""))}a3=A.G(a3,x.g)
B.c.v(a3,a0)
q=a3
if(r.c!=null&&r.cx===a5)r.l(new C.dpg(r,q))
t=4
w=7
return A.b(C.dFr(a5),$async$Hp)
case 7:p=a7
if(r.c==null||r.cx!==a5||J.bD(p)){w=1
break}o=A.au(x.N)
for(a3=q,i=a3.length,e=0;e<a3.length;a3.length===i||(0,A.I)(a3),++e){n=a3[e]
h=E.dq(n.a)
g=n.b
g=E.dq(g==null?"":g)
f=n.c
J.bh(o,h+"|"+g+"|"+E.dq(f==null?"":f))}m=o
l=A.a([],a2)
for(o=J.aj(p);o.t();){k=o.gC(o)
a2=E.dq(k.b)
a3=E.dq(k.c)
i=k.d
j=a2+"|"+a3+"|"+E.dq(i==null?"":i)
if(J.bh(m,j))J.bh(l,new C.yh(k.b,k.c,k.d,k.a))}r.l(new C.dph(r,q,l))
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
IV(d,e){return this.b9U(d,e)},
b9U(d,e){var w=0,v=A.l(x.H),u,t=this,s,r
var $async$IV=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return A.b(A.dp(B.K,null,new C.doT(t,e,d),null,r,!0,!0,!0,null,null,null,!1,!1,x.A),$async$IV)
case 3:s=g
if(s==null||t.c==null){w=1
break}w=4
return A.b(t.rB(s,!1),$async$IV)
case 4:case 1:return A.j(u,v)}})
return A.k($async$IV,v)},
GX(d){return this.bjt(d)},
bjt(a7){var w=0,v=A.l(x.A),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6
var $async$GX=A.h(function(a8,a9){if(a8===1){s.push(a9)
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
return A.b(q.$4$area$id$subtema$tema(a4,i,h,j),$async$GX)
case 10:g=a9
w=8
break
case 9:a4=a7.b
j=a7.c
i=a7.a
h=a7.d
w=11
return A.b(C.dFW(a4,i,h,j),$async$GX)
case 11:g=a9
case 8:p=g
if(p!=null&&p.gaVS()){if(i.length===0)i=p.a
if(h==null)h=p.b
f=a7.e
if(f==null)f=A.b8(p.c,null)
e=p.d
d=p.e
if(d==null)d=a7.r
a0=p.f
if(a0==null)a0=a7.w
a1=p.r
if(a1==null)a1=a7.x
a2=p.w
if(a2==null)a2=a7.y
u=new E.hy(i,a4,j,h,f,e,d,a0,a1,a2)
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
return A.b(C.dGn(a7.b,a7.a,a4,a7.c),$async$GX)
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
return A.k($async$GX,v)},
rB(d,e){return this.b9I(d,e)},
Yk(d){return this.rB(d,!0)},
b9I(d,e){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$rB=A.h(function(f,g){if(f===1){s.push(g)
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
A.lT(null,null,!1,null,new C.doP(d),m,null,!0,x.H)
w=8
return A.b(q.GX(d),$async$rB)
case 8:o=g
m=q.c
if(m!=null&&p){A.ad(m,!0).bZ()
p=!1}case 7:m=q.c
if(m==null){r=[1]
w=4
break}if(o.f!=null){l=o.f
l.toString
l=B.b.q(l).length===0}else l=!0
w=l?9:10
break
case 9:w=11
return A.b(A.lT(null,null,!0,null,new C.doQ(d),m,null,!0,x.cB),$async$rB)
case 11:n=g
w=J.B(n,!0)&&q.c!=null?12:13
break
case 12:q.at=!1
w=14
return A.b(q.rB(d,e),$async$rB)
case 14:case 13:r=[1]
w=4
break
case 10:w=15
return A.b(q.Yf(o,e),$async$rB)
case 15:w=16
return A.b(q.CF(),$async$rB)
case 16:r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
if(p&&q.c!=null){m=q.c
m.toString
A.ad(m,!0).bZ()}q.at=!1
w=r.pop()
break
case 5:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$rB,v)},
Bf(d){return this.b9G(d)},
b9G(d){var w=0,v=A.l(x.H),u,t=this,s,r,q,p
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
return A.b(t.Yk(new E.hy(r,q,p,s,null,null,null,null,null,null)),$async$Bf)
case 6:case 1:return A.j(u,v)}})
return A.k($async$Bf,v)},
Bg(d){return this.b9H(d)},
b9H(d){var w=0,v=A.l(x.H),u=this,t,s
var $async$Bg=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:s=d.c
w=s!=null&&d.b!=null?2:4
break
case 2:t=d.b
t.toString
w=5
return A.b(u.Yk(new E.hy(d.d,d.a,t,s,null,null,null,null,null,null)),$async$Bg)
case 5:w=3
break
case 4:s=d.b
t=d.a
w=s!=null?6:8
break
case 6:w=9
return A.b(u.IV(s,t),$async$Bg)
case 9:w=7
break
case 8:w=10
return A.b(u.p6(t),$async$Bg)
case 10:case 7:case 3:return A.j(null,v)}})
return A.k($async$Bg,v)},
Yf(d,e){return this.b9e(d,e)},
b9e(d,e){var w=0,v=A.l(x.H),u=this,t,s
var $async$Yf=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:s=u.c
s.toString
s=A.ac(s,B.T,x.w).w
t=u.c
t.toString
w=2
return A.b(Bp.GN(B.C.j(0.8),!0,"Fechar resumo",t,new C.doN(u,s.a.a>=1024,d,e),new C.doO(),B.kp,x.H),$async$Yf)
case 2:return A.j(null,v)}})
return A.k($async$Yf,v)},
A(d){var w=null,v=this.z
return A.r(w,v==null?this.bOT(d):this.bP2(d,v),B.h,B.L,w,w,w,w,w,w,w,w,w,w)},
bPD(){switch(this.a.d){case"cornell":var w=D.dBI
break
case"feynman":w=D.dCa
break
case"sq3r":w=D.dCC
break
case"comparativas":w=D.dAU
break
case"fluxograma":w=D.dCj
break
default:w=D.dzX
break}return w},
bFj(d){var w=this,v=C.k9(w.a.d),u=w.bPD(),t=w.gafB(),s=AO.a3l(null,w.gb8N(),new C.dpu(w),new C.dpv(w))
s=A.G(A.c3(s,0,A.cw(3,"count",x.S),A.a2(s).c),x.c3)
s.push(new A.d0([B.cX,"Conclu\xeddos",new C.dpw(w),!1]))
s.push(new A.d0([B.eY,"Estat\xedsticas",w.gb8P(),!1]))
return AP.IR(s,w.cy,t,"Buscar mat\xe9ria, tema ou t\xf3pico","Busque por mat\xe9ria, tema ou t\xf3pico","resumos",v.a,v.b,u.c,v.c,w.gaIp(),new C.dpx(w,d),!1,u.a,u.b)},
act(d){var w,v={}
v.a=v.b=v.c=null
w=this.a
switch(d){case"concluidos":w=new A.aG("Conclu\xeddos","Resumos conclu\xeddos neste m\xe9todo ("+C.CC(w.d)+").",B.cX)
break
case"recentes":w=new A.aG("Recentes","Resumos abertos por \xfaltimo neste m\xe9todo ("+C.CC(w.d)+").",B.dZ)
break
default:w=new A.aG("Favoritos","Resumos guardados neste m\xe9todo ("+C.CC(w.d)+").",B.cW)
break}v.c=w.a
v.b=w.b
v.a=w.c
w=this.c
w.toString
A.ad(w,!1).ai(A.ni(new C.doB(v,this,d),x.H))},
b8Q(){var w=this.c
w.toString
A.ad(w,!1).ai(A.ni(new C.doL(this),x.H))},
ahR(d,e,f){var w=null,v=A.p(16)
return A.Z(A.r(w,A.x(A.a([A.al(d,B3.bB,w,w,w,21),B.ah,A.d(E.vh(e),w,w,w,w,w,B.wu,w,w,w),A.d(f.toUpperCase(),w,w,w,w,w,D.e5f,w,w,w)],x.p),B.j,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(B.y,w,w,v,w,w,B.k),w,w,w,w,Bw.N0,w,w,w),1)},
b8O(){var w,v=this
v.fy=AR.Qn("resumo_"+C.nw(v.a.d))
w=v.c
w.toString
A.ad(w,!1).ai(A.ni(new C.doH(v),x.H))},
bqe(d,e,f,g,h,i){var w=null,v=A.ac(d,B.T,x.w).w,u=A.aR(A.r(w,w,B.h,w,w,new A.u(B.f.j(0.22),w,w,A.p(999),w,w,B.k),w,6,w,w,w,w,w,48),w,w,w),t=A.r(w,w,B.h,w,w,new A.u(e,w,w,A.p(999),w,w,B.k),w,22,D.fbo,w,w,w,w,4),s=A.al(g,e,w,w,w,21),r=x.p,q=A.a([A.d(i,w,w,w,w,w,B.it,w,w,w)],r)
B.c.v(q,A.a([B.aF,A.d(h,w,w,w,w,w,B.bD,w,w,w)],r))
return A.cg(!0,A.r(w,A.dF(A.x(A.a([u,B.J,A.M(A.a([t,B.ad,s,Ai.jX,A.Z(A.x(q,B.n,w,B.d,B.e,0,B.i),1),A.b5(w,w,w,w,Bi.EE,w,w,new C.dpn(d),w,w,w,"Fechar",w)],r),B.j,w,B.d,B.e,0,w,w),B.X,f],r),B.av,w,B.d,B.e,0,B.i),w,B.G,w,w,w,w,!1,B.B),B.h,w,new A.aC(0,1/0,0,v.a.b*0.88),D.aJj,w,w,w,B.fc,Bt.DC,w,w,w),B.W,!1)},
aj6(d,e){var w=null,v=x.p,u=A.a([D.bqh,B.X,A.d(d,w,w,w,w,w,B.eN,B.I,w,w)],v)
if(e!=null)B.c.v(u,A.a([B.J,A.fo(B.cP,w,e,A.hj(w,w,w,w,w,w,w,w,w,A9.fG,w,w,w,w,w,D.aGJ,w,w,w,w))],v))
return new A.C(K.MX,A.x(u,B.j,w,B.d,B.e,0,B.i),w)},
RF(d){return this.aj6(d,null)},
bks(){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=A.eP(n.gaHs()),k=l==null,j=k?"Direito Constitucional":E.is(J.w(l,"area"))
if(k)w="Direitos e Garantias Fundamentais"
else{k=J.P(l)
w=E.is(k.h(l,"subtema")).length===0?E.is(k.h(l,"tema")):E.is(k.h(l,"subtema"))}k=A.p(16)
v=A.p(16)
u=A.a([C.k9(n.a.d).a.j(0.2),C.k9(n.a.d).a.j(0.05)],x.Y)
t=A.p(16)
s=A.dE(Bf.x3,new A.aa(76,88,new C.FW(j,m),m),B.a1,m)
r=n.a.d
q=x.p
r=A.M(A.a([A.al(B.kB,C.k9(r).b,m,m,m,12),B5.iT,A.Z(A.db(B.a8,A.d("CONTINUAR ESTUDANDO",m,1,m,m,m,A.ae(m,m,C.k9(r).b,m,m,m,m,m,m,m,m,10,m,m,B.Y,m,m,!0,m,0.7,m,m,m,m,m,m),m,m,m),B.h,B.aL),1)],q),B.j,m,B.d,B.e,0,m,m)
p=A.d(w,m,1,B.w,m,m,R.avm,m,m,m)
o=n.a.d
return A.aX(!1,B.H,!0,k,A.az(!1,v,!0,A.xJ(A.M(A.a([s,Bn.wh,A.Z(A.x(A.a([r,B.cx,p,B.cx,A.M(A.a([A.r(m,m,B.h,m,m,new A.u(C.k9(o).b,m,m,m,m,m,B.af),m,6,m,m,m,m,m,6),B.aS,A.Z(A.d(j,m,1,B.w,m,m,A.ae(m,m,C.k9(o).b.j(0.9),m,m,m,m,m,m,m,m,11.5,m,m,B.p,m,m,!0,m,m,m,m,m,m,m,m),m,m,m),1)],q),B.j,m,B.d,B.e,0,m,m)],q),B.n,m,B.am,B.e,0,B.i),1),new A.C(R.a_h,A.al(B.ll,C.k9(n.a.d).b,m,m,m,28),m)],q),B.j,m,B.d,B.e,0,m,m),m,new A.u(m,m,m,t,m,new A.aY(B.a8,B.aD,B.Q,u,m,m),B.k),88,m,m),m,!0,m,m,m,m,D.f8x,m,m,m,m,m,m,new C.dpe(n,l,j),m,m,m,m,m,m,m),B.h,B.K,0,m,m,m,m,m,B.S)},
bOT(d){var w,v,u,t,s,r=this,q=null,p=A.ac(d,B.T,x.w).w.a.a>=1024?32:16,o=B.b.q(r.cx).length===0,n=r.gajc(),m=r.bFj(d),l=x.p,k=A.a([],l)
if(o)B.c.v(k,A.a([r.bks(),B.d1],l))
if(!o)k.push(r.bKk())
else if(r.Q&&J.bD(r.d))k.push(A3.uB)
else if(r.ch)k.push(r.aj6("N\xe3o foi poss\xedvel carregar os resumos agora.",r.gbhg()))
else if(J.bD(r.d))k.push(r.RF("Nenhum resumo importado ainda."))
else{o=A.a([],l)
w=r.bM6()
v=r.a
u=v.Q
t=C.k9(v.d)
s=v.z
v=v.y==null?q:new C.dpH(r)
u=A.a([w,B.bq,new A.HU(v,s,t.a,u,B.PD,q)],l)
if(C.nw(r.a.d)==="conceituais")B.c.v(u,A.a([B.bq,r.bM8()],l))
if(r.a.d==="cornell")B.c.v(u,A.a([B.bq,D.dIy],l))
if(r.a.d==="feynman")B.c.v(u,A.a([B.bq,D.dIN],l))
if(r.a.d==="fluxograma")B.c.v(u,A.a([B.bq,D.dIO],l))
if(r.a.d==="sq3r")B.c.v(u,A.a([B.bq,D.dIP],l))
if(r.a.d==="comparativas")B.c.v(u,A.a([B.bq,D.dIx],l))
B.c.v(o,u)
B.c.v(k,o)}o=A.bo(!0,q,A.a([m,new A.C(new A.O(p,14,p,48),A.aR(new A.b4(A7.ol,A.x(k,B.av,q,B.d,B.e,0,B.i),q),q,q,q),q)],l),n,q,B.W,q,q,B.B,!1)
n=r.gajc()
return new A.aN(B.U,q,B.Z,B.v,A.a([o,C.dZV("resumos",C.k9(r.a.d).a,new C.dpI(r),n)],l),q)},
bM8(){var w,v,u,t,s,r,q,p,o,n=null,m=A.a([],x.Q)
for(w=1;w<=5;++w)if(C.eel(w)!=null){v=C.eel(w)
v.toString
m.push(v)}u=new A.R(m,new C.dpF(this),x.bI).gD(0)
v=m.length
t=v===0?0:u/v
s=this.a.d
r=C.k9(s)
q=B.l.ab(t*100)
p=x.p
v=A.a([new G.p0("C\xf3digo Penal, artigos 1 a 5","Conceituais do piloto, um artigo por vez",B.aK,r.a,n),B.z,Af.PP(D.f7x,n,C.k9(s).a,t,D.fdW,n,q,n,B.ms,""+u+" de "+v+" conclu\xeddos"),B.z],p)
for(s=m.length,o=0;o<m.length;m.length===s||(0,A.I)(m),++o)B.c.v(v,A.a([new A.e5(new C.dpG(this,m[o]),n),B.X],p))
return A.x(v,B.n,D.fam,B.d,B.e,0,B.i)},
bM6(){var w,v,u=this,t=null,s=u.c
s.toString
A.ac(s,B.T,x.w).toString
s=u.a.d
w=C.k9(s)
v=C.k9(s)
s=C.k9(s).a.qJ()>0.45?B.L:B.f
return A.x(A.a([new A.wx("\xc1reas do Direito",A.cp(B.AU,D.fe6,u.gbBV(),A.bN(v.a,t,t,t,t,s,t,B.mJ,B.dP,t,new A.bd(A.p(999),B.A),t,B.ef,B.pH)),w.a,t),B.z,new A.aa(t,164,AV.fO(!0,180,t,new C.dpC(u),J.aq(u.d),D.f3M,t,B.eh,t,B.F,new C.dpD(),!1),t)],x.p),B.n,t,B.d,B.e,0,B.i)},
bBW(){var w=null,v=this.c
v.toString
A.dp(B.K,w,new C.dpt(this),w,v,!0,!0,!0,w,w,w,!1,!1,x.H)},
bgD(d){var w,v,u,t,s,r,q,p,o=null,n=this.c
n.toString
n=A.ac(n,B.T,x.w).w
w=d.a
C.aZ9(w)
v=E.dq(w)
v=A.a6(v," ","-")
u=A.p(18)
n=n.a.a>=1024?176:148
t=A.p(18)
s=A.d(w,o,2,B.w,o,o,D.e0M,o,o,o)
r=d.b
q=E.vh(r)
r=r===1?"t\xf3pico":"t\xf3picos"
p=x.p
return A.aX(!1,B.H,!0,o,A.az(!1,u,!0,A.r(o,new A.aN(B.U,o,B.bZ,B.v,A.a([new C.FW(w,o),D.b_c,new A.C(B.bd,A.x(A.a([B.bE,s,B.aa,A.d(q+" "+r,o,1,o,o,o,D.dXU,o,o,o)],p),B.n,o,B.d,B.e,0,B.i),o)],p),o),B.a1,o,o,new A.u(o,o,o,t,K.a87,o,B.k),o,o,o,o,o,o,o,n),o,!0,o,o,o,o,new A.z("resumos-area-carrossel-"+v,x.O),o,o,o,o,o,o,new C.doZ(this,d),o,o,o,o,o,o,o),B.h,B.K,0,o,o,o,o,o,B.S)},
bAq(d,e,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=d==="favoritos",h=d==="concluidos",g=x.t,f=A.a([],g)
for(w=J.dj(k.gyG()),w=w.gS(w),v=x.N,u=x.z;w.t();){t=w.gC(w)
if(!(i&&t.b.c))s=h&&t.b.b
else s=!0
if(s){t=t.a
if(C.zu(t)!=null)f.push(A.a5(["id",C.zu(t).a,"area",C.zu(t).b,"tema",C.zu(t).c,"subtema",C.zu(t).d],v,u))}}r=new A.ab(f,new C.dpp(),x.M).dd(0)
if(h)q=f
else if(i){f=A.G(f,x.P)
if(C.nw(k.a.d)==="conceituais")for(w=J.aj(k.r);w.t();){v=w.gC(w)
u=J.w(v,"id")
u=u==null?j:B.b.q(J.a1(u))
if(!r.k(0,u==null?"":u))f.push(v)}q=f}else{f=k.gaHs()
q=f}p=C.nw(k.a.d)==="conceituais"?k.y:B.r
o=E.dq(a0)
if(o.length===0)n=q
else{g=A.a([],g)
for(f=q.length,m=0;m<q.length;q.length===f||(0,A.I)(q),++m){l=q[m]
w=J.P(l)
v=w.h(l,"area")
v=v==null?j:B.b.q(J.a1(v))
if(v==null)v=""
u=w.h(l,"tema")
u=u==null?j:B.b.q(J.a1(u))
if(u==null)u=""
w=w.h(l,"subtema")
w=w==null?j:B.b.q(J.a1(w))
if(w==null)w=""
w=E.dq(v+" "+u+" "+w)
if(A.dD(w,o,0))g.push(l)}n=g}g=x.p
f=A.a([],g)
if(q.length===0)w=!(i&&p.gby(p))
else w=!1
if(w){if(h)g="Nenhum resumo conclu\xeddo neste m\xe9todo ainda. Abra um t\xf3pico e toque em Concluir."
else g=i?"Nenhum resumo favoritado neste m\xe9todo ainda.":"Nenhum resumo aberto neste m\xe9todo ainda."
f.push(k.RF(g))}else{w=n.length
if(w===0)f.push(k.RF("Nenhum resumo com esse nome aqui."))
else for(m=0;m<n.length;n.length===w||(0,A.I)(n),++m)B.c.v(f,A.a([k.bhO(n[m],e,h,i),U.fj],g))}if(i&&p.gby(p)){g=p.gD(p)
w=p.gD(p)===1?"":"s"
v=p.gD(p)===1?"":"s"
f.push(new A.C(Am.m7,A.d(""+g+" favorito"+w+" sincronizado"+v+" na conta.",j,j,j,j,j,B.bD,j,j,j),j))}return A.x(f,B.av,j,B.d,B.e,0,B.i)},
bhO(d,e,f,g){var w,v,u=null,t=J.P(d),s=E.is(t.h(d,"area")),r=E.is(t.h(d,"subtema")).length===0?E.is(t.h(d,"tema")):E.is(t.h(d,"subtema"))
t=E.is(t.h(d,"tema"))
w=C.k9(this.a.d)
if(f)v=B.cX
else v=g?B.c4:B.dZ
return G.oz(56,u,u,f,w.a,!0,u,v,u,new C.dp7(this,e,d),u,"Abrir",s+" \xb7 "+t,r,A.M(A.a([A.dE(A.p(8),new A.aa(34,44,new C.FW(s,u),u),B.a1,u),B.O,D.AV,Q.p8],x.p),B.j,u,B.d,B.E,0,u,u))},
bKk(){var w,v,u,t,s,r=this,q=null
if(r.as&&r.x.length===0)return A3.uB
if(r.x.length===0){w=x.p
v=A.a([],w)
u=r.ay
if(u!=null)B.c.v(v,A.a([A.d(u,D.ayI,q,q,q,q,Ap.Uh,q,q,q),B.z],w))
v.push(r.RF("Nenhuma mat\xe9ria, tema ou t\xf3pico com esse nome."))
return A.x(v,B.av,q,B.d,B.e,0,B.i)}w=x.p
v=A.a([],w)
u=r.ay
if(u!=null)B.c.v(v,A.a([A.d(u,D.ayI,q,q,q,q,Ap.Uh,q,q,q),B.X],w))
u=r.x.length
t=u===1?"":"s"
v.push(A.d(""+u+" resultado"+t,q,q,q,q,q,T.f1,q,q,q))
v.push(B.X)
for(u=r.x,t=u.length,s=0;s<u.length;u.length===t||(0,A.I)(u),++s)B.c.v(v,A.a([new A.e5(new C.dpB(r,u[s]),q),U.fj],w))
return A.x(v,B.av,q,B.d,B.e,0,B.i)},
bhw(d,e,f){var w,v,u,t,s,r,q=null,p=d.a,o=this.ayV(p),n=d.b,m=n===0?0:B.l.U(o/n,0,1),l=E.dq(p)
l=A.a6(l," ","-")
w=B.b.aN(B.m.n(e+1),2,"0")
v=E.vh(n)
u=n===1?"t\xf3pico dispon\xedvel":"t\xf3picos dispon\xedveis"
n=o===0?"":" \xb7 "+o+" de "+n+" conclu\xeddos neste m\xe9todo \xb7 "+B.l.ab(m*100)+"%"
t=C.k9(this.a.d)
s=C.aZ9(p)
r=A.M(A.a([A.dE(A.p(8),new A.aa(34,44,new C.FW(p,q),q),B.a1,q),B.O,D.AV,Q.p8],x.p),B.j,q,B.d,B.E,0,q,q)
return G.oz(56,q,new A.z("resumos-area-"+l,x.O),!1,t.a,!0,q,s.b,q,f,m,"Abrir",w+" \xb7 "+v+" "+u+n,p,r)},
bP2(d,e){var w,v,u,t,s,r,q=this,p=null,o=A.ac(d,B.T,x.w).w.a.a>=1024?32:16,n=C.edJ(B.b.q(q.cx)),m=J.bG(q.e,new C.dpK(q,n,e)),l=A.G(m,m.$ti.i("J.E")),k=J.kG(q.e,0,new C.dpL()),j=q.ayV(e),i=k===0?0:B.l.U(j/k,0,1)
m=C.CC(q.a.d)
w=J.aq(q.e)
v=J.aq(q.e)===1?"tema":"temas"
u=E.vh(k)
t=k===1?"t\xf3pico":"t\xf3picos"
s=x.p
t=A.M(A.a([new A.dL(q.gbp4(),"Voltar",p),B.V,A.Z(new G.p0(e,"\xc1rea \xb7 "+m+" \xb7 "+w+" "+v+" \xb7 "+u+" "+t,C.aZ9(e).b,C.k9(q.a.d).a,p),1)],s),B.j,p,B.d,B.e,0,p,p)
u=E.vh(k)
v=B.l.ab(i*100)
w=q.a.d
w=A.r(p,A.aR(new A.b4(A7.ol,A.x(A.a([t,B.a7,Af.PP(D.f4l,p,C.k9(w).a,i,D.f63,p,v,p,B.ms,""+j+" de "+u+" conclu\xeddos neste m\xe9todo"),B.z,G.tT(D.f4N,p,q.cy,C.k9(w).a,"Buscar tema ou t\xf3pico",q.gafB(),q.gaIp(),p),B.z,new AG.HY(q.ga02(),C.k9(q.a.d).a,new C.dpM(q),AH.G3,"resumos-temas-filtro",p)],s),B.av,p,B.d,B.e,0,B.i),p),p,p,p),B.h,B.L,p,p,p,p,p,p,new A.O(o,12,o,12),p,p,p)
u=A.a([],s)
if(q.Q&&J.bD(q.e))u.push(A3.uB)
else if(q.ch)u.push(q.aj6("N\xe3o foi poss\xedvel carregar os temas agora.",new C.dpN(q,e)))
else if(l.length===0){if(n.length!==0)m="Nenhum tema com esse nome."
else if(q.ga02()==="concluidos")m="Nenhum tema com resumo conclu\xeddo neste m\xe9todo ainda."
else m=q.ga02()==="favoritos"?"Nenhum tema com resumo favoritado neste m\xe9todo ainda.":"Nenhum tema nesta \xe1rea."
u.push(q.RF(m))}else for(r=0;r<l.length;++r)B.c.v(u,A.a([q.bhQ(l[r],e,r),U.fj],s))
return A.x(A.a([w,A.Z(A.bo(!0,p,A.a([A.aR(new A.b4(A7.ol,A.x(u,B.av,p,B.d,B.e,0,B.i),p),p,p,p)],s),p,p,new A.O(o,16,o,48),p,p,B.B,!1),1)],s),B.j,p,B.d,B.e,0,B.i)},
bhQ(d,e,f){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=d.a,k=n.ayW(e,l),j=n.aAU(e,l),i=d.c,h=i===0?0:B.l.U(k/i,0,1),g=E.dq(l)
g=A.a6(g," ","-")
w=B.b.aN(B.m.n(f+1),2,"0")
v=i===1?"subtema":"subtemas"
u=k===0?"":" \xb7 "+k+" conclu\xeddos neste m\xe9todo"
if(j===0)t=""
else{t=j===1?"favorito":"favoritos"
t=" \xb7 "+j+" "+t}s=C.k9(n.a.d)
r=C.aZ9(e)
q=i>0&&k>=i
p=x.p
o=A.a([],p)
if(j>0)B.c.v(o,A.a([D.a3x,B.O],p))
o.push(A.dE(A.p(8),new A.aa(34,44,new C.FW(e,m),m),B.a1,m))
o.push(B.O)
o.push(D.AV)
o.push(Q.p8)
return G.oz(56,m,new A.z("resumos-tema-"+g,x.O),q,s.a,!0,m,r.b,m,new C.dp8(n,d,e),h,"Abrir",w+" \xb7 "+i+" "+v+u+t,l,A.M(o,B.j,m,B.d,B.E,0,m,m))}}
C.yh.prototype={
gaq(){var w=this.c
if(w==null)w=this.b
return w==null?this.a:w}}
C.Hb.prototype={
gaq(){return this.b}}
C.aCs.prototype={
A(d){var w,v,u,t,s,r,q,p,o=null,n=x.p,m=A.a([A.M(A.a([A.r(o,o,B.h,o,o,new A.u(B.bj,o,o,A.p(2),o,o,B.k),o,18,o,o,o,o,o,3),B.O,D.DL,H.d_(D.p6,D.f7z,D.pP,new C.bCX(d),A.bN(B.bj,o,o,o,o,B.f,o,B.mJ,B.dP,o,new A.bd(A.p(999),B.A),o,o,B.pH))],n),B.j,o,B.d,B.e,0,o,o),B.z],n)
for(w=x.O,v=0;v<5;++v){u=D.a4W[v]
t=new A.ap(16,16)
s=""+u.a
r=new A.ap(16,16)
q=new A.as(B.a0,1,B.D,-1)
p=new A.ap(999,999)
B.c.v(m,A.a([new A.fZ(A.az(!1,o,!0,A.r(o,new A.aV(B.F,B.d,B.e,B.j,o,B.i,o,0,A.a([A.r(o,A.d("Art. "+s+"\xba",o,o,o,o,o,A6.fA,o,o,o),B.h,o,o,new A.u(B.bj,o,o,new A.ay(p,p,p,p),o,o,B.k),o,o,o,o,W.h3,o,o,o),B.V,new A.aO(1,B.P,A.x(A.a([A.d(u.b,o,o,o,o,o,B.mM,o,o,o),B.aF,A.d("5 perguntas, anota\xe7\xf5es, pegadinhas e s\xedntese",o,o,o,o,o,V.bi,o,o,o)],n),B.n,o,B.d,B.e,0,B.i),o),Aa.v9],n),o),B.h,o,o,new A.u(o,o,new A.bq(q,q,q,q),new A.ay(r,r,r,r),o,o,B.k),o,o,o,o,B.bd,o,o,o),o,!0,o,o,o,o,new A.z("cornell-cp-artigo-"+s,w),o,o,o,o,o,o,new C.bCY(d,u),o,o,o,o,o,o,o),B.S,!1,0,B.y,o,o,o,o,!0,B.a1,B.H,new A.ay(t,t,t,t),o),B.X],n))}return A.x(m,B.n,D.f9v,B.d,B.e,0,B.i)}}
C.Ob.prototype={
K(){return new C.aLl(A.au(x.S))}}
C.aLl.prototype={
A(d){var w,v,u=this,t=null,s=u.a.c,r=A.ac(d,B.T,x.w).w,q=L.e_(d)?64:t,p=L.e_(d)?A.fd(t,new C.cb7(d)):t,o=""+s.a,n="Art. "+o+"\xba",m=A.d("Cornell, C\xf3digo Penal "+n,t,t,t,t,t,B.dc,t,t,t),l=u.d,k=l?"Mostrar anota\xe7\xf5es":"Modo revis\xe3o",j=x.O,i=x.p
m=A.eU(A.a([A.b5(t,t,t,t,A.al(l?B.r6:B.v4,t,t,t,t,t),t,D.f7l,new C.cb8(u),t,t,t,k,t),new A.C(Y.iG,H.d_(D.p6,new A.z("cornell-cp-exportar-pdf-"+o,j),D.pP,new C.cb9(d,s),A.bN(B.y,t,t,t,t,B.hK,t,B.mJ,B.dP,t,new A.bd(A.p(999),B.A),t,t,A1.mQ)),t)],i),B.jF,t,t,t,B.f,t,p,q,t,m,t)
q=A.p(18)
n=A.r(t,A.x(A.a([A.d("C\xd3DIGO PENAL, "+n.toUpperCase(),t,t,t,t,t,D.e_H,t,t,t),B.ah,A.d(s.b,t,t,t,t,t,R.IC,t,t,t),B.aa,D.elE],i),B.n,t,B.d,B.e,0,B.i),B.h,B.bj,t,t,t,t,t,t,B.ak,t,t,1/0)
p=A.a([u.aj7(B.a0,I.kd,B.hK,A.a([A.d(s.c,t,t,t,t,t,D.TR,t,t,t)],i),"Texto da lei"),B.bK],i)
if(r.a.a>=768)p.push(new A.qA(A.M(A.a([A.Z(u.aGJ(s),36),D.feC,A.Z(u.avs(s),64)],i),B.av,t,B.d,B.e,0,t,t),t))
else B.c.v(p,A.a([u.aGJ(s),D.b0q,u.avs(s)],i))
p.push(B.bK)
r=A.a([],i)
for(l=s.f,w=0;w<3;++w){v=l[w]
r.push(new A.C(B.bk,new A.aV(B.F,B.d,B.e,B.n,t,B.i,t,0,A.a([A.r(t,t,B.h,t,t,new A.u(B.dN,t,t,t,t,t,B.af),t,7,t,F.ns,t,t,t,7),B.ad,new A.aO(1,B.P,A.d(v,t,t,t,t,t,D.pI,t,t,t),t)],i),t),t))}p.push(u.aj7(B.hk,D.KU,B.dN,r,"Pegadinhas de prova"))
p.push(B.a7)
p.push(u.aj7(B.hl,F.xs,B.bc,A.a([A.d(s.r,t,t,t,t,t,D.pI,t,t,t),B.X,A.d("Frase para guardar: "+s.w,t,t,t,t,t,D.dYf,t,t,t)],i),"S\xedntese Cornell"))
return A.bx(m,B.L,A.dF(A.aR(new A.b4(B.j4,A.r(t,A.x(A.a([n,new A.C(B.ak,A.x(p,B.n,t,B.d,B.e,0,B.i),t)],i),B.n,t,B.d,B.e,0,B.i),B.a1,t,t,new A.u(B.y,t,t,q,D.Qn,t,B.k),t,t,new A.z("cornell-cp-folha-"+o,j),t,t,t,t,t),t),t,t,t),t,B.G,t,B.ac,t,t,!1,B.B),t,t,t)},
aGJ(d){var w,v,u,t=null,s=x.p,r=A.a([D.ehk,B.X],s)
for(w=d.d,v=0;v<5;v=u){u=v+1
B.c.v(r,A.a([A.d(""+u+". "+w[v],t,t,t,t,t,D.e6d,t,t,t),B.z],s))}return A.x(r,B.n,t,B.d,B.e,0,B.i)},
avs(d){var w,v,u,t,s,r,q,p=this,o=null,n=x.p,m=A.a([D.ed3,B.X],n)
for(w=d.e,v=w.length,u=p.e,t=0;t<v;++t){s=p.d
r=s?new C.cb5(p,t):o
s=s&&!u.k(0,t)?0.12:1
q=w[t]
m.push(A.cL(o,new A.my(s,new A.C(B.bk,new A.aV(B.F,B.d,B.e,B.n,o,B.i,o,0,A.a([A.r(o,o,B.h,o,o,new A.u(B.bj,o,o,o,o,o,B.af),o,7,o,F.ns,o,o,o,7),B.ad,new A.aO(1,B.P,A.d(q,o,o,o,o,o,D.pI,o,o,o),o)],n),o),o),o),B.G,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,r,o,o,o,o,o,o,o,o,o,o,!1,B.aJ))}if(p.d)m.push(D.deV)
return A.x(m,B.n,o,B.d,B.e,0,B.i)},
aj7(d,e,f,g,h){var w=null,v=A.p(14),u=A.ah(d,1),t=A.a([A.d(h.toUpperCase(),w,w,w,w,w,A.ae(w,w,f,w,w,w,w,w,w,w,w,12,w,w,B.Y,w,w,!0,w,1,w,w,w,w,w,w),w,w,w),B.M],x.p)
B.c.v(t,g)
return A.r(w,A.x(t,B.n,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(e,w,u,v,w,w,B.k),w,w,w,w,B.ac,w,w,1/0)}}
C.Hc.prototype={
gaq(){return this.b}}
C.aCt.prototype={
A(d){var w,v,u,t,s,r,q,p,o=null,n=x.p,m=A.a([A.M(A.a([A.r(o,o,B.h,o,o,new A.u(B.ai,o,o,A.p(2),o,o,B.k),o,18,o,o,o,o,o,3),B.O,D.DL,H.d_(D.p6,D.f3J,D.pP,new C.bD_(d),A.bN(B.ai,o,o,o,o,B.L,o,B.mJ,B.dP,o,new A.bd(A.p(999),B.A),o,o,B.pH))],n),B.j,o,B.d,B.e,0,o,o),B.z],n)
for(w=x.O,v=0;v<5;++v){u=D.ael[v]
t=new A.ap(16,16)
s=""+u.a
r=new A.ap(16,16)
q=new A.as(B.a0,1,B.D,-1)
p=new A.ap(999,999)
B.c.v(m,A.a([new A.fZ(A.az(!1,o,!0,A.r(o,new A.aV(B.F,B.d,B.e,B.j,o,B.i,o,0,A.a([A.r(o,A.d("Art. "+s+"\xba",o,o,o,o,o,D.e1T,o,o,o),B.h,o,o,new A.u(B.ai,o,o,new A.ay(p,p,p,p),o,o,B.k),o,o,o,o,W.h3,o,o,o),B.V,new A.aO(1,B.P,A.x(A.a([A.d(u.b,o,o,o,o,o,B.mM,o,o,o),B.aF,A.d("Explique simples, analogia, lacunas e ensine de volta",o,o,o,o,o,V.bi,o,o,o)],n),B.n,o,B.d,B.e,0,B.i),o),Aa.v9],n),o),B.h,o,o,new A.u(o,o,new A.bq(q,q,q,q),new A.ay(r,r,r,r),o,o,B.k),o,o,o,o,B.bd,o,o,o),o,!0,o,o,o,o,new A.z("feynman-cp-artigo-"+s,w),o,o,o,o,o,o,new C.bD0(d,u),o,o,o,o,o,o,o),B.S,!1,0,B.y,o,o,o,o,!0,B.a1,B.H,new A.ay(t,t,t,t),o),B.X],n))}return A.x(m,B.n,D.faY,B.d,B.e,0,B.i)}}
C.Oc.prototype={
K(){return new C.aLo(A.au(x.S))}}
C.aLo.prototype={
A(d){var w,v,u,t,s=this,r=null,q=s.a.c,p=L.e_(d)?64:r,o=L.e_(d)?A.fd(r,new C.cbI(d)):r,n=""+q.a,m="Art. "+n+"\xba",l=A.d("Feynman, C\xf3digo Penal "+m,r,r,r,r,r,B.dc,r,r,r),k=s.d,j=k?"Mostrar explica\xe7\xe3o":"Modo revis\xe3o",i=x.O,h=x.p
l=A.eU(A.a([A.b5(r,r,r,r,A.al(k?B.r6:B.v4,r,r,r,r,r),r,D.fdX,new C.cbJ(s),r,r,r,j,r),new A.C(Y.iG,H.d_(D.p6,new A.z("feynman-cp-exportar-pdf-"+n,i),D.pP,new C.cbK(d,q),A.bN(B.y,r,r,r,r,B.bc,r,B.mJ,B.dP,r,new A.bd(A.p(999),B.A),r,r,A1.mQ)),r)],h),B.hl,r,r,r,B.f,r,o,p,r,l,r)
p=A.p(18)
m=A.r(r,A.x(A.a([A.d("C\xd3DIGO PENAL, "+m.toUpperCase(),r,r,r,r,r,D.e32,r,r,r),B.ah,A.d(q.b,r,r,r,r,r,D.dVI,r,r,r),B.aa,D.e8C],h),B.n,r,B.d,B.e,0,B.i),B.h,B.ai,r,r,r,r,r,r,B.ak,r,r,1/0)
o=A.a([s.a32(B.hl,F.xs,B.bc,A.a([A.d(q.c,r,r,r,r,r,D.TR,r,r,r)],h),"Texto da lei"),B.bK,s.aj8(0,"1. Explique simples",q.d),s.aj8(1,"2. Analogia do dia a dia",q.e),s.aj8(2,"3. Exemplo resolvido",q.f),s.bG0(3,"4. Lacunas, onde trava",q.r)],h)
if(s.d)o.push(D.deT)
k=A.a([],h)
for(j=q.w,w=0;w<4;w=v){v=w+1
k.push(new A.C(B.bO,A.d(""+v+". "+j[w],r,r,r,r,r,D.dVo,r,r,r),r))}o.push(s.a32(B.a0,I.kd,P.Cr,k,"5. Ensine de volta, sem olhar"))
o.push(B.a7)
k=A.a([],h)
for(j=q.x,u=0;u<3;++u){t=j[u]
k.push(new A.C(B.bk,new A.aV(B.F,B.d,B.e,B.n,r,B.i,r,0,A.a([A.r(r,r,B.h,r,r,new A.u(B.dN,r,r,r,r,r,B.af),r,7,r,F.ns,r,r,r,7),B.ad,new A.aO(1,B.P,A.d(t,r,r,r,r,r,D.pI,r,r,r),r)],h),r),r))}o.push(s.a32(B.hk,D.KU,B.dN,k,"Pegadinhas de prova"))
o.push(B.a7)
o.push(s.a32(B.hl,F.xs,B.bc,A.a([A.d(q.y,r,r,r,r,r,D.e5S,r,r,r)],h),"Frase para guardar"))
return A.bx(l,B.L,A.dF(A.aR(new A.b4(B.j4,A.r(r,A.x(A.a([m,new A.C(B.ak,A.x(o,B.n,r,B.d,B.e,0,B.i),r)],h),B.n,r,B.d,B.e,0,B.i),B.a1,r,r,new A.u(B.y,r,r,p,D.Qn,r,B.k),r,r,new A.z("feynman-cp-folha-"+n,i),r,r,r,r,r),r),r,r,r),r,B.G,r,B.ac,r,r,!1,B.B),r,r,r)},
aj8(d,e,f){var w=null,v=this.d,u=v?new C.cbG(this,d):w,t=A.d(e.toUpperCase(),w,w,w,w,w,D.awH,w,w,w)
return new A.C(B.kq,A.cL(w,A.x(A.a([t,B.M,A.d(f,w,w,w,w,w,A.ae(w,w,B.a5.j(v&&!this.e.k(0,d)?0.12:1),w,w,w,w,w,w,w,w,15,w,w,w,w,1.55,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),B.n,w,B.d,B.e,0,B.i),B.G,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,u,w,w,w,w,w,w,w,w,w,w,!1,B.aJ),w)},
bG0(d,e,f){var w,v,u,t,s=null,r=this.d,q=r?new C.cbE(this,d):s,p=A.d(e.toUpperCase(),s,s,s,s,s,D.awH,s,s,s)
r=r&&!this.e.k(0,d)?0.12:1
w=x.p
v=A.a([],w)
for(u=0;u<4;++u){t=f[u]
v.push(new A.C(B.bk,new A.aV(B.F,B.d,B.e,B.n,s,B.i,s,0,A.a([A.r(s,s,B.h,s,s,new A.u(B.ai,s,s,s,s,s,B.af),s,7,s,F.ns,s,s,s,7),B.ad,new A.aO(1,B.P,A.d(t,s,s,s,s,s,D.pI,s,s,s),s)],w),s),s))}return new A.C(B.kq,A.cL(s,A.x(A.a([p,B.M,A.fC(A.x(v,B.j,s,B.d,B.e,0,B.i),s,r)],w),B.n,s,B.d,B.e,0,B.i),B.G,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,q,s,s,s,s,s,s,s,s,s,s,!1,B.aJ),s)},
a32(d,e,f,g,h){var w=null,v=A.p(14),u=A.ah(d,1),t=A.a([A.d(h.toUpperCase(),w,w,w,w,w,A.ae(w,w,f,w,w,w,w,w,w,w,w,12,w,w,B.Y,w,w,!0,w,1,w,w,w,w,w,w),w,w,w),B.M],x.p)
B.c.v(t,g)
return A.r(w,A.x(t,B.n,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(e,w,u,v,w,w,B.k),w,w,w,w,B.ac,w,w,1/0)}}
C.qK.prototype={}
C.vq.prototype={
gaq(){return this.b}}
C.aCu.prototype={
A(d){var w,v,u,t,s,r,q,p,o=null,n=x.p,m=A.a([A.M(A.a([A.r(o,o,B.h,o,o,new A.u(B.dO,o,o,A.p(2),o,o,B.k),o,18,o,o,o,o,o,3),B.O,D.DL,H.d_(D.p6,D.f7J,D.pP,new C.bD2(d),A.bN(B.dO,o,o,o,o,B.f,o,B.mJ,B.dP,o,new A.bd(A.p(999),B.A),o,o,B.pH))],n),B.j,o,B.d,B.e,0,o,o),B.z],n)
for(w=x.O,v=0;v<5;++v){u=D.Pf[v]
t=new A.ap(16,16)
s=""+u.a
r=new A.ap(16,16)
q=new A.as(B.a0,1,B.D,-1)
p=new A.ap(999,999)
B.c.v(m,A.a([new A.fZ(A.az(!1,o,!0,A.r(o,new A.aV(B.F,B.d,B.e,B.j,o,B.i,o,0,A.a([A.r(o,A.d("Art. "+s+"\xba",o,o,o,o,o,A6.fA,o,o,o),B.h,o,o,new A.u(B.dO,o,o,new A.ay(p,p,p,p),o,o,B.k),o,o,o,o,W.h3,o,o,o),B.V,new A.aO(1,B.P,A.x(A.a([A.d(u.b,o,o,o,o,o,Bd.er,o,o,o),B.aF,A.d("Decis\xe3o SIM e N\xc3O, caminho acendendo at\xe9 a resposta",o,o,o,o,o,Ae.avA,o,o,o)],n),B.n,o,B.d,B.e,0,B.i),o),D.bud],n),o),B.h,o,o,new A.u(o,o,new A.bq(q,q,q,q),new A.ay(r,r,r,r),o,o,B.k),o,o,o,o,B.bd,o,o,o),o,!0,o,o,o,o,new A.z("fluxograma-cp-artigo-"+s,w),o,o,o,o,o,o,new C.bD3(d,u),o,o,o,o,o,o,o),B.S,!1,0,B.y,o,o,o,o,!0,B.a1,B.H,new A.ay(t,t,t,t),o),B.X],n))}return A.x(m,B.n,D.f7M,B.d,B.e,0,B.i)}}
C.I2.prototype={
K(){return new C.ahp(A.a([],x.bx))}}
C.ahp.prototype={
gajb(){var w=this.r
return w==null?this.r=A.i9(0,!0,null,null):w},
p(){var w=this.r
if(w!=null)w.p()
this.a5()},
a2b(){var w=0,v=A.l(x.H),u,t=this,s,r
var $async$a2b=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return A.b(A.lT(null,null,!0,null,new C.cbR(),r,null,!0,x.V),$async$a2b)
case 3:s=e
r=t.c
if(r==null||s==null){w=1
break}if(s.a===t.a.c.a){t.gajb().eI(0,B.aA,B.dv)
w=1
break}A.ad(r,!1).c8n(A.bi(new C.cbS(s),null,x.H))
case 1:return A.j(u,v)}})
return A.k($async$a2b,v)},
aIr(d){var w=this
w.l(new C.cbU(w,d,w.a.c.e[w.d]))},
bKx(){return this.l(new C.cbT(this))},
A(a0){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.a.c,j=L.e_(a0)?64:l,i=L.e_(a0)?A.fd(l,new C.cbV(a0)):l,h=""+k.a,g="Art. "+h+"\xba",f=A.d("Fluxograma, C\xf3digo Penal "+g,l,l,l,l,l,B.IO,l,l,l),e=x.O,d=x.p
f=A.eU(A.a([new A.C(Y.iG,H.d_(D.p6,new A.z("fluxograma-cp-exportar-pdf-"+h,e),D.pP,new C.cbW(a0,k),A.bN(B.f,l,l,l,l,D.Zf,l,B.mJ,B.dP,l,new A.bd(A.p(999),B.A),l,l,A1.mQ)),l)],d),D.Zf,l,l,l,B.f,l,i,j,l,f,l)
j=m.gajb()
i=A.p(18)
w=A.ah(B.a0,1)
g=A.r(l,A.x(A.a([A.d("C\xd3DIGO PENAL, "+g.toUpperCase(),l,l,l,l,l,D.e_1,l,l,l),B.ah,A.d(k.b,l,l,l,l,l,R.IC,l,l,l),B.aa,D.e7k],d),B.n,l,B.d,B.e,0,B.i),B.h,B.dO,l,l,l,l,l,l,B.ak,l,l,1/0)
v=A.a([A.d("Percorra a decis\xe3o".toUpperCase(),l,l,l,l,l,D.avT,l,l,l),B.X],d)
for(u=m.f,t=k.e,s=0;s<u.length;++s){r=A.a([],d)
if(s>0)r.push(D.BZ)
q=t[s]
p=u[s]?"SIM, "+q.b:"N\xc3O, "+q.c
r.push(m.bg6(q.a+"\nResposta: "+p,!0))
B.c.v(v,r)}r=m.e
if(r==null){r=A.a([],d)
if(u.length!==0)r.push(D.BZ)
r.push(m.axj(t[m.d].a,!0))
r.push(B.a7)
u=A.bN(B.dO,l,l,l,l,B.f,l,D.ats,l,l,l,l,l,B.dc)
u=A.Z(A.cp(A.d("SIM, "+t[m.d].b,l,l,l,l,l,l,l,l,l),D.f8f,new C.cbX(m),u),1)
q=A.bN(B.cV,l,l,l,l,B.f,l,D.ats,l,l,l,l,l,B.dc)
r.push(A.M(A.a([u,B.V,A.Z(A.cp(A.d("N\xc3O, "+t[m.d].c,l,l,l,l,l,l,l,l,l),D.f97,new C.cbY(m),q),1)],d),B.j,l,B.d,B.e,0,l,l))
B.c.v(v,r)}else{u=A.p(16)
B.c.v(v,A.a([D.BZ,A.r(l,A.d(r,l,l,l,l,l,D.e1_,l,l,l),B.h,l,l,new A.u(B.Y1,l,l,u,l,l,B.k),l,l,D.f6K,l,B.ac,l,l,1/0),B.a7,A.fj(D.brr,D.f7F,D.enu,m.gbKw(),A.hj(l,l,l,l,l,l,l,l,l,D.n3,l,B.jz,l,l,l,l,l,l,l,l))],d))}v.push(B.bq)
v.push(A.d("Mapa completo do fluxo".toUpperCase(),l,l,l,l,l,D.avT,l,l,l))
v.push(B.X)
for(u=t.length,s=0;s<u;++s){t=A.a([],d)
if(s>0)t.push(D.BZ)
t.push(new C.cbZ(m,k,s).$0())
B.c.v(v,t)}v.push(B.aE)
v.push(m.aj9(D.Yi,D.Zs,D.n3,A.a([A.d(k.f,l,l,l,l,l,D.awe,l,l,l)],d),"Exemplo percorrendo o fluxo"))
v.push(B.a7)
u=A.a([],d)
for(t=k.r,o=0;o<3;++o){n=t[o]
u.push(new A.C(B.bk,new A.aV(B.F,B.d,B.e,B.n,l,B.i,l,0,A.a([A.r(l,l,B.h,l,l,new A.u(B.dN,l,l,l,l,l,B.af),l,7,l,F.ns,l,l,l,7),B.ad,new A.aO(1,B.P,A.d(n,l,l,l,l,l,D.awe,l,l,l),l)],d),l),l))}v.push(m.aj9(B.hk,D.aW4,B.m2,u,"Pegadinhas de prova"))
v.push(B.a7)
v.push(m.aj9(D.Yi,D.Zs,D.n3,A.a([A.d(k.w,l,l,l,l,l,D.e48,l,l,l)],d),"Frase para guardar"))
return A.bx(f,B.L,new A.aN(B.U,l,B.Z,B.v,A.a([A.dF(A.aR(new A.b4(B.j4,A.r(l,A.x(A.a([g,new A.C(B.ak,A.x(v,B.n,l,B.d,B.e,0,B.i),l)],d),B.n,l,B.d,B.e,0,B.i),B.a1,l,l,new A.u(I.kd,l,w,i,l,l,B.k),l,l,new A.z("fluxograma-cp-folha-"+h,e),l,l,l,l,l),l),l,l,l),j,B.G,l,B.ac,l,l,!1,B.B),C.dZV("fluxograma-cp",B.dO,m.gbGI(),m.gajb())],d),l),l,l,l)},
axk(d,e,f){var w,v,u,t=null
if(e)w=D.aUt
else w=f?D.aRp:B.y
v=A.p(16)
u=f?B.ai:B.dO
u=A.ah(u,f||e?2:1)
return A.r(t,A.d(d,t,t,t,t,t,D.e6F,t,t,t),B.h,t,t,new A.u(w,t,u,v,t,t,B.k),t,t,t,t,B.bd,t,t,1/0)},
bg6(d,e){return this.axk(d,e,!1)},
axj(d,e){return this.axk(d,!1,e)},
aIq(d,e,f,g){var w=null,v=g.j(0.08),u=A.p(14),t=A.ah(g.j(0.45),1),s=A.d(d+", "+e,w,w,w,w,w,A.ae(w,w,g.u(0,B.dO)?D.n3:B.m2,w,w,w,w,w,w,w,w,13,w,w,B.p,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)
return A.r(w,A.x(A.a([s,B.ah,A.d(f==null?"Segue para a pr\xf3xima pergunta do fluxo, logo abaixo.":f,w,w,w,w,w,D.dVv,w,w,w)],x.p),B.n,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(v,w,t,u,w,w,B.k),w,w,w,w,B.bb,w,w,w)},
aj9(d,e,f,g,h){var w=null,v=A.p(14),u=A.ah(d,1),t=A.a([A.d(h.toUpperCase(),w,w,w,w,w,A.ae(w,w,f,w,w,w,w,w,w,w,w,12,w,w,B.Y,w,w,!0,w,1,w,w,w,w,w,w),w,w,w),B.M],x.p)
B.c.v(t,g)
return A.r(w,A.x(t,B.n,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(e,w,u,v,w,w,B.k),w,w,w,w,B.ac,w,w,1/0)}}
C.He.prototype={
gaq(){return this.b}}
C.jL.prototype={}
C.Ha.prototype={
gaq(){return this.b}}
C.aCw.prototype={
A(d){var w,v,u,t=A.a([],x.i)
for(w=0;w<5;++w){v=D.Pz[w]
u=v.a
t.push(new A.aG(u,"Art. "+u+"\xba",v.b))}return C.e81("sq3r-codigo-penal-secao","sq3r-cp-exportar-pdf-todos",B.fF,"Explorar, Perguntar, Ler, Recitar e Revisar",new C.bD7(d),new C.bD8(d),"sq3r-cp-artigo",t)}}
C.aCr.prototype={
A(d){var w,v,u,t=A.a([],x.i)
for(w=0;w<5;++w){v=D.PI[w]
u=v.a
t.push(new A.aG(u,"Art. "+u+"\xba",v.b))}return C.e81("comparativas-codigo-penal-secao","comparativas-cp-exportar-pdf-todos",B.oH,"Tabela lado a lado para n\xe3o confundir",new C.bCU(d),new C.bCV(d),"comparativas-cp-artigo",t)}}
C.aSl.prototype={
A(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=x.O,h=k.d,g=x.p,f=A.a([A.M(A.a([A.r(j,j,B.h,j,j,new A.u(h,j,j,A.p(2),j,j,B.k),j,18,j,j,j,j,j,3),B.O,D.DL,H.d_(D.p6,new A.z(k.w,i),D.pP,k.r,A.bN(h,j,j,j,j,B.f,j,B.mJ,B.dP,j,new A.bd(A.p(999),B.A),j,j,B.pH))],g),B.j,j,B.d,B.e,0,j,j),B.z],g)
for(w=k.f,v=w.length,u=k.x+"-",t=k.e,s=0;s<w.length;w.length===v||(0,A.I)(w),++s){r={}
q=w[s]
r.a=null
p=q.a
r.a=p
o=new A.ap(16,16)
n=new A.ap(16,16)
m=new A.as(B.a0,1,B.D,-1)
l=new A.ap(999,999)
B.c.v(f,A.a([new A.fZ(A.az(!1,j,!0,A.r(j,new A.aV(B.F,B.d,B.e,B.j,j,B.i,j,0,A.a([A.r(j,A.d(q.b,j,j,j,j,j,A6.fA,j,j,j),B.h,j,j,new A.u(h,j,j,new A.ay(l,l,l,l),j,j,B.k),j,j,j,j,W.h3,j,j,j),B.V,new A.aO(1,B.P,A.x(A.a([A.d(q.c,j,j,j,j,j,B.mM,j,j,j),B.aF,A.d(t,j,j,j,j,j,V.bi,j,j,j)],g),B.n,j,B.d,B.e,0,B.i),j),Aa.v9],g),j),B.h,j,j,new A.u(j,j,new A.bq(m,m,m,m),new A.ay(n,n,n,n),j,j,B.k),j,j,j,j,B.bd,j,j,j),j,!0,j,j,j,j,new A.z(u+p,i),j,j,j,j,j,j,new C.cAx(r,k),j,j,j,j,j,j,j),B.S,!1,0,B.y,j,j,j,j,!0,B.a1,B.H,new A.ay(o,o,o,o),j),B.X],g))}return A.x(f,B.n,new A.z(k.c,i),B.d,B.e,0,B.i)}}
C.Wy.prototype={
A(d){var w=this,v=w.c,u=""+v.a,t="Art. "+u+"\xba"
return C.e77("sq3r-cp-exportar-pdf-"+u,"sq3r-cp-folha-"+u,B.fF,D.aUF,B.oI,A.a([w.aic(1,"Explorar",A.a([v.d],x.s)),w.aid(2,"Perguntar",v.e,!0),w.aic(3,"Ler",v.f),w.aid(4,"Recitar sem olhar",v.r,!0),w.aic(5,"Revisar",v.w),C.e8Q(v.x),B.a7,C.e8P(v.y,B.oI,I.kd,B.a0)],x.p),new C.bfz(w,d),t,"SQ3R, Explorar, Perguntar, Ler, Recitar e Revisar",v.c,v.b,"SQ3R, C\xf3digo Penal "+t)},
aid(d,e,f,g){var w,v,u=null,t=x.p,s=A.a([],t)
for(w=0;w<f.length;++w){v=g?""+(w+1)+". "+f[w]:f[w]
s.push(new A.C(B.bk,new A.aV(B.F,B.d,B.e,B.n,u,B.i,u,0,A.a([A.r(u,u,B.h,u,u,new A.u(B.fF,u,u,u,u,u,B.af),u,7,u,F.ns,u,u,u,7),B.ad,new A.aO(1,B.P,A.d(v,u,u,u,u,u,D.pI,u,u,u),u)],t),u),u))}return new A.C(B.hN,C.aYq(B.a0,I.kd,B.oI,s,""+d+". "+e),u)},
aic(d,e,f){return this.aid(d,e,f,!1)}}
C.Wx.prototype={
A(d){var w=null,v=this.c,u=""+v.a,t="Art. "+u+"\xba",s=x.p
return C.e77("comparativas-cp-exportar-pdf-"+u,"comparativas-cp-folha-"+u,B.oH,B.C8,B.ov,A.a([this.bKy(),B.a7,C.aYq(B.a0,I.kd,B.ov,A.a([A.d(v.r,w,w,w,w,w,D.pI,w,w,w)],s),"Conclus\xe3o da compara\xe7\xe3o"),B.a7,C.e8Q(v.w),B.a7,C.e8P(v.x,B.ov,I.kd,B.a0)],s),new C.bfu(this,d),t,"Tabela comparativa, lado a lado para n\xe3o confundir",v.c,v.b,"Comparativas, C\xf3digo Penal "+t)},
bKy(){var w,v,u,t=null,s=new C.bft(),r=this.c,q=A.ah(B.a0,1),p=A.p(14),o=x.p,n=A.a([A.M(A.a([A.Z(s.$4$cabecalho$corTexto$fundo(r.d,!0,B.f,B.oH),1),A.Z(s.$4$cabecalho$corTexto$fundo(r.e,!0,B.f,B.C8),1)],o),B.n,t,B.d,B.e,0,t,t)],o)
for(w=r.f,v=0;v<5;++v){u=w[v]
B.c.v(n,A.a([s.$3$cabecalho$fundo(u.a.toUpperCase(),!0,I.kd),new A.aV(B.F,B.d,B.e,B.n,t,B.i,t,0,A.a([new A.aO(1,B.P,s.$1(u.b),t),new A.aO(1,B.P,s.$2$fundo(u.c,F.xs),t)],o),t)],o))}return A.r(t,A.x(n,B.j,t,B.d,B.e,0,B.i),B.a1,t,t,new A.u(t,t,q,p,t,t,B.k),t,t,new A.z("comparativas-cp-tabela-"+r.a,x.O),t,t,t,t,t)}}
C.aLj.prototype={
A(d){var w=this,v=null,u=L.e_(d)?64:v,t=L.e_(d)?A.fd(v,new C.caK(d)):v,s=A.d(w.r,v,v,v,v,v,B.IO,v,v,v),r=x.O,q=w.f,p=x.p
s=A.eU(A.a([new A.C(Y.iG,H.d_(D.p6,new A.z(w.w,r),D.pP,w.x,A.bN(B.y,v,v,v,v,q,v,B.mJ,B.dP,v,new A.bd(A.p(999),B.A),v,v,A1.mQ)),v)],p),w.e,v,v,v,B.f,v,t,u,v,s,v)
u=A.p(18)
t=A.r(v,A.x(A.a([A.d("C\xd3DIGO PENAL, "+w.y.toUpperCase(),v,v,v,v,v,B.TN,v,v,v),B.ah,A.d(w.z,v,v,v,v,v,R.IC,v,v,v),B.aa,A.d(w.Q,v,v,v,v,v,B.AH,v,v,v)],p),B.n,v,B.d,B.e,0,B.i),B.h,w.d,v,v,v,v,v,v,B.ak,v,v,1/0)
q=A.a([C.aYq(B.a0,I.kd,q,A.a([A.d(w.as,v,v,v,v,v,D.TR,v,v,v)],p),"Texto da lei"),B.a7],p)
B.c.v(q,w.at)
return A.bx(s,B.L,A.dF(A.aR(new A.b4(B.j4,A.r(v,A.x(A.a([t,new A.C(B.ak,A.x(q,B.n,v,B.d,B.e,0,B.i),v)],p),B.n,v,B.d,B.e,0,B.i),B.a1,v,v,new A.u(B.y,v,v,u,D.Qn,v,B.k),v,v,new A.z(w.c,r),v,v,v,v,v),v),v,v,v),v,B.G,v,B.ac,v,v,!1,B.B),v,v,v)},
gaq(){return this.z}}
C.ahv.prototype={
Dj(d,e,f,g,h,i,j,k){var w,v,u,t,s,r
for(w=C.eHV(e,k),v=w.length,u=this.c,t=!0,s=0;s<w.length;w.length===v||(0,A.I)(w),++s,t=!1){r=w[s]
u.push(new A.p1([r,f,g,h,i,t?j:0]))}},
ky(d,e,f,g,h,i,j){return this.Dj(0,e,f,g,h,i,j,88)}}
C.asO.prototype={
A(d){var w=A.ac(d,B.bt,x.w).w,v=this.d.qJ()>0.45?B.ua:B.f
return A.dl(this.c,new C.b4L(this,w.r.b+10+0,new C.b4K(),v),null,null)}}
var z=a.updateTypes(["A(hy)","a9<~>()","~()","A(aU<c,ft>)","Tt(D)","I2(D)","o(l4,l4)","A(ft)","A(yh)","hy?(aU<c,ft>)","c(hy)","oy(D)","L<lt>(@)","L<J2>(Q?,c,c)","m(L<J2>)","l4(aU<c,o>)","~(nS)","V<c,@>(l4)","V<c,@>(kT)","SD(D)","a9<L<hy>>()","V<c,@>(hy)","a0H(D)","a0I(D)","~(c)","l4(V<c,@>)","o(o,l4)","A(kT)","o(o,kT)","o(o,oZ)","A(Bv)","a9<lt?>()","Ob(D)","Oc(D)","o(o,lt)","hU(D,~(~()))","A(vq)","Wy(D)","Wx(D)","A(l4)"])
C.cJI.prototype={
$0(){return A.dy(this.a)},
$S:0}
C.cJJ.prototype={
$1(d){var w=this.a
return w.l(new C.cJH(w,d))},
$S:3}
C.cJH.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.cJK.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.cJG())},
$S:0}
C.cJG.prototype={
$0(){},
$S:0}
C.bYz.prototype={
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
t=A.eW(n,n,n,new C.aLA(t,n),B.b_)
s=v?-8:-12
q=v?8:16
p=u.b
o=v?34:52
s=A.be(q,A.al(p,B.f.j(0.16),n,n,n,o),n,n,n,s,n,n)
q=v?8:14
q=A.aR(new A.C(new A.O(0,0,0,q),A.al(p,B.f,n,n,n,v?24:34),n),n,n,n)
p=B.f.j(0.92)
return new A.co(new A.u(n,n,n,n,n,new A.aY(B.aN,B.b2,B.Q,r,B.Gc,n),B.k),B.aH,new A.aN(B.U,n,B.bZ,B.v,A.a([t,s,q,A.be(6,A.d(u.c,n,1,B.w,n,n,A.ae(n,n,p,n,n,n,n,n,n,n,n,v?7.5:9,n,n,B.Y,n,n,!0,n,1.1,n,n,n,n,n,n),B.I,n,n),n,n,6,6,n,n)],x.p),n),D.f49)},
$S:1607}
C.c32.prototype={
$0(){return A.ad(this.a,!1).aH(!1)},
$S:0}
C.c33.prototype={
$0(){return A.ad(this.a,!1).aH(!0)},
$S:0}
C.cek.prototype={
$0(){var w=this.a
w.e=!0
w.f=!1},
$S:0}
C.cel.prototype={
$0(){var w=this.a
w.d=this.b
w.e=!1},
$S:0}
C.cem.prototype={
$0(){var w=this.a
w.e=!1
w.f=!0},
$S:0}
C.ceo.prototype={
$1(d){var w=A.eP(J.bG(this.a.d,new C.cen(d)))
if(w!=null)A.ad(this.b,!1).aH(w)},
$S:z+16}
C.cen.prototype={
$1(d){return C.Cw(d)===this.a.b},
$S:z+0}
C.b8t.prototype={
$1(d){return d.length!==0},
$S:1}
C.be0.prototype={
$3(d,e,f){var w,v,u,t,s,r,q,p=A.a([],x.J)
if(x.j.b(d))for(w=J.aj(d),v=x.f;w.t();){u=w.gC(w)
if(v.b(u)){t=J.P(u)
s=t.h(u,e)
r=s==null?null:B.b.q(J.a1(s))
if(r==null)r=""
t=t.h(u,f)
q=t==null?null:B.b.q(J.a1(t))
if(q==null)q=""
if(r.length!==0||q.length!==0)p.push(new C.J2(r,q))}}return p},
$S:z+13}
C.dDO.prototype={
$1(d){return new C.l4(d.a,d.b)},
$S:z+15}
C.dDP.prototype={
$2(d,e){return B.b.ac(d.a,e.a)},
$S:z+6}
C.dFP.prototype={
$1(d){return d.a.length!==0&&d.b>0},
$S:z+39}
C.dFQ.prototype={
$2(d,e){return B.b.ac(d.a,e.a)},
$S:z+6}
C.dFs.prototype={
$1(d){return d.a.length!==0},
$S:z+0}
C.chV.prototype={
$0(){var w,v=this,u=v.a,t=v.b,s=t==null
if((s?null:t.c)!==!0)if(u.d===D.Be)w=J.iX(v.c,new C.chU(u))||v.d.k(0,u.a.c.a)
else w=!1
else w=!0
u.r=w
u.at=(s?null:t.b)===!0},
$S:0}
C.chU.prototype={
$1(d){return E.is(J.w(d,"id"))===this.a.a.c.a},
$S:15}
C.chW.prototype={
$1(d){var w=J.P(d),v=this.a
return E.is(w.h(d,"id"))===v.a.c.a&&C.nw(E.is(w.h(d,"metodo")))===C.nw(v.d.b)},
$S:15}
C.chJ.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.chK.prototype={
$1(d){return E.is(J.w(d,"id"))===this.a.a.c.a},
$S:15}
C.chI.prototype={
$0(){return this.a.at=this.b},
$S:0}
C.cia.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cib.prototype={
$0(){var w=this.a,v=this.b,u=v==null
w.r=(u?null:v.c)===!0
w.at=(u?null:v.b)===!0},
$S:0}
C.chX.prototype={
$0(){var w=this.a
w.as=this.b
w.x=!1},
$S:0}
C.chY.prototype={
$0(){var w=this.a
w.as=this.b
w.y=w.x=!1},
$S:0}
C.chZ.prototype={
$0(){var w=this.a,v=w.x=!1,u=w.as
w.y=u.a==null?u.b==null:v},
$S:0}
C.ci2.prototype={
$0(){var w=this.a
w.z=this.b
w.Q=null},
$S:0}
C.ci3.prototype={
$0(){var w=this,v=w.a,u=w.b,t=u===D.th?C.dPV(w.c):v.as.a
v.as=new C.Xw(t,u===D.ti?C.dQx(w.c):v.as.b)
v.y=!1},
$S:0}
C.ci4.prototype={
$0(){var w=this.b
w=w instanceof C.I6?w.a:y.X
return this.a.Q=w},
$S:0}
C.ci5.prototype={
$0(){return this.a.z=null},
$S:0}
C.ci0.prototype={
$0(){return this.a.w=!0},
$S:0}
C.ci1.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.ci_(w))},
$S:12}
C.ci_.prototype={
$0(){return this.a.w=!1},
$S:0}
C.chT.prototype={
$2(d,e){var w,v,u,t,s=null,r=this.a,q=r.gf0()
q=q==null?s:q.a
w=this.b
v=q===w
u=v&&r.r
q=A.bN(B.aj,s,s,s,s,B.f,s,B.rW,s,s,new A.bd(A.p(14),B.A),s,s,s)
t=A.al(u?B.nx:B.dw,s,s,s,s,s)
return new A.aa(1/0,s,H.d_(t,D.f5P,A.d(u?"Pausar \xe1udio":"Ouvir resumo",s,s,s,s,s,s,s,s,s),new C.chS(v,r,w,this.c),q),s)},
$S:1608}
C.chS.prototype={
$0(){var w=0,v=A.l(x.H),u,t=this,s
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=t.a?3:4
break
case 3:w=5
return A.b(t.b.k8(),$async$$0)
case 5:w=1
break
case 4:s=t.d
w=6
return A.b(t.b.kl(A.a([Bz.oq(null,null,null,B.aj,BA.f_,null,null,!1,null,null,Bl.eB,t.c,!1,!0,null,null,null,s.b+" \xb7 "+s.c,B.en,s.gaq(),B.eF,null,A.lq(s.x))],x.I)),$async$$0)
case 6:case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:2}
C.ci9.prototype={
$0(){return this.b.a46(this.a.a)},
$S:0}
C.ci7.prototype={
$0(){var w=this.b==="Cornell"?D.th:D.ti
return this.a.C4(w)},
$S:0}
C.ci8.prototype={
$0(){var w=this.a
w.l(new C.ci6(w))
w.v0()},
$S:0}
C.ci6.prototype={
$0(){var w=this.a
w.x=!0
w.y=!1},
$S:0}
C.cie.prototype={
$1(d){var w=d.c
return w!=null&&w.length!==0},
$S:339}
C.cif.prototype={
$1(d){return d.a===this.a.e},
$S:339}
C.cig.prototype={
$1(d){return d.a===this.a},
$S:339}
C.cih.prototype={
$0(){var w=this.b
return w.l(new C.cid(this.a,w))},
$S:0}
C.cid.prototype={
$0(){return this.b.e=this.a.a},
$S:0}
C.cii.prototype={
$3(d,e,f){var w=null,v=A.p(16),u=A.ah(B.d4,1),t=A.ah(B.aj,1),s=x.p
return A.r(w,A.x(A.a([A.M(A.a([A.r(w,A.aR(A.d(""+d,w,w,w,w,w,Ae.awd,w,w,w),w,w,w),B.h,w,w,new A.u(w,w,t,w,w,w,B.af),w,28,w,w,w,w,w,28),B.O,A.d(e,w,w,w,w,w,D.dV_,w,w,w)],s),B.j,w,B.d,B.e,0,w,w),B.z,f],s),B.n,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(w,w,u,v,w,w,B.k),w,w,w,B.cg,B.ac,w,w,w)},
$S:1610}
C.cik.prototype={
$1(d){var w=null
return A.d(d,w,w,w,w,w,A.ae(w,w,B.ey,w,w,w,w,w,w,w,w,14*this.a.f,w,w,w,w,1.6,!0,w,w,w,w,w,w,w,w),w,w,w)},
$S:104}
C.cij.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=null,n=x.p,m=A.a([],n)
for(w=d.length,v=this.a,u=0;u<d.length;d.length===w||(0,A.I)(d),++u){t=d[u]
s=new A.ap(12,12)
r=new A.as(B.d4,1,B.D,-1)
q=14*v.f
p=A.d(t.a,o,o,o,o,o,new A.t(!0,X.e3,o,o,o,o,q,B.p,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o)
B.c.v(m,A.a([A.r(o,A.x(A.a([p,B.aa,A.d(t.b,o,o,o,o,o,new A.t(!0,B.a2,o,o,o,o,q,o,o,o,o,o,1.6,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o)],n),B.n,o,B.d,B.e,0,B.i),B.h,o,o,new A.u(o,o,new A.bq(r,r,r,r),new A.ay(s,s,s,s),o,o,B.k),o,o,o,o,B.bb,o,o,1/0),B.z],n))}return A.x(m,B.j,o,B.d,B.e,0,B.i)},
$S:z+14}
C.chQ.prototype={
$1(d){var w,v=A.S("!\\[[^\\]]*\\]\\([^)]*\\)",!0,!1,!1,!1)
v=A.a6(d,v,"")
w=A.S("\\[([^\\]]+)\\]\\([^)]*\\)",!0,!1,!1,!1)
v=A.a6(v,w,"$1")
w=A.S("[*_`>]",!0,!1,!1,!1)
return B.b.q(A.a6(v,w,""))},
$S:7}
C.chR.prototype={
$1(d){return this.a.push(new A.Y(B.b.q(d),new A.es("")))},
$S:3}
C.cil.prototype={
$1(d){return d.a},
$S:1611}
C.cic.prototype={
$2$cabecalho(d,e){var w=null,v=e?12:13.5,u=this.a.f,t=e?P.qo:B.ey
return new A.C(B.bb,A.d(d,w,w,w,w,w,A.ae(w,w,t,w,w,w,w,w,w,w,w,v*u,w,w,B.p,w,1.45,!0,w,w,w,w,w,w,w,w),w,w,w),w)},
$1(d){return this.$2$cabecalho(d,!1)},
$S:290}
C.chN.prototype={
$0(){var w=this.a
w.l(new C.chM(w))},
$S:0}
C.chM.prototype={
$0(){var w=this.a
return w.f=B.l.U(w.f-0.1,0.9,1.6)},
$S:0}
C.chO.prototype={
$0(){var w=this.a
w.l(new C.chL(w))},
$S:0}
C.chL.prototype={
$0(){var w=this.a
return w.f=B.l.U(w.f+0.1,0.9,1.6)},
$S:0}
C.chP.prototype={
$0(){var w=$.ro(),v=this.a,u=v.aLd()
return w.hr(0,S.t9(null,null,v.a.c.gaq(),u))},
$S:0}
C.ctg.prototype={
$0(){var w=this.a
return w.l(new C.ctf(w))},
$S:0}
C.ctf.prototype={
$0(){var w=this.a
return w.d=!w.d},
$S:0}
C.bRL.prototype={
$2(d,e){var w=null
if(d.length!==0)this.a.push(A.bA(w,w,w,w,w,w,w,w,w,e,d))},
$S:1612}
C.bRN.prototype={
$2(d,e){var w=null,v=e.b
v=isFinite(v)?v:A.ac(d,B.T,x.w).w.a.a-40
return A.dE(A.p(16),A.hG(this.a,B.x,B.m.U(B.l.ab(v*A.ac(d,B.f2,x.w).w.b),320,1600),new C.bRM(),B.aV,!1,w,w,w,w,this.b.b[1],B.ci,v),B.a1,w)},
$S:1613}
C.bRM.prototype={
$3(d,e,f){return B.b5},
$S:58}
C.bRO.prototype={
$1(d){return B.b.q(d)},
$S:7}
C.bRP.prototype={
$1(d){var w=A.S("^:?-{3,}:?$",!0,!1,!1,!1)
return w.b.test(d)},
$S:1}
C.bRQ.prototype={
$2(d,e){var w=J.P(e)
return w.gD(e)>d?w.gD(e):d},
$S:617}
C.bRR.prototype={
$1(d){return J.B(d.a,D.ayC)},
$S:592}
C.bRS.prototype={
$2(d,e){var w=this,v=null,u=w.c,t=A.d(w.b,v,v,v,v,v,u.pq(B.aj,B.p),v,v,v)
if(e.b>=600)return A.M(A.a([new A.aa(170,v,t,v),B.V,A.Z(A.eF(A.bA(w.a.CO(w.d,u),v,v,v,v,v,v,v,v,v,v),v,v,v,v,v),1)],x.p),B.n,v,B.d,B.e,0,v,v)
return A.x(A.a([t,B.cx,A.eF(A.bA(w.a.CO(w.d,u),v,v,v,v,v,v,v,v,v,v),v,v,v,v,v)],x.p),B.n,v,B.d,B.e,0,B.i)},
$S:129}
C.dpP.prototype={
$2(d,e){return d+e.b},
$S:z+26}
C.dpQ.prototype={
$2(d,e){return d+e.c.length},
$S:z+34}
C.dpo.prototype={
$1(d){return J.cZ(d,x.N,x.z)},
$S:45}
C.dp3.prototype={
$1(d){return Ak.FD},
$S:z+12}
C.dp4.prototype={
$1(d){return B.r},
$S:1614}
C.dp5.prototype={
$0(){var w,v,u=this.a,t=u.f=this.b
if(J.bD(u.d)){u.a.toString
w=J.cf(t)}else w=!1
if(w){w=A.a([],x.x)
for(t=J.aj(t);t.t();){v=t.gC(t)
w.push(new C.l4(v.a,v.b))}u.d=w
u.ch=u.Q=!1}},
$S:0}
C.dp6.prototype={
$0(){var w=this,v=w.a
v.r=w.b
v.w=w.c
v.y=w.d
v.fx=w.e},
$S:0}
C.dpy.prototype={
$0(){var w=this,v=w.a
v.r=w.b
v.w=w.c
v.y=w.d
v.fx=w.e},
$S:0}
C.dpb.prototype={
$1(d){return d.b.b},
$S:z+3}
C.dpc.prototype={
$1(d){return C.zu(d.a)},
$S:z+9}
C.dpd.prototype={
$1(d){var w=d.a
return w.length===0?C.Cw(d):w},
$S:z+10}
C.dpj.prototype={
$1(d){return d.b.c},
$S:z+3}
C.dpk.prototype={
$1(d){return C.zu(d.a)},
$S:z+9}
C.dpl.prototype={
$1(d){var w=d.a
return w.length===0?C.Cw(d):w},
$S:z+10}
C.dpi.prototype={
$1(d){return E.dq(d.b)===this.a&&E.dq(d.c)===this.b},
$S:z+0}
C.dp9.prototype={
$1(d){return E.dq(d.b)===this.a},
$S:z+0}
C.dpa.prototype={
$1(d){return E.dq(d.b)===this.a&&E.dq(d.c)===this.b},
$S:z+0}
C.doY.prototype={
$1(d){return d!=null&&B.b.q(d).length!==0},
$S:152}
C.dpO.prototype={
$0(){var w,v,u=this.a,t=u.a,s=t.at,r=t.ax
t=r==null?t.as:r
r=u.x.length
w=r===1
v=w?"":"s"
w=w?"":"s"
u.ay="0 resumos exatos do artigo "+A.n(s)+" de "+A.n(t)+". "+r+" resultado"+v+" relacionado"+w+" abaixo."},
$S:0}
C.dp_.prototype={
$0(){var w=this.a
w.d=this.b
w.Q=!1},
$S:0}
C.dp0.prototype={
$0(){var w=this.a
w.d=this.b
w.ch=w.Q=!1},
$S:0}
C.dp1.prototype={
$1(d){return d.aE()},
$S:z+17}
C.dp2.prototype={
$0(){var w=this.a
w.Q=!1
w.ch=J.bD(w.d)
J.cf(w.d)},
$S:0}
C.dou.prototype={
$0(){var w=this.a
w.z=this.b
w.e=D.abG
w.cx=""
w.fr="todos"
w.Q=!0
w.ch=!1},
$S:0}
C.dov.prototype={
$0(){var w,v,u,t,s=this.a,r=this.b
if(r==null){r=A.a([],x.b)
for(w=this.c.c,v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u]
r.push(new E.kT(t.a,null,t.b))}}s.e=r
s.Q=!1},
$S:0}
C.dow.prototype={
$0(){var w=this.a
w.e=this.b
w.ch=w.Q=!1},
$S:0}
C.dox.prototype={
$1(d){return d.aE()},
$S:z+18}
C.doy.prototype={
$0(){var w=this.a
w.Q=!1
w.ch=J.bD(w.e)
J.cf(w.e)},
$S:0}
C.dpm.prototype={
$0(){var w=this.a
w.z=null
w.cx=""
w.fr="todos"
w.x=D.FH
w.Q=w.ch=!1},
$S:0}
C.doU.prototype={
$0(){return this.a.cx=this.b},
$S:0}
C.doV.prototype={
$0(){var w=this.a
w.x=D.FH
w.as=!1},
$S:0}
C.doW.prototype={
$0(){return this.a.as=!0},
$S:0}
C.doX.prototype={
$0(){this.a.Hp(this.b)},
$S:0}
C.dpf.prototype={
$1(d){return d.b==null&&d.c==null&&E.dq(d.a)===E.dq(this.a.a)},
$S:z+8}
C.dpg.prototype={
$0(){var w=this.a
w.x=this.b
w.as=!1},
$S:0}
C.dph.prototype={
$0(){var w=A.G(this.b,x.g),v=w
J.ej(v,this.c)
v=v
return this.a.x=A.c3(v,0,A.cw(100,"count",x.S),A.a2(v).c).bp(0)},
$S:0}
C.doT.prototype={
$1(d){var w=this.b,v=this.c,u=this.a
return new C.SD(w,v,u.a.d,new C.doS(u,w,v),null)},
$S:z+19}
C.doS.prototype={
$0(){var w=0,v=A.l(x.Z),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$$0=A.h(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:t=4
l=r.a
l.a.toString
k=r.b
j=r.c
w=7
return A.b(E.aZW(k,j),$async$$0)
case 7:q=a1
if(J.bD(q)){l=A.aS("Subtemas vazios.")
throw A.y(l)}i=J.bB(q,new C.doR(),x.P)
i=A.G(i,i.$ti.i("at.E"))
w=8
return A.b(l.CN("resumos_subtemas_cache_v1:"+k+"::"+j,i),$async$$0)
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
return A.b(l.I3("resumos_subtemas_cache_v1:"+k+"::"+j,E.dWS(),x.A),$async$$0)
case 9:g=a1
p=g
if(p!=null){u=p
w=1
break}l.a.toString
f=C.eTT(l.f,k,j)
o=f
if(o!=null){n=A.a([],x.Q)
for(m=0;m<o.c.length;++m){l=o.c[m]
i=o.c[m]
e=A.b8(o.c[m].c,null)
if(e==null)e=m+1
J.bh(n,new E.hy(l.a,k,j,i.b,e,null,null,null,null,null))}u=n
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
C.doR.prototype={
$1(d){return d.aE()},
$S:z+21}
C.doP.prototype={
$1(d){return new C.a0H(this.a,null)},
$S:z+22}
C.doQ.prototype={
$1(d){return new C.a0I(this.a,null)},
$S:z+23}
C.doN.prototype={
$3(d,e,f){var w=this,v=null,u=w.b?B.x:B.b4
return new A.bW(u,v,v,new C.a8W(w.c,v,new C.doM(d),w.a.a.d,w.d,v),v)},
$C:"$3",
$R:3,
$S:295}
C.doM.prototype={
$0(){return A.ad(this.a,!1).bZ()},
$S:0}
C.doO.prototype={
$4(d,e,f,g){var w=x.cK
return A.hP(g,new A.b1(A.dm(Aw.M6,e,null),new A.aZ(B.hS,B.N,w),w.i("b1<bu.T>")),null,!0)},
$S:102}
C.dpx.prototype={
$0(){return AX.ob(this.b,this.a.a.c)},
$S:0}
C.dpu.prototype={
$0(){return this.a.act("favoritos")},
$S:0}
C.dpv.prototype={
$0(){return this.a.act("recentes")},
$S:0}
C.dpw.prototype={
$0(){return this.a.act("concluidos")},
$S:0}
C.doB.prototype={
$1(d){var w,v=this.c,u=this.a,t=u.c,s=u.b
u=u.a
w=this.b
return C.dTD(v,!0,new C.doA(w,v),C.k9(w.a.d).a,s,u,t)},
$S:z+4}
C.doA.prototype={
$3(d,e,f){var w=this.a
return w.bAq(this.b,new C.doz(w,d,f),e)},
$C:"$3",
$R:3,
$S:131}
C.doz.prototype={
$1(d){return this.aXm(d)},
aXm(d){var w=0,v=A.l(x.H),u,t=this
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=E.is(J.w(d,"tema")).length===0?3:4
break
case 3:A.ad(t.b,!1).bZ()
w=5
return A.b(t.a.Bf(d),$async$$1)
case 5:w=1
break
case 4:w=6
return A.b(t.a.Bf(d),$async$$1)
case 6:t.c.$0()
case 1:return A.j(u,v)}})
return A.k($async$$1,v)},
$S:1615}
C.doL.prototype={
$1(d){var w=this.a,v=w.a.d,u=C.CC(v)
return C.dTD("estatisticas",!1,new C.doK(w),C.k9(v).a,"Estat\xedsticas do acervo e deste m\xe9todo ("+u+").",B.eY,"Estat\xedsticas")},
$S:z+4}
C.doK.prototype={
$3(d,e,f){var w=null,v=this.a,u=x.p,t=A.M(A.a([v.ahR(B.aK,v.gaLz(),"Resumos"),B.ad,v.ahR(D.bnv,J.aq(v.d),"\xc1reas"),B.ad,v.ahR(Bm.ji,v.gbQe(),"Temas")],u),B.j,w,B.d,B.e,0,w,w),s=C.CC(v.a.d),r=J.bG(J.hn(v.gyG()),new C.doI())
r=r.gD(r)
v=J.bG(J.hn(v.gyG()),new C.doJ())
return A.x(A.a([t,B.a7,A.d("Neste m\xe9todo ("+s+"): "+r+" conclu\xeddos, "+v.gD(v)+" favoritos.",D.fal,w,w,w,w,B.hV,w,w,w),B.a7,A.r(w,D.e8Y,B.h,w,w,new A.u(B.f.j(0.04),w,w,A.p(16),w,w,B.k),w,w,w,w,B.bd,w,w,w)],u),B.j,w,B.d,B.e,0,B.i)},
$C:"$3",
$R:3,
$S:528}
C.doI.prototype={
$1(d){return d.b},
$S:z+7}
C.doJ.prototype={
$1(d){return d.c},
$S:z+7}
C.doH.prototype={
$1(d){var w=this.a,v=w.a.d,u=C.CC(v)
return C.dTD("em-alta",!0,new C.doF(w),C.k9(v).a,"Resumos em alta neste m\xe9todo ("+u+"), das aberturas reais dos alunos.",B.dS,"Em Alta")},
$S:z+4}
C.doF.prototype={
$3(d,e,f){var w,v,u,t,s,r,q,p=null,o=E.dq(e),n=new C.doG(o),m=A.a([],x.L)
for(w=0;w<8;++w){v=D.bZi[w]
if(n.$1(v.a+" "+v.b))m.push(v)}u=this.a
t=x.p
s=A.a([A.rN(new C.doD(u,n,o,f),u.fy,x.E),B.z],t)
for(r=m.length,w=0;q=m.length,w<q;m.length===r||(0,A.I)(m),++w){v=m[w]
B.c.v(s,A.a([new G.oy(v.a,v.b,B.ai,!0,!1,p,new C.doE(u,d,v),p,p,"Abrir",B.dS,p,p,p,56,p),U.fj],t))}if(q===0&&o.length!==0)s.push(D.eaz)
return A.x(s,B.av,p,B.d,B.e,0,B.i)},
$C:"$3",
$R:3,
$S:528}
C.doG.prototype={
$1(d){var w=this.a
return w.length===0||B.b.k(E.dq(d),w)},
$S:1}
C.doD.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j="chave",i=e.b
if(i==null)i=B.bl
w=A.a([],x.d8)
for(v=J.aj(i),u=l.b;v.t();){t=v.gC(v)
s=J.P(t)
r=s.h(t,j)
r=r==null?k:B.b.q(J.a1(r))
if(C.zu(r==null?"":r)!=null){r=s.h(t,j)
r=r==null?k:B.b.q(J.a1(r))
r=C.zu(r==null?"":r)
q=r.d
r=q==null||q.length===0?r.c:q
q=s.h(t,j)
q=q==null?k:B.b.q(J.a1(q))
if(u.$1(r+" "+C.zu(q==null?"":q).b)){s=s.h(t,j)
s=s==null?k:B.b.q(J.a1(s))
s=C.zu(s==null?"":s)
s.toString
w.push(new A.Y(t,s))}}}if(e.a!==B.nk)return D.b65
if(w.length===0)return A.d(l.c.length!==0?"Nenhum resumo em alta com esse nome.":"Ainda sem aberturas registradas em "+C.CC(l.a.a.d)+". Para come\xe7ar, disciplinas fundamentais:",D.fea,k,k,k,k,T.f1,k,k,k)
v=l.a
u=x.p
t=A.a([A.d("Mais abertos em "+C.CC(v.a.d)+":",k,k,k,k,k,T.f1,k,k,k),B.z],u)
for(w=A.c3(w,0,A.cw(10,"count",x.S),x.bL),s=w.$ti,w=new A.bk(w,w.gD(0),s.i("bk<at.E>")),r=l.d,q=x.O,s=s.i("at.E");w.t();){p={}
o=w.d
if(o==null)o=s.a(o)
p.a=null
n=o.a
m=p.a=o.b
o=m.d
if(o==null||o.length===0)o=m.c
B.c.v(t,A.a([new G.oy(o,m.b+" \xb7 "+A.n(J.w(n,"aberturas"))+" aberturas",B.ai,!0,!1,k,new C.doC(p,v,r),k,k,"Abrir",B.dS,k,new A.z("resumos-em-alta-"+m.a,q),k,56,k),U.fj],u))}t.push(B.ah)
t.push(D.eh0)
return A.x(t,B.av,k,B.d,B.e,0,B.i)},
$S:1617}
C.doC.prototype={
$0(){var w=0,v=A.l(x.H),u=this
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=2
return A.b(u.b.Yk(u.a.a),$async$$0)
case 2:u.c.$0()
return A.j(null,v)}})
return A.k($async$$0,v)},
$S:2}
C.doE.prototype={
$0(){A.ad(this.b,!1).bZ()
this.a.p6(this.c.a)},
$S:0}
C.dpn.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.dpe.prototype={
$0(){var w=this.b,v=this.a
return w==null?v.p6(this.c):v.Bf(w)},
$S:0}
C.dpH.prototype={
$1(d){return this.a.a.y.$1(d.a)},
$S:206}
C.dpI.prototype={
$0(){var w=this.a
return Bg.zv(w.gajc(),w.gafB())},
$S:0}
C.dpF.prototype={
$1(d){var w=J.w(this.a.gyG(),C.Cw(d))
return(w==null?null:w.b)===!0},
$S:z+0}
C.dpG.prototype={
$1(d){var w=null,v=this.a,u=this.b,t=J.w(v.gyG(),C.Cw(u)),s=A.n(u.e),r=u.gaq(),q=C.k9(v.a.d),p=t==null,o=p?w:t.b
p=(p?w:t.c)===!0?D.dHa:w
return G.oz(56,w,new A.z("conceituais-cp-artigo-"+s,x.O),o===!0,q.a,!0,w,B.aK,w,new C.dpE(v,u),w,"Abrir","Art. "+s+"\xba \xb7 C\xf3digo Penal",r,p)},
$S:z+11}
C.dpE.prototype={
$0(){return this.a.Yk(this.b)},
$S:0}
C.dpD.prototype={
$2(d,e){return B.V},
$S:11}
C.dpC.prototype={
$2(d,e){var w=this.a
return w.bgD(J.w(w.d,e))},
$S:23}
C.dpt.prototype={
$1(d){var w=this.a,v=E.vh(w.gaLz()),u=J.aq(w.d)
return w.bqe(d,C.k9(w.a.d).a,A.dn(new C.dps(w)),B6.yI,v+" t\xf3picos em "+u+" mat\xe9rias","\xc1reas do Direito")},
$S:22}
C.dps.prototype={
$2(d,e){var w=e.b>=768?2:1,v=this.a
return A.nP(null,B.G,new A.kA(w,12,12,1,78),new C.dpr(v,d),J.aq(v.d),D.f5x,null,B.cZ,!0)},
$S:143}
C.dpr.prototype={
$2(d,e){var w=this.a
return w.bhw(J.w(w.d,e),e,new C.dpq(w,this.b,e))},
$S:23}
C.dpq.prototype={
$0(){A.ad(this.b,!1).aH(null)
var w=this.a
w.p6(J.w(w.d,this.c).a)},
$S:0}
C.doZ.prototype={
$0(){return this.a.p6(this.b.a)},
$S:0}
C.dpp.prototype={
$1(d){return E.is(J.w(d,"id"))},
$S:65}
C.dp7.prototype={
$0(){var w=this.b.$1(this.c)
return w},
$S:0}
C.dpB.prototype={
$1(d){var w,v,u,t,s,r=null,q=this.a,p=J.dj(q.gyG()),o=this.b,n=p.aO(p,new C.dpz(o))
p=o.gaq()
if(o.c!=null)w="T\xf3pico"
else w=o.b!=null?"Tema":"Mat\xe9ria"
v=o.a
u=o.b
u=u==null?"":" \xb7 "+u
t=q.a.d
s=C.CC(t)
return G.oz(56,r,r,n,C.k9(t).a,!0,r,B.aK,r,new C.dpA(q,o),r,"Abrir",w+" \xb7 "+v+u+" \xb7 "+s,p,A.M(A.a([A.dE(A.p(8),new A.aa(34,44,new C.FW(v,r),r),B.a1,r),B.O,D.AV,Q.p8],x.p),B.j,r,B.d,B.E,0,r,r))},
$S:z+11}
C.dpz.prototype={
$1(d){var w,v
if(d.b.b){w=C.zu(d.a)
w=w==null?null:w.a
v=this.a.d
w=w===v&&v.length!==0}else w=!1
return w},
$S:z+3}
C.dpA.prototype={
$0(){return this.a.Bg(this.b)},
$S:0}
C.dpK.prototype={
$1(d){var w=this,v=w.b
if(v.length!==0&&!B.b.k(C.edJ(d.a),v))return!1
v=w.a
switch(v.ga02()){case"concluidos":v=v.ayW(w.c,d.a)>0
break
case"favoritos":v=v.aAU(w.c,d.a)>0
break
default:v=!0
break}return v},
$S:z+27}
C.dpL.prototype={
$2(d,e){return d+e.c},
$S:z+28}
C.dpM.prototype={
$1(d){var w=this.a
return w.l(new C.dpJ(w,d))},
$S:3}
C.dpJ.prototype={
$0(){return this.a.fr=this.b},
$S:0}
C.dpN.prototype={
$0(){return this.a.p6(this.b)},
$S:0}
C.dp8.prototype={
$0(){return this.a.IV(this.b.a,this.c)},
$S:0}
C.dJr.prototype={
$2(d,e){var w=e.c
return d+new A.R(w,new C.dJq(),A.a2(w).i("R<1>")).gD(0)},
$S:z+29}
C.dJq.prototype={
$1(d){return d.gaVS()},
$S:z+30}
C.dG8.prototype={
$0(){var w=0,v=A.l(x.G),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j
var $async$$0=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
n=q.a
m=A.ar6()
n=m==null?new A.zT(A.a([],x.aE)):m
w=7
return A.b(n.a3l("GET",A.d6("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/resumos/materias/"+C.ef4(q.b)+".json",0,null),null).aF(0,B.lg),$async$$0)
case 7:p=e
if(p.b<200||p.b>=300){u=null
r=[1]
w=5
break}o=C.eOB(B.R.bu(0,B.aU.ct(0,p.w),null))
if(o==null){u=null
r=[1]
w=5
break}$.a35.m(0,q.c,o)
for(n=A.N($.a35).i("bs<1>");$.a35.a>2;){l=new A.bs($.a35,n).gS(0)
if(!l.t())A.aF(A.eu())
$.a35.H(0,l.gC(0))}u=o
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
$.dUS.H(0,q.c)
w=r.pop()
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$0,v)},
$S:z+31}
C.bCX.prototype={
$0(){return C.b_8(this.a,D.a4W,"Resumos Cornell - Codigo Penal - Artigos 1 a 5.pdf")},
$S:0}
C.bCY.prototype={
$0(){return A.ad(this.a,!1).ai(A.bi(new C.bCW(this.b),null,x.H))},
$S:0}
C.bCW.prototype={
$1(d){return new C.Ob(this.a,null)},
$S:z+32}
C.cb7.prototype={
$0(){return A.dy(this.a)},
$S:0}
C.cb8.prototype={
$0(){var w=this.a
return w.l(new C.cb6(w))},
$S:0}
C.cb6.prototype={
$0(){var w=this.a
w.d=!w.d
w.e.a6(0)},
$S:0}
C.cb9.prototype={
$0(){var w=this.b
return C.b_8(this.a,A.a([w],x.h),"Resumo Cornell - Codigo Penal - Artigo "+w.a+".pdf")},
$S:0}
C.cb5.prototype={
$0(){var w=this.a
return w.l(new C.cb4(w,this.b))},
$S:0}
C.cb4.prototype={
$0(){var w=this.a.e,v=this.b
if(!w.H(0,v))w.E(0,v)},
$S:0}
C.dIu.prototype={
$7(d,e,f,g,h,i,j){var w,v,u,t,s,r
for(w=C.eHY(d,j),v=w.length,u=this.a,t=!0,s=0;s<w.length;w.length===v||(0,A.I)(w),++s,t=!1){r=w[s]
u.push(new A.p1([r,e,f,g,h,t?i:0]))}},
$S:346}
C.dIv.prototype={
$1(d){return""+d+" 0 R"},
$S:32}
C.dIw.prototype={
$1(d){return this.a.E(0,B.fv.bF(d))},
$S:3}
C.bD_.prototype={
$0(){return C.b_9(this.a,D.ael,"Resumos Feynman - Codigo Penal - Artigos 1 a 5.pdf")},
$S:0}
C.bD0.prototype={
$0(){return A.ad(this.a,!1).ai(A.bi(new C.bCZ(this.b),null,x.H))},
$S:0}
C.bCZ.prototype={
$1(d){return new C.Oc(this.a,null)},
$S:z+33}
C.cbI.prototype={
$0(){return A.dy(this.a)},
$S:0}
C.cbJ.prototype={
$0(){var w=this.a
return w.l(new C.cbH(w))},
$S:0}
C.cbH.prototype={
$0(){var w=this.a
w.d=!w.d
w.e.a6(0)},
$S:0}
C.cbK.prototype={
$0(){var w=this.b
return C.b_9(this.a,A.a([w],x.k),"Resumo Feynman - Codigo Penal - Artigo "+w.a+".pdf")},
$S:0}
C.cbG.prototype={
$0(){var w=this.a
return w.l(new C.cbF(w,this.b))},
$S:0}
C.cbF.prototype={
$0(){var w=this.a.e,v=this.b
if(!w.H(0,v))w.E(0,v)},
$S:0}
C.cbE.prototype={
$0(){var w=this.a
return w.l(new C.cbD(w,this.b))},
$S:0}
C.cbD.prototype={
$0(){var w=this.a.e,v=this.b
if(!w.H(0,v))w.E(0,v)},
$S:0}
C.dIx.prototype={
$7(d,e,f,g,h,i,j){var w,v,u,t,s,r
for(w=C.eHX(d,j),v=w.length,u=this.a,t=!0,s=0;s<w.length;w.length===v||(0,A.I)(w),++s,t=!1){r=w[s]
u.push(new A.p1([r,e,f,g,h,t?i:0]))}},
$S:346}
C.dIy.prototype={
$1(d){return""+d+" 0 R"},
$S:32}
C.dIz.prototype={
$1(d){return this.a.E(0,B.fv.bF(d))},
$S:3}
C.bD2.prototype={
$0(){return C.b_a(this.a,D.Pf,"Resumos Fluxograma - Codigo Penal - Artigos 1 a 5.pdf")},
$S:0}
C.bD3.prototype={
$0(){return A.ad(this.a,!1).ai(A.bi(new C.bD1(this.b),null,x.H))},
$S:0}
C.bD1.prototype={
$1(d){return new C.I2(this.a,null)},
$S:z+5}
C.cbR.prototype={
$1(d){var w={}
w.a=""
return new A.k2(new C.cbQ(w),null)},
$S:77}
C.cbQ.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o=null,n=this.a,m=x.ar,l=A.G(new A.R(D.Pf,new C.cbM(B.b.q(n.a).toLowerCase()),m),m.i("J.E"))
n=A.cT(o,B.t,!0,o,!0,B.v,o,A.cX(),o,o,o,o,o,o,2,D.by8,B.G,!0,o,o,!0,o,!1,o,B.aI,o,o,o,D.f88,o,o,o,o,o,1,o,o,!1,"\u2022",o,new C.cbN(n,e),o,o,o,!1,o,o,!1,o,!0,o,B.ak,o,o,o,o,o,o,o,o,o,o,o,B.bz,!0,B.ag,o,B.aP,o,o,o,o)
m=x.p
w=A.a([],m)
for(v=l.length,u=x.O,t=0;s=l.length,t<s;l.length===v||(0,A.I)(l),++t){r=l[t]
s=""+r.a
q=A.d(s,o,o,o,o,o,Ag.c_,o,o,o)
p=A.d(r.b,o,o,o,o,o,B.bz,o,o,o)
w.push(A.hZ(!1,o,o,o,!0,o,o,o,!0,o,new A.z("fluxograma-cp-busca-artigo-"+s,u),new AY.tU(q,B.dO,o,o,o,o),o,o,o,o,new C.cbO(d,r),!1,o,o,o,o,o,A.d("Codigo Penal, "+("Art. "+s+"\xba"),o,o,o,o,o,A4.mL,o,o,o),o,p,o,o))}if(s===0)w.push(D.deU)
n=A.x(A.a([n,B.z,new A.bO(1,B.al,A.bo(!0,o,w,o,o,o,o,o,B.B,!0),o)],m),B.j,o,B.d,B.E,0,B.i)
return A2.nB(A.a([A.dk(D.ejh,o,o,o,new C.cbP(d),o,o)],m),B.y,new A.aa(420,o,n,o),o,o,D.elw)},
$S:z+35}
C.cbM.prototype={
$1(d){var w=this.a,v=!0
if(w.length!==0)if(!B.b.k(d.b.toLowerCase(),w)){v=""+d.a
w=B.b.k(v,w)||B.b.k(("Art. "+v+"\xba").toLowerCase(),w)}else w=v
else w=v
return w},
$S:z+36}
C.cbN.prototype={
$1(d){return this.b.$1(new C.cbL(this.a,d))},
$S:3}
C.cbL.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.cbO.prototype={
$0(){return A.ad(this.a,!1).aH(this.b)},
$S:0}
C.cbP.prototype={
$0(){return A.ad(this.a,!1).bZ()},
$S:0}
C.cbS.prototype={
$1(d){return new C.I2(this.a,null)},
$S:z+5}
C.cbU.prototype={
$0(){var w,v,u=this.a,t=this.b
u.f.push(t)
w=this.c
v=t?w.d:w.e
if(v!=null)u.e=v
else{t=u.d
if(t<u.a.c.e.length-1)u.d=t+1}},
$S:0}
C.cbT.prototype={
$0(){var w=this.a
w.d=0
w.e=null
B.c.a6(w.f)},
$S:0}
C.cbV.prototype={
$0(){return A.dy(this.a)},
$S:0}
C.cbW.prototype={
$0(){var w=this.b
return C.b_a(this.a,A.a([w],x.F),"Resumo Fluxograma - Codigo Penal - Artigo "+w.a+".pdf")},
$S:0}
C.cbX.prototype={
$0(){return this.a.aIr(!0)},
$S:0}
C.cbY.prototype={
$0(){return this.a.aIr(!1)},
$S:0}
C.cbZ.prototype={
$0(){var w=null,v=this.b.e[this.c],u=this.a,t=x.p
return A.x(A.a([u.axj(v.a,!0),B.M,A.M(A.a([A.Z(u.aIq("SIM",v.b,v.d,B.dO),1),B.ad,A.Z(u.aIq("N\xc3O",v.c,v.e,B.cV),1)],t),B.n,w,B.d,B.e,0,w,w)],t),B.n,w,B.d,B.e,0,B.i)},
$S:1619}
C.dIA.prototype={
$7(d,e,f,g,h,i,j){var w,v,u,t,s,r
for(w=C.eHW(d,j),v=w.length,u=this.a,t=!0,s=0;s<w.length;w.length===v||(0,A.I)(w),++s,t=!1){r=w[s]
u.push(new A.p1([r,e,f,g,h,t?i:0]))}},
$S:346}
C.dIB.prototype={
$1(d){return""+d+" 0 R"},
$S:32}
C.dIC.prototype={
$1(d){return this.a.E(0,B.fv.bF(d))},
$S:3}
C.bD8.prototype={
$0(){return C.a30(this.a,C.ecX(D.Pz),"Resumos SQ3R - Codigo Penal - Artigos 1 a 5.pdf","resumos_sq3r_cp_pdf")},
$S:0}
C.bD7.prototype={
$1(d){return A.ad(this.a,!1).ai(A.bi(new C.bD6(d),null,x.H))},
$S:29}
C.bD6.prototype={
$1(d){return new C.Wy(D.Pz[this.a-1],null)},
$S:z+37}
C.bCV.prototype={
$0(){return C.a30(this.a,C.ecW(D.PI),"Resumos Tabelas Comparativas - Codigo Penal - Artigos 1 a 5.pdf","resumos_comparativas_cp_pdf")},
$S:0}
C.bCU.prototype={
$1(d){return A.ad(this.a,!1).ai(A.bi(new C.bCT(d),null,x.H))},
$S:29}
C.bCT.prototype={
$1(d){return new C.Wx(D.PI[this.a-1],null)},
$S:z+38}
C.cAx.prototype={
$0(){return this.b.y.$1(this.a.a)},
$S:0}
C.bfz.prototype={
$0(){var w=this.a.c
return C.a30(this.b,C.ecX(A.a([w],x.B)),"Resumo SQ3R - Codigo Penal - Artigo "+w.a+".pdf","resumos_sq3r_cp_pdf")},
$S:0}
C.bfu.prototype={
$0(){var w=this.a.c
return C.a30(this.b,C.ecW(A.a([w],x.u)),"Resumo Tabelas Comparativas - Codigo Penal - Artigo "+w.a+".pdf","resumos_comparativas_cp_pdf")},
$S:0}
C.bft.prototype={
$4$cabecalho$corTexto$fundo(d,e,f,g){var w=null,v=e?14:13.5
return A.r(w,A.d(d,w,w,w,w,w,A.ae(w,w,f==null?B.a5:f,w,w,w,w,w,w,w,w,v,w,w,B.p,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w),B.h,g,w,w,w,w,w,w,B.bb,w,w,1/0)},
$1(d){return this.$4$cabecalho$corTexto$fundo(d,!1,null,null)},
$2$cabecalho(d,e){return this.$4$cabecalho$corTexto$fundo(d,e,null,null)},
$3$cabecalho$fundo(d,e,f){return this.$4$cabecalho$corTexto$fundo(d,e,null,f)},
$2$fundo(d,e){return this.$4$cabecalho$corTexto$fundo(d,!1,null,e)},
$S:1620}
C.caK.prototype={
$0(){return A.dy(this.a)},
$S:0}
C.dIF.prototype={
$4$numerado(d,e,f,g){var w,v="0.93 0.99 1.00",u=this.a
u.ky(0,""+d+". "+e,12,!0,"0.08 0.37 0.45",v,16)
for(w=0;w<f.length;++w)u.ky(0,g?""+(w+1)+". "+f[w]:"- "+f[w],11,!1,"0.12 0.16 0.22",v,5)},
$3(d,e,f){return this.$4$numerado(d,e,f,!1)},
$S:1621}
C.dBC.prototype={
$1(d){return""+d+" 0 R"},
$S:32}
C.dBD.prototype={
$1(d){return this.a.E(0,B.fv.bF(d))},
$S:3}
C.b4K.prototype={
$7$borda$chave$corIcone$fundo$icone$onTap$rotulo(d,e,f,g,h,i,j){var w=null,v=d==null?B.f.j(0.28):d
return A.by(w,!0,w,A.aX(!1,B.H,!0,w,A.az(!1,w,!0,new A.aa(48,48,A.al(h,f,w,w,w,21),w),B.b1,!0,w,w,w,w,new A.z(e,x.O),w,w,w,w,w,w,i,w,w,w,w,w,w,w),B.h,g,12,w,w,new A.hf(0,new A.as(v,1,B.D,-1)),w,w,B.S),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,j,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,B.a6,w)},
$6$chave$corIcone$fundo$icone$onTap$rotulo(d,e,f,g,h,i){return this.$7$borda$chave$corIcone$fundo$icone$onTap$rotulo(null,d,e,f,g,h,i)},
$S:1622}
C.b4L.prototype={
$2(d,e){var w,v,u,t,s,r=this,q=null,p=r.a,o=p.c.f
if(o.length!==0){o=B.c.gd3(o).at
o.toString
w=o>320}else w=!1
o=w?1:0
v=w?B.N:A8.amk
u=r.c
t=p.r
s=p.d
return A.be(q,new A.dZ(!w,A.tL(Bc.MT(A.x(A.a([u.$6$chave$corIcone$fundo$icone$onTap$rotulo(t+"-voltar-flutuante",B.f,A8.LN,A8.a2z,new C.b4J(d),"Voltar"),B.X,u.$7$borda$chave$corIcone$fundo$icone$onTap$rotulo(s.j(0.45),t+"-pesquisar-flutuante",r.d,s,B.cS,p.e,"Pesquisar")],x.p),B.j,q,B.d,B.e,0,B.i),B.aA,A5.e4,v),B.aG,A5.e4,o),q),q,q,16,q,r.b,q)},
$S:257}
C.b4J.prototype={
$0(){return A.ad(this.a,!1).dc()},
$S:0};(function installTearOffs(){var w=a._static_1,v=a._instance_0u,u=a._instance_1u
w(C,"eem","elX",25)
v(C.ahy.prototype,"gbKt","RE",1)
var t
v(t=C.aij.prototype,"gbKq","CM",1)
v(t,"gbbf","YE",1)
v(t,"gbKu","a31",1)
u(t=C.an6.prototype,"gbKg","bKh",8)
v(t,"gbhg","Bv",1)
v(t,"gbp4","bp5",2)
u(t,"gaIp","bKr",24)
v(t,"gb8P","b8Q",2)
v(t,"gb8N","b8O",2)
v(t,"gbBV","bBW",2)
v(t=C.ahp.prototype,"gbGI","a2b",1)
v(t,"gbKw","bKx",2)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.X,[C.Tt,C.SD,C.a8W,C.ajl,C.BR,C.Ob,C.Oc,C.I2])
w(A.a7,[C.aU3,C.ahy,C.aij,C.aOM,C.an6,C.aLl,C.aLo,C.ahp])
w(A.ck,[C.cJI,C.cJH,C.cJK,C.cJG,C.c32,C.c33,C.cek,C.cel,C.cem,C.chV,C.chJ,C.chI,C.cia,C.cib,C.chX,C.chY,C.chZ,C.ci2,C.ci3,C.ci4,C.ci5,C.ci0,C.ci1,C.ci_,C.chS,C.ci9,C.ci7,C.ci8,C.ci6,C.cih,C.cid,C.chN,C.chM,C.chO,C.chL,C.chP,C.ctg,C.ctf,C.dp5,C.dp6,C.dpy,C.dpO,C.dp_,C.dp0,C.dp2,C.dou,C.dov,C.dow,C.doy,C.dpm,C.doU,C.doV,C.doW,C.doX,C.dpg,C.dph,C.doS,C.doM,C.dpx,C.dpu,C.dpv,C.dpw,C.doC,C.doE,C.dpn,C.dpe,C.dpI,C.dpE,C.dpq,C.doZ,C.dp7,C.dpA,C.dpJ,C.dpN,C.dp8,C.dG8,C.bCX,C.bCY,C.cb7,C.cb8,C.cb6,C.cb9,C.cb5,C.cb4,C.bD_,C.bD0,C.cbI,C.cbJ,C.cbH,C.cbK,C.cbG,C.cbF,C.cbE,C.cbD,C.bD2,C.bD3,C.cbL,C.cbO,C.cbP,C.cbU,C.cbT,C.cbV,C.cbW,C.cbX,C.cbY,C.cbZ,C.bD8,C.bCV,C.cAx,C.bfz,C.bfu,C.caK,C.b4J])
w(A.bY,[C.cJJ,C.ceo,C.cen,C.b8t,C.be0,C.dDO,C.dFP,C.dFs,C.chU,C.chW,C.chK,C.cie,C.cif,C.cig,C.cii,C.cik,C.cij,C.chQ,C.chR,C.cil,C.cic,C.bRM,C.bRO,C.bRP,C.bRR,C.dpo,C.dp3,C.dp4,C.dpb,C.dpc,C.dpd,C.dpj,C.dpk,C.dpl,C.dpi,C.dp9,C.dpa,C.doY,C.dp1,C.dox,C.dpf,C.doT,C.doR,C.doP,C.doQ,C.doN,C.doO,C.doB,C.doA,C.doz,C.doL,C.doK,C.doI,C.doJ,C.doH,C.doF,C.doG,C.dpH,C.dpF,C.dpG,C.dpt,C.dpp,C.dpB,C.dpz,C.dpK,C.dpM,C.dJq,C.bCW,C.dIu,C.dIv,C.dIw,C.bCZ,C.dIx,C.dIy,C.dIz,C.bD1,C.cbR,C.cbM,C.cbN,C.cbS,C.dIA,C.dIB,C.dIC,C.bD7,C.bD6,C.bCU,C.bCT,C.bft,C.dIF,C.dBC,C.dBD,C.b4K])
w(A.a_,[C.FW,C.a0H,C.a0I,C.aEP,C.aCs,C.aCt,C.aCu,C.aCw,C.aCr,C.aSl,C.Wy,C.Wx,C.aLj,C.asO])
w(A.cK,[C.bYz,C.dDP,C.dFQ,C.chT,C.bRL,C.bRN,C.bRQ,C.bRS,C.dpP,C.dpQ,C.doD,C.dpD,C.dpC,C.dps,C.dpr,C.dpL,C.dJr,C.cbQ,C.b4L])
v(C.aLA,A.kr)
v(C.LM,A.fg)
w(A.Q,[C.l4,C.aat,C.arZ,C.b8s,C.J2,C.be_,C.Xw,C.I6,C.yh,C.Hb,C.Hc,C.qK,C.vq,C.He,C.jL,C.Ha,C.ahv])})()
A.bF(b.typeUniverse,JSON.parse('{"Tt":{"X":[],"m":[]},"a0H":{"a_":[],"m":[]},"a0I":{"a_":[],"m":[]},"SD":{"X":[],"m":[]},"a8W":{"X":[],"m":[]},"ajl":{"X":[],"m":[]},"aU3":{"a7":["Tt"]},"FW":{"a_":[],"m":[]},"aLA":{"b7":[]},"ahy":{"a7":["SD"]},"I6":{"bw":[]},"aij":{"a7":["a8W"]},"aOM":{"a7":["ajl"]},"aEP":{"a_":[],"m":[]},"BR":{"X":[],"m":[]},"an6":{"a7":["BR"]},"Ob":{"X":[],"m":[]},"aCs":{"a_":[],"m":[]},"aLl":{"a7":["Ob"]},"Oc":{"X":[],"m":[]},"aCt":{"a_":[],"m":[]},"aLo":{"a7":["Oc"]},"I2":{"X":[],"m":[]},"aCu":{"a_":[],"m":[]},"ahp":{"a7":["I2"]},"Wy":{"a_":[],"m":[]},"Wx":{"a_":[],"m":[]},"aCw":{"a_":[],"m":[]},"aCr":{"a_":[],"m":[]},"aSl":{"a_":[],"m":[]},"aLj":{"a_":[],"m":[]},"asO":{"a_":[],"m":[]}}'))
var y={E:"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",d:"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",s:"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ",w:"A lei excepcional ou tempor\xe1ria, embora decorrido o per\xedodo de sua dura\xe7\xe3o ou cessadas as circunst\xe2ncias que a determinaram, aplica-se ao fato praticado durante sua vig\xeancia.",W:"Achar que cessam todos os efeitos: s\xf3 os penais, os civis ficam.",o:"Achar que navio privado brasileiro \xe9 territ\xf3rio em qualquer lugar: s\xf3 em alto-mar.",O:"Aplica-se a lei brasileira, sem preju\xedzo de conven\xe7\xf5es, tratados e regras de direito internacional, ao crime cometido no territ\xf3rio nacional. \xa7 1\xba: para os efeitos penais, consideram-se como extens\xe3o do territ\xf3rio nacional as embarca\xe7\xf5es e aeronaves brasileiras, de natureza p\xfablica, ou a servi\xe7o do governo brasileiro onde quer que se encontrem, bem como as aeronaves e as embarca\xe7\xf5es brasileiras, mercantes ou de propriedade privada, que se achem, respectivamente, no espa\xe7o a\xe9reo correspondente ou em alto-mar. \xa7 2\xba: \xe9 tamb\xe9m aplic\xe1vel a lei brasileira aos crimes praticados a bordo de aeronaves ou embarca\xe7\xf5es estrangeiras de propriedade privada, achando-se aquelas em pouso no territ\xf3rio nacional ou em voo no espa\xe7o a\xe9reo correspondente, e estas em porto ou mar territorial do Brasil.",x:"BT /F1 8 Tf 0.42 0.45 0.50 rg 48 34 Td (Pagina ",I:"Considera-se praticado o crime no momento da a\xe7\xe3o ou omiss\xe3o, ainda que outro seja o momento do resultado.",G:"Crime permanente, como sequestro, se prolonga: enquanto durar a perman\xeancia, o crime est\xe1 sendo praticado.",C:"Lei de emerg\xeancia acaba, mas o fato do tempo dela continua punido.",Q:"Lei nova severa olha para frente, lei nova ben\xe9fica volta para ajudar.",D:"Na omiss\xe3o, o tempo \xe9 o momento em que a pessoa devia agir e n\xe3o agiu.",i:"Ningu\xe9m pode ser punido por fato que lei posterior deixa de considerar crime, cessando em virtude dela a execu\xe7\xe3o e os efeitos penais da senten\xe7a condenat\xf3ria. Par\xe1grafo \xfanico: a lei posterior, que de qualquer modo favorecer o agente, aplica-se aos fatos anteriores, ainda que decididos por senten\xe7a condenat\xf3ria transitada em julgado.",X:"N\xe3o foi poss\xedvel gerar agora. Tente novamente.",U:"N\xe3o h\xe1 crime sem lei anterior que o defina. N\xe3o h\xe1 pena sem pr\xe9via comina\xe7\xe3o legal.",l:"Primeiro a lei, depois o fato, s\xf3 ent\xe3o a puni\xe7\xe3o.",T:"Quem aplica a lei nova ben\xe9fica depois do tr\xe2nsito em julgado \xe9 o ju\xedzo da execu\xe7\xe3o, S\xfamula 611 do STF.",L:"Tempo do crime \xe9 o tempo da conduta, n\xe3o o do resultado.",V:"Teoria do resultado n\xe3o foi a adotada para o tempo do crime.",j:"Territ\xf3rio manda, bandeira p\xfablica acompanha, bandeira privada s\xf3 em alto-mar."}
var x=(function rtii(){var w=A.K
return{U:w("l4"),V:w("vq"),cb:w("q<arZ>"),x:w("q<l4>"),u:w("q<Ha>"),h:w("q<Hb>"),k:w("q<Hc>"),F:w("q<vq>"),B:w("q<He>"),Y:w("q<F>"),I:w("q<j0>"),n:w("q<nS>"),aE:w("q<aQ>"),W:w("q<jL>"),_:w("q<L<+(c,o,A,c,c?,U)>>"),a4:w("q<L<c>>"),o:w("q<V<c,c>>"),t:w("q<V<c,@>>"),l:w("q<qK>"),v:w("q<fk>"),cL:w("q<aat>"),J:w("q<J2>"),d8:w("q<+(V<c,@>,hy)>"),L:w("q<+(c,c)>"),bJ:w("q<+(c,es)>"),bl:w("q<+(L<+(c,o,A,c,c?,U)>,c,c)>"),aR:w("q<+(c,c,c?)>"),i:w("q<+(o,c,c)>"),R:w("q<+(c,o,A,c,c?,U)>"),a:w("q<yh>"),Q:w("q<hy>"),s:w("q<c>"),T:w("q<k3>"),b:w("q<kT>"),c0:w("q<bm>"),p:w("q<m>"),r:w("q<pX>"),C:w("q<ahv>"),bx:w("q<A>"),X:w("q<o>"),m:w("q<c?>"),a5:w("L<l4>"),E:w("L<V<c,@>>"),Z:w("L<hy>"),j:w("L<@>"),P:w("V<c,@>"),f:w("V<@,@>"),e:w("ab<c,c>"),D:w("ab<o,c>"),M:w("ab<V<c,@>,c>"),w:w("d5"),cU:w("Xw"),K:w("Q"),bL:w("+(V<c,@>,hy)"),aY:w("+(c,c)"),c3:w("+(af,c,~()?,A)"),a0:w("oM"),g:w("yh"),A:w("hy"),N:w("c"),bg:w("kT"),cK:w("aZ<v>"),O:w("z<c>"),ar:w("R<vq>"),as:w("R<+(c,c,c?)>"),bI:w("R<hy>"),bR:w("R<c?>"),c:w("e2<hy>"),y:w("e2<c>"),q:w("fl"),cB:w("A"),z:w("@"),S:w("o"),G:w("lt?"),d:w("hy?"),a8:w("Bv?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.aGJ=new A.as(K.Zy,1,B.D,-1)
D.aH7=new A.bq(B.A,O.oj,B.A,O.oj)
D.aHX=new A.aC(96,260,0,1/0)
D.aIc=new A.u(B.aj,null,null,null,null,null,B.af)
D.aJj=new A.u(B.y,null,O.tz,B.K6,null,null,B.k)
D.aJp=new A.u(B.y,null,O.tz,AL.K4,null,null,B.k)
D.aJX=new A.u(B.y,null,O.tz,null,null,null,B.k)
D.n3=new A.F(1,0.6392156862745098,0.9019607843137255,0.20784313725490197,B.q)
D.buH=new A.a4(An.qU,22,D.n3,null,null,null)
D.dfd=new A.C(B.y6,D.buH,null)
D.BZ=new A.cV(B.x,null,null,D.dfd,null)
D.aRp=new A.F(1,0.2,0.16470588235294117,0.07058823529411765,B.q)
D.KU=new A.F(1,0.22745098039215686,0.13333333333333333,0.1568627450980392,B.q)
D.aSi=new A.F(0.1803921568627451,0.47843137254901963,0.07058823529411765,0.12549019607843137,B.q)
D.Yi=new A.F(1,0.30196078431372547,0.48627450980392156,0.058823529411764705,B.q)
D.aUt=new A.F(1,0.16470588235294117,0.22745098039215686,0.07058823529411765,B.q)
D.aUF=new A.F(1,0.08235294117647059,0.3686274509803922,0.4588235294117647,B.q)
D.Zf=new A.F(1,0.24705882352941178,0.3843137254901961,0.07058823529411765,B.q)
D.LE=new A.F(1,0.8,0.12156862745098039,0.23921568627450981,B.q)
D.aW4=new A.F(1,0.22745098039215686,0.11372549019607843,0.11372549019607843,B.q)
D.Zs=new A.F(1,0.1411764705882353,0.18823529411764706,0.07058823529411765,B.q)
D.cgN=w([B.K,AT.Co],x.Y)
D.bYr=new A.aY(B.aR,B.b4,B.Q,D.cgN,AJ.a4G,null)
D.aJr=new A.u(null,null,null,null,null,D.bYr,B.k)
D.b_c=new A.co(D.aJr,B.aH,null,null)
D.b0q=new A.hV(36,null,null,null,B.a0,null)
D.y_=new A.hV(1,null,null,null,B.d4,null)
D.b65=new G.qo(4,null)
D.dWt=new A.t(!0,B.f,null,null,null,null,16,B.an,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ecy=new A.E("C\xf3digo Penal, artigos 1 a 5",null,D.dWt,null,null,null,null,null,null,null,null)
D.DL=new A.aO(1,B.P,D.ecy,null)
D.blo=new C.I6("Entre na sua conta para gerar este m\xe9todo.")
D.uM=new C.I6(y.X)
D.blp=new C.I6("Voc\xea atingiu o limite de gera\xe7\xe3o de hoje. Tente de novo amanh\xe3.")
D.blq=new C.I6("A gera\xe7\xe3o de m\xe9todos \xe9 um recurso Premium.")
D.bnv=new A.af(61792,"MaterialIcons",!1)
D.boF=new A.af(983712,"MaterialIcons",!1)
D.bqh=new A.a4(B.aK,40,B.oE,null,null,null)
D.bmz=new A.af(58673,"MaterialIcons",!1)
D.brr=new A.a4(D.bmz,18,null,null,null,null)
D.bnt=new A.af(61752,"MaterialIcons",!1)
D.bsu=new A.a4(D.bnt,20,B.f,null,null,null)
D.a3x=new A.a4(B.df,19,D.LE,null,null,null)
D.bud=new A.a4(B.bX,20,B1.fZ,null,null,null)
D.p6=new A.a4(Ba.v1,16,null,null,null,null)
D.bpd=new A.a4(B.cS,null,D.n3,null,null,null)
D.by8=new A.fN(null,null,null,null,null,null,null,null,null,null,null,"Artigo ou tema, por exemplo 5 ou tempo",null,A4.mL,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.bpd,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.dvK=new A.Y("Direito Constitucional","Direitos fundamentais, controle de constitucionalidade e poderes")
D.duF=new A.Y("Direito Penal","Teoria do crime, tipicidade, penas e crimes em esp\xe9cie")
D.duM=new A.Y("Direito Administrativo","Atos, licita\xe7\xf5es, improbidade administrativa e agentes p\xfablicos")
D.dta=new A.Y("Direito Processual Penal","Inqu\xe9rito policial, provas, recursos e pris\xe3o")
D.dvw=new A.Y("Direito Civil","Parte geral, obriga\xe7\xf5es, contratos, responsabilidade e fam\xedlia")
D.duE=new A.Y("Direito Processual Civil","Peti\xe7\xe3o inicial, tutela provis\xf3ria, recursos e execu\xe7\xe3o")
D.dzy=new A.Y("Direito Tribut\xe1rio","Sistema tribut\xe1rio, compet\xeancia, imunidades e CTN")
D.dtj=new A.Y("Direito do Trabalho","CLT, jornada, remunera\xe7\xe3o, estabilidade e rescis\xe3o")
D.bZi=w([D.dvK,D.duF,D.duM,D.dta,D.dvw,D.duE,D.dzy,D.dtj],x.L)
D.c3a=w(["O que precisa existir antes do fato?","Crime e pena s\xe3o a mesma exig\xeancia?","Juiz pode criar crime por analogia?","Medida provis\xf3ria pode criar crime?","Qual \xe9 a pegadinha cl\xe1ssica?"],x.s)
D.cgR=w(["Dois princ\xedpios em um artigo: legalidade (s\xf3 lei define crime) e anterioridade (a lei precisa ser anterior ao fato).","Primeira frase protege a conduta: sem lei anterior definindo, n\xe3o h\xe1 crime.","Segunda frase protege a pena: sem comina\xe7\xe3o legal pr\xe9via, n\xe3o h\xe1 pena. N\xe3o basta o crime existir, a pena tamb\xe9m precisa estar prevista antes.","Lei aqui \xe9 lei em sentido estrito, aprovada pelo Congresso. Decreto, portaria e medida provis\xf3ria n\xe3o criam crime nem pena.","Analogia em preju\xedzo do r\xe9u \xe9 proibida. Analogia em favor do r\xe9u \xe9 admitida.","A lei precisa ser certa e clara: tipo penal vago demais fere a legalidade.","Base constitucional: Constitui\xe7\xe3o Federal, art. 5\xba, XXXIX, com a mesma reda\xe7\xe3o.","Exemplo: conduta praticada hoje s\xf3 \xe9 crime se j\xe1 havia lei definindo esse crime antes de hoje. Lei criada amanh\xe3 n\xe3o volta para punir o fato de hoje, salvo se favorecer, que \xe9 o artigo 2."],x.s)
D.c71=w(["Confundir anterioridade com irretroatividade absoluta: lei posterior ben\xe9fica retroage, artigo 2.","Achar que basta existir lei: ela precisa ser anterior e prever a pena.","Trocar crime por pena na segunda frase."],x.s)
D.aDk=new C.Hb(1,"Anterioridade da lei penal (legalidade)",y.U,D.c3a,D.cgR,D.c71,"Sem lei anterior definindo o crime e cominando a pena, ningu\xe9m pode ser punido. \xc9 a trava de seguran\xe7a do Direito Penal contra puni\xe7\xe3o surpresa.",y.l)
D.c3c=w(["O que \xe9 abolitio criminis?","Lei nova mais ben\xe9fica volta no tempo?","E se j\xe1 houve tr\xe2nsito em julgado?","Lei nova mais severa pode retroagir?","Efeitos civis tamb\xe9m cessam?"],x.s)
D.c7I=w(["Caput trata da abolitio criminis: lei posterior deixa de considerar o fato crime. Cessa a execu\xe7\xe3o da pena e os efeitos penais da condena\xe7\xe3o.","Par\xe1grafo \xfanico trata da lei posterior mais ben\xe9fica, novatio legis in mellius: aplica-se aos fatos anteriores, mesmo com senten\xe7a transitada em julgado.","Lei posterior mais severa, novatio legis in pejus, nunca retroage. Vale a lei do tempo do fato, tempus regit actum.","A retroatividade ben\xe9fica alcan\xe7a qualquer favor: pena menor, novo benef\xedcio, causa de extin\xe7\xe3o, mudan\xe7a de regime.","Cessam os efeitos penais, n\xe3o os civis: a obriga\xe7\xe3o de indenizar a v\xedtima permanece.",y.T,"Exemplo: fato era crime com pena de 4 anos. Lei nova reduz para 2 anos ou descriminaliza. A pessoa condenada, mesmo com senten\xe7a definitiva, recebe o benef\xedcio."],x.s)
D.cdV=w(["Dizer que tr\xe2nsito em julgado impede a lei ben\xe9fica: n\xe3o impede, o par\xe1grafo \xfanico diz o contr\xe1rio.","Confundir abolitio criminis (deixa de ser crime) com lei mais ben\xe9fica (continua crime, s\xf3 melhora).",y.W],x.s)
D.aDi=new C.Hb(2,"Lei penal no tempo",y.i,D.c3c,D.c7I,D.cdV,"Lei penal nova s\xf3 volta no tempo para ajudar. Se descriminaliza, apaga os efeitos penais. Se apenas favorece, aplica-se mesmo ap\xf3s o tr\xe2nsito em julgado. Se piora, n\xe3o retroage nunca.",y.Q)
D.cqv=w(["Lei tempor\xe1ria tem prazo marcado?","E a lei excepcional, depende de qu\xea?","Acabou a vig\xeancia, o fato antigo escapa?","Isso fere a retroatividade ben\xe9fica?","Qual exemplo cl\xe1ssico cai em prova?"],x.s)
D.cop=w(["Lei tempor\xe1ria nasce com data para acabar, escrita na pr\xf3pria lei. Lei excepcional nasce para uma situa\xe7\xe3o anormal, como guerra, calamidade ou epidemia, e dura enquanto durar a circunst\xe2ncia.","Regra do artigo: o fato praticado durante a vig\xeancia continua punido mesmo depois que a lei acaba. \xc9 a ultratividade da lei excepcional ou tempor\xe1ria.","Sem essa regra, bastaria esperar a lei caducar para escapar da puni\xe7\xe3o, e a lei perderia a for\xe7a justamente no per\xedodo em que mais precisava valer.","N\xe3o \xe9 exce\xe7\xe3o \xe0 proibi\xe7\xe3o de retroagir para prejudicar: aplica-se a lei do tempo do fato, que \xe9 exatamente a lei excepcional ou tempor\xe1ria vigente na \xe9poca.","Tamb\xe9m n\xe3o \xe9 abolitio criminis do artigo 2: o fim do prazo n\xe3o significa que o Estado deixou de considerar o fato crime, s\xf3 que o per\xedodo especial terminou.","Exemplo: lei tempor\xe1ria pune com mais rigor furtos durante um grande evento. Quem furtou no evento responde por ela mesmo se o julgamento acontecer depois do evento."],x.s)
D.c5h=w(["Achar que, revogada ou expirada a lei tempor\xe1ria, vale a abolitio criminis: n\xe3o vale, o artigo 3 manda aplicar a lei da \xe9poca do fato.","Confundir lei excepcional com lei especial: especial \xe9 a que trata de mat\xe9ria espec\xedfica, excepcional \xe9 a feita para situa\xe7\xe3o anormal.","Dizer que a ultratividade s\xf3 vale para lei tempor\xe1ria: vale para as duas, excepcional e tempor\xe1ria."],x.s)
D.aDm=new C.Hb(3,"Lei excepcional ou tempor\xe1ria",y.w,D.cqv,D.cop,D.c5h,"Lei feita para um per\xedodo ou para uma emerg\xeancia continua valendo para os fatos daquele per\xedodo, mesmo depois de acabar. Quem praticou o fato durante a vig\xeancia n\xe3o escapa esperando o prazo passar.",y.C)
D.c78=w(["Crime se conta pela a\xe7\xe3o ou pelo resultado?","E se a v\xedtima morre dias depois?","Para que serve saber o tempo do crime?","Qual teoria o C\xf3digo adotou?","E no crime permanente, muda?"],x.s)
D.cx8=w(["O C\xf3digo adotou a teoria da atividade: o crime se considera praticado no momento da a\xe7\xe3o ou da omiss\xe3o, n\xe3o no momento do resultado.","Exemplo: disparo feito em dezembro, v\xedtima morre em janeiro. O tempo do crime \xe9 dezembro, quando houve a a\xe7\xe3o.","Saber o tempo do crime define qual lei se aplica, se o agente j\xe1 era maior de idade, se havia lei anterior e a contagem de prazos como a prescri\xe7\xe3o em alguns casos.","Se entre a a\xe7\xe3o e o resultado entrar lei nova mais severa, vale a lei do tempo da a\xe7\xe3o, porque \xe9 esse o tempo do crime. Lei nova ben\xe9fica continua retroagindo pelo artigo 2.",y.D,"Crime permanente, como sequestro, se prolonga no tempo: enquanto durar a perman\xeancia, o crime est\xe1 sendo praticado, e lei nova pode alcan\xe7ar o per\xedodo de vig\xeancia dela."],x.s)
D.c5U=w(["Usar o momento do resultado, teoria do resultado: o C\xf3digo n\xe3o adotou essa teoria para o tempo do crime.","Confundir tempo do crime, artigo 4, com lugar do crime, artigo 6, que usa outra teoria, a da ubiquidade.","Achar que maioridade se conta na morte da v\xedtima: conta no momento da a\xe7\xe3o."],x.s)
D.aDl=new C.Hb(4,"Tempo do crime",y.I,D.c78,D.cx8,D.c5U,"O rel\xf3gio do crime marca a a\xe7\xe3o ou a omiss\xe3o, n\xe3o o resultado. \xc9 esse momento que decide a lei aplic\xe1vel e a idade penal do agente.",y.L)
D.c5X=w(["Crime no Brasil, lei de quem?","Navio brasileiro em alto-mar \xe9 territ\xf3rio?","E navio estrangeiro em porto brasileiro?","Embaixada \xe9 territ\xf3rio do outro pa\xeds?","Tratado internacional pode afastar a lei brasileira?"],x.s)
D.c3K=w(["Regra geral, territorialidade: crime cometido no territ\xf3rio nacional se julga pela lei brasileira, respeitados tratados e regras de direito internacional.","Territ\xf3rio nacional \xe9 solo, subsolo, mar territorial de 12 milhas e espa\xe7o a\xe9reo acima deles. Zona econ\xf4mica exclusiva, al\xe9m das 12 milhas, n\xe3o \xe9 territ\xf3rio para esse fim.","Par\xe1grafo 1\xba, extens\xe3o do territ\xf3rio: embarca\xe7\xe3o e aeronave brasileiras p\xfablicas ou a servi\xe7o do governo s\xe3o territ\xf3rio brasileiro onde quer que estejam.","Par\xe1grafo 1\xba, segunda parte: embarca\xe7\xe3o e aeronave brasileiras mercantes ou privadas tamb\xe9m s\xe3o extens\xe3o, mas s\xf3 em alto-mar ou no espa\xe7o a\xe9reo correspondente. Em porto estrangeiro, vale em regra a lei daquele pa\xeds.","Par\xe1grafo 2\xba, o caminho inverso: crime a bordo de aeronave estrangeira privada em pouso ou voo no Brasil, ou de embarca\xe7\xe3o estrangeira privada em porto ou mar territorial brasileiro, tamb\xe9m cai na lei brasileira.","Embaixada n\xe3o \xe9 territ\xf3rio estrangeiro: \xe9 territ\xf3rio brasileiro com inviolabilidade. O que protege o diplomata \xe9 a imunidade da pessoa, n\xe3o o ch\xe3o da embaixada.","Exemplo: furto dentro de navio mercante brasileiro em alto-mar, lei brasileira. O mesmo furto com o navio atracado em porto estrangeiro, em regra lei do porto."],x.s)
D.cuY=w(["Dizer que embaixada estrangeira \xe9 territ\xf3rio do pa\xeds dela: n\xe3o \xe9, \xe9 inviol\xe1vel, mas continua territ\xf3rio brasileiro.","Achar que navio privado brasileiro \xe9 territ\xf3rio em qualquer lugar: s\xf3 em alto-mar, diferente do navio p\xfablico, que \xe9 extens\xe3o onde estiver.","Confundir mar territorial, 12 milhas, com zona econ\xf4mica exclusiva, que n\xe3o entra como territ\xf3rio penal."],x.s)
D.aDj=new C.Hb(5,"Territorialidade",y.O,D.c5X,D.c3K,D.cuY,"Crime em territ\xf3rio brasileiro, lei brasileira. Navios e aeronaves do governo levam o territ\xf3rio junto para qualquer lugar, os privados brasileiros s\xf3 em alto-mar ou espa\xe7o a\xe9reo correspondente, e os estrangeiros privados caem na lei brasileira quando est\xe3o aqui.",y.j)
D.a4W=w([D.aDk,D.aDi,D.aDm,D.aDl,D.aDj],x.h)
D.dn7=new C.qK("J\xe1 existia lei definindo esse fato como crime antes dele acontecer?","Segue para a pena","Para aqui",null,"N\xc3O H\xc1 CRIME. Sem lei anterior definindo, ningu\xe9m pode ser punido por esse fato. \xc9 a primeira frase do artigo 1\xba.")
D.dn8=new C.qK("Essa lei anterior j\xe1 previa a pena para esse crime?","Pode punir","Para aqui","PODE PUNIR. Lei anterior definiu o crime e j\xe1 cominou a pena. Legalidade cumprida, respeitados os demais requisitos do caso.","N\xc3O H\xc1 PENA. Crime definido sem pena previamente cominada n\xe3o pode ser punido. \xc9 a segunda frase do artigo 1\xba.")
D.cQ7=w([D.dn7,D.dn8],x.l)
D.c47=w(["Achar que basta existir lei: ela precisa ser anterior ao fato e j\xe1 trazer a pena.","Decreto, portaria e medida provis\xf3ria n\xe3o criam crime: lei aqui \xe9 lei do Congresso.","Analogia para punir \xe9 proibida: s\xf3 vale para favorecer a pessoa."],x.s)
D.aDs=new C.vq(1,"Anterioridade da lei penal (legalidade)",D.cQ7,"Conduta praticada hoje s\xf3 vira crime por lei de amanh\xe3: na primeira pergunta a resposta \xe9 N\xc3O, o fluxo para e n\xe3o h\xe1 crime para quem agiu hoje. A lei nova s\xf3 alcan\xe7a fatos de amanh\xe3 em diante, salvo se favorecer, que \xe9 o artigo 2\xba.",D.c47,y.l)
D.dng=new C.qK("A lei nova deixou de considerar o fato crime?","Abolitio criminis","Segue","ABOLITIO CRIMINIS. Ningu\xe9m pode ser punido, cessam a execu\xe7\xe3o e os efeitos penais da condena\xe7\xe3o. Os efeitos civis, como indenizar a v\xedtima, continuam.",null)
D.dnd=new C.qK("A lei nova, de qualquer modo, favorece o agente?","Retroage","N\xe3o retroage","LEI BEN\xc9FICA RETROAGE. Aplica-se aos fatos anteriores, ainda que j\xe1 decididos por senten\xe7a transitada em julgado. Quem aplica depois do tr\xe2nsito \xe9 o ju\xedzo da execu\xe7\xe3o, S\xfamula 611 do STF.","LEI SEVERA N\xc3O RETROAGE. Vale a lei do tempo do fato. A lei nova mais dura s\xf3 alcan\xe7a fatos praticados depois dela.")
D.ccs=w([D.dng,D.dnd],x.l)
D.cCO=w(["Senten\xe7a definitiva n\xe3o impede a lei ben\xe9fica: o par\xe1grafo \xfanico manda aplicar.","Na abolitio cessam s\xf3 os efeitos penais, os civis permanecem.","N\xe3o confundir abolitio criminis, deixa de ser crime, com lei ben\xe9fica, continua crime s\xf3 melhora."],x.s)
D.aDt=new C.vq(2,"Lei penal no tempo",D.ccs,"Condenado a 4 anos com senten\xe7a definitiva, lei nova reduz a pena para 2 anos: primeira pergunta N\xc3O, segunda SIM, o benef\xedcio volta e alcan\xe7a o condenado. Se a lei nova descriminalizasse, parava j\xe1 na primeira pergunta.",D.cCO,y.Q)
D.dnc=new C.qK("O fato foi praticado durante a vig\xeancia dessa lei?","Segue","Regra geral",null,"FORA DO ARTIGO 3\xba. Fato fora do per\xedodo especial segue a regra geral dos artigos 1\xba e 2\xba, lei do tempo do fato e benef\xedcio retroagindo.")
D.dnf=new C.qK("O per\xedodo acabou ou a circunst\xe2ncia excepcional cessou?","Ultratividade","Vig\xeancia normal","ULTRATIVIDADE. Mesmo com o per\xedodo decorrido ou a circunst\xe2ncia cessada, a lei excepcional ou tempor\xe1ria continua se aplicando ao fato do tempo dela. Esperar o prazo passar n\xe3o apaga a puni\xe7\xe3o.","APLICA\xc7\xc3O NORMAL. A lei especial ainda est\xe1 vigente, ent\xe3o ela se aplica ao fato como qualquer lei em vigor.")
D.cqU=w([D.dnc,D.dnf],x.l)
D.cfC=w(["Fim da lei tempor\xe1ria n\xe3o \xe9 abolitio criminis: o artigo 3\xba manda o contr\xe1rio.","Lei tempor\xe1ria tem prazo na pr\xf3pria lei, excepcional dura enquanto durar a situa\xe7\xe3o anormal.","N\xe3o confundir lei excepcional, situa\xe7\xe3o anormal, com lei especial, mat\xe9ria espec\xedfica."],x.s)
D.aDw=new C.vq(3,"Lei excepcional ou tempor\xe1ria",D.cqU,"Lei tempor\xe1ria pune com mais rigor furtos durante um grande evento. Furto no evento, processo terminando meses depois: primeira SIM, segunda SIM, vale a lei do evento pela ultratividade.",D.cfC,y.C)
D.dnb=new C.qK("O resultado aconteceu em momento diferente da a\xe7\xe3o ou omiss\xe3o?","Vale a conduta","Mesmo momento",null,"TEMPO \xdaNICO. A\xe7\xe3o e resultado no mesmo momento, esse \xe9 o tempo do crime, sem conflito para resolver.")
D.dne=new C.qK("\xc9 crime permanente, que se prolonga no tempo, como sequestro?","Enquanto durar","Momento da conduta","ENQUANTO DURAR A PERMAN\xcaNCIA o crime est\xe1 sendo praticado. Lei nova durante a perman\xeancia pode se aplicar, porque a conduta continua.","TEMPO DA A\xc7\xc3O OU OMISS\xc3O. Teoria da atividade: vale o momento da conduta, ainda que o resultado venha depois. Lei aplic\xe1vel e maioridade se contam na conduta.")
D.cyB=w([D.dnb,D.dne],x.l)
D.cBe=w([y.V,"Artigo 4\xba \xe9 tempo, teoria da atividade. Artigo 6\xba \xe9 lugar, teoria da ubiquidade.","Na omiss\xe3o, o tempo \xe9 quando a pessoa devia agir e n\xe3o agiu."],x.s)
D.aDu=new C.vq(4,"Tempo do crime",D.cyB,"Disparo em dezembro, morte em janeiro: resultado em momento diferente, n\xe3o \xe9 permanente, tempo do crime \xe9 dezembro. Lei nova mais severa de janeiro n\xe3o alcan\xe7a o disparo, e a idade penal se conta em dezembro.",D.cBe,y.L)
D.dn6=new C.qK("Foi no territ\xf3rio nacional, solo, subsolo, mar territorial de 12 milhas ou espa\xe7o a\xe9reo?","Lei brasileira","Segue","LEI BRASILEIRA, caput do artigo 5\xba, sem preju\xedzo de conven\xe7\xf5es, tratados e regras de direito internacional.",null)
D.dna=new C.qK("Foi a bordo de embarca\xe7\xe3o ou aeronave brasileira p\xfablica ou a servi\xe7o do governo?","Extens\xe3o do territ\xf3rio","Segue","LEI BRASILEIRA, \xa7 1\xba. Embarca\xe7\xe3o e aeronave p\xfablicas ou a servi\xe7o do governo s\xe3o extens\xe3o do territ\xf3rio nacional onde quer que se encontrem.",null)
D.dn9=new C.qK("Foi a bordo de embarca\xe7\xe3o ou aeronave brasileira mercante ou privada em alto-mar ou no espa\xe7o a\xe9reo correspondente?","Extens\xe3o do territ\xf3rio","Segue","LEI BRASILEIRA, \xa7 1\xba. A privada brasileira s\xf3 \xe9 extens\xe3o do territ\xf3rio em alto-mar ou no espa\xe7o a\xe9reo correspondente.",null)
D.dnh=new C.qK("Foi a bordo de aeronave ou embarca\xe7\xe3o estrangeira privada em pouso, voo, porto ou mar territorial do Brasil?","Lei brasileira","Fora do artigo 5\xba","LEI BRASILEIRA, \xa7 2\xba. Estrangeira privada que est\xe1 aqui dentro fica sujeita \xe0 lei brasileira.","FORA DO ARTIGO 5\xba. Em regra vale a lei do lugar do crime, e a lei brasileira s\xf3 entra se for caso de extraterritorialidade do artigo 7\xba.")
D.cv9=w([D.dn6,D.dna,D.dn9,D.dnh],x.l)
D.cHS=w(["Embaixada estrangeira n\xe3o \xe9 territ\xf3rio do outro pa\xeds: \xe9 brasileiro inviol\xe1vel, quem protege \xe9 a imunidade da pessoa.","Navio privado brasileiro n\xe3o \xe9 territ\xf3rio em qualquer lugar: s\xf3 em alto-mar. O p\xfablico \xe9 onde estiver.","Mar territorial \xe9 12 milhas: zona econ\xf4mica exclusiva n\xe3o \xe9 territ\xf3rio penal."],x.s)
D.aDv=new C.vq(5,"Territorialidade",D.cv9,"Furto em navio mercante brasileiro em alto-mar: N\xc3O, N\xc3O, SIM, lei brasileira pelo \xa7 1\xba. O mesmo furto com o navio atracado em porto estrangeiro: N\xc3O em tudo, fora do artigo 5\xba. Furto em navio estrangeiro privado em porto brasileiro: SIM na \xfaltima, \xa7 2\xba.",D.cHS,y.j)
D.Pf=w([D.aDs,D.aDt,D.aDw,D.aDu,D.aDv],x.F)
D.ciZ=w(["O que precisa existir antes do fato?","Crime e pena s\xe3o exig\xeancias separadas?","Decreto ou medida provis\xf3ria pode criar crime?","Juiz pode punir por analogia?"],x.s)
D.cgS=w(["Legalidade: s\xf3 lei em sentido estrito, aprovada pelo Congresso, define crime e comina pena. Decreto, portaria e medida provis\xf3ria n\xe3o criam crime.","Anterioridade: essa lei precisa existir antes do fato. Lei criada depois n\xe3o volta para punir fato antigo, salvo se favorecer, que \xe9 o artigo 2.","S\xe3o duas prote\xe7\xf5es: sem lei anterior definindo, n\xe3o h\xe1 crime. Sem pena previamente cominada, n\xe3o h\xe1 pena.","Analogia em preju\xedzo da pessoa \xe9 proibida. Analogia em favor dela \xe9 admitida. A lei tamb\xe9m precisa ser clara, tipo penal vago demais fere a legalidade.","A Constitui\xe7\xe3o repete a regra no art. 5\xba, XXXIX."],x.s)
D.cgP=w(["Explique sem olhar por que crime e pena aparecem em frases separadas.","Diga um exemplo de conduta de hoje e lei criada amanh\xe3.","Responda de cabe\xe7a: medida provis\xf3ria cria crime? Por qu\xea?"],x.s)
D.cAi=w([y.l,"Anterior vale para o crime e pr\xe9via vale para a pena.","Analogia s\xf3 para favorecer, nunca para punir."],x.s)
D.cgi=w(["Achar que basta existir lei: ela precisa ser anterior e j\xe1 trazer a pena.","Confundir anterioridade com proibi\xe7\xe3o absoluta de retroagir: lei ben\xe9fica retroage pelo artigo 2.","Trocar crime por pena na segunda frase."],x.s)
D.aDC=new C.He(1,"Anterioridade da lei penal (legalidade)",y.U,"Olhe as duas frases antes de decorar: a primeira fala de crime, a segunda fala de pena. A palavra que manda nas duas \xe9 anterior, ou pr\xe9via. O artigo inteiro \xe9 uma trava contra puni\xe7\xe3o surpresa.",D.ciZ,D.cgS,D.cgP,D.cAi,D.cgi,y.l)
D.c0h=w(["O que acontece quando a lei nova deixa de considerar o fato crime?","Lei nova mais ben\xe9fica alcan\xe7a fato antigo?","Senten\xe7a definitiva impede o benef\xedcio?","Lei nova mais severa pode retroagir?"],x.s)
D.cm7=w(["Caput, abolitio criminis: a lei posterior deixa de considerar o fato crime. Cessa a execu\xe7\xe3o da pena e os efeitos penais da condena\xe7\xe3o.","Os efeitos civis continuam: a obriga\xe7\xe3o de indenizar a v\xedtima n\xe3o some com a descriminaliza\xe7\xe3o.","Par\xe1grafo \xfanico, lei ben\xe9fica: qualquer favor da lei posterior se aplica aos fatos anteriores, mesmo com senten\xe7a transitada em julgado.","Quem aplica o benef\xedcio depois do tr\xe2nsito em julgado \xe9 o ju\xedzo da execu\xe7\xe3o, S\xfamula 611 do STF.","Lei posterior mais severa nunca retroage. Para ela vale a lei do tempo do fato."],x.s)
D.cEd=w(["Diferencie abolitio criminis de lei apenas mais ben\xe9fica.","Explique por que a senten\xe7a definitiva n\xe3o trava o benef\xedcio.","Diga o que cessa e o que continua na descriminaliza\xe7\xe3o."],x.s)
D.c01=w(["Descriminalizou, efeitos penais cessam.","Favoreceu, retroage mesmo ap\xf3s o tr\xe2nsito em julgado.","Piorou, n\xe3o retroage nunca."],x.s)
D.cq9=w(["Dizer que o tr\xe2nsito em julgado impede a lei ben\xe9fica: o par\xe1grafo \xfanico diz o contr\xe1rio.",y.W,"Confundir abolitio com lei ben\xe9fica: numa deixa de ser crime, na outra continua crime e s\xf3 melhora."],x.s)
D.aDF=new C.He(2,"Lei penal no tempo",y.i,"Separe caput e par\xe1grafo \xfanico. O caput apaga o crime, o par\xe1grafo \xfanico melhora a situa\xe7\xe3o de quem j\xe1 praticou o fato. Nos dois casos a lei nova volta no tempo para ajudar.",D.c0h,D.cm7,D.cEd,D.c01,D.cq9,y.Q)
D.cGq=w(["Lei tempor\xe1ria nasce com prazo marcado?","Lei excepcional dura enquanto durar o qu\xea?","Acabou a vig\xeancia, quem praticou o fato escapa?","O fim do prazo \xe9 abolitio criminis?"],x.s)
D.cb4=w(["Lei tempor\xe1ria nasce com data para acabar escrita nela. Lei excepcional nasce para situa\xe7\xe3o anormal, como guerra, calamidade ou epidemia.","Ultratividade: o fato praticado durante a vig\xeancia continua punido mesmo depois que o per\xedodo acaba ou a circunst\xe2ncia cessa.","Sem isso, bastaria esperar a lei caducar para escapar, e ela perderia a for\xe7a justamente quando mais precisava valer.","N\xe3o fere a regra do artigo 2: aplica-se a lei do tempo do fato, e o fim do prazo n\xe3o significa que o Estado deixou de considerar o fato crime."],x.s)
D.c6t=w(["Explique a diferen\xe7a entre lei tempor\xe1ria e lei excepcional com um exemplo de cada.","Diga por que esperar o prazo passar n\xe3o apaga a puni\xe7\xe3o.","Responda de cabe\xe7a: fim da lei tempor\xe1ria \xe9 abolitio? Por qu\xea?"],x.s)
D.cse=w(["Tempor\xe1ria, prazo na lei. Excepcional, circunst\xe2ncia anormal.","Fato durante a vig\xeancia continua punido depois do fim.","Ultratividade vale para as duas."],x.s)
D.c0a=w(["Achar que expirada a lei tempor\xe1ria vale a abolitio criminis: o artigo 3 manda o contr\xe1rio.","Confundir lei excepcional, situa\xe7\xe3o anormal, com lei especial, mat\xe9ria espec\xedfica.","Dizer que a ultratividade s\xf3 vale para a tempor\xe1ria: vale para as duas."],x.s)
D.aDG=new C.He(3,"Lei excepcional ou tempor\xe1ria",y.w,"Repare no embora do texto: mesmo depois de acabar, a lei especial continua valendo para o fato do tempo dela. Tempor\xe1ria tem prazo, excepcional depende da circunst\xe2ncia anormal.",D.cGq,D.cb4,D.c6t,D.cse,D.c0a,y.C)
D.caf=w(["O crime se conta pela conduta ou pelo resultado?","E se a v\xedtima morre dias depois do disparo?","Para que serve saber o tempo do crime?","Crime permanente muda a resposta?"],x.s)
D.cjd=w(["Teoria da atividade: considera-se praticado o crime no momento da a\xe7\xe3o ou da omiss\xe3o, ainda que outro seja o momento do resultado.","Exemplo: disparo em dezembro e morte em janeiro. O tempo do crime \xe9 dezembro.","Esse momento decide a lei aplic\xe1vel e a maioridade penal. Lei nova mais severa entre a a\xe7\xe3o e o resultado n\xe3o alcan\xe7a a conduta.",y.D,y.G],x.s)
D.crV=w(["Explique o exemplo do disparo e da morte em meses diferentes.","Diga duas coisas que o tempo do crime decide.","Diferencie tempo do crime, artigo 4, de lugar do crime, artigo 6."],x.s)
D.cGP=w(["Conduta manda no rel\xf3gio, resultado n\xe3o.","Maioridade e lei aplic\xe1vel se contam na a\xe7\xe3o ou omiss\xe3o.","Permanente dura enquanto durar a perman\xeancia."],x.s)
D.cO6=w(["Usar o momento do resultado: essa teoria n\xe3o foi a adotada para o tempo do crime.","Confundir artigo 4, tempo e atividade, com artigo 6, lugar e ubiquidade.","Contar a maioridade na morte da v\xedtima: conta na conduta."],x.s)
D.aDE=new C.He(4,"Tempo do crime",y.I,"O artigo escolhe um rel\xf3gio s\xf3: o momento da a\xe7\xe3o ou da omiss\xe3o. O resultado pode vir depois e n\xe3o muda esse rel\xf3gio. Guarde o nome da teoria, atividade.",D.caf,D.cjd,D.crV,D.cGP,D.cO6,y.L)
D.ciy=w(["Crime no Brasil se julga pela lei de quem?","Navio brasileiro p\xfablico \xe9 territ\xf3rio onde estiver?","E o navio brasileiro privado em porto estrangeiro?","Navio estrangeiro privado em porto brasileiro cai em qual lei?"],x.s)
D.cvk=w(["Regra geral, territorialidade: crime no territ\xf3rio nacional, solo, subsolo, mar territorial de 12 milhas e espa\xe7o a\xe9reo, se julga pela lei brasileira, respeitados tratados internacionais.","Par\xe1grafo 1\xba: embarca\xe7\xe3o e aeronave brasileiras p\xfablicas ou a servi\xe7o do governo s\xe3o extens\xe3o do territ\xf3rio onde quer que estejam.","Par\xe1grafo 1\xba, segunda parte: as brasileiras mercantes ou privadas s\xf3 s\xe3o extens\xe3o em alto-mar ou no espa\xe7o a\xe9reo correspondente. Em porto estrangeiro vale, em regra, a lei daquele pa\xeds.","Par\xe1grafo 2\xba: crime a bordo de aeronave estrangeira privada em pouso ou voo no Brasil, ou de embarca\xe7\xe3o estrangeira privada em porto ou mar territorial brasileiro, tamb\xe9m cai na lei brasileira.","Embaixada n\xe3o \xe9 territ\xf3rio estrangeiro: \xe9 territ\xf3rio brasileiro inviol\xe1vel, e quem protege o diplomata \xe9 a imunidade da pessoa."],x.s)
D.cbX=w(["Explique os tr\xeas blocos do artigo sem olhar.","Compare navio p\xfablico brasileiro e navio privado brasileiro em alto-mar e em porto estrangeiro.","Diga por que embaixada n\xe3o \xe9 territ\xf3rio do outro pa\xeds."],x.s)
D.cJT=w(["Territ\xf3rio nacional, lei brasileira.","Bandeira p\xfablica acompanha sempre, privada s\xf3 em alto-mar.","Estrangeiro privado aqui dentro, lei brasileira."],x.s)
D.c5H=w(["Dizer que embaixada estrangeira \xe9 territ\xf3rio do pa\xeds dela: \xe9 brasileiro inviol\xe1vel.",y.o,"Confundir mar territorial de 12 milhas com zona econ\xf4mica exclusiva, que n\xe3o \xe9 territ\xf3rio penal."],x.s)
D.aDD=new C.He(5,"Territorialidade",y.O,"Leia em tr\xeas blocos: caput, crime no territ\xf3rio nacional. Par\xe1grafo 1\xba, navio e aeronave brasileiros como extens\xe3o. Par\xe1grafo 2\xba, estrangeiro privado que est\xe1 aqui dentro.",D.ciy,D.cvk,D.cbX,D.cJT,D.c5H,y.j)
D.Pz=w([D.aDC,D.aDF,D.aDG,D.aDE,D.aDD],x.B)
D.bYY=new C.jL("Frase do artigo","N\xe3o h\xe1 crime sem lei anterior que o defina.","N\xe3o h\xe1 pena sem pr\xe9via comina\xe7\xe3o legal.")
D.bZ0=new C.jL("O que a lei precisa fazer antes","Definir a conduta como crime.","Prever a pena daquele crime.")
D.bYR=new C.jL("Se faltar","N\xe3o h\xe1 crime para punir.","N\xe3o h\xe1 pena para aplicar.")
D.bZ3=new C.jL("Nome da prote\xe7\xe3o","Legalidade e anterioridade da conduta.","Legalidade e anterioridade da san\xe7\xe3o.")
D.bYP=new C.jL("Quem pode criar","S\xf3 lei do Congresso, nunca decreto, portaria ou medida provis\xf3ria.","S\xf3 lei do Congresso, com a pena cominada antes do fato.")
D.c6d=w([D.bYY,D.bZ0,D.bYR,D.bZ3,D.bYP],x.W)
D.cN2=w(["Achar que basta existir lei: precisa ser anterior e trazer a pena.","Trocar crime por pena na segunda frase.","Esquecer que lei ben\xe9fica posterior retroage pelo artigo 2."],x.s)
D.aDe=new C.Ha(1,"Anterioridade da lei penal (legalidade)",y.U,"Crime","Pena",D.c6d,"As duas frases s\xe3o duas travas: a primeira impede inventar crime depois do fato, a segunda impede inventar ou agravar pena sem previs\xe3o anterior. Analogia s\xf3 vale para favorecer.",D.cN2,y.l)
D.bYM=new C.jL("O que a lei nova faz","Deixa de considerar o fato crime.","Mant\xe9m o crime, mas favorece de qualquer modo.")
D.bZ2=new C.jL("Efeito na pena","Cessa a execu\xe7\xe3o da pena.","Melhora a situa\xe7\xe3o, como pena menor ou novo benef\xedcio.")
D.bYK=new C.jL("Efeitos da condena\xe7\xe3o","Cessam os efeitos penais, os civis continuam.","Aplica-se ao fato anterior, mesmo ap\xf3s o tr\xe2nsito em julgado.")
D.bYI=new C.jL("Onde est\xe1 no artigo","Caput.","Par\xe1grafo \xfanico.")
D.bYO=new C.jL("E a lei severa","N\xe3o \xe9 abolitio, porque n\xe3o descriminaliza.","N\xe3o retroage nunca, vale a lei do tempo do fato.")
D.cfo=w([D.bYM,D.bZ2,D.bYK,D.bYI,D.bYO],x.W)
D.cPR=w(["Senten\xe7a definitiva n\xe3o impede a lei ben\xe9fica.","Na abolitio s\xf3 cessam os efeitos penais, os civis ficam.","N\xe3o confundir deixar de ser crime com continuar crime e s\xf3 melhorar."],x.s)
D.aDd=new C.Ha(2,"Lei penal no tempo",y.i,"Abolitio criminis","Lei ben\xe9fica",D.cfo,"Descriminalizar apaga os efeitos penais. Favorecer volta no tempo e alcan\xe7a at\xe9 senten\xe7a definitiva. Piorar n\xe3o volta nunca.",D.cPR,y.Q)
D.bYX=new C.jL("Como nasce","Com prazo de dura\xe7\xe3o marcado na pr\xf3pria lei.","Para uma situa\xe7\xe3o anormal, como guerra, calamidade ou epidemia.")
D.bYU=new C.jL("Quando acaba","Na data prevista.","Quando cessam as circunst\xe2ncias que a determinaram.")
D.bYJ=new C.jL("Fato durante a vig\xeancia","Continua punido depois do prazo, pela ultratividade.","Continua punido depois da emerg\xeancia, pela ultratividade.")
D.bYW=new C.jL("Fim da lei \xe9 abolitio","N\xe3o, o artigo 3 manda aplicar a lei do tempo do fato.","N\xe3o, pelo mesmo motivo.")
D.bYQ=new C.jL("N\xe3o confundir com","Lei comum sem prazo.","Lei especial, que trata de mat\xe9ria espec\xedfica.")
D.cku=w([D.bYX,D.bYU,D.bYJ,D.bYW,D.bYQ],x.W)
D.cLG=w(["Fim da lei tempor\xe1ria n\xe3o \xe9 abolitio criminis.","Excepcional \xe9 situa\xe7\xe3o anormal, especial \xe9 mat\xe9ria espec\xedfica.","Ultratividade vale para as duas, n\xe3o s\xf3 para a tempor\xe1ria."],x.s)
D.aDg=new C.Ha(3,"Lei excepcional ou tempor\xe1ria",y.w,"Lei tempor\xe1ria","Lei excepcional",D.cku,"Muda o motivo de nascer e de acabar, mas o efeito \xe9 igual: quem praticou o fato durante a vig\xeancia responde por aquela lei mesmo depois do fim.",D.cLG,y.C)
D.bYZ=new C.jL("\xc9 o tempo do crime","Sim, teoria da atividade.","N\xe3o, ainda que aconte\xe7a em outro momento.")
D.bYL=new C.jL("Exemplo do disparo","Disparo em dezembro marca o tempo do crime.","Morte em janeiro n\xe3o muda o tempo do crime.")
D.bYN=new C.jL("Lei aplic\xe1vel","A do momento da conduta, se a nova for mais severa.","Lei nova severa do resultado n\xe3o alcan\xe7a a conduta.")
D.bYV=new C.jL("Maioridade penal","Conta no momento da conduta.","N\xe3o conta no momento do resultado.")
D.bYT=new C.jL("Crime permanente","A conduta se prolonga enquanto durar a perman\xeancia.","O resultado acompanha a perman\xeancia, sem virar o rel\xf3gio da regra geral.")
D.c0y=w([D.bYZ,D.bYL,D.bYN,D.bYV,D.bYT],x.W)
D.c7k=w([y.V,"Artigo 4 \xe9 tempo e atividade, artigo 6 \xe9 lugar e ubiquidade.","Na omiss\xe3o, o tempo \xe9 quando devia agir e n\xe3o agiu."],x.s)
D.aDh=new C.Ha(4,"Tempo do crime",y.I,"A\xe7\xe3o ou omiss\xe3o","Resultado",D.c0y,"O rel\xf3gio do artigo 4 marca a conduta. Resultado posterior importa para consuma\xe7\xe3o e prova, mas n\xe3o desloca o tempo do crime. Lugar do crime \xe9 outro artigo, o 6, com a teoria da ubiquidade.",D.c7k,y.L)
D.bYS=new C.jL("\xc9 extens\xe3o do territ\xf3rio","Onde quer que se encontre.","S\xf3 em alto-mar ou no espa\xe7o a\xe9reo correspondente.")
D.bYH=new C.jL("Em porto estrangeiro","Continua extens\xe3o do territ\xf3rio brasileiro.","Em regra vale a lei daquele pa\xeds.")
D.bZ_=new C.jL("Em alto-mar","Lei brasileira.","Lei brasileira.")
D.bYG=new C.jL("A servi\xe7o do governo","Entra na regra da p\xfablica, extens\xe3o onde estiver.","Se for mercante ou privada sem servi\xe7o do governo, vale a regra limitada.")
D.bZ1=new C.jL("E a estrangeira privada aqui","N\xe3o \xe9 este lado da tabela: pelo \xa7 2\xba, em pouso, voo, porto ou mar territorial do Brasil, cai na lei brasileira.","Mesma regra do \xa7 2\xba para a estrangeira privada que est\xe1 aqui dentro.")
D.cOg=w([D.bYS,D.bYH,D.bZ_,D.bYG,D.bZ1],x.W)
D.cN6=w(["Embaixada estrangeira \xe9 territ\xf3rio brasileiro inviol\xe1vel, n\xe3o territ\xf3rio do outro pa\xeds.","Navio privado brasileiro n\xe3o \xe9 territ\xf3rio em qualquer lugar, s\xf3 em alto-mar.","Mar territorial de 12 milhas n\xe3o se confunde com zona econ\xf4mica exclusiva."],x.s)
D.aDf=new C.Ha(5,"Territorialidade",y.O,"Brasileira p\xfablica","Brasileira privada",D.cOg,"Territ\xf3rio nacional manda pela lei brasileira. A bandeira p\xfablica leva o territ\xf3rio junto para qualquer lugar, a privada brasileira s\xf3 em alto-mar, e a estrangeira privada que est\xe1 aqui dentro tamb\xe9m cai na lei brasileira pelo par\xe1grafo 2\xba.",D.cN6,y.j)
D.PI=w([D.aDe,D.aDd,D.aDg,D.aDh,D.aDf],x.u)
D.csP=w([],x.x)
D.FH=w([],x.a)
D.abH=w([],x.Q)
D.abG=w([],x.b)
D.aKZ=new A.bv(0,B.ap,B.YT,B.il,18)
D.Qn=w([D.aKZ],A.K("q<bv>"))
D.c_k=w(["Trava comum: achar que basta existir lei. N\xe3o basta, a lei precisa ser anterior ao fato e j\xe1 trazer a pena prevista.","Trava comum: confundir crime com pena. S\xe3o duas exig\xeancias separadas, uma em cada frase do artigo.","Trava comum: pensar que decreto, portaria ou medida provis\xf3ria criam crime. N\xe3o criam, lei aqui \xe9 lei aprovada pelo Congresso.","Trava comum: analogia. Usar lei parecida para punir \xe9 proibido. Analogia s\xf3 vale para favorecer a pessoa."],x.s)
D.chh=w(["Explique, sem olhar, por que a lei precisa vir antes do fato.","Qual \xe9 a diferen\xe7a entre a primeira e a segunda frase do artigo?","Por que medida provis\xf3ria n\xe3o pode criar crime?","Quando a analogia \xe9 permitida no Direito Penal?"],x.s)
D.c3R=w(["Dizer que a lei posterior nunca alcan\xe7a fato antigo: alcan\xe7a se favorecer, artigo 2.","Trocar crime por pena na segunda frase.","Achar que lei vaga e confusa serve: a lei precisa ser certa e clara."],x.s)
D.aDn=new C.Hc(1,"Anterioridade da lei penal (legalidade)",y.U,"Ningu\xe9m pode ser punido por uma regra que ainda n\xe3o existia. Antes de a pessoa fazer qualquer coisa, j\xe1 precisa existir uma lei dizendo duas coisas: aquilo \xe9 crime e a pena \xe9 esta. Sem aviso anterior, n\xe3o h\xe1 puni\xe7\xe3o.","\xc9 como o jogo que s\xf3 pode punir a falta que j\xe1 estava na regra antes da partida come\xe7ar. O juiz n\xe3o pode inventar uma falta nova no meio do jogo e expulsar o jogador por ela.","Hoje uma conduta n\xe3o \xe9 crime. Amanh\xe3 o Congresso cria uma lei tornando essa conduta crime. Quem fez a conduta hoje n\xe3o responde por ela, porque quando fez n\xe3o havia lei. A lei nova s\xf3 vale para fatos de amanh\xe3 em diante, salvo se favorecer, que \xe9 o artigo 2.",D.c_k,D.chh,D.c3R,y.l)
D.cjz=w(["Trava comum: confundir abolitio criminis com lei mais ben\xe9fica. Na abolitio, deixa de ser crime. Na lei ben\xe9fica, continua crime, s\xf3 melhora a situa\xe7\xe3o.","Trava comum: achar que tr\xe2nsito em julgado trava tudo. N\xe3o trava, o par\xe1grafo \xfanico manda aplicar a lei ben\xe9fica mesmo assim.","Trava comum: pensar que cessam todos os efeitos. Cessam os penais, a obriga\xe7\xe3o de indenizar a v\xedtima continua.",y.T],x.s)
D.c3k=w(["Explique a diferen\xe7a entre abolitio criminis e lei mais ben\xe9fica.","Por que a lei severa nova n\xe3o volta no tempo?","O que acontece com a indeniza\xe7\xe3o \xe0 v\xedtima quando o crime \xe9 abolido?","Quem aplica o benef\xedcio depois do tr\xe2nsito em julgado?"],x.s)
D.c1l=w(["Dizer que senten\xe7a definitiva impede a lei ben\xe9fica: n\xe3o impede.","Achar que cessam os efeitos civis junto com os penais: s\xf3 os penais cessam.","Confundir lei ben\xe9fica com abolitio criminis."],x.s)
D.aDo=new C.Hc(2,"Lei penal no tempo",y.i,"Se a lei nova ajuda a pessoa, ela volta no tempo e ajuda quem j\xe1 fez o fato, mesmo quem j\xe1 foi condenado de forma definitiva. Se a lei nova piora, ela s\xf3 vale para o futuro. E se a lei nova diz que aquilo nem crime \xe9 mais, a puni\xe7\xe3o acaba.","\xc9 como a promo\xe7\xe3o da loja que vale tamb\xe9m para quem comprou ontem, mas o aumento de pre\xe7o de hoje n\xe3o pode ser cobrado de quem comprou ontem. Benef\xedcio volta, preju\xedzo n\xe3o.","Uma pessoa foi condenada a 4 anos e a senten\xe7a j\xe1 transitou em julgado. Depois, uma lei nova reduz a pena desse crime para 2 anos. Ela recebe o benef\xedcio mesmo assim. Se a lei nova descriminalizar a conduta, a execu\xe7\xe3o da pena e os efeitos penais cessam.",D.cjz,D.c3k,D.c1l,y.Q)
D.ccq=w(["Trava comum: lei tempor\xe1ria tem prazo marcado na pr\xf3pria lei. Lei excepcional dura enquanto durar a situa\xe7\xe3o anormal.","Trava comum: achar que o fim da lei \xe9 abolitio criminis. N\xe3o \xe9, o Estado n\xe3o deixou de considerar o fato crime, s\xf3 o per\xedodo especial terminou.","Trava comum: pensar que isso fere a proibi\xe7\xe3o de retroagir para prejudicar. N\xe3o fere, aplica-se a lei do tempo do fato.","O nome t\xe9cnico \xe9 ultratividade: a lei continua produzindo efeito depois de acabar, para os fatos do tempo dela."],x.s)
D.ciR=w(["Qual \xe9 a diferen\xe7a entre lei tempor\xe1ria e lei excepcional?","Por que o fim do prazo n\xe3o apaga a puni\xe7\xe3o?","Isso \xe9 exce\xe7\xe3o ao artigo 2? Explique.","D\xea um exemplo seu de lei tempor\xe1ria."],x.s)
D.c8J=w(["Aplicar abolitio criminis quando a lei tempor\xe1ria expira: o artigo 3 manda o contr\xe1rio.","Confundir lei excepcional com lei especial: especial trata de mat\xe9ria espec\xedfica, excepcional nasce de situa\xe7\xe3o anormal.","Dizer que a ultratividade s\xf3 vale para lei tempor\xe1ria: vale para as duas."],x.s)
D.aDq=new C.Hc(3,"Lei excepcional ou tempor\xe1ria",y.w,"Lei feita para um per\xedodo curto ou para uma emerg\xeancia continua valendo para quem praticou o fato naquele per\xedodo, mesmo depois que ela acaba. Ningu\xe9m escapa s\xf3 esperando o prazo passar.","\xc9 como a regra especial do campeonato: quem fez a falta durante o torneio responde pela regra do torneio, mesmo se o julgamento acontecer depois que o campeonato terminou.","Uma lei tempor\xe1ria pune com mais rigor furtos durante um grande evento. Quem furtou no evento responde por essa lei, ainda que o processo s\xf3 termine meses depois do evento. O mesmo vale para lei excepcional de guerra, calamidade ou epidemia.",D.ccq,D.ciR,D.c8J,y.C)
D.ckS=w(["Trava comum: usar o momento do resultado. O C\xf3digo adotou a teoria da atividade, a\xe7\xe3o ou omiss\xe3o.","Trava comum: confundir tempo do crime, artigo 4, com lugar do crime, artigo 6, que usa a teoria da ubiquidade.",y.D,y.G],x.s)
D.cvA=w(["Explique a teoria da atividade com um exemplo seu.","Se a v\xedtima morre dias depois, qual lei se aplica?","A idade penal se conta na a\xe7\xe3o ou no resultado?","O que muda no crime permanente?"],x.s)
D.c5I=w(["Usar a teoria do resultado para o tempo do crime: n\xe3o foi a adotada.","Confundir artigo 4, tempo, com artigo 6, lugar do crime.","Contar a maioridade na morte da v\xedtima: conta na a\xe7\xe3o."],x.s)
D.aDr=new C.Hc(4,"Tempo do crime",y.I,"O rel\xf3gio do crime marca a hora em que a pessoa agiu, ou deixou de agir quando devia, e n\xe3o a hora em que o resultado aconteceu. \xc9 a a\xe7\xe3o que conta para saber quando o crime foi praticado.","\xc9 como a foto do momento em que a pedra \xe9 atirada. O vidro pode quebrar um segundo depois, mas o ato aconteceu no arremesso, e \xe9 esse instante que a lei olha.","Disparo feito em dezembro, v\xedtima morre em janeiro. O tempo do crime \xe9 dezembro. Se entre dezembro e janeiro entrar lei nova mais severa, vale a lei de dezembro. A maioridade do agente tamb\xe9m se conta em dezembro, na a\xe7\xe3o.",D.ckS,D.cvA,D.c5I,y.L)
D.cDT=w(["Trava comum: embaixada estrangeira n\xe3o \xe9 territ\xf3rio do outro pa\xeds. \xc9 territ\xf3rio brasileiro inviol\xe1vel, e quem protege o diplomata \xe9 a imunidade da pessoa.","Trava comum: territ\xf3rio \xe9 solo, subsolo, mar territorial de 12 milhas e espa\xe7o a\xe9reo. Zona econ\xf4mica exclusiva n\xe3o \xe9 territ\xf3rio penal.","Trava comum: navio privado brasileiro n\xe3o \xe9 territ\xf3rio em qualquer lugar, s\xf3 em alto-mar. O p\xfablico \xe9 extens\xe3o onde estiver.","Tratados e regras de direito internacional podem afastar a lei brasileira em casos previstos."],x.s)
D.c_v=w(["Explique a diferen\xe7a entre o par\xe1grafo 1\xba e o par\xe1grafo 2\xba.","Por que embaixada n\xe3o \xe9 territ\xf3rio estrangeiro?","Navio privado brasileiro em porto estrangeiro, lei de quem?","O que entra no territ\xf3rio nacional para o Direito Penal?"],x.s)
D.bZx=w(["Dizer que embaixada \xe9 territ\xf3rio do pa\xeds dela: \xe9 inviol\xe1vel, mas continua brasileira.",y.o,"Confundir mar territorial, 12 milhas, com zona econ\xf4mica exclusiva."],x.s)
D.aDp=new C.Hc(5,"Territorialidade",y.O,"Crime cometido no Brasil se julga pela lei brasileira. Navio e avi\xe3o do governo brasileiro carregam um peda\xe7o do Brasil junto, onde estiverem. Navio e avi\xe3o privados brasileiros s\xf3 s\xe3o peda\xe7o do Brasil em alto-mar ou no espa\xe7o a\xe9reo correspondente. E crime em navio ou avi\xe3o estrangeiro privado que est\xe1 aqui tamb\xe9m cai na lei brasileira.","Pense no territ\xf3rio como a casa. Quem comete crime dentro da casa responde pela regra da casa. O carro oficial da casa leva a regra junto para qualquer lugar. O carro particular s\xf3 leva a regra quando est\xe1 na estrada de ningu\xe9m, o alto-mar. E o carro do vizinho estacionado na sua garagem fica sujeito \xe0 regra da sua casa.","Furto dentro de navio mercante brasileiro em alto-mar: lei brasileira. O mesmo furto com o navio atracado em porto estrangeiro: em regra, lei do porto. Furto em navio estrangeiro privado em porto brasileiro: lei brasileira, par\xe1grafo 2\xba.",D.cDT,D.c_v,D.bZx,y.j)
D.ael=w([D.aDn,D.aDo,D.aDq,D.aDr,D.aDp],x.k)
D.b8Y=new N.a7I(2)
D.cYy=new A.dx([0,Z.uJ,1,D.b8Y],A.K("dx<o,yu>"))
D.d4K=new C.Xw(null,null)
D.ddJ=new A.C(B.jM,D.y_,null)
D.eiP=new A.E("Sem conte\xfado neste t\xf3pico.",null,B.eN,null,null,null,null,null,null,null,null)
D.de7=new A.C(AZ.kt,D.eiP,null)
D.e8F=new A.E("Modo revis\xe3o: responda de cabe\xe7a e toque no passo para conferir.",null,V.bi,null,null,null,null,null,null,null,null)
D.deT=new A.C(B.cg,D.e8F,null)
D.egv=new A.E("Nenhum fluxograma encontrado.",null,A4.mL,null,null,null,null,null,null,null,null)
D.deU=new A.C(B.i8,D.egv,null)
D.e7n=new A.E("Modo revis\xe3o: responda de cabe\xe7a e toque para conferir.",null,V.bi,null,null,null,null,null,null,null,null)
D.deV=new A.C(Am.m7,D.e7n,null)
D.buZ=new A.a4(An.qU,26,B.aj,null,null,null)
D.dfn=new A.C(Al.ku,D.buZ,null)
D.Be=new C.LM(0,"conceitos")
D.dwg=new A.Y(D.Be,"Conceitual")
D.th=new C.LM(1,"cornell")
D.dwh=new A.Y(D.th,"Cornell")
D.ti=new C.LM(2,"feynman")
D.dwi=new A.Y(D.ti,"Feynman")
D.azt=new C.LM(3,"sq3r")
D.dwj=new A.Y(D.azt,"SQ3R")
D.azu=new C.LM(4,"comparativas")
D.dwk=new A.Y(D.azu,"Comparativas")
D.azv=new C.LM(5,"fluxograma")
D.dwl=new A.Y(D.azv,"Fluxograma")
D.dzK=new A.aG(B.nh,At.r9,"CIV")
D.dzN=new A.aG(B.dO,Ao.yH,"DESP")
D.dzR=new A.aG(B.dE,AS.p2,"TRIB")
D.dzT=new A.aG(B.qv,B.Eh,"PREV")
D.dzX=new A.aG("M\xe9todo","Conceitual","Domine os conceitos. Fixe o essencial.")
D.dA0=new A.aG(Ay.xv,Bu.uW,"EMP")
D.boM=new A.af(984875,"MaterialIcons",!1)
D.dA7=new A.aG(B.xM,D.boM,"PT")
D.dAl=new A.aG(B.dO,B.Lv,"assets/images/fluxogramas-painel.webp")
D.dAr=new A.aG(B.oH,AK.OI,"DH")
D.dAs=new A.aG(B.xr,F.Ox,"FIN")
D.dAu=new A.aG(B.cV,B.cd,"LPE")
D.dAB=new A.aG(B.bj,B.hK,"assets/images/cornell-painel.webp")
D.dAD=new A.aG(B.ei,Bv.uY,"AMB")
D.dAE=new A.aG(B.bj,B.bU,"PC")
D.dAU=new A.aG("Tabelas","Comparativas","Compare lado a lado sem confundir.")
D.dAY=new A.aG(B.aj,P.qo,"assets/images/praticar/resumos-hero.webp")
D.dB1=new A.aG(B.fF,B.ck,"FORM")
D.dB4=new A.aG(B.fF,B.oI,"assets/images/sq3r-painel.webp")
D.dBg=new A.aG(Av.j8,Aq.lr,"PORT")
D.dBt=new A.aG(B.KP,B.uX,"POL")
D.dBI=new A.aG("M\xe9todo","Cornell","Perguntas, anota\xe7\xf5es e s\xedntese para revisar.")
D.dBM=new A.aG(B.qk,B.e9,"CF")
D.bnb=new A.af(61474,"MaterialIcons",!1)
D.dBR=new A.aG(B.kf,D.bnb,"TRAB")
D.dBU=new A.aG(B.iC,B.el,"PEN")
D.dBZ=new A.aG(B.cC,B.e9,"PP")
D.dCa=new A.aG("M\xe9todo","Feynman","Explique simples e descubra as lacunas.")
D.dCj=new A.aG("M\xe9todo","Fluxogramas","Se acontecer isso, o caminho \xe9 este.")
D.dCp=new A.aG(B.jF,B.p1,"INT")
D.dCq=new A.aG(B.ai,B.kb,"assets/images/feynman-painel.webp")
D.dCs=new A.aG(B.kc,Ao.yC,"URB")
D.dCC=new A.aG("M\xe9todo","SQ3R","Explore, pergunte, leia, recite e revise.")
D.dCE=new A.aG(B.oF,B.fu,"TEO")
D.dCF=new A.aG(B.jK,Be.ny,"ADM")
D.dCH=new A.aG(B.oH,B.ov,"assets/images/comparativas-painel.webp")
D.dCT=new A.aG(B.aj,B.aK,"RES")
D.dCY=new A.aG(B.nh,B.Ov,"CONC")
D.AV=new A.E("Abrir",null,B.hd,null,null,null,null,null,null,null,null)
D.cP5=w([D.a3x,B.O,D.AV,Q.p8],x.p)
D.dHa=new A.aV(B.F,B.d,B.E,B.j,null,B.i,null,0,D.cP5,null)
D.dIx=new C.aCr(null)
D.dIy=new C.aCs(null)
D.dIN=new C.aCt(null)
D.dIO=new C.aCu(null)
D.dIP=new C.aCw(null)
D.ats=new A.ao(48,52)
D.dNq=new A.aa(44,44,F.a3_,null)
D.dQH=new N.QE(B.A,B.A,B.A,B.A,O.oj,O.oj,B.cJ)
D.dV_=new A.t(!0,X.e3,null,null,null,null,14,B.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dV1=new A.t(!0,B.f,null,null,null,null,17,B.an,null,0.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dVo=new A.t(!0,B.a5,null,null,null,null,15,B.p,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dVv=new A.t(!0,B.f,null,null,null,null,13,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dVI=new A.t(!0,B.L,null,null,null,null,26,B.e7,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.pI=new A.t(!0,B.a5,null,null,null,null,15,null,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dXU=new A.t(!0,B.ey,null,null,null,null,10.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dYf=new A.t(!0,B.bc,null,null,null,null,15,B.p,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.TR=new A.t(!0,B.a5,null,null,null,null,15,null,B.bA,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dZ_=new A.t(!0,B.f,null,null,null,null,24,B.an,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Zu=new A.F(1,0.9254901960784314,0.9882352941176471,0.796078431372549,B.q)
D.e_1=new A.t(!0,D.Zu,null,null,null,null,12,B.Y,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.avF=new A.t(!0,B.m2,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e_H=new A.t(!0,Bx.Cd,null,null,null,null,12,B.Y,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e_I=new A.t(!0,B.a2,null,null,null,null,10,null,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.avT=new A.t(!0,D.n3,null,null,null,null,13,B.Y,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e0M=new A.t(!0,B.f,null,null,null,null,16,B.p,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,Az.a9V,null,null,null)
D.e1_=new A.t(!0,B.f,null,null,null,null,16,B.p,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1T=new A.t(!0,B.L,null,null,null,null,12,B.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.awe=new A.t(!0,B.f,null,null,null,null,15,null,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e32=new A.t(!0,B.u2,null,null,null,null,12,B.Y,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.AO=new A.t(!0,X.e3,null,null,null,null,12,B.Y,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e48=new A.t(!0,D.n3,null,null,null,null,16,B.p,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.awH=new A.t(!0,B.bc,null,null,null,null,13,B.Y,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5f=new A.t(!0,B.a2,null,null,null,null,9.5,B.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5S=new A.t(!0,B.bc,null,null,null,null,16,B.p,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e6d=new A.t(!0,B.hK,null,null,null,null,15,B.p,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e6F=new A.t(!0,B.f,null,null,null,null,15,B.p,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e6M=new A.t(!0,B.a2,null,null,null,null,14,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dXl=new A.t(!0,D.Zu,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7k=new A.E("Fluxograma, responda SIM ou N\xc3O e siga o caminho",null,D.dXl,null,null,null,null,null,null,null,null)
D.pP=new A.E("Exportar PDF",null,null,null,null,null,null,null,null,null,null)
D.e_a=new A.t(!0,B.m5,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8C=new A.E("M\xe9todo Feynman, explique simples e descubra as lacunas",null,D.e_a,null,null,null,null,null,null,null,null)
D.e1u=new A.t(!0,B.a2,null,null,null,null,12.5,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8Y=new A.E("O acervo de resumos jur\xeddicos \xe9 atualizado constantemente com doutrina selecionada, jurisprud\xeancia recente e foco em aprova\xe7\xe3o.",null,D.e1u,null,null,null,null,null,null,null,null)
D.eaz=new A.E("Nenhuma disciplina fundamental com esse nome.",null,T.f1,null,null,null,null,null,null,null,null)
D.avd=new A.t(!0,B.bj,null,null,null,null,13,B.Y,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ed3=new A.E("Anota\xe7\xf5es",null,D.avd,null,null,null,null,null,null,null,null)
D.ee5=new A.E("Abrindo o resumo...",null,Ab.mO,null,null,null,null,null,null,null,null)
D.egl=new A.E("N\xe3o foi poss\xedvel abrir",null,Ag.c_,null,null,null,null,null,null,null,null)
D.eh0=new A.E("Disciplinas fundamentais para estudo di\xe1rio:",null,T.f1,null,null,null,null,null,null,null,null)
D.ehk=new A.E("Perguntas",null,D.avd,null,null,null,null,null,null,null,null)
D.e3h=new A.t(!0,D.n3,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ejh=new A.E("Fechar",null,D.e3h,null,null,null,null,null,null,null,null)
D.elw=new A.E("Pesquisar fluxograma",null,B.bz,null,null,null,null,null,null,null,null)
D.dVk=new A.t(!0,B.XV,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.elE=new A.E("M\xe9todo Cornell, perguntas, anota\xe7\xf5es e s\xedntese",null,D.dVk,null,null,null,null,null,null,null,null)
D.enu=new A.E("Percorrer de novo",null,null,null,null,null,null,null,null,null,null)
D.f3J=new A.z("feynman-cp-exportar-pdf-todos",x.O)
D.f3M=new A.z("resumos-areas-carrossel",x.O)
D.f49=new A.z("resumos-capa-materia-codigo",x.O)
D.f4l=new A.z("resumos-temas-progresso-barra",x.O)
D.f4N=new A.z("resumos-busca",x.O)
D.f5x=new A.z("resumos-areas-todas",x.O)
D.f5P=new A.z("resumos-ouvir",x.O)
D.f63=new A.z("resumos-temas-progresso",x.O)
D.f6K=new A.z("fluxograma-cp-resultado",x.O)
D.ayC=new A.z("resumos-alerta-prova",x.O)
D.f7l=new A.z("cornell-cp-modo-revisao",x.O)
D.f7x=new A.z("conceituais-cp-barra",x.O)
D.f7z=new A.z("cornell-cp-exportar-pdf-todos",x.O)
D.f7F=new A.z("fluxograma-cp-recomecar",x.O)
D.f7J=new A.z("fluxograma-cp-exportar-pdf-todos",x.O)
D.f7M=new A.z("fluxograma-codigo-penal-secao",x.O)
D.f88=new A.z("fluxograma-cp-busca-campo",x.O)
D.f8f=new A.z("fluxograma-cp-sim",x.O)
D.f8x=new A.z("resumos-continuar",x.O)
D.f97=new A.z("fluxograma-cp-nao",x.O)
D.f9v=new A.z("cornell-codigo-penal-secao",x.O)
D.f9W=new A.z("resumos-tentar-de-novo",x.O)
D.ayI=new A.z("resumos-atlas-vazio",x.O)
D.fal=new A.z("resumos-estatisticas-metodo",x.O)
D.fam=new A.z("conceituais-codigo-penal-secao",x.O)
D.faH=new A.z("resumos-erro-topico",x.O)
D.faY=new A.z("feynman-codigo-penal-secao",x.O)
D.fb5=new A.z("resumo-concluir",x.O)
D.fbo=new A.z("resumos-folha-risquinho",x.O)
D.fcU=new A.z("resumos-carregando-topico",x.O)
D.fdW=new A.z("conceituais-cp-progresso",x.O)
D.fdX=new A.z("feynman-cp-modo-revisao",x.O)
D.fe6=new A.z("resumos-areas-ver-todos",x.O)
D.fea=new A.z("resumos-em-alta-vazio",x.O)
D.feB=new Ad.RK(1,B.d4,null)
D.feC=new Ad.RK(32,B.a0,null)})();(function staticFields(){$.a35=A.H(x.N,A.K("lt"))
$.dUS=A.H(x.N,A.K("a9<lt?>"))})()};
(a=>{a["BTqze1C1rwxfwRPar4uqgfTThTo="]=a.current})($__dart_deferred_initializers__);